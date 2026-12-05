#!/usr/bin/env node
// H3.6.18 – Windows-semantik för DATA_DIR-skyddet.
//
// Två sorters kontroller:
//
//   1. SIMULERING (körs överallt): path.win32 prövas mot skyddets
//      inneslutningsregel (isInside). Det visar hur drive letters, UNC-sökvägar,
//      blandade avgränsare, skiftläge och ".." tolkas – men det är inte en
//      körning på Windows och räknas aldrig som verifierat där.
//
//   2. RIKTIG WINDOWS (körs bara när process.platform === 'win32'): riktiga
//      filsystemsanrop för symlänk, junction, hårdlänk, blandat skiftläge och
//      STUDYREWARD_ALLOW_SHARED_DATA_DIR tillsammans med NODE_ENV=test.
//      CI-jobbet .github/workflows/windows-data-dir.yml kör filen på
//      windows-latest. På Linux hoppas de kontrollerna över.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { isInside, fileIdentity, sameIdentity } from '../../server/db-guard.mjs';
import { check, summary, ROOT } from '../support/server-harness.mjs';

const win32 = path.win32;
const isWindows = process.platform === 'win32';
let skipped = 0;
const skip = (name, reason) => { skipped += 1; console.log(`SKIP ${name} (${reason})`); };

