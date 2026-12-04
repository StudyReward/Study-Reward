#!/usr/bin/env node
// Regressionstest för M1: quizskrivningarna är atomiska.
//   * fel i question_attempts, question_rewards eller poängliggaren rullar
//     tillbaka hela inlämningen – ingen halv registrering blir kvar,
//   * en lyckad inlämning ger poäng exakt en gång,
//   * samma frågor i ett nytt quizförsök ger inga nya poäng,
//   * både barn och vuxen följer samma regler.
// Allt körs mot en egen serverprocess med tillfällig DATA_DIR i TMPDIR.
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const app = await startServer({ label: 'quiz-atomisk' });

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

const attemptsFor = (kind, id) => row(
  'SELECT COUNT(*) AS n FROM question_attempts WHERE learner_kind = ? AND learner_id = ?', kind, id).n;
const rewardsFor = (kind, id) => row(
  'SELECT COUNT(*) AS n FROM question_rewards WHERE learner_kind = ? AND learner_id = ?', kind, id).n;
const childPointsFor = (id) => row(
  'SELECT COUNT(*) AS n FROM child_points_ledger WHERE child_id = ?', id).n;
const adultLedgerFor = (id) => row(
  "SELECT COUNT(*) AS n FROM points_ledger WHERE user_id = ? AND dedupe_key LIKE 'q:%'", id).n;
const submittedAt = (quizId) => row('SELECT submitted_at FROM quiz_attempts WHERE id = ?', quizId)?.submitted_at ?? null;

const questionsOf = (quizId) => JSON.parse(row('SELECT questions FROM quiz_attempts WHERE id = ?', quizId).questions);
const answersFor = (questions) => questions.map((question) => question.correctIndex);

/** Kör en SQL-sats som ska avvisas av testets trigger. */
const abortingTrigger = (name, table, action = 'INSERT') => exec(
  `CREATE TRIGGER ${name} BEFORE ${action} ON ${table}
   BEGIN SELECT RAISE(ABORT, 'test: avbryt ${table}'); END`);
const dropTrigger = (name) => exec(`DROP TRIGGER ${name}`);

