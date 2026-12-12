#!/usr/bin/env node
// H3.7.15 (M-1): rå webhook-body ska alltid få ett slut.
//
// Testet prövar läsaren direkt med en falsk request (normal kropp, tom kropp,
// avbrott, dubblerade event, streamfel, stor kropp, tidsgräns) och därefter
// hela vägen över HTTP: signatur, halv kropp, RST, stor kropp och SIGTERM.
// Ingen riktig Stripe-nyckel, inget riktigt mejl och ingen produktionsdata
// används.
import crypto from 'node:crypto';
import http from 'node:http';
import net from 'node:net';
import { EventEmitter } from 'node:events';

import { check, summary, startServer } from '../support/server-harness.mjs';
import { createRawBodyReader } from '../../server/raw-body.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const LIMIT = 1024 * 1024;

class TestHttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
const reader = createRawBodyReader((status, code, message) => new TestHttpError(status, code, message));

class FakeReq extends EventEmitter {
  constructor(headers = {}) {
    super();
    this.headers = headers;
    this.complete = false;
    this.destroyed = false;
    this.paused = 0;
  }

  pause() {
    this.paused += 1;
  }
}

// Ett löfte som aldrig får hänga: varje fall måste ge ett resultat inom 800 ms.
const outcome = (promise) => Promise.race([
  promise.then((value) => ({ ok: true, value }), (error) => ({ ok: false, error })),
  sleep(800).then(() => ({ hang: true })),
]);

// ------------------------------------------------------------- enheter

{
  const req = new FakeReq({ 'content-length': '5' });
  const pending = reader(req, LIMIT, 0);
  req.emit('data', Buffer.from('hej'));
  req.complete = true;
  req.emit('end');
  const result = await outcome(pending);
  check('normal kropp ger exakta byte', result.ok === true && result.value.toString('utf8') === 'hej',
    JSON.stringify(result));
  check('normalt slut tar bort data/end/close-lyssnarna',
    req.listenerCount('data') === 0 && req.listenerCount('end') === 0 && req.listenerCount('close') === 0,
    `${req.listenerCount('data')}/${req.listenerCount('end')}/${req.listenerCount('close')}`);
  check('en overksam error-lyssnare lämnas kvar', req.listenerCount('error') === 1);
}

{
  const req = new FakeReq({ 'content-length': '0' });
  const pending = reader(req, LIMIT, 0);
  req.complete = true;
  req.emit('end');
  const result = await outcome(pending);
  check('tom kropp ger en tom buffer', result.ok === true && result.value.length === 0,
    JSON.stringify(result));
}

{
  const req = new FakeReq();
  const pending = reader(req, LIMIT, 0);
  req.emit('data', Buffer.from('abc'));
  req.emit('close');
  const result = await outcome(pending);
  check('tidig close ger REQUEST_ABORTED',
    result.ok === false && result.error.code === 'REQUEST_ABORTED' && result.error.status === 400,
    JSON.stringify(result));
  check('tidig close tar bort data-lyssnaren', req.listenerCount('data') === 0);
}

{
  // M-1-fallet: hela kroppen är framme men 'end' hinner inte före 'close'.
  const req = new FakeReq({ 'content-length': '3' });
  const pending = reader(req, LIMIT, 0);
  req.emit('data', Buffer.from('abc'));
  req.complete = true;
  req.emit('close');
  const result = await outcome(pending);
  check('close efter komplett kropp ger kroppen (M-1)',
    result.ok === true && result.value.toString('utf8') === 'abc', JSON.stringify(result));
}

{
  // Samma fall utan req.complete: deklarerad längd räcker som bevis.
  const req = new FakeReq({ 'content-length': '3' });
  const pending = reader(req, LIMIT, 0);
  req.emit('data', Buffer.from('abc'));
  req.emit('close');
  const result = await outcome(pending);
  check('close efter deklarerad längd ger kroppen',
    result.ok === true && result.value.toString('utf8') === 'abc', JSON.stringify(result));
}

{
  // Flera avbrott i rad får inte ge flera slut eller ett ohanterat fel.
  const req = new FakeReq();
  const pending = reader(req, LIMIT, 0);
  req.emit('data', Buffer.from('x'));
  req.emit('close');
  req.emit('close');
  req.emit('abort');
  req.emit('error', Object.assign(new Error('reset'), { code: 'ECONNRESET' }));
  const result = await outcome(pending);
  check('dubblerade close/abort/error ger ett enda avbrott',
    result.ok === false && result.error.code === 'REQUEST_ABORTED', JSON.stringify(result));
  check('dubblerade event läcker inga aktiva lyssnare',
    req.listenerCount('data') === 0 && req.listenerCount('close') === 0, String(req.listenerCount('close')));
  check('sent fel efter avbrott kastar inte', (() => {
    try { req.emit('error', new Error('sent')); return true; } catch { return false; }
  })());
}

