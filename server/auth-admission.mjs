// Intagskontroll för autentiseringsförfrågningar som kan starta en dyr scrypt-
// beräkning. Den kompletterar scrypt-kön: kön skyddar minnet och event-loopen,
// medan den här kontrollen hindrar en enda källa från att ta alla köplatser.
//
// Principer:
//  - Ingen väntelista. En förfrågan som inte får plats avvisas direkt med
//    SCRYPT_BUSY (HTTP 503), så antalet Promise och minnesposter är bundet.
//  - Högst 18 samtidiga autentiseringsarbeten, samma tak som kön kan hantera
//    (2 aktiva + 16 väntande). Det höjer inte scrypt-köns gränser.
//  - Högst 12 av dem får vara signup/reset (låg prioritet). Därmed finns alltid
//    minst 6 platser kvar för login och andra verifieringar, även under en
//    signup- eller reset-burst.
//  - Högst 4 samtidiga arbeten per källa. En källa kan alltså inte fylla kön;
//    två normala användare bakom samma NAT kan logga in samtidigt.
//  - Högst 4 samtidiga arbeten per konto. Kontot identifieras med en HMAC av
//    den normaliserade e-postadressen (eller det autentiserade användar-id:t)
//    och lagras bara medan arbetet pågår. Kända och okända adresser följer
//    samma regel, så svaret avslöjar inte om kontot finns.
//  - Källan är den redan validerade klientadressen från clientIp().
//    X-Forwarded-For läses bara när proxykedjan är betrodd.
//
// Kartan innehåller bara pågående arbeten (högst 18 poster) och en källa tas
// bort när dess räknare når noll. Det finns ingen timer och ingen väntekö som
// kan läcka.
export const DEFAULT_AUTH_ADMISSION = Object.freeze({
  maxInFlight: 18,
  maxLowInFlight: 12,
  maxPerSource: 4,
  // H3.6.70: ett enda konto får inte ta hela den globala kapaciteten. Värdet
  // är avsiktligt lika högt som per-källa så att fyra flikar/enheter fungerar.
  maxPerAccount: 4,
});

/** Kastas när intagskontrollen är full. HTTP-lagret svarar 503. */
export class AuthAdmissionBusyError extends Error {
  constructor() {
    super('För många samtidiga autentiseringsförfrågningar.');
    this.name = 'AuthAdmissionBusyError';
    this.code = 'SCRYPT_BUSY';
    this.retryAfter = 2;
  }
}

/**
 * Skapar en intagskontroll. `acquire(source, priority, accountKey)` returnerar
 * en idempotent release-funktion. Prioritet är 'low' för signup/reset och
 * 'high' för login och andra verifieringar; okända värden behandlas som 'high'.
 * accountKey får vara null och lagras aldrig utanför den här modulen.
 */
export function createAuthAdmission({
  maxInFlight = DEFAULT_AUTH_ADMISSION.maxInFlight,
  maxLowInFlight = DEFAULT_AUTH_ADMISSION.maxLowInFlight,
  maxPerSource = DEFAULT_AUTH_ADMISSION.maxPerSource,
  maxPerAccount = DEFAULT_AUTH_ADMISSION.maxPerAccount,
} = {}) {
  for (const [name, value] of Object.entries({ maxInFlight, maxLowInFlight, maxPerSource, maxPerAccount })) {
    if (!Number.isInteger(value) || value < 1) throw new TypeError(`${name} måste vara ett positivt heltal.`);
  }
  if (maxLowInFlight > maxInFlight) throw new TypeError('maxLowInFlight får inte överstiga maxInFlight.');

  let inFlight = 0;
  let lowInFlight = 0;
  const bySource = new Map();
  const byAccount = new Map();

  /**
   * @param {string} source @param {string} [priority]
   * @param {string|null} [accountKey]
   */
  function acquire(source, priority = 'high', accountKey = null) {
    const low = priority === 'low';
    const key = String(source || 'unknown');
    const account = accountKey ? String(accountKey) : null;
    const sourceCount = bySource.get(key) ?? 0;
    const accountCount = account ? (byAccount.get(account) ?? 0) : 0;
    if (inFlight >= maxInFlight
      || (low && lowInFlight >= maxLowInFlight)
      || sourceCount >= maxPerSource
      || (account && accountCount >= maxPerAccount)) {
      throw new AuthAdmissionBusyError();
    }
    inFlight += 1;
    if (low) lowInFlight += 1;
    bySource.set(key, sourceCount + 1);
    if (account) byAccount.set(account, accountCount + 1);

    let released = false;
    return () => {
      if (released) return;
      released = true;
      inFlight -= 1;
      if (low) lowInFlight -= 1;
      const sourceRemaining = (bySource.get(key) ?? 1) - 1;
      if (sourceRemaining > 0) bySource.set(key, sourceRemaining);
      else bySource.delete(key);
      if (account) {
        const accountRemaining = (byAccount.get(account) ?? 1) - 1;
        if (accountRemaining > 0) byAccount.set(account, accountRemaining);
        else byAccount.delete(account);
      }
    };
  }

  return {
    acquire,
    stats: () => ({
      inFlight,
      lowInFlight,
      sources: bySource.size,
      accounts: byAccount.size,
      maxInFlight,
      maxLowInFlight,
      maxPerSource,
      maxPerAccount,
    }),
  };
}

/** Processens gemensamma intagskontroll. */
export const authAdmission = createAuthAdmission();
