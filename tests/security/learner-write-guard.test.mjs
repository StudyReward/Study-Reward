#!/usr/bin/env node
// Regressionstest för H1: en request som väntar på AI-svaret får aldrig skriva
// learner-data med en barnidentitet som raderats under väntan.
//   * sendChat nekas med 401 och sparar varken fråga eller svar,
//   * generateStudyPlan nekas med 401 och sparar ingen plan,
//   * giltiga requests fungerar fortfarande när barnet finns kvar,
//   * förälderns och syskonets data är oförändrade,
//   * databasspärren stoppar child-rader även direkt via SQL.
// AI-anropet går mot en lokal attrapp som håller svaret tills testet släpper
// det, så raderingen hinner ske exakt mellan await och skrivning.
import http from 'node:http';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';

const jobs = [];
const waiters = [];
const stub = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (chunk) => chunks.push(chunk));
  req.on('end', () => {
    const job = { res, body: Buffer.concat(chunks).toString('utf8') };
    const wake = waiters.shift();
    if (wake) wake(job); else jobs.push(job);
  });
});
const stubPort = await freePort();
await new Promise((resolve) => stub.listen(stubPort, '127.0.0.1', resolve));

const nextJob = () => (jobs.length
  ? Promise.resolve(jobs.shift())
  : new Promise((resolve) => waiters.push(resolve)));

const PLAN = JSON.stringify({ summary: 'STUBBPLAN', goal: '', focus: [], week: [], nextStep: 'KLART' });
const release = (job, content = PLAN) => {
  job.res.writeHead(200, { 'Content-Type': 'application/json' });
  job.res.end(JSON.stringify({ choices: [{ message: { content } }] }));
};

const app = await startServer({
  label: 'skrivvakt',
  env: { AI_PROVIDER: 'pollinations', AI_BASE_URL: `http://127.0.0.1:${stubPort}` },
});

const db = () => app.openDb();
const row = (sql, ...params) => {
  const handle = db();
  try { return handle.prepare(sql).get(...params); } finally { handle.close(); }
};
const exec = (sql, ...params) => {
  const handle = db();
  try { return handle.prepare(sql).run(...params); } finally { handle.close(); }
};
const iso = (offsetMs = 0) => new Date(Date.now() + offsetMs).toISOString();

const LEARNER_TABLES = ['chat_messages', 'study_sessions', 'study_plans', 'quiz_attempts',
  'exam_attempts', 'progress', 'theory_progress', 'question_attempts', 'question_rewards'];
const learnerCounts = (kind, id) => Object.fromEntries(LEARNER_TABLES.map((table) => [
  table, row(`SELECT COUNT(*) AS n FROM ${table} WHERE learner_kind = ? AND learner_id = ?`, kind, id).n,
]));
const parentSnapshot = (parentId) => ({
  account: row('SELECT COUNT(*) AS n FROM users WHERE id = ?', parentId).n,
  points: row('SELECT COALESCE(SUM(delta), 0) AS t FROM points_ledger WHERE user_id = ?', parentId).t,
  ...learnerCounts('user', parentId),
});

/** Kör en SQL-sats som ska avvisas av databasspärren och returnerar felet. */
const rejected = (sql, ...params) => {
  const handle = db();
  try {
    handle.prepare(sql).run(...params);
    return null;
  } catch (error) {
    return error;
  } finally {
    handle.close();
  }
};

/** Förälder med ett barn i barnläge och premium (för studieplanen). */
const setupParent = async (label) => {
  const childSession = app.client();
  const registered = await app.register({ client: childSession, name: label });
  const parentId = registered.result.body?.user?.id;
  const parentSession = app.client();
  await parentSession.post('/api/auth/login', { email: registered.payload.email, password: PASSWORD });
  await parentSession.put('/api/profile', { track: 'grund', scope: '6' });
  exec(`INSERT INTO subscriptions (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at, created_at)
    VALUES (?, ?, 'premium', 1, 4900, 'test', NULL, 'active', ?, ?, ?)`,
  `sub-${label}`, parentId, iso(-60_000), iso(30 * 86_400_000), iso());
  return { childSession, parentSession, parentId };
};

