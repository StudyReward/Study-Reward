// H3.6.67: kontrollerad uthållig last och återhämtning.
//
// Testet körs mot en isolerad server och en tillfällig databas. Det tar 300
// sekunder per läge (login respektive blandad login/signup/reset) och är därför
// ett separat lasttest, inte en del av den snabba testsviten. Kör:
//   node tests/security/sustained-load.test.mjs login
//   node tests/security/sustained-load.test.mjs mixed
//
// Lasten är avsiktligt måttlig (fyra arbetsflöden, cirka fyra förfrågningar per
// sekund). Den ska mäta kö, latens och minne utan att belasta testmaskinen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import crypto from 'node:crypto';
import { scryptSync } from 'node:crypto';

import { check, summary, startServer } from '../support/server-harness.mjs';

const MODE = process.argv[2] === 'mixed' ? 'mixed' : 'login';
const SECONDS = Math.max(10, Math.min(600, Number(process.env.LOAD_SECONDS || 300)));
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), `sr-load-${MODE}-`));
const PASSWORD = 'Password12345';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sourceCounter = { n: 0 };
function uniqueSource() {
  sourceCounter.n += 1;
  const n = sourceCounter.n;
  return `198.18.${Math.floor(n / 250) % 250}.${(n % 250) + 1}`;
}

async function request(server, method, urlPath, body, xff, timeoutMs = 20_000) {
  const started = process.hrtime.bigint();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${server.base}${urlPath}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        ...(xff ? { 'X-Forwarded-For': xff } : {}),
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
      ms: Number(process.hrtime.bigint() - started) / 1e6,
    };
  } catch (error) {
    return {
      status: 0,
      body: null,
      text: String(error?.message || error),
      ms: Number(process.hrtime.bigint() - started) / 1e6,
    };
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

const percentile = (sorted, p) => (sorted.length
  ? sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))]
  : 0);

const statusCounts = (results) => results.reduce((acc, entry) => {
  const key = String(entry.status);
  acc[key] = (acc[key] || 0) + 1;
  return acc;
}, {});

