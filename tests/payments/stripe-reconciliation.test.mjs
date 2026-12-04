#!/usr/bin/env node
// Regressionstest för STEG 2: en betald Stripe-händelse med okänt order-id får
// aldrig tyst avslutas med 200. Händelsen sparas som en avstämningspost (unikt
// event-id, ingen rå payload och inga kortuppgifter) och Stripe får 500 så att
// leveransen görs om. Upprepade leveranser ger bara en post, och när ordern
// senare finns kan samma händelse slutföra köpet. Allt körs mot en egen
// serverprocess med tillfällig DATA_DIR.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const WEBHOOK_SECRET = ['whsec', 'avstamning'].join('_');
const app = await startServer({ label: 'avstamning', env: { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET } });

const sendWebhook = async (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', WEBHOOK_SECRET).update(`${timestamp}.${body}`).digest('hex');
  const response = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${timestamp},v1=${signature}` },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};

const query = (sql, ...params) => {
  const db = app.openDb();
  try {
    return db.prepare(sql).all(...params);
  } finally {
    db.close();
  }
};

const paidEvent = ({ eventId, orderId, sessionId, amount = 4900, currency = 'sek', created }) => ({
  id: eventId,
  type: 'checkout.session.completed',
  created,
  data: {
    object: {
      id: sessionId,
      object: 'checkout.session',
      payment_status: 'paid',
      amount_total: amount,
      currency,
      payment_intent: `pi_${sessionId}`,
      metadata: { order_id: orderId, plan_id: '1m' },
    },
  },
});

try {
  const api = app.client();
  const registered = await app.register({ client: api, name: 'Avstämning' });
  check('konto kan registreras', registered.result.status === 201, registered.result.text);
  const userId = registered.result.body?.user?.id;
  const email = registered.payload.email;

  const orderId = 'order-finns-inte-1';
  const sessionId = 'cs_avstamning_1';
  const eventId = 'evt_avstamning_1';
  const created = Math.floor(Date.now() / 1000) - 60;
  const event = paidEvent({ eventId, orderId, sessionId, created });

  // --- Okänt order-id: 500 och en avstämningspost ------------------------
  const first = await sendWebhook(event);
  check('okänt order-id ger 500 med retry-kod',
    first.status === 500 && first.body?.error?.code === 'WEBHOOK_RETRY', JSON.stringify(first.body));

  const incidents = query('SELECT * FROM stripe_incidents');
  check('en avstämningspost skapades', incidents.length === 1, JSON.stringify(incidents));
  const incident = incidents[0] ?? {};
  check('posten har Stripe event-id', incident.event_id === eventId, JSON.stringify(incident));
  check('posten har session-id', incident.session_id === sessionId, JSON.stringify(incident));
  check('posten har order-id', incident.order_id === orderId, JSON.stringify(incident));
  check('posten har belopp och valuta',
    incident.amount_ore === 4900 && incident.currency === 'sek', JSON.stringify(incident));
  check('posten har tidpunkt för händelsen', typeof incident.event_created_at === 'string'
    && Math.abs(new Date(incident.event_created_at).getTime() / 1000 - created) < 5, JSON.stringify(incident));
  check('posten förklarar orsaken', incident.reason === 'UNKNOWN_ORDER', JSON.stringify(incident));
  check('posten är öppen för utredning', incident.resolved_at === null, JSON.stringify(incident));
  check('ingen prenumeration aktiverades', query('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', userId)[0].n === 0);
  check('ordern finns fortfarande inte', query("SELECT COUNT(*) AS n FROM payment_orders WHERE id = ?", orderId)[0].n === 0);

  const columns = query('PRAGMA table_info(stripe_incidents)').map((column) => column.name);
  check('avstämningsposten har inga kolumner för rå payload eller kortdata',
    !columns.some((name) => /payload|card|pan|cvc/i.test(name)), columns.join(', '));

  // --- Upprepad leverans ger ingen dubblett ------------------------------
  const duplicate = await sendWebhook(event);
  check('upprepad leverans ger fortfarande 500', duplicate.status === 500);
  check('upprepad leverans ger bara en avstämningspost',
    query('SELECT COUNT(*) AS n FROM stripe_incidents')[0].n === 1);

  // --- Ordern dyker upp senare (t.ex. efter en återställd databas) --------
  {
    const db = app.openDb();
    try {
      db.prepare(`INSERT INTO payment_orders
        (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
        VALUES (?, ?, '1m', 1, 4900, 'stripe', ?, 'pending', ?, ?)`)
        .run(orderId, userId, 'SR-AVSTAMNING-1', new Date().toISOString(),
          new Date(Date.now() + 7 * 86_400_000).toISOString());
    } finally {
      db.close();
    }
  }

  const retried = await sendWebhook(event);
  check('samma händelse slutförs när ordern finns', retried.status === 200, JSON.stringify(retried.body));
  check('ordern är betald', query('SELECT status FROM payment_orders WHERE id = ?', orderId)[0]?.status === 'paid');
  check('premium aktiverades en gång',
    query('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', userId)[0].n === 1);
  const resolved = query('SELECT resolved_at FROM stripe_incidents WHERE event_id = ?', eventId)[0];
  check('avstämningsposten stängdes när händelsen hanterades',
    typeof resolved?.resolved_at === 'string', JSON.stringify(resolved));

  // --- Dubbletter efter lyckad hantering --------------------------------
  const again = await sendWebhook(event);
  check('samma händelse efter aktivering accepteras utan ny period',
    again.status === 200 && query('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', userId)[0].n === 1,
    JSON.stringify(again.body));

  const otherEvent = paidEvent({
    eventId: 'evt_avstamning_2', orderId, sessionId, created: created + 5,
  });
  const secondDelivery = await sendWebhook(otherEvent);
  check('en annan händelse för samma order ger ingen extra period',
    secondDelivery.status === 200
      && query('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', userId)[0].n === 1,
    JSON.stringify(secondDelivery.body));
  check('händelserna sparas som hanterade',
    query('SELECT COUNT(*) AS n FROM stripe_events')[0].n === 2,
    JSON.stringify(query('SELECT * FROM stripe_events')));

  // --- Loggen får inte innehålla kontouppgifter -------------------------
  check('loggen innehåller ingen e-postadress', !app.log().includes(email), app.log().slice(-600));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
