#!/usr/bin/env node
// Registrering: kontotyp (Elev/Förälder) och årskurs 1–9 samt Gy 1–3.
// Testet kör mot en tillfällig datakatalog och rör aldrig riktiga konton.
//
// H3.7.29: registreringssvaret är generiskt och innehåller ingen kontodata.
// Testet läser därför profilen via /api/profile och databasen i stället.
import { startServer, check, summary } from '../support/server-harness.mjs';

const app = await startServer({ label: 'registration', env: { RATE_LIMIT_DISABLED: '1' } });
const PASSWORD = 'Lösenord12345';

const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};

let counter = 0;
const register = async (body) => {
  counter += 1;
  const email = `reg-${counter}@example.test`;
  const api = app.client();
  const result = await api.post('/api/auth/register', {
    email,
    password: PASSWORD,
    name: `Konto ${counter}`,
    ...body,
  });
  return { api, email, result };
};

try {
  // --------------------------------------------------------------- förälder
  const parent = await register({ accountType: 'parent' });
  check('förälder: kontot skapas utan årskurs', parent.result.status === 201, parent.result.text);
  check('förälder: svaret är generiskt', parent.result.body?.ok === true
    && parent.result.body?.user === undefined && parent.result.body?.profile === undefined,
  parent.result.text);
  const parentProfile = await parent.api.get('/api/profile');
  check('förälder: profilen har kontotypen parent', parentProfile.body?.profile?.accountType === 'parent',
    parentProfile.text);
  check('förälder: ingen elevårskurs krävs', parentProfile.body?.profile?.track === 'grund'
    && parentProfile.body?.profile?.scope === '7');

  const parentMe = app.client();
  const parentLogin = await parentMe.post('/api/auth/login', {
    email: parent.email, password: PASSWORD,
  });
  check('förälder: kan logga in', parentLogin.status === 200 && parentLogin.body.profile.accountType === 'parent');
  const parentProfileAgain = await parentMe.get('/api/profile');
  check('förälder: /api/profile behåller kontotypen', parentProfileAgain.body.profile.accountType === 'parent');
  check('förälder: databasen sparar account_type',
    one('SELECT p.account_type FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.email = ?',
      parent.email)?.account_type === 'parent');

  // ------------------------------------------------------- elev, grundskola
  const grund = await register({ accountType: 'student', track: 'grund', scope: '9' });
  const grundProfile = await grund.api.get('/api/profile');
  check('elev: grundskoleår sparas', grund.result.status === 201 && grundProfile.body.profile.track === 'grund'
    && grundProfile.body.profile.scope === '9', grund.result.text);
  check('elev: kontotypen är student', grundProfile.body.profile.accountType === 'student');

  const defaultGrund = await register({});
  const defaultProfile = await defaultGrund.api.get('/api/profile');
  check('elev: standard är årskurs 7 och student', defaultGrund.result.status === 201
    && defaultProfile.body.profile.scope === '7' && defaultProfile.body.profile.accountType === 'student');

  // --------------------------------------------------------- elev, gymnasiet
  const gym = await register({ accountType: 'student', track: 'gym', year: 'GY2' });
  const gymProfile = await gym.api.get('/api/profile');
  check('gymnasium: Gy 2 kan väljas vid registrering', gym.result.status === 201
    && gymProfile.body.profile.track === 'gym' && gymProfile.body.profile.scope === 'GY2', gym.result.text);
  check('gymnasium: programmet är ännu inte valt', gymProfile.body.profile.program === null);
  check('gymnasium: databasen sparar studieåret',
    one('SELECT p.study_year, p.track FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.email = ?',
      gym.email)?.study_year === 'GY2');

  const gymApi = app.client();
  await gymApi.post('/api/auth/login', { email: gym.email, password: PASSWORD });
  const gymProfileAfterLogin = await gymApi.get('/api/profile');
  check('gymnasium: profilen faller inte tillbaka till grundskolan',
    gymProfileAfterLogin.body.profile.track === 'gym' && gymProfileAfterLogin.body.profile.scope === 'GY2',
    JSON.stringify(gymProfileAfterLogin.body.profile));
  const gymSelection = await gymApi.get('/api/gym/selection');
  check('gymnasium: programväljaren kan öppnas utan program', gymSelection.status === 200
    && gymSelection.body.year === 'GY2', gymSelection.text);

  const switched = await gymApi.put('/api/profile', { track: 'grund', scope: '8' });
  check('gymnasium: nivåbyte bevarar kontotypen', switched.status === 200
    && switched.body.profile.track === 'grund' && switched.body.profile.accountType === 'student');

  // ------------------------------------------------------------- validering
  const badYear = await register({ track: 'gym', year: 'GY4' });
  check('validering: ogiltigt gymnasieår avvisas', badYear.result.status === 400
    && badYear.result.body.error.code === 'BAD_YEAR', badYear.result.text);

  const badType = await register({ accountType: 'teacher' });
  check('validering: okänd kontotyp avvisas', badType.result.status === 400
    && badType.result.body.error.code === 'BAD_ACCOUNT_TYPE', badType.result.text);

  const badScope = await register({ track: 'grund', scope: '10' });
  check('validering: årskurs 10 avvisas', badScope.result.status === 400
    && badScope.result.body.error.code === 'BAD_SCOPE', badScope.result.text);

  // En förälder ska inte kunna råka få en gymnasieprofil via payloaden.
  const parentWithYear = await register({ accountType: 'parent', track: 'gym', year: 'GY3' });
  const parentWithYearProfile = await parentWithYear.api.get('/api/profile');
  check('förälder: skolval ignoreras', parentWithYear.result.status === 201
    && parentWithYearProfile.body.profile.accountType === 'parent'
    && parentWithYearProfile.body.profile.track === 'grund'
    && parentWithYearProfile.body.profile.scope === '7');
} finally {
  await app.stop();
}

process.exitCode = summary();
