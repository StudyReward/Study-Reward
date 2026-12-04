#!/usr/bin/env node
// Regressionstest för H3.2 (Y-06): dead-letter, manuell omkörning och fortsatt
// retry för tillfälliga fel.
//
// En lokal Svix-attrapp svarar 400 (permanent), 500 (tillfälligt) eller 200.
// Permanenta 4xx ska efter tre försök bli dead-letter, aldrig räknas som
// levererade och aldrig raderas. 429/5xx ska fortsätta retryas. En manuell
// omkörning ska vara idempotent och behålla försökshistoriken.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { freePort, check, summary } from '../support/server-harness.mjs';

let mode = 'ok';
let deliveries = 0;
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
      send(200, { id: 'app_dead', name: 'StudyReward', uid: 'studyreward_dead' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      if (mode === 'permanent') { send(400, { code: 'bad_request', detail: 'permanent' }); return; }
      if (mode === 'transient') { send(500, { code: 'internal_error', detail: 'tillfälligt' }); return; }
      if (mode === 'rate') { send(429, { code: 'rate_limited', detail: 'för många' }); return; }
      deliveries += 1;
      send(200, { id: `msg_${deliveries}`, eventType: 'x', payload: {}, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-outbox-dead-'));
process.env.DATA_DIR = path.join(root, 'data');
process.env.NODE_ENV = 'test';
process.env.SVIX_API_KEY = 'test_key';
process.env.SVIX_SERVER_URL = `http://127.0.0.1:${svixPort}`;
process.env.OUTBOX_RETRY_BASE_MS = '1';

const { db } = await import('../../server/db.mjs');
const {
  enqueueSubscriptionEvent, flushOutbox, pendingOutboxRows, deadLetterOutboxRows,
  retryOutboxRow, MAX_PERMANENT_ATTEMPTS,
} = await import('../../server/outbox.mjs');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const one = (sql, ...params) => db.prepare(sql).get(...params) ?? null;
const fake = (id) => ({
  id, user_id: `user_${id}`, plan_id: '1m', months: 1, source: 'stripe',
  starts_at: '2026-01-01T00:00:00.000Z', expires_at: '2026-02-01T00:00:00.000Z',
  status: 'active', status_updated_at: '2026-01-01T00:00:00.000Z', created_at: '2026-01-01T00:00:00.000Z',
});

const flushWithBackoff = async (times) => {
  for (let i = 0; i < times; i += 1) {
    await flushOutbox();
    await sleep(15);
  }
};

try {
  // -------------------------------------- 1. permanent 4xx blir dead-letter
  mode = 'permanent';
  check('händelsen köas', enqueueSubscriptionEvent(fake('dead_1'), 'subscription.activated') === true);
  await flushWithBackoff(MAX_PERMANENT_ATTEMPTS);
  const dead = one("SELECT * FROM webhook_outbox WHERE subscription_id = 'dead_1'");
  check(`raden är dead-letter efter ${MAX_PERMANENT_ATTEMPTS} försök`,
    Boolean(dead?.dead_letter_at), JSON.stringify(dead));
  check('försöksantalet och felet är kvar',
    dead?.attempts === MAX_PERMANENT_ATTEMPTS && Boolean(dead?.last_error), JSON.stringify(dead));
  check('dead-letter räknas inte som köbar', pendingOutboxRows() === 0, String(pendingOutboxRows()));
  check('dead-letter räknas separat', deadLetterOutboxRows() === 1, String(deadLetterOutboxRows()));
  const before = await flushOutbox();
  check('dead-letter skickas inte automatiskt igen', before.sent === 0 && deliveries === 0,
    JSON.stringify({ before, deliveries }));

  // --------------------------------- 2. manuell omkörning är idempotent
  mode = 'ok';
  const retried = retryOutboxRow(dead.id);
  check('raden kan köas om manuellt', retried.ok === true && retried.alreadySent === false);
  check('dead-letter-markeringen togs bort', deadLetterOutboxRows() === 0);
  check('raden är köbar igen', pendingOutboxRows() === 1);
  const sent = await flushOutbox();
  check('den manuella omkörningen levererar', sent.sent === 1 && deliveries === 1,
    JSON.stringify({ sent, deliveries }));
  const delivered = one('SELECT * FROM webhook_outbox WHERE id = ?', dead.id);
  check('raden är markerad som skickad', Boolean(delivered?.sent_at));
  check('försökshistoriken behölls', delivered?.attempts === MAX_PERMANENT_ATTEMPTS + 1,
    String(delivered?.attempts));
  const again = retryOutboxRow(dead.id);
  check('omkörning av en levererad rad är idempotent', again.ok === true && again.alreadySent === true);
  await flushOutbox();
  check('ingen dubblett skickades', deliveries === 1, String(deliveries));

  // ------------------------------- 3. 5xx och 429 dead-letter inte
  mode = 'transient';
  enqueueSubscriptionEvent(fake('transient_1'), 'subscription.paused');
  await flushWithBackoff(4);
  const transient = one("SELECT * FROM webhook_outbox WHERE subscription_id = 'transient_1'");
  check('ett 5xx-fel dead-letter inte', !transient?.dead_letter_at, JSON.stringify(transient));
  check('ett 5xx-fel ligger kvar för retry', pendingOutboxRows() === 1, String(pendingOutboxRows()));

  mode = 'rate';
  enqueueSubscriptionEvent(fake('rate_1'), 'subscription.resumed');
  await flushWithBackoff(4);
  const rate = one("SELECT * FROM webhook_outbox WHERE subscription_id = 'rate_1'");
  check('ett 429-fel dead-letter inte', !rate?.dead_letter_at, JSON.stringify(rate));
  check('ett 429-fel ligger kvar för retry', pendingOutboxRows() === 2, String(pendingOutboxRows()));

  mode = 'ok';
  let sentAfterRecovery = 0;
  for (let i = 0; i < 5 && pendingOutboxRows() > 0; i += 1) {
    await sleep(20);
    sentAfterRecovery += (await flushOutbox()).sent;
  }
  check('båda de tillfälliga felen levereras när tjänsten svarar igen',
    sentAfterRecovery === 2 && deliveries === 3, JSON.stringify({ sentAfterRecovery, deliveries }));
} finally {
  db.close();
  await new Promise((resolve) => svixServer.close(resolve));
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
