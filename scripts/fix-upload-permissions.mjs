#!/usr/bin/env node
// H3.6.99/H3.7.00: rättar behörigheter i DATA_DIR/uploads.
//
// Nya uppladdningar skrivs redan 0600 i kataloger 0700. Filer som skapades
// före H3.6.97 kan fortfarande vara 0644 och läsbara för andra lokala
// användare. Det här kommandot ändrar bara mode – aldrig innehåll, namn eller
// ägare.
//
//   node scripts/fix-upload-permissions.mjs --data-dir <dir>            (torrkörning)
//   node scripts/fix-upload-permissions.mjs --data-dir <dir> --apply    (ändrar)
//
// H3.7.00:
//   - Hela trädet genomsöks först. Hittas en oväntad ägare, en farlig
//     behörighet (grupp/andra skrivbar eller setuid/setgid/sticky) eller en
//     oväntad posttyp avbryts körningen innan något ändras.
//   - Alla planerade ändringar skrivs ut före `--apply`, så operatören ser
//     exakt vilka filer som rörs.
//   - chmod sker på ett öppnat filhandtag med O_NOFOLLOW. En symbolisk länk
//     som byts ut mellan kontrollen och chmod kan därför inte följas.
//   - Symboliska länkar hoppas över och räknas, aldrig följda.
//   - Kommandot är idempotent: en andra körning rapporterar noll ändringar.
//
// Kör aldrig `--apply` på riktiga användaruppladdningar utan ägarens
// godkännande. Produktionsdata ändras inte av det här skriptet.
import fs from 'node:fs';
import path from 'node:path';

const DIR_MODE = 0o700;
const FILE_MODE = 0o600;
// Grupp/andra får inte skriva, och setuid/setgid/sticky hör inte hemma i
// uppladdningsträdet. 0644 och 0755 är däremot kända äldre värden som rättas.
const DANGEROUS_BITS = 0o7022;
const MAX_LISTED_CHANGES = 1000;

const fail = (message) => {
  console.error(`FEL: ${message}`);
  process.exit(1);
};

const args = process.argv.slice(2);
let dataDir = null;
let apply = false;
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--apply') apply = true;
  else if (arg === '--data-dir') dataDir = args[++index] ?? null;
  else if (arg.startsWith('--data-dir=')) dataDir = arg.slice('--data-dir='.length);
  else if (arg === '--help' || arg === '-h') {
    console.log('Användning: node scripts/fix-upload-permissions.mjs [--data-dir <dir>] [--apply]');
    console.log('  Standard: DATA_DIR eller ./data. Torrkörning utan --apply.');
    process.exit(0);
  } else fail(`okänt argument: ${arg}`);
}
if (dataDir === '') fail('--data-dir kräver en katalog');

const octal = (mode) => `0${(mode & 0o777).toString(8)}`;

const resolvedData = path.resolve(dataDir ?? process.env.DATA_DIR ?? path.join(process.cwd(), 'data'));
const uploadsRoot = path.join(resolvedData, 'uploads');
if (!fs.existsSync(uploadsRoot)) fail(`hittar ingen uppladdningskatalog på ${uploadsRoot}`);
const rootStat = fs.lstatSync(uploadsRoot);
if (rootStat.isSymbolicLink()) fail(`${uploadsRoot} är en symbolisk länk – avbryter`);
if (!rootStat.isDirectory()) fail(`${uploadsRoot} är inte en katalog`);

const expectedUid = rootStat.uid;
const processUid = typeof process.getuid === 'function' ? process.getuid() : null;
if (processUid !== null && processUid !== 0 && processUid !== expectedUid) {
  fail(`processen kör som uid ${processUid} men uppladdningskatalogen ägs av uid ${expectedUid} – kör som ägaren eller root`);
}

/** @type {Array<{ rel: string, from: number, to: number, dir: boolean }>} */
const plan = [];
/** @type {string[]} */
const problems = [];
let skippedLinks = 0;
let kept = 0;

const relOf = (full) => path.relative(uploadsRoot, full).split(path.sep).join('/') || '.';

function inspect(full, stat, isDir) {
  const rel = relOf(full);
  if (stat.uid !== expectedUid) {
    problems.push(`${rel} ägs av uid ${stat.uid} men måste ägas av uid ${expectedUid}`);
  }
  const mode = stat.mode & 0o7777;
  if ((mode & DANGEROUS_BITS) !== 0) {
    problems.push(`${rel} har farliga behörigheter ${octal(mode)} (grupp/andra skrivbara eller setuid/setgid/sticky)`);
  }
  const target = isDir ? DIR_MODE : FILE_MODE;
  if ((mode & 0o777) !== target) {
    plan.push({ rel, from: mode & 0o777, to: target, dir: isDir });
  } else {
    kept += 1;
  }
}

