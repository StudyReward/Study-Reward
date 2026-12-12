// HTTP-fel som alla lager får kasta. Klassen har ingen beroenden, så både
// body-läsaren och server/index.mjs kan importera den utan cykel.
export class HttpError extends Error {
  constructor(status, code, message, extra = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.extra = extra;
  }
}
