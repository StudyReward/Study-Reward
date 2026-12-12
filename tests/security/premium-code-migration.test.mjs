#!/usr/bin/env node
// H3.6.98: premiumkoder lagras bara som SHA-256.
//
// Testet skapar en databas, gör om premium_codes till den gamla formen med
// klartextkolumn, och prövar:
//   * att en ny kod bara skrivs som hash (klartexten finns inte i tabellen),
//   * att en äldre klartextrad kan lösas in och får sin hash,
//   * att migreringen backfillar, behåller användningsstatus och tar bort
//     klartextkolumnen,
//   * att migreringen är idempotent och avbryter vid en avvikande hash,
//   * att CHECK hindrar en trasig hash,
//   * att klartexten inte går att hitta i databasfilen efter migreringen.
//
// Allt körs i en tillfällig katalog. Ingen produktionsdata används.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-premium-migration-'));
const nowIso = () => new Date().toISOString();
let db = null;

const hashOf = (code) => crypto.createHash('sha256').update(code.trim().toUpperCase()).digest('hex');

const LEGACY_ROWS = [
  { code: 'SRP-AAAA-1111-2222-3333-4444', hash: null, used: false },
  { code: 'SRP-BBBB-5555-6666-7777-8888', hash: null, used: false },
  { code: 'SRP-CCCC-9999-0000-1111-2222', hash: null, used: true },
];

