// Worker som kör dokumenttolkningen utanför huvudtråden. Huvudprocessen kan
// avbryta arbetet vid tidsgräns och worker-minnet är begränsat, så en illvillig
// fil kan varken blockera event-loopen eller äta upp serverns minne.
import { parentPort, workerData } from 'node:worker_threads';
import { extractDocument } from './extract-core.mjs';

const buffer = Buffer.from(workerData.buffer);

extractDocument(buffer, workerData.kind)
  .then((result) => parentPort.postMessage({ ok: true, result }))
  .catch((error) => parentPort.postMessage({ ok: false, message: String(error?.message || 'EXTRACT_FAILED') }));
