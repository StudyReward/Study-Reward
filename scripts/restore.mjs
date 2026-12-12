#!/usr/bin/env node
// Säker återställning från en verifierad backup.
//
//   node scripts/restore.mjs <backup-katalog> [--data-dir <katalog>] [--port <port>] --yes
//
// Ordning: kontrollera att servern är stoppad → verifiera backupen → ta en
// pre-restore-backup → packa upp i en privat arbetskatalog → byt in databas och
// uppladdningar med atomiska namnbyten → verifiera resultatet.
//
// Live-data rörs först efter att backupen och den nya databasen har verifierats.
// Avbryts körningen (fel, SIGINT, SIGTERM) rullas bytet tillbaka. Skulle
// processen dödas utan att kunna städa ligger en journal i arbetskatalogen kvar,
// och nästa körning rullar automatiskt tillbaka innan den gör något annat.
import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import {
  acquireLock,
  assertBackupDirectorySafe,
  assertTar,
  checkSqliteHeader,
  createBackup,
  createUploadsSnapshot,
  fsyncDir,
  fsyncFile,
  fsyncTree,
  inspectDatabase,
  makeTempDir,
  removeTempDir,
  sha256File,
  treeSignature,
  verifyBackup,
  walkFiles,
} from './backup-lib.mjs';
import {
  chmodNoFollow,
  chownScoped,
  inspectDataDirForOwnership,
  parseOwnership,
} from './restore-paths.mjs';
import { preflightOrExit } from './ops-preflight.mjs';
import { requiresAppStoppedConfirmation } from './restore-namespace.mjs';

const USAGE = `Användning: node scripts/restore.mjs <backup-katalog> [--data-dir <katalog>] [--port <port>] --yes [--allow-root]
       node scripts/restore.mjs --clean-workdirs [--data-dir <katalog>] --yes
       node scripts/restore.mjs --clean-workdirs --dry-run [--data-dir <katalog>]

  <backup-katalog>   katalog skapad av scripts/backup.mjs, t.ex. data/backups/clean-20260101T120000000Z
  --data-dir <dir>   datakatalogen som ska återställas (standard: DATA_DIR eller ./data)
  --port <port>      porten servern använder (standard: PORT eller 3000)
  --clean-workdirs   rapporterar och städar avslutade arbetskataloger (.restore-*) i stället för att återställa
  --dry-run          visar bara vad --clean-workdirs skulle ta bort; ändrar ingenting (kräver --clean-workdirs)
  --yes              bekräftar att live-datat får bytas ut (eller att avslutade kataloger får städas)
  --app-stopped      bekräftar att appen är stoppad även utanför den här processens PID-namnrymd.
                     Krävs när jobbet körs i en container (t.ex. Docker Compose ops-profil).
                     Utan flaggan avbryts återställningen innan något skrivs.
  --allow-root       tillåter körning som root; ägaren sätts då till STUDYREWARD_DATA_UID:
                     STUDYREWARD_DATA_GID (standard 1000:1000, tillåtna värden 1–4294967294).
                     Utan flaggan avbryts en root-körning, eftersom den ger filer som container-
                     användaren inte kan läsa (SQLITE_CANTOPEN efter en "lyckad" återställning).
                     Ägarbytet rör bara den verifierade datakatalogen (studyreward.db, uploads/,
                     backups/ och .restore-*). Systemkataloger, hemkataloger och länkar som pekar
                     ut ur katalogen avvisas.`;

/**
 * Skriver felet och avslutar. Returtypen `never` gör att typkontrollen vet att
 * inget fortsätter efter ett fel – annars hade varje värde som sätts i en try/
 * catch-setning setts som "kanske null" efter blocket.
 * @param {string} message
 * @returns {never}
 */
const fail = (message) => {
  console.error(`FEL: ${message}`);
  process.exit(1);
};

/**
 * Kastade värden är `unknown` under strict. Allt som kastas här är Error-instanser
 * (fs, net, child_process eller våra egna), men typen måste smalnas av innan
 * `.message` och `.code` läses. Samma instans returneras – inget döljs eller byts ut.
 * @param {unknown} value
 * @returns {Error & { code?: string }}
 */
function asThrown(value) {
  if (value instanceof Error) return /** @type {Error & { code?: string }} */ (value);
  return new Error(String(value));
}

// ------------------------------------------------------------------- argument
const argv = process.argv.slice(2);
/** @type {{ dataDir: string | null, port: number | null, yes: boolean, cleanWorkdirs: boolean, dryRun: boolean, allowRoot: boolean, appStopped: boolean }} */
const opts = { dataDir: null, port: null, yes: false, cleanWorkdirs: false, dryRun: false, allowRoot: false, appStopped: false };
const positional = [];
for (let index = 0; index < argv.length; index += 1) {
  const arg = argv[index];
  if (arg === '--help' || arg === '-h') {
    console.log(USAGE);
    process.exit(0);
  } else if (arg === '--clean-workdirs') {
    opts.cleanWorkdirs = true;
  } else if (arg === '--dry-run') {
    opts.dryRun = true;
  } else if (arg === '--yes' || arg === '-y') {
    opts.yes = true;
  } else if (arg === '--allow-root') {
    opts.allowRoot = true;
  } else if (arg === '--app-stopped') {
    opts.appStopped = true;
  } else if (arg === '--data-dir') {
    opts.dataDir = argv[++index];
    if (!opts.dataDir) fail('--data-dir kräver en katalog');
  } else if (arg.startsWith('--data-dir=')) {
    opts.dataDir = arg.slice('--data-dir='.length);
    if (!opts.dataDir) fail('--data-dir kräver en katalog');
  } else if (arg === '--port') {
    const port = Number(argv[++index]);
    if (!Number.isInteger(port) || port < 1 || port > 65535) fail('--port kräver ett portnummer');
    opts.port = port;
  } else if (arg.startsWith('--port=')) {
    const port = Number(arg.slice('--port='.length));
    if (!Number.isInteger(port) || port < 1 || port > 65535) fail('--port kräver ett portnummer');
    opts.port = port;
  } else if (arg.startsWith('-')) {
    fail(`okänt argument: ${arg}\n\n${USAGE}`);
  } else {
    positional.push(arg);
  }
}
if (opts.dryRun && !opts.cleanWorkdirs) {
  fail(`--dry-run kan bara användas tillsammans med --clean-workdirs.\n\n${USAGE}`);
}
if (opts.cleanWorkdirs) {
  if (positional.length !== 0) fail(USAGE);
} else if (positional.length !== 1) {
  fail(USAGE);
}

// Städning använder inte sökvägen. En återställning har alltid exakt en
// positionell parameter (kontrollerat ovan), så värdet är då en verklig katalog.
/** @type {string} */
let BACKUP_DIR = '';
if (positional.length === 1) BACKUP_DIR = path.resolve(positional[0]);
const DATA_DIR = path.resolve(opts.dataDir || process.env.DATA_DIR || path.join(process.cwd(), 'data'));
const DB_PATH = path.join(DATA_DIR, 'studyreward.db');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const PORT = opts.port || Number(process.env.PORT || 3000);
if (!opts.yes && !opts.dryRun) {
  if (opts.cleanWorkdirs) {
    console.error('Avbruten: städning tar bort kvarlämnade arbetskataloger.');
    console.error('Kör om med --yes när du är säker:');
    console.error('  node scripts/restore.mjs --clean-workdirs --yes');
    process.exit(2);
  }
  console.error('Avbruten: återställningen byter ut live-databasen och uppladdningarna.');
  console.error('Kör om med --yes när du är säker på att backupkatalogen är rätt:');
  console.error(`  node scripts/restore.mjs ${positional[0]} --yes`);
  process.exit(2);
}

