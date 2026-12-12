#!/usr/bin/env node
// H3.6.97: regressionstest för premiumkoder, engångstoken och datamodellen.
//
// Täcker:
//   * premiumkoden genereras av CSPRNG med 80 bitars entropi (tidigare 40),
//   * koden lagras även som SHA-256 (code_hash) och slås upp på hashen,
//   * gamla klartextrader utan hash fungerar och uppgraderas vid första
//     lyckade inlösen; en kod kan bara användas en gång,
//   * städningen av auth_tokens tar bort utgångna token i begränsade batchar
//     och lämnar giltiga och nyligen använda token kvar,
//   * payment_disputes har foreign key till users med ON DELETE SET NULL,
//   * auth_tokens har CHECK på purpose,
//   * databasen är hel och alla foreign keys stämmer.
//
// Allt körs mot tillfälliga kataloger under TMPDIR. Ingen produktionsdata och
// inga externa tjänster används.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary, startServer } from '../support/server-harness.mjs';

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-premium-db-'));
const nowIso = () => new Date().toISOString();
const insertUser = (db, email) => {
  const id = crypto.randomUUID();
  db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at)
    VALUES (?, ?, 'scrypt$test', ?, 'student', ?)`).run(id, email, email.split('@')[0], nowIso());
  return id;
};

let app = null;
try {
  // ------------------------------------------------- schema på en färsk DB
  app = await startServer({ label: 'premium-schemaDb', dataDir: path.join(ROOT, 'server'), cleanup: false });
  const schemaDb = app.openDb();
  try {
    const columns = schemaDb.prepare('PRAGMA table_info(premium_codes)').all().map((c) => c.name);
    check('premium_codes har kolumnen code_hash', columns.includes('code_hash'), columns.join(','));
    // H3.6.98: en ny databas har aldrig klartextkolumnen.
    check('en ny databas saknar klartextkolumnen code', !columns.includes('code'), columns.join(','));
    const premiumSql = schemaDb.prepare(
      "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'premium_codes'",
    ).get()?.sql ?? '';
    check('premium_codes har CHECK mot 64 hextecken',
      /CHECK\s*\(/i.test(premiumSql) && /length\(code\s*_hash\)\s*=\s*64/i.test(premiumSql), premiumSql.slice(0, 240));

    const hashIndex = schemaDb.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_premium_codes_hash'",
    ).get();
    check('code_hash har ett unikt index', Boolean(hashIndex));

    const disputeKeys = schemaDb.prepare('PRAGMA foreign_key_list(payment_disputes)').all();
    check('payment_disputes.user_id pekar på users med ON DELETE SET NULL',
      disputeKeys.some((row) => row.from === 'user_id' && row.table === 'users'
        && String(row.on_delete).toUpperCase() === 'SET NULL'), JSON.stringify(disputeKeys));

    const tokenSql = schemaDb.prepare(
      "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'auth_tokens'",
    ).get()?.sql ?? '';
    check('auth_tokens har CHECK på purpose', /CHECK\s*\(\s*purpose\b/i.test(tokenSql), tokenSql.slice(0, 200));

    let rejectedUnknownPurpose = false;
    try {
      schemaDb.prepare(`INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at)
        VALUES (?, ?, 'bogus', ?, ?, ?)`).run(crypto.randomUUID(), insertUser(schemaDb, 'check@example.test'),
        crypto.randomBytes(32).toString('hex'), new Date(Date.now() + 60_000).toISOString(), nowIso());
    } catch {
      rejectedUnknownPurpose = true;
    }
    check('ett okänt purpose avvisas av CHECK', rejectedUnknownPurpose);

    let rejectedOrphanDispute = false;
    try {
      schemaDb.prepare(`INSERT INTO payment_disputes (dispute_id, user_id, status, created_at, updated_at)
        VALUES ('dp_orphan', 'saknas-verkligen', 'lost', ?, ?)`).run(nowIso(), nowIso());
    } catch {
      rejectedOrphanDispute = true;
    }
    check('en tvist med okänt konto avvisas av foreign key', rejectedOrphanDispute);

    // En tvist som hör till ett konto anonymiseras när kontot raderas i stället
    // för att raderas eller blockera raderingen.
    const disputeUser = insertUser(schemaDb, 'dispute@example.test');
    schemaDb.prepare(`INSERT INTO payment_disputes (dispute_id, user_id, status, created_at, updated_at)
      VALUES ('dp_ok', ?, 'lost', ?, ?)`).run(disputeUser, nowIso(), nowIso());
    schemaDb.prepare('DELETE FROM users WHERE id = ?').run(disputeUser);
    const disputeRow = schemaDb.prepare('SELECT user_id FROM payment_disputes WHERE dispute_id = ?').get('dp_ok');
    check('tvisten bevaras med user_id NULL när kontot raderas', disputeRow?.user_id === null,
      JSON.stringify(disputeRow));
  } finally {
    schemaDb.close();
  }
  await app.stop();
  app = null;

  // Migreringen måste vara idempotent: en omstart på samma datakatalog får
  // varken bygga om tabellerna igen eller tappa en constraint.
  app = await startServer({ label: 'premium-db-2', dataDir: path.join(ROOT, 'server'), cleanup: false });
  const again = app.openDb();
  try {
    const fk = again.prepare('PRAGMA foreign_key_list(payment_disputes)').all()
      .filter((row) => row.from === 'user_id');
    const tokenSql = again.prepare(
      "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'auth_tokens'",
    ).get()?.sql ?? '';
    check('omstart behåller exakt en foreign key för tvister', fk.length === 1, JSON.stringify(fk));
    check('omstart behåller CHECK på purpose', /CHECK\s*\(\s*purpose\b/i.test(tokenSql));
    check('omstart lämnar databasen hel',
      again.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok');
  } finally {
    again.close();
  }
  await app.stop();
  app = null;

  // ------------------------------- generator, inlösen och städning (direkt)
  // Modulerna öppnar databasen vid import. DATA_DIR sätts därför innan den
  // dynamiska importen, så att testet aldrig kan röra projektets data/.
  process.env.NODE_ENV = 'test';
  process.env.DATA_DIR = path.join(ROOT, 'direct');
  process.env.APP_ORIGIN = 'http://localhost:3000';
  const plans = await import('../../server/plans.mjs');
  const auth = await import('../../server/auth.mjs');
  const { db } = await import('../../server/db.mjs');

  const codes = Array.from({ length: 300 }, () => plans.createPremiumCode('1m'));
  check('koden har formen SRP-XXXX-XXXX-XXXX-XXXX-XXXX',
    codes.every((code) => /^SRP(-[0-9A-F]{4}){5}$/.test(code)), codes[0]);
  check('300 koder är unika', new Set(codes).size === codes.length);
  check('entropin är 80 bitar', plans.PREMIUM_CODE_BITS === 80
    && codes[0].replace(/[^0-9A-F]/g, '').length === 20, `${plans.PREMIUM_CODE_BITS} bitar`);

  // En grov fördelningstest: alla 16 hextecken förekommer och ingen symbol
  // dominerar. Det fångar en trasig generator (t.ex. en räknare), inte krypto.
  const symbols = new Map();
  for (const code of codes) {
    for (const char of code.replace(/[^0-9A-F]/g, '')) symbols.set(char, (symbols.get(char) ?? 0) + 1);
  }
  const counts = [...symbols.values()];
  check('teckenfördelningen ser slumpmässig ut', symbols.size === 16
    && Math.min(...counts) > 0 && Math.max(...counts) / Math.min(...counts) < 1.6,
    JSON.stringify(Object.fromEntries(symbols)));

  const expectedHash = plans.premiumCodeHash(codes[0].toLowerCase());
  const stored = db.prepare('SELECT code_hash FROM premium_codes WHERE code_hash = ?').get(expectedHash);
  check('code_hash är SHA-256 av den normaliserade koden',
    stored?.code_hash === expectedHash && /^[a-f0-9]{64}$/.test(stored.code_hash));
  check('klartexten finns inte i databasen',
    db.prepare('SELECT COUNT(*) AS n FROM premium_codes WHERE code_hash = ?').get(codes[0])?.n === 0);

  const buyer = insertUser(db, 'buyer@example.test');
  const first = plans.redeemPremiumCode(buyer, codes[1].toLowerCase());
  check('en ny kod kan lösas in och skiftläge spelar ingen roll', first.ok === true, JSON.stringify(first));
  const second = plans.redeemPremiumCode(buyer, codes[1]);
  check('samma kod kan bara användas en gång', second.ok === false && second.reason === 'USED',
    JSON.stringify(second));
  const unknown = plans.redeemPremiumCode(buyer, 'SRP-0000-0000-0000-0000-0000');
  check('en okänd kod ger NOT_FOUND', unknown.ok === false && unknown.reason === 'NOT_FOUND');

  // Bakåtkompatibilitet med en äldre databas prövas i
  // tests/security/premium-code-migration.test.mjs: där skapas en riktig
  // klartexttabell innan db.mjs laddas, och migreringen körs på en kopia.
  check('tabellen har ingenting att uppgradera i en ny databas',
    db.prepare('SELECT COUNT(*) AS n FROM premium_codes WHERE code_hash IS NULL').get().n === 0);

  // --------------------------------------------------------- tokenstädning
  const tokenUser = insertUser(db, 'tokens@example.test');
  for (let i = 0; i < 5; i += 1) auth.createAuthToken(tokenUser, 'verify', -5);
  const liveToken = auth.createAuthToken(tokenUser, 'verify', 60);
  const usedToken = auth.createAuthToken(tokenUser, 'reset', 60);
  check('en färsk reset-token kan förbrukas', auth.consumeAuthToken(usedToken, 'reset') === tokenUser);

  const expiredBefore = db.prepare('SELECT COUNT(*) AS n FROM auth_tokens WHERE expires_at <= ?').get(nowIso()).n;
  const batchOne = auth.cleanupExpiredAuthTokens({ batchSize: 2 });
  check('städningen tar högst batchSize rader', batchOne.removed === 2 && batchOne.expired === 2
    && batchOne.limit === 2, JSON.stringify(batchOne));
  const batchTwo = auth.cleanupExpiredAuthTokens({ batchSize: 10 });
  check('nästa anrop tar resten', batchTwo.removed === expiredBefore - 2 && batchTwo.expired === expiredBefore - 2,
    JSON.stringify({ expiredBefore, batchTwo }));
  check('utgångna token finns inte kvar', db.prepare('SELECT COUNT(*) AS n FROM auth_tokens WHERE expires_at <= ?')
    .get(nowIso()).n === 0);
  check('en giltig oanvänd token rörs inte av städningen',
    Boolean(db.prepare('SELECT 1 FROM auth_tokens WHERE token_hash = ?').get(
      crypto.createHash('sha256').update(liveToken).digest('hex'))));
  check('en nyligen använd token sparas inom karenstiden',
    Boolean(db.prepare('SELECT 1 FROM auth_tokens WHERE token_hash = ?').get(
      crypto.createHash('sha256').update(usedToken).digest('hex'))));
  const usedCleanup = auth.cleanupExpiredAuthTokens({ usedRetentionDays: 0 });
  check('använd token äldre än karenstiden tas bort', usedCleanup.used >= 1
    && !db.prepare('SELECT 1 FROM auth_tokens WHERE token_hash = ?').get(
      crypto.createHash('sha256').update(usedToken).digest('hex')), JSON.stringify(usedCleanup));
  check('batchstorleken klampas till ett säkert tak',
    auth.cleanupExpiredAuthTokens({ batchSize: 10_000_000 }).limit === 5000);

  check('databasen är hel efter testerna',
    db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok'
    && db.prepare('PRAGMA foreign_key_check').all().length === 0);
} finally {
  if (app && app.alive()) await app.stop();
  fs.rmSync(ROOT, { recursive: true, force: true });
}

process.exit(summary());
