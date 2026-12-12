#!/usr/bin/env node
// Fullständig gräns mellan förälder och barn (fynd H1, M1–M4).
//
// Testet kontrollerar både HTTP-svaren och de faktiska databasraderna: varje
// datatyp (chatt, poäng, belöningar, studieplan, gymnasieval, quiz, teori,
// timer, studieområden och studiepass) måste vara kopplad till rätt learner.
// Förälderns och syskonets rader ska vara oförändrade efter barnets operationer.
// Allt körs mot en egen serverprocess med tillfällig DATA_DIR.
import http from 'node:http';
import { startServer, freePort, check, summary } from '../support/server-harness.mjs';

// Lokal AI-attrapp som fångar exakt den prompt servern skickar. Den gör det
// möjligt att bevisa att barnets AI-kontext inte innehåller förälderns data.
const aiPort = await freePort();
const aiRequests = [];
const aiServer = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    try { aiRequests.push(JSON.parse(body)); } catch { aiRequests.push({ raw: body }); }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ choices: [{ message: { content: 'Svar från test-AI' } }] }));
  });
});
await new Promise((resolve) => aiServer.listen(aiPort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'learner-grans',
  env: { AI_PROVIDER: 'openai', OPENAI_API_KEY: 'test-nyckel', AI_BASE_URL: `http://127.0.0.1:${aiPort}/v1` },
});

const rows = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).all(...params); } finally { db.close(); }
};
const row = (sql, ...params) => rows(sql, ...params)[0];
const exec = (sql, ...params) => {
  const db = app.openDb();
  try { db.prepare(sql).run(...params); } finally { db.close(); }
};

const iso = (offsetMs = 0) => new Date(Date.now() + offsetMs).toISOString();
const PASSWORD = 'Lösenord12345';

