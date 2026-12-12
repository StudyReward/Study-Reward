// H3.6.95 – diagnossystem för main-thread-stall.
//
// Laddas som en förladdning i serverprocessen:
//
//   NODE_OPTIONS="--import=$(pwd)/tests/support/stall-diagnostics.mjs" \
//   STALL_LOG=/tmp/stall.jsonl node tests/security/sustained-load.test.mjs mixed
//
// Designen är avsiktligt delad i två delar:
//
//   • main thread mäter bara sin egen timerfördröjning (en setTimeout var 50 ms)
//     och skickar ett meddelande när den kommer för sent. Den gör inget
//     filskrivande och inget tungt arbete, så den kan inte själv skapa pausen.
//   • en Worker-tråd samplar processens CPU-tid, RSS, trådar, schemaläggnings-
//     väntan och CPU-pressure från /proc var 100 ms och skriver JSONL. Den
//     fortsätter att skriva även när main thread står still, så en stallad
//     server kan inte tappa sin egen logg.
//
// Loggen innehåller bara siffror och händelsenamn. Inga hemligheter, tokens,
// cookies eller request-bodies skrivs.
import fs from 'node:fs';
import { Worker, isMainThread } from 'node:worker_threads';
import { performance, PerformanceObserver } from 'node:perf_hooks';
import { DatabaseSync, StatementSync } from 'node:sqlite';

const LOG = process.env.STALL_LOG || '';
const FORCE = process.env.STALL_FORCE === '1';
const ARGV1 = process.argv[1] || '';
const IS_SERVER = /server[\\/]index\.mjs$/.test(ARGV1);

// Förladdningen påverkar bara den process som faktiskt är servern (eller ett
// test som uttryckligen sätter STALL_FORCE=1). Testsuiten, npm och last-
// generatorn lämnas orörda. Worker-trådar hoppas över: de ärver annars
// --import och skulle starta en ny sampler i varje tråd.
if (isMainThread && LOG && (FORCE || IS_SERVER)) start();

function start() {
  const worker = new Worker(new URL('./stall-sampler.mjs', import.meta.url), {
    workerData: { log: LOG, intervalMs: 100, ringSize: 100 },
    // Ärva inte --import: annars laddar samplertråden diagnostiken igen.
    execArgv: [],
  });
  worker.on('error', () => { /* loggen är bästa ansträngning; testet mäter ändå */ });
  worker.unref();
  const post = (message) => { try { worker.postMessage(message); } catch { /* avslutad */ } };

  // ---------------------------------------------------------- event-loop-lag
  // Tröskeln är 250 ms: en normal timer kan vara några millisekunder sen under
  // load. Bara en riktig paus räknas som stall. Ingen anpassning av servern.
  const STEP_MS = 50;
  const STALL_MS = 250;
  let last = performance.now();
  const loop = () => {
    const now = performance.now();
    const lag = Math.max(0, now - last - STEP_MS);
    last = now;
    if (lag >= STALL_MS) {
      let resources = [];
      try { resources = process.getActiveResourcesInfo(); } catch { /* äldre Node */ }
      const memory = process.memoryUsage();
      post({
        type: 'stall',
        wall: Date.now(),
        lagMs: Math.round(lag),
        rss: memory.rss,
        heapUsed: memory.heapUsed,
        external: memory.external,
        resources,
      });
    }
    const timer = setTimeout(loop, STEP_MS);
    if (typeof timer.unref === 'function') timer.unref();
  };
  const first = setTimeout(loop, STEP_MS);
  if (typeof first.unref === 'function') first.unref();

  // ------------------------------------------------------ event-loop-utilization
  let previous = performance.eventLoopUtilization();
  const utilization = setInterval(() => {
    const current = performance.eventLoopUtilization();
    const delta = performance.eventLoopUtilization(current, previous);
    previous = current;
    post({
      type: 'elu',
      wall: Date.now(),
      utilization: Number(delta.utilization.toFixed(4)),
      activeMs: Math.round(delta.active),
      idleMs: Math.round(delta.idle),
    });
  }, 500);
  if (typeof utilization.unref === 'function') utilization.unref();

  // ------------------------------------------------------------------- GC
  // PerformanceObserver för 'gc' kräver att Node samlar in GC-poster; om det
  // inte är påslaget i den här Node-versionen uteblir de bara (ingen gissning).
  // En liten ung generation kan ge hundratals skräp-GC per sekund. Varje sådan
  // post skickas inte (det skulle bli tusentals meddelanden), utan summeras per
  // sekund. En enskild GC över 100 ms skickas direkt – den kan förklara en paus.
  try {
    let count = 0;
    let totalMs = 0;
    let maxMs = 0;
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        count += 1;
        totalMs += entry.duration;
        maxMs = Math.max(maxMs, entry.duration);
        if (entry.duration >= 100) {
          post({ type: 'gcLong', wall: Date.now(), kind: entry.detail?.kind ?? 'unknown', durationMs: Math.round(entry.duration * 100) / 100 });
        }
      }
    });
    observer.observe({ entryTypes: ['gc'] });
    const gcTimer = setInterval(() => {
      if (count === 0) return;
      post({ type: 'gcSummary', wall: Date.now(), count, totalMs: Math.round(totalMs * 100) / 100, maxMs: Math.round(maxMs * 100) / 100 });
      count = 0; totalMs = 0; maxMs = 0;
    }, 1000);
    if (typeof gcTimer.unref === 'function') gcTimer.unref();
  } catch { /* ingen GC-insamling tillgänglig */ }

  // ---------------------------------------------------- synkrona anrop på main thread
  // En paus med noll CPU och tillstånd D är väntan på I/O. För att bevisa VILKET
  // anrop som väntade mäts de synkrona databas- och filanropen. Tröskeln är
  // 50 ms, så bara en verklig paus loggas. Mätningen är två hrtime-anrop per
  // anrop och ändrar inte serverns beteende.
  const wrap = (proto, name, label) => {
    const original = proto[name];
    if (typeof original !== 'function') return;
    proto[name] = function measured(...args) {
      const startedAt = performance.now();
      try {
        return original.apply(this, args);
      } finally {
        const durationMs = performance.now() - startedAt;
        if (durationMs >= 50) post({ type: 'slow', wall: Date.now(), op: label, ms: Math.round(durationMs) });
      }
    };
  };
  try {
    wrap(DatabaseSync.prototype, 'exec', 'sqlite.exec');
    wrap(DatabaseSync.prototype, 'prepare', 'sqlite.prepare');
    for (const method of ['run', 'get', 'all', 'iterate']) wrap(StatementSync.prototype, method, `sqlite.${method}`);
  } catch { /* node:sqlite saknas */ }
  for (const name of ['readFileSync', 'writeFileSync', 'appendFileSync', 'openSync', 'fsyncSync', 'fdatasyncSync', 'renameSync', 'unlinkSync', 'rmSync']) {
    wrap(fs, name, `fs.${name}`);
  }

  process.on('exit', () => { post({ type: 'shutdown', wall: Date.now() }); });
  // Skriv en markör så att en tom logg går att skilja från en misslyckad start.
  try { fs.appendFileSync(LOG, `${JSON.stringify({ evt: 'start', wall: Date.now(), pid: process.pid })}\n`); } catch { /* ignoreras */ }
}
