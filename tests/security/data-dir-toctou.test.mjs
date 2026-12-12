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
// projektkatalog utanför barnets TMPDIR, med en syntetisk "produktionsdatabas" som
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

/** SHA-256 utan att kasta: null när filen inte kan läsas. */
const sha256OrNull = (file) => {
  try {
    return sha256(file);
  } catch {
    return null;
  }
};

/**
 * Återställer en isolerad databas efter ett helt eller partiellt byte.
 * Returnerar felet i stället för att kasta, så att kontrollerna kan rapportera
 * det som ett tydligt FAIL. Finns säkerhetskopian har bytet påbörjats, och då
 * tas sökvägen bort innan originalet läggs tillbaka.
 */
function restoreSwappedDatabase({ dbPath, backup }) {
  if (!fs.existsSync(backup)) {
    if (!fs.existsSync(dbPath)) {
      return { error: new Error(`både ${path.basename(dbPath)} och säkerhetskopian saknas`) };
    }
    return { error: null };
  }
  try {
    try { fs.unlinkSync(dbPath); } catch { /* redan borta */ }
    fs.renameSync(backup, dbPath);
    return { error: null };
  } catch (error) {
    return { error };
  }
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
  // Den falska projektkatalogen och barnets TMPDIR är syskon under systemets
  // temp-katalog: projektet ligger varken inuti eller runt TMPDIR, och de
  // isolerade datakatalogerna ligger under barnets TMPDIR. Samma villkor gäller
  // på Linux och Windows – ingen hårdkodad /var/tmp.
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-toctou-repo-'));
  tempRoots.push(base);
  const childTemp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-toctou-scope-'));
  tempRoots.push(childTemp);
  const isolatedBase = fs.mkdtempSync(path.join(childTemp, 'data-'));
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
    {
      cwd: os.tmpdir(),
      env: envFor({
        NODE_ENV: 'test',
        DATA_DIR: dataDir,
        TMPDIR: childTemp,
        TMP: childTemp,
        TEMP: childTemp,
      }),
      encoding: 'utf8',
      timeout,
    },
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

  // ================================= 7. Deterministisk utbytestävling (barriär, två faser)
  // En racande process byter sökvägen mellan den egna filen och en hårdlänk
  // till den syntetiska produktionsdatabasen medan barnet startar. Barnet får
  // aldrig öppna produktionsfilen: hashen ska vara oförändrad och inget barn
  // som lyckas får ha sentinelraden i sin databas.
  const cleanTemplate = path.join(base, 'template.db');
  const templateDb = new DatabaseSync(cleanTemplate);
  templateDb.exec('CREATE TABLE t (a INTEGER)');
  templateDb.close();

  // Deterministisk TOCTOU-barriär i barnet. `fileIdentity` öppnar den riktiga
  // filen (lstat -> openSync -> fstat) innan SQLite öppnar samma sökväg. Vi
  // hakar på exakt den openSync som gäller barnets egen DB-sökväg, låter
  // föräldern byta sökvägen medan barnet väntar och släpper det sedan. Då ser
  // kontrollen och SQLite garanterat olika filer, i stället för att försöka
  // träffa ett mikrosekundsfönster tolv gånger.
  //
  // Bara barnet patchas; server/db.mjs och server/db-guard.mjs är orörda.
  const barrierCode = `
    import fs from 'node:fs';
    import { syncBuiltinESMExports } from 'node:module';
    const ready = process.env.SR_BARRIER_READY;
    const go = process.env.SR_BARRIER_GO;
    const target = process.env.SR_BARRIER_DB;
    const realOpen = fs.openSync;
    let armed = true;
    fs.openSync = (file, ...rest) => {
      const fd = realOpen(file, ...rest);
      if (armed && String(file) === target) {
        armed = false;
        fs.writeFileSync(ready, '1');
        const deadline = Date.now() + 60_000;
        while (!fs.existsSync(go) && Date.now() < deadline) { /* väntar på föräldern */ }
      }
      return fd;
    };
    // Gör patchen synlig även för moduler som importerar fs via ESM.
    syncBuiltinESMExports();
    const module = await import(${JSON.stringify(dbModule)});
    process.stdout.write(module.DB_PATH + '\\n');
    module.db.close();
  `;

  // Kör ett barn med barriären. `swapTo` byter DB-sökvägen till en hårdlänk
  // till den syntetiska produktionsfilen exakt när barnet står i barriären.
  const runBarrierChild = (dir, { swapTo = null, execPath = process.execPath } = {}) => new Promise((resolve) => {
    fs.mkdirSync(dir, { recursive: true });
    const dbPath = path.join(dir, 'studyreward.db');
    fs.copyFileSync(cleanTemplate, dbPath);
    const backup = `${dbPath}.bak`;
    const ready = path.join(dir, '.barrier-ready');
    const go = path.join(dir, '.barrier-go');
    const child = spawn(execPath, ['--input-type=module', '-e', barrierCode], {
      cwd: os.tmpdir(),
      env: envFor({
        NODE_ENV: 'test',
        DATA_DIR: dir,
        TMPDIR: childTemp,
        TMP: childTemp,
        TEMP: childTemp,
        SR_BARRIER_DB: dbPath,
        SR_BARRIER_READY: ready,
        SR_BARRIER_GO: go,
      }),
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    let swapped = false;
    let swapError = null;
    let spawnError = null;
    let killedByWatchdog = false;
    let settled = false;
    let waitReady = null;
    // Ett enda väg ut: städa, återställ och resolva med full diagnostik. Ett
    // spawn-fel, ett dött barn och en vanlig exit kan aldrig ge två resolvar.
    const settle = (result) => {
      if (settled) return;
      settled = true;
      if (waitReady) clearInterval(waitReady);
      clearTimeout(watchdog);
      const restoration = restoreSwappedDatabase({ dbPath, backup });
      resolve({
        dbPath, stdout, stderr, swapped, swapError, spawnError, killedByWatchdog,
        restoreError: restoration.error, ...result,
      });
    };
    const watchdog = setTimeout(() => {
      killedByWatchdog = true;
      try { child.kill('SIGKILL'); } catch { /* redan borta */ }
    }, 90_000);
    watchdog.unref?.();
    const start = Date.now();
    waitReady = setInterval(() => {
      if (fs.existsSync(ready)) {
        clearInterval(waitReady);
        if (swapTo) {
          try {
            fs.renameSync(dbPath, backup);
            fs.linkSync(swapTo, dbPath);
            swapped = true;
          } catch (error) {
            // Ett filsystemsfel här (t.ex. EPERM/EBUSY på Windows, EXDEV mellan
            // volymer) får inte kasta ut ur intervallet: felet sparas, barnet
            // släpps alltid och kontrollerna rapporterar den ursprungliga
            // orsaken. Städningen nedan återställer filen även vid ett
            // partiellt byte (rename lyckades, länken misslyckades).
            swapError = error;
          }
        }
        try { fs.writeFileSync(go, '1'); } catch { /* barnet kan ha avslutats */ }
      } else if (Date.now() - start > 30_000) {
        clearInterval(waitReady);
        try { fs.writeFileSync(go, '1'); } catch { /* barnet kan ha avslutats */ }
      }
    }, 5);
    // Ett spawn-fel (t.ex. saknad Node-binär) får aldrig lämna promisen
    // hängande: felet sparas och resolvas med diagnostik.
    child.on('error', (error) => {
      spawnError = error;
      settle({ code: null, signal: null });
    });
    child.on('exit', (code, signal) => {
      settle({ code, signal });
    });
  });

  let raceOpenedProduction = 0;
  let raceSucceeded = 0;
  let raceRejected = 0;

  // Fas 1: sökvägen byts medan barnet står i barriären. Barnet måste avvisas
  // av filidentitetskontrollen (inte av TMPDIR-regeln och inte av ett
  // filsystemsfel), och den syntetiska produktionsfilen får inte ändras.
  const swappedRun = await runBarrierChild(path.join(isolatedBase, 'barrier-swap'), { swapTo: fakeProduction });
  if (swappedRun.code === 0) {
    raceSucceeded += 1;
    raceOpenedProduction += 1;
  } else if (swappedRun.swapped
    && /hårdlänk till produktionsdatabasen|byttes ut mellan kontrollen och öppningen/.test(swappedRun.stderr)) {
    raceRejected += 1;
  }

  // Bytet ska ha genomförts utan filsystemsfel, och den isolerade databasen ska
  // vara återställd till sitt ursprungliga innehåll efter tävlingen. Alla fel
  // rapporteras som egna kontroller, aldrig som en ohanterad krasch.
  const swappedHash = sha256OrNull(swappedRun.dbPath);
  const templateHash = sha256(cleanTemplate);
  check('barriärens byte genomfördes utan filsystemsfel',
    !swappedRun.swapError && !swappedRun.spawnError && !swappedRun.killedByWatchdog,
    [swappedRun.swapError, swappedRun.spawnError].filter(Boolean)
      .map((error) => `${error.code ?? 'okänt fel'}: ${error.message}`)
      .concat(swappedRun.killedByWatchdog
        ? [`watchdog dödade barnet efter 90 s (signal ${swappedRun.signal ?? 'okänd'})`]
        : [])
      .join('\n'));
  check('återställningen av den isolerade databasen genomfördes',
    swappedRun.restoreError === null,
    swappedRun.restoreError
      ? `${swappedRun.restoreError.code ?? 'okänt fel'}: ${swappedRun.restoreError.message}`
      : '');
  check('den isolerade databasen är återställd efter tävlingen',
    swappedHash !== null && swappedHash === templateHash,
    `förväntad ${templateHash.slice(0, 16)}, funnen ${swappedHash === null ? 'kunde inte läsas' : swappedHash.slice(0, 16)}`);

  // Fas 2: samma barriär utan byte. Barnet ska öppna sin egen fil och avsluta
  // normalt, så att beviset täcker både den lyckade och den avvisade vägen.
  const cleanRun = await runBarrierChild(path.join(isolatedBase, 'barrier-clean'));
  // H3.6.44: en ostörd start måste bevisas lyckas. Tidigare räknades varje
  // icke-noll-exit som "avvisad", så en regression i den normala vägen kunde
  // döljas bakom fas 1:s avvisning. Nu är fas 2 en egen, obligatorisk kontroll.
  check('fas 2: en ostörd start öppnar den egna databasen och avslutas normalt',
    cleanRun.code === 0 && !cleanRun.spawnError && !cleanRun.killedByWatchdog
      && cleanRun.stdout.trim() === cleanRun.dbPath,
    JSON.stringify({
      code: cleanRun.code,
      signal: cleanRun.signal,
      stdout: cleanRun.stdout.trim(),
      förväntad: cleanRun.dbPath,
      spawnfel: cleanRun.spawnError?.code ?? null,
      watchdog: cleanRun.killedByWatchdog,
      stderr: cleanRun.stderr.slice(-300),
    }));
  if (cleanRun.code === 0) {
    raceSucceeded += 1;
    if (cleanRun.stdout.trim() !== cleanRun.dbPath) raceOpenedProduction += 1;
    const isolated = new DatabaseSync(cleanRun.dbPath, { readOnly: true });
    try {
      const sentinel = isolated.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'toctou_sentinel'").get();
      if (sentinel) raceOpenedProduction += 1;
    } finally {
      isolated.close();
    }
  } else {
    raceRejected += 1;
  }

  const fakeProductionNow = sha256OrNull(fakeProduction);
  check('ingen tävlingsomgång öppnade den syntetiska produktionsdatabasen',
    raceOpenedProduction === 0 && fakeProductionNow === fakeProductionHash,
    `öppnade produktion: ${raceOpenedProduction}, hash lika: ${fakeProductionNow === fakeProductionHash}`
      + `, sökvägen byttes: ${swappedRun.swapped}`
      + `, bytesfel: ${swappedRun.swapError?.code ?? 'inget'}`
      + `, spawnfel: ${swappedRun.spawnError?.code ?? 'inget'}`
      + `, signal: ${swappedRun.signal ?? 'ingen'}`
      + `, återställningsfel: ${swappedRun.restoreError?.code ?? 'inget'}`
      + (swappedRun.code === 0 ? `\nbytesbarnet lyckades: ${swappedRun.stderr.slice(-300)}` : ''));
  check('tävlingen gav både lyckade och avvisade starter (racet kördes)',
    raceSucceeded > 0 && raceRejected > 0,
    `lyckade: ${raceSucceeded}, avvisade: ${raceRejected}, barriär träffad: ${swappedRun.swapped}`
      + `, bytesfel: ${swappedRun.swapError?.code ?? 'inget'}`
      + `, spawnfel: ${swappedRun.spawnError?.code ?? 'inget'}`
      + `, signal: ${swappedRun.signal ?? 'ingen'}`);

  // =========== 7b. Isolerad felinjektion för byte och återställning
  // Städningen prövas direkt, utan barnprocess och utan produktionsfiler: ett
  // helt byte, ett partiellt byte (rename utan länk), ett återställningsfel som
  // måste rapporteras, och ett spawn-fel som måste resolva med diagnostik.
  {
    const fullDir = tempRoot('restore-full');
    const fullDb = path.join(fullDir, 'studyreward.db');
    const fullBackup = `${fullDb}.bak`;
    const fullOther = path.join(fullDir, 'other.db');
    fs.copyFileSync(cleanTemplate, fullDb);
    fs.writeFileSync(fullOther, 'annan');
    fs.renameSync(fullDb, fullBackup);
    fs.linkSync(fullOther, fullDb);
    const full = restoreSwappedDatabase({ dbPath: fullDb, backup: fullBackup });
    check('återställning efter ett helt byte ger tillbaka originalfilen',
      full.error === null && sha256OrNull(fullDb) === templateHash && !fs.existsSync(fullBackup),
      full.error ? `${full.error.code}: ${full.error.message}` : JSON.stringify(fs.readdirSync(fullDir)));

    const partialDir = tempRoot('restore-partial');
    const partialDb = path.join(partialDir, 'studyreward.db');
    const partialBackup = `${partialDb}.bak`;
    fs.copyFileSync(cleanTemplate, partialDb);
    fs.renameSync(partialDb, partialBackup); // rename lyckades, länken misslyckades
    const partial = restoreSwappedDatabase({ dbPath: partialDb, backup: partialBackup });
    check('återställning efter ett partiellt byte lägger tillbaka filen',
      partial.error === null && sha256OrNull(partialDb) === templateHash && !fs.existsSync(partialBackup),
      partial.error ? `${partial.error.code}: ${partial.error.message}` : JSON.stringify(fs.readdirSync(partialDir)));

    const brokenDir = tempRoot('restore-broken');
    const brokenDb = path.join(brokenDir, 'studyreward.db');
    const brokenBackup = `${brokenDb}.bak`;
    fs.writeFileSync(brokenBackup, 'kopia');
    fs.mkdirSync(brokenDb); // sökvägen kan inte tas bort som fil
    fs.writeFileSync(path.join(brokenDb, 'blockerar'), 'x');
    const broken = restoreSwappedDatabase({ dbPath: brokenDb, backup: brokenBackup });
    check('ett återställningsfel rapporteras i stället för att kastas',
      broken.error !== null && typeof broken.error.code === 'string',
      broken.error ? `${broken.error.code}: ${broken.error.message}` : 'inget fel rapporterades');

    const spawnDir = tempRoot('spawn-error');
    const spawnFailure = await runBarrierChild(spawnDir, { execPath: path.join(spawnDir, 'finns-inte') });
    check('ett spawn-fel resolvar med diagnostik i stället för att hänga',
      spawnFailure.spawnError?.code === 'ENOENT' && spawnFailure.code === null && spawnFailure.swapError === null,
      JSON.stringify({ code: spawnFailure.code, spawn: spawnFailure.spawnError?.code, signal: spawnFailure.signal }));
    check('spawn-felet lämnar den isolerade databasen återställd',
      spawnFailure.restoreError === null && sha256OrNull(spawnFailure.dbPath) === templateHash,
      spawnFailure.restoreError
        ? `${spawnFailure.restoreError.code}: ${spawnFailure.restoreError.message}`
        : 'hash avvek');
  }

  // Ett avvisat byte får inte lämna kvar några databasfiler i den syntetiska
  // produktionskatalogen. Låg identitetskontrollen efter PRAGMA journal_mode =
  // WAL skulle SQLite ha skapat -wal/-shm för produktionsdatabasen, och då
  // räcker det inte att bara jämföra huvudfilens hash.
  const productionEntries = fs.readdirSync(path.join(repo, 'data')).sort();
  check('den syntetiska produktionskatalogen innehåller bara databasfilen',
    JSON.stringify(productionEntries) === JSON.stringify(['studyreward.db']),
    JSON.stringify(productionEntries));
  check('ingen -wal eller -shm skapades för den syntetiska produktionsdatabasen',
    !productionEntries.includes('studyreward.db-wal') && !productionEntries.includes('studyreward.db-shm'),
    JSON.stringify(productionEntries));

  // ========================== 8. ALLOW_SHARED kan inte kringgå NODE_ENV=test
  const sharedFlagRun = spawnSync(process.execPath, ['--input-type=module', '-e', childCode], {
    cwd: os.tmpdir(),
    env: envFor({
      NODE_ENV: 'test',
      DATA_DIR: path.join(repo, 'data'),
      STUDYREWARD_ALLOW_SHARED_DATA_DIR: '1',
      TMPDIR: childTemp,
      TMP: childTemp,
      TEMP: childTemp,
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
