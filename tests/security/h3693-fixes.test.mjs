#!/usr/bin/env node
// H3.6.93: regressionstest för de sju låga fynden.
//
//   LOW-2  sessionen har ett glidande tomgångstak (14 dagar) och ett absolut
//          tak (30 dagar); en utgången session raderas,
//   LOW-4  bara bilder serveras inline, dokument laddas ner som bilaga och
//          filsvar bär en sandbox-CSP,
//   LOW-5  en förfalskad X-Forwarded-Host kan inte godkänna ett främmande
//          Origin,
//   LOW-6  APP_ORIGINS accepterar bara rena värdar; jokertecken, sökväg,
//          inloggningsuppgifter och http i drift avvisas,
//   LOW-7  ett leveransfel sparas som en kontrollerad kod, aldrig som rå text.
//
// Servern körs som egen process mot en tillfällig datakatalog. Produktionsdata
// rörs aldrig.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

import { check, summary, startServer } from '../support/server-harness.mjs';
import { parseExtraOriginHosts } from '../../server/origin.mjs';
import { deliveryErrorCode, deliveryTimeoutError } from '../../server/outbox-error.mjs';

const DAY = 86_400_000;
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const sessionRow = (db, userId) => db.prepare(
  'SELECT token_hash, created_at, expires_at FROM sessions WHERE user_id = ?',
).get(userId);

async function sessionTests() {
  const app = await startServer({ label: 'h3693-session' });
  try {
    const registered = await app.register({ name: 'Sessionsprov' });
    check('kontot skapades', registered.result.status === 201, registered.result.text);
    const userId = registered.result.body?.user?.id;
    const api = registered.api;

    let row;
    {
      const db = app.openDb();
      try { row = sessionRow(db, userId); } finally { db.close(); }
    }
    const createdMs = Date.parse(row?.created_at ?? '');
    const expiresMs = Date.parse(row?.expires_at ?? '');
    check('LOW-2: ny session har 14 dagars tomgångsfönster',
      Number.isFinite(expiresMs) && Math.abs((expiresMs - createdMs) - 14 * DAY) < 60_000,
      `${row?.created_at} → ${row?.expires_at}`);

    // Nära halva fönstret: nästa användning ska förlänga tiden.
    {
      const db = app.openDb();
      try {
        db.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?')
          .run(new Date(Date.now() + 2 * DAY).toISOString(), row.token_hash);
      } finally { db.close(); }
    }
    const touched = await api.get('/api/uploads');
    check('LOW-2: en aktiv session fungerar', touched.status === 200, touched.text.slice(0, 120));
    {
      const db = app.openDb();
      try { row = sessionRow(db, userId); } finally { db.close(); }
    }
    const touchedMs = Date.parse(row?.expires_at ?? '');
    check('LOW-2: aktivitet förlänger tomgångsfönstret',
      touchedMs - Date.now() > 10 * DAY, row?.expires_at);

    // Utgången session: avvisas och raderas.
    {
      const db = app.openDb();
      try {
        db.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?')
          .run(new Date(Date.now() - 3_600_000).toISOString(), row.token_hash);
      } finally { db.close(); }
    }
    const expired = await api.get('/api/uploads');
    check('LOW-2: en utgången session avvisas', expired.status === 401, `${expired.status}`);
    {
      const db = app.openDb();
      try { row = sessionRow(db, userId); } finally { db.close(); }
    }
    check('LOW-2: den utgångna sessionen raderas', row === undefined, JSON.stringify(row));

    // Absolut tak: 30 dagar från skapandet, även med färsk expires_at.
    const relogin = await api.post('/api/auth/login', {
      email: registered.payload.email, password: registered.payload.password,
    });
    check('LOW-2: ny inloggning ger en ny session', relogin.status === 200, relogin.text.slice(0, 120));
    {
      const db = app.openDb();
      try {
        db.prepare(`UPDATE sessions SET created_at = ?, expires_at = ? WHERE user_id = ?`)
          .run(new Date(Date.now() - 40 * DAY).toISOString(),
            new Date(Date.now() + 10 * DAY).toISOString(), userId);
      } finally { db.close(); }
    }
    const absolute = await api.get('/api/uploads');
    check('LOW-2: det absoluta taket på 30 dagar gäller', absolute.status === 401, `${absolute.status}`);
    {
      const db = app.openDb();
      try { row = sessionRow(db, userId); } finally { db.close(); }
    }
    check('LOW-2: sessionen över det absoluta taket raderas', row === undefined, JSON.stringify(row));
  } finally {
    await app.stop();
  }
}

