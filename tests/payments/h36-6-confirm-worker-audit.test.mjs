#!/usr/bin/env node
// H3.6.6 – regressionstester för de två låga audit-tillkortakommanden som
// H3.6.5 hittade:
//
//   F1: en automatisk settlement som verkställs av POST /api/subscription/confirm
//       ska lämna exakt en rad med action='confirm-settlement', actor='system'
//       och sessionens id i orsaken – men ingen rad när inget ändras, och aldrig
//       när en administratör markerar ordern betald.
//   F2: en tvist som mutabakatarbetaren tillämpar ska få tvistens Stripe-event-id
//       på granskningsraden, medan återbetalningens event-id beter sig som förut
//       och ett saknat id lämnas tomt (inget hittas på).
//
// Allt körs mot en tillfällig databas. Inga riktiga betalningar eller Stripe-
// anrop: en lokal attrapp svarar på checkout-sessionen och webhookarna signeras
// med ett testhemligt värde. Två processer delar datakatalogen bara i
// samtidighetsprovet, precis som i concurrency.test.mjs.
import crypto from 'node:crypto';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h366'].join('_');
const ROOT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h366-'));
const DATA = path.join(ROOT_DIR, 'data');
fs.mkdirSync(DATA, { recursive: true, mode: 0o700 });

// ---- lokal Stripe-attrapp: bara det confirm-vägen läser --------------------
const sessions = new Map();
const stripePort = await freePort();
const stripeServer = http.createServer((req, res) => {
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };
  const match = /^\/v1\/checkout\/sessions\/([A-Za-z0-9_]+)$/.exec(req.url || '');
  if (req.method === 'GET' && match) {
    const session = sessions.get(match[1]);
    if (!session) { send(404, { error: { message: 'No such session' } }); return; }
    send(200, session);
    return;
  }
  send(404, { error: { message: 'Not found' } });
});
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const env = {
  RATE_LIMIT_DISABLED: '1',
  PAYMENT_RECONCILIATION: 'off',
  STRIPE_WEBHOOK_SECRET: SECRET,
  STRIPE_SECRET_KEY: ['sk_test', 'h366'].join('_'),
  STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
};
const boot = (label) => startServer({ label, dataDir: DATA, cleanup: false, env });
const app = await boot('h366-a');
const appB = await boot('h366-b');

const one = (sql, ...params) => {
  const handle = app.openDb();
  try { return handle.prepare(sql).get(...params) ?? null; } finally { handle.close(); }
};
const all = (sql, ...params) => {
  const handle = app.openDb();
  try { return handle.prepare(sql).all(...params); } finally { handle.close(); }
};
const write = (sql, ...params) => {
  const handle = app.openDb();
  try { return handle.prepare(sql).run(...params); } finally { handle.close(); }
};

const sendWebhook = async (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
  const response = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${timestamp},v1=${signature}` },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};

const auditRows = (orderId) => all(
  'SELECT * FROM payment_admin_actions WHERE order_id = ? ORDER BY created_at, id', orderId);
const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const orderOf = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const describe = (row) => JSON.stringify(row && {
  action: row.action, from: row.from_status, to: row.to_status,
  actor: row.actor_user_id, event: row.incident_event_id, reason: row.reason,
});

const account = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name });
  return { api, userId: registered.result.body.user.id };
};

let counter = 0;
const newSuffix = () => {
  counter += 1;
  return `h366${counter}${crypto.randomBytes(3).toString('hex')}`;
};

/** Väntande order med känt payment_intent (som efter en skapad checkout). */
const pendingOrder = async (name, { intent = undefined } = {}) => {
  const acc = await account(name);
  const suffix = newSuffix();
  const orderId = `order-${suffix}`;
  const paymentIntent = intent ?? `pi_${suffix}`;
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, payment_intent, created_at, expires_at)
    VALUES (?, ?, '1m', 1, 4900, 'stripe', ?, 'pending', ?, ?, ?)`,
  orderId, acc.userId, `SR-${suffix.toUpperCase()}`, paymentIntent, now,
  new Date(Date.now() + 7 * 86_400_000).toISOString());
  const sessionId = `cs_${suffix}`;
  sessions.set(sessionId, {
    id: sessionId, object: 'checkout.session', payment_status: 'paid',
    amount_total: 4900, currency: 'sek', payment_intent: paymentIntent,
    client_reference_id: acc.userId,
    metadata: { user_id: acc.userId, plan_id: '1m', order_id: orderId },
  });
  return { ...acc, orderId, paymentIntent, sessionId };
};

