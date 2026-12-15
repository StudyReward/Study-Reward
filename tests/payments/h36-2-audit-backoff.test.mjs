#!/usr/bin/env node
// H3.6.2 – regressionstester för de tre medelrisker som hittades i H3.6.1.
//
//   M1: två samtidiga adminåtgärder får bara en sann övergångsrad i audit,
//   M2: automatiska Premium-ändringar får en append-only rad med actor=system
//       och en misslyckad åtgärd rullar tillbaka både status och rad,
//   M3: en omstart (seed) får inte tidigarelägga en planerad körning.
//
// Allt körs mot en tillfällig databas under TMPDIR. Inga riktiga betalningar,
// återbetalningar eller Stripe-anrop görs; Stripe-adressen pekar på en stängd
// port och används aldrig eftersom bevisen redan har ett payment_intent.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const ROOT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h362-'));
const DATA = path.join(ROOT_DIR, 'data');
fs.mkdirSync(DATA, { recursive: true, mode: 0o700 });

// Samma datakatalog delas av två serverprocesser (M1) och av testprocessens
// in-process-import av plans.mjs (M2/M3).
const env = {
  RATE_LIMIT_DISABLED: '1',
  PAYMENT_RECONCILIATION: 'off',
  STRIPE_SECRET_KEY: ['sk_test', 'h362'].join('_'),
  STRIPE_WEBHOOK_SECRET: ['whsec', 'h362'].join('_'),
  STRIPE_API_BASE: 'http://127.0.0.1:9/v1',
};
const boot = (label) => startServer({ label, dataDir: DATA, cleanup: false, env });
const appA = await boot('h362-a');
const appB = await boot('h362-b');

