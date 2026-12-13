#!/usr/bin/env node
// H3.6.18 – studieplanens AI-kvot.
//
// /api/study-plan genererar en plan med AI när AI är konfigurerat. Före
// H3.6.18 räknades den generationen inte i någon kvot. Nu använder den samma
// atomiska reservation som chatten och frågeseten: ett lyckat AI-svar kostar en
// plats, ett misslyckat kostar ingen, och samma request kan aldrig räknas två
// gånger (planraden och reservationen skrivs i samma transaktion).
//
// Testet använder en lokal AI-attrapp (AI_BASE_URL) och en tillfällig
// datakatalog. Inga anrop går till Groq, OpenAI, Pollinations eller någon annan
// extern tjänst.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import http from 'node:http';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
let mode = 'ok'; // ok | fail | bad
let aiCalls = 0;

const fakeAi = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    aiCalls += 1;
    if (mode === 'fail') {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: { message: 'avsiktligt fel' } }));
      return;
    }
    const content = mode === 'bad'
      ? 'Det här är inte JSON alls.'
      : JSON.stringify({
        summary: 'Lokal testplan',
        goal: 'TESTMÅL',
        focus: [{ subject: 'Matematik', area: 'Algebra', why: 'Test' }],
        week: [{ day: 'Måndag', minutes: 30, focus: 'Algebra', area: 'Algebra', tasks: ['Uppgift 1'] }],
        nextStep: 'Fortsätt',
      });
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ choices: [{ message: { content } }] }));
    }, 60);
  });
});
const aiPort = await freePort();
await new Promise((resolve) => fakeAi.listen(aiPort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'plan-quota',
  env: {
    AI_PROVIDER: 'openai',
    OPENAI_API_KEY: 'test_key_endast_lokal_attrapp',
    AI_BASE_URL: `http://127.0.0.1:${aiPort}/v1`,
    RATE_LIMIT_DISABLED: '1',
  },
});

process.env.DATA_DIR = app.dataDir;
process.env.NODE_ENV = 'test';
const { db } = await import('../../server/db.mjs');
const { activate, aiAllowance } = await import('../../server/plans.mjs');

const register = async (label) => {
  const api = app.client();
  const email = `${label}-${crypto.randomBytes(4).toString('hex')}@example.test`;
  const result = await api.post('/api/auth/register', { email, password: PASSWORD, name: label });
  check(`konto ${label} skapades`, result.status === 201, result.text.slice(0, 300));
  // H3.7.29: registreringssvaret är generiskt. Testet hämtar id:t från den
  // isolerade testdatabasen i stället.
  const userId = db.prepare('SELECT id FROM users WHERE email = ?').get(email)?.id ?? null;
  return { api, email, userId };
};
const allowanceOf = async (api) => (await api.get('/api/auth/me')).body?.aiAllowance;
const reservationCount = (userId) => db.prepare(
  'SELECT COUNT(*) AS n FROM ai_quota_reservations WHERE owner_user_id = ?',
).get(userId).n;
const plan = (api) => api.post('/api/study-plan', { goal: 'TESTMÅL', minutesPerDay: 30, daysPerWeek: 5 });
const aiPlanRows = (userId) => db.prepare(
  "SELECT COUNT(*) AS n FROM study_plans WHERE learner_kind = 'user' AND learner_id = ? AND source = 'ai'",
).get(userId).n;

