#!/usr/bin/env node
// Regressionstest för L1: schema_vakten verifierar indexens namn, tabell och
// kolumner i rätt ordning – inte bara att ett namn finns någonstans.
//   * ett saknat index återskapas med rätt definition,
//   * ett indexnamn som används av en annan tabell godtas inte; rätt index
//     skapas under ett bestämt reservnamn,
//   * ett index med fel kolumner på rätt tabell godtas inte heller,
//   * schema_version 3 skrivs först när schemat är verifierat; går indexen
//     inte att återskapa stoppas starten utan att versionen skrivs.
// Allt körs mot tillfälliga databaser i TMPDIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { randomBytes, scryptSync } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const EMAIL = 'index@example.test';
const USER_ID = 'index-user';
const ts = new Date(Date.now() - 86_400_000).toISOString();

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(PASSWORD, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString('hex');
const PASSWORD_HASH = `scrypt$16384$8$1$${salt}$${hash}`;

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-index-'));

/** En äldre databas med det schema som fanns före learner-gränsen. */
function createLegacyDb(targetDataDir) {
  fs.mkdirSync(targetDataDir, { recursive: true });
  const legacy = new DatabaseSync(path.join(targetDataDir, 'studyreward.db'));
  legacy.exec(`
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TEXT NOT NULL
);
CREATE TABLE progress (
  user_id TEXT NOT NULL,
  area_key TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  selected_at TEXT NOT NULL,
  PRIMARY KEY (user_id, area_key)
);
CREATE TABLE theory_progress (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  lesson_key TEXT NOT NULL,
  language_id TEXT NOT NULL,
  level_id TEXT,
  correct INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  updated_at TEXT NOT NULL,
  UNIQUE(user_id, lesson_key)
);
CREATE TABLE chat_messages (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  area_key TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE study_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  area_key TEXT,
  subject_id TEXT,
  started_at TEXT NOT NULL,
  ended_at TEXT,
  seconds INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  points_awarded INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE study_plans (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  goal TEXT,
  minutes_per_day INTEGER NOT NULL DEFAULT 30,
  days_per_week INTEGER NOT NULL DEFAULT 5,
  next_exam_date TEXT,
  plan TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'regel',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
`);
  legacy.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(USER_ID, EMAIL, PASSWORD_HASH, 'Index Elev', 'user', ts);
  legacy.prepare('INSERT INTO progress (user_id, area_key, subject_id, selected_at) VALUES (?, ?, ?, ?)')
    .run(USER_ID, 'grund:g5:matematik:tal', 'matematik', ts);
  legacy.close();
}

const indexPath = (targetDataDir) => path.join(targetDataDir, 'studyreward.db');

const direct = (targetDataDir, sql) => {
  const handle = new DatabaseSync(indexPath(targetDataDir));
  try { handle.exec(sql); } finally { handle.close(); }
};

/** Alla index på en tabell med sina kolumner i ordning. */
const indexesOn = (handle, table) => handle.prepare(`PRAGMA index_list(${table})`).all()
  .map((index) => ({
    name: index.name,
    columns: handle.prepare(`PRAGMA index_info(${index.name})`).all()
      .sort((a, b) => a.seqno - b.seqno).map((c) => c.name),
  }));

const hasIndex = (handle, table, columns) => indexesOn(handle, table)
  .some((index) => index.columns.join(',') === columns.join(','));

/** Ett index som är fullständigt, stigande och BINARY-kollationerat. */
const exactIndex = (handle, table, columns) => handle.prepare(`PRAGMA index_list(${table})`).all()
  .filter((index) => !index.partial)
  .map((index) => ({
    columns: handle.prepare(`PRAGMA index_info(${index.name})`).all()
      .sort((a, b) => a.seqno - b.seqno).map((column) => column.name),
    details: handle.prepare(`PRAGMA index_xinfo(${index.name})`).all().filter((column) => column.key),
  }))
  .some((index) => index.columns.join(',') === columns.join(',')
    && index.details.every((column) => !column.desc
      && String(column.coll || 'BINARY').toUpperCase() === 'BINARY'));

const versionOf = (handle) => handle
  .prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value ?? null;

/** Startar servern och förväntar sig att den avvisar databasen. */
async function startExpectingFailure(targetDataDir) {
  const port = await freePort();
  const env = {
    ...process.env,
    NODE_ENV: 'test',
    DATA_DIR: targetDataDir,
    PORT: String(port),
    HOST: '127.0.0.1',
    COOKIE_SECURE: '0',
  };
  for (const key of ['APP_ORIGIN', 'APP_ORIGINS', 'TRUST_PROXY', 'STRIPE_SECRET_KEY',
    'STRIPE_WEBHOOK_SECRET', 'REQUIRE_EMAIL_VERIFICATION']) delete env[key];
  const child = spawn(process.execPath, ['server/index.mjs'], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });
  const code = await new Promise((resolve) => {
    const timer = setTimeout(() => { child.kill('SIGKILL'); resolve('timeout'); }, 15_000);
    child.on('exit', (exitCode) => { clearTimeout(timer); resolve(exitCode); });
  });
  return { code, log };
}

