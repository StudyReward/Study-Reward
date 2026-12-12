#!/usr/bin/env node
// H3.6.98: backupjobbets skrivisolering, WAL-läsning och TOCTOU-skydd.
//
// Testet bevisar fyra saker som H3.6.97 bara antog:
//   1. En backup kan tas från en datakatalog som är ett riktigt read-only
//      bind mount, medan en skrivare har WAL öppen – utan att källan ändras.
//   2. En skrivning från backupjobbet till källan nekas av filsystemet.
//   3. Backupkatalogen öppnas och används via filhandtag, så en utbytt sökväg
//      (TOCTOU) inte kan styra skrivningen till en annan katalog.
//   4. Utdata hamnar bara i den skrivbara backupkatalogen, publiceras atomiskt
//      och lämnar ingen halv clean-* efter ett fel.
//
// Read-only-monteringen kräver Linux och user namespaces. Saknas det markeras
// de kontrollerna NOT VERIFIED i stället för att rapporteras som PASS.
// Allt arbete sker i en egen katalog under TMPDIR. Ingen live-databas används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BACKUP = path.join(ROOT, 'scripts', 'backup.mjs');
const BACKUP_SH = path.join(ROOT, 'deploy', 'backup.sh');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-backup-iso-'));
const notVerified = [];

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
const note = (name, why) => {
  notVerified.push(name);
  console.log(`NOT VERIFIED ${name}: ${why}`);
};

const run = (command, args, { env = process.env, cwd = ROOT, timeout = 180_000 } = {}) => {
  const result = spawnSync(command, args, { cwd, env, encoding: 'utf8', timeout });
  return {
    status: result.status,
    out: `${result.stdout || ''}${result.stderr || ''}`,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
  };
};

const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const modeOf = (target) => fs.statSync(target).mode & 0o777;
const uid = typeof process.getuid === 'function' ? process.getuid() : null;
const linux = process.platform === 'linux';
const hasUserns = linux && run('unshare', ['-rm', 'true'], { timeout: 20_000 }).status === 0;

