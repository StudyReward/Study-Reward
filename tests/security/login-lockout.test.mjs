#!/usr/bin/env node
// H3.7.12 (M-1): kontoanknuten inloggning ska aldrig låsas av en angripare.
//
// Den gamla regeln spärrade en e-postadress i 15 minuter efter fem fel. Vem som
// helst kunde därför låsa ute en riktig användare. Testet bevisar att
//   1. trösklarna ger 60 s / 5 min / 30 min som svarstid, aldrig en spärr,
//   2. rätt lösenord fungerar även efter attacker från en annan adress,
//   3. rätt lösenord nollställer räknaren,
//   4. känd och okänd adress ger samma svar (ingen kontouppräkning),
//   5. samtidiga fel räknas atomiskt och scrypt-kön svarar kontrollerat,
//   6. väntan blockerar inte event-loopen,
//   7. räknarnycklarna innehåller bara en hash, aldrig adressen.
//
// Servern körs som egen process med tillfällig DATA_DIR. Inga riktiga konton,
// inga riktiga mejl och ingen riktig databas används.
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';
import {
  createLoginDelayGate, loginDelayScale, loginFailureDelayMs, LOGIN_FAILURE_TIERS,
} from '../../server/login-delay.mjs';

process.env.NODE_ENV = 'test';

const PASSWORD = 'Lösenord12345';
const WRONG = 'FelLosenord12345';
const emailKey = (email) => crypto.createHash('sha256')
  .update(String(email).toLowerCase()).digest('hex').slice(0, 32);
const failureKey = (email) => `login:fail:${emailKey(email)}`;

// ------------------------------------------------------------------- enheter
check('fyra fel ger ingen fördröjning', loginFailureDelayMs(4) === 0, String(loginFailureDelayMs(4)));
check('fem fel ger 60 sekunder', loginFailureDelayMs(5) === 60_000, String(loginFailureDelayMs(5)));
check('sju fel ligger kvar på 60 sekunder', loginFailureDelayMs(7) === 60_000, String(loginFailureDelayMs(7)));
check('åtta fel ger 5 minuter', loginFailureDelayMs(8) === 5 * 60_000, String(loginFailureDelayMs(8)));
check('elva fel ligger kvar på 5 minuter', loginFailureDelayMs(11) === 5 * 60_000, String(loginFailureDelayMs(11)));
check('tolv fel ger 30 minuter', loginFailureDelayMs(12) === 30 * 60_000, String(loginFailureDelayMs(12)));
check('fler än tolv fel ger högst 30 minuter', loginFailureDelayMs(500) === 30 * 60_000);
check('skalan kan korta väntan i test', loginFailureDelayMs(5, { scale: 0.01 }) === 600,
  String(loginFailureDelayMs(5, { scale: 0.01 })));
check('produktion ignorerar LOGIN_DELAY_SCALE',
  loginDelayScale({ NODE_ENV: 'production', LOGIN_DELAY_SCALE: '0' }) === 1);
check('test får använda LOGIN_DELAY_SCALE=0',
  loginDelayScale({ NODE_ENV: 'test', LOGIN_DELAY_SCALE: '0' }) === 0);
check('trösklarna är sorterade från högst till lägst',
  LOGIN_FAILURE_TIERS.every((tier, index) => index === 0 || LOGIN_FAILURE_TIERS[index - 1].failures > tier.failures));

// Kön får bara släppa in maxWaiters samtidiga väntande svar. När den är full
// skickas svaret direkt, så en anstormning kan inte hålla obegränsat med sockets.
{
  const gate = createLoginDelayGate({ maxWaiters: 1 });
  const first = gate.wait(120);
  const second = await gate.wait(120);
  check('andra väntan hoppas över när kön är full', second.waited === false && second.skipped === true,
    JSON.stringify(second));
  const started = Date.now();
  const firstResult = await first;
  check('första väntan fullföljs', firstResult.waited === true, JSON.stringify(firstResult));
  check('väntan varar ungefär utsatt tid', Date.now() - started >= 100, `${Date.now() - started} ms`);
  check('kön är tom efter väntan', gate.stats().waiters === 0, JSON.stringify(gate.stats()));
}

