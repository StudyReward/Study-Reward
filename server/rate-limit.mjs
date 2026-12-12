// Begränsning av känsliga förfrågningar (inloggning, registrering,
// lösenordsåterställning, uppladdning, betalningsbekräftelse).
//
// Räknarna lagras som standard i SQLite (tabellen rate_limits) i stället för i
// processminnet. Därmed delas gränserna av alla processer som använder samma
// databas, de överlever en omstart och en angripare kan inte skapa tillräckligt
// många nycklar för att knuffa ut sin egen räknare. RATE_LIMIT_STORE=memory
// finns bara för utveckling och test; i produktion vägrar servern starta med
// den inställningen.
//
// Klientens IP får bara läsas från X-Forwarded-For när proxykedjan är
// uttryckligen betrodd (TRUST_PROXY=1) och antalet betrodda hopp anges
// (TRUST_PROXY_HOPS). Värdet tas från höger i kedjan – det är den adress som
// den närmaste betrodda proxyn själv skrev – och måste vara en giltig
// IP-literal. Klientens egna, påhittade värden hamnar därför aldrig i nyckeln.
import { isIP } from 'node:net';
import { db } from './db.mjs';
// H3.7.00: all IPv6-normalisering ligger i en gemensam modul, så rate-limit
// och AI-kvoten aldrig kan svara olika för samma adress.
import { ipv6Prefix64, mappedIpv4Of } from './ip-key.mjs';

const buckets = new Map();
const MAX_KEYS = 5000;
const PRUNE_INTERVAL_MS = 5 * 60_000;
let lastPruneAt = 0;
let storeWarningLogged = false;

export const rateLimitsDisabled = () =>
  process.env.RATE_LIMIT_DISABLED === '1' && process.env.NODE_ENV !== 'production';

/**
 * Vilket lager räknarna används från. `null` betyder ett okänt värde, vilket
 * produktionskontrollen avvisar.
 */
export function rateLimitStoreMode(env = process.env) {
  const configured = String(env.RATE_LIMIT_STORE ?? 'sqlite').trim().toLowerCase();
  if (!configured || configured === 'sqlite') return 'sqlite';
  if (configured === 'memory') return 'memory';
  return null;
}

const activeStore = () => rateLimitStoreMode() ?? 'sqlite';

function warnStore(error) {
  if (storeWarningLogged) return;
  storeWarningLogged = true;
  console.error('Hastighetsbegränsning: databaslagret är otillgängligt, använder minnet i stället:', error?.message || error);
}

// ------------------------------------------------------------------- minne

function pruneMemory(now) {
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

function memoryEntryFor(key, limit, windowMs) {
  const now = Date.now();
  let entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + windowMs, limit };
    buckets.set(key, entry);
  }
  entry.limit = limit;
  return { entry, now };
}

const retryAfterOf = (resetAt, now) => Math.max(1, Math.ceil((resetAt - now) / 1000));

function memoryAttempt(key, limit, windowMs) {
  pruneMemory(Date.now());
  const { entry, now } = memoryEntryFor(key, limit, windowMs);
  entry.count += 1;
  return {
    blocked: entry.count > limit,
    count: entry.count,
    remaining: Math.max(0, limit - entry.count),
    retryAfter: retryAfterOf(entry.resetAt, now),
  };
}

function memoryRecordFailure(key, limit, windowMs) {
  pruneMemory(Date.now());
  const { entry, now } = memoryEntryFor(key, limit, windowMs);
  entry.count += 1;
  return {
    blocked: entry.count >= limit,
    count: entry.count,
    remaining: Math.max(0, limit - entry.count),
    retryAfter: retryAfterOf(entry.resetAt, now),
  };
}

function memoryCheck(key) {
  const entry = buckets.get(key);
  if (!entry) return { blocked: false, count: 0, remaining: Infinity, retryAfter: 0 };
  const now = Date.now();
  if (entry.resetAt <= now) {
    buckets.delete(key);
    return { blocked: false, count: 0, remaining: Infinity, retryAfter: 0 };
  }
  return {
    blocked: entry.count >= entry.limit,
    count: entry.count,
    remaining: Math.max(0, entry.limit - entry.count),
    retryAfter: retryAfterOf(entry.resetAt, now),
  };
}

// ----------------------------------------------------------------- SQLite
// En enda sats räknar upp räknaren atomiskt. Två processer som skriver samma
// nyckel samtidigt serialiseras av SQLite, så gränsen kan inte delas upp på
// flera instanser.

function pruneSqlite(now) {
  if (now - lastPruneAt < PRUNE_INTERVAL_MS) return;
  lastPruneAt = now;
  try {
    db.prepare('DELETE FROM rate_limits WHERE reset_at <= ?').run(now);
  } catch {
    // Städningen är inte säkerhetskritisk; nästa försök tar den igen.
  }
}

