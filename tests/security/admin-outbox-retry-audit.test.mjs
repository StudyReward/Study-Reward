#!/usr/bin/env node
// Regressionstest för H3.3 (F-7/F-9): admin-omkörning ska audit-loggas,
// inaktuella rader ska avvisas och listan ska gå att bläddra i med cursor.
//
// Bara admin får åtkomst. Listan innehåller leveransmetadata – aldrig payload,
// e-post eller användar-id.
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const messages = [];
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
      send(200, { id: 'app_audit', name: 'StudyReward', uid: 'studyreward_audit' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let parsed = {};
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      messages.push({ eventType: parsed.eventType, subscriptionId: parsed.payload?.subscription?.id });
      send(200, { id: `msg_${messages.length}`, eventType: parsed.eventType, payload: parsed.payload, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'admin-retry-audit',
  env: {
    SVIX_API_KEY: 'test_key',
    SVIX_SERVER_URL: `http://127.0.0.1:${svixPort}`,
    OUTBOX_RETRY_BASE_MS: '150',
  },
});

const write = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};
const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const waitFor = async (predicate, timeoutMs = 6000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return false;
};
const insertOutbox = ({ id, subscriptionId, eventType, status, seq, sentAt = null, deadAt = null }) =>
  write(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts, subscription_id, seq, dead_letter_at, last_error)
    VALUES (?, ?, ?, ?, ?, ?, ?, 3, ?, ?, ?, 'HTTP 400')`,
  id, 'user_fixture', eventType, `${eventType}:${subscriptionId}:${status}:${seq}`,
  JSON.stringify({ subscription: { id: subscriptionId, status } }),
  new Date().toISOString(), sentAt, subscriptionId, seq, deadAt);

try {
  const adminRegistration = await app.register({ client: app.client(), name: 'Auditadmin', password: PASSWORD });
  const adminApi = adminRegistration.api;
  const admin = adminRegistration.result.body.user;
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.id);
  write(`INSERT INTO subscriptions
    (id, user_id, plan_id, months, price_ore, source, status, starts_at, expires_at, created_at)
    VALUES ('sub_audit', ?, '1m', 1, 4900, 'stripe', 'paused', ?, ?, ?)`,
  admin.id, '2026-01-01T00:00:00.000Z', '2027-01-01T00:00:00.000Z', new Date().toISOString());

  const parent = await app.register({ client: app.client(), name: 'Vanlig', password: PASSWORD });
  const forbidden = await parent.api.get('/api/admin/webhook-outbox');
  check('en vanlig användare nekas listan', forbidden.status === 403, JSON.stringify(forbidden.body));

  // ------------------------------------------ 1. säker omkörning audit-loggas
  insertOutbox({ id: 'ob_audit', subscriptionId: 'sub_audit', eventType: 'subscription.paused', status: 'paused', seq: 500, deadAt: new Date().toISOString() });
  const retry = await adminApi.post('/api/admin/webhook-outbox/ob_audit/retry');
  check('1: omkörningen accepteras', retry.status === 202, JSON.stringify(retry.body));
  check('1: händelsen levereras', await waitFor(() => messages.some((m) => m.subscriptionId === 'sub_audit')),
    JSON.stringify(messages));
  const audit = one("SELECT admin_user_id, outbox_id, event_type, previous_attempts, previous_dead_letter_at, result FROM webhook_outbox_retries WHERE outbox_id = 'ob_audit' ORDER BY created_at DESC LIMIT 1");
  check('1: auditraden har admin, event och tidigare läge',
    audit?.admin_user_id === admin.id && audit?.outbox_id === 'ob_audit'
    && audit?.event_type === 'subscription.paused' && audit?.previous_attempts === 3
    && Boolean(audit?.previous_dead_letter_at) && audit?.result === 'retried', JSON.stringify(audit));

  const again = await adminApi.post('/api/admin/webhook-outbox/ob_audit/retry');
  check('1: andra omkörningen är idempotent', again.status === 200 && again.body?.alreadySent === true,
    JSON.stringify(again.body));
  const againAudit = one("SELECT result FROM webhook_outbox_retries WHERE outbox_id = 'ob_audit' ORDER BY created_at DESC LIMIT 1");
  check('1: även idempotent omkörning audit-loggas', againAudit?.result === 'already_sent', JSON.stringify(againAudit));

  // ------------------------- 2. gammal rad avvisas när en nyare levererats
  insertOutbox({ id: 'ob_old', subscriptionId: 'sub_audit', eventType: 'subscription.paused', status: 'paused', seq: 400, deadAt: new Date().toISOString() });
  insertOutbox({ id: 'ob_new', subscriptionId: 'sub_audit', eventType: 'subscription.revoked', status: 'revoked', seq: 401, sentAt: new Date().toISOString() });
  const rejected = await adminApi.post('/api/admin/webhook-outbox/ob_old/retry');
  check('2: gammal rad avvisas med 409', rejected.status === 409, JSON.stringify(rejected.body));
  check('2: felet är NEWER_EVENT_DELIVERED',
    rejected.body?.error?.code === 'NEWER_EVENT_DELIVERED', JSON.stringify(rejected.body));
  check('2: svaret beskriver den nyare händelsen',
    rejected.body?.newerEventType === 'subscription.revoked', JSON.stringify(rejected.body));
  const rejectedAudit = one("SELECT result, reason FROM webhook_outbox_retries WHERE outbox_id = 'ob_old' ORDER BY created_at DESC LIMIT 1");
  check('2: avvisningen audit-loggas',
    rejectedAudit?.result === 'rejected' && rejectedAudit?.reason === 'NEWER_EVENT_DELIVERED',
    JSON.stringify(rejectedAudit));

  // ------------------------------- 3. inaktuell rad avvisas med förklaring
  write("UPDATE subscriptions SET status = 'active' WHERE id = 'sub_audit'");
  insertOutbox({ id: 'ob_stale', subscriptionId: 'sub_audit', eventType: 'subscription.paused', status: 'paused', seq: 600, deadAt: new Date().toISOString() });
  const stale = await adminApi.post('/api/admin/webhook-outbox/ob_stale/retry');
  check('3: inaktuell rad avvisas med 409', stale.status === 409, JSON.stringify(stale.body));
  check('3: felet är STALE_EVENT', stale.body?.error?.code === 'STALE_EVENT', JSON.stringify(stale.body));
  check('3: båda statusarna visas',
    stale.body?.currentStatus === 'active' && stale.body?.eventStatus === 'paused', JSON.stringify(stale.body));

  // ------------------------------------------------------- 4. pagination
  for (let index = 0; index < 5; index += 1) {
    insertOutbox({
      id: `ob_page_${index}`, subscriptionId: 'sub_page', eventType: 'subscription.paused',
      status: 'paused', seq: 900 + index, deadAt: new Date().toISOString(),
    });
  }
  const page1 = await adminApi.get('/api/admin/webhook-outbox?limit=2');
  check('4: första sidan har två rader', page1.status === 200 && page1.body?.events?.length === 2,
    JSON.stringify(page1.body?.events?.length));
  check('4: sidan är sorterad fallande', page1.body?.events?.[0]?.seq > page1.body?.events?.[1]?.seq,
    JSON.stringify(page1.body?.events?.map((e) => e.seq)));
  check('4: nästa cursor är sista radens seq',
    page1.body?.nextCursor === page1.body?.events?.[1]?.seq, JSON.stringify(page1.body?.nextCursor));

  const page2 = await adminApi.get(`/api/admin/webhook-outbox?limit=2&cursor=${page1.body?.nextCursor}`);
  check('4: andra sidan fortsätter utan överlapp',
    page2.status === 200 && page2.body?.events?.length === 2
    && page2.body.events.every((event) => event.seq < page1.body.nextCursor),
    JSON.stringify(page2.body?.events?.map((e) => e.seq)));
  const seen = new Set([...page1.body.events, ...(page2.body?.events ?? [])].map((event) => event.id));
  check('4: inga dubbletter mellan sidorna', seen.size === 4, String(seen.size));

  const badCursor = await adminApi.get('/api/admin/webhook-outbox?cursor=abc');
  check('4: ogiltig cursor avvisas', badCursor.status === 400, JSON.stringify(badCursor.body));
  const badLimit = await adminApi.get('/api/admin/webhook-outbox?limit=0');
  check('4: ogiltig limit avvisas', badLimit.status === 400, JSON.stringify(badLimit.body));

  // ----------------------------------------- 5. inga känsliga fält i listan
  const list = await adminApi.get('/api/admin/webhook-outbox?limit=100');
  const serialized = JSON.stringify(list.body);
  check('5: listan läcker inte admin-id', !serialized.includes(admin.id), serialized.slice(0, 400));
  check('5: listan läcker inte e-post', !serialized.includes(admin.email), serialized.slice(0, 400));
  check('5: listan innehåller ingen payload', !serialized.includes('"payload"'), serialized.slice(0, 400));
  check('5: listan visar dead-letter-räknaren', list.body?.deadLetters >= 1, JSON.stringify(list.body?.deadLetters));
} finally {
  await app.stop();
  await new Promise((resolve) => svixServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
