#!/usr/bin/env node
// H3.6.11 – regressionstester för de tio MEDIUM-fynden i H3.6.10.
//
// Alla tester kör mot egna serverprocesser med tillfällig datakatalog under
// /tmp. Inga riktiga konton, ingen riktig databas, inget riktigt Stripe-anrop,
// ingen e-posttjänst och ingen AI-tjänst anropas: de vägar som skulle nå ett
// externt system prövas inte, och de blockerande vägarna avbryter före anropet.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h3611-'));
// Egen datakatalog för de importerade modulerna (M-08 körs i testprocessen).
process.env.DATA_DIR = path.join(tmp, 'unit');
process.env.NODE_ENV = 'test';

const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const PASSWORD = 'Lösenord12345';
const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const uniqueEmail = (prefix) => `${prefix}-${crypto.randomBytes(4).toString('hex')}@example.test`;

const servers = [];
async function boot(options) {
  const server = await startServer(options);
  servers.push(server);
  return server;
}
// H3.7.29: registreringssvaret är generiskt. Testerna hämtar kontots id från
// den isolerade testdatabasen i stället för från HTTP-svaret.
const userIdByEmail = (app, email) => {
  const db = app.openDb();
  try { return db.prepare('SELECT id FROM users WHERE email = ?').get(email)?.id ?? null; } finally { db.close(); }
};

