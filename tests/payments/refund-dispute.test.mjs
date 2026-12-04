#!/usr/bin/env node
// Regressionstest för STEG 4: återbetalningar och tvister (chargeback) hanteras
// idempotent och utan att betalningshistoriken försvinner.
//
//   • full återbetalning återkallar Premium,
//   • delåterbetalning ändrar inget automatiskt utan sparas för manuell hantering,
//   • öppen tvist pausar perioden, vunnen tvist återställer den och förlorad tvist
//     återkallar Premium,
//   • dubblerade och fördröjda händelser kan inte ge felaktig status,
//   • händelser som inte kan kopplas till en order sparas som avstämningspost.
//
// Inga riktiga betalningar görs: ordrarna skrivs i testdatabasen och varje
// Stripe-händelse signeras med ett testhemligt värde och skickas till webhooken.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const WEBHOOK_SECRET = ['whsec', 'aterbetalning'].join('_');
const app = await startServer({ label: 'aterbetalning', env: { STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET } });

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

const subscriptionRow = (userId) => query('SELECT * FROM subscriptions WHERE user_id = ?', userId)[0] ?? null;

/** Registrerar ett konto, lägger in en order och betalar den via webhooken. */
const createPaidOrder = async (label) => {
  const api = app.client();
  const registered = await app.register({ client: api, name: label });
  const userId = registered.result.body?.user?.id;
  const suffix = crypto.randomBytes(4).toString('hex');
  const orderId = `order-${suffix}`;
  const sessionId = `cs_${suffix}`;
  const paymentIntent = `pi_${suffix}`;
  {
    const db = app.openDb();
    try {
      db.prepare(`INSERT INTO payment_orders
        (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
        VALUES (?, ?, '1m', 1, 4900, 'stripe', ?, 'pending', ?, ?)`)
        .run(orderId, userId, `SR-${suffix.toUpperCase()}`, new Date().toISOString(),
          new Date(Date.now() + 7 * 86_400_000).toISOString());
    } finally {
      db.close();
    }
  }
  const paid = await sendWebhook({
    id: `evt_paid_${suffix}`,
    type: 'checkout.session.completed',
    data: {
      object: {
        id: sessionId,
        object: 'checkout.session',
        payment_status: 'paid',
        amount_total: 4900,
        currency: 'sek',
        payment_intent: paymentIntent,
        metadata: { order_id: orderId, plan_id: '1m' },
      },
    },
  });
  check(`ordern kan betalas (${label})`, paid.status === 200, JSON.stringify(paid.body));
  check(`perioden är aktiv (${label})`, subscriptionRow(userId)?.status === 'active');
  return { api, userId, orderId, sessionId, paymentIntent };
};

const premium = async (api) => (await api.get('/api/subscription')).body?.subscription?.premium === true;

const refundEvent = (order, { eventId, refunded, amount = 4900, full }) => ({
  id: eventId,
  type: 'charge.refunded',
  data: {
    object: {
      id: `ch_${order.paymentIntent}`,
      object: 'charge',
      payment_intent: order.paymentIntent,
      amount,
      amount_refunded: refunded,
      refunded: full,
      currency: 'sek',
      metadata: {},
    },
  },
});

const disputeEvent = (order, { eventId, disputeId, status, type = 'charge.dispute.created' }) => ({
  id: eventId,
  type,
  data: {
    object: {
      id: disputeId,
      object: 'dispute',
      payment_intent: order.paymentIntent,
      amount: 4900,
      currency: 'sek',
      status,
      reason: 'fraudulent',
    },
  },
});

