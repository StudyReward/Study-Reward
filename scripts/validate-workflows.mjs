#!/usr/bin/env node
// Kontrollerar runner-politiken och CI-säkerhetspolicyn i .github/workflows.
//
// Filen läser workflowfilerna med en strikt YAML-subset-parser (blockmappningar,
// blocklistor, skalärer och block-skalärer). Allt annat – flow-mappningar,
// runner-arrayer, ankare/alias, taggar, merge-nycklar, tabbar och dubbla
// nycklar – avvisas uttryckligen i stället för att hoppas över. Det finns
// ingen YAML-parser bland projektets beroenden, och ingen ny dependency införs:
// en egen, medvetet smal parser som fäller allt den inte förstår är säkrare än
// en textskanner som kan missa en giltig men ovanlig form.
//
// Runner-politik:
//   - ubuntu-24.04 är tillåtet endast i ci.yml (test-only, efemär hosted runner)
//   - macos-14 är tillåtet endast i ci.yml (macOS-filsystem och SQLite)
//   - windows-2022 är tillåtet endast i windows-data-dir.yml
//   - IonRift-etiketter (self-hosted) är tillåtna i ci.yml
//   - ubuntu-latest, windows-latest, macos-latest och okända etiketter avvisas:
//     en rörlig "latest"-etikett kan byta OS-version utan att någon väljer det
//   - endast ci.yml och windows-data-dir.yml får finnas som workflows
//
// CI-säkerhetspolicy (M-2), samma för båda filerna:
//   - permissions: contents: read på workflow-nivå, inga jobbnivå-permissions
//   - inga hemligheter (secrets/github.token) och inga uttryck i run/with/env
//   - bara actions/checkout och actions/setup-node, pinnade till verifierade
//     fullständiga commit-SHA (inte taggar, grenar eller kort SHA), med givna
//     with-värden
//   - bara explicit godkända testkommandon, ett per steg
//   - inga job.uses, miljöer, matrix, if-villkor eller andra okända nycklar
//   - inga pull_request_target eller andra otillåtna events
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const workflowDir = path.join(root, '.github', 'workflows');

const PINNED_UBUNTU = 'ubuntu-24.04';
const PINNED_MACOS = 'macos-14';
const PINNED_WINDOWS = 'windows-2022';
const GITHUB_UBUNTU_LATEST = 'ubuntu-latest';
const GITHUB_WINDOWS_LATEST = 'windows-latest';
const GITHUB_MACOS_LATEST = 'macos-latest';
const IONRIFT = /^ionrift-(\d+vcpu|auto)-ubuntu-(2404|2204)$/;
// H3.6.97: exakt Node-version i stället för bara huvudversionen. En ny 24.x
// som ändrar ett API eller en inbyggd modul ska vara ett medvetet byte.
const PINNED_NODE_VERSION = '24.22.1';

