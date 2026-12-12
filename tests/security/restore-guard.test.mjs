#!/usr/bin/env node
// H3.6.90 – oberoende granskning av restore-skyddet.
//
// Täcker fyra lager:
//   1. Skyddsmodulen scripts/restore-paths.mjs (UID/GID, målkatalog, chown-omfång).
//   2. Root-spärren och --allow-root, med en injicerad "root" (process.getuid=0)
//      eftersom testsviten aldrig kör som root på riktigt.
//   3. Körande app: öppna DB-handtag via en symbolisk länk, samt låsta länkar i
//      datakatalogen.
//   4. deploy/backup.sh: DATA_UID/DATA_GID och BACKUP_DIR valideras före chown.
//
// Allt körs i isolerade kataloger under TMPDIR. Ingen live-data, inga riktiga
// backuper och inga riktiga ägarbyten (testet kör som vanlig användare).
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import {
  createHarness,
  ROOT,
  RESTORE,
  sha256File,
  treeSignature,
} from '../restore/harness.mjs';
import {
  assertSafeOwnershipRoot,
  chmodNoFollow,
  chownScoped,
  inspectDataDirForOwnership,
  isAllowedTopLevel,
  parseOwnership,
} from '../../scripts/restore-paths.mjs';

const h = createHarness('sr-guard-');
const { check } = h;

const freePort = () => new Promise((resolve, reject) => {
  const server = net.createServer();
  server.unref();
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    server.close(() => resolve(port));
  });
});

const throws = (fn) => {
  try { fn(); return null; } catch (error) { return error.message; }
};

