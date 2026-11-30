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
  process.exit(0);
}

let dataDir = null;
let positional = null;
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--data-dir') {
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

const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((left, right) => left.name.localeCompare(right.name));
// Kataloger och symboliska länkar verifieras (en länk ska rapporteras som fel).
const candidates = entries.filter((entry) => entry.isDirectory() || entry.isSymbolicLink());
const others = entries.filter((entry) => !entry.isDirectory() && !entry.isSymbolicLink());

if (candidates.length === 0) {
  console.log(`Inga backuper hittades i ${dir} – ingenting att verifiera.`);
  console.log('Ingen backup har ändrats, reparerats eller raderats.');
  process.exit(0);
}

const failed = [];
candidates.forEach((entry, index) => {
  const result = verifyBackup(path.join(dir, entry.name));
  console.log(`\n[${index + 1}/${candidates.length}] ${entry.name}`);
  if (result.counts.users !== undefined && result.counts.users !== null) {
    console.log(`  databas: användare=${result.counts.users}, profiler=${result.counts.profiles}, sessioner=${result.counts.sessions}, quizförsök=${result.counts.quiz_attempts}, poängrader=${result.counts.points_ledger}, uppladdningar=${result.counts.uploads}`);
  }
  if (result.archivedFiles !== null) console.log(`  uploads-arkiv: ${result.archivedFiles} filer`);
  for (const warning of result.warnings) console.log(`  VARNING: ${warning}`);
  for (const problem of result.problems) console.log(`  FEL: ${problem}`);
  if (result.ok) {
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
