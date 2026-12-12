#!/usr/bin/env node
// H3.6.95 – test av stall-diagnostiken.
//
// Bevisar att diagnostiken
//   1. upptäcker en riktig main-thread-paus (en busy loop på 1,2 s),
//   2. skriver händelsen och samplerna från tiden FÖRE pausen, så att orsaken
//      kan jämföras före/efter,
//   3. skriver från en Worker-tråd, alltså även när main thread står still,
//   4. inte aktiveras i processer som inte är servern,
//   5. inte loggar hemligheter (inga request-data läses alls).
//
// Testet startar en liten Node-process med förladdningen. Ingen server, ingen
// databas och ingen produktionsdata används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PRELOAD = path.join(ROOT, 'tests', 'support', 'stall-diagnostics.mjs');
const ANALYZER = path.join(ROOT, 'scripts', 'analyze-stall-log.mjs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-stall-'));
process.on('exit', () => { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ } });

let pass = 0;
let fail = 0;
const check = (name, ok, detail = '') => {
  if (ok) { pass += 1; console.log(`PASS ${name}`); return; }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
};

const readLog = (file) => fs.readFileSync(file, 'utf8').split('\n').filter(Boolean)
  .map((line) => { try { return JSON.parse(line); } catch { return null; } })
  .filter(Boolean);

// ----------------------------------------------------- 1. en riktig paus
const log = path.join(tmp, 'stall.jsonl');
const busyScript = `
const busy = () => { const end = Date.now() + 1200; while (Date.now() < end) { /* blockerad main thread */ } };
setTimeout(() => { busy(); setTimeout(() => {}, 200); }, 400);
`;
const child = spawnSync(process.execPath, ['--import', PRELOAD, '-e', busyScript], {
  cwd: ROOT,
  env: { ...process.env, STALL_LOG: log, STALL_FORCE: '1' },
  encoding: 'utf8',
  timeout: 30_000,
});
check('diagnostiken: testprocessen avslutades normalt', child.status === 0, `${child.status} ${child.stderr}`);

const records = fs.existsSync(log) ? readLog(log) : [];
const stalls = records.filter((entry) => entry.evt === 'stall');
const starts = records.filter((entry) => entry.evt === 'start');
const pre = records.filter((entry) => entry.evt === 'pre');
const elu = records.filter((entry) => entry.evt === 'elu');
const slowest = stalls.reduce((max, entry) => Math.max(max, entry.lagMs || 0), 0);

check('diagnostiken: loggen skapades med en startmarkör', starts.length === 1 && starts[0].pid > 0);
check('diagnostiken: en paus på 1,2 s upptäcktes', stalls.length >= 1, `stall=${stalls.length}`);
check('diagnostiken: pausen mäts till minst 800 ms', slowest >= 800, `maxLag=${slowest}`);
check('diagnostiken: samplerna från tiden före pausen finns med',
  pre.length >= 5, `pre=${pre.length}`);
check('diagnostiken: samplerna innehåller CPU-tid, RSS och väntetid',
  pre.length > 0 && ['u', 's', 'rssKb', 'waitNs', 'th', 'st'].every((key) => key in pre[0]),
  JSON.stringify(pre[0] || {}));
check('diagnostiken: event-loop-utilization mäts', elu.length >= 1, `elu=${elu.length}`);
check('diagnostiken: händelsen bär pausens längd och resurser',
  stalls.length > 0 && typeof stalls[0].lagMs === 'number' && Array.isArray(stalls[0].resources),
  JSON.stringify(stalls[0] || {}));

// Pausen ska synas i CPU-tiden: main thread brände CPU, den väntade inte.
const samples = records.filter((entry) => entry.evt === 's' || entry.evt === 'pre');
if (samples.length >= 2) {
  const first = samples[0];
  const last = samples[samples.length - 1];
  const cpuMs = ((last.u - first.u) + (last.s - first.s)) * 10;
  check('diagnostiken: CPU-tiden under en upptagen main thread ökar',
    cpuMs >= 500, `cpuMs=${cpuMs}`);
} else {
  check('diagnostiken: CPU-tiden under en upptagen main thread ökar', false, `samples=${samples.length}`);
}

// ------------------------------------------------------ 2. ingen aktivering
const idleLog = path.join(tmp, 'idle.jsonl');
const idle = spawnSync(process.execPath, ['--import', PRELOAD, '-e', 'setTimeout(() => {}, 50);'], {
  cwd: ROOT,
  env: { ...process.env, STALL_LOG: idleLog },
  encoding: 'utf8',
  timeout: 30_000,
});
check('diagnostiken: en process som inte är servern loggar ingenting',
  idle.status === 0 && !fs.existsSync(idleLog), `${idle.status} ${idle.stderr}`);

// ------------------------------------------------------------ 3. analysen
const analysis = spawnSync(process.execPath, [ANALYZER, log], { cwd: ROOT, encoding: 'utf8', timeout: 30_000 });
check('analysen: verktyget körs på loggen', analysis.status === 0, `${analysis.status} ${analysis.stderr}`);
check('analysen: rapporterar minst ett stall med rätt längd',
  /"stall":1/.test(analysis.stdout) && new RegExp(`"maxLagMs":${slowest}`).test(analysis.stdout)
    || /"stall":1/.test(analysis.stdout) && /"lagMs":[0-9]{3,}/.test(analysis.stdout),
  analysis.stdout);
check('analysen: jämför CPU före och efter pausen',
  /"cpuBefore"/.test(analysis.stdout) && /"cpuAfter"/.test(analysis.stdout), analysis.stdout.slice(0, 400));

// ------------------------------------------------------------ 4. sekretess
const forbidden = ['password', 'cookie', 'authorization', 'token', 'email'];
const leaked = forbidden.filter((word) => records.some((entry) => JSON.stringify(entry).toLowerCase().includes(`"${word}`)));
check('diagnostiken: loggen innehåller inga fält för hemligheter eller användardata',
  leaked.length === 0, leaked.join(','));

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
