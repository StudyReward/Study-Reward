// H3.6.62: tester för den begränsade scrypt-kön.
//
// Enhetstesterna använder kontrollerade löften och korta tidsgränser, så att
// aktivtak, kötak, frigöring och timeout kan mätas exakt. Integrationstesterna
// mättar den riktiga serverns kö via HTTP och kontrollerar att svaret blir 503
// (aldrig 500), att kön återhämtar sig och att minnet inte växer okontrollerat.
import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';

import { check, summary, startServer } from '../support/server-harness.mjs';
import {
  createScryptQueue, ScryptQueueFullError, ScryptQueueTimeoutError, ScryptQueueCancelledError,
  DEFAULT_SCRYPT_QUEUE,
} from '../../server/scrypt-queue.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

const agent = new http.Agent({ keepAlive: false, maxSockets: 120 });

function postJson(port, path, body) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = http.request({
      host: '127.0.0.1',
      port,
      path,
      method: 'POST',
      agent,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        'X-Requested-With': 'studyreward',
      },
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', reject);
    req.end(payload);
  });
}

function rssKb(pid) {
  try {
    const status = fs.readFileSync(`/proc/${pid}/status`, 'utf8');
    return Number(/VmRSS:\s+(\d+)\s+kB/.exec(status)?.[1] ?? 0);
  } catch {
    return 0;
  }
}

const usersIn = (db) => db.prepare('SELECT COUNT(*) AS n FROM users').get().n;

