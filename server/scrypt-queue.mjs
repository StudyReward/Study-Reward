// Begränsad kö för scrypt-beräkningar.
//
// Varje pågående scrypt med N=2^17 tar cirka 128 MiB. Antalet aktiva måste
// därför vara litet, men det räcker inte: utan ett tak på kön kunde en burst
// lägga tusentals väntande Promise i minnet och göra servern långsam eller
// minnesstum. Den här modulen har därför både ett aktivtak och ett kötak.
//
// När kön är full avvisas arbetet direkt med ett kontrollerat fel (SCRYPT_BUSY)
// som HTTP-lagret översätter till 503. En väntande post har också en tidsgräns,
// så en klient som gett upp inte kan hålla en plats för alltid. En avbruten
// post lämnar aldrig kvar en upptagen plats: antingen får den en plats och
// körs, eller så tas den bort ur kön utan att räknaren påverkas.
//
// H3.6.97 (§2): en tidigare nackdel var att en post kunde *accepteras*, vänta
// hela tidsgränsen (5 s) och sedan få 503. Klienten förlorade fem sekunder och
// kön hölls full av arbeten som ändå inte hann bli klara. Nu kan kön ges en
// uppskattning (`estimateInitialMs`). Den mäter hur lång en körning faktiskt
// tar (glidande medelvärde) och avvisar en ny post *direkt* om dess förväntade
// sluttid ligger utanför tidsgränsen. Ett tidigt, kontrollerat 503 är säkrare
// än ett accepterat arbete som sedan tidsutgår: samma svar, ingen väntan, och
// platsen går till ett arbete som hinner klart.
//
// Uppskattningen är avsiktligt konservativ. Den kan bara leda till att färre
// arbeten släpps in, aldrig till att fler släpps in än de hårda taken.
//
// H3.7.13 (köad rättvisa): kön är inte längre strikt FIFO. Ett arbete med hög
// prioritet (inloggning och andra lösenordsverifieringar) får gå före arbeten
// med låg prioritet (registrering och lösenordsåterställning) som redan väntar.
// Därmed behöver en inloggning inte vänta på tolv köade registreringar, vilket
// tidigare gav flera sekunders väntan och risk för 503. Ordningen inom samma
// prioritet är fortfarande FIFO, och ett tak (`maxConsecutiveHigh`) garanterar
// att lågprioriterade arbeten inte svälts ut: när ett lågprioriterat arbete
// väntar får det varannan plats. Taken för aktiva och väntande arbeten är
// oförändrade, så minnesanvändningen är densamma.
export const DEFAULT_SCRYPT_QUEUE = Object.freeze({
  maxActive: 2,
  maxWaiting: 16,
  waitTimeoutMs: 5_000,
  // Högst en högprioriterad start i rad när ett lågprioriterat arbete väntar:
  // platserna delas varannan gång. Då kan en login-burst inte svälta ut
  // registrering/återställning, och en registreringsburst kan inte fördröja
  // login mer än ett arbete. Värdet påverkar bara ordningen, aldrig taken.
  maxConsecutiveHigh: 1,
});

/** Startvärde för mätningen när kön används av den riktiga servern. */
export const DEFAULT_ESTIMATE_MS = 700;

/**
 * Marginal på uppskattningen. Den mätta körtiden varierar mellan en ensam
 * körning och en full kö; marginalen täcker den skillnaden utan att halvera
 * kapaciteten. Ett jobb som avvisas i förtid kostar ingenting, medan ett
 * felaktigt insläppt jobb kostar klienten hela väntetiden och håller en
 * köplats. Värdet kan bara minska antalet insläppta jobb.
 */
export const WAIT_SAFETY_FACTOR = 1.3;

/** Kastas när kön redan är full. HTTP-lagret svarar 503. */
export class ScryptQueueFullError extends Error {
  constructor() {
    super('För många samtidiga lösenordsberäkningar.');
    this.name = 'ScryptQueueFullError';
    this.code = 'SCRYPT_BUSY';
    this.retryAfter = 2;
  }
}

/**
 * Kastas när kön avbryts, t.ex. när servern stängs. Väntande arbeten får
 * samma kontrollerade 503-svar som en full kö; aktiva arbeten kan inte avbrytas
 * (de kör redan i libuvs trådpool) och får avslutas inom avstängningens tak.
 */
