#!/usr/bin/env node
// H3.6.42 – permanenta regressionstester för workflow-policyn.
//
// Varje fall bygger en egen, isolerad kopia av .github/workflows och en kopia av
// validatorn (den räknar sin egen katalog som projekt) under systemets
// temp-katalog. Inget i repot, inga runners och ingen produktionsdata berörs;
// katalogerna städas i finally.
//
// Del 1: runner-politiken, inklusive de former som tidigare kunde kringgå en
// textskanner (flow-stil, flow-ankare, mellanslag före kolon, skriptblock med
// runs-on-text, dubbla nycklar).
// Del 2: CI-säkerhetspolicyn (M-2): permissions, hemligheter, godkända actions
// och testkommandon, events och otillåtna nycklar.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { check, summary, ROOT } from '../support/server-harness.mjs';

const VALIDATOR = path.join(ROOT, 'scripts', 'validate-workflows.mjs');
// Verifierade release-commits (samma som validatorn tillåter). Testerna bygger
// workflowfiler med dessa platshållare så att en pin bara behöver ändras på ett
// ställe; negativa fall använder medvetet taggar, kort SHA och okända repos.
const CHECKOUT = 'actions/checkout@11d5960a326750d5838078e36cf38b85af677262';
const SETUP_NODE = 'actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020';
const roots = [];

const ciJob = (name, runsOn, steps = '      - uses: __CHECKOUT__\n      - run: npm run check\n') => `  ${name}:\n    runs-on: ${runsOn}\n    steps:\n${steps}`;
const CI = (jobs) => `name: CI\non:\n  push:\npermissions:\n  contents: read\njobs:\n${jobs}`;
const WINDOWS = (runsOn = 'windows-2022') => `name: Windows DATA_DIR\non:\n  push:\n  workflow_dispatch:\npermissions:\n  contents: read\njobs:\n  windows:\n    runs-on: ${runsOn}\n    env:\n      NODE_ENV: test\n    steps:\n      - uses: __CHECKOUT__\n      - run: node tests/security/win32-path-guard.test.mjs\n`;

function runValidator(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-runner-policy-'));
  roots.push(dir);
  const workflowDir = path.join(dir, '.github', 'workflows');
  fs.mkdirSync(workflowDir, { recursive: true });
  fs.mkdirSync(path.join(dir, 'scripts'), { recursive: true });
  fs.copyFileSync(VALIDATOR, path.join(dir, 'scripts', 'validate-workflows.mjs'));
  for (const [name, body] of Object.entries(files)) {
    fs.writeFileSync(path.join(workflowDir, name), String(body)
      .replaceAll('__CHECKOUT__', CHECKOUT)
      .replaceAll('__SETUP__', SETUP_NODE));
  }
  return spawnSync(process.execPath, [path.join(dir, 'scripts', 'validate-workflows.mjs')], {
    cwd: dir, encoding: 'utf8', timeout: 30_000,
  });
}

