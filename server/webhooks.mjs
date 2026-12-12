// Utgående webhooks till kundernas egna system.
//
// Svix sköter signering enligt Standard Webhooks, återförsök, endpoints och
// leveransloggar. Här skickas StudyRewards viktigaste händelser som meddelanden
// till en Svix-applikation per konto. Sätt SVIX_API_KEY för att aktivera.
import { Svix } from 'svix';
import { deliveryErrorCode } from './outbox-error.mjs';

const APP_PREFIX = 'studyreward_';
/** @type {{ key: string | null, serverUrl: string | null, client: InstanceType<typeof Svix> | null }} */
let cachedClient = { key: null, serverUrl: null, client: null };
const appIds = new Map();

const apiKey = () => String(process.env.SVIX_API_KEY || '').trim();

/**
 * Testsviten pekar Svix mot en lokal attrapp, så att hela leveransflödet kan
 * prövas utan nätverk. Adressen används bara när NODE_ENV är exakt "test"; i
 * alla andra miljöer används riktig Svix, så en attrapp kan aldrig aktiveras i
 * drift.
 */
const serverUrl = () => (process.env.NODE_ENV === 'test' && process.env.SVIX_SERVER_URL
  ? String(process.env.SVIX_SERVER_URL)
  : null);

/** True när servern har en Svix-nyckel och kan skicka webhooks. */
export const webhooksConfigured = () => Boolean(apiKey());

function client() {
  const key = apiKey();
  if (!key) return null;
  const url = serverUrl();
  if (cachedClient.key !== key || cachedClient.serverUrl !== url) {
    cachedClient = { key, serverUrl: url, client: new Svix(key, url ? { serverUrl: url } : {}) };
  }
  return cachedClient.client;
}

// Ett konto = en Svix-applikation, så varje kunds endpoints och
// leveransloggar hålls åtskilda.
const appUid = (userId) => `${APP_PREFIX}${String(userId).replace(/[^A-Za-z0-9_-]/g, '')}`;

async function applicationId(svix, userId) {
  const uid = appUid(userId);
  if (appIds.has(uid)) return appIds.get(uid);
  const app = await svix.application.getOrCreate({ name: `StudyReward ${userId}`, uid });
  appIds.set(uid, app.id);
  return app.id;
}

const eventIdFor = (eventType, key) => `${eventType}-${key}`
  .replace(/[^A-Za-z0-9_-]/g, '-')
  .slice(0, 256);

// ---------------------------------------------------------------- PII (H3.6.97)
//
// Ett webhook-payload ska bara innehålla det mottagaren behöver för att göra
// sitt jobb. En e-postadress och ett visningsnamn behövs aldrig för att koppla
// händelsen till rätt konto – kontots id räcker. Anropande kod ska redan ha
// lämnat dem utanför payloaden; den här funktionen är ett skyddsnät så att en
// framtida anropare inte kan läcka dem av misstag.

// E-post är alltid en personuppgift och tas bort var den än ligger.
const ALWAYS_PERSONAL = new Set(['email', 'e-post', 'epost', 'phone', 'telefon', 'address', 'adress']);
// Namnfält tas bort när de beskriver en person (user/learner/student/barn).
// Samma nyckel kan vara ofarlig på andra ställen (t.ex. ett partnernamn).
const PERSONAL_OBJECTS = new Set(['user', 'learner', 'student', 'child', 'parent', 'account']);
const NAME_FIELDS = new Set(['name', 'namn', 'display_name', 'displayName', 'fullName',
  'full_name', 'first_name', 'last_name', 'firstName', 'lastName', 'förnamn', 'efternamn']);

function minimizeValue(key, value, depth) {
  if (value === null || typeof value !== 'object') return value;
  if (depth > 8) return null;
  if (Array.isArray(value)) return value.map((item) => minimizeValue(key, item, depth + 1));
  const dropNames = PERSONAL_OBJECTS.has(key);
  const out = {};
  for (const [childKey, childValue] of Object.entries(value)) {
    if (ALWAYS_PERSONAL.has(childKey)) continue;
    if (dropNames && NAME_FIELDS.has(childKey)) continue;
    out[childKey] = minimizeValue(childKey, childValue, depth + 1);
  }
  return out;
}

/**
 * Returnerar en minimerad kopia av payloaden. Ingenting muteras: anroparens
 * objekt och den sparade outbox-raden är oförändrade. Djupet är begränsat så
 * att en oväntad cykel inte kan hänga servern. Namnfält tas bara bort när de
 * sitter i ett personobjekt (user/learner/barn), så t.ex. ett partnernamn finns
 * kvar.
 */
export function minimizeWebhookPayload(payload) {
  return minimizeValue('payload', payload ?? {}, 0) ?? {};
}

/**
 * Skickar en signerad webhook via Svix. `key` gör händelsen idempotent:
 * samma nyckel ger högst ett meddelande per applikation.
 * Returnerar { sent: false } när SVIX_API_KEY saknas.
 */
/**
 * @param {unknown} userId  (TEXT-id; kan komma från en otypad SQL-rad)
 * @param {unknown} eventType  (TEXT; normaliseras till sträng nedan)
 * @param {unknown} payload
 * @param {{ key?: string | null }} [options]
 */
export async function sendWebhookEvent(userId, eventType, payload, { key = null } = {}) {
  const type = String(eventType ?? '');
  const svix = client();
  if (!svix) return { sent: false, reason: 'NOT_CONFIGURED' };
  const appId = await applicationId(svix, userId);
  // PII-minimering sker precis före leveransen, så att både direkta anrop och
  // outboxens rader omfattas. Händelsetyp, eventId och taggar är oförändrade.
  const safePayload = minimizeWebhookPayload(payload);
  const message = await svix.message.create(appId, {
    eventType: type,
    eventId: key ? eventIdFor(type, key) : null,
    payload: { ...safePayload, type, createdAt: new Date().toISOString() },
    tags: [type],
  });
  return { sent: true, messageId: message.id, appId };
}

/**
 * Skickar i bakgrunden så att en webhook aldrig kan stoppa appens eget svar.
 * Fel loggas på servern. Svix hanterar återförsök för meddelanden som skickats.
 */
export function emitWebhookEvent(userId, eventType, payload, options = {}) {
  if (!webhooksConfigured() || !userId) return;
  sendWebhookEvent(userId, eventType, payload, options)
    // Bara en kontrollerad kod hamnar i loggen. Leverantörens meddelande kan
    // innehålla endpoint-adresser eller delar av en nyckel.
    .catch((error) => console.error(`Svix ${eventType}: ${deliveryErrorCode(error)}`));
}