try {
  // ============================================ 1. Free: ingen studieplan alls
  const free = await register('free');
  const beforeFree = aiCalls;
  const freePlan = await plan(free.api);
  check('en gratisanvändare får 402 PREMIUM_REQUIRED', freePlan.status === 402
    && freePlan.body?.error?.code === 'PREMIUM_REQUIRED', freePlan.text.slice(0, 300));
  check('den nekade studieplanen anropar ingen AI', aiCalls - beforeFree === 0,
    `${aiCalls - beforeFree} anrop`);
  const freeAllowance = await allowanceOf(free.api);
  check('gratisgränsen är fortfarande tio svar', freeAllowance?.limit === 10 && freeAllowance?.used === 0,
    JSON.stringify(freeAllowance));

  // ==================================================== 2. Premium: en plan
  const premium = await register('premium');
  activate(premium.userId, '1m', { source: 'dev', reference: `planquota:${premium.userId}` });
  const premiumAllowance = await allowanceOf(premium.api);
  check('premiumgränsen är fortfarande 300 svar', premiumAllowance?.limit === 300
    && premiumAllowance?.premium === true, JSON.stringify(premiumAllowance));

  mode = 'ok';
  const beforeFirst = aiCalls;
  const first = await plan(premium.api);
  check('en premiumanvändare får en AI-genererad studieplan', first.status === 201
    && first.body?.plan?.source === 'ai', first.text.slice(0, 300));
  check('studieplanen anropar AI exakt en gång', aiCalls - beforeFirst === 1,
    `${aiCalls - beforeFirst} anrop`);
  const afterFirst = await allowanceOf(premium.api);
  check('en lyckad studieplan räknas som exakt ett använt AI-svar',
    afterFirst?.used === 1 && afterFirst?.remaining === 299, JSON.stringify(afterFirst));
  check('ingen reservation ligger kvar efter planen', reservationCount(premium.userId) === 0,
    String(reservationCount(premium.userId)));

  // ================================ 3. Ingen dubbelräkning av samma request
  const second = await plan(premium.api);
  const afterSecond = await allowanceOf(premium.api);
  check('en andra plan räknas som två totalt (inte fyra)', second.status === 201
    && afterSecond?.used === 2, JSON.stringify(afterSecond));
  check('två AI-planer finns i databasen', aiPlanRows(premium.userId) === 2,
    String(aiPlanRows(premium.userId)));

  // ============================ 4. Misslyckad AI-generering kostar ingen kvot
  mode = 'bad';
  const bad = await plan(premium.api);
  check('en plan som inte kan tolkas faller tillbaka på regelverket',
    bad.status === 201 && bad.body?.plan?.source === 'regel', bad.text.slice(0, 300));
  check('den regelbaserade planen drar ingen kvot', (await allowanceOf(premium.api))?.used === 2,
    JSON.stringify(await allowanceOf(premium.api)));
  check('den regelbaserade planen lämnar ingen reservation',
    reservationCount(premium.userId) === 0, String(reservationCount(premium.userId)));

  mode = 'fail';
  const failed = await plan(premium.api);
  check('ett AI-fel ger en regelbaserad plan i stället för ett serverfel',
    failed.status === 201 && failed.body?.plan?.source === 'regel', failed.text.slice(0, 300));
  check('ett misslyckat AI-anrop i studieplanen drar ingen kvot',
    (await allowanceOf(premium.api))?.used === 2, JSON.stringify(await allowanceOf(premium.api)));
  check('ett misslyckat AI-anrop lämnar ingen reservation',
    reservationCount(premium.userId) === 0, String(reservationCount(premium.userId)));

  // ================== 5. Samtidiga planer kan inte ta fler platser än gränsen
  const boundary = await register('boundary');
  activate(boundary.userId, '1m', { source: 'dev', reference: `planboundary:${boundary.userId}` });
  const insertMessage = db.prepare(`INSERT INTO chat_messages
    (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
    VALUES (?, ?, 'user', ?, 'assistant', 'tidigare svar', NULL, ?)`);
  // Svaren läggs strax före dygnsgränsen men mer än en minut bakåt, så att
  // dygnskvoten är nästan slut utan att minutgränsen (20/min) slår till.
  const midnightMs = new Date(aiAllowance(boundary.userId).resetAt).getTime() - 86_400_000;
  const stampMs = Date.now() - 120_000;
  const canReachBoundary = stampMs > midnightMs;
  if (!canReachBoundary) {
    skip('gränsen för samtidiga planer', 'testet körs för nära svensk midnatt');
  } else {
    const stamp = new Date(stampMs).toISOString();
    for (let index = 0; index < 299; index += 1) {
      insertMessage.run(crypto.randomUUID(), boundary.userId, boundary.userId, stamp);
    }
    const nearLimit = await allowanceOf(boundary.api);
    check('kontot står på 299 använda svar före tävlingen',
      nearLimit?.used === 299 && nearLimit?.remaining === 1, JSON.stringify(nearLimit));

    mode = 'ok';
    const beforeRace = aiCalls;
    const race = await Promise.all([plan(boundary.api), plan(boundary.api), plan(boundary.api)]);
    const statuses = race.map((result) => result.status).sort((a, b) => a - b);
    check('exakt en av tre samtidiga planer får den sista platsen',
      statuses.filter((status) => status === 201).length === 1
        && statuses.filter((status) => status === 429).length === 2, JSON.stringify(statuses));
    check('de nekade planerna har felkoden AI_LIMIT',
      race.filter((result) => result.status === 429).every((result) => result.body?.error?.code === 'AI_LIMIT'),
      JSON.stringify(race.filter((result) => result.status === 429).map((result) => result.body?.error)));
    check('AI-attrappen anropades bara för den godkända planen', aiCalls - beforeRace === 1,
      `${aiCalls - beforeRace} anrop`);
    const boundaryAfter = await allowanceOf(boundary.api);
    check('kvoten står på exakt 300 använda svar', boundaryAfter?.used === 300
      && boundaryAfter?.remaining === 0, JSON.stringify(boundaryAfter));
    check('tävlingen lämnar ingen reservation', reservationCount(boundary.userId) === 0,
      String(reservationCount(boundary.userId)));

    const blocked = await plan(boundary.api);
    check('en plan vid gränsen nekas med 429 AI_LIMIT',
      blocked.status === 429 && blocked.body?.error?.code === 'AI_LIMIT', blocked.text.slice(0, 300));
    check('den nekade planen lämnar ingen reservation', reservationCount(boundary.userId) === 0,
      String(reservationCount(boundary.userId)));
  }

  // ================= 6. Barnets plan räknas på barnet, inte på föräldern
  const parent = await register('parent');
  activate(parent.userId, '1m', { source: 'dev', reference: `planchild:${parent.userId}` });
  const child = await parent.api.post('/api/parent/children', { name: 'Elev Ett', grade: 5 });
  check('föräldern kan skapa en barnprofil', child.status === 201, child.text.slice(0, 300));
  const childId = child.body?.child?.id;
  const switched = await parent.api.post('/api/parent/active-child', { childId });
  check('föräldern kan gå in i barnläget', switched.status === 200, switched.text.slice(0, 300));
  const parentBeforeChildPlan = aiAllowance(parent.userId);
  const childPlan = await plan(parent.api);
  check('barnet kan skapa en AI-genererad studieplan', childPlan.status === 201
    && childPlan.body?.plan?.source === 'ai', childPlan.text.slice(0, 300));
  const childRow = db.prepare(`SELECT COUNT(*) AS n FROM study_plans
    WHERE learner_kind = 'child' AND learner_id = ? AND source = 'ai'`).get(childId).n;
  check('den AI-genererade planen sparas på barnet', childRow === 1, String(childRow));
  const parentAfterChildPlan = aiAllowance(parent.userId);
  const childAfterPlan = aiAllowance(parent.userId, { kind: 'child', id: childId });
  check('barnets plan räknas på barnet', childAfterPlan.used === 1
    && childAfterPlan.remaining === 299, JSON.stringify(childAfterPlan));
  check('barnets plan räknas inte på förälderns kvot',
    parentAfterChildPlan.used === parentBeforeChildPlan.used,
    `${JSON.stringify(parentBeforeChildPlan)} vs ${JSON.stringify(parentAfterChildPlan)}`);
  const childReservations = db.prepare(`SELECT COUNT(*) AS n FROM ai_quota_reservations
    WHERE learner_kind = 'child' AND learner_id = ?`).get(childId).n;
  check('barnets plan lämnar ingen reservation', childReservations === 0, String(childReservations));
} finally {
  db.close();
  await app.stop();
  await new Promise((resolve) => fakeAi.close(resolve));
  try { fs.rmSync(path.dirname(app.dataDir), { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
