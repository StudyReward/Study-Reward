// H3.6.73: budget för samtidiga autentiseringskroppar.
//
// Testet körs mot en isolerad server och en tillfällig DATA_DIR. Det prövar
// normala kroppar, 16 KiB-gränsen, chunked, saknad kropp, långsamma kroppar,
// per-källa-taket, den reserverade login-kapaciteten, klientavbrott, blandad
// last och kontrollerad avstängning. Efter varje fas ska budgeten vara tom.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';

import { check, summary, startServer } from '../support/server-harness.mjs';
import {
  createAuthBodyBudget, authBodyBudgetFromEnv, DEFAULT_AUTH_BODY_BUDGET,
  AuthBodyBudgetBusyError,
} from '../../server/auth-body-budget.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-slow-body-'));
const PASSWORD = 'Password12345';
const LIMIT = 16 * 1024;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const MAX_CONCURRENT = 8;
const MAX_LOW = 6;
const MAX_PER_SOURCE = 3;
const BODY_TIMEOUT = 400;

function statusOf(raw) {
  return Number((/^HTTP\/1\.[01] (\d{3})/.exec(raw) || [])[1] || 0);
}

/**
 * Öppnar en kropp som aldrig avslutas. Servern ska svara 408 när tidsgränsen
 * nås och sedan stänga anslutningen. `slowRequest` används för att fylla
 * budgeten; `sendBytes` styr hur mycket av kroppen som skickas.
 */
function slowRequest(port, {
  urlPath = '/api/auth/login', source = null, declaredLength = 200, sendBytes = 4,
  timeoutMs = 4000,
} = {}) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    let raw = '';
    let settled = false;
    const finish = (extra = {}) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ status: statusOf(raw), raw, ...extra, destroy: () => socket.destroy() });
    };
    // Hållskenan: resolve först när servern stängt anslutningen.
    const timer = setTimeout(() => { socket.destroy(); finish({ timeout: true }); }, timeoutMs);
    const lines = [
      `POST ${urlPath} HTTP/1.1`,
      `Host: 127.0.0.1:${port}`,
      'X-Requested-With: studyreward',
      'Content-Type: application/json',
      `Content-Length: ${declaredLength}`,
    ];
    if (source) lines.push(`X-Forwarded-For: ${source}`);
    socket.on('connect', () => {
      socket.write(`${lines.join('\r\n')}\r\n\r\n`);
      if (sendBytes > 0) socket.write('{"e');
    });
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
    socket.on('end', () => finish());
    socket.on('close', () => finish());
    socket.on('error', () => finish({ error: true }));
  });
}

/**
 * Öppnar en långsam kropp utan att vänta på svaret. Returnerar handtaget så
 * att testet kan fylla budgeten och sedan stänga alla anslutningar.
 */
function openSlow(port, options = {}) {
  const socket = net.connect(port, '127.0.0.1');
  const state = { raw: '', closed: false, socket };
  const lines = [
    `POST ${options.urlPath ?? '/api/auth/login'} HTTP/1.1`,
    `Host: 127.0.0.1:${port}`,
    'X-Requested-With: studyreward',
    'Content-Type: application/json',
    `Content-Length: ${options.declaredLength ?? 200}`,
  ];
  if (options.source) lines.push(`X-Forwarded-For: ${options.source}`);
  socket.on('connect', () => {
    socket.write(`${lines.join('\r\n')}\r\n\r\n`);
    if ((options.sendBytes ?? 4) > 0) socket.write('{"e');
  });
  socket.on('data', (chunk) => { state.raw += chunk.toString('utf8'); });
  socket.on('close', () => { state.closed = true; });
  socket.on('error', () => { state.closed = true; });
  return {
    ...state,
    status: () => statusOf(state.raw),
    get closed() { return state.closed; },
    raw: () => state.raw,
    destroy: () => socket.destroy(),
  };
}

async function waitFor(predicate, timeoutMs = 4000, stepMs = 20) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return true;
    await sleep(stepMs);
  }
  return predicate();
}

