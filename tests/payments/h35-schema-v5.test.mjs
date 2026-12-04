#!/usr/bin/env node
// H3.5 – F6. Schema 5: en v4-databas (med outbox-rader) migreras idempotent,
// lease-kolumnerna blir en del av schemat och ingen rad, inget försöksantal
// och ingen lease går förlorad. Versionen är 5, vilket innebär att en H3.3-
// server (högst 4) avvisar databasen i stället för att ignorera leasen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary } from '../support/server-harness.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h35-schema-'));
const dir = path.join(root, 'data');
fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
const dbPath = path.join(dir, 'studyreward.db');
const start = () => startServer({ label: 'h35-schema', dataDir: dir, cleanup: false });
const open = () => {
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 5000');
  return db;
};
const one = (db, sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (db, sql, ...params) => db.prepare(sql).all(...params);
const columns = (db, table) => all(db, `PRAGMA table_info(${table})`).map((row) => row.name);
const version = (db) => one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value ?? null;

try {
  // ------------------------------------ 1. aktuell databas är version 5
  let app = await start();
  await app.stop();
  {
    const db = open();
    try {
      check('1: versionen är 5', version(db) === '5', String(version(db)));
      check('1: lease-kolumnerna finns',
        columns(db, 'webhook_outbox').includes('claimed_by') && columns(db, 'webhook_outbox').includes('lease_until'));
      check('1: lease-indexet finns',
        Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_webhook_outbox_lease'")));
    } finally { db.close(); }
  }

  // ------------- 2. simulera en H3.3-databas: version 4 utan lease-kolumner
  const rows = [
    ['ob_v4_a', 'u1', 'subscription.activated', 'subscription.activated:sub_a:active:s1', '{}', '2026-11-01T10:00:00.000Z', null, 2, null, null, 'sub_a', 11, null],
    ['ob_v4_b', 'u1', 'subscription.revoked', 'subscription.revoked:sub_a:revoked:s2', '{}', '2026-11-01T10:00:01.000Z', null, 3, '2026-11-01T10:05:00.000Z', 'REDAN_LEVERERAD', 'sub_a', 12, '2026-11-01T10:06:00.000Z'],
  ];
  {
    const db = open();
    try {
      db.exec('DROP INDEX IF EXISTS idx_webhook_outbox_lease');
      db.exec('ALTER TABLE webhook_outbox DROP COLUMN claimed_by');
      db.exec('ALTER TABLE webhook_outbox DROP COLUMN lease_until');
      const insert = db.prepare(`INSERT INTO webhook_outbox
        (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts, next_attempt_at, last_error,
         subscription_id, seq, dead_letter_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const row of rows) insert.run(...row);
      db.exec("UPDATE schema_meta SET value = '4' WHERE key = 'schema_version'");
      check('2: fixturen är en v4-databas utan lease',
        version(db) === '4' && !columns(db, 'webhook_outbox').includes('claimed_by'));
    } finally { db.close(); }
  }

  // --------------------------------------- 3. starten migrerar till v5
  app = await start();
  check('3: servern startar med v4-databasen', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open();
    try {
      check('3: versionen blir 5', version(db) === '5', String(version(db)));
      check('3: lease-kolumnerna läggs till',
        columns(db, 'webhook_outbox').includes('claimed_by') && columns(db, 'webhook_outbox').includes('lease_until'));
      check('3: lease-indexet återskapas',
        Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_webhook_outbox_lease'")));
      const stored = all(db, 'SELECT id, attempts, next_attempt_at, last_error, seq, dead_letter_at, sent_at, claimed_by, lease_until FROM webhook_outbox ORDER BY seq');
      check('3: outbox-raderna finns kvar', stored.length === 2, JSON.stringify(stored));
      check('3: försöksantal och backoff är orörda',
        stored[0]?.attempts === 2 && stored[1]?.attempts === 3
          && stored[1]?.next_attempt_at === '2026-11-01T10:05:00.000Z'
          && stored[1]?.last_error === 'REDAN_LEVERERAD'
          && stored[1]?.dead_letter_at === '2026-11-01T10:06:00.000Z',
        JSON.stringify(stored));
      check('3: sekvensen är oförändrad', stored[0]?.seq === 11 && stored[1]?.seq === 12);
      check('3: ingen rad är plötsligt tagen eller skickad',
        stored.every((row) => row.sent_at === null && row.claimed_by === null && row.lease_until === null));
      check('3: foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
      check('3: integrity_check är ok', one(db, 'PRAGMA integrity_check')?.integrity_check === 'ok');
    } finally { db.close(); }
  }

  // -------------------------------------------- 4. andra starten är idempotent
  app = await start();
  check('4: andra starten lyckas', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open();
    try {
      check('4: versionen är fortfarande 5', version(db) === '5');
      check('4: inga rader dubblerades', one(db, 'SELECT COUNT(*) AS n FROM webhook_outbox').n === 2);
      check('4: försöksantalet är fortfarande 2 och 3',
        all(db, 'SELECT attempts FROM webhook_outbox ORDER BY seq').map((row) => row.attempts).join(',') === '2,3');
    } finally { db.close(); }
  }

  // ---- 5. en H3.3-server (högst 4) kan inte längre öppna databasen tyst
  // Skyddet i db.mjs är `storedSchemaVersion > SCHEMA_VERSION`. Med version 5
  // faller varje server som bara stöder 4 i det villkoret innan den öppnar
  // huvudanslutningen. Här verifieras förutsättningen: databasen är 5, alltså
  // högre än 4.
  {
    const db = open();
    try {
      check('5: databasen är högre än H3.3:s högsta version (4)', Number(version(db)) > 4, String(version(db)));
    } finally { db.close(); }
  }
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
