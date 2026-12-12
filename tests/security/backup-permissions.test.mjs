#!/usr/bin/env node
// H3.6.97: säkerhetskontroller för backupkatalogen.
//
// H3.6.96-fynd: en backupkatalog med mode 0755 gav bara en varning, och
// körningen fortsatte. Testerna nedan bevisar att både verktyget
// (scripts/backup.mjs) och det schemalagda jobbet (deploy/backup.sh) nu
// avbryter innan något skrivs eller godkänns.
//
// Allt arbete sker i en egen katalog under TMPDIR. Ingen live-databas, ingen
// riktig backup och ingen riktig Docker/offsite används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BACKUP = path.join(ROOT, 'scripts', 'backup.mjs');
const BACKUP_SH = path.join(ROOT, 'deploy', 'backup.sh');
const OFFSITE = path.join(ROOT, 'deploy', 'offsite-backup.sh');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-backup-perm-'));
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

const run = (command, args, { env = process.env, cwd = ROOT, timeout = 120_000, input } = {}) => {
  const result = spawnSync(command, args, {
    cwd, env, encoding: 'utf8', timeout, input,
  });
  return {
    status: result.status,
    out: `${result.stdout || ''}${result.stderr || ''}`,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
  };
};

const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const modeOf = (target) => fs.statSync(target).mode & 0o777;

