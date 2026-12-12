#!/usr/bin/env node
// H3.6.16 – skydd för datakatalogen (DATA_DIR).
//
// H3.6.15 visade att en fristående Node-process som importerade server/db.mjs
// utan DATA_DIR öppnade och migrerade standardkatalogen ./data, alltså kunde
// träffa produktionsdatabasen. Det här testet bevisar att skyddet i db.mjs är
// fail-closed och ligger före varje mkdir, läsning och migrering:
//
//   1. testprocess utan DATA_DIR avvisas,
//   2. DATA_DIR som uttryckligen pekar på en tillfällig katalog fungerar,
//   3. hjälpskript som pekar på produktionskatalogen avvisas (även relativt),
//   4. serverns normala produktionsstart med standardkatalogen fungerar,
//   5. ett oavsiktligt öppnande av produktionsdatabasen avvisas,
//   6. samtidiga testprocesser (egna och delade kataloger) fungerar,
//   7. NODE_ENV=test kan aldrig kringgå TMPDIR-kravet.
//
// Produktionsdatabasen läses bara som byte för att kunna bevisa att SHA-256,
// storlek och mtime är oförändrade. Ingen SQLite-anslutning öppnas mot den,
// ingen checkpoint, migrering eller VACUUM körs och inga filer byts namn.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const DB_MODULE = pathToFileURL(path.join(ROOT, 'server', 'db.mjs')).href;
const SERVER_ENTRY = path.join(ROOT, 'server', 'index.mjs');
const PROD_DATA_DIR = path.join(ROOT, 'data');
const importCodeFor = (moduleHref) => `
  const module = await import(${JSON.stringify(moduleHref)});
  console.log(module.DB_PATH);
  module.db.close();
`;
const IMPORT_CODE = importCodeFor(DB_MODULE);

const roots = [];
const created = [];
const tempRoot = (label) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `sr-datadir-${label}-`));
  roots.push(dir);
  return dir;
};

// Minimal, ärftlig miljö: testkörningens egna DATA_DIR/NODE_ENV får aldrig
// läcka in i barnprocesserna och göra ett avvisande test grönt av misstag.
function envFor(overrides = {}) {
  const env = {};
  // Samma lista som data-dir-toctou.test.mjs: på Windows avgör TEMP/TMP (och
  // USERPROFILE som sista utväg) vilken katalog barnets os.tmpdir() pekar på.
  // Ärvs de inte kan barnet få en annan temp-katalog än föräldern, och då
  // jämför TMPDIR-kontrollen olika kataloger.
  for (const key of ['PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR', 'SystemRoot', 'TEMP', 'TMP', 'USERPROFILE']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  return { ...env, ...overrides };
}

function runImport({ cwd = os.tmpdir(), env = {}, timeout = 40_000, moduleHref = DB_MODULE } = {}) {
  return spawnSync(process.execPath, ['--input-type=module', '-e', importCodeFor(moduleHref)], {
    cwd, env: envFor(env), encoding: 'utf8', timeout,
  });
}

function spawnImport({ cwd = os.tmpdir(), env = {} } = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', IMPORT_CODE], {
      cwd, env: envFor(env), stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('exit', (code, signal) => resolve({ code, signal, stdout, stderr }));
  });
}

function schemaVersionOf(dbPath) {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    return db.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get()?.value ?? null;
  } finally {
    db.close();
  }
}

/**
 * Läser produktionsdatabasens filer som byte och metadata. Ingen SQLite-
 * anslutning öppnas: syftet är att bevisa att ingenting ändrats.
 */
function productionSnapshot() {
  const files = ['studyreward.db', 'studyreward.db-wal', 'studyreward.db-shm'].map((name) => {
    const file = path.join(PROD_DATA_DIR, name);
    if (!fs.existsSync(file)) return { name, exists: false };
    const stat = fs.statSync(file);
    return {
      name,
      exists: true,
      size: stat.size,
      mtimeMs: stat.mtimeMs,
      sha256: crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),
    };
  });
  return { files, entries: fs.readdirSync(PROD_DATA_DIR).sort() };
}

function writeHelper(dir, body) {
  const file = path.join(dir, 'helper.mjs');
  fs.writeFileSync(file, body, { mode: 0o600 });
  return file;
}

