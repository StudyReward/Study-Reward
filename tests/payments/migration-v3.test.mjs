#!/usr/bin/env node
// Regressionstest för H3.1: migrering till schema_version 3.
//
// Testet bygger en databas med H3-schemat, tar bort de nya tabellerna och
// kolumnerna och sätter tillbaka schema_version till 2 – alltså en H2-databas
// med betalningshistorik – och startar servern igen. Allt måste migreras utan
// att rader tappas, och en andra start måste vara idempotent. Till sist prövas
// att en databas med högre version stoppar en äldre server (fail-fast).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary } from '../support/server-harness.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-schema3-'));
const dataDir = path.join(root, 'data');
const dbPath = path.join(dataDir, 'studyreward.db');

const start = (label) => startServer({ label, dataDir, cleanup: false });
const open = () => {
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 5000');
  return db;
};
const one = (db, sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (db, sql, ...params) => db.prepare(sql).all(...params);

try {
  // ------------------------------------------ 1. bygg en aktuell databas
  let app = await start('schema3-forst');
  await app.stop();

  {
    const db = open();
    try {
      const now = new Date().toISOString();
      db.prepare(`INSERT INTO payment_orders
        (id, user_id, plan_id, months, amount_ore, method, reference, status, provider_ref,
          note, created_at, paid_at, expires_at)
        VALUES ('order-v2', NULL, '1m', 1, 4900, 'invoice', 'SR-V2-1', 'paid', 'cs_v2',
          'Historisk betalning', ?, ?, ?)`).run(now, now, new Date(Date.now() + 86_400_000).toISOString());
      db.prepare(`INSERT INTO stripe_incidents
        (event_id, event_type, reason, received_at, resolved_at)
        VALUES ('evt_legacy_resolved', 'charge.refunded', 'REFUND_UNKNOWN_ORDER', ?, ?)`)
        .run(now, now);
      db.prepare(`INSERT INTO stripe_incidents
        (event_id, event_type, reason, received_at)
        VALUES ('evt_legacy_open', 'charge.refunded', 'PARTIAL_REFUND_MANUAL', ?)`).run(now);
    } finally { db.close(); }
  }

  // --------------------------- 2. gör om den till en H2-databas (v2)
  {
    const db = open();
    try {
      db.exec(`
        DROP TABLE IF EXISTS webhook_outbox_retries;
        DROP TABLE IF EXISTS webhook_outbox;
        DROP TABLE IF EXISTS payment_refunds;
        DROP TABLE IF EXISTS stripe_incident_events;
        DROP INDEX IF EXISTS idx_payment_disputes_intent;
        ALTER TABLE payment_disputes DROP COLUMN charge_id;
        ALTER TABLE stripe_incidents DROP COLUMN status;
        ALTER TABLE stripe_incidents DROP COLUMN resolution_note;
        ALTER TABLE stripe_incidents DROP COLUMN resolved_by;
        ALTER TABLE payment_orders DROP COLUMN refund_state;
        ALTER TABLE payment_orders DROP COLUMN refunded_ore;
        ALTER TABLE payment_orders DROP COLUMN dispute_state;
        ALTER TABLE payment_orders DROP COLUMN dispute_id;
        ALTER TABLE subscriptions DROP COLUMN status_seq;
        UPDATE schema_meta SET value = '2' WHERE key = 'schema_version';
      `);
      check('testfixturen är en H2-databas (version 2)',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '2');
      check('nya tabeller saknas i fixturen',
        all(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('webhook_outbox','payment_refunds','stripe_incident_events')").length === 0);
    } finally { db.close(); }
  }

  // ---------------------------------- 3. starta servern mot H2-databasen
  app = await start('schema3-migrerad');
  check('servern startar med H2-databasen', (await fetch(`${app.base}/api/health`)).ok);
  {
    const db = open();
    try {
      check('schema_version blir 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      const orderColumns = all(db, 'PRAGMA table_info(payment_orders)').map((c) => c.name);
      check('orderkolumnerna finns',
        ['refund_state', 'refunded_ore', 'dispute_state', 'dispute_id', 'payment_intent']
          .every((name) => orderColumns.includes(name)), orderColumns.join(','));
      const disputeColumns = all(db, 'PRAGMA table_info(payment_disputes)').map((c) => c.name);
      check('tvisttabellen fick charge_id', disputeColumns.includes('charge_id'), disputeColumns.join(','));
      check('outbox, återbetalningar och historik finns',
        all(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('webhook_outbox','payment_refunds','stripe_incident_events')").length === 3);

      check('den historiska betalningen finns kvar',
        one(db, "SELECT COUNT(*) AS n FROM payment_orders WHERE id = 'order-v2'")?.n === 1);
      check('betalningens uppgifter är oförändrade',
        one(db, "SELECT status, provider_ref, note FROM payment_orders WHERE id = 'order-v2'")?.note === 'Historisk betalning');
      check('foreign key-regeln är fortfarande SET NULL',
        String(all(db, 'PRAGMA foreign_key_list(payment_orders)')
          .find((row) => row.from === 'user_id')?.on_delete).toUpperCase() === 'SET NULL');
      check('foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check(payment_orders)').length === 0);

      check('gamla lösta avvikelser blir resolved',
        one(db, "SELECT status FROM stripe_incidents WHERE event_id = 'evt_legacy_resolved'")?.status === 'resolved');
      check('gamla öppna avvikelser förblir open',
        one(db, "SELECT status FROM stripe_incidents WHERE event_id = 'evt_legacy_open'")?.status === 'open');
      check('ingen avvikelse har tappats',
        one(db, 'SELECT COUNT(*) AS n FROM stripe_incidents')?.n === 2);
      check('historiken är tom men finns', one(db, 'SELECT COUNT(*) AS n FROM stripe_incident_events')?.n === 0);
      check('outboxen är tom men finns', one(db, 'SELECT COUNT(*) AS n FROM webhook_outbox')?.n === 0);
    } finally { db.close(); }
  }
  await app.stop();

  // ----------------------------------------- 4. andra starten är idempotent
  app = await start('schema3-igen');
  check('andra starten lyckas', (await fetch(`${app.base}/api/health`)).ok);
  {
    const db = open();
    try {
      check('schema_version är fortfarande 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('inga ordrar har dubblerats', one(db, 'SELECT COUNT(*) AS n FROM payment_orders')?.n === 1);
      check('inga avvikelser har dubblerats', one(db, 'SELECT COUNT(*) AS n FROM stripe_incidents')?.n === 2);
      check('backfillen ändrar inget vid andra starten',
        one(db, "SELECT status FROM stripe_incidents WHERE event_id = 'evt_legacy_resolved'")?.status === 'resolved');
    } finally { db.close(); }
  }
  await app.stop();

  // --------------------------- 5. äldre kod vägrar en nyare databas
  {
    const db = open();
    try { db.exec("UPDATE schema_meta SET value = '6' WHERE key = 'schema_version'"); } finally { db.close(); }
  }
  let refused = null;
  try {
    const future = await start('schema3-framtid');
    await future.stop();
  } catch (error) {
    refused = String(error?.message || error);
  }
  check('servern vägrar starta med högre schema_version', Boolean(refused), String(refused));
  check('felet förklarar versionerna', /schema_version 6/.test(String(refused)) && /högst 5/.test(String(refused)),
    String(refused));

  {
    const db = open();
    try { db.exec("UPDATE schema_meta SET value = '4' WHERE key = 'schema_version'"); } finally { db.close(); }
  }
  app = await start('schema3-aterstalld');
  check('servern startar igen efter återställd version', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
