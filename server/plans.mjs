// Abonnemang, priser och AI-gränser. Allt räknas på servern: klienten kan aldrig
// sätta sin egen plan, ändra priset eller förlänga en period.
import crypto from 'node:crypto';
import { db, newId, nowIso } from './db.mjs';
import { withTransaction } from './learning.mjs';
import { enqueueSubscriptionEvent } from './outbox.mjs';
import { isAdminUser } from './auth.mjs';

/**
 * Priserna är desamma som i produktbeskrivningen. Beloppen lagras i öre för att
 * undvika avrundningsfel. Varje köp är ett engångsköp för en fast period – det
 * finns ingen automatisk förnyelse och därför ingen uppsägningstid.
 */
export const PLANS = [
  { id: '1m', months: 1, label: '1 månad', totalOre: 4_900, perMonthOre: 4_900 },
  { id: '3m', months: 3, label: '3 månader', totalOre: 13_900, perMonthOre: 4_633 },
  { id: '6m', months: 6, label: '6 månader', totalOre: 27_900, perMonthOre: 4_650 },
];

const monthlyFull = PLANS[0].totalOre;

/** Alla ordrar skapas i SEK. En betalning i annan valuta aktiveras aldrig. */
export const ORDER_CURRENCY = 'sek';

export const planById = (id) => PLANS.find((plan) => plan.id === id) ?? null;

export const planSummary = (plan) => ({
  id: plan.id,
  months: plan.months,
  label: plan.label,
  totalOre: plan.totalOre,
  totalKr: plan.totalOre / 100,
  perMonthOre: plan.perMonthOre,
  perMonthKr: Math.round(plan.perMonthOre) / 100,
  savingOre: Math.max(0, monthlyFull * plan.months - plan.totalOre),
  savingKr: Math.max(0, monthlyFull * plan.months - plan.totalOre) / 100,
  autoRenew: false,
});

export const priceList = () => PLANS.map(planSummary);

/** Betalningsleverantören är valfri: utan nyckel visas ett tydligt meddelande. */
export const paymentsConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);

const PAYMENTS_ON_VALUES = ['1', 'true', 'on', 'yes', 'ja'];
const PAYMENTS_OFF_VALUES = ['0', 'false', 'off', 'no', 'nej'];

/**
 * H3.7.11 + H3.7.26: den enda politiken för om betalningar får användas.
 *
 * I produktion är betalningar AVSTÄNGDA som standard. De slås bara på med ett
 * uttryckligt PAYMENTS_ENABLED=1, och då måste STRIPE_SECRET_KEY också finnas –
 * annars kan ingen betalning tas emot och konfigurationen är trasig.
 *
 * Saknat, tomt eller okänt värde är alltid avstängt i produktion, så en tom
 * miljöfil eller en felstavning kan aldrig öppna köpflödet av misstag.
 *
 * I development och test behålls det gamla beteendet: tomt värde betyder på,
 * eftersom fakturaflödet är en riktig funktion för skolor som betalar manuellt
 * och testsviten bygger på det. Ett uttryckligt av-värde stänger av även där.
 */
export function paymentsEnabled(env = process.env) {
  const raw = String(env.PAYMENTS_ENABLED ?? '').trim().toLowerCase();
  if (PAYMENTS_OFF_VALUES.includes(raw)) return false;
  if (PAYMENTS_ON_VALUES.includes(raw)) {
    if (String(env.NODE_ENV ?? '').trim() === 'production') {
      return Boolean(String(env.STRIPE_SECRET_KEY ?? '').trim());
    }
    return true;
  }
  if (raw) return false;
  return String(env.NODE_ENV ?? '').trim() !== 'production';
}

/** Sant när PAYMENTS_ENABLED har ett värde som inte känns igen. */
export function paymentsEnabledValueUnknown(env = process.env) {
  const raw = String(env.PAYMENTS_ENABLED ?? '').trim().toLowerCase();
  if (!raw) return false;
  return ![...PAYMENTS_OFF_VALUES, ...PAYMENTS_ON_VALUES].includes(raw);
}

/** Fel med stabil kod när en betalväg anropas trots att betalningar är av. */
function paymentsDisabledError() {
  const error = /** @type {Error & { code?: string }} */ (new Error('PAYMENTS_DISABLED'));
  error.code = 'PAYMENTS_DISABLED';
  return error;
}

export function subscriptionRow(userId) {
  return db.prepare(`SELECT * FROM subscriptions
    WHERE user_id = ? AND status = 'active' AND expires_at > ?
    ORDER BY expires_at DESC LIMIT 1`).get(userId, nowIso()) ?? null;
}

// Administratörer har Premium så länge kontot är administratör (rollen 'admin'
// eller ADMIN_EMAIL). Det visas som en period med källa 'admin' och sparas inte
// i subscriptions: behörigheten försvinner automatiskt när adminrollen tas bort.
const ADMIN_PLAN = Object.freeze({
  id: 'admin', months: 0, label: 'Administratör', totalOre: 0, totalKr: 0,
  perMonthOre: 0, perMonthKr: 0, savingOre: 0, savingKr: 0, autoRenew: false,
});

function adminSubscriptionFor(userId) {
  const account = db.prepare('SELECT email, role FROM users WHERE id = ?').get(userId);
  if (!account || !isAdminUser(account)) return null;
  return {
    premium: true,
    plan: ADMIN_PLAN,
    source: 'admin',
    startedAt: null,
    expiresAt: null,
    daysLeft: null,
    autoRenew: false,
  };
}

export function subscriptionFor(userId) {
  const row = subscriptionRow(userId);
  if (!row) return adminSubscriptionFor(userId) ?? { premium: false, plan: null, expiresAt: null, daysLeft: 0 };
  const msLeft = new Date(String(row.expires_at)).getTime() - Date.now();
  return {
    premium: true,
    plan: planById(row.plan_id) ? planSummary(planById(row.plan_id)) : { id: row.plan_id, months: row.months, totalOre: row.price_ore },
    source: row.source,
    startedAt: row.starts_at,
    expiresAt: row.expires_at,
    daysLeft: Math.max(0, Math.ceil(msLeft / 86_400_000)),
    autoRenew: false,
  };
}

export const isPremium = (userId) => Boolean(subscriptionRow(userId)) || Boolean(adminSubscriptionFor(userId));

/**
 * Normaliserar ett Stripe-id som kan komma som sträng eller som ett expanderat
 * objekt. Returnerar null för allt annat, så att ett okänt format aldrig blir
 * en felaktig nyckel i databasen.
 */
export const paymentIntentOf = (value) => (typeof value === 'string'
  ? value
  : (typeof value?.id === 'string' ? value.id : null));

/**
 * Aktiverar en period. `reference` är unik (Stripe-session eller kod) så att
 * samma köp aldrig kan aktiveras två gånger.
 *
 * `notify: false` används när anroparen först måste avgöra periodens slutliga
 * status (t.ex. en återbetalning som redan registrerats). Då köas ingen
 * "activated"-händelse här, utan bara den status som faktiskt gäller.
 */
/**
 * @param {string} userId
 * @param {string} planId
 * @param {{ source: string, reference?: string|null, months?: number|null,
 *   priceOre?: number|null, notify?: boolean }} options
 */
export function activate(userId, planId, { source, reference = null, months = null, priceOre = null, notify = true }) {
  const plan = planById(planId);
  if (!plan) throw new Error('Okänd plan');
  if (reference) {
    const existing = db.prepare('SELECT * FROM subscriptions WHERE reference = ?').get(reference);
    if (existing) return { subscription: existing, created: false };
  }
  // Perioden och dess outbox-rad skrivs i samma transaktion. Kan outbox-raden
  // inte skrivas rullas även prenumerationen tillbaka, så en aktivering aldrig
  // kan bli kvar utan sin händelse. Händelsen skickas först efter commit.
  return withTransaction(() => {
    const now = new Date();
    const current = subscriptionRow(userId);
    // En ny period börjar när den gamla tar slut, så inga dagar går förlorade.
    const startsAt = current && new Date(String(current.expires_at)) > now ? new Date(String(current.expires_at)) : now;
    const expires = new Date(startsAt);
    expires.setUTCMonth(expires.getUTCMonth() + (months ?? plan.months));
    const id = newId();
    db.prepare(`INSERT INTO subscriptions
      (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)`)
      .run(id, userId, plan.id, months ?? plan.months, priceOre ?? plan.totalOre, source, reference, startsAt.toISOString(), expires.toISOString(), nowIso());
    const subscription = db.prepare('SELECT * FROM subscriptions WHERE id = ?').get(id);
    // Premium aktiveras via kort, faktura eller kod. Alla vägar slutar här, så
    // kunden får samma händelse oavsett betalsätt. Händelsen köas i samma
    // transaktion och skickas först när den committats.
    if (notify) enqueueSubscriptionEvent(subscription, 'subscription.activated');
    return { subscription, created: true };
  });
}

// ---------------------------------------------------------------- ordrar

/** En order är ett köp som ännu inte aktiverat Premium. */
function orderPayload(row) {
  if (!row) return null;
  const plan = planById(row.plan_id);
  return {
    id: row.id,
    planId: row.plan_id,
    planLabel: plan?.label ?? `${row.months} månader`,
    months: row.months,
    amountOre: row.amount_ore,
    amountKr: row.amount_ore / 100,
    method: row.method,
    reference: row.reference,
    status: row.status,
    providerRef: row.provider_ref,
    note: row.note,
    createdAt: row.created_at,
    paidAt: row.paid_at,
    expiresAt: row.expires_at,
  };
}

export const orderById = (id) => db.prepare('SELECT * FROM payment_orders WHERE id = ?').get(id) ?? null;
export const orderPayloadById = (id) => orderPayload(orderById(id));

export function createOrder(userId, planId, method = 'invoice') {
  const plan = planById(planId);
  if (!plan) {
    const error = /** @type {Error & { code?: string }} */ (new Error('PLAN_NOT_FOUND'));
    error.code = 'PLAN_NOT_FOUND';
    throw error;
  }
  if (!['stripe', 'invoice'].includes(method)) {
    const error = /** @type {Error & { code?: string }} */ (new Error('BAD_METHOD'));
    error.code = 'BAD_METHOD';
    throw error;
  }
  const id = newId();
  const reference = `SR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const created = new Date();
  // En obetald order gäller i sju dagar, sedan måste eleven börja om.
  const expires = new Date(created.getTime() + 7 * 86_400_000);
  db.prepare(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`)
    .run(id, userId, plan.id, plan.months, plan.totalOre, method, reference, created.toISOString(), expires.toISOString());
  return orderPayload(orderById(id));
}

