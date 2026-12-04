#!/usr/bin/env node
// Regressionstest för H3.3 (F-3/F-4/F-6): leveransordning per period, säker
// manuell omkörning och en dedupe-nyckel som skiljer verkliga övergångar åt.
//
// - En senare händelse får inte gå före en tidigare för samma period, även om
//   den tidigare ligger i backoff eller är dead-letter.
// - En annan periods händelser ska inte blockeras.
// - En gammal rad får inte köas om när en nyare redan levererats eller när
//   periodens nuvarande status skiljer sig från radens.
// - pause → resume → pause i samma millisekund blir tre distinkta rader.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { freePort, check, summary } from '../support/server-harness.mjs';

let failType = null;
let failSub = null;
let failStatus = 500;
const delivered = [];
const svixServer = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    const pathname = new URL(req.url || '/', 'http://localhost').pathname;
    if (req.method === 'POST' && pathname === '/api/v1/app') {
      send(200, { id: 'app_h33_order', name: 'StudyReward', uid: 'studyreward_h33_order' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let parsed = {};
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      const subId = parsed.payload?.subscription?.id ?? null;
      if (parsed.eventType === failType && (!failSub || failSub === subId)) {
        send(failStatus, { code: 'probe_fail', detail: 'probe' });
        return;
      }
      delivered.push({ eventType: parsed.eventType, subscriptionId: subId, status: parsed.payload?.subscription?.status });
      send(200, { id: `msg_${delivered.length}`, eventType: parsed.eventType, payload: parsed.payload, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h33-order-'));
process.env.DATA_DIR = path.join(root, 'data');
process.env.NODE_ENV = 'test';
process.env.SVIX_API_KEY = 'test_key';
process.env.SVIX_SERVER_URL = `http://127.0.0.1:${svixPort}`;
process.env.OUTBOX_RETRY_BASE_MS = '1';

const { db } = await import('../../server/db.mjs');
const { enqueueSubscriptionEvent, flushOutbox, retryOutboxRow } = await import('../../server/outbox.mjs');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reset = () => { delivered.length = 0; failType = null; failSub = null; failStatus = 500; };
const fake = (id, status, statusSeq) => ({
  id, user_id: `user_${id}`, plan_id: '1m', months: 1, source: 'stripe',
  starts_at: '2026-01-01T00:00:00.000Z', expires_at: '2027-01-01T00:00:00.000Z',
  status, status_seq: statusSeq, status_updated_at: '2026-01-01T00:00:00.000Z',
  created_at: '2026-01-01T00:00:00.000Z',
});
const one = (sql, ...params) => db.prepare(sql).get(...params) ?? null;
const all = (sql, ...params) => db.prepare(sql).all(...params);

const insertUser = (id) => db.prepare(`INSERT INTO users (id, email, password_hash, role, created_at)
  VALUES (?, ?, 'x', 'student', ?)`).run(id, `${id}@example.test`, new Date().toISOString());
const insertSubscription = (id, userId, status) => db.prepare(`INSERT INTO subscriptions
  (id, user_id, plan_id, months, price_ore, source, status, starts_at, expires_at, created_at)
  VALUES (?, ?, '1m', 1, 4900, 'stripe', ?, ?, ?, ?)`)
  .run(id, userId, status, '2026-01-01T00:00:00.000Z', '2027-01-01T00:00:00.000Z', new Date().toISOString());
const insertOutbox = ({ id, subscriptionId, eventType, status, seq, sentAt = null, deadAt = null, attempts = 3 }) =>
  db.prepare(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts, subscription_id, seq, dead_letter_at)
    VALUES (?, 'user_manual', ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, eventType, `${eventType}:${subscriptionId}:${status}:${seq}`,
      JSON.stringify({ subscription: { id: subscriptionId, status } }),
      new Date().toISOString(), sentAt, attempts, subscriptionId, seq, deadAt);

try {
  // ------------------------------- 1. misslyckad paused blockerar resumed
  reset();
  failType = 'subscription.paused';
  failStatus = 500;
  enqueueSubscriptionEvent(fake('sub_block', 'paused', 1), 'subscription.paused');
  enqueueSubscriptionEvent(fake('sub_block', 'active', 2), 'subscription.resumed');
  const first = await flushOutbox();
  check('1: resumed skickas inte när paused misslyckas', delivered.length === 0,
    JSON.stringify({ first, delivered }));
  check('1: paused ligger kvar osänd',
    one("SELECT sent_at FROM webhook_outbox WHERE subscription_id = 'sub_block' AND event_type = 'subscription.paused'")?.sent_at === null);

  reset();
  await flushOutbox();
  check('1: paused levereras först när tjänsten svarar', delivered.length === 1
    && delivered[0].eventType === 'subscription.paused', JSON.stringify(delivered));
  await flushOutbox();
  check('1: resumed levereras därefter', delivered.length === 2
    && delivered[1].eventType === 'subscription.resumed', JSON.stringify(delivered));

  // ---------------------- 2. en blockerande period stoppar inte en annan
  reset();
  failType = 'subscription.paused';
  failSub = 'sub_a';
  enqueueSubscriptionEvent(fake('sub_a', 'paused', 1), 'subscription.paused');
  enqueueSubscriptionEvent(fake('sub_b', 'paused', 1), 'subscription.paused');
  await flushOutbox();
  check('2: den andra perioden levereras', delivered.some((m) => m.subscriptionId === 'sub_b'),
    JSON.stringify(delivered));
  check('2: den blockerade perioden skickades inte', !delivered.some((m) => m.subscriptionId === 'sub_a'));

  // ------------------------- 3. dead-letter blockerar senare händelser
  reset();
  failType = 'subscription.paused';
  failSub = 'sub_dead';
  failStatus = 400;
  enqueueSubscriptionEvent(fake('sub_dead', 'paused', 1), 'subscription.paused');
  enqueueSubscriptionEvent(fake('sub_dead', 'revoked', 2), 'subscription.revoked');
  for (let i = 0; i < 3; i += 1) { await flushOutbox(); await sleep(10); }
  check('3: paused är dead-letter',
    Boolean(one("SELECT dead_letter_at FROM webhook_outbox WHERE subscription_id = 'sub_dead' AND event_type = 'subscription.paused'")?.dead_letter_at));
  reset();
  await flushOutbox();
  check('3: revoked skickas inte medan en tidigare rad är dead-letter',
    !delivered.some((m) => m.eventType === 'subscription.revoked'), JSON.stringify(delivered));
  const deadRow = one("SELECT id FROM webhook_outbox WHERE subscription_id = 'sub_dead' AND event_type = 'subscription.paused'");
  const safeRetry = retryOutboxRow(deadRow.id, 'admin_dead');
  check('3: säker omkörning tillåts när ingen nyare levererats', safeRetry.ok === true,
    JSON.stringify(safeRetry));
  await flushOutbox();
  await flushOutbox();
  check('3: efter omkörning kommer paused före revoked',
    delivered.map((m) => m.eventType).join(',') === 'subscription.paused,subscription.revoked',
    JSON.stringify(delivered));

  // ------------------- 4. omkörning avvisas när en nyare redan levererats
  reset();
  insertUser('user_manual');
  insertSubscription('sub_manual', 'user_manual', 'paused');
  insertOutbox({ id: 'ob_old', subscriptionId: 'sub_manual', eventType: 'subscription.paused', status: 'paused', seq: 10, deadAt: new Date().toISOString() });
  insertOutbox({ id: 'ob_new', subscriptionId: 'sub_manual', eventType: 'subscription.revoked', status: 'revoked', seq: 11, sentAt: new Date().toISOString() });
  const staleRetry = retryOutboxRow('ob_old', 'admin_stale');
  check('4: omkörning avvisas när en nyare levererats',
    staleRetry.ok === false && staleRetry.reason === 'NEWER_EVENT_DELIVERED', JSON.stringify(staleRetry));
  const staleAudit = one("SELECT result, reason, admin_user_id, previous_attempts FROM webhook_outbox_retries WHERE outbox_id = 'ob_old' ORDER BY created_at DESC LIMIT 1");
  check('4: avvisningen audit-loggas',
    staleAudit?.result === 'rejected' && staleAudit?.reason === 'NEWER_EVENT_DELIVERED'
    && staleAudit?.admin_user_id === 'admin_stale', JSON.stringify(staleAudit));

  // ------------------------------ 5. omkörning avvisas när läget är inaktuellt
  insertUser('user_stale');
  insertSubscription('sub_stale', 'user_stale', 'active');
  insertOutbox({ id: 'ob_stale', subscriptionId: 'sub_stale', eventType: 'subscription.paused', status: 'paused', seq: 20, deadAt: new Date().toISOString() });
  const oldRetry = retryOutboxRow('ob_stale', 'admin_old');
  check('5: gammal paused avvisas när perioden är aktiv',
    oldRetry.ok === false && oldRetry.reason === 'STALE_EVENT', JSON.stringify(oldRetry));
  check('5: felet visar båda statusarna',
    oldRetry.currentStatus === 'active' && oldRetry.eventStatus === 'paused', JSON.stringify(oldRetry));
  const oldAudit = one("SELECT result, reason FROM webhook_outbox_retries WHERE outbox_id = 'ob_stale' ORDER BY created_at DESC LIMIT 1");
  check('5: även den avvisningen audit-loggas', oldAudit?.result === 'rejected' && oldAudit?.reason === 'STALE_EVENT',
    JSON.stringify(oldAudit));

  // --------------------------------- 6. säker omkörning audit-loggas
  reset();
  insertUser('user_safe');
  insertSubscription('sub_safe', 'user_safe', 'paused');
  insertOutbox({ id: 'ob_safe', subscriptionId: 'sub_safe', eventType: 'subscription.paused', status: 'paused', seq: 30, deadAt: new Date().toISOString() });
  const retried = retryOutboxRow('ob_safe', 'admin_safe');
  check('6: aktuell rad får köas om', retried.ok === true && retried.alreadySent === false, JSON.stringify(retried));
  const retryAudit = one("SELECT result, admin_user_id, previous_dead_letter_at FROM webhook_outbox_retries WHERE outbox_id = 'ob_safe' ORDER BY created_at DESC LIMIT 1");
  check('6: omkörningen audit-loggas med admin och tidigare läge',
    retryAudit?.result === 'retried' && retryAudit?.admin_user_id === 'admin_safe'
    && Boolean(retryAudit?.previous_dead_letter_at), JSON.stringify(retryAudit));
  await flushOutbox();
  check('6: raden levereras', delivered.some((m) => m.subscriptionId === 'sub_safe'), JSON.stringify(delivered));

  // --------------------------- 7. dedupe-nyckeln skiljer övergångarna åt
  reset();
  check('7: första pausen köas', enqueueSubscriptionEvent(fake('sub_ms', 'paused', 1), 'subscription.paused') === true);
  check('7: resume köas', enqueueSubscriptionEvent(fake('sub_ms', 'active', 2), 'subscription.resumed') === true);
  check('7: andra pausen köas', enqueueSubscriptionEvent(fake('sub_ms', 'paused', 3), 'subscription.paused') === true);
  const rows = all("SELECT event_type, dedupe_key, seq FROM webhook_outbox WHERE subscription_id = 'sub_ms' ORDER BY seq");
  check('7: tre distinkta rader med samma tidsstämpel', rows.length === 3, JSON.stringify(rows));
  check('7: nycklarna är unika', new Set(rows.map((r) => r.dedupe_key)).size === 3, JSON.stringify(rows));
  check('7: samma övergång igen köas inte', enqueueSubscriptionEvent(fake('sub_ms', 'paused', 3), 'subscription.paused') === false);
  check('7: antalet rader är oförändrat',
    one("SELECT COUNT(*) AS n FROM webhook_outbox WHERE subscription_id = 'sub_ms'")?.n === 3);

  // --------------------------- 8. samtidig flush och manuell omkörning
  reset();
  insertUser('user_concurrent');
  insertSubscription('sub_concurrent', 'user_concurrent', 'paused');
  insertOutbox({ id: 'ob_concurrent', subscriptionId: 'sub_concurrent', eventType: 'subscription.paused', status: 'paused', seq: 40, deadAt: new Date().toISOString() });
  const inflight = flushOutbox();
  const during = retryOutboxRow('ob_concurrent', 'admin_concurrent');
  await inflight;
  await flushOutbox();
  await flushOutbox();
  check('8: omkörning under pågående flush kraschar inte', during.ok === true, JSON.stringify(during));
  check('8: raden levereras exakt en gång',
    delivered.filter((m) => m.subscriptionId === 'sub_concurrent').length === 1, JSON.stringify(delivered));
} finally {
  db.close();
  await new Promise((resolve) => svixServer.close(resolve));
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
