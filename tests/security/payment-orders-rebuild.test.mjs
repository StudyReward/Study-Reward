// H3.6.98: ombyggnaden av payment_orders får inte tappa betalningsläget.
//
// H3.6.97 byggde om en äldre payment_orders till en tabell med främmande nyckel
// mot users. Ombyggnaden kopierade bara 14 kolumner och lade till
// refund_state/refunded_ore/dispute_state/dispute_id/charge_id *efteråt* med
// standardvärden. En full återbetalning blev då "none" och charge-id:t gick
// förlorat – tyst, eftersom kontrollen bara räknade rader.
//
// Testet skapar en isolerad databas med den gamla tabellformen och kontrollerar
// att värdena finns kvar efter att servermodulen har migrerat den.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { check, summary } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-orders-rebuild-'));
const DATA_DIR = path.join(WORK, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
const DB_FILE = path.join(DATA_DIR, 'studyreward.db');

function createLegacyDatabase({ withPaymentState }) {
  const db = new DatabaseSync(DB_FILE);
  try {
    const extra = withPaymentState
      ? `,
        refund_state TEXT NOT NULL DEFAULT 'none',
        refunded_ore INTEGER NOT NULL DEFAULT 0,
        dispute_state TEXT NOT NULL DEFAULT 'none',
        dispute_id TEXT,
        charge_id TEXT`
      : '';
    db.exec(`CREATE TABLE payment_orders (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      plan_id TEXT NOT NULL,
      months INTEGER NOT NULL,
      amount_ore INTEGER NOT NULL,
      method TEXT NOT NULL,
      reference TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL DEFAULT 'pending',
      provider_ref TEXT,
      note TEXT,
      created_at TEXT NOT NULL,
      paid_at TEXT,
      expires_at TEXT,
      payment_intent TEXT${extra}
    )`);
    const columns = ['id', 'user_id', 'plan_id', 'months', 'amount_ore', 'method', 'reference',
      'status', 'created_at'];
    const values = ['o1', null, '1m', 1, 4900, 'stripe', 'SR-1', 'paid', '2026-01-01T00:00:00.000Z'];
    if (withPaymentState) {
      columns.push('refund_state', 'refunded_ore', 'dispute_state', 'dispute_id', 'charge_id');
      values.push('full', 4900, 'open', 'dp_1', 'ch_1');
    }
    db.prepare(`INSERT INTO payment_orders (${columns.join(', ')})
      VALUES (${columns.map(() => '?').join(', ')})`).run(...values);
  } finally {
    db.close();
  }
}

function readOrder() {
  const db = new DatabaseSync(DB_FILE, { readOnly: true });
  try {
    return db.prepare(`SELECT refund_state, refunded_ore, dispute_state, dispute_id, charge_id
      FROM payment_orders WHERE id = 'o1'`).get();
  } finally {
    db.close();
  }
}

process.env.NODE_ENV = 'test';
process.env.DATA_DIR = DATA_DIR;

try {
  // ------------------------------------------------- äldre tabell, med läge
  createLegacyDatabase({ withPaymentState: true });
  let migrationError = null;
  try {
    await import('../../server/db.mjs');
  } catch (error) {
    migrationError = error;
  }
  check('en äldre tabell med betalningsläge migreras utan fel', migrationError === null,
    String(migrationError?.message ?? '').slice(0, 300));
  const upgraded = migrationError ? null : readOrder();
  check('ombyggnaden bevarar en full återbetalning',
    upgraded?.refund_state === 'full' && upgraded?.refunded_ore === 4900,
    JSON.stringify(upgraded));
  check('ombyggnaden bevarar tvistläget', upgraded?.dispute_state === 'open'
    && upgraded?.dispute_id === 'dp_1', JSON.stringify(upgraded));
  check('ombyggnaden bevarar charge-id (koppling till Stripe)',
    upgraded?.charge_id === 'ch_1', JSON.stringify(upgraded));
} finally {
  // -------------------------------------------------- äldre tabell, utan läge
  // Andra fallet kräver en ny process: db.mjs migrerar en gång per modul.
  fs.rmSync(WORK, { recursive: true, force: true });
}

const WORK2 = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-orders-rebuild2-'));
const DATA2 = path.join(WORK2, 'data');
fs.mkdirSync(DATA2, { recursive: true, mode: 0o700 });
const DB2 = path.join(DATA2, 'studyreward.db');
try {
  const raw = new DatabaseSync(DB2);
  try {
    raw.exec(`CREATE TABLE payment_orders (
      id TEXT PRIMARY KEY, user_id TEXT, plan_id TEXT NOT NULL, months INTEGER NOT NULL,
      amount_ore INTEGER NOT NULL, method TEXT NOT NULL, reference TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL DEFAULT 'pending', provider_ref TEXT, note TEXT,
      created_at TEXT NOT NULL, paid_at TEXT, expires_at TEXT, payment_intent TEXT)`);
    raw.prepare(`INSERT INTO payment_orders
      (id, plan_id, months, amount_ore, method, reference, status, created_at)
      VALUES ('o2', '1m', 1, 4900, 'invoice', 'SR-2', 'pending', '2026-01-01T00:00:00.000Z')`).run();
  } finally {
    raw.close();
  }
  // Kör migreringen i en egen process: db.mjs läser DATA_DIR vid import.
  const child = await import('node:child_process');
  const result = child.spawnSync(process.execPath, ['-e', `
    process.env.NODE_ENV = 'test';
    process.env.DATA_DIR = ${JSON.stringify(DATA2)};
    await import(${JSON.stringify(path.resolve('server/db.mjs'))});
  `], { encoding: 'utf8', env: { ...process.env, DATA_DIR: DATA2, NODE_ENV: 'test' } });
  check('en äldre tabell utan betalningsläge migreras utan fel', result.status === 0,
    String(result.stderr || '').slice(-300));
  const check2 = new DatabaseSync(DB2, { readOnly: true });
  try {
    const row = check2.prepare(`SELECT refund_state, refunded_ore, dispute_state, charge_id
      FROM payment_orders WHERE id = 'o2'`).get();
    check('standardvärden sätts när källan saknar kolumnerna',
      row?.refund_state === 'none' && row?.refunded_ore === 0
      && row?.dispute_state === 'none' && row?.charge_id === null, JSON.stringify(row));
    const columns = check2.prepare('PRAGMA table_info(payment_orders)').all().map((column) => column.name);
    check('den nya tabellen har betalningsläget', ['refund_state', 'refunded_ore', 'dispute_state',
      'dispute_id', 'charge_id'].every((name) => columns.includes(name)), columns.join(','));
  } finally {
    check2.close();
  }
} finally {
  fs.rmSync(WORK2, { recursive: true, force: true });
}

process.exit(summary());
