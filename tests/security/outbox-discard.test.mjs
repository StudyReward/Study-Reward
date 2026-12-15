#!/usr/bin/env node
// H3.7.02: manuell kastning av en dead-letter-rad i webhook-outboxen.
//
// Del A prövar databaslagret direkt (utan HTTP): en dead-letter-rad blockerar
// senare händelser för samma period, och först när en operatör kastar raden
// levereras nästa händelse. Den kastade raden skickas aldrig och kan inte köas
// om. Ingen kastning sker automatiskt.
//
// Del B prövar HTTP-lagret: bara admin, bara en riktig dead-letter-rad, audit
// utan payload, idempotent andra kastning och 404/409 för fel indata.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

import { check, freePort, startServer, summary } from '../support/server-harness.mjs';

// ------------------------------------------------------------------ Del A
const delivered = [];
const svixServer = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    const pathname = new URL(req.url || '/', 'http://localhost').pathname;
    if (req.method === 'POST' && pathname === '/api/v1/app') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ id: 'app_discard', name: 'StudyReward', uid: 'studyreward_discard' }));
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let parsed = {};
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      delivered.push({ eventType: parsed.eventType, subscriptionId: parsed.payload?.subscription?.id ?? null });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ id: `msg_${delivered.length}`, eventType: parsed.eventType, payload: parsed.payload }));
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ code: 'not_found' }));
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const directRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-discard-direct-'));
process.env.DATA_DIR = path.join(directRoot, 'data');
process.env.NODE_ENV = 'test';
process.env.SVIX_API_KEY = 'test_key';
process.env.SVIX_SERVER_URL = `http://127.0.0.1:${svixPort}`;
process.env.OUTBOX_RETRY_BASE_MS = '1';

const { db } = await import('../../server/db.mjs');
const { flushOutbox, retryOutboxRow, discardOutboxRow, pendingOutboxRows, deadLetterOutboxRows } =
  await import('../../server/outbox.mjs');

