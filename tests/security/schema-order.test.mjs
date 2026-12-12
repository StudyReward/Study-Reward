#!/usr/bin/env node
// H3.6.55 – schema-version check on the identity-verified connection.
//
// Before H3.6.55 the stored schema version was read on a separate read-only
// DatabaseSync opened *before* the main connection and before
// assertOpenedFileIdentity. A path swapped in that window could make the
// version check (and SQLite's missing -shm creation) touch a different inode.
// Now the version is read on the main connection only after its file identity
// has been verified. These tests exercise the resulting open/migration order
// on synthetic databases in isolated temp directories; the real data directory
// is never used.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { check, summary, ROOT } from '../support/server-harness.mjs';

const DB_MODULE = pathToFileURL(path.join(ROOT, 'server', 'db.mjs')).href;
const DB_SOURCE = fs.readFileSync(path.join(ROOT, 'server', 'db.mjs'), 'utf8');
const tempRoots = [];
const tempRoot = (label) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `sr-schema-${label}-`));
  tempRoots.push(dir);
  return dir;
};
const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const snapshot = (dir) => {
  const out = {};
  for (const name of fs.readdirSync(dir).sort()) {
    const file = path.join(dir, name);
    if (!fs.statSync(file).isFile()) continue;
    out[name] = { sha256: sha256(file), size: fs.statSync(file).size };
  }
  return out;
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const envFor = (dataDir) => {
  const env = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'LC_ALL', 'SystemRoot', 'USERPROFILE']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  return {
    ...env,
    NODE_ENV: 'test',
    DATA_DIR: dataDir,
    TMPDIR: os.tmpdir(),
    TMP: os.tmpdir(),
    TEMP: os.tmpdir(),
  };
};
const openCode = `
  try {
    const module = await import(${JSON.stringify(DB_MODULE)});
    module.db.close();
    process.stdout.write('OPENED ' + module.DB_PATH + '\\n');
  } catch (error) {
    process.stderr.write(String(error && error.message ? error.message : error) + '\\n');
    process.exit(3);
  }
`;
const runDb = (dataDir, timeout = 30_000) => spawnSync(
  process.execPath, ['--input-type=module', '-e', openCode],
  { cwd: os.tmpdir(), env: envFor(dataDir), encoding: 'utf8', timeout },
);
const versionOf = (dataDir) => {
  const db = new DatabaseSync(path.join(dataDir, 'studyreward.db'));
  try {
    return db.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value ?? null;
  } finally {
    db.close();
  }
};
const setVersion = (dataDir, value) => {
  const db = new DatabaseSync(path.join(dataDir, 'studyreward.db'));
  try { db.prepare("UPDATE schema_meta SET value = ? WHERE key = 'schema_version'").run(String(value)); } finally { db.close(); }
};
const integrity = (dataDir) => {
  const db = new DatabaseSync(path.join(dataDir, 'studyreward.db'), { readOnly: true });
  try {
    const row = db.prepare('PRAGMA integrity_check').get();
    return Object.values(row)[0];
  } finally {
    db.close();
  }
};
const waitFor = async (file, ms = 10_000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (fs.existsSync(file)) return true;
    await sleep(20);
  }
  return false;
};
const keptChildren = [];
const killChildren = async () => {
  for (const child of keptChildren.splice(0)) {
    if (child.exitCode === null) {
      try { child.kill('SIGKILL'); } catch { /* redan borta */ }
      await new Promise((resolve) => child.once('exit', resolve));
    }
  }
};

