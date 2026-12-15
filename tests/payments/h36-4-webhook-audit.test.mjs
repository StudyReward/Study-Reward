#!/usr/bin/env node
// H3.6.4 – regressionstester för M4: varje Premium-övergång som en Stripe-
// webhook orsakar ska lämna exakt en append-only rad i payment_admin_actions
// med actor_user_id = 'system', den verkliga övergången och rätt event-id.
//
// Körs mot en tillfällig databas. Inga riktiga betalningar eller Stripe-anrop
// görs: ordrarna skrivs i testdatabasen och varje händelse signeras med ett
// testhemligt värde. Två processer delar datakatalogen bara i samtidighets-
// provet, precis som concurrency.test.mjs.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startServer, check, summary } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h364'].join('_');
const ROOT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h364-'));
const DATA = path.join(ROOT_DIR, 'data');
fs.mkdirSync(DATA, { recursive: true, mode: 0o700 });

const env = {
  RATE_LIMIT_DISABLED: '1',
  PAYMENT_RECONCILIATION: 'off',
  STRIPE_WEBHOOK_SECRET: SECRET,
  STRIPE_SECRET_KEY: ['sk_test', 'h364'].join('_'),
  STRIPE_API_BASE: 'http://127.0.0.1:9/v1',
};
const boot = (label) => startServer({ label, dataDir: DATA, cleanup: false, env });
const app = await boot('h364-a');
const appB = await boot('h364-b');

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

const auditRows = (orderId) => all(
  'SELECT * FROM payment_admin_actions WHERE order_id = ? ORDER BY created_at, id', orderId);
const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const seqOf = (orderId) => subOf(orderId)?.status_seq;
const orderOf = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);

