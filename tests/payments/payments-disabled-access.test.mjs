#!/usr/bin/env node
// H3.7.26: säker betalningsstandard och stängda bakvägar.
//
// 1. Den centrala policyn: i produktion är betalningar av som standard. Bara
//    ett uttryckligt PAYMENTS_ENABLED=1 tillsammans med STRIPE_SECRET_KEY slår
//    på dem. Saknat, tomt och okänt värde är alltid av.
// 2. En gammal Stripe-session får inte ge Premium via /api/subscription/confirm
//    när betalningarna är avstängda – inte ens med en kvarlämnad nyckel.
// 3. Adminens manuella "betald"-markering avvisas när betalningarna är
//    avstängda, samtidigt som behörighetskontrollen är kvar.
// 4. Produktionsservern startar inte med ett okänt värde eller med 1 utan
//    Stripe-nyckel.
//
// Inga riktiga Stripe-anrop, inga riktiga nycklar och ingen riktig data: alla
// servrar använder en tillfällig datakatalog i TMPDIR och en attrapp-adress för
// Stripe som aldrig anropas (policyn stoppar före nätverket).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h3726-'));
process.env.DATA_DIR = path.join(tmp, 'unit-data');
process.env.NODE_ENV = 'test';
delete process.env.PAYMENTS_ENABLED;
delete process.env.STRIPE_SECRET_KEY;

const { paymentsEnabled, paymentsEnabledValueUnknown } = await import('../../server/plans.mjs');

const app = await startServer({
  label: 'h3726-stangd',
  env: {
    PAYMENTS_ENABLED: '0',
    // Nycklar finns med flit: en kvarlämnad nyckel får inte öppna någon väg.
    STRIPE_SECRET_KEY: 'sk_test_h3726_lokal',
    STRIPE_WEBHOOK_SECRET: 'whsec_h3726_lokal',
    STRIPE_API_BASE: 'http://127.0.0.1:9/v1',
    PAYMENT_RECONCILIATION: 'off',
  },
});

