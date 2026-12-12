#!/usr/bin/env node
// H3.7.16: den döda kontonyckeln login:email:<hash> ska vara borta.
//
// Källkontrollen hindrar att nyckeln återinförs. Beteendet kontrollerar att
// endast de aktiva räknarna skrivs: login:fail (konto), login:ip (mjuk) och
// login:ip-hard (hård). Servern körs med isolerad DATA_DIR.
import fs from 'node:fs';
import path from 'node:path';

import { check, summary, startServer } from '../support/server-harness.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const source = fs.readFileSync(path.join(ROOT, 'server/index.mjs'), 'utf8');

// Kommentaren som förklarar borttagningen får nämna nyckeln. Det som inte får
// finnas är en riktig konstruktion av den.
check('källkoden bygger ingen login:email-nyckel',
  !source.includes('login:email:${') && !/['"`]login:email:/.test(source));
check('källkoden har ingen kvarvarande accountKey-variabel', !/\baccountKey\b/.test(source));
check('den aktiva kontoräknaren login:fail finns kvar', source.includes('loginFailureKey'));
check('IP-räknarna login:ip och login:ip-hard finns kvar',
  source.includes('login:ip:') && source.includes('login:ip-hard:'));

const PASSWORD = 'Password12345';
const app = await startServer({ label: 'dead-login-key', env: { LOGIN_DELAY_SCALE: '0' } });
try {
  const account = await app.register({ name: 'Nyckelprov', password: PASSWORD });
  check('testkontot skapades', account.result.status === 201, account.result.text);

  for (let index = 0; index < 2; index += 1) {
    const failed = await app.client().post('/api/auth/login', {
      email: account.payload.email, password: 'FelLosenord12345',
    });
    check(`fel försök ${index + 1} nekas`, failed.status === 401, String(failed.status));
  }

  const db = app.openDb();
  let keys = [];
  try {
    keys = db.prepare("SELECT key FROM rate_limits WHERE key LIKE 'login:%'").all().map((row) => row.key);
  } finally {
    db.close();
  }
  check('inga login:email-rader skrivs', keys.every((key) => !key.startsWith('login:email:')), JSON.stringify(keys));
  check('kontoräknaren login:fail skrevs',
    keys.some((key) => key.startsWith('login:fail:')), JSON.stringify(keys));
  check('adressräknarna skrevs',
    keys.some((key) => key.startsWith('login:ip:')) && keys.some((key) => key.startsWith('login:ip-hard:')),
    JSON.stringify(keys));

  const correct = await app.client().post('/api/auth/login', {
    email: account.payload.email, password: PASSWORD,
  });
  check('rätt lösenord fungerar efter felen', correct.status === 200, String(correct.status));

  const afterDb = app.openDb();
  let after = [];
  try {
    after = afterDb.prepare("SELECT key FROM rate_limits WHERE key LIKE 'login:fail:%'").all().map((row) => row.key);
  } finally {
    afterDb.close();
  }
  check('rätt lösenord nollställer den aktiva kontoräknaren', after.length === 0, JSON.stringify(after));
} finally {
  await app.stop();
}

process.exit(summary());
