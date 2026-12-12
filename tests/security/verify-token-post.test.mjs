// H3.6.97 (§8): verifieringstoken får inte ligga i URL:en.
//
// En token i query-strängen hamnar i Caddy/access-loggar, webbläsarhistorik och
// Referer. Flödet använder nu POST med token i kroppen. Testet kontrollerar
// hela kedjan: giltig token, engångsbruk, utgången token, fel syfte, okänd
// token, att GET-vägen är borta och att svaret inte sätter någon session.
import crypto from 'node:crypto';

import { check, summary, startServer } from '../support/server-harness.mjs';

const PASSWORD = 'Password12345';

async function post(server, path, body) {
  const response = await fetch(`${server.base}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  let parsed = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
  return { status: response.status, body: parsed, text, setCookie: response.headers.get('set-cookie') };
}

function insertToken(db, userId, purpose, token, expiresAt) {
  db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?)`).run(
    crypto.randomUUID(), userId, purpose,
    crypto.createHash('sha256').update(token).digest('hex'),
    expiresAt, new Date().toISOString(),
  );
}

let server = null;
try {
  server = await startServer({ label: 'verify-post' });
  const email = `verify-${crypto.randomUUID()}@example.test`;
  const registered = await post(server, '/api/auth/register', { email, password: PASSWORD, name: 'Verify' });
  check('testkontot skapades', registered.status === 201, registered.text.slice(0, 120));

  const db = server.openDb();
  const user = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  check('kontot finns i databasen', Boolean(user?.id));

  const valid = crypto.randomBytes(32).toString('hex');
  insertToken(db, user.id, 'verify', valid, new Date(Date.now() + 60 * 60_000).toISOString());

  // GET med token i query ska inte längre finnas som väg.
  const getAttempt = await fetch(`${server.base}/api/auth/verify?token=${valid}`);
  check('GET /api/auth/verify?token=... finns inte längre', getAttempt.status === 404,
    `${getAttempt.status}`);
  await getAttempt.text();
  const stillUnused = db.prepare('SELECT used_at FROM auth_tokens WHERE token_hash = ?')
    .get(crypto.createHash('sha256').update(valid).digest('hex'));
  check('GET-försöket förbrukade inte token', stillUnused?.used_at === null,
    JSON.stringify(stillUnused));

  const verified = await post(server, '/api/auth/verify', { token: valid });
  check('giltig token i POST-kroppen verifierar kontot', verified.status === 200,
    `${verified.status} ${verified.text.slice(0, 120)}`);
  check('verifieringen sätter ingen session', !verified.setCookie, String(verified.setCookie));
  const verifiedRow = db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get(user.id);
  check('kontot är markerat som verifierat', Boolean(verifiedRow?.email_verified_at));

  const again = await post(server, '/api/auth/verify', { token: valid });
  check('token är engångs: andra försöket avvisas', again.status === 400,
    `${again.status} ${again.text.slice(0, 120)}`);

  const expired = crypto.randomBytes(32).toString('hex');
  insertToken(db, user.id, 'verify', expired, new Date(Date.now() - 60_000).toISOString());
  const expiredResult = await post(server, '/api/auth/verify', { token: expired });
  check('utgången token avvisas', expiredResult.status === 400, `${expiredResult.status}`);

  const wrongPurpose = crypto.randomBytes(32).toString('hex');
  insertToken(db, user.id, 'reset', wrongPurpose, new Date(Date.now() + 60 * 60_000).toISOString());
  const wrongPurposeResult = await post(server, '/api/auth/verify', { token: wrongPurpose });
  check('en reset-token kan inte användas för verifiering', wrongPurposeResult.status === 400,
    `${wrongPurposeResult.status}`);

  const unknown = await post(server, '/api/auth/verify', { token: crypto.randomBytes(32).toString('hex') });
  check('okänd token avvisas', unknown.status === 400, `${unknown.status}`);

  const missing = await post(server, '/api/auth/verify', {});
  check('saknad token ger ett kontrollerat 400', missing.status === 400,
    `${missing.status} ${missing.text.slice(0, 120)}`);

  const malformed = await post(server, '/api/auth/verify', { token: "' OR 1=1 --" });
  check('felformat token ger 400 utan databasfel', malformed.status === 400, `${malformed.status}`);

  // Verifieringstoken för ett annat konto får bara påverka rätt konto.
  const otherEmail = `verify-other-${crypto.randomUUID()}@example.test`;
  const other = await post(server, '/api/auth/register', { email: otherEmail, password: PASSWORD, name: 'Other' });
  check('det andra kontot skapades', other.status === 201, other.text.slice(0, 120));
  const otherUser = db.prepare('SELECT id FROM users WHERE email = ?').get(otherEmail);
  const otherRowBefore = db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get(otherUser.id);
  const crossToken = crypto.randomBytes(32).toString('hex');
  insertToken(db, otherUser.id, 'verify', crossToken, new Date(Date.now() + 60 * 60_000).toISOString());
  await post(server, '/api/auth/verify', { token: crossToken });
  const otherRowAfter = db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get(otherUser.id);
  const firstRow = db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get(user.id);
  check('token verifierar bara sitt eget konto',
    !otherRowBefore.email_verified_at && Boolean(otherRowAfter.email_verified_at)
    && Boolean(firstRow.email_verified_at));

  const frontend = await fetch(`${server.base}/app.js`);
  await frontend.text();
  const view = await fetch(`${server.base}/views/auth.js`);
  const source = await view.text();
  check('frontend skickar token i kroppen, inte i URL:en',
    source.includes("ctx.api.post('/api/auth/verify', { token })")
    && !source.includes('/api/auth/verify?token='),
    source.slice(source.indexOf('api/auth/verify') - 60, source.indexOf('api/auth/verify') + 80));

  check('databasens integrity_check är OK',
    db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok');
  db.close();
} finally {
  if (server && server.alive()) await server.stop();
}

process.exit(summary());
