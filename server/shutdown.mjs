// Kontrollerad avstängning av HTTP-servern och SQLite-anslutningen.
//
// Modulen känner inte till appens routes. Den stänger lyssnaren (inga nya
// anslutningar), väntar på pågående svar, låter registrerade bakgrundsjobb
// avslutas, checkpointar WAL och stänger databasen. Allt är tidsbegränsat.
//
// Ett andra SIGTERM/SIGINT avslutar processen direkt. Det är ett medvetet
// undantag som aldrig kallas "säker stängning": en process som redan stänger
// kan inte garantera ordningen, och att vänta igen skulle bara fördröja en
// omstart. SIGKILL kan aldrig fångas.
export const DEFAULT_SHUTDOWN_TIMEOUT_MS = 10_000;

/** Läser SHUTDOWN_TIMEOUT_MS. Ogiltiga värden faller tillbaka på standard. */
export function shutdownTimeoutMs(env = process.env) {
  const raw = String(env.SHUTDOWN_TIMEOUT_MS ?? '').trim();
  if (!raw) return DEFAULT_SHUTDOWN_TIMEOUT_MS;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1_000 || value > 60_000) return DEFAULT_SHUTDOWN_TIMEOUT_MS;
  return value;
}

/**
 * Checkpoint vid avstängning. TRUNCATE får bara köras när ingen transaktion
 * pågår; busy betyder att en annan anslutning läser eller skriver och att
 * städningen sker vid nästa checkpoint i stället.
 */
export function checkpointForShutdown(db) {
  const result = db.prepare('PRAGMA wal_checkpoint(TRUNCATE)').get() ?? {};
  if (result.busy) return { ok: false, busy: true, result };
  return { ok: true, busy: false, result };
}

/**
 * @param {{
 *   server: import('node:http').Server,
 *   db: import('node:sqlite').DatabaseSync,
 *   timeoutMs?: number,
 *   log?: { log: (...args: unknown[]) => void, error: (...args: unknown[]) => void },
 *   beforeDrain?: () => void,
 *   drainExtra?: () => Promise<void>,
 *   checkpoint?: (db: import('node:sqlite').DatabaseSync) =>
 *     { ok: boolean, busy: boolean, error?: string, [key: string]: unknown },
 *   closeDatabase?: (db: import('node:sqlite').DatabaseSync) => void,
 *   exit?: (code: number) => void,
 *   setTimer?: typeof setTimeout,
 *   clearTimer?: (timer: ReturnType<typeof setTimeout>) => void
 * }} options
 */
