// H3.6.83 (fynd M-03): budget för samtidiga uppladdningskroppar.
//
// Testet prövar budgeten som enhet (globalt tak, per-källa-tak, idempotent
// release, miljövariabler) och mot en isolerad server: tre långsamma
// uppladdningskroppar håller platserna, en fjärde avvisas med 503 och
// Retry-After innan kroppen lästs, och efter avbrott fungerar uppladdningen
// igen. Slutligen ska budgeten vara tom i avstängningsloggen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';

import { check, summary, startServer } from '../support/server-harness.mjs';
import {
  createUploadBodyBudget, uploadBodyBudgetFromEnv, DEFAULT_UPLOAD_BODY_BUDGET,
  UploadBodyBudgetBusyError,
} from '../../server/upload-body-budget.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-upload-budget-'));
const PASSWORD = 'Password12345';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const TXT = Buffer.from(
  'Kapitel 1: Fotosyntes\n\nVäxterna omvandlar ljus, vatten och koldioxid till socker och syre.\n',
  'utf8',
).toString('base64');

let server = null;
const holders = [];

function statusOf(raw) {
  return Number((/^HTTP\/1\.[01] (\d{3})/.exec(raw) || [])[1] || 0);
}

/** Öppnar en uppladdningskropp som aldrig avslutas, så att budgeten hålls. */
function holdUpload(port) {
  return new Promise((resolve) => {
    const socket = net.connect(port, '127.0.0.1');
    let raw = '';
    socket.on('data', (chunk) => { raw += chunk.toString('utf8'); });
    socket.on('error', () => {});
    socket.on('connect', () => {
      socket.write([
        'POST /api/uploads HTTP/1.1',
        `Host: 127.0.0.1:${port}`,
        'X-Requested-With: studyreward',
        'Content-Type: application/json',
        'Content-Length: 400000',
        '',
        '{"name":"a.pdf","mime":"application/pdf","data":"',
      ].join('\r\n'));
      setTimeout(() => resolve({ socket, status: () => statusOf(raw), raw: () => raw }), 200);
    });
    setTimeout(() => resolve({ socket, status: () => 0, raw: () => raw }), 2000);
  });
}

