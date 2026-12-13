// H3.6.61: async scrypt för signup, reset och lösenordsbyte.
//
// Testet körs mot en isolerad datakatalog. Det kontrollerar att inget skrivs
// före hashen är klar, att en dubblett eller ett fel inte lämnar halva rader,
// att reset är atomiskt och engångs, samt att event-loopen svarar under en
// pågående hashning.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { scryptSync } from 'node:crypto';
import { check, summary, startServer } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-async-auth-'));

process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');
delete process.env.REQUIRE_EMAIL_VERIFICATION;
delete process.env.RESEND_API_KEY;
delete process.env.RATE_LIMIT_STORE;
delete process.env.RATE_LIMIT_DISABLED;

const auth = await import('../../server/auth.mjs');
const { db } = await import('../../server/db.mjs');

const PASSWORD = 'Lösenord12345';
const TARGET_PREFIX = 'scrypt$131072$8$1$';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const userCount = (email) => db.prepare('SELECT COUNT(*) AS n FROM users WHERE email = ?').get(email).n;
const profileCount = (userId) => db.prepare('SELECT COUNT(*) AS n FROM profiles WHERE user_id = ?').get(userId).n;
const sessionsFor = (userId) => db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get(userId).n;
const newEmail = () => `async-${crypto.randomUUID()}@example.test`;

async function measureEventLoop(base, action) {
  let signupStatus = 0;
  const request = action().then((result) => { signupStatus = result.status; return result; });
  await sleep(40);
  const tickStart = Date.now();
  const probes = await Promise.all(Array.from({ length: 6 }, () => fetch(`${base}/api/health`).then((response) => {
    if (!response.ok) throw new Error('health misslyckades');
    return Date.now() - tickStart;
  })));
  const result = await request;
  return { status: signupStatus, maxProbe: Math.max(...probes), result };
}

