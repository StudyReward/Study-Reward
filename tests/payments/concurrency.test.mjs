#!/usr/bin/env node
// Regressionstest för STEG 4: samtidiga betalningshändelser.
//
// Driftsmodellen är **en serverprocess per datakatalog** (se README), så testet
// med två processer bevisar inte att flerprocessdrift stöds. Det bevisar att en
// låssituation aldrig tappar en betalning och aldrig ger dubbel Premium: en
// webhook som möter ett lås svarar 500 och levereras om av Stripe, och varje
// order aktiveras högst en gång.
import http from 'node:http';
import crypto from 'node:crypto';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'samtidig'].join('_');

async function startFakeStripe() {
  const sessions = new Map();
  let counter = 0;
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const send = (status, data) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
      };
      if (req.method === 'POST' && req.url === '/v1/checkout/sessions') {
        const form = new URLSearchParams(body);
        counter += 1;
        const id = `cs_samtidig_${counter}`;
        const session = {
          id,
          url: `https://checkout.test/${id}`,
          payment_status: 'unpaid',
          amount_total: Number(form.get('line_items[0][price_data][unit_amount]') ?? 0),
          currency: form.get('line_items[0][price_data][currency]') ?? 'sek',
          client_reference_id: form.get('client_reference_id') ?? null,
          metadata: {
            user_id: form.get('metadata[user_id]'),
            plan_id: form.get('metadata[plan_id]'),
            order_id: form.get('metadata[order_id]'),
          },
        };
        sessions.set(id, session);
        send(200, session);
        return;
      }
      const match = /^\/v1\/checkout\/sessions\/([A-Za-z0-9_]+)$/.exec(req.url || '');
      if (req.method === 'GET' && match) {
        const session = sessions.get(match[1]);
        if (!session) { send(404, { error: { message: 'No such session' } }); return; }
        send(200, { ...session, payment_status: 'paid', payment_intent: `pi_${session.id}` });
        return;
      }
      send(404, { error: { message: 'Not found' } });
    });
  });
  const port = await freePort();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  return { base: `http://127.0.0.1:${port}/v1`, close: () => new Promise((resolve) => server.close(resolve)) };
}

const stripe = await startFakeStripe();
const env = {
  STRIPE_SECRET_KEY: ['sk_test', 'samtidig'].join('_'),
  STRIPE_WEBHOOK_SECRET: SECRET,
  STRIPE_API_BASE: stripe.base,
  APP_ORIGIN: 'http://localhost:3000',
};
const app = await startServer({ label: 'samtidig', env });

const sendWebhook = async (base, event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
  const response = await fetch(`${base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${timestamp},v1=${signature}` },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};

const paidEvent = (order, sessionId) => ({
  id: `evt_${crypto.randomBytes(4).toString('hex')}`,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: sessionId,
      object: 'checkout.session',
      payment_status: 'paid',
      payment_intent: `pi_${sessionId}`,
      amount_total: order.amountOre,
      currency: 'sek',
      metadata: { order_id: order.id, plan_id: order.planId },
    },
  },
});

const subscriptionCount = (userId) => {
  const db = app.openDb();
  try {
    return db.prepare('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?').get(userId).n;
  } finally {
    db.close();
  }
};

const orderStatus = (orderId) => {
  const db = app.openDb();
  try {
    return db.prepare('SELECT status FROM payment_orders WHERE id = ?').get(orderId)?.status ?? null;
  } finally {
    db.close();
  }
};

const newPayerOrder = async () => {
  const api = app.client();
  const registered = await app.register({ client: api, name: 'Samtidig' });
  const checkout = await api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  return { api, userId: registered.result.body?.user?.id, order: checkout.body?.order, sessionId: checkout.body?.sessionId };
};

let second = null;

try {
  // --- Sex identiska webhooks samtidigt mot samma process ----------------
  {
    const payer = await newPayerOrder();
    const event = paidEvent(payer.order, payer.sessionId);
    const responses = await Promise.all(Array.from({ length: 6 }, () => sendWebhook(app.base, event)));
    check('sex samtidiga webhooks svarar alla 200',
      responses.every((response) => response.status === 200),
      JSON.stringify(responses.map((response) => response.status)));
    check('sex samtidiga webhooks ger exakt en prenumeration', subscriptionCount(payer.userId) === 1);
    check('ordern är betald', orderStatus(payer.order.id) === 'paid');
  }

  // --- Webhook och confirmCheckout samtidigt -----------------------------
  {
    const payer = await newPayerOrder();
    const [webhook, confirm] = await Promise.all([
      sendWebhook(app.base, paidEvent(payer.order, payer.sessionId)),
      payer.api.post('/api/subscription/confirm', { sessionId: payer.sessionId }),
    ]);
    const subscription = (await payer.api.get('/api/subscription')).body?.subscription;
    check('webhook och confirm samtidigt svarar båda utan fel',
      webhook.status === 200 && confirm.status === 200,
      JSON.stringify({ webhook: webhook.status, confirm: confirm.status }));
    check('webhook och confirm ger exakt en prenumeration', subscriptionCount(payer.userId) === 1);
    check('perioden fördubblas inte', subscription?.daysLeft >= 27 && subscription?.daysLeft <= 32,
      JSON.stringify(subscription));
  }

  // --- Två serverprocesser mot samma databas -----------------------------
  // Stöds inte som driftsmodell (se README). Invarianten som prövas är att en
  // låssituation varken tappar betalningen eller ger dubbel aktivering.
  {
    second = await startServer({ label: 'samtidig-b', dataDir: app.dataDir, cleanup: false, env });
    const payer = await newPayerOrder();
    const event = paidEvent(payer.order, payer.sessionId);
    const [fromA, fromB] = await Promise.all([
      sendWebhook(app.base, event),
      sendWebhook(second.base, event),
    ]);
    check('två processer: svaren är 200 eller retrybara 500',
      [fromA.status, fromB.status].every((status) => status === 200 || status === 500),
      JSON.stringify({ fromA: fromA.status, fromB: fromB.status }));
    check('två processer: minst en leverans lyckas', fromA.status === 200 || fromB.status === 200);
    check('två processer: exakt en prenumeration', subscriptionCount(payer.userId) === 1);
    check('två processer: ordern är betald', orderStatus(payer.order.id) === 'paid');

    // Stripes omleverans till den process som fick 500 ska inte ge extra period.
    if (fromA.status === 500) await sendWebhook(app.base, event);
    if (fromB.status === 500) await sendWebhook(second.base, event);
    check('omleverans efter lås ger fortfarande en prenumeration', subscriptionCount(payer.userId) === 1);
    check('omleverans efter lås ändrar inte ordern', orderStatus(payer.order.id) === 'paid');
  }
} finally {
  if (second) await second.stop();
  await app.stop();
  await stripe.close();
}

process.exit(summary() === 0 ? 0 : 1);