export function userOrders(userId) {
  return db.prepare('SELECT * FROM payment_orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
    .all(userId).map(orderPayload);
}

export function pendingOrders(userId) {
  return db.prepare("SELECT * FROM payment_orders WHERE user_id = ? AND status = 'pending' ORDER BY created_at DESC")
    .all(userId).map(orderPayload);
}

export function allOrders(limit = 100) {
  return db.prepare('SELECT * FROM payment_orders ORDER BY created_at DESC LIMIT ?')
    .all(limit)
    .map((row) => ({ ...orderPayload(row), userId: row.user_id, email: db.prepare('SELECT email FROM users WHERE id = ?').get(row.user_id)?.email ?? null }));
}

/**
 * Markerar en order betald och aktiverar perioden. Anropas av Stripe-
 * bekräftelsen eller av en administratör efter mottagen betalning.
 *
 * @param {string} orderId
 * @param {{ providerRef?: string|null, paymentIntent?: string|null, note?: string|null,
 *   audit?: SubscriptionAudit|null, adminActorId?: string|null }} [options]
 *
 * Övergången är atomisk och kan bara ske en gång per order, så en dubblerad
 * webhook eller ett upprepat confirm-anrop ger ingen extra prenumeration.
 * En betalning som kommer efter att ordern avbrutits eller gått ut aktiveras
 * ändå: kunden har betalat och ska inte stå utan Premium.
 */
export function markOrderPaid(orderId, {
  providerRef = null, paymentIntent = null, note = null,
  // H3.6.4: när betalningen registreras av Stripe-webhooken följer underlaget
  // för granskningsraden med hit. En administratörs manuella markering skickar
  // inget här; den loggas i stället med adminActorId nedan.
  audit = null,
  // H3.6.8 (A2): admin som bekräftar betalningen. Då skrivs en egen
  // 'admin-mark-paid'-rad, och en settlement som åtgärden utlöser tillskrivs
  // samma administratör i stället för 'system'.
  adminActorId = null,
} = {}) {
  const row = orderById(orderId);
  if (!row) {
    const error = /** @type {Error & { code?: string }} */ (new Error('ORDER_NOT_FOUND'));
    error.code = 'ORDER_NOT_FOUND';
    throw error;
  }
  if (row.status === 'paid') {
    return {
      order: orderPayload(row), subscription: subscriptionFor(row.user_id), already: true, late: false,
      settlement: null, refundState: row.refund_state ?? 'none', disputeState: row.dispute_state ?? 'none',
    };
  }
  const previous = row.status;
  // Orderövergången och aktiveringen skrivs i samma transaktion. Annars kan en
  // betald order lämnas utan period om aktiveringen misslyckas.
  const outcome = withTransaction(() => {
    const updated = db.prepare(`UPDATE payment_orders
      SET status = 'paid', paid_at = ?, provider_ref = COALESCE(?, provider_ref),
        payment_intent = COALESCE(?, payment_intent), note = COALESCE(?, note)
      WHERE id = ? AND status <> 'paid' AND paid_at IS NULL`)
      .run(nowIso(), providerRef, paymentIntent, note, orderId);
    if (!updated.changes) return { changed: false, userMissing: false };
    // Kontot kan ha raderats medan betalningen väntade. Ordern markeras betald
    // – det är vad Stripe rapporterar och vad bokföringen kräver – men ingen
    // period skapas. En prenumeration utan konto får aldrig finnas och får
    // aldrig återaktiveras automatiskt; betalningen kräver manuell hantering.
    const owner = row.user_id
      ? db.prepare('SELECT 1 FROM users WHERE id = ?').get(row.user_id)
      : null;
    if (!owner) return { changed: true, userMissing: true };
    // Händelsen köas inte här: perioden kan stängas direkt nedan, och då ska
    // det externa systemet aldrig få besked om en aktivering som aldrig gällde.
    const activation = activate(String(row.user_id), String(row.plan_id), {
      source: String(row.method), reference: `order:${row.id}`,
      months: Number(row.months), priceOre: Number(row.amount_ore),
      notify: false,
    });
    // Tvister som sparades innan ordern kunde matchas (t.ex. för att
    // betalningshändelsen kom senare) knyts nu till ordern via payment_intent.
    if (paymentIntent) linkDisputesToOrder(paymentIntent, orderId);
    // Återbetalningen eller tvisten kan redan vara registrerad på ordern
    // (Stripe levererar inte händelser i garanterad ordning). Perioden skapas
    // då och stängs i samma transaktion, så att Premium aldrig är aktiverat
    // efter en full återbetalning eller en förlorad tvist – och så att
    // slutresultatet blir detsamma som när händelserna kom i omvänd ordning.
    const subscription = subscriptionForOrder(orderId);
    if (subscription && (orderById(orderId)?.refund_state ?? 'none') === 'none' && paymentIntent) {
      // Samma sak för återbetalningar: en charge.refunded som kom före
      // betalningen kan ha sparats per payment_intent.
      const pendingRefund = pendingRefundForPayment(paymentIntent, orderId);
      if (pendingRefund) {
        recordOrderRefund(orderId, {
          full: pendingRefund.full,
          refundedOre: pendingRefund.refundedOre == null ? null : Number(pendingRefund.refundedOre),
          // Samma formulering som webhooken använder när ordern redan är känd,
          // så att orderns historik blir densamma oavsett ordning.
          note: pendingRefund.full
            ? `Full återbetalning ${pendingRefund.refundedOre ?? '?'} av ${pendingRefund.amountOre ?? '?'} öre registrerad före betalningen.`
            : `Delåterbetalning ${pendingRefund.refundedOre ?? '?'} av ${pendingRefund.amountOre ?? '?'} öre registrerad före betalningen. Kräver manuell bedömning av Premium.`,
        });
        linkRefundsToOrder(paymentIntent, orderId);
        // Avvikelsen för en sen återbetalning får orderkopplingen när
        // betalningen registreras, så att administratören ser vilken order den
        // gäller. Öppna manuella poster lämnas öppna.
        db.prepare(`UPDATE stripe_incidents SET order_id = ?
          WHERE payment_reference = ? AND order_id IS NULL
            AND reason IN ('REFUND_UNKNOWN_ORDER', 'PARTIAL_REFUND_MANUAL')`)
          .run(orderId, paymentIntent);
        resolveRefundIncidentsForPayment(paymentIntent);
      }
    }
    /** @type {'open'|'won'|'lost'|null} */
    let pendingDispute = null;
    if (subscription && (orderById(orderId)?.dispute_state ?? 'none') === 'none' && paymentIntent) {
      // En tvist som kom före betalningen har ingen orderkoppling ännu, men är
      // sparad per payment_intent. Läget tillämpas här i samma transaktion.
      pendingDispute = pendingDisputeState(paymentIntent, orderId);
      if (pendingDispute) recordOrderDispute(orderId, { state: pendingDispute, note: 'Tvist registrerad före betalningen' });
    }
    const settled = orderById(orderId);
    // H3.6.6 (F1): prefix och åtgärdsnamn kommer från anroparen. Webhooken
    // behåller "Stripe <event.type>" och webhook-*; en bekräftelse via
    // confirmCheckout saknar Stripe-event och använder därför
    // action='confirm-settlement' med sessionens id i orsaken.
    // H3.6.8 (A2): en administratörs manuella betalningsbekräftelse äger
    // settlementen. Då tillskrivs övergången administratören med admin-
    // vokabulären – aldrig 'system' och aldrig webhook-*.
    /** @type {SubscriptionAudit|null} */
    const settlementContext = adminActorId
      ? {
        orderId,
        actorUserId: adminActorId,
        source: 'Manuell betalningsbekräftelse',
        actionMap: { 'webhook-revoke': 'premium-revoke', 'webhook-pause': 'premium-pause' },
      }
      : (audit ?? null);
    const auditPrefix = settlementContext?.source ?? `Stripe ${settlementContext?.type ?? 'webhook'}`;
    const settlementAudit = (webhookAction, reason) => (settlementContext ? {
      orderId, eventId: settlementContext.eventId ?? null,
      action: settlementContext.actionMap?.[webhookAction] ?? settlementContext.action ?? webhookAction,
      reason: `${auditPrefix}: ${reason}`,
      actorUserId: settlementContext.actorUserId,
    } : null);
    /** @type {'refund_revoked'|'dispute_revoked'|'dispute_paused'|null} */
    let settlement = null;
    if (subscription && settled?.refund_state === 'full') {
      revokeSubscription(String(subscription.id), 'Full återbetalning registrerad före betalningen', {
        audit: settlementAudit('webhook-revoke',
          'full återbetalning registrerad före betalningen. Premium återkallades.'),
      });
      settlement = 'refund_revoked';
    } else if (subscription && settled?.dispute_state === 'lost') {
      revokeSubscription(String(subscription.id), 'Tvist förlorad registrerad före betalningen', {
        audit: settlementAudit('webhook-revoke',
          'förlorad tvist registrerad före betalningen. Premium återkallades.'),
      });
      settlement = 'dispute_revoked';
    } else if (subscription && settled?.dispute_state === 'open') {
      pauseSubscription(String(subscription.id), 'Tvist registrerad före betalningen', {
        audit: settlementAudit('webhook-pause',
          'öppen tvist registrerad före betalningen. Premium pausades.'),
      });
      settlement = 'dispute_paused';
    } else if (subscription && activation.created) {
      enqueueSubscriptionEvent(subscription, 'subscription.activated', 'Betalning registrerad');
    }
    // H3.6.8 (A2): själva betalningsbekräftelsen sparas alltid som en egen
    // append-only rad med administratören som utförare. Den är ingen
    // Premium-övergång och får därför ingen from/to-status; en settlement som
    // åtgärden utlöste loggas separat ovan. Raden skrivs i samma transaktion,
    // så ett misslyckat inserter rullar tillbaka ordern, perioden och kön.
    if (adminActorId) {
      db.prepare(`INSERT INTO payment_admin_actions
        (id, order_id, subscription_id, incident_event_id, action, from_status, to_status, reason, actor_user_id, created_at)
        VALUES (?, ?, ?, NULL, 'admin-mark-paid', NULL, NULL, ?, ?, ?)`).run(
        newId(), orderId, subscription?.id ?? null,
        String(note ?? 'Betalning bekräftad av administratör').slice(0, 300),
        adminActorId, nowIso(),
      );
    }
    // Tvistposter som låg öppna för samma betalning är nu utredda: antingen
    // tillämpades läget, eller så vanns tvisten och perioden är aktiv.
    if (pendingDispute) resolveDisputeIncidentsForPayment(paymentIntent);
    // H3.6: bevis som nu är bundna till ordern behöver ingen egen mutabakat.
    // Anropet är idempotent och rör bara köposter för samma betalning.
    if (paymentIntent) completeReconciliationForPayment(paymentIntent, orderId);
    return {
      changed: true, userMissing: false, settlement, pendingDispute,
      refundState: settled?.refund_state ?? 'none', disputeState: settled?.dispute_state ?? 'none',
    };
  });
  if (!outcome.changed) {
    return {
      order: orderPayload(orderById(orderId)), subscription: subscriptionFor(row.user_id), already: true, late: false,
      settlement: null, refundState: row.refund_state ?? 'none', disputeState: row.dispute_state ?? 'none',
    };
  }
  if (outcome.userMissing) {
    db.prepare('UPDATE payment_orders SET note = ? WHERE id = ?').run(
      'Kontot raderades innan betalningen registrerades. Ingen Premium aktiverades; betalningen kräver manuell hantering (återbetalning).',
      orderId,
    );
    return {
      order: orderPayload(orderById(orderId)),
      subscription: null,
      already: false,
      late: previous !== 'pending',
      userMissing: true,
    };
  }
  return {
    order: orderPayload(orderById(orderId)),
    subscription: subscriptionFor(row.user_id),
    already: false,
    late: previous !== 'pending',
    settlement: outcome.settlement ?? null,
    refundState: outcome.refundState ?? 'none',
    disputeState: outcome.disputeState ?? 'none',
  };
}

export function cancelOrder(orderId, userId = null) {
  const row = orderById(orderId);
  if (!row) return null;
  if (userId && row.user_id !== userId) return null;
  if (row.status !== 'pending') return orderPayload(row);
  db.prepare("UPDATE payment_orders SET status = 'cancelled' WHERE id = ? AND status = 'pending'").run(orderId);
  return orderPayload(orderById(orderId));
}

/**
 * Order som Stripe markerat som utgången. En betald eller avbruten order rörs inte.
 * @param {string} orderId @param {string|null} [note]
 */
export function expireOrder(orderId, note = null) {
  const row = orderById(orderId);
  if (!row) return null;
  if (row.status !== 'pending') return orderPayload(row);
  db.prepare("UPDATE payment_orders SET status = 'expired', note = COALESCE(?, note) WHERE id = ? AND status = 'pending'")
    .run(note, orderId);
  return orderPayload(orderById(orderId));
}

/**
 * Order där Stripe rapporterat att betalningen misslyckades.
 * @param {string} orderId @param {string|null} [note]
 */
export function failOrder(orderId, note = null) {
  const row = orderById(orderId);
  if (!row) return null;
  if (row.status !== 'pending') return orderPayload(row);
  db.prepare("UPDATE payment_orders SET status = 'failed', note = COALESCE(?, note) WHERE id = ? AND status = 'pending'")
    .run(note, orderId);
  return orderPayload(orderById(orderId));
}

/**
 * Kontrollerar betalningsbeloppet i en Stripe-session. Returnerar en orsakskod
 * när beloppet inte kan användas, annars null.
 */
export function paymentAmountProblem(session) {
  const amount = session?.amount_total;
  if (!Number.isInteger(amount) || amount <= 0) return 'AMOUNT_MISSING';
  if (String(session?.currency || '').toLowerCase() !== ORDER_CURRENCY) return 'WRONG_CURRENCY';
  return null;
}

/** Noterar något på en order som ännu inte är betald, för administratören. */
export function noteOrder(orderId, note) {
  db.prepare("UPDATE payment_orders SET note = ? WHERE id = ? AND status <> 'paid'").run(note, orderId);
}

/**
 * Skriver en anteckning även på en betald order. Används när en betalning har
 * återbetalats eller en tvist har avgjorts, så att händelsen syns i orderns
 * historik i stället för att försvinna.
 */
export function appendOrderNote(orderId, note) {
  db.prepare('UPDATE payment_orders SET note = ? WHERE id = ?').run(note, orderId);
}

/**
 * Sparar orderns återbetalningsläge. Läget är monotont: en full återbetalning
 * kan aldrig nedgraderas till partiell av en fördröjd händelse, och det högsta
 * kända återbetalda beloppet behålls. Därför kan en betalningshändelse som
 * kommer efter återbetalningen avgöras på samma sätt som om den kom före.
 */
/**
 * @param {string} orderId
 * @param {{ full?: boolean, refundedOre?: number|null, note?: string|null }} [options]
 */
export function recordOrderRefund(orderId, { full = false, refundedOre = null, note = null } = {}) {
  const row = orderById(orderId);
  if (!row) return null;
  const amount = refundedOre !== null && Number.isInteger(refundedOre) && refundedOre >= 0 ? refundedOre : null;
  const incoming = full ? 'full' : 'partial';
  // En fördröjd delåterbetalning som kommer efter en full återbetalning får
  // varken sänka läget eller skriva över orderns befintliga förklaring. Alla
  // uttryck nedan läser den gamla raden, så full förblir full.
  db.prepare(`UPDATE payment_orders SET
      refunded_ore = CASE WHEN ? IS NULL THEN refunded_ore ELSE MAX(refunded_ore, ?) END,
      refund_state = CASE WHEN refund_state = 'full' THEN 'full' ELSE ? END,
      note = CASE WHEN refund_state = 'full' AND ? = 'partial' THEN note ELSE COALESCE(?, note) END
    WHERE id = ?`).run(amount, amount, incoming, incoming, note, orderId);
  return orderById(orderId);
}

/**
 * Sparar tvistens läge på ordern. Ett avgjort utfall (won/lost) är slutgiltigt
 * och skrivs aldrig över av en fördröjd "created"-händelse, så en period kan
 * inte återaktiveras av en tvist som redan förlorats.
 */
/**
 * Orderns sammanvägda tvistläge, räknat ur samtliga tvister som hör till
 * ordern. Ett förlorat utfall väger tyngst, därefter en pågående tvist. En
 * vunnen tvist kan därför aldrig dölja en annan tvist som är öppen eller
 * förlorad. Returnerar null när inga tvister är kopplade till ordern.
 */
/**
 * H3.5: en äldre tvistrad kan sakna outcome men ändå vara avgjord (status
 * won/lost). Utan den här fallbacken räknades en vunnen tvist som "open" och
 * kunde pausa en aktiv period vid en omkörning.
 */
const disputeOutcomeOf = (row) => row.outcome
  ?? (row.status === 'won' || row.status === 'lost' ? row.status : null);

export function orderDisputeSummary(orderId) {
  if (!orderId) return null;
  const rows = db.prepare('SELECT outcome, status FROM payment_disputes WHERE order_id = ?').all(orderId);
  if (!rows.length) return null;
  if (rows.some((row) => disputeOutcomeOf(row) === 'lost')) return 'lost';
  if (rows.some((row) => !disputeOutcomeOf(row))) return 'open';
  if (rows.some((row) => disputeOutcomeOf(row) === 'won')) return 'won';
  return null;
}

/**
 * Sparar tvistens läge på ordern. Sammanfattningen räknas fram ur alla
 * tvistrader, inte ur den enskilda händelsen: en senare tvist kan därför inte
 * skriva över en tidigare, och en vunnen tvist kan inte lämna ordern som "won"
 * medan en annan tvist är förlorad. Saknas tvistrader (t.ex. en händelse som
 * bara bär order-id) används händelsens läge som förut.
 */
/**
 * @param {string} orderId
 * @param {{ state: 'open'|'won'|'lost', disputeId?: string|null, note?: string|null }} options
 */
export function recordOrderDispute(orderId, { state, disputeId = null, note = null }) {
  if (!['open', 'won', 'lost'].includes(state)) return null;
  const row = orderById(orderId);
  if (!row) return null;
  const summary = orderDisputeSummary(orderId) ?? state;
  db.prepare(`UPDATE payment_orders SET
      dispute_state = ?,
      dispute_id = COALESCE(dispute_id, ?),
      note = COALESCE(?, note)
    WHERE id = ?`).run(summary, disputeId, note, orderId);
  return orderById(orderId);
}

/**
 * Ordern som hör till en Stripe-betalning (payment_intent). Bara exakt en
 * träff godtas: ett delat betalnings-id får aldrig leda till en automatisk
 * åtgärd mot en av ordrarna.
 */
export const orderByPaymentIntent = (paymentIntent) => {
  if (!paymentIntent) return null;
  const rows = db.prepare('SELECT * FROM payment_orders WHERE payment_intent = ?').all(paymentIntent);
  return rows.length === 1 ? rows[0] : null;
};

/**
 * Ordern som sparat ett visst charge-id. Bara exakt en träff godtas; flera
 * träffar (som inte ska kunna uppstå) ger null, så ingen automatisk åtgärd
 * gissas mot fel kund.
 */
export const orderByChargeId = (chargeId) => {
  if (!chargeId) return null;
  const rows = db.prepare('SELECT * FROM payment_orders WHERE charge_id = ?').all(chargeId);
  return rows.length === 1 ? rows[0] : null;
};

/**
 * Sparar charge-id och eventuell payment_intent på ordern när Stripe lämnat
 * dem tillsammans. Skriver aldrig över ett redan sparat värde.
 */
export function linkChargeToOrder(orderId, chargeId, paymentIntent = null) {
  if (!orderId || !chargeId) return 0;
  return db.prepare(`UPDATE payment_orders SET
      charge_id = COALESCE(charge_id, ?),
      payment_intent = COALESCE(payment_intent, ?)
    WHERE id = ?`).run(chargeId, paymentIntent, orderId).changes;
}

// -------------------------------------------------- Stripe-händelser och avstämning

/** True när Stripe-händelsen redan har hanterats klart. */
export const stripeEventSeen = (eventId) =>
  Boolean(eventId && db.prepare('SELECT 1 FROM stripe_events WHERE event_id = ?').get(eventId));

/** Markerar en Stripe-händelse som hanterad. Dubbletter ignoreras. */
export function recordStripeEvent(eventId, eventType) {
  // Samma smala konfliktmål som i outboxen: en dubblett av samma event-id är
  // idempotent, men andra begränsningsfel får inte tystas.
  db.prepare(`INSERT INTO stripe_events (event_id, event_type, handled_at) VALUES (?, ?, ?)
    ON CONFLICT(event_id) DO NOTHING`).run(eventId, eventType, nowIso());
}

/**
 * Sparar en avstämningspost för en betalning som inte kunde hanteras
 * automatiskt. Ett unikt event-id gör att upprepade leveranser av samma händelse
 * bara ger en post. Endast nödvändiga betalningsuppgifter sparas – aldrig
 * kortdata och aldrig hela den råa webhook-payloaden.
 */
/**
 * @param {{ eventId: string, eventType: string, sessionId?: string|null,
 *   paymentReference?: string|null, orderId?: string|null, amountOre?: number|null,
 *   currency?: string|null, reason: string, eventCreatedAt?: string|null }} incident
 */
export function noteStripeIncident({
  eventId, eventType, sessionId = null, paymentReference = null, orderId = null,
  amountOre = null, currency = null, reason, eventCreatedAt = null,
}) {
  const result = db.prepare(`INSERT INTO stripe_incidents
    (event_id, event_type, session_id, payment_reference, order_id, amount_ore, currency, reason, event_created_at, received_at, resolved_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)
    ON CONFLICT(event_id) DO NOTHING`)
    .run(eventId, eventType, sessionId, paymentReference, orderId, amountOre, currency, reason, eventCreatedAt, nowIso());
  return { created: result.changes > 0 };
}

/**
 * Stänger avstämningsposten när händelsen senare har kunnat hanteras. Status
 * och historik uppdateras samtidigt, så att en automatiskt löst post inte
 * ligger kvar som öppen i adminvyn.
 */
export function resolveStripeIncident(eventId, note = 'Löst automatiskt när händelsen kunde hanteras vid en ny leverans.') {
  if (!eventId) return false;
  const row = db.prepare('SELECT status FROM stripe_incidents WHERE event_id = ? AND resolved_at IS NULL')
    .get(eventId);
  if (!row) return false;
  const ts = nowIso();
  db.prepare(`UPDATE stripe_incidents SET resolved_at = ?, status = 'resolved',
      resolution_note = COALESCE(resolution_note, ?)
    WHERE event_id = ? AND resolved_at IS NULL`).run(ts, note, eventId);
  db.prepare(`INSERT INTO stripe_incident_events
    (id, event_id, action, from_status, to_status, note, actor_user_id, created_at)
    VALUES (?, ?, 'auto-resolved', ?, 'resolved', ?, NULL, ?)`)
    .run(newId(), eventId, row.status ?? 'open', note, ts);
  return true;
}

/**
 * Stänger de tvistposter som skapades innan betalningen kunde kopplas till en
 * order. Anropas när betalningen kommit och läget har tillämpats: posten är då
 * inte längre olöst utan bara ett spår av en sen leverans.
 */
export function resolveDisputeIncidentsForPayment(paymentIntent) {
  if (!paymentIntent) return 0;
  const rows = db.prepare(`SELECT event_id FROM stripe_incidents
    WHERE payment_reference = ? AND resolved_at IS NULL AND reason = 'DISPUTE_UNKNOWN_ORDER'`).all(paymentIntent);
  let resolved = 0;
  for (const row of rows) {
    if (resolveStripeIncident(row.event_id, 'Tvisten kunde kopplas till ordern när betalningen registrerades.')) {
      resolved += 1;
    }
  }
  return resolved;
}

/**
 * En delåterbetalning som senare blir full ska inte lämna en öppen
 * manualpost. Alla öppna PARTIAL_REFUND_MANUAL-poster för ordern stängs med
 * spår i historiken.
 */
export function resolvePartialRefundIncidents(orderId, note = 'Delåterbetalningen har blivit en full återbetalning. Premium återkallades.') {
  if (!orderId) return 0;
  const rows = db.prepare(`SELECT event_id FROM stripe_incidents
    WHERE order_id = ? AND resolved_at IS NULL AND reason = 'PARTIAL_REFUND_MANUAL'`).all(orderId);
  let resolved = 0;
  for (const row of rows) {
    if (resolveStripeIncident(row.event_id, note)) resolved += 1;
  }
  return resolved;
}

// ------------------------------------------------------------ periodens status

/** Prenumerationen som skapades av en order. */
export function subscriptionForOrder(orderId) {
  return db.prepare('SELECT * FROM subscriptions WHERE reference = ?').get(`order:${orderId}`) ?? null;
}

/**
 * H3.6.4: skriver den append-only granskningsraden för en automatisk
 * statusövergång. Raden skapas bara av statuslagret och bara när statusen
 * faktiskt ändrades, så en dubblerad händelse eller en period som redan står i
 * målstatusen aldrig kan ge en falsk övergång eller en andra rad. Utföraren är
 * 'system' om inget annat anges – ingen inloggad användare ligger bakom en
 * webhook.
 */
function writeSubscriptionAudit({ audit, subscriptionId, from, to, note }) {
  const action = audit.action
    ?? (to === 'revoked' ? 'premium-revoke' : to === 'paused' ? 'premium-pause' : 'premium-resume');
  return db.prepare(`INSERT INTO payment_admin_actions
    (id, order_id, subscription_id, incident_event_id, action, from_status, to_status, reason, actor_user_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    newId(), audit.orderId, subscriptionId, audit.eventId ?? null, action,
    from, to, String(audit.reason ?? note ?? '').slice(0, 300),
    audit.actorUserId ?? 'system', nowIso(),
  ).changes;
}

/**
 * Ändrar status på en period. Raden och hela betalningshistoriken ligger kvar;
 * bara behörigheten påverkas. Tillåtna övergångar anges av anroparen så att en
 * fördröjd händelse inte kan återaktivera en återkallad period.
 *
 * H3.6.4: när `audit` anges skrivs granskningsraden i samma transaktion som
 * statusen. En misslyckad insättning rullar därför tillbaka både statusen,
 * outbox-raden och raden – och bara en verklig övergång sparas.
 */
/**
 * @param {string} subscriptionId @param {string[]} from @param {string} to
 * @param {string|null} note @param {string} eventType
 * @param {{ audit?: SubscriptionAudit|null }} [options]
 */
function setSubscriptionStatus(subscriptionId, from, to, note, eventType, { audit = null } = {}) {
  // Statusändringen och outbox-raden är en enda transaktion. Misslyckas
  // insättningen rullas statusen tillbaka, så appens Premium och de externa
  // abonnemangshändelserna kan inte glida isär. Ingen extern tjänst anropas
  // här; leveransen sker först efter commit.
  return withTransaction(() => {
    const allowed = from.map(() => '?').join(', ');
    // Statusen före åtgärden läses i transaktionen, så granskningsradens
    // from_status är den verkliga statusen och inte ett värde som lästes före
    // en samtidig övergång.
    const before = db.prepare('SELECT status FROM subscriptions WHERE id = ?')
      .get(subscriptionId)?.status ?? null;
    // status_seq ökar bara när statusen faktiskt ändras. Det ger varje
    // övergång ett eget löpnummer även om två sker i samma millisekund, och
    // låter heal-vägen (redan i målstatus) återanvända samma dedupe-nyckel.
    const changed = db.prepare(`UPDATE subscriptions SET status = ?, status_note = ?, status_updated_at = ?,
        status_seq = CASE WHEN status = ? THEN status_seq ELSE status_seq + 1 END
      WHERE id = ? AND status IN (${allowed})`)
      .run(to, note, nowIso(), to, subscriptionId, ...from).changes;
    const row = db.prepare('SELECT * FROM subscriptions WHERE id = ?').get(subscriptionId) ?? null;
    // Bara en verklig övergång lämnar en rad. En redan utförd åtgärd (t.ex. en
    // dubblerad webhook) ändrar ingenting och ger därför ingen ny rad.
    if (changed && audit) {
      writeSubscriptionAudit({ audit, subscriptionId, from: before, to, note });
    }
    if (eventType && row) {
      if (changed) {
        enqueueSubscriptionEvent(row, eventType, note);
      } else if (row.status === to) {
        // Perioden är redan i målstatusen. En tidigare outbox-insättning kan ha
        // misslyckats (då rullades även statusen tillbaka), eller så skedde
        // övergången innan webhooks konfigurerades. Ett förnyat försök ska
        // därför säkert kunna köa händelsen igen. Samma dedupe-nyckel gör
        // anropet idempotent när raden redan finns.
        enqueueSubscriptionEvent(row, eventType, note);
      }
    }
    return row;
  });
}

/**
 * Granskningsunderlag för en automatisk statusövergång.
 * @typedef {{ orderId?: string|null, eventId?: string|null, action?: string, reason?: string|null,
 *   actorUserId?: string|null, type?: string, source?: string,
 *   actionMap?: Record<string, string> }} SubscriptionAudit
 */

/**
 * Pausar en aktiv period vid en öppen tvist.
 * @param {string} id @param {string|null} [note] @param {{ audit?: SubscriptionAudit|null }} [options]
 */
export const pauseSubscription = (id, note = null, options = {}) =>
  setSubscriptionStatus(id, ['active'], 'paused', note, 'subscription.paused', options);

/**
 * Återställer en pausad period när tvisten vanns – men bara om perioden
 * fortfarande gäller. En pausad period som redan gått ut får inte bli "active":
 * behörigheten styrs av expires_at, så statusen skulle bara vara vilseledande
 * och en återupptagningshändelse skulle beskriva Premium som inte finns.
 * Anroparen får tillbaka raden med resumeBlocked = 'EXPIRED' och ingen
 * händelse köas.
 */
/**
 * @param {string} id @param {string|null} [note] @param {{ audit?: SubscriptionAudit|null }} [options]
 */
export function resumeSubscription(id, note = null, options = {}) {
  const row = db.prepare('SELECT * FROM subscriptions WHERE id = ?').get(id) ?? null;
  if (!row) return null;
  if (row.status === 'paused' && new Date(String(row.expires_at)).getTime() <= Date.now()) {
    // Ingen övergång skedde: avvisningen ger ingen granskningsrad här.
    return { ...row, resumeBlocked: 'EXPIRED' };
  }
  return setSubscriptionStatus(id, ['paused'], 'active', note, 'subscription.resumed', options);
}

/**
 * Återkallar Premium efter förlorad tvist eller full återbetalning.
 * @param {string} id @param {string|null} [note] @param {{ audit?: SubscriptionAudit|null }} [options]
 */
export const revokeSubscription = (id, note = null, options = {}) =>
  setSubscriptionStatus(id, ['active', 'paused'], 'revoked', note, 'subscription.revoked', options);

// ---------------------------------------------------------------- tvister

const disputeById = (disputeId) =>
  db.prepare('SELECT * FROM payment_disputes WHERE dispute_id = ?').get(disputeId) ?? null;

/**
 * H3.6.8 (A1): knyter köposten för en tvist till den händelse som senast
 * ändrade beviset (status/utfall) – inte till den senast levererade
 * händelsen. En fördröjd "created" efter ett slutgiltigt utfall ändrar inget
 * bevis och får därför inte flytta köpostens event-id.
 *
 * H3.6.10 (A1-1): en post som redan körts klart får inte behålla ett gammalt
 * event-id när beviset faktiskt ändras. Den öppnas då igen som 'pending' med
 * det nya event-id:t, så att en avslutande händelse som kom efter att
 * arbetaren blev klar aldrig tappas. Lease släpps samtidigt; en samtidig
 * arbetare kan därför köra om posten, men åtgärden är idempotent och skriver
 * bara en ny granskningsrad vid en verklig statusövergång.
 */
function trackDisputeEvidenceEvent({ before, after, eventId }) {
  if (!eventId || !after) return 0;
  const changed = !before
    || (before.status ?? null) !== (after.status ?? null)
    || (before.outcome ?? null) !== (after.outcome ?? null);
  if (!changed) return 0;
  const now = nowIso();
  return db.prepare(`UPDATE payment_reconciliation
    SET event_id = ?, updated_at = ?,
      state = CASE WHEN state = 'done' THEN 'pending' ELSE state END,
      next_attempt_at = CASE WHEN state = 'done' THEN ? ELSE next_attempt_at END,
      lease_owner = CASE WHEN state = 'done' THEN NULL ELSE lease_owner END,
      lease_until = CASE WHEN state = 'done' THEN NULL ELSE lease_until END
    WHERE key = ?`).run(eventId, now, now, `dispute:${after.dispute_id}`).changes;
}

/**
 * Sparar en tvist. Ett slutgiltigt utfall skrivs aldrig över, så att en
 * fördröjd händelse inte kan ändra en redan avgjord tvist.
 * @param {{ disputeId: string, orderId?: string|null, userId?: string|null,
 *   paymentIntent?: string|null, chargeId?: string|null, amountOre?: number|null,
 *   currency?: string|null, status: string, eventId?: string|null }} dispute
 */
export function recordDispute({
  disputeId, orderId = null, userId = null, paymentIntent = null, chargeId = null,
  amountOre = null, currency = null, status,
  // H3.6.8 (A1): händelsen som skrev beviset, så att kön kan peka på rätt
  // event när tvisten senare tillämpas av arbetaren.
  eventId = null,
}) {
  const before = disputeById(disputeId);
  const ts = nowIso();
  db.prepare(`INSERT INTO payment_disputes
    (dispute_id, order_id, user_id, payment_intent, charge_id, amount_ore, currency, status, outcome, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)
    ON CONFLICT(dispute_id) DO UPDATE SET
      status = CASE WHEN payment_disputes.outcome IS NULL THEN excluded.status ELSE payment_disputes.status END,
      order_id = COALESCE(payment_disputes.order_id, excluded.order_id),
      user_id = COALESCE(payment_disputes.user_id, excluded.user_id),
      payment_intent = COALESCE(payment_disputes.payment_intent, excluded.payment_intent),
      charge_id = COALESCE(payment_disputes.charge_id, excluded.charge_id),
      amount_ore = COALESCE(payment_disputes.amount_ore, excluded.amount_ore),
      currency = COALESCE(payment_disputes.currency, excluded.currency),
      updated_at = excluded.updated_at`)
    .run(disputeId, orderId, userId, paymentIntent, chargeId, amountOre, currency, status, ts, ts);
  // Bara en faktisk ändring av beviset får flytta köpostens event-id.
  trackDisputeEvidenceEvent({ before, after: disputeById(disputeId), eventId });
  // När charge-id och betalning nu är kända tillsammans kan en tidigare rad
  // med samma charge men utan betalning knytas till betalningen. Det är en
  // exakt koppling (ett charge tillhör en betalning), inte en gissning.
  if (paymentIntent && chargeId) {
    db.prepare('UPDATE payment_disputes SET payment_intent = COALESCE(payment_intent, ?) WHERE charge_id = ?')
      .run(paymentIntent, chargeId);
    db.prepare('UPDATE payment_refunds SET payment_intent = COALESCE(payment_intent, ?) WHERE charge_id = ?')
      .run(paymentIntent, chargeId);
  }
  return disputeById(disputeId);
}

/**
 * Tvistläget för en betalning, sammanvägt över alla tvister som hör till den.
 * Ett förlorat utfall väger tyngst, därefter en pågående tvist. Ett vunnet
 * utfall ger ingen ändring (perioden får vara aktiv).
 */
/**
 * @param {string} paymentIntent @param {string|null} [orderId]
 */
export function pendingDisputeState(paymentIntent, orderId = null) {
  if (!paymentIntent) return null;
  // Tvister som redan bundits till en annan order får aldrig påverka den här
  // ordern, även om betalnings-id:t skulle vara delat.
  const rows = orderId
    ? db.prepare(`SELECT outcome, status FROM payment_disputes
        WHERE payment_intent = ? AND (order_id IS NULL OR order_id = ?)`).all(paymentIntent, orderId)
    : db.prepare('SELECT outcome, status FROM payment_disputes WHERE payment_intent = ?').all(paymentIntent);
  if (!rows.length) return null;
  // Samma fallback som orderDisputeSummary: äldre rader kan sakna outcome men
  // ha en slutgiltig status.
  if (rows.some((row) => disputeOutcomeOf(row) === 'lost')) return 'lost';
  if (rows.some((row) => !disputeOutcomeOf(row))) return 'open';
  if (rows.some((row) => disputeOutcomeOf(row) === 'won')) return 'won';
  return null;
}

/**
 * Härleder en payment_intent ur ett charge-id, men bara när redan sparade
 * återbetalningar/tvister med samma charge-id pekar ut exakt en betalning.
 * Flera olika betalningar (eller ingen) ger null: då gissas ingen order, utan
 * händelsen blir en manuell avstämningspost. Charge-id:t är aldrig i sig en
 * ordernyckel.
 */
export function paymentIntentForCharge(chargeId) {
  if (!chargeId) return null;
  const rows = db.prepare(`SELECT payment_intent AS pi FROM payment_orders
      WHERE charge_id = ? AND payment_intent IS NOT NULL
    UNION
    SELECT payment_intent AS pi FROM payment_refunds
      WHERE charge_id = ? AND payment_intent IS NOT NULL
    UNION
    SELECT payment_intent AS pi FROM payment_disputes
      WHERE charge_id = ? AND payment_intent IS NOT NULL`).all(chargeId, chargeId, chargeId);
  const unique = [...new Set(rows.map((row) => row.pi))];
  return unique.length === 1 ? unique[0] : null;
}

/** Knyter tvister som sparats före betalningen till ordern. */
export function linkDisputesToOrder(paymentIntent, orderId) {
  if (!paymentIntent || !orderId) return 0;
  return db.prepare('UPDATE payment_disputes SET order_id = ? WHERE payment_intent = ? AND order_id IS NULL')
    .run(orderId, paymentIntent).changes;
}

// ---------------------------------------------------- återbetalningar före betalning

/**
 * Sparar en återbetalning som ännu inte kunnat kopplas till en order. Raden är
 * idempotent per event-id och behåller det högsta kända återbetalda beloppet,
 * så att en fördröjd eller upprepad leverans inte kan sänka läget.
 * @param {{ eventId: string, paymentIntent?: string|null, chargeId?: string|null,
 *   orderId?: string|null, amountOre?: number|null, refundedOre?: number|null,
 *   full?: boolean }} refund
 */
export function recordPendingRefund({
  eventId, paymentIntent = null, chargeId = null, orderId = null,
  amountOre = null, refundedOre = null, full = false,
}) {
  if (!eventId) return null;
  db.prepare(`INSERT INTO payment_refunds
    (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(event_id) DO UPDATE SET
      payment_intent = COALESCE(payment_refunds.payment_intent, excluded.payment_intent),
      charge_id = COALESCE(payment_refunds.charge_id, excluded.charge_id),
      order_id = COALESCE(payment_refunds.order_id, excluded.order_id),
      amount_ore = COALESCE(payment_refunds.amount_ore, excluded.amount_ore),
      refunded_ore = MAX(COALESCE(payment_refunds.refunded_ore, 0), COALESCE(excluded.refunded_ore, 0)),
      full = MAX(payment_refunds.full, excluded.full)`).run(
    eventId, paymentIntent, chargeId, orderId, amountOre, refundedOre, full ? 1 : 0, nowIso(),
  );
  if (paymentIntent && chargeId) {
    db.prepare('UPDATE payment_refunds SET payment_intent = COALESCE(payment_intent, ?) WHERE charge_id = ?')
      .run(paymentIntent, chargeId);
    db.prepare('UPDATE payment_disputes SET payment_intent = COALESCE(payment_intent, ?) WHERE charge_id = ?')
      .run(paymentIntent, chargeId);
  }
  return db.prepare('SELECT * FROM payment_refunds WHERE event_id = ?').get(eventId) ?? null;
}

/** Sammanvägt återbetalningsläge för en betalning som ännu saknar order. */
/**
 * @param {string} paymentIntent @param {string|null} [orderId]
 */
export function pendingRefundForPayment(paymentIntent, orderId = null) {
  if (!paymentIntent) return null;
  // Samma avgränsning som för tvister: en återbetalning som redan hör till en
  // annan order får inte tillämpas på den här.
  const row = orderId
    ? db.prepare(`SELECT SUM(full) AS full, MAX(refunded_ore) AS refunded, MAX(amount_ore) AS amount
        FROM payment_refunds WHERE payment_intent = ? AND (order_id IS NULL OR order_id = ?)`)
      .get(paymentIntent, orderId)
    : db.prepare(`SELECT SUM(full) AS full, MAX(refunded_ore) AS refunded, MAX(amount_ore) AS amount
        FROM payment_refunds WHERE payment_intent = ?`).get(paymentIntent);
  if (!row || (!row.full && row.refunded === null)) return null;
  return { full: Boolean(row.full), refundedOre: row.refunded, amountOre: row.amount };
}

/** Knyter sparade återbetalningar till ordern när betalningen registrerats. */
export function linkRefundsToOrder(paymentIntent, orderId) {
  if (!paymentIntent || !orderId) return 0;
  return db.prepare('UPDATE payment_refunds SET order_id = ? WHERE payment_intent = ? AND order_id IS NULL')
    .run(orderId, paymentIntent).changes;
}

/** Stänger återbetalningsposter som nu kunnat kopplas till en order. */
export function resolveRefundIncidentsForPayment(paymentIntent) {
  if (!paymentIntent) return 0;
  const rows = db.prepare(`SELECT event_id FROM stripe_incidents
    WHERE payment_reference = ? AND resolved_at IS NULL AND reason = 'REFUND_UNKNOWN_ORDER'`).all(paymentIntent);
  let resolved = 0;
  for (const row of rows) {
    if (resolveStripeIncident(row.event_id, 'Återbetalningen kunde kopplas till ordern när betalningen registrerades.')) {
      resolved += 1;
    }
  }
  return resolved;
}

/**
 * Sparade bevis för en avvikelse: den återbetalning och/eller tvist som hör
 * till händelsen, med de charge- och betalnings-id som faktiskt kunde sparas.
 * Används av adminflödet för att koppla och köra om utan att gissa.
 */
export function incidentPaymentEvidence(eventId, { sessionId = null } = {}) {
  const refund = eventId
    ? db.prepare('SELECT * FROM payment_refunds WHERE event_id = ?').get(eventId) ?? null
    : null;
  const dispute = sessionId
    ? db.prepare('SELECT * FROM payment_disputes WHERE dispute_id = ?').get(sessionId) ?? null
    : null;
  return {
    refund,
    dispute,
    chargeId: refund?.charge_id ?? dispute?.charge_id ?? null,
    paymentIntent: refund?.payment_intent ?? dispute?.payment_intent ?? null,
  };
}

/**
 * Kopplar en avvikelses sparade bevis till en order och tillämpar dem i samma
 * transaktion. Används bara efter att kopplingen verifierats (charge-id och
 * betalnings-id mot ordern och, när det går, mot Stripe).
 *
 * Åtgärden är idempotent: återbetalningsläget är monotont, tvistutfallet är
 * slutgiltigt och en statusövergång som redan skett köar ingen ny händelse.
 * Premium återkallas/pausas/återupptas genom samma funktioner som webhooken
 * använder, så outbox-raden skrivs i samma transaktion som statusen.
 */
/**
 * @param {string} orderId
 * @param {{ paymentIntent?: string|null, chargeId?: string|null, eventId?: string|null,
 *   disputeId?: string|null, origin?: string, auditActorId?: string|null,
 *   auditEventId?: string|null }} [options]
 */
export function applyChargeEvidenceToOrder(orderId, {
  paymentIntent = null, chargeId = null, eventId = null, disputeId = null,
  // H3.6: samma idempotenta tillämpning används av mutabakatskön. Etiketten
  // skiljer ett automatiskt försök från en manuell omkörning i historiken.
  origin = 'admin',
  // H3.6.2: när en automatisk körning ändrar Premium skrivs en append-only rad
  // med den här utföraren ('system') i samma transaktion som statusändringen.
  auditActorId = null,
  // H3.6.6 (F2): Stripes händelse som granskningsraden ska peka på. Skild från
  // eventId, som bara binder en återbetalningsrad: en tvist har sitt eget
  // event-id som aldrig får användas för att binda en återbetalning. Saknas
  // id:t lämnas kolumnen tom – inget värde hittas på.
  auditEventId = eventId,
} = {}) {
  const order = orderById(orderId);
  if (!order) return { ok: false, reason: 'ORDER_NOT_FOUND' };
  const label = origin === 'reconciliation' ? 'Automatisk mutabakat' : 'Manuell omkörning';
  return withTransaction(() => {
    let bound = 0;
    // Raden för själva händelsen binds först och exakt. Därefter binds övriga
    // rader med samma charge – men bara när de saknar order eller redan hör
    // till samma order. En rad som hör till en annan order rörs aldrig.
    if (eventId) {
      bound += Number(db.prepare(`UPDATE payment_refunds SET order_id = ?,
          payment_intent = COALESCE(payment_intent, ?)
        WHERE event_id = ?`).run(orderId, paymentIntent, eventId).changes);
    }
    if (disputeId) {
      bound += Number(db.prepare(`UPDATE payment_disputes SET order_id = ?,
          payment_intent = COALESCE(payment_intent, ?)
        WHERE dispute_id = ?`).run(orderId, paymentIntent, disputeId).changes);
    }
    if (chargeId) {
      bound += Number(db.prepare(`UPDATE payment_refunds SET order_id = ?,
          payment_intent = COALESCE(payment_intent, ?)
        WHERE charge_id = ? AND (order_id IS NULL OR order_id = ?)`)
        .run(orderId, paymentIntent, chargeId, orderId).changes);
      bound += Number(db.prepare(`UPDATE payment_disputes SET order_id = ?,
          payment_intent = COALESCE(payment_intent, ?)
        WHERE charge_id = ? AND (order_id IS NULL OR order_id = ?)`)
        .run(orderId, paymentIntent, chargeId, orderId).changes);
    }
    const refund = eventId
      ? db.prepare('SELECT * FROM payment_refunds WHERE event_id = ?').get(eventId) ?? null
      : null;
    const dispute = disputeId
      ? db.prepare('SELECT * FROM payment_disputes WHERE dispute_id = ?').get(disputeId) ?? null
      : null;
    const actions = [];
    // H3.5: omkörningen ska ge samma spår i ordern som webhooken. Noten och
    // stängningen av en tidigare delåterbetalningspost gjordes tidigare bara i
    // webhookvägen, så en omkörning lämnade en inaktuell manuell post kvar.
    if (refund) {
      recordOrderRefund(orderId, {
        full: Boolean(refund.full),
        refundedOre: refund.refunded_ore == null ? null : Number(refund.refunded_ore),
        note: `${label}: återbetalning registrerad från sparade bevis.`,
      });
      appendOrderNote(orderId, refund.full
        ? `Återbetald i sin helhet (${label.toLowerCase()}). Premium återkallades.`
        : `Delåterbetalning ${refund.refunded_ore ?? '?'} av ${refund.amount_ore ?? '?'} öre (${label.toLowerCase()}). Kräver manuell bedömning av Premium.`);
      if (refund.full) resolvePartialRefundIncidents(orderId);
      actions.push(refund.full ? 'refund:full' : 'refund:partial');
    }
    if (dispute) {
      // Utfallet är det som sparats; äldre rader kan sakna outcome men ha en
      // slutgiltig status. Utan den fallbacken blev en avgjord tvist "open"
      // och kunde pausa en aktiv period vid en omkörning.
      const state = dispute.outcome === 'lost' ? 'lost'
        : dispute.outcome === 'won' ? 'won'
          : dispute.status === 'lost' ? 'lost'
            : dispute.status === 'won' ? 'won' : 'open';
      recordOrderDispute(orderId, {
        state, disputeId,
        note: `${label}: tvist ${state}.`,
      });
      appendOrderNote(orderId, state === 'lost'
        ? `Tvist förlorad (${label.toLowerCase()}). Premium återkallades.`
        : state === 'won'
          ? `Tvist vunnen (${label.toLowerCase()}).`
          : `Tvist öppnad (${label.toLowerCase()}). Premium pausades.`);
      actions.push(`dispute:${state}`);
    }
    const fresh = orderById(orderId);
    const subscription = subscriptionForOrder(orderId);
    // H3.6.8 (A1): kön kan ha fått ett nyare bevis-event efter att arbetaren
    // tog sin lease. Den läses därför om inne i transaktionen, så att raden
    // pekar på den händelse vars bevis faktiskt tillämpas – inte nödvändigtvis
    // det event som råkade ligga i den claimade raden.
    const evidenceEventId = disputeId
      ? db.prepare('SELECT event_id FROM payment_reconciliation WHERE key = ?')
        .get(`dispute:${disputeId}`)?.event_id ?? auditEventId
      : auditEventId;
    // H3.6.4: granskningsraden skrivs av statuslagret i samma transaktion som
    // övergången. Här byggs bara underlaget, så en övergång aldrig kan få två
    // rader och en oförändrad status aldrig får en falsk rad.
    /** @param {string} to @returns {SubscriptionAudit|null} */
    const auditFor = (to) => (auditActorId ? {
      orderId,
      eventId: evidenceEventId == null ? null : String(evidenceEventId),
      actorUserId: auditActorId,
      action: 'reconciliation-apply',
      reason: `${label}: ${to === 'revoked' ? 'Premium återkallades'
        : to === 'paused' ? 'Premium pausades' : 'Premium återupptogs'}.`,
    } : null);
    let applied = 'none';
    if (subscription) {
      if (fresh?.refund_state === 'full' && subscription.status !== 'revoked') {
        revokeSubscription(String(subscription.id), `${label}: full återbetalning`, { audit: auditFor('revoked') });
        applied = 'revoked';
      } else if (fresh?.dispute_state === 'lost' && subscription.status !== 'revoked') {
        revokeSubscription(String(subscription.id), `${label}: förlorad tvist`, { audit: auditFor('revoked') });
        applied = 'revoked';
      } else if (fresh?.dispute_state === 'open' && subscription.status === 'active') {
        pauseSubscription(String(subscription.id), `${label}: öppen tvist`, { audit: auditFor('paused') });
        applied = 'paused';
      } else if (fresh?.dispute_state === 'won' && subscription.status === 'paused') {
        const resumed = resumeSubscription(String(subscription.id), `${label}: tvist vunnen`, { audit: auditFor('active') });
        applied = resumed?.resumeBlocked === 'EXPIRED' ? 'expired' : 'resumed';
      } else {
        applied = String(subscription.status);
      }
    }
    return {
      ok: true,
      order: fresh,
      actions,
      applied,
      bound,
      hasSubscription: Boolean(subscription),
      orderPaid: fresh?.status === 'paid',
    };
  });
}

/**
 * Markerar tvisten som avgjord. Utfallet kan inte ändras i efterhand.
 * H3.6.10 (A1-2): anropas även från konfliktdalen, så att ett terminalt
 * closed/lost får ett bestående outcome och en sen created/needs_response
 * aldrig kan skriva tillbaka en icke-terminal status.
 */
/**
 * @param {string} disputeId @param {string} outcome @param {string|null} [eventId]
 */
export function closeDispute(disputeId, outcome, eventId = null) {
  const before = disputeById(disputeId);
  db.prepare("UPDATE payment_disputes SET status = 'closed', outcome = COALESCE(outcome, ?), updated_at = ? WHERE dispute_id = ?")
    .run(outcome, nowIso(), disputeId);
  const after = disputeById(disputeId);
  // Den avslutande händelsen är beviset som arbetaren kommer att tillämpa.
  trackDisputeEvidenceEvent({ before, after, eventId });
  return after;
}

/**
 * Markerar väntande ordrar vars giltighetstid passerat som utgångna. Statusen
 * är tydlig i listan, men en sen betalning kan fortfarande aktivera perioden.
 */
export function expireStaleOrders(userId = null) {
  const now = nowIso();
  if (userId) {
    db.prepare(`UPDATE payment_orders SET status = 'expired'
      WHERE user_id = ? AND status = 'pending' AND expires_at IS NOT NULL AND expires_at < ?`)
      .run(userId, now);
  } else {
    db.prepare(`UPDATE payment_orders SET status = 'expired'
      WHERE status = 'pending' AND expires_at IS NOT NULL AND expires_at < ?`)
      .run(now);
  }
}

/** Betalningsuppgifter för fakturaflödet. Sätts av skolan via miljövariabler. */
export function invoiceInstructions() {
  return {
    recipient: process.env.PAYMENT_RECIPIENT || 'StudyReward',
    bankgiro: process.env.PAYMENT_BANKGIRO || null,
    swish: process.env.PAYMENT_SWISH || null,
    email: process.env.PAYMENT_EMAIL || null,
  };
}

/** Sant när fakturaflödet har minst en betalväg som kunden faktiskt kan använda. */
export function invoiceConfigured(env = process.env) {
  return Boolean(String(env.PAYMENT_BANKGIRO ?? '').trim()
    || String(env.PAYMENT_SWISH ?? '').trim()
    || String(env.PAYMENT_EMAIL ?? '').trim());
}

// ---------------------------------------------------------------- Stripe

// Testsviten pekar STRIPE_API_BASE mot en lokal attrapp så att hela
// orderlivscykeln kan köras utan riktiga betalningar. Adressen används bara när
// NODE_ENV är exakt "test"; i alla andra miljöer – även när NODE_ENV saknas –
// används riktig Stripe, så att en testattrapp aldrig kan aktiveras i drift.
export const stripeApiBase = (env = process.env) =>
  env.NODE_ENV === 'test' && env.STRIPE_API_BASE
    ? String(env.STRIPE_API_BASE)
    : 'https://api.stripe.com/v1';

const STRIPE_BASE = stripeApiBase();

function stripeForm(params, prefix = '') {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    const name = prefix ? `${prefix}[${key}]` : key;
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      value.forEach((item, index) => parts.push(...stripeForm(item, `${name}[${index}]`)));
    } else if (typeof value === 'object') {
      parts.push(...stripeForm(value, name));
    } else {
      parts.push(`${encodeURIComponent(name)}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts;
}

/**
 * Ett Stripe-fel med en maskinläsbar klassificering. H3.4: alla fel får inte
 * bli samma `null` – en timeout måste kunna retryas medan ett 404 eller en
 * felkonfigurerad nyckel inte får skapa en oändlig retry-loop. `kind` beskriver
 * felet, `status` HTTP-koden och `retryable` om ett nytt försök kan lyckas.
 */
export class StripeRequestError extends Error {
  constructor(kind, message, { status = null, retryable = false } = {}) {
    super(message);
    this.name = 'StripeRequestError';
    this.kind = kind;
    this.status = status;
    this.retryable = retryable;
  }
}

/** HTTP-status som betyder "försök igen" snarare än "fel i konfigurationen". */
const RETRYABLE_KINDS = new Set(['timeout', 'network', 'http_5xx', 'http_429', 'http_408']);

const kindForStatus = (status) => {
  if (status === 401) return 'http_401';
  if (status === 403) return 'http_403';
  if (status === 404) return 'http_404';
  if (status === 408) return 'http_408';
  if (status === 429) return 'http_429';
  if (status >= 500) return 'http_5xx';
  return 'http_4xx';
};

async function stripeRequest(pathname, params, { timeoutMs = 20_000 } = {}) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new StripeRequestError('not_configured', 'PAYMENTS_NOT_CONFIGURED');
  let response;
  try {
    response = await fetch(`${STRIPE_BASE}${pathname}`, {
      method: params ? 'POST' : 'GET',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Stripe-Version': '2024-06-20',
      },
      body: params ? stripeForm(params).join('&') : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    // AbortSignal.timeout ger TimeoutError; en nätverksstörning ger TypeError.
    const failure = /** @type {{ name?: string, message?: string }} */ (error);
    const timeout = failure?.name === 'TimeoutError' || failure?.name === 'AbortError';
    throw new StripeRequestError(
      timeout ? 'timeout' : 'network',
      timeout ? 'Stripe svarade inte i tid' : String(failure?.message || error),
      { retryable: true },
    );
  }
  // Svaret från Stripe är dynamisk JSON. Typen är medvetet `any`: fälten
  // kontrolleras vid varje användning (t.ex. payment_status), och ett försök
  // att beskriva hela Stripe-schemat här skulle bli en kopia som glider isär.
  /** @type {any} */
  let data = null;
  let parsed = false;
  try {
    data = await response.json();
    parsed = true;
  } catch {
    data = null;
  }
  if (!response.ok) {
    const kind = kindForStatus(response.status);
    const message = data?.error?.message || `Stripe svarade ${response.status}`;
    throw new StripeRequestError(kind, message, {
      status: response.status, retryable: RETRYABLE_KINDS.has(kind),
    });
  }
  // Ett 200-svar som inte går att läsa som ett JSON-objekt är inte ett lyckat
  // anrop. Det får aldrig tolkas som "betalningen saknar koppling".
  if (!parsed || data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new StripeRequestError('invalid_json', 'Stripe svarade med ett ogiltigt svar', {
      status: response.status,
    });
  }
  return data;
}

/**
 * Hämtar ett charges payment_intent från Stripe när en charge-händelse saknar
 * det. Kopplingen ägs av Stripe och är därför auktoritativ – den gissas aldrig
 * fram ur belopp, tid eller metadata.
 *
 * Anropet görs aldrig i testsviten utan lokal attrapp (NODE_ENV=test kräver
 * STRIPE_API_BASE), och misslyckas det returneras null: händelsen sparas då som
 * en öppen avstämningspost i stället för att bli en felaktig aktivering.
 */
export async function lookupChargePaymentIntent(chargeId) {
  if (!chargeId) return { ok: false, kind: 'no_charge', retryable: false };
  if (!process.env.STRIPE_SECRET_KEY) return { ok: false, kind: 'not_configured', retryable: false };
  if (process.env.NODE_ENV === 'test' && !process.env.STRIPE_API_BASE) {
    return { ok: false, kind: 'not_configured', retryable: false };
  }
  let charge;
  try {
    charge = await stripeRequest(`/charges/${encodeURIComponent(chargeId)}`, null, { timeoutMs: 5_000 });
  } catch (error) {
    if (error instanceof StripeRequestError) {
      return { ok: false, kind: error.kind, status: error.status, retryable: error.retryable === true };
    }
    return { ok: false, kind: 'unexpected', retryable: false };
  }
  const raw = charge.payment_intent;
  const paymentIntent = paymentIntentOf(raw);
  if (paymentIntent) return { ok: true, paymentIntent };
  // Ett uttryckligt null är ett giltigt svar men ger ingen koppling. Ett annat
  // format (t.ex. ett tal eller ett objekt utan id) är ett oväntat svar.
  if (raw === null || raw === undefined) return { ok: false, kind: 'missing_intent', retryable: false };
  return { ok: false, kind: 'unexpected', retryable: false };
}

/**
 * Som `lookupChargePaymentIntent`, men behåller det gamla kontraktet: det
 * härledda betalnings-id:t eller null. Används där anroparen bara behöver
 * värdet; den som behöver veta om felet kan retryas använder den klassificerade
 * varianten.
 */
export async function chargePaymentIntent(chargeId) {
  const result = await lookupChargePaymentIntent(chargeId);
  return result.ok ? result.paymentIntent : null;
}

/**
 * Hämtar de charge-id som hör till en betalning. `latest_charge` är Stripes
 * auktoritativa koppling; `charges.data` läses också när API-versionen skickar
 * med den, så att en betalning med flera försök inte tappar en charge.
 * Ingen gissning görs ur belopp eller metadata.
 */
export async function lookupPaymentIntentCharges(paymentIntent) {
  if (!paymentIntent) return { ok: false, kind: 'no_payment', retryable: false };
  if (!process.env.STRIPE_SECRET_KEY) return { ok: false, kind: 'not_configured', retryable: false };
  if (process.env.NODE_ENV === 'test' && !process.env.STRIPE_API_BASE) {
    return { ok: false, kind: 'not_configured', retryable: false };
  }
  let intent;
  try {
    intent = await stripeRequest(`/payment_intents/${encodeURIComponent(paymentIntent)}`, null, { timeoutMs: 5_000 });
  } catch (error) {
    if (error instanceof StripeRequestError) {
      return { ok: false, kind: error.kind, status: error.status, retryable: error.retryable === true };
    }
    return { ok: false, kind: 'unexpected', retryable: false };
  }
  const ids = new Set();
  const latest = typeof intent.latest_charge === 'string'
    ? intent.latest_charge
    : (typeof intent.latest_charge?.id === 'string' ? intent.latest_charge.id : null);
  if (latest) ids.add(latest);
  if (Array.isArray(intent?.charges?.data)) {
    for (const charge of intent.charges.data) {
      if (typeof charge?.id === 'string') ids.add(charge.id);
    }
  }
  if (!ids.size) return { ok: false, kind: 'missing_charge', retryable: false };
  return { ok: true, chargeIds: [...ids] };
}

/**
 * Charge-id:n som sparats på en återbetalning eller tvist men ännu inte kunnat
 * kopplas till en betalning. De är det varaktiga minnet av en händelse vars
 * Stripe-uppslag misslyckades: raden finns kvar även när själva eventet
 * markerats som hanterat.
 */
export function unresolvedChargeIds({ orderId = null } = {}) {
  // H3.5: rader som redan hör till en annan order kan aldrig påverka den här
  // ordern – en charge tillhör exakt en betalning och en betalning exakt en
  // order. De filtreras därför bort, så att en annan kunds ospårade rad inte
  // tvingar fram ett extra Stripe-anrop (och därmed en spärr) för den här
  // kunden. Rader utan orderkoppling är fortfarande globala: de kan höra till
  // vilken betalning som helst och måste därför verifieras.
  return db.prepare(`SELECT charge_id FROM payment_refunds
      WHERE charge_id IS NOT NULL AND payment_intent IS NULL
        AND (? IS NULL OR order_id IS NULL OR order_id = ?)
    UNION
    SELECT charge_id FROM payment_disputes
      WHERE charge_id IS NOT NULL AND payment_intent IS NULL
        AND (? IS NULL OR order_id IS NULL OR order_id = ?)`)
    .all(orderId, orderId, orderId, orderId)
    .map((row) => row.charge_id);
}

/**
 * Kopplar sparade charge-only-poster till en betalning när betalningen är känd.
 *
 * Kallas innan en order får aktiveras. Finns inga okopplade poster görs inget
 * externt anrop alls. Finns de, frågas Stripe vilka charges som hör till
 * betalningen – och bara ett exakt charge-id får binda en rad. Kan Stripe inte
 * svara returneras felet, och anroparen får då inte aktivera Premium: en
 * återbetalning som inte kunnat verifieras får aldrig lämna ett aktivt Premium.
 */
export async function linkPendingChargeEventsToPayment(paymentIntent, {
  requirePayment = false, orderId = null,
} = {}) {
  const pending = unresolvedChargeIds({ orderId });
  if (!paymentIntent) {
    // H3.5: en betald checkout utan payment_intent går inte att verifiera mot
    // Stripe. Kräver anroparen en verifierad betalning får den aldrig aktivera
    // – inte ens när det inte finns några ospårade rader. Det är samma
    // fail-closed-politik i webhooken och i confirmCheckout.
    if (requirePayment) return { ok: false, kind: 'no_payment', retryable: false };
    if (!pending.length) return { ok: true, linked: 0, checked: 0 };
    return { ok: false, kind: 'no_payment', retryable: false };
  }
  if (!pending.length) return { ok: true, linked: 0, checked: 0 };
  const lookup = await lookupPaymentIntentCharges(paymentIntent);
  if (!lookup.ok && lookup.kind === 'missing_charge') {
    // Stripe svarade att betalningen inte har någon charge. Då finns ingen
    // charge som en sparad rad kan höra till, så inget kan kopplas – men
    // betalningen är fortfarande verifierad och får aktiveras.
    return { ok: true, linked: 0, checked: pending.length };
  }
  if (!lookup.ok) {
    // H3.5: bara den här orderns egna ospårade rader får spärra dess betalning.
    // En rad utan orderkoppling kan höra till vilken betalning som helst; den
    // verifieras när Stripe svarar och ligger kvar som avvikelse tills dess.
    // Annars skulle en enda okänd charge (t.ex. från en annan kund) stoppa
    // checkouten så fort Stripe inte kan svara – utan att det går att avgöra om
    // raden ens hör till den här betalningen. Den egna osäkerheten är alltid
    // fail-closed.
    // H3.6: bara en rad som redan hör till den här ordern får spärra dess
    // betalning. Utan order-id (äldre session) finns ingen egen rad att vara
    // fail-closed på, och då får en global rad aldrig blockera en annan kunds
    // aktivering – den ligger kvar som avstämningspost i stället.
    const own = orderId
      ? Number(db.prepare(`SELECT
            (SELECT COUNT(*) FROM payment_refunds WHERE order_id = ? AND payment_intent IS NULL)
          + (SELECT COUNT(*) FROM payment_disputes WHERE order_id = ? AND payment_intent IS NULL) AS n`)
        .get(orderId, orderId)?.n ?? 0)
      : 0;
    if (!own) return { ok: true, linked: 0, checked: pending.length, deferred: true };
    return lookup;
  }
  const matched = pending.filter((id) => (lookup.chargeIds ?? []).includes(id));
  if (!matched.length) return { ok: true, linked: 0, checked: pending.length };
  const linked = withTransaction(() => {
    let changes = 0;
    for (const chargeId of matched) {
      changes += Number(db.prepare(`UPDATE payment_refunds SET payment_intent = ?
        WHERE charge_id = ? AND payment_intent IS NULL`).run(paymentIntent, chargeId).changes);
      changes += Number(db.prepare(`UPDATE payment_disputes SET payment_intent = ?
        WHERE charge_id = ? AND payment_intent IS NULL`).run(paymentIntent, chargeId).changes);
    }
    return changes;
  });
  return { ok: true, linked, checked: pending.length };
}

/**
 * Avbryter en Checkout-session som skapades hos Stripe men inte kunde sparas
 * lokalt (t.ex. för att kontot raderades under anropet). Kompensationen är
 * avsiktligt separat från SQLite-transaktionen: ett externt Stripe-anrop kan
 * aldrig rullas tillbaka av en databastransaktion. Misslyckas avbrottet får
 * sessionen löpa ut av sig själv; en sen betalning hanteras då som en
 * avstämningspost i webhooken i stället för att tyst försvinna.
 */
export async function expireCheckoutSession(sessionId) {
  if (!sessionId) return { expired: false, reason: 'NO_SESSION' };
  try {
    const session = await stripeRequest(`/checkout/sessions/${encodeURIComponent(sessionId)}/expire`, {});
    return { expired: true, status: session?.status ?? null };
  } catch (error) {
    return { expired: false, reason: /** @type {{ message?: string }} */ (error)?.message };
  }
}

/**
 * Skapar en riktig Stripe Checkout-session för ett engångsköp. Beloppet sätts på
 * servern och kunden kan inte ändra det i webbläsaren.
 */
export async function createCheckout(userId, planId, origin, customerEmail = null, orderId = null) {
  // H3.7.26: samma centrala politik som HTTP-lagret. Ingen Stripe-session får
  // skapas när betalningarna är avstängda, även om en annan anropare glömmer
  // att kontrollera det först.
  if (!paymentsEnabled()) throw paymentsDisabledError();
  const plan = planById(planId);
  if (!plan) throw new Error('PLAN_NOT_FOUND');
  const session = await stripeRequest('/checkout/sessions', {
    mode: 'payment',
    customer_email: customerEmail ?? undefined,
    client_reference_id: userId,
    // Retur till appen, inte till den publika landningssidan på "/".
    success_url: `${origin}/app.html#/premium?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/app.html#/premium?checkout=cancelled`,
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'sek',
        unit_amount: plan.totalOre,
        product_data: {
          name: `StudyReward Premium – ${plan.label}`,
          description: `Engångsköp för ${plan.months} månad${plan.months > 1 ? 'er' : ''}. Ingen automatisk förnyelse.`,
        },
      },
    }],
    metadata: { user_id: userId, plan_id: plan.id, months: String(plan.months), order_id: orderId ?? '' },
    payment_intent_data: { metadata: { user_id: userId, plan_id: plan.id, order_id: orderId ?? '' } },
  });
  return { id: session.id, url: session.url };
}