// H3.7.13: taket är 32 samtidiga väntande svar i drift. En anstormning kan
// alltså inte hålla obegränsat med sockets, och kön töms när väntan avbryts.
{
  const gate = createLoginDelayGate();
  check('standardtaket är 32 väntande svar', gate.stats().maxWaiters === 32, JSON.stringify(gate.stats()));
  const waits = Array.from({ length: 32 }, () => gate.wait(60_000));
  await new Promise((resolve) => setTimeout(resolve, 20));
  check('32 väntande fyller kön', gate.stats().waiters === 32, JSON.stringify(gate.stats()));
  const overflow = await gate.wait(60_000);
  check('den 33:e väntan hoppas över direkt', overflow.skipped === true && overflow.waited === false,
    JSON.stringify(overflow));
  const eventLoopStart = Date.now();
  await new Promise((resolve) => setTimeout(resolve, 10));
  check('32 väntande svar blockerar inte event-loopen', Date.now() - eventLoopStart < 500,
    `${Date.now() - eventLoopStart} ms`);
  const cancelled = gate.cancelAll();
  check('cancelAll avbryter alla 32 väntande', cancelled === 32, String(cancelled));
  const results = await Promise.all(waits);
  check('avbrutna väntan svarar direkt med cancelled',
    results.every((entry) => entry.cancelled === true && entry.waited === false),
    JSON.stringify(results[0]));
  check('kön och räknarna är nollställda efter avbrott',
    gate.stats().waiters === 0 && gate.stats().cancelledWaits === 32, JSON.stringify(gate.stats()));
}

// H3.7.13: en klient som kopplar ner avbryter sin egen väntan direkt, så en
// angripare inte kan fylla de 32 platserna med övergivna timers.
{
  const gate = createLoginDelayGate({ maxWaiters: 4 });
  const controller = new AbortController();
  const pending = gate.wait(60_000, { signal: controller.signal });
  await new Promise((resolve) => setTimeout(resolve, 10));
  check('väntan registreras med signal', gate.stats().waiters === 1, JSON.stringify(gate.stats()));
  controller.abort();
  const result = await pending;
  check('avbruten signal ger cancelled utan att vänta', result.cancelled === true && result.waited === false,
    JSON.stringify(result));
  check('signalen frigör vänteplatsen', gate.stats().waiters === 0, JSON.stringify(gate.stats()));

  const already = new AbortController();
  already.abort();
  const immediate = await gate.wait(60_000, { signal: already.signal });
  check('en redan avbruten signal väntar inte alls', immediate.cancelled === true, JSON.stringify(immediate));

  const zero = await gate.wait(0);
  check('noll fördröjning ger ingen väntan', zero.waited === false && zero.cancelled === false, JSON.stringify(zero));
}

// H3.7.14 (H-1): en väntan som startar EFTER cancelAll får inte skapa en timer.
// Annars kan en verifiering som pågick vid SIGTERM starta en 30-minutersväntan
// efter att kön redan avbrutits, och avstängningen tvingas till exit 1.
{
  const gate = createLoginDelayGate();
  gate.cancelAll();
  const started = Date.now();
  const late = await gate.wait(60_000);
  check('väntan efter cancelAll avbryts direkt', late.cancelled === true && late.waited === false,
    JSON.stringify(late));
  check('väntan efter cancelAll tar ingen tid', Date.now() - started < 100, `${Date.now() - started} ms`);
  check('sen väntan räknas som avbruten', gate.stats().cancelledWaits === 1, JSON.stringify(gate.stats()));
}

// ------------------------------------------------------------------- server
const app = await startServer({ label: 'm1-lockout', env: { LOGIN_DELAY_SCALE: '0' } });

