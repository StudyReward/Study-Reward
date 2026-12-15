#!/usr/bin/env node
// H3.7.29: sidindelning och filter för adminlistan med Premiumkoder.
//
// Testet kör mot en tillfällig datakatalog. Det prövar standard- och maxgränser,
// trasiga parametrar, alla filter, deterministisk sortering, behörighet och att
// varken klartextkoder eller fullständiga hashar lämnar servern. Inga riktiga
// tjänster anropas.
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';

const one = (app, sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const write = (app, sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};

const newAccount = async (app, name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id };
};

const createCodes = async (admin, body) => {
  const created = await admin.api.post('/api/admin/premium-codes', body);
  if (created.status !== 201) throw new Error(`koderna kunde inte skapas: ${created.text}`);
  return created.body.codes;
};

const list = (api, query = '') => api.get(`/api/admin/premium-codes${query}`);

let app = null;
try {
  app = await startServer({ label: 'codelist', env: { RATE_LIMIT_DISABLED: '1' } });

  const admin = await newAccount(app, 'Listadministratör');
  write(app, "UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const adminMe = await admin.api.get('/api/auth/me');
  check('testkontot är administratör', adminMe.body?.user?.isAdmin === true, adminMe.text);
  const normal = await newAccount(app, 'Vanlig listanvändare');

  // 55 koder i tre grupper med olika plan och skapadetid.
  for (let i = 0; i < 3; i += 1) await createCodes(admin, { planId: '1m', count: 10, note: 'a' });
  for (let i = 0; i < 2; i += 1) await createCodes(admin, { planId: '3m', count: 10, note: 'b' });
  await createCodes(admin, { planId: '6m', count: 5, note: 'c' });
  write(app, "UPDATE premium_codes SET created_at = '2026-01-10T10:00:00.000Z' WHERE note = 'a'");
  write(app, "UPDATE premium_codes SET created_at = '2026-02-10T10:00:00.000Z' WHERE note = 'b'");
  write(app, "UPDATE premium_codes SET created_at = '2026-03-10T10:00:00.000Z' WHERE note = 'c'");

  // En kod i grupp a är använd, en i grupp b spärras via API:t.
  const usedRow = one(app, "SELECT code_hash FROM premium_codes WHERE note = 'a' ORDER BY code_hash LIMIT 1");
  write(app, "UPDATE premium_codes SET used_by = ?, used_at = '2026-02-15T12:00:00.000Z' WHERE code_hash = ?",
    normal.userId, usedRow.code_hash);
  const bList = await list(admin.api, '?plan=3m&limit=100');
  const revokedId = bList.body.items[0].codeId;
  const revoke = await admin.api.post(`/api/admin/premium-codes/${encodeURIComponent(revokedId)}/revoke`, {});
  check('förberedelse: koden kunde spärras', revoke.status === 200, revoke.text);

  // ------------------------------------------------------------- standard
  const first = await list(admin.api);
  check('första sidan: status 200', first.status === 200, first.text);
  check('standard är 50 per sida', first.body?.page === 1 && first.body?.limit === 50);
  check('första sidan har 50 av 55 rader', first.body?.items?.length === 50 && first.body?.total === 55);
  check('totalPages räknas ut', first.body?.totalPages === 2);
  check('nyaste koden ligger först', first.body.items[0].planId === '6m'
    && first.body.items[0].createdAt === '2026-03-10T10:00:00.000Z');

  const second = await list(admin.api, '?page=2');
  check('sista sidan har resterande fem rader', second.body?.items?.length === 5 && second.body?.totalPages === 2);
  const empty = await list(admin.api, '?page=3');
  check('en sida efter sista är tom men behåller sidnumret',
    empty.status === 200 && empty.body?.items?.length === 0 && empty.body?.page === 3);
  check('en tom sida rapporterar samma total', empty.body?.total === 55 && empty.body?.totalPages === 2);

  // ---------------------------------------------------------- gränser
  const max = await list(admin.api, '?limit=100');
  check('100 är högsta tillåtna sidstorlek', max.body?.limit === 100 && max.body?.items?.length === 55);
  const tooBig = await list(admin.api, '?limit=500');
  check('större limit kapas till 100', tooBig.body?.limit === 100 && tooBig.body?.items?.length === 55);
  for (const [label, query, expectedLimit, expectedPage] of [
    ['limit=0', '?limit=0', 50, 1],
    ['negativt limit', '?limit=-5', 50, 1],
    ['trasigt limit', '?limit=abc', 50, 1],
    ['page=0', '?page=0', 50, 1],
    ['negativ sida', '?page=-1', 50, 1],
    ['trasig sida', '?page=abc', 50, 1],
  ]) {
    const result = await list(admin.api, query);
    check(`${label} ger säkra standardvärden`,
      result.status === 200 && result.body?.limit === expectedLimit && result.body?.page === expectedPage);
  }

  // ---------------------------------------------------------- filter
  const byPlan = await list(admin.api, '?plan=3m&limit=100');
  check('planfiltret ger bara 3-månaderskoder',
    byPlan.body?.total === 20 && byPlan.body.items.every((row) => row.planId === '3m'));
  const badPlan = await list(admin.api, '?plan=12m');
  check('okänd plan avvisas', badPlan.status === 400 && badPlan.body?.error?.code === 'BAD_PLAN_FILTER', badPlan.text);

  const used = await list(admin.api, '?usage=used&limit=100');
  check('använda koder filtreras', used.body?.total === 1 && used.body.items[0].used === true
    && used.body.items[0].usedAt === '2026-02-15T12:00:00.000Z');
  const unused = await list(admin.api, '?usage=unused&limit=100');
  check('oanvända koder filtreras', unused.body?.total === 54 && unused.body.items.every((row) => row.used === false));
  const badUsage = await list(admin.api, '?usage=kanske');
  check('okänt användningsfilter avvisas',
    badUsage.status === 400 && badUsage.body?.error?.code === 'BAD_USAGE_FILTER', badUsage.text);

  const revoked = await list(admin.api, '?state=revoked&limit=100');
  check('spärrade koder filtreras', revoked.body?.total === 1 && revoked.body.items[0].revoked === true
    && revoked.body.items[0].codeId === revokedId);
  const active = await list(admin.api, '?state=active&limit=100');
  check('aktiva koder filtreras', active.body?.total === 54 && active.body.items.every((row) => row.revoked === false));
  const badState = await list(admin.api, '?state=fel');
  check('okänt statusfilter avvisas',
    badState.status === 400 && badState.body?.error?.code === 'BAD_STATE_FILTER', badState.text);

  const february = await list(admin.api, '?from=2026-02-01&to=2026-02-28');
  check('datumintervallet ger bara februarigruppen', february.body?.total === 20);
  const fromMarch = await list(admin.api, '?from=2026-03-01');
  check('från-datum fungerar utan till-datum', fromMarch.body?.total === 5);
  const toJanuary = await list(admin.api, '?to=2026-01-31');
  check('till-datum fungerar utan från-datum', toJanuary.body?.total === 30);
  const badDate = await list(admin.api, '?from=2026-13-01');
  check('ogiltigt datum avvisas', badDate.status === 400 && badDate.body?.error?.code === 'BAD_DATE', badDate.text);
  const impossibleDate = await list(admin.api, '?from=2026-02-30');
  check('omöjligt datum avvisas', impossibleDate.status === 400 && impossibleDate.body?.error?.code === 'BAD_DATE');
  const reversed = await list(admin.api, '?from=2026-03-01&to=2026-01-01');
  check('omvänt intervall avvisas',
    reversed.status === 400 && reversed.body?.error?.code === 'BAD_DATE_RANGE', reversed.text);

  // ------------------------------------------------- deterministisk ordning
  const all = await list(admin.api, '?limit=100');
  const allIds = all.body.items.map((row) => row.codeId);
  const pagedIds = [...first.body.items, ...second.body.items].map((row) => row.codeId);
  check('sidan 1 + 2 ger exakt samma ordning som hela listan',
    pagedIds.length === allIds.length && pagedIds.every((id, index) => id === allIds[index]));
  const repeat = await list(admin.api, '?limit=100');
  check('samma fråga ger samma ordning', JSON.stringify(repeat.body.items) === JSON.stringify(all.body.items));
  check('alla codeId är tolv hexadecimala tecken',
    all.body.items.every((row) => /^[0-9a-f]{12}$/.test(row.codeId)));

  // ------------------------------------------------------- klartext/hash
  const payload = JSON.stringify([first.body, second.body, all.body]);
  check('inget svar innehåller en klartextkod', !payload.includes('SRP-'));
  check('inget svar innehåller en fullständig hash', !/[0-9a-f]{64}/.test(payload));
  check('svaret innehåller inga auditrader eller hemligheter',
    !payload.includes('actor_user_id') && !payload.includes('RESEND'));

  // ------------------------------------------------------------ behörighet
  check('anonym får 401', (await list(app.client())).status === 401);
  check('vanlig användare får 403', (await list(normal.api)).status === 403);
  check('anonym kan inte be om adminroll i query',
    (await list(app.client(), '?role=admin&page=1')).status === 401);
  check('vanlig användare kan inte be om adminroll i query',
    (await list(normal.api, '?role=admin&page=1')).status === 403);
  check('filtret ändrar inte behörigheten',
    (await list(app.client(), '?plan=1m&usage=unused&state=active')).status === 401);

  // Barnläge ska inte ge åtkomst till adminlistan.
  const parent = await newAccount(app, 'Listförälder');
  const child = (await parent.api.post('/api/parent/children', { name: 'Listbarnet', grade: 5 })).body?.child;
  const childMode = await parent.api.post('/api/parent/active-child', { childId: child?.id });
  check('föräldern kan växla till barnläget', childMode.status === 200, childMode.text);
  check('barnläget nekas adminlistan', (await list(parent.api)).status === 403);
} catch (error) {
  check(`testet kraschade: ${error?.message ?? error}`, false);
} finally {
  if (app) await app.stop();
}

process.exit(summary() ? 1 : 0);
