#!/usr/bin/env node
// H3.7.29: registreringen får inte avslöja om en e-postadress har ett konto.
//
// Testet kör mot en tillfällig datakatalog och en lokal e-postattrapp. Det
// jämför svar, status, cookies och svarstid för en ny och en befintlig adress,
// kontrollerar att inget andra konto skapas eller loggas in, att
// verifieringsflödet fortfarande fungerar och att ett trasigt utskick rapporteras
// som misslyckat i stället för som lyckat.
import http from 'node:http';
import crypto from 'node:crypto';
import { check, summary, startServer } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const OTHER_PASSWORD = 'AnnatLösenord987';
const JSON_HEADERS = { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' };

const postJson = async (base, path, body) => {
  const started = Date.now();
  const response = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(body),
  });
  const text = await response.text();
  let parsed = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
  return {
    status: response.status,
    body: parsed,
    text,
    setCookie: response.headers.getSetCookie?.() ?? [],
    ms: Date.now() - started,
  };
};

const mailMock = http.createServer((request, response) => {
  let body = '';
  request.on('data', (chunk) => { body += chunk; });
  request.on('end', () => {
    try { mails.push(JSON.parse(body)); } catch { mails.push({ raw: body }); }
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end('{"id":"mock"}');
  });
});
const mails = [];

const one = (app, sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};

