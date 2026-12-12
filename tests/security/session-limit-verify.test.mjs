#!/usr/bin/env node
// H3.7.03: två av de öppna LOW-fynden från H3.7.02.
//
// 1. Antalet samtidiga sessioner per konto är begränsat. De äldsta tas bort
//    först, den nya finns alltid kvar och andra konton rörs inte.
// 2. En verifieringstoken och markeringen av e-postadressen skrivs i samma
//    transaktion. En förbrukad men misslyckad verifiering kan inte lämna kontot
//    overifierat med en död länk.
//
// Testet använder en isolerad datakatalog och ingen live-data.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-session-limit-'));
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');

const {
  db,
} = await import('../../server/db.mjs');
const {
  MAX_SESSIONS_PER_USER,
  createSession,
  createAuthToken,
  verifyEmailWithToken,
  sessionTokenHash,
} = await import('../../server/auth.mjs');

const ts = new Date().toISOString();
const insertUser = (id) => {
  db.prepare("INSERT INTO users (id, email, password_hash, role, created_at) VALUES (?, ?, 'x', 'parent', ?)")
    .run(id, `${id}@example.test`, ts);
};

try {
  insertUser('user_limit');
  insertUser('user_other');
  const other = createSession('user_other');

  const tokens = [];
  for (let index = 0; index < MAX_SESSIONS_PER_USER + 5; index += 1) {
    tokens.push(createSession('user_limit').token);
  }
  const count = db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get('user_limit').n;
  check('sessionstaket håller antalet på plats', count === MAX_SESSIONS_PER_USER, String(count));
  check('den äldsta sessionen togs bort först',
    db.prepare('SELECT 1 AS found FROM sessions WHERE token_hash = ?').get(sessionTokenHash(tokens[0])) === undefined);
  check('den nyaste sessionen finns kvar',
    db.prepare('SELECT 1 AS found FROM sessions WHERE token_hash = ?').get(sessionTokenHash(tokens.at(-1))) !== undefined);
  check('ett annat konto påverkas inte',
    db.prepare('SELECT 1 AS found FROM sessions WHERE token_hash = ?').get(sessionTokenHash(other.token)) !== undefined);

  // ---------------------------------------------------------- verifiering
  const token = createAuthToken('user_limit', 'verify', 10);
  const verifiedId = verifyEmailWithToken(token);
  check('verifieringen returnerar användaren', verifiedId === 'user_limit', String(verifiedId));
  check('e-postadressen markeras som verifierad',
    Boolean(db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get('user_limit')?.email_verified_at));
  check('token är förbrukad', verifyEmailWithToken(token) === null);
  check('en okänd token avvisas', verifyEmailWithToken('a'.repeat(64)) === null);
  check('ett ogiltigt format avvisas', verifyEmailWithToken('inte-en-token') === null);

  const expired = createAuthToken('user_other', 'verify', -1);
  check('en utgången token avvisas', verifyEmailWithToken(expired) === null);
  check('ett utgånget försök verifierar inte kontot',
    db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get('user_other')?.email_verified_at === null);
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary() === 0 ? 0 : 1);