/**
 * Bekräftar ett genomfört köp direkt mot Stripe – ingen webhook krävs.
 * `beforeLocalWrite` körs efter Stripe-anropet och före varje lokal skrivning,
 * så att en session som gått ut eller ett konto som raderats under väntan inte
 * kan aktivera Premium efteråt.
 */
/**
 * @param {string} userId
 * @param {string} sessionId
 * @param {{ beforeLocalWrite?: () => void }} [options]
 */
export async function confirmCheckout(userId, sessionId, { beforeLocalWrite } = {}) {
  // H3.7.26: en gammal checkout-session får aldrig aktivera Premium när
  // betalningarna är avstängda. Kontrollen ligger före Stripe-anropet, så en
  // kvarlämnad nyckel eller session kan inte användas som bakväg.
  if (!paymentsEnabled()) throw paymentsDisabledError();
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) throw new Error('BAD_SESSION');
  const session = await stripeRequest(`/checkout/sessions/${encodeURIComponent(sessionId)}`, null);
  if (session.client_reference_id && session.client_reference_id !== userId) throw new Error('WRONG_USER');
  if (session.metadata?.user_id && session.metadata.user_id !== userId) throw new Error('WRONG_USER');
  beforeLocalWrite?.();
  if (session.payment_status !== 'paid') {
    return { paid: false, subscription: subscriptionFor(userId), order: null };
  }
  const orderId = session.metadata?.order_id;
  if (orderId) {
    const order = orderById(orderId);
    if (!order || order.user_id !== userId) throw new Error('WRONG_USER');
    const problem = paymentAmountProblem(session);
    if (problem) throw new Error(problem);
    if (session.amount_total < Number(order.amount_ore)) throw new Error('AMOUNT_MISMATCH');
    // Innan ordern aktiveras: en återbetalning eller tvist som sparats utan
    // betalningskoppling måste först verifieras mot Stripe. Kan det inte göras
    // aktiveras ingen Premium – kunden får bekräfta igen när Stripe svarar.
    // H3.5: samma krav som i webhooken – en betald session utan
    // payment_intent är inte verifierbar och får därför inte aktivera Premium.
    const pendingCharges = await linkPendingChargeEventsToPayment(
      paymentIntentOf(session.payment_intent), { requirePayment: true, orderId },
    );
    if (!pendingCharges.ok) {
      const error = /** @type {Error & { code?: string }} */ (new Error('PAYMENT_VERIFICATION_PENDING'));
      error.code = 'PAYMENT_VERIFICATION_PENDING';
      throw error;
    }
    const result = markOrderPaid(orderId, {
      providerRef: session.id,
      paymentIntent: paymentIntentOf(session.payment_intent),
      // H3.6.6 (F1): en återbetalning eller tvist som redan fanns kan stänga
      // Premium direkt här. Det är en automatisk ändring och ska lämna samma
      // spår som webhooken. Det finns ingen Stripe-event för en bekräftelse,
      // så sessionens id sparas i orsaken i stället för att hitta på ett id.
      audit: { orderId, action: 'confirm-settlement', source: `Stripe checkout ${session.id}` },
    });
    return { paid: true, subscription: result.subscription, order: result.order, alreadyPaid: result.already };
  }
  // Äldre session utan order: kontrollera belopp och valuta även här, och
  // aktivera bara med Stripe-sessionen som unik nyckel.
  const amountProblem = paymentAmountProblem(session);
  if (amountProblem) throw new Error(amountProblem);
  const planId = session.metadata?.plan_id;
  const plan = planById(planId);
  if (!plan) throw new Error('PLAN_NOT_FOUND');
  // Även den äldre vägen (session utan order-id) kräver en verifierbar
  // betalning: ett betalt köp utan payment_intent får inte aktivera Premium.
  const pendingCharges = await linkPendingChargeEventsToPayment(
    paymentIntentOf(session.payment_intent), { requirePayment: true },
  );
  if (!pendingCharges.ok) {
    const error = /** @type {Error & { code?: string }} */ (new Error('PAYMENT_VERIFICATION_PENDING'));
    error.code = 'PAYMENT_VERIFICATION_PENDING';
    throw error;
  }
  activate(userId, plan.id, { source: 'stripe', reference: session.id, priceOre: session.amount_total ?? plan.totalOre });
  return { paid: true, subscription: subscriptionFor(userId), order: null };
}

