// Konton, lösenord, sessioner och engångstoken. Lösenord hashas med scrypt och
// sessionscookien är httpOnly så att den inte kan läsas av klient-side JavaScript.
// Sessionstoken lagras endast som SHA-256-hash i databasen, så en läsning av
// databasen avslöjar inga giltiga sessioner.
import { randomBytes, scryptSync, scrypt as scryptCallback, timingSafeEqual, randomUUID, createHash } from 'node:crypto';
import { db, nowIso, walCheckpoint } from './db.mjs';
import { forwardedProto } from './rate-limit.mjs';
import { createScryptQueue, DEFAULT_SCRYPT_QUEUE, DEFAULT_ESTIMATE_MS } from './scrypt-queue.mjs';

// H3.6.93 (LOW-2): sessionen har både ett absolut tak (30 dagar) och ett
// glidande tomgångstak (14 dagar). Utan tomgångstak levde en stulen eller
// kvarglömd token i 30 dagar även om kontot aldrig användes. Fönstret förnyas
// bara när sessionen används, och då högst en gång per halva fönstret, så en
// aktiv klient kostar normalt ingen skrivning. Värdet kan sänkas med
// SESSION_IDLE_DAYS (1–30) och kan aldrig bli längre än det absoluta taket.
const SESSION_DAYS = 30;
const SESSION_IDLE_DEFAULT_DAYS = 14;
// H3.7.02: två namn under en övergångsperiod.
//   __Host-sr_session  sätts på HTTPS. Prefixet kräver Secure, Path=/ och ingen
//                      Domain, så en angripen syskon-subdomän kan inte skriva
//                      över sessionen (cookie tossing).
//   sr_session         det gamla namnet. Läses fortfarande, så ingen pågående
//                      session loggas ut av bytet, och används på http://
//                      (t.ex. localhost) där __Host- aldrig kan sättas.
export const SESSION_COOKIE = 'sr_session';
export const HOST_SESSION_COOKIE = '__Host-sr_session';

/** Namnet som ska sättas. __Host- kräver Secure. */
export function sessionCookieName({ secure = false } = {}) {
  return secure ? HOST_SESSION_COOKIE : SESSION_COOKIE;
}

// H3.7.03: det gamla namnet accepteras inte för evigt. Efter solnedgången
// måste en klient logga in igen och får då __Host-kakan. Datumet kan flyttas
// med SESSION_LEGACY_COOKIE_UNTIL (ISO-datum), men aldrig längre än taket
// nedan – annars kunde stödet i praktiken bli permanent.
const LEGACY_COOKIE_SUNSET_DEFAULT = '2027-06-30';
const LEGACY_COOKIE_SUNSET_MAX = '2028-06-30';

/** Sista dag det gamla cookienamnet läses. */
export function legacyCookieSunset(env = process.env) {
  const fallback = Date.parse(LEGACY_COOKIE_SUNSET_DEFAULT);
  const raw = String(env.SESSION_LEGACY_COOKIE_UNTIL ?? '').trim();
  if (!raw) return fallback;
  const parsed = Date.parse(raw);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(parsed, Date.parse(LEGACY_COOKIE_SUNSET_MAX));
}

/** True så länge det gamla namnet får läsas. */
export function legacyCookieAccepted(nowMs = Date.now(), env = process.env) {
  return nowMs < legacyCookieSunset(env);
}

/**
 * Token ur ett parsatt Cookie-objekt. __Host-namnet vinner om båda finns:
 * annars kunde en gammal, vidare kaka avgöra vilken session som används.
 */
export function sessionTokenFromCookies(cookies) {
  if (!cookies) return null;
  if (cookies[HOST_SESSION_COOKIE]) return cookies[HOST_SESSION_COOKIE];
  if (!legacyCookieAccepted()) return null;
  return cookies[SESSION_COOKIE] ?? null;
}

/**
 * En kaka som flyttar en session från det gamla namnet till __Host-namnet.
 * Sätts bara över HTTPS, bara när klienten inte redan har __Host-kakan och
 * bara medan det gamla namnet fortfarande accepteras. Samma token används, så
 * ingen ny session skapas och användaren märker ingenting.
 */
export function sessionCookieUpgrade(req, token) {
  if (!token || !requestIsHttps(req)) return null;
  let cookies;
  try { cookies = parseCookies(req.headers.cookie || ''); } catch { return null; }
  if (cookies[HOST_SESSION_COOKIE]) return null;
  if (!cookies[SESSION_COOKIE]) return null;
  if (!legacyCookieAccepted()) return null;
  return sessionCookie(token, { secure: true });
}

/** Tomgångsfönstret i millisekunder. Tomt eller ogiltigt värde ger standard. */
export function sessionIdleMs(env = process.env) {
  const raw = String(env.SESSION_IDLE_DAYS ?? '').trim();
  const parsed = raw ? Number(raw) : NaN;
  const days = Number.isFinite(parsed) ? Math.trunc(parsed) : SESSION_IDLE_DEFAULT_DAYS;
  return Math.min(SESSION_DAYS, Math.max(1, days)) * 86_400_000;
}

const SESSION_ABSOLUTE_MS = SESSION_DAYS * 86_400_000;

