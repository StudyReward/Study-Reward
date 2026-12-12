#!/usr/bin/env node
// Regressionstest för H2: betalningsskrivningar efter await och kontoradering.
//
// Varje scenario använder ett eget konto, en lokal Stripe-attrapp (STRIPE_API_BASE)
// och en tillfällig DATA_DIR. Inga riktiga betalningar, konton eller
// miljövariabler används.
//
// Skyddar framför allt:
//   1. att en Checkout som väntar på Stripe inte sparar en session efter att
//      kontot raderats – den externa sessionen avbryts i stället,
//   2. att confirm inte aktiverar Premium efter att kontot raderats,
//   3. att en session som går ut under väntan inte får skriva,
//   4. att en lokal skrivning som misslyckas kompenseras,
//   5. att en betalning för ett raderat konto bokförs anonymt utan aktivering,
//   6. att betalningshistorik och tvister bevaras anonymt vid kontoradering,
//   7. att en inlöst Premiumkod inte blir användbar igen,
//   8. att det giltiga flödet fortfarande fungerar.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary, freePort } from '../support/server-harness.mjs';

// Attrappvärden för den lokala Stripe-servern – aldrig riktiga nycklar, och
// därför ihopsatta av delar så att inget nyckelformat ligger i källkoden.
const SECRET = ['whsec', 'radering'].join('_');
const PASSWORD = 'Lösenord12345';

async function startFakeStripe() {
  const sessions = new Map();
  const expired = [];
  const arrivals = [];
  const control = { create: null, get: null, failCreate: 0, counter: 0 };

  const waitForGate = (kind) => (control[kind] ? control[kind].promise : Promise.resolve());

  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', async () => {
      const send = (status, data) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
      };
      const url = req.url || '';
      if (req.method === 'POST' && url === '/v1/checkout/sessions') {
        const form = new URLSearchParams(body);
        if (control.failCreate > 0) {
          control.failCreate -= 1;
          send(500, { error: { message: 'Stripe är tillfälligt otillgänglig' } });
          return;
        }
        control.counter += 1;
        const id = `cs_inflight_${control.counter}`;
        const session = {
          id,
          url: `https://checkout.test/${id}`,
          status: 'open',
          payment_status: 'unpaid',
          amount_total: Number(form.get('line_items[0][price_data][unit_amount]') ?? 0),
          currency: form.get('line_items[0][price_data][currency]') ?? 'sek',
          client_reference_id: form.get('client_reference_id') ?? null,
          metadata: {
            user_id: form.get('metadata[user_id]'),
            plan_id: form.get('metadata[plan_id]'),
            order_id: form.get('metadata[order_id]'),
          },
        };
        sessions.set(id, session);
        arrivals.push({ kind: 'create', id });
        await waitForGate('create');
        send(200, session);
        return;
      }
      const expireMatch = /^\/v1\/checkout\/sessions\/([A-Za-z0-9_]+)\/expire$/.exec(url);
      if (req.method === 'POST' && expireMatch) {
        expired.push(expireMatch[1]);
        const session = sessions.get(expireMatch[1]);
        if (session) sessions.set(expireMatch[1], { ...session, status: 'expired' });
        send(200, { id: expireMatch[1], object: 'checkout.session', status: 'expired' });
        return;
      }
      const match = /^\/v1\/checkout\/sessions\/([A-Za-z0-9_]+)$/.exec(url);
      if (req.method === 'GET' && match) {
        const session = sessions.get(match[1]);
        if (!session) { send(404, { error: { message: 'No such session' } }); return; }
        const paid = { ...session, payment_status: 'paid', payment_intent: `pi_${session.id}` };
        sessions.set(match[1], paid);
        arrivals.push({ kind: 'get', id: match[1] });
        await waitForGate('get');
        send(200, paid);
        return;
      }
      send(404, { error: { message: 'Not found' } });
    });
  });

  const port = await freePort();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });

  return {
    base: `http://127.0.0.1:${port}/v1`,
    expired,
    close: () => new Promise((resolve) => server.close(resolve)),
    reset() {
      arrivals.length = 0;
      expired.length = 0;
      control.create = null;
      control.get = null;
      control.failCreate = 0;
    },
    failNextCreate() { control.failCreate += 1; },
    hold(kind) {
      let release;
      const promise = new Promise((resolve) => { release = resolve; });
      control[kind] = { promise };
      return {
        release: () => { control[kind] = null; release(); },
      };
    },
    waitFor(kind) {
      return new Promise((resolve) => {
        const deadline = Date.now() + 10_000;
        const poll = setInterval(() => {
          const hit = arrivals.find((entry) => entry.kind === kind);
          if (hit) { clearInterval(poll); resolve(hit); return; }
          if (Date.now() > deadline) { clearInterval(poll); resolve(null); }
        }, 10);
      });
    },
  };
}

