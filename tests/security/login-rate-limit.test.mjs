// H3.6.63: login-rate limit tillsammans med scrypt-kön.
//
// Kontrollerar att kontospärren slår till efter fem misslyckade försök, att
// känd och okänd adress behandlas lika, att en reset häver spärren och att ett
// 503 från en full scrypt-kö inte räknas som ett misslyckat lösenordsförsök.
import http from 'node:http';
import crypto from 'node:crypto';

import { check, summary, startServer } from '../support/server-harness.mjs';

const agent = new http.Agent({ keepAlive: false, maxSockets: 80 });

function postJson(port, path, body) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = http.request({
      host: '127.0.0.1', port, path, method: 'POST', agent,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        'X-Requested-With': 'studyreward',
      },
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', reject);
    req.end(payload);
  });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

try {
  const server = await startServer({ label: 'login-limit' });
  try {
    const registered = await server.register({ email: 'limit-known@example.test', password: 'Password12345' });
    check('testkontot skapades', registered.result.status === 201, registered.result.text);

    // Jämför känd och okänd adress innan någon spärr hunnit slå till.
    const knownFirst = await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'WrongPassword0',
    });
    const unknownFirst = await postJson(server.port, '/api/auth/login', {
      email: 'limit-unknown@example.test', password: 'WrongPassword0',
    });
    check('känd och okänd adress har identiskt 401-svar',
      knownFirst.status === 401 && unknownFirst.status === 401 && knownFirst.body === unknownFirst.body,
      `${knownFirst.status}/${unknownFirst.status}`);

    const wrongStatuses = [];
    for (let i = 1; i < 5; i += 1) {
      wrongStatuses.push((await postJson(server.port, '/api/auth/login', {
        email: 'limit-known@example.test', password: `WrongPassword${i}`,
      })).status);
    }
    wrongStatuses.push((await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'WrongPassword5',
    })).status);
    check('fem felaktiga försök ger 401 och det sjätte 429',
      wrongStatuses.slice(0, 4).every((status) => status === 401) && wrongStatuses[4] === 429,
      JSON.stringify(wrongStatuses));

    const blocked = await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'Password12345',
    });
    check('rätt lösenord är också spärrat medan kontospärren gäller', blocked.status === 429);
    check('429-svaret har Retry-After', Number(blocked.headers['retry-after']) > 0, String(blocked.headers['retry-after']));

    const unknownStatuses = [];
    for (let i = 1; i < 6; i += 1) {
      unknownStatuses.push((await postJson(server.port, '/api/auth/login', {
        email: 'limit-unknown@example.test', password: `WrongPassword${i}`,
      })).status);
    }
    check('okänd adress får samma 401/429-mönster',
      unknownStatuses.slice(0, 4).every((status) => status === 401) && unknownStatuses[4] === 429,
      JSON.stringify(unknownStatuses));

    // En reset ska häva inloggningsspärren och ogiltigförklara gamla sessioner.
    const db = server.openDb();
    const target = db.prepare('SELECT id FROM users WHERE email = ?').get('limit-known@example.test');
    const token = crypto.randomBytes(32).toString('hex');
    db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
      VALUES (?, ?, 'reset', ?, ?, ?)`).run(crypto.randomUUID(), target.id,
      crypto.createHash('sha256').update(token).digest('hex'),
      new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString());
    db.close();

    const reset = await postJson(server.port, '/api/auth/reset', { token, password: 'ResetLösenord98765' });
    check('reset lyckas', reset.status === 200, reset.body.slice(0, 100));
    const afterReset = await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'ResetLösenord98765',
    });
    check('reset häver inloggningsspärren', afterReset.status === 200, afterReset.body.slice(0, 100));

    // Köavvisning ska inte räknas som ett misslyckat lösenordsförsök.
    const second = await server.register({ email: 'limit-queue@example.test', password: 'Password12345' });
    check('det andra testkontot skapades', second.result.status === 201, second.result.text);
    const saturating = Array.from({ length: 30 }, () => postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'ResetLösenord98765',
    }));
    await sleep(50);
    const during = await postJson(server.port, '/api/auth/login', {
      email: 'limit-queue@example.test', password: 'WrongDuringQueue1',
    });
    await Promise.all(saturating);
    check('ett försök under full kö får 503', during.status === 503, `${during.status} ${during.body.slice(0, 80)}`);

    const afterQueue = [];
    for (let i = 0; i < 6; i += 1) {
      afterQueue.push((await postJson(server.port, '/api/auth/login', {
        email: 'limit-queue@example.test', password: `WrongAfterQueue${i}`,
      })).status);
    }
    check('503-försöket räknades inte i kontospärren',
      afterQueue.slice(0, 5).every((status) => status === 401) && afterQueue[5] === 429,
      JSON.stringify(afterQueue));
  } finally {
    await server.stop();
  }
} finally {
  agent.destroy();
}

process.exit(summary());