// Kostnaden för scrypt skrivs in i hashen (scrypt$N$r$p$salt$hash) så att den
// kan höjas senare utan att gamla lösenord slutar fungera. Äldre hashar i
// formatet salt:hash verifieras fortfarande och uppgraderas vid inloggning.
//
// H3.6.57: nya hashar använder OWASP-rekommendationen N=2^17, r=8, p=1.
// N=2^14 finns kvar som verifieringsnivå eftersom hashar med den nivån redan
// är lagrade. maxmem måste rymma 128*N*r byte (128 MiB vid 2^17); 256 MiB ger
// marginal för Nodes overhead och för större keylen.
const SCRYPT_TARGET = Object.freeze({ N: 1 << 17, r: 8, p: 1, keylen: 64 });
const SCRYPT_LEGACY = Object.freeze({ N: 1 << 14, r: 8, p: 1, keylen: 64 });
const SCRYPT_MAXMEM = 256 * 1024 * 1024;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 200;

// Varje pågående scrypt-beräkning kan ta 128 MiB. Kön har både ett aktivtak
// (2 x 128 MiB) och ett tak för väntande poster, så en burst kan varken tömma
// minnet eller bygga en obegränsad Promise-kö. Beräkningen sker utanför
// event-loopen så att övriga förfrågningar fortfarande besvaras.
/**
 * Asynkron scrypt med explicita parametrar. Wrappern skrivs ut i stället för
 * promisify(), eftersom scrypt har en valfri options-parameter före callbacken
 * och promisify() då väljer fel överlagring.
 *
 * @param {string|Buffer} password
 * @param {string|Buffer} salt
 * @param {number} keylen
 * @param {{ N: number, r: number, p: number, maxmem: number }} options
 * @returns {Promise<Buffer>}
 */
const scryptAsync = (password, salt, keylen, options) => new Promise((resolve, reject) => {
  scryptCallback(password, salt, keylen, options, (error, key) => {
    if (error) reject(error);
    else resolve(key);
  });
});
// H3.6.97 (§2): den riktiga servern ger kön ett startvärde för mätningen, så
// att ett arbete som inte hinner klart inom väntetiden avvisas direkt i stället
// för att först vänta i fem sekunder. Enhetstesterna skapar kön utan värdet och
// behåller därför exakt sitt gamla beteende.
const scryptQueue = createScryptQueue({
  ...DEFAULT_SCRYPT_QUEUE,
  estimateInitialMs: DEFAULT_ESTIMATE_MS,
});
export const scryptQueueStats = scryptQueue.stats;
/** Diagnostik för avstängningsloggen: uppmätt körtid och tidiga avvisningar. */
export const scryptQueueDiagnostics = scryptQueue.diagnostics;
/**
 * H3.7.13: avbryter alla väntande lösenordsberäkningar. Anropas vid
 * kontrollerad avstängning, så att ingen väntande post kan hålla kvar arbete
 * eller en timer när databasen stängs. Aktiva beräkningar får avslutas.
 */
export const cancelScryptWaiters = scryptQueue.cancelWaiting;

/** True när parametrarna ryms i den konfigurerade maxmem-gränsen. */
function scryptFits({ N, r }) {
  return Number.isFinite(N) && Number.isFinite(r)
    && 128 * N * r <= SCRYPT_MAXMEM - 1024 * 1024;
}

function scryptKey(password, salt, { N, r, p, keylen }) {
  return scryptSync(String(password), salt, keylen, { N, r, p, maxmem: SCRYPT_MAXMEM }).toString('hex');
}

async function scryptKeyAsync(password, salt, { N, r, p, keylen }) {
  const key = await scryptAsync(String(password), salt, keylen, { N, r, p, maxmem: SCRYPT_MAXMEM });
  return key.toString('hex');
}

/**
 * Tolkar en lagrad hash. Returnerar null för allt som inte är ett känt format,
 * så att en manipulerad eller trasig rad aldrig kan tvinga fram en dyr eller
 * kastande beräkning. Parametrar som inte ryms i maxmem avvisas på samma sätt.
 */
function parsePasswordHash(stored) {
  const value = String(stored || '');
  if (value.startsWith('scrypt$')) {
    const parts = value.split('$');
    if (parts.length !== 6) return null;
    const [, rawN, rawR, rawP, salt, hash] = parts;
    const N = Number(rawN);
    const r = Number(rawR);
    const p = Number(rawP);
    if (!Number.isSafeInteger(N) || N < 1024 || N > 1 << 20) return null;
    if (!Number.isInteger(r) || r < 1 || r > 32) return null;
    if (!Number.isInteger(p) || p < 1 || p > 16) return null;
    if (!/^[a-f0-9]{32}$/i.test(salt) || !/^[a-f0-9]{64,200}$/i.test(hash)) return null;
    if (hash.length % 2 !== 0) return null;
    const params = { N, r, p, keylen: hash.length / 2 };
    if (!scryptFits(params)) return null;
    return { params, salt, hash };
  }
  // Äldre format: salt:hash. Saltet skrevs av servern och hashen är hex.
  const [salt, hash] = value.split(':');
  if (!salt || !hash) return null;
  if (!/^[a-f0-9]{64,200}$/i.test(hash) || hash.length % 2 !== 0) return null;
  if (!scryptFits(SCRYPT_LEGACY)) return null;
  return { params: SCRYPT_LEGACY, salt, hash };
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return `scrypt$${SCRYPT_TARGET.N}$${SCRYPT_TARGET.r}$${SCRYPT_TARGET.p}$${salt}$${scryptKey(password, salt, SCRYPT_TARGET)}`;
}

// H3.7.13: hashning för registrering och lösenordsåterställning är
// lågprioriterad i kön, så att en burst av dem aldrig fördröjer en inloggning.
// Den egna rehashningen efter en lyckad inloggning anger hög prioritet.
export async function hashPasswordAsync(password, { priority = 'low' } = {}) {
  const salt = randomBytes(16).toString('hex');
  return scryptQueue.run(async () => {
    const key = await scryptKeyAsync(password, salt, SCRYPT_TARGET);
    return `scrypt$${SCRYPT_TARGET.N}$${SCRYPT_TARGET.r}$${SCRYPT_TARGET.p}$${salt}$${key}`;
  }, { priority });
}

