// H3.6.98 – migrering av premium_codes till enbart hash.
//
// En äldre databas har kolumnen `code` med klartextkoden som primärnyckel.
// Den här modulen backfillar code_hash och bygger om tabellen utan klartext.
// Migreringen körs ALDRIG automatiskt vid serverstart: den är oåterkallelig
// (klartexten finns inte någon annanstans) och kräver ägarens godkännande.
// Använd scripts/migrate-premium-codes.mjs --apply på en kopia först.
//
// Säkerhet:
//  - Klartexten skrivs aldrig ut. Fel och rapporter innehåller bara antal.
//  - Varje rads hash räknas om från klartexten. Finns redan en code_hash som
//    inte stämmer avbryts hela migreringen: en manipulerad rad får inte tystas.
//  - Två rader som ger samma hash avbryter också (kan inte uppstå med det
//    unika indexet, men kontrollen är billig).
//  - Allt sker i en transaktion. Antal rader, foreign_key_check och
//    integrity_check prövas innan COMMIT; ett fel rullar tillbaka allt.
import crypto from 'node:crypto';

export const PREMIUM_CODES_HASH_ONLY_TABLE = `CREATE TABLE premium_codes_hash_only (
  code_hash TEXT PRIMARY KEY,
  plan_id TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL,
  used_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  used_at TEXT,
  subscription_id TEXT,
  revoked_at TEXT,
  CHECK (length(code_hash) = 64 AND code_hash NOT GLOB '*[^0-9a-f]*')
)`;

/** Samma normalisering som plans.normalizePremiumCode (medvetet duplicerad:
 * migreringen ska kunna köras utan att importera hela appmodulen). */
export function normalizePremiumCodeForMigration(rawCode) {
  return String(rawCode ?? '').trim().toUpperCase();
}

export function premiumCodeHashForMigration(rawCode) {
  return crypto.createHash('sha256')
    .update(normalizePremiumCodeForMigration(rawCode))
    .digest('hex');
}

const columnsOf = (database) =>
  database.prepare('PRAGMA table_info(premium_codes)').all().map((column) => column.name);

/**
 * Hashen för en rad. En rad som skapades av H3.6.98 i ett äldre schema har
 * platshållaren `hash:<code_hash>` i klartextkolumnen – den är inte hemlig och
 * innehåller ingen kod. Andra rader hashas från klartexten och en eventuell
 * sparad hash måste stämma.
 */
function hashForRow(row) {
  const stored = row.code_hash ? String(row.code_hash).toLowerCase() : null;
  if (typeof row.code === 'string' && row.code.startsWith('hash:')) {
    if (stored && row.code === `hash:${stored}`) return { hash: stored, conflict: false };
    return { hash: null, conflict: true };
  }
  const computed = premiumCodeHashForMigration(row.code);
  if (stored && stored !== computed) return { hash: computed, conflict: true };
  return { hash: computed, conflict: false };
}

/**
 * Undersöker databasen utan att ändra något. `state` är 'missing',
 * 'hash-only' eller 'plaintext-present'.
 */
export function planPremiumCodeMigration(database) {
  const tables = database.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'premium_codes'").all();
  if (!tables.length) return { state: 'missing', rows: 0, conflicts: 0, duplicates: 0, missingHash: 0 };
  const columns = columnsOf(database);
  if (!columns.includes('code')) {
    return { state: 'hash-only', rows: database.prepare('SELECT COUNT(*) AS n FROM premium_codes').get().n };
  }
  const rows = database.prepare('SELECT code, code_hash FROM premium_codes').all();
  let conflicts = 0;
  let missingHash = 0;
  let missingCode = 0;
  const seen = new Set();
  let duplicates = 0;
  for (const row of rows) {
    if (row.code === null || row.code === undefined || row.code === '') {
      missingCode += 1;
      continue;
    }
    const { hash, conflict } = hashForRow(row);
    if (row.code_hash === null || row.code_hash === undefined) missingHash += 1;
    if (conflict) conflicts += 1;
    if (hash && seen.has(hash)) duplicates += 1;
    if (hash) seen.add(hash);
  }
  return {
    state: 'plaintext-present',
    rows: rows.length,
    conflicts,
    duplicates,
    missingHash,
    missingCode,
    canApply: conflicts === 0 && duplicates === 0 && missingCode === 0,
  };
}

/**
 * Kör migreringen. Utan `apply: true` returneras bara planen (torrkörning).
 * `database` är en öppen node:sqlite DatabaseSync.
 */