// ------------------------------------------------------- 1. skyddsmodulen
{
  check('parseOwnership: standard används när värdet saknas', parseOwnership('X', undefined, 1000) === 1000);
  for (const value of ['1', '1000', '65534', '4294967294']) {
    let result = null;
    try { result = parseOwnership('X', value, 7); } catch { /* nedan */ }
    check(`parseOwnership accepterar ${value}`, result === Number(value));
  }
  for (const value of ['', '0', '-1', '-1000', 'abc', '1e3', '1000abc', ' 1000', '1000 ', '+1000', '1000.0', '0x10', '4294967295', '99999999999999']) {
    const message = throws(() => parseOwnership('X', value, 7));
    check(`parseOwnership avvisar ${JSON.stringify(value)}`, Boolean(message) && /X/.test(message), String(message));
  }

  const safeDir = path.join(h.tmp, 'safe-data');
  fs.mkdirSync(safeDir, { recursive: true, mode: 0o700 });
  check('målkatalog: egen katalog under TMPDIR accepteras',
    assertSafeOwnershipRoot(safeDir, { appDir: ROOT, home: os.homedir() }) === safeDir);

  for (const unsafe of ['/', '/etc', '/etc/studyreward', '/usr', '/usr/local', '/var', '/var/lib', '/root', '/root/data', '/home', '/home/nagon/data', '/tmp', '/srv', '/opt', '/proc', '/sys', '/dev', '/run', '/data']) {
    const message = throws(() => assertSafeOwnershipRoot(unsafe, { appDir: ROOT, home: os.homedir() }));
    check(`målkatalog: ${unsafe} avvisas`, Boolean(message) && /vägrar/.test(message), String(message));
  }
  check('målkatalog: applikationskatalogen får inte ligga inuti datakatalogen',
    Boolean(throws(() => assertSafeOwnershipRoot(path.dirname(ROOT), { appDir: ROOT, home: os.homedir() }))));

  check('inspect: verklig katalog godkänns',
    inspectDataDirForOwnership(safeDir, { appDir: ROOT }) === safeDir);
  const etcLink = path.join(h.tmp, 'lank-till-etc');
  fs.symlinkSync('/etc', etcLink);
  check('inspect: länk till /etc avvisas',
    Boolean(throws(() => inspectDataDirForOwnership(etcLink, { appDir: ROOT }))));
  const notYetParent = path.join(h.tmp, 'ny-katalog');
  fs.mkdirSync(notYetParent, { recursive: true, mode: 0o700 });
  const notYet = path.join(notYetParent, 'data');
  check('inspect: saknad katalog med säker förälder godkänns',
    inspectDataDirForOwnership(notYet, { appDir: ROOT }) === notYet);
  check('inspect: saknad katalog med saknad förälder avvisas',
    Boolean(throws(() => inspectDataDirForOwnership(path.join(notYetParent, 'a', 'b'), { appDir: ROOT }))));
  check('inspect: /etc/finns-inte avvisas utan att skapas',
    Boolean(throws(() => inspectDataDirForOwnership('/etc/studyreward-guard-finns-inte', { appDir: ROOT })))
      && !fs.existsSync('/etc/studyreward-guard-finns-inte'));
  const regularFile = path.join(h.tmp, 'inte-en-katalog');
  fs.writeFileSync(regularFile, 'x');
  check('inspect: en fil avvisas', Boolean(throws(() => inspectDataDirForOwnership(regularFile, { appDir: ROOT }))));

  // chown-omfånget bevisas med en injicerad chown: inga riktiga ägarbyten.
  const tree = path.join(h.tmp, 'chown-trad');
  const outside = path.join(h.tmp, 'chown-utanfor');
  fs.mkdirSync(path.join(tree, 'uploads', 'a'), { recursive: true, mode: 0o700 });
  fs.mkdirSync(path.join(tree, 'backups', 'clean-1'), { recursive: true, mode: 0o700 });
  fs.mkdirSync(path.join(tree, '.restore-x', 'previous'), { recursive: true, mode: 0o700 });
  fs.mkdirSync(outside, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(tree, 'studyreward.db'), 'db');
  fs.writeFileSync(path.join(tree, 'studyreward.db-wal'), 'wal');
  fs.writeFileSync(path.join(tree, 'uploads', 'a', 'fil.txt'), 'uppladdning');
  fs.writeFileSync(path.join(tree, 'backups', 'clean-1', 'studyreward.db'), 'gammal');
  fs.writeFileSync(path.join(tree, '.restore-x', 'journal.json'), '{}');
  fs.writeFileSync(path.join(tree, 'rogue.txt'), 'frammande');
  fs.writeFileSync(path.join(tree, '.backup.lock'), '{}');
  fs.writeFileSync(path.join(outside, 'viktig.txt'), 'orörd');
  fs.symlinkSync(outside, path.join(tree, 'uploads', 'ut'));
  fs.symlinkSync(path.join(outside, 'viktig.txt'), path.join(tree, 'rogue-link'));

  const chowned = [];
  const outcome = chownScoped({ root: tree, uid: 1000, gid: 1000, chown: (target) => chowned.push(target) });
  const relative = chowned.map((entry) => path.relative(tree, entry).split(path.sep).join('/')).sort();
  check('chown: rot, db, sidofil, uploads, backups och .restore-* ingår',
    ['', 'studyreward.db', 'studyreward.db-wal', 'uploads', 'uploads/a', 'uploads/a/fil.txt',
      'backups', 'backups/clean-1', 'backups/clean-1/studyreward.db', '.restore-x',
      '.restore-x/previous', '.restore-x/journal.json'].every((entry) => relative.includes(entry)),
    relative.join(','));
  check('chown: främmande toppnivåposter rörs inte',
    !relative.includes('rogue.txt') && !relative.includes('.backup.lock') && !relative.includes('rogue-link'),
    relative.join(','));
  check('chown: länken inuti uploads följs inte',
    !relative.some((entry) => entry.startsWith('uploads/ut')) && !chowned.includes(path.join(outside, 'viktig.txt')));
  check('chown: utanförliggande fil rörs inte', !chowned.includes(path.join(outside, 'viktig.txt')));
  check('chown: resultatet redovisar vad som hoppades över',
    outcome.skippedSymlinks === 1 && outcome.skippedNotAllowed.includes('rogue.txt')
      && outcome.skippedNotAllowed.includes('.backup.lock'));
  const treeLink = path.join(h.tmp, 'chown-lank');
  fs.symlinkSync(tree, treeLink);
  check('chown: en rot som är en länk avvisas', Boolean(throws(() => chownScoped({ root: treeLink, uid: 1000, gid: 1000, chown: () => {} }))));
  check('chown: fel från chown kastas vidare (inget tyst lyckande)',
    Boolean(throws(() => chownScoped({ root: tree, uid: 1000, gid: 1000, chown: (target) => { if (target.endsWith('studyreward.db')) throw new Error('EPERM'); } })))
      && /EPERM/.test(throws(() => chownScoped({ root: tree, uid: 1000, gid: 1000, chown: (target) => { if (target.endsWith('studyreward.db')) throw new Error('EPERM'); } }))));

  // chmod som inte följer en länk (H3.6.91, TOCTOU).
  const chmodTarget = path.join(h.tmp, 'chmod-mal.txt');
  fs.writeFileSync(chmodTarget, 'x');
  fs.chmodSync(chmodTarget, 0o644);
  const chmodLink = path.join(h.tmp, 'chmod-lank.txt');
  fs.symlinkSync(chmodTarget, chmodLink);
  check('chmod: en länk följs inte och målet behåller sina rättigheter',
    chmodNoFollow(chmodLink, 0o600) === false && (fs.statSync(chmodTarget).mode & 0o777) === 0o644);
  check('chmod: en vanlig fil ändras via filhandtaget',
    chmodNoFollow(chmodTarget, 0o600) === true && (fs.statSync(chmodTarget).mode & 0o777) === 0o600);
  check('chmod: en katalog ändras via filhandtaget', chmodNoFollow(h.tmp, 0o700, { directory: true }) === true);

  check('toppnivå: endast kända poster tillåts',
    isAllowedTopLevel('studyreward.db') && isAllowedTopLevel('uploads') && isAllowedTopLevel('.restore-20260101T000000000Z')
      && !isAllowedTopLevel('rogue.txt') && !isAllowedTopLevel('.restore-x/../etc') && !isAllowedTopLevel('..'));
}

