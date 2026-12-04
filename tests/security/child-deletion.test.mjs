#!/usr/bin/env node
// Regressionstest för barnprofilens livscykel:
//   H1  en barnsession blir aldrig föräldrasession när barnprofilen raderas,
//   H1  en session som pekar på en saknad eller främmande barnprofil nekas,
//   M1  barnets alla aktiviteter raderas i en transaktion; förälder och syskon
//       är oförändrade,
//   M3  historiska rader behåller sin attribution (barn ärver ingenting),
//   L3  question_rewards lämnar inga orphan-rader vid kontoradering.
// Allt körs mot en egen serverprocess med tillfällig DATA_DIR i TMPDIR.
import { createHash } from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const app = await startServer({ label: 'barnradering' });

const db = () => app.openDb();
const rows = (sql, ...params) => {
  const handle = db();
  try { return handle.prepare(sql).all(...params); } finally { handle.close(); }
};
const row = (sql, ...params) => rows(sql, ...params)[0];
const exec = (sql, ...params) => {
  const handle = db();
  try { handle.prepare(sql).run(...params); } finally { handle.close(); }
};
const iso = (offsetMs = 0) => new Date(Date.now() + offsetMs).toISOString();
const tokenOf = (cookie) => String(cookie).split('=').slice(1).join('=');
const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex');
const request = async (method, path, cookie, body) => {
  const response = await fetch(`${app.base}${path}`, {
    method,
    headers: { 'X-Requested-With': 'studyreward', ...(cookie ? { Cookie: cookie } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  let parsed = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
  return { status: response.status, body: parsed, text };
};

const LEARNER_TABLES = ['chat_messages', 'study_sessions', 'study_plans', 'quiz_attempts',
  'exam_attempts', 'progress', 'theory_progress', 'question_attempts', 'question_rewards'];

/** Antal rader per learner-tabell för en elev. */
const learnerCounts = (kind, id) => Object.fromEntries(LEARNER_TABLES.map((table) => [
  table, row(`SELECT COUNT(*) AS n FROM ${table} WHERE learner_kind = ? AND learner_id = ?`, kind, id).n,
]));

/** Barnets egna tabeller utanför learner-kolumnerna. */
const childCounts = (childId) => ({
  children: row('SELECT COUNT(*) AS n FROM children WHERE id = ?', childId).n,
  points: row('SELECT COUNT(*) AS n FROM child_points_ledger WHERE child_id = ?', childId).n,
  rewards: row('SELECT COUNT(*) AS n FROM child_rewards WHERE child_id = ?', childId).n,
  requests: row('SELECT COUNT(*) AS n FROM child_reward_requests WHERE child_id = ?', childId).n,
  sessions: row('SELECT COUNT(*) AS n FROM sessions WHERE active_child_id = ?', childId).n,
});

const parentSnapshot = (parentId) => ({
  account: row('SELECT COUNT(*) AS n FROM users WHERE id = ?', parentId).n,
  points: row('SELECT COALESCE(SUM(delta), 0) AS t FROM points_ledger WHERE user_id = ?', parentId).t,
  redemptions: row('SELECT COUNT(*) AS n FROM redemptions WHERE user_id = ?', parentId).n,
  ...learnerCounts('user', parentId),
});

try {
  // ---------------------------------------------------------------- uppsättning
  const childSession = app.client();
  const registered = await app.register({ client: childSession, name: 'Förälder Ett', password: PASSWORD });
  check('föräldern kan registreras', registered.result.status === 201, registered.result.text);
  const parentId = registered.result.body?.user?.id;
  const parentEmail = registered.payload.email;

  // En separat föräldrasession, så att den första kan stanna i barnläget.
  const parentSession = app.client();
  const login = await parentSession.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  check('föräldern kan logga in i en andra session', login.status === 200, login.text);

  check('föräldern kan spara årskurs 5',
    (await parentSession.put('/api/profile', { track: 'grund', scope: '5' })).status === 200);

  const childA = (await parentSession.post('/api/parent/children', { name: 'Alva', grade: 5 })).body?.child;
  const childB = (await parentSession.post('/api/parent/children', { name: 'Bo', grade: 5 })).body?.child;
  check('två barnprofiler skapas', Boolean(childA?.id && childB?.id));

  const content = await parentSession.get('/api/content');
  const grade5 = content.body?.grades?.find((g) => Number(g.grade) === 5);
  const subject = grade5?.subjects?.find((s) => s.areaCount > 0) ?? grade5?.subjects?.[0];
  const study = await parentSession.get(`/api/study/${subject.id}`);
  const areaKey = (study.body?.areas ?? []).find((area) => area.quizReady)?.key ?? study.body?.areas?.[0]?.key;
  check('testet hittar ett studieområde', Boolean(areaKey), study.text);
  const theory = await parentSession.get('/api/study/theory/spanska?level=g5');
  const lesson = (theory.body?.categories ?? []).flatMap((c) => c.lessons ?? [])[0];

  // Förälderns egna rader.
  exec('INSERT INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'p-points', parentId, 5000, 'Förälderns poäng', null, 'parent-seed', iso(-86_400_000));
  exec(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
    VALUES ('p-chat', ?, 'user', ?, 'user', 'FÖRÄLDERNS FRÅGA', NULL, ?)`, parentId, parentId, iso(-70_000));
  exec(`INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
    VALUES (?, 'user', ?, ?, ?, ?)`, parentId, parentId, areaKey, subject.id, iso(-70_000));
  exec(`INSERT INTO question_rewards (learner_kind, learner_id, question_key, points, area_key, subject_id, tier, created_at)
    VALUES ('user', ?, 'parent-fraga', 1, ?, ?, 'grund', ?)`, parentId, areaKey, subject.id, iso(-70_000));
  exec(`INSERT INTO exam_attempts (id, owner_user_id, learner_kind, learner_id, subject_id, subject_name, grade, track, title, time_limit_minutes, questions, total, started_at)
    VALUES ('p-exam', ?, 'user', ?, ?, ?, '5', 'grund', 'Förälderns prov', 25, '[]', 0, ?)`,
  parentId, parentId, subject.id, subject.name, iso(-60_000));

  // Barn A:s rader i samtliga learner-tabeller och barntabeller.
  for (const table of LEARNER_TABLES) {
    // En rad per tabell räcker för att bevisa att raderingen omfattar alla.
    if (table === 'chat_messages') {
      exec(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
        VALUES ('a-chat', ?, 'child', ?, 'user', 'A-HEMLIGHET', NULL, ?)`, parentId, childA.id, iso(-50_000));
    } else if (table === 'study_sessions') {
      exec(`INSERT INTO study_sessions (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
        VALUES ('a-timer', ?, 'child', ?, ?, ?, ?, ?, 600, ?, 0)`,
      parentId, childA.id, areaKey, subject.id, iso(-700_000), iso(-100_000), iso(-100_000));
    } else if (table === 'study_plans') {
      exec(`INSERT INTO study_plans (id, user_id, learner_kind, learner_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
        VALUES ('a-plan', ?, 'child', ?, 'A-MÅL', 30, 5, NULL, '{"summary":"A-PLAN"}', 'regel', ?, ?)`,
      parentId, childA.id, iso(-90_000), iso(-90_000));
    } else if (table === 'quiz_attempts') {
      exec(`INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, answers, correct_count, total, points_awarded, created_at, submitted_at, learner_kind, learner_id, grade)
        VALUES ('a-quiz', ?, ?, ?, '[]', '[]', 1, 1, 1, ?, ?, 'child', ?, '5')`,
      parentId, areaKey, subject.id, iso(-80_000), iso(-80_000), childA.id);
    } else if (table === 'exam_attempts') {
      exec(`INSERT INTO exam_attempts (id, owner_user_id, learner_kind, learner_id, subject_id, subject_name, grade, track, title, time_limit_minutes, questions, total, started_at)
        VALUES ('a-exam', ?, 'child', ?, ?, ?, '5', 'grund', 'Alvas prov', 25, '[]', 0, ?)`,
      parentId, childA.id, subject.id, subject.name, iso(-60_000));
    } else if (table === 'progress') {
      exec(`INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
        VALUES (?, 'child', ?, ?, ?, ?)`, parentId, childA.id, areaKey, subject.id, iso(-50_000));
    } else if (table === 'theory_progress') {
      exec(`INSERT INTO theory_progress (id, user_id, learner_kind, learner_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
        VALUES ('a-theory', ?, 'child', ?, ?, 'spanska', 'g5', 3, 5, ?, ?)`,
      parentId, childA.id, `sprak:spanska:${lesson.id}`, iso(-40_000), iso(-40_000));
    } else if (table === 'question_attempts') {
      exec(`INSERT INTO question_attempts (id, learner_kind, learner_id, owner_user_id, question_key, area_key, subject_id, subject_name, grade, tier, correct, source, created_at)
        VALUES ('a-attempt', 'child', ?, ?, 'a-fraga', ?, ?, ?, '5', 'grund', 1, 'quiz', ?)`,
      childA.id, parentId, areaKey, subject.id, subject.name, iso(-40_000));
    } else if (table === 'question_rewards') {
      exec(`INSERT INTO question_rewards (learner_kind, learner_id, question_key, points, area_key, subject_id, tier, created_at)
        VALUES ('child', ?, 'a-fraga', 1, ?, ?, 'grund', ?)`, childA.id, areaKey, subject.id, iso(-40_000));
    }
  }
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'a-points', childA.id, 300, 'Alvas poäng', null, 'a-seed', iso(-86_400_000));
  exec('INSERT INTO child_rewards (id, parent_user_id, child_id, name, description, points_cost, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)',
    'a-reward', parentId, childA.id, 'A-BELÖNING', 'Alvas belöning', 100, iso(-86_400_000), iso(-86_400_000));
  exec(`INSERT INTO child_reward_requests (id, parent_user_id, child_id, reward_id, status, points_spent, created_at, decided_at)
    VALUES ('a-request', ?, ?, 'a-reward', 'pending', 0, ?, NULL)`, parentId, childA.id, iso(-40_000));

  // Syskonet B:s rader, som ska vara orörda.
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'b-points', childB.id, 50, 'Bos poäng', null, 'b-seed', iso(-86_400_000));
  exec(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
    VALUES ('b-chat', ?, 'child', ?, 'user', 'B-HEMLIGHET', NULL, ?)`, parentId, childB.id, iso(-50_000));
  exec(`INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
    VALUES (?, 'child', ?, ?, ?, ?)`, parentId, childB.id, areaKey, subject.id, iso(-50_000));
  exec('INSERT INTO child_rewards (id, parent_user_id, child_id, name, description, points_cost, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)',
    'b-reward', parentId, childB.id, 'B-BELÖNING', 'Bos belöning', 50, iso(-86_400_000), iso(-86_400_000));
  exec(`INSERT INTO question_rewards (learner_kind, learner_id, question_key, points, area_key, subject_id, tier, created_at)
    VALUES ('child', ?, 'b-fraga', 1, ?, ?, 'grund', ?)`, childB.id, areaKey, subject.id, iso(-40_000));

  const parentBefore = parentSnapshot(parentId);
  const bBefore = { learner: learnerCounts('child', childB.id), own: childCounts(childB.id) };
  check('barn A har data i alla learner-tabeller innan raderingen',
    Object.values(learnerCounts('child', childA.id)).every((count) => count === 1),
    JSON.stringify(learnerCounts('child', childA.id)));

  // ---------------------------------------------------------------- H1: radering
  const entered = await childSession.post('/api/parent/active-child', { childId: childA.id });
  check('föräldern kan växla till barn A', entered.status === 200, entered.text);
  const childCookie = childSession.cookie;
  check('barnsessionen kan läsa sin egen hemvy',
    (await request('GET', '/api/home', childCookie)).status === 200);

  const deleted = await parentSession.del(`/api/parent/children/${childA.id}`);
  check('föräldern kan radera barnprofilen', deleted.status === 200, deleted.text);

  const staleHome = await request('GET', '/api/home', childCookie);
  check('den gamla barnsessionen nekas efter raderingen', staleHome.status === 401, staleHome.text);
  check('avvisat svar innehåller ingen föräldrainformation',
    !staleHome.text.includes(parentId) && !staleHome.text.includes(parentEmail), staleHome.text);
  const staleUploads = await request('GET', '/api/uploads', childCookie);
  check('den gamla barnsessionen når inte uppladdningar', staleUploads.status === 401, staleUploads.text);
  const staleProfile = await request('PUT', '/api/profile', childCookie, { track: 'grund', scope: '9' });
  check('den gamla barnsessionen kan inte ändra profilen', staleProfile.status === 401, staleProfile.text);

  const staleMe = await request('GET', '/api/auth/me', childCookie);
  check('den gamla sessionen ger ingen inloggad användare', staleMe.body?.user === null, staleMe.text);
  check('me-svaret innehåller ingen föräldrainformation',
    !staleMe.text.includes(parentId) && !staleMe.text.includes(parentEmail), staleMe.text);

  check('barnets sessioner avslutades',
    row('SELECT COUNT(*) AS n FROM sessions WHERE active_child_id = ?', childA.id).n === 0);
  check('den gamla sessionstoken finns inte kvar',
    row('SELECT COUNT(*) AS n FROM sessions WHERE token_hash = ?', hashToken(tokenOf(childCookie))).n === 0);

  // ---------------------------------------------------------------- M1: data
  const aAfter = learnerCounts('child', childA.id);
  check('barnets rader raderas från alla learner-tabeller',
    Object.values(aAfter).every((count) => count === 0), JSON.stringify(aAfter));
  const aOwnAfter = childCounts(childA.id);
  check('barnets poäng, belöningar, begäranden och profil raderas',
    Object.values(aOwnAfter).every((count) => count === 0), JSON.stringify(aOwnAfter));
  check('barnets chattbilagor raderas med chatten',
    row('SELECT COUNT(*) AS n FROM chat_message_uploads WHERE message_id = ?', 'a-chat').n === 0);

  check('förälderns data är oförändrad efter raderingen',
    JSON.stringify(parentSnapshot(parentId)) === JSON.stringify(parentBefore),
    JSON.stringify({ before: parentBefore, after: parentSnapshot(parentId) }));
  check('syskonets data är oförändrad efter raderingen',
    JSON.stringify({ learner: learnerCounts('child', childB.id), own: childCounts(childB.id) }) === JSON.stringify(bBefore),
    JSON.stringify({ before: bBefore, after: { learner: learnerCounts('child', childB.id), own: childCounts(childB.id) } }));
  check('föräldrakontot finns kvar', row('SELECT COUNT(*) AS n FROM users WHERE id = ?', parentId).n === 1);
  check('föräldern har bara kvar sitt kvarvarande barn',
    row('SELECT COUNT(*) AS n FROM children WHERE parent_user_id = ?', parentId).n === 1);
  check('syskonets barnprofil finns kvar', row('SELECT COUNT(*) AS n FROM children WHERE id = ?', childB.id).n === 1);

  const parentHome = await parentSession.get('/api/home');
  check('föräldern fungerar normalt efter raderingen', parentHome.status === 200, parentHome.text);
  check('föräldern ser sitt eget saldo', parentHome.body?.points?.total === 5000, parentHome.text);

  // ------------------------------------------------ M1: raderingen är atomisk
  const childC = (await parentSession.post('/api/parent/children', { name: 'Cissi', grade: 4 })).body?.child;
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'c-points', childC.id, 25, 'Cissis poäng', null, 'c-seed', iso(-86_400_000));
  exec(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
    VALUES ('c-chat', ?, 'child', ?, 'user', 'CISSIS FRÅGA', NULL, ?)`, parentId, childC.id, iso(-50_000));
  const childCClient = app.client();
  await childCClient.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  await childCClient.post('/api/parent/active-child', { childId: childC.id });
  check('barn C kan använda sin profil', (await childCClient.get('/api/home')).status === 200);

  // En trigger som avbryter raderingen visar att hela transaktionen rullas
  // tillbaka: varken data eller sessioner får försvinna halvvägs.
  exec(`CREATE TRIGGER avbryt_radering BEFORE DELETE ON children
    WHEN OLD.id = '${childC.id}'
    BEGIN SELECT RAISE(ABORT, 'test: avbryt raderingen'); END`);
  const failedDelete = await parentSession.del(`/api/parent/children/${childC.id}`);
  check('en misslyckad radering ger ett fel', failedDelete.status === 500, failedDelete.text);
  check('barnprofilen finns kvar efter den misslyckade raderingen',
    row('SELECT COUNT(*) AS n FROM children WHERE id = ?', childC.id).n === 1);
  check('barnets chatt finns kvar efter den misslyckade raderingen',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ?", childC.id).n === 1);
  check('barnets poäng finns kvar efter den misslyckade raderingen',
    row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childC.id).t === 25);
  check('barnets session finns kvar efter den misslyckade raderingen',
    row('SELECT COUNT(*) AS n FROM sessions WHERE active_child_id = ?', childC.id).n === 1);
  check('barnet kan fortfarande använda sin profil',
    (await childCClient.get('/api/home')).body?.points?.total === 25);
  exec('DROP TRIGGER avbryt_radering');
  check('raderingen lyckas när hindret är borta',
    (await parentSession.del(`/api/parent/children/${childC.id}`)).status === 200);
  check('barn C är borta efter den genomförda raderingen',
    row('SELECT COUNT(*) AS n FROM children WHERE id = ?', childC.id).n === 0);
  check('barn C:s session avslutades',
    row('SELECT COUNT(*) AS n FROM sessions WHERE active_child_id = ?', childC.id).n === 0);

  // ------------------------------------------------- H1: saknad/främmande barnprofil
  const dangling = app.client();
  await dangling.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  await dangling.post('/api/parent/active-child', { childId: childB.id });
  const danglingCookie = dangling.cookie;
  exec('UPDATE sessions SET active_child_id = ? WHERE token_hash = ?', 'finns-inte', hashToken(tokenOf(danglingCookie)));
  const danglingHome = await request('GET', '/api/home', danglingCookie);
  check('en session med saknad barnprofil nekas', danglingHome.status === 401, danglingHome.text);
  check('nekad session faller inte tillbaka till föräldern',
    !danglingHome.text.includes(parentId) && !danglingHome.text.includes(parentEmail), danglingHome.text);
  const danglingMe = await request('GET', '/api/auth/me', danglingCookie);
  check('me nekar också en session med saknad barnprofil', danglingMe.status === 401, danglingMe.text);
  check('sessionen med saknad barnprofil innehåller ingen elevdata',
    danglingHome.body?.points === undefined && danglingHome.body?.user === undefined, danglingHome.text);

  // En session som pekar på ett annat kontos barn måste också nekas.
  const intruder = app.client();
  const intruderReg = await app.register({ client: intruder, name: 'Annat Konto' });
  const foreignChild = (await intruder.post('/api/parent/children', { name: 'Utomstående', grade: 4 })).body?.child;
  await dangling.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  const foreignCookie = dangling.cookie;
  exec('UPDATE sessions SET active_child_id = ? WHERE token_hash = ?', foreignChild.id, hashToken(tokenOf(foreignCookie)));
  const foreignHome = await request('GET', '/api/home', foreignCookie);
  check('en session som pekar på ett annat kontos barn nekas', foreignHome.status === 401, foreignHome.text);
  check('det främmande barnets data läcker inte',
    !foreignHome.text.includes(foreignChild.id) && !foreignHome.text.includes('Utomstående'), foreignHome.text);
  check('det andra kontot fungerar fortfarande', (await intruderReg.api.get('/api/home')).status === 200);

  // ---------------------------------------------------------------- M3: historik
  const historyB = app.client();
  await historyB.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  await historyB.post('/api/parent/active-child', { childId: childB.id });
  const childHistory = await historyB.get('/api/chat/history');
  const childHistoryText = JSON.stringify(childHistory.body ?? {});
  check('barnet ser inte förälderns historiska chatt', !childHistoryText.includes('FÖRÄLDERNS FRÅGA'), childHistoryText);
  const parentHistory = await parentSession.get('/api/chat/history');
  check('föräldern behåller sin historiska chatt',
    JSON.stringify(parentHistory.body ?? {}).includes('FÖRÄLDERNS FRÅGA'), parentHistory.text);
  check('historiska rader behåller attributionen user/konto',
    row("SELECT learner_kind, learner_id FROM chat_messages WHERE id = 'p-chat'")?.learner_kind === 'user'
      && row("SELECT learner_kind, learner_id FROM chat_messages WHERE id = 'p-chat'")?.learner_id === parentId);
  check('barnets egna rader ligger kvar på barnet',
    row("SELECT learner_kind, learner_id FROM chat_messages WHERE id = 'b-chat'")?.learner_id === childB.id);

  // ---------------------------------------------------------------- L3: orphan
  const doomed = app.client();
  const doomedReg = await app.register({ client: doomed, name: 'Raderas' });
  const doomedId = doomedReg.result.body?.user?.id;
  const doomedChild = (await doomed.post('/api/parent/children', { name: 'Barn', grade: 4 })).body?.child;
  exec(`INSERT INTO question_rewards (learner_kind, learner_id, question_key, points, area_key, subject_id, tier, created_at)
    VALUES ('user', ?, 'doomed-fraga', 2, NULL, NULL, 'medel', ?)`, doomedId, iso());
  exec(`INSERT INTO question_rewards (learner_kind, learner_id, question_key, points, area_key, subject_id, tier, created_at)
    VALUES ('child', ?, 'doomed-barnfraga', 2, NULL, NULL, 'medel', ?)`, doomedChild.id, iso());
  const accountDelete = await doomed.del('/api/auth/account', { password: doomedReg.payload.password });
  check('kontot kan raderas', accountDelete.status === 200, accountDelete.text);
  check('kontoraderingen lämnar inga orphan-rader i question_rewards',
    row('SELECT COUNT(*) AS n FROM question_rewards WHERE learner_id IN (?, ?)', doomedId, doomedChild.id).n === 0,
    JSON.stringify(rows('SELECT learner_kind, learner_id, question_key FROM question_rewards')));
  check('andra användares question_rewards finns kvar',
    row("SELECT COUNT(*) AS n FROM question_rewards WHERE learner_id IN (?, ?)", parentId, childB.id).n === 2,
    JSON.stringify(rows('SELECT learner_kind, learner_id, question_key FROM question_rewards')));
} finally {
  await app.stop();
}

process.exit(summary() ? 1 : 0);
