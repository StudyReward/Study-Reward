// H3.6.95 – samplertråd för stall-diagnostiken.
//
// Körs som Worker. Läser bara /proc (Linux) och skriver JSONL. Tråden påverkas
// inte av att main thread står still, så en stallad process får ändå en logg.
// Inga request-data, tokens eller hemligheter läses eller skrivs.
import fs from 'node:fs';
import { parentPort, workerData } from 'node:worker_threads';

const LOG = workerData.log;
const INTERVAL_MS = workerData.intervalMs || 100;
const RING_SIZE = workerData.ringSize || 100;

let fd = null;
try { fd = fs.openSync(LOG, 'a', 0o600); } catch { fd = null; }

const write = (record) => {
  if (fd === null) return;
  try { fs.writeSync(fd, `${JSON.stringify(record)}\n`); } catch { /* disken full: mätningen får inte krascha servern */ }
};

const readProc = (file) => {
  try { return fs.readFileSync(file, 'utf8'); } catch { return ''; }
};

const ring = [];

function sample(tag = 's') {
  const stat = readProc('/proc/self/stat');
  let cpuUser = 0;
  let cpuSystem = 0;
  let threads = 0;
  let rssKb = 0;
  let state = '';
  const close = stat.lastIndexOf(')');
  if (close > 0) {
    const fields = stat.slice(close + 2).split(' ');
    state = fields[0] || '';
    cpuUser = Number(fields[11]) || 0;
    cpuSystem = Number(fields[12]) || 0;
    threads = Number(fields[17]) || 0;
    rssKb = (Number(fields[21]) || 0) * 4; // sidor om 4 KiB
  }
  // schedstat: [0] tid på CPU, [1] tid i kön (väntan på att bli schemalagd).
  const sched = readProc('/proc/self/schedstat').trim().split(' ');
  const record = {
    t: Date.now(),
    st: state,
    u: cpuUser,
    s: cpuSystem,
    th: threads,
    rssKb,
    runNs: Number(sched[0]) || 0,
    waitNs: Number(sched[1]) || 0,
  };
  // CPU-pressure: visar om värden/containern är CPU-throttlad utanför processen.
  const pressure = /some avg10=([\d.]+)/.exec(readProc('/proc/pressure/cpu'));
  if (pressure) record.psi10 = Number(pressure[1]);
  // wchan visar i vilken kärnfunktion main thread sover (t.ex. io_schedule).
  // Tomt värde betyder att kärnan inte vill visa den (vanligt utan root).
  const wchan = readProc('/proc/self/wchan').trim();
  if (wchan) record.wchan = wchan.slice(0, 32);
  // Diskkonton: om write_bytes ökar under en paus sker en riktig skrivning.
  const io = /write_bytes:\s*(\d+)/.exec(readProc('/proc/self/io'));
  if (io) record.wBytes = Number(io[1]);
  if (tag !== 's') record.evt = tag;
  write(tag === 's' ? { evt: 's', ...record } : record);
  ring.push(record);
  if (ring.length > RING_SIZE) ring.shift();
  return record;
}

sample();
const timer = setInterval(() => sample(), INTERVAL_MS);
if (typeof timer.unref === 'function') timer.unref();

parentPort.on('message', (message) => {
  if (!message || typeof message !== 'object') return;
  if (message.type === 'stall') {
    // Skriv händelsen först, därefter de senaste 10 sekunderna före pausen, så
    // att orsaken kan jämföras före/efter även om processen dör strax efter.
    const before = sample('stallBefore');
    write({ evt: 'stall', ...message, cpuBefore: { u: before.u, s: before.s, waitNs: before.waitNs } });
    for (const record of ring) write({ evt: 'pre', ...record });
    // Extra tät sampling i 3 sekunder efter pausen.
    const until = Date.now() + 3000;
    const burst = setInterval(() => {
      sample('post');
      if (Date.now() >= until) clearInterval(burst);
    }, 50);
    if (typeof burst.unref === 'function') burst.unref();
    return;
  }
  write({ evt: message.type, ...message });
});

process.on('exit', () => {
  write({ evt: 'samplerExit', wall: Date.now() });
  if (fd !== null) { try { fs.closeSync(fd); } catch { /* redan stängd */ } }
});
