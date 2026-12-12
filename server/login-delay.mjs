// H3.7.12 (M-1): kademisk fördröjning efter misslyckade inloggningar.
//
// Den gamla regeln låste en e-postadress i 15 minuter efter fem fel. En angripare
// kunde därför låsa ute en riktig användare genom att skicka fem felaktiga
// lösenord från valfri adress. Den regeln finns inte längre. I stället gäller:
//
//   • antalet misslyckade försök per konto räknas (hashat, aldrig klartext),
//   • ett misslyckat försök svarar först efter en trappstegsfördröjning,
//   • ett lyckat försök svarar direkt och nollställer räknaren.
//
// Därför kan en angripare aldrig låsa ute den som kan sitt lösenord, och
// brute-force blir dyrare eftersom varje fel tar längre tid. Fördröjningen
// blockerar aldrig event-loopen (setTimeout) och antalet samtidiga väntande
// svar är begränsat, så en anstormning kan inte hålla hur många sockets som
// helst. IP-gränsen och scrypt-kön i server/index.mjs är oförändrade och är
// fortfarande det som stoppar själva gissningstakten.
//
// LOGIN_DELAY_SCALE finns bara för test och utveckling. I produktion läses den
// aldrig, så en felaktig miljövariabel kan inte stänga av fördröjningen.

/** Trappsteg: minsta antal misslyckade försök → svarstid för nästa fel. */
export const LOGIN_FAILURE_TIERS = Object.freeze([
  Object.freeze({ failures: 12, delayMs: 30 * 60_000 }),
  Object.freeze({ failures: 8, delayMs: 5 * 60_000 }),
  Object.freeze({ failures: 5, delayMs: 60_000 }),
]);

/** Hur många svar som samtidigt får vänta på sin fördröjning. */
export const MAX_CONCURRENT_LOGIN_WAITS = 32;

/**
 * Skalan för fördröjningen. Produktion använder alltid 1 och läser aldrig
 * LOGIN_DELAY_SCALE. I utveckling är standard 1. I NODE_ENV=test är standard 0,
 * så att den befintliga sviten inte behöver vänta i minuter; det dedikerade
 * M-1-testet sätter LOGIN_DELAY_SCALE=0.01 och prövar själva väntan.
 */
export function loginDelayScale(env = process.env) {
  const nodeEnv = String(env.NODE_ENV ?? '').trim();
  if (nodeEnv === 'production') return 1;
  const raw = Number(env.LOGIN_DELAY_SCALE);
  if (Number.isFinite(raw) && raw >= 0 && raw <= 1) return raw;
  return nodeEnv === 'test' ? 0 : 1;
}

/**
 * Svarstiden för ett misslyckat försök, givet kontots antal misslyckade försök.
 * Noll betyder att ingen fördröjning görs (färre än fem fel).
 */
export function loginFailureDelayMs(failures, { scale = 1 } = {}) {
  const count = Number(failures);
  if (!Number.isFinite(count) || count < 1) return 0;
  const tier = LOGIN_FAILURE_TIERS.find((entry) => count >= entry.failures);
  if (!tier) return 0;
  const factor = Number.isFinite(scale) ? Math.min(1, Math.max(0, scale)) : 1;
  return Math.round(tier.delayMs * factor);
}

/**
 * Begränsar antalet samtidiga väntande svar. När kön är full görs ingen
 * fördröjning: svaret skickas direkt, men räknaren har ändå ökat. Det är
 * avsiktligt – en angripare ska inte kunna fylla serverns sockets och därmed
 * stänga ute vanliga anrop.
 *
 * H3.7.13: varje väntan kan avbrytas på tre sätt, så att ingen timer eller
 * Promise håller kvar arbete i onödan:
 *   • timern löper ut (normal väntan),
 *   • `signal` avbryts (klienten kopplade ner; väntan avslutas direkt),
 *   • `cancelAll()` anropas (kontrollerad avstängning).
 * En avbruten väntan returnerar `cancelled: true` och `waited: false`.
 */
export function createLoginDelayGate({
  maxWaiters = MAX_CONCURRENT_LOGIN_WAITS,
  setTimer = setTimeout,
  clearTimer = clearTimeout,
} = {}) {
  const limit = Number.isInteger(maxWaiters) && maxWaiters > 0 ? maxWaiters : 0;
  let waiters = 0;
  let cancelledWaits = 0;
  // H3.7.14 (H-1): när avstängningen har avbrutit kön är porten stängd för
  // alltid. En verifiering som var igång vid SIGTERM kan annars starta en ny
  // väntan efter cancelAll, och den timern skulle hålla kvar processen till
  // tidsgränsen och ge exit 1.
  let closed = false;
  /** @type {Set<{ settled: boolean, cancel: () => void }>} */
  const pending = new Set();

  return {
    stats: () => ({ waiters, maxWaiters: limit, cancelledWaits }),
    /**
     * Väntar `ms` millisekunder utan att blockera event-loopen.
     * Returnerar { waited, skipped, cancelled, ms }. `skipped` är sant när kön
     * var full; `cancelled` är sant när väntan avbröts före tiden.
     */
    async wait(ms, { signal } = /** @type {{ signal?: AbortSignal }} */ ({})) {
      const delay = Number(ms);
      if (!Number.isFinite(delay) || delay <= 0) {
        return { waited: false, skipped: false, cancelled: false, ms: 0 };
      }
      if (closed) {
        // Ingen timer skapas. Svaret går ut direkt, precis som för en väntan
        // som avbröts mitt i.
        cancelledWaits += 1;
        return { waited: false, skipped: false, cancelled: true, ms: 0 };
      }
      if (limit === 0 || waiters >= limit) {
        return { waited: false, skipped: true, cancelled: false, ms: delay };
      }
      waiters += 1;
      /** @type {{ settled: boolean, timer: ReturnType<typeof setTimeout>|null, cancel: () => void }} */
      const entry = { settled: false, timer: null, cancel: () => {} };
      try {
        // Timern unref:as inte. Avstängningen avbryter alla väntande svar
        // (cancelAll), så en väntande timer kan aldrig hålla processen vid liv
        // eller tvinga fram en tidsgräns vid avstängning. Ett unref:at löfte
        // kunde däremot låta en ensam väntan avsluta processen i förtid.
        const cancelled = await new Promise((resolve) => {
          const settle = () => {
            if (entry.settled) return;
            entry.settled = true;
            if (entry.timer !== null) clearTimer(entry.timer);
            resolve(false);
          };
          entry.timer = setTimer(settle, delay);
          entry.cancel = () => {
            if (entry.settled) return;
            entry.settled = true;
            if (entry.timer !== null) clearTimer(entry.timer);
            cancelledWaits += 1;
            resolve(true);
          };
          pending.add(entry);
          if (signal) {
            if (signal.aborted) entry.cancel();
            else signal.addEventListener?.('abort', entry.cancel, { once: true });
          }
        });
        return { waited: !cancelled, skipped: false, cancelled, ms: cancelled ? 0 : delay };
      } finally {
        if (entry.timer !== null) clearTimer(entry.timer);
        if (signal) signal.removeEventListener?.('abort', entry.cancel);
        pending.delete(entry);
        waiters -= 1;
      }
    },
    /**
     * Avbryter alla väntande svar och stänger porten permanent. Returnerar
     * antalet avbrutna. En väntan som startar efter anropet avbryts direkt.
     */
    cancelAll() {
      closed = true;
      let cancelled = 0;
      for (const entry of [...pending]) {
        if (entry.settled) continue;
        entry.cancel();
        cancelled += 1;
      }
      return cancelled;
    },
  };
}
