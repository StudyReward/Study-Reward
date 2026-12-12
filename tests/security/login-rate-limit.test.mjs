// H3.6.63, uppdaterad i H3.7.12 (M-1): login-gränser tillsammans med scrypt-kön.
//
// Den gamla kontospärren (fem fel → 15 minuter) är borttagen eftersom en
// angripare kunde låsa ute en riktig användare. Här prövas i stället:
//   • känd och okänd adress behandlas lika,
//   • fem fel ger 401, aldrig 429,
//   • rätt lösenord fungerar direkt efter felen,
//   • en reset nollställer felräknaren,
//   • ett 503 från en full scrypt-kö räknas inte som ett fel.
//
// Själva trappstegsfördröjningen prövas i tests/security/login-lockout.test.mjs.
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
const failureKey = (email) => `login:fail:${crypto.createHash('sha256')
  .update(email.toLowerCase()).digest('hex').slice(0, 32)}`;
const failureCount = (server, email) => {
  const db = server.openDb();
  try {
    return Number(db.prepare('SELECT count FROM rate_limits WHERE key = ?')
      .get(failureKey(email))?.count ?? 0);
  } finally {
    db.close();
  }
};

try {
  const server = await startServer({ label: 'login-limit' });
  try {
    const registered = await server.register({ email: 'limit-known@example.test', password: 'Password12345' });
    check('testkontot skapades', registered.result.status === 201, registered.result.text);

    // Jämför känd och okänd adress innan något annat har hänt.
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
    for (let i = 1; i <= 5; i += 1) {
      wrongStatuses.push((await postJson(server.port, '/api/auth/login', {
        email: 'limit-known@example.test', password: `WrongPassword${i}`,
      })).status);
    }
    check('fem felaktiga försök ger 401, aldrig 429',
      wrongStatuses.every((status) => status === 401), JSON.stringify(wrongStatuses));
    check('fem fel räknas i kontots felräknare',
      failureCount(server, 'limit-known@example.test') === 6,
      `räknare ${failureCount(server, 'limit-known@example.test')} (ett fel gjordes före loopen)`);

    const correct = await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'Password12345',
    });
    check('rätt lösenord fungerar direkt efter fem fel', correct.status === 200, correct.body.slice(0, 100));
    check('rätt lösenord nollställer felräknaren',
      failureCount(server, 'limit-known@example.test') === 0,
      String(failureCount(server, 'limit-known@example.test')));

    const unknownStatuses = [];
    for (let i = 1; i <= 6; i += 1) {
      unknownStatuses.push((await postJson(server.port, '/api/auth/login', {
        email: 'limit-unknown@example.test', password: `WrongPassword${i}`,
      })).status);
    }
    check('okänd adress får samma 401-mönster utan spärr',
      unknownStatuses.every((status) => status === 401), JSON.stringify(unknownStatuses));

    // En reset ska nollställa felräknaren och ogiltigförklara gamla sessioner.
    const db = server.openDb();
    const target = db.prepare('SELECT id FROM users WHERE email = ?').get('limit-known@example.test');
    const token = crypto.randomBytes(32).toString('hex');
    db.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
      VALUES (?, ?, 'reset', ?, ?, ?)`).run(crypto.randomUUID(), target.id,
      crypto.createHash('sha256').update(token).digest('hex'),
      new Date(Date.now() + 60 * 60_000).toISOString(), new Date().toISOString());
    db.close();

    await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'WrongBeforeReset',
    });
    const reset = await postJson(server.port, '/api/auth/reset', { token, password: 'ResetLösenord98765' });
    check('reset lyckas', reset.status === 200, reset.body.slice(0, 100));
    check('reset nollställer felräknaren',
      failureCount(server, 'limit-known@example.test') === 0,
      String(failureCount(server, 'limit-known@example.test')));
    const afterReset = await postJson(server.port, '/api/auth/login', {
      email: 'limit-known@example.test', password: 'ResetLösenord98765',
    });
    check('inloggning fungerar efter reset', afterReset.status === 200, afterReset.body.slice(0, 100));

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
    // Ett 503 från en full kö får aldrig öka räknaren. På en långsam värd kan
    // något av de sex efterföljande försöken få 503; då ska räknaren spegla
    // antalet 401, inte antalet anrop.
    check('503 räknades inte som ett fel',
      failureCount(server, 'limit-queue@example.test')
        === afterQueue.filter((status) => status === 401).length,
      `${JSON.stringify(afterQueue)} räknare ${failureCount(server, 'limit-queue@example.test')}`);
  } finally {
    await server.stop();
  }
} finally {
  agent.destroy();
}

process.exit(summary());
