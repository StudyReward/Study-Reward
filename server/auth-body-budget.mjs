// Budget för samtidiga autentiseringskroppar (H3.6.73).
//
// Auth-vägarna har ett litet kroppstak (16 KiB) och en tidsgräns på 10 s. Utan
// ett tak på *antalet samtidiga* kroppar kan en angripare ändå öppna tusentals
// långsamma eller halvfärdiga anslutningar och hålla en socket (och en väntande
// Promise) per förfrågan i upp till tio sekunder. Det är inte minnesbristen som
// är problemet – 16 KiB per anslutning är litet – utan filbeskrivningarna,
// sockets och den tid normala användare får vänta.
//
// Principer:
//  - Budgeten gäller bara läsning av auth-kroppen. Den tas före första byten
//    läses och lämnas alltid tillbaka i finally, även vid 413, 415, 408,
//    trasig JSON eller en klient som kopplar ner.
//  - Högst 64 samtidiga auth-kroppar per process. Varje läsning buffrar högst
//    16 KiB, så taket motsvarar högst 1 MiB buffrad data; det verkliga skälet
//    till taket är sockets och rättvisa mot normal trafik.
//  - Högst 48 av dem får vara lågprioriterade (registrering, reset, glömt
//    lösenord, verifiering). Minst 16 platser är därför alltid reserverade för
//    login och andra verifieringar, så en burst av registreringar kan inte
//    stänga ute inloggning.
//  - Högst 4 samtidiga kroppar per källa, samma tak som intagskontrollen. En
//    normal auth-kropp är några hundra byte och läses på en millisekund, så
//    fyra räcker för en webbläsare som skickar flera anrop samtidigt och för
//    en skola bakom samma NAT. Taket slår bara till när kroppar medvetet
//    skickas långsamt. För att fylla hela budgeten med långsamma kroppar krävs
//    därför 16 olika klientadresser.
//  - Ingen väntelista. En förfrågan som inte får plats avvisas direkt med 503
//    och Retry-After, så antalet Promise och minnesposter är bundet.
//  - Kartan innehåller bara pågående läsningar och en källa tas bort när dess
//    räknare når noll. Det finns ingen timer som kan läcka.
//
// Budgeten är process-lokal. Flera instanser bakom samma lastbalanserare har
// därför var sin budget; taket för hela tjänsten är summan. Det är avsiktligt:
// en delad räknare skulle kräva en skrivning per påbörjad kropp, vilket i sig
// blir en flaskhals. Skyddet mot en enskild källa finns dessutom i
// rate-limit-lagret (SQLite) och gäller alla instanser.
export const DEFAULT_AUTH_BODY_BUDGET = Object.freeze({
  maxConcurrent: 64,
  maxLowConcurrent: 48,
  maxPerSource: 4,
});

/** Kastas när budgeten är full. HTTP-lagret svarar 503 med Retry-After. */
export class AuthBodyBudgetBusyError extends Error {
  constructor() {
    super('För många samtidiga autentiseringsförfrågningar läses just nu.');
    this.name = 'AuthBodyBudgetBusyError';
    this.code = 'BODY_BUDGET_BUSY';
    this.retryAfter = 1;
  }
}

/**
 * Läser budgeten från miljön. Ogiltiga värden faller tillbaka på standarden i
 * stället för att ge en halvkonfigurerad server; värdet klampas till ett
 * område där taket fortfarande är meningsfullt.
 */
export function authBodyBudgetFromEnv(env = process.env) {
  const read = (name, fallback, min, max) => {
    const raw = String(env[name] ?? '').trim();
    if (!raw) return fallback;
    const value = Number(raw);
    if (!Number.isInteger(value) || value < min || value > max) return fallback;
    return value;
  };
  const maxConcurrent = read('AUTH_BODY_MAX_CONCURRENT',
    DEFAULT_AUTH_BODY_BUDGET.maxConcurrent, 8, 512);
  const maxLowConcurrent = Math.min(maxConcurrent, read('AUTH_BODY_MAX_LOW',
    Math.min(DEFAULT_AUTH_BODY_BUDGET.maxLowConcurrent, maxConcurrent), 0, maxConcurrent));
  const maxPerSource = read('AUTH_BODY_MAX_PER_SOURCE',
    DEFAULT_AUTH_BODY_BUDGET.maxPerSource, 1, 64);
  return { maxConcurrent, maxLowConcurrent, maxPerSource };
}

/**
 * Skapar en budget. `acquire(source, priority)` returnerar en idempotent
 * release-funktion. Prioritet är 'low' för registrering/reset och 'high' för
 * login; okända värden behandlas som 'high'. Inget kontovärde används här, så
 * svaret kan aldrig avslöja om en e-postadress finns.
 */
/**
 * @param {{ maxConcurrent?: number, maxLowConcurrent?: number, maxPerSource?: number }} [options]
 */
export function createAuthBodyBudget({
  maxConcurrent = DEFAULT_AUTH_BODY_BUDGET.maxConcurrent,
  maxLowConcurrent = DEFAULT_AUTH_BODY_BUDGET.maxLowConcurrent,
  maxPerSource = DEFAULT_AUTH_BODY_BUDGET.maxPerSource,
} = {}) {
  for (const [name, value] of Object.entries({ maxConcurrent, maxLowConcurrent, maxPerSource })) {
    if (!Number.isInteger(value) || value < 0) throw new TypeError(`${name} måste vara ett icke-negativt heltal.`);
  }
  if (maxConcurrent < 1) throw new TypeError('maxConcurrent måste vara minst 1.');
  if (maxLowConcurrent > maxConcurrent) throw new TypeError('maxLowConcurrent får inte överstiga maxConcurrent.');
  if (maxPerSource < 1) throw new TypeError('maxPerSource måste vara minst 1.');

  let inFlight = 0;
  let lowInFlight = 0;
  const bySource = new Map();

  function acquire(source, priority = 'high') {
    const low = priority === 'low';
    const key = String(source || 'unknown');
    const sourceCount = bySource.get(key) ?? 0;
    if (inFlight >= maxConcurrent
      || (low && lowInFlight >= maxLowConcurrent)
      || sourceCount >= maxPerSource) {
      throw new AuthBodyBudgetBusyError();
    }
    inFlight += 1;
    if (low) lowInFlight += 1;
    bySource.set(key, sourceCount + 1);

    let released = false;
    return () => {
      if (released) return;
      released = true;
      inFlight -= 1;
      if (low) lowInFlight -= 1;
      const remaining = (bySource.get(key) ?? 1) - 1;
      if (remaining > 0) bySource.set(key, remaining);
      else bySource.delete(key);
    };
  }

  return {
    acquire,
    stats: () => ({
      inFlight,
      lowInFlight,
      sources: bySource.size,
      maxConcurrent,
      maxLowConcurrent,
      maxPerSource,
    }),
  };
}

/** Processens gemensamma budget. */
export const authBodyBudget = createAuthBodyBudget(authBodyBudgetFromEnv());
