// Dokumenttolkning med tids- och minnesgränser.
//
// Själva tolkningen ligger i extract-core.mjs och körs alltid i en worker med
// begränsat heap-minne. Huvudprocessen väntar högst EXTRACT_TIMEOUT_MS (20 s som
// standard) och avbryter workern annars, så en långsam eller skadad fil kan inte
// hålla kvar en förfrågan eller krascha servern.
import { Worker } from 'node:worker_threads';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export { cleanText } from './extract-core.mjs';

const WORKER_PATH = fileURLToPath(new URL('./extract-worker.mjs', import.meta.url));
// Varje worker får högst 256 MB heap. Taket på samtidiga workers gör att även
// många parallella uppladdningar har en förutsägbar minnesanvändning.
const MAX_CONCURRENT = 2;
let activeWorkers = 0;

function timeoutMs() {
  const configured = Number(process.env.EXTRACT_TIMEOUT_MS);
  return Number.isFinite(configured) && configured > 0 ? configured : 20_000;
}

export function extractDocument(buffer, kind, { timeout = timeoutMs() } = {}) {
  if (!existsSync(WORKER_PATH)) return Promise.reject(new Error('EXTRACT_WORKER_MISSING'));
  if (activeWorkers >= MAX_CONCURRENT) return Promise.reject(new Error('EXTRACT_BUSY'));
  activeWorkers += 1;
  return new Promise((resolve, reject) => {
    const data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
    let worker;
    try {
      worker = new Worker(WORKER_PATH, {
        workerData: { buffer: data, kind },
        transferList: [data],
        resourceLimits: { maxOldGenerationSizeMb: 256, maxYoungGenerationSizeMb: 64 },
      });
    } catch (error) {
      activeWorkers = Math.max(0, activeWorkers - 1);
      reject(error);
      return;
    }

    let settled = false;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      activeWorkers = Math.max(0, activeWorkers - 1);
      clearTimeout(timer);
      worker.terminate().catch(() => {});
      callback(value);
    };
    const timer = setTimeout(() => finish(reject, new Error('EXTRACT_TIMEOUT')), timeout);
    timer.unref?.();

    worker.once('message', (message) => {
      if (message?.ok) finish(resolve, message.result);
      else finish(reject, new Error(message?.message || 'EXTRACT_FAILED'));
    });
    worker.once('error', (error) => finish(reject, error));
    worker.once('exit', (code) => {
      if (!settled) finish(reject, new Error(`EXTRACT_WORKER_EXIT:${code}`));
    });
  });
}