// ---------------------------------------------------------------- koder

// H3.6.97: koden hade tidigare 10 hexadecimala tecken (40 bitar). Det är
// fortfarande svårt att gissa online (10 försök per konto och kvart), men en
// läckt databaskopia gav en liten nyckelrymd. Nu används 10 slumpbytes från
// CSPRNG (80 bitar) i fem grupper om fyra tecken. Prefixet och utseendet är
// oförändrat för den som skriver in koden; gamla koder fungerar som förut.
const PREMIUM_CODE_BYTES = 10;
export const PREMIUM_CODE_BITS = PREMIUM_CODE_BYTES * 8;

/** Normaliserad form som både skapande och inlösen använder. */
export function normalizePremiumCode(rawCode) {
  return String(rawCode ?? '').trim().toUpperCase();
}

/** SHA-256 av den normaliserade koden. Hashningen är billig; koden är kort. */
export function premiumCodeHash(rawCode) {
  return crypto.createHash('sha256').update(normalizePremiumCode(rawCode)).digest('hex');
}

/**
 * H3.6.98: läser vilken form premium_codes har. En ny databas saknar kolumnen
 * `code` (bara hash). En äldre databas har den kvar tills migreringen har
 * körts. Resultatet cachas: schemat ändras inte medan processen kör.
 */
