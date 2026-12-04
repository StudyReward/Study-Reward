#!/usr/bin/env node
// Regressionstest för H3: rate limit på /api/subscription/checkout.
//
// Checkout skapar en order per anrop. Gränsen är per konto (inte per IP) så att
// en delad skola inte stänger ute varandra, och fönstret kan bara kortas i
// testmiljö – därför kan återställningen prövas utan att vänta i tio minuter.
// Alla ordrar är fakturaordrar, så ingen Stripe-nyckel eller betalning behövs.
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const WINDOW_MS = 1200;

const app = await startServer({
  label: 'checkoutgrans',
  env: { CHECKOUT_RATE_WINDOW_MS: String(WINDOW_MS) },
});

const one = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};
const write = (sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).run(...params); } finally { db.close(); }
};

const newAccount = async (name) => {
  const api = app.client();
  const registered = await app.register({ client: api, name, password: PASSWORD });
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id, email: registered.payload.email };
};

const checkout = (api, body = { planId: '1m', method: 'invoice' }) =>
  api.post('/api/subscription/checkout', body);

const ordersOf = (userId) => one('SELECT COUNT(*) AS n FROM payment_orders WHERE user_id = ?', userId).n;

try {
  const first = await newAccount('Första kontot');
  const second = await newAccount('Andra kontot');
  const deleted = await newAccount('Raderat konto');
  const expired = await newAccount('Utgången session');

  // ------------------------------------------------ normal checkout fungerar
  const normal = await checkout(first.api);
  check('normal checkout lyckas', normal.status === 201 && Boolean(normal.body?.order?.id), normal.text);
  check('ordern tillhör kontot', normal.body?.order?.reference?.startsWith('SR-'));
  check('en order skapades', ordersOf(first.userId) === 1);

  const configured = await checkout(first.api, { planId: '1m', method: 'card' });
  check('kortbetalning utan Stripe-nyckel ger 503', configured.status === 503
    && configured.body?.error?.code === 'PAYMENTS_NOT_CONFIGURED', configured.text);
  check('det misslyckade försöket skapade ingen order', ordersOf(first.userId) === 1);

  // ------------------------------------------------------------ gränsen nås
  for (let i = 2; i <= 10; i++) {
    const response = await checkout(first.api);
    if (response.status !== 201) throw new Error(`försök ${i} misslyckades: ${response.text}`);
  }
  check('tio checkoutförsök tillåts', ordersOf(first.userId) === 10);

  const blocked = await fetch(`${app.base}/api/subscription/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: first.api.cookie, 'X-Requested-With': 'studyreward' },
    body: JSON.stringify({ planId: '1m', method: 'invoice' }),
  });
  const blockedBody = await blocked.json().catch(() => null);
  check('elfte försöket stoppas med 429', blocked.status === 429, JSON.stringify(blockedBody));
  check('svaret förklarar rate limit', blockedBody?.error?.code === 'RATE_LIMITED', JSON.stringify(blockedBody));
  check('svaret anger väntetid', Number(blockedBody?.error?.retryAfter) >= 1, JSON.stringify(blockedBody));
  check('Retry-After-headern sätts', Number(blocked.headers.get('retry-after')) >= 1,
    String(blocked.headers.get('retry-after')));
  check('det blockerade försöket skapade ingen order', ordersOf(first.userId) === 10);

  const stillBlocked = await checkout(first.api);
  check('gränsen ligger kvar inom fönstret', stillBlocked.status === 429, stillBlocked.text);

  // ------------------------------------------------ andra kontot påverkas inte
  const other = await checkout(second.api);
  check('ett annat konto har sin egen räknare', other.status === 201, other.text);
  check('det andra kontots order skapades', ordersOf(second.userId) === 1);

  // --------------------------------------------------- fönstret återställs
  await new Promise((resolve) => setTimeout(resolve, WINDOW_MS + 250));
  const afterWindow = await checkout(first.api);
  check('gränsen nollställs när fönstret gått ut', afterWindow.status === 201, afterWindow.text);
  check('en ny order skapades efter återställningen', ordersOf(first.userId) === 11);

  // --------------------------------------------------- otillåtna sessioner
  const anonymous = app.client();
  const anonymousCheckout = await checkout(anonymous);
  check('anonym användare kan inte starta checkout',
    anonymousCheckout.status === 401 && anonymousCheckout.body?.error?.code === 'UNAUTHENTICATED',
    anonymousCheckout.text);

  const orderCount = () => one('SELECT COUNT(*) AS n FROM payment_orders').n;
  const beforeDeleted = orderCount();
  const removed = await deleted.api.del('/api/auth/account', { password: PASSWORD });
  check('kontot kan raderas', removed.status === 200, removed.text);
  const deletedCheckout = await checkout(deleted.api);
  check('raderat konto kan inte starta checkout',
    deletedCheckout.status === 401 && deletedCheckout.body?.error?.code === 'UNAUTHENTICATED',
    deletedCheckout.text);
  check('ingen order skapades för det raderade kontot', orderCount() === beforeDeleted,
    `${beforeDeleted} → ${orderCount()}`);

  const beforeExpired = orderCount();
  write('UPDATE sessions SET expires_at = ? WHERE user_id = ?',
    new Date(Date.now() - 1000).toISOString(), expired.userId);
  const expiredCheckout = await checkout(expired.api);
  check('utgången session kan inte starta checkout',
    expiredCheckout.status === 401 && expiredCheckout.body?.error?.code === 'UNAUTHENTICATED',
    expiredCheckout.text);
  check('ingen order skapades för den utgångna sessionen', orderCount() === beforeExpired,
    `${beforeExpired} → ${orderCount()}`);

  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