function sameHash(candidateHex, expectedHex) {
  const candidate = Buffer.from(candidateHex, 'hex');
  const expected = Buffer.from(expectedHex, 'hex');
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

export function verifyPassword(password, stored) {
  const parsed = parsePasswordHash(stored);
  if (!parsed) return false;
  try {
    return sameHash(scryptKey(password, parsed.salt, parsed.params), parsed.hash);
  } catch {
    // En trasig rad eller en beräkning som inte ryms i minnet ska ge ett
    // avslag, inte ett 500-svar.
    return false;
  }
}

// H3.6.72: en äldre hash är billigare att verifiera än en aktuell. Utan
// utjämning kan en angripare skilja ett legacy-konto från en okänd adress på
// svarstiden. Alla verifieringar får därför samma minsta körtid inne i
// scrypt-kön. (Kötiden utanför räknas inte in; 16 väntande × 450 ms / 2 aktiva
// = 3,6 s, inom kön befintliga 5-sekundersväntan.)
//
// H3.6.96: ett fast tidsgolv räcker inte. På en snabbare eller långsammare
// maskin kan den verkliga kostnaden för N=2^17 ligga över golvet, och då syns
// skillnaden mot en legacy-hash ändå (MEDIUM: hashens ålder kunde avläsas på
// svarstiden). Därför utför en hash med lägre parametrar samma scrypt-arbete
// med målkostnaden mot ett slumpat salt, och resultatet kastas. Då kostar varje
// verifiering lika mycket oavsett lagrat format, oberoende av CPU-hastighet.
const VERIFY_FLOOR_MS = 450;
const sleepMs = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** True när hashen är billigare att räkna än målkostnaden. */
function belowTargetCost({ N, r, p }) {
  return N < SCRYPT_TARGET.N || r < SCRYPT_TARGET.r || p < SCRYPT_TARGET.p;
}

/**
 * Asynkron verifiering för inloggning. Beräkningen körs i libuvs trådpool och
 * blockerar därför inte event-loopen medan den pågår. Samtidigheten är
 * begränsad så att minnesanvändningen är förutsägbar.
 */
export async function verifyPasswordAsync(password, stored) {
  const parsed = parsePasswordHash(stored);
  // Ett okänt konto använder DUMMY_HASH, som redan har målkostnad.
  if (!parsed) return false;
  // H3.7.13: inloggning och andra verifieringar har hög prioritet i kön, så en
  // registrerings- eller återställningsburst kan inte fördröja dem.
  return scryptQueue.run(async () => {
    const started = process.hrtime.bigint();
    let valid = false;
    try {
      valid = sameHash(await scryptKeyAsync(password, parsed.salt, parsed.params), parsed.hash);
    } catch {
      valid = false;
    }
    if (belowTargetCost(parsed.params)) {
      try {
        // Ett slumpat salt: arbetet får aldrig kunna användas som en hash.
        await scryptKeyAsync(password, randomBytes(16).toString('hex'), SCRYPT_TARGET);
      } catch { /* utjämningen får aldrig ändra svaret */ }
    }
    const elapsed = Number(process.hrtime.bigint() - started) / 1e6;
    if (elapsed < VERIFY_FLOOR_MS) await sleepMs(VERIFY_FLOOR_MS - elapsed);
    return valid;
  }, { priority: 'high' });
}

// Ett hash att jämföra mot när kontot inte finns, så att svarstiden blir
// densamma oavsett om e-postadressen är registrerad eller inte.
const DUMMY_HASH = hashPassword(randomBytes(24).toString('hex'));

/** Tidsutjämnad verifiering för inloggning och återbekräftelse. */
export async function verifyPasswordOrDummyAsync(password, stored) {
  return verifyPasswordAsync(password, stored || DUMMY_HASH);
}

/**
 * Verifierar ett lösenord för ett konto utan att lämna ut hashen. Används när
 * en känslig åtgärd kräver att användaren bekräftar sitt lösenord igen.
 */
export async function verifyUserPassword(userId, password) {
  const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(userId) ?? null;
  return verifyPasswordOrDummyAsync(String(password ?? ''), row?.password_hash ?? null);
}

/**
 * True när hashen är i ett äldre format eller använder svagare parametrar än
 * målet och därför bör skrivas om vid lyckad inloggning. En rad som inte kan
 * tolkas räknas också som i behov av omskrivning; inloggningen har då redan
 * verifierats mot samma rad, så en giltig hash blir aldrig omskriven av misstag.
 */
export function passwordNeedsRehash(stored) {
  const parsed = parsePasswordHash(stored);
  if (!parsed) return true;
  return parsed.params.N < SCRYPT_TARGET.N
    || parsed.params.r < SCRYPT_TARGET.r
    || parsed.params.p < SCRYPT_TARGET.p;
}

/** Returnerar ett felmeddelande om lösenordet inte uppfyller kraven. */
export function passwordProblem(value) {
  if (typeof value !== 'string') return 'Ange ett lösenord.';
  if (value.length < PASSWORD_MIN) return `Lösenordet måste vara minst ${PASSWORD_MIN} tecken.`;
  if (value.length > PASSWORD_MAX) return `Lösenordet får vara högst ${PASSWORD_MAX} tecken.`;
  if (!value.trim()) return 'Lösenordet får inte bara bestå av mellanslag.';
  return null;
}

export async function setPassword(userId, password) {
  const hash = await hashPasswordAsync(password);
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, userId);
}