export function createShutdownController({
  server,
  db,
  timeoutMs = DEFAULT_SHUTDOWN_TIMEOUT_MS,
  log = console,
  // Anropas innan lyssnaren stängs: stoppar timers och sätter appens
  // "shuttingDown"-flagga så att inga nya bakgrundsjobb startas.
  beforeDrain = () => {},
  // Anropas efter att HTTP-trafiken tömts: väntar in pågående bakgrundsjobb.
  drainExtra = async () => {},
  checkpoint = checkpointForShutdown,
  closeDatabase = (connection) => connection.close(),
  exit = (code) => process.exit(code),
  setTimer = setTimeout,
  clearTimer = clearTimeout,
}) {
  /** @type {{ started: boolean, finished: boolean, signals: string[], errors: { label: string, message: string }[] }} */
  const state = { started: false, finished: false, signals: [], errors: [] };
  /** @type {Promise<void>|null} */
  let running = null;

  /** @param {string} label @param {unknown} error */
  function record(label, error) {
    const message = /** @type {{ message?: string }} */ (error)?.message || String(error);
    state.errors.push({ label, message });
    try {
      log.error(`Avstängning: ${label}: ${message}`);
    } catch { /* loggen kan redan vara stängd */ }
  }

  /** Kör ett löfte med tidsgräns. Tidsgränsen avbryter inte arbetet, men
   *  anroparen slutar vänta och kan gå vidare till säker fallback. */
  /**
   * @param {Promise<unknown>} promise
   * @param {number} ms
   * @param {() => void} [onTimeout]
   * @returns {Promise<{ timedOut: boolean }>}
   */
  function withTimeout(promise, ms, onTimeout) {
    /** @type {ReturnType<typeof setTimeout>|null} */
    let timer = null;
    const timeout = new Promise((resolve) => {
      timer = setTimer(() => {
        try { onTimeout?.(); } catch (error) { record('tidsgräns', error); }
        resolve({ timedOut: true });
      }, ms);
      // Timern får inte unref:as. Under avstängning är den det som garanterar
      // att en hängande anslutning eller ett hängande bakgrundsjobb inte kan
      // hålla processen vid liv för evigt.
    });
    return Promise.race([
      Promise.resolve(promise).then(
        () => ({ timedOut: false }),
        (error) => { record('väntan', error); return { timedOut: false }; },
      ),
      timeout,
    ]).finally(() => { if (timer !== null) clearTimer(timer); });
  }

  async function finish() {
    let inTransaction = false;
    try { inTransaction = db?.isTransaction === true; } catch { inTransaction = false; }
    if (inTransaction) {
      // Att stänga mitt i en transaktion skulle kunna kasta bort ocommittade
      // sidor. Anslutningen lämnas öppen; WAL gör att allt som redan committats
      // finns kvar, och processen avslutas med felkod.
      record('databas', new Error('en transaktion pågår; anslutningen stängs inte'));
      return;
    }
    try {
      const result = checkpoint(db);
      if (result && result.ok === false) {
        record('WAL-checkpoint', new Error(
          result.busy ? 'databasen var upptagen; checkpoint hoppades över' : (result.error || 'misslyckades'),
        ));
      }
    } catch (error) {
      record('WAL-checkpoint', error);
    }
    try {
      closeDatabase(db);
    } catch (error) {
      record('databasen', error);
    }
  }

  async function run() {
    state.started = true;
    try {
      beforeDrain();
    } catch (error) {
      record('förberedelse', error);
    }

    // Socket som blir lediga efter att closeIdleConnections redan körts skulle
    // annars ligga kvar i hela keepAliveTimeout (65 s) och tvinga tömningen att
    // vänta ut tidsgränsen. Med en minimal keep-alive stängs varje anslutning
    // direkt när dess sista svar har skrivits klart.
    try { server.keepAliveTimeout = 1; } catch (error) { record('keepAliveTimeout', error); }

    const serverClosed = new Promise((resolve) => {
      try {
        server.close(() => resolve(undefined));
      } catch (error) {
        record('server.close', error);
        resolve(undefined);
      }
    });
    try { server.closeIdleConnections?.(); } catch (error) { record('closeIdleConnections', error); }

    const drained = await withTimeout(serverClosed, timeoutMs, () => {
      try { server.closeAllConnections?.(); } catch (error) { record('closeAllConnections', error); }
    });
    if (drained.timedOut) {
      record('HTTP', new Error(`pågående anslutningar stängdes efter ${timeoutMs} ms`));
    }

    // Bakgrundsjobb kan ha startats innan flaggan sattes. De får avslutas, men
    // aldrig längre än tidsgränsen.
    const extra = await withTimeout(Promise.resolve().then(drainExtra), timeoutMs, () => {});
    if (extra.timedOut) {
      record('bakgrundsjobb', new Error(`fortsatte efter ${timeoutMs} ms`));
    }

    await finish();
    state.finished = true;
    const code = state.errors.length ? 1 : 0;
    try {
      log.log(code
        ? `Avstängning klar med ${state.errors.length} fel.`
        : 'Avstängning klar.');
    } catch { /* loggen kan redan vara stängd */ }
    exit(code);
  }

  const controller = {
    state,
    get started() { return state.started; },
    get finished() { return state.finished; },
    get done() { return running; },
    /** Startar stängningen en gång; upprepade anrop väntar på samma körning. */
    shutdown(signal = 'manuell') {
      if (state.finished || running) return running;
      state.signals.push(signal);
      try {
        log.log(`Avstängning: ${signal}. Tar inte emot nya anslutningar.`);
      } catch { /* loggen kan redan vara stängd */ }
      running = run();
      return running;
    },
    /** Första signalen stänger kontrollerat; den andra avslutar direkt. */
    handleSignal(signal) {
      if (state.finished) return running;
      if (state.started) {
        try {
          log.error(`Avstängning: ${signal} togs emot igen – avslutar omedelbart utan att vänta på databasen.`);
        } catch { /* loggen kan redan vara stängd */ }
        exit(1);
        return running;
      }
      return controller.shutdown(signal);
    },
  };
  return controller;
}

export function installShutdownHandlers(controller, { processObject = process } = {}) {
  const handler = (signal) => controller.handleSignal(signal);
  processObject.on('SIGTERM', handler);
  processObject.on('SIGINT', handler);
  return () => {
    processObject.off('SIGTERM', handler);
    processObject.off('SIGINT', handler);
  };
}