/** Skapar en quizrad med exakt samma frågor, för att pröva dubblettpoäng. */
const repeatQuiz = ({ id, userId, areaKey, subjectId, questions, kind, learnerId, grade }) => exec(
  `INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, total, created_at, learner_kind, learner_id, grade)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  id, userId, areaKey, subjectId, JSON.stringify(questions), questions.length, iso(), kind, learnerId, grade,
);

try {
  // ---------------------------------------------------------------- uppsättning
  const parentSession = app.client();
  const registered = await app.register({ client: parentSession, name: 'Quiz Förälder', password: PASSWORD });
  check('föräldern kan registreras', registered.result.status === 201, registered.result.text);
  const parentId = registered.result.body?.user?.id;
  check('föräldern kan spara årskurs 6',
    (await parentSession.put('/api/profile', { track: 'grund', scope: '6' })).status === 200);

  const child = (await parentSession.post('/api/parent/children', { name: 'Alva', grade: 6 })).body?.child;
  check('en barnprofil skapas', Boolean(child?.id));

  const childSession = app.client();
  await childSession.post('/api/auth/login', { email: registered.payload.email, password: PASSWORD });
  check('föräldern kan växla till barnet',
    (await childSession.post('/api/parent/active-child', { childId: child.id })).status === 200);

  const content = await parentSession.get('/api/content');
  const grade6 = content.body?.grades?.find((g) => Number(g.grade) === 6);
  const subject = grade6?.subjects?.find((s) => s.areaCount > 0) ?? grade6?.subjects?.[0];
  const study = await parentSession.get(`/api/study/${subject.id}`);
  const areaKey = (study.body?.areas ?? []).find((area) => area.quizReady)?.key ?? study.body?.areas?.[0]?.key;
  check('testet hittar ett quizbart område', Boolean(areaKey), study.text);

  // ------------------------------------------------------- barn: fel i försöket
  const childQuiz = await childSession.post('/api/quiz/start', { key: areaKey });
  check('barnet kan starta ett quiz', childQuiz.status === 201, childQuiz.text);
  const childQuizId = childQuiz.body?.id;
  const childQuestions = questionsOf(childQuizId);
  const childAnswers = answersFor(childQuestions);

  abortingTrigger('abort_attempts', 'question_attempts');
  const failedFirst = await childSession.post(`/api/quiz/${childQuizId}/submit`, { answers: childAnswers });
  dropTrigger('abort_attempts');
  check('fel i den första skrivningen ger ett serverfel', failedFirst.status === 500, failedFirst.text);
  check('inga försök sparas efter felet', attemptsFor('child', child.id) === 0, String(attemptsFor('child', child.id)));
  check('inga belöningar sparas efter felet', rewardsFor('child', child.id) === 0);
  check('inga poäng sparas efter felet', childPointsFor(child.id) === 0);
  check('quizet är fortfarande inte inlämnat', submittedAt(childQuizId) === null);

  // ------------------------------------------------------ barn: fel i belöningen
  abortingTrigger('abort_rewards', 'question_rewards');
  const failedSecond = await childSession.post(`/api/quiz/${childQuizId}/submit`, { answers: childAnswers });
  dropTrigger('abort_rewards');
  check('fel i den andra skrivningen ger ett serverfel', failedSecond.status === 500, failedSecond.text);
  check('försöken rullas tillbaka när belöningen misslyckas', attemptsFor('child', child.id) === 0);
  check('belöningarna rullas tillbaka', rewardsFor('child', child.id) === 0);
  check('poängen rullas tillbaka', childPointsFor(child.id) === 0);
  check('quizet är fortfarande inte inlämnat efter andra felet', submittedAt(childQuizId) === null);

  // --------------------------------------------------------- barn: fel i poängen
  abortingTrigger('abort_points', 'child_points_ledger');
  const failedThird = await childSession.post(`/api/quiz/${childQuizId}/submit`, { answers: childAnswers });
  dropTrigger('abort_points');
  check('fel i poängskrivningen ger ett serverfel', failedThird.status === 500, failedThird.text);
  check('försöken rullas tillbaka när poängen misslyckas', attemptsFor('child', child.id) === 0);
  check('belöningarna rullas tillbaka när poängen misslyckas', rewardsFor('child', child.id) === 0);
  check('inga poäng sparas när poängskrivningen misslyckas', childPointsFor(child.id) === 0);
  check('quizet är fortfarande inte inlämnat efter tredje felet', submittedAt(childQuizId) === null);

  // -------------------------------------------------------- barn: lyckad inlämning
  const childOk = await childSession.post(`/api/quiz/${childQuizId}/submit`, { answers: childAnswers });
  check('quizet kan lämnas in när alla skrivningar fungerar', childOk.status === 200, childOk.text);
  const childPoints = childOk.body?.result?.pointsAwarded ?? 0;
  check('rätt svar ger poäng', childPoints > 0, String(childPoints));
  check('alla frågor registreras', attemptsFor('child', child.id) === childQuestions.length,
    `${attemptsFor('child', child.id)} av ${childQuestions.length}`);
  check('en belöning per fråga registreras', rewardsFor('child', child.id) === childQuestions.length);
  check('en poängrad per fråga registreras', childPointsFor(child.id) === childQuestions.length);
  check('saldot stämmer med poängen', childOk.body?.balance === childPoints,
    JSON.stringify({ balance: childOk.body?.balance, points: childPoints }));

  const childAgain = await childSession.post(`/api/quiz/${childQuizId}/submit`, { answers: childAnswers });
  check('en andra inlämning av samma quiz nekas', childAgain.status === 409, childAgain.text);

  repeatQuiz({
    id: 'repeat-child', userId: parentId, areaKey, subjectId: subject.id,
    questions: childQuestions, kind: 'child', learnerId: child.id, grade: '6',
  });
  const repeatChild = await childSession.post('/api/quiz/repeat-child/submit', { answers: childAnswers });
  check('samma frågor i ett nytt quiz ger inga nya poäng',
    repeatChild.status === 200 && repeatChild.body?.result?.pointsAwarded === 0, repeatChild.text);
  check('inga extra försök sparas för dubbletten',
    attemptsFor('child', child.id) === childQuestions.length * 2, String(attemptsFor('child', child.id)));
  check('inga extra belöningar sparas för dubbletten', rewardsFor('child', child.id) === childQuestions.length);
  check('inga extra poäng sparas för dubbletten', childPointsFor(child.id) === childQuestions.length);

  // -------------------------------------------------------------- vuxen: poängfel
  const adultQuiz = await parentSession.post('/api/quiz/start', { key: areaKey });
  check('föräldern kan starta ett quiz', adultQuiz.status === 201, adultQuiz.text);
  const adultQuizId = adultQuiz.body?.id;
  const adultQuestions = questionsOf(adultQuizId);
  const adultAnswers = answersFor(adultQuestions);

  abortingTrigger('abort_adult_points', 'points_ledger');
  const adultFailed = await parentSession.post(`/api/quiz/${adultQuizId}/submit`, { answers: adultAnswers });
  dropTrigger('abort_adult_points');
  check('fel i den vuxnes poängskrivning ger ett serverfel', adultFailed.status === 500, adultFailed.text);
  check('den vuxnes försök rullas tillbaka', attemptsFor('user', parentId) === 0,
    String(attemptsFor('user', parentId)));
  check('den vuxnes belöningar rullas tillbaka', rewardsFor('user', parentId) === 0);
  check('den vuxnes poäng rullas tillbaka', adultLedgerFor(parentId) === 0);
  check('den vuxnes quiz är fortfarande inte inlämnat', submittedAt(adultQuizId) === null);

  const adultOk = await parentSession.post(`/api/quiz/${adultQuizId}/submit`, { answers: adultAnswers });
  check('den vuxne kan lämna in quizet', adultOk.status === 200, adultOk.text);
  const adultPoints = adultOk.body?.result?.pointsAwarded ?? 0;
  check('den vuxne får poäng', adultPoints > 0, String(adultPoints));
  check('den vuxnes alla frågor registreras', attemptsFor('user', parentId) === adultQuestions.length);
  check('den vuxne får en belöning per fråga', rewardsFor('user', parentId) === adultQuestions.length);
  check('den vuxne får en poängrad per fråga', adultLedgerFor(parentId) === adultQuestions.length);

  repeatQuiz({
    id: 'repeat-adult', userId: parentId, areaKey, subjectId: subject.id,
    questions: adultQuestions, kind: 'user', learnerId: parentId, grade: '6',
  });
  const repeatAdult = await parentSession.post('/api/quiz/repeat-adult/submit', { answers: adultAnswers });
  check('den vuxne får inga nya poäng för samma frågor',
    repeatAdult.status === 200 && repeatAdult.body?.result?.pointsAwarded === 0, repeatAdult.text);
  check('den vuxnes poängrad ändras inte av dubbletten', adultLedgerFor(parentId) === adultQuestions.length);
} finally {
  await app.stop();
}

process.exit(summary() ? 1 : 0);
