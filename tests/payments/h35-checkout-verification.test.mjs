#!/usr/bin/env node
// H3.5 – F1 + F5.
//
// F1: en betald checkout utan payment_intent är inte verifierbar och får
//     aldrig aktivera Premium – varken via webhooken eller via confirm.
//     Nollbeloppssessioner hanteras explicit och aktiverar inte heller.
// F5: en ospårad charge som inte hör till den här ordern får inte spärra
//     betalningen. Bara orderns egna ospårade rader är fail-closed.
//
// Allt körs mot en tillfällig databas i TMPDIR och en lokal Stripe-attrapp.
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h35_checkout'].join('_');
const PASSWORD = 'Lösenord12345';

// ------------------------------------------------------------ Stripe-attrapp
const chargePlans = new Map();
const chargeCalls = new Map();
const intentPlans = new Map();
const intentCalls = new Map();
const sessions = new Map();
const NOT_FOUND = { status: 404, body: { error: { message: 'No such object' } } };

const nextPlan = (plans, calls, id, fallback) => {
  const plan = plans.get(id) ?? fallback;
  const index = calls.get(id) ?? 0;
  calls.set(id, index + 1);
  return plan[Math.min(index, plan.length - 1)];
};
const okCharge = (paymentIntent) => ({ status: 200, body: { id: 'ch_x', object: 'charge', payment_intent: paymentIntent } });
const okIntent = (chargeId) => ({ status: 200, body: { id: 'pi_x', object: 'payment_intent', latest_charge: chargeId } });
const setCharge = (id, ...plans) => { chargePlans.set(id, plans); chargeCalls.set(id, 0); };
const setIntent = (id, ...plans) => { intentPlans.set(id, plans); intentCalls.set(id, 0); };

const stripeServer = http.createServer((req, res) => {
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  const charge = /^\/v1\/charges\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && charge) {
    const plan = nextPlan(chargePlans, chargeCalls, decodeURIComponent(charge[1]), [NOT_FOUND]);
    res.writeHead(plan.status ?? 200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(plan.body ?? {}));
    return;
  }
  const intent = /^\/v1\/payment_intents\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && intent) {
    const plan = nextPlan(intentPlans, intentCalls, decodeURIComponent(intent[1]), [okIntent(null)]);
    res.writeHead(plan.status ?? 200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(plan.body ?? {}));
    return;
  }
  const session = /^\/v1\/checkout\/sessions\/([A-Za-z0-9_]+)$/.exec(pathname);
  if (req.method === 'GET' && session) {
    const found = sessions.get(session[1]);
    if (!found) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(NOT_FOUND.body));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(found));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end('{}');
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const env = {
  STRIPE_WEBHOOK_SECRET: SECRET,
  STRIPE_SECRET_KEY: ['sk_test', 'h35'].join('_'),
  STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
  RATE_LIMIT_DISABLED: '1',
};
const app = await startServer({ label: 'h35-checkout', env });