function jsonBodyOfSize(email, size) {
  const base = JSON.stringify({ email, password: PASSWORD, padding: '' });
  const padding = size - Buffer.byteLength(base);
  if (padding < 0) throw new Error(`body ${size} ryms inte`);
  return JSON.stringify({ email, password: PASSWORD, padding: 'x'.repeat(padding) });
}

async function postJson(server, urlPath, body, { source = null, timeoutMs = 10_000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${server.base}${urlPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        ...(source ? { 'X-Forwarded-For': source } : {}),
      },
      body: typeof body === 'string' ? body : JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await response.text();
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
    return { status: response.status, headers: response.headers, body: parsed, text };
  } finally {
    clearTimeout(timer);
  }
}

// --------------------------------------------------- enhetstester av budgeten
check('standardbudgeten är 64 totalt, 48 låga och 4 per källa',
  DEFAULT_AUTH_BODY_BUDGET.maxConcurrent === 64
  && DEFAULT_AUTH_BODY_BUDGET.maxLowConcurrent === 48
  && DEFAULT_AUTH_BODY_BUDGET.maxPerSource === 4,
  JSON.stringify(DEFAULT_AUTH_BODY_BUDGET));

const busyCode = (fn) => {
  try { fn(); return null; } catch (error) { return error instanceof AuthBodyBudgetBusyError ? error.code : 'OTHER'; }
};

{
  const budget = createAuthBodyBudget();
  const releases = [];
  for (let i = 0; i < 4; i += 1) releases.push(budget.acquire('203.0.113.1'));
  check('4 samtidiga kroppar från samma källa ryms', budget.stats().inFlight === 4,
    JSON.stringify(budget.stats()));
  check('den femte från samma källa avvisas',
    busyCode(() => budget.acquire('203.0.113.1')) === 'BODY_BUDGET_BUSY');
  check('en annan källa släpps in även när den första är full',
    busyCode(() => budget.acquire('203.0.113.2')) === null);
  // Dubbel release får inte minska räknaren två gånger.
  releases[0]();
  releases[0]();
  check('dubbel release påverkar räknaren en gång', budget.stats().inFlight === 4,
    JSON.stringify(budget.stats()));
  for (const release of releases.slice(1)) release();
  check('alla platser lämnas tillbaka', budget.stats().inFlight === 1
    && budget.stats().sources === 1, JSON.stringify(budget.stats()));
}

{
  const budget = createAuthBodyBudget({ maxConcurrent: 8, maxLowConcurrent: 6, maxPerSource: 10 });
  const lowReleases = Array.from({ length: 6 }, () => budget.acquire('a', 'low'));
  check('sex lågprioriterade ryms i lågpoolen', budget.stats().lowInFlight === 6,
    JSON.stringify(budget.stats()));
  check('den sjunde lågprioriterade avvisas',
    busyCode(() => budget.acquire('b', 'low')) === 'BODY_BUDGET_BUSY');
  const highRelease = budget.acquire('c', 'high');
  check('högprioriterad släpps in i den reserverade poolen', typeof highRelease === 'function',
    JSON.stringify(budget.stats()));
  highRelease();
  for (const release of lowReleases) release();
  check('budgeten är tom efter alla releases', budget.stats().inFlight === 0
    && budget.stats().lowInFlight === 0 && budget.stats().sources === 0,
    JSON.stringify(budget.stats()));
}

{
  const budget = createAuthBodyBudget({ maxConcurrent: 2, maxLowConcurrent: 1, maxPerSource: 4 });
  const a = budget.acquire('a');
  const b = budget.acquire('b');
  check('det globala taket gäller även olika källor',
    busyCode(() => budget.acquire('c')) === 'BODY_BUDGET_BUSY');
  a(); b();
}

check('miljövariabler läses och klampas',
  JSON.stringify(authBodyBudgetFromEnv({
    AUTH_BODY_MAX_CONCURRENT: '16', AUTH_BODY_MAX_LOW: '99', AUTH_BODY_MAX_PER_SOURCE: '4',
  })) === JSON.stringify({ maxConcurrent: 16, maxLowConcurrent: 16, maxPerSource: 4 })
  && JSON.stringify(authBodyBudgetFromEnv({ AUTH_BODY_MAX_CONCURRENT: 'abc' }))
    === JSON.stringify(DEFAULT_AUTH_BODY_BUDGET),
  JSON.stringify(authBodyBudgetFromEnv({ AUTH_BODY_MAX_CONCURRENT: '16', AUTH_BODY_MAX_LOW: '99' })));

