#!/usr/bin/env node
// Regressionstest för STEG 1: barnläget får bara lämna ut barnets egna
// uppgifter. Förälderns e-post, namn, roll, verifieringsstatus, ordrar,
// fakturainstruktioner och betalningsreferenser får aldrig nå ett barn – varken
// via /api/auth/me, /api/profile, /api/subscription, /api/home eller någon av
// uppladdningsrutterna. Att lämna barnläget kräver förälderns lösenord och är
// spärrat mot upprepade gissningar. Allt körs mot en egen serverprocess med
// tillfällig DATA_DIR; inga riktiga konton eller betalningar används.
import { startServer, check, summary } from '../support/server-harness.mjs';

// En giltig 1×1-PNG. Bildfiler tolkas inte som dokument, så uppladdningen
// behöver ingen dokumenttolkning.
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const app = await startServer({ label: 'barnskydd' });

const readDb = (sql, ...params) => {
  const db = app.openDb();
  try {
    return db.prepare(sql).all(...params);
  } finally {
    db.close();
  }
};

try {
  const parent = app.client();
  const registered = await app.register({ client: parent, name: 'Förälder Ett' });
  check('förälder kan registreras', registered.result.status === 201, registered.result.text);
  const parentEmail = registered.payload.email;
  const parentPassword = registered.payload.password;
  const parentId = registered.result.body?.user?.id;

  const profile = await parent.put('/api/profile', { track: 'grund', scope: '7' });
  check('föräldern kan spara sin årskurs', profile.status === 200, profile.text);

  const uploaded = await parent.post('/api/uploads', { name: 'material.png', mime: 'image/png', data: PNG });
  check('föräldern kan ladda upp material', uploaded.status === 201, uploaded.text);
  const uploadId = uploaded.body?.upload?.id;

  const child = (await parent.post('/api/parent/children', { name: 'Alva', grade: 5 })).body?.child;
  check('föräldern kan skapa en barnprofil', Boolean(child?.id));

  const switched = await parent.post('/api/parent/active-child', { childId: child?.id });
  check('föräldern kan växla till barnläget', switched.status === 200, switched.text);

  // --- GET /api/auth/me ---------------------------------------------------
  const me = await parent.get('/api/auth/me');
  const meJson = JSON.stringify(me.body ?? {});
  check('me svarar i barnläget', me.status === 200 && me.body?.childMode === true, me.text);
  check('me lämnar inte ut förälderns e-post', !meJson.includes(parentEmail), meJson);
  check('me lämnar inte ut förälderns namn', !meJson.includes('Förälder Ett'), meJson);
  check('me lämnar inte ut förälderns id', !meJson.includes(parentId), meJson);
  check('me har ingen e-post på användaren', me.body?.user?.email === undefined, meJson);
  check('me har ingen verifieringsstatus', me.body?.user?.emailVerified === undefined, meJson);
  check('me har ingen aiAllowance för föräldern', me.body?.aiAllowance === undefined, meJson);
  check('me visar barnets identitet',
    me.body?.user?.id === child?.id && me.body?.user?.name === 'Alva', meJson);
  check('me visar barnets profil',
    String(me.body?.profile?.scope) === '5' && me.body?.child?.id === child?.id, meJson);

  // --- GET /api/profile ---------------------------------------------------
  const childProfile = await parent.get('/api/profile');
  const childProfileJson = JSON.stringify(childProfile.body ?? {});
  check('profile svarar i barnläget', childProfile.status === 200, childProfile.text);
  check('profile har barnets årskurs', String(childProfile.body?.profile?.scope) === '5', childProfileJson);
  check('profile lämnar inte ut förälderns e-post', !childProfileJson.includes(parentEmail), childProfileJson);
  check('profile lämnar inte ut förälderns id', !childProfileJson.includes(parentId), childProfileJson);
  check('profile har ingen abonnemangsplan eller slutdatum',
    childProfile.body?.subscription?.plan === undefined && childProfile.body?.subscription?.expiresAt === undefined,
    childProfileJson);

  // --- GET /api/subscription ----------------------------------------------
  const subscription = await parent.get('/api/subscription');
  const subscriptionJson = JSON.stringify(subscription.body ?? {});
  check('subscription nekas i barnläget', subscription.status === 403
    && subscription.body?.error?.code === 'CHILD_MODE', subscription.text);
  check('subscription-svaret innehåller inga betalningsuppgifter',
    !/bankgiro|swish|referens|invoice/i.test(subscriptionJson), subscriptionJson);

  const home = await parent.get('/api/home');
  const homeJson = JSON.stringify(home.body ?? {});
  check('home svarar i barnläget', home.status === 200, home.text);
  check('home lämnar inte ut förälderns e-post eller id',
    !homeJson.includes(parentEmail) && !homeJson.includes(parentId), homeJson);
  check('home lämnar inga abonnemangsdetaljer',
    home.body?.subscription?.plan === undefined && home.body?.subscription?.expiresAt === undefined, homeJson);

  // --- Uppladdningsrutter: alla sex (plus submit) stängs i barnläget -------
  const uploadRoutes = [
    ['GET /api/uploads', () => parent.get('/api/uploads')],
    ['POST /api/uploads', () => parent.post('/api/uploads', { name: 'barn.png', mime: 'image/png', data: PNG })],
    ['GET /api/uploads/:id', () => parent.get(`/api/uploads/${uploadId}`)],
    ['GET /api/uploads/:id/file', () => parent.get(`/api/uploads/${uploadId}/file`)],
    ['DELETE /api/uploads/:id', () => parent.del(`/api/uploads/${uploadId}`)],
    ['POST /api/uploads/:id/questions', () => parent.post(`/api/uploads/${uploadId}/questions`, {})],
    ['POST /api/uploads/:id/questions/:setId/submit', () => parent.post(`/api/uploads/${uploadId}/questions/set-1/submit`, { answers: [] })],
  ];
  for (const [name, call] of uploadRoutes) {
    const result = await call();
    check(`${name} nekas i barnläget`, result.status === 403
      && result.body?.error?.code === 'CHILD_MODE', result.text);
  }

  // AI-chatten får inte bli en omväg till förälderns material.
  const chatWithMaterial = await parent.post('/api/chat', { message: 'Vad står det?', uploadIds: [uploadId] });
  check('barnet kan inte bifoga förälderns material i chatten',
    chatWithMaterial.status === 403 && chatWithMaterial.body?.error?.code === 'CHILD_MODE',
    chatWithMaterial.text);

  const history = await parent.get('/api/chat/history');
  check('chatthistoriken visar inga bilagor i barnläget',
    history.status === 200
      && (history.body?.messages ?? []).every((message) => (message.attachments ?? []).length === 0),
    history.text);

  // --- Elevfunktionerna fungerar fortfarande ------------------------------
  const points = await parent.get('/api/points');
  check('barnet ser sina egna poäng', points.status === 200
    && points.body?.child?.id === child?.id, points.text);
  const parentPage = await parent.get('/api/parent');
  check('barnet når sin egen sida', parentPage.status === 200
    && parentPage.body?.childMode === true, parentPage.text);

  // --- Att lämna barnläget kräver förälderns lösenord ---------------------
  const noPassword = await parent.post('/api/parent/active-child', {});
  check('barnläget kan inte lämnas utan lösenord',
    noPassword.status === 400 && noPassword.body?.error?.code === 'PASSWORD_REQUIRED', noPassword.text);

  const wrongPassword = await parent.post('/api/parent/active-child', { password: 'FelLösenord123' });
  check('fel lösenord nekar växlingen',
    wrongPassword.status === 401 && wrongPassword.body?.error?.code === 'BAD_PASSWORD', wrongPassword.text);

  const stillChild = await parent.get('/api/auth/me');
  check('sessionen är kvar i barnläget efter fel lösenord',
    stillChild.body?.childMode === true && stillChild.body?.user?.email === undefined, stillChild.text);

  const left = await parent.post('/api/parent/active-child', { password: parentPassword });
  check('rätt lösenord lämnar barnläget', left.status === 200 && left.body?.child === null, left.text);

  const parentMe = await parent.get('/api/auth/me');
  check('förälderns e-post syns igen efter växlingen',
    parentMe.body?.user?.email === parentEmail && !parentMe.body?.childMode, parentMe.text);

  // --- Förälderns material är orört efter barnets försök -----------------
  const uploadsAfter = await parent.get('/api/uploads');
  check('förälderns material finns kvar', uploadsAfter.status === 200
    && (uploadsAfter.body?.uploads ?? []).length === 1
    && uploadsAfter.body.uploads[0].id === uploadId, uploadsAfter.text);

  const fileAfter = await fetch(`${app.base}/api/uploads/${uploadId}/file`, { headers: { Cookie: parent.cookie } });
  check('föräldern kan fortfarande hämta filen',
    fileAfter.status === 200 && fileAfter.headers.get('content-type') === 'image/png',
    `${fileAfter.status} ${fileAfter.headers.get('content-type')}`);

  // --- Spärr mot lösenordsgissning vid växling ---------------------------
  const second = app.client();
  const secondRegistered = await app.register({ client: second, name: 'Förälder Två' });
  check('ett andra konto kan registreras', secondRegistered.result.status === 201,
    secondRegistered.result.text);
  const secondChild = (await second.post('/api/parent/children', { name: 'Bo', grade: 4 })).body?.child;
  check('det andra kontot kan skapa en barnprofil', Boolean(secondChild?.id));
  await second.post('/api/parent/active-child', { childId: secondChild?.id });

  let refused = 0;
  for (let i = 0; i < 5; i += 1) {
    const attempt = await second.post('/api/parent/active-child', { password: `Fel${i}Lösenord` });
    if (attempt.status === 401 && attempt.body?.error?.code === 'BAD_PASSWORD') refused += 1;
  }
  check('fem felaktiga lösenord nekas', refused === 5, `nekade ${refused}`);

  const locked = await second.post('/api/parent/active-child', { password: secondRegistered.payload.password });
  check('sjätte försöket spärras även med rätt lösenord',
    locked.status === 429 && locked.body?.error?.code === 'RATE_LIMITED', locked.text);

  const secondMe = await second.get('/api/auth/me');
  check('spärren lämnar kvar sessionen i barnläget',
    secondMe.body?.childMode === true && secondMe.body?.user?.email === undefined, secondMe.text);
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
