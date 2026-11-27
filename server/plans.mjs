// Abonnemang, priser och AI-gränser. Allt räknas på servern: klienten kan aldrig
// sätta sin egen plan, ändra priset eller förlänga en period.
import crypto from 'node:crypto';
import { db, newId, nowIso } from './db.mjs';
import { emitWebhookEvent } from './webhooks.mjs';

/**
 * Priserna är desamma som i produktbeskrivningen. Beloppen lagras i öre för att
 * undvika avrundningsfel. Varje köp är ett engångsköp för en fast period – det
 * finns ingen automatisk förnyelse och därför ingen uppsägningstid.
 */
export const PLANS = [
  { id: '1m', months: 1, label: '1 månad', totalOre: 4_900, perMonthOre: 4_900 },
  { id: '3m', months: 3, label: '3 månader', totalOre: 13_900, perMonthOre: 4_633 },
  { id: '6m', months: 6, label: '6 månader', totalOre: 27_900, perMonthOre: 4_650 },
];

const monthlyFull = PLANS[0].totalOre;

export const planById = (id) => PLANS.find((plan) => plan.id === id) ?? null;

export const planSummary = (plan) => ({
  id: plan.id,
  months: plan.months,
  label: plan.label,
  totalOre: plan.totalOre,
  totalKr: plan.totalOre / 100,
  perMonthOre: plan.perMonthOre,
  perMonthKr: Math.round(plan.perMonthOre) / 100,
  savingOre: Math.max(0, monthlyFull * plan.months - plan.totalOre),
  savingKr: Math.max(0, monthlyFull * plan.months - plan.totalOre) / 100,
  autoRenew: false,
});

export const priceList = () => PLANS.map(planSummary);

/** Betalningsleverantören är valfri: utan nyckel visas ett tydligt meddelande. */
export const paymentsConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);

export function subscriptionRow(userId) {
  return db.prepare(`SELECT * FROM subscriptions
    WHERE user_id = ? AND status = 'active' AND expires_at > ?
    ORDER BY expires_at DESC LIMIT 1`).get(userId, nowIso()) ?? null;
}

export function subscriptionFor(userId) {
  const row = subscriptionRow(userId);
  if (!row) return { premium: false, plan: null, expiresAt: null, daysLeft: 0 };
  const msLeft = new Date(row.expires_at).getTime() - Date.now();
  return {
    premium: true,
    plan: planById(row.plan_id) ? planSummary(planById(row.plan_id)) : { id: row.plan_id, months: row.months, totalOre: row.price_ore },
    source: row.source,
    startedAt: row.starts_at,
    expiresAt: row.expires_at,
    daysLeft: Math.max(0, Math.ceil(msLeft / 86_400_000)),
    autoRenew: false,
  };
}

export const isPremium = (userId) => Boolean(subscriptionRow(userId));

/**
 * Aktiverar en period. `reference` är unik (Stripe-session eller kod) så att
 * samma köp aldrig kan aktiveras två gånger.
 */
export function activate(userId, planId, { source, reference = null, months = null, priceOre = null } = {}) {
  const plan = planById(planId);
  if (!plan) throw new Error('Okänd plan');
  if (reference) {
    const existing = db.prepare('SELECT * FROM subscriptions WHERE reference = ?').get(reference);
    if (existing) return { subscription: existing, created: false };
  }
  const now = new Date();
  const current = subscriptionRow(userId);
  // En ny period börjar när den gamla tar slut, så inga dagar går förlorade.
  const startsAt = current && new Date(current.expires_at) > now ? new Date(current.expires_at) : now;
  const expires = new Date(startsAt);
  expires.setUTCMonth(expires.getUTCMonth() + (months ?? plan.months));
  const id = newId();
  db.prepare(`INSERT INTO subscriptions
    (id, user_id, plan_id, months, price_ore, source, reference, status, starts_at, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)`)
    .run(id, userId, plan.id, months ?? plan.months, priceOre ?? plan.totalOre, source, reference, startsAt.toISOString(), expires.toISOString(), nowIso());
  const subscription = db.prepare('SELECT * FROM subscriptions WHERE id = ?').get(id);
  // Premium aktiveras via kort, faktura eller kod. Alla vägar slutar här, så
  // kunden får samma signerade webhook oavsett betalsätt.
  emitWebhookEvent(userId, 'subscription.activated', {
    user: { id: userId },
    subscription: {
      id: subscription.id,
      planId: subscription.plan_id,
      months: subscription.months,
      source: subscription.source,
      startsAt: subscription.starts_at,
      expiresAt: subscription.expires_at,
    },
  }, { key: `subscription-${subscription.id}` });
  return { subscription, created: true };
}