const APPROVED_WORKFLOWS = new Set(['ci.yml', 'windows-data-dir.yml']);
const ALLOWED_TOP_KEYS = new Set(['name', 'on', 'permissions', 'concurrency', 'jobs']);
const ALLOWED_JOB_KEYS = new Set(['name', 'runs-on', 'env', 'steps']);
const ALLOWED_STEP_KEYS = new Set(['name', 'uses', 'with', 'run']);
const ALLOWED_EVENTS = new Set(['push', 'pull_request', 'workflow_dispatch']);
// Endast dessa två actions. `ref` är en verifierad release-commit i respektive
// officiella repository (GitHub API: commits/<tag>), inte en rörlig tagg.
//   actions/checkout v4.4.0  – https://github.com/actions/checkout/releases/tag/v4.4.0
//   actions/setup-node v4.4.0 – https://github.com/actions/setup-node/releases/tag/v4.4.0
// En ny pin måste läggas till här medvetet och verifieras på nytt.
const APPROVED_ACTIONS = new Map([
  ['actions/checkout', { ref: '11d5960a326750d5838078e36cf38b85af677262', version: 'v4.4.0' }],
  ['actions/setup-node', { ref: '49933ea5288caeca8642d1e84afbd3f7d6820020', version: 'v4.4.0' }],
]);
const splitAction = (action) => {
  const at = action.lastIndexOf('@');
  return at === -1 ? { repo: action, ref: '' } : { repo: action.slice(0, at), ref: action.slice(at + 1) };
};
// repository -> första pin; används för att avvisa olika SHA för samma action.
const actionPins = new Map();
const ALLOWED_CONCURRENCY_EXPRESSIONS = new Set(['github.workflow', 'github.ref']);
const ALLOWED_RUN_COMMANDS = new Map([
  // H3.6.98: typkontrollen körs även på Linux, inte bara i macOS-jobbet.
  // H3.6.99 (LOW-12): sårbarhetskontrollen i CI är explicit godkänd.
  ['ci.yml', new Set([
    'npm ci', 'npm run check', 'npm run typecheck', 'npm test',
    // H3.7.03: moderate räcker som tröskel i båda stegen.
    'npm audit --audit-level=moderate',
    'npm audit --omit=dev --audit-level=moderate',
  ])],
  ['windows-data-dir.yml', new Set([
    'npm ci',
    'node tests/security/win32-path-guard.test.mjs',
    'node tests/security/data-dir-toctou.test.mjs',
    'node tests/security/data-dir-guard.test.mjs',
  ])],
  // macOS-jobbet i ci.yml kör typkontrollen och de två plattformsoberoende
  // testerna för datakatalog och SQLite-schema. Inga andra kommandon tillåts.
  ['ci.yml#macos', new Set([
    'npm ci',
    'npm run typecheck',
    'node tests/security/data-dir-guard.test.mjs',
    'node tests/security/schema-order.test.mjs',
  ])],
]);

// Förklaringar för nycklar som annars bara skulle bli "okänd nyckel".
const REJECTED_KEY_REASONS = new Map([
  ['permissions', 'permissions får bara anges på workflow-nivå som contents: read'],
  ['uses', 'återanvändbara workflows (job.uses) är inte godkända'],
  ['strategy', 'matrix/strategy är inte tillåtet i CI'],
  ['if', 'if-villkor är inte tillåtna i CI'],
  ['environment', 'miljöer (environment) och deploy är inte tillåtna i CI'],
  ['secrets', 'hemligheter får inte användas i CI'],
  ['container', 'containrar är inte tillåtna i CI'],
  ['services', 'tjänster är inte tillåtna i CI'],
  ['defaults', 'defaults är inte tillåtna i CI'],
  ['timeout-minutes', 'timeout-minutes är inte tillåtet i CI'],
  ['continue-on-error', 'continue-on-error är inte tillåtet i CI'],
  ['outputs', 'outputs är inte tillåtna i CI'],
  ['env', 'env är bara tillåtet på jobbnivå som NODE_ENV: test'],
]);

const errors = [];
const accepted = [];

// ------------------------------------------------------------------ YAML-subset

class UnsupportedYaml extends Error {}

const unquote = (text) => {
  // Bara vanliga mellanslag och tabbar. Unicode-whitespace (t.ex. NBSP) är
  // innehåll i YAML 1.2 och får inte normaliseras bort: då kunde en nyckel som
  // GitHub aldrig tolkar som "runs-on" godkännas här.
  const trimmed = text.replace(/^[ \t]+/, '').replace(/[ \t]+$/, '');
  if (trimmed.length >= 2 && ((trimmed.startsWith('"') && trimmed.endsWith('"'))
    || (trimmed.startsWith("'") && trimmed.endsWith("'")))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
};

/** Tar bort en kommentar utanför citattecken. */
function stripComment(text) {
  let quote = null;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quote) {
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === '#' && (i === 0 || /\s/.test(text[i - 1]))) return text.slice(0, i);
  }
  return text;
}

/** Delar "nyckel: värde" vid det första kolon som följs av blanksteg eller radslut. */
function splitKeyValue(text) {
  let quote = null;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quote) {
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === ':' && (i + 1 === text.length || text[i + 1] === ' ')) {
      const value = text.slice(i + 1).replace(/^[ \t]+/, '').replace(/[ \t]+$/, '');
      return { key: unquote(text.slice(0, i)), value };
    }
  }
  return null;
}

/**
 * Parsar en strikt YAML-subset och returnerar en nod eller null. Varje konstruktion
 * som inte stöds blir ett fel – aldrig en tyst överhoppning.
 */
