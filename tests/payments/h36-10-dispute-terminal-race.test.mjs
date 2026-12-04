#!/usr/bin/env node
// H3.6.10 – terminala tvistbeslut får inte tappas eller skrivas över.
//
//   A1-1: en closed/lost som kommer efter att arbetaren kört klart ska lösas
//         upp via den sparade, verifierade orderkopplingen och tillämpas.
//         Köposten ska öppnas igen med det nya event-id:t, men åtgärden får
//         bara ge en verklig övergång och en granskningsrad.
//   A1-2: även i konfliktdalen (metadata vs charge/payment_intent) ska ett
//         terminalt closed/lost låsas, så att en sen created inte backar det.
//
// Allt körs mot en tillfällig databas. Stripe är en lokal attrapp som kan
// svara 200/5xx/404 per charge och fördröja ett svar, så att webhook och
// arbetare kan korsas deterministiskt. Inga riktiga anrop görs.
import crypto from 'node:crypto';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const SECRET = ['whsec', 'h3610'].join('_');
const ROOT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h3610-'));
const DATA = path.join(ROOT_DIR, 'data');
fs.mkdirSync(DATA, { recursive: true, mode: 0o700 });

const charges = new Map();
const delays = new Map();
const stripePort = await freePort();
const stripe = http.createServer((req, res) => {
  const match = /^\/v1\/charges\/([A-Za-z0-9_-]+)$/.exec(req.url || '');
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };
  if (!match) { send(404, { error: { message: 'no' } }); return; }
  const finish = () => {
    const mode = charges.get(match[1]);
    if (!mode || mode === '404') { send(404, { error: { message: 'No such charge' } }); return; }
    if (mode === '500') { send(500, { error: { message: 'temporary' } }); return; }
    send(200, { id: match[1], object: 'charge', payment_intent: mode.slice(3) });
  };
  const wait = delays.get(match[1]) ?? 0;
  if (wait) setTimeout(finish, wait); else finish();
});
await new Promise((resolve) => stripe.listen(stripePort, '127.0.0.1', resolve));

const env = {
  RATE_LIMIT_DISABLED: '1',
  PAYMENT_RECONCILIATION: 'off',
  STRIPE_WEBHOOK_SECRET: SECRET,
  STRIPE_SECRET_KEY: ['sk_test', 'h3610'].join('_'),
  STRIPE_API_BASE: `http://127.0.0.1:${stripePort}/v1`,
};
const boot = (label) => startServer({ label, dataDir: DATA, cleanup: false, env });
const app = await boot('h3610-a');
const appB = await boot('h3610-b');

