#!/usr/bin/env node
// Permanenta tester för scripts/restore.mjs.
//
// Kör med: npm run test:restore
// Allt arbete sker i en egen katalog under TMPDIR. Inga live-data, inga
// live-backuper och ingen server berörs.
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { createHarness, markerContent, PORT, ROOT, sha256File, treeSignature, verifyBackup } from './harness.mjs';

const h = createHarness('sr-restore-');
const { check } = h;

function writeJournal(workDir, payload) {
  fs.mkdirSync(path.join(workDir, 'previous'), { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(workDir, 'journal.json'), `${JSON.stringify(payload, null, 2)}\n`, { mode: 0o600 });
}

function putPrevious(data, work, { db = true, uploads = true, from = data } = {}) {
  fs.mkdirSync(path.join(work, 'previous'), { recursive: true, mode: 0o700 });
  if (db) fs.copyFileSync(path.join(from, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  if (uploads) fs.cpSync(path.join(from, 'uploads'), path.join(work, 'previous', 'uploads'), { recursive: true });
}

// ---------------------------------------------------------------- gemensamma
const dataA = h.newData('a');
const dataB = h.newData('b');
const BACKUP_B = h.newBackup(dataB, 'b');
const hashB = sha256File(path.join(BACKUP_B, 'studyreward.db'));

check('fixture: backup B skiljer sig från en annan databas', hashB !== sha256File(path.join(dataA, 'studyreward.db')), hashB);
check('fixture: A och B har olika markörer', JSON.stringify(h.markers(path.join(dataA, 'studyreward.db'))) !== JSON.stringify(h.markers(path.join(BACKUP_B, 'studyreward.db'))));

// ------------------------------------------------------- R1 glad väg
{
  const data = h.newData('r1');
  const hashA = sha256File(path.join(data, 'studyreward.db'));
  check('R1 fixture A och B skiljer sig', hashA !== hashB);
  const r = h.restore(BACKUP_B, data);
  check('R1 exit 0', r.code === 0, r.out);
  check('R1 databasen har B:s innehåll', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
  check('R1 databasen är byte-identisk med B', sha256File(path.join(data, 'studyreward.db')) === hashB);
  check('R1 uppladdningarna är B:s', JSON.stringify(h.uploadMarkers(data)) === '["fixture-b"]', r.out);
  check('R1 B-markörens innehåll stämmer', fs.readFileSync(path.join(data, 'uploads/fixture-b/marker.txt'), 'utf8') === markerContent('b'));
  const pre = fs.readdirSync(path.join(data, 'backups')).filter((name) => name.startsWith('pre-restore-') && !name.startsWith('pre-restore-uploads-'));
  check('R1 pre-restore-backup skapad', pre.length === 1, pre.join(','));
  if (pre.length === 1) {
    const preDir = path.join(data, 'backups', pre[0]);
    check('R1 pre-restore verifierar', verifyBackup(preDir).ok);
    check('R1 pre-restore innehåller A:s data', JSON.stringify(h.markers(path.join(preDir, 'studyreward.db'))) === '["fixture-r1"]');
  }
  check('R1 låset är släppt', !fs.existsSync(path.join(data, '.backup.lock')));
  check('R1 ingen arbetskatalog kvar', h.workdirs(data).length === 0, h.workdirs(data).join(','));
}

// ------------------------------------- R2 gammal rolled-back får inte blockera
{
  const data = h.newData('r2');
  const work = path.join(data, '.restore-20260101T000000000Z');
  writeJournal(work, {
    phase: 'rolled-back',
    applied: { dbMovedAside: true, dbInstalled: true, uploadsMovedAside: true, uploadsInstalled: true },
    pid: 2147483646,
    hadDb: true,
    beforeDbHash: hashB,
    hadUploads: true,
  });
  const r = h.restore(BACKUP_B, data);
  check('R2 exit 0 trots gammal rolled-back', r.code === 0, r.out);
  check('R2 databasen är B:s', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
  check('R2 katalogen behandlas som historik', /historik/.test(r.out), r.out);
  check('R2 historiken raderas inte automatiskt', fs.existsSync(work));
}

// ------------------------------------------ R3 gammal done får inte rulla tillbaka
{
  const previousLive = h.newData('r3old');
  const data = h.newData('r3');
  const work = path.join(data, '.restore-20260101T000000000Z');
  writeJournal(work, {
    phase: 'done',
    applied: { dbMovedAside: true, dbInstalled: true, uploadsMovedAside: true, uploadsInstalled: true },
    pid: 2147483646,
    hadDb: true,
    beforeDbHash: sha256File(path.join(previousLive, 'studyreward.db')),
    expectedDbHash: hashB,
  });
  fs.copyFileSync(path.join(previousLive, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  const beforeHash = sha256File(path.join(work, 'previous', 'studyreward.db'));
  const r = h.restore(BACKUP_B, data);
  check('R3 exit 0 trots gammal done', r.code === 0, r.out);
  check('R3 databasen är B:s (inte previous)', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
  check('R3 previous/ rördes inte', sha256File(path.join(work, 'previous', 'studyreward.db')) === beforeHash);
  check('R3 katalogen är kvar som historik', fs.existsSync(work));
}

// ------------------- R4 done med saknad databas: lägg tillbaka previous och fortsätt
{
  const old = h.newData('r4old');
  const data = h.newData('r4');
  const work = path.join(data, '.restore-20260101T000000000Z');
  writeJournal(work, {
    phase: 'done',
    applied: { dbMovedAside: true, dbInstalled: true, uploadsMovedAside: true, uploadsInstalled: true },
    pid: 2147483646,
    hadDb: true,
    beforeDbHash: sha256File(path.join(old, 'studyreward.db')),
    hadUploads: true,
    beforeUploadsDigest: treeSignature(path.join(old, 'uploads')).digest,
  });
  fs.rmSync(path.join(data, 'studyreward.db'));
  fs.rmSync(path.join(data, 'uploads'), { recursive: true, force: true });
  fs.copyFileSync(path.join(old, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  fs.cpSync(path.join(old, 'uploads'), path.join(work, 'previous', 'uploads'), { recursive: true });
  const r = h.restore(BACKUP_B, data);
  check('R4 exit 0', r.code === 0, r.out);
  check('R4 saknad databas upptäcktes', /Databasen saknas/.test(r.out), r.out);
  check('R4 databasen lades tillbaka och verifierades', /tillbaka och verifierad/.test(r.out), r.out);
  check('R4 slutet är B:s data', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
  const pre = fs.readdirSync(path.join(data, 'backups')).filter((name) => name.startsWith('pre-restore-') && !name.startsWith('pre-restore-uploads-'));
  check('R4 pre-restore fångade den återställda gamla datan', pre.length === 1 && JSON.stringify(h.markers(path.join(data, 'backups', pre[0], 'studyreward.db'))) === '["fixture-r4old"]', String(pre));
}

// --------------------- R5 H2: partiell rollback (endast -wal/-shm kvar i previous)
{
  const data = h.newData('r5');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const work = path.join(data, '.restore-20260101T000000000Z');
  writeJournal(work, {
    phase: 'db-installed',
    applied: { dbMovedAside: true, dbInstalled: true, uploadsMovedAside: false, uploadsInstalled: false },
    pid: 2147483646,
    hadDb: true,
    beforeDbHash: dbHash,
    hadUploads: true,
    beforeUploadsDigest: treeSignature(path.join(data, 'uploads')).digest,
  });
  fs.writeFileSync(path.join(work, 'previous', 'studyreward.db-wal'), 'gammal wal');
  fs.writeFileSync(path.join(work, 'previous', 'studyreward.db-shm'), 'gammal shm');
  const r = h.restore(BACKUP_B, data);
  check('R5 exit 1 (recovery)', r.code === 1, r.out);
  check('R5 databasen flyttades inte bort', fs.existsSync(path.join(data, 'studyreward.db')), r.out);
  check('R5 databasen är oförändrad', fs.existsSync(path.join(data, 'studyreward.db')) && sha256File(path.join(data, 'studyreward.db')) === dbHash, r.out);
  check('R5 ingen karantänkopia', !fs.existsSync(path.join(work, 'failed-db')));
  check('R5 rollbacken verifierades', /Rollbacken är genomförd och verifierad/.test(r.out), r.out);
}

// ---------------------------- R6 M1: journalfel får inte dölja lyckad rollback
{
  const old = h.newData('r6old');
  const data = h.newData('r6');
  const work = path.join(data, '.restore-20260101T000000000Z');
  writeJournal(work, {
    phase: 'uploads-installed',
    applied: { dbMovedAside: true, dbInstalled: true, uploadsMovedAside: true, uploadsInstalled: true },
    pid: 2147483646,
    hadDb: true,
    beforeDbHash: sha256File(path.join(old, 'studyreward.db')),
    hadUploads: false,
  });
  fs.copyFileSync(path.join(old, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  fs.mkdirSync(path.join(work, 'journal.json.tmp'));
  const r = h.restore(BACKUP_B, data);
  check('R6 exit 1', r.code === 1, r.out);
  check('R6 rollbacken rapporteras som lyckad', /Rollbacken är genomförd och verifierad/.test(r.out), r.out);
  check('R6 journalfelet rapporteras separat', /journalen kunde inte uppdateras/.test(r.out), r.out);
  check('R6 inget falskt rollbackfel', !/rollbacken av .* misslyckades/.test(r.out), r.out);
  check('R6 databasen är originalet', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-r6old"]', r.out);
}

// ------------------------ R7 M2: katalog utan journal och tom previous/ är ofarlig
{
  const data = h.newData('r7');
  const work = path.join(data, '.restore-20260101T000000000Z');
  fs.mkdirSync(path.join(work, 'previous'), { recursive: true, mode: 0o700 });
  const r = h.restore(BACKUP_B, data);
  check('R7 exit 0', r.code === 0, r.out);
  check('R7 varning om katalog utan journal', /utan journal/.test(r.out), r.out);
  check('R7 databasen är B:s', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
}

// ------------------ R8 M2: katalog utan journal men med previous/ stoppar allt
{
  const data = h.newData('r8');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const work = path.join(data, '.restore-20260101T000000000Z');
  fs.mkdirSync(path.join(work, 'previous'), { recursive: true, mode: 0o700 });
  fs.copyFileSync(path.join(data, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  const r = h.restore(BACKUP_B, data);
  check('R8 exit 1', r.code === 1, r.out);
  check('R8 tydligt fel', /utan journal/.test(r.out), r.out);
  check('R8 live-datat orört', sha256File(path.join(data, 'studyreward.db')) === dbHash);
}

// ------------------------------------------- R9 M4: säker städning av historik
{
  const data = h.newData('r9');
  const snap = h.newBackup(data, 'r9snap');
  const liveHash = sha256File(path.join(data, 'studyreward.db'));

  const doneDir = path.join(data, '.restore-done1');
  writeJournal(doneDir, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: liveHash,
    hadUploads: true, beforeUploadsDigest: treeSignature(path.join(data, 'uploads')).digest,
  });
  putPrevious(data, doneDir);

  const runningDir = path.join(data, '.restore-running');
  writeJournal(runningDir, { phase: 'uploads-installed', applied: { dbInstalled: true }, pid: 1, snapshot: snap });

  const noSnapDir = path.join(data, '.restore-nosnap');
  writeJournal(noSnapDir, { phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: path.join(h.tmp, 'finns-inte') });

  const noJournalDir = path.join(data, '.restore-nojournal');
  fs.mkdirSync(path.join(noJournalDir, 'previous'), { recursive: true, mode: 0o700 });

  const noJournalFilesDir = path.join(data, '.restore-nojournal-files');
  fs.mkdirSync(path.join(noJournalFilesDir, 'previous'), { recursive: true, mode: 0o700 });
  fs.copyFileSync(path.join(data, 'studyreward.db'), path.join(noJournalFilesDir, 'previous', 'studyreward.db'));

  const withoutYes = h.runRestore(['--clean-workdirs', '--data-dir', data]);
  check('R9 utan --yes exit 2', withoutYes.code === 2, withoutYes.out);
  check('R9 utan --yes rör inget', h.workdirs(data).length === 5, h.workdirs(data).join(','));

  const r = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('R9 städning exit 0', r.code === 0, r.out);
  const remaining = h.workdirs(data);
  check('R9 avslutad katalog med verifierad backup togs bort', !remaining.includes('.restore-done1'), remaining.join(','));
  check('R9 pågående katalog behölls', remaining.includes('.restore-running'), remaining.join(','));
  check('R9 katalog utan backup behölls', remaining.includes('.restore-nosnap'), remaining.join(','));
  check('R9 tom katalog utan journal togs bort', !remaining.includes('.restore-nojournal'), remaining.join(','));
  check('R9 katalog med previous/ utan journal behölls', remaining.includes('.restore-nojournal-files'), remaining.join(','));
  check('R9 pre-restore-backupen finns kvar och verifierar', fs.existsSync(snap) && verifyBackup(snap).ok);
  check('R9 live-databasen orörd', sha256File(path.join(data, 'studyreward.db')) === liveHash);
  check('R9 låset är släppt', !fs.existsSync(path.join(data, '.backup.lock')));
}

// ---------------------------------- R10 rollback vid fel (distinkta fixtures)
{
  const data = h.newData('r10');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads'));
  const r = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'fail:uploads-installed' });
  check('R10 exit 1', r.code === 1, r.out);
  check('R10 databasen är A:s igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, r.out);
  check('R10 uppladdningarna är A:s igen', treeSignature(path.join(data, 'uploads')).digest === upSig.digest, r.out);
  check('R10 markören är A:s', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-r10"]', r.out);
  check('R10 rollbacken verifierades', /Tillbaka på datat som gällde före återställningen/.test(r.out), r.out);
}

// ------------------------------------------------ R11 lås och server (regression)
{
  const data = h.newData('r11');
  fs.writeFileSync(path.join(data, '.backup.lock'), JSON.stringify({ pid: process.pid, procStart: null, purpose: 'test', startedAt: new Date().toISOString() }));
  const blockedBackup = h.runBackup(['--data-dir', data]);
  check('R11 backup blockeras av lås', blockedBackup.code === 1 && /pågår redan/.test(blockedBackup.out), blockedBackup.out);
  const blockedRestore = h.restore(BACKUP_B, data);
  check('R11 restore blockeras av lås', blockedRestore.code === 1 && /pågår redan/.test(blockedRestore.out), blockedRestore.out);
  fs.rmSync(path.join(data, '.backup.lock'));

  const server = net.createServer();
  await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));
  const blockedByServer = h.restore(BACKUP_B, data);
  await new Promise((resolve) => server.close(resolve));
  check('R11 levande server stoppar restore', blockedByServer.code === 1 && /lyssnar redan|stoppa servern/.test(blockedByServer.out), blockedByServer.out);
  check('R11 datat orört', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-r11"]');
}

// ------------------------------------------------ R12 skapade backuper verifierar
{
  let verified = 0;
  let failed = 0;
  for (const entry of fs.readdirSync(h.tmp)) {
    const backups = path.join(h.tmp, entry, 'data', 'backups');
    if (!fs.existsSync(backups)) continue;
    for (const name of fs.readdirSync(backups)) {
      const dir = path.join(backups, name);
      if (!fs.statSync(dir).isDirectory()) continue;
      if (h.runBackup(['--verify', dir]).code === 0) verified += 1;
      else failed += 1;
    }
  }
  check('R12 alla pre-restore-backuper verifierar', failed === 0 && verified > 0, `${verified} verifierade, ${failed} misslyckade`);
  check('R12 inga kvarlämnade lås i testkatalogerna', fs.readdirSync(h.tmp).every((entry) => !fs.existsSync(path.join(h.tmp, entry, 'data', '.backup.lock'))));
}

// ===================== Komplettering: kopplingskontroll i städningen =========

// T1: beforeDbHash stämmer inte med previous/studyreward.db -> behåll katalogen
{
  const other = h.newData('t1other');
  const data = h.newData('t1');
  const snap = h.newBackup(data, 't1snap');
  const work = path.join(data, '.restore-badhash');
  writeJournal(work, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: sha256File(path.join(other, 'studyreward.db')),
  });
  putPrevious(data, work, { uploads: false });
  const r = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('T1 katalogen behålls vid felaktig beforeDbHash', r.code === 0 && h.workdirs(data).includes('.restore-badhash'), r.out);
  check('T1 skälet redovisas', /beforeDbHash/.test(r.out), r.out);
  check('T1 previous/ är kvar', fs.existsSync(path.join(work, 'previous', 'studyreward.db')));
}

// T2: beforeUploadsDigest stämmer inte med previous/uploads -> behåll katalogen
{
  const other = h.newData('t2other');
  const data = h.newData('t2');
  const snap = h.newBackup(data, 't2snap');
  const work = path.join(data, '.restore-baduploads');
  writeJournal(work, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: sha256File(path.join(data, 'studyreward.db')),
    hadUploads: true, beforeUploadsDigest: treeSignature(path.join(other, 'uploads')).digest,
  });
  putPrevious(data, work);
  const r = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('T2 katalogen behålls vid felaktig beforeUploadsDigest', r.code === 0 && h.workdirs(data).includes('.restore-baduploads'), r.out);
  check('T2 skälet redovisas', /beforeUploadsDigest/.test(r.out), r.out);
  check('T2 previous/ är kvar', fs.existsSync(path.join(work, 'previous', 'uploads')));
}

// T3: en giltig backup som inte motsvarar innehållet i previous/ -> behåll
{
  const other = h.newData('t3other');
  const data = h.newData('t3');
  const wrongSnap = h.newBackup(other, 't3snap');
  const work = path.join(data, '.restore-wrongsnap');
  writeJournal(work, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: wrongSnap,
    hadDb: true, beforeDbHash: sha256File(path.join(data, 'studyreward.db')),
    hadUploads: true, beforeUploadsDigest: treeSignature(path.join(data, 'uploads')).digest,
  });
  putPrevious(data, work);
  const r = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('T3 giltig men fel backup -> katalogen behålls', r.code === 0 && h.workdirs(data).includes('.restore-wrongsnap'), r.out);
  check('T3 skälet är innehållsmismatch', /motsvarar inte innehållet/.test(r.out), r.out);
  check('T3 previous/ är kvar', fs.existsSync(path.join(work, 'previous', 'studyreward.db')));
}

// T4: riktig hård krasch (SIGKILL) lämnar låset kvar -> stale-återhämtning
{
  const { spawn } = await import('node:child_process');
  const data = h.newData('t4');
  const lockFile = path.join(data, '.backup.lock');
  const libPath = path.join(ROOT, 'scripts', 'backup-lib.mjs');
  const child = spawn(process.execPath, ['-e', `import('file://${libPath}').then((m) => { m.acquireLock(${JSON.stringify(data)}, 'kraschtest'); console.log('locked'); setInterval(() => {}, 1000); });`], { stdio: ['ignore', 'pipe', 'pipe'] });
  let lockPid = null;
  for (let i = 0; i < 200; i += 1) {
    try { lockPid = JSON.parse(fs.readFileSync(lockFile, 'utf8')).pid; } catch { lockPid = null; }
    if (Number.isInteger(lockPid)) break;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  const heldByChild = Number.isInteger(lockPid);
  child.kill('SIGKILL');
  await new Promise((resolve) => child.on('exit', resolve));
  check('T4 barnprocessen höll låset', heldByChild);
  check('T4 låsfilen finns kvar efter SIGKILL', fs.existsSync(lockFile));
  const r = h.restore(BACKUP_B, data);
  check('T4 stale lås tas över och restore lyckas', r.code === 0, r.out);
  check('T4 databasen är B:s', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
  check('T4 låset är borta efteråt', !fs.existsSync(lockFile));
}

// T5: avbrott mitt under städningen och säker hantering vid nästa körning
{
  const data = h.newData('t5');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const snap = h.newBackup(data, 't5snap');
  for (const tag of ['one', 'two']) {
    const work = path.join(data, `.restore-${tag}`);
    writeJournal(work, {
      phase: 'rolled-back', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
      hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
    });
  }
  const r1 = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data], { STUDYREWARD_RESTORE_TEST: 'crash:cleaned' });
  check('T5 första städningen avbryts av krasch', r1.code === 99, r1.out);
  check('T5 exakt en katalog städades innan kraschen', h.workdirs(data).length === 1, h.workdirs(data).join(','));
  check('T5 live-databasen orörd efter kraschen', sha256File(path.join(data, 'studyreward.db')) === dbHash);
  const r2 = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('T5 nästa körning städar resten', r2.code === 0 && h.workdirs(data).length === 0, r2.out);

  const half = path.join(data, '.restore-half');
  fs.mkdirSync(path.join(half, 'previous'), { recursive: true, mode: 0o700 });
  fs.copyFileSync(path.join(data, 'studyreward.db'), path.join(half, 'previous', 'studyreward.db'));
  const r3 = h.restore(BACKUP_B, data);
  check('T5 halvstädad katalog stoppar restore', r3.code === 1 && /utan journal/.test(r3.out), r3.out);
  const r4 = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('T5 halvstädad katalog behålls av städningen', r4.code === 0 && h.workdirs(data).includes('.restore-half'), r4.out);
  check('T5 live-databasen orörd', sha256File(path.join(data, 'studyreward.db')) === dbHash);
}

// T6: journal utan hashvärden -> inget falskt verifieringsbesked
{
  const old = h.newData('t6old');
  const data = h.newData('t6');
  const work = path.join(data, '.restore-nohash');
  writeJournal(work, { phase: 'done', applied: { dbInstalled: true }, pid: 1, hadDb: true });
  fs.rmSync(path.join(data, 'studyreward.db'));
  fs.rmSync(path.join(data, 'uploads'), { recursive: true, force: true });
  fs.copyFileSync(path.join(old, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  fs.cpSync(path.join(old, 'uploads'), path.join(work, 'previous', 'uploads'), { recursive: true });
  const r = h.restore(BACKUP_B, data);
  check('T6 restore fortsätter efter reparation', r.code === 0, r.out);
  check('T6 inget falskt verifieringsbesked', !/verifierad mot journalen/.test(r.out), r.out);
  check('T6 ofullständig verifiering redovisas', /ofullständig/.test(r.out) && /manuellt/.test(r.out), r.out);
  check('T6 databasen är B:s', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
}

// T7: journalfel vid done efter fullt verifierad restore
{
  const data = h.newData('t7');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const r = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'fail-journal-done' });
  check('T7 exit 1', r.code === 1, r.out);
  check('T7 besked om färdigverifierad men rullad restore', /färdigverifierad/.test(r.out) && /rullats tillbaka/.test(r.out), r.out);
  check('T7 databasen är A igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, r.out);
  check('T7 uppladdningarna är A igen', treeSignature(path.join(data, 'uploads')).digest === upSig, r.out);
  const dirs = h.workdirs(data);
  let phase = null;
  try { phase = JSON.parse(fs.readFileSync(path.join(data, dirs[0], 'journal.json'), 'utf8')).phase; } catch { /* ingen katalog */ }
  check('T7 arbetskatalogen är avslutad (rolled-back)', dirs.length === 1 && phase === 'rolled-back', `${dirs.join(',')} ${phase}`);
  const r2 = h.restore(BACKUP_B, data);
  check('T7 efterföljande restore lyckas', r2.code === 0, r2.out);
  check('T7 databasen är B efter omkörning', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r2.out);
}

// T8: --dry-run visar exakt vad som skulle tas bort och ändrar ingenting
{
  const other = h.newData('t8other');
  const data = h.newData('t8');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const snap = h.newBackup(data, 't8snap');

  const good = path.join(data, '.restore-good');
  writeJournal(good, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
  });
  putPrevious(data, good);

  const bad = path.join(data, '.restore-bad');
  writeJournal(bad, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: sha256File(path.join(other, 'studyreward.db')),
  });
  putPrevious(data, bad, { uploads: false });

  const empty = path.join(data, '.restore-empty');
  fs.mkdirSync(path.join(empty, 'previous'), { recursive: true, mode: 0o700 });

  const before = h.snapshotTree(data);
  const r = h.runRestore(['--clean-workdirs', '--dry-run', '--data-dir', data]);
  check('T8 dry-run exit 0 utan --yes', r.code === 0, r.out);
  check('T8 visar vad som skulle tas bort', /SKULLE TA BORT .*\.restore-good/.test(r.out), r.out);
  check('T8 visar journal-lös tom katalog', /SKULLE TA BORT .*\.restore-empty/.test(r.out), r.out);
  check('T8 visar bevarad katalog med skäl', /BEHÅLLEN .*\.restore-bad.*beforeDbHash/.test(r.out), r.out);
  check('T8 summerar utan att ändra', /Dry-run: 2 skulle tas bort, 1 behålls\. Ingenting har ändrats\./.test(r.out), r.out);
  check('T8 inga kataloger raderades', ['.restore-good', '.restore-bad', '.restore-empty'].every((name) => fs.existsSync(path.join(data, name))));
  check('T8 datat är helt oförändrat (även inget lås)', h.snapshotTree(data) === before);
  check('T8 databasen är oförändrad', sha256File(path.join(data, 'studyreward.db')) === dbHash);
}

// T9: testkrokar kräver uttryckligen NODE_ENV=test
{
  const data = h.newData('t9');
  const before = h.snapshotTree(data);
  const blocked = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'crash:staged', NODE_ENV: undefined });
  check('T9 krok utan NODE_ENV=test vägras', blocked.code === 1 && /testkrokar är avstängda/.test(blocked.out), blocked.out);
  check('T9 inget ändrades vid vägran', h.snapshotTree(data) === before, blocked.out);
  const blockedProd = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'crash:staged', NODE_ENV: 'production' });
  check('T9 krok i produktion vägras', blockedProd.code === 1 && /testkrokar är avstängda/.test(blockedProd.out), blockedProd.out);
  check('T9 fortfarande orört', h.snapshotTree(data) === before);
  const allowed = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'crash:staged', NODE_ENV: 'test' });
  check('T9 kroken fungerar i testmiljö', allowed.code === 99, allowed.out);
}

// T10: riktig krasch efter db-installed -> recovery rullar tillbaka, omkörning lyckas
{
  const data = h.newData('t10');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const crashed = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'crash:db-installed' });
  check('T10 krasch after db-installed', crashed.code === 99, crashed.out);
  const recovered = h.restore(BACKUP_B, data);
  check('T10 nästa körning rullar tillbaka', recovered.code === 1 && /Rollbacken är genomförd/.test(recovered.out), recovered.out);
  check('T10 databasen är A igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, recovered.out);
  check('T10 uppladdningarna är A igen', treeSignature(path.join(data, 'uploads')).digest === upSig);
  const retried = h.restore(BACKUP_B, data);
  check('T10 omkörning installerar B', retried.code === 0 && JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', retried.out);
}

// T11: riktig krasch efter uploads-placed -> uppladdningarna rullas tillbaka
{
  const data = h.newData('t11');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const crashed = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'crash:uploads-placed' });
  check('T11 krasch after uploads-placed', crashed.code === 99, crashed.out);
  const recovered = h.restore(BACKUP_B, data);
  check('T11 nästa körning rullar tillbaka', recovered.code === 1, recovered.out);
  check('T11 databasen är A igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, recovered.out);
  check('T11 uppladdningarna är A igen', treeSignature(path.join(data, 'uploads')).digest === upSig, recovered.out);
  check('T11 B:s uppladdning är borta', !fs.existsSync(path.join(data, 'uploads/fixture-b/marker.txt')));
}

// T12: riktig krasch efter db-renamed (databasen undanflyttad) -> återställs
{
  const data = h.newData('t12');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const crashed = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: 'crash:db-renamed' });
  check('T12 krasch after db-renamed', crashed.code === 99, crashed.out);
  check('T12 databasen låg undanflyttad efter kraschen', !fs.existsSync(path.join(data, 'studyreward.db')), crashed.out);
  const recovered = h.restore(BACKUP_B, data);
  check('T12 nästa körning lägger tillbaka databasen', recovered.code === 1 && /Rollbacken är genomförd/.test(recovered.out), recovered.out);
  check('T12 databasen är A igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, recovered.out);
  check('T12 markören är A', JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-t12"]', recovered.out);
}

// T14: normal körning utan NODE_ENV (produktionsläge) påverkas inte av grinden
{
  const data = h.newData('t14');
  const r = h.restore(BACKUP_B, data, { NODE_ENV: undefined });
  check('T14 restore fungerar utan NODE_ENV när ingen krok är satt', r.code === 0 && JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', r.out);
}

// T13: --dry-run utan --clean-workdirs avvisas
{
  const data = h.newData('t13');
  const before = h.snapshotTree(data);
  const r = h.runRestore(['--dry-run', '--data-dir', data]);
  check('T13 --dry-run utan --clean-workdirs avvisas', r.code === 1 && /bara användas tillsammans med --clean-workdirs/.test(r.out), r.out);
  check('T13 inget ändrades', h.snapshotTree(data) === before);
}

// ==================== Fas 3: alla faser, signaler, scratch, TMPDIR ===========

// Varje fas i afterPhase ska kunna krascha och återhämtas till exakt A, varefter
// en ny körning installerar B.
const ALL_PHASES = [
  'staged', 'db-moved-aside', 'db-renamed', 'db-placed', 'db-installed',
  'uploads-renamed', 'uploads-moved-aside', 'uploads-placed', 'uploads-installed',
];
for (const phase of ALL_PHASES) {
  const data = h.newData(`fas-${phase}`);
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const crashed = h.restore(BACKUP_B, data, { STUDYREWARD_RESTORE_TEST: `crash:${phase}` });
  check(`FAS ${phase}: krasch`, crashed.code === 99, crashed.out);
  const recovered = h.restore(BACKUP_B, data);
  check(`FAS ${phase}: nästa körning rullar tillbaka`, recovered.code === 1 && /Rollbacken är genomförd/.test(recovered.out), recovered.out);
  check(`FAS ${phase}: databasen är A`, sha256File(path.join(data, 'studyreward.db')) === dbHash, recovered.out);
  check(`FAS ${phase}: uppladdningarna är A`, treeSignature(path.join(data, 'uploads')).digest === upSig, recovered.out);
  check(`FAS ${phase}: markören är A`, JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === `["fixture-fas-${phase}"]`, recovered.out);
  check(`FAS ${phase}: låset är släppt`, !fs.existsSync(path.join(data, '.backup.lock')));
  const retried = h.restore(BACKUP_B, data);
  check(`FAS ${phase}: omkörning installerar B`, retried.code === 0 && JSON.stringify(h.markers(path.join(data, 'studyreward.db'))) === '["fixture-b"]', retried.out);
}

// SIGINT mitt i en återställning: rollback ska ge A och exit 1.
{
  const data = h.newData('sigint');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const scratchBefore = h.scratch();
  const proc = h.spawnRestore([BACKUP_B, '--data-dir', data, '--port', String(PORT), '--yes'], { STUDYREWARD_RESTORE_TEST: 'hold:db-installed' });
  let ready = false;
  try {
    await proc.waitForText('TESTKROK: väntar efter db-installed');
    ready = true;
    proc.child.kill('SIGINT');
  } finally {
    if (!ready) proc.child.kill('SIGKILL');
  }
  const r = await proc.done;
  check('SIGINT: processen väntade i fasen', ready, r.out);
  check('SIGINT: exit 1', r.code === 1, r.out);
  check('SIGINT: avbrottet rapporteras', /Avbruten av SIGINT/.test(r.out), r.out);
  check('SIGINT: databasen är A igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, r.out);
  check('SIGINT: uppladdningarna är A igen', treeSignature(path.join(data, 'uploads')).digest === upSig, r.out);
  check('SIGINT: låset är släppt', !fs.existsSync(path.join(data, '.backup.lock')));
  check('SIGINT: ingen scratch kvar', JSON.stringify(h.scratch()) === JSON.stringify(scratchBefore), h.scratch().join(','));
}

// SIGTERM mitt i en återställning: samma rollback.
{
  const data = h.newData('sigterm');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const scratchBefore = h.scratch();
  const proc = h.spawnRestore([BACKUP_B, '--data-dir', data, '--port', String(PORT), '--yes'], { STUDYREWARD_RESTORE_TEST: 'hold:uploads-placed' });
  let ready = false;
  try {
    await proc.waitForText('TESTKROK: väntar efter uploads-placed');
    ready = true;
    proc.child.kill('SIGTERM');
  } finally {
    if (!ready) proc.child.kill('SIGKILL');
  }
  const r = await proc.done;
  check('SIGTERM: processen väntade i fasen', ready, r.out);
  check('SIGTERM: exit 1', r.code === 1, r.out);
  check('SIGTERM: avbrottet rapporteras', /Avbruten av SIGTERM/.test(r.out), r.out);
  check('SIGTERM: databasen är A igen', sha256File(path.join(data, 'studyreward.db')) === dbHash, r.out);
  check('SIGTERM: uppladdningarna är A igen', treeSignature(path.join(data, 'uploads')).digest === upSig, r.out);
  check('SIGTERM: ingen scratch kvar', JSON.stringify(h.scratch()) === JSON.stringify(scratchBefore), h.scratch().join(','));
}

// SIGTERM under en pågående städning: scratch ska städas, exit 143.
{
  const data = h.newData('sigclean');
  const snap = h.newBackup(data, 'sigclean-snap');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  for (const name of ['.restore-a', '.restore-b']) {
    const work = path.join(data, name);
    writeJournal(work, {
      phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
      hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
    });
    putPrevious(data, work);
  }
  const scratchBefore = h.scratch();
  const proc = h.spawnRestore(['--clean-workdirs', '--yes', '--data-dir', data], { STUDYREWARD_RESTORE_TEST: 'hold:cleaned' });
  let ready = false;
  try {
    await proc.waitForText('TESTKROK: väntar efter cleaned');
    ready = true;
    check('städning SIGTERM: scratch finns medan körningen pågår', h.scratch().length > scratchBefore.length, h.scratch().join(','));
    proc.child.kill('SIGTERM');
  } finally {
    if (!ready) proc.child.kill('SIGKILL');
  }
  const r = await proc.done;
  check('städning SIGTERM: exit 143', r.code === 143, r.out);
  check('städning SIGTERM: scratch städad', JSON.stringify(h.scratch()) === JSON.stringify(scratchBefore), h.scratch().join(','));
  check('städning SIGTERM: live-data orörd', sha256File(path.join(data, 'studyreward.db')) === dbHash, r.out);
  check('städning SIGTERM: låset är släppt', !fs.existsSync(path.join(data, '.backup.lock')));
}

// Ingen scratch kvar efter normal avslutning eller krasch via process.exit.
{
  const data = h.newData('scratch');
  const snap = h.newBackup(data, 'scratch-snap');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const doneJournal = {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
  };
  const work = path.join(data, '.restore-one');
  writeJournal(work, doneJournal);
  putPrevious(data, work);
  const before = h.scratch();
  const dry = h.runRestore(['--clean-workdirs', '--dry-run', '--data-dir', data]);
  check('scratch: dry-run lämnar ingen scratch', dry.code === 0 && JSON.stringify(h.scratch()) === JSON.stringify(before), h.scratch().join(','));
  const real = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('scratch: normal städning lämnar ingen scratch', real.code === 0 && JSON.stringify(h.scratch()) === JSON.stringify(before), h.scratch().join(','));
  const work2 = path.join(data, '.restore-two');
  writeJournal(work2, doneJournal);
  putPrevious(data, work2);
  const crashed = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data], { STUDYREWARD_RESTORE_TEST: 'crash:cleaned' });
  check('scratch: krasch via process.exit lämnar ingen scratch', crashed.code === 99 && JSON.stringify(h.scratch()) === JSON.stringify(before), `${crashed.code} ${h.scratch().join(',')}`);
}

// Saknad eller otillgänglig TMPDIR ska ge ett tydligt fel innan något raderas.
{
  const data = h.newData('tmpdir');
  const snap = h.newBackup(data, 'tmpdir-snap');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const work = path.join(data, '.restore-behall');
  writeJournal(work, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
  });
  putPrevious(data, work);
  const missing = path.join(h.tmp, 'saknad-tmpdir');
  const r = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data], { TMPDIR: missing });
  check('TMPDIR saknas: tydligt fel', r.code === 1 && /kunde inte skapa en tillfällig katalog/.test(r.out), r.out);
  check('TMPDIR saknas: inget raderat', fs.existsSync(work), r.out);
  const asFile = path.join(h.tmp, 'tmpdir-ar-en-fil');
  fs.writeFileSync(asFile, 'inte en katalog');
  const r2 = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data], { TMPDIR: asFile });
  check('TMPDIR är en fil: tydligt fel', r2.code === 1 && /kunde inte skapa en tillfällig katalog/.test(r2.out), r2.out);
  check('TMPDIR är en fil: inget raderat', fs.existsSync(work), r2.out);
}

