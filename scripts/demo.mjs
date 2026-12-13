#!/usr/bin/env node
// Säker demolauncher för StudyReward.
//
// Kör en lokal demoserver mot en helt ny, tillfällig datakatalog under
// os.tmpdir(). Produktionskatalogen ./data används aldrig, inga riktiga
// hemligheter följer med och inga externa tjänster (Stripe, e-post, AI, Svix)
// kan kontaktas. Allt som skapas i demon – konton, poäng, ordrar – ligger i
// den tillfälliga katalogen och raderas när demon stängs.
//
//   npm run demo                 # port 3000 om den är ledig
//   node scripts/demo.mjs --port 4100
//
// Avsluta med Ctrl+C. Servern stängs då kontrollerat (SIGTERM) och katalogen
// tas bort. Fungerar på Windows, macOS och Linux.
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERVER_ENTRY = path.join(ROOT, 'server', 'index.mjs');
const REPO_DATA_DIR = path.join(ROOT, 'data');

// Variabler som bara finns för att operativsystemet och Node ska fungera.
// Allt annat – särskilt nycklar och hemligheter – följer aldrig med in i demon.
const OS_ENV_ALLOWLIST = [
  'PATH', 'Path', 'PATHEXT', 'SystemRoot', 'SYSTEMROOT', 'windir', 'WINDIR',
  'ComSpec', 'COMSPEC', 'TEMP', 'TMP', 'TMPDIR', 'HOME', 'USERPROFILE',
  'APPDATA', 'LOCALAPPDATA', 'PROGRAMDATA', 'PROGRAMFILES',
  'NUMBER_OF_PROCESSORS', 'PROCESSOR_ARCHITECTURE', 'OS', 'LANG', 'LC_ALL',
  'LC_CTYPE', 'TZ', 'SHELL', 'USER', 'USERNAME', 'LOGNAME',
];

const USAGE = `StudyReward demo – lokal, isolerad demo

  npm run demo                    startar på port 3000 om den är ledig
  node scripts/demo.mjs --port N  startar på port N
  node scripts/demo.mjs --help    visar den här texten

Demons datakatalog skapas under operativsystemets temporära katalog och tas
bort när demon stängs (Ctrl+C). Produktionsdata används aldrig.`;

/** Sant när katalogen ligger strikt under basen (båda absoluta och upplösta). */
export function isInside(base, target) {
  const relative = path.relative(base, target);
  return Boolean(relative) && !relative.startsWith('..') && !path.isAbsolute(relative);
}

/**
 * Miljön som demoservern får. Byggs från en vitlista med OS-variabler, så att
 * inga nycklar, tokens eller produktionsvärden kan ärvas av misstag.
 *
 * @param {{ dataDir: string, port: number, base?: NodeJS.ProcessEnv }} options
 */
export function buildDemoEnv({ dataDir, port, base = process.env }) {
  /** @type {Record<string, string>} */
  const env = {};
  for (const key of OS_ENV_ALLOWLIST) {
    const value = base[key];
    if (typeof value === 'string' && value) env[key] = value;
  }
  Object.assign(env, {
    // Utvecklingsläge: produktionskontrollerna gäller inte, men alla
    // produktionsskydd (t.ex. betalningar) sätts ändå uttryckligen nedan.
    NODE_ENV: 'development',
    PORT: String(port),
    // Bara loopback: demon är aldrig nåbar från nätverket.
    HOST: '127.0.0.1',
    DATA_DIR: dataDir,
    // Ingen Secure-cookie krävs över http://127.0.0.1.
    COOKIE_SECURE: '0',
    COOKIE_SAMESITE: 'lax',
    // Betalningar är alltid avstängda i demon.
    PAYMENTS_ENABLED: '0',
    PAYMENT_RECONCILIATION: 'off',
    STRIPE_SECRET_KEY: '',
    STRIPE_WEBHOOK_SECRET: '',
    // Ingen e-post: utskick är avstängt och verifiering krävs inte.
    RESEND_API_KEY: '',
    MAIL_FROM: '',
    REQUIRE_EMAIL_VERIFICATION: '0',
    APP_ORIGIN: '',
    APP_ORIGINS: '',
    // Utgående webhooks av.
    SVIX_API_KEY: '',
    // AI: leverantören är vald men saknar nyckel, så AI-coachen svarar
    // "inte konfigurerad" utan att kontakta någon tjänst.
    AI_PROVIDER: 'groq',
    GROQ_API_KEY: '',
    OPENAI_API_KEY: '',
    POLLINATIONS_MODEL: '',
    AI_BASE_URL: '',
    // Egen outbox-identitet, så demon aldrig delar lease med en annan process.
    HOSTNAME: 'studyreward-demo',
    // Testbara gränser av i demon (bara utvecklingsläge läser flaggan).
    RATE_LIMIT_DISABLED: '',
  });
  return env;
}

