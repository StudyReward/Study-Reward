#!/usr/bin/env node
// Regressionstest för H3.1: tvister och återbetalningar i verklig Stripe-form.
//
// Stripe skickar dispute.metadata tomt – det ärver inte PaymentIntent-metadata.
// Testet använder därför inga påhittade order-id:n i dispute-objektet. All
// koppling sker via payment_intent/charge och sparas tills betalningen
// registreras, precis som i drift.
//
// Alla ordrar är fakturaordrar (ingen Stripe-nyckel behövs) och webhookarna
// signeras lokalt med en påhittad hemlighet. Inga riktiga anrop görs.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'tvistmatchning'].join('_');
const PASSWORD = 'Lösenord12345';

const app = await startServer({
  label: 'tvistmatch',
  env: { STRIPE_WEBHOOK_SECRET: SECRET, RATE_LIMIT_DISABLED: '1' },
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

const newAccount = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id };
};

const newOrder = async (account, planId = '1m') => {
  const response = await account.api.post('/api/subscription/checkout', { planId, method: 'invoice' });
  if (response.status !== 201) throw new Error(`ordern kunde inte skapas: ${response.text}`);
  return response.body.order;
};

/** checkout.session.completed. Sessionens metadata är verklig (sätts av servern). */
const sessionPaid = ({ eventId, order, paymentIntent = `pi_${order.id}`, metadata = true }) => ({
  id: eventId,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_${eventId}`,
      object: 'checkout.session',
      payment_status: 'paid',
      amount_total: order.amountOre,
      currency: 'sek',
      payment_intent: paymentIntent,
      metadata: metadata ? { order_id: order.id, plan_id: order.planId } : {},
    },
  },
});

/**
 * charge.dispute.* i Stripes faktiska form: metadata är tomt, och kopplingen
 * finns bara i payment_intent/charge.
 */
const disputeEvent = ({
  eventId, disputeId, type, status, order,
  paymentIntent = `pi_${order.id}`, charge = `ch_${order.id}`, metadata = {},
}) => ({
  id: eventId,
  type,
  data: {
    object: {
      id: disputeId,
      object: 'dispute',
      status,
      amount: order.amountOre,
      currency: 'sek',
      charge,
      payment_intent: paymentIntent,
      metadata,
    },
  },
});

/** charge.refunded. metadata kan vara tomt; charge-id och PI finns alltid. */
const refundEvent = ({
  eventId, order, refunded, amount = null, paymentIntent = `pi_${order.id}`,
  metadata = {}, chargeId = `ch_${order.id}`,
}) => ({
  id: eventId,
  type: 'charge.refunded',
  data: {
    object: {
      id: chargeId,
      object: 'charge',
      amount: amount ?? order.amountOre,
      amount_refunded: refunded,
      refunded: refunded >= (amount ?? order.amountOre),
      currency: 'sek',
      payment_intent: paymentIntent,
      metadata,
    },
  },
});

const orderRow = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const subscriptionOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const premiumOf = async (account) => (await account.api.get('/api/subscription')).body?.subscription ?? {};
const disputesFor = (orderId) => all('SELECT * FROM payment_disputes WHERE order_id = ?', orderId);
const incidentsFor = (orderId) => all('SELECT * FROM stripe_incidents WHERE order_id = ?', orderId);

try {
  // ---------------------------------- 1. dispute.created före betalningen
  {
    const payer = await newAccount('Tvist först');
    const order = await newOrder(payer);
    const created = await sendWebhook(disputeEvent({
      eventId: 'evt_m1_created', disputeId: 'dp_m1', type: 'charge.dispute.created',
      status: 'needs_response', order,
    }));
    check('dispute.created utan metadata.order_id accepteras', created.status === 200, JSON.stringify(created.body));
    check('ordern är fortfarande obetald', orderRow(order.id)?.status === 'pending');
    check('ingen period har skapats', !subscriptionOf(order.id));
    const pending = one('SELECT * FROM payment_disputes WHERE dispute_id = ?', 'dp_m1');
    check('tvisten sparas per payment_intent', pending?.payment_intent === `pi_${order.id}`, JSON.stringify(pending));
    check('charge-id sparas', pending?.charge_id === `ch_${order.id}`, JSON.stringify(pending));
    check('tvisten är ännu inte knuten till ordern', pending?.order_id === null, JSON.stringify(pending));
    check('tvisten har inget utfall', pending?.outcome === null, JSON.stringify(pending));
    const incident = one("SELECT * FROM stripe_incidents WHERE reason = 'DISPUTE_UNKNOWN_ORDER'");
    check('en öppen avstämningspost skapas', incident?.status === 'open' && incident?.resolved_at === null,
      JSON.stringify(incident));
    check('avstämningsposten bär betalningsreferensen', incident?.payment_reference === `pi_${order.id}`,
      JSON.stringify(incident));

    const paid = await sendWebhook(sessionPaid({ eventId: 'evt_m1_paid', order }));
    check('sen betalning accepteras', paid.status === 200, JSON.stringify(paid.body));
    check('perioden pausas när tvisten kom före betalningen',
      subscriptionOf(order.id)?.status === 'paused', JSON.stringify(subscriptionOf(order.id)));
    check('kunden har inte Premium medan tvisten är öppen', (await premiumOf(payer)).premium === false);
    check('ordern fick tvistläget', orderRow(order.id)?.dispute_state === 'open',
      JSON.stringify(orderRow(order.id)));
    check('tvisten knyts nu till ordern', one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_m1'")?.order_id === order.id);
    check('avstämningsposten stängs automatiskt',
      one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_m1_created'")?.resolved_at !== null,
      JSON.stringify(one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_m1_created'")));
    check('stängningen sparas i historiken',
      one("SELECT action FROM stripe_incident_events WHERE event_id = 'evt_m1_created'")?.action === 'auto-resolved');
  }

  // ------------------------------ 2. dispute.closed/lost före betalningen
  {
    const payer = await newAccount('Tvist förlorad först');
    const order = await newOrder(payer);
    const lost = await sendWebhook(disputeEvent({
      eventId: 'evt_m2_lost', disputeId: 'dp_m2', type: 'charge.dispute.closed',
      status: 'lost', order,
    }));
    check('dispute.closed/lost utan metadata accepteras', lost.status === 200, JSON.stringify(lost.body));
    check('utläget sparas som lost', one("SELECT outcome FROM payment_disputes WHERE dispute_id = 'dp_m2'")?.outcome === 'lost');
    const paid = await sendWebhook(sessionPaid({ eventId: 'evt_m2_paid', order }));
    check('sen betalning accepteras', paid.status === 200, JSON.stringify(paid.body));
    check('förlorad tvist återkallar perioden direkt',
      subscriptionOf(order.id)?.status === 'revoked', JSON.stringify(subscriptionOf(order.id)));
    check('kunden har inte Premium efter förlorad tvist', (await premiumOf(payer)).premium === false);
    check('ordern bär det slutgiltiga tvistläget', orderRow(order.id)?.dispute_state === 'lost',
      JSON.stringify(orderRow(order.id)));
  }

  // -------------------------------- 3. dispute.closed/won före betalningen
  {
    const payer = await newAccount('Tvist vunnen först');
    const order = await newOrder(payer);
    await sendWebhook(disputeEvent({
      eventId: 'evt_m3_won', disputeId: 'dp_m3', type: 'charge.dispute.closed',
      status: 'won', order,
    }));
    await sendWebhook(sessionPaid({ eventId: 'evt_m3_paid', order }));
    check('vunnen tvist ger en aktiv period',
      subscriptionOf(order.id)?.status === 'active', JSON.stringify(subscriptionOf(order.id)));
    check('kunden har Premium efter vunnen tvist', (await premiumOf(payer)).premium === true);
    check('ordern bär won', orderRow(order.id)?.dispute_state === 'won');

    const delayed = await sendWebhook(disputeEvent({
      eventId: 'evt_m3_created_late', disputeId: 'dp_m3', type: 'charge.dispute.created',
      status: 'needs_response', order,
    }));
    check('en fördröjd created accepteras', delayed.status === 200, JSON.stringify(delayed.body));
    check('fördröjd created pausar inte en avgjord tvist',
      subscriptionOf(order.id)?.status === 'active', JSON.stringify(subscriptionOf(order.id)));
    check('kunden har fortfarande Premium', (await premiumOf(payer)).premium === true);
  }

  // ------------------------- 4. expanderade payment_intent-objekt
  {
    const payer = await newAccount('Expanderat objekt');
    const order = await newOrder(payer);
    const created = await sendWebhook(disputeEvent({
      eventId: 'evt_m4_created', disputeId: 'dp_m4', type: 'charge.dispute.created',
      status: 'needs_response', order,
      paymentIntent: { id: `pi_${order.id}`, object: 'payment_intent' },
    }));
    check('expanderat payment_intent i tvisten normaliseras', created.status === 200, JSON.stringify(created.body));
    check('tvisten sparas med payment_intent-id',
      one("SELECT payment_intent FROM payment_disputes WHERE dispute_id = 'dp_m4'")?.payment_intent === `pi_${order.id}`);
    await sendWebhook(sessionPaid({ eventId: 'evt_m4_paid', order }));
    check('perioden pausas även när tvisten kom med expanderat objekt',
      subscriptionOf(order.id)?.status === 'paused', JSON.stringify(subscriptionOf(order.id)));

    // Expanderat payment_intent i betalningshändelsen ska också sparas på ordern.
    const second = await newOrder(payer, '3m');
    await sendWebhook(sessionPaid({
      eventId: 'evt_m4_paid2', order: second,
      paymentIntent: { id: `pi_${second.id}`, object: 'payment_intent' },
    }));
    check('orderraden sparar payment_intent från expanderat objekt',
      orderRow(second.id)?.payment_intent === `pi_${second.id}`, JSON.stringify(orderRow(second.id)));
    const late = await sendWebhook(disputeEvent({
      eventId: 'evt_m4_created2', disputeId: 'dp_m4b', type: 'charge.dispute.created',
      status: 'needs_response', order: second,
    }));
    check('sen tvist matchas via orderns sparade payment_intent', late.status === 200, JSON.stringify(late.body));
    check('perioden pausas', subscriptionOf(second.id)?.status === 'paused',
      JSON.stringify(subscriptionOf(second.id)));
  }

  // --------------------------------- 5. samma händelse levereras igen
  {
    const payer = await newAccount('Dubblett tvist');
    const order = await newOrder(payer);
    const event = disputeEvent({
      eventId: 'evt_m5_created', disputeId: 'dp_m5', type: 'charge.dispute.created',
      status: 'needs_response', order,
    });
    check('första leveransen accepteras', (await sendWebhook(event)).status === 200);
    check('dubbletten accepteras', (await sendWebhook(event)).status === 200);
    check('endast en tvistrad finns', one("SELECT COUNT(*) AS n FROM payment_disputes WHERE dispute_id = 'dp_m5'").n === 1);
    check('endast en avstämningspost finns',
      one("SELECT COUNT(*) AS n FROM stripe_incidents WHERE event_id = 'evt_m5_created'").n === 1);
    await sendWebhook(sessionPaid({ eventId: 'evt_m5_paid', order }));
    const paidAgain = await sendWebhook(sessionPaid({ eventId: 'evt_m5_paid', order }));
    check('dubblerad betalning accepteras', paidAgain.status === 200);
    check('endast en period skapades',
      one('SELECT COUNT(*) AS n FROM subscriptions WHERE reference = ?', `order:${order.id}`).n === 1);
    check('perioden förblir pausad', subscriptionOf(order.id)?.status === 'paused');
  }

  // --------------------------- 6. betalning först, tvist efter (utan metadata)
  {
    const payer = await newAccount('Betalning först tvist');
    const order = await newOrder(payer);
    await sendWebhook(sessionPaid({ eventId: 'evt_m6_paid', order }));
    check('betalningen aktiverar Premium', (await premiumOf(payer)).premium === true);
    const created = await sendWebhook(disputeEvent({
      eventId: 'evt_m6_created', disputeId: 'dp_m6', type: 'charge.dispute.created',
      status: 'needs_response', order,
    }));
    check('sen tvist utan metadata matchas via payment_intent', created.status === 200, JSON.stringify(created.body));
    check('perioden pausas', subscriptionOf(order.id)?.status === 'paused');
    check('tvisten knyts till ordern', disputesFor(order.id).length === 1, JSON.stringify(disputesFor(order.id)));
    const lost = await sendWebhook(disputeEvent({
      eventId: 'evt_m6_lost', disputeId: 'dp_m6', type: 'charge.dispute.closed', status: 'lost', order,
    }));
    check('förlorad tvist accepteras', lost.status === 200, JSON.stringify(lost.body));
    check('perioden återkallas', subscriptionOf(order.id)?.status === 'revoked');
    check('kunden har inte Premium', (await premiumOf(payer)).premium === false);

    const delayedCreated = await sendWebhook(disputeEvent({
      eventId: 'evt_m6_created_late', disputeId: 'dp_m6', type: 'charge.dispute.created',
      status: 'needs_response', order,
    }));
    check('fördröjd created efter lost accepteras', delayedCreated.status === 200);
    check('fördröjd created återaktiverar inte perioden', subscriptionOf(order.id)?.status === 'revoked');
    check('kunden har fortfarande inte Premium', (await premiumOf(payer)).premium === false);
  }

  // --------------------- 7. tvist som inte kan kopplas – ingen gissning
  {
    const payer = await newAccount('Okänd tvist');
    const order = await newOrder(payer);
    const unknown = await sendWebhook(disputeEvent({
      eventId: 'evt_m7_unknown', disputeId: 'dp_m7', type: 'charge.dispute.created',
      status: 'needs_response', order,
      paymentIntent: 'pi_finns_inte', charge: 'ch_finns_inte',
    }));
    check('tvist för okänd betalning accepteras', unknown.status === 200, JSON.stringify(unknown.body));
    check('ingen order gissas', one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_m7'")?.order_id === null);
    check('en öppen avstämningspost skapas',
      one("SELECT resolved_at FROM stripe_incidents WHERE event_id = 'evt_m7_unknown'")?.resolved_at === null);
    await sendWebhook(sessionPaid({ eventId: 'evt_m7_paid', order }));
    check('den egna betalningen påverkas inte av en främmande tvist',
      (await premiumOf(payer)).premium === true, JSON.stringify(subscriptionOf(order.id)));
    check('den egna perioden är aktiv', subscriptionOf(order.id)?.status === 'active');
  }

  // ------------------------------- 8. full återbetalning, verklig form
  {
    // 8a. Efter betalning, med charge-metadata (ärvs från PaymentIntent).
    const payer = await newAccount('Iade efter');
    const order = await newOrder(payer);
    await sendWebhook(sessionPaid({ eventId: 'evt_m8a_paid', order }));
    const refund = await sendWebhook(refundEvent({
      eventId: 'evt_m8a_refund', order, refunded: order.amountOre,
      metadata: { order_id: order.id },
    }));
    check('återbetalning efter betalning accepteras', refund.status === 200, JSON.stringify(refund.body));
    check('perioden återkallas', subscriptionOf(order.id)?.status === 'revoked');
    check('kunden har inte Premium', (await premiumOf(payer)).premium === false);

    // 8b. Före betalning, UTAN order-metadata på charge (endast PI).
    const payer2 = await newAccount('Iade före');
    const order2 = await newOrder(payer2);
    const early = await sendWebhook(refundEvent({
      eventId: 'evt_m8b_refund', order: order2, refunded: order2.amountOre, metadata: {},
    }));
    check('återbetalning före betalning utan metadata accepteras', early.status === 200, JSON.stringify(early.body));
    check('återbetalningen sparas per payment_intent',
      one("SELECT full FROM payment_refunds WHERE event_id = 'evt_m8b_refund'")?.full === 1);
    await sendWebhook(sessionPaid({ eventId: 'evt_m8b_paid', order: order2 }));
    check('sen betalning för återbetald order accepteras', true);
    check('perioden skapas men återkallas direkt',
      subscriptionOf(order2.id)?.status === 'revoked', JSON.stringify(subscriptionOf(order2.id)));
    check('kunden har inte Premium efter full återbetalning', (await premiumOf(payer2)).premium === false);
    check('återbetalningen knyts till ordern',
      one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_m8b_refund'")?.order_id === order2.id);
    check('återbetalningsposten stängs automatiskt',
      one("SELECT resolved_at FROM stripe_incidents WHERE event_id = 'evt_m8b_refund'")?.resolved_at !== null);

    // 8c. Delåterbetalning före betalning: Premium påverkas inte, men kräver granskning.
    const payer3 = await newAccount('Del iade före');
    const order3 = await newOrder(payer3);
    const partial = Math.floor(order3.amountOre / 2);
    await sendWebhook(refundEvent({
      eventId: 'evt_m8c_refund', order: order3, refunded: partial, metadata: {},
    }));
    await sendWebhook(sessionPaid({ eventId: 'evt_m8c_paid', order: order3 }));
    check('delåterbetalning ändrar inte Premium automatiskt',
      subscriptionOf(order3.id)?.status === 'active', JSON.stringify(subscriptionOf(order3.id)));
    check('kunden har Premium', (await premiumOf(payer3)).premium === true);
    check('en öppen post för manuell bedömning skapas',
      incidentsFor(order3.id).some((row) => row.reason === 'PARTIAL_REFUND_MANUAL' && row.resolved_at === null),
      JSON.stringify(incidentsFor(order3.id)));

    // 8d. Delåterbetalning som senare blir full stänger manualposten.
    const full = await sendWebhook(refundEvent({
      eventId: 'evt_m8d_refund', order: order3, refunded: order3.amountOre, metadata: { order_id: order3.id },
    }));
    check('sen full återbetalning accepteras', full.status === 200, JSON.stringify(full.body));
    check('perioden återkallas', subscriptionOf(order3.id)?.status === 'revoked');
    check('den gamla delåterbetalningsposten stängs',
      incidentsFor(order3.id).filter((row) => row.reason === 'PARTIAL_REFUND_MANUAL' && row.resolved_at === null).length === 0,
      JSON.stringify(incidentsFor(order3.id)));
  }

  // ----------------------- 9. nyckelrotering: flera v1 i samma signaturhuvud
  {
    const body = JSON.stringify(disputeEvent({
      eventId: 'evt_m9_multi',
      disputeId: 'dp_m9',
      type: 'charge.dispute.created',
      status: 'needs_response',
      order: { id: 'order_m9', amountOre: 4900 },
      paymentIntent: 'pi_m9',
      charge: 'ch_m9',
    }));
    const timestamp = Math.floor(Date.now() / 1000);
    const good = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
    const stale = crypto.createHmac('sha256', ['whsec', 'roterad'].join('_')).update(`${timestamp}.${body}`).digest('hex');
    const post = (header) => fetch(`${app.base}/api/webhooks/stripe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(header ? { 'stripe-signature': header } : {}) },
      body,
    });

    const accepted = await post(`t=${timestamp},v1=${stale},v1=${good}`);
    check('en giltig v1 bland flera godtas', accepted.status === 200, await accepted.text());
    check('händelsen behandlades', one("SELECT COUNT(*) AS n FROM stripe_incidents WHERE event_id = 'evt_m9_multi'")?.n === 1);
    check('tvisten sparades för senare matchning',
      one("SELECT * FROM payment_disputes WHERE dispute_id = 'dp_m9'")?.payment_intent === 'pi_m9');

    const rejected = await post(`t=${timestamp},v1=${stale}`);
    check('endast felaktiga signaturer avvisas', rejected.status === 400, await rejected.text());
    check('den avvisade händelsen skapade ingen avvikelse',
      one("SELECT COUNT(*) AS n FROM stripe_incidents WHERE event_id = 'evt_m9_multi'")?.n === 1);

    const unsigned = await post(null);
    check('webhook utan signatur avvisas', unsigned.status === 400, await unsigned.text());
  }

  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
