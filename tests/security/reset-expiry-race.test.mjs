// H3.6.65: deterministiskt test av reset-token som går ut under den
// asynkrona scrypt-beräkningen.
//
// Testet använder en kontrollerad klocka (now) och en hash-funktion som startar
// den riktiga asynkrona scrypt-beräkningen men väntar med att lämna resultatet
// tills testet har flyttat klockan förbi tokenens utgång. Ingen produktionsväg
// har en testbrytare: resetPasswordWithToken använder alltid nowIso och
// hashPasswordAsync när inga beroenden skickas in.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

import { check, summary } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-reset-expiry-'));

process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');
delete process.env.RATE_LIMIT_STORE;
delete process.env.RATE_LIMIT_DISABLED;
delete process.env.REQUIRE_EMAIL_VERIFICATION;
delete process.env.RESEND_API_KEY;

const auth = await import('../../server/auth.mjs');
const { db } = await import('../../server/db.mjs');

const PASSWORD = 'Lösenord12345';
const NEW_PASSWORD = 'NyttLösenord98765';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const userHash = (id) => db.prepare('SELECT password_hash FROM users WHERE id = ?').get(id)?.password_hash ?? null;
const sessionCount = (id) => db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get(id).n;
const tokenRow = (token) => db.prepare('SELECT used_at, expires_at FROM auth_tokens WHERE token_hash = ?')
  .get(crypto.createHash('sha256').update(token).digest('hex')) ?? null;
const newEmail = () => `expiry-${crypto.randomUUID()}@example.test`;

const integrity = () => db.prepare('PRAGMA integrity_check').get()?.integrity_check;
const foreignKeys = () => db.prepare('PRAGMA foreign_key_check').all();