try {
  // --------------------------- 0. Statisk ordningskontroll (H3.6.55)
  {
    const identityAt = DB_SOURCE.indexOf('assertOpenedFileIdentity({');
    const schemaReadAt = DB_SOURCE.indexOf('readStoredSchemaVersion(db)');
    check('schema-versionen läses efter identitetsverifieringen',
      identityAt !== -1 && schemaReadAt !== -1 && schemaReadAt > identityAt,
      `identity=${identityAt} schema=${schemaReadAt}`);
    check('ingen separat read-only-anslutning används för schema-versionen',
      !/new DatabaseSync\([^)]*readOnly: true/.test(DB_SOURCE));
    check('schema-funktionen tar emot den verifierade anslutningen',
      /function readStoredSchemaVersion\(connection\)/.test(DB_SOURCE)
        && (DB_SOURCE.match(/readStoredSchemaVersion\(/g) ?? []).length === 2);
  }

  // ------------------------------- 1. Normal start och normal schemakontroll
  const normalDir = tempRoot('normal');
  const first = runDb(normalDir);
  check('en helt ny databas startar och öppnas', first.status === 0 && /OPENED/.test(first.stdout),
    first.stderr.slice(-400));
  check('den nya databasen får schema_version 5', versionOf(normalDir) === '5', String(versionOf(normalDir)));
  check('den nya databasen är hel', integrity(normalDir) === 'ok');
  const second = runDb(normalDir);
  check('en befintlig version 5-databas startar igen utan migrering',
    second.status === 0 && versionOf(normalDir) === '5', second.stderr.slice(-300));

  // ------------------------------------------ 2. Äldre schema migreras (0)
  const oldDir = tempRoot('old');
  check('första starten skapar en databas att degradera', runDb(oldDir).status === 0);
  {
    const db = new DatabaseSync(path.join(oldDir, 'studyreward.db'));
    try { db.exec('DROP TABLE schema_meta'); } finally { db.close(); }
  }
  const oldRun = runDb(oldDir);
  check('en databas utan schema_meta migreras', oldRun.status === 0 && versionOf(oldDir) === '5',
    oldRun.stderr.slice(-400));

  // ------------------------------- 3. Nyare schema avvisas utan att ändra DB
  const futureDir = tempRoot('future');
  check('första starten skapar en databas före versionshöjningen', runDb(futureDir).status === 0);
  setVersion(futureDir, 6);
  const futureBefore = snapshot(futureDir);
  const futureRun = runDb(futureDir);
  check('en databas med schema_version 6 avvisas',
    futureRun.status !== 0 && /schema_version 6/.test(futureRun.stderr) && /högst 5/.test(futureRun.stderr),
    futureRun.stderr.slice(-400));
  const futureAfter = snapshot(futureDir);
  check('avvisningen ändrar inte databasen (samma hash och storlek)',
    JSON.stringify(futureAfter) === JSON.stringify(futureBefore),
    JSON.stringify({ before: futureBefore, after: futureAfter }));
  check('avvisningen lämnar databasen hel och på version 6',
    integrity(futureDir) === 'ok' && versionOf(futureDir) === '6');

  // ------------------------------------------ 4. Ogiltigt versionsvärde
  const invalidDir = tempRoot('invalid');
  check('första starten skapar en databas före det ogiltiga värdet', runDb(invalidDir).status === 0);
  setVersion(invalidDir, 'x');
  const invalidBefore = snapshot(invalidDir);
  const invalidRun = runDb(invalidDir);
  check('ett icke-numeriskt schema_version avvisas',
    invalidRun.status !== 0 && /ogiltig schema_version/.test(invalidRun.stderr),
    invalidRun.stderr.slice(-400));
  check('det ogiltiga värdet ändras inte av det misslyckade startförsöket',
    JSON.stringify(snapshot(invalidDir)) === JSON.stringify(invalidBefore));

  // ------------------------------------------------ 5. Trasig databasfil
  const corruptDir = tempRoot('corrupt');
  const corruptPath = path.join(corruptDir, 'studyreward.db');
  fs.writeFileSync(corruptPath, crypto.randomBytes(4096));
  const corruptBefore = sha256(corruptPath);
  const corruptRun = runDb(corruptDir);
  check('en fil som inte är en databas avvisas kontrollerat',
    corruptRun.status !== 0
      && /kunde inte läsas för versionskontroll|not a database|malformed/i.test(corruptRun.stderr),
    corruptRun.stderr.slice(-400));
  check('den trasiga filen ändras inte av det misslyckade startförsöket',
    sha256(corruptPath) === corruptBefore);

  // ------------------------- 6. WAL finns men SHM saknas vid start
  {
    const walSourceDir = tempRoot('wal-source');
    check('källdatabasen skapas före WAL-kopieringen', runDb(walSourceDir).status === 0);
    const ready = path.join(walSourceDir, '.ready');
    const go = path.join(walSourceDir, '.go');
    const keeperCode = `
      import { DatabaseSync } from 'node:sqlite';
      import fs from 'node:fs';
      const dir = process.env.K_DIR;
      const db = new DatabaseSync(dir + '/studyreward.db');
      db.exec('PRAGMA journal_mode = WAL');
      db.exec('CREATE TABLE IF NOT EXISTS keeper_t (v TEXT)');
      db.prepare('INSERT INTO keeper_t (v) VALUES (?)').run('KEEPER');
      fs.writeFileSync(process.env.K_READY, '1');
      const end = Date.now() + 10_000;
      while (!fs.existsSync(process.env.K_GO) && Date.now() < end) { /* väntar */ }
      db.close();
    `;
    const keeper = spawn(process.execPath, ['--input-type=module', '-e', keeperCode], {
      cwd: os.tmpdir(),
      env: { ...envFor(walSourceDir), K_DIR: walSourceDir, K_READY: ready, K_GO: go },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    keptChildren.push(keeper);
    const prepared = await waitFor(ready);
    await sleep(150); // låt den committeda WAL-ramen skrivas klart
    const walCopyDir = tempRoot('wal-copy');
    let copiedWalBytes = 0;
    if (prepared) {
      fs.copyFileSync(path.join(walSourceDir, 'studyreward.db'), path.join(walCopyDir, 'studyreward.db'));
      const walFile = path.join(walSourceDir, 'studyreward.db-wal');
      if (fs.existsSync(walFile)) {
        fs.copyFileSync(walFile, path.join(walCopyDir, 'studyreward.db-wal'));
        copiedWalBytes = fs.statSync(path.join(walCopyDir, 'studyreward.db-wal')).size;
      }
      fs.writeFileSync(go, '1');
    }
    check('en WAL med committed data kopierades utan SHM',
      prepared && copiedWalBytes > 0 && !fs.existsSync(path.join(walCopyDir, 'studyreward.db-shm')),
      JSON.stringify({ prepared, copiedWalBytes }));
    const walRun = runDb(walCopyDir);
    check('start med befintlig WAL men utan SHM lyckas', walRun.status === 0,
      walRun.stderr.slice(-400));
    let keeperRow = null;
    if (walRun.status === 0) {
      const db = new DatabaseSync(path.join(walCopyDir, 'studyreward.db'), { readOnly: true });
      try { keeperRow = db.prepare('SELECT v FROM keeper_t').get()?.v ?? null; } finally { db.close(); }
    }
    check('WAL-innehållet läses och databasen är hel efter återskapad SHM',
      keeperRow === 'KEEPER' && integrity(walCopyDir) === 'ok', String(keeperRow));
  }

  // ------------------------------ 7. SQLite-lås vid start (busy_timeout)
  {
    const lockDir = tempRoot('lock');
    check('låstestets databas skapas först', runDb(lockDir).status === 0);
    const ready = path.join(lockDir, '.locked');
    const lockerCode = `
      import { DatabaseSync } from 'node:sqlite';
      import fs from 'node:fs';
      const db = new DatabaseSync(process.env.K_DIR + '/studyreward.db');
      db.exec('PRAGMA busy_timeout = 5000');
      db.exec('BEGIN EXCLUSIVE');
      fs.writeFileSync(process.env.K_READY, '1');
      await new Promise((resolve) => setTimeout(resolve, 400));
      db.exec('ROLLBACK');
      db.close();
    `;
    const locker = spawn(process.execPath, ['--input-type=module', '-e', lockerCode], {
      cwd: os.tmpdir(),
      env: { ...envFor(lockDir), K_DIR: lockDir, K_READY: ready },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    keptChildren.push(locker);
    const locked = await waitFor(ready);
    const lockedRun = runDb(lockDir);
    check('en kort EXCLUSIVE-låsning väntas ut (busy_timeout) utan korruption',
      locked && lockedRun.status === 0,
      JSON.stringify({ locked, status: lockedRun.status, stderr: lockedRun.stderr.slice(-300) }));
    check('databasen är hel efter en samtidig låsning', integrity(lockDir) === 'ok');
  }

  // --------------------- 8. Processen dödas under pågående start/migrering
  {
    let kills = 0;
    let intact = 0;
    for (let round = 0; round < 3; round += 1) {
      const killDir = tempRoot(`kill-${round}`);
      const child = spawn(process.execPath, ['--input-type=module', '-e', openCode], {
        cwd: os.tmpdir(), env: envFor(killDir), stdio: ['ignore', 'pipe', 'pipe'],
      });
      await sleep(15);
      if (child.exitCode === null) {
        kills += 1;
        try { child.kill('SIGKILL'); } catch { /* redan borta */ }
      }
      await new Promise((resolve) => child.once('exit', resolve));
      const dbFile = path.join(killDir, 'studyreward.db');
      let ok = true;
      if (fs.existsSync(dbFile) && fs.statSync(dbFile).size > 0) {
        try { ok = integrity(killDir) === 'ok'; } catch { ok = false; }
      }
      if (ok) intact += 1;
    }
    check('en dödad start lämnar aldrig en korrupt databas', intact === 3,
      `intakta ${intact}/3, dödade ${kills}/3`);
    const afterKill = tempRoot('kill-restart');
    check('en ny start fungerar i en ren katalog efter dödade starter',
      runDb(afterKill).status === 0 && integrity(afterKill) === 'ok');
  }

  // -------------------------------- 9. Databassökvägen är en katalog
  const dirAsDb = tempRoot('dir-as-db');
  fs.mkdirSync(path.join(dirAsDb, 'studyreward.db'), { recursive: true });
  const dirRun = runDb(dirAsDb);
  check('en databassökväg som är en katalog avvisas',
    dirRun.status !== 0 && /inte en vanlig fil|är en katalog|EISDIR/i.test(dirRun.stderr),
    dirRun.stderr.slice(-400));
} finally {
  await killChildren();
  for (const dir of tempRoots) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
}

process.exit(summary() === 0 ? 0 : 1);
