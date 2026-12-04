#!/usr/bin/env node
// Regressionstest för K1: en ogiltig Host-header eller request-target får inte
// krascha serverprocessen. Före åtgärden gav "Host: a b" en ohanterad
// TypeError: Invalid URL som avslutade hela processen.
//
// Körs mot en egen serverprocess med tillfällig DATA_DIR under TMPDIR.
import { startServer, check, summary } from '../support/server-harness.mjs';

const app = await startServer({ label: 'k1' });

const attack = (payload) => app.raw(payload);
const ctl = (code) => String.fromCharCode(code);

try {
  const healthBefore = await app.client().get('/api/health');
  check('health-check före attackerna svarar 200', healthBefore.status === 200, JSON.stringify(healthBefore.body));

  // 1. Ogiltig Host-header (innehåller mellanslag) – föll tidigare på new URL().
  const badHost = await attack('GET /api/health HTTP/1.1\r\nHost: a b\r\nConnection: close\r\n\r\n');
  check('ogiltig Host avvisas med 400', badHost.status === 400, badHost.raw || JSON.stringify(badHost));
  check('servern lever efter ogiltig Host', app.alive(), app.log());

  // 2. Tom Host-header.
  const emptyHost = await attack('GET /api/health HTTP/1.1\r\nHost: \r\nConnection: close\r\n\r\n');
  check('tom Host avvisas med 400', emptyHost.status === 400, emptyHost.raw || JSON.stringify(emptyHost));

  // 3. Helt saknad Host-header (HTTP/1.1 kräver Host).
  const noHost = await attack('GET /api/health HTTP/1.1\r\nConnection: close\r\n\r\n');
  check('saknad Host avvisas med 400', noHost.status === 400, noHost.raw || JSON.stringify(noHost));

  // 4. Host med protokoll, snedstreck och inloggningsuppgifter – aldrig en värd.
  for (const value of ['http://evil.test/', 'user:pass@evil.test', 'evil.test/path', '-bad-.test', 'a'.repeat(300)]) {
    const result = await attack(`GET /api/health HTTP/1.1\r\nHost: ${value}\r\nConnection: close\r\n\r\n`);
    check(`felaktig Host "${value.slice(0, 30)}" avvisas med 400`, result.status === 400, result.raw || JSON.stringify(result));
  }

  // 5. Felaktigt formaterad request-target.
  const absoluteForm = await attack('GET http://[::1 HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n');
  check('absolut URL i request-target avvisas med 400', absoluteForm.status === 400, absoluteForm.raw || JSON.stringify(absoluteForm));

  const controlChar = await attack(`GET /a${ctl(1)}b HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n`);
  check('kontrolltecken i adressen avvisas med 400', controlChar.status === 400, controlChar.raw || JSON.stringify(controlChar));

  const garbage = await attack('GET\r\n\r\n');
  check('trasig request-rad avvisas med 400', garbage.status === 400, garbage.raw || JSON.stringify(garbage));

  // 6. Flera attacker i följd ska var och en avvisas utan att processen dör.
  let allRejected = true;
  for (let i = 0; i < 30; i += 1) {
    const variant = i % 3 === 0
      ? 'GET /api/health HTTP/1.1\r\nHost: a b\r\nConnection: close\r\n\r\n'
      : i % 3 === 1
        ? 'GET /api/health HTTP/1.1\r\nHost: \r\nConnection: close\r\n\r\n'
        : 'GET /api/health HTTP/1.1\r\nConnection: close\r\n\r\n';
    const result = await attack(variant);
    if (result.status !== 400) allRejected = false;
  }
  check('30 attacker i följd avvisas alla med 400', allRejected);

  // 7. Giltiga förfrågningar fungerar som vanligt efter attackerna.
  check('servern lever efter upprepade attacker', app.alive(), app.log());
  const healthAfter = await app.client().get('/api/health');
  check('health-check efter attackerna svarar 200', healthAfter.status === 200, JSON.stringify(healthAfter.body));

  const me = await app.client().get('/api/auth/me');
  check('API-svar fungerar efter attackerna', me.status === 200, `${me.status} ${me.text.slice(0, 200)}`);

  const content = await app.client().get('/api/content');
  check('publikt innehåll svarar fortfarande 200', content.status === 200, `${content.status}`);

  const index = await fetch(`${app.base}/`);
  const html = await index.text();
  check('statisk startsida serveras fortfarande', index.status === 200 && /<!doctype html>/i.test(html), `${index.status}`);

  // 8. Giltig Host med port fortsätter att fungera (det som webbläsaren skickar).
  const withPort = await app.client().get('/api/health');
  check('giltig Host med port accepteras', withPort.status === 200);

  // 9. Trasig procentkodning i en rutt ger 404 – inte 500 eller krasch.
  const badEscape = await app.client().get('/api/uploads/%E0%A4%A');
  check('trasig procentkodning ger 404', badEscape.status === 404, `${badEscape.status}`);

  // 10. Ingen ohanterad URL-krasch i loggen.
  const log = app.log();
  check('loggen innehåller ingen Invalid URL-krasch', !/Invalid URL/.test(log), log.slice(-800));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