export function migratePremiumCodesToHashOnly({ database, apply = false }) {
  if (!database) throw new TypeError('database krävs.');
  const plan = planPremiumCodeMigration(database);
  if (plan.state !== 'plaintext-present') {
    return { applied: false, ...plan };
  }
  if (!plan.canApply) {
    const error = new Error(
      `migreringen kan inte köras: ${plan.conflicts} rad(er) har en hash som inte stämmer, `
      + `${plan.duplicates} hash-dubblett(er) och ${plan.missingCode} rad(er) saknar kod.`,
    );
    /** @type {Error & { code?: string }} */ (error).code = 'PREMIUM_CODE_MIGRATION_CONFLICT';
    throw error;
  }
  if (!apply) return { applied: false, ...plan };

  let before = 0;

  // secure_delete nollställer sidor som frigörs av DROP TABLE, så att gamla
  // klartextkoder inte ligger kvar i lediga sidor i filen. VACUUM efter COMMIT
  // bygger dessutom om filen utan sådana sidor.
  database.exec('PRAGMA secure_delete = ON');
  database.exec('BEGIN IMMEDIATE');
  try {
    // H3.6.98 (granskning): läsningen och räkningen sker inuti skrivlåset. Låg
    // de före BEGIN IMMEDIATE kunde en kod som skapades i mellanrummet varken
    // kopieras eller räknas, och DROP TABLE skulle då tysta tappa den.
    // H3.7.28: revoked_at finns bara i en databas som har startats med den nya
    // koden. Kolumnen kopieras när den finns, annars sätts NULL (giltig kod).
    const hasRevokedAt = columnsOf(database).includes('revoked_at');
    const rows = database.prepare(`SELECT code, code_hash, plan_id, note, created_at, used_by, used_at, subscription_id${hasRevokedAt ? ', revoked_at' : ''} FROM premium_codes`).all();
    before = Number(database.prepare('SELECT COUNT(*) AS n FROM premium_codes').get()?.n ?? 0);
    database.exec('DROP TABLE IF EXISTS premium_codes_hash_only');
    database.exec(PREMIUM_CODES_HASH_ONLY_TABLE);
    const insert = database.prepare(`INSERT INTO premium_codes_hash_only
      (code_hash, plan_id, note, created_at, used_by, used_at, subscription_id, revoked_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
    for (const row of rows) {
      insert.run(
        hashForRow(row).hash,
        row.plan_id, row.note, row.created_at, row.used_by, row.used_at, row.subscription_id,
        hasRevokedAt ? row.revoked_at : null,
      );
    }
    const copied = Number(database.prepare('SELECT COUNT(*) AS n FROM premium_codes_hash_only').get()?.n ?? 0);
    if (copied !== before) {
      throw new Error(`ombyggnaden tappade rader (${before} → ${copied}).`);
    }
    const foreignKeyProblems = database.prepare('PRAGMA foreign_key_check').all().length;
    if (foreignKeyProblems) {
      throw new Error(`ombyggnaden gav ${foreignKeyProblems} trasiga främmande nycklar.`);
    }
    database.exec('DROP TABLE premium_codes');
    database.exec('ALTER TABLE premium_codes_hash_only RENAME TO premium_codes');
    database.exec('COMMIT');
  } catch (error) {
    try { database.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }

  try {
    database.exec('VACUUM');
    // H3.6.98 (granskning): i WAL-läge ligger de nya sidorna i -wal. Utan en
    // trunkerande checkpoint kan klartexten ligga kvar i huvudfilen (och i
    // -wal) när migreringen redan rapporterat att kolumnen är borta. Kör
    // checkpointen efter VACUUM så att både fil och WAL är omskrivna.
    database.exec('PRAGMA wal_checkpoint(TRUNCATE)');
  } catch (error) {
    // Migreringen är redan committad och korrekt. Ett VACUUM som inte får plats
    // lämnar bara lediga sidor kvar; det ska inte rapporteras som att
    // tabellen är fel. Klartextkolumnen är borta i båda fallen.
    if (process.env.NODE_ENV !== 'test') {
      console.error(`Varning: VACUUM efter migreringen misslyckades: ${/** @type {{ message?: string }} */ (error)?.message}`);
    }
  }
  const integrity = database.prepare('PRAGMA integrity_check').get()?.integrity_check;
  if (integrity !== 'ok') {
    throw new Error(`integritetskontrollen efter migreringen gav "${integrity}".`);
  }
  return {
    applied: true,
    state: 'hash-only',
    rows: before,
    integrity,
    plaintextColumn: columnsOf(database).includes('code'),
  };
}
