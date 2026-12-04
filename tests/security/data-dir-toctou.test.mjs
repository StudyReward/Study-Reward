#!/usr/bin/env node
// H3.6.18 – DATA_DIR:s TOCTOU-fönster.
//
// Före H3.6.18 kontrollerades databasfilen på sin sökväg och öppnades sedan med
// DatabaseSync. En sökväg som byttes ut mellan kontrollen och öppningen kom
// förbi kontrollen. Nu sparas filidentiteten från en filbeskrivning som öppnats
// med O_NOFOLLOW, och efter öppningen jämförs den med den fil SQLite faktiskt
// har öppnat (/proc/self/fd på Linux).
//
// Testet använder bara syntetiska filer i egna kataloger. Produktionsdatabasen
// läses aldrig: hardlink-fallen körs mot en kopia av server/db.mjs i en falsk
// projektkatalog under /var/tmp, med en syntetisk "produktionsdatabas" som
// innehåller en sentinelrad. Ändras den filens hash har skyddet misslyckats.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import {
  fileIdentity, openedFileIdentities, sameIdentity, assertOpenedFileIdentity,
} from '../../server/db-guard.mjs';
import { check, summary, ROOT } from '../support/server-harness.mjs';

const tempRoots = [];
const tempRoot = (label) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `sr-toctou-${label}-`));
  tempRoots.push(dir);
  return dir;
};
let skipped = 0;
const skip = (name, reason) => { skipped += 1; console.log(`SKIP ${name} (${reason})`); };
const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const isLinux = process.platform === 'linux';

// Minimal, ärftlig miljö så att testkörningens egen DATA_DIR/NODE_ENV inte läcker.
function envFor(overrides = {}) {
  const env = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR', 'SystemRoot', 'TEMP', 'TMP']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  return { ...env, ...overrides };
}

