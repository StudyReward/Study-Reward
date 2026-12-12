#!/usr/bin/env node
// H3.6.96 – appens ingång får aldrig ge den publika landningssidan.
//
// Buggen: "/app" (och "/app/") fanns inte som fil, så SPA-fallbacken svarade
// med public/index.html – marknadssidan. Den som klickade "Starta appen" fick
// alltså landningssidan i stället för appen.
//
// Testet bevisar:
//   1. /app, /app/ och /app?… ger appens skal (app.html), inte landningssidan,
//   2. /app.html ger samma skal,
//   3. / ger fortfarande den publika landningssidan, utan appens skript,
//   4. landningssidan laddar app-entry.js, så gamla /#/…-länkar öppnar appen,
//   5. inloggningstillstånd ändrar inte ingången (appen väljer login/dashboard),
//   6. sökväg utanför public/ avvisas fortfarande.
//
// Servern körs som egen process mot en tillfällig datakatalog.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, summary, startServer } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LANDING_TITLE = 'StudyReward — Learn. Earn. Get rewarded.';
const APP_MARKER = 'Laddar Study Reward';

const landingHtml = fs.readFileSync(path.join(ROOT, 'public', 'index.html'), 'utf8');
const appEntryJs = fs.readFileSync(path.join(ROOT, 'public', 'app-entry.js'), 'utf8');

const server = await startServer({ label: 'app-entry' });
try {
  const page = async (urlPath, options = {}) => {
    const response = await fetch(`${server.base}${urlPath}`, { redirect: 'manual', ...options });
    const text = await response.text();
    return { status: response.status, location: response.headers.get('location'), text };
  };

  for (const urlPath of ['/app', '/app/', '/app?x=1']) {
    const result = await page(urlPath);
    check(`${urlPath} ger appens skal`, result.status === 200 && result.text.includes(APP_MARKER),
      `${result.status} ${result.text.slice(0, 120)}`);
    check(`${urlPath} laddar appens skript`, result.text.includes('src="/app.js"'));
    check(`${urlPath} är inte den publika landningssidan`, !result.text.includes(LANDING_TITLE));
    check(`${urlPath} omdirigerar inte till "/"`, result.status !== 302 && result.status !== 308
      && result.location !== '/' && result.location !== '/index.html', String(result.location));
  }

  const appHtml = await page('/app.html');
  check('/app.html ger fortfarande appen', appHtml.status === 200 && appHtml.text.includes(APP_MARKER));

  const root = await page('/');
  check('/ ger den publika landningssidan', root.status === 200 && root.text.includes(LANDING_TITLE));
  check('landningssidan laddar inte appens skript', !root.text.includes('src="/app.js"'));
  check('landningssidan laddar app-entry.js (gamla länkar)', root.text.includes('src="/app-entry.js"'));

  // Inloggad eller inte: ingången är appens skal. Appen väljer login/dashboard.
  const registered = await server.register({});
  const cookie = registered.api.cookie;
  const withSession = await page('/app', { headers: { Cookie: cookie } });
  check('en inloggad session får samma app-ingång', withSession.status === 200 && withSession.text.includes(APP_MARKER));
  check('en inloggad session skickas inte till landningssidan', !withSession.text.includes(LANDING_TITLE));
  const apiWithSession = await fetch(`${server.base}/api/profile`, { headers: { Cookie: cookie } });
  check('sessionen är giltig (kontroll mot API)', apiWithSession.status === 200, String(apiWithSession.status));

  // Sökväg utanför public/ ska aldrig servera serverkoden. URL-normaliseringen
  // gör att ".." aldrig når filsystemet; svaret får i så fall vara 403/404
  // eller landningssidan – aldrig server/index.mjs.
  for (const urlPath of ['/../server/index.mjs', '/%2e%2e/server/index.mjs']) {
    const traversal = await page(urlPath);
    check(`${urlPath} ger ett ofarligt svar`, [200, 403, 404].includes(traversal.status), `${traversal.status}`);
    check(`${urlPath} läcker inte serverkoden`, !traversal.text.includes('createServer')
      && !traversal.text.includes('import { readFileSync }'));
  }

  // app-entry.js: bara landningssidan med en app-hash (eller /app) omdirigeras.
  check('app-entry.js omdirigerar en gammal app-hash till /app.html',
    appEntryJs.includes("location.replace('/app.html'") && /\^#\\\/\//.test(appEntryJs));
  check('app-entry.js lämnar vanliga sektioner på landningssidan',
    appEntryJs.includes("var isRoot = path === '/' || path === '/index.html'"));
  check('app-entry.js rör inte app.html', appEntryJs.includes('if (/\\/app\\.html$/.test(path)) return;'));

  // Länkar som servern bygger (mejl, kvitton, betalreturer) måste peka på appen.
  const serverSource = fs.readFileSync(path.join(ROOT, 'server', 'index.mjs'), 'utf8');
  const plansSource = fs.readFileSync(path.join(ROOT, 'server', 'plans.mjs'), 'utf8');
  check('verifieringslänken pekar på /app.html', serverSource.includes('`${base}/app.html#/verifiera?token=${token}`'));
  check('återställningslänken pekar på /app.html', serverSource.includes('${base}/app.html#/aterstall?token=${token}'));
  check('uppgraderingslänken pekar på /app.html', serverSource.includes("'/app.html#/premium'"));
  check('betalreturen pekar på /app.html', plansSource.includes('${origin}/app.html#/premium?checkout=success')
    && plansSource.includes('${origin}/app.html#/premium?checkout=cancelled'));
  check('ingen serverlänk byggs mot landningssidan "/#/"', !/\$\{base\}\/#\//.test(serverSource)
    && !/\$\{origin\}\/#\//.test(plansSource) && !serverSource.includes("upgrade: '/#/"));

  // Regression: mappningen får inte fånga andra sökvägar.
  const other = await page('/villkor.html');
  check('/villkor.html serveras fortfarande som egen sida', other.status === 200 && other.text.includes('<html'));
  check('/villkor.html blev inte appens skal', !other.text.includes(APP_MARKER));
} finally {
  if (server.alive()) await server.stop();
}

process.exit(summary());
