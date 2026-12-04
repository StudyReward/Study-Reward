#!/usr/bin/env node
// Regressionstest för H3: Stripe-händelser i valfri ordning.
//
// Stripe garanterar ingen ordning mellan olika händelsetyper. En återbetalning
// eller tvist kan därför levereras innan betalningen har registrerats. Testet
// prövar att ordern bär sitt betalningsläge, att en sen betalning tillämpar det
// och att slutresultatet blir detsamma oavsett ordning – utan dubbel aktivering
// och utan att en löst avstämningspost lämnas öppen.
//
// Alla ordrar skapas som fakturaordrar (ingen Stripe-nyckel behövs) och alla
// webhooks signeras lokalt med en påhittad hemlighet. Inga riktiga anrop görs.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'ordning'].join('_');
const PASSWORD = 'Lösenord12345';

const app = await startServer({
  label: 'ordning',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    // Testet skapar fler än tio konton från samma adress. Själva
    // registreringsspärren prövas i ett eget säkerhetstest.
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

const newAccount = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id, email: registered.payload.email };
};

const newOrder = async (account, planId = '1m') => {
  const response = await account.api.post('/api/subscription/checkout', { planId, method: 'invoice' });
  if (response.status !== 201) throw new Error(`ordern kunde inte skapas: ${response.text}`);
  return response.body.order;
};