function sqliteBump(key, limit, windowMs) {
  const now = Date.now();
  pruneSqlite(now);
  const row = db.prepare(`INSERT INTO rate_limits (key, count, limit_value, reset_at)
    VALUES (?, 1, ?, ?)
    ON CONFLICT(key) DO UPDATE SET
      count = CASE WHEN rate_limits.reset_at <= ? THEN 1 ELSE rate_limits.count + 1 END,
      limit_value = excluded.limit_value,
      reset_at = CASE WHEN rate_limits.reset_at <= ? THEN excluded.reset_at ELSE rate_limits.reset_at END
    RETURNING count, limit_value, reset_at`).get(key, limit, now + windowMs, now, now);
  return {
    count: Number(row?.count) || 1,
    limit: Number(row?.limit_value) || limit,
    resetAt: Number(row?.reset_at) || now + windowMs,
    now,
  };
}

function sqliteCheck(key) {
  const row = db.prepare('SELECT count, limit_value, reset_at FROM rate_limits WHERE key = ?').get(key);
  if (!row) return { blocked: false, count: 0, remaining: Infinity, retryAfter: 0 };
  const now = Date.now();
  const resetAt = Number(row.reset_at) || 0;
  if (resetAt <= now) {
    db.prepare('DELETE FROM rate_limits WHERE key = ? AND reset_at <= ?').run(key, now);
    return { blocked: false, count: 0, remaining: Infinity, retryAfter: 0 };
  }
  const count = Number(row.count) || 0;
  const limit = Number(row.limit_value) || 0;
  return {
    blocked: count >= limit,
    count,
    remaining: Math.max(0, limit - count),
    retryAfter: retryAfterOf(resetAt, now),
  };
}

// -------------------------------------------------------------- publikt API

/**
 * Räknar ett försök. Tillåter `limit` försök per fönster; nästa blockeras.
 */
export function attempt(key, { limit, windowMs }) {
  if (rateLimitsDisabled()) return { blocked: false, count: 0, remaining: limit, retryAfter: 0 };
  if (activeStore() === 'sqlite') {
    try {
      const { count, limit: storedLimit, resetAt, now } = sqliteBump(key, limit, windowMs);
      return {
        blocked: count > storedLimit,
        count,
        remaining: Math.max(0, storedLimit - count),
        retryAfter: retryAfterOf(resetAt, now),
      };
    } catch (error) {
      warnStore(error);
    }
  }
  return memoryAttempt(key, limit, windowMs);
}

/** Räknar ett misslyckat försök. `limit` misslyckanden blockerar nästa försök. */
export function recordFailure(key, { limit, windowMs }) {
  if (rateLimitsDisabled()) return { blocked: false, count: 0, remaining: limit, retryAfter: 0 };
  if (activeStore() === 'sqlite') {
    try {
      const { count, limit: storedLimit, resetAt, now } = sqliteBump(key, limit, windowMs);
      return {
        blocked: count >= storedLimit,
        count,
        remaining: Math.max(0, storedLimit - count),
        retryAfter: retryAfterOf(resetAt, now),
      };
    } catch (error) {
      warnStore(error);
    }
  }
  return memoryRecordFailure(key, limit, windowMs);
}

/** Läser status utan att räkna upp. */
export function checkLimit(key) {
  if (rateLimitsDisabled()) return { blocked: false, count: 0, remaining: Infinity, retryAfter: 0 };
  if (activeStore() === 'sqlite') {
    try {
      return sqliteCheck(key);
    } catch (error) {
      warnStore(error);
    }
  }
  return memoryCheck(key);
}

/** Nollställer räknaren, t.ex. efter en lyckad inloggning. */
export function resetLimit(key) {
  buckets.delete(key);
  if (activeStore() !== 'sqlite') return;
  try {
    db.prepare('DELETE FROM rate_limits WHERE key = ?').run(key);
  } catch (error) {
    warnStore(error);
  }
}

// ------------------------------------------------------------- klientens IP

/**
 * Antal betrodda proxyhopp. 0 när ingen proxy är betrodd.
 *
 * H3.6.13 (N-02): taket är 5 i stället för 10. Varje hopp utöver den faktiska
 * kedjan flyttar läsningen åt vänster i X-Forwarded-For, mot värden som
 * klienten själv kan ha skickat. Ett lågt tak begränsar skadan av en
 * felkonfigurerad topologi; produktionskontrollen avvisar värden över taket i
 * stället för att tyst falla tillbaka på 1.
 */
export const MAX_TRUST_PROXY_HOPS = 5;

export function trustProxyHops(env = process.env) {
  if (String(env.TRUST_PROXY ?? '').trim() !== '1') return 0;
  const raw = String(env.TRUST_PROXY_HOPS ?? '').trim();
  if (!raw) return 1;
  const hops = Number(raw);
  return Number.isInteger(hops) && hops >= 1 && hops <= MAX_TRUST_PROXY_HOPS ? hops : 1;
}

