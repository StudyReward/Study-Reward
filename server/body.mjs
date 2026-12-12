// Request-body: gränser, läsning och JSON-policy på ett ställe.
//
// H3.7.17: stream-kontraktet och JSON-policyn låg tidigare i två moduler, och
// index.mjs ägde felklassen. Nu äger den här modulen hela vägen från socket
// till färdig JSON. Den importerar bara HttpError, så det finns ingen cykel.
//
// Kontrakt: 'end' ger kroppen; 'close' efter en komplett kropp ger kroppen;
// 'close' före en komplett kropp ger 400 REQUEST_ABORTED. Fler event efter
// första slutet gör ingenting. Klientfel blir 400, okända fel skickas vidare.
// Lyssnare tas bort vid slut; en overksam 'error'-lyssnare lämnas kvar.
// Tom JSON-kropp ger {}, ogiltig JSON ger 400 BAD_JSON.

import { HttpError } from './http-error.mjs';

// JSON-API:er behöver aldrig mer än så här; uppladdningar har egen gräns.
export const MAX_JSON_BODY = 1024 * 1024;
// Autentiseringsbodyn innehåller bara e-post, lösenord och token. Ett litet tak
// gör att en anstormning mot login/register/reset inte kan buffra 1 MiB per
// anslutning innan intagskontrollen ens har fått chansen.
export const MAX_AUTH_JSON_BODY = 16 * 1024;
// Stripe skickar små händelser. Taket gäller innan något buffras.
export const MAX_WEBHOOK_BODY = 1024 * 1024;
// Uppladdningskroppen är JSON med base64. Filen får vara 15 MiB, så kroppen
// behöver plats för kodningen ovanpå.
export const MAX_UPLOAD_BODY = 25 * 1024 * 1024;

const CLIENT_ABORT_CODES = new Set([
  'ECONNRESET',
  'ECONNABORTED',
  'EPIPE',
  'ETIMEDOUT',
  'ERR_STREAM_PREMATURE_CLOSE',
]);

const ignoreLateError = () => {};

/**
 * Läser en rå request-body med hård storleks- och tidsgräns.
 * @param {import('node:http').IncomingMessage} req
 * @param {number} limit
 * @param {number} [timeoutMs]
 * @returns {Promise<Buffer>}
 */
export function readRawBody(req, limit, timeoutMs = 0) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let settled = false;
    /** @type {ReturnType<typeof setTimeout> | null} */
    let timer = null;
    const chunks = [];

    function cleanup() {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      req.off?.('data', onData);
      req.off?.('end', complete);
      req.off?.('close', onClose);
      req.off?.('error', onError);
      // Ett sent socketfel efter att löftet är klart får aldrig bli ett
      // ohanterat 'error'-event som stänger processen.
      req.on?.('error', ignoreLateError);
    }

    function settle(fn, value) {
      if (settled) return;
      settled = true;
      cleanup();
      fn(value);
    }

    function fail(error) {
      settle(reject, error);
    }

    function complete() {
      settle(resolve, Buffer.concat(chunks));
    }

    function onData(chunk) {
      if (settled) return;
      size += chunk.length;
      if (size > limit) {
        // Sluta buffra direkt. Svaret skickas innan anslutningen stängs.
        req.pause?.();
        fail(new HttpError(413, 'TOO_LARGE', 'Förfrågan är för stor.'));
        return;
      }
      chunks.push(chunk);
    }

    function onClose() {
      if (settled) return;
      // Node kan avfyra 'close' innan 'end' när klienten stänger skrivsidan
      // direkt efter kroppen. En komplett kropp är inte ett avbrott.
      if (req.complete) {
        complete();
        return;
      }
      const declared = Number(req.headers?.['content-length']);
      if (Number.isInteger(declared) && declared >= 0 && size >= declared) {
        complete();
        return;
      }
      fail(new HttpError(400, 'REQUEST_ABORTED', 'Förfrågan avbröts.'));
    }

    function onError(error) {
      if (settled) return;
      const code = String(error?.code ?? '');
      if (CLIENT_ABORT_CODES.has(code) || error?.name === 'AbortError') {
        fail(new HttpError(400, 'REQUEST_ABORTED', 'Förfrågan avbröts.'));
        return;
      }
      fail(error);
    }

    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        req.pause?.();
        fail(new HttpError(408, 'REQUEST_TIMEOUT', 'Förfrågan tog för lång tid.'));
      }, timeoutMs);
      if (typeof timer.unref === 'function') timer.unref();
    }

    req.on('data', onData);
    req.on('end', complete);
    req.on('close', onClose);
    req.on('error', onError);
  });
}

/**
 * Läser och tolkar en JSON-body på samma rå-läsare som webhooken använder.
 * @param {import('node:http').IncomingMessage} req
 * @param {{ limit?: number, timeoutMs?: number, tooLargeMessage?: string }} [options]
 */
export async function readJsonBody(req, { limit = MAX_JSON_BODY, timeoutMs = 0, tooLargeMessage = '' } = {}) {
  let buffer;
  try {
    buffer = await readRawBody(req, limit, timeoutMs);
  } catch (error) {
    if (tooLargeMessage && error instanceof HttpError && error.status === 413) {
      throw new HttpError(413, 'TOO_LARGE', tooLargeMessage);
    }
    throw error;
  }
  if (!buffer.length) return {};
  try {
    return JSON.parse(buffer.toString('utf8'));
  } catch {
    throw new HttpError(400, 'BAD_JSON', 'Ogiltig JSON i förfrågan.');
  }
}
