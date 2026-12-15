#!/usr/bin/env node
// Regressionstest för H3.2 (Y-06): operatörsvyn för webhook-outboxen.
//
// Bara administratörer får lista och köa om dead-letter-rader. Listan får inte
// läcka payload, e-post eller användar-id. En manuell omkörning levererar
// raden en gång; en andra omkörning av en redan levererad rad är idempotent.
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const SECRET_EMAIL = 'hemlig-agare@example.test';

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
      send(200, { id: 'app_admin_outbox', name: 'StudyReward', uid: 'studyreward_admin_outbox' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let parsed = {};
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      messages.push({ eventType: parsed.eventType, payload: parsed.payload });
      send(200, { id: `msg_${messages.length}`, eventType: parsed.eventType, payload: parsed.payload, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'admin-outbox',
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
const pausedMessages = () => messages.filter((message) => message.eventType === 'subscription.paused'
  && message.payload?.subscription?.id === 'sub_admin');
const waitFor = async (predicate, timeoutMs = 6000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return false;
};

try {
  const adminRegistration = await app.register({ client: app.client(), name: 'Outboxadmin', password: PASSWORD });
  const adminApi = adminRegistration.api;
  const adminId = adminRegistration.result.body.user.id;
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", adminId);

  const parentRegistration = await app.register({ client: app.client(), name: 'Vanlig igen', password: PASSWORD });
  const parentApi = parentRegistration.api;
  const parentId = parentRegistration.result.body.user.id;

  const now = new Date().toISOString();
  write(`INSERT INTO webhook_outbox
    (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts,
      next_attempt_at, last_error, subscription_id, seq, dead_letter_at)
    VALUES ('ob_admin_1', ?, 'subscription.paused', 'subscription.paused:sub_admin:1',
      ?, ?, NULL, 3, NULL, 'HTTP 400', 'sub_admin', 900, ?)`,
  parentId, JSON.stringify({ user: { id: parentId, email: SECRET_EMAIL }, subscription: { id: 'sub_admin' } }),
  now, now);

  const forbiddenList = await parentApi.get('/api/admin/webhook-outbox');
  check('en vanlig användare får inte lista outboxen', forbiddenList.status === 403,
    JSON.stringify(forbiddenList.body));
  const forbiddenRetry = await parentApi.post('/api/admin/webhook-outbox/ob_admin_1/retry');
  check('en vanlig användare får inte köa om en rad', forbiddenRetry.status === 403,
    JSON.stringify(forbiddenRetry.body));

  const list = await adminApi.get('/api/admin/webhook-outbox');
  check('administratören får listan', list.status === 200, JSON.stringify(list.body));
  check('dead-letter-räknaren syns', list.body?.deadLetters === 1 && list.body?.pending === 0,
    JSON.stringify(list.body));
  const row = list.body?.events?.find((event) => event.id === 'ob_admin_1');
  check('raden syns med fel och försöksantal',
    row?.attempts === 3 && row?.last_error === 'HTTP 400' && Boolean(row?.dead_letter_at),
    JSON.stringify(row));
  const serialized = JSON.stringify(list.body);
  check('listan läcker inte payload eller e-post', !serialized.includes(SECRET_EMAIL), serialized);
  check('listan läcker inte användar-id', !serialized.includes(parentId), serialized);

  const retry = await adminApi.post('/api/admin/webhook-outbox/ob_admin_1/retry');
  check('administratören kan köa om raden', retry.status === 202, JSON.stringify(retry.body));
  check('raden levereras', await waitFor(() => pausedMessages().length === 1), JSON.stringify(messages));
  check('rätt händelse levererades', pausedMessages()[0]?.eventType === 'subscription.paused');
  check('raden är markerad som skickad',
    Boolean(one("SELECT sent_at FROM webhook_outbox WHERE id = 'ob_admin_1'")?.sent_at));
  check('dead-letter-markeringen togs bort',
    one("SELECT dead_letter_at FROM webhook_outbox WHERE id = 'ob_admin_1'")?.dead_letter_at === null);

  const retryAgain = await adminApi.post('/api/admin/webhook-outbox/ob_admin_1/retry');
  check('omkörning av en levererad rad är idempotent',
    retryAgain.status === 200 && retryAgain.body?.alreadySent === true, JSON.stringify(retryAgain.body));
  await new Promise((resolve) => setTimeout(resolve, 250));
  check('ingen dubblett levererades', pausedMessages().length === 1, JSON.stringify(messages));
} finally {
  await app.stop();
  await new Promise((resolve) => svixServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