/**
 * Värdet från en vidarebefordrad header, räknat från höger. Den som ligger
 * `hops` steg från slutet är den adress som den närmaste betrodda proxyn själv
 * skrev. Är kedjan kortare än antalet hopp går adressen inte att fastställa och
 * då returneras null (anroparen faller tillbaka på socket-adressen) – aldrig
 * det vänstra värdet, som klienten kontrollerar.
 *
 * H3.6.13: en kedja som är exakt så lång som hoppantalet kan vara korrekt
 * (klienten skickade ingen egen X-Forwarded-For), så längden ensam avgör inte
 * tillförlitligheten. Skyddet mot en för stor hops-konfiguration är i stället
 * det låga taket (MAX_TRUST_PROXY_HOPS) och produktionskontrollen.
 */
function forwardedValue(req, headerName, hops) {
  const header = req?.headers?.[headerName];
  if (!header) return null;
  const values = String(Array.isArray(header) ? header.join(',') : header)
    .split(',').map((value) => value.trim()).filter(Boolean);
  if (!values.length) return null;
  const index = values.length - hops;
  if (index < 0) return null;
  return values[index] || null;
}

/** Normaliserar en IP-literal. Returnerar null för allt som inte är en IP. */
function normalizeIp(value) {
  let candidate = String(value ?? '').trim();
  if (!candidate) return null;
  // [::1]:443 och [::1]
  const bracketed = /^\[([^\]]+)\](?::\d{1,5})?$/.exec(candidate);
  if (bracketed) candidate = bracketed[1];
  // Zon-id (fe80::1%eth0) påverkar inte adressen.
  const zone = candidate.indexOf('%');
  if (zone !== -1) candidate = candidate.slice(0, zone);
  if (isIP(candidate)) return candidate;
  // 1.2.3.4:5678
  const withPort = /^(\d{1,3}(?:\.\d{1,3}){3}):\d{1,5}$/.exec(candidate);
  if (withPort && isIP(withPort[1]) === 4) return withPort[1];
  return null;
}

/**
 * Klientens IP. X-Forwarded-For läses bara när proxykedjan är betrodd, och då
 * från den position som den betrodda proxyn själv har skrivit.
 *
 * CF-Connecting-IP används aldrig som källa: headern kan sättas av vem som
 * helst och socket-adressen kan inte verifieras mot Cloudflares nät utan en
 * aktuell CIDR-lista. Stödet togs bort i H3.6.68; Cloudflare skickar även
 * X-Forwarded-For, som läses från höger enligt TRUST_PROXY_HOPS. Att sätta
 * TRUST_CF_CONNECTING_IP=1 i produktion avvisas därför vid uppstart.
 */
export function clientIp(req) {
  const hops = trustProxyHops();
  if (hops > 0) {
    const forwarded = normalizeIp(forwardedValue(req, 'x-forwarded-for', hops));
    if (forwarded) return forwarded;
  }
  return normalizeIp(req?.socket?.remoteAddress) || 'unknown';
}

/**
 * Stabil nyckel för en klientadress i räknare (H3.6.98).
 *
 * `clientIp()` returnerar adressen som den kom in. För en räknare räcker det
 * inte: en angripare som äger ett IPv6-/64 kan byta adress för varje försök och
 * därmed få en ny kvot varje gång. Samma modell används i ai-ip-quota och
 * premium-code-quota:
 *   - IPv4-mappad IPv6 (::ffff:203.0.113.7) räknas som 203.0.113.7. Utan det
 *     fick alla sådana klienter en egen bucket, skild från ren IPv4.
 *   - IPv6 räknas per /64, den minsta tilldelning en abonnent normalt får.
 *   - IPv4 och okänd adress lämnas oförändrade.
 *
 * Nyckeln används bara för räknare. Loggar och granskningsrader behåller den
 * exakta adressen från clientIp().
 */
export function clientIpKey(value) {
  const ip = String(value ?? '').trim();
  if (!ip) return 'unknown';
  // H3.7.00: mappning och /64-prefix kommer från server/ip-key.mjs, samma
  // funktioner som aiIpBucket använder.
  const mapped = mappedIpv4Of(ip);
  if (mapped) return mapped;
  if (isIP(ip) !== 6) return ip;
  return ipv6Prefix64(ip) ?? ip;
}

/** Protokollet som den betrodda proxyn anger, eller null. */
export function forwardedProto(req) {
  const hops = trustProxyHops();
  if (hops <= 0) return null;
  const proto = String(forwardedValue(req, 'x-forwarded-proto', hops) ?? '').trim().toLowerCase();
  return proto === 'https' || proto === 'http' ? proto : null;
}
