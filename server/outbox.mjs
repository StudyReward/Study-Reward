// Utgående abonnemangshändelser med transactional outbox.
//
// Problemet som löses: en period kan skapas och omedelbart återkallas eller
// pausas i samma databastransaktion (t.ex. en full återbetalning som kom före
// betalningen). Skickades "subscription.activated" direkt från activate() skulle
// ett externt system få besked om en aktiv prenumeration som aldrig blev aktiv –
// och om transaktionen rullades tillbaka skulle beskedet gälla något som aldrig
// funnits.
//
// Därför skrivs varje händelse som en rad i webhook_outbox i samma transaktion
// som statusändringen. Ingenting skickas förrän transaktionen committat, och en
// rad som inte kunnat levereras ligger kvar och försöks igen med backoff.
// dedupe_key är unik, så samma övergång kan aldrig köas två gånger.
import { db, newId, nowIso } from './db.mjs';
import { withTransaction } from './learning.mjs';
import { sendWebhookEvent, webhooksConfigured } from './webhooks.mjs';
import { httpStatusOf, deliveryErrorCode, deliveryTimeoutError } from './outbox-error.mjs';

export { httpStatusOf, deliveryErrorCode };

/** Hur länge en enskild leverans får ta innan den räknas som misslyckad. */
const SEND_TIMEOUT_MS = 10_000;

/** Högst så många rader skickas per flush; resten tas nästa gång. */
const BATCH_SIZE = 20;

/**
 * Hur länge en tagen rad tillhör den här processen. Lease-tiden är avsiktligt
 * klart längre än SEND_TIMEOUT_MS: en leverans som pågår får aldrig hinna bli
 * tillgänglig för en annan process medan den ännu skickas. Först när en process
 * dör (och därmed aldrig hinner lämna tillbaka raden) går leasen ut och raden
 * kan tas över – då har ingen leverans kunnat slutföras.
 */
const LEASE_MS = 60_000;

/**
 * Processens identitet i databasen. Den består av pid, en slumpad del och
 * värdnamnet, så att två processer – även i olika containrar – aldrig kan råka
 * få samma id. Värdet är stabilt under processens livstid.
 */
export const OUTBOX_PROCESS_ID = [
  process.pid,
  Math.random().toString(36).slice(2, 10),
  String(process.env.HOSTNAME || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 24),
].filter(Boolean).join('-');

/**
 * Bygger payloaden för en abonnemangshändelse. Statusen ingår alltid, så att
 * mottagaren kan avgöra det slutgiltiga läget utan att gissa. Inga
 * personuppgifter (e-post, namn) skickas – bara kontots id och periodens data.
 */
function subscriptionPayload(subscription, note) {
  return {
    user: { id: subscription.user_id },
    subscription: {
      id: subscription.id,
      planId: subscription.plan_id,
      months: subscription.months,
      source: subscription.source,
      startsAt: subscription.starts_at,
      expiresAt: subscription.expires_at,
      status: subscription.status,
      // Löpnumret gör att mottagaren kan skilja två övergångar med samma
      // status och tidsstämpel åt (t.ex. pause → resume → pause).
      statusSeq: subscription.status_seq ?? null,
      updatedAt: subscription.status_updated_at ?? null,
      note: note ?? subscription.status_note ?? null,
    },
  };
}

/**
 * Köar en abonnemangshändelse. Anropas inifrån den transaktion som ändrar
 * perioden: raden committas med ändringen och försvinner vid rollback.
 * Returnerar false när webhooks inte är konfigurerade – då köas ingenting, och
 * ingen gammal händelse skickas i efterhand när nyckeln senare sätts.
 */
/**
 * @param {Record<string, import('node:sqlite').SQLOutputValue>|null|undefined} subscription
 * @param {string} eventType
 * @param {string|null} [note]
 */
