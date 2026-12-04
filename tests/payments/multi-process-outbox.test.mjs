#!/usr/bin/env node
// Regressionstest för H3.4 (M-2): två riktiga Node-processer får aldrig
// leverera samma outbox-rad.
//
// Testet skapar en tillfällig databas, lägger in köade händelser och startar två
// helt separata processer som samtidigt (samma starttid) kör flushOutbox mot
// samma databas och samma lokala Svix-attrapp. Utan en atomisk claim skulle
// båda processerna skicka varje rad; med claim/lease ska varje händelse
// levereras exakt en gång.
//
// Det prövar också att en utgången lease kan tas över efter en krasch och att en
// levande lease inte rörs av en annan process.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { freePort, check, summary, ROOT } from '../support/server-harness.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-outbox-multi-'));
const dataDir = path.join(root, 'data');
fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });

// ------------------------------------------------------------- Svix-attrapp
// Räknar leveranser per eventId och fördröjer svaret så att de två processerna
// verkligen arbetar samtidigt under en tid.
const deliveries = new Map();
let appCalls = 0;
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
      appCalls += 1;
      send(200, { id: 'app_multi', name: 'StudyReward', uid: 'studyreward_multi' });
      return;
    }
    if (req.method === 'POST' && /^\/api\/v1\/app\/[^/]+\/msg$/.test(pathname)) {
      let eventId = null;
      try { eventId = JSON.parse(body || '{}').eventId ?? null; } catch { eventId = null; }
      const key = String(eventId ?? `utan-id-${deliveries.size}`);
      deliveries.set(key, (deliveries.get(key) ?? 0) + 1);
      setTimeout(() => send(200, { id: `msg_${deliveries.size}`, eventType: 'x', payload: {}, tags: [] }), 250);
      return;
    }
    send(404, { code: 'not_found' });
  });
});
const svixPort = await freePort();
await new Promise((resolve) => svixServer.listen(svixPort, '127.0.0.1', resolve));

// ------------------------------------------------------------- databasen
process.env.DATA_DIR = dataDir;
process.env.NODE_ENV = 'test';
const { db } = await import('../../server/db.mjs');

const RACE_ROWS = 8;
const now = Date.now();
const iso = (ms) => new Date(ms).toISOString();
const insertRow = db.prepare(`INSERT INTO webhook_outbox
  (id, user_id, event_type, dedupe_key, payload, created_at, attempts, subscription_id, seq, claimed_by, lease_until)
  VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)`);

// Åtta rader som båda processerna tävlar om. Fyra perioder × två övergångar,
// så att ordningsregeln per period också är aktiv.
let seq = 1;
for (let i = 0; i < RACE_ROWS; i++) {
  const sub = `sub_race_${i % 4}`;
  const transition = `s${i}`;
  insertRow.run(
    `ob_race_${i}`, `user_${i % 4}`, 'subscription.activated',
    `subscription.activated:${sub}:active:${transition}`,
    JSON.stringify({ user: { id: `user_${i % 4}` }, subscription: { id: sub, status: 'active' } }),
    iso(now + i), sub, seq, null, null,
  );
  seq += 1;
}

// En rad vars process har kraschat: leasen har gått ut och raden får tas över.
insertRow.run('ob_stale', 'user_stale', 'subscription.activated',
  'subscription.activated:sub_stale:active:s1',
  JSON.stringify({ user: { id: 'user_stale' }, subscription: { id: 'sub_stale', status: 'active' } }),
  iso(now), 'sub_stale', seq, 'död-process-1', iso(now - 60_000));
seq += 1;

// En rad med levande lease: en annan process äger den och den får inte röras.
insertRow.run('ob_live', 'user_live', 'subscription.activated',
  'subscription.activated:sub_live:active:s1',
  JSON.stringify({ user: { id: 'user_live' }, subscription: { id: 'sub_live', status: 'active' } }),
  iso(now), 'sub_live', seq, 'levande-process-2', iso(now + 120_000));
db.close();

// ------------------------------------------------------- två arbetsprocesser
const env = {
  ...process.env,
  NODE_ENV: 'test',
  DATA_DIR: dataDir,
  SVIX_API_KEY: 'test_key',
  SVIX_SERVER_URL: `http://127.0.0.1:${svixPort}`,
  OUTBOX_RETRY_BASE_MS: '1',
};
for (const key of ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'STRIPE_API_BASE']) delete env[key];

