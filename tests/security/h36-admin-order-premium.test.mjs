#!/usr/bin/env node
// H3.6 – adminåtgärder för Premium på en viss order.
//
// Kontrollerar behörighet, CSRF, validering, rate limit, append-only audit och
// att bara den orderns period ändras – aldrig en annan period för samma kund.
// Inga riktiga betalningar eller Stripe-anrop görs.
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const app = await startServer({ label: 'h36-admin-premium', env: { PAYMENT_RECONCILIATION: 'off' } });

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
  if (registered.result.status !== 201) throw new Error(`${name}: ${registered.result.text}`);
  return { api, userId: registered.result.body.user.id };
};
const insertOrder = ({ id, userId, reference }) => {
  const now = new Date().toISOString();
  write(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
    VALUES (?, ?, '1m', 1, 4900, 'invoice', ?, 'pending', ?, ?)`,
  id, userId, reference, now, new Date(Date.now() + 7 * 86_400_000).toISOString());
};
const subOf = (orderId) => one('SELECT * FROM subscriptions WHERE reference = ?', `order:${orderId}`);
const act = (api, orderId, body) => api.post(`/api/admin/orders/${encodeURIComponent(orderId)}/premium`, body);
const audit = (orderId) => all('SELECT * FROM payment_admin_actions WHERE order_id = ? ORDER BY created_at, id', orderId);
// Sedan H3.6.8 skriver admin mark-paid även en 'admin-mark-paid'-rad. De här
// kontrollerna gäller Premium-övergångar, så de räknar bara dem.
const premiumAudit = (orderId) => audit(orderId).filter((row) => row.action !== 'admin-mark-paid');

try {
  const admin = await newAccount('H3.6 Admin');
  write("UPDATE users SET email = 'test-admin@example.test' WHERE id = ?", admin.userId);
  const parent = await newAccount('Förälder');
  const other = await newAccount('Annan kund');

  insertOrder({ id: 'order-prem-1', userId: parent.userId, reference: 'SR-PREM-1' });
  insertOrder({ id: 'order-prem-2', userId: parent.userId, reference: 'SR-PREM-2' });
  insertOrder({ id: 'order-prem-other', userId: other.userId, reference: 'SR-PREM-OTHER' });
  insertOrder({ id: 'order-prem-pending', userId: parent.userId, reference: 'SR-PREM-PENDING' });

  check('order 1 betalas', (await admin.api.post('/api/admin/orders/order-prem-1/paid', {})).status === 200);
  check('order 2 betalas', (await admin.api.post('/api/admin/orders/order-prem-2/paid', {})).status === 200);
  check('den andra kundens order betalas',
    (await admin.api.post('/api/admin/orders/order-prem-other/paid', {})).status === 200);
  check('båda perioderna är aktiva', subOf('order-prem-1')?.status === 'active'
    && subOf('order-prem-2')?.status === 'active');

  // ------------------------------------------------------------- behörighet
  const anonymous = app.client();
  check('anonym får 401', (await act(anonymous, 'order-prem-1', { action: 'revoke', reason: 'x' })).status === 401);
  const forbidden = await act(parent.api, 'order-prem-1', { action: 'revoke', reason: 'x' });
  check('vanlig användare får 403', forbidden.status === 403 && forbidden.body?.error?.code === 'FORBIDDEN',
    forbidden.text);
  check('den nekade åtgärden ändrade ingenting', subOf('order-prem-1')?.status === 'active');

  const child = (await parent.api.post('/api/parent/children', { name: 'Barnet', grade: 5 })).body?.child;
  await parent.api.post('/api/parent/active-child', { childId: child.id });
  const childAttempt = await act(parent.api, 'order-prem-1', { action: 'revoke', reason: 'x' });
  check('barnläget får 403 CHILD_MODE', childAttempt.status === 403
    && childAttempt.body?.error?.code === 'CHILD_MODE', childAttempt.text);
  await parent.api.post('/api/parent/active-child', { childId: null, password: PASSWORD });

  // ------------------------------------------------------------------ CSRF
  const csrf = await fetch(`${app.base}/api/admin/orders/order-prem-1/premium`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: admin.api.cookie,
      Origin: 'https://evil.example',
    },
    body: JSON.stringify({ action: 'revoke', reason: 'CSRF-försök' }),
  });
  check('fel ursprung ger 403 BAD_ORIGIN', csrf.status === 403, String(csrf.status));
  check('CSRF-försöket ändrade ingenting', subOf('order-prem-1')?.status === 'active');

  const wrongType = await fetch(`${app.base}/api/admin/orders/order-prem-1/premium`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain', Cookie: admin.api.cookie },
    body: 'action=revoke',
  });
  check('fel innehållstyp avvisas', wrongType.status === 415, String(wrongType.status));

  // ------------------------------------------------------------- validering
  check('okänd order ger 404', (await act(admin.api, 'order-saknas', { action: 'revoke', reason: 'x' })).status === 404);
  const noSub = await act(admin.api, 'order-prem-pending', { action: 'revoke', reason: 'x' });
  check('order utan period ger 409 NO_SUBSCRIPTION',
    noSub.status === 409 && noSub.body?.error?.code === 'NO_SUBSCRIPTION', noSub.text);
  const badAction = await act(admin.api, 'order-prem-1', { action: 'delete', reason: 'x' });
  check('okänd åtgärd ger 400', badAction.status === 400 && badAction.body?.error?.code === 'BAD_ACTION', badAction.text);
  const noReason = await act(admin.api, 'order-prem-1', { action: 'revoke' });
  check('saknad orsak ger 400', noReason.status === 400 && noReason.body?.error?.code === 'REASON_REQUIRED', noReason.text);
  const wrongSub = await act(admin.api, 'order-prem-1', {
    action: 'revoke', reason: 'Fel period', subscriptionId: subOf('order-prem-2')?.id,
  });
  check('fel period-id ger 409', wrongSub.status === 409
    && wrongSub.body?.error?.code === 'SUBSCRIPTION_MISMATCH', wrongSub.text);
  check('inga av dessa försök ändrade något', subOf('order-prem-1')?.status === 'active'
    && premiumAudit('order-prem-1').length === 0);

  // ------------------------------------------------------- återkalla Premium
  const revoked = await act(admin.api, 'order-prem-1', {
    action: 'revoke', reason: 'Iade utanför Stripe', subscriptionId: subOf('order-prem-1')?.id,
  });
  check('återkallelsen lyckas', revoked.status === 200, revoked.text);
  check('bara order 1:s period är återkallad', subOf('order-prem-1')?.status === 'revoked'
    && subOf('order-prem-2')?.status === 'active');
  check('kunden har fortfarande Premium via order 2',
    (await parent.api.get('/api/subscription')).body?.subscription?.premium === true);
  check('den andra kundens period är orörd', subOf('order-prem-other')?.status === 'active');
  check('ordern och betalningen är orörda',
    one('SELECT status, refund_state, dispute_state FROM payment_orders WHERE id = ?', 'order-prem-1')?.status === 'paid'
    && one('SELECT refund_state FROM payment_orders WHERE id = ?', 'order-prem-1')?.refund_state === 'none');
  check('svaret anger ny status', revoked.body?.premium?.status === 'revoked'
    && revoked.body?.premium?.already === false, JSON.stringify(revoked.body?.premium));

  const rows = premiumAudit('order-prem-1');
  check('exakt en auditrad skrevs', rows.length === 1, JSON.stringify(rows));
  check('auditraden har rätt åtgärd och övergång', rows[0]?.action === 'premium-revoke'
    && rows[0]?.from_status === 'active' && rows[0]?.to_status === 'revoked', JSON.stringify(rows[0]));
  check('auditraden har orsak och utförare', rows[0]?.reason === 'Iade utanför Stripe'
    && rows[0]?.actor_user_id === admin.userId, JSON.stringify(rows[0]));
  check('auditraden pekar på rätt period', rows[0]?.subscription_id === subOf('order-prem-1')?.id);
  const subscriptionInfo = await admin.api.get('/api/subscription');
  check('ingen Stripe-nyckel krävdes', subscriptionInfo.body?.paymentsConfigured === false,
    JSON.stringify(subscriptionInfo.body?.paymentsConfigured));

  const repeat = await act(admin.api, 'order-prem-1', { action: 'revoke', reason: 'Samma igen' });
  check('samma åtgärd är idempotent', repeat.status === 200 && repeat.body?.premium?.already === true, repeat.text);
  check('ingen ny auditrad skrevs', premiumAudit('order-prem-1').length === 1);
  const resumeRevoked = await act(admin.api, 'order-prem-1', { action: 'resume', reason: 'Försök' });
  check('återuppta en återkallad period avvisas', resumeRevoked.status === 409
    && resumeRevoked.body?.error?.code === 'INVALID_TRANSITION', resumeRevoked.text);
  check('perioden förblir återkallad', subOf('order-prem-1')?.status === 'revoked');

  // ------------------------------------------------------ pausa och återuppta
  const paused = await act(admin.api, 'order-prem-2', { action: 'pause', reason: 'Utredning' });
  check('pausningen lyckas', paused.status === 200 && subOf('order-prem-2')?.status === 'paused', paused.text);
  check('auditraden för pausning skrevs', audit('order-prem-2').some((row) => row.action === 'premium-pause'
    && row.from_status === 'active' && row.to_status === 'paused'));
  const resumed = await act(admin.api, 'order-prem-2', { action: 'resume', reason: 'Utredning klar' });
  check('återupptagningen lyckas', resumed.status === 200 && subOf('order-prem-2')?.status === 'active', resumed.text);
  check('auditraden för återupptagning skrevs', audit('order-prem-2').some((row) => row.action === 'premium-resume'
    && row.from_status === 'paused' && row.to_status === 'active'));

  // ------------------------------------------- utgången period får inte återuppstå
  await act(admin.api, 'order-prem-2', { action: 'pause', reason: 'Paus före utgång' });
  write("UPDATE subscriptions SET expires_at = ? WHERE reference = 'order:order-prem-2'",
    new Date(Date.now() - 86_400_000).toISOString());
  const expired = await act(admin.api, 'order-prem-2', { action: 'resume', reason: 'Försök igen' });
  check('utgången period kan inte återupptas', expired.status === 409
    && expired.body?.error?.code === 'SUBSCRIPTION_EXPIRED', expired.text);
  check('perioden förblir pausad', subOf('order-prem-2')?.status === 'paused');
  check('avvisningen sparas i audit', audit('order-prem-2').some((row) =>
    row.action === 'premium-resume-rejected' && row.to_status === 'paused'
    && /gått ut/.test(row.reason ?? '')));

  // --------------------------------------------------------------- rate limit
  let limited = null;
  for (let i = 0; i < 60 && !limited; i += 1) {
    const response = await act(admin.api, 'order-prem-1', { action: 'revoke', reason: `Massåtgärd ${i}` });
    if (response.status === 429) limited = response;
  }
  check('åtgärden har rate limit', Boolean(limited), 'ingen 429 inom 60 anrop');
  check('rate limit svarar med RATE_LIMITED', limited?.body?.error?.code === 'RATE_LIMITED',
    JSON.stringify(limited?.body));
  check('rate limit raderar ingen historik', premiumAudit('order-prem-1').length === 1);
  check('audithistoriken är append-only', one('SELECT COUNT(*) AS n FROM payment_admin_actions').n >= 5,
    String(one('SELECT COUNT(*) AS n FROM payment_admin_actions').n));
  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
