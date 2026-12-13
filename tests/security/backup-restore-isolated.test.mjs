#!/usr/bin/env node
// H3.6.17 – isolerat yedekleme- och återställningstest.
//
// Testet bygger en syntetisk databas med appens schema i en tillfällig katalog,
// skriver data som ligger kvar i WAL, tar en backup med scripts/backup.mjs
// (VACUUM INTO) medan anslutningen är öppen och återställer sedan till en annan
// tillfällig katalog med scripts/restore.mjs. Därefter jämförs integritet,
// foreign keys, schema_version, radantal och ett logiskt digest per tabell.
//
// Ingen live-databas öppnas eller kopieras, ingen checkpoint/VACUUM körs mot
// live och inga externa tjänster anropas. Allt ligger under TMPDIR och städas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-backup-drill-'));
const sourceData = path.join(root, 'source-data');
const targetData = path.join(root, 'target-data');
fs.mkdirSync(sourceData, { recursive: true, mode: 0o700 });
fs.mkdirSync(targetData, { recursive: true, mode: 0o700 });

const sha256 = (value) => crypto.createHash('sha256').update(String(value)).digest('hex');
const runNode = (args, extraEnv = {}) => {
  const env = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'TMPDIR']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  Object.assign(env, { NODE_ENV: 'test', ...extraEnv });
  return spawnSync(process.execPath, args, {
    cwd: ROOT, env, encoding: 'utf8', timeout: 120_000,
  });
};

const ORDER = {
  users: 'id',
  profiles: 'user_id',
  sessions: 'token_hash',
  quiz_attempts: 'id',
  points_ledger: 'id',
  uploads: 'id',
};
const TABLES = Object.keys(ORDER);

/** Logiskt digest: radantal, kolumner och kanonisk JSON per tabell. */
function digestOf(db) {
  const out = {};
  for (const table of TABLES) {
    const rows = db.prepare(`SELECT * FROM ${table} ORDER BY ${ORDER[table]}`).all();
    out[table] = { count: rows.length, sha256: sha256(JSON.stringify(rows)) };
  }
  return out;
}

const openReadOnly = (file) => new DatabaseSync(file, { readOnly: true });

