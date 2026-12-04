#!/usr/bin/env node
// H3.6.17 – regressionstest för scripts/smoke-test.mjs.
//
// Rökprovet ska vara körbart mot en lokal testinstans med HttpOnly-cookie och
// samtidigt vägra allt som kan nå produktionsdata eller en extern adress:
// saknad DATA_DIR, DATA_DIR utanför TMPDIR, NODE_ENV=production och en BASE
// som inte är loopback. Inget AI- eller betalningsanrop får göras.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { startServer, check, summary, ROOT } from '../support/server-harness.mjs';

const liveFiles = ['studyreward.db', 'studyreward.db-wal', 'studyreward.db-shm']
  .map((name) => path.join(ROOT, 'data', name))
  .filter((file) => fs.existsSync(file));
const liveHashes = () => liveFiles.map((file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'));
const before = liveHashes();

const runSmoke = (env) => {
  const base = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'TMPDIR']) {
    if (process.env[key] !== undefined) base[key] = process.env[key];
  }
  return spawnSync(process.execPath, ['scripts/smoke-test.mjs'], {
    cwd: ROOT,
    env: { ...base, ...env },
    encoding: 'utf8',
    timeout: 60_000,
  });
};

const app = await startServer({ label: 'smoke-regression' });
try {
  // ---------------------------------------------------- 1. fungerande rökprov
  const ok = runSmoke({
    DATA_DIR: app.dataDir,
    BASE: app.base,
    NODE_ENV: 'test',
  });
  const passCount = (ok.stdout.match(/^PASS /gm) || []).length;
  const failCount = (ok.stdout.match(/^FAIL /gm) || []).length;
  console.log(`  rökprov: ${passCount} PASS, ${failCount} FAIL`);
  check('rökprovet körs mot en lokal testserver', ok.status === 0,
    `${ok.status}: ${(ok.stderr || ok.stdout).slice(-600)}`);
  check('rökprovet har minst 30 godkända kontroller', passCount >= 30, `${passCount} PASS`);
  check('rökprovet har inga misslyckade kontroller', failCount === 0, `${failCount} FAIL\n${ok.stdout.slice(-1200)}`);
  check('rökprovet använder cookie och kräver ingen Bearer-token',
    /HttpOnly-sessionscookie/.test(ok.stdout) && /ingen sessionstoken i svaret/.test(ok.stdout),
    ok.stdout.slice(-500));

  // ------------------------------------------------------ 2. säkerhetsräcken
  const missingDir = (() => {
    const env = { BASE: app.base, NODE_ENV: 'test' };
    return runSmoke(env);
  })();
  check('rökprovet vägrar saknad DATA_DIR', missingDir.status === 2 && /DATA_DIR saknas/.test(missingDir.stderr),
    `${missingDir.status}: ${missingDir.stderr.slice(-300)}`);

  const productionDir = runSmoke({
    DATA_DIR: path.join(ROOT, 'data'),
    BASE: app.base,
    NODE_ENV: 'test',
  });
  check('rökprovet vägrar projektets produktionskatalog',
    productionDir.status === 2 && /TMPDIR/.test(productionDir.stderr),
    `${productionDir.status}: ${productionDir.stderr.slice(-300)}`);

  const productionEnv = runSmoke({
    DATA_DIR: app.dataDir,
    BASE: app.base,
    NODE_ENV: 'production',
  });
  check('rökprovet vägrar NODE_ENV=production',
    productionEnv.status === 2 && /production/.test(productionEnv.stderr),
    `${productionEnv.status}: ${productionEnv.stderr.slice(-300)}`);

  const remoteBase = runSmoke({
    DATA_DIR: app.dataDir,
    BASE: 'http://192.0.2.1:9',
    NODE_ENV: 'test',
  });
  check('rökprovet vägrar en icke-loopback-adress',
    remoteBase.status === 2 && /loopback/.test(remoteBase.stderr),
    `${remoteBase.status}: ${remoteBase.stderr.slice(-300)}`);

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-smoke-refuse-'));
  try {
    const outside = runSmoke({
      DATA_DIR: temp,
      BASE: app.base,
      NODE_ENV: 'test',
    });
    check('rökprovet kräver att databasen redan finns i testkatalogen',
      outside.status === 2 && /Starta testservern/.test(outside.stderr),
      `${outside.status}: ${outside.stderr.slice(-300)}`);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
} finally {
  await app.stop();
}

check('produktionsdatabasen är oförändrad efter rökproven',
  JSON.stringify(liveHashes()) === JSON.stringify(before));

process.exit(summary() === 0 ? 0 : 1);
