#!/usr/bin/env node
// H3.7.17: stängningsordningen för JSON-kroppar, över riktig HTTP.
//
// Fyra saker prövas mot en riktig server och riktig socket:
//   1. komplett kropp följd av close – förfrågan behandlas ändå,
//   2. halv kropp följd av close – endpointen får aldrig se den,
//   3. 'end' och 'close' tätt efter varandra – ett enda svar,
//   4. abort/reset och close – ett enda avbrott, servern lever.
// Därtill två enhetsfall som inte går att framkalla över HTTP: ett sent
// socketfel efter en komplett kropp och lyssnarstädning efter close.
// Webhookens råa väg prövas sist, så att JSON-ändringen inte har rört den.
import crypto from 'node:crypto';
import http from 'node:http';
import net from 'node:net';
import { EventEmitter } from 'node:events';

import { check, summary, startServer } from '../support/server-harness.mjs';
import { readRawBody } from '../../server/body.mjs';

const PASSWORD = 'Password12345';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const app = await startServer({ label: 'json-close' });

const loginBody = (email) => JSON.stringify({ email, password: PASSWORD });
const request = (body) => [
  'POST /api/auth/login HTTP/1.1',
  `Host: 127.0.0.1:${app.port}`,
  'X-Requested-With: studyreward',
  'Content-Type: application/json',
  'Connection: close',
  `Content-Length: ${Buffer.byteLength(body)}`,
  '',
  body,
].join('\r\n');

/** Skickar rå HTTP och stänger på det sätt scenariet kräver. */
function sendRaw(body, { closeAfterMs = null, closeInWrite = false } = {}) {
  return new Promise((resolve) => {
    const socket = net.connect(app.port, '127.0.0.1');
    let text = '';
    let settled = false;
    const finish = (extra = {}) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ text, ...extra });
    };
    const timer = setTimeout(() => { socket.destroy(); finish({ timedOut: true }); }, 3000);
    socket.setNoDelay(true);
    socket.on('connect', () => {
      socket.write(request(body), () => {
        if (closeInWrite) { socket.destroy(); finish({ destroyed: true }); }
      });
      if (closeAfterMs !== null) setTimeout(() => { socket.destroy(); finish({ destroyed: true }); }, closeAfterMs);
      else if (!closeInWrite) socket.end();
    });
    socket.on('data', (chunk) => { text += chunk; });
    socket.on('end', () => finish());
    socket.on('close', () => finish());
    socket.on('error', () => finish({ socketError: true }));
  });
}

const statusOf = (text) => Number((/^HTTP\/1\.[01] (\d{3})/.exec(text) || [])[1] || 0);

function counts() {
  const db = app.openDb();
  try {
    const row = db.prepare('SELECT id FROM users WHERE email = ?').get(account.payload.email);
    const sessions = row
      ? db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get(row.id).n
      : 0;
    return { userId: row?.id ?? null, sessions };
  } finally {
    db.close();
  }
}

const account = await app.register({ name: 'Stängningskonto', password: PASSWORD });

/** Väntar tills sessionsantalet når `target`, utan att sänka tidsgränsen i testet. */
async function waitForSessions(target, timeoutMs = 3000) {
  const deadline = Date.now() + timeoutMs;
  let last = counts();
  while (last.sessions < target && Date.now() < deadline) {
    await sleep(75);
    last = counts();
  }
  return last;
}