// H3.6.89 (H-03): en återställning som körs som root skriver filer ägda av
// root. Container kör som uid 1000 och får då SQLITE_CANTOPEN – en
// "lyckad" återställning som ändå inte går att starta. Därför avbryts en
// root-körning om inte --allow-root är uttryckligen satt; då sätts ägaren
// till DATA_UID:DATA_GID efter bytet. I drift körs återställningen i stället
// i backup-containern (uid 1000), se docs/hosting-setup.md §7.
// H3.6.90: ägaren måste vara ett riktigt, numeriskt id. Tomt, negativt, 0
// (root), flyttal och för stora värden avvisas innan något rörs – annars skulle
// chown kunna tolka värdet som en flagga eller återskapa root-ägda filer.
let DATA_UID;
let DATA_GID;
try {
  DATA_UID = parseOwnership('STUDYREWARD_DATA_UID', process.env.STUDYREWARD_DATA_UID, 1000);
  DATA_GID = parseOwnership('STUDYREWARD_DATA_GID', process.env.STUDYREWARD_DATA_GID, 1000);
} catch (caught) {
  const error = asThrown(caught);
  fail(`${error.message}. Ingenting har ändrats.`);
}
const runningAsRoot = process.getuid?.() === 0;
if (runningAsRoot && !opts.allowRoot) {
  fail([
    'vägrar köra som root. En root-körning lämnar databasen och uppladdningarna',
    'ägda av root, och containern (uid 1000) kan då inte öppna dem.',
    '',
    'Kör återställningen som datans ägare i stället, t.ex. i backup-containern:',
    '  docker compose --profile ops run --rm --no-deps backup \\',
    '    node scripts/restore.mjs /var/lib/studyreward/backups/<clean-...> \\',
    '    --data-dir /var/lib/studyreward --yes',
    '',
    'Om du verkligen måste köra som root: lägg till --allow-root. Då sätts',
    `ägaren till ${DATA_UID}:${DATA_GID} efter bytet. Ingenting har ändrats.`,
  ].join('\n'));
}

// H3.6.90: en root-körning med --allow-root får bara äga om en verifierad
// StudyReward-datakatalog. Kontrollen görs redan här, före lås och kontroll av
// servern, så att t.ex. --data-dir /etc eller en länk dit avvisas utan att
// något skrivs.
if (runningAsRoot && !opts.cleanWorkdirs && !opts.dryRun) {
  try {
    const owned = inspectDataDirForOwnership(DATA_DIR, { appDir: process.cwd() });
    console.log(`Datakatalog för ägarbyte: ${owned} (chown begränsas hit).`);
  } catch (caught) {
    const error = asThrown(caught);
    fail(`${error.message}\nIngenting har ändrats.`);
  }
}

function inContainer() {
  if (fs.existsSync('/.dockerenv')) return true;
  try {
    return /docker|containerd|kubepods/.test(fs.readFileSync('/proc/self/cgroup', 'utf8'));
  } catch {
    return false;
  }
}

const timestamp = () => new Date().toISOString().replace(/[-:]/g, '').replace('.', '');
const tick = () => new Promise((resolve) => { setImmediate(resolve); });

// Testkrok (används bara av testsviten): "crash:<fas>" dödar processen utan
// städning, "fail:<fas>" kastar ett fel så att den inbyggda rollbacken körs.
// Kroken får bara aktiveras i en uttryckligen tillåten testmiljö: är variabeln
// satt utan NODE_ENV=test avbryts körningen innan något rörs, så att en
// produktionskörning aldrig kan råka ut för en simulerad krasch eller rollback.
const requestedTestHook = process.env.STUDYREWARD_RESTORE_TEST || null;
const testEnvAllowed = process.env.NODE_ENV === 'test';
const testHook = testEnvAllowed ? requestedTestHook : null;
const assertTestHookAllowed = () => {
  if (requestedTestHook && !testEnvAllowed) {
    fail('STUDYREWARD_RESTORE_TEST är satt men NODE_ENV är inte "test" – testkrokar är avstängda utanför en uttryckligen tillåten testmiljö. Ingenting har ändrats.');
  }
};
const afterPhase = async (phase) => {
  if (!testHook) return;
  const [mode, target] = testHook.split(':');
  if (target !== phase) return;
  if (mode === 'crash') process.exit(99);
  if (mode === 'fail') throw new Error(`simulerat fel efter fasen ${phase} (testkrok)`);
  if (mode === 'hold') {
    // Testkrok: håller processen kvar i fasen så att testsviten kan skicka en
    // signal och bevisa att avbrottet hanteras (rollback respektive städning).
    console.log(`TESTKROK: väntar efter ${phase}`);
    await new Promise((resolve) => { setTimeout(resolve, 60_000); });
  }
};