try {
  // ---------------------------------------------------------------- M-08
  // Kön ska fyllas från alla obundna bevis, inte bara de första 500.
  {
    const { db } = await import('../../server/db.mjs');
    const { seedReconciliationTasks, reconciliationSummary } = await import('../../server/plans.mjs');
    const ts = new Date().toISOString();
    const insert = db.prepare(`INSERT INTO payment_refunds
      (event_id, payment_intent, charge_id, order_id, amount_ore, refunded_ore, full, created_at)
      VALUES (?, ?, ?, NULL, ?, ?, 1, ?)`);
    for (let i = 0; i < 600; i += 1) {
      insert.run(`evt_${i}`, `pi_${i}`, `ch_${i}`, 100, 100, ts);
    }
    const before = reconciliationSummary();
    check('600 obundna återbetalningar syns som kölösa före seedning',
      before.unqueuedTotal === 600, JSON.stringify(before));
    seedReconciliationTasks();
    const after = reconciliationSummary();
    check('seedningen läser fler än 500 rader', after.tasks >= 600, JSON.stringify(after));
    check('alla obundna återbetalningar får en köpost', after.unqueuedTotal === 0, JSON.stringify(after));
    check('en andra seedning skapar inga dubbletter', (() => {
      seedReconciliationTasks();
      return reconciliationSummary().tasks === after.tasks;
    })());
  }

  // ---------------------------------------------------------------- M-01
  // X-Forwarded-For får inte kunna användas för att byta räknare per anrop.
  {
    const app = await boot({
      label: 'm01-proxy',
      env: { TRUST_PROXY: '1', TRUST_PROXY_HOPS: '1' },
    });
    let blocked = 0;
    let last = null;
    // Varje anrop har ett eget påhittat vänstervärde. Den betrodda proxyn
    // lägger till den verkliga klientadressen sist, och det är den som räknas.
    for (let i = 0; i < 11; i += 1) {
      last = await app.client().post('/api/auth/register', {
        email: uniqueEmail('m01'),
        password: PASSWORD,
        name: 'Proxyprov',
      });
      if (last.status === 429) blocked += 1;
    }
    check('spoofad X-Forwarded-For-prefix ger ingen ny räknare',
      blocked === 1 && last.status === 429 && last.body?.error?.code === 'RATE_LIMITED',
      `blocked ${blocked}, sista ${last?.status} ${last?.text?.slice(0, 200)}`);

    // Ett värde som inte är en IP får inte bli nyckel: den riktiga
    // socket-adressen används i stället och gränsen gäller fortfarande.
    const app2 = await boot({
      label: 'm01-ogiltig',
      env: { TRUST_PROXY: '1', TRUST_PROXY_HOPS: '1' },
    });
    await app2.client().post('/api/auth/register', {
      email: uniqueEmail('m01x'), password: PASSWORD, name: 'Ogiltig',
    }, { headers: { 'X-Forwarded-For': 'inte-en-ip' } });
    const direct = await app2.client().post('/api/auth/register', {
      email: uniqueEmail('m01y'), password: PASSWORD, name: 'Direkt',
    }, { headers: { 'X-Forwarded-For': 'inte-en-ip' } });
    check('ogiltig X-Forwarded-For avvisas inte som klientnyckel',
      direct.status === 201 || direct.status === 429,
      `${direct.status} ${direct.text?.slice(0, 200)}`);
  }

  // ---------------------------------------------------------------- M-02
  {
    const app = await boot({
      label: 'm02-verifiering',
      env: { REQUIRE_EMAIL_VERIFICATION: '1' },
    });
    const api = app.client();
    const email = uniqueEmail('m02');
    const registered = await api.post('/api/auth/register', { email, password: PASSWORD, name: 'Verifiera' });
    check('registrering utan verifiering nekas ingen session',
      registered.status === 201 && registered.body?.emailVerification?.required === true,
      registered.text);
    check('ingen sessionscookie sätts före verifiering', api.cookie === '', api.cookie);

    const early = await api.post('/api/auth/login', { email, password: PASSWORD });
    check('inloggning nekas innan adressen är verifierad',
      early.status === 403 && early.body?.error?.code === 'EMAIL_NOT_VERIFIED', early.text);

    {
      const db = app.openDb();
      try {
        db.prepare('UPDATE users SET email_verified_at = ? WHERE email = ?')
          .run(new Date().toISOString(), email);
      } finally {
        db.close();
      }
    }
    const afterVerify = await api.post('/api/auth/login', { email, password: PASSWORD });
    check('inloggning fungerar efter verifiering', afterVerify.status === 200, afterVerify.text);
  }

  // Befintliga konton får inte låsas ute när kravet slås på.
  {
    const dir = path.join(tmp, 'm02-befintlig');
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const before = await boot({ label: 'm02a', dataDir: dir, cleanup: false });
    const email = uniqueEmail('m02-existing');
    const first = await before.client().post('/api/auth/register', { email, password: PASSWORD, name: 'Befintlig' });
    check('konto skapas innan verifieringskravet slås på', first.status === 201, first.text);
    await before.stop();

    const after = await boot({
      label: 'm02b', dataDir: dir, cleanup: false, env: { REQUIRE_EMAIL_VERIFICATION: '1' },
    });
    try {
      const login = await after.client().post('/api/auth/login', { email, password: PASSWORD });
      check('befintligt konto låses inte ute när verifiering slås på', login.status === 200, login.text);
      const db = after.openDb();
      try {
        const row = db.prepare('SELECT email_verified_at FROM users WHERE email = ?').get(email);
        check('befintligt konto markerades verifierat en gång', Boolean(row?.email_verified_at), JSON.stringify(row));
        check('engångsflaggan sparas i schema_meta',
          Boolean(db.prepare("SELECT 1 FROM schema_meta WHERE key = 'email_verification_backfill'").get()));
      } finally {
        db.close();
      }
    } finally {
      await after.stop();
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }

  // ------------------------------------------------- M-03, M-04 och M-05
  {
    const app = await boot({ label: 'm03-05' });

    // M-03: takt per konto.
    const up = app.client();
    const owner = await up.post('/api/auth/register', {
      email: uniqueEmail('m03'), password: PASSWORD, name: 'Uppladdare',
    });
    check('konto för uppladdningstest skapas', owner.status === 201, owner.text);
    let accepted = 0;
    let limited = null;
    for (let i = 0; i < 21; i += 1) {
      limited = await up.post('/api/uploads', {
        name: `bild-${i}.png`, mime: 'image/png', data: PNG,
      });
      if (limited.status === 201) accepted += 1;
    }
    check('tjugo uppladdningar accepteras', accepted === 20, `accepted ${accepted}`);
    check('tjugoförsta uppladdningen spärras',
      limited.status === 429 && limited.body?.error?.code === 'RATE_LIMITED', limited.text);
    check('spärren skickar Retry-After', Number(limited.body?.error?.retryAfter) > 0,
      JSON.stringify(limited.body));

    // M-03: filkvot (100 filer) prövas även när takten inte är nådd.
    const quotaApi = app.client();
    const quotaEmail = uniqueEmail('m03q');
    const quotaUser = await quotaApi.post('/api/auth/register', {
      email: quotaEmail, password: PASSWORD, name: 'Kvot',
    });
    const quotaId = userIdByEmail(app, quotaEmail);
    check('konto för kvottest skapas', Boolean(quotaId), quotaUser.text);
    {
      const db = app.openDb();
      try {
        const ts = new Date().toISOString();
        const insert = db.prepare(`INSERT INTO uploads
          (id, user_id, name, mime, kind, size, text_content, file_path, created_at)
          VALUES (?, ?, ?, 'image/png', 'png', 10, NULL, NULL, ?)`);
        for (let i = 0; i < 100; i += 1) insert.run(crypto.randomUUID(), quotaId, `fylld-${i}.png`, ts);
      } finally {
        db.close();
      }
    }
    const quotaHit = await quotaApi.post('/api/uploads', {
      name: 'en-till.png', mime: 'image/png', data: PNG,
    });
    check('filkvoten stoppar uppladdning över 100 filer',
      quotaHit.status === 413 && quotaHit.body?.error?.code === 'UPLOAD_QUOTA', quotaHit.text);

    // M-03: bytekvoten (200 MB).
    const byteApi = app.client();
    const byteEmail = uniqueEmail('m03b');
    const byteUser = await byteApi.post('/api/auth/register', {
      email: byteEmail, password: PASSWORD, name: 'Byte',
    });
    const byteId = userIdByEmail(app, byteEmail);
    {
      const db = app.openDb();
      try {
        db.prepare(`INSERT INTO uploads (id, user_id, name, mime, kind, size, text_content, file_path, created_at)
          VALUES (?, ?, 'stor.pdf', 'application/pdf', 'pdf', ?, NULL, NULL, ?)`)
          .run(crypto.randomUUID(), byteId, 200 * 1024 * 1024, new Date().toISOString());
      } finally {
        db.close();
      }
    }
    const byteHit = await byteApi.post('/api/uploads', {
      name: 'liten.png', mime: 'image/png', data: PNG,
    });
    check('bytekvoten stoppar uppladdning över 200 MB',
      byteHit.status === 413 && byteHit.body?.error?.code === 'UPLOAD_QUOTA', byteHit.text);

    // M-04: AI-kvoten gäller även frågor från uppladdat material.
    const aiApi = app.client();
    const aiEmail = uniqueEmail('m04');
    const aiUser = await aiApi.post('/api/auth/register', {
      email: aiEmail, password: PASSWORD, name: 'AI',
    });
    const aiId = userIdByEmail(app, aiEmail);
    let uploadId = null;
    {
      const db = app.openDb();
      try {
        const ts = new Date().toISOString();
        uploadId = crypto.randomUUID();
        db.prepare(`INSERT INTO uploads (id, user_id, name, mime, kind, size, text_content, file_path, created_at)
          VALUES (?, ?, 'material.txt', 'text/plain', 'txt', 40, 'Ett litet material om celler.', NULL, ?)`)
          .run(uploadId, aiId, ts);
        const insert = db.prepare(`INSERT INTO chat_messages
          (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
          VALUES (?, ?, 'user', ?, 'assistant', 'svar', NULL, ?)`);
        for (let i = 0; i < 10; i += 1) insert.run(crypto.randomUUID(), aiId, aiId, ts);
      } finally {
        db.close();
      }
    }
    const aiBlocked = await aiApi.post(`/api/uploads/${uploadId}/questions`, {});
    check('AI-kvoten stoppar frågor från material efter tio svar',
      aiBlocked.status === 429 && aiBlocked.body?.error?.code === 'AI_LIMIT', aiBlocked.text);

    // M-05: bekräftelse av abonnemang har en gräns per konto.
    const confirmApi = app.client();
    await confirmApi.post('/api/auth/register', {
      email: uniqueEmail('m05'), password: PASSWORD, name: 'Bekräfta',
    });
    let lastConfirm = null;
    for (let i = 0; i < 11; i += 1) {
      lastConfirm = await confirmApi.post('/api/subscription/confirm', { sessionId: 'cs_test123' });
    }
    check('elfte bekräftelsen spärras',
      lastConfirm.status === 429 && lastConfirm.body?.error?.code === 'RATE_LIMITED', lastConfirm.text);
  }

  // ---------------------------------------------------------------- M-06
  // En engångstoken får bara förbrukas en gång, även från två processer.
  {
    const dir = path.join(tmp, 'm06');
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const a = await boot({ label: 'm06a', dataDir: dir, cleanup: false, env: { RATE_LIMIT_DISABLED: '1' } });
    const b = await boot({ label: 'm06b', dataDir: dir, cleanup: false, env: { RATE_LIMIT_DISABLED: '1' } });
    try {
      const email = uniqueEmail('m06');
      const registered = await a.client().post('/api/auth/register', { email, password: PASSWORD, name: 'Token' });
      const userId = userIdByEmail(a, email);
      check('konto för tokentest skapas', Boolean(userId), registered.text);

      const token = crypto.randomBytes(32).toString('hex');
      const now = new Date();
      {
        const db = a.openDb();
        try {
          db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
            VALUES (?, ?, 'reset', ?, ?, ?)`)
            .run(crypto.randomUUID(), userId, sha256(token),
              new Date(now.getTime() + 60 * 60_000).toISOString(), now.toISOString());
        } finally {
          db.close();
        }
      }

      const [first, second] = await Promise.all([
        a.client().post('/api/auth/reset', { token, password: 'NyttLosenord12345' }),
        b.client().post('/api/auth/reset', { token, password: 'NyttLosenord12345' }),
      ]);
      const statuses = [first.status, second.status].sort((x, y) => x - y);
      check('bara en av två samtidiga tokenanvändningar lyckas',
        statuses[0] === 200 && statuses[1] === 400,
        `${first.status}/${second.status} ${first.text?.slice(0, 120)} ${second.text?.slice(0, 120)}`);
      {
        const db = a.openDb();
        try {
          const rows = db.prepare('SELECT used_at FROM auth_tokens WHERE token_hash = ?').all(sha256(token));
          check('token markerades använd exakt en gång', rows.length === 1 && Boolean(rows[0].used_at), JSON.stringify(rows));
        } finally {
          db.close();
        }
      }
      const again = await a.client().post('/api/auth/reset', { token, password: 'NyttLosenord12345' });
      check('en redan använd token nekas', again.status === 400 && again.body?.error?.code === 'BAD_TOKEN', again.text);
    } finally {
      await a.stop();
      await b.stop();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  // ---------------------------------------------------------------- M-10
  // Två processer som delar databas ska också dela räknarna.
  {
    const dir = path.join(tmp, 'm10');
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const a = await boot({ label: 'm10a', dataDir: dir, cleanup: false });
    const b = await boot({ label: 'm10b', dataDir: dir, cleanup: false });
    try {
      let blocked = 0;
      let accepted = 0;
      let lastStatus = 0;
      for (let i = 0; i < 11; i += 1) {
        const server = i % 2 === 0 ? a : b;
        const result = await server.client().post('/api/auth/register', {
          email: uniqueEmail('m10'), password: PASSWORD, name: 'Delad',
        });
        lastStatus = result.status;
        if (result.status === 201) accepted += 1;
        if (result.status === 429) blocked += 1;
      }
      check('delade räknare ger tio godkända registreringar totalt',
        accepted === 10, `accepted ${accepted}, sista ${lastStatus}`);
      check('elfte registreringen spärras oavsett process',
        blocked === 1 && lastStatus === 429, `blocked ${blocked}, sista ${lastStatus}`);
      {
        const db = a.openDb();
        try {
          const row = db.prepare("SELECT key, count FROM rate_limits WHERE key LIKE 'register:ip:%'").get();
          check('räknaren ligger i databasen', Boolean(row) && Number(row.count) >= 11, JSON.stringify(row));
        } finally {
          db.close();
        }
      }
    } finally {
      await a.stop();
      await b.stop();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
} finally {
  for (const server of servers) {
    try { await server.stop(); } catch { /* redan stoppad */ }
  }
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
