// Tunn klient för API:t. Kastar ApiError med serverns svenska meddelande.
// Sessionen skickas både som cookie och som bearer-token. Cookies kan blockeras
// när appen visas i en iframe på en annan sajt, och då håller token kvar inloggningen.
const TOKEN_KEY = 'sr_token';
let memoryToken = null;

function readToken() {
  if (memoryToken) return memoryToken;
  try {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (stored) memoryToken = stored;
  } catch { /* localStorage kan vara blockerat */ }
  return memoryToken;
}

export function setToken(token) {
  memoryToken = token || null;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch { /* ignoreras – minnet räcker för stunden */ }
}

export function clearToken() {
  setToken(null);
}

export class ApiError extends Error {
  constructor(message, code = 'ERROR', status = 0) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  const token = readToken();
  if (token) headers.Authorization = `Bearer ${token}`;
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
  if (data?.token) setToken(data.token);
  if (path === '/api/auth/me' && data && data.user == null) clearToken();
  if (response.ok && path === '/api/auth/logout') clearToken();
  if (!response.ok) {
    if (response.status === 401) clearToken();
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