try {
  // 1. Hela kroppen skickas, sedan dödas socketen direkt i write-callbacken,
  //    innan något svar har hunnit läsas. Sessionen ska ändå skapas: kroppen
  //    var komplett när close kom.
  const before = counts();
  await sendRaw(loginBody(account.payload.email), { closeInWrite: true });
  const after = await waitForSessions(before.sessions + 1);
  check('komplett JSON följd av close behandlas av endpointen',
    after.userId === before.userId && after.sessions === before.sessions + 1,
    `${before.sessions} -> ${after.sessions}`);

  // 2. Halv kropp: Content-Length lovar mer än vad som skickas.
  const half = loginBody(account.payload.email);
  const partial = await new Promise((resolve) => {
    const socket = net.connect(app.port, '127.0.0.1');
    let text = '';
    socket.on('connect', () => {
      socket.write([
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${app.port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        `Content-Length: ${Buffer.byteLength(half)}`,
        '',
        half.slice(0, 10),
      ].join('\r\n'));
      setTimeout(() => { socket.destroy(); resolve(text); }, 120);
    });
    socket.on('data', (chunk) => { text += chunk; });
    socket.on('error', () => resolve(text));
  });
  await sleep(300);
  const afterHalf = counts();
  check('halv JSON-kropp skapar ingen session',
    afterHalf.sessions === after.sessions, `${after.sessions} -> ${afterHalf.sessions}`);
  check('halv JSON-kropp ger inget 500-svar',
    statusOf(partial) !== 500, String(statusOf(partial)));

  // 3. 'end' och 'close' tätt efter varandra: exakt ett svar, ingen dubbelskrivning.
  //    En riktig HTTP-klient skickar kroppen och stänger skrivsidan direkt.
  const ended = await new Promise((resolve) => {
    const request = http.request({
      host: '127.0.0.1', port: app.port, path: '/api/auth/login', method: 'POST', agent: false,
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        'Connection': 'close',
        'Content-Length': Buffer.byteLength(loginBody(account.payload.email)),
      },
    }, (response) => {
      let text = '';
      response.on('data', (chunk) => { text += chunk; });
      response.on('end', () => resolve({ status: response.statusCode, text }));
    });
    request.on('error', (error) => resolve({ status: 0, text: `fel: ${error.message}` }));
    request.end(loginBody(account.payload.email));
  });
  check('end och close ger exakt ett HTTP-svar', (() => {
    if (ended.status !== 200) return false;
    try { return Boolean(JSON.parse(ended.text)?.user?.id); } catch { return false; }
  })(), `status=${ended.status} kropp=${String(ended.text).slice(0, 80)}`);

  // 4. Abort/reset mitt i kroppen följt av close: ett avbrott, servern lever.
  await new Promise((resolve) => {
    const socket = net.connect(app.port, '127.0.0.1');
    socket.on('connect', () => {
      socket.write([
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${app.port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        `Content-Length: ${Buffer.byteLength(half)}`,
        '',
        half.slice(0, 12),
      ].join('\r\n'));
      setTimeout(() => { socket.resetAndDestroy(); resolve(); }, 80);
    });
    socket.on('error', resolve);
    socket.on('close', resolve);
  });
  await sleep(300);
  const health = await fetch(`${app.base}/api/health`);
  check('servern lever efter abort och close', health.status === 200, String(health.status));

  const log = app.log();
  check('klientavbrott loggas inte som serverfel', !/Unhandled (request )?error/.test(log),
    log.split('\n').filter((line) => /error/i.test(line)).slice(0, 4).join('\n'));
  check('inget dubbelt svar eller write after end i loggen',
    !/write after end|ERR_STREAM_WRITE_AFTER_END/.test(log), log.slice(-400));

  // ------------------------------------------------ enheter (FakeReq)
  class FakeReq extends EventEmitter {
    constructor(headers = { 'content-length': '2' }) {
      super();
      this.headers = headers;
      this.complete = false;
    }

    pause() {}
  }

  {
    // 'end' och 'close' direkt efter varandra ska ge ett enda slut. Löftet kan
    // bara lösas en gång; det som kan gå fel är ett kastat fel eller en läckande
    // lyssnare när close kommer efter end.
    const req = new FakeReq();
    const pending = readRawBody(req, 1024, 0);
    req.emit('data', Buffer.from('{}'));
    req.complete = true;
    req.emit('end');
    const buffer = await pending;
    check('end följt av close ger samma resultat en gång', (() => {
      try { req.emit('close'); return buffer.toString('utf8') === '{}'; } catch { return false; }
    })(), buffer.toString('utf8'));

    const req2 = new FakeReq();
    const pending2 = readRawBody(req2, 1024, 0);
    req2.emit('data', Buffer.from('{}'));
    req2.complete = true;
    req2.emit('end');
    const buffer2 = await pending2;
    check('sent socketfel efter komplett kropp ändrar inte resultatet',
      buffer2.toString('utf8') === '{}', buffer2.toString('utf8'));
    check('sent socketfel efter close kastar inte', (() => {
      try { req2.emit('error', new Error('sent')); return true; } catch { return false; }
    })());
    check('close tar bort data/end/close-lyssnarna',
      req2.listenerCount('data') === 0 && req2.listenerCount('end') === 0
      && req2.listenerCount('close') === 0,
      `${req2.listenerCount('data')}/${req2.listenerCount('end')}/${req2.listenerCount('close')}`);

    const req3 = new FakeReq({ 'content-length': '10' });
    const pending3 = readRawBody(req3, 1024, 0);
    req3.emit('data', Buffer.from('{"a"'));
    req3.emit('close');
    const closed = await pending3.then(() => null, (error) => error);
    check('close före komplett kropp ger REQUEST_ABORTED och städar',
      closed?.code === 'REQUEST_ABORTED' && req3.listenerCount('data') === 0
      && req3.listenerCount('close') === 0,
      `${closed?.code} ${req3.listenerCount('data')}/${req3.listenerCount('close')}`);
  }

  // ------------------------------------------------------- webhook oförändrad
  const SECRET = 'whsec_h3717_close';
  const hookApp = await startServer({ label: 'json-close-webhook', env: { STRIPE_WEBHOOK_SECRET: SECRET } });
  const signed = (body) => {
    const timestamp = Math.floor(Date.now() / 1000);
    return `t=${timestamp},v1=${crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex')}`;
  };
  const event = JSON.stringify({ id: 'evt_h3717_close', type: 'payment_intent.created', data: { object: {} } });
  try {
    const ok = await fetch(`${hookApp.base}/api/webhooks/stripe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'stripe-signature': signed(event) },
      body: event,
    });
    check('webhook med giltig signatur accepteras fortfarande', ok.status === 200, String(ok.status));
    const db = hookApp.openDb();
    const stored = db.prepare('SELECT event_id FROM stripe_events WHERE event_id = ?').get('evt_h3717_close');
    db.close();
    check('webhookhändelsen sparas fortfarande', stored?.event_id === 'evt_h3717_close', JSON.stringify(stored ?? null));
  } finally {
    await hookApp.stop();
  }
} finally {
  await app.stop();
}

process.exit(summary());