try {
  // ------------------------------------------- async createUser: format
  const email = newEmail();
  const user = await auth.createUser(email, PASSWORD, 'Async Elev');
  const hash = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id).password_hash;
  check('createUser sparar en hash med N=2^17', hash.startsWith(TARGET_PREFIX), hash.slice(0, 30));
  check('createUser skapar användare och profil atomiskt',
    userCount(email) === 1 && profileCount(user.id) === 1);
  check('det nya kontot kan verifiera lösenordet', auth.verifyPassword(PASSWORD, hash) === true);

  // ------------------------------------- två samtidiga registreringar
  const raceEmail = newEmail();
  const results = await Promise.allSettled([
    auth.createUser(raceEmail, PASSWORD, 'Race A'),
    auth.createUser(raceEmail, PASSWORD, 'Race B'),
  ]);
  const fulfilled = results.filter((entry) => entry.status === 'fulfilled');
  const rejected = results.filter((entry) => entry.status === 'rejected');
  check('exakt en av två samtidiga registreringar lyckas', fulfilled.length === 1 && rejected.length === 1,
    JSON.stringify(results.map((entry) => entry.status)));
  check('den andra registreringen får EMAIL_TAKEN', rejected[0]?.reason?.code === 'EMAIL_TAKEN');
  check('dubbletten lämnar exakt en användare och en profil',
    userCount(raceEmail) === 1 && profileCount(fulfilled[0].value.id) === 1);

  // ------------------------------- inget skrivs före hashen är klar
  const beforeHash = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id).password_hash;
  const write = auth.setPassword(user.id, 'NyttLösenord98765');
  const immediately = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id).password_hash;
  check('setPassword skriver inget innan hashen är klar', immediately === beforeHash);
  await write;
  const afterHash = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id).password_hash;
  check('setPassword skriver först efter hashen', afterHash.startsWith(TARGET_PREFIX)
    && auth.verifyPassword('NyttLösenord98765', afterHash) === true);

  // ------------------------------------------ reset: atomiskt, engångs
  const resetUser = await auth.createUser(newEmail(), PASSWORD, 'Reset');
  const oldSession = auth.createSession(resetUser.id);
  const token = auth.createAuthToken(resetUser.id, 'reset', 60);
  const concurrent = await Promise.all([
    auth.resetPasswordWithToken(token, 'ResetLösenord111'),
    auth.resetPasswordWithToken(token, 'ResetLösenord111'),
  ]);
  check('två samtidiga reset med samma token ger en lyckad',
    concurrent.filter((entry) => entry.status === 'ok').length === 1
    && concurrent.filter((entry) => entry.status === 'bad_token').length === 1,
    JSON.stringify(concurrent));
  check('reset token är engångs', (await auth.resetPasswordWithToken(token, 'AnnatLösenord222')).status === 'bad_token');
  const resetHash = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(resetUser.id).password_hash;
  check('reset sparar målparametrar', resetHash.startsWith(TARGET_PREFIX));
  check('reset gör det gamla lösenordet ogiltigt', auth.verifyPassword(PASSWORD, resetHash) === false);
  check('reset gör det nya lösenordet giltigt', auth.verifyPassword('ResetLösenord111', resetHash) === true);
  check('reset tar bort alla sessioner', sessionsFor(resetUser.id) === 0, String(sessionsFor(resetUser.id)));
  check('den gamla sessionen är ogiltig', auth.userFromRequest({ headers: { cookie: `sr_session=${oldSession.token}` } }) === null);

  const expiredUser = await auth.createUser(newEmail(), PASSWORD, 'Expired');
  const expiredToken = auth.createAuthToken(expiredUser.id, 'reset', -1);
  const expiredResult = await auth.resetPasswordWithToken(expiredToken, 'UtgångetLösenord123');
  check('en utgången reset-token avvisas', expiredResult.status === 'bad_token');
  const missingResult = await auth.resetPasswordWithToken('a'.repeat(64), 'SaknasLösenord123');
  check('en okänd reset-token avvisas', missingResult.status === 'bad_token');
  const malformedResult = await auth.resetPasswordWithToken('inte-en-token', 'FelFormatLösenord1');
  check('ett felaktigt tokenformat avvisas', malformedResult.status === 'bad_token');

  const quickStart = process.hrtime.bigint();
  await auth.resetPasswordWithToken(expiredToken, 'UtgångetLösenord123');
  const quickMs = Number(process.hrtime.bigint() - quickStart) / 1e6;
  check('en ogiltig token hash:ar inte lösenordet', quickMs < 100, `${quickMs.toFixed(1)} ms`);

  // -------------------------------------- reset: sessioner och login API
  const server = await startServer({ label: 'async-auth' });
  try {
    const signupEmail = newEmail();
    const signup = await server.client().post('/api/auth/register', {
      email: signupEmail, password: PASSWORD, name: 'API Async',
    });
    check('signup via API lyckas', signup.status === 201, signup.text);
    const signupDb = server.openDb();
    const signupHash = signupDb.prepare('SELECT password_hash FROM users WHERE email = ?').get(signupEmail).password_hash;
    signupDb.close();
    check('signup via API sparar N=2^17', signupHash.startsWith(TARGET_PREFIX));

    const raceSignupEmail = newEmail();
    const [first, second] = await Promise.all([
      server.client().post('/api/auth/register', { email: raceSignupEmail, password: PASSWORD, name: 'API Race 1' }),
      server.client().post('/api/auth/register', { email: raceSignupEmail, password: PASSWORD, name: 'API Race 2' }),
    ]);
    // H3.7.29: båda samtidiga registreringar får samma generiska 201-svar.
    // Den andra skapar inget konto och får aldrig den förstas uppgifter.
    check('samtidig signup via API ger två generiska 201-svar',
      first.status === 201 && second.status === 201
      && first.text === second.text
      && first.body?.user === undefined && second.body?.user === undefined,
      `${first.status}/${second.status} ${first.text} ${second.text}`);
    const raceDb = server.openDb();
    check('API-dubbletten lämnar en användare och en profil',
      raceDb.prepare('SELECT COUNT(*) AS n FROM users WHERE email = ?').get(raceSignupEmail).n === 1
      && raceDb.prepare(`SELECT COUNT(*) AS n FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.email = ?`)
        .get(raceSignupEmail).n === 1);
    raceDb.close();

    // Event-loopen ska svara under signup-hashen.
    const signupMeasure = await measureEventLoop(server.base, () => server.client().post('/api/auth/register', {
      email: newEmail(), password: PASSWORD, name: 'Event Loop',
    }));
    console.log(`     signup: status=${signupMeasure.status} max health-latens=${signupMeasure.maxProbe} ms`);
    check('signup blockerar inte event-loopen', signupMeasure.status === 201 && signupMeasure.maxProbe < 150,
      `status=${signupMeasure.status} maxProbe=${signupMeasure.maxProbe} ms`);

    // Reset via API: sessionen ska dö och gamla lösenordet sluta fungera.
    const resetApiEmail = newEmail();
    const apiClient = server.client();
    const registered = await apiClient.post('/api/auth/register', { email: resetApiEmail, password: PASSWORD, name: 'Reset API' });
    check('reset-testets konto skapades', registered.status === 201, registered.text);
    const loggedIn = await apiClient.post('/api/auth/login', { email: resetApiEmail, password: PASSWORD });
    check('inloggning före reset lyckas', loggedIn.status === 200, loggedIn.text);

    const dbToken = server.openDb();
    const resetUserId = dbToken.prepare('SELECT id FROM users WHERE email = ?').get(resetApiEmail).id;
    const apiToken = crypto.randomBytes(32).toString('hex');
    dbToken.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
      VALUES (?, ?, 'reset', ?, ?, ?)`).run(crypto.randomUUID(), resetUserId,
      crypto.createHash('sha256').update(apiToken).digest('hex'),
      new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString());
    dbToken.close();

    const resetMeasure = await measureEventLoop(server.base, () => server.client().post('/api/auth/reset', {
      token: apiToken, password: 'ResetApiLösenord123',
    }));
    console.log(`     reset: status=${resetMeasure.status} max health-latens=${resetMeasure.maxProbe} ms`);
    check('reset blockerar inte event-loopen', resetMeasure.status === 200 && resetMeasure.maxProbe < 150,
      `status=${resetMeasure.status} maxProbe=${resetMeasure.maxProbe} ms`);

    // /api/auth/me är publik och svarar 200 med user=null; /api/profile kräver
    // en giltig session och är därför det som bevisar att den gamla dog.
    const meAfterReset = await apiClient.get('/api/auth/me');
    const profileAfterReset = await apiClient.get('/api/profile');
    check('sessionen är ogiltig efter reset',
      meAfterReset.body?.user === null && profileAfterReset.status === 401,
      `${meAfterReset.status}/${profileAfterReset.status} ${profileAfterReset.text.slice(0, 80)}`);
    const oldLogin = await server.client().post('/api/auth/login', { email: resetApiEmail, password: PASSWORD });
    check('gamla lösenordet fungerar inte efter reset', oldLogin.status === 401);
    const newLogin = await server.client().post('/api/auth/login', {
      email: resetApiEmail, password: 'ResetApiLösenord123',
    });
    check('nya lösenordet fungerar efter reset', newLogin.status === 200, newLogin.text);
    const reuse = await server.client().post('/api/auth/reset', {
      token: apiToken, password: 'AnnatLösenord12345',
    });
    check('API-reset-token kan inte återanvändas', reuse.status === 400, reuse.text);

    // Känd och okänd adress ska ge identiska 401-svar (ingen uppräkning).
    const knownWrong = await server.client().post('/api/auth/login', { email: resetApiEmail, password: 'FelLösenord12345' });
    const unknownWrong = await server.client().post('/api/auth/login', { email: newEmail(), password: 'FelLösenord12345' });
    check('känd och okänd adress ger samma 401-svar',
      knownWrong.status === 401 && unknownWrong.status === 401 && knownWrong.text === unknownWrong.text,
      `${knownWrong.status}/${unknownWrong.status}`);
  } finally {
    await server.stop();
  }

  // ---------------------------------------- gammalt format fungerar kvar
  const salt = 'c'.repeat(32);
  const legacyHash = `scrypt$16384$8$1$${salt}$${scryptSync(PASSWORD, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString('hex')}`;
  check('äldre hash verifieras fortfarande asynkront', (await auth.verifyPasswordAsync(PASSWORD, legacyHash)) === true);
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
