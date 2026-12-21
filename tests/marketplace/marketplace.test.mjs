#!/usr/bin/env node
// Partner- och belöningsmarknad: företag, belöningar, kodpooler, upplåsning,
// samtidighet och administration. Allt körs mot en tillfällig datakatalog och
// rör aldrig den riktiga databasen eller någon betalningstjänst.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { startServer, check, summary } from '../support/server-harness.mjs';

const app = await startServer({
  label: 'marketplace',
  env: { RATE_LIMIT_DISABLED: '1', ADMIN_EMAIL: 'Admin@Example.TEST' },
});

const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const all = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).all(...params); } finally { db.close(); }
};
const write = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};
const count = (sql, ...params) => Number(one(sql, ...params)?.n ?? 0);

const newAccount = async (name, options = {}) => {
  const api = options.client ?? app.client();
  const payload = { client: api, name, password: 'Lösenord12345' };
  if (options.email) payload.email = options.email;
  const registered = await app.register(payload);
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id, email: registered.payload.email };
};

const grant = (userId, points, key) => write(
  'INSERT INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
  crypto.randomUUID(), userId, points, 'Testpoäng', null, key, new Date().toISOString(),
);

const balanceOf = (userId) => Number(one('SELECT COALESCE(SUM(delta), 0) AS n FROM points_ledger WHERE user_id = ?', userId)?.n ?? 0);
const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

