#!/usr/bin/env node
// H3.6 – F5: mutabakat av återbetalningar/tvister och Premium-säkerhet.
//
// Testet kör mot en tillfällig databas i TMPDIR och en lokal Stripe-attrapp.
// Inga riktiga betalningar, återbetalningar eller Stripe-anrop görs.
//
// Kontrollerar:
//   • ett ospårat bevis får en köpost och återkallar aldrig Premium när
//     Stripe-verifieringen misslyckas,
//   • när verifieringen lyckas binds beviset till exakt rätt order och Premium
//     återkallas en gång (idempotent),
//   • en annan kunds ospårade rad spärrar inte en ny checkout (F2),
//   • en ny order för samma kund påverkas aldrig av en gammal iade,
//   • delåterbetalning lämnar Premium aktivt och en öppen manuell post,
//   • delad betalning blir ambiguous utan åtgärd,
//   • bevis utan charge/payment_intent blir unverifiable utan retry-storm,
//   • intjänade poäng, liggaren och inlösta ödelskoder rörs inte.
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h36_mutabakat'].join('_');
const PASSWORD = 'Lösenord12345';

// ------------------------------------------------------------ Stripe-attrapp
const chargePlans = new Map();
const chargeCalls = new Map();
const intentPlans = new Map();
const intentCalls = new Map();
const NOT_FOUND = { status: 404, body: { error: { message: 'No such object' } } };
const okCharge = (paymentIntent) => ({ status: 200, body: { id: 'ch_svar', object: 'charge', payment_intent: paymentIntent } });
const okIntent = (chargeId) => ({ status: 200, body: { id: 'pi_svar', object: 'payment_intent', latest_charge: chargeId } });
const setCharge = (id, ...plans) => { chargePlans.set(id, plans); chargeCalls.set(id, 0); };
const setIntent = (id, ...plans) => { intentPlans.set(id, plans); intentCalls.set(id, 0); };
const nextPlan = (plans, calls, id) => {
  const plan = plans.get(id) ?? [NOT_FOUND];
  const index = calls.get(id) ?? 0;
  calls.set(id, index + 1);
  return plan[Math.min(index, plan.length - 1)];
};

const stripeServer = http.createServer((req, res) => {
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  const charge = /^\/v1\/charges\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && charge) {
    const plan = nextPlan(chargePlans, chargeCalls, decodeURIComponent(charge[1]));
    res.writeHead(plan.status ?? 200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(plan.body ?? {}));
    return;
  }
  const intent = /^\/v1\/payment_intents\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && intent) {
    const plan = nextPlan(intentPlans, intentCalls, decodeURIComponent(intent[1]));
    res.writeHead(plan.status ?? 200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(plan.body ?? {}));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end('{}');
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'h36-recon',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_SECRET_KEY: ['sk_test', 'h36'].join('_'),
    STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
    RATE_LIMIT_DISABLED: '1',
    PAYMENT_RECONCILIATION: 'off',
  },
});

// ------------------------------------------------------------------ hjälpare
const signed = (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
  return { body, header: `t=${timestamp},v1=${signature}` };
};
const sendWebhook = async (event) => {
  const { body, header } = signed(event);
  const response = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': header },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};
const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const all = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).all(...params); } finally { db.close(); }
};
const write = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};

const newAccount = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`${name}: ${registered.result.text}`);
  return { api, userId: registered.result.body.user.id, email: registered.payload.email };
};
const newOrder = async (account, planId = '1m') => {
  const created = await account.api.post('/api/subscription/checkout', { planId, method: 'invoice' });
  if (created.status !== 201) throw new Error(created.text);
  return created.body.order;
};
const paidEvent = ({ id, order, paymentIntent }) => ({
  id,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_${id}`,
      object: 'checkout.session',
      payment_status: 'paid',
      amount_total: order.amountOre,
      currency: 'sek',
      payment_intent: paymentIntent,
      metadata: { order_id: order.id, plan_id: order.planId },
    },
  },
});
const refundEvent = ({ id, chargeId, amount, refunded, orderId = null, paymentIntent = null, full = false }) => ({
  id,
  type: 'charge.refunded',
  data: {
    object: {
      id: chargeId,
      object: 'charge',
      amount,
      amount_refunded: refunded,
      refunded: full,
      currency: 'sek',
      ...(paymentIntent ? { payment_intent: paymentIntent } : {}),
      metadata: orderId ? { order_id: orderId } : {},
    },
  },
});
const orderRow = (id) => one('SELECT * FROM payment_orders WHERE id = ?', id);
const subRow = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const taskOf = (key) => one('SELECT * FROM payment_reconciliation WHERE key = ?', key);
const incidentOf = (eventId) => one('SELECT * FROM stripe_incidents WHERE event_id = ?', eventId);
const insertOrder = ({ id, userId, reference, planId = '3m', months = 3, amountOre = 13_900 }) => {
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, 'invoice', ?, 'pending', ?, ?)`,
  id, userId, planId, months, amountOre, reference, now, new Date(Date.now() + 7 * 86_400_000).toISOString());
};
const insertTask = ({ key, kind, eventId = null, disputeId = null, paymentIntent = null, chargeId = null }) => {
  const now = new Date().toISOString();
  write(`INSERT INTO payment_reconciliation
    (key, kind, event_id, dispute_id, payment_intent, charge_id, order_id, state, attempts,
      next_attempt_at, lease_owner, lease_until, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, NULL, 'pending', 0, ?, NULL, NULL, ?, ?)`,
  key, kind, eventId, disputeId, paymentIntent, chargeId, now, now, now);
};
const dueNow = (key) => write(
  "UPDATE payment_reconciliation SET next_attempt_at = ? WHERE key = ?",
  new Date(Date.now() - 1000).toISOString(), key,
);

