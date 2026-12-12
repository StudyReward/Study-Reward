// H3.6.97: två samtidiga identiska uppladdningar.
//
// Den billiga dubblettkontrollen ligger utanför transaktionen. Två identiska
// filer som skickas samtidigt kan därför båda passera den; då är det
// UNIQUE(user_id, name, size) som avgör. Svaret ska vara 409 DUPLICATE, aldrig
// ett 500, och exakt en rad och en fil ska finnas kvar.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary, startServer } from '../support/server-harness.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-upload-dup-'));
const PASSWORD = 'Password12345';
const TEXT = Buffer.from('Kapitel 1: Fotosyntes\n\nVäxten använder ljus, vatten och koldioxid.\n').toString('base64');

let server = null;
try {
  server = await startServer({
    label: 'upload-duplicate',
    dataDir: path.join(WORK, 'data'),
    cleanup: false,
  });

  let cookie = '';
  const post = async (urlPath, body) => {
    const response = await fetch(`${server.base}${urlPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body: JSON.stringify(body),
    });
    const text = await response.text();
    const setCookie = response.headers.get('set-cookie') || '';
    const match = /sr_session=([^;]+)/.exec(setCookie);
    if (match) cookie = `sr_session=${match[1]}`;
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
    return { status: response.status, body: parsed, text };
  };

  const registration = await post('/api/auth/register', {
    email: `dup-${crypto.randomUUID()}@example.test`,
    password: PASSWORD,
    name: 'Dup',
    accountType: 'parent',
  });
  check('testkontot skapades', registration.status === 201, registration.text.slice(0, 120));

  const payload = { name: 'samma-fil.txt', mime: 'text/plain', data: TEXT };

  const sequentialFirst = await post('/api/uploads', payload);
  check('första uppladdningen lyckas', sequentialFirst.status === 201,
    `${sequentialFirst.status} ${sequentialFirst.text.slice(0, 120)}`);
  const sequentialSecond = await post('/api/uploads', payload);
  check('samma fil igen ger 409 DUPLICATE',
    sequentialSecond.status === 409 && sequentialSecond.body?.error?.code === 'DUPLICATE',
    `${sequentialSecond.status} ${sequentialSecond.text.slice(0, 120)}`);

  // Två samtidiga, identiska uppladdningar med ett nytt namn.
  const concurrentPayload = { name: 'kapplopning.txt', mime: 'text/plain', data: TEXT };
  const concurrent = await Promise.all([
    post('/api/uploads', concurrentPayload),
    post('/api/uploads', concurrentPayload),
  ]);
  const statuses = concurrent.map((entry) => entry.status).sort();
  check('samtidiga identiska uppladdningar ger 201 + 409, aldrig 500',
    statuses[0] === 201 && statuses[1] === 409,
    JSON.stringify(statuses));
  check('avvisningen är ett klientfel med kod DUPLICATE',
    concurrent.every((entry) => entry.status === 201
      || (entry.status === 409 && entry.body?.error?.code === 'DUPLICATE')),
    JSON.stringify(concurrent.map((entry) => entry.body?.error?.code)));

  const db = server.openDb();
  const rows = db.prepare("SELECT COUNT(*) AS n FROM uploads WHERE name = 'kapplopning.txt'").get().n;
  check('exakt en rad sparades för det samtidiga paret', rows === 1, String(rows));
  const stored = db.prepare("SELECT file_path FROM uploads WHERE name = 'kapplopning.txt'").get();
  const file = path.join(WORK, 'data', 'uploads', stored?.file_path ?? '');
  check('filen finns på sin plats', Boolean(stored) && fs.existsSync(file), String(file));
  const tempFiles = (() => {
    try {
      return fs.readdirSync(path.dirname(file)).filter((name) => name.endsWith('.part'));
    } catch {
      return [];
    }
  })();
  check('ingen tempfil lämnades kvar', tempFiles.length === 0, JSON.stringify(tempFiles));
  check('databasen är hel', db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok'
    && db.prepare('PRAGMA foreign_key_check').all().length === 0);
  db.close();

  const list = await fetch(`${server.base}/api/uploads`, { headers: { Cookie: cookie } });
  const listBody = await list.json();
  check('båda filnamnen listas en gång var',
    (listBody.uploads || []).filter((item) => item.name === 'samma-fil.txt').length === 1
    && (listBody.uploads || []).filter((item) => item.name === 'kapplopning.txt').length === 1,
    JSON.stringify((listBody.uploads || []).map((item) => item.name)));
} finally {
  if (server && server.alive()) await server.stop();
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
