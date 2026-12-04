#!/usr/bin/env node
// Regressionstest för STEG 2: Stripe-webhookens belopps- och valutakontroll.
//
// En betalning får bara aktivera Premium när händelsen innehåller ett giltigt
// heltalsbelopp i SEK som täcker ordern. Saknas beloppet svarar webhooken 500 så
// att Stripe levererar händelsen igen – utan att något aktiveras. Fel valuta och
// för lågt belopp noteras på ordern för granskning. Allt körs mot en lokal
// Stripe-attrapp och en tillfällig DATA_DIR.
import http from 'node:http';
import crypto from 'node:crypto';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'belopp'].join('_');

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
        const id = `cs_belopp_${counter}`;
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
const app = await startServer({
  label: 'belopp',
  env: {
    STRIPE_SECRET_KEY: ['sk_test', 'belopp'].join('_'),
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_API_BASE: stripe.base,
    APP_ORIGIN: 'http://localhost:3000',
  },
});

const sendWebhook = async (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
  const response = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${timestamp},v1=${signature}` },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};

/** Bygger en betald checkout-händelse. `amount` och `currency` styr kontrollerna. */
const event = (order, sessionId, { amount, currency = 'sek', type = 'checkout.session.completed' } = {}) => {
  const object = {
    id: sessionId,
    object: 'checkout.session',
    payment_status: 'paid',
    payment_intent: `pi_${sessionId}`,
    metadata: { order_id: order.id, plan_id: order.planId },
  };
  if (amount !== undefined) object.amount_total = amount;
  if (currency !== undefined) object.currency = currency;
  return { id: `evt_${crypto.randomBytes(4).toString('hex')}`, type, data: { object } };
};

const subscriptionCount = (userId) => {
  const db = app.openDb();
  try {
    return db.prepare('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?').get(userId).n;
  } finally {
    db.close();
  }
};

const orderRow = (orderId) => {
  const db = app.openDb();
  try {
    return db.prepare('SELECT status, note FROM payment_orders WHERE id = ?').get(orderId) ?? null;
  } finally {
    db.close();
  }
};

const emails = [];

const newPayerOrder = async () => {
  const api = app.client();
  const registered = await app.register({ client: api, name: 'Beloppstest' });
  emails.push(registered.payload.email);
  const checkout = await api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  return {
    api,
    userId: registered.result.body?.user?.id,
    order: checkout.body?.order,
    sessionId: checkout.body?.sessionId,
  };
};

try {
  // --- Saknat belopp: ingen aktivering, 500 så Stripe levererar om ---------
  {
    const payer = await newPayerOrder();
    const response = await sendWebhook(event(payer.order, payer.sessionId, { amount: undefined }));
    check('saknat belopp ger 500 med retry-kod',
      response.status === 500 && response.body?.error?.code === 'WEBHOOK_RETRY', JSON.stringify(response.body));
    check('saknat belopp aktiverar ingen prenumeration', subscriptionCount(payer.userId) === 0);
    check('ordern är kvar som väntande efter saknat belopp', orderRow(payer.order.id)?.status === 'pending');

    // Stripes omleverans har nu ett fullständigt belopp.
    const retry = await sendWebhook(event(payer.order, payer.sessionId, { amount: payer.order.amountOre }));
    check('omleverans med giltigt belopp aktiverar', retry.status === 200 && subscriptionCount(payer.userId) === 1);
    check('ordern är betald efter omleveransen', orderRow(payer.order.id)?.status === 'paid');

    const before = (await payer.api.get('/api/subscription')).body?.subscription?.daysLeft;
    const duplicate = await sendWebhook(event(payer.order, payer.sessionId, { amount: payer.order.amountOre }));
    const after = (await payer.api.get('/api/subscription')).body?.subscription?.daysLeft;
    check('dubbel leverans ger ingen ny period',
      duplicate.status === 200 && subscriptionCount(payer.userId) === 1 && before === after,
      JSON.stringify({ before, after }));
  }

  // --- amount_total är null ----------------------------------------------
  {
    const payer = await newPayerOrder();
    const response = await sendWebhook(event(payer.order, payer.sessionId, { amount: null }));
    check('null som belopp ger 500',
      response.status === 500 && response.body?.error?.code === 'WEBHOOK_RETRY', JSON.stringify(response.body));
    check('null som belopp aktiverar inget', subscriptionCount(payer.userId) === 0);
  }

  // --- amount_total är inte ett heltal -----------------------------------
  {
    const payer = await newPayerOrder();
    const response = await sendWebhook(event(payer.order, payer.sessionId, { amount: '4900' }));
    check('belopp som sträng ger 500',
      response.status === 500 && response.body?.error?.code === 'WEBHOOK_RETRY', JSON.stringify(response.body));
    check('belopp som sträng aktiverar inget', subscriptionCount(payer.userId) === 0);
  }

  // --- För lågt belopp ----------------------------------------------------
  {
    const payer = await newPayerOrder();
    const response = await sendWebhook(event(payer.order, payer.sessionId, { amount: 100 }));
    const row = orderRow(payer.order.id);
    check('för lågt belopp accepteras men aktiverar inte', response.status === 200 && subscriptionCount(payer.userId) === 0,
      JSON.stringify(response.body));
    check('ordern förblir väntande vid för lågt belopp', row?.status === 'pending', JSON.stringify(row));
    check('noteringen förklarar beloppsavvikelsen', String(row?.note ?? '').includes('understiger'), JSON.stringify(row?.note));
  }

  // --- Fel valuta ---------------------------------------------------------
  {
    const payer = await newPayerOrder();
    const response = await sendWebhook(event(payer.order, payer.sessionId, { amount: payer.order.amountOre, currency: 'eur' }));
    const row = orderRow(payer.order.id);
    check('fel valuta aktiverar inte', response.status === 200 && subscriptionCount(payer.userId) === 0,
      JSON.stringify(response.body));
    check('ordern förblir väntande vid fel valuta', row?.status === 'pending', JSON.stringify(row));
    check('noteringen förklarar valutavvikelsen', String(row?.note ?? '').includes('Valutan'), JSON.stringify(row?.note));
  }

  // --- Korrekt belopp och valuta -----------------------------------------
  {
    const payer = await newPayerOrder();
    const response = await sendWebhook(event(payer.order, payer.sessionId, { amount: payer.order.amountOre }));
    const subscription = (await payer.api.get('/api/subscription')).body?.subscription;
    check('korrekt belopp och valuta aktiverar', response.status === 200 && subscriptionCount(payer.userId) === 1);
    check('perioden är en månad', subscription?.premium === true
      && subscription?.daysLeft >= 27 && subscription?.daysLeft <= 32, JSON.stringify(subscription));
  }

  // --- Loggen får inte innehålla kontouppgifter --------------------------
  const log = app.log();
  check('loggen innehåller inga e-postadresser',
    emails.length > 0 && emails.every((email) => !log.includes(email)),
    log.slice(-600));
  check('loggen namnger händelsetypen vid avvikelsen', /Stripe-webhook checkout\.session\.completed/.test(log),
    log.slice(-600));
} finally {
  await app.stop();
  await stripe.close();
}

process.exit(summary() === 0 ? 0 : 1);
