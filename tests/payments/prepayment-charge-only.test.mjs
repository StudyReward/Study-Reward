#!/usr/bin/env node
// Regressionstest för H3.3 (F-1/F-2): en charge-only återbetalning eller tvist
// som kommer före betalningen får aldrig lämna ett aktivt Premium.
//
// Händelsen saknar payment_intent och order-metadata. Servern hämtar då
// betalnings-id:t auktoritativt från Stripe (lokal attrapp i testet), sparar
// återbetalningen/tvisten per betalning och tillämpar läget när
// checkout.session.completed kommer. Utan koppling skapas en öppen
// avstämningspost och ingen Premium aktiveras.
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h33_prepayment'].join('_');
const PASSWORD = 'Lösenord12345';

// Lokal Stripe-attrapp: bara GET /v1/charges/:id behövs.
const charges = new Map();
let lookups = 0;
const stripeServer = http.createServer((req, res) => {
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  const match = /^\/v1\/charges\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && match) {
    lookups += 1;
    const id = decodeURIComponent(match[1]);
    const charge = charges.get(id);
    res.writeHead(charge ? 200 : 404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(charge
      ? { id, object: 'charge', payment_intent: charge.paymentIntent, amount: charge.amount, currency: 'sek' }
      : { error: { message: 'No such charge' } }));
    return;
  }
  // H3.4: innan en order aktiveras frågar servern vilka charges som hör till
  // betalningen när det finns återbetalningar/tvister utan koppling. Attrappen
  // svarar att betalningen hör till sin egen charge, aldrig till en okänd.
  const intentMatch = /^\/v1\/payment_intents\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && intentMatch) {
    const paymentIntent = decodeURIComponent(intentMatch[1]);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      id: paymentIntent,
      object: 'payment_intent',
      latest_charge: `ch_${paymentIntent.replace(/^pi_/, '')}`,
    }));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: { message: 'okänd attrappväg' } }));
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'h33-prepayment',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_SECRET_KEY: ['sk_test', 'lokal'].join('_'),
    STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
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

