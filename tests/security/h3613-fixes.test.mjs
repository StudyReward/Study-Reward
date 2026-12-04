#!/usr/bin/env node
// H3.6.13 – regressionstester för M-08 (mutabakatkön) och de kvarvarande
// lågriskfynden: N-02 (proxyhopp), Origin-lös CSRF, N-04 (filsignatur) och
// N-05 (webhook-rate-limit).
//
// Allt körs mot tillfälliga datakataloger under /tmp. Inga riktiga konton,
// ingen riktig databas, inget riktigt Stripe-anrop och ingen e-posttjänst
// används. Webhookarna signeras lokalt med en påhittad hemlighet.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { startServer, check, summary, ROOT } from '../support/server-harness.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h3613-'));
const unitDir = path.join(tmp, 'unit');
fs.mkdirSync(unitDir, { recursive: true, mode: 0o700 });
// Modulerna i testprocessen (M-08 körs direkt mot samma databasfil).
process.env.DATA_DIR = unitDir;
process.env.NODE_ENV = 'test';

const PASSWORD = 'Lösenord12345';
const SECRET = ['whsec', 'h3613'].join('_');
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const b64 = (value) => Buffer.from(value).toString('base64');
const iso = (offset = 0) => new Date(Date.now() + offset).toISOString();

const servers = [];
async function boot(options) {
  const server = await startServer(options);
  servers.push(server);
  return server;
}

