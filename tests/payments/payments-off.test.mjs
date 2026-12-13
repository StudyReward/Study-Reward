#!/usr/bin/env node
// H3.7.25: betalningar avstängda i produktion.
//
// Kontrollerar att PAYMENTS_ENABLED=0 stänger HELA köpflödet: checkout för
// kort och faktura, Stripe-webhooken (även med kvarlämnad hemlighet),
// bekräftelse, fakturainstruktioner och orderlistan. Ingen order skapas och
// ingen Stripe- eller nätverksförfrågan görs.
//
// Kontrollerar också det nuvarande standardbeteendet när PAYMENTS_ENABLED
// saknas eller är tomt: betalningar är då PÅ. Det är känt och bevarat (det
// befintliga faktuinflödet bygger på det), men det betyder att frånvarande
// värde inte är ett säkert produktionsläge. Varje server startas med en egen
// tillfällig datakatalog i TMPDIR och utan riktiga nycklar.
import { startServer, check, summary } from '../support/server-harness.mjs';

const WEBHOOK_SECRET = ['whsec', 'h3725', 'lokal'].join('_');
const apps = [];
const start = async (options) => {
  const app = await startServer(options);
  apps.push(app);
  return app;
};
const count = (app, sql) => {
  const db = app.openDb();
  try { return db.prepare(sql).get()?.n ?? 0; } finally { db.close(); }
};

