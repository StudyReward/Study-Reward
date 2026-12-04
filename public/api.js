// Tunn klient för API:t. Kastar ApiError med serverns svenska meddelande.
// Sessionen skickas uteslutande som en HttpOnly-cookie. Token lagras aldrig i
// localStorage eller nås av JavaScript.
export class ApiError extends Error {
  constructor(message, code = 'ERROR', status = 0) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  // H3.6.13: appen intygar sitt ursprung även när webbläsaren inte skickar
  // Origin/Referer. En annan sajt kan inte sätta den här headern utan en
  // CORS-förfrågan, så den fungerar som ett extra CSRF-skydd.
  const headers = { 'X-Requested-With': 'studyreward' };
  if (body) headers['Content-Type'] = 'application/json';
  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: Object.keys(headers).length ? headers : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Kunde inte nå servern. Kontrollera din anslutning och försök igen.', 'OFFLINE', 0);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(data?.error?.message || 'Något gick fel. Försök igen.', data?.error?.code || 'ERROR', response.status);
  }
  return data;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  del: (path, body) => request(path, { method: 'DELETE', body }),
};