/** @type {{ hashOnly: boolean, hasPlaintext: boolean }|null} */
let premiumCodeSchemaCache = null;
export function premiumCodeSchema() {
  if (premiumCodeSchemaCache) return premiumCodeSchemaCache;
  const columns = db.prepare('PRAGMA table_info(premium_codes)').all().map((column) => column.name);
  premiumCodeSchemaCache = {
    hashOnly: columns.includes('code_hash') && !columns.includes('code'),
    hasPlaintext: columns.includes('code'),
  };
  return premiumCodeSchemaCache;
}

/** Bara för test som byter schema i samma process. */
export function resetPremiumCodeSchemaCache() {
  premiumCodeSchemaCache = null;
}

/**
 * @param {string} planId @param {string|null} [note]
 */
export function createPremiumCode(planId, note = null) {
  if (!planById(planId)) throw new Error('PLAN_NOT_FOUND');
  const hex = crypto.randomBytes(PREMIUM_CODE_BYTES).toString('hex').toUpperCase();
  const groups = /** @type {RegExpMatchArray} */ (hex.match(/.{4}/g)).join('-');
  const code = `SRP-${groups}`;
  const hash = premiumCodeHash(code);
  if (premiumCodeSchema().hashOnly) {
    db.prepare('INSERT INTO premium_codes (code_hash, plan_id, note, created_at) VALUES (?, ?, ?, ?)')
      .run(hash, planId, note, nowIso());
  } else {
    // Äldre schema: `code` är primärnyckel och får inte vara NULL. Vi skriver
    // en platshållare som är härledd ur hashen, aldrig själva koden. Uppslaget
    // vid inlösen sker på code_hash, så platshållaren kan inte användas för att
    // lösa in koden och avslöjar inget om den.
    db.prepare('INSERT INTO premium_codes (code, plan_id, note, created_at, code_hash) VALUES (?, ?, ?, ?, ?)')
      .run(`hash:${hash}`, planId, note, nowIso(), hash);
  }
  return code;
}

