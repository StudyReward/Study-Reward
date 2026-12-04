#!/usr/bin/env node
// Registrering: kontotyp (Elev/Förälder) och årskurs 1–9 samt Gy 1–3.
// Testet kör mot en tillfällig datakatalog och rör aldrig riktiga konton.
import { startServer, check, summary } from '../support/server-harness.mjs';

const app = await startServer({ label: 'registration', env: { RATE_LIMIT_DISABLED: '1' } });
const PASSWORD = 'Lösenord12345';

const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};

let counter = 0;
const register = (body) => {
  counter += 1;
  const api = app.client();
  return api.post('/api/auth/register', {
    email: `reg-${counter}@example.test`,
    password: PASSWORD,
    name: `Konto ${counter}`,
    ...body,
  });
};

try {
  // --------------------------------------------------------------- förälder
  const parent = await register({ accountType: 'parent' });
  check('förälder: kontot skapas utan årskurs', parent.status === 201, parent.text);
  check('förälder: profilen har kontotypen parent', parent.body?.profile?.accountType === 'parent',
    JSON.stringify(parent.body?.profile));
  check('förälder: ingen elevårskurs krävs', parent.body?.profile?.track === 'grund'
    && parent.body?.profile?.scope === '7');

  const parentMe = await app.client();
  const parentLogin = await parentMe.post('/api/auth/login', {
    email: parent.body.user.email, password: PASSWORD,
  });
  check('förälder: kan logga in', parentLogin.status === 200 && parentLogin.body.profile.accountType === 'parent');
  const parentProfile = await parentMe.get('/api/profile');
  check('förälder: /api/profile behåller kontotypen', parentProfile.body.profile.accountType === 'parent');
  check('förälder: databasen sparar account_type',
    one('SELECT p.account_type FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.email = ?',
      parent.body.user.email)?.account_type === 'parent');

  // ------------------------------------------------------- elev, grundskola
  const grund = await register({ accountType: 'student', track: 'grund', scope: '9' });
  check('elev: grundskoleår sparas', grund.status === 201 && grund.body.profile.track === 'grund'
    && grund.body.profile.scope === '9', grund.text);
  check('elev: kontotypen är student', grund.body.profile.accountType === 'student');

  const defaultGrund = await register({});
  check('elev: standard är årskurs 7 och student', defaultGrund.status === 201
    && defaultGrund.body.profile.scope === '7' && defaultGrund.body.profile.accountType === 'student');

  // --------------------------------------------------------- elev, gymnasiet
  const gym = await register({ accountType: 'student', track: 'gym', year: 'GY2' });
  check('gymnasium: Gy 2 kan väljas vid registrering', gym.status === 201
    && gym.body.profile.track === 'gym' && gym.body.profile.scope === 'GY2', gym.text);
  check('gymnasium: programmet är ännu inte valt', gym.body.profile.program === null);
  check('gymnasium: databasen sparar studieåret',
    one('SELECT p.study_year, p.track FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.email = ?',
      gym.body.user.email)?.study_year === 'GY2');

  const gymApi = app.client();
  await gymApi.post('/api/auth/login', { email: gym.body.user.email, password: PASSWORD });
  const gymProfile = await gymApi.get('/api/profile');
  check('gymnasium: profilen faller inte tillbaka till grundskolan',
    gymProfile.body.profile.track === 'gym' && gymProfile.body.profile.scope === 'GY2',
    JSON.stringify(gymProfile.body.profile));
  const gymSelection = await gymApi.get('/api/gym/selection');
  check('gymnasium: programväljaren kan öppnas utan program', gymSelection.status === 200
    && gymSelection.body.year === 'GY2', gymSelection.text);

  const switched = await gymApi.put('/api/profile', { track: 'grund', scope: '8' });
  check('gymnasium: nivåbyte bevarar kontotypen', switched.status === 200
    && switched.body.profile.track === 'grund' && switched.body.profile.accountType === 'student');

  // ------------------------------------------------------------- validering
  const badYear = await register({ track: 'gym', year: 'GY4' });
  check('validering: ogiltigt gymnasieår avvisas', badYear.status === 400 && badYear.body.error.code === 'BAD_YEAR', badYear.text);

  const badType = await register({ accountType: 'teacher' });
  check('validering: okänd kontotyp avvisas', badType.status === 400 && badType.body.error.code === 'BAD_ACCOUNT_TYPE', badType.text);

  const badScope = await register({ track: 'grund', scope: '10' });
  check('validering: årskurs 10 avvisas', badScope.status === 400 && badScope.body.error.code === 'BAD_SCOPE', badScope.text);

  // En förälder ska inte kunna råka få en gymnasieprofil via payloaden.
  const parentWithYear = await register({ accountType: 'parent', track: 'gym', year: 'GY3' });
  check('förälder: skolval ignoreras', parentWithYear.status === 201
    && parentWithYear.body.profile.accountType === 'parent'
    && parentWithYear.body.profile.track === 'grund'
    && parentWithYear.body.profile.scope === '7');
} finally {
  await app.stop();
}

process.exitCode = summary();