// Dry-run och riktig städning ska fatta identiska beslut.
{
  const data = h.newData('paritet');
  const snap = h.newBackup(data, 'paritet-snap');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  const goodJournal = {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
  };
  for (const name of ['.restore-ok1', '.restore-ok2']) {
    writeJournal(path.join(data, name), goodJournal);
    putPrevious(data, path.join(data, name));
  }
  const bad = path.join(data, '.restore-bad');
  writeJournal(bad, {
    phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
    hadDb: true, beforeDbHash: '0'.repeat(64), hadUploads: false,
  });
  putPrevious(data, bad, { uploads: false });

  const names = (out, pattern) => [...out.matchAll(pattern)].map((match) => path.basename(match[1])).sort();
  const beforeTree = h.snapshotTree(data);
  const dry = h.runRestore(['--clean-workdirs', '--dry-run', '--data-dir', data]);
  const dryDeletes = names(dry.out, /SKULLE TA BORT (\S+)/g);
  const dryKeeps = names(dry.out, /BEHÅLLEN (\S+)/g);
  check('paritet: dry-run ändrar ingenting', dry.code === 0 && h.snapshotTree(data) === beforeTree, dry.out);
  const real = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  const realDeletes = names(real.out, /Borttagen (\S+)/g);
  const realKeeps = names(real.out, /BEHÅLLEN (\S+)/g);
  check('paritet: samma borttagningsbeslut', JSON.stringify(dryDeletes) === JSON.stringify(realDeletes), `dry=${dryDeletes} real=${realDeletes}`);
  check('paritet: samma bevarandebeslut', JSON.stringify(dryKeeps) === JSON.stringify(realKeeps), `dry=${dryKeeps} real=${realKeeps}`);
  check('paritet: alla tre kataloger hanterades', realDeletes.length + realKeeps.length === 3, `${realDeletes} ${realKeeps}`);
  check('paritet: live-data orörd', sha256File(path.join(data, 'studyreward.db')) === dbHash && treeSignature(path.join(data, 'uploads')).digest === upSig);
}