// ---------------------------------------------------------------- ordrar

/** En order är ett köp som ännu inte aktiverat Premium. */
function orderPayload(row) {
  if (!row) return null;
  const plan = planById(row.plan_id);
  return {
    id: row.id,
    planId: row.plan_id,
    planLabel: plan?.label ?? `${row.months} månader`,
    months: row.months,
    amountOre: row.amount_ore,
    amountKr: row.amount_ore / 100,
    method: row.method,
    reference: row.reference,
    status: row.status,
    providerRef: row.provider_ref,
    note: row.note,
    createdAt: row.created_at,
    paidAt: row.paid_at,
    expiresAt: row.expires_at,
  };
}

export const orderById = (id) => db.prepare('SELECT * FROM payment_orders WHERE id = ?').get(id) ?? null;
export const orderPayloadById = (id) => orderPayload(orderById(id));

export function createOrder(userId, planId, method = 'invoice') {
  const plan = planById(planId);
  if (!plan) {
    const error = new Error('PLAN_NOT_FOUND');
    error.code = 'PLAN_NOT_FOUND';
    throw error;
  }
  if (!['stripe', 'invoice'].includes(method)) {
    const error = new Error('BAD_METHOD');
    error.code = 'BAD_METHOD';
    throw error;
  }
  const id = newId();
  const reference = `SR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const created = new Date();
  // En obetald order gäller i sju dagar, sedan måste eleven börja om.
  const expires = new Date(created.getTime() + 7 * 86_400_000);
  db.prepare(`INSERT INTO payment_orders
    (id, user_id, plan_id, months, amount_ore, method, reference, status, created_at, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`)
    .run(id, userId, plan.id, plan.months, plan.totalOre, method, reference, created.toISOString(), expires.toISOString());
  return orderPayload(orderById(id));
}

export function userOrders(userId) {
  return db.prepare('SELECT * FROM payment_orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
    .all(userId).map(orderPayload);
}

export function pendingOrders(userId) {
  return db.prepare("SELECT * FROM payment_orders WHERE user_id = ? AND status = 'pending' ORDER BY created_at DESC")
    .all(userId).map(orderPayload);
}

export function allOrders(limit = 100) {
  return db.prepare('SELECT * FROM payment_orders ORDER BY created_at DESC LIMIT ?')
    .all(limit)
    .map((row) => ({ ...orderPayload(row), userId: row.user_id, email: db.prepare('SELECT email FROM users WHERE id = ?').get(row.user_id)?.email ?? null }));
}

/**
 * Markerar en order betald och aktiverar perioden. Anropas av Stripe-
 * bekräftelsen eller av en administratör efter mottagen betalning. Kan aldrig
 * aktivera samma order två gånger.
 */
export function markOrderPaid(orderId, { providerRef = null, note = null } = {}) {
  const row = orderById(orderId);
  if (!row) {
    const error = new Error('ORDER_NOT_FOUND');
    error.code = 'ORDER_NOT_FOUND';
    throw error;
  }
  if (row.status === 'paid') {
    return { order: orderPayload(row), subscription: subscriptionFor(row.user_id), already: true };
  }
  const updated = db.prepare(`UPDATE payment_orders
    SET status = 'paid', paid_at = ?, provider_ref = COALESCE(?, provider_ref), note = COALESCE(?, note)
    WHERE id = ? AND status = 'pending'`)
    .run(nowIso(), providerRef, note, orderId);
  if (!updated.changes) {
    return { order: orderPayload(orderById(orderId)), subscription: subscriptionFor(row.user_id), already: true };
  }
  activate(row.user_id, row.plan_id, { source: row.method, reference: `order:${row.id}`, months: row.months, priceOre: row.amount_ore });
  return { order: orderPayload(orderById(orderId)), subscription: subscriptionFor(row.user_id), already: false };
}

export function cancelOrder(orderId, userId = null) {
  const row = orderById(orderId);
  if (!row) return null;
  if (userId && row.user_id !== userId) return null;
  if (row.status !== 'pending') return orderPayload(row);
  db.prepare("UPDATE payment_orders SET status = 'cancelled' WHERE id = ? AND status = 'pending'").run(orderId);
  return orderPayload(orderById(orderId));
}

/** Betalningsuppgifter för fakturaflödet. Sätts av skolan via miljövariabler. */
export function invoiceInstructions() {
  return {
    recipient: process.env.PAYMENT_RECIPIENT || 'StudyReward',
    bankgiro: process.env.PAYMENT_BANKGIRO || null,
    swish: process.env.PAYMENT_SWISH || null,
    email: process.env.PAYMENT_EMAIL || null,
  };
}

// ---------------------------------------------------------------- Stripe

const STRIPE_BASE = 'https://api.stripe.com/v1';

function stripeForm(params, prefix = '') {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    const name = prefix ? `${prefix}[${key}]` : key;
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      value.forEach((item, index) => parts.push(...stripeForm(item, `${name}[${index}]`)));
    } else if (typeof value === 'object') {
      parts.push(...stripeForm(value, name));
    } else {
      parts.push(`${encodeURIComponent(name)}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts;
}

async function stripeRequest(pathname, params) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('PAYMENTS_NOT_CONFIGURED');
  const response = await fetch(`${STRIPE_BASE}${pathname}`, {
    method: params ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'Stripe-Version': '2024-06-20',
    },
    body: params ? stripeForm(params).join('&') : undefined,
    signal: AbortSignal.timeout(20_000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.error?.message || `Stripe svarade ${response.status}`;
    throw new Error(message);
  }
  return data;
}

/**
 * Skapar en riktig Stripe Checkout-session för ett engångsköp. Beloppet sätts på
 * servern och kunden kan inte ändra det i webbläsaren.
 */
export async function createCheckout(userId, planId, origin, customerEmail = null, orderId = null) {
  const plan = planById(planId);
  if (!plan) throw new Error('PLAN_NOT_FOUND');
  const session = await stripeRequest('/checkout/sessions', {
    mode: 'payment',
    customer_email: customerEmail ?? undefined,
    client_reference_id: userId,
    success_url: `${origin}/#/premium?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#/premium?checkout=cancelled`,
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'sek',
        unit_amount: plan.totalOre,
        product_data: {
          name: `StudyReward Premium – ${plan.label}`,
          description: `Engångsköp för ${plan.months} månad${plan.months > 1 ? 'er' : ''}. Ingen automatisk förnyelse.`,
        },
      },
    }],
    metadata: { user_id: userId, plan_id: plan.id, months: String(plan.months), order_id: orderId ?? '' },
    payment_intent_data: { metadata: { user_id: userId, plan_id: plan.id, order_id: orderId ?? '' } },
  });
  return { id: session.id, url: session.url };
}