try {
  process.env.NODE_ENV = 'test';
  process.env.DATA_DIR = path.join(ROOT, 'data');
  process.env.APP_ORIGIN = 'http://localhost:3000';

  // db.mjs skapar först den nya tabellen. Vi gör om den till den gamla formen
  // innan plans.mjs laddas, så att övergångsläget prövas på riktigt.
  ({ db } = await import('../../server/db.mjs'));
  db.exec('DROP TABLE premium_codes');
  db.exec(`CREATE TABLE premium_codes (
    code TEXT PRIMARY KEY,
    plan_id TEXT NOT NULL,
    note TEXT,
    created_at TEXT NOT NULL,
    used_by TEXT REFERENCES users(id) ON DELETE SET NULL,
    used_at TEXT,
    subscription_id TEXT,
    code_hash TEXT
  )`);
  const insertLegacy = db.prepare('INSERT INTO premium_codes (code, plan_id, note, created_at, used_at) VALUES (?, ?, NULL, ?, ?)');
  for (const row of LEGACY_ROWS) insertLegacy.run(row.code, '1m', nowIso(), row.used ? nowIso() : null);

  const plans = await import('../../server/plans.mjs');
  const { planPremiumCodeMigration, migratePremiumCodesToHashOnly } = await import('../../server/premium-code-migration.mjs');
  const { premiumCodeSchema } = plans;

  const schema = premiumCodeSchema();
  check('övergångsläget känner igen klartextkolumnen',
    schema.hasPlaintext === true && schema.hashOnly === false, JSON.stringify(schema));

  // ---------------------------------------------------- ny kod skrivs som hash
  const freshCode = plans.createPremiumCode('1m');
  const freshHash = plans.premiumCodeHash(freshCode);
  const stored = db.prepare('SELECT code, code_hash FROM premium_codes WHERE code_hash = ?').get(freshHash);
  check('en ny kod kan slås upp på sin hash', stored?.code_hash === freshHash);
  check('klartexten skrivs inte i kolumnen code', stored?.code?.startsWith('hash:') === true
    && stored.code !== freshCode && !stored.code.includes(freshCode));
  check('platshållaren avslöjar inte koden', stored.code === `hash:${freshHash}`);

  const buyer = crypto.randomUUID();
  db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at)
    VALUES (?, ?, 'scrypt$test', 'Kodköpare', 'student', ?)`).run(buyer, `${buyer}@example.test`, nowIso());
  const freshRedeem = plans.redeemPremiumCode(buyer, freshCode);
  check('en ny kod kan lösas in', freshRedeem.ok === true, JSON.stringify(freshRedeem));
  const freshUsed = db.prepare('SELECT used_at, subscription_id FROM premium_codes WHERE code_hash = ?').get(freshHash);
  check('den nya koden markerades som använd', Boolean(freshUsed?.used_at) && Boolean(freshUsed?.subscription_id));
  const usedRef = db.prepare('SELECT reference FROM subscriptions WHERE id = ?').get(freshUsed.subscription_id)?.reference;
  check('prenumerationens referens innehåller hashen, inte klartexten',
    usedRef === `code:${freshHash}`, String(usedRef));

  // ------------------------------- äldre klartextrad uppgraderas vid inlösen
  const legacyRedeem = plans.redeemPremiumCode(buyer, LEGACY_ROWS[0].code.toLowerCase());
  check('en äldre klartextrad kan lösas in', legacyRedeem.ok === true, JSON.stringify(legacyRedeem));
  const upgraded = db.prepare('SELECT code_hash, used_at FROM premium_codes WHERE code = ?').get(LEGACY_ROWS[0].code);
  check('den äldre raden fick sin hash vid inlösen',
    upgraded?.code_hash === hashOf(LEGACY_ROWS[0].code) && Boolean(upgraded?.used_at));

  // --------------------------------------------------------- migreringen
  const dry = planPremiumCodeMigration(db);
  check('torrkörningen ser klartextkolumnen och kan köras',
    dry.state === 'plaintext-present' && dry.canApply === true && dry.rows === LEGACY_ROWS.length + 1,
    JSON.stringify(dry));

  const result = migratePremiumCodesToHashOnly({ database: db, apply: true });
  check('migreringen tog bort klartextkolumnen', result.applied === true
    && result.plaintextColumn === false && result.state === 'hash-only', JSON.stringify(result));
  check('integriteten är OK efter migreringen', result.integrity === 'ok');
  check('migreringen behöll alla rader', result.rows === LEGACY_ROWS.length + 1);

  // En riktig drift startar om processen efter migreringen. Här nollställs
  // schemacachen i stället, så att inlösen prövas mot den nya formen.
  plans.resetPremiumCodeSchemaCache();

  const columns = db.prepare('PRAGMA table_info(premium_codes)').all().map((column) => column.name);
  check('den migrerade tabellen har ingen klartextkolumn', !columns.includes('code'), columns.join(','));
  check('foreign_key_check är tom efter migreringen',
    db.prepare('PRAGMA foreign_key_check').all().length === 0);

  const migratedUsed = db.prepare('SELECT used_at FROM premium_codes WHERE code_hash = ?').get(hashOf(LEGACY_ROWS[2].code));
  check('en redan använd kod förblir använd efter migreringen', Boolean(migratedUsed?.used_at));
  const reused = plans.redeemPremiumCode(buyer, LEGACY_ROWS[2].code);
  check('en använd kod kan inte lösas in efter migreringen',
    reused.ok === false && reused.reason === 'USED', JSON.stringify(reused));
  const unknown = plans.redeemPremiumCode(buyer, 'SRP-0000-0000-0000-0000-0000');
  check('en okänd kod ger NOT_FOUND', unknown.ok === false && unknown.reason === 'NOT_FOUND');

  const again = migratePremiumCodesToHashOnly({ database: db, apply: true });
  check('migreringen är idempotent', again.applied === false && again.state === 'hash-only', JSON.stringify(again));

  let badHashRejected = false;
  try {
    db.prepare('INSERT INTO premium_codes (code_hash, plan_id, created_at) VALUES (?, ?, ?)')
      .run('inte-en-hash', '1m', nowIso());
  } catch (error) {
    badHashRejected = /CONSTRAINT/i.test(String(error?.message ?? error));
  }
  check('CHECK avvisar en hash som inte är 64 hextecken', badHashRejected);

  // Klartexten får inte ligga kvar i filen, inte ens i lediga sidor.
  db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
  const raw = fs.readFileSync(path.join(ROOT, 'data', 'studyreward.db'));
  const missing = LEGACY_ROWS.filter((row) => !raw.includes(Buffer.from(row.code, 'utf8')));
  check('ingen gammal klartextkod finns kvar i databasfilen',
    missing.length === LEGACY_ROWS.length,
    `${missing.length}/${LEGACY_ROWS.length} koder borta`);

  // ------------------------------------------------- avvikande hash avbryter
  const conflictFile = path.join(ROOT, 'conflict.db');
  const conflictDb = new DatabaseSync(conflictFile);
  try {
    conflictDb.exec(`CREATE TABLE premium_codes (
      code TEXT PRIMARY KEY, plan_id TEXT NOT NULL, note TEXT, created_at TEXT NOT NULL,
      used_by TEXT, used_at TEXT, subscription_id TEXT, code_hash TEXT
    )`);
    conflictDb.prepare('INSERT INTO premium_codes (code, plan_id, created_at, code_hash) VALUES (?, ?, ?, ?)')
      .run('SRP-DDDD-1111-2222-3333-4444', '1m', nowIso(), 'f'.repeat(64));
    const conflictPlan = planPremiumCodeMigration(conflictDb);
    check('en avvikande hash upptäcks i torrkörningen',
      conflictPlan.state === 'plaintext-present' && conflictPlan.conflicts === 1 && conflictPlan.canApply === false,
      JSON.stringify(conflictPlan));
    let threw = null;
    try {
      migratePremiumCodesToHashOnly({ database: conflictDb, apply: true });
    } catch (error) {
      threw = error;
    }
    check('migreringen avbryter vid en avvikande hash',
      threw?.code === 'PREMIUM_CODE_MIGRATION_CONFLICT' && !String(threw.message).includes('SRP-DDDD'),
      String(threw?.message));
    check('den avbrutna migreringen lämnade tabellen orörd',
      conflictDb.prepare('PRAGMA table_info(premium_codes)').all().some((column) => column.name === 'code'));
  } finally {
    conflictDb.close();
  }
} finally {
  try { db?.close(); } catch { /* redan stängd */ }
  fs.rmSync(ROOT, { recursive: true, force: true });
}

process.exit(summary());