export const PREMIUM_CODE_PAGE_SIZE = 50;
export const PREMIUM_CODE_PAGE_MAX = 100;

/**
 * Lista för adminvyn. Klartexten finns inte i databasen och returneras därför
 * aldrig här. `codeId` är en kort, icke-hemlig del av hashen så att två koder
 * kan skiljas åt i listan. En kod som inte sparades vid skapandet kan inte
 * visas igen – den måste då ersättas med en ny.
 *
 * H3.7.29: listan sidindelas och filtreras i SQL. Alla värden binds som
 * parametrar, och de enda värden som kan påverka SQL-texten är de fasta
 * strängarna nedan. Inga rader läses in i minnet för att delas upp efteråt.
 * Sorteringen är deterministisk även när två koder skapades i samma
 * millisekund: code_hash är primärnyckel och skiljer dem åt.
 *
 * @param {{ page?: number, limit?: number, planId?: string|null, usage?: 'all'|'used'|'unused', state?: 'all'|'active'|'revoked', from?: string|null, to?: string|null }} [options]
 */
export function premiumCodeList({
  page = 1, limit = PREMIUM_CODE_PAGE_SIZE, planId = null,
  usage = 'all', state = 'all', from = null, to = null,
} = {}) {
  const conditions = [];
  const params = [];
  if (planId) {
    conditions.push('plan_id = ?');
    params.push(planId);
  }
  if (usage === 'used') conditions.push('used_at IS NOT NULL');
  else if (usage === 'unused') conditions.push('used_at IS NULL');
  if (state === 'revoked') conditions.push('revoked_at IS NOT NULL');
  else if (state === 'active') conditions.push('revoked_at IS NULL');
  // created_at sparas som ISO 8601 i UTC, så strängjämförelse är samma sak
  // som tidsjämförelse. Gränserna kommer från strikt validerade datum.
  if (from) {
    conditions.push('created_at >= ?');
    params.push(from);
  }
  if (to) {
    conditions.push('created_at <= ?');
    params.push(to);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const total = Number(db.prepare(`SELECT COUNT(*) AS n FROM premium_codes ${where}`).get(...params)?.n ?? 0);
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  const rows = db.prepare(`SELECT code_hash, plan_id, note, created_at, used_at, revoked_at
    FROM premium_codes ${where}
    ORDER BY created_at DESC, code_hash ASC LIMIT ? OFFSET ?`).all(...params, limit, offset);
  const items = rows.map((row) => ({
    codeId: row.code_hash ? String(row.code_hash).slice(0, 12) : null,
    planId: row.plan_id,
    note: row.note,
    createdAt: row.created_at,
    usedAt: row.used_at,
    revokedAt: row.revoked_at,
    used: Boolean(row.used_at),
    revoked: Boolean(row.revoked_at),
  }));
  return { items, page, limit, total, totalPages };
}

/**
 * H3.7.28: skriver en granskningsrad för en kodåtgärd. Anropas i samma
 * transaktion som åtgärden. Klartextkoden får aldrig skickas hit.
 * @param {{ action: 'create'|'revoke', codeId?: string|null, planId: string|null, amount: number, result: string, actorUserId: string }} entry
 */
export function recordPremiumCodeAction({ action, codeId = null, planId, amount, result, actorUserId }) {
  db.prepare(`INSERT INTO premium_code_admin_actions
    (id, action, code_id, plan_id, amount, result, actor_user_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(newId(), action, codeId, planId, amount, result, actorUserId, nowIso());
}

/**
 * Skapar en batch och skriver granskningsraden i samma transaktion, så att en
 * krasch aldrig lämnar koder utan spår. `actorUserId` är den inloggade admin.
 * @param {string} planId @param {string|null} note @param {number} count @param {string} actorUserId
 */
export function createPremiumCodeBatch(planId, note, count, actorUserId) {
  if (!planById(planId)) throw new Error('PLAN_NOT_FOUND');
  const amount = Math.min(10, Math.max(1, Number(count) || 1));
  return withTransaction(() => {
    const codes = [];
    for (let i = 0; i < amount; i++) codes.push(createPremiumCode(planId, note));
    recordPremiumCodeAction({ action: 'create', planId, amount, result: 'created', actorUserId });
    return codes;
  });
}

/**
 * Spärrar en ännu oanvänd kod via dess publika code_id (12 tecken av hashen).
 * Använd eller prenumeration rörs aldrig: en redan inlöst kod behåller sin
 * period. Anropas bara efter adminkontroll i HTTP-lagret.
 * @param {string} rawCodeId @param {string} actorUserId
 */
export function revokePremiumCode(rawCodeId, actorUserId) {
  const codeId = String(rawCodeId ?? '').trim().toLowerCase();
  if (!/^[0-9a-f]{12}$/.test(codeId)) return { ok: false, reason: 'NOT_FOUND' };
  return withTransaction(() => {
    // Prefixet kan i teorin matcha två rader. Då avbryts åtgärden i stället för
    // att gissa, så fel kod aldrig spärras.
    const rows = db.prepare('SELECT code_hash, plan_id, used_at, revoked_at FROM premium_codes WHERE code_hash LIKE ? LIMIT 2')
      .all(`${codeId}%`);
    if (!rows.length) return { ok: false, reason: 'NOT_FOUND' };
    if (rows.length > 1) return { ok: false, reason: 'AMBIGUOUS' };
    const row = rows[0];
    const planId = String(row.plan_id);
    const usedAt = row.used_at == null ? null : String(row.used_at);
    if (row.revoked_at) {
      return {
        ok: true, alreadyRevoked: true, codeId, planId,
        revokedAt: String(row.revoked_at), usedAt,
      };
    }
    const revokedAt = nowIso();
    const updated = db.prepare('UPDATE premium_codes SET revoked_at = ? WHERE code_hash = ? AND revoked_at IS NULL')
      .run(revokedAt, row.code_hash);
    if (!updated.changes) throw new Error('PREMIUM_CODE_REVOKE_RACE');
    recordPremiumCodeAction({
      action: 'revoke', codeId, planId, amount: 1, result: 'revoked', actorUserId,
    });
    return { ok: true, alreadyRevoked: false, codeId, planId, revokedAt, usedAt };
  });
}

export function redeemPremiumCode(userId, rawCode) {
  const code = normalizePremiumCode(rawCode);
  if (!code) return { ok: false, reason: 'NOT_FOUND' };
  const codeHash = premiumCodeHash(code);
  // Koden läses, perioden skapas och koden markeras som använd i samma
  // transaktion. Därmed kan varken en period utan förbrukad kod eller en
  // förbrukad kod utan period uppstå, och en outbox-rad som inte kan skrivas
  // rullar tillbaka hela inlösen.
  //
  // H3.6.97: uppslagningen sker i första hand på code_hash. Rader som skapades
  // före kolumnen fanns saknar hash och hittas då på klartexten; hashen skrivs
  // till i samma transaktion, så nästa uppslag använder hashen. En felaktig
  // kod ger samma svar oavsett om den nästan matchar en befintlig kod.
  return withTransaction(() => {
    let row = db.prepare('SELECT * FROM premium_codes WHERE code_hash = ?').get(codeHash);
    // Klartextjämförelse finns bara så länge en äldre databas har kolumnen
    // kvar. Efter migreringen är den vägen borta och uppslaget sker enbart på
    // hashen. En rad utan hash får sin hash här, i samma transaktion.
    if (!row && premiumCodeSchema().hasPlaintext) {
      try {
        row = db.prepare('SELECT * FROM premium_codes WHERE code = ?').get(code);
      } catch (error) {
        // Kolumnen kan ha tagits bort av migreringen medan processen kör.
        // Då finns ingen klartextväg kvar; uppslaget på hash gäller.
        if (!/no such column/i.test(String(/** @type {{ message?: string }} */ (error)?.message))) throw error;
        const schema = premiumCodeSchema();
        schema.hasPlaintext = false;
        schema.hashOnly = true;
      }
      if (row && !row.code_hash) {
        db.prepare('UPDATE premium_codes SET code_hash = ? WHERE code = ? AND code_hash IS NULL')
          .run(codeHash, row.code);
        row = { ...row, code_hash: codeHash };
      }
    }
    if (!row) return { ok: false, reason: 'NOT_FOUND' };
    // H3.7.28: en spärrad kod får aldrig aktivera Premium. Kontrollen ligger i
    // samma transaktion som markeringen nedan, så en samtidig återkallelse och
    // inlösen kan inte båda lyckas.
    if (row.revoked_at) return { ok: false, reason: 'REVOKED' };
    // used_at kontrolleras också: när ett konto raderas blir used_by NULL genom
    // foreign key-regeln, och koden får inte bli användbar igen av den orsaken.
    if (row.used_by || row.used_at) return { ok: false, reason: 'USED' };
    const rowHash = row.code_hash ?? codeHash;
    // Referensen innehåller hashen, aldrig klartexten, så inget spår av koden
    // hamnar i prenumerationshistoriken.
    const result = activate(userId, String(row.plan_id), { source: 'code', reference: `code:${rowHash}` });
    const used = db.prepare('UPDATE premium_codes SET used_by = ?, used_at = ?, subscription_id = ? WHERE code_hash = ? AND used_by IS NULL AND used_at IS NULL')
      .run(userId, nowIso(), result.subscription.id, rowHash);
    // Kan koden inte markeras är hela inlösen ogiltig. Ett undantag rullar
    // tillbaka både perioden och outbox-raden i stället för att lämna en
    // period utan förbrukad kod.
    if (!used.changes) throw new Error('PREMIUM_CODE_RACE');
    return { ok: true, subscription: subscriptionFor(userId) };
  });
}

// ---------------------------------------------------------------- AI-gränser

export const FREE_AI_MESSAGES_PER_DAY = 10;
export const PREMIUM_SOFT_CAP_PER_DAY = 300;
export const PREMIUM_PER_MINUTE = 20;

/** Räknaren följer svensk tid (Europe/Stockholm) och nollställs vid midnatt. */
export function stockholmDayKey(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  return formatter.format(date);
}

function stockholmMidnightIso() {
  const now = new Date();
  /** @type {Record<string, string>} */
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(now).reduce((acc, part) => ({ ...acc, [part.type]: part.value }), {});
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second));
  const offset = asUtc - now.getTime();
  const localMidnightAsUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  return new Date(localMidnightAsUtc - offset).toISOString();
}

/**
 * Antal assistentsvar sedan svensk midnatt. Frågor räknas när de skickas, men
 * gränsen mäts på faktiska svar så att ett misslyckat anrop inte kostar en fråga.
 *
 * H3.6.11: frågeset som skapas från uppladdat material är också AI-svar och
 * räknas i samma kvot. Annars kunde gratisgränsen kringgås genom att låta
 * /api/uploads/:id/questions skapa svar i stället för chatten. Seten tillhör
 * alltid ägarkontot, så de räknas bara när eleven är kontot självt.
 */
export function aiUsageToday(userId, learner = { kind: 'user', id: userId }) {
  const since = stockholmMidnightIso();
  const now = nowIso();
  const minuteAgo = new Date(Date.now() - 60_000).toISOString();
  const assistantSql = "SELECT COUNT(*) AS n FROM chat_messages WHERE learner_kind = ? AND learner_id = ? AND role = 'assistant' AND created_at >= ?";
  let used = Number(db.prepare(assistantSql).get(learner.kind, learner.id, since)?.n ?? 0);
  let lastMinute = Number(db.prepare(assistantSql).get(learner.kind, learner.id, minuteAgo)?.n ?? 0);
  if (learner.kind === 'user' && learner.id === userId) {
    const setsSql = 'SELECT COUNT(*) AS n FROM material_question_sets WHERE user_id = ? AND created_at >= ?';
    used += Number(db.prepare(setsSql).get(userId, since)?.n ?? 0);
    lastMinute += Number(db.prepare(setsSql).get(userId, minuteAgo)?.n ?? 0);
  }
  // H3.6.17: pågående AI-anrop har en reservation som räknas som användning
  // redan innan svaret har sparats. Det är reservationen som gör att två
  // samtidiga anrop inte båda kan passera den sista lediga platsen. Utgångna
  // rader (kraschade processer) räknas aldrig.
  const reserved = Number(db.prepare(`SELECT COUNT(*) AS n FROM ai_quota_reservations
    WHERE learner_kind = ? AND learner_id = ? AND expires_at > ?`).get(learner.kind, learner.id, now)?.n ?? 0);
  const reservedLastMinute = Number(db.prepare(`SELECT COUNT(*) AS n FROM ai_quota_reservations
    WHERE learner_kind = ? AND learner_id = ? AND created_at >= ? AND expires_at > ?`)
    .get(learner.kind, learner.id, minuteAgo, now)?.n ?? 0);
  used += reserved;
  lastMinute += reservedLastMinute;
  // H3.6.18: en AI-genererad studieplan är också ett AI-svar och räknas i samma
  // kvot som chatten och frågeseten. En plan som föll tillbaka på regelverket
  // (source = 'regel') kostade inget AI-anrop och räknas därför inte. Raden
  // skrivs och reservationen släpps i samma transaktion, så ett och samma svar
  // kan aldrig räknas både som rad och som reservation.
  const plansSql = "SELECT COUNT(*) AS n FROM study_plans WHERE learner_kind = ? AND learner_id = ? AND source = 'ai' AND created_at >= ?";
  used += Number(db.prepare(plansSql).get(learner.kind, learner.id, since)?.n ?? 0);
  lastMinute += Number(db.prepare(plansSql).get(learner.kind, learner.id, minuteAgo)?.n ?? 0);
  return { used, lastMinute, resetAt: new Date(new Date(since).getTime() + 86_400_000).toISOString() };
}

/** AI-kvoten mäts per learner; premium följer alltid ägarkontot. */
export function aiAllowance(userId, learner = { kind: 'user', id: userId }) {
  const premium = isPremium(userId);
  const usage = aiUsageToday(userId, learner);
  const limit = premium ? PREMIUM_SOFT_CAP_PER_DAY : FREE_AI_MESSAGES_PER_DAY;
  return {
    premium,
    limit,
    used: usage.used,
    remaining: Math.max(0, limit - Number(usage.used)),
    lastMinute: usage.lastMinute,
    perMinute: premium ? PREMIUM_PER_MINUTE : FREE_AI_MESSAGES_PER_DAY,
    resetAt: usage.resetAt,
    timezone: 'Europe/Stockholm',
  };
}

/** Hur länge en reservation gäller om processen kraschar före svaret. */
export const AI_RESERVATION_TTL_MS = 5 * 60_000;

/**
 * Reserverar en AI-plats atomiskt. Kontroll, utgångsstädning och INSERT körs i
 * en enda BEGIN IMMEDIATE-transaktion (withTransaction), så att SQLite låser
 * skrivningen innan antalet läses. Två processer som samtidigt försöker ta den
 * sista platsen serialiseras därför: exakt en lyckas, den andra får `ok: false`.
 *
 * Reservationen är kortlivad och tas bort med releaseAiUsage när svaret har
 * sparats eller anropet har misslyckats. Ett misslyckat AI-anrop kostar alltså
 * fortfarande ingen kvot, medan ett pågående anrop syns som använt tills det är
 * klart. En krasch lämnar högst en rad som löper ut efter TTL.
 */
export function reserveAiUsage(userId, learner = { kind: 'user', id: userId }) {
  const now = new Date();
  const created = now.toISOString();
  const expires = new Date(now.getTime() + AI_RESERVATION_TTL_MS).toISOString();
  const id = newId();
  return withTransaction(() => {
    db.prepare('DELETE FROM ai_quota_reservations WHERE expires_at <= ?').run(created);
    const current = aiAllowance(userId, learner);
    if (current.remaining <= 0 || Number(current.lastMinute) >= Number(current.perMinute)) {
      return { ok: false, allowance: current };
    }
    db.prepare(`INSERT INTO ai_quota_reservations
      (id, owner_user_id, learner_kind, learner_id, premium, created_at, expires_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .run(id, userId, learner.kind, learner.id, current.premium ? 1 : 0, created, expires);
    return { ok: true, id, allowance: aiAllowance(userId, learner) };
  });
}

/** Tar bort en reservation. Idempotent; en redan utgången rad påverkar inget. */
export function releaseAiUsage(id) {
  if (!id) return;
  db.prepare('DELETE FROM ai_quota_reservations WHERE id = ?').run(id);
}

// ------------------------------------------------- H3.6 mutabakat av bevis
//
// En återbetalning eller tvist som inte kunde bindas till en order när den kom
// sparas alltid (payment_refunds/payment_disputes). H3.6 ger de raderna en
// livscykel: en köpost per bevis, en lease så att bara en process i taget
// försöker, och backoff så att ett tillfälligt Stripe-fel inte blir en storm.
//
// Mutabakatet gissar aldrig. En order binds bara när charge-id:t enligt Stripe
// tillhör exakt en betalning som i sin tur hör till exakt en order. E-post,
// belopp, tidpunkt eller kundlikhet används aldrig som koppling.

export const RECONCILIATION_STATES = ['pending', 'retry', 'ambiguous', 'unverifiable', 'done'];
export const RECONCILIATION_MAX_ATTEMPTS = 8;
const RECONCILIATION_BACKOFF_MS = [
  5 * 60_000, 15 * 60_000, 60 * 60_000, 6 * 3600_000,
  24 * 3600_000, 24 * 3600_000, 24 * 3600_000, 24 * 3600_000,
];

const reconciliationBackoffIso = (attempts) => {
  const index = Math.min(Math.max(attempts, 1) - 1, RECONCILIATION_BACKOFF_MS.length - 1);
  return new Date(Date.now() + RECONCILIATION_BACKOFF_MS[index]).toISOString();
};

/** Stabilt könyckel per bevis. Bara refund/dispute används i dag. */
/**
 * @param {{ kind: string, eventId?: string|null, disputeId?: string|null }} task
 */
export function reconciliationKey({ kind, eventId = null, disputeId = null }) {
  if (kind === 'refund' && eventId) return `refund:${eventId}`;
  if (kind === 'dispute' && disputeId) return `dispute:${disputeId}`;
  return null;
}

/**
 * Lägger en köpost för ett bevis. Anropet är idempotent: samma bevis får en
 * rad, och en redan klar rad återuppstår inte av en fördröjd händelse. Om nya
 * kopplingsuppgifter dyker upp för en rad som gett upp (unverifiable) får den
 * försöka igen.
 */
/**
 * @param {{ kind: string, eventId?: string|null, disputeId?: string|null,
 *   paymentIntent?: string|null, chargeId?: string|null, orderId?: string|null,
 *   state?: string, nextAttemptAt?: string|null }} task
 */
export function enqueueReconciliation({
  kind, eventId = null, disputeId = null, paymentIntent = null, chargeId = null,
  orderId = null, state = 'pending', nextAttemptAt = null,
}) {
  const key = reconciliationKey({ kind, eventId, disputeId });
  if (!key) return null;
  const ts = nowIso();
  const next = nextAttemptAt ?? ts;
  db.prepare(`INSERT INTO payment_reconciliation
    (key, kind, event_id, dispute_id, payment_intent, charge_id, order_id, state, attempts,
      last_error_kind, next_attempt_at, lease_owner, lease_until, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, NULL, ?, NULL, NULL, ?, ?)
    ON CONFLICT(key) DO UPDATE SET
      payment_intent = COALESCE(payment_reconciliation.payment_intent, excluded.payment_intent),
      charge_id = COALESCE(payment_reconciliation.charge_id, excluded.charge_id),
      order_id = COALESCE(payment_reconciliation.order_id, excluded.order_id),
      state = CASE
        WHEN payment_reconciliation.state = 'done' THEN 'done'
        WHEN payment_reconciliation.state = 'ambiguous' THEN 'ambiguous'
        WHEN payment_reconciliation.state = 'unverifiable'
          AND excluded.payment_intent IS NULL THEN 'unverifiable'
        WHEN payment_reconciliation.state = 'unverifiable' THEN 'pending'
        ELSE payment_reconciliation.state END,
      -- H3.6.2: en ny seedning (t.ex. vid omstart) får aldrig tidigarelägga
      -- en planerad körning. next_attempt_at, state och attempts lämnas orörda
      -- för befintliga rader; bara en helt ny rad får den tid som skickas in.
      updated_at = excluded.updated_at`).run(
    key, kind, eventId, disputeId, paymentIntent, chargeId, orderId, state, next, ts, ts,
  );
  return key;
}

/**
 * Fyller kön från bevis som redan fanns i databasen. Anropas vid start och
 * därefter i varje mutabakatomgång, så att bevis som tillkommit medan servern
 * körde också får en köpost.
 *
 * H3.6.11: tidigare lästes högst 500 rader en enda gång vid uppstart, så en
 * längre historik lämnade resten utanför kön för alltid.
 *
 * H3.6.13 (M-08): H3.6.11 bytte till OFFSET-paginering men började varje
 * anrop på offset 0. Med fler än `maxRows` obundna bevis läste varje omgång om
 * samma första 5 000 rader och resten kunde aldrig komma med i kön – en
 * permanent svält. Nu väljer frågan bara bevis som saknar köpost
 * (NOT EXISTS), så varje anrop går vidare till nya rader oavsett hur stor
 * historiken är. Källorna varvas batchvis så att en stor mängd återbetalningar
 * inte kan svälta ut tvisterna.
 *
 * Arbetet är idempotent: en rad som redan har en köpost väljs aldrig igen, och
 * en samtidig seedning kan högst skapa samma unika nyckel (primärnyckeln i
 * payment_reconciliation). Avbrott mitt i en omgång är därför säkert – nästa
 * anrop fortsätter med de rader som ännu saknar köpost.
 */
export function seedReconciliationTasks({ batch = 500, maxRows = 5000 } = {}) {
  const sources = [
    {
      sql: `SELECT r.event_id, r.payment_intent, r.charge_id FROM payment_refunds r
        WHERE r.order_id IS NULL
          AND NOT EXISTS (SELECT 1 FROM payment_reconciliation t
            WHERE t.key = 'refund:' || r.event_id)
        ORDER BY r.created_at, r.event_id LIMIT ?`,
      enqueue: (row) => enqueueReconciliation({
        kind: 'refund', eventId: row.event_id,
        paymentIntent: row.payment_intent, chargeId: row.charge_id,
      }),
    },
    {
      sql: `SELECT d.dispute_id, d.payment_intent, d.charge_id FROM payment_disputes d
        WHERE d.order_id IS NULL
          AND NOT EXISTS (SELECT 1 FROM payment_reconciliation t
            WHERE t.key = 'dispute:' || d.dispute_id)
        ORDER BY d.created_at, d.dispute_id LIMIT ?`,
      enqueue: (row) => enqueueReconciliation({
        kind: 'dispute', disputeId: row.dispute_id,
        paymentIntent: row.payment_intent, chargeId: row.charge_id,
      }),
    },
  ];
  let keys = 0;
  let budget = Math.max(0, maxRows);
  while (budget > 0) {
    let progressed = false;
    for (const source of sources) {
      if (budget <= 0) break;
      const limit = Math.min(batch, budget);
      const rows = db.prepare(source.sql).all(limit);
      if (!rows.length) continue;
      progressed = true;
      for (const row of rows) {
        if (source.enqueue(row)) keys += 1;
      }
      budget -= rows.length;
    }
    if (!progressed) break;
  }
  return keys;
}

/** Köposter för en betalning är klara när betalningen bundit bevisen. */
/**
 * @param {string} paymentIntent @param {string|null} [orderId]
 */
export function completeReconciliationForPayment(paymentIntent, orderId = null) {
  if (!paymentIntent) return 0;
  return db.prepare(`UPDATE payment_reconciliation
    SET state = 'done', order_id = COALESCE(order_id, ?), lease_owner = NULL, lease_until = NULL, updated_at = ?
    WHERE payment_intent = ? AND state IN ('pending', 'retry')`)
    .run(orderId, nowIso(), paymentIntent).changes;
}

/** En manuellt kopplad/omkörd avvikelse tar över sin köpost. */
export function completeReconciliationForEvidence(eventId = null, disputeId = null) {
  const keys = [
    eventId ? `refund:${eventId}` : null,
    disputeId ? `dispute:${disputeId}` : null,
  ].filter(Boolean);
  let changes = 0;
  for (const key of keys) {
    changes += Number(db.prepare(`UPDATE payment_reconciliation
      SET state = 'done', lease_owner = NULL, lease_until = NULL, updated_at = ?
      WHERE key = ? AND state <> 'done'`).run(nowIso(), key).changes);
  }
  return changes;
}

/**
 * Tar en due köpost med en atomisk lease. BEGIN IMMEDIATE gör att två
 * processer aldrig kan ta samma rad; lease_until gör att en kraschad process
 * inte låser raden för alltid.
 */
export function claimReconciliationTask(owner, leaseMs = 60_000) {
  const now = nowIso();
  return withTransaction(() => {
    const row = db.prepare(`SELECT * FROM payment_reconciliation
      WHERE state IN ('pending', 'retry')
        AND next_attempt_at <= ?
        AND (lease_until IS NULL OR lease_until < ?)
      ORDER BY next_attempt_at, created_at LIMIT 1`).get(now, now);
    if (!row) return null;
    const leaseUntil = new Date(Date.now() + leaseMs).toISOString();
    const claimed = db.prepare(`UPDATE payment_reconciliation
      SET lease_owner = ?, lease_until = ?, updated_at = ?
      WHERE key = ? AND state IN ('pending', 'retry')
        AND (lease_until IS NULL OR lease_until < ?)`)
      .run(owner, leaseUntil, now, row.key, now).changes;
    return claimed ? { ...row, lease_owner: owner, lease_until: leaseUntil } : null;
  });
}

/**
 * Skriver resultatet av ett försök. Ett tillfälligt fel backoffas; efter
 * max antal försök blir posten unverifiable och kräver en människa. Terminala
 * lägen skriver aldrig över en redan klar post.
 */
/**
 * @param {string} key
 * @param {{ state: 'done'|'ambiguous'|'unverifiable'|'retry', errorKind?: string|null, attempts?: number|null }} options
 */
export function settleReconciliationTask(key, { state, errorKind = null, attempts = null }) {
  const current = db.prepare('SELECT state, attempts FROM payment_reconciliation WHERE key = ?').get(key);
  if (!current || current.state === 'done') return null;
  const terminal = ['done', 'ambiguous', 'unverifiable'].includes(state);
  const nextAttempts = attempts ?? (Number(current.attempts ?? 0) + 1);
  const finalState = state === 'retry' && nextAttempts >= RECONCILIATION_MAX_ATTEMPTS
    ? 'unverifiable' : state;
  const nextAt = ['done', 'ambiguous', 'unverifiable'].includes(finalState)
    ? nowIso() : reconciliationBackoffIso(nextAttempts);
  db.prepare(`UPDATE payment_reconciliation
    SET state = ?, attempts = ?, last_error_kind = ?, next_attempt_at = ?,
      lease_owner = NULL, lease_until = NULL, updated_at = ?
    WHERE key = ? AND state <> 'done'`)
    .run(finalState, nextAttempts, errorKind, nextAt, nowIso(), key);
  return db.prepare('SELECT * FROM payment_reconciliation WHERE key = ?').get(key) ?? null;
}

/** Bevisraden som en köpost arbetar på. */
function reconciliationEvidence(task) {
  if (task.kind === 'refund') {
    return db.prepare('SELECT * FROM payment_refunds WHERE event_id = ?').get(task.event_id) ?? null;
  }
  if (task.kind === 'dispute') {
    return db.prepare('SELECT * FROM payment_disputes WHERE dispute_id = ?').get(task.dispute_id) ?? null;
  }
  return null;
}

/**
 * Ett försök för en köpost. Externa Stripe-anrop görs före varje transaktion.
 * Resultatet är alltid ett av de fem lägena; inget undantag får lämna posten
 * låst.
 */
export async function runReconciliationTask(task, { actorUserId = null } = {}) {
  const evidence = reconciliationEvidence(task);
  if (!evidence) return { state: 'unverifiable', errorKind: 'EVIDENCE_MISSING' };
  // En manuellt kopplad rad ägs av adminflödet. Kön får aldrig tillämpa den
  // automatiskt, eftersom kopplingen kan vara manuellt bekräftad utan att
  // Stripe just nu kan verifiera den.
  if (evidence.order_id) return { state: 'done', orderId: evidence.order_id };

  const chargeId = evidence.charge_id ?? task.charge_id ?? null;
  let paymentIntent = evidence.payment_intent ?? task.payment_intent ?? null;
  if (!paymentIntent && !chargeId) {
    return { state: 'unverifiable', errorKind: 'NO_REFERENCE' };
  }
  if (!paymentIntent && chargeId) {
    const lookup = await lookupChargePaymentIntent(chargeId);
    if (!lookup.ok) return { state: 'retry', errorKind: lookup.kind };
    paymentIntent = lookup.paymentIntent;
    // Samma exakta koppling som webhooken använder: charge → betalning.
    db.prepare('UPDATE payment_refunds SET payment_intent = COALESCE(payment_intent, ?) WHERE charge_id = ?')
      .run(paymentIntent, chargeId);
    db.prepare('UPDATE payment_disputes SET payment_intent = COALESCE(payment_intent, ?) WHERE charge_id = ?')
      .run(paymentIntent, chargeId);
  }

  const owners = db.prepare('SELECT * FROM payment_orders WHERE payment_intent = ?').all(paymentIntent);
  if (owners.length > 1) return { state: 'ambiguous', errorKind: 'AMBIGUOUS_PAYMENT' };
  if (!owners.length) return { state: 'retry', errorKind: 'PAYMENT_WITHOUT_ORDER' };
  const order = owners[0];
  if (evidence.order_id && evidence.order_id !== order.id) {
    return { state: 'ambiguous', errorKind: 'ORDER_MISMATCH' };
  }
  // Avvikelsen får orderkopplingen så att admin ser vilken order beviset gäller.
  if (task.event_id) {
    db.prepare('UPDATE stripe_incidents SET order_id = COALESCE(order_id, ?) WHERE event_id = ?')
      .run(order.id, task.event_id);
  }

      const applied = applyChargeEvidenceToOrder(String(order.id), {
    paymentIntent,
    chargeId,
    eventId: task.kind === 'refund' ? task.event_id : null,
    disputeId: task.kind === 'dispute' ? task.dispute_id : null,
    // H3.6.6 (F2): både en återbetalning och en tvist har ett event-id i kön.
    // Det används bara som spår på granskningsraden, aldrig för att binda en
    // återbetalning. Saknas det lämnas fältet tomt.
    auditEventId: task.event_id ?? null,
    origin: 'reconciliation',
    // Den automatiska arbetaren har ingen inloggad aktör. Dess åtgärd sparas
    // som 'system'; en administratörs manuella körning loggas nedan med sin
    // egen utförare, precis som tidigare.
    auditActorId: actorUserId ? null : 'system',
  });
  if (!applied.ok) return { state: 'retry', errorKind: applied.reason };
  // En administratörs manuella körning sparas med utförare. Den automatiska
  // arbetaren har ingen aktör och lämnar då bara order-/avvikelsespåret.
  if (actorUserId) {
    const subscription = subscriptionForOrder(order.id);
    db.prepare(`INSERT INTO payment_admin_actions
      (id, order_id, subscription_id, incident_event_id, action, from_status, to_status, reason, actor_user_id, created_at)
      VALUES (?, ?, ?, ?, 'reconciliation-apply', NULL, ?, ?, ?, ?)`).run(
      newId(), order.id, subscription?.id ?? null, task.event_id, applied.applied ?? null,
      'Automatisk mutabakat körd av administratör efter verifierad Stripe-koppling.',
      actorUserId, nowIso(),
    );
  }

  // En delåterbetalning kräver fortfarande en människa. Posten skapas bara när
  // händelsen inte redan har en egen avvikelse.
  if (task.kind === 'refund' && !evidence.full && task.event_id) {
    const existing = db.prepare(`SELECT 1 FROM stripe_incidents
      WHERE order_id = ? AND reason = 'PARTIAL_REFUND_MANUAL' AND resolved_at IS NULL`).get(order.id);
    if (!existing) {
      noteStripeIncident({
        eventId: String(task.event_id), eventType: 'charge.refunded',
        paymentReference: paymentIntent, orderId: String(order.id),
        amountOre: evidence.amount_ore == null ? null : Number(evidence.amount_ore),
        reason: 'PARTIAL_REFUND_MANUAL',
      });
    }
  }
  // Den ursprungliga avvikelsen är nu utredd. En manuell delåterbetalning
  // lämnas öppen med flit.
  if (task.event_id) {
    const incident = db.prepare('SELECT reason, resolved_at FROM stripe_incidents WHERE event_id = ?')
      .get(task.event_id);
    if (incident && !incident.resolved_at && incident.reason !== 'PARTIAL_REFUND_MANUAL') {
      resolveStripeIncident(task.event_id,
        'Löst automatiskt vid mutabakat: beviset bands till rätt order.');
    }
  }
  return { state: 'done', orderId: order.id, actions: applied.actions };
}

/**
 * Kör en begränsad omgång. Returnerar en sammanfattning som loggas och visas
 * för admin. Inga externa anrop görs när Stripe inte är konfigurerat.
 */
export async function reconcilePendingPayments({ limit = 20, owner = 'worker', actorUserId = null } = {}) {
  const summary = {
    checked: 0, applied: 0, retried: 0, ambiguous: 0, unverifiable: 0, skipped: 0,
  };
  if (!paymentsConfigured()) return { ...summary, skipped: 1, reason: 'NOT_CONFIGURED' };
  for (let index = 0; index < limit; index += 1) {
    const task = claimReconciliationTask(owner);
    if (!task) break;
    summary.checked += 1;
    let outcome;
    try {
      outcome = await runReconciliationTask(task, { actorUserId });
    } catch (error) {
      console.error('Mutabakat:', /** @type {{ message?: string }} */ (error)?.message || error);
      outcome = { state: 'retry', errorKind: 'UNEXPECTED' };
    }
    const settled = settleReconciliationTask(task.key, outcome);
    if (settled?.state === 'done') summary.applied += 1;
    else if (settled?.state === 'ambiguous') summary.ambiguous += 1;
    else if (settled?.state === 'unverifiable') summary.unverifiable += 1;
    else summary.retried += 1;
  }
  return summary;
}

/** Sammanfattning för adminvyn. Inga personuppgifter eller Stripe-id:n. */
export function reconciliationSummary() {
  const states = {};
  for (const row of db.prepare('SELECT state, COUNT(*) AS n FROM payment_reconciliation GROUP BY state').all()) {
    states[String(row.state)] = Number(row.n);
  }
  const unboundRefunds = Number(db.prepare('SELECT COUNT(*) AS n FROM payment_refunds WHERE order_id IS NULL').get()?.n ?? 0);
  const unboundDisputes = Number(db.prepare('SELECT COUNT(*) AS n FROM payment_disputes WHERE order_id IS NULL').get()?.n ?? 0);
  // H3.6.11: bevis som saknar köpost. Ska vara noll när seedningen är klar; ett
  // värde över noll visar att kön inte hann med alla rader.
  const unqueuedRefunds = Number(db.prepare(`SELECT COUNT(*) AS n FROM payment_refunds r
    LEFT JOIN payment_reconciliation t ON t.key = 'refund:' || r.event_id
    WHERE r.order_id IS NULL AND t.key IS NULL`).get()?.n ?? 0);
  const unqueuedDisputes = Number(db.prepare(`SELECT COUNT(*) AS n FROM payment_disputes d
    LEFT JOIN payment_reconciliation t ON t.key = 'dispute:' || d.dispute_id
    WHERE d.order_id IS NULL AND t.key IS NULL`).get()?.n ?? 0);
  const oldest = db.prepare(`SELECT MIN(created_at) AS ts FROM payment_reconciliation
    WHERE state IN ('pending', 'retry')`).get()?.ts ?? null;
  return {
    states,
    tasks: Object.values(states).reduce((sum, value) => sum + value, 0),
    due: Number(db.prepare(`SELECT COUNT(*) AS n FROM payment_reconciliation
      WHERE state IN ('pending', 'retry') AND next_attempt_at <= ?`).get(nowIso())?.n ?? 0),
    oldestPendingAt: oldest,
    unboundRefunds,
    unboundDisputes,
    unboundTotal: unboundRefunds + unboundDisputes,
    unqueuedRefunds,
    unqueuedDisputes,
    unqueuedTotal: unqueuedRefunds + unqueuedDisputes,
  };
}

/**
 * Lista över bevis som ännu inte hör till en order. Används av admin för att
 * följa upp det som kön arbetar med. Endast belopp, tider, orsaker och
 * orderreferenser – aldrig e-post, kortdata eller rå payload.
 */
export function paymentEvidenceList({ limit = 20, offset = 0 } = {}) {
  const refunds = db.prepare(`SELECT r.event_id, r.payment_intent, r.charge_id, r.order_id,
      r.amount_ore, r.refunded_ore, r.full, r.created_at,
      i.reason AS incident_reason, i.status AS incident_status,
      o.reference AS order_reference,
      t.state AS reconciliation_state, t.attempts AS reconciliation_attempts,
      t.next_attempt_at AS reconciliation_next_attempt_at, t.last_error_kind AS reconciliation_error
    FROM payment_refunds r
    LEFT JOIN stripe_incidents i ON i.event_id = r.event_id
    LEFT JOIN payment_orders o ON o.id = r.order_id
    LEFT JOIN payment_reconciliation t ON t.key = 'refund:' || r.event_id
    WHERE r.order_id IS NULL
    ORDER BY r.created_at DESC LIMIT ? OFFSET ?`).all(limit, offset);
  const disputes = db.prepare(`SELECT d.dispute_id, d.payment_intent, d.charge_id, d.order_id,
      d.amount_ore, d.currency, d.status, d.outcome, d.created_at,
      i.reason AS incident_reason, i.status AS incident_status,
      o.reference AS order_reference,
      t.state AS reconciliation_state, t.attempts AS reconciliation_attempts,
      t.next_attempt_at AS reconciliation_next_attempt_at, t.last_error_kind AS reconciliation_error
    FROM payment_disputes d
    LEFT JOIN stripe_incidents i ON i.session_id = d.dispute_id
    LEFT JOIN payment_orders o ON o.id = d.order_id
    LEFT JOIN payment_reconciliation t ON t.key = 'dispute:' || d.dispute_id
    WHERE d.order_id IS NULL
    ORDER BY d.created_at DESC LIMIT ? OFFSET ?`).all(limit, offset);
  const totalRefunds = Number(db.prepare('SELECT COUNT(*) AS n FROM payment_refunds WHERE order_id IS NULL').get()?.n ?? 0);
  const totalDisputes = Number(db.prepare('SELECT COUNT(*) AS n FROM payment_disputes WHERE order_id IS NULL').get()?.n ?? 0);
  return {
    refunds,
    disputes,
    total: totalRefunds + totalDisputes,
    limit,
    offset,
    hasMore: offset + limit < totalRefunds + totalDisputes,
  };
}