const payViaWebhook = async (order) => sendWebhook({
  id: `evt_paid_${order.orderId}`,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_paid_${order.orderId}`, object: 'checkout.session', payment_status: 'paid',
      amount_total: 4900, currency: 'sek', payment_intent: order.paymentIntent,
      metadata: { order_id: order.orderId, plan_id: '1m' },
    },
  },
});

const refundBeforePayment = async (order) => sendWebhook({
  id: `evt_refund_${order.orderId}`,
  type: 'charge.refunded',
  data: {
    object: {
      id: `ch_${order.orderId}`, object: 'charge', payment_intent: order.paymentIntent,
      amount: 4900, amount_refunded: 4900, refunded: true, currency: 'sek',
      metadata: { order_id: order.orderId },
    },
  },
});

const disputeBeforePayment = async (order) => sendWebhook({
  id: `evt_dispute_${order.orderId}`,
  type: 'charge.dispute.created',
  data: {
    object: {
      id: `dp_${order.orderId}`, object: 'dispute', payment_intent: order.paymentIntent,
      amount: 4900, currency: 'sek', status: 'needs_response', reason: 'fraudulent', metadata: {},
    },
  },
});

let plans = null;
try {
  // ======================================================================
  // F1: confirm settlement – full återbetalning före betalningen
  // ======================================================================
  const refunded = await pendingOrder('H3.6.6 confirm refund');
  const refundWebhook = await refundBeforePayment(refunded);
  check('F1: återbetalningen registreras före betalningen', refundWebhook.status === 200,
    JSON.stringify(refundWebhook.body));
  check('F1: ordern har full återbetalning och ingen period ännu',
    orderOf(refunded.orderId)?.refund_state === 'full' && subOf(refunded.orderId) === null);
  const confirmed = await refunded.api.post('/api/subscription/confirm',
    { sessionId: refunded.sessionId });
  check('F1: confirm svarar 200', confirmed.status === 200, confirmed.text);
  check('F1: Premium skapades och återkallades direkt',
    subOf(refunded.orderId)?.status === 'revoked', JSON.stringify(subOf(refunded.orderId)));
  const confirmAudit = auditRows(refunded.orderId);
  check('F1: exakt en granskningsrad', confirmAudit.length === 1, JSON.stringify(confirmAudit));
  check('F1: action, utförare, övergång och tomt event-id',
    confirmAudit[0]?.action === 'confirm-settlement'
      && confirmAudit[0]?.actor_user_id === 'system'
      && confirmAudit[0]?.from_status === 'active'
      && confirmAudit[0]?.to_status === 'revoked'
      && confirmAudit[0]?.incident_event_id === null,
    describe(confirmAudit[0]));
  check('F1: sessionens id finns i orsaken (inget påhittat event-id)',
    String(confirmAudit[0]?.reason ?? '').includes(`Stripe checkout ${refunded.sessionId}`),
    JSON.stringify(confirmAudit[0]?.reason));

  // Upprepat confirm-anrop: ingen andra rad, ingen ny övergång.
  const repeated = await refunded.api.post('/api/subscription/confirm',
    { sessionId: refunded.sessionId });
  check('F1: upprepat confirm svarar 200', repeated.status === 200, repeated.text);
  check('F1: upprepat confirm ger ingen ny rad', auditRows(refunded.orderId).length === 1,
    JSON.stringify(auditRows(refunded.orderId).map((row) => row.action)));
  check('F1: upprepat confirm ändrar ingen status', subOf(refunded.orderId)?.status === 'revoked');

  // ======================================================================
  // F1: confirm utan settlement ska inte skapa någon rad
  // ======================================================================
  const plain = await pendingOrder('H3.6.6 confirm plain');
  const plainConfirm = await plain.api.post('/api/subscription/confirm', { sessionId: plain.sessionId });
  check('F1: vanlig betalning via confirm svarar 200', plainConfirm.status === 200, plainConfirm.text);
  check('F1: vanlig betalning aktiverar Premium', subOf(plain.orderId)?.status === 'active',
    JSON.stringify(subOf(plain.orderId)));
  check('F1: ingen onödig granskningsrad när inget ändrades', auditRows(plain.orderId).length === 0,
    JSON.stringify(auditRows(plain.orderId)));

  // ======================================================================
  // F1: confirm settlement – öppen tvist pausar
  // ======================================================================
  const disputed = await pendingOrder('H3.6.6 confirm dispute');
  const disputeWebhook = await disputeBeforePayment(disputed);
  check('F1: tvisten registreras före betalningen', disputeWebhook.status === 200,
    JSON.stringify(disputeWebhook.body));
  const disputeConfirm = await disputed.api.post('/api/subscription/confirm',
    { sessionId: disputed.sessionId });
  check('F1: confirm med öppen tvist svarar 200', disputeConfirm.status === 200, disputeConfirm.text);
  check('F1: Premium pausades direkt', subOf(disputed.orderId)?.status === 'paused',
    JSON.stringify(subOf(disputed.orderId)));
  const disputeAudit = auditRows(disputed.orderId);
  check('F1: exakt en pausrad med action confirm-settlement',
    disputeAudit.length === 1 && disputeAudit[0]?.action === 'confirm-settlement'
      && disputeAudit[0]?.actor_user_id === 'system'
      && disputeAudit[0]?.to_status === 'paused'
      && disputeAudit[0]?.incident_event_id === null,
    JSON.stringify(disputeAudit.map((row) => ({ action: row.action, to: row.to_status }))));

  // ======================================================================
  // F1: audit-fel rullar tillbaka hela confirm-settlementen
  // ======================================================================
  const failing = await pendingOrder('H3.6.6 confirm rollback');
  await refundBeforePayment(failing);
  write(`CREATE TRIGGER h366_block_system_audit BEFORE INSERT ON payment_admin_actions
    WHEN NEW.actor_user_id = 'system'
    BEGIN SELECT RAISE(ABORT, 'blockerad av testet'); END`);
  let failed;
  try {
    failed = await failing.api.post('/api/subscription/confirm', { sessionId: failing.sessionId });
  } finally {
    write('DROP TRIGGER h366_block_system_audit');
  }
  check('F1: audit-fel ger ett fel till klienten (502)', failed.status === 502,
    JSON.stringify({ status: failed.status, body: failed.body }));
  check('F1: ordern rullades tillbaka till väntande',
    orderOf(failing.orderId)?.status === 'pending'
      && orderOf(failing.orderId)?.paid_at === null,
    JSON.stringify(orderOf(failing.orderId)));
  check('F1: ingen period skapades', subOf(failing.orderId) === null);
  check('F1: ingen granskningsrad blev kvar', auditRows(failing.orderId).length === 0);
  const retryConfirm = await failing.api.post('/api/subscription/confirm',
    { sessionId: failing.sessionId });
  check('F1: nytt confirm efter felet lyckas', retryConfirm.status === 200, retryConfirm.text);
  check('F1: perioden skapades och återkallades', subOf(failing.orderId)?.status === 'revoked');
  check('F1: exakt en rad efter det lyckade försöket', auditRows(failing.orderId).length === 1,
    JSON.stringify(auditRows(failing.orderId).map((row) => row.action)));

  // ======================================================================
  // F1: admin som markerar betald får aldrig stämpeln confirm-settlement
  // ======================================================================
  const adminOrder = await pendingOrder('H3.6.6 admin marked');
  await refundBeforePayment(adminOrder);
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", adminOrder.userId);
  const adminPaid = await adminOrder.api.post(`/api/admin/orders/${adminOrder.orderId}/paid`, {});
  check('F1: admin markerar ordern betald (200)', adminPaid.status === 200, adminPaid.text);
  check('F1: adminflödet återkallar Premium som förut',
    subOf(adminOrder.orderId)?.status === 'revoked', JSON.stringify(subOf(adminOrder.orderId)));
  check('F1: adminåtgärden märks inte som automatisk settlement',
    auditRows(adminOrder.orderId).filter((row) => row.action === 'confirm-settlement').length === 0,
    JSON.stringify(auditRows(adminOrder.orderId).map((row) => row.action)));

  // ======================================================================
  // F1: två processer bekräftar samma session samtidigt
  // ======================================================================
  const concurrent = await pendingOrder('H3.6.6 confirm concurrent');
  await refundBeforePayment(concurrent);
  const seqBefore = subOf(concurrent.orderId)?.status_seq ?? 0;
  const concurrentB = appB.client();
  concurrentB.cookie = concurrent.api.cookie;
  const [first, second] = await Promise.all([
    concurrent.api.post('/api/subscription/confirm', { sessionId: concurrent.sessionId }),
    concurrentB.post('/api/subscription/confirm', { sessionId: concurrent.sessionId }),
  ]);
  check('F1: båda samtidiga confirm svarar 200',
    first.status === 200 && second.status === 200, JSON.stringify([first.text, second.text]));
  check('F1: exakt en övergång och en rad vid samtidighet',
    subOf(concurrent.orderId)?.status === 'revoked'
      && subOf(concurrent.orderId)?.status_seq === seqBefore + 1
      && auditRows(concurrent.orderId).length === 1,
    JSON.stringify({
      sub: subOf(concurrent.orderId),
      rows: auditRows(concurrent.orderId).map((row) => row.action),
    }));

  // ======================================================================
  // F2: arbetarens dispute-mutabakat bär tvistens Stripe-event-id
  // ======================================================================
  process.env.DATA_DIR = DATA;
  process.env.NODE_ENV = 'test';
  process.env.STRIPE_SECRET_KEY = env.STRIPE_SECRET_KEY;
  process.env.STRIPE_WEBHOOK_SECRET = SECRET;
  process.env.STRIPE_API_BASE = env.STRIPE_API_BASE;
  plans = await import('../../server/plans.mjs');

  const insertTask = ({ key, kind, eventId, disputeId = null, paymentIntent }) => {
    const now = new Date().toISOString();
    write(`INSERT INTO payment_reconciliation
      (key, kind, event_id, dispute_id, payment_intent, charge_id, order_id, state, attempts,
        last_error_kind, next_attempt_at, lease_owner, lease_until, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, NULL, NULL, 'pending', 0, NULL, ?, NULL, NULL, ?, ?)`,
    key, kind, eventId, disputeId, paymentIntent, now, now, now);
  };
  const insertDispute = ({ disputeId, paymentIntent, status, outcome = null }) => {
    const now = new Date().toISOString();
    write(`INSERT INTO payment_disputes
      (dispute_id, order_id, user_id, payment_intent, charge_id, amount_ore, currency, status, outcome, created_at, updated_at)
      VALUES (?, NULL, NULL, ?, NULL, 4900, 'sek', ?, ?, ?, ?)`,
    disputeId, paymentIntent, status, outcome, now, now);
  };
  const insertRefund = ({ eventId, paymentIntent, full = 1 }) => {
    write(`INSERT INTO payment_refunds
      (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
      VALUES (?, ?, NULL, NULL, 4900, 4900, ?, ?)`,
    eventId, paymentIntent, full, new Date().toISOString());
  };

  const disputeWorker = await pendingOrder('H3.6.6 worker dispute');
  await payViaWebhook(disputeWorker);
  check('F2: perioden är aktiv före arbetaren', subOf(disputeWorker.orderId)?.status === 'active');
  insertDispute({
    disputeId: 'dp_h366_worker', paymentIntent: disputeWorker.paymentIntent, status: 'lost',
  });
  insertTask({
    key: 'dispute:evt_h366_worker', kind: 'dispute', eventId: 'evt_h366_worker',
    disputeId: 'dp_h366_worker', paymentIntent: disputeWorker.paymentIntent,
  });
  const disputeRun = await plans.reconcilePendingPayments({ owner: 'h366-probe', limit: 10 });
  check('F2: disputeposten behandlades', disputeRun.applied >= 1, JSON.stringify(disputeRun));
  check('F2: Premium återkallades', subOf(disputeWorker.orderId)?.status === 'revoked');
  const disputeWorkerRows = auditRows(disputeWorker.orderId);
  check('F2: exakt en systemrad utan dubblett',
    disputeWorkerRows.length === 1
      && disputeWorkerRows[0]?.actor_user_id === 'system'
      && disputeWorkerRows[0]?.action === 'reconciliation-apply',
    JSON.stringify(disputeWorkerRows.map((row) => ({ action: row.action, actor: row.actor_user_id }))));
  check('F2: raden bär tvistens Stripe-event-id',
    disputeWorkerRows[0]?.incident_event_id === 'evt_h366_worker', describe(disputeWorkerRows[0]));

  // Återbetalningens event-id beter sig som förut.
  const refundWorker = await pendingOrder('H3.6.6 worker refund');
  await payViaWebhook(refundWorker);
  insertRefund({ eventId: 'evt_h366_refund', paymentIntent: refundWorker.paymentIntent });
  insertTask({
    key: 'refund:evt_h366_refund', kind: 'refund', eventId: 'evt_h366_refund',
    paymentIntent: refundWorker.paymentIntent,
  });
  await plans.reconcilePendingPayments({ owner: 'h366-probe', limit: 10 });
  const refundWorkerRows = auditRows(refundWorker.orderId);
  check('F2: återbetalningens rad har sitt event-id och system som utförare',
    refundWorkerRows.length === 1
      && refundWorkerRows[0]?.incident_event_id === 'evt_h366_refund'
      && refundWorkerRows[0]?.actor_user_id === 'system',
    describe(refundWorkerRows[0]));

  // Saknat event-id: tomt fält, inget påhittat värde.
  const noEvent = await pendingOrder('H3.6.6 worker no event');
  await payViaWebhook(noEvent);
  insertDispute({ disputeId: 'dp_h366_noevent', paymentIntent: noEvent.paymentIntent, status: 'lost' });
  insertTask({
    key: 'dispute:dp_h366_noevent', kind: 'dispute', eventId: null,
    disputeId: 'dp_h366_noevent', paymentIntent: noEvent.paymentIntent,
  });
  await plans.reconcilePendingPayments({ owner: 'h366-probe', limit: 10 });
  const noEventRows = auditRows(noEvent.orderId);
  check('F2: saknat event-id ger en rad med tomt fält',
    noEventRows.length === 1 && noEventRows[0]?.incident_event_id === null,
    describe(noEventRows[0]));
  check('F2: inget värde hittades på', noEventRows[0]?.incident_event_id !== 'undefined'
    && noEventRows[0]?.incident_event_id !== '');

  // Samma post två gånger: ingen andra rad.
  plans.seedReconciliationTasks();
  await plans.reconcilePendingPayments({ owner: 'h366-probe', limit: 10 });
  check('F2: omkörning ger ingen ny rad', auditRows(disputeWorker.orderId).length === 1,
    JSON.stringify(auditRows(disputeWorker.orderId).map((row) => row.action)));

  // Audit-fel i worker-dispute: hela åtgärden rullas tillbaka.
  const workerRollback = await pendingOrder('H3.6.6 worker rollback');
  await payViaWebhook(workerRollback);
  insertDispute({
    disputeId: 'dp_h366_rollback', paymentIntent: workerRollback.paymentIntent, status: 'lost',
  });
  insertTask({
    key: 'dispute:evt_h366_rollback', kind: 'dispute', eventId: 'evt_h366_rollback',
    disputeId: 'dp_h366_rollback', paymentIntent: workerRollback.paymentIntent,
  });
  write(`CREATE TRIGGER h366_block_worker_audit BEFORE INSERT ON payment_admin_actions
    WHEN NEW.actor_user_id = 'system'
    BEGIN SELECT RAISE(ABORT, 'blockerad av testet'); END`);
  let rollbackRun;
  try {
    rollbackRun = await plans.reconcilePendingPayments({ owner: 'h366-probe', limit: 10 });
  } finally {
    write('DROP TRIGGER h366_block_worker_audit');
  }
  check('F2: det misslyckade försöket schemaläggs för nytt försök',
    one("SELECT state, last_error_kind FROM payment_reconciliation WHERE key = 'dispute:evt_h366_rollback'")?.state === 'retry',
    JSON.stringify(one("SELECT * FROM payment_reconciliation WHERE key = 'dispute:evt_h366_rollback'")));
  check('F2: Premium är oförändrat', subOf(workerRollback.orderId)?.status === 'active');
  check('F2: ingen granskningsrad blev kvar', auditRows(workerRollback.orderId).length === 0,
    JSON.stringify(auditRows(workerRollback.orderId)));
  check('F2: beviset bands inte till ordern',
    one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_h366_rollback'")?.order_id === null);
  check('F2: körningen rapporterade ett nytt försök', rollbackRun.retried >= 1,
    JSON.stringify(rollbackRun));
} finally {
  await app.stop();
  if (appB.alive()) await appB.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
  try { fs.rmSync(ROOT_DIR, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
