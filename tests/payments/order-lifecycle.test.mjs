#!/usr/bin/env node
// Regressionstest för H2: hela orderlivscykeln för Stripe utan riktiga
// betalningar. Alla Stripe-anrop går mot en lokal attrapp (STRIPE_API_BASE) och
// alla webhooks signeras med ett testhemligt värde.
//
// Skyddar framför allt tre saker:
//   1. en ny Checkout avbryter inte tidigare väntande ordrar,
//   2. en sen betalning (efter avbrott eller utgång) ger ändå Premium,
//   3. dubblerade händelser ger aldrig dubbel prenumeration.
//
// Varje scenario använder ett eget konto, eftersom ett Premium-konto enligt
// affärsreglerna inte får starta en ny Checkout.
import http from 'node:http';
import crypto from 'node:crypto';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const WEBHOOK_SECRET = ['whsec', 'test_ordrar'].join('_');

// ------------------------------------------------------------ Stripe-attrapp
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
        const id = `cs_test_${counter}`;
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
        // Kunden har genomfört betalningen när appen frågar.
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
  label: 'h2',
  env: {
    STRIPE_SECRET_KEY: ['sk_test', 'ordrar'].join('_'),
    STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET,
    STRIPE_API_BASE: stripe.base,
    APP_ORIGIN: 'http://localhost:3000',
  },
});

const signed = (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', WEBHOOK_SECRET).update(`${timestamp}.${body}`).digest('hex');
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

const paidEvent = (order, sessionId, { amount = order.amountOre, type = 'checkout.session.completed' } = {}) => ({
  id: `evt_${crypto.randomBytes(4).toString('hex')}`,
  type,
  data: {
    object: {
      id: sessionId,
      object: 'checkout.session',
      payment_status: 'paid',
      payment_intent: `pi_${sessionId}`,
      amount_total: amount,
      currency: 'sek',
      metadata: { order_id: order.id, plan_id: order.planId },
    },
  },
});

const orderStatus = async (api, orderId) => {
  const result = await api.get('/api/subscription/orders');
  return (result.body?.orders ?? []).find((order) => order.id === orderId) ?? null;
};

const subscriptionCount = (userId) => {
  const db = app.openDb();
  try {
    return db.prepare('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?').get(userId).n;
  } finally {
    db.close();
  }
};

/** Ett eget konto per scenario, så att Premium-regeln inte blandas in. */
const newPayer = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name });
  return { api, userId: registered.result.body?.user?.id, registered };
};