try {
  const target = await auth.createUser(newEmail(), PASSWORD, 'Expiry Target');
  const targetSession = auth.createSession(target.id);
  const targetToken = auth.createAuthToken(target.id, 'reset', 60);

  const other = await auth.createUser(newEmail(), PASSWORD, 'Expiry Other');
  const otherSession = auth.createSession(other.id);
  const otherToken = auth.createAuthToken(other.id, 'reset', 60);

  const targetHashBefore = userHash(target.id);
  const otherHashBefore = userHash(other.id);
  const targetSessionsBefore = sessionCount(target.id);
  const otherSessionsBefore = sessionCount(other.id);

  // ------------------------------------------------ kontrollerad klocka
  const realStart = Date.now();
  let fakeNow = realStart;
  const clockReads = [];
  const controlledNow = () => {
    clockReads.push(fakeNow);
    return new Date(fakeNow).toISOString();
  };

  let releaseHash;
  let hashStarted;
  const gate = new Promise((resolve) => { releaseHash = resolve; });
  const started = new Promise((resolve) => { hashStarted = resolve; });
  let hashCalls = 0;
  let clockReadsAtHashStart = 0;

  const pending = auth.resetPasswordWithToken(targetToken, NEW_PASSWORD, {
    now: controlledNow,
    hash: async (password) => {
      hashCalls += 1;
      clockReadsAtHashStart = clockReads.length;
      hashStarted();
      // Riktig asynkron scrypt startar här. Testet flyttar klockan medan den
      // pågår och släpper sedan resultatet.
      const value = await auth.hashPasswordAsync(password);
      await gate;
      return value;
    },
  });

  await started;
  // Token var giltig vid den billiga kontrollen. Nu går den ut medan hashen
  // fortfarande pågår, innan transaktionen har börjat.
  fakeNow = realStart + 61 * 60_000;
  releaseHash();
  const result = await pending;

  check('scrypt-beräkningen startade innan token gick ut', hashCalls === 1 && clockReadsAtHashStart === 1,
    `hashCalls=${hashCalls} clockReadsAtHashStart=${clockReadsAtHashStart}`);
  check('reset med token som gick ut under hashen avvisas', result.status === 'bad_token', JSON.stringify(result));
  check('klockan lästes om efter hashen', clockReads.length === 2 && clockReads[1] > clockReads[0],
    JSON.stringify(clockReads));
  check('parolähashen är oförändrad', userHash(target.id) === targetHashBefore);
  check('reset-token är inte förbrukad', tokenRow(targetToken)?.used_at === null,
    JSON.stringify(tokenRow(targetToken)));
  check('sessionerna är kvar', sessionCount(target.id) === targetSessionsBefore,
    `${sessionCount(target.id)} vs ${targetSessionsBefore}`);
  check('den gamla sessionen fungerar fortfarande',
    auth.userFromRequest({ headers: { cookie: `sr_session=${targetSession.token}` } })?.user?.id === target.id);
  check('inget öppet transaktionsläge lämnades kvar', db.isTransaction !== true);

  check('den andra användarens hash är oförändrad', userHash(other.id) === otherHashBefore);
  check('den andra användarens sessioner är oförändrade', sessionCount(other.id) === otherSessionsBefore);
  check('den andra användarens reset-token är oförbrukad', tokenRow(otherToken)?.used_at === null);
  check('databasens integrity_check är OK', integrity() === 'ok', String(integrity()));
  check('foreign_key_check är tom', foreignKeys().length === 0, JSON.stringify(foreignKeys()));
  // En skrivning efteråt visar att rollbacken inte lämnade en låst transaktion.
  db.prepare('UPDATE users SET display_name = display_name WHERE id = ?').run(target.id);
  check('databasen är skrivbar efter rollbacken', true);

  // ------------------------------------------------------- hashfel
  const hashFailToken = auth.createAuthToken(target.id, 'reset', 60);
  let hashError = null;
  try {
    await auth.resetPasswordWithToken(hashFailToken, 'HashFelLösenord123', {
      hash: async () => { throw new Error('simulerat hashfel'); },
    });
  } catch (error) {
    hashError = error;
  }
  check('ett hashfel fortplantas', hashError?.message === 'simulerat hashfel');
  check('ett hashfel lämnar token oförbrukad', tokenRow(hashFailToken)?.used_at === null);
  check('ett hashfel lämnar parolähashen oförändrad', userHash(target.id) === targetHashBefore);
  check('ett hashfel lämnar sessionerna kvar', sessionCount(target.id) === targetSessionsBefore);
  check('ett hashfel lämnar inget transaktionsläge', db.isTransaction !== true);

  // ------------------------------------------- DB-skrivfel mitt i transaktionen
  const writeFailToken = auth.createAuthToken(target.id, 'reset', 60);
  db.exec(`CREATE TRIGGER reset_write_fail BEFORE UPDATE OF password_hash ON users
    BEGIN SELECT RAISE(ABORT, 'simulerat skrivfel'); END`);
  let writeError = null;
  try {
    await auth.resetPasswordWithToken(writeFailToken, 'SkrivFelLösenord123');
  } catch (error) {
    writeError = error;
  } finally {
    db.exec('DROP TRIGGER reset_write_fail');
  }
  check('ett DB-skrivfel fortplantas', /simulerat skrivfel/.test(String(writeError?.message)));
  check('DB-skrivfelet rullar tillbaka tokenförbrukningen', tokenRow(writeFailToken)?.used_at === null,
    JSON.stringify(tokenRow(writeFailToken)));
  check('DB-skrivfelet lämnar parolähashen oförändrad', userHash(target.id) === targetHashBefore);
  check('DB-skrivfelet lämnar sessionerna kvar', sessionCount(target.id) === targetSessionsBefore);
  check('DB-skrivfelet lämnar inget transaktionsläge', db.isTransaction !== true);
  check('databasen är hel efter det påtvingade skrivfelet', integrity() === 'ok');
  check('foreign_key_check är fortfarande tom', foreignKeys().length === 0);

  // --------------------------------------------- två samtidiga reset
  const raceToken = auth.createAuthToken(target.id, 'reset', 60);
  const race = await Promise.all([
    auth.resetPasswordWithToken(raceToken, 'RaceLösenord111'),
    auth.resetPasswordWithToken(raceToken, 'RaceLösenord222'),
  ]);
  check('två samtidiga reset med samma token ger en lyckad',
    race.filter((entry) => entry.status === 'ok').length === 1
    && race.filter((entry) => entry.status === 'bad_token').length === 1,
    JSON.stringify(race));
  const racePassword = race[0].status === 'ok' ? 'RaceLösenord111' : 'RaceLösenord222';
  check('den lyckade resetten lämnade en ny hash', userHash(target.id) !== targetHashBefore
    && auth.verifyPassword(racePassword, userHash(target.id)) === true);
  check('den andra användaren påverkades inte av racet',
    userHash(other.id) === otherHashBefore && sessionCount(other.id) === otherSessionsBefore
    && tokenRow(otherToken)?.used_at === null);
  check('databasen är OK efter samtidiga reset', integrity() === 'ok' && foreignKeys().length === 0);

  // En förbrukad token kan inte användas igen.
  const reused = await auth.resetPasswordWithToken(raceToken, 'ÅteranvändLösenord1');
  check('en förbrukad reset-token avvisas', reused.status === 'bad_token');
  check('parolähashen ändrades inte av återanvändningen',
    auth.verifyPassword(racePassword, userHash(target.id)) === true);

  await sleep(20);
  console.log(`     klockavläsningar=${clockReads.length} hash-anrop=${hashCalls}`);
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