try {
  // ============================================ 1. SIMULERAD Windows-semantik
  check('win32: en underkatalog räknas som inuti',
    isInside('C:\\proj', 'C:\\proj\\data', win32) === true);
  check('win32: skiftläge spelar ingen roll',
    isInside('C:\\proj', 'C:\\PROJ\\DATA', win32) === true);
  check('win32: ett syskonnamn med samma prefix är inte inuti',
    isInside('C:\\proj', 'C:\\projX\\data', win32) === false);
  check('win32: en annan enhet är inte inuti',
    isInside('C:\\proj', 'D:\\proj\\data', win32) === false);
  check('win32: ".." normaliseras före jämförelsen',
    isInside('C:\\proj', 'C:\\proj\\..\\proj\\data', win32) === true);
  check('win32: ".." ut ur katalogen är inte inuti',
    isInside('C:\\proj', 'C:\\proj\\..\\other', win32) === false);
  check('win32: blandade avgränsare tolkas rätt',
    isInside('C:\\proj', 'C:/proj/data', win32) === true);
  check('win32: avslutande avgränsare på föräldern spelar ingen roll',
    isInside('C:\\proj\\', 'C:\\proj\\data', win32) === true);
  check('win32: UNC-sökväg med samma server och andel räknas som inuti',
    isInside('\\\\server\\share\\proj', '\\\\server\\share\\proj\\data', win32) === true);
  check('win32: UNC-sökväg med skilt skiftläge räknas som inuti',
    isInside('\\\\SERVER\\Share\\proj', '\\\\server\\share\\PROJ\\data', win32) === true);
  check('win32: en annan UNC-server är inte inuti',
    isInside('\\\\server\\share\\proj', '\\\\other\\share\\proj\\data', win32) === false);
  check('win32: en annan andel på samma server är inte inuti',
    isInside('\\\\server\\share\\proj', '\\\\server\\other\\proj\\data', win32) === false);
  check('win32: enhetsroten omfattar projektet (avvisas av tvåvägskontrollen)',
    isInside('C:\\', 'C:\\proj\\data', win32) === true);
  check('win32: en förälder till projektet omfattas (avvisas av tvåvägskontrollen)',
    isInside('C:\\Users', 'C:\\Users\\elev\\proj', win32) === true);

  // ================================================ 2. RIKTIG WINDOWS
  if (!isWindows) {
    skip('riktig Windows-filsystemskontroll', `plattformen är ${process.platform}`);
    skip('Windows-symlänk och junction', 'kräver Windows');
    skip('Windows-hårdlänk', 'kräver Windows');
    skip('Windows skiftlägesokänslig sökväg', 'kräver Windows');
    skip('Windows: ALLOW_SHARED med NODE_ENV=test', 'kräver Windows');
  } else {
    const base = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-win32-'));
    try {
      // Skiftläge: samma katalog med annan bokstavsstorlek ska ge samma identitet.
      const dir = path.join(base, 'DataDir');
      fs.mkdirSync(dir, { recursive: true });
      const file = path.join(dir, 'studyreward.db');
      fs.writeFileSync(file, 'x');
      const lower = fileIdentity(file);
      const upper = fileIdentity(file.toUpperCase());
      check('Windows: skiftlägesvarianter av samma fil har samma identitet',
        lower.exists && upper.exists && sameIdentity(lower, upper),
        `${JSON.stringify(lower)} vs ${JSON.stringify(upper)}`);

      // Hårdlänk: samma inode, olika sökväg.
      const hardlink = path.join(base, 'hardlink.db');
      fs.linkSync(file, hardlink);
      const hardlinkIdentity = fileIdentity(hardlink);
      check('Windows: en hårdlänk har samma identitet som originalet',
        hardlinkIdentity.exists && sameIdentity(lower, hardlinkIdentity),
        JSON.stringify(hardlinkIdentity));

      // Symlänk: kan kräva utvecklarläge/administratör.
      try {
        const symlink = path.join(base, 'symlink.db');
        fs.symlinkSync(file, symlink, 'file');
        const identity = fileIdentity(symlink);
        check('Windows: en symlänk avvisas av filidentiteten', identity.symlink === true,
          JSON.stringify(identity));
      } catch (error) {
        if (error.code === 'EPERM') skip('Windows-symlänk', 'kräver utvecklarläge eller administratör');
        else throw error;
      }

      // Junction: en katalog som pekar på en annan katalog. Node rapporterar den
      // som en länk i lstat, och realpath upplöser den – samma väg som
      // canonicalPath i db.mjs använder.
      try {
        const target = path.join(base, 'junction-target');
        fs.mkdirSync(target, { recursive: true });
        fs.writeFileSync(path.join(target, 'studyreward.db'), 'y');
        const junction = path.join(base, 'junction');
        execFileSync('cmd.exe', ['/c', 'mklink', '/J', junction, target], { stdio: 'ignore' });
        check('Windows: en junction rapporteras som länk av lstat',
          fs.lstatSync(junction).isSymbolicLink() === true);
        check('Windows: realpath upplöser junction till målet',
          fs.realpathSync(junction).toLowerCase() === fs.realpathSync(target).toLowerCase(),
          `${fs.realpathSync(junction)} vs ${fs.realpathSync(target)}`);
      } catch (error) {
        skip('Windows-junction', `kunde inte skapas (${error.code ?? error.message})`);
      }

      // ALLOW_SHARED får aldrig kringgå NODE_ENV=test, inte ens på Windows.
      const fakeRepo = path.join(base, 'falsk-projekt');
      fs.mkdirSync(path.join(fakeRepo, 'server'), { recursive: true });
      fs.mkdirSync(path.join(fakeRepo, 'data'), { recursive: true });
      for (const name of ['db.mjs', 'db-guard.mjs']) {
        fs.copyFileSync(path.join(ROOT, 'server', name), path.join(fakeRepo, 'server', name));
      }
      // Barnet får en egen TMPDIR som varken omfattar projektet eller DATA_DIR.
      // Annars träffar db.mjs först spärren "TMPDIR ligger inuti eller omfattar
      // projektet", och då prövas aldrig NODE_ENV=test-kravet. DATA_DIR ligger
      // alltså utanför barnets TMPDIR, precis som en delad produktionskatalog
      // skulle göra, och flaggan ALLOW_SHARED får inte släppa igenom den.
      const childTmp = path.join(base, 'tmp-root');
      fs.mkdirSync(childTmp, { recursive: true });
      const env = {};
      for (const key of ['PATH', 'HOME', 'SystemRoot', 'USERPROFILE', 'APPDATA', 'LOCALAPPDATA']) {
        if (process.env[key] !== undefined) env[key] = process.env[key];
      }
      Object.assign(env, {
        NODE_ENV: 'test',
        DATA_DIR: path.join(fakeRepo, 'data'),
        STUDYREWARD_ALLOW_SHARED_DATA_DIR: '1',
        TMPDIR: childTmp,
        TMP: childTmp,
        TEMP: childTmp,
      });
      const code = `
        const module = await import(${JSON.stringify(pathToFileURL(path.join(fakeRepo, 'server', 'db.mjs')).href)});
        module.db.close();
      `;
      const run = spawnSync(process.execPath, ['--input-type=module', '-e', code], {
        cwd: os.tmpdir(), env, encoding: 'utf8', timeout: 40_000,
      });
      check('Windows: STUDYREWARD_ALLOW_SHARED_DATA_DIR kringgår inte NODE_ENV=test',
        run.status !== 0
          && /NODE_ENV=test får bara använda en isolerad tillfällig katalog/.test(run.stderr)
          && !/TMPDIR .* omfattar projektet/.test(run.stderr),
        run.stderr.slice(-300));
    } finally {
      try { fs.rmSync(base, { recursive: true, force: true }); } catch { /* redan borta */ }
    }
  }
} finally {
  /* städning sker i respektive block */
}

if (skipped > 0) console.log(`\n${skipped} kontroll(er) hoppades över (ingen PASS-räkning).`);
process.exit(summary() === 0 ? 0 : 1);
