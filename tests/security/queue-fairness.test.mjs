// H3.6.66: skydd mot att en enda källa tar hela scrypt-kön.
//
// Testerna använder den riktiga HTTP-servern och en betrodd proxykedja med
// TRUST_PROXY=1/TRUST_PROXY_HOPS=1. X-Forwarded-For är då det enda sättet att
// simulera olika klientadresser i en lokal testprocess. Ett separat test med
// proxyförtroendet avstängt visar att headern då ignoreras.
import crypto from 'node:crypto';

import { check, summary, startServer } from '../support/server-harness.mjs';

const PASSWORD = 'Password12345';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(server, path, body, xff, { timeoutMs = 15_000, headers = {} } = {}) {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${server.base}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        ...(xff ? { 'X-Forwarded-For': xff } : {}),
        ...headers,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await response.text();
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
    return { status: response.status, headers: response.headers, body: parsed, text, ms: Date.now() - started };
  } finally {
    clearTimeout(timer);
  }
}

async function register(server, xff, label) {
  const email = `${label}-${crypto.randomUUID()}@example.test`;
  const result = await request(server, '/api/auth/register', {
    email, password: PASSWORD, name: label,
  }, xff);
  return { email, result };
}

const countStatuses = (results) => results.reduce((acc, entry) => {
  acc[entry.status] = (acc[entry.status] || 0) + 1;
  return acc;
}, {});

const tokenRow = (db, token) => db.prepare('SELECT used_at FROM auth_tokens WHERE token_hash = ?')
  .get(crypto.createHash('sha256').update(token).digest('hex')) ?? null;