// ------------------------------------------------------------------ hjälpare
const signed = (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
  return { body, header: `t=${timestamp},v1=${signature}` };
};
const sendWebhook = async (target, event) => {
  const { body, header } = signed(event);
  const response = await fetch(`${target.base}/api/webhooks/stripe`, {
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
const newPayer = async (label) => {
  const api = app.client();
  const registered = await app.register({ client: api, name: label, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(registered.result.text);
  return { api, userId: registered.result.body.user.id };
};
const newOrder = async (payer, planId = '1m') => {
  const created = await payer.api.post('/api/subscription/checkout', { planId, method: 'invoice' });
  if (created.status !== 201) throw new Error(created.text);
  return created.body.order;
};
const premiumOf = async (payer) => (await payer.api.get('/api/subscription')).body?.subscription?.premium === true;
const subscriptionOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const orderRow = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const incidentOf = (eventId) => one('SELECT * FROM stripe_incidents WHERE event_id = ?', eventId);
const paidEvent = ({ id, order, paymentIntent, amount = null, currency = 'sek', planId = null }) => ({
  id,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_${id}`,
      object: 'checkout.session',
      payment_status: 'paid',
      amount_total: amount ?? order.amountOre,
      currency,
      ...(paymentIntent ? { payment_intent: paymentIntent } : {}),
      metadata: { order_id: order.id, plan_id: planId ?? order.planId },
    },
  },
});

try {
  // =============================== 1. PI-löst köp med ospårad charge → ingen Premium
  const payerA = await newPayer('Utan betalnings-id');
  const orderA = await newOrder(payerA);

  // En charge-only-återbetalning vars uppslag tillfälligt misslyckas sparas
  // som ospårad rad (ingen betalning, ingen order).
  setCharge('ch_unresolved', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const orphanRefund = await sendWebhook(app, {
    id: 'evt_h35_unresolved',
    type: 'charge.refunded',
    data: { object: { id: 'ch_unresolved', object: 'charge', amount: 4900, amount_refunded: 4900, refunded: true, currency: 'sek', metadata: {} } },
  });
  check('1: en ospårad återbetalning begär omleverans', orphanRefund.status === 500, JSON.stringify(orphanRefund.body));
  check('1: raden sparas utan betalning och order',
    one("SELECT order_id, payment_intent FROM payment_refunds WHERE event_id = 'evt_h35_unresolved'")?.payment_intent === null);

  const noIntent = await sendWebhook(app, paidEvent({ id: 'evt_h35_no_intent', order: orderA }));
  check('1: betald checkout utan payment_intent accepteras', noIntent.status === 200, JSON.stringify(noIntent.body));
  check('1: ingen Premium aktiveras', (await premiumOf(payerA)) === false);
  check('1: ingen prenumeration skapas', subscriptionOf(orderA.id) === null);
  check('1: ordern förblir obetald', orderRow(orderA.id)?.status === 'pending', JSON.stringify(orderRow(orderA.id)));
  check('1: avvikelsen sparas som betalning utan betalnings-id',
    incidentOf('evt_h35_no_intent')?.reason === 'PAYMENT_WITHOUT_PAYMENT_INTENT',
    JSON.stringify(incidentOf('evt_h35_no_intent')));

  // Samma händelse igen får inte heller aktivera (den är redan hanterad).
  const duplicateNoIntent = await sendWebhook(app, paidEvent({ id: 'evt_h35_no_intent', order: orderA }));
  check('1: dubbletten aktiverar inte heller', duplicateNoIntent.status === 200 && subscriptionOf(orderA.id) === null);
  check('1: fortfarande ingen prenumeration',
    all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderA.id}`).length === 0);

  // =============================== 2. PI-löst köp utan ospårade rader (ren databas)
  const clean = await startServer({ label: 'h35-clean', env });
  try {
    const cleanApi = clean.client();
    const cleanRegistered = await clean.register({ client: cleanApi, name: 'Ren databas', password: PASSWORD });
    const cleanOrder = (await cleanApi.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' })).body.order;
    const cleanPaid = await sendWebhook(clean, paidEvent({ id: 'evt_h35_clean', order: cleanOrder }));
    const cleanDb = clean.openDb();
    let cleanPremium;
    let cleanSubs;
    let cleanIncident;
    try {
      cleanPremium = (await cleanApi.get('/api/subscription')).body?.subscription?.premium === true;
      cleanSubs = cleanDb.prepare('SELECT COUNT(*) AS n FROM subscriptions WHERE reference = ?').get(`order:${cleanOrder.id}`).n;
      cleanIncident = cleanDb.prepare("SELECT reason FROM stripe_incidents WHERE event_id = 'evt_h35_clean'").get() ?? null;
    } finally { cleanDb.close(); }
    check('2: PI-löst köp aktiverar inte ens utan ospårade rader',
      cleanPaid.status === 200 && cleanPremium === false && cleanSubs === 0,
      JSON.stringify([cleanPaid.status, cleanPremium, cleanSubs]));
    check('2: avvikelsen skapas även här',
      cleanIncident?.reason === 'PAYMENT_WITHOUT_PAYMENT_INTENT', JSON.stringify(cleanIncident));
    check('2: kontot finns kvar', cleanRegistered.result.status === 201);
  } finally {
    await clean.stop();
  }

  // =============================== 3. Giltigt payment_intent → normal aktivering
  const payerB = await newPayer('Giltig betalning');
  const orderB = await newOrder(payerB);
  setIntent('pi_valid_b', okIntent('ch_valid_b'));
  const valid = await sendWebhook(app, paidEvent({ id: 'evt_h35_valid', order: orderB, paymentIntent: 'pi_valid_b' }));
  check('3: giltig betalning aktiverar', valid.status === 200 && (await premiumOf(payerB)) === true,
    JSON.stringify(valid.body));
  check('3: exakt en prenumeration', all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderB.id}`).length === 1);
  check('3: ordern är betald med betalnings-id',
    orderRow(orderB.id)?.status === 'paid' && orderRow(orderB.id)?.payment_intent === 'pi_valid_b');

  // Dubblett av samma händelse → fortfarande en prenumeration.
  const validAgain = await sendWebhook(app, paidEvent({ id: 'evt_h35_valid', order: orderB, paymentIntent: 'pi_valid_b' }));
  check('3: dubbletten ger ingen ny period',
    validAgain.status === 200 && all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderB.id}`).length === 1);

  // =============================== 4. confirmCheckout: samma politik
  const payerC = await newPayer('Confirm-politik');
  const orderC = await newOrder(payerC);
  sessions.set('cs_h35_nopi', {
    id: 'cs_h35_nopi', object: 'checkout.session', payment_status: 'paid',
    amount_total: orderC.amountOre, currency: 'sek',
    metadata: { order_id: orderC.id, plan_id: orderC.planId },
  });
  const confirmNoPi = await payerC.api.post('/api/subscription/confirm', { sessionId: 'cs_h35_nopi' });
  check('4: confirm utan betalnings-id vägras', confirmNoPi.status === 503
    && confirmNoPi.body?.error?.code === 'PAYMENT_VERIFICATION_PENDING', confirmNoPi.text);
  check('4: ordern förblir obetald efter vägran', orderRow(orderC.id)?.status === 'pending');
  check('4: ingen Premium efter vägran', (await premiumOf(payerC)) === false);

  sessions.set('cs_h35_pi', {
    id: 'cs_h35_pi', object: 'checkout.session', payment_status: 'paid',
    payment_intent: 'pi_confirm_c', amount_total: orderC.amountOre, currency: 'sek',
    metadata: { order_id: orderC.id, plan_id: orderC.planId },
  });
  setIntent('pi_confirm_c', okIntent('ch_confirm_c'));
  const confirmPi = await payerC.api.post('/api/subscription/confirm', { sessionId: 'cs_h35_pi' });
  check('4: confirm med betalnings-id aktiverar', confirmPi.status === 200 && confirmPi.body?.paid === true, confirmPi.text);
  check('4: en prenumeration skapades', all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderC.id}`).length === 1);
  const confirmAgain = await payerC.api.post('/api/subscription/confirm', { sessionId: 'cs_h35_pi' });
  check('4: upprepat confirm ger ingen ny period',
    confirmAgain.status === 200 && all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderC.id}`).length === 1);

  // =============================== 5. Nollbelopp hanteras separat
  const payerD = await newPayer('Nollbelopp');
  const orderD = await newOrder(payerD);
  const zero = await sendWebhook(app, paidEvent({ id: 'evt_h35_zero', order: orderD, amount: 0 }));
  check('5: nollbelopp accepteras men aktiverar inte', zero.status === 200, JSON.stringify(zero.body));
  check('5: nollbeloppet får en egen orsak', incidentOf('evt_h35_zero')?.reason === 'ZERO_AMOUNT_CHECKOUT',
    JSON.stringify(incidentOf('evt_h35_zero')));
  check('5: ingen prenumeration för nollbelopp', subscriptionOf(orderD.id) === null);
  check('5: ordern förblir obetald', orderRow(orderD.id)?.status === 'pending');

  // =============================== 6. F5: egen ospårad rad är fail-closed
  const payerE = await newPayer('Egen ospårad');
  const orderE = await newOrder(payerE);
  write(`INSERT INTO payment_refunds
    (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES ('evt_h35_own_pending', NULL, 'ch_own_pending', ?, ?, ?, 1, ?)`,
  orderE.id, orderE.amountOre, orderE.amountOre, new Date().toISOString());
  setIntent('pi_own_blocked', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const ownBlocked = await sendWebhook(app, paidEvent({ id: 'evt_h35_own', order: orderE, paymentIntent: 'pi_own_blocked' }));
  check('6: egen ospårad rad spärrar betalningen (fail-closed)', ownBlocked.status === 500, JSON.stringify(ownBlocked.body));
  check('6: ingen Premium för den egna osäkerheten', (await premiumOf(payerE)) === false);
  check('6: avvikelsen namnger uppslagsfelet',
    String(incidentOf('evt_h35_own')?.reason ?? '').startsWith('LOOKUP_'), JSON.stringify(incidentOf('evt_h35_own')));

  // =============================== 7. F5: annans rad spärrar inte
  const payerF = await newPayer('Annan kund');
  const orderF = await newOrder(payerF);
  // Stripe kan inte svara på uppslaget, men raden hör inte till den här ordern.
  // Den får därför inte spärra en annan kunds verifierade betalning (F5).
  setIntent('pi_other_customer', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const otherBlocked = await sendWebhook(app, paidEvent({ id: 'evt_h35_other', order: orderF, paymentIntent: 'pi_other_customer' }));
  check('7: en ospårad rad från en annan kund spärrar inte betalningen', otherBlocked.status === 200,
    JSON.stringify(otherBlocked.body));
  check('7: den andra kundens rad är fortfarande okopplad',
    one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_h35_unresolved'")?.order_id === null,
    JSON.stringify(one("SELECT * FROM payment_refunds WHERE event_id = 'evt_h35_unresolved'")));
  check('7: kunden får Premium', (await premiumOf(payerF)) === true);
  check('7: prenumerationen skapas', subscriptionOf(orderF.id)?.status === 'active', JSON.stringify(subscriptionOf(orderF.id)));

  // =============================== 8. Permanent 404 spärrar inte andra
  const payerG = await newPayer('Permanent 404');
  const orderG = await newOrder(payerG);
  setCharge('ch_missing', { status: 404, body: { error: { message: 'No such charge' } } });
  const missingRefund = await sendWebhook(app, {
    id: 'evt_h35_missing',
    type: 'charge.refunded',
    data: { object: { id: 'ch_missing', object: 'charge', amount: 4900, amount_refunded: 4900, refunded: true, currency: 'sek', metadata: {} } },
  });
  check('8: okänd charge ger en avvikelse', missingRefund.status === 200
    && incidentOf('evt_h35_missing')?.reason === 'LOOKUP_CHARGE_NOT_FOUND', JSON.stringify(incidentOf('evt_h35_missing')));
  setIntent('pi_after_404', okIntent('ch_after_404'));
  const afterMissing = await sendWebhook(app, paidEvent({ id: 'evt_h35_after_404', order: orderG, paymentIntent: 'pi_after_404' }));
  check('8: den permanenta raden spärrar inte en annan betalning', afterMissing.status === 200,
    JSON.stringify(afterMissing.body));
  check('8: den betalningen aktiveras', (await premiumOf(payerG)) === true);
  check('8: avvikelsen ligger kvar för admin', incidentOf('evt_h35_missing')?.resolved_at === null,
    JSON.stringify(incidentOf('evt_h35_missing')));
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
