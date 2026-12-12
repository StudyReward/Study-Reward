#!/usr/bin/env node
// Verifierar samtliga backuper i en katalog – helt skrivskyddat.
//
//   node scripts/verify-backups.mjs [backup-katalog]
//   node scripts/verify-backups.mjs --data-dir <datakatalog>
//
// Standard är <datakatalog>/backups (DATA_DIR eller ./data). Varje backup
// rapporteras separat och kommandot avslutar med exit 1 om någon är felaktig.
// Backuperna ändras, repareras eller raderas aldrig; verifieringen läser bara.
import fs from 'node:fs';
import path from 'node:path';
import { verifyBackup } from './backup-lib.mjs';
import { assertBackupDirectorySafe } from './backup-permissions.mjs';
import { preflightOrExit } from './ops-preflight.mjs';

const fail = (message) => {
  console.error(`FEL: ${message}`);
  process.exit(1);
};

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Användning: node scripts/verify-backups.mjs [backup-katalog]');
  console.log('           node scripts/verify-backups.mjs --data-dir <datakatalog>');
  console.log('  Standard: <datakatalog>/backups (DATA_DIR eller ./data).');
  console.log('  Skrivskyddat: backuperna ändras, repareras eller raderas aldrig.');
  console.log('  --allow-empty: en tom backupkatalog ger exit 0 (för övningar).');
  process.exit(0);
}

let dataDir = null;
let positional = null;
let allowEmpty = false;
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--allow-empty') {
    allowEmpty = true;
  } else if (arg === '--data-dir') {
    dataDir = args[++index];
    if (!dataDir) fail('--data-dir kräver en katalog');
  } else if (arg.startsWith('--data-dir=')) {
    dataDir = arg.slice('--data-dir='.length);
    if (!dataDir) fail('--data-dir kräver en katalog');
  } else if (arg.startsWith('-')) {
    fail(`okänt argument: ${arg}`);
  } else if (positional) {
    fail('ange högst en backupkatalog');
  } else {
    positional = arg;
  }
}

const dir = path.resolve(positional
  || path.join(dataDir || process.env.DATA_DIR || path.join(process.cwd(), 'data'), 'backups'));
if (!fs.existsSync(dir)) fail(`hittar ingen backupkatalog på ${dir}`);
if (!fs.statSync(dir).isDirectory()) fail(`${dir} är inte en katalog`);
// H3.7.03: varje verifiering packar upp arkivet i /tmp. Utan förkontroll
// kunde övervakningen själv gå i OOM eller ENOSPC och larma om fel sak.
preflightOrExit({
  operation: 'verify',
  dataDir: dataDir || process.env.DATA_DIR || path.join(process.cwd(), 'data'),
  backupDir: dir,
});

const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((left, right) => left.name.localeCompare(right.name));
// H3.6.99: ägaren kontrolleras mot backuprotens ägare, inte mot processens
// uid. Compose kör jobbet som uid 1000 medan en cron/systemd-timer ofta kör
// som root; utan det här larmade monitorn på en korrekt installation.
// Samma princip som restore.mjs använder för datakatalogen.
const rootUid = fs.lstatSync(dir).uid;
// Kataloger och symboliska länkar verifieras (en länk ska rapporteras som fel).
const candidates = entries.filter((entry) => entry.isDirectory() || entry.isSymbolicLink());
const others = entries.filter((entry) => !entry.isDirectory() && !entry.isSymbolicLink());

if (candidates.length === 0) {
  console.log(`Inga backuper hittades i ${dir} – ingenting att verifiera.`);
  console.log('Ingen backup har ändrats, reparerats eller raderats.');
  if (allowEmpty) process.exit(0);
  // H3.6.99: övervakningen använder exitkoden som larm. En tom katalog
  // betyder att ingen backup finns – det får inte se ut som ett godkänt läge.
  console.log('FAIL: ingen backup finns – övervakningen ska larma.');
  process.exit(1);
}

const failed = [];
candidates.forEach((entry, index) => {
  const backupDir = path.join(dir, entry.name);
  // H3.6.99: samma behörighetskontroll som `backup.mjs --verify` och
  // `restore.mjs` använder. Utan den kunde övervakningen godkänna en backup som
  // är läsbar för grupp eller andra, eller som ägs av en annan användare.
  let permissionProblem = null;
  try {
    assertBackupDirectorySafe(backupDir, { expectedUid: rootUid ?? undefined });
  } catch (error) {
    permissionProblem = /** @type {Error} */ (error).message;
  }
  const result = verifyBackup(backupDir);
  console.log(`\n[${index + 1}/${candidates.length}] ${entry.name}`);
  if (permissionProblem) console.log(`  FEL: ${permissionProblem}`);
  if (result.counts.users !== undefined && result.counts.users !== null) {
    console.log(`  databas: användare=${result.counts.users}, profiler=${result.counts.profiles}, sessioner=${result.counts.sessions}, quizförsök=${result.counts.quiz_attempts}, poängrader=${result.counts.points_ledger}, uppladdningar=${result.counts.uploads}`);
  }
  if (result.archivedFiles !== null) console.log(`  uploads-arkiv: ${result.archivedFiles} filer`);
  for (const warning of result.warnings) console.log(`  VARNING: ${warning}`);
  for (const problem of result.problems) console.log(`  FEL: ${problem}`);
  if (result.ok && !permissionProblem) {
    console.log('  PASS');
  } else {
    failed.push(entry.name);
    console.log('  FAIL');
  }
});

for (const entry of others) console.log(`\nVARNING: ${entry.name} är inte en backupkatalog och hoppades över.`);

console.log(`\n${candidates.length - failed.length} OK, ${failed.length} felaktig(a) av ${candidates.length} backuper i ${dir}.`);
if (failed.length) console.log(`Felaktiga: ${failed.join(', ')}`);
console.log('Ingen backup har ändrats, reparerats eller raderats.');
process.exit(failed.length ? 1 : 0);
