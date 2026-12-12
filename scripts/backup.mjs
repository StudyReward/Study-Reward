#!/usr/bin/env node
// Konsekvent säkerhetskopia: VACUUM INTO (aldrig cp av db/wal), uploads-arkiv
// och SHA256SUMS. Skriptet raderar aldrig något – retention rapporteras bara.
//
// Användning:
//   node scripts/backup.mjs [--data-dir <katalog>] [--backup-dir <katalog>] [--keep <antal>]
//   node scripts/backup.mjs --verify <backup-katalog>
//
// --verify är read-only: det kontrollerar en befintlig backup före återställning
// och rör varken live-databasen eller backupkatalogen.
//
// H3.6.98: --backup-dir gör att utdata kan ligga utanför datakatalogen. I drift
// monteras datakatalogen read-only i backupcontainern och backupkatalogen
// skrivbar på en egen sökväg (se docker-compose.yml och
// docs/backup-isolation.md). Standard är fortfarande <data-dir>/backups, så en
// körning på värden fungerar som förut.
import fs from 'node:fs';
import path from 'node:path';
import { acquireLock, createBackup, lockFileExists, verifyBackup } from './backup-lib.mjs';
import { assertBackupDirectorySafe, assertBackupRootLocation } from './backup-permissions.mjs';
import { preflightOrExit } from './ops-preflight.mjs';

/** @param {string} message @returns {never} */
const fail = (message) => { console.error(`FEL: ${message}`); process.exit(1); };

// H3.6.97: argumenten tolkas strikt. Tidigare ignorerades okända flaggor tyst,
// så ett stavfel kunde köra en annan åtgärd än den som efterfrågades.
const args = process.argv.slice(2);
/** @type {{ dataDir: string|null, backupDir: string|null, keep: string|null, verify: string|null }} */
const options = { dataDir: null, backupDir: null, keep: null, verify: null };
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--help' || arg === '-h') {
    console.log('Användning: node scripts/backup.mjs [--data-dir <katalog>] [--backup-dir <katalog>] [--keep <antal>]');
    console.log('           node scripts/backup.mjs --verify <backup-katalog>');
    console.log('           node scripts/restore.mjs <backup-katalog> --yes');
    process.exit(0);
  }
  if (arg === '--data-dir' || arg === '--backup-dir' || arg === '--keep' || arg === '--verify') {
    const value = args[index + 1];
    if (value === undefined || value === '' || value.startsWith('-')) fail(`${arg} kräver ett värde`);
    index += 1;
    if (arg === '--data-dir') options.dataDir = value;
    else if (arg === '--backup-dir') options.backupDir = value;
    else if (arg === '--keep') options.keep = value;
    else options.verify = value;
    continue;
  }
  fail(`okänt argument: ${arg}`);
}

const DATA_DIR = path.resolve(options.dataDir ?? process.env.DATA_DIR ?? path.join(process.cwd(), 'data'));
const BACKUP_DIR = path.resolve(options.backupDir ?? process.env.BACKUP_DIR ?? path.join(DATA_DIR, 'backups'));
const KEEP = options.keep === null ? 5 : Number(options.keep);
if (!Number.isInteger(KEEP) || KEEP < 1) fail(`--keep måste vara ett heltal 1 eller mer (fick "${options.keep}")`);

// ---------------------------------------------------------------- verifiering
const verifyTarget = options.verify;
if (args.includes('--verify') && !verifyTarget) {
  fail('--verify kräver en backupkatalog, t.ex. --verify data/backups/clean-20260101T120000000Z');
}