/** Bekräftar ett genomfört köp direkt mot Stripe – ingen webhook krävs. */
export async function confirmCheckout(userId, sessionId) {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) throw new Error('BAD_SESSION');
  const session = await stripeRequest(`/checkout/sessions/${encodeURIComponent(sessionId)}`, null);
  if (session.client_reference_id && session.client_reference_id !== userId) throw new Error('WRONG_USER');
  if (session.metadata?.user_id && session.metadata.user_id !== userId) throw new Error('WRONG_USER');
  if (session.payment_status !== 'paid') {
    return { paid: false, subscription: subscriptionFor(userId), order: null };
  }
  const orderId = session.metadata?.order_id;
  if (orderId) {
    const order = orderById(orderId);
    if (!order || order.user_id !== userId) throw new Error('WRONG_USER');
    if ((session.amount_total ?? 0) < order.amount_ore) throw new Error('AMOUNT_MISMATCH');
    const result = markOrderPaid(orderId, { providerRef: session.id });
    return { paid: true, subscription: result.subscription, order: result.order, alreadyPaid: result.already };
  }
  // Äldre session utan order: aktivera ändå, men bara med Stripe-sessionen som unik nyckel.
  const planId = session.metadata?.plan_id;
  const plan = planById(planId);
  if (!plan) throw new Error('PLAN_NOT_FOUND');
  activate(userId, plan.id, { source: 'stripe', reference: session.id, priceOre: session.amount_total ?? plan.totalOre });
  return { paid: true, subscription: subscriptionFor(userId), order: null };
}

