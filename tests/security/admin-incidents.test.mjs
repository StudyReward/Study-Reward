#!/usr/bin/env node
// Regressionstest för H3: adminvy och API för stripe_incidents.
//
// Prövar att bara administratörer kommer åt avvikelserna, att en granskning
// och lösning sparas varaktigt med anteckning och historik, att inga
// personuppgifter eller Stripe-hemligheter läcker ut i svaret, att
// sidnumreringen är begränsad och att endpointen har rate limit.
//
// Allt körs mot en tillfällig databas i TMPDIR. Inga riktiga betalningar görs.
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';

// Registreringsspärren är aktiv (10 konton per 10 minuter och IP), så testet
// håller sig till tre konton: en administratör, en vanlig förälder och en
// barnprofil som tillhör föräldern.
const app = await startServer({ label: 'incidenter' });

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
  if (registered.result.status !== 201) throw new Error(`kontot ${name} kunde inte registreras: ${registered.result.text}`);
  return { api, userId: registered.result.body?.user?.id, email: registered.payload.email };
};

const insertIncident = ({
  eventId, reason, receivedAt, orderId = null, status = 'open',
  eventType = 'checkout.session.completed', amountOre = 4900,
}) => write(`INSERT INTO stripe_incidents
  (event_id, event_type, reason, received_at, order_id, amount_ore, currency, status)
  VALUES (?, ?, ?, ?, ?, ?, 'sek', ?)`, eventId, eventType, reason, receivedAt, orderId, amountOre, status);

const resolve = (api, eventId, body) => api.post(
  `/api/admin/stripe-incidents/${encodeURIComponent(eventId)}/status`, body,
);