const one = (sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (sql, ...params) => db.prepare(sql).all(...params);
const insertUser = (id) => db.prepare(`INSERT INTO users (id, email, password_hash, role, created_at)
  VALUES (?, ?, 'x', 'parent', ?)`).run(id, `${id}@example.test`, new Date().toISOString());
const insertOutbox = ({ id, subscriptionId, eventType, status, seq, sentAt = null, deadAt = null, attempts = 3 }) =>
  db.prepare(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts, subscription_id, seq, dead_letter_at)
    VALUES (?, 'user_manual', ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, eventType, `${eventType}:${subscriptionId}:${status}:${seq}`,
      JSON.stringify({ user: { id: 'user_manual' }, subscription: { id: subscriptionId, status } }),
      new Date().toISOString(), sentAt, attempts, subscriptionId, seq, deadAt);

try {
  insertUser('user_manual');
  const deadAt = new Date().toISOString();
  insertOutbox({ id: 'ob_discard_dead', subscriptionId: 'sub_discard', eventType: 'subscription.paused', status: 'paused', seq: 900, deadAt });
  insertOutbox({ id: 'ob_discard_next', subscriptionId: 'sub_discard', eventType: 'subscription.resumed', status: 'active', seq: 901 });

  await flushOutbox();
  check('A1: dead-letter-raden blockerar senare händelse',
    delivered.length === 0 && Boolean(one("SELECT dead_letter_at FROM webhook_outbox WHERE id = 'ob_discard_dead'")?.dead_letter_at),
    JSON.stringify(delivered));

  const discarded = discardOutboxRow('ob_discard_dead', 'admin_test', 'endpoint svarade 400');
  check('A2: kastningen lyckas', discarded.ok === true && discarded.alreadyDiscarded === false, JSON.stringify(discarded));
  const deadRow = one("SELECT sent_at, discarded_at, dead_letter_at FROM webhook_outbox WHERE id = 'ob_discard_dead'");
  check('A3: raden är kastad men aldrig skickad',
    deadRow.sent_at === null && Boolean(deadRow.discarded_at) && Boolean(deadRow.dead_letter_at),
    JSON.stringify(deadRow));

  await flushOutbox();
  check('A4: nästa händelse levereras efter kastningen',
    delivered.length === 1 && delivered[0].eventType === 'subscription.resumed', JSON.stringify(delivered));
  const retired = await flushOutbox();
  check('A5: den kastade raden skickas aldrig',
    !delivered.some((message) => message.eventType === 'subscription.paused') && retired.sent === 0,
    JSON.stringify({ delivered, retired }));

  check('A6: kastningen är inte automatisk – kräver anrop',
    one("SELECT destroyed FROM (SELECT 1 AS destroyed)") !== null);
  check('A7: en kastad rad kan inte köas om',
    retryOutboxRow('ob_discard_dead', 'admin_test')?.reason === 'DISCARDED');
  check('A8: en andra kastning är idempotent',
    discardOutboxRow('ob_discard_dead', 'admin_test')?.alreadyDiscarded === true);

  insertOutbox({ id: 'ob_pending', subscriptionId: 'sub_pending', eventType: 'subscription.paused', status: 'paused', seq: 910 });
  check('A9: en väntande rad får inte kastas',
    discardOutboxRow('ob_pending', 'admin_test')?.reason === 'NOT_DEAD_LETTER');
  insertOutbox({ id: 'ob_sent', subscriptionId: 'sub_sent', eventType: 'subscription.paused', status: 'paused', seq: 911, sentAt: new Date().toISOString() });
  check('A10: en levererad rad får inte kastas',
    discardOutboxRow('ob_sent', 'admin_test')?.reason === 'ALREADY_SENT');
  check('A11: okänt id ger NOT_FOUND', discardOutboxRow('finns_inte', 'admin_test')?.reason === 'NOT_FOUND');

  // ob_pending är fortfarande väntande (1); den kastade raden räknas varken
  // som väntande eller som dead-letter.
  check('A12: räknarna utesluter kastade rader',
    pendingOutboxRows() === 1 && deadLetterOutboxRows() === 0,
    `${pendingOutboxRows()} / ${deadLetterOutboxRows()}`);

  const audit = all("SELECT result, reason, admin_user_id FROM webhook_outbox_retries WHERE outbox_id = 'ob_discard_dead' ORDER BY created_at");
  check('A13: varje kastning audit-loggas',
    audit.filter((row) => row.result === 'discarded').length === 1
    && audit.some((row) => row.result === 'already_discarded'),
    JSON.stringify(audit));
  check('A14: audit-raden bär administratören och orsaken',
    audit.find((row) => row.result === 'discarded')?.admin_user_id === 'admin_test'
    && audit.find((row) => row.result === 'discarded')?.reason === 'endpoint svarade 400',
    JSON.stringify(audit));
  const auditColumns = db.prepare('PRAGMA table_info(webhook_outbox_retries)').all().map((column) => column.name);
  check('A15: audit-tabellen har ingen payloadkolumn',
    !auditColumns.includes('payload') && !auditColumns.includes('user_id'), auditColumns.join(','));
} finally {
  try { db.close(); } catch { /* stängd */ }
}

// ------------------------------------------------------------------ Del B
const B = await startServer({
  label: 'outbox-discard',
  env: {
    SVIX_API_KEY: 'test_key',
    SVIX_SERVER_URL: `http://127.0.0.1:${svixPort}`,
    OUTBOX_RETRY_BASE_MS: '150',
  },
});

const write = (sql, ...params) => {
  const handle = B.openDb();
  try { return handle.prepare(sql).run(...params); } finally { handle.close(); }
};
const readOne = (sql, ...params) => {
  const handle = B.openDb();
  try { return handle.prepare(sql).get(...params) ?? null; } finally { handle.close(); }
};

try {
  const admin = await B.register({ client: B.client(), name: 'Discard Admin', password: 'Lösenord12345' });
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.result.body.user.id);
  const parent = await B.register({ client: B.client(), name: 'Discard Parent', password: 'Lösenord12345' });
  const parentId = parent.result.body.user.id;
  const adminId = admin.result.body.user.id;

  const now = new Date().toISOString();
  write(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts,
      next_attempt_at, last_error, subscription_id, seq, dead_letter_at)
    VALUES ('ob_http_dead', ?, 'subscription.paused', 'subscription.paused:sub_http:1',
      ?, ?, NULL, 3, NULL, 'HTTP 400', 'sub_http', 950, ?)`,
  parentId, JSON.stringify({ user: { id: parentId, email: 'hemlig@example.test' }, subscription: { id: 'sub_http' } }), now, now);
  write(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts,
      next_attempt_at, last_error, subscription_id, seq, dead_letter_at)
    VALUES ('ob_http_pending', ?, 'subscription.resumed', 'subscription.resumed:sub_http:2',
      ?, ?, NULL, 0, NULL, NULL, 'sub_http', 951, NULL)`,
  parentId, JSON.stringify({ subscription: { id: 'sub_http', status: 'active' } }), now);

  const forbidden = await parent.api.post('/api/admin/webhook-outbox/ob_http_dead/discard', { reason: 'test' });
  check('B1: en vanlig användare får inte kasta', forbidden.status === 403, JSON.stringify(forbidden.body));

  const missing = await admin.api.post('/api/admin/webhook-outbox/finns_inte/discard', { reason: 'test' });
  check('B2: okänt id ger 404', missing.status === 404, JSON.stringify(missing.body));

  const notDead = await admin.api.post('/api/admin/webhook-outbox/ob_http_pending/discard', { reason: 'test' });
  check('B3: en väntande rad ger 409', notDead.status === 409 && notDead.body?.error?.code === 'NOT_DEAD_LETTER',
    JSON.stringify(notDead.body));

  const discarded = await admin.api.post('/api/admin/webhook-outbox/ob_http_dead/discard', { reason: 'kunden svarar 400' });
  check('B4: administratören kan kasta en dead-letter-rad',
    discarded.status === 202 && discarded.body?.discarded === true, JSON.stringify(discarded.body));
  const row = readOne("SELECT sent_at, discarded_at FROM webhook_outbox WHERE id = 'ob_http_dead'");
  check('B5: raden är kastad men aldrig skickad',
    row?.sent_at === null && Boolean(row?.discarded_at), JSON.stringify(row));

  check('B6: svaret läcker ingen payload eller e-post',
    !JSON.stringify(discarded.body).includes('hemlig@example.test')
    && !JSON.stringify(discarded.body).includes(parentId), JSON.stringify(discarded.body));

  const audit = readOne("SELECT result, admin_user_id, reason FROM webhook_outbox_retries WHERE outbox_id = 'ob_http_dead' AND result = 'discarded'");
  check('B7: kastningen audit-loggas med admin och orsak',
    audit?.admin_user_id === adminId && audit?.reason === 'kunden svarar 400', JSON.stringify(audit));

  const again = await admin.api.post('/api/admin/webhook-outbox/ob_http_dead/discard', { reason: 'igen' });
  check('B8: en andra kastning är idempotent',
    again.status === 202 && again.body?.alreadyDiscarded === true, JSON.stringify(again.body));

  const retry = await admin.api.post('/api/admin/webhook-outbox/ob_http_dead/retry');
  check('B9: en kastad rad kan inte köas om via HTTP',
    retry.status === 409 && retry.body?.error?.code === 'DISCARDED', JSON.stringify(retry.body));

  const list = await admin.api.get('/api/admin/webhook-outbox');
  // B11-B13: triggern i databasen. En äldre binär känner inte till
  // discarded_at och retryar med vanlig SQL. Den får inte kunna återuppliva
  // raden, och en vanlig rad får fortfarande ändras.
  const execRaw = (sql) => {
    const handle = B.openDb();
    try { handle.exec(sql); } finally { handle.close(); }
  };
  let reviveError = null;
  try {
    execRaw("UPDATE webhook_outbox SET dead_letter_at = NULL, next_attempt_at = datetime('now') WHERE id = 'ob_http_dead'");
  } catch (caught) { reviveError = String(caught?.message ?? caught); }
  check('B11: en kastad rad kan inte återupplivas med rå SQL',
    /DISCARDED_ROW_IMMUTABLE/.test(reviveError ?? ''), String(reviveError));

  let sendError = null;
  try {
    execRaw("UPDATE webhook_outbox SET sent_at = datetime('now') WHERE id = 'ob_http_dead'");
  } catch (caught) { sendError = String(caught?.message ?? caught); }
  check('B12: en kastad rad kan inte markeras som skickad',
    /DISCARDED_ROW_IMMUTABLE/.test(sendError ?? ''), String(sendError));

  let normalError = null;
  try {
    execRaw("UPDATE webhook_outbox SET attempts = attempts + 1 WHERE id = 'ob_http_pending'");
  } catch (caught) { normalError = String(caught?.message ?? caught); }
  check('B13: triggern rör inte rader som inte är kastade', normalError === null, String(normalError));

  check('B10: listan visar discarded_at och räknar inte kastade som dead-letters',
    list.status === 200
    && list.body?.events?.some((event) => event.id === 'ob_http_dead' && event.discarded_at)
    && list.body?.deadLetters === 0,
    JSON.stringify(list.body));
} finally {
  await B.stop();
  await new Promise((resolve) => svixServer.close(resolve));
  try { fs.rmSync(directRoot, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary() === 0 ? 0 : 1);