// ------------------------------------------------- 2. root-spärr och UID/GID
const fakeRoot = path.join(h.tmp, 'fake-root.mjs');
fs.writeFileSync(fakeRoot, 'process.getuid = () => 0;\nprocess.geteuid = () => 0;\n');
const fakeRootUrl = pathToFileURL(fakeRoot).href;

{
  const probe = spawnSync(process.execPath, ['--import', fakeRootUrl, '-e', 'console.log(process.getuid())'], { encoding: 'utf8' });
  check('testförutsättning: injicerad root ger uid 0', probe.status === 0 && probe.stdout.trim() === '0', probe.stderr);
}

const runFakeRoot = (args, overrides = {}) => {
  const result = spawnSync(process.execPath, ['--import', fakeRootUrl, RESTORE, ...args], {
    cwd: ROOT, env: h.envFor(overrides), encoding: 'utf8', timeout: 120_000,
  });
  return { code: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
};

const setup = (tag) => {
  const target = h.newData(`${tag}-target`);
  const source = h.newData(`${tag}-source`);
  const backup = h.newBackup(source, `${tag}-source`);
  return { target, backup };
};

{
  const { target, backup } = setup('guard-root');
  const before = h.snapshotTree(target);
  const dbHash = sha256File(path.join(target, 'studyreward.db'));

  const refused = runFakeRoot([backup, '--data-dir', target, '--yes']);
  check('root utan --allow-root: exit 1', refused.code === 1, refused.out);
  check('root utan --allow-root: tydlig förklaring', /vägrar köra som root/.test(refused.out), refused.out);
  check('root utan --allow-root: ingenting ändrat', h.snapshotTree(target) === before, refused.out);
  check('root utan --allow-root: ingen pre-restore-backup', !fs.existsSync(path.join(target, 'backups')), refused.out);

  const cleanAsRoot = runFakeRoot(['--clean-workdirs', '--yes', '--data-dir', target]);
  check('root + --clean-workdirs avvisas också', cleanAsRoot.code === 1 && /vägrar köra som root/.test(cleanAsRoot.out), cleanAsRoot.out);
  const dryAsRoot = runFakeRoot(['--clean-workdirs', '--dry-run', '--data-dir', target]);
  check('root + --dry-run avvisas också', dryAsRoot.code === 1 && /vägrar köra som root/.test(dryAsRoot.out), dryAsRoot.out);
  check('root-vägen: ingenting ändrat', h.snapshotTree(target) === before);

  for (const [name, value] of [['tomt', ''], ['noll', '0'], ['negativt', '-1'], ['bokstäver', 'abc'], ['flyttal', '1e3'], ['för stort', '4294967295'], ['absurt', '99999999999999']]) {
    const result = runFakeRoot([backup, '--data-dir', target, '--yes', '--allow-root'], { STUDYREWARD_DATA_UID: value });
    check(`UID ${name} (${JSON.stringify(value)}) avvisas`, result.code === 1 && /STUDYREWARD_DATA_UID/.test(result.out), result.out);
    check(`UID ${name}: ingenting ändrat`, h.snapshotTree(target) === before, result.out);
  }
  const badGid = runFakeRoot([backup, '--data-dir', target, '--yes', '--allow-root'], { STUDYREWARD_DATA_GID: '1000x' });
  check('GID med ogiltigt värde avvisas', badGid.code === 1 && /STUDYREWARD_DATA_GID/.test(badGid.out), badGid.out);
  check('GID-fel: ingenting ändrat', h.snapshotTree(target) === before);

  // --allow-root på en säker katalog: chown kan inte göras av en icke-root, och
  // får då aldrig se ut som en lyckad återställning.
  const uploadsBefore = treeSignature(path.join(target, 'uploads')).digest;
  const port = await freePort();
  const chownFail = runFakeRoot([backup, '--data-dir', target, '--yes', '--allow-root', '--port', String(port)]);
  check('tillåten katalog utan chown-rätt: exit 1', chownFail.code === 1, chownFail.out);
  check('tillåten katalog utan chown-rätt: ägarfelet rapporteras',
    /kunde inte sätta ägaren 1000:1000/.test(chownFail.out) && /inte genomfört/.test(chownFail.out), chownFail.out);
  check('tillåten katalog utan chown-rätt: inget "Klart"', !/Klart\. Återställningen/.test(chownFail.out), chownFail.out);
  check('tillåten katalog utan chown-rätt: databasen är originalet', sha256File(path.join(target, 'studyreward.db')) === dbHash, chownFail.out);
  check('tillåten katalog utan chown-rätt: uppladdningarna är originalen',
    treeSignature(path.join(target, 'uploads')).digest === uploadsBefore
      && fs.existsSync(path.join(target, 'uploads', 'fixture-guard-root-target', 'marker.txt')), chownFail.out);
  check('tillåten katalog utan chown-rätt: låset är släppt', !fs.existsSync(path.join(target, '.backup.lock')));
}

// ------------------------------------------ 3. osäkra mål för --allow-root
{
  const { target, backup } = setup('guard-unsafe');
  const before = h.snapshotTree(target);
  const port = await freePort();

  const etc = runFakeRoot([backup, '--data-dir', '/etc', '--yes', '--allow-root', '--port', String(port)]);
  check('--data-dir /etc avvisas', etc.code === 1 && /vägrar/.test(etc.out), etc.out);
  check('--data-dir /etc: inget lås skapades i /etc', !fs.existsSync('/etc/.backup.lock'));

  const root = runFakeRoot([backup, '--data-dir', '/', '--yes', '--allow-root', '--port', String(port)]);
  check('--data-dir / avvisas', root.code === 1 && /vägrar/.test(root.out), root.out);

  const etcLink = path.join(h.tmp, 'guard-etc-lank');
  fs.symlinkSync('/etc', etcLink);
  const viaLink = runFakeRoot([backup, '--data-dir', etcLink, '--yes', '--allow-root', '--port', String(port)]);
  check('--data-dir som länk till /etc avvisas', viaLink.code === 1 && /vägrar/.test(viaLink.out), viaLink.out);

  const parentOfApp = runFakeRoot([backup, '--data-dir', path.dirname(ROOT), '--yes', '--allow-root', '--port', String(port)]);
  check('--data-dir ovanför appen avvisas', parentOfApp.code === 1 && /vägrar/.test(parentOfApp.out), parentOfApp.out);

  const home = runFakeRoot([backup, '--data-dir', path.join(os.homedir(), 'studyreward-data'), '--yes', '--allow-root', '--port', String(port)]);
  check('--data-dir i hemkatalogen avvisas', home.code === 1 && /vägrar/.test(home.out), home.out);

  check('osäkra mål: testkatalogen är orörd', h.snapshotTree(target) === before);
}

// ------------------------- 4. körande app och låsta länkar i datakatalogen
{
  const { target, backup } = setup('guard-handle');
  const dbHash = sha256File(path.join(target, 'studyreward.db'));

  // En process håller databasen öppen via den verkliga sökvägen, medan
  // återställningen körs mot en symbolisk länk till katalogen. Utan realpath i
  // handtagskontrollen skulle servern missas.
  const alias = path.join(h.tmp, 'guard-alias');
  fs.symlinkSync(target, alias);
  const holder = path.join(h.tmp, 'holder.mjs');
  fs.writeFileSync(holder, [
    "import { DatabaseSync } from 'node:sqlite';",
    'const db = new DatabaseSync(process.env.HOLDER_DB);',
    "console.log('ready');",
    'setInterval(() => {}, 1000);',
    'void db;',
  ].join('\n'));
  const child = spawn(process.execPath, [holder], {
    env: { ...process.env, HOLDER_DB: path.join(target, 'studyreward.db') },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('hållaren startade inte')), 10_000);
    child.stdout.on('data', (chunk) => {
      if (String(chunk).includes('ready')) { clearTimeout(timer); resolve(); }
    });
    child.once('error', reject);
  });
  try {
    const port = await freePort();
    const blocked = h.runRestore([backup, '--data-dir', alias, '--port', String(port), '--yes']);
    check('öppet DB-handtag via länk stoppar restore', blocked.code === 1 && /databasen är öppen/.test(blocked.out), blocked.out);
    check('öppet DB-handtag: datat orört', sha256File(path.join(target, 'studyreward.db')) === dbHash, blocked.out);
  } finally {
    child.kill('SIGKILL');
  }

  // En server.pid som inte är en liten vanlig fil får inte läsas: en FIFO
  // skulle annars blockera restore för evigt (H3.6.91).
  const fifoRun = setup('guard-fifo');
  const mkfifo = spawnSync('mkfifo', [path.join(fifoRun.target, 'server.pid')]);
  check('testförutsättning: FIFO som server.pid skapades', mkfifo.status === 0, String(mkfifo.stderr));
  const fifoPort = await freePort();
  const fifoRestore = h.runRestore([fifoRun.backup, '--data-dir', fifoRun.target, '--port', String(fifoPort), '--yes']);
  check('server.pid som FIFO blockerar inte restore', fifoRestore.code === 0, fifoRestore.out);

  // En .restore-*-katalog som är en länk får inte följas av recovery.
  const outside = path.join(h.tmp, 'guard-utanfor');
  fs.mkdirSync(outside, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(outside, 'viktig.txt'), 'orörd');
  fs.symlinkSync(outside, path.join(target, '.restore-lank'));
  const port2 = await freePort();
  const linked = h.runRestore([backup, '--data-dir', target, '--port', String(port2), '--yes']);
  check('länkad .restore-katalog: ingen tyst framgång', !/Klart\. Återställningen/.test(linked.out), linked.out);
  check('länkad .restore-katalog stoppar restore', linked.code === 1 && /symbolisk länk/.test(linked.out), linked.out);
  check('länkad .restore-katalog: målet är orört',
    fs.readFileSync(path.join(outside, 'viktig.txt'), 'utf8') === 'orörd');
  check('länkad .restore-katalog: databasen orörd', sha256File(path.join(target, 'studyreward.db')) === dbHash);
  check('länkad .restore-katalog: låset är släppt', !fs.existsSync(path.join(target, '.backup.lock')));
}

