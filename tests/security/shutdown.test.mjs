// H3.6.58: regressionstester för kontrollerad avstängning.
//
// Enhetstesterna använder en låtsasserver/låtsasdatabas och kontrollerar
// ordningen, tidsgränser och felfall. Integrationstesterna startar den riktiga
// servern mot en tillfällig datakatalog och skickar riktiga signaler.
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { EventEmitter } from 'node:events';

import { check, summary, startServer } from '../support/server-harness.mjs';
import { createShutdownController } from '../../server/shutdown.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function fakeServer({ autoClose = true, delay = 0 } = {}) {
  const server = new EventEmitter();
  server.calls = 0;
  server.idleCalls = 0;
  server.allCalls = 0;
  server.close = (callback) => {
    server.calls += 1;
    if (autoClose) setTimeout(callback, delay);
  };
  server.closeIdleConnections = () => { server.idleCalls += 1; };
  server.closeAllConnections = () => { server.allCalls += 1; };
  return server;
}

async function unitCase({
  server = fakeServer(), db = { isTransaction: false }, timeoutMs = 500, beforeDrain, drainExtra,
  checkpoint = () => ({ ok: true }), closeDatabase, order = [],
} = {}) {
  const exits = [];
  const controller = createShutdownController({
    server,
    db,
    timeoutMs,
    log: { log() {}, error() {} },
    beforeDrain: beforeDrain ?? (() => order.push('before')),
    drainExtra: drainExtra ?? (async () => {}),
    checkpoint: (connection) => {
      order.push('checkpoint');
      return checkpoint(connection, order);
    },
    closeDatabase: closeDatabase ?? ((connection) => { order.push('db.close'); }),
    exit: (code) => exits.push(code),
  });
  const done = controller.shutdown('test');
  await done;
  return { controller, exits, order, server };
}

function withTimeout(promise, ms, label) {
  let timer;
  return Promise.race([
    promise,
    new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error(`${label}: tidsgränsen ${ms} ms nåddes`)), ms);
      timer.unref?.();
    }),
  ]).finally(() => clearTimeout(timer));
}

/** Startar en HTTP-förfrågan men skickar bara halva JSON-kroppen. */
function startPartialLogin(port, email = 'shutdown@example.test') {
  const body = JSON.stringify({ email, password: 'Password12345' });
  const socket = net.connect(port, '127.0.0.1');
  let data = '';
  let closed = false;
  socket.on('data', (chunk) => { data += chunk.toString('utf8'); });
  const ended = new Promise((resolve) => {
    socket.on('close', () => { closed = true; resolve(); });
    socket.on('error', () => { closed = true; resolve(); });
  });
  const ready = new Promise((resolve) => {
    socket.on('connect', () => {
      socket.write(`POST /api/auth/login HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\n`
        + 'Content-Type: application/json\r\n'
        + `Content-Length: ${Buffer.byteLength(body)}\r\nConnection: close\r\n\r\n`);
      const half = Math.floor(body.length / 2);
      socket.write(body.slice(0, half));
      resolve({
        finish: () => socket.write(body.slice(half)),
        response: () => data,
        ended,
        closed: () => closed,
        destroy: () => socket.destroy(),
      });
    });
  });
  return ready;
}

const statusOf = (response) => Number(/^HTTP\/1\.[01] (\d{3})/.exec(response)?.[1] || 0);
const sockets = [];

/** Öppnar en keep-alive-anslutning och väntar på det första 200-svaret. */
function keepAliveConnection(port) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    let data = '';
    let after = '';
    let firstSeen = false;
    socket.on('data', (chunk) => {
      const text = chunk.toString('utf8');
      if (firstSeen) after += text;
      else data += text;
      if (!firstSeen && /HTTP\/1\.1 200/.test(data)) {
        firstSeen = true;
        clearInterval(poll);
        resolve({ socket, after: () => after });
      }
    });
    socket.on('error', () => { /* anslutningen kan stängas av servern */ });
    const poll = setInterval(() => {
      if (!firstSeen && /HTTP\/1\.1 200/.test(data)) {
        firstSeen = true;
        clearInterval(poll);
        resolve({ socket, after: () => after });
      }
    }, 20);
    socket.on('connect', () => {
      socket.write(`GET /api/health HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\nConnection: keep-alive\r\n\r\n`);
    });
    setTimeout(() => {
      if (firstSeen) return;
      firstSeen = true;
      clearInterval(poll);
      resolve({ socket, after: () => after });
    }, 3000).unref?.();
  });
}

