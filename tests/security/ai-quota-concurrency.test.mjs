#!/usr/bin/env node
// H3.6.17 – AI-kvotens efterszamanlighet.
//
// Före H3.6.17 läste kontrollen antalet sparade svar och släppte igenom alla
// anrop som såg en ledig plats. Två samtidiga anrop kunde därför båda passera
// den sista platsen. Nu tar varje anrop en kortlivad reservation i samma
// BEGIN IMMEDIATE-transaktion som kontrollen, och reservationen släpps när
// svaret har sparats eller anropet har misslyckats.
//
// Testet använder en lokal attrapp för AI-API:t (AI_BASE_URL) och gör aldrig
// något anrop till Groq, OpenAI eller Pollinations. All data ligger i en
// tillfällig datakatalog under TMPDIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const plansUrl = pathToFileURL(path.resolve(import.meta.dirname, '../../server/plans.mjs')).href;

// --------------------------------------------------------------- AI-attrapp
let mode = 'ok';
let aiCalls = 0;
const fakeAi = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    aiCalls += 1;
    if (mode === 'fail') {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: { message: 'avsiktligt fel' } }));
      return;
    }
    // Materialfrågor begär JSON med fem frågor; chatten får ett textsvar.
    const content = body.includes('flervalsfr')
      ? JSON.stringify({ questions: Array.from({ length: 5 }, (_, index) => ({
        prompt: `Fråga ${index + 1}`,
        options: ['A', 'B', 'C', 'D'],
        correctIndex: 0,
        explanation: 'Lokalt testsvar.',
      })) })
      : 'Ett lokalt testsvar.';
    // Svara efter en kort fördröjning så att anropen överlappar varandra.
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ choices: [{ message: { content } }] }));
    }, 120);
  });
});
const aiPort = await freePort();
await new Promise((resolve) => fakeAi.listen(aiPort, '127.0.0.1', resolve));

const app = await startServer({
  label: 'ai-quota',
  env: {
    AI_PROVIDER: 'openai',
    OPENAI_API_KEY: 'test_key_endast_lokal_attrapp',
    AI_BASE_URL: `http://127.0.0.1:${aiPort}/v1`,
    RATE_LIMIT_DISABLED: '1',
  },
});

process.env.DATA_DIR = app.dataDir;
process.env.NODE_ENV = 'test';
const { db } = await import('../../server/db.mjs');
const { activate } = await import('../../server/plans.mjs');

const register = async (label) => {
  const api = app.client();
  const email = `${label}-${crypto.randomBytes(4).toString('hex')}@example.test`;
  const result = await api.post('/api/auth/register', { email, password: PASSWORD, name: label });
  check(`konto ${label} skapades`, result.status === 201, result.text);
  // H3.7.29: registreringssvaret är generiskt. Testet hämtar id:t från den
  // isolerade testdatabasen i stället.
  const userId = db.prepare('SELECT id FROM users WHERE email = ?').get(email)?.id ?? null;
  return { api, email, userId };
};

const clientWithCookie = (cookie) => {
  const api = app.client();
  api.cookie = cookie;
  return api;
};

const chat = (api, message) => api.post('/api/chat', { message });
const statuses = (results) => results.map((result) => result.status).sort((a, b) => a - b);
const countStatus = (results, status) => results.filter((result) => result.status === status).length;
const allowanceOf = async (api) => (await api.get('/api/auth/me')).body?.aiAllowance;

const reservationCount = (learnerId) => db.prepare(
  'SELECT COUNT(*) AS n FROM ai_quota_reservations WHERE learner_id = ?',
).get(learnerId).n;

