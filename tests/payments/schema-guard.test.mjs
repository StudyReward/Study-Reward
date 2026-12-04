#!/usr/bin/env node
// Regressionstest för H3.2 (Y-03): en databas från en nyare server avvisas
// innan någon DDL, ALTER, backfill eller WAL-ändring hunnit köras.
//
// Testet bygger en databas, tar bort en kolumn som migreringen skulle lägga
// till och sätter schema_version till 4. En avvikelse med resolved_at men
// status 'open' fungerar som kanariefågel: den gamla backfillen skulle sätta
// status till 'resolved'. Efter det misslyckade startförsöket måste både
// kolumnen, versionen och avvikelsens status vara orörda. En databas utan
// schema_meta ska däremot migreras normalt.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { ROOT, startServer, freePort, check, summary } from '../support/server-harness.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-schema-guard-'));
const dataDir = path.join(root, 'data');
const dbPath = path.join(dataDir, 'studyreward.db');

const open = () => {
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 5000');
  return db;
};
const one = (db, sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (db, sql, ...params) => db.prepare(sql).all(...params);

/** Startar servern och väntar på att processen avslutas med fel. */
const startExpectFailure = async () => {
  const port = await freePort();
  return new Promise((resolve, reject) => {
  const child = spawn(process.execPath, ['server/index.mjs'], {
    cwd: ROOT,
    env: {
      ...process.env,
      NODE_ENV: 'test',
      DATA_DIR: dataDir,
      PORT: String(port),
      HOST: '127.0.0.1',
      COOKIE_SECURE: '0',
      RATE_LIMIT_DISABLED: '1',
      STRIPE_SECRET_KEY: '',
      SVIX_API_KEY: '',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.on('data', (chunk) => { output += chunk; });
  child.stderr.on('data', (chunk) => { output += chunk; });
  const timer = setTimeout(() => {
    child.kill('SIGKILL');
    reject(new Error(`servern avslutades inte i tid:\n${output}`));
  }, 10_000);
  child.on('exit', (code) => {
    clearTimeout(timer);
    resolve({ code, output });
  });
  });
};

try {
  // ------------------------------------- 1. bygg en aktuell databas
  let app = await startServer({ label: 'guard-forst', dataDir, cleanup: false });
  await app.stop();

  {
    const db = open();
    try {
      const now = new Date().toISOString();
      db.prepare(`INSERT INTO payment_orders
        (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
        VALUES ('order-guard', NULL, '1m', 1, 4900, 'invoice', 'SR-GUARD', 'paid', ?, ?)`)
        .run(now, new Date(Date.now() + 86_400_000).toISOString());
      db.prepare(`INSERT INTO stripe_incidents
        (event_id, event_type, reason, received_at, resolved_at, status)
        VALUES ('evt_guard', 'charge.refunded', 'REFUND_UNKNOWN_ORDER', ?, ?, 'open')`)
        .run(now, now);
      // En kolumn som H3.2-migreringen annars lägger till. Om servern rör
      // databasen innan den avvisar versionen skulle den komma tillbaka.
      db.exec('ALTER TABLE webhook_outbox DROP COLUMN dead_letter_at');
      db.exec("UPDATE schema_meta SET value = '6' WHERE key = 'schema_version'");
    } finally { db.close(); }
  }

  // ------------------------- 2. en nyare version avvisas utan att röra databasen
  const refused = await startExpectFailure();
  check('servern avslutas med fel för version 6', refused.code !== 0, JSON.stringify(refused));
  check('felet förklarar versionerna',
    /schema_version 6/.test(refused.output) && /högst 5/.test(refused.output), refused.output.slice(-500));

  {
    const db = open();
    try {
      check('schema_version är fortfarande 6',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '6');
      check('den borttagna kolumnen lades inte till',
        !all(db, 'PRAGMA table_info(webhook_outbox)').map((c) => c.name).includes('dead_letter_at'));
      check('avvikelsens status ändrades inte', one(db, "SELECT status FROM stripe_incidents WHERE event_id = 'evt_guard'")?.status === 'open',
        JSON.stringify(one(db, "SELECT status, resolved_at FROM stripe_incidents WHERE event_id = 'evt_guard'")));
      check('ordern finns kvar oförändrad',
        one(db, "SELECT status, note FROM payment_orders WHERE id = 'order-guard'")?.status === 'paid');
      check('ingen order dubblerades', one(db, 'SELECT COUNT(*) AS n FROM payment_orders')?.n === 1);
    } finally { db.close(); }
  }

  // ----------------- 3. en äldre databas utan schema_meta migreras normalt
  {
    const db = open();
    try { db.exec('DROP TABLE schema_meta'); } finally { db.close(); }
  }

  app = await startServer({ label: 'guard-migrerad', dataDir, cleanup: false });
  check('servern startar med en databas utan schema_meta', (await fetch(`${app.base}/api/health`)).ok);
  {
    const db = open();
    try {
      check('schema_version skrivs som 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('migreringen lade till kolumnen',
        all(db, 'PRAGMA table_info(webhook_outbox)').map((c) => c.name).includes('dead_letter_at'));
      check('den gamla avvikelsen backfillades som resolved',
        one(db, "SELECT status FROM stripe_incidents WHERE event_id = 'evt_guard'")?.status === 'resolved');
      check('ordern finns kvar efter migreringen',
        one(db, "SELECT status FROM payment_orders WHERE id = 'order-guard'")?.status === 'paid');
      check('foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
    } finally { db.close(); }
  }
  await app.stop();

  // ---------------------------------------- 4. andra starten är idempotent
  app = await startServer({ label: 'guard-igen', dataDir, cleanup: false });
  check('andra starten lyckas', (await fetch(`${app.base}/api/health`)).ok);
  {
    const db = open();
    try {
      check('versionen är fortfarande 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('inga ordrar dubblerades', one(db, 'SELECT COUNT(*) AS n FROM payment_orders')?.n === 1);
      check('ingen avvikelse dubblerades', one(db, 'SELECT COUNT(*) AS n FROM stripe_incidents')?.n === 1);
    } finally { db.close(); }
  }
  await app.stop();
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
