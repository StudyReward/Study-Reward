#!/usr/bin/env node
// Regressionstest för H3.2 (Y-01/Y-09): statusändring och outbox-rad är en
// enda databastransaktion.
//
// En trigger på webhook_outbox tvingar INSERT att misslyckas. Då måste även
// subscriptionens status rullas tillbaka, ingen Svix-leverans ske, och ett
// förnyat försök – även när perioden redan står i målstatusen – kunna köa
// händelsen igen utan dubbletter. Pause, resume, revoke, aktivering, Premium-
// kod och legacy confirmCheckout prövas var för sig.
//
// Allt körs mot en tillfällig datakatalog i TMPDIR. Inga riktiga anrop görs.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';

// Svix-attrapp som räknar leveranser. Ingen flush ska behöva köras här, men om
// en trasig transaktion ändå läcker ut en händelse syns det i räknaren.
let svixMessages = 0;
const svixServer = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    const pathname = new URL(req.url || '/', 'http://localhost').pathname;
    if (req.method === 'POST' && pathname === '/api/v1/app') {
      send(200, { id: 'app_atomic', name: 'StudyReward', uid: 'studyreward_atomic' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      svixMessages += 1;
      send(200, { id: `msg_${svixMessages}`, eventType: 'x', payload: {}, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));
const SVIX_URL = `http://127.0.0.1:${svixPort}`;

// Stripe-attrapp för legacy confirmCheckout: en betald session utan order-id.
const stripeServer = http.createServer((req, res) => {
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  res.writeHead(200, { 'Content-Type': 'application/json' });
  if (pathname === '/v1/checkout/sessions/cs_legacy') {
    res.end(JSON.stringify({
      id: 'cs_legacy',
      object: 'checkout.session',
      payment_status: 'paid',
      payment_intent: 'pi_legacy',
      amount_total: 4900,
      currency: 'sek',
      client_reference_id: process.env.TEST_USER_ID || '',
      metadata: { plan_id: '1m' },
    }));
    return;
  }
  res.end(JSON.stringify({ error: { message: 'okänd attrappväg' } }));
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-outbox-atomic-'));
const dataDir = path.join(root, 'data');
let app = await startServer({
  label: 'outbox-atomic',
  dataDir,
  cleanup: false,
  env: {
    SVIX_API_KEY: 'test_key',
    SVIX_SERVER_URL: SVIX_URL,
    STRIPE_SECRET_KEY: ['sk_test', 'lokal'].join('_'),
    STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
  },
});

let userId;
try {
  const registered = await app.register({ client: app.client(), name: 'Outboxägaren', password: PASSWORD });
  userId = registered.result.body?.user?.id;
  check('testkontot skapades', Boolean(userId), registered.result.text);
} finally {
  await app.stop();
}

// Modulerna läses i testprocessen mot samma tillfälliga datakatalog. Servern är
// stoppad, så SQLite-anslutningen ägs av testet.
process.env.DATA_DIR = dataDir;
process.env.NODE_ENV = 'test';
process.env.SVIX_API_KEY = 'test_key';
process.env.SVIX_SERVER_URL = SVIX_URL;
process.env.STRIPE_SECRET_KEY = ['sk_test', 'lokal'].join('_');
process.env.STRIPE_API_BASE = `http://127.0.0.1:${stripePort}/v1`;
process.env.TEST_USER_ID = userId;
process.env.OUTBOX_RETRY_BASE_MS = '1';

const { db } = await import('../../server/db.mjs');
const {
  activate, pauseSubscription, resumeSubscription, revokeSubscription,
  createPremiumCode, redeemPremiumCode, premiumCodeHash, confirmCheckout,
} = await import('../../server/plans.mjs');

const count = (sql, ...params) => db.prepare(sql).get(...params).n;
const outboxCount = () => count('SELECT COUNT(*) AS n FROM webhook_outbox');
const clearOutbox = () => db.prepare('DELETE FROM webhook_outbox').run();
const blockOutbox = () => db.exec(
  "CREATE TRIGGER outbox_block BEFORE INSERT ON webhook_outbox BEGIN SELECT RAISE(ABORT, 'OUTBOX_UNAVAILABLE'); END",
);
const unblockOutbox = () => db.exec('DROP TRIGGER IF EXISTS outbox_block');
const statusOf = (id) => db.prepare('SELECT status FROM subscriptions WHERE id = ?').get(id)?.status;
const outboxFor = (subscriptionId) => count(
  'SELECT COUNT(*) AS n FROM webhook_outbox WHERE subscription_id = ?', subscriptionId,
);

const expectThrow = (label, fn) => {
  let error = null;
  try { fn(); } catch (caught) { error = caught; }
  check(label, Boolean(error), String(error));
  return error;
};

try {
  // ------------------------------------------------ 1. pause rullar tillbaka
  const active = activate(userId, '1m', { source: 'code', reference: 'atomic-active' }).subscription;
  clearOutbox();
  blockOutbox();
  expectThrow('pause kastar när outbox-raden inte kan skrivas', () => pauseSubscription(active.id, 'test'));
  check('pausen rullades tillbaka', statusOf(active.id) === 'active', String(statusOf(active.id)));
  check('ingen outbox-rad skrevs', outboxCount() === 0, String(outboxCount()));
  unblockOutbox();
  pauseSubscription(active.id, 'test');
  check('pausen kan köras igen efter felet', statusOf(active.id) === 'paused');
  check('exakt en outbox-rad finns', outboxFor(active.id) === 1, String(outboxFor(active.id)));
  pauseSubscription(active.id, 'test');
  check('samma pausning köar inte en dubblett', outboxFor(active.id) === 1, String(outboxFor(active.id)));

  // --------------------- 2. målstatus utan rad kan köas på nytt (heal)
  clearOutbox();
  pauseSubscription(active.id, 'test igen');
  check('perioden står kvar i målstatusen', statusOf(active.id) === 'paused');
  check('den saknade händelsen köades igen', outboxFor(active.id) === 1, String(outboxFor(active.id)));

  // ------------------------------------------------- 3. resume rullar tillbaka
  blockOutbox();
  expectThrow('resume kastar när outbox-raden inte kan skrivas', () => resumeSubscription(active.id, 'test'));
  check('resume rullades tillbaka', statusOf(active.id) === 'paused', String(statusOf(active.id)));
  unblockOutbox();
  resumeSubscription(active.id, 'test');
  check('resume kan köras igen', statusOf(active.id) === 'active');

  // ------------------------------------------------- 4. revoke rullar tillbaka
  blockOutbox();
  expectThrow('revoke kastar när outbox-raden inte kan skrivas', () => revokeSubscription(active.id, 'test'));
  check('revoke rullades tillbaka', statusOf(active.id) === 'active', String(statusOf(active.id)));
  unblockOutbox();
  revokeSubscription(active.id, 'test');
  check('revoke kan köras igen', statusOf(active.id) === 'revoked');

  // ------------------------------------- 5. aktivering rullar tillbaka
  clearOutbox();
  blockOutbox();
  expectThrow('activate kastar när outbox-raden inte kan skrivas', () => {
    activate(userId, '1m', { source: 'code', reference: 'atomic-new' });
  });
  check('ingen period skapades vid rollback',
    count("SELECT COUNT(*) AS n FROM subscriptions WHERE reference = 'atomic-new'") === 0);
  unblockOutbox();
  const created = activate(userId, '1m', { source: 'code', reference: 'atomic-new' });
  check('perioden skapas vid nytt försök', Boolean(created.created));
  check('aktiveringen köades', outboxFor(created.subscription.id) === 1);

  // ------------------------- 6. Premium-kod: kod och period är atomiska
  const code = createPremiumCode('1m');
  // H3.6.98: koden finns bara som hash i databasen.
  const codeHash = premiumCodeHash(code);
  clearOutbox();
  blockOutbox();
  expectThrow('inlösen kastar när outbox-raden inte kan skrivas', () => redeemPremiumCode(userId, code));
  check('koden förblev oanvänd',
    db.prepare('SELECT used_at FROM premium_codes WHERE code_hash = ?').get(codeHash)?.used_at === null);
  check('ingen period skapades för koden',
    count("SELECT COUNT(*) AS n FROM subscriptions WHERE reference = ?", `code:${codeHash}`) === 0);
  unblockOutbox();
  const redeemed = redeemPremiumCode(userId, code);
  check('koden kan lösas in vid nytt försök', redeemed.ok === true, JSON.stringify(redeemed));
  check('koden markerades som använd',
    Boolean(db.prepare('SELECT used_at FROM premium_codes WHERE code_hash = ?').get(codeHash)?.used_at));
  check('inlösen köade en händelse',
    outboxFor(db.prepare('SELECT id FROM subscriptions WHERE reference = ?').get(`code:${codeHash}`).id) === 1);

  // --------------------- 7. legacy confirmCheckout (utan order-id) är atomisk
  clearOutbox();
  blockOutbox();
  let confirmError = null;
  try { await confirmCheckout(userId, 'cs_legacy'); } catch (error) { confirmError = error; }
  check('confirmCheckout kastar när outbox-raden inte kan skrivas', Boolean(confirmError), String(confirmError));
  check('ingen period skapades av den misslyckade bekräftelsen',
    count("SELECT COUNT(*) AS n FROM subscriptions WHERE reference = 'cs_legacy'") === 0);
  unblockOutbox();
  const confirmed = await confirmCheckout(userId, 'cs_legacy');
  check('confirmCheckout lyckas vid nytt försök', confirmed.paid === true, JSON.stringify(confirmed));
  check('bekräftelsen köade en händelse',
    outboxFor(db.prepare("SELECT id FROM subscriptions WHERE reference = 'cs_legacy'").get().id) === 1);

  check('ingen Svix-leverans gjordes inuti transaktionerna', svixMessages === 0, String(svixMessages));
} finally {
  try { unblockOutbox(); } catch { /* triggern finns inte */ }
  db.close();
  await new Promise((resolve) => svixServer.close(resolve));
  await new Promise((resolve) => stripeServer.close(resolve));
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
