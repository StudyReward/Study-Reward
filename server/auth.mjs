// Konton, lösenord, sessioner och engångstoken. Lösenord hashas med scrypt och
// sessionscookien är httpOnly så att den inte kan läsas av klient-side JavaScript.
// Sessionstoken lagras endast som SHA-256-hash i databasen, så en läsning av
// databasen avslöjar inga giltiga sessioner.
import { randomBytes, scryptSync, timingSafeEqual, randomUUID, createHash } from 'node:crypto';
import { db, nowIso } from './db.mjs';

const SESSION_DAYS = 30;
export const SESSION_COOKIE = 'sr_session';

// Kostnaden för scrypt skrivs in i hashen (scrypt$N$r$p$salt$hash) så att den
// kan höjas senare utan att gamla lösenord slutar fungera. Äldre hashar i
// formatet salt:hash verifieras fortfarande och uppgraderas vid inloggning.
const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 200;

function scryptKey(password, salt, { N, r, p, keylen }) {
  return scryptSync(String(password), salt, keylen, { N, r, p, maxmem: 64 * 1024 * 1024 }).toString('hex');
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return `scrypt$${SCRYPT.N}$${SCRYPT.r}$${SCRYPT.p}$${salt}$${scryptKey(password, salt, SCRYPT)}`;
}

function sameHash(candidateHex, expectedHex) {
  const candidate = Buffer.from(candidateHex, 'hex');
  const expected = Buffer.from(expectedHex, 'hex');
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

export function verifyPassword(password, stored) {
  const value = String(stored || '');
  if (value.startsWith('scrypt$')) {
    const parts = value.split('$');
    if (parts.length !== 6) return false;
    const [, rawN, rawR, rawP, salt, hash] = parts;
    const N = Number(rawN);
    const r = Number(rawR);
    const p = Number(rawP);
    // Rimlighetskontroll så att en manipulerad hash inte kan tvinga fram en
    // orimligt dyr beräkning.
    if (!Number.isInteger(N) || N < 1024 || N > 1 << 20) return false;
    if (!Number.isInteger(r) || r < 1 || r > 32) return false;
    if (!Number.isInteger(p) || p < 1 || p > 16) return false;
    if (!/^[a-f0-9]{32}$/i.test(salt) || !/^[a-f0-9]{64,200}$/i.test(hash)) return false;
    return sameHash(scryptKey(password, salt, { N, r, p, keylen: hash.length / 2 }), hash);
  }
  const [salt, hash] = value.split(':');
  if (!salt || !hash) return false;
  return sameHash(scryptKey(password, salt, SCRYPT), hash);
}

// Ett hash att jämföra mot när kontot inte finns, så att svarstiden blir
// densamma oavsett om e-postadressen är registrerad eller inte.
const DUMMY_HASH = hashPassword(randomBytes(24).toString('hex'));

export function verifyPasswordOrDummy(password, stored) {
  if (!stored) {
    verifyPassword(password, DUMMY_HASH);
    return false;
  }
  return verifyPassword(password, stored);
}

/** True när hashen använder ett äldre format och bör skrivas om vid inloggning. */
export const passwordNeedsRehash = (stored) => !String(stored || '').startsWith('scrypt$');

/** Returnerar ett felmeddelande om lösenordet inte uppfyller kraven. */
export function passwordProblem(value) {
  if (typeof value !== 'string') return 'Ange ett lösenord.';
  if (value.length < PASSWORD_MIN) return `Lösenordet måste vara minst ${PASSWORD_MIN} tecken.`;
  if (value.length > PASSWORD_MAX) return `Lösenordet får vara högst ${PASSWORD_MAX} tecken.`;
  if (!value.trim()) return 'Lösenordet får inte bara bestå av mellanslag.';
  return null;
}

export function setPassword(userId, password) {
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(password), userId);
}

export function createUser(email, password, displayName) {
  const normalized = String(email).trim().toLowerCase();
  const id = randomUUID();
  db.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, normalized, hashPassword(password), displayName || null, 'student', nowIso());
  db.prepare('INSERT INTO profiles (user_id, track, scope, updated_at) VALUES (?, ?, ?, ?)')
    .run(id, 'grund', '7', nowIso());
  return getUserById(id);
}

export function getUserByEmail(email) {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(String(email).trim().toLowerCase()) ?? null;
}

export function getUserById(id) {
  const row = db.prepare('SELECT id, email, display_name, role, created_at, email_verified_at FROM users WHERE id = ?').get(id);
  return row ?? null;
}

export function isEmailVerified(userId) {
  const row = db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get(userId);
  return Boolean(row?.email_verified_at);
}

export function markEmailVerified(userId) {
  db.prepare('UPDATE users SET email_verified_at = ? WHERE id = ? AND email_verified_at IS NULL').run(nowIso(), userId);
}

// ---------------------------------------------------------------- sessioner