try {
  // 1–2: fem fel följt av rätt lösenord. Ingen spärr får uppstå.
  {
    const api = app.client();
    const user = await app.register({ client: api, name: 'Rätt ägare', password: PASSWORD });
    check('kontot kan registreras', user.result.status === 201, user.result.text);

    let rejected = 0;
    for (let i = 0; i < 5; i += 1) {
      const attempt = await app.client().post('/api/auth/login', { email: user.payload.email, password: WRONG });
      if (attempt.status === 401 && attempt.body?.error?.code === 'BAD_LOGIN') rejected += 1;
    }
    check('fem felaktiga lösenord nekas med 401', rejected === 5, `nekade ${rejected}`);

    const correct = await app.client().post('/api/auth/login', { email: user.payload.email, password: PASSWORD });
    check('rätt lösenord fungerar direkt efter fem fel', correct.status === 200, correct.text);

    const db = app.openDb();
    try {
      const row = db.prepare('SELECT count FROM rate_limits WHERE key = ?').get(failureKey(user.payload.email));
      check('rätt lösenord nollställer felräknaren', !row, JSON.stringify(row));
      const leaked = db.prepare("SELECT key FROM rate_limits WHERE key LIKE 'login:fail:%'").all();
      check('räknarnyckeln innehåller aldrig adressen',
        leaked.every((entry) => !entry.key.includes('@') && !entry.key.includes(user.payload.email)));
      check('räknarnyckeln är den förväntade hashen',
        leaked.every((entry) => entry.key === failureKey(user.payload.email))
        || leaked.length === 0, JSON.stringify(leaked));
    } finally {
      db.close();
    }
  }

  // 3: attacker från en annan IP-adress kan inte låsa kontot. Den betrodda
  // proxyn i provet läser X-Forwarded-For från höger, så angriparens anrop får
  // en egen IP-räknare medan offret använder socket-adressen.
  {
    const proxied = await startServer({
      label: 'm1-annan-ip',
      env: { LOGIN_DELAY_SCALE: '0', TRUST_PROXY: '1', TRUST_PROXY_HOPS: '1' },
    });
    try {
      const account = await proxied.register({ name: 'Utsatt', password: PASSWORD });
      check('det utsatta kontot kan registreras', account.result.status === 201, account.result.text);

      // 12 fel räcker för att nå det högsta trappsteget. Räknaren är per konto,
      // inte per IP, så de ska påverka svarstiden för fel – inte åtkomsten.
      let failed = 0;
      for (let i = 0; i < 12; i += 1) {
        const attempt = await proxied.client().post('/api/auth/login', {
          email: account.payload.email, password: WRONG,
        }, { headers: { 'X-Forwarded-For': `198.51.100.${20 + i}` } });
        if (attempt.status === 401) failed += 1;
      }
      check('tolv attacker från andra IP-adresser nekades utan spärr', failed === 12, `nekade ${failed}`);

      const correct = await proxied.client().post('/api/auth/login', {
        email: account.payload.email, password: PASSWORD,
      });
      check('rätt lösenord fungerar efter attacker från andra IP-adresser', correct.status === 200, correct.text);
    } finally {
      await proxied.stop();
    }
  }

  // 4: IP-gränsen finns kvar och är fortfarande hård.
  {
    let blocked = null;
    let statuses = [];
    for (let i = 0; i < 52; i += 1) {
      const attempt = await app.client().post('/api/auth/login', {
        email: `saknas-${i}@example.test`, password: WRONG,
      });
      statuses.push(attempt.status);
      if (attempt.status === 429) { blocked = attempt; break; }
    }
    check('IP-gränsen svarar 429 efter högst 50 fel',
      blocked?.status === 429 && blocked.body?.error?.code === 'RATE_LIMITED',
      `statuses=${statuses.join(',')}`);
    check('IP-gränsen förklarar väntetiden', Boolean(blocked) && /Vänta \d+ sekunder/.test(blocked.text),
      blocked?.text ?? '');
  }

  // 4b: en lyckad inloggning nollställer den mjuka IP-räknaren (skol-NAT) men
  // aldrig den hårda. Annars kunde ett eget giltigt konto ge en ny gissningskvot
  // per inloggning, och IP-gränsen vore verkningslös mot en angripare.
  {
    const fresh = await startServer({ label: 'm1-hard-ip', env: { LOGIN_DELAY_SCALE: '0' } });
    try {
      const account = await fresh.register({ name: 'NAT-skola', password: PASSWORD });
      check('NAT-kontot kan registreras', account.result.status === 201, account.result.text);
      for (let i = 0; i < 3; i += 1) {
        await fresh.client().post('/api/auth/login', { email: account.payload.email, password: WRONG });
      }
      const ok = await fresh.client().post('/api/auth/login', {
        email: account.payload.email, password: PASSWORD,
      });
      check('rätt lösenord efter tre fel ger 200', ok.status === 200, ok.text);

      const db = fresh.openDb();
      try {
        const soft = db.prepare('SELECT count FROM rate_limits WHERE key = ?').get('login:ip:127.0.0.1');
        const hard = db.prepare('SELECT count FROM rate_limits WHERE key = ?').get('login:ip-hard:127.0.0.1');
        check('mjuka IP-räknaren nollställs vid lyckad inloggning', !soft, JSON.stringify(soft));
        check('hårda IP-räknaren behåller sina fel', Number(hard?.count) === 3, JSON.stringify(hard));
        // Simulera en angripare som har nått taket utan att skicka 200 anrop.
        db.prepare(`INSERT INTO rate_limits (key, count, limit_value, reset_at) VALUES (?, 200, 200, ?)
          ON CONFLICT(key) DO UPDATE SET count = 200, limit_value = 200, reset_at = excluded.reset_at`)
          .run('login:ip-hard:127.0.0.1', Date.now() + 60_000);
      } finally {
        db.close();
      }

      const blocked = await fresh.client().post('/api/auth/login', {
        email: account.payload.email, password: PASSWORD,
      });
      check('hård IP-gräns ger 429 även med rätt lösenord', blocked.status === 429, blocked.text);
      check('den hårda gränsen anger väntetid', /Vänta \d+ sekunder/.test(blocked.text), blocked.text);
    } finally {
      await fresh.stop();
    }
  }
} finally {
  await app.stop();
}

