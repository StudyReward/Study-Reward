#!/usr/bin/env node
// Regressionstest för H3.4 (C-1, H-1, H-2): Stripe-uppslagets felklasser,
// varaktig återhämtning, spärr mot felaktig Premium och adminflödet
// länk + omkörning.
//
// Allt körs mot en tillfällig databas i TMPDIR och en lokal Stripe-attrapp.
// Inga riktiga Stripe- eller Svix-anrop görs.
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h34_lookup'].join('_');
const PASSWORD = 'Lösenord12345';

// ------------------------------------------------------------ Stripe-attrapp
// Varje charge/payment_intent har en plan: en lista av svar som förbrukas i
// ordning. Sista svaret upprepas, så ett bestående fel kan beskrivas en gång.
const chargePlans = new Map();
const chargeCalls = new Map();
const intentPlans = new Map();
const intentCalls = new Map();
const hangingResponses = [];

const NOT_FOUND = { status: 404, body: { error: { message: 'No such object' } } };

function nextPlan(plans, calls, id) {
  const plan = plans.get(id) ?? [NOT_FOUND];
  const index = calls.get(id) ?? 0;
  calls.set(id, index + 1);
  return plan[Math.min(index, plan.length - 1)];
}

const okCharge = (paymentIntent) => ({
  status: 200,
  body: { id: 'ch_svar', object: 'charge', payment_intent: paymentIntent },
});
const okIntent = (chargeId) => ({
  status: 200,
  body: { id: 'pi_svar', object: 'payment_intent', latest_charge: chargeId },
});
const setCharge = (id, ...plans) => { chargePlans.set(id, plans); chargeCalls.set(id, 0); };
const setIntent = (id, ...plans) => { intentPlans.set(id, plans); intentCalls.set(id, 0); };
const chargeLookups = (id) => chargeCalls.get(id) ?? 0;
const intentLookups = (id) => intentCalls.get(id) ?? 0;

function answer(res, plan) {
  if (plan.hang) { hangingResponses.push(res); return; }
  res.writeHead(plan.status ?? 200, {
    'Content-Type': plan.raw === undefined ? 'application/json' : 'text/html',
  });
  res.end(plan.raw === undefined ? JSON.stringify(plan.body ?? {}) : plan.raw);
}

const stripeServer = http.createServer((req, res) => {
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  const charge = /^\/v1\/charges\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && charge) {
    answer(res, nextPlan(chargePlans, chargeCalls, decodeURIComponent(charge[1])));
    return;
  }
  const intent = /^\/v1\/payment_intents\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && intent) {
    answer(res, nextPlan(intentPlans, intentCalls, decodeURIComponent(intent[1])));
    return;
  }
  answer(res, NOT_FOUND);
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'h34-lookup',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_SECRET_KEY: ['sk_test', 'lokal'].join('_'),
    STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
    // Testet skapar många konton och ordrar; gränserna prövas i egna tester.
    RATE_LIMIT_DISABLED: '1',
  },
});

// ---------------------------------------------------------------- hjälpare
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
  if (!created.body?.order?.id) throw new Error(created.text);
  return { api, order: created.body.order, userId: registered.result.body.user.id };
};

const refundEvent = ({ id, chargeId, amount, paymentIntent = null }) => ({
  id,
  type: 'charge.refunded',
  data: {
    object: {
      id: chargeId,
      object: 'charge',
      amount,
      amount_refunded: amount,
      refunded: true,
      currency: 'sek',
      ...(paymentIntent ? { payment_intent: paymentIntent } : {}),
      metadata: {},
    },
  },
});

const disputeEvent = ({ id, chargeId, disputeId, amount, status = 'needs_response', paymentIntent = null }) => ({
  id,
  type: status === 'needs_response' ? 'charge.dispute.created' : 'charge.dispute.closed',
  data: {
    object: {
      id: disputeId,
      object: 'dispute',
      status,
      amount,
      currency: 'sek',
      charge: chargeId,
      ...(paymentIntent ? { payment_intent: paymentIntent } : {}),
      metadata: {},
    },
  },
});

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
const orderRow = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const incidentRow = (eventId) => one('SELECT * FROM stripe_incidents WHERE event_id = ?', eventId);
const refundRow = (eventId) => one('SELECT * FROM payment_refunds WHERE event_id = ?', eventId);
const eventHandled = (eventId) => Boolean(one('SELECT 1 AS n FROM stripe_events WHERE event_id = ?', eventId));
const adminLink = (api, eventId, body) => api.post(`/api/admin/stripe-incidents/${encodeURIComponent(eventId)}/link`, body);
const adminReprocess = (api, eventId) => api.post(`/api/admin/stripe-incidents/${encodeURIComponent(eventId)}/reprocess`, {});