{
  const req = new FakeReq();
  const pending = reader(req, LIMIT, 0);
  req.emit('error', Object.assign(new Error('socket'), { code: 'ECONNRESET' }));
  const result = await outcome(pending);
  check('ECONNRESET blir REQUEST_ABORTED, inte ett serverfel',
    result.ok === false && result.error.code === 'REQUEST_ABORTED' && result.error.status === 400,
    JSON.stringify(result));
}

{
  const req = new FakeReq();
  const pending = reader(req, LIMIT, 0);
  const boom = new Error('stream boom');
  req.emit('error', boom);
  const result = await outcome(pending);
  check('ett okänt streamfel skickas vidare oförändrat',
    result.ok === false && result.error === boom, JSON.stringify(result));
}

{
  const req = new FakeReq();
  const pending = reader(req, 4, 0);
  req.emit('data', Buffer.from('12345'));
  const result = await outcome(pending);
  check('för stor kropp ger 413 och pausar strömmen',
    result.ok === false && result.error.code === 'TOO_LARGE' && result.error.status === 413
    && req.paused === 1, JSON.stringify(result));
}

{
  const req = new FakeReq();
  const pending = reader(req, LIMIT, 30);
  const result = await outcome(pending);
  check('en kropp som aldrig kommer ger 408, inte en hängande Promise',
    result.ok === false && result.error.code === 'REQUEST_TIMEOUT' && result.error.status === 408,
    JSON.stringify(result));
  check('tidsgränsen tar bort data-lyssnaren', req.listenerCount('data') === 0);
}

// ------------------------------------------------------------- HTTP

const SECRET = 'whsec_h3715_test';
const app = await startServer({ label: 'webhook-body', env: { STRIPE_WEBHOOK_SECRET: SECRET } });
const sockets = [];
const signature = (body, timestamp = Math.floor(Date.now() / 1000)) => `t=${timestamp},v1=${
  crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex')}`;

const postWebhook = async (body, header = signature(body)) => {
  const response = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(header ? { 'stripe-signature': header } : {}),
    },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};

const validEvent = JSON.stringify({
  id: 'evt_h3715_body', type: 'payment_intent.created', data: { object: {} },
});

