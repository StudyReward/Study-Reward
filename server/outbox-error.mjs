// H3.6.93 (LOW-7): ett leveransfel från Svix får inte sparas eller visas som rå
// text. Providerns meddelande kan innehålla endpoint-adresser, interna
// värdnamn eller delar av en nyckel, och texten visas för en administratör i
// outbox-listan. Här översätts felet till en kort, kontrollerad kod. Modulen
// importerar ingen databas, så den kan prövas direkt i en enhetstest.

/** HTTP-statusen bakom ett leveransfel, eller null när felet saknar status. */
export function httpStatusOf(error) {
  const value = Number(error?.code ?? error?.statusCode ?? error?.response?.status);
  return Number.isInteger(value) ? value : null;
}

/**
 * Tidsgränsen för en leverans. Felet får en egen kod, annars klassas det som
 * SVIX_ERROR: `new Error('SVIX_TIMEOUT')` har ingen `.code`, så texten i
 * meddelandet räcker inte för att känna igen felet.
 */
export function deliveryTimeoutError() {
  const error = /** @type {Error & { code?: string }} */ (new Error('SVIX_TIMEOUT'));
  error.name = 'TimeoutError';
  error.code = 'SVIX_TIMEOUT';
  return error;
}

/**
 * Kort och kontrollerad felkod för outboxen. Kända Svix-fel blir
 * SVIX_HTTP_<status> eller SVIX_TIMEOUT; allt annat blir SVIX_ERROR. Ingen
 * text från providern, inga adresser och inga hemligheter sparas.
 */
export function deliveryErrorCode(error) {
  const status = httpStatusOf(error);
  if (status !== null && status >= 100 && status <= 599) return `SVIX_HTTP_${status}`;
  const code = String(error?.code ?? error?.name ?? '').trim();
  if (code === 'SVIX_TIMEOUT' || /^[A-Z][A-Z0-9_]{1,39}$/.test(code)) return code;
  return 'SVIX_ERROR';
}