export function enqueueSubscriptionEvent(subscription, eventType, note = null) {
  if (!subscription || !subscription.user_id || !webhooksConfigured()) return false;
  // Dedupe-nyckeln måste skilja varje *faktisk* övergång åt men ändå vara
  // identisk när samma övergång försöker köas igen (heal-vägen och en
  // dubblerad Stripe-händelse). Därför används det monotona status_seq när
  // det finns; rader som skrivits före schema v4 (status_seq = 0) behåller
  // den gamla nyckelformen, så en redan köad övergång inte dubbleras vid
  // uppgraderingen.
  const statusSeq = Number(subscription.status_seq);
  const transition = Number.isSafeInteger(statusSeq) && statusSeq > 0
    ? `s${statusSeq}`
    : (subscription.status_updated_at ?? subscription.created_at ?? '');
  const key = [
    eventType,
    subscription.id,
    subscription.status,
    transition,
  ].join(':');
  // En global, monoton sekvens gör att två händelser som skapas i samma
  // millisekund ändå får en stabil leveransordning. Sekvensen läses och skrivs
  // i anroparens transaktion (statusändringen och raden committas tillsammans),
  // så en annan skrivning kan inte hinna emellan.
  const seq = Number(db.prepare('SELECT COALESCE(MAX(seq), 0) + 1 AS n FROM webhook_outbox').get()?.n ?? 0);
  // ON CONFLICT(dedupe_key) DO NOTHING är avsiktligt smalt: exakt en dubblett
  // av samma övergång ignoreras, medan NOT NULL-, CHECK-, FOREIGN KEY- och
  // andra begränsningsfel kastas vidare och rullar tillbaka hela
  // transaktionen. INSERT OR IGNORE hade tystat även de felen.
  const result = db.prepare(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts, subscription_id, seq)
    VALUES (?, ?, ?, ?, ?, ?, NULL, 0, ?, ?)
    ON CONFLICT(dedupe_key) DO NOTHING`).run(
    newId(),
    subscription.user_id,
    eventType,
    key,
    JSON.stringify(subscriptionPayload(subscription, note)),
    nowIso(),
    subscription.id,
    seq,
  );
  return result.changes > 0;
}

/**
 * Exponential backoff: 30 s, 60 s, 2 min … högst en timme. Väntetiden kan
 * kortas i testmiljö, så att en misslyckad leverans kan prövas utan att testet
 * väntar en halv minut. I drift är basen alltid 30 sekunder.
 */
function retryBaseMs() {
  if (process.env.NODE_ENV !== 'test') return 30_000;
  const override = Number(process.env.OUTBOX_RETRY_BASE_MS);
  return Number.isInteger(override) && override >= 1 && override <= 30_000 ? override : 30_000;
}

function nextAttemptAt(attempts) {
  const base = retryBaseMs();
  const delay = Math.min(3_600_000, base * 2 ** Math.max(0, attempts - 1));
  return new Date(Date.now() + delay).toISOString();
}

/** Efter så många permanenta 4xx-försök flyttas raden till dead-letter. */
export const MAX_PERMANENT_ATTEMPTS = 3;

/** 408/409/425/429 är 4xx men tillfälliga och ska inte dead-letter-markeras. */
const TRANSIENT_4XX = new Set([408, 409, 425, 429]);

function isPermanentFailure(error) {
  const status = httpStatusOf(error);
  return status !== null && status >= 400 && status < 500 && !TRANSIENT_4XX.has(status);
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(deliveryTimeoutError()), ms);
    timer.unref?.();
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/** Pågående flush, eller null. Typen behövs för att .catch() ska vara känd. @type {Promise<{ sent: number, failed: number, skipped: number|boolean, processId?: string }>|null} */
let flushing = null;
// En rad som köas medan en flush redan pågår får inte vänta på minuttimern.
// Efter den pågående körningen görs därför en ny, och alla samtidiga anrop
// delar samma köade körning. Annars kunde t.ex. ett `resumed` som skrivs under
// en långsam leverans av det föregående `paused` bli liggande i upp till en
// minut trots att det redan finns en ledig flush.
/** @type {Promise<{ sent: number, failed: number, skipped: number|boolean, processId?: string }>|null} */
let flushQueued = null;

/**
 * Skickar köade händelser. Körs efter commit, vid varje webhook och med jämna
 * mellanrum. Samtidiga anrop delar samma körning, så en rad kan inte skickas
 * två gånger av två flushar i samma process. En misslyckad leverans behåller
 * raden med felorsak och ett nytt försökstid; den tappas aldrig.
 */
/**
 * Tar en rad med en atomisk UPDATE. BEGIN IMMEDIATE tar skrivlåset innan raden
 * läses, så två processer kan aldrig båda se raden som ledig: den första
 * committar claimed_by, den andra matchar då inget villkor och får 0 ändrade
 * rader. En utgången lease (processen dog) får tas över på samma sätt.
 */
function claimOutboxRow(id) {
  const now = nowIso();
  const leaseUntil = new Date(Date.now() + LEASE_MS).toISOString();
  return withTransaction(() => db.prepare(`UPDATE webhook_outbox
    SET claimed_by = ?, lease_until = ?
    WHERE id = ? AND sent_at IS NULL AND dead_letter_at IS NULL AND discarded_at IS NULL
      AND (claimed_by IS NULL OR lease_until IS NULL OR lease_until <= ?)`)
    .run(OUTBOX_PROCESS_ID, leaseUntil, id, now).changes === 1);
}

export function flushOutbox() {
  if (flushing) {
    if (!flushQueued) {
      flushQueued = flushing.catch(() => {}).then(() => {
        flushQueued = null;
        return flushOutbox();
      });
    }
    return flushQueued;
  }
  const run = (async () => {
    if (!webhooksConfigured()) return { sent: 0, failed: 0, skipped: true };
    const now = nowIso();
    // En period levereras i insättningsordning: en rad får inte skickas om en
    // tidigare rad för samma period ännu inte är levererad. Blockerande rader
    // räknas även när de ligger i backoff eller är dead-letter, eftersom en
    // senare händelse annars kan beskriva ett läge som aldrig levererats.
    // Andra perioder påverkas inte: blockeringen gäller bara samma
    // subscription_id. En rad som en administratör har kastat (discarded_at)
    // räknas inte som väntande: annars kunde en gammal händelse blockera
    // perioden för alltid.
    const rows = db.prepare(`SELECT o.* FROM webhook_outbox o
      WHERE o.sent_at IS NULL AND o.dead_letter_at IS NULL AND o.discarded_at IS NULL
        AND (o.next_attempt_at IS NULL OR o.next_attempt_at <= ?)
        AND (o.claimed_by IS NULL OR o.lease_until IS NULL OR o.lease_until <= ?)
        AND NOT EXISTS (
          SELECT 1 FROM webhook_outbox p
          WHERE p.sent_at IS NULL AND p.discarded_at IS NULL
            AND p.subscription_id IS o.subscription_id
            AND (p.seq < o.seq OR (p.seq = o.seq AND p.id < o.id))
        )
      ORDER BY o.seq, o.created_at, o.id LIMIT ?`).all(now, now, BATCH_SIZE);
    let sent = 0;
    let failed = 0;
    let skipped = 0;
    for (const row of rows) {
      // Raden kan ha tagits av en annan process mellan SELECT och UPDATE. Då
      // hoppar vi över den utan att röra den: den andra processen äger den.
      if (!claimOutboxRow(row.id)) { skipped += 1; continue; }
      let payload;
      try {
        payload = JSON.parse(String(row.payload));
      } catch {
        // En rad vars payload inte kan läsas kan aldrig levereras. Den stängs
        // som dead-letter i stället för att retryas för evigt, och raden
        // raderas aldrig.
        db.prepare(`UPDATE webhook_outbox SET attempts = attempts + 1, last_error = ?,
            next_attempt_at = NULL, dead_letter_at = ?, claimed_by = NULL, lease_until = NULL
          WHERE id = ? AND sent_at IS NULL AND claimed_by = ?`)
          .run('OGILTIG_PAYLOAD', nowIso(), row.id, OUTBOX_PROCESS_ID);
        failed += 1;
        continue;
      }
      try {
        // Dedupe-nyckeln innehåller händelsetypen för att vara unik i kön.
        // Svix lägger själv till typen i sitt eventId, så den skickas utan
        // prefixet och blir "subscription.revoked-<period>-<status>-<tid>".
        const prefix = `${row.event_type}:`;
        const dedupeKey = /** @type {string} */ (row.dedupe_key);
        const providerKey = dedupeKey.startsWith(prefix)
          ? dedupeKey.slice(prefix.length)
          : dedupeKey;
        const result = await withTimeout(
          sendWebhookEvent(row.user_id, row.event_type, payload, { key: providerKey }),
          SEND_TIMEOUT_MS,
        );
        if (!result?.sent) throw new Error(result?.reason || 'NOT_SENT');
        // Villkoret på claimed_by gör att en rad som hunnit tas över av en
        // annan process (efter en utgången lease) inte markeras som skickad av
        // oss. Vi skickade den, men den andra processen äger raden nu.
        db.prepare(`UPDATE webhook_outbox SET sent_at = ?, attempts = attempts + 1,
          next_attempt_at = NULL, last_error = NULL, claimed_by = NULL, lease_until = NULL
          WHERE id = ? AND sent_at IS NULL AND claimed_by = ?`)
          .run(nowIso(), row.id, OUTBOX_PROCESS_ID);
        sent += 1;
      } catch (error) {
        // Svix svarar 409 när samma eventId redan finns. Det kan bara hända om
        // processen dog efter en lyckad leverans men före markeringen, och
        // betyder att mottagaren redan har händelsen. Raden får inte fastna i
        // evig retry – och ingen dubblett skickas.
        if (Number(/** @type {{ code?: unknown }} */ (error)?.code) === 409) {
          db.prepare(`UPDATE webhook_outbox SET sent_at = ?, attempts = attempts + 1,
            next_attempt_at = NULL, last_error = 'REDAN_LEVERERAD', claimed_by = NULL, lease_until = NULL
            WHERE id = ? AND sent_at IS NULL AND claimed_by = ?`)
            .run(nowIso(), row.id, OUTBOX_PROCESS_ID);
          sent += 1;
          continue;
        }
        failed += 1;
        const attempts = Number(row.attempts ?? 0) + 1;
        // Permanenta 4xx (t.ex. 400/404/422) kan inte lyckas genom att bara
        // försökas igen. Efter ett litet antal försök blir raden dead-letter:
        // den ligger kvar med felorsak och försöksantal, syns för operatören
        // och kan köas om manuellt. 429, timeout och 5xx retryas vidare med
        // backoff.
        const deadLetter = isPermanentFailure(error) && attempts >= MAX_PERMANENT_ATTEMPTS;
        // H3.6.93 (LOW-7): bara en kontrollerad felkod sparas. Providerns
        // meddelande kan bära endpoint-adresser eller nyckeldelar och visas för
        // en administratör, så rå text får aldrig nå outboxen.
        db.prepare(`UPDATE webhook_outbox SET attempts = ?, last_error = ?, next_attempt_at = ?,
            dead_letter_at = COALESCE(dead_letter_at, ?), claimed_by = NULL, lease_until = NULL
          WHERE id = ? AND sent_at IS NULL AND claimed_by = ?`).run(
          attempts,
          deliveryErrorCode(error),
          deadLetter ? null : nextAttemptAt(attempts),
          deadLetter ? nowIso() : null,
          row.id,
          OUTBOX_PROCESS_ID,
        );
        // Ett trasigt api-anrop ska inte hindra resten av batchen.
      }
    }
    return { sent, failed, skipped, processId: OUTBOX_PROCESS_ID };
  })();
  flushing = run.finally(() => { flushing = null; });
  return flushing;
}

/** Antal rader som ännu inte skickats och fortfarande är köbara. */
export const pendingOutboxRows = () =>
  Number(db.prepare('SELECT COUNT(*) AS n FROM webhook_outbox WHERE sent_at IS NULL AND dead_letter_at IS NULL AND discarded_at IS NULL').get()?.n ?? 0);

/** Antal rader som getts upp efter permanenta fel. De raderas aldrig. */
export const deadLetterOutboxRows = () =>
  Number(db.prepare('SELECT COUNT(*) AS n FROM webhook_outbox WHERE sent_at IS NULL AND dead_letter_at IS NOT NULL AND discarded_at IS NULL').get()?.n ?? 0);

/**
 * Operatörslista över outboxen. Payload, användar-id och annan känslig
 * betalnings-/kontodata lämnas aldrig ut – bara det som behövs för att se och
 * hantera en fastnad leverans. `seq` är global och stabil, så den används som
 * cursor: nästa sida börjar på ett lägre seq. Max 100 rader per sida.
 */
export function outboxOperatorRows({ limit = 50, beforeSeq = null } = {}) {
  const capped = Math.min(100, Math.max(1, Number(limit) || 50));
  const parsed = Number(beforeSeq);
  const before = Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
  const select = `SELECT id, event_type, attempts, last_error, created_at,
      next_attempt_at, dead_letter_at, sent_at, seq, discarded_at FROM webhook_outbox`;
  const rows = before === null
    ? db.prepare(`${select} ORDER BY seq DESC, id DESC LIMIT ?`).all(capped)
    : db.prepare(`${select} WHERE seq < ? ORDER BY seq DESC, id DESC LIMIT ?`).all(before, capped);
  const nextCursor = rows.length === capped ? rows[rows.length - 1].seq : null;
  return { events: rows, nextCursor };
}

/**
 * Sparar en rad i retry-historiken. Ingen payload och inga betalningsuppgifter.
 * @param {{ outboxId: string|number, adminUserId?: string|null, eventType?: string|null,
 *   previousDeadLetterAt?: string|null, previousAttempts?: number|null,
 *   result: string, reason?: string|null }} entry
 */
function recordRetryAudit({
  outboxId, adminUserId = null, eventType = null, previousDeadLetterAt = null,
  previousAttempts = null, result, reason = null,
}) {
  db.prepare(`INSERT INTO webhook_outbox_retries
    (id, outbox_id, admin_user_id, event_type, previous_dead_letter_at, previous_attempts, result, reason, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    newId(), String(outboxId), adminUserId ?? null, eventType ?? null,
    previousDeadLetterAt ?? null, previousAttempts ?? null, result, reason ?? null, nowIso(),
  );
}