try {
  const admin = await newAccount('H3.6 administratör');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const runRecon = async (body = {}) => admin.api.post('/api/admin/reconciliation/run', body);

  // ======================== 1. Ospårad full iade + Stripe nere → ingen ändring
  const customerA = await newAccount('Kund A');
  const orderA1 = await newOrder(customerA);
  const paidA = await sendWebhook(paidEvent({ id: 'evt_h36_paid_a1', order: orderA1, paymentIntent: 'pi_a1' }));
  check('1: order A1 är betald', paidA.status === 200 && orderRow(orderA1.id)?.status === 'paid',
    JSON.stringify(paidA.body));
  check('1: A1 har en aktiv period', subRow(orderA1.id)?.status === 'active');

  const pointsBefore = one('SELECT COUNT(*) AS n FROM points_ledger WHERE user_id = ?', customerA.userId).n;
  const balanceBefore = one('SELECT COALESCE(SUM(delta),0) AS total FROM points_ledger WHERE user_id = ?', customerA.userId).total;
  const stamp = new Date().toISOString();
  write(`INSERT INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at)
    VALUES ('pl_h36_a', ?, 1000, 'Rätt svar', 'Test', 'h36:a', ?)`, customerA.userId, stamp);
  write(`INSERT INTO partners (id, name, description, offer, active, sort_order, created_at, updated_at)
    VALUES ('partner_h36', 'Partner H3.6', '', '', 1, 0, ?, ?)`, stamp, stamp);
  write(`INSERT INTO partner_rewards (id, partner_id, title, description, points_cost, points_mode, active, created_at, updated_at)
    VALUES ('reward_h36', 'partner_h36', 'Testbelöning', '', 500, 'deduct', 1, ?, ?)`, stamp, stamp);
  write(`INSERT INTO reward_codes (id, reward_id, code, status, assigned_user_id, assigned_at, redeemed_at, created_at, updated_at)
    VALUES ('code_h36', 'reward_h36', 'H36-TEST', 'redeemed', ?, ?, ?, ?, ?)`,
  customerA.userId, stamp, stamp, stamp, stamp);
  write(`INSERT INTO reward_redemptions
    (id, user_id, partner_id, reward_id, code_id, partner_name, reward_title, code, points_cost, points_spent, created_at)
    VALUES ('red_h36', ?, 'partner_h36', 'reward_h36', 'code_h36', 'Partner H3.6', 'Testbelöning', 'H36-TEST', 500, 500, ?)`,
  customerA.userId, stamp);
  const pointsAfterInsert = one('SELECT COALESCE(SUM(delta),0) AS total FROM points_ledger WHERE user_id = ?', customerA.userId).total;

  setCharge('ch_a1', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const refundA = await sendWebhook(refundEvent({
    id: 'evt_h36_refund_a1', chargeId: 'ch_a1', amount: orderA1.amountOre,
    refunded: orderA1.amountOre, orderId: orderA1.id, full: true,
  }));
  // Ett tillfälligt uppslagsfel gör att Stripe får leverera om (500), men
  // beviset sparas varaktigt redan nu.
  check('1: iaden sparas som bevis', [200, 500].includes(refundA.status)
    && one("SELECT * FROM payment_refunds WHERE event_id = 'evt_h36_refund_a1'")?.order_id === null,
  JSON.stringify(refundA.body));
  check('1: en köpost skapades', taskOf('refund:evt_h36_refund_a1')?.state === 'pending',
    JSON.stringify(taskOf('refund:evt_h36_refund_a1')));
  check('1: Premium är kvar medan verifieringen saknas', subRow(orderA1.id)?.status === 'active');
  check('1: ordern är orörd', orderRow(orderA1.id)?.refund_state === 'none');

  const failedRun = await runRecon();
  check('1: körningen svarar', failedRun.status === 200, failedRun.text);
  check('1: Stripe-felet ger retry', taskOf('refund:evt_h36_refund_a1')?.state === 'retry',
    JSON.stringify(taskOf('refund:evt_h36_refund_a1')));
  check('1: inget automatisk återkallande vid fel', subRow(orderA1.id)?.status === 'active'
    && orderRow(orderA1.id)?.refund_state === 'none');

  // ============ 2. Samma kund får en ny order medan beviset är ospårat
  insertOrder({ id: 'order-a2-h36', userId: customerA.userId, reference: 'SR-H36-A2' });
  const paidA2 = await admin.api.post('/api/admin/orders/order-a2-h36/paid', { note: 'Manuellt bokförd' });
  check('2: den nya ordern aktiveras', paidA2.status === 200 && subRow('order-a2-h36')?.status === 'active',
    paidA2.text);

  // ================== 3. En annan kunds checkout spärras inte av A:s rad
  const customerB = await newAccount('Kund B');
  const orderB = await newOrder(customerB);
  setIntent('pi_b1', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const paidB = await sendWebhook(paidEvent({ id: 'evt_h36_paid_b1', order: orderB, paymentIntent: 'pi_b1' }));
  check('3: B:s betalning aktiveras trots A:s ospårade rad', paidB.status === 200
    && subRow(orderB.id)?.status === 'active', JSON.stringify(paidB.body));
  check('3: A:s rad är fortfarande okopplad',
    one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_h36_refund_a1'")?.order_id === null);

  // ================= 4. Stripe svarar igen → bunden iade återkallar Premium
  setCharge('ch_a1', okCharge('pi_a1'));
  dueNow('refund:evt_h36_refund_a1');
  const resolvedRun = await runRecon();
  check('4: körningen lyckas', resolvedRun.status === 200, resolvedRun.text);
  check('4: beviset är bundet till A1',
    one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_h36_refund_a1'")?.order_id === orderA1.id,
    JSON.stringify(one("SELECT * FROM payment_refunds WHERE event_id = 'evt_h36_refund_a1'")));
  check('4: A1 är fullt återbetald', orderRow(orderA1.id)?.refund_state === 'full');
  check('4: A1:s period är återkallad', subRow(orderA1.id)?.status === 'revoked');
  check('4: den andra ordern är orörd', subRow('order-a2-h36')?.status === 'active'
    && orderRow('order-a2-h36')?.refund_state === 'none');
  check('4: kunden har fortfarande Premium via den andra ordern',
    (await customerA.api.get('/api/subscription')).body?.subscription?.premium === true);
  check('4: avvikelsen är löst', incidentOf('evt_h36_refund_a1')?.status === 'resolved',
    JSON.stringify(incidentOf('evt_h36_refund_a1')));
  check('4: köposten är klar', taskOf('refund:evt_h36_refund_a1')?.state === 'done');
  const revokedSeq = subRow(orderA1.id)?.status_seq;
  const revokedAt = subRow(orderA1.id)?.status_updated_at;
  check('4: exakt en period finns för ordern',
    all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderA1.id}`).length === 1);

  const againRun = await runRecon();
  check('4: en ny körning ändrar inget', againRun.status === 200
    && taskOf('refund:evt_h36_refund_a1')?.state === 'done');
  check('4: ingen ny statusövergång skedde', subRow(orderA1.id)?.status_seq === revokedSeq
    && subRow(orderA1.id)?.status_updated_at === revokedAt,
  JSON.stringify({ before: revokedSeq, after: subRow(orderA1.id)?.status_seq }));

  // ========================= 5. Poäng, liggare och inlöst kod är orörda
  check('5: liggarens rader är kvar', one('SELECT COUNT(*) AS n FROM points_ledger WHERE user_id = ?', customerA.userId).n === pointsBefore + 1);
  check('5: saldot är oförändrat', one('SELECT COALESCE(SUM(delta),0) AS total FROM points_ledger WHERE user_id = ?', customerA.userId).total === pointsAfterInsert);
  check('5: inlösen finns kvar', one("SELECT * FROM reward_redemptions WHERE id = 'red_h36'")?.code === 'H36-TEST');
  check('5: koden är fortfarande inlöst', one("SELECT status FROM reward_codes WHERE id = 'code_h36'")?.status === 'redeemed');
  check('5: ingen användare eller period raderades', one('SELECT COUNT(*) AS n FROM users WHERE id = ?', customerA.userId).n === 1
    && Boolean(subRow(orderA1.id)));

  // ===================== 6. Delåterbetalning: Premium aktivt + manuell post
  const customerC = await newAccount('Kund C');
  const orderC = await newOrder(customerC);
  await sendWebhook(paidEvent({ id: 'evt_h36_paid_c1', order: orderC, paymentIntent: 'pi_c1' }));
  setCharge('ch_c1', okCharge('pi_c1'));
  const partial = await sendWebhook(refundEvent({
    id: 'evt_h36_partial_c1', chargeId: 'ch_c1', amount: orderC.amountOre,
    refunded: 1_000, orderId: orderC.id, full: false,
  }));
  check('6: delåterbetalningen sparades', partial.status === 200);
  const partialRun = await runRecon();
  check('6: körningen lyckas', partialRun.status === 200, partialRun.text);
  check('6: ordern är delvis återbetald', orderRow(orderC.id)?.refund_state === 'partial');
  check('6: Premium är kvar vid delåterbetalning', subRow(orderC.id)?.status === 'active');
  const manual = one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_h36_partial_c1'");
  check('6: en öppen manuell post finns', manual?.reason === 'PARTIAL_REFUND_MANUAL'
    && manual?.resolved_at === null && manual?.order_id === orderC.id, JSON.stringify(manual));
  // Delåterbetalningen kunde kopplas direkt och behöver därför ingen köpost.
  check('6: ingen köpost skapades för en kopplad delåterbetalning',
    taskOf('refund:evt_h36_partial_c1') === null, JSON.stringify(taskOf('refund:evt_h36_partial_c1')));

  // ================= 7. Delad betalning → ambiguous, ingen order rörd
  const customerD = await newAccount('Kund D');
  insertOrder({ id: 'order-d1-h36', userId: customerD.userId, reference: 'SR-H36-D1' });
  insertOrder({ id: 'order-d2-h36', userId: customerD.userId, reference: 'SR-H36-D2' });
  write("UPDATE payment_orders SET payment_intent = 'pi_shared_h36' WHERE id IN ('order-d1-h36','order-d2-h36')");
  write(`INSERT INTO payment_refunds (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES ('evt_h36_shared', NULL, 'ch_shared_h36', NULL, 4900, 4900, 1, ?)`, new Date().toISOString());
  insertTask({ key: 'refund:evt_h36_shared', kind: 'refund', eventId: 'evt_h36_shared', chargeId: 'ch_shared_h36' });
  setCharge('ch_shared_h36', okCharge('pi_shared_h36'));
  const sharedRun = await runRecon();
  check('7: delad betalning blir ambiguous', sharedRun.status === 200
    && taskOf('refund:evt_h36_shared')?.state === 'ambiguous',
  JSON.stringify(taskOf('refund:evt_h36_shared')));
  check('7: ingen av ordrarna ändrades', orderRow('order-d1-h36')?.refund_state === 'none'
    && orderRow('order-d2-h36')?.refund_state === 'none');

  // ================= 8. Bevis utan kopplingsnyckel → unverifiable direkt
  write(`INSERT INTO payment_refunds (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES ('evt_h36_noref', NULL, NULL, NULL, 4900, 4900, 1, ?)`, new Date().toISOString());
  insertTask({ key: 'refund:evt_h36_noref', kind: 'refund', eventId: 'evt_h36_noref' });
  const norefRun = await runRecon();
  check('8: beviset blir unverifiable', norefRun.status === 200
    && taskOf('refund:evt_h36_noref')?.state === 'unverifiable',
  JSON.stringify(taskOf('refund:evt_h36_noref')));
  check('8: ingen order skapades eller ändrades', one("SELECT COUNT(*) AS n FROM payment_orders WHERE id LIKE 'order-h36-noref%'").n === 0);

  // ================================ 9. Adminlistan visar det som återstår
  const evidence = await admin.api.get('/api/admin/payment-evidence?limit=50');
  check('9: adminlistan svarar', evidence.status === 200, evidence.text);
  check('9: sammanfattningen räknar ospårade bevis', evidence.body?.reconciliation?.unboundTotal >= 2,
    JSON.stringify(evidence.body?.reconciliation));
  check('9: listan innehåller inga e-postadresser',
    !JSON.stringify(evidence.body).includes(customerA.email));
  check('9: listan innehåller inga Stripe-hemligheter', !JSON.stringify(evidence.body).includes('whsec_'));
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