try {
  // --- 1. Två köp i följd: den första ordern får inte avbrytas ------------
  const payerA = await newPayer('Betalare A');
  check('konto kan registreras', payerA.registered.result.status === 201, payerA.registered.result.text);

  const first = await payerA.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  check('första checkout skapas', first.status === 200 && Boolean(first.body?.sessionId), first.text);
  const order1 = first.body.order;

  const second = await payerA.api.post('/api/subscription/checkout', { planId: '3m', method: 'card' });
  check('andra checkout skapas', second.status === 200 && Boolean(second.body?.sessionId), second.text);
  const order2 = second.body.order;

  const pending1 = await orderStatus(payerA.api, order1.id);
  check('den äldre ordern är fortfarande väntande efter ett nytt köp', pending1?.status === 'pending',
    JSON.stringify(pending1));
  check('den nya ordern är väntande', (await orderStatus(payerA.api, order2.id))?.status === 'pending');

  // --- 2. Sen betalning av den äldre sessionen ger Premium ----------------
  const late = await sendWebhook(paidEvent(order1, first.body.sessionId));
  check('webhook för den äldre sessionen accepteras', late.status === 200, JSON.stringify(late.body));

  const afterLate = await payerA.api.get('/api/subscription');
  check('kunden får Premium även om en nyare order skapades först',
    afterLate.body?.subscription?.premium === true, afterLate.text);
  check('perioden är en månad', afterLate.body?.subscription?.daysLeft >= 27
    && afterLate.body?.subscription?.daysLeft <= 32, JSON.stringify(afterLate.body?.subscription));
  check('ordern är betald', (await orderStatus(payerA.api, order1.id))?.status === 'paid');
  check('endast en prenumeration skapades', subscriptionCount(payerA.userId) === 1);

  // --- 3. Dubblerad händelse ger ingen dubbel prenumeration ----------------
  const duplicate = await sendWebhook(paidEvent(order1, first.body.sessionId));
  check('dubblerad webhook accepteras', duplicate.status === 200);
  check('dubblerad händelse ger fortfarande en prenumeration', subscriptionCount(payerA.userId) === 1);
  const afterDuplicate = await payerA.api.get('/api/subscription');
  check('dubblerad händelse förlänger inte perioden',
    afterDuplicate.body?.subscription?.daysLeft === afterLate.body?.subscription?.daysLeft,
    `${afterDuplicate.body?.subscription?.daysLeft} mot ${afterLate.body?.subscription?.daysLeft}`);

  // --- 4. Den andra ordern kan också betalas och förlänger perioden -------
  const paidSecond = await sendWebhook(paidEvent(order2, second.body.sessionId));
  check('den andra ordern kan betalas', paidSecond.status === 200);
  const afterSecond = await payerA.api.get('/api/subscription');
  check('den andra betalningen förlänger perioden', afterSecond.body?.subscription?.daysLeft > 110,
    JSON.stringify(afterSecond.body?.subscription));
  check('två betalningar ger två prenumerationer', subscriptionCount(payerA.userId) === 2);
  check('den andra ordern är betald', (await orderStatus(payerA.api, order2.id))?.status === 'paid');

  // --- 5. Avbruten order som ändå betalas ger Premium ---------------------
  const payerB = await newPayer('Betalare B');
  const third = await payerB.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  check('checkout för avbrottsscenariot skapas', third.status === 200, third.text);
  const order3 = third.body.order;
  const cancelled = await payerB.api.post(`/api/subscription/orders/${order3.id}/cancel`);
  check('kunden kan avbryta en väntande order', cancelled.status === 200
    && cancelled.body?.order?.status === 'cancelled', cancelled.text);

  const afterCancelPay = await sendWebhook(paidEvent(order3, third.body.sessionId));
  check('betalning av en avbruten order accepteras', afterCancelPay.status === 200);
  check('avbruten men betald order blir betald', (await orderStatus(payerB.api, order3.id))?.status === 'paid');
  check('avbruten men betald order ger Premium', subscriptionCount(payerB.userId) === 1);
  const afterCancelSubscription = await payerB.api.get('/api/subscription');
  check('avbruten men betald order ger en aktiv period',
    afterCancelSubscription.body?.subscription?.premium === true, afterCancelSubscription.text);

  // --- 6. Utgången order kan fortfarande betalas --------------------------
  const payerC = await newPayer('Betalare C');
  const fourth = await payerC.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  check('checkout för utgångsscenariot skapas', fourth.status === 200, fourth.text);
  const order4 = fourth.body.order;
  {
    const db = app.openDb();
    try {
      db.prepare('UPDATE payment_orders SET expires_at = ? WHERE id = ?')
        .run(new Date(Date.now() - 86_400_000).toISOString(), order4.id);
    } finally {
      db.close();
    }
  }
  const expiredList = await orderStatus(payerC.api, order4.id);
  check('en order vars tid gått ut visas som utgången', expiredList?.status === 'expired', JSON.stringify(expiredList));

  const payExpired = await sendWebhook(paidEvent(order4, fourth.body.sessionId));
  check('sen betalning av en utgången order accepteras', payExpired.status === 200);
  check('utgången men betald order blir betald', (await orderStatus(payerC.api, order4.id))?.status === 'paid');
  check('utgången men betald order ger Premium', subscriptionCount(payerC.userId) === 1);

  // --- 7. Stripe-meddelanden om utgång och misslyckande -------------------
  const payerD = await newPayer('Betalare D');
  const fifth = await payerD.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  const order5 = fifth.body.order;
  const expiredEvent = await sendWebhook({
    id: 'evt_expired', type: 'checkout.session.expired',
    data: { object: { id: fifth.body.sessionId, payment_status: 'unpaid', metadata: { order_id: order5.id } } },
  });
  check('checkout.session.expired accepteras', expiredEvent.status === 200);
  check('utgången session markerar ordern som utgången',
    (await orderStatus(payerD.api, order5.id))?.status === 'expired');
  check('utgången session aktiverar inget', subscriptionCount(payerD.userId) === 0);

  const payerE = await newPayer('Betalare E');
  const sixth = await payerE.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  const order6 = sixth.body.order;
  const failedEvent = await sendWebhook({
    id: 'evt_failed', type: 'checkout.session.async_payment_failed',
    data: { object: { id: sixth.body.sessionId, payment_status: 'unpaid', metadata: { order_id: order6.id } } },
  });
  check('checkout.session.async_payment_failed accepteras', failedEvent.status === 200);
  const failedOrder = await orderStatus(payerE.api, order6.id);
  check('misslyckad betalning markerar ordern som misslyckad', failedOrder?.status === 'failed',
    JSON.stringify(failedOrder));
  check('misslyckad betalning aktiverar inget', subscriptionCount(payerE.userId) === 0);

  // --- 8. Fel belopp aktiverar inte ---------------------------------------
  const payerF = await newPayer('Betalare F');
  const seventh = await payerF.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  const order7 = seventh.body.order;
  const cheap = await sendWebhook(paidEvent(order7, seventh.body.sessionId, { amount: 100 }));
  check('webhook med för lågt belopp accepteras men ignoreras', cheap.status === 200);
  const afterCheap = await orderStatus(payerF.api, order7.id);
  check('ordern förblir väntande vid fel belopp', afterCheap?.status === 'pending', JSON.stringify(afterCheap));
  check('noteringen förklarar beloppsavvikelsen', String(afterCheap?.note ?? '').includes('understiger'),
    JSON.stringify(afterCheap?.note));
  check('fel belopp aktiverar inget', subscriptionCount(payerF.userId) === 0);

  // --- 9. Ogiltig signatur rör ingenting ----------------------------------
  const forged = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': 't=1,v1=deadbeef' },
    body: JSON.stringify(paidEvent(order7, seventh.body.sessionId)),
  });
  check('webhook med fel signatur avvisas', forged.status === 400, `${forged.status}`);
  check('ordern påverkas inte av en förfalskad händelse',
    (await orderStatus(payerF.api, order7.id))?.status === 'pending');
  check('förfalskad händelse aktiverar inget', subscriptionCount(payerF.userId) === 0);

  // --- 10. Confirm-flödet är idempotent ----------------------------------
  const payerG = await newPayer('Betalare G');
  const eighth = await payerG.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  const order8 = eighth.body.order;
  const confirmed = await payerG.api.post('/api/subscription/confirm', { sessionId: eighth.body.sessionId });
  check('confirm aktiverar betalningen', confirmed.status === 200 && confirmed.body?.paid === true, confirmed.text);
  check('ordern är betald efter confirm', (await orderStatus(payerG.api, order8.id))?.status === 'paid');
  check('confirm ger en prenumeration', subscriptionCount(payerG.userId) === 1);

  const confirmedAgain = await payerG.api.post('/api/subscription/confirm', { sessionId: eighth.body.sessionId });
  check('upprepat confirm svarar utan fel', confirmedAgain.status === 200, confirmedAgain.text);
  check('upprepat confirm ger ingen extra prenumeration', subscriptionCount(payerG.userId) === 1);

  // --- 11. En annan användare kan inte bekräfta någon annans session ------
  const payerH = await newPayer('Betalare H');
  const stolen = await payerH.api.post('/api/subscription/confirm', { sessionId: eighth.body.sessionId });
  check('en annan användares session kan inte bekräftas', stolen.status === 502, stolen.text);
  const otherSubscription = await payerH.api.get('/api/subscription');
  check('det andra kontot får ingen Premium', otherSubscription.body?.subscription?.premium === false,
    otherSubscription.text);
} finally {
  await app.stop();
  await stripe.close();
}

process.exit(summary() === 0 ? 0 : 1);