// ---------------------------------------------------------------- koder

export function createPremiumCode(planId, note = null) {
  if (!planById(planId)) throw new Error('PLAN_NOT_FOUND');
  const code = `SRP-${crypto.randomBytes(3).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  db.prepare('INSERT INTO premium_codes (code, plan_id, note, created_at) VALUES (?, ?, ?, ?)')
    .run(code, planId, note, nowIso());
  return code;
}

export function redeemPremiumCode(userId, rawCode) {
  const code = String(rawCode ?? '').trim().toUpperCase();
  const row = db.prepare('SELECT * FROM premium_codes WHERE code = ?').get(code);
  if (!row) return { ok: false, reason: 'NOT_FOUND' };
  if (row.used_by) return { ok: false, reason: 'USED' };
  const result = activate(userId, row.plan_id, { source: 'code', reference: `code:${code}` });
  db.prepare('UPDATE premium_codes SET used_by = ?, used_at = ?, subscription_id = ? WHERE code = ? AND used_by IS NULL')
    .run(userId, nowIso(), result.subscription.id, code);
  return { ok: true, subscription: subscriptionFor(userId) };
}

// ---------------------------------------------------------------- AI-gränser

export const FREE_AI_MESSAGES_PER_DAY = 10;
export const PREMIUM_SOFT_CAP_PER_DAY = 300;
export const PREMIUM_PER_MINUTE = 20;

/** Räknaren följer svensk tid (Europe/Stockholm) och nollställs vid midnatt. */
export function stockholmDayKey(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  return formatter.format(date);
}

function stockholmMidnightIso() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(now).reduce((acc, part) => ({ ...acc, [part.type]: part.value }), {});
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second));
  const offset = asUtc - now.getTime();
  const localMidnightAsUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  return new Date(localMidnightAsUtc - offset).toISOString();
}

/**
 * Antal assistentsvar sedan svensk midnatt. Frågor räknas när de skickas, men
 * gränsen mäts på faktiska svar så att ett misslyckat anrop inte kostar en fråga.
 */
export function aiUsageToday(userId) {
  const since = stockholmMidnightIso();
  const used = db.prepare("SELECT COUNT(*) AS n FROM chat_messages WHERE user_id = ? AND role = 'assistant' AND created_at >= ?")
    .get(userId, since).n;
  const lastMinute = db.prepare("SELECT COUNT(*) AS n FROM chat_messages WHERE user_id = ? AND role = 'assistant' AND created_at >= ?")
    .get(userId, new Date(Date.now() - 60_000).toISOString()).n;
  return { used, lastMinute, resetAt: new Date(new Date(since).getTime() + 86_400_000).toISOString() };
}

export function aiAllowance(userId) {
  const premium = isPremium(userId);
  const usage = aiUsageToday(userId);
  const limit = premium ? PREMIUM_SOFT_CAP_PER_DAY : FREE_AI_MESSAGES_PER_DAY;
  return {
    premium,
    limit,
    used: usage.used,
    remaining: Math.max(0, limit - usage.used),
    lastMinute: usage.lastMinute,
    perMinute: premium ? PREMIUM_PER_MINUTE : FREE_AI_MESSAGES_PER_DAY,
    resetAt: usage.resetAt,
    timezone: 'Europe/Stockholm',
  };
}
