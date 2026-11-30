#!/usr/bin/env node
// Delad logik för säkerhetskopiering, verifiering och återställning.
//
// Allt som rör en backup går genom den här filen, så att `backup.mjs --verify`
// och `restore.mjs` kontrollerar exakt samma saker. Verifieringen rör aldrig
// backupkatalogen: databasen och arkivet läses från privata kopior i en
// tillfällig katalog som städas innan processen avslutas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

export const BACKUP_FILES = ['studyreward.db', 'uploads.tar.gz', 'SHA256SUMS'];
export const SENSITIVE_FILES = ['studyreward.db', 'uploads.tar.gz'];
export const SQLITE_MAGIC = Buffer.from('SQLite format 3\0', 'latin1');
export const CORE_TABLES = ['users', 'profiles', 'sessions', 'quiz_attempts', 'points_ledger', 'uploads'];
export const CORE_COLUMNS = {
  users: ['id', 'email'],
  profiles: ['user_id'],
  sessions: ['user_id', 'expires_at'],
  quiz_attempts: ['id', 'user_id'],
  points_ledger: ['id', 'user_id'],
  uploads: ['id', 'user_id', 'size', 'file_path'],
};

// ------------------------------------------------------------ tillfälliga ytor
const tempDirs = new Set();
process.on('exit', () => {
  for (const dir of tempDirs) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
});

export function makeTempDir(prefix = 'sr-verify-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  // Registrera direkt: även om chmod skulle misslyckas ska katalogen städas.
  tempDirs.add(dir);
  try { fs.chmodSync(dir, 0o700); } catch { /* bästa ansträngning */ }
  return dir;
}

export function removeTempDir(dir) {
  tempDirs.delete(dir);
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
}

// ------------------------------------------------------------------- filhjälp
export function sha256File(file) {
  const hash = crypto.createHash('sha256');
  const fd = fs.openSync(file, 'r');
  try {
    const buffer = Buffer.allocUnsafe(1024 * 1024);
    let read;
    while ((read = fs.readSync(fd, buffer, 0, buffer.length, null)) > 0) {
      hash.update(buffer.subarray(0, read));
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest('hex');
}

export function fsyncFile(file) {
  const fd = fs.openSync(file, 'r');
  try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
}

export function fsyncDir(dir) {
  try {
    const fd = fs.openSync(dir, 'r');
    try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  } catch { /* vissa filsystem saknar stöd – inte ett säkerhetsproblem */ }
}

// fsyncar alla filer och kataloger i ett träd. Används innan ett namnbyte så att
// innehållet bevisligen ligger på disk när journalen säger att bytet är klart.
export function fsyncTree(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) fsyncTree(full);
    else if (entry.isFile()) fsyncFile(full);
  }
  fsyncDir(dir);
}

export function walkFiles(dir, base = dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(base, full).split(path.sep).join('/');
    if (entry.isDirectory()) {
      walkFiles(full, base, out);
    } else {
      const stat = fs.lstatSync(full);
      out.push({
        rel,
        size: stat.size,
        mode: stat.mode & 0o777,
        nlink: stat.nlink,
        isFile: stat.isFile(),
        isSymlink: stat.isSymbolicLink(),
      });
    }
  }
  return out;
}

// Fingeravtryck över innehållet (sökväg och storlek), utan behörigheter.
export function treeSignature(dir) {
  const files = walkFiles(dir).map((file) => `${file.rel}\u0000${file.size}`).sort();
  return {
    files: files.length,
    bytes: walkFiles(dir).reduce((sum, file) => sum + file.size, 0),
    digest: crypto.createHash('sha256').update(files.join('\n')).digest('hex'),
  };
}

// ------------------------------------------------------------------------ lås
// Ett exklusivt lås hindrar att en säkerhetskopiering och en återställning (eller
// två återställningar) kör samtidigt och byter ut data under varandra.
const LOCK_NAME = '.backup.lock';

