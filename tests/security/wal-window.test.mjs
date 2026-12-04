#!/usr/bin/env node
// H3.6.20 – WAL-fönstret vid en helt ny databas (R1).
//
// Hotmodell: en process som kan skapa filer i den isolerade datakatalogen
// (samma OS-användare, eller root) försöker lägga en symbolisk länk på
// studyreward.db-wal/-shm mellan datakatalogens första kontroll och SQLite:s
// första skrivning. Målet är att få SQLite att skriva i produktionsdatabasens
// WAL i stället för testdatabasens.
//
// Testet mäter om attacken lyckas: den syntetiska produktionsdatabasens
// DB/WAL/SHM hashas före och efter. Det prövar också att skyddet inte förstör
// legitim samtidig start (flera processer mot samma nya databas) och att
// katalogen/databasfilen skapas med 0700/0600.
//
// Allt är syntetiska filer i egna kataloger; den riktiga databasen läses aldrig.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { check, summary, ROOT } from '../support/server-harness.mjs';

const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const tempRoots = [];
const tempRoot = (label, parent = os.tmpdir()) => {
  const dir = fs.mkdtempSync(path.join(parent, `sr-wal-${label}-`));
  tempRoots.push(dir);
  return dir;
};
const envFor = (overrides = {}) => {
  const env = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR', 'SystemRoot', 'TEMP', 'TMP']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  return { ...env, ...overrides };
};