/**
 * Köar om en rad manuellt. Åtgärden är idempotent och audit-loggas alltid.
 *
 * En gammal händelse får inte levereras efter en nyare, eftersom mottagaren då
 * kan få ett läge som redan ersatts:
 *  - har en nyare rad för samma period redan levererats avvisas omkörningen;
 *  - avviker radens status från periodens nuvarande status avvisas den också,
 *    även om den nyare raden ännu inte sänts (annars skulle den gamla
 *    övergången ändå beskriva fel läge).
 * En rad för en period som inte längre finns (t.ex. raderat konto) får köas
 * om: det finns då ingen lokal status att jämföra med.
 */
export function retryOutboxRow(id, adminUserId = null) {
  const row = db.prepare('SELECT * FROM webhook_outbox WHERE id = ?').get(id) ?? null;
  if (!row) {
    recordRetryAudit({ outboxId: id, adminUserId, result: 'not_found', reason: 'NOT_FOUND' });
    return { ok: false, reason: 'NOT_FOUND' };
  }
  const base = {
    outboxId: String(row.id), adminUserId, eventType: String(row.event_type),
    previousDeadLetterAt: row.dead_letter_at == null ? null : String(row.dead_letter_at),
    previousAttempts: row.attempts == null ? null : Number(row.attempts),
  };
  if (row.sent_at) {
    recordRetryAudit({ ...base, result: 'already_sent', reason: 'ALREADY_SENT' });
    return { ok: true, alreadySent: true, row };
  }
  // En kastad rad får aldrig köas om: då skulle den kunna levereras trots att
  // operatören uttryckligen avstått från den.
  if (row.discarded_at) {
    recordRetryAudit({ ...base, result: 'rejected', reason: 'DISCARDED' });
    return { ok: false, reason: 'DISCARDED', row };
  }
  if (row.subscription_id) {
    const newer = db.prepare(`SELECT id, event_type, sent_at FROM webhook_outbox
      WHERE subscription_id = ? AND seq > ? AND sent_at IS NOT NULL
      ORDER BY seq LIMIT 1`).get(row.subscription_id, row.seq ?? 0);
    if (newer) {
      recordRetryAudit({ ...base, result: 'rejected', reason: 'NEWER_EVENT_DELIVERED' });
      return {
        ok: false, reason: 'NEWER_EVENT_DELIVERED',
        newerEventType: newer.event_type, newerEventId: newer.id, row,
      };
    }
    const subscription = db.prepare('SELECT status FROM subscriptions WHERE id = ?')
      .get(row.subscription_id) ?? null;
    if (subscription) {
      let eventStatus = null;
      try { eventStatus = JSON.parse(String(row.payload))?.subscription?.status ?? null; } catch { eventStatus = null; }
      if (eventStatus && eventStatus !== subscription.status) {
        recordRetryAudit({ ...base, result: 'rejected', reason: 'STALE_EVENT' });
        return {
          ok: false, reason: 'STALE_EVENT', currentStatus: subscription.status,
          eventStatus, row,
        };
      }
    }
  }
  withTransaction(() => {
    recordRetryAudit({ ...base, result: 'retried', reason: null });
    db.prepare(`UPDATE webhook_outbox SET dead_letter_at = NULL, next_attempt_at = NULL
      WHERE id = ? AND sent_at IS NULL`).run(id);
  });
  return { ok: true, alreadySent: false, row: db.prepare('SELECT * FROM webhook_outbox WHERE id = ?').get(id) };
}