// 5: känd och okänd adress ger samma svar, och en okänd adress spärras inte.
// Egen server: IP-gränsen i föregående prov gäller i 15 minuter och skulle
// annars svara 429 för alla nya försök från samma adress.
{
  const app4 = await startServer({ label: 'm1-upprakning', env: { LOGIN_DELAY_SCALE: '0' } });
  try {
    const known = await app4.register({ name: 'Känd', password: PASSWORD });
    const unknownEmail = 'finns-inte-har@example.test';
    let unknownRejected = 0;
    for (let i = 0; i < 6; i += 1) {
      const attempt = await app4.client().post('/api/auth/login', { email: unknownEmail, password: WRONG });
      if (attempt.status === 401) unknownRejected += 1;
    }
    const knownResponse = await app4.client().post('/api/auth/login', { email: known.payload.email, password: WRONG });
    const unknownResponse = await app4.client().post('/api/auth/login', { email: unknownEmail, password: WRONG });
    const sameBody = knownResponse.body?.error?.code === unknownResponse.body?.error?.code
      && knownResponse.body?.error?.message === unknownResponse.body?.error?.message;
    check('sex fel mot okänd adress ger 401, aldrig 429', unknownRejected === 6, `nekade ${unknownRejected}`);
    check('känd och okänd adress får samma felkod och text', sameBody,
      `${knownResponse.text} / ${unknownResponse.text}`);
  } finally {
    await app4.stop();
  }
}