try {
  // =====================================================================
  // M-08: 600 refund + 300 dispute, därefter 5 100 refund → 6 000/6 000.
  // =====================================================================
  const { seedReconciliationTasks, reconciliationSummary } = await import('../../server/plans.mjs');
  const { db } = await import('../../server/db.mjs');

  const insertRefund = db.prepare(`INSERT INTO payment_refunds
    (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES (?, ?, ?, NULL, 100, 100, 1, ?)`);
  const insertDispute = db.prepare(`INSERT INTO payment_disputes
    (dispute_id, order_id, user_id, payment_intent, charge_id, amount_ore, currency,
      status, outcome, created_at, updated_at)
    VALUES (?, NULL, NULL, ?, ?, 100, 'sek', 'needs_response', NULL, ?, ?)`);
  const addRefunds = (count, prefix, start = 0) => {
    for (let i = 0; i < count; i += 1) {
      const n = start + i;
      insertRefund.run(`${prefix}${n}`, `pi_${prefix}${n}`, `ch_${prefix}${n}`, iso(n));
    }
  };
  const addDisputes = (count, prefix) => {
    for (let i = 0; i < count; i += 1) {
      insertDispute.run(`${prefix}${i}`, `pi_${prefix}${i}`, `ch_${prefix}${i}`, iso(i), iso(i));
    }
  };
  const dbCounts = () => {
    const tasks = db.prepare('SELECT COUNT(*) AS n FROM payment_reconciliation').get().n;
    const keys = db.prepare('SELECT COUNT(DISTINCT key) AS n FROM payment_reconciliation').get().n;
    const disputes = db.prepare("SELECT COUNT(*) AS n FROM payment_reconciliation WHERE kind = 'dispute'").get().n;
    return { tasks, keys, disputes };
  };

  // Exakt det obligatoriska scenariot: 600 refund + 300 dispute + 5 100
  // refund = 6 000 obundna bevis, alla närvarande innan första omgången.
  addRefunds(600, 'evt_initial_');
  addDisputes(300, 'dp_initial_');
  addRefunds(5100, 'evt_bulk_');
  const before = reconciliationSummary();
  check('M-08: 6 000 obundna bevis saknar köpost före seedning',
    before.unqueuedTotal === 6000 && before.unqueuedRefunds === 5700 && before.unqueuedDisputes === 300,
    JSON.stringify(before));

  const firstSeed = seedReconciliationTasks();
  const afterFirst = reconciliationSummary();
  check('M-08: första omgången köar exakt 5 000 av 6 000',
    firstSeed === 5000 && afterFirst.tasks === 5000, `${firstSeed} ${JSON.stringify(afterFirst)}`);
  check('M-08: 1 000 bevis återstår efter första omgången',
    afterFirst.unqueuedTotal === 1000, JSON.stringify(afterFirst));
  check('M-08: båda typerna finns i kön redan efter första omgången',
    dbCounts().disputes === 300, JSON.stringify(dbCounts()));

  const secondSeed = seedReconciliationTasks();
  const afterSecond = reconciliationSummary();
  check('M-08: andra omgången tar de kvarvarande 1 000 (6 000/6 000)',
    secondSeed === 1000 && afterSecond.tasks === 6000 && afterSecond.unqueuedTotal === 0,
    `${secondSeed} ${JSON.stringify(afterSecond)}`);

  const thirdSeed = seedReconciliationTasks();
  const afterThird = reconciliationSummary();
  check('M-08: tredje omgången skapar inga mükerrer',
    thirdSeed === 0 && afterThird.tasks === 6000, `${thirdSeed} ${JSON.stringify(afterThird)}`);
  check('M-08: alla 5 700 refunds och 300 disputes finns i kön',
    dbCounts().tasks - dbCounts().disputes === 5700 && dbCounts().disputes === 300,
    JSON.stringify(dbCounts()));
  check('M-08: inga dubbletter i kön (unika nycklar = rader)',
    dbCounts().tasks === dbCounts().keys, JSON.stringify(dbCounts()));
  check('M-08: inga bevis lämnas utanför (unqueuedTotal = 0)',
    afterThird.unqueuedTotal === 0 && afterThird.unqueuedRefunds === 0 && afterThird.unqueuedDisputes === 0,
    JSON.stringify(afterThird));

  // Avbrott mitt i: en omgång med litet tak får inte tappa resten.
  addRefunds(100, 'evt_interrupt_');
  const partial = seedReconciliationTasks({ maxRows: 40 });
  const afterPartial = reconciliationSummary();
  check('M-08: avbruten omgång (40 rader) köar bara 40 och tappar inget',
    partial === 40 && afterPartial.unqueuedRefunds === 60, `${partial} ${JSON.stringify(afterPartial)}`);
  const resumed = seedReconciliationTasks();
  check('M-08: nästa omgång fortsätter med de 60 som återstår',
    resumed === 60 && reconciliationSummary().unqueuedTotal === 0, `${resumed}`);

  // Eşzamanlı iki seedning: unik primärnyckel, inga dubbletter, inget tappat.
  addRefunds(300, 'evt_concurrent_');
  const seedScript = `
    const { seedReconciliationTasks } = await import(${JSON.stringify(path.join(ROOT, 'server/plans.mjs'))});
    console.log(seedReconciliationTasks({ batch: 50 }));
  `;
  const runSeed = () => new Promise((resolve) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', seedScript], {
      cwd: ROOT, env: { ...process.env, DATA_DIR: unitDir, NODE_ENV: 'test' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    let err = '';
    child.stdout.on('data', (chunk) => { out += chunk; });
    child.stderr.on('data', (chunk) => { err += chunk; });
    child.on('exit', (code) => resolve({ code, out: out.trim(), err }));
  });
  const concurrent = await Promise.all([runSeed(), runSeed()]);
  const afterConcurrent = reconciliationSummary();
  check('M-08: två samtidiga seedningar avslutas utan fel',
    concurrent.every((run) => run.code === 0), concurrent.map((run) => run.err).join('\n'));
  check('M-08: samtidiga seedningar köar 300 utan dubbletter eller förlust',
    afterConcurrent.unqueuedTotal === 0 && dbCounts().tasks === dbCounts().keys
      && dbCounts().tasks === 6400, JSON.stringify({ afterConcurrent, counts: dbCounts() }));

  // =====================================================================
  // HTTP-del: CSRF, filsignatur, proxyhopp och webhook-rate-limit.
  // =====================================================================
  const app = await boot({ label: 'h3613-http', env: { STRIPE_WEBHOOK_SECRET: SECRET } });
  const registered = await app.register({ name: 'H3613' });
  check('registrering utan CSRF-header fungerar (ingen cookie ännu)',
    registered.result.status === 201, registered.result.text);
  const cookie = registered.api.cookie;
  const profileBody = JSON.stringify({ track: 'grund', scope: '7' });
  const postProfile = (headers = {}) => fetch(`${app.base}/api/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie, ...headers },
    body: profileBody,
  });

  const originless = await postProfile();
  check('CSRF: cookie + JSON utan Origin/Referer/header nekas (403 BAD_ORIGIN)',
    originless.status === 403, String(originless.status));
  const withHeader = await postProfile({ 'X-Requested-With': 'studyreward' });
  check('CSRF: appens egen header släpps igenom', withHeader.status === 200, String(withHeader.status));
  const sameSite = await postProfile({ 'Sec-Fetch-Site': 'same-site' });
  check('CSRF: Sec-Fetch-Site=same-site nekas', sameSite.status === 403, String(sameSite.status));
  const sameOrigin = await postProfile({ 'Sec-Fetch-Site': 'same-origin' });
  check('CSRF: Sec-Fetch-Site=same-origin räcker utan header', sameOrigin.status === 200, String(sameOrigin.status));
  const navigate = await postProfile({ 'Sec-Fetch-Mode': 'navigate' });
  check('CSRF: webbläsarattestering utan ursprung nekas', navigate.status === 403, String(navigate.status));
  const formType = await fetch(`${app.base}/api/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'text/plain', Cookie: cookie },
    body: 'track=grund',
  });
  check('CSRF: formulärcontent-type avvisas fortfarande (415)', formType.status === 415, String(formType.status));
  const unsignedHook = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
  });
  check('CSRF: webhook utan cookie påverkas inte (400-signatur, inte 403)',
    unsignedHook.status === 400, String(unsignedHook.status));

  // ---------------------------------------------------------- filsignatur
  const upload = (name, mime, data) => registered.api.post('/api/uploads', { name, mime, data });
  const goodPng = await upload('h3613-ok.png', 'image/png', PNG);
  check('N-04: giltig PNG accepteras', goodPng.status === 201, goodPng.text);
  const htmlAsPng = await upload('h3613-html.png', 'image/png', b64('<html><script>alert(1)</script></html>'));
  check('N-04: HTML som utger sig för att vara PNG avvisas (415 BAD_TYPE)',
    htmlAsPng.status === 415 && htmlAsPng.body?.error?.code === 'BAD_TYPE', htmlAsPng.text);
  const truncated = await upload('h3613-kort.png', 'image/png', b64(Buffer.from([0x89, 0x50])));
  check('N-04: trunkerad PNG avvisas', truncated.status === 415, truncated.text);
  const jpeg = await upload('h3613-foto.jpg', 'image/jpeg', b64(Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10])));
  check('N-04: giltig JPEG-signatur accepteras', jpeg.status === 201, jpeg.text);
  const pngAsPdf = await upload('h3613-fel.pdf', 'application/pdf', PNG);
  check('N-04: PNG som utger sig för att vara PDF avvisas', pngAsPdf.status === 415, pngAsPdf.text);
  const text = await upload('h3613-anteckning.txt', 'text/plain', b64('Hej på dig'));
  check('N-04: textfil utan signatur påverkas inte', text.status === 201, text.text);
  if (goodPng.status === 201) {
    const served = await fetch(`${app.base}/api/uploads/${goodPng.body.upload.id}/file`, { headers: { Cookie: cookie } });
    check('N-04: bilden serveras som image/png med nosniff',
      served.status === 200 && (served.headers.get('content-type') || '').startsWith('image/png')
        && served.headers.get('x-content-type-options') === 'nosniff',
      `${served.status} ${served.headers.get('content-type')}`);
  }

  // ------------------------------------------------------------- N-02
  const { trustProxyHops, MAX_TRUST_PROXY_HOPS } = await import('../../server/rate-limit.mjs');
  check('N-02: taket är fem betrodda hopp', MAX_TRUST_PROXY_HOPS === 5, String(MAX_TRUST_PROXY_HOPS));
  check('N-02: fem hopp accepteras',
    trustProxyHops({ TRUST_PROXY: '1', TRUST_PROXY_HOPS: '5' }) === 5);
  check('N-02: sex hopp faller tillbaka på socketadressen i runtime',
    trustProxyHops({ TRUST_PROXY: '1', TRUST_PROXY_HOPS: '6' }) === 1);
  {
    const gate = spawnSync(process.execPath, ['server/index.mjs'], {
      cwd: ROOT,
      env: {
        ...process.env,
        NODE_ENV: 'production',
        DATA_DIR: path.join(tmp, 'prod'),
        PORT: '0',
        APP_ORIGIN: 'https://studyreward.se',
        COOKIE_SECURE: '1',
        REQUIRE_EMAIL_VERIFICATION: '1',
        RESEND_API_KEY: 're_test_placeholder',
        MAIL_FROM: 'Study Reward <no-reply@example.com>',
        TRUST_PROXY: '1',
        TRUST_PROXY_HOPS: '6',
      },
      timeout: 15_000,
    });
    check('N-02: produktion avvisar sex hopp vid start',
      gate.status !== 0 && /TRUST_PROXY_HOPS/.test(String(gate.stderr)),
      `${gate.status} ${String(gate.stderr).slice(0, 200)}`);
  }

  // ------------------------------------------------------------- N-05
  const hookApp = await boot({ label: 'h3613-hook', env: { STRIPE_WEBHOOK_SECRET: SECRET } });
  const now = Math.floor(Date.now() / 1000);
  const fakeSignature = `t=${now},v1=${'0'.repeat(64)}`;
  const sendHook = async (signature, body) => {
    const response = await fetch(`${hookApp.base}/api/webhooks/stripe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(signature ? { 'stripe-signature': signature } : {}) },
      body,
    });
    return { status: response.status, body: await response.json().catch(() => null) };
  };

  let lastRejected = null;
  for (let i = 0; i < 120; i += 1) lastRejected = await sendHook(fakeSignature, '{}');
  check('N-05: 120 ogiltiga signaturer ger 400 var', lastRejected?.status === 400, String(lastRejected?.status));
  const blocked = await sendHook(fakeSignature, '{}');
  check('N-05: 121:a ogiltiga signaturen stoppas med 429',
    blocked.status === 429 && blocked.body?.error?.code === 'RATE_LIMITED', JSON.stringify(blocked.body));
  const spam = await sendHook('', '{}');
  check('N-05: osignerad spam stoppas före kroppen (429)', spam.status === 429, String(spam.status));

  const validEvent = { id: 'evt_h3613_rate', type: 'payment_intent.created', data: { object: {} } };
  const validBody = JSON.stringify(validEvent);
  const validSignature = crypto.createHmac('sha256', SECRET).update(`${now}.${validBody}`).digest('hex');
  const valid = await sendHook(`t=${now},v1=${validSignature}`, validBody);
  check('N-05: giltig Stripe-leverans släpps igenom trots blockerad adress',
    valid.status !== 429, `${valid.status} ${JSON.stringify(valid.body)}`);
  const afterReset = await sendHook(fakeSignature, '{}');
  check('N-05: giltig leverans nollställer räknaren (nästa ogiltiga ger 400)',
    afterReset.status === 400, String(afterReset.status));
} finally {
  for (const server of servers) {
    try { await server.stop(); } catch { /* redan stoppad */ }
  }
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