if (verifyTarget) {
  // H3.6.97: en backup som är läsbar för grupp eller andra får inte godkännas.
  // Kontrollen sker före verifyBackup, så svaret blir ett tydligt FEL i stället
  // för en varning bland alla PASS-rader.
  try {
    assertBackupDirectorySafe(verifyTarget);
  } catch (error) {
    const err = /** @type {Error} */ (error);
    fail(err.message);
  }
  // H3.7.01: verifieringen packar upp hela arkivet i /tmp. Kontrollera minne
  // och utrymme innan något packas upp, så ett för litet tmpfs ger ett tydligt
  // FEL i stället för ENOSPC eller OOM mitt i kontrollen.
  preflightOrExit({
    operation: 'verify',
    dataDir: DATA_DIR,
    backupDir: path.resolve(verifyTarget),
  });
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
const DB_FILE = path.join(DATA_DIR, 'studyreward.db');
if (!fs.existsSync(DB_FILE)) fail(`hittar ingen databas på ${DB_FILE}`);
// En länk till en annan fil får aldrig bli källa för en backup: då skulle
// kopian kunna innehålla data som inte hör till den här datakatalogen.
const dbStat = fs.lstatSync(DB_FILE);
if (dbStat.isSymbolicLink()) fail(`${DB_FILE} är en symbolisk länk – avbryter`);
if (!dbStat.isFile()) fail(`${DB_FILE} är inte en vanlig fil – avbryter`);
// H3.6.96: en backupkatalog med 0755 gav tidigare bara en varning. Nu avbryts
// körningen innan något skrivs. En saknad katalog skapas av createBackup med
// mode 0700 och kontrolleras med filhandtag (H3.6.98).
// Platsen prövas först: annars hinner låset skapa en katalog inuti uploads/
// innan createBackup avvisar sökvägen.
try {
  assertBackupRootLocation(DATA_DIR, BACKUP_DIR);
  assertBackupDirectorySafe(BACKUP_DIR);
} catch (error) {
  const err = /** @type {Error} */ (error);
  fail(err.message);
}

// H3.7.01: förkontroll före första skrivningen. Behovet räknas ur databasens
// storlek och uppladdningsträdets storlek; taket jämförs med /tmp, cgroupens
// minnestak och värdens lediga minne. Ett för litet tmpfs eller för lite RAM
// avbryter här, inte mitt i arkiveringen.
preflightOrExit({ operation: 'backup', dataDir: DATA_DIR, backupDir: BACKUP_DIR });

// Låset i backupkatalogen hindrar två samtidiga säkerhetskopieringar. När
// datakatalogen är skrivbar tas även dess lås: det är samma lås som
// restore.mjs använder, så en återställning och en backup kan aldrig byta ut
// datan under varandra. I backupcontainern är datakatalogen read-only; då kan
// låset inte skapas, och en redan befintlig låsfil (pågående återställning)
// får aldrig ignoreras.
/** @type {ReturnType<typeof acquireLock> | null} */
let primaryLock = null;
try {
  primaryLock = acquireLock(BACKUP_DIR, 'säkerhetskopiering');
} catch (error) {
  const err = /** @type {Error} */ (error);
  fail(err.message);
}
if (!primaryLock) fail(`kunde inte ta låset i ${BACKUP_DIR}`);
const primary = /** @type {{ release: () => void }} */ (primaryLock);
/** @type {ReturnType<typeof acquireLock> | null} */
let dataLock = null;
try {
  dataLock = acquireLock(DATA_DIR, 'säkerhetskopiering', { optional: true });
  if (!dataLock && lockFileExists(DATA_DIR)) {
    fail(`en återställning kan pågå: ${path.join(DATA_DIR, '.backup.lock')} finns. Vänta tills den är klar.`);
  }
  if (!dataLock) {
    console.error('INFO: datakatalogen är read-only – låset för återställning kunde inte skapas här.');
  }
} catch (error) {
  const err = /** @type {Error} */ (error);
  primary.release();
  fail(err.message);
}

let backup;
try {
  backup = createBackup({ dataDir: DATA_DIR, backupDir: BACKUP_DIR, prefix: 'clean', keep: KEEP });
} catch (error) {
  const err = /** @type {Error} */ (error);
  fail(err.message);
} finally {
  if (dataLock) dataLock.release();
  primary.release();
}

// Kontrollera den nya katalogen innan något rapporteras som lyckat. createBackup
// sätter 0700/0600; kontrollen bevisar att det blev så även på ett oväntat
// filsystem, och ett fel ger inget "Backup:"-svar.
try {
  assertBackupDirectorySafe(backup.dir);
} catch (error) {
  const err = /** @type {Error} */ (error);
  fail(`${err.message} – backupen skapades men katalogen är inte privat`);
}

console.log(`Backup: ${backup.dir}`);
console.log(`  databas: integrity=${backup.integrity}, sessioner=${backup.counts.sessions}, användare=${backup.counts.users}, uppladdningar=${backup.counts.uploads}`);
console.log(`  läsväg: ${backup.strategy}`);
console.log(`  uploads-arkiv: ${backup.archivedUploads} filer (källa ${backup.sourceUploads})`);
console.log('  råa sessionstoken i kopian: 0');
// H3.6.89 (L-02): den här processen skapar kopian och skriver SHA256SUMS –
// den verifierar den inte. Tidigare stod det "SHA256SUMS verifierad: ja"
// här, vilket var missvisande för den som körde skriptet manuellt.
console.log('  SHA256SUMS skriven: ja (kontrollera med --verify eller deploy/backup.sh)');
console.log(`  backuper totalt: ${backup.existing.length} (rekommenderat att behålla ${backup.keep})`);
if (backup.extra.length) console.log(`  äldre backuper som kan tas bort manuellt: ${backup.extra.join(', ')}`);
console.log('  Ingenting har raderats – retention hanteras manuellt (deploy/backup.sh).');
