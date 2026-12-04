#!/usr/bin/env node
// Regressionstest för en learner per request och för åtkomstgränserna:
//   M2  samma elev används under hela requesten, även vid samtidiga anrop och
//       lägesväxlingar,
//   L1  barnets svar innehåller inga föräldraidentifierare,
//   L2  prov är kopplade till exakt en learner i båda riktningarna,
//   L4  barnet kan inte hämta innehåll utanför sin egen årskurs (premiumquiz,
//       teori, studieämnen och gymnasieinnehåll).
// Allt körs mot en egen serverprocess med tillfällig DATA_DIR i TMPDIR.
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const app = await startServer({ label: 'learner-request' });

const db = () => app.openDb();
const row = (sql, ...params) => {
  const handle = db();
  try { return handle.prepare(sql).get(...params); } finally { handle.close(); }
};
const exec = (sql, ...params) => {
  const handle = db();
  try { handle.prepare(sql).run(...params); } finally { handle.close(); }
};
const iso = (offsetMs = 0) => new Date(Date.now() + offsetMs).toISOString();
const withCookie = async (method, path, cookie, body) => {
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

try {
  // ---------------------------------------------------------------- uppsättning
  const childSession = app.client();
  const registered = await app.register({ client: childSession, name: 'Förälder Ett', password: PASSWORD });
  check('föräldern kan registreras', registered.result.status === 201, registered.result.text);
  const parentId = registered.result.body?.user?.id;
  const parentEmail = registered.payload.email;

  const parentSession = app.client();
  check('en separat föräldrasession kan loggas in',
    (await parentSession.post('/api/auth/login', { email: parentEmail, password: PASSWORD })).status === 200);
  check('föräldern kan spara årskurs 6',
    (await parentSession.put('/api/profile', { track: 'grund', scope: '6' })).status === 200);

  const childA = (await parentSession.post('/api/parent/children', { name: 'Alva', grade: 6 })).body?.child;
  const childB = (await parentSession.post('/api/parent/children', { name: 'Bo', grade: 6 })).body?.child;
  check('två barnprofiler skapas', Boolean(childA?.id && childB?.id));

  // Poäng att skilja elevtyperna åt.
  exec('INSERT INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'p-points', parentId, 5000, 'Förälderns poäng', null, 'parent-seed', iso(-86_400_000));
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'a-points', childA.id, 300, 'Alvas poäng', null, 'a-seed', iso(-86_400_000));
  exec('INSERT INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    'b-points', childB.id, 50, 'Bos poäng', null, 'b-seed', iso(-86_400_000));
  exec('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)',
    'p-chat', parentId, 'user', parentId, 'user', 'FÖRÄLDERNS FRÅGA', iso(-70_000));

  // Premium behövs för prov och premiumquiz. Perioden läggs direkt i testdatabasen.
  exec(`INSERT INTO subscriptions (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at, created_at)
    VALUES (?, ?, 'premium', 1, 4900, 'test', NULL, 'active', ?, ?, ?)`,
  'sub-test', parentId, iso(-60_000), iso(30 * 86_400_000), iso());

  const entered = await childSession.post('/api/parent/active-child', { childId: childA.id });
  check('föräldern kan växla till barn A', entered.status === 200, entered.text);
  const childCookie = childSession.cookie;

  // ---------------------------------------------------------------- M2: samtidigt
  const childHomes = await Promise.all(Array.from({ length: 8 }, () =>
    withCookie('GET', '/api/home', childCookie)));
  check('alla samtidiga barnanrop svarar 200', childHomes.every((r) => r.status === 200),
    childHomes.map((r) => r.status).join(','));
  check('alla samtidiga barnanrop använder barnet',
    childHomes.every((r) => r.body?.user?.id === childA.id && r.body?.points?.total === 300),
    JSON.stringify(childHomes.map((r) => ({ id: r.body?.user?.id, points: r.body?.points?.total }))));
  check('inga samtidiga barnanrop visar förälderns saldo',
    childHomes.every((r) => r.body?.points?.total !== 5000));

  const parentHomes = await Promise.all(Array.from({ length: 8 }, () =>
    withCookie('GET', '/api/home', parentSession.cookie)));
  check('alla samtidiga föräldraanrop använder föräldern',
    parentHomes.every((r) => r.body?.user?.id === parentId && r.body?.points?.total === 5000),
    JSON.stringify(parentHomes.map((r) => ({ id: r.body?.user?.id, points: r.body?.points?.total }))));

  // Lägesväxling mitt under pågående anrop: varje svar måste vara internt
  // konsekvent – aldrig barnets identitet med förälderns data eller tvärtom.
  const race = app.client();
  await race.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  await race.post('/api/parent/active-child', { childId: childA.id });
  const raceCookie = race.cookie;
  const inFlight = Promise.all(Array.from({ length: 8 }, () =>
    withCookie('GET', '/api/home', raceCookie)));
  const switched = race.post('/api/parent/active-child', { password: PASSWORD });
  const raceResults = await inFlight;
  await switched;
  const consistent = raceResults.every((r) => {
    if (r.status === 401) return true;
    if (r.body?.user?.id === childA.id) return r.body?.points?.total === 300;
    if (r.body?.user?.id === parentId) return r.body?.points?.total === 5000;
    return false;
  });
  check('pågående anrop blandar aldrig barnets och förälderns data', consistent,
    JSON.stringify(raceResults.map((r) => ({ status: r.status, id: r.body?.user?.id, points: r.body?.points?.total }))));
  const afterSwitch = await race.get('/api/home');
  check('efter växlingen används förälderns learner',
    afterSwitch.status === 200 && afterSwitch.body?.user?.id === parentId
      && afterSwitch.body?.points?.total === 5000, afterSwitch.text);

  const otherChild = app.client();
  await otherChild.post('/api/auth/login', { email: parentEmail, password: PASSWORD });
  await otherChild.post('/api/parent/active-child', { childId: childB.id });
  const [aSide, bSide] = await Promise.all([withCookie('GET', '/api/home', childCookie), withCookie('GET', '/api/home', otherChild.cookie)]);
  check('två barnsessioner samtidigt ser var sitt barn',
    aSide.body?.user?.id === childA.id && aSide.body?.points?.total === 300
      && bSide.body?.user?.id === childB.id && bSide.body?.points?.total === 50,
    JSON.stringify({ a: aSide.body?.points?.total, b: bSide.body?.points?.total }));

  // ---------------------------------------------------------------- L1: läckage
  const childHome = await childSession.get('/api/home');
  check('barnets hemvy innehåller inga föräldraidentifierare',
    !childHome.text.includes(parentId) && !childHome.text.includes(parentEmail) && !/parent_user_id/.test(childHome.text),
    childHome.text);

  const childProgress = await childSession.get('/api/progress');
  check('barnets utvecklingsvy svarar', childProgress.status === 200, childProgress.text);
  check('utvecklingsvyn lämnar bara elevens kind och id',
    childProgress.body?.learner?.kind === 'child' && childProgress.body?.learner?.id === childA.id
      && Object.keys(childProgress.body?.learner ?? {}).length === 2,
    JSON.stringify(childProgress.body?.learner));
  check('utvecklingsvyn innehåller inga föräldraidentifierare',
    !childProgress.text.includes(parentId) && !childProgress.text.includes(parentEmail) && !/parent_user_id/.test(childProgress.text),
    childProgress.text);

  // Quiz-inlämningen är den andra platsen som tidigare lämnade ut barnraden.
  const content = await childSession.get('/api/content');
  const grade6 = content.body?.grades?.find((g) => Number(g.grade) === 6);
  const subject = grade6?.subjects?.find((s) => s.areaCount > 0) ?? grade6?.subjects?.[0];
  const study = await childSession.get(`/api/study/${subject.id}`);
  const areaKey = (study.body?.areas ?? []).find((a) => a.quizReady)?.key ?? study.body?.areas?.[0]?.key;
  check('testet hittar ett quizbart område för årskurs 6', Boolean(areaKey), study.text);
  const quizStart = await childSession.post('/api/quiz/start', { key: areaKey });
  check('barnet kan starta ett quiz', quizStart.status === 201, quizStart.text);
  if (quizStart.status === 201) {
    const answers = new Array(quizStart.body.total).fill(0);
    const submitted = await childSession.post(`/api/quiz/${quizStart.body.id}/submit`, { answers });
    check('barnets quiz rättas', submitted.status === 200, submitted.text);
    check('quizsvaret lämnar bara elevens kind och id',
      submitted.body?.learner?.kind === 'child' && submitted.body?.learner?.id === childA.id
        && Object.keys(submitted.body?.learner ?? {}).length === 2,
      JSON.stringify(submitted.body?.learner));
    check('quizsvaret innehåller inga föräldraidentifierare',
      !submitted.text.includes(parentId) && !submitted.text.includes(parentEmail) && !/parent_user_id/.test(submitted.text),
      submitted.text);
  }

  // ---------------------------------------------------------------- L2: prov
  const exams = await parentSession.get('/api/exams');
  const examSubjects = (exams.body?.subjects ?? []).filter((s) => (s.chapters ?? []).length);
  let parentExam = null;
  for (const candidate of examSubjects.slice(0, 4)) {
    const started = await parentSession.post('/api/exams', { subject: candidate.id, count: 10, minutes: 25 });
    if (started.status === 201) { parentExam = started.body?.exam; break; }
  }
  check('föräldern kan starta ett prov', Boolean(parentExam?.id), exams.text);
  check('provraden tillhör förälderns learner',
    row("SELECT learner_kind, learner_id FROM exam_attempts WHERE id = ?", parentExam?.id)?.learner_kind === 'user');

  const parentExamAsChild = await childSession.get(`/api/exams/${parentExam.id}`);
  check('barnet kan inte läsa förälderns prov', parentExamAsChild.status === 404, parentExamAsChild.text);
  const parentExamSaveAsChild = await childSession.put(`/api/exams/${parentExam.id}`, { answers: [] });
  check('barnet kan inte spara i förälderns prov', parentExamSaveAsChild.status === 404, parentExamSaveAsChild.text);
  const parentExamSubmitAsChild = await childSession.post(`/api/exams/${parentExam.id}/submit`, { answers: [] });
  check('barnet kan inte lämna in förälderns prov', parentExamSubmitAsChild.status === 404, parentExamSubmitAsChild.text);

  let childExam = null;
  for (const candidate of examSubjects.slice(0, 4)) {
    const started = await childSession.post('/api/exams', { subject: candidate.id, count: 10, minutes: 25 });
    if (started.status === 201) { childExam = started.body?.exam; break; }
  }
  check('barnet kan starta ett eget prov', Boolean(childExam?.id), exams.text);
  check('provraden tillhör barnets learner',
    row("SELECT learner_kind, learner_id FROM exam_attempts WHERE id = ?", childExam?.id)?.learner_kind === 'child');

  const childExamAsParent = await parentSession.get(`/api/exams/${childExam.id}`);
  check('föräldern kan inte läsa barnets prov', childExamAsParent.status === 404, childExamAsParent.text);
  const childExamSaveAsParent = await parentSession.put(`/api/exams/${childExam.id}`, { answers: [] });
  check('föräldern kan inte spara i barnets prov', childExamSaveAsParent.status === 404, childExamSaveAsParent.text);
  const childExamSubmitAsParent = await parentSession.post(`/api/exams/${childExam.id}/submit`, { answers: [] });
  check('föräldern kan inte lämna in barnets prov', childExamSubmitAsParent.status === 404, childExamSubmitAsParent.text);

  const ownExam = await childSession.get(`/api/exams/${childExam.id}`);
  check('barnet kan läsa sitt eget prov', ownExam.status === 200, ownExam.text);
  const ownParentExam = await parentSession.get(`/api/exams/${parentExam.id}`);
  check('föräldern kan läsa sitt eget prov', ownParentExam.status === 200, ownParentExam.text);

  // ---------------------------------------------------------------- L4: årskurs
  const options = await childSession.get('/api/premium/quiz/options?grade=9');
  check('premiumquizets val låses till barnets årskurs',
    options.status === 200 && options.body?.grade === '6' && (options.body?.grades ?? []).every((g) => g.id === '6'),
    options.text);

  const spanishOptions = await childSession.get('/api/premium/quiz/options?grade=9&subject=spanska');
  check('premiumquizets områden håller sig till barnets årskurs',
    spanishOptions.status === 200
      && (spanishOptions.body?.areas ?? []).length > 0
      && (spanishOptions.body.areas ?? []).every((area) => String(area.key).startsWith('grund:g6:')),
    spanishOptions.text);

  const premiumStart = await childSession.post('/api/premium/quiz/start', {
    grade: '9', subject: 'spanska', area: 'alla', tier: 'blandad', count: 10,
  });
  check('barnets premiumquiz startar på barnets årskurs',
    premiumStart.status === 201
      && premiumStart.body?.level === 'Årskurs 6'
      && String(premiumStart.body?.area?.key ?? '').startsWith('grund:g6:'),
    premiumStart.text);

  const childTheory = await childSession.get('/api/study/theory/spanska?level=9');
  check('barnets teorinivå kan inte väljas ovanför årskursen',
    childTheory.status === 200 && childTheory.body?.levelId === 'g6', childTheory.text);
  const parentTheory = await parentSession.get('/api/study/theory/spanska?level=9');
  check('föräldern kan fortfarande välja en högre teorinivå',
    parentTheory.status === 200 && parentTheory.body?.levelId === 'g9', parentTheory.text);

  // Studieämnen med nivåer (moderna språk) får inte heller väljas fritt.
  let leveled = null;
  for (const candidate of grade6?.subjects ?? []) {
    const result = await childSession.get(`/api/study/${candidate.id}`);
    if (result.status === 200 && (result.body?.subject?.levels ?? []).length > 1) {
      leveled = { id: candidate.id, levels: result.body.subject.levels };
      break;
    }
  }
  check('testet hittar ett ämne med nivåer', Boolean(leveled));
  if (leveled) {
    const highest = leveled.levels[leveled.levels.length - 1].id;
    const childStudy = await childSession.get(`/api/study/${leveled.id}?level=${highest}`);
    check('barnets studieämne låses till barnets årskurs',
      childStudy.status === 200 && childStudy.body?.levelId === '6', childStudy.text);
    const parentStudy = await parentSession.get(`/api/study/${leveled.id}?level=${highest}`);
    check('föräldern kan fortfarande välja nivå',
      parentStudy.status === 200 && parentStudy.body?.levelId === String(highest), parentStudy.text);
  }

  const attemptedBefore = row("SELECT COUNT(*) AS n FROM question_attempts WHERE learner_kind = 'child' AND learner_id = ?", childA.id).n;
  const childGymQuiz = await childSession.get('/api/gym/quiz?subject=matematik&level=1&chapter=algebra');
  check('barnet kan inte hämta gymnasiequiz',
    childGymQuiz.status === 403 && childGymQuiz.body?.error?.code === 'CHILD_MODE', childGymQuiz.text);
  const childGymChapter = await childSession.get('/api/gym/chapter?subject=matematik&level=1&chapter=algebra');
  check('barnet kan inte hämta gymnasiekapitel',
    childGymChapter.status === 403 && childGymChapter.body?.error?.code === 'CHILD_MODE', childGymChapter.text);
  const childGymSubmit = await childSession.post('/api/gym/quiz/submit', {
    subject: 'matematik', level: '1', chapter: 'algebra', answers: [],
  });
  check('barnet kan inte lämna in gymnasiequiz',
    childGymSubmit.status === 403 && childGymSubmit.body?.error?.code === 'CHILD_MODE', childGymSubmit.text);
  check('barnets gymnasieförsök skriver inga rader',
    row("SELECT COUNT(*) AS n FROM question_attempts WHERE learner_kind = 'child' AND learner_id = ?", childA.id).n
      === attemptedBefore);

  const parentGymQuiz = await parentSession.get('/api/gym/quiz?subject=matematik&level=1&chapter=finns-inte');
  check('förälderns gymnasierutt fungerar som förut', parentGymQuiz.status === 404, parentGymQuiz.text);
} finally {
  await app.stop();
}

process.exit(summary() ? 1 : 0);