/** checkout.session.completed med orderns metadata. */
const sessionPaid = ({ id, order, amount = null, currency = 'sek' }) => ({
  id,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_${id}`,
      object: 'checkout.session',
      payment_status: 'paid',
      amount_total: amount ?? order.amountOre,
      currency,
      payment_intent: `pi_${order.id}`,
      metadata: { order_id: order.id, plan_id: order.planId },
    },
  },
});

/** charge.refunded. `refunded` är det totalt återbetalda beloppet. */
const refundPaid = ({ id, order, refunded, amount = null, currency = 'sek' }) => ({
  id,
  type: 'charge.refunded',
  data: {
    object: {
      id: `ch_${id}`,
      object: 'charge',
      amount: amount ?? order.amountOre,
      amount_refunded: refunded,
      refunded: refunded >= (amount ?? order.amountOre),
      currency,
      payment_intent: `pi_${order.id}`,
      metadata: { order_id: order.id },
    },
  },
});

// Stripe skickar dispute.metadata tomt. Det ärver inte PaymentIntent-metadata,
// så ett order-id kan inte förutsättas här. Kopplingen sker i stället via
// payment_intent/charge och sparas tills betalningen registreras.
const dispute = ({ id, order, type, status }) => ({
  id,
  type,
  data: {
    object: {
      id: `dp_${order.id}`,
      object: 'dispute',
      status,
      amount: order.amountOre,
      currency: 'sek',
      charge: `ch_${order.id}`,
      payment_intent: `pi_${order.id}`,
      metadata: {},
    },
  },
});

const orderRow = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const subscriptionOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const incidentsFor = (orderId) => all('SELECT * FROM stripe_incidents WHERE order_id = ?', orderId);
const premiumOf = async (account) => (await account.api.get('/api/subscription')).body?.subscription ?? {};

try {
  // ------------------------------------------ 1. Återbetalning före betalningen
  {
    const payer = await newAccount('Återbetalning först');
    const order = await newOrder(payer);
    const refund = await sendWebhook(refundPaid({
      id: 'evt_o1_refund', order, refunded: order.amountOre,
    }));
    check('full återbetalning före betalningen accepteras', refund.status === 200, JSON.stringify(refund.body));
    const pending = orderRow(order.id);
    check('ordern är fortfarande obetald', pending?.status === 'pending', JSON.stringify(pending));
    // H3.5: en återbetalning som inte kan bevisas höra till ordern binds inte
    // till den. Den sparas per betalning och tillämpas när betalningen
    // registreras – ordern rörs inte i förväg.
    const storedRefund = one('SELECT * FROM payment_refunds WHERE event_id = ?', 'evt_o1_refund');
    check('återbetalningen sparas per betalning i stället för på ordern',
      storedRefund?.payment_intent === `pi_${order.id}` && storedRefund?.order_id === null,
      JSON.stringify(storedRefund));
    check('orderns återbetalningsläge rörs inte före betalningen', pending?.refund_state === 'none',
      JSON.stringify(pending));
    check('det återbetalda beloppet sparas', storedRefund?.refunded_ore === order.amountOre,
      JSON.stringify(storedRefund));
    check('ingen prenumeration skapas av återbetalningen', !subscriptionOf(order.id));
    check('ingen avstämningspost skapas för den förväntade ordningen', incidentsFor(order.id).length === 0,
      JSON.stringify(incidentsFor(order.id)));

    const paid = await sendWebhook(sessionPaid({ id: 'evt_o1_paid', order }));
    check('sen betalning för en återbetald order accepteras', paid.status === 200, JSON.stringify(paid.body));
    const settled = orderRow(order.id);
    check('ordern markeras betald för bokföringen', settled?.status === 'paid', JSON.stringify(settled));
    const subscription = subscriptionOf(order.id);
    check('perioden skapas men återkallas direkt', subscription?.status === 'revoked', JSON.stringify(subscription));
    check('kunden har inte Premium efter full återbetalning', (await premiumOf(payer)).premium === false);
    check('ordern förklarar att Premium aldrig blev aktivt',
      String(settled?.note ?? '').includes('återkallades direkt'), String(settled?.note));
    check('ingen avstämningspost lämnas öppen', incidentsFor(order.id).filter((row) => !row.resolved_at).length === 0,
      JSON.stringify(incidentsFor(order.id)));
  }

  // ------------------------------------------------- 2. Tvist före betalningen
  {
    const payer = await newAccount('Tvist först');
    const order = await newOrder(payer);
    const opened = await sendWebhook(dispute({
      id: 'evt_o2_created', order, type: 'charge.dispute.created', status: 'needs_response',
    }));
    check('tvist före betalningen accepteras', opened.status === 200, JSON.stringify(opened.body));
    check('ingen avstämningspost skapas för tvisten', incidentsFor(order.id).length === 0,
      JSON.stringify(incidentsFor(order.id)));
    check('tvisten sparas per payment_intent',
      one('SELECT COUNT(*) AS n FROM payment_disputes WHERE payment_intent = ?', `pi_${order.id}`).n === 1);

    const paid = await sendWebhook(sessionPaid({ id: 'evt_o2_paid', order }));
    check('sen betalning för en tvistad order accepteras', paid.status === 200, JSON.stringify(paid.body));
    const subscription = subscriptionOf(order.id);
    check('perioden pausas direkt när tvisten kom före betalningen',
      subscription?.status === 'paused', JSON.stringify(subscription));
    check('kunden har inte Premium medan tvisten är öppen', (await premiumOf(payer)).premium === false);

    const won = await sendWebhook(dispute({
      id: 'evt_o2_closed', order, type: 'charge.dispute.closed', status: 'won',
    }));
    check('vunnen tvist efter betalningen accepteras', won.status === 200, JSON.stringify(won.body));
    check('vunnen tvist återställer perioden', subscriptionOf(order.id)?.status === 'active',
      JSON.stringify(subscriptionOf(order.id)));
    check('kunden har Premium igen', (await premiumOf(payer)).premium === true);
  }

  // ------------------------------- 3. Betalning först, återbetalning efteråt
  {
    const payer = await newAccount('Betalning först');
    const order = await newOrder(payer);
    const paid = await sendWebhook(sessionPaid({ id: 'evt_o3_paid', order }));
    check('betalningen aktiverar Premium', paid.status === 200 && (await premiumOf(payer)).premium === true);
    const refund = await sendWebhook(refundPaid({ id: 'evt_o3_refund', order, refunded: order.amountOre }));
    check('återbetalning efter betalningen accepteras', refund.status === 200, JSON.stringify(refund.body));
    check('perioden återkallas', subscriptionOf(order.id)?.status === 'revoked',
      JSON.stringify(subscriptionOf(order.id)));
    check('kunden har inte Premium efter återbetalningen', (await premiumOf(payer)).premium === false);
    check('samma slutstatus som när återbetalningen kom först',
      subscriptionOf(order.id)?.status === 'revoked');
    check('återbetalningsläget sparas även här', orderRow(order.id)?.refund_state === 'full',
      JSON.stringify(orderRow(order.id)));
  }

  // ---------------------------------------- 4. Samma händelse levereras igen
  {
    const payer = await newAccount('Dubbletter');
    const order = await newOrder(payer);
    const refund = refundPaid({ id: 'evt_o4_refund', order, refunded: order.amountOre });
    check('första återbetalningen accepteras', (await sendWebhook(refund)).status === 200);
    const again = await sendWebhook(refund);
    check('samma återbetalningshändelse accepteras igen', again.status === 200, JSON.stringify(again.body));
    check('återbetalningen sparades en gång',
      one('SELECT COUNT(*) AS n FROM payment_refunds WHERE event_id = ?', 'evt_o4_refund')?.n === 1);

    const paid = sessionPaid({ id: 'evt_o4_paid', order });
    check('första betalningen accepteras', (await sendWebhook(paid)).status === 200);
    const paidAgain = await sendWebhook(paid);
    check('samma betalningshändelse accepteras igen', paidAgain.status === 200, JSON.stringify(paidAgain.body));
    check('endast en prenumeration skapades',
      one('SELECT COUNT(*) AS n FROM subscriptions WHERE reference = ?', `order:${order.id}`).n === 1);
    check('perioden förlängdes inte av dubbletten',
      subscriptionOf(order.id)?.status === 'revoked', JSON.stringify(subscriptionOf(order.id)));

    const late = await sendWebhook(refundPaid({ id: 'evt_o4_refund_2', order, refunded: order.amountOre }));
    check('en ny återbetalningshändelse för samma order accepteras', late.status === 200);
    check('fortfarande en prenumeration', one('SELECT COUNT(*) AS n FROM subscriptions WHERE reference = ?', `order:${order.id}`).n === 1);
  }

  // ---------------------------------------------------- 5. Partiell återbetalning
  {
    const payer = await newAccount('Delåterbetalning');
    const order = await newOrder(payer);
    const partial = Math.floor(order.amountOre / 2);
    const refund = await sendWebhook(refundPaid({ id: 'evt_o5_partial', order, refunded: partial }));
    check('partiell återbetalning före betalningen accepteras', refund.status === 200, JSON.stringify(refund.body));
    const pending = orderRow(order.id);
    const storedPartial = one('SELECT * FROM payment_refunds WHERE event_id = ?', 'evt_o5_partial');
    check('delåterbetalningen sparas per betalning',
      storedPartial?.payment_intent === `pi_${order.id}` && storedPartial?.full === 0
        && storedPartial?.refunded_ore === partial, JSON.stringify(storedPartial));
    check('orderns läge rörs inte före betalningen', pending?.refund_state === 'none', JSON.stringify(pending));

    const paid = await sendWebhook(sessionPaid({ id: 'evt_o5_paid', order }));
    check('betalningen accepteras', paid.status === 200, JSON.stringify(paid.body));
    check('Premium aktiveras inte automatiskt av en partiell återbetalning',
      subscriptionOf(order.id)?.status === 'active', JSON.stringify(subscriptionOf(order.id)));
    check('kunden har Premium', (await premiumOf(payer)).premium === true);
    const incidents = incidentsFor(order.id);
    check('en öppen avstämningspost skapas för manuell bedömning',
      incidents.length === 1 && incidents[0].reason === 'PARTIAL_REFUND_MANUAL' && incidents[0].resolved_at === null,
      JSON.stringify(incidents));
    check('ordern noteras med delåterbetalningen',
      String(orderRow(order.id)?.note ?? '').includes('Delåterbetalning'), String(orderRow(order.id)?.note));
  }

  // ----------------------------------------- 6. Radat konto, återbetalning först
  {
    const payer = await newAccount('Radat konto ordning');
    const order = await newOrder(payer);
    const deleted = await payer.api.del('/api/auth/account', { password: PASSWORD });
    check('kontot kan raderas med en väntande order', deleted.status === 200, deleted.text);
    check('ordern anonymiseras', orderRow(order.id)?.user_id === null, JSON.stringify(orderRow(order.id)));

    const refund = await sendWebhook(refundPaid({ id: 'evt_o6_refund', order, refunded: order.amountOre }));
    check('återbetalning för ett raderat konto accepteras', refund.status === 200, JSON.stringify(refund.body));
    const storedRefund = one('SELECT * FROM payment_refunds WHERE event_id = ?', 'evt_o6_refund');
    check('återbetalningen sparas per betalning även för ett raderat konto',
      storedRefund?.payment_intent === `pi_${order.id}`, JSON.stringify(storedRefund));

    const paid = await sendWebhook(sessionPaid({ id: 'evt_o6_paid', order }));
    check('betalningen för det raderade kontot accepteras', paid.status === 200, JSON.stringify(paid.body));
    const stored = orderRow(order.id);
    check('ordern markeras betald anonymt', stored?.status === 'paid' && stored?.user_id === null, JSON.stringify(stored));
    check('ingen prenumeration skapas', !subscriptionOf(order.id));
    const incidents = incidentsFor(order.id);
    check('avstämningsposten gäller betalning efter kontoradering',
      incidents.length === 1 && incidents[0].reason === 'PAID_AFTER_ACCOUNT_DELETION',
      JSON.stringify(incidents));
  }

  // --------------------------------------------------- 7. Okänt order-id
  {
    const refund = await sendWebhook({
      id: 'evt_o7_refund_unknown',
      type: 'charge.refunded',
      data: { object: { id: 'ch_okand', amount: 4900, amount_refunded: 4900, refunded: true, currency: 'sek', metadata: { order_id: 'finns-inte' } } },
    });
    check('återbetalning för okänt order-id accepteras', refund.status === 200, JSON.stringify(refund.body));
    const refundIncident = all("SELECT * FROM stripe_incidents WHERE event_id = 'evt_o7_refund_unknown'");
    // Utan Stripe-konfiguration kan charge → betalning inte slås upp; orsaken
    // blir då LOOKUP_NOT_CONFIGURED i stället för REFUND_UNKNOWN_ORDER.
    check('återbetalningen sparas som avstämningspost',
      refundIncident.length === 1
        && ['REFUND_UNKNOWN_ORDER', 'LOOKUP_NOT_CONFIGURED'].includes(refundIncident[0].reason),
      JSON.stringify(refundIncident));

    const paid = await sendWebhook({
      id: 'evt_o7_paid_unknown',
      type: 'checkout.session.completed',
      data: { object: { id: 'cs_okand', payment_status: 'paid', amount_total: 4900, currency: 'sek', metadata: { order_id: 'finns-inte' } } },
    });
    check('betalning för okänt order-id begär omleverans', paid.status === 500, JSON.stringify(paid.body));
    check('betalningen sparas som avstämningspost',
      all("SELECT * FROM stripe_incidents WHERE reason = 'UNKNOWN_ORDER'").length === 1);
  }

  // --------------------------------------- 8. Fel belopp och fel valuta
  {
    const payer = await newAccount('Fel belopp');
    const low = await newOrder(payer);
    const lowResult = await sendWebhook(sessionPaid({ id: 'evt_o8_low', order: low, amount: low.amountOre - 100 }));
    check('för lågt belopp accepteras men aktiverar inte', lowResult.status === 200, JSON.stringify(lowResult.body));
    check('ordern förblir obetald vid för lågt belopp', orderRow(low.id)?.status === 'pending');
    check('noteringen förklarar beloppsavvikelsen',
      String(orderRow(low.id)?.note ?? '').includes('understiger'), String(orderRow(low.id)?.note));

    const wrongCurrency = await newOrder(payer);
    const currencyResult = await sendWebhook(sessionPaid({
      id: 'evt_o8_currency', order: wrongCurrency, currency: 'eur',
    }));
    check('fel valuta accepteras men aktiverar inte', currencyResult.status === 200, JSON.stringify(currencyResult.body));
    check('ordern förblir obetald vid fel valuta', orderRow(wrongCurrency.id)?.status === 'pending');
    check('noteringen förklarar valutavvikelsen',
      String(orderRow(wrongCurrency.id)?.note ?? '').includes('Valutan'), String(orderRow(wrongCurrency.id)?.note));
  }

  // -------------------- 9. Automatiskt löst avstämningspost stängs korrekt
  {
    const payer = await newAccount('Automatiskt löst');
    const missing = 'order_saknas_1';
    const event = {
      id: 'evt_o9_retry',
      type: 'checkout.session.completed',
      data: { object: { id: 'cs_o9', payment_status: 'paid', payment_intent: 'pi_auto_1', amount_total: 4900, currency: 'sek', metadata: { order_id: missing } } },
    };
    const first = await sendWebhook(event);
    check('okänd order ger omleverans', first.status === 500, JSON.stringify(first.body));
    const before = one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_o9_retry'");
    check('avstämningsposten är öppen innan ordern finns',
      before?.status === 'open' && before?.resolved_at === null, JSON.stringify(before));

    const ts = new Date().toISOString();
    write(`INSERT INTO payment_orders
      (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
      VALUES (?, ?, '1m', 1, 4900, 'invoice', 'SR-AUTO-1', 'pending', ?, ?)`,
    missing, payer.userId, ts, new Date(Date.now() + 86_400_000).toISOString());

    const retry = await sendWebhook(event);
    check('omleveransen när ordern finns accepteras', retry.status === 200, JSON.stringify(retry.body));
    const after = one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_o9_retry'");
    check('avstämningsposten stängs när händelsen kan hanteras', Boolean(after?.resolved_at), JSON.stringify(after));
    check('avstämningspostens status blir resolved', after?.status === 'resolved', JSON.stringify(after));
    const history = all("SELECT * FROM stripe_incident_events WHERE event_id = 'evt_o9_retry'");
    check('stängningen sparas i historiken',
      history.length === 1 && history[0].action === 'auto-resolved', JSON.stringify(history));
    check('ordern aktiverades vid omleveransen', subscriptionOf(missing)?.status === 'active',
      JSON.stringify(subscriptionOf(missing)));
  }

  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