/**
 * Skriver om hashen bara om den fortfarande är den som verifierades. Det stänger
 * racedörren mot en samtidig lösenordsändring: en reset som hunnit spara ett nytt
 * lösenord kan aldrig skrivas över av en äldre inloggnings rehash.
 * Returnerar 'updated' eller 'changed'.
 */
export async function rehashPasswordIfUnchanged(userId, password, expectedHash) {
  // Hög prioritet: rehashningen sker inne i en pågående inloggning.
  const next = await hashPasswordAsync(password, { priority: 'high' });
  const result = db.prepare('UPDATE users SET password_hash = ? WHERE id = ? AND password_hash = ?')
    .run(next, userId, expectedHash);
  return result.changes === 1 ? 'updated' : 'changed';
}

/**
 * Uppgraderar en svag hash efter lyckad inloggning. Fel här får aldrig kosta
 * användaren inloggningen: felet loggas och statusen blir 'error'.
 * 'changed' betyder att raden ändrades under inloggningen (t.ex. av en reset)
 * och att anroparen därför måste verifiera lösenordet mot den nya raden.
 */
export async function rehashAfterLogin(user, password, { update = rehashPasswordIfUnchanged } = {}) {
  if (!user?.id || !passwordNeedsRehash(user.password_hash)) return 'current';
  try {
    const status = await update(user.id, password, user.password_hash);
    return status === 'updated' ? 'updated' : 'changed';
  } catch (error) {
    console.error('Lösenordsuppgradering misslyckades:', /** @type {{ message?: string }} */ (error)?.message || error);
    return 'error';
  }
}

/** Kastas när e-postadressen redan finns (inklusive två samtidiga registreringar). */
export class EmailTakenError extends Error {
  constructor() {
    super('EMAIL_TAKEN');
    this.name = 'EmailTakenError';
    this.code = 'EMAIL_TAKEN';
  }
}

/** Normaliserar en e-postadress för lagring och jämförelse. */
export function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase();
}

/**
 * Skapar ett konto. Hashen beräknas asynkront innan något skrivs; först när den
 * finns sparas användare och profil i samma transaktion. En dubblett eller ett
 * hashat fel lämnar därför aldrig en halv användare eller en profil utan konto.
 * En samtidig registrering av samma adress fångas av UNIQUE-villkoret.
 */
export async function createUser(email, password, displayName) {
  const normalized = normalizeEmail(email);
  const hash = await hashPasswordAsync(password);
  const id = randomUUID();
  const ts = nowIso();
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('INSERT INTO users (id, email, password_hash, display_name, role, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, normalized, hash, displayName || null, 'student', ts);
    db.prepare('INSERT INTO profiles (user_id, track, scope, updated_at) VALUES (?, ?, ?, ?)')
      .run(id, 'grund', '7', ts);
    db.exec('COMMIT');
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    const message = String(/** @type {{ message?: string }} */ (error)?.message || '');
    if (message.includes('UNIQUE constraint failed: users.email')
      || message.includes('idx_users_email_normalized')) {
      throw new EmailTakenError();
    }
    throw error;
  }
  return getUserById(id);
}

export function getUserByEmail(email) {
  const normalized = normalizeEmail(email);
  if (!normalized) return null;
  // Nya konton lagras normaliserade. Äldre eller manuellt skapade rader kan
  // ha versaler eller blanksteg; de ska ändå kunna logga in, återställa
  // lösenordet och hindra en dubblettregistrering med samma adress.
  const exact = db.prepare('SELECT * FROM users WHERE email = ?').get(normalized);
  if (exact) return exact;
  return db.prepare(`SELECT * FROM users WHERE lower(trim(email)) = ?
    ORDER BY created_at ASC, rowid ASC LIMIT 1`).get(normalized) ?? null;
}

export function getUserById(id) {
  const row = db.prepare('SELECT id, email, display_name, role, created_at, email_verified_at FROM users WHERE id = ?').get(id);
  return row ?? null;
}

/**
 * Inbyggt ägarkonto som alltid har adminbehörighet. ADMIN_EMAIL kan användas
 * för att ge ytterligare ett konto samma behörighet.
 */
export const OWNER_ADMIN_EMAILS = Object.freeze(['nareaybar@gmail.com']);

/** Alla e-postadresser som automatiskt ska ha adminroll, normaliserade. */
export function adminEmails(env = process.env) {
  const configured = normalizeEmail(env.ADMIN_EMAIL);
  const emails = [...OWNER_ADMIN_EMAILS];
  if (configured && !emails.includes(configured)) emails.push(configured);
  return emails;
}

/** True när e-postadressen är ägarkontot eller matchar ADMIN_EMAIL, utan hänsyn till skiftläge. */
export function isAdminEmail(email, env = process.env) {
  const normalized = normalizeEmail(email);
  if (!normalized) return false;
  return adminEmails(env).includes(normalized);
}

/**
 * True för ett administratörskonto: databasrollen 'admin' eller en e-postadress
 * som matchar ADMIN_EMAIL (utan hänsyn till skiftläge).
 */
export function isAdminUser(user, env = process.env) {
  if (!user) return false;
  if (String(user.role ?? '').trim().toLowerCase() === 'admin') return true;
  return Boolean(user.email && isAdminEmail(user.email, env));
}

/**
 * Sätter rollen 'admin' i databasen när kontots e-postadress matchar
 * ADMIN_EMAIL men rollen inte redan är admin. Ett fel loggas och får aldrig
 * kosta användaren förfrågan: e-postmatchningen ger ändå adminbehörighet.
 */
