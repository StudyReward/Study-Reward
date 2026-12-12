// H3.6.97 – extra AI-kvot per klientadress.
//
// Den befintliga kvoten i index.mjs räknar per konto (dag och minut). Ett konto
// kan bara skapas med en verifierad e-postadress, men en angripare kan ändå
// skapa flera konton från samma adress och på så sätt multiplicera antalet
// AI-anrop. Den här modulen lägger därför ett tak per klientadress ovanpå
// kontokvoten. Den är additiv: kontokvoten är oförändrad och prövas först.
//
// Principer:
//  - Adressen är den redan validerade klientadressen från `clientIp(req)`.
//    Modulen läser aldrig X-Forwarded-For eller CF-Connecting-IP själv, så
//    TRUST_PROXY och hoppantalet avgörs på ett enda ställe.
//  - IPv4 nycklas som den är. IPv6 nycklas per /64, eftersom en angripare som
//    äger ett /64 annars kan byta adress för varje anrop och aldrig nå taket.
//  - Två fönster: en minut (burst) och ett dygn (total). Båda måste vara
//    tillåtna. Räknarna ligger i rate-limit-lagret, som delas av alla
//    processer som använder samma databas.
//  - Ett fel i räknarlagret får inte stänga av AI-coachen. Kvoten är ett
//    missbruksskydd, inte en säkerhetsgräns: hellre ett anrop för mycket än en
//    trasig funktion för alla. Kontokvoten gäller fortfarande.
import { isIP } from 'node:net';
// H3.7.00: samma normalisering som rate-limit.mjs. Två kopior kunde ge olika
// svar för samma adress (t.ex. hexformen av en IPv4-mappad IPv6-adress).
import { ipv6Prefix64, mappedIpv4Of } from './ip-key.mjs';

// H3.6.97: gränsen per minut är satt för en skola bakom en NAT, inte för en
// enskild elev. Kontokvoten (10/dag gratis, premium 20/min) är oförändrad och
// binder fortfarande varje konto; adresskvoten stoppar bara att många konton
// från samma adress multiplicerar anropen. 12/min blockerade en hel skolklass.
export const DEFAULT_AI_IP_QUOTA = Object.freeze({
  perMinute: 60,
  perDay: 480,
  minuteWindowMs: 60_000,
  dayWindowMs: 86_400_000,
});

/** Kastas när adresskvoten är slut. HTTP-lagret svarar 429. */
export class AiIpQuotaError extends Error {
  /** @param {number} [retryAfter] @param {string|null} [scope] */
  constructor(retryAfter = 60, scope = 'minute') {
    super('För många AI-förfrågningar från den här adressen. Försök igen senare.');
    this.name = 'AiIpQuotaError';
    this.code = 'AI_IP_QUOTA';
    this.status = 429;
    this.retryAfter = retryAfter;
    this.scope = scope;
  }
}

/**
 * Stabil nyckel för en klientadress. IPv4 används som den är (normaliserad av
 * `isIP`), IPv6 per /64. Ett okänt eller tomt värde får en egen nyckel i
 * stället för att kasta: kvoten ska aldrig kunna krascha en förfrågan.
 */
export function aiIpBucket(ip) {
  const value = String(ip ?? '').trim();
  const family = isIP(value);
  if (family === 4) return `v4:${value}`;
  if (family === 6) {
    // En IPv4-adress som kommer in via en dual-stack-socket ser ut som
    // ::ffff:203.0.113.7. Utan mappningen blev ALLA sådana klienter en enda
    // /64-bucket (::ffff:0:0/96), och hela skolan delade en kvot. Mappa dem
    // tillbaka till samma v4-nyckel som en ren IPv4-adress får.
    const mapped = mappedIpv4Of(value);
    if (mapped) return `v4:${mapped}`;
    const prefix = ipv6Prefix64(value);
    if (prefix) return prefix;
  }
  return 'unknown';
}

/**
 * Räknarlagrets `attempt`. Typen beskrivs här så att modulen kan prövas med en
 * enkel testdubbel utan att importera databasen.
 * @typedef {(key: string, options: { limit: number, windowMs: number }) =>
 *   { blocked: boolean, retryAfter: number, remaining?: number }} AttemptStore
 */

/**
 * Prövar adresskvoten. Returnerar `{ allowed, retryAfter, scope }`.
 *
 * `store` är rate-limit-lagrets `attempt`. Den kan skickas in i test så att
 * modulen inte rör en databas; standardvärdet importeras först vid behov, så
 * att en enhetstest inte öppnar appens databas av misstag.
 *
 * @param {string} ip
 * @param {{ store?: AttemptStore|null, limits?: typeof DEFAULT_AI_IP_QUOTA }} [options]
 * @returns {Promise<{ allowed: boolean, retryAfter: number, scope: 'minute'|'day'|null, bucket: string, degraded?: boolean }>}
 */
export async function checkAiIpQuota(ip, {
  store = null,
  limits = DEFAULT_AI_IP_QUOTA,
} = {}) {
  const bucket = aiIpBucket(ip);
  /** @type {AttemptStore|null} */
  let attempt = store;
  if (!attempt) {
    try {
      ({ attempt } = await import('./rate-limit.mjs'));
    } catch {
      return { allowed: true, retryAfter: 0, scope: null, bucket, degraded: true };
    }
  }
  try {
    // Nyckeln får inte innehålla tiden: varje anrop måste träffa samma
    // räknare inom fönstret, annars skulle varje förfrågan få en egen kvot.
    const minute = attempt(`ai:ip:${bucket}:minute`, {
      limit: limits.perMinute,
      windowMs: limits.minuteWindowMs,
    });
    if (minute.blocked) {
      return { allowed: false, retryAfter: minute.retryAfter, scope: 'minute', bucket };
    }
    const day = attempt(`ai:ip:${bucket}:day`, {
      limit: limits.perDay,
      windowMs: limits.dayWindowMs,
    });
    if (day.blocked) {
      return { allowed: false, retryAfter: day.retryAfter, scope: 'day', bucket };
    }
    return { allowed: true, retryAfter: 0, scope: null, bucket };
  } catch {
    // Räknarlagret är otillgängligt. Kontokvoten finns kvar; AI stängs inte av.
    return { allowed: true, retryAfter: 0, scope: null, bucket, degraded: true };
  }
}

/**
 * Bekvämlighetsfunktion för HTTP-lagret: kastar `AiIpQuotaError` när kvoten är
 * slut. Anropas efter den befintliga kontokvoten och före AI-anropet, så att
 * en avvisad förfrågan aldrig startar en modellberäkning.
 */
export async function enforceAiIpQuota(ip, options = {}) {
  const decision = await checkAiIpQuota(ip, options);
  if (!decision.allowed) throw new AiIpQuotaError(decision.retryAfter, decision.scope);
  return decision;
}
