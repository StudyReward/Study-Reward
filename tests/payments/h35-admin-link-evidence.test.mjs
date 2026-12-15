#!/usr/bin/env node
// H3.5 – F3 + F4. Adminflödet får bara kalla en koppling verifierad när
// sparade bevis styrker den; ett id som bara skickas i anropet är inget bevis.
// Omkörningen ska dessutom ge samma spår som webhooken (notering,
// stängning av delåterbetalningspost och ett korrekt tvistläge även när en
// äldre rad saknar outcome).
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h35_admin'].join('_');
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
  label: 'h35-admin',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_SECRET_KEY: ['sk_test', 'h35a'].join('_'),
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
const payOrder = async ({ id, order, paymentIntent }) => sendWebhook({
  id, type: 'checkout.session.completed',
  data: { object: {
    id: `cs_${id}`, object: 'checkout.session', payment_status: 'paid',
    amount_total: order.amountOre, currency: 'sek', payment_intent: paymentIntent,
    metadata: { order_id: order.id, plan_id: order.planId },
  } },
});
const refund = ({ id, chargeId, orderId = null, paymentIntent = null, amount = 4900, refunded = null }) => ({
  id,
  type: 'charge.refunded',
  data: { object: {
    id: chargeId, object: 'charge', amount,
    amount_refunded: refunded ?? amount, refunded: (refunded ?? amount) >= amount, currency: 'sek',
    ...(paymentIntent ? { payment_intent: paymentIntent } : {}),
    metadata: orderId ? { order_id: orderId } : {},
  } },
});
const subscriptionOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const orderRow = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const incidentOf = (eventId) => one('SELECT * FROM stripe_incidents WHERE event_id = ?', eventId);
const historyOf = (eventId) => all('SELECT * FROM stripe_incident_events WHERE event_id = ? ORDER BY created_at', eventId);

