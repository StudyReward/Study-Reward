#!/usr/bin/env node
// H3.6.93: kapacitetsmätning för 4 vCPU (och andra maskiner).
//
// Skriptet startar den riktiga servern mot en isolerad, tom DATA_DIR och kör
//  1. en sustained-fas (standard 300 s) med inloggning, fel lösenord och okända
//     adresser, samtidigt som health-proben mäter event-loopens latens,
//  2. en kort burst från en enda källa (18 samtidiga försök),
//  3. en fairness-burst från 30 oberoende källor,
//  4. ett AI-anrop (bara om AI är konfigurerat, annars NOT_VERIFIED),
//  5. återhämtning och en kontrollerad SIGTERM.
//
// Allt skrivs som en JSON-rad med `nproc` och `cores` inbakade, så att ett
// resultat från en 2 vCPU-maskin aldrig kan förväxlas med 4 vCPU.
//
// Trösklarna är kopierade från tests/security/sustained-load.test.mjs och
// docs/capacity-4vcpu.md. De får inte sänkas för att få ett PASS.
//
// Användning:
//   node scripts/capacity-4vcpu.mjs --data-dir /tmp/capacity-4vcpu-data
//   node scripts/capacity-4vcpu.mjs --data-dir /tmp/cap --seconds 300 --mode mixed
//
// Skriptet vägrar köra mot projektets data/ eller en katalog som redan
// innehåller en databas: produktionsdata får aldrig användas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Oföränderliga gates (samma värden som sustained-load-testet).
const THRESHOLDS = Object.freeze({
  p95Ms: 5_000,
  maxMs: 20_000,
  healthMaxMs: 2_000,
  peakRssKb: 900 * 1024,
  authSourceBurstOk: 4,
  authSourceBurstBusy: 14,
});

const PASSWORD = 'Password12345';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function parseArgs(argv) {
  const out = { dataDir: null, seconds: 300, mode: 'login', burst: true };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--data-dir') out.dataDir = argv[i + 1] ?? null;
    else if (arg.startsWith('--data-dir=')) out.dataDir = arg.slice('--data-dir='.length);
    else if (arg === '--seconds') out.seconds = Number(argv[i + 1]);
    else if (arg.startsWith('--seconds=')) out.seconds = Number(arg.slice('--seconds='.length));
    else if (arg === '--mode') out.mode = argv[i + 1];
    else if (arg.startsWith('--mode=')) out.mode = arg.slice('--mode='.length);
    else if (arg === '--no-burst') out.burst = false;
  }
  return out;
}

function refuse(message) {
  console.error(`VÄGRAR: ${message}`);
  console.error('Använd ett tomt, isolerat --data-dir utanför projektets data/. Produktionsdata får aldrig användas.');
  process.exit(2);
}

function validateDataDir(value) {
  if (!value) refuse('--data-dir saknas. Skriptet kräver en isolerad datakatalog.');
  const resolved = path.resolve(value);
  const projectData = path.join(ROOT, 'data');
  if (resolved === projectData || resolved.startsWith(`${projectData}${path.sep}`)) {
    refuse(`${resolved} ligger under projektets data/.`);
  }
  if (fs.existsSync(resolved)) {
    const stat = fs.statSync(resolved);
    if (!stat.isDirectory()) refuse(`${resolved} är inte en katalog.`);
    const entries = fs.readdirSync(resolved);
    if (entries.length > 0) refuse(`${resolved} är inte tom (${entries.slice(0, 5).join(', ')}).`);
  } else {
    fs.mkdirSync(resolved, { recursive: true, mode: 0o700 });
  }
  return resolved;
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function request(base, method, urlPath, body, { xff = null, cookie = null, timeoutMs = 25_000 } = {}) {
  const started = process.hrtime.bigint();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${base}${urlPath}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        ...(xff ? { 'X-Forwarded-For': xff } : {}),
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await response.text();
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
    return {
      status: response.status,
      body: parsed,
      text,
      cookie: (response.headers.getSetCookie?.() ?? [])
        .find((line) => line.startsWith('sr_session='))?.split(';')[0] ?? null,
      ms: Number(process.hrtime.bigint() - started) / 1e6,
    };
  } catch (error) {
    return { status: 0, body: null, text: String(error?.message || error), cookie: null, ms: Number(process.hrtime.bigint() - started) / 1e6 };
  } finally {
    clearTimeout(timer);
  }
}

const rssKb = (pid) => {
  try {
    const status = fs.readFileSync(`/proc/${pid}/status`, 'utf8');
    return Number(/VmRSS:\s+(\d+)\s+kB/.exec(status)?.[1] ?? 0);
  } catch {
    return 0;
  }
};

