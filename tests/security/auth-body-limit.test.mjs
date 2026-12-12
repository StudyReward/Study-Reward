// H3.6.69: auth-bodytaket (16 KiB) och HTTP-framing.
//
// Testerna använder råa socketar för Content-Length, chunked och saknade
// headers. Servern körs mot en isolerad DATA_DIR; inga produktionsfiler rörs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';

import { check, summary, startServer } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-auth-body-'));
const PASSWORD = 'Password12345';
const LIMIT = 16 * 1024;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function rawRequest(port, {
  method = 'POST', path: urlPath = '/api/auth/login', headers = {}, body = '',
  timeoutMs = 3000, omitLength = false, chunked = false,
} = {}) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    let data = '';
    let settled = false;
    const finish = (extra = {}) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const status = Number((/^HTTP\/1\.[01] (\d{3})/.exec(data) || [])[1] || 0);
      resolve({ status, raw: data, ...extra });
    };
    const timer = setTimeout(() => { socket.destroy(); finish({ timeout: true }); }, timeoutMs);
    const lines = [
      `${method} ${urlPath} HTTP/1.1`,
      `Host: 127.0.0.1:${port}`,
      'X-Requested-With: studyreward',
      ...Object.entries(headers).map(([name, value]) => `${name}: ${value}`),
    ];
    const payload = Buffer.from(body);
    if (!omitLength && !chunked) lines.push(`Content-Length: ${payload.length}`);
    if (chunked) lines.push('Transfer-Encoding: chunked');
    socket.on('connect', () => {
      socket.write(`${lines.join('\r\n')}\r\n\r\n`);
      if (chunked) {
        // Två chunks: halva body och resten.
        const half = Math.floor(payload.length / 2);
        socket.write(`${half.toString(16)}\r\n`);
        socket.write(payload.subarray(0, half));
        socket.write('\r\n');
        const rest = payload.length - half;
        if (rest > 0) {
          socket.write(`${rest.toString(16)}\r\n`);
          socket.write(payload.subarray(half));
          socket.write('\r\n');
        }
        socket.write('0\r\n\r\n');
      } else if (payload.length) {
        socket.write(payload);
      }
    });
    socket.on('data', (chunk) => { data += chunk.toString('utf8'); });
    socket.on('end', () => finish());
    socket.on('close', () => finish());
    socket.on('error', () => finish({ error: true }));
  });
}

function jsonBodyOfSize(email, size) {
  const base = JSON.stringify({ email, password: PASSWORD, padding: '' });
  const padding = size - Buffer.byteLength(base);
  if (padding < 0) throw new Error(`body ${size} ryms inte`);
  return JSON.stringify({ email, password: PASSWORD, padding: 'x'.repeat(padding) });
}