/** Registrerar ett konto, lägger in en order och betalar den via webhooken. */
const createPaidOrder = async (label) => {
  const api = app.client();
  const registered = await app.register({ client: api, name: label });
  const userId = registered.result.body?.user?.id;
  const suffix = crypto.randomBytes(4).toString('hex');
  const orderId = `order-${suffix}`;
  const paymentIntent = `pi_${suffix}`;
  const chargeId = `ch_${suffix}`;
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
    VALUES (?, ?, '1m', 1, 4900, 'stripe', ?, 'pending', ?, ?)`,
  orderId, userId, `SR-${suffix.toUpperCase()}`, now,
  new Date(Date.now() + 7 * 86_400_000).toISOString());
  const paid = await sendWebhook(app.base, {
    id: `evt_paid_${suffix}`,
    type: 'checkout.session.completed',
    data: {
      object: {
        id: `cs_${suffix}`,
        object: 'checkout.session',
        payment_status: 'paid',
        amount_total: 4900,
        currency: 'sek',
        payment_intent: paymentIntent,
        metadata: { order_id: orderId, plan_id: '1m' },
      },
    },
  });
  if (paid.status !== 200) throw new Error(`betalningen misslyckades: ${paid.status} ${JSON.stringify(paid.body)}`);
  return { api, userId, orderId, paymentIntent, chargeId };
};

const refundEvent = (order, { eventId, full = true, amount = 4900, refunded = 4900 }) => ({
  id: eventId,
  type: 'charge.refunded',
  data: {
    object: {
      id: order.chargeId,
      object: 'charge',
      payment_intent: order.paymentIntent,
      amount,
      amount_refunded: refunded,
      refunded: full,
      currency: 'sek',
      metadata: { order_id: order.orderId },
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
      metadata: {},
    },
  },
});

const describeRow = (row) => JSON.stringify(row && {
  action: row.action, from: row.from_status, to: row.to_status,
  actor: row.actor_user_id, event: row.incident_event_id, reason: row.reason,
});

/** En rad ska bära hela övergången och den exakta händelsen. */
const checkAudit = (label, row, { orderId, eventId, action, from, to }) => {
  check(`${label}: exakt en granskningsrad`, Boolean(row) && auditRows(orderId).length === 1,
    JSON.stringify(auditRows(orderId).map((r) => r.action)));
  check(`${label}: rätt övergång och åtgärd`,
    row?.from_status === from && row?.to_status === to && row?.action === action, describeRow(row));
  check(`${label}: utföraren är system`, row?.actor_user_id === 'system', describeRow(row));
  check(`${label}: order, period, event-id och tid finns`,
    row?.order_id === orderId && row?.subscription_id === subOf(orderId)?.id
      && row?.incident_event_id === eventId && Boolean(row?.created_at),
    describeRow(row));
  check(`${label}: orsaken beskriver händelsen`,
    typeof row?.reason === 'string' && row.reason.startsWith('Stripe ') && row.reason.length > 10,
    describeRow(row));
};

let plans = null;
try {
  // ======================================== 1. full återbetalning → revoked
  {
    const order = await createPaidOrder('Återbetalningskund');
    check('refund: perioden är aktiv före händelsen', subOf(order.orderId)?.status === 'active');
    check('refund: ingen granskningsrad skrevs vid betalningen', auditRows(order.orderId).length === 0,
      JSON.stringify(auditRows(order.orderId)));

    const eventId = 'evt_h364_refund_full';
    const response = await sendWebhook(app.base, refundEvent(order, { eventId }));
    check('refund: webhooken svarar 200', response.status === 200, JSON.stringify(response.body));
    check('refund: Premium återkallades', subOf(order.orderId)?.status === 'revoked');
    checkAudit('refund', auditRows(order.orderId)[0], {
      orderId: order.orderId, eventId, action: 'webhook-revoke', from: 'active', to: 'revoked',
    });

    // ============================ 5. samma event två gånger → ingen ny rad
    const duplicate = await sendWebhook(app.base, refundEvent(order, { eventId }));
    check('dubblett: samma event-id svarar 200', duplicate.status === 200, JSON.stringify(duplicate.body));
    check('dubblett: ingen andra granskningsrad', auditRows(order.orderId).length === 1,
      JSON.stringify(auditRows(order.orderId).map((r) => r.incident_event_id)));
    check('dubblett: statusen ändrades inte igen', subOf(order.orderId)?.status === 'revoked');

    // ================ 12. redan i målstatus (nytt event) → ingen falsk rad
    const lateEvent = await sendWebhook(app.base,
      refundEvent(order, { eventId: 'evt_h364_refund_again' }));
    check('oförändrad: ett nytt event för samma läge svarar 200', lateEvent.status === 200,
      JSON.stringify(lateEvent.body));
    check('oförändrad: ingen falsk övergångsrad skrevs', auditRows(order.orderId).length === 1,
      JSON.stringify(auditRows(order.orderId).map((r) => r.action)));
  }

  // ========================= 2–3. dispute created → paused, won → active
  {
    const order = await createPaidOrder('Tvistkund vunnen');
    const createdEvent = 'evt_h364_dispute_created';
    const created = await sendWebhook(app.base, disputeEvent(order, {
      eventId: createdEvent, disputeId: 'dp_h364_vunnen', status: 'needs_response',
    }));
    check('dispute created: webhooken svarar 200', created.status === 200, JSON.stringify(created.body));
    check('dispute created: Premium pausades', subOf(order.orderId)?.status === 'paused');
    checkAudit('dispute created', auditRows(order.orderId)[0], {
      orderId: order.orderId, eventId: createdEvent, action: 'webhook-pause',
      from: 'active', to: 'paused',
    });

    // Två öppna tvister: den andra får inte ge en ny paus (redan pausad).
    const secondOpen = await sendWebhook(app.base, disputeEvent(order, {
      eventId: 'evt_h364_dispute_second_open', disputeId: 'dp_h364_vunnen_2', status: 'needs_response',
    }));
    check('andra öppna tvisten: svarar 200', secondOpen.status === 200, JSON.stringify(secondOpen.body));
    check('andra öppna tvisten: ingen extra rad när perioden redan är pausad',
      auditRows(order.orderId).length === 1, JSON.stringify(auditRows(order.orderId).map((r) => r.action)));

    // Första tvisten vinns men den andra är fortfarande öppen: ingen resume.
    const firstWon = await sendWebhook(app.base, disputeEvent(order, {
      eventId: 'evt_h364_dispute_first_won', disputeId: 'dp_h364_vunnen', status: 'won',
      type: 'charge.dispute.closed',
    }));
    check('vunnen tvist med annan öppen: svarar 200', firstWon.status === 200, JSON.stringify(firstWon.body));
    check('vunnen tvist med annan öppen: perioden förblir pausad',
      subOf(order.orderId)?.status === 'paused');
    check('vunnen tvist med annan öppen: ingen resume-rad', auditRows(order.orderId).length === 1,
      JSON.stringify(auditRows(order.orderId).map((r) => r.action)));

    const wonEvent = 'evt_h364_dispute_won';
    const won = await sendWebhook(app.base, disputeEvent(order, {
      eventId: wonEvent, disputeId: 'dp_h364_vunnen_2', status: 'won', type: 'charge.dispute.closed',
    }));
    check('dispute won: webhooken svarar 200', won.status === 200, JSON.stringify(won.body));
    check('dispute won: Premium återupptogs', subOf(order.orderId)?.status === 'active');
    const rows = auditRows(order.orderId);
    check('dispute won: exakt en resume-rad för händelsen',
      rows.filter((row) => row.incident_event_id === wonEvent).length === 1,
      JSON.stringify(rows.map((row) => row.action)));
    const resumeRow = rows.find((row) => row.incident_event_id === wonEvent);
    check('dispute won: rätt övergång paused → active',
      resumeRow?.from_status === 'paused' && resumeRow?.to_status === 'active'
        && resumeRow?.action === 'webhook-resume' && resumeRow?.actor_user_id === 'system',
      describeRow(resumeRow));
  }

  // ============================ 4. dispute lost → revoked + en systemrad
  {
    const order = await createPaidOrder('Tvistkund förlorad');
    await sendWebhook(app.base, disputeEvent(order, {
      eventId: 'evt_h364_lost_created', disputeId: 'dp_h364_forlorad', status: 'needs_response',
    }));
    check('dispute lost: perioden pausades först', subOf(order.orderId)?.status === 'paused');
    const lostEvent = 'evt_h364_dispute_lost';
    const lost = await sendWebhook(app.base, disputeEvent(order, {
      eventId: lostEvent, disputeId: 'dp_h364_forlorad', status: 'lost', type: 'charge.dispute.closed',
    }));
    check('dispute lost: webhooken svarar 200', lost.status === 200, JSON.stringify(lost.body));
    check('dispute lost: Premium återkallades', subOf(order.orderId)?.status === 'revoked');
    const lostRows = auditRows(order.orderId).filter((row) => row.incident_event_id === lostEvent);
    check('dispute lost: exakt en rad för den avslutande händelsen', lostRows.length === 1,
      JSON.stringify(auditRows(order.orderId).map((row) => row.action)));
    check('dispute lost: rätt övergång paused → revoked',
      lostRows[0]?.from_status === 'paused' && lostRows[0]?.to_status === 'revoked'
        && lostRows[0]?.action === 'webhook-revoke' && lostRows[0]?.actor_user_id === 'system',
      describeRow(lostRows[0]));

    // 9. Refund efter förlorad tvist: terminalt läge står kvar, ingen ny rad.
    const lateRefund = await sendWebhook(app.base,
      refundEvent(order, { eventId: 'evt_h364_lost_late_refund' }));
    check('konflikt: sen återbetalning svarar 200', lateRefund.status === 200,
      JSON.stringify(lateRefund.body));
    check('konflikt: perioden förblir återkallad', subOf(order.orderId)?.status === 'revoked');
    check('konflikt: ingen extra rad för den sena återbetalningen',
      auditRows(order.orderId).filter((row) => row.incident_event_id === 'evt_h364_lost_late_refund').length === 0,
      JSON.stringify(auditRows(order.orderId).map((row) => row.action)));
  }

  // =========== 6. två processer, samma event → en övergång och en rad
  {
    const order = await createPaidOrder('Samtidig kund');
    const seqBefore = seqOf(order.orderId);
    const event = refundEvent(order, { eventId: 'evt_h364_concurrent' });
    const [first, second] = await Promise.all([
      sendWebhook(app.base, event),
      sendWebhook(appB.base, event),
    ]);
    check('samtidigt: båda svaren är 200', first.status === 200 && second.status === 200,
      JSON.stringify([first, second]));
    check('samtidigt: perioden återkallades exakt en gång',
      subOf(order.orderId)?.status === 'revoked' && seqOf(order.orderId) === seqBefore + 1,
      JSON.stringify({ status: subOf(order.orderId)?.status, seq: seqOf(order.orderId), seqBefore }));
    check('samtidigt: exakt en granskningsrad', auditRows(order.orderId).length === 1,
      JSON.stringify(auditRows(order.orderId).map((row) => row.action)));
    check('samtidigt: raden har rätt event-id och utförare',
      auditRows(order.orderId)[0]?.incident_event_id === 'evt_h364_concurrent'
        && auditRows(order.orderId)[0]?.actor_user_id === 'system',
      describeRow(auditRows(order.orderId)[0]));
  }

  // ================= 8. fel order/motsägelsefullt bevis → ingen ändring
  {
    const first = await createPaidOrder('Rätt kund');
    const second = await createPaidOrder('Annan kund');
    write('UPDATE payment_orders SET charge_id = ? WHERE id = ?', second.chargeId, second.orderId);
    const conflict = await sendWebhook(app.base, {
      id: 'evt_h364_wrong_order',
      type: 'charge.refunded',
      data: {
        object: {
          id: second.chargeId,
          object: 'charge',
          payment_intent: second.paymentIntent,
          amount: 4900,
          amount_refunded: 4900,
          refunded: true,
          currency: 'sek',
          // Metadata pekar på en annan order än betalningen och charge-id:t.
          metadata: { order_id: first.orderId },
        },
      },
    });
    check('fel order: händelsen avvisas utan åtgärd', conflict.status === 200,
      JSON.stringify(conflict.body));
    check('fel order: ingen av perioderna ändrades',
      subOf(first.orderId)?.status === 'active' && subOf(second.orderId)?.status === 'active',
      JSON.stringify([subOf(first.orderId)?.status, subOf(second.orderId)?.status]));
    check('fel order: ingen granskningsrad skrevs för någon order',
      auditRows(first.orderId).length === 0 && auditRows(second.orderId).length === 0,
      JSON.stringify([auditRows(first.orderId), auditRows(second.orderId)]));
    check('fel order: ordern är orörd', orderOf(first.orderId)?.refund_state !== 'full');
  }

  // ================================= 7. misslyckad audit rullar tillbaka allt
  {
    const order = await createPaidOrder('Rollbackkund');
    const eventId = 'evt_h364_rollback';
    write(`CREATE TRIGGER h364_block_system_audit BEFORE INSERT ON payment_admin_actions
      WHEN NEW.actor_user_id = 'system'
      BEGIN SELECT RAISE(ABORT, 'blockerad av testet'); END`);
    let failed;
    try {
      failed = await sendWebhook(app.base, refundEvent(order, { eventId }));
    } finally {
      write('DROP TRIGGER h364_block_system_audit');
    }
    check('rollback: webhooken svarar 500 så att Stripe levererar igen', failed.status === 500,
      JSON.stringify(failed.body));
    check('rollback: Premium är fortfarande aktivt', subOf(order.orderId)?.status === 'active',
      JSON.stringify(subOf(order.orderId)));
    check('rollback: orderns återbetalningsläge rullades tillbaka',
      orderOf(order.orderId)?.refund_state === 'none',
      JSON.stringify(orderOf(order.orderId)?.refund_state));
    check('rollback: ingen granskningsrad blev kvar', auditRows(order.orderId).length === 0,
      JSON.stringify(auditRows(order.orderId)));
    check('rollback: händelsen sparades inte som hanterad',
      one('SELECT event_id FROM stripe_events WHERE event_id = ?', eventId) === null);

    // Samma händelse levereras igen efter att felet är borta: en rad, en övergång.
    const retried = await sendWebhook(app.base, refundEvent(order, { eventId }));
    check('rollback: ny leverans lyckas', retried.status === 200, JSON.stringify(retried.body));
    check('rollback: perioden återkallades nu', subOf(order.orderId)?.status === 'revoked');
    checkAudit('rollback', auditRows(order.orderId)[0], {
      orderId: order.orderId, eventId, action: 'webhook-revoke', from: 'active', to: 'revoked',
    });
  }

  // ===================== 10. arbetarens automatiska åtgärd → ingen dubblett
  {
    process.env.DATA_DIR = DATA;
    process.env.NODE_ENV = 'test';
    process.env.STRIPE_SECRET_KEY = env.STRIPE_SECRET_KEY;
    process.env.STRIPE_WEBHOOK_SECRET = SECRET;
    process.env.STRIPE_API_BASE = env.STRIPE_API_BASE;
    plans = await import('../../server/plans.mjs');

    const order = await createPaidOrder('Arbetarkund');
    const now = new Date().toISOString();
    write(`INSERT INTO payment_refunds
      (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
      VALUES ('evt_h364_worker', ?, NULL, NULL, 4900, 4900, 1, ?)`,
    order.paymentIntent, now);
    write(`INSERT INTO payment_reconciliation
      (key, kind, event_id, dispute_id, payment_intent, charge_id, order_id, state, attempts,
        last_error_kind, next_attempt_at, lease_owner, lease_until, created_at, updated_at)
      VALUES ('refund:evt_h364_worker', 'refund', 'evt_h364_worker', NULL, ?, NULL, NULL,
        'pending', 0, NULL, ?, NULL, NULL, ?, ?)`,
    order.paymentIntent, now, now, now);
    const run = await plans.reconcilePendingPayments({ owner: 'h364-test-arbetare', limit: 5 });
    // Kön kan även innehålla poster från tidigare scenarier i samma databas.
    check('arbetaren: posten behandlades', run.applied >= 1
      && one("SELECT state FROM payment_reconciliation WHERE key = 'refund:evt_h364_worker'")?.state === 'done',
    JSON.stringify(run));
    check('arbetaren: Premium återkallades', subOf(order.orderId)?.status === 'revoked');
    const workerRows = auditRows(order.orderId);
    check('arbetaren: exakt en rad – ingen dubblett från statuslagret',
      workerRows.length === 1, JSON.stringify(workerRows.map((row) => row.action)));
    check('arbetaren: raden är arbetarens och utföraren är system',
      workerRows[0]?.action === 'reconciliation-apply'
        && workerRows[0]?.actor_user_id === 'system'
        && workerRows[0]?.from_status === 'active'
        && workerRows[0]?.to_status === 'revoked',
      describeRow(workerRows[0]));

    // En omkörning av samma post får inte ge en andra rad.
    plans.seedReconciliationTasks();
    await plans.reconcilePendingPayments({ owner: 'h364-test-arbetare', limit: 5 });
    check('arbetaren: omkörning ger ingen ny rad', auditRows(order.orderId).length === 1,
      JSON.stringify(auditRows(order.orderId).map((row) => row.action)));
  }

  // ================== 11. adminåtgärd → utföraren är administratören
  {
    const admin = await createPaidOrder('Adminutförare');
    write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
    const response = await admin.api.post(`/api/admin/orders/${admin.orderId}/premium`,
      { action: 'revoke', reason: 'H3.6.4 admin kontroll' });
    check('admin: åtgärden svarar 200', response.status === 200, response.text);
    check('admin: Premium återkallades', subOf(admin.orderId)?.status === 'revoked');
    const adminRows = auditRows(admin.orderId);
    check('admin: exakt en rad med admin som utförare – inte system',
      adminRows.length === 1 && adminRows[0]?.actor_user_id === admin.userId
        && adminRows[0]?.action === 'premium-revoke'
        && adminRows[0]?.from_status === 'active' && adminRows[0]?.to_status === 'revoked',
      describeRow(adminRows[0]));
    check('admin: raden har ingen Stripe-eventkoppling', adminRows[0]?.incident_event_id === null,
      describeRow(adminRows[0]));
  }

  // ========== 12b. öppen tvist på återkallad period → ingen paus, ingen rad
  {
    const order = await createPaidOrder('Terminalkund');
    const refund = await sendWebhook(app.base, refundEvent(order, { eventId: 'evt_h364_terminal_refund' }));
    check('terminal: återbetalningen hanterades', refund.status === 200);
    const dispute = await sendWebhook(app.base, disputeEvent(order, {
      eventId: 'evt_h364_terminal_dispute', disputeId: 'dp_h364_terminal', status: 'needs_response',
    }));
    check('terminal: sen tvist svarar 200', dispute.status === 200, JSON.stringify(dispute.body));
    check('terminal: perioden förblir återkallad', subOf(order.orderId)?.status === 'revoked');
    check('terminal: ingen pausrad skrevs', auditRows(order.orderId).length === 1
      && auditRows(order.orderId)[0]?.action === 'webhook-revoke',
    JSON.stringify(auditRows(order.orderId).map((row) => row.action)));
  }

  // ============== L6: schemat har ingen FK/CHECK på actor_user_id (oförändrat)
  {
    const table = one("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'payment_admin_actions'");
    check('L6: actor_user_id är fortfarande en fri TEXT-kolumn utan FK/CHECK',
      typeof table?.sql === 'string' && /actor_user_id TEXT/.test(table.sql)
        && !/actor_user_id[^,]*REFERENCES/i.test(table.sql)
        && !/CHECK\s*\(\s*actor_user_id/i.test(table.sql),
      table?.sql);
    const indexes = all("SELECT name FROM sqlite_master WHERE type = 'index' AND tbl_name = 'payment_admin_actions'")
      .map((row) => row.name).filter((name) => !String(name).startsWith('sqlite_autoindex_'));
    check('L6: inget nytt schema eller index tillkom', indexes.length === 1
      && indexes[0] === 'idx_payment_admin_actions_order', JSON.stringify(indexes));
  }

  // =============================== L7: okända event markeras ändå hanterade
  {
    const order = await createPaidOrder('L7-kund');
    const before = subOf(order.orderId)?.status;
    const response = await sendWebhook(app.base, {
      id: 'evt_h364_refund_created',
      type: 'refund.created',
      data: {
        object: {
          id: 're_h364',
          object: 'refund',
          payment_intent: order.paymentIntent,
          amount: 4900,
          status: 'succeeded',
        },
      },
    });
    check('L7: refund.created svarar 200 (okänd typ ignoreras)', response.status === 200,
      JSON.stringify(response.body));
    check('L7: ingen Premium-ändring och ingen rad', subOf(order.orderId)?.status === before
      && auditRows(order.orderId).length === 0, JSON.stringify(auditRows(order.orderId)));
    check('L7: okänd typ markeras som hanterad – den kan aldrig köras om',
      one('SELECT event_id FROM stripe_events WHERE event_id = ?', 'evt_h364_refund_created') !== null);
  }
} finally {
  await app.stop();
  if (appB.alive()) await appB.stop();
  try { fs.rmSync(ROOT_DIR, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