// ------------------------------------------------------------------ journal
function writeJournal(workDir, phase, applied, extra = {}) {
  // Testkrok: låter just done-anteckningen misslyckas, så att beteendet vid ett
  // journalfel efter en fullt verifierad återställning kan testas.
  if (testHook === 'fail-journal-done' && phase === 'done') {
    throw new Error('simulerat journalfel vid done (testkrok)');
  }
  const file = path.join(workDir, 'journal.json');
  const temp = `${file}.tmp`;
  const data = { phase, applied, pid: process.pid, updatedAt: new Date().toISOString(), ...extra };
  fs.writeFileSync(temp, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
  fs.chmodSync(temp, 0o600);
  fsyncFile(temp);
  fs.renameSync(temp, file);
  fsyncDir(workDir);
}

function moveIfExists(source, target) {
  if (!fs.existsSync(source)) return false;
  fs.renameSync(source, target);
  return true;
}

// --------------------------------------------------------------- rollback
function performRollback(workDir, applied) {
  const previous = path.join(workDir, 'previous');
  const savedUploads = path.join(previous, 'uploads');

  // Utgå från vad som faktiskt finns på disk, inte bara journalens flaggor: ett
  // avbrott kan inträffa mellan ett namnbyte och journalens skrivning. Finns de
  // gamla uppladdningarna undanflyttade ska de tillbaka, oavsett flagga.
  if (fs.existsSync(savedUploads)) {
    if (fs.existsSync(UPLOADS_DIR)) fs.rmSync(UPLOADS_DIR, { recursive: true, force: true });
    fs.renameSync(savedUploads, UPLOADS_DIR);
  } else if (applied.uploadsMovedAside && !fs.existsSync(UPLOADS_DIR)) {
    // Katalogen flyttades undan men försvann – rapportera hellre än att gissa.
    throw new Error('de undanflyttade uppladdningarna saknas i arbetskatalogen');
  }
  // Flytten av den installerade databasen styrs enbart av om huvudfilen
  // previous/studyreward.db finns. En rollback kan avbrytas mellan
  // studyreward.db, -wal och -shm; med ett bredare villkor skulle nästa försök
  // flytta bort den redan återställda originaldatabasen och lämna data/ utan
  // databas. -wal/-shm läggs tillbaka separat och kräver ingen sådan flytt.
  const savedMainDb = path.join(previous, 'studyreward.db');
  if (applied.dbInstalled && fs.existsSync(savedMainDb)) {
    for (const suffix of ['', '-wal', '-shm']) {
      const installed = DB_PATH + suffix;
      if (fs.existsSync(installed)) fs.renameSync(installed, path.join(workDir, `failed-db${suffix}`));
    }
  }
  for (const suffix of ['', '-wal', '-shm']) {
    const saved = path.join(previous, `studyreward.db${suffix}`);
    if (fs.existsSync(saved)) fs.renameSync(saved, DB_PATH + suffix);
  }
  fsyncDir(previous);
  fsyncDir(DATA_DIR);
}

// Kontrollerar att datat på disk motsvarar utgångsläget i journalen. Används av
// recovery och av rollbacken. Journalen beskriver alltid tillståndet före
// återställningen; äldre journaler saknar fälten och då finns inget att jämföra.
function checkJournalState(journal) {
  const problems = [];
  if (journal.hadDb && journal.beforeDbHash) {
    if (!fs.existsSync(DB_PATH)) problems.push('databasen saknas');
    else if (sha256File(DB_PATH) !== journal.beforeDbHash) problems.push('databasen är inte identisk med originalet');
  }
  if (journal.hadUploads && journal.beforeUploadsDigest) {
    if (!fs.existsSync(UPLOADS_DIR)) problems.push('uppladdningskatalogen saknas');
    else if (treeSignature(UPLOADS_DIR).digest !== journal.beforeUploadsDigest) problems.push('uppladdningarna är inte identiska med originalet');
  }
  return problems;
}

function workdirSize(workDir) {
  try {
    const signature = treeSignature(workDir);
    return `${signature.files} filer, ${signature.bytes} byte`;
  } catch {
    return 'okänd storlek';
  }
}

// Avslutade faser (done/rolled-back) är historik. De får aldrig rulla tillbaka
// eller blockera en senare återställning. Enda undantaget är om databasen inte
// går att använda: då kan kopian i previous/ vara den enda som finns kvar och
// läggs tillbaka.
function handleFinishedWorkdir(workDir, journal) {
  if (fs.existsSync(DB_PATH) && checkSqliteHeader(DB_PATH)) {
    console.log(`  VARNING: kvarlämnad arbetskatalog från en avslutad återställning (${journal.phase}): ${workDir}`);
    console.log(`    ${workdirSize(workDir)}. Databasen finns och lämnas orörd – katalogen är historik.`);
    if (journal.expectedDbHash && sha256File(DB_PATH) !== journal.expectedDbHash) {
      console.log('    Databasen stämmer inte med den återställda kopian i journalen. Om du är osäker, kör återställningen igen.');
    }
    console.log('    Kan städas säkert med: node scripts/restore.mjs --clean-workdirs --yes');
    return;
  }

  const savedDb = path.join(workDir, 'previous', 'studyreward.db');
  if (!fs.existsSync(savedDb)) {
    fail(`databasen saknas och ${workDir} (fas ${journal.phase}) innehåller ingen databas att lägga tillbaka. Använd pre-restore-backupen: ${journal.snapshot ?? '(okänd)'}`);
  }
  console.log(`Databasen saknas. Journalen i ${workDir} (${journal.phase}) har en kopia att lägga tillbaka.`);
  try {
    performRollback(workDir, journal.applied || {});
  } catch (caught) {
    const error = asThrown(caught);
    fail(`kunde inte lägga tillbaka databasen från ${workDir}: ${error.message}. Använd pre-restore-backupen: ${journal.snapshot ?? '(okänd)'}`);
  }
  const problems = checkJournalState(journal);
  if (problems.length) {
    fail(`datat från ${workDir} kunde inte verifieras: ${problems.join('; ')}. Använd pre-restore-backupen: ${journal.snapshot ?? '(ingen sådan finns)'}`);
  }
  if (journal.beforeDbHash || journal.beforeUploadsDigest) {
    console.log('  Databasen är tillbaka och verifierad mot journalen.');
  } else {
    console.log('  Databasen är tillbaka, men journalen saknar hashvärden (beforeDbHash/beforeUploadsDigest).');
    console.log('  Verifieringen är alltså ofullständig – kontrollera datat manuellt innan servern startas.');
  }
}

function recoverInterruptedRestores() {
  if (!fs.existsSync(DATA_DIR)) return;
  for (const name of fs.readdirSync(DATA_DIR)) {
    if (!name.startsWith('.restore-')) continue;
    const workDir = path.join(DATA_DIR, name);
    let workStat;
    try { workStat = fs.lstatSync(workDir); } catch { continue; }
    // En länk kan peka på levande data någon annanstans. Rör den inte.
    if (workStat.isSymbolicLink()) {
      fail(`hittar en arbetskatalog som är en symbolisk länk: ${workDir}. Granska och ta bort den manuellt innan du fortsätter – ingenting har ändrats.`);
    }
    if (!workStat.isDirectory()) continue;
    const journalFile = path.join(workDir, 'journal.json');

    // Journalen skrivs före varje ändring av live-data. Saknas den är katalogen
    // från före staging, eller från en städning som redan hunnit ta journalen.
    // Är previous/ tom finns inget att rulla tillbaka och inget att gissa.
    if (!fs.existsSync(journalFile)) {
      const previousDir = path.join(workDir, 'previous');
      const leftovers = fs.existsSync(previousDir) ? walkFiles(previousDir) : [];
      if (leftovers.length === 0 && fs.existsSync(DB_PATH) && checkSqliteHeader(DB_PATH)) {
        console.log(`  VARNING: kvarlämnad arbetskatalog utan journal: ${workDir} (${workdirSize(workDir)}).`);
        console.log('    previous/ är tom och databasen finns – inget rullas tillbaka.');
        console.log('    Kan städas säkert med: node scripts/restore.mjs --clean-workdirs --yes');
        continue;
      }
      fail(`hittar en påbörjad återställning utan journal: ${workDir}. previous/ innehåller filer. Granska katalogen manuellt innan du fortsätter.`);
    }

    let journal;
    try { journal = JSON.parse(fs.readFileSync(journalFile, 'utf8')); }
    catch { fail(`journalen i ${workDir} går inte att läsa. Granska katalogen manuellt innan du fortsätter.`); }

    if (journal.phase === 'done' || journal.phase === 'rolled-back') {
      handleFinishedWorkdir(workDir, journal);
      continue;
    }

    console.log(`Avbruten återställning hittades (${workDir}, fas ${journal.phase}).`);
    console.log('  Rullar tillbaka till datat som gällde före den avbrutna körningen...');
    try {
      performRollback(workDir, journal.applied || {});
    } catch (caught) {
      const error = asThrown(caught);
      fail(`rollbacken av ${workDir} misslyckades: ${error.message}. Live-datat kan vara ofullständigt. Använd pre-restore-backupen ${journal.snapshot ?? '(okänd)'} och granska katalogen manuellt.`);
    }

    // Verifiera först, skriv journalen sedan: ett journalfel får aldrig dölja en
    // lyckad rollback, och en misslyckad verifiering får inte markeras som klar.
    const remaining = checkJournalState(journal);
    if (remaining.length) {
      fail(`rollbacken kunde inte verifieras: ${remaining.join('; ')}. Live-datat kan vara ofullständigt. Använd pre-restore-backupen: ${journal.snapshot ?? '(ingen sådan finns)'}. Journalen lämnas orörd så att nästa körning kan försöka igen.`);
    }
    /** @type {string | null} */
    let journalProblem = null;
    try {
      const { phase: _phase, applied: _applied, pid: _pid, updatedAt: _updatedAt, ...context } = journal;
      writeJournal(workDir, 'rolled-back', journal.applied || {}, { ...context, recoveredAt: new Date().toISOString() });
    } catch (caught) {
      const error = asThrown(caught);
      journalProblem = error.message;
    }
    if (journal.beforeDbHash || journal.beforeUploadsDigest) {
      console.log('  Rollbacken är genomförd och verifierad mot journalen.');
    } else {
      console.log('  Rollbacken är genomförd, men journalen saknar hashvärden (beforeDbHash/beforeUploadsDigest).');
      console.log('  Verifieringen är ofullständig – kontrollera datat manuellt innan servern startas.');
    }
    if (journalProblem) {
      console.log(`  VARNING: journalen kunde inte uppdateras (${journalProblem}). Datat är korrekt; nästa körning gör om den ofarliga rollbacken.`);
    }
    console.log('Kör kommandot igen när du vill försöka på nytt.');
    process.exit(1);
  }
}

// Kontrollerar en uppladdningskopia skapad av createUploadsSnapshot.
function verifyUploadsSnapshot(dir) {
  const sumsFile = path.join(dir, 'SHA256SUMS');
  const archive = path.join(dir, 'uploads.tar.gz');
  if (!fs.existsSync(sumsFile) || !fs.existsSync(archive)) return false;
  const lines = fs.readFileSync(sumsFile, 'utf8').split('\n').map((line) => line.trim()).filter(Boolean);
  if (lines.length !== 1) return false;
  const match = /^([a-f0-9]{64})[ \t]+\*?(.+)$/i.exec(lines[0]);
  if (!match || match[2].trim() !== 'uploads.tar.gz') return false;
  return sha256File(archive) === match[1].toLowerCase();
}

// Innehållsdigest över ett filträd: sökväg, storlek och SHA256 per fil. Används
// för att jämföra previous/uploads med innehållet i en backup.
function contentSignature(dir) {
  const entries = walkFiles(dir).map((file) => {
    if (!file.isFile) return `${file.rel}\u0000${file.size}\u0000${file.isSymlink ? 'länk' : 'special'}`;
    return `${file.rel}\u0000${file.size}\u0000${sha256File(path.join(dir, file.rel))}`;
  }).sort();
  return crypto.createHash('sha256').update(entries.join('\n')).digest('hex');
}

// En rå databasfil och en vacuumad backup av samma data har olika bytes.
// VACUUM INTO är deterministiskt för samma innehåll, så en vacuumad kopia av
// previous/ kan jämföras byte för byte med databasen i pre-restore-backupen.
function vacuumDigest(dbFile, scratchDir) {
  // En FIFO eller annan specialfil skulle få copyFileSync att blockera.
  if (!fs.lstatSync(dbFile).isFile()) throw new Error(`${dbFile} är inte en vanlig fil`);
  const targetDir = fs.mkdtempSync(path.join(scratchDir, 'vacuum-'));
  // Arbeta alltid på en kopia: en skrivskyddad anslutning till en WAL-databas
  // kan annars skapa -shm/-wal bredvid originalet. Kopian och dess sidofiler
  // ligger i scratch-katalogen och tas bort med den.
  const source = path.join(targetDir, 'source.db');
  fs.copyFileSync(dbFile, source);
  const target = path.join(targetDir, 'vacuum.db');
  const db = new DatabaseSync(source, { readOnly: true });
  try {
    db.exec(`VACUUM INTO '${target.replace(/'/g, "''")}'`);
  } finally {
    db.close();
  }
  return sha256File(target);
}

// Returnerar null om innehållet i previous/ bevisligen finns i den verifierade
// pre-restore-backupen, annars skälet att behålla hela katalogen. Ingen data
// raderas på journalens ord enbart.
function workdirPayloadProblem(workDir, journal, scratchDir) {
  const previous = path.join(workDir, 'previous');
  // En länk hit skulle kunna peka på levande data. Avslå uttryckligen.
  if (fs.existsSync(previous) && fs.lstatSync(previous).isSymbolicLink()) return 'previous/ är en symbolisk länk – granska manuellt';
  const files = fs.existsSync(previous) ? walkFiles(previous) : [];
  const hadNothingBefore = journal.hadDb === false && journal.hadUploads === false;
  if (files.length === 0 && hadNothingBefore) return null;

  if (!journal.snapshot) return 'journalen anger ingen pre-restore-backup';
  const snapshot = path.resolve(journal.snapshot);
  if (!fs.existsSync(snapshot)) return `pre-restore-backupen ${snapshot} finns inte`;
  const uploadsOnly = path.basename(snapshot).startsWith('pre-restore-uploads-');
  if (uploadsOnly ? !verifyUploadsSnapshot(snapshot) : !verifyBackup(snapshot).ok) {
    return `pre-restore-backupen ${snapshot} verifierar inte`;
  }
  if (files.length === 0) return null;

  const previousDb = path.join(previous, 'studyreward.db');
  if (fs.existsSync(previousDb)) {
    if (uploadsOnly) return 'previous/ innehåller en databas men journalen pekar på en uppladdningskopia';
    if (!journal.beforeDbHash) return 'journalen saknar beforeDbHash – databasen i previous/ kan inte verifieras';
    if (sha256File(previousDb) !== journal.beforeDbHash) return 'previous/studyreward.db stämmer inte med journalens beforeDbHash';
    const snapshotDb = path.join(snapshot, 'studyreward.db');
    if (!fs.existsSync(snapshotDb)) return `pre-restore-backupen ${snapshot} saknar databas`;
    // Backupens databas skapades med VACUUM INTO från exakt den fil som nu
    // ligger i previous/. En vacuumad kopia av previous/ ska därför vara
    // byte-identisk med backupens databas (att vacuuma backupen igen ger andra
    // bytes och är fel jämförelse).
    let same;
    try {
      same = vacuumDigest(previousDb, scratchDir) === sha256File(snapshotDb);
    } catch (caught) {
      const error = asThrown(caught);
      return `kunde inte jämföra databasen med backupen (${error.message})`;
    }
    if (!same) return 'previous/-databasen motsvarar inte innehållet i pre-restore-backupen';
  }

  const previousUploads = path.join(previous, 'uploads');
  if (fs.existsSync(previousUploads)) {
    if (!journal.beforeUploadsDigest) return 'journalen saknar beforeUploadsDigest – uppladdningarna i previous/ kan inte verifieras';
    if (treeSignature(previousUploads).digest !== journal.beforeUploadsDigest) return 'previous/uploads stämmer inte med journalens beforeUploadsDigest';
    const archive = path.join(snapshot, 'uploads.tar.gz');
    if (!fs.existsSync(archive)) return `pre-restore-backupen ${snapshot} saknar uppladdningsarkiv`;
    const extracted = fs.mkdtempSync(path.join(scratchDir, 'uploads-'));
    try {
      execFileSync('tar', ['-xzf', archive, '-C', extracted], { stdio: 'pipe' });
    } catch (caught) {
      const error = asThrown(caught);
      return `kunde inte packa upp backupens uppladdningar (${error.message})`;
    }
    if (contentSignature(path.join(extracted, 'uploads')) !== contentSignature(previousUploads)) {
      return 'previous/uploads motsvarar inte innehållet i pre-restore-backupen';
    }
  }

  return null;
}

// Städar avslutade arbetskataloger. Körs bara med --clean-workdirs --yes.
// Raderar bara när innehållet i previous/ bevisligen finns i en verifierad
// pre-restore-backup. Saknas journal, hashvärden eller backup – eller stämmer
// något inte – behålls hela katalogen. Inga backuper rörs.
async function cleanWorkdirs({ dryRun = false } = {}) {
  // Saknad datakatalog är inget fel – det finns inget att städa, och dry-run
  // ska aldrig skapa katalogen.
  if (!fs.existsSync(DATA_DIR)) {
    console.log(`  Ingen datakatalog hittades (${DATA_DIR}) – inget att städa.`);
    return;
  }
  if (!fs.statSync(DATA_DIR).isDirectory()) {
    fail(`${DATA_DIR} är inte en katalog. Ingenting har ändrats.`);
  }
  const names = fs.readdirSync(DATA_DIR).filter((name) => name.startsWith('.restore-'));
  if (names.length === 0) {
    console.log('  Inga kvarlämnade arbetskataloger.');
    return;
  }
  if (!fs.existsSync(DB_PATH) || !checkSqliteHeader(DB_PATH)) {
    fail('databasen saknas eller är inte en giltig SQLite-fil. Städa inte arbetskataloger förrän datat är säkrat.');
  }

  // Scratch-katalogen registreras i backup-lib och städas automatiskt vid
  // processens avslut (process.exit och normal retur). Signaler hanteras nedan.
  // SIGKILL och strömavbrott kan inte fångas – se README/runbook.
  let scratch;
  try {
    scratch = makeTempDir('studyreward-clean-');
  } catch (caught) {
    const error = asThrown(caught);
    fail(`kunde inte skapa en tillfällig katalog under ${os.tmpdir()} (${error.message}). Städningen avbröts innan något raderades.`);
  }
  let removed = 0;
  let kept = 0;
  const onAbort = (signal) => {
    console.error(`\nAvbruten av ${signal}. Städar tillfälliga filer och avslutar.`);
    removeTempDir(scratch);
    process.exit(signal === 'SIGINT' ? 130 : 143);
  };
  process.once('SIGINT', onAbort);
  process.once('SIGTERM', onAbort);
  try {
    for (const name of names) {
      const workDir = path.join(DATA_DIR, name);
      const journalFile = path.join(workDir, 'journal.json');
      const size = workdirSize(workDir);
      const keep = (reason) => {
        console.log(`  BEHÅLLEN ${workDir} (${size}): ${reason}`);
        kept += 1;
      };
      // En arbetskatalog som är en länk avvisas uttryckligen, även om rmSync
      // aldrig skulle följa den.
      if (fs.lstatSync(workDir).isSymbolicLink()) {
        keep('är en symbolisk länk – granska manuellt.');
        continue;
      }
      const previousDir = path.join(workDir, 'previous');
      const previousFiles = fs.existsSync(previousDir) ? walkFiles(previousDir) : [];

      if (!fs.existsSync(journalFile)) {
        if (previousFiles.length) {
          keep(`utan journal men previous/ innehåller ${previousFiles.length} fil(er). Granska manuellt.`);
          continue;
        }
        if (dryRun) {
          removed += 1;
          console.log(`  SKULLE TA BORT ${workDir} (${size}): utan journal och previous/ var tom.`);
          continue;
        }
        fs.rmSync(workDir, { recursive: true, force: true });
        removed += 1;
        console.log(`  Borttagen ${workDir} (${size}): utan journal och previous/ var tom.`);
        await afterPhase('cleaned');
        continue;
      }

      let journal;
      try { journal = JSON.parse(fs.readFileSync(journalFile, 'utf8')); }
      catch { keep('journalen går inte att läsa.'); continue; }

      if (journal.phase !== 'done' && journal.phase !== 'rolled-back') {
        keep(`fas ${journal.phase} är inte avslutad – kör återställningen igen först.`);
        continue;
      }

      const problem = workdirPayloadProblem(workDir, journal, scratch);
      if (problem) {
        keep(problem);
        continue;
      }

      if (dryRun) {
        removed += 1;
        console.log(`  SKULLE TA BORT ${workDir} (${size}): ${journal.phase}, innehållet är verifierat mot ${journal.snapshot}.`);
        continue;
      }
      fs.rmSync(workDir, { recursive: true, force: true });
      removed += 1;
      console.log(`  Borttagen ${workDir} (${size}): ${journal.phase}, innehållet är verifierat mot ${journal.snapshot}.`);
      await afterPhase('cleaned');
    }
  } finally {
    process.removeListener('SIGINT', onAbort);
    process.removeListener('SIGTERM', onAbort);
    removeTempDir(scratch);
  }

  if (dryRun) {
    console.log(`  Dry-run: ${removed} skulle tas bort, ${kept} behålls. Ingenting har ändrats.`);
    return;
  }
  fsyncDir(DATA_DIR);
  console.log(`  ${removed} borttagen(a), ${kept} behållen(a). Inga backuper och ingen live-data har ändrats.`);
}

// ------------------------------------------------------------- serverkontroll
function assertPortFree(port) {
  const attempt = (host) => new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.once('error', (caught) => {
      const error = asThrown(caught);
      if (error.code === 'EADDRINUSE') {
        reject(new Error(`något lyssnar redan på port ${port} – stoppa servern (eller ange rätt port med --port) innan återställningen`));
      } else if (['EAFNOSUPPORT', 'EADDRNOTAVAIL', 'EPROTONOSUPPORT'].includes(error.code ?? '')) {
        resolve(undefined);
      } else {
        reject(new Error(`kunde inte kontrollera port ${port}: ${error.message}`));
      }
    });
    server.listen({ host, port, exclusive: true }, () => server.close(() => resolve(undefined)));
  });
  return attempt('0.0.0.0').then(() => attempt('::'));
}

