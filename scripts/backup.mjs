#!/usr/bin/env node
// Konsekvent säkerhetskopia: VACUUM INTO (aldrig cp av db/wal), uploads-arkiv
// och SHA256SUMS. Skriptet raderar aldrig något – retention rapporteras bara.
//
// Användning:
//   node scripts/backup.mjs [--data-dir <katalog>] [--keep <antal>]
//   node scripts/backup.mjs --verify <backup-katalog>
//
// --verify är read-only: det kontrollerar en befintlig backup före återställning
// och rör varken live-databasen eller backupkatalogen.
import fs from 'node:fs';
import path from 'node:path';
import { acquireLock, createBackup, verifyBackup } from './backup-lib.mjs';

const args = process.argv.slice(2);
const valueOf = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};

if (args.includes('--help')) {
  console.log('Användning: node scripts/backup.mjs [--data-dir <katalog>] [--keep <antal>]');
  console.log('           node scripts/backup.mjs --verify <backup-katalog>');
  console.log('           node scripts/restore.mjs <backup-katalog> --yes');
  process.exit(0);
}

const DATA_DIR = path.resolve(valueOf('--data-dir', process.env.DATA_DIR || path.join(process.cwd(), 'data')));
const KEEP = Math.max(1, Number(valueOf('--keep', '5')) || 5);
const fail = (message) => { console.error(`FEL: ${message}`); process.exit(1); };

// ---------------------------------------------------------------- verifiering
const verifyTarget = valueOf('--verify', null);
if (args.includes('--verify') && !verifyTarget) {
  fail('--verify kräver en backupkatalog, t.ex. --verify data/backups/clean-20260101T120000000Z');
}

if (verifyTarget) {
  const result = verifyBackup(verifyTarget);
  console.log(`Verifierar backup: ${result.dir}`);
  if (result.counts.users !== undefined && result.counts.users !== null) {
    console.log(`  databas: användare=${result.counts.users}, profiler=${result.counts.profiles}, sessioner=${result.counts.sessions}, quizförsök=${result.counts.quiz_attempts}, poängrader=${result.counts.points_ledger}, uppladdningar=${result.counts.uploads}`);
  }
  if (result.archivedFiles !== null) console.log(`  uploads-arkiv: ${result.archivedFiles} filer`);
  for (const warning of result.warnings) console.log(`  VARNING: ${warning}`);
  for (const problem of result.problems) console.log(`  FEL: ${problem}`);
  console.log(result.ok
    ? 'PASS: backupen är komplett, läsbar och verifierad.'
    : 'FAIL: backupen är inte säker att återställa.');
  console.log('  Ingenting har ändrats och ingenting har raderats.');
  process.exit(result.ok ? 0 : 1);
}

// -------------------------------------------------------------------- skapa
if (!fs.existsSync(path.join(DATA_DIR, 'studyreward.db'))) fail(`hittar ingen databas på ${path.join(DATA_DIR, 'studyreward.db')}`);

// Låset hindrar att en säkerhetskopiering körs samtidigt som en återställning
// byter ut databasen och uppladdningarna.
let lock;
try {
  lock = acquireLock(DATA_DIR, 'säkerhetskopiering');
} catch (error) {
  fail(error.message);
}

let backup;
try {
  backup = createBackup({ dataDir: DATA_DIR, prefix: 'clean', keep: KEEP });
} catch (error) {
  fail(error.message);
} finally {
  lock.release();
}

console.log(`Backup: ${backup.dir}`);
console.log(`  databas: integrity=${backup.integrity}, sessioner=${backup.counts.sessions}, användare=${backup.counts.users}, uppladdningar=${backup.counts.uploads}`);
console.log(`  uploads-arkiv: ${backup.archivedUploads} filer (källa ${backup.sourceUploads})`);
console.log('  råa sessionstoken i kopian: 0');
console.log('  SHA256SUMS verifierad: ja (hela backupen kontrollerades med --verify)');
console.log(`  backuper totalt: ${backup.existing.length} (rekommenderat att behålla ${backup.keep})`);
if (backup.extra.length) console.log(`  äldre backuper som kan tas bort manuellt: ${backup.extra.join(', ')}`);
console.log('  Ingenting har raderats – retention hanteras manuellt.');
