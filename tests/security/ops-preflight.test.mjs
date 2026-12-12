#!/usr/bin/env node
// H3.7.01: tester för förkontrollen före backup och återställning.
//
// Testet prövar de rena funktionerna (storlek, minne, cgroup, mountinfo) och
// hela bedömningen med påhittade värden. Ingen Docker, inget tmpfs och ingen
// cgroup behövs. Ett CLI-fall körs mot en fixturkatalog (STUDYREWARD_PREFLIGHT_ROOT)
// med /proc och /sys och bevisar att ett för litet minnestak ger exit 1.
//
// Det som INTE kan prövas här är den riktiga cgroupen i en container, ett
// riktigt tmpfs vid OOM och en riktig 4 GB-värd. Det är BLOCKED (se
// docs/security-review-h3701.md).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';
import {
  DEFAULT_RESERVE_BYTES,
  archiveUncompressedBytes,
  evaluatePreflight,
  findMount,
  formatBytes,
  measureRequirements,
  parseCgroupMemory,
  parseMeminfo,
  parseMountinfo,
  parseSizeBytes,
  runPreflight,
  uploadsTreeBytes,
} from '../../scripts/ops-preflight.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCRIPT = path.join(ROOT, 'scripts/ops-preflight.mjs');
const MiB = 1024 * 1024;

const tempRoots = [];
const makeTemp = (prefix) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempRoots.push(dir);
  return dir;
};

const MOUNTINFO = [
  '23 1 0:22 / /proc rw,nosuid,nodev,noexec,relatime - proc proc rw',
  '36 25 0:31 / /tmp rw,nosuid,nodev - tmpfs tmpfs rw,size=1342177280,nr_inodes=327680',
  '40 25 253:0 / /var/lib/studyreward rw,relatime - ext4 /dev/vda1 rw',
].join('\n');

const MEMINFO = [
  'MemTotal:        4004480 kB',
  'MemFree:          200000 kB',
  'MemAvailable:    3000000 kB',
].join('\n');

/** En godkänd modell: 1792 MiB tak, 1280 MiB tmpfs, 200 MiB behov. */
const goodModel = () => ({
  operation: 'backup',
  requiredBytes: 200 * MiB,
  temp: { path: '/tmp', freeBytes: 1200 * MiB, fsType: 'tmpfs', sizeBytes: 1280 * MiB },
  dataFreeBytes: null,
  backupFreeBytes: 4000 * MiB,
  cgroup: { limitBytes: 1792 * MiB, currentBytes: 100 * MiB, unlimited: false },
  memory: { totalBytes: 3907 * MiB, availableBytes: 3000 * MiB },
  appMemLimitBytes: 1024 * MiB,
  opsMemLimitBytes: 1792 * MiB,
});

