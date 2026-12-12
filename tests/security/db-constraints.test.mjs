#!/usr/bin/env node
// H3.6.98: datamodellens nycklar och CHECK-krav.
//
// Testet kör mot en ny, isolerad databas och kontrollerar:
//   * att foreign_keys är på och att varje foreign key pekar på en tabell som
//     finns (inga döda referenser),
//   * att kontoradering kaskadraderar sessionsdata men bevarar bokföring
//     (payment_orders/payment_disputes anonymiseras med SET NULL),
//   * att premiumkoder bara tappar kopplingen till kontot (koden förblir
//     förbrukad),
//   * att CHECK avvisar en okänd token-typ och en trasig kodhash,
//   * att integrity_check och foreign_key_check är rena.
//
// Ingen produktionsdata används.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-db-constraints-'));
const nowIso = () => new Date().toISOString();
let db = null;

const insertUser = (email) => {
  const id = crypto.randomUUID();
  db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at)
    VALUES (?, ?, 'scrypt$test', 'Test', 'student', ?)`).run(id, email, nowIso());
  return id;
};

try {
  process.env.NODE_ENV = 'test';
  process.env.DATA_DIR = path.join(ROOT, 'data');
  process.env.APP_ORIGIN = 'http://localhost:3000';
  ({ db } = await import('../../server/db.mjs'));

  check('foreign_keys är på', db.prepare('PRAGMA foreign_keys').get()?.foreign_keys === 1);

  // ------------------------------------------------ foreign key-täckning
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
    .all().map((row) => row.name);
  const known = new Set(tables);
  const deadReferences = [];
  let foreignKeyCount = 0;
  const summaryRows = [];
  for (const table of tables) {
    const keys = db.prepare(`PRAGMA foreign_key_list("${table}")`).all();
    foreignKeyCount += keys.length;
    if (keys.length) {
      summaryRows.push(`${table}: ${keys.map((key) => `${key.from}->${key.table}.${key.to} ${key.on_delete}`).join(', ')}`);
    }
    for (const key of keys) {
      if (!known.has(key.table)) deadReferences.push(`${table}.${key.from}->${key.table}`);
    }
  }
  console.log(`     ${tables.length} tabeller, ${foreignKeyCount} foreign keys`);
  for (const line of summaryRows) console.log(`     ${line}`);
  check('inga foreign keys pekar på en tabell som saknas', deadReferences.length === 0,
    deadReferences.join(', '));

  for (const [table, from, target, onDelete] of [
    ['sessions', 'user_id', 'users', 'CASCADE'],
    ['profiles', 'user_id', 'users', 'CASCADE'],
    ['uploads', 'user_id', 'users', 'CASCADE'],
    ['quiz_attempts', 'user_id', 'users', 'CASCADE'],
    ['payment_orders', 'user_id', 'users', 'SET NULL'],
    ['payment_disputes', 'user_id', 'users', 'SET NULL'],
    ['premium_codes', 'used_by', 'users', 'SET NULL'],
  ]) {
    const key = db.prepare(`PRAGMA foreign_key_list("${table}")`).all()
      .find((row) => row.from === from && row.table === target);
    check(`${table}.${from} har ON DELETE ${onDelete}`,
      Boolean(key) && String(key.on_delete).toUpperCase() === onDelete, JSON.stringify(key));
  }

  // ------------------------------------------------ kaskad vid kontoradering
  const userId = insertUser('cascade@example.test');
  db.prepare('INSERT INTO profiles (user_id, updated_at) VALUES (?, ?)').run(userId, nowIso());
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(crypto.randomBytes(32).toString('hex'), userId, nowIso(), nowIso());
  db.prepare(`INSERT INTO uploads (id, user_id, name, mime, size, created_at)
    VALUES (?, ?, 'a.txt', 'text/plain', 1, ?)`).run(crypto.randomUUID(), userId, nowIso());
  db.prepare(`INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, total, created_at)
    VALUES (?, ?, 'a', 's', '[]', 0, ?)`).run(crypto.randomUUID(), userId, nowIso());

  const orderId = crypto.randomUUID();
  db.prepare(`INSERT INTO payment_orders (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at)
    VALUES (?, ?, '1m', 1, 4900, 'invoice', ?, 'paid', ?)`).run(orderId, userId, `REF-${orderId}`, nowIso());
  db.prepare(`INSERT INTO payment_disputes (dispute_id, user_id, status, created_at, updated_at)
    VALUES (?, ?, 'needs_response', ?, ?)`).run(`dp_${orderId}`, userId, nowIso(), nowIso());
  const codeHash = crypto.createHash('sha256').update('SRP-CONSTRAINT-TEST').digest('hex');
  db.prepare('INSERT INTO premium_codes (code_hash, plan_id, created_at, used_by, used_at) VALUES (?, ?, ?, ?, ?)')
    .run(codeHash, '1m', nowIso(), userId, nowIso());

  db.prepare('DELETE FROM users WHERE id = ?').run(userId);

  check('profiler, sessioner, uppladdningar och quizförsök kaskadraderas',
    ['profiles', 'sessions', 'uploads', 'quiz_attempts']
      .every((table) => db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE user_id = ?`).get(userId).n === 0));
  const order = db.prepare('SELECT user_id, status FROM payment_orders WHERE id = ?').get(orderId);
  check('en betald order bevaras anonymt', order?.user_id === null && order?.status === 'paid', JSON.stringify(order));
  const dispute = db.prepare('SELECT user_id FROM payment_disputes WHERE dispute_id = ?').get(`dp_${orderId}`);
  check('en tvist bevaras anonymt', dispute?.user_id === null, JSON.stringify(dispute));
  const premium = db.prepare('SELECT used_by, used_at FROM premium_codes WHERE code_hash = ?').get(codeHash);
  check('en förbrukad premiumkod förblir förbrukad när kontot raderas',
    premium?.used_by === null && Boolean(premium?.used_at), JSON.stringify(premium));

  // ------------------------------------------------------------- CHECK-krav
  let purposeRejected = false;
  try {
    db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
      VALUES (?, ?, 'bogus', ?, ?, ?)`).run(crypto.randomUUID(), insertUser('token@example.test'),
      crypto.randomBytes(32).toString('hex'), nowIso(), nowIso());
  } catch (error) {
    purposeRejected = /CONSTRAINT/i.test(String(error?.message ?? error));
  }
  check('auth_tokens avvisar en okänd purpose', purposeRejected);

  let badHashRejected = false;
  try {
    db.prepare('INSERT INTO premium_codes (code_hash, plan_id, created_at) VALUES (?, ?, ?)')
      .run('x'.repeat(64), '1m', nowIso());
  } catch (error) {
    badHashRejected = /CONSTRAINT/i.test(String(error?.message ?? error));
  }
  check('premium_codes avvisar en hash med fel tecken', badHashRejected);

  let badPlanRejected = false;
  try {
    db.prepare('INSERT INTO premium_codes (code_hash, plan_id, created_at) VALUES (?, ?, ?)')
      .run('a'.repeat(64), '9m', nowIso());
  } catch (error) {
    badPlanRejected = /CONSTRAINT/i.test(String(error?.message ?? error));
  }
  // Plan-id:t är inte ett CHECK-krav (äldre planer ska kunna finnas kvar), så
  // en okänd plan ska INTE avvisas av databasen. Raden städas direkt.
  check('en okänd plan avvisas inte av databasen (bakåtkompatibilitet)', badPlanRejected === false);
  db.prepare('DELETE FROM premium_codes WHERE code_hash = ?').run('a'.repeat(64));

  check('integrity_check är OK', db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok');
  check('foreign_key_check är tom', db.prepare('PRAGMA foreign_key_check').all().length === 0);
} finally {
  try { db?.close(); } catch { /* redan stängd */ }
  fs.rmSync(ROOT, { recursive: true, force: true });
}

process.exit(summary());