try {
  // ------------------------------------------------------ enhet: ordning
  const ordered = await unitCase({
    drainExtra: async () => { await sleep(20); },
  });
  check('stängningen kör förberedelsen först', ordered.order[0] === 'before', JSON.stringify(ordered.order));
  check('lyssnaren stängs före databasen',
    ordered.order.indexOf('server.close') < ordered.order.indexOf('db.close'), JSON.stringify(ordered.order));
  check('WAL-checkpoint sker före databasen stängs',
    ordered.order.indexOf('checkpoint') < ordered.order.indexOf('db.close'), JSON.stringify(ordered.order));
  check('inga nya anslutningar tas emot (closeIdleConnections)',
    ordered.server.idleCalls === 1 && ordered.server.calls === 1);
  check('ren stängning ger exit 0', ordered.exits.length === 1 && ordered.exits[0] === 0, JSON.stringify(ordered.exits));

  // ------------------------------------------------ enhet: bakgrundsjobb
  const extra = await unitCase({ drainExtra: async () => { await sleep(30); } });
  check('bakgrundsjobb hinner slutföras före databasen', extra.order.at(-1) === 'db.close');

  // ------------------------------------------------ enhet: upprepning
  const repeatServer = fakeServer();
  const repeatExits = [];
  const repeat = createShutdownController({
    server: repeatServer, db: {}, timeoutMs: 500,
    log: { log() {}, error() {} }, checkpoint: () => ({ ok: true }),
    closeDatabase: () => {}, exit: (code) => repeatExits.push(code),
  });
  const first = repeat.shutdown('SIGTERM');
  const second = repeat.shutdown('SIGTERM');
  check('upprepad shutdown startar bara en stängning', first === second && repeatServer.calls === 1);
  await first;

  // ------------------------------------------------ enhet: tidsgräns
  const timedServer = fakeServer({ autoClose: false });
  const timed = await unitCase({ server: timedServer, timeoutMs: 60 });
  check('en hängande anslutning ger exit 1', timed.exits[0] === 1, JSON.stringify(timed.exits));
  check('tidsgränsen tvingar fram closeAllConnections', timedServer.allCalls === 1);

  // ------------------------------------------ enhet: aktiv transaktion
  let closedDuringTx = false;
  const tx = await unitCase({
    db: { isTransaction: true },
    checkpoint: () => { throw new Error('checkpoint ska inte köras'); },
    closeDatabase: () => { closedDuringTx = true; },
  });
  check('databasen stängs inte mitt i en transaktion', closedDuringTx === false);
  check('aktiv transaktion rapporteras och ger exit 1', tx.exits[0] === 1 && tx.controller.state.errors.length > 0);

  // ------------------------------------------------ enhet: checkpoint-fel
  const checkpointFail = await unitCase({
    checkpoint: () => { throw new Error('simulerat checkpoint-fel'); },
  });
  check('checkpoint-fel ger exit 1', checkpointFail.exits[0] === 1);
  check('databasen stängs ändå efter checkpoint-fel', checkpointFail.order.includes('db.close'));
  check('checkpoint-felet rapporteras', checkpointFail.controller.state.errors.some((entry) => entry.label === 'WAL-checkpoint'));

  const checkpointBusy = await unitCase({ checkpoint: () => ({ ok: false, busy: true }) });
  check('en upptagen checkpoint räknas inte som framgång', checkpointBusy.exits[0] === 1);

  // --------------------------------------------------- enhet: close-fel
  const closeFail = await unitCase({ closeDatabase: () => { throw new Error('simulerat close-fel'); } });
  check('close-fel ger exit 1 utan att kasta', closeFail.exits[0] === 1
    && closeFail.controller.state.errors.some((entry) => entry.label === 'databasen'));

  // ------------------------------------------------ enhet: förberedelsefel
  const beforeFail = await unitCase({ beforeDrain: () => { throw new Error('simulerat förberedelsefel'); } });
  check('förberedelsefel stoppar inte stängningen',
    beforeFail.exits[0] === 1 && beforeFail.order.includes('db.close'));

  // ----------------------------------------------- enhet: andra signalen
  const secondServer = fakeServer({ autoClose: true, delay: 300 });
  const secondExits = [];
  const secondController = createShutdownController({
    server: secondServer, db: {}, timeoutMs: 1000,
    log: { log() {}, error() {} }, checkpoint: () => ({ ok: true }),
    closeDatabase: () => {}, exit: (code) => secondExits.push(code),
  });
  const secondStart = Date.now();
  secondController.handleSignal('SIGTERM');
  await sleep(30);
  secondController.handleSignal('SIGINT');
  check('andra signalen avslutar omedelbart med exit 1', secondExits[0] === 1, JSON.stringify(secondExits));
  check('andra signalen väntar inte på tidsgränsen', Date.now() - secondStart < 250);
  await secondController.done;

  // ------------------------------------------------------ integration: SIGTERM
  const sigterm = await startServer({ label: 'shutdown-term' });
  const sigtermDb = sigterm.openDb();
  const sigtermIntegrity = sigtermDb.prepare('PRAGMA integrity_check').get().integrity_check;
  sigtermDb.close();
  const sigtermPort = sigterm.port;
  const sigtermDir = sigterm.dataDir;
  await sigterm.stop('SIGTERM');
  const sigtermExit = await sigterm.exited;
  check('SIGTERM ger en normal avslutning (exit 0)', sigtermExit.code === 0 && sigtermExit.signal === null,
    JSON.stringify(sigtermExit));
  check('databasen är hel efter SIGTERM', sigtermIntegrity === 'ok');
  check('WAL/SHM städas vid avslutning', !fs.existsSync(`${sigtermDir}/studyreward.db-wal`)
    && !fs.existsSync(`${sigtermDir}/studyreward.db-shm`), sigtermDir);
  check('avslutningen loggas', /Avstängning: SIGTERM/.test(sigterm.log()) && /Avstängning klar/.test(sigterm.log()));
  check('porten tar inte emot nya anslutningar efter avslutning',
    await fetch(`http://127.0.0.1:${sigtermPort}/api/health`).then(() => false, () => true));
  check('den tillfälliga katalogen är städad', !fs.existsSync(sigtermDir));

  // ------------------------------------------------------- integration: SIGINT
  const sigint = await startServer({ label: 'shutdown-int' });
  await sigint.stop('SIGINT');
  const sigintExit = await sigint.exited;
  check('SIGINT använder samma avslutning (exit 0)', sigintExit.code === 0 && sigintExit.signal === null,
    JSON.stringify(sigintExit));
  check('SIGINT loggas', /Avstängning: SIGINT/.test(sigint.log()));

  // --------------------------------------- integration: pågående HTTP-svar
  const inflight = await startServer({ label: 'shutdown-flight' });
  const registered = await inflight.register({ password: 'Password12345' });
  check('testkontot skapades för in-flight-testet', registered.result.status === 201, registered.result.text);
  // H3.6.98: en komplett förfrågan skickas och servern får börja hasha innan
  // signalen. Den tidigare varianten skickade halva kroppen och signalerade
  // först: då kunde avslutningen börja innan routen hade startat, och svaret
  // blev 503 av tidsordningen i stället för av ett fel. Testet mätte därför
  // ibland något annat än det skulle.
  const requestPromise = fetch(`${inflight.base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' },
    body: JSON.stringify({ email: registered.payload.email, password: 'Password12345' }),
  });
  await sleep(150);
  inflight.sendSignal('SIGTERM');
  const inflightResponse = await withTimeout(requestPromise, 5000, 'in-flight-svar');
  await inflightResponse.text();
  const inflightExit = await withTimeout(inflight.exited, 8000, 'in-flight-exit');
  check('ett pågående HTTP-svar slutförs före avslutning', inflightResponse.status === 200,
    String(inflightResponse.status));
  check('in-flight-avslutningen ger exit 0', inflightExit.code === 0, JSON.stringify(inflightExit));
  await inflight.stop();

  // ------------------- integration: väntande inloggningsfördröjning
  // H3.7.13: LOGIN_DELAY_SCALE=0.5 ger 30 s väntan vid fem fel. En
  // avstängning måste avbryta väntan direkt i stället för att vänta ut timern
  // (och därmed tvinga fram en tidsgräns).
  const delayed = await startServer({ label: 'shutdown-login-delay', env: { LOGIN_DELAY_SCALE: '0.5' } });
  const delayedAccount = await delayed.register({ password: 'Password12345' });
  check('kontot för fördröjningsprovet skapades', delayedAccount.result.status === 201,
    delayedAccount.result.text);
  for (let index = 0; index < 4; index += 1) {
    await delayed.client().post('/api/auth/login', {
      email: delayedAccount.payload.email, password: 'FelLosenord12345',
    });
  }
  let delayedSettled = false;
  const delayedLogin = delayed.client().post('/api/auth/login', {
    email: delayedAccount.payload.email, password: 'FelLosenord12345',
  }).finally(() => { delayedSettled = true; });
  await sleep(1200);
  check('det femte försöket väntar på fördröjningen när signalen kommer', delayedSettled === false);
  const delayStart = Date.now();
  delayed.sendSignal('SIGTERM');
  const delayedResponse = await withTimeout(delayedLogin, 5000, 'fördröjningssvar');
  check('väntande inloggningsfördröjning avbryts vid SIGTERM', delayedResponse.status === 401,
    String(delayedResponse.status));
  check('avbrottet sker utan att vänta ut timern', Date.now() - delayStart < 3000,
    `${Date.now() - delayStart} ms`);
  const delayedExit = await withTimeout(delayed.exited, 8000, 'fördröjnings-exit');
  check('avbruten fördröjning ger exit 0', delayedExit.code === 0, JSON.stringify(delayedExit));
  check('loggen visar avbrutna fördröjningar',
    /avbröt \d+ väntande inloggningsfördröjningar/.test(delayed.log()), delayed.log().slice(-500));
  await delayed.stop();

  // ------- integration: SIGTERM medan lösenordsverifieringen pågår (H-1)
  // H3.7.14: signalen kommer innan den femte väntan har startat. Verifieringen
  // får köra klart, men den efterföljande väntan måste avvisas direkt av den
  // stängda porten – annars väntar avslutningen ut tidsgränsen och ger exit 1.
  const verifying = await startServer({ label: 'shutdown-login-verify', env: { LOGIN_DELAY_SCALE: '0.5' } });
  const verifyingAccount = await verifying.register({ password: 'Password12345' });
  check('kontot för verifieringsprovet skapades', verifyingAccount.result.status === 201,
    verifyingAccount.result.text);
  for (let index = 0; index < 4; index += 1) {
    await verifying.client().post('/api/auth/login', {
      email: verifyingAccount.payload.email, password: 'FelLosenord12345',
    });
  }
  const verifyLogin = verifying.client().post('/api/auth/login', {
    email: verifyingAccount.payload.email, password: 'FelLosenord12345',
  });
  await sleep(60);
  const verifyStart = Date.now();
  verifying.sendSignal('SIGTERM');
  const verifyResponse = await withTimeout(verifyLogin, 5000, 'verifieringssvar');
  check('en verifiering som pågår vid SIGTERM svarar 401', verifyResponse.status === 401,
    String(verifyResponse.status));
  check('ingen väntan startar efter avstängningen', Date.now() - verifyStart < 3000,
    `${Date.now() - verifyStart} ms`);
  const verifyExit = await withTimeout(verifying.exited, 8000, 'verifierings-exit');
  check('avstängning under pågående verifiering ger exit 0', verifyExit.code === 0,
    JSON.stringify(verifyExit));
  check('loggen visar avbruten fördröjning efter stängd port',
    /Inloggningsfördröjning avbruten/.test(verifying.log()), verifying.log().slice(-500));
  await verifying.stop();

  // ----------------------------------- integration: ny förfrågan under avslut
  const late = await startServer({ label: 'shutdown-late' });
  late.sendSignal('SIGTERM');
  await sleep(150);
  const lateResult = await fetch(`http://127.0.0.1:${late.port}/api/health`).then(() => 'svar', () => 'nekad');
  check('nya förfrågningar nekas när avslutningen börjat', lateResult === 'nekad', lateResult);
  const lateExit = await withTimeout(late.exited, 8000, 'late-exit');
  check('avslutningen utan trafik ger exit 0', lateExit.code === 0, JSON.stringify(lateExit));
  await late.stop();

  // --------------------------- integration: keep-alive under avslutning
  const keepAliveServer = await startServer({ label: 'shutdown-keepalive' });
  const keepAlive = await withTimeout(keepAliveConnection(keepAliveServer.port), 5000, 'keep-alive');
  sockets.push(keepAlive);
  keepAliveServer.sendSignal('SIGTERM');
  await sleep(200);
  try {
    keepAlive.socket.write(`GET /api/health HTTP/1.1\r\nHost: 127.0.0.1:${keepAliveServer.port}\r\nConnection: keep-alive\r\n\r\n`);
  } catch { /* anslutningen är redan stängd */ }
  await sleep(300);
  check('en öppen keep-alive-anslutning tar inte emot nya förfrågningar',
    !/HTTP\/1\.1 200/.test(keepAlive.after()), keepAlive.after().slice(0, 100));
  keepAlive.socket.destroy();
  const keepAliveExit = await withTimeout(keepAliveServer.exited, 8000, 'keep-alive-exit');
  check('keep-alive-avslutningen ger exit 0', keepAliveExit.code === 0, JSON.stringify(keepAliveExit));
  await keepAliveServer.stop();

  // ------------------------------------------ integration: tidsgräns
  const timeoutServer = await startServer({ label: 'shutdown-timeout', env: { SHUTDOWN_TIMEOUT_MS: '1000' } });
  const hanging = await withTimeout(startPartialLogin(timeoutServer.port), 5000, 'timeout-anslut');
  sockets.push(hanging);
  // Låt servern börja läsa kroppen innan signalen. Annars kan förfrågan mötas
  // av 503-kontrollen och stängningen blir klar direkt – då testas ingen
  // tidsgräns alls.
  await sleep(200);
  timeoutServer.sendSignal('SIGTERM');
  const timeoutExit = await withTimeout(timeoutServer.exited, 8000, 'timeout-exit');
  check('en hängande förfrågan tvingas bort efter tidsgränsen', timeoutExit.code === 1,
    JSON.stringify(timeoutExit));
  check('tidsgränsen rapporteras', /tidsgräns|pågående anslutningar/.test(timeoutServer.log()),
    timeoutServer.log().slice(-500));
  hanging.destroy();
  await timeoutServer.stop();

  // ------------------------------------------ integration: andra signalen
  const doubleServer = await startServer({ label: 'shutdown-double' });
  const doubleRequest = await withTimeout(startPartialLogin(doubleServer.port), 5000, 'dubbel-anslut');
  sockets.push(doubleRequest);
  const doubleStart = Date.now();
  doubleServer.sendSignal('SIGTERM');
  // Direkt efter: den andra signalen ska se att stängningen redan börjat och
  // avsluta utan att vänta. En fördröjning här gjorde testet tidsberoende –
  // en snabb, tom stängning kunde hinna bli klar först.
  doubleServer.sendSignal('SIGINT');
  const doubleExit = await withTimeout(doubleServer.exited, 5000, 'dubbel-exit');
  check('den andra signalen ger exit 1', doubleExit.code === 1, JSON.stringify(doubleExit));
  check('den andra signalen avslutar utan att vänta', Date.now() - doubleStart < 3000);
  doubleRequest.destroy();
  await doubleServer.stop();

  // ------------------------------------- integration: databasen efter SIGINT
  const dbCheck = await startServer({ label: 'shutdown-integrity', cleanup: false });
  const before = dbCheck.openDb();
  before.prepare("INSERT INTO schema_meta (key, value) VALUES ('shutdown_probe', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
    .run('committed');
  before.close();
  await dbCheck.stop('SIGINT');
  const afterExit = await dbCheck.exited;
  const reopened = dbCheck.openDb();
  const probe = reopened.prepare("SELECT value FROM schema_meta WHERE key = 'shutdown_probe'").get()?.value;
  const integrity = reopened.prepare('PRAGMA integrity_check').get().integrity_check;
  reopened.close();
  check('committad data finns kvar efter SIGINT', afterExit.code === 0 && probe === 'committed', String(probe));
  check('databasen är hel efter SIGINT', integrity === 'ok');
  // dataDir är <tillfällig rot>/data; ta bort hela den egna roten så att inget
  // sr-shutdown-integrity-* blir kvar i TMPDIR.
  fs.rmSync(path.dirname(dbCheck.dataDir), { recursive: true, force: true });
} finally {
  for (const socket of sockets) {
    try { socket.destroy?.(); } catch { /* redan stängd */ }
  }
}

process.exit(summary());
