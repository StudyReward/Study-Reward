#!/usr/bin/env node
// H3.7.03: migrationen av webhook_outbox.discarded_at.
//
// Testet arbetar på en isolerad databas i TMPDIR och öppnar den i nya
// processer, så att db.mjs verkligen kör sin migrering från början varje gång.
//
// Bevisar:
//  - en ny databas får kolumnen och schema_version 5,
//  - en databas utan kolumnen (som en äldre v5-databas) får den tillbaka vid
//    start, utan att någon rad ändras eller försvinner,
//  - en andra start är idempotent (samma kolumner, samma rader, samma version),
//  - en kastad rad behåller dead_letter_at och får discarded_at = NULL tills
//    någon kastar den.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-outbox-migration-'));
const DATA_DIR = path.join(WORK, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });

const runChild = (source) => {
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', source], {
    cwd: ROOT,
    encoding: 'utf8',
    timeout: 60_000,
    env: {
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      LANG: process.env.LANG,
      NODE_ENV: 'test',
      DATA_DIR,
      TMPDIR: os.tmpdir(),
      REQUIRE_EMAIL_VERIFICATION: '',
      RESEND_API_KEY: '',
    },
  });
  let parsed = null;
  try { parsed = JSON.parse(String(result.stdout).trim().split('\n').pop()); } catch { parsed = null; }
  return { status: result.status, stdout: String(result.stdout), stderr: String(result.stderr), parsed };
};

const OPEN_AND_REPORT = `
  const { db } = await import('./server/db.mjs');
  const columns = db.prepare('PRAGMA table_info(webhook_outbox)').all().map((c) => c.name).sort();
  const row = db.prepare("SELECT id, dead_letter_at, discarded_at, payload FROM webhook_outbox WHERE id = 'ob_mig'").get() ?? null;
  const total = db.prepare('SELECT COUNT(*) AS n FROM webhook_outbox').get().n;
  const version = db.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get().value;
  console.log(JSON.stringify({ columns, row, total, version }));
  db.close();
`;

try {
  // --------------------------------------------------------- 1. ny databas
  const created = runChild(`
    const { db } = await import('./server/db.mjs');
    const ts = new Date().toISOString();
    db.prepare("INSERT INTO users (id, email, password_hash, role, created_at) VALUES ('user_mig', 'mig@example.test', 'x', 'parent', ?)").run(ts);
    db.prepare(\`INSERT INTO webhook_outbox
      (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts,
        next_attempt_at, last_error, subscription_id, seq, dead_letter_at)
      VALUES ('ob_mig', 'user_mig', 'subscription.paused', 'subscription.paused:sub_mig:1',
        '{"subscription":{"id":"sub_mig","status":"paused"}}', ?, NULL, 3, NULL, 'HTTP 400', 'sub_mig', 1, ?)\`)
      .run(ts, ts);
    const columns = db.prepare('PRAGMA table_info(webhook_outbox)').all().map((c) => c.name).sort();
    const version = db.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get().value;
    console.log(JSON.stringify({ columns, version }));
    db.close();
  `);
  check('ny databas öppnas', created.status === 0, created.stderr.slice(-600));
  check('ny databas har discarded_at', created.parsed?.columns?.includes('discarded_at') === true,
    JSON.stringify(created.parsed?.columns));
  check('schema_version är 5 (oförändrad av den additiva kolumnen)',
    String(created.parsed?.version) === '5', String(created.parsed?.version));

  // ------------------------------- 2. simulera en äldre databas utan kolumnen
  // SQLite kan inte alltid DROP COLUMN på en tabell med kommentarer i sin
  // deklaration. Testet bygger därför om tabellen utan kolumnen, vilket ger
  // exakt samma läge som en databas skapad före H3.7.02.
  const dropped = runChild(`
    const { DatabaseSync } = await import('node:sqlite');
    const db = new DatabaseSync(process.env.DATA_DIR + '/studyreward.db');
    const all = db.prepare('PRAGMA table_info(webhook_outbox)').all();
    const keep = all.filter((c) => c.name !== 'discarded_at');
    const names = keep.map((c) => '\"' + c.name + '\"').join(', ');
    const defs = keep.map((c) => '\"' + c.name + '\" ' + (c.type || '')).join(', ');
    db.exec('CREATE TABLE webhook_outbox_old (' + defs + ')');
    db.exec('INSERT INTO webhook_outbox_old (' + names + ') SELECT ' + names + ' FROM webhook_outbox');
    db.exec('DROP TABLE webhook_outbox');
    db.exec('ALTER TABLE webhook_outbox_old RENAME TO webhook_outbox');
    const columns = db.prepare('PRAGMA table_info(webhook_outbox)').all().map((c) => c.name);
    db.close();
    console.log(JSON.stringify({ columns }));
  `);
  check('testet kan ta bort kolumnen för att likna en äldre databas',
    dropped.status === 0 && !dropped.parsed?.columns?.includes('discarded_at'),
    `${dropped.status}: ${dropped.stderr.slice(-400)}`);

  // ------------------------------------------------- 3. migreringen lägger till
  const reopened = runChild(OPEN_AND_REPORT);
  check('migreringen lägger tillbaka discarded_at', reopened.status === 0
    && reopened.parsed?.columns?.includes('discarded_at'), reopened.stderr.slice(-600));
  check('inga rader försvann', reopened.parsed?.total === 1, String(reopened.parsed?.total));
  check('dead-letter-raden är orörd',
    reopened.parsed?.row?.id === 'ob_mig'
    && Boolean(reopened.parsed?.row?.dead_letter_at)
    && reopened.parsed?.row?.discarded_at === null,
    JSON.stringify(reopened.parsed?.row));
  check('payloaden är oförändrad',
    String(reopened.parsed?.row?.payload).includes('"sub_mig"'), String(reopened.parsed?.row?.payload));
  check('versionen är fortfarande 5', String(reopened.parsed?.version) === '5', String(reopened.parsed?.version));

  // ------------------------------------------------ 4. idempotent andra start
  const second = runChild(OPEN_AND_REPORT);
  check('en andra start ändrar ingenting', second.status === 0
    && JSON.stringify(second.parsed?.columns) === JSON.stringify(reopened.parsed?.columns)
    && second.parsed?.total === 1
    && String(second.parsed?.version) === '5', JSON.stringify(second.parsed));
  check('kolumnen läggs inte till två gånger',
    (second.parsed?.columns ?? []).filter((name) => name === 'discarded_at').length === 1,
    JSON.stringify(second.parsed?.columns));

  // ------------------------------- 5. kastning fungerar på den migrerade raden
  const discarded = runChild(`
    const { discardOutboxRow } = await import('./server/outbox.mjs');
    const result = discardOutboxRow('ob_mig', 'admin_mig', 'migreringstest');
    const { db } = await import('./server/db.mjs');
    const row = db.prepare("SELECT sent_at, discarded_at FROM webhook_outbox WHERE id = 'ob_mig'").get();
    const audit = db.prepare("SELECT result FROM webhook_outbox_retries WHERE outbox_id = 'ob_mig'").all();
    console.log(JSON.stringify({ result: result.reason ?? 'ok', row, audit }));
    db.close();
  `);
  check('den migrerade raden kan kastas', discarded.status === 0
    && discarded.parsed?.row?.sent_at === null
    && Boolean(discarded.parsed?.row?.discarded_at), discarded.stderr.slice(-600));
  check('kastningen audit-loggas efter migreringen',
    (discarded.parsed?.audit ?? []).some((row) => row.result === 'discarded'),
    JSON.stringify(discarded.parsed?.audit));
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
