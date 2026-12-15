#!/usr/bin/env node
// End-to-end-rökprov mot en körande server. Körs mot en lokal, tillfällig
// testinstans – aldrig mot produktion.
//
//   DATA_DIR=/tmp/<testkatalog> BASE=http://127.0.0.1:<port> node scripts/smoke-test.mjs
//
// Skyddsräcken:
//   • BASE måste vara loopback (127.0.0.1, ::1 eller localhost).
//   • DATA_DIR måste vara uttryckligen satt, ligga under TMPDIR och innehålla
//     den databas servern använder. Produktionskatalogen ./data avvisas.
//   • NODE_ENV=production avvisas.
//   • Inget AI-, Stripe-, Svix- eller e-postanrop görs. AI-status läses bara;
//     /api/chat anropas aldrig, så ingen extern tjänst kontaktas.
//
// Autentisering sker uteslutande med serverns HttpOnly-sessioncookie, precis
// som webbläsaren. Inga Bearer-token skickas eller sparas, och ingen token
// loggas eller skrivs till disk.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = String(process.env.BASE || 'http://127.0.0.1:3100').replace(/\/$/, '');
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : '';
const PASSWORD = 'Rokprov-Losenord-12345';

let passed = 0;
let failed = 0;
const check = (name, condition, detail = '') => {
  if (condition) { passed += 1; console.log(`PASS  ${name}`); }
  else { failed += 1; console.log(`FAIL  ${name}${detail ? ` – ${detail}` : ''}`); }
};
const failFast = (message) => {
  console.error(`FEL: ${message}`);
  process.exit(2);
};

// ---------------------------------------------------------------- skyddsräcken
let baseUrl;
try { baseUrl = new URL(BASE); } catch { failFast(`BASE är inte en giltig URL: ${BASE}`); }
const loopback = new Set(['127.0.0.1', 'localhost', '::1', '[::1]']);
if (!loopback.has(baseUrl.hostname) && process.env.SMOKE_ALLOW_REMOTE !== '1') {
  failFast(`BASE måste vara loopback (fick ${baseUrl.hostname}). Sätt SMOKE_ALLOW_REMOTE=1 bara om du medvetet kör mot en fjärrinstans.`);
}
if (!DATA_DIR) {
  failFast('DATA_DIR saknas. Rökprovet måste peka på serverns tillfälliga datakatalog, t.ex. DATA_DIR=/tmp/sr-smoke. Produktionskatalogen används aldrig.');
}
if (process.env.NODE_ENV === 'production') {
  failFast('NODE_ENV=production avvisas. Kör rökprovet mot en testinstans med NODE_ENV=test.');
}
const realTmp = fs.realpathSync(os.tmpdir());
const realData = fs.existsSync(DATA_DIR) ? fs.realpathSync(DATA_DIR) : DATA_DIR;
const relative = path.relative(realTmp, realData);
if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
  failFast(`DATA_DIR (${DATA_DIR}) ligger utanför TMPDIR (${realTmp}). Rökprovet får bara använda en isolerad testkatalog.`);
}
const DB_PATH = path.join(realData, 'studyreward.db');
if (!fs.existsSync(DB_PATH)) failFast(`Hittar ingen databas på ${DB_PATH}. Starta testservern med samma DATA_DIR först.`);

// Modulerna öppnar samma tillfälliga databas som testservern. Skyddet i
// db.mjs tillåter detta eftersom DATA_DIR är explicit och ligger under TMPDIR.
process.env.DATA_DIR = realData;
process.env.NODE_ENV = process.env.NODE_ENV || 'test';
const { db } = await import('../server/db.mjs');

// ---------------------------------------------------------------- cookie-jar
let cookie = '';
const rememberCookies = (response) => {
  for (const line of response.headers.getSetCookie?.() ?? []) {
    const pair = line.split(';')[0];
    const [name, value] = pair.split('=');
    if (name !== 'sr_session') continue;
    cookie = value ? pair : '';
  }
};