export function syncAdminRole(user, env = process.env) {
  if (!user?.id || !user?.email) return user;
  if (String(user.role ?? '').trim().toLowerCase() === 'admin') return user;
  if (!isAdminEmail(user.email, env)) return user;
  try {
    // COALESCE: en äldre rad med role = NULL matchade inte `role <> 'admin'`
    // och fick därför aldrig rollen sparad. Jämförelsen tål även versaler och
    // blanksteg så att raden normaliseras en gång.
    db.prepare(`UPDATE users SET role = 'admin'
      WHERE id = ? AND lower(trim(COALESCE(role, ''))) <> 'admin'`).run(user.id);
  } catch (error) {
    console.error('Adminroll kunde inte sparas:', /** @type {{ message?: string }} */ (error)?.message || error);
  }
  return { ...user, role: 'admin' };
}

/**
 * Startmigrering: ger befintliga konton med ägar- eller ADMIN_EMAIL-adressen
 * rollen admin. Returnerar antalet uppdaterade rader.
 */
export function syncAdminRoles(env = process.env) {
  const emails = adminEmails(env);
  if (!emails.length) return 0;
  const placeholders = emails.map(() => '?').join(', ');
  return db.prepare(`UPDATE users SET role = 'admin'
    WHERE lower(trim(email)) IN (${placeholders}) AND lower(trim(COALESCE(role, ''))) <> 'admin'`)
    .run(...emails).changes;
}

export function isEmailVerified(userId) {
  const row = db.prepare('SELECT email_verified_at FROM users WHERE id = ?').get(userId);
  return Boolean(row?.email_verified_at);
}

export function markEmailVerified(userId) {
  db.prepare('UPDATE users SET email_verified_at = ? WHERE id = ? AND email_verified_at IS NULL').run(nowIso(), userId);
}

/**
 * H3.7.03: förbrukar en verifieringstoken och markerar e-postadressen i samma
 * transaktion. Tidigare kunde ett fel mellan de två skrivningarna lämna kontot
 * overifierat med en förbrukad länk: användaren kunde då varken verifiera eller
 * använda länken igen. Nu gäller antingen båda eller ingen.
 */
export function verifyEmailWithToken(token) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return null;
  const hash = hashToken(token);
  const now = nowIso();
  db.exec('BEGIN IMMEDIATE');
  try {
    const used = db.prepare(`UPDATE auth_tokens SET used_at = ?
      WHERE token_hash = ? AND purpose = 'verify' AND used_at IS NULL AND expires_at > ?`)
      .run(now, hash, now);
    if (used.changes !== 1) {
      db.exec('ROLLBACK');
      return null;
    }
    const userId = /** @type {string|null} */ (db.prepare("SELECT user_id FROM auth_tokens WHERE token_hash = ? AND purpose = 'verify' AND used_at = ?")
      .get(hash, now)?.user_id ?? null);
    if (!userId) {
      db.exec('ROLLBACK');
      return null;
    }
    db.prepare('UPDATE users SET email_verified_at = ? WHERE id = ? AND email_verified_at IS NULL').run(now, userId);
    db.exec('COMMIT');
    return userId;
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
}

// ---------------------------------------------------------------- sessioner

const hashSessionToken = (token) => createHash('sha256').update(String(token)).digest('hex');

/** Hashar en sessionstoken för uppslagning. Exporterad för sessionsfrågor. */
export function sessionTokenHash(token) {
  return hashSessionToken(token);
}

/** H3.7.03: tak för samtidiga sessioner per konto. */
export const MAX_SESSIONS_PER_USER = 20;

export function createSession(userId) {
  const token = randomBytes(32).toString('hex');
  const now = Date.now();
  const expires = new Date(now + sessionIdleMs()).toISOString();
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(hashSessionToken(token), userId, expires, new Date(now).toISOString());
  // H3.7.03: utan tak kunde ett konto samla obegränsat många sessioner (t.ex.
  // genom upprepad inloggning) och sessionsfrågan bli dyr. De äldsta tas bort
  // först; den nya sessionen finns alltid kvar. IN-satsen jämför primärnyckeln
  // och rör aldrig en annan användares rader.
  db.prepare(`DELETE FROM sessions WHERE user_id = ? AND token_hash NOT IN (
    SELECT token_hash FROM sessions WHERE user_id = ?
    ORDER BY created_at DESC, rowid DESC LIMIT ?)`)
    .run(userId, userId, MAX_SESSIONS_PER_USER);
  return { token, expires };
}

/**
 * Skapar en session bara om lösenordshashen fortfarande är den som verifierades.
 * Kontrollen och INSERT:en sker i samma IMMEDIATE-transaktion, så en samtidig
 * lösenordsåterställning kan inte hinna emellan: antingen ser vi den nya hashen
 * och nekar, eller så committar återställningen efteråt och tar bort sessionen
 * med destroyAllSessions. Returnerar null när hashen har ändrats.
 */
export function createSessionIfPasswordUnchanged(userId, expectedHash) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const current = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(userId)?.password_hash ?? null;
    if (current !== expectedHash) {
      db.exec('ROLLBACK');
      return null;
    }
    const session = createSession(userId);
    db.exec('COMMIT');
    return session;
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
}

export function destroySession(token) {
  if (!token) return;
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
}

/** Loggar ut alla enheter, t.ex. efter en lösenordsåterställning. */
export function destroyAllSessions(userId) {
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId);
}

/**
 * Förlänger tomgångsfönstret när sessionen används. Skrivningen sker först när
 * halva fönstret är förbrukat, så en aktiv klient kostar en skrivning ungefär
 * var sjunde dag (vid 14 dagars fönster) och aldrig mer än det absoluta taket.
 * Ett misslyckat förnyande får inte kosta användaren förfrågan.
 */