try {
  const admin = await newAccount('Administratören', { email: 'ADMIN@example.test' });
  const adminMe = await admin.api.get('/api/auth/me');
  check('admin: ADMIN_EMAIL ger isAdmin true utan hänsyn till skiftläge',
    adminMe.status === 200 && adminMe.body?.user?.isAdmin === true, adminMe.text);
  check('admin: ADMIN_EMAIL ger automatiskt rollen admin i databasen',
    one('SELECT role FROM users WHERE id = ?', admin.userId)?.role === 'admin', adminMe.text);
  check('admin: ADMIN_EMAIL ger aktiv Premium med källa admin',
    adminMe.body?.premium === true && adminMe.body?.subscription?.premium === true
      && adminMe.body?.subscription?.source === 'admin', adminMe.text);
  const adminLogin = await app.client().post('/api/auth/login', {
    email: 'admin@example.test', password: 'Lösenord12345',
  });
  check('admin: inloggning returnerar isAdmin true',
    adminLogin.status === 200 && adminLogin.body?.user?.isAdmin === true, adminLogin.text);

  const alice = await newAccount('Alice');
  const bob = await newAccount('Bob');
  const carol = await newAccount('Carol');
  const aliceMe = await alice.api.get('/api/auth/me');
  const aliceLogin = await app.client().post('/api/auth/login', {
    email: alice.email, password: 'Lösenord12345',
  });
  check('auth: vanlig elev har isAdmin false och ingen Premium',
    aliceMe.body?.user?.isAdmin === false && aliceLogin.body?.user?.isAdmin === false
      && aliceMe.body?.premium === false && aliceMe.body?.subscription?.premium === false,
    `${aliceMe.text} ${aliceLogin.text}`);
  const roleAdmin = await newAccount('Databasadmin');
  write("UPDATE users SET role = 'admin' WHERE id = ?", roleAdmin.userId);
  const roleAdminMe = await roleAdmin.api.get('/api/auth/me');
  const roleAdminPartners = await roleAdmin.api.get('/api/admin/partners');
  check('auth: databasrollen admin ger isAdmin, adminåtkomst och Premium',
    roleAdminMe.body?.user?.isAdmin === true && roleAdminMe.body?.user?.role === 'admin'
      && roleAdminPartners.status === 200
      && roleAdminMe.body?.premium === true && roleAdminMe.body?.subscription?.premium === true
      && roleAdminMe.body?.subscription?.source === 'admin',
    `${roleAdminMe.text} ${roleAdminPartners.status}`);
  write("UPDATE users SET role = 'student' WHERE id = ?", roleAdmin.userId);
  const roleRevokedMe = await roleAdmin.api.get('/api/auth/me');
  check('auth: borttagen adminroll tar bort både admin och Premium',
    roleRevokedMe.body?.user?.isAdmin === false && roleRevokedMe.body?.premium === false
      && (await roleAdmin.api.get('/api/admin/partners')).status === 403,
    roleRevokedMe.text);
  grant(bob.userId, 5000, 'bob-start');
  grant(carol.userId, 5000, 'carol-start');

  // ------------------------------------------------------- behörigheter
  check('auth: anonym får 401 på adminlistan', (await app.client().get('/api/admin/partners')).status === 401);
  check('auth: elev får 403 på adminlistan', (await alice.api.get('/api/admin/partners')).status === 403);
  check('auth: elev får 403 på kodlistan', (await alice.api.get('/api/admin/marketplace/codes')).status === 403);
  check('auth: elev får 403 på historiken', (await alice.api.get('/api/admin/marketplace/redemptions')).status === 403);
  check('auth: anonym får 401 på elevmarknaden', (await app.client().get('/api/marketplace')).status === 401);
  check('auth: elev får 403 när den skapar företag', (await alice.api.post('/api/admin/partners', { name: 'X' })).status === 403);
  check('auth: elev får 403 när den skapar belöning', (await alice.api.post('/api/admin/marketplace/rewards',
    { partnerId: 'partner-scentique', title: 'X', pointsCost: 100 })).status === 403);
  check('auth: elev får 403 när den laddar upp logotyp', (await alice.api.post('/api/admin/partners/partner-scentique/logo',
    { dataUrl: png })).status === 403);
  check('auth: elev får 403 när den ändrar en belöning', (await alice.api.put('/api/admin/marketplace/rewards/finns-inte',
    { title: 'X' })).status === 403);
  check('auth: elev får 403 när den anger koder', (await alice.api.post('/api/admin/marketplace/codes',
    { rewardId: 'finns-inte', codes: ['X'] })).status === 403);

  // ---------------------------------------------------- företag (partner)
  check('partner: tomt namn avvisas', (await admin.api.post('/api/admin/partners', { description: 'x' })).status === 400);
  check('partner: tom beskrivning avvisas', (await admin.api.post('/api/admin/partners', { name: 'X' })).status === 400);
  check('partner: ogiltig webbadress avvisas', (await admin.api.post('/api/admin/partners',
    { name: 'X', description: 'Y', website: 'javascript:alert(1)' })).status === 400);

  const created = await admin.api.post('/api/admin/partners', {
    name: 'LYLA', description: 'Handplockade smycken och accessoarer.', offer: '20 % på första ordern.',
    website: 'https://lyla.example', sortOrder: 1,
  });
  const partnerId = created.body?.partner?.id;
  check('partner: skapas', created.status === 201 && Boolean(partnerId), created.text);
  check('partner: syns i adminlistan', (await admin.api.get('/api/admin/partners')).body.partners.some((p) => p.id === partnerId));

  const updated = await admin.api.put(`/api/admin/partners/${partnerId}`, { offer: '25 % på första ordern.' });
  check('partner: kan redigeras', updated.status === 200
    && one('SELECT offer FROM partners WHERE id = ?', partnerId)?.offer === '25 % på första ordern.');

  // ------------------------------------------------------------- logotyp
  check('logo: fel innehållstyp avvisas', (await admin.api.post(`/api/admin/partners/${partnerId}/logo`,
    { dataUrl: 'data:text/plain;base64,SGVsbG8=' })).status === 415);
  check('logo: fejkad PNG avvisas', (await admin.api.post(`/api/admin/partners/${partnerId}/logo`,
    { dataUrl: 'data:image/png;base64,SGVsbG8=' })).status === 415);
  const logoUpload = await admin.api.post(`/api/admin/partners/${partnerId}/logo`, { dataUrl: png });
  const logoUrl = logoUpload.body?.logoUrl;
  const logoFilename = typeof logoUrl === 'string' ? logoUrl.split('/').pop() : '';
  check('logo: giltig PNG sparas', logoUpload.status === 200 && /^\/uploads\/logo-[a-f0-9]{32}\.png$/.test(logoUrl), logoUpload.text);
  check('logo: filen sparas i DATA_DIR/uploads',
    Boolean(logoFilename) && fs.existsSync(path.join(app.dataDir, 'uploads', logoFilename)), String(logoUrl));
  const logoRow = one('SELECT logo_path, length(logo_data) AS n FROM partners WHERE id = ?', partnerId);
  check('logo: databasen pekar på filen och sparar ingen blob',
    logoRow?.logo_path === logoFilename && Number(logoRow?.n ?? 0) === 0, JSON.stringify(logoRow));

  const publicLogo = await fetch(`${app.base}${logoUrl}`);
  check('logo: nås via publik /uploads-url utan inloggning', publicLogo.status === 200
    && publicLogo.headers.get('content-type') === 'image/png');
  const logoResponse = await alice.api.get(`/api/partners/${partnerId}/logo`);
  check('logo: serveras till inloggad elev', logoResponse.status === 200);
  check('logo: anonym får 401 på den gamla api-rutten', (await app.client().get(`/api/partners/${partnerId}/logo`)).status === 401);
  check('logo: bara giltiga logotypfiler exponeras via /uploads',
    (await fetch(`${app.base}/uploads/not-a-logo.png`)).status === 404
      && (await fetch(`${app.base}/uploads/logo-00000000000000000000000000000000.png`)).status === 404);

  // ------------------------------------------------------------ belöningar
  check('belöning: poäng 0 avvisas', (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId, title: 'X', pointsCost: 0 })).status === 400);
  check('belöning: okänt företag avvisas', (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId: 'finns-inte', title: 'X', pointsCost: 100 })).status === 404);
  check('belöning: ogiltigt poängläge avvisas', (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId, title: 'X', pointsCost: 100, pointsMode: 'free' })).status === 400);

  const reward = (await admin.api.post('/api/admin/marketplace/rewards', {
    partnerId, title: '10 % rabatt', description: 'Gäller hela sortimentet.', pointsCost: 1000, pointsMode: 'deduct',
  })).body.reward;
  const rewardNoDeduct = (await admin.api.post('/api/admin/marketplace/rewards', {
    partnerId, title: 'Presentkort 100 kr', description: 'Tröskel utan avdrag.', pointsCost: 2000, pointsMode: 'none',
  })).body.reward;
  const hiddenReward = (await admin.api.post('/api/admin/marketplace/rewards', {
    partnerId, title: 'Gömd belöning', pointsCost: 500, active: false,
  })).body.reward;
  check('belöning: skapas', Boolean(reward?.id) && Boolean(rewardNoDeduct?.id) && Boolean(hiddenReward?.id));

  const studentList = await alice.api.get('/api/marketplace');
  check('elevvy: visar aktivt företag och aktiva belöningar',
    studentList.body.partners.some((p) => p.id === partnerId)
      && studentList.body.rewards.some((r) => r.id === reward.id)
      && studentList.body.rewards.some((r) => r.id === rewardNoDeduct.id));
  check('elevvy: företagets logotyp har publik /uploads-url',
    studentList.body.partners.find((p) => p.id === partnerId)?.logoUrl === logoUrl);
  check('elevvy: dold belöning visas inte', !studentList.body.rewards.some((r) => r.id === hiddenReward.id));
  check('elevvy: poängläget följer med', studentList.body.rewards.find((r) => r.id === rewardNoDeduct.id)?.pointsMode === 'none');

  // ------------------------------------------------------------- kodpool
  check('koder: tom lista avvisas', (await admin.api.post('/api/admin/marketplace/codes',
    { rewardId: reward.id, codes: [] })).status === 400);
  const firstBatch = await admin.api.post('/api/admin/marketplace/codes', {
    rewardId: reward.id, codes: ['LYLA-1', 'LYLA-2', 'LYLA-1', '   '],
  });
  check('koder: dubbletter och tomma rader hanteras',
    firstBatch.status === 201 && firstBatch.body.added === 2 && firstBatch.body.skipped === 1
      && firstBatch.body.invalid.length === 1, firstBatch.text);

  const csvBatch = await admin.api.post('/api/admin/marketplace/codes', {
    rewardId: reward.id, csv: 'code\nLYLA-3\nLYLA-4\n',
  });
  check('koder: CSV-import läser en kod per rad', csvBatch.status === 201 && csvBatch.body.added === 2, csvBatch.text);

  const crossPool = await admin.api.post('/api/admin/marketplace/codes', {
    rewardId: rewardNoDeduct.id, codes: ['LYLA-1'],
  });
  check('koder: samma kod kan inte ligga i två pooler', crossPool.status === 201
    && crossPool.body.added === 0 && crossPool.body.skipped === 1, crossPool.text);
  check('koder: unikheten gäller i databasen',
    count('SELECT COUNT(*) AS n FROM reward_codes WHERE code = ?', 'LYLA-1') === 1);

  const pool = await admin.api.get(`/api/admin/marketplace/codes?rewardId=${reward.id}`);
  check('koder: poolen har fyra tillgängliga', pool.body.total === 4 && pool.body.counts.available === 4, pool.text);
  const disabledCode = pool.body.codes.find((code) => code.code === 'LYLA-1');
  check('koder: kan stängas av', (await admin.api.post(`/api/admin/marketplace/codes/${disabledCode.id}/status`,
    { status: 'disabled' })).status === 200);
  check('koder: avstängd kod räknas inte som tillgänglig',
    (await admin.api.get(`/api/admin/marketplace/codes?rewardId=${reward.id}`)).body.counts.available === 3);
  const adminPartnerRow = (await admin.api.get('/api/admin/partners')).body.partners.find((p) => p.id === partnerId);
  check('admin: företaget har belönings- och kodstatistik',
    adminPartnerRow?.rewardCount === 3 && adminPartnerRow?.codeCounts?.available === 3
      && adminPartnerRow?.codeCounts?.disabled === 1, JSON.stringify(adminPartnerRow));
  const adminRewardRow = (await admin.api.get('/api/admin/marketplace/rewards')).body.rewards.find((r) => r.id === reward.id);
  check('admin: belöningen har kodräknare',
    adminRewardRow?.codeCounts?.available === 3 && adminRewardRow?.codeCounts?.disabled === 1, JSON.stringify(adminRewardRow));

  const emptied = (await admin.api.post('/api/admin/partners', { name: 'Tomt bolag', description: 'Inga koder.' })).body.partner;
  const emptyReward = (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId: emptied.id, title: 'Tom belöning', pointsCost: 100 })).body.reward;

  // ------------------------------------------ otillräckliga poäng / tom pool
  const tooPoor = await alice.api.post(`/api/marketplace/rewards/${reward.id}/unlock`, {});
  check('poäng: otillräckligt saldo ger 400', tooPoor.status === 400 && tooPoor.body.error.code === 'NOT_ENOUGH_POINTS', tooPoor.text);
  check('poäng: ingen kod tilldelades vid avslag',
    count("SELECT COUNT(*) AS n FROM reward_codes WHERE reward_id = ? AND status = 'assigned'", reward.id) === 0);
  check('poäng: ingen inlösen skapades', count('SELECT COUNT(*) AS n FROM reward_redemptions') === 0);

  const emptyPool = await bob.api.post(`/api/marketplace/rewards/${emptyReward.id}/unlock`, {});
  check('kodpool: tom pool ger 409', emptyPool.status === 409 && emptyPool.body.error.code === 'NO_CODES_AVAILABLE', emptyPool.text);
  check('kodpool: saldot rördes inte', balanceOf(bob.userId) === 5000);

  // -------------------------------------------------------- lyckad upplåsning
  const before = balanceOf(bob.userId);
  const unlocked = await bob.api.post(`/api/marketplace/rewards/${reward.id}/unlock`, {});
  const bobRedemption = unlocked.body?.redemption;
  check('upplåsning: lyckas', unlocked.status === 201 && Boolean(bobRedemption?.code), unlocked.text);
  check('upplåsning: poängen dras en gång', balanceOf(bob.userId) === before - 1000);
  check('upplåsning: koden tilldelas eleven',
    one('SELECT status, assigned_user_id FROM reward_codes WHERE code = ?', bobRedemption.code)?.assigned_user_id === bob.userId);
  check('upplåsning: inlösen sparas', count('SELECT COUNT(*) AS n FROM reward_redemptions WHERE user_id = ?', bob.userId) === 1);

  const bobMarket = await bob.api.get('/api/marketplace');
  const bobReward = bobMarket.body.rewards.find((r) => r.id === reward.id);
  check('elevvy: upplåst belöning visar koden', bobReward?.claimed === true && bobReward.redemption.code === bobRedemption.code);
  check('elevvy: historiken visar koden', bobMarket.body.redemptions.some((r) => r.code === bobRedemption.code));

  const again = await bob.api.post(`/api/marketplace/rewards/${reward.id}/unlock`, {});
  check('upplåsning: upprepad aktivering är idempotent', again.status === 200
    && again.body.alreadyClaimed === true && again.body.redemption.code === bobRedemption.code, again.text);
  check('upplåsning: dubbelklick drar inte poäng igen', balanceOf(bob.userId) === before - 1000);
  check('upplåsning: dubbelklick skapar ingen ny rad',
    count('SELECT COUNT(*) AS n FROM reward_redemptions WHERE user_id = ? AND reward_id = ?', bob.userId, reward.id) === 1);

  // --------------------------------------------------- två elever, två koder
  const carolUnlock = await carol.api.post(`/api/marketplace/rewards/${reward.id}/unlock`, {});
  check('två elever: båda kan lösa in samma belöning', carolUnlock.status === 201);
  check('två elever: koderna är olika', carolUnlock.body.redemption.code !== bobRedemption.code);
  check('två elever: ingen kod delas',
    count("SELECT COUNT(*) AS n FROM reward_codes WHERE status = 'assigned'") === 2);
  check('två elever: båda inlösenraderna finns', count('SELECT COUNT(*) AS n FROM reward_redemptions') === 2);
  check('två elever: poäng drogs från båda',
    balanceOf(carol.userId) === 4000 && balanceOf(bob.userId) === 4000);

  // --------------------------------------------------- konfigurerbart poängläge
  const noDeductCode = await admin.api.post('/api/admin/marketplace/codes', {
    rewardId: rewardNoDeduct.id, codes: ['PRESENT-1'],
  });
  check('poängläge: kod till presentkortet', noDeductCode.body.added === 1);
  const bobBeforeNoDeduct = balanceOf(bob.userId);
  const noDeduct = await bob.api.post(`/api/marketplace/rewards/${rewardNoDeduct.id}/unlock`, {});
  check('poängläge none: upplåsning lyckas', noDeduct.status === 201, noDeduct.text);
  check('poängläge none: poängen behålls', balanceOf(bob.userId) === bobBeforeNoDeduct);
  check('poängläge none: ingen poängrad skrevs',
    count("SELECT COUNT(*) AS n FROM points_ledger WHERE dedupe_key LIKE 'marketplace:%' AND user_id = ?", bob.userId) === 1);

  // ------------------------------------------------------ samtidig aktivering
  const raceReward = (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId, title: 'Blixten', pointsCost: 100 })).body.reward;
  await admin.api.post('/api/admin/marketplace/codes', { rewardId: raceReward.id, codes: ['RACE-1'] });
  const dave = await newAccount('Dave');
  const eve = await newAccount('Eve');
  grant(dave.userId, 1000, 'dave-start');
  grant(eve.userId, 1000, 'eve-start');
  const [daveResult, eveResult] = await Promise.all([
    dave.api.post(`/api/marketplace/rewards/${raceReward.id}/unlock`, {}),
    eve.api.post(`/api/marketplace/rewards/${raceReward.id}/unlock`, {}),
  ]);
  const statuses = [daveResult.status, eveResult.status].sort((a, b) => a - b);
  check('samtidighet: exakt en aktivering lyckas', statuses[0] === 201 && statuses[1] === 409, JSON.stringify(statuses));
  const loser = daveResult.status === 409 ? daveResult : eveResult;
  check('samtidighet: den andra får NO_CODES_AVAILABLE', loser.body?.error?.code === 'NO_CODES_AVAILABLE', loser.text);
  check('samtidighet: koden är tilldelad en gång',
    count("SELECT COUNT(*) AS n FROM reward_codes WHERE code = 'RACE-1' AND status = 'assigned'") === 1);
  check('samtidighet: bara en inlösenrad', count('SELECT COUNT(*) AS n FROM reward_redemptions WHERE reward_id = ?', raceReward.id) === 1);
  check('samtidighet: bara en poängdragning',
    balanceOf(dave.userId) + balanceOf(eve.userId) === 1900, `${balanceOf(dave.userId)} + ${balanceOf(eve.userId)}`);

  // -------------------------------------------------- inaktiva företag/ belöningar
  const paused = (await admin.api.post('/api/admin/partners', {
    name: 'Pausat bolag', description: 'Tillfälligt stängt.', active: false,
  })).body.partner;
  const pausedReward = (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId: paused.id, title: 'Pausad belöning', pointsCost: 100 })).body.reward;
  await admin.api.post('/api/admin/marketplace/codes', { rewardId: pausedReward.id, codes: ['PAUS-1'] });

  const afterPause = await bob.api.get('/api/marketplace');
  check('inaktivt företag: döljs i elevvyn', !afterPause.body.partners.some((p) => p.id === paused.id));
  check('inaktivt företag: belöningen döljs', !afterPause.body.rewards.some((r) => r.id === pausedReward.id));
  const pausedUnlock = await bob.api.post(`/api/marketplace/rewards/${pausedReward.id}/unlock`, {});
  check('inaktivt företag: upplåsning blockeras', pausedUnlock.status === 409
    && pausedUnlock.body.error.code === 'REWARD_INACTIVE', pausedUnlock.text);
  check('inaktivt företag: koden förblir ledig',
    one('SELECT status FROM reward_codes WHERE code = ?', 'PAUS-1')?.status === 'available');

  await admin.api.put(`/api/admin/marketplace/rewards/${reward.id}`, { active: false });
  check('inaktiv belöning: döljs i elevvyn',
    !(await bob.api.get('/api/marketplace')).body.rewards.some((r) => r.id === reward.id));
  check('inaktiv belöning: upplåsning blockeras',
    (await carol.api.post(`/api/marketplace/rewards/${reward.id}/unlock`, {})).status === 409);
  await admin.api.put(`/api/admin/marketplace/rewards/${reward.id}`, { active: true });

  // -------------------------------------------------------- kodadministration
  const bobCode = one("SELECT id, status FROM reward_codes WHERE code = ?", bobRedemption.code);
  check('kodstatus: tilldelad kod kan inte bli ledig igen', (await admin.api.post(
    `/api/admin/marketplace/codes/${bobCode.id}/status`, { status: 'available' })).status === 409);
  const redeemed = await admin.api.post(`/api/admin/marketplace/codes/${bobCode.id}/status`, { status: 'redeemed' });
  check('kodstatus: tilldelad kod kan markeras använd', redeemed.status === 200
    && redeemed.body.code.status === 'redeemed');
  check('kodstatus: använd kod kan inte återanvändas', (await admin.api.post(
    `/api/admin/marketplace/codes/${bobCode.id}/status`, { status: 'available' })).status === 409);
  check('kodstatus: inlösenraden ligger kvar',
    count('SELECT COUNT(*) AS n FROM reward_redemptions WHERE user_id = ?', bob.userId) === 2);

  const spare = (await admin.api.get(`/api/admin/marketplace/codes?rewardId=${reward.id}&status=available`))
    .body.codes[0];
  check('kodstatus: ledig kod kan stängas av och aktiveras',
    (await admin.api.post(`/api/admin/marketplace/codes/${spare.id}/status`, { status: 'disabled' })).status === 200
      && (await admin.api.post(`/api/admin/marketplace/codes/${spare.id}/status`, { status: 'available' })).status === 200);

  // ------------------------------------------------------------- historik
  const history = await admin.api.get('/api/admin/marketplace/redemptions');
  check('historik: admin ser alla inlösen', history.status === 200 && history.body.total >= 4, history.text);
  const bobRow = history.body.redemptions.find((row) => row.code === bobRedemption.code);
  check('historik: elevens namn och e-post ingår', bobRow?.userName === 'Bob' && bobRow?.userEmail === bob.email, JSON.stringify(bobRow));
  check('historik: kan filtreras per företag',
    (await admin.api.get(`/api/admin/marketplace/redemptions?partnerId=${paused.id}`)).body.total === 0);

  // ----------------------------------------------------------- borttagning
  check('borttagning: företag med historik skyddas',
    (await admin.api.del(`/api/admin/partners/${partnerId}`)).status === 409);
  check('borttagning: belöning med utdelade koder skyddas',
    (await admin.api.del(`/api/admin/marketplace/rewards/${reward.id}`)).status === 409);
  const tempPartner = (await admin.api.post('/api/admin/partners', { name: 'Tillfällig', description: 'Ska bort.' })).body.partner;
  const tempReward = (await admin.api.post('/api/admin/marketplace/rewards',
    { partnerId: tempPartner.id, title: 'Tillfällig belöning', pointsCost: 10 })).body.reward;
  await admin.api.post('/api/admin/marketplace/codes', { rewardId: tempReward.id, codes: ['TEMP-1'] });
  check('borttagning: företag utan historik kan tas bort',
    (await admin.api.del(`/api/admin/partners/${tempPartner.id}`)).status === 200);
  check('borttagning: belöningar och koder kaskadraderas',
    count('SELECT COUNT(*) AS n FROM partner_rewards WHERE id = ?', tempReward.id) === 0
      && count('SELECT COUNT(*) AS n FROM reward_codes WHERE code = ?', 'TEMP-1') === 0);

  // ------------------------------------------- Scentique: 500 poäng, delad kod
  const scentiqueMarket = await alice.api.get('/api/marketplace');
  const scentiquePartner = scentiqueMarket.body.partners.find((p) => p.name === 'Scentique');
  check('scentique: företaget finns i elevvyn', Boolean(scentiquePartner), scentiqueMarket.text);
  const scentiqueReward = scentiqueMarket.body.rewards.find((r) => r.partnerId === scentiquePartner?.id);
  check('scentique: erbjudandet kostar 500 poäng', scentiqueReward?.pointsCost === 500 && scentiqueReward?.requiredPoints === 500, JSON.stringify(scentiqueReward));
  check('scentique: webbadressen är rätt', scentiquePartner?.website === 'https://scentique.se/');
  check('scentique: har kategori och logotyp som Lunawear',
    scentiquePartner?.category === 'Parfym / Skönhet' && Boolean(scentiquePartner?.logoUrl), JSON.stringify(scentiquePartner));
  check('scentique: koden syns inte i elevvyn före upplåsning',
    !JSON.stringify(scentiqueMarket.body).includes('TRAVEL'));
  check('scentique: koden syns inte i adminlistorna',
    !JSON.stringify((await admin.api.get('/api/admin/partners')).body).includes('TRAVEL')
      && !JSON.stringify((await admin.api.get('/api/admin/marketplace/rewards')).body).includes('TRAVEL'));

  const zeroUnlock = await alice.api.post(`/api/marketplace/rewards/${scentiqueReward.id}/unlock`, {});
  check('scentique: elev med 0 poäng kan inte låsa upp', zeroUnlock.status === 400
    && zeroUnlock.body.error.code === 'NOT_ENOUGH_POINTS', zeroUnlock.text);
  check('scentique: 0 poäng drogs inte', balanceOf(alice.userId) === 0);

  const low = await newAccount('Låg');
  grant(low.userId, 499, 'low-start');
  const lowUnlock = await low.api.post(`/api/marketplace/rewards/${scentiqueReward.id}/unlock`, {});
  check('scentique: elev med 499 poäng kan inte låsa upp', lowUnlock.status === 400
    && lowUnlock.body.error.code === 'NOT_ENOUGH_POINTS', lowUnlock.text);
  check('scentique: 499 poäng drogs inte', balanceOf(low.userId) === 499);

  const exact = await newAccount('Exakt');
  grant(exact.userId, 500, 'exact-start');
  const exactUnlock = await exact.api.post(`/api/marketplace/rewards/${scentiqueReward.id}/unlock`, {});
  check('scentique: elev med exakt 500 poäng kan låsa upp', exactUnlock.status === 201, exactUnlock.text);
  check('scentique: koden TRAVEL visas efter upplåsning',
    exactUnlock.body?.redemption?.code === 'TRAVEL', exactUnlock.text);
  check('scentique: exakt 500 poäng drogs av', balanceOf(exact.userId) === 0, String(balanceOf(exact.userId)));

  const exactMarket = (await exact.api.get('/api/marketplace')).body;
  const exactReward = exactMarket.rewards.find((r) => r.id === scentiqueReward.id);
  check('scentique: elevvyn visar upplåst erbjudande och kod', exactReward?.claimed === true
    && exactReward.redemption.code === 'TRAVEL');
  check('scentique: koden finns under mina belöningar', exactMarket.redemptions.some((r) => r.code === 'TRAVEL'));

  const exactAgain = await exact.api.post(`/api/marketplace/rewards/${scentiqueReward.id}/unlock`, {});
  check('scentique: upprepad upplåsning är idempotent', exactAgain.status === 200
    && exactAgain.body.alreadyClaimed === true && exactAgain.body.redemption.code === 'TRAVEL', exactAgain.text);
  check('scentique: upprepad upplåsning drar inga poäng', balanceOf(exact.userId) === 0);
  check('scentique: en upplåsningsrad per elev',
    count('SELECT COUNT(*) AS n FROM reward_shared_unlocks WHERE user_id = ?', exact.userId) === 1);

  // Två samtidiga förfrågningar från samma elev får bara dra poäng en gång.
  const racer = await newAccount('Racer');
  grant(racer.userId, 500, 'racer-start');
  const [raceA, raceB] = await Promise.all([
    racer.api.post(`/api/marketplace/rewards/${scentiqueReward.id}/unlock`, {}),
    racer.api.post(`/api/marketplace/rewards/${scentiqueReward.id}/unlock`, {}),
  ]);
  check('scentique: två samtidiga förfrågningar ger en upplåsning',
    [raceA.status, raceB.status].sort().join(',') === '200,201', `${raceA.status} ${raceA.text} / ${raceB.status} ${raceB.text}`);
  check('scentique: samtidiga förfrågningar drar 500 poäng en gång', balanceOf(racer.userId) === 0);
  check('scentique: samtidiga förfrågningar skapar en rad',
    count('SELECT COUNT(*) AS n FROM reward_shared_unlocks WHERE user_id = ?', racer.userId) === 1);

  const otherMarket = JSON.stringify((await low.api.get('/api/marketplace')).body);
  check('scentique: en annan elev ser inte koden', !otherMarket.includes('TRAVEL'));
  check('scentique: en annan elev har ingen upplåsning',
    count('SELECT COUNT(*) AS n FROM reward_shared_unlocks WHERE user_id = ?', low.userId) === 0);
  check('scentique: poängliggaren har en rad per upplåsning',
    count("SELECT COUNT(*) AS n FROM points_ledger WHERE reason = 'Inlöst partnerbelöning' AND delta = -500") === 2);
  check('scentique: logotypen serveras till inloggad elev',
    (await exact.api.get(`/api/partners/${scentiquePartner.id}/logo`)).status === 200);

  // ------------------------------------------- Lunawear: 1000 poäng, låst kod
  const lunaMarket = await alice.api.get('/api/marketplace');
  const lunaPartner = lunaMarket.body.partners.find((p) => p.name === 'Lunawear');
  check('lunawear: företaget finns i elevvyn', Boolean(lunaPartner), lunaMarket.text);
  check('lunawear: ingen publik rabattkod skickas på partnern',
    Boolean(lunaPartner) && !Object.prototype.hasOwnProperty.call(lunaPartner, 'discountCode'), JSON.stringify(lunaPartner));
  const lunaReward = lunaMarket.body.rewards.find((r) => r.partnerId === lunaPartner?.id);
  check('lunawear: belöningen kräver 1000 poäng', lunaReward?.requiredPoints === 1000, JSON.stringify(lunaReward));
  check('lunawear: låst belöning har låst status och saknar kod',
    lunaReward?.locked === true && lunaReward?.canUnlock === false && lunaReward?.claimed === false
      && !Object.prototype.hasOwnProperty.call(lunaReward ?? {}, 'code'), JSON.stringify(lunaReward));
  check('lunawear: koden STUDY15 syns inte före upplåsning',
    !JSON.stringify(lunaMarket.body).includes('STUDY15'), lunaMarket.text);
  check('lunawear: koden syns inte i adminlistorna',
    !JSON.stringify((await admin.api.get('/api/admin/partners')).body).includes('STUDY15')
      && !JSON.stringify((await admin.api.get('/api/admin/marketplace/rewards')).body).includes('STUDY15'));

  const lunaLow = await newAccount('LunaLåg');
  grant(lunaLow.userId, 999, 'luna-low-start');
  const lunaLowMarket = await lunaLow.api.get('/api/marketplace');
  const lunaLowReward = lunaLowMarket.body.rewards.find((r) => r.id === lunaReward.id);
  check('lunawear: 999 poäng ger låst belöning med kvarvarande poäng',
    lunaLowReward?.locked === true && lunaLowReward?.pointsNeeded === 1
      && lunaLowReward?.canUnlock === false, JSON.stringify(lunaLowReward));
  check('lunawear: koden skickas inte till elev med 999 poäng',
    !JSON.stringify(lunaLowMarket.body).includes('STUDY15'), lunaLowMarket.text);
  const lunaLowUnlock = await lunaLow.api.post(`/api/marketplace/rewards/${lunaReward.id}/unlock`, {});
  check('lunawear: 999 poäng kan inte låsa upp', lunaLowUnlock.status === 400
    && lunaLowUnlock.body.error.code === 'NOT_ENOUGH_POINTS', lunaLowUnlock.text);
  check('lunawear: felsvaret innehåller inte koden', !lunaLowUnlock.text.includes('STUDY15'), lunaLowUnlock.text);
  check('lunawear: 999 poäng drogs inte', balanceOf(lunaLow.userId) === 999);

  const lunaExact = await newAccount('LunaExakt');
  grant(lunaExact.userId, 1000, 'luna-exact-start');
  const lunaBefore = await lunaExact.api.get('/api/marketplace');
  check('lunawear: koden syns inte innan eleven har låst upp trots 1000 poäng',
    !JSON.stringify(lunaBefore.body).includes('STUDY15'), lunaBefore.text);
  const lunaUnlock = await lunaExact.api.post(`/api/marketplace/rewards/${lunaReward.id}/unlock`, {});
  check('lunawear: elev med 1000 poäng kan låsa upp', lunaUnlock.status === 201, lunaUnlock.text);
  check('lunawear: koden STUDY15 lämnas ut efter upplåsning',
    lunaUnlock.body?.redemption?.code === 'STUDY15', lunaUnlock.text);
  check('lunawear: 1000 poäng drogs', balanceOf(lunaExact.userId) === 0, String(balanceOf(lunaExact.userId)));
  const lunaAfter = (await lunaExact.api.get('/api/marketplace')).body;
  const lunaAfterReward = lunaAfter.rewards.find((r) => r.id === lunaReward.id);
  check('lunawear: elevvyn visar koden efter upplåsning',
    lunaAfterReward?.claimed === true && lunaAfterReward?.locked === false
      && lunaAfterReward?.redemption?.code === 'STUDY15', JSON.stringify(lunaAfterReward));
  check('lunawear: andra elever ser fortfarande ingen kod',
    !JSON.stringify((await lunaLow.api.get('/api/marketplace')).body).includes('STUDY15'));

  // -------------------------------------- dynamiskt poängkrav per belöning
  const dynamicReward = (await admin.api.post('/api/admin/marketplace/rewards', {
    partnerId, title: 'Dynamisk rabatt', description: 'Eget krav.', requiredPoints: 750,
  })).body.reward;
  check('dynamiskt: requiredPoints sparas och returneras',
    dynamicReward?.requiredPoints === 750 && dynamicReward?.pointsCost === 750, JSON.stringify(dynamicReward));
  await admin.api.post('/api/admin/marketplace/codes', { rewardId: dynamicReward.id, codes: ['DYN-1'] });
  const dynLow = await newAccount('DynLåg');
  grant(dynLow.userId, 749, 'dyn-low-start');
  const dynLowMarket = await dynLow.api.get('/api/marketplace');
  const dynLowReward = dynLowMarket.body.rewards.find((r) => r.id === dynamicReward.id);
  check('dynamiskt: 749 poäng ger låst belöning och koden skickas inte',
    dynLowReward?.locked === true && dynLowReward?.pointsNeeded === 1
      && !JSON.stringify(dynLowMarket.body).includes('DYN-1'), JSON.stringify(dynLowReward));
  const dynLowUnlock = await dynLow.api.post(`/api/marketplace/rewards/${dynamicReward.id}/unlock`, {});
  check('dynamiskt: 749 poäng kan inte låsa upp', dynLowUnlock.status === 400
    && dynLowUnlock.body.error.code === 'NOT_ENOUGH_POINTS'
    && !dynLowUnlock.text.includes('DYN-1'), dynLowUnlock.text);
  const dynExact = await newAccount('DynExakt');
  grant(dynExact.userId, 750, 'dyn-exact-start');
  const dynUnlock = await dynExact.api.post(`/api/marketplace/rewards/${dynamicReward.id}/unlock`, {});
  check('dynamiskt: 750 poäng låser upp och ger koden', dynUnlock.status === 201
    && dynUnlock.body?.redemption?.code === 'DYN-1', dynUnlock.text);

  // ------------------------------------------------------- databasintegritet
  const integrity = one('PRAGMA integrity_check')?.integrity_check;
  check('databas: integrity_check är ok', integrity === 'ok', String(integrity));
  const broken = all('PRAGMA foreign_key_check');
  check('databas: inga brutna främmande nycklar', broken.length === 0, JSON.stringify(broken));

  const mismatched = count(`SELECT COUNT(*) AS n FROM reward_redemptions x
    LEFT JOIN reward_codes c ON c.id = x.code_id
    WHERE c.id IS NULL OR c.code <> x.code OR c.status NOT IN ('assigned', 'redeemed') OR c.assigned_user_id <> x.user_id`);
  check('databas: varje inlösen pekar på rätt tilldelad kod', mismatched === 0, String(mismatched));

  const duplicateClaims = count(`SELECT COUNT(*) AS n FROM (
    SELECT code_id FROM reward_redemptions GROUP BY code_id HAVING COUNT(*) > 1)`);
  check('databas: ingen kod har delats ut två gånger', duplicateClaims === 0);

  const deductedRows = count("SELECT COUNT(*) AS n FROM points_ledger WHERE reason = 'Inlöst partnerbelöning'");
  const spentRedemptions = count('SELECT COUNT(*) AS n FROM reward_redemptions WHERE points_spent > 0')
    + count('SELECT COUNT(*) AS n FROM reward_shared_unlocks WHERE points_spent > 0');
  check('databas: en poängrad per betald upplåsning', deductedRows === spentRedemptions,
    `${deductedRows} rader, ${spentRedemptions} inlösen`);

  check('databas: schemaversionen är fortsatt 5',
    one("SELECT value FROM schema_meta WHERE key = 'schema_version'")?.value === '5');
} finally {
  await app.stop();
}

process.exitCode = summary();
