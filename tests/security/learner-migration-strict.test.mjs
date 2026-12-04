#!/usr/bin/env node
// Regressionstest för migreringen av learner-tabellerna (M4):
//   * en äldre databas migreras med bevarade radantal och rätt nycklar,
//   * databasschemat verifieras via SQLite PRAGMA (primärnyckel och unika
//     nycklar), inte genom att anta att migreringen lyckades,
//   * relevanta index finns kvar efter ombyggnaden,
//   * blandade learner-rader överlever och behåller sin attribution,
//   * upprepade omstarter är idempotenta,
//   * en halvmigrerad databas nekas vid start och lämnas orörd.
// Allt körs i tillfälliga kataloger; live-databasen rörs aldrig.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { randomBytes, scryptSync } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const EMAIL = 'strikt@example.test';
const USER_ID = 'strikt-user';

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(PASSWORD, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString('hex');
const PASSWORD_HASH = `scrypt$16384$8$1$${salt}$${hash}`;
const ts = new Date(Date.now() - 86_400_000).toISOString();

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-strikt-'));
const dataDir = path.join(dir, 'data');
fs.mkdirSync(dataDir, { recursive: true });

/** Läser en tabells faktiska primärnyckel via PRAGMA. */
const primaryKey = (db, table) => db.prepare(`PRAGMA table_info(${table})`).all()
  .filter((c) => c.pk > 0).sort((a, b) => a.pk - b.pk).map((c) => c.name);
/** Läser unika nycklar (kolumner) via PRAGMA. */
const uniqueKeys = (db, table) => db.prepare(`PRAGMA index_list(${table})`).all()
  .filter((index) => index.unique)
  .map((index) => db.prepare(`PRAGMA index_info(${index.name})`).all()
    .sort((a, b) => a.seqno - b.seqno).map((c) => c.name).join(','));
const indexNames = (db, table) => db.prepare(`PRAGMA index_list(${table})`).all().map((index) => index.name);
const counts = (db, table, where = '', ...params) =>
  db.prepare(`SELECT COUNT(*) AS n FROM ${table} ${where}`).get(...params).n;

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
  const child = spawn(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });
  const code = await new Promise((resolve) => {
    const timer = setTimeout(() => { child.kill('SIGKILL'); resolve('timeout'); }, 15_000);
    child.on('exit', (exitCode) => { clearTimeout(timer); resolve(exitCode); });
  });
  return { code, log };
}

