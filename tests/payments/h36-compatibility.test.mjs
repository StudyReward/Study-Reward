#!/usr/bin/env node
// H3.6 – kompatibilitet mellan äldre och nyare server.
//
// Nya tabeller (payment_reconciliation, payment_admin_actions) läggs till utan
// att schema_version höjs. Testet bevisar båda riktningarna:
//   • en databas skapad av nya servern kan läsas av äldre kod: inga gamla
//     tabeller har ändrats och versionen är fortfarande 5,
//   • en databas utan de nya tabellerna (en äldre databas) startar nya servern
//     på, tabellerna återskapas idempotent och alla befintliga rader/sessioner
//     finns kvar.
//
// Allt körs i en isolerad katalog under TMPDIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h36-compat-'));
const dataDir = path.join(root, 'data');
fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
const dbPath = path.join(dataDir, 'studyreward.db');

const open = () => {
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 5000');
  return db;
};
const one = (db, sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (db, sql, ...params) => db.prepare(sql).all(...params);
const columnsOf = (db, table) => db.prepare(`PRAGMA table_info(${table})`).all()
  .map((row) => `${row.name}:${row.type}:${row.notnull}:${row.dflt_value ?? ''}`).join('|');
const oldTables = [
  'users', 'sessions', 'payment_orders', 'payment_refunds', 'payment_disputes',
  'subscriptions', 'points_ledger', 'reward_codes', 'reward_redemptions', 'stripe_incidents',
];
const snapshot = (db) => Object.fromEntries(oldTables.map((table) => [table, columnsOf(db, table)]));
const counts = (db) => Object.fromEntries([
  'users', 'sessions', 'payment_orders', 'payment_refunds', 'payment_disputes',
  'subscriptions', 'points_ledger', 'reward_codes', 'reward_redemptions', 'stripe_incidents',
].map((table) => [table, one(db, `SELECT COUNT(*) AS n FROM ${table}`).n]));

const app = await startServer({
  label: 'h36-compat', dataDir, cleanup: false,
  env: { PAYMENT_RECONCILIATION: 'off' },
});
let firstColumns;
let firstCounts;
const account = { api: app.client(), userId: null };

try {
  const registered = await app.register({ client: account.api, name: 'Kompatibilitet', password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(registered.result.text);
  account.userId = registered.result.body.user.id;
  const order = (await account.api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' })).body?.order;
  check('en order skapades', Boolean(order?.id));
  // En ospårad återbetalning ska överleva och få en köpost vid nästa start.
  {
    const db = open();
    try {
      db.prepare(`INSERT INTO payment_refunds
        (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
        VALUES ('evt_compat_refund', NULL, 'ch_compat', NULL, 4900, 4900, 1, ?)`)
        .run(new Date().toISOString());
      check('schema_version är 5', one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('de nya tabellerna finns', Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'payment_reconciliation'"))
        && Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'payment_admin_actions'")));
      firstColumns = snapshot(db);
      firstCounts = counts(db);
    } finally {
      db.close();
    }
  }
} finally {
  await app.stop();
}

// ------------------------- 1. Äldre databas: utan de nya tabellerna
{
  const db = open();
  try {
    db.exec('DROP TABLE IF EXISTS payment_reconciliation');
    db.exec('DROP TABLE IF EXISTS payment_admin_actions');
    check('de nya tabellerna är borta (simulerad äldre databas)',
      !one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'payment_reconciliation'"));
    check('inga gamla rader rördes av borttagningen', JSON.stringify(counts(db)) === JSON.stringify(firstCounts));
    check('schema_version är fortfarande 5', one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
  } finally {
    db.close();
  }
}

// ------------------------- 2. Ny server på den äldre databasen
const restarted = await startServer({
  label: 'h36-compat-again', dataDir, cleanup: false,
  env: { PAYMENT_RECONCILIATION: 'off' },
});
try {
  check('servern startar på en databas utan de nya tabellerna', restarted.alive());
  {
    const db = open();
    try {
      check('de nya tabellerna återskapades',
        Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'payment_reconciliation'"))
        && Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'payment_admin_actions'")));
      check('gamla tabeller har exakt samma kolumner',
        JSON.stringify(snapshot(db)) === JSON.stringify(firstColumns),
        JSON.stringify({ before: firstColumns, after: snapshot(db) }).slice(0, 800));
      check('alla gamla rader finns kvar', JSON.stringify(counts(db)) === JSON.stringify(firstCounts),
        JSON.stringify({ before: firstCounts, after: counts(db) }));
      check('schema_version är fortfarande 5 (äldre kod accepterar den)',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      const task = one(db, "SELECT * FROM payment_reconciliation WHERE key = 'refund:evt_compat_refund'");
      check('beviset fick en köpost vid start', task?.state === 'pending', JSON.stringify(task));
      check('bevisraden är oförändrad', one(db, "SELECT * FROM payment_refunds WHERE event_id = 'evt_compat_refund'")?.order_id === null);
    } finally {
      db.close();
    }
  }
  // Sessionen ska överleva en omstart, precis som före H3.6. Cookien flyttas
  // till en klient som pekar på den nya processens port.
  const sessionApi = restarted.client();
  sessionApi.cookie = account.api.cookie;
  const me = await sessionApi.get('/api/auth/me');
  check('den befintliga sessionen fungerar efter omstart', me.status === 200 && me.body?.user?.id === account.userId,
    me.text);

  // --------------------- 3. Ännu en start: idempotent, ingen dubblett
  await restarted.stop();
  const third = await startServer({
    label: 'h36-compat-third', dataDir, cleanup: false,
    env: { PAYMENT_RECONCILIATION: 'off' },
  });
  try {
    check('servern startar igen', third.alive());
    const db = open();
    try {
      check('ingen dubblett av köposten skapades',
        one(db, "SELECT COUNT(*) AS n FROM payment_reconciliation WHERE key = 'refund:evt_compat_refund'").n === 1);
      check('gamla rader är fortfarande intakta', JSON.stringify(counts(db)) === JSON.stringify(firstCounts));
      check('gamla tabeller är fortfarande oförändrade',
        JSON.stringify(snapshot(db)) === JSON.stringify(firstColumns));
    } finally {
      db.close();
    }
  } finally {
    await third.stop();
  }
} finally {
  if (restarted.alive()) await restarted.stop();
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