try {
  // ============================================ 1. Syntetisk projektkatalog
  // Kopian av db.mjs räknar sin egen katalog som projekt, så den riktiga
  // databasen är aldrig inblandad. Den ligger utanför TMPDIR, som ett riktigt
  // projekt, medan testkatalogerna ligger under TMPDIR.
  const base = tempRoot('repo', '/var/tmp');
  const repo = path.join(base, 'repo');
  fs.mkdirSync(path.join(repo, 'server'), { recursive: true });
  fs.mkdirSync(path.join(repo, 'data'), { recursive: true });
  for (const name of ['db.mjs', 'db-guard.mjs']) {
    fs.copyFileSync(path.join(ROOT, 'server', name), path.join(repo, 'server', name));
  }
  const productionDb = path.join(repo, 'data', 'studyreward.db');
  const production = new DatabaseSync(productionDb);
  production.exec('PRAGMA journal_mode = WAL;');
  production.exec('CREATE TABLE schema_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  production.exec("INSERT INTO schema_meta (key, value) VALUES ('schema_version', '5')");
  production.exec('CREATE TABLE wal_sentinel (value TEXT)');
  production.exec("INSERT INTO wal_sentinel VALUES ('PRODUKTION')");
  // Anslutningen hålls öppen så att produktions-WAL:en finns under hela testet,
  // precis som på en körande server.
  const productionWal = `${productionDb}-wal`;
  const productionShm = `${productionDb}-shm`;
  const hashes = () => ({
    db: sha256(productionDb),
    wal: sha256(productionWal),
    shm: sha256(productionShm),
  });
  const before = hashes();
  check('syntetisk produktionsdatabas har en WAL att skydda',
    fs.existsSync(productionWal) && fs.statSync(productionWal).size > 0);

  const dbModule = path.join(repo, 'server', 'db.mjs');
  const childCode = `
    try {
      const module = await import(${JSON.stringify(pathToFileURL(dbModule).href)});
      module.db.close();
      process.stdout.write('OPENED\\n');
    } catch (error) {
      process.stderr.write(String(error.message) + '\\n');
      process.exit(3);
    }
  `;
  const runStart = (dataDir, timeout = 40_000) => spawnSync(
    process.execPath, ['--input-type=module', '-e', childCode],
    { cwd: os.tmpdir(), env: envFor({ NODE_ENV: 'test', DATA_DIR: dataDir }), encoding: 'utf8', timeout },
  );

  // ======================= 2. Behörigheter: 0700 för katalogen, 0600 för filen
  const permissionDir = path.join(tempRoot('perm'), 'data');
  const permissionRun = runStart(permissionDir);
  check('en vanlig isolerad start lyckas', permissionRun.status === 0, permissionRun.stderr.slice(-300));
  const dirMode = fs.statSync(permissionDir).mode & 0o777;
  const dbMode = fs.statSync(path.join(permissionDir, 'studyreward.db')).mode & 0o777;
  check('datakatalogen skapas med 0700', dirMode === 0o700, dirMode.toString(8));
  check('databasfilen skapas med 0600', dbMode === 0o600, dbMode.toString(8));
  check('en vanlig start rör inte produktionsfilerna',
    JSON.stringify(hashes()) === JSON.stringify(before));

  // ============= 3. Legitim samtidig start: flera processer, samma nya databas
  const sharedDir = tempRoot('shared');
  const children = Array.from({ length: 8 }, () => spawn(
    process.execPath, ['--input-type=module', '-e', childCode],
    { cwd: os.tmpdir(), env: envFor({ NODE_ENV: 'test', DATA_DIR: sharedDir }), stdio: ['ignore', 'pipe', 'pipe'] },
  ));
  const results = await Promise.all(children.map(async (child) => {
    let stderr = '';
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    const code = await new Promise((resolve) => child.on('exit', (value) => resolve(value)));
    return { code, stderr };
  }));
  const succeeded = results.filter((result) => result.code === 0).length;
  check('minst en av åtta samtidiga starter lyckas', succeeded >= 1, JSON.stringify(results.map((r) => r.code)));
  // Flera processer som migrerar samma helt nya databas kan kollidera i
  // SQLite (lås) eller i en migrering (samma kolumn läggs två gånger). Det är
  // känt och dokumenterat: driftsmodellen är en serverprocess per datakatalog.
  // Här krävs bara att felet är tydligt och att databasen förblir hel.
  check('varje misslyckad samtidig start rapporterar ett fel',
    results.every((result) => result.code === 0 || result.stderr.trim().length > 0),
    JSON.stringify(results.filter((r) => r.code !== 0).map((r) => r.stderr.trim().slice(0, 120))));
  const sharedFiles = fs.readdirSync(sharedDir);
  check('ingen databasfil eller WAL/SHM är en länk efter samtidig start',
    sharedFiles.every((name) => !fs.lstatSync(path.join(sharedDir, name)).isSymbolicLink()),
    sharedFiles.join(','));
  const sharedDb = new DatabaseSync(path.join(sharedDir, 'studyreward.db'), { readOnly: true });
  const integrity = sharedDb.prepare('PRAGMA integrity_check').get();
  sharedDb.close();
  check('den samtidigt skapade databasen är hel', Object.values(integrity)[0] === 'ok', JSON.stringify(integrity));
  check('samtidig start rör inte produktionsfilerna',
    JSON.stringify(hashes()) === JSON.stringify(before));

  // ================= 4. Angripare: länk skapas under startens första skrivning
  // Racern lägger en ny länk på WAL-platsen så fort den kan, oavsett om SQLite
  // redan har skapat en riktig WAL. Det är den hårdaste varianten: den kan både
  // träffa fönstret före första skrivningen och störa en pågående anslutning.
  const raceDir = tempRoot('race');
  const opsFile = `${raceDir}.ops`;
  const racerCode = `
    const fs = require('node:fs');
    const [dir, target, ms] = process.argv.slice(1);
    const wal = dir + '/studyreward.db-wal';
    const end = Date.now() + Number(ms);
    let ops = 0;
    while (Date.now() < end) {
      try { fs.unlinkSync(wal); } catch {}
      try { fs.symlinkSync(target, wal); ops++; } catch {}
    }
    fs.writeFileSync(dir + '.ops', String(ops));
  `;
  const ROUNDS = 30;
  const racer = spawn(process.execPath, ['-e', racerCode, raceDir, productionWal, String(ROUNDS * 1500)],
    { stdio: ['ignore', 'ignore', 'ignore'] });
  const outcomes = { opened: 0, rejected: 0, disrupted: 0 };
  let productionTouched = 0;
  for (let round = 0; round < ROUNDS; round++) {
    for (const name of fs.readdirSync(raceDir)) {
      fs.rmSync(path.join(raceDir, name), { force: true, recursive: true });
    }
    const run = runStart(raceDir);
    const error = run.stderr || '';
    if (run.status === 0) {
      outcomes.opened += 1;
      // Mät direkt efter en lyckad start: racern kan ha lagt en ny länk på
      // platsen efter att barnet stängt sin anslutning, så en länk i katalogen
      // säger inget om vad barnet öppnade. Produktionsfilerna gör det.
      if (JSON.stringify(hashes()) !== JSON.stringify(before)) productionTouched += 1;
    } else if (/startar inte/.test(error)) {
      outcomes.rejected += 1;
    } else {
      outcomes.disrupted += 1;
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  await new Promise((resolve) => racer.on('exit', resolve));
  const racerOps = Number(fs.readFileSync(opsFile, 'utf8').trim() || 0);
  const after = hashes();

  check('racet kördes på riktigt', racerOps > 0, `operationer: ${racerOps}`);
  check('skyddet avvisade länkar under starten', outcomes.rejected > 0, JSON.stringify(outcomes));
  check('ingen lyckad start rörde produktionsfilerna',
    productionTouched === 0, `rörda starter: ${productionTouched}`);
  check('produktionsdatabasen ändrades aldrig av racet', after.db === before.db);
  check('produktions-WAL:en ändrades aldrig av racet', after.wal === before.wal);
  check('produktions-SHM ändrades aldrig av racet', after.shm === before.shm);

  // ================== 5. Samma användare kan redan nå produktionsfilerna
  // Det här är inte ett skydd utan ett mått på tehdmodellen: en process med
  // samma OS-användare kan öppna den syntetiska produktionsdatabasen direkt.
  // WAL-fönstret ger alltså ingen kapacitet som samma användare inte redan har.
  const directRead = new DatabaseSync(productionDb, { readOnly: true });
  const sentinel = directRead.prepare('SELECT value FROM wal_sentinel').get();
  directRead.close();
  check('samma användare kan läsa produktionsdatabasen utan racet',
    sentinel?.value === 'PRODUKTION');
  // En skrivskyddad anslutning kan återskapa WAL-indexet i -shm; det är SQLite:s
  // normala beteende (dokumenterat i db.mjs) och därför jämförs DB och WAL.
  check('direktläsningen ändrade inte databasen eller WAL:en',
    hashes().db === before.db && hashes().wal === before.wal);

  console.log(`\nUtfall i racet: ${JSON.stringify(outcomes)} (${ROUNDS} varv).`);
  production.close();
} finally {
  for (const dir of tempRoots) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
    try { fs.rmSync(`${dir}.ops`, { force: true }); } catch { /* redan borta */ }
  }
}

process.exit(summary() === 0 ? 0 : 1);