function touchSession(hash, session, nowMs, createdMs) {
  const idle = sessionIdleMs();
  const expiresMs = Date.parse(session.expires_at);
  if (!Number.isFinite(expiresMs) || !Number.isFinite(createdMs)) return;
  if (expiresMs - nowMs >= idle / 2) return;
  const next = Math.min(nowMs + idle, createdMs + SESSION_ABSOLUTE_MS);
  if (next <= expiresMs) return;
  try {
    db.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?')
      .run(new Date(next).toISOString(), hash);
  } catch {
    // Tiden som redan finns gäller; nästa anrop försöker förnya igen.
  }
}

function sessionFromToken(token) {
  if (!/^[a-f0-9]{64}$/i.test(String(token || ''))) return null;
  const hash = hashSessionToken(token);
  const session = db.prepare('SELECT * FROM sessions WHERE token_hash = ?').get(hash);
  if (!session) return null;
  const stored = Buffer.from(String(session.token_hash), 'hex');
  const candidate = Buffer.from(hash, 'hex');
  if (stored.length !== candidate.length || !timingSafeEqual(stored, candidate)) return null;
  const nowMs = Date.now();
  const createdMs = Date.parse(String(session.created_at));
  // Det absoluta taket räknas från när sessionen skapades, oavsett aktivitet.
  const absoluteExpired = Number.isFinite(createdMs) && nowMs >= createdMs + SESSION_ABSOLUTE_MS;
  if (/** @type {string} */ (session.expires_at) < nowIso() || absoluteExpired) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hash);
    return null;
  }
  touchSession(hash, session, nowMs, createdMs);
  const user = getUserById(session.user_id);
  if (!user) {
    // En session utan konto är alltid ogiltig. Städa bort den så att en
    // gammal rad inte blir liggande kvar (t.ex. efter en manuell radering).
    try { db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hash); } catch { /* redan borta */ }
    return null;
  }
  return { user, token };
}

export function userFromRequest(req) {
  // Endast HttpOnly-cookien. Huvudsessionens token lämnar aldrig servern och
  // kan därför inte läsas av JavaScript, localStorage eller en iframe.
  const cookies = parseCookies(req.headers.cookie || '');
  return sessionFromToken(sessionTokenFromCookies(cookies));
}

/**
 * Tolkar Cookie-headern. En trasig procentkodning ger ett kontrollerat fel
 * (code BAD_COOKIE) i stället för ett ohanterat URIError som blir 500. Anropande
 * kod svarar 400 – cookien är klientdata och får aldrig krascha en förfrågan.
 */
export function parseCookies(header) {
  const out = {};
  for (const part of String(header ?? '').split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const name = part.slice(0, idx).trim();
    const raw = part.slice(idx + 1).trim();
    let value;
    try {
      value = decodeURIComponent(raw);
    } catch {
      const error = /** @type {Error & { code?: string }} */ (new Error('BAD_COOKIE'));
      error.code = 'BAD_COOKIE';
      throw error;
    }
    out[name] = value;
  }
  return out;
}

/**
 * Bygger sessionscookien. `Secure` sätts när anropet kommer över HTTPS, så att
 * cookien aldrig skickas i klartext. Vid rensning måste attributen matcha den
 * cookie som sattes, annars kan webbläsaren behålla en död cookie.
 */
export function sessionCookie(token, { clear = false, secure = false, legacy = false } = {}) {
  // Standardläget är oförändrat: SameSite=Lax och ingen Partitioned. När appen
  // bäddas in i en annan sajt (t.ex. en förhandsvisningspanel) blockerar
  // webbläsaren en Lax-cookie som tredjepart, och då tappas sessionen direkt
  // efter inloggningen. Med COOKIE_PARTITIONED=1 sätts i stället en partitionerad
  // cookie (CHIPS), som måste vara Secure och SameSite=None. Inställningen är
  // opt-in och ska bara användas för inbäddade HTTPS-förhandsvisningar.
  const configured = String(process.env.COOKIE_SAMESITE || 'lax').trim().toLowerCase();
  const partitioned = String(process.env.COOKIE_PARTITIONED || '') === '1';
  const sameSite = partitioned
    ? 'none'
    : (['lax', 'strict', 'none'].includes(configured) ? configured : 'lax');
  const secureCookie = secure || sameSite === 'none';
  // Namnet väljs först när Secure är känt: en http://-förfrågan får det gamla
  // namnet, eftersom webbläsaren annars avvisar en __Host-kaka utan Secure.
  const cookieName = legacy ? SESSION_COOKIE : sessionCookieName({ secure: secureCookie });
  const parts = [
    `${cookieName}=${clear ? '' : token}`,
    'Path=/',
    'HttpOnly',
    `SameSite=${sameSite === 'none' ? 'None' : sameSite === 'strict' ? 'Strict' : 'Lax'}`,
  ];
  if (secureCookie) parts.push('Secure');
  if (partitioned) parts.push('Partitioned');
  // H3.6.99: cookien behåller det absoluta taket (30 dagar). Servern är den som
  // avgör: sessionen dör efter tomgångsfönstret (sessionIdleMs) även om cookien
  // finns kvar, och en aktiv session glider mot 30-dagarstaket. Ett Max-Age på
  // 14 dagar loggade ut aktiva användare trots en giltig session.
  parts.push(`Max-Age=${clear ? 0 : SESSION_DAYS * 86400}`);
  return parts.join('; ');
}

/**
 * Rensningskakor för utloggning. Över HTTPS rensas både __Host-namnet och det
 * gamla namnet, så att en kaka som sattes före bytet inte ligger kvar. Utan
 * Secure finns bara det gamla namnet.
 */