try {
  // ---------------------------------------------------------------- uppsättning
  const parent = app.client();
  const registered = await app.register({ client: parent, name: 'Förälder Ett', password: PASSWORD });
  check('föräldern kan registreras', registered.result.status === 201, registered.result.text);
  const parentId = registered.result.body?.user?.id;

  // Samma årskurs som barnen, så att alla tre kan välja exakt samma område.
  const parentProfile = await parent.put('/api/profile', { track: 'grund', scope: '5' });
  check('föräldern kan spara årskurs 5', parentProfile.status === 200, parentProfile.text);

  const childA = (await parent.post('/api/parent/children', { name: 'Alva', grade: 5 })).body?.child;
  const childB = (await parent.post('/api/parent/children', { name: 'Bo', grade: 5 })).body?.child;
  check('två barnprofiler skapas', Boolean(childA?.id && childB?.id));

  const content = await parent.get('/api/content');
  const grade5 = content.body?.grades?.find((g) => Number(g.grade) === 5);
  const subject = grade5?.subjects?.find((s) => s.areaCount > 0) ?? grade5?.subjects?.[0];
  const study = await parent.get(`/api/study/${subject?.id}`);
  check('föräldern kan läsa ett studieämne', study.status === 200, study.text);
  const areaKey = (study.body?.areas ?? []).find((a) => a.quizReady)?.key ?? study.body?.areas?.[0]?.key;
  check('testet hittar ett studieområde', Boolean(areaKey), study.text);

  const theory = await parent.get('/api/study/theory/spanska?level=g5');
  const lesson = (theory.body?.categories ?? []).flatMap((c) => c.lessons ?? [])[0];
  check('testet hittar en teorilektion', Boolean(lesson?.id), theory.text);
  const lessonKey = `sprak:spanska:${lesson?.id}`;

  // Förälderns eget val i samma område som barnen ska använda.
  const parentSelect = await parent.post('/api/study/select-area', { key: areaKey });
  check('föräldern kan välja området', parentSelect.status === 200, parentSelect.text);

  // Premium behövs för studieplanen. Perioden läggs direkt i testdatabasen.
  exec(`INSERT INTO subscriptions (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, NULL, 'active', ?, ?, ?)`,
  'sub-test', parentId, 'premium', 1, 4900, 'test', iso(-60_000), iso(30 * 86_400_000), iso());

  // --- förälderns data -----------------------------------------------------
  exec('INSERT INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'p-points', parentId, 5000, 'Förälderns poäng', null, 'parent-seed', iso(-86_400_000));
  exec('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)',
    'p-chat-1', parentId, 'user', parentId, 'user', 'FÖRÄLDERNS FRÅGA', iso(-70_000));
  exec('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)',
    'p-chat-2', parentId, 'user', parentId, 'assistant', 'FÖRÄLDERNS SVAR', iso(-69_000));
  exec('INSERT INTO redemptions (id, user_id, offer_id, company, title, code, points_spent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    'p-redeem', parentId, 'offer-1', 'Exempelföretag', 'Förälderns belöning', 'PARENT-CODE-123', 1000, iso(-86_400_000));
  exec(`INSERT INTO study_plans (id, user_id, learner_kind, learner_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
    VALUES (?, ?, 'user', ?, ?, 30, 5, NULL, ?, 'regel', ?, ?)`,
  'p-plan', parentId, parentId, 'Förälderns mål', '{"summary":"FÖRÄLDERSPLAN"}', iso(-86_400_000), iso(-86_400_000));
  exec(`INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, answers, correct_count, total, points_awarded, created_at, submitted_at, learner_kind, learner_id, grade)
    VALUES (?, ?, ?, ?, '[]', '[]', 1, 1, 1, ?, ?, 'user', ?, '5')`,
  'p-quiz', parentId, areaKey, subject.id, iso(-86_400_000), iso(-86_400_000), parentId);
  exec(`INSERT INTO study_sessions (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
    VALUES (?, ?, 'user', ?, ?, ?, ?, ?, 3600, ?, 0)`,
  'p-timer', parentId, parentId, areaKey, subject.id, iso(-3_600_000), iso(-10_000), iso(-10_000));
  exec(`INSERT INTO theory_progress (id, user_id, learner_kind, learner_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
    VALUES (?, ?, 'user', ?, ?, 'spanska', 'g5', 10, 10, ?, ?)`,
  'p-theory', parentId, parentId, lessonKey, iso(-86_400_000), iso(-86_400_000));

  // --- barnens data --------------------------------------------------------
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'a-points', childA.id, 300, 'Alvas poäng', null, 'a-seed', iso(-86_400_000));
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'b-points', childB.id, 50, 'Bos poäng', null, 'b-seed', iso(-86_400_000));
  exec('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ' + "'child'" + ', ?, ?, ?, NULL, ?)',
    'a-chat-1', parentId, childA.id, 'user', 'A-HEMLIGHET', iso(-60_000));
  exec('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ' + "'child'" + ', ?, ?, ?, NULL, ?)',
    'b-chat-1', parentId, childB.id, 'user', 'B-HEMLIGHET', iso(-50_000));
  exec(`INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, answers, correct_count, total, points_awarded, created_at, submitted_at, learner_kind, learner_id, grade)
    VALUES (?, ?, ?, ?, '[]', '[]', 1, 1, 1, ?, ?, 'child', ?, '5')`,
  'a-quiz', parentId, areaKey, subject.id, iso(-80_000), iso(-80_000), childA.id);
  exec(`INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, answers, correct_count, total, points_awarded, created_at, submitted_at, learner_kind, learner_id, grade)
    VALUES (?, ?, ?, ?, '[]', '[]', 0, 1, 0, ?, ?, 'child', ?, '5')`,
  'b-quiz', parentId, areaKey, subject.id, iso(-70_000), iso(-70_000), childB.id);
  exec(`INSERT INTO study_sessions (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
    VALUES (?, ?, 'child', ?, ?, ?, ?, ?, 600, ?, 0)`,
  'a-timer', parentId, childA.id, areaKey, subject.id, iso(-700_000), iso(-100_000), iso(-100_000));
  exec(`INSERT INTO study_sessions (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
    VALUES (?, ?, 'child', ?, ?, ?, ?, ?, 60, ?, 0)`,
  'b-timer', parentId, childB.id, areaKey, subject.id, iso(-200_000), iso(-140_000), iso(-140_000));
  exec(`INSERT INTO study_plans (id, user_id, learner_kind, learner_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
    VALUES (?, ?, 'child', ?, ?, 30, 5, NULL, ?, 'regel', ?, ?)`,
  'a-plan', parentId, childA.id, 'Alvas mål', '{"summary":"A-PLAN"}', iso(-90_000), iso(-90_000));
  exec(`INSERT INTO study_plans (id, user_id, learner_kind, learner_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
    VALUES (?, ?, 'child', ?, ?, 30, 5, NULL, ?, 'regel', ?, ?)`,
  'b-plan', parentId, childB.id, 'Bos mål', '{"summary":"B-PLAN"}', iso(-80_000), iso(-80_000));
  exec('INSERT INTO child_rewards (id, parent_user_id, child_id, name, description, points_cost, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)',
    'a-reward', parentId, childA.id, 'A-BELÖNING', 'Alvas belöning', 100, iso(-86_400_000), iso(-86_400_000));
  exec('INSERT INTO child_rewards (id, parent_user_id, child_id, name, description, points_cost, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)',
    'b-reward', parentId, childB.id, 'B-BELÖNING', 'Bos belöning', 50, iso(-86_400_000), iso(-86_400_000));
  exec(`INSERT INTO child_reward_requests (id, parent_user_id, child_id, reward_id, status, points_spent, created_at, decided_at)
    VALUES (?, ?, ?, ?, 'pending', 0, ?, NULL)`,
  'b-request', parentId, childB.id, 'b-reward', iso(-40_000));

  // --- kontrollsummor innan barnet gör något ------------------------------
  const snapshot = () => ({
    points: row('SELECT COALESCE(SUM(delta), 0) AS t FROM points_ledger WHERE user_id = ?', parentId).t,
    chat: rows("SELECT content FROM chat_messages WHERE learner_kind = 'user' AND learner_id = ? ORDER BY id", parentId).map((r) => r.content).join('|'),
    quizzes: row("SELECT COUNT(*) AS n FROM quiz_attempts WHERE learner_kind = 'user' AND learner_id = ?", parentId).n,
    plans: row("SELECT COUNT(*) AS n FROM study_plans WHERE learner_kind = 'user' AND learner_id = ?", parentId).n,
    planText: row("SELECT plan FROM study_plans WHERE learner_kind = 'user' AND learner_id = ? ORDER BY updated_at DESC LIMIT 1", parentId)?.plan,
    timer: row("SELECT COALESCE(SUM(seconds), 0) AS s FROM study_sessions WHERE learner_kind = 'user' AND learner_id = ?", parentId).s,
    theory: row("SELECT COUNT(*) AS n FROM theory_progress WHERE learner_kind = 'user' AND learner_id = ?", parentId).n,
    progress: row("SELECT COUNT(*) AS n FROM progress WHERE learner_kind = 'user' AND learner_id = ?", parentId).n,
    redemptions: row('SELECT COUNT(*) AS n FROM redemptions WHERE user_id = ?', parentId).n,
  });
  const childSnapshot = (childId) => ({
    points: row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childId).t,
    chat: rows("SELECT content FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ?", childId).map((r) => r.content).join('|'),
    timer: row("SELECT COALESCE(SUM(seconds), 0) AS s FROM study_sessions WHERE learner_kind = 'child' AND learner_id = ?", childId).s,
    plans: row("SELECT COUNT(*) AS n FROM study_plans WHERE learner_kind = 'child' AND learner_id = ?", childId).n,
  });
  const parentBefore = snapshot();
  const bBefore = childSnapshot(childB.id);
  const parentAllowanceBefore = (await parent.get('/api/auth/me')).body?.aiAllowance?.used;

  // ---------------------------------------------------------------- barn A
  const enterA = await parent.post('/api/parent/active-child', { childId: childA.id });
  check('föräldern kan växla till barn A', enterA.status === 200, enterA.text);

  const aHistory = await parent.get('/api/chat/history');
  const aHistoryText = JSON.stringify(aHistory.body ?? {});
  check('barn A ser sin egen chatt', aHistoryText.includes('A-HEMLIGHET'), aHistoryText);
  check('barn A ser inte förälderns chatt', !aHistoryText.includes('FÖRÄLDERNS'), aHistoryText);
  check('barn A ser inte syskonets chatt', !aHistoryText.includes('B-HEMLIGHET'), aHistoryText);

  const aPoints = await parent.get('/api/points');
  check('barn A ser bara sina egna poäng', aPoints.body?.total === 300, aPoints.text);

  const aRewards = await parent.get('/api/rewards');
  const aRewardsText = JSON.stringify(aRewards.body ?? {});
  check('barn A ser sitt eget belöningssaldo', aRewards.body?.balance === 300, aRewards.text);
  check('barn A ser inte förälderns inlösta kod', !aRewardsText.includes('PARENT-CODE-123'), aRewardsText);
  check('barn A ser inte syskonets belöning', !aRewardsText.includes('B-BELÖNING'), aRewardsText);
  check('barn A ser bara sina egna begäranden', (aRewards.body?.requests ?? []).length === 0, aRewardsText);
  check('barn A ser sin egen belöning', (aRewards.body?.rewards ?? [])[0]?.name === 'A-BELÖNING', aRewardsText);

  const requestReward = await parent.post('/api/parent/requests', { rewardId: 'a-reward' });
  check('barnet kan begära sin egen belöning', requestReward.status === 201, requestReward.text);
  check('belöningsbegäran sparas på barnet',
    Boolean(row("SELECT 1 FROM child_reward_requests WHERE child_id = ? AND reward_id = 'a-reward' AND status = 'pending'", childA.id)));
  check('belöningsbegäran drar inga poäng ännu',
    row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childA.id).t === 300);

  const aQuiz = await parent.get('/api/quiz/history');
  check('barn A ser bara sin egen quizhistorik',
    (aQuiz.body?.attempts ?? []).length === 1 && aQuiz.body.attempts[0].id === 'a-quiz', aQuiz.text);

  const aTimer = await parent.get('/api/timer/stats');
  check('barn A ser bara sin egen studietid', aTimer.body?.totalMinutes === 10, aTimer.text);

  const aHome = await parent.get('/api/home');
  check('hemvyn visar barnets poäng', aHome.body?.points?.total === 300, aHome.text);
  check('hemvyn visar barnets quiz', aHome.body?.quizzes?.count === 1, aHome.text);
  check('hemvyn visar barnets studietid', aHome.body?.timer?.totalMinutes === 10, aHome.text);
  check('hemvyn visar barnets valda områden', aHome.body?.progress?.selectedAreas === 0, aHome.text);

  const aPlan = await parent.get('/api/study-plan');
  const aPlanText = JSON.stringify(aPlan.body ?? {});
  check('barn A ser sin egen studieplan', aPlanText.includes('A-PLAN'), aPlanText);
  check('barn A ser inte förälderns studieplan', !aPlanText.includes('FÖRÄLDERSPLAN'), aPlanText);
  check('barn A ser inte syskonets studieplan', !aPlanText.includes('B-PLAN'), aPlanText);

  const aTheoryBefore = await parent.get('/api/study/theory/spanska?level=g5');
  check('barn A ser inte förälderns teoriframsteg', aTheoryBefore.body?.totals?.completed === 0, aTheoryBefore.text);

  const aStudyBefore = await parent.get(`/api/study/${subject.id}`);
  const chosenArea = (aStudyBefore.body?.areas ?? []).find((a) => a.key === areaKey);
  check('förälderns områdesval syns inte hos barnet', chosenArea?.selected === false, JSON.stringify(chosenArea));

  const aSelect = await parent.post('/api/study/select-area', { key: areaKey });
  check('barnet kan välja samma område som föräldern', aSelect.status === 200, aSelect.text);
  check('valet sparas på barnet', Boolean(row("SELECT 1 FROM progress WHERE learner_kind = 'child' AND learner_id = ? AND area_key = ?", childA.id, areaKey)));
  check('förälderns val finns kvar', Boolean(row("SELECT 1 FROM progress WHERE learner_kind = 'user' AND learner_id = ? AND area_key = ?", parentId, areaKey)));

  const started = await parent.post('/api/study/session/start', { key: areaKey });
  check('barnet kan starta ett studiepass', started.status === 201, started.text);
  exec('UPDATE study_sessions SET started_at = ? WHERE id = ?', iso(-300_000), started.body?.id);
  const completed = await parent.post('/api/study/session/complete', { id: started.body?.id });
  check('barnet kan slutföra sitt studiepass', completed.status === 200, completed.text);
  check('studiepasset sparas på barnet', Boolean(row("SELECT 1 FROM study_sessions WHERE id = ? AND learner_kind = 'child' AND learner_id = ?", started.body?.id, childA.id)));

  const childTimer = await parent.post('/api/timer/sessions', { seconds: 120, key: areaKey });
  check('barnets timer sparar tid', childTimer.status === 200, childTimer.text);
  check('timerraden tillhör barnet', row("SELECT learner_kind, learner_id FROM study_sessions WHERE learner_kind = 'child' AND learner_id = ? ORDER BY rowid DESC LIMIT 1", childA.id)?.learner_id === childA.id);

  // Quiz: poängen ska hamna i barnets liggare, aldrig i förälderns.
  const childPointsBefore = row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childA.id).t;
  const quizStart = await parent.post('/api/quiz/start', { key: areaKey });
  check('barnet kan starta ett quiz', quizStart.status === 201, quizStart.text);
  if (quizStart.status === 201) {
    const answers = new Array(quizStart.body.total).fill(0);
    const submit = await parent.post(`/api/quiz/${quizStart.body.id}/submit`, { answers });
    check('barnets quiz rättas', submit.status === 200, submit.text);
    check('quizpoängen skrivs till barnet',
      row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childA.id).t === childPointsBefore + (submit.body?.result?.pointsAwarded ?? 0));
    check('quizförsöket tillhör barnet',
      row("SELECT learner_kind, learner_id FROM quiz_attempts WHERE id = ?", quizStart.body.id)?.learner_id === childA.id);
    const pointsAfterQuiz = row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childA.id).t;
    const replay = await parent.post(`/api/quiz/${quizStart.body.id}/submit`, { answers });
    check('samma quiz kan inte lämnas in två gånger', replay.status === 409, replay.text);
    check('upprepad inlämning ger inga extrapoäng',
      row('SELECT COALESCE(SUM(delta), 0) AS t FROM child_points_ledger WHERE child_id = ?', childA.id).t === pointsAfterQuiz);
  }

  const childTheory = await parent.post('/api/study/theory/progress', { subjectId: 'spanska', lessonId: lesson.id, level: 'g5', correct: 3, total: 5 });
  check('barnets teoriframsteg sparas', childTheory.status === 200, childTheory.text);
  check('teoriraden tillhör barnet', Boolean(row("SELECT 1 FROM theory_progress WHERE learner_kind = 'child' AND learner_id = ? AND lesson_key = ?", childA.id, lessonKey)));
  check('förälderns teoriresultat är oförändrat', row("SELECT correct FROM theory_progress WHERE learner_kind = 'user' AND learner_id = ? AND lesson_key = ?", parentId, lessonKey)?.correct === 10);

  // AI-attrappen svarar, så hela skrivvägen kan kontrolleras. Manipulerade
  // learner-id i body ska ignoreras; allt sparas på det inloggade barnet.
  const childChat = await parent.post('/api/chat', { message: 'A-FRÅGA', learnerId: childB.id, learner_id: childB.id });
  check('barnets AI-fråga besvaras', childChat.status === 200 && childChat.body?.reply === 'Svar från test-AI', childChat.text);
  check('barnets fråga sparas på barnet', Boolean(row("SELECT 1 FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ? AND content = 'A-FRÅGA'", childA.id)));
  check('barnets svar sparas på barnet', Boolean(row("SELECT 1 FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ? AND role = 'assistant'", childA.id)));
  check('manipulerat learner-id ignoreras', !rows("SELECT 1 FROM chat_messages WHERE learner_kind = 'child' AND learner_id = ? AND content = 'A-FRÅGA'", childB.id).length);
  const childPrompt = JSON.stringify(aiRequests.at(-1) ?? {});
  check('barnets AI-kontext innehåller barnets fråga', childPrompt.includes('A-FRÅGA'), childPrompt);
  check('barnets AI-kontext innehåller inte förälderns chatt', !childPrompt.includes('FÖRÄLDERNS'), childPrompt);
  check('barnets AI-kontext innehåller inte syskonets chatt', !childPrompt.includes('B-HEMLIGHET'), childPrompt);
  check('barnets AI-kontext använder barnets årskurs', childPrompt.includes('årskurs 5') && !childPrompt.includes('Förälder Ett'), childPrompt);
  check('barnets AI-kvot räknas på barnet', childChat.body?.allowance?.used === 1, childChat.text);

  const generated = await parent.post('/api/study-plan', { goal: 'A-MÅL', minutesPerDay: 30, daysPerWeek: 5 });
  check('barnet kan skapa en egen studieplan', generated.status === 201, generated.text);
  const planPrompt = JSON.stringify(aiRequests.at(-1) ?? {});
  // H3.6.97 (§6): namnet skickas inte längre till AI-leverantören. Årskursen
  // behövs för anpassningen och finns kvar.
  check('studieplanens AI-prompt använder barnets årskurs men inte namnet',
    planPrompt.includes('årskurs') || planPrompt.includes('arskurs')
    ? !planPrompt.includes('Alva') && !planPrompt.includes('Förälder Ett')
    : false, planPrompt);
  check('studieplanen sparas på barnet', row("SELECT goal FROM study_plans WHERE learner_kind = 'child' AND learner_id = ? ORDER BY updated_at DESC LIMIT 1", childA.id)?.goal === 'A-MÅL');
  check('förälderns studieplan ändras inte', row("SELECT plan FROM study_plans WHERE learner_kind = 'user' AND learner_id = ?", parentId)?.plan === parentBefore.planText);

  const aGym = await parent.get('/api/gym/selection');
  check('barnets gymnasieval är barnets egen grundprofil',
    aGym.body?.profile?.scope === '5' && aGym.body?.track === 'grund' && !aGym.body?.program, aGym.text);
  const aGymPut = await parent.put('/api/gym/selection', { program: 'EK', year: 'GY1' });
  check('barnet kan inte ändra gymnasieval', aGymPut.status === 403, aGymPut.text);

  const aParent = await parent.get('/api/parent');
  check('barnet ser bara sin egen barnprofil',
    (aParent.body?.children ?? []).length === 1 && aParent.body.children[0].id === childA.id, aParent.text);

  const siblingSwitch = await parent.post('/api/parent/active-child', { childId: childB.id });
  check('barnet kan inte byta till syskonet', siblingSwitch.status === 403, siblingSwitch.text);

  const manipulatedQuiz = await parent.get('/api/quiz/history?learner_id=' + childB.id + '&learnerId=' + childB.id);
  check('manipulerat learner-id i query ignoreras',
    (manipulatedQuiz.body?.attempts ?? []).every((attempt) => attempt.id !== 'b-quiz')
      && (manipulatedQuiz.body?.attempts ?? []).some((attempt) => attempt.id === 'a-quiz'), manipulatedQuiz.text);

  const manipulatedTimer = await parent.post('/api/timer/sessions', { seconds: 30, learnerId: childB.id, learner_id: childB.id });
  check('manipulerat learner-id vid timer ignoreras', manipulatedTimer.status === 200, manipulatedTimer.text);
  check('tiden skrivs på barnet som är inloggat',
    row("SELECT learner_id FROM study_sessions WHERE learner_kind = 'child' ORDER BY rowid DESC LIMIT 1")?.learner_id === childA.id);

  check('förälderns data är oförändrad efter barn A:s operationer',
    JSON.stringify(snapshot()) === JSON.stringify(parentBefore), JSON.stringify({ before: parentBefore, after: snapshot() }));
  check('syskonets data är oförändrad efter barn A:s operationer',
    JSON.stringify(childSnapshot(childB.id)) === JSON.stringify(bBefore), JSON.stringify({ before: bBefore, after: childSnapshot(childB.id) }));

  // ---------------------------------------------------------------- barn B
  const exitA = await parent.post('/api/parent/active-child', { password: PASSWORD });
  check('föräldern kan lämna barnläget med lösenord', exitA.status === 200, exitA.text);
  const enterB = await parent.post('/api/parent/active-child', { childId: childB.id });
  check('föräldern kan växla till barn B', enterB.status === 200, enterB.text);

  const bHistory = JSON.stringify((await parent.get('/api/chat/history')).body ?? {});
  check('barn B ser sin egen chatt', bHistory.includes('B-HEMLIGHET'), bHistory);
  check('barn B ser inte systerns chatt', !bHistory.includes('A-HEMLIGHET'), bHistory);
  check('barn B ser inte förälderns chatt', !bHistory.includes('FÖRÄLDERNS'), bHistory);

  const bRewards = await parent.get('/api/rewards');
  const bRewardsText = JSON.stringify(bRewards.body ?? {});
  check('barn B ser sitt eget saldo', bRewards.body?.balance === 50, bRewards.text);
  check('barn B ser bara sin egen begäran', (bRewards.body?.requests ?? []).length === 1 && bRewards.body.requests[0].rewardId === 'b-reward', bRewardsText);
  check('barn B ser inte förälderns kod', !bRewardsText.includes('PARENT-CODE-123'), bRewardsText);
  check('barn B ser inte systerns belöning', !bRewardsText.includes('A-BELÖNING'), bRewardsText);

  const bQuiz = await parent.get('/api/quiz/history');
  check('barn B ser bara sin egen quizhistorik',
    (bQuiz.body?.attempts ?? []).length === 1 && bQuiz.body.attempts[0].id === 'b-quiz', bQuiz.text);
  const bTheory = await parent.get('/api/study/theory/spanska?level=g5');
  check('barn B ser inte systerns teoriframsteg', bTheory.body?.totals?.completed === 0, bTheory.text);

  // ---------------------------------------------------------------- förälder
  const exitB = await parent.post('/api/parent/active-child', { password: PASSWORD });
  check('föräldern kan lämna barn B', exitB.status === 200, exitB.text);

  const pHistory = JSON.stringify((await parent.get('/api/chat/history')).body ?? {});
  check('föräldern ser sin egen chatt', pHistory.includes('FÖRÄLDERNS FRÅGA'), pHistory);
  check('föräldern ser inte barnens chatt', !pHistory.includes('A-HEMLIGHET') && !pHistory.includes('B-HEMLIGHET'), pHistory);

  const pRewards = await parent.get('/api/rewards');
  const pRewardsText = JSON.stringify(pRewards.body ?? {});
  check('föräldern ser sitt eget saldo', pRewards.body?.balance === 5000, pRewards.text);
  check('föräldern ser sin egen inlösta kod', pRewardsText.includes('PARENT-CODE-123'), pRewardsText);

  const pQuiz = await parent.get('/api/quiz/history');
  check('föräldern ser bara sin egen quizhistorik',
    (pQuiz.body?.attempts ?? []).length === 1 && pQuiz.body.attempts[0].id === 'p-quiz', pQuiz.text);
  const pTimer = await parent.get('/api/timer/stats');
  check('föräldern ser sin egen studietid', pTimer.body?.totalMinutes === 60, pTimer.text);
  const pTheory = await parent.get('/api/study/theory/spanska?level=g5');
  check('föräldern ser sitt eget teoriframsteg', pTheory.body?.totals?.completed === 1, pTheory.text);
  const pStudy = await parent.get(`/api/study/${subject.id}`);
  check('förälderns eget områdesval är kvar',
    (pStudy.body?.areas ?? []).find((a) => a.key === areaKey)?.selected === true, pStudy.text);
  const pHome = await parent.get('/api/home');
  check('förälderns hemvy visar förälderns poäng', pHome.body?.points?.total === 5000, pHome.text);
  check('förälderns data är oförändrad totalt',
    JSON.stringify(snapshot()) === JSON.stringify(parentBefore), JSON.stringify({ before: parentBefore, after: snapshot() }));
  check('barnets AI-användning påverkar inte förälderns kvot',
    (await parent.get('/api/auth/me')).body?.aiAllowance?.used === parentAllowanceBefore);

  // Gymnasieval: föräldern har ett program, barnet har fortfarande ingen.
  const gymParent = await parent.put('/api/profile', { track: 'gym', program: 'EK', year: 'GY1' });
  check('föräldern kan välja gymnasieprogram', gymParent.status === 200, gymParent.text);
  await parent.post('/api/parent/active-child', { childId: childA.id });
  const childGym = await parent.get('/api/gym/selection');
  check('barnets gymnasieval påverkas inte av förälderns program',
    childGym.body?.track === 'grund' && childGym.body?.profile?.scope === '5' && !childGym.body?.program, childGym.text);
  await parent.post('/api/parent/active-child', { password: PASSWORD });
  const parentGym = await parent.get('/api/gym/selection');
  check('förälderns gymnasieval finns kvar', parentGym.body?.program?.code === 'EK', parentGym.text);
} finally {
  await app.stop();
  await new Promise((resolve) => aiServer.close(resolve));
}

process.exit(summary() ? 1 : 0);