try {
  // =============================================== 1. Filidentitet utan DB
  const identityDir = tempRoot('identity');
  const plain = path.join(identityDir, 'plain.db');
  fs.writeFileSync(plain, 'x');
  const plainIdentity = fileIdentity(plain);
  check('filidentitet läses från en öppnad filbeskrivning',
    plainIdentity.exists && plainIdentity.regular && Number.isInteger(plainIdentity.ino),
    JSON.stringify(plainIdentity));
  check('en saknad fil rapporteras som frånvarande',
    fileIdentity(path.join(identityDir, 'missing.db')).exists === false);

  const linkPath = path.join(identityDir, 'link.db');
  fs.symlinkSync(plain, linkPath);
  const linkIdentity = fileIdentity(linkPath);
  check('en symbolisk länk avvisas utan att följas', linkIdentity.symlink === true,
    JSON.stringify(linkIdentity));

  // ================================ 2. Den öppnade filbeskrivningen på Linux
  const openedDir = tempRoot('opened');
  const openedFile = path.join(openedDir, 'open.db');
  const openedDb = new DatabaseSync(openedFile);
  openedDb.exec('CREATE TABLE t (a INTEGER); INSERT INTO t VALUES (1)');
  const beforeOpen = fileIdentity(openedFile);
  const opened = openedFileIdentities(openedFile);
  if (isLinux) {
    check('SQLite:s öppna filbeskrivning hittas via /proc/self/fd',
      opened.supported && opened.entries.length >= 1, JSON.stringify(opened));
    check('den öppna filbeskrivningen har samma identitet som filen',
      Boolean(opened.entries[0]) && sameIdentity(beforeOpen, opened.entries[0]),
      `${JSON.stringify(beforeOpen)} vs ${JSON.stringify(opened.entries[0])}`);
  } else {
    skip('filbeskrivning via /proc/self/fd', `plattformen är ${process.platform}`);
  }
  openedDb.close();

  // ============ 2b. H3.6.19: svagare kontroll när /proc/self/fd inte kan läsas
  const procWarnings = [];
  const originalWarn = console.warn;
  console.warn = (message) => procWarnings.push(String(message));
  let fallback;
  try {
    fallback = openedFileIdentities(openedFile, { procDir: path.join(openedDir, 'saknas') });
  } finally {
    console.warn = originalWarn;
  }
  check('en oläsbar /proc-katalog ger svagare kontroll med en varning',
    fallback.supported === false && procWarnings.length === 1 && /\/proc\/self\/fd/.test(procWarnings[0]),
    JSON.stringify(procWarnings));

  // ============ 2c. H3.6.19: WAL/SHM som länk utan öppen filbeskrivning
  const walLinkDir = tempRoot('wal-link');
  const walTarget = path.join(walLinkDir, 'produktion.db');
  fs.writeFileSync(walTarget, 'produktion');
  const walProduction = fileIdentity(walTarget);
  const walLink = path.join(walLinkDir, 'studyreward.db-wal');
  fs.symlinkSync(walTarget, walLink);
  let walLinkError = '';
  try {
    assertOpenedFileIdentity({ file: walLink, expected: null, production: walProduction, allowDeleted: true });
  } catch (error) {
    walLinkError = error.message;
  }
  check('en WAL-sökväg som blivit en symbolisk länk avvisas',
    /inte på en vanlig fil|hårdlänk/.test(walLinkError), walLinkError || 'ingen kontroll utlöstes');

  const walHardlink = path.join(walLinkDir, 'hardlink.db-wal');
  fs.linkSync(walTarget, walHardlink);
  let walHardlinkError = '';
  try {
    assertOpenedFileIdentity({ file: walHardlink, expected: null, production: walProduction, allowDeleted: true });
  } catch (error) {
    walHardlinkError = error.message;
  }
  check('en hårdlänk till produktionsfilen avvisas även för WAL/SHM utan öppen filbeskrivning',
    /hårdlänk/.test(walHardlinkError), walHardlinkError || 'ingen kontroll utlöstes');

  const plainWal = path.join(walLinkDir, 'vanlig.db-wal');
  fs.writeFileSync(plainWal, 'wal');
  let plainWalError = '';
  try {
    assertOpenedFileIdentity({ file: plainWal, expected: null, production: null, allowDeleted: true });
  } catch (error) {
    plainWalError = error.message;
  }
  check('en vanlig WAL-fil utan öppen filbeskrivning godkänns', plainWalError === '', plainWalError);

  // ============================ 3. Sökvägen byts ut medan anslutningen är öppen
  const swapDir = tempRoot('swap');
  const target = path.join(swapDir, 'target.db');
  const other = path.join(swapDir, 'other.db');
  fs.writeFileSync(target, 'target');
  fs.writeFileSync(other, 'other');
  const expectedBeforeSwap = fileIdentity(target);
  const swapDb = new DatabaseSync(target);
  fs.renameSync(other, target);
  let swapError = '';
  try {
    assertOpenedFileIdentity({ file: target, expected: expectedBeforeSwap, requireFd: true });
  } catch (error) {
    swapError = error.message;
  }
  swapDb.close();
  if (isLinux) {
    check('en sökväg som byts ut efter öppningen avvisas',
      /bytte namn|byttes ut/.test(swapError), swapError || 'ingen kontroll utlöstes');
  } else {
    skip('utbytt sökväg efter öppningen', 'kräver /proc/self/fd');
  }

  // =============== 4. SQLite öppnade en annan fil än den som kontrollerades
  const mismatchDir = tempRoot('mismatch');
  const mismatchFile = path.join(mismatchDir, 'mismatch.db');
  fs.writeFileSync(mismatchFile, 'v1');
  const expectedV1 = fileIdentity(mismatchFile);
  // Byt namn i stället för att ta bort: då lever den gamla inoden kvar och
  // filsystemet kan inte återanvända samma inode-nummer för den nya filen.
  fs.renameSync(mismatchFile, `${mismatchFile}.old`);
  fs.writeFileSync(mismatchFile, 'v2'); // ny inode, samma sökväg
  const mismatchDb = new DatabaseSync(mismatchFile);
  let mismatchError = '';
  try {
    assertOpenedFileIdentity({ file: mismatchFile, expected: expectedV1, requireFd: true });
  } catch (error) {
    mismatchError = error.message;
  }
  mismatchDb.close();
  if (isLinux) {
    check('en utbytt fil upptäcks mot den förväntade identiteten',
      /byttes ut mellan kontrollen och öppningen/.test(mismatchError),
      mismatchError || 'ingen kontroll utlöstes');
  } else {
    skip('utbytt fil mot förväntad identitet', 'kräver /proc/self/fd');
  }

  // ================================== 5. Hårdlänk och symlänk till "produktion"
  const productionDir = tempRoot('production');
  const productionFile = path.join(productionDir, 'studyreward.db');
  const productionDb = new DatabaseSync(productionFile);
  productionDb.exec("CREATE TABLE marker (value TEXT); INSERT INTO marker VALUES ('PRODUKTION')");
  productionDb.close();
  const productionIdentity = fileIdentity(productionFile);

  const hardlinkPath = path.join(productionDir, 'hardlink.db');
  fs.linkSync(productionFile, hardlinkPath);
  const hardlinkDb = new DatabaseSync(hardlinkPath);
  let hardlinkError = '';
  try {
    assertOpenedFileIdentity({ file: hardlinkPath, expected: null, production: productionIdentity, requireFd: true });
  } catch (error) {
    hardlinkError = error.message;
  }
  hardlinkDb.close();
  check('en hårdlänk till produktionsfilen avvisas',
    /hårdlänk/.test(hardlinkError), hardlinkError || 'ingen kontroll utlöstes');

  const symlinkPath = path.join(productionDir, 'symlink.db');
  fs.symlinkSync(productionFile, symlinkPath);
  let symlinkOpenError = '';
  let symlinkGuardError = '';
  try {
    const symlinkDb = new DatabaseSync(symlinkPath);
    try {
      assertOpenedFileIdentity({ file: symlinkPath, expected: null, production: productionIdentity, requireFd: true });
    } catch (error) {
      symlinkGuardError = error.message;
    }
    symlinkDb.close();
  } catch (error) {
    symlinkOpenError = error.message;
  }
  if (isLinux) {
    check('en symlänk som skapats efter kontrollen avvisas',
      /hårdlänk|kunde inte verifieras|symbolisk länk/.test(symlinkGuardError),
      symlinkGuardError || symlinkOpenError || 'ingen kontroll utlöstes');
  } else {
    skip('symlänk skapad efter kontrollen', 'kräver /proc/self/fd');
  }

  // ===================== 6. Hela processen: falsk projektkatalog utanför TMPDIR
  // Kopian av db.mjs räknar sin egen katalog som projekt. Den syntetiska
  // "produktionsdatabasen" har schema_version 5 men saknar tabeller, så en
  // felaktig öppning migrerar den och ändrar hashen.
  // Den falska projektkatalogen ligger utanför TMPDIR; de isolerade
  // datakatalogerna ligger under TMPDIR, precis som en riktig testkörning.
  const base = fs.mkdtempSync(path.join('/var/tmp', 'sr-toctou-repo-'));
  tempRoots.push(base);
  const isolatedBase = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-toctou-data-'));
  tempRoots.push(isolatedBase);
  const repo = path.join(base, 'repo');
  fs.mkdirSync(path.join(repo, 'server'), { recursive: true });
  fs.mkdirSync(path.join(repo, 'data'), { recursive: true });
  for (const name of ['db.mjs', 'db-guard.mjs']) {
    fs.copyFileSync(path.join(ROOT, 'server', name), path.join(repo, 'server', name));
  }
  const fakeProduction = path.join(repo, 'data', 'studyreward.db');
  const seedDb = new DatabaseSync(fakeProduction);
  seedDb.exec('CREATE TABLE schema_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  seedDb.exec("INSERT INTO schema_meta (key, value) VALUES ('schema_version', '5')");
  seedDb.exec("CREATE TABLE toctou_sentinel (value TEXT)");
  seedDb.exec("INSERT INTO toctou_sentinel VALUES ('PRODUKTION')");
  seedDb.close();
  const fakeProductionHash = sha256(fakeProduction);
  const dbModule = path.join(repo, 'server', 'db.mjs');

  const childCode = `
    const module = await import(${JSON.stringify(pathToFileURL(dbModule).href)});
    process.stdout.write(module.DB_PATH + '\\n');
    module.db.close();
  `;
  const runChild = (dataDir, moduleCode = childCode, timeout = 40_000) => spawnSync(
    process.execPath, ['--input-type=module', '-e', moduleCode],
    { cwd: os.tmpdir(), env: envFor({ NODE_ENV: 'test', DATA_DIR: dataDir }), encoding: 'utf8', timeout },
  );

  const normalDir = path.join(isolatedBase, 'normal');
  const normal = runChild(normalDir);
  check('en isolerad katalog öppnas normalt', normal.status === 0 && normal.stdout.trim() === path.join(normalDir, 'studyreward.db'),
    normal.stderr.slice(-300));
  check('den normala öppningen rör inte den syntetiska produktionsdatabasen',
    sha256(fakeProduction) === fakeProductionHash);

  const symlinkDir = path.join(isolatedBase, 'symlink');
  fs.mkdirSync(symlinkDir, { recursive: true });
  fs.symlinkSync(fakeProduction, path.join(symlinkDir, 'studyreward.db'));
  const symlinkRun = runChild(symlinkDir);
  check('en databasfil som är en symlänk stoppar processen',
    symlinkRun.status !== 0 && /symbolisk länk/.test(symlinkRun.stderr), symlinkRun.stderr.slice(-300));
  check('symlänken ändrar inte produktionsdatabasen',
    sha256(fakeProduction) === fakeProductionHash);

  const hardlinkDir = path.join(isolatedBase, 'hardlink');
  fs.mkdirSync(hardlinkDir, { recursive: true });
  fs.linkSync(fakeProduction, path.join(hardlinkDir, 'studyreward.db'));
  const hardlinkRun = runChild(hardlinkDir);
  check('en databasfil som är en hårdlänk stoppar processen',
    hardlinkRun.status !== 0 && /hårdlänk/.test(hardlinkRun.stderr), hardlinkRun.stderr.slice(-300));
  check('hårdlänken ändrar inte produktionsdatabasen',
    sha256(fakeProduction) === fakeProductionHash);

  // En WAL-fil som är en länk måste också avvisas innan SQLite skriver.
  const fakeWal = path.join(repo, 'data', 'studyreward.db-wal');
  fs.writeFileSync(fakeWal, 'syntetisk wal');
  const walDir = path.join(isolatedBase, 'wal-link');
  fs.mkdirSync(walDir, { recursive: true });
  fs.writeFileSync(path.join(walDir, 'studyreward.db'), '');
  fs.symlinkSync(fakeWal, path.join(walDir, 'studyreward.db-wal'));
  const walRun = runChild(walDir);
  check('en WAL-fil som är en symlänk stoppar processen',
    walRun.status !== 0 && /symbolisk länk/.test(walRun.stderr), walRun.stderr.slice(-300));
  fs.unlinkSync(fakeWal);

  // ================================= 7. Samtidig utbytestävling (12 varv)
  // En racande process byter sökvägen mellan den egna filen och en hårdlänk
  // till den syntetiska produktionsdatabasen medan barnet startar. Barnet får
  // aldrig öppna produktionsfilen: hashen ska vara oförändrad och inget barn
  // som lyckas får ha sentinelraden i sin databas.
  const cleanTemplate = path.join(base, 'template.db');
  const templateDb = new DatabaseSync(cleanTemplate);
  templateDb.exec('CREATE TABLE t (a INTEGER)');
  templateDb.close();

  const raceChildCode = childCode;
  let raceOpenedProduction = 0;
  let raceSucceeded = 0;
  let raceRejected = 0;
  let raceUnexpected = 0;
  const unexpectedDetails = [];
  for (let round = 0; round < 12; round += 1) {
    const dir = path.join(isolatedBase, `race-${round}`);
    fs.mkdirSync(dir, { recursive: true });
    const dbPath = path.join(dir, 'studyreward.db');
    fs.copyFileSync(cleanTemplate, dbPath);
    const backup = `${dbPath}.bak`;
    const child = spawn(process.execPath, ['--input-type=module', '-e', raceChildCode], {
      cwd: os.tmpdir(),
      env: envFor({ NODE_ENV: 'test', DATA_DIR: dir }),
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    let spinning = true;
    const racer = (async () => {
      while (spinning) {
        try {
          fs.renameSync(dbPath, backup);
          fs.linkSync(fakeProduction, dbPath);
          fs.unlinkSync(dbPath);
          fs.renameSync(backup, dbPath);
        } catch { /* barnet kan ha filen öppen; nästa varv försöker igen */ }
        await new Promise((resolve) => setTimeout(resolve, Math.random() * 2));
      }
    })();
    const code = await new Promise((resolve) => child.on('exit', (exitCode) => resolve(exitCode)));
    spinning = false;
    await racer;
    try { fs.unlinkSync(backup); } catch { /* finns inte */ }

    if (code === 0) {
      raceSucceeded += 1;
      const openedRow = stdout.trim();
      if (openedRow !== dbPath) raceOpenedProduction += 1;
      const isolated = new DatabaseSync(dbPath, { readOnly: true });
      try {
        const sentinel = isolated.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'toctou_sentinel'").get();
        if (sentinel) raceOpenedProduction += 1;
      } finally {
        isolated.close();
      }
    } else {
      raceRejected += 1;
      const guardError = /Servern startar inte/.test(stderr);
      // Ett barn kan också förlora racet mot filsystemet (sökvägen är några
      // millisekunder borta eller låst). Det är ett förväntat utfall, inte en
      // öppnad produktionsdatabas.
      const raceNoise = /unable to open database file|SQLITE_CANTOPEN|ENOENT|EACCES|EBUSY|SQLITE_BUSY|database is locked|disk I\/O error/.test(stderr);
      if (!guardError && !raceNoise) {
        raceUnexpected += 1;
        unexpectedDetails.push(stderr.trim().split('\n').slice(0, 3).join(' | '));
      }
    }
  }
  // Det som prövas är produktionsdatabasens integritet: hashen får inte ändras
  // och inget barn som lyckades får ha använt en annan databas. Ett barn kan
  // förlora racet mot filsystemet på andra sätt (t.ex. att sökvägen är borta
  // när WAL-läget sätts); det redovisas men är inte ett säkerhetsfel.
  check('ingen tävlingsomgång öppnade den syntetiska produktionsdatabasen',
    raceOpenedProduction === 0 && sha256(fakeProduction) === fakeProductionHash,
    `öppnade produktion: ${raceOpenedProduction}, hash lika: ${sha256(fakeProduction) === fakeProductionHash}`
      + `, andra fel än skyddet: ${raceUnexpected}`
      + (unexpectedDetails.length ? `\n${unexpectedDetails.join('\n')}` : ''));
  check('tävlingen gav både lyckade och avvisade starter (racet kördes)',
    raceSucceeded > 0 && raceRejected > 0, `lyckade: ${raceSucceeded}, avvisade: ${raceRejected}`);

  // ========================== 8. ALLOW_SHARED kan inte kringgå NODE_ENV=test
  const sharedFlagRun = spawnSync(process.execPath, ['--input-type=module', '-e', childCode], {
    cwd: os.tmpdir(),
    env: envFor({
      NODE_ENV: 'test',
      DATA_DIR: path.join(repo, 'data'),
      STUDYREWARD_ALLOW_SHARED_DATA_DIR: '1',
    }),
    encoding: 'utf8',
    timeout: 40_000,
  });
  check('STUDYREWARD_ALLOW_SHARED_DATA_DIR kringgår inte NODE_ENV=test',
    sharedFlagRun.status !== 0 && /NODE_ENV=test/.test(sharedFlagRun.stderr), sharedFlagRun.stderr.slice(-300));
  check('undantaget ändrar inte produktionsdatabasen',
    sha256(fakeProduction) === fakeProductionHash);
} finally {
  for (const dir of tempRoots) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
}

if (skipped > 0) console.log(`\n${skipped} kontroll(er) hoppades över på den här plattformen.`);
process.exit(summary() === 0 ? 0 : 1);
