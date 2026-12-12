// Rå request-body för Stripe-webhooken.
//
// H3.7.15 (M-1): den tidigare varianten i server/index.mjs kunde lämna ett
// väntande löfte när 'close' kom efter en komplett kropp men före 'end'.
// Webhooken väntade då till sin tidsgräns (10 s), svarade 408 och loggade ett
// falskt serverfel. Läsaren nedan har en enda väg till ett slut: antingen en
// komplett kropp eller ett fel. Den kan därför aldrig bli hängande.
//
// Kontrakt:
//   • 'end' ger hela kroppen.
//   • 'close' efter en komplett kropp (req.complete eller alla deklarerade
//     byte) ger hela kroppen, precis som 'end' skulle ha gjort.
//   • 'close' före en komplett kropp ger HttpError 400 REQUEST_ABORTED.
//   • Flera 'close'/'abort'/'error' efter första slutet gör ingenting.
//   • En klientåterställning (ECONNRESET m.fl.) blir REQUEST_ABORTED, inte ett
//     serverfel. Ett okänt streamfel skickas vidare oförändrat.
//   • Lyssnare tas bort när löftet är klart. En overksam 'error'-lyssnare lämnas
//     kvar, så att ett sent socketfel inte blir ett ohanterat 'error'-event.
//
// Felklassen skickas in av anroparen, så att server/index.mjs behåller sin
// HttpError och HTTP-lagret kan mappa status och kod som förut.

const CLIENT_ABORT_CODES = new Set([
  'ECONNRESET',
  'ECONNABORTED',
  'EPIPE',
  'ETIMEDOUT',
  'ERR_STREAM_PREMATURE_CLOSE',
]);

const ignoreLateError = () => {};

/**
 * Skapar en läsare för råa request-bodyer.
 * @param {(status: number, code: string, message: string) => Error} makeError
 */
export function createRawBodyReader(makeError) {
  if (typeof makeError !== 'function') throw new TypeError('makeError måste vara en funktion');
  const errorFor = (status, code, message) => makeError(status, code, message);

  return (req, limit, timeoutMs = 0) => new Promise((resolve, reject) => {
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
        fail(errorFor(413, 'TOO_LARGE', 'Förfrågan är för stor.'));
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
      fail(errorFor(400, 'REQUEST_ABORTED', 'Förfrågan avbröts.'));
    }

    function onError(error) {
      if (settled) return;
      const code = String(error?.code ?? '');
      if (CLIENT_ABORT_CODES.has(code) || error?.name === 'AbortError') {
        fail(errorFor(400, 'REQUEST_ABORTED', 'Förfrågan avbröts.'));
        return;
      }
      fail(error);
    }

    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        req.pause?.();
        fail(errorFor(408, 'REQUEST_TIMEOUT', 'Förfrågan tog för lång tid.'));
      }, timeoutMs);
      if (typeof timer.unref === 'function') timer.unref();
    }

    req.on('data', onData);
    req.on('end', complete);
    req.on('close', onClose);
    req.on('error', onError);
  });
}
