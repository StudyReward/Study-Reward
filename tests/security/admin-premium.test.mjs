#!/usr/bin/env node
// Regressionstest för H3.1: adminåtgärder för Premium via avvikelsesidan.
//
// Åtgärden får bara ändra appens Premium – aldrig betalningen hos Stripe, aldrig
// ordern och aldrig stänga ärendet. Testet prövar behörighet, barnläge,
// validering, idempotens, tillåtna övergångar och att ingen Stripe-begäran görs.
//
// All data ligger i en tillfällig datakatalog och alla webhooks signeras lokalt.
import http from 'node:http';
import crypto from 'node:crypto';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'adminpremium'].join('_');
const PASSWORD = 'Lösenord12345';

// Stripe-attrapp som bara räknar anrop. Administratörens åtgärder får aldrig
// leda hit: ingen återbetalning och ingen betalningsändring görs.
let stripeCalls = 0;
const stripeServer = http.createServer((req, res) => {
  stripeCalls += 1;
  res.writeHead(500, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: { message: 'ska inte anropas' } }));
});
const stripePort = await freePort();
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'adminpremium',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_SECRET_KEY: ['sk_test', 'lokal'].join('_'),
    STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
    // Rate limit är aktivt: testet använder bara tre konton, under
    // registreringsgränsen, och prövar åtgärdens egen gräns.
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
  return { api, userId: registered.result.body?.user?.id };
};

const paidOrder = async (account) => {
  const created = await account.api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  if (created.status !== 201) throw new Error(`ordern kunde inte skapas: ${created.text}`);
  const order = created.body.order;
  const paid = await sendWebhook({
    id: `evt_paid_${order.id}`,
    type: 'checkout.session.completed',
    data: {
      object: {
        id: `cs_${order.id}`,
        payment_status: 'paid',
        amount_total: order.amountOre,
        currency: 'sek',
        payment_intent: `pi_${order.id}`,
        metadata: { order_id: order.id, plan_id: order.planId },
      },
    },
  });
  if (paid.status !== 200) throw new Error(`betalningen kunde inte registreras: ${JSON.stringify(paid.body)}`);
  return order;
};

const insertIncident = ({ eventId, reason, orderId = null, receivedAt = new Date().toISOString() }) =>
  write(`INSERT INTO stripe_incidents
    (event_id, event_type, reason, received_at, order_id, amount_ore, currency, status)
    VALUES (?, 'charge.refunded', ?, ?, ?, 4900, 'sek', 'open')`,
  eventId, reason, receivedAt, orderId);

const act = (api, eventId, body) => api.post(
  `/api/admin/stripe-incidents/${encodeURIComponent(eventId)}/premium`, body,
);

const subscriptionOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);