try {
  // ------------------------------------------------------------ enhet: tak
  check('standardkonfigurationen är 2 aktiva, 16 väntande, 5 s väntetid',
    DEFAULT_SCRYPT_QUEUE.maxActive === 2
    && DEFAULT_SCRYPT_QUEUE.maxWaiting === 16
    && DEFAULT_SCRYPT_QUEUE.waitTimeoutMs === 5000, JSON.stringify(DEFAULT_SCRYPT_QUEUE));

  const queue = createScryptQueue({ maxActive: 2, maxWaiting: 2, waitTimeoutMs: 2000 });
  const gates = [deferred(), deferred(), deferred(), deferred()];
  const running = gates.map((gate) => queue.run(() => gate.promise));
  await sleep(10);
  check('två aktiva och två väntande ryms', JSON.stringify(queue.stats()) === JSON.stringify({ active: 2, waiting: 2, maxActive: 2, maxWaiting: 2 }),
    JSON.stringify(queue.stats()));

  let fullError = null;
  try {
    await queue.run(async () => 'ska-inte-koras');
  } catch (error) {
    fullError = error;
  }
  check('en femte uppgift avvisas när kön är full', fullError instanceof ScryptQueueFullError, String(fullError));
  check('kön-full-felet är SCRYPT_BUSY med Retry-After', fullError?.code === 'SCRYPT_BUSY' && fullError?.retryAfter === 2);
  check('en avvisad uppgift ökar inte väntande', queue.stats().waiting === 2);

  gates[0].resolve('ett');
  await sleep(10);
  check('en frigjord plats tas av första väntande', queue.stats().active === 2 && queue.stats().waiting === 1,
    JSON.stringify(queue.stats()));
  gates[1].resolve('två');
  gates[2].resolve('tre');
  gates[3].resolve('fyra');
  const settled = await Promise.all(running);
  check('alla fyra uppgifterna slutförs', settled.join(',') === 'ett,två,tre,fyra', settled.join(','));
  check('kön är tom efter avslutade uppgifter', queue.stats().active === 0 && queue.stats().waiting === 0,
    JSON.stringify(queue.stats()));

  // ------------------------------------------- enhet: fel frigör kapacitet
  const failQueue = createScryptQueue({ maxActive: 1, maxWaiting: 1, waitTimeoutMs: 1000 });
  const first = failQueue.run(async () => { throw new Error('simulerat fel'); });
  const firstRejected = await first.then(() => false, () => true);
  check('ett uppgiftsfel fortplantas', firstRejected === true);
  const afterFailure = await failQueue.run(async () => 'efter-fel');
  check('kön fortsätter efter ett uppgiftsfel', afterFailure === 'efter-fel'
    && failQueue.stats().active === 0 && failQueue.stats().waiting === 0, JSON.stringify(failQueue.stats()));

  // --------------------------------------------------- enhet: timeout
  const timeoutQueue = createScryptQueue({ maxActive: 1, maxWaiting: 1, waitTimeoutMs: 50 });
  const blocker = deferred();
  const blockerRun = timeoutQueue.run(() => blocker.promise);
  await sleep(5);
  let timeoutError = null;
  const timed = timeoutQueue.run(async () => 'ska-inte-koras');
  try { await timed; } catch (error) { timeoutError = error; }
  check('en väntande post får en tidsgräns', timeoutError instanceof ScryptQueueTimeoutError, String(timeoutError));
  check('timeout frigör köplatsen', timeoutQueue.stats().active === 1 && timeoutQueue.stats().waiting === 0,
    JSON.stringify(timeoutQueue.stats()));
  blocker.resolve('klar');
  await blockerRun;
  check('efter timeout kan nästa uppgift köras',
    (await timeoutQueue.run(async () => 'nästa')) === 'nästa' && timeoutQueue.stats().active === 0);

  // ------------------------------------------- enhet: många, inget läckage
  const bulkQueue = createScryptQueue({ maxActive: 2, maxWaiting: 4, waitTimeoutMs: 1000 });
  const bulks = [];
  for (let i = 0; i < 100; i += 1) bulks.push(await bulkQueue.run(async () => i));
  check('100 uppgifter slutförs utan att kön växer', bulks.length === 100 && bulkQueue.stats().active === 0
    && bulkQueue.stats().waiting === 0, JSON.stringify(bulkQueue.stats()));
  const held = [deferred(), deferred()];
  const heldRuns = held.map((gate) => bulkQueue.run(() => gate.promise));
  await sleep(10);
  const attempts = Array.from({ length: 40 }, (_, i) => bulkQueue.run(async () => i)
    .then((value) => ({ ok: true, value }), (error) => ({ ok: false, code: error.code })));
  await sleep(10);
  check('kötaket fylls till exakt fyra väntande', bulkQueue.stats().waiting === 4, JSON.stringify(bulkQueue.stats()));
  held.forEach((gate) => gate.resolve('klar'));
  const outcomes = await Promise.all(attempts);
  const rejected = outcomes.filter((entry) => !entry.ok && entry.code === 'SCRYPT_BUSY').length;
  check('överskjutande uppgifter avvisas direkt och kön töms', rejected === 36
    && outcomes.filter((entry) => entry.ok).length === 4
    && bulkQueue.stats().active === 0 && bulkQueue.stats().waiting === 0,
    `rejected=${rejected} ok=${outcomes.filter((entry) => entry.ok).length} ${JSON.stringify(bulkQueue.stats())}`);
  await Promise.all(heldRuns);

  // ------------------------------------- enhet: tidig avvisning (H3.6.97)
  // Kön mäter körtiden och avvisar en post direkt när dess förväntade
  // sluttid ligger utanför tidsgränsen. Det ger samma 503 utan fem sekunders
  // väntan. Utan värdet (estimateInitialMs=null) är beteendet som förut.
  const measuredQueue = createScryptQueue({
    maxActive: 2, maxWaiting: 16, waitTimeoutMs: 5000, estimateInitialMs: 700,
  });
  const measureGates = [deferred(), deferred()];
  const measureRuns = measureGates.map((gate) => measuredQueue.run(() => gate.promise));
  await sleep(10);
  check('tidig avvisning: två aktiva och ingen väntande från start',
    measuredQueue.stats().active === 2 && measuredQueue.stats().waiting === 0,
    JSON.stringify(measuredQueue.stats()));
  const admitted = [];
  for (let i = 0; i < 16; i += 1) {
    // Hög prioritet: bara högprioriterade arbeten avvisas i förtid.
    admitted.push(measuredQueue.run(() => Promise.resolve(i), { priority: 'high' })
      .then(() => 'ok', (error) => error.code));
  }
  await sleep(20);
  const earlyDiagnostics = measuredQueue.diagnostics();
  // Med 700 ms per job och 5 s väntetid ryms 10 väntande poster. De sex
  // överskjutande avvisas direkt i stället för att vänta i fem sekunder.
  check('tidig avvisning: poster som inte hinner klart avvisas direkt',
    earlyDiagnostics.earlyRejections === 6 && earlyDiagnostics.waiting === 10,
    JSON.stringify(earlyDiagnostics));
  check('tidig avvisning: kön överskrider aldrig taken',
    earlyDiagnostics.active <= 2 && earlyDiagnostics.waiting <= 16,
    JSON.stringify(earlyDiagnostics));
  check('tidig avvisning: en avvisad post lämnar ingen plats upptagen',
    earlyDiagnostics.active === 2
    && earlyDiagnostics.waiting + earlyDiagnostics.earlyRejections === 16,
    JSON.stringify(earlyDiagnostics));
  measureGates.forEach((gate) => gate.resolve('klar'));
  await Promise.all(measureRuns);
  const earlyOutcomes = await Promise.all(admitted);
  check('tidig avvisning: bara de köade posterna körs',
    earlyOutcomes.filter((value) => value === 'ok').length === 10
    && earlyOutcomes.filter((value) => value === 'SCRYPT_BUSY').length === 6,
    JSON.stringify(earlyOutcomes));
  check('tidig avvisning: kön töms efteråt', measuredQueue.stats().active === 0
    && measuredQueue.stats().waiting === 0, JSON.stringify(measuredQueue.stats()));

  const noEstimate = createScryptQueue({ maxActive: 2, maxWaiting: 16, waitTimeoutMs: 5000 });
  const noEstimateGates = [deferred(), deferred()];
  const noEstimateRuns = noEstimateGates.map((gate) => noEstimate.run(() => gate.promise));
  await sleep(10);
  const queued = [];
  for (let i = 0; i < 8; i += 1) queued.push(noEstimate.run(() => Promise.resolve(i), { priority: 'high' }));
  await sleep(10);
  check('utan mätvärde köas posterna som förut (ingen tidig avvisning)',
    noEstimate.stats().waiting === 8 && noEstimate.diagnostics().earlyRejections === 0,
    JSON.stringify(noEstimate.stats()));
  noEstimateGates.forEach((gate) => gate.resolve('klar'));
  await Promise.all(noEstimateRuns);
  await Promise.all(queued);

  // ------------------------- enhet: mätningens gränser och återhämtning
  // H3.6.98 (§4): uppskattningen får aldrig bli orimlig. Ett enstaka mycket
  // långsamt arbete (t.ex. en CPU-stall) får inte höja mätningen över 10 s,
  // och ett mycket snabbt arbete får inte sänka den under 10 ms. Ett långsamt
  // arbete får inte heller stänga av kön permanent: efter några normala
  // arbeten ska nya poster köas igen i stället för att avvisas i förtid.
  //
  // Tiden stubbas med Date.now, så testet är oberoende av maskinens hastighet
  // och sömntimers. Varje steg är deterministiskt.
  const realNow = Date.now;
  try {
    let clock = 1_000_000;
    Date.now = () => clock;

    const lowClamp = createScryptQueue({ maxActive: 1, maxWaiting: 4, waitTimeoutMs: 5000 });
    await lowClamp.run(async () => { clock += 1; });
    check('ett 1 ms-arbete klampas upp till 10 ms', lowClamp.diagnostics().measuredMs === 10,
      String(lowClamp.diagnostics().measuredMs));

    const highClamp = createScryptQueue({ maxActive: 1, maxWaiting: 4, waitTimeoutMs: 5000 });
    await highClamp.run(async () => { clock += 60_000; });
    check('ett 60 s-arbete klampas ned till 10 000 ms', highClamp.diagnostics().measuredMs === 10_000,
      String(highClamp.diagnostics().measuredMs));

    const ewma = createScryptQueue({ maxActive: 1, maxWaiting: 4, waitTimeoutMs: 5000, estimateInitialMs: 1000 });
    await ewma.run(async () => { clock += 2000; });
    check('glidande medelvärde väger 70/30', ewma.diagnostics().measuredMs === 1300,
      String(ewma.diagnostics().measuredMs));

    const recovery = createScryptQueue({ maxActive: 2, maxWaiting: 16, waitTimeoutMs: 5000 });
    await recovery.run(async () => { clock += 60_000; });
    check('ett långsamt arbete ger 10 000 ms', recovery.diagnostics().measuredMs === 10_000);
    for (let index = 0; index < 8; index += 1) {
      await recovery.run(async () => { clock += 100; });
    }
    const recovered = recovery.diagnostics();
    check('mätningen återhämtar sig efter ett långsamt arbete',
      recovered.measuredMs < 2000 && recovered.measuredMs >= 100,
      JSON.stringify(recovered));
    check('den förväntade sluttiden ligger inom tidsgränsen efter återhämtning',
      recovered.projectedFinishMs > 0 && recovered.projectedFinishMs < 5000,
      String(recovered.projectedFinishMs));

    const gates = [deferred(), deferred()];
    const active = gates.map((gate) => recovery.run(() => gate.promise));
    await sleep(5);
    const queuedAfterRecovery = recovery.run(async () => { clock += 100; });
    await sleep(5);
    check('nya poster köas igen efter återhämtning', recovery.stats().waiting === 1,
      JSON.stringify(recovery.stats()));
    gates.forEach((gate) => gate.resolve('klar'));
    await Promise.all([...active, queuedAfterRecovery]);
    check('kön töms efter återhämtningstestet', recovery.stats().active === 0
      && recovery.stats().waiting === 0, JSON.stringify(recovery.stats()));
  } finally {
    Date.now = realNow;
  }

  // ------- enhet: väntetidsavbrott upptäcks när jobben tar längre tid
  // H3.6.98 (granskning): en post som släpptes in när kön var tom kunde bli
  // omsprungen när jobben visade sig ta längre tid, och fick 503 först efter
  // hela tidsgränsen (5 s). Nu omprövas varje väntande post när ett jobb blir
  // klart, och en post som inte hinner får sitt 503 direkt. Kontrollen kan
  // bara avvisa fler, aldrig släppa in fler.
  const realNowAfterRecovery = Date.now;
  try {
    let clock = 1_000_000;
    Date.now = () => clock;
    const doomed = createScryptQueue({ maxActive: 2, maxWaiting: 16, waitTimeoutMs: 5000 });
    const gateA = deferred();
    const gateB = deferred();
    const runs = [
      doomed.run(async () => { await gateA.promise; clock += 1000; }),
      doomed.run(async () => { await gateB.promise; clock += 1000; }),
    ];
    await sleep(5);
    check('väntetidsavbrott: två aktiva och ingen väntande från start',
      doomed.stats().active === 2 && doomed.stats().waiting === 0, JSON.stringify(doomed.stats()));
    const outcomes = [];
    for (let index = 0; index < 12; index += 1) {
      // Hög prioritet: väntetidsavbrottet gäller högprioriterade poster.
      // Lågprioriterade får alltid sin fulla väntetid (H3.7.13).
      outcomes.push(doomed.run(async () => { clock += 100; return index; }, { priority: 'high' })
        .then(() => 'ok', (error) => error.code));
    }
    await sleep(5);
    check('väntetidsavbrott: tolv poster köas när ingen uppskattning finns',
      doomed.stats().waiting === 12, JSON.stringify(doomed.stats()));

    clock += 1000; // det första jobbet tar 1 s, dubbelt mot tidigare antagande
    gateA.resolve();
    await sleep(20);
    const afterFirst = doomed.diagnostics();
    check('väntetidsavbrott: poster som inte hinner klart avvisas vid nästa avslut',
      afterFirst.timedOutWaiters > 0, JSON.stringify(afterFirst));
    check('väntetidsavbrott: avslagen sker långt före tidsgränsen',
      clock < 1_000_000 + 3000, `${clock - 1_000_000} ms`);

    gateB.resolve();
    await Promise.all(runs);
    const settled = await Promise.all(outcomes);
    check('väntetidsavbrott: varje post får ett svar',
      settled.every((value) => value === 'ok' || value === 'SCRYPT_BUSY'), JSON.stringify(settled));
    check('väntetidsavbrott: kön töms', doomed.stats().active === 0 && doomed.stats().waiting === 0,
      JSON.stringify(doomed.stats()));
    check('väntetidsavbrott: ingen post väntade till 5-sekundstimer',
      clock - 1_000_000 < 5000, `${clock - 1_000_000} ms`);
  } finally {
    Date.now = realNowAfterRecovery;
  }

  // --------------------- enhet: prioritet, rättvisa och avbrott (H3.7.13)
  // Högprioriterade arbeten (inloggning) får gå före lågprioriterade
  // (registrering/återställning), men ett tak garanterar att de
  // lågprioriterade inte svälts ut. Avbrott vid avstängning frigör alla
  // väntande platser och rensar deras timers.
  {
    const priorityQueue = createScryptQueue({ maxActive: 1, maxWaiting: 8, waitTimeoutMs: 5000 });
    const blocker = deferred();
    const activeRun = priorityQueue.run(() => blocker.promise);
    await sleep(10);
    const order = [];
    const lowRuns = [1, 2, 3].map((index) => priorityQueue.run(async () => {
      order.push(`low${index}`);
      await sleep(1);
      return index;
    }, { priority: 'low' }));
    await sleep(10);
    const highRun = priorityQueue.run(async () => {
      order.push('high');
      await sleep(1);
    }, { priority: 'high' });
    await sleep(10);
    const queued = priorityQueue.diagnostics();
    check('högprioriterat arbete köas före lågprioriterade',
      queued.highWaiting === 1 && queued.lowWaiting === 3, JSON.stringify(queued));
    blocker.resolve();
    await Promise.all([activeRun, highRun, ...lowRuns]);
    check('högprioriterat arbete körs före de köade lågprioriterade', order[0] === 'high', order.join(','));
    check('prioritetskön töms utan att taken ändras',
      priorityQueue.stats().active === 0 && priorityQueue.stats().waiting === 0
      && priorityQueue.stats().maxActive === 1 && priorityQueue.stats().maxWaiting === 8,
      JSON.stringify(priorityQueue.stats()));
  }

  {
    // Taket maxConsecutiveHigh=2: efter två högprioriterade starter i rad
    // släpps ett lågprioriterat arbete fram. Utan taket skulle en login-burst
    // kunna skjuta upp registreringar obegränsat.
    const fairQueue = createScryptQueue({
      maxActive: 1, maxWaiting: 16, waitTimeoutMs: 5000, maxConsecutiveHigh: 2,
    });
    const gate = deferred();
    const firstRun = fairQueue.run(() => gate.promise);
    await sleep(10);
    const order = [];
    for (let index = 0; index < 4; index += 1) {
      fairQueue.run(async () => { order.push(`low${index}`); }, { priority: 'low' });
    }
    for (let index = 0; index < 4; index += 1) {
      fairQueue.run(async () => { order.push(`high${index}`); }, { priority: 'high' });
    }
    await sleep(10);
    gate.resolve();
    await firstRun;
    await sleep(100);
    const firstLow = order.findIndex((entry) => entry.startsWith('low'));
    const thirdHigh = order.findIndex((entry) => entry === 'high2');
    check('ett lågprioriterat arbete släpps fram efter taket för högprioriterade',
      firstLow !== -1 && (thirdHigh === -1 || firstLow < thirdHigh), order.join(','));
    check('rättvis kön slutför alla arbeten', order.length === 8, order.join(','));
  }

  {
    // Avbrott: kön töms och varje väntande får ett kontrollerat SCRYPT_BUSY.
    // Tidsgränsen är 60 s; om timern inte rensades skulle testet hänga.
    const cancelQueue = createScryptQueue({ maxActive: 1, maxWaiting: 4, waitTimeoutMs: 60_000 });
    const blocker = deferred();
    const activeRun = cancelQueue.run(() => blocker.promise);
    await sleep(10);
    const waitingHigh = cancelQueue.run(async () => 'high');
    const waitingLow = cancelQueue.run(async () => 'low', { priority: 'low' });
    await sleep(10);
    check('två väntande poster finns före avbrottet', cancelQueue.stats().waiting === 2,
      JSON.stringify(cancelQueue.stats()));
    const cancelled = cancelQueue.cancelWaiting();
    check('avbrottet frigör alla väntande platser', cancelled === 2
      && cancelQueue.stats().waiting === 0 && cancelQueue.stats().active === 1,
      JSON.stringify(cancelQueue.stats()));
    const outcomes = await Promise.allSettled([waitingHigh, waitingLow]);
    check('avbrutna poster får SCRYPT_BUSY med Retry-After', outcomes.every((entry) => entry.status === 'rejected'
      && entry.reason instanceof ScryptQueueCancelledError
      && entry.reason.code === 'SCRYPT_BUSY' && entry.reason.retryAfter === 2),
      outcomes.map((entry) => String(entry.reason?.name)).join(','));
    check('avbrottet räknas i diagnostiken', cancelQueue.diagnostics().cancelledWaiters === 2,
      JSON.stringify(cancelQueue.diagnostics()));
    blocker.resolve();
    await activeRun;
    check('det aktiva arbetet avslutas normalt efter avbrottet',
      cancelQueue.stats().active === 0 && (await cancelQueue.run(async () => 'efter')) === 'efter',
      JSON.stringify(cancelQueue.stats()));
  }

  // ------------------------------------------------- integration: servern
  const server = await startServer({ label: 'scrypt-queue' });
  try {
    const registered = await server.register({ password: 'Password12345' });
    check('testkontot skapades', registered.result.status === 201, registered.result.text);
    const email = registered.payload.email;
    const db = server.openDb();
    const usersBefore = usersIn(db);
    db.close();

    const baselineRss = rssKb(server.pid());
    const start = Date.now();
    const burst = await Promise.all(Array.from({ length: 30 }, () => postJson(server.port, '/api/auth/login', {
      email, password: 'Password12345',
    })));
    const elapsed = Date.now() - start;
    const statuses = burst.map((entry) => entry.status);
    const okCount = statuses.filter((status) => status === 200).length;
    const busy = burst.filter((entry) => entry.status === 503);
    check('en burst från en källa ger fyra insläpp och 503 för resten', okCount === 4 && busy.length === 26,
      `200=${okCount} 503=${busy.length} alla=${JSON.stringify(statuses)}`);
    check('inga 500 eller trasiga svar under kötryck',
      statuses.every((status) => status === 200 || status === 503), JSON.stringify(statuses));
    check('503-svaret är SERVICE_BUSY med Retry-After',
      busy.length > 0 && busy.every((entry) => entry.headers['retry-after'] === '2'
        && JSON.parse(entry.body).error.code === 'SERVICE_BUSY'), busy[0] && JSON.stringify(busy[0]));
    check('503-svaret innehåller ingen e-postadress', busy.every((entry) => !entry.body.includes(email)));
    check('kön töms inom rimlig tid', elapsed < 15000, `${elapsed} ms`);

    const recovered = await postJson(server.port, '/api/auth/login', { email, password: 'Password12345' });
    check('servern återhämtar sig efter en full kö', recovered.status === 200, recovered.body.slice(0, 100));

    // Samma svar för känd och okänd adress när kön avvisar.
    const mixed = await Promise.all(Array.from({ length: 30 }, (_, i) => postJson(server.port, '/api/auth/login',
      i % 2 === 0 ? { email, password: 'Password12345' } : { email: `unknown-${i}@example.test`, password: 'Password12345' })));
    const mixedBusy = mixed.filter((entry) => entry.status === 503).map((entry) => entry.body);
    check('känd och okänd adress får identiskt 503-svar',
      mixedBusy.length > 0 && new Set(mixedBusy).size === 1, `503=${mixedBusy.length}`);

    // Signup medan kön är full: 503 och ingen användare skapad.
    const saturating = Array.from({ length: 30 }, () => postJson(server.port, '/api/auth/login', {
      email, password: 'Password12345',
    }));
    await sleep(40);
    const signupDuring = await postJson(server.port, '/api/auth/register', {
      email: `queue-signup-${Date.now()}@example.test`, password: 'Password12345', name: 'Queue Signup',
    });
    await Promise.all(saturating);
    check('signup under en mättad källa avvisas med 503', signupDuring.status === 503, signupDuring.body.slice(0, 120));
    const dbAfterSignup = server.openDb();
    check('en avvisad signup lämnar ingen användare', usersIn(dbAfterSignup) === usersBefore, `${usersIn(dbAfterSignup)} vs ${usersBefore}`);
    dbAfterSignup.close();

    // Reset medan kön är full: token förbrukas inte och reset kan köras efteråt.
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetHash = crypto.createHash('sha256').update(resetToken).digest('hex');
    const dbToken = server.openDb();
    const target = dbToken.prepare('SELECT id, email FROM users WHERE email = ?').get(email);
    dbToken.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
      VALUES (?, ?, 'reset', ?, ?, ?)`).run(crypto.randomUUID(), target.id, resetHash,
      new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString());
    dbToken.close();

    const resetSaturating = Array.from({ length: 30 }, () => postJson(server.port, '/api/auth/login', {
      email, password: 'Password12345',
    }));
    await sleep(40);
    const resetDuring = await postJson(server.port, '/api/auth/reset', {
      token: resetToken, password: 'NyttLösenord98765',
    });
    await Promise.all(resetSaturating);
    check('reset under en mättad källa avvisas med 503', resetDuring.status === 503, resetDuring.body.slice(0, 120));

    const resetAfter = await postJson(server.port, '/api/auth/reset', {
      token: resetToken, password: 'NyttLösenord98765',
    });
    check('token är kvar och reset lyckas efter kön', resetAfter.status === 200, resetAfter.body.slice(0, 120));
    const resetAgain = await postJson(server.port, '/api/auth/reset', {
      token: resetToken, password: 'AnnatLösenord12345',
    });
    check('reset-token är fortfarande engångs', resetAgain.status === 400, resetAgain.body.slice(0, 120));

    await sleep(300);
    const afterRss = rssKb(server.pid());
    const delta = afterRss - baselineRss;
    console.log(`     burst: ${elapsed} ms, 200=${okCount}, 503=${busy.length}, RSS ${baselineRss} -> ${afterRss} kB`);
    check('minnet växer inte okontrollerat under många förfrågningar',
      baselineRss === 0 || delta < 400 * 1024, `baseline=${baselineRss} kB efter=${afterRss} kB delta=${delta} kB`);

    const health = await fetch(`${server.base}/api/health`);
    check('servern svarar på health efter belastningen', health.ok);
  } finally {
    await server.stop();
  }
} finally {
  agent.destroy();
}

process.exit(summary());
