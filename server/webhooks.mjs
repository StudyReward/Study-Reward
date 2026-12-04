// Utgående webhooks till kundernas egna system.
//
// Svix sköter signering enligt Standard Webhooks, återförsök, endpoints och
// leveransloggar. Här skickas StudyRewards viktigaste händelser som meddelanden
// till en Svix-applikation per konto. Sätt SVIX_API_KEY för att aktivera.
import { Svix } from 'svix';

const APP_PREFIX = 'studyreward_';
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

/**
 * Skickar en signerad webhook via Svix. `key` gör händelsen idempotent:
 * samma nyckel ger högst ett meddelande per applikation.
 * Returnerar { sent: false } när SVIX_API_KEY saknas.
 */
export async function sendWebhookEvent(userId, eventType, payload, { key } = {}) {
  const svix = client();
  if (!svix) return { sent: false, reason: 'NOT_CONFIGURED' };
  const appId = await applicationId(svix, userId);
  const message = await svix.message.create(appId, {
    eventType,
    eventId: key ? eventIdFor(eventType, key) : null,
    payload: { ...payload, type: eventType, createdAt: new Date().toISOString() },
    tags: [eventType],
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
    .catch((error) => console.error(`Svix ${eventType}:`, error?.message || error));
}