const runWorker = (label) => new Promise((resolve, reject) => {
  const startAt = Date.now() + 700;
  const child = spawn(process.execPath, ['tests/support/outbox-worker.mjs', String(startAt)], {
    cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'],
  });
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk) => { stdout += chunk; });
  child.stderr.on('data', (chunk) => { stderr += chunk; });
  const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`${label} hängde`)); }, 60_000);
  child.on('exit', (code) => {
    clearTimeout(timer);
    if (code !== 0) { reject(new Error(`${label} avslutades med ${code}\n${stderr || stdout}`)); return; }
    try {
      const line = stdout.trim().split('\n').filter(Boolean).pop();
      resolve(JSON.parse(line));
    } catch (error) {
      reject(new Error(`${label} gav inget JSON-svar: ${stdout}\n${stderr}`));
    }
  });
});

let first;
let second;
let assertionDb;
try {
  [first, second] = await Promise.all([runWorker('process A'), runWorker('process B')]);

  check('två separata processer körde', first.pid !== second.pid, `${first.pid} / ${second.pid}`);
  check('båda processerna rapporterar en egen processidentitet',
    Boolean(first.processId) && Boolean(second.processId) && first.processId !== second.processId,
    `${first.processId} / ${second.processId}`);
  check('båda processerna försökte leverera', first.runs.length > 0 && second.runs.length > 0,
    JSON.stringify({ a: first.runs.length, b: second.runs.length }));
  check('Svix-attrappen anropades av båda processerna (app-skapande)', appCalls >= 2, String(appCalls));

  const deliveredTotal = [...deliveries.values()].reduce((sum, n) => sum + n, 0);
  const duplicated = [...deliveries.entries()].filter(([, n]) => n > 1);
  check('ingen händelse levererades två gånger', duplicated.length === 0,
    JSON.stringify(duplicated));
  check('varje tävlingsrad levererades exakt en gång',
    // Svix normaliserar eventId:t: punkter och specialtecken blir bindestreck.
    Array.from({ length: RACE_ROWS }, (_, i) => `subscription-activated-sub_race_${i % 4}-active-s${i}`)
      .every((key) => deliveries.get(key) === 1),
    JSON.stringify([...deliveries.entries()]));
  check('den utgångna leasen togs över och levererades',
    deliveries.get('subscription-activated-sub_stale-active-s1') === 1,
    String(deliveries.get('subscription-activated-sub_stale-active-s1')));
  check('den levande leasen rördes inte',
    deliveries.get('subscription-activated-sub_live-active-s1') === undefined,
    String(deliveries.get('subscription-activated-sub_live-active-s1')));
  check('totalt antal leveranser är antalet köbara rader', deliveredTotal === RACE_ROWS + 1,
    `${deliveredTotal} av ${RACE_ROWS + 1}`);

  assertionDb = new DatabaseSync(path.join(dataDir, 'studyreward.db'));
  assertionDb.exec('PRAGMA busy_timeout = 5000');
  const rows = assertionDb.prepare('SELECT id, sent_at, claimed_by, lease_until, attempts FROM webhook_outbox ORDER BY seq').all();
  check('alla tävlingsrader är markerade som skickade',
    rows.filter((row) => row.id.startsWith('ob_race_')).every((row) => Boolean(row.sent_at)),
    JSON.stringify(rows));
  check('ingen skickad rad har kvar en claim',
    rows.filter((row) => row.sent_at).every((row) => row.claimed_by === null && row.lease_until === null),
    JSON.stringify(rows.filter((row) => row.sent_at && row.claimed_by)));
  check('den levande leasen är orörd i databasen',
    rows.find((row) => row.id === 'ob_live')?.claimed_by === 'levande-process-2'
      && rows.find((row) => row.id === 'ob_live')?.sent_at === null,
    JSON.stringify(rows.find((row) => row.id === 'ob_live')));
  check('den utgångna leasen är rensad efter leverans',
    rows.find((row) => row.id === 'ob_stale')?.claimed_by === null
      && Boolean(rows.find((row) => row.id === 'ob_stale')?.sent_at),
    JSON.stringify(rows.find((row) => row.id === 'ob_stale')));
  check('ingen rad har dubblerade försök',
    rows.filter((row) => row.id.startsWith('ob_race_')).every((row) => row.attempts === 1),
    JSON.stringify(rows.map((row) => [row.id, row.attempts])));
} finally {
  try { assertionDb?.close(); } catch { /* redan stängd */ }
  await new Promise((resolve) => svixServer.close(resolve));
  fs.rmSync(root, { recursive: true, force: true });
}

process.exit(summary() === 0 ? 0 : 1);
