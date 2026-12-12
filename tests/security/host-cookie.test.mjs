#!/usr/bin/env node
// H3.7.02: __Host-sr_session med säker övergång från det gamla namnet.
//
// Testet bevisar att:
//  - HTTPS sätter __Host-prefixet (Secure, Path=/, ingen Domain),
//  - http:// (localhost) fortsätter med sr_session, eftersom webbläsaren
//    annars avvisar kakan och ingen kunde logga in lokalt,
//  - det gamla namnet fortfarande läses, så ingen pågående session tappas,
//  - __Host-namnet vinner när båda finns (ingen kaka från en äldre klient kan
//    avgöra vilken session som används),
//  - utloggning rensar båda namnen över HTTPS.
//
// Ingen riktig användardata eller nätverksanslutning används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-host-cookie-'));
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');

const {
  SESSION_COOKIE, HOST_SESSION_COOKIE, sessionCookie, sessionCookieName,
  sessionTokenFromCookies, clearedSessionCookies, parseCookies,
  userFromRequest, createSession, legacyCookieSunset, legacyCookieAccepted,
  sessionCookieUpgrade,
} = await import('../../server/auth.mjs');
const { db, nowIso } = await import('../../server/db.mjs');

try {
  check('namnet utan Secure är det gamla (sr_session)',
    sessionCookieName() === SESSION_COOKIE && SESSION_COOKIE === 'sr_session');
  check('namnet med Secure är __Host-prefixat',
    sessionCookieName({ secure: true }) === HOST_SESSION_COOKIE
    && HOST_SESSION_COOKIE === '__Host-sr_session');

  const secureCookie = sessionCookie('a'.repeat(64), { secure: true });
  const plainCookie = sessionCookie('a'.repeat(64));
  check('HTTPS-kakan har __Host-namnet', secureCookie.startsWith('__Host-sr_session='), secureCookie);
  check('HTTPS-kakan är Secure', /;\s*Secure/.test(secureCookie), secureCookie);
  check('HTTPS-kakan har Path=/ och HttpOnly',
    /;\s*Path=\//.test(secureCookie) && /HttpOnly/.test(secureCookie), secureCookie);
  check('ingen kaka har Domain-attributet',
    !/Domain=/i.test(secureCookie) && !/Domain=/i.test(plainCookie),
    `${secureCookie} | ${plainCookie}`);
  check('http-kakan har det gamla namnet och ingen Secure',
    plainCookie.startsWith('sr_session=') && !/;\s*Secure/.test(plainCookie), plainCookie);

  // Läsning: båda namnen accepteras, __Host vinner.
  check('gammalt namn läses fortfarande',
    sessionTokenFromCookies({ [SESSION_COOKIE]: 'legacy-token' }) === 'legacy-token');
  check('__Host-namnet läses',
    sessionTokenFromCookies({ [HOST_SESSION_COOKIE]: 'host-token' }) === 'host-token');
  check('__Host vinner när båda finns',
    sessionTokenFromCookies({ [SESSION_COOKIE]: 'old', [HOST_SESSION_COOKIE]: 'new' }) === 'new');
  check('inga kakor ger null', sessionTokenFromCookies({}) === null && sessionTokenFromCookies(null) === null);
  check('trasig procentkodning ger BAD_COOKIE',
    (() => {
      try { parseCookies('sr_session=%E0%A4%A'); return false; } catch (error) { return error.code === 'BAD_COOKIE'; }
    })());

  // Utloggning rensar båda namnen över HTTPS och bara det gamla över HTTP.
  const clearedSecure = clearedSessionCookies({ secure: true });
  check('HTTPS-utloggning rensar två kakor', clearedSecure.length === 2, JSON.stringify(clearedSecure));
  check('HTTPS-utloggning rensar __Host-namnet',
    clearedSecure.some((cookie) => cookie.startsWith('__Host-sr_session=;') && /Max-Age=0/.test(cookie)),
    JSON.stringify(clearedSecure));
  check('HTTPS-utloggning rensar det gamla namnet',
    clearedSecure.some((cookie) => cookie.startsWith('sr_session=;') && /Max-Age=0/.test(cookie)),
    JSON.stringify(clearedSecure));
  const clearedPlain = clearedSessionCookies();
  check('http-utloggning rensar bara det gamla namnet',
    clearedPlain.length === 1 && clearedPlain[0].startsWith('sr_session=;'), JSON.stringify(clearedPlain));

  // Partitionerad kaka (COOKIE_PARTITIONED=1) kräver Secure och får __Host.
  process.env.COOKIE_PARTITIONED = '1';
  const partitioned = sessionCookie('a'.repeat(64), { secure: true });
  testPartitioned(partitioned);
  delete process.env.COOKIE_PARTITIONED;

  // En riktig session fungerar med båda namnen – ingen loggas ut av bytet.
  const userId = 'user_cookie_test';
  db.prepare(`INSERT INTO users (id, email, password_hash, role, created_at)
    VALUES (?, ?, 'x', 'parent', ?)`).run(userId, 'cookie@example.test', nowIso());
  const legacySession = createSession(userId);
  const hostSession = createSession(userId);
  const viaLegacy = userFromRequest({ headers: { cookie: `sr_session=${legacySession.token}` } });
  const viaHost = userFromRequest({ headers: { cookie: `__Host-sr_session=${hostSession.token}` } });
  check('en gammal sr_session-session fungerar efter bytet', viaLegacy?.user?.id === userId);
  check('en __Host-sr_session-session fungerar', viaHost?.user?.id === userId);
  const both = userFromRequest({ headers: { cookie: `sr_session=${legacySession.token}; __Host-sr_session=${hostSession.token}` } });
  check('när båda kakorna finns används __Host-sessionen', both?.token === hostSession.token);
  check('en okänd token ger null',
    userFromRequest({ headers: { cookie: `sr_session=${'f'.repeat(64)}` } }) === null);

  // Den gamla kakan accepteras inte för evigt, men inte heller kortare än
  // utsatt datum. Taket hindrar att stödet blir permanent av misstag.
  delete process.env.SESSION_LEGACY_COOKIE_UNTIL;
  check('solnedgången är 2027-06-30 som standard',
    new Date(legacyCookieSunset()).toISOString().slice(0, 10) === '2027-06-30',
    new Date(legacyCookieSunset()).toISOString());
  check('det gamla namnet accepteras före solnedgången', legacyCookieAccepted(Date.parse('2027-06-01T00:00:00Z')));
  process.env.SESSION_LEGACY_COOKIE_UNTIL = '2020-01-01';
  check('efter solnedgången avvisas det gamla namnet',
    legacyCookieAccepted(Date.now()) === false
    && sessionTokenFromCookies({ [SESSION_COOKIE]: 'gammal' }) === null);
  check('__Host-namnet fungerar även efter solnedgången',
    sessionTokenFromCookies({ [HOST_SESSION_COOKIE]: 'ny' }) === 'ny');
  process.env.SESSION_LEGACY_COOKIE_UNTIL = '2099-01-01';
  check('solnedgången kan inte skjutas längre än taket 2028-06-30',
    new Date(legacyCookieSunset()).toISOString().slice(0, 10) === '2028-06-30',
    new Date(legacyCookieSunset()).toISOString());
  delete process.env.SESSION_LEGACY_COOKIE_UNTIL;

  // Uppgraderingskakan: bara HTTPS, bara gamla namnet, samma token.
  process.env.COOKIE_SECURE = '1';
  const oldToken = legacySession.token;
  const upgrade = sessionCookieUpgrade({ headers: { cookie: `sr_session=${oldToken}` } }, oldToken);
  check('uppgradering sätter __Host-namnet med samma token',
    Boolean(upgrade) && upgrade.startsWith(`__Host-sr_session=${oldToken}`), String(upgrade));
  check('uppgradering sker inte när __Host-kakan redan finns',
    sessionCookieUpgrade({ headers: { cookie: `sr_session=${oldToken}; __Host-sr_session=${oldToken}` } }, oldToken) === null);
  check('uppgradering sker inte utan gammal kaka',
    sessionCookieUpgrade({ headers: {} }, oldToken) === null);
  process.env.COOKIE_SECURE = '0';
  check('uppgradering sker inte över http',
    sessionCookieUpgrade({ headers: { cookie: `sr_session=${oldToken}` } }, oldToken) === null);
  delete process.env.COOKIE_SECURE;
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

function testPartitioned(cookie) {
  check('partitionerad kaka behåller __Host-namnet', cookie.startsWith('__Host-sr_session='), cookie);
  check('partitionerad kaka är Secure, SameSite=None och Partitioned',
    /;\s*Secure/.test(cookie) && /SameSite=None/.test(cookie) && /Partitioned/.test(cookie), cookie);
}

process.exit(summary());
