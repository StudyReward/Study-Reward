// Budget för samtidiga uppladdningskroppar (H3.6.83, fynd M-03).
//
// /api/uploads tar emot en JSON-kropp på upp till 25 MiB som avkodas från
// base64 innan filen skrivs. En enda förfrågan kan alltså hålla ~25 MiB rå
// kropp + ~33 MiB JSON-sträng + den avkodade bufferten i minnet samtidigt.
// Kvoten (100 filer / 200 MiB) och takten (20 per timme) begränsar hur många
// filer ett konto får spara, men inte hur många kroppar som får läsas
// *samtidigt*: tjugo parallella uppladdningar från ett konto kunde binda
// hundratals megabyte och tränga ut all annan trafik.
//
// Budgeten är medvetet liten och process-lokal:
//  - Högst 3 samtidiga uppladdningskroppar per process. Värsta fallet är
//    därför bundet till ungefär 3 × 70 MiB i stället för obegränsat.
//  - Högst 2 samtidiga kroppar från samma klientadress. En familj bakom samma
//    NAT kan ändå ladda upp två filer parallellt, vilket är mer än webbläsaren
//    gör i praktiken.
//  - Ingen väntelista: en förfrågan som inte får plats avvisas direkt med 503
//    och Retry-After innan kroppen lästs, så antalet buffrar är bundet.
//  - Platsen lämnas alltid tillbaka i finally, även vid 413, 415, trasig JSON
//    och klientavbrott. Kartan innehåller bara pågående läsningar, så det finns
//    ingen timer eller post som kan läcka.
//
// Budgeten är process-lokal. Flera instanser har var sin; taket för hela
// tjänsten är summan. Det dokumenteras i docs/multi-instance-policy.md.
export const DEFAULT_UPLOAD_BODY_BUDGET = Object.freeze({
  maxConcurrent: 3,
  maxPerSource: 2,
});

/** Kastas när budgeten är full. HTTP-lagret svarar 503 med Retry-After. */
export class UploadBodyBudgetBusyError extends Error {
  constructor() {
    super('För många samtidiga uppladdningar läses just nu.');
    this.name = 'UploadBodyBudgetBusyError';
    this.code = 'UPLOAD_BUDGET_BUSY';
    this.retryAfter = 3;
  }
}

/**
 * Läser budgeten från miljön. Ogiltiga värden faller tillbaka på standarden i
 * stället för att ge en halvkonfigurerad server; värdet klampas till ett
 * område där taket fortfarande är meningsfullt.
 */
export function uploadBodyBudgetFromEnv(env = process.env) {
  const read = (name, fallback, min, max) => {
    const raw = String(env[name] ?? '').trim();
    if (!raw) return fallback;
    const value = Number(raw);
    if (!Number.isInteger(value) || value < min || value > max) return fallback;
    return value;
  };
  const maxConcurrent = read('UPLOAD_BODY_MAX_CONCURRENT',
    DEFAULT_UPLOAD_BODY_BUDGET.maxConcurrent, 1, 32);
  const maxPerSource = Math.min(maxConcurrent, read('UPLOAD_BODY_MAX_PER_SOURCE',
    DEFAULT_UPLOAD_BODY_BUDGET.maxPerSource, 1, 16));
  return { maxConcurrent, maxPerSource };
}

/**
 * Skapar en budget. `acquire(source)` returnerar en idempotent release-funktion.
 * Ingen kontouppgift används, så svaret kan aldrig avslöja vem som laddar upp.
 */
/**
 * @param {{ maxConcurrent?: number, maxPerSource?: number }} [options]
 */
export function createUploadBodyBudget({
  maxConcurrent = DEFAULT_UPLOAD_BODY_BUDGET.maxConcurrent,
  maxPerSource = DEFAULT_UPLOAD_BODY_BUDGET.maxPerSource,
} = {}) {
  if (!Number.isInteger(maxConcurrent) || maxConcurrent < 1) {
    throw new TypeError('maxConcurrent måste vara ett heltal och minst 1.');
  }
  if (!Number.isInteger(maxPerSource) || maxPerSource < 1) {
    throw new TypeError('maxPerSource måste vara ett heltal och minst 1.');
  }

  let inFlight = 0;
  const bySource = new Map();

  function acquire(source) {
    const key = String(source || 'unknown');
    const sourceCount = bySource.get(key) ?? 0;
    if (inFlight >= maxConcurrent || sourceCount >= maxPerSource) {
      throw new UploadBodyBudgetBusyError();
    }
    inFlight += 1;
    bySource.set(key, sourceCount + 1);

    let released = false;
    return () => {
      if (released) return;
      released = true;
      inFlight -= 1;
      const remaining = (bySource.get(key) ?? 1) - 1;
      if (remaining > 0) bySource.set(key, remaining);
      else bySource.delete(key);
    };
  }

  return {
    acquire,
    stats: () => ({ inFlight, sources: bySource.size, maxConcurrent, maxPerSource }),
  };
}

/** Processens gemensamma budget. */
export const uploadBodyBudget = createUploadBodyBudget(uploadBodyBudgetFromEnv());