/**
 * H3.7.02: kastar en dead-letter-rad. Bara en rad som faktiskt getts upp kan
 * kastas; en väntande rad ska köas om eller vänta, och en levererad rad rörs
 * aldrig. Åtgärden kräver en administratör (kontrolleras i HTTP-lagret) och
 * skrivs alltid i webhook_outbox_retries med resultatet "discarded" – även när
 * den avvisas. Raden raderas aldrig och payloaden lämnas aldrig ut.
 *
 * Kastning är inte automatiskt: inget i flushOutbox anropar den här funktionen.
 * @param {string|number} id
 * @param {string|null} [adminUserId]
 * @param {string|null} [reason]
 */
export function discardOutboxRow(id, adminUserId = null, reason = null) {
  const row = db.prepare('SELECT * FROM webhook_outbox WHERE id = ?').get(id) ?? null;
  if (!row) {
    recordRetryAudit({ outboxId: id, adminUserId, result: 'not_found', reason: 'NOT_FOUND' });
    return { ok: false, reason: 'NOT_FOUND' };
  }
  const base = {
    outboxId: String(row.id), adminUserId, eventType: String(row.event_type),
    previousDeadLetterAt: row.dead_letter_at == null ? null : String(row.dead_letter_at),
    previousAttempts: row.attempts == null ? null : Number(row.attempts),
  };
  if (row.sent_at) {
    recordRetryAudit({ ...base, result: 'rejected', reason: 'ALREADY_SENT' });
    return { ok: false, reason: 'ALREADY_SENT', row };
  }
  if (row.discarded_at) {
    recordRetryAudit({ ...base, result: 'already_discarded', reason: 'ALREADY_DISCARDED' });
    return { ok: true, alreadyDiscarded: true, row };
  }
  if (!row.dead_letter_at) {
    recordRetryAudit({ ...base, result: 'rejected', reason: 'NOT_DEAD_LETTER' });
    return { ok: false, reason: 'NOT_DEAD_LETTER', row };
  }
  // Orsaken är operatörens fritext. Kontrolltecken och radbrytningar tas bort
  // innan den når audit-tabellen, och längden är begränsad.
  const clean = typeof reason === 'string'
    ? reason.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 200)
    : '';
  const changed = withTransaction(() => {
    const result = db.prepare(`UPDATE webhook_outbox
      SET discarded_at = ?, next_attempt_at = NULL, claimed_by = NULL, lease_until = NULL
      WHERE id = ? AND sent_at IS NULL AND dead_letter_at IS NOT NULL AND discarded_at IS NULL`)
      .run(nowIso(), id);
    if (result.changes !== 1) return false;
    recordRetryAudit({ ...base, result: 'discarded', reason: clean || null });
    return true;
  });
  if (!changed) {
    // En annan process hann före mellan läsningen och uppdateringen.
    const fresh = db.prepare('SELECT * FROM webhook_outbox WHERE id = ?').get(id) ?? null;
    if (fresh?.discarded_at) return { ok: true, alreadyDiscarded: true, row: fresh };
    return { ok: false, reason: 'CONFLICT', row: fresh };
  }
  return {
    ok: true, alreadyDiscarded: false,
    row: db.prepare('SELECT * FROM webhook_outbox WHERE id = ?').get(id),
  };
}