const one = (sql, ...params) => {
  const db = appA.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const all = (sql, ...params) => {
  const db = appA.openDb();
  try { return db.prepare(sql).all(...params); } finally { db.close(); }
};
const write = (sql, ...params) => {
  const db = appA.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const account = async (target, name) => {
  const api = target.client();
  const registered = await target.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`${name}: ${registered.result.text}`);
  return { api, userId: registered.result.body.user.id };
};
const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const orderOf = (orderId) => one('SELECT * FROM payment_orders WHERE id = ?', orderId);
const auditRows = (orderId) => all(
  'SELECT * FROM payment_admin_actions WHERE order_id = ? ORDER BY created_at, id', orderId);
// Admin mark-paid lämnar sedan H3.6.8 en egen åtgärdsrad. M1/M2 handlar om
// Premium-övergångar, så de räknar bara dem (och ser fortfarande till att det
// blir exakt en).
const transitionRows = (orderId) => auditRows(orderId)
  .filter((row) => row.action !== 'admin-mark-paid');
const taskOf = (key) => one('SELECT * FROM payment_reconciliation WHERE key = ?', key);

const insertRefund = ({ eventId, paymentIntent = null, chargeId = null, orderId = null, amountOre = 4_900 }) => {
  write(`INSERT INTO payment_refunds
    (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 1, ?)`,
  eventId, paymentIntent, chargeId, orderId, amountOre, amountOre, new Date().toISOString());
};
const insertTask = ({ key, eventId, paymentIntent = null, chargeId = null, state = 'pending', attempts = 0, errorKind = null, nextAttemptAt = null }) => {
  const now = new Date().toISOString();
  write(`INSERT INTO payment_reconciliation
    (key, kind, event_id, dispute_id, payment_intent, charge_id, order_id, state, attempts,
      last_error_kind, next_attempt_at, lease_owner, lease_until, created_at, updated_at)
    VALUES (?, 'refund', ?, NULL, ?, ?, NULL, ?, ?, ?, ?, NULL, NULL, ?, ?)`,
  key, eventId, paymentIntent, chargeId, state, attempts, errorKind, nextAttemptAt ?? now, now, now);
};

// En betald order med aktiv period och ett känt payment_intent, utan Stripe.
const paidOrder = async (adminApi, name, paymentIntent) => {
  const acc = await account(appA, name);
  const created = await acc.api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  if (created.status !== 201) throw new Error(created.text);
  const order = created.body.order;
  const paid = await adminApi.post(`/api/admin/orders/${order.id}/paid`, {});
  if (paid.status !== 200) throw new Error(paid.text);
  write('UPDATE payment_orders SET payment_intent = ? WHERE id = ?', paymentIntent, order.id);
  return { acc, order };
};

let appB2 = null;
try {
  const admin = await account(appA, 'H3.6.2 admin');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const adminA = admin.api;
  const adminB = appB.client();
  adminB.cookie = adminA.cookie;

  // ============================================================ M1: kapplöpning
  // Två processer. En extern skrivlåsning håller båda anropen tillbaka tills
  // båda har hunnit fram, så den gamla koden (som läste status före
  // transaktionen) skulle skriva två "active → revoked"-rader.
  const race = await paidOrder(adminA, 'Kapplöpningskund', 'pi_race_h362');
  const seqBefore = subOf(race.order.id)?.status_seq;
  check('M1: perioden är aktiv före kapplöpningen', subOf(race.order.id)?.status === 'active');

  const locker = new DatabaseSync(path.join(DATA, 'studyreward.db'));
  locker.exec('PRAGMA busy_timeout = 10000');
  locker.exec('BEGIN IMMEDIATE');
  const p1 = adminA.post(`/api/admin/orders/${race.order.id}/premium`,
    { action: 'revoke', reason: 'Kapplöpning A' });
  const p2 = adminB.post(`/api/admin/orders/${race.order.id}/premium`,
    { action: 'revoke', reason: 'Kapplöpning B' });
  await sleep(600);
  locker.exec('COMMIT');
  locker.close();
  const [r1, r2] = await Promise.all([p1, p2]);

  check('M1: båda anropen svarar 200', r1.status === 200 && r2.status === 200,
    JSON.stringify([r1.body, r2.body]));
  check('M1: perioden återkallades exakt en gång', subOf(race.order.id)?.status === 'revoked'
    && subOf(race.order.id)?.status_seq === seqBefore + 1,
  JSON.stringify(subOf(race.order.id)));
  const raceRows = transitionRows(race.order.id);
  check('M1: exakt en övergångsrad skrevs', raceRows.length === 1,
    JSON.stringify(raceRows.map((row) => ({ from: row.from_status, to: row.to_status, action: row.action }))));
  check('M1: raden har den verkliga övergången active → revoked',
    raceRows[0]?.from_status === 'active' && raceRows[0]?.to_status === 'revoked'
      && raceRows[0]?.action === 'premium-revoke',
    JSON.stringify(raceRows[0]));
  check('M1: raden har rätt order, period och utförare',
    raceRows[0]?.order_id === race.order.id
      && raceRows[0]?.subscription_id === subOf(race.order.id)?.id
      && raceRows[0]?.actor_user_id === admin.userId,
    JSON.stringify(raceRows[0]));

  // ============================ Manuell admin-körning: oförändrat beteende
  const manual = await paidOrder(adminA, 'Manuell kund', 'pi_manual_h362');
  insertRefund({ eventId: 'evt_h362_manual', paymentIntent: 'pi_manual_h362' });
  insertTask({ key: 'refund:evt_h362_manual', eventId: 'evt_h362_manual', paymentIntent: 'pi_manual_h362' });
  const manualRun = await adminA.post('/api/admin/reconciliation/run', { limit: 10 });
  check('M2: manuell körning svarar 200', manualRun.status === 200, manualRun.text);
  check('M2: manuell körning återkallar Premium', subOf(manual.order.id)?.status === 'revoked');
  const manualRows = transitionRows(manual.order.id);
  check('M2: manuell körning ger exakt en rad med admin som utförare',
    manualRows.length === 1 && manualRows[0]?.action === 'reconciliation-apply'
      && manualRows[0]?.actor_user_id === admin.userId
      && manualRows[0]?.from_status === null && manualRows[0]?.to_status === 'revoked',
    JSON.stringify(manualRows));

  // ================================ M2: automatisk körning loggas som system
  // plans.mjs importeras i testprocessen mot samma datakatalog. Det är samma
  // kod som den automatiska arbetaren kör, utan inloggad aktör.
  process.env.DATA_DIR = DATA;
  process.env.NODE_ENV = 'test';
  process.env.STRIPE_SECRET_KEY = env.STRIPE_SECRET_KEY;
  process.env.STRIPE_API_BASE = env.STRIPE_API_BASE;
  const plans = await import('../../server/plans.mjs');

  const auto = await paidOrder(adminA, 'Automatisk kund', 'pi_auto_h362');
  insertRefund({ eventId: 'evt_h362_auto', paymentIntent: 'pi_auto_h362', amountOre: auto.order.amountOre });
  insertTask({ key: 'refund:evt_h362_auto', eventId: 'evt_h362_auto', paymentIntent: 'pi_auto_h362' });
  const autoRun = await plans.reconcilePendingPayments({ owner: 'h362-test-arbetare', limit: 10 });
  check('M2: den automatiska körningen behandlade posten', autoRun.applied === 1,
    JSON.stringify(autoRun));
  check('M2: Premium återkallades automatiskt', subOf(auto.order.id)?.status === 'revoked');
  const autoRows = transitionRows(auto.order.id);
  check('M2: exakt en append-only rad skrevs', autoRows.length === 1, JSON.stringify(autoRows));
  const systemRow = autoRows[0];
  check('M2: utföraren är system', systemRow?.actor_user_id === 'system', JSON.stringify(systemRow));
  check('M2: order, period och tid finns',
    systemRow?.order_id === auto.order.id
      && systemRow?.subscription_id === subOf(auto.order.id)?.id
      && Boolean(systemRow?.created_at),
    JSON.stringify(systemRow));
  check('M2: gamla och nya statusen är de verkliga',
    systemRow?.from_status === 'active' && systemRow?.to_status === 'revoked'
      && systemRow?.action === 'reconciliation-apply',
    JSON.stringify(systemRow));
  check('M2: orsaken beskriver den automatiska åtgärden',
    /Automatisk mutabakat/.test(systemRow?.reason ?? '')
      && /återkallades/.test(systemRow?.reason ?? ''), JSON.stringify(systemRow));

  // ================================== M2: misslyckad åtgärd rullar tillbaka allt
  const rollback = await paidOrder(adminA, 'Rollbackkund', 'pi_rollback_h362');
  insertRefund({ eventId: 'evt_h362_rollback', paymentIntent: 'pi_rollback_h362', amountOre: rollback.order.amountOre });
  insertTask({ key: 'refund:evt_h362_rollback', eventId: 'evt_h362_rollback', paymentIntent: 'pi_rollback_h362' });
  write(`CREATE TRIGGER h362_block_system_audit BEFORE INSERT ON payment_admin_actions
    WHEN NEW.actor_user_id = 'system'
    BEGIN SELECT RAISE(ABORT, 'blockerad av testet'); END`);
  const failedRun = await plans.reconcilePendingPayments({ owner: 'h362-test-arbetare', limit: 10 });
  write('DROP TRIGGER h362_block_system_audit');
  check('M2: det misslyckade försöket schemaläggs för nytt försök',
    taskOf('refund:evt_h362_rollback')?.state === 'retry'
      && taskOf('refund:evt_h362_rollback')?.last_error_kind === 'UNEXPECTED',
    JSON.stringify(taskOf('refund:evt_h362_rollback')));
  check('M2: ingen statusändring blev kvar', subOf(rollback.order.id)?.status === 'active',
    JSON.stringify(subOf(rollback.order.id)));
  check('M2: ingen övergångsrad blev kvar', transitionRows(rollback.order.id).length === 0,
    JSON.stringify(auditRows(rollback.order.id)));
  check('M2: bara den manuella betalningsraden finns kvar',
    auditRows(rollback.order.id).length === 1
      && auditRows(rollback.order.id)[0]?.action === 'admin-mark-paid',
    JSON.stringify(auditRows(rollback.order.id).map((row) => row.action)));
  check('M2: beviset bands inte heller till ordern',
    one("SELECT order_id FROM payment_refunds WHERE event_id = 'evt_h362_rollback'")?.order_id === null);
  check('M2: ordern är orörd', orderOf(rollback.order.id)?.refund_state === 'none');
  check('M2: körningen rapporterade ett nytt försök', failedRun.retried >= 1, JSON.stringify(failedRun));

  // ============================================ M3: backoff överlever seedning
  const presets = [
    ['5min', 5 * 60_000], ['15min', 15 * 60_000], ['1h', 60 * 60_000],
    ['6h', 6 * 60 * 60_000], ['24h', 24 * 60 * 60_000],
  ];
  for (const [label, ms] of presets) {
    const key = `refund:evt_h362_backoff_${label}`;
    const planned = new Date(Date.now() + ms).toISOString();
    insertRefund({ eventId: `evt_h362_backoff_${label}`, paymentIntent: `pi_backoff_${label}` });
    insertTask({
      key, eventId: `evt_h362_backoff_${label}`, paymentIntent: `pi_backoff_${label}`,
      state: 'retry', attempts: 4, errorKind: 'http_429', nextAttemptAt: planned,
    });
    plans.seedReconciliationTasks();
    const row = taskOf(key);
    check(`M3: ${label}-backoff bevaras vid seedning`,
      row?.next_attempt_at === planned && row?.state === 'retry' && row?.attempts === 4,
      JSON.stringify(row));
  }

  // En helt ny post ska fortfarande få en första tid (nu), inte ärva någon annan.
  insertRefund({ eventId: 'evt_h362_ny', paymentIntent: 'pi_ny_h362' });
  plans.seedReconciliationTasks();
  const fresh = taskOf('refund:evt_h362_ny');
  check('M3: en ny post får en första körtid',
    fresh?.state === 'pending' && fresh?.attempts === 0
      && Math.abs(new Date(fresh?.next_attempt_at).getTime() - Date.now()) < 60_000,
    JSON.stringify(fresh));

  // Verklig omstart: servern kör seedReconciliationTasks() vid start.
  const restartKey = 'refund:evt_h362_restart';
  const restartPlanned = new Date(Date.now() + 6 * 60 * 60_000).toISOString();
  insertRefund({ eventId: 'evt_h362_restart', paymentIntent: 'pi_restart_h362' });
  insertTask({
    key: restartKey, eventId: 'evt_h362_restart', paymentIntent: 'pi_restart_h362',
    state: 'retry', attempts: 3, errorKind: 'http_5xx', nextAttemptAt: restartPlanned,
  });
  await appB.stop();
  appB2 = await boot('h362-b2');
  const restarted = taskOf(restartKey);
  check('M3: en riktig omstart bevarar den planerade tiden',
    restarted?.next_attempt_at === restartPlanned, JSON.stringify(restarted));
  check('M3: en riktig omstart bevarar state och attempts',
    restarted?.state === 'retry' && restarted?.attempts === 3, JSON.stringify(restarted));
  check('M3: omstarten tappar inte posten', Boolean(restarted));
  check('M3: omstarten körde inte posten i förtid',
    subOf(rollback.order.id)?.status === 'active');
} finally {
  await appA.stop();
  if (appB.alive()) await appB.stop();
  if (appB2?.alive()) await appB2.stop();
  try { fs.rmSync(ROOT_DIR, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