try {
  // ---------------------------------------------------------------- enhet
  check('standarden är 3 samtidiga och 2 per källa',
    DEFAULT_UPLOAD_BODY_BUDGET.maxConcurrent === 3 && DEFAULT_UPLOAD_BODY_BUDGET.maxPerSource === 2,
    JSON.stringify(DEFAULT_UPLOAD_BODY_BUDGET));

  const fromEnv = uploadBodyBudgetFromEnv({
    UPLOAD_BODY_MAX_CONCURRENT: '5', UPLOAD_BODY_MAX_PER_SOURCE: '3',
  });
  check('miljövariablerna läses', fromEnv.maxConcurrent === 5 && fromEnv.maxPerSource === 3, JSON.stringify(fromEnv));
  const badEnv = uploadBodyBudgetFromEnv({
    UPLOAD_BODY_MAX_CONCURRENT: '0', UPLOAD_BODY_MAX_PER_SOURCE: '99',
  });
  check('ogiltiga värden faller tillbaka på standarden',
    badEnv.maxConcurrent === 3 && badEnv.maxPerSource === 2, JSON.stringify(badEnv));
  const clampedEnv = uploadBodyBudgetFromEnv({
    UPLOAD_BODY_MAX_CONCURRENT: '2', UPLOAD_BODY_MAX_PER_SOURCE: '8',
  });
  check('per-källa-taket kan aldrig överstiga det globala',
    clampedEnv.maxPerSource === 2, JSON.stringify(clampedEnv));

  const unit = createUploadBodyBudget({ maxConcurrent: 2, maxPerSource: 1 });
  const releaseA = unit.acquire('198.51.100.1');
  check('första kroppen släpps in', unit.stats().inFlight === 1);
  let perSourceError = null;
  try { unit.acquire('198.51.100.1'); } catch (error) { perSourceError = error; }
  check('samma källa får inte två samtidiga kroppar',
    perSourceError instanceof UploadBodyBudgetBusyError && perSourceError.code === 'UPLOAD_BUDGET_BUSY',
    String(perSourceError));
  check('avvisningen har Retry-After', perSourceError?.retryAfter === 3);
  const releaseB = unit.acquire('198.51.100.2');
  let globalError = null;
  try { unit.acquire('198.51.100.3'); } catch (error) { globalError = error; }
  check('det globala taket gäller oberoende av källa',
    globalError instanceof UploadBodyBudgetBusyError, String(globalError));

  releaseA();
  releaseA();
  check('dubbel release frigör bara en plats', unit.stats().inFlight === 1, JSON.stringify(unit.stats()));
  releaseB();
  check('alla platser frigörs', unit.stats().inFlight === 0 && unit.stats().sources === 0,
    JSON.stringify(unit.stats()));
  check('en frigjord plats kan användas igen', (() => {
    const release = unit.acquire('198.51.100.4');
    const ok = unit.stats().inFlight === 1;
    release();
    return ok && unit.stats().inFlight === 0;
  })());

  // ------------------------------------------------------------- server
  server = await startServer({
    label: 'upload-budget',
    env: { UPLOAD_BODY_MAX_CONCURRENT: '3', UPLOAD_BODY_MAX_PER_SOURCE: '4' },
  });

  let cookie = '';
  const post = async (urlPath, body) => {
    const response = await fetch(`${server.base}${urlPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body: JSON.stringify(body),
    });
    const text = await response.text();
    const setCookie = response.headers.get('set-cookie') || '';
    const match = /sr_session=([^;]+)/.exec(setCookie);
    if (match) cookie = `sr_session=${match[1]}`;
    return { status: response.status, text, retryAfter: response.headers.get('retry-after') };
  };

  const registration = await post('/api/auth/register', {
    email: `upload-budget-${crypto.randomUUID()}@example.test`,
    password: PASSWORD,
    name: 'Upload Budget',
    accountType: 'parent',
  });
  check('testkontot skapades', registration.status === 201, registration.text.slice(0, 120));

  const single = await post('/api/uploads', { name: 'ensam.txt', mime: 'text/plain', data: TXT });
  check('en vanlig uppladdning fungerar', single.status === 200 || single.status === 201,
    `${single.status} ${single.text.slice(0, 120)}`);

  for (let i = 0; i < 3; i += 1) holders.push(await holdUpload(server.port));
  await sleep(350);
  check('de tre långsamma kropparna släpptes in',
    holders.every((holder) => holder.status() === 0), JSON.stringify(holders.map((holder) => holder.status())));

  const rejected = await post('/api/uploads', { name: 'fjärde.txt', mime: 'text/plain', data: TXT });
  check('den fjärde uppladdningen avvisas med 503', rejected.status === 503,
    `${rejected.status} ${rejected.text.slice(0, 120)}`);
  check('avvisningen anger Retry-After', rejected.retryAfter === '3', String(rejected.retryAfter));
  check('avvisningen läcker ingen information om kontot',
    /SERVICE_BUSY/.test(rejected.text) && !/pdf|uppladdning|konto/i.test(rejected.text.slice(0, 200)),
    rejected.text.slice(0, 160));

  for (const holder of holders) holder.socket.destroy();
  holders.length = 0;
  await sleep(400);

  const afterAbort = await post('/api/uploads', { name: 'efter.txt', mime: 'text/plain', data: TXT });
  check('efter avbrott fungerar uppladdningen igen',
    afterAbort.status === 200 || afterAbort.status === 201,
    `${afterAbort.status} ${afterAbort.text.slice(0, 120)}`);

  await server.stop();
  const log = server.log();
  check('budgeten är tom vid avstängning',
    /Upload-body-budget vid avstängning: aktiva=0, källor=0/.test(log), log.slice(-600));
  check('avstängningen gav exit 0', (await server.exited).code === 0, JSON.stringify(await server.exited));
} finally {
  for (const holder of holders) holder.socket.destroy();
  if (server && server.alive()) await server.stop();
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
