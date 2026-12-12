#!/usr/bin/env node
// H3.7.04: retention för webhook- och Stripe-historik.
//
// Bevisar att torrkörningen inte ändrar något, att --apply kräver --yes, att
// väntande/dead-letter/kastade webhooks och deras audit aldrig raderas, att
// dedupe- och idempotensskydden är avstängda som standard, att öppna
// incidenter behålls och att en andra körning är idempotent.
//
// Testet använder en isolerad databas i TMPDIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

import { check, summary } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-retention-'));
const DATA_DIR = path.join(WORK, 'data');
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = DATA_DIR;

const SCRIPT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../scripts/prune-history.mjs');
const dbFile = path.join(DATA_DIR, 'studyreward.db');

const daysAgo = (days) => new Date(Date.now() - days * 86_400_000).toISOString();

const run = (...args) => {
  const result = spawnSync(process.execPath, [SCRIPT, '--db', dbFile, ...args], {
    encoding: 'utf8',
    timeout: 60_000,
    env: { PATH: process.env.PATH, HOME: process.env.HOME, LANG: process.env.LANG },
  });
  return { code: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
};

const { db } = await import('../../server/db.mjs');

try {
  db.prepare("INSERT INTO users (id, email, password_hash, role, created_at) VALUES ('u1', 'ret@example.test', 'x', 'parent', ?)")
    .run(daysAgo(500));

  const insertOutbox = (id, { created, sent = null, dead = null, discarded = null, subscription = null, seq = 1 }) => {
    db.prepare(`INSERT INTO webhook_outbox
      (id, user_id, event_type, dedupe_key, payload, created_at, sent_at, attempts,
        next_attempt_at, last_error, subscription_id, seq, dead_letter_at, discarded_at)
      VALUES (?, 'u1', 'subscription.paused', ?, '{}', ?, ?, 1, NULL, NULL, ?, ?, ?, ?)`)
      .run(id, `k:${id}`, created, sent, subscription, seq, dead, discarded);
  };
  insertOutbox('ob_old_sent', { created: daysAgo(500), sent: daysAgo(499) });
  insertOutbox('ob_new_sent', { created: daysAgo(10), sent: daysAgo(9) });
  insertOutbox('ob_pending', { created: daysAgo(400) });
  insertOutbox('ob_dead', { created: daysAgo(400), dead: daysAgo(399) });
  insertOutbox('ob_discarded', { created: daysAgo(400), dead: daysAgo(399), discarded: daysAgo(398) });

  const insertRetry = (id, outboxId, created, result = 'retried') => {
    db.prepare(`INSERT INTO webhook_outbox_retries
      (id, outbox_id, admin_user_id, event_type, previous_dead_letter_at, previous_attempts, result, reason, created_at)
      VALUES (?, ?, 'u1', 'subscription.paused', NULL, 1, ?, 'test', ?)`)
      .run(id, outboxId, result, created);
  };
  insertRetry('rt_old_sent', 'ob_old_sent', daysAgo(800));
  insertRetry('rt_old_sent_recent', 'ob_old_sent', daysAgo(300));
  insertRetry('rt_discarded', 'ob_discarded', daysAgo(400), 'discarded');
  insertRetry('rt_orphan', 'ob_borta', daysAgo(800));
  insertRetry('rt_recent_orphan', 'ob_borta_2', daysAgo(5));
  // En kastad rad vars outbox-rad redan är borta: beviset får aldrig försvinna.
  insertRetry('rt_orphan_discarded', 'ob_borta_3', daysAgo(900), 'discarded');

  db.prepare("INSERT INTO stripe_events (event_id, event_type, handled_at) VALUES ('evt_old', 'invoice.paid', ?)").run(daysAgo(500));
  db.prepare("INSERT INTO stripe_events (event_id, event_type, handled_at) VALUES ('evt_new', 'invoice.paid', ?)").run(daysAgo(50));

  const insertIncident = (id, status, resolvedAt) => {
    db.prepare(`INSERT INTO stripe_incidents
      (event_id, event_type, reason, received_at, resolved_at, status)
      VALUES (?, 'charge.refunded', 'TEST', ?, ?, ?)`)
      .run(id, daysAgo(800), resolvedAt, status);
  };
  insertIncident('inc_open_old', 'open', null);
  insertIncident('inc_resolved_old', 'resolved', daysAgo(800));
  insertIncident('inc_resolved_new', 'resolved', daysAgo(10));

  const ids = (table) => new Set(db.prepare(`SELECT ${table === 'stripe_events' || table === 'stripe_incidents' ? 'event_id' : 'id'} AS id FROM ${table}`).all().map((row) => row.id));
  const snapshot = () => ({
    outbox: [...ids('webhook_outbox')].sort().join(','),
    retries: [...ids('webhook_outbox_retries')].sort().join(','),
    events: [...ids('stripe_events')].sort().join(','),
    incidents: [...ids('stripe_incidents')].sort().join(','),
  });

  // --------------------------------------------------------------- torrkörning
  const before = snapshot();
  const dry = run();
  check('torrkörningen lyckas', dry.code === 0, dry.out);
  check('torrkörningen ändrar ingenting', JSON.stringify(snapshot()) === JSON.stringify(before), dry.out);
  check('dedupe-tabellen är avstängd som standard', /webhook_outbox \(levererade\): avstängd/.test(dry.out), dry.out);
  check('idempotens-tabellen är avstängd som standard', /stripe_events: avstängd/.test(dry.out), dry.out);
  check('torrkörningen listar valfria kandidater', /stripe_incidents \(avslutade\): 1/.test(dry.out), dry.out);

  // ------------------------------------------- hårda golv (H3.7.06)
  const lowOutbox = run('--outbox-days', '364');
  check('ett för kort outbox-fönster avvisas', lowOutbox.code === 1 && /minst 365/.test(lowOutbox.out), lowOutbox.out);
  const lowEvents = run('--stripe-events-days', '399');
  check('ett för kort stripe-fönster avvisas', lowEvents.code === 1 && /minst 400/.test(lowEvents.out), lowEvents.out);
  check('avvisade fönster ändrar ingenting', JSON.stringify(snapshot()) === JSON.stringify(before));
  const zeroStillOff = run('--outbox-days', '0', '--stripe-events-days', '0');
  check('0 betyder fortfarande avstängt', zeroStillOff.code === 0
    && /webhook_outbox \(levererade\): avstängd/.test(zeroStillOff.out)
    && /stripe_events: avstängd/.test(zeroStillOff.out), zeroStillOff.out);

  // -------------------------------------------------------- apply utan --yes
  const refused = run('--apply');
  check('--apply utan --yes avbryts', refused.code === 2, String(refused.code));
  check('ingenting raderades vid avbrottet', JSON.stringify(snapshot()) === JSON.stringify(before), refused.out);

  // ------------------------------------------- apply med standardvärdena
  const applied = run('--apply', '--yes');
  check('en granskad körning lyckas', applied.code === 0, applied.out);
  const afterDefault = snapshot();
  check('levererad webhook raderades inte när tabellen är avstängd',
    afterDefault.outbox.includes('ob_old_sent'), afterDefault.outbox);
  check('stripe-händelse raderades inte när tabellen är avstängd',
    afterDefault.events.includes('evt_old'), afterDefault.events);
  const defaultRetryIds = new Set(afterDefault.retries.split(',').filter(Boolean));
  check('gammal föräldralös audit togs bort', !defaultRetryIds.has('rt_orphan'), afterDefault.retries);
  check('kastad audit utan outbox-rad behölls', defaultRetryIds.has('rt_orphan_discarded'), afterDefault.retries);
  check('kastad audit med outbox-rad behölls', defaultRetryIds.has('rt_discarded'), afterDefault.retries);
  check('audit för en kvarvarande outbox-rad behölls', defaultRetryIds.has('rt_old_sent'), afterDefault.retries);
  check('öppen incident behölls', afterDefault.incidents.includes('inc_open_old'), afterDefault.incidents);
  check('gammal avslutad incident raderades', !afterDefault.incidents.includes('inc_resolved_old'), afterDefault.incidents);

  // ----------------------------------- uttryckligt val av de två skyddade tabellerna
  const explicit = run('--apply', '--yes', '--outbox-days', '365', '--stripe-events-days', '400');
  check('körning med uttryckliga fönster lyckas', explicit.code === 0, explicit.out);

  const after = snapshot();
  check('den gamla levererade raden raderades', !after.outbox.includes('ob_old_sent'), after.outbox);
  check('den nya levererade raden behölls', after.outbox.includes('ob_new_sent'), after.outbox);
  check('väntande rad behölls', after.outbox.includes('ob_pending'), after.outbox);
  check('dead-letter-rad behölls', after.outbox.includes('ob_dead'), after.outbox);
  check('kastad rad behölls', after.outbox.includes('ob_discarded'), after.outbox);
  const retryIds = new Set(after.retries.split(',').filter(Boolean));
  check('audit för kastad rad behölls', retryIds.has('rt_discarded'), after.retries);
  check('kastad audit utan outbox-rad behölls även här', retryIds.has('rt_orphan_discarded'), after.retries);
  check('gammal audit för den raderade raden togs bort', !retryIds.has('rt_old_sent'), after.retries);
  check('audit yngre än audit-karensen behölls även när raden raderades',
    retryIds.has('rt_old_sent_recent'), after.retries);
  check('ny föräldralös audit behölls', retryIds.has('rt_recent_orphan'), after.retries);
  check('gammal stripe-händelse raderades', !after.events.includes('evt_old'), after.events);
  check('ny stripe-händelse behölls', after.events.includes('evt_new'), after.events);
  check('ny avslutad incident behölls', after.incidents.includes('inc_resolved_new'), after.incidents);

  // --------------------------------------------------------------- idempotent
  const second = run('--apply', '--yes', '--outbox-days', '365', '--stripe-events-days', '400');
  check('en andra körning lyckas', second.code === 0, second.out);
  check('en andra körning ändrar ingenting', JSON.stringify(snapshot()) === JSON.stringify(after), second.out);
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary() === 0 ? 0 : 1);