let source = null;
let restoredServer = null;
try {
  // ------------------------------------------------- 1. syntetisk källdatabas
  process.env.DATA_DIR = sourceData;
  process.env.NODE_ENV = 'test';
  const { db } = await import('../../server/db.mjs');
  source = db;
  const journalMode = db.prepare('PRAGMA journal_mode').get()?.journal_mode;
  check('källdatabasen använder WAL', String(journalMode).toLowerCase() === 'wal', String(journalMode));
  // Schemat skrivs också i WAL. Töm den innan scenariot byggs, så att raderna
  // nedan garanterat bara finns i WAL även när schemat får fler tabeller
  // (autocheckpoint är 256 sidor). Detta ändrar inte kontrollen: en kopia av
  // huvudfilen utan WAL får fortfarande inte innehålla de nya raderna.
  db.exec('PRAGMA wal_checkpoint(TRUNCATE);');

  const now = new Date().toISOString();
  const future = new Date(Date.now() + 86_400_000).toISOString();
  const users = [];
  for (let i = 0; i < 50; i += 1) {
    const id = crypto.randomUUID();
    users.push({ id, email: `drill-${i}@example.test` });
  }
  const insertUser = db.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)');
  const insertProfile = db.prepare("INSERT INTO profiles (user_id, track, scope, account_type, updated_at) VALUES (?, 'grund', '7', 'student', ?)");
  const insertSession = db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)');
  const insertQuiz = db.prepare(`INSERT INTO quiz_attempts
    (id, user_id, learner_kind, learner_id, area_key, subject_id, questions, total, created_at)
    VALUES (?, ?, 'user', ?, 'drill:omrade', 'matematik', '[]', 1, ?)`);
  const insertPoint = db.prepare('INSERT INTO points_ledger (id, user_id, delta, reason, dedupe_key, created_at) VALUES (?, ?, 1, ?, ?, ?)');
  const insertUpload = db.prepare(`INSERT INTO uploads
    (id, user_id, name, mime, kind, size, text_content, file_path, created_at)
    VALUES (?, ?, ?, 'text/plain', 'txt', ?, 'Syntetiskt material.', ?, ?)`);
  const uploadText = 'Syntetiskt material.';

  db.exec('BEGIN IMMEDIATE');
  try {
    users.forEach((user, index) => {
      insertUser.run(user.id, user.email, 'scrypt$syntetisk', `Drill ${index}`, 'student', now);
      insertProfile.run(user.id, now);
      insertSession.run(sha256(`session-${index}`), user.id, future, now);
      insertQuiz.run(crypto.randomUUID(), user.id, user.id, now);
      insertPoint.run(crypto.randomUUID(), user.id, 'drill', `drill:${index}`, now);
      if (index < 10) {
        const relativePath = `${user.id}/drill-${index}.txt`;
        fs.mkdirSync(path.join(sourceData, 'uploads', user.id), { recursive: true, mode: 0o700 });
        fs.writeFileSync(path.join(sourceData, 'uploads', relativePath), uploadText, { mode: 0o600 });
        insertUpload.run(crypto.randomUUID(), user.id, `drill-${index}.txt`, Buffer.byteLength(uploadText), relativePath, now);
      }
    });
    db.exec('COMMIT');
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* redan avbruten */ }
    throw error;
  }

  const sourceDigest = digestOf(db);
  check('syntetiska användare skrevs', sourceDigest.users.count === 50, JSON.stringify(sourceDigest.users));
  check('syntetiska profiler skrevs', sourceDigest.profiles.count === 50, JSON.stringify(sourceDigest.profiles));
  check('syntetiska sessioner skrevs', sourceDigest.sessions.count === 50, JSON.stringify(sourceDigest.sessions));

  const walFile = path.join(sourceData, 'studyreward.db-wal');
  const walSize = fs.existsSync(walFile) ? fs.statSync(walFile).size : 0;
  check('data ligger i en WAL-fil medan anslutningen är öppen', walSize > 0, `${walSize} byte`);

  // Endast huvudfilen, utan WAL: ska inte innehålla de nya raderna.
  const mainOnly = path.join(root, 'main-only.db');
  fs.copyFileSync(path.join(sourceData, 'studyreward.db'), mainOnly);
  let mainOnlyUsers = 0;
  let mainOnlyError = null;
  try {
    const copy = openReadOnly(mainOnly);
    try { mainOnlyUsers = copy.prepare('SELECT COUNT(*) AS n FROM users').get().n; }
    finally { copy.close(); }
  } catch (error) {
    mainOnlyError = String(error.message);
  }
  check('huvudfilen utan WAL saknar de nya raderna',
    mainOnlyError !== null || mainOnlyUsers < 50, mainOnlyError || `${mainOnlyUsers} användare`);

  // ------------------------------------- 2. backup medan anslutningen är öppen
  const backupRun = runNode(['scripts/backup.mjs', '--data-dir', sourceData, '--keep', '2']);
  check('backup.mjs lyckas med öppen WAL-anslutning', backupRun.status === 0,
    (backupRun.stderr || backupRun.stdout).slice(-500));
  const backupRoot = path.join(sourceData, 'backups');
  const backupName = fs.existsSync(backupRoot)
    ? fs.readdirSync(backupRoot).find((name) => name.startsWith('clean-'))
    : null;
  check('backupkatalogen skapades', Boolean(backupName), backupRoot);
  const backupDir = backupName ? path.join(backupRoot, backupName) : '';
  check('backupen innehåller databas, uppladdningsarkiv och checksummor',
    ['studyreward.db', 'uploads.tar.gz', 'SHA256SUMS'].every((name) => fs.existsSync(path.join(backupDir, name))),
    backupDir);

  const verifyRun = runNode(['scripts/backup.mjs', '--verify', backupDir]);
  check('backupen verifieras med PASS', verifyRun.status === 0 && /PASS/.test(verifyRun.stdout),
    (verifyRun.stderr || verifyRun.stdout).slice(-500));

  const backupDb = openReadOnly(path.join(backupDir, 'studyreward.db'));
  let backupDigest;
  let backupIntegrity;
  let backupForeignKeys;
  let backupVersion;
  try {
    backupDigest = digestOf(backupDb);
    backupIntegrity = backupDb.prepare('PRAGMA integrity_check').get()?.integrity_check;
    backupForeignKeys = backupDb.prepare('PRAGMA foreign_key_check').all().length;
    backupVersion = backupDb.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value;
  } finally { backupDb.close(); }
  check('backupen har samma radantal som källan',
    JSON.stringify(backupDigest) === JSON.stringify(sourceDigest),
    JSON.stringify({ source: sourceDigest.users, backup: backupDigest.users }));
  check('backupen är integritetskontrollerad', backupIntegrity === 'ok', String(backupIntegrity));
  check('backupen har inga brutna foreign keys', backupForeignKeys === 0, String(backupForeignKeys));
  check('backupen har schema_version 5', backupVersion === '5', String(backupVersion));

  source.close();
  source = null;

  // ------------------------------------------------ 3. återställ till ny katalog
  const port = await freePort();
  const restoreRun = runNode(['scripts/restore.mjs', backupDir, '--data-dir', targetData, '--port', String(port), '--yes']);
  check('restore.mjs återställer till en annan katalog', restoreRun.status === 0,
    (restoreRun.stderr || restoreRun.stdout).slice(-700));
  const restoredPath = path.join(targetData, 'studyreward.db');
  check('den återställda databasen finns', fs.existsSync(restoredPath), restoredPath);

  const restored = openReadOnly(restoredPath);
  let restoredDigest;
  let restoredIntegrity;
  let restoredForeignKeys;
  let restoredVersion;
  try {
    restoredDigest = digestOf(restored);
    restoredIntegrity = restored.prepare('PRAGMA integrity_check').get()?.integrity_check;
    restoredForeignKeys = restored.prepare('PRAGMA foreign_key_check').all().length;
    restoredVersion = restored.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value;
  } finally { restored.close(); }
  check('den återställda databasen är integritetskontrollerad', restoredIntegrity === 'ok', String(restoredIntegrity));
  check('den återställda databasen har inga brutna foreign keys', restoredForeignKeys === 0, String(restoredForeignKeys));
  check('den återställda databasen har schema_version 5', restoredVersion === '5', String(restoredVersion));
  check('den återställda databasen har exakt samma rader som källan',
    JSON.stringify(restoredDigest) === JSON.stringify(sourceDigest),
    JSON.stringify({ source: sourceDigest, restored: restoredDigest }));

  // Appen ska kunna öppna den återställda databasen med ett tillfälligt DATA_DIR.
  restoredServer = await startServer({ label: 'restored-drill', dataDir: targetData, cleanup: false });
  check('appen startar mot den återställda databasen', restoredServer.alive(), restoredServer.log());
  const health = await restoredServer.client().get('/api/health');
  check('den återställda databasen svarar på health', health.status === 200, String(health.status));
  await restoredServer.stop();
  restoredServer = null;

  // ------------------------------------------------- 4. trasig och saknad backup
  const corrupt = path.join(root, 'corrupt-backup');
  fs.cpSync(backupDir, corrupt, { recursive: true });
  fs.writeFileSync(path.join(corrupt, 'studyreward.db'), 'inte en sqlite-databas');
  const corruptVerify = runNode(['scripts/backup.mjs', '--verify', corrupt]);
  check('en trasig backup underkänns av verifieringen',
    corruptVerify.status === 1 && /FAIL|FEL/.test(`${corruptVerify.stdout}${corruptVerify.stderr}`),
    `${corruptVerify.status}: ${(corruptVerify.stdout || corruptVerify.stderr).slice(-400)}`);

  const rejectedTarget = path.join(root, 'rejected-target');
  fs.mkdirSync(rejectedTarget, { recursive: true, mode: 0o700 });
  const rejectedPort = await freePort();
  const corruptRestore = runNode(['scripts/restore.mjs', corrupt, '--data-dir', rejectedTarget, '--port', String(rejectedPort), '--yes']);
  check('restore.mjs vägrar en trasig backup', corruptRestore.status !== 0,
    `${corruptRestore.status}: ${(corruptRestore.stderr || corruptRestore.stdout).slice(-400)}`);
  check('det avvisade återställningsförsöket lämnade ingen databas',
    !fs.existsSync(path.join(rejectedTarget, 'studyreward.db')));

  const missingTarget = path.join(root, 'missing-target');
  fs.mkdirSync(missingTarget, { recursive: true, mode: 0o700 });
  const missingPort = await freePort();
  const missingRestore = runNode(['scripts/restore.mjs', path.join(root, 'finns-inte'), '--data-dir', missingTarget, '--port', String(missingPort), '--yes']);
  check('restore.mjs vägrar en saknad backup', missingRestore.status !== 0,
    `${missingRestore.status}: ${(missingRestore.stderr || missingRestore.stdout).slice(-400)}`);
  check('det saknade backupförsöket lämnade ingen databas',
    !fs.existsSync(path.join(missingTarget, 'studyreward.db')));
} finally {
  if (source) { try { source.close(); } catch { /* redan stängd */ } }
  if (restoredServer) { try { await restoredServer.stop(); } catch { /* redan stoppad */ } }
  try { fs.rmSync(root, { recursive: true, force: true }); } catch { /* redan borta */ }
}

process.exit(summary() === 0 ? 0 : 1);