const enterChild = async (client, parentSession, name, grade = 6) => {
  const child = (await parentSession.post('/api/parent/children', { name, grade })).body?.child;
  const entered = await client.post('/api/parent/active-child', { childId: child.id });
  return { child, entered };
};

try {
  // ---------------------------------------------------------------- uppsättning
  const { childSession, parentSession, parentId } = await setupParent('H1');
  const childA = (await parentSession.post('/api/parent/children', { name: 'Alva', grade: 6 })).body?.child;
  const childB = (await parentSession.post('/api/parent/children', { name: 'Bo', grade: 6 })).body?.child;
  check('två barnprofiler skapas', Boolean(childA?.id && childB?.id));

  exec('INSERT INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'p-points', parentId, 5000, 'Förälderns poäng', null, 'parent-seed', iso(-86_400_000));
  exec(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
    VALUES ('p-chat', ?, 'user', ?, 'user', 'FÖRÄLDERNS FRÅGA', NULL, ?)`, parentId, parentId, iso(-70_000));
  exec(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
    VALUES ('b-chat', ?, 'child', ?, 'user', 'BOS FRÅGA', NULL, ?)`, parentId, childB.id, iso(-60_000));
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'b-points', childB.id, 50, 'Bos poäng', null, 'b-seed', iso(-86_400_000));

  const parentBefore = parentSnapshot(parentId);
  const siblingBefore = learnerCounts('child', childB.id);

  check('föräldern kan växla till barn A',
    (await childSession.post('/api/parent/active-child', { childId: childA.id })).status === 200);

  // ------------------------------------------------- H1: chatt under radering
  const pendingChat = childSession.post('/api/chat', { message: 'HEMLIG FRÅGA' });
  const chatJob = await nextJob();
  check('AI-anropet för chatten har startat', Boolean(chatJob?.body?.includes('HEMLIG FRÅGA')), chatJob?.body);
  const deletedA = await parentSession.del(`/api/parent/children/${childA.id}`);
  check('barn A raderas medan chatten väntar på AI-svaret', deletedA.status === 200, deletedA.text);
  release(chatJob, 'STUBBSVAR');
  const chatResult = await pendingChat;
  check('chat-svaret nekas efter raderingen', chatResult.status === 401, chatResult.text);
  check('chat-felet är INVALID_SESSION', chatResult.body?.error?.code === 'INVALID_SESSION', chatResult.text);
  const afterChat = learnerCounts('child', childA.id);
  check('inga learner-rader finns kvar för barn A', Object.values(afterChat).every((n) => n === 0), JSON.stringify(afterChat));
  check('det fördröjda AI-svaret sparades aldrig',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE content = 'STUBBSVAR'").n === 0);
  check('den fördröjda frågan sparades aldrig',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE content = 'HEMLIG FRÅGA'").n === 0);

  // -------------------------------------------- H1: studieplan under radering
  const planClient = app.client();
  await planClient.post('/api/auth/login', { email: (await row('SELECT email FROM users WHERE id = ?', parentId)).email, password: PASSWORD });
  const { child: childC } = await enterChild(planClient, parentSession, 'Cissi');
  const pendingPlan = planClient.post('/api/study-plan', { goal: 'H1-MÅL' });
  const planJob = await nextJob();
  check('AI-anropet för studieplanen har startat', Boolean(planJob?.body?.includes('H1-MÅL')), planJob?.body);
  const deletedC = await parentSession.del(`/api/parent/children/${childC.id}`);
  check('barn C raderas medan studieplanen väntar', deletedC.status === 200, deletedC.text);
  release(planJob);
  const planResult = await pendingPlan;
  check('studieplanen nekas efter raderingen', planResult.status === 401, planResult.text);
  check('studieplan-felet är INVALID_SESSION', planResult.body?.error?.code === 'INVALID_SESSION', planResult.text);
  check('ingen studieplan sparades för barn C',
    row("SELECT COUNT(*) AS n FROM study_plans WHERE learner_kind = 'child' AND learner_id = ?", childC.id).n === 0);
  check('ingen plan med måltexten sparades',
    row("SELECT COUNT(*) AS n FROM study_plans WHERE goal = 'H1-MÅL'").n === 0);

  // -------------------------------------------------- giltiga requests fungerar
  const validClient = app.client();
  await validClient.post('/api/auth/login', { email: (await row('SELECT email FROM users WHERE id = ?', parentId)).email, password: PASSWORD });
  const { child: childD } = await enterChild(validClient, parentSession, 'Doris');

  const validChatPromise = validClient.post('/api/chat', { message: 'VANLIG FRÅGA' });
  const validChatJob = await nextJob();
  release(validChatJob, 'GILTIGT SVAR');
  const validChat = await validChatPromise;
  check('chatten fungerar när barnet finns kvar', validChat.status === 200, validChat.text);
  check('chatten sparar frågan på barnet',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ? AND role = 'user'", childD.id).n === 1);
  check('chatten sparar svaret på barnet',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ? AND role = 'assistant'", childD.id).n === 1);

  const validPlanPromise = validClient.post('/api/study-plan', { goal: 'VANLIGT MÅL' });
  const validPlanJob = await nextJob();
  release(validPlanJob);
  const validPlan = await validPlanPromise;
  check('studieplanen fungerar när barnet finns kvar', validPlan.status === 201, validPlan.text);
  check('studieplanen sparas på barnet',
    row("SELECT COUNT(*) AS n FROM study_plans WHERE learner_kind = 'child' AND learner_id = ? AND goal = 'VANLIGT MÅL'", childD.id).n === 1);

  // ------------------------------------------------- förälder/syskon oförändrade
  check('förälderns data är oförändrad',
    JSON.stringify(parentSnapshot(parentId)) === JSON.stringify(parentBefore),
    JSON.stringify({ before: parentBefore, after: parentSnapshot(parentId) }));
  check('syskonets data är oförändrad',
    JSON.stringify(learnerCounts('child', childB.id)) === JSON.stringify(siblingBefore),
    JSON.stringify({ before: siblingBefore, after: learnerCounts('child', childB.id) }));

  // ------------------------------------------------------ databasspärren (H1)
  const childE = (await parentSession.post('/api/parent/children', { name: 'Elin', grade: 5 })).body?.child;
  check('barn E raderas', (await parentSession.del(`/api/parent/children/${childE.id}`)).status === 200);
  const chatInsert = rejected(
    `INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
     VALUES ('stale-chat', ?, 'child', ?, 'assistant', 'EFTER RADERING', NULL, ?)`,
    parentId, childE.id, iso(),
  );
  check('databasspärren stoppar en chattrad för ett raderat barn',
    Boolean(chatInsert) && String(chatInsert.message).includes('LEARNER_REMOVED'), String(chatInsert?.message));
  const progressInsert = rejected(
    `INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
     VALUES (?, 'child', ?, 'grund:g5:matematik:tal', 'matematik', ?)`, parentId, childE.id, iso(),
  );
  check('databasspärren stoppar ett områdesval för ett raderat barn',
    Boolean(progressInsert) && String(progressInsert.message).includes('LEARNER_REMOVED'), String(progressInsert?.message));
  const updateStale = rejected("UPDATE chat_messages SET learner_id = ? WHERE id = 'b-chat'", childE.id);
  check('databasspärren stoppar en uppdatering till ett raderat barn',
    Boolean(updateStale) && String(updateStale.message).includes('LEARNER_REMOVED'), String(updateStale?.message));
  check('syskonets chattrad är oförändrad efter det stoppade försöket',
    row("SELECT learner_id FROM chat_messages WHERE id = 'b-chat'")?.learner_id === childB.id);
  const userInsert = rejected(
    `INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
     VALUES (?, 'user', ?, 'grund:g6:svenska:lasning', 'svenska', ?)`, parentId, parentId, iso(),
  );
  check('spärren påverkar inte kontots egna rader', userInsert === null, String(userInsert?.message));
} finally {
  await app.stop();
  await new Promise((resolve) => stub.close(resolve));
}

process.exit(summary() ? 1 : 0);
