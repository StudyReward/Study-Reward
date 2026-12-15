#!/usr/bin/env node
// H3.6.8 – regressionstester för A1 och A2.
//
//   A1: köposten för en tvist ska peka på den händelse som faktiskt ändrade
//       beviset. En sen, irrelevant "created" får inte flytta event-id:t, och
//       arbetarens granskningsrad ska bära det event som beviset kommer från.
//   A2: admin mark-paid ska lämna en 'admin-mark-paid'-rad med admin som
//       utförare, och en settlement som åtgärden utlöser ska tillskrivas samma
//       admin – aldrig 'system'. Raderna är atomiska och idempotenta.
//
// Allt körs mot en tillfällig databas. Inga riktiga Stripe-anrop: en lokal
// attrapp svarar på charge-uppslaget (och kan stängas av för att simulera ett
// tillfälligt fel). Två processer delar datakatalogen i samtidighetsprovet.
import crypto from 'node:crypto';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h368'].join('_');
const ROOT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h368-'));
const DATA = path.join(ROOT_DIR, 'data');
fs.mkdirSync(DATA, { recursive: true, mode: 0o700 });

// ---- lokal Stripe-attrapp: charge -> payment_intent, av/på för fel ---------
const charges = new Map();
let chargeMode = 'fail';
const stripePort = await freePort();
const stripeServer = http.createServer((req, res) => {
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };
  const match = /^\/v1\/charges\/([A-Za-z0-9_-]+)$/.exec(req.url || '');
  if (req.method === 'GET' && match) {
    if (chargeMode === 'fail') { send(500, { error: { message: 'temporary' } }); return; }
    const paymentIntent = charges.get(match[1]);
    if (!paymentIntent) { send(404, { error: { message: 'No such charge' } }); return; }
    send(200, { id: match[1], object: 'charge', payment_intent: paymentIntent });
    return;
  }
  send(404, { error: { message: 'Not found' } });
});
await new Promise((resolve) => stripeServer.listen(stripePort, '127.0.0.1', resolve));

const env = {
  RATE_LIMIT_DISABLED: '1',
  PAYMENT_RECONCILIATION: 'off',
  STRIPE_WEBHOOK_SECRET: SECRET,
  STRIPE_SECRET_KEY: ['sk_test', 'h368'].join('_'),
  STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
};
const boot = (label, overrides = env) =>
  startServer({ label, dataDir: DATA, cleanup: false, env: overrides });
const app = await boot('h368-a');
const appB = await boot('h368-b');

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

const webhook = async (base, event) => {
  const body = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000);
  const sig = crypto.createHmac('sha256', SECRET).update(`${ts}.${body}`).digest('hex');
  const res = await fetch(`${base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': `t=${ts},v1=${sig}` },
    body,
  });
  return { status: res.status, body: await res.json().catch(() => null) };
};

const auditRows = (orderId) => all(
  'SELECT * FROM payment_admin_actions WHERE order_id = ? ORDER BY created_at, id', orderId);
const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const orderOf = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const taskOf = (disputeId) => one(
  'SELECT * FROM payment_reconciliation WHERE key = ?', `dispute:${disputeId}`);
const show = (row) => JSON.stringify(row && {
  action: row.action, from: row.from_status, to: row.to_status,
  actor: row.actor_user_id, event: row.incident_event_id, reason: row.reason,
});

const account = async (name) => {
  const api = app.client();
  const reg = await app.register({ client: api, name });
  return { api, userId: reg.result.body.user.id };
};

let counter = 0;
const pendingOrder = async (name) => {
  const acc = await account(name);
  counter += 1;
  const suffix = `h368${counter}${crypto.randomBytes(3).toString('hex')}`;
  const orderId = `order-${suffix}`;
  const paymentIntent = `pi_${suffix}`;
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, payment_intent, created_at, expires_at)
    VALUES (?, ?, '1m', 1, 4900, 'stripe', ?, 'pending', ?, ?, ?)`,
  orderId, acc.userId, `SR-${suffix.toUpperCase()}`, paymentIntent, now,
  new Date(Date.now() + 7 * 86_400_000).toISOString());
  return { ...acc, orderId, paymentIntent };
};

const payViaWebhook = (order) => webhook(app.base, {
  id: `evt_paid_${order.orderId}`,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: `cs_paid_${order.orderId}`, object: 'checkout.session', payment_status: 'paid',
      amount_total: 4900, currency: 'sek', payment_intent: order.paymentIntent,
      metadata: { order_id: order.orderId, plan_id: '1m' },
    },
  },
});

const refundBeforePayment = (order) => webhook(app.base, {
  id: `evt_refund_${order.orderId}`,
  type: 'charge.refunded',
  data: {
    object: {
      id: `ch_refund_${order.orderId}`, object: 'charge', payment_intent: order.paymentIntent,
      amount: 4900, amount_refunded: 4900, refunded: true, currency: 'sek',
      metadata: { order_id: order.orderId },
    },
  },
});