try {
  // ================================================================ 1. Free
  const free = await register('free');
  const freeCookie = free.api.cookie;
  check('den kostnadsfria användaren har tio platser kvar', (await allowanceOf(free.api))?.remaining === 10,
    JSON.stringify(await allowanceOf(free.api)));

  const freeClients = Array.from({ length: 12 }, () => clientWithCookie(freeCookie));
  const beforeCalls = aiCalls;
  const freeResults = await Promise.all(freeClients.map((api, index) => chat(api, `Fråga ${index}`)));
  const freeStatuses = statuses(freeResults);
  check('tolv samtidiga gratis-anrop ger exakt tio svar', countStatus(freeResults, 200) === 10,
    JSON.stringify(freeStatuses));
  check('de två översta anropen nekas med 429', countStatus(freeResults, 429) === 2,
    JSON.stringify(freeStatuses));
  check('de nekade anropen har felkoden AI_LIMIT',
    freeResults.filter((result) => result.status === 429).every((result) => result.body?.error?.code === 'AI_LIMIT'),
    JSON.stringify(freeResults.filter((result) => result.status === 429).map((result) => result.body)));
  check('AI-attrappen anropades bara för de tio godkända anropen', aiCalls - beforeCalls === 10,
    `${aiCalls - beforeCalls} anrop`);
  check('ingen reservation ligger kvar efter svaren', reservationCount(free.userId) === 0,
    String(reservationCount(free.userId)));

  const freeAfter = await allowanceOf(free.api);
  check('gratiskvoten visar tio använda och noll kvar', freeAfter?.used === 10 && freeAfter?.remaining === 0,
    JSON.stringify(freeAfter));

  // ============================ 2. Materialfrågor räknas i samma kvot
  const material = await register('material');
  const uploadId = crypto.randomUUID();
  db.prepare(`INSERT INTO uploads (id, user_id, name, mime, kind, size, text_content, file_path, created_at)
    VALUES (?, ?, 'material.txt', 'text/plain', 'txt', 40, 'Ett litet material om celler.', NULL, ?)`)
    .run(uploadId, material.userId, new Date().toISOString());

  mode = 'fail';
  const materialFailures = await Promise.all([
    material.api.post(`/api/uploads/${uploadId}/questions`, {}),
    material.api.post(`/api/uploads/${uploadId}/questions`, {}),
  ]);
  check('misslyckade materialfrågor svarar 503', materialFailures.every((result) => result.status === 503),
    JSON.stringify(statuses(materialFailures)));
  check('misslyckade materialfrågor kostar ingen kvot', (await allowanceOf(material.api))?.used === 0,
    JSON.stringify(await allowanceOf(material.api)));
  check('misslyckade materialfrågor lämnar ingen reservation', reservationCount(material.userId) === 0);

  mode = 'ok';
  const materialFirst = await material.api.post(`/api/uploads/${uploadId}/questions`, {});
  check('materialfrågor kan skapas efter felet', materialFirst.status === 201, materialFirst.text.slice(0, 200));
  check('ett lyckat materialfrågeset räknas i kvoten', (await allowanceOf(material.api))?.used === 1,
    JSON.stringify(await allowanceOf(material.api)));

  const materialBurst = await Promise.all(Array.from({ length: 11 }, () =>
    material.api.post(`/api/uploads/${uploadId}/questions`, {})));
  check('nio materialfrågeset till fyller kvoten till tio', countStatus(materialBurst, 201) === 9,
    JSON.stringify(statuses(materialBurst)));
  check('resterande materialfrågor nekas med AI_LIMIT', countStatus(materialBurst, 429) === 2
    && materialBurst.filter((result) => result.status === 429).every((result) => result.body?.error?.code === 'AI_LIMIT'),
  JSON.stringify(materialBurst.map((result) => result.status)));

  // ================================================= 3. Misslyckat AI-anrop
  const failing = await register('fail');
  mode = 'fail';
  const failResults = await Promise.all([
    chat(failing.api, 'Första misslyckade'),
    chat(failing.api, 'Andra misslyckade'),
    chat(failing.api, 'Tredje misslyckade'),
  ]);
  check('misslyckade AI-anrop svarar 503', failResults.every((result) => result.status === 503),
    JSON.stringify(statuses(failResults)));
  const failAfter = await allowanceOf(failing.api);
  check('ett misslyckat AI-anrop kostar ingen kvot', failAfter?.used === 0 && failAfter?.remaining === 10,
    JSON.stringify(failAfter));
  check('misslyckade anrop lämnar ingen reservation', reservationCount(failing.userId) === 0,
    String(reservationCount(failing.userId)));

  mode = 'ok';
  const recovered = await chat(failing.api, 'Fungerar igen');
  check('samma konto kan fråga igen efter felet', recovered.status === 200, recovered.text);
  const recoveredAllowance = await allowanceOf(failing.api);
  check('först det lyckade svaret räknas', recoveredAllowance?.used === 1, JSON.stringify(recoveredAllowance));

  // ================================================================ 4. Premium
  const premium = await register('premium');
  activate(premium.userId, '1m', { source: 'dev', reference: `quota:${premium.userId}` });
  const premiumCookie = premium.api.cookie;
  const premiumClients = Array.from({ length: 25 }, () => clientWithCookie(premiumCookie));
  const premiumResults = await Promise.all(premiumClients.map((api, index) => chat(api, `Premium ${index}`)));
  check('premium får tjugo svar inom samma minut', countStatus(premiumResults, 200) === 20,
    JSON.stringify(statuses(premiumResults)));
  check('premiums femte anrop över minutgränsen nekas med 429', countStatus(premiumResults, 429) === 5,
    JSON.stringify(statuses(premiumResults)));
  check('premiums minutgräns har felkoden AI_RATE',
    premiumResults.filter((result) => result.status === 429).every((result) => result.body?.error?.code === 'AI_RATE'),
    JSON.stringify(premiumResults.filter((result) => result.status === 429).map((result) => result.body)));
  const premiumAllowance = await allowanceOf(premium.api);
  check('premium har använt tjugo men behåller dygnsutrymme',
    premiumAllowance?.used === 20 && premiumAllowance?.remaining === 280,
    JSON.stringify(premiumAllowance));
  check('premium är markerad som premium', premiumAllowance?.premium === true, JSON.stringify(premiumAllowance));
  check('inga premium-reservationer ligger kvar', reservationCount(premium.userId) === 0);

  // ================================ 5. Flera processer delar samma databas
  const raceUser = crypto.randomUUID();
  const raceEmail = `race-${crypto.randomBytes(4).toString('hex')}@example.test`;
  db.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(raceUser, raceEmail, 'x', 'Race', 'student', new Date().toISOString());

  const childCode = `
    const { reserveAiUsage } = await import(${JSON.stringify(plansUrl)});
    const result = reserveAiUsage(${JSON.stringify(raceUser)}, { kind: 'user', id: ${JSON.stringify(raceUser)} });
    process.stdout.write(result.ok ? 'OK' : 'LIMIT');
  `;
  const childEnv = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'TMPDIR']) {
    if (process.env[key] !== undefined) childEnv[key] = process.env[key];
  }
  Object.assign(childEnv, { DATA_DIR: app.dataDir, NODE_ENV: 'test' });

  const runChild = () => new Promise((resolve) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', childCode], {
      env: childEnv, stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('exit', (code) => resolve({ code, stdout: stdout.trim(), stderr }));
  });

  const childResults = await Promise.all(Array.from({ length: 20 }, () => runChild()));
  check('alla tjugo processer avslutas utan fel', childResults.every((result) => result.code === 0),
    childResults.filter((result) => result.code !== 0).map((result) => result.stderr.slice(-200)).join(' | '));
  check('exakt tio processer får en reservation',
    childResults.filter((result) => result.stdout === 'OK').length === 10,
    childResults.map((result) => result.stdout || '?').join(','));
  check('exakt tio processer nekas',
    childResults.filter((result) => result.stdout === 'LIMIT').length === 10,
    childResults.map((result) => result.stdout || '?').join(','));
  check('databasen innehåller exakt tio reserverade platser', reservationCount(raceUser) === 10,
    String(reservationCount(raceUser)));

  const raceAllowance = await import('../../server/plans.mjs').then((module) =>
    module.aiAllowance(raceUser, { kind: 'user', id: raceUser }));
  check('reservationerna räknas som använd kvot', raceAllowance.used === 10 && raceAllowance.remaining === 0,
    JSON.stringify(raceAllowance));

  // Städa reservationerna så att testkatalogen kan tas bort utan rester.
  db.prepare('DELETE FROM ai_quota_reservations WHERE learner_id = ?').run(raceUser);
  check('städningen tog bort alla testreservationer', reservationCount(raceUser) === 0);
} finally {
  db.close();
  await app.stop();
  await new Promise((resolve) => fakeAi.close(resolve));
  try { fs.rmSync(root, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
