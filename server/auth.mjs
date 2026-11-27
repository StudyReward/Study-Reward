// Konton, lösenord och sessioner. Lösenord hashas med scrypt och sessionscookien
// är httpOnly så att den inte kan läsas av klient-side JavaScript.
import { randomBytes, scryptSync, timingSafeEqual, randomUUID } from 'node:crypto';
import { db, nowIso } from './db.mjs';

const SESSION_DAYS = 30;
export const SESSION_COOKIE = 'sr_session';

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(':');
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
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
  const row = db.prepare('SELECT id, email, display_name, role, created_at FROM users WHERE id = ?').get(id);
  return row ?? null;
}

export function createSession(userId) {
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000).toISOString();
  db.prepare('INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(token, userId, expires, nowIso());
  return { token, expires };
}

export function destroySession(token) {
  if (!token) return;
  db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
}

function sessionFromToken(token) {
  if (!token) return null;
  const session = db.prepare('SELECT * FROM sessions WHERE token = ?').get(token);
  if (!session) return null;
  if (session.expires_at < nowIso()) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return null;
  }
  const user = getUserById(session.user_id);
  return user ? { user, token } : null;
}

export function userFromRequest(req) {
  // Cookie först (vanlig webbläsare), sedan bearer-token. Token behövs när
  // appen visas i en iframe på en annan sajt och cookies blockeras av webbläsaren.
  const cookies = parseCookies(req.headers.cookie || '');
  const fromCookie = sessionFromToken(cookies[SESSION_COOKIE]);
  if (fromCookie) return fromCookie;
  const match = /^Bearer\s+([a-f0-9]{64})$/i.exec(req.headers.authorization || '');
  return match ? sessionFromToken(match[1]) : null;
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

export function sessionCookie(token, { clear = false } = {}) {
  if (clear) return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`;
}

export function deleteAccount(userId) {
  db.prepare('DELETE FROM users WHERE id = ?').run(userId);
}
