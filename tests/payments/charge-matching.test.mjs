#!/usr/bin/env node
// Regressionstest för H3.2 (Y-05): charge-id används bara när det finns en
// entydig, sparad koppling till en order.
//
// Ett charge-id som sparats tillsammans med betalningen får matcha en senare
// charge-only-händelse. Finns ingen koppling, eller pekar samma charge på flera
// order, ska ingen automatisk åtgärd göras: händelsen blir en manuell
// avstämningspost och Premium rörs inte.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h32_charge'].join('_');
const app = await startServer({ label: 'h32-charge', env: { STRIPE_WEBHOOK_SECRET: SECRET } });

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
  return { api, order, paymentIntent, charge };
};

const subscriptionStatus = (orderId) =>
  one('SELECT status FROM subscriptions WHERE reference = ?', `order:${orderId}`)?.status;
const incidentCount = (eventId) =>
  one('SELECT COUNT(*) AS n FROM stripe_incidents WHERE event_id = ?', eventId)?.n ?? 0;

try {
  // ------------------ 1. sparat charge-id matchar en charge-only-tvist
  const first = await newPaidOrder('Sparad charge');
  const refund = await sendWebhook({
    id: 'evt_charge_refund',
    type: 'charge.refunded',
    data: {
      object: {
        id: first.charge,
        object: 'charge',
        amount: first.order.amountOre,
        amount_refunded: 1000,
        refunded: false,
        currency: 'sek',
        payment_intent: first.paymentIntent,
        metadata: { order_id: first.order.id },
      },
    },
  });
  check('delåterbetalningen registreras', refund.status === 200, JSON.stringify(refund.body));
  check('charge-id och betalning sparades på ordern',
    one('SELECT charge_id, payment_intent FROM payment_orders WHERE id = ?', first.order.id)?.charge_id === first.charge,
    JSON.stringify(one('SELECT charge_id, payment_intent FROM payment_orders WHERE id = ?', first.order.id)));

  const dispute = await sendWebhook({
    id: 'evt_charge_dispute',
    type: 'charge.dispute.created',
    data: {
      object: {
        id: 'dp_charge_only',
        object: 'dispute',
        status: 'needs_response',
        amount: first.order.amountOre,
        currency: 'sek',
        charge: first.charge,
        // Ingen payment_intent alls: bara charge-id:t finns.
        metadata: {},
      },
    },
  });
  check('charge-only-tvisten accepteras', dispute.status === 200, JSON.stringify(dispute.body));
  check('tvisten kopplades till rätt order',
    one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_charge_only'")?.order_id === first.order.id,
    JSON.stringify(one("SELECT order_id, payment_intent FROM payment_disputes WHERE dispute_id = 'dp_charge_only'")));
  check('tvisten pausade rätt period', subscriptionStatus(first.order.id) === 'paused',
    String(subscriptionStatus(first.order.id)));
  check('ingen manuell post skapades', incidentCount('evt_charge_dispute') === 0);

  // --------------------- 2. tvetydig charge matchas inte automatiskt
  const second = await newPaidOrder('Tvetydig charge');
  write("UPDATE payment_orders SET charge_id = 'ch_ambiguous' WHERE id IN (?, ?)", first.order.id, second.order.id);
  const ambiguous = await sendWebhook({
    id: 'evt_charge_ambiguous',
    type: 'charge.dispute.created',
    data: {
      object: {
        id: 'dp_ambiguous',
        object: 'dispute',
        status: 'needs_response',
        amount: first.order.amountOre,
        currency: 'sek',
        charge: 'ch_ambiguous',
        metadata: {},
      },
    },
  });
  check('tvetydig charge accepteras utan gissning', ambiguous.status === 200, JSON.stringify(ambiguous.body));
  // H3.3 (F-8) sparar ingen kopplad rad när bevisen pekar på flera ordrar;
  // avstämningsposten är den enda posten. Raden får i så fall inte heller
  // finnas med ett order-id.
  check('ingen order kopplades',
    (one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_ambiguous'")?.order_id ?? null) === null);
  check('en manuell avstämningspost skapades', incidentCount('evt_charge_ambiguous') === 1);
  check('den första perioden påverkades inte', subscriptionStatus(first.order.id) === 'paused');
  check('den andra perioden påverkades inte', subscriptionStatus(second.order.id) === 'active');

  // -------- 2b. tvetydig charge får inte lösas via en enskild betalning
  write("UPDATE payment_orders SET charge_id = 'ch_ambiguous_two', payment_intent = NULL WHERE id = ?", second.order.id);
  write("UPDATE payment_orders SET charge_id = 'ch_ambiguous_two' WHERE id = ?", first.order.id);
  const ambiguousOneIntent = await sendWebhook({
    id: 'evt_charge_ambiguous_two',
    type: 'charge.dispute.created',
    data: {
      object: {
        id: 'dp_ambiguous_two',
        object: 'dispute',
        status: 'needs_response',
        amount: first.order.amountOre,
        currency: 'sek',
        charge: 'ch_ambiguous_two',
        metadata: {},
      },
    },
  });
  check('tvetydig charge med en känd betalning gissas inte', ambiguousOneIntent.status === 200);
  check('ingen av de tvetydiga ordrarna kopplades',
    (one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_ambiguous_two'")?.order_id ?? null) === null);
  check('en manuell post skapades även då', incidentCount('evt_charge_ambiguous_two') === 1);
  check('den aktiva perioden förblev aktiv', subscriptionStatus(second.order.id) === 'active');

  // ----------------- 3. helt okänt charge-id gissas aldrig
  const unknown = await sendWebhook({
    id: 'evt_charge_unknown',
    type: 'charge.refunded',
    data: {
      object: {
        id: 'ch_completely_unknown',
        object: 'charge',
        amount: 4900,
        amount_refunded: 4900,
        refunded: true,
        currency: 'sek',
        metadata: {},
      },
    },
  });
  check('okänd charge accepteras', unknown.status === 200, JSON.stringify(unknown.body));
  check('en manuell återbetalningspost skapades', incidentCount('evt_charge_unknown') === 1);
  check('ingen period återkallades av gissning',
    all("SELECT status FROM subscriptions WHERE reference IN (?, ?)", `order:${first.order.id}`, `order:${second.order.id}`)
      .every((row) => row.status !== 'revoked'));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
