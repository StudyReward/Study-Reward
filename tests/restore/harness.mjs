// Hermetisk testharness för scripts/restore.mjs.
//
// Alla fixtures skapas i en egen katalog under TMPDIR: ingen live-databas, inga
// live-backuper och inga användardata läses eller kopieras. Databasschemat
// byggs upp från grunden med de tabeller och kolumner som backup/restore
// verifierar, så testerna inte är beroende av en befintlig backupfil.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const RESTORE = path.join(ROOT, 'scripts', 'restore.mjs');
export const BACKUP = path.join(ROOT, 'scripts', 'backup.mjs');
export const VERIFY_BACKUPS = path.join(ROOT, 'scripts', 'verify-backups.mjs');
export const PORT = Number(process.env.STUDYREWARD_TEST_PORT || 39873);

const lib = await import(path.join(ROOT, 'scripts', 'backup-lib.mjs'));
export const { sha256File, treeSignature, createBackup, verifyBackup } = lib;

const SCHEMA = `
  CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    display_name TEXT,
    role TEXT,
    created_at TEXT NOT NULL
  );
  CREATE TABLE profiles (
    user_id TEXT PRIMARY KEY,
    goal TEXT,
    created_at TEXT
  );
  CREATE TABLE sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    token_hash TEXT,
    expires_at TEXT NOT NULL,
    created_at TEXT
  );
  CREATE TABLE quiz_attempts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    created_at TEXT
  );
  CREATE TABLE points_ledger (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    points INTEGER,
    created_at TEXT
  );
  CREATE TABLE uploads (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT,
    mime TEXT,
    kind TEXT,
    size INTEGER,
    text_content TEXT,
    file_path TEXT,
    created_at TEXT NOT NULL
  );
`;

export const markerContent = (tag) => `innehåll-${tag}-${'x'.repeat(48)}`;

