// Startar appservern som en egen process mot en tillfällig datakatalog.
//
// Testerna rör aldrig live-databasen, riktiga användarkonton eller riktiga
// betalningar: DATA_DIR pekar på en katalog under TMPDIR som städas vid
// avslut, och Stripe-anrop går mot en lokal attrapp när testet begär det.
import fs from 'node:fs';
import os from 'node:os';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

let pass = 0;
let fail = 0;

export function check(name, ok, detail = '') {
  if (ok) {
    pass += 1;
    console.log(`PASS ${name}`);
    return true;
  }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
  return false;
}

export function summary() {
  console.log(`\n${pass} PASS, ${fail} FAIL`);
  return fail;
}

export function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

/** Skickar rå HTTP-text och läser svarets statusrad. Används för trasiga meddelanden. */
function rawRequest(port, payload, timeoutMs = 5000) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    let data = '';
    let settled = false;
    const finish = (extra = {}) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const match = /^HTTP\/1\.[01] (\d{3})/.exec(data);
      resolve({ status: match ? Number(match[1]) : 0, raw: data, ...extra });
    };
    const timer = setTimeout(() => {
      socket.destroy();
      finish({ timeout: true });
    }, timeoutMs);
    socket.on('connect', () => socket.write(payload));
    socket.on('data', (chunk) => { data += chunk.toString('utf8'); });
    socket.on('end', () => finish());
    socket.on('close', () => finish());
    socket.on('error', () => finish({ error: true }));
  });
}

/**
 * Startar servern. `dataDir` låter flera processer dela en tillfällig databas
 * (används för att pröva samtidighet); då äger testet katalogen och `cleanup`
 * ska vara false så att den inte raderas av misstag.
 */
export async function startServer({ label = 'api', env: overrides = {}, dataDir: sharedDataDir = '', cleanup = true } = {}) {
  const ownDir = sharedDataDir ? null : fs.mkdtempSync(path.join(os.tmpdir(), `sr-${label}-`));
  const dataDir = sharedDataDir || path.join(ownDir, 'data');
  fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  const port = await freePort();
  const env = {
    ...process.env,
    NODE_ENV: 'test',
    DATA_DIR: dataDir,
    PORT: String(port),
    HOST: '127.0.0.1',
    COOKIE_SECURE: '0',
  };
  for (const key of ['APP_ORIGIN', 'APP_ORIGINS', 'TRUST_PROXY', 'TRUST_PROXY_HOPS',
    'TRUST_CF_CONNECTING_IP', 'RATE_LIMIT_STORE', 'RATE_LIMIT_DISABLED',
    'COOKIE_SAMESITE', 'COOKIE_PARTITIONED', 'PAYMENT_RECONCILIATION',
    'STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'STRIPE_API_BASE', 'REQUIRE_EMAIL_VERIFICATION',
    // E-postutskick ska aldrig gå till en riktig tjänst från testsviten.
    'RESEND_API_KEY', 'MAIL_FROM',
    // Utgående webhooks ska aldrig gå till riktig Svix från testsviten.
    'SVIX_API_KEY', 'SVIX_SERVER_URL', 'OUTBOX_RETRY_BASE_MS']) {
    delete env[key];
  }
  Object.assign(env, overrides);
  for (const [key, value] of Object.entries(env)) {
    if (value === undefined) delete env[key];
  }

  const child = spawn(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });
  const exited = new Promise((resolve) => child.on('exit', (code, signal) => resolve({ code, signal })));
  const alive = () => child.exitCode === null && child.signalCode === null;
  process.on('exit', () => { if (alive()) child.kill('SIGKILL'); });

  const base = `http://127.0.0.1:${port}`;
  let ready = false;
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${base}/api/health`);
      if (response.ok) { ready = true; break; }
    } catch { /* servern lyssnar inte än */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  if (!ready) {
    child.kill('SIGKILL');
    throw new Error(`servern startade inte:\n${log}`);
  }

  const stop = async () => {
    if (alive()) {
      child.kill('SIGTERM');
      await exited;
    }
    if (cleanup && ownDir) {
      try { fs.rmSync(ownDir, { recursive: true, force: true }); } catch { /* redan borta */ }
    }
  };

  /** Klientsession med egen cookieburk, som webbläsaren fast på serversidan. */
  const client = () => {
    let cookie = '';
    const call = async (method, urlPath, body, options = {}) => {
      // H3.6.13: samma CSRF-header som den riktiga klienten skickar.
      const headers = { 'X-Requested-With': 'studyreward', ...(options.headers || {}) };
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      if (cookie) headers.Cookie = cookie;
      const response = await fetch(`${base}${urlPath}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      for (const line of response.headers.getSetCookie?.() ?? []) {
        const pair = line.split(';')[0];
        const [name, value] = pair.split('=');
        if (name === 'sr_session') cookie = value ? pair : '';
      }
      const text = await response.text();
      let parsed = null;
      try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
      return { status: response.status, body: parsed, text };
    };
    return {
      get: (urlPath) => call('GET', urlPath),
      post: (urlPath, body = {}, options) => call('POST', urlPath, body, options),
      put: (urlPath, body = {}, options) => call('PUT', urlPath, body, options),
      del: (urlPath, body = {}, options) => call('DELETE', urlPath, body, options),
      get cookie() { return cookie; },
      set cookie(value) { cookie = value; },
    };
  };

  const openDb = () => {
    const db = new DatabaseSync(path.join(dataDir, 'studyreward.db'));
    db.exec('PRAGMA busy_timeout = 5000');
    return db;
  };

  const email = () => `test-${Math.random().toString(36).slice(2, 10)}@example.test`;

  const register = async (options = {}) => {
    const api = options.client ?? client();
    const payload = {
      email: options.email ?? email(),
      password: options.password ?? 'Lösenord12345',
      name: options.name ?? 'Test Elev',
    };
    const result = await api.post('/api/auth/register', payload);
    return { api, payload, result };
  };

  return {
    port, base, dataDir, client, raw: (payload, timeoutMs) => rawRequest(port, payload, timeoutMs),
    register, email, openDb, stop, alive, log: () => log, exited,
  };
}