let running = null;
try {
  // --------------------------------------------------- saknat index återskapas
  const dataDir = path.join(dir, 'data');
  createLegacyDb(dataDir);
  running = await startServer({ label: 'index-1', dataDir, cleanup: false });
  check('servern migrerar den äldre databasen', (await fetch(`${running.base}/api/health`)).ok);
  await running.stop();
  running = null;

  direct(dataDir, 'DROP INDEX idx_progress_learner; DROP INDEX idx_theory_learner;');

  running = await startServer({ label: 'index-2', dataDir, cleanup: false });
  check('servern startar efter att index saknats', (await fetch(`${running.base}/api/health`)).ok);
  let handle = running.openDb();
  check('det saknade progress-indexet återskapas med rätt kolumner',
    hasIndex(handle, 'progress', ['learner_kind', 'learner_id']),
    JSON.stringify(indexesOn(handle, 'progress')));
  check('det saknade theory-indexet återskapas med rätt kolumner',
    hasIndex(handle, 'theory_progress', ['learner_kind', 'learner_id', 'lesson_key']),
    JSON.stringify(indexesOn(handle, 'theory_progress')));
  check('schema_version är 5 efter den verifierade migreringen', versionOf(handle) === '5', versionOf(handle));
  handle.close();
  await running.stop();
  running = null;

  // ----------------------------- indexnamn som används av en annan tabell
  direct(dataDir, 'DROP INDEX idx_theory_learner; CREATE INDEX idx_theory_learner ON users(email);');

  running = await startServer({ label: 'index-3', dataDir, cleanup: false });
  check('servern startar när ett indexnamn är upptaget', (await fetch(`${running.base}/api/health`)).ok);
  handle = running.openDb();
  check('rätt theory-index finns trots namnkollisionen',
    hasIndex(handle, 'theory_progress', ['learner_kind', 'learner_id', 'lesson_key']),
    JSON.stringify(indexesOn(handle, 'theory_progress')));
  check('det felaktiga indexet på users finns kvar orört',
    hasIndex(handle, 'users', ['email']), JSON.stringify(indexesOn(handle, 'users')));
  check('schema_version är 5 först efter den verifierade kontrollen', versionOf(handle) === '5', versionOf(handle));
  handle.close();
  check('loggen förklarar namnkollisionen', /används redan av tabellen users/.test(running.log()), running.log());
  await running.stop();
  running = null;

  // --------------------------------------- index med fel kolumner på rätt tabell
  direct(dataDir, 'DROP INDEX idx_progress_learner; CREATE INDEX idx_progress_learner ON progress(user_id);');

  running = await startServer({ label: 'index-4', dataDir, cleanup: false });
  check('servern startar när ett index har fel kolumner', (await fetch(`${running.base}/api/health`)).ok);
  handle = running.openDb();
  check('rätt progress-index finns trots fel kolumner i det gamla',
    hasIndex(handle, 'progress', ['learner_kind', 'learner_id']),
    JSON.stringify(indexesOn(handle, 'progress')));
  check('schema_version är 5 även efter kolumnfelet', versionOf(handle) === '5', versionOf(handle));
  handle.close();
  check('loggen förklarar kolumnfelet', /har kolumnerna/.test(running.log()), running.log());
  await running.stop();
  running = null;

  // ------------------------------- båda namnen upptagna: starten ska stoppas
  const blockedDir = path.join(dir, 'blocked', 'data');
  createLegacyDb(blockedDir);
  direct(blockedDir, 'CREATE INDEX idx_theory_learner ON users(email); CREATE INDEX idx_theory_learner__alt ON users(email);');
  const failed = await startExpectingFailure(blockedDir);
  check('starten stoppas när rätt index inte kan skapas',
    failed.code !== 0 && failed.code !== 'timeout', String(failed.code));
  check('felet förklarar att båda indexnamnen är upptagna',
    /både idx_theory_learner och idx_theory_learner__alt/.test(failed.log), failed.log);
  {
    const blocked = new DatabaseSync(indexPath(blockedDir), { readOnly: true });
    const hasMeta = blocked.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE name = 'schema_meta'").get().n > 0;
    const version = hasMeta
      ? blocked.prepare("SELECT COUNT(*) AS n FROM schema_meta WHERE key = 'schema_version'").get().n
      : 0;
    check('schema_version skrivs inte för en databas som inte verifierats', version === 0, String(version));
    check('den avvisade databasen har kvar sina rader',
      blocked.prepare('SELECT COUNT(*) AS n FROM progress').get().n === 1);
    blocked.close();
  }
  // ------------------- partiellt index, DESC och kollation godkänns inte
  // Ett index får inte godkännas bara för att namn, tabell och kolumner stämmer.
  // Vakten ska se skillnad på ett partiellt index (WHERE), fallande sortering
  // och en annan kollation, och skapa ett korrekt index i stället.
  const shapeDir = path.join(dir, 'indexform', 'data');
  createLegacyDb(shapeDir);
  running = await startServer({ label: 'index-form-1', dataDir: shapeDir, cleanup: false });
  await running.stop();
  running = null;
  direct(shapeDir, "DROP INDEX idx_progress_learner; CREATE INDEX idx_progress_learner ON progress(learner_kind, learner_id) WHERE learner_kind = 'user';");
  direct(shapeDir, 'DROP INDEX idx_theory_learner; CREATE INDEX idx_theory_learner ON theory_progress(learner_kind, learner_id DESC, lesson_key);');
  direct(shapeDir, 'DROP INDEX idx_attempt_learner; CREATE INDEX idx_attempt_learner ON question_attempts(learner_kind COLLATE NOCASE, learner_id, created_at);');

  running = await startServer({ label: 'index-form-2', dataDir: shapeDir, cleanup: false });
  check('servern startar när indexen har fel form', (await fetch(`${running.base}/api/health`)).ok);
  handle = running.openDb();
  check('ett partiellt index ersätts av ett fullständigt index',
    exactIndex(handle, 'progress', ['learner_kind', 'learner_id']),
    JSON.stringify(indexesOn(handle, 'progress')));
  check('ett DESC-index ersätts av ett stigande index',
    exactIndex(handle, 'theory_progress', ['learner_kind', 'learner_id', 'lesson_key']),
    JSON.stringify(indexesOn(handle, 'theory_progress')));
  check('ett index med annan kollation ersätts av ett BINARY-index',
    exactIndex(handle, 'question_attempts', ['learner_kind', 'learner_id', 'created_at']),
    JSON.stringify(indexesOn(handle, 'question_attempts')));
  handle.close();
  check('loggen förklarar det partiella indexet', /partiellt/.test(running.log()), running.log());
  check('loggen förklarar den fallande sorteringen', /fallande sortering/.test(running.log()), running.log());
  check('loggen förklarar kollationen', /kollationen NOCASE/.test(running.log()), running.log());
  await running.stop();
  running = null;

  {
    const before = new DatabaseSync(indexPath(shapeDir), { readOnly: true });
    const beforeCount = before.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'index' AND name LIKE 'idx_%'").get().n;
    before.close();
    running = await startServer({ label: 'index-form-3', dataDir: shapeDir, cleanup: false });
    check('servern startar om med de återskapade indexen', (await fetch(`${running.base}/api/health`)).ok);
    await running.stop();
    running = null;
    const after = new DatabaseSync(indexPath(shapeDir), { readOnly: true });
    const afterCount = after.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'index' AND name LIKE 'idx_%'").get().n;
    after.close();
    check('omstarten är idempotent och skapar inga fler index',
      afterCount === beforeCount, `${beforeCount} → ${afterCount}`);
  }

  // --------------------------- en spärr med rätt namn på fel tabell
  // CREATE TRIGGER IF NOT EXISTS tiger när namnet redan finns. Starten måste
  // därför verifiera namn, tabell och innehåll – och stoppa hellre än att köra
  // utan skydd.
  const collisionDir = path.join(dir, 'triggerkollision', 'data');
  createLegacyDb(collisionDir);
  direct(collisionDir, "CREATE TRIGGER guard_chat_messages_insert BEFORE INSERT ON users BEGIN SELECT RAISE(ABORT, 'annat'); END");
  const collision = await startExpectingFailure(collisionDir);
  check('starten stoppas när en spärr har hamnat på fel tabell',
    collision.code !== 0 && collision.code !== 'timeout', String(collision.code));
  check('felet namnger triggern och dess tabell',
    /guard_chat_messages_insert tillhör tabellen users i stället för chat_messages/.test(collision.log),
    collision.log);
  {
    const blocked = new DatabaseSync(indexPath(collisionDir), { readOnly: true });
    const hasMeta = blocked.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE name = 'schema_meta'").get().n > 0;
    const version = hasMeta
      ? blocked.prepare("SELECT COUNT(*) AS n FROM schema_meta WHERE key = 'schema_version'").get().n
      : 0;
    check('en stoppad start skriver ingen schema_version', version === 0, String(version));
    blocked.close();
  }

  // ------------------------------- en spärr med rätt namn men fel innehåll
  const alteredDir = path.join(dir, 'triggerfel', 'data');
  createLegacyDb(alteredDir);
  running = await startServer({ label: 'trigger-1', dataDir: alteredDir, cleanup: false });
  await running.stop();
  running = null;
  direct(alteredDir, "DROP TRIGGER guard_study_plans_update; CREATE TRIGGER guard_study_plans_update BEFORE UPDATE OF learner_kind, learner_id ON study_plans WHEN NEW.learner_kind = 'child' BEGIN SELECT 1; END");
  const altered = await startExpectingFailure(alteredDir);
  check('starten stoppas när en spärr har fel innehåll',
    altered.code !== 0 && altered.code !== 'timeout', String(altered.code));
  check('felet förklarar att spärren inte är den förväntade',
    /guard_study_plans_update på study_plans har inte den förväntade spärren/.test(altered.log),
    altered.log);

  // ----------------------------- alla förväntade spärrar finns på rätt tabell
  const okDir = path.join(dir, 'trigger-ok', 'data');
  createLegacyDb(okDir);
  running = await startServer({ label: 'trigger-ok', dataDir: okDir, cleanup: false });
  handle = running.openDb();
  const guards = handle.prepare("SELECT name, tbl_name FROM sqlite_master WHERE type = 'trigger' AND name LIKE 'guard_%'").all();
  check('alla 18 learnerspärrar finns på rätt tabell', guards.length === 18
    && guards.every((guard) => guard.name === `guard_${guard.tbl_name}_insert`
      || guard.name === `guard_${guard.tbl_name}_update`), JSON.stringify(guards));
  handle.close();
  await running.stop();
  running = null;
} finally {
  if (running) await running.stop();
  fs.rmSync(dir, { recursive: true, force: true });
}

process.exit(summary() ? 1 : 0);
