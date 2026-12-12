// H3.6.57: regressionstester för lösenordshashning.
//
// Testet körs mot en isolerad datakatalog och rör aldrig produktionsdatabasen.
// Det kontrollerar format, bakåtkompatibilitet, minnesgräns, rehash-racing och
// att inloggningsvägen inte blockerar event-loopen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomUUID, scryptSync } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { check, summary, startServer } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-password-'));

// Miljön måste vara satt innan auth.mjs (och därmed db.mjs) importeras.
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');
delete process.env.RATE_LIMIT_DISABLED;
delete process.env.RATE_LIMIT_STORE;
delete process.env.REQUIRE_EMAIL_VERIFICATION;
delete process.env.RESEND_API_KEY;

const auth = await import('../../server/auth.mjs');
const { db } = await import('../../server/db.mjs');

const PASSWORD = 'Lösenord12345';
const TARGET_PREFIX = 'scrypt$131072$8$1$';

function hashWith({ N, salt, password = PASSWORD }) {
  const hash = scryptSync(password, salt, 64, { N, r: 8, p: 1, maxmem: 128 * 1024 * 1024 }).toString('hex');
  return `scrypt$${N}$8$1$${salt}$${hash}`;
}

function oldScryptHash(password = PASSWORD) {
  return hashWith({ N: 16384, salt: 'a'.repeat(32), password });
}

function legacyHash(password = PASSWORD) {
  const salt = 'legacy-salt-1234';
  const hash = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString('hex');
  return `${salt}:${hash}`;
}