try {
  // ======================================= 1. PAYMENTS_ENABLED=0 (stängt läge)
  // Webhookhemligheten är satt med flit: en kvarlämnad hemlighet får inte
  // kunna öppna webhooken när betalningarna är avstängda.
  const closed = await start({
    label: 'h3725-av',
    env: { PAYMENTS_ENABLED: '0', STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET },
  });
  const api = closed.client();
  const registered = await closed.register({ client: api, name: 'Demo Elev' });
  check('konto kan skapas med betalningarna avstängda', registered.result.status === 201, registered.result.text);
  const userId = registered.result.body?.user?.id ?? null;

  const plans = await api.get('/api/plans');
  check('plans: paymentsEnabled=false', plans.body?.paymentsEnabled === false, plans.text);
  check('plans: paymentsConfigured=false utan Stripe-nyckel', plans.body?.paymentsConfigured === false);

  const subscription = await api.get('/api/subscription');
  check('subscription: invoice=null', subscription.body?.invoice === null, subscription.text);
  check('subscription: inga betalningsuppgifter läcker ut',
    !/bankgiro|swish|"recipient"/i.test(subscription.text), subscription.text);

  const orders = await api.get('/api/subscription/orders');
  check('orders: 200', orders.status === 200, orders.text);
  check('orders: invoice=null när betalningarna är av', orders.body?.invoice === null, orders.text);
  check('orders: paymentsEnabled=false', orders.body?.paymentsEnabled === false, orders.text);
  check('orders: inga betalningsuppgifter läcker ut',
    !/bankgiro|swish|"recipient"|"invoice":\{/i.test(orders.text), orders.text);

  const invoiceCheckout = await api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  check('checkout faktura: 503', invoiceCheckout.status === 503, invoiceCheckout.text);
  check('checkout faktura: PAYMENTS_DISABLED', invoiceCheckout.body?.error?.code === 'PAYMENTS_DISABLED', invoiceCheckout.text);
  check('checkout faktura: svaret innehåller ingen faktura',
    !/bankgiro|swish|"invoice"/i.test(invoiceCheckout.text), invoiceCheckout.text);

  const cardCheckout = await api.post('/api/subscription/checkout', { planId: '6m', method: 'card' });
  check('checkout kort: 503 PAYMENTS_DISABLED (före nyckelkontrollen)',
    cardCheckout.status === 503 && cardCheckout.body?.error?.code === 'PAYMENTS_DISABLED', cardCheckout.text);

  const confirm = await api.post('/api/subscription/confirm', { sessionId: 'cs_test_h3725' });
  check('confirm: 503 utan Stripe-nyckel', confirm.status === 503, confirm.text);

  const webhook = await api.post('/api/webhooks/stripe', { id: 'evt_h3725', type: 'checkout.session.completed' });
  check('webhook: 503 PAYMENTS_DISABLED trots satt webhookhemlighet',
    webhook.status === 503 && webhook.body?.error?.code === 'PAYMENTS_DISABLED', webhook.text);

  check('ingen order skapades alls', count(closed, 'SELECT COUNT(*) AS n FROM payment_orders') === 0);
  check('ingen prenumeration skapades', count(closed, 'SELECT COUNT(*) AS n FROM subscriptions') === 0);
  check('ingen Stripe-händelse sparades', count(closed, 'SELECT COUNT(*) AS n FROM stripe_events') === 0);

  // Gratisflödet ska fungera oförändrat.
  const content = await api.get('/api/content');
  check('gratisflödet fungerar med betalningarna avstängda', content.status === 200
    && Array.isArray(content.body?.tracks) && content.body.tracks.length > 0, content.text?.slice(0, 160));
  const home = await api.get('/api/home');
  check('inloggad elev når startsidan', home.status === 200, home.text?.slice(0, 160));
  check('/api/auth/me: kontot är inloggat', (await api.get('/api/auth/me')).body?.user?.id === userId);

  // ================================ 2. PAYMENTS_ENABLED saknas (riskfall)
  // Utan värde är betalningar PÅ enligt nuvarande kod. Testet dokumenterar
  // beteendet: det är därför produktionsmiljön måste sätta 0 uttryckligen.
  const absent = await start({ label: 'h3725-saknas' });
  const absentApi = absent.client();
  await absent.register({ client: absentApi, name: 'Utan värde' });
  const absentPlans = await absentApi.get('/api/plans');
  check('saknat PAYMENTS_ENABLED: paymentsEnabled=true (känt standardläge)',
    absentPlans.body?.paymentsEnabled === true, absentPlans.text);

  const absentCard = await absentApi.post('/api/subscription/checkout', { planId: '1m', method: 'card' });
  check('saknat PAYMENTS_ENABLED: kortcheckout utan nyckel nekas 503',
    absentCard.status === 503 && absentCard.body?.error?.code === 'PAYMENTS_NOT_CONFIGURED', absentCard.text);
  check('saknat PAYMENTS_ENABLED: ingen order vid avvisad kortbetalning',
    count(absent, 'SELECT COUNT(*) AS n FROM payment_orders') === 0);

  const absentInvoice = await absentApi.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  check('saknat PAYMENTS_ENABLED: fakturacheckout fungerar som förut (201)',
    absentInvoice.status === 201, absentInvoice.text);
  check('saknat PAYMENTS_ENABLED: fakturainstruktionen finns',
    Boolean(absentInvoice.body?.invoice?.recipient), JSON.stringify(absentInvoice.body?.invoice));
  const absentOrders = await absentApi.get('/api/subscription/orders');
  check('saknat PAYMENTS_ENABLED: orderlistan visar fakturainstruktionen',
    Boolean(absentOrders.body?.invoice?.recipient), absentOrders.text.slice(0, 200));

  // ============================================ 3. PAYMENTS_ENABLED tomt värde
  const empty = await start({ label: 'h3725-tomt', env: { PAYMENTS_ENABLED: '' } });
  const emptyApi = empty.client();
  await empty.register({ client: emptyApi, name: 'Tomt värde' });
  check('tomt PAYMENTS_ENABLED: paymentsEnabled=true (samma som saknat)',
    (await emptyApi.get('/api/plans')).body?.paymentsEnabled === true);
  const emptyInvoice = await emptyApi.post('/api/subscription/checkout', { planId: '3m', method: 'invoice' });
  check('tomt PAYMENTS_ENABLED: fakturacheckout 201', emptyInvoice.status === 201, emptyInvoice.text);

  // Bara blanksteg är också ett tomt värde efter trim.
  const blank = await start({ label: 'h3725-blank', env: { PAYMENTS_ENABLED: '   ' } });
  const blankApi = blank.client();
  await blank.register({ client: blankApi, name: 'Blanksteg' });
  check('endast blanksteg räknas som tomt (paymentsEnabled=true)',
    (await blankApi.get('/api/plans')).body?.paymentsEnabled === true);

  // ====================================== 4. uttryckliga av-värden (trim/läge)
  const offValues = await start({ label: 'h3725-avvarden', env: { PAYMENTS_ENABLED: ' OFF ' } });
  const offApi = offValues.client();
  await offValues.register({ client: offApi, name: 'OFF' });
  check('OFF (versal, mellanslag) stänger av', (await offApi.get('/api/plans')).body?.paymentsEnabled === false);
  const offCheckout = await offApi.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  check('OFF: checkout 503', offCheckout.status === 503
    && offCheckout.body?.error?.code === 'PAYMENTS_DISABLED', offCheckout.text);
} finally {
  for (const app of apps.reverse()) {
    try { await app.stop(); } catch { /* redan stoppad */ }
  }
}

const failed = summary();
process.exit(failed ? 1 : 0);
