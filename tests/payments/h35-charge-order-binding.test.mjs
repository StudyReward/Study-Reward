#!/usr/bin/env node
// H3.5 – F2. metadata.order_id är ingen ägarbevisning: en charge som hör till
// en annan betalning får varken bindas till ordern, skriva över orderns
// charge_id eller återkalla Premium. Beviset sparas i stället per betalning.
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h35_binding'].join('_');
const PASSWORD = 'Lösenord12345';

const chargePlans = new Map();
const chargeCalls = new Map();
const intentPlans = new Map();
const intentCalls = new Map();
const NOT_FOUND = { status: 404, body: { error: { message: 'No such object' } } };
const nextPlan = (plans, calls, id, fallback) => {
  const plan = plans.get(id) ?? fallback;
  const index = calls.get(id) ?? 0;
  calls.set(id, index + 1);
  return plan[Math.min(index, plan.length - 1)];
};
const okCharge = (paymentIntent) => ({ status: 200, body: { id: 'ch_svar', object: 'charge', payment_intent: paymentIntent } });
const okIntent = (chargeId) => ({ status: 200, body: { id: 'pi_svar', object: 'payment_intent', latest_charge: chargeId } });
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
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end('{}');
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'h35-binding',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_SECRET_KEY: ['sk_test', 'h35b'].join('_'),
    STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
    RATE_LIMIT_DISABLED: '1',
  },
});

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
const refundEvent = ({ id, chargeId, orderId = null, paymentIntent = null, amount = 4900, refunded = null }) => ({
  id,
  type: 'charge.refunded',
  data: {
    object: {
      id: chargeId,
      object: 'charge',
      amount,
      amount_refunded: refunded ?? amount,
      refunded: (refunded ?? amount) >= amount,
      currency: 'sek',
      ...(paymentIntent ? { payment_intent: paymentIntent } : {}),
      metadata: orderId ? { order_id: orderId } : {},
    },
  },
});
const disputeEvent = ({ id, disputeId, chargeId, orderId = null, status = 'needs_response', type = 'charge.dispute.created' }) => ({
  id,
  type,
  data: {
    object: {
      id: disputeId,
      object: 'dispute',
      status,
      amount: 4900,
      currency: 'sek',
      charge: chargeId,
      metadata: orderId ? { order_id: orderId } : {},
    },
  },
});