function makeData(label) {
  const data = path.join(tmp, label, 'data');
  fs.mkdirSync(data, { recursive: true, mode: 0o700 });
  fs.chmodSync(data, 0o700);
  const db = new DatabaseSync(path.join(data, 'studyreward.db'));
  try {
    db.exec(`
      PRAGMA journal_mode=WAL;
      CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT NOT NULL, password_hash TEXT NOT NULL,
        display_name TEXT, role TEXT, created_at TEXT NOT NULL);
      CREATE TABLE profiles (user_id TEXT PRIMARY KEY, goal TEXT, created_at TEXT);
      CREATE TABLE sessions (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, token_hash TEXT,
        expires_at TEXT NOT NULL, created_at TEXT);
      CREATE TABLE quiz_attempts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at TEXT);
      CREATE TABLE points_ledger (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, points INTEGER, created_at TEXT);
      CREATE TABLE uploads (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, name TEXT, mime TEXT, kind TEXT,
        size INTEGER, text_content TEXT, file_path TEXT, created_at TEXT NOT NULL);
    `);
    const now = new Date().toISOString();
    db.prepare('INSERT INTO users VALUES (?,?,?,?,?,?)')
      .run('iso-user', 'iso@example.test', 'hash', 'Iso', 'student', now);
    db.prepare('INSERT INTO profiles VALUES (?,?,?)').run('iso-user', 'goal', now);
  } finally {
    db.close();
  }
  fs.mkdirSync(path.join(data, 'uploads', 'iso-user'), { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(data, 'uploads', 'iso-user', 'anteckning.txt'), 'anteckning');
  return data;
}

const makeBackupRoot = (label) => {
  const dir = path.join(tmp, label, 'backups');
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  fs.chmodSync(dir, 0o700);
  return dir;
};

const newBackupDir = (root) => {
  const name = fs.readdirSync(root).find((entry) => /^clean-\d{8}T\d{6,9}Z$/.test(entry));
  return name ? path.join(root, name) : null;
};

// ---------------------------------------------------------------- 1. standard
const dataA = makeData('default');
const dbHashA = sha(path.join(dataA, 'studyreward.db'));
const defaultRun = run(process.execPath, [BACKUP, '--data-dir', dataA, '--keep', '2']);
const defaultDir = /Backup: (.+)/.exec(defaultRun.stdout)?.[1]?.trim() ?? '';
check('standard: en backup skapas i <data-dir>/backups utan --backup-dir',
  defaultRun.status === 0 && defaultDir.startsWith(`${path.join(dataA, 'backups')}${path.sep}clean-`),
  defaultRun.out.slice(-400));
check('standard: källdatabasen ändras inte', sha(path.join(dataA, 'studyreward.db')) === dbHashA);
check('standard: backupen verifieras', defaultDir
  ? run(process.execPath, [BACKUP, '--verify', defaultDir]).stdout.includes('PASS')
  : false);

// ------------------------------------------- 2. utdata utanför datakatalogen
const dataB = makeData('external');
const rootB = makeBackupRoot('external');
const listedBefore = fs.readdirSync(dataB).sort();
const beforeB = {
  db: sha(path.join(dataB, 'studyreward.db')),
  uploads: sha(path.join(dataB, 'uploads', 'iso-user', 'anteckning.txt')),
};
const externalRun = run(process.execPath, [BACKUP, '--data-dir', dataB, '--backup-dir', rootB, '--keep', '2']);
const externalDir = newBackupDir(rootB);
check('extern: backupen hamnar i --backup-dir', externalRun.status === 0 && Boolean(externalDir),
  externalRun.out.slice(-400));
check('extern: ingen backupkatalog skapas i datakatalogen',
  !fs.readdirSync(dataB).some((name) => /^backups$/.test(name))
  && fs.readdirSync(rootB).some((name) => /^clean-/.test(name)),
  fs.readdirSync(dataB).join(','));
check('extern: databas och uppladdning är oförändrade',
  sha(path.join(dataB, 'studyreward.db')) === beforeB.db
  && sha(path.join(dataB, 'uploads', 'iso-user', 'anteckning.txt')) === beforeB.uploads);
check('extern: katalogen är 0700 och filerna 0600',
  Boolean(externalDir) && modeOf(externalDir) === 0o700
  && ['studyreward.db', 'uploads.tar.gz', 'SHA256SUMS']
    .every((name) => modeOf(path.join(externalDir, name)) === 0o600));

// ------------------------------------- 3. backupkatalog inuti uploads avvisas
const dataC = makeData('uploads-root');
const insideUploads = path.join(dataC, 'uploads', 'backups');
const insideRun = run(process.execPath, [BACKUP, '--data-dir', dataC, '--backup-dir', insideUploads]);
check('skydd: --backup-dir inuti uploads/ avvisas',
  insideRun.status === 1 && /uploads\//.test(insideRun.out) && !fs.existsSync(insideUploads),
  insideRun.out.slice(-300));

// -------------------------------- 4. deskriptorbaserat skydd mot utbytt sökväg
const { openVerifiedDirectory, assertBackupDirectorySafe } = await import(
  pathToFileURL(path.join(ROOT, 'scripts', 'backup-permissions.mjs')).href
);
const { cleanupStalePartials } = await import(
  pathToFileURL(path.join(ROOT, 'scripts', 'backup-lib.mjs')).href
);
check('modul: städningen är exporterad från backup-lib', typeof cleanupStalePartials === 'function');
const swapRoot = path.join(tmp, 'swap');
const realDir = path.join(swapRoot, 'real');
const decoyDir = path.join(swapRoot, 'decoy');
fs.mkdirSync(realDir, { recursive: true, mode: 0o700 });
fs.mkdirSync(decoyDir, { recursive: true, mode: 0o700 });
fs.chmodSync(realDir, 0o700);
fs.chmodSync(decoyDir, 0o700);
const handle = openVerifiedDirectory(realDir);
// Byt ut sökvägen efter kontrollen: den verifierade katalogen flyttas och en
// annan katalog med samma namn sätts in.
fs.renameSync(realDir, path.join(swapRoot, 'moved'));
fs.renameSync(decoyDir, realDir);
fs.writeFileSync(path.join(handle.path, 'bevis.txt'), 'verifierad');
handle.close();
check('TOCTOU: skrivning via handtaget hamnar i den verifierade katalogen',
  fs.existsSync(path.join(swapRoot, 'moved', 'bevis.txt'))
  && !fs.existsSync(path.join(realDir, 'bevis.txt')),
  fs.readdirSync(realDir).join(','));

const linkRoot = path.join(tmp, 'link-root');
fs.symlinkSync(path.join(swapRoot, 'moved'), linkRoot);
let symlinkError = null;
try { openVerifiedDirectory(linkRoot); } catch (error) { symlinkError = error; }
check('TOCTOU: en symlink som backupkatalog avvisas av openVerifiedDirectory',
  Boolean(symlinkError) && /symbolisk länk/.test(symlinkError.message), symlinkError?.message ?? 'ingen');

// H3.6.99: create-vägen fick inte chmod:a via sökväg. En planterad länk ska
// avvisas, och målets mode ska vara oförändrat.
const plantParent = path.join(tmp, 'plant');
fs.mkdirSync(plantParent, { mode: 0o700 });
const victim = path.join(plantParent, 'victim');
fs.mkdirSync(victim, { mode: 0o755 });
fs.chmodSync(victim, 0o755);
const planted = path.join(plantParent, 'backup-root');
fs.symlinkSync(victim, planted);
let plantError = null;
try { openVerifiedDirectory(planted, { create: true }); } catch (error) { plantError = error; }
check('TOCTOU: en planterad symlink vid create avvisas',
  Boolean(plantError) && /symbolisk länk/.test(plantError.message), plantError?.message ?? 'ingen');
check('TOCTOU: länkmålets mode ändras inte av create',
  (fs.statSync(victim).mode & 0o777) === 0o755, (fs.statSync(victim).mode & 0o777).toString(8));

// Skapandevägen får inte chmod:a via en sökväg någonstans i modulen; ett sådant
// anrop följer en symbolisk länk. Modet sätts bara på filhandtaget.
const permissionsSource = fs.readFileSync(
  path.join(ROOT, 'scripts', 'backup-permissions.mjs'), 'utf8',
);
check('TOCTOU: modulen använder fchmodSync och aldrig chmodSync på en sökväg',
  /fchmodSync\(/.test(permissionsSource) && !/[^f]chmodSync\(/.test(permissionsSource));

let modeError = null;
const looseRoot = path.join(tmp, 'loose-root');
fs.mkdirSync(looseRoot, { recursive: true, mode: 0o755 });
fs.chmodSync(looseRoot, 0o755);
try { assertBackupDirectorySafe(looseRoot); } catch (error) { modeError = error; }
check('ägare/mode: 0755 avvisas med krav på 0700',
  Boolean(modeError) && /behörigheterna 0755/.test(modeError.message) && /kräver 0700/.test(modeError.message),
  modeError?.message ?? 'ingen');

let ownerError = null;
try { assertBackupDirectorySafe(makeBackupRoot('owner'), { expectedUid: (uid ?? 0) + 4242 }); }
catch (error) { ownerError = error; }
check('ägare: en katalog som ägs av fel uid avvisas',
  Boolean(ownerError) && /ägs av uid/.test(ownerError.message), ownerError?.message ?? 'ingen');

// ------------------------------------------------- 5. städning av partial-katalog
const cleanRoot = makeBackupRoot('cleanup');
const oldPartial = path.join(cleanRoot, '.clean-20260101T000000Z.partial');
const freshPartial = path.join(cleanRoot, '.clean-20260101T000001Z.partial');
fs.mkdirSync(oldPartial, { mode: 0o700 });
fs.mkdirSync(freshPartial, { mode: 0o700 });
const old = new Date(Date.now() - 7 * 3600_000);
fs.utimesSync(oldPartial, old, old);
const removed = cleanupStalePartials(cleanRoot);
check('städning: en gammal partial-katalog tas bort', removed === 1 && !fs.existsSync(oldPartial));
check('städning: en färsk partial-katalog (pågående körning) lämnas kvar', fs.existsSync(freshPartial));
fs.rmSync(freshPartial, { recursive: true, force: true });

// ---------------------------------- 6. read-only mount med aktiv WAL-skrivare
const writerScript = path.join(tmp, 'writer.mjs');
fs.writeFileSync(writerScript, `
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(process.argv[2]);
db.exec('PRAGMA journal_mode=WAL; PRAGMA wal_autocheckpoint=0;');
let writes = 0;
const timer = setInterval(() => {
  try { db.prepare('INSERT INTO points_ledger (id, user_id, points, created_at) VALUES (?,?,?,?)')
    .run('w-' + writes, 'iso-user', 1, new Date().toISOString()); writes += 1; }
  catch (error) { console.error('WRITE_ERROR', error.message); }
}, 20);
console.log('READY');
setInterval(() => {}, 1000);
process.on('SIGTERM', () => { console.log('WRITES', writes); db.close(); process.exit(0); });
`);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

if (hasUserns) {
  const dataRo = makeData('readonly');
  const listedBeforeRo = fs.readdirSync(dataRo).sort();
  const mountPoint = path.join(tmp, 'readonly', 'mnt');
  fs.mkdirSync(mountPoint, { recursive: true, mode: 0o700 });
  const rootRo = makeBackupRoot('readonly');
  const hashes = {
    db: sha(path.join(dataRo, 'studyreward.db')),
    wal: fs.existsSync(path.join(dataRo, 'studyreward.db-wal')) ? sha(path.join(dataRo, 'studyreward.db-wal')) : null,
    shm: fs.existsSync(path.join(dataRo, 'studyreward.db-shm')) ? sha(path.join(dataRo, 'studyreward.db-shm')) : null,
    upload: sha(path.join(dataRo, 'uploads', 'iso-user', 'anteckning.txt')),
  };

  const mountAndFor = (source, target, command) => [
    'bash', '-c',
    `set -e; mount --bind '${source}' '${target}'; mount -o remount,ro,bind '${target}'; ${command}`,
  ];
  const mountAnd = (command) => mountAndFor(dataRo, mountPoint, command);
  const writeProbe = run('unshare', ['-rm', ...mountAnd(
    `if touch '${mountPoint}/probe' 2>/dev/null; then echo WRITE_ALLOWED; exit 9; else echo WRITE_BLOCKED; fi`,
  )], { timeout: 30_000 });
  check('read-only: en skrivning till källan nekas av filsystemet (EROFS)',
    writeProbe.status === 0 && /WRITE_BLOCKED/.test(writeProbe.out) && !/WRITE_ALLOWED/.test(writeProbe.out),
    writeProbe.out);

  const readonlyRun = run('unshare', ['-rm', ...mountAnd(
    `cd '${ROOT}' && node '${BACKUP}' --data-dir '${mountPoint}' --backup-dir '${rootRo}' --keep 2`,
  )], { timeout: 120_000 });
  const readonlyDir = newBackupDir(rootRo);
  check('read-only: backupen skapas från en read-only monterad datakatalog',
    readonlyRun.status === 0 && Boolean(readonlyDir), readonlyRun.out.slice(-500));
  check('read-only: källans DB/WAL/SHM/uppladdning är oförändrade (hash)',
    sha(path.join(dataRo, 'studyreward.db')) === hashes.db
    && (hashes.wal === null || sha(path.join(dataRo, 'studyreward.db-wal')) === hashes.wal)
    && (hashes.shm === null || sha(path.join(dataRo, 'studyreward.db-shm')) === hashes.shm)
    && sha(path.join(dataRo, 'uploads', 'iso-user', 'anteckning.txt')) === hashes.upload);
  check('read-only: backupen är komplett och verifierad',
    Boolean(readonlyDir) && run(process.execPath, [BACKUP, '--verify', readonlyDir]).stdout.includes('PASS'));
  check('read-only: inget lås skapas i den skrivskyddade datakatalogen',
    readonlyRun.out.includes('read-only') && !fs.existsSync(path.join(dataRo, '.backup.lock')),
    readonlyRun.out.slice(-300));
  check('read-only: datakatalogen får inga nya filer (inte ens -shm/-wal)',
    JSON.stringify(fs.readdirSync(dataRo).sort()) === JSON.stringify(listedBeforeRo),
    fs.readdirSync(dataRo).join(','));

  // Aktiv skrivare utanför namnrymden medan backupen läser via read-only-mounten.
  const dataLive = makeData('active-writer');
  const liveMount = path.join(tmp, 'active-writer', 'mnt');
  fs.mkdirSync(liveMount, { recursive: true, mode: 0o700 });
  const rootLive = makeBackupRoot('active-writer');
  const writer = spawn(process.execPath, [writerScript, path.join(dataLive, 'studyreward.db')], {
    cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'],
  });
  let writerOut = '';
  let writerErr = '';
  writer.stdout.on('data', (chunk) => { writerOut += chunk.toString(); });
  writer.stderr.on('data', (chunk) => { writerErr += chunk.toString(); });
  for (let i = 0; i < 100 && !writerOut.includes('READY'); i += 1) await sleep(50);
  await sleep(300);
  const beforeLive = (() => {
    const db = new DatabaseSync(path.join(dataLive, 'studyreward.db'), { readOnly: true });
    try { return Number(db.prepare('SELECT COUNT(*) AS n FROM points_ledger').get().n); } finally { db.close(); }
  })();
  const liveRun = run('unshare', ['-rm', ...mountAndFor(
    dataLive, liveMount,
    `cd '${ROOT}' && node '${BACKUP}' --data-dir '${liveMount}' --backup-dir '${rootLive}' --keep 2`,
  )], { timeout: 120_000 });
  await sleep(300);
  writer.kill('SIGTERM');
  await new Promise((resolve) => writer.on('exit', resolve));
  const liveDir = newBackupDir(rootLive);
  const snapshotCount = liveDir ? (() => {
    const db = new DatabaseSync(path.join(liveDir, 'studyreward.db'), { readOnly: true });
    try { return Number(db.prepare('SELECT COUNT(*) AS n FROM points_ledger').get().n); } finally { db.close(); }
  })() : -1;
  check('aktiv skrivare: backupen blir konsekvent medan appen skriver',
    liveRun.status === 0 && /integrity=ok/.test(liveRun.stdout) && snapshotCount >= beforeLive,
    `${liveRun.out.slice(-400)}\nföre=${beforeLive} kopia=${snapshotCount}`);
  check('aktiv skrivare: appens skrivningar blockeras inte av backupen',
    !/WRITE_ERROR/.test(writerErr), writerErr.slice(0, 400));
  check('aktiv skrivare: skrivaren fortsatte efter backupen',
    /WRITES [1-9]/.test(writerOut), writerOut.slice(-120));

  // ENOSPC: en tmpfs på 1 MiB kan inte rymma arkivet. Ingen halv clean-* får synas.
  const dataFull = makeData('enospc');
  const smallRoot = path.join(tmp, 'enospc', 'small');
  fs.mkdirSync(smallRoot, { recursive: true, mode: 0o700 });
  const filler = path.join(dataFull, 'uploads', 'iso-user', 'stor.bin');
  fs.writeFileSync(filler, crypto.randomBytes(3 * 1024 * 1024));
  const enospcRun = run('unshare', ['-rm', 'bash', '-c',
    `set -e; mount -t tmpfs -o size=1m,mode=0700 tmpfs '${smallRoot}'; ` +
    `cd '${ROOT}'; rc=0; node '${BACKUP}' --data-dir '${dataFull}' --backup-dir '${smallRoot}' --keep 1 || rc=$?; ` +
    `[ "$rc" -ne 0 ] || { echo BACKUP_SUCCEEDED; exit 7; }; ` +
    `if ls -A '${smallRoot}' | grep -q '^clean-'; then echo PUBLISHED; exit 8; fi; ` +
    `if ls -A '${smallRoot}' | grep -q partial; then echo PARTIAL_LEFT; exit 9; fi; echo NO_OUTPUT`,
  ], { timeout: 120_000 });
  check('ENOSPC: ett fullt mål avbryter med fel och utan Backup:-rad',
    enospcRun.status === 0 && /NO_OUTPUT/.test(enospcRun.out) && !/Backup: /.test(enospcRun.out),
    enospcRun.out.slice(-500));
  check('ENOSPC: ingen färdig clean-*-katalog publicerades och ingen partial lämnades',
    !/PUBLISHED|PARTIAL_LEFT/.test(enospcRun.out), enospcRun.out.slice(-300));
} else {
  note('read-only bind mount, aktiv WAL-skrivare och ENOSPC',
    'user namespaces (unshare -rm) är inte tillgängliga i den här miljön');
}

// ------------------------------------------- 7. samtidiga körningar och lås
const dataLock = makeData('lock');
const rootLock = makeBackupRoot('lock');
const lockFile = path.join(rootLock, '.backup.lock');
const procStart = (() => {
  try {
    const stat = fs.readFileSync('/proc/self/stat', 'utf8');
    return stat.slice(stat.lastIndexOf(')') + 2).trim().split(/\s+/)[19] ?? null;
  } catch { return null; }
})();
fs.writeFileSync(lockFile, JSON.stringify({ pid: process.pid, procStart, purpose: 'säkerhetskopiering', startedAt: new Date().toISOString() }));
const lockedRun = run(process.execPath, [BACKUP, '--data-dir', dataLock, '--backup-dir', rootLock]);
check('lås: en pågående backup stoppar en andra körning',
  lockedRun.status === 1 && /pågår redan/.test(lockedRun.out) && !newBackupDir(rootLock),
  lockedRun.out.slice(-300));
fs.writeFileSync(lockFile, JSON.stringify({ pid: 999_999, procStart: '0', purpose: 'säkerhetskopiering', startedAt: new Date().toISOString() }));
const staleRun = run(process.execPath, [BACKUP, '--data-dir', dataLock, '--backup-dir', rootLock]);
check('lås: ett lås från en död process återtas',
  staleRun.status === 0 && Boolean(newBackupDir(rootLock)), staleRun.out.slice(-300));

// En låsfil i en read-only datakatalog kan inte skapas. Finns den ändå (en
// pågående återställning) får backupen inte köra vidare.
if (hasUserns) {
  const dataBusy = makeData('restore-lock');
  const rootBusy = makeBackupRoot('restore-lock');
  const mountBusy = path.join(tmp, 'restore-lock', 'mnt');
  fs.mkdirSync(mountBusy, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(dataBusy, '.backup.lock'), JSON.stringify({ pid: 1, purpose: 'återställning' }));
  const busyRun = run('unshare', ['-rm', 'bash', '-c',
    `set -e; mount --bind '${dataBusy}' '${mountBusy}'; mount -o remount,ro,bind '${mountBusy}'; ` +
    `cd '${ROOT}' && node '${BACKUP}' --data-dir '${mountBusy}' --backup-dir '${rootBusy}'`,
  ], { timeout: 60_000 });
  check('lås: en låsfil från en pågående återställning stoppar backupen',
    busyRun.status === 1 && /återställning/.test(busyRun.out) && !newBackupDir(rootBusy),
    busyRun.out.slice(-300));
}

// --------------------------------------------- 8. --verify skriver ingenting
const verifyRoot = makeBackupRoot('verify');
run(process.execPath, [BACKUP, '--data-dir', makeData('verify'), '--backup-dir', verifyRoot]);
const verifyDir = newBackupDir(verifyRoot);
const listOf = (dir) => fs.readdirSync(dir).sort()
  .map((name) => {
    const stat = fs.statSync(path.join(dir, name));
    return `${name}:${stat.size}:${stat.mtimeMs}:${sha(path.join(dir, name))}`;
  }).join('|');
const beforeVerify = listOf(verifyDir);
const verifyRun = run(process.execPath, [BACKUP, '--verify', verifyDir]);
check('verify: en riktig backup godkänns', verifyRun.status === 0 && /PASS:/.test(verifyRun.stdout));
check('verify: backupkatalogen ändras inte av verifieringen',
  listOf(verifyDir) === beforeVerify && !fs.existsSync(path.join(verifyDir, 'studyreward.db-wal')));

// -------------------------------- 9. backup.sh: read-only-kontroll före backup
const bin = path.join(tmp, 'bin');
fs.mkdirSync(bin, { recursive: true });
const dockerLog = path.join(tmp, 'docker.log');
fs.writeFileSync(path.join(bin, 'docker'), `#!/usr/bin/env bash
printf '%s\\n' "$*" >>"${dockerLog}"
case "$*" in
  *.studyreward-write-probe*) exit 9 ;;
  *) exit 0 ;;
esac
`, { mode: 0o755 });
const shellData = makeData('shell-ro');
const shellRoot = makeBackupRoot('shell-ro');
const shellEnv = {
  ...process.env,
  PATH: `${bin}:${process.env.PATH}`,
  BACKUP_ENV_FILE: path.join(tmp, 'saknas.env'),
  COMPOSE_DIR: ROOT,
  DATA_DIR: shellData,
  BACKUP_DIR: shellRoot,
  KEEP: '1',
  OFFSITE_ENABLED: '0',
  OFFSITE_ALLOW_LOCAL_ONLY: '1',
  ALERT_WEBHOOK_URL: '',
};
const roRun = run('bash', [BACKUP_SH], { env: shellEnv });
check('backup.sh: en skrivbar datakatalog i backupjobbet avbryter före backupen',
  roRun.status !== 0 && /SKRIVBAR/.test(roRun.out) && !/OK:/.test(roRun.stdout), roRun.out.slice(-400));
check('backup.sh: ingen säkerhetskopia skapas efter ett misslyckat skrivskyddstest',
  !fs.readdirSync(shellRoot).some((name) => /^clean-/.test(name))
  && !fs.readFileSync(dockerLog, 'utf8').includes('scripts/backup.mjs'),
  fs.readdirSync(shellRoot).join(','));

// ------------------------------------------------------ 10. statisk compose
const compose = fs.readFileSync(path.join(ROOT, 'docker-compose.yml'), 'utf8');
const backupBlock = (() => {
  const start = compose.indexOf('  backup:');
  const rest = compose.slice(start + 1);
  const next = rest.search(/\n {2}[a-z][a-z0-9_-]*:\s*\n/);
  return next === -1 ? rest : rest.slice(0, next);
})();
check('compose: backupjobbet monterar datakatalogen :ro',
  /STUDYREWARD_DATA_DIR:-[^}]*}:\/var\/lib\/studyreward:ro/.test(backupBlock), backupBlock.slice(0, 400));
check('compose: backupjobbet monterar en separat skrivbar backupkatalog på /backup',
  /STUDYREWARD_BACKUP_DIR:-[^}]*}:\/backup\s*$/m.test(backupBlock), backupBlock.slice(0, 400));
check('compose: backupjobbet skriver till --backup-dir /backup',
  /--backup-dir", "\/backup"/.test(backupBlock));
check('compose: en separat restore-tjänst har datakatalogen skrivbar',
  /\n  restore:\n/.test(compose) && /STUDYREWARD_DATA_DIR:-[^}]*}:\/var\/lib\/studyreward\s*$/m.test(
    compose.slice(compose.indexOf('  restore:')),
  ));
const backupShSource = fs.readFileSync(BACKUP_SH, 'utf8');
check('backup.sh: skrivskyddet prövas i den riktiga containern före varje körning',
  /require_readonly_source_mount/.test(backupShSource)
  && /studyreward-write-probe/.test(backupShSource)
  && /--backup-dir \/backup/.test(backupShSource));
check('backup.sh: verifieringen använder den container-synliga backupkatalogen',
  /--verify "\/backup\/\$newest"/.test(backupShSource));

// ------------------------------------------------------------ sammanfattning
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${pass} PASS, ${fail} FAIL`);
if (notVerified.length) console.log(`${notVerified.length} kontroll(er) markerade NOT VERIFIED (BLOCKED)`);
process.exit(fail === 0 ? 0 : 1);