export class ScryptQueueCancelledError extends Error {
  constructor() {
    super('Lösenordsberäkningarna avbröts eftersom servern stängs.');
    this.name = 'ScryptQueueCancelledError';
    this.code = 'SCRYPT_BUSY';
    this.retryAfter = 2;
    this.cancelled = true;
  }
}

/** Kastas när en väntande post inte fick en plats inom tidsgränsen. */
export class ScryptQueueTimeoutError extends Error {
  constructor() {
    super('Tidsgränsen för lösenordsberäkningen nåddes.');
    this.name = 'ScryptQueueTimeoutError';
    this.code = 'SCRYPT_BUSY';
    this.retryAfter = 2;
  }
}

/**
 * Skapar en kö. `run(task)` väntar tills en plats finns och kör sedan `task`.
 * Returnerar taskens värde och frigör alltid platsen, även när task kastar.
 *
 * `stats()` används av tester och diagnostik och kan aldrig visa fler aktiva
 * än `maxActive` eller fler väntande än `maxWaiting`. `diagnostics()` visar
 * dessutom den uppmätta körtiden och om en post avvisades i förtid.
 */
/**
 * @param {{ maxActive?: number, maxWaiting?: number, waitTimeoutMs?: number,
 *   estimateInitialMs?: number|null, maxConsecutiveHigh?: number,
 *   setTimer?: typeof setTimeout,
 *   clearTimer?: typeof clearTimeout }} [options]
 */