try {
  // ============================================ 1. timeout → retry → lyckas
  const timeoutCase = await newOrder('Timeout');
  const timeoutCharge = 'ch_timeout';
  const timeoutIntent = 'pi_timeout';
  setIntent(timeoutIntent, okIntent(timeoutCharge));
  setCharge(timeoutCharge, { hang: true }, okCharge(timeoutIntent));
  const timeoutEvent = refundEvent({ id: 'evt_timeout', chargeId: timeoutCharge, amount: timeoutCase.order.amountOre });
  const timeoutFirst = await sendWebhook(timeoutEvent);
  check('1: timeout ger 500 så att Stripe levererar igen', timeoutFirst.status === 500, JSON.stringify(timeoutFirst.body));
  check('1: händelsen är inte markerad som hanterad', !eventHandled('evt_timeout'));
  check('1: avvikelsen är LOOKUP_TIMEOUT', incidentRow('evt_timeout')?.reason === 'LOOKUP_TIMEOUT',
    JSON.stringify(incidentRow('evt_timeout')));
  check('1: återbetalningen är sparad per charge utan betalning',
    refundRow('evt_timeout')?.charge_id === timeoutCharge
      && refundRow('evt_timeout')?.payment_intent === null,
    JSON.stringify(refundRow('evt_timeout')));
  const timeoutSecond = await sendWebhook(timeoutEvent);
  check('1: andra leveransen lyckas när Stripe svarar', timeoutSecond.status === 200, JSON.stringify(timeoutSecond.body));
  check('1: uppslaget gjordes om', chargeLookups(timeoutCharge) >= 2, String(chargeLookups(timeoutCharge)));
  check('1: återbetalningen är nu kopplad till betalningen',
    refundRow('evt_timeout')?.payment_intent === timeoutIntent, JSON.stringify(refundRow('evt_timeout')));
  check('1: avvikelsen stängs först när händelsen kunde hanteras',
    incidentRow('evt_timeout')?.resolved_at !== null && incidentRow('evt_timeout')?.status === 'resolved');
  const timeoutPaid = await pay(timeoutCase.order, timeoutIntent, 'timeout');
  check('1: betalningen registreras', timeoutPaid.status === 200, JSON.stringify(timeoutPaid.body));
  check('1: Premium återkallas direkt efter full återbetalning', subStatus(timeoutCase.order.id) === 'revoked',
    String(subStatus(timeoutCase.order.id)));

  // ================================================== 2. HTTP 500 → lyckas
  const serverCase = await newOrder('HTTP 500');
  setIntent('pi_500', okIntent('ch_500'));
  setCharge('ch_500', { status: 500, body: { error: { message: 'Server error' } } }, okCharge('pi_500'));
  const event500 = refundEvent({ id: 'evt_500', chargeId: 'ch_500', amount: serverCase.order.amountOre });
  const first500 = await sendWebhook(event500);
  check('2: 500 ger 500 till Stripe', first500.status === 500);
  check('2: avvikelsen är LOOKUP_HTTP_5XX', incidentRow('evt_500')?.reason === 'LOOKUP_HTTP_5XX',
    JSON.stringify(incidentRow('evt_500')));
  const second500 = await sendWebhook(event500);
  check('2: retry lyckas', second500.status === 200);
  check('2: återbetalningen kopplas', refundRow('evt_500')?.payment_intent === 'pi_500');

  // ============================================== 3. HTTP 429 → kontrollerad
  const rateCase = await newOrder('HTTP 429');
  setIntent('pi_429', okIntent('ch_429'));
  setCharge('ch_429', { status: 429, body: { error: { message: 'Too many requests' } } }, okCharge('pi_429'));
  const event429 = refundEvent({ id: 'evt_429', chargeId: 'ch_429', amount: rateCase.order.amountOre });
  const first429 = await sendWebhook(event429);
  check('3: 429 ger 500 (kontrollerad retry, ingen dead-letter)', first429.status === 500);
  check('3: avvikelsen är LOOKUP_RATE_LIMITED', incidentRow('evt_429')?.reason === 'LOOKUP_RATE_LIMITED');
  const second429 = await sendWebhook(event429);
  check('3: retry lyckas', second429.status === 200 && refundRow('evt_429')?.payment_intent === 'pi_429');

  // ==================================== 4. 401/403 → ej förlorad, ej Premium
  const authCase = await newOrder('HTTP 401');
  setCharge('ch_401', { status: 401, body: { error: { message: 'Invalid API Key' } } });
  setIntent('pi_401', { status: 401, body: { error: { message: 'Invalid API Key' } } });
  const authEvent = refundEvent({ id: 'evt_401', chargeId: 'ch_401', amount: authCase.order.amountOre });
  const authFirst = await sendWebhook(authEvent);
  check('4: 401 ger 200 (ingen oändlig retry)', authFirst.status === 200, JSON.stringify(authFirst.body));
  check('4: avvikelsen är LOOKUP_AUTH_FAILED', incidentRow('evt_401')?.reason === 'LOOKUP_AUTH_FAILED');
  check('4: återbetalningen finns kvar varaktigt',
    refundRow('evt_401')?.charge_id === 'ch_401' && refundRow('evt_401')?.payment_intent === null);
  const authPaid = await pay(authCase.order, 'pi_401', 'auth');
  // H3.5/F5: raden hör inte till någon order och kan därför höra till vilken
  // betalning som helst. Den får inte spärra den här kundens betalning – men
  // den ligger kvar som öppen avvikelse och tillämpas när Stripe svarar.
  check('4: checkout-händelsen aktiverar med verifierat betalnings-id', authPaid.status === 200);
  check('4: Premium aktiveras medan återbetalningen är ospårad', subStatus(authCase.order.id) === 'active',
    String(subStatus(authCase.order.id)));
  check('4: ordern är betald med betalnings-id',
    orderRow(authCase.order.id)?.status === 'paid' && orderRow(authCase.order.id)?.payment_intent === 'pi_401',
    JSON.stringify(orderRow(authCase.order.id)));
  check('4: återbetalningen ligger kvar som öppen avvikelse',
    incidentRow('evt_401')?.reason === 'LOOKUP_AUTH_FAILED' && incidentRow('evt_401')?.resolved_at === null,
    JSON.stringify(incidentRow('evt_401')));

  // ================================================ 4b. HTTP 403 samma väg
  const forbiddenCase = await newOrder('HTTP 403');
  setCharge('ch_403', { status: 403, body: { error: { message: 'Forbidden' } } });
  setIntent('pi_403', { status: 403, body: { error: { message: 'Forbidden' } } });
  const forbidden = await sendWebhook(refundEvent({ id: 'evt_403', chargeId: 'ch_403', amount: forbiddenCase.order.amountOre }));
  check('4b: 403 ger 200 och en avvikelse', forbidden.status === 200
    && incidentRow('evt_403')?.reason === 'LOOKUP_AUTH_FAILED', JSON.stringify(forbidden.body));
  check('4b: ingen Premium skapas', subStatus(forbiddenCase.order.id) === null);

  // ============================================ 5. 404 → säker avvikelse
  const notFoundCase = await newOrder('HTTP 404');
  setCharge('ch_404', { status: 404, body: { error: { message: 'No such charge' } } });
  setIntent('pi_404', okIntent('ch_unrelated_to_404'));
  const notFound = await sendWebhook(refundEvent({ id: 'evt_404', chargeId: 'ch_404', amount: notFoundCase.order.amountOre }));
  check('5: 404 ger 200', notFound.status === 200);
  check('5: avvikelsen är LOOKUP_CHARGE_NOT_FOUND', incidentRow('evt_404')?.reason === 'LOOKUP_CHARGE_NOT_FOUND',
    JSON.stringify(incidentRow('evt_404')));
  check('5: ingen gissad koppling', refundRow('evt_404')?.payment_intent === null);
  const notFoundPaid = await pay(notFoundCase.order, 'pi_404', '404');
  check('5: en annan charges återbetalning blockerar inte den här betalningen',
    notFoundPaid.status === 200 && subStatus(notFoundCase.order.id) === 'active',
    `${notFoundPaid.status} ${subStatus(notFoundCase.order.id)}`);

  // ========================================= 6. Ogiltig JSON → avvikelse
  const jsonCase = await newOrder('Ogiltig JSON');
  setCharge('ch_badjson', { status: 200, raw: '<html>inte json</html>' });
  const badJson = await sendWebhook(refundEvent({ id: 'evt_badjson', chargeId: 'ch_badjson', amount: jsonCase.order.amountOre }));
  check('6: ogiltigt JSON-svar ger 200 och avvikelse', badJson.status === 200
    && incidentRow('evt_badjson')?.reason === 'LOOKUP_INVALID_RESPONSE', JSON.stringify(badJson.body));
  check('6: inget betalnings-id gissades', refundRow('evt_badjson')?.payment_intent === null);

  // ======================================= 7. payment_intent null → avvikelse
  const nullCase = await newOrder('Null-intent');
  setCharge('ch_nullpi', { status: 200, body: { id: 'ch_nullpi', payment_intent: null } });
  const nullPi = await sendWebhook(refundEvent({ id: 'evt_nullpi', chargeId: 'ch_nullpi', amount: nullCase.order.amountOre }));
  check('7: null payment_intent ger 200 och avvikelse', nullPi.status === 200
    && incidentRow('evt_nullpi')?.reason === 'LOOKUP_MISSING_PAYMENT_INTENT', JSON.stringify(incidentRow('evt_nullpi')));

  // ================================ 8. Oväntat svarsformat → säker avvikelse
  const weirdCase = await newOrder('Oväntat format');
  setCharge('ch_weird', { status: 200, body: { id: 'ch_weird', payment_intent: 12345 } });
  const weird = await sendWebhook(refundEvent({ id: 'evt_weird', chargeId: 'ch_weird', amount: weirdCase.order.amountOre }));
  check('8: oväntat format ger 200 och avvikelse', weird.status === 200
    && incidentRow('evt_weird')?.reason === 'LOOKUP_UNEXPECTED_RESPONSE', JSON.stringify(incidentRow('evt_weird')));

  // ============ 9–10. uppslag misslyckas → checkout → ingen Premium, sedan räddning
  const blockedCase = await newOrder('Blockerad betalning');
  setCharge('ch_block', { status: 500, body: { error: { message: 'Server error' } } });
  setIntent('pi_block', { status: 500, body: { error: { message: 'Server error' } } });
  const blockedRefund = refundEvent({ id: 'evt_block_refund', chargeId: 'ch_block', amount: blockedCase.order.amountOre });
  check('9: återbetalningen tas emot med retry', (await sendWebhook(blockedRefund)).status === 500);
  const blockedPaid = await pay(blockedCase.order, 'pi_block', 'block');
  // H3.5/F5: en rad utan orderkoppling spärrar inte en annan betalning. Den
  // egna osäkerheten (rad med order_id) är fortfarande fail-closed.
  check('9: checkout aktiverar med verifierat betalnings-id', blockedPaid.status === 200,
    JSON.stringify(blockedPaid.body));
  check('9: Premium aktiveras medan återbetalningen är ospårad',
    subStatus(blockedCase.order.id) === 'active', String(subStatus(blockedCase.order.id)));
  check('9: ordern är betald med betalnings-id',
    orderRow(blockedCase.order.id)?.status === 'paid'
      && orderRow(blockedCase.order.id)?.payment_intent === 'pi_block',
    JSON.stringify(orderRow(blockedCase.order.id)));
  check('9: återbetalningen ligger kvar som öppen avvikelse',
    incidentRow('evt_block_refund')?.reason === 'LOOKUP_HTTP_5XX'
      && incidentRow('evt_block_refund')?.resolved_at === null,
    JSON.stringify(incidentRow('evt_block_refund')));

  // Stripe svarar igen: samma händelser levereras om och får nu koppla rätt.
  setCharge('ch_block', okCharge('pi_block'));
  setIntent('pi_block', okIntent('ch_block'));
  const recoveredRefund = await sendWebhook(blockedRefund);
  check('10: återbetalningen kan nu kopplas', recoveredRefund.status === 200
    && refundRow('evt_block_refund')?.payment_intent === 'pi_block',
    JSON.stringify(refundRow('evt_block_refund')));
  const recoveredPaid = await pay(blockedCase.order, 'pi_block', 'block');
  check('10: betalningen kan nu registreras', recoveredPaid.status === 200, JSON.stringify(recoveredPaid.body));
  check('10: återbetalningen hamnade på rätt order',
    orderRow(blockedCase.order.id)?.refund_state === 'full'
      && refundRow('evt_block_refund')?.order_id === blockedCase.order.id,
    JSON.stringify({ order: orderRow(blockedCase.order.id), refund: refundRow('evt_block_refund') }));
  check('10: Premium återkallades', subStatus(blockedCase.order.id) === 'revoked', String(subStatus(blockedCase.order.id)));
  check('10: avvikelsen stängdes när kopplingen lyckades',
    incidentRow('evt_block_refund')?.resolved_at !== null,
    JSON.stringify(incidentRow('evt_block_refund')));

  // ============================ 11. samma väg för en tvist (inte bara refund)
  const disputeCase = await newOrder('Tvist blockerade');
  setCharge('ch_block_dispute', { status: 500, body: { error: { message: 'Server error' } } });
  setIntent('pi_block_dispute', { status: 500, body: { error: { message: 'Server error' } } });
  const blockedDispute = disputeEvent({
    id: 'evt_block_dispute', chargeId: 'ch_block_dispute', disputeId: 'dp_block', amount: disputeCase.order.amountOre,
  });
  check('11: tvisten tas emot med retry', (await sendWebhook(blockedDispute)).status === 500);
  const disputeBlockedPaid = await pay(disputeCase.order, 'pi_block_dispute', 'block_dispute');
  // Samma avgränsning som för återbetalningar: en tvist utan orderkoppling
  // får inte spärra betalningen, men tillämpas när Stripe svarar.
  check('11: betalningen aktiveras medan tvisten är ospårad', disputeBlockedPaid.status === 200
    && subStatus(disputeCase.order.id) === 'active', `${disputeBlockedPaid.status} ${subStatus(disputeCase.order.id)}`);
  setCharge('ch_block_dispute', okCharge('pi_block_dispute'));
  setIntent('pi_block_dispute', okIntent('ch_block_dispute'));
  check('11: tvisten kan nu kopplas', (await sendWebhook(blockedDispute)).status === 200);
  const disputeRecoveredPaid = await pay(disputeCase.order, 'pi_block_dispute', 'block_dispute');
  check('11: betalningen registreras men Premium pausas av tvisten',
    disputeRecoveredPaid.status === 200 && subStatus(disputeCase.order.id) === 'paused',
    `${disputeRecoveredPaid.status} ${subStatus(disputeCase.order.id)}`);
  check('11: tvisten hamnade på rätt order',
    one("SELECT order_id FROM payment_disputes WHERE dispute_id = 'dp_block'")?.order_id === disputeCase.order.id);

  // ================================== 12. tio leveranser ger inga dubbletter
  const repeatCase = await newOrder('Tio leveranser');
  setCharge('ch_repeat', okCharge('pi_repeat'));
  setIntent('pi_repeat', okIntent('ch_repeat'));
  const repeatEvent = refundEvent({ id: 'evt_repeat', chargeId: 'ch_repeat', amount: repeatCase.order.amountOre });
  let repeatOk = 0;
  for (let i = 0; i < 10; i++) {
    if ((await sendWebhook(repeatEvent)).status === 200) repeatOk += 1;
  }
  check('12: alla tio leveranser svarar 200', repeatOk === 10, String(repeatOk));
  check('12: bara en återbetalningsrad finns',
    all('SELECT event_id FROM payment_refunds WHERE event_id = ?', 'evt_repeat').length === 1);
  check('12: bara en avvikelse finns',
    all('SELECT event_id FROM stripe_incidents WHERE event_id = ?', 'evt_repeat').length === 1);
  check('12: bara en stripe_events-rad finns',
    all('SELECT event_id FROM stripe_events WHERE event_id = ?', 'evt_repeat').length === 1);
  await pay(repeatCase.order, 'pi_repeat', 'repeat');
  await sendWebhook(repeatEvent);
  check('12: bara en period skapades',
    all('SELECT id FROM subscriptions WHERE reference = ?', `order:${repeatCase.order.id}`).length === 1);
  check('12: full återbetalning gäller fortfarande', orderRow(repeatCase.order.id)?.refund_state === 'full');

  // ============================ 13. raderat konto: ingen Premium, ingen period
  const deletedCase = await newOrder('Raderat konto');
  setCharge('ch_deleted34', okCharge('pi_deleted34'));
  setIntent('pi_deleted34', okIntent('ch_deleted34'));
  const deletedRefund = await sendWebhook(refundEvent({
    id: 'evt_deleted34', chargeId: 'ch_deleted34', amount: deletedCase.order.amountOre,
  }));
  check('13: återbetalningen kopplas', deletedRefund.status === 200
    && refundRow('evt_deleted34')?.payment_intent === 'pi_deleted34');
  check('13: kontot kan raderas', (await deletedCase.api.del('/api/auth/account', { password: PASSWORD })).status === 200);
  const deletedPaid = await pay(deletedCase.order, 'pi_deleted34', 'deleted34');
  check('13: betalningen hanteras utan konto', deletedPaid.status === 200, JSON.stringify(deletedPaid.body));
  check('13: ingen period skapades för det raderade kontot',
    all('SELECT id FROM subscriptions WHERE reference = ?', `order:${deletedCase.order.id}`).length === 0);
  check('13: ordern är betald men anonym',
    orderRow(deletedCase.order.id)?.status === 'paid' && orderRow(deletedCase.order.id)?.user_id === null,
    JSON.stringify(orderRow(deletedCase.order.id)));

  // ===================== 14. två ordrar med samma charge → ingen automatisk åtgärd
  const ambiguousA = await newOrder('Ambiguös A');
  const ambiguousB = await newOrder('Ambiguös B');
  write("UPDATE payment_orders SET charge_id = 'ch_shared34', payment_intent = 'pi_amb_a' WHERE id = ?", ambiguousA.order.id);
  write("UPDATE payment_orders SET charge_id = 'ch_shared34', payment_intent = 'pi_amb_b' WHERE id = ?", ambiguousB.order.id);
  const ambiguous = await sendWebhook(refundEvent({
    id: 'evt_shared34', chargeId: 'ch_shared34', amount: ambiguousA.order.amountOre,
  }));
  check('14: dubbelt charge-id ger en avvikelse', ambiguous.status === 200
    && incidentRow('evt_shared34')?.reason === 'AMBIGUOUS_CHARGE', JSON.stringify(incidentRow('evt_shared34')));
  check('14: beviset sparas men ingen order kopplas (H3.5)',
    refundRow('evt_shared34')?.charge_id === 'ch_shared34' && refundRow('evt_shared34')?.order_id === null,
    JSON.stringify(refundRow('evt_shared34')));
  check('14: ingen av ordrarna ändrades',
    orderRow(ambiguousA.order.id)?.refund_state === 'none' && orderRow(ambiguousB.order.id)?.refund_state === 'none');

  // ============================================== admin: behörighet
  const admin = await newOrder('Administratören');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const outsider = await newOrder('Utomstående');
  const child = (await admin.api.post('/api/parent/children', { name: 'Barnet', grade: 5 })).body?.child;

  const anonymous = app.client();
  check('A: anonym får 401 på link', (await adminLink(anonymous, 'evt_401', { orderId: authCase.order.id })).status === 401);
  check('A: anonym får 401 på reprocess', (await adminReprocess(anonymous, 'evt_401')).status === 401);
  check('A: vanlig användare får 403 på link',
    (await adminLink(outsider.api, 'evt_401', { orderId: authCase.order.id })).status === 403);
  check('A: vanlig användare får 403 på reprocess',
    (await adminReprocess(outsider.api, 'evt_401')).status === 403);
  const switched = await admin.api.post('/api/parent/active-child', { childId: child.id });
  check('A: barnläget kan växlas till', switched.status === 200, switched.text);
  const childLink = await adminLink(admin.api, 'evt_401', { orderId: authCase.order.id });
  check('A: barnläget får 403 på link', childLink.status === 403 && childLink.body?.error?.code === 'CHILD_MODE',
    childLink.text);
  const childReprocess = await adminReprocess(admin.api, 'evt_401');
  check('A: barnläget får 403 på reprocess', childReprocess.status === 403 && childReprocess.body?.error?.code === 'CHILD_MODE');
  await admin.api.post('/api/parent/active-child', { childId: null, password: PASSWORD });

  // ================== 16. fel order avvisas (och ingenting ändras)
  const before = incidentRow('evt_401');
  const wrongOrder = await adminLink(admin.api, 'evt_401', { orderId: outsider.order.id, confirm: true });
  check('16: länk till en order som hör till en annan betalning avvisas',
    wrongOrder.status === 409, wrongOrder.text);
  check('16: avvikelsen är oförändrad',
    incidentRow('evt_401')?.order_id === before?.order_id, JSON.stringify(incidentRow('evt_401')));
  const mismatchedCharge = await adminLink(admin.api, 'evt_401', {
    orderId: authCase.order.id, chargeId: 'ch_helt_annan',
  });
  check('16: ett annat charge-id avvisas', mismatchedCharge.status === 409, mismatchedCharge.text);
  check('16: ingen koppling skrevs', incidentRow('evt_401')?.order_id === null);
  check('16: okänd avvikelse ger 404', (await adminLink(admin.api, 'evt_saknas', { orderId: authCase.order.id })).status === 404);
  check('16: reprocess utan koppling avvisas',
    (await adminReprocess(admin.api, 'evt_401')).status === 409);

  // ==================================== 15. misslyckad omkörning lämnar ärendet öppet
  setCharge('ch_401', okCharge('pi_401'));
  const linked = await adminLink(admin.api, 'evt_401', { orderId: authCase.order.id, confirm: true });
  check('15: korrekt order kan kopplas', linked.status === 200, linked.text);
  check('15: avvikelsen visar ordern',
    incidentRow('evt_401')?.order_id === authCase.order.id);
  check('15: kopplingen syns i historiken',
    linked.body?.history?.some((row) => row.action === 'link'),
    JSON.stringify(linked.body?.history));
  check('15: kopplingen ändrar inte Premium', subStatus(authCase.order.id) === 'active',
    String(subStatus(authCase.order.id)));

  setCharge('ch_401', { status: 500, body: { error: { message: 'Server error' } } });
  const failedReprocess = await adminReprocess(admin.api, 'evt_401');
  check('15: misslyckad Stripe-verifiering ger 503', failedReprocess.status === 503, failedReprocess.text);
  check('15: avvikelsen är fortfarande öppen',
    incidentRow('evt_401')?.resolved_at === null && incidentRow('evt_401')?.status !== 'resolved',
    JSON.stringify(incidentRow('evt_401')));
  check('15: ingen ny Premium skapades', subStatus(authCase.order.id) === 'active',
    String(subStatus(authCase.order.id)));
  check('15: misslyckandet auditeras',
    one("SELECT COUNT(*) AS n FROM stripe_incident_events WHERE event_id = 'evt_401' AND action = 'reprocess-failed'").n === 1);

  // ======================================= 17. upprepad länk/omkörning är idempotent
  const linkedAgain = await adminLink(admin.api, 'evt_401', { orderId: authCase.order.id, confirm: true });
  check('17: länken kan upprepas utan ny effekt', linkedAgain.status === 200, linkedAgain.text);
  setCharge('ch_401', okCharge('pi_401'));
  const reprocessed = await adminReprocess(admin.api, 'evt_401');
  check('17: omkörning lyckas när Stripe svarar', reprocessed.status === 200, reprocessed.text);
  check('17: avvikelsen stängs först efter lyckad omkörning',
    incidentRow('evt_401')?.resolved_at !== null && incidentRow('evt_401')?.status === 'resolved');
  check('17: audit loggar omkörningen',
    reprocessed.body?.history?.some((row) => row.action === 'reprocess'),
    JSON.stringify(reprocessed.body?.history));
  const reprocessedAgain = await adminReprocess(admin.api, 'evt_401');
  check('17: upprepad omkörning ger inget fel', reprocessedAgain.status === 200, reprocessedAgain.text);
  check('17: ingen dubblettperiod skapades',
    all('SELECT id FROM subscriptions WHERE reference = ?', `order:${authCase.order.id}`).length === 1,
    JSON.stringify(all('SELECT id, status FROM subscriptions WHERE reference = ?', `order:${authCase.order.id}`)));
  check('17: återbetalningsraden finns bara en gång',
    all('SELECT event_id FROM payment_refunds WHERE event_id = ?', 'evt_401').length === 1);
  check('17: ordern visar full återbetalning', orderRow(authCase.order.id)?.refund_state === 'full',
    JSON.stringify(orderRow(authCase.order.id)));
  check('17: perioden återkallades av återbetalningen', subStatus(authCase.order.id) === 'revoked',
    String(subStatus(authCase.order.id)));

  // Släpp de hängande anslutningarna så att testprocessen kan avslutas.
  for (const response of hangingResponses) {
    try { response.destroy(); } catch { /* redan stängd */ }
  }
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