try {
  // ------------------------------------------------------------ konton
  const admin = await newAccount('Administratören');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const adminMe = await admin.api.get('/api/auth/me');
  check('testkontot är administratör', adminMe.body?.user?.isAdmin === true, adminMe.text);

  const parent = await newAccount('Föräldern');
  const other = await newAccount('Andra föräldern');

  const order = await paidOrder(parent);
  const order2 = await paidOrder(other);
  check('första perioden är aktiv', subscriptionOf(order.id)?.status === 'active',
    JSON.stringify(subscriptionOf(order.id)));

  insertIncident({ eventId: 'evt_prem_1', reason: 'REFUND_WITHOUT_SUBSCRIPTION', orderId: order.id });
  insertIncident({ eventId: 'evt_prem_2', reason: 'DISPUTE_WITHOUT_SUBSCRIPTION', orderId: order2.id });
  insertIncident({ eventId: 'evt_prem_utan_order', reason: 'REFUND_UNKNOWN_ORDER' });

  // ------------------------------------------------------ behörigheter
  const anonymous = app.client();
  check('anonym får 401', (await act(anonymous, 'evt_prem_1', { action: 'revoke', reason: 'x' })).status === 401);

  const forbidden = await act(parent.api, 'evt_prem_1', { action: 'revoke', reason: 'Försök' });
  check('vanlig användare får 403', forbidden.status === 403 && forbidden.body?.error?.code === 'FORBIDDEN',
    forbidden.text);
  check('den nekade åtgärden ändrade ingenting', subscriptionOf(order.id)?.status === 'active');

  const child = (await parent.api.post('/api/parent/children', { name: 'Barnet', grade: 5 })).body?.child;
  check('barnprofil skapades', Boolean(child?.id));
  check('föräldern kan växla till barnläget',
    (await parent.api.post('/api/parent/active-child', { childId: child.id })).status === 200);
  const childAttempt = await act(parent.api, 'evt_prem_1', { action: 'revoke', reason: 'Försök' });
  check('barnläget får 403 CHILD_MODE',
    childAttempt.status === 403 && childAttempt.body?.error?.code === 'CHILD_MODE', childAttempt.text);
  check('föräldern kan växla tillbaka',
    (await parent.api.post('/api/parent/active-child', { childId: null, password: PASSWORD })).status === 200);

  // -------------------------------------------------------- validering
  const missing = await act(admin.api, 'evt_saknas', { action: 'revoke', reason: 'x' });
  check('okänd avvikelse ger 404', missing.status === 404 && missing.body?.error?.code === 'NO_INCIDENT', missing.text);
  const badAction = await act(admin.api, 'evt_prem_1', { action: 'delete', reason: 'x' });
  check('okänd åtgärd avvisas', badAction.status === 400 && badAction.body?.error?.code === 'BAD_ACTION', badAction.text);
  const noReason = await act(admin.api, 'evt_prem_1', { action: 'revoke' });
  check('åtgärd utan orsak avvisas',
    noReason.status === 400 && noReason.body?.error?.code === 'REASON_REQUIRED', noReason.text);
  const wrongSubscription = await act(admin.api, 'evt_prem_1', {
    action: 'revoke', reason: 'Fel period', subscriptionId: subscriptionOf(order2.id)?.id,
  });
  check('fel period avvisas',
    wrongSubscription.status === 409 && wrongSubscription.body?.error?.code === 'SUBSCRIPTION_MISMATCH',
    wrongSubscription.text);
  const noSubscription = await act(admin.api, 'evt_prem_utan_order', { action: 'revoke', reason: 'x' });
  check('avvikelse utan period avvisas',
    noSubscription.status === 409 && noSubscription.body?.error?.code === 'NO_SUBSCRIPTION', noSubscription.text);
  check('inga av dessa försök ändrade perioden', subscriptionOf(order.id)?.status === 'active');
  check('historiken är tom innan en riktig åtgärd',
    all("SELECT * FROM stripe_incident_events WHERE event_id = 'evt_prem_1'").length === 0);

  // ------------------------------------------------- detaljen visar perioden
  const detail = await admin.api.get('/api/admin/stripe-incidents/evt_prem_1');
  check('detaljen visar periodens status',
    detail.body?.incident?.subscription?.status === 'active', JSON.stringify(detail.body?.incident?.subscription));
  check('detaljen visar periodens id',
    detail.body?.incident?.subscription?.id === subscriptionOf(order.id)?.id);

  // ---------------------------------------------------- återkalla Premium
  const revoked = await act(admin.api, 'evt_prem_1', {
    action: 'revoke', reason: 'Kunden har fått pengarna tillbaka utanför Stripe.', subscriptionId: subscriptionOf(order.id)?.id,
  });
  check('återkallelsen lyckas', revoked.status === 200, revoked.text);
  check('perioden är återkallad', subscriptionOf(order.id)?.status === 'revoked',
    JSON.stringify(subscriptionOf(order.id)));
  check('kunden har inte längre Premium',
    (await parent.api.get('/api/subscription')).body?.subscription?.premium === false);
  check('svaret anger ny status', revoked.body?.premium?.status === 'revoked' && revoked.body?.premium?.already === false,
    JSON.stringify(revoked.body?.premium));
  check('orsaken sparas på perioden',
    String(subscriptionOf(order.id)?.status_note || '').includes('pengarna tillbaka'),
    String(subscriptionOf(order.id)?.status_note));
  check('anteckningen binder åtgärden till ärendet',
    String(subscriptionOf(order.id)?.status_note || '').includes('evt_prem_1'),
    String(subscriptionOf(order.id)?.status_note));

  const stored = one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_prem_1'");
  check('ärendet är fortfarande öppet', stored?.status === 'open' && stored?.resolved_at === null,
    JSON.stringify(stored));

  const audit = all("SELECT * FROM stripe_incident_events WHERE event_id = 'evt_prem_1'");
  check('en granskningsrad skrevs', audit.length === 1, JSON.stringify(audit));
  check('åtgärden namnges', audit[0]?.action === 'premium-revoke', JSON.stringify(audit[0]));
  check('övergången sparas', audit[0]?.from_status === 'active' && audit[0]?.to_status === 'revoked',
    JSON.stringify(audit[0]));
  check('utföraren sparas', audit[0]?.actor_user_id === admin.userId, JSON.stringify(audit[0]));
  check('historiken returneras av API:t',
    revoked.body?.history?.length === 1 && revoked.body.history[0].action === 'premium-revoke');

  check('ordern är orörd', one('SELECT status, refund_state FROM payment_orders WHERE id = ?', order.id)?.status === 'paid'
    && one('SELECT refund_state FROM payment_orders WHERE id = ?', order.id)?.refund_state === 'none');
  check('ingen Stripe-begäran gjordes', stripeCalls === 0, String(stripeCalls));

  // --------------------------------------------------------- idempotens
  const again = await act(admin.api, 'evt_prem_1', { action: 'revoke', reason: 'Samma igen' });
  check('samma åtgärd en gång till ger 200', again.status === 200, again.text);
  check('svaret markerar att inget ändrades', again.body?.premium?.already === true, JSON.stringify(again.body?.premium));
  check('ingen ny granskningsrad skrevs',
    all("SELECT * FROM stripe_incident_events WHERE event_id = 'evt_prem_1'").length === 1);
  check('perioden är fortfarande återkallad', subscriptionOf(order.id)?.status === 'revoked');

  const resumeRevoked = await act(admin.api, 'evt_prem_1', { action: 'resume', reason: 'Försök återaktivera' });
  check('återuppta en återkallad period avvisas',
    resumeRevoked.status === 409 && resumeRevoked.body?.error?.code === 'INVALID_TRANSITION', resumeRevoked.text);
  check('perioden förblir återkallad', subscriptionOf(order.id)?.status === 'revoked');
  check('inga Stripe-anrop efter alla försök', stripeCalls === 0, String(stripeCalls));

  // ---------------------------------------------------- pausa och återuppta
  const paused = await act(admin.api, 'evt_prem_2', { action: 'pause', reason: 'Utredning pågår' });
  check('pausningen lyckas', paused.status === 200, paused.text);
  check('perioden är pausad', subscriptionOf(order2.id)?.status === 'paused');
  check('kunden har inte Premium medan perioden är pausad',
    (await other.api.get('/api/subscription')).body?.subscription?.premium === false);
  const resumed = await act(admin.api, 'evt_prem_2', {
    action: 'resume', reason: 'Utredningen visade att betalningen var korrekt', subscriptionId: subscriptionOf(order2.id)?.id,
  });
  check('återupptagandet lyckas', resumed.status === 200, resumed.text);
  check('perioden är aktiv igen', subscriptionOf(order2.id)?.status === 'active');
  check('kunden har Premium igen',
    (await other.api.get('/api/subscription')).body?.subscription?.premium === true);
  const audit2 = all("SELECT * FROM stripe_incident_events WHERE event_id = 'evt_prem_2' ORDER BY created_at, id");
  check('båda åtgärderna finns i historiken',
    audit2.map((row) => row.action).join(',') === 'premium-pause,premium-resume', JSON.stringify(audit2));
  check('ärende 2 är fortfarande öppet',
    one("SELECT status FROM stripe_incidents WHERE event_id = 'evt_prem_2'")?.status === 'open');
  check('ordern är orörd även här',
    one('SELECT status FROM payment_orders WHERE id = ?', order2.id)?.status === 'paid');
  check('fortfarande inga Stripe-anrop', stripeCalls === 0, String(stripeCalls));

  // ------------------------------------------------------ rate limit finns
  let limited = null;
  for (let i = 0; i < 40 && !limited; i++) {
    const response = await act(admin.api, 'evt_prem_2', { action: 'resume', reason: `Massåtgärd ${i}` });
    if (response.status === 429) limited = response;
  }
  check('åtgärden har rate limit', Boolean(limited), 'ingen 429 inom 40 anrop');
  check('rate limit svarar med RATE_LIMITED',
    limited?.body?.error?.code === 'RATE_LIMITED', JSON.stringify(limited?.body));
  check('rate limit ändrade inte perioden', subscriptionOf(order2.id)?.status === 'active');

  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
