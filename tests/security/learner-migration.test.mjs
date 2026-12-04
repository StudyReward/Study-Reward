#!/usr/bin/env node
// Migrering av en äldre databas (schema före learner-gränsen).
//
// Testet bygger en databas med de gamla tabellerna och rader som tillhör ett
// konto, startar den nya servern mot den och kontrollerar att:
//   * gamla rader finns kvar och knyts till kontot ('user'),
//   * kontot kan logga in och ser sin egen historik,
//   * ett barn inte ärver förälderns gamla rader,
//   * migreringen är idempotent vid omstart.
// Allt sker i en tillfällig katalog; live-databasen rörs aldrig.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomBytes, scryptSync } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary } from '../support/server-harness.mjs';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-migrering-'));
const dataDir = path.join(dir, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const PASSWORD = 'Lösenord12345';
const EMAIL = 'legacy@example.test';
const USER_ID = 'legacy-user';
const AREA = 'grund:g5:matematik:tal';

// Samma hashformat som server/auth.mjs, så att inloggning fungerar.
const salt = randomBytes(16).toString('hex');
const hash = scryptSync(PASSWORD, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString('hex');
const PASSWORD_HASH = `scrypt$16384$8$1$${salt}$${hash}`;

const dbPath = path.join(dataDir, 'studyreward.db');
const legacy = new DatabaseSync(dbPath);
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
const ts = new Date(Date.now() - 86_400_000).toISOString();
legacy.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)')
  .run(USER_ID, EMAIL, PASSWORD_HASH, 'Legacy Elev', 'user', ts);
legacy.prepare('INSERT INTO progress (user_id, area_key, subject_id, selected_at) VALUES (?, ?, ?, ?)')
  .run(USER_ID, AREA, 'matematik', ts);
legacy.prepare(`INSERT INTO theory_progress (id, user_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
  .run('legacy-theory', USER_ID, 'sprak:spanska:legacy', 'spanska', 'g5', 8, 10, ts, ts);
legacy.prepare('INSERT INTO chat_messages (id, user_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, NULL, ?)')
  .run('legacy-chat', USER_ID, 'user', 'LEGACY FRÅGA', ts);
legacy.prepare(`INSERT INTO study_sessions (id, user_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)`)
  .run('legacy-timer', USER_ID, AREA, 'matematik', ts, ts, 3600, ts);
legacy.prepare(`INSERT INTO study_plans (id, user_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
  VALUES (?, ?, ?, 30, 5, NULL, ?, 'regel', ?, ?)`)
  .run('legacy-plan', USER_ID, 'Legacy mål', '{"summary":"LEGACY PLAN"}', ts, ts);
legacy.close();

const columns = (db, table) => db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);

let first;
let second;
try {
  first = await startServer({ label: 'migrering-1', dataDir, cleanup: false });
  check('servern startar mot en äldre databas', (await fetch(`${first.base}/api/health`)).ok);

  let db = first.openDb();
  const chatCols = columns(db, 'chat_messages');
  const progressCols = columns(db, 'progress');
  const theoryCols = columns(db, 'theory_progress');
  const sessionCols = columns(db, 'study_sessions');
  const planCols = columns(db, 'study_plans');

  const progressRow = db.prepare('SELECT * FROM progress WHERE user_id = ?').get(USER_ID);
  const theoryRow = db.prepare('SELECT * FROM theory_progress WHERE id = ?').get('legacy-theory');
  const chatRow = db.prepare('SELECT * FROM chat_messages WHERE id = ?').get('legacy-chat');
  const sessionRow = db.prepare('SELECT * FROM study_sessions WHERE id = ?').get('legacy-timer');
  const planRow = db.prepare('SELECT * FROM study_plans WHERE id = ?').get('legacy-plan');
  db.close();

  check('progress har fått learner-kolumner', progressCols.includes('learner_kind') && progressCols.includes('learner_id'));
  check('theory_progress har fått learner-kolumner', theoryCols.includes('learner_kind') && theoryCols.includes('learner_id'));
  check('chat_messages har fått learner-kolumner', chatCols.includes('learner_kind') && chatCols.includes('learner_id'));
  check('study_sessions har fått learner-kolumner', sessionCols.includes('learner_kind') && sessionCols.includes('learner_id'));
  check('study_plans har fått learner-kolumner', planCols.includes('learner_kind') && planCols.includes('learner_id'));

  check('gammalt områdesval finns kvar och tillhör kontot',
    progressRow?.learner_kind === 'user' && progressRow?.learner_id === USER_ID, JSON.stringify(progressRow));
  check('gammalt teoriframsteg finns kvar och tillhör kontot',
    theoryRow?.learner_kind === 'user' && theoryRow?.learner_id === USER_ID, JSON.stringify(theoryRow));
  check('gammal chatt finns kvar och tillhör kontot',
    chatRow?.learner_kind === 'user' && chatRow?.learner_id === USER_ID, JSON.stringify(chatRow));
  check('gammal studietid finns kvar och tillhör kontot',
    sessionRow?.learner_kind === 'user' && sessionRow?.learner_id === USER_ID && sessionRow.seconds === 3600, JSON.stringify(sessionRow));
  check('gammal studieplan finns kvar och tillhör kontot',
    planRow?.learner_kind === 'user' && planRow?.learner_id === USER_ID, JSON.stringify(planRow));

  const login = await first.client().post('/api/auth/login', { email: EMAIL, password: PASSWORD });
  check('det gamla kontot kan logga in', login.status === 200, login.text);

  const client = first.client();
  const relogin = await client.post('/api/auth/login', { email: EMAIL, password: PASSWORD });
  check('inloggning med gammalt lösenord fungerar', relogin.status === 200, relogin.text);

  const history = await client.get('/api/chat/history');
  check('kontot ser sin gamla chatt', JSON.stringify(history.body ?? {}).includes('LEGACY FRÅGA'), history.text);
  const timer = await client.get('/api/timer/stats');
  check('kontot ser sin gamla studietid', timer.body?.totalMinutes === 60, timer.text);

  const child = (await client.post('/api/parent/children', { name: 'Nytt Barn', grade: 5 })).body?.child;
  check('ett barn kan skapas på det migrerade kontot', Boolean(child?.id));
  const enter = await client.post('/api/parent/active-child', { childId: child.id });
  check('föräldern kan växla till barnet', enter.status === 200, enter.text);

  const childHistory = await client.get('/api/chat/history');
  check('barnet ärver inte förälderns gamla chatt', (childHistory.body?.messages ?? []).length === 0, childHistory.text);
  const childTimer = await client.get('/api/timer/stats');
  check('barnet ärver inte förälderns gamla studietid', childTimer.body?.totalMinutes === 0, childTimer.text);
  const childPoints = await client.get('/api/points');
  check('barnet ärver inte förälderns poäng', childPoints.body?.total === 0, childPoints.text);

  await first.stop();
  first = null;

  // --- omstart: migreringen ska inte köra om eller duplicera något ----------
  second = await startServer({ label: 'migrering-2', dataDir, cleanup: false });
  check('servern startar igen mot samma databas', (await fetch(`${second.base}/api/health`)).ok);
  db = second.openDb();
  const counts = {
    progress: db.prepare('SELECT COUNT(*) AS n FROM progress WHERE user_id = ?').get(USER_ID).n,
    theory: db.prepare('SELECT COUNT(*) AS n FROM theory_progress WHERE user_id = ?').get(USER_ID).n,
    chat: db.prepare('SELECT COUNT(*) AS n FROM chat_messages WHERE user_id = ?').get(USER_ID).n,
    sessions: db.prepare('SELECT COUNT(*) AS n FROM study_sessions WHERE user_id = ?').get(USER_ID).n,
    plans: db.prepare('SELECT COUNT(*) AS n FROM study_plans WHERE user_id = ?').get(USER_ID).n,
  };
  db.close();
  check('migreringen är idempotent (inga dubbletter)',
    counts.progress === 1 && counts.theory === 1 && counts.chat === 1 && counts.sessions === 1 && counts.plans === 1,
    JSON.stringify(counts));

  const loginAgain = await second.client().post('/api/auth/login', { email: EMAIL, password: PASSWORD });
  check('kontot kan logga in efter omstart', loginAgain.status === 200, loginAgain.text);
} finally {
  if (first) await first.stop();
  if (second) await second.stop();
  fs.rmSync(dir, { recursive: true, force: true });
}

process.exit(summary() ? 1 : 0);
