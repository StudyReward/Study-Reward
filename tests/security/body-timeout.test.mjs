// H3.6.97 (§5): tidsgräns för vanliga JSON- och uppladdningskroppar.
//
// Auth-kroppar och Stripe-webhooken hade redan en tidsgräns. En vanlig JSON-
// kropp eller en uppladdning kunde däremot hålla en socket (och buffrad data)
// i upp till Nodes 300-sekundersstandard. Testet skickar halvfärdiga kroppar
// mot en isolerad server och kontrollerar 408, stängd anslutning, att ingen
// deldata sparas och att servern återhämtar sig direkt efteråt.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';

import { check, summary, startServer } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-body-timeout-'));
const PASSWORD = 'Password12345';
const TIMEOUT = 400;

const statusOf = (raw) => Number((/^HTTP\/1\.[01] (\d{3})/.exec(raw) || [])[1] || 0);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Skickar headers och en liten del av kroppen, sedan ingenting. */
function partial(port, { urlPath, source = null, declaredLength = 500, sendBytes = 8 }) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    let raw = '';
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ status: statusOf(raw), raw });
    };
    const timer = setTimeout(() => { socket.destroy(); finish(); }, 5000);
    socket.on('connect', () => {
      socket.write([
        `POST ${urlPath} HTTP/1.1`,
        `Host: 127.0.0.1:${port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        `Content-Length: ${declaredLength}`,
        ...(source ? [`X-Forwarded-For: ${source}`] : []),
        '', '',
      ].join('\r\n'));
      if (sendBytes > 0) socket.write('{"na');
    });
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
    socket.on('close', finish);
    socket.on('error', finish);
  });
}

async function post(server, urlPath, body) {
  const response = await fetch(`${server.base}${urlPath}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, text };
}

let server = null;
try {
  server = await startServer({
    label: 'body-timeout',
    dataDir: path.join(WORK, 'data'),
    cleanup: false,
    env: {
      JSON_BODY_TIMEOUT_MS: String(TIMEOUT),
      UPLOAD_BODY_TIMEOUT_MS: String(TIMEOUT),
      TRUST_PROXY: '1',
      TRUST_PROXY_HOPS: '1',
    },
  });

  // ------------------------------------------------- normal JSON-kropp
  const registered = await post(server, '/api/auth/register', {
    email: `body-timeout-${Date.now()}@example.test`, password: PASSWORD, name: 'Body Timeout',
  });
  check('normal registrering fungerar med tidsgränsen aktiv', registered.status === 201,
    registered.text.slice(0, 120));

  const usersBefore = (() => {
    const db = server.openDb();
    const n = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    db.close();
    return n;
  })();

  // ------------------------------------------- långsam JSON-kropp
  const slowJson = await partial(server.port, { urlPath: '/api/study/session/start' });
  check('en långsam vanlig JSON-kropp får 408 vid tidsgränsen', slowJson.status === 408,
    `${slowJson.status} ${slowJson.raw.slice(0, 120)}`);
  check('408-svaret stänger anslutningen', /Connection: close/i.test(slowJson.raw),
    slowJson.raw.slice(0, 200));
  check('408-svaret är ett kontrollerat fel, inte 500',
    /REQUEST_TIMEOUT/.test(slowJson.raw) && !/SERVER_ERROR/.test(slowJson.raw),
    slowJson.raw.slice(0, 200));

  // ------------------------------------------------ långsam uppladdning
  const slowUpload = await partial(server.port, { urlPath: '/api/uploads', declaredLength: 100_000 });
  check('en långsam uppladdningskropp får 408 vid tidsgränsen', slowUpload.status === 408,
    `${slowUpload.status} ${slowUpload.raw.slice(0, 120)}`);
  check('uppladdningens 408 stänger anslutningen', /Connection: close/i.test(slowUpload.raw),
    slowUpload.raw.slice(0, 200));

  // Ingen halv fil får ha skapats i lagringskatalogen.
  const uploadRoot = path.join(WORK, 'data', 'uploads');
  const leftovers = (() => {
    try {
      return fs.readdirSync(uploadRoot, { recursive: true })
        .filter((entry) => String(entry).endsWith('.part'));
    } catch {
      return [];
    }
  })();
  check('inga tempfiler lämnas kvar efter en avbruten kropp', leftovers.length === 0,
    JSON.stringify(leftovers));

  const usersAfter = (() => {
    const db = server.openDb();
    const n = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    db.close();
    return n;
  })();
  check('avbrutna kroppar ändrade inte databasen', usersAfter === usersBefore,
    `${usersBefore} -> ${usersAfter}`);

  // ---------------------------------------------------- återhämtning
  await sleep(100);
  const recovered = await post(server, '/api/auth/login', {
    email: 'nobody@example.test', password: PASSWORD,
  });
  check('servern svarar normalt direkt efter tidsgränserna', recovered.status === 401,
    String(recovered.status));

  // En fullt utskickad men för stor JSON-kropp ska fortfarande ge 413, inte 408.
  const big = await post(server, '/api/study/session/start', { padding: 'x'.repeat(1024 * 1024 + 10) });
  check('för stor JSON-kropp ger fortfarande 413', big.status === 413, String(big.status));

  const db = server.openDb();
  check('databasen är hel efter tidsgränserna',
    db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok'
    && db.prepare('PRAGMA foreign_key_check').all().length === 0);
  db.close();
} finally {
  if (server && server.alive()) await server.stop();
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
