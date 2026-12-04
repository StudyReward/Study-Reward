#!/usr/bin/env node
// Regressionstest för schemaversionen (H3.3 v4, H3.5 v5).
//
// Testet är helt självständigt: det läser, kopierar eller skriver aldrig den
// riktiga databasen och använder inga riktiga konton. En syntetisk v4-databas
// byggs i testets egen tempkatalog och migreras till v5; schema, databevarande
// och idempotens kontrolleras. Dessutom prövas en halvmigrerad v4-databas, en
// trasig v4-databas som ska stoppa starten innan versionen skrivs, en framtida
// version (v6) som ska avvisas utan att huvudfilen ändras, ogiltiga
// versionvärden, en databas utan schema_meta samt en migrering som avbryts: då
// får versionen inte skrivas.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { ROOT, startServer, check, summary } from '../support/server-harness.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-schema4-'));
const freshDir = (name) => {
  const dir = path.join(root, name);
  fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
  return dir;
};
const start = (label, dir) => startServer({ label, dataDir: path.join(dir, 'data'), cleanup: false });
const dbPathOf = (dir) => path.join(dir, 'data', 'studyreward.db');
const open = (dir) => {
  const db = new DatabaseSync(dbPathOf(dir));
  db.exec('PRAGMA busy_timeout = 5000');
  return db;
};
const one = (db, sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (db, sql, ...params) => db.prepare(sql).all(...params);
// En riktig gammal databas kan sakna schema_meta helt.
const schemaVersionOf = (db) => {
  const exists = db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'schema_meta'").get();
  if (!exists) return null;
  return one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value ?? null;
};

// ---------------------------------------------------------------- verktyg
const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const columnNames = (db, table) => all(db, `PRAGMA table_info(${table})`).map((c) => c.name);
const indexOwner = (db, name) => one(
  db, "SELECT tbl_name FROM sqlite_master WHERE type = 'index' AND name = ?", name,
)?.tbl_name ?? null;
const indexColumns = (db, name) => all(db, `PRAGMA index_info(${name})`)
  .sort((a, b) => a.seqno - b.seqno).map((c) => c.name);
const indexIsPartial = (db, table, name) => Boolean(
  all(db, `PRAGMA index_list(${table})`).find((row) => row.name === name)?.partial,
);

// Tabellerna som en betalningsdatabas har. Innehållet sparas som räknare och
// hash över exakt de kolumner som fanns i v4-fixturen, så att en migrering som
// lägger till kolumner inte förväxlas med en ändrad rad.
const TABLES = ['users', 'sessions', 'subscriptions', 'payment_orders', 'stripe_events',
  'stripe_incidents', 'stripe_incident_events', 'payment_disputes', 'payment_refunds',
  'payment_reconciliation', 'webhook_outbox', 'webhook_outbox_retries'];
const snapshot = (db, tables = TABLES, spec = null) => {
  const columns = spec ?? Object.fromEntries(tables.map((table) => [table, columnNames(db, table)]));
  const rows = {};
  for (const table of tables) {
    const selected = all(db, `SELECT ${columns[table].map((c) => `"${c}"`).join(', ')} FROM ${table} ORDER BY rowid`);
    rows[table] = { count: selected.length, digest: sha256(JSON.stringify(selected)) };
  }
  return { columns, rows };
};
const snapshotDiff = (before, after) => Object.keys(before)
  .filter((table) => before[table].count !== after[table]?.count || before[table].digest !== after[table]?.digest)
  .map((table) => `${table} (${before[table].count}/${before[table].digest.slice(0, 8)}`
    + ` → ${after[table]?.count}/${String(after[table]?.digest).slice(0, 8)})`);

/**
 * Gör om en färsk v5-databas till en v4-databas. Skillnaden mellan v4 och v5 är
 * lease-kolumnerna i webhook_outbox och deras index; v4-tilläggen (status_seq
 * och webhook_outbox_retries) finns kvar. allt annat lämnas orört.
 */
const downgradeToV4 = (dir, { keepClaimedBy = false } = {}) => {
  const db = open(dir);
  try {
    db.exec('DROP INDEX IF EXISTS idx_webhook_outbox_lease');
    if (columnNames(db, 'webhook_outbox').includes('lease_until')) {
      db.exec('ALTER TABLE webhook_outbox DROP COLUMN lease_until');
    }
    if (!keepClaimedBy && columnNames(db, 'webhook_outbox').includes('claimed_by')) {
      db.exec('ALTER TABLE webhook_outbox DROP COLUMN claimed_by');
    }
    db.prepare("UPDATE schema_meta SET value = '4' WHERE key = 'schema_version'").run();
  } finally { db.close(); }
};

/** Påhittade rader i varje tabell som en v4-databas kan innehålla. */
const seedSyntheticData = (dir) => {
  const db = open(dir);
  try {
    const at = (hour) => `2026-11-01T${String(hour).padStart(2, '0')}:00:00.000Z`;
    const user = db.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)');
    user.run('u-v4-1', 'elev-v4@example.test', 'hash-elev', 'Elev Ett', 'student', at(1));
    user.run('u-v4-2', 'foralder-v4@example.test', 'hash-foralder', 'Förälder Två', 'parent', at(1));

    // Sessionen måste vara giltig: servern städar utgångna sessioner vid start,
    // och en sådan städning är inte en del av migreringen.
    db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
      .run('tok-hash-v4', 'u-v4-1', '2030-01-01T00:00:00.000Z', at(2));

    const subscription = db.prepare(`INSERT INTO subscriptions
      (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at,
       created_at, status_note, status_updated_at, status_seq)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    subscription.run('sub-v4-1', 'u-v4-1', '1m', 1, 4900, 'stripe', 'SR-V4-SUB-1', 'active',
      at(2), '2026-12-01T02:00:00.000Z', at(2), 'manuell kontroll', at(3), 4);
    subscription.run('sub-v4-2', 'u-v4-2', '3m', 3, 9900, 'stripe', 'SR-V4-SUB-2', 'revoked',
      at(3), '2026-12-01T03:00:00.000Z', at(3), null, at(4), 7);

    const order = db.prepare(`INSERT INTO payment_orders
      (id, user_id, plan_id, months, amount_ore, method, reference, status, provider_ref, note,
       refund_state, refunded_ore, dispute_state, dispute_id, charge_id, created_at, paid_at,
       expires_at, payment_intent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    order.run('order-v4-paid', 'u-v4-1', '3m', 3, 9900, 'stripe', 'SR-V4-PAID', 'paid',
      'cs_v4_paid', 'Testbetalning', 'partial', 2000, 'under_review', 'dp-v4-1', 'ch_v4_paid',
      at(4), at(4), '2026-12-01T04:00:00.000Z', 'pi_v4_paid');
    order.run('order-v4-pending', 'u-v4-2', '1m', 1, 4900, 'invoice', 'SR-V4-PENDING', 'pending',
      null, null, 'none', 0, 'none', null, null, at(5), null, '2026-12-01T05:00:00.000Z', null);

    db.prepare('INSERT INTO stripe_events (event_id, event_type, handled_at) VALUES (?, ?, ?)')
      .run('evt-v4-1', 'checkout.session.completed', at(4));

    const incident = db.prepare(`INSERT INTO stripe_incidents
      (event_id, event_type, session_id, payment_reference, order_id, amount_ore, currency, reason,
       event_created_at, received_at, resolved_at, status, resolution_note, resolved_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    incident.run('evt-v4-1', 'checkout.session.completed', 'cs_v4_paid', 'SR-V4-PAID', 'order-v4-paid',
      9900, 'sek', 'MANUAL_REVIEW', at(4), at(4), at(6), 'resolved', 'Kontrollerad', 'u-v4-2');
    incident.run('evt-v4-2', 'charge.refunded', null, null, null,
      2000, 'sek', 'PARTIAL_REFUND_MANUAL', at(5), at(5), null, 'reviewed', 'Delåterbetalning', 'u-v4-2');

    db.prepare(`INSERT INTO stripe_incident_events
      (id, event_id, action, from_status, to_status, note, actor_user_id, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run('incident-event-v4-1', 'evt-v4-1', 'resolve', 'open', 'resolved', 'Kontrollerad', 'u-v4-2', at(6));

    db.prepare(`INSERT INTO payment_disputes
      (dispute_id, order_id, user_id, payment_intent, charge_id, amount_ore, currency, status,
       outcome, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run('dp-v4-1', 'order-v4-paid', 'u-v4-1', 'pi_v4_paid', 'ch_v4_paid', 9900, 'sek',
        'under_review', null, at(6), at(6));

    db.prepare(`INSERT INTO payment_refunds
      (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run('re-v4-1', 'pi_v4_paid', 'ch_v4_paid', 'order-v4-paid', 2000, 2000, 0, at(7));

    db.prepare(`INSERT INTO payment_reconciliation
      (key, kind, event_id, dispute_id, payment_intent, charge_id, order_id, state, attempts,
       last_error_kind, next_attempt_at, lease_owner, lease_until, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run('refund:re-v4-1', 'refund', 're-v4-1', null, 'pi_v4_paid', 'ch_v4_paid', 'order-v4-paid',
        'retry', 2, 'ORDER_NOT_FOUND', at(8), null, null, at(7), at(7));

    const outbox = db.prepare(`INSERT INTO webhook_outbox
      (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts,
       next_attempt_at, last_error, subscription_id, seq, dead_letter_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    outbox.run('ob-v4-1', 'u-v4-1', 'subscription.activated',
      'subscription.activated:sub-v4-1:active:1', '{"test":true}', at(2), null, 2,
      null, 'TILLFÄLLIGT_FEL', 'sub-v4-1', 11, null);
    outbox.run('ob-v4-2', 'u-v4-2', 'subscription.revoked',
      'subscription.revoked:sub-v4-2:revoked:1', '{"test":true}', at(3), at(9), 3,
      at(9), 'LEVERERAD', 'sub-v4-2', 12, at(9));

    db.prepare(`INSERT INTO webhook_outbox_retries
      (id, outbox_id, admin_user_id, event_type, previous_dead_letter_at, previous_attempts,
       result, reason, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run('retry-v4-1', 'ob-v4-1', 'u-v4-2', 'subscription.activated', null, 2,
        'queued', 'TEST_SKYDDAD', at(10));
  } finally { db.close(); }
};

const startExpectFailure = (dir) => new Promise((resolve, reject) => {
  const child = spawn(process.execPath, ['server/index.mjs'], {
    cwd: ROOT,
    env: {
      ...process.env, NODE_ENV: 'test', DATA_DIR: path.join(dir, 'data'),
      PORT: '0', HOST: '127.0.0.1', COOKIE_SECURE: '0',
      STRIPE_SECRET_KEY: '', SVIX_API_KEY: '', STRIPE_WEBHOOK_SECRET: '',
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

const buildFresh = async (label) => {
  const dir = freshDir(label);
  const app = await start(`${label}-bygg`, dir);
  await app.stop();
  return dir;
};

try {
  // ------------------------------- 1. aktuell databas: andra starten är stabil
  const current = await buildFresh('aktuell');
  let counts;
  {
    const db = open(current);
    try {
      counts = {
        orders: one(db, 'SELECT COUNT(*) AS n FROM payment_orders').n,
        subs: one(db, 'SELECT COUNT(*) AS n FROM subscriptions').n,
      };
      check('1: versionen är 5', one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('1: status_seq finns', all(db, 'PRAGMA table_info(subscriptions)').some((c) => c.name === 'status_seq'));
      check('1: retry-historiken finns',
        Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'webhook_outbox_retries'")));
    } finally { db.close(); }
  }
  let app = await start('aktuell-igen', current);
  check('1: andra starten lyckas', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(current);
    try {
      check('1: versionen är fortfarande 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('1: inga ordrar dubblerades',
        one(db, 'SELECT COUNT(*) AS n FROM payment_orders').n === counts.orders);
      check('1: foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
    } finally { db.close(); }
  }

  // ---------------------- 2. syntetisk v4-databas → v5 (ingen produktionsdata)
  // Fixturen byggs och migreras helt i testets tempkatalog. Produktionsdatabasen
  // läses, kopieras eller skrivs aldrig och alla rader är påhittade.
  const synthetic = freshDir('syntetisk-v4');
  {
    const built = await start('syntetisk-bygge', synthetic);
    await built.stop();
    seedSyntheticData(synthetic);
    downgradeToV4(synthetic);
  }
  let v4Before;
  {
    const db = open(synthetic);
    try {
      check('2: fixturen är en syntetisk v4-databas', schemaVersionOf(db) === '4', String(schemaVersionOf(db)));
      const outboxColumns = columnNames(db, 'webhook_outbox');
      check('2: fixturen saknar v5-kolumnerna',
        !outboxColumns.includes('claimed_by') && !outboxColumns.includes('lease_until'), outboxColumns.join(','));
      check('2: fixturen saknar lease-indexet', indexOwner(db, 'idx_webhook_outbox_lease') === null);
      check('2: fixturen har v4-tilläggen kvar',
        columnNames(db, 'subscriptions').includes('status_seq')
          && Boolean(one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'webhook_outbox_retries'")));
      check('2: fixturen innehåller bara påhittade konton',
        all(db, 'SELECT email FROM users').every((row) => /@example\.test$/.test(row.email)));
      v4Before = snapshot(db);
      check('2: fixturen har betalningsdata att bevara',
        v4Before.rows.users.count === 2 && v4Before.rows.payment_orders.count === 2
          && v4Before.rows.subscriptions.count === 2 && v4Before.rows.stripe_incidents.count === 2,
        JSON.stringify(v4Before.rows));
    } finally { db.close(); }
  }

  // ---- 2b. starten migrerar v4 → v5 och bevarar varje rad
  app = await start('syntetisk-migrerad', synthetic);
  check('2b: servern startar med den syntetiska v4-databasen',
    (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(synthetic);
    try {
      check('2b: versionen blev 5', schemaVersionOf(db) === '5', String(schemaVersionOf(db)));
      const outboxColumns = columnNames(db, 'webhook_outbox');
      check('2b: lease-kolumnerna lades till',
        outboxColumns.includes('claimed_by') && outboxColumns.includes('lease_until'), outboxColumns.join(','));
      check('2b: lease-indexet skapades på rätt tabell och kolumn',
        indexOwner(db, 'idx_webhook_outbox_lease') === 'webhook_outbox'
          && indexColumns(db, 'idx_webhook_outbox_lease').join(',') === 'lease_until'
          && !indexIsPartial(db, 'webhook_outbox', 'idx_webhook_outbox_lease'));
      check('2b: status_seq finns kvar', columnNames(db, 'subscriptions').includes('status_seq'));
      check('2b: retry-tabellen har rätt kolumner',
        ['id', 'outbox_id', 'admin_user_id', 'event_type', 'previous_dead_letter_at',
          'previous_attempts', 'result', 'reason', 'created_at']
          .every((name) => columnNames(db, 'webhook_outbox_retries').includes(name)));
      const after = snapshot(db, TABLES, v4Before.columns);
      const diff = snapshotDiff(v4Before.rows, after.rows);
      check('2b: alla rader är oförändrade efter migreringen', diff.length === 0, diff.join('; '));
      check('2b: foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
      check('2b: integrity_check är ok', one(db, 'PRAGMA integrity_check')?.integrity_check === 'ok');
      const paid = one(db, `SELECT status, provider_ref, refund_state, refunded_ore, dispute_state,
        dispute_id, charge_id, payment_intent, note FROM payment_orders WHERE id = 'order-v4-paid'`);
      check('2b: ordern har kvar hela betalningsläget',
        paid?.status === 'paid' && paid?.provider_ref === 'cs_v4_paid'
          && paid?.refund_state === 'partial' && paid?.refunded_ore === 2000
          && paid?.dispute_state === 'under_review' && paid?.dispute_id === 'dp-v4-1'
          && paid?.charge_id === 'ch_v4_paid' && paid?.payment_intent === 'pi_v4_paid'
          && paid?.note === 'Testbetalning', JSON.stringify(paid));
      check('2b: periodens status_seq är oförändrad',
        one(db, "SELECT status_seq FROM subscriptions WHERE id = 'sub-v4-2'")?.status_seq === 7);
      check('2b: återbetalningen och avvikelsen finns kvar',
        one(db, "SELECT COUNT(*) AS n FROM payment_refunds WHERE event_id = 're-v4-1'")?.n === 1
          && one(db, "SELECT reason FROM stripe_incidents WHERE event_id = 'evt-v4-2'")?.reason === 'PARTIAL_REFUND_MANUAL');
      check('2b: retry-historiken är orörd',
        one(db, "SELECT result, reason FROM webhook_outbox_retries WHERE id = 'retry-v4-1'")?.reason === 'TEST_SKYDDAD');
      check('2b: outboxens försök och backoff är orörda',
        one(db, "SELECT attempts, last_error, seq FROM webhook_outbox WHERE id = 'ob-v4-1'")?.attempts === 2
          && one(db, "SELECT next_attempt_at FROM webhook_outbox WHERE id = 'ob-v4-2'")?.next_attempt_at === '2026-11-01T09:00:00.000Z');
    } finally { db.close(); }
  }

  // ---- 2c. andra starten är idempotent och skriver inte över någon lease
  {
    const db = open(synthetic);
    try {
      db.prepare("UPDATE webhook_outbox SET claimed_by = 'process-a', lease_until = '2026-11-01T12:00:00.000Z' WHERE id = 'ob-v4-1'").run();
    } finally { db.close(); }
  }
  let afterLease;
  {
    const db = open(synthetic);
    try { afterLease = snapshot(db, TABLES, v4Before.columns); } finally { db.close(); }
  }
  app = await start('syntetisk-igen', synthetic);
  check('2c: andra starten lyckas', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(synthetic);
    try {
      check('2c: versionen är fortfarande 5', schemaVersionOf(db) === '5');
      const diff = snapshotDiff(afterLease.rows, snapshot(db, TABLES, v4Before.columns).rows);
      check('2c: andra starten ändrar ingen rad', diff.length === 0, diff.join('; '));
      const lease = one(db, "SELECT claimed_by, lease_until FROM webhook_outbox WHERE id = 'ob-v4-1'");
      check('2c: ingen lease skrivs över',
        lease?.claimed_by === 'process-a' && lease?.lease_until === '2026-11-01T12:00:00.000Z', JSON.stringify(lease));
      check('2c: inga rader dubblerades',
        one(db, 'SELECT COUNT(*) AS n FROM payment_orders').n === 2
          && one(db, 'SELECT COUNT(*) AS n FROM webhook_outbox').n === 2);
    } finally { db.close(); }
  }

  // --------------- 2d. halvmigrerad v4-databas (bara claimed_by) slutförs
  const half = freshDir('halvmigrerad-v4');
  {
    const built = await start('halv-bygge', half);
    await built.stop();
    seedSyntheticData(half);
    downgradeToV4(half, { keepClaimedBy: true });
  }
  let halfBefore;
  {
    const db = open(half);
    try {
      check('2d: fixturen är halvmigrerad',
        schemaVersionOf(db) === '4'
          && columnNames(db, 'webhook_outbox').includes('claimed_by')
          && !columnNames(db, 'webhook_outbox').includes('lease_until'),
        columnNames(db, 'webhook_outbox').join(','));
      halfBefore = snapshot(db);
    } finally { db.close(); }
  }
  app = await start('halv-migrerad', half);
  check('2d: servern startar och slutför migreringen', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(half);
    try {
      check('2d: versionen blir 5', schemaVersionOf(db) === '5');
      check('2d: den saknade lease-kolumnen lades till',
        columnNames(db, 'webhook_outbox').includes('lease_until'));
      check('2d: lease-indexet skapades', indexOwner(db, 'idx_webhook_outbox_lease') === 'webhook_outbox');
      const diff = snapshotDiff(halfBefore.rows, snapshot(db, TABLES, halfBefore.columns).rows);
      check('2d: ingen rad ändrades', diff.length === 0, diff.join('; '));
    } finally { db.close(); }
  }

  // ------- 2e. trasig v4-databas stoppar starten innan versionen skrivs
  const brokenV4 = freshDir('trasig-v4');
  {
    const built = await start('trasig-bygge', brokenV4);
    await built.stop();
    seedSyntheticData(brokenV4);
    downgradeToV4(brokenV4);
    const db = open(brokenV4);
    try {
      // En halv eller främmande retry-tabell får inte tyst godtas.
      db.exec('DROP TABLE webhook_outbox_retries');
      db.exec('CREATE TABLE webhook_outbox_retries (id TEXT PRIMARY KEY, outbox_id TEXT NOT NULL)');
      db.prepare("INSERT INTO webhook_outbox_retries (id, outbox_id) VALUES ('retry-v4-1', 'ob-v4-1')").run();
    } finally { db.close(); }
  }
  let brokenBefore;
  {
    const db = open(brokenV4);
    try { brokenBefore = snapshot(db); } finally { db.close(); }
  }
  {
    const refusedV4 = await startExpectFailure(brokenV4);
    check('2e: starten avbryts när retry-tabellen är ofullständig', refusedV4.code !== 0,
      JSON.stringify(refusedV4.output.slice(-400)));
    check('2e: felet pekar på den saknade kolumnen',
      /webhook_outbox_retries saknar kolumnen admin_user_id/.test(refusedV4.output),
      refusedV4.output.slice(-400));
  }
  {
    const db = new DatabaseSync(dbPathOf(brokenV4), { readOnly: true });
    try {
      check('2e: versionen skrevs inte', schemaVersionOf(db) === '4', String(schemaVersionOf(db)));
      const diff = snapshotDiff(brokenBefore.rows, snapshot(db, TABLES, brokenBefore.columns).rows);
      check('2e: inga rader tappades eller ändrades', diff.length === 0, diff.join('; '));
      check('2e: den trasiga tabellen lämnades orörd',
        columnNames(db, 'webhook_outbox_retries').join(',') === 'id,outbox_id');
    } finally { db.close(); }
  }
  // När hindret är rättat kan samma databas migreras färdigt.
  {
    const db = open(brokenV4);
    try { db.exec('DROP TABLE webhook_outbox_retries'); } finally { db.close(); }
  }
  app = await start('trasig-ratad', brokenV4);
  check('2e: servern startar när hindret är borta', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(brokenV4);
    try {
      check('2e: versionen blev 5 efter rättelsen', schemaVersionOf(db) === '5');
      check('2e: retry-tabellen återskapades med alla kolumner',
        ['outbox_id', 'admin_user_id', 'event_type', 'previous_dead_letter_at',
          'previous_attempts', 'result', 'reason', 'created_at']
          .every((name) => columnNames(db, 'webhook_outbox_retries').includes(name)));
      check('2e: betalningsraderna finns kvar',
        one(db, 'SELECT COUNT(*) AS n FROM payment_orders').n === 2
          && one(db, "SELECT refunded_ore FROM payment_orders WHERE id = 'order-v4-paid'")?.refunded_ore === 2000);
    } finally { db.close(); }
  }

  // ------------------------ 3. framtida version avvisas utan att filen ändras
  const future = await buildFresh('framtid');
  {
    const db = open(future);
    try {
      // Ta bort det v4 lägger till, så att ett avslag som ändå kör DDL syns.
      db.exec('DROP TABLE webhook_outbox_retries');
      db.exec('ALTER TABLE subscriptions DROP COLUMN status_seq');
      db.exec("UPDATE schema_meta SET value = '6' WHERE key = 'schema_version'");
    } finally { db.close(); }
  }
  const hashBefore = crypto.createHash('sha256').update(fs.readFileSync(dbPathOf(future))).digest('hex');
  const refused = await startExpectFailure(future);
  const hashAfter = crypto.createHash('sha256').update(fs.readFileSync(dbPathOf(future))).digest('hex');
  check('3: v6 avvisas', refused.code !== 0, JSON.stringify(refused.code));
  check('3: felet förklarar versionerna',
    /schema_version 6/.test(refused.output) && /högst 5/.test(refused.output), refused.output.slice(-400));
  check('3: huvudfilen är byte-identisk', hashBefore === hashAfter, `${hashBefore} → ${hashAfter}`);
  {
    const db = new DatabaseSync(dbPathOf(future), { readOnly: true });
    try {
      check('3: versionen är fortfarande 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '6');
      check('3: ingen ny tabell skapades',
        !one(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'webhook_outbox_retries'"));
    } finally { db.close(); }
  }

  // --------------------------------------- 4. ogiltiga versionvärden avvisas
  for (const invalid of ['4x', '', '-1', '  ']) {
    const db = open(future);
    try { db.prepare("UPDATE schema_meta SET value = ? WHERE key = 'schema_version'").run(invalid); } finally { db.close(); }
    const bad = await startExpectFailure(future);
    check(`4: ogiltigt värde ${JSON.stringify(invalid)} avvisas`, bad.code !== 0, JSON.stringify(bad.output.slice(-300)));
    check(`4: felet nämner ogiltig version för ${JSON.stringify(invalid)}`,
      /ogiltig schema_version/.test(bad.output), bad.output.slice(-300));
  }

  // ------------------------- 5. databas utan schema_meta migreras till v4
  {
    const db = open(future);
    try { db.exec('DROP TABLE schema_meta'); } finally { db.close(); }
  }
  app = await start('utan-meta', future);
  check('5: servern startar utan schema_meta', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(future);
    try {
      check('5: versionen skrivs som 5',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('5: foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
    } finally { db.close(); }
  }

  // ----------------- 6. avbruten migrering får inte skriva version 4
  const broken = await buildFresh('avbruten');
  {
    const db = open(broken);
    try {
      const now = new Date().toISOString();
      db.prepare(`INSERT INTO payment_orders
        (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
        VALUES ('order-broken', NULL, '1m', 1, 4900, 'invoice', 'SR-BROKEN', 'paid', ?, ?)`)
        .run(now, new Date(Date.now() + 86_400_000).toISOString());
      db.exec("UPDATE schema_meta SET value = '3' WHERE key = 'schema_version'");
      db.exec('ALTER TABLE subscriptions DROP COLUMN status_seq');
      db.exec('DROP TABLE webhook_outbox_retries');
      db.exec('CREATE TABLE webhook_outbox_retries (id TEXT PRIMARY KEY)');
    } finally { db.close(); }
  }
  const brokenRun = await startExpectFailure(broken);
  check('6: starten avbryts när migreringen inte kan slutföras', brokenRun.code !== 0,
    JSON.stringify(brokenRun.output.slice(-400)));
  check('6: felet pekar på den felaktiga tabellen',
    /webhook_outbox_retries/.test(brokenRun.output), brokenRun.output.slice(-400));
  {
    const db = new DatabaseSync(dbPathOf(broken), { readOnly: true });
    try {
      check('6: versionen är kvar på 3',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '3');
      check('6: ordern finns kvar',
        one(db, "SELECT COUNT(*) AS n FROM payment_orders WHERE id = 'order-broken'")?.n === 1);
      check('6: foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
    } finally { db.close(); }
  }

  // Efter att hindret rättats kan samma databas migreras färdigt.
  {
    const db = open(broken);
    try { db.exec('DROP TABLE webhook_outbox_retries'); } finally { db.close(); }
  }
  app = await start('avbruten-ratad', broken);
  check('6: servern startar när hindret är borta', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
  {
    const db = open(broken);
    try {
      check('6: versionen blev 5 efter den lyckade körningen',
        one(db, "SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
      check('6: status_seq lades till',
        all(db, 'PRAGMA table_info(subscriptions)').some((c) => c.name === 'status_seq'));
      check('6: retry-tabellen har rätt kolumner',
        ['outbox_id', 'admin_user_id', 'result', 'reason']
          .every((name) => all(db, 'PRAGMA table_info(webhook_outbox_retries)').some((c) => c.name === name)));
      check('6: ordern är orörd',
        one(db, "SELECT status FROM payment_orders WHERE id = 'order-broken'")?.status === 'paid');
      check('6: foreign_key_check är tom', all(db, 'PRAGMA foreign_key_check').length === 0);
    } finally { db.close(); }
  }
  app = await start('avbruten-igen', broken);
  check('6: andra starten efter migreringen lyckas', (await fetch(`${app.base}/api/health`)).ok);
  await app.stop();
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