function backupStamp() {
  return new Date().toISOString().replace(/[-:]/g, '').replace('.', '');
}

function processStartToken(pid) {
  try {
    const stat = fs.readFileSync(`/proc/${pid}/stat`, 'utf8');
    const end = stat.lastIndexOf(')');
    const fields = stat.slice(end + 2).trim().split(/\s+/);
    return fields[19] ?? null;
  } catch {
    return null;
  }
}

function readLockFile(file) {
  try {
    const raw = fs.readFileSync(file, 'utf8').trim();
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function lockHolderAlive(holder) {
  if (!holder || !Number.isInteger(holder.pid) || holder.pid <= 0) return false;
  try {
    process.kill(holder.pid, 0);
  } catch (error) {
    if (error.code !== 'EPERM') return false;
  }
  // Skydda mot återanvända pid:n: jämför processens starttid när /proc finns.
  if (holder.procStart) {
    const current = processStartToken(holder.pid);
    if (current && current !== holder.procStart) return false;
  }
  return true;
}

// Tar låset eller kastar ett fel med en tydlig förklaring. Returnerar ett objekt
// med release(); låset städas även automatiskt vid processens avslut.
export function acquireLock(dataDir, purpose) {
  const dir = path.resolve(dataDir);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = path.join(dir, LOCK_NAME);

  for (let attempt = 0; attempt < 3; attempt += 1) {
    let fd;
    try {
      fd = fs.openSync(file, 'wx', 0o600);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const holder = readLockFile(file);
      if (holder && lockHolderAlive(holder)) {
        throw new Error(`en annan ${holder.purpose || 'körning'} pågår redan (pid ${holder.pid}, startad ${holder.startedAt || 'okänd tid'}). Vänta tills den är klar. Om du vet att processen är död kan du ta bort ${file}.`);
      }
      if (!holder) {
        // Filen skapas och skrivs i två steg. Är den alldeles ny och oläsbar kan
        // en annan process vara mitt i det steget – avbryt hellre än att gissa.
        let age = Number.POSITIVE_INFINITY;
        try { age = Date.now() - fs.statSync(file).mtimeMs; } catch { /* försvann */ }
        if (age < 10_000) throw new Error(`låset ${file} finns men kan inte läsas ännu – en annan körning kan pågå. Vänta och försök igen.`);
      }
      try { fs.rmSync(file, { force: true }); } catch { /* försök igen */ }
      continue;
    }

    try {
      const payload = {
        pid: process.pid,
        procStart: processStartToken(process.pid),
        purpose,
        startedAt: new Date().toISOString(),
      };
      fs.writeFileSync(fd, `${JSON.stringify(payload, null, 2)}\n`);
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    fsyncDir(dir);

    const release = () => releaseLock(dir);
    process.on('exit', release);
    return {
      file,
      dir,
      release: () => {
        process.removeListener('exit', release);
        releaseLock(dir);
      },
    };
  }
  throw new Error(`kunde inte ta låset ${file} – en annan process håller det`);
}

// Tar bara bort låset om det tillhör den här processen.
export function releaseLock(dataDir) {
  const dir = path.resolve(dataDir);
  const file = path.join(dir, LOCK_NAME);
  try {
    const holder = readLockFile(file);
    if (holder && holder.pid !== process.pid) return;
    fs.rmSync(file, { force: true });
    fsyncDir(dir);
  } catch { /* redan borta */ }
}

export function assertTar() {
  try {
    execFileSync('tar', ['--version'], { stdio: 'pipe' });
  } catch {
    throw new Error('tar saknas i PATH. Återställningen kräver tar (GNU tar eller bsdtar) och avbryts därför.');
  }
}

const execErrorText = (error) => {
  const stderr = error?.stderr ? Buffer.from(error.stderr).toString('utf8').trim() : '';
  return stderr || error?.message || 'okänt fel';
};

// ---------------------------------------------------------------- TAR-läsning
// Läser både namn och typ (för att kunna avvisa symlänkar, hårda länkar och
// enheter). Katalogprefixet `./` normaliseras bort i stället för att ge falska fel.
export function readTarListing(archive) {
  assertTar();
  let nameOutput;
  let verboseOutput;
  try {
    nameOutput = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
  } catch (error) {
    throw new Error(`uppladdningsarkivet kan inte läsas: ${execErrorText(error)}`);
  }
  try {
    verboseOutput = execFileSync('tar', ['-tvzf', archive], { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
  } catch (error) {
    throw new Error(`uppladdningsarkivet kan inte listas: ${execErrorText(error)}`);
  }
  const names = nameOutput.split('\n').filter(Boolean);
  const verbose = verboseOutput.split('\n').filter(Boolean);
  if (names.length !== verbose.length) {
    throw new Error('tar gav olika många poster i namn- och typkontrollen – arkivet är inte tillförlitligt');
  }
  const entries = names.map((raw, index) => {
    let name = raw;
    while (name.startsWith('./')) name = name.slice(2);
    return { raw, name, type: verbose[index][0] };
  });
  return entries;
}

// ------------------------------------------------------------------ databasen
function tableColumns(db, table) {
  return db.prepare(`PRAGMA table_info("${table}")`).all().map((column) => column.name);
}

// Öppnar en kopia read-only. Returnerar allt verifieringen behöver veta.
export function inspectDatabase(dbFile) {
  const db = new DatabaseSync(dbFile, { readOnly: true });
  try {
    const integrity = db.prepare('PRAGMA integrity_check').get()?.integrity_check;
    const foreignKeyProblems = db.prepare('PRAGMA foreign_key_check').all().length;
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((row) => row.name);
    const counts = {};
    const missingTables = [];
    const missingColumns = [];
    for (const table of CORE_TABLES) {
      if (!tables.includes(table)) {
        missingTables.push(table);
        counts[table] = null;
        continue;
      }
      counts[table] = db.prepare(`SELECT COUNT(*) AS n FROM "${table}"`).get().n;
      const columns = tableColumns(db, table);
      for (const column of CORE_COLUMNS[table]) {
        if (!columns.includes(column)) missingColumns.push(`${table}.${column}`);
      }
    }
    const sessionColumns = tables.includes('sessions') ? tableColumns(db, 'sessions') : [];
    const uploadsRows = tables.includes('uploads')
      ? db.prepare('SELECT id, file_path, size FROM uploads').all().map((row) => ({
        id: row.id,
        filePath: row.file_path == null ? null : String(row.file_path),
        size: Number(row.size),
      }))
      : [];
    return {
      integrity,
      foreignKeyProblems,
      tables,
      counts,
      missingTables,
      missingColumns,
      hasRawTokenColumn: sessionColumns.includes('token'),
      uploadsRows,
      journalMode: db.prepare('PRAGMA journal_mode').get()?.journal_mode ?? null,
    };
  } finally {
    db.close();
  }
}

export function checkSqliteHeader(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const header = Buffer.alloc(SQLITE_MAGIC.length);
    const read = fs.readSync(fd, header, 0, header.length, 0);
    return read === header.length && header.equals(SQLITE_MAGIC);
  } finally {
    fs.closeSync(fd);
  }
}

// ---------------------------------------------------------------- verifiering
// Read-only kontroll av en befintlig backup. Rör varken backupkatalogen eller
// live-databasen: databasen och arkivet läses från privata kopior i /tmp.
export function verifyBackup(targetDir) {
  const dir = path.resolve(targetDir);
  const result = {
    dir,
    ok: false,
    problems: [],
    warnings: [],
    counts: {},
    integrity: null,
    archivedFiles: 0,
    archiveBytes: 0,
    expected: {},
    archiveSignature: null,
  };
  const problem = (message) => result.problems.push(message);
  const warning = (message) => result.warnings.push(message);

  try {
    assertTar();
    let stat;
    try { stat = fs.lstatSync(dir); } catch { problem(`hittar ingen backupkatalog på ${dir}`); }
    if (!stat) {
      result.ok = false;
      return result;
    }
    if (stat.isSymbolicLink()) problem('backupkatalogen är en symbolisk länk');
    if (!stat.isDirectory()) problem(`${dir} är inte en katalog`);
    if (!stat.isDirectory()) return result;

    if ((stat.mode & 0o077) !== 0) {
      warning(`backupkatalogen har vidare behörigheter än 700 (${(stat.mode & 0o777).toString(8)})`);
    }

    // Bara de tre förväntade filerna får finnas. Det avvisar kvarlämnade
    // WAL/SHM-filer och allt annat som inte hör till backupen.
    const present = new Map();
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      const entryStat = fs.lstatSync(full);
      if (entryStat.isSymbolicLink()) {
        problem(`${name} är en symbolisk länk – en backup får bara innehålla vanliga filer`);
        continue;
      }
      if (!BACKUP_FILES.includes(name)) {
        problem(`oväntad post i backupkatalogen: ${name} (backupen ska bara innehålla ${BACKUP_FILES.join(', ')})`);
        continue;
      }
      if (!entryStat.isFile()) {
        problem(`${name} är inte en vanlig fil`);
        continue;
      }
      present.set(name, entryStat);
      if (entryStat.size === 0) problem(`${name} är tom`);
      if ((entryStat.mode & 0o077) !== 0) {
        warning(`${name} är läsbar för fler än ägaren (${(entryStat.mode & 0o777).toString(8)})`);
      }
    }
    for (const name of BACKUP_FILES) {
      if (!present.has(name)) problem(`saknar ${name}`);
    }

    // SHA256SUMS: exakt de två filerna, en gång var, utan sökvägar.
    const sumsFile = path.join(dir, 'SHA256SUMS');
    if (present.has('SHA256SUMS')) {
      const listed = new Map();
      let lineNumber = 0;
      for (const raw of fs.readFileSync(sumsFile, 'utf8').split('\n')) {
        lineNumber += 1;
        const line = raw.trim();
        if (!line) continue;
        const match = /^([a-f0-9]{64})[ \t]+\*?(.+)$/i.exec(line);
        if (!match) {
          problem(`SHA256SUMS rad ${lineNumber} går inte att läsa`);
          continue;
        }
        let name = match[2].trim();
        while (name.startsWith('./')) name = name.slice(2);
        if (name.includes('/') || name.includes('\\') || path.isAbsolute(name)) {
          problem(`SHA256SUMS rad ${lineNumber} pekar utanför backupkatalogen: ${name}`);
          continue;
        }
        if (!SENSITIVE_FILES.includes(name)) {
          problem(`SHA256SUMS listar en fil som inte hör till backupen: ${name}`);
          continue;
        }
        if (listed.has(name)) {
          problem(`SHA256SUMS innehåller ${name} mer än en gång – vilken summa som gäller är oklart`);
          continue;
        }
        listed.set(name, match[1].toLowerCase());
      }
      for (const name of SENSITIVE_FILES) {
        if (!listed.has(name)) problem(`SHA256SUMS saknar post för ${name}`);
      }
      for (const [name, expected] of listed) {
        if (!present.has(name)) {
          problem(`SHA256SUMS listar ${name}, som saknas`);
          continue;
        }
        result.expected[name] = expected;
        let actual;
        try { actual = sha256File(path.join(dir, name)); }
        catch (error) { problem(`kunde inte läsa ${name}: ${error.message}`); continue; }
        if (actual !== expected) problem(`checksumman stämmer inte för ${name}`);
      }
    }

    // Databasen: kopiera först, öppna sedan kopian. Då kan verifieringen aldrig
    // skapa en -shm/-wal bredvid backupens databas.
    if (present.has('studyreward.db')) {
      const dbFile = path.join(dir, 'studyreward.db');
      if (!checkSqliteHeader(dbFile)) {
        problem('studyreward.db börjar inte med SQLites filhuvud – filen är inte en SQLite-databas');
      } else {
        const temp = makeTempDir('sr-verify-db-');
        try {
          const copy = path.join(temp, 'studyreward.db');
          fs.copyFileSync(dbFile, copy, fs.constants.COPYFILE_EXCL);
          fs.chmodSync(copy, 0o600);
          try {
            const inspected = inspectDatabase(copy);
            result.integrity = inspected.integrity;
            result.counts = inspected.counts;
            if (inspected.integrity !== 'ok') problem(`integritetskontrollen gav "${inspected.integrity}"`);
            if (inspected.foreignKeyProblems !== 0) problem(`främmande nycklar är trasiga i ${inspected.foreignKeyProblems} rad(er)`);
            if (inspected.missingTables.length) {
              problem(`databasen saknar appens tabeller: ${inspected.missingTables.join(', ')}`);
            }
            if (inspected.missingColumns.length) {
              problem(`databasen saknar kolumner som appen kräver: ${inspected.missingColumns.join(', ')}`);
            }
            if (inspected.hasRawTokenColumn) {
              warning('backupen är före M2 (rå token-kolumn) – kör verify-token-storage efter återställningen');
            }
            // Uppladdningarna kontrolleras mot databasens rader längre fram.
            result._uploadsRows = inspected.uploadsRows;
          } catch (error) {
            problem(`databasen kan inte läsas: ${error.message}`);
          }
        } finally {
          removeTempDir(temp);
        }
      }
    }

    // Uppladdningsarkivet: lista, avvisa osäkra poster, packa upp i en privat
    // katalog och jämför innehållet med både listan och databasens rader.
    if (present.has('uploads.tar.gz')) {
      const archive = path.join(dir, 'uploads.tar.gz');
      let entries = null;
      try {
        entries = readTarListing(archive);
      } catch (error) {
        problem(error.message);
      }
      if (entries) {
        const seen = new Set();
        const files = [];
        for (const entry of entries) {
          if (entry.type !== '-' && entry.type !== 'd') {
            const kinds = { l: 'symbolisk länk', h: 'hård länk', c: 'teckenenhet', b: 'blockenhet', p: 'named pipe' };
            problem(`uppladdningsarkivet innehåller en ${kinds[entry.type] || `okänd posttyp "${entry.type}"`}: ${entry.name}`);
            continue;
          }
          if (entry.name.startsWith('/') || entry.name.split('/').includes('..')) {
            problem(`uppladdningsarkivet innehåller en sökväg som pekar utanför data/uploads: ${entry.raw}`);
            continue;
          }
          if (entry.name !== 'uploads' && !entry.name.startsWith('uploads/')) {
            problem(`uppladdningsarkivet innehåller en post utanför uploads/: ${entry.name}`);
            continue;
          }
          if (seen.has(entry.name)) {
            problem(`uppladdningsarkivet innehåller ${entry.name} mer än en gång`);
            continue;
          }
          seen.add(entry.name);
          if (entry.type === '-') files.push(entry.name);
        }
        const fileSet = new Set(files);
        result.archivedFiles = files.length;

        if (result.expected['uploads.tar.gz']) {
          const temp = makeTempDir('sr-verify-tar-');
          try {
            const before = sha256File(archive);
            if (before !== result.expected['uploads.tar.gz']) {
              problem('uppladdningsarkivet ändrades under verifieringen');
            } else {
              const extractDir = path.join(temp, 'x');
              fs.mkdirSync(extractDir, { recursive: true, mode: 0o700 });
              let extractedOk = true;
              try {
                execFileSync('tar', ['-xzf', archive, '-C', extractDir], { stdio: 'pipe' });
              } catch (error) {
                extractedOk = false;
                problem(`uppladdningsarkivet kan inte packas upp: ${execErrorText(error)}`);
              }
              if (sha256File(archive) !== before) problem('uppladdningsarkivet ändrades under uppackningen');
              if (extractedOk) {
                const uploadsDir = path.join(extractDir, 'uploads');
                const extracted = fs.existsSync(uploadsDir) ? walkFiles(uploadsDir) : [];
                const extractedNames = new Set(extracted.map((file) => `uploads/${file.rel}`));
                for (const file of extracted) {
                  if (file.isSymlink || !file.isFile) problem(`uppackad post är inte en vanlig fil: uploads/${file.rel}`);
                  if (file.nlink > 1) problem(`uppackad fil har flera hårda länkar: uploads/${file.rel}`);
                }
                for (const name of files) {
                  if (!extractedNames.has(name)) problem(`arkivet listar ${name}, men filen finns inte i arkivet`);
                }
                for (const name of extractedNames) {
                  if (!fileSet.has(name)) problem(`arkivet innehåller ${name}, som inte fanns i listningen`);
                }
                result.archiveSignature = treeSignature(uploadsDir);
                result.archiveBytes = result.archiveSignature.bytes;
                // Varje uppladdning i databasen måste ha sin fil i arkivet.
                const rows = result._uploadsRows || [];
                for (const row of rows) {
                  if (!row.filePath) continue;
                  if (row.filePath.split('/').includes('..') || path.isAbsolute(row.filePath)) {
                    problem(`databasen pekar på en fil utanför uploads/: ${row.filePath}`);
                    continue;
                  }
                  const name = `uploads/${row.filePath}`;
                  if (!extractedNames.has(name)) {
                    problem(`databasen har en uppladdning som saknas i arkivet: ${row.filePath}`);
                    continue;
                  }
                  const entry = extracted.find((file) => `uploads/${file.rel}` === name);
                  if (entry && Number.isFinite(row.size) && entry.size !== row.size) {
                    problem(`storleken stämmer inte för ${row.filePath} (databasen ${row.size} B, arkivet ${entry.size} B)`);
                  }
                }
                const referenced = new Set(rows.filter((row) => row.filePath).map((row) => `uploads/${row.filePath}`));
                const orphans = [...extractedNames].filter((name) => !referenced.has(name));
                if (orphans.length) warning(`arkivet innehåller ${orphans.length} fil(er) som databasen inte refererar till`);
              }
            }
          } finally {
            removeTempDir(temp);
          }
        }
      }
    }
  } catch (error) {
    problem(`oväntat fel under verifieringen: ${error.message}`);
  }

  if (result.counts.uploads > 0 && result.archivedFiles === 0 && !result.problems.some((message) => message.includes('arkivet'))) {
    problem(`arkivet är tomt men databasen har ${result.counts.uploads} uppladdningar`);
  }
  delete result._uploadsRows;
  result.ok = result.problems.length === 0;
  return result;
}

// ------------------------------------------------------------- skapa en backup
// VACUUM INTO ger en konsekvent kopia: den läser en ögonblicksbild och skriver
// en helt ny databasfil, utan att kopiera WAL-sidor eller fria sidor.
export function createBackup({ dataDir, prefix = 'clean', keep = 5 }) {
  if (!/^[a-z][a-z0-9-]*$/.test(prefix)) throw new Error(`ogiltigt prefix: ${prefix}`);
  const resolvedDataDir = path.resolve(dataDir);
  const dbPath = path.join(resolvedDataDir, 'studyreward.db');
  const backupRoot = path.join(resolvedDataDir, 'backups');
  if (!fs.existsSync(dbPath)) throw new Error(`hittar ingen databas på ${dbPath}`);

  const stamp = backupStamp();
  const targetDir = path.join(backupRoot, `${prefix}-${stamp}`);
  if (fs.existsSync(targetDir)) throw new Error(`katalogen finns redan: ${targetDir}`);
  fs.mkdirSync(targetDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(targetDir, 0o700);
  const targetDb = path.join(targetDir, 'studyreward.db');
  const uploadsDir = path.join(resolvedDataDir, 'uploads');
  const uploadsArchive = path.join(targetDir, 'uploads.tar.gz');

  try {
    const source = new DatabaseSync(dbPath);
    try {
      source.exec(`VACUUM INTO '${targetDb.replace(/'/g, "''")}'`);
    } finally {
      source.close();
    }
    fs.chmodSync(targetDb, 0o600);
    fsyncFile(targetDb);

    // Saknas uploads-katalogen sparas ett tomt arkiv, så att backupen alltid
    // har samma tre filer och kan verifieras och återställas på samma sätt.
    const sourceUploads = walkFiles(uploadsDir);
    assertTar();
    if (fs.existsSync(uploadsDir)) {
      execFileSync('tar', ['-czf', uploadsArchive, '-C', resolvedDataDir, 'uploads'], { stdio: 'pipe' });
    } else {
      const emptyRoot = path.join(targetDir, '.empty');
      fs.mkdirSync(path.join(emptyRoot, 'uploads'), { recursive: true, mode: 0o700 });
      try {
        execFileSync('tar', ['-czf', uploadsArchive, '-C', emptyRoot, 'uploads'], { stdio: 'pipe' });
      } finally {
        fs.rmSync(emptyRoot, { recursive: true, force: true });
      }
    }
    fs.chmodSync(uploadsArchive, 0o600);
    fsyncFile(uploadsArchive);

    const archived = readTarListing(uploadsArchive).filter((entry) => entry.type === '-').length;
    if (archived !== sourceUploads.length) {
      throw new Error(`uppladdningsarkivet innehåller ${archived} filer men källan har ${sourceUploads.length}`);
    }

    const check = inspectDatabase(targetDb);
    if (check.integrity !== 'ok') throw new Error(`den nya kopian har integritetsfel: ${check.integrity}`);
    if (check.missingTables.length) throw new Error(`den nya kopian saknar tabeller: ${check.missingTables.join(', ')}`);
    if (check.foreignKeyProblems) throw new Error(`den nya kopian har ${check.foreignKeyProblems} trasiga främmande nycklar`);

    const sessionHashes = new DatabaseSync(targetDb, { readOnly: true });
    let hashes;
    try {
      hashes = new Set(sessionHashes.prepare('SELECT token_hash AS h FROM sessions').all().map((row) => row.h));
    } finally {
      sessionHashes.close();
    }
    const text = fs.readFileSync(targetDb).toString('latin1');
    const matches = text.match(/(?<![0-9a-fA-F])[0-9a-f]{64}(?![0-9a-fA-F])/g) || [];
    let rawTokens = 0;
    for (const candidate of new Set(matches)) {
      if (hashes.has(crypto.createHash('sha256').update(candidate).digest('hex'))) rawTokens += 1;
    }
    if (rawTokens !== 0) throw new Error(`kopian innehåller ${rawTokens} råa sessionstoken`);

    const sums = SENSITIVE_FILES
      .map((name) => `${sha256File(path.join(targetDir, name))}  ${name}`)
      .join('\n') + '\n';
    const sumsPath = path.join(targetDir, 'SHA256SUMS');
    const sumsTemp = `${sumsPath}.tmp`;
    fs.writeFileSync(sumsTemp, sums, { mode: 0o600 });
    fs.chmodSync(sumsTemp, 0o600);
    fsyncFile(sumsTemp);
    fs.renameSync(sumsTemp, sumsPath);
    fsyncDir(targetDir);
    fsyncDir(backupRoot);

    const verification = verifyBackup(targetDir);
    if (!verification.ok) {
      throw new Error(`den nya backupen klarade inte verifieringen: ${verification.problems.join('; ')}`);
    }

    const existing = fs.readdirSync(backupRoot)
      .filter((name) => new RegExp(`^${prefix}-\\d{8}T\\d{6,9}Z$`).test(name))
      .sort()
      .reverse();
    return {
      dir: targetDir,
      stamp,
      verification,
      counts: check.counts,
      integrity: check.integrity,
      archivedUploads: archived,
      sourceUploads: sourceUploads.length,
      rawTokens,
      keep,
      existing,
      extra: existing.slice(keep),
    };
  } catch (error) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    throw error;
  }
}

// --------------------------------------------------- uppladdningar utan databas
// Om databasfilen är borta men uppladdningarna finns räcker inte createBackup
// (den kräver en databas). Den här funktionen sparar uppladdningarna i en egen
// verifierad arkivkopia, så att de aldrig raderas utan att först ha säkrats.
export function createUploadsSnapshot({ dataDir, prefix = 'pre-restore-uploads' }) {
  if (!/^[a-z][a-z0-9-]*$/.test(prefix)) throw new Error(`ogiltigt prefix: ${prefix}`);
  const resolved = path.resolve(dataDir);
  const uploadsDir = path.join(resolved, 'uploads');
  if (!fs.existsSync(uploadsDir)) throw new Error(`hittar ingen uppladdningskatalog på ${uploadsDir}`);
  const backupRoot = path.join(resolved, 'backups');
  fs.mkdirSync(backupRoot, { recursive: true, mode: 0o700 });

  const stamp = backupStamp();
  const targetDir = path.join(backupRoot, `${prefix}-${stamp}`);
  if (fs.existsSync(targetDir)) throw new Error(`katalogen finns redan: ${targetDir}`);
  fs.mkdirSync(targetDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(targetDir, 0o700);
  fsyncDir(backupRoot);
  const archive = path.join(targetDir, 'uploads.tar.gz');
  const source = walkFiles(uploadsDir);

  try {
    assertTar();
    execFileSync('tar', ['-czf', archive, '-C', resolved, 'uploads'], { stdio: 'pipe' });
    fs.chmodSync(archive, 0o600);
    fsyncFile(archive);
    fsyncDir(targetDir);

    const listed = readTarListing(archive).filter((entry) => entry.type === '-');
    if (listed.length !== source.length) {
      throw new Error(`arkivet innehåller ${listed.length} filer men källan har ${source.length}`);
    }

    // Packa upp i en privat katalog och jämför med källan, så att kopian
    // bevisligen innehåller samma filer och storlekar.
    const temp = makeTempDir('sr-uploads-snapshot-');
    try {
      const extractDir = path.join(temp, 'x');
      fs.mkdirSync(extractDir, { recursive: true, mode: 0o700 });
      execFileSync('tar', ['-xzf', archive, '-C', extractDir], { stdio: 'pipe' });
      const extractedDir = path.join(extractDir, 'uploads');
      if (!fs.existsSync(extractedDir)) throw new Error('arkivet saknar katalogen uploads/');
      const extracted = walkFiles(extractedDir);
      for (const file of extracted) {
        if (!file.isFile || file.isSymlink) throw new Error(`uppladdningen uploads/${file.rel} är inte en vanlig fil och kan inte säkerhetskopieras`);
        if (file.nlink > 1) throw new Error(`uppladdningen uploads/${file.rel} har flera hårda länkar och kan inte säkerhetskopieras`);
      }
      const copy = treeSignature(extractedDir);
      const original = treeSignature(uploadsDir);
      if (copy.files !== original.files || copy.digest !== original.digest) {
        throw new Error('kopian stämmer inte med uppladdningarna');
      }
    } finally {
      removeTempDir(temp);
    }

    const sumsPath = path.join(targetDir, 'SHA256SUMS');
    const sumsTemp = `${sumsPath}.tmp`;
    fs.writeFileSync(sumsTemp, `${sha256File(archive)}  uploads.tar.gz\n`, { mode: 0o600 });
    fs.chmodSync(sumsTemp, 0o600);
    fsyncFile(sumsTemp);
    fs.renameSync(sumsTemp, sumsPath);
    fsyncDir(targetDir);
    fsyncDir(backupRoot);

    return {
      dir: targetDir,
      files: source.length,
      bytes: source.reduce((sum, file) => sum + file.size, 0),
      archive,
      integrity: 'ok',
    };
  } catch (error) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    throw error;
  }
}
