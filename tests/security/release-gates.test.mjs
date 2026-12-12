#!/usr/bin/env node
// H3.7.11: publiceringsgrindar inför lansering.
//
// 1. PAYMENTS_ENABLED=0 stänger av köpflödet på servern – inte bara i
//    gränssnittet. Ingen order, ingen faktura, ingen Stripe-session.
// 2. Ett misslyckat verifieringsmejl rapporteras som misslyckat, loggar varken
//    adress eller nyckel, och kan skickas om med en rate limit.
// 3. /api/ready skiljer readiness (databasen) från /api/health (liveness).
//
// Allt körs mot en lokal attrapp för Resend och mot en egen datakatalog i
// TMPDIR. Ingen riktig e-post, inget Stripe-anrop och ingen riktig användardata.
import http from 'node:http';
import { startServer, check, summary } from '../support/server-harness.mjs';

const one = (app, sql, ...params) => {
  const db = app.openDb();
  try { return db.prepare(sql).get(...params) ?? null; } finally { db.close(); }
};

// ---------------------------------------------------------------- mejlattrapp
let mailStatus = 500;
const mailCalls = [];
const mailStub = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    mailCalls.push({ status: mailStatus, body });
    res.writeHead(mailStatus, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(mailStatus === 200 ? { id: 'test-mejl' } : { error: 'stub' }));
  });
});
await new Promise((resolve) => mailStub.listen(0, '127.0.0.1', resolve));
const mailBase = `http://127.0.0.1:${mailStub.address().port}`;
const MAIL_KEY = 'test-nyckel-som-inte-far-loggas';

const apps = [];
const start = async (options) => {
  const app = await startServer(options);
  apps.push(app);
  return app;
};