// ------------------------------------------------------------- en datakatalog
const makeData = (label) => {
  const data = path.join(tmp, label, 'data');
  fs.mkdirSync(data, { recursive: true, mode: 0o700 });
  fs.chmodSync(data, 0o700);
  const db = new DatabaseSync(path.join(data, 'studyreward.db'));
  try {
    db.exec(`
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
      .run('perm-user', 'perm@example.test', 'hash', 'Perm', 'student', now);
    db.prepare('INSERT INTO profiles VALUES (?,?,?)').run('perm-user', 'goal', now);
  } finally {
    db.close();
  }
  fs.mkdirSync(path.join(data, 'uploads', 'perm-user'), { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(data, 'uploads', 'perm-user', 'anteckning.txt'), 'anteckning');
  return data;
};

const goodData = makeData('good');
const dbFile = path.join(goodData, 'studyreward.db');
const dbHashBefore = sha(dbFile);

// ------------------------------------------------------- 1. skapa med 0700
const created = run(process.execPath, [BACKUP, '--data-dir', goodData, '--keep', '2']);
const backupDir = /Backup: (.+)/.exec(created.stdout)?.[1]?.trim() || '';
check('backup.mjs: en privat datakatalog ger en backup', created.status === 0 && Boolean(backupDir),
  created.out.slice(-600));
check('backup.mjs: backupkatalogen är 700', Boolean(backupDir) && modeOf(backupDir) === 0o700,
  backupDir ? modeOf(backupDir).toString(8) : 'ingen katalog');
check('backup.mjs: databas, arkiv och checksummor är 600',
  ['studyreward.db', 'uploads.tar.gz', 'SHA256SUMS'].every(
    (name) => (fs.statSync(path.join(backupDir, name)).mode & 0o777) === 0o600),
  ['studyreward.db', 'uploads.tar.gz', 'SHA256SUMS']
    .map((name) => `${name}=${(fs.statSync(path.join(backupDir, name)).mode & 0o777).toString(8)}`)
    .join(', '));
check('backup.mjs: källdatabasen ändras inte av backupen', sha(dbFile) === dbHashBefore);
check('backup.mjs: den nya backupen verifieras med PASS',
  run(process.execPath, [BACKUP, '--verify', backupDir]).stdout.includes('PASS'));

// --------------------------------------- 2. verifiera en katalog med 0755
fs.chmodSync(backupDir, 0o755);
const looseDir = run(process.execPath, [BACKUP, '--verify', backupDir]);
check('verify: en katalog med 0755 underkänns (fail-closed)',
  looseDir.status === 1 && !/PASS:/.test(looseDir.out) && /grupp och andra/.test(looseDir.out),
  `${looseDir.status}\n${looseDir.out.slice(-400)}`);
check('verify: felet namnger katalogen och kräver 700',
  /behörigheterna 0755/.test(looseDir.out) && /kräver 0700/.test(looseDir.out), looseDir.out.slice(-400));

fs.chmodSync(backupDir, 0o750);
const groupDir = run(process.execPath, [BACKUP, '--verify', backupDir]);
check('verify: gruppläsbar 0750 underkänns', groupDir.status === 1 && /grupp och andra/.test(groupDir.out),
  `${groupDir.status}\n${groupDir.out.slice(-300)}`);

// ------------------------------------------- 3. verifiera en fil med 0644
fs.chmodSync(backupDir, 0o700);
const sumsPath = path.join(backupDir, 'SHA256SUMS');
fs.chmodSync(sumsPath, 0o644);
const looseFile = run(process.execPath, [BACKUP, '--verify', backupDir]);
check('verify: en fil med 0644 underkänns', looseFile.status === 1 && /SHA256SUMS/.test(looseFile.out),
  `${looseFile.status}\n${looseFile.out.slice(-300)}`);
fs.chmodSync(sumsPath, 0o600);

// ------------------------------------------------- 4. symlink som backupmål
const linkTarget = path.join(tmp, 'backup-link');
fs.symlinkSync(backupDir, linkTarget);
const linkRun = run(process.execPath, [BACKUP, '--verify', linkTarget]);
check('verify: en symlink som katalog underkänns', linkRun.status === 1 && /symbolisk länk/.test(linkRun.out),
  `${linkRun.status}\n${linkRun.out.slice(-300)}`);

// ------------------------------ 5. skapa när backups-katalogen är 0755
const looseData = makeData('loose');
const looseRoot = path.join(looseData, 'backups');
fs.mkdirSync(looseRoot, { recursive: true, mode: 0o755 });
fs.chmodSync(looseRoot, 0o755);
const looseCreate = run(process.execPath, [BACKUP, '--data-dir', looseData]);
check('create: en backups-katalog med 0755 avbryter körningen',
  looseCreate.status === 1 && !/Backup: /.test(looseCreate.stdout) && /grupp och andra/.test(looseCreate.out),
  `${looseCreate.status}\n${looseCreate.out.slice(-400)}`);
check('create: inget skrevs i den osäkra katalogen', fs.readdirSync(looseRoot).length === 0,
  fs.readdirSync(looseRoot).join(','));

// ------------------------------ 6. skapa när backups-katalogen är 0700
const tightData = makeData('tight');
const tightRoot = path.join(tightData, 'backups');
fs.mkdirSync(tightRoot, { recursive: true, mode: 0o700 });
fs.chmodSync(tightRoot, 0o700);
const tightCreate = run(process.execPath, [BACKUP, '--data-dir', tightData]);
check('create: en privat backups-katalog (0700) godkänns', tightCreate.status === 0 && /Backup: /.test(tightCreate.out),
  tightCreate.out.slice(-400));

// ------------------------------------ 7. källan öppnas read-only (statiskt)
const libSource = fs.readFileSync(path.join(ROOT, 'scripts', 'backup-lib.mjs'), 'utf8');
check('create: live-databasen öppnas med readOnly: true',
  /new DatabaseSync\(dbPath, \{ readOnly: true \}\)/.test(libSource));
check('create: läsläget är det som används för VACUUM INTO',
  /readOnly: true \}\);[\s\S]{0,200}VACUUM INTO/.test(libSource));

// ------------------------ 8. databassymlink som källa avvisas (ny kontroll)
const linkData = makeData('db-link');
fs.rmSync(path.join(linkData, 'studyreward.db'));
fs.symlinkSync(dbFile, path.join(linkData, 'studyreward.db'));
const dbLinkRun = run(process.execPath, [BACKUP, '--data-dir', linkData]);
check('create: en symlink till databasfilen avvisas',
  dbLinkRun.status === 1 && /symbolisk länk/.test(dbLinkRun.out) && !/Backup: /.test(dbLinkRun.stdout),
  dbLinkRun.out.slice(-300));

// ------------------------------ 9. argument parsas strikt (ny kontroll)
const unknownArg = run(process.execPath, [BACKUP, '--data-dir', goodData, '--fel']);
check('argument: en okänd flagga avvisas', unknownArg.status === 1 && /okänt argument: --fel/.test(unknownArg.out),
  unknownArg.out.slice(-200));
const missingValue = run(process.execPath, [BACKUP, '--keep']);
check('argument: ett saknat värde avvisas', missingValue.status === 1 && /kräver ett värde/.test(missingValue.out),
  missingValue.out.slice(-200));
const badKeep = run(process.execPath, [BACKUP, '--data-dir', goodData, '--keep', '0']);
check('argument: --keep 0 avvisas', badKeep.status === 1 && /--keep/.test(badKeep.out), badKeep.out.slice(-200));

// ------------------------------------------ 10. deploy/backup.sh: 0755 vs 0700
const bin = path.join(tmp, 'bin');
fs.mkdirSync(bin, { recursive: true });
const dockerLog = path.join(tmp, 'docker.log');
fs.writeFileSync(path.join(bin, 'docker'), `#!/usr/bin/env bash
set -u
printf '%s\\n' "$*" >>"${dockerLog}"
case " $* " in
  *" --verify "*) exit 0 ;;
  *" scripts/backup.mjs "*)
    ts="$(date -u +%Y%m%dT%H%M%S%NZ)"
    d="\${FAKE_BACKUP_DIR:?}/clean-$ts"
    mkdir -p "$d" || exit 1
    chmod 700 "$d"
    printf 'db' >"$d/studyreward.db"
    printf 'uploads' >"$d/uploads.tar.gz"
    ( cd "$d" && sha256sum studyreward.db uploads.tar.gz >SHA256SUMS ) || exit 1
    exit 0
    ;;
  *" rm "*) exit 0 ;;
