#!/usr/bin/env node
// Regressionstest för H3.2 (Y-04): en sen delåterbetalning efter en full
// återbetalning får inte nedgradera läget, öppna en manuell post eller skriva
// över orderns förklaring. Motsatt ordning ska fortfarande stänga den manuella
// posten när delåterbetalningen blir full.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h32_refund'].join('_');
const app = await startServer({ label: 'h32-refund', env: { STRIPE_WEBHOOK_SECRET: SECRET } });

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

const newPaidOrder = async (label) => {
  const api = app.client();
  const registered = await app.register({ client: api, name: label });
  if (registered.result.status !== 201) throw new Error(registered.result.text);
  const userId = registered.result.body.user.id;
  const created = await api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  const order = created.body.order;
  const suffix = crypto.randomBytes(4).toString('hex');
  const paymentIntent = `pi_${suffix}`;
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
  return { api, userId, order, paymentIntent, charge: `ch_${suffix}` };
};

const refundEvent = ({ eventId, order, paymentIntent, charge, refunded, full = false }) => ({
  id: eventId,
  type: 'charge.refunded',
  data: {
    object: {
      id: charge,
      object: 'charge',
      amount: order.amountOre,
      amount_refunded: refunded,
      refunded: full,
      currency: 'sek',
      payment_intent: paymentIntent,
      metadata: { order_id: order.id },
    },
  },
});

const premium = async (api) => (await api.get('/api/subscription')).body?.subscription?.premium === true;
const openPartialIncidents = (orderId) => all(
  "SELECT event_id FROM stripe_incidents WHERE order_id = ? AND reason = 'PARTIAL_REFUND_MANUAL' AND resolved_at IS NULL",
  orderId,
);

try {
  // ------------------------------- 1. full först, sedan sen delåterbetalning
  const first = await newPaidOrder('Full först');
  check('perioden är aktiv före återbetalningen', (await premium(first.api)) === true);

  const full = await sendWebhook(refundEvent({
    eventId: 'evt_full_first', order: first.order, paymentIntent: first.paymentIntent,
    charge: first.charge, refunded: first.order.amountOre, full: true,
  }));
  check('full återbetalning accepteras', full.status === 200, JSON.stringify(full.body));
  check('perioden återkallades',
    one("SELECT status FROM subscriptions WHERE reference = ?", `order:${first.order.id}`)?.status === 'revoked');
  check('kunden har inte Premium', (await premium(first.api)) === false);
  const fullOrder = one('SELECT * FROM payment_orders WHERE id = ?', first.order.id);
  check('orderläget är full', fullOrder?.refund_state === 'full', JSON.stringify(fullOrder));
  check('ordern fick en full-återbetalningsförklaring', /Återbetald i sin helhet/.test(fullOrder?.note ?? ''),
    String(fullOrder?.note));

  const latePartial = await sendWebhook(refundEvent({
    eventId: 'evt_late_partial', order: first.order, paymentIntent: first.paymentIntent,
    charge: first.charge, refunded: 1000, full: false,
  }));
  check('sen delåterbetalning accepteras utan fel', latePartial.status === 200, JSON.stringify(latePartial.body));

  const after = one('SELECT * FROM payment_orders WHERE id = ?', first.order.id);
  check('full förblir full', after?.refund_state === 'full', JSON.stringify(after));
  check('det återbetalda beloppet sänktes inte', after?.refunded_ore === first.order.amountOre,
    String(after?.refunded_ore));
  check('förklaringen skrevs inte över', after?.note === fullOrder?.note,
    JSON.stringify({ fore: fullOrder?.note, efter: after?.note }));
  check('ingen ny manuell delåterbetalningspost öppnades', openPartialIncidents(first.order.id).length === 0,
    JSON.stringify(openPartialIncidents(first.order.id)));
  check('perioden är fortfarande återkallad',
    one("SELECT status FROM subscriptions WHERE reference = ?", `order:${first.order.id}`)?.status === 'revoked');
  check('kunden har fortfarande inte Premium', (await premium(first.api)) === false);

  const repeated = await sendWebhook(refundEvent({
    eventId: 'evt_late_partial', order: first.order, paymentIntent: first.paymentIntent,
    charge: first.charge, refunded: 1000, full: false,
  }));
  check('samma delåterbetalning kan levereras om', repeated.status === 200);
  check('ingen dubblettpost skapades', openPartialIncidents(first.order.id).length === 0);

  // ------------------------------- 2. del först, sedan full (omvänd ordning)
  const second = await newPaidOrder('Del först');
  const partial = await sendWebhook(refundEvent({
    eventId: 'evt_partial_first', order: second.order, paymentIntent: second.paymentIntent,
    charge: second.charge, refunded: 1000, full: false,
  }));
  check('delåterbetalning accepteras', partial.status === 200, JSON.stringify(partial.body));
  check('orderläget är partial',
    one('SELECT refund_state FROM payment_orders WHERE id = ?', second.order.id)?.refund_state === 'partial');
  check('en manuell post öppnades', openPartialIncidents(second.order.id).length === 1,
    JSON.stringify(openPartialIncidents(second.order.id)));
  check('perioden är fortfarande aktiv',
    one("SELECT status FROM subscriptions WHERE reference = ?", `order:${second.order.id}`)?.status === 'active');

  const fullAfterPartial = await sendWebhook(refundEvent({
    eventId: 'evt_full_after_partial', order: second.order, paymentIntent: second.paymentIntent,
    charge: second.charge, refunded: second.order.amountOre, full: true,
  }));
  check('sen full återbetalning accepteras', fullAfterPartial.status === 200);
  check('orderläget blev full',
    one('SELECT refund_state FROM payment_orders WHERE id = ?', second.order.id)?.refund_state === 'full');
  check('perioden återkallades',
    one("SELECT status FROM subscriptions WHERE reference = ?", `order:${second.order.id}`)?.status === 'revoked');
  check('den manuella posten stängdes', openPartialIncidents(second.order.id).length === 0,
    JSON.stringify(openPartialIncidents(second.order.id)));
  check('kunden har inte Premium', (await premium(second.api)) === false);
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
