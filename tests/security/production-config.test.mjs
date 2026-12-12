#!/usr/bin/env node
// Regressionstest för produktionsskydd för miljövariabler (STEG 3 + H3.6.11).
//
// 1. NODE_ENV måste vara uttryckligen satt till production, development eller
//    test. Saknat eller okänt värde stoppar starten i stället för att tyst ge
//    svagare skydd.
// 2. Stripe-attrappen (STRIPE_API_BASE) används bara när NODE_ENV=test.
// 3. APP_ORIGIN är obligatorisk och måste vara https i produktion.
// 4. COOKIE_SECURE får inte vara 0 i produktion, och auto kräver en betrodd
//    TLS-proxy (TRUST_PROXY=1 + TRUST_PROXY_HOPS). Secure-cookien och HSTS
//    kontrolleras på svaret.
// 5. H3.6.11: COOKIE_SAMESITE=none, COOKIE_PARTITIONED=1,
//    REQUIRE_EMAIL_VERIFICATION utan 1, saknad e-postkonfiguration,
//    TRUST_PROXY utan hoppantal, RATE_LIMIT_STORE=memory och
//    PAYMENT_RECONCILIATION=off med Stripe stoppar starten.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-prodconfig-'));
process.env.DATA_DIR = path.join(tmp, 'data');
process.env.NODE_ENV = 'test';

const { stripeApiBase, ORDER_CURRENCY } = await import('../../server/plans.mjs');
const { parsePublicOrigin, publicBaseUrl } = await import('../../server/origin.mjs');
const { hashPassword } = await import('../../server/auth.mjs');

const REAL_STRIPE = 'https://api.stripe.com/v1';
const fake = 'http://127.0.0.1:9/v1';
const PASSWORD = 'Lösenord12345';

// En konfiguration som ska vara giltig i drift. Varje test nedan ändrar en
// enda variabel, så felet kan tillskrivas just den.
const VALID_PROD = {
  NODE_ENV: 'production',
  APP_ORIGIN: 'https://studyreward.se',
  COOKIE_SECURE: '1',
  REQUIRE_EMAIL_VERIFICATION: '1',
  RESEND_API_KEY: 're_test_placeholder',
  MAIL_FROM: 'Study Reward <no-reply@example.com>',
};

function noListener(port) {
  return fetch(`http://127.0.0.1:${port}/api/health`)
    .then(() => false)
    .catch(() => true);
}

/** Startar serverprocessen en gång och returnerar resultatet. */
async function startAttempt(label, overrides) {
  const port = await freePort();
  const env = {
    ...process.env,
    DATA_DIR: path.join(tmp, label),
    PORT: String(port),
    HOST: '127.0.0.1',
  };
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) delete env[key];
    else env[key] = value;
  }
  const result = spawnSync(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env, encoding: 'utf8', timeout: 20_000,
  });
  return { ...result, port };
}

/** Loggar in och returnerar svaret (cookien läses från Set-Cookie). */
async function login(base, email, headers = {}) {
  const response = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify({ email, password: PASSWORD }),
  });
  await response.text();
  return response;
}

// H3.7.02: över HTTPS sätts __Host-sr_session, över http sr_session. Testet
// bryr sig om attributen (Secure, SameSite), inte om namnet.
const sessionCookieOf = (response) =>
  response.headers.getSetCookie?.().find((line) => /^(__Host-)?sr_session=/.test(line)) ?? '';

/**
 * Skapar ett färdigt verifierat konto direkt i serverns databas. Registrering
 * används medvetet inte: den skickar ett verifieringsmejl, och testsviten får
 * aldrig anropa en riktig e-posttjänst.
 */