export function createHarness(prefix = 'sr-test-') {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  // Testernas katalog städas vid avslut. KEEP_TMP=1 behåller den för felsökning.
  const keepTmp = process.env.KEEP_TMP === '1';
  const cleanupTmp = () => {
    if (keepTmp) return;
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ }
  };
  process.on('exit', cleanupTmp);
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => {
      cleanupTmp();
      process.exit(signal === 'SIGINT' ? 130 : 143);
    });
  }
  const createdBackups = [];
  let counter = 0;
  let pass = 0;
  let fail = 0;

  const check = (name, ok, detail = '') => {
    if (ok) {
      pass += 1;
      console.log(`PASS ${name}`);
      return;
    }
    fail += 1;
    console.log(`FAIL ${name}`);
    if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
  };

  const envFor = (overrides = {}) => {
    const env = { ...process.env, NODE_ENV: 'test' };
    delete env.STUDYREWARD_RESTORE_TEST;
    for (const [key, value] of Object.entries(overrides)) {
      if (value === undefined) delete env[key];
      else env[key] = value;
    }
    return env;
  };

  const spawnNode = (script, args, overrides) => {
    const result = spawnSync(process.execPath, [script, ...args], {
      cwd: ROOT, env: envFor(overrides), encoding: 'utf8', timeout: 120_000,
    });
    return { code: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
  };

  // Skapar en datakatalog med egen databas och en egen uppladdning.
  const newData = (tag) => {
    counter += 1;
    const data = path.join(tmp, `${String(counter).padStart(2, '0')}-${tag}`, 'data');
    fs.mkdirSync(data, { recursive: true, mode: 0o700 });
    const content = markerContent(tag);
    const rel = `fixture-${tag}/marker.txt`;
    const db = new DatabaseSync(path.join(data, 'studyreward.db'));
    try {
      db.exec('PRAGMA journal_mode = WAL;');
      db.exec(SCHEMA);
      const now = new Date().toISOString();
      db.prepare('INSERT INTO users (id,email,password_hash,display_name,role,created_at) VALUES (?,?,?,?,?,?)')
        .run(`fixture-${tag}`, `fixture-${tag}@example.test`, 'hash', tag, 'student', now);
      fs.mkdirSync(path.join(data, 'uploads', `fixture-${tag}`), { recursive: true, mode: 0o700 });
      fs.writeFileSync(path.join(data, 'uploads', rel), content);
      db.prepare('INSERT INTO uploads (id,user_id,name,mime,kind,size,text_content,file_path,created_at) VALUES (?,?,?,?,?,?,?,?,?)')
        .run(`upload-${tag}`, `fixture-${tag}`, `marker-${tag}.txt`, 'text/plain', 'text', Buffer.byteLength(content), content, rel, now);
    } finally {
      db.close();
    }
    return data;
  };

  const newBackup = (data, tag) => {
    const dir = createBackup({ dataDir: data, prefix: `fixture-${tag}`, keep: 999 }).dir;
    createdBackups.push(dir);
    return dir;
  };

  const markers = (dbPath) => {
    const db = new DatabaseSync(dbPath, { readOnly: true });
    try {
      return db.prepare("SELECT id FROM users WHERE id LIKE 'fixture-%' ORDER BY id").all().map((row) => row.id);
    } finally {
      db.close();
    }
  };

  const uploadMarkers = (data) => fs.readdirSync(path.join(data, 'uploads')).filter((name) => name.startsWith('fixture-')).sort();

  const workdirs = (data) => fs.readdirSync(data).filter((name) => name.startsWith('.restore-')).sort();

  const restore = (backupDir, data, overrides) => spawnNode(RESTORE, [backupDir, '--data-dir', data, '--port', String(PORT), '--yes'], overrides);

  const runRestore = (args, overrides) => spawnNode(RESTORE, args, overrides);

  const runBackup = (args, overrides) => spawnNode(BACKUP, args, overrides);

  const runVerifyBackups = (args, overrides) => spawnNode(VERIFY_BACKUPS, args, overrides);

  // Startar restore asynkront så att en signal kan skickas mitt i en fas.
  const spawnRestore = (args, overrides) => {
    const child = spawn(process.execPath, [RESTORE, ...args], {
      cwd: ROOT, env: envFor(overrides), stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    const waiters = [];
    const feed = (chunk) => {
      out += chunk;
      for (const waiter of [...waiters]) {
        if (!out.includes(waiter.text)) continue;
        waiters.splice(waiters.indexOf(waiter), 1);
        waiter.resolve();
      }
    };
    child.stdout.on('data', (chunk) => feed(String(chunk)));
    child.stderr.on('data', (chunk) => feed(String(chunk)));
    const waitForText = (text, timeoutMs = 20_000) => new Promise((resolve, reject) => {
      if (out.includes(text)) return resolve();
      const timer = setTimeout(() => reject(new Error(`timeout: väntade på "${text}"\n${out}`)), timeoutMs);
      waiters.push({ text, resolve: () => { clearTimeout(timer); resolve(); } });
    });
    const done = new Promise((resolve) => child.on('exit', (code, signal) => resolve({ code, signal, out })));
    return { child, waitForText, done, out: () => out };
  };

  // Studiereward-städningens scratch-kataloger i TMPDIR (inte testernas egna).
  const scratch = () => fs.readdirSync(os.tmpdir())
    .filter((name) => name.startsWith('studyreward-clean-')).sort();

  // Innehållsbild av ett helt träd: sökväg -> sha256 (filer) eller "katalog".
  // Används för att bevisa att ett kommando inte har ändrat något alls.
  const snapshotTree = (dir) => {
    const entries = [];
    const walk = (current, base) => {
      for (const name of fs.readdirSync(current).sort()) {
        const full = path.join(current, name);
        const rel = path.relative(base, full).split(path.sep).join('/');
        const stat = fs.lstatSync(full);
        if (stat.isDirectory()) {
          entries.push(`${rel}\u0000katalog`);
          walk(full, base);
        } else if (stat.isSymbolicLink()) {
          entries.push(`${rel}\u0000länk\u0000${fs.readlinkSync(full)}`);
        } else {
          entries.push(`${rel}\u0000${sha256File(full)}`);
        }
      }
    };
    walk(dir, dir);
    return entries.join('\n');
  };

  const summary = () => {
    console.log(`\n${pass} PASS, ${fail} FAIL${keepTmp ? ` (temp behållen: ${tmp})` : ''}`);
    if (keepTmp) console.log(`Testernas katalog: ${tmp}`);
    return fail;
  };

  return {
    tmp, check, newData, newBackup, markers, uploadMarkers, workdirs,
    restore, runRestore, runBackup, runVerifyBackups, spawnRestore, scratch,
    snapshotTree, summary, createdBackups, envFor,
  };
}

// Kör ett externt kommando (används av de negativa kontrollerna för att bygga
// en avsiktligt trasig kopia av restore.mjs i TMPDIR).
export function runNode(script, args, env) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: ROOT, env, encoding: 'utf8', timeout: 120_000 });
  return { code: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
}