try {
  const admin = await newAccount('Administratören');
  write("UPDATE users SET role = 'admin' WHERE id = ?", admin.userId);
  const adminRole = one('SELECT role FROM users WHERE id = ?', admin.userId)?.role;
  check('testkontot är administratör', adminRole === 'admin', String(adminRole));

  const parent = await newAccount('Vanlig förälder');
  const child = (await parent.api.post('/api/parent/children', { name: 'Barnet', grade: 5 })).body?.child;
  check('föräldern kan skapa en barnprofil', Boolean(child?.id));

  const order = (await parent.api.post('/api/subscription/checkout', { planId: '1m', method: 'invoice' })).body?.order;
  check('en order finns för koppling', Boolean(order?.id));

  const base = Date.parse('2026-01-01T10:00:00.000Z');
  insertIncident({ eventId: 'evt_adm_1', reason: 'UNKNOWN_ORDER', receivedAt: new Date(base).toISOString(), orderId: order.id });
  insertIncident({ eventId: 'evt_adm_2', reason: 'PAID_AFTER_ACCOUNT_DELETION', receivedAt: new Date(base + 1000).toISOString() });
  insertIncident({ eventId: 'evt_adm_3', reason: 'PARTIAL_REFUND_MANUAL', receivedAt: new Date(base + 2000).toISOString(), orderId: order.id });
  insertIncident({ eventId: 'evt_adm_4', reason: 'REFUND_UNKNOWN_ORDER', receivedAt: new Date(base + 3000).toISOString() });
  insertIncident({ eventId: 'evt_adm_5', reason: 'DISPUTE_UNKNOWN_STATUS', receivedAt: new Date(base + 4000).toISOString(), status: 'resolved' });
  check('fem avvikelser finns i testdatabasen', one('SELECT COUNT(*) AS n FROM stripe_incidents').n === 5);

  // ------------------------------------------------------------ behörigheter
  const anonymous = app.client();
  const anonList = await anonymous.get('/api/admin/stripe-incidents');
  check('anonym användare får 401', anonList.status === 401, anonList.text);

  const forbiddenList = await parent.api.get('/api/admin/stripe-incidents');
  check('vanlig användare får 403 på listan',
    forbiddenList.status === 403 && forbiddenList.body?.error?.code === 'FORBIDDEN', forbiddenList.text);

  const forbiddenDetail = await parent.api.get('/api/admin/stripe-incidents/evt_adm_1');
  check('vanlig användare får 403 på detaljen', forbiddenDetail.status === 403, forbiddenDetail.text);

  const forbiddenResolve = await resolve(parent.api, 'evt_adm_1', { status: 'resolved', note: 'Försök' });
  check('vanlig användare får 403 på åtgärden', forbiddenResolve.status === 403, forbiddenResolve.text);
  check('den nekade åtgärden ändrade ingenting',
    one("SELECT status FROM stripe_incidents WHERE event_id = 'evt_adm_1'")?.status === 'open');

  const switched = await parent.api.post('/api/parent/active-child', { childId: child.id });
  check('föräldern kan växla till barnläget', switched.status === 200, switched.text);
  const childList = await parent.api.get('/api/admin/stripe-incidents');
  check('barnläget får 403 på listan',
    childList.status === 403 && childList.body?.error?.code === 'CHILD_MODE', childList.text);
  const childResolve = await resolve(parent.api, 'evt_adm_1', { status: 'resolved', note: 'Försök' });
  check('barnläget får 403 på åtgärden', childResolve.status === 403, childResolve.text);
  const switchedBack = await parent.api.post('/api/parent/active-child', { childId: null, password: PASSWORD });
  check('föräldern kan växla tillbaka', switchedBack.status === 200, switchedBack.text);

  // ------------------------------------------------------------- listning
  const open = await admin.api.get('/api/admin/stripe-incidents');
  check('administratören får listan', open.status === 200, open.text);
  check('listan visar bara öppna som standard',
    open.body?.incidents?.length === 4 && open.body?.total === 4, JSON.stringify(open.body?.total));
  check('listan innehåller orderreferens',
    open.body?.incidents?.some((row) => row.order?.reference === order.reference), JSON.stringify(open.body?.incidents));
  check('listan sorteras med nyast först',
    open.body?.incidents?.[0]?.eventId === 'evt_adm_4', JSON.stringify(open.body?.incidents?.map((row) => row.eventId)));
  check('listan innehåller ingen Stripe-session eller betalningsreferens',
    !JSON.stringify(open.body).includes('sessionId') && !JSON.stringify(open.body).includes('paymentReference'));
  check('listan innehåller ingen e-postadress', !JSON.stringify(open.body).includes(parent.email));

  const resolved = await admin.api.get('/api/admin/stripe-incidents?status=resolved');
  check('filtret resolved fungerar', resolved.body?.incidents?.length === 1 && resolved.body?.incidents?.[0]?.eventId === 'evt_adm_5');
  const everything = await admin.api.get('/api/admin/stripe-incidents?status=all');
  check('filtret all visar alla', everything.body?.total === 5, String(everything.body?.total));
  const badFilter = await admin.api.get('/api/admin/stripe-incidents?status=hittepa');
  check('okänt statusfilter avvisas', badFilter.status === 400 && badFilter.body?.error?.code === 'BAD_STATUS', badFilter.text);

  // -------------------------------------------------------------- detaljer
  const detail = await admin.api.get('/api/admin/stripe-incidents/evt_adm_1');
  check('administratören får detaljen', detail.status === 200, detail.text);
  check('detaljen visar orderreferensen', detail.body?.incident?.order?.reference === order.reference,
    JSON.stringify(detail.body?.incident?.order));
  check('detaljen har tom historik innan åtgärder', Array.isArray(detail.body?.history) && detail.body.history.length === 0);
  check('detaljen läcker ingen e-postadress', !JSON.stringify(detail.body).includes(parent.email));
  check('detaljen läcker ingen Stripe-hemlighet', !JSON.stringify(detail.body).includes('whsec_'));
  const missing = await admin.api.get('/api/admin/stripe-incidents/evt_saknas');
  check('okänd avvikelse ger 404', missing.status === 404 && missing.body?.error?.code === 'NO_INCIDENT', missing.text);

  // ------------------------------------------------------- granska och lös
  const noNote = await resolve(admin.api, 'evt_adm_1', { status: 'resolved' });
  check('lösning utan anteckning avvisas', noNote.status === 400 && noNote.body?.error?.code === 'NOTE_REQUIRED', noNote.text);
  const badStatus = await resolve(admin.api, 'evt_adm_1', { status: 'ignorerad', note: 'Anteckning' });
  check('okänd status avvisas', badStatus.status === 400 && badStatus.body?.error?.code === 'BAD_STATUS', badStatus.text);
  check('den avvisade åtgärden ändrade ingenting',
    one("SELECT status FROM stripe_incidents WHERE event_id = 'evt_adm_1'")?.status === 'open');

  const reviewed = await resolve(admin.api, 'evt_adm_1', { status: 'reviewed', note: 'Kontrollerad mot Stripe.' });
  check('granskning sparas', reviewed.status === 200 && reviewed.body?.incident?.status === 'reviewed', reviewed.text);
  check('granskningen har ingen lösningstid', reviewed.body?.incident?.resolvedAt === null);
  check('granskningen sparas i databasen',
    one("SELECT status FROM stripe_incidents WHERE event_id = 'evt_adm_1'")?.status === 'reviewed');

  const closed = await resolve(admin.api, 'evt_adm_1', { status: 'resolved', note: 'Återbetalning genomförd.' });
  check('lösning sparas', closed.status === 200 && closed.body?.incident?.status === 'resolved', closed.text);
  const stored = one("SELECT * FROM stripe_incidents WHERE event_id = 'evt_adm_1'");
  check('lösningen är varaktig i databasen',
    stored?.status === 'resolved' && Boolean(stored?.resolved_at), JSON.stringify(stored));
  check('lösningen har anteckning', stored?.resolution_note === 'Återbetalning genomförd.', String(stored?.resolution_note));
  check('lösningen har utförare', stored?.resolved_by === admin.userId, String(stored?.resolved_by));
  check('utföraren visas med namn i svaret',
    closed.body?.incident?.resolvedByName === 'Administratören',
    String(closed.body?.incident?.resolvedByName));
  check('historiken har två åtgärder', closed.body?.history?.length === 2, JSON.stringify(closed.body?.history));
  check('historiken bevarar båda anteckningarna',
    closed.body?.history?.some((row) => row.note === 'Kontrollerad mot Stripe.')
      && closed.body?.history?.some((row) => row.note === 'Återbetalning genomförd.'),
    JSON.stringify(closed.body?.history));
  check('historiken namnger utföraren',
    closed.body?.history?.every((row) => row.actorName === 'Administratören'),
    JSON.stringify(closed.body?.history));

  const reopened = await resolve(admin.api, 'evt_adm_1', { status: 'open', note: 'Kunden hörde av sig igen.' });
  check('en löst avvikelse kan återöppnas', reopened.status === 200 && reopened.body?.incident?.status === 'open', reopened.text);
  check('återöppningen rensar lösningstiden',
    one("SELECT resolved_at FROM stripe_incidents WHERE event_id = 'evt_adm_1'")?.resolved_at === null);
  check('återöppningen bevarar historiken',
    reopened.body?.history?.length === 3 && reopened.body.history[2].note === 'Kunden hörde av sig igen.',
    JSON.stringify(reopened.body?.history));
  check('ingen avvikelse har raderats', one('SELECT COUNT(*) AS n FROM stripe_incidents').n === 5);

  // ------------------------------------------------------------ sidnumrering
  const page1 = await admin.api.get('/api/admin/stripe-incidents?status=all&limit=2&offset=0');
  check('första sidan har två poster', page1.body?.incidents?.length === 2, JSON.stringify(page1.body?.total));
  check('första sidan rapporterar fler', page1.body?.hasMore === true && page1.body?.total === 5);
  const page3 = await admin.api.get('/api/admin/stripe-incidents?status=all&limit=2&offset=4');
  check('sista sidan har en post', page3.body?.incidents?.length === 1, JSON.stringify(page3.body?.incidents?.length));
  check('sista sidan rapporterar inte fler', page3.body?.hasMore === false);
  const huge = await admin.api.get('/api/admin/stripe-incidents?status=all&limit=999&offset=0');
  check('sidstorleken begränsas till 50', huge.body?.limit === 50, String(huge.body?.limit));
  const negative = await admin.api.get('/api/admin/stripe-incidents?status=all&limit=0&offset=-5');
  check('orimliga sidvärden normaliseras',
    negative.status === 200 && negative.body?.limit === 1 && negative.body?.offset === 0,
    JSON.stringify({ limit: negative.body?.limit, offset: negative.body?.offset }));

  // ------------------------------------------------------------- rate limit
  let listLimited = null;
  for (let i = 0; i < 130 && !listLimited; i++) {
    const response = await admin.api.get('/api/admin/stripe-incidents?status=all&limit=1');
    if (response.status === 429) listLimited = response;
  }
  check('listan har rate limit', Boolean(listLimited), 'ingen 429 inom 130 anrop');
  check('rate limit svarar med RATE_LIMITED',
    listLimited?.body?.error?.code === 'RATE_LIMITED', JSON.stringify(listLimited?.body));

  let resolveLimited = null;
  for (let i = 0; i < 70 && !resolveLimited; i++) {
    const response = await resolve(admin.api, 'evt_adm_2', { status: 'reviewed', note: `Massåtgärd ${i}` });
    if (response.status === 429) resolveLimited = response;
  }
  check('åtgärden har rate limit', Boolean(resolveLimited), 'ingen 429 inom 70 anrop');
  check('åtgärdens rate limit svarar med RATE_LIMITED',
    resolveLimited?.body?.error?.code === 'RATE_LIMITED', JSON.stringify(resolveLimited?.body));

  check('rate limit raderar inga avvikelser', one('SELECT COUNT(*) AS n FROM stripe_incidents').n === 5);
  check('historiken växer men raderas aldrig',
    one('SELECT COUNT(*) AS n FROM stripe_incident_events').n >= 3,
    String(one('SELECT COUNT(*) AS n FROM stripe_incident_events').n));
  check('loggen innehåller inga e-postadresser', !/[\w.+-]+@example\.test/.test(app.log()), app.log().slice(-400));
} finally {
  await app.stop();
}

process.exit(summary() === 0 ? 0 : 1);