try {
  // --- Full återbetalning återkallar Premium -----------------------------
  {
    const order = await createPaidOrder('Återbetalning');
    check('kunden har Premium före återbetalningen', await premium(order.api));

    const refund = await sendWebhook(refundEvent(order, {
      eventId: 'evt_refund_full_1', refunded: 4900, full: true,
    }));
    check('full återbetalning hanteras', refund.status === 200, JSON.stringify(refund.body));
    check('full återbetalning återkallar Premium', (await premium(order.api)) === false);
    const row = subscriptionRow(order.userId);
    check('perioden finns kvar men är återkallad',
      row?.status === 'revoked' && row?.status_note === 'Full återbetalning', JSON.stringify(row));
    check('ordern finns kvar med en anteckning om återbetalningen',
      query('SELECT note FROM payment_orders WHERE id = ?', order.orderId)[0]?.note?.includes('Återbetald') === true,
      JSON.stringify(query('SELECT status, note FROM payment_orders WHERE id = ?', order.orderId)));
    check('ordern är fortfarande betald', query('SELECT status FROM payment_orders WHERE id = ?', order.orderId)[0]?.status === 'paid');

    // Dubbletter: samma händelse och en ny händelse för samma återbetalning.
    const duplicate = await sendWebhook(refundEvent(order, {
      eventId: 'evt_refund_full_1', refunded: 4900, full: true,
    }));
    check('dubblerad återbetalningshändelse accepteras', duplicate.status === 200);
    const later = await sendWebhook(refundEvent(order, {
      eventId: 'evt_refund_full_1b', refunded: 4900, full: true,
    }));
    check('senare återbetalningshändelse ändrar inget',
      later.status === 200 && subscriptionRow(order.userId)?.status === 'revoked'
      && (await premium(order.api)) === false);
  }

  // --- Delåterbetalning kräver manuell hantering -------------------------
  {
    const order = await createPaidOrder('Delåterbetalning');
    const partial = await sendWebhook(refundEvent(order, {
      eventId: 'evt_refund_partial_1', refunded: 1000, full: false,
    }));
    check('delåterbetalning accepteras', partial.status === 200, JSON.stringify(partial.body));
    check('delåterbetalning behåller Premium', await premium(order.api));
    check('delåterbetalning ändrar inte periodens status',
      subscriptionRow(order.userId)?.status === 'active');
    const note = query('SELECT note FROM payment_orders WHERE id = ?', order.orderId)[0]?.note ?? '';
    check('ordern noteras för delåterbetalningen', note.includes('Delåterbetalning'), note);
    const incident = query("SELECT * FROM stripe_incidents WHERE reason = 'PARTIAL_REFUND_MANUAL'")[0];
    check('delåterbetalningen sparas för manuell hantering', Boolean(incident), JSON.stringify(incident));
    check('delåterbetalningens post är öppen', incident?.resolved_at === null, JSON.stringify(incident));
  }

  // --- Öppen tvist pausar, vunnen tvist återställer ----------------------
  {
    const order = await createPaidOrder('Tvist vunnen');
    const opened = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_open_1', disputeId: 'dp_vunnen_1', status: 'needs_response',
    }));
    check('öppen tvist hanteras', opened.status === 200, JSON.stringify(opened.body));
    check('öppen tvist pausar Premium', (await premium(order.api)) === false);
    const paused = subscriptionRow(order.userId);
    check('perioden finns kvar men är pausad',
      paused?.status === 'paused' && paused?.status_note?.includes('Tvist'), JSON.stringify(paused));

    const duplicateOpen = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_open_1b', disputeId: 'dp_vunnen_1', status: 'needs_response',
    }));
    check('dubblerad tvisthändelse accepteras', duplicateOpen.status === 200
      && subscriptionRow(order.userId)?.status === 'paused');

    const won = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_won_1', disputeId: 'dp_vunnen_1', status: 'won',
      type: 'charge.dispute.closed',
    }));
    check('vunnen tvist hanteras', won.status === 200, JSON.stringify(won.body));
    check('vunnen tvist återställer Premium', await premium(order.api));
    check('perioden är aktiv igen', subscriptionRow(order.userId)?.status === 'active');
    check('tvisten är avgjord som vunnen',
      query('SELECT outcome FROM payment_disputes WHERE dispute_id = ?', 'dp_vunnen_1')[0]?.outcome === 'won',
      JSON.stringify(query('SELECT * FROM payment_disputes')));

    const duplicateWon = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_won_1b', disputeId: 'dp_vunnen_1', status: 'won',
      type: 'charge.dispute.closed',
    }));
    check('dubblerad vunnen tvist ger ingen ny period',
      duplicateWon.status === 200
      && query('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', order.userId)[0].n === 1);
  }

  // --- Förlorad tvist återkallar Premium ---------------------------------
  {
    const order = await createPaidOrder('Tvist förlorad');
    await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_open_2', disputeId: 'dp_forlorad_1', status: 'under_review',
    }));
    check('tvisten pausar Premium', (await premium(order.api)) === false);

    const lost = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_lost_1', disputeId: 'dp_forlorad_1', status: 'lost',
      type: 'charge.dispute.closed',
    }));
    check('förlorad tvist hanteras', lost.status === 200, JSON.stringify(lost.body));
    check('förlorad tvist återkallar Premium', (await premium(order.api)) === false);
    check('perioden är återkallad',
      subscriptionRow(order.userId)?.status === 'revoked'
      && subscriptionRow(order.userId)?.status_note === 'Tvist förlorad',
      JSON.stringify(subscriptionRow(order.userId)));
    check('ordern behåller historiken med en anteckning',
      query('SELECT note FROM payment_orders WHERE id = ?', order.orderId)[0]?.note?.includes('Tvist förlorad') === true);
    check('tvisten är avgjord som förlorad',
      query('SELECT outcome FROM payment_disputes WHERE dispute_id = ?', 'dp_forlorad_1')[0]?.outcome === 'lost');
  }

  // --- Felaktig händelseordning: stängd före öppnad ----------------------
  {
    const order = await createPaidOrder('Fel ordning');
    const closedFirst = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_lost_first', disputeId: 'dp_ordning_1', status: 'lost',
      type: 'charge.dispute.closed',
    }));
    check('förlorad tvist utan föregående öppning hanteras',
      closedFirst.status === 200 && subscriptionRow(order.userId)?.status === 'revoked',
      JSON.stringify(closedFirst.body));

    const delayedOpen = await sendWebhook(disputeEvent(order, {
      eventId: 'evt_dispute_open_late', disputeId: 'dp_ordning_1', status: 'needs_response',
    }));
    check('fördröjd öppning ändrar inget',
      delayedOpen.status === 200
      && subscriptionRow(order.userId)?.status === 'revoked'
      && (await premium(order.api)) === false,
      JSON.stringify(delayedOpen.body));
    check('tvisten behåller utfallet förlorad',
      query('SELECT outcome FROM payment_disputes WHERE dispute_id = ?', 'dp_ordning_1')[0]?.outcome === 'lost');
  }

  // --- Händelser utan känd order sparas, inte tyst ignoreras -------------
  {
    const unknownRefund = await sendWebhook({
      id: 'evt_refund_unknown',
      type: 'charge.refunded',
      data: {
        object: {
          id: 'ch_okand', object: 'charge', payment_intent: 'pi_finns_inte',
          amount: 4900, amount_refunded: 4900, refunded: true, currency: 'sek', metadata: {},
        },
      },
    });
    check('återbetalning utan känd order accepteras', unknownRefund.status === 200,
      JSON.stringify(unknownRefund.body));
    check('återbetalningen sparas som avstämningspost',
      query("SELECT COUNT(*) AS n FROM stripe_incidents WHERE reason = 'REFUND_UNKNOWN_ORDER'")[0].n === 1);

    const unknownDispute = await sendWebhook({
      id: 'evt_dispute_unknown',
      type: 'charge.dispute.created',
      data: {
        object: {
          id: 'dp_okand', object: 'dispute', payment_intent: 'pi_finns_inte',
          amount: 4900, currency: 'sek', status: 'needs_response',
        },
      },
    });
    check('tvist utan känd order accepteras', unknownDispute.status === 200,
      JSON.stringify(unknownDispute.body));
    check('tvisten sparas som avstämningspost',
      query("SELECT COUNT(*) AS n FROM stripe_incidents WHERE reason = 'DISPUTE_UNKNOWN_ORDER'")[0].n === 1);
  }
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
