#!/usr/bin/env node
// H3.7.28: spärr av oanvända Premiumkoder.
//
// Testet prövar behörighet, idempotens, att spärrade koder inte kan lösas in,
// att en redan inlöst kod behåller sin period, att granskningsrader skrivs utan
// klartext, samt samtidighet och migreringen av en äldre databas. All data
// ligger i en tillfällig datakatalog; inga riktiga tjänster anropas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';

const one = (app, sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const all = (app, sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).all(...params); } finally { db.close(); }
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

const codeIdOf = (app, note) => {
  const listed = all(app, 'SELECT code_hash, note FROM premium_codes WHERE note = ?', note);
  if (listed.length !== 1) throw new Error(`hittade ${listed.length} koder med anteckningen ${note}`);
  return String(listed[0].code_hash).slice(0, 12);
};

const revoke = (api, codeId) => api.post(`/api/admin/premium-codes/${encodeURIComponent(codeId)}/revoke`, {});

let app = null;
let legacyApp = null;
let legacyDir = null;
try {
  app = await startServer({ label: 'coderevoke' });

  // ---------------------------------------------------------------- konton
  const admin = await newAccount(app, 'Administratören');
  write(app, "UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const adminMe = await admin.api.get('/api/auth/me');
  check('testkontot är administratör', adminMe.body?.user?.isAdmin === true, adminMe.text);

  const normal = await newAccount(app, 'Vanlig användare');
  const usedUser = await newAccount(app, 'Inlösaren');
  const revokedUser = await newAccount(app, 'Spärrad inlösare');
  const raceUser = await newAccount(app, 'Samtidig inlösare');

  // -------------------------------------------------- skapa och granska
  const [codeA] = await createCodes(admin, { planId: '1m', count: 1, note: 'batch-A' });
  check('koden skapades', typeof codeA === 'string' && codeA.startsWith('SRP-'));
  const createAudit = all(app, "SELECT * FROM premium_code_admin_actions WHERE action = 'create'");
  check('skapandet gav exakt en granskningsrad', createAudit.length === 1, JSON.stringify(createAudit));
  check('granskningsraden har aktör och antal',
    createAudit[0]?.actor_user_id === admin.userId && createAudit[0]?.amount === 1
      && createAudit[0]?.plan_id === '1m' && createAudit[0]?.result === 'created',
    JSON.stringify(createAudit[0]));
  check('granskningsraden innehåller ingen klartextkod',
    !JSON.stringify(createAudit).includes(codeA) && !JSON.stringify(createAudit).includes(codeA.slice(0, 8)));

  const auditBefore = all(app, 'SELECT * FROM premium_code_admin_actions').length;
  const codeAId = codeIdOf(app, 'batch-A');
  check('koden syns i listan som oanvänd och giltig',
    (await admin.api.get('/api/admin/premium-codes')).body?.items
      ?.some((row) => row.codeId === codeAId && row.usedAt === null && row.revokedAt === null));

  // ------------------------------------------------------------ behörighet
  check('anonym får 401',
    (await revoke(app.client(), codeAId)).status === 401);
  check('vanlig användare får 403',
    (await revoke(normal.api, codeAId)).status === 403);
  check('nekad begäran spärrade inte koden',
    one(app, 'SELECT revoked_at FROM premium_codes WHERE note = ?', 'batch-A')?.revoked_at === null);
  const noCsrf = await admin.api.post(
    `/api/admin/premium-codes/${encodeURIComponent(codeAId)}/revoke`, {},
    { headers: { 'X-Requested-With': '' } },
  );
  check('utan CSRF-header nekas begäran', noCsrf.status === 403, noCsrf.text);
  check('CSRF-nekad begäran spärrade inte koden',
    one(app, 'SELECT revoked_at FROM premium_codes WHERE note = ?', 'batch-A')?.revoked_at === null);

  // ------------------------------------------------------- spärra koden
  const first = await revoke(admin.api, codeAId);
  check('admin kan spärra en oanvänd kod', first.status === 200 && first.body?.alreadyRevoked === false, first.text);
  check('svaret innehåller code_id och tid',
    first.body?.codeId === codeAId && typeof first.body?.revokedAt === 'string');
  check('koden är spärrad i databasen',
    Boolean(one(app, 'SELECT revoked_at FROM premium_codes WHERE note = ?', 'batch-A')?.revoked_at));

  const revokeAudit = all(app, "SELECT * FROM premium_code_admin_actions WHERE action = 'revoke'");
  check('spärren gav exakt en granskningsrad', revokeAudit.length === 1, JSON.stringify(revokeAudit));
  check('granskningsraden har aktör, code_id och resultat',
    revokeAudit[0]?.actor_user_id === admin.userId && revokeAudit[0]?.code_id === codeAId
      && revokeAudit[0]?.amount === 1 && revokeAudit[0]?.result === 'revoked',
    JSON.stringify(revokeAudit[0]));

  const second = await revoke(admin.api, codeAId);
  check('andra spärren är idempotent',
    second.status === 200 && second.body?.alreadyRevoked === true, second.text);
  check('andra spärren skrev ingen ny granskningsrad',
    all(app, 'SELECT * FROM premium_code_admin_actions').length === auditBefore + 1);

  // --------------------------------------------------- spärrad kod inlöses ej
  const revokedRedeem = await revokedUser.api.post('/api/subscription/redeem', { code: codeA });
  check('spärrad kod avvisas', revokedRedeem.status === 400 && revokedRedeem.body?.error?.code === 'CODE_REVOKED',
    revokedRedeem.text);
  check('svaret avslöjar inte koden', !revokedRedeem.text.includes(codeA));
  check('spärrad kod gav ingen Premium',
    (await revokedUser.api.get('/api/subscription')).body?.subscription?.premium === false);
  check('spärrad kod skapade ingen prenumeration',
    one(app, 'SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', revokedUser.userId)?.n === 0);
  check('inget konto kopplades till koden',
    one(app, 'SELECT used_by, used_at FROM premium_codes WHERE note = ?', 'batch-A')?.used_at === null);

  // ------------------------------------- inlöst kod: perioden ska bestå
  const [codeB] = await createCodes(admin, { planId: '1m', count: 1, note: 'batch-B' });
  const codeBId = codeIdOf(app, 'batch-B');
  check('vanlig användare kan inte spärra en annan kod', (await revoke(normal.api, codeBId)).status === 403);
  const redeemB = await normal.api.post('/api/subscription/redeem', { code: codeB });
  check('koden kan lösas in efter nekad spärr', redeemB.status === 200, redeemB.text);
  const subscriptionBefore = one(app, 'SELECT * FROM subscriptions WHERE user_id = ?', normal.userId);
  check('inlösen gav en aktiv period', subscriptionBefore?.status === 'active', JSON.stringify(subscriptionBefore));
  const revokeUsed = await revoke(admin.api, codeBId);
  check('en inlöst kod kan spärras', revokeUsed.status === 200 && revokeUsed.body?.alreadyRevoked === false,
    revokeUsed.text);
  check('spärren rörde inte perioden',
    one(app, 'SELECT status, expires_at FROM subscriptions WHERE user_id = ?', normal.userId)?.status === 'active');
  check('användaren har kvar Premium',
    (await normal.api.get('/api/subscription')).body?.subscription?.premium === true);
  check('koden förblir förbrukad',
    one(app, 'SELECT used_at FROM premium_codes WHERE note = ?', 'batch-B')?.used_at !== null);
  const reuse = await normal.api.post('/api/subscription/redeem', { code: codeB });
  check('inlöst kod kan inte lösas in igen',
    reuse.status === 400 && ['CODE_USED', 'CODE_REVOKED'].includes(reuse.body?.error?.code), reuse.text);

  // ------------------------------------------------------- ogiltigt id
  const badId = await revoke(admin.api, 'inte-ett-id');
  check('ogiltigt kod-id ger 404', badId.status === 404 && badId.body?.error?.code === 'CODE_NOT_FOUND', badId.text);
  const missingId = await revoke(admin.api, 'deadbeefcafe');
  check('okänt kod-id ger 404', missingId.status === 404, missingId.text);
  check('inget av försöken skrev en granskningsrad',
    all(app, "SELECT * FROM premium_code_admin_actions WHERE result != 'created' AND result != 'revoked'").length === 0);

  // Två rader med samma tolvteckenprefix får aldrig spärras på en gissning.
  const prefix = 'abcdef123456';
  write(app, 'INSERT INTO premium_codes (code_hash, plan_id, note, created_at) VALUES (?, ?, ?, ?)',
    `${prefix}${'a'.repeat(52)}`, '1m', 'ambiguous-a', new Date().toISOString());
  write(app, 'INSERT INTO premium_codes (code_hash, plan_id, note, created_at) VALUES (?, ?, ?, ?)',
    `${prefix}${'b'.repeat(52)}`, '1m', 'ambiguous-b', new Date().toISOString());
  const ambiguous = await revoke(admin.api, prefix);
  check('två matchande koder ger 409 CODE_AMBIGUOUS',
    ambiguous.status === 409 && ambiguous.body?.error?.code === 'CODE_AMBIGUOUS', ambiguous.text);
  check('den tvetydiga begäran spärrade ingen av koderna',
    one(app, 'SELECT COUNT(*) AS n FROM premium_codes WHERE note IN (?, ?) AND revoked_at IS NOT NULL',
      'ambiguous-a', 'ambiguous-b')?.n === 0);


  // -------------------------------------------------- samtidig inlösen/spärr
  const [codeC] = await createCodes(admin, { planId: '1m', count: 1, note: 'batch-C' });
  const codeCId = codeIdOf(app, 'batch-C');
  const [raceRedeem, raceRevoke] = await Promise.all([
    raceUser.api.post('/api/subscription/redeem', { code: codeC }),
    revoke(admin.api, codeCId),
  ]);
  const raceRow = one(app, 'SELECT used_at, revoked_at FROM premium_codes WHERE note = ?', 'batch-C');
  check('spärren lyckades i loppet', raceRevoke.status === 200, raceRevoke.text);
  check('inlösen gav ett säkert svar', [200, 400].includes(raceRedeem.status), raceRedeem.text);
  const racePremium = (await raceUser.api.get('/api/subscription')).body?.subscription?.premium === true;
  check('inlösen och Premium stämmer överens',
    raceRedeem.status === 200 ? racePremium && Boolean(raceRow?.used_at) : !racePremium && raceRow?.used_at === null,
    JSON.stringify({ status: raceRedeem.status, raceRow }));
  check('en kod kan inte spärras före inlösen och ändå skapa Premium',
    !(raceRow?.revoked_at && raceRow?.used_at && String(raceRow.revoked_at) < String(raceRow.used_at)),
    JSON.stringify(raceRow));

  // Taket per administratör gäller även spärrförsök som inte hittar en kod.
  // Detta ligger sist, eftersom taket därefter är nått för testkontot.
  let sawNotFound = 0;
  let lastRateStatus = 0;
  for (let i = 0; i < 30; i += 1) {
    const attempt = await revoke(admin.api, `deadbeef${String(i).padStart(4, '0')}`);
    if (attempt.status === 404) sawNotFound += 1;
    lastRateStatus = attempt.status;
  }
  check('spärrförsök har ett tak per administratör', sawNotFound >= 1 && lastRateStatus === 429,
    `404: ${sawNotFound}, sista: ${lastRateStatus}`);

  // ------------------------------------------------------------ migration
  legacyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-codemigration-'));
  const legacyDb = new DatabaseSync(path.join(legacyDir, 'studyreward.db'));
  legacyDb.exec(`CREATE TABLE premium_codes (
    code TEXT PRIMARY KEY,
    plan_id TEXT NOT NULL,
    note TEXT,
    created_at TEXT NOT NULL,
    used_by TEXT,
    used_at TEXT,
    subscription_id TEXT
  )`);
  legacyDb.prepare('INSERT INTO premium_codes (code, plan_id, note, created_at) VALUES (?, ?, ?, ?)')
    .run('SRP-AAAA-BBBB-CCCC-DDDD', '1m', 'legacy', new Date().toISOString());
  legacyDb.close();

  legacyApp = await startServer({ label: 'codemigration', dataDir: legacyDir, cleanup: false });
  const legacyColumns = () => {
    const db = legacyApp.openDb();
    try { return db.prepare('PRAGMA table_info(premium_codes)').all().map((column) => column.name); } finally { db.close(); }
  };
  check('migreringen lade till revoked_at', legacyColumns().includes('revoked_at'), legacyColumns().join(','));
  check('migreringen bevarade den gamla raden',
    one(legacyApp, "SELECT COUNT(*) AS n FROM premium_codes WHERE note = 'legacy'")?.n === 1);
  check('den gamla koden är fortfarande giltig',
    one(legacyApp, "SELECT revoked_at FROM premium_codes WHERE note = 'legacy'")?.revoked_at === null);

  const legacyUser = await newAccount(legacyApp, 'Gammal inlösare');
  const legacyRedeem = await legacyUser.api.post('/api/subscription/redeem', { code: 'SRP-AAAA-BBBB-CCCC-DDDD' });
  check('en kod från före migreringen kan lösas in', legacyRedeem.status === 200, legacyRedeem.text);
  check('den gamla koden gav Premium',
    (await legacyUser.api.get('/api/subscription')).body?.subscription?.premium === true);

  await legacyApp.stop();
  legacyApp = await startServer({ label: 'codemigration2', dataDir: legacyDir, cleanup: false });
  check('omstart med samma databas fungerar',
    (await legacyApp.client().get('/api/subscription')).status === 401);
  check('migreringen är idempotent', legacyColumns().includes('revoked_at'), legacyColumns().join(','));
  check('omstarten bevarade raden och spärrstatusen',
    one(legacyApp, "SELECT COUNT(*) AS n FROM premium_codes")?.n === 1
      && one(legacyApp, "SELECT revoked_at FROM premium_codes WHERE note = 'legacy'")?.revoked_at === null);
} catch (error) {
  check(`testet kraschade: ${error?.message ?? error}`, false);
} finally {
  if (app) await app.stop();
  if (legacyApp) await legacyApp.stop();
  if (legacyDir) fs.rmSync(legacyDir, { recursive: true, force: true });
}

process.exit(summary() ? 1 : 0);