const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const write = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};
const insertOrder = ({ id, userId, reference, method = 'stripe', providerRef = null }) => {
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, provider_ref, status, created_at, expires_at)
    VALUES (?, ?, '1m', 1, 4900, ?, ?, ?, 'pending', ?, ?)`,
  id, userId, method, reference, providerRef, now, new Date(Date.now() + 7 * 86_400_000).toISOString());
};
const subscriptionOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);

// --------------------------------------------------------- produktionspolicy
const PROD = { NODE_ENV: 'production' };
const PROD_KEY = { ...PROD, STRIPE_SECRET_KEY: 'sk_live_h3726_lokal' };
check('produktion utan PAYMENTS_ENABLED: av', paymentsEnabled({ ...PROD }) === false);
check('produktion med tomt värde: av', paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: '' }) === false);
check('produktion med bara blanksteg: av', paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: '   ' }) === false);
check('produktion med 0: av', paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: '0' }) === false);
check('produktion med OFF: av', paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: ' OFF ' }) === false);
check('produktion med 1 men utan Stripe-nyckel: av',
  paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: '1' }) === false);
check('produktion med 1 och Stripe-nyckel: på',
  paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: '1', STRIPE_SECRET_KEY: 'sk_live_h3726_lokal' }) === true);
check('produktion med okänt värde: av',
  paymentsEnabled({ ...PROD, PAYMENTS_ENABLED: 'kanske', STRIPE_SECRET_KEY: 'sk_live_h3726_lokal' }) === false);
check('okänt värde upptäcks', paymentsEnabledValueUnknown({ ...PROD, PAYMENTS_ENABLED: 'kanske' }) === true);
check('tomt värde räknas inte som okänt', paymentsEnabledValueUnknown({ ...PROD, PAYMENTS_ENABLED: '  ' }) === false);
// Utveckling och test behåller det kända beteendet.
check('test utan värde: på (oförändrat)', paymentsEnabled({ NODE_ENV: 'test' }) === true);
check('development med tomt värde: på (oförändrat)', paymentsEnabled({ NODE_ENV: 'development', PAYMENTS_ENABLED: '' }) === true);
check('test med 1 utan nyckel: på (oförändrat)',
  paymentsEnabled({ NODE_ENV: 'test', PAYMENTS_ENABLED: '1' }) === true);
check('test med 0: av', paymentsEnabled({ NODE_ENV: 'test', PAYMENTS_ENABLED: '0' }) === false);

try {
  // ------------------------------------------------- gammal session + confirm
  const user = await app.register({ name: 'Gammal session' });
  check('konto skapas med betalningarna avstängda', user.result.status === 201, user.result.text);
  const userId = user.result.body?.user?.id ?? null;
  insertOrder({
    id: 'order-h3726-confirm', userId, reference: 'SR-H3726-CONFIRM',
    providerRef: 'cs_test_h3726_gammal',
  });

  check('ingen Premium före försöket',
    (await user.api.get('/api/subscription')).body?.subscription?.premium === false);

  const confirm = await user.api.post('/api/subscription/confirm', {
    sessionId: 'cs_test_h3726_gammal',
  });
  check('confirm med gammal session: 503', confirm.status === 503, confirm.text);
  check('confirm: PAYMENTS_DISABLED', confirm.body?.error?.code === 'PAYMENTS_DISABLED', confirm.text);
  check('confirm gav ingen period', subscriptionOf('order-h3726-confirm') === null);
  check('confirm ändrade inte ordern',
    one('SELECT status FROM payment_orders WHERE id = ?', 'order-h3726-confirm')?.status === 'pending');
  check('confirm sparade ingen Stripe-händelse',
    one('SELECT COUNT(*) AS n FROM stripe_events')?.n === 0);
  check('kontot har fortfarande ingen Premium',
    (await user.api.get('/api/subscription')).body?.subscription?.premium === false);

  const malformed = await user.api.post('/api/subscription/confirm', { sessionId: 'inte-en-session' });
  check('confirm med felaktigt id nekas också av policyn',
    malformed.status === 503 && malformed.body?.error?.code === 'PAYMENTS_DISABLED', malformed.text);

  // ------------------------------------------------- admin manuell betalning
  const admin = await app.register({ name: 'H3.7.26 Admin' });
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.result.body?.user?.id ?? '');
  insertOrder({
    id: 'order-h3726-admin', userId: admin.result.body?.user?.id ?? '',
    reference: 'SR-H3726-ADMIN', method: 'invoice',
  });

  const anonymous = app.client();
  const anonPaid = await anonymous.post('/api/admin/orders/order-h3726-admin/paid', {});
  check('anonym adminåtgärd nekas fortfarande (401)', anonPaid.status === 401, anonPaid.text);

  const studentPaid = await user.api.post('/api/admin/orders/order-h3726-admin/paid', {});
  check('vanlig användare nekas fortfarande (403)', studentPaid.status === 403, studentPaid.text);

  const adminPaid = await admin.api.post('/api/admin/orders/order-h3726-admin/paid', { note: 'Manuell' });
  check('admin mark-paid: 503 när betalningarna är av', adminPaid.status === 503, adminPaid.text);
  check('admin mark-paid: PAYMENTS_DISABLED',
    adminPaid.body?.error?.code === 'PAYMENTS_DISABLED', adminPaid.text);
  check('admin mark-paid gav ingen period', subscriptionOf('order-h3726-admin') === null);
  check('admin mark-paid lämnade ordern obetald',
    one('SELECT status FROM payment_orders WHERE id = ?', 'order-h3726-admin')?.status === 'pending');
  check('admin mark-paid skrev ingen granskningsrad',
    one('SELECT COUNT(*) AS n FROM payment_admin_actions')?.n === 0);
  const adminSubscription = await admin.api.get('/api/subscription');
  check('admin har Premium via adminrollen, inte via ordern',
    adminSubscription.body?.subscription?.premium === true
      && adminSubscription.body?.subscription?.source === 'admin', adminSubscription.text);

  // Inga ordrar eller perioder har skapats av något försök. Adminens Premium
  // är kopplad till adminrollen och sparas därför inte som en period.
  check('inga prenumerationer finns i databasen',
    one('SELECT COUNT(*) AS n FROM subscriptions')?.n === 0);
} finally {
  await app.stop();
}

// ------------------------------------------- produktionsserver: start och stopp
const PROD_BASE = {
  NODE_ENV: 'production',
  APP_ORIGIN: 'https://studyreward.se',
  COOKIE_SECURE: '1',
  REQUIRE_EMAIL_VERIFICATION: '1',
  RESEND_API_KEY: 're_h3726_lokal',
  MAIL_FROM: 'Study Reward <no-reply@example.test>',
  RATE_LIMIT_STORE: 'sqlite',
};
const STRIP_KEYS = [
  ...Object.keys(PROD_BASE), 'DATA_DIR', 'PORT', 'HOST', 'PAYMENTS_ENABLED',
  'STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'STRIPE_API_BASE',
  'PAYMENT_RECONCILIATION', 'PAYMENT_RECONCILIATION_INTERVAL_MS',
  'APP_ORIGINS', 'TRUST_PROXY', 'TRUST_PROXY_HOPS', 'COOKIE_SAMESITE',
  'COOKIE_PARTITIONED', 'SVIX_API_KEY',
];

function prodEnv(label, overrides = {}) {
  const env = { ...process.env };
  for (const key of STRIP_KEYS) delete env[key];
  Object.assign(env, PROD_BASE, {
    DATA_DIR: path.join(tmp, label),
    PORT: '0',
    HOST: '127.0.0.1',
  }, overrides);
  return env;
}

/** Startar en produktionsserver och returnerar svaret från /api/plans. */
async function prodPlans(label, overrides) {
  const port = await freePort();
  const child = spawn(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env: prodEnv(label, { ...overrides, PORT: String(port) }), stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });
  const exited = new Promise((resolve) => child.once('close', (code) => resolve(code)));
  const deadline = Date.now() + 20_000;
  let plans = null;
  while (Date.now() < deadline) {
    if (child.exitCode !== null || child.signalCode !== null) break;
    try {
      const response = await fetch(`http://127.0.0.1:${port}/api/plans`);
      if (response.ok) { plans = await response.json(); break; }
    } catch { /* lyssnar inte än */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM');
  const code = await exited;
  return { plans, code, log };
}