function parseDocument(text, file, outErrors) {
  const rawLines = text.split('\n');
  const tokens = [];
  const blockLineNos = new Set();
  const runsOnLines = new Set();
  let position = 0;

  for (let index = 0; index < rawLines.length; index += 1) {
    const raw = rawLines[index].replace(/\r$/, '');
    if (/^\s*$/.test(raw)) continue;
    const indent = /^ */.exec(raw)[0].length;
    if (raw[indent] === '\t') {
      throw new UnsupportedYaml(`${file}:${index + 1}: tabbar i indenteringen stöds inte.`);
    }
    const content = stripComment(raw.slice(indent)).replace(/[ \t]+$/, '');
    if (content === '') continue;
    tokens.push({ indent, content, lineNo: index + 1 });
  }

  const where = (token) => `${file}:${token.lineNo}`;

  function parseValue(valueText, token, indent) {
    if (/^[|>][+-]?\d*$/.test(valueText)) {
      let blockText = '';
      while (position < tokens.length && tokens[position].indent > indent) {
        blockLineNos.add(tokens[position].lineNo);
        blockText += `${tokens[position].content}\n`;
        position += 1;
      }
      return { kind: 'block', text: blockText, line: token.lineNo };
    }
    if (/^[{[]/.test(valueText)) {
      throw new UnsupportedYaml(`${where(token)}: flow-stil stöds inte – runner-arrayer stöds inte och flow-mappningar avvisas. Skriv jobb och runs-on som block.`);
    }
    if (/^[&*]/.test(valueText)) {
      throw new UnsupportedYaml(`${where(token)}: ankare och alias (&/*) stöds inte i CI-workflows.`);
    }
    if (valueText.startsWith('!!')) {
      throw new UnsupportedYaml(`${where(token)}: YAML-taggar (!!) stöds inte i CI-workflows.`);
    }
    if (valueText.includes('${{') && valueText.includes('\n')) {
      throw new UnsupportedYaml(`${where(token)}: uttryck över flera rader stöds inte.`);
    }
    return { kind: 'scalar', value: unquote(valueText), line: token.lineNo };
  }

  function parseMapping(indent, initial) {
    const node = { kind: 'map', entries: [], line: initial ? initial.lineNo : tokens[position].lineNo };
    const seen = new Map();

    const consume = (token) => {
      const entry = splitKeyValue(token.content);
      if (!entry) {
        throw new UnsupportedYaml(`${where(token)}: raden är inte en "nyckel: värde"-post.`);
      }
      const key = entry.key;
      if (key === '') throw new UnsupportedYaml(`${where(token)}: tom nyckel.`);
      if (seen.has(key)) {
        throw new UnsupportedYaml(`${where(token)}: nyckeln "${key}" förekommer flera gånger (först på rad ${seen.get(key)}).`);
      }
      seen.set(key, token.lineNo);
      if (key === 'runs-on') runsOnLines.add(token.lineNo);

      if (entry.value === '') {
        if (position < tokens.length && tokens[position].indent > indent) {
          const childIndent = tokens[position].indent;
          node.entries.push({ key, node: parseBlock(childIndent), line: token.lineNo });
        } else {
          node.entries.push({ key, node: { kind: 'null', line: token.lineNo }, line: token.lineNo });
        }
        return;
      }
      node.entries.push({ key, node: parseValue(entry.value, token, indent), line: token.lineNo });
    };

    if (initial) consume(initial);
    while (position < tokens.length && tokens[position].indent === indent) {
      const token = tokens[position];
      if (token.content === '-' || token.content.startsWith('- ')) {
        throw new UnsupportedYaml(`${where(token)}: listpost utanför en lista.`);
      }
      position += 1;
      consume(token);
    }
    if (position < tokens.length && tokens[position].indent > indent) {
      throw new UnsupportedYaml(`${where(tokens[position])}: oväntad indentering.`);
    }
    return node;
  }

  function parseSequence(indent) {
    const node = { kind: 'seq', items: [], line: tokens[position].lineNo };
    while (position < tokens.length && tokens[position].indent === indent) {
      const token = tokens[position];
      if (!(token.content === '-' || token.content.startsWith('- '))) break;
      position += 1;
      // Bara mellanslag och tabbar efter "-". Ett Unicode-mellanslag (NBSP)
      // är innehåll i YAML 1.2 och får inte tystas bort av trim().
      const rest = token.content.slice(1).replace(/^[ \t]+/, '').replace(/[ \t]+$/, '');
      if (rest === '') {
        if (position < tokens.length && tokens[position].indent > indent) {
          node.items.push(parseBlock(tokens[position].indent));
        } else {
          node.items.push({ kind: 'null', line: token.lineNo });
        }
        continue;
      }
      const entry = splitKeyValue(rest);
      if (entry) {
        // " - nyckel: värde" är början på en mappning på indragningen efter "- ".
        node.items.push(parseMapping(indent + 2, { content: rest, lineNo: token.lineNo }));
      } else {
        node.items.push(parseValue(rest, token, indent));
      }
    }
    return node;
  }

  function parseBlock(indent) {
    const token = tokens[position];
    if (token.content === '-' || token.content.startsWith('- ')) return parseSequence(indent);
    return parseMapping(indent);
  }

  const document = parseBlock(tokens[0].indent === 0 ? 0 : tokens[0].indent);

  // Varje förekomst av runs-on utanför block-skalärer måste ha tolkats som en
  // nyckel. Annars avvisas filen: ingen runner-konfiguration får slinka igenom.
  for (const token of tokens) {
    if (blockLineNos.has(token.lineNo)) continue;
    if (!/\bruns-on\b/.test(token.content)) continue;
    if (!runsOnLines.has(token.lineNo)) {
      outErrors.push(`${where(token)}: runs-on kunde inte tolkas som en nyckel – okänt eller otillåtet format.`);
    }
  }
  return document;
}

// ------------------------------------------------------------------- CI-policy

const get = (node, key) => (node && node.kind === 'map'
  ? node.entries.find((entry) => entry.key === key)?.node
  : undefined);
const scalarText = (node) => (node && node.kind === 'scalar' ? node.value : null);

function checkAllowedKeys(file, scope, node, allowed, outErrors) {
  for (const entry of node.entries) {
    if (allowed.has(entry.key)) continue;
    const reason = REJECTED_KEY_REASONS.get(entry.key);
    outErrors.push(`${file}:${entry.line}: ${reason ?? `okänd nyckel "${entry.key}" i ${scope}`}.`);
  }
}

function checkNoExpression(file, where, value, outErrors, what) {
  if (typeof value === 'string' && value.includes('${{')) {
    outErrors.push(`${file}:${where}: ${what} får inte innehålla uttryck (\${{ … }}).`);
  }
}

function validateRunner(file, where, value, outAccepted, outErrors) {
  if (value.includes('${{')) {
    outErrors.push(`${file}:${where}: runner-uttryck (t.ex. matrix) kan inte verifieras statiskt – ange en fast etikett.`);
    return;
  }
  if (value === GITHUB_UBUNTU_LATEST) {
    outErrors.push(`${file}:${where}: ubuntu-latest är inte tillåtet – använd den fasta etiketten ${PINNED_UBUNTU} i ci.yml eller en IonRift-etikett.`);
    return;
  }
  if (value === GITHUB_WINDOWS_LATEST) {
    outErrors.push(`${file}:${where}: windows-latest är inte tillåtet – använd den fasta etiketten ${PINNED_WINDOWS} i windows-data-dir.yml.`);
    return;
  }
  if (value === GITHUB_MACOS_LATEST) {
    outErrors.push(`${file}:${where}: macos-latest är inte tillåtet – använd den fasta etiketten ${PINNED_MACOS} i ci.yml.`);
    return;
  }
  if (value === PINNED_UBUNTU) {
    if (file !== 'ci.yml') {
      outErrors.push(`${file}:${where}: ${PINNED_UBUNTU} är bara tillåtet i det test-only CI-jobbet (ci.yml), inte i ${file}.`);
      return;
    }
    outAccepted.push(`${file}:${where} ${value} (test-only CI)`);
    return;
  }
  if (value === PINNED_MACOS) {
    if (file !== 'ci.yml') {
      outErrors.push(`${file}:${where}: ${PINNED_MACOS} är bara tillåtet i ci.yml (macOS-filsystem och SQLite), inte i ${file}.`);
      return;
    }
    outAccepted.push(`${file}:${where} ${value} (macOS-filsystem och SQLite)`);
    return;
  }
  if (value === PINNED_WINDOWS) {
    if (file !== 'windows-data-dir.yml') {
      outErrors.push(`${file}:${where}: ${PINNED_WINDOWS} är bara tillåtet i windows-data-dir.yml, inte i ${file}.`);
      return;
    }
    outAccepted.push(`${file}:${where} ${value} (Windows-filsystemstest)`);
    return;
  }
  if (IONRIFT.test(value)) {
    if (file !== 'ci.yml') {
      outErrors.push(`${file}:${where}: ${value} är en IonRift-etikett och är bara tillåten i ci.yml.`);
      return;
    }
    outAccepted.push(`${file}:${where} ${value} (self-hosted alternativ)`);
    return;
  }
  outErrors.push(`${file}:${where}: ${value} är en okänd eller otillåten runner-etikett.`);
}

function validateConcurrencyGroup(file, where, value, outErrors) {
  if (typeof value !== 'string') {
    outErrors.push(`${file}:${where}: concurrency.group måste vara en sträng.`);
    return;
  }
  const rest = value.replace(/\$\{\{([^}]*)\}\}/g, (match, inner) => {
    if (!ALLOWED_CONCURRENCY_EXPRESSIONS.has(inner.trim())) {
      outErrors.push(`${file}:${where}: concurrency.group får bara använda github.workflow och github.ref, inte "${inner.trim()}".`);
    }
    return '';
  });
  if (rest.includes('${{') || rest.includes('}}')) {
    outErrors.push(`${file}:${where}: concurrency.group innehåller ett otillåtet uttryck.`);
  }
}

function validateStep(file, step, outErrors, allowedCommands = null) {
  if (!step || step.kind !== 'map') {
    outErrors.push(`${file}: ett steg måste vara en mappning.`);
    return;
  }
  checkAllowedKeys(file, 'ett steg', step, ALLOWED_STEP_KEYS, outErrors);

  const uses = get(step, 'uses');
  const run = get(step, 'run');
  const where = step.line;

  if (uses && run) {
    outErrors.push(`${file}:${where}: ett steg får inte ha både uses och run.`);
    return;
  }
  if (!uses && !run) {
    outErrors.push(`${file}:${where}: steget saknar uses eller run.`);
    return;
  }

  if (uses) {
    const action = scalarText(uses) ?? '';
    const { repo, ref } = splitAction(action);
    const approved = APPROVED_ACTIONS.get(repo);
    if (!approved) {
      outErrors.push(`${file}:${where}: "${action}" är inte en godkänd action (endast ${[...APPROVED_ACTIONS]
        .map(([name, pin]) => `${name}@${pin.ref} # ${pin.version}`).join(', ')}).`);
      return;
    }
    // Samma action måste ha samma pin i alla workflow-filer. Kontrollen sparar
    // även en felaktig pin, så att en avvikelse mellan filerna rapporteras
    // uttryckligen i stället för att bara bli "inte godkänd".
    const seen = actionPins.get(repo);
    if (seen && seen.ref !== ref) {
      outErrors.push(`${file}:${where}: ${repo} är pinnad till olika SHA (${seen.ref} i ${seen.file}:${seen.line} och ${ref || '(tom)'}); samma action måste ha samma fullständiga commit-SHA i alla workflows.`);
    } else if (!seen) {
      actionPins.set(repo, { ref, file, line: where });
    }
    if (ref !== approved.ref) {
      outErrors.push(`${file}:${where}: ${repo} måste pinnas till fullständig commit-SHA ${approved.ref} (${approved.version}), inte "${ref || '(tom)'}". Taggar, grenar och kort SHA accepteras inte.`);
      return;
    }
    const withNode = get(step, 'with');
    if (!withNode) return;
    if (withNode.kind !== 'map') {
      outErrors.push(`${file}:${where}: with måste vara en mappning.`);
      return;
    }
    if (repo === 'actions/checkout') {
      outErrors.push(`${file}:${where}: ${action} får inte ha with i CI.`);
      return;
    }
    const allowedWith = new Map([['node-version', PINNED_NODE_VERSION], ['cache', 'npm']]);
    for (const entry of withNode.entries) {
      if (!allowedWith.has(entry.key)) {
        outErrors.push(`${file}:${where}: otillåten with-nyckel "${entry.key}".`);
        continue;
      }
      const value = scalarText(entry.node) ?? '';
      if (value !== allowedWith.get(entry.key)) {
        outErrors.push(`${file}:${where}: ${entry.key} måste vara "${allowedWith.get(entry.key)}", inte "${value}".`);
      }
    }
    return;
  }

  if (get(step, 'with')) {
    outErrors.push(`${file}:${where}: with är bara tillåtet tillsammans med uses.`);
  }

  if (run.kind === 'block') {
    outErrors.push(`${file}:${where}: run-block med flera rader stöds inte – använd ett explicit, godkänt testkommando.`);
    return;
  }
  const command = scalarText(run) ?? '';
  checkNoExpression(file, where, command, outErrors, 'run');
  const allowed = allowedCommands ?? ALLOWED_RUN_COMMANDS.get(file) ?? new Set();
  if (!allowed.has(command)) {
    outErrors.push(`${file}:${where}: "${command}" är inte ett godkänt testkommando i ${file}.`);
  }
}

function validateJob(file, jobId, job, outAccepted, outErrors) {
  if (!job || job.kind !== 'map') {
    outErrors.push(`${file}: jobbet "${jobId}" måste vara en mappning.`);
    return;
  }
  checkAllowedKeys(file, `jobbet "${jobId}"`, job, ALLOWED_JOB_KEYS, outErrors);

  const name = get(job, 'name');
  if (name && name.kind !== 'scalar') outErrors.push(`${file}:${name.line}: jobbets name måste vara en sträng.`);

  const runsOn = get(job, 'runs-on');
  if (!runsOn) {
    outErrors.push(`${file}: jobbet "${jobId}" saknar runs-on.`);
  } else if (runsOn.kind === 'block') {
    outErrors.push(`${file}:${runsOn.line}: flerradiga listor stöds inte för runs-on – ange en fast etikett.`);
  } else if (runsOn.kind !== 'scalar') {
    outErrors.push(`${file}:${runsOn.line}: runs-on måste vara en enda fast etikett; flerradiga listor stöds inte.`);
  } else {
    validateRunner(file, runsOn.line, runsOn.value, outAccepted, outErrors);
  }

  const env = get(job, 'env');
  if (env) {
    if (env.kind !== 'map') {
      outErrors.push(`${file}:${env.line}: env måste vara en mappning.`);
    } else {
      for (const entry of env.entries) {
        if (entry.key !== 'NODE_ENV') {
          outErrors.push(`${file}:${entry.line}: otillåten miljövariabel "${entry.key}" – endast NODE_ENV: test är tillåtet.`);
          continue;
        }
        const value = scalarText(entry.node) ?? '';
        checkNoExpression(file, entry.line, value, outErrors, 'env-värdet');
        if (value !== 'test') {
          outErrors.push(`${file}:${entry.line}: NODE_ENV måste vara "test".`);
        }
      }
    }
  }

  const steps = get(job, 'steps');
  if (!steps || steps.kind !== 'seq' || steps.items.length === 0) {
    outErrors.push(`${file}: jobbet "${jobId}" måste ha en icke-tom steps-lista.`);
    return;
  }
  // Ett jobb kan ha en egen, snävare kommandolista (ci.yml#macos). Den ersätter
  // filens lista helt; ett jobb utan egen lista använder filens.
  const jobCommands = ALLOWED_RUN_COMMANDS.get(`${file}#${jobId}`) ?? null;
  for (const step of steps.items) validateStep(file, step, outErrors, jobCommands);
}

function validateWorkflow(file, document, outAccepted, outErrors) {
  if (!document || document.kind !== 'map') {
    outErrors.push(`${file}: workflow-filen måste vara en mappning.`);
    return;
  }
  checkAllowedKeys(file, 'workflowen', document, ALLOWED_TOP_KEYS, outErrors);

  const name = get(document, 'name');
  if (name && name.kind !== 'scalar') outErrors.push(`${file}:${name.line}: name måste vara en sträng.`);

  const on = get(document, 'on');
  if (!on) {
    outErrors.push(`${file}: workflowen saknar on.`);
  } else if (on.kind !== 'map') {
    outErrors.push(`${file}:${on.line}: on måste listas som en blockmappning med godkända events.`);
  } else {
    for (const entry of on.entries) {
      if (entry.key === 'pull_request_target') {
        outErrors.push(`${file}:${entry.line}: pull_request_target är inte tillåtet – det ger hemligheter till fork-kod.`);
        continue;
      }
      if (!ALLOWED_EVENTS.has(entry.key)) {
        outErrors.push(`${file}:${entry.line}: eventet "${entry.key}" är inte godkänt.`);
        continue;
      }
      if (entry.node.kind !== 'null') {
        outErrors.push(`${file}:${entry.line}: filter under "${entry.key}" stöds inte i CI.`);
      }
    }
  }

  const permissions = get(document, 'permissions');
  if (!permissions) {
    outErrors.push(`${file}: workflow-nivå permissions med contents: read krävs.`);
  } else if (permissions.kind !== 'map') {
    outErrors.push(`${file}:${permissions.line}: permissions måste vara en blockmappning med bara contents: read.`);
  } else {
    for (const entry of permissions.entries) {
      if (entry.key !== 'contents') {
        outErrors.push(`${file}:${entry.line}: otillåten behörighet "${entry.key}" – bara contents: read är tillåtet.`);
      }
    }
    const contents = get(permissions, 'contents');
    if (!contents || scalarText(contents) !== 'read') {
      outErrors.push(`${file}: permissions.contents måste vara read.`);
    }
  }

  const concurrency = get(document, 'concurrency');
  if (concurrency) {
    if (concurrency.kind !== 'map') {
      outErrors.push(`${file}:${concurrency.line}: concurrency måste vara en mappning.`);
    } else {
      for (const entry of concurrency.entries) {
        if (!['group', 'cancel-in-progress'].includes(entry.key)) {
          outErrors.push(`${file}:${entry.line}: otillåten concurrency-nyckel "${entry.key}".`);
          continue;
        }
        if (entry.key === 'group') validateConcurrencyGroup(file, entry.line, scalarText(entry.node), outErrors);
        if (entry.key === 'cancel-in-progress' && !['true', 'false'].includes(scalarText(entry.node))) {
          outErrors.push(`${file}:${entry.line}: cancel-in-progress måste vara true eller false.`);
        }
      }
    }
  }

  const jobs = get(document, 'jobs');
  if (!jobs || jobs.kind !== 'map' || jobs.entries.length === 0) {
    outErrors.push(`${file}: jobs måste vara en icke-tom mappning.`);
    return;
  }
  for (const entry of jobs.entries) validateJob(file, entry.key, entry.node, outAccepted, outErrors);
}

// ------------------------------------------------------------------------ main

const files = fs.existsSync(workflowDir)
  ? fs.readdirSync(workflowDir).filter((name) => /\.ya?ml$/.test(name)).sort()
  : [];

if (files.length === 0) errors.push('Inga workflow-filer hittades i .github/workflows.');

for (const file of files) {
  const text = fs.readFileSync(path.join(workflowDir, file), 'utf8');
  if (!APPROVED_WORKFLOWS.has(file)) {
    errors.push(`${file}: workflow-filen är inte godkänd; endast ci.yml och windows-data-dir.yml får köras.`);
  }
  if (/\bsecrets\s*\./.test(text) || /\bgithub\.token\b/.test(text)) {
    errors.push(`${file}: hemligheter (secrets/github.token) får inte användas i CI.`);
  }
  let document = null;
  try {
    document = parseDocument(text, file, errors);
  } catch (error) {
    if (!(error instanceof UnsupportedYaml)) throw error;
    errors.push(error.message);
  }
  if (document) validateWorkflow(file, document, accepted, errors);
}

if (errors.length === 0 && !accepted.some((entry) => entry.includes(PINNED_UBUNTU))) {
  errors.push(`Ingen workflow kör på ${PINNED_UBUNTU}; CI-jobbet i ci.yml måste använda den fasta etiketten.`);
}

if (errors.length > 0) {
  console.error('Workflow-kontrollen misslyckades:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Workflow-kontrollen är godkänd: ${accepted.length} jobb med tillåtna runner-etiketter.`);
for (const entry of accepted) console.log(`  ${entry}`);