// Symlinkar ska avvisas uttryckligen och aldrig följas.
{
  const data = h.newData('symlink');
  const outside = path.join(h.tmp, 'symlink-mal');
  fs.mkdirSync(outside, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(outside, 'viktig.txt'), 'orörd');
  fs.symlinkSync(outside, path.join(data, '.restore-lank'));
  const r = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data]);
  check('symlink: arbetskatalogen behålls', r.code === 0 && fs.existsSync(path.join(data, '.restore-lank')), r.out);
  check('symlink: skälet är explicit', /symbolisk länk/.test(r.out), r.out);
  check('symlink: målet är orört', fs.existsSync(path.join(outside, 'viktig.txt')));

  const live = h.newData('symlink-live');
  const data2 = h.newData('symlink-prev');
  const work = path.join(data2, '.restore-prevlank');
  fs.mkdirSync(work, { recursive: true, mode: 0o700 });
  fs.symlinkSync(path.join(live, 'uploads'), path.join(work, 'previous'));
  writeJournal(work, { phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: null, hadDb: false, hadUploads: false });
  const r2 = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', data2]);
  check('symlink previous/: behålls', r2.code === 0 && fs.existsSync(work), r2.out);
  check('symlink previous/: skälet är explicit', /symbolisk länk/.test(r2.out), r2.out);
  check('symlink previous/: målet är orört', fs.existsSync(path.join(live, 'uploads')));
}

