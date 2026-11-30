// Minnesbaserad begränsning av känsliga förfrågningar (inloggning, registrering,
// lösenordsåterställning). Räknarna lever per serverprocess och nollställs vid
// omstart – det räcker för att stoppa lösenordsgissning och skräpregistreringar
// utan att kräva en extern tjänst. Ska begränsningen stängas av i utveckling
// sätts RATE_LIMIT_DISABLED=1; i produktion ignoreras den flaggan.
const buckets = new Map();
const MAX_KEYS = 5000;

export const rateLimitsDisabled = () =>
  process.env.RATE_LIMIT_DISABLED === '1' && process.env.NODE_ENV !== 'production';

function prune(now) {
  if (buckets.size < MAX_KEYS) return;
  for (const [key, entry] of buckets) {
    if (entry.resetAt <= now) buckets.delete(key);
  }
  // Om minnet ändå är fullt tas de äldsta nycklarna bort först.
  let remaining = buckets.size - MAX_KEYS + Math.ceil(MAX_KEYS / 10);
  for (const key of buckets.keys()) {
    if (remaining <= 0) break;
    buckets.delete(key);
    remaining--;
  }
}

function entryFor(key, limit, windowMs) {
  const now = Date.now();
  let entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + windowMs, limit };
    buckets.set(key, entry);
  }
  entry.limit = limit;
  return { entry, now };
}

const retryAfterOf = (entry, now) => Math.max(1, Math.ceil((entry.resetAt - now) / 1000));

/**
 * Räknar ett försök. Tillåter `limit` försök per fönster; nästa blockeras.
 */
export function attempt(key, { limit, windowMs }) {
  if (rateLimitsDisabled()) return { blocked: false, remaining: limit, retryAfter: 0 };
  prune(Date.now());
  const { entry, now } = entryFor(key, limit, windowMs);
  entry.count += 1;
  return {
    blocked: entry.count > limit,
    remaining: Math.max(0, limit - entry.count),
    retryAfter: retryAfterOf(entry, now),
  };
}

/** Räknar ett misslyckat försök. `limit` misslyckanden blockerar nästa försök. */
export function recordFailure(key, { limit, windowMs }) {
  if (rateLimitsDisabled()) return { blocked: false, remaining: limit, retryAfter: 0 };
  prune(Date.now());
  const { entry, now } = entryFor(key, limit, windowMs);
  entry.count += 1;
  return {
    blocked: entry.count >= limit,
    remaining: Math.max(0, limit - entry.count),
    retryAfter: retryAfterOf(entry, now),
  };
}

/** Läser status utan att räkna upp. */
export function checkLimit(key) {
  if (rateLimitsDisabled()) return { blocked: false, remaining: Infinity, retryAfter: 0 };
  const entry = buckets.get(key);
  if (!entry) return { blocked: false, remaining: Infinity, retryAfter: 0 };
  const now = Date.now();
  if (entry.resetAt <= now) {
    buckets.delete(key);
    return { blocked: false, remaining: Infinity, retryAfter: 0 };
  }
  return {
    blocked: entry.count >= entry.limit,
    remaining: Math.max(0, entry.limit - entry.count),
    retryAfter: retryAfterOf(entry, now),
  };
}

/** Nollställer räknaren, t.ex. efter en lyckad inloggning. */
export function resetLimit(key) {
  buckets.delete(key);
}

/** Klientens IP. X-Forwarded-For används bara när TRUST_PROXY=1. */
export function clientIp(req) {
  if (process.env.TRUST_PROXY === '1') {
    const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (forwarded) return forwarded;
    const cloudflare = String(req.headers['cf-connecting-ip'] || '').trim();
    if (cloudflare) return cloudflare;
  }
  return req.socket?.remoteAddress || 'unknown';
}