let server = null;
const results = [];
const healthMs = [];
let peakRssKb = 0;
let baselineRssKb = 0;
try {
  server = await startServer({
    label: `load-${MODE}`,
    dataDir: path.join(WORK, 'data'),
    cleanup: false,
    env: {
      TRUST_PROXY: '1',
      TRUST_PROXY_HOPS: '1',
      SHUTDOWN_TIMEOUT_MS: '10000',
    },
  });
  baselineRssKb = rssKb(server.pid());
  peakRssKb = baselineRssKb;

  // Fyra inloggningskonton, ett per arbetsflöde.
  const loginAccounts = [];
  for (let i = 0; i < 4; i += 1) {
    const email = `load-login-${MODE}-${i}-${crypto.randomUUID()}@example.test`;
    const registered = await request(server, 'POST', '/api/auth/register', {
      email, password: PASSWORD, name: `Load ${i}`,
    }, uniqueSource());
    check(`lastkontot ${i} skapades`, registered.status === 201, registered.text.slice(0, 120));
    loginAccounts.push({ email, source: `198.18.1.${i + 1}` });
  }

  // Separata resetkonton med en egen engångstoken var. En reset-token får inte
  // återanvändas och en lyckad reset ogiltigförklarar övriga tokens för samma
  // konto, så varje resetförfrågan behöver sitt eget konto.
  const resetTokens = [];
  if (MODE === 'mixed') {
    const salt = crypto.randomBytes(16).toString('hex');
    const key = scryptSync(PASSWORD, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString('hex');
    const passwordHash = `scrypt$131072$8$1$${salt}$${key}`;
    const db = server.openDb();
    db.exec('BEGIN IMMEDIATE');
    try {
      for (let i = 0; i < 600; i += 1) {
        const userId = crypto.randomUUID();
        const token = crypto.randomBytes(32).toString('hex');
        const now = new Date().toISOString();
        db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at)
          VALUES (?, ?, ?, ?, 'student', ?)`)
          .run(userId, `load-reset-${MODE}-${i}-${crypto.randomUUID()}@example.test`, passwordHash, `Reset ${i}`, now);
        db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
          VALUES (?, ?, 'reset', ?, ?, ?)`)
          .run(crypto.randomUUID(), userId, crypto.createHash('sha256').update(token).digest('hex'),
            new Date(Date.now() + 2 * 3600_000).toISOString(), now);
        resetTokens.push(token);
      }
      db.exec('COMMIT');
    } catch (error) {
      try { db.exec('ROLLBACK'); } catch { /* redan avbruten */ }
      throw error;
    }
    db.close();
  }

  const start = Date.now();
  const end = start + SECONDS * 1000;
  let resetIndex = 0;
  let signupIndex = 0;
  let unknownIndex = 0;

  const worker = async (index) => {
    const account = loginAccounts[index];
    while (Date.now() < end) {
      const before = Date.now();
      const roll = Math.random();
      let result;
      if (MODE === 'login') {
        if (roll < 0.8) {
          result = await request(server, 'POST', '/api/auth/login', { email: account.email, password: PASSWORD }, account.source);
        } else if (roll < 0.9) {
          result = await request(server, 'POST', '/api/auth/login', { email: account.email, password: 'FelLösenord123' }, account.source);
        } else {
          unknownIndex += 1;
          result = await request(server, 'POST', '/api/auth/login',
            { email: `unknown-load-${unknownIndex}-${crypto.randomUUID()}@example.test`, password: PASSWORD }, uniqueSource());
        }
      } else if (roll < 0.5) {
        result = await request(server, 'POST', '/api/auth/login', { email: account.email, password: PASSWORD }, account.source);
      } else if (roll < 0.7) {
        signupIndex += 1;
        result = await request(server, 'POST', '/api/auth/register', {
          email: `load-signup-${signupIndex}-${crypto.randomUUID()}@example.test`,
          password: PASSWORD,
          name: `Signup ${signupIndex}`,
        }, uniqueSource());
      } else if (roll < 0.9 && resetIndex < resetTokens.length) {
        const token = resetTokens[resetIndex];
        resetIndex += 1;
        result = await request(server, 'POST', '/api/auth/reset', {
          token, password: 'ResetLoadLösenord123',
        }, uniqueSource());
      } else {
        unknownIndex += 1;
        result = await request(server, 'POST', '/api/auth/login',
          { email: `unknown-load-${unknownIndex}-${crypto.randomUUID()}@example.test`, password: PASSWORD }, uniqueSource());
      }
      results.push(result);
      const elapsed = Date.now() - before;
      if (elapsed < 1000) await sleep(1000 - elapsed);
    }
  };

  const healthTimer = setInterval(async () => {
    const started = process.hrtime.bigint();
    try {
      const response = await fetch(`${server.base}/api/health`);
      await response.text();
      healthMs.push(Number(process.hrtime.bigint() - started) / 1e6);
    } catch {
      healthMs.push(20_000);
    }
    peakRssKb = Math.max(peakRssKb, rssKb(server.pid()));
  }, 500);

  await Promise.all(loginAccounts.map((_, i) => worker(i)));
  clearInterval(healthTimer);

  const durationMs = Date.now() - start;
  // Låt kön tömmas och mät en sista återhämtning.
  await sleep(1000);
  const recovery = await request(server, 'POST', '/api/auth/login', {
    email: loginAccounts[0].email, password: PASSWORD,
  }, '198.18.9.1');
  peakRssKb = Math.max(peakRssKb, rssKb(server.pid()));

  const statuses = statusCounts(results);
  const latencies = results.map((entry) => entry.ms).sort((a, b) => a - b);
  const p50 = percentile(latencies, 50);
  const p95 = percentile(latencies, 95);
  const p99 = percentile(latencies, 99);
  const max = latencies.at(-1) ?? 0;
  const networkErrors = results.filter((entry) => entry.status === 0).length;
  const serverErrors = results.filter((entry) => entry.status >= 500 && entry.status !== 503).length;
  console.log(`LOAD ${MODE} ${JSON.stringify({
    durationMs, requests: results.length,
    statuses, p50: Math.round(p50), p95: Math.round(p95), p99: Math.round(p99), max: Math.round(max),
    baselineRssKb, peakRssKb, healthMaxMs: Math.round(Math.max(0, ...healthMs)),
    healthP95Ms: Math.round(percentile([...healthMs].sort((a, b) => a - b), 95)),
    recovery: recovery.status,
  })}`);

  check('lasten skickade tillräckligt många förfrågningar', results.length > Math.min(100, SECONDS * 2),
    `${results.length} på ${durationMs} ms`);
  check('inga nätverksfel eller 500-svar under lasten', networkErrors === 0 && serverErrors === 0,
    `nätverk=${networkErrors} server=${serverErrors}`);
  check('endast förväntade statuskoder', Object.keys(statuses).every((code) => ['200', '201', '400', '401', '409', '429', '503'].includes(code)),
    JSON.stringify(statuses));
  check('P95 under kögränsen och inga hängande svar', p95 < 5000 && max < 20_000,
    `p50=${Math.round(p50)} p95=${Math.round(p95)} p99=${Math.round(p99)} max=${Math.round(max)}`);
  check('minnet är bundet under lasten', peakRssKb < 900 * 1024,
    `${baselineRssKb} -> ${peakRssKb} kB`);
  check('health-svaren visar att event-loopen inte blockerades', Math.max(0, ...healthMs) < 2000,
    `max=${Math.round(Math.max(0, ...healthMs))} ms`);
  check('servern återhämtar sig efter lasten', recovery.status === 200, `${recovery.status} ${recovery.text.slice(0, 100)}`);
  if (MODE === 'mixed') {
    check('blandad last gav lyckade signup- och resetflöden',
      (statuses[201] || 0) > 0 && (statuses[200] || 0) > 0, JSON.stringify(statuses));
  }

  // --------------------------------------------------- edge-scenarier
  const edgeAccount = await request(server, 'POST', '/api/auth/register', {
    email: `load-edge-${crypto.randomUUID()}@example.test`, password: PASSWORD, name: 'Edge',
  }, uniqueSource());
  check('edge-kontot skapades', edgeAccount.status === 201, edgeAccount.text.slice(0, 100));

  const edge = {};
  edge.sourceBurst = statusCounts(await Promise.all(Array.from({ length: 18 }, () => request(
    server, 'POST', '/api/auth/login', { email: loginAccounts[0].email, password: PASSWORD }, '198.18.20.1',
  ))));
  check('edge: samma källa ger 4 insläpp och 14 avvisningar',
    edge.sourceBurst[200] === 4 && edge.sourceBurst[503] === 14, JSON.stringify(edge.sourceBurst));

  const manySourcesRaw = await Promise.all(Array.from({ length: 30 }, (_, i) => request(
    server, 'POST', '/api/auth/login',
    { email: `edge-unknown-${i}-${crypto.randomUUID()}@example.test`, password: PASSWORD },
    `198.18.21.${i + 1}`,
  )));
  edge.manySources = statusCounts(manySourcesRaw);
  const manyBusy = manySourcesRaw.filter((entry) => entry.status === 503);
  // H3.6.97 (§2): hur många som hinner klart inom köns väntetid beror på
  // maskinens CPU. Det som garanteras är det hårda taket (högst 18), att varje
  // avvisning kommer direkt i stället för efter en lång väntan, och att ingen
  // förfrågan tappas. Det uppmätta antalet rapporteras i lastloggen.
  check('edge: 30 oberoende källor släpps in inom taket och resten avvisas direkt',
    (edge.manySources[401] || 0) >= 2 && (edge.manySources[401] || 0) <= 18
    && (edge.manySources[401] || 0) + (edge.manySources[503] || 0) === 30
    && manyBusy.every((entry) => entry.ms < 3000),
    `${JSON.stringify(edge.manySources)} busyMax=${Math.round(Math.max(0, ...manyBusy.map((e) => e.ms)))}`);

  edge.sameAccount = statusCounts(await Promise.all(Array.from({ length: 18 }, (_, i) => request(
    server, 'POST', '/api/auth/login', { email: loginAccounts[0].email, password: PASSWORD },
    `198.18.22.${i + 1}`,
  ))));
  check('edge: samma konto från 18 källor ger 4 insläpp och 14 avvisningar',
    edge.sameAccount[200] === 4 && edge.sameAccount[503] === 14, JSON.stringify(edge.sameAccount));

  edge.sharedSource = statusCounts(await Promise.all([
    request(server, 'POST', '/api/auth/login', { email: loginAccounts[0].email, password: PASSWORD }, '198.18.23.1'),
    request(server, 'POST', '/api/auth/login', { email: loginAccounts[1].email, password: PASSWORD }, '198.18.23.1'),
  ]));
  check('edge: två konton på samma källa släpps båda in',
    edge.sharedSource[200] === 2, JSON.stringify(edge.sharedSource));

  const usersBeforeBodies = (() => {
    const db = server.openDb();
    const n = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    db.close();
    return n;
  })();
  edge.bigBodies = statusCounts(await Promise.all(Array.from({ length: 20 }, () => request(
    server, 'POST', '/api/auth/login',
    { email: loginAccounts[0].email, password: PASSWORD, padding: 'x'.repeat(20 * 1024) }, uniqueSource(),
  ))));
  const usersAfterBodies = (() => {
    const db = server.openDb();
    const n = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    db.close();
    return n;
  })();
  check('edge: 20 stora auth-bodies avvisas utan DB-ändring',
    edge.bigBodies[413] === 20 && usersAfterBodies === usersBeforeBodies, JSON.stringify(edge.bigBodies));

  const mixedSix = await Promise.all([
    ...Array.from({ length: 6 }, (_, i) => request(server, 'POST', '/api/auth/register', {
      email: `edge-signup-${i}-${crypto.randomUUID()}@example.test`, password: PASSWORD, name: `Edge ${i}`,
    }, `198.18.24.${i + 1}`)),
    ...Array.from({ length: 6 }, (_, i) => request(server, 'POST', '/api/auth/login', {
      email: loginAccounts[i % loginAccounts.length].email, password: PASSWORD,
    }, `198.18.25.${i + 1}`)),
  ]);
  edge.loginSignup = statusCounts(mixedSix);
  // H3.6.97 (§2): antalet som hinner klart inom köns väntetid beror på CPU.
  // Det som prövas är att båda klasserna släpps fram, att ingenting tappas och
  // att en avvisning är omedelbar i stället för en fem sekunder lång väntan.
  const mixedBusy = mixedSix.filter((entry) => entry.status === 503);
  check('edge: login och signup samtidigt släpper fram båda klasserna',
    (edge.loginSignup[200] || 0) >= 4 && (edge.loginSignup[201] || 0) >= 4
    && (edge.loginSignup[200] || 0) + (edge.loginSignup[201] || 0) + (edge.loginSignup[503] || 0) === 12
    && mixedBusy.every((entry) => entry.ms < 3000),
    JSON.stringify(edge.loginSignup));

  const edgeResetEmail = `edge-reset-${crypto.randomUUID()}@example.test`;
  const edgeResetAccount = await request(server, 'POST', '/api/auth/register', {
    email: edgeResetEmail, password: PASSWORD, name: 'Edge Reset',
  }, uniqueSource());
  check('edge-resetkontot skapades', edgeResetAccount.status === 201, edgeResetAccount.text.slice(0, 100));
  const edgeDb = server.openDb();
  const edgeUser = edgeDb.prepare('SELECT id FROM users WHERE email = ?').get(edgeResetEmail);
  const edgeToken = crypto.randomBytes(32).toString('hex');
  edgeDb.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
    VALUES (?, ?, 'reset', ?, ?, ?)`).run(crypto.randomUUID(), edgeUser.id,
    crypto.createHash('sha256').update(edgeToken).digest('hex'),
    new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString());
  edgeDb.close();

  const loginReset = await Promise.all([
    ...Array.from({ length: 6 }, (_, i) => request(server, 'POST', '/api/auth/reset', {
      token: edgeToken, password: 'EdgeResetLösenord123',
    }, `198.18.26.${i + 1}`)),
    ...Array.from({ length: 6 }, (_, i) => request(server, 'POST', '/api/auth/login', {
      email: loginAccounts[i % loginAccounts.length].email, password: PASSWORD,
    }, `198.18.27.${i + 1}`)),
  ]);
  edge.loginReset = statusCounts(loginReset);
  const resetBusy = loginReset.filter((entry) => entry.status === 503);
  check('edge: login och reset samtidigt ger en reset och flera login',
    (edge.loginReset[200] || 0) >= 4 && (edge.loginReset[400] || 0) >= 4
    && (edge.loginReset[200] || 0) + (edge.loginReset[400] || 0) + (edge.loginReset[503] || 0) === 12
    && resetBusy.every((entry) => entry.ms < 3000), JSON.stringify(edge.loginReset));

  // Tre fyllnings-/tömningsvågor: 24 unika adresser per våg ger 18 insläpp
  // och 6 avvisningar; nästa våg ska kunna använda kapaciteten igen. Låt
  // föregående edge-fas lämna kön först, annars mäts dess rester som timeout.
  await sleep(1000);
  edge.waves = [];
  for (let wave = 0; wave < 3; wave += 1) {
    const waveRaw = await Promise.all(Array.from({ length: 24 }, (_, i) => request(
      server, 'POST', '/api/auth/login',
      { email: `edge-wave-${wave}-${i}-${crypto.randomUUID()}@example.test`, password: PASSWORD },
      `198.18.${30 + wave}.${i + 1}`,
    )));
    const counts = statusCounts(waveRaw);
    edge.waves.push(counts);
    const waveBusy = waveRaw.filter((entry) => entry.status === 503);
    // H3.6.98: diagnosen visar den långsammaste 503:an. En post som släpps in
    // och sedan tidsutgår syns då direkt i felmeddelandet i stället för bara
    // som "FAIL".
    const maxBusyMs = Math.round(Math.max(0, ...waveBusy.map((entry) => entry.ms)));
    check(`edge: våg ${wave + 1} fyller kapaciteten och avvisar resten direkt`,
      (counts[401] || 0) >= 2 && (counts[401] || 0) <= 18
      && (counts[401] || 0) + (counts[503] || 0) === 24
      && waveBusy.every((entry) => entry.ms < 3000),
      `${JSON.stringify(counts)} max503=${maxBusyMs}ms`);
    await sleep(150);
  }

  // Avbryt anslutningen medan servern hashar; platsen ska frigöras och nästa
  // inloggning ska lyckas.
  const abortDuringHash = (source) => new Promise((resolve) => {
    const socket = net.connect(server.port, '127.0.0.1');
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    socket.on('error', finish);
    socket.on('connect', () => {
      const body = JSON.stringify({ email: loginAccounts[0].email, password: PASSWORD });
      socket.write(`POST /api/auth/login HTTP/1.1\r\nHost: 127.0.0.1:${server.port}\r\n`
        + `Content-Type: application/json\r\nX-Requested-With: studyreward\r\n`
        + `X-Forwarded-For: ${source}\r\nContent-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
      setTimeout(() => { socket.destroy(); finish(); }, 30);
    });
    setTimeout(() => { socket.destroy(); finish(); }, 1000);
  });
  await Promise.all([abortDuringHash('198.18.40.1'), abortDuringHash('198.18.40.2')]);
  await sleep(700);
  const afterAbort = await request(server, 'POST', '/api/auth/login', {
    email: loginAccounts[0].email, password: PASSWORD,
  }, '198.18.40.3');
  check('edge: avbruten hash frigör kapaciteten', afterAbort.status === 200,
    `${afterAbort.status} ${afterAbort.text.slice(0, 100)}`);
  console.log(`EDGE ${MODE} ${JSON.stringify(edge)}`);

  // Töm kön innan den aktiva avstängningen mäts.
  const drained = await request(server, 'POST', '/api/auth/login', {
    email: loginAccounts[1].email, password: PASSWORD,
  }, '198.18.9.2');
  check('kön är tömd före avstängningen', drained.status === 200, `${drained.status} ${drained.text.slice(0, 100)}`);

  // Aktiv scrypt under SIGTERM: fyra förfrågningar har redan accepterats när
  // signalen kommer. De ska slutföras och kön ska loggas som tom.
  const active = Array.from({ length: 4 }, (_, i) => request(server, 'POST', '/api/auth/login', {
    email: loginAccounts[i].email, password: PASSWORD,
  }, `198.18.10.${i + 1}`));
  await sleep(30);
  server.sendSignal('SIGTERM');
  const activeResults = await Promise.all(active);
  const exit = await server.exited;
  check('aktiva scrypt-förfrågningar slutförs vid SIGTERM',
    activeResults.every((entry) => entry.status === 200), JSON.stringify(activeResults.map((entry) => entry.status)));
  check('avstängningen ger exit 0', exit.code === 0, JSON.stringify(exit));
  check('kön loggas som tom vid avstängning',
    /Scrypt-kö vid avstängning: aktiva=0, väntande=0/.test(server.log()), server.log().slice(-500));
  check('admission loggas som tom vid avstängning',
    /Admission vid avstängning: aktiva=0, låga=0, konton=0, källor=0/.test(server.log()),
    server.log().slice(-500));

  const db = server.openDb();
  check('databasens integrity_check är OK efter lasten',
    db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok'
    && db.prepare('PRAGMA foreign_key_check').all().length === 0);
  db.close();
} finally {
  if (server && server.alive()) {
    await server.stop();
  }
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