// Samtidig dry-run medan en riktig städning pågår: dry-run ska inte blockeras,
// inte radera något och inte skapa konflikt.
{
  const data = h.newData('samtidig');
  const snap = h.newBackup(data, 'samtidig-snap');
  const dbHash = sha256File(path.join(data, 'studyreward.db'));
  const upSig = treeSignature(path.join(data, 'uploads')).digest;
  for (const name of ['.restore-one', '.restore-two', '.restore-three']) {
    writeJournal(path.join(data, name), {
      phase: 'done', applied: { dbInstalled: true }, pid: 1, snapshot: snap,
      hadDb: true, beforeDbHash: dbHash, hadUploads: true, beforeUploadsDigest: upSig,
    });
    putPrevious(data, path.join(data, name));
  }
  const scratchBefore = h.scratch();
  const proc = h.spawnRestore(['--clean-workdirs', '--yes', '--data-dir', data], { STUDYREWARD_RESTORE_TEST: 'hold:cleaned' });
  let ready = false;
  try {
    await proc.waitForText('TESTKROK: väntar efter cleaned');
    ready = true;
    const dry = h.runRestore(['--clean-workdirs', '--dry-run', '--data-dir', data]);
    check('samtidig dry-run: exit 0 trots pågående städning', dry.code === 0, dry.out);
    check('samtidig dry-run: rapporterar kvarvarande kataloger', /SKULLE TA BORT \S+\.restore-/.test(dry.out), dry.out);
    check('samtidig dry-run: raderar ingenting', h.workdirs(data).length === 2, h.workdirs(data).join(','));
    check('samtidig dry-run: live-data orörd', sha256File(path.join(data, 'studyreward.db')) === dbHash);
  } finally {
    if (ready) proc.child.kill('SIGTERM'); else proc.child.kill('SIGKILL');
  }
  const r = await proc.done;
  check('samtidig städning: avbruten med 143', r.code === 143, r.out);
  check('samtidig städning: scratch städad', JSON.stringify(h.scratch()) === JSON.stringify(scratchBefore), h.scratch().join(','));
}

// Tomt --data-dir= ska avvisas i stället för att tolkas som cwd.
{
  const r = h.runRestore(['--clean-workdirs', '--dry-run', '--data-dir=']);
  check('tomt --data-dir= avvisas', r.code === 1 && /--data-dir kräver en katalog/.test(r.out), r.out);
}

process.exit(h.summary() === 0 ? 0 : 1);