/** Skapar en ny tom datakatalog under TMPDIR och kontrollerar isoleringen. */
export function createDemoDataDir() {
  const tempRoot = fs.realpathSync(os.tmpdir());
  if (isInside(ROOT, tempRoot) || isInside(tempRoot, ROOT)) {
    throw new Error(`TMPDIR (${tempRoot}) ligger inuti eller omfattar projektet. Demon kan då råka använda produktionsdata och startar inte.`);
  }
  const dir = fs.mkdtempSync(path.join(tempRoot, 'studyreward-demo-'));
  const dataDir = path.join(dir, 'data');
  fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  const real = fs.realpathSync(dataDir);
  if (!isInside(tempRoot, real)) {
    throw new Error(`Demons datakatalog (${real}) ligger utanför TMPDIR och startar inte.`);
  }
  if (real === path.resolve(REPO_DATA_DIR) || isInside(path.resolve(REPO_DATA_DIR), real)) {
    throw new Error('Demons datakatalog pekar på projektets data-katalog. Demon startar inte.');
  }
  return { dir, dataDir: real };
}

function portFree(port) {
  return new Promise((resolve) => {
    const probe = net.createServer();
    probe.once('error', () => resolve(false));
    probe.listen(port, '127.0.0.1', () => probe.close(() => resolve(true)));
  });
}

async function pickPort(requested) {
  if (requested) return requested;
  if (await portFree(3000)) return 3000;
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

async function waitForHealth(base, child, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (child.exitCode !== null || child.signalCode !== null) return false;
    try {
      const response = await fetch(`${base}/api/health`);
      if (response.ok) return true;
    } catch { /* servern lyssnar inte än */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return false;
}

function removeDir(dir) {
  try { fs.rmSync(dir, { recursive: true, force: true }); return true; } catch { return false; }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log(USAGE);
    return 0;
  }
  if (String(process.env.NODE_ENV ?? '').trim() === 'production') {
    console.error('Demon får inte startas med NODE_ENV=production. Den är bara för lokal visning.');
    return 2;
  }
  const portFlag = args.indexOf('--port');
  let requested = null;
  if (portFlag !== -1) {
    requested = Number(args[portFlag + 1]);
    if (!Number.isInteger(requested) || requested < 1024 || requested > 65535) {
      console.error('Ange en port mellan 1024 och 65535, t.ex. --port 4100.');
      return 2;
    }
  }
  if (!fs.existsSync(SERVER_ENTRY)) {
    console.error(`Hittar inte servern på ${SERVER_ENTRY}.`);
    return 2;
  }

  const { dir, dataDir } = createDemoDataDir();
  const port = await pickPort(requested);
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, [SERVER_ENTRY], {
    cwd: ROOT,
    env: buildDemoEnv({ dataDir, port }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });

  let stopping = false;
  const shutdown = async (signal) => {
    if (stopping) return;
    stopping = true;
    console.log(`\nStänger demon (${signal}) …`);
    if (child.exitCode === null && child.signalCode === null) {
      child.kill('SIGTERM');
      const finalized = new Promise((resolve) => child.once('exit', resolve));
      const timeout = new Promise((resolve) => setTimeout(resolve, 10_000));
      await Promise.race([finalized, timeout]);
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    }
    removeDir(dir);
    console.log('Demon är stängd och den tillfälliga datakatalogen är borttagen.');
    process.exit(0);
  };
  process.on('SIGINT', () => { void shutdown('SIGINT'); });
  process.on('SIGTERM', () => { void shutdown('SIGTERM'); });

  // Allt efter att processen och katalogen finns måste städa båda två, även om
  // något oväntat kastar här. Annars kunde en kvarvarande server eller en
  // tempkatalog bli kvar efter ett fel.
  try {
    const ready = await waitForHealth(base, child);
    if (!ready) {
      console.error('Demons server startade inte.');
      if (log.trim()) console.error(log.trim().split('\n').slice(-20).join('\n'));
      removeDir(dir);
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
      return 1;
    }

    console.log(`
StudyReward demo är igång

  App:        ${base}/app.html
  Landningssida: ${base}/
  Datakatalog: ${dataDir}
              (tillfällig – tas bort när demon stängs)
  Betalningar: avstängda (PAYMENTS_ENABLED=0)
  E-post:     avstängt (inga mejl skickas)
  AI:         inte konfigurerad (ingen extern tjänst anropas)

Logga in med ett konto du skapar i demon. Alla konton och all data är
tillfälliga och påverkar inte riktig data.

Stäng demon med Ctrl+C.
`);

    const code = await new Promise((resolve) => child.once('exit', (exitCode, signal) => resolve({ exitCode, signal })));
    if (!stopping) {
      console.error(`Demons server avslutades oväntat (${code.signal ?? code.exitCode}).`);
      if (log.trim()) console.error(log.trim().split('\n').slice(-20).join('\n'));
    }
    removeDir(dir);
    return stopping ? 0 : 1;
  } catch (error) {
    removeDir(dir);
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    throw error;
  }
}

// Bara när filen körs direkt, inte när hjälpfunktionerna importeras av ett test.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then((code) => { process.exitCode = code; }).catch((error) => {
    console.error(`Demon kunde inte startas: ${error?.message ?? error}`);
    process.exitCode = 1;
  });
}
