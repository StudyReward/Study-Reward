#!/usr/bin/env node
// Regressionstest för H3.2 (Y-10): en pausad period som redan gått ut får inte
// återupptas. Admin-API:t ska svara 409 med ett tydligt fel, statusen ska vara
// kvar som paused, ingen subscription.resumed ska köas/skickas och
// granskningshistoriken ska visa det faktiska utfallet. En period som
// fortfarande gäller ska kunna återupptas normalt.
import http from 'node:http';
import crypto from 'node:crypto';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h32_resume'].join('_');
const PASSWORD = 'Lösenord12345';

const messages = [];
const svixServer = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    const pathname = new URL(req.url || '/', 'http://localhost').pathname;
    if (req.method === 'POST' && pathname === '/api/v1/app') {
      send(200, { id: 'app_resume', name: 'StudyReward', uid: 'studyreward_resume' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let parsed = {};
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      messages.push({ eventType: parsed.eventType, subscriptionId: parsed.payload?.subscription?.id });
      send(200, { id: `msg_${messages.length}`, eventType: parsed.eventType, payload: parsed.payload, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'h32-resume',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    SVIX_API_KEY: 'test_key',
    SVIX_SERVER_URL: `http://127.0.0.1:${svixPort}`,
    OUTBOX_RETRY_BASE_MS: '150',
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
const waitFor = async (predicate, timeoutMs = 6000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return false;
};

try {
  // Kunden skapar och betalar ordern. Admin är ett eget konto: en
  // administratör har redan Premium via adminrollen och kan inte checka ut.
  const customerReg = await app.register({ client: app.client(), name: 'Resumekund', password: PASSWORD });
  const customerApi = customerReg.api;
  const created = await customerApi.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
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
  check('ordern betalades', paid.status === 200, JSON.stringify(paid.body));
  const subscription = one('SELECT * FROM subscriptions WHERE reference = ?', `order:${order.id}`);
  check('perioden skapades', Boolean(subscription?.id), JSON.stringify(subscription));

  write(`INSERT INTO stripe_incidents
    (event_id, event_type, reason, received_at, order_id, amount_ore, currency, status)
    VALUES ('evt_resume_1', 'charge.refunded', 'PARTIAL_REFUND_MANUAL', ?, ?, 4900, 'sek', 'open')`,
  new Date().toISOString(), order.id);

  // Gör perioden pausad och utgången, som efter en lång tvist.
  write("UPDATE subscriptions SET status = 'paused', status_updated_at = ? WHERE id = ?",
    new Date(Date.now() - 86_400_000).toISOString(), subscription.id);
  write('UPDATE subscriptions SET expires_at = ? WHERE id = ?',
    new Date(Date.now() - 3_600_000).toISOString(), subscription.id);

  const registered = await app.register({ client: app.client(), name: 'Resumeadmin', password: PASSWORD });
  const admin = registered.result.body.user;
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.id);
  const api = registered.api;

  const resume = (reason) => api.post(
    '/api/admin/stripe-incidents/evt_resume_1/premium', { action: 'resume', reason },
  );
  const refused = await resume('Kunden hörde av sig');
  check('utgången pausad period avvisas med 409', refused.status === 409, JSON.stringify(refused.body));
  check('felet är SUBSCRIPTION_EXPIRED', refused.body?.error?.code === 'SUBSCRIPTION_EXPIRED',
    JSON.stringify(refused.body));
  check('perioden är fortfarande paused',
    one('SELECT status FROM subscriptions WHERE id = ?', subscription.id)?.status === 'paused');
  check('ingen subscription.resumed köades',
    one("SELECT COUNT(*) AS n FROM webhook_outbox WHERE subscription_id = ? AND event_type = 'subscription.resumed'",
      subscription.id)?.n === 0);
  await new Promise((resolve) => setTimeout(resolve, 300));
  check('ingen subscription.resumed skickades',
    !messages.some((message) => message.subscriptionId === subscription.id
      && message.eventType === 'subscription.resumed'),
    JSON.stringify(messages));

  const rejection = one(`SELECT action, from_status, to_status FROM stripe_incident_events
    WHERE event_id = 'evt_resume_1' ORDER BY created_at DESC, id DESC LIMIT 1`);
  check('avvisningen sparas i historiken', rejection?.action === 'premium-resume-rejected',
    JSON.stringify(rejection));
  check('historiken visar paused till paused',
    rejection?.from_status === 'paused' && rejection?.to_status === 'paused', JSON.stringify(rejection));

  // ------------------------------------- en period som gäller får återupptas
  write('UPDATE subscriptions SET expires_at = ? WHERE id = ?',
    new Date(Date.now() + 7 * 86_400_000).toISOString(), subscription.id);
  const accepted = await resume('Perioden gäller fortfarande');
  check('giltig pausad period återupptas', accepted.status === 200, JSON.stringify(accepted.body));
  check('perioden är active',
    one('SELECT status FROM subscriptions WHERE id = ?', subscription.id)?.status === 'active');
  check('subscription.resumed köades',
    one("SELECT COUNT(*) AS n FROM webhook_outbox WHERE subscription_id = ? AND event_type = 'subscription.resumed'",
      subscription.id)?.n === 1);
  check('subscription.resumed levererades',
    await waitFor(() => messages.some((message) => message.subscriptionId === subscription.id
      && message.eventType === 'subscription.resumed')), JSON.stringify(messages));
  const acceptance = one(`SELECT action, from_status, to_status FROM stripe_incident_events
    WHERE event_id = 'evt_resume_1' AND action = 'premium-resume'
    ORDER BY created_at DESC, id DESC LIMIT 1`);
  check('den lyckade åtgärden sparas i historiken',
    acceptance?.from_status === 'paused' && acceptance?.to_status === 'active', JSON.stringify(acceptance));
  check('alla historikrader finns kvar', all("SELECT action FROM stripe_incident_events WHERE event_id = 'evt_resume_1'").length === 2);
} finally {
  await app.stop();
  await new Promise((resolve) => svixServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