try {
  // ================= 1. Betald order + charge från en annan betalning
  const payerA = await newPayer('Rätt betalning');
  const orderA = await newOrder(payerA);
  setIntent('pi_own_a', okIntent('ch_own_a'));
  const paidA = await sendWebhook({
    id: 'evt_h35_pay_a', type: 'checkout.session.completed',
    data: { object: {
      id: 'cs_h35_a', object: 'checkout.session', payment_status: 'paid',
      amount_total: orderA.amountOre, currency: 'sek', payment_intent: 'pi_own_a',
      metadata: { order_id: orderA.id, plan_id: orderA.planId },
    } },
  });
  check('1: betalningen aktiverar', paidA.status === 200 && (await premiumOf(payerA)) === true, JSON.stringify(paidA.body));
  const beforeA = orderRow(orderA.id);
  check('1: ordern är betald med rätt betalning',
    beforeA?.status === 'paid' && beforeA?.payment_intent === 'pi_own_a', JSON.stringify(beforeA));

  setCharge('ch_foreign_a', okCharge('pi_foreign_a'));
  const foreign = await sendWebhook(refundEvent({
    id: 'evt_h35_foreign_a', chargeId: 'ch_foreign_a', orderId: orderA.id, paymentIntent: null,
  }));
  check('1: händelsen accepteras men stoppas', foreign.status === 200, JSON.stringify(foreign.body));
  check('1: avvikelsen visar mismatch',
    ['CHARGE_ORDER_MISMATCH', 'PAYMENT_MISMATCH'].includes(incidentOf('evt_h35_foreign_a')?.reason),
    JSON.stringify(incidentOf('evt_h35_foreign_a')));
  const afterA = orderRow(orderA.id);
  check('1: orderns återbetalningsläge rörs inte', afterA?.refund_state === 'none', JSON.stringify(afterA));
  check('1: orderns charge_id skrivs inte över', afterA?.charge_id === null, String(afterA?.charge_id));
  check('1: Premium är kvar', (await premiumOf(payerA)) === true
    && subscriptionOf(orderA.id)?.status === 'active', JSON.stringify(subscriptionOf(orderA.id)));
  check('1: beviset sparas per betalning utan orderkoppling',
    one("SELECT order_id, payment_intent FROM payment_refunds WHERE event_id = 'evt_h35_foreign_a'")?.order_id === null
      && one("SELECT payment_intent FROM payment_refunds WHERE event_id = 'evt_h35_foreign_a'")?.payment_intent === 'pi_foreign_a',
    JSON.stringify(one("SELECT * FROM payment_refunds WHERE event_id = 'evt_h35_foreign_a'")));

  const foreignAgain = await sendWebhook(refundEvent({
    id: 'evt_h35_foreign_a', chargeId: 'ch_foreign_a', orderId: orderA.id,
  }));
  check('1: dubbletten är idempotent', foreignAgain.status === 200
    && all("SELECT event_id FROM payment_refunds WHERE event_id = 'evt_h35_foreign_a'").length === 1
    && all("SELECT event_id FROM stripe_incidents WHERE event_id = 'evt_h35_foreign_a'").length === 1
    && orderRow(orderA.id)?.refund_state === 'none');

  // ================= 2. Rätt charge (ingen metadata) → normal koppling
  const payerB = await newPayer('Rätt charge');
  const orderB = await newOrder(payerB);
  setIntent('pi_own_b', okIntent('ch_own_b'));
  await sendWebhook({
    id: 'evt_h35_pay_b', type: 'checkout.session.completed',
    data: { object: {
      id: 'cs_h35_b', object: 'checkout.session', payment_status: 'paid',
      amount_total: orderB.amountOre, currency: 'sek', payment_intent: 'pi_own_b',
      metadata: { order_id: orderB.id, plan_id: orderB.planId },
    } },
  });
  setCharge('ch_own_b', okCharge('pi_own_b'));
  const ownRefund = await sendWebhook(refundEvent({
    id: 'evt_h35_own_b', chargeId: 'ch_own_b', amount: orderB.amountOre,
  }));
  check('2: rätt charge accepteras', ownRefund.status === 200, JSON.stringify(ownRefund.body));
  check('2: återbetalningen binds till ordern', orderRow(orderB.id)?.refund_state === 'full',
    JSON.stringify(orderRow(orderB.id)));
  check('2: charge_id sparas på ordern', orderRow(orderB.id)?.charge_id === 'ch_own_b');
  check('2: Premium återkallas', subscriptionOf(orderB.id)?.status === 'revoked'
    && (await premiumOf(payerB)) === false, JSON.stringify(subscriptionOf(orderB.id)));

  // ================= 3. Tvist med metadata mot annan betalning
  const payerC = await newPayer('Tvist fel kund');
  const orderC = await newOrder(payerC);
  setIntent('pi_own_c', okIntent('ch_own_c'));
  await sendWebhook({
    id: 'evt_h35_pay_c', type: 'checkout.session.completed',
    data: { object: {
      id: 'cs_h35_c', object: 'checkout.session', payment_status: 'paid',
      amount_total: orderC.amountOre, currency: 'sek', payment_intent: 'pi_own_c',
      metadata: { order_id: orderC.id, plan_id: orderC.planId },
    } },
  });
  setCharge('ch_foreign_c', okCharge('pi_foreign_c'));
  const foreignDispute = await sendWebhook(disputeEvent({
    id: 'evt_h35_foreign_disp', disputeId: 'dp_foreign_c', chargeId: 'ch_foreign_c', orderId: orderC.id,
  }));
  check('3: tvisten accepteras men stoppas', foreignDispute.status === 200, JSON.stringify(foreignDispute.body));
  check('3: avvikelsen visar mismatch',
    ['CHARGE_ORDER_MISMATCH', 'PAYMENT_MISMATCH'].includes(incidentOf('evt_h35_foreign_disp')?.reason),
    JSON.stringify(incidentOf('evt_h35_foreign_disp')));
  check('3: ingen period pausas', subscriptionOf(orderC.id)?.status === 'active'
    && (await premiumOf(payerC)) === true);
  check('3: tvistens orderkoppling är tom',
    one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_foreign_c'")?.order_id === null,
    JSON.stringify(one("SELECT * FROM payment_disputes WHERE dispute_id = 'dp_foreign_c'")));

  // ================= 4. Samma charge på två ordrar → tvetydigt
  const payerD = await newPayer('Delad charge');
  const orderD = await newOrder(payerD);
  const payerE = await newPayer('Delad charge 2');
  const orderE = await newOrder(payerE);
  for (const [order, pi] of [[orderD, 'pi_shared_d'], [orderE, 'pi_shared_e']]) {
    setIntent(pi, okIntent(`ch_shared_${pi.slice(-1)}`));
    await sendWebhook({
      id: `evt_h35_pay_${pi}`, type: 'checkout.session.completed',
      data: { object: {
        id: `cs_${pi}`, object: 'checkout.session', payment_status: 'paid',
        amount_total: order.amountOre, currency: 'sek', payment_intent: pi,
        metadata: { order_id: order.id, plan_id: order.planId },
      } },
    });
  }
  write("UPDATE payment_orders SET charge_id = 'ch_shared_x' WHERE id = ?", orderD.id);
  write("UPDATE payment_orders SET charge_id = 'ch_shared_x' WHERE id = ?", orderE.id);
  setCharge('ch_shared_x', okCharge('pi_shared_d'));
  const ambiguous = await sendWebhook(refundEvent({ id: 'evt_h35_ambiguous', chargeId: 'ch_shared_x' }));
  check('4: delad charge ger en avvikelse', ambiguous.status === 200
    && incidentOf('evt_h35_ambiguous')?.reason === 'AMBIGUOUS_CHARGE',
    JSON.stringify(incidentOf('evt_h35_ambiguous')));
  check('4: ingen av ordrarna ändras',
    orderRow(orderD.id)?.refund_state === 'none' && orderRow(orderE.id)?.refund_state === 'none',
    JSON.stringify([orderRow(orderD.id), orderRow(orderE.id)]));
  check('4: båda prenumerationerna är aktiva',
    subscriptionOf(orderD.id)?.status === 'active' && subscriptionOf(orderE.id)?.status === 'active');
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