const newOrder = async (label) => {
  const api = app.client();
  const registered = await app.register({ client: api, name: label, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(registered.result.text);
  const created = await api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  return { api, order: created.body.order, userId: registered.result.body.user.id };
};
const pay = (order, paymentIntent, suffix) => sendWebhook({
  id: `evt_pay_${suffix}`,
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
const subStatus = (orderId) => one('SELECT status FROM subscriptions WHERE reference = ?', `order:${orderId}`)?.status ?? null;
const orderRow = (orderId) => one('SELECT status, refund_state, dispute_state FROM payment_orders WHERE id = ?', orderId);
const incident = (eventId) => one('SELECT reason, resolved_at, status FROM stripe_incidents WHERE event_id = ?', eventId);
const pendingRefund = (eventId) => one('SELECT payment_intent, charge_id, full FROM payment_refunds WHERE event_id = ?', eventId);

try {
  // ------------------------------------------------ A. full refund före betalning
  const refundCase = await newOrder('Refund före betalning');
  charges.set('ch_pre_full', { paymentIntent: 'pi_pre_full', amount: refundCase.order.amountOre });
  const refund = await sendWebhook({
    id: 'evt_pre_full_refund',
    type: 'charge.refunded',
    data: {
      object: {
        id: 'ch_pre_full',
        object: 'charge',
        amount: refundCase.order.amountOre,
        amount_refunded: refundCase.order.amountOre,
        refunded: true,
        currency: 'sek',
        metadata: {},
      },
    },
  });
  check('A: charge-only refund accepteras', refund.status === 200, JSON.stringify(refund.body));
  check('A: Stripe frågades om charge-id:t', lookups >= 1, String(lookups));
  check('A: återbetalningen sparades med betalnings-id',
    pendingRefund('evt_pre_full_refund')?.payment_intent === 'pi_pre_full',
    JSON.stringify(pendingRefund('evt_pre_full_refund')));
  check('A: avstämningsposten är öppen', incident('evt_pre_full_refund')?.resolved_at === null,
    JSON.stringify(incident('evt_pre_full_refund')));

  const paidAfterRefund = await pay(refundCase.order, 'pi_pre_full', 'pre_full');
  check('A: betalningen registreras', paidAfterRefund.status === 200, JSON.stringify(paidAfterRefund.body));
  check('A: Premium aktiveras inte efter full återbetalning',
    subStatus(refundCase.order.id) !== 'active', String(subStatus(refundCase.order.id)));
  check('A: perioden skapades och återkallades', subStatus(refundCase.order.id) === 'revoked',
    String(subStatus(refundCase.order.id)));
  check('A: ordern visar full återbetalning', orderRow(refundCase.order.id)?.refund_state === 'full',
    JSON.stringify(orderRow(refundCase.order.id)));
  check('A: avstämningsposten stängs först när betalningen hanterats',
    incident('evt_pre_full_refund')?.resolved_at !== null, JSON.stringify(incident('evt_pre_full_refund')));

  // Dubbletter: samma refund- och betalningshändelse får inte ändra något.
  const refundAgain = await sendWebhook({
    id: 'evt_pre_full_refund',
    type: 'charge.refunded',
    data: { object: { id: 'ch_pre_full', object: 'charge', amount: refundCase.order.amountOre, amount_refunded: refundCase.order.amountOre, refunded: true, currency: 'sek', metadata: {} } },
  });
  const payAgain = await pay(refundCase.order, 'pi_pre_full', 'pre_full');
  check('A: dubblerad refund accepteras idempotent', refundAgain.status === 200);
  check('A: dubblerad betalning ger ingen ny period',
    one('SELECT COUNT(*) AS n FROM subscriptions WHERE reference = ?', `order:${refundCase.order.id}`)?.n === 1);
  check('A: dubbletten ändrar inte status', subStatus(refundCase.order.id) === 'revoked'
    && orderRow(refundCase.order.id)?.refund_state === 'full');

  // En sen delåterbetalning får inte nedgradera läget.
  const latePartial = await sendWebhook({
    id: 'evt_pre_full_late_partial',
    type: 'charge.refunded',
    data: { object: { id: 'ch_pre_full', object: 'charge', amount: refundCase.order.amountOre, amount_refunded: 1000, refunded: false, currency: 'sek', payment_intent: 'pi_pre_full', metadata: {} } },
  });
  check('A: sen delåterbetalning accepteras', latePartial.status === 200, JSON.stringify(latePartial.body));
  check('A: full förblir full', orderRow(refundCase.order.id)?.refund_state === 'full',
    JSON.stringify(orderRow(refundCase.order.id)));

  // ------------------------------------------------ B. öppen tvist före betalning
  const disputeCase = await newOrder('Tvist före betalning');
  charges.set('ch_pre_dispute', { paymentIntent: 'pi_pre_dispute', amount: disputeCase.order.amountOre });
  const dispute = await sendWebhook({
    id: 'evt_pre_dispute_created',
    type: 'charge.dispute.created',
    data: {
      object: {
        id: 'dp_pre_open',
        object: 'dispute',
        status: 'needs_response',
        amount: disputeCase.order.amountOre,
        currency: 'sek',
        charge: 'ch_pre_dispute',
        metadata: {},
      },
    },
  });
  check('B: charge-only tvist accepteras', dispute.status === 200, JSON.stringify(dispute.body));
  check('B: tvisten sparades med betalnings-id',
    one("SELECT payment_intent FROM payment_disputes WHERE dispute_id = 'dp_pre_open'")?.payment_intent === 'pi_pre_dispute',
    JSON.stringify(one("SELECT payment_intent FROM payment_disputes WHERE dispute_id = 'dp_pre_open'")));
  check('B: avstämningsposten är öppen', incident('evt_pre_dispute_created')?.resolved_at === null);

  const paidAfterDispute = await pay(disputeCase.order, 'pi_pre_dispute', 'pre_dispute');
  check('B: betalningen registreras', paidAfterDispute.status === 200, JSON.stringify(paidAfterDispute.body));
  check('B: Premium är inte aktiv medan tvisten är öppen',
    subStatus(disputeCase.order.id) === 'paused', String(subStatus(disputeCase.order.id)));
  check('B: ordern visar open', orderRow(disputeCase.order.id)?.dispute_state === 'open',
    JSON.stringify(orderRow(disputeCase.order.id)));
  check('B: avstämningsposten stängs när tvisten kopplats',
    incident('evt_pre_dispute_created')?.resolved_at !== null);

  // Vunnen tvist återställer perioden – men först efter att den stängts.
  const won = await sendWebhook({
    id: 'evt_pre_dispute_won',
    type: 'charge.dispute.closed',
    data: { object: { id: 'dp_pre_open', object: 'dispute', status: 'won', amount: disputeCase.order.amountOre, currency: 'sek', charge: 'ch_pre_dispute', metadata: {} } },
  });
  check('B: vunnen tvist hanteras', won.status === 200, JSON.stringify(won.body));
  check('B: vunnen tvist återställer Premium', subStatus(disputeCase.order.id) === 'active',
    String(subStatus(disputeCase.order.id)));

  // ------------------------------------------------ C. förlorad tvist före betalning
  const lostCase = await newOrder('Förlorad tvist före betalning');
  charges.set('ch_pre_lost', { paymentIntent: 'pi_pre_lost', amount: lostCase.order.amountOre });
  await sendWebhook({
    id: 'evt_pre_lost_created',
    type: 'charge.dispute.created',
    data: { object: { id: 'dp_pre_lost', object: 'dispute', status: 'needs_response', amount: lostCase.order.amountOre, currency: 'sek', charge: 'ch_pre_lost', metadata: {} } },
  });
  const lost = await sendWebhook({
    id: 'evt_pre_lost_closed',
    type: 'charge.dispute.closed',
    data: { object: { id: 'dp_pre_lost', object: 'dispute', status: 'lost', amount: lostCase.order.amountOre, currency: 'sek', charge: 'ch_pre_lost', metadata: {} } },
  });
  check('C: förlorad tvist hanteras', lost.status === 200, JSON.stringify(lost.body));
  const paidAfterLost = await pay(lostCase.order, 'pi_pre_lost', 'pre_lost');
  check('C: betalningen registreras', paidAfterLost.status === 200, JSON.stringify(paidAfterLost.body));
  check('C: Premium förblir återkallat efter förlorad tvist',
    subStatus(lostCase.order.id) === 'revoked', String(subStatus(lostCase.order.id)));
  check('C: ordern visar lost', orderRow(lostCase.order.id)?.dispute_state === 'lost',
    JSON.stringify(orderRow(lostCase.order.id)));

  // ------------------------------------------------ D. betalning först, sedan refund
  const normal = await newOrder('Betalning först');
  charges.set('ch_normal', { paymentIntent: 'pi_normal', amount: normal.order.amountOre });
  await pay(normal.order, 'pi_normal', 'normal');
  check('D: perioden är aktiv efter betalning', subStatus(normal.order.id) === 'active');
  await sendWebhook({
    id: 'evt_normal_refund',
    type: 'charge.refunded',
    data: { object: { id: 'ch_normal', object: 'charge', amount: normal.order.amountOre, amount_refunded: normal.order.amountOre, refunded: true, currency: 'sek', payment_intent: 'pi_normal', metadata: {} } },
  });
  check('D: full återbetalning återkallar Premium', subStatus(normal.order.id) === 'revoked',
    String(subStatus(normal.order.id)));

  // ------------------------------------------------ E. okänt charge-id gissas aldrig
  const unknown = await newOrder('Okänd charge');
  const unknownRefund = await sendWebhook({
    id: 'evt_unknown_charge_refund',
    type: 'charge.refunded',
    data: { object: { id: 'ch_helt_okand', object: 'charge', amount: unknown.order.amountOre, amount_refunded: unknown.order.amountOre, refunded: true, currency: 'sek', metadata: {} } },
  });
  check('E: okänt charge-id accepteras utan gissning', unknownRefund.status === 200);
  check('E: ingen återbetalning kopplades till betalning',
    pendingRefund('evt_unknown_charge_refund')?.payment_intent === null,
    JSON.stringify(pendingRefund('evt_unknown_charge_refund')));
  check('E: avstämningsposten är öppen', incident('evt_unknown_charge_refund')?.resolved_at === null);
  await pay(unknown.order, 'pi_unknown_charge', 'unknown_charge');
  check('E: okänd charge påverkar inte en annan betalning',
    subStatus(unknown.order.id) === 'active', String(subStatus(unknown.order.id)));

  // ------------------------------------------------ F. dubbelt charge-id gissas inte
  const ambA = await newOrder('Ambiguös A');
  const ambB = await newOrder('Ambiguös B');
  write("UPDATE payment_orders SET charge_id = 'ch_delad', payment_intent = 'pi_amb_a' WHERE id = ?", ambA.order.id);
  write("UPDATE payment_orders SET charge_id = 'ch_delad', payment_intent = 'pi_amb_b' WHERE id = ?", ambB.order.id);
  await sendWebhook({
    id: 'evt_ambiguous_refund',
    type: 'charge.refunded',
    data: { object: { id: 'ch_delad', object: 'charge', amount: ambA.order.amountOre, amount_refunded: ambA.order.amountOre, refunded: true, currency: 'sek', metadata: {} } },
  });
  check('F: dubbelt charge-id ger en avstämningspost',
    incident('evt_ambiguous_refund')?.reason === 'AMBIGUOUS_CHARGE',
    JSON.stringify(incident('evt_ambiguous_refund')));
  check('F: ingen av ordrarna ändrades',
    orderRow(ambA.order.id)?.refund_state === 'none' && orderRow(ambB.order.id)?.refund_state === 'none',
    JSON.stringify([orderRow(ambA.order.id), orderRow(ambB.order.id)]));

  // ------------------------------- G. raderat konto: ingen Premium aktiveras
  const deleted = await newOrder('Raderat konto');
  charges.set('ch_deleted', { paymentIntent: 'pi_deleted', amount: deleted.order.amountOre });
  await sendWebhook({
    id: 'evt_deleted_refund',
    type: 'charge.refunded',
    data: { object: { id: 'ch_deleted', object: 'charge', amount: deleted.order.amountOre, amount_refunded: deleted.order.amountOre, refunded: true, currency: 'sek', metadata: {} } },
  });
  const removal = await deleted.api.del('/api/auth/account', { password: PASSWORD });
  check('G: kontot kunde raderas', removal.status === 200, JSON.stringify(removal.body));
  const paidDeleted = await pay(deleted.order, 'pi_deleted', 'deleted');
  check('G: betalningen efter radering accepteras', paidDeleted.status === 200, JSON.stringify(paidDeleted.body));
  check('G: ingen prenumeration skapades för det raderade kontot',
    all('SELECT id FROM subscriptions WHERE reference = ?', `order:${deleted.order.id}`).length === 0);
  check('G: ordern är betald men anonym',
    orderRow(deleted.order.id)?.status === 'paid'
    && one('SELECT user_id FROM payment_orders WHERE id = ?', deleted.order.id)?.user_id === null,
    JSON.stringify(one('SELECT status, user_id FROM payment_orders WHERE id = ?', deleted.order.id)));
  check('G: återbetalningsposten stängs inte automatiskt',
    incident('evt_deleted_refund')?.resolved_at === null);
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