/** utime+stime i clock ticks (USER_HZ = 100 på Linux). */
const cpuTicks = (pid) => {
  try {
    const stat = fs.readFileSync(`/proc/${pid}/stat`, 'utf8');
    const fields = stat.slice(stat.lastIndexOf(')') + 2).split(' ');
    // Efter ") " är fält 3 = state, alltså utime = index 11 och stime = index 12.
    return Number(fields[11]) + Number(fields[12]);
  } catch {
    return null;
  }
};

const percentile = (sorted, p) => (sorted.length
  ? sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))]
  : 0);

const statusCounts = (results) => results.reduce((acc, entry) => {
  const key = String(entry.status);
  acc[key] = (acc[key] || 0) + 1;
  return acc;
}, {});

const args = parseArgs(process.argv.slice(2));
const DATA_DIR = validateDataDir(args.dataDir);
const SECONDS = Math.max(10, Math.min(600, Number(args.seconds) || 300));
const MODE = args.mode === 'mixed' ? 'mixed' : 'login';
const CORES = os.cpus().length;

if (CORES < 4) {
  console.error(`VARNING: nproc=${CORES}. Ett resultat härifrån är INTE ett 4 vCPU-resultat och får inte rapporteras som PASS för 4 vCPU-kravet.`);
}

// ---------------------------------------------------------------- server
const port = await freePort();
const base = `http://127.0.0.1:${port}`;
const log = [];
const child = spawn(process.execPath, [path.join(ROOT, 'server/index.mjs')], {
  cwd: ROOT,
  env: {
    ...process.env,
    NODE_ENV: 'test',
    DATA_DIR,
    PORT: String(port),
    HOST: '127.0.0.1',
    COOKIE_SECURE: '0',
    APP_ORIGIN: '',
    APP_ORIGINS: '',
    TRUST_PROXY: '1',
    TRUST_PROXY_HOPS: '1',
    SHUTDOWN_TIMEOUT_MS: '10000',
    // En 4 vCPU-mätning får inte råka använda produktionsnycklar.
    STRIPE_SECRET_KEY: '',
    SVIX_API_KEY: '',
    RESEND_API_KEY: '',
    OPENAI_API_KEY: '',
    GROQ_API_KEY: '',
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});
child.stdout.on('data', (chunk) => log.push(String(chunk)));
child.stderr.on('data', (chunk) => log.push(String(chunk)));
const serverLog = () => log.join('');
const exited = new Promise((resolve) => child.once('exit', (code, signal) => resolve({ code, signal })));
const pid = child.pid;

try {
  const deadline = Date.now() + 30_000;
  let ready = false;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${base}/api/health`);
      if (response.ok) { ready = true; break; }
    } catch { /* lyssnar inte än */ }
    await sleep(100);
  }
  if (!ready) {
    console.error('Servern startade inte. Logg:', serverLog().slice(-2000));
    child.kill('SIGKILL');
    process.exit(1);
  }
  const health = await fetch(`${base}/api/health`).then((r) => r.json()).catch(() => null);
  const aiConfigured = Boolean(health?.ai?.configured);

  // ------------------------------------------------------------ konton
  const accounts = [];
  for (let i = 0; i < 4; i += 1) {
    const email = `cap-${MODE}-${i}-${crypto.randomUUID()}@example.test`;
    const registered = await request(base, 'POST', '/api/auth/register', { email, password: PASSWORD, name: `Cap ${i}` }, { xff: `198.18.${i + 1}.1` });
    if (registered.status !== 201) {
      console.error(`Kontot ${i} kunde inte skapas: ${registered.status} ${registered.text.slice(0, 200)}`);
      child.kill('SIGKILL');
      process.exit(1);
    }
    accounts.push({ email, source: `198.18.1.${i + 1}` });
  }

  // ---------------------------------------------------------- sustained
  const baselineRssKb = rssKb(pid);
  let peakRssKb = baselineRssKb;
  const results = [];
  const healthMs = [];
  const cpuSamples = [];
  let sourceCounter = 0;
  const uniqueSource = () => {
    sourceCounter += 1;
    return `203.0.${Math.floor(sourceCounter / 250) % 250}.${(sourceCounter % 250) + 1}`;
  };

  const start = Date.now();
  const end = start + SECONDS * 1000;
  let unknownIndex = 0;
  const worker = async (index) => {
    const account = accounts[index];
    while (Date.now() < end) {
      const before = Date.now();
      const roll = Math.random();
      let result;
      if (MODE === 'login') {
        if (roll < 0.8) result = await request(base, 'POST', '/api/auth/login', { email: account.email, password: PASSWORD }, { xff: account.source });
        else if (roll < 0.9) result = await request(base, 'POST', '/api/auth/login', { email: account.email, password: 'FelLösenord123' }, { xff: account.source });
        else {
          unknownIndex += 1;
          result = await request(base, 'POST', '/api/auth/login', { email: `cap-unknown-${unknownIndex}-${crypto.randomUUID()}@example.test`, password: PASSWORD }, { xff: uniqueSource() });
        }
      } else if (roll < 0.5) {
        result = await request(base, 'POST', '/api/auth/login', { email: account.email, password: PASSWORD }, { xff: account.source });
      } else if (roll < 0.7) {
        unknownIndex += 1;
        result = await request(base, 'POST', '/api/auth/register', {
          email: `cap-signup-${unknownIndex}-${crypto.randomUUID()}@example.test`, password: PASSWORD, name: `Signup ${unknownIndex}`,
        }, { xff: uniqueSource() });
      } else {
        unknownIndex += 1;
        result = await request(base, 'POST', '/api/auth/login', { email: `cap-unknown-${unknownIndex}-${crypto.randomUUID()}@example.test`, password: PASSWORD }, { xff: uniqueSource() });
      }
      results.push(result);
      const elapsed = Date.now() - before;
      if (elapsed < 1000) await sleep(1000 - elapsed);
    }
  };

  const healthTimer = setInterval(async () => {
    const started = process.hrtime.bigint();
    try {
      const response = await fetch(`${base}/api/health`);
      await response.text();
      healthMs.push(Number(process.hrtime.bigint() - started) / 1e6);
    } catch {
      healthMs.push(THRESHOLDS.healthMaxMs);
    }
    peakRssKb = Math.max(peakRssKb, rssKb(pid));
  }, 500);
  const cpuTimer = setInterval(() => {
    const ticks = cpuTicks(pid);
    if (ticks !== null) cpuSamples.push({ at: Date.now(), ticks });
    peakRssKb = Math.max(peakRssKb, rssKb(pid));
  }, 1000);

  await Promise.all(accounts.map((_, i) => worker(i)));
  clearInterval(healthTimer);
  clearInterval(cpuTimer);

  const durationMs = Date.now() - start;
  await sleep(1000);
  const recovery = await request(base, 'POST', '/api/auth/login', { email: accounts[0].email, password: PASSWORD }, { xff: '198.18.9.1' });
  peakRssKb = Math.max(peakRssKb, rssKb(pid));

  const statuses = statusCounts(results);
  const latencies = results.map((entry) => entry.ms).sort((a, b) => a - b);
  const p50 = Math.round(percentile(latencies, 50));
  const p95 = Math.round(percentile(latencies, 95));
  const p99 = Math.round(percentile(latencies, 99));
  const max = Math.round(latencies.at(-1) ?? 0);
  const healthMaxMs = Math.round(Math.max(0, ...healthMs));
  const healthP95Ms = Math.round(percentile([...healthMs].sort((a, b) => a - b), 95));
  const networkErrors = results.filter((entry) => entry.status === 0).length;
  const serverErrors = results.filter((entry) => entry.status >= 500 && entry.status !== 503).length;

  // CPU: andel av en kärna och av hela maskinen under sustained-fasen.
  let cpuPercentOfOneCore = null;
  if (cpuSamples.length >= 2) {
    const first = cpuSamples[0];
    const last = cpuSamples.at(-1);
    const seconds = Math.max(0.001, (last.at - first.at) / 1000);
    cpuPercentOfOneCore = Math.round(((last.ticks - first.ticks) / 100 / seconds) * 100);
  }
  const cpuPercentOfMachine = cpuPercentOfOneCore === null ? null : Math.round(cpuPercentOfOneCore / CORES);

  // --------------------------------------------------------------- burst
  let burst = null;
  if (args.burst) {
    const burstResults = await Promise.all(Array.from({ length: 18 }, () => request(
      base, 'POST', '/api/auth/login', { email: accounts[0].email, password: PASSWORD }, { xff: '198.18.20.1' },
    )));
    const counts = statusCounts(burstResults);
    burst = {
      statuses: counts,
      ok: (counts[200] || 0) === THRESHOLDS.authSourceBurstOk && (counts[503] || 0) === THRESHOLDS.authSourceBurstBusy,
    };

    const fairness = await Promise.all(Array.from({ length: 30 }, (_, i) => request(
      base, 'POST', '/api/auth/login', { email: `cap-fair-${i}-${crypto.randomUUID()}@example.test`, password: PASSWORD }, { xff: `198.18.21.${i + 1}` },
    )));
    const fairCounts = statusCounts(fairness);
    burst.fairness = {
      statuses: fairCounts,
      // Taket: högst 18 släpps in, resten får 503 – aldrig 500 och aldrig tappade svar.
      ok: (fairCounts[401] || 0) <= 18 && ((fairCounts[401] || 0) + (fairCounts[503] || 0)) === 30,
    };
  }

  // ------------------------------------------------------------------ AI
  const loginForAi = await request(base, 'POST', '/api/auth/login', { email: accounts[1].email, password: PASSWORD }, { xff: '198.18.30.1' });
  const aiProbe = loginForAi.cookie
    ? await request(base, 'POST', '/api/chat', { message: 'Hej' }, { cookie: loginForAi.cookie, xff: '198.18.30.1', timeoutMs: 30_000 })
    : null;
  const ai = {
    configured: aiConfigured,
    status: aiProbe?.status ?? null,
    code: aiProbe?.body?.error?.code ?? null,
    // AI-kvoten (10/dag för gratis konto) kan bara mätas med en riktig
    // leverantörsnyckel. Utan nyckel är resultatet NOT_VERIFIED, inte PASS.
    rateLimit: aiConfigured ? 'NOT_MEASURED_IN_THIS_RUN' : 'NOT_VERIFIED',
  };

  // ------------------------------------------------------------- shutdown
  const shutdownStarted = Date.now();
  child.kill('SIGTERM');
  const exit = await Promise.race([exited, sleep(20_000).then(() => ({ code: null, signal: 'TIMEOUT' }))]);
  const shutdown = {
    exitCode: exit.code,
    signal: exit.signal ?? null,
    ms: Date.now() - shutdownStarted,
    logScryptDrained: /Scrypt-kö vid avstängning: aktiva=0, väntande=0/.test(serverLog()),
    logAdmissionDrained: /Admission vid avstängning: aktiva=0, låga=0, konton=0, källor=0/.test(serverLog()),
  };

  const pass = {
    loadCount: results.length > Math.min(100, SECONDS * 2),
    noNetworkOrServerErrors: networkErrors === 0 && serverErrors === 0,
    expectedStatuses: Object.keys(statuses).every((code) => ['200', '201', '400', '401', '409', '429', '503'].includes(code)),
    p95: p95 < THRESHOLDS.p95Ms && max < THRESHOLDS.maxMs,
    health: healthMaxMs < THRESHOLDS.healthMaxMs,
    memory: peakRssKb < THRESHOLDS.peakRssKb,
    recovery: recovery.status === 200,
    shutdown: exit.code === 0 && shutdown.logScryptDrained,
  };

  console.log(`CAPACITY ${JSON.stringify({
    kind: 'studyreward-capacity',
    cores: CORES,
    nproc: CORES,
    fourVcpu: CORES >= 4,
    note: CORES >= 4 ? null : `nproc=${CORES}: resultatet är INTE ett 4 vCPU-resultat`,
    mode: MODE,
    seconds: SECONDS,
    durationMs,
    requests: results.length,
    statuses,
    p50, p95, p99, max,
    healthP95Ms, healthMaxMs,
    baselineRssKb, peakRssKb,
    cpuPercentOfOneCore, cpuPercentOfMachine,
    networkErrors, serverErrors,
    recovery: recovery.status,
    burst, ai, shutdown,
    thresholds: THRESHOLDS,
    pass,
    allPass: Object.values(pass).every(Boolean) && (!burst || (burst.ok && burst.fairness.ok)),
  })}`);

  if (!Object.values(pass).every(Boolean) || (burst && !(burst.ok && burst.fairness.ok))) {
    console.error('Resultat: FAIL mot minst en gate. Sänk inte trösklarna – utred orsaken.');
    process.exitCode = 1;
  } else {
    console.log('Resultat: PASS mot alla gates på den här maskinen.');
  }
} catch (error) {
  console.error('Kapacitetstestet kraschade:', error?.message || error);
  if (child.exitCode === null) child.kill('SIGKILL');
  process.exitCode = 1;
} finally {
  // Katalogen raderas bara om testet själv skapade den tomma katalogen.
  try {
    if (fs.existsSync(DATA_DIR) && fs.readdirSync(DATA_DIR).length === 0) fs.rmdirSync(DATA_DIR);
  } catch { /* lämna kvar */ }
}
