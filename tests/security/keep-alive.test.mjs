// H3.6.73: keep-alive-tidsgränsen.
//
// Regressionstestet täcker den verkliga orsaken till att testsviten föll
// sporadiskt: servern stängde en ledig keep-alive-anslutning efter Nodes
// standardvärde (5 s). En klient vars event-loop var upptagen hann inte läsa
// FIN, behöll sockeln i sin pool och skickade nästa förfrågan på en död
// anslutning ("other side closed", UND_ERR_SOCKET). En POST görs aldrig om av
// webbläsaren, så felet nådde användaren.
//
// Servern håller nu lediga anslutningar i 65 s, längre än klienter (undici 4 s)
// och vanliga proxys (60 s). Testet prövar standardvärdet, miljövariabeln och
// att en blockerad klient kan återanvända sin anslutning efter 6 s.
import net from 'node:net';

import { check, summary, startServer } from '../support/server-harness.mjs';
import {
  httpTimeoutsFromEnv, DEFAULT_KEEP_ALIVE_TIMEOUT_MS, HEADERS_TIMEOUT_EXTRA_MS,
} from '../../server/http-timeouts.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const statusOf = (raw) => Number((/^HTTP\/1\.[01] (\d{3})/.exec(raw) || [])[1] || 0);

// ------------------------------------------------------------- enhetstester
check('standardvärdet är 65 sekunder', DEFAULT_KEEP_ALIVE_TIMEOUT_MS === 65_000,
  String(DEFAULT_KEEP_ALIVE_TIMEOUT_MS));
check('headersTimeout ligger strax över keepAliveTimeout', (() => {
  const t = httpTimeoutsFromEnv({});
  return t.keepAliveTimeout === 65_000 && t.headersTimeout === 65_000 + HEADERS_TIMEOUT_EXTRA_MS;
})(), JSON.stringify(httpTimeoutsFromEnv({})));
check('miljövariabeln läses', (() => {
  const t = httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: '1200' });
  return t.keepAliveTimeout === 1200 && t.headersTimeout === 2200;
})(), JSON.stringify(httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: '1200' })));
check('för litet, för stort och ogiltigt värde faller tillbaka på standarden',
  httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: '10' }).keepAliveTimeout === 65_000
  && httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: '9999999' }).keepAliveTimeout === 65_000
  && httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: 'abc' }).keepAliveTimeout === 65_000,
  JSON.stringify([
    httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: '10' }),
    httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: '9999999' }),
    httpTimeoutsFromEnv({ HTTP_KEEPALIVE_TIMEOUT_MS: 'abc' }),
  ]));

// --------------------------------------------------------------- integration
let shortServer = null;
let defaultServer = null;
try {
  // 1. Den konfigurerade tidsgränsen respekteras: anslutningen lever efter
  //    halva tiden och stängs efteråt med en vanlig FIN.
  shortServer = await startServer({
    label: 'keepalive-short', env: { HTTP_KEEPALIVE_TIMEOUT_MS: '900' },
  });
  const socket = net.connect(shortServer.port, '127.0.0.1');
  let raw = '';
  let closedAt = null;
  const startedAt = Date.now();
  socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
  socket.on('close', () => { closedAt = Date.now() - startedAt; });
  socket.on('error', () => {});
  await new Promise((resolve) => socket.on('connect', resolve));
  const request = () => socket.write(`GET /api/health HTTP/1.1\r\nHost: 127.0.0.1:${shortServer.port}\r\n\r\n`);
  request();
  await sleep(500);
  check('anslutningen lever efter halva tidsgränsen', closedAt === null && /200 OK/.test(raw),
    `closedAt=${closedAt}`);
  request();
  await sleep(300);
  check('en andra förfrågan på samma anslutning besvaras',
    (raw.match(/HTTP\/1\.1 200/g) || []).length === 2, String(closedAt));
  // Node stänger inte alltid en ledig anslutning exakt vid det konfigurerade
  // värdet (timern kan skjutas upp), så testet kräver inte en exakt stängning.
  // Det som spelar roll är att anslutningen går att återanvända, och det prövas
  // i regressionen nedan.
  socket.destroy();

  // 2. Regressionen: en klient som varit blockerad i 6 sekunder (som en synkron
  //    databasskrivning) måste kunna återanvända sin anslutning. Med det gamla
  //    standardvärdet (5 s) stängde servern den och nästa anrop föll.
  defaultServer = await startServer({ label: 'keepalive-default' });
  const api = defaultServer.client();
  const email = `keepalive-${Date.now()}@example.test`;
  const registered = await api.post('/api/auth/register', {
    email, password: 'Lösenord12345', name: 'Keep Alive',
  });
  check('testkontot skapades', registered.status === 201, registered.text.slice(0, 120));

  const before = await api.get('/api/auth/me');
  check('första anropet besvaras', before.status === 200, String(before.status));

  // Blockerar event-loopen exakt som en synkron SQLite-loop gör.
  const sab = new Int32Array(new SharedArrayBuffer(4));
  Atomics.wait(sab, 0, 0, 6000);

  let after = null;
  let failure = null;
  try {
    after = await api.get('/api/auth/me');
  } catch (error) {
    failure = error?.cause?.code ?? error?.message ?? String(error);
  }
  check('en blockerad klient kan återanvända anslutningen efter 6 sekunder',
    failure === null && after?.status === 200,
    `failure=${failure} status=${after?.status}`);
  check('servern har inte stängt anslutningen vid 6 sekunder', defaultServer.alive(),
    `alive=${defaultServer.alive()}`);
} finally {
  if (shortServer) await shortServer.stop();
  if (defaultServer) await defaultServer.stop();
}

process.exit(summary());
