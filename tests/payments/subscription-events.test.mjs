#!/usr/bin/env node
// Regressionstest för H3.1: abonnemangshändelser till externa system (Svix).
//
// En lokal Svix-attrapp används (SVIX_SERVER_URL gäller bara i testmiljö), så
// hela kedjan – databastransaktion, outbox, Svix-meddelande – prövas utan
// nätverk. Testet verifierar att en period som återkallas eller pausas i samma
// transaktion aldrig rapporteras som aktiverad, att varje övergång får en
// idempotent nyckel, och att en misslyckad leverans ligger kvar och skickas om.
import http from 'node:http';
import crypto from 'node:crypto';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'svix'].join('_');
const PASSWORD = 'Lösenord12345';

// ---------------------------------------------------------------- Svix-attrapp
const messages = [];
let appCounter = 0;
// Leveransen stängs av tills testet slår på den igen. En räknare räcker inte:
// Svix-klienten gör om 5xx själv, och serverns egna flush kan sammanfalla.
let failMessages = false;
let failedAttempts = 0;
// Svix svarar 409 när en händelse med samma eventId redan finns.
let conflictNext = 0;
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
      appCounter += 1;
      send(200, { id: `app_${appCounter}`, name: 'StudyReward', uid: `studyreward_${appCounter}` });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      if (failMessages) {
        failedAttempts += 1;
        send(500, { code: 'internal_error', detail: 'mock failure' });
        return;
      }
      if (conflictNext > 0) {
        conflictNext -= 1;
        send(409, { code: 'conflict', detail: 'eventId already exists' });
        return;
      }
      let parsed;
      try { parsed = JSON.parse(body || '{}'); } catch { parsed = {}; }
      messages.push({
        eventType: parsed.eventType,
        eventId: parsed.eventId,
        payload: parsed.payload,
        receivedAt: Date.now(),
      });
      send(200, { id: `msg_${messages.length}`, eventType: parsed.eventType, payload: parsed.payload, tags: [] });
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));
const SVIX_URL = `http://127.0.0.1:${svixPort}`;