function prodRefused(label, overrides) {
  const result = spawnSync(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env: prodEnv(label, overrides), encoding: 'utf8', timeout: 20_000,
  });
  return { status: result.status, stderr: `${result.stderr ?? ''}${result.stdout ?? ''}` };
}

const missing = await prodPlans('prod-saknas', {});
check('produktion utan PAYMENTS_ENABLED startar', missing.plans !== null, missing.log.slice(-300));
check('produktion utan PAYMENTS_ENABLED: paymentsEnabled=false',
  missing.plans?.paymentsEnabled === false, JSON.stringify(missing.plans?.paymentsEnabled));

const empty = await prodPlans('prod-tomt', { PAYMENTS_ENABLED: '' });
check('produktion med tomt värde: paymentsEnabled=false',
  empty.plans?.paymentsEnabled === false, JSON.stringify(empty.plans?.paymentsEnabled));

const zero = await prodPlans('prod-noll', { PAYMENTS_ENABLED: '0' });
check('produktion med 0: paymentsEnabled=false',
  zero.plans?.paymentsEnabled === false, JSON.stringify(zero.plans?.paymentsEnabled));

const enabled = await prodPlans('prod-ett', {
  PAYMENTS_ENABLED: '1',
  STRIPE_SECRET_KEY: 'sk_live_h3726_lokal',
  STRIPE_WEBHOOK_SECRET: 'whsec_h3726_lokal',
});
check('produktion med 1 och Stripe-nyckel startar', enabled.plans !== null, enabled.log.slice(-300));
check('produktion med 1 och Stripe-nyckel: paymentsEnabled=true',
  enabled.plans?.paymentsEnabled === true, JSON.stringify(enabled.plans?.paymentsEnabled));

const unknown = prodRefused('prod-okant', { PAYMENTS_ENABLED: 'kanske' });
check('produktion med okänt värde startar inte', unknown.status !== 0, JSON.stringify(unknown.status));
check('okänt värde förklaras i loggen', unknown.stderr.includes('PAYMENTS_ENABLED'), unknown.stderr.slice(-300));

const onWithoutKey = prodRefused('prod-ett-utan-nyckel', { PAYMENTS_ENABLED: '1' });
check('produktion med 1 utan Stripe-nyckel startar inte',
  onWithoutKey.status !== 0, JSON.stringify(onWithoutKey.status));
check('saknad nyckel förklaras i loggen',
  onWithoutKey.stderr.includes('PAYMENTS_ENABLED=1'), onWithoutKey.stderr.slice(-300));

// H3.8: en påslagen betalning kräver också webhookhemligheten. Utan den kan
// återbetalning och tvist aldrig signeras in, så konfigurationen är halv.
const onWithoutWebhookSecret = prodRefused('prod-ett-utan-webhook', {
  PAYMENTS_ENABLED: '1', STRIPE_SECRET_KEY: 'sk_live_h3726_lokal',
});
check('produktion med 1 och Stripe-nyckel men utan webhookhemlighet startar inte',
  onWithoutWebhookSecret.status !== 0, JSON.stringify(onWithoutWebhookSecret.status));
check('saknad webhookhemlighet förklaras i loggen',
  onWithoutWebhookSecret.stderr.includes('STRIPE_WEBHOOK_SECRET'),
  onWithoutWebhookSecret.stderr.slice(-300));

fs.rmSync(tmp, { recursive: true, force: true });

const failed = summary();
process.exit(failed ? 1 : 0);
