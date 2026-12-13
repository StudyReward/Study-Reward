#!/usr/bin/env node
// H3.7.29: statiska kontroller av adminvyn för Premiumkoder.
//
// Den riktiga webbläsarkedjan prövas separat med Playwright. Här kontrolleras
// att vyn har rätt säkerhetsbeteende i källkoden: bekräftelse, låst knapp,
// felväg utan framgångsmeddelande, paginering, filter och inga loggar med
// känsliga värden.
import fs from 'node:fs';
import path from 'node:path';
import { check, summary } from '../support/server-harness.mjs';

const view = fs.readFileSync(path.resolve('public/views/premium.js'), 'utf8');
const api = fs.readFileSync(path.resolve('public/api.js'), 'utf8');
const auth = fs.readFileSync(path.resolve('public/views/auth.js'), 'utf8');

// --------------------------------------------------------------- revoke-vyn
check('vyn anropar rätt spärr-endpoint',
  view.includes('/api/admin/premium-codes/${encodeURIComponent(codeId)}/revoke'));
check('spärrknappen finns bara för icke spärrade koder',
  view.includes("if (item.revoked) return '<span class=\"badge gray\">Spärrad</span>'"));
check('bekräftelsen säger att åtgärden inte kan ångras', view.includes('kan inte ångras'));
check('bekräftelsen säger att en använd kod behåller Premium', view.includes('Premiumperiod'));
check('bekräftelsen har en avbryt-knapp', view.includes('data-cancel-revoke'));
check('bekräftelserutan är ett eget grupperat element med aria-label',
  view.includes('role="group"') && view.includes('aria-label="Bekräfta spärr'));
check('fokus flyttas till bekräftelsen', view.includes('focusConfirm()'));
check('Escape avbryter bekräftelsen', view.includes("event.key !== 'Escape'"));
check('knappen låses medan anropet väntar', view.includes('state.busy.has(codeId)')
  && view.includes("busy ? ' disabled' : ''"));
check('knappen visar laddningstext', view.includes("'Spärrar …'"));
check('listan visar laddningstext', view.includes('Laddar koder …'));
check('fel visas i en felruta', view.includes('Koden spärrades inte'));
check('framgångstoast skapas först efter lyckat svar',
  view.indexOf("toast('Koden är spärrad") > view.indexOf('await ctx.api.post(`/api/admin/premium-codes/'));
check('listan laddas om efter spärr', view.includes('await loadAdminCodes(el, ctx, { page: data.page })'));
check('felrutan erbjuder ett nytt försök', view.includes('code-list-retry'));

// --------------------------------------------------------------- filter/sidor
check('standard är 50 per sida i vyn', view.includes("params.set('limit', '50')"));
check('sidan skickas som parameter', view.includes("params.set('page', String(state.page))"));
check('plan-, användnings-, status- och datumfilter finns',
  ['code-filter-plan', 'code-filter-usage', 'code-filter-state', 'code-filter-from', 'code-filter-to']
    .every((id) => view.includes(id)));
check('ett filterbyte går tillbaka till sida 1', view.includes('state.page = 1'));
check('pagineringen har föregående och nästa', view.includes('code-prev') && view.includes('code-next'));
check('tomt resultat har ett eget meddelande', view.includes('Inga koder matchar filtret.'));
check('listan visar kod-id, plan, datum, användning och status',
  ['Kod-ID', 'Period', 'Skapad', 'Användning', 'Status', 'Åtgärd'].every((label) => view.includes(label)));
check('spärrad kod visar status i stället för knapp', view.includes("'<span class=\"badge gray\">Spärrad</span>'"));

// --------------------------------------------------------------- säkerhet
check('API-klienten skickar CSRF-headern', api.includes("'X-Requested-With': 'studyreward'"));
check('API-klienten använder HttpOnly-session utan localStorage',
  !/localStorage\.(get|set)Item/.test(api) && !/sessionStorage\.(get|set)Item/.test(api));
check('vyn loggar inget till konsolen',
  !/console\.(log|info|debug|warn|error)/.test(view));
check('vyn escapar kod-id och serverns felmeddelande',
  view.includes('data-revoke-code="${esc(item.codeId)}"') && view.includes('${esc(error.message)}'));
check('vyn visar ingen fullständig hash', !view.includes('.codeHash') && !view.includes('code_hash'));
check('vyn visar ingen klartextkod i listan', !view.includes('code-box">${esc(item'));

// ------------------------------------------------------- registreringssvaret
check('registreringen visar en generisk lycklig text',
  auth.includes('Om adressen behöver verifieras finns en verifieringslänk i mejlet'));
check('registreringen visar inte kontouppgifter från svaret',
  !auth.includes('result.user') && !auth.includes('result.profile'));
check('trasigt utskick påstås inte ha lyckats',
  auth.includes('Vi kunde inte skicka något mejl just nu'));

process.exit(summary() ? 1 : 0);