function insertVerifiedUser(server, email) {
  const db = server.openDb();
  const ts = new Date().toISOString();
  try {
    db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at, email_verified_at)
      VALUES (?, ?, ?, ?, 'student', ?, ?)`)
      .run(crypto.randomUUID(), email, hashPassword(PASSWORD), 'Produktionstest', ts, ts);
  } finally {
    db.close();
  }
}

try {
  // --- Testattrappen ------------------------------------------------------
  check('testattrappen används när NODE_ENV=test',
    stripeApiBase({ NODE_ENV: 'test', STRIPE_API_BASE: fake }) === fake);
  check('testattrappen används inte när NODE_ENV saknas',
    stripeApiBase({ STRIPE_API_BASE: fake }) === REAL_STRIPE);
  check('testattrappen används inte i produktion',
    stripeApiBase({ NODE_ENV: 'production', STRIPE_API_BASE: fake }) === REAL_STRIPE);
  check('testattrappen används inte i utvecklingsläge',
    stripeApiBase({ NODE_ENV: 'development', STRIPE_API_BASE: fake }) === REAL_STRIPE);
  check('utan attrapp används riktig Stripe',
    stripeApiBase({ NODE_ENV: 'test' }) === REAL_STRIPE);
  check('orderns valuta är SEK', ORDER_CURRENCY === 'sek');

  // --- APP_ORIGIN --------------------------------------------------------
  check('https-origin godkänns i produktion',
    parsePublicOrigin('https://studyreward.se', { NODE_ENV: 'production' }) === 'https://studyreward.se');
  check('http-origin avvisas i produktion',
    parsePublicOrigin('http://studyreward.se', { NODE_ENV: 'production' }) === null);
  check('http-origin godkänns utanför produktion',
    parsePublicOrigin('http://localhost:3000', { NODE_ENV: 'test' }) === 'http://localhost:3000');
  check('sökväg i origin avvisas',
    parsePublicOrigin('https://studyreward.se/path', { NODE_ENV: 'production' }) === null);
  check('inloggningsuppgifter i origin avvisas',
    parsePublicOrigin('https://user:pass@studyreward.se', { NODE_ENV: 'production' }) === null);
  check('publicBaseUrl ger null för osäker produktionsorigin',
    publicBaseUrl({ NODE_ENV: 'production', APP_ORIGIN: 'http://studyreward.se' }) === null);
  check('publicBaseUrl ger https-origin i produktion',
    publicBaseUrl({ NODE_ENV: 'production', APP_ORIGIN: 'https://studyreward.se' }) === 'https://studyreward.se');

  // --- Saknat eller okänt NODE_ENV stoppar starten ----------------------
  {
    const missing = await startAttempt('utan-node-env', { NODE_ENV: undefined, COOKIE_SECURE: '1' });
    check('saknat NODE_ENV stoppar starten', missing.status === 1,
      `status ${missing.status}: ${String(missing.stderr).slice(-400)}`);
    check('felet förklarar att NODE_ENV krävs',
      /NODE_ENV saknas/.test(String(missing.stderr)), String(missing.stderr).slice(-400));
    check('ingen server lyssnar utan NODE_ENV', await noListener(missing.port));

    const unknown = await startAttempt('okant-node-env', { NODE_ENV: 'staging', COOKIE_SECURE: '1' });
    check('okänt NODE_ENV stoppar starten', unknown.status === 1,
      `status ${unknown.status}: ${String(unknown.stderr).slice(-400)}`);
    check('felet namnger det okända värdet',
      /Okänt NODE_ENV/.test(String(unknown.stderr)) && /staging/.test(String(unknown.stderr)),
      String(unknown.stderr).slice(-400));
  }

  // --- Osäker konfiguration stoppar starten ------------------------------
  {
    const insecureOrigin = await startAttempt('osaker-origin', {
      ...VALID_PROD, APP_ORIGIN: 'http://insecure.example',
    });
    check('osäker APP_ORIGIN stoppar starten', insecureOrigin.status === 1,
      `status ${insecureOrigin.status}: ${String(insecureOrigin.stderr).slice(-400)}`);
    check('felet förklarar https-kravet',
      /APP_ORIGIN/.test(String(insecureOrigin.stderr)) && /https/.test(String(insecureOrigin.stderr)),
      String(insecureOrigin.stderr).slice(-400));
    check('ingen server lyssnar efter stoppad start', await noListener(insecureOrigin.port));

    const missingOrigin = await startAttempt('utan-origin', {
      ...VALID_PROD, APP_ORIGIN: undefined,
    });
    check('saknad APP_ORIGIN stoppar starten i produktion', missingOrigin.status === 1,
      `status ${missingOrigin.status}: ${String(missingOrigin.stderr).slice(-400)}`);
    check('felet förklarar att APP_ORIGIN krävs',
      /APP_ORIGIN saknas/.test(String(missingOrigin.stderr)), String(missingOrigin.stderr).slice(-400));
  }

  {
    const insecureCookie = await startAttempt('osaker-cookie', {
      ...VALID_PROD, COOKIE_SECURE: '0',
    });
    check('COOKIE_SECURE=0 stoppar starten i produktion', insecureCookie.status === 1,
      `status ${insecureCookie.status}: ${String(insecureCookie.stderr).slice(-400)}`);
    check('felet förklarar cookiekravet',
      /COOKIE_SECURE/.test(String(insecureCookie.stderr)), String(insecureCookie.stderr).slice(-400));

    const autoWithoutProxy = await startAttempt('auto-utan-proxy', {
      ...VALID_PROD, COOKIE_SECURE: 'auto', TRUST_PROXY: undefined,
    });
    check('COOKIE_SECURE=auto utan betrodd proxy stoppar starten', autoWithoutProxy.status === 1,
      `status ${autoWithoutProxy.status}: ${String(autoWithoutProxy.stderr).slice(-400)}`);
    check('felet förklarar proxysammanhanget',
      /TRUST_PROXY/.test(String(autoWithoutProxy.stderr)), String(autoWithoutProxy.stderr).slice(-400));
  }

  // --- H3.6.11: osäkra produktionsval stoppar starten --------------------
  {
    const cookieCases = [
      ['same-site-none', { COOKIE_SAMESITE: 'none' }, /COOKIE_SAMESITE=none/],
      ['cookie-partitioned', { COOKIE_PARTITIONED: '1' }, /COOKIE_PARTITIONED/],
      ['okand-samesite', { COOKIE_SAMESITE: 'weird' }, /COOKIE_SAMESITE/],
    ];
    for (const [label, overrides, pattern] of cookieCases) {
      const attempt = await startAttempt(label, { ...VALID_PROD, ...overrides });
      check(`${label} stoppar starten`, attempt.status === 1,
        `status ${attempt.status}: ${String(attempt.stderr).slice(-300)}`);
      check(`${label} namnger variabeln`, pattern.test(String(attempt.stderr)),
        String(attempt.stderr).slice(-300));
    }
  }

  {
    const noVerification = await startAttempt('utan-verifiering', {
      ...VALID_PROD, REQUIRE_EMAIL_VERIFICATION: '0',
    });
    check('REQUIRE_EMAIL_VERIFICATION=0 stoppar starten', noVerification.status === 1,
      `status ${noVerification.status}: ${String(noVerification.stderr).slice(-300)}`);
    check('felet namnge verifieringskravet', /REQUIRE_EMAIL_VERIFICATION/.test(String(noVerification.stderr)),
      String(noVerification.stderr).slice(-300));

    const noMail = await startAttempt('utan-epost', { ...VALID_PROD, RESEND_API_KEY: undefined });
    check('verifiering utan e-postkonfiguration stoppar starten', noMail.status === 1,
      `status ${noMail.status}: ${String(noMail.stderr).slice(-300)}`);
    check('felet namnge e-postkraven', /RESEND_API_KEY/.test(String(noMail.stderr)),
      String(noMail.stderr).slice(-300));
  }

  {
    const proxyNoHops = await startAttempt('proxy-utan-hopp', {
      ...VALID_PROD, TRUST_PROXY: '1', COOKIE_SECURE: 'auto',
    });
    check('TRUST_PROXY utan TRUST_PROXY_HOPS stoppar starten', proxyNoHops.status === 1,
      `status ${proxyNoHops.status}: ${String(proxyNoHops.stderr).slice(-300)}`);
    check('felet namnge hoppantalet', /TRUST_PROXY_HOPS/.test(String(proxyNoHops.stderr)),
      String(proxyNoHops.stderr).slice(-300));

    const badHops = await startAttempt('proxy-ogiltiga-hopp', {
      ...VALID_PROD, TRUST_PROXY: '1', TRUST_PROXY_HOPS: '0', COOKIE_SECURE: 'auto',
    });
    check('TRUST_PROXY_HOPS=0 stoppar starten', badHops.status === 1,
      `status ${badHops.status}: ${String(badHops.stderr).slice(-300)}`);

    const cfTrust = await startAttempt('cf-connector', {
      ...VALID_PROD, TRUST_CF_CONNECTING_IP: '1',
    });
    check('TRUST_CF_CONNECTING_IP=1 stoppar starten', cfTrust.status === 1,
      `status ${cfTrust.status}: ${String(cfTrust.stderr).slice(-300)}`);
    check('felet förklarar att CF-headern inte kan verifieras', /TRUST_CF_CONNECTING_IP/.test(String(cfTrust.stderr)),
      String(cfTrust.stderr).slice(-300));
  }

  {
    const memoryStore = await startAttempt('minneslager', { ...VALID_PROD, RATE_LIMIT_STORE: 'memory' });
    check('RATE_LIMIT_STORE=memory stoppar starten i produktion', memoryStore.status === 1,
      `status ${memoryStore.status}: ${String(memoryStore.stderr).slice(-300)}`);
    check('felet förklarar att sqlite krävs', /RATE_LIMIT_STORE/.test(String(memoryStore.stderr)),
      String(memoryStore.stderr).slice(-300));

    const unknownStore = await startAttempt('okant-lager', { ...VALID_PROD, RATE_LIMIT_STORE: 'redis' });
    check('okänt RATE_LIMIT_STORE stoppar starten', unknownStore.status === 1,
      `status ${unknownStore.status}: ${String(unknownStore.stderr).slice(-300)}`);
  }

  {
    const reconOff = await startAttempt('mutabakat-av', {
      ...VALID_PROD, STRIPE_SECRET_KEY: 'sk_test_placeholder', PAYMENT_RECONCILIATION: 'off',
    });
    check('PAYMENT_RECONCILIATION=off med Stripe stoppar starten', reconOff.status === 1,
      `status ${reconOff.status}: ${String(reconOff.stderr).slice(-300)}`);
    check('felet förklarar mutabakatskravet', /PAYMENT_RECONCILIATION/.test(String(reconOff.stderr)),
      String(reconOff.stderr).slice(-300));

    const reconUnknown = await startAttempt('mutabakat-okant', {
      ...VALID_PROD, PAYMENT_RECONCILIATION: 'of',
    });
    check('okänt PAYMENT_RECONCILIATION stoppar starten', reconUnknown.status === 1,
      `status ${reconUnknown.status}: ${String(reconUnknown.stderr).slice(-300)}`);
  }

  // --- Stripe-nyckelns läge (H3.6.94) ------------------------------------
  // Startkontrollen ska avvisa både sk_test_ och rk_test_. Med
  // ALLOW_STRIPE_TEST_KEY=1 ska nyckeln släppas förbi; då faller starten i
  // stället på nästa krav (e-postkonfigurationen), vilket bevisar att
  // Stripe-spärren inte utlöstes.
  {
    const skTest = await startAttempt('stripe-sk-test', { ...VALID_PROD, STRIPE_SECRET_KEY: 'sk_test_hemlig' });
    check('en sk_test_-nyckel stoppar starten i produktion',
      skTest.status === 1 && /testnyckel/.test(String(skTest.stderr)),
      `status ${skTest.status}: ${String(skTest.stderr).slice(-300)}`);

    const rkTest = await startAttempt('stripe-rk-test', { ...VALID_PROD, STRIPE_SECRET_KEY: 'rk_test_hemlig' });
    check('en rk_test_-nyckel stoppar starten i produktion',
      rkTest.status === 1 && /testnyckel/.test(String(rkTest.stderr)),
      `status ${rkTest.status}: ${String(rkTest.stderr).slice(-300)}`);

    const allowed = await startAttempt('stripe-test-tillaten', {
      ...VALID_PROD,
      STRIPE_SECRET_KEY: 'sk_test_hemlig',
      ALLOW_STRIPE_TEST_KEY: '1',
      RESEND_API_KEY: undefined,
      MAIL_FROM: undefined,
    });
    check('ALLOW_STRIPE_TEST_KEY=1 släpper förbi testnyckeln',
      allowed.status === 1 && !/testnyckel/.test(String(allowed.stderr)) && /RESEND_API_KEY/.test(String(allowed.stderr)),
      `status ${allowed.status}: ${String(allowed.stderr).slice(-300)}`);
  }

  // --- Giltig produktionskonfiguration: Secure-cookie och HSTS -----------
  {
    const server = await startServer({ label: 'prodgiltig', env: { ...VALID_PROD } });
    try {
      check('giltig produktionskonfiguration startar', server.alive(), server.log());

      const email = `prod-${Math.random().toString(36).slice(2, 10)}@example.test`;
      insertVerifiedUser(server, email);

      const loggedIn = await login(server.base, email);
      const cookie = sessionCookieOf(loggedIn);
      check('inloggning fungerar i produktion', loggedIn.status === 200, String(loggedIn.status));
      // H3.7.03: produktionssvaret måste sätta EXAKT __Host-namnet. Den här
      // kontrollen hade varit omöjlig med en regex som godtar båda namnen.
      check('produktion sätter __Host-sr_session', cookie.startsWith('__Host-sr_session='), cookie || 'ingen cookie');
      check('produktion sätter inte det gamla namnet',
        !(loggedIn.headers.getSetCookie?.() ?? []).some((line) => /^sr_session=/.test(line)),
        (loggedIn.headers.getSetCookie?.() ?? []).join(' | '));
      check('sessionscookien sätts med Secure', /;\s*Secure/i.test(cookie), cookie || 'ingen cookie');
      check('sessionscookien är SameSite=Lax som standard', /SameSite=Lax/i.test(cookie), cookie);
      check('sessionscookien är inte partitionerad', !/Partitioned/i.test(cookie), cookie);
      check('HSTS sätts på svaret',
        loggedIn.headers.get('strict-transport-security')?.includes('max-age=') === true,
        String(loggedIn.headers.get('strict-transport-security')));

      const health = await server.client().get('/api/health');
      check('health fungerar med giltig produktionskonfiguration', health.status === 200);
    } finally {
      await server.stop();
    }
  }

  // --- auto + betrodd proxy: Secure bara på krypterade förfrågningar -----
  {
    const server = await startServer({
      label: 'prodproxy',
      env: {
        ...VALID_PROD, COOKIE_SECURE: 'auto', TRUST_PROXY: '1', TRUST_PROXY_HOPS: '1',
      },
    });
    try {
      check('auto med TRUST_PROXY=1 och hoppantal startar i produktion', server.alive(), server.log());

      const email = `proxy-${Math.random().toString(36).slice(2, 10)}@example.test`;
      insertVerifiedUser(server, email);

      const proxied = await login(server.base, email, { 'X-Forwarded-Proto': 'https' });
      const proxiedCookie = sessionCookieOf(proxied);
      check('Secure sätts när proxyn anger https', /;\s*Secure/i.test(proxiedCookie), proxiedCookie || 'ingen cookie');
      check('https bakom proxy använder __Host-namnet',
        proxiedCookie.startsWith('__Host-sr_session='), proxiedCookie || 'ingen cookie');
      check('HSTS sätts när proxyn anger https',
        proxied.headers.get('strict-transport-security')?.includes('max-age=') === true);

      const plain = await login(server.base, email);
      const plainCookie = sessionCookieOf(plain);
      check('Secure sätts inte på en okrypterad förfrågan', plainCookie && !/;\s*Secure/i.test(plainCookie), plainCookie);
      check('http använder det gamla namnet',
        plainCookie.startsWith('sr_session='), plainCookie || 'ingen cookie');
      check('http sätter aldrig en __Host-kaka (webbläsaren skulle avvisa den)',
        !(plain.headers.getSetCookie?.() ?? []).some((line) => /^__Host-sr_session=/.test(line)),
        (plain.headers.getSetCookie?.() ?? []).join(' | '));
      check('HSTS sätts inte på en okrypterad förfrågan',
        plain.headers.get('strict-transport-security') === null);
    } finally {
      await server.stop();
    }
  }
} finally {
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