// name, files, förväntad exitkod, obligatoriskt mönster, förbjudet mönster.
const cases = [
  // -------------------------------------------------------- godkända konfigurationer
  {
    name: 'godkänd: ubuntu-24.04 i ci.yml och windows-2022 i windows-data-dir.yml',
    files: { 'ci.yml': CI(ciJob('check', 'ubuntu-24.04')), 'windows-data-dir.yml': WINDOWS() },
    status: 0,
    match: /2 jobb med tillåtna runner-etiketter/,
  },
  {
    name: 'godkänd: macos-14 som eget jobb i ci.yml',
    files: {
      'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('macos', 'macos-14', '      - uses: __CHECKOUT__\n      - run: npm run typecheck\n')}`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 0,
    match: /macos-14 \(macOS-filsystem och SQLite\)/,
  },
  {
    name: 'avvisad: macos-14 utanför ci.yml',
    files: { 'ci.yml': CI(ciJob('check', 'ubuntu-24.04')), 'windows-data-dir.yml': WINDOWS('macos-14') },
    status: 1,
    match: /macos-14 är bara tillåtet i ci\.yml/,
  },
  {
    name: 'avvisad: rörlig macos-latest',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('macos', 'macos-latest')}`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /macos-latest är inte tillåtet – använd den fasta etiketten macos-14/,
  },
  {
    name: 'godkänd: IonRift-etikett som alternativ i ci.yml',
    files: {
      'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('rift', 'ionrift-2vcpu-ubuntu-2404')}`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 0,
    match: /ionrift-2vcpu-ubuntu-2404 \(self-hosted alternativ\)/,
  },
  {
    name: 'godkänd: windows-data-dir.yml med workflow_dispatch och NODE_ENV=test',
    files: { 'ci.yml': CI(ciJob('check', 'ubuntu-24.04')), 'windows-data-dir.yml': WINDOWS() },
    status: 0,
  },

  // -------------------------------------------------------------- runner-politik
  {
    name: 'avvisad: ubuntu-latest i ci.yml',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('gammal', 'ubuntu-latest')}`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /ubuntu-latest är inte tillåtet/,
  },
  {
    name: 'avvisad: citerad "ubuntu-latest"',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('citat', '"ubuntu-latest"')}`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /ubuntu-latest är inte tillåtet/,
  },
  {
    name: 'avvisad: okänd runner-etikett',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('okänd', 'självhostad-okänd')}`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /okänd eller otillåten runner-etikett/,
  },
  {
    name: 'avvisad: ubuntu-24.04 utanför ci.yml',
    files: { 'ci.yml': CI(ciJob('check', 'ubuntu-24.04')), 'deploy.yml': CI(ciJob('deploy', 'ubuntu-24.04')) },
    status: 1,
    match: /är bara tillåtet i det test-only CI-jobbet \(ci\.yml\)/,
  },
  {
    name: 'avvisad: ubuntu-24.04 i windows-data-dir.yml',
    files: { 'ci.yml': CI(ciJob('check', 'ubuntu-24.04')), 'windows-data-dir.yml': WINDOWS('ubuntu-24.04') },
    status: 1,
    match: /är bara tillåtet i det test-only CI-jobbet \(ci\.yml\)/,
  },
  {
    name: 'avvisad: windows-latest (rörlig etikett) i ci.yml',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}${ciJob('windows', 'windows-latest')}`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /windows-latest är inte tillåtet – använd den fasta etiketten windows-2022/,
  },
  {
    name: 'avvisad: flerradig runs-on-lista med ubuntu-latest',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}  sneak:\n    runs-on:\n      - ubuntu-latest\n    steps:\n      - run: npm run check\n`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /flerradiga listor stöds inte/,
  },
  {
    name: 'avvisad: flerradig runs-on-lista med okända etiketter',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}  sneak:\n    runs-on:\n      - self-hosted\n    steps:\n      - run: npm run check\n`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /flerradiga listor stöds inte/,
  },
  {
    name: 'avvisad: matrix-uttryck i runs-on',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}  sneak:\n    runs-on: \${{ matrix.os }}\n    steps:\n      - run: npm run check\n`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /runner-uttryck \(t\.ex\. matrix\) kan inte verifieras/,
  },
  {
    name: 'avvisad: runner-array',
    files: { 'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}  sneak:\n    runs-on: [self-hosted, linux]\n    steps:\n      - run: npm run check\n`), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /flow-stil stöds inte[\s\S]*runner-arrayer stöds inte/,
  },
  {
    name: 'avvisad: ingen ubuntu-24.04 alls',
    files: { 'ci.yml': CI(ciJob('rift', 'ionrift-2vcpu-ubuntu-2404')) },
    status: 1,
    match: /Ingen workflow kör på ubuntu-24\.04/,
  },

  // ------------------------------------------------- stängda textskanner-bypassar
  {
    name: 'avvisad: flow-stil-jobb med ubuntu-latest',
    files: {
      'ci.yml': `${CI(ciJob('check', 'ubuntu-24.04'))}  sneak: {runs-on: ubuntu-latest, steps: [{run: echo x}]}\n`,
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /flow-stil stöds inte/,
  },
  {
    name: 'avvisad: flow-stil-ankare med runs-on',
    files: {
      'ci.yml': `name: CI\non:\n  push:\npermissions:\n  contents: read\nx: &base {runs-on: ubuntu-latest}\njobs:\n${ciJob('check', 'ubuntu-24.04')}`,
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /ankare och alias/,
  },
  {
    name: 'avvisad: mellanslag före kolon (runs-on : ubuntu-latest)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04').replace('runs-on: ubuntu-24.04', 'runs-on : ubuntu-latest')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /ubuntu-latest är inte tillåtet/,
  },
  {
    name: 'avvisad: skriptblock med runs-on-text tolkas inte som runner',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: __CHECKOUT__\n      - name: visa\n        run: |\n          runs-on: ubuntu-latest\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /run-block med flera rader stöds inte/,
    noMatch: /ubuntu-latest är inte tillåtet|runs-on kunde inte tolkas/,
  },
  {
    name: 'avvisad: dubbel runs-on-nyckel i samma jobb',
    files: {
      'ci.yml': CI('  check:\n    runs-on: ubuntu-24.04\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: __CHECKOUT__\n      - run: npm run check\n'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /nyckeln "runs-on" förekommer flera gånger/,
  },
  {
    name: 'avvisad: runs-on utanför ett jobb',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: __CHECKOUT__\n        runs-on: ubuntu-latest\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /okänd nyckel "runs-on" i ett steg/,
  },
  {
    name: 'avvisad: okänd workflow-fil (IonRift räcker inte)',
    files: { 'ci.yml': CI(ciJob('check', 'ubuntu-24.04')), 'deploy.yml': CI(ciJob('deploy', 'ionrift-auto-ubuntu-2204')) },
    status: 1,
    match: /workflow-filen är inte godkänd/,
  },

  // ------------------------------------------------------ M-2: permissions och env
  {
    name: 'avvisad: workflow utan permissions',
    files: { 'ci.yml': `name: CI\non:\n  push:\njobs:\n${ciJob('check', 'ubuntu-24.04')}`, 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /permissions med contents: read krävs/,
  },
  {
    name: 'avvisad: permissions contents: write',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('contents: read', 'contents: write'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /permissions\.contents måste vara read/,
  },
  {
    name: 'avvisad: extra behörighet utöver contents',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('contents: read', 'contents: read\n  pull-requests: write'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /otillåten behörighet "pull-requests"/,
  },
  {
    name: 'avvisad: jobbnivå-permissions',
    files: {
      'ci.yml': CI(`  check:\n    runs-on: ubuntu-24.04\n    permissions:\n      contents: write\n    steps:\n      - uses: __CHECKOUT__\n      - run: npm run check\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /permissions får bara anges på workflow-nivå/,
  },
  {
    name: 'avvisad: hemlighet i env-värde',
    files: {
      'ci.yml': CI(`  check:\n    runs-on: ubuntu-24.04\n    env:\n      NODE_ENV: \${{ secrets.NODE_ENV }}\n    steps:\n      - uses: __CHECKOUT__\n      - run: npm run check\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /hemligheter \(secrets\/github\.token\) får inte användas/,
  },
  {
    name: 'avvisad: annan miljövariabel än NODE_ENV',
    files: {
      'ci.yml': CI(`  check:\n    runs-on: ubuntu-24.04\n    env:\n      NODE_ENV: test\n      AWS_SECRET_ACCESS_KEY: abc\n    steps:\n      - uses: __CHECKOUT__\n      - run: npm run check\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /otillåten miljövariabel "AWS_SECRET_ACCESS_KEY"/,
  },
  {
    name: 'avvisad: workflow-nivå env',
    files: {
      'ci.yml': `name: CI\non:\n  push:\nenv:\n  NODE_ENV: test\npermissions:\n  contents: read\njobs:\n${ciJob('check', 'ubuntu-24.04')}`,
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /env är bara tillåtet på jobbnivå/,
  },

  // ------------------------------------------------- M-2: actions, kommandon, events
  {
    name: 'avvisad: action utanför allowlist',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: actions/upload-artifact@v4\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte en godkänd action/,
  },
  {
    name: 'avvisad: setup-node med fel node-version',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: __SETUP__\n        with:\n          node-version: 22\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /node-version måste vara "24\.22\.1"/,
  },
  {
    name: 'avvisad: checkout med with',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: __CHECKOUT__\n        with:\n          fetch-depth: 0\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /får inte ha with/,
  },
  {
    name: 'avvisad: with utan uses',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm ci\n        with:\n          command: npm publish\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /with är bara tillåtet tillsammans med uses/,
  },
  {
    name: 'avvisad: otillåtet testkommando (npm publish)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm publish\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte ett godkänt testkommando i ci\.yml/,
  },
  {
    name: 'avvisad: kedjat kommando (npm ci && curl)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm ci && curl https://example.invalid\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte ett godkänt testkommando/,
  },
  {
    name: 'avvisad: uttryck i run-kommando',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm run check ${{ github.event.pull_request.title }}\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /run får inte innehålla uttryck/,
  },
  {
    name: 'avvisad: run-block med flera rader',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: |\n          npm ci\n          npm test\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /run-block med flera rader stöds inte/,
  },
  {
    name: 'avvisad: pull_request_target',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('on:\n  push:', 'on:\n  pull_request_target:'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /pull_request_target är inte tillåtet/,
  },
  {
    name: 'avvisad: otillåtet event (workflow_run)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('on:\n  push:', 'on:\n  workflow_run:'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /eventet "workflow_run" är inte godkänt/,
  },
  {
    name: 'avvisad: återanvändbar workflow (job.uses)',
    files: {
      'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}  reuse:\n    uses: annan/repo/.github/workflows/ci.yml@main\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /återanvändbara workflows \(job\.uses\) är inte godkända/,
  },
  {
    name: 'avvisad: environment (deploy-miljö)',
    files: {
      'ci.yml': CI(`  check:\n    runs-on: ubuntu-24.04\n    environment: production\n    steps:\n      - uses: __CHECKOUT__\n      - run: npm run check\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /miljöer \(environment\) och deploy är inte tillåtna/,
  },
  {
    name: 'avvisad: matrix/strategy',
    files: {
      'ci.yml': CI(`  check:\n    runs-on: ubuntu-24.04\n    strategy:\n      matrix:\n        node:\n          - 24\n    steps:\n      - uses: __CHECKOUT__\n      - run: npm run check\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /matrix\/strategy är inte tillåtet/,
  },
  {
    name: 'avvisad: otillåtet uttryck i concurrency.group',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('permissions:', 'concurrency:\n  group: ci-\${{ github.event.pull_request.title }}\n  cancel-in-progress: true\npermissions:'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /concurrency\.group får bara använda github\.workflow och github\.ref/,
  },
  {
    name: 'avvisad: okänd stegnyckel (shell)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm ci\n        shell: bash\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /okänd nyckel "shell" i ett steg/,
  },

  // ------------------------------------- H3.6.45: adversarial YAML-former
  // Varje form nedan prövas mot GitHub Actions faktiska YAML-tolkning. Där
  // parsern medvetet är strängare än GitHub (t.ex. on som skalär, event-filter
  // och flerradiga värden) är det fail-closed: filen avvisas i stället för att
  // antas vara semantiskt likvärdig. Ingen form får godkännas tyst.
  {
    name: 'godkänd: inline-kommentar och hel radkommentar påverkar inte runner-politiken',
    files: {
      'ci.yml': `# runs-on: ubuntu-latest\n${CI(ciJob('check', 'ubuntu-24.04').replace('    runs-on: ubuntu-24.04', '    runs-on: ubuntu-24.04 # fast etikett, inte ubuntu-latest'))}`,
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 0,
    match: /2 jobb med tillåtna runner-etiketter/,
  },
  {
    name: 'godkänd: citerad nyckel "on" tolkas som on',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('on:', '"on":'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 0,
  },
  {
    name: 'godkänd: kommentar efter ett godkänt testkommando',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: __CHECKOUT__\n      - run: npm run check # verifiering\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 0,
  },
  {
    name: 'avvisad: dubbel top-level-nyckel (permissions två gånger)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('permissions:\n  contents: read', 'permissions:\n  contents: read\npermissions:\n  contents: read'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /förekommer flera gånger/,
  },
  {
    name: 'avvisad: manipulerad indentering (jobb på fel nivå)',
    files: {
      'ci.yml': CI(`${ciJob('check', 'ubuntu-24.04')}   sneak:\n     runs-on: ubuntu-latest\n`),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /oväntad indentering/,
  },
  {
    name: 'avvisad: tabb i indenteringen',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04').replace('    runs-on: ubuntu-24.04', '\truns-on: ubuntu-latest')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /tabbar i indenteringen/,
  },
  {
    name: 'avvisad: flow-mappning för permissions',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('permissions:\n  contents: read', 'permissions: {contents: read}'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /flow-stil stöds inte/,
  },
  {
    name: 'avvisad: alias (*) utanför citattecken',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('permissions:', 'x: *base\npermissions:'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /ankare och alias/,
  },
  {
    name: 'avvisad: YAML-tagg (!!str) på runs-on',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04').replace('    runs-on: ubuntu-24.04', '    runs-on: !!str ubuntu-latest')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /YAML-taggar/,
  },
  {
    name: 'avvisad: folded scalar (>) som runs-on',
    files: {
      'ci.yml': CI('  check:\n    runs-on: >\n      ubuntu-latest\n    steps:\n      - run: npm run check\n'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /flerradiga listor stöds inte/,
  },
  {
    name: 'avvisad: tomt runs-on-värde',
    files: {
      'ci.yml': CI('  check:\n    runs-on:\n    steps:\n      - run: npm run check\n'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /runs-on måste vara en enda fast etikett/,
  },
  {
    name: 'avvisad: null som runner',
    files: { 'ci.yml': CI(ciJob('check', 'null')), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /okänd eller otillåten runner-etikett/,
  },
  {
    name: 'avvisad: boolean som runner',
    files: { 'ci.yml': CI(ciJob('check', 'true')), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /okänd eller otillåten runner-etikett/,
  },
  {
    name: 'avvisad: tal som runner',
    files: { 'ci.yml': CI(ciJob('check', '24')), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /okänd eller otillåten runner-etikett/,
  },
  {
    name: 'avvisad: skiftlägesvariant av den godkända etiketten',
    files: { 'ci.yml': CI(ciJob('check', 'UBUNTU-24.04')), 'windows-data-dir.yml': WINDOWS() },
    status: 1,
    match: /okänd eller otillåten runner-etikett/,
  },
  {
    name: 'avvisad: citerad nyckel "runs-on" med ubuntu-latest',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04').replace('    runs-on: ubuntu-24.04', '    "runs-on": ubuntu-latest')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /ubuntu-latest är inte tillåtet/,
  },
  {
    name: 'avvisad: nyckel och värde utan mellanslag efter kolon',
    files: {
      'ci.yml': CI('  check:\n    runs-on:ubuntu-latest\n    steps:\n      - run: npm run check\n'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /nyckel: värde/,
  },
  {
    name: 'avvisad: YAML-escape i nyckelnamnet tolkas inte (fail-closed)',
    files: {
      'ci.yml': CI('  check:\n    runs-on: ubuntu-24.04\n    "run\\u0073-on": ubuntu-latest\n    steps:\n      - run: npm run check\n'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /okänd nyckel/,
  },
  {
    name: 'avvisad: on som skalär (giltig YAML men utan strukturerade events)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('on:\n  push:', 'on: push'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /on måste listas som en blockmappning/,
  },
  {
    name: 'avvisad: event-filter (push.branches)',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')).replace('on:\n  push:', 'on:\n  push:\n    branches:\n      - main'),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /filter under "push" stöds inte/,
  },
  {
    name: 'avvisad: okänd top-level-nyckel',
    files: {
      'ci.yml': `${CI(ciJob('check', 'ubuntu-24.04'))}foo: bar\n`,
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /okänd nyckel "foo" i workflowen/,
  },
  {
    name: 'avvisad: uttryck i uses',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: ${{ github.action_path }}\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte en godkänd action/,
  },
  {
    name: 'avvisad: github.token i run',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: echo ${{ github.token }}\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /hemligheter \(secrets\/github\.token\) får inte användas/,
  },
  {
    name: 'avvisad: kommandokedja med semikolon',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm ci; npm publish\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte ett godkänt testkommando/,
  },
  {
    name: 'avvisad: dold fortsättningsrad under run',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm ci\n        npm publish\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /nyckel: värde|oväntad indentering/,
  },
  {
    name: 'avvisad: icke-brytande mellanslag i run normaliseras inte',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - run: npm run check\u00a0\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte ett godkänt testkommando/,
  },

  // ------------------------------- H3.6.54: endast fullständiga SHA accepteras
  {
    name: 'avvisad: gammal tagg actions/checkout@v4',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: actions/checkout@v4\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /måste pinnas till fullständig commit-SHA/,
  },
  {
    name: 'avvisad: gammal tagg actions/setup-node@v4',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: actions/setup-node@v4\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /måste pinnas till fullständig commit-SHA/,
  },
  {
    name: 'avvisad: kort SHA',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: actions/checkout@11d5960\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /måste pinnas till fullständig commit-SHA/,
  },
  {
    name: 'avvisad: gren som ref',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: actions/checkout@main\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /måste pinnas till fullständig commit-SHA/,
  },
  {
    name: 'avvisad: okänt repository med känd SHA',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: evil/checkout@11d5960a326750d5838078e36cf38b85af677262\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /inte en godkänd action/,
  },
  {
    name: 'avvisad: fel SHA i rätt repository',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04', '      - uses: actions/checkout@0000000000000000000000000000000000000000\n')),
      'windows-data-dir.yml': WINDOWS(),
    },
    status: 1,
    match: /måste pinnas till fullständig commit-SHA/,
  },
  {
    name: 'avvisad: samma action pinnad till olika SHA i två filer',
    files: {
      'ci.yml': CI(ciJob('check', 'ubuntu-24.04')),
      'windows-data-dir.yml': WINDOWS().replace('__CHECKOUT__', 'actions/checkout@0000000000000000000000000000000000000000'),
    },
    status: 1,
    match: /olika SHA/,
  },
];

try {
  for (const testCase of cases) {
    const run = runValidator(testCase.files);
    const output = `${run.stdout}\n${run.stderr}`;
    const ok = run.status === testCase.status
      && (!testCase.match || testCase.match.test(output))
      && (!testCase.noMatch || !testCase.noMatch.test(output));
    check(testCase.name, ok, `status ${run.status}:\n${output.trim().split('\n').slice(0, 6).join('\n')}`);
  }
} finally {
  for (const dir of roots) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
}

process.exit(summary() === 0 ? 0 : 1);
