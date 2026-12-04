#!/usr/bin/env node
// Regressionstest för H3.2 (Y-07): flera tvister på samma order.
//
// En vunnen tvist får inte dölja en annan tvist som är öppen eller förlorad.
// Premium ska bara återställas när ingen tvist för ordern återstår som öppen
// eller förlorad, och orderns sammanfattning ska visa det verkliga läget.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h32_disputes'].join('_');
const app = await startServer({ label: 'h32-disputes', env: { STRIPE_WEBHOOK_SECRET: SECRET } });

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

const newPaidOrder = async (label) => {
  const api = app.client();
  const registered = await app.register({ client: api, name: label });
  if (registered.result.status !== 201) throw new Error(registered.result.text);
  const created = await api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  const order = created.body.order;
  const suffix = crypto.randomBytes(4).toString('hex');
  const paymentIntent = `pi_${suffix}`;
  const charge = `ch_${suffix}`;
  const paid = await sendWebhook({
    id: `evt_paid_${suffix}`,
    type: 'checkout.session.completed',
    data: {
      object: {
        id: `cs_${suffix}`,
        payment_status: 'paid',
        amount_total: order.amountOre,
        currency: 'sek',
        payment_intent: paymentIntent,
        metadata: { order_id: order.id, plan_id: order.planId },
      },
    },
  });
  if (paid.status !== 200) throw new Error(JSON.stringify(paid.body));
  return { api, userId: registered.result.body.user.id, order, paymentIntent, charge };
};

const dispute = (payment, { eventId, disputeId, type, status }) => ({
  id: eventId,
  type,
  data: {
    object: {
      id: disputeId,
      object: 'dispute',
      status,
      amount: payment.order.amountOre,
      currency: 'sek',
      charge: payment.charge,
      payment_intent: payment.paymentIntent,
      metadata: {},
    },
  },
});

const subscriptionStatus = (orderId) =>
  one('SELECT status FROM subscriptions WHERE reference = ?', `order:${orderId}`)?.status;
const orderDisputeState = (orderId) =>
  one('SELECT dispute_state FROM payment_orders WHERE id = ?', orderId)?.dispute_state;
const premium = async (api) => (await api.get('/api/subscription')).body?.subscription?.premium === true;

try {
  // ------------------- 1. först vunnen, sedan förlorad tvist på samma order
  const first = await newPaidOrder('Vunnen sedan förlorad');
  check('perioden är aktiv', subscriptionStatus(first.order.id) === 'active');

  await sendWebhook(dispute(first, {
    eventId: 'evt_a_created', disputeId: 'dp_a', type: 'charge.dispute.created', status: 'needs_response',
  }));
  check('första tvisten pausar perioden', subscriptionStatus(first.order.id) === 'paused');
  check('ordern visar open', orderDisputeState(first.order.id) === 'open');

  await sendWebhook(dispute(first, {
    eventId: 'evt_a_won', disputeId: 'dp_a', type: 'charge.dispute.closed', status: 'won',
  }));
  check('den enda tvisten vunnen återställer perioden', subscriptionStatus(first.order.id) === 'active');
  check('ordern visar won', orderDisputeState(first.order.id) === 'won');

  await sendWebhook(dispute(first, {
    eventId: 'evt_b_created', disputeId: 'dp_b', type: 'charge.dispute.created', status: 'needs_response',
  }));
  check('andra tvisten pausar perioden igen', subscriptionStatus(first.order.id) === 'paused');
  check('ordern visar open med en vunnen och en öppen tvist', orderDisputeState(first.order.id) === 'open');

  await sendWebhook(dispute(first, {
    eventId: 'evt_b_lost', disputeId: 'dp_b', type: 'charge.dispute.closed', status: 'lost',
  }));
  check('förlorad tvist återkallar perioden', subscriptionStatus(first.order.id) === 'revoked');
  check('ordern visar lost, inte den tidigare vunna tvisten', orderDisputeState(first.order.id) === 'lost',
    String(orderDisputeState(first.order.id)));
  check('kunden har inte Premium', (await premium(first.api)) === false);

  await sendWebhook(dispute(first, {
    eventId: 'evt_a_late', disputeId: 'dp_a', type: 'charge.dispute.created', status: 'needs_response',
  }));
  check('en fördröjd created ändrar inte det avgjorda läget',
    orderDisputeState(first.order.id) === 'lost' && subscriptionStatus(first.order.id) === 'revoked');

  // -------- 2. två öppna tvister: vunnen tvist återställer inte medan en är öppen
  const second = await newPaidOrder('Två öppna');
  await sendWebhook(dispute(second, {
    eventId: 'evt_c_created', disputeId: 'dp_c', type: 'charge.dispute.created', status: 'needs_response',
  }));
  await sendWebhook(dispute(second, {
    eventId: 'evt_d_created', disputeId: 'dp_d', type: 'charge.dispute.created', status: 'needs_response',
  }));
  check('två öppna tvister pausar perioden', subscriptionStatus(second.order.id) === 'paused');
  check('ordern visar open', orderDisputeState(second.order.id) === 'open');

  await sendWebhook(dispute(second, {
    eventId: 'evt_c_won', disputeId: 'dp_c', type: 'charge.dispute.closed', status: 'won',
  }));
  check('en vunnen tvist återställer inte medan en annan är öppen',
    subscriptionStatus(second.order.id) === 'paused', String(subscriptionStatus(second.order.id)));
  check('ordern visar fortfarande open', orderDisputeState(second.order.id) === 'open');

  await sendWebhook(dispute(second, {
    eventId: 'evt_d_won', disputeId: 'dp_d', type: 'charge.dispute.closed', status: 'won',
  }));
  check('när alla tvister är vunna återställs perioden', subscriptionStatus(second.order.id) === 'active');
  check('ordern visar won', orderDisputeState(second.order.id) === 'won');
  check('kunden har Premium igen', (await premium(second.api)) === true);
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