const app = await startServer({
  label: 'svix',
  env: {
    STRIPE_WEBHOOK_SECRET: SECRET,
    RATE_LIMIT_DISABLED: '1',
    SVIX_API_KEY: 'test_key',
    SVIX_SERVER_URL: SVIX_URL,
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

const waitFor = async (predicate, timeoutMs = 8000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return false;
};

const newAccount = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id };
};

const newOrder = async (account) => {
  const response = await account.api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  if (response.status !== 201) throw new Error(`ordern kunde inte skapas: ${response.text}`);
  return response.body.order;
};

const sessionPaid = ({ eventId, order, paymentIntent = `pi_${order.id}` }) => ({
  id: eventId,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_${eventId}`,
      payment_status: 'paid',
      amount_total: order.amountOre,
      currency: 'sek',
      payment_intent: paymentIntent,
      metadata: { order_id: order.id, plan_id: order.planId },
    },
  },
});

const refundEvent = ({ eventId, order, refunded }) => ({
  id: eventId,
  type: 'charge.refunded',
  data: {
    object: {
      id: `ch_${order.id}`,
      object: 'charge',
      amount: order.amountOre,
      amount_refunded: refunded,
      refunded: refunded >= order.amountOre,
      currency: 'sek',
      payment_intent: `pi_${order.id}`,
      metadata: {},
    },
  },
});

const disputeEvent = ({ eventId, order, disputeId, type, status }) => ({
  id: eventId,
  type,
  data: {
    object: {
      id: disputeId,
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

const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const messagesFor = (subscriptionId) => messages.filter((message) => message.payload?.subscription?.id === subscriptionId);
const typesFor = (subscriptionId) => messagesFor(subscriptionId).map((message) => message.eventType);

try {
  // ------------------------------------- 1. vanlig aktivering
  {
    const payer = await newAccount('Aktivering');
    const order = await newOrder(payer);
    await sendWebhook(sessionPaid({ eventId: 'evt_s1', order }));
    const subscription = subOf(order.id);
    check('perioden skapades', subscription?.status === 'active', JSON.stringify(subscription));
    check('aktiveringen levereras', await waitFor(() => messagesFor(subscription.id).length >= 1),
      JSON.stringify(messages.map((m) => m.eventType)));
    const delivered = messagesFor(subscription.id);
    check('exakt en händelse skickades', delivered.length === 1, JSON.stringify(delivered));
    check('händelsen är subscription.activated', delivered[0]?.eventType === 'subscription.activated');
    check('payloaden anger status active', delivered[0]?.payload?.subscription?.status === 'active',
      JSON.stringify(delivered[0]?.payload));
    check('payloaden innehåller plan och utgångsdatum',
      delivered[0]?.payload?.subscription?.planId === order.planId
        && Boolean(delivered[0]?.payload?.subscription?.expiresAt));
    check('payloaden innehåller inget namn eller e-post',
      !JSON.stringify(delivered[0]?.payload).includes('@example.test'));
    // Svix normaliserar punkt till bindestreck i sitt eventId.
    check('händelsen har en idempotensnyckel', String(delivered[0]?.eventId || '').startsWith('subscription-activated-'),
      String(delivered[0]?.eventId));

    const again = await sendWebhook(sessionPaid({ eventId: 'evt_s1', order }));
    await new Promise((resolve) => setTimeout(resolve, 300));
    check('dubblerad betalningshändelse accepteras', again.status === 200);
    check('ingen ny händelse skickas för samma aktivering', messagesFor(subscription.id).length === 1,
      JSON.stringify(typesFor(subscription.id)));
  }

  // ---------------- 2. full återbetalning före betalning (aldrig activated)
  {
    const payer = await newAccount('Iade före');
    const order = await newOrder(payer);
    await sendWebhook(refundEvent({ eventId: 'evt_s2_refund', order, refunded: order.amountOre }));
    await sendWebhook(sessionPaid({ eventId: 'evt_s2_paid', order }));
    const subscription = subOf(order.id);
    check('perioden skapades och återkallades direkt', subscription?.status === 'revoked',
      JSON.stringify(subscription));
    check('en händelse levereras', await waitFor(() => messagesFor(subscription.id).length >= 1));
    const types = typesFor(subscription.id);
    check('ingen aktivering skickas', !types.includes('subscription.activated'), JSON.stringify(types));
    check('en återkallelse skickas', types.includes('subscription.revoked'), JSON.stringify(types));
    const revoked = messagesFor(subscription.id).find((m) => m.eventType === 'subscription.revoked');
    check('återkallelsen anger status revoked', revoked?.payload?.subscription?.status === 'revoked');
    check('kunden har inte Premium', (await payer.api.get('/api/subscription')).body?.subscription?.premium === false);
  }

  // -------------------- 3. öppen tvist före betalning (aldrig activated)
  {
    const payer = await newAccount('Tvist före');
    const order = await newOrder(payer);
    await sendWebhook(disputeEvent({
      eventId: 'evt_s3_created', order, disputeId: 'dp_s3', type: 'charge.dispute.created', status: 'needs_response',
    }));
    await sendWebhook(sessionPaid({ eventId: 'evt_s3_paid', order }));
    const subscription = subOf(order.id);
    check('perioden pausades', subscription?.status === 'paused', JSON.stringify(subscription));
    check('en händelse levereras', await waitFor(() => messagesFor(subscription.id).length >= 1));
    const types = typesFor(subscription.id);
    check('ingen aktivering skickas vid pausad period', !types.includes('subscription.activated'), JSON.stringify(types));
    check('en pausning skickas', types.includes('subscription.paused'), JSON.stringify(types));
    check('pausningen anger status paused',
      messagesFor(subscription.id).find((m) => m.eventType === 'subscription.paused')?.payload?.subscription?.status === 'paused');
  }

  // --------------------- 4. betalning först, sedan förlorad tvist
  {
    const payer = await newAccount('Tvist efter');
    const order = await newOrder(payer);
    await sendWebhook(sessionPaid({ eventId: 'evt_s4_paid', order }));
    const subscription = subOf(order.id);
    check('aktiveringen levereras', await waitFor(() => typesFor(subscription.id).includes('subscription.activated')));
    await sendWebhook(disputeEvent({
      eventId: 'evt_s4_created', order, disputeId: 'dp_s4', type: 'charge.dispute.created', status: 'needs_response',
    }));
    check('pausningen levereras', await waitFor(() => typesFor(subscription.id).includes('subscription.paused')));
    await sendWebhook(disputeEvent({
      eventId: 'evt_s4_lost', order, disputeId: 'dp_s4', type: 'charge.dispute.closed', status: 'lost',
    }));
    check('återkallelsen levereras', await waitFor(() => typesFor(subscription.id).includes('subscription.revoked')));
    check('händelserna kommer i rätt ordning',
      typesFor(subscription.id).join(',') === 'subscription.activated,subscription.paused,subscription.revoked',
      JSON.stringify(typesFor(subscription.id)));
    check('sista händelsen anger revoked',
      messagesFor(subscription.id).at(-1)?.payload?.subscription?.status === 'revoked');
    check('kunden har inte Premium', (await payer.api.get('/api/subscription')).body?.subscription?.premium === false);
  }

  // ------------------------------- 5. vunnen tvist återupptar perioden
  {
    const payer = await newAccount('Tvist vunnen');
    const order = await newOrder(payer);
    await sendWebhook(sessionPaid({ eventId: 'evt_s5_paid', order }));
    const subscription = subOf(order.id);
    await sendWebhook(disputeEvent({
      eventId: 'evt_s5_created', order, disputeId: 'dp_s5', type: 'charge.dispute.created', status: 'needs_response',
    }));
    await sendWebhook(disputeEvent({
      eventId: 'evt_s5_won', order, disputeId: 'dp_s5', type: 'charge.dispute.closed', status: 'won',
    }));
    check('återupptagandet levereras', await waitFor(() => typesFor(subscription.id).includes('subscription.resumed')));
    check('händelserna är activated, paused, resumed',
      typesFor(subscription.id).join(',') === 'subscription.activated,subscription.paused,subscription.resumed',
      JSON.stringify(typesFor(subscription.id)));
    check('resumed anger status active',
      messagesFor(subscription.id).at(-1)?.payload?.subscription?.status === 'active');
    check('kunden har Premium igen', (await payer.api.get('/api/subscription')).body?.subscription?.premium === true);
  }

  // --------------------------- 6. samma övergång skickas aldrig två gånger
  {
    const payer = await newAccount('Dubbletter');
    const order = await newOrder(payer);
    await sendWebhook(sessionPaid({ eventId: 'evt_s6_paid', order }));
    const subscription = subOf(order.id);
    await waitFor(() => typesFor(subscription.id).includes('subscription.activated'));
    const refund = refundEvent({ eventId: 'evt_s6_refund', order, refunded: order.amountOre });
    await sendWebhook(refund);
    await sendWebhook(refund);
    await waitFor(() => typesFor(subscription.id).includes('subscription.revoked'));
    const before = messagesFor(subscription.id).length;
    // En ny, separat full återbetalningshändelse för samma redan återkallade period.
    await sendWebhook(refundEvent({ eventId: 'evt_s6_refund2', order, refunded: order.amountOre }));
    await new Promise((resolve) => setTimeout(resolve, 400));
    check('endast en återkallelse skickades', typesFor(subscription.id).filter((t) => t === 'subscription.revoked').length === 1,
      JSON.stringify(typesFor(subscription.id)));
    check('ingen ytterligare händelse skickades', messagesFor(subscription.id).length === before,
      JSON.stringify(typesFor(subscription.id)));
  }

  // -------------------- 7. misslyckad leverans behålls och skickas om
  {
    const payer = await newAccount('Retry');
    const order = await newOrder(payer);
    failMessages = true;
    const response = await sendWebhook(sessionPaid({ eventId: 'evt_s7_paid', order }));
    const subscription = subOf(order.id);
    check('betalningen behandlas trots att Svix fallerar', response.status === 200 && subscription?.status === 'active',
      JSON.stringify({ status: response.status, subscription }));
    check('outboxraden är kvar och markerad med fel',
      await waitFor(() => {
        const row = one('SELECT * FROM webhook_outbox WHERE dedupe_key LIKE ?', `subscription.activated:${subscription.id}%`);
        return Boolean(row && !row.sent_at && row.attempts >= 1 && row.last_error);
      }, 5000));
    check('ingen händelse har levererats ännu', messagesFor(subscription.id).length === 0,
      JSON.stringify(messagesFor(subscription.id)));
    check('leveransen försöktes och misslyckades', failedAttempts >= 1, String(failedAttempts));
    failMessages = false;
    await new Promise((resolve) => setTimeout(resolve, 350));
    // En ny (ofarlig) webhook triggar en ny flush; raden är då mogen för försök igen.
    await sendWebhook({ id: 'evt_s7_ping', type: 'checkout.session.expired', data: { object: { id: 'cs_ping', metadata: {} } } });
    check('händelsen levereras vid nytt försök', await waitFor(() => messagesFor(subscription.id).length === 1),
      JSON.stringify(messagesFor(subscription.id)));
    // Leveransen registreras av mottagaren innan workern hinner skriva
    // sent_at, så raden måste avläsas med väntan i stället för direkt efter
    // att meddelandet synts. Samma slutläge kontrolleras, bara inte i ett
    // mellanläge (annars är testet tidsberoende).
    check('outboxraden är markerad som skickad',
      await waitFor(() => Boolean(one('SELECT sent_at FROM webhook_outbox WHERE dedupe_key LIKE ?', `subscription.activated:${subscription.id}%`)?.sent_at)));
  }

  // ------------------------------- 8. rollback skickar aldrig något
  {
    // Kör i testprocessen mot samma tillfälliga datakatalog. Serverprocessen
    // äger fortfarande katalogen; SQLite klarar en kort andra anslutning.
    process.env.DATA_DIR = app.dataDir;
    process.env.NODE_ENV = 'test';
    process.env.SVIX_API_KEY = 'test_key';
    process.env.SVIX_SERVER_URL = SVIX_URL;
    const { enqueueSubscriptionEvent, flushOutbox } = await import('../../server/outbox.mjs');
    const { withTransaction } = await import('../../server/learning.mjs');

    const fake = {
      id: 'sub_rollback_1', user_id: 'user_rollback', plan_id: '1m', months: 1, source: 'stripe',
      starts_at: '2026-01-01T00:00:00.000Z', expires_at: '2026-02-01T00:00:00.000Z',
      status: 'active', status_updated_at: '2026-01-01T00:00:00.000Z', created_at: '2026-01-01T00:00:00.000Z',
    };
    let threw = false;
    try {
      withTransaction(() => {
        enqueueSubscriptionEvent(fake, 'subscription.activated');
        throw new Error('framtvingad rollback');
      });
    } catch { threw = true; }
    check('transaktionen rullades tillbaka', threw === true);
    check('ingen outboxrad finns efter rollback',
      one("SELECT COUNT(*) AS n FROM webhook_outbox WHERE dedupe_key LIKE 'subscription.activated:sub_rollback_1%'").n === 0);

    const fake2 = { ...fake, id: 'sub_rollback_2' };
    check('en riktig köning skriver en rad', enqueueSubscriptionEvent(fake2, 'subscription.activated') === true);
    check('samma övergång köas inte två gånger', enqueueSubscriptionEvent(fake2, 'subscription.activated') === false);
    const summaryResult = await flushOutbox();
    check('kön töms vid flush', summaryResult.sent >= 1, JSON.stringify(summaryResult));
    check('händelsen når mottagaren', messagesFor('sub_rollback_2').length === 1,
      JSON.stringify(messages.map((m) => m.payload?.subscription?.id)));

    // 409 betyder att mottagaren redan har händelsen (t.ex. efter en krasch
    // mellan leverans och markering). Raden ska stängas, inte retryas för evigt.
    const fake3 = { ...fake, id: 'sub_rollback_3' };
    check('en tredje övergång köas', enqueueSubscriptionEvent(fake3, 'subscription.activated') === true);
    conflictNext = 1;
    const conflictSummary = await flushOutbox();
    check('409 räknas som levererad', conflictSummary.sent >= 1 && conflictSummary.failed === 0,
      JSON.stringify(conflictSummary));
    check('raden stängs efter 409',
      one("SELECT sent_at, last_error FROM webhook_outbox WHERE dedupe_key LIKE 'subscription.activated:sub_rollback_3%'")?.sent_at !== null);
    check('felet sparas som redan levererad',
      one("SELECT last_error FROM webhook_outbox WHERE dedupe_key LIKE 'subscription.activated:sub_rollback_3%'")?.last_error === 'REDAN_LEVERERAD');
    check('ingen dubblett skickades', messagesFor('sub_rollback_3').length === 0);
  }

  check('alla idempotensnycklar är unika', new Set(messages.map((m) => m.eventId)).size === messages.length);
  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
  await new Promise((resolve) => svixServer.close(resolve));
}

process.exit(summary() === 0 ? 0 : 1);