try {
  // ============================================== admin + betald order
  const admin = await newPayer('Administratören');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const payerA = await newPayer('Verifierad kund');
  const orderA = await newOrder(payerA);
  setIntent('pi_verified', okIntent('ch_verified'));
  check('0: betalningen aktiverar',
    (await payOrder({ id: 'evt_h35_a_paid', order: orderA, paymentIntent: 'pi_verified' })).status === 200
      && subscriptionOf(orderA.id)?.status === 'active');

  // Incident med sparat charge-bevis (uppslaget misslyckades vid mottagandet).
  setCharge('ch_verified', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const stored = await sendWebhook(refund({ id: 'evt_h35_verified', chargeId: 'ch_verified', orderId: orderA.id }));
  check('0: avvikelsen skapas när uppslaget misslyckas', stored.status === 500
    && incidentOf('evt_h35_verified')?.reason === 'LOOKUP_HTTP_5XX', JSON.stringify(incidentOf('evt_h35_verified')));
  check('0: beviset sparas per charge', one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_h35_verified'")?.order_id === null);

  // Stripe kan nu verifiera charge → betalning som ordern redan har.
  setCharge('ch_verified', okCharge('pi_verified'));
  const verifiedLink = await admin.api.post('/api/admin/stripe-incidents/evt_h35_verified/link',
    { orderId: orderA.id });
  check('1: koppling utan confirm accepteras när beviset styrks',
    verifiedLink.status === 200, verifiedLink.text);
  check('1: kopplingen markeras verifierad', verifiedLink.body?.link?.verified === true,
    JSON.stringify(verifiedLink.body?.link));
  check('1: historiken säger verifierad',
    historyOf('evt_h35_verified').some((row) => row.action === 'link' && /\(verifierad\)/.test(row.note ?? '')),
    JSON.stringify(historyOf('evt_h35_verified')));

  // Ett id som bara skickas i anropet är inget bevis.
  write(`INSERT INTO stripe_incidents (event_id, event_type, reason, received_at, status)
    VALUES ('evt_h35_bodyonly', 'charge.refunded', 'REFUND_WITHOUT_SUBSCRIPTION', ?, 'open')`,
  new Date().toISOString());
  const bodyOnly = await admin.api.post('/api/admin/stripe-incidents/evt_h35_bodyonly/link',
    { orderId: orderA.id, paymentIntent: 'pi_verified' });
  check('2: ett betalnings-id enbart från anropet räcker inte', bodyOnly.status === 409
    && bodyOnly.body?.error?.code === 'UNVERIFIED_LINK', bodyOnly.text);
  check('2: ingen koppling sparades', incidentOf('evt_h35_bodyonly')?.order_id === null,
    JSON.stringify(incidentOf('evt_h35_bodyonly')));

  // Ett felaktigt id i anropet får inte motsäga det verifierade.
  setCharge('ch_verified_2', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  await sendWebhook(refund({ id: 'evt_h35_wrong_intent', chargeId: 'ch_verified_2', orderId: orderA.id }));
  setCharge('ch_verified_2', okCharge('pi_verified'));
  const wrongIntent = await admin.api.post('/api/admin/stripe-incidents/evt_h35_wrong_intent/link',
    { orderId: orderA.id, paymentIntent: 'pi_wrong' });
  check('3: fel betalnings-id i anropet avvisas', wrongIntent.status === 409
    && wrongIntent.body?.error?.code === 'PAYMENT_MISMATCH', wrongIntent.text);
  check('3: ingen koppling sparades', incidentOf('evt_h35_wrong_intent')?.order_id === null);

  // Ett charge-id som Stripe inte alls kan verifiera får aldrig kopplas – inte
  // ens med ett uttryckligt medgivande, eftersom det kan binda en annan kunds
  // återbetalning till ordern.
  const payerB = await newPayer('Overifierbar kund');
  const orderB = await newOrder(payerB);
  setCharge('ch_manual', { status: 404, body: { error: { message: 'No such charge' } } });
  await sendWebhook(refund({ id: 'evt_h35_manual', chargeId: 'ch_manual', orderId: orderB.id }));
  const withoutConfirm = await admin.api.post('/api/admin/stripe-incidents/evt_h35_manual/link',
    { orderId: orderB.id });
  check('4: overifierbar charge avvisas', withoutConfirm.status === 409
    && withoutConfirm.body?.error?.code === 'UNVERIFIED_LINK', withoutConfirm.text);
  const manual = await admin.api.post('/api/admin/stripe-incidents/evt_h35_manual/link',
    { orderId: orderB.id, confirm: true });
  check('4: confirm låser inte upp en overifierbar charge', manual.status === 409
    && manual.body?.error?.code === 'UNVERIFIED_LINK', manual.text);
  check('4: ingen koppling skrevs', incidentOf('evt_h35_manual')?.order_id === null,
    JSON.stringify(incidentOf('evt_h35_manual')));
  check('4: avvisandet auditeras',
    historyOf('evt_h35_manual').some((row) => row.action === 'link-rejected'),
    JSON.stringify(historyOf('evt_h35_manual')));

  const outsider = await newPayer('Utomstående');
  check('5: icke-admin får 403',
    (await outsider.api.post('/api/admin/stripe-incidents/evt_h35_manual/link', { orderId: orderB.id })).status === 403);

  // ===================== F4: omkörning ger samma spår som webhooken
  const payerC = await newPayer('Omkörning');
  const orderC = await newOrder(payerC);
  setIntent('pi_c', okIntent('ch_c'));
  await payOrder({ id: 'evt_h35_c_paid', order: orderC, paymentIntent: 'pi_c' });
  check('6: ordern är aktiv innan omkörningen', subscriptionOf(orderC.id)?.status === 'active');

  setCharge('ch_c', { status: 500, body: { error: { message: 'tillfälligt fel' } } });
  const failedFull = await sendWebhook(refund({ id: 'evt_h35_c_full', chargeId: 'ch_c', amount: orderC.amountOre }));
  check('6: full återbetalning utan koppling sparas som avvikelse', failedFull.status === 500
    && incidentOf('evt_h35_c_full')?.reason === 'LOOKUP_HTTP_5XX', JSON.stringify(incidentOf('evt_h35_c_full')));
  check('6: ordern rörs inte ännu', orderRow(orderC.id)?.refund_state === 'none');
  // En tidigare manuell delåterbetalningspost som ska stängas av omkörningen.
  write(`INSERT INTO stripe_incidents (event_id, event_type, reason, order_id, received_at, status)
    VALUES ('evt_h35_c_partial_manual', 'charge.refunded', 'PARTIAL_REFUND_MANUAL', ?, ?, 'open')`,
  orderC.id, new Date().toISOString());

  setCharge('ch_c', okCharge('pi_c'));
  const linkC = await admin.api.post('/api/admin/stripe-incidents/evt_h35_c_full/link', { orderId: orderC.id });
  check('6: beviset kan kopplas när Stripe svarar', linkC.status === 200 && linkC.body?.link?.verified === true,
    linkC.text);
  const reprocess = await admin.api.post('/api/admin/stripe-incidents/evt_h35_c_full/reprocess', {});
  check('6: omkörningen lyckas', reprocess.status === 200, reprocess.text);
  check('6: Premium återkallas av omkörningen', subscriptionOf(orderC.id)?.status === 'revoked',
    JSON.stringify(subscriptionOf(orderC.id)));
  check('6: orderns återbetalningsläge blir full', orderRow(orderC.id)?.refund_state === 'full',
    JSON.stringify(orderRow(orderC.id)));
  check('6: delåterbetalningsposten stängs', incidentOf('evt_h35_c_partial_manual')?.resolved_at !== null,
    JSON.stringify(incidentOf('evt_h35_c_partial_manual')));
  check('6: ordern får en notering som vid webhooken',
    String(orderRow(orderC.id)?.note ?? '').includes('manuell omkörning'), String(orderRow(orderC.id)?.note));
  check('6: avvikelsen stängs', incidentOf('evt_h35_c_full')?.resolved_at !== null,
    JSON.stringify(incidentOf('evt_h35_c_full')));

  const again = await admin.api.post('/api/admin/stripe-incidents/evt_h35_c_full/reprocess', {});
  check('6: en upprepad omkörning ger inget fel', again.status === 200, again.text);
  check('6: tillståndet är oförändrat', subscriptionOf(orderC.id)?.status === 'revoked'
    && orderRow(orderC.id)?.refund_state === 'full'
    && all('SELECT id FROM subscriptions WHERE reference = ?', `order:${orderC.id}`).length === 1);

  // ============ F4: äldre tvist utan outcome men med slutgiltig status
  const payerD = await newPayer('Gammal tvist');
  const orderD = await newOrder(payerD);
  setIntent('pi_d', okIntent('ch_d'));
  await payOrder({ id: 'evt_h35_d_paid', order: orderD, paymentIntent: 'pi_d' });
  const now = new Date().toISOString();
  write(`INSERT INTO payment_disputes
    (dispute_id, order_id, user_id, payment_intent, charge_id, amount_ore, currency, status, outcome, created_at, updated_at)
    VALUES ('dp_legacy', ?, ?, 'pi_d', 'ch_d', ?, 'sek', 'won', NULL, ?, ?)`,
  orderD.id, payerD.userId, orderD.amountOre, now, now);
  write(`INSERT INTO stripe_incidents (event_id, event_type, session_id, payment_reference, order_id, reason, received_at, status)
    VALUES ('evt_h35_legacy_disp', 'charge.dispute.closed', 'dp_legacy', 'pi_d', ?, 'DISPUTE_UNKNOWN_STATUS', ?, 'open')`,
  orderD.id, now);
  setCharge('ch_d', okCharge('pi_d'));
  const legacy = await admin.api.post('/api/admin/stripe-incidents/evt_h35_legacy_disp/reprocess', {});
  check('7: omkörning av äldre tvist lyckas', legacy.status === 200, legacy.text);
  check('7: en vunnen tvist utan outcome pausar inte Premium',
    subscriptionOf(orderD.id)?.status === 'active', JSON.stringify(subscriptionOf(orderD.id)));
  check('7: ordern visar vunnen tvist', orderRow(orderD.id)?.dispute_state === 'won',
    JSON.stringify(orderRow(orderD.id)));
  check('7: noteringen beskriver den vunna tvisten',
    String(orderRow(orderD.id)?.note ?? '').includes('Tvist vunnen'), String(orderRow(orderD.id)?.note));
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