try {
  // ------------------------------------------------------------- storlekar
  check('parseSizeBytes: "1280m" -> 1280 MiB', parseSizeBytes('1280m') === 1280 * MiB, String(parseSizeBytes('1280m')));
  check('parseSizeBytes: "1792m" -> 1792 MiB', parseSizeBytes('1792m') === 1792 * MiB);
  check('parseSizeBytes: "1g" -> 1 GiB', parseSizeBytes('1g') === 1024 * MiB);
  check('parseSizeBytes: "512k" -> 512 KiB', parseSizeBytes('512k') === 512 * 1024);
  check('parseSizeBytes: "1048576" -> byte', parseSizeBytes('1048576') === 1048576);
  check('parseSizeBytes: avvisar okända värden',
    parseSizeBytes('1.5g') === null && parseSizeBytes('') === null
    && parseSizeBytes(null) === null && parseSizeBytes('12x') === null);
  check('formatBytes: GiB, MiB och B', formatBytes(2 * 1024 * MiB) === '2.00 GiB'
    && formatBytes(1536 * MiB) === '1.50 GiB' && formatBytes(512) === '512 B');

  // ---------------------------------------------------------------- meminfo
  const memory = parseMeminfo(MEMINFO);
  check('parseMeminfo: MemTotal och MemAvailable i byte',
    memory.totalBytes === 4004480 * 1024 && memory.availableBytes === 3000000 * 1024,
    JSON.stringify(memory));
  check('parseMeminfo: tomt underlag ger null', parseMeminfo('').totalBytes === null);

  // ---------------------------------------------------------------- cgroup
  check('cgroup v2: "max" betyder inget tak',
    parseCgroupMemory({ v2Limit: 'max' }).unlimited === true);
  check('cgroup v2: 1792 MiB läses som tak',
    parseCgroupMemory({ v2Limit: String(1792 * MiB), v2Current: String(100 * MiB) }).limitBytes === 1792 * MiB);
  check('cgroup v1: oändligt tal (2^63-1) blir inget tak',
    parseCgroupMemory({ v1Limit: '9223372036854771712' }).limitBytes === null);
  check('cgroup v1: 1 GiB läses som tak',
    parseCgroupMemory({ v1Limit: String(1024 * MiB), v1Usage: String(64 * MiB) }).limitBytes === 1024 * MiB);
  check('cgroup: källan rapporteras', parseCgroupMemory({ v2Limit: 'max', v1Limit: String(MiB) }).source === 'cgroup-v1');

  // -------------------------------------------------------------- mountinfo
  const mounts = parseMountinfo(MOUNTINFO);
  const tmp = findMount(mounts, '/tmp');
  const data = findMount(mounts, '/var/lib/studyreward/uploads');
  check('mountinfo: /tmp hittas som tmpfs med size från superoptionerna',
    tmp?.fsType === 'tmpfs' && tmp?.sizeBytes === 1280 * MiB, JSON.stringify(tmp));
  check('mountinfo: längsta träff vinner för en underkatalog',
    data?.mountPoint === '/var/lib/studyreward' && data?.fsType === 'ext4', JSON.stringify(data));
  check('mountinfo: okänd sökväg ger null', findMount(mounts, '/home/nobody') === null);
  check('mountinfo: skräp rader hoppas över', parseMountinfo('inte en rad\n').length === 0);
  check('mountinfo: /tmp2 matchar inte monteringen /tmp', findMount(mounts, '/tmp2') === null);
  check('mountinfo: ett tomt "/" fungerar som rot', findMount(parseMountinfo(
    '1 1 0:1 / / rw - overlay overlay rw\n'), '/var/data')?.fsType === 'overlay');
  const escaped = parseMountinfo('9 8 0:9 / /mnt/min\\040disk rw - tmpfs tmpfs rw,size=1024\n');
  check('mountinfo: escapade tecken i mountpoint avkodas',
    escaped[0]?.mountPoint === '/mnt/min disk' && findMount(escaped, '/mnt/min disk/x') !== null,
    JSON.stringify(escaped));
  const noSize = parseMountinfo('7 6 0:7 / /tmp rw - tmpfs tmpfs rw,nr_inodes=1000\n');
  check('mountinfo: tmpfs utan size ger null', noSize[0]?.fsType === 'tmpfs' && noSize[0]?.sizeBytes === null,
    JSON.stringify(noSize));
  check('tmpfs utan size ger en varning, inte ett fel', evaluatePreflight({
    ...goodModel(),
    temp: { path: '/tmp', freeBytes: 1200 * MiB, fsType: 'tmpfs', sizeBytes: null },
  }).ok === true && evaluatePreflight({
    ...goodModel(),
    temp: { path: '/tmp', freeBytes: 1200 * MiB, fsType: 'tmpfs', sizeBytes: null },
  }).warnings.some((warning) => warning.includes('storleken saknas')));

  // ENOSPC: noll byte ledigt ska alltid stoppa körningen, även med små behov.
  check('ENOSPC: noll ledigt utrymme avbryter', evaluatePreflight({
    ...goodModel(),
    requiredBytes: 1,
    temp: { path: '/tmp', freeBytes: 0, fsType: 'tmpfs', sizeBytes: 64 * MiB },
  }).ok === false);
  check('ENOSPC: behov på exakt det lediga utrymmet tillåts', evaluatePreflight({
    ...goodModel(),
    requiredBytes: 512 * MiB,
    temp: { path: '/tmp', freeBytes: 512 * MiB, fsType: 'tmpfs', sizeBytes: 1280 * MiB },
  }).ok === true);

  // ------------------------------------------------------------ godkänd modell
  const okReport = evaluatePreflight(goodModel());
  check('godkänd modell: inga fel', okReport.ok === true, okReport.failures.join('; '));
  check('godkänd modell: kontrollerna rapporteras', okReport.checks.length >= 5, String(okReport.checks.length));

  // ------------------------------------------------------------ fel: utrymme
  const lowFree = evaluatePreflight({ ...goodModel(), temp: { ...goodModel().temp, freeBytes: 10 * MiB } });
  check('för lite ledigt utrymme avbryter', lowFree.ok === false
    && lowFree.failures.some((failure) => failure.startsWith('tillfälligt utrymme')), lowFree.failures.join('; '));

  const smallTmpfs = evaluatePreflight({ ...goodModel(), temp: { ...goodModel().temp, sizeBytes: 64 * MiB } });
  check('för litet tmpfs-tak avbryter', smallTmpfs.ok === false
    && smallTmpfs.failures.some((failure) => failure.startsWith('tmpfs-tak')), smallTmpfs.failures.join('; '));

  // ------------------------------------------- fel: tmpfs större än minnestaket
  const misconfigured = evaluatePreflight({
    ...goodModel(),
    temp: { ...goodModel().temp, sizeBytes: 1280 * MiB },
    cgroup: { limitBytes: 1024 * MiB, currentBytes: 50 * MiB, unlimited: false },
    memory: { totalBytes: 3907 * MiB, availableBytes: 3000 * MiB },
  });
  check('tmpfs 1280 MiB + marginal i ett 1 GiB-tak avbryter (felkonfigurerad compose)',
    misconfigured.ok === false
    && misconfigured.failures.some((failure) => failure.startsWith('tmpfs mot cgroup-tak')),
    misconfigured.failures.join('; '));

  // ------------------------------------------------------ fel: cgroup-minne
  const tightCgroup = evaluatePreflight({
    ...goodModel(),
    requiredBytes: 1600 * MiB,
    temp: { ...goodModel().temp, freeBytes: 2048 * MiB, sizeBytes: 2048 * MiB },
    cgroup: { limitBytes: 1792 * MiB, currentBytes: 50 * MiB, unlimited: false },
  });
  check('behov + marginal över minnestaket avbryter', tightCgroup.ok === false
    && tightCgroup.failures.some((failure) => failure.startsWith('cgroup-minne:')), tightCgroup.failures.join('; '));

  const usedCgroup = evaluatePreflight({
    ...goodModel(),
    requiredBytes: 900 * MiB,
    cgroup: { limitBytes: 1792 * MiB, currentBytes: 1200 * MiB, unlimited: false },
  });
  check('redan använt minne + behov över taket avbryter', usedCgroup.ok === false
    && usedCgroup.failures.some((failure) => failure.startsWith('cgroup-minne nu')), usedCgroup.failures.join('; '));

  // --------------------------------------------------- fel: värdens minne
  const smallHost = evaluatePreflight({
    ...goodModel(),
    memory: { totalBytes: 2048 * MiB, availableBytes: 1900 * MiB },
  });
  check('app + ops över värdens RAM avbryter', smallHost.ok === false
    && smallHost.failures.some((failure) => failure.startsWith('värdens minnesbudget')), smallHost.failures.join('; '));

  const busyHost = evaluatePreflight({
    ...goodModel(),
    memory: { totalBytes: 3907 * MiB, availableBytes: 300 * MiB },
  });
  check('för lite ledigt minne på värden avbryter', busyHost.ok === false
    && busyHost.failures.some((failure) => failure.startsWith('värdens lediga minne')), busyHost.failures.join('; '));

  // --------------------------------------------------------- fel: målkatalog
  const noDataRoom = evaluatePreflight({ ...goodModel(), operation: 'restore', dataFreeBytes: 10 * MiB, backupFreeBytes: undefined });
  check('för lite utrymme i datakatalogen avbryter en återställning', noDataRoom.ok === false
    && noDataRoom.failures.some((failure) => failure.startsWith('datautrymme')), noDataRoom.failures.join('; '));
  const noBackupRoom = evaluatePreflight({ ...goodModel(), backupFreeBytes: 10 * MiB });
  check('för lite utrymme i backupkatalogen avbryter en backup', noBackupRoom.ok === false
    && noBackupRoom.failures.some((failure) => failure.startsWith('backupmål')), noBackupRoom.failures.join('; '));

  // --------------------------------------------------- okänt underlag = varning
  const unknown = evaluatePreflight({
    ...goodModel(),
    temp: { path: '/tmp', freeBytes: 1200 * MiB, fsType: 'overlay', sizeBytes: null },
    cgroup: { limitBytes: null, currentBytes: null, unlimited: true },
    memory: { totalBytes: null, availableBytes: null },
  });
  check('okänt tak ger varningar, inte fel', unknown.ok === true
    && unknown.warnings.some((warning) => warning.includes('minnestak'))
    && unknown.warnings.some((warning) => warning.includes('inte tmpfs')),
    unknown.warnings.join('; '));
  check('okänt utrymme ger fel (inte varning)', evaluatePreflight({
    ...goodModel(),
    temp: { path: '/tmp', freeBytes: null, fsType: 'tmpfs', sizeBytes: null },
  }).ok === false);

  // ------------------------------------------------------------ behovet
  const dataDir = makeTemp('sr-preflight-data-');
  fs.mkdirSync(path.join(dataDir, 'uploads', '2026'), { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'studyreward.db'), Buffer.alloc(4096, 1));
  fs.writeFileSync(path.join(dataDir, 'uploads', '2026', 'a.txt'), Buffer.alloc(1000, 2));
  fs.writeFileSync(path.join(dataDir, 'uploads', '2026', 'b.txt'), Buffer.alloc(500, 3));
  const warnings = [];
  check('uploadsTreeBytes räknar filstorlekarna',
    uploadsTreeBytes(path.join(dataDir, 'uploads'), warnings) === 1500, String(warnings));
  const backupNeed = measureRequirements({ operation: 'backup', dataDir, backupDir: path.join(dataDir, 'backups') });
  check('behovet för en backup är databas + uppladdningar',
    backupNeed.requiredBytes === 4096 + 1500, String(backupNeed.requiredBytes));

  // Uppackad storlek läses ur arkivet, inte ur en gissad kvot.
  const archiveDir = makeTemp('sr-preflight-tar-');
  execFileSync('tar', ['-czf', path.join(archiveDir, 'uploads.tar.gz'), '-C', dataDir, 'uploads'], { stdio: 'pipe' });
  const expanded = archiveUncompressedBytes(path.join(archiveDir, 'uploads.tar.gz'));
  check('archiveUncompressedBytes läser den uppackade storleken', expanded === 1500, String(expanded));
  check('archiveUncompressedBytes ger null för en trasig fil',
    archiveUncompressedBytes(path.join(archiveDir, 'finns-inte.tar.gz')) === null);

  // ------------------------------------------------ förkontrollen ändrar inget
  const beforeDb = fs.readFileSync(path.join(dataDir, 'studyreward.db'));
  const beforeMtime = fs.statSync(path.join(dataDir, 'studyreward.db')).mtimeMs;
  const realReport = runPreflight({ operation: 'backup', dataDir, backupDir: path.join(dataDir, 'backups'), tempDir: os.tmpdir() });
  check('runPreflight returnerar en rapport', typeof realReport.ok === 'boolean' && realReport.checks.length > 0);
  check('runPreflight rör inte databasen',
    fs.readFileSync(path.join(dataDir, 'studyreward.db')).equals(beforeDb)
    && fs.statSync(path.join(dataDir, 'studyreward.db')).mtimeMs === beforeMtime);
  check('runPreflight rör inte uppladdningarna',
    fs.readdirSync(path.join(dataDir, 'uploads', '2026')).length === 2
    && fs.statSync(path.join(dataDir, 'uploads', '2026', 'a.txt')).size === 1000);

  // ------------------------------------------------------------------ CLI
  const fixture = makeTemp('sr-preflight-root-');
  fs.mkdirSync(path.join(fixture, 'proc', 'self'), { recursive: true });
  fs.mkdirSync(path.join(fixture, 'sys', 'fs', 'cgroup'), { recursive: true });
  fs.writeFileSync(path.join(fixture, 'proc', 'meminfo'), `${MEMINFO}\n`);
  fs.writeFileSync(path.join(fixture, 'proc', 'self', 'mountinfo'), `${MOUNTINFO}\n`);
  fs.writeFileSync(path.join(fixture, 'sys', 'fs', 'cgroup', 'memory.max'), String(1792 * MiB));
  fs.writeFileSync(path.join(fixture, 'sys', 'fs', 'cgroup', 'memory.current'), String(100 * MiB));

  const cliEnv = { ...process.env, STUDYREWARD_PREFLIGHT_ROOT: fixture };
  const runCli = (args, env) => {
    try {
      const stdout = execFileSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8', env });
      return { status: 0, stdout };
    } catch (error) {
      return { status: error.status ?? -1, stdout: `${error.stdout ?? ''}${error.stderr ?? ''}` };
    }
  };

  // BACKUP_DIR finns ännu inte vid första körningen; preflight ska då mäta på
  // närmaste befintliga förälder i stället för att avbryta.
  const pass = runCli(['--operation', 'backup', '--data-dir', dataDir, '--backup-dir', path.join(dataDir, 'backups')], cliEnv);
  check('CLI: en backupkatalog som inte finns ännu stoppar inte förkontrollen',
    pass.stdout.includes('OK   backupmål'), pass.stdout.slice(-200));
  check('CLI: godkänd budget ger exit 0 och OK-rader',
    pass.status === 0 && pass.stdout.includes('Förkontroll (backup)') && pass.stdout.includes('OK  '),
    `status ${pass.status}: ${pass.stdout.slice(-200)}`);

  fs.writeFileSync(path.join(fixture, 'sys', 'fs', 'cgroup', 'memory.max'), String(1024 * MiB));
  const blocked = runCli(['--operation', 'backup', '--data-dir', dataDir, '--backup-dir', path.join(dataDir, 'backups')], cliEnv);
  check('CLI: felkonfigurerat minnestak ger exit 1 och FEL-rad',
    blocked.status === 1 && blocked.stdout.includes('FEL  tmpfs mot cgroup-tak'),
    `status ${blocked.status}: ${blocked.stdout.slice(-300)}`);
  check('CLI: okänt argument avvisas',
    runCli(['--operation', 'backup', '--fel'], cliEnv).status === 1);

  // Marginalen är densamma som compose-jämförelsen använder.
  check('marginalen är 512 MiB (samma som compose-budgeten)', DEFAULT_RESERVE_BYTES === 512 * MiB, String(DEFAULT_RESERVE_BYTES));

  // H3.7.03: tmpfs utan känd minnesgräns. Här räcker inte en varning: tmpfs
  // sidor kommer från RAM, och jobbet kan dödas mitt i verifieringen.
  const blindTmpfs = evaluatePreflight({
    ...goodModel(),
    temp: { ...goodModel().temp, fsType: 'tmpfs', sizeBytes: 1280 * MiB },
    cgroup: { limitBytes: null, currentBytes: null, unlimited: true },
    memory: { totalBytes: null, availableBytes: null },
  });
  check('tmpfs + okänt cgroup-tak + okänt värdminne avbryter',
    blindTmpfs.ok === false && blindTmpfs.failures.some((failure) => failure.startsWith('minnesläge')),
    blindTmpfs.failures.join('; '));

  const knownCgroupBlindHost = evaluatePreflight({
    ...goodModel(),
    temp: { ...goodModel().temp, fsType: 'tmpfs', sizeBytes: 1280 * MiB },
    cgroup: { limitBytes: 1792 * MiB, currentBytes: 50 * MiB, unlimited: false },
    memory: { totalBytes: null, availableBytes: null },
  });
  check('tmpfs med känt cgroup-tak men okänt värdminne varnar men stoppar inte',
    knownCgroupBlindHost.ok === true
    && knownCgroupBlindHost.warnings.some((warning) => warning.includes('värdens totala minne')),
    knownCgroupBlindHost.failures.join('; '));

  // Förkontrollen måste ligga före varje skrivning i båda skripten. Ordningen
  // läses ur källkoden, så en framtida omflyttning fäller testet.
  const backupSource = fs.readFileSync(path.join(ROOT, 'scripts/backup.mjs'), 'utf8');
  const restoreSource = fs.readFileSync(path.join(ROOT, 'scripts/restore.mjs'), 'utf8');
  check('backup.mjs: preflight ligger före createBackup',
    backupSource.indexOf('preflightOrExit') !== -1
    && backupSource.indexOf('preflightOrExit') < backupSource.indexOf('createBackup({'));
  check('backup.mjs: preflight ligger före verifyBackup',
    backupSource.indexOf('preflightOrExit') < backupSource.indexOf('verifyBackup(verifyTarget)'));
  check('restore.mjs: preflight ligger före verifyBackup',
    restoreSource.indexOf('preflightOrExit') !== -1
    && restoreSource.indexOf('preflightOrExit') < restoreSource.indexOf('verifyBackup(BACKUP_DIR)'));
  check('restore.mjs: preflight ligger före pre-restore-backupen',
    restoreSource.indexOf('preflightOrExit') < restoreSource.indexOf('createBackup({'));
  check('deploy/backup.sh: minnesbudgeten kontrolleras före docker',
    (() => {
      const script = fs.readFileSync(path.join(ROOT, 'deploy/backup.sh'), 'utf8');
      return script.indexOf('require_memory_budget') !== -1
        && script.indexOf('require_memory_budget\n') < script.indexOf('docker compose --profile ops run --rm --no-deps backup \\');
    })());
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  for (const dir of tempRoots) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* städning */ }
  }
}

process.exit(summary());
