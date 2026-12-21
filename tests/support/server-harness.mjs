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

// En enda exit-hook för alla servrar i processen. Tidigare registrerades en
// lyssnare per startServer, vilket gav MaxListenersExceededWarning i en lång
// testsvit och läckte lyssnare. Nu dödas bara de barn som fortfarande lever.
const liveChildren = new Set();
let exitHookInstalled = false;
function trackChild(child) {
  liveChildren.add(child);
  if (!exitHookInstalled) {
    exitHookInstalled = true;
    process.on('exit', () => {
      for (const live of liveChildren) {
        if (live.pid && live.exitCode === null && live.signalCode === null) {
          try { live.kill('SIGKILL'); } catch { /* redan borta */ }
        }
      }
    });
  }
  child.once('exit', () => liveChildren.delete(child));
  child.once('error', () => liveChildren.delete(child));
}

/**
 * Startar servern. `dataDir` låter flera processer dela en tillfällig databas
 * (används för att pröva samtidighet); då äger testet katalogen och `cleanup`
 * ska vara false så att den inte raderas av misstag.
 *
 * H3.6.43 (L-7): katalogen skapas före allt annat, så varje felväg – ett
 * misslyckat spawn, ett barn som dör före health-svaret eller en tidsgräns –
 * måste städa den innan felet kastas vidare. Städningen får aldrig dölja det
 * ursprungliga felet: misslyckas den läggs den till i felmeddelandet i stället.
 * `spawnCommand` och `removeDir` finns bara för att regressionstestet ska kunna
 * framkalla felvägarna deterministiskt.
 */