// 6: samtidiga fel räknas atomiskt och scrypt-kön svarar kontrollerat.
{
  const app2 = await startServer({ label: 'm1-samtidig', env: { LOGIN_DELAY_SCALE: '0' } });
  try {
    const user = await app2.register({ name: 'Samtidig', password: PASSWORD });
    check('kontot för samtidighetsprovet kan registreras', user.result.status === 201, user.result.text);

    const attempts = await Promise.all(Array.from({ length: 6 }, () => app2.client()
      .post('/api/auth/login', { email: user.payload.email, password: WRONG })));
    const statuses = attempts.map((attempt) => attempt.status);
    const rejected = statuses.filter((status) => status === 401).length;
    const busy = statuses.filter((status) => status === 503).length;
    check('samtidiga fel ger 401 eller kontrollerat 503, aldrig 500',
      statuses.every((status) => status === 401 || status === 503) && rejected + busy === 6,
      `statuses=${statuses.join(',')}`);

    const db = app2.openDb();
    let count = null;
    try {
      count = db.prepare('SELECT count FROM rate_limits WHERE key = ?').get(failureKey(user.payload.email))?.count ?? 0;
    } finally {
      db.close();
    }
    check('räknaren stämmer med antalet verifierade fel', Number(count) === rejected,
      `räknare ${count}, nekade ${rejected}`);

    const correct = await app2.client().post('/api/auth/login', { email: user.payload.email, password: PASSWORD });
    check('rätt lösenord fungerar efter samtidiga fel', correct.status === 200, correct.text);
  } finally {
    await app2.stop();
  }
}

// 7: fördröjningen blockerar inte event-loopen. Skalan 0.01 ger 600 ms i
// stället för 60 sekunder, så provet kan köras i sviten.
{
  const app3 = await startServer({ label: 'm1-vantan', env: { LOGIN_DELAY_SCALE: '0.01' } });
  try {
    const user = await app3.register({ name: 'Väntan', password: PASSWORD });
    check('kontot för vänteprovet kan registreras', user.result.status === 201, user.result.text);

    for (let i = 0; i < 5; i += 1) {
      await app3.client().post('/api/auth/login', { email: user.payload.email, password: WRONG });
    }

    const pending = app3.client().post('/api/auth/login', { email: user.payload.email, password: WRONG });
    await new Promise((resolve) => setTimeout(resolve, 80));
    const healthStarted = Date.now();
    const health = await app3.client().get('/api/health');
    const healthMs = Date.now() - healthStarted;
    check('hälsokontrollen svarar medan inloggningen väntar', health.status === 200 && healthMs < 300,
      `status ${health.status}, ${healthMs} ms`);

    const waited = await pending;
    check('det sjätte felet svarar efter fördröjningen', waited.status === 401, waited.text);
    check('servern lever efter väntan', app3.alive(), app3.log().slice(-300));
  } finally {
    await app3.stop();
  }
}

// 8: M-1-fällan via intagskontrollen (H3.7.13). Fyra väntande fel på samma
// konto höll tidigare kontots alla fyra intagsplatser i upp till 30 minuter,
// så rätt lösenord fick 503 utan att någonsin kontrolleras. Nu lämnas platsen
// tillbaka innan väntan. Skalan 0.08 ger cirka 4,8 s väntan.
{
  const app5 = await startServer({ label: 'm1-delay-slot', env: { LOGIN_DELAY_SCALE: '0.08' } });
  try {
    const user = await app5.register({ name: 'Väntande fel', password: PASSWORD });
    check('kontot för intagsprovet kan registreras', user.result.status === 201, user.result.text);

    const pending = Array.from({ length: 4 }, () => app5.client().post('/api/auth/login', {
      email: user.payload.email, password: WRONG,
    }));
    // Vänta tills alla fyra har räknats upp och sover i fördröjningen.
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const started = Date.now();
    const correct = await app5.client().post('/api/auth/login', {
      email: user.payload.email, password: PASSWORD,
    });
    const correctMs = Date.now() - started;
    check('rätt lösenord ger 200 medan fyra fel väntar på samma konto',
      correct.status === 200, `${correct.status} ${correct.text.slice(0, 80)}`);
    check('rätt lösenord väntar inte bakom de väntande felen', correctMs < 1500, `${correctMs} ms`);

    const settled = await Promise.all(pending);
    check('de fyra väntande felen svarar 401 efter sin fördröjning',
      settled.every((entry) => entry.status === 401), settled.map((entry) => entry.status).join(','));
    check('servern lever efter provet', app5.alive(), app5.log().slice(-200));
  } finally {
    await app5.stop();
  }
}

process.exit(summary() === 0 ? 0 : 1);