try {
  // ================================================= 1. betalningar avstängda
  const closed = await start({ label: 'grind-stangd', env: { PAYMENTS_ENABLED: '0' } });
  const api = closed.client();
  const registered = await closed.register({ client: api, name: 'Grindkonto' });
  check('konto kan skapas med betalningar avstängda', registered.result.status === 201, registered.result.text);
  const userId = registered.result.body?.user?.id;

  const plans = await api.get('/api/plans');
  check('/api/plans: paymentsEnabled=false', plans.body?.paymentsEnabled === false, JSON.stringify(plans.body?.paymentsEnabled));

  const subscription = await api.get('/api/subscription');
  check('/api/subscription: invoice är null', subscription.body?.invoice === null, JSON.stringify(subscription.body?.invoice));
  check('/api/subscription: inga betalningsuppgifter i svaret',
    !/bankgiro|swish|"recipient"|"invoice":\{/.test(subscription.text), subscription.text);
  check('/api/subscription: premium-fältet finns kvar', subscription.body?.subscription?.premium === false);
  check('/api/subscription: paymentsEnabled=false', subscription.body?.paymentsEnabled === false);

  const invoiceCheckout = await api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  check('checkout med faktura: 503', invoiceCheckout.status === 503, invoiceCheckout.text);
  check('checkout: kod PAYMENTS_DISABLED', invoiceCheckout.body?.error?.code === 'PAYMENTS_DISABLED', invoiceCheckout.text);
  check('checkout: svaret innehåller ingen tom faktura', !/bankgiro|swish|"invoice"/.test(invoiceCheckout.text), invoiceCheckout.text);

  const cardCheckout = await api.post('/api/subscription/checkout', { planId: '6m', method: 'card' });
  check('checkout med kort: 503', cardCheckout.status === 503, cardCheckout.text);

  check('ingen order skapades alls', one(closed, 'SELECT COUNT(*) AS n FROM payment_orders')?.n === 0);
  check('ingen order för kontot', one(closed, 'SELECT COUNT(*) AS n FROM payment_orders WHERE user_id = ?', userId)?.n === 0);

  const webhook = await api.post('/api/webhooks/stripe', { id: 'evt_grind' });
  check('stripe-webhook: 503 när betalningar är avstängda',
    webhook.status === 503 && webhook.body?.error?.code === 'PAYMENTS_DISABLED', webhook.text);

  const content = await api.get('/api/content');
  check('gratisflödet svarar som vanligt',
    content.status === 200 && Array.isArray(content.body?.tracks) && content.body.tracks.length > 0, content.text?.slice(0, 200));
  const profile = await api.get('/api/profile');
  check('inloggat gratiskonto når sin profil', profile.status === 200, profile.text?.slice(0, 200));

  // Premium-autorisationen ska inte hänga på betalningarna: en period som
  // redan finns i databasen fungerar även med köpflödet avstängt.
  const db = closed.openDb();
  try {
    db.prepare(`INSERT INTO subscriptions
      (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at, created_at)
      VALUES ('sub-grind-1', ?, '1m', 1, 4900, 'manual', 'grind-ref-1', 'active', ?, ?, ?)`)
      .run(userId,
        new Date(Date.now() - 60_000).toISOString(),
        new Date(Date.now() + 30 * 86_400_000).toISOString(),
        new Date().toISOString());
  } finally {
    db.close();
  }
  const premiumSub = await api.get('/api/subscription');
  check('befintlig Premium gäller med betalningar avstängda', premiumSub.body?.subscription?.premium === true, premiumSub.text);
  const premiumOverview = await api.get('/api/premium/overview');
  check('Premium-endpointen fungerar oförändrat', premiumOverview.status === 200, premiumOverview.text?.slice(0, 200));

  // ==================================================== 2. health vs readiness
  const ready = await api.get('/api/ready');
  check('/api/ready: 200', ready.status === 200, ready.text);
  check('/api/ready: database ok', ready.body?.checks?.database === 'ok', ready.text);
  check('/api/ready: inga extra fält', Object.keys(ready.body ?? {}).sort().join(',') === 'checks,ok,time', ready.text);
  check('/api/ready: inga sökvägar eller tabellnamn', !/users|sqlite|\.db|data\//i.test(ready.text), ready.text);

  // En klient utan cookie: med en session-cookie skulle uppslaget av kontot
  // stupa före routen, och då prövas inte readiness-svaret.
  const anonymous = closed.client();
  const broken = closed.openDb();
  let readyFail;
  let liveFail;
  let readyBack;
  try {
    broken.exec('ALTER TABLE users RENAME TO users_grind');
    readyFail = await anonymous.get('/api/ready');
    liveFail = await anonymous.get('/api/health');
  } finally {
    broken.exec('ALTER TABLE users_grind RENAME TO users');
    broken.close();
  }
  readyBack = await anonymous.get('/api/ready');
  check('/api/ready: 503 när databasfrågan misslyckas', readyFail.status === 503, readyFail.text);
  check('/api/ready: checks.database=error', readyFail.body?.checks?.database === 'error', readyFail.text);
  check('/api/ready: felet läcker ingen intern information', !/users|sqlite|table|syntax|SQLITE/i.test(readyFail.text), readyFail.text);
  check('/api/health: fortfarande 200 (liveness)', liveFail.status === 200, liveFail.text);
  check('/api/ready: 200 igen när databasen fungerar', readyBack.status === 200, readyBack.text);

  // ============================================ 3. standardbeteendet är kvar
  const open = await start({ label: 'grind-oppen' });
  const openApi = open.client();
  await open.register({ client: openApi, name: 'Öppet konto' });
  const paidCheckout = await openApi.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  check('utan PAYMENTS_ENABLED: fakturacheckout fungerar som förut', paidCheckout.status === 201, paidCheckout.text);
  check('utan PAYMENTS_ENABLED: order skapades', Boolean(paidCheckout.body?.order?.id), paidCheckout.text);
  check('utan PAYMENTS_ENABLED: fakturainstruktionen finns',
    paidCheckout.body?.invoice?.recipient === 'StudyReward', JSON.stringify(paidCheckout.body?.invoice));
  check('utan PAYMENTS_ENABLED: paymentsEnabled=true i /api/plans',
    (await openApi.get('/api/plans')).body?.paymentsEnabled === true);

  const weird = await start({ label: 'grind-okand', env: { PAYMENTS_ENABLED: 'kanske' } });
  const weirdApi = weird.client();
  await weird.register({ client: weirdApi, name: 'Okänt värde' });
  const weirdCheckout = await weirdApi.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' });
  check('okänt PAYMENTS_ENABLED: checkout 503 (fail-closed)',
    weirdCheckout.status === 503 && weirdCheckout.body?.error?.code === 'PAYMENTS_DISABLED', weirdCheckout.text);
  check('okänt PAYMENTS_ENABLED: varning i loggen',
    weird.log().includes('PAYMENTS_ENABLED har ett okänt värde'));

  // ======================================= 4. verifieringsmejl och omskick
  const mailApp = await start({
    label: 'grind-mejl',
    env: {
      PAYMENTS_ENABLED: '0',
      REQUIRE_EMAIL_VERIFICATION: '1',
      RESEND_API_KEY: MAIL_KEY,
      MAIL_FROM: 'Study Reward <no-reply@example.test>',
      APP_ORIGIN: 'https://app.example.test',
      RESEND_API_BASE: mailBase,
    },
  });
  const mailApi = mailApp.client();
  mailStatus = 500;
  const mailRegistered = await mailApp.register({ client: mailApi, name: 'Mejlkonto' });
  const address = mailRegistered.payload.email;
  const mailUserId = mailRegistered.result.body?.user?.id;
  check('registrering när mejlet misslyckas: 201', mailRegistered.result.status === 201, mailRegistered.result.text);
  check('registrering: delivery=failed', mailRegistered.result.body?.emailVerification?.delivery === 'failed', mailRegistered.result.text);
  check('registrering: retryable=true', mailRegistered.result.body?.emailVerification?.retryable === true, mailRegistered.result.text);
  check('registrering: ingen session före verifiering', !mailApi.cookie);
  check('registrering: ingen giltig verify-token kvar',
    one(mailApp, "SELECT COUNT(*) AS n FROM auth_tokens WHERE user_id = ? AND purpose = 'verify'", mailUserId)?.n === 0);
  check('loggen namnger det misslyckade utskicket', mailApp.log().includes('Verifieringsmejl kunde inte skickas (FAILED)'));
  check('loggen innehåller inte e-postadressen', !mailApp.log().includes(address));
  check('loggen innehåller inte API-nyckeln', !mailApp.log().includes(MAIL_KEY));

  const resendFailed = await mailApi.post('/api/auth/verify/resend', { email: address });
  check('resend: 200', resendFailed.status === 200, resendFailed.text);
  check('resend med trasigt utskick: delivery=failed', resendFailed.body?.delivery === 'failed', resendFailed.text);

  mailStatus = 200;
  const resendOk = await mailApi.post('/api/auth/verify/resend', { email: address });
  check('resend med fungerande utskick: delivery=email', resendOk.body?.delivery === 'email', resendOk.text);
  check('resend skapade en ny verify-token',
    one(mailApp, "SELECT COUNT(*) AS n FROM auth_tokens WHERE user_id = ? AND purpose = 'verify'", mailUserId)?.n === 1);
  check('mejlet innehåller verifieringslänken',
    String(mailCalls.at(-1)?.body ?? '').includes('/app.html#/verifiera?token='));

  const unknownAddress = await mailApi.post('/api/auth/verify/resend', { email: 'finns-inte@example.test' });
  check('okänd adress: samma svar (ingen kontouppräkning)',
    unknownAddress.status === 200 && unknownAddress.body?.ok === true, unknownAddress.text);

  const thirdResend = await mailApi.post('/api/auth/verify/resend', { email: address });
  check('tredje omskicket tillåts', thirdResend.status === 200, thirdResend.text);
  const fourthResend = await mailApi.post('/api/auth/verify/resend', { email: address });
  check('fjärde omskicket: 429 (rate limit)', fourthResend.status === 429, fourthResend.text);

  const token = (/token=([a-f0-9]{64})/.exec(String(mailCalls.at(-1)?.body ?? '')) || [])[1];
  check('mejlet innehåller en token', Boolean(token));
  const verified = await mailApi.post('/api/auth/verify', { token });
  check('verifiering med token: 200', verified.status === 200, verified.text);
  const freshClient = mailApp.client();
  const afterVerify = await freshClient.post('/api/auth/login', { email: address, password: 'Lösenord12345' });
  check('inloggning efter verifiering: 200', afterVerify.status === 200, afterVerify.text);
  check('inloggning ger en session', Boolean(freshClient.cookie));

  mailStatus = 200;
  const goodRegister = await mailApp.register({ client: mailApp.client(), name: 'Mejl fungerar' });
  check('registrering med fungerande mejl: delivery=email',
    goodRegister.result.body?.emailVerification?.delivery === 'email', goodRegister.result.text);
  check('registrering med fungerande mejl: retryable=false',
    goodRegister.result.body?.emailVerification?.retryable === false, goodRegister.result.text);
} finally {
  for (const app of apps.reverse()) {
    try { await app.stop(); } catch { /* redan stoppad */ }
  }
  await new Promise((resolve) => mailStub.close(resolve));
}

const failed = summary();
process.exit(failed ? 1 : 0);