export async function startServer({
  label = 'api', env: overrides = {}, dataDir: sharedDataDir = '', cleanup = true,
  spawnCommand = null, removeDir = null,
} = {}) {
  const ownDir = sharedDataDir ? null : fs.mkdtempSync(path.join(os.tmpdir(), `sr-${label}-`));
  let child = null;
  let exited = null;
  let stopped = false;
  // Ett barn som aldrig skapades har ingen pid och får aldrig skickas signal
  // till. Signalering sker bara mot en levande, verklig process.
  const childAlive = () => Boolean(child) && Boolean(child.pid)
    && child.exitCode === null && child.signalCode === null;
  // Städar bara den egna katalogen. En delad datakatalog ägs av anroparen, och
  // med cleanup: false lämnas katalogen medvetet kvar.
  const removeOwnDir = () => {
    if (!cleanup || !ownDir) return null;
    try {
      (removeDir ?? ((dir) => fs.rmSync(dir, { recursive: true, force: true })))(ownDir);
      return null;
    } catch (error) {
      return error;
    }
  };
  // Lägger ett städningsfel efter det ursprungliga felet i stället för att
  // ersätta det. Den ursprungliga orsaken ligger kvar i `cause`.
  const withCleanupFailure = (error) => {
    const cleanupError = removeOwnDir();
    if (!cleanupError) return error;
    const wrapped = new Error(
      `${error?.message ?? String(error)}\nStädning av ${ownDir} misslyckades: ${cleanupError.message}`,
    );
    wrapped.cause = error;
    return wrapped;
  };

  try {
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
      'PAYMENTS_ENABLED', 'PAYMENT_BANKGIRO', 'PAYMENT_SWISH', 'PAYMENT_EMAIL', 'PAYMENT_RECIPIENT',
      'STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'STRIPE_API_BASE', 'REQUIRE_EMAIL_VERIFICATION',
      'ADMIN_EMAIL',
      // E-postutskick ska aldrig gå till en riktig tjänst från testsviten.
      'RESEND_API_KEY', 'MAIL_FROM', 'RESEND_API_BASE',
      // Utgående webhooks ska aldrig gå till riktig Svix från testsviten.
      'SVIX_API_KEY', 'SVIX_SERVER_URL', 'OUTBOX_RETRY_BASE_MS']) {
      delete env[key];
    }
    // Standard för testsviten. Ett test som prövar en annan administratör
    // skickar ADMIN_EMAIL i overrides; undefined stänger av admin helt.
    env.ADMIN_EMAIL = 'test-admin@example.test';
    Object.assign(env, overrides);
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete env[key];
    }
    const adminEmail = String(env.ADMIN_EMAIL ?? '').trim().toLowerCase();

    const command = spawnCommand ?? { path: process.execPath, args: ['server/index.mjs'] };
    child = spawn(command.path ?? process.execPath, command.args ?? ['server/index.mjs'], {
      cwd: command.cwd ?? ROOT, env, stdio: ['ignore', 'pipe', 'pipe'],
    });
    let log = '';
    let spawnError = null;
    child.stdout.on('data', (chunk) => { log += chunk; });
    child.stderr.on('data', (chunk) => { log += chunk; });
    // 'close' (inte 'exit') väntar tills stdio är tömt, så att loggen är
    // fullständig när den används i felmeddelandet. Ett spawn-fel ger inget
    // 'close': promisen måste ändå resolva, annars hänger både startförsöket
    // och städningen.
    exited = new Promise((resolve) => {
      child.once('close', (code, signal) => resolve({ code, signal }));
      child.once('error', (error) => {
        spawnError = error;
        resolve({ code: null, signal: null, error });
      });
    });
    trackChild(child);

    const base = `http://127.0.0.1:${port}`;
    let ready = false;
    const deadline = Date.now() + 20_000;
    while (Date.now() < deadline) {
      // Ett barn som inte kunde startas eller redan har dött kan aldrig svara;
      // vänta inte ut hela tidsgränsen.
      if (spawnError || !childAlive()) break;
      try {
        const response = await fetch(`${base}/api/health`);
        if (response.ok) { ready = true; break; }
      } catch { /* servern lyssnar inte än */ }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    if (!ready) {
      // Om barnet redan är borta, vänta in 'close' så att loggen och ett
      // eventuellt spawn-fel hinner registreras. Ett levande barn som bara är
      // långsamt får inte väntas in här – det dödas i catch i stället.
      if (!spawnError && !childAlive()) {
        try { await exited; } catch { /* redan avslutad */ }
      }
      throw new Error(spawnError
        ? `servern kunde inte startas: ${spawnError.message}`
        : `servern startade inte:\n${log}`);
    }

    /** Skickar en signal utan att vänta. Returnerar false om barnet redan är borta. */
    const sendSignal = (signal) => {
      if (!childAlive()) return false;
      child.kill(signal);
      return true;
    };

    const stop = async (signal = 'SIGTERM') => {
      // Idempotent: en andra stop ska varken signalera igen eller städa en
      // katalog som redan är borta. Städningsfel här får inte kasta, eftersom
      // stop anropas i finally-block.
      if (stopped) return;
      stopped = true;
      if (childAlive()) {
        child.kill(signal);
        await exited;
      }
      removeOwnDir();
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
      // H3.7.29: API-svaret är medvetet generiskt och innehåller ingen
      // kontodata, så att en registrering inte kan användas för att räkna upp
      // konton. Testharneset lägger därför till det skapade kontot från
      // testdatabasen, så att tester kan adressera det (t.ex. göra det till
      // admin). Detta är aldrig en del av HTTP-svaret.
      if (result.status === 201) {
        try {
          const db = openDb();
          try {
            const row = db.prepare('SELECT id, email, display_name, role, created_at, email_verified_at FROM users WHERE email = ?')
              .get(String(payload.email).trim().toLowerCase());
            if (row && result.body && typeof result.body === 'object' && !result.body.user) {
              const isAdminRow = row.role === 'admin'
                || (Boolean(adminEmail) && row.email.trim().toLowerCase() === adminEmail);
              result.body.user = {
                id: row.id,
                email: row.email,
                name: row.display_name,
                role: isAdminRow ? 'admin' : 'student',
                isAdmin: isAdminRow,
                createdAt: row.created_at,
                emailVerified: Boolean(row.email_verified_at),
              };
            }
          } finally {
            db.close();
          }
        } catch { /* databasen kan redan vara stängd */ }
      }
      return { api, payload, result };
    };

    return {
      port, base, dataDir, client, raw: (payload, timeoutMs) => rawRequest(port, payload, timeoutMs),
      register, email, openDb, stop, sendSignal, pid: () => child?.pid ?? null,
      alive: childAlive, log: () => log, exited,
    };
  } catch (error) {
    if (childAlive()) {
      try { child.kill('SIGKILL'); } catch { /* redan borta */ }
    }
    if (exited) {
      try { await exited; } catch { /* redan avslutad */ }
    }
    throw withCleanupFailure(error);
  }
}
