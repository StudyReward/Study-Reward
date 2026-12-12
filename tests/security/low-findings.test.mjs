#!/usr/bin/env node
// Regressionstest för STEG 5 (låga fynd):
//   L1  en trasig cookie ger ett kontrollerat 400-svar, inte 500,
//   L2  en request-target som börjar med // avvisas,
//   L3  inlösen av Premium-koder är spärrat mot massgissning,
//   L4  en tillfälligt upptagen dokumenttolkning ger 503, inte 422,
//   L5  en relativ DATA_DIR fungerar fortfarande för uppladdade filer,
//   L6  HTTP/1.0 utan Host-header accepteras (Host krävs bara i HTTP/1.1).
// Servern körs som egen process med tillfällig DATA_DIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

async function startRelativeDataDirServer() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-relativ-'));
  const port = await freePort();
  const child = spawn(process.execPath, [path.join(ROOT, 'server/index.mjs')], {
    cwd: tmp,
    env: {
      ...process.env,
      NODE_ENV: 'test',
      // Relativ datakatalog: servern måste göra den absolut själv, annars
      // fallerar kontrollen att en uppladdad fil ligger under lagringskatalogen.
      DATA_DIR: 'data',
      PORT: String(port),
      HOST: '127.0.0.1',
      COOKIE_SECURE: '0',
      APP_ORIGIN: '',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });
  const base = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 20_000;
  let ready = false;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${base}/api/health`);
      if (response.ok) { ready = true; break; }
    } catch { /* lyssnar inte än */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const stop = () => {
    child.kill('SIGKILL');
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ }
  };
  return { base, ready, log: () => log, stop, tmp };
}

const app = await startServer({ label: 'laga-fynd', env: { EXTRACT_TIMEOUT_MS: '1' } });

try {
  // --- L1: trasig procentkodning i cookien --------------------------------
  const brokenCookie = await fetch(`${app.base}/api/auth/me`, {
    headers: { Cookie: 'sr_session=%E0%A4%A' },
  });
  const brokenBody = await brokenCookie.text();
  check('trasig cookie ger 400', brokenCookie.status === 400, `${brokenCookie.status} ${brokenBody.slice(0, 200)}`);
  check('svaret förklarar cookiefelet', /BAD_COOKIE/.test(brokenBody), brokenBody.slice(0, 200));
  check('servern lever efter den trasiga cookien', app.alive(), app.log());

  // --- L2: //authority i request-target -----------------------------------
  const networkForm = await app.raw('GET //evil.test/api/health HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n');
  check('request-target som börjar med // avvisas med 400',
    networkForm.status === 400, networkForm.raw || JSON.stringify(networkForm));

  const health = await app.client().get('/api/health');
  check('vanliga anrop fungerar efter avvisningen', health.status === 200);

  // --- L6: HTTP/1.0 utan Host ---------------------------------------------
  const http10 = await app.raw('GET /api/health HTTP/1.0\r\n\r\n');
  check('HTTP/1.0 utan Host accepteras', http10.status === 200, http10.raw || JSON.stringify(http10));
  const http11NoHost = await app.raw('GET /api/health HTTP/1.1\r\nConnection: close\r\n\r\n');
  check('HTTP/1.1 utan Host avvisas fortfarande',
    http11NoHost.status === 400, http11NoHost.raw || JSON.stringify(http11NoHost));

  // --- L3: spärr mot massgissning av Premium-koder ------------------------
  const api = app.client();
  const registered = await app.register({ client: api, name: 'Kodtest' });
  check('konto kan registreras', registered.result.status === 201, registered.result.text);

  let rejected = 0;
  for (let i = 0; i < 10; i += 1) {
    const attempt = await api.post('/api/subscription/redeem', { code: `SRP-FEL-${i}` });
    if (attempt.status === 400) rejected += 1;
  }
  check('tio felaktiga koder nekas', rejected === 10, `nekade ${rejected}`);

  const blocked = await api.post('/api/subscription/redeem', { code: 'SRP-FEL-SIST' });
  check('elfte försöket spärras med 429',
    blocked.status === 429 && blocked.body?.error?.code === 'RATE_LIMITED', blocked.text);

  // --- L4: dokumenttolkning som inte hinner klart -------------------------
  const upload = await api.post('/api/uploads', {
    name: 'anteckningar.txt',
    mime: 'text/plain',
    data: Buffer.from('Hej, det här är en textfil.').toString('base64'),
  });
  check('tolkning som avbryts ger 503, inte 422',
    upload.status === 503 && upload.body?.error?.code === 'EXTRACT_UNAVAILABLE', upload.text);

  const blockedCode = await api.get('/api/health');
  check('servern lever efter alla låga fynd', blockedCode.status === 200, app.log().slice(-400));

  // --- L5: relativ DATA_DIR ----------------------------------------------
  {
    const relative = await startRelativeDataDirServer();
    try {
      check('servern startar med relativ DATA_DIR', relative.ready, relative.log().slice(-400));
      const registration = await fetch(`${relative.base}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: `relativ-${Math.random().toString(36).slice(2, 8)}@example.test`,
          password: 'Lösenord12345',
          name: 'Relativ',
        }),
      });
      const cookie = (registration.headers.getSetCookie?.() ?? [])
        .find((line) => /^(__Host-)?sr_session=/.test(line))?.split(';')[0] ?? '';
      check('konto kan registreras med relativ DATA_DIR', registration.status === 201, String(registration.status));

      const upload = await fetch(`${relative.base}/api/uploads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie, 'X-Requested-With': 'studyreward' },
        body: JSON.stringify({ name: 'relativ.png', mime: 'image/png', data: PNG }),
      });
      const uploaded = await upload.json().catch(() => null);
      check('uppladdning fungerar med relativ DATA_DIR',
        upload.status === 201 && Boolean(uploaded?.upload?.id), `${upload.status}`);

      const file = await fetch(`${relative.base}/api/uploads/${uploaded?.upload?.id}/file`, {
        headers: { Cookie: cookie },
      });
      check('filen kan hämtas med relativ DATA_DIR',
        file.status === 200 && file.headers.get('content-type') === 'image/png',
        `${file.status} ${file.headers.get('content-type')}`);
    } finally {
      relative.stop();
    }
  }
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