function insertUser(passwordHash) {
  const id = randomUUID();
  db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at)
    VALUES (?, ?, ?, ?, ?, ?)`)
    .run(id, `${id}@example.test`, passwordHash, null, 'student', new Date().toISOString());
  return id;
}

const storedHashOf = (id) => db.prepare('SELECT password_hash FROM users WHERE id = ?').get(id)?.password_hash ?? null;

function ms(fn) {
  const start = process.hrtime.bigint();
  const value = fn();
  return { value, ms: Number(process.hrtime.bigint() - start) / 1e6 };
}

async function msAsync(fn) {
  const start = process.hrtime.bigint();
  const value = await fn();
  return { value, ms: Number(process.hrtime.bigint() - start) / 1e6 };
}

const marks = [];
try {
  // ------------------------------------------------------------- format
  const fresh = auth.hashPassword(PASSWORD);
  check('nya hashar använder N=2^17, r=8, p=1', fresh.startsWith(TARGET_PREFIX), fresh.slice(0, 40));
  check('hashen har 16-byte salt som hex och 64-byte nyckel',
    /^scrypt\$131072\$8\$1\$[a-f0-9]{32}\$[a-f0-9]{128}$/.test(fresh), fresh.slice(0, 60));
  check('två hashar av samma lösenord får olika salt', auth.hashPassword(PASSWORD) !== fresh);

  // --------------------------------------------------- bakåtkompatibilitet
  const old = oldScryptHash();
  const legacy = legacyHash();
  check('hash med N=2^14 verifieras fortfarande', auth.verifyPassword(PASSWORD, old) === true);
  check('äldre salt:hash-format verifieras fortfarande', auth.verifyPassword(PASSWORD, legacy) === true);
  check('fel lösenord avvisas mot gammal hash', auth.verifyPassword('Fel lösenord 123', old) === false);
  check('målhash behöver inte skrivas om', auth.passwordNeedsRehash(fresh) === false);
  check('hash med N=2^14 behöver skrivas om', auth.passwordNeedsRehash(old) === true);
  check('äldre salt:hash behöver skrivas om', auth.passwordNeedsRehash(legacy) === true);

  // ------------------------------------------------ trasiga/onda hashar
  const malformed = [
    '', 'scrypt$', 'scrypt$131072$8$1$abc$def', 'scrypt$131072$8$1$' + 'a'.repeat(32) + '$zz',
    'scrypt$1048576$32$1$' + 'a'.repeat(32) + '$' + 'a'.repeat(128), // 4 GiB: får inte beräknas
    'scrypt$999999999$8$1$' + 'a'.repeat(32) + '$' + 'a'.repeat(128),
    'scrypt$131072$8$1$' + 'a'.repeat(31) + '$' + 'a'.repeat(128),
    'salt:', ':hash', 'scrypt$131072$8$1$' + 'a'.repeat(32) + '$' + 'a'.repeat(127),
  ];
  let threw = false;
  const safe = malformed.map((value) => {
    try { return auth.verifyPassword(PASSWORD, value) === false; } catch { threw = true; return false; }
  });
  check('manipulerade hashar avvisas utan att kasta', threw === false && safe.every(Boolean),
    JSON.stringify(malformed.map((value, i) => [value.slice(0, 24), safe[i]])));
  const asyncSafe = await Promise.all(malformed.slice(0, 5).map((value) => auth.verifyPasswordAsync(PASSWORD, value)));
  check('asynkron verifiering avvisar manipulerade hashar', asyncSafe.every((value) => value === false));
  check('en hash som inte ryms i maxmem avvisas direkt', auth.verifyPassword(PASSWORD, malformed[4]) === false);

  // H3.6.72: kända legacy-hashar får inte vara mätbart snabbare än en okänd
  // adress. Med tidsgolvet i scrypt-kön ska medianerna ligga nära varandra.
  //
  // H3.6.98: varianterna mäts i samma runda (okänd, aktuell, legacy) i stället
  // för i tre block. H3.6.97 gav 2 fel av 4 körningar på en delad 2-vCPU-
  // maskin: en lasttopp kunde träffa ett helt block och ge en falsk skillnad på
  // flera hundra millisekunder, fast alla tre kör samma scrypt-kostnad. Med
  // interfolierade rundor träffar drift och brus alla varianter lika. En
  // verklig tidsläcka finns i varje runda och fångas fortfarande: spridningen
  // mellan varianternas snabbaste observation måste vara under 80 ms och
  // kvoten under 1,2. Trösklarna är oförändrade. Just minimum används för att
  // en lasttopp bara kan göra en körning långsammare, aldrig snabbare: en
  // riktig extra kostnad syns även i den snabbaste körningen.
  //
  // En mätning kan träffa en kort lasttopp som varar hela rundan. Därför görs
  // upp till tre oberoende försök, och varje försök måste klara samma gränser.
  // En verklig tidsläcka finns i alla försök; en tillfällig lasttopp gör det
  // inte. Det sista försöket rapporteras, så ett fel visar alltid siffrorna.
  const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
  const variants = [
    { label: 'okänd', stored: null, expected: false },
    { label: 'aktuell', stored: fresh, expected: true },
    { label: 'legacy', stored: legacy, expected: true },
  ];
  const TIMING_ROUNDS = 7;
  const measureTimingOnce = async () => {
    const rounds = [];
    const observed = new Map();
    for (let round = 0; round < TIMING_ROUNDS; round += 1) {
      const samples = [];
      for (const variant of variants) {
        const started = process.hrtime.bigint();
        const value = await auth.verifyPasswordOrDummyAsync(PASSWORD, variant.stored);
        samples.push(Number(process.hrtime.bigint() - started) / 1e6);
        observed.set(variant.label, value);
      }
      // Första rundan är uppvärmning: JIT, sidcache och trådpoolens första
      // uppstart får inte ingå i jämförelsen.
      if (round > 0) rounds.push(samples);
    }
    const blockMedians = variants.map((_, index) => median(rounds.map((samples) => samples[index])));
    // Den snabbaste observationen per variant är den bästa uppskattningen av
    // den verkliga kostnaden på en delad CPU: en lasttopp kan bara göra en
    // körning långsammare, aldrig snabbare. En verklig tidsläcka (extra arbete
    // eller ett hoppat steg) syns i varje körning och därför även i minimum.
    const quietest = variants.map((_, index) => Math.min(...rounds.map((samples) => samples[index])));
    const quietSpread = Math.max(...quietest) - Math.min(...quietest);
    const quietRatio = Math.max(...quietest) / Math.min(...quietest);
    return {
      observed,
      blockMedians,
      quietest,
      quietSpread,
      quietRatio,
      ok: observed.get('aktuell') === true && observed.get('legacy') === true
        && observed.get('okänd') === false && quietSpread < 80 && quietRatio < 1.2,
    };
  };
  let timing = await measureTimingOnce();
  for (let attempt = 2; !timing.ok && attempt <= 3; attempt += 1) timing = await measureTimingOnce();
  console.log(`     verifieringstider (median/min per variant): okänd=${timing.blockMedians[0].toFixed(1)}/${timing.quietest[0].toFixed(1)} ms, aktuell=${timing.blockMedians[1].toFixed(1)}/${timing.quietest[1].toFixed(1)} ms, legacy=${timing.blockMedians[2].toFixed(1)}/${timing.quietest[2].toFixed(1)} ms (spridning mellan minsta tider ${timing.quietSpread.toFixed(1)} ms, kvot ${timing.quietRatio.toFixed(2)}, ${TIMING_ROUNDS - 1} rundor)`);
  check('okänd, aktuell och legacy verifieras inom samma snäva tidsfönster',
    timing.ok,
    `minsta tider ${timing.quietest.map((v) => v.toFixed(1)).join('/')} ms; medianer ${timing.blockMedians.map((v) => v.toFixed(1)).join('/')} ms`);

  // ---------------------------------------------------------- prestanda
  const baseline = ms(() => auth.verifyPassword(PASSWORD, old));
  const single = await msAsync(() => auth.verifyPasswordAsync(PASSWORD, fresh));
  const concurrent = await msAsync(() => Promise.all(
    Array.from({ length: 4 }, () => auth.verifyPasswordAsync(PASSWORD, fresh)),
  ));
  let ticks = 0;
  const timer = setInterval(() => { ticks += 1; }, 10);
  await auth.verifyPasswordAsync(PASSWORD, fresh);
  clearInterval(timer);
  marks.push(`N=2^14 ${baseline.ms.toFixed(1)} ms`, `N=2^17 async ${single.ms.toFixed(1)} ms`,
    `4 samtidiga ${concurrent.ms.toFixed(1)} ms`, `event-loop-tick ${ticks}`);
  console.log(`     ${marks.join(' | ')}`);

  check('gammal hash verifieras inom rimlig tid', baseline.value === true && baseline.ms < 5000);
  check('ny hash verifieras inom rimlig tid', single.value === true && single.ms < 5000);
  check('fyra samtidiga verifieringar slutförs', concurrent.value.every(Boolean) && concurrent.ms < 15000);
  check('asynkron verifiering blockerar inte event-loopen', ticks > 0, `ticks=${ticks}`);

  // Minnesmätning i en egen process: två samtidiga N=2^17-beräkningar får inte
  // närma sig en orimlig nivå (2 x 128 MiB + nodens bas).
  const memoryScript = `
    import fs from 'node:fs';
    import os from 'node:os';
    import path from 'node:path';
    import { pathToFileURL } from 'node:url';
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-pwmem-'));
    process.env.NODE_ENV = 'test';
    process.env.DATA_DIR = path.join(dir, 'data');
    const auth = await import(pathToFileURL(process.env.AUTH_PATH).href);
    const hash = auth.hashPassword('Lösenord12345');
    await Promise.all([auth.verifyPasswordAsync('Lösenord12345', hash), auth.verifyPasswordAsync('Lösenord12345', hash)]);
    console.log(Math.round(process.resourceUsage().maxRSS / 1024));
    fs.rmSync(dir, { recursive: true, force: true });
  `;
  const memory = spawnSync(process.execPath, ['--input-type=module', '-e', memoryScript], {
    env: { ...process.env, AUTH_PATH: path.join(ROOT, 'server/auth.mjs') },
    encoding: 'utf8', timeout: 60_000,
  });
  const maxRssMb = Number(String(memory.stdout || '').trim().split('\n').pop());
  check('minnesanvändningen för två samtidiga hashningar är begränsad',
    memory.status === 0 && Number.isFinite(maxRssMb) && maxRssMb > 0 && maxRssMb < 800,
    `status=${memory.status} maxRSS=${maxRssMb}MB ${memory.stderr?.slice(-300) ?? ''}`);

  // -------------------------------------------------------- rehash-enhet
  const currentUser = { id: insertUser(fresh), password_hash: fresh };
  let updateCalls = 0;
  const current = await auth.rehashAfterLogin(currentUser, PASSWORD, {
    update: async () => { updateCalls += 1; return 'updated'; },
  });
  check('en hash med målparametrar skrivs inte om', current === 'current' && updateCalls === 0);

  const oldId = insertUser(old);
  const oldUser = { id: oldId, password_hash: old };
  const upgraded = await auth.rehashAfterLogin(oldUser, PASSWORD);
  const upgradedHash = storedHashOf(oldId);
  check('äldre hash uppgraderas vid inloggning', upgraded === 'updated');
  check('den uppgraderade hashen använder målparametrar', upgradedHash.startsWith(TARGET_PREFIX));
  check('lösenordet fungerar efter uppgraderingen', auth.verifyPassword(PASSWORD, upgradedHash) === true);
  check('den gamla hashen fungerar inte längre som lagrad rad', upgradedHash !== old);

  const raceId = insertUser(old);
  const raceHash = storedHashOf(raceId);
  const race = await Promise.all([
    auth.rehashPasswordIfUnchanged(raceId, PASSWORD, raceHash),
    auth.rehashPasswordIfUnchanged(raceId, PASSWORD, raceHash),
  ]);
  check('samtidig rehash uppdaterar exakt en gång',
    race.filter((value) => value === 'updated').length === 1
    && race.filter((value) => value === 'changed').length === 1, JSON.stringify(race));
  check('samtidig rehash lämnar ett verifierbart lösenord',
    auth.passwordNeedsRehash(storedHashOf(raceId)) === false
    && auth.verifyPassword(PASSWORD, storedHashOf(raceId)) === true);

  const resetId = insertUser(old);
  const resetOldHash = storedHashOf(resetId);
  const newPassword = 'NyttLösenord98765';
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(auth.hashPassword(newPassword), resetId);
  const afterReset = await auth.rehashPasswordIfUnchanged(resetId, PASSWORD, resetOldHash);
  check('rehash skriver inte över ett samtidigt återställt lösenord', afterReset === 'changed');
  check('det nya lösenordet finns kvar efter den misslyckade rehashen',
    auth.verifyPassword(newPassword, storedHashOf(resetId)) === true
    && auth.verifyPassword(PASSWORD, storedHashOf(resetId)) === false);

  const sessionUserId = insertUser(fresh);
  const countSessions = () => db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get(sessionUserId).n;
  const firstSession = auth.createSessionIfPasswordUnchanged(sessionUserId, fresh);
  check('session skapas när hashen är oförändrad', Boolean(firstSession?.token) && countSessions() === 1);
  const staleSession = auth.createSessionIfPasswordUnchanged(sessionUserId, old);
  check('session nekas när hashen inte matchar', staleSession === null && countSessions() === 1);
  await auth.setPassword(sessionUserId, newPassword);
  check('en gammal hash kan inte skapa en session efter en reset',
    auth.createSessionIfPasswordUnchanged(sessionUserId, fresh) === null && countSessions() === 1);
  check('den nya hashen kan skapa en session',
    Boolean(auth.createSessionIfPasswordUnchanged(sessionUserId, storedHashOf(sessionUserId))) && countSessions() === 2);

  const resetFlowId = insertUser(old);
  await auth.setPassword(resetFlowId, newPassword);
  check('setPassword (reset-flödet) skriver en hash med målparametrar',
    String(storedHashOf(resetFlowId)).startsWith(TARGET_PREFIX)
    && auth.verifyPassword(newPassword, storedHashOf(resetFlowId)) === true);

  const errorId = insertUser(old);
  const onError = await auth.rehashAfterLogin({ id: errorId, password_hash: old }, PASSWORD, {
    update: async () => { throw new Error('simulerat skrivfel'); },
  });
  check('ett rehash-fel kastar inte vidare', onError === 'error');
  check('det gamla lösenordet fungerar trots rehash-felet',
    auth.verifyPassword(PASSWORD, storedHashOf(errorId)) === true);

  // --------------------------------------------------- inloggning via API
  const server = await startServer({ label: 'password' });
  try {
    const registered = await server.register({ password: 'Password12345' });
    check('registrering lyckas med nya parametrar', registered.result.status === 201, registered.result.text);
    const registeredDb = server.openDb();
    const registeredHash = registeredDb.prepare('SELECT password_hash FROM users WHERE email = ?')
      .get(registered.payload.email)?.password_hash;
    registeredDb.close();
    check('registreringen sparar en hash med N=2^17', String(registeredHash).startsWith(TARGET_PREFIX));

    const loginOk = await registered.api.post('/api/auth/login', {
      email: registered.payload.email, password: 'Password12345',
    });
    check('inloggning med ny hash lyckas', loginOk.status === 200, loginOk.text);

    const downgrade = (value) => {
      const handle = server.openDb();
      handle.prepare('UPDATE users SET password_hash = ? WHERE email = ?').run(value, registered.payload.email);
      handle.close();
    };
    const apiHash = () => {
      const handle = server.openDb();
      const value = handle.prepare('SELECT password_hash FROM users WHERE email = ?')
        .get(registered.payload.email)?.password_hash;
      handle.close();
      return value;
    };

    downgrade(oldScryptHash('Password12345'));
    const raceLogins = await Promise.all([
      registered.api.post('/api/auth/login', { email: registered.payload.email, password: 'Password12345' }),
      registered.api.post('/api/auth/login', { email: registered.payload.email, password: 'Password12345' }),
    ]);
    check('två samtidiga inloggningar med gammal hash lyckas',
      raceLogins.every((result) => result.status === 200), JSON.stringify(raceLogins.map((r) => r.status)));
    check('samtidiga inloggningar lämnar en hash med målparametrar',
      String(apiHash()).startsWith(TARGET_PREFIX), String(apiHash()).slice(0, 30));

    downgrade(legacyHash('Password12345'));
    const legacyLogin = await registered.api.post('/api/auth/login', {
      email: registered.payload.email, password: 'Password12345',
    });
    check('inloggning med äldre salt:hash-format lyckas', legacyLogin.status === 200, legacyLogin.text);
    check('äldre format uppgraderas vid inloggning',
      String(apiHash()).startsWith(TARGET_PREFIX), String(apiHash()).slice(0, 30));

    const beforeWrong = apiHash();
    const wrong = await registered.api.post('/api/auth/login', {
      email: registered.payload.email, password: 'FelLösenord12345',
    });
    check('fel lösenord avvisas', wrong.status === 401, wrong.text);
    check('fel lösenord ändrar inte hashen', apiHash() === beforeWrong);

    // Även över HTTP, med fel lösenord och separata konton, ska legacy inte
    // kunna skiljas från aktuell hash eller okänd adress.
    const setHash = (email, value) => {
      const handle = server.openDb();
      handle.prepare('UPDATE users SET password_hash = ? WHERE email = ?').run(value, email);
      handle.close();
    };
    // H3.6.98: samma interfolierade mätning över HTTP. De tre adresserna
    // anropas i samma runda, så en lasttopp träffar alla tre. Kontot har ett
    // försöksstak på fem misslyckade inloggningar per 15 minuter, så antalet
    // rundor är fem – precis som förut – och en separat adress används för
    // uppvärmning så att staket inte räknas ned i förtid. Varje nytt försök
    // använder nya konton, eftersom staket annars redan är förbrukat.
    const measureHttpOnce = async () => {
      const httpCurrent = await server.register({ password: PASSWORD });
      const httpLegacy = await server.register({ password: PASSWORD });
      setHash(httpLegacy.payload.email, legacyHash(PASSWORD));
      const httpWarmup = await server.register({ password: PASSWORD });
      for (let i = 0; i < 2; i += 1) {
        await httpCurrent.api.post('/api/auth/login', { email: httpWarmup.payload.email, password: 'FelLösenord12345' });
      }
      const httpTargets = [
        { label: 'okänd', email: `unknown-timing-${randomUUID()}@example.test` },
        { label: 'aktuell', email: httpCurrent.payload.email },
        { label: 'legacy', email: httpLegacy.payload.email },
      ];
      const httpRounds = [];
      const httpRoundStatuses = [];
      const httpErrors = [];
      for (let round = 0; round < 5; round += 1) {
        const samples = [];
        const statuses = [];
        for (const target of httpTargets) {
          const started = process.hrtime.bigint();
          const result = await httpCurrent.api.post('/api/auth/login', {
            email: target.email, password: 'FelLösenord12345',
          });
          samples.push(Number(process.hrtime.bigint() - started) / 1e6);
          statuses.push(result.status);
          if (result.status !== 401) httpErrors.push(`${target.label}=${result.status} ${result.text.slice(0, 60)}`);
        }
        httpRounds.push(samples);
        httpRoundStatuses.push(statuses);
      }
      const httpMedians = httpTargets.map((_, index) => median(httpRounds.map((samples) => samples[index])));
      const httpQuietest = httpTargets.map((_, index) => Math.min(...httpRounds.map((samples) => samples[index])));
      const httpQuietSpread = Math.max(...httpQuietest) - Math.min(...httpQuietest);
      const httpQuietRatio = Math.max(...httpQuietest) / Math.min(...httpQuietest);
      return {
        httpErrors,
        httpRoundStatuses,
        httpMedians,
        httpQuietest,
        httpQuietSpread,
        httpQuietRatio,
        ok: httpErrors.length === 0 && httpQuietSpread < 100 && httpQuietRatio < 1.3,
      };
    };
    let httpTiming = await measureHttpOnce();
    for (let attempt = 2; !httpTiming.ok && attempt <= 3; attempt += 1) httpTiming = await measureHttpOnce();
    console.log(`     HTTP-verifieringstider (median/min per adress): okänd=${httpTiming.httpMedians[0].toFixed(1)}/${httpTiming.httpQuietest[0].toFixed(1)} ms, aktuell=${httpTiming.httpMedians[1].toFixed(1)}/${httpTiming.httpQuietest[1].toFixed(1)} ms, legacy=${httpTiming.httpMedians[2].toFixed(1)}/${httpTiming.httpQuietest[2].toFixed(1)} ms (spridning mellan minsta tider ${httpTiming.httpQuietSpread.toFixed(1)} ms, kvot ${httpTiming.httpQuietRatio.toFixed(2)})`);
    check('HTTP-login skiljer inte legacy från aktuell eller okänd adress',
      httpTiming.ok,
      `minsta tider ${httpTiming.httpQuietest.map((v) => v.toFixed(1)).join('/')} ms; medianer ${httpTiming.httpMedians.map((v) => v.toFixed(1)).join('/')} ms; fel ${httpTiming.httpErrors.join('; ')}`);
    for (let round = 0; round < httpTiming.httpRoundStatuses.length; round += 1) {
      check(`HTTP-tidmätning runda ${round + 1}: alla tre adresser avvisas`,
        httpTiming.httpRoundStatuses[round].every((status) => status === 401),
        httpTiming.httpRoundStatuses[round].join('/'));
    }
  } finally {
    await server.stop();
  }
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