// H3.6.98: skickar kroppen i flera delar med paus mellan, eller avbryter
// anslutningen mitt i. Används för att pröva att servern varken tappar en
// långsam men komplett kropp eller lämnar kvar resurser efter en avbruten.
function fragmentedRequest(port, body, { chunkSize = 4096, gapMs = 40, destroyAfter = null } = {}) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    const payload = Buffer.from(body);
    let data = '';
    let settled = false;
    const finish = (extra = {}) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const status = Number((/^HTTP\/1\.[01] (\d{3})/.exec(data) || [])[1] || 0);
      resolve({ status, raw: data, ...extra });
    };
    const timer = setTimeout(() => { socket.destroy(); finish({ timeout: true }); }, 5000);
    socket.on('connect', async () => {
      const lines = [
        'POST /api/auth/login HTTP/1.1',
        `Host: 127.0.0.1:${port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        `Content-Length: ${payload.length}`,
      ];
      socket.write(`${lines.join('\r\n')}\r\n\r\n`);
      for (let offset = 0; offset < payload.length; offset += chunkSize) {
        if (socket.destroyed) return;
        socket.write(payload.subarray(offset, offset + chunkSize));
        if (destroyAfter !== null && offset + chunkSize >= destroyAfter) {
          socket.destroy();
          finish({ destroyed: true });
          return;
        }
        await sleep(gapMs);
      }
    });
    socket.on('data', (chunk) => { data += chunk.toString('utf8'); });
    socket.on('end', () => finish());
    socket.on('close', () => finish());
    socket.on('error', () => finish({ error: true }));
  });
}

async function postJson(server, urlPath, body) {
  const response = await fetch(`${server.base}${urlPath}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const text = await response.text();
  let parsed = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
  return { status: response.status, headers: response.headers, body: parsed, text };
}

let server = null;
try {
  server = await startServer({
    label: 'auth-body', dataDir: path.join(WORK, 'data'), cleanup: false,
    env: { AUTH_BODY_TIMEOUT_MS: '400' },
  });
  const email = `body-${Date.now()}@example.test`;
  const registered = await postJson(server, '/api/auth/register', {
    email, password: PASSWORD, name: 'Body Test',
  });
  check('testkontot skapades', registered.status === 201, registered.text.slice(0, 120));

  const db = server.openDb();
  const counts = () => ({
    users: db.prepare('SELECT COUNT(*) AS n FROM users').get().n,
    sessions: db.prepare('SELECT COUNT(*) AS n FROM sessions').get().n,
    tokens: db.prepare('SELECT COUNT(*) AS n FROM auth_tokens').get().n,
  });

  // --------------------------------------------------- exakta gränser
  const below = jsonBodyOfSize(email, LIMIT - 1);
  const exact = jsonBodyOfSize(email, LIMIT);
  const above = jsonBodyOfSize(email, LIMIT + 1);
  check('konstruerade bodies har exakt rätt byte-längd',
    Buffer.byteLength(below) === LIMIT - 1 && Buffer.byteLength(exact) === LIMIT
    && Buffer.byteLength(above) === LIMIT + 1);

  const belowResult = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: below,
  });
  check('body under 16 KiB accepteras', belowResult.status === 200, belowResult.raw.slice(0, 120));

  const exactResult = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: exact,
  });
  check('body på exakt 16 384 byte accepteras', exactResult.status === 200, exactResult.raw.slice(0, 120));

  const beforeReject = counts();
  const aboveResult = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: above,
  });
  const afterReject = counts();
  check('body på 16 385 byte avvisas med 413',
    aboveResult.status === 413 && /TOO_LARGE/.test(aboveResult.raw), aboveResult.raw.slice(0, 120));
  check('avvisad body skapar ingen session eller token',
    JSON.stringify(afterReject) === JSON.stringify(beforeReject), `${JSON.stringify(beforeReject)} -> ${JSON.stringify(afterReject)}`);
  check('413-svaret stänger anslutningen', /Connection: close/i.test(aboveResult.raw), aboveResult.raw.slice(0, 200));

  // Chunked: samma byte-gräns ska gälla utan Content-Length.
  const chunkExact = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' },
    body: exact, chunked: true,
  });
  check('chunked body på exakt 16 KiB accepteras', chunkExact.status === 200, chunkExact.raw.slice(0, 120));
  const chunkAbove = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' },
    body: above, chunked: true,
  });
  check('chunked body över 16 KiB avvisas med 413', chunkAbove.status === 413, chunkAbove.raw.slice(0, 120));

  // ------------------------------------------------ Content-Length-fusk
  const beforeSpoof = counts();
  const shortLength = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: exact, omitLength: true,
  });
  check('saknad Content-Length ger ett kontrollerat 400/401 utan 500',
    [400, 401].includes(shortLength.status) && !/SERVER_ERROR/.test(shortLength.raw), shortLength.raw.slice(0, 120));
  check('saknad Content-Length skapar ingen session',
    JSON.stringify(counts()) === JSON.stringify(beforeSpoof));

  const spoofLength = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json', 'Content-Length': '10' },
    body: exact, omitLength: true, timeoutMs: 1000,
  });
  check('för kort Content-Length ger kontrollerat 400, inte klienttimeout',
    spoofLength.status === 400 && !spoofLength.timeout, spoofLength.raw.slice(0, 160));
  check('för kort Content-Length skapar ingen session',
    JSON.stringify(counts()) === JSON.stringify(beforeSpoof));

  const longLength = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json', 'Content-Length': String(Buffer.byteLength(exact) + 100) },
    body: exact, omitLength: true, timeoutMs: 3000,
  });
  check('för lång Content-Length avbryts med 408 inom tidsgränsen',
    longLength.status === 408 && /REQUEST_TIMEOUT/.test(longLength.raw), longLength.raw.slice(0, 160));
  check('408 stänger anslutningen', /Connection: close/i.test(longLength.raw), longLength.raw.slice(0, 200));

  const partial = await rawRequest(server.port, {
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': String(Buffer.byteLength(exact)),
    },
    body: exact.slice(0, 1), omitLength: true, timeoutMs: 3000,
  });
  check('en påbörjad men aldrig avslutad auth-body stängs med 408',
    partial.status === 408 && !partial.timeout, partial.raw.slice(0, 160));

  // H3.6.98: en kropp som kommer i flera delar med pauser under tidsgränsen
  // ska behandlas som en vanlig kropp. Tidigare fanns bara chunked encoding.
  const fragmented = await fragmentedRequest(server.port, exact, { chunkSize: 4096, gapMs: 40 });
  check('en kropp som kommer i flera delar med pauser accepteras',
    fragmented.status === 200, fragmented.raw.slice(0, 160));

  const beforeAbort = counts();
  const aborted = await fragmentedRequest(server.port, exact, { chunkSize: 2048, gapMs: 30, destroyAfter: 2048 });
  await sleep(200);
  check('en avbruten anslutning mitt i kroppen skapar inga rader',
    aborted.destroyed === true && JSON.stringify(counts()) === JSON.stringify(beforeAbort),
    `${aborted.status} ${JSON.stringify(beforeAbort)} -> ${JSON.stringify(counts())}`);
  const afterAbort = await postJson(server, '/api/auth/login', { email, password: PASSWORD });
  check('servern svarar normalt efter en avbruten anslutning',
    afterAbort.status === 200, afterAbort.text.slice(0, 120));

  const badOrigin = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' }, body: '{}',
  });
  check('fel ursprung ger 403 och stänger anslutningen',
    badOrigin.status === 403 && /Connection: close/i.test(badOrigin.raw), badOrigin.raw.slice(0, 160));

  const notFound = await rawRequest(server.port, {
    path: '/api/does-not-exist', headers: { 'Content-Type': 'application/json' }, body: '{}',
  });
  check('okänd POST ger 404 och stänger anslutningen',
    notFound.status === 404 && /Connection: close/i.test(notFound.raw), notFound.raw.slice(0, 160));

  // ------------------------------------------- Content-Type och JSON
  const wrongType = await rawRequest(server.port, {
    headers: { 'Content-Type': 'text/plain' }, body: exact, timeoutMs: 2000,
  });
  check('fel Content-Type avvisas med 415', wrongType.status === 415, wrongType.raw.slice(0, 120));
  check('415 stänger anslutningen', /Connection: close/i.test(wrongType.raw), wrongType.raw.slice(0, 200));

  const missingType = await rawRequest(server.port, {
    headers: {}, body: exact,
  });
  check('saknad Content-Type men giltig JSON accepteras', missingType.status === 200, missingType.raw.slice(0, 120));

  // Samma 16 KiB-gräns ska gälla alla auth-vägar, inte bara login. De här
  // förfrågningarna saknar autentisering; bodytaket ska ändå slå till först.
  const authPaths = [
    ['POST', '/api/auth/login'], ['POST', '/api/auth/register'],
    ['POST', '/api/auth/reset'], ['DELETE', '/api/auth/account'],
    ['POST', '/api/parent/active-child'],
  ];
  for (const [method, authPath] of authPaths) {
    const result = await rawRequest(server.port, {
      method, path: authPath, headers: { 'Content-Type': 'application/json' }, body: above,
      timeoutMs: 3000,
    });
    check(`${method} ${authPath} avvisar body över 16 KiB med 413`,
      result.status === 413 && /Connection: close/i.test(result.raw), result.raw.slice(0, 140));
  }

  const nullBodies = [];
  for (const authPath of ['/api/auth/login', '/api/auth/register', '/api/auth/reset', '/api/auth/forgot']) {
    nullBodies.push(await rawRequest(server.port, {
      path: authPath, headers: { 'Content-Type': 'application/json' }, body: 'null',
    }));
  }
  check('JSON null ger validerings- eller neutralt svar i stället för 500',
    nullBodies.every((entry) => [200, 400, 401].includes(entry.status)),
    JSON.stringify(nullBodies.map((entry) => entry.status)));

  const broken = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: '{"email":',
  });
  check('trasig JSON ger 400 BAD_JSON', broken.status === 400 && /BAD_JSON/.test(broken.raw),
    broken.raw.slice(0, 120));

  const beforeDeep = counts();
  const deep = `${'['.repeat(8000)}0${']'.repeat(8000)}`;
  const deepResult = await rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: deep,
  });
  check('mycket djupt JSON ger kontrollerat svar, inte 500',
    deepResult.status === 400 || deepResult.status === 401, `${deepResult.status} ${deepResult.raw.slice(0, 100)}`);
  check('djupt JSON ändrar inte användare/sessioner/tokens',
    JSON.stringify(counts()) === JSON.stringify(beforeDeep));

  // ------------------------------------- samtidiga stora bodies
  const rssKb = () => {
    try {
      return Number(/VmRSS:\s+(\d+)\s+kB/.exec(fs.readFileSync(`/proc/${server.pid()}/status`, 'utf8'))?.[1] ?? 0);
    } catch { return 0; }
  };
  const beforeRss = rssKb();
  const beforeBurst = counts();
  // H3.6.98: tre för stora kroppar först, så att anslutningar, HTTP-parsern
  // och felvägen är varma. Utan uppvärmning kunde den första bursten betala
  // för engångsarbete och närma sig tidsgränsen på en långsam maskin.
  const warmupBurst = await Promise.all(Array.from({ length: 3 }, () => rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: above,
  })));
  check('uppvärmningsbursten avvisar alla tre med 413',
    warmupBurst.every((entry) => entry.status === 413), JSON.stringify(warmupBurst.map((entry) => entry.status)));
  const started = Date.now();
  const bigBurst = await Promise.all(Array.from({ length: 20 }, () => rawRequest(server.port, {
    headers: { 'Content-Type': 'application/json' }, body: above,
  })));
  const elapsed = Date.now() - started;
  const afterBurst = counts();
  check('20 samtidiga för stora bodies avvisas alla med 413',
    bigBurst.every((entry) => entry.status === 413), JSON.stringify(bigBurst.map((entry) => entry.status)));
  check('stora bodies når varken DB eller scrypt-kön',
    JSON.stringify(afterBurst) === JSON.stringify(beforeBurst)
    && elapsed < 1500, `${elapsed} ms ${JSON.stringify(beforeBurst)} -> ${JSON.stringify(afterBurst)}`);
  await sleep(100);
  const afterRss = rssKb();
  console.log(`     body-burst: ${elapsed} ms, RSS ${beforeRss} -> ${afterRss} kB`);
  check('minnet växer inte okontrollerat av stora bodies', afterRss - beforeRss < 100 * 1024,
    `${beforeRss} -> ${afterRss} kB`);

  // Normal inloggning fungerar fortfarande efter alla avvisningar.
  const recovered = await postJson(server, '/api/auth/login', { email, password: PASSWORD });
  check('normal inloggning fungerar efter body-testerna', recovered.status === 200, recovered.text.slice(0, 100));
  check('databasens integrity_check är OK', db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok'
    && db.prepare('PRAGMA foreign_key_check').all().length === 0);

  db.close();

  // Efter alla avvisade kroppar ska varken scrypt-kön eller admission ha kvar
  // något arbete. Avstängningsloggen är den säkra kanalen för de räknarna.
  await server.stop();
  check('scrypt-kön och admission är tomma efter body-testerna',
    /Scrypt-kö vid avstängning: aktiva=0, väntande=0/.test(server.log())
    && /Admission vid avstängning: aktiva=0, låga=0, konton=0, källor=0/.test(server.log()),
    server.log().slice(-500));
} finally {
  if (server && server.alive()) await server.stop();
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