let server = null;
let defaultServer = null;
const timing = {};
try {
  server = await startServer({
    label: 'slow-body', dataDir: path.join(WORK, 'data'), cleanup: false,
    env: {
      AUTH_BODY_TIMEOUT_MS: String(BODY_TIMEOUT),
      AUTH_BODY_MAX_CONCURRENT: String(MAX_CONCURRENT),
      AUTH_BODY_MAX_LOW: String(MAX_LOW),
      AUTH_BODY_MAX_PER_SOURCE: String(MAX_PER_SOURCE),
      TRUST_PROXY: '1',
      TRUST_PROXY_HOPS: '1',
    },
  });
  const email = `slow-${Date.now()}@example.test`;
  const registered = await postJson(server, '/api/auth/register', {
    email, password: PASSWORD, name: 'Slow Body',
  });
  check('testkontot skapades', registered.status === 201, registered.text.slice(0, 120));

  const db = server.openDb();
  const counts = () => ({
    users: db.prepare('SELECT COUNT(*) AS n FROM users').get().n,
    sessions: db.prepare('SELECT COUNT(*) AS n FROM sessions').get().n,
  });

  // ------------------------------------------------ normala kroppar
  const normalLogin = await postJson(server, '/api/auth/login', { email, password: PASSWORD });
  check('normal login fungerar med budgeten aktiv', normalLogin.status === 200,
    normalLogin.text.slice(0, 120));

  const exact = jsonBodyOfSize(email, LIMIT);
  const exactSlow = await slowRequest(server.port, { declaredLength: Buffer.byteLength(exact) });
  // Ovanstående skickar bara 4 byte; det är tidsgränsen som ska svara.
  check('en långsam kropp på deklarerad 16 KiB ger 408 vid tidsgränsen',
    exactSlow.status === 408, `${exactSlow.status} ${exactSlow.raw.slice(0, 120)}`);
  check('408-svaret stänger anslutningen', /Connection: close/i.test(exactSlow.raw),
    exactSlow.raw.slice(0, 200));

  // En fullt utskickad kropp på exakt 16 KiB ska fortfarande accepteras.
  // Skrivsidan hålls öppen: Node stänger en anslutning vars klient skickat FIN
  // innan svaret skrivits (allowHalfOpen=false), så en halvstängd socket kan
  // aldrig användas för att läsa ett svar.
  const complete = await new Promise((resolve) => {
    const socket = net.connect(server.port, '127.0.0.1');
    let raw = '';
    const payload = Buffer.from(exact);
    const finish = () => { socket.destroy(); resolve({ status: statusOf(raw), raw }); };
    socket.on('connect', () => {
      socket.write([
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${server.port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        `Content-Length: ${payload.length}`,
        '', '',
      ].join('\r\n'));
      socket.write(payload);
    });
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); if (/\}\s*$/.test(raw)) finish(); });
    socket.on('close', finish);
    socket.on('error', finish);
    setTimeout(finish, 4000);
  });
  check('en komplett kropp på exakt 16 KiB accepteras (200)', complete.status === 200,
    `${complete.status} ${complete.raw.slice(0, 120)}`);

  // chunked utan Content-Length
  const chunked = await new Promise((resolve) => {
    const socket = net.connect(server.port, '127.0.0.1');
    let raw = '';
    const payload = Buffer.from(JSON.stringify({ email, password: PASSWORD }));
    socket.on('connect', () => {
      socket.write([
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${server.port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        'Transfer-Encoding: chunked',
        '', '',
      ].join('\r\n'));
      const half = Math.floor(payload.length / 2);
      socket.write(`${half.toString(16)}\r\n`);
      socket.write(payload.subarray(0, half));
      socket.write('\r\n');
      socket.write(`${(payload.length - half).toString(16)}\r\n`);
      socket.write(payload.subarray(half));
      socket.write('\r\n0\r\n\r\n');
    });
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
    socket.on('close', () => resolve({ status: statusOf(raw) }));
    socket.on('error', () => resolve({ status: statusOf(raw) }));
  });
  check('chunked kropp inom gränsen accepteras', chunked.status === 200, String(chunked.status));

  // Saknad kropp: ska ge ett kontrollerat svar och aldrig hålla budgeten.
  const missing = await new Promise((resolve) => {
    const socket = net.connect(server.port, '127.0.0.1');
    let raw = '';
    socket.on('connect', () => {
      socket.write([
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${server.port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        '', '',
      ].join('\r\n'));
    });
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
    socket.on('close', () => resolve({ status: statusOf(raw), raw }));
    socket.on('error', () => resolve({ status: statusOf(raw), raw }));
  });
  check('saknad kropp ger ett kontrollerat 400/401 utan 500',
    [400, 401].includes(missing.status) && !/SERVER_ERROR/.test(missing.raw),
    `${missing.status} ${missing.raw.slice(0, 120)}`);

  // För stor kropp: 413 och budgeten frigörs direkt efteråt.
  const above = jsonBodyOfSize(email, LIMIT + 1);
  const beforeBig = counts();
  const big = await new Promise((resolve) => {
    const socket = net.connect(server.port, '127.0.0.1');
    let raw = '';
    const payload = Buffer.from(above);
    socket.on('connect', () => {
      socket.write([
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${server.port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        `Content-Length: ${payload.length}`,
        '', '',
      ].join('\r\n'));
      socket.end(payload);
    });
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
    socket.on('close', () => resolve({ status: statusOf(raw), raw }));
    socket.on('error', () => resolve({ status: statusOf(raw), raw }));
  });
  check('för stor kropp ger 413 med Connection: close',
    big.status === 413 && /Connection: close/i.test(big.raw), `${big.status} ${big.raw.slice(0, 120)}`);
  check('avvisad kropp skapar ingen session', JSON.stringify(counts()) === JSON.stringify(beforeBig));

  const afterBig = await postJson(server, '/api/auth/login', { email, password: PASSWORD });
  check('budgeten frigörs efter 413', afterBig.status === 200, afterBig.text.slice(0, 100));

  // ------------------------------------------- per-källa-taket
  // Tre långsamma login från samma källa ryms. Den fjärde avvisas direkt med
  // 503: svaret får inte avslöja något om konton och ska ha Retry-After.
  const sameSource = '203.0.113.10';
  const held = [
    openSlow(server.port, { source: sameSource }),
    openSlow(server.port, { source: sameSource }),
    openSlow(server.port, { source: sameSource }),
  ];
  await sleep(150);
  const fourth = openSlow(server.port, { source: sameSource });
  const rejected = await waitFor(() => fourth.closed, 2000);
  check('fjärde långsamma kroppen från samma källa avvisas med 503',
    rejected && fourth.status() === 503, `${fourth.status()} closed=${fourth.closed}`);
  check('503-svaret har Retry-After', /Retry-After: \d+/i.test(fourth.raw()), fourth.raw().slice(0, 200));
  check('503-svaret stänger anslutningen', /Connection: close/i.test(fourth.raw()),
    fourth.raw().slice(0, 200));

  // De tre som fick plats ska svara 408 när tidsgränsen nås – inte 503.
  const heldStatuses = await Promise.all(held.map(async (handle) => {
    await waitFor(() => handle.closed, BODY_TIMEOUT + 3000);
    return handle.status();
  }));
  check('de tre som fick plats svarar 408 vid tidsgränsen',
    heldStatuses.every((status) => status === 408), JSON.stringify(heldStatuses));

  // Per-källa-taket gäller inte andra källor: åtta källor fyller hela budgeten.
  const sources = Array.from({ length: MAX_CONCURRENT }, (_, i) => `203.0.113.${100 + i}`);
  const eight = sources.map((source) => openSlow(server.port, { source }));
  await sleep(200);
  const ninth = openSlow(server.port, { source: '203.0.113.200' });
  const ninthClosed = await waitFor(() => ninth.closed, 2000);
  check('nio olika källor: den nionde avvisas när budgeten är full',
    ninthClosed && ninth.status() === 503, `${ninth.status()}`);
  const eightStatuses = await Promise.all(eight.map(async (handle) => {
    await waitFor(() => handle.closed, BODY_TIMEOUT + 3000);
    return handle.status();
  }));
  check('alla åtta källor som fick plats svarar 408',
    eightStatuses.every((status) => status === 408), JSON.stringify(eightStatuses));

  // ---------------------------------- reserverad login-kapacitet
  // Lågprioriterade kroppar (registrering) får högst MAX_LOW platser. Fyller
  // de sex platserna; den sjunde avvisas, men en login-kropp släpps ändå in.
  const lowSources = Array.from({ length: MAX_LOW }, (_, i) => `198.51.100.${i + 1}`);
  const lowHeld = lowSources.map((source) => openSlow(server.port, {
    urlPath: '/api/auth/register', source,
  }));
  await sleep(250);
  const lowOverflow = openSlow(server.port, { urlPath: '/api/auth/register', source: '198.51.100.50' });
  const lowOverflowClosed = await waitFor(() => lowOverflow.closed, 2000);
  check('sjunde lågprioriterade kroppen avvisas när lågpoolen är full',
    lowOverflowClosed && lowOverflow.status() === 503, `${lowOverflow.status()}`);

  const loginDuringLowFlood = openSlow(server.port, { source: '198.51.100.60' });
  await sleep(150);
  check('en login-kropp släpps in trots full lågpool',
    !loginDuringLowFlood.closed, `closed=${loginDuringLowFlood.closed}`);
  await waitFor(() => loginDuringLowFlood.closed, BODY_TIMEOUT + 3000);
  check('login-kroppen svarar 408, inte 503', loginDuringLowFlood.status() === 408,
    `${loginDuringLowFlood.status()}`);

  const lowStatuses = await Promise.all(lowHeld.map(async (handle) => {
    await waitFor(() => handle.closed, BODY_TIMEOUT + 3000);
    return handle.status();
  }));
  check('de sex lågprioriterade kropparna svarar 408',
    lowStatuses.every((status) => status === 408), JSON.stringify(lowStatuses));

  // Efter en burst ska en normal inloggning fungera direkt.
  const recovered = await postJson(server, '/api/auth/login', { email, password: PASSWORD });
  check('normal login fungerar efter burstarna', recovered.status === 200,
    recovered.text.slice(0, 100));

  // --------------------------------------------- klientavbrott
  // Kunden stänger anslutningen mitt i kroppen. Platsen ska lämnas tillbaka,
  // annars kan samma källa aldrig mer skicka en långsam kropp.
  const abortSource = '192.0.2.10';
  const aborted = [
    openSlow(server.port, { source: abortSource }),
    openSlow(server.port, { source: abortSource }),
    openSlow(server.port, { source: abortSource }),
  ];
  await sleep(150);
  for (const handle of aborted) handle.destroy();
  await sleep(250);
  const afterAbort = openSlow(server.port, { source: abortSource });
  await sleep(150);
  check('en avbruten anslutning lämnar tillbaka sin plats',
    !afterAbort.closed, `closed=${afterAbort.closed}`);
  await waitFor(() => afterAbort.closed, BODY_TIMEOUT + 3000);
  check('kroppen efter avbrotten svarar 408', afterAbort.status() === 408, `${afterAbort.status()}`);

  // --------------------------------- blandad last, standardbudget
  // Den här servern kör med standardvärdena (64 totalt, 48 låga, 16 per
  // källa). Snabba kroppar håller sin plats i millisekunder, så 15 samtidiga
  // normala login/registrering/reset från olika källor ska aldrig avvisas.
  defaultServer = await startServer({
    label: 'slow-body-default', dataDir: path.join(WORK, 'data-default'), cleanup: false,
    env: { TRUST_PROXY: '1', TRUST_PROXY_HOPS: '1' },
  });
  const defaultEmail = `mixed-default-${Date.now()}@example.test`;
  const defaultRegistered = await postJson(defaultServer, '/api/auth/register', {
    email: defaultEmail, password: PASSWORD, name: 'Default',
  }, { source: '198.18.9.1' });
  check('standardservern skapade ett konto', defaultRegistered.status === 201,
    defaultRegistered.text.slice(0, 120));

  // Två av varje. Fler skulle mäta scrypt-köns kapacitet (2 aktiva × 450 ms)
  // i stället för kroppsbudgeten; den blandade uthållighetslasten finns i
  // tests/security/sustained-load.test.mjs.
  const mixedEmails = Array.from({ length: 2 }, () => `mixed-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.test`);
  const mixedStarted = Date.now();
  const mixed = await Promise.all([
    ...Array.from({ length: 2 }, (_, i) => postJson(defaultServer, '/api/auth/login',
      { email: defaultEmail, password: PASSWORD }, { source: `198.18.0.${i + 1}` })),
    ...mixedEmails.map((address, i) => postJson(defaultServer, '/api/auth/register', {
      email: address, password: PASSWORD, name: 'Mixed',
    }, { source: `198.18.1.${i + 1}` })),
    ...Array.from({ length: 2 }, (_, i) => postJson(defaultServer, '/api/auth/reset',
      { email: defaultEmail }, { source: `198.18.2.${i + 1}` })),
  ]);
  timing.mixedMs = Date.now() - mixedStarted;
  const mixedStatuses = mixed.map((entry) => entry.status);
  check('blandad normal last ger inga 503 från budgeten',
    mixedStatuses.every((status) => status !== 503), JSON.stringify(mixedStatuses));
  check('blandad normal last ger inga serverfel',
    mixedStatuses.every((status) => status < 500), JSON.stringify(mixedStatuses));
  check('blandad normal last: login och registrering lyckas',
    mixed.slice(0, 2).every((entry) => entry.status === 200)
    && mixed.slice(2, 4).every((entry) => entry.status === 201),
    JSON.stringify(mixedStatuses));
  await defaultServer.stop();
  defaultServer = null;

  check('databasens integrity_check är OK',
    db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok');
  check('foreign_key_check är tom', db.prepare('PRAGMA foreign_key_check').all().length === 0);
  db.close();

  // ------------------------------- avstängning med aktiva kroppar
  const shutdownSlow = [
    openSlow(server.port, { source: '192.0.2.20' }),
    openSlow(server.port, { source: '192.0.2.21' }),
  ];
  await sleep(150);
  const sentAt = Date.now();
  server.sendSignal('SIGTERM');
  const exited = await Promise.race([
    server.exited.then((result) => ({ ...result, ms: Date.now() - sentAt })),
    sleep(15_000).then(() => ({ timedOut: true })),
  ]);
  timing.shutdownMs = exited.ms ?? 15_000;
  check('servern stängs kontrollerat med aktiva långsamma kroppar',
    !exited.timedOut && exited.code === 0, JSON.stringify(exited));
  check('avstängningen väntar in kropparnas tidsgräns, inte förbi den',
    !exited.timedOut && (exited.ms ?? 0) < 8000, `${exited.ms} ms`);
  for (const handle of shutdownSlow) handle.destroy();

  const log = server.log();
  check('body-budgeten är tom vid avstängning',
    /Auth-body-budget vid avstängning: aktiva=0, låga=0, källor=0/.test(log), log.slice(-600));
  check('scrypt-kön och admission är tomma vid avstängning',
    /Scrypt-kö vid avstängning: aktiva=0, väntande=0/.test(log)
    && /Admission vid avstängning: aktiva=0, låga=0, konton=0, källor=0/.test(log),
    log.slice(-600));
  check('avstängningen loggar inga fel', !/Avstängning: .*fel/i.test(log), log.slice(-600));
  console.log(`     blandad last: ${timing.mixedMs} ms, avstängning: ${timing.shutdownMs} ms`);
} finally {
  if (defaultServer && defaultServer.alive()) await defaultServer.stop();
  if (server && server.alive()) await server.stop();
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
