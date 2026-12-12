// H3.6.98 – missbruksgräns för inlösen av premiumkoder.
//
// Koden har 80 bitars entropi (10 slumpbytes). En online-gissning är därför
// praktiskt omöjlig även utan gräns: 10^9 försök per dag i 100 år ger
// 3,65e13 / 2^80 ≈ 3e-11 sannolikhet för en träff. Gränsen finns därför för
// att skydda serverns resurser och för att upptäcka en läckt kod som någon
// försöker använda, inte för att koden ska vara gissbar.
//
// Sedan tidigare finns ett tak per konto: 10 försök per 15 minuter. Den här
// modulen lägger ett tak per klientadress ovanpå. Den är additiv: kontotaket
// prövas först och är oförändrat.
//
//  - Adressen är den redan validerade klientadressen från clientIp(req).
//    Modulen läser aldrig X-Forwarded-For själv.
//  - IPv4 nycklas som den är. IPv6 nycklas per /64, så en angripare som äger
//    ett /64 inte kan byta adress för varje försök. IPv4-mappad IPv6
//    (::ffff:203.0.113.7) hamnar i samma v4-kvot som ren IPv4.
//  - 120 försök per 15 minuter räcker för en skolklass bakom samma NAT där
//    alla löser in sin kod under samma lektion, med god marginal (8/min).
//    Dagsgränsen 480 ligger under AI-adresskvoten och kan inte stänga av
//    inlösen för en hel skola av misstag. Båda fönstren måste vara tillåtna.
//  - Räknarna ligger i rate-limit-lagret, som delas av alla processer med
//    samma databas. Ett fel i lagret får inte stänga av inlösen: kontotaket
//    och kodens entropi finns kvar.
import { aiIpBucket } from './ai-ip-quota.mjs';

export const PREMIUM_REDEEM_USER_LIMIT = Object.freeze({
  limit: 10,
  windowMs: 15 * 60_000,
});

export const DEFAULT_PREMIUM_REDEEM_IP_LIMIT = Object.freeze({
  perWindow: 120,
  windowMs: 15 * 60_000,
  perDay: 480,
  dayWindowMs: 86_400_000,
});

/** Stabil kvotnyckel för en klientadress (v4 som den är, v6 per /64). */
export const premiumRedeemBucket = (ip) => aiIpBucket(ip);

/**
 * Prövar adresskvoten. `store` är rate-limit-lagrets `attempt`; den skickas in
 * så att en enhetstest aldrig öppnar appens databas.
 * Returnerar `{ allowed, retryAfter, scope, bucket, degraded }`.
 */
/**
 * @param {string} ip
 * @param {{ store: (key: string, options: { limit: number, windowMs: number }) =>
 *   { blocked: boolean, retryAfter: number }, limits?: typeof DEFAULT_PREMIUM_REDEEM_IP_LIMIT }} options
 * @returns {{ allowed: boolean, retryAfter: number, scope: 'window'|'day'|null, bucket: string, degraded?: boolean }}
 */
export function checkPremiumRedeemQuota(ip, {
  store,
  limits = DEFAULT_PREMIUM_REDEEM_IP_LIMIT,
}) {
  if (typeof store !== 'function') throw new TypeError('store måste vara rate-limit-lagrets attempt.');
  const bucket = premiumRedeemBucket(ip);
  try {
    const burst = store(`redeem:ip:${bucket}:window`, {
      limit: limits.perWindow,
      windowMs: limits.windowMs,
    });
    if (burst.blocked) {
      return { allowed: false, retryAfter: burst.retryAfter, scope: 'window', bucket };
    }
    const day = store(`redeem:ip:${bucket}:day`, {
      limit: limits.perDay,
      windowMs: limits.dayWindowMs,
    });
    if (day.blocked) {
      return { allowed: false, retryAfter: day.retryAfter, scope: 'day', bucket };
    }
    return { allowed: true, retryAfter: 0, scope: null, bucket };
  } catch {
    // Räknarlagret är otillgängligt. Kontotaket gäller fortfarande, och koden
    // är inte gissbar; inlösen stängs inte av.
    return { allowed: true, retryAfter: 0, scope: null, bucket, degraded: true };
  }
}