function findOpenDatabaseHandles(paths) {
  if (!fs.existsSync('/proc')) return null;
  // Jämför både den angivna sökvägen och dess verkliga sökväg: /proc länkar
  // alltid till det upplösta målet, så en datakatalog som nås via en symbolisk
  // länk skulle annars aldrig matcha och en körande server missas.
  const wanted = new Set();
  for (const file of paths) {
    wanted.add(path.resolve(file));
    try { wanted.add(fs.realpathSync(file)); } catch { /* filen finns inte */ }
  }
  const found = [];
  for (const pid of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(pid) || Number(pid) === process.pid) continue;
    let descriptors;
    try { descriptors = fs.readdirSync(`/proc/${pid}/fd`); } catch { continue; }
    for (const descriptor of descriptors) {
      let target;
      try { target = fs.readlinkSync(`/proc/${pid}/fd/${descriptor}`); } catch { continue; }
      const clean = target.replace(/ \(deleted\)$/, '');
      if (wanted.has(clean)) found.push({ pid: Number(pid), file: clean });
    }
  }
  return found;
}

function checkPidFile() {
  const pidFile = path.join(DATA_DIR, 'server.pid');
  // H3.6.91: bara en liten vanlig fil får läsas. En länk eller en enhet
  // (t.ex. /dev/zero) skulle annars kunna få readFileSync att läsa oändligt.
  let stat;
  try { stat = fs.lstatSync(pidFile); } catch { return; }
  if (!stat.isFile() || stat.size > 64) return;
  const pid = Number(fs.readFileSync(pidFile, 'utf8').trim());
  if (!Number.isInteger(pid) || pid <= 0) return;
  if (!fs.existsSync(`/proc/${pid}`)) {
    console.log('  (data/server.pid pekar på en process som inte längre kör – ignoreras)');
    return;
  }
  let commandLine = '';
  try { commandLine = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ').trim(); } catch { /* okänd */ }
  if (commandLine.includes('server/index.mjs')) {
    fail(`servern kör fortfarande som pid ${pid} (${commandLine}) – stoppa den först`);
  }
}

async function assertServerStopped() {
  const handles = findOpenDatabaseHandles([DB_PATH, `${DB_PATH}-wal`, `${DB_PATH}-shm`, `${DB_PATH}-journal`]);
  if (handles === null) {
    console.log('  VARNING: /proc saknas – kunde inte kontrollera öppna filhandtag; förlitar mig på portkontrollen.');
  } else if (handles.length) {
    const pids = [...new Set(handles.map((handle) => handle.pid))].join(', ');
    fail(`databasen är öppen av en annan process (pid ${pids}) – stoppa servern först`);
  }
  checkPidFile();
  await assertPortFree(PORT);
}

// ------------------------------------------------------------------ behörigheter
// Verklig sökväg för den datakatalog som ägarbytet fick röra, fastställd före
// bytet. Används för att upptäcka att katalogen bytt mål under körningen.
/** @type {string | null} */
let ownershipRoot = null;

function applyPermissions() {
  // H3.6.90: chmod/chown sker bara i den verifierade datakatalogen. Den
  // verkliga sökvägen löses upp (en länk får inte leda ut ur katalogen eller
  // till en systemkatalog) och måste vara samma som före bytet. De strikta
  // målreglerna gäller root-körningar; en vanlig användare kan bara ändra
  // sina egna filer och får därför återställa t.ex. under sin hemkatalog.
  const dataRoot = runningAsRoot
    ? inspectDataDirForOwnership(DATA_DIR, { appDir: process.cwd() })
    : fs.realpathSync(DATA_DIR);
  if (ownershipRoot && ownershipRoot !== dataRoot) {
    throw new Error(`datakatalogen bytte verklig sökväg under återställningen (${ownershipRoot} → ${dataRoot})`);
  }
  const dbFile = path.join(dataRoot, 'studyreward.db');
  /** @type {import('node:fs').Stats | null} */
  let dbStat = null;
  try { dbStat = fs.lstatSync(dbFile); } catch { /* rapporteras nedan */ }
  if (!dbStat || !dbStat.isFile()) {
    throw new Error(`vägrar ändra ägare: ${dataRoot} innehåller ingen vanlig studyreward.db`);
  }

  // chmod via O_NOFOLLOW (H3.6.91): en länk som byts in mellan kontrollen och
  // ändringen kan inte leda till att en fil utanför datakatalogen ändras.
  const tighten = (target) => {
    if (!fs.existsSync(target)) return;
    const stat = fs.lstatSync(target);
    if (stat.isSymbolicLink()) return;
    if (stat.isDirectory()) {
      chmodNoFollow(target, 0o700, { directory: true });
      for (const entry of fs.readdirSync(target)) tighten(path.join(target, entry));
    } else if (stat.isFile()) {
      chmodNoFollow(target, 0o600);
    }
  };
  chmodNoFollow(dataRoot, 0o700, { directory: true });
  tighten(path.join(dataRoot, 'backups'));
  tighten(path.join(dataRoot, 'uploads'));
  for (const suffix of ['', '-wal', '-shm']) {
    try { chmodNoFollow(dbFile + suffix, 0o600); } catch { /* finns inte */ }
  }
  // H3.6.89 (H-03): bara en root-körning kan ha lämnat fel ägare. Utan detta
  // blir databasen oläsbar för container-användaren efter en lyckad
  // återställning. I normal drift (uid 1000) är anropet en no-op.
  if (runningAsRoot) {
    if (process.getuid?.() !== 0) {
      throw new Error('root-läget ändrades under återställningen – ägarbytet avbryts');
    }
    let outcome;
    try {
      outcome = chownScoped({ root: dataRoot, uid: DATA_UID, gid: DATA_GID });
    } catch (caught) {
      const error = asThrown(caught);
      // Aldrig tyst "lyckat": kan ägaren inte sättas avbryts återställningen
      // och rullas tillbaka av anroparen.
      throw new Error(`kunde inte sätta ägaren ${DATA_UID}:${DATA_GID} på ${dataRoot} (${error.message}). Ägarbytet är inte genomfört – återställningen kan inte slutföras.`);
    }
    const skipped = outcome.skippedNotAllowed.length
      ? `; lämnade ${outcome.skippedNotAllowed.length} post(er) orörda (${outcome.skippedNotAllowed.join(', ')})`
      : '';
    console.log(`  Ägare satt till ${DATA_UID}:${DATA_GID} i ${dataRoot} (${outcome.directories} kataloger, ${outcome.files} filer, ${outcome.skippedSymlinks} länk(ar) hoppades över${skipped}).`);
  }
}

function assertUploadsMatch(inspected, files) {
  const present = new Map(files.map((file) => [file.rel, file]));
  for (const row of inspected.uploadsRows) {
    if (!row.filePath) continue;
    if (path.isAbsolute(row.filePath) || row.filePath.split('/').includes('..')) {
      throw new Error(`databasen pekar på en fil utanför uploads/: ${row.filePath}`);
    }
    const file = present.get(row.filePath);
    if (!file) throw new Error(`databasen refererar till en uppladdning som saknas: ${row.filePath}`);
    if (Number.isFinite(row.size) && file.size !== row.size) {
      throw new Error(`storleken stämmer inte för ${row.filePath} (databasen ${row.size} B, filen ${file.size} B)`);
    }
  }
}

// ------------------------------------------------------------------ återställning
async function run() {
  assertTestHookAllowed();
  if (BACKUP_DIR) console.log(`Backup: ${BACKUP_DIR}`);
  console.log(`Data:   ${DATA_DIR}`);
  if (!opts.cleanWorkdirs) console.log(`Port:   ${PORT}`);
  if (runningAsRoot) {
    console.log(`OBS: du kör som root med --allow-root. Ägaren sätts till ${DATA_UID}:${DATA_GID} efter bytet, bara i den verifierade datakatalogen.`);
  }
  // Containrar har egen PID- och nätverksnamnrymd. Port- och filhandtags-
  // kontrollerna ser då inte app-containern, så en återställning inifrån
  // backup-containern kräver att app-containern stoppas först.
  if (inContainer() && !opts.cleanWorkdirs) {
    console.log('OBS: körs i en container. Kontrollen av port och öppna filhandtag gäller bara den här namnrymden – stoppa app-containern (docker compose stop app) innan du återställer.');
  }

  // Dry-run är helt skrivskyddat: inget lås, ingen serverkontroll och inga
  // ändringar i datakatalogen. Bara verifieringen använder tillfälliga filer
  // under TMPDIR, som tas bort innan kommandot avslutas.
  if (opts.dryRun) {
    console.log('\nDry-run: visar bara vad som skulle städas. Ingenting ändras – inget lås tas och inga filer skrivs i datakatalogen.');
    try {
      assertTar();
    } catch (caught) {
      const error = asThrown(caught);
      fail(error.message);
    }
    await cleanWorkdirs({ dryRun: true });
    return;
  }

  try {
    assertTar();
  } catch (caught) {
    const error = asThrown(caught);
    fail(error.message);
  }

  // H3.7.03: förkontrollen ligger före låset och före recoverInterruptedRestores,
  // eftersom återställningen av en avbruten körning redan den skriver i
  // datakatalogen. Annars kunde en full disk eller ett för litet tmpfs stoppa
  // jobbet först efter att filer hade flyttats.
  if (!opts.cleanWorkdirs) {
    preflightOrExit({ operation: 'restore', dataDir: DATA_DIR, backupDir: BACKUP_DIR });
    // H3.7.04: i en container ser pid- och portkontrollerna bara containern.
    // Då måste operatören uttryckligen bekräfta att appen på värden är stoppad.
    // Kontrollen ligger före låset och före recovery, alltså före varje skrivning.
    if (requiresAppStoppedConfirmation() && !opts.appStopped) {
      fail('återställningen körs i en isolerad PID-namnrymd (container), så kontrollen av öppen databas och port kan inte se appen på värden. Stoppa appen och kör om med --app-stopped. Ingenting har ändrats.');
    }
    if (requiresAppStoppedConfirmation()) {
      // H3.7.06: strukturerad rad i driftloggen. Inga tokens, lösenord eller
      // personuppgifter skrivs; bara vad operatören bekräftade och när.
      console.log(JSON.stringify({
        event: 'restore_app_stopped_confirmed',
        at: new Date().toISOString(),
        pid: process.pid,
        namespace: 'isolated',
        confirmation: '--app-stopped',
      }));
      console.log('  Operatören har bekräftat att appen är stoppad (--app-stopped).');
    }
  }

  // Låset tas innan något rörs, så att två körningar aldrig kan byta ut data
  // under varandra. Det släpps automatiskt även om processen avbryts.
  let lock;
  try {
    lock = acquireLock(DATA_DIR, opts.cleanWorkdirs ? 'städning av arbetskataloger' : 'återställning');
  } catch (caught) {
    const error = asThrown(caught);
    fail(error.message);
  }

  console.log('\n1. Kontrollerar att servern är stoppad...');
  // Recovery får inte ändra några filer förrän servern bevisligen är stoppad.
  await assertServerStopped();

  if (opts.cleanWorkdirs) {
    console.log('\nStädar avslutade arbetskataloger...');
    await cleanWorkdirs();
    lock.release();
    return;
  }

  recoverInterruptedRestores();
  await assertServerStopped();
  console.log('  Servern är stoppad (porten är ledig och databasen är inte öppen).');

  // H3.7.01: verifieringen och uppackningen sker i /tmp, som i containern är
  // tmpfs och räknas mot cgroupens minnestak. Förkontrollen kördes ovan, före
  // låset och före recovery, så ett för litet tmpfs eller för lite ledigt
  // minne avbryter innan något packas upp eller skrivs.
  console.log('\n2. Verifierar backupen...');
  // H3.6.98 (granskning): samma behörighetskrav som `backup.mjs --verify`.
  // verifyBackup varnar bara för 0770/0755; en återställning får inte godta
  // en backupkatalog som grupp eller andra kan skriva i. Annars kunde en
  // gruppmedlem byta ut databas, arkiv och SHA256SUMS tillsammans.
  // Ägaren jämförs med datakatalogens ägare, inte med processens uid. I drift
  // kör båda som uid 1000; med `--allow-root` kan en root-process återställa
  // en backup som uid 1000 skapade utan att ägarfelet slår till i onödan.
  // Behörighetskravet (0600/0700) gäller oavsett.
  try {
    assertBackupDirectorySafe(BACKUP_DIR, { expectedUid: fs.lstatSync(DATA_DIR).uid });
  } catch (caught) {
    const error = asThrown(caught);
    fail(error.message);
  }
  const verification = verifyBackup(BACKUP_DIR);
  if (verification.counts.users !== undefined && verification.counts.users !== null) {
    console.log(`  databas: användare=${verification.counts.users}, profiler=${verification.counts.profiles}, sessioner=${verification.counts.sessions}, quizförsök=${verification.counts.quiz_attempts}, poängrader=${verification.counts.points_ledger}, uppladdningar=${verification.counts.uploads}`);
  }
  console.log(`  uploads-arkiv: ${verification.archivedFiles} filer`);
  for (const warning of verification.warnings) console.log(`  VARNING: ${warning}`);
  for (const problem of verification.problems) console.log(`  FEL: ${problem}`);
  if (!verification.ok) fail('backupen är inte säker att återställa. Ingenting har ändrats.');
  console.log('  Backupen är komplett och verifierad.');

  console.log('\n3. Tar en pre-restore-backup av nuvarande data...');
  /** @type {null | ReturnType<typeof createBackup> | ReturnType<typeof createUploadsSnapshot>} */
  let snapshot = null;
  if (fs.existsSync(DB_PATH)) {
    try {
      snapshot = createBackup({
        dataDir: DATA_DIR,
        prefix: 'pre-restore',
        keep: 999,
        // Samma ägare som datakatalogen: en root-process med --allow-root ska
        // kunna ta sin egen pre-restore-backup i en uid 1000-katalog.
        expectedUid: fs.lstatSync(DATA_DIR).uid,
      });
    } catch (caught) {
      const error = asThrown(caught);
      fail(`kunde inte säkerhetskopiera nuvarande data innan återställningen: ${error.message}`);
    }
    // fail() avslutar processen, men typkontrollen ser inte det genom try/catch.
    // Casten är därför alltid sann när raden nås och ändrar inget värde.
    const preRestore = /** @type {ReturnType<typeof createBackup>} */ (snapshot);
    const snapshotCheck = verifyBackup(preRestore.dir);
    if (!snapshotCheck.ok) {
      fail(`pre-restore-backupen kunde inte verifieras (${snapshotCheck.problems.join('; ')}). Ingenting har ändrats.`);
    }
    console.log(`  Pre-restore-backup: ${preRestore.dir}`);
    console.log(`  (${preRestore.counts.users} användare, ${preRestore.counts.uploads} uppladdningar, ${preRestore.sourceUploads} filer)`);
  } else if (fs.existsSync(UPLOADS_DIR)) {
    // Databasen saknas men uppladdningarna finns. De måste säkras innan bytet,
    // annars skulle de försvinna med arbetskatalogen vid en lyckad återställning.
    try {
      snapshot = createUploadsSnapshot({ dataDir: DATA_DIR });
    } catch (caught) {
      const error = asThrown(caught);
      fail(`databasen saknas och uppladdningarna kunde inte säkerhetskopieras (${error.message}). Ingenting har ändrats.`);
    }
    // Samma skäl som ovan: fail() har redan avslutat om snapshot saknas.
    const uploadsSnapshot = /** @type {ReturnType<typeof createUploadsSnapshot>} */ (snapshot);
    console.log('  Databasen saknas. Uppladdningarna har sparats och verifierats separat:');
    console.log(`  ${uploadsSnapshot.dir} (${uploadsSnapshot.files} filer, ${uploadsSnapshot.bytes} byte)`);
  } else {
    console.log('  Ingen befintlig databas eller uppladdningskatalog hittades – det finns inget att säkerhetskopiera.');
  }

  const before = {
    dbHash: fs.existsSync(DB_PATH) ? sha256File(DB_PATH) : null,
    uploads: fs.existsSync(UPLOADS_DIR) ? treeSignature(UPLOADS_DIR) : null,
  };

  console.log('\n4. Förbereder databas och uppladdningar i en privat arbetskatalog...');
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  if (runningAsRoot) {
    try {
      ownershipRoot = inspectDataDirForOwnership(DATA_DIR, { appDir: process.cwd() });
    } catch (caught) {
      const error = asThrown(caught);
      fail(`${error.message}\nIngenting har ändrats.`);
    }
  }
  const workDir = path.join(DATA_DIR, `.restore-${timestamp()}`);
  const staging = path.join(workDir, 'staging');
  const previous = path.join(workDir, 'previous');
  fs.mkdirSync(workDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(workDir, 0o700);
  for (const dir of [staging, previous]) fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const applied = { dbMovedAside: false, dbInstalled: false, uploadsMovedAside: false, uploadsInstalled: false };
  const expectedDbHash = verification.expected['studyreward.db'];
  const expectedArchiveHash = verification.expected['uploads.tar.gz'];
  // Journalen sparar utgångsläget och vad den återställda datan ska ha för hash,
  // så att en senare körning kan verifiera tillståndet i stället för att gissa.
  const journalContext = {
    backup: BACKUP_DIR,
    snapshot: snapshot?.dir ?? null,
    hadDb: before.dbHash !== null,
    beforeDbHash: before.dbHash,
    hadUploads: before.uploads !== null,
    beforeUploadsDigest: before.uploads?.digest ?? null,
    expectedDbHash,
  };
  const journal = (phase, extra = {}) => writeJournal(workDir, phase, applied, { ...journalContext, ...extra });
  journal('staging');
  const stagedDb = path.join(staging, 'studyreward.db');
  const stagedUploads = path.join(staging, 'uploads');
  /** @type {null | ReturnType<typeof treeSignature>} */
  let signatureBefore = null;
  let finished = false;
  let committed = false;
  let verified = false;

  const rollbackAndExit = (reason, error) => {
    // Efter godkänd slutkontroll är återställningen klar. Ett fel i städningen
    // får aldrig rulla tillbaka en verifierad återställning.
    if (committed) {
      console.error(`\nFEL efter att återställningen redan slutförts: ${reason}`);
      if (error?.message) console.error(`  ${error.message}`);
      if (snapshot) console.error(`  Föregående data finns i: ${snapshot.dir}`);
      console.error(`  Arbetskatalogen ${workDir} kan tas bort manuellt.`);
      process.exit(1);
    }
    console.error(`\nFEL: ${reason}`);
    if (error?.message) console.error(`  ${error.message}`);
    console.error('Rullar tillbaka till datat som gällde före återställningen...');
    try {
      performRollback(workDir, applied);
    } catch (caught) {
      const rollbackError = asThrown(caught);
      console.error(`  KUNDE INTE RULLA TILLBAKA AUTOMATISKT: ${rollbackError.message}`);
      console.error(`  Live-datat kan vara ofullständigt. Använd pre-restore-backupen: ${snapshot?.dir ?? '(ingen sådan skapades)'}`);
      process.exit(1);
    }
    // Journalen skrivs separat: ett fel här betyder inte att rollbacken misslyckades.
    /** @type {string | null} */
    let journalProblem = null;
    try {
      writeJournal(workDir, 'rolled-back', applied, { ...journalContext });
    } catch (caught) {
      const error = asThrown(caught);
      journalProblem = error.message;
    }
    const problems = checkJournalState({ ...journalContext, applied });
    if (problems.length) {
      console.error(`  VARNING: ${problems.join('; ')}. Kontrollera live-datat innan servern startas.`);
      if (snapshot) console.error(`  Pre-restore-backup: ${snapshot.dir}`);
    } else {
      console.error('  Tillbaka på datat som gällde före återställningen. Ingen data har gått förlorad.');
    }
    if (journalProblem) {
      console.error(`  VARNING: journalen kunde inte uppdateras (${journalProblem}). Nästa körning verifierar datat innan den rör något.`);
    }
    if (verified) {
      console.error('  Återställningen var färdigverifierad men kunde inte markeras som klar; den har därför rullats tillbaka. Kör om återställningen.');
    }
    process.exit(1);
  };

  const onSignal = (signal) => {
    if (finished) return;
    console.error(`\nAvbruten av ${signal}.`);
    rollbackAndExit(`återställningen avbröts av ${signal}`);
  };
  process.once('SIGINT', onSignal);
  process.once('SIGTERM', onSignal);

  try {
    // Databasen kopieras och kontrolleras mot backupens checksumma.
    fs.copyFileSync(path.join(BACKUP_DIR, 'studyreward.db'), stagedDb, fs.constants.COPYFILE_EXCL);
    fs.chmodSync(stagedDb, 0o600);
    fsyncFile(stagedDb);
    if (!expectedDbHash) throw new Error('backupens SHA256SUMS saknar summa för studyreward.db');
    if (sha256File(stagedDb) !== expectedDbHash) throw new Error('kopian av databasen stämmer inte med backupens checksumma');

    // Uppladdningarna packas upp i arbetskatalogen, aldrig direkt i data/uploads.
    const archive = path.join(BACKUP_DIR, 'uploads.tar.gz');
    if (sha256File(archive) !== expectedArchiveHash) throw new Error('uppladdningsarkivet ändrades efter verifieringen');
    const extractDir = path.join(workDir, 'extract');
    fs.mkdirSync(extractDir, { recursive: true, mode: 0o700 });
    execFileSync('tar', ['-xzf', archive, '-C', extractDir], { stdio: 'pipe' });
    if (sha256File(archive) !== expectedArchiveHash) throw new Error('uppladdningsarkivet ändrades under uppackningen');
    const extractedUploads = path.join(extractDir, 'uploads');
    if (fs.existsSync(extractedUploads)) fs.renameSync(extractedUploads, stagedUploads);
    else fs.mkdirSync(stagedUploads, { recursive: true, mode: 0o700 });
    fsyncDir(staging);

    // Kontrollera den färdiga staging-katalogen innan live-datat rörs.
    const staged = inspectDatabase(stagedDb);
    if (staged.integrity !== 'ok') throw new Error(`den nya databasen har integritetsfel: ${staged.integrity}`);
    if (staged.foreignKeyProblems) throw new Error(`den nya databasen har ${staged.foreignKeyProblems} trasiga främmande nycklar`);
    if (staged.missingTables.length) throw new Error(`den nya databasen saknar tabeller: ${staged.missingTables.join(', ')}`);
    const stagedFiles = walkFiles(stagedUploads);
    for (const file of stagedFiles) {
      if (!file.isFile || file.isSymlink) throw new Error(`uppackad post är inte en vanlig fil: ${file.rel}`);
      if (file.nlink > 1) throw new Error(`uppackad fil har flera hårda länkar: ${file.rel}`);
    }
    assertUploadsMatch(staged, stagedFiles);
    signatureBefore = treeSignature(stagedUploads);
    // Se till att uppladdningarna ligger på disk innan de byts in.
    fsyncTree(stagedUploads);
    if (verification.archiveSignature && signatureBefore.files !== verification.archiveSignature.files) {
      throw new Error('antalet uppackade filer stämmer inte med det verifierade arkivet');
    }
    console.log(`  Databasen och ${signatureBefore.files} uppladdningsfiler är färdiga och verifierade.`);
    journal('staged');
    await afterPhase('staged');
    await tick();

    console.log('\n5. Byter in databasen och uppladdningarna...');
    journal('db-moved-aside');
    for (const suffix of ['', '-wal', '-shm']) {
      moveIfExists(DB_PATH + suffix, path.join(previous, `studyreward.db${suffix}`));
    }
    // De undanflyttade originalen måste ligga på disk innan de kan behövas.
    fsyncDir(previous);
    await afterPhase('db-renamed');
    applied.dbMovedAside = true;
    journal('db-moved-aside');
    await afterPhase('db-moved-aside');
    await tick();

    fs.renameSync(stagedDb, DB_PATH);
    fs.chmodSync(DB_PATH, 0o600);
    // Namnbytet måste nå disk innan journalen får säga att det är gjort.
    fsyncFile(DB_PATH);
    fsyncDir(DATA_DIR);
    await afterPhase('db-placed');
    applied.dbInstalled = true;
    journal('db-installed');
    await afterPhase('db-installed');
    await tick();

    if (fs.existsSync(UPLOADS_DIR)) {
      fs.renameSync(UPLOADS_DIR, path.join(previous, 'uploads'));
      fsyncDir(previous);
      await afterPhase('uploads-renamed');
      applied.uploadsMovedAside = true;
    }
    journal('uploads-moved-aside');
    await afterPhase('uploads-moved-aside');
    await tick();

    fs.renameSync(stagedUploads, UPLOADS_DIR);
    fsyncDir(UPLOADS_DIR);
    fsyncDir(DATA_DIR);
    await afterPhase('uploads-placed');
    applied.uploadsInstalled = true;
    journal('uploads-installed');
    await afterPhase('uploads-installed');
    await tick();

    console.log('\n6. Verifierar den återställda datan...');
    applyPermissions();
    if (!expectedDbHash || sha256File(DB_PATH) !== expectedDbHash) {
      throw new Error('den återställda databasen stämmer inte med backupens checksumma');
    }
    const finalCheck = inspectDatabase(DB_PATH);
    if (finalCheck.integrity !== 'ok') throw new Error(`integritetskontrollen gav "${finalCheck.integrity}"`);
    if (finalCheck.foreignKeyProblems) throw new Error(`främmande nycklar är trasiga i ${finalCheck.foreignKeyProblems} rad(er)`);
    if (finalCheck.missingTables.length) throw new Error(`databasen saknar tabeller: ${finalCheck.missingTables.join(', ')}`);
    const signatureAfter = treeSignature(UPLOADS_DIR);
    if (signatureAfter.digest !== signatureBefore.digest) {
      throw new Error('uppladdningarna stämmer inte med det verifierade arkivet efter bytet');
    }
    // Allt som ska ligga på disk är fsynkat innan journalen får statusen done.
    fsyncFile(DB_PATH);
    fsyncDir(UPLOADS_DIR);
    fsyncDir(DATA_DIR);
    verified = true;
    journal('done', { expectedUploadsDigest: signatureAfter.digest, expectedUploadsFiles: signatureAfter.files });
    committed = true;
    finished = true;
    process.removeListener('SIGINT', onSignal);
    process.removeListener('SIGTERM', onSignal);

    // Först nu, när allt är verifierat, tas arbetskatalogen bort. Innehållet
    // (den gamla databasen och de gamla uppladdningarna) finns kvar i
    // pre-restore-backupen. Misslyckas städningen är återställningen ändå klar.
    try {
      fs.rmSync(workDir, { recursive: true, force: true });
      fsyncDir(DATA_DIR);
    } catch (caught) {
      const cleanupError = asThrown(caught);
      console.log(`  VARNING: kunde inte ta bort arbetskatalogen ${workDir}: ${cleanupError.message}`);
      console.log('  Återställningen är ändå genomförd och verifierad. Katalogen kan tas bort manuellt.');
    }

    lock.release();
    console.log('\nKlart. Återställningen är genomförd och verifierad:');
    console.log(`  databas: sha256=${expectedDbHash.slice(0, 12)}…, integrity=${finalCheck.integrity}, främmande nycklar=0`);
    console.log(`  konton=${finalCheck.counts.users}, profiler=${finalCheck.counts.profiles}, sessioner=${finalCheck.counts.sessions}, quizförsök=${finalCheck.counts.quiz_attempts}, poängrader=${finalCheck.counts.points_ledger}`);
    console.log(`  uppladdningar i databasen=${finalCheck.counts.uploads}, filer på disk=${signatureAfter.files}`);
    if (snapshot) console.log(`  föregående data finns i: ${snapshot.dir}`);
    console.log('\nNästa steg:');
    console.log('  node scripts/verify-token-storage.mjs');
    console.log('  npm start');
  } catch (caught) {
    const error = asThrown(caught);
    rollbackAndExit('återställningen misslyckades', error);
  }
}

run().catch((error) => {
  console.error(`FEL: ${error.message}`);
  process.exit(1);
});