export function clearedSessionCookies({ secure = false } = {}) {
  const cookies = [sessionCookie('', { clear: true, secure })];
  if (secure) cookies.push(sessionCookie('', { clear: true, secure, legacy: true }));
  return cookies;
}

/** True när cookien bör sättas med Secure. COOKIE_SECURE=auto|1|0 styr. */
export function requestIsHttps(req) {
  const configured = String(process.env.COOKIE_SECURE || 'auto').trim().toLowerCase();
  if (['1', 'true', 'yes'].includes(configured)) return true;
  if (['0', 'false', 'no'].includes(configured)) return false;
  if (req?.socket?.encrypted) return true;
  // Bakom proxy: lita bara på X-Forwarded-Proto när proxykedjan är betrodd, och
  // då på det värde som den betrodda proxyn själv skrev (från höger i kedjan).
  const proto = forwardedProto(req);
  if (proto) return proto === 'https';
  return false;
}

/** Tar bort alla sessioner som redan gått ut, inklusive det absoluta 30-dagarstaket. */
export function deleteExpiredSessions(nowMs = Date.now()) {
  const nowText = new Date(nowMs).toISOString();
  const absoluteCutoff = new Date(nowMs - SESSION_ABSOLUTE_MS).toISOString();
  return db.prepare('DELETE FROM sessions WHERE expires_at <= ? OR created_at <= ?')
    .run(nowText, absoluteCutoff).changes;
}

/**
 * Ny token för samma konto. Används när privilegiekontexten ändras (t.ex. byte
 * av barnprofil) så att en gammal token inte kan återanvändas i det nya läget.
 * @param {string} token @param {string} userId
 * @param {{ activeChildId?: string|null }} [options]
 */