try {
  // --------------------------------------------------- en källa, 18 försök
  const trusted = await startServer({
    label: 'fairness',
    // CF-varianten är satt för att bevisa att CF-Connecting-IP inte används
    // som källa ens när en operatör har satt den (testläget tillåter variabeln;
    // produktion avvisar den vid uppstart).
    env: { TRUST_PROXY: '1', TRUST_PROXY_HOPS: '1', TRUST_CF_CONNECTING_IP: '1' },
  });
  let second;
  try {
    const one = await register(trusted, '198.51.100.10', 'fair-one');
    check('första testkontot skapades', one.result.status === 201, one.result.text);
    const two = await register(trusted, '198.51.100.11', 'fair-two');
    check('andra testkontot skapades', two.result.status === 201, two.result.text);

    const oversized = await request(trusted, '/api/auth/login', {
      email: one.email, password: PASSWORD, padding: 'x'.repeat(20 * 1024),
    }, '198.51.100.10');
    check('autentiseringsbody över 16 KiB avvisas före hashen',
      oversized.status === 413 && oversized.body?.error?.code === 'TOO_LARGE', `${oversized.status} ${oversized.text.slice(0, 80)}`);

    const singleSource = await Promise.all(Array.from({ length: 18 }, () => request(
      trusted, '/api/auth/login', { email: one.email, password: PASSWORD }, '198.51.100.10',
    )));
    const singleCounts = countStatuses(singleSource);
    check('18 samtidiga försök från en källa ger exakt 4 insläpp',
      singleCounts[200] === 4 && singleCounts[503] === 14, JSON.stringify(singleCounts));
    check('avvisade försök är 503 utan e-postläcka',
      singleSource.filter((entry) => entry.status === 503)
        .every((entry) => entry.headers.get('retry-after') === '2'
          && entry.body?.error?.code === 'SERVICE_BUSY' && !entry.text.includes(one.email)));
    check('inga 500-svar vid en källburst',
      singleSource.every((entry) => entry.status === 200 || entry.status === 503),
      JSON.stringify(singleCounts));

    // En oberoende källa ska släppas in medan den första källan är mättad.
    const firstBurst = Array.from({ length: 18 }, () => request(
      trusted, '/api/auth/login', { email: one.email, password: PASSWORD }, '198.51.100.10',
    ));
    await sleep(40);
    const independent = await request(trusted, '/api/auth/login',
      { email: two.email, password: PASSWORD }, '198.51.100.12');
    await Promise.all(firstBurst);
    check('en andra källa kan logga in under den första källans burst',
      independent.status === 200 && independent.ms < 5000, `${independent.status} ${independent.ms} ms`);

    // Två normala användare bakom samma adress ska båda komma in.
    const shared = await Promise.all([
      request(trusted, '/api/auth/login', { email: one.email, password: PASSWORD }, '198.51.100.20'),
      request(trusted, '/api/auth/login', { email: two.email, password: PASSWORD }, '198.51.100.20'),
    ]);
    check('två användare med samma IP släpps båda in',
      shared.every((entry) => entry.status === 200), JSON.stringify(countStatuses(shared)));

    // Vänstervärdet i X-Forwarded-For får inte bli en egen källa när proxyn
    // bara har ett hopp: det är högervärdet (skrivet av proxyn) som gäller.
    const leftSpoof = await Promise.all(Array.from({ length: 18 }, (_, i) => request(
      trusted, '/api/auth/login', { email: one.email, password: PASSWORD },
      `198.51.100.${100 + i}, 198.51.100.50`,
    )));
    const leftCounts = countStatuses(leftSpoof);
    check('vänsterpåhittade X-Forwarded-For-värden ger inte fler platser',
      leftCounts[200] === 4 && leftCounts[503] === 14, JSON.stringify(leftCounts));

    // CF-Connecting-IP får inte bli en källa ens när variabeln är satt i
    // testläget. Alla 18 har samma XFF (den verkliga källan) men olika CF-värden.
    const cfSpoof = await Promise.all(Array.from({ length: 18 }, (_, i) => request(
      trusted, '/api/auth/login', { email: one.email, password: PASSWORD }, '198.51.100.51',
      { headers: { 'CF-Connecting-IP': `203.0.113.${i + 1}` } },
    )));
    const cfCounts = countStatuses(cfSpoof);
    check('CF-Connecting-IP-spoofing ger inte fler platser',
      cfCounts[200] === 4 && cfCounts[503] === 14, JSON.stringify(cfCounts));

    // ------------------------------------------ signup-burst och login
    // 18 lågprioriterade arbeten från fem källor. Utan low-taket skulle alla 18
    // fylla det globala taket och login få 503; med taket släpps 12 och login
    // har fortfarande sex platser kvar.
    const signupBurst = [];
    for (let i = 0; i < 18; i += 1) {
      signupBurst.push(request(trusted, '/api/auth/register', {
        email: `burst-signup-${crypto.randomUUID()}@example.test`,
        password: PASSWORD,
        name: `Burst ${i}`,
      }, `198.51.100.${30 + Math.floor(i / 4)}`));
    }
    await sleep(40);
    const loginDuringSignup = await request(trusted, '/api/auth/login',
      { email: one.email, password: PASSWORD }, '198.51.100.60');
    const signupResults = await Promise.all(signupBurst);
    const signupCounts = countStatuses(signupResults);
    // H3.7.13: garantin är low-taket – högst 12 lågprioriterade arbeten släpps
    // in samtidigt, så minst 6 platser finns alltid kvar för login. Exakt hur
    // många av de 12 som hinner klart beror på scrypt-köns uppmätta körtid: på
    // en långsam 2 vCPU-maskin kan en post som beräknas ta strax över 5 s
    // avvisas i förtid med 503. Testet prövar därför garantin (högst 12
    // insläppta, minst 6 avvisade, inga andra svar), inte ett exakt antal.
    check('signup-bursten släpper högst 12 och avvisar minst 6 vid low-taket',
      (signupCounts[201] ?? 0) >= 6 && (signupCounts[201] ?? 0) <= 12
      && (signupCounts[503] ?? 0) >= 6
      && (signupCounts[201] ?? 0) + (signupCounts[503] ?? 0) === 18
      && Object.keys(signupCounts).every((code) => code === '201' || code === '503'),
      JSON.stringify(signupCounts));
    console.log(`     signup-burst: login ${loginDuringSignup.status} efter ${loginDuringSignup.ms} ms`);
    check('login blockeras inte av en signup-burst',
      loginDuringSignup.status === 200 && loginDuringSignup.ms < 5000,
      `${loginDuringSignup.status} ${loginDuringSignup.ms} ms`);

    // ------------------------------------------- reset-burst och login
    const db = trusted.openDb();
    const resetUser = db.prepare('SELECT id FROM users WHERE email = ?').get(one.email);
    const resetTokens = [];
    for (let i = 0; i < 18; i += 1) {
      const token = crypto.randomBytes(32).toString('hex');
      resetTokens.push(token);
      db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
        VALUES (?, ?, 'reset', ?, ?, ?)`).run(
        crypto.randomUUID(), resetUser.id, crypto.createHash('sha256').update(token).digest('hex'),
        new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString(),
      );
    }
    db.close();

    const resetBurst = resetTokens.map((token, i) => request(trusted, '/api/auth/reset', {
      token, password: 'ResetBurstLösenord123',
    }, `198.51.100.${70 + Math.floor(i / 4)}`));
    await sleep(40);
    const loginDuringReset = await request(trusted, '/api/auth/login',
      { email: two.email, password: PASSWORD }, '198.51.100.80');
    const resetResults = await Promise.all(resetBurst);
    const resetCounts = countStatuses(resetResults);
    // Samma garanti som för signup: minst 6 avvisade (low-taket), exakt en
    // lyckad reset (bara en token är giltig) och inga andra svar. Antalet 400
    // respektive 503 beror på hur många som hinner köras inom tidsgränsen.
    check('reset-bursten har exakt en lyckad reset och minst 6 avvisade',
      (resetCounts[200] ?? 0) === 1
      && (resetCounts[503] ?? 0) >= 6
      && (resetCounts[400] ?? 0) + (resetCounts[503] ?? 0) === 17
      && Object.keys(resetCounts).every((code) => ['200', '400', '503'].includes(code)),
      JSON.stringify(resetCounts));
    console.log(`     reset-burst: login ${loginDuringReset.status} efter ${loginDuringReset.ms} ms`);
    check('login blockeras inte av en reset-burst',
      loginDuringReset.status === 200 && loginDuringReset.ms < 5000,
      `${loginDuringReset.status} ${loginDuringReset.ms} ms`);

    // ------------------------------- samma konto från många källor
    const sameAccount = await Promise.all(Array.from({ length: 18 }, (_, i) => request(
      trusted, '/api/auth/login', { email: two.email, password: PASSWORD },
      `198.51.104.${i + 1}`,
    )));
    const sameAccountCounts = countStatuses(sameAccount);
    check('ett konto med 18 samtidiga källor ger 4 insläpp och 14 avvisningar',
      sameAccountCounts[200] === 4 && sameAccountCounts[503] === 14, JSON.stringify(sameAccountCounts));

    // Känd och okänd adress ska följa samma kontoregel. Annars skulle
    // kontots existens kunna avläsas ur 503-mönstret.
    const unknownEmail = 'account-unknown@example.test';
    const knownProbe = await Promise.all(Array.from({ length: 18 }, (_, i) => request(
      trusted, '/api/auth/login', { email: two.email, password: PASSWORD }, `198.51.105.${i + 1}`,
    )));
    const unknownProbe = await Promise.all(Array.from({ length: 18 }, (_, i) => request(
      trusted, '/api/auth/login', { email: unknownEmail, password: PASSWORD }, `198.51.106.${i + 1}`,
    )));
    const knownCounts = countStatuses(knownProbe);
    const unknownCounts = countStatuses(unknownProbe);
    check('känd och okänd adress får samma kontogräns',
      knownCounts[200] === 4 && knownCounts[503] === 14
      && unknownCounts[401] === 4 && unknownCounts[503] === 14,
      `känd=${JSON.stringify(knownCounts)} okänd=${JSON.stringify(unknownCounts)}`);
    const knownBusy = knownProbe.filter((entry) => entry.status === 503).map((entry) => entry.text);
    const unknownBusy = unknownProbe.filter((entry) => entry.status === 503).map((entry) => entry.text);
    check('503-svaret avslöjar inte kontot',
      knownBusy.length > 0 && new Set([...knownBusy, ...unknownBusy]).size === 1);

    // En reset och en login för samma konto ska kunna pågå utan att fastna i
    // varandras admission; resetten vinner över gamla sessioner som vanligt.
    const mixedAccount = await register(trusted, '198.51.107.1', 'fair-mixed');
    const mixedDb = trusted.openDb();
    const mixedUser = mixedDb.prepare('SELECT id FROM users WHERE email = ?').get(mixedAccount.email);
    const mixedToken = crypto.randomBytes(32).toString('hex');
    mixedDb.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
      VALUES (?, ?, 'reset', ?, ?, ?)`).run(crypto.randomUUID(), mixedUser.id,
      crypto.createHash('sha256').update(mixedToken).digest('hex'),
      new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString());
    mixedDb.close();
    const [mixedLogin, mixedReset] = await Promise.all([
      request(trusted, '/api/auth/login', { email: mixedAccount.email, password: PASSWORD }, '198.51.107.2'),
      request(trusted, '/api/auth/reset', { token: mixedToken, password: 'MixedNyttLösenord123' }, '198.51.107.3'),
    ]);
    check('samma kontos reset och login kolliderar inte',
      mixedReset.status === 200 && [200, 401].includes(mixedLogin.status),
      `login=${mixedLogin.status} reset=${mixedReset.status}`);
    const mixedOld = await request(trusted, '/api/auth/login', { email: mixedAccount.email, password: PASSWORD }, '198.51.107.4');
    const mixedNew = await request(trusted, '/api/auth/login', { email: mixedAccount.email, password: 'MixedNyttLösenord123' }, '198.51.107.4');
    check('reset därefter ogiltigförklarar gammalt lösenord',
      mixedOld.status === 401 && mixedNew.status === 200, `${mixedOld.status}/${mixedNew.status}`);

    // ----------------------------------- globalt tak och återhämtning
    // Olika okända adresser ger olika kontonycklar; då är det globala taket
    // och inte kontotaket som prövas.
    const globalBurst = await Promise.all(Array.from({ length: 30 }, (_, i) => request(
      trusted, '/api/auth/login', { email: `global-${i}-${crypto.randomUUID()}@example.test`, password: PASSWORD },
      `198.51.101.${i + 1}`,
    )));
    const globalCounts = countStatuses(globalBurst);
    // Det som garanteras är taket: högst 18 samtidiga verifieringar släpps in,
    // resten avvisas med 503, och ingen förfrågan tappas. Exakt 18/12 gäller
    // bara om hela kön hinner tömmas inom scrypt-köns väntetid (5 s), vilket
    // inte är en garanti på en långsam värd: 18 jobb × 450 ms golv / 2 aktiva
    // = 4,05 s i teorin, och på en överlastad 2 vCPU-maskin kan de sista nå
    // tidsgränsen och få 503 i stället för 401. Det är samma skyddslager och
    // samma 503-svar, inte ett läckt tak. Kapacitetsbeteendet mäts i
    // sustained-load-testet; här prövas att taket aldrig överskrids.
    check('globala taket släpper in högst 18 och avvisar resten',
      globalCounts[401] <= 18 && globalCounts[503] >= 12
      && (globalCounts[401] + globalCounts[503]) === 30, JSON.stringify(globalCounts));
    const recovered = await request(trusted, '/api/auth/login',
      { email: two.email, password: PASSWORD }, '198.51.102.1');
    check('servern återhämtar sig efter en full global kö', recovered.status === 200,
      `${recovered.status} ${recovered.text.slice(0, 80)}`);

    // 503 får inte räknas som ett misslyckat lösenordsförsök. Fyra insläppta
    // felaktiga försök ger fyra räknade fel; två 503 får inte höja räknaren.
    const counterEmail = (await register(trusted, '198.51.103.1', 'fair-counter')).email;
    const counterBurst = await Promise.all(Array.from({ length: 6 }, () => request(
      trusted, '/api/auth/login', { email: counterEmail, password: 'FelLösenord123' }, '198.51.103.1',
    )));
    check('felaktiga försök under källburst ger 401 och 503',
      counterBurst.filter((entry) => entry.status === 401).length === 4
      && counterBurst.filter((entry) => entry.status === 503).length === 2,
      JSON.stringify(countStatuses(counterBurst)));
    // Räknaren kan bara öka för ett försök som verkligen verifierades (401).
    // Ett 503 från en full kö räknas aldrig, även om servern är långsam.
    const burstRejected = counterBurst.filter((entry) => entry.status === 401).length;
    const fifth = await request(trusted, '/api/auth/login',
      { email: counterEmail, password: 'FelLösenord456' }, '198.51.103.1');
    const sixth = await request(trusted, '/api/auth/login',
      { email: counterEmail, password: 'FelLösenord789' }, '198.51.103.1');
    // H3.7.12 (M-1): den hårda 15-minutersspärren per e-postadress är borta.
    // Ett felaktigt försök ger 401 även efter fem fel; bara svarstiden ökar.
    check('503 höjde inte kontoräknaren: femte och sjätte är 401, ingen spärr',
      fifth.status === 401 && sixth.status === 401, `${fifth.status}/${sixth.status}`);
    const counterDb = trusted.openDb();
    const counterCount = counterDb.prepare('SELECT count FROM rate_limits WHERE key = ?')
      .get(`login:fail:${crypto.createHash('sha256').update(counterEmail.toLowerCase()).digest('hex').slice(0, 32)}`)?.count;
    counterDb.close();
    check('felräknaren stämmer med antalet verifierade fel',
      Number(counterCount) === burstRejected + 2, `räknare ${counterCount}, 401 i burst ${burstRejected}`);

    const integrityDb = trusted.openDb();
    check('databasen är hel efter fairness-testerna',
      integrityDb.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok'
      && integrityDb.prepare('PRAGMA foreign_key_check').all().length === 0);
    integrityDb.close();
  } finally {
    await trusted.stop();
  }

  // ---------------------------------------- proxyförtroende avstängt
  second = await startServer({ label: 'fairness-no-proxy' });
  try {
    const account = await register(second, '', 'no-proxy');
    const spoofed = await Promise.all(Array.from({ length: 18 }, (_, i) => request(
      second, '/api/auth/login', { email: account.email, password: PASSWORD }, `203.0.113.${i + 1}`,
    )));
    const spoofedCounts = countStatuses(spoofed);
    check('unika X-Forwarded-For ignoreras när proxyn inte är betrodd',
      spoofedCounts[200] === 4 && spoofedCounts[503] === 14, JSON.stringify(spoofedCounts));
    const db = second.openDb();
    check('ingen token förbrukades av de avvisade försöken',
      db.prepare('SELECT COUNT(*) AS n FROM auth_tokens WHERE used_at IS NOT NULL').get().n === 0);
    db.close();
  } finally {
    await second.stop();
  }
} finally {
  /* Servrarna städas i sina finally-block. */
}

process.exit(summary());