let app = null;
let failingMailApp = null;
try {
  await new Promise((resolve) => mailMock.listen(0, '127.0.0.1', resolve));
  const mailPort = Number(mailMock.address().port);
  const mailEnv = {
    REQUIRE_EMAIL_VERIFICATION: '1',
    RESEND_API_KEY: 'test-nyckel',
    MAIL_FROM: 'no-reply@example.test',
    APP_ORIGIN: 'https://app.example.test',
    RESEND_API_BASE: `http://127.0.0.1:${mailPort}`,
  };
  app = await startServer({ label: 'signup-enum', env: mailEnv });
  const email = `enum-${crypto.randomUUID()}@example.test`;

  // ------------------------------------------------- ny och befintlig adress
  const created = await postJson(app.base, '/api/auth/register', {
    email, password: PASSWORD, name: 'Första kontot',
  });
  check('ny adress: 201', created.status === 201, created.text);
  check('ny adress: svaret är generiskt', created.body?.ok === true
    && created.body?.user === undefined && created.body?.profile === undefined
    && created.body?.email === undefined, created.text);
  check('ny adress: verifiering krävs i produktion', created.body?.emailVerification?.required === true);
  check('ny adress: utskicket rapporteras som skickat', created.body?.emailVerification?.delivery === 'email');
  check('ny adress: ingen session sätts före verifiering', created.setCookie.length === 0, created.setCookie.join('|'));

  const duplicate = await postJson(app.base, '/api/auth/register', {
    email, password: OTHER_PASSWORD, name: 'Andra försöket',
  });
  check('befintlig adress: samma status', duplicate.status === created.status, `${created.status}/${duplicate.status}`);
  check('befintlig adress: exakt samma svarstext', duplicate.text === created.text,
    `${created.text}\n${duplicate.text}`);
  check('befintlig adress: ingen kontodata', duplicate.body?.user === undefined
    && duplicate.body?.profile === undefined && duplicate.body?.email === undefined);
  check('befintlig adress: ingen session sätts', duplicate.setCookie.length === 0, duplicate.setCookie.join('|'));
  check('befintlig adress: inget 409 och ingen EMAIL_TAKEN', duplicate.status !== 409
    && !duplicate.text.includes('EMAIL_TAKEN'));

  check('endast ett konto finns', one(app, 'SELECT COUNT(*) AS n FROM users WHERE email = ?', email)?.n === 1);
  check('endast en profil finns',
    one(app, 'SELECT COUNT(*) AS n FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.email = ?', email)?.n === 1);
  check('det andra lösenordet används inte',
    (await postJson(app.base, '/api/auth/login', { email, password: OTHER_PASSWORD })).status === 401);
  check('det första lösenordet gäller men kräver verifiering',
    (await postJson(app.base, '/api/auth/login', { email, password: PASSWORD })).body?.error?.code === 'EMAIL_NOT_VERIFIED');

  // ----------------------------------------------------------- e-postutskick
  check('två mejl skickades: verifiering och neutralt meddelande', mails.length === 2,
    JSON.stringify(mails.map((mail) => mail.subject)));
  const verificationMail = mails[0] ?? {};
  const noticeMail = mails[1] ?? {};
  check('första mejlet är verifieringsmejlet',
    /Verifiera din e-postadress/.test(String(verificationMail.subject ?? ''))
      && String(verificationMail.text ?? '').includes('/app.html#/verifiera?token='));
  check('andra mejlet är ett neutralt registreringsmeddelande',
    /Registreringsförsök/.test(String(noticeMail.subject ?? ''))
      && !String(noticeMail.text ?? '').includes('verifiera?token=')
      && !String(noticeMail.text ?? '').includes('/aterstall?token='),
    String(noticeMail.text ?? '').slice(0, 200));
  check('meddelandet avslöjar inte kontots uppgifter',
    !String(noticeMail.text ?? '').toLowerCase().includes('första kontot')
      && !String(noticeMail.text ?? '').includes(email));

  // ------------------------------------------------------- verifiering fungerar
  const token = (/\/app\.html#\/verifiera\?token=([a-f0-9]{64})/.exec(String(verificationMail.text ?? '')) || [])[1];
  check('verifieringstoken finns i mejlet', typeof token === 'string' && token.length === 64);
  const verified = await postJson(app.base, '/api/auth/verify', { token });
  check('verifieringslänken fungerar', verified.status === 200, verified.text);
  check('kontot är verifierat', Boolean(one(app, 'SELECT email_verified_at FROM users WHERE email = ?', email)?.email_verified_at));
  const login = await postJson(app.base, '/api/auth/login', { email, password: PASSWORD });
  check('det går att logga in efter verifiering', login.status === 200 && login.body?.user?.email === email, login.text);
  const wrongAfter = await postJson(app.base, '/api/auth/login', { email, password: OTHER_PASSWORD });
  check('det andra lösenordet fungerar fortfarande inte', wrongAfter.status === 401);

  // ------------------------------------------------------------- svarstid
  check('båda svaren tog mätbar tid', created.ms > 0 && duplicate.ms > 0,
    `${created.ms} ms / ${duplicate.ms} ms`);
  check('svarstiden skiljer sig inte markant', Math.abs(created.ms - duplicate.ms) < 2000,
    `${created.ms} ms / ${duplicate.ms} ms`);

  // ------------------------------------------------------- login/reset orörda
  const knownWrong = await postJson(app.base, '/api/auth/login', { email, password: 'FelLösenord12345' });
  const unknownWrong = await postJson(app.base, '/api/auth/login', {
    email: `okand-${crypto.randomUUID()}@example.test`, password: 'FelLösenord12345',
  });
  check('känd och okänd adress ger samma loginsvar',
    knownWrong.status === 401 && unknownWrong.status === 401 && knownWrong.text === unknownWrong.text);
  const forgotKnown = await postJson(app.base, '/api/auth/forgot', { email });
  const forgotUnknown = await postJson(app.base, '/api/auth/forgot', {
    email: `okand-${crypto.randomUUID()}@example.test`,
  });
  check('lösenordsåterställning svarar likadant för känd och okänd adress',
    forgotKnown.status === 200 && forgotUnknown.status === 200
      && forgotKnown.text === forgotUnknown.text, `${forgotKnown.text} / ${forgotUnknown.text}`);

  // --------------------------------------------------------------- rate limit
  let statuses = [];
  for (let i = 0; i < 9; i += 1) {
    const attempt = await postJson(app.base, '/api/auth/register', {
      email: `rate-${crypto.randomUUID()}@example.test`, password: PASSWORD, name: 'Rate',
    });
    statuses.push(attempt.status);
  }
  check('registreringen behåller sin gräns (tio per tio minuter)', statuses.at(-1) === 429,
    statuses.join(','));
  check('den elfte begäran får RATE_LIMITED',
    statuses.filter((status) => status === 429).length === 1 && statuses.at(-1) === 429, statuses.join(','));

  // ------------------------------------------------- trasig e-posttjänst
  failingMailApp = await startServer({
    label: 'signup-mailfail',
    env: {
      ...mailEnv,
      RATE_LIMIT_DISABLED: '1',
      // Stängd port: anslutningen nekas direkt.
      RESEND_API_BASE: 'http://127.0.0.1:9',
    },
  });
  const failingEmail = `fail-${crypto.randomUUID()}@example.test`;
  const failedNew = await postJson(failingMailApp.base, '/api/auth/register', {
    email: failingEmail, password: PASSWORD, name: 'Trasigt mejl',
  });
  const failedDuplicate = await postJson(failingMailApp.base, '/api/auth/register', {
    email: failingEmail, password: OTHER_PASSWORD, name: 'Trasigt igen',
  });
  check('trasigt utskick: registreringen lyckas ändå med 201',
    failedNew.status === 201 && failedDuplicate.status === 201, `${failedNew.status}/${failedDuplicate.status}`);
  check('trasigt utskick rapporteras som failed, inte som lyckat',
    failedNew.body?.emailVerification?.delivery === 'failed'
      && failedNew.body?.emailVerification?.retryable === true, failedNew.text);
  check('trasigt utskick ger samma svar för befintlig adress', failedDuplicate.text === failedNew.text,
    `${failedNew.text}\n${failedDuplicate.text}`);
  check('kontot skapades trots trasigt utskick',
    one(failingMailApp, 'SELECT COUNT(*) AS n FROM users WHERE email = ?', failingEmail)?.n === 1);
} catch (error) {
  check(`testet kraschade: ${error?.message ?? error}`, false);
} finally {
  if (app) await app.stop();
  if (failingMailApp) await failingMailApp.stop();
  await new Promise((resolve) => mailMock.close(resolve));
}

process.exit(summary() ? 1 : 0);