export function createScryptQueue({
  maxActive = DEFAULT_SCRYPT_QUEUE.maxActive,
  maxWaiting = DEFAULT_SCRYPT_QUEUE.maxWaiting,
  waitTimeoutMs = DEFAULT_SCRYPT_QUEUE.waitTimeoutMs,
  estimateInitialMs = null,
  maxConsecutiveHigh = DEFAULT_SCRYPT_QUEUE.maxConsecutiveHigh,
  setTimer = setTimeout,
  clearTimer = clearTimeout,
} = {}) {
  if (!Number.isInteger(maxActive) || maxActive < 1) throw new TypeError('maxActive måste vara ett positivt heltal.');
  if (!Number.isInteger(maxWaiting) || maxWaiting < 0) throw new TypeError('maxWaiting måste vara ett icke-negativt heltal.');
  if (!Number.isInteger(waitTimeoutMs) || waitTimeoutMs < 0) throw new TypeError('waitTimeoutMs måste vara ett icke-negativt heltal.');
  if (!Number.isInteger(maxConsecutiveHigh) || maxConsecutiveHigh < 1) throw new TypeError('maxConsecutiveHigh måste vara ett positivt heltal.');
  if (estimateInitialMs !== null
    && (!Number.isFinite(estimateInitialMs) || estimateInitialMs <= 0)) {
    throw new TypeError('estimateInitialMs måste vara ett positivt tal eller null.');
  }

  let active = 0;
  const waiting = [];
  // Glidande medelvärde för en körning. Startar på uppskattningen (om någon)
  // och uppdateras efter varje avslutat arbete. 0 betyder "ingen mätning".
  let measuredMs = estimateInitialMs === null ? 0 : estimateInitialMs;
  let earlyRejections = 0;
  let timedOutWaiters = 0;
  // H3.7.13: antal högprioriterade starter i rad och antal avbrutna väntande.
  let highStreak = 0;
  let cancelledWaiters = 0;
  // Långsammaste körtiden sedan kön senast var tom. Ett medelvärde kan bli
  // för optimistiskt när jobben i en full kö tar längre tid än en ensam
  // mätning; det här värdet används därför som golv i uppskattningen.
  let slowestMs = 0;

  function recordDuration(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return;
    // Ett enstaka extremt långsamt jobb (t.ex. en CPU-stall) får inte höja
    // uppskattningen så mycket att nästa burst avvisas i onödan. 10 s räcker
    // för att ligga på den säkra sidan utan att överreagera.
    const clamped = Math.min(10_000, Math.max(10, ms));
    if (active <= 1 && waiting.length === 0) {
      // Det här var det sista jobbet: nästa kö börjar med en färsk mätning.
      slowestMs = clamped;
    } else {
      slowestMs = Math.max(slowestMs, clamped);
    }
    if (!measuredMs) {
      measuredMs = clamped;
      return;
    }
    measuredMs = measuredMs * 0.7 + clamped * 0.3;
  }

  /**
   * Förväntad körtid per jobb. Det högsta av medelvärdet och det långsammaste
   * nyligen uppmätta jobbet används: en full kö kan bara bli långsammare än en
   * ensam körning, aldrig snabbare. Värdet kan bara minska antalet insläppta
   * jobb.
   */
  function perJobEstimateMs() {
    if (!measuredMs) return slowestMs;
    // H3.7.13: ett enstaka extremt långsamt arbete fick tidigare styra hela
    // uppskattningen så länge kön aldrig blev tom. Då avvisades helt normala
    // registreringar i förtid. Det långsammaste värdet får därför bara höja
    // uppskattningen med 50 % över medelvärdet.
    return Math.max(measuredMs, Math.min(slowestMs, measuredMs * 1.5));
  }

  /**
   * Förväntad tid från det att en ny post läggs sist i kön till dess att den
   * är klar: körundor före den plus en egen körning.
   */
  function projectedFinishMs(position = waiting.length) {
    const perJob = perJobEstimateMs();
    if (!perJob) return 0;
    // Posten själv ingår i den sista rundan, så ingen extra körtid adderas.
    // Positionen är platsen i kön: för ett högprioriterat arbete räknas bara de
    // poster som faktiskt ligger före det, inte de lågprioriterade efter.
    const rounds = Math.ceil((position + 1) / maxActive) * perJob;
    return Math.round(rounds * WAIT_SAFETY_FACTOR);
  }

  function settleWaiter(waiter) {
    waiter.settled = true;
    if (waiter.timer !== null) clearTimer(waiter.timer);
  }

  /**
   * Avvisar poster som inte längre kan bli klara inom tidsgränsen. Körs varje
   * gång ett jobb blir klart, med den tid som faktiskt uppmätts. Utan det här
   * steget kunde en post som släpptes in tidigt vänta hela tidsgränsen (5 s)
   * och först då få 503 – samma svar som ett tidigt avslag, men fem sekunder
   * senare och med en köplats upptagen. Kontrollen kan bara avvisa fler, aldrig
   * släppa in fler.
   */
  function expireDoomedWaiters() {
    if (!waiting.length) return;
    const perJob = perJobEstimateMs();
    if (!perJob || waitTimeoutMs <= 0) return;
    const now = Date.now();
    for (let index = waiting.length - 1; index >= 0; index -= 1) {
      const waiter = waiting[index];
      // Lågprioriterade poster får alltid sin fulla väntetid. Uppskattningen
      // kan vara pessimistisk efter en långsam period, och en registrering som
      // annars hade hunnit klart ska inte avvisas på en gissning.
      if (waiter.settled || waiter.priority !== 'high') continue;
      const elapsed = Math.max(0, now - waiter.enqueuedAt);
      const roundsLeft = Math.ceil((index + 1) / maxActive);
      const remaining = roundsLeft * perJob * WAIT_SAFETY_FACTOR;
      if (elapsed + remaining <= waitTimeoutMs) continue;
      settleWaiter(waiter);
      waiting.splice(index, 1);
      timedOutWaiters += 1;
      waiter.reject?.(new ScryptQueueTimeoutError());
    }
  }

  /**
   * Platsen som ska släppas fram härnäst. Hög prioritet först, men efter
   * `maxConsecutiveHigh` högprioriterade starter i rad släpps ett
   * lågprioriterat arbete fram. Därmed kan varken en login-burst svälta ut
   * registreringar eller en registreringsburst fördröja login i minuter.
   */
  function nextIndex() {
    if (!waiting.length) return -1;
    if (highStreak >= maxConsecutiveHigh) {
      const low = waiting.findIndex((entry) => entry.priority !== 'high');
      if (low !== -1) return low;
    }
    return 0;
  }

  function release() {
    // Poster som bevisligen inte hinner klara sig får sitt 503 nu i stället
    // för efter hela tidsgränsen.
    expireDoomedWaiters();
    // En väntande post tar över platsen direkt: active är oförändrat.
    while (waiting.length) {
      const index = nextIndex();
      const [next] = waiting.splice(index, 1);
      if (!next || next.settled) continue;
      if (next.priority === 'high') highStreak += 1;
      else highStreak = 0;
      settleWaiter(next);
      next.resolve?.();
      return;
    }
    active -= 1;
  }

  /**
   * Avbryter alla väntande arbeten. Används vid kontrollerad avstängning, så
   * att inga Promise eller timers håller kvar arbete när databasen stängs.
   * Aktiva arbeten rörs inte: de kör redan och får avslutas inom taket.
   * Returnerar antalet avbrutna poster.
   */
  function cancelWaiting(reason = new ScryptQueueCancelledError()) {
    let cancelled = 0;
    for (const entry of waiting.splice(0)) {
      if (entry.settled) continue;
      settleWaiter(entry);
      cancelled += 1;
      cancelledWaiters += 1;
      entry.reject?.(reason);
    }
    return cancelled;
  }

  // H3.7.13: standardprioriteten är 'low'. En ny anropare som glömmer att
  // ange prioritet ska inte av misstag få inloggningsprioritet; verifieringar
  // anger 'high' uttryckligen.
  async function run(task, { priority = 'low' } = {}) {
    if (typeof task !== 'function') throw new TypeError('run kräver en funktion.');
    const level = priority === 'high' ? 'high' : 'low';
    /** @type {{ settled: boolean, resolve: ((value?: unknown) => void)|null, reject: ((reason?: unknown) => void)|null, timer: ReturnType<typeof setTimeout>|null, enqueuedAt: number } | null} */
    let waiter = null;
    if (active >= maxActive) {
      if (waiting.length >= maxWaiting) throw new ScryptQueueFullError();
      // Ett högprioriterat arbete går före alla lågprioriterade poster.
      let insertAt = waiting.length;
      if (level === 'high') {
        // Högprioriterade poster ligger alltid först, så insättningspunkten är
        // efter den sista högprioriterade posten.
        insertAt = 0;
        while (insertAt < waiting.length && waiting[insertAt].priority === 'high') insertAt += 1;
      }
      // Tidig avvisning: hellre ett direkt 503 än fem sekunders väntan som
      // slutar i samma 503. Bara när en uppskattning finns, och bara för
      // högprioriterade arbeten. Ett lågprioriterat arbete (registrering,
      // återställning) får alltid sin fulla väntetid: det är inte
      // latenskritiskt, och en pessimistisk uppskattning ska inte kosta en
      // registrering som hade hunnit klart. Taket i perJobEstimateMs håller
      // uppskattningen rimlig.
      if (level === 'high' && measuredMs && waitTimeoutMs > 0
        && projectedFinishMs(insertAt) > waitTimeoutMs) {
        earlyRejections += 1;
        throw new ScryptQueueTimeoutError();
      }
      /** @type {{ settled: boolean, resolve: ((value?: unknown) => void)|null, reject: ((reason?: unknown) => void)|null, timer: ReturnType<typeof setTimeout>|null, enqueuedAt: number, priority: string }} */
      const entry = {
        settled: false, resolve: null, reject: null, timer: null, enqueuedAt: Date.now(), priority: level,
      };
      waiter = entry;
      const granted = new Promise((resolve, reject) => {
        entry.resolve = resolve;
        entry.reject = reject;
      });
      if (waitTimeoutMs > 0) {
        entry.timer = setTimer(() => {
          if (entry.settled) return;
          entry.settled = true;
          const index = waiting.indexOf(entry);
          if (index !== -1) waiting.splice(index, 1);
          timedOutWaiters += 1;
          entry.reject?.(new ScryptQueueTimeoutError());
        }, waitTimeoutMs);
      }
      waiting.splice(insertAt, 0, entry);
      await granted;
    } else {
      active += 1;
    }
    const started = Date.now();
    try {
      return await task();
    } finally {
      recordDuration(Date.now() - started);
      release();
    }
  }

  return {
    run,
    cancelWaiting,
    stats: () => ({ active, waiting: waiting.length, maxActive, maxWaiting }),
    diagnostics: () => ({
      active,
      waiting: waiting.length,
      maxActive,
      maxWaiting,
      measuredMs: Math.round(measuredMs),
      slowestMs: Math.round(slowestMs),
      projectedFinishMs: Math.round(projectedFinishMs()),
      earlyRejections,
      timedOutWaiters,
      waitTimeoutMs,
      highWaiting: waiting.filter((entry) => entry.priority === 'high').length,
      lowWaiting: waiting.filter((entry) => entry.priority !== 'high').length,
      highStreak,
      maxConsecutiveHigh,
      cancelledWaiters,
    }),
  };
}