esac
exit 0
`, { mode: 0o755 });

const shellData = makeData('shell');
const unsafeBackupDir = path.join(tmp, 'shell-backups-unsafe');
fs.mkdirSync(unsafeBackupDir, { recursive: true });
fs.chmodSync(unsafeBackupDir, 0o755);
const shellEnv = (backupDir, extra = {}) => ({
  ...process.env,
  PATH: `${bin}:${process.env.PATH}`,
  BACKUP_ENV_FILE: path.join(tmp, 'saknas-backup.env'),
  COMPOSE_DIR: ROOT,
  DATA_DIR: shellData,
  BACKUP_DIR: backupDir,
  KEEP: '2',
  OFFSITE_ENABLED: '0',
  OFFSITE_ALLOW_LOCAL_ONLY: '1',
  ALERT_WEBHOOK_URL: '',
  FAKE_BACKUP_DIR: backupDir,
  ...extra,
});

fs.rmSync(dockerLog, { force: true });
const unsafeRun = run('bash', [BACKUP_SH], { env: shellEnv(unsafeBackupDir) });
check('backup.sh: en BACKUP_DIR med 0755 avbryter (fail-closed)',
  unsafeRun.status !== 0 && !/OK:/.test(unsafeRun.stdout),
  `status=${unsafeRun.status}\n${unsafeRun.out.slice(-500)}`);
check('backup.sh: felet förklarar att grupp/andra inte får ha åtkomst',
  /behörigheterna 755/.test(unsafeRun.out) && /kräver 700/.test(unsafeRun.out),
  unsafeRun.out.slice(-400));
check('backup.sh: docker anropas aldrig för en osäker katalog',
  !fs.existsSync(dockerLog) || fs.readFileSync(dockerLog, 'utf8').trim() === '',
  fs.existsSync(dockerLog) ? fs.readFileSync(dockerLog, 'utf8').slice(-200) : 'ingen logg');

const safeBackupDir = path.join(tmp, 'shell-backups-safe');
fs.mkdirSync(safeBackupDir, { recursive: true, mode: 0o700 });
fs.chmodSync(safeBackupDir, 0o700);
fs.rmSync(dockerLog, { force: true });
const safeRun = run('bash', [BACKUP_SH], { env: shellEnv(safeBackupDir) });
check('backup.sh: en privat BACKUP_DIR (0700) körs',
  fs.existsSync(dockerLog) && fs.readFileSync(dockerLog, 'utf8').includes('scripts/backup.mjs'),
  `status=${safeRun.status}\n${safeRun.out.slice(-500)}`);
check('backup.sh: ingen OK-rad utan verifierad offsite (DELVIS)',
  safeRun.status === 3 && /DELVIS/.test(safeRun.stdout) && !/OK:/.test(safeRun.stdout),
  `status=${safeRun.status}`);

const symlinkBackupDir = path.join(tmp, 'shell-backups-link');
fs.symlinkSync(safeBackupDir, symlinkBackupDir);
const symlinkRun = run('bash', [BACKUP_SH], { env: shellEnv(symlinkBackupDir) });
check('backup.sh: en symlink som BACKUP_DIR avvisas',
  symlinkRun.status !== 0 && /symlink/.test(symlinkRun.out) && !/OK:/.test(symlinkRun.stdout),
  symlinkRun.out.slice(-400));

// Ägarbytet kräver root. Här simuleras rootläget med en id-attrapp: en ägare
// som inte matchar DATA_UID:DATA_GID ska avbryta. Den riktiga root-körningen
// (chown till 1000:1000) kan inte göras utan root och rapporteras som BLOCKED.
const fakeIdDir = path.join(tmp, 'fake-id');
fs.mkdirSync(fakeIdDir, { recursive: true });
fs.writeFileSync(path.join(fakeIdDir, 'id'), `#!/usr/bin/env bash
if [ "\${1:-}" = "-u" ]; then echo 0; exit 0; fi
exec /usr/bin/id "$@"
`, { mode: 0o755 });
const ownerRun = run('bash', [BACKUP_SH], {
  env: {
    ...shellEnv(safeBackupDir),
    PATH: `${fakeIdDir}:${bin}:${process.env.PATH}`,
    DATA_UID: '1',
    DATA_GID: '1',
  },
});
check('backup.sh: en ägare som inte matchar DATA_UID avbryts när skriptet kör som root',
  ownerRun.status !== 0 && /BACKUP_DIR=.* ägs av/.test(ownerRun.out) && !/OK:/.test(ownerRun.stdout),
  ownerRun.out.slice(-500));
note('root: chown av BACKUP_DIR till DATA_UID:DATA_GID',
  'testmiljön kör utan root (uid != 0); den positiva root-körningen är BLOCKED');

// ---------------------------------- 11. offsite: argument- och mottagarkontroll
const validBackup = backupDir;
const offsiteEnv = (extra = {}) => ({
  ...process.env,
  OFFSITE_ENCRYPTION: 'gpg',
  GPG_RECIPIENT: 'offsite-test@example.invalid',
  ...extra,
});
const extraArg = run('bash', [OFFSITE, validBackup, '--flag'], { env: offsiteEnv() });
check('offsite: ett extra argument avvisas',
  extraArg.status !== 0 && /exakt ett argument/.test(extraArg.out) && !/OK:/.test(extraArg.stdout),
  extraArg.out.slice(-300));

const dashSource = run('bash', [OFFSITE, '-backup'], { env: offsiteEnv() });
check('offsite: en källkatalog som börjar med "-" avvisas',
  dashSource.status !== 0 && /får inte börja med/.test(dashSource.out),
  dashSource.out.slice(-300));

const dashGpg = run('bash', [OFFSITE, validBackup], { env: offsiteEnv({ GPG_RECIPIENT: '-oops' }) });
check('offsite: en GPG-mottagare som börjar med "-" avvisas',
  dashGpg.status !== 0 && /GPG_RECIPIENT får inte börja med/.test(dashGpg.out) && !/OK:/.test(dashGpg.stdout),
  dashGpg.out.slice(-300));

const dashAge = run('bash', [OFFSITE, validBackup], {
  env: offsiteEnv({ OFFSITE_ENCRYPTION: 'age', GPG_RECIPIENT: '', AGE_RECIPIENT: '-age1testonly0000' }),
});
check('offsite: en age-mottagare som börjar med "-" avvisas',
  dashAge.status !== 0 && /AGE_RECIPIENT får inte börja med/.test(dashAge.out),
  dashAge.out.slice(-300));

const malformedAge = run('bash', [OFFSITE, validBackup], {
  env: offsiteEnv({ OFFSITE_ENCRYPTION: 'age', GPG_RECIPIENT: '', AGE_RECIPIENT: 'age1-x' }),
});
check('offsite: en age-mottagare med ogiltigt format avvisas',
  malformedAge.status !== 0 && /AGE_RECIPIENT har ogiltigt format/.test(malformedAge.out),
  malformedAge.out.slice(-300));

const realAge = run('bash', [OFFSITE, validBackup], {
  env: offsiteEnv({ OFFSITE_ENCRYPTION: 'age', GPG_RECIPIENT: '', AGE_RECIPIENT: '' }),
});
check('offsite: en saknad age-mottagare avvisas före packningen',
  realAge.status !== 0 && /AGE_RECIPIENT saknas/.test(realAge.out) && !/OK:/.test(realAge.stdout),
  realAge.out.slice(-300));

// rclone: en attrapp räcker – mottagaren ska prövas innan något kopieras.
const rcloneBin = path.join(tmp, 'rclone-bin');
fs.mkdirSync(rcloneBin, { recursive: true });
const rcloneLog = path.join(tmp, 'rclone.log');
fs.writeFileSync(path.join(rcloneBin, 'rclone'), `#!/usr/bin/env bash
printf '%s\\n' "$*" >>"${rcloneLog}"
exit 1
`, { mode: 0o755 });
// age-attrapp: kopierar indata till --output så att flödet når transporten
// utan att något riktigt kryptobibliotek eller någon riktig nyckel används.
fs.writeFileSync(path.join(rcloneBin, 'age'), `#!/usr/bin/env bash
set -u
out=""; input=""
while [ $# -gt 0 ]; do
  case "$1" in
    --output) out="$2"; shift 2 ;;
    --recipient) shift 2 ;;
    --encrypt) shift ;;
    *) input="$1"; shift ;;
  esac
