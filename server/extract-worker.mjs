// Worker som kör dokumenttolkningen utanför huvudtråden. Huvudprocessen kan
// avbryta arbetet vid tidsgräns och worker-minnet är begränsat, så en illvillig
// fil kan varken blockera event-loopen eller äta upp serverns minne.
import { parentPort, workerData } from 'node:worker_threads';
import { extractDocument } from './extract-core.mjs';

const buffer = Buffer.from(workerData.buffer);
// Worker-filen startas bara som worker_threads, där parentPort alltid finns.
// Typen är nullable i Node:s deklarationer; casten ändrar inget vid körning.
const port = /** @type {import('node:worker_threads').MessagePort} */ (parentPort);

extractDocument(buffer, workerData.kind)
  .then((result) => port.postMessage({ ok: true, result }))
  .catch((error) => port.postMessage({ ok: false, message: String(error?.message || 'EXTRACT_FAILED') }));
