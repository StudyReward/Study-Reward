#!/usr/bin/env node
// H3.7.25: test av den säkra demolaunchern.
//
// Prövar att launchern faktiskt startar en server mot en ny katalog under
// TMPDIR, att betalningar, e-post och AI är avstängda, att inga hemligheter
// följer med, att produktionskatalogen ./data inte rörs och att Ctrl+C-vägen
// (SIGTERM) stänger servern och tar bort katalogen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { check, summary, freePort, ROOT } from '../support/server-harness.mjs';
import { buildDemoEnv, isInside, createDemoDataDir } from '../../scripts/demo.mjs';

const REPO_DATA = path.join(ROOT, 'data');
const REPO_DB = path.join(REPO_DATA, 'studyreward.db');
const dbState = () => {
  try {
    const stat = fs.statSync(REPO_DB);
    return `${stat.size}:${stat.mtimeMs}`;
  } catch {
    return 'saknas';
  }
};

/** Startar launchern som en riktig process, som användaren gör. */
function startLauncher({ port, env = {} }) {
  const child = spawn(process.execPath, ['scripts/demo.mjs', ...(port ? ['--port', String(port)] : [])], {
    cwd: ROOT,
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let out = '';
  let err = '';
  child.stdout.on('data', (chunk) => { out += chunk; });
  child.stderr.on('data', (chunk) => { err += chunk; });
  const exited = new Promise((resolve) => child.once('exit', (code, signal) => resolve({ code, signal })));
  return { child, exited, out: () => out, err: () => err };
}

const waitFor = async (predicate, timeoutMs = 40_000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return false;
};

try {
  // ------------------------------------------------- 1. miljön isoleras
  const env = buildDemoEnv({
    dataDir: path.join(os.tmpdir(), 'sr-h3725-demo'),
    port: 4321,
    base: {
      PATH: '/bin',
      STRIPE_SECRET_KEY: ['sk', 'live', 'far-inte-folja-med'].join('_'),
      STRIPE_WEBHOOK_SECRET: ['whsec', 'far-inte-folja-med'].join('_'),
      RESEND_API_KEY: ['re', 'far-inte-folja-med'].join('_'),
      OPENAI_API_KEY: ['sk', 'openai', 'far-inte-folja-med'].join('-'),
      GROQ_API_KEY: 'gsk_far_inte_folja_med',
      SVIX_API_KEY: 'svix_far_inte_folja_med',
      PAYMENTS_ENABLED: '1',
      NODE_ENV: 'production',
      REQUIRE_EMAIL_VERIFICATION: '1',
    },
  });
  check('launchern behåller PATH', env.PATH === '/bin');
  check('launchern sätter NODE_ENV=development', env.NODE_ENV === 'development');
  check('launchern sätter PAYMENTS_ENABLED=0', env.PAYMENTS_ENABLED === '0');
  check('launchern tar bort Stripe-nyckeln', env.STRIPE_SECRET_KEY === '');
  check('launchern tar bort webhookhemligheten', env.STRIPE_WEBHOOK_SECRET === '');
  check('launchern tar bort e-postnyckeln', env.RESEND_API_KEY === '');
  check('launchern skickar aldrig med OPENAI_API_KEY', !('OPENAI_API_KEY' in env) || env.OPENAI_API_KEY === '');
  check('launchern skickar aldrig med GROQ_API_KEY', !('GROQ_API_KEY' in env) || env.GROQ_API_KEY === '');
  check('launchern skickar aldrig med SVIX_API_KEY', !('SVIX_API_KEY' in env) || env.SVIX_API_KEY === '');
  check('launchern kräver inte e-postverifiering', env.REQUIRE_EMAIL_VERIFICATION === '0');
  check('launchern binder bara loopback', env.HOST === '127.0.0.1');
  const noSecrets = Object.values(env).every((value) => !/far-inte-folja-med|gsk_|svix_/.test(String(value)));
  check('inga hemlighetsvärden finns kvar i demonmiljön', noSecrets);

  const tmp = fs.realpathSync(os.tmpdir());
  const created = createDemoDataDir();
  try {
    check('demons datakatalog ligger under TMPDIR', isInside(tmp, created.dataDir), created.dataDir);
    check('demons datakatalog är inte projektets data-katalog',
      path.resolve(created.dataDir) !== path.resolve(REPO_DATA));
  } finally {
    fs.rmSync(created.dir, { recursive: true, force: true });
  }
  check('isInside avvisar katalogen själv', isInside(tmp, tmp) === false);

  // ------------------------------------------- 2. launchern startar servern
  const before = dbState();
  const port = await freePort();
  const launcher = startLauncher({ port });
  const base = `http://127.0.0.1:${port}`;
  const up = await waitFor(async () => {
    try { return (await fetch(`${base}/api/health`)).ok; } catch { return false; }
  });
  check('launchern startar en server', up, launcher.err());
  if (!up) throw new Error(`demon startade inte:\n${launcher.out()}\n${launcher.err()}`);
  // Servern svarar på health innan launchern har skrivit ut sin text.
  const banner = await waitFor(async () => /Datakatalog:\s+\S+/.test(launcher.out()), 10_000);
  check('launchern skriver ut sin information', banner, launcher.out());

  check('launchern skriver ut appens adress', launcher.out().includes(`${base}/app.html`), launcher.out());
  check('launchern skriver ut datakatalogen', /Datakatalog:\s+\S+/.test(launcher.out()), launcher.out());
  check('launchern säger att betalningar är avstängda', launcher.out().includes('Betalningar: avstängda'), launcher.out());

  const demoTmp = /Datakatalog:\s+(\S+)/.exec(launcher.out())?.[1] ?? '';
  check('datakatalogen ligger under TMPDIR', Boolean(demoTmp) && isInside(tmp, path.resolve(demoTmp)), demoTmp);
  check('datakatalogen är inte projektets data-katalog', path.resolve(demoTmp) !== path.resolve(REPO_DATA), demoTmp);
  check('databasen skapas i den tillfälliga katalogen',
    fs.existsSync(path.join(demoTmp, 'studyreward.db')), demoTmp);

  const plans = await (await fetch(`${base}/api/plans`)).json();
  check('demo: paymentsEnabled=false', plans.paymentsEnabled === false, JSON.stringify(plans.paymentsEnabled));
  check('demo: paymentsConfigured=false', plans.paymentsConfigured === false);
  const content = await (await fetch(`${base}/api/content`)).json();
  check('demo: AI är inte konfigurerad (ingen extern tjänst)', content.ai?.available === false,
    JSON.stringify(content.ai));
  const me = await (await fetch(`${base}/api/auth/me`)).json();
  check('demo: e-postutskick är avstängt', me.security?.mailConfigured === false,
    JSON.stringify(me.security));
  const landing = await fetch(`${base}/`);
  check('demo: landningssidan svarar', landing.ok && (await landing.text()).includes('StudyReward'));
  const appPage = await fetch(`${base}/app.html`);
  check('demo: appen svarar', appPage.ok && (await appPage.text()).includes('id="app"'));

  // Ett konto skapas bara i den tillfälliga databasen.
  const email = `demo-${Date.now()}@example.test`;
  const registered = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' },
    body: JSON.stringify({ email, password: 'DemoLosenord12345', name: 'Demo Elev' }),
  });
  check('demo: ett konto kan skapas', registered.status === 201, String(registered.status));
  check('demo: ingen e-postverifiering krävs', (await registered.clone().json()).emailVerification?.required === false);

  // Samma databas som launchern använder innehåller kontot.
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(path.join(demoTmp, 'studyreward.db'));
  let stored = null;
  try { stored = db.prepare('SELECT email FROM users WHERE email = ?').get(email) ?? null; } finally { db.close(); }
  check('demo: kontot ligger i den tillfälliga databasen', stored?.email === email, email);

  // ------------------------------------- 3. stängning städar allt
  launcher.child.kill('SIGTERM');
  const exit = await launcher.exited;
  check('launchern avslutas kontrollerat (kod 0)', exit.code === 0, JSON.stringify(exit));
  check('launchern skriver att katalogen är borttagen',
    launcher.out().includes('tillfälliga datakatalogen är borttagen'), launcher.out());
  const removed = await waitFor(async () => !fs.existsSync(path.dirname(demoTmp)), 5000);
  check('den tillfälliga datakatalogen är borttagen', removed, path.dirname(demoTmp));
  check('servern lyssnar inte längre', await (async () => {
    try { await fetch(`${base}/api/health`, { signal: AbortSignal.timeout(1000) }); return false; } catch { return true; }
  })());
  check('projektets data-katalog ändrades inte', dbState() === before, `${before} -> ${dbState()}`);

  // ------------------------------------------- 4. skyddsräcken
  const helpExit = await new Promise((resolve) => {
    const child = spawn(process.execPath, ['scripts/demo.mjs', '--help'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (chunk) => { out += chunk; });
    child.once('exit', (code) => resolve({ code, out }));
  });
  check('--help avslutar med 0', helpExit.code === 0, JSON.stringify(helpExit.code));
  check('--help beskriver hur demon stängs', /Ctrl\+C|stängs/.test(helpExit.out), helpExit.out);

  const prod = startLauncher({ port: await freePort(), env: { NODE_ENV: 'production' } });
  const prodExit = await prod.exited;
  check('NODE_ENV=production nekas', prodExit.code === 2, JSON.stringify(prodExit));
  check('nekandet förklaras', prod.err().includes('NODE_ENV=production'), prod.err());

  const badPort = spawn(process.execPath, ['scripts/demo.mjs', '--port', '80'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
  let badOut = '';
  badPort.stderr.on('data', (chunk) => { badOut += chunk; });
  const badCode = await new Promise((resolve) => badPort.once('exit', resolve));
  check('en port under 1024 nekas', badCode === 2 && badOut.includes('port mellan'), badOut);
} catch (error) {
  check(`launchern kunde inte prövas: ${error?.message ?? error}`, false);
} finally {
  // Inga kvarvarande demoprocesser eller kataloger efter testet.
}

const failed = summary();
process.exit(failed ? 1 : 0);
