#!/usr/bin/env node
// Regressionstest för H3.3 (F-8): metadata.order_id är inte ensam sanning.
//
// Om charge-id eller payment_intent pekar ut en annan order än metadata gör,
// får ingen automatisk åtgärd ske: ingen period pausas eller återkallas och
// ingen återbetalning sparas mot en order. Händelsen blir en avstämningspost.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h33_mismatch'].join('_');
const app = await startServer({ label: 'h33-mismatch', env: { STRIPE_WEBHOOK_SECRET: SECRET } });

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
const write = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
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
    data: { object: {
      id: `cs_${suffix}`, payment_status: 'paid', amount_total: order.amountOre,
      currency: 'sek', payment_intent: paymentIntent,
      metadata: { order_id: order.id, plan_id: order.planId },
    } },
  });
  if (paid.status !== 200) throw new Error(JSON.stringify(paid.body));
  write('UPDATE payment_orders SET payment_intent = ?, charge_id = ? WHERE id = ?', paymentIntent, charge, order.id);
  return { order, paymentIntent, charge };
};

const subStatus = (orderId) => one('SELECT status FROM subscriptions WHERE reference = ?', `order:${orderId}`)?.status ?? null;
const orderRow = (orderId) => one('SELECT refund_state, dispute_state FROM payment_orders WHERE id = ?', orderId);
const incident = (eventId) => one('SELECT reason, resolved_at FROM stripe_incidents WHERE event_id = ?', eventId);

try {
  const a = await newPaidOrder('Order A');
  const b = await newPaidOrder('Order B');
  check('båda perioderna är aktiva', subStatus(a.order.id) === 'active' && subStatus(b.order.id) === 'active');

  // ---- 1. metadata säger A men charge och betalning tillhör B (refund)
  const mismatchRefund = await sendWebhook({
    id: 'evt_mismatch_refund',
    type: 'charge.refunded',
    data: { object: {
      id: b.charge, object: 'charge', amount: b.order.amountOre,
      amount_refunded: b.order.amountOre, refunded: true, currency: 'sek',
      payment_intent: b.paymentIntent, metadata: { order_id: a.order.id },
    } },
  });
  check('1: händelsen accepteras', mismatchRefund.status === 200, JSON.stringify(mismatchRefund.body));
  check('1: avstämningsposten visar mismatch',
    incident('evt_mismatch_refund')?.reason === 'CHARGE_ORDER_MISMATCH',
    JSON.stringify(incident('evt_mismatch_refund')));
  check('1: metadata-ordern A påverkades inte', subStatus(a.order.id) === 'active'
    && orderRow(a.order.id)?.refund_state === 'none', JSON.stringify([subStatus(a.order.id), orderRow(a.order.id)]));
  check('1: den verkliga ordern B påverkades inte heller', subStatus(b.order.id) === 'active'
    && orderRow(b.order.id)?.refund_state === 'none', JSON.stringify([subStatus(b.order.id), orderRow(b.order.id)]));
  check('1: beviset sparas per betalning men binds inte till någon order',
    one('SELECT order_id FROM payment_refunds WHERE event_id = ?', 'evt_mismatch_refund')?.order_id === null,
    JSON.stringify(one('SELECT * FROM payment_refunds WHERE event_id = ?', 'evt_mismatch_refund')));

  // ---- 2. metadata säger A men charge tillhör B (tvist)
  const mismatchDispute = await sendWebhook({
    id: 'evt_mismatch_dispute',
    type: 'charge.dispute.created',
    data: { object: {
      id: 'dp_mismatch', object: 'dispute', status: 'needs_response',
      amount: a.order.amountOre, currency: 'sek', charge: b.charge,
      payment_intent: b.paymentIntent, metadata: { order_id: a.order.id },
    } },
  });
  check('2: tvisten accepteras', mismatchDispute.status === 200, JSON.stringify(mismatchDispute.body));
  check('2: avstämningsposten visar mismatch',
    incident('evt_mismatch_dispute')?.reason === 'CHARGE_ORDER_MISMATCH',
    JSON.stringify(incident('evt_mismatch_dispute')));
  check('2: ingen period pausades', subStatus(a.order.id) === 'active' && subStatus(b.order.id) === 'active');
  check('2: tvistbeviset sparas men binds inte till någon order',
    one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_mismatch'")?.order_id === null,
    JSON.stringify(one("SELECT order_id, payment_intent FROM payment_disputes WHERE dispute_id = 'dp_mismatch'")));

  // ---- 3. samma charge men fel payment_intent
  const piMismatch = await sendWebhook({
    id: 'evt_pi_mismatch',
    type: 'charge.refunded',
    data: { object: {
      id: a.charge, object: 'charge', amount: a.order.amountOre,
      amount_refunded: a.order.amountOre, refunded: true, currency: 'sek',
      payment_intent: b.paymentIntent, metadata: {},
    } },
  });
  check('3: charge och betalning som inte hör ihop stoppas', piMismatch.status === 200);
  check('3: avstämningsposten visar mismatch',
    incident('evt_pi_mismatch')?.reason === 'CHARGE_ORDER_MISMATCH',
    JSON.stringify(incident('evt_pi_mismatch')));
  check('3: order A är fortfarande aktiv', subStatus(a.order.id) === 'active'
    && orderRow(a.order.id)?.refund_state === 'none');

  // ---- 4. korrekt koppling fungerar fortfarande (kontrollgrupp)
  const correct = await sendWebhook({
    id: 'evt_correct_refund',
    type: 'charge.refunded',
    data: { object: {
      id: a.charge, object: 'charge', amount: a.order.amountOre,
      amount_refunded: a.order.amountOre, refunded: true, currency: 'sek',
      payment_intent: a.paymentIntent, metadata: { order_id: a.order.id },
    } },
  });
  check('4: korrekt händelse hanteras', correct.status === 200, JSON.stringify(correct.body));
  check('4: rätt period återkallades', subStatus(a.order.id) === 'revoked',
    String(subStatus(a.order.id)));
  check('4: den andra perioden påverkades inte', subStatus(b.order.id) === 'active');
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
