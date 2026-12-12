#!/usr/bin/env node
// H3.6.97 – "Starta appen" på landningssidan måste vara en riktig CTA mot appen.
//
// H3.6.96 fixade /app-routen, men landningssidan hade ingen "Starta appen"-länk
// alls: knapparna pekade på "#join" / "#how" ("Kommer snart"). Den som klickade
// kom alltså aldrig till appen. Testet låser att:
//   1. landningssidan har en synlig "Starta appen"-länk i nav och hero,
//   2. varje sådan länk pekar exakt på /app (inte "#...", "/#/..." eller annan domän),
//   3. /app, /app/ och /app.html ger appens skal utan omdirigering,
//   4. appens skal laddar /styles.css och /app.js, och filerna finns,
//   5. landningssidan förblir separat (ingen app.js, app-entry.js finns kvar),
//   6. gamla /#/...-länkar och inloggning/registrering/återställning/verifiering
//      har kvar sina mål.
//
// Servern körs som egen process mot en tillfällig datakatalog.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, summary, startServer } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LANDING_TITLE = 'StudyReward — Learn. Earn. Get rewarded.';
const APP_MARKER = 'Laddar Study Reward';
const PUBLIC = path.join(ROOT, 'public');

const landingHtml = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
const appHtml = fs.readFileSync(path.join(PUBLIC, 'app.html'), 'utf8');
const authJs = fs.readFileSync(path.join(PUBLIC, 'views', 'auth.js'), 'utf8');
const appEntryJs = fs.readFileSync(path.join(PUBLIC, 'app-entry.js'), 'utf8');
const serverSource = fs.readFileSync(path.join(ROOT, 'server', 'index.mjs'), 'utf8');
const plansSource = fs.readFileSync(path.join(ROOT, 'server', 'plans.mjs'), 'utf8');

// Alla <a ...>Starta appen</a> i landningssidan.
const ctaLinks = [...landingHtml.matchAll(/<a\b([^>]*)>\s*Starta appen\s*<\/a>/gi)]
  .map((match) => (/href="([^"]*)"/i.exec(match[1]) || [])[1]);

check('landningssidan har en "Starta appen"-länk', ctaLinks.length > 0, String(ctaLinks.length));
check('"Starta appen" finns både i nav och hero', ctaLinks.length >= 2, String(ctaLinks.length));
check('varje "Starta appen" pekar på /app',
  ctaLinks.length > 0 && ctaLinks.every((href) => href === '/app'), ctaLinks.join(', '));
check('CTA pekar inte på en annan domän',
  ctaLinks.every((href) => !/^[a-z]+:/i.test(href) && !href.startsWith('//')));
check('CTA pekar inte på "#..." eller "/#/..."',
  ctaLinks.every((href) => !href.startsWith('#') && !href.startsWith('/#')));
check('den gamla "Kommer snart"-knappen är borta', !landingHtml.includes('Kommer snart')
  && !landingHtml.includes('Coming soon'));
check('nav-knappen och hero-knappen är samma CTA',
  (landingHtml.match(/<a class="btn primary" href="\/app">Starta appen<\/a>/g) || []).length >= 2);

// Landningssidan ska vara kvar som egen sida.
check('landningssidan laddar inte appens skript', !landingHtml.includes('src="/app.js"'));
check('landningssidan laddar app-entry.js för gamla länkar', landingHtml.includes('src="/app-entry.js"'));
check('app-entry.js omdirigerar "/#/..." till /app.html',
  appEntryJs.includes("location.replace('/app.html'") && /location\.hash/.test(appEntryJs));

// Appens skal.
check('app.html laddar /styles.css', appHtml.includes('href="/styles.css"'));
check('app.html laddar /app.js som modul', appHtml.includes('src="/app.js"') && appHtml.includes('type="module"'));
for (const asset of ['styles.css', 'app.js', 'app-entry.js']) {
  check(`${asset} finns i public/`, fs.existsSync(path.join(PUBLIC, asset)));
}

// Inloggning, registrering, återställning och verifiering.
check('inloggningsvyn finns', authJs.includes("title: 'Välkommen tillbaka'") && authJs.includes('Logga in'));
check('registreringsvyn finns', authJs.includes("mode === 'register'") && authJs.includes('/api/auth/register'));
check('återställningsvyn finns', authJs.includes("'#/aterstall'") && authJs.includes('/api/auth/reset'));
check('verifieringsvyn finns', authJs.includes("'#/verifiera'") && authJs.includes('/api/auth/verify'));
check('serverlänkar för verifiering/återställning pekar på /app.html',
  serverSource.includes('${base}/app.html#/verifiera?token=${token}')
  && serverSource.includes('${base}/app.html#/aterstall?token=${token}'));
check('betalreturen pekar på /app.html',
  plansSource.includes('${origin}/app.html#/premium?checkout=success')
  && plansSource.includes('${origin}/app.html#/premium?checkout=cancelled'));

const server = await startServer({ label: 'app-cta' });
try {
  const page = async (urlPath) => {
    const response = await fetch(`${server.base}${urlPath}`, { redirect: 'manual' });
    const text = await response.text();
    return { status: response.status, location: response.headers.get('location'), text };
  };

  // Klicket: hämta landningssidan, följ CTA-målet som webbläsaren gör.
  const landing = await page('/');
  check('/ ger landningssidan', landing.status === 200 && landing.text.includes(LANDING_TITLE));
  const liveCta = [...landing.text.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>\s*Starta appen\s*<\/a>/gi)]
    .map((match) => match[1]);
  check('den serverade landningssidan har CTA:n', liveCta.length >= 2, String(liveCta.length));

  for (const target of [...new Set(liveCta)]) {
    const result = await page(target);
    check(`CTA-målet ${target} ger appens skal`, result.status === 200 && result.text.includes(APP_MARKER),
      `${result.status} ${result.text.slice(0, 80)}`);
    check(`CTA-målet ${target} omdirigerar inte till landningssidan`,
      !result.location || (result.location !== '/' && result.location !== '/index.html'));
    check(`CTA-målet ${target} ger inte landningssidan`, !result.text.includes(LANDING_TITLE));
  }

  for (const urlPath of ['/app', '/app/', '/app.html']) {
    const result = await page(urlPath);
    check(`${urlPath} ger appens skal`, result.status === 200 && result.text.includes('src="/app.js"'),
      String(result.status));
  }

  const css = await fetch(`${server.base}/styles.css`);
  check('/styles.css laddas (200, text/css)', css.status === 200
    && String(css.headers.get('content-type')).includes('text/css'), String(css.status));
  const appJsResponse = await fetch(`${server.base}/app.js`);
  check('/app.js laddas (200, javascript)', appJsResponse.status === 200
    && /javascript/i.test(String(appJsResponse.headers.get('content-type'))), String(appJsResponse.status));

  const me = await fetch(`${server.base}/api/auth/me`);
  check('/api/auth/me svarar för inloggningsvyn', me.status === 200, String(me.status));
  const content = await fetch(`${server.base}/api/content`);
  check('/api/content svarar för appens start', content.status === 200, String(content.status));

  // Återställning/verifiering öppnar appen även utan session (hash-vyer).
  for (const hashPath of ['/app.html#/aterstall?token=' + 'a'.repeat(64), '/app.html#/verifiera?token=' + 'a'.repeat(64)]) {
    const result = await page(hashPath);
    check(`${hashPath.split('?')[0]} ger appens skal`, result.status === 200 && result.text.includes(APP_MARKER));
  }
} finally {
  if (server.alive()) await server.stop();
}

process.exit(summary());