/** Tvisthändelse som bara bär charge-id (som Stripe gör när betalningen är okänd). */
const disputeEvent = ({ eventId, type, disputeId, chargeId, status }) => ({
  id: eventId,
  type,
  data: {
    object: {
      id: disputeId, object: 'dispute', charge: chargeId,
      amount: 4900, currency: 'sek', status, reason: 'fraudulent', metadata: {},
    },
  },
});

let plans = null;
try {
  // ======================================================================
  // A1: endast bevisändringen flyttar köpostens event-id
  // ======================================================================
  const a1 = await pendingOrder('A1 kund');
  const chargeA1 = `ch_a1_${a1.orderId}`;
  charges.set(chargeA1, a1.paymentIntent);
  const paidA1 = await payViaWebhook(a1);
  check('A1: ordern betalades', paidA1.status === 200, JSON.stringify(paidA1.body));
  check('A1: perioden är aktiv', subOf(a1.orderId)?.status === 'active');

  chargeMode = 'fail';
  const created = await webhook(app.base, disputeEvent({
    eventId: 'evt_a1_created', type: 'charge.dispute.created',
    disputeId: 'dp_a1', chargeId: chargeA1, status: 'needs_response',
  }));
  check('A1: skapande händelse sparas men får nytt försök (500)',
    created.status === 500, JSON.stringify(created.body));
  check('A1: kön pekar på skapande händelsen',
    taskOf('dp_a1')?.event_id === 'evt_a1_created', JSON.stringify(taskOf('dp_a1')));

  const closed = await webhook(app.base, disputeEvent({
    eventId: 'evt_a1_closed', type: 'charge.dispute.closed',
    disputeId: 'dp_a1', chargeId: chargeA1, status: 'lost',
  }));
  check('A1: avslutande händelse sparas men får nytt försök (500)',
    closed.status === 500, JSON.stringify(closed.body));
  check('A1: avslutande händelsen flyttar köpostens event-id',
    taskOf('dp_a1')?.event_id === 'evt_a1_closed', JSON.stringify(taskOf('dp_a1')));
  check('A1: beviset är slutgiltigt förlorat',
    one("SELECT status, outcome FROM payment_disputes WHERE dispute_id = 'dp_a1'")?.outcome === 'lost');

  // En fördröjd "created" ändrar inget bevis – den får inte flytta id:t.
  const late = await webhook(app.base, disputeEvent({
    eventId: 'evt_a1_late', type: 'charge.dispute.created',
    disputeId: 'dp_a1', chargeId: chargeA1, status: 'needs_response',
  }));
  check('A1: sen created får nytt försök (500)', late.status === 500, JSON.stringify(late.body));
  check('A1: sen created flyttar inte event-id:t',
    taskOf('dp_a1')?.event_id === 'evt_a1_closed', JSON.stringify(taskOf('dp_a1')));

  // Samma avslutande händelse igen: ingen ny köpost, inget nytt event-id.
  const duplicate = await webhook(app.base, disputeEvent({
    eventId: 'evt_a1_closed', type: 'charge.dispute.closed',
    disputeId: 'dp_a1', chargeId: chargeA1, status: 'lost',
  }));
  check('A1: dubblett av avslutande händelsen får nytt försök (500)',
    duplicate.status === 500);
  check('A1: fortfarande en köpost med samma event-id',
    all("SELECT * FROM payment_reconciliation WHERE key = 'dispute:dp_a1'").length === 1
      && taskOf('dp_a1')?.event_id === 'evt_a1_closed',
    JSON.stringify(taskOf('dp_a1')));

  // En återbetalning med samma id som det sena eventet får aldrig bindas av
  // tvistens arbete (event-id:n får inte korsa varandra).
  write(`INSERT INTO payment_refunds
    (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES ('evt_a1_late', NULL, NULL, NULL, 4900, 4900, 1, ?)`, new Date().toISOString());

  // ======================================================================
  // A1: samtidigt skapande och avslutande i två processer
  // ======================================================================
  const a1b = await pendingOrder('A1 samtidig');
  const chargeA1b = `ch_a1b_${a1b.orderId}`;
  charges.set(chargeA1b, a1b.paymentIntent);
  await payViaWebhook(a1b);
  const concurrent = await Promise.all([
    webhook(app.base, disputeEvent({
      eventId: 'evt_a1b_created', type: 'charge.dispute.created',
      disputeId: 'dp_a1b', chargeId: chargeA1b, status: 'needs_response',
    })),
    webhook(appB.base, disputeEvent({
      eventId: 'evt_a1b_closed', type: 'charge.dispute.closed',
      disputeId: 'dp_a1b', chargeId: chargeA1b, status: 'lost',
    })),
  ]);
  check('A1: båda samtidiga tvisthändelserna får nytt försök (500)',
    concurrent.every((res) => res.status === 500), JSON.stringify(concurrent.map((r) => r.status)));
  check('A1: samtidighet ger en köpost som pekar på det avslutande eventet',
    all("SELECT * FROM payment_reconciliation WHERE key = 'dispute:dp_a1b'").length === 1
      && taskOf('dp_a1b')?.event_id === 'evt_a1b_closed',
    JSON.stringify(taskOf('dp_a1b')));
  check('A1: beviset är förlorat', one("SELECT outcome FROM payment_disputes WHERE dispute_id = 'dp_a1b'")?.outcome === 'lost');

  // ======================================================================
  // A1: arbetaren tillämpar beviset och skriver rätt event-id
  // ======================================================================
  process.env.DATA_DIR = DATA;
  process.env.NODE_ENV = 'test';
  process.env.STRIPE_SECRET_KEY = env.STRIPE_SECRET_KEY;
  process.env.STRIPE_WEBHOOK_SECRET = SECRET;
  process.env.STRIPE_API_BASE = env.STRIPE_API_BASE;
  plans = await import('../../server/plans.mjs');

  chargeMode = 'ok';
  const run = await plans.reconcilePendingPayments({ owner: 'h368-probe', limit: 10 });
  check('A1: arbetaren behandlade posterna', run.applied >= 2, JSON.stringify(run));
  check('A1: Premium återkallades', subOf(a1.orderId)?.status === 'revoked');
  const a1Rows = auditRows(a1.orderId);
  check('A1: exakt en granskningsrad',
    a1Rows.length === 1, JSON.stringify(a1Rows.map((row) => row.action)));
  check('A1: raden bär det avslutande eventet – inte det sena created',
    a1Rows[0]?.incident_event_id === 'evt_a1_closed'
      && a1Rows[0]?.action === 'reconciliation-apply'
      && a1Rows[0]?.actor_user_id === 'system'
      && a1Rows[0]?.from_status === 'active'
      && a1Rows[0]?.to_status === 'revoked',
    show(a1Rows[0]));
  check('A1: tvistens event-id band ingen återbetalningsrad',
    one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_a1_late'")?.order_id === null);
  const a1bRows = auditRows(a1b.orderId);
  check('A1: samtidighetens rad bär det avslutande eventet',
    a1bRows.length === 1 && a1bRows[0]?.incident_event_id === 'evt_a1b_closed',
    show(a1bRows[0]));

  // Omkörning ger ingen ny rad.
  plans.seedReconciliationTasks();
  await plans.reconcilePendingPayments({ owner: 'h368-probe', limit: 10 });
  check('A1: omkörning ger ingen ny rad', auditRows(a1.orderId).length === 1,
    JSON.stringify(auditRows(a1.orderId).map((row) => row.action)));

  // ======================================================================
  // A2: admin mark-paid – två atomiska rader, admin som utförare
  // ======================================================================
  const admin = await account('A2 admin');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const adminApi = admin.api;

  const p1 = await pendingOrder('A2 iade');
  await refundBeforePayment(p1);
  const p1Paid = await adminApi.post(`/api/admin/orders/${p1.orderId}/paid`, { note: 'Manuell kontroll' });
  check('A2: admin mark-paid svarar 200', p1Paid.status === 200, p1Paid.text);
  check('A2: Premium återkallades via settlement', subOf(p1.orderId)?.status === 'revoked',
    JSON.stringify(subOf(p1.orderId)));
  const p1Rows = auditRows(p1.orderId);
  check('A2: exakt två rader (åtgärd + övergång)', p1Rows.length === 2,
    JSON.stringify(p1Rows.map((row) => row.action)));
  const markRow = p1Rows.find((row) => row.action === 'admin-mark-paid');
  const transitionRow = p1Rows.find((row) => row.action === 'premium-revoke');
  check('A2: admin-mark-paid med admin som utförare och ingen statusövergång i raden',
    markRow?.actor_user_id === admin.userId
      && markRow?.from_status === null && markRow?.to_status === null,
    show(markRow));
  check('A2: övergången active->revoked är tillskriven admin, inte system',
    transitionRow?.actor_user_id === admin.userId
      && transitionRow?.from_status === 'active'
      && transitionRow?.to_status === 'revoked',
    show(transitionRow));
  check('A2: ingen rad är system och ingen är confirm-settlement',
    p1Rows.every((row) => row.actor_user_id === admin.userId
      && row.action !== 'confirm-settlement'), JSON.stringify(p1Rows.map((row) => row.action)));

  const p1Repeat = await adminApi.post(`/api/admin/orders/${p1.orderId}/paid`, {});
  check('A2: upprepat mark-paid svarar 200', p1Repeat.status === 200, p1Repeat.text);
  check('A2: upprepat mark-paid ger inga nya rader', auditRows(p1.orderId).length === 2,
    JSON.stringify(auditRows(p1.orderId).map((row) => row.action)));

  // Utan settlement: bara åtgärdsraden, ingen påhittad övergång.
  const p2 = await pendingOrder('A2 vanlig');
  await adminApi.post(`/api/admin/orders/${p2.orderId}/paid`, {});
  check('A2: vanlig admin mark-paid aktiverar Premium', subOf(p2.orderId)?.status === 'active');
  check('A2: bara admin-mark-paid skrivs utan övergång',
    auditRows(p2.orderId).length === 1 && auditRows(p2.orderId)[0]?.action === 'admin-mark-paid',
    JSON.stringify(auditRows(p2.orderId).map((row) => row.action)));

  // Audit-fel rullar tillbaka order, period och rader.
  const p3 = await pendingOrder('A2 rollback');
  await refundBeforePayment(p3);
  write(`CREATE TRIGGER h368_block BEFORE INSERT ON payment_admin_actions
    WHEN NEW.actor_user_id = '${admin.userId}'
    BEGIN SELECT RAISE(ABORT, 'blockerad av H3.6.8'); END`);
  let p3Fail;
  try {
    p3Fail = await adminApi.post(`/api/admin/orders/${p3.orderId}/paid`, {});
  } finally {
    write('DROP TRIGGER h368_block');
  }
  check('A2: audit-fel ger 500', p3Fail.status === 500, p3Fail.text);
  check('A2: order och period rullades tillbaka',
    orderOf(p3.orderId)?.status === 'pending' && orderOf(p3.orderId)?.paid_at === null
      && subOf(p3.orderId) === null,
    JSON.stringify({ order: orderOf(p3.orderId)?.status, sub: subOf(p3.orderId) }));
  check('A2: inga rader blev kvar', auditRows(p3.orderId).length === 0);
  const p3Retry = await adminApi.post(`/api/admin/orders/${p3.orderId}/paid`, {});
  check('A2: nytt försök lyckas med två rader',
    p3Retry.status === 200 && subOf(p3.orderId)?.status === 'revoked'
      && auditRows(p3.orderId).length === 2,
    JSON.stringify(auditRows(p3.orderId).map((row) => row.action)));

  const incidentsBefore = one('SELECT COUNT(*) AS n FROM stripe_incident_events').n;
  await adminApi.post(`/api/admin/orders/${p2.orderId}/paid`, {});
  check('A2: stripe_incident_events rörs inte av admin mark-paid',
    one('SELECT COUNT(*) AS n FROM stripe_incident_events').n === incidentsBefore);

  // ======================================================================
  // A2: behörighet, CSRF och rate limiting
  // ======================================================================
  const outsider = await account('A2 utomstående');
  const forbidden = await outsider.api.post(`/api/admin/orders/${p2.orderId}/paid`, {});
  check('A2: icke-admin nekas (403)', forbidden.status === 403, forbidden.text);

  const csrfRes = await fetch(`${app.base}/api/admin/orders/${p2.orderId}/paid`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: adminApi.cookie,
      Origin: 'https://evil.example',
    },
    body: '{}',
  });
  check('A2: fel ursprung nekas (403)', csrfRes.status === 403,
    JSON.stringify({ status: csrfRes.status, body: await csrfRes.text() }));

  // Egen process utan RATE_LIMIT_DISABLED – samma databas, samma admin.
  const { RATE_LIMIT_DISABLED: _ignored, ...limitedEnv } = env;
  const limited = await boot('h368-limited', limitedEnv);
  try {
    const hit = () => fetch(`${limited.base}/api/admin/orders/${p2.orderId}/paid`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: adminApi.cookie, 'X-Requested-With': 'studyreward' },
      body: '{}',
    });
    const first = await hit();
    check('A2: normal adminåtgärd släpps igenom med rate limit aktiv', first.status === 200,
      String(first.status));
    let allowed = 1;
    let blocked = null;
    for (let i = 0; i < 35 && !blocked; i += 1) {
      const res = await hit();
      if (res.status === 429) blocked = res;
      else allowed += 1;
    }
    check('A2: rate limit stoppar först efter den generösa gränsen (30)',
      blocked !== null && allowed === 30,
      JSON.stringify({ allowed, blockedStatus: blocked?.status }));
    check('A2: 429 innehåller Retry-After', Boolean(blocked?.headers.get('retry-after')),
      String(blocked?.status));
  } finally {
    await limited.stop();
  }
} finally {
  await app.stop();
  if (appB.alive()) await appB.stop();
  await new Promise((resolve) => stripeServer.close(resolve));
  try { fs.rmSync(ROOT_DIR, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