const one = (sql, ...p) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...p) ?? null; } finally { db.close(); }
};
const all = (sql, ...p) => {
  const db = app.openDb();
  try { return db.prepare(sql).all(...p); } finally { db.close(); }
};
const write = (sql, ...p) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...p); } finally { db.close(); }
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
const account = async (name) => {
  const api = app.client();
  const reg = await app.register({ client: api, name });
  if (reg.result.status !== 201) throw new Error(reg.result.text);
  return reg.result.body.user.id;
};
let counter = 0;
const newOrder = async (name, paid = true) => {
  const userId = await account(name);
  counter += 1;
  const orderId = `o-h3610-${counter}`;
  const paymentIntent = `pi_h3610_${counter}`;
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id,user_id,plan_id,months,amount_ore,method,reference,status,payment_intent,created_at,expires_at)
    VALUES (?,?,'1m',1,4900,'stripe',?,'pending',?,?,?)`,
  orderId, userId, `SR-${orderId}`, paymentIntent, now,
  new Date(Date.now() + 7 * 86_400_000).toISOString());
  if (paid) {
    const res = await webhook(app.base, {
      id: `evt_paid_${orderId}`, type: 'checkout.session.completed',
      data: { object: { id: `cs_${orderId}`, object: 'checkout.session', payment_status: 'paid',
        amount_total: 4900, currency: 'sek', payment_intent: paymentIntent,
        metadata: { order_id: orderId, plan_id: '1m' } } },
    });
    if (res.status !== 200) throw new Error(res.body ? JSON.stringify(res.body) : 'pay failed');
  }
  return { orderId, paymentIntent, userId };
};
const dispute = (eventId, type, disputeId, chargeId, status, extra = {}) => ({
  id: eventId,
  type,
  data: {
    object: {
      id: disputeId, object: 'dispute', charge: chargeId,
      amount: 4900, currency: 'sek', status, reason: 'fraudulent', metadata: {}, ...extra,
    },
  },
});
const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const orderOf = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const disputeRow = (disputeId) => one('SELECT * FROM payment_disputes WHERE dispute_id = ?', disputeId);
const taskOf = (disputeId) => one('SELECT * FROM payment_reconciliation WHERE key = ?', `dispute:${disputeId}`);
const rowsOf = (orderId) => all(
  'SELECT * FROM payment_admin_actions WHERE order_id = ? ORDER BY created_at, id', orderId);
const fields = (orderId, disputeId) => JSON.stringify({
  dispute: disputeRow(disputeId) && { status: disputeRow(disputeId).status, outcome: disputeRow(disputeId).outcome },
  task: taskOf(disputeId) && { state: taskOf(disputeId).state, event: taskOf(disputeId).event_id },
  order: orderOf(orderId)?.dispute_state,
  sub: subOf(orderId) && { status: subOf(orderId).status, seq: subOf(orderId).status_seq },
  audit: rowsOf(orderId).map((row) => ({ action: row.action, actor: row.actor_user_id, event: row.incident_event_id })),
});

let plans = null;
try {
  // ============================================================ S1 + S3
  // created -> worker done -> closed/lost (order kan inte lösas från eventet)
  const s1 = await newOrder('S1 kund');
  charges.set(`ch_s1_${s1.orderId}`, '500');
  await webhook(app.base, dispute('evt_s1_created', 'charge.dispute.created', 'dp_s1', `ch_s1_${s1.orderId}`, 'needs_response'));
  const seqAfterPay = subOf(s1.orderId)?.status_seq;
  charges.set(`ch_s1_${s1.orderId}`, 'ok:' + s1.paymentIntent);
  process.env.DATA_DIR = DATA;
  process.env.NODE_ENV = 'test';
  process.env.STRIPE_SECRET_KEY = env.STRIPE_SECRET_KEY;
  process.env.STRIPE_WEBHOOK_SECRET = SECRET;
  process.env.STRIPE_API_BASE = env.STRIPE_API_BASE;
  plans = await import('../../server/plans.mjs');
  let run = await plans.reconcilePendingPayments({ owner: 'h3610-s1', limit: 10 });
  check('S1: arbetaren pausade på det öppna beviset', run.applied >= 1
    && subOf(s1.orderId)?.status === 'paused'
    && taskOf('dp_s1')?.state === 'done'
    && taskOf('dp_s1')?.event_id === 'evt_s1_created',
  fields(s1.orderId, 'dp_s1'));

  // Avslutande händelse med okänt charge: ordern kan inte lösas från eventet.
  charges.set('ch_s1_unknown', '404');
  const s1Closed = await webhook(app.base, dispute(
    'evt_s1_closed', 'charge.dispute.closed', 'dp_s1', 'ch_s1_unknown', 'lost'));
  check('S1: closed/lost svarar 200', s1Closed.status === 200);
  check('S1: terminalt beslut tillämpades via sparat bevis', subOf(s1.orderId)?.status === 'revoked'
    && disputeRow('dp_s1')?.outcome === 'lost' && orderOf(s1.orderId)?.dispute_state === 'lost',
  fields(s1.orderId, 'dp_s1'));
  check('S1: done-posten öppnades igen med det nya event-id:t',
    taskOf('dp_s1')?.state === 'pending' && taskOf('dp_s1')?.event_id === 'evt_s1_closed',
    fields(s1.orderId, 'dp_s1'));
  const s1Rows = rowsOf(s1.orderId);
  check('S1: exakt två rader, paus(created) + revoke(closed), system',
    s1Rows.length === 2 && s1Rows[0].action === 'reconciliation-apply'
      && s1Rows[0].incident_event_id === 'evt_s1_created' && s1Rows[0].to_status === 'paused'
      && s1Rows[1].action === 'webhook-revoke' && s1Rows[1].incident_event_id === 'evt_s1_closed'
      && s1Rows[1].to_status === 'revoked' && s1Rows.every((row) => row.actor_user_id === 'system'),
  JSON.stringify(s1Rows.map((row) => [row.action, row.to_status, row.incident_event_id])));
  check('S1: status_seq ökade en gång för revoke', subOf(s1.orderId)?.status_seq === seqAfterPay + 2,
    JSON.stringify({ before: seqAfterPay, after: subOf(s1.orderId)?.status_seq }));

  run = await plans.reconcilePendingPayments({ owner: 'h3610-s1b', limit: 10 });
  check('S3: omkörning är idempotent (ingen ny rad, posten klar)',
    rowsOf(s1.orderId).length === 2 && taskOf('dp_s1')?.state === 'done'
      && subOf(s1.orderId)?.status === 'revoked',
  fields(s1.orderId, 'dp_s1'));

  // ============================================================ S2
  // created -> lease -> closed (fördröjd) -> worker hinner klart först.
  const s2 = await newOrder('S2 kund');
  charges.set(`ch_s2_${s2.orderId}`, '500');
  await webhook(app.base, dispute('evt_s2_created', 'charge.dispute.created', 'dp_s2', `ch_s2_${s2.orderId}`, 'needs_response'));
  let lease = null;
  for (let i = 0; i < 20; i += 1) {
    const t = plans.claimReconciliationTask('h3610-s2');
    if (!t) break;
    if (t.key === 'dispute:dp_s2') { lease = t; break; }
    plans.settleReconciliationTask(t.key, { state: 'retry', errorKind: 'PROBE_SKIP' });
  }
  check('S2: lease togs', lease?.key === 'dispute:dp_s2');
  charges.set(`ch_s2_${s2.orderId}`, 'ok:' + s2.paymentIntent);
  charges.set('ch_s2_unknown', '404');
  delays.set('ch_s2_unknown', 900);
  const s2Closed = webhook(appB.base, dispute(
    'evt_s2_closed', 'charge.dispute.closed', 'dp_s2', 'ch_s2_unknown', 'lost'));
  await new Promise((resolve) => setTimeout(resolve, 100));
  const s2Applied = await plans.runReconciliationTask(lease);
  plans.settleReconciliationTask(lease.key, s2Applied);
  check('S2: worker hann tillämpa det äldre beviset', s2Applied.state === 'done'
    && subOf(s2.orderId)?.status === 'paused', fields(s2.orderId, 'dp_s2'));
  const s2ClosedResult = await s2Closed;
  check('S2: terminalt beslut kom ändå fram', s2ClosedResult.status === 200
    && subOf(s2.orderId)?.status === 'revoked'
    && disputeRow('dp_s2')?.outcome === 'lost'
    && orderOf(s2.orderId)?.dispute_state === 'lost',
  fields(s2.orderId, 'dp_s2'));
  const s2Rows = rowsOf(s2.orderId);
  check('S2: rätt event på revoke-raden, ingen dubbelrad',
    s2Rows.length === 2 && s2Rows[1].to_status === 'revoked'
      && s2Rows[1].incident_event_id === 'evt_s2_closed'
      && s2Rows.filter((row) => row.to_status === 'revoked').length === 1,
  JSON.stringify(s2Rows.map((row) => [row.to_status, row.incident_event_id])));
  check('S2: posten är öppnad med closed-eventet eller redan omkörd',
    (taskOf('dp_s2')?.state === 'pending' && taskOf('dp_s2')?.event_id === 'evt_s2_closed')
      || (taskOf('dp_s2')?.state === 'done' && taskOf('dp_s2')?.event_id === 'evt_s2_closed'),
  fields(s2.orderId, 'dp_s2'));

  // S2b: webhooken hinner skriva beviset innan arbetarens uppslag blir klart.
  const s2b = await newOrder('S2b kund');
  charges.set(`ch_s2b_${s2b.orderId}`, '500');
  await webhook(app.base, dispute('evt_s2b_created', 'charge.dispute.created', 'dp_s2b', `ch_s2b_${s2b.orderId}`, 'needs_response'));
  let lease2b = null;
  for (let i = 0; i < 20; i += 1) {
    const t = plans.claimReconciliationTask('h3610-s2b');
    if (!t) break;
    if (t.key === 'dispute:dp_s2b') { lease2b = t; break; }
    plans.settleReconciliationTask(t.key, { state: 'retry', errorKind: 'PROBE_SKIP' });
  }
  charges.set(`ch_s2b_${s2b.orderId}`, 'ok:' + s2b.paymentIntent);
  delays.set(`ch_s2b_${s2b.orderId}`, 700);
  const workerSlow = plans.runReconciliationTask(lease2b);
  await new Promise((resolve) => setTimeout(resolve, 100));
  charges.set('ch_s2b_unknown', '404');
  const s2bClosed = await webhook(appB.base, dispute(
    'evt_s2b_closed', 'charge.dispute.closed', 'dp_s2b', 'ch_s2b_unknown', 'lost'));
  const s2bApplied = await workerSlow;
  plans.settleReconciliationTask(lease2b.key, s2bApplied);
  check('S2b: webhooken skrev terminalt bevis först', s2bClosed.status === 200
    && disputeRow('dp_s2b')?.outcome === 'lost');
  check('S2b: arbetaren tillämpade det nya beviset, inte det gamla', s2bApplied.state === 'done'
    && subOf(s2b.orderId)?.status === 'revoked',
  fields(s2b.orderId, 'dp_s2b'));
  const s2bRows = rowsOf(s2b.orderId);
  check('S2b: ingen pausrad skrevs och revoke bär closed-eventet',
    s2bRows.length === 1 && s2bRows[0].to_status === 'revoked'
      && s2bRows[0].incident_event_id === 'evt_s2b_closed',
  JSON.stringify(s2bRows.map((row) => [row.to_status, row.incident_event_id])));

  // ============================================================ S4
  const s4 = await newOrder('S4 kund');
  charges.set(`ch_s4_${s4.orderId}`, 'ok:' + s4.paymentIntent);
  await webhook(app.base, dispute('evt_s4_lost', 'charge.dispute.closed', 'dp_s4', `ch_s4_${s4.orderId}`, 'lost'));
  const s4AuditBefore = rowsOf(s4.orderId).length;
  const s4Late = await webhook(app.base, dispute(
    'evt_s4_late', 'charge.dispute.created', 'dp_s4', `ch_s4_${s4.orderId}`, 'needs_response'));
  check('S4: sen created efter lost backar inte beslutet', s4Late.status === 200
    && disputeRow('dp_s4')?.status === 'closed' && disputeRow('dp_s4')?.outcome === 'lost'
    && subOf(s4.orderId)?.status === 'revoked'
    && rowsOf(s4.orderId).length === s4AuditBefore,
  fields(s4.orderId, 'dp_s4'));

  // ============================================================ S5
  // Metadata/charge/payment_intent-konflikt: terminalt beslut ska låsas.
  const s5 = await newOrder('S5 kund');
  const conflictEvent = (id, type, status) => ({
    id, type,
    data: { object: { id: 'dp_s5', object: 'dispute', charge: 'ch_s5_other',
      payment_intent: 'pi_s5_other', amount: 4900, currency: 'sek', status,
      reason: 'fraudulent', metadata: { order_id: s5.orderId } } },
  });
  const s5Closed = await webhook(app.base, conflictEvent('evt_s5_closed', 'charge.dispute.closed', 'lost'));
  const s5Late = await webhook(app.base, conflictEvent('evt_s5_late', 'charge.dispute.created', 'needs_response'));
  check('S5: konfliktens closed/lost behandlas', s5Closed.status === 200 && s5Late.status === 200);
  check('S5: terminalt outcome låses även i konfliktdalen', disputeRow('dp_s5')?.status === 'closed'
    && disputeRow('dp_s5')?.outcome === 'lost' && taskOf('dp_s5')?.event_id === 'evt_s5_closed',
  fields(s5.orderId, 'dp_s5'));
  check('S5: ingen Premium-ändring eller audit i konflikten', subOf(s5.orderId)?.status === 'active'
    && rowsOf(s5.orderId).length === 0 && orderOf(s5.orderId)?.dispute_state === 'none',
  fields(s5.orderId, 'dp_s5'));

  // ============================================================ S6 + S7
  const s6 = await newOrder('S6 kund');
  charges.set(`ch_s6_${s6.orderId}`, 'ok:' + s6.paymentIntent);
  await webhook(app.base, dispute('evt_s6_lost', 'charge.dispute.closed', 'dp_s6', `ch_s6_${s6.orderId}`, 'lost'));
  const s6Before = rowsOf(s6.orderId).length;
  await webhook(app.base, dispute('evt_s6_won', 'charge.dispute.closed', 'dp_s6', `ch_s6_${s6.orderId}`, 'won'));
  await webhook(app.base, dispute('evt_s6_lost', 'charge.dispute.closed', 'dp_s6', `ch_s6_${s6.orderId}`, 'lost'));
  await webhook(app.base, dispute('evt_s6_lost2', 'charge.dispute.closed', 'dp_s6', `ch_s6_${s6.orderId}`, 'lost'));
  check('S6/S7: första terminala beslutet står kvar, inga nya rader',
    disputeRow('dp_s6')?.outcome === 'lost' && subOf(s6.orderId)?.status === 'revoked'
      && rowsOf(s6.orderId).length === s6Before,
  fields(s6.orderId, 'dp_s6'));

  // ============================================================ S9
  const s9 = await newOrder('S9 kund');
  charges.set(`ch_s9_${s9.orderId}`, '500');
  const s9a = await webhook(app.base, dispute('evt_s9_created', 'charge.dispute.created', 'dp_s9', `ch_s9_${s9.orderId}`, 'needs_response'));
  const s9b = await webhook(app.base, dispute('evt_s9_closed', 'charge.dispute.closed', 'dp_s9', `ch_s9_${s9.orderId}`, 'lost'));
  check('S9: 5xx ger retry med bevarat terminalt event', s9a.status === 500 && s9b.status === 500
    && taskOf('dp_s9')?.event_id === 'evt_s9_closed' && taskOf('dp_s9')?.state === 'pending',
  fields(s9.orderId, 'dp_s9'));
  charges.set(`ch_s9_${s9.orderId}`, 'ok:' + s9.paymentIntent);
  await plans.reconcilePendingPayments({ owner: 'h3610-s9', limit: 10 });
  check('S9: efter återhämtning tillämpas closed-eventet', subOf(s9.orderId)?.status === 'revoked'
    && rowsOf(s9.orderId).length === 1
    && rowsOf(s9.orderId)[0].incident_event_id === 'evt_s9_closed',
  fields(s9.orderId, 'dp_s9'));

  // ============================================================ S10
  const s10 = await newOrder('S10 kund', false);
  charges.set('ch_s10_unknown', '404');
  const s10a = await webhook(app.base, dispute('evt_s10_closed', 'charge.dispute.closed', 'dp_s10', 'ch_s10_unknown', 'lost'));
  check('S10: okänd order ger 200, bevis och köpost utan order',
    s10a.status === 200 && disputeRow('dp_s10')?.outcome === 'lost'
      && taskOf('dp_s10')?.event_id === 'evt_s10_closed'
      && disputeRow('dp_s10')?.order_id === null,
  fields(s10.orderId, 'dp_s10'));
  check('S10: ingen Premium eller audit på fel order', subOf(s10.orderId) === null
    && rowsOf(s10.orderId).length === 0);

  // ============================================================ S11
  const s11 = await newOrder('S11 kund');
  charges.set(`ch_s11_${s11.orderId}`, 'ok:' + s11.paymentIntent);
  write(`INSERT INTO payment_refunds
    (event_id,payment_intent,charge_id,order_id,amount_ore,refunded_ore,full,created_at)
    VALUES ('evt_s11_refund',?,NULL,NULL,4900,4900,1,?)`, s11.paymentIntent, new Date().toISOString());
  write(`INSERT INTO payment_disputes
    (dispute_id,payment_intent,charge_id,amount_ore,currency,status,outcome,created_at,updated_at)
    VALUES ('dp_s11_lost',?, 'ch_s11_a',4900,'sek','lost','lost',?,?)`,
  s11.paymentIntent, new Date().toISOString(), new Date().toISOString());
  write(`INSERT INTO payment_disputes
    (dispute_id,payment_intent,charge_id,amount_ore,currency,status,outcome,created_at,updated_at)
    VALUES ('dp_s11_open',?, 'ch_s11_b',4900,'sek','needs_response',NULL,?,?)`,
  s11.paymentIntent, new Date().toISOString(), new Date().toISOString());
  plans.enqueueReconciliation({ kind: 'refund', eventId: 'evt_s11_refund', paymentIntent: s11.paymentIntent });
  plans.enqueueReconciliation({ kind: 'dispute', eventId: 'evt_s11_a', disputeId: 'dp_s11_lost', paymentIntent: s11.paymentIntent });
  plans.enqueueReconciliation({ kind: 'dispute', eventId: 'evt_s11_b', disputeId: 'dp_s11_open', paymentIntent: s11.paymentIntent });
  await plans.reconcilePendingPayments({ owner: 'h3610-s11', limit: 10 });
  check('S11: refund + två tvister band till rätt order', subOf(s11.orderId)?.status === 'revoked'
    && disputeRow('dp_s11_lost')?.order_id === s11.orderId
    && disputeRow('dp_s11_open')?.order_id === s11.orderId
    && one("SELECT order_id FROM payment_refunds WHERE event_id='evt_s11_refund'")?.order_id === s11.orderId,
  fields(s11.orderId, 'dp_s11_lost'));
  check('S11: refundens event-id förblev sitt eget', one(
    "SELECT event_id FROM payment_refunds WHERE event_id='evt_s11_refund'")?.event_id === 'evt_s11_refund'
    && !all("SELECT event_id FROM payment_refunds WHERE event_id LIKE 'evt_s11_%' AND event_id <> 'evt_s11_refund'").length);

  // ============================================================ S12
  const s12 = await newOrder('S12 kund');
  charges.set(`ch_s12_${s12.orderId}`, '500');
  await webhook(app.base, dispute('evt_s12_created', 'charge.dispute.created', 'dp_s12', `ch_s12_${s12.orderId}`, 'needs_response'));
  await webhook(app.base, dispute('evt_s12_closed', 'charge.dispute.closed', 'dp_s12', `ch_s12_${s12.orderId}`, 'lost'));
  charges.set(`ch_s12_${s12.orderId}`, 'ok:' + s12.paymentIntent);
  write(`CREATE TRIGGER h3610_block BEFORE INSERT ON payment_admin_actions
    WHEN NEW.actor_user_id = 'system' BEGIN SELECT RAISE(ABORT,'block'); END`);
  const s12Run = await plans.reconcilePendingPayments({ owner: 'h3610-s12', limit: 10 });
  write('DROP TRIGGER h3610_block');
  check('S12: audit-fel ger retry och full rollback', s12Run.retried >= 1
    && subOf(s12.orderId)?.status === 'active' && rowsOf(s12.orderId).length === 0
    && taskOf('dp_s12')?.state === 'retry' && taskOf('dp_s12')?.event_id === 'evt_s12_closed',
  fields(s12.orderId, 'dp_s12'));
  // Backoffen har löpt ut: gör posten körbar igen utan att ändra dess bevis.
  write("UPDATE payment_reconciliation SET next_attempt_at = ? WHERE key = 'dispute:dp_s12'", new Date().toISOString());
  await plans.reconcilePendingPayments({ owner: 'h3610-s12b', limit: 10 });
  check('S12: nytt försök lyckas med en rad', subOf(s12.orderId)?.status === 'revoked'
    && rowsOf(s12.orderId).length === 1
    && rowsOf(s12.orderId)[0].incident_event_id === 'evt_s12_closed',
  fields(s12.orderId, 'dp_s12'));
} finally {
  await app.stop();
  if (appB.alive()) await appB.stop();
  await new Promise((resolve) => stripe.close(resolve));
  fs.rmSync(ROOT_DIR, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