inspect(uploadsRoot, rootStat, true);
const stack = [uploadsRoot];
while (stack.length) {
  const dir = stack.pop();
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (error) {
    fail(`kunde inte läsa ${dir}: ${error.message}`);
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    // H3.7.01: en fil som tas bort mellan readdir och lstat gav tidigare en
    // ohanterad ENOENT med stack trace i stället för kommandots FEL-rad. Den
    // hoppas nu över; inget mode kan ha ändrats för en fil som inte finns.
    /** @type {import('node:fs').Stats} */
    let stat;
    try {
      stat = fs.lstatSync(full);
    } catch (error) {
      if (error && error.code === 'ENOENT') continue;
      fail(`kunde inte läsa ${full}: ${error && error.message ? error.message : 'okänt fel'}`);
    }
    if (stat.isSymbolicLink()) {
      // En länk kan peka utanför katalogen. Den ändras aldrig här.
      skippedLinks += 1;
      continue;
    }
    if (stat.isDirectory()) {
      inspect(full, stat, true);
      stack.push(full);
      continue;
    }
    if (!stat.isFile()) {
      // fifo, socket, enhet och liknande hör inte hemma i uploads.
      problems.push(`${relOf(full)} är inte en vanlig fil, katalog eller symbolisk länk`);
      continue;
    }
    inspect(full, stat, false);
  }
}

console.log(`Uppladdningskatalog: ${uploadsRoot}`);
console.log(`Ägare: uid ${expectedUid}${processUid !== null ? ` (processen kör som uid ${processUid})` : ''}`);

if (problems.length) {
  for (const problem of problems) console.error(`FEL: ${problem}`);
  console.error(`Avbryter: ${problems.length} oväntad(a) post(er). Ingenting har ändrats.`);
  process.exit(1);
}

if (plan.length) {
  for (const change of plan.slice(0, MAX_LISTED_CHANGES)) {
    console.log(`  ${apply ? 'ÄNDRAR' : 'SKULLE ÄNDRA'} ${change.rel}  ${octal(change.from)} -> ${octal(change.to)}`);
  }
  if (plan.length > MAX_LISTED_CHANGES) {
    console.log(`  ... och ${plan.length - MAX_LISTED_CHANGES} fler`);
  }
}

/**
 * chmod på ett öppnat filhandtag. O_NOFOLLOW gör att en symbolisk länk som
 * hunnit bytas ut inte kan följas. Filen läses aldrig.
 */
function chmodNoFollow(full, mode, isDir) {
  const flags = fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW
    | (isDir ? fs.constants.O_DIRECTORY : 0);
  const fd = fs.openSync(full, flags);
  try {
    fs.fchmodSync(fd, mode);
  } finally {
    fs.closeSync(fd);
  }
}

let fixedDirs = 0;
let fixedFiles = 0;
if (apply && plan.length) {
  /** @type {string[]} */
  const applyProblems = [];
  for (const change of plan) {
    const full = path.join(uploadsRoot, change.rel);
    try {
      const before = fs.lstatSync(full);
      // Ägaren kan ha bytts ut efter genomsökningen. Då avbryts resten.
      if (before.uid !== expectedUid) {
        applyProblems.push(`${change.rel} ägs nu av uid ${before.uid}`);
        break;
      }
      chmodNoFollow(full, change.to, change.dir);
      const after = fs.lstatSync(full);
      if ((after.mode & 0o777) !== change.to) {
        applyProblems.push(`${change.rel} har fortfarande ${octal(after.mode)} efter chmod`);
        break;
      }
      if (change.dir) fixedDirs += 1;
      else fixedFiles += 1;
    } catch (error) {
      applyProblems.push(`${change.rel}: ${error.code || error.message}`);
      break;
    }
  }
  if (applyProblems.length) {
    for (const problem of applyProblems) console.error(`FEL: ${problem}`);
    console.error('Avbröt mitt i ändringen. Kör kommandot igen för att se återstoden.');
    process.exit(1);
  }
}

console.log(`${apply ? 'ÄNDRAT' : 'TORRKÖRNING (ingenting ändrat)'}`);
console.log(`  kataloger att rätta: ${plan.filter((change) => change.dir).length}`);
console.log(`  filer att rätta:     ${plan.filter((change) => !change.dir).length}`);
console.log(`  redan korrekta:      ${kept}`);
console.log(`  symboliska länkar:   ${skippedLinks} (hoppade över)`);
if (apply) console.log(`  ändrade kataloger:   ${fixedDirs}`);
if (apply) console.log(`  ändrade filer:       ${fixedFiles}`);
if (!apply) console.log('Kör igen med --apply för att ändra mode. Innehållet rörs aldrig.');
else if (plan.length === 0) console.log('Inget att ändra – trädet är redan korrekt.');