/** Skapar en databas med det gamla schemat (före learner-gränsen). */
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
    .run(USER_ID, EMAIL, PASSWORD_HASH, 'Strikt Elev', 'user', ts);
  const progress = legacy.prepare('INSERT INTO progress (user_id, area_key, subject_id, selected_at) VALUES (?, ?, ?, ?)');
  progress.run(USER_ID, 'grund:g5:matematik:tal', 'matematik', ts);
  progress.run(USER_ID, 'grund:g5:svenska:lasning', 'svenska', ts);
  const theory = legacy.prepare(`INSERT INTO theory_progress (id, user_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  theory.run('t-1', USER_ID, 'sprak:spanska:lektion-1', 'spanska', 'g6', 8, 10, ts, ts);
  theory.run('t-2', USER_ID, 'sprak:spanska:lektion-2', 'spanska', 'g6', 6, 10, null, ts);
  const chat = legacy.prepare('INSERT INTO chat_messages (id, user_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, NULL, ?)');
  chat.run('c-1', USER_ID, 'user', 'GAMMAL FRÅGA', ts);
  chat.run('c-2', USER_ID, 'assistant', 'GAMMALT SVAR', ts);
  const session = legacy.prepare(`INSERT INTO study_sessions (id, user_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)`);
  session.run('s-1', USER_ID, 'grund:g5:matematik:tal', 'matematik', ts, ts, 3600, ts);
  const plan = legacy.prepare(`INSERT INTO study_plans (id, user_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
    VALUES (?, ?, ?, 30, 5, NULL, ?, 'regel', ?, ?)`);
  plan.run('pl-1', USER_ID, 'Gammalt mål', '{"summary":"GAMMAL PLAN"}', ts, ts);
  legacy.close();
}

const EXPECTED = {
  progress: { primaryKey: ['learner_kind', 'learner_id', 'area_key'], unique: 'learner_kind,learner_id,area_key', rows: 2 },
  theory_progress: { primaryKey: ['id'], unique: 'learner_kind,learner_id,lesson_key', rows: 2 },
};

let first;
let second;
let third;
try {
  createLegacyDb(dataDir);

  // --- första starten: migreringen körs -------------------------------------
  first = await startServer({ label: 'strikt-1', dataDir, cleanup: false });
  check('servern startar mot en äldre databas', (await fetch(`${first.base}/api/health`)).ok);

  let handle = first.openDb();
  for (const [table, spec] of Object.entries(EXPECTED)) {
    check(`${table} har rätt primärnyckel efter migreringen`,
      primaryKey(handle, table).join(',') === spec.primaryKey.join(','),
      `${table}: ${primaryKey(handle, table).join(',')}`);
    check(`${table} har rätt unik nyckel efter migreringen`,
      uniqueKeys(handle, table).includes(spec.unique),
      `${table}: ${uniqueKeys(handle, table).join(' | ')}`);
    check(`${table} behåller alla rader`, counts(handle, table) === spec.rows,
      `${counts(handle, table)} av ${spec.rows}`);
  }
  check('progress har learner-index kvar', indexNames(handle, 'progress').includes('idx_progress_learner'));
  check('progress har kontoindex kvar efter ombyggnaden', indexNames(handle, 'progress').includes('idx_progress_user'));
  check('theory_progress har learner-index kvar', indexNames(handle, 'theory_progress').includes('idx_theory_learner'));
  check('theory_progress har kontoindex kvar efter ombyggnaden',
    indexNames(handle, 'theory_progress').includes('idx_theory_progress_user'));
  check('schema_version sparas', handle.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value === '5');
  check('gamla rader attribueras till kontot',
    handle.prepare("SELECT COUNT(*) AS n FROM progress WHERE learner_kind = 'user' AND learner_id = ?").get(USER_ID).n === 2);
  handle.close();

  // Blandade learner-rader: en rad som hör till en barnprofil får varken
  // flyttas eller tappas vid nästa start.
  {
    const mixed = new DatabaseSync(path.join(dataDir, 'studyreward.db'));
    mixed.exec('PRAGMA foreign_keys = ON');
    // Databasspärren kräver att en barnrad har en riktig barnprofil. Testet
    // skapar därför profilen som raderna pekar på.
    mixed.prepare(`INSERT INTO children (id, parent_user_id, name, grade, created_at)
      VALUES ('barn-1', ?, 'Barn', 5, ?)`).run(USER_ID, ts);
    mixed.prepare(`INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
      VALUES (?, 'child', 'barn-1', 'grund:g5:matematik:tal', 'matematik', ?)`).run(USER_ID, ts);
    mixed.prepare(`INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
      VALUES ('mixed-1', ?, 'child', 'barn-1', 'user', 'BARNFRÅGA', NULL, ?)`).run(USER_ID, ts);
    mixed.close();
  }

  await first.stop();
  first = null;

  // --- andra starten: idempotent, blandade rader bevarade -------------------
  second = await startServer({ label: 'strikt-2', dataDir, cleanup: false });
  check('servern startar igen mot samma databas', (await fetch(`${second.base}/api/health`)).ok);
  handle = second.openDb();
  check('migreringen är idempotent (progress)', counts(handle, 'progress') === 3, String(counts(handle, 'progress')));
  check('migreringen är idempotent (theory_progress)', counts(handle, 'theory_progress') === 2);
  check('migreringen är idempotent (chat_messages)', counts(handle, 'chat_messages') === 3);
  check('barnraden behåller sin attribution',
    handle.prepare("SELECT learner_kind, learner_id FROM progress WHERE learner_id = 'barn-1'").all().length === 1
      && handle.prepare("SELECT learner_kind FROM progress WHERE learner_id = 'barn-1'").get()?.learner_kind === 'child');
  check('inga dubblerade kontorader',
    handle.prepare("SELECT COUNT(*) AS n FROM progress WHERE learner_kind = 'user' AND learner_id = ?").get(USER_ID).n === 2);
  check('primärnyckeln är fortfarande rätt', primaryKey(handle, 'progress').join(',') === 'learner_kind,learner_id,area_key');
  handle.close();
  await second.stop();
  second = null;

  // --- tredje starten -------------------------------------------------------
  third = await startServer({ label: 'strikt-3', dataDir, cleanup: false });
  check('servern startar en tredje gång', (await fetch(`${third.base}/api/health`)).ok);
  handle = third.openDb();
  check('radantalet är stabilt över tre starter',
    counts(handle, 'progress') === 3 && counts(handle, 'theory_progress') === 2 && counts(handle, 'chat_messages') === 3,
    JSON.stringify({ progress: counts(handle, 'progress'), theory: counts(handle, 'theory_progress'), chat: counts(handle, 'chat_messages') }));
  handle.close();

  const login = await third.client().post('/api/auth/login', { email: EMAIL, password: PASSWORD });
  check('det migrerade kontot kan logga in', login.status === 200, login.text);
  await third.stop();
  third = null;
} finally {
  if (first) await first.stop();
  if (second) await second.stop();
  if (third) await third.stop();
}

// --- halvmigrerade databaser nekas -----------------------------------------
try {
  // Variant 1: progress har learner-kolumner men den gamla primärnyckeln.
  const halfDir = path.join(dir, 'half-progress', 'data');
  createLegacyDb(halfDir);
  {
    const half = new DatabaseSync(path.join(halfDir, 'studyreward.db'));
    half.exec('ALTER TABLE progress ADD COLUMN learner_kind TEXT NOT NULL DEFAULT \'user\'');
    half.exec('ALTER TABLE progress ADD COLUMN learner_id TEXT');
    half.prepare('UPDATE progress SET learner_id = user_id').run();
    half.close();
  }
  const halfRun = await startExpectingFailure(halfDir);
  check('en halvmigrerad progress-tabell stoppar starten', halfRun.code !== 0 && halfRun.code !== 'timeout', String(halfRun.code));
  check('felet förklarar att schemat är ofullständigt migrerat', /ofullständigt migrerat/.test(halfRun.log), halfRun.log);
  {
    const half = new DatabaseSync(path.join(halfDir, 'studyreward.db'));
    check('den avvisade databasen har kvar alla rader', counts(half, 'progress') === 2, String(counts(half, 'progress')));
    check('den avvisade databasens nyckel ändrades inte', primaryKey(half, 'progress').join(',') === 'user_id,area_key',
      primaryKey(half, 'progress').join(','));
    check('ingen schema_version skrevs för den avvisade databasen',
      half.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name = 'schema_meta'").get().n === 0
        || half.prepare("SELECT COUNT(*) AS n FROM schema_meta WHERE key = 'schema_version'").get().n === 0);
    half.close();
  }

  // Variant 2: learner_kind finns men learner_id saknas.
  const halfDir2 = path.join(dir, 'half-chat', 'data');
  createLegacyDb(halfDir2);
  {
    const half = new DatabaseSync(path.join(halfDir2, 'studyreward.db'));
    half.exec('ALTER TABLE chat_messages ADD COLUMN learner_kind TEXT NOT NULL DEFAULT \'user\'');
    half.close();
  }
  const halfRun2 = await startExpectingFailure(halfDir2);
  check('en tabell med learner_kind men utan learner_id stoppar starten',
    halfRun2.code !== 0 && halfRun2.code !== 'timeout', String(halfRun2.code));
  check('det andra felet förklarar också schemat', /ofullständigt migrerat/.test(halfRun2.log), halfRun2.log);
  {
    const half = new DatabaseSync(path.join(halfDir2, 'studyreward.db'));
    check('den andra avvisade databasen har kvar sina chattrader', counts(half, 'chat_messages') === 2);
    half.close();
  }
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}

process.exit(summary() ? 1 : 0);
