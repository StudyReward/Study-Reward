#!/usr/bin/env node
// Regressionstest för H1: barnläget ärver förälderns session. Det får aldrig
// kunna radera eller ändra föräldrakontot, men ska kunna använda appen som elev:
// se sina egna poäng och belöningar, göra quiz och begära belöningar. Svaret från
// /api/parent får bara innehålla det aktiva barnet – aldrig syskon eller andra
// konton. Två konton och två barnprofiler används, mot en egen serverprocess med
// tillfällig DATA_DIR.
import { startServer, check, summary } from '../support/server-harness.mjs';

const { getSubjects, getAreas } = await import('../../content/catalog.mjs');
const { areaQuizQuestions } = await import('../../content/quiz-grund.mjs');

const app = await startServer({ label: 'h1' });

try {
  // Ett quizområde i årskurs 5 med färdig frågebank, så quizflödet kan köras.
  const subject = getSubjects('grund', '5')[0];
  const areas = getAreas('grund', '5', subject?.id) ?? [];
  let area = null;
  let bank = [];
  for (const candidate of areas) {
    const quiz = areaQuizQuestions(candidate.key, 'grund');
    if (quiz && quiz.questions.length >= 10) {
      area = candidate;
      bank = quiz.questions;
      break;
    }
  }
  check('hittar ett quizområde i årskurs 5', Boolean(area),
    `ämne ${subject?.id}: ${areas.length} områden, ${areas.map((a) => a.key).slice(0, 3).join(', ')}`);

  const parent = app.client();
  const registered = await app.register({ client: parent, name: 'Förälder Ett' });
  check('förälder kan registreras', registered.result.status === 201, registered.result.text);
  const password = registered.payload.password;

  const profileBefore = await parent.put('/api/profile', { track: 'grund', scope: '7' });
  check('föräldern kan spara sin årskurs',
    profileBefore.status === 200 && String(profileBefore.body?.profile?.scope) === '7', profileBefore.text);

  const childA = (await parent.post('/api/parent/children', { name: 'Barnet', grade: 5 })).body?.child;
  const childB = (await parent.post('/api/parent/children', { name: 'Syskons', grade: 5 })).body?.child;
  check('föräldern kan skapa två barnprofiler', Boolean(childA?.id && childB?.id));

  const rewardA = (await parent.post('/api/parent/rewards', {
    childId: childA?.id, name: 'Glass', description: 'En glass efter quizen', pointsCost: 1,
  })).body?.reward;
  const rewardB = (await parent.post('/api/parent/rewards', {
    childId: childB?.id, name: 'Syskons film', description: 'Film för syskonet', pointsCost: 1,
  })).body?.reward;
  check('föräldern kan skapa belöningar', Boolean(rewardA?.id && rewardB?.id));

  const switched = await parent.post('/api/parent/active-child', { childId: childA?.id });
  check('föräldern kan växla till barnläget', switched.status === 200, switched.text);

  // --- Barnets egen sida är tillgänglig och begränsad ---------------------
  const overview = await parent.get('/api/parent');
  check('barnläget når sin egen sida (GET /api/parent)', overview.status === 200, overview.text);
  check('svaret är i barnläge med rätt aktivt barn',
    overview.body?.childMode === true && overview.body?.activeChild?.id === childA?.id, overview.text);
  check('endast det aktiva barnet listas',
    (overview.body?.children ?? []).length === 1 && overview.body.children[0].id === childA?.id);
  check('endast barnets egna belöningar listas',
    (overview.body?.rewards ?? []).length === 1 && overview.body.rewards[0].id === rewardA?.id);

  const overviewJson = JSON.stringify(overview.body);
  check('syskonets id och namn läcker inte',
    !overviewJson.includes(childB?.id) && !overviewJson.includes('Syskons'));
  check('syskonets belöning läcker inte',
    !overviewJson.includes(rewardB?.id) && !overviewJson.includes('Syskons film'));

  const pointsBefore = await parent.get('/api/points');
  check('barnets poäng är noll innan quizet',
    pointsBefore.status === 200 && pointsBefore.body?.total === 0 && pointsBefore.body?.child?.id === childA?.id,
    pointsBefore.text);

  // --- Barnet kan göra quiz och får poäng enligt reglerna ----------------
  const started = await parent.post('/api/quiz/start', { key: area?.key, tier: 'grund' });
  check('barnet kan starta ett quiz',
    started.status === 201 && (started.body?.questions ?? []).length === 10, started.text);

  const correctById = new Map(bank.map((question) => [question.id, question.correctIndex]));
  const questions = started.body?.questions ?? [];
  check('frågorna kommer från den kända frågebanken',
    questions.every((question) => correctById.has(question.id)),
    JSON.stringify(questions.map((question) => question.id).slice(0, 4)));

  const submitted = await parent.post(`/api/quiz/${started.body?.id}/submit`, {
    answers: questions.map((question) => correctById.get(question.id) ?? 0),
  });
  check('quizet rättas med alla rätt',
    submitted.status === 200 && submitted.body?.result?.correct === 10 && submitted.body?.result?.total === 10,
    submitted.text);
  const earned = submitted.body?.result?.pointsAwarded ?? 0;
  check('barnet får poäng för rätta svar',
    earned > 0 && submitted.body?.balance === earned,
    JSON.stringify({ earned, balance: submitted.body?.balance }));

  const pointsAfter = await parent.get('/api/points');
  check('poängen syns på barnets konto',
    pointsAfter.body?.total === earned && pointsAfter.body?.child?.id === childA?.id, pointsAfter.text);

  const replay = await parent.post('/api/quiz/start', { key: area?.key, tier: 'grund' });
  const replayed = await parent.post(`/api/quiz/${replay.body?.id}/submit`, {
    answers: (replay.body?.questions ?? []).map((question) => correctById.get(question.id) ?? 0),
  });
  check('samma frågor ger inga dubbla poäng', replayed.body?.result?.pointsAwarded === 0, replayed.text);
  const pointsAfterReplay = await parent.get('/api/points');
  check('poängen är oförändrade efter omspel', pointsAfterReplay.body?.total === earned, pointsAfterReplay.text);

  // --- Barnet kan begära en belöning -------------------------------------
  const requested = await parent.post('/api/parent/requests', { rewardId: rewardA?.id });
  check('barnet kan begära en belöning',
    requested.status === 201 && requested.body?.request?.status === 'pending', requested.text);

  const overviewAfter = await parent.get('/api/parent');
  const pending = (overviewAfter.body?.requests ?? []).find((request) => request.rewardId === rewardA?.id);
  check('begäran syns hos barnet som väntande',
    pending?.status === 'pending' && pending?.childId === childA?.id, overviewAfter.text);
  check('endast barnets egna begäranden visas',
    (overviewAfter.body?.requests ?? []).every((request) => request.childId === childA?.id));

  // --- Känsliga föräldraåtgärder nekas fortfarande i barnläget -----------
  const deleteAsChild = await parent.del('/api/auth/account', { password });
  check('barnläget kan inte radera föräldrakontot',
    deleteAsChild.status === 403 && deleteAsChild.body?.error?.code === 'CHILD_MODE', deleteAsChild.text);

  const profileAsChild = await parent.put('/api/profile', { track: 'grund', scope: '9' });
  check('barnläget kan inte ändra förälderns profil', profileAsChild.status === 403, profileAsChild.text);

  const gymAsChild = await parent.put('/api/gym/selection', { program: 'NA', year: 'GY1' });
  check('barnläget kan inte ändra förälderns gymnasiestudier', gymAsChild.status === 403, gymAsChild.text);

  const renameChild = await parent.put(`/api/parent/children/${childA?.id}`, { name: 'Nytt namn', grade: 6 });
  check('barnläget kan inte ändra barnprofiler', renameChild.status === 403, renameChild.text);

  const removeChild = await parent.del(`/api/parent/children/${childA?.id}`);
  check('barnläget kan inte radera barnprofiler', removeChild.status === 403, removeChild.text);

  const rewardAsChild = await parent.post('/api/parent/rewards', {
    childId: childA?.id, name: 'Egen belöning', description: 'Försök', pointsCost: 1,
  });
  check('barnläget kan inte skapa belöningar', rewardAsChild.status === 403, rewardAsChild.text);

  const checkout = await parent.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  check('barnläget kan inte starta ett köp', checkout.status === 403, checkout.text);

  const orders = await parent.get('/api/subscription/orders');
  check('barnläget kan inte läsa förälderns ordrar', orders.status === 403, orders.text);

  const admin = await parent.get('/api/admin/orders');
  check('barnläget kan inte nå admin-endpoints', admin.status === 403, admin.text);

  const meAfterAttacks = await parent.get('/api/auth/me');
  check('förälderns session fungerar efter nekade åtgärder', meAfterAttacks.status === 200, meAfterAttacks.text);

  // --- Tillbaka i föräldraläget är kontot orört och poängen separerade ---
  const switchedBack = await parent.post('/api/parent/active-child', { childId: null, password });
  check('föräldern kan växla tillbaka', switchedBack.status === 200, switchedBack.text);

  const profileAfter = await parent.get('/api/profile');
  check('förälderns årskurs är oförändrad', String(profileAfter.body?.profile?.scope) === '7', profileAfter.text);

  const parentPoints = await parent.get('/api/points');
  check('barnets poäng påverkar inte förälderns konto',
    parentPoints.body?.total === 0 && !parentPoints.body?.child, parentPoints.text);

  // --- Radering kräver lösenordet igen ------------------------------------
  const noPassword = await parent.del('/api/auth/account');
  check('radering utan lösenord avvisas',
    noPassword.status === 400 && noPassword.body?.error?.code === 'PASSWORD_REQUIRED', noPassword.text);

  const wrongPassword = await parent.del('/api/auth/account', { password: 'FelLösenord123' });
  check('radering med fel lösenord avvisas',
    wrongPassword.status === 401 && wrongPassword.body?.error?.code === 'BAD_PASSWORD', wrongPassword.text);

  const stillThere = await parent.get('/api/auth/me');
  check('kontot finns kvar efter nekade raderingsförsök', stillThere.status === 200, stillThere.text);

  const childrenStillThere = await parent.get('/api/parent');
  check('barnprofilerna finns kvar',
    (childrenStillThere.body?.children ?? []).length === 2, childrenStillThere.text);

  // --- Ett annat konto kan inte ta över barnprofilen ----------------------
  const other = app.client();
  const otherRegistered = await app.register({ client: other, name: 'Förälder Två' });
  check('ett andra konto kan registreras', otherRegistered.result.status === 201, otherRegistered.result.text);

  const hijack = await other.post('/api/parent/active-child', { childId: childA?.id });
  check('ett annat konto kan inte växla till barnprofilen', hijack.status === 404, hijack.text);
  const otherProfile = await other.put('/api/profile', { track: 'grund', scope: '6' });
  check('det andra kontot är kvar i föräldraläget', otherProfile.status === 200, otherProfile.text);

  // --- Föräldern kan radera sitt eget konto med lösenord ------------------
  const deleted = await parent.del('/api/auth/account', { password });
  check('radering med rätt lösenord lyckas', deleted.status === 200 && deleted.body?.ok === true, deleted.text);

  const afterDelete = await parent.get('/api/auth/me');
  check('sessionen är borta efter raderingen',
    afterDelete.status === 200 && afterDelete.body?.user === null, afterDelete.text);
  const homeAfterDelete = await parent.get('/api/home');
  check('skyddade anrop nekas efter raderingen', homeAfterDelete.status === 401, homeAfterDelete.text);

  const db = app.openDb();
  try {
    const users = db.prepare('SELECT COUNT(*) AS n FROM users WHERE email = ?').get(registered.payload.email).n;
    const children = db.prepare('SELECT COUNT(*) AS n FROM children WHERE parent_user_id IN (SELECT id FROM users)').get().n;
    check('kontot är borta ur databasen', users === 0);
    check('barnprofilerna raderades med kontot', children === 0);
  } finally {
    db.close();
  }
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