done
[ -n "$out" ] && [ -n "$input" ] || exit 1
cp -- "$input" "$out"
`, { mode: 0o755 });
const dashRemote = run('bash', [OFFSITE, validBackup], {
  env: offsiteEnv({
    OFFSITE_ENCRYPTION: 'age',
    GPG_RECIPIENT: '',
    AGE_RECIPIENT: 'age1testonly0000000000000000000000000000000000000000000000000',
    OFFSITE_TRANSPORT: 'rclone',
    OFFSITE_RCLONE_REMOTE: '-evil:bucket',
    PATH: `${rcloneBin}:${process.env.PATH}`,
  }),
});
check('offsite: ett rclone-mål som börjar med "-" avvisas',
  dashRemote.status !== 0 && /OFFSITE_RCLONE_REMOTE får inte börja med/.test(dashRemote.out),
  dashRemote.out.slice(-400));
check('offsite: rclone anropas aldrig med det avvisade målet',
  !fs.existsSync(rcloneLog) || !fs.readFileSync(rcloneLog, 'utf8').includes('-evil'),
  fs.existsSync(rcloneLog) ? fs.readFileSync(rcloneLog, 'utf8') : 'ingen logg');

const traversalRemote = run('bash', [OFFSITE, validBackup], {
  env: offsiteEnv({
    OFFSITE_ENCRYPTION: 'age',
    GPG_RECIPIENT: '',
    AGE_RECIPIENT: 'age1testonly0000000000000000000000000000000000000000000000000',
    OFFSITE_TRANSPORT: 'rclone',
    OFFSITE_RCLONE_REMOTE: 'b2:bucket/../../etc',
    PATH: `${rcloneBin}:${process.env.PATH}`,
  }),
});
check('offsite: en rclone-sökväg med ".." avvisas',
  traversalRemote.status !== 0 && /får inte innehålla "\.\."/.test(traversalRemote.out),
  traversalRemote.out.slice(-400));

// -------------------------- 12. H3.6.98: --backup-dir och symlinkat mål
const help = run(process.execPath, [BACKUP, '--help']);
check('argument: --help visar --backup-dir och --verify',
  help.status === 0 && /--backup-dir/.test(help.out) && /--verify/.test(help.out), help.out.slice(0, 300));

const symlinkData = makeData('symlink-target');
const symlinkTargetDir = path.join(tmp, 'symlink-target', 'real-backups');
fs.mkdirSync(symlinkTargetDir, { recursive: true, mode: 0o700 });
fs.chmodSync(symlinkTargetDir, 0o700);
const symlinkOutput = path.join(tmp, 'symlink-target', 'backup-link');
fs.symlinkSync(symlinkTargetDir, symlinkOutput);
const symlinkCreate = run(process.execPath, [BACKUP, '--data-dir', symlinkData, '--backup-dir', symlinkOutput]);
check('create: en symlink som --backup-dir avvisas',
  symlinkCreate.status === 1 && /symbolisk länk/.test(symlinkCreate.out), symlinkCreate.out.slice(-300));
check('create: inget skrevs i symlinkens mål', fs.readdirSync(symlinkTargetDir).length === 0,
  fs.readdirSync(symlinkTargetDir).join(','));

// ------------------------------------------------------------ sammanfattning
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${pass} PASS, ${fail} FAIL`);
if (notVerified.length) console.log(`${notVerified.length} kontroll(er) markerade NOT VERIFIED (BLOCKED)`);
process.exit(fail === 0 ? 0 : 1);