const hashSessionToken = (token) => createHash('sha256').update(String(token)).digest('hex');

/** Hashar en sessionstoken för uppslagning. Exporterad för sessionsfrågor. */
export function sessionTokenHash(token) {
  return hashSessionToken(token);
}

export function createSession(userId) {
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000).toISOString();
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(hashSessionToken(token), userId, expires, nowIso());
  return { token, expires };
}

export function destroySession(token) {
  if (!token) return;
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
}

/** Loggar ut alla enheter, t.ex. efter en lösenordsåterställning. */
export function destroyAllSessions(userId) {
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId);
}

function sessionFromToken(token) {
  if (!/^[a-f0-9]{64}$/i.test(String(token || ''))) return null;
  const hash = hashSessionToken(token);
  const session = db.prepare('SELECT * FROM sessions WHERE token_hash = ?').get(hash);
  if (!session) return null;
  const stored = Buffer.from(String(session.token_hash), 'hex');
  const candidate = Buffer.from(hash, 'hex');
  if (stored.length !== candidate.length || !timingSafeEqual(stored, candidate)) return null;
  if (session.expires_at < nowIso()) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hash);
    return null;
  }
  const user = getUserById(session.user_id);
  return user ? { user, token } : null;
}

export function userFromRequest(req) {
  // Endast HttpOnly-cookien. Huvudsessionens token lämnar aldrig servern och
  // kan därför inte läsas av JavaScript, localStorage eller en iframe.
  const cookies = parseCookies(req.headers.cookie || '');
  return sessionFromToken(cookies[SESSION_COOKIE]);
}

export function parseCookies(header) {
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

/**
 * Bygger sessionscookien. `Secure` sätts när anropet kommer över HTTPS, så att
 * cookien aldrig skickas i klartext. Vid rensning måste attributen matcha den
 * cookie som sattes, annars kan webbläsaren behålla en död cookie.
 */
export function sessionCookie(token, { clear = false, secure = false } = {}) {
  const parts = [
    `${SESSION_COOKIE}=${clear ? '' : token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
  ];
  if (secure) parts.push('Secure');
  parts.push(`Max-Age=${clear ? 0 : SESSION_DAYS * 86400}`);
  return parts.join('; ');
}

/** True när cookien bör sättas med Secure. COOKIE_SECURE=auto|1|0 styr. */
export function requestIsHttps(req) {
  const configured = String(process.env.COOKIE_SECURE || 'auto').trim().toLowerCase();
  if (['1', 'true', 'yes'].includes(configured)) return true;
  if (['0', 'false', 'no'].includes(configured)) return false;
  if (req?.socket?.encrypted) return true;
  // Bakom proxy: lita bara på X-Forwarded-Proto när proxykedjan är betrodd.
  if (process.env.TRUST_PROXY === '1') {
    const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
    if (proto) return proto === 'https';
  }
  return false;
}

/** Tar bort alla sessioner som redan gått ut. */
export function deleteExpiredSessions() {
  return db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(nowIso()).changes;
}

/**
 * Ny token för samma konto. Används när privilegiekontexten ändras (t.ex. byte
 * av barnprofil) så att en gammal token inte kan återanvändas i det nya läget.
 */
export function rotateSession(token, userId, { activeChildId = null } = {}) {
  if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
  const session = createSession(userId);
  if (activeChildId) {
    db.prepare('UPDATE sessions SET active_child_id = ? WHERE token_hash = ?').run(activeChildId, hashSessionToken(session.token));
  }
  return session;
}

export function deleteAccount(userId) {
  db.prepare('DELETE FROM users WHERE id = ?').run(userId);
}

// ---------------------------------------------------------------- engångstoken
// Token skickas i klartext till användaren (via e-post) men lagras endast som
// SHA-256, så en läsning av databasen avslöjar inga giltiga länkar.

const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex');

export function createAuthToken(userId, purpose, minutes) {
  const token = randomBytes(32).toString('hex');
  db.prepare('INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(randomUUID(), userId, purpose, hashToken(token), new Date(Date.now() + minutes * 60_000).toISOString(), nowIso());
  return token;
}

/** Förbrukar en token och returnerar användarens id, eller null. */
export function consumeAuthToken(token, purpose) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return null;
  const row = db.prepare('SELECT * FROM auth_tokens WHERE token_hash = ? AND purpose = ?').get(hashToken(token), purpose);
  if (!row || row.used_at || row.expires_at <= nowIso()) return null;
  db.prepare('UPDATE auth_tokens SET used_at = ? WHERE id = ?').run(nowIso(), row.id);
  return row.user_id;
}

/** Ogiltigförklarar alla oanvända tokens av en viss typ för ett konto. */
export function revokeAuthTokens(userId, purpose) {
  db.prepare('DELETE FROM auth_tokens WHERE user_id = ? AND purpose = ? AND used_at IS NULL').run(userId, purpose);
}