async function shortIdleTest() {
  const app = await startServer({ label: 'h3693-idle', env: { SESSION_IDLE_DAYS: '1' } });
  try {
    const registered = await app.register({ name: 'Kort tomgång' });
    const userId = registered.result.body?.user?.id;
    let row;
    {
      const db = app.openDb();
      try { row = sessionRow(db, userId); } finally { db.close(); }
    }
    const createdMs = Date.parse(row?.created_at ?? '');
    const expiresMs = Date.parse(row?.expires_at ?? '');
    check('LOW-2: SESSION_IDLE_DAYS styr fönstret',
      Number.isFinite(expiresMs) && Math.abs((expiresMs - createdMs) - DAY) < 60_000,
      `${row?.created_at} → ${row?.expires_at}`);
  } finally {
    await app.stop();
  }
}

async function uploadTests() {
  const app = await startServer({ label: 'h3693-upload' });
  try {
    const registered = await app.register({ name: 'Filsprov' });
    const userId = registered.result.body?.user?.id;
    const api = registered.api;
    const storage = path.join(app.dataDir, 'uploads', userId);
    fs.mkdirSync(storage, { recursive: true, mode: 0o700 });

    const addUpload = (name, mime, kind, extension, bytes) => {
      const id = crypto.randomUUID();
      const relative = `${userId}/${id}.${extension}`;
      fs.writeFileSync(path.join(app.dataDir, 'uploads', relative), bytes, { mode: 0o600 });
      const db = app.openDb();
      try {
        db.prepare(`INSERT INTO uploads (id, user_id, name, mime, kind, size, text_content, file_path, created_at)
          VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?)`)
          .run(id, userId, name, mime, kind, bytes.length, relative, new Date().toISOString());
      } finally { db.close(); }
      return id;
    };

    const imageId = addUpload('bild.png', 'image/png', 'png', 'png', Buffer.from(PNG, 'base64'));
    const pdfId = addUpload('dokument.pdf', 'application/pdf', 'pdf', 'pdf',
      Buffer.from('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n1 0 obj\n<<>>\nendobj\n', 'latin1'));
    const docxId = addUpload('dokument.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'docx', 'docx', Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]));

    const fetchFile = (id) => fetch(`${app.base}/api/uploads/${id}/file`, {
      headers: { Cookie: api.cookie },
    });

    const image = await fetchFile(imageId);
    check('LOW-4: bilden serveras inline',
      image.headers.get('content-disposition')?.startsWith('inline') === true,
      image.headers.get('content-disposition'));
    check('LOW-4: filsvaret har en sandbox-CSP',
      /sandbox/.test(image.headers.get('content-security-policy') || ''),
      image.headers.get('content-security-policy'));

    const pdf = await fetchFile(pdfId);
    check('LOW-4: PDF laddas ner som bilaga',
      pdf.headers.get('content-disposition')?.startsWith('attachment') === true,
      pdf.headers.get('content-disposition'));
    check('LOW-4: PDF-svaret har en sandbox-CSP',
      /sandbox/.test(pdf.headers.get('content-security-policy') || ''),
      pdf.headers.get('content-security-policy'));

    const docx = await fetchFile(docxId);
    check('LOW-4: DOCX laddas ner som bilaga',
      docx.headers.get('content-disposition')?.startsWith('attachment') === true,
      docx.headers.get('content-disposition'));

    check('LOW-4: nosniff finns kvar på filsvaret',
      pdf.headers.get('x-content-type-options') === 'nosniff');
  } finally {
    await app.stop();
  }
}

function appOriginTests() {
  const valid = parseExtraOriginHosts('https://preview.example.test, https://app.study.se', { NODE_ENV: 'production' });
  check('LOW-6: giltiga https-poster godkänns',
    valid.invalid.length === 0 && valid.hosts.has('preview.example.test') && valid.hosts.has('app.study.se'),
    JSON.stringify([...valid.hosts]));

  const wildcard = parseExtraOriginHosts('https://*.example.test', { NODE_ENV: 'production' });
  check('LOW-6: jokertecken avvisas', wildcard.hosts.size === 0 && wildcard.invalid.length === 1,
    JSON.stringify(wildcard.invalid));

  const withPath = parseExtraOriginHosts('https://preview.example.test/app', { NODE_ENV: 'production' });
  check('LOW-6: sökväg i posten avvisas', withPath.hosts.size === 0, JSON.stringify(withPath.invalid));

  const credentials = parseExtraOriginHosts('https://user:pw@preview.example.test', { NODE_ENV: 'production' });
  check('LOW-6: inloggningsuppgifter avvisas', credentials.hosts.size === 0,
    JSON.stringify(credentials.invalid));

  const cleartext = parseExtraOriginHosts('http://preview.example.test', { NODE_ENV: 'production' });
  check('LOW-6: http avvisas i drift', cleartext.hosts.size === 0, JSON.stringify(cleartext.invalid));

  const placeholder = parseExtraOriginHosts('https://app.example.com', { NODE_ENV: 'production' });
  check('LOW-6: mallens app.example.com avvisas', placeholder.hosts.size === 0,
    JSON.stringify(placeholder.invalid));

  const devLocal = parseExtraOriginHosts('http://localhost:3000', { NODE_ENV: 'development' });
  check('LOW-6: http till localhost fungerar i utveckling',
    devLocal.invalid.length === 0 && devLocal.hosts.has('localhost:3000'), JSON.stringify(devLocal.invalid));
}

async function csrfTests() {
  const app = await startServer({
    label: 'h3693-csrf',
    env: { APP_ORIGINS: 'https://preview.example.test' },
  });
  try {
    const post = (headers) => fetch(`${app.base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify({ email: 'saknas@example.test', password: 'FelLosenord123' }),
    });

    const sameOrigin = await post({ Origin: app.base });
    check('LOW-5: samma ursprung godkänns även utan CSRF-header',
      sameOrigin.status !== 403, `${sameOrigin.status}`);

    const configured = await post({ Origin: 'https://preview.example.test' });
    check('LOW-6: en konfigurerad extravärd godkänns',
      configured.status !== 403, `${configured.status}`);

    const spoofedForwardedHost = await post({
      Origin: 'https://evil.test', 'X-Forwarded-Host': 'evil.test',
    });
    check('LOW-5: förfalskad X-Forwarded-Host godkänner inte ett främmande Origin',
      spoofedForwardedHost.status === 403, `${spoofedForwardedHost.status}`);

    const spoofedWithOrigin = await post({
      Origin: 'https://evil.test', Referer: 'https://evil.test/path',
      'X-Forwarded-Host': 'evil.test',
    });
    check('LOW-5: Referer kan inte heller lura host-kontrollen',
      spoofedWithOrigin.status === 403, `${spoofedWithOrigin.status}`);
  } finally {
    await app.stop();
  }
}

function deliveryErrorTests() {
  check('LOW-7: HTTP-status blir en kontrollerad kod',
    deliveryErrorCode({ code: 400 }) === 'SVIX_HTTP_400', deliveryErrorCode({ code: 400 }));
  check('LOW-7: timeout behåller sin kod',
    deliveryErrorCode({ code: 'SVIX_TIMEOUT' }) === 'SVIX_TIMEOUT');
  // H3.6.94: tidsgränsen kastar nu ett fel med .code, inte bara en text.
  check('LOW-7: tidsgränsfel blir SVIX_TIMEOUT',
    deliveryErrorCode(deliveryTimeoutError()) === 'SVIX_TIMEOUT',
    deliveryErrorCode(deliveryTimeoutError()));
  check('LOW-7: rå feltext sparas aldrig',
    deliveryErrorCode(new Error('POST https://api.svix.com/x?token=hemlig')) === 'SVIX_ERROR',
    deliveryErrorCode(new Error('POST https://api.svix.com/x?token=hemlig')));
  check('LOW-7: icke-numerisk kod blir SVIX_ERROR',
    deliveryErrorCode({ code: 'ENOTFOUND' }) === 'ENOTFOUND',
    deliveryErrorCode({ code: 'ENOTFOUND' }));
}

async function midnightTimerTests() {
  // Ett pass som börjar 23:58 och slutar 00:01 ska räknas som studietid idag.
  // Testet bygger raden från dagens UTC-datum, så det är oberoende av när det
  // körs; med den gamla grupperingen (startdagen) gav raden alltid fel dag.
  const app = await startServer({ label: 'h3693-midnatt' });
  try {
    const registered = await app.register({ name: 'Midnattssprov' });
    const userId = registered.result.body?.user?.id;
    const api = registered.api;
    const today = new Date().toISOString().slice(0, 10);
    const endedAt = new Date(`${today}T00:01:00.000Z`).toISOString();
    const startedAt = new Date(Date.parse(endedAt) - 2 * 60_000).toISOString();
    {
      const db = app.openDb();
      try {
        db.prepare(`INSERT INTO study_sessions
          (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
          VALUES (?, ?, 'user', ?, NULL, NULL, ?, ?, 120, NULL, 0)`)
          .run(crypto.randomUUID(), userId, userId, startedAt, endedAt);
      } finally { db.close(); }
    }
    const stats = await api.get('/api/timer/stats');
    check('H3.6.93: ett pass över midnatt räknas på slutdagen',
      stats.status === 200 && stats.body?.todayMinutes >= 2 && stats.body?.weekMinutes >= 2,
      `${stats.status} ${stats.text.slice(0, 160)}`);
    const todayRow = stats.body?.chart?.find((row) => row.day === today);
    check('H3.6.93: stapeldiagrammet lägger tiden på slutdagen',
      todayRow?.minutes >= 2, JSON.stringify(todayRow));
    check('H3.6.93: studiedagen räknas på slutdagen',
      stats.body?.studyDaysThisWeek >= 1, String(stats.body?.studyDaysThisWeek));
  } finally {
    await app.stop();
  }
}

function staticTests() {
  const index = fs.readFileSync(path.join(import.meta.dirname, '../../server/index.mjs'), 'utf8');
  check('LOW-5: host-kontrollen kräver att X-Forwarded-Host finns i APP_ORIGINS',
    index.includes('extraOriginHosts.has(forwardedHost)'));
  check('LOW-4: filsvaret sätter sandbox-CSP',
    index.includes("\"default-src 'none'; sandbox\""));

  const outbox = fs.readFileSync(path.join(import.meta.dirname, '../../server/outbox.mjs'), 'utf8');
  check('LOW-7: outboxen sparar en felkod, inte leverantörens text',
    outbox.includes('deliveryErrorCode(error)') && !outbox.includes('String(error?.message'));
  check('LOW-7: tidsgränsen använder det kodade felet',
    outbox.includes('deliveryTimeoutError()'));

  const webhooks = fs.readFileSync(path.join(import.meta.dirname, '../../server/webhooks.mjs'), 'utf8');
  check('LOW-7: webhookloggen skriver en kod, inte leverantörens text',
    webhooks.includes('deliveryErrorCode(error)') && !webhooks.includes('error?.message'));
}

await sessionTests();
await shortIdleTest();
await uploadTests();
appOriginTests();
await csrfTests();
await midnightTimerTests();
deliveryErrorTests();
staticTests();

process.exit(summary() === 0 ? 0 : 1);
