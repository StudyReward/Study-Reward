#!/usr/bin/env node
// H3.6.95 – analys av stall-loggen från tests/support/stall-diagnostics.mjs.
//
//   node scripts/analyze-stall-log.mjs /tmp/stall.jsonl
//
// Skriver en sammanfattning per stall: pausens längd, CPU-tid före/under/efter,
// schemaläggningsväntan, RSS, trådar, CPU-pressure och event-loop-utilization.
// Skillnaden avgör om pausen var CPU-arbete i processen eller väntan utanför
// den (I/O, väntan på att bli schemalagd, eller CPU-throttling).
//
// Verktyget ändrar ingenting och har inga beroenden.
import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('användning: node scripts/analyze-stall-log.mjs <logg.jsonl>');
  process.exit(2);
}

const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean);
const records = [];
for (const line of lines) {
  try { records.push(JSON.parse(line)); } catch { /* halv rad vid avbrott */ }
}

const samples = records.filter((entry) => entry.evt === 's' || entry.evt === 'pre' || entry.evt === 'post');
const stalls = records.filter((entry) => entry.evt === 'stall');
const gc = records.filter((entry) => entry.evt === 'gcSummary');
const gcLong = records.filter((entry) => entry.evt === 'gcLong');
const elu = records.filter((entry) => entry.evt === 'elu');

const maxLag = stalls.reduce((max, entry) => Math.max(max, entry.lagMs || 0), 0);
const cpuSeconds = (records) => {
  if (records.length < 2) return { user: 0, system: 0 };
  const first = records[0];
  const last = records[records.length - 1];
  return { user: (last.u - first.u) / 100, system: (last.s - first.s) / 100 };
};
const window = (center, ms) => samples.filter((entry) => entry.t >= center - ms && entry.t < center);

console.log(`# Stall-analys: ${file}`);
const gcCount = gc.reduce((sum, entry) => sum + (entry.count || 0), 0);
const gcMax = gcLong.reduce((max, entry) => Math.max(max, entry.durationMs || 0),
  gc.reduce((max, entry) => Math.max(max, entry.maxMs || 0), 0));
console.log(`# sampel=${samples.length} stall=${stalls.length} gc=${gcCount} gcLong=${gcLong.length} maxGcMs=${gcMax} elu=${elu.length} maxLagMs=${maxLag}`);

for (const [index, stall] of stalls.entries()) {
  const at = Number(stall.wall ?? stall.t ?? 0);
  const before = window(at, 1000);
  const after = samples.filter((entry) => entry.t >= at && entry.t < at + 1000);
  const beforeCpu = cpuSeconds(before);
  const afterCpu = cpuSeconds(after);
  console.log(JSON.stringify({
    stall: index + 1,
    at: at > 0 ? new Date(at).toISOString() : null,
    lagMs: stall.lagMs,
    rssKb: stall.rss,
    resources: Array.isArray(stall.resources) ? stall.resources.slice(0, 12) : undefined,
    cpuBefore: beforeCpu,
    cpuAfter: afterCpu,
    // Nära 1,0 i förhållandet betyder att CPU-tiden fortsatte under pausen –
    // då var main thread upptagen, inte bortkopplad. Nära 0 betyder väntan.
    cpuRatio: afterCpu.user + afterCpu.system > 0 && beforeCpu.user + beforeCpu.system > 0
      ? Number(((afterCpu.user + afterCpu.system) / (beforeCpu.user + beforeCpu.system)).toFixed(2))
      : null,
    waitNsAfter: after.length ? after[after.length - 1].waitNs - after[0].waitNs : null,
    threadsAfter: after.length ? after[after.length - 1].th : null,
    psi10After: after.length && after[after.length - 1].psi10 !== undefined ? after[after.length - 1].psi10 : null,
  }));
}

const slow = [...samples].sort((a, b) => b.waitNs - a.waitNs).slice(0, 3)
  .map((entry) => ({ t: new Date(entry.t).toISOString(), waitMs: Math.round(entry.waitNs / 1e6), runMs: Math.round(entry.runNs / 1e6) }));
console.log(JSON.stringify({ topSchedulerWait: slow }));
const slowestElu = [...elu].sort((a, b) => b.utilization - a.utilization).slice(0, 3);
console.log(JSON.stringify({ topElu: slowestElu.map((entry) => ({ utilization: entry.utilization, activeMs: entry.activeMs })) }));