// ------------------------------------ 5. backup.sh: ägare och målkatalog
{
  const envFile = path.join(h.tmp, 'guard-backup.env');
  const runBackupScript = (lines) => {
    fs.writeFileSync(envFile, lines.join('\n'));
    const result = spawnSync('bash', [path.join(ROOT, 'deploy', 'backup.sh')], {
      cwd: ROOT,
      env: { ...process.env, BACKUP_ENV_FILE: envFile, ALERT_WEBHOOK_URL: '' },
      encoding: 'utf8',
      timeout: 30_000,
    });
    return { code: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
  };

  for (const [name, value] of [['tomt', ''], ['noll', '0'], ['negativt', '-1'], ['bokstäver', 'abc'], ['för stort', '99999999999999']]) {
    const result = runBackupScript([`DATA_UID=${value}`, `BACKUP_DIR=${path.join(h.tmp, 'guard-backups')}`]);
    check(`backup.sh: DATA_UID ${name} avvisas`, result.code === 1 && /DATA_UID/.test(result.out), result.out);
  }
  const badGid = runBackupScript(['DATA_UID=1000', 'DATA_GID=abc']);
  check('backup.sh: ogiltigt DATA_GID avvisas', badGid.code === 1 && /DATA_GID/.test(badGid.out), badGid.out);
  for (const dir of ['/etc', '/', '/usr/local', '/root', '/home/nagon']) {
    const result = runBackupScript([`BACKUP_DIR=${dir}`]);
    check(`backup.sh: BACKUP_DIR ${dir} avvisas`, result.code === 1 && /systemkatalog/.test(result.out), result.out);
  }
  const composeRoot = runBackupScript([`STUDYREWARD_DATA_DIR=/`]);
  check('backup.sh: compose-mount av / avvisas', composeRoot.code === 1 && /systemkatalog/.test(composeRoot.out), composeRoot.out);
  const composeRelative = runBackupScript([`STUDYREWARD_BACKUP_DIR=relativ`]);
  check('backup.sh: relativ compose-mount avvisas', composeRelative.code === 1 && /absolut/.test(composeRelative.out), composeRelative.out);
  const composeTraversal = runBackupScript([`STUDYREWARD_DATA_DIR=${path.join(h.tmp, 'x')}/../etc`]);
  check('backup.sh: compose-mount med .. avvisas', composeTraversal.code === 1 && /\.\./.test(composeTraversal.out), composeTraversal.out);

  const relative = runBackupScript(['BACKUP_DIR=backups']);
  check('backup.sh: relativ BACKUP_DIR avvisas', relative.code === 1 && /absolut/.test(relative.out), relative.out);
  const traversal = runBackupScript([`BACKUP_DIR=${path.join(h.tmp, 'x')}/../etc`]);
  check('backup.sh: BACKUP_DIR med .. avvisas', traversal.code === 1 && /\.\./.test(traversal.out), traversal.out);
}

// ---------------------------------------------------- 6. statiska kontroller
{
  const restoreSource = fs.readFileSync(RESTORE, 'utf8');
  check('restore.mjs: chown sker bara via skyddsmodulen', !/chownSync/.test(restoreSource) && /from '\.\/restore-paths\.mjs'/.test(restoreSource));
  check('restore.mjs: root-spärren ligger före låset', restoreSource.indexOf('vägrar köra som root') < restoreSource.indexOf('acquireLock(DATA_DIR'));
  check('restore.mjs: ägarbytet verifierar katalogen före chown', /inspectDataDirForOwnership\(DATA_DIR/.test(restoreSource) && /chownScoped\(\{ root: dataRoot/.test(restoreSource));
  check('restore.mjs: öppna handtag kontrolleras även för -journal',
    /`\$\{DB_PATH\}-journal`/.test(restoreSource));
  check('restore.mjs: varnar om begränsad kontroll i container', /körs i en container/.test(restoreSource));
  check('restore.mjs: chmod går via chmodNoFollow (ingen länk följs)',
    /chmodNoFollow\(dataRoot/.test(restoreSource) && /chmodNoFollow\(target/.test(restoreSource)
      && !/fs\.chmodSync\((dataRoot|target|dbFile)/.test(restoreSource));
  const pathsSource = fs.readFileSync(path.join(ROOT, 'scripts', 'restore-paths.mjs'), 'utf8');
  check('restore-paths: ägarbytet använder lchown (följer aldrig länk)',
    /lchownSync/.test(pathsSource) && !/fs\.chownSync/.test(pathsSource));
  const backupSh = fs.readFileSync(path.join(ROOT, 'deploy', 'backup.sh'), 'utf8');
  check('backup.sh: validerar DATA_UID/DATA_GID', /require_id "\$DATA_UID" DATA_UID/.test(backupSh) && /require_id "\$DATA_GID" DATA_GID/.test(backupSh));
  check('backup.sh: chown får inte tolka katalogen som en flagga', /chown "\$DATA_UID:\$DATA_GID" -- "\$BACKUP_DIR"/.test(backupSh));
}

const failures = h.summary();
process.exit(failures === 0 ? 0 : 1);