const stripe = await startFakeStripe();
const app = await startServer({
  label: 'radering',
  env: {
    STRIPE_SECRET_KEY: ['sk', 'test', 'radering'].join('_'),
    STRIPE_WEBHOOK_SECRET: SECRET,
    STRIPE_API_BASE: stripe.base,
    APP_ORIGIN: 'http://localhost:3000',
    // Testet skapar fler än tio konton från samma adress. Spärren mot
    // skräpregistreringar prövas i ett eget säkerhetstest.
    RATE_LIMIT_DISABLED: '1',
  },
});

const signed = (event) => {
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac('sha256', SECRET).update(`${timestamp}.${body}`).digest('hex');
  return { body, header: `t=${timestamp},v1=${signature}` };
};

const sendWebhook = async (event) => {
  const { body, header } = signed(event);
  const response = await fetch(`${app.base}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'stripe-signature': header },
    body,
  });
  return { status: response.status, body: await response.json().catch(() => null) };
};

const paidEvent = ({ id, orderId, sessionId, amount, currency = 'sek' }) => ({
  id,
  type: 'checkout.session.completed',
  data: {
    object: {
      id: sessionId,
      object: 'checkout.session',
      payment_status: 'paid',
      amount_total: amount,
      currency,
      payment_intent: `pi_${sessionId}`,
      metadata: { order_id: orderId, plan_id: '1m' },
    },
  },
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

const newAccount = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) {
    throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  }
  return { api, userId: registered.result.body?.user?.id, email: registered.payload.email };
};

const deleteAccount = (account) => account.api.del('/api/auth/account', { password: PASSWORD });

const subscriptionsOf = (userId) => one('SELECT COUNT(*) AS n FROM subscriptions WHERE user_id = ?', userId).n;

// ------------------------------- migrering av en äldre betalningstabell
// Den äldre databasen har payment_orders med NOT NULL/CASCADE och ingen
// payment_intent. Migreringen måste bevara raderna, byta till SET NULL och
// anonymisera en historisk rad vars konto redan saknas.
{
  const migrateRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-betalningsmigration-'));
  const migrateData = path.join(migrateRoot, 'data');
  let first = null;
  let second = null;
  try {
    first = await startServer({ label: 'betalningsmigration-1', dataDir: migrateData, cleanup: false });
    const client = first.client();
    const registered = await first.register({ client, name: 'Migrering', password: PASSWORD });
    check('migrering: konto kan registreras', registered.result.status === 201, registered.result.text);
    const userId = registered.result.body?.user?.id;
    const checkout = await client.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
    check('migrering: en order skapas', checkout.status === 201, checkout.text);
    await first.stop();
    first = null;

    const legacy = new DatabaseSync(path.join(migrateData, 'studyreward.db'));
    legacy.exec('PRAGMA foreign_keys = OFF');
    legacy.exec(`CREATE TABLE payment_orders_old (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      plan_id TEXT NOT NULL,
      months INTEGER NOT NULL,
      amount_ore INTEGER NOT NULL,
      method TEXT NOT NULL,
      reference TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL DEFAULT 'pending',
      provider_ref TEXT,
      note TEXT,
      created_at TEXT NOT NULL,
      paid_at TEXT,
      expires_at TEXT
    )`);
    legacy.exec(`INSERT INTO payment_orders_old
      (id, user_id, plan_id, months, amount_ore, method, reference, status, provider_ref, note, created_at, paid_at, expires_at)
      SELECT id, user_id, plan_id, months, amount_ore, method, reference, status, provider_ref, note, created_at, paid_at, expires_at
      FROM payment_orders`);
    const now = new Date().toISOString();
    legacy.prepare(`INSERT INTO payment_orders_old
      (id, user_id, plan_id, months, amount_ore, method, reference, status, provider_ref, note, created_at, paid_at, expires_at)
      VALUES ('order-orphan', 'raderad-anvandare', '1m', 1, 4900, 'invoice', 'SR-ORPHAN', 'pending', NULL, NULL, ?, NULL, ?)`)
      .run(now, new Date(Date.now() + 7 * 86_400_000).toISOString());
    legacy.exec('DROP TABLE payment_orders');
    legacy.exec('ALTER TABLE payment_orders_old RENAME TO payment_orders');
    legacy.exec('PRAGMA foreign_keys = ON');
    legacy.close();

    second = await startServer({ label: 'betalningsmigration-2', dataDir: migrateData, cleanup: false });
    check('migrering: servern startar med den äldre betalningstabellen',
      (await fetch(`${second.base}/api/health`)).ok);
    {
      const handle = second.openDb();
      try {
        const foreignKey = handle.prepare('PRAGMA foreign_key_list(payment_orders)').all()
          .find((row) => row.from === 'user_id');
        check('migrering: ordern kopplas till kontot med SET NULL',
          String(foreignKey?.on_delete).toUpperCase() === 'SET NULL', JSON.stringify(foreignKey));
        const rows = handle.prepare('SELECT * FROM payment_orders ORDER BY id').all();
        check('migrering: alla ordrar bevaras', rows.length === 2, JSON.stringify(rows));
        const kept = rows.find((row) => row.id === checkout.body?.order?.id);
        check('migrering: ordern behåller sitt konto och sin orderreferens',
          kept?.user_id === userId && kept?.reference === checkout.body?.order?.reference,
          JSON.stringify(kept));
        const orphan = rows.find((row) => row.id === 'order-orphan');
        check('migrering: en historisk rad utan konto blir anonym i stället för att tappas',
          Boolean(orphan) && orphan.user_id === null, JSON.stringify(orphan));
        check('migrering: tabellen fick payment_intent-kolumnen',
          handle.prepare('PRAGMA table_info(payment_orders)').all().some((column) => column.name === 'payment_intent'));
        check('migrering: schema_version är 5 efter migreringen',
          handle.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value === '5');
      } finally {
        handle.close();
      }
    }

    const login = second.client();
    const loggedIn = await login.post('/api/auth/login', {
      email: registered.payload.email, password: PASSWORD,
    });
    check('migrering: kontot kan logga in efter omstarten', loggedIn.status === 200, loggedIn.text);
    const deleted = await login.del('/api/auth/account', { password: PASSWORD });
    check('migrering: kontot kan raderas', deleted.status === 200, deleted.text);
    const after = second.openDb();
    try {
      const kept = after.prepare('SELECT * FROM payment_orders WHERE id = ?')
        .get(checkout.body?.order?.id);
      check('migrering: ordern anonymiseras vid radering', kept && kept.user_id === null,
        JSON.stringify(kept));
      check('migrering: den historiska orphan-raden ligger kvar efter raderingen',
        Boolean(after.prepare("SELECT 1 FROM payment_orders WHERE id = 'order-orphan'").get()));
    } finally {
      after.close();
    }
  } finally {
    if (first) await first.stop();
    if (second) await second.stop();
    fs.rmSync(migrateRoot, { recursive: true, force: true });
  }
}

try {
  // ------------------------------------------------- 1. Radering under checkout
  {
    const payer = await newAccount('Checkout radering');
    check('konto kan registreras', Boolean(payer.userId));

    stripe.reset();
    const gate = stripe.hold('create');
    const pending = payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    const arrival = await stripe.waitFor('create');
    check('checkout når Stripe', Boolean(arrival?.id), JSON.stringify(arrival));
    const order = one('SELECT * FROM payment_orders WHERE user_id = ?', payer.userId);

    const deleted = await deleteAccount(payer);
    check('kontot kan raderas medan checkout väntar', deleted.status === 200, deleted.text);
    gate.release();
    const result = await pending;

    check('checkout nekas när kontot raderats under väntan',
      result.status === 401 && result.body?.error?.code === 'UNAUTHENTICATED', result.text);
    check('den externa Stripe-sessionen avbröts', stripe.expired.includes(arrival.id),
      JSON.stringify(stripe.expired));
    const after = one('SELECT * FROM payment_orders WHERE id = ?', order?.id);
    check('orderraden bevaras anonym efter raderingen', after && after.user_id === null, JSON.stringify(after));
    check('ingen Stripe-session sparades på ordern', after?.provider_ref === null, JSON.stringify(after));
    check('ordern avbröts lokalt', after?.status === 'cancelled', JSON.stringify(after));
    check('ingen prenumeration skapades', subscriptionsOf(payer.userId) === 0);
  }

  // ------------------------------------------------- 2. Radering under confirm
  {
    const payer = await newAccount('Confirm radering');
    const checkout = await payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    check('checkout för confirm-scenariot skapas', checkout.status === 200, checkout.text);
    const { order, sessionId } = checkout.body;

    stripe.reset();
    const gate = stripe.hold('get');
    const pending = payer.api.post('/api/subscription/confirm', { sessionId });
    const arrival = await stripe.waitFor('get');
    check('confirm når Stripe', Boolean(arrival?.id), JSON.stringify(arrival));

    const deleted = await deleteAccount(payer);
    check('kontot kan raderas medan confirm väntar', deleted.status === 200, deleted.text);
    gate.release();
    const result = await pending;

    check('confirm nekas när kontot raderats under väntan',
      result.status === 401 && result.body?.error?.code === 'UNAUTHENTICATED', result.text);
    check('ingen prenumeration skapades', subscriptionsOf(payer.userId) === 0);
    const stored = one('SELECT * FROM payment_orders WHERE id = ?', order.id);
    check('ordern bevaras anonym', stored?.user_id === null, JSON.stringify(stored));
    check('ordern aktiverades inte', stored?.status !== 'paid', JSON.stringify(stored));
    check('confirm avbröt ingen extern session (den ska kunna betalas)',
      !stripe.expired.includes(sessionId), JSON.stringify(stripe.expired));
  }

  // --------------------------------------- 3. Sessionen går ut under ett anrop
  {
    const payer = await newAccount('Utgången session');
    stripe.reset();
    const gate = stripe.hold('create');
    const pending = payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    const arrival = await stripe.waitFor('create');
    const order = one('SELECT * FROM payment_orders WHERE user_id = ?', payer.userId);

    write('UPDATE sessions SET expires_at = ? WHERE user_id = ?',
      new Date(Date.now() - 1_000).toISOString(), payer.userId);
    gate.release();
    const result = await pending;

    check('checkout nekas när sessionen gått ut under väntan',
      result.status === 401 && result.body?.error?.code === 'UNAUTHENTICATED', result.text);
    check('den externa Stripe-sessionen avbröts', stripe.expired.includes(arrival.id),
      JSON.stringify(stripe.expired));
    const after = one('SELECT * FROM payment_orders WHERE id = ?', order?.id);
    check('ordern avbröts utan att spara sessionen',
      after?.status === 'cancelled' && after?.provider_ref === null, JSON.stringify(after));
    check('kontot finns kvar efter den utgångna sessionen',
      one('SELECT COUNT(*) AS n FROM users WHERE id = ?', payer.userId).n === 1);
  }

  // -------------------------------- 4. En session som ännu är giltig får skriva
  {
    const payer = await newAccount('Nästan utgången');
    write('UPDATE sessions SET expires_at = ? WHERE user_id = ?',
      new Date(Date.now() + 60_000).toISOString(), payer.userId);
    const checkout = await payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    check('checkout tillåts när sessionen ännu är giltig',
      checkout.status === 200 && Boolean(checkout.body?.sessionId), checkout.text);
    const stored = one('SELECT provider_ref FROM payment_orders WHERE id = ?', checkout.body?.order?.id);
    check('sessionen sparades på ordern', stored?.provider_ref === checkout.body?.sessionId,
      JSON.stringify(stored));
  }

  // ------------------- 4b. Ordern finns inte när Stripe-sessionen ska sparas
  {
    const payer = await newAccount('Order borta');
    stripe.reset();
    const gate = stripe.hold('create');
    const pending = payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    const arrival = await stripe.waitFor('create');
    const order = one('SELECT * FROM payment_orders WHERE user_id = ?', payer.userId);
    write('DELETE FROM payment_orders WHERE id = ?', order.id);
    gate.release();
    const result = await pending;

    check('checkout nekar när ordern inte längre finns',
      result.status === 409 && result.body?.error?.code === 'ORDER_GONE', result.text);
    check('den externa sessionen avbröts när ordern var borta',
      stripe.expired.includes(arrival.id), JSON.stringify(stripe.expired));
    check('ingen ny order eller prenumeration skapades',
      one('SELECT COUNT(*) AS n FROM payment_orders WHERE user_id = ?', payer.userId).n === 0
        && subscriptionsOf(payer.userId) === 0);
  }

  // ------------------------------- 5. Stripe-session skapad men lokal skrivning fel
  {
    const payer = await newAccount('Skrivfel');
    write(`CREATE TRIGGER test_block_provider_ref
      BEFORE UPDATE OF provider_ref ON payment_orders
      WHEN NEW.provider_ref IS NOT NULL
      BEGIN SELECT RAISE(ABORT, 'TEST_WRITE_FAILURE'); END`);
    stripe.reset();
    const result = await payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    check('checkout svarar 502 när den lokala skrivningen misslyckas', result.status === 502, result.text);

    const order = one('SELECT * FROM payment_orders WHERE user_id = ?', payer.userId);
    check('ordern avbröts när sessionen inte kunde sparas',
      order?.status === 'cancelled' && order?.provider_ref === null, JSON.stringify(order));
    check('den externa Stripe-sessionen avbröts', stripe.expired.length === 1,
      JSON.stringify(stripe.expired));
    check('ingen prenumeration skapades', subscriptionsOf(payer.userId) === 0);
    write('DROP TRIGGER test_block_provider_ref');
  }

  // --------------------------------------- 6. Stripe svarar med fel (timeout/500)
  {
    const payer = await newAccount('Stripefel');
    stripe.reset();
    stripe.failNextCreate();
    const result = await payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    check('checkout svarar 502 när Stripe misslyckas', result.status === 502, result.text);
    const order = one('SELECT * FROM payment_orders WHERE user_id = ?', payer.userId);
    check('ordern avbröts när Stripe-anropet misslyckades',
      order?.status === 'cancelled' && order?.provider_ref === null, JSON.stringify(order));
    check('ingen extern session fanns att avbryta', stripe.expired.length === 0);
    check('ingen prenumeration skapades', subscriptionsOf(payer.userId) === 0);
  }

  // ----------------------------- 7. Betalning för ett konto som redan raderats
  {
    const payer = await newAccount('Webhook radering');
    const checkout = await payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    const { order, sessionId } = checkout.body;
    const deleted = await deleteAccount(payer);
    check('konto med väntande order kan raderas', deleted.status === 200, deleted.text);

    const event = paidEvent({ id: 'evt_raderad_1', orderId: order.id, sessionId, amount: order.amountOre });
    const first = await sendWebhook(event);
    check('webhook för raderat konto svarar 200 (ingen oändlig omleverans)',
      first.status === 200, JSON.stringify(first.body));

    const stored = one('SELECT * FROM payment_orders WHERE id = ?', order.id);
    check('ordern bevaras anonym', stored?.user_id === null, JSON.stringify(stored));
    check('ordern markerades betald för bokföringen', stored?.status === 'paid', JSON.stringify(stored));
    check('Stripes betalningsreferens bevaras', stored?.provider_ref === sessionId, JSON.stringify(stored));
    check('noteringen förklarar att Premium inte aktiverades',
      String(stored?.note ?? '').includes('Ingen Premium aktiverades'), String(stored?.note));
    check('ingen prenumeration skapades för det raderade kontot', subscriptionsOf(payer.userId) === 0);

    const incidents = all("SELECT * FROM stripe_incidents WHERE reason = 'PAID_AFTER_ACCOUNT_DELETION'");
    check('en avstämningspost skapades för manuell återbetalning',
      incidents.length === 1 && incidents[0].order_id === order.id, JSON.stringify(incidents));
    check('avstämningsposten är öppen', incidents[0]?.resolved_at === null, JSON.stringify(incidents));

    const duplicate = await sendWebhook({ ...event, id: 'evt_raderad_2' });
    check('en ny händelse för samma betalning svarar 200', duplicate.status === 200,
      JSON.stringify(duplicate.body));
    check('ingen extra avstämningspost skapades',
      all("SELECT * FROM stripe_incidents WHERE reason = 'PAID_AFTER_ACCOUNT_DELETION'").length === 1);
    check('fortfarande ingen prenumeration', subscriptionsOf(payer.userId) === 0);
  }

  // ------------------------- 8. Historik och tvister bevaras vid kontoradering
  {
    const payer = await newAccount('Historik');
    const checkout = await payer.api.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
    const { order, sessionId } = checkout.body;
    const ts = new Date().toISOString();
    write(`INSERT INTO payment_disputes
      (dispute_id, order_id, user_id, payment_intent, amount_ore, currency, status, outcome, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'sek', 'needs_response', NULL, ?, ?)`,
    'dp_historik', order.id, payer.userId, `pi_${sessionId}`, order.amountOre, ts, ts);

    const deleted = await deleteAccount(payer);
    check('konto med betalningshistorik kan raderas', deleted.status === 200, deleted.text);

    const storedOrder = one('SELECT * FROM payment_orders WHERE id = ?', order.id);
    check('orderraden bevaras efter raderingen', Boolean(storedOrder), JSON.stringify(storedOrder));
    check('ordern är anonym', storedOrder?.user_id === null, JSON.stringify(storedOrder));
    check('belopp, plan och betalningsreferens bevaras',
      storedOrder?.amount_ore === order.amountOre && storedOrder?.plan_id === '1m'
        && Boolean(storedOrder?.reference) && storedOrder?.provider_ref === sessionId,
      JSON.stringify(storedOrder));
    check('prenumerationen togs bort med kontot', subscriptionsOf(payer.userId) === 0);

    const dispute = one("SELECT * FROM payment_disputes WHERE dispute_id = 'dp_historik'");
    check('tvisten bevaras', Boolean(dispute), JSON.stringify(dispute));
    check('tvisten är anonymiserad', dispute?.user_id === null, JSON.stringify(dispute));
    check('tvisten är fortfarande kopplad till ordern', dispute?.order_id === order.id,
      JSON.stringify(dispute));
  }

  // --------------------------- 9. En inlöst Premiumkod blir inte användbar igen
  {
    // H3.6.98: databasen lagrar bara SHA-256 av koden.
    const engangHash = crypto.createHash('sha256').update('SRP-TEST-ENGANG').digest('hex');
    write('INSERT INTO premium_codes (code_hash, plan_id, note, created_at) VALUES (?, \'1m\', NULL, ?)',
      engangHash, new Date().toISOString());
    const first = await newAccount('Kod A');
    const redeemed = await first.api.post('/api/subscription/redeem', { code: 'SRP-TEST-ENGANG' });
    check('koden kan lösas in', redeemed.status === 200, redeemed.text);
    const deleted = await deleteAccount(first);
    check('konto med inlöst kod kan raderas', deleted.status === 200, deleted.text);
    check('koden är fortfarande markerad som använd',
      Boolean(one('SELECT used_at FROM premium_codes WHERE code_hash = ?', engangHash)?.used_at));

    const second = await newAccount('Kod B');
    const again = await second.api.post('/api/subscription/redeem', { code: 'SRP-TEST-ENGANG' });
    check('en inlöst kod blir inte användbar när kontot raderas',
      again.status === 400 && again.body?.error?.code === 'CODE_USED', again.text);
    check('det andra kontot får ingen Premium',
      (await second.api.get('/api/subscription')).body?.subscription?.premium === false);
  }

  // --------------------------------------------------- 10. Giltigt flöde fungerar
  {
    const payer = await newAccount('Giltigt');
    const checkout = await payer.api.post('/api/subscription/checkout', { planId: '3m', method: 'card' });
    check('checkout fungerar i det giltiga flödet', checkout.status === 200, checkout.text);
    const stored = one('SELECT * FROM payment_orders WHERE id = ?', checkout.body?.order?.id);
    check('sessionen sparades på rätt order', stored?.provider_ref === checkout.body?.sessionId
      && stored?.user_id === payer.userId, JSON.stringify(stored));

    const confirmed = await payer.api.post('/api/subscription/confirm', {
      sessionId: checkout.body.sessionId,
    });
    check('confirm aktiverar betalningen', confirmed.status === 200 && confirmed.body?.paid === true,
      confirmed.text);
    const subscription = (await payer.api.get('/api/subscription')).body?.subscription;
    check('Premium aktiveras', subscription?.premium === true && subscription?.daysLeft >= 85,
      JSON.stringify(subscription));
    check('ordern är betald', one('SELECT status FROM payment_orders WHERE id = ?',
      checkout.body.order.id)?.status === 'paid');
    check('exakt en prenumeration skapades', subscriptionsOf(payer.userId) === 1);

    const again = await payer.api.post('/api/subscription/confirm', {
      sessionId: checkout.body.sessionId,
    });
    check('upprepat confirm ger ingen extra period',
      again.status === 200 && subscriptionsOf(payer.userId) === 1, again.text);
  }

  check('loggen innehåller inga e-postadresser',
    !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
  await stripe.close();
}

process.exit(summary() === 0 ? 0 : 1);
