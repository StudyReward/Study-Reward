#!/usr/bin/env node
// Regressionstest för H3.2 (Y-08): stabil leveransordning när flera händelser
// skapas i samma millisekund.
//
// Outboxen får en global monoton sekvens. Testet skriver tre händelser för
// samma period med identisk created_at och kontrollerar att de levereras i
// insättningsordningen (paused, resumed, revoked) – en per flush, eftersom en
// senare rad inte får gå före en tidigare osänd rad för samma period. Det
// kontrollerar också att en rad som väntar på backoff inte blockerar en annan
// periods händelser.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { freePort, check, summary } from '../support/server-harness.mjs';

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
      send(200, { id: 'app_order', name: 'StudyReward', uid: 'studyreward_order' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let parsed = {};
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      delivered.push({ eventType: parsed.eventType, subscriptionId: parsed.payload?.subscription?.id });
      send(200, { id: `msg_${delivered.length}`, eventType: parsed.eventType, payload: parsed.payload, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-outbox-order-'));
process.env.DATA_DIR = path.join(root, 'data');
process.env.NODE_ENV = 'test';
process.env.SVIX_API_KEY = 'test_key';
process.env.SVIX_SERVER_URL = `http://127.0.0.1:${svixPort}`;
process.env.OUTBOX_RETRY_BASE_MS = '1';

const { db } = await import('../../server/db.mjs');
const { enqueueSubscriptionEvent, flushOutbox } = await import('../../server/outbox.mjs');

const fake = (id, status) => ({
  id, user_id: `user_${id}`, plan_id: '1m', months: 1, source: 'stripe',
  starts_at: '2026-01-01T00:00:00.000Z', expires_at: '2026-02-01T00:00:00.000Z',
  status, status_updated_at: '2026-01-01T00:00:00.000Z', created_at: '2026-01-01T00:00:00.000Z',
});

try {
  // Samma status_updated_at för alla tre: dedupe-nycklarna skiljs bara av
  // händelsetypen, precis som vid tre snabba övergångar.
  check('paused köas', enqueueSubscriptionEvent(fake('same_ms', 'paused'), 'subscription.paused') === true);
  check('resumed köas', enqueueSubscriptionEvent(fake('same_ms', 'active'), 'subscription.resumed') === true);
  check('revoked köas', enqueueSubscriptionEvent(fake('same_ms', 'revoked'), 'subscription.revoked') === true);
  check('en annan period köas', enqueueSubscriptionEvent(fake('other_sub', 'paused'), 'subscription.paused') === true);

  // Tvinga identisk created_at, så bara sekvensen kan avgöra ordningen.
  db.prepare("UPDATE webhook_outbox SET created_at = '2026-01-01T00:00:00.000Z'").run();
  const seqs = db.prepare("SELECT event_type, seq FROM webhook_outbox WHERE subscription_id = 'same_ms' ORDER BY seq").all();
  check('sekvensen är monoton för samma period',
    seqs.length === 3 && seqs.every((row, index) => index === 0 || row.seq > seqs[index - 1].seq),
    JSON.stringify(seqs));

  // En period levereras stegvis: varje flush tar den tidigaste osända raden
  // för perioden. Att skicka alla tre på en gång vore precis den ordningsrisk
  // som F-3 tar bort, eftersom resumed/revoked då kunde gå före en paused som
  // ännu inte levererats.
  const first = await flushOutbox();
  check('första flushen tar en rad per period', first.sent === 2, JSON.stringify({ first, delivered }));
  await flushOutbox();
  await flushOutbox();
  const same = delivered.filter((item) => item.subscriptionId === 'same_ms').map((item) => item.eventType);
  check('samma periods händelser kommer i insättningsordningen',
    same.join(',') === 'subscription.paused,subscription.resumed,subscription.revoked',
    JSON.stringify(same));
  check('den andra perioden blockerades inte', delivered.some((item) => item.subscriptionId === 'other_sub'));

  // ---------------------- en rad i backoff blockerar inte andra perioder
  delivered.length = 0;
  enqueueSubscriptionEvent(fake('slow_sub', 'paused'), 'subscription.paused');
  enqueueSubscriptionEvent(fake('fast_sub', 'paused'), 'subscription.paused');
  db.prepare(`UPDATE webhook_outbox SET next_attempt_at = '2999-01-01T00:00:00.000Z'
    WHERE subscription_id = 'slow_sub'`).run();
  const second = await flushOutbox();
  check('den köbara perioden levereras trots att en annan väntar',
    second.sent === 1 && delivered.some((item) => item.subscriptionId === 'fast_sub'),
    JSON.stringify({ second, delivered }));
  check('den väntande raden skickades inte', !delivered.some((item) => item.subscriptionId === 'slow_sub'));
} finally {
  db.close();
  await new Promise((resolve) => svixServer.close(resolve));
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