export function rotateSession(token, userId, { activeChildId = null } = {}) {
  // Bytet sker i en transaktion: om den nya sessionen inte kan skapas behåller
  // användaren sin gamla giltiga session i stället för att bli utloggad.
  db.exec('BEGIN IMMEDIATE');
  try {
    if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
    const session = createSession(userId);
    if (activeChildId) {
      db.prepare('UPDATE sessions SET active_child_id = ? WHERE token_hash = ?').run(activeChildId, hashSessionToken(session.token));
    }
    db.exec('COMMIT');
    return session;
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
}

export function deleteAccount(userId) {
  // question_rewards saknar foreign key till users (nyckeln är learner), så
  // raderna måste tas bort explicit. Annars blir de kvar som orphan-data efter
  // en kontoradering. Andra användares belöningar rörs inte.
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare("DELETE FROM question_rewards WHERE learner_kind = 'user' AND learner_id = ?").run(userId);
    db.prepare(`DELETE FROM question_rewards
      WHERE learner_kind = 'child' AND learner_id IN (SELECT id FROM children WHERE parent_user_id = ?)`).run(userId);
    // Betalningshistoriken bevaras anonymt. Orderraderna behövs för bokföring,
    // återbetalningar och tvister och innehåller inga personuppgifter utöver
    // kontokopplingen. Prenumerationer (behörigheten) kaskadraderas som vanligt.
    // Uppdateringen görs explicit även om foreign key-regeln skulle göra samma
    // sak, så att livscykeln framgår av raderingskoden.
    db.prepare('UPDATE payment_orders SET user_id = NULL WHERE user_id = ?').run(userId);
    db.prepare('UPDATE payment_disputes SET user_id = NULL WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM users WHERE id = ?').run(userId);
    db.exec('COMMIT');
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
  // Efter en lyckad commit får WAL trunkeras, så att raderat innehåll inte
  // ligger kvar i WAL-filen. En upptagen databas skjuter upp städningen.
  walCheckpoint('radering av konto');
}

// ---------------------------------------------------------------- engångstoken
// Token skickas i klartext till användaren (via e-post) men lagras endast som
// SHA-256, så en läsning av databasen avslöjar inga giltiga länkar.

const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex');

export function createAuthToken(userId, purpose, minutes) {
  const token = randomBytes(32).toString('hex');
  db.prepare('INSERT INTO auth_tokens (id, user_id, purpose, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(randomUUID(), userId, purpose, hashToken(token), new Date(Date.now() + minutes * 60_000).toISOString(), nowIso());
  return token;
}

/**
 * Förbrukar en token och returnerar användarens id, eller null.
 *
 * Täckningen sker med en enda villkorad UPDATE i en IMMEDIATE-transaktion.
 * Två samtidiga anrop kan därför aldrig båda se token som oanvänd och båda
 * lyckas: bara det anrop vars UPDATE faktiskt ändrar raden (changes === 1) får
 * användarens id. Tidigare lästes raden först och markerades sedan, vilket
 * lämnade ett fönster mellan kontrollen och skrivningen (TOCTOU).
 */
export function consumeAuthToken(token, purpose) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return null;
  const hash = hashToken(token);
  const now = nowIso();
  db.exec('BEGIN IMMEDIATE');
  try {
    const used = db.prepare(`UPDATE auth_tokens SET used_at = ?
      WHERE token_hash = ? AND purpose = ? AND used_at IS NULL AND expires_at > ?`)
      .run(now, hash, purpose, now);
    /** @type {string|null} */
    let userId = null;
    if (used.changes === 1) {
      userId = /** @type {string|null} */ (db.prepare('SELECT user_id FROM auth_tokens WHERE token_hash = ? AND purpose = ? AND used_at = ?')
        .get(hash, purpose, now)?.user_id ?? null);
    }
    db.exec('COMMIT');
    return userId;
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
}

/**
 * H3.6.97: städar engångstoken som aldrig kan användas igen.
 *
 * Tidigare raderades aldrig några auth_tokens-rader, så tabellen växte med
 * varje verifieringsmejl och lösenordsåterställning. Funktionen tar bort
 *  - token vars expires_at har passerat (oanvänd eller använd), och
 *  - använda token som är äldre än karenstiden (7 dagar) för spårbarhet.
 *
 * Arbetet är begränsat per anrop: högst `batchSize` rader i varje grupp, så en
 * stor tabell ger korta skrivningar som WAL kan checkpointa utan att blockera
 * inloggningar. Anropas med jämna mellanrum; nästa anrop tar nästa omgång.
 * Oanvända, ännu giltiga token rörs aldrig. En token som redan är använd
 * avvisas av consumeAuthToken oavsett om raden finns kvar.
 */
export const AUTH_TOKEN_CLEANUP_DEFAULTS = Object.freeze({
  batchSize: 500,
  usedRetentionDays: 7,
  maxBatchSize: 5_000,
});

export function cleanupExpiredAuthTokens({
  batchSize = AUTH_TOKEN_CLEANUP_DEFAULTS.batchSize,
  usedRetentionDays = AUTH_TOKEN_CLEANUP_DEFAULTS.usedRetentionDays,
  now = new Date(),
} = {}) {
  const limit = Math.min(
    AUTH_TOKEN_CLEANUP_DEFAULTS.maxBatchSize,
    Math.max(1, Math.trunc(Number(batchSize)) || AUTH_TOKEN_CLEANUP_DEFAULTS.batchSize),
  );
  const retention = Number.isFinite(Number(usedRetentionDays))
    ? Math.max(0, Number(usedRetentionDays))
    : AUTH_TOKEN_CLEANUP_DEFAULTS.usedRetentionDays;
  const nowIsoText = now.toISOString();
  const usedBefore = new Date(now.getTime() - retention * 24 * 60 * 60_000).toISOString();
  // Två separata, parameteriserade DELETE med LIMIT via en subfråga. LIMIT på
  // DELETE kräver SQLITE_ENABLE_UPDATE_DELETE_LIMIT, som inte är garanterad,
  // så raderna väljs med rowid i stället.
  const expired = db.prepare(`DELETE FROM auth_tokens WHERE rowid IN (
    SELECT rowid FROM auth_tokens WHERE expires_at <= ? LIMIT ?)`).run(nowIsoText, limit).changes;
  const used = db.prepare(`DELETE FROM auth_tokens WHERE rowid IN (
    SELECT rowid FROM auth_tokens
    WHERE used_at IS NOT NULL AND used_at <= ? AND expires_at > ? LIMIT ?)`).run(usedBefore, nowIsoText, limit).changes;
  return { removed: Number(expired) + Number(used), expired: Number(expired), used: Number(used), limit };
}

/** Ogiltigförklarar alla oanvända tokens av en viss typ för ett konto. */
/**
 * Sätter ett nytt lösenord med en engångstoken, atomiskt.
 *
 * Hashen beräknas asynkront **innan** transaktionen. Först därefter, i en enda
 * IMMEDIATE-transaktion, förbrukas token, lösenordet skrivs, alla sessioner tas
 * bort och övriga oanvända reset-token ogiltigförklaras. Två samtidiga anrop med
 * samma token kan därför inte båda lyckas, och ett hashfel lämnar varken en
 * förbrukad token eller ett halvt lösenordsbyte efter sig.
 *
 * Returnerar { status: 'ok', userId } eller { status: 'bad_token' }.
 */
export async function resetPasswordWithToken(token, password, {
  now = nowIso,
  hash = hashPasswordAsync,
} = {}) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return { status: 'bad_token' };
  const tokenHash = hashToken(token);
  // now() och hash() är injicerade enbart för deterministiska tester. I drift
  // används alltid nowIso och hashPasswordAsync; ingen förfrågan kan styra dem.
  const checkedAt = now();
  // Billig kontroll före den dyra hashningen: en ogiltig token ska aldrig kunna
  // starta en scrypt-beräkning.
  const row = db.prepare(`SELECT user_id FROM auth_tokens
    WHERE token_hash = ? AND purpose = 'reset' AND used_at IS NULL AND expires_at > ?`)
    .get(tokenHash, checkedAt);
  if (!row) return { status: 'bad_token' };

  const nextHash = await hash(password);

  db.exec('BEGIN IMMEDIATE');
  try {
    // Tiden läses om efter den asynkrona hashningen: en token som hann gå ut
    // medan beräkningen pågick får inte förbrukas på ett gammalt tidsvärde.
    const committedAt = now();
    const used = db.prepare(`UPDATE auth_tokens SET used_at = ?
      WHERE token_hash = ? AND purpose = 'reset' AND used_at IS NULL AND expires_at > ?`)
      .run(committedAt, tokenHash, committedAt);
    if (used.changes !== 1) {
      db.exec('ROLLBACK');
      return { status: 'bad_token' };
    }
    const changed = db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(nextHash, row.user_id);
    if (changed.changes !== 1) {
      db.exec('ROLLBACK');
      return { status: 'bad_token' };
    }
    // Alla enheter loggas ut när lösenordet byts.
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(row.user_id);
    // Andra oanvända reset-länkar för samma konto blir ogiltiga.
    db.prepare("DELETE FROM auth_tokens WHERE user_id = ? AND purpose = 'reset' AND used_at IS NULL").run(row.user_id);
    db.exec('COMMIT');
    return { status: 'ok', userId: row.user_id };
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
}

export function revokeAuthTokens(userId, purpose) {
  db.prepare('DELETE FROM auth_tokens WHERE user_id = ? AND purpose = ? AND used_at IS NULL').run(userId, purpose);
}