async function req(urlPath, { method = 'GET', body } = {}) {
  const headers = { 'X-Requested-With': 'studyreward' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (cookie) headers.Cookie = cookie;
  const response = await fetch(`${BASE}${urlPath}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    redirect: 'manual',
  });
  rememberCookies(response);
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { status: response.status, data, text, headers: response.headers };
}

const email = `rokprov-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.test`;
const adminEmail = String(process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
if (!adminEmail) failFast('ADMIN_EMAIL saknas. Sätt samma ADMIN_EMAIL som testservern använder.');

// ------------------------------------------------------------------- tester
const health = await req('/api/health');
check('health svarar 200', health.status === 200 && health.data?.ok === true, health.text);

const content = await req('/api/content');
const areas = content.data?.grades?.reduce((sum, grade) => sum + grade.subjects.reduce((n, subject) => n + subject.areaCount, 0), 0);
check('innehållskatalogen laddas', content.status === 200 && Number(areas) > 0, `områden ${areas}`);
check('endast grundskolan är aktiv', content.data?.tracks?.length === 1 && content.data.tracks[0].id === 'grund');
check('AI-status läses utan att någon AI-tjänst anropas',
  typeof content.data?.ai?.available === 'boolean' && typeof content.data.ai.provider === 'string',
  JSON.stringify(content.data?.ai));

const register = await req('/api/auth/register', { method: 'POST', body: { email, password: PASSWORD, name: 'Rökprov Elev' } });
check('registrering lyckas', register.status === 201, register.text);
check('registreringen sätter en HttpOnly-sessionscookie', Boolean(cookie), cookie || 'ingen cookie');
const setCookie = register.headers.getSetCookie?.() ?? [];
check('sessionscookien är HttpOnly och SameSite', setCookie.some((line) => /^sr_session=/.test(line) && /HttpOnly/i.test(line) && /SameSite=/i.test(line)), setCookie.join(' | '));
check('registreringen returnerar ingen sessionstoken i svaret',
  register.data && !('token' in register.data) && !('sessionToken' in register.data), register.text.slice(0, 200));

const me = await req('/api/auth/me');
check('cookien autentiserar användaren', me.status === 200 && me.data?.user?.email === email, me.text);

// Rökprovet får bara skriva i den databas servern faktiskt använder.
const storedUser = db.prepare('SELECT id, email FROM users WHERE email = ?').get(email);
check('servern använder samma tillfälliga DATA_DIR som rökprovet', Boolean(storedUser), email);
check('serverns databas ligger under TMPDIR', realData.startsWith(realTmp), realData);

const duplicate = await req('/api/auth/register', { method: 'POST', body: { email, password: PASSWORD } });
// H3.7.29: en befintlig adress får samma generiska 201-svar som en ny och
// avslöjar därför inte att kontot finns. Inget andra konto skapas.
check('dubbel registrering ger samma generiska svar',
  duplicate.status === 201 && duplicate.data?.ok === true && duplicate.data?.user === undefined,
  duplicate.text);
check('dubbel registrering skapar inget andra konto',
  db.prepare('SELECT COUNT(*) AS n FROM users WHERE email = ?').get(email)?.n === 1);

const login = await req('/api/auth/login', { method: 'POST', body: { email, password: PASSWORD } });
check('inloggning lyckas och förnyar cookien', login.status === 200 && Boolean(cookie), login.text);

const profile = await req('/api/profile');
check('profilen hämtas med cookie', profile.status === 200 && profile.data?.profile?.track === 'grund', profile.text);
const switchGrade = await req('/api/profile', { method: 'PUT', body: { track: 'grund', scope: '5' } });
check('årskursen kan ändras', switchGrade.status === 200 && switchGrade.data?.profile?.scope === '5', switchGrade.text);
await req('/api/profile', { method: 'PUT', body: { track: 'grund', scope: '7' } });

const study = await req('/api/study/matematik');
check('studieområden för matematik åk 7', study.status === 200 && study.data?.areas?.length > 0, study.text.slice(0, 200));
const areaKey = study.data?.areas?.[0]?.key;
check('ett studieområde finns', Boolean(areaKey), JSON.stringify(study.data?.areas?.[0]));
const selected = await req('/api/study/select-area', { method: 'POST', body: { key: areaKey } });
check('ett område kan väljas', selected.status === 200, selected.text);

const quiz = await req('/api/quiz/start', { method: 'POST', body: { key: areaKey } });
check('quizet har 30 frågor', [200, 201].includes(quiz.status) && quiz.data?.questions?.length === 30, `status ${quiz.status}, fick ${quiz.data?.questions?.length}`);
check('quizet döljer rätt svar', quiz.data?.questions?.every((q) => q.correctIndex === undefined && q.options.length === 4));
const submit = await req(`/api/quiz/${quiz.data?.id}/submit`, { method: 'POST', body: { answers: new Array(30).fill(0) } });
check('quizet rättas', submit.status === 200 && submit.data?.result?.results?.length === 30, submit.text.slice(0, 200));
// Poäng delas bara ut första gången en fråga besvaras rätt, så ett omgjort
// quiz kan ge färre poäng än antal rätta svar. Poängen får aldrig överstiga
// taket (20 per rätt + 50 vid fullt resultat) och måste vara ett heltal.
const maxPoints = (submit.data?.result?.correct ?? 0) * 20 + (submit.data?.result?.correct === 30 ? 50 : 0);
check('poängen ligger inom rättningsregelns tak', Number.isInteger(submit.data?.result?.pointsAwarded)
  && submit.data.result.pointsAwarded >= 0 && submit.data.result.pointsAwarded <= maxPoints,
  `${submit.data?.result?.pointsAwarded} (tak ${maxPoints})`);
const resubmit = await req(`/api/quiz/${quiz.data?.id}/submit`, { method: 'POST', body: { answers: new Array(30).fill(0) } });
check('samma quiz kan inte rättas två gånger', resubmit.status === 409, resubmit.text);

const timer = await req('/api/timer/sessions', { method: 'POST', body: { seconds: 120 } });
check('timern sparar tid', timer.status === 200 && timer.data?.timer?.todayMinutes >= 2, timer.text);
const timerTooLong = await req('/api/timer/sessions', { method: 'POST', body: { seconds: 999999 } });
check('orimlig timertid nekas', timerTooLong.status === 400, timerTooLong.text);

const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const upload = await req('/api/uploads', { method: 'POST', body: { name: 'rokprov.png', mime: 'image/png', data: png } });
check('uppladdning lyckas', upload.status === 201 && Boolean(upload.data?.upload?.id), upload.text);
check('uppladdning ger inga poäng', upload.data?.pointsAwarded === 0, String(upload.data?.pointsAwarded));
const badType = await req('/api/uploads', { method: 'POST', body: { name: 'x.exe', mime: 'application/x-msdownload', data: 'QQ==' } });
check('otillåten filtyp nekas', badType.status === 415, badType.text);

const points = await req('/api/points');
check('poänghistoriken finns efter quizet', points.status === 200 && points.data?.history?.length > 0 && points.data.total > 0,
  JSON.stringify(points.data && { total: points.data.total, rows: points.data.history?.length }));

const adminDenied = await req('/api/admin/offers');
check('admin nekas för en elev', adminDenied.status === 403, adminDenied.text);

// Admin kontrolleras mot ADMIN_EMAIL vid varje anrop. Ge samma session den
// adressen i testdatabasen, så att nästa anrop får isAdmin: true.
db.prepare('UPDATE users SET email = ? WHERE email = ?').run(adminEmail, email);
const adminOk = await req('/api/admin/offers');
check('admin får lista erbjudanden', adminOk.status === 200 && adminOk.data?.offers?.length > 0, adminOk.text.slice(0, 200));
const created = await req('/api/admin/offers', {
  method: 'POST',
  body: { company: 'Testbolaget', title: 'Testrabatt', description: 'Test', terms: 'Testvillkor', discount: '5 %', pointsCost: 100, active: true, isExample: true },
});
check('admin skapar ett erbjudande', created.status === 201, created.text);
const updated = await req(`/api/admin/offers/${created.data?.id}`, { method: 'PUT', body: { active: false } });
check('admin uppdaterar erbjudandet', updated.status === 200, updated.text);
const removed = await req(`/api/admin/offers/${created.data?.id}`, { method: 'DELETE' });
check('admin tar bort erbjudandet', removed.status === 200, removed.text);

// CSRF: cookie-autentiserad JSON-mutation utan appens header ska nekas.
const noCsrf = await fetch(`${BASE}/api/profile`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json', Cookie: cookie },
  body: JSON.stringify({ track: 'grund', scope: '6' }),
});
check('cookie-mutation utan CSRF-header nekas', noCsrf.status === 403, String(noCsrf.status));
const badOrigin = await fetch(`${BASE}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' },
  body: JSON.stringify({ email, password: PASSWORD }),
});
check('främmande ursprung nekas', badOrigin.status === 403, String(badOrigin.status));

const logout = await req('/api/auth/logout', { method: 'POST' });
check('utloggning lyckas och rensar cookien', logout.status === 200 && cookie === '', `${logout.status} ${cookie}`);
const afterLogout = await req('/api/points');
check('skyddade sidor kräver inloggning efter utloggning', afterLogout.status === 401, String(afterLogout.status));

db.close();
console.log(`\n${passed} passerade, ${failed} misslyckades`);
process.exit(failed ? 1 : 0);