try {
  const valid = await postWebhook(validEvent);
  check('giltig signatur och komplett kropp accepteras',
    valid.status === 200 && valid.body?.received === true, `${valid.status} ${JSON.stringify(valid.body)}`);

  const wrong = await postWebhook(validEvent, `t=${Math.floor(Date.now() / 1000)},v1=${'0'.repeat(64)}`);
  check('felaktig signatur ger 400 BAD_SIGNATURE',
    wrong.status === 400 && wrong.body?.error?.code === 'BAD_SIGNATURE', JSON.stringify(wrong));

  const empty = await postWebhook('');
  check('tom kropp ger ett kontrollerat 400-svar', empty.status === 400,
    `${empty.status} ${JSON.stringify(empty.body)}`);

  const large = await postWebhook('x'.repeat(LIMIT + 1));
  check('för stor deklarerad kropp ger 413 före läsning',
    large.status === 413 && large.body?.error?.code === 'TOO_LARGE', JSON.stringify(large));

  // Halv kropp: headern lovar mer än vad som skickas, sedan stängs socketen.
  // Ett eget event-id gör att en felaktigt behandlad halv kropp syns i DB.
  const partialEvent = JSON.stringify({
    id: 'evt_h3715_partial', type: 'payment_intent.created', data: { object: {} },
  });
  const partial = net.connect(app.port, '127.0.0.1');
  sockets.push(partial);
  await new Promise((resolve) => partial.once('connect', resolve));
  partial.write(`POST /api/webhooks/stripe HTTP/1.1\r\nHost: 127.0.0.1:${app.port}\r\n`
    + `Content-Type: application/json\r\nstripe-signature: ${signature(partialEvent)}\r\n`
    + `Content-Length: ${Buffer.byteLength(partialEvent)}\r\n\r\n${partialEvent.slice(0, 10)}`);
  await sleep(80);
  partial.destroy();

  // RST mitt i kroppen: ett riktigt socketfel, inte bara close.
  const reset = net.connect(app.port, '127.0.0.1');
  sockets.push(reset);
  await new Promise((resolve) => reset.once('connect', resolve));
  reset.write(`POST /api/webhooks/stripe HTTP/1.1\r\nHost: 127.0.0.1:${app.port}\r\n`
    + `Content-Type: application/json\r\nstripe-signature: ${signature(validEvent)}\r\n`
    + `Content-Length: ${Buffer.byteLength(validEvent)}\r\n\r\n${validEvent.slice(0, 10)}`);
  await sleep(50);
  reset.resetAndDestroy();

  // Hela kroppen skickas, sedan stängs anslutningen direkt utan att svaret läses.
  const completed = net.connect(app.port, '127.0.0.1');
  sockets.push(completed);
  await new Promise((resolve) => completed.once('connect', resolve));
  completed.write(`POST /api/webhooks/stripe HTTP/1.1\r\nHost: 127.0.0.1:${app.port}\r\n`
    + `Content-Type: application/json\r\nstripe-signature: ${signature(validEvent)}\r\n`
    + `Content-Length: ${Buffer.byteLength(validEvent)}\r\nConnection: close\r\n\r\n${validEvent}`);
  await sleep(50);
  completed.destroy();

  await sleep(400);
  const afterAborts = await postWebhook(validEvent);
  check('servern svarar normalt efter avbrutna webhooks',
    afterAborts.status === 200, `${afterAborts.status} ${JSON.stringify(afterAborts.body)}`);
  const eventsDb = app.openDb();
  const storedEvents = eventsDb.prepare(
    'SELECT event_id FROM stripe_events WHERE event_id IN (?, ?)',
  ).all('evt_h3715_body', 'evt_h3715_partial').map((row) => row.event_id);
  eventsDb.close();
  check('en komplett webhook sparades som händelse',
    storedEvents.includes('evt_h3715_body'), JSON.stringify(storedEvents));
  check('en halv kropp behandlades aldrig som webhook',
    !storedEvents.includes('evt_h3715_partial'), JSON.stringify(storedEvents));

  const log = app.log();
  check('klientavbrott loggas inte som serverfel',
    !/Unhandled (request )?error/.test(log) && !/Stripe webhook:/.test(log),
    log.split('\n').filter((line) => /error/i.test(line)).slice(0, 4).join('\n'));

  // SIGTERM medan en komplett webhook pågår: den ska slutföras och ge exit 0.
  const shutdownApp = await startServer({ label: 'webhook-shutdown', env: { STRIPE_WEBHOOK_SECRET: SECRET } });
  const body = validEvent;
  const ts = Math.floor(Date.now() / 1000);
  const header = `t=${ts},v1=${crypto.createHmac('sha256', SECRET).update(`${ts}.${body}`).digest('hex')}`;
  const responsePromise = new Promise((resolve, reject) => {
    const request = http.request({
      host: '127.0.0.1', port: shutdownApp.port, path: '/api/webhooks/stripe', method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': header,
        'Content-Length': Buffer.byteLength(body),
      },
    }, (response) => {
      let text = '';
      response.on('data', (chunk) => { text += chunk; });
      response.on('end', () => resolve({ status: response.statusCode, text }));
    });
    request.on('error', reject);
    request.write(body.slice(0, 10));
    setTimeout(() => {
      shutdownApp.sendSignal('SIGTERM');
      request.end(body.slice(10));
    }, 80);
  });
  const shutdownResponse = await Promise.race([
    responsePromise,
    sleep(5000).then(() => ({ timeout: true })),
  ]);
  check('SIGTERM under en webhook ger ett svar, inte en hängande anslutning',
    shutdownResponse.timeout !== true && shutdownResponse.status === 200, JSON.stringify(shutdownResponse));
  const shutdownExit = await Promise.race([
    shutdownApp.exited,
    sleep(8000).then(() => ({ code: 'TIMEOUT' })),
  ]);
  check('webhook under SIGTERM ger exit 0', shutdownExit.code === 0, JSON.stringify(shutdownExit));
  await shutdownApp.stop();

  // Tidsgränsen över HTTP: headern lovar en kropp som aldrig kommer. Det var
  // den här vägen som förut kunde vänta till tidsgränsen och ge falskt 500.
  const timeoutApp = await startServer({
    label: 'webhook-timeout',
    env: { STRIPE_WEBHOOK_SECRET: SECRET, WEBHOOK_BODY_TIMEOUT_MS: '200' },
  });
  try {
    const timeoutBody = JSON.stringify({
      id: 'evt_h3715_timeout', type: 'payment_intent.created', data: { object: {} },
    });
    const timeoutResult = await new Promise((resolve) => {
      const request = http.request({
        host: '127.0.0.1', port: timeoutApp.port, path: '/api/webhooks/stripe', method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'stripe-signature': signature(timeoutBody),
          'Content-Length': Buffer.byteLength(timeoutBody),
        },
      }, (response) => {
        let text = '';
        response.on('data', (chunk) => { text += chunk; });
        response.on('end', () => resolve({ status: response.statusCode, text }));
      });
      request.on('error', () => resolve({ status: 0 }));
      request.end();
    });
    check('utebliven kropp ger 408 över HTTP, inte en hängande anslutning',
      timeoutResult.status === 408 && /REQUEST_TIMEOUT/.test(timeoutResult.text),
      `${timeoutResult.status} ${String(timeoutResult.text).slice(0, 120)}`);
    const recovered = await fetch(`${timeoutApp.base}/api/webhooks/stripe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'stripe-signature': signature(validEvent) },
      body: validEvent,
    });
    check('webhooken svarar normalt efter en tidsgräns', recovered.status === 200, String(recovered.status));
  } finally {
    await timeoutApp.stop();
  }
} finally {
  for (const socket of sockets) {
    try { socket.destroy(); } catch { /* redan stängd */ }
  }
  await app.stop();
}

process.exit(summary());