const before = productionSnapshot();
let productionUnchanged = true;
const assertProductionUnchanged = (label) => {
  const same = JSON.stringify(productionSnapshot()) === JSON.stringify(before);
  if (!same) productionUnchanged = false;
  check(`${label}: produktionsdatabasen är oförändrad`, same);
};

try {
  // H3.6.40: barnet måste lösa samma temp-katalog som föräldern. Annars kan en
  // positiv kontroll fela på Windows av miljöskäl i stället för av koden, och
  // ett negativt test avvisas av fel anledning.
  const childTmp = spawnSync(process.execPath, ['-e', "process.stdout.write(require('node:os').tmpdir())"], {
    cwd: os.tmpdir(), env: envFor({}), encoding: 'utf8', timeout: 20_000,
  });
  const realDir = (dir) => {
    try { return fs.realpathSync(dir); } catch { return path.resolve(dir); }
  };
  check('barnet löser samma temp-katalog som föräldern',
    childTmp.status === 0 && realDir(childTmp.stdout.trim()) === realDir(os.tmpdir()),
    `förälder: ${os.tmpdir()} barn: ${childTmp.stdout.trim()} ${childTmp.stderr.slice(-200)}`);

  // ---------------------------------------------------------------- 1. utan DATA_DIR
  {
    const result = runImport({ cwd: tempRoot('no-dir'), env: { NODE_ENV: 'test' } });
    check('testprocess utan DATA_DIR avvisas', result.status === 1,
      `status ${result.status}: ${result.stderr.slice(-300)}`);
    check('felet förklarar att DATA_DIR krävs', /DATA_DIR/.test(result.stderr), result.stderr.slice(-300));
    check('felet hänvisar till en isolerad tillfällig katalog',
      /tillfällig|mktemp|TMPDIR/.test(result.stderr), result.stderr.slice(-300));
    assertProductionUnchanged('utan DATA_DIR');
  }

  {
    const result = runImport({ cwd: tempRoot('helper-no-dir') });
    check('hjälpmodul utan DATA_DIR avvisas', result.status === 1,
      `status ${result.status}: ${result.stderr.slice(-300)}`);
    check('hjälpfelet namnger standardkatalogen ./data', /\.\/data/.test(result.stderr),
      result.stderr.slice(-300));
  }

  // ------------------------------------------------- 2. tom/okänd/trasig miljö
  {
    const empty = runImport({ cwd: tempRoot('empty'), env: { NODE_ENV: 'test', DATA_DIR: '' } });
    check('tom DATA_DIR avvisas i stället för att falla tillbaka på ./data',
      empty.status === 1 && /tom/i.test(empty.stderr), `status ${empty.status}: ${empty.stderr.slice(-300)}`);

    const unknown = runImport({
      cwd: tempRoot('unknown-env'), env: { NODE_ENV: 'staging', DATA_DIR: path.join(tempRoot('unknown-data'), 'data') },
    });
    check('okänt NODE_ENV avvisas före databasen öppnas',
      unknown.status === 1 && /Okänt NODE_ENV/.test(unknown.stderr) && /staging/.test(unknown.stderr),
      `status ${unknown.status}: ${unknown.stderr.slice(-300)}`);

    const file = path.join(tempRoot('file'), 'not-a-dir');
    fs.writeFileSync(file, 'x');
    const notDir = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: file } });
    check('DATA_DIR som är en fil avvisas',
      notDir.status === 1 && /inte en katalog/.test(notDir.stderr), `status ${notDir.status}: ${notDir.stderr.slice(-300)}`);

    const badTmp = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: tempRoot('bad-tmp-data'), TMPDIR: ROOT } });
    check('TMPDIR som pekar in i projektet avvisas',
      badTmp.status === 1 && /TMPDIR/.test(badTmp.stderr), `status ${badTmp.status}: ${badTmp.stderr.slice(-300)}`);
  }

  // ------------------------------------------------ 3. uttrycklig TMPDIR fungerar
  {
    const root = tempRoot('ok');
    const dataDir = path.join(root, 'data');
    const result = runImport({ cwd: root, env: { NODE_ENV: 'test', DATA_DIR: dataDir } });
    check('testprocess med uttrycklig DATA_DIR i TMPDIR startar', result.status === 0,
      `status ${result.status}: ${result.stderr.slice(-300)}`);
    check('databasen skapas i den angivna katalogen', fs.existsSync(path.join(dataDir, 'studyreward.db')));
    check('den nya databasen har schema_version 5', schemaVersionOf(path.join(dataDir, 'studyreward.db')) === '5');
    check('databasfilen är läsbar bara för ägaren',
      (fs.statSync(path.join(dataDir, 'studyreward.db')).mode & 0o777) === 0o600,
      (fs.statSync(path.join(dataDir, 'studyreward.db')).mode & 0o777).toString(8));

    // Relativ DATA_DIR under TMPDIR ska fortfarande bli absolut.
    const relativeRoot = tempRoot('relative');
    const relative = runImport({
      cwd: relativeRoot, env: { NODE_ENV: 'test', DATA_DIR: 'rel-data' },
    });
    check('relativ DATA_DIR under TMPDIR godkänns och blir absolut', relative.status === 0,
      `status ${relative.status}: ${relative.stderr.slice(-300)}`);
    check('den relativa katalogen skapades under cwd',
      fs.existsSync(path.join(relativeRoot, 'rel-data', 'studyreward.db')));
  }

  // ------------------------------------- 4. produktionskatalogen får inte öppnas
  {
    const asTest = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: PROD_DATA_DIR } });
    check('testprocess mot produktionskatalogen avvisas', asTest.status === 1,
      `status ${asTest.status}: ${asTest.stderr.slice(-300)}`);
    check('testfelet förklarar TMPDIR-kravet', /utanför TMPDIR/.test(asTest.stderr),
      asTest.stderr.slice(-300));
    assertProductionUnchanged('test mot produktionskatalogen');

    const absoluteHelper = runImport({ cwd: os.tmpdir(), env: { DATA_DIR: PROD_DATA_DIR } });
    check('hjälpmodul med absolut produktionssökväg avvisas', absoluteHelper.status === 1,
      `status ${absoluteHelper.status}: ${absoluteHelper.stderr.slice(-300)}`);
    check('hjälpfelet kräver den uttryckliga undantagsflaggan',
      /STUDYREWARD_ALLOW_SHARED_DATA_DIR/.test(absoluteHelper.stderr), absoluteHelper.stderr.slice(-300));
    assertProductionUnchanged('hjälpmodul mot produktionssökvägen');

    const relativeHelper = runImport({ cwd: ROOT, env: { DATA_DIR: 'data' } });
    check('hjälpmodul med relativ sökväg "data" avvisas', relativeHelper.status === 1,
      `status ${relativeHelper.status}: ${relativeHelper.stderr.slice(-300)}`);
    assertProductionUnchanged('hjälpmodul med relativ data');

    const scriptDir = tempRoot('script');
    const script = writeHelper(scriptDir, `
      const { DB_PATH } = await import(${JSON.stringify(DB_MODULE)});
      console.log(DB_PATH);
    `);
    const helper = spawnSync(process.execPath, [script], {
      cwd: ROOT,
      env: envFor({ DATA_DIR: './data', NODE_ENV: 'development' }),
      encoding: 'utf8', timeout: 40_000,
    });
    check('fristående hjälpskript mot ./data avvisas', helper.status === 1,
      `status ${helper.status}: ${helper.stderr.slice(-300)}`);
    assertProductionUnchanged('fristående hjälpskript');
  }

  // ------------------------------ 5. delad katalog kräver uttrycklig flagga
  {
    // Barnet får en egen TMPDIR (en syskonkatalog under systemets temp) så att
    // den "delade" katalogen ligger utanför TMPDIR utan att någon hårdkodad
    // /var/tmp behövs. Projektet ligger aldrig inuti systemets temp.
    const sharedScope = tempRoot('shared-scope');
    const shared = path.join(os.tmpdir(), `sr-shared-${crypto.randomBytes(6).toString('hex')}`);
    created.push(shared);
    const withoutAck = runImport({
      cwd: os.tmpdir(),
      env: {
        NODE_ENV: 'development',
        DATA_DIR: shared,
        TMPDIR: sharedScope,
        TMP: sharedScope,
        TEMP: sharedScope,
      },
    });
    check('delad katalog utanför TMPDIR avvisas utan flagga', withoutAck.status === 1,
      `status ${withoutAck.status}: ${withoutAck.stderr.slice(-300)}`);
    check('katalogen skapas inte av ett avvisat försök', !fs.existsSync(shared));

    const withAck = runImport({
      cwd: os.tmpdir(),
      env: {
        NODE_ENV: 'development',
        DATA_DIR: shared,
        STUDYREWARD_ALLOW_SHARED_DATA_DIR: '1',
        TMPDIR: sharedScope,
        TMP: sharedScope,
        TEMP: sharedScope,
      },
    });
    check('delad katalog godkänns med STUDYREWARD_ALLOW_SHARED_DATA_DIR=1', withAck.status === 0,
      `status ${withAck.status}: ${withAck.stderr.slice(-300)}`);
    check('den delade katalogen fick en databas', fs.existsSync(path.join(shared, 'studyreward.db')));

    const testWithAck = runImport({
      cwd: os.tmpdir(),
      env: {
        NODE_ENV: 'test',
        DATA_DIR: shared,
        STUDYREWARD_ALLOW_SHARED_DATA_DIR: '1',
        TMPDIR: sharedScope,
        TMP: sharedScope,
        TEMP: sharedScope,
      },
    });
    check('NODE_ENV=test kan inte kringgå TMPDIR-kravet med flaggan', testWithAck.status === 1,
      `status ${testWithAck.status}: ${testWithAck.stderr.slice(-300)}`);
  }

  // ------------------------------------ 6. serverns normala produktionsstart
  {
    const cwd = tempRoot('prod-start');
    const port = await freePort();
    const env = envFor({
      NODE_ENV: 'production',
      APP_ORIGIN: 'https://studyreward.se',
      COOKIE_SECURE: '1',
      REQUIRE_EMAIL_VERIFICATION: '1',
      RESEND_API_KEY: 're_test_placeholder',
      MAIL_FROM: 'Study Reward <no-reply@example.com>',
      HOST: '127.0.0.1',
      PORT: String(port),
    });
    delete env.DATA_DIR;
    const child = spawn(process.execPath, [SERVER_ENTRY], { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let log = '';
    child.stdout.on('data', (chunk) => { log += chunk; });
    child.stderr.on('data', (chunk) => { log += chunk; });
    let ready = false;
    const deadline = Date.now() + 20_000;
    while (Date.now() < deadline) {
      try {
        const response = await fetch(`http://127.0.0.1:${port}/api/health`);
        if (response.ok) { ready = true; break; }
      } catch { /* servern lyssnar inte än */ }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    let status = null;
    if (!ready) {
      status = await new Promise((resolve) => {
        if (child.exitCode !== null) resolve(child.exitCode);
        else child.once('exit', (code) => resolve(code));
        setTimeout(() => resolve('timeout'), 3000);
      });
    }
    if (child.exitCode === null) {
      const exited = new Promise((resolve) => child.once('exit', resolve));
      child.kill('SIGKILL');
      await exited;
    }
    check('servern startar i produktion utan DATA_DIR (standard ./data)', ready,
      `status ${status}: ${log.slice(-500)}`);
    check('standardkatalogen blir <cwd>/data, inte projektets data/',
      fs.existsSync(path.join(cwd, 'data', 'studyreward.db')), log.slice(-300));
    check('produktionsstarten rör inte den riktiga databasen',
      JSON.stringify(productionSnapshot()) === JSON.stringify(before));
    if (!ready) productionUnchanged = false;
  }

  // --------------------------- 7. oavsiktligt öppnande av produktionsdatabasen
  {
    const missingEnv = spawnSync(process.execPath, [SERVER_ENTRY], {
      cwd: ROOT, env: envFor({}), encoding: 'utf8', timeout: 40_000,
    });
    check('server utan NODE_ENV avvisas innan databasen öppnas',
      missingEnv.status === 1 && /NODE_ENV saknas/.test(missingEnv.stderr),
      `status ${missingEnv.status}: ${missingEnv.stderr.slice(-300)}`);
    assertProductionUnchanged('server utan NODE_ENV');

    const testNoDir = spawnSync(process.execPath, [SERVER_ENTRY], {
      cwd: ROOT, env: envFor({ NODE_ENV: 'test', COOKIE_SECURE: '0' }), encoding: 'utf8', timeout: 40_000,
    });
    check('NODE_ENV=test utan DATA_DIR får inte använda projektets data/',
      testNoDir.status === 1 && /tillfällig|TMPDIR/.test(testNoDir.stderr),
      `status ${testNoDir.status}: ${testNoDir.stderr.slice(-300)}`);
    assertProductionUnchanged('server NODE_ENV=test utan DATA_DIR');
  }

  // ------------------------------------------- 8. samtidiga testprocesser
  {
    const dirs = Array.from({ length: 4 }, (_, index) => path.join(tempRoot(`parallel-${index}`), 'data'));
    const results = await Promise.all(dirs.map((dataDir) =>
      spawnImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: dataDir } })));
    check('fyra samtidiga testprocesser med egna kataloger lyckas',
      results.every((result) => result.code === 0),
      results.map((result, index) => `${index}:${result.code} ${result.stderr.slice(-120)}`).join(' | '));
    check('varje parallell process fick en egen databas med schema_version 5',
      dirs.every((dataDir) => fs.existsSync(path.join(dataDir, 'studyreward.db'))
        && schemaVersionOf(path.join(dataDir, 'studyreward.db')) === '5'));

    const sharedDir = path.join(tempRoot('parallel-shared'), 'data');
    const init = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: sharedDir } });
    check('delad testkatalog initieras före samtidig körning', init.status === 0,
      `status ${init.status}: ${init.stderr.slice(-300)}`);
    const shared = await Promise.all([0, 1].map(() =>
      spawnImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: sharedDir } })));
    check('två samtidiga processer kan dela en isolerad testkatalog',
      shared.every((result) => result.code === 0),
      shared.map((result) => `${result.code} ${result.stderr.slice(-160)}`).join(' | '));
    check('den delade testkatalogen är fortfarande schema_version 5',
      schemaVersionOf(path.join(sharedDir, 'studyreward.db')) === '5');
  }

  // --------------------- 9. TMPDIR får inte omfatta eller ligga i projektet
  {
    const ancestor = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: PROD_DATA_DIR, TMPDIR: path.dirname(ROOT) } });
    check('TMPDIR som omfattar projektet avvisas', ancestor.status === 1 && /TMPDIR/.test(ancestor.stderr),
      `status ${ancestor.status}: ${ancestor.stderr.slice(-300)}`);
    assertProductionUnchanged('TMPDIR som omfattar projektet');

    const filesystemRoot = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: PROD_DATA_DIR, TMPDIR: path.parse(ROOT).root } });
    check('TMPDIR=/ avvisas', filesystemRoot.status === 1 && /TMPDIR/.test(filesystemRoot.stderr),
      `status ${filesystemRoot.status}: ${filesystemRoot.stderr.slice(-300)}`);
    assertProductionUnchanged('TMPDIR=/');

    const linkRoot = tempRoot('tmpdir-link');
    const link = path.join(linkRoot, 'repo-link');
    fs.symlinkSync(ROOT, link, 'dir');
    const linked = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: PROD_DATA_DIR, TMPDIR: link } });
    check('TMPDIR som är en symlänk till projektet avvisas',
      linked.status === 1 && /TMPDIR/.test(linked.stderr), `status ${linked.status}: ${linked.stderr.slice(-300)}`);
    assertProductionUnchanged('TMPDIR-symlänk till projektet');
  }

  // -------------------------- 10. sökvägsbypass: traversal och syskonprefix
  {
    const traversalRoot = tempRoot('traversal');
    const traversal = runImport({
      cwd: traversalRoot,
      env: { NODE_ENV: 'test', DATA_DIR: path.relative(traversalRoot, PROD_DATA_DIR) },
    });
    check('DATA_DIR med .. mot produktionskatalogen avvisas',
      traversal.status === 1 && /utanför TMPDIR/.test(traversal.stderr), `status ${traversal.status}: ${traversal.stderr.slice(-300)}`);
    assertProductionUnchanged('DATA_DIR med ..');

    const siblingRoot = tempRoot('sibling');
    const temp = path.join(siblingRoot, 'tmp');
    const sibling = path.join(siblingRoot, 'tmp-other', 'data');
    fs.mkdirSync(temp, { recursive: true });
    fs.mkdirSync(sibling, { recursive: true });
    const prefix = runImport({ cwd: os.tmpdir(), env: { NODE_ENV: 'test', DATA_DIR: sibling, TMPDIR: temp } });
    check('TMPDIR-prefix som bara liknar en syskonkatalog godkänns inte',
      prefix.status === 1 && /utanför TMPDIR/.test(prefix.stderr), `status ${prefix.status}: ${prefix.stderr.slice(-300)}`);
    check('det avvisade syskonförsöket skapade ingen databas', !fs.existsSync(path.join(sibling, 'studyreward.db')));
  }

  // ---------------- 11. databasfilen får inte vara en länk till produktionen
  {
    // En syntetisk "projektkatalog" med egen data/ – aldrig den riktiga.
    // Den ligger under systemets temp men utanför barnets TMPDIR, så att testet
    // träffar länkkontrollen och inte regeln att TMPDIR inte får omfatta
    // projektet. Samma villkor på Linux och Windows – ingen hårdkodad /var/tmp.
    const fake = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-datadir-fake-repo-'));
    created.push(fake);
    const linkScope = tempRoot('db-link-scope');
    fs.mkdirSync(path.join(fake, 'server'), { recursive: true });
    fs.mkdirSync(path.join(fake, 'data'), { recursive: true });
    // db.mjs importerar db-guard.mjs, så båda filerna måste finnas i kopian.
    for (const name of ['db.mjs', 'db-guard.mjs']) {
      fs.copyFileSync(path.join(ROOT, 'server', name), path.join(fake, 'server', name));
    }
    fs.writeFileSync(path.join(fake, 'data', 'studyreward.db'), 'syntetisk produktionsfil', { mode: 0o600 });
    const fakeModule = pathToFileURL(path.join(fake, 'server', 'db.mjs')).href;

    const symlinkDir = path.join(linkScope, 'symlink');
    fs.mkdirSync(symlinkDir, { recursive: true });
    fs.symlinkSync(path.join(fake, 'data', 'studyreward.db'), path.join(symlinkDir, 'studyreward.db'));
    const symlink = runImport({
      cwd: os.tmpdir(),
      env: { NODE_ENV: 'test', DATA_DIR: symlinkDir, TMPDIR: linkScope, TMP: linkScope, TEMP: linkScope },
      moduleHref: fakeModule,
    });
    check('en symlänkad studyreward.db i TMPDIR avvisas',
      symlink.status === 1 && /symbolisk länk/.test(symlink.stderr), `status ${symlink.status}: ${symlink.stderr.slice(-300)}`);

    const hardlinkDir = path.join(linkScope, 'hardlink');
    fs.mkdirSync(hardlinkDir, { recursive: true });
    fs.linkSync(path.join(fake, 'data', 'studyreward.db'), path.join(hardlinkDir, 'studyreward.db'));
    const hardlink = runImport({
      cwd: os.tmpdir(),
      env: { NODE_ENV: 'test', DATA_DIR: hardlinkDir, TMPDIR: linkScope, TMP: linkScope, TEMP: linkScope },
      moduleHref: fakeModule,
    });
    check('en hårdlänkad studyreward.db till produktionen avvisas',
      hardlink.status === 1 && /hårdlänk/.test(hardlink.stderr), `status ${hardlink.status}: ${hardlink.stderr.slice(-300)}`);
    assertProductionUnchanged('databasfil som länk');
  }

  // ------------------------------------- 12. serverharnessen är fortfarande isolerad
  {
    const server = await startServer({ label: 'datadir-guard' });
    try {
      check('serverharnessen startar med egen DATA_DIR under TMPDIR', server.alive(), server.log());
      check('harnessens databas ligger under TMPDIR',
        server.dataDir.startsWith(fs.realpathSync(os.tmpdir())), server.dataDir);
    } finally {
      await server.stop();
    }
    assertProductionUnchanged('serverharnessen');
  }
} finally {
  for (const root of roots) {
    try { fs.rmSync(root, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
  for (const dir of created) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
}

const after = productionSnapshot();
check('produktionsdatabasen är oförändrad vid testets slut',
  JSON.stringify(after) === JSON.stringify(before) && productionUnchanged);

process.exit(summary() === 0 ? 0 : 1);
