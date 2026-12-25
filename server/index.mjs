// HTTP-server och API för Study Reward.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { db as rawDb, newId, nowIso, walCheckpoint } from './db.mjs';
import { isInside } from './db-guard.mjs';
import {
  getUserByEmail, getUserById, createSession, createSessionIfPasswordUnchanged,
  destroySession,
  sessionCookie, requestIsHttps, deleteExpiredSessions, rotateSession, userFromRequest,
  deleteAccount, parseCookies, sessionTokenFromCookies, clearedSessionCookies,
  sessionCookieUpgrade, HOST_SESSION_COOKIE,
  passwordProblem, verifyUserPassword, verifyPasswordOrDummyAsync, verifyPasswordAsync,
  hashPasswordAsync,
  rehashAfterLogin, createUser, EmailTakenError, resetPasswordWithToken,
  createAuthToken, consumeAuthToken, revokeAuthTokens, markEmailVerified, isEmailVerified, verifyEmailWithToken,
  isAdminUser, syncAdminRole, syncAdminRoles,
  sessionTokenHash, scryptQueueStats, scryptQueueDiagnostics, cleanupExpiredAuthTokens,
  cancelScryptWaiters,
} from './auth.mjs';
import { authAdmission } from './auth-admission.mjs'
import { authBodyBudget } from './auth-body-budget.mjs'
import { uploadBodyBudget } from './upload-body-budget.mjs'
import { createUploadStore } from './upload-store.mjs';
import { untrustedMessage, untrustedFilesMessage } from './ai-untrusted.mjs';
import { checkAiIpQuota } from './ai-ip-quota.mjs';
import { httpTimeoutsFromEnv } from './http-timeouts.mjs';
import { createShutdownController, installShutdownHandlers, shutdownTimeoutMs } from './shutdown.mjs';
import { attempt, checkLimit, recordFailure, resetLimit, clientIp, clientIpKey, rateLimitStoreMode, MAX_TRUST_PROXY_HOPS } from './rate-limit.mjs';
import {
  createLoginDelayGate, loginDelayScale, loginFailureDelayMs,
} from './login-delay.mjs';
import { HttpError } from './http-error.mjs';
import {
  readRawBody, readJsonBody,
  MAX_JSON_BODY, MAX_AUTH_JSON_BODY, MAX_WEBHOOK_BODY, MAX_UPLOAD_BODY,
} from './body.mjs';
import { sendMail, mailConfigured } from './mailer.mjs';
import {
  POINTS, DAILY_CAPS, LEVELS, award, balance, history, levelProgress, isoWeekKey,
} from './points.mjs';
import { tracks, lgr22, getGrade, getSubjects, getAreas, resolveAreaKey, subjectGroupFor } from '../content/catalog.mjs';
import { bandSubjectsFor } from '../content/band-subjects.mjs';
import { buildExercises, buildQuestionPool } from '../content/questions.mjs';
import { buildLesson } from '../content/lessons.mjs';
import { ljudMaterial } from '../content/ljud.mjs';
import { theoryOverview, theoryLesson as getTheoryLesson, theoryLanguage, theoryLessonById } from '../content/sprak/theory.mjs';
import { GRUND_LEVELS, GYM_LEVELS } from '../content/sprak/levels.mjs';
import { curriculumOverview } from '../content/curriculum/index.mjs';

/**
 * Databasen sedd med appens radkontrakt (H3.6.98).
 *
 * node:sqlite deklarerar varje värde som en union av alla SQLite-
 * lagringsklasser (string, number, bigint, Uint8Array, null), eftersom SQLite
 * är dynamiskt typat. Appens schema, CHECK-villkor och validering avgör den
 * verkliga typen. Utan en typad rad blir varje `row.seconds + 1` och varje
 * `row.text.slice()` ett typfel, och en cast vid varje läsning (142 anrop)
 * skulle dölja fel lika väl som den här typen gör – men på 142 ställen i
 * stället för ett.
 *
 * Typen beskriver därför kontraktet vid läsning på ett ställe. Den ändrar
 * inget runtime-värde: samma DatabaseSync-instans som importerades.
 *
 * @typedef {Record<string, any>} SqlRow
 * @typedef {{
 *   prepare: (sql: string) => {
 *     get: (...params: any[]) => SqlRow | undefined,
 *     all: (...params: any[]) => SqlRow[],
 *     run: (...params: any[]) => { changes: number, lastInsertRowid: number | bigint },
 *   },
 *   exec: (sql: string) => void,
 * }} AppDatabase
 */
const db = /** @type {AppDatabase} */ (/** @type {unknown} */ (rawDb));

/**
 * Läser fält från ett kastat värde utan att anta en klass. Värden som kastas
 * i den här processen är HttpError, MarketplaceError, ScryptQueue*-fel och
 * Node-fel; alla bär `code`/`message`, men typen är `unknown` i en catch.
 *
 * @param {unknown} error
 * @returns {{ code?: string, retryAfter?: number, status?: number, message?: string, extra?: Record<string, unknown> }}
 */
const asThrown = (error) => /** @type {any} */ (error ?? {});
import { chaptersFor, chapterForArea, chapterKey, parseChapterKey, chapterDefs } from '../content/chapters.mjs';
import {
  programOverview, subjectsForProgram, buildGymLesson, gymCategories, gymStudyYears, getProgram, programTypes,
  getGymSubject, getGymLevel, getGymChapters,
} from '../content/gymnasium/index.mjs';
import { getGymQuiz } from '../content/gymnasium/quiz.mjs';
import { getAreaQuiz } from '../content/quiz-grund.mjs';
import { chat, aiStatus, aiConfigured, aiLimits, systemPrompt, AiError } from './ai.mjs';
import { extractDocument } from './extract.mjs';
import { parsePublicOrigin, publicBaseUrl, parseExtraOriginHosts } from './origin.mjs';
import { emitWebhookEvent } from './webhooks.mjs';
import {
  flushOutbox, pendingOutboxRows, deadLetterOutboxRows, outboxOperatorRows, retryOutboxRow,
  discardOutboxRow,
} from './outbox.mjs';
import {
  PLANS, priceList, planById, planSummary, paymentsConfigured, paymentsEnabled,
  paymentsEnabledValueUnknown, subscriptionFor, isPremium, activate,
  createCheckout as stripeCheckout, confirmCheckout as stripeConfirm, expireCheckoutSession,
  createPremiumCodeBatch, redeemPremiumCode, premiumCodeList, revokePremiumCode, aiAllowance,
  PREMIUM_CODE_PAGE_SIZE, PREMIUM_CODE_PAGE_MAX,
  createOrder, orderById, orderPayloadById, userOrders, pendingOrders, allOrders, markOrderPaid, cancelOrder, invoiceInstructions,
  expireOrder, failOrder, expireStaleOrders, noteOrder, appendOrderNote, ORDER_CURRENCY,
  stripeEventSeen, recordStripeEvent, noteStripeIncident, resolveStripeIncident,
  orderByPaymentIntent, subscriptionForOrder, pauseSubscription, resumeSubscription, revokeSubscription,
  recordDispute, closeDispute, recordOrderRefund, recordOrderDispute, paymentIntentOf,
  recordPendingRefund, pendingRefundForPayment, resolveDisputeIncidentsForPayment, resolvePartialRefundIncidents,
  orderDisputeSummary, paymentIntentForCharge, orderByChargeId, linkChargeToOrder,
  lookupChargePaymentIntent, linkPendingChargeEventsToPayment, incidentPaymentEvidence,
  applyChargeEvidenceToOrder, linkDisputesToOrder, linkRefundsToOrder,
  enqueueReconciliation, completeReconciliationForEvidence, seedReconciliationTasks,
  reconcilePendingPayments, reconciliationSummary, paymentEvidenceList,
  aiUsageToday, FREE_AI_MESSAGES_PER_DAY, reserveAiUsage, releaseAiUsage,
} from './plans.mjs';
import { checkPremiumRedeemQuota, PREMIUM_REDEEM_USER_LIMIT } from './premium-code-quota.mjs';
import {
  MarketplaceError, studentMarketplace, activateReward, partnerLogo as marketplacePartnerLogo,
  adminPartners, createPartner, updatePartner, deletePartner, setPartnerLogo, clearPartnerLogo,
  adminRewards, createReward, updateReward, deleteReward,
  listCodes, addCodes, parseCodeCsv, setCodeStatus, adminRedemptions, marketplaceStats,
} from './marketplace.mjs';
import {
  TIER_LABELS, userLearner, childLearner, recordQuestion, learnerBalance, questionKeyOf,
  grundSubjectBank, gymSubjectBank, bankOverview, bankTotalsBySubject, buildExam, gradeExam, progressOverview,
  areaProgressFor, chapterProgressOf, buildPlan, MAX_EXAM_MINUTES, withTransaction,
} from './learning.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
// Lucide serveras från det installerade paketet så att appen och landningssidan
// delar samma ikonbibliotek utan att en kopia av biblioteket checkas in.
const LUCIDE_FILE = path.join(__dirname, '..', 'node_modules', 'lucide', 'dist', 'umd', 'lucide.min.js');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const MAX_UPLOAD = 15 * 1024 * 1024;
// Endast uppladdningsvägen använder den här texten. Den skickas till läsaren
// som en explicit parameter, så ingen annan 413-väg får fel meddelande.
const UPLOAD_TOO_LARGE_MESSAGE = 'Förfrågan är för stor. Maximal filstorlek är 15 MB.';
// H3.6.11: kvot per konto utöver den enskilda filens storlek. Gränsen gäller
// sparat material, så ett konto kan inte fylla disken med många små filer.
const UPLOAD_MAX_FILES = 100;
const UPLOAD_MAX_BYTES = 200 * 1024 * 1024;
const UPLOAD_LIMIT_PER_HOUR = 20;
const TIER_NAMES = { grund: 'Grundläggande', medel: 'Medelsvår', avancerad: 'Avancerad', alla: 'Alla 30' };
const PREMIUM_QUIZ_COUNTS = [10, 20, 30, 50, 100];
const PREMIUM_QUIZ_TIERS = [
  { id: 'grund', name: 'Grundläggande', points: 1 },
  { id: 'medel', name: 'Medel', points: 2 },
  { id: 'avancerad', name: 'Avancerad', points: 3 },
  { id: 'blandad', name: 'Blandad svårighetsgrad', points: null },
];
// Absolut sökväg även när DATA_DIR anges relativt, så att kontrollen att en
// fil ligger under lagringskatalogen alltid jämför resolve:ade sökvägar.
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), 'data'));
const STORAGE_DIR = path.join(DATA_DIR, 'uploads');
// H3.6.97 (§3): uppladdningar skrivs som tempfil och byts in först efter
// databaskommitten, så en krasch eller ett DB-fel aldrig lämnar en synlig
// fil utan rad. reconcile() städar rester vid start och var sjätte timme.
const uploadStore = createUploadStore({ storageDir: STORAGE_DIR });

/**
 * Produktionskonfigurationen kontrolleras innan servern startar. NODE_ENV måste
 * vara uttryckligen satt – ett saknat eller okänt värde får aldrig tyst ge
 * svagare skydd än produktion. I drift krävs dessutom en säker publik adress och
 * en cookie som alltid sätts med Secure (antingen direkt eller via en betrodd
 * TLS-proxy), så att HSTS och Secure-cookien fungerar tillsammans.
 */
const NODE_ENV_VALUES = new Set(['production', 'development', 'test']);
const SECURE_COOKIE_MODES = new Set(['auto', '1', 'true', 'yes', '0', 'false', 'no']);
const SECURE_COOKIE_ON = new Set(['1', 'true', 'yes']);
const SECURE_COOKIE_OFF = new Set(['0', 'false', 'no']);

function validateProductionConfig(env = process.env) {
  const nodeEnv = String(env.NODE_ENV ?? '').trim();
  if (!nodeEnv) {
    // Ett saknat NODE_ENV får inte tyst stänga av produktionsskydden.
    throw new Error('NODE_ENV saknas. Sätt NODE_ENV=production i drift och NODE_ENV=development lokalt (t.ex. NODE_ENV=development npm run dev). Servern startar inte.');
  }
  if (!NODE_ENV_VALUES.has(nodeEnv)) {
    throw new Error(`Okänt NODE_ENV "${nodeEnv.slice(0, 40)}". Använd production, development eller test. Servern startar inte.`);
  }
  if (nodeEnv !== 'production') return;

  // H3.6.89 (M-09): en orörd kopia av deploy/env.production.example får inte
  // starta. Mallen hade tidigare aktiva platshållare (`replace_me_...`) som gick
  // rakt igenom startkontrollen: appen startade "grönt" med falska nycklar och
  // kunde sedan inte skicka verifieringsmejl. Nu avvisas varje hemlighet som
  // fortfarande ser ut som en platshållare.
  const isPlaceholder = (value) => /^replace[_-]?me/i.test(value) || /placeholder[_-]?replace[_-]?me/i.test(value);
  for (const key of ['RESEND_API_KEY', 'STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'SVIX_API_KEY', 'OPENAI_API_KEY', 'GROQ_API_KEY']) {
    const value = String(env[key] ?? '').trim();
    if (value && isPlaceholder(value)) {
      throw new Error(`Ogiltig produktionskonfiguration: ${key} är fortfarande en platshållare. Fyll i ett riktigt värde (eller ta bort raden) innan servern startar.`);
    }
  }

  const rawOrigin = String(env.APP_ORIGIN ?? '').trim();
  if (!rawOrigin) {
    // H3.6.11 (M-02): när e-postverifiering är obligatorisk måste länken i
    // mejlet kunna byggas. Utan en publik adress skulle nya konton skapas men
    // aldrig kunna verifieras – därför är APP_ORIGIN inte längre valfri i drift.
    throw new Error('Ogiltig produktionskonfiguration: APP_ORIGIN saknas. Verifieringslänkar, återställningslänkar och betalningsreturer kan inte byggas utan en publik https-adress. Servern startar inte.');
  }
  // Mallens egen adress är ingen riktig driftadress.
  if (/^https:\/\/([a-z0-9-]+\.)*app\.example\.com$/i.test(rawOrigin)) {
    throw new Error('Ogiltig produktionskonfiguration: APP_ORIGIN är kvar på mallens app.example.com. Sätt din riktiga domän. Servern startar inte.');
  }
  if (!parsePublicOrigin(rawOrigin, env)) {
    // Ett kastat fel ger exitkod 1 och skrivs alltid ut i sin helhet, även när
    // stderr är en pipe – till skillnad från console.error + process.exit().
    throw new Error(`Ogiltig produktionskonfiguration: APP_ORIGIN måste vara en ren https-adress utan sökväg (fick "${rawOrigin.slice(0, 80)}"). Servern startar inte.`);
  }

  // H3.6.93 (LOW-6): APP_ORIGINS utökar CSRF-skyddet till fler värdar. I drift
  // måste varje post vara en ren https-adress utan jokertecken eller sökväg;
  // annars stoppar servern i stället för att tyst lita på ett brett värde.
  const extraOrigins = parseExtraOriginHosts(env.APP_ORIGINS, env);
  if (extraOrigins.invalid.length) {
    throw new Error(`Ogiltig produktionskonfiguration: APP_ORIGINS har ogiltiga poster (${extraOrigins.invalid.join('; ')}). Ange rena https-adresser utan sökväg eller jokertecken. Servern startar inte.`);
  }

  const cookieMode = String(env.COOKIE_SECURE ?? 'auto').trim().toLowerCase();
  if (!SECURE_COOKIE_MODES.has(cookieMode)) {
    throw new Error(`Ogiltig produktionskonfiguration: okänt COOKIE_SECURE "${cookieMode.slice(0, 40)}". Använd 1, auto eller (endast lokalt) 0. Servern startar inte.`);
  }
  if (SECURE_COOKIE_OFF.has(cookieMode)) {
    throw new Error('Ogiltig produktionskonfiguration: COOKIE_SECURE=0 gör att sessionscookien kan skickas i klartext. Använd COOKIE_SECURE=1. Servern startar inte.');
  }
  const alwaysSecure = SECURE_COOKIE_ON.has(cookieMode);
  const proxyTrusted = String(env.TRUST_PROXY ?? '').trim() === '1';
  if (!alwaysSecure && !proxyTrusted) {
    throw new Error('Ogiltig produktionskonfiguration: COOKIE_SECURE=auto kräver TRUST_PROXY=1 bakom en betrodd TLS-proxy som sätter X-Forwarded-Proto, annars sätts ingen Secure-cookie. Använd COOKIE_SECURE=1. Servern startar inte.');
  }

  // M-07: en sessionscookie som skickas mellan sajter eller partitioneras hör
  // till en inbäddad förhandsvisning, aldrig till drift.
  const sameSite = String(env.COOKIE_SAMESITE ?? '').trim().toLowerCase();
  if (sameSite === 'none') {
    throw new Error('Ogiltig produktionskonfiguration: COOKIE_SAMESITE=none gör sessionscookien användbar från andra sajter. Använd lax (standard) eller strict. Servern startar inte.');
  }
  if (sameSite && !['lax', 'strict'].includes(sameSite)) {
    throw new Error(`Ogiltig produktionskonfiguration: okänt COOKIE_SAMESITE "${sameSite.slice(0, 20)}". Använd lax eller strict. Servern startar inte.`);
  }
  if (String(env.COOKIE_PARTITIONED ?? '').trim() === '1') {
    throw new Error('Ogiltig produktionskonfiguration: COOKIE_PARTITIONED=1 kräver SameSite=None och är bara avsett för inbäddade HTTPS-förhandsvisningar. Kör förhandsvisningen med NODE_ENV=development. Servern startar inte.');
  }

  // M-01: X-Forwarded-For får bara användas när topologin är uttryckligen
  // angiven. Utan hoppantal kan servern inte veta vilket värde i kedjan som
  // den betrodda proxyn själv skrev.
  if (proxyTrusted) {
    const hops = String(env.TRUST_PROXY_HOPS ?? '').trim();
    if (!/^\d+$/.test(hops) || Number(hops) < 1 || Number(hops) > MAX_TRUST_PROXY_HOPS) {
      throw new Error(`Ogiltig produktionskonfiguration: TRUST_PROXY=1 kräver TRUST_PROXY_HOPS (antal betrodda proxyhopp, 1–${MAX_TRUST_PROXY_HOPS}). Utan det kan X-Forwarded-For inte läsas säkert. Servern startar inte.`);
    }
  }
  // H3.6.68: CF-Connecting-IP kan sättas av klienten och får inte bli en
  // källnyckel utan en verifierad Cloudflare-allowlist. Stödet är borttaget;
  // Cloudflare skickar X-Forwarded-For, som läses enligt hoppantalet.
  if (String(env.TRUST_CF_CONNECTING_IP ?? '').trim() === '1') {
    throw new Error('Ogiltig produktionskonfiguration: TRUST_CF_CONNECTING_IP stöds inte eftersom CF-Connecting-IP inte kan verifieras mot socket-adressen. Använd TRUST_PROXY=1 med TRUST_PROXY_HOPS och X-Forwarded-For bakom en betrodd proxy. Servern startar inte.');
  }

  // M-02: verifierad e-post är obligatoriskt i drift. Annars kan någon
  // registrera sig med en annans adress och använda kontot.
  if (String(env.REQUIRE_EMAIL_VERIFICATION ?? '').trim() !== '1') {
    throw new Error('Ogiltig produktionskonfiguration: REQUIRE_EMAIL_VERIFICATION måste vara 1 i produktion. Servern startar inte.');
  }
  if (!String(env.RESEND_API_KEY ?? '').trim() || !String(env.MAIL_FROM ?? '').trim()) {
    throw new Error('Ogiltig produktionskonfiguration: REQUIRE_EMAIL_VERIFICATION=1 kräver RESEND_API_KEY och MAIL_FROM, annars kan inga konton verifieras och nya konton låses ute. Servern startar inte.');
  }

  // M-10: räknarna måste delas av alla processer och överleva en omstart.
  const storeMode = rateLimitStoreMode(env);
  if (!storeMode) {
    throw new Error(`Ogiltig produktionskonfiguration: okänt RATE_LIMIT_STORE "${String(env.RATE_LIMIT_STORE ?? '').slice(0, 20)}". Använd sqlite. Servern startar inte.`);
  }
  if (storeMode !== 'sqlite') {
    throw new Error('Ogiltig produktionskonfiguration: RATE_LIMIT_STORE=memory ger en gräns per process som nollställs vid omstart. Använd sqlite (standard). Servern startar inte.');
  }

  // M-09: en felskrivning får inte tyst slå på betalningar i produktion.
  // H3.7.26: produktionen är fail-closed – ett okänt värde stoppar starten i
  // stället för att bara varna, och ett uttryckligt 1 utan Stripe-nyckel är
  // ingen fungerande betalningskonfiguration.
  if (paymentsEnabledValueUnknown(env)) {
    throw new Error('Ogiltig produktionskonfiguration: PAYMENTS_ENABLED har ett okänt värde. Använd 0 eller 1. Servern startar inte.');
  }
  const paymentsFlag = String(env.PAYMENTS_ENABLED ?? '').trim().toLowerCase();
  if (['1', 'true', 'on', 'yes', 'ja'].includes(paymentsFlag)
    && !String(env.STRIPE_SECRET_KEY ?? '').trim()) {
    throw new Error('Ogiltig produktionskonfiguration: PAYMENTS_ENABLED=1 kräver STRIPE_SECRET_KEY, annars kan ingen betalning tas emot. Använd PAYMENTS_ENABLED=0 eller sätt nyckeln. Servern startar inte.');
  }
  // H3.8 (P3-3 i H3.7.27): en påslagen betalning utan webhookhemlighet är en
  // halv konfiguration. Kortköpet kan slutföras men återbetalning och tvist kan
  // aldrig signeras in, så Premium kan bli kvar eller utebli utan spår. Kräv
  // hemligheten innan servern startar i stället för att upptäcka det vid första
  // händelsen. Saknas den svarar webhooken dessutom 503 (fail-closed).
  if (['1', 'true', 'on', 'yes', 'ja'].includes(paymentsFlag)
    && !String(env.STRIPE_WEBHOOK_SECRET ?? '').trim()) {
    throw new Error('Ogiltig produktionskonfiguration: PAYMENTS_ENABLED=1 kräver STRIPE_WEBHOOK_SECRET, annars kan återbetalningar och tvister inte signeras in. Använd PAYMENTS_ENABLED=0 eller sätt hemligheten. Servern startar inte.');
  }

  // M-09: en felskrivning får inte tyst stänga av mutabakatet när betalningar
  // är påslagna.
  const reconciliation = String(env.PAYMENT_RECONCILIATION ?? 'on').trim().toLowerCase();
  if (!['on', 'off'].includes(reconciliation)) {
    throw new Error(`Ogiltig produktionskonfiguration: okänt PAYMENT_RECONCILIATION "${reconciliation.slice(0, 20)}". Använd on eller off. Servern startar inte.`);
  }
  if (reconciliation === 'off' && String(env.STRIPE_SECRET_KEY ?? '').trim()) {
    throw new Error('Ogiltig produktionskonfiguration: PAYMENT_RECONCILIATION=off med Stripe aktiverat gör att återbetalningar och tvister inte stäms av automatiskt. Använd on. Servern startar inte.');
  }

  // H3.6.93: en Stripe-testnyckel i drift tar aldrig emot en riktig betalning.
  // Felet syns annars först när en kund försöker betala. En staging-miljö som
  // kör NODE_ENV=production måste välja testläget uttryckligen.
  const stripeKey = String(env.STRIPE_SECRET_KEY ?? '').trim();
  // Både den vanliga hemliga nyckeln (sk_) och den begränsade (rk_) kan vara
  // en testnyckel. Prefixet räcker; nyckelns hemliga del skrivs aldrig ut.
  if (/^(sk|rk)_test_/.test(stripeKey) && String(env.ALLOW_STRIPE_TEST_KEY ?? '').trim() !== '1') {
    throw new Error('Ogiltig produktionskonfiguration: STRIPE_SECRET_KEY är en testnyckel (sk_test_ eller rk_test_). Använd en live-nyckel i drift, eller sätt ALLOW_STRIPE_TEST_KEY=1 om det uttryckligen är en staging-miljö. Servern startar inte.');
  }
}
validateProductionConfig();
// H3.7.11: ett okänt PAYMENTS_ENABLED-värde stänger av betalningar. Skriv det
// en gång, så att en felstavning inte ser ut som en tom konfiguration.
if (paymentsEnabledValueUnknown()) {
  console.error('PAYMENTS_ENABLED har ett okänt värde. Betalningar är avstängda. Använd 0 eller 1.');
}
const UPLOAD_TYPES = new Map([
  ['application/pdf', 'pdf'],
  ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'docx'],
  ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'pptx'],
  ['image/png', 'png'],
  ['image/jpeg', 'jpg'],
  ['image/webp', 'webp'],
  ['text/plain', 'txt'],
  ['text/markdown', 'md'],
  ['text/x-markdown', 'md'],
]);
const EXT_KINDS = new Map([
  ['pdf', 'pdf'], ['docx', 'docx'], ['pptx', 'pptx'], ['txt', 'txt'], ['md', 'md'],
  ['png', 'png'], ['jpg', 'jpg'], ['jpeg', 'jpg'], ['webp', 'webp'],
]);
const IMAGE_KINDS = new Set(['png', 'jpg', 'webp']);
const MIME_BY_KIND = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  txt: 'text/plain; charset=utf-8',
  md: 'text/markdown; charset=utf-8',
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
};
const normalizeMime = (mime) => String(mime || '').split(';')[0].trim().toLowerCase();
const kindFromMime = (mime) => UPLOAD_TYPES.get(normalizeMime(mime)) || null;

/**
 * H3.6.13 (N-04): filens egen signatur måste stämma med den typ vi kommer att
 * servera den som. Utan detta kunde HTML eller ett skadat arkiv sparas som
 * bild. Textfiler har ingen signatur och kontrolleras därför inte här.
 * Kontrollen är avsiktligt tolerant mot varianter (t.ex. alla ZIP-signaturer
 * som DOCX/PPTX bygger på) så att giltiga användarfiler aldrig avvisas.
 */
const ZIP_SIGNATURE = (buffer) => buffer.length >= 4
  && buffer[0] === 0x50 && buffer[1] === 0x4b && [0x03, 0x05, 0x07].includes(buffer[2]);
const FILE_SIGNATURES = {
  png: (buffer) => buffer.length >= 8
    && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  jpg: (buffer) => buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
  webp: (buffer) => buffer.length >= 12
    && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP',
  pdf: (buffer) => buffer.length >= 5 && buffer.toString('ascii', 0, 5) === '%PDF-',
  docx: ZIP_SIGNATURE,
  pptx: ZIP_SIGNATURE,
};
const matchesFileSignature = (kind, buffer) => {
  const test = FILE_SIGNATURES[kind];
  return test ? test(buffer) : true;
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const json = (res, status, data, headers = {}) => {
  // H3.7.13: efter en tvingad avstängning (closeAllConnections) kan en handler
  // som redan arbetat klart försöka svara på en förstörd socket. Svaret ska då
  // hoppas över i stället för att ge "write after end" i loggen.
  if (res.writableEnded || res.destroyed) return;
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end(body);
};

// H3.6.13 (N-05): bara misslyckade signaturförsök räknas. En giltig Stripe-
// leverans nollställer räknaren, så Stripe kan retry:a obehindrat även efter
// en attack från samma adress. Tröskeln är hög eftersom den bara ska stoppa
// masspam, inte enstaka felkonfigurerade integrationer.
const WEBHOOK_FAILURE_LIMIT = 120;
const WEBHOOK_FAILURE_WINDOW_MS = 10 * 60_000;

/**
 * Säkerhetsheaders på alla svar (HTML, API och filer). CSP:n tillåter bara
 * egna resurser; inline-stilar behövs eftersom appen sätter style-attribut.
 * Ramskyddet kan öppnas för specifika värdar med FRAME_ANCESTORS.
 */
// H3.6.97 (§4): FRAME_ANCESTORS får aldrig bli rå CSP-text. Ett värde med
// `;`, CR/LF eller ett okänt nyckelord skulle annars kunna lägga till en egen
// CSP-direktiv (t.ex. `; script-src *`). Bara 'self' och rena http(s)-origins
// accepteras; allt annat avvisas och loggas. Blir inget kvar används 'self'.
const FRAME_SOURCE_RE = /^(?:https:\/\/(?:\*\.)?[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*(?::[0-9]{1,5})?|'self')$/i;
function frameAncestorPolicy(value, env = process.env) {
  const raw = String(value ?? '').trim();
  if (!raw) return { directive: "'self'", invalid: [] };
  // En radbrytning i konfigurationen är alltid fel. Hela värdet avvisas i
  // stället för att bara den trasiga delen tas bort, så en insmugen rad aldrig
  // kan bli kvar som en (till synes giltig) källa.
  if (/[\r\n]/.test(raw)) return { directive: "'self'", invalid: [raw.slice(0, 60)] };
  const valid = [];
  const invalid = [];
  for (const entry of raw.split(/\s+/).filter(Boolean)) {
    // Klartext tillåts bara mot localhost i utveckling/test.
    const devLocalhost = env.NODE_ENV !== 'production'
      && /^http:\/\/localhost(?::[0-9]{1,5})?$/i.test(entry);
    if (FRAME_SOURCE_RE.test(entry) || devLocalhost) valid.push(entry);
    else invalid.push(entry);
  }
  return { directive: valid.length ? valid.join(' ') : "'self'", invalid };
}
const frameAncestors = frameAncestorPolicy(process.env.FRAME_ANCESTORS);
if (frameAncestors.invalid.length) {
  console.error(`FRAME_ANCESTORS: ogiltiga poster ignorerades (${frameAncestors.invalid.length}):`,
    frameAncestors.invalid.map((entry) => entry.slice(0, 60)).join(', '));
}

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors.directive}`,
].join('; ');

function applySecurityHeaders(req, res) {
  res.setHeader('Content-Security-Policy', CONTENT_SECURITY_POLICY);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), camera=(), microphone=()');
  // X-Frame-Options för äldre webbläsare. Det kan bara uttrycka SAMEORIGIN, så
  // det sätts bara när CSP:n faktiskt begränsar inbäddning till samma origin.
  if (frameAncestors.directive === "'self'") res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  // HSTS bara när anslutningen faktiskt är krypterad.
  if (requestIsHttps(req)) res.setHeader('Strict-Transport-Security', 'max-age=15552000');
}

// Rå body med hård gräns. Används av Stripe-webhooken, som behöver exakta
// bytes för signaturverifieringen.
// H3.6.95 (LOW): en långsam body kunde hålla en socket öppen obegränsat,
// eftersom bara storleken hade en gräns. Nu finns också en tidsgräns. En
// förfrågan som ser signerad ut men aldrig levererar kroppen räknas som ett
// misslyckat försök, så den kan inte användas för att kringgå spärren.
const WEBHOOK_BODY_TIMEOUT_MS = (() => {
  const value = Number(process.env.WEBHOOK_BODY_TIMEOUT_MS ?? 10_000);
  if (!Number.isFinite(value)) return 10_000;
  return Math.min(60_000, Math.max(100, Math.trunc(value)));
})();

const AUTH_BODY_TIMEOUT_MS = (() => {
  const value = Number(process.env.AUTH_BODY_TIMEOUT_MS ?? 10_000);
  if (!Number.isFinite(value)) return 10_000;
  return Math.min(60_000, Math.max(100, Math.trunc(value)));
})();

// H3.6.97 (§5): en långsam JSON- eller uppladdningskropp fick tidigare hålla
// en socket (och minnet för det som buffrats) i upp till Nodes 300 s. Normala
// kroppar skickas på millisekunder, så gränserna nedan är generösa men hårda.
const JSON_BODY_TIMEOUT_MS = (() => {
  const value = Number(process.env.JSON_BODY_TIMEOUT_MS ?? 15_000);
  if (!Number.isFinite(value)) return 15_000;
  return Math.min(120_000, Math.max(100, Math.trunc(value)));
})();
// 25 MiB JSON (≈33 MiB base64) på en långsam mobil uppkoppling tar runt 66 s
// vid 500 kB/s. 120 s ger marginal utan att en halvfärdig kropp kan hållas
// öppen i mer än två minuter.
const UPLOAD_BODY_TIMEOUT_MS = (() => {
  const value = Number(process.env.UPLOAD_BODY_TIMEOUT_MS ?? 120_000);
  if (!Number.isFinite(value)) return 120_000;
  return Math.min(300_000, Math.max(1_000, Math.trunc(value)));
})();

// Extra webbadresser som får skicka formulär till appen, t.ex. via en tunnel
// eller proxy. Sätts som kommaseparerad lista i APP_ORIGINS. Varje post måste
// vara en ren värd (med valfri port) utan jokertecken, sökväg eller
// inloggningsuppgifter; ogiltiga poster blir aldrig betrodda.
const extraOrigins = parseExtraOriginHosts(process.env.APP_ORIGINS);
if (extraOrigins.invalid.length && process.env.NODE_ENV !== 'production') {
  console.warn(`APP_ORIGINS: ogiltiga poster ignoreras (${extraOrigins.invalid.join('; ')}).`);
}
const extraOriginHosts = extraOrigins.hosts;

const headerHost = (value) => {
  if (!value) return null;
  const first = String(value).split(',')[0].trim();
  if (!first) return null;
  try {
    return new URL(first.includes('://') ? first : `http://${first}`).host.toLowerCase();
  } catch {
    return null;
  }
};

// Host-headern är klientdata. Den får bara användas som värde efter validering
// och aldrig som bas för ett URL-bygge. Ett värde som inte är en giltig värd
// med valfri port avvisas.
const HOST_LABEL = '[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9_])?';
const HOST_HEADER_RE = new RegExp(`^(?:\\[[0-9a-f:.]+\\]|${HOST_LABEL}(?:\\.${HOST_LABEL})*)(?::\\d{1,5})?$`, 'i');

function validHostHeader(value) {
  if (typeof value !== 'string') return false;
  const host = value.trim();
  if (!host || host.length > 255) return false;
  return HOST_HEADER_RE.test(host);
}

/**
 * Tolkar request-target utan Host-headern. Bara origin-form ("/sökväg?query")
 * accepteras och basen är en fast platshållare, så klientens värden kan aldrig
 * påverka vilken adress som byggs. Returnerar null i stället för att kasta.
 */
function parseRequestUrl(target) {
  const value = String(target ?? '');
  // Bara origin-form. "//värd" är en nätverksform som pekar ut en annan värd och
  // avvisas därför, liksom allt som inte börjar med ett enda snedstreck.
  if (!value.startsWith('/') || value.startsWith('//')) return null;
  try {
    return new URL(value, 'http://localhost');
  } catch {
    return null;
  }
}

/**
 * CSRF-skydd: alla anrop som ändrar data måste komma från appens eget ursprung.
 * Origin jämförs med Host (och X-Forwarded-Host bakom proxy). Saknas Origin
 * (ovanligt i moderna webbläsare) används Referer, och Sec-Fetch-Site avvisar
 * allt som webbläsaren själv klassar som cross-site.
 */
/**
 * H3.6.13: cookie-autentiserade JSON-anrop utan någon webbläsarattestering
 * (varken Origin, Referer, Sec-Fetch-Site eller Sec-Fetch-Mode) måste bära
 * appens egen header. En cross-site form eller ett cross-site fetch kan inte
 * sätta den utan en CORS-förfrågan, så den fungerar som dubbelt CSRF-skydd
 * utöver SameSite=Lax. Den egna klienten sätter headern i public/api.js.
 */
const CSRF_HEADER = 'x-requested-with';
const CSRF_HEADER_VALUE = 'studyreward';
const hasCsrfHeader = (req) => String(req.headers[CSRF_HEADER] || '').trim().toLowerCase() === CSRF_HEADER_VALUE;
const isMutatingMethod = (method) => !['GET', 'HEAD', 'OPTIONS'].includes(String(method || '').toUpperCase());

const sameOrigin = (req) => {
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  // Bara same-origin (eller ingen webbläsarkontext alls) accepteras. Särskilt
  // same-site avvisas: en annan app på samma registrerbara domän är inte appen.
  if (fetchSite === 'cross-site' || fetchSite === 'same-site') return false;
  // Webbläsaren intygar att anropet görs från appens eget ursprung. Headern
  // sätts av webbläsaren och kan inte förfalskas av en annan sajt, så den
  // fungerar även bakom proxys som skriver om Host.
  if (fetchSite === 'same-origin' || fetchSite === 'none') return true;

  // H3.6.93 (LOW-5): bara Host-headern är betrodd som standard. X-Forwarded-Host
  // sätts av proxyn men kan också komma från klienten, så den får bara användas
  // när värdet finns i den uttryckligen konfigurerade listan APP_ORIGINS. En
  // förfalskad X-Forwarded-Host kan därför aldrig godkänna ett främmande Origin.
  const allowedHosts = new Set([headerHost(req.headers.host)].filter(Boolean));
  const forwardedHost = headerHost(req.headers['x-forwarded-host']);
  if (forwardedHost && extraOriginHosts.has(forwardedHost)) allowedHosts.add(forwardedHost);
  const hostAllowed = (value) => {
    try {
      const host = new URL(value).host.toLowerCase();
      return extraOriginHosts.has(host) || allowedHosts.has(host);
    } catch {
      return false;
    }
  };

  const origin = req.headers.origin;
  if (origin) return origin !== 'null' && hostAllowed(origin);

  const referer = req.headers.referer;
  if (referer) return hostAllowed(referer);

  // En navigering (formulär eller länk) som varken har Origin eller Referer
  // har inte intygat något ursprung. Lita inte på den. Andra Sec-Fetch-Mode
  // (cors, no-cors, same-origin) kan komma från vanliga icke-webbläsarklienter
  // och avgörs i stället av header-kravet nedan.
  if (String(req.headers['sec-fetch-mode'] || '').toLowerCase() === 'navigate') return false;

  // Helt utan webbläsarattestering: cookie-autentiserad JSON-mutation kräver
  // den egna headern. Övriga anrop (t.ex. webhookar utan cookie) påverkas inte.
  const isJson = String(req.headers['content-type'] || '').toLowerCase().includes('application/json');
  if (isMutatingMethod(req.method) && req.headers.cookie && isJson) return hasCsrfHeader(req);
  return true;
};


const publicUser = (user) => {
  const isAdmin = isAdminUser(user);
  return {
    id: user.id,
    email: user.email,
    name: user.display_name,
    role: isAdmin ? 'admin' : 'student',
    isAdmin,
    createdAt: user.created_at,
    emailVerified: Boolean(user.email_verified_at),
  };
};

/**
 * Kontouppgifterna som hör till den aktiva barnprofilen. I barnläget är det den
 * enda identiteten som lämnas ut: aldrig förälderns e-post, namn, roll eller
 * verifieringsstatus.
 */
const childUser = (child) => ({ id: child.id, name: child.name, role: 'student', isAdmin: false });

// ---------------------------------------------------------------- auth-skydd
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const emailVerificationRequired = () => process.env.REQUIRE_EMAIL_VERIFICATION === '1';
const emailKey = (email) => crypto.createHash('sha256').update(String(email).toLowerCase()).digest('hex').slice(0, 32);

// H3.6.70: kontonyckeln är HMAC:ad med en processhemlighet och lever bara i
// admission-kontrollens minne. Den skrivs aldrig till logg eller databas, och
// kända/okända adresser behandlas lika. Användar-id:n från en verifierad
// session är redan betrodda och HMAC:as av samma skäl.
// H3.7.12 (M-1): räknaren för misslyckade inloggningar per konto. Fönstret är
// långt (24 timmar) eftersom det bara styr svarstiden, aldrig åtkomst. Taket är
// högt och används aldrig för att spärra: den gamla hårda 15-minuterslåsningen
// per e-postadress är borttagen, så en angripare kan inte låsa ute kontot.
const LOGIN_FAILURE_KEY_LIMIT = 1_000;
const LOGIN_FAILURE_WINDOW_MS = 24 * 60 * 60_000;
// H3.7.12: en hård källgräns som aldrig nollställs av en lyckad inloggning. Utan
// den kunde en angripare med ett eget giltigt konto nollställa IP-räknaren och
// fortsätta gissa utan tak. Mjuk gräns (50) finns kvar för skol-NAT: en lyckad
// inloggning nollställer den, medan den hårda gränsen (200) bara löper ut.
const LOGIN_IP_HARD_LIMIT = 200;
const LOGIN_IP_HARD_WINDOW_MS = 15 * 60_000;
const loginDelayGate = createLoginDelayGate();
const loginFailureKey = (email) => `login:fail:${emailKey(email)}`;
const AUTH_ACCOUNT_SECRET = crypto.randomBytes(32);
const admissionAccountKey = (value) => crypto.createHmac('sha256', AUTH_ACCOUNT_SECRET)
  .update(String(value)).digest('hex').slice(0, 32);

function authAccountKey(method, pathname, body, user) {
  if (method === 'POST' && pathname === '/api/auth/login') {
    const email = String(body?.email ?? '').trim().toLowerCase();
    return `email:${admissionAccountKey(email)}`;
  }
  if ((method === 'DELETE' && pathname === '/api/auth/account')
    || (method === 'POST' && pathname === '/api/parent/active-child')) {
    return user?.id ? `user:${admissionAccountKey(user.id)}` : null;
  }
  return null;
}



const rateError = (retryAfter, message) => new HttpError(
  429,
  'RATE_LIMITED',
  message.replace('{seconds}', String(retryAfter)),
  { retryAfter },
);

/** Räknar ett försök och kastar 429 när gränsen är nådd. */
function enforceAttempt(ctx, key, { limit, windowMs, message }) {
  const state = attempt(key, { limit, windowMs });
  if (!state.blocked) return;
  ctx.res.setHeader('Retry-After', String(state.retryAfter));
  throw rateError(state.retryAfter, message);
}

/**
 * H3.6.11 (M-04): samma AI-kvot gäller för alla anrop som kostar ett AI-svar.
 * H3.6.17: kontrollen tar nu en atomisk reservation i samma transaktion som
 * antalet läses (reserveAiUsage). Två samtidiga anrop kan därför inte båda
 * passera den sista lediga platsen, varken inom en process eller mellan
 * processer som delar databasen. Reservationen släpps alltid när svaret har
 * sparats eller anropet har misslyckats; ett misslyckat AI-anrop kostar alltså
 * fortfarande ingen kvot.
 */
function assertAiAllowance(userId, learner = { kind: 'user', id: userId }) {
  const reservation = reserveAiUsage(userId, learner);
  if (!reservation.ok) {
    const allowance = reservation.allowance;
    if (allowance.remaining <= 0) {
      throw new HttpError(
        429,
        'AI_LIMIT',
        allowance.premium
          ? `Du har nått dagens trygghetsgräns (${allowance.limit} svar). Den återställs vid midnatt svensk tid.`
          : `Du har använt dagens ${FREE_AI_MESSAGES_PER_DAY} gratismeddelanden. Premium ger obegränsad AI-chatt. Gränsen återställs vid midnatt svensk tid.`,
        allowance.premium ? {} : { upgrade: '/app.html#/premium' },
      );
    }
    throw new HttpError(429, 'AI_RATE', 'Du skickar frågor väldigt snabbt. Vänta en minut och fortsätt sedan.');
  }
  return reservation;
}

/** Antal sparade filer och deras sammanlagda storlek för ett konto. */
const uploadTotals = (userId) => db.prepare(
  'SELECT COUNT(*) AS files, COALESCE(SUM(size), 0) AS bytes FROM uploads WHERE user_id = ?',
).get(userId) ?? { files: 0, bytes: 0 };

// Checkout skapar en order – och vid kortbetalning en Stripe-session – per
// anrop. Tio försök per tio minuter räcker gott för normala omförsök utan att en
// klient kan skapa obegränsat med ordrar. Fönstret kan bara kortas i testmiljö,
// så att återställningen kan prövas utan att vänta i tio minuter i drift.
const CHECKOUT_LIMIT = 10;
const CHECKOUT_WINDOW_MS = 10 * 60_000;
function checkoutWindowMs() {
  if (process.env.NODE_ENV !== 'test') return CHECKOUT_WINDOW_MS;
  const override = Number(process.env.CHECKOUT_RATE_WINDOW_MS);
  return Number.isInteger(override) && override >= 1 && override <= CHECKOUT_WINDOW_MS
    ? override : CHECKOUT_WINDOW_MS;
}

/** Stoppar förfrågan om nyckeln redan är låst (används före inloggningsförsök). */
const AUTH_ADMISSION_ROUTES = new Map([
  ['POST /api/auth/login', 'high'],
  // Signup och reset får bara använda 12 av de 18 platserna, så en burst av
  // dem kan aldrig fylla hela kön och stänga ute login.
  ['POST /api/auth/register', 'low'],
  ['POST /api/auth/reset', 'low'],
  // Även dessa verifierar lösenordet och ska därför omfattas av samma tak.
  ['DELETE /api/auth/account', 'high'],
  ['POST /api/parent/active-child', 'high'],
]);

function authAdmissionClass(method, pathname) {
  return AUTH_ADMISSION_ROUTES.get(`${method} ${pathname}`) ?? null;
}

function guardLocked(ctx, key, message) {
  const state = checkLimit(key);
  if (!state.blocked) return;
  ctx.res.setHeader('Retry-After', String(state.retryAfter));
  throw rateError(state.retryAfter, message);
}

/**
 * Skickar verifieringslänk om e-postutskick är konfigurerat. Länken byggs
 * aldrig från förfrågans Host-header; saknas en säker APP_ORIGIN skickas inget.
 */
async function sendVerificationEmail(user) {
  if (!mailConfigured()) return { delivery: 'unconfigured' };
  const base = publicBaseUrl();
  if (!base) {
    console.error('Verifieringsmejl kunde inte skickas: APP_ORIGIN saknas eller är ogiltig.');
    return { delivery: 'unconfigured' };
  }
  const token = createAuthToken(user.id, 'verify', 48 * 60);
  // Länken måste peka på appen. Enbart base plus hash (utan /app.html) är
  // landningssidan, inte appen.
  const link = `${base}/app.html#/verifiera?token=${token}`;
  // H3.7.11: utskicket inväntas, så att svaret kan säga att det misslyckades.
  // Ett misslyckat utskick lämnar ingen giltig token kvar, och loggen får
  // aldrig innehålla adressen eller länken.
  const result = await sendMail({
    to: user.email,
    subject: 'Verifiera din e-postadress – Study Reward',
    text: `Hej!\n\nBekräfta din e-postadress för Study Reward genom att öppna länken:\n${link}\n\nLänken gäller i 48 timmar. Om du inte skapade kontot kan du ignorera mejlet.\n`,
  });
  if (!result.sent) {
    console.error(`Verifieringsmejl kunde inte skickas (${result.reason ?? 'UNKNOWN'}).`);
    revokeAuthTokens(user.id, 'verify');
    return { delivery: 'failed' };
  }
  return { delivery: 'email' };
}

function getProfile(userId) {
  const row = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(userId);
  if (!row) return { track: 'grund', scope: '7', year: null, accountType: 'student' };
  const accountType = row.account_type === 'parent' ? 'parent' : 'student';
  if (row.track === 'gym') {
    const studyYear = ['GY1', 'GY2', 'GY3'].includes(String(row.study_year)) ? String(row.study_year) : 'GY1';
    const program = getProgram(row.program);
    // Ett gymnasiekonto kan skapas innan eleven valt program. Profilen är då
    // fortfarande gymnasiet och programväljaren visas i stället för att kontot
    // tyst faller tillbaka till grundskolan.
    if (!program) {
      return {
        track: 'gym', scope: studyYear, year: studyYear,
        program: null, programName: null, inriktning: null, inriktningName: null, accountType,
      };
    }
    const inriktning =
      program.inriktningar.find((i) => i.id === row.inriktning) ?? program.inriktningar[0] ?? null;
    return {
      track: 'gym',
      scope: studyYear,
      year: studyYear,
      program: program.code,
      programName: program.name,
      inriktning: inriktning?.id ?? null,
      inriktningName: inriktning?.name ?? null,
      accountType,
    };
  }
  if (row.track === 'grund' && /^[1-9]$/.test(String(row.scope))) {
    return { track: 'grund', scope: String(row.scope), year: null, accountType };
  }
  return { track: 'grund', scope: '7', year: null, accountType };
}

/** Validate a grundskole-selection and return the canonical profile values. */
function resolveSelection(track, scope) {
  if (track !== undefined && track !== null && track !== '' && track !== 'grund') {
    if (track !== 'gym') {
      throw new HttpError(400, 'BAD_TRACK', 'Välj grundskola eller gymnasiet.');
    }
  }
  const grade = Number(scope);
  if (!Number.isInteger(grade) || grade < 1 || grade > 9) {
    throw new HttpError(400, 'BAD_SCOPE', 'Välj årskurs 1–9.');
  }
  return { track: 'grund', scope: String(grade), year: null };
}

/**
 * Gymnasieval vid registrering: eleven väljer bara årskurs (Gy 1–3). Program
 * och inriktning väljs i programväljaren efter första inloggningen, så att
 * registreringen inte kräver ett programval eleven kanske inte gjort än.
 */
function resolveGymYearSelection(year) {
  const studyYear = String(year ?? 'GY1');
  if (!['GY1', 'GY2', 'GY3'].includes(studyYear)) {
    throw new HttpError(400, 'BAD_YEAR', 'Välj Gy 1, Gy 2 eller Gy 3.');
  }
  return { track: 'gym', scope: studyYear, year: studyYear, program: null, inriktning: null };
}

/** Validera ett gymnasieval: program, inriktning och studieår enligt Gy25. */
function resolveGymSelection(body) {
  const program = getProgram(body.program);
  if (!program) throw new HttpError(400, 'BAD_PROGRAM', 'Välj ett av de 18 nationella programmen.');
  const inriktning = program.inriktningar.find((i) => i.id === body.inriktning) ?? program.inriktningar[0] ?? null;
  const studyYear = ['GY1', 'GY2', 'GY3'].includes(String(body.year)) ? String(body.year) : 'GY1';
  return {
    track: 'gym',
    scope: studyYear,
    program: program.code,
    inriktning: inriktning?.id ?? null,
    year: studyYear,
  };
}

function saveProfile(userId, selection) {
  const row = {
    track: selection.track,
    scope: String(selection.scope),
    year: selection.year ?? null,
    program: selection.program ?? null,
    inriktning: selection.inriktning ?? null,
    studyYear: selection.track === 'gym' ? selection.year ?? 'GY1' : null,
  };
  db.prepare(`INSERT INTO profiles (user_id, track, scope, year, program, inriktning, study_year, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET track = excluded.track, scope = excluded.scope, year = excluded.year,
      program = excluded.program, inriktning = excluded.inriktning, study_year = excluded.study_year,
      updated_at = excluded.updated_at`)
    .run(userId, row.track, row.scope, row.year, row.program, row.inriktning, row.studyYear, nowIso());
}

function subjectsForProfile(profile) {
  return getSubjects(profile.track, profile.scope).map((s) => {
    const levels = (s.levels ?? []).map((l) => ({ id: l.id, name: l.name, recommended: true }));
    const group = subjectGroupFor(s.id);
    return {
      id: s.id,
      name: s.name,
      icon: s.icon,
      group: group ? { id: group.id, name: group.name, order: group.subjectIds.indexOf(s.id) } : null,
      levels,
      recommendedLevel: levels[0]?.id ?? null,
      areaCount: s.areas.length,
    };
  });
}

// ------------------------------------------------- gymnasieval per årskurs

const GYM_YEARS = ['GY1', 'GY2', 'GY3'];

/** En rad för ett ämne på en nivå, eller null om nivån inte finns. */
function gymSubjectRow(subjectId, levelId) {
  const subject = getGymSubject(subjectId);
  const level = getGymLevel(subjectId, levelId);
  if (!subject || !level) return null;
  const chapters = getGymChapters(subjectId, levelId);
  return {
    subjectId,
    levelId,
    name: subject.name,
    icon: subject.icon,
    levelName: level.label,
    points: level.points,
    chapterCount: chapters.length,
    hasContent: chapters.length > 0,
  };
}

/** Alla ämnen och nivåer som hör till programmet och inriktningen. */
function gymCatalog(profile) {
  const data = subjectsForProgram(profile.program, profile.inriktning);
  if (!data) return [];
  const names = new Map(gymCategories.map((c) => [c.id, c.name]));
  const rows = [];
  for (const [category, list] of Object.entries(data.groups)) {
    for (const entry of list) {
      const row = gymSubjectRow(entry.subjectId, entry.levelId);
      if (row) rows.push({ ...row, category, categoryName: names.get(category) ?? category });
    }
  }
  return rows;
}

/** Elevens valda ämnen, uppdelade per studieår och filtrerade på programmet. */
function gymSelections(userId, profile) {
  /** @type {Record<string, NonNullable<ReturnType<typeof gymSubjectRow>>[]>} */
  const years = Object.fromEntries(GYM_YEARS.map((y) => [y, []]));
  const rows = db.prepare(`SELECT study_year, subject_id, level_id FROM gym_subject_selections
    WHERE user_id = ? AND program = ? ORDER BY created_at`).all(userId, profile.program);
  for (const row of rows) {
    const subject = gymSubjectRow(row.subject_id, row.level_id);
    if (subject && years[row.study_year]) {
      years[row.study_year].push({ ...subject, studyYear: row.study_year });
    }
  }
  return years;
}

function gymFavorites(userId) {
  const rows = db.prepare('SELECT subject_id, level_id FROM gym_favorites WHERE user_id = ? ORDER BY created_at').all(userId);
  return rows.map((row) => gymSubjectRow(row.subject_id, row.level_id)).filter(Boolean);
}

/**
 * Det samlade svaret som gymnasievyn och startsidan bygger på.
 * @param {string} userId
 * @param {Record<string, any>} [profile]
 */
function gymSelectionPayload(userId, profile = getProfile(userId)) {
  const base = { profile, track: profile.track, year: profile.scope, catalog: [], years: Object.fromEntries(GYM_YEARS.map((y) => [y, []])), favorites: [] };
  if (profile.track !== 'gym') return base;
  const program = getProgram(profile.program);
  return {
    ...base,
    program: program ? { code: program.code, name: program.name, inriktning: profile.inriktning, inriktningName: profile.inriktningName } : null,
    catalog: gymCatalog(profile),
    years: gymSelections(userId, profile),
    favorites: gymFavorites(userId),
  };
}

function requireGymProfile(userId) {
  const profile = getProfile(userId);
  if (profile.track !== 'gym' || !profile.program) {
    throw new HttpError(400, 'NO_GYM_PROGRAM', 'Välj program först.');
  }
  return profile;
}

function areaInProfile(profile, key) {
  const area = resolveAreaKey(key);
  if (!area || area.track !== 'grund') return null;
  return String(area.grade) === String(profile.scope) ? area : null;
}

/** Kapitel för elevens årskurs, via kapitel-id eller kapitelnyckel. */
function chapterInProfile(profile, subjectId, chapterIdOrKey) {
  if (profile.track !== 'grund') return null;
  const key = String(chapterIdOrKey ?? '');
  const parsed = parseChapterKey(key);
  if (parsed && (parsed.grade !== Number(profile.scope) || parsed.subjectId !== subjectId)) return null;
  const id = parsed ? parsed.chapterId : key.replace(/^.*:kap:/, '');
  const areas = getAreas('grund', profile.scope, subjectId) ?? [];
  const chapter = chaptersFor(Number(profile.scope), subjectId, areas).find((item) => item.id === id || item.key === key);
  if (!chapter) return null;
  const subject = getSubjects(profile.track, profile.scope).find((item) => item.id === subjectId);
  return { ...chapter, subjectId, subjectName: subject?.name ?? subjectId };
}

function chapterForRequest(ctx, profile, raw) {
  const parsed = parseChapterKey(raw);
  if (!parsed) throw new HttpError(400, 'BAD_CHAPTER', 'Välj ett kapitel.');
  if (parsed.grade !== Number(profile.scope)) throw new HttpError(400, 'BAD_CHAPTER', 'Kapitlet matchar inte din årskurs.');
  const chapter = chapterInProfile(profile, parsed.subjectId, parsed.chapterId);
  if (!chapter) throw new HttpError(404, 'NO_CHAPTER', 'Kapitlet finns inte för din årskurs.');
  return chapter;
}

/** Alla frågor i kapitlets delkapitel, med områdesinfo kvar per fråga. */
function chapterPool(chapter) {
  const questions = [];
  for (const area of chapter.areas) {
    const quiz = getAreaQuiz(area.key);
    for (const question of quiz?.all ?? []) {
      questions.push({
        ...question,
        key: questionKeyOf(area.key, question),
        areaKey: area.key,
        areaTitle: area.title,
        subjectId: chapter.subjectId,
      });
    }
  }
  return questions;
}

const todayKey = () => new Date().toISOString().slice(0, 10);

// H3.6.93: en session tillhör den dag den avslutades, inte den dag den
// började. Annars gav ett pass som började 23:58 och slutade 00:01 noll
// minuter "idag" trots att användaren just hade studerat. Äldre rader utan
// ended_at använder started_at.
const sessionDay = (row) => String(row.ended_at ?? row.started_at ?? '').slice(0, 10);

function studyDaysThisWeek(learner) {
  const rows = db.prepare(`SELECT DISTINCT COALESCE(substr(ended_at, 1, 10), substr(started_at, 1, 10)) AS day
    FROM study_sessions
    WHERE learner_kind = ? AND learner_id = ? AND COALESCE(ended_at, started_at) >= ?`)
    .all(learner.kind, learner.id, weekStartIso());
  return rows.map((r) => r.day).filter(Boolean);
}

function weekStartIso() {
  const now = new Date();
  const day = (now.getUTCDay() + 6) % 7;
  const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - day));
  return monday.toISOString().slice(0, 10);
}

/** Poäng till rätt mottagare: barnets egen liggare eller kontots. */
function awardLearner(learner, delta, reason, detail, dedupeKey) {
  if (learner.kind === 'child') {
    const result = db.prepare(`INSERT OR IGNORE INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)`).run(newId(), learner.id, delta, reason, detail ?? null, dedupeKey, nowIso());
    return { awarded: result.changes > 0, delta: result.changes > 0 ? delta : 0 };
  }
  return award(learner.id, delta, reason, detail, dedupeKey);
}

function maybeAwardFiveDays(learner) {
  const days = studyDaysThisWeek(learner);
  if (days.length < 5) return { awarded: false, days: days.length };
  const result = awardLearner(learner, POINTS.fiveStudyDays, 'Studerat fem dagar samma vecka', `${days.length} studiedagar`, `week5:${isoWeekKey()}`);
  return { awarded: result.awarded, days: days.length };
}

function recordSession(learner, ownerUserId, startedAt, endedAt, seconds, areaKeyValue, subjectId, { completed = false } = {}) {
  const id = newId();
  db.prepare(`INSERT INTO study_sessions (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`)
    .run(id, ownerUserId, learner.kind, learner.id, areaKeyValue ?? null, subjectId ?? null, startedAt, endedAt, seconds, completed ? nowIso() : null);
  return id;
}

function timerStats(learner) {
  const rows = db.prepare(`SELECT started_at, ended_at, seconds FROM study_sessions WHERE learner_kind = ? AND learner_id = ? ORDER BY started_at DESC`).all(learner.kind, learner.id);
  const today = todayKey();
  const weekStart = weekStartIso();
  let todaySeconds = 0;
  let weekSeconds = 0;
  let totalSeconds = 0;
  const byDay = new Map();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    byDay.set(d.toISOString().slice(0, 10), 0);
  }
  for (const row of rows) {
    const day = sessionDay(row);
    totalSeconds += row.seconds;
    if (day >= weekStart) weekSeconds += row.seconds;
    if (day === today) todaySeconds += row.seconds;
    if (byDay.has(day)) byDay.set(day, byDay.get(day) + row.seconds);
  }
  const labels = ['sön', 'mån', 'tis', 'ons', 'tor', 'fre', 'lör'];
  const chart = [...byDay.entries()].map(([day, seconds]) => ({
    day,
    label: labels[new Date(`${day}T00:00:00Z`).getUTCDay()],
    minutes: Math.round(seconds / 60),
  }));
  return {
    todayMinutes: Math.round(todaySeconds / 60),
    weekMinutes: Math.round(weekSeconds / 60),
    totalMinutes: Math.round(totalSeconds / 60),
    chart,
    studyDaysThisWeek: studyDaysThisWeek(learner).length,
  };
}

/** Nivåer som teoridelen erbjuder för elevens spår. */
function theoryLevelsFor(profile) {
  if (profile.track === 'gym') {
    return GYM_LEVELS.map((level) => ({ id: level.id, label: level.short, full: level.label, cefr: level.cefr }));
  }
  return GRUND_LEVELS.map((level) => ({ id: String(level.grade), label: `Årskurs ${level.grade}`, full: level.label, cefr: level.cefr }));
}

/** Nivå-id i teorins format: g6–g9 för grundskolan, nyb1–fordj3 för gymnasiet. */
function theoryLevelFor(profile, requested) {
  // En barnprofil är låst till sin egen årskurs. En begäran om en högre nivå
  // får aldrig öppna innehåll som hör till en senare årskurs.
  if (profile.child) return `g${profile.child.grade}`;
  const options = theoryLevelsFor(profile);
  const picked = options.find((option) => option.id === String(requested || ''))
    ?? options.find((option) => option.id === String(profile.scope))
    ?? options[0];
  return profile.track === 'gym' ? picked.id : `g${picked.id}`;
}

function requireUser(ctx) {
  if (!ctx.user) throw new HttpError(401, 'UNAUTHENTICATED', 'Du måste vara inloggad för att göra det här.');
  return ctx.user;
}

/**
 * Löser upp vem som studerar i den här requesten – en gång. Resultatet sparas
 * på ctx, så att varje handler i samma request ser exakt samma elev. Ingen
 * handler kan få olika svar på frågan om det är barnet eller kontot.
 *
 * En session som pekar på en barnprofil som inte längre finns, eller som
 * tillhör ett annat konto, är ogiltig. Den får aldrig tyst falla tillbaka till
 * förälderns learner.
 */
function resolveLearner(ctx) {
  if (ctx.learner) return ctx.learner;
  const user = requireUser(ctx);
  /** @type {SqlRow | null} */
  let child = null;
  if (ctx.token) {
    const session = db.prepare('SELECT active_child_id FROM sessions WHERE token_hash = ?').get(sessionTokenHash(ctx.token));
    if (session?.active_child_id) {
      child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?')
        .get(session.active_child_id, user.id) ?? null;
      if (!child) {
        throw new HttpError(401, 'INVALID_SESSION', 'Sessionen gäller en barnprofil som inte längre finns. Logga in igen.');
      }
    }
  }
  ctx.learner = child
    ? { ...childLearner(child.id), child }
    : { ...userLearner(user.id), child: null };
  return ctx.learner;
}

/** Aktiv barnprofil i sessionen, om föräldern har växlat till ett barn. */
function activeChild(ctx) {
  if (!ctx.user) return null;
  return resolveLearner(ctx).child;
}

/** Vem som studerar just nu: kontot eller en barnprofil. */
function learnerFor(ctx) {
  return resolveLearner(ctx);
}

/**
 * Sessionen måste fortfarande finnas och tillhöra samma konto. Används efter
 * ett await som föregår en skrivning: under väntan kan kontot ha raderats.
 */
function assertUserActive(ctx) {
  const user = requireUser(ctx);
  if (!ctx.token) throw new HttpError(401, 'UNAUTHENTICATED', 'Sessionen hittades inte.');
  const session = db.prepare('SELECT user_id, active_child_id, expires_at FROM sessions WHERE token_hash = ?')
    .get(sessionTokenHash(ctx.token));
  // Utgångstiden kontrolleras igen: sessionen kan ha gått ut medan ett AI- eller
  // betalningsanrop väntade, även om den var giltig när requesten började.
  if (!session || session.user_id !== user.id || session.expires_at <= nowIso()) {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Sessionen har gått ut. Logga in igen.');
  }
  return { user, session };
}

/**
 * En learner som löstes upp före ett await kan ha raderats medan requesten
 * väntade (t.ex. på AI-svaret). Kontrollen verifierar sessionen och
 * barnprofilen igen och nekar med 401 om identiteten inte längre är aktiv.
 * Inget svar och ingen studieplan får sparas med den gamla identiteten.
 */
function assertLearnerActive(ctx, learner) {
  const user = requireUser(ctx);
  const session = ctx.token
    ? db.prepare('SELECT user_id, active_child_id, expires_at FROM sessions WHERE token_hash = ?').get(sessionTokenHash(ctx.token))
    : null;
  if (!session || session.user_id !== user.id) {
    // Barnsessioner avslutas när barnprofilen raderas. Då är det barnprofilen
    // som är borta, inte kontot, och svaret ska säga det.
    throw learner.kind === 'child'
      ? new HttpError(401, 'INVALID_SESSION', 'Sessionen gäller en barnprofil som inte längre finns. Logga in igen.')
      : new HttpError(401, 'UNAUTHENTICATED', 'Sessionen har gått ut. Logga in igen.');
  }
  if (session.expires_at <= nowIso()) {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Sessionen har gått ut. Logga in igen.');
  }
  if (learner.kind === 'child') {
    if (session.active_child_id !== learner.id) {
      throw new HttpError(401, 'INVALID_SESSION', 'Sessionen gäller inte längre den här barnprofilen. Logga in igen.');
    }
    const child = db.prepare('SELECT 1 FROM children WHERE id = ? AND parent_user_id = ?').get(learner.id, user.id);
    if (!child) {
      throw new HttpError(401, 'INVALID_SESSION', 'Sessionen gäller en barnprofil som inte längre finns. Logga in igen.');
    }
  } else if (session.active_child_id) {
    // Sessionen har växlat till en barnprofil medan requesten väntade.
    throw new HttpError(401, 'INVALID_SESSION', 'Sessionen gäller inte längre kontot. Logga in igen.');
  }
  return learner;
}

/**
 * Avbryter en Checkout-session som skapats hos Stripe men inte kunde sparas
 * lokalt. Anropet är en kompensationsåtgärd utanför SQLite-transaktionen:
 * misslyckas det får sessionen löpa ut av sig själv, och en sen betalning
 * hanteras som en avstämningspost i webhooken.
 */
async function compensateCheckoutSession(sessionId) {
  const result = await expireCheckoutSession(sessionId);
  if (!result.expired) {
    console.error('Stripe-sessionen kunde inte avbrytas:', result.reason || 'okänt fel');
  }
  return result;
}

/**
 * Prov som tillhör aktiv elev. Uppslaget är learner-scopat även i
 * föräldraläget: ett prov som hör till en barnprofil kan varken läsas eller
 * ändras genom förälderns learner-kontext, och tvärtom.
 */
function examAttemptFor(ctx) {
  const user = requireUser(ctx);
  const learner = learnerFor(ctx);
  return db.prepare(`SELECT * FROM exam_attempts
    WHERE id = ? AND learner_kind = ? AND learner_id = ? AND owner_user_id = ?`)
    .get(ctx.params.id, learner.kind, learner.id, user.id) ?? null;
}

/** Profilen som styr årskurs och innehåll – barnprofilen har egen årskurs. */
function profileFor(ctx) {
  const child = activeChild(ctx);
  if (child) {
    return {
      track: 'grund', scope: String(child.grade), year: null,
      child: { id: child.id, name: child.name, grade: child.grade },
    };
  }
  return getProfile(ctx.user.id);
}

function shuffleQuestions(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function tierCounts(questions) {
  const byTier = { grund: 0, medel: 0, avancerad: 0 };
  for (const question of questions) {
    const tier = question.tier === 'medel' || question.tier === 'avancerad' ? question.tier : 'grund';
    byTier[tier] += 1;
  }
  return byTier;
}

/**
 * Blandad svårighetsgrad: ungefär 40 % grund, 35 % medel och 25 % avancerad.
 * Inom varje nivå varvas de fyra eviga typerna så att även ett kort premiumquiz
 * får begrepp, analys, beräkning och felanalys med.
 */
function pickMixedQuestions(questions, count) {
  const tiers = ['grund', 'medel', 'avancerad'];
  const types = ['begrepp', 'analys', 'berakning', 'felanalys'];
  /** @type {Record<string, Record<string, any[]>>} */
  const buckets = Object.fromEntries(tiers.map((tier) => [tier, Object.fromEntries(types.map((type) => [type, []]))]));
  for (const question of questions) {
    const tier = tiers.includes(question.tier) ? question.tier : 'grund';
    const type = types.includes(question.type) ? question.type : 'begrepp';
    buckets[tier][type].push(question);
  }
  for (const tier of tiers) {
    for (const type of types) buckets[tier][type] = shuffleQuestions(buckets[tier][type]);
  }
  const grundWanted = Math.round(count * 0.4);
  const medelWanted = Math.round(count * 0.35);
  /** @type {[string, number, number][]} */
  const tierPlan = [
    ['grund', grundWanted, 0],
    ['medel', medelWanted, 2],
    ['avancerad', Math.max(0, count - grundWanted - medelWanted), 1],
  ];
  const picked = [];
  const used = new Set();
  for (const [tier, wanted, start] of tierPlan) {
    let taken = 0;
    // Fyll på varv för varv så att typerna blandas i stället för att en typ tar allt.
    for (let round = 0; taken < wanted && round < 30; round++) {
      for (let offset = 0; offset < types.length && taken < wanted; offset++) {
        const type = types[(start + round + offset) % types.length];
        const question = buckets[tier][type].find((item) => !used.has(item.key));
        if (!question) continue;
        if (picked.length >= count) break;
        picked.push(question);
        used.add(question.key);
        taken += 1;
      }
    }
  }
  if (picked.length < count) {
    for (const question of shuffleQuestions(questions)) {
      if (picked.length >= count) break;
      if (used.has(question.key)) continue;
      picked.push(question);
      used.add(question.key);
    }
  }
  return shuffleQuestions(picked).slice(0, count);
}

/** Grundskolans ämnen för en vald årskurs, med NO/SO-gruppering. */
function grundQuizSubjects(grade) {
  return getSubjects('grund', String(grade)).map((subject) => {
    const group = subjectGroupFor(subject.id);
    return {
      id: subject.id,
      name: subject.name,
      icon: subject.icon,
      group: group ? { id: group.id, name: group.name } : null,
    };
  });
}

/** Gymnasiekurser (ämne + nivå) som eleven har i sitt program och som har innehåll. */
function gymQuizSubjects(profile) {
  if (profile.track !== 'gym' || !profile.program) return [];
  const seen = new Set();
  return gymCatalog(profile)
    .filter((row) => row.hasContent)
    .filter((row) => {
      const key = `${row.subjectId}:${row.levelId}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((row) => ({
      key: `${row.subjectId}:${row.levelId}`,
      id: row.subjectId,
      levelId: row.levelId,
      name: row.name,
      levelName: row.levelName,
      icon: row.icon,
      chapterCount: row.chapterCount,
    }));
}

/** Områden för ett valt ämne, med det faktiska antalet frågor per område. */
function premiumQuizAreas(subject, questions) {
  const counts = new Map();
  for (const question of questions) counts.set(question.areaKey, (counts.get(question.areaKey) ?? 0) + 1);
  return subject.areas.map((area) => ({
    key: area.key,
    title: area.title,
    count: counts.get(area.key) ?? 0,
  }));
}

function requirePremium(ctx) {
  const user = requireUser(ctx);
  const subscription = subscriptionFor(user.id);
  if (!subscription.premium) {
    throw new HttpError(402, 'PREMIUM_REQUIRED', 'Den här funktionen ingår i StudyReward Premium. Uppgradera för att låsa upp hela frågebanken, prov och studieplaner.',       { upgrade: '/app.html#/premium' });
  }
  return { user, subscription };
}

/** Är kontot i barnläge? Då får inga föräldrainställningar ändras. */
function requireParentMode(ctx) {
  const user = requireUser(ctx);
  if (activeChild(ctx)) {
    throw new HttpError(403, 'CHILD_MODE', 'Barnläget kan inte ändra förälderns inställningar. Logga ut från barnprofilen först.');
  }
  return user;
}

function childPoints(childId) {
  return Number(db.prepare('SELECT COALESCE(SUM(delta), 0) AS total FROM child_points_ledger WHERE child_id = ?').get(childId)?.total ?? 0);
}

/** Poänghistorik för aktiv elev – barnets egen liggare eller kontots. */
function learnerHistory(learner, limit = 50) {
  if (learner.kind === 'child') {
    return db.prepare('SELECT delta, reason, detail, created_at FROM child_points_ledger WHERE child_id = ? ORDER BY created_at DESC LIMIT ?')
      .all(learner.id, limit);
  }
  return history(learner.id, limit);
}

/**
 * Lägger till cookie-uppgraderingen bara när handlern inte redan sätter en
 * __Host-kaka. Utan kontrollen kunde ett inloggningssvar få två kakor med
 * samma namn och olika värden.
 */
function withUpgradeCookie(cookies, upgradeCookie) {
  const base = Array.isArray(cookies) ? cookies : [];
  if (!upgradeCookie) return base;
  if (base.some((cookie) => String(cookie).startsWith(`${HOST_SESSION_COOKIE}=`))) return base;
  return [...base, upgradeCookie];
}

function requireAdmin(ctx) {
  const user = requireUser(ctx);
  if (!isAdminUser(user)) throw new HttpError(403, 'FORBIDDEN', 'Endast administratörer har åtkomst.');
  return user;
}

/**
 * H3.7.29: läser ett positivt heltal ur en query-parameter. Tomt eller trasigt
 * värde ger standardvärdet, och ett för stort värde kapas. Därmed kan en
 * klient varken få ett negativt LIMIT/OFFSET eller en oändligt stor sidlista.
 */
function boundedIntegerParam(raw, fallback, max) {
  if (raw === null || raw === undefined || String(raw).trim() === '') return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) return fallback;
  return Math.min(value, max);
}

/**
 * H3.7.29: strikt datumgräns (ÅÅÅÅ-MM-DD) för kodlistans intervall. Ett
 * ogiltigt datum avvisas i stället för att tyst ignoreras, så att ett filter
 * aldrig ser ut att gälla när det inte gör det. `end` ger slutet på dagen.
 */
function premiumCodeDateBound(raw, end) {
  const value = String(raw ?? '').trim();
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new HttpError(400, 'BAD_DATE', 'Ange datum som ÅÅÅÅ-MM-DD.');
  }
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new HttpError(400, 'BAD_DATE', 'Ange ett giltigt datum som ÅÅÅÅ-MM-DD.');
  }
  return end ? `${value}T23:59:59.999Z` : `${value}T00:00:00.000Z`;
}

/**
 * H3.7.29: registreringssvaret är medvetet generiskt. Det säger varken om
 * adressen fanns eller vilket konto som skapades, så svaret kan inte användas
 * för att räkna upp konton. Klienten hämtar kontot via /api/auth/me.
 */
function signupAccepted(delivery) {
  return {
    ok: true,
    emailVerification: {
      required: emailVerificationRequired(),
      delivery,
      retryable: delivery === 'failed',
    },
  };
}

/**
 * H3.7.29: när en registrering gäller en adress som redan har ett konto skickas
 * ett neutralt meddelande till kontots ägare – aldrig en inloggning, aldrig en
 * verifieringslänk och aldrig uppgifter om kontot. Avsändaren får samma svar
 * som vid en ny registrering. Returvärdet har samma form som
 * sendVerificationEmail, så svaren blir identiska även när utskicket misslyckas.
 */
async function sendExistingAccountNotice(email) {
  if (!mailConfigured()) return 'unconfigured';
  if (!publicBaseUrl()) {
    console.error('Registreringsmeddelande kunde inte skickas: APP_ORIGIN saknas eller är ogiltig.');
    return 'unconfigured';
  }
  const result = await sendMail({
    to: email,
    subject: 'Registreringsförsök på Study Reward',
    text: 'Hej!\n\nNågon försökte skapa ett konto på Study Reward med din e-postadress. '
      + 'Om det var du kan du logga in med dina vanliga uppgifter eller återställa lösenordet. '
      + 'Om det inte var du kan du ignorera det här mejlet.\n',
  });
  if (!result.sent) {
    console.error(`Registreringsmeddelande kunde inte skickas (${result.reason ?? 'UNKNOWN'}).`);
    return 'failed';
  }
  return 'email';
}

/**
 * Ordern som hör till en avstämningspost, i den form adminvyn behöver. Ingen
 * e-postadress, Stripe-session eller betalningsreferens ingår – bara orderns
 * mänskliga referens och de uppgifter som behövs för att bedöma ärendet.
 */
function incidentOrderSummary(orderId) {
  if (!orderId) return null;
  const order = orderById(orderId);
  if (!order) return null;
  return {
    reference: order.reference,
    planId: order.plan_id,
    months: order.months,
    amountOre: order.amount_ore,
    method: order.method,
    status: order.status,
    createdAt: order.created_at,
    refundState: order.refund_state ?? 'none',
    disputeState: order.dispute_state ?? 'none',
  };
}

/** Visningsnamn för den administratör som utfört en åtgärd. Aldrig e-post. */
function incidentActorName(userId) {
  if (!userId) return null;
  return db.prepare('SELECT display_name FROM users WHERE id = ?').get(userId)?.display_name || 'Administratör';
}

function incidentSummary(row) {
  return {
    eventId: row.event_id,
    eventType: row.event_type,
    reason: row.reason,
    status: row.status ?? 'open',
    receivedAt: row.received_at,
    resolvedAt: row.resolved_at,
    amountOre: row.amount_ore,
    currency: row.currency,
    order: incidentOrderSummary(row.order_id),
  };
}

function incidentSubscription(row) {
  if (!row.order_id) return null;
  const subscription = subscriptionForOrder(row.order_id);
  if (!subscription) return null;
  return {
    id: subscription.id,
    planId: subscription.plan_id,
    months: subscription.months,
    status: subscription.status,
    startsAt: subscription.starts_at,
    expiresAt: subscription.expires_at,
    statusNote: subscription.status_note ?? null,
    updatedAt: subscription.status_updated_at ?? null,
  };
}

function incidentDetail(row) {
  return {
    ...incidentSummary(row),
    eventCreatedAt: row.event_created_at,
    resolutionNote: row.resolution_note ?? null,
    resolvedByName: incidentActorName(row.resolved_by),
    subscription: incidentSubscription(row),
  };
}

/** Sparar en granskningsrad för en adminåtgärd. Raderna raderas aldrig. */
/**
 * @param {{ eventId: string, action: string, fromStatus?: string | null,
 *   toStatus?: string | null, note: string, actorUserId?: string | null }} options
 */
function noteIncidentAction({ eventId, action, fromStatus = null, toStatus = null, note, actorUserId = null }) {
  db.prepare(`INSERT INTO stripe_incident_events
    (id, event_id, action, from_status, to_status, note, actor_user_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    newId(), eventId, action, fromStatus, toStatus,
    String(note ?? '').slice(0, 300), actorUserId, nowIso(),
  );
}

/** Granskningshistoriken för en post. Append-only, nyast först är inte nödvändigt. */
function incidentHistory(eventId) {
  return db.prepare(`SELECT action, from_status, to_status, note, actor_user_id, created_at
    FROM stripe_incident_events WHERE event_id = ? ORDER BY created_at, id LIMIT 100`).all(eventId)
    .map((row) => ({
      action: row.action,
      fromStatus: row.from_status,
      toStatus: row.to_status,
      note: row.note,
      actorName: incidentActorName(row.actor_user_id),
      createdAt: row.created_at,
    }));
}

// Bakgrundsjobb spåras så att en kontrollerad avstängning kan vänta in dem
// innan databasen stängs. Efter att avstängningen börjat startas inga nya.
const backgroundTimers = [];
const backgroundTasks = new Set();
let shuttingDown = false;

function runBackground(label, task) {
  if (shuttingDown) return null;
  let tracked;
  try {
    tracked = Promise.resolve().then(task);
  } catch (caught) {
    const error = asThrown(caught);
    console.error(`${label}:`, error?.message || error);
    return null;
  }
  tracked = tracked
    .catch((error) => console.error(`${label}:`, error?.message || error))
    .finally(() => backgroundTasks.delete(tracked));
  backgroundTasks.add(tracked);
  return tracked;
}

/** Skickar köade abonnemangshändelser utan att blockera svaret. */
function drainOutbox() {
  runBackground('Webhook-outbox', flushOutbox);
}

// ------------------------------------------------- H3.6 mutabakatsarbetare
// Arbetaren kör en begränsad omgång då och då. Den gör inga anrop när Stripe
// saknas, tar aldrig en post som en annan process äger och kan inte starta en
// ny omgång medan den förra pågår.
const RECONCILIATION_INTERVAL_MS = Math.max(
  60_000,
  Number(process.env.PAYMENT_RECONCILIATION_INTERVAL_MS) || 5 * 60_000,
);
let reconciliationBusy = false;

/** M-09: mutabakatet är påslaget om det inte uttryckligen stängts av. */
const reconciliationEnabled = () =>
  String(process.env.PAYMENT_RECONCILIATION || 'on').toLowerCase() !== 'off';

async function runReconciliationTick({ limit = 20, actorUserId = null } = {}) {
  if (reconciliationBusy) return { checked: 0, applied: 0, skipped: 1, reason: 'BUSY' };
  reconciliationBusy = true;
  try {
    // M-08: kön fylls på i varje omgång i stället för bara vid uppstart, så att
    // bevis som kommit medan servern kört också får en post. Seedningen läser
    // alla obundna rader i batchar och rör inga befintliga poster.
    let seeded = 0;
    try {
      seeded = seedReconciliationTasks();
    } catch (caught) {
      const error = asThrown(caught);
      console.error('Mutabakat: kunde inte fylla kön:', error?.message || error);
    }
    if (!paymentsConfigured()) {
      return { checked: 0, applied: 0, skipped: 1, seeded, reason: 'NOT_CONFIGURED' };
    }
    const summary = await reconcilePendingPayments({
      limit,
      owner: actorUserId ? `admin:${actorUserId}` : `recon:${process.pid}`,
      actorUserId,
    });
    if (summary.applied > 0) drainOutbox();
    return { ...summary, seeded };
  } finally {
    reconciliationBusy = false;
  }
}

// ---------------------------------------------------------------- handlers

const handlers = {
  // Liveness: svarar så länge processen och event-loopen lever. Gör medvetet
  // ingen databasfråga, så att en tillfällig låsning inte ser ut som en död
  // process. Används av Docker-proben före H3.7.11 och av Caddy.
  health: () => ({ ok: true, time: nowIso() }),

  // H3.7.11: readiness. Kräver att SQLite faktiskt kan köra en fråga mot
  // schemat. Svaret innehåller bara 'ok' eller 'error' – inga sökvägar,
  // tabellnamn eller felmeddelanden.
  ready() {
    try {
      // En riktig tabell, inte bara en konstant: frågan ska bevisa att schemat
      // kan läsas, inte bara att anslutningen finns.
      const row = db.prepare('SELECT COUNT(*) AS total FROM users').get();
      if (!row || !Number.isFinite(Number(row.total))) throw new Error('oväntat svar');
      return { status: 200, body: { ok: true, checks: { database: 'ok' }, time: nowIso() } };
    } catch {
      return { status: 503, body: { ok: false, checks: { database: 'error' }, time: nowIso() } };
    }
  },

  content() {
    return {
      tracks,
      grades: lgr22.grades.map((g) => ({
        grade: g.grade,
        label: g.label,
        subjects: [...g.subjects, ...bandSubjectsFor(g.grade)].map((s) => ({ id: s.id, name: s.name, icon: s.icon, areaCount: s.areas.length })),
      })),
      points: POINTS,
      levels: LEVELS,
      ai: aiStatus(),
    };
  },

  me(ctx) {
    const ai = aiStatus();
    const security = { mailConfigured: mailConfigured(), emailVerificationRequired: emailVerificationRequired() };
    if (!ctx.user) return { user: null, profile: null, ai, premium: false, plans: priceList(), security };
    const child = activeChild(ctx);
    if (child) {
      // Barnläget: bara barnets egen identitet och den funktionsbehörighet som
      // behövs. Ingen e-post, roll, verifieringsstatus eller abonnemangsdetaljer.
      const premium = isPremium(ctx.user.id);
      return {
        user: childUser(child),
        profile: profileFor(ctx),
        ai,
        subscription: { premium },
        premium,
        plans: priceList(),
        child: { id: child.id, name: child.name, grade: child.grade },
        childMode: true,
      };
    }
    return {
      user: publicUser(ctx.user),
      profile: getProfile(ctx.user.id),
      ai,
      subscription: subscriptionFor(ctx.user.id),
      premium: isPremium(ctx.user.id),
      aiAllowance: aiAllowance(ctx.user.id),
      plans: priceList(),
      security,
      child: null,
    };
  },

  async register(ctx) {
    const { email, password, name, track = 'grund', scope = '7', accountType = 'student' } = ctx.body;
    const normalized = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (normalized.length > 254 || !EMAIL_RE.test(normalized)) {
      throw new HttpError(400, 'BAD_EMAIL', 'Ange en giltig e-postadress.');
    }
    const problem = passwordProblem(password);
    if (problem) throw new HttpError(400, 'WEAK_PASSWORD', problem);
    const accountRole = String(accountType);
    if (!['student', 'parent'].includes(accountRole)) {
      throw new HttpError(400, 'BAD_ACCOUNT_TYPE', 'Välj Elev eller Förälder.');
    }
    enforceAttempt(ctx, `register:ip:${clientIpKey(clientIp(ctx.req))}`, {
      limit: 10,
      windowMs: 10 * 60_000,
      message: 'För många konton skapas just nu. Vänta {seconds} sekunder och försök igen.',
    });
    // Ett föräldrakonto har ingen årskurs. Profilen får grundskolans standardvärde
    // för kompatibilitet, men kontotypen gör att appen visar föräldravyn.
    const selection = accountRole === 'parent'
      ? { track: 'grund', scope: '7', year: null }
      : track === 'gym'
        ? (ctx.body.program ? resolveGymSelection(ctx.body) : resolveGymYearSelection(ctx.body.year))
        : resolveSelection(track, scope);
    // H3.7.29: en adress som redan har ett konto får samma generiska svar som
    // en ny registrering. Inget konto skapas, ingen session utfärdas och inga
    // kontouppgifter lämnas ut. Lösenordshashen räknas ändå, så att svarstiden
    // inte avslöjar om adressen fanns.
    if (getUserByEmail(normalized)) {
      await hashPasswordAsync(password);
      return { status: 201, body: signupAccepted(await sendExistingAccountNotice(normalized)) };
    }
    let user;
    try {
      user = await createUser(normalized, password, typeof name === 'string' ? name.slice(0, 60) : null);
    } catch (caught) {
      const error = asThrown(caught);
      // Två samtidiga registreringar av samma adress: den andra når
      // UNIQUE-villkoret. Den får samma generiska svar som en ny registrering
      // och aldrig den förstas konto.
      if (error instanceof EmailTakenError) {
        await hashPasswordAsync(password);
        return { status: 201, body: signupAccepted(await sendExistingAccountNotice(normalized)) };
      }
      throw error;
    }
    // ADMIN_EMAIL: ett konto som registreras med adminadressen får rollen admin.
    user = syncAdminRole(user);
    saveProfile(user.id, selection);
    if (accountRole === 'parent') {
      db.prepare("UPDATE profiles SET account_type = 'parent' WHERE user_id = ?").run(user.id);
    }
    // M-02: när verifiering krävs får registreringen ingen session. Annars
    // kunde ett overifierat konto använda appen direkt och kravet vore
    // verkningslöst. Sessionen skapas först vid inloggning efter verifiering.
    const verificationRequired = emailVerificationRequired();
    const session = verificationRequired ? null : createSession(user.id);
    const verification = await sendVerificationEmail(user);
    // H3.6.97 (§6): mottagaren behöver bara identifieraren. E-post och namn
    // skickas inte till en tredje part när de inte behövs.
    emitWebhookEvent(user.id, 'user.registered', {
      user: { id: user.id },
    }, { key: `user-${user.id}` });
    // H3.7.29: svaret innehåller ingen kontodata. Det ser likadant ut oavsett
    // om adressen var ny, så registreringen kan inte användas för att räkna upp
    // konton. Klienten hämtar kontot via /api/auth/me efter inloggning.
    return {
      status: 201,
      body: signupAccepted(verification.delivery),
      ...(session
        ? { cookies: [sessionCookie(session.token, { secure: requestIsHttps(ctx.req) })] }
        : {}),
    };
  },

  async login(ctx) {
    const { email, password } = ctx.body;
    const normalized = String(email ?? '').trim().toLowerCase();
    const ip = clientIp(ctx.req);
    // H3.7.16: den gamla kontonyckeln login:email:<hash> skrevs aldrig och
    // lästes aldrig efter M-1. Den är borttagen; login:fail:<hash> är den aktiva
    // kontoräknaren och login:ip/login:ip-hard de aktiva adressräknarna.
    const failureKey = loginFailureKey(normalized);
    // H3.6.98: räknaren använder en /64-grupperad nyckel, så ett IPv6-/64 inte
    // ger en ny kvot per adress och ::ffff:x räknas som x.
    const ipKey = `login:ip:${clientIpKey(ip)}`;
    const ipHardKey = `login:ip-hard:${clientIpKey(ip)}`;
    // H3.7.12 (M-1): ingen hård spärr per e-postadress. En angripare som skickar
    // fem fel från en annan adress får inte längre stänga ute kontot. IP-gränsen
    // finns kvar och är den som stoppar själva gissningstakten per klient.
    guardLocked(ctx, ipKey, 'För många inloggningsförsök just nu. Vänta {seconds} sekunder och försök igen.');
    guardLocked(ctx, ipHardKey, 'För många inloggningsförsök just nu. Vänta {seconds} sekunder och försök igen.');
    const user = getUserByEmail(normalized);
    // Jämför alltid mot ett hash, även när kontot saknas, så att svarstiden
    // inte avslöjar vilka e-postadresser som finns. Verifieringen är asynkron så
    // att en inloggning inte blockerar event-loopen för alla andra förfrågningar.
    const rawPassword = String(password ?? '');
    // H3.7.13: fördröjningen avbryts om klienten kopplar ner. Annars kunde en
    // angripare öppna en väntan och stänga anslutningen, och timern (upp till
    // 30 minuter) skulle ligga kvar och fylla de 32 vänteplatserna.
    const delayAbort = new AbortController();
    const abortDelay = () => delayAbort.abort();
    ctx.res.on('close', abortDelay);
    const valid = await verifyPasswordOrDummyAsync(rawPassword, user?.password_hash ?? null);
    if (!user || !valid) {
      // H3.7.13: scrypt-arbetet är klart. Intagsplatsen lämnas tillbaka innan
      // väntan, annars höll fyra väntande fel på ett konto kontots fyra platser
      // (och 18 väntande svar hela det globala intaget) i upp till 30 minuter.
      // Då fick rätt lösenord 503 och M-1-inlåsningen var tillbaka.
      ctx.releaseAdmission?.();
      // Räknaren ökar alltid, även för en adress som inte finns, så att svaret
      // inte kan användas för att räkna upp konton. Fördröjningen gäller bara
      // det här misslyckade svaret – ett lyckat försök svarar direkt.
      const failures = recordFailure(failureKey, {
        limit: LOGIN_FAILURE_KEY_LIMIT,
        windowMs: LOGIN_FAILURE_WINDOW_MS,
      });
      recordFailure(ipKey, { limit: 50, windowMs: 15 * 60_000 });
      recordFailure(ipHardKey, { limit: LOGIN_IP_HARD_LIMIT, windowMs: LOGIN_IP_HARD_WINDOW_MS });
      const delayMs = loginFailureDelayMs(failures.count, { scale: loginDelayScale() });
      try {
        if (delayMs > 0) {
          const outcome = await loginDelayGate.wait(delayMs, { signal: delayAbort.signal });
          // Ingen adress och inget kontoanteckning i loggen. Bara att kön var
          // full eller att väntan avbröts, så att en oväntad anstormning syns i
          // drift.
          if (outcome.skipped) console.warn('Inloggningsfördröjning: kön är full; svaret skickades direkt.');
          else if (outcome.cancelled) console.log('Inloggningsfördröjning avbruten: klienten kopplade ner eller servern stängs.');
        }
      } finally {
        ctx.res.off('close', abortDelay);
      }
      throw new HttpError(401, 'BAD_LOGIN', 'Fel e-postadress eller lösenord.');
    }
    ctx.res.off('close', abortDelay);
    if (emailVerificationRequired() && !isEmailVerified(user.id)) {
      throw new HttpError(403, 'EMAIL_NOT_VERIFIED', 'Verifiera din e-postadress innan du loggar in. Kontrollera inkorgen och skräpposten.');
    }
    // ADMIN_EMAIL: kontot får rollen admin i databasen automatiskt.
    const account = syncAdminRole(user);
    // H3.7.12: rätt lösenord nollställer den kontoanknutna felräknaren, så
    // att en tidigare ägare av enheten inte lämnar kvar en fördröjning.
    resetLimit(failureKey);
    // H3.7.02: en lyckad inloggning nollställer även den mjuka adressräknaren.
    // Annars kunde 50 gamla fel bakom en skol-NAT låsa alla i 15 minuter trots
    // rätt lösenord. Den hårda räknaren (200/15 min) nollställs aldrig här, så
    // ett eget konto kan inte användas för att få en ny gissningskvot.
    resetLimit(ipKey);
    // Äldre hashar och hashar med svagare parametrar uppgraderas tyst vid
    // lyckad inloggning. Ett fel här får inte kosta användaren inloggningen.
    const rehash = await rehashAfterLogin(user, rawPassword);
    const currentHash = () => db.prepare('SELECT password_hash FROM users WHERE id = ?')
      .get(user.id)?.password_hash ?? null;
    let expectedHash = user.password_hash;
    if (rehash === 'changed') {
      // Hashen ändrades medan inloggningen pågick (t.ex. en samtidig
      // lösenordsåterställning). Verifiera mot den nya raden innan sessionen
      // skapas, så att ett gammalt lösenord inte kan återuppstå.
      const fresh = currentHash();
      if (!fresh || !(await verifyPasswordAsync(rawPassword, fresh))) {
        throw new HttpError(401, 'BAD_LOGIN', 'Fel e-postadress eller lösenord.');
      }
      expectedHash = fresh;
    } else if (rehash === 'updated') {
      // Vår egen omskrivning ändrade raden; sessionen ska kontrolleras mot den
      // nya hashen, inte mot den gamla.
      expectedHash = currentHash();
      if (!expectedHash) throw new HttpError(401, 'BAD_LOGIN', 'Fel e-postadress eller lösenord.');
    }
    // En session som klienten hade före inloggningen ska inte kunna leva vidare.
    const prior = sessionTokenFromCookies(parseCookies(ctx.req.headers.cookie || ''));
    // Sessionen skapas i samma transaktion som en ny kontroll av hashen. Därmed
    // kan en samtidig återställning inte lämna kvar en session som skapades med
    // det gamla lösenordet efter att alla andra sessioner raderats.
    let session = createSessionIfPasswordUnchanged(user.id, expectedHash);
    if (!session) {
      const fresh = currentHash();
      if (!fresh || !(await verifyPasswordAsync(rawPassword, fresh))) {
        throw new HttpError(401, 'BAD_LOGIN', 'Fel e-postadress eller lösenord.');
      }
      session = createSessionIfPasswordUnchanged(user.id, fresh);
    }
    if (!session) throw new HttpError(401, 'BAD_LOGIN', 'Fel e-postadress eller lösenord.');
    // Den gamla sessionen tas bort först när den nya finns. Misslyckas
    // inloggningen i en samtidig lösenordsändring behåller klienten sin
    // tidigare giltiga session i stället för att bli utloggad.
    if (prior) destroySession(prior);
    return {
      body: {
        user: publicUser(account),
        profile: getProfile(user.id),
        emailVerification: { required: emailVerificationRequired(), delivery: mailConfigured() ? 'email' : 'unconfigured' },
      },
      cookies: [sessionCookie(session.token, { secure: requestIsHttps(ctx.req) })],
    };
  },

  async forgotPassword(ctx) {
    // Länken får bara byggas från en betrodd konfigurerad origin. I produktion
    // utan giltig APP_ORIGIN avbryts flödet i stället för att använda Host.
    const base = publicBaseUrl();
    if (!base) {
      console.error('Lösenordsåterställning är avstängd: APP_ORIGIN saknas eller är ogiltig.');
      throw new HttpError(503, 'RESET_UNAVAILABLE', 'Återställning av lösenord är inte tillgänglig just nu. Försök igen senare.');
    }
    const normalized = String(ctx.body.email ?? '').trim().toLowerCase();
    enforceAttempt(ctx, `forgot:ip:${clientIpKey(clientIp(ctx.req))}`, {
      limit: 20,
      windowMs: 60 * 60_000,
      message: 'För många förfrågningar. Vänta {seconds} sekunder och försök igen.',
    });
    enforceAttempt(ctx, `forgot:email:${emailKey(normalized)}`, {
      limit: 3,
      windowMs: 15 * 60_000,
      message: 'Vi har redan skickat en länk nyligen. Vänta {seconds} sekunder innan du försöker igen.',
    });
    const user = EMAIL_RE.test(normalized) ? getUserByEmail(normalized) : null;
    // Svaret får inte bero på om adressen finns eller om utskicket lyckades:
    // annars blir svarstiden och `delivery` en kontouppräkning. Mejlet skickas
    // därför utan att inväntas (samma mönster som sendVerificationEmail), och
    // `delivery` speglar bara konfigurationen.
    const delivery = mailConfigured() ? 'email' : 'unconfigured';
    if (user) {
      revokeAuthTokens(user.id, 'reset');
      const token = createAuthToken(user.id, 'reset', 60);
      sendMail({
        to: user.email,
        subject: 'Återställ ditt lösenord – Study Reward',
        text: `Hej!\n\nNågon har begärt att återställa lösenordet för ditt Study Reward-konto. Öppna länken för att välja ett nytt lösenord:\n${base}/app.html#/aterstall?token=${token}\n\nLänken gäller i 60 minuter och kan bara användas en gång. Om det inte var du kan du ignorera mejlet – ditt lösenord är oförändrat.\n`,
      }).catch(() => {});
    }
    // Samma svar oavsett om adressen finns, så att konton inte kan räknas upp.
    return { body: { ok: true, delivery } };
  },

  async resetPassword(ctx) {
    enforceAttempt(ctx, `reset:ip:${clientIpKey(clientIp(ctx.req))}`, {
      limit: 20,
      windowMs: 15 * 60_000,
      message: 'För många försök. Vänta {seconds} sekunder och försök igen.',
    });
    const problem = passwordProblem(ctx.body.password);
    if (problem) throw new HttpError(400, 'WEAK_PASSWORD', problem);
    // Hashning och alla databasskrivningar sker i auth-lagret. Token förbrukas,
    // lösenordet byts och sessionerna raderas i samma transaktion, så ett
    // samtidigt anrop eller ett hashfel kan aldrig lämna ett halvt byte.
    const result = await resetPasswordWithToken(String(ctx.body.token ?? ''), ctx.body.password);
    if (result.status !== 'ok') {
      throw new HttpError(400, 'BAD_TOKEN', 'Länken är ogiltig eller har gått ut. Begär en ny återställning.');
    }
    // En lyckad återställning ska inte lämna kvar en inloggningsspärr.
    const account = getUserById(result.userId);
    if (account?.email) {
      // Endast den aktiva kontoräknaren. Den döda login:email-nyckeln togs bort
      // i H3.7.16.
      resetLimit(loginFailureKey(account.email));
    }
    return { body: { ok: true } };
  },

  verifyEmail(ctx) {
    // H3.6.97 (§8): token skickas i POST-kroppen, aldrig i URL:en. Därmed
    // hamnar den inte i Caddy/access-loggar, webbläsarhistorik eller Referer.
    enforceAttempt(ctx, `verify:ip:${clientIpKey(clientIp(ctx.req))}`, {
      // En skola bakom samma NAT kan verifiera många konton i rad. Token är
      // 256 bitar och engångs, så taket gäller bara mot skräptrafik.
      limit: 100,
      windowMs: 15 * 60_000,
      message: 'För många verifieringsförsök. Vänta {seconds} sekunder och försök igen.',
    });
    // H3.7.03: token och e-postverifieringen skrivs i samma transaktion.
    const userId = verifyEmailWithToken(String(ctx.body?.token ?? ''));
    if (!userId) throw new HttpError(400, 'BAD_TOKEN', 'Verifieringslänken är ogiltig eller har gått ut.');
    return { body: { ok: true } };
  },

  async resendVerification(ctx) {
    // H3.7.11: e-postverifieringen kan skickas om. Svaret är identiskt oavsett
    // om adressen finns, redan är verifierad eller saknas, så att endpointen
    // inte kan användas för att räkna upp konton. Gränserna gäller före
    // uppslaget.
    enforceAttempt(ctx, `verify-resend:ip:${clientIpKey(clientIp(ctx.req))}`, {
      limit: 10,
      windowMs: 60 * 60_000,
      message: 'För många förfrågningar. Vänta {seconds} sekunder och försök igen.',
    });
    const normalized = String(ctx.body?.email ?? '').trim().toLowerCase();
    if (EMAIL_RE.test(normalized)) {
      enforceAttempt(ctx, `verify-resend:email:${emailKey(normalized)}`, {
        limit: 3,
        windowMs: 15 * 60_000,
        message: 'Vi har redan skickat ett verifieringsmejl nyligen. Vänta {seconds} sekunder innan du försöker igen.',
      });
    }
    const user = EMAIL_RE.test(normalized) ? getUserByEmail(normalized) : null;
    let delivery = mailConfigured() ? 'email' : 'unconfigured';
    if (user && emailVerificationRequired() && !isEmailVerified(user.id)) {
      revokeAuthTokens(user.id, 'verify');
      delivery = (await sendVerificationEmail(user)).delivery;
    }
    return { body: { ok: true, delivery } };
  },

  logout(ctx) {
    destroySession(ctx.token);
    // H3.7.02: både __Host-namnet och det gamla namnet rensas.
    return { body: { ok: true }, cookies: clearedSessionCookies({ secure: requestIsHttps(ctx.req) }) };
  },

  async deleteAccount(ctx) {
    const user = requireUser(ctx);
    // Raderingen går inte att ångra och kräver därför lösenordet igen, så att
    // en kvarglömd eller stulen session inte ensam kan radera kontot.
    enforceAttempt(ctx, `delete:user:${user.id}`, {
      limit: 5,
      windowMs: 15 * 60_000,
      message: 'För många försök. Vänta {seconds} sekunder och försök igen.',
    });
    const password = typeof ctx.body.password === 'string' ? ctx.body.password : '';
    if (!password) {
      throw new HttpError(400, 'PASSWORD_REQUIRED', 'Bekräfta raderingen med ditt lösenord.');
    }
    if (!(await verifyUserPassword(user.id, password))) {
      throw new HttpError(401, 'BAD_PASSWORD', 'Lösenordet stämmer inte.');
    }
    // H3.6.95: databaskontot raderas först. Filerna städas efter commit, så
    // ett fel i transaktionen lämnar kontot kvar med sina filer i stället för
    // ett konto utan filer. En kvarglömd katalog är ofarlig och kan städas.
    const userDir = path.resolve(STORAGE_DIR, user.id);
    deleteAccount(user.id);
    if (userDir.startsWith(`${STORAGE_DIR}${path.sep}`)) {
      try { fs.rmSync(userDir, { recursive: true, force: true }); } catch { /* filerna kan redan vara borta */ }
    }
    // H3.7.03: även kontoraderingen rensar båda cookienamnen över HTTPS, så
    // en kvarglömd gammal kaka inte ligger kvar i webbläsaren.
    return { body: { ok: true }, cookies: clearedSessionCookies({ secure: requestIsHttps(ctx.req) }) };
  },

  updateProfile(ctx) {
    const user = requireUser(ctx);
    const selection = ctx.body.track === 'gym' ? resolveGymSelection(ctx.body) : resolveSelection(ctx.body.track, ctx.body.scope);
    saveProfile(user.id, selection);
    const profile = getProfile(user.id);
    return { body: { profile, subjects: subjectsForProfile(profile) } };
  },

  profile(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const child = activeChild(ctx);
    const base = { profile, subjects: subjectsForProfile(profile) };
    if (child) {
      // Barnets profil, men aldrig förälderns user- eller abonnemangsuppgifter.
      return { body: { ...base, user: childUser(child), subscription: { premium: isPremium(user.id) }, childMode: true } };
    }
    return { body: { user: publicUser(user), ...base, subscription: subscriptionFor(user.id) } };
  },

  home(ctx) {
    const user = requireUser(ctx);
    const child = activeChild(ctx);
    // I barnläget gäller barnets profil och aldrig förälderns identitet,
    // aktivitet eller abonnemangsdetaljer.
    const learner = learnerFor(ctx);
    const profile = profileFor(ctx);
    const total = learnerBalance(learner);
    const selected = db.prepare('SELECT area_key, selected_at FROM progress WHERE learner_kind = ? AND learner_id = ? ORDER BY selected_at DESC').all(learner.kind, learner.id);
    const quizzes = db.prepare('SELECT COUNT(*) AS n, COALESCE(AVG(correct_count * 1.0 / total), 0) AS avg FROM quiz_attempts WHERE learner_kind = ? AND learner_id = ? AND submitted_at IS NOT NULL').get(learner.kind, learner.id);
    return {
      body: {
        user: child ? childUser(child) : publicUser(user),
        profile,
        subjects: subjectsForProfile(profile),
        points: { total, ...levelProgress(total), history: learnerHistory(learner, 8) },
        progress: {
          selectedAreas: selected.length,
          recentAreas: selected.slice(0, 4).map((row) => {
            const area = resolveAreaKey(row.area_key);
            return area ? { key: row.area_key, subject: area.subject.name, title: area.area.title, selectedAt: row.selected_at } : null;
          }).filter(Boolean),
        },
        quizzes: { count: quizzes?.n ?? 0, average: Math.round((quizzes?.avg ?? 0) * 100) },
        timer: timerStats(learner),
        ai: aiStatus(),
        subscription: child ? { premium: isPremium(user.id) } : subscriptionFor(user.id),
        ...(child ? {} : { aiAllowance: aiAllowance(user.id) }),
      },
    };
  },

  gymPrograms() {
    return { body: { programs: programOverview(), types: programTypes, years: gymStudyYears } };
  },

  gymProgram(ctx) {
    const data = subjectsForProgram(ctx.params.code, ctx.query.get('inriktning'));
    if (!data) throw new HttpError(404, 'NO_PROGRAM', 'Det programmet finns inte.');
    const { program, inriktning, groups } = data;
    return {
      body: {
        program: {
          code: program.code,
          name: program.name,
          type: program.type,
          description: program.description,
          verified: program.verified,
          notes: program.notes ?? [],
        },
        inriktning: inriktning ? { id: inriktning.id, name: inriktning.name } : null,
        inriktningar: program.inriktningar.map((i) => ({ id: i.id, name: i.name })),
        categories: gymCategories,
        groups,
        years: gymStudyYears,
      },
    };
  },

  gymSelection(ctx) {
    const user = requireUser(ctx);
    // Barnläget har alltid grundskoleprofil (årskurs 1–6) och ska aldrig se
    // förälderns program, inriktning eller ämnesval.
    return { body: gymSelectionPayload(user.id, profileFor(ctx)) };
  },

  /** Program, inriktning och studieår – valet sparas på kontot. */
  updateGymSelection(ctx) {
    const user = requireUser(ctx);
    const selection = resolveGymSelection(ctx.body);
    saveProfile(user.id, selection);
    return { body: gymSelectionPayload(user.id) };
  },

  /** Lägg till eller ta bort ett ämne i en årskurs. Övriga år påverkas inte. */
  gymSubjectChoice(ctx) {
    const user = requireUser(ctx);
    const profile = requireGymProfile(user.id);
    const year = String(ctx.body.year ?? profile.scope);
    if (!GYM_YEARS.includes(year)) throw new HttpError(400, 'BAD_YEAR', 'Välj GY1, GY2 eller GY3.');
    const subjectId = String(ctx.body.subjectId ?? '');
    const levelId = String(ctx.body.levelId ?? '');
    const row = gymSubjectRow(subjectId, levelId);
    if (!row) throw new HttpError(400, 'BAD_SUBJECT', 'Ämnet finns inte.');
    const inProgram = gymCatalog(profile).some((s) => s.subjectId === subjectId && s.levelId === levelId);
    if (!inProgram) throw new HttpError(400, 'NOT_IN_PROGRAM', 'Ämnet ingår inte i programmets ämneslista.');
    if (ctx.body.selected === false) {
      db.prepare(`DELETE FROM gym_subject_selections
        WHERE user_id = ? AND program = ? AND study_year = ? AND subject_id = ? AND level_id = ?`)
        .run(user.id, profile.program, year, subjectId, levelId);
    } else {
      db.prepare(`INSERT INTO gym_subject_selections
        (user_id, program, inriktning, study_year, subject_id, level_id, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(user_id, program, study_year, subject_id, level_id) DO NOTHING`)
        .run(user.id, profile.program, profile.inriktning, year, subjectId, levelId, nowIso());
    }
    return { body: gymSelectionPayload(user.id, profile) };
  },

  /** Favoritmarkera eller avmarkera ett ämne. Sparas på kontot. */
  gymFavorite(ctx) {
    const user = requireUser(ctx);
    const subjectId = String(ctx.body.subjectId ?? '');
    const levelId = String(ctx.body.levelId ?? '');
    if (!gymSubjectRow(subjectId, levelId)) throw new HttpError(400, 'BAD_SUBJECT', 'Ämnet finns inte.');
    if (ctx.body.favorite === false) {
      db.prepare('DELETE FROM gym_favorites WHERE user_id = ? AND subject_id = ? AND level_id = ?')
        .run(user.id, subjectId, levelId);
    } else {
      db.prepare(`INSERT INTO gym_favorites (user_id, subject_id, level_id, created_at)
        VALUES (?, ?, ?, ?) ON CONFLICT(user_id, subject_id, level_id) DO NOTHING`)
        .run(user.id, subjectId, levelId, nowIso());
    }
    // gymSelectionPayload sätter redan favorites. En tidigare dubbla nyckel här
    // skrevs alltid över av spreaden; den är borttagen utan att ändra svaret.
    return { body: gymSelectionPayload(user.id) };
  },

  gymChapter(ctx) {
    if (activeChild(ctx)) throw new HttpError(403, 'CHILD_MODE', 'Gymnasieinnehåll är inte tillgängligt i barnläget.');
    const subjectId = ctx.query.get('subject');
    const levelId = ctx.query.get('level');
    const slug = ctx.query.get('chapter');
    const lesson = buildGymLesson(subjectId, levelId, slug);
    if (!lesson) throw new HttpError(404, 'NO_CHAPTER', 'Kapitlet finns inte.');
    return { body: { lesson } };
  },

  gymQuiz(ctx) {
    if (activeChild(ctx)) throw new HttpError(403, 'CHILD_MODE', 'Gymnasieinnehåll är inte tillgängligt i barnläget.');
    const quiz = getGymQuiz(ctx.query.get('subject') ?? '', ctx.query.get('level') ?? '', ctx.query.get('chapter') ?? '');
    if (!quiz) throw new HttpError(404, 'NO_CHAPTER', 'Kapitlet finns inte.');
    const tier = ctx.query.get('tier') ?? 'alla';
    const set = tier === 'alla' ? quiz.all : quiz.tierQuestions[tier];
    if (!set) throw new HttpError(400, 'BAD_TIER', 'Välj grundläggande, medelsvår, avancerad eller alla 30.');
    return {
      body: {
        key: quiz.key,
        subject: quiz.subject,
        level: quiz.level,
        chapter: quiz.chapter,
        tiers: quiz.tiers,
        tier,
        total: set.length,
        questions: set.map((q) => ({
          id: q.id,
          tier: q.tier,
          type: q.type,
          typeName: q.typeName ?? q.type,
          prompt: q.prompt,
          options: q.options,
          ...(q.figure ? { figure: q.figure } : {}),
        })),
      },
    };
  },

  gymQuizSubmit(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    if (learner.child) throw new HttpError(403, 'CHILD_MODE', 'Gymnasieinnehåll är inte tillgängligt i barnläget.');
    const { subject, level, chapter, tier = 'alla', answers } = ctx.body ?? {};
    if (!Array.isArray(answers)) throw new HttpError(400, 'BAD_ANSWERS', 'Svaren saknas.');
    const quiz = getGymQuiz(subject ?? '', level ?? '', chapter ?? '');
    if (!quiz) throw new HttpError(404, 'NO_CHAPTER', 'Kapitlet finns inte.');
    const set = tier === 'alla' ? quiz.all : quiz.tierQuestions[tier];
    if (!set) throw new HttpError(400, 'BAD_TIER', 'Välj grundläggande, medelsvår, avancerad eller alla 30.');
    if (answers.length !== set.length) {
      throw new HttpError(400, 'BAD_ANSWERS', 'Antalet svar stämmer inte med antalet frågor.');
    }
    let correct = 0;
    let earned = 0;
    const byTier = {};
    const areaKey = `gym:${subject}:${level}:${chapter}`;
    const subjectName = quiz.subject?.name ?? String(subject);
    const results = withTransaction(() => set.map((q, index) => {
      const answer = Number.isInteger(answers[index]) ? answers[index] : null;
      const ok = answer === q.correctIndex;
      if (ok) correct++;
      const bucket = (byTier[q.tier] ??= { correct: 0, total: 0 });
      bucket.total++;
      if (ok) bucket.correct++;
      const reward = recordQuestion({
        learner,
        ownerUserId: user.id,
        questionKey: questionKeyOf(areaKey, q),
        areaKey,
        subjectId: String(subject ?? ''),
        subjectName,
        grade: String(level ?? ''),
        tier: q.tier,
        correct: ok,
        source: 'gym',
      });
      earned += reward.points;
      return {
        id: q.id,
        tier: q.tier,
        correct: ok,
        answer,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        optionExplanations: q.optionExplanations,
        pointsAwarded: reward.points,
        ...(q.figure ? { figure: q.figure } : {}),
      };
    }));
    return {
      body: {
        result: {
          correct,
          total: set.length,
          percent: Math.round((correct / set.length) * 100),
          pointsAwarded: earned,
          byTier,
          results,
        },
        balance: learnerBalance(learner),
      },
    };
  },

  points(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    if (learner.kind === 'child') {
      const total = childPoints(learner.id);
      const rows = db.prepare(`SELECT delta, reason, detail, created_at FROM child_points_ledger
        WHERE child_id = ? ORDER BY created_at DESC LIMIT 100`).all(learner.id);
      return {
        body: {
          total,
          child: { id: learner.id, name: learner.child.name, grade: learner.child.grade },
          ...levelProgress(total),
          history: rows,
        },
      };
    }
    const total = balance(user.id);
    return { body: { total, ...levelProgress(total), history: history(user.id, 100) } };
  },

  study(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const subjectId = ctx.params.subjectId;
    const subject = getSubjects(profile.track, profile.scope).find((s) => s.id === subjectId);
    if (!subject) throw new HttpError(404, 'NO_SUBJECT', 'Ämnet finns inte för ditt val.');
    // Moderna språk har flera nivåer. Eleven kan välja en annan nivå än den
    // förväntade årskursen, och nivå-id:t är då årskursen för områdena.
    const requestedLevel = String(ctx.query.get('level') || '');
    // Barnprofilen är låst till sin årskurs även när ämnet har flera nivåer.
    const levelId = !profile.child && requestedLevel && subject.levels?.length > 1 && subject.levels.some((item) => item.id === requestedLevel)
      ? requestedLevel
      : String(profile.scope);
    const gradeForSubject = Number(levelId) || Number(profile.scope);
    const areas = getAreas(profile.track, String(gradeForSubject), subjectId, levelId) ?? [];
    const learner = learnerFor(ctx);
    const areaProgress = areaProgressFor(learner, subjectId);
    const selected = new Set(db.prepare('SELECT area_key FROM progress WHERE learner_kind = ? AND learner_id = ?').all(learner.kind, learner.id).map((r) => r.area_key));
    const requestedArea = ctx.query.get('area');
    const detailArea = requestedArea
      ? areas.find((area) => area.slug === requestedArea || area.key === requestedArea)
      : null;
    const detail = detailArea
      ? {
          lesson: buildLesson(detailArea, subject, {
            grade: gradeForSubject,
            levelName: subject.levels?.find((item) => item.id === levelId)?.name ?? `Årskurs ${gradeForSubject}`,
          }),
          exercises: buildExercises(detailArea.key, 6),
        }
      : null;
    return {
      body: {
        profile,
        subject: { id: subject.id, name: subject.name, icon: subject.icon, levels: subject.levels ?? [] },
        levelId,
        curriculum: curriculumOverview(subjectId, gradeForSubject),
        areas: areas.map((area) => {
          const pool = buildQuestionPool(area.key, 30);
          return {
            ...area,
            selected: selected.has(area.key),
            quizReady: Boolean(pool && pool.length >= 30),
            progress: areaProgress.get(area.key) ?? { answered: 0, correct: 0, percent: 0 },
            ...(detailArea?.key === area.key && detail ? { lesson: detail.lesson, exercises: detail.exercises } : {}),
          };
        }),
        chapters: chaptersFor(gradeForSubject, subjectId, areas).map((chapter) => ({
          id: chapter.id,
          key: chapter.key,
          title: chapter.title,
          description: chapter.description,
          order: chapter.order,
          progress: chapterProgressOf(chapter, areaProgress),
          areas: chapter.areas.map((area) => ({
            slug: area.slug,
            key: area.key,
            title: area.title,
            summary: area.summary,
            concepts: area.concepts,
            selected: selected.has(area.key),
            progress: areaProgress.get(area.key) ?? { answered: 0, correct: 0, percent: 0 },
          })),
        })),
      },
    };
  },

  audioMaterial(ctx) {
    const profile = profileFor(ctx);
    return {
      body: {
        grade: profile.track === 'grund' ? profile.scope : null,
        track: profile.track,
        ...ljudMaterial,
      },
    };
  },

  theory(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const language = theoryLanguage(ctx.params.subjectId);
    if (!language) throw new HttpError(404, 'NO_THEORY', 'Det finns ingen teoridel för det ämnet.');
    const levelId = theoryLevelFor(profile, ctx.query.get('level'));
    const learner = learnerFor(ctx);
    const rows = db.prepare(`SELECT lesson_key, correct, total, completed_at FROM theory_progress
      WHERE learner_kind = ? AND learner_id = ? AND language_id = ?`).all(learner.kind, learner.id, language.id);
    return {
      body: {
        profile,
        levels: theoryLevelsFor(profile),
        ...theoryOverview(language.id, levelId, rows),
      },
    };
  },

  theoryLesson(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const language = theoryLanguage(ctx.params.subjectId);
    if (!language) throw new HttpError(404, 'NO_THEORY', 'Det finns ingen teoridel för det ämnet.');
    const levelId = theoryLevelFor(profile, ctx.query.get('level'));
    const data = getTheoryLesson(language.id, levelId, ctx.params.lessonId);
    if (!data) throw new HttpError(404, 'NO_LESSON', 'Lektionen finns inte.');
    const lessonKey = `sprak:${language.id}:${data.lesson.id}`;
    const learner = learnerFor(ctx);
    const saved = db.prepare(`SELECT correct, total, completed_at FROM theory_progress
      WHERE learner_kind = ? AND learner_id = ? AND lesson_key = ?`).get(learner.kind, learner.id, lessonKey) ?? null;
    return {
      body: {
        profile,
        levels: theoryLevelsFor(profile),
        progress: saved ? { correct: saved.correct, total: saved.total, completedAt: saved.completed_at } : null,
        ...data,
      },
    };
  },

  theoryProgress(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const language = theoryLanguage(ctx.body.subjectId);
    const lesson = language ? theoryLessonById(language.id, ctx.body.lessonId) : null;
    if (!lesson) throw new HttpError(400, 'BAD_LESSON', 'Lektionen finns inte.');
    const levelId = theoryLevelFor(profile, ctx.body.level);
    const total = Math.min(10, Math.max(1, Math.round(Number(ctx.body.total) || 10)));
    const correct = Math.min(total, Math.max(0, Math.round(Number(ctx.body.correct) || 0)));
    const lessonKey = `sprak:${language.id}:${lesson.id}`;
    const ts = nowIso();
    const learner = learnerFor(ctx);
    db.prepare(`INSERT INTO theory_progress
        (id, user_id, learner_kind, learner_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(learner_kind, learner_id, lesson_key) DO UPDATE SET
        level_id = excluded.level_id,
        correct = excluded.correct,
        total = excluded.total,
        completed_at = COALESCE(theory_progress.completed_at, excluded.completed_at),
        updated_at = excluded.updated_at`)
      .run(newId(), user.id, learner.kind, learner.id, lessonKey, language.id, levelId, correct, total, ts, ts);
    // Teorin ger inga poäng; poängen kommer från de kopplade övningarna.
    return {
      body: {
        saved: true,
        lessonKey,
        correct,
        total,
        completedAt: ts,
        pointsAwarded: 0,
        balance: learnerBalance(learner),
      },
    };
  },

  selectArea(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    const profile = profileFor(ctx);
    const area = areaInProfile(profile, ctx.body.key);
    if (!area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    const existing = db.prepare('SELECT 1 FROM progress WHERE learner_kind = ? AND learner_id = ? AND area_key = ?').get(learner.kind, learner.id, area.key);
    if (!existing) {
      db.prepare('INSERT INTO progress (user_id, learner_kind, learner_id, area_key, subject_id, selected_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(user.id, learner.kind, learner.id, area.key, area.subject.id, nowIso());
    }
    // Att välja eller läsa ett område ger inga poäng; poängen kommer från frågor.
    return {
      body: {
        area: { key: area.key, title: area.area.title, summary: area.area.summary, concepts: area.area.concepts },
        pointsAwarded: 0,
        alreadySelected: Boolean(existing),
        balance: learnerBalance(learner),
      },
    };
  },

  startSession(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    const profile = profileFor(ctx);
    const area = ctx.body.key ? areaInProfile(profile, ctx.body.key) : null;
    if (ctx.body.key && !area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    const id = newId();
    db.prepare(`INSERT INTO study_sessions (id, user_id, learner_kind, learner_id, area_key, subject_id, started_at, seconds) VALUES (?, ?, ?, ?, ?, ?, ?, 0)`)
      .run(id, user.id, learner.kind, learner.id, area?.key ?? null, area?.subject.id ?? null, nowIso());
    return { body: { id, startedAt: nowIso() }, status: 201 };
  },

  completeSession(ctx) {
    requireUser(ctx);
    const learner = learnerFor(ctx);
    const session = db.prepare('SELECT * FROM study_sessions WHERE id = ? AND learner_kind = ? AND learner_id = ?').get(ctx.body.id, learner.kind, learner.id);
    if (!session) throw new HttpError(404, 'NO_SESSION', 'Studiepasset hittades inte.');
    if (session.completed_at) throw new HttpError(409, 'ALREADY_COMPLETED', 'Studiepasset är redan slutfört.');
    const seconds = Math.floor((Date.now() - new Date(session.started_at).getTime()) / 1000);
    if (seconds < 180) {
      throw new HttpError(400, 'TOO_SHORT', `Studiepasset måste pågå i minst 3 minuter innan det kan slutföras. Det har pågått ${Math.floor(seconds / 60)} min ${seconds % 60} s.`);
    }
    if (seconds > 12 * 3600) throw new HttpError(400, 'TOO_LONG', 'Studiepasset är för långt för att registreras. Starta ett nytt pass.');
    db.prepare('UPDATE study_sessions SET ended_at = ?, seconds = ?, completed_at = ? WHERE id = ?')
      .run(nowIso(), seconds, nowIso(), session.id);
    // Studietid registreras men ger inga poäng; poäng kommer endast från rätta svar.
    return { body: { pointsAwarded: 0, capped: false, seconds, balance: learnerBalance(learner), timer: timerStats(learner) } };
  },

  timerStats(ctx) {
    requireUser(ctx);
    return { body: timerStats(learnerFor(ctx)) };
  },

  saveTimer(ctx) {
    const user = requireUser(ctx);
    const seconds = Number(ctx.body.seconds);
    if (!Number.isFinite(seconds) || seconds < 10 || seconds > 12 * 3600) {
      throw new HttpError(400, 'BAD_DURATION', 'Studietiden måste vara mellan 10 sekunder och 12 timmar.');
    }
    /** @type {ReturnType<typeof areaInProfile> | null} */
    let area = null;
    const learner = learnerFor(ctx);
    if (ctx.body.key) {
      area = areaInProfile(profileFor(ctx), ctx.body.key);
      if (!area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    }
    const ended = new Date();
    const started = new Date(ended.getTime() - seconds * 1000);
    recordSession(learner, user.id, started.toISOString(), ended.toISOString(), Math.round(seconds), area?.key ?? null, area?.subject.id ?? null);
    return { body: { ok: true, timer: timerStats(learner) } };
  },

  quizStandard(ctx) {
    const user = requireUser(ctx);
    const area = areaInProfile(profileFor(ctx), ctx.query.get('area'));
    if (!area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    const quiz = getAreaQuiz(area.key);
    if (!quiz) throw new HttpError(409, 'QUIZ_NOT_READY', 'Frågebanken för det här området är under granskning.');
    return {
      body: {
        key: area.key,
        area: { key: area.key, title: area.area.title, subject: area.subject.name },
        tiers: quiz.tiers,
      },
    };
  },

  startQuiz(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    const area = areaInProfile(profile, ctx.body.key);
    if (!area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    // Quizet får göras om hur många gångar som helst för att träna; poängen
    // delas ändå bara ut första gången eleven svarar rätt på en fråga.
    const tierId = ['grund', 'medel', 'avancerad', 'alla'].includes(ctx.body.tier) ? ctx.body.tier : 'alla';
    const standard = getAreaQuiz(area.key);
    const tierNames = new Map((standard?.tiers ?? []).map((item) => [item.id, item.name]));
    const tier = { id: tierId, name: tierNames.get(tierId) ?? TIER_NAMES[tierId], count: tierId === 'alla' ? 30 : 10 };
    const pool = standard
      ? (tierId === 'alla' ? standard.all : standard.tierQuestions[tierId])
      : buildQuestionPool(area.key, tier.count);
    if (!pool || pool.length < tier.count) {
      throw new HttpError(409, 'QUIZ_NOT_READY', 'Frågebanken för det här området är under granskning. Använd studiecoachen eller ett annat område så länge.');
    }
    const id = newId();
    db.prepare(`INSERT INTO quiz_attempts (id, user_id, area_key, subject_id, questions, total, created_at, learner_kind, learner_id, grade)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, user.id, area.key, area.subject.id, JSON.stringify(pool), pool.length, nowIso(), learner.kind, learner.id, String(profile.scope));
    return {
      status: 201,
      body: {
        id,
        area: { key: area.key, title: area.area.title, subject: area.subject.name },
        tier,
        total: pool.length,
        questions: pool.map((q) => ({
          id: q.id,
          prompt: q.prompt,
          options: q.options,
          tier: q.tier ?? null,
          type: q.type ?? null,
          typeName: q.typeName ?? q.type ?? null,
          difficulty: tierNames.get(q.tier) ?? TIER_NAMES[q.tier] ?? q.difficulty ?? 'medel',
          ...(q.figure ? { figure: q.figure } : {}),
        })),
      },
    };
  },

  submitQuiz(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    const attempt = db.prepare('SELECT * FROM quiz_attempts WHERE id = ? AND learner_kind = ? AND learner_id = ?').get(ctx.params.id, learner.kind, learner.id);
    if (!attempt) throw new HttpError(404, 'NO_QUIZ', 'Quizet hittades inte.');
    if (attempt.submitted_at) throw new HttpError(409, 'ALREADY_SUBMITTED', 'Quizet är redan rättat.');
    const answers = Array.isArray(ctx.body.answers) ? ctx.body.answers : [];
    const questions = JSON.parse(attempt.questions);
    if (answers.length !== questions.length) throw new HttpError(400, 'BAD_ANSWERS', 'Du måste svara på alla frågor.');
    const areaInfo = resolveAreaKey(attempt.area_key);
    // Hela rättningen – alla försök, belöningar och quizradens resultat – skrivs
    // i en transaktion. Misslyckas något steg rullas allt tillbaka.
    const { correct, earned, results } = withTransaction(() => {
      let correct = 0;
      let earned = 0;
      const results = questions.map((q, i) => {
        const answer = Number.isInteger(answers[i]) ? answers[i] : -1;
        const isCorrect = answer === q.correctIndex;
        if (isCorrect) correct++;
        const tier = q.tier ?? 'grund';
        const reward = recordQuestion({
          learner,
          ownerUserId: user.id,
          // Premiumfrågor har redan en stabil nyckel; teorifrågor får sin av området.
          questionKey: q.key ?? questionKeyOf(attempt.area_key, q),
          areaKey: q.areaKey ?? attempt.area_key,
          subjectId: q.subjectId ?? attempt.subject_id,
          subjectName: q.subjectName ?? areaInfo?.subject?.name ?? attempt.subject_id,
          grade: q.grade ?? attempt.grade ?? null,
          tier,
          correct: isCorrect,
          source: 'quiz',
        });
        earned += reward.points;
        return {
          id: q.id,
          tier,
          correct: isCorrect,
          answer: answer >= 0 ? answer : null,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          optionExplanations: q.optionExplanations ?? [],
          pointsAwarded: reward.points,
          firstCorrect: reward.firstCorrect,
          areaTitle: q.areaTitle ?? areaInfo?.area?.title ?? null,
          ...(q.figure ? { figure: q.figure } : {}),
        };
      });
      db.prepare('UPDATE quiz_attempts SET answers = ?, correct_count = ?, points_awarded = ?, submitted_at = ? WHERE id = ?')
        .run(JSON.stringify(answers), correct, earned, nowIso(), attempt.id);
      return { correct, earned, results };
    });
    // Resultat per kunskapsområde så eleven ser vad som behöver tränas mer.
    const areaMap = new Map();
    for (const row of results) {
      const title = row.areaTitle ?? 'Quiz';
      const entry = areaMap.get(title) ?? { title, correct: 0, total: 0 };
      entry.total += 1;
      if (row.correct) entry.correct += 1;
      areaMap.set(title, entry);
    }
    const areas = [...areaMap.values()]
      .map((entry) => ({ ...entry, percent: Math.round((entry.correct / entry.total) * 100) }))
      .sort((a, b) => a.percent - b.percent);
    emitWebhookEvent(user.id, 'quiz.completed', {
      user: { id: user.id },
      quiz: {
        attemptId: attempt.id,
        subjectId: attempt.subject_id,
        chapter: attempt.chapter_title ?? null,
        areaKey: attempt.area_key,
        correct,
        total: questions.length,
        percent: Math.round((correct / questions.length) * 100),
        pointsAwarded: earned,
      },
    }, { key: `quiz-${attempt.id}` });
    return {
      body: {
        result: { correct, wrong: questions.length - correct, total: questions.length, pointsAwarded: earned, results, areas },
        balance: learnerBalance(learner),
        // Bara identiteten – aldrig barnraden med förälderns id.
        learner: { kind: learner.kind, id: learner.id },
      },
    };
  },

  quizHistory(ctx) {
    const learner = learnerFor(ctx);
    return {
      body: {
        attempts: db.prepare(`SELECT id, area_key, chapter_title, correct_count, total, points_awarded, created_at, submitted_at
          FROM quiz_attempts WHERE learner_kind = ? AND learner_id = ? AND submitted_at IS NOT NULL ORDER BY created_at DESC LIMIT 25`).all(learner.kind, learner.id)
          .map((row) => {
            const area = resolveAreaKey(row.area_key);
            return {
              ...row,
              subject: area?.subject.name ?? '',
              title: row.chapter_title ?? area?.area.title ?? row.area_key,
              chapter: row.chapter_title ?? null,
            };
          }),
      },
    };
  },

  // ------------------------------------------------------------ kapitel

  /** Ett kapitel med delkapitel, framsteg och sparade resultat. */
  chapterDetail(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const subjectId = String(ctx.params.subjectId ?? '');
    if (profile.track !== 'grund') throw new HttpError(404, 'NO_CHAPTER', 'Kapitel finns i grundskolan.');
    const subject = getSubjects(profile.track, profile.scope).find((item) => item.id === subjectId);
    if (!subject) throw new HttpError(404, 'NO_SUBJECT', 'Ämnet finns inte för din årskurs.');
    const chapter = chapterInProfile(profile, subjectId, String(ctx.params.chapterId ?? ''));
    if (!chapter) throw new HttpError(404, 'NO_CHAPTER', 'Kapitlet finns inte för din årskurs.');
    const learner = learnerFor(ctx);
    const areaProgress = areaProgressFor(learner, subjectId);
    const quizzes = db.prepare(`SELECT id, correct_count, total, submitted_at FROM quiz_attempts
      WHERE learner_kind = ? AND learner_id = ? AND chapter_key = ? AND submitted_at IS NOT NULL
      ORDER BY submitted_at DESC LIMIT 10`).all(learner.kind, learner.id, chapter.key)
      .map((row) => ({ id: row.id, correct: row.correct_count, total: row.total, submittedAt: row.submitted_at, percent: row.total ? Math.round((row.correct_count / row.total) * 100) : 0 }));
    const exams = db.prepare(`SELECT id, title, score, total, submitted_at FROM exam_attempts
      WHERE learner_kind = ? AND learner_id = ? AND chapter_keys LIKE ? AND submitted_at IS NOT NULL
      ORDER BY submitted_at DESC LIMIT 10`).all(learner.kind, learner.id, `%${chapter.key}%`)
      .map((row) => ({ id: row.id, title: row.title, score: row.score, total: row.total, submittedAt: row.submitted_at, percent: row.total ? Math.round((row.score / row.total) * 100) : 0 }));
    const best = quizzes.length
      ? quizzes.reduce((top, quiz) => (quiz.percent > top.percent ? quiz : top))
      : null;
    return {
      body: {
        profile,
        subject: { id: subject.id, name: subject.name, icon: subject.icon },
        grade: Number(profile.scope),
        chapter: {
          id: chapter.id,
          key: chapter.key,
          title: chapter.title,
          description: chapter.description,
          order: chapter.order,
          progress: chapterProgressOf(chapter, areaProgress),
          areas: chapter.areas.map((area) => ({
            slug: area.slug,
            key: area.key,
            title: area.title,
            summary: area.summary,
            concepts: area.concepts,
            progress: areaProgress.get(area.key) ?? { answered: 0, correct: 0, percent: 0 },
          })),
        },
        results: { quizzes, exams, best },
      },
    };
  },

  /** Nivåer och frågeantal för kapitlets övningsquiz. */
  chapterQuizOptions(ctx) {
    const profile = profileFor(ctx);
    const chapter = chapterForRequest(ctx, profile, ctx.query.get('key'));
    const pool = chapterPool(chapter);
    const counts = tierCounts(pool);
    const learner = learnerFor(ctx);
    const best = db.prepare(`SELECT MAX(correct_count * 1.0 / NULLIF(total, 0)) AS best FROM quiz_attempts
      WHERE learner_kind = ? AND learner_id = ? AND chapter_key = ? AND submitted_at IS NOT NULL`)
      .get(learner.kind, learner.id, chapter.key)?.best ?? null;
    return {
      body: {
        key: chapter.key,
        chapter: { id: chapter.id, title: chapter.title, subject: chapter.subjectName, subjectId: chapter.subjectId, description: chapter.description },
        total: pool.length,
        best: best == null ? null : Math.round(best * 100),
        tiers: [
          { id: 'grund', name: 'Grundläggande', count: Math.min(10, counts.grund), description: 'Grundläggande frågor, 1 poäng per rätt svar.' },
          { id: 'medel', name: 'Medelsvår', count: Math.min(10, counts.medel), description: 'Medelsvåra frågor, 2 poäng per rätt svar.' },
          { id: 'avancerad', name: 'Avancerad', count: Math.min(10, counts.avancerad), description: 'Avancerade frågor, 3 poäng per rätt svar.' },
          { id: 'alla', name: 'Hela kapitlet', count: Math.min(30, pool.length), description: 'Blandade frågor från kapitlets delkapitel.' },
        ],
      },
    };
  },

  /** Startar ett quiz över alla delkapitel i ett kapitel. */
  chapterQuizStart(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const chapter = chapterForRequest(ctx, profile, ctx.body.chapter);
    const learner = learnerFor(ctx);
    const tierId = ['grund', 'medel', 'avancerad', 'alla'].includes(ctx.body.tier) ? ctx.body.tier : 'alla';
    const pool = chapterPool(chapter);
    const filtered = tierId === 'alla' ? pool : pool.filter((question) => (question.tier ?? 'grund') === tierId);
    if (!filtered.length) throw new HttpError(409, 'QUIZ_NOT_READY', 'Det finns inga frågor på den nivån i det här kapitlet ännu.');
    const wanted = tierId === 'alla' ? Math.min(30, filtered.length) : Math.min(10, filtered.length);
    const picked = shuffleQuestions(filtered).slice(0, wanted);
    const tier = {
      id: tierId,
      name: tierId === 'alla' ? 'Hela kapitlet' : TIER_NAMES[tierId],
      count: picked.length,
    };
    const id = newId();
    db.prepare(`INSERT INTO quiz_attempts
      (id, user_id, area_key, subject_id, questions, total, created_at, learner_kind, learner_id, grade, chapter_key, chapter_title)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, user.id, chapter.key, chapter.subjectId, JSON.stringify(picked), picked.length, nowIso(), learner.kind, learner.id, String(profile.scope), chapter.key, chapter.title);
    return {
      status: 201,
      body: {
        id,
        chapter: { key: chapter.key, id: chapter.id, title: chapter.title, subjectId: chapter.subjectId },
        area: { key: chapter.key, title: chapter.title, subject: chapter.subjectName },
        tier,
        total: picked.length,
        questions: picked.map((question) => ({
          id: question.id,
          prompt: question.prompt,
          options: question.options,
          tier: question.tier ?? null,
          type: question.type ?? null,
          typeName: question.typeName ?? question.type ?? null,
          difficulty: TIER_NAMES[question.tier] ?? question.tier ?? 'Medelsvår',
          areaTitle: question.areaTitle ?? null,
          ...(question.figure ? { figure: question.figure } : {}),
        })),
      },
    };
  },

  rewards(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    // Barnet ser bara sin egen poäng, sina egna belöningar och sina egna
    // begäranden. Förälderns inlösta koder lämnas aldrig ut i barnläget.
    if (learner.child) {
      const total = learnerBalance(learner);
      return {
        body: {
          childMode: true,
          balance: total,
          levels: LEVELS.map((l) => ({ ...l, reached: total >= l.points, pointsToGo: Math.max(0, l.points - total) })),
          offers: [],
          redemptions: [],
          rewards: db.prepare('SELECT * FROM child_rewards WHERE child_id = ? AND parent_user_id = ? AND active = 1 ORDER BY points_cost ASC')
            .all(learner.id, user.id)
            .map((r) => ({ id: r.id, name: r.name, description: r.description, pointsCost: r.points_cost })),
          requests: db.prepare(`SELECT r.id, r.reward_id, r.status, r.points_spent, r.created_at, r.decided_at, w.name, w.description
            FROM child_reward_requests r JOIN child_rewards w ON w.id = r.reward_id
            WHERE r.child_id = ? AND r.parent_user_id = ? ORDER BY r.created_at DESC`).all(learner.id, user.id)
            .map((r) => ({ id: r.id, rewardId: r.reward_id, status: r.status, pointsSpent: r.points_spent, createdAt: r.created_at, decidedAt: r.decided_at, name: r.name, description: r.description })),
        },
      };
    }
    const total = balance(user.id);
    return {
      body: {
        balance: total,
        levels: LEVELS.map((l) => ({ ...l, reached: total >= l.points, pointsToGo: Math.max(0, l.points - total) })),
        offers: db.prepare('SELECT * FROM offers WHERE active = 1 ORDER BY points_cost ASC').all().map((o) => ({
          id: o.id, company: o.company, title: o.title, description: o.description, terms: o.terms,
          discount: o.discount, pointsCost: o.points_cost, isExample: Boolean(o.is_example), validUntil: o.valid_until,
        })),
        redemptions: db.prepare('SELECT id, company, title, code, points_spent, created_at FROM redemptions WHERE user_id = ? ORDER BY created_at DESC').all(user.id)
          .map((r) => ({ id: r.id, company: r.company, title: r.title, code: r.code, pointsSpent: r.points_spent, createdAt: r.created_at })),
      },
    };
  },

  redeem(ctx) {
    const user = requireUser(ctx);
    if (activeChild(ctx)) {
      throw new HttpError(403, 'CHILD_MODE', 'I barnläget används belöningarna på Förälder-sidan. Be en vuxen godkänna inlösen.');
    }
    const offer = db.prepare('SELECT * FROM offers WHERE id = ?').get(ctx.body.offerId);
    if (!offer || !offer.active) throw new HttpError(404, 'NO_OFFER', 'Erbjudandet är inte tillgängligt.');
    if (offer.valid_until && offer.valid_until < todayKey()) throw new HttpError(409, 'OFFER_EXPIRED', 'Erbjudandet har gått ut.');
    const total = balance(user.id);
    if (total < offer.points_cost) {
      throw new HttpError(400, 'NOT_ENOUGH_POINTS', `Du behöver ${offer.points_cost - total} poäng till för att lösa in det här erbjudandet.`);
    }
    const code = `SR-${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const id = newId();
    db.exec('BEGIN');
    try {
      const deduction = award(user.id, -offer.points_cost, 'Inlöst belöning', `${offer.company}: ${offer.title}`, `redeem:${id}`);
      if (!deduction.awarded) throw new HttpError(409, 'REDEEM_FAILED', 'Inlösen kunde inte genomföras. Försök igen.');
      if (balance(user.id) < 0) throw new HttpError(400, 'NOT_ENOUGH_POINTS', 'Du har inte tillräckligt med poäng.');
      db.prepare(`INSERT INTO redemptions (id, user_id, offer_id, company, title, code, points_spent, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(id, user.id, offer.id, offer.company, offer.title, code, offer.points_cost, nowIso());
      db.exec('COMMIT');
    } catch (caught) {
      const error = asThrown(caught);
      db.exec('ROLLBACK');
      throw error;
    }
    emitWebhookEvent(user.id, 'reward.redeemed', {
      user: { id: user.id },
      reward: { redemptionId: id, company: offer.company, title: offer.title, pointsSpent: offer.points_cost },
    }, { key: `redemption-${id}` });
    return { body: { redemption: { id, code, company: offer.company, title: offer.title, pointsSpent: offer.points_cost }, balance: balance(user.id) } };
  },

  chatHistory(ctx) {
    const user = requireUser(ctx);
    // Historiken är learner-scoped: barnet ser bara sin egen konversation och
    // föräldern ser aldrig barnets. Äldre rader har learner_kind 'user' och
    // learner_id = user_id, så de tillhör fortsatt kontot.
    const learner = learnerFor(ctx);
    const rows = db.prepare('SELECT id, role, content, created_at FROM chat_messages WHERE learner_kind = ? AND learner_id = ? ORDER BY created_at DESC LIMIT 20').all(learner.kind, learner.id).reverse();
    const ids = rows.map((m) => m.id);
    // Bilagor hör till ett uppladdat material. I barnläget visas aldrig namn på
    // filer som kan tillhöra förälderns konto.
    const child = learner.child;
    const links = !child && ids.length
      ? db.prepare(`SELECT cmu.message_id, u.id, u.name, u.kind FROM chat_message_uploads cmu
          JOIN uploads u ON u.id = cmu.upload_id WHERE cmu.message_id IN (${ids.map(() => '?').join(',')})`).all(...ids)
      : [];
    const byMessage = new Map();
    for (const link of links) {
      if (!byMessage.has(link.message_id)) byMessage.set(link.message_id, []);
      byMessage.get(link.message_id).push({ id: link.id, name: link.name, kind: link.kind });
    }
    return {
      body: {
        messages: rows.map((m) => ({
          role: m.role,
          content: m.content,
          created_at: m.created_at,
          attachments: byMessage.get(m.id) || [],
        })),
        ai: aiStatus(),
        allowance: aiAllowance(user.id, learner),
      },
    };
  },

  async sendChat(ctx) {
    const user = requireUser(ctx);
    const message = String(ctx.body.message ?? '').trim();
    if (!message) throw new HttpError(400, 'EMPTY', 'Skriv en fråga först.');
    if (message.length > 4000) throw new HttpError(400, 'TOO_LONG', 'Frågan är för lång. Max 4000 tecken.');
    // Kontext och profil följer aktiv elev. Ett barns frågor skickas aldrig
    // med förälderns historik eller profil.
    const learner = learnerFor(ctx);
    const profile = profileFor(ctx);
    /** @type {ReturnType<typeof areaInProfile> | null} */
    let area = null;
    if (ctx.body.key) area = areaInProfile(profile, ctx.body.key);

    const ids = Array.isArray(ctx.body.uploadIds)
      ? [...new Set(ctx.body.uploadIds.filter((id) => typeof id === 'string'))].slice(0, 5)
      : [];
    // Uppladdat material tillhör förälderns konto. Ett barn i barnläget får
    // varken bifoga eller få innehållet återberättat via AI-svaret.
    if (activeChild(ctx) && ids.length) {
      throw new HttpError(403, 'CHILD_MODE', 'Bilagor är avstängda i barnläget. Ställ frågan med text i stället.');
    }
    const attachments = ids
      .map((id) => db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(id, user.id))
      .filter((row) => row !== undefined);
    const unreadable = attachments.find((a) => !IMAGE_KINDS.has(a.kind) && !a.text_content);
    if (unreadable) {
      throw new HttpError(422, 'NO_TEXT', `Kunde inte läsa texten i "${unreadable.name}". Ladda upp en textbaserad fil eller en bild av materialet.`);
    }

    const limits = aiLimits();
    const imageCount = attachments.filter((a) => IMAGE_KINDS.has(a.kind)).length;
    if (limits.maxImages === 0 && imageCount > 0) {
      throw new HttpError(422, 'AI_VISION_UNAVAILABLE', 'Bildfrågor kräver en Groq-nyckel. Ta bort bilden och ställ en textfråga, eller lägg till GROQ_API_KEY för bildtolkning.');
    }
    if (imageCount > limits.maxImages) {
      throw new HttpError(422, 'AI_IMAGE_LIMIT', `AI-coachen kan just nu läsa högst ${limits.maxImages} bild per fråga. Ta bort ${imageCount - limits.maxImages} bild(er) och försök igen.`);
    }
    const reservation = assertAiAllowance(user.id, learner);
    // H3.6.97 (§7): ett extra tak per klientadress ovanpå kontokvoten, så att
    // flera konton från samma adress inte kan multiplicera AI-anropen. Adressen
    // är den redan validerade klientadressen (aldrig rå X-Forwarded-For).
    const ipQuota = await checkAiIpQuota(clientIp(ctx.req));
    if (!ipQuota.allowed) {
      releaseAiUsage(reservation.id);
      ctx.res.setHeader('Retry-After', String(ipQuota.retryAfter));
      throw new HttpError(429, 'AI_IP_QUOTA', 'För många AI-förfrågningar från den här adressen. Försök igen senare.');
    }
    try {
      const messageId = newId();
      db.prepare('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(messageId, user.id, learner.kind, learner.id, 'user', message, area?.key ?? null, nowIso());
      for (const attachment of attachments) {
        db.prepare('INSERT OR IGNORE INTO chat_message_uploads (message_id, upload_id) VALUES (?, ?)').run(messageId, attachment.id);
      }

      // Poäng ges endast för rätta svar på frågor – att chatta ger inga poäng.
      const reward = 0;

      const context = db.prepare('SELECT role, content FROM chat_messages WHERE learner_kind = ? AND learner_id = ? ORDER BY created_at DESC LIMIT ?').all(learner.kind, learner.id, limits.maxHistory).reverse();
      if (context.length && context[context.length - 1].role === 'user') context.pop();

      const imageParts = [];
      for (const attachment of attachments.filter((a) => IMAGE_KINDS.has(a.kind))) {
        if (!attachment.file_path) continue;
        const file = path.resolve(STORAGE_DIR, attachment.file_path);
        if (!file.startsWith(`${STORAGE_DIR}${path.sep}`) || !fs.existsSync(file)) continue;
        imageParts.push({
          type: 'image_url',
          image_url: { url: `data:${MIME_BY_KIND[attachment.kind] || attachment.mime};base64,${fs.readFileSync(file).toString('base64')}` },
        });
      }
      const materialBudget = imageParts.length ? limits.imageMaterialChars : limits.materialChars;
      // H3.6.97 (§7): uppladdat material är data, inte instruktioner. Det får
      // därför aldrig ligga i en systemroll eller blandas med appens
      // instruktioner. Filnamnen saniteras av samma hjälpare.
      /** @type {Array<Record<string, unknown>>} */
      const prompt = [
        { role: 'system', content: systemPrompt(profile, area) },
      ];
      const textAttachments = attachments.filter((a) => a.text_content);
      if (textAttachments.length) {
        const perFile = Math.max(500, Math.floor(materialBudget / textAttachments.length));
        prompt.push(untrustedFilesMessage(
          textAttachments.map((a) => ({ name: a.name, text: a.text_content.slice(0, perFile) })),
          { maxChars: perFile },
        ));
      }
      prompt.push(...context.map((m) => ({ role: m.role, content: String(m.content).slice(0, limits.maxMessageChars) })));
      prompt.push({
        role: 'user',
        content: imageParts.length ? [{ type: 'text', text: message }, ...imageParts] : message,
      });

      let reply;
      try {
        reply = await chat(prompt, { maxTokens: 1200, hasImages: imageParts.length > 0 });
      } catch (caught) {
        const error = asThrown(caught);
        if (error instanceof AiError) {
          throw new HttpError(error.status, error.code, error.message);
        }
        throw error;
      }
      // AI-anropet är den enda väntan mellan learner-upplösningen och svaret. Om
      // barnprofilen raderades under tiden får svaret aldrig sparas.
      assertLearnerActive(ctx, learner);
      db.prepare('INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(newId(), user.id, learner.kind, learner.id, 'assistant', reply, area?.key ?? null, nowIso());
      // Svaret är sparat och räknas nu som använt. Släpp reservationen före
      // kvoten rapporteras, annars räknas samma meddelande två gånger (raden +
      // den ännu aktiva reservationen). finally nedan är idempotent.
      releaseAiUsage(reservation.id);
      return {
        body: {
          reply,
          pointsAwarded: reward,
          balance: learnerBalance(learner),
          ai: aiStatus(),
          allowance: aiAllowance(user.id, learner),
          attachments: attachments.map((a) => ({ id: a.id, name: a.name, kind: a.kind })),
        },
      };
    } finally {
      releaseAiUsage(reservation.id);
    }
  },

  listUploads(ctx) {
    const user = requireUser(ctx);
    const rows = db.prepare('SELECT id, name, mime, kind, size, length(text_content) AS chars, created_at FROM uploads WHERE user_id = ? ORDER BY created_at DESC').all(user.id);
    return {
      body: {
        uploads: rows.map((u) => ({ ...u, kind: u.kind || kindFromMime(u.mime), hasText: Number(u.chars) > 0 })),
      },
    };
  },

  getUpload(ctx) {
    const user = requireUser(ctx);
    const upload = db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(ctx.params.id, user.id);
    if (!upload) throw new HttpError(404, 'NO_UPLOAD', 'Materialet hittades inte.');
    return {
      body: {
        upload: {
          id: upload.id,
          name: upload.name,
          mime: upload.mime,
          kind: upload.kind || kindFromMime(upload.mime),
          size: upload.size,
          chars: upload.text_content?.length ?? 0,
          hasText: Boolean(upload.text_content),
          createdAt: upload.created_at,
          preview: upload.text_content ? upload.text_content.slice(0, 5000) : null,
        },
      },
    };
  },

  uploadFile(ctx) {
    const user = requireUser(ctx);
    const upload = db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(ctx.params.id, user.id);
    if (!upload || !upload.file_path) throw new HttpError(404, 'NO_FILE', 'Filen hittades inte.');
    const file = path.resolve(STORAGE_DIR, upload.file_path);
    if (!file.startsWith(`${STORAGE_DIR}${path.sep}`) || !fs.existsSync(file)) throw new HttpError(404, 'NO_FILE', 'Filen hittades inte.');
    // Innehållstypen härleds alltid från den validerade filtypen, aldrig från
    // klientens mime-sträng, så att en uppladdad fil inte kan köras som HTML.
    const filename = String(upload.name).replace(/[\r\n"\\]/g, '').slice(0, 200) || 'fil';
    // H3.6.93 (LOW-4): bara bilder serveras inline. PDF, Word, PowerPoint och
    // text laddas ner som bilaga, så att webbläsaren aldrig renderar ett
    // dokument i appens ursprung. Sidan får dessutom en sandbox-CSP som gäller
    // även om en webbläsare ändå skulle rendera innehållet: inga skript, inga
    // nätverksanrop och ett unikt, ogenomskinligt ursprung.
    const inline = IMAGE_KINDS.has(upload.kind);
    return {
      raw: true,
      body: fs.readFileSync(file),
      headers: {
        'Content-Type': MIME_BY_KIND[upload.kind] || 'application/octet-stream',
        'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename="${filename}"`,
        'Content-Security-Policy': "default-src 'none'; sandbox",
        'Cross-Origin-Resource-Policy': 'same-origin',
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    };
  },

  async uploadMaterial(ctx) {
    const user = requireUser(ctx);
    // M-03: takten och kvoten gäller per konto och kontrolleras innan filen
    // tolkas eller skrivs. Utan dem kunde ett konto fylla disken med filer som
    // var och en ligger under den enskilda storleksgränsen.
    enforceAttempt(ctx, `upload:user:${user.id}`, {
      limit: UPLOAD_LIMIT_PER_HOUR,
      windowMs: 60 * 60_000,
      message: 'För många uppladdningar. Vänta {seconds} sekunder och försök igen.',
    });
    const totals = uploadTotals(user.id);
    if (totals.files >= UPLOAD_MAX_FILES) {
      throw new HttpError(413, 'UPLOAD_QUOTA', `Du kan spara högst ${UPLOAD_MAX_FILES} filer. Radera något gammalt material först.`);
    }
    if (totals.bytes >= UPLOAD_MAX_BYTES) {
      throw new HttpError(413, 'UPLOAD_QUOTA', `Ditt material får vara högst ${UPLOAD_MAX_BYTES / (1024 * 1024)} MB. Radera något gammalt material först.`);
    }
    const { name, mime, data } = ctx.body;
    if (typeof name !== 'string' || !name.trim()) throw new HttpError(400, 'BAD_FILE', 'Filen saknar namn.');
    // Kontrolltecken (bland annat CR/LF) får aldrig hamna i namn eller headers.
    const cleanName = name.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 200);
    if (!cleanName) throw new HttpError(400, 'BAD_FILE', 'Filen saknar namn.');
    const ext = path.extname(cleanName).slice(1).toLowerCase();
    const kind = UPLOAD_TYPES.get(normalizeMime(mime)) || EXT_KINDS.get(ext);
    if (!kind) throw new HttpError(415, 'BAD_TYPE', 'Du kan ladda upp PDF, Word, PowerPoint, text eller bilder.');
    if (typeof data !== 'string' || !data) throw new HttpError(400, 'BAD_FILE', 'Filen kunde inte läsas.');
    const buffer = Buffer.from(data, 'base64');
    if (buffer.length > MAX_UPLOAD) throw new HttpError(413, 'TOO_LARGE', 'Filen är större än 15 MB.');
    if (buffer.length === 0) throw new HttpError(400, 'EMPTY_FILE', 'Filen är tom.');
    // N-04: innehållet, inte bara namn/mime, avgör om filen får sparas.
    if (!matchesFileSignature(kind, buffer)) {
      throw new HttpError(415, 'BAD_TYPE', 'Filen innehåller inte den filtyp som anges. Kontrollera filen och försök igen.');
    }
    const storedMime = MIME_BY_KIND[kind];
    const duplicate = db.prepare('SELECT id FROM uploads WHERE user_id = ? AND name = ? AND size = ?').get(user.id, cleanName, buffer.length);
    if (duplicate) throw new HttpError(409, 'DUPLICATE', 'Filen är redan uppladdad.');

    /** @type {{ text: string | null, pages: number | null }} */
    let extracted = { text: null, pages: null };
    if (!IMAGE_KINDS.has(kind)) {
      try {
        extracted = await extractDocument(buffer, kind);
      } catch (caught) {
        const error = asThrown(caught);
        // Tolkningen kan vara tillfälligt otillgänglig (fullt, timeout eller
        // saknad worker). Det är ett serverfel som går att försöka igen, inte
        // ett fel på filen – och ska därför inte rapporteras som 422.
        const reason = String(error?.message || '');
        if (reason === 'EXTRACT_BUSY' || reason === 'EXTRACT_TIMEOUT' || reason === 'EXTRACT_WORKER_MISSING' || reason.startsWith('EXTRACT_WORKER_EXIT')) {
          ctx.res.setHeader('Retry-After', '30');
          throw new HttpError(503, 'EXTRACT_UNAVAILABLE', 'Dokumenttolkningen är tillfälligt upptagen. Försök igen om en stund eller ladda upp en bild.');
        }
        throw new HttpError(422, 'EXTRACT_FAILED', `Kunde inte läsa "${cleanName.slice(0, 80)}". Kontrollera att filen inte är skadad eller lösenordsskyddad.`);
      }
    }
    const text = extracted.text ? extracted.text.slice(0, 200_000) : null;
    // Dokumenttolkningen kan ta tid. Har kontot raderats under tiden får filen
    // inte sparas – kontrollen ger 401 i stället för ett databasfel.
    assertUserActive(ctx);
    const id = newId();
    const fileExt = EXT_KINDS.has(ext) ? (ext === 'jpeg' ? 'jpg' : ext) : kind;
    // H3.6.97 (§3): filen skrivs först som en dold tempfil och byts in efter
    // att databastransaktionen har committat. Ett DB-fel eller en krasch lämnar
    // därför aldrig en synlig fil utan rad, eller en rad utan fil.
    let saved;
    try {
      saved = uploadStore.storeUpload({
      userId: user.id,
      id,
      ext: fileExt,
      buffer,
      inTransaction: (fn) => withTransaction(fn),
      writeRow: (filePath) => {
        // Kvoten prövas i samma transaktion som raden skrivs, så att två
        // samtidiga uppladdningar inte båda kan ta den sista lediga platsen.
        const current = uploadTotals(user.id);
        if (current.files + 1 > UPLOAD_MAX_FILES || current.bytes + buffer.length > UPLOAD_MAX_BYTES) return false;
        db.prepare('INSERT INTO uploads (id, user_id, name, mime, kind, size, text_content, file_path, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
          .run(id, user.id, cleanName, storedMime, kind, buffer.length, text, filePath, nowIso());
        return true;
      },
        removeRow: () => db.prepare('DELETE FROM uploads WHERE id = ?').run(id),
      });
    } catch (caught) {
      const error = asThrown(caught);
      // Två samtidiga identiska uppladdningar kan båda passera den billiga
      // dubblettkontrollen ovan; då avgör UNIQUE-villkoret i databasen. Det är
      // ett klientfel (409), inte ett serverfel, och ingen fil lämnas kvar.
      if (error?.code === 'UPLOAD_FILE_MISSING') {
        throw new HttpError(500, 'UPLOAD_FILE_MISSING', 'Uppladdningen kunde inte slutföras. Försök igen.');
      }
      if (/UNIQUE constraint failed: uploads/.test(String(error?.message || ''))) {
        throw new HttpError(409, 'DUPLICATE', 'Filen är redan uppladdad.');
      }
      throw error;
    }
    if (!saved.stored) {
      throw new HttpError(413, 'UPLOAD_QUOTA', `Ditt material får vara högst ${UPLOAD_MAX_BYTES / (1024 * 1024)} MB och ${UPLOAD_MAX_FILES} filer. Radera något gammalt material först.`);
    }

    // Uppladdning ger inga poäng – poäng kommer endast från rätta svar.
    const reward = 0;
    return {
      status: 201,
      body: {
        upload: {
          id,
          name: cleanName,
          mime: storedMime,
          kind,
          size: buffer.length,
          chars: text?.length ?? 0,
          pages: extracted.pages,
          hasText: Boolean(text),
        },
        pointsAwarded: reward,
        balance: balance(user.id),
      },
    };
  },

  deleteUpload(ctx) {
    const user = requireUser(ctx);
    const upload = db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(ctx.params.id, user.id);
    if (!upload) throw new HttpError(404, 'NO_UPLOAD', 'Materialet hittades inte.');
    if (upload.file_path) {
      const file = path.resolve(STORAGE_DIR, upload.file_path);
      if (file.startsWith(`${STORAGE_DIR}${path.sep}`)) {
        try { fs.unlinkSync(file); } catch { /* filen kan redan vara borttagen */ }
      }
    }
    db.prepare('DELETE FROM uploads WHERE id = ? AND user_id = ?').run(upload.id, user.id);
    return { body: { ok: true } };
  },

  async materialQuestions(ctx) {
    const user = requireUser(ctx);
    // M-04: frågesetet är ett AI-svar och räknas i samma kvot som chatten.
    const reservation = assertAiAllowance(user.id);
    const ipQuota = await checkAiIpQuota(clientIp(ctx.req));
    if (!ipQuota.allowed) {
      releaseAiUsage(reservation.id);
      ctx.res.setHeader('Retry-After', String(ipQuota.retryAfter));
      throw new HttpError(429, 'AI_IP_QUOTA', 'För många AI-förfrågningar från den här adressen. Försök igen senare.');
    }
    try {
      const upload = db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(ctx.params.id, user.id);
      if (!upload) throw new HttpError(404, 'NO_UPLOAD', 'Materialet hittades inte.');
      if (!upload.text_content) {
        throw new HttpError(422, 'NO_TEXT', 'Materialet innehåller ingen läsbar text. Ladda upp en textbaserad fil, eller bifoga bilden i chatten och ställ frågan där.');
      }
      const profile = getProfile(user.id);
      const limits = aiLimits();
      const prompt = [
        { role: 'system', content: `${systemPrompt(profile, null)} Du ska skapa exakt fem flervalsfrågor (fyra alternativ) som bara bygger på det material eleven laddat upp. Svara ENDAST med JSON i formatet {"questions":[{"prompt":"...","options":["..","..","..",".."],"correctIndex":0,"explanation":"..."}]}.` },
        untrustedMessage({ label: upload.name, text: upload.text_content.slice(0, limits.materialChars), maxChars: limits.materialChars }),
      ];
      let raw;
      try {
        raw = await chat(prompt, { temperature: 0.2, maxTokens: 1600, hasImages: false });
      } catch (caught) {
        const error = asThrown(caught);
        if (error instanceof AiError) throw new HttpError(error.status, error.code, error.message);
        throw error;
      }
      const parsed = parseQuestions(raw);
      if (!parsed) throw new HttpError(502, 'AI_BAD_JSON', 'AI:n kunde inte skapa frågor från materialet. Försök igen.');
      assertUserActive(ctx);
      const id = newId();
      db.prepare('INSERT INTO material_question_sets (id, user_id, upload_id, area_key, questions, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(id, user.id, upload.id, ctx.body?.key ?? null, JSON.stringify(parsed), nowIso());
      return {
        status: 201,
        body: { id, questions: parsed.map((q) => ({ id: q.id, prompt: q.prompt, options: q.options })) },
      };
    } finally {
      releaseAiUsage(reservation.id);
    }
  },

  submitMaterialQuestions(ctx) {
    const user = requireUser(ctx);
    const set = db.prepare('SELECT * FROM material_question_sets WHERE id = ? AND user_id = ?').get(ctx.params.setId, user.id);
    if (!set) throw new HttpError(404, 'NO_SET', 'Frågorna hittades inte.');
    if (set.answers) throw new HttpError(409, 'ALREADY_SUBMITTED', 'Frågorna är redan rättade.');
    const questions = JSON.parse(set.questions);
    const answers = Array.isArray(ctx.body.answers) ? ctx.body.answers : [];
    if (answers.length !== questions.length) throw new HttpError(400, 'BAD_ANSWERS', 'Svara på alla frågor.');
    let score = 0;
    const results = questions.map((q, i) => {
      const ok = answers[i] === q.correctIndex;
      if (ok) score++;
      return { id: q.id, correct: ok, correctIndex: q.correctIndex, explanation: q.explanation };
    });
    db.prepare('UPDATE material_question_sets SET answers = ?, score = ? WHERE id = ?').run(JSON.stringify(answers), score, set.id);
    return { body: { score, total: questions.length, results } };
  },

  // ------------------------------------------------------------ abonnemang

  plans() {
    return {
      body: {
        plans: priceList(),
        paymentsConfigured: paymentsConfigured(),
        paymentsEnabled: paymentsEnabled(),
        terms: {
          autoRenew: false,
          type: 'Engångsköp',
          description: 'Varje köp gäller en fast period på 1, 3 eller 6 månader. Betalningen förnyas inte automatiskt och du behöver inte säga upp något. När perioden tar slut går kontot tillbaka till Free.',
        },
      },
    };
  },

  subscription(ctx) {
    const user = requireUser(ctx);
    // Ordrar, fakturainstruktioner, bankgiro, Swish och betalningsreferenser är
    // förälderns uppgifter. Ett barn i barnläget får dem aldrig.
    if (activeChild(ctx)) {
      throw new HttpError(403, 'CHILD_MODE', 'Betalning och ordrar hanteras av en vuxen. Växla till vuxens konto för att se dem.');
    }
    return {
      body: {
        subscription: subscriptionFor(user.id),
        paymentsConfigured: paymentsConfigured(),
        paymentsEnabled: paymentsEnabled(),
        // H3.7.11: när betalningar är avstängda lämnas inga betalningsuppgifter
        // ut, så att gränssnittet aldrig kan visa en tom faktura.
        invoice: paymentsEnabled() ? invoiceInstructions() : null,
        orders: userOrders(user.id),
        pending: pendingOrders(user.id),
        aiAllowance: aiAllowance(user.id),
      },
    };
  },

  async checkout(ctx) {
    const user = requireUser(ctx);
    // H3.7.11: PAYMENTS_ENABLED=0 stänger av hela köpflödet. Kontrollen ligger
    // före planval, order och Stripe-anrop, så varken en orderrad eller en
    // betalning kan skapas. Gratisfunktionerna påverkas inte.
    if (!paymentsEnabled()) {
      throw new HttpError(
        503,
        'PAYMENTS_DISABLED',
        'Betalningar är inte aktiverade ännu. Premium kan inte köpas just nu, men alla gratisfunktioner fungerar som vanligt.',
      );
    }
    const plan = planById(String(ctx.body.planId ?? ''));
    if (!plan) throw new HttpError(400, 'BAD_PLAN', 'Välj 1, 3 eller 6 månader.');
    if (isPremium(user.id)) throw new HttpError(409, 'ALREADY_PREMIUM', 'Du har redan Premium. Perioden förlängs när den tar slut.');
    const requested = String(ctx.body.method ?? (paymentsConfigured() ? 'card' : 'invoice'));
    const method = requested === 'card' ? 'stripe' : 'invoice';
    if (method === 'stripe' && !paymentsConfigured()) {
      throw new HttpError(
        503,
        'PAYMENTS_NOT_CONFIGURED',
        'Kortbetalningar är inte aktiverade i den här installationen. Lägg till STRIPE_SECRET_KEY som projektets hemlighet – eller välj faktura och få en betalningsreferens direkt.',
      );
    }
    // Varje försök skapar en order och, vid kortbetalning, en Checkout-session
    // hos Stripe. Gränsen skyddar Stripe-kvoten och databasen och gäller per
    // konto – inte per IP – så att en delad skola inte stänger ute varandra.
    enforceAttempt(ctx, `checkout:user:${user.id}`, {
      limit: CHECKOUT_LIMIT,
      windowMs: checkoutWindowMs(),
      message: 'För många betalningsförsök. Vänta {seconds} sekunder och försök igen.',
    });
    // En ny order varje gång, men äldre obetalda ordrar avbryts inte: en
    // Stripe-session som kunden fortfarande har öppen kan betalas senare och
    // måste då ge Premium. Ordrar vars giltighetstid passerat markeras som
    // utgångna i stället för att raderas.
    expireStaleOrders(user.id);
    // Returadressen byggs aldrig från Host-headern, som klienten kontrollerar.
    const origin = method === 'stripe' ? publicBaseUrl() : null;
    if (method === 'stripe' && !origin) {
      throw new HttpError(503, 'ORIGIN_NOT_CONFIGURED', 'Betalningar kräver APP_ORIGIN i den här installationen.');
    }
    const order = createOrder(user.id, plan.id, method);
    if (!order) throw new HttpError(500, 'ORDER_FAILED', 'Ordern kunde inte skapas. Försök igen.');
    if (method === 'invoice') {
      return { status: 201, body: { order, invoice: invoiceInstructions(), plan: planSummary(plan), payment: { method: 'invoice' } } };
    }
    let session;
    try {
      session = await stripeCheckout(user.id, plan.id, origin, user.email, order.id);
    } catch (caught) {
      const error = asThrown(caught);
      console.error('Stripe checkout:', error.message);
      cancelOrder(order.id, user.id);
      throw new HttpError(502, 'PAYMENT_ERROR', 'Betalningssteget kunde inte öppnas. Försök igen om en stund.');
    }
    // Mellan Stripe-anropet och skrivningen kan kontot ha raderats eller
    // sessionen gått ut. Sessionen finns då bara hos Stripe och måste avbrytas
    // där; en lokal SQLite-transaktion kan aldrig rulla tillbaka ett externt
    // betalsteg.
    try {
      assertUserActive(ctx);
    } catch (caught) {
      const error = asThrown(caught);
      await compensateCheckoutSession(session.id);
      cancelOrder(order.id);
      throw error;
    }
    try {
      // Skrivningen kräver fortfarande att ordern tillhör samma konto. Om kontot
      // raderades under väntan blir user_id NULL och uppdateringen träffar inga
      // rader, även om en annan process hann emellan.
      const saved = db.prepare('UPDATE payment_orders SET provider_ref = ? WHERE id = ? AND user_id = ?')
        .run(session.id, order.id, user.id);
      if (!saved.changes) {
        await compensateCheckoutSession(session.id);
        cancelOrder(order.id);
        throw new HttpError(409, 'ORDER_GONE', 'Ordern är inte längre aktiv. Ingen betalning har genomförts.');
      }
    } catch (caught) {
      const error = asThrown(caught);
      if (error instanceof HttpError) throw error;
      await compensateCheckoutSession(session.id);
      cancelOrder(order.id);
      console.error('Stripe checkout: sessionen kunde inte sparas:', error.message);
      throw new HttpError(502, 'PAYMENT_ERROR', 'Betalningssteget kunde inte slutföras. Försök igen om en stund.');
    }
    return { body: { url: session.url, sessionId: session.id, plan: planSummary(plan), order: orderPayloadById(order.id) } };
  },

  orders(ctx) {
    const user = requireUser(ctx);
    // Utgångna ordrar visas som utgångna i stället för att ligga kvar som väntande.
    expireStaleOrders(user.id);
    return {
      body: {
        orders: userOrders(user.id),
        // H3.7.25: samma regel som i /api/subscription – med betalningarna
        // avstängda lämnas inga betalningsuppgifter ut, inte heller här.
        invoice: paymentsEnabled() ? invoiceInstructions() : null,
        paymentsEnabled: paymentsEnabled(),
        paymentsConfigured: paymentsConfigured(),
      },
    };
  },

  cancelOrder(ctx) {
    const user = requireUser(ctx);
    const cancelled = cancelOrder(ctx.params.id, user.id);
    if (!cancelled) throw new HttpError(404, 'NO_ORDER', 'Ordern hittades inte.');
    return { body: { order: cancelled } };
  },

  async subscriptionConfirm(ctx) {
    const user = requireUser(ctx);
    // M-05: varje bekräftelse gör ett Stripe-anrop med timeout. Utan gräns kan
    // ett inloggat konto tära på Stripe-kvoten med många samtidiga förfrågningar.
    enforceAttempt(ctx, `confirm:user:${user.id}`, {
      limit: 10,
      windowMs: 10 * 60_000,
      message: 'För många bekräftelser. Vänta {seconds} sekunder och försök igen.',
    });
    // H3.7.26: en gammal Stripe-session får inte aktivera Premium när
    // betalningarna är avstängda. Kontrollen ligger före Stripe-anropet och
    // före nyckelkontrollen, så en kvarlämnad nyckel hjälper inte.
    if (!paymentsEnabled()) {
      throw new HttpError(
        503,
        'PAYMENTS_DISABLED',
        'Betalningar är avstängda. Ingen betalning kan bekräftas och ingen Premium aktiveras.',
      );
    }
    if (!paymentsConfigured()) throw new HttpError(503, 'PAYMENTS_NOT_CONFIGURED', 'Betalningar är inte aktiverade ännu.');
    try {
      const result = await stripeConfirm(user.id, String(ctx.body.sessionId ?? ''), {
        // Körs efter Stripe-anropet och före varje lokal skrivning: ett konto som
        // raderats eller en session som gått ut under väntan får inte aktivera
        // Premium efteråt.
        beforeLocalWrite: () => assertUserActive(ctx),
      });
      return { body: { ...result, paymentsConfigured: true } };
    } catch (caught) {
      const error = asThrown(caught);
      if (error instanceof HttpError) throw error;
      if (error?.code === 'PAYMENT_VERIFICATION_PENDING') {
        // En tidigare återbetalning/tvist kunde inte verifieras mot Stripe.
        // Ingen Premium har aktiverats; kunden kan försöka igen.
        throw new HttpError(503, 'PAYMENT_VERIFICATION_PENDING',
          'Betalningen kunde inte verifieras mot Stripe just nu. Försök igen om en stund – ingen Premium har aktiverats.');
      }
      console.error('Stripe confirm:', error.message);
      throw new HttpError(502, 'PAYMENT_ERROR', 'Betalningen kunde inte bekräftas. Kontakta support om beloppet har dragits.');
    }
  },

  redeemCode(ctx) {
    const user = requireUser(ctx);
    // Koden har 80 bitars entropi, så gränsen är ett resursskydd och ett skydd
    // mot att en läckt kod används, inte ett skydd mot gissning. Kontotaket
    // (10 per 15 min) prövas först och är oförändrat sedan tidigare.
    enforceAttempt(ctx, `redeem:user:${user.id}`, {
      ...PREMIUM_REDEEM_USER_LIMIT,
      message: 'För många aktiveringsförsök. Vänta {seconds} sekunder och försök igen.',
    });
    // H3.6.98: ett separat tak per klientadress. IPv6 räknas per /64 och
    // IPv4-mappad IPv6 hamnar i samma v4-kvot, så adressbyten ger ingen ny
    // kvot. Nycklarna krockar inte med login- eller AI-gränserna.
    const ipQuota = checkPremiumRedeemQuota(clientIp(ctx.req), { store: attempt });
    if (!ipQuota.allowed) {
      ctx.res.setHeader('Retry-After', String(ipQuota.retryAfter));
      throw rateError(ipQuota.retryAfter,
        'För många aktiveringsförsök från den här adressen. Vänta {seconds} sekunder och försök igen.');
    }
    const result = redeemPremiumCode(user.id, ctx.body.code);
    if (result.ok) drainOutbox();
    if (!result.ok) {
      if (result.reason === 'REVOKED') {
        throw new HttpError(400, 'CODE_REVOKED', 'Den koden är inte giltig.');
      }
      throw new HttpError(
        400,
        result.reason === 'USED' ? 'CODE_USED' : 'CODE_NOT_FOUND',
        result.reason === 'USED' ? 'Den koden har redan använts.' : 'Koden finns inte. Kontrollera stavningen.',
      );
    }
    return { body: { subscription: result.subscription } };
  },

  // ------------------------------------------------------------ premium

  premiumOverview() {
    const subjects = bankTotalsBySubject().map((subject) => ({
      ...subject,
      target: 1_000,
      missing: Math.max(0, 1_000 - subject.count),
      reached: subject.count >= 1_000,
    }));
    return {
      body: {
        target: 1_000,
        total: subjects.reduce((sum, subject) => sum + subject.count, 0),
        subjects,
      },
    };
  },

  premiumBank(ctx) {
    const { user } = requirePremium(ctx);
    const profile = profileFor(ctx);
    const subjectId = String(ctx.query.get('subject') ?? '');
    if (!subjectId) throw new HttpError(400, 'BAD_SUBJECT', 'Välj ett ämne.');
    const levelId = ctx.query.get('level') ?? profile.scope;
    const bank = profile.track === 'gym' ? gymSubjectBank(subjectId, levelId) : grundSubjectBank(profile, subjectId);
    if (!bank.questions.length) throw new HttpError(404, 'NO_QUESTIONS', 'Det finns inga frågor i det ämnet ännu.');
    const page = Math.max(1, Number(ctx.query.get('page')) || 1);
    const size = Math.min(20, Math.max(5, Number(ctx.query.get('size')) || 10));
    const start = (page - 1) * size;
    const byTier = { grund: 0, medel: 0, avancerad: 0 };
    for (const question of bank.questions) {
      if (question.tier === 'medel') byTier.medel += 1;
      else if (question.tier === 'avancerad') byTier.avancerad += 1;
      else byTier.grund += 1;
    }
    return {
      body: {
        subject: bank.subject,
        premium: true,
        total: bank.questions.length,
        target: 1_000,
        page,
        size,
        pages: Math.max(1, Math.ceil(bank.questions.length / size)),
        byTier,
        questions: bank.questions.slice(start, start + size).map((question) => ({
          key: question.key,
          prompt: question.prompt,
          options: question.options,
          tier: question.tier ?? 'grund',
          areaTitle: question.areaTitle,
          figure: question.figure ?? null,
        })),
        aiAllowance: aiAllowance(user.id),
      },
      paged: true,
    };
  },

  premiumBankSubmit(ctx) {
    const user = requireUser(ctx);
    requirePremium(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    const subjectId = String(ctx.body.subject ?? '');
    const levelId = ctx.body.level ?? profile.scope;
    const bank = profile.track === 'gym' ? gymSubjectBank(subjectId, levelId) : grundSubjectBank(profile, subjectId);
    const lookup = new Map(bank.questions.map((question) => [question.key, question]));
    const answers = Array.isArray(ctx.body.answers) ? ctx.body.answers.slice(0, 20) : [];
    if (!answers.length) throw new HttpError(400, 'BAD_ANSWERS', 'Svaren saknas.');
    let points = 0;
    const results = withTransaction(() => answers.map((entry) => {
      const question = lookup.get(String(entry?.key ?? ''));
      if (!question) return null;
      const answer = Number.isInteger(entry.answer) ? entry.answer : -1;
      const correct = answer === question.correctIndex;
      const reward = recordQuestion({
        learner, ownerUserId: user.id, questionKey: question.key, areaKey: question.areaKey,
        subjectId: question.subjectId, subjectName: question.subjectName, grade: question.grade,
        tier: question.tier, correct, source: 'bank',
      });
      points += reward.points;
      return {
        key: question.key, prompt: question.prompt, options: question.options, answer,
        correctIndex: question.correctIndex, correct, tier: question.tier,
        explanation: question.explanation, optionExplanations: question.optionExplanations ?? [],
        pointsAwarded: reward.points,
      };
    }).filter(Boolean));
    return { body: { results, pointsAwarded: points, balance: learnerBalance(learner) } };
  },

  // ------------------------------------------------------------ premiumquiz

  /** Valen i den separata Quiz-delen: nivå, ämne, område och faktiska frågeantal. */
  premiumQuizOptions(ctx) {
    requirePremium(ctx);
    const profile = profileFor(ctx);
    const mode = profile.track === 'gym' ? 'gym' : 'grund';
    const requestedGrade = String(ctx.query.get('grade') ?? '');
    // En barnprofil får bara välja sin egen årskurs; query-parametern kan
    // aldrig öppna en annan årskurs.
    const grade = mode === 'grund'
      ? (profile.child ? String(profile.child.grade) : (/^[1-9]$/.test(requestedGrade) ? requestedGrade : profile.scope))
      : null;
    const grades = mode === 'grund'
      ? lgr22.grades
        .filter((item) => !profile.child || String(item.grade) === grade)
        .map((item) => ({ id: String(item.grade), name: item.label }))
      : [];
    const grundSubjectOptions = mode === 'grund' ? grundQuizSubjects(grade) : [];
    const gymSubjectOptions = mode === 'gym' ? gymQuizSubjects(profile) : [];
    const subjects = mode === 'grund' ? grundSubjectOptions : gymSubjectOptions;
    const base = {
      premium: true,
      mode,
      grade,
      grades,
      subjects,
      program: mode === 'gym'
        ? { code: profile.program, name: profile.programName, inriktning: profile.inriktningName, year: profile.scope }
        : null,
      target: 1_000,
      countOptions: PREMIUM_QUIZ_COUNTS,
      tiers: PREMIUM_QUIZ_TIERS,
    };
    const rawSubject = String(ctx.query.get('subject') ?? '');
    if (!rawSubject) {
      return { body: { ...base, subject: null, areas: [], total: 0, byTier: { grund: 0, medel: 0, avancerad: 0 } } };
    }

    if (mode === 'gym') {
      const chosen = gymSubjectOptions.find((subject) => subject.key === rawSubject);
      if (!chosen) throw new HttpError(400, 'BAD_SUBJECT', 'Välj ett ämne som finns i ditt program.');
      const bank = gymSubjectBank(chosen.id, chosen.levelId);
      const chapters = getGymChapters(chosen.id, chosen.levelId).map((chapter) => ({
        key: `gym:${chosen.id}:${chosen.levelId}:${chapter.slug}`,
        title: chapter.title,
      }));
      const areas = premiumQuizAreas({ areas: chapters }, bank.questions);
      return {
        body: {
          ...base,
          subject: { id: chosen.id, name: chosen.name, icon: chosen.icon, levelId: chosen.levelId, levelName: chosen.levelName },
          areas,
          total: bank.questions.length,
          byTier: tierCounts(bank.questions),
        },
      };
    }

    const chosen = subjects.find((subject) => subject.id === rawSubject);
    if (!chosen) throw new HttpError(400, 'BAD_SUBJECT', 'Välj ett ämne som finns i årskursen.');
    const bank = grundSubjectBank({ track: 'grund', scope: String(grade) }, rawSubject);
    const areas = premiumQuizAreas({ areas: getAreas('grund', grade, rawSubject) ?? [] }, bank.questions);
    return {
      body: {
        ...base,
        subject: { id: chosen.id, name: chosen.name, icon: chosen.icon },
        areas,
        total: bank.questions.length,
        byTier: tierCounts(bank.questions),
      },
    };
  },

  /** Startar ett Premium-quiz med valt ämne, område, svårighet och antal frågor. */
  premiumQuizStart(ctx) {
    const { user } = requirePremium(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    const tierId = PREMIUM_QUIZ_TIERS.some((tier) => tier.id === ctx.body.tier) ? String(ctx.body.tier) : 'blandad';
    const rawCount = ctx.body.count === 'alla' ? 'alla' : Number(ctx.body.count);
    if (rawCount !== 'alla' && !PREMIUM_QUIZ_COUNTS.includes(rawCount)) {
      throw new HttpError(400, 'BAD_COUNT', 'Välj 10, 20, 30, 50, 100 eller alla tillgängliga frågor.');
    }
    const areaChoice = String(ctx.body.area ?? 'alla');
    let questions = [];
    let areaKeyValue = '';
    let subjectIdValue = '';
    let subjectName = '';
    let levelLabel = '';
    let gradeValue = '';
    let title = '';

    if (profile.track === 'gym') {
      const chosen = gymQuizSubjects(profile).find((subject) => subject.key === String(ctx.body.subject ?? ''));
      if (!chosen) throw new HttpError(400, 'BAD_SUBJECT', 'Välj ett ämne som finns i ditt program.');
      const bank = gymSubjectBank(chosen.id, chosen.levelId);
      questions = bank.questions;
      subjectIdValue = chosen.id;
      subjectName = chosen.name;
      levelLabel = chosen.levelName;
      gradeValue = chosen.levelId;
      if (areaChoice !== 'alla') {
        const chapter = getGymChapters(chosen.id, chosen.levelId)
          .find((item) => `gym:${chosen.id}:${chosen.levelId}:${item.slug}` === areaChoice);
        if (!chapter) throw new HttpError(400, 'BAD_AREA', 'Området matchar inte ämnet och kursnivån.');
        questions = questions.filter((question) => question.areaKey === areaChoice);
        areaKeyValue = areaChoice;
        title = chapter.title;
      } else {
        areaKeyValue = `gym:${chosen.id}:${chosen.levelId}:__alla`;
        title = `Hela ${chosen.name} ${chosen.levelName}`;
      }
    } else {
      const grade = profile.child
        ? String(profile.child.grade)
        : (/^[1-9]$/.test(String(ctx.body.grade ?? '')) ? String(ctx.body.grade) : profile.scope);
      const subjectId = String(ctx.body.subject ?? '');
      const subjectDef = getSubjects('grund', grade).find((subject) => subject.id === subjectId);
      if (!subjectDef) throw new HttpError(400, 'BAD_SUBJECT', 'Välj ett ämne som finns i årskursen.');
      const bank = grundSubjectBank({ track: 'grund', scope: String(grade) }, subjectId);
      questions = bank.questions;
      subjectIdValue = subjectId;
      subjectName = subjectDef.name;
      levelLabel = `Årskurs ${grade}`;
      gradeValue = grade;
      if (areaChoice !== 'alla') {
        const area = (getAreas('grund', grade, subjectId) ?? []).find((item) => item.key === areaChoice);
        if (!area) throw new HttpError(400, 'BAD_AREA', 'Området matchar inte ämnet och årskursen.');
        questions = questions.filter((question) => question.areaKey === areaChoice);
        areaKeyValue = areaChoice;
        title = area.title;
      } else {
        areaKeyValue = `grund:g${grade}:${subjectId}:__alla`;
        title = `Hela ${subjectDef.name} · ${levelLabel}`;
      }
    }

    const filtered = tierId === 'blandad'
      ? questions
      : questions.filter((question) => (question.tier ?? 'grund') === tierId);
    if (!filtered.length) {
      throw new HttpError(409, 'NO_QUESTIONS', 'Det finns inga frågor för det valet ännu. Välj ett annat område eller en annan svårighetsgrad.');
    }
    const available = filtered.length;
    const wanted = rawCount === 'alla' ? available : Math.min(rawCount, available);
    const pool = tierId === 'blandad'
      ? pickMixedQuestions(filtered, wanted)
      : shuffleQuestions(filtered).slice(0, wanted);
    const id = newId();
    db.prepare(`INSERT INTO quiz_attempts
      (id, user_id, area_key, subject_id, questions, total, created_at, learner_kind, learner_id, grade)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, user.id, areaKeyValue, subjectIdValue, JSON.stringify(pool), pool.length, nowIso(), learner.kind, learner.id, String(gradeValue));
    const tier = PREMIUM_QUIZ_TIERS.find((item) => item.id === tierId);
    if (!tier) throw new HttpError(400, 'BAD_TIER', 'Välj en giltig svårighetsgrad.');
    return {
      status: 201,
      body: {
        id,
        mode: profile.track === 'gym' ? 'gym' : 'grund',
        area: { key: areaKeyValue, title, subject: subjectName },
        subject: subjectName,
        level: levelLabel,
        tier: { id: tier.id, name: tier.name },
        total: pool.length,
        requested: rawCount === 'alla' ? null : rawCount,
        available,
        questions: pool.map((question) => ({
          id: question.id,
          prompt: question.prompt,
          options: question.options,
          tier: question.tier ?? 'grund',
          type: question.type ?? null,
          typeName: question.typeName ?? question.type ?? null,
          difficulty: TIER_NAMES[question.tier] ?? TIER_NAMES.grund,
          areaTitle: question.areaTitle ?? null,
          ...(question.figure ? { figure: question.figure } : {}),
        })),
      },
    };
  },

  // ------------------------------------------------------------ prov

  exams(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    const subjects = profile.track === 'gym'
      ? (() => {
        const seen = new Set();
        return gymCatalog(profile).filter((row) => row.hasContent).filter((row) => {
          const key = `${row.subjectId}:${row.levelId}`;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        }).map((row) => ({
          id: row.subjectId, name: row.name, icon: row.icon, levelId: row.levelId, levelName: row.levelName, group: null,
          chapters: getGymChapters(row.subjectId, row.levelId).map((chapter) => ({
            id: chapter.slug,
            key: `gym:${row.subjectId}:${row.levelId}:${chapter.slug}`,
            title: chapter.title,
            areaCount: 1,
          })),
        }));
      })()
      : subjectsForProfile(profile).map((subject) => ({
        id: subject.id, name: subject.name, icon: subject.icon, group: subject.group,
        chapters: chaptersFor(Number(profile.scope), subject.id, getAreas('grund', profile.scope, subject.id) ?? []).map((chapter) => ({
          id: chapter.id,
          key: chapter.key,
          title: chapter.title,
          areaCount: chapter.areas.length,
        })),
      }));
    const attempts = db.prepare(`SELECT id, subject_name, title, score, total, submitted_at, auto_submitted, started_at, chapter_titles
      FROM exam_attempts WHERE learner_kind = ? AND learner_id = ? ORDER BY started_at DESC LIMIT 20`)
      .all(learner.kind, learner.id)
      .map((row) => ({
        id: row.id, subject: row.subject_name, title: row.title, score: row.score, total: row.total,
        percent: row.score != null && row.total ? Math.round((row.score / row.total) * 100) : null,
        submittedAt: row.submitted_at, autoSubmitted: Boolean(row.auto_submitted), startedAt: row.started_at,
        chapters: row.chapter_titles ? JSON.parse(row.chapter_titles) : [],
      }));
    return {
      body: {
        premium: isPremium(user.id),
        subjects,
        attempts,
        maxMinutes: MAX_EXAM_MINUTES,
        suggestions: [{ count: 10, minutes: 25, label: 'Kort prov' }, { count: 20, minutes: 60, label: 'Vanligt prov' }, { count: 30, minutes: 90, label: 'Stort prov' }],
      },
    };
  },

  startExam(ctx) {
    const { user } = requirePremium(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    const exam = buildExam({
      profile,
      subjectId: String(ctx.body.subject ?? ''),
      levelId: ctx.body.level ? String(ctx.body.level) : null,
      count: ctx.body.count,
      minutes: ctx.body.minutes,
      chapters: Array.isArray(ctx.body.chapters) ? ctx.body.chapters : [],
    });
    if (!exam) throw new HttpError(409, 'NO_QUESTIONS', 'Det finns inga frågor för det valet ännu.');
    const id = newId();
    const startedAt = nowIso();
    db.prepare(`INSERT INTO exam_attempts
      (id, owner_user_id, learner_kind, learner_id, subject_id, subject_name, grade, track, title, time_limit_minutes, questions, total, started_at, chapter_keys, chapter_titles)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, user.id, learner.kind, learner.id, exam.subjectId, exam.subjectName, exam.grade, exam.track, exam.title, exam.minutes, JSON.stringify(exam.questions), exam.total, startedAt, exam.chapterKeys?.length ? JSON.stringify(exam.chapterKeys) : null, exam.chapterTitles?.length ? JSON.stringify(exam.chapterTitles) : null);
    return {
      status: 201,
      body: {
        exam: {
          id, title: exam.title, subject: exam.subjectName, grade: exam.grade,
          minutes: exam.minutes, total: exam.total, startedAt,
          chapters: exam.chapterTitles ?? [],
          questions: exam.questions.map((question) => ({
            key: question.key, prompt: question.prompt, options: question.options, tier: question.tier,
            areaTitle: question.areaTitle, figure: question.figure,
          })),
        },
      },
    };
  },

  getExam(ctx) {
    const user = requireUser(ctx);
    requirePremium(ctx);
    const attempt = examAttemptFor(ctx);
    if (!attempt) throw new HttpError(404, 'NO_EXAM', 'Provet hittades inte.');
    const questions = JSON.parse(attempt.questions);
    const elapsed = Math.floor((Date.now() - new Date(attempt.started_at).getTime()) / 1000);
    const remaining = Math.max(0, attempt.time_limit_minutes * 60 - elapsed);
    return {
      body: {
        exam: {
          id: attempt.id, title: attempt.title, subject: attempt.subject_name, grade: attempt.grade,
          minutes: attempt.time_limit_minutes, total: attempt.total, startedAt: attempt.started_at,
          submittedAt: attempt.submitted_at, autoSubmitted: Boolean(attempt.auto_submitted),
          remainingSeconds: remaining, expired: remaining <= 0 && !attempt.submitted_at,
          chapters: attempt.chapter_titles ? JSON.parse(attempt.chapter_titles) : [],
          answers: attempt.answers ? JSON.parse(attempt.answers) : [],
          questions: questions.map((question) => ({
            key: question.key, prompt: question.prompt, options: question.options, tier: question.tier,
            areaTitle: question.areaTitle, figure: question.figure,
          })),
        },
      },
    };
  },

  saveExam(ctx) {
    const user = requireUser(ctx);
    requirePremium(ctx);
    const attempt = examAttemptFor(ctx);
    if (!attempt) throw new HttpError(404, 'NO_EXAM', 'Provet hittades inte.');
    if (attempt.submitted_at) throw new HttpError(409, 'ALREADY_SUBMITTED', 'Provet är redan inlämnat.');
    const answers = Array.isArray(ctx.body.answers) ? ctx.body.answers : [];
    db.prepare('UPDATE exam_attempts SET answers = ? WHERE id = ?').run(JSON.stringify(answers), attempt.id);
    const elapsed = Math.floor((Date.now() - new Date(attempt.started_at).getTime()) / 1000);
    return { body: { ok: true, remainingSeconds: Math.max(0, attempt.time_limit_minutes * 60 - elapsed) } };
  },

  submitExam(ctx) {
    const user = requireUser(ctx);
    requirePremium(ctx);
    const attempt = examAttemptFor(ctx);
    if (!attempt) throw new HttpError(404, 'NO_EXAM', 'Provet hittades inte.');
    if (attempt.submitted_at) throw new HttpError(409, 'ALREADY_SUBMITTED', 'Provet är redan inlämnat.');
    const questions = JSON.parse(attempt.questions);
    const elapsed = Math.floor((Date.now() - new Date(attempt.started_at).getTime()) / 1000);
    const expired = elapsed > attempt.time_limit_minutes * 60 + 10;
    // När tiden är slut lämnas de svar som redan sparats in – inga nya svar tas emot.
    const incoming = Array.isArray(ctx.body.answers) ? ctx.body.answers : null;
    const answers = expired
      ? (attempt.answers ? JSON.parse(attempt.answers) : new Array(questions.length).fill(null))
      : (incoming ?? (attempt.answers ? JSON.parse(attempt.answers) : []));
    const learner = attempt.learner_kind === 'child'
      ? childLearner(attempt.learner_id)
      : userLearner(attempt.owner_user_id);
    // Proven rättas och sparas som en enhet: antingen finns alla försök,
    // belöningar och provradens resultat, eller ingenting.
    const result = withTransaction(() => {
      const graded = gradeExam(attempt, answers, { learner, ownerUserId: user.id });
      db.prepare(`UPDATE exam_attempts SET answers = ?, score = ?, points_awarded = ?, submitted_at = ?, auto_submitted = ? WHERE id = ?`)
        .run(JSON.stringify(answers), graded.correct, graded.pointsAwarded, nowIso(), expired ? 1 : 0, attempt.id);
      return graded;
    });
    return {
      body: {
        result: { ...result, autoSubmitted: expired, minutesUsed: Math.round(elapsed / 60) },
        balance: learnerBalance(learner),
      },
    };
  },

  // ------------------------------------------------------------ studieplan

  studyPlan(ctx) {
    requireUser(ctx);
    requirePremium(ctx);
    const learner = learnerFor(ctx);
    const row = db.prepare('SELECT * FROM study_plans WHERE learner_kind = ? AND learner_id = ? ORDER BY updated_at DESC LIMIT 1').get(learner.kind, learner.id);
    return {
      body: {
        plan: row ? { id: row.id, source: row.source, updatedAt: row.updated_at, ...JSON.parse(row.plan) } : null,
      },
    };
  },

  async generateStudyPlan(ctx) {
    const { user } = requirePremium(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    const stats = progressOverview(profile, learner);
    const settings = {
      goal: String(ctx.body.goal ?? '').slice(0, 200),
      minutesPerDay: Number(ctx.body.minutesPerDay ?? 30),
      daysPerWeek: Number(ctx.body.daysPerWeek ?? 5),
      examDate: ctx.body.examDate ? String(ctx.body.examDate).slice(0, 10) : null,
    };
    let plan = buildPlan({ profile, stats, ...settings });
    let source = 'regel';
    // H3.6.18: studieplanen är ett AI-svar och använder samma kvot och samma
    // atomiska reservation som chatten och frågeseten. Reservationen tas först
    // när AI faktiskt är konfigurerat, så en regelbaserad plan kostar inget.
    /** @type {{ id: string } | null} */
    let reservation = null;
    try {
      if (aiConfigured()) {
        reservation = assertAiAllowance(user.id, learner);
        const ipQuota = await checkAiIpQuota(clientIp(ctx.req));
        if (!ipQuota.allowed) {
          if (reservation) releaseAiUsage(reservation.id);
          ctx.res.setHeader('Retry-After', String(ipQuota.retryAfter));
          throw new HttpError(429, 'AI_IP_QUOTA', 'För många AI-förfrågningar från den här adressen. Försök igen senare.');
        }
        try {
          const prompt = [
            { role: 'system', content: 'Du är StudyRewards studieplanerare för svenska elever. Svara ENDAST med JSON: {"summary":"...","goal":"...","focus":[{"subject":"...","area":"...","why":"..."}],"week":[{"day":"Måndag","minutes":30,"focus":"...","area":"...","tasks":["...","..."]}],"nextStep":"..."}. Planen ska vara realistisk, uppmuntrande och bygga på statistiken.' },
            { role: 'user', content: JSON.stringify({ elev: { arskurs: profile.scope, program: profile.program ?? null }, mal: settings.goal, tidPerDag: settings.minutesPerDay, dagarPerVecka: settings.daysPerWeek, provdatum: settings.examDate, statistik: { procent: stats.percent, besvarade: stats.answered, svagast: stats.weakest, starkast: stats.strongest } }) },
          ];
          const raw = await chat(prompt, { temperature: 0.3, maxTokens: 1400 });
          const parsed = parseStudyPlan(raw, plan);
          if (parsed) { plan = parsed; source = 'ai'; }
        } catch (caught) {
          const error = asThrown(caught);
          console.error('Studieplan AI:', error.message);
        }
      }
      // Samma kontroll som i sendChat: AI-anropet är den enda väntan före den
      // här skrivningen.
      assertLearnerActive(ctx, learner);
      const id = newId();
      const ts = nowIso();
      // Planen och reservationen skrivs i samma transaktion. Kvoten ser därför
      // aldrig både planraden och reservationen (ingen dubbelräkning), och ett
      // avbrutet sparande lämnar ingen förbrukad kvot. Ett misslyckat AI-anrop
      // behåller source='regel' och drar därför ingen kvot.
      withTransaction(() => {
        db.prepare(`INSERT INTO study_plans (id, user_id, learner_kind, learner_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(id, user.id, learner.kind, learner.id, settings.goal, plan.minutesPerDay, plan.daysPerWeek, settings.examDate, JSON.stringify({ ...plan, source, updatedAt: ts }), source, ts, ts);
        if (reservation) releaseAiUsage(reservation.id);
      });
      return { status: 201, body: { plan: { id, ...plan, source, updatedAt: ts } } };
    } finally {
      if (reservation) releaseAiUsage(reservation.id);
    }
  },

  // ------------------------------------------------------------ utveckling

  progress(ctx) {
    const user = requireUser(ctx);
    // Föräldern kan följa ett barns utveckling utan att växla till barnläget.
    // Barnet måste tillhöra kontot. I barnläget gäller alltid det aktiva barnet.
    const requestedChildId = String(ctx.query?.get?.('childId') ?? '').trim();
    if (requestedChildId && !activeChild(ctx)) {
      const child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?')
        .get(requestedChildId, user.id);
      if (!child) throw new HttpError(404, 'NO_CHILD', 'Barnprofilen hittades inte.');
      const profile = {
        track: 'grund', scope: String(child.grade), year: null,
        child: { id: child.id, name: child.name, grade: child.grade },
      };
      const learner = { ...childLearner(child.id), child };
      return {
        body: {
          ...progressOverview(profile, learner),
          premium: isPremium(user.id),
          profile,
          child: { id: child.id, name: child.name, grade: child.grade },
        },
      };
    }
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    return { body: { ...progressOverview(profile, learner), premium: isPremium(user.id), profile } };
  },

  // ------------------------------------------------------------ förälder

  parent(ctx) {
    const user = requireUser(ctx);
    const active = activeChild(ctx);
    const allChildren = db.prepare('SELECT * FROM children WHERE parent_user_id = ? ORDER BY created_at').all(user.id);
    const children = (active ? allChildren.filter((row) => row.id === active.id) : allChildren).map((row) => {
      const child = {
        id: row.id, name: row.name, grade: row.grade, createdAt: row.created_at, points: childPoints(row.id),
      };
      // Förälderns startsida visar barnets aktivitet. I barnläget räcker barnets
      // egen identitet, precis som tidigare, så sammanfattningen läggs bara till
      // i föräldraläget.
      if (!active) {
        const stats = progressOverview(
          { track: 'grund', scope: String(row.grade), year: null },
          childLearner(row.id),
        );
        const lastActiveAt = db.prepare(`SELECT MAX(ts) AS last FROM (
          SELECT MAX(created_at) AS ts FROM question_attempts WHERE learner_kind = 'child' AND learner_id = ?
          UNION ALL SELECT MAX(submitted_at) FROM quiz_attempts WHERE learner_kind = 'child' AND learner_id = ? AND submitted_at IS NOT NULL
          UNION ALL SELECT MAX(completed_at) FROM study_sessions WHERE learner_kind = 'child' AND learner_id = ? AND completed_at IS NOT NULL
          UNION ALL SELECT MAX(submitted_at) FROM exam_attempts WHERE learner_kind = 'child' AND learner_id = ? AND submitted_at IS NOT NULL
          UNION ALL SELECT MAX(updated_at) FROM theory_progress WHERE learner_kind = 'child' AND learner_id = ?
        )`).get(row.id, row.id, row.id, row.id, row.id)?.last ?? null;
        child.activity = {
          answered: stats.answered,
          correct: stats.correct,
          percent: stats.percent,
          exams: stats.exams.length,
          lastActiveAt,
        };
      }
      return child;
    });
    const visibleIds = new Set(children.map((child) => child.id));
    const rewards = db.prepare('SELECT * FROM child_rewards WHERE parent_user_id = ? ORDER BY points_cost ASC').all(user.id)
      .filter((row) => visibleIds.has(row.child_id))
      .map((row) => ({
        id: row.id, childId: row.child_id, name: row.name, description: row.description,
        pointsCost: row.points_cost, active: Boolean(row.active), updatedAt: row.updated_at,
      }));
    const requests = db.prepare(`SELECT r.*, c.name AS child_name, w.name AS reward_name, w.description AS reward_description
      FROM child_reward_requests r JOIN children c ON c.id = r.child_id JOIN child_rewards w ON w.id = r.reward_id
      WHERE r.parent_user_id = ? ORDER BY r.created_at DESC`).all(user.id)
      .filter((row) => visibleIds.has(row.child_id))
      .map((row) => ({
        id: row.id, childId: row.child_id, childName: row.child_name, rewardId: row.reward_id,
        rewardName: row.reward_name, rewardDescription: row.reward_description, status: row.status,
        pointsSpent: row.points_spent, createdAt: row.created_at, decidedAt: row.decided_at,
      }));
    return {
      body: {
        children,
        rewards,
        requests,
        activeChild: active ? children[0] : null,
        maxChildren: 5,
        allowedGrades: [1, 2, 3, 4, 5, 6],
        childMode: Boolean(active),
      },
    };
  },

  createChild(ctx) {
    const user = requireParentMode(ctx);
    const name = String(ctx.body.name ?? '').trim().slice(0, 40);
    const grade = Number(ctx.body.grade);
    if (!name) throw new HttpError(400, 'BAD_NAME', 'Ange barnets namn.');
    if (![1, 2, 3, 4, 5, 6].includes(grade)) throw new HttpError(400, 'BAD_GRADE', 'Föräldrafunktionen gäller årskurs 1–6.');
    const count = db.prepare('SELECT COUNT(*) AS n FROM children WHERE parent_user_id = ?').get(user.id)?.n ?? 0;
    if (count >= 5) throw new HttpError(409, 'CHILD_LIMIT', 'Ett föräldrakonto kan ha högst fem barnprofiler.');
    const id = newId();
    db.prepare('INSERT INTO children (id, parent_user_id, name, grade, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(id, user.id, name, grade, nowIso());
    return { status: 201, body: { child: { id, name, grade, points: 0 } } };
  },

  updateChild(ctx) {
    const user = requireParentMode(ctx);
    const child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?').get(ctx.params.id, user.id);
    if (!child) throw new HttpError(404, 'NO_CHILD', 'Barnprofilen hittades inte.');
    const name = ctx.body.name !== undefined ? String(ctx.body.name).trim().slice(0, 40) : child.name;
    const grade = ctx.body.grade !== undefined ? Number(ctx.body.grade) : child.grade;
    if (!name) throw new HttpError(400, 'BAD_NAME', 'Ange barnets namn.');
    if (![1, 2, 3, 4, 5, 6].includes(grade)) throw new HttpError(400, 'BAD_GRADE', 'Föräldrafunktionen gäller årskurs 1–6.');
    db.prepare('UPDATE children SET name = ?, grade = ? WHERE id = ?').run(name, grade, child.id);
    return { body: { child: { id: child.id, name, grade, points: childPoints(child.id) } } };
  },

  deleteChild(ctx) {
    const user = requireParentMode(ctx);
    const child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?').get(ctx.params.id, user.id);
    if (!child) throw new HttpError(404, 'NO_CHILD', 'Barnprofilen hittades inte.');
    // Tabeller som lagrar elevens egna aktiviteter via learner-kolumnerna.
    const learnerTables = ['chat_messages', 'study_sessions', 'study_plans', 'quiz_attempts',
      'exam_attempts', 'progress', 'theory_progress', 'question_attempts', 'question_rewards'];
    // Hela raderingen är en transaktion: antingen försvinner profilen med alla
    // sina aktiviteter, eller så ändras ingenting.
    db.exec('BEGIN IMMEDIATE');
    try {
      // Sessioner som sitter i barnläget avslutas i stället för att släppas
      // tillbaka till föräldern. Den gamla token blir ogiltig direkt, så en
      // kvarglömd flik kan aldrig fortsätta som förälder.
      db.prepare('DELETE FROM sessions WHERE active_child_id = ?').run(child.id);
      for (const table of learnerTables) {
        db.prepare(`DELETE FROM ${table} WHERE learner_kind = 'child' AND learner_id = ?`).run(child.id);
      }
      // Barnets egna belöningar, begäranden och poäng. Andra barns rader och
      // förälderns egna uppgifter rörs inte.
      db.prepare('DELETE FROM child_reward_requests WHERE child_id = ?').run(child.id);
      db.prepare('DELETE FROM child_rewards WHERE child_id = ?').run(child.id);
      db.prepare('DELETE FROM child_points_ledger WHERE child_id = ?').run(child.id);
      db.prepare('DELETE FROM children WHERE id = ? AND parent_user_id = ?').run(child.id, user.id);
      db.exec('COMMIT');
    } catch (caught) {
      const error = asThrown(caught);
      try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
      throw error;
    }
    // Först när raderingen är committad får WAL trunkeras. Datat är då redan
    // borta logiskt; checkpointen tar bort sidorna ur WAL-filen också. Är
    // databasen upptagen skjuts städningen upp utan att raderingen påverkas.
    walCheckpoint('radering av barnprofil');
    return { body: { ok: true } };
  },

  async activeChild(ctx) {
    const user = requireUser(ctx);
    const current = activeChild(ctx);
    const childId = ctx.body.childId ? String(ctx.body.childId) : null;
    // Ett barn får lämna sin profil men inte byta till en syskons profil.
    if (childId && current) {
      throw new HttpError(403, 'CHILD_MODE', 'Byt till vuxens konto för att välja en annan barnprofil.');
    }
    if (childId) {
      const child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?').get(childId, user.id);
      if (!child) throw new HttpError(404, 'NO_CHILD', 'Barnprofilen hittades inte.');
    }
    // Att lämna barnläget ger full tillgång till föräldrakontot. Den som sitter
    // i barnläget måste därför bekräfta med förälderns lösenord, kontrollerat på
    // servern och med spärr mot upprepade gissningar.
    if (!childId && current) {
      const key = `child-exit:user:${user.id}`;
      guardLocked(ctx, key, 'För många försök att lämna barnläget. Vänta {seconds} sekunder och försök igen.');
      const password = typeof ctx.body.password === 'string' ? ctx.body.password : '';
      if (!password) {
        throw new HttpError(400, 'PASSWORD_REQUIRED', 'Bekräfta med förälderns lösenord för att lämna barnläget.');
      }
      if (!(await verifyUserPassword(user.id, password))) {
        recordFailure(key, { limit: 5, windowMs: 15 * 60_000 });
        throw new HttpError(401, 'BAD_PASSWORD', 'Lösenordet stämmer inte.');
      }
      resetLimit(key);
    }
    if (!ctx.token) throw new HttpError(401, 'UNAUTHENTICATED', 'Sessionen hittades inte.');
    // Privilegiekontexten ändras: ny sessionstoken så att den gamla inte kan
    // återanvändas i barnläget (eller tillbaka i vuxenläget).
    const session = rotateSession(ctx.token, user.id, { activeChildId: childId });
    return {
      body: {
        activeChildId: childId,
        child: childId ? (() => {
          const row = db.prepare('SELECT * FROM children WHERE id = ?').get(childId);
          if (!row) return null;
          return { id: row.id, name: row.name, grade: row.grade, points: childPoints(row.id) };
        })() : null,
      },
      cookies: [sessionCookie(session.token, { secure: requestIsHttps(ctx.req) })],
    };
  },

  createChildReward(ctx) {
    const user = requireParentMode(ctx);
    const child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?').get(String(ctx.body.childId ?? ''), user.id);
    if (!child) throw new HttpError(404, 'NO_CHILD', 'Barnprofilen hittades inte.');
    const { name, description, pointsCost } = validateChildReward(ctx.body);
    const id = newId();
    const ts = nowIso();
    db.prepare(`INSERT INTO child_rewards (id, parent_user_id, child_id, name, description, points_cost, active, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`).run(id, user.id, child.id, name, description, pointsCost, ts, ts);
    return { status: 201, body: { reward: { id, childId: child.id, name, description, pointsCost, active: true } } };
  },

  updateChildReward(ctx) {
    const user = requireParentMode(ctx);
    const reward = db.prepare('SELECT * FROM child_rewards WHERE id = ? AND parent_user_id = ?').get(ctx.params.id, user.id);
    if (!reward) throw new HttpError(404, 'NO_REWARD', 'Belöningen hittades inte.');
    const body = validateChildReward({ ...ctx.body, childId: reward.child_id }, reward);
    db.prepare('UPDATE child_rewards SET name = ?, description = ?, points_cost = ?, active = ?, updated_at = ? WHERE id = ?')
      .run(body.name, body.description, body.pointsCost, body.active ? 1 : 0, nowIso(), reward.id);
    return { body: { reward: { id: reward.id, childId: reward.child_id, ...body } } };
  },

  deleteChildReward(ctx) {
    const user = requireParentMode(ctx);
    const reward = db.prepare('SELECT * FROM child_rewards WHERE id = ? AND parent_user_id = ?').get(ctx.params.id, user.id);
    if (!reward) throw new HttpError(404, 'NO_REWARD', 'Belöningen hittades inte.');
    db.prepare('DELETE FROM child_rewards WHERE id = ?').run(reward.id);
    return { body: { ok: true } };
  },

  requestChildReward(ctx) {
    const user = requireUser(ctx);
    const child = activeChild(ctx);
    if (!child) throw new HttpError(403, 'PARENT_ACCOUNT', 'Logga in på en barnprofil för att begära en belöning.');
    const reward = db.prepare('SELECT * FROM child_rewards WHERE id = ? AND child_id = ? AND parent_user_id = ?')
      .get(String(ctx.body.rewardId ?? ''), child.id, user.id);
    if (!reward || !reward.active) throw new HttpError(404, 'NO_REWARD', 'Belöningen finns inte.');
    const points = childPoints(child.id);
    if (points < reward.points_cost) {
      throw new HttpError(400, 'NOT_ENOUGH_POINTS', `Du behöver ${reward.points_cost - points} poäng till för den belöningen.`);
    }
    const pending = db.prepare("SELECT 1 FROM child_reward_requests WHERE child_id = ? AND reward_id = ? AND status = 'pending'").get(child.id, reward.id);
    if (pending) throw new HttpError(409, 'ALREADY_REQUESTED', 'Du har redan en väntande begäran på den belöningen.');
    const id = newId();
    db.prepare(`INSERT INTO child_reward_requests (id, parent_user_id, child_id, reward_id, status, created_at)
      VALUES (?, ?, ?, ?, 'pending', ?)`).run(id, user.id, child.id, reward.id, nowIso());
    return { status: 201, body: { request: { id, childId: child.id, rewardId: reward.id, rewardName: reward.name, status: 'pending' } } };
  },

  decideChildReward(ctx) {
    const user = requireParentMode(ctx);
    const request = db.prepare('SELECT * FROM child_reward_requests WHERE id = ? AND parent_user_id = ?').get(ctx.params.id, user.id);
    if (!request) throw new HttpError(404, 'NO_REQUEST', 'Begäran hittades inte.');
    if (request.status !== 'pending') throw new HttpError(409, 'ALREADY_DECIDED', 'Begäran är redan hanterad.');
    const approve = ctx.body.approve === true;
    if (approve) {
      const reward = db.prepare('SELECT * FROM child_rewards WHERE id = ? AND parent_user_id = ?').get(request.reward_id, user.id);
      if (!reward) throw new HttpError(404, 'NO_REWARD', 'Belöningen finns inte längre.');
      const total = childPoints(request.child_id);
      if (total < reward.points_cost) {
        throw new HttpError(400, 'NOT_ENOUGH_POINTS', 'Barnet har inte tillräckligt med poäng just nu.');
      }
      db.exec('BEGIN');
      try {
        const deducted = db.prepare(`INSERT OR IGNORE INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)`)
          .run(newId(), request.child_id, -reward.points_cost, 'Inlöst belöning', reward.name, `reward:${request.id}`, nowIso());
        if (!deducted.changes) throw new HttpError(409, 'ALREADY_DECIDED', 'Begäran är redan hanterad.');
        db.prepare("UPDATE child_reward_requests SET status = 'approved', points_spent = ?, decided_at = ? WHERE id = ?")
          .run(reward.points_cost, nowIso(), request.id);
        db.exec('COMMIT');
      } catch (caught) {
        const error = asThrown(caught);
        db.exec('ROLLBACK');
        throw error;
      }
    } else {
      db.prepare("UPDATE child_reward_requests SET status = 'rejected', decided_at = ? WHERE id = ?").run(nowIso(), request.id);
    }
    return { body: { ok: true, status: approve ? 'approved' : 'rejected', balance: childPoints(request.child_id) } };
  },

  adminOrders(ctx) {
    requireAdmin(ctx);
    return { body: { orders: allOrders(100), paymentsConfigured: paymentsConfigured() } };
  },

  markOrderPaidHandler(ctx) {
    const admin = requireAdmin(ctx);
    // H3.7.26: admin får inte registrera en betalning manuellt när
    // betalningarna är avstängda. Annars vore den vägen en bakväg till Premium
    // som kringgår checkout, webhook och confirm. Behörigheten prövas först, så
    // en obehörig får fortfarande 401/403.
    if (!paymentsEnabled()) {
      throw new HttpError(
        503,
        'PAYMENTS_DISABLED',
        'Betalningar är avstängda. Ingen betalning kan registreras och ingen Premium aktiveras.',
      );
    }
    // H3.6.8 (A2): samma skyddsnivå som de andra adminåtgärderna på ordrar.
    // Gränsen är generös och påverkar inte en normal arbetsdag.
    enforceAttempt(ctx, `admin:order-paid:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    try {
      const result = markOrderPaid(ctx.params.id, {
        note: String(ctx.body.note ?? '').slice(0, 200) || 'Betalning bekräftad av administratör',
        adminActorId: admin.id,
      });
      drainOutbox();
      return { body: { order: result.order, already: result.already } };
    } catch (caught) {
      const error = asThrown(caught);
      if (error.code === 'ORDER_NOT_FOUND') throw new HttpError(404, 'NO_ORDER', 'Ordern hittades inte.');
      throw error;
    }
  },

  adminCancelOrder(ctx) {
    requireAdmin(ctx);
    const order = cancelOrder(ctx.params.id);
    if (!order) throw new HttpError(404, 'NO_ORDER', 'Ordern hittades inte.');
    return { body: { order } };
  },

  /**
   * H3.6: ändrar Premium för exakt den period som hör till en order. Används
   * när Stripe inte kan nås eller när en avvikelse saknar egen periodkoppling.
   * Åtgärden rör aldrig betalningen, återbetalningen eller Stripes data – bara
   * appens åtkomst – och sparas append-only i payment_admin_actions.
   */
  adminOrderPremium(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:order-premium:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const order = orderById(ctx.params.id);
    if (!order) throw new HttpError(404, 'NO_ORDER', 'Ordern hittades inte.');
    const requested = ctx.body.subscriptionId ? String(ctx.body.subscriptionId) : null;
    const action = String(ctx.body.action ?? '').trim().toLowerCase();
    if (!['revoke', 'pause', 'resume'].includes(action)) {
      throw new HttpError(400, 'BAD_ACTION', 'Ange revoke, pause eller resume.');
    }
    const reason = String(ctx.body.reason ?? '').trim().slice(0, 300);
    if (!reason) throw new HttpError(400, 'REASON_REQUIRED', 'Ange varför Premium ändras.');
    const target = { revoke: 'revoked', pause: 'paused', resume: 'active' }[action];
    const allowedFrom = { revoke: ['active', 'paused'], pause: ['active'], resume: ['paused'] }[action];
    let premium;
    let confirmed;
    let blocked = false;
    // H3.6.2: perioden läses om inuti transaktionen. BEGIN IMMEDIATE gör att
    // två samtidiga adminåtgärder körs efter varandra, så den andra ser den
    // första åtgärdens status i stället för ett värde som lästes före den.
    // Granskningsraden skrivs bara när statusen faktiskt ändras, och
    // from_status kommer från raden som lästes i transaktionen.
    withTransaction(() => {
      const current = subscriptionForOrder(order.id);
      if (!current) {
        throw new HttpError(409, 'NO_SUBSCRIPTION', 'Ordern har ingen period att ändra.');
      }
      if (requested && requested !== current.id) {
        throw new HttpError(409, 'SUBSCRIPTION_MISMATCH', 'Perioden hör inte till ordern.');
      }
      confirmed = current;
      if (current.status === target) {
        // Idempotent: samma åtgärd en gång till ger samma svar, ingen ny rad och
        // ingen ny utgående händelse.
        premium = { action, already: true, status: current.status };
        return;
      }
      if (!allowedFrom.includes(current.status)) {
        throw new HttpError(409, 'INVALID_TRANSITION',
          `Perioden är ${current.status} och kan inte ändras till ${target}.`);
      }
      const note = `Premium ${target}: ${reason}`.slice(0, 300);
      const updated = action === 'revoke' ? revokeSubscription(String(current.id), note)
        : action === 'pause' ? pauseSubscription(String(current.id), note)
        : resumeSubscription(String(current.id), note);
      blocked = updated?.resumeBlocked === 'EXPIRED';
      // Radens verkliga status efter åtgärden, inte det efterfrågade målet.
      const actualStatus = updated?.status ?? current.status;
      const auditReason = blocked
        ? `${reason} Avvisad: perioden har gått ut.`.slice(0, 300)
        : reason;
      // En avvisad återupptagning lämnar perioden pausad: den sparas som en
      // avvisningsrad (från = till), aldrig som en övergång. En riktig
      // övergång kräver att statusen faktiskt ändrades.
      if (blocked || actualStatus !== current.status) {
        db.prepare(`INSERT INTO payment_admin_actions
          (id, order_id, subscription_id, incident_event_id, action, from_status, to_status, reason, actor_user_id, created_at)
          VALUES (?, ?, ?, NULL, ?, ?, ?, ?, ?, ?)`).run(
          newId(), order.id, current.id,
          blocked ? 'premium-resume-rejected' : `premium-${action}`,
          current.status, actualStatus, auditReason, admin.id, nowIso(),
        );
      }
      premium = { action, already: false, status: actualStatus };
    });
    if (blocked) {
      throw new HttpError(409, 'SUBSCRIPTION_EXPIRED',
        'Perioden har gått ut och kan inte återupptas. Skapa en ny period i stället.');
    }
    if (!premium.already) drainOutbox();
    return {
      body: {
        order: { id: order.id, reference: order.reference },
        subscription: { id: confirmed.id, status: premium.status },
        premium,
      },
    };
  },

  /**
   * H3.6: bevis som ännu inte hör till en order, med könstatus. Bara belopp,
   * tider, orsaker och orderreferenser – aldrig e-post, kortdata eller rå
   * payload.
   */
  adminPaymentEvidence(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:evidence:list:${admin.id}`, {
      limit: 120, windowMs: 15 * 60_000,
      message: 'För många förfrågningar. Vänta {seconds} sekunder och försök igen.',
    });
    const rawLimit = Number(ctx.query.get('limit') ?? 20);
    const rawOffset = Number(ctx.query.get('offset') ?? 0);
    const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, Math.floor(rawLimit))) : 20;
    const offset = Number.isFinite(rawOffset) ? Math.min(10_000, Math.max(0, Math.floor(rawOffset))) : 0;
    return {
      body: {
        ...paymentEvidenceList({ limit, offset }),
        reconciliation: { ...reconciliationSummary(), enabled: reconciliationEnabled() },
        paymentsConfigured: paymentsConfigured(),
      },
    };
  },

  /** Kör en begränsad mutabakatomgång manuellt. Kräver Stripe-nyckel. */
  async adminRunReconciliation(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:reconciliation:run:${admin.id}`, {
      limit: 10, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    if (!paymentsConfigured()) {
      throw new HttpError(503, 'PAYMENTS_NOT_CONFIGURED', 'Stripe är inte konfigurerat i den här installationen.');
    }
    const rawLimit = Number(ctx.body.limit ?? 20);
    const limit = Number.isFinite(rawLimit) ? Math.min(20, Math.max(1, Math.floor(rawLimit))) : 20;
    const summary = await runReconciliationTick({ limit, actorUserId: admin.id });
    return {
      body: {
        reconciliation: summary,
        status: { ...reconciliationSummary(), enabled: reconciliationEnabled() },
      },
    };
  },

  // -------------------------------------------------- betalningsavvikelser

  adminStripeIncidents(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:incidents:list:${admin.id}`, {
      limit: 120, windowMs: 15 * 60_000,
      message: 'För många förfrågningar. Vänta {seconds} sekunder och försök igen.',
    });
    const status = String(ctx.query.get('status') ?? 'open').trim().toLowerCase();
    if (!['open', 'reviewed', 'resolved', 'all'].includes(status)) {
      throw new HttpError(400, 'BAD_STATUS', 'Ange open, reviewed, resolved eller all.');
    }
    // Sidstorleken är begränsad så att ett enda anrop aldrig kan läsa hela
    // tabellen, och offset kan inte bli oändligt stort.
    const rawLimit = Number(ctx.query.get('limit') ?? 20);
    const rawOffset = Number(ctx.query.get('offset') ?? 0);
    const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, Math.floor(rawLimit))) : 20;
    const requestedOffset = Number.isFinite(rawOffset) ? Math.min(10_000, Math.max(0, Math.floor(rawOffset))) : 0;
    const where = status === 'all' ? '' : 'WHERE status = ?';
    const params = status === 'all' ? [] : [status];
    const total = db.prepare(`SELECT COUNT(*) AS n FROM stripe_incidents ${where}`).get(...params)?.n ?? 0;
    // Om listan krympt (t.ex. efter att sista posten på sidan lösts) flyttas
    // offset tillbaka till sista giltiga sida i stället för att visa en tom
    // sida med felaktig räknare.
    const offset = requestedOffset >= total
      ? Math.max(0, Math.floor(Math.max(0, total - 1) / limit) * limit)
      : requestedOffset;
    const rows = db.prepare(`SELECT * FROM stripe_incidents ${where}
      ORDER BY received_at DESC, event_id DESC LIMIT ? OFFSET ?`).all(...params, limit, offset);
    return {
      body: {
        incidents: rows.map(incidentSummary),
        total,
        limit,
        offset,
        hasMore: offset + rows.length < total,
        statuses: ['open', 'reviewed', 'resolved'],
      },
    };
  },

  adminStripeIncident(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:incidents:detail:${admin.id}`, {
      limit: 240, windowMs: 15 * 60_000,
      message: 'För många förfrågningar. Vänta {seconds} sekunder och försök igen.',
    });
    const row = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(ctx.params.eventId);
    if (!row) throw new HttpError(404, 'NO_INCIDENT', 'Avvikelsen hittades inte.');
    return { body: { incident: incidentDetail(row), history: incidentHistory(row.event_id) } };
  },

  adminResolveIncident(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:incidents:resolve:${admin.id}`, {
      limit: 60, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const row = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(ctx.params.eventId);
    if (!row) throw new HttpError(404, 'NO_INCIDENT', 'Avvikelsen hittades inte.');
    const status = String(ctx.body.status ?? '').trim().toLowerCase();
    if (!['open', 'reviewed', 'resolved'].includes(status)) {
      throw new HttpError(400, 'BAD_STATUS', 'Ange open, reviewed eller resolved.');
    }
    const note = String(ctx.body.note ?? '').trim().slice(0, 300);
    if (!note) throw new HttpError(400, 'NOTE_REQUIRED', 'Skriv en kort anteckning om åtgärden.');
    const ts = nowIso();
    // Statusen och granskningsraden skrivs i samma transaktion. Posten raderas
    // aldrig: historiken är spåret bakåt även när anteckningen ändras.
    withTransaction(() => {
      db.prepare(`UPDATE stripe_incidents SET status = ?, resolution_note = ?, resolved_by = ?, resolved_at = ?
        WHERE event_id = ?`).run(status, note, admin.id, status === 'resolved' ? ts : null, row.event_id);
      db.prepare(`INSERT INTO stripe_incident_events
        (id, event_id, action, from_status, to_status, note, actor_user_id, created_at)
        VALUES (?, ?, 'review', ?, ?, ?, ?, ?)`)
        .run(newId(), row.event_id, row.status ?? 'open', status, note, admin.id, ts);
    });
    const updated = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(row.event_id);
    return { body: { incident: incidentDetail(updated), history: incidentHistory(row.event_id) } };
  },

  /**
   * Rätta appens Premium för en period som hör till en avvikelse. Åtgärden
   * ändrar aldrig betalningen hos Stripe, gör ingen återbetalning och stänger
   * inte ärendet: ett ärende som kräver en ekonomisk bedömning ligger kvar som
   * öppet. Bara en faktisk statusövergång skriver en ny granskningsrad.
   */
  async adminIncidentPremium(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:incidents:premium:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const row = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(ctx.params.eventId);
    if (!row) throw new HttpError(404, 'NO_INCIDENT', 'Avvikelsen hittades inte.');
    const action = String(ctx.body.action ?? '').trim().toLowerCase();
    if (!['revoke', 'pause', 'resume'].includes(action)) {
      throw new HttpError(400, 'BAD_ACTION', 'Ange revoke, pause eller resume.');
    }
    const reason = String(ctx.body.reason ?? '').trim().slice(0, 300);
    if (!reason) throw new HttpError(400, 'REASON_REQUIRED', 'Ange varför Premium ändras.');
    const subscription = row.order_id ? subscriptionForOrder(row.order_id) : null;
    if (!subscription) {
      throw new HttpError(409, 'NO_SUBSCRIPTION', 'Avvikelsen har ingen period att ändra.');
    }
    // En klient får inte peka ut en annan period än den som hör till ärendet.
    const requested = ctx.body.subscriptionId ? String(ctx.body.subscriptionId) : null;
    if (requested && requested !== subscription.id) {
      throw new HttpError(409, 'SUBSCRIPTION_MISMATCH', 'Perioden hör inte till avvikelsen.');
    }
    const target = { revoke: 'revoked', pause: 'paused', resume: 'active' }[action];
    const allowedFrom = { revoke: ['active', 'paused'], pause: ['active'], resume: ['paused'] }[action];
    let premium;
    if (subscription.status === target) {
      // Idempotent: samma åtgärd en gång till ger samma svar, ingen ny rad och
      // ingen ny utgående händelse.
      premium = { action, already: true, status: subscription.status };
    } else if (!allowedFrom.includes(subscription.status)) {
      // T.ex. resume av en återkallad period: Premium får aldrig återuppstå här.
      throw new HttpError(409, 'INVALID_TRANSITION',
        `Perioden är ${subscription.status} och kan inte ändras till ${target}.`);
    } else {
      const note = `Premium ${target}: ${reason} [${row.event_id}]`.slice(0, 300);
      let updated;
      let blocked = false;
      // Statusen, granskningsraden och den utgående händelsen skrivs i samma
      // transaktion. Händelsen skickas först efter commit. En resume av en
      // period som redan gått ut ändrar ingen status och köar ingen händelse;
      // avvisningen sparas ändå i historiken med det faktiska utfallet.
      withTransaction(() => {
        updated = action === 'revoke' ? revokeSubscription(String(subscription.id), note)
          : action === 'pause' ? pauseSubscription(String(subscription.id), note)
          : resumeSubscription(String(subscription.id), note);
        blocked = updated?.resumeBlocked === 'EXPIRED';
        const actualStatus = blocked ? (updated?.status ?? subscription.status) : (updated?.status ?? target);
        const auditNote = blocked
          ? `${note} Avvisad: perioden har gått ut.`.slice(0, 300)
          : note;
        db.prepare(`INSERT INTO stripe_incident_events
          (id, event_id, action, from_status, to_status, note, actor_user_id, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
          newId(), row.event_id, blocked ? 'premium-resume-rejected' : `premium-${action}`,
          subscription.status, actualStatus, auditNote, admin.id, nowIso(),
        );
      });
      if (blocked) {
        throw new HttpError(409, 'SUBSCRIPTION_EXPIRED',
          'Perioden har gått ut och kan inte återupptas. Skapa en ny period i stället.');
      }
      premium = { action, already: false, status: updated?.status ?? target };
      drainOutbox();
    }
    const current = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(row.event_id);
    return { body: { incident: incidentDetail(current), history: incidentHistory(row.event_id), premium } };
  },

  /**
   * Kopplar en avvikelse till en order. Kopplingen ändrar aldrig Premium och
   * stänger aldrig ärendet – den bara dokumenterar vilken order bevisen hör
   * till, så att en omkörning kan göras utan att någon rör databasen för hand.
   *
   * Skydden: ordern måste finnas och ha ett konto; charge-id och betalnings-id
   * får inte motsäga avvikelsens sparade bevis; ett charge-id som hör till flera
   * ordrar avvisas; och en betalning som redan hör till en annan order avvisas.
   * Saknar ordern helt sparat charge-/betalnings-id krävs en uttrycklig
   * bekräftelse, och åtgärden loggas alltid med administratörens id.
   */
  async adminLinkIncident(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:incidents:link:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const row = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(ctx.params.eventId);
    if (!row) throw new HttpError(404, 'NO_INCIDENT', 'Avvikelsen hittades inte.');
    if (row.resolved_at) {
      throw new HttpError(409, 'INCIDENT_RESOLVED', 'Avvikelsen är redan löst. Återöppna den innan den kopplas.');
    }
    const orderId = String(ctx.body.orderId ?? '').trim();
    if (!orderId) throw new HttpError(400, 'ORDER_REQUIRED', 'Ange vilken order avvikelsen hör till.');
    const order = orderById(orderId);
    if (!order) throw new HttpError(404, 'NO_ORDER', 'Ordern hittades inte.');
    if (!order.user_id) {
      throw new HttpError(409, 'ORDER_WITHOUT_USER', 'Ordern saknar konto och kan inte kopplas till en avvikelse.');
    }

    const evidence = incidentPaymentEvidence(row.event_id, { sessionId: row.session_id });
    const requestedCharge = ctx.body.chargeId ? String(ctx.body.chargeId).trim() : null;
    const requestedIntent = ctx.body.paymentIntent ? String(ctx.body.paymentIntent).trim() : null;
    // H3.5: bara sparade uppgifter är bevis. Det klienten skickar används för
    // att kontrollera mot beviset – aldrig som bevis i sig och aldrig för att
    // göra en koppling "verifierad".
    const storedCharge = evidence.chargeId ?? null;
    const storedIntent = evidence.paymentIntent
      ?? (typeof row.payment_reference === 'string' ? row.payment_reference : null);
    let chargeId = storedCharge ?? requestedCharge ?? null;
    let paymentIntent = storedIntent;
    if (!chargeId && !paymentIntent) {
      throw new HttpError(409, 'UNVERIFIED_LINK',
        'Avvikelsen saknar sparat charge-id och betalnings-id. Ett id som bara skickas i anropet räknas inte som bevis.');
    }
    if (storedCharge && requestedCharge && storedCharge !== requestedCharge) {
      throw new HttpError(409, 'CHARGE_MISMATCH', 'Charge-id:t stämmer inte med avvikelsens sparade uppgifter.');
    }
    if (storedIntent && requestedIntent && storedIntent !== requestedIntent) {
      throw new HttpError(409, 'PAYMENT_MISMATCH', 'Betalnings-id:t stämmer inte med avvikelsens sparade uppgifter.');
    }

    if (chargeId) {
      const candidates = db.prepare('SELECT id FROM payment_orders WHERE charge_id = ?').all(chargeId);
      if (candidates.length > 1) {
        throw new HttpError(409, 'AMBIGUOUS_CHARGE',
          'Charge-id:t hör till flera ordrar. Kopplingen kan inte avgöras automatiskt.');
      }
      if (candidates.length === 1 && candidates[0].id !== order.id) {
        throw new HttpError(409, 'CHARGE_ORDER_MISMATCH', 'Charge-id:t hör till en annan order.');
      }
      if (order.charge_id && order.charge_id !== chargeId) {
        throw new HttpError(409, 'CHARGE_ORDER_MISMATCH', 'Ordern har ett annat charge-id.');
      }
    }
    if (paymentIntent) {
      if (order.payment_intent && order.payment_intent !== paymentIntent) {
        throw new HttpError(409, 'PAYMENT_MISMATCH', 'Ordern har ett annat betalnings-id.');
      }
      const owner = orderByPaymentIntent(paymentIntent);
      if (owner && owner.id !== order.id) {
        throw new HttpError(409, 'PAYMENT_MISMATCH', 'Betalningen hör till en annan order.');
      }
    }

    // Stripe är källan till sanningen för charge-id:t. Svaret får aldrig gissa:
    // en annan betalning än den sparade avvisas.
    if (chargeId) {
      const verified = await lookupChargePaymentIntent(chargeId);
      if (verified.ok) {
        if (paymentIntent && verified.paymentIntent !== paymentIntent) {
          throw new HttpError(409, 'PAYMENT_MISMATCH', 'Stripe kopplar charge-id:t till en annan betalning.');
        }
        paymentIntent = verified.paymentIntent;
        const owner = orderByPaymentIntent(paymentIntent);
        if (owner && owner.id !== order.id) {
          throw new HttpError(409, 'PAYMENT_MISMATCH', 'Stripe kopplar betalningen till en annan order.');
        }
      } else if (!paymentIntent) {
        // H3.5: går charge-id:t inte att verifiera mot Stripe finns ingen
        // teknisk bekräftelse alls. Då får ingen koppling skrivas – inte ens
        // med confirm – eftersom den skulle kunna binda en annan kunds
        // återbetalning till ordern. Avvikelsen ligger kvar för uppföljning.
        noteIncidentAction({
          eventId: row.event_id, action: 'link-rejected', fromStatus: row.status ?? 'open',
          toStatus: row.status ?? 'open', actorUserId: admin.id,
          note: `Charge-id:t kunde inte verifieras (${lookupIncidentReason(verified)}).`,
        });
        throw new HttpError(verified.retryable ? 503 : 409, 'UNVERIFIED_LINK',
          'Charge-id:t kunde inte verifieras mot Stripe. Kopplingen sparades inte.');
      }
    }
    // Ett betalnings-id som bara finns i anropet får aldrig motsäga det som
    // Stripe eller den sparade posten visar.
    if (requestedIntent && paymentIntent && requestedIntent !== paymentIntent) {
      throw new HttpError(409, 'PAYMENT_MISMATCH',
        'Betalnings-id:t i anropet stämmer inte med det verifierade betalnings-id:t.');
    }

    // Utan ett sparat charge-/betalnings-id på ordern finns ingen teknisk
    // bekräftelse av kopplingen. Då krävs ett uttryckligt medgivande, och
    // åtgärden sparas i historiken med administratörens id.
    // Bara ett sparat bevis som styrks av ordern (eller av Stripe) får kallas
    // verifierat. Annars krävs ett uttryckligt medgivande, och historiken
    // skiljer "verifierad" från "manuellt bekräftad".
    const hasStoredEvidence = Boolean(storedCharge || storedIntent);
    const evidenceMatchesOrder = Boolean(hasStoredEvidence && (
      (paymentIntent && order.payment_intent === paymentIntent)
      || (chargeId && order.charge_id === chargeId)
    ));
    if (!evidenceMatchesOrder && ctx.body.confirm !== true) {
      throw new HttpError(409, 'LINK_CONFIRMATION_REQUIRED',
        'Ordern saknar ett sparat charge-/betalnings-id som styrker kopplingen. Skicka confirm: true för att koppla manuellt.');
    }

    withTransaction(() => {
      db.prepare('UPDATE stripe_incidents SET order_id = ? WHERE event_id = ?').run(order.id, row.event_id);
      if (row.event_id) {
        db.prepare(`UPDATE payment_refunds SET order_id = ?,
            payment_intent = COALESCE(payment_intent, ?) WHERE event_id = ?`)
          .run(order.id, paymentIntent, row.event_id);
      }
      if (row.session_id) {
        db.prepare(`UPDATE payment_disputes SET order_id = ?,
            payment_intent = COALESCE(payment_intent, ?) WHERE dispute_id = ?`)
          .run(order.id, paymentIntent, row.session_id);
      }
      // Övriga rader för samma betalning hör till samma order. Bara rader som
      // saknar order binds; en rad som redan hör till en annan order rörs inte.
      if (paymentIntent) {
        linkRefundsToOrder(paymentIntent, order.id);
        linkDisputesToOrder(paymentIntent, order.id);
      }
      // Historiken namnger orderns mänskliga referens och om kopplingen var
      // tekniskt verifierad. Inga Stripe-id:n skrivs i svaret; de finns redan i
      // avvikelsens egna kolumner och i Stripe.
      noteIncidentAction({
        eventId: row.event_id, action: 'link', fromStatus: row.status ?? 'open',
        toStatus: row.status ?? 'open', actorUserId: admin.id,
        note: `Kopplad till order ${order.reference}${evidenceMatchesOrder ? ' (verifierad)' : ' (manuellt bekräftad)'}.`,
      });
      // H3.6: adminflödet tar över beviset. Kön får inte tillämpa det på egen
      // hand efter en manuell koppling.
      completeReconciliationForEvidence(row.event_id, row.session_id);
    });
    const current = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(row.event_id);
    return {
      body: {
        incident: incidentDetail(current),
        history: incidentHistory(row.event_id),
        link: { orderReference: order.reference, verified: evidenceMatchesOrder },
      },
    };
  },

  /**
   * Kör om en avvikelse mot den order den är kopplad till.
   *
   * Bevisen verifieras först mot Stripe (charge-id → betalnings-id). Först
   * därefter tillämpas återbetalningen/tvisten i en transaktion, och Premium
   * återkallas/pausas/återupptas genom samma funktioner som webhooken använder
   * – inklusive outbox-raden. Avvikelsen stängs först när åtgärden lyckats.
   * Upprepade omkörningar är idempotenta: lägena är monotona och en redan gjord
   * statusövergång köar ingen ny händelse.
   */
  async adminReprocessIncident(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:incidents:reprocess:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const row = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(ctx.params.eventId);
    if (!row) throw new HttpError(404, 'NO_INCIDENT', 'Avvikelsen hittades inte.');
    if (!row.order_id) {
      throw new HttpError(409, 'NO_ORDER_LINKED', 'Koppla avvikelsen till en order innan den körs om.');
    }
    const order = orderById(row.order_id);
    if (!order) {
      throw new HttpError(409, 'ORDER_MISSING', 'Ordern som avvikelsen är kopplad till finns inte längre.');
    }
    const evidence = incidentPaymentEvidence(row.event_id, { sessionId: row.session_id });
    if (!evidence.refund && !evidence.dispute) {
      throw new HttpError(409, 'NO_EVIDENCE', 'Det finns ingen sparad återbetalning eller tvist att köra om.');
    }
    // Id:n är TEXT i schemat. Normaliseringen tar bort SQLite-unionen från
    // typen utan att ändra värdet.
    const chargeId = evidence.chargeId != null
      ? String(evidence.chargeId)
      : (order.charge_id != null ? String(order.charge_id) : null);
    let paymentIntent = evidence.paymentIntent != null
      ? String(evidence.paymentIntent)
      : (order.payment_intent != null ? String(order.payment_intent) : null);
    /** @type {Awaited<ReturnType<typeof lookupChargePaymentIntent>>} */
    let verified = { ok: false, kind: 'no_charge', retryable: false };
    if (chargeId) {
      verified = await lookupChargePaymentIntent(chargeId);
      if (verified.ok) {
        if (order.payment_intent && order.payment_intent !== verified.paymentIntent) {
          noteIncidentAction({
            eventId: row.event_id, action: 'reprocess-rejected', fromStatus: row.status ?? 'open',
            toStatus: row.status ?? 'open', actorUserId: admin.id,
            note: 'Charge-id:t hör till en annan betalning än orderns.',
          });
          throw new HttpError(409, 'PAYMENT_MISMATCH',
            'Charge-id:t hör till en annan betalning än orderns. Ingen åtgärd gjordes.');
        }
        paymentIntent = verified.paymentIntent;
      }
    }
    // En omkörning får bara ske mot färsk, verifierad Stripe-data. Till
    // skillnad från länken (som bara dokumenterar en relation) ändrar
    // omkörningen Premium, och då räcker inte sparade uppgifter som inte går
    // att bekräfta just nu.
    if ((chargeId && !verified.ok) || (!chargeId && !paymentIntent)) {
      noteIncidentAction({
        eventId: row.event_id, action: 'reprocess-failed', fromStatus: row.status ?? 'open',
        toStatus: row.status ?? 'open', actorUserId: admin.id,
        note: `Stripe-verifieringen misslyckades (${lookupIncidentReason(verified)}).`,
      });
      throw new HttpError(verified.retryable ? 503 : 409, 'STRIPE_UNAVAILABLE',
        'Stripe-verifieringen misslyckades. Avvikelsen ligger kvar som öppen.');
    }

    const result = applyChargeEvidenceToOrder(String(order.id), {
      paymentIntent, chargeId,
      eventId: row.event_id == null ? null : String(row.event_id),
      disputeId: row.session_id == null ? null : String(row.session_id),
    });
    if (!result.ok) {
      noteIncidentAction({
        eventId: row.event_id, action: 'reprocess-failed', fromStatus: row.status ?? 'open',
        toStatus: row.status ?? 'open', actorUserId: admin.id,
        note: 'Omkörningen kunde inte genomföras.',
      });
      throw new HttpError(409, 'REPROCESS_FAILED',
        'Omkörningen kunde inte genomföras. Avvikelsen ligger kvar som öppen.');
    }
    const applied = [...result.actions, result.applied].filter(Boolean).join(', ').slice(0, 160);
    withTransaction(() => {
      noteIncidentAction({
        eventId: row.event_id, action: 'reprocess', fromStatus: row.status ?? 'open',
        toStatus: 'resolved', actorUserId: admin.id,
        note: `Omkörd mot order ${order.reference}: ${applied}.`,
      });
      resolveStripeIncident(row.event_id,
        `Löst efter manuell omkörning mot order ${order.reference}.`);
      completeReconciliationForEvidence(row.event_id, row.session_id);
    });
    drainOutbox();
    const current = db.prepare('SELECT * FROM stripe_incidents WHERE event_id = ?').get(row.event_id);
    return {
      body: {
        incident: incidentDetail(current),
        history: incidentHistory(row.event_id),
        reprocess: {
          actions: result.actions,
          applied: result.applied,
          orderPaid: result.orderPaid,
          hasSubscription: result.hasSubscription,
        },
      },
    };
  },

  /**
   * Operatörslista för webhook-outboxen. Bara admin, och bara leveransmetadata:
   * ingen payload, inget användar-id och inga betalningsuppgifter.
   */
  adminOutbox(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:outbox:list:${admin.id}`, {
      limit: 240, windowMs: 15 * 60_000,
      message: 'För många förfrågningar. Vänta {seconds} sekunder och försök igen.',
    });
    const cursor = ctx.query.get('cursor');
    if (cursor !== null && !/^\d+$/.test(cursor)) {
      throw new HttpError(400, 'BAD_CURSOR', 'Cursor måste vara ett positivt heltal.');
    }
    const limit = Number(ctx.query.get('limit') ?? 50);
    if (!Number.isInteger(limit) || limit < 1) {
      throw new HttpError(400, 'BAD_LIMIT', 'Limit måste vara ett positivt heltal.');
    }
    const page = outboxOperatorRows({ limit, beforeSeq: cursor });
    return {
      body: {
        events: page.events,
        nextCursor: page.nextCursor,
        pending: pendingOutboxRows(),
        deadLetters: deadLetterOutboxRows(),
      },
    };
  },

  /** Köar om en dead-letter-rad manuellt. Redan levererade rader rörs inte. */
  adminRetryOutbox(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:outbox:retry:${admin.id}`, {
      limit: 60, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const result = retryOutboxRow(String(ctx.params.id ?? ''), admin.id);
    if (!result.ok) {
      if (result.reason === 'NOT_FOUND') {
        throw new HttpError(404, 'NO_OUTBOX_EVENT', 'Händelsen hittades inte i outboxen.');
      }
      if (result.reason === 'DISCARDED') {
        throw new HttpError(409, 'DISCARDED', 'Händelsen är kastad och kan inte köas om.');
      }
      // En gammal händelse får inte återställa ett läge som redan ersatts.
      return {
        status: 409,
        body: {
          error: {
            code: result.reason,
            message: result.reason === 'NEWER_EVENT_DELIVERED'
              ? 'En nyare händelse för samma period har redan levererats. Att köa om den här skulle återställa ett inaktuellt läge.'
              : 'Händelsen beskriver ett läge som inte längre gäller för perioden. Köa inte om den; använd periodens aktuella status i stället.',
          },
          currentStatus: result.currentStatus ?? null,
          eventStatus: result.eventStatus ?? null,
          newerEventType: result.newerEventType ?? null,
        },
      };
    }
    if (!result.alreadySent) drainOutbox();
    return {
      status: result.alreadySent ? 200 : 202,
      body: { retried: !result.alreadySent, alreadySent: Boolean(result.alreadySent) },
    };
  },

  /**
   * H3.7.02: kastar en dead-letter-rad så att samma periods senare händelser
   * kan levereras. Åtgärden är alltid manuell, kräver adminroll och skrivs i
   * webhook_outbox_retries med resultatet "discarded". Raden raderas aldrig och
   * skickas aldrig: discarded_at sätter den utanför både kö och ordningsspärr.
   * En redan levererad eller icke-dead rad avvisas.
   */
  adminDiscardOutbox(ctx) {
    const admin = requireAdmin(ctx);
    enforceAttempt(ctx, `admin:outbox:discard:${admin.id}`, {
      limit: 60, windowMs: 15 * 60_000,
      message: 'För många åtgärder. Vänta {seconds} sekunder och försök igen.',
    });
    const reason = typeof ctx.body?.reason === 'string' ? ctx.body.reason : null;
    const result = discardOutboxRow(String(ctx.params.id ?? ''), admin.id, reason);
    if (!result.ok) {
      if (result.reason === 'NOT_FOUND') {
        throw new HttpError(404, 'NO_OUTBOX_EVENT', 'Händelsen hittades inte i outboxen.');
      }
      if (result.reason === 'ALREADY_SENT') {
        throw new HttpError(409, 'ALREADY_SENT', 'Händelsen är redan levererad och kan inte kastas.');
      }
      if (result.reason === 'NOT_DEAD_LETTER') {
        throw new HttpError(409, 'NOT_DEAD_LETTER', 'Bara en dead-letter-rad kan kastas. Köa om raden eller vänta i stället.');
      }
      throw new HttpError(409, result.reason || 'CONFLICT', 'Raden ändrades av en annan process. Läs om listan och försök igen.');
    }
    return {
      status: 202,
      body: { ok: true, discarded: true, alreadyDiscarded: Boolean(result.alreadyDiscarded) },
    };
  },

  adminPremiumCodes(ctx) {
    requireAdmin(ctx);
    // H3.7.29: sidindelning och filter. Ett trasigt eller för stort värde ger
    // ett säkert standardvärde; ett okänt filtervärde avvisas. Allt binds som
    // parametrar i SQL, så ingen query-text kan styras av klienten.
    const page = boundedIntegerParam(ctx.query.get('page'), 1, 10_000);
    const limit = boundedIntegerParam(ctx.query.get('limit'), PREMIUM_CODE_PAGE_SIZE, PREMIUM_CODE_PAGE_MAX);
    const planId = String(ctx.query.get('plan') ?? '').trim() || null;
    if (planId && !planById(planId)) {
      throw new HttpError(400, 'BAD_PLAN_FILTER', 'Välj 1, 3 eller 6 månader, eller alla perioder.');
    }
    const usage = /** @type {'all'|'used'|'unused'} */ (String(ctx.query.get('usage') ?? 'all').trim().toLowerCase());
    if (!['all', 'used', 'unused'].includes(usage)) {
      throw new HttpError(400, 'BAD_USAGE_FILTER', 'Välj alla, använda eller oanvända koder.');
    }
    const state = /** @type {'all'|'active'|'revoked'} */ (String(ctx.query.get('state') ?? 'all').trim().toLowerCase());
    if (!['all', 'active', 'revoked'].includes(state)) {
      throw new HttpError(400, 'BAD_STATE_FILTER', 'Välj alla, aktiva eller spärrade koder.');
    }
    const from = premiumCodeDateBound(ctx.query.get('from'), false);
    const to = premiumCodeDateBound(ctx.query.get('to'), true);
    if (from && to && from > to) {
      throw new HttpError(400, 'BAD_DATE_RANGE', 'Från-datumet måste vara före eller samma dag som till-datumet.');
    }
    // H3.6.98: klartexten finns inte längre i databasen och returneras aldrig
    // här. codeId är en kort del av hashen, bara för att skilja raderna åt.
    return {
      body: {
        ...premiumCodeList({ page, limit, planId, usage, state, from, to }),
        paymentsConfigured: paymentsConfigured(),
      },
    };
  },

  createPremiumCodeHandler(ctx) {
    const admin = requireAdmin(ctx);
    // Ett konto kan skapa högst 10 koder per anrop. Taket per administratör
    // hindrar en komprometterad session från att fylla tabellen.
    enforceAttempt(ctx, `premium-codes:create:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många skapade koder. Vänta {seconds} sekunder och försök igen.',
    });
    const plan = planById(String(ctx.body.planId ?? '1m'));
    if (!plan) throw new HttpError(400, 'BAD_PLAN', 'Välj 1, 3 eller 6 månader.');
    const count = Math.min(10, Math.max(1, Number(ctx.body.count) || 1));
    // H3.7.28: koderna och granskningsraden skrivs i samma transaktion.
    const codes = createPremiumCodeBatch(
      plan.id, String(ctx.body.note ?? '').slice(0, 100) || null, count, admin.id,
    );
    return { status: 201, body: { codes, planId: plan.id } };
  },

  revokePremiumCodeHandler(ctx) {
    const admin = requireAdmin(ctx);
    // Samma tak som skapandet: en komprometterad session kan inte spärra
    // hundratals koder i en burst.
    enforceAttempt(ctx, `premium-codes:revoke:${admin.id}`, {
      limit: 30, windowMs: 15 * 60_000,
      message: 'För många spärrade koder. Vänta {seconds} sekunder och försök igen.',
    });
    const result = revokePremiumCode(ctx.params.id, admin.id);
    if (!result.ok) {
      if (result.reason === 'AMBIGUOUS') {
        throw new HttpError(409, 'CODE_AMBIGUOUS', 'Kod-ID:t matchar flera koder. Kontrollera listan och försök igen.');
      }
      throw new HttpError(404, 'CODE_NOT_FOUND', 'Koden hittades inte.');
    }
    // Idempotent: en andra begäran svarar 200 med alreadyRevoked och skriver
    // ingen ny granskningsrad. En redan inlöst kod behåller sin period.
    return {
      body: {
        codeId: result.codeId,
        planId: result.planId,
        revokedAt: result.revokedAt,
        alreadyRevoked: result.alreadyRevoked,
        usedAt: result.usedAt,
      },
    };
  },

  adminOffers(ctx) {
    requireAdmin(ctx);
    return {
      body: {
        offers: db.prepare('SELECT * FROM offers ORDER BY created_at DESC').all().map((o) => ({
          id: o.id, company: o.company, title: o.title, description: o.description, terms: o.terms,
          discount: o.discount, pointsCost: o.points_cost, active: Boolean(o.active),
          isExample: Boolean(o.is_example), validUntil: o.valid_until,
        })),
      },
    };
  },

  createOffer(ctx) {
    requireAdmin(ctx);
    const body = validateOffer(ctx.body);
    const id = newId();
    const ts = nowIso();
    db.prepare(`INSERT INTO offers (id, company, title, description, terms, discount, points_cost, active, is_example, valid_until, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, body.company, body.title, body.description, body.terms, body.discount, body.pointsCost, body.active ? 1 : 0, body.isExample ? 1 : 0, body.validUntil, ts, ts);
    return { status: 201, body: { id } };
  },

  updateOffer(ctx) {
    requireAdmin(ctx);
    const existing = db.prepare('SELECT * FROM offers WHERE id = ?').get(ctx.params.id);
    if (!existing) throw new HttpError(404, 'NO_OFFER', 'Erbjudandet hittades inte.');
    const body = validateOffer(ctx.body, existing);
    db.prepare(`UPDATE offers SET company = ?, title = ?, description = ?, terms = ?, discount = ?, points_cost = ?, active = ?, is_example = ?, valid_until = ?, updated_at = ? WHERE id = ?`)
      .run(body.company, body.title, body.description, body.terms, body.discount, body.pointsCost, body.active ? 1 : 0, body.isExample ? 1 : 0, body.validUntil, nowIso(), ctx.params.id);
    return { body: { ok: true } };
  },

  deleteOffer(ctx) {
    requireAdmin(ctx);
    db.prepare('DELETE FROM offers WHERE id = ?').run(ctx.params.id);
    return { body: { ok: true } };
  },

  // ------------------------------------------------------- partner-marknad
  // Elevens marknad. I barnläget visas ingen partnerdata: barnets belöningar
  // hanteras av en vuxen på Förälder-sidan, precis som de befintliga
  // erbjudandena.
  marketplace(ctx) {
    const user = requireUser(ctx);
    const learner = learnerFor(ctx);
    if (learner.child) {
      return { body: { childMode: true, balance: learnerBalance(learner), partners: [], rewards: [], redemptions: [] } };
    }
    return { body: studentMarketplace(user.id) };
  },

  unlockMarketplaceReward(ctx) {
    const user = requireUser(ctx);
    if (activeChild(ctx)) {
      throw new HttpError(403, 'CHILD_MODE', 'I barnläget används belöningarna på Förälder-sidan. Be en vuxen godkänna inlösen.');
    }
    const result = activateReward(user, ctx.params.id);
    if (!result.alreadyClaimed) {
      emitWebhookEvent(user.id, 'reward.redeemed', {
        user: { id: user.id },
        reward: {
          redemptionId: result.redemption.id,
          partner: result.redemption.partnerName,
          title: result.redemption.rewardTitle,
          pointsSpent: result.redemption.pointsSpent,
        },
      }, { key: `marketplace-redemption-${result.redemption.id}` });
    }
    return { status: result.alreadyClaimed ? 200 : 201, body: result };
  },

  // Behålls för äldre logotyper i databasen och för bakåtkompatibilitet.
  // Uppladdade logotyper nås publikt via /uploads/<filnamn>.
  partnerLogo(ctx) {
    requireUser(ctx);
    const logo = marketplacePartnerLogo(ctx.params.id, STORAGE_DIR);
    if (!logo) throw new HttpError(404, 'NO_LOGO', 'Företaget har ingen logotyp.');
    return {
      raw: true,
      body: logo.data,
      headers: {
        'Content-Type': logo.mime,
        'Content-Length': String(logo.data.length),
        'Cache-Control': 'private, max-age=300',
      },
    };
  },

  adminPartners(ctx) {
    requireAdmin(ctx);
    return { body: { partners: adminPartners(), stats: marketplaceStats() } };
  },

  createPartner(ctx) {
    requireAdmin(ctx);
    return { status: 201, body: { partner: createPartner(ctx.body) } };
  },

  updatePartner(ctx) {
    requireAdmin(ctx);
    return { body: { partner: updatePartner(ctx.params.id, ctx.body) } };
  },

  deletePartner(ctx) {
    requireAdmin(ctx);
    return { body: deletePartner(ctx.params.id, STORAGE_DIR) };
  },

  setPartnerLogo(ctx) {
    requireAdmin(ctx);
    const raw = String(ctx.body.dataUrl ?? '');
    const match = /^data:(image\/(?:png|jpe?g|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/i.exec(raw);
    if (!match) throw new HttpError(415, 'BAD_LOGO_TYPE', 'Välj en PNG-, JPEG-, WebP- eller GIF-bild.');
    const mime = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
    const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
    return { body: setPartnerLogo(ctx.params.id, mime, buffer, STORAGE_DIR) };
  },

  clearPartnerLogo(ctx) {
    requireAdmin(ctx);
    return { body: clearPartnerLogo(ctx.params.id, STORAGE_DIR) };
  },

  adminRewards(ctx) {
    requireAdmin(ctx);
    const partnerId = ctx.query.get('partnerId') || null;
    return { body: { rewards: adminRewards(partnerId) } };
  },

  createReward(ctx) {
    requireAdmin(ctx);
    const partnerId = String(ctx.body.partnerId ?? '');
    if (!partnerId) throw new HttpError(400, 'NO_PARTNER', 'Välj ett företag.');
    return { status: 201, body: { reward: createReward(partnerId, ctx.body) } };
  },

  updateReward(ctx) {
    requireAdmin(ctx);
    return { body: { reward: updateReward(ctx.params.id, ctx.body) } };
  },

  deleteReward(ctx) {
    requireAdmin(ctx);
    return { body: deleteReward(ctx.params.id) };
  },

  adminRewardCodes(ctx) {
    requireAdmin(ctx);
    return {
      body: listCodes({
        rewardId: ctx.query.get('rewardId') || null,
        status: ctx.query.get('status') || null,
        limit: Number(ctx.query.get('limit')) || 100,
        offset: Number(ctx.query.get('offset')) || 0,
      }),
    };
  },

  // Tar emot en lista med koder och/eller innehållet i en CSV-fil. Alla koder
  // läggs till i samma transaktion; dubbletter, även i andra pooler, hoppas
  // över och rapporteras i svaret.
  addRewardCodes(ctx) {
    requireAdmin(ctx);
    const rewardId = String(ctx.body.rewardId ?? '');
    if (!rewardId) throw new HttpError(400, 'NO_REWARD', 'Välj en belöning.');
    const values = [];
    if (Array.isArray(ctx.body.codes)) values.push(...ctx.body.codes);
    if (typeof ctx.body.csv === 'string' && ctx.body.csv.trim()) values.push(...parseCodeCsv(ctx.body.csv));
    if (!values.length) throw new HttpError(400, 'NO_CODES', 'Ange minst en kod.');
    if (values.length > 5000) throw new HttpError(413, 'TOO_MANY_CODES', 'Högst 5 000 koder per uppladdning.');
    return { status: 201, body: addCodes(rewardId, values) };
  },

  setRewardCodeStatus(ctx) {
    requireAdmin(ctx);
    return { body: { code: setCodeStatus(ctx.params.id, String(ctx.body.status ?? '')) } };
  },

  adminRedemptions(ctx) {
    requireAdmin(ctx);
    return {
      body: adminRedemptions({
        partnerId: ctx.query.get('partnerId') || null,
        limit: Number(ctx.query.get('limit')) || 100,
        offset: Number(ctx.query.get('offset')) || 0,
      }),
    };
  },
};

/**
 * @param {Record<string, any>} input
 * @param {SqlRow | null} [existing]
 */
function validateChildReward(input, existing = null) {
  const name = String(input.name ?? existing?.name ?? '').trim().slice(0, 60);
  const description = String(input.description ?? existing?.description ?? '').trim().slice(0, 300);
  const pointsCost = Number(input.pointsCost ?? existing?.points_cost ?? 0);
  if (!name) throw new HttpError(400, 'BAD_NAME', 'Ange belöningens namn.');
  if (!description) throw new HttpError(400, 'BAD_DESCRIPTION', 'Beskriv belöningen kort.');
  if (!Number.isInteger(pointsCost) || pointsCost < 1 || pointsCost > 100_000) {
    throw new HttpError(400, 'BAD_POINTS', 'Poängkostnaden måste vara ett heltal mellan 1 och 100 000.');
  }
  return { name, description, pointsCost, active: input.active ?? Boolean(existing?.active ?? 1) };
}

/** Tolkar AI:ns studieplan och faller tillbaka på den regelbaserade planen. */
function parseStudyPlan(raw, fallback) {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1) return null;
  let data;
  try {
    data = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
  const week = Array.isArray(data.week)
    ? data.week.filter((day) => day && typeof day.day === 'string').slice(0, 7).map((day) => ({
      day: String(day.day).slice(0, 20),
      minutes: Math.min(180, Math.max(10, Number(day.minutes) || fallback.minutesPerDay)),
      focus: String(day.focus ?? '').slice(0, 60),
      area: day.area ? String(day.area).slice(0, 80) : null,
      tasks: Array.isArray(day.tasks) ? day.tasks.slice(0, 4).map((task) => String(task).slice(0, 140)) : [],
    }))
    : [];
  if (!week.length) return null;
  return {
    ...fallback,
    summary: String(data.summary ?? fallback.summary).slice(0, 300),
    goal: String(data.goal ?? fallback.goal).slice(0, 200),
    focus: Array.isArray(data.focus) && data.focus.length
      ? data.focus.filter((item) => item && item.subject).slice(0, 4).map((item) => ({
        subject: String(item.subject).slice(0, 60),
        area: item.area ? String(item.area).slice(0, 80) : null,
        why: String(item.why ?? '').slice(0, 160),
        percent: null,
      }))
      : fallback.focus,
    week,
    nextStep: String(data.nextStep ?? fallback.nextStep).slice(0, 200),
  };
}

/**
 * @param {Record<string, any>} input
 * @param {SqlRow | null} [existing]
 */
function validateOffer(input, existing = null) {
  const company = String(input.company ?? existing?.company ?? '').trim();
  const title = String(input.title ?? existing?.title ?? '').trim();
  const description = String(input.description ?? existing?.description ?? '').trim();
  const terms = String(input.terms ?? existing?.terms ?? '').trim();
  const discount = String(input.discount ?? existing?.discount ?? '').trim();
  const pointsCost = Number(input.pointsCost ?? existing?.points_cost ?? 0);
  if (!company || !title || !description || !terms || !discount) {
    throw new HttpError(400, 'MISSING_FIELDS', 'Företag, titel, beskrivning, villkor och rabatt måste fyllas i.');
  }
  if (!Number.isInteger(pointsCost) || pointsCost < 0 || pointsCost > 1_000_000) {
    throw new HttpError(400, 'BAD_POINTS', 'Poängkravet måste vara ett positivt heltal.');
  }
  const validUntil = input.validUntil ? String(input.validUntil).slice(0, 10) : existing?.valid_until ?? null;
  if (validUntil && !/^\d{4}-\d{2}-\d{2}$/.test(validUntil)) throw new HttpError(400, 'BAD_DATE', 'Datum måste anges som ÅÅÅÅ-MM-DD.');
  return {
    company: company.slice(0, 80),
    title: title.slice(0, 120),
    description: description.slice(0, 400),
    terms: terms.slice(0, 600),
    discount: discount.slice(0, 40),
    pointsCost,
    active: input.active ?? Boolean(existing?.active ?? 1),
    isExample: input.isExample ?? Boolean(existing?.is_example ?? 1),
    validUntil,
  };
}

function parseQuestions(raw) {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1) return null;
  let data;
  try {
    data = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
  if (!Array.isArray(data.questions)) return null;
  const questions = data.questions
    .filter((q) => q && typeof q.prompt === 'string' && Array.isArray(q.options) && q.options.length === 4
      && Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4)
    .slice(0, 5)
    .map((q, i) => ({
      id: `q${i + 1}`,
      prompt: q.prompt.slice(0, 500),
      options: q.options.map((o) => String(o).slice(0, 200)),
      correctIndex: q.correctIndex,
      explanation: String(q.explanation ?? '').slice(0, 600),
    }));
  return questions.length === 5 ? questions : null;
}

// ---------------------------------------------------------------- routing

/**
 * Ruttabellen. Varje rad är [metod, mönster, handler, alternativ?]. Utan den
 * här typen blir arrayen en union av tupler med olika längd, och `pattern`/
 * `opts` får då typen av alla positioner blandade.
 *
 * @type {Array<[string, string, (ctx: any) => any, { public?: boolean, parentOnly?: boolean }?]>}
 */
const ROUTES = [
  ['GET', '/api/health', handlers.health, { public: true }],
  ['GET', '/api/ready', handlers.ready, { public: true }],
  ['GET', '/api/content', handlers.content, { public: true }],
  ['GET', '/api/auth/me', handlers.me, { public: true }],
  ['POST', '/api/auth/register', handlers.register, { public: true }],
  ['POST', '/api/auth/login', handlers.login, { public: true }],
  ['POST', '/api/auth/logout', handlers.logout, { public: true }],
  ['POST', '/api/auth/forgot', handlers.forgotPassword, { public: true }],
  ['POST', '/api/auth/reset', handlers.resetPassword, { public: true }],
  ['POST', '/api/auth/verify', handlers.verifyEmail, { public: true }],
  ['POST', '/api/auth/verify/resend', handlers.resendVerification, { public: true }],
  ['DELETE', '/api/auth/account', handlers.deleteAccount, { parentOnly: true }],
  ['GET', '/api/profile', handlers.profile],
  ['PUT', '/api/profile', handlers.updateProfile, { parentOnly: true }],
  ['GET', '/api/gym/programs', handlers.gymPrograms],
  ['GET', '/api/gym/programs/:code', handlers.gymProgram],
  ['GET', '/api/gym/selection', handlers.gymSelection],
  ['PUT', '/api/gym/selection', handlers.updateGymSelection, { parentOnly: true }],
  ['PUT', '/api/gym/subjects', handlers.gymSubjectChoice, { parentOnly: true }],
  ['PUT', '/api/gym/favorites', handlers.gymFavorite, { parentOnly: true }],
  ['GET', '/api/gym/chapter', handlers.gymChapter],
  ['GET', '/api/gym/quiz', handlers.gymQuiz],
  ['POST', '/api/gym/quiz/submit', handlers.gymQuizSubmit],
  ['GET', '/api/home', handlers.home],
  ['GET', '/api/points', handlers.points],
  ['GET', '/api/study/:subjectId', handlers.study],
  ['GET', '/api/chapters/:subjectId/:chapterId', handlers.chapterDetail],
  ['GET', '/api/audio/material', handlers.audioMaterial],
  ['GET', '/api/study/theory/:subjectId', handlers.theory],
  ['GET', '/api/study/theory/:subjectId/:lessonId', handlers.theoryLesson],
  ['POST', '/api/study/theory/progress', handlers.theoryProgress],
  ['POST', '/api/study/select-area', handlers.selectArea],
  ['POST', '/api/study/session/start', handlers.startSession],
  ['POST', '/api/study/session/complete', handlers.completeSession],
  ['GET', '/api/timer/stats', handlers.timerStats],
  ['POST', '/api/timer/sessions', handlers.saveTimer],
  ['GET', '/api/quiz/standard', handlers.quizStandard],
  ['GET', '/api/quiz/chapter', handlers.chapterQuizOptions],
  ['POST', '/api/quiz/chapter/start', handlers.chapterQuizStart],
  ['POST', '/api/quiz/start', handlers.startQuiz],
  ['POST', '/api/quiz/:id/submit', handlers.submitQuiz],
  ['GET', '/api/quiz/history', handlers.quizHistory],
  ['GET', '/api/rewards', handlers.rewards],
  ['POST', '/api/rewards/redeem', handlers.redeem],
  ['GET', '/api/chat/history', handlers.chatHistory],
  ['POST', '/api/chat', handlers.sendChat],
  // Uppladdat material tillhör förälderns konto. Alla rutter som listar, läser,
  // hämtar, laddar upp, raderar eller skapar frågor kräver föräldraläget, så att
  // ett barn i barnläget inte kommer åt materialet ens via direkta API-anrop.
  ['GET', '/api/uploads', handlers.listUploads, { parentOnly: true }],
  ['POST', '/api/uploads', handlers.uploadMaterial, { parentOnly: true }],
  ['GET', '/api/uploads/:id', handlers.getUpload, { parentOnly: true }],
  ['GET', '/api/uploads/:id/file', handlers.uploadFile, { parentOnly: true }],
  ['DELETE', '/api/uploads/:id', handlers.deleteUpload, { parentOnly: true }],
  ['POST', '/api/uploads/:id/questions', handlers.materialQuestions, { parentOnly: true }],
  ['POST', '/api/uploads/:id/questions/:setId/submit', handlers.submitMaterialQuestions, { parentOnly: true }],
  ['GET', '/api/plans', handlers.plans, { public: true }],
  ['GET', '/api/subscription', handlers.subscription],
  ['POST', '/api/subscription/checkout', handlers.checkout, { parentOnly: true }],
  ['POST', '/api/subscription/confirm', handlers.subscriptionConfirm, { parentOnly: true }],
  ['POST', '/api/subscription/redeem', handlers.redeemCode, { parentOnly: true }],
  ['GET', '/api/subscription/orders', handlers.orders, { parentOnly: true }],
  ['POST', '/api/subscription/orders/:id/cancel', handlers.cancelOrder, { parentOnly: true }],
  ['GET', '/api/admin/orders', handlers.adminOrders, { parentOnly: true }],
  ['POST', '/api/admin/orders/:id/paid', handlers.markOrderPaidHandler, { parentOnly: true }],
  ['POST', '/api/admin/orders/:id/cancel', handlers.adminCancelOrder, { parentOnly: true }],
  ['POST', '/api/admin/orders/:id/premium', handlers.adminOrderPremium, { parentOnly: true }],
  ['GET', '/api/admin/payment-evidence', handlers.adminPaymentEvidence, { parentOnly: true }],
  ['POST', '/api/admin/reconciliation/run', handlers.adminRunReconciliation, { parentOnly: true }],
  ['GET', '/api/admin/stripe-incidents', handlers.adminStripeIncidents, { parentOnly: true }],
  ['GET', '/api/admin/stripe-incidents/:eventId', handlers.adminStripeIncident, { parentOnly: true }],
  ['POST', '/api/admin/stripe-incidents/:eventId/status', handlers.adminResolveIncident, { parentOnly: true }],
  ['POST', '/api/admin/stripe-incidents/:eventId/premium', handlers.adminIncidentPremium, { parentOnly: true }],
  ['POST', '/api/admin/stripe-incidents/:eventId/link', handlers.adminLinkIncident, { parentOnly: true }],
  ['POST', '/api/admin/stripe-incidents/:eventId/reprocess', handlers.adminReprocessIncident, { parentOnly: true }],
  ['GET', '/api/admin/webhook-outbox', handlers.adminOutbox, { parentOnly: true }],
  ['POST', '/api/admin/webhook-outbox/:id/retry', handlers.adminRetryOutbox, { parentOnly: true }],
  ['POST', '/api/admin/webhook-outbox/:id/discard', handlers.adminDiscardOutbox, { parentOnly: true }],
  ['GET', '/api/premium/overview', handlers.premiumOverview, { public: true }],
  ['GET', '/api/premium/bank', handlers.premiumBank, { parentOnly: true }],
  ['POST', '/api/premium/bank/submit', handlers.premiumBankSubmit, { parentOnly: true }],
  ['GET', '/api/premium/quiz/options', handlers.premiumQuizOptions],
  ['POST', '/api/premium/quiz/start', handlers.premiumQuizStart],
  ['GET', '/api/exams', handlers.exams],
  ['POST', '/api/exams', handlers.startExam],
  ['GET', '/api/exams/:id', handlers.getExam],
  ['PUT', '/api/exams/:id', handlers.saveExam],
  ['POST', '/api/exams/:id/submit', handlers.submitExam],
  ['GET', '/api/study-plan', handlers.studyPlan],
  ['POST', '/api/study-plan', handlers.generateStudyPlan],
  ['GET', '/api/progress', handlers.progress],
  // Barnläget får bara växla tillbaka (active-child) och begära belöningar
  // (requests); resten av föräldraverktygen kräver föräldraläget.
  // Barnets egen sida renderas av samma svar (childMode + activeChild), så GET
  // måste vara tillgänglig i barnläget. Svaret är redan begränsat till det
  // aktiva barnet; mutationerna nedan kräver föräldraläge.
  ['GET', '/api/parent', handlers.parent],
  ['POST', '/api/parent/children', handlers.createChild, { parentOnly: true }],
  ['PUT', '/api/parent/children/:id', handlers.updateChild, { parentOnly: true }],
  ['DELETE', '/api/parent/children/:id', handlers.deleteChild, { parentOnly: true }],
  ['POST', '/api/parent/active-child', handlers.activeChild],
  ['POST', '/api/parent/rewards', handlers.createChildReward, { parentOnly: true }],
  ['PUT', '/api/parent/rewards/:id', handlers.updateChildReward, { parentOnly: true }],
  ['DELETE', '/api/parent/rewards/:id', handlers.deleteChildReward, { parentOnly: true }],
  ['POST', '/api/parent/requests', handlers.requestChildReward],
  ['POST', '/api/parent/requests/:id/decide', handlers.decideChildReward, { parentOnly: true }],
  ['GET', '/api/admin/premium-codes', handlers.adminPremiumCodes, { parentOnly: true }],
  ['POST', '/api/admin/premium-codes', handlers.createPremiumCodeHandler, { parentOnly: true }],
  ['POST', '/api/admin/premium-codes/:id/revoke', handlers.revokePremiumCodeHandler, { parentOnly: true }],
  ['GET', '/api/admin/offers', handlers.adminOffers, { parentOnly: true }],
  ['POST', '/api/admin/offers', handlers.createOffer, { parentOnly: true }],
  ['PUT', '/api/admin/offers/:id', handlers.updateOffer, { parentOnly: true }],
  ['DELETE', '/api/admin/offers/:id', handlers.deleteOffer, { parentOnly: true }],
  // Partner- och belöningsmarknad. Läskedjan kräver inloggning; alla
  // adminrutter kräver dessutom adminroll (role = 'admin' eller ADMIN_EMAIL;
  // kontrolleras i handlern och i ruttvakten) och föräldraläge, så ett barn i
  // barnläget aldrig når administrationen.
  ['GET', '/api/marketplace', handlers.marketplace],
  ['POST', '/api/marketplace/rewards/:id/unlock', handlers.unlockMarketplaceReward, { parentOnly: true }],
  ['GET', '/api/partners/:id/logo', handlers.partnerLogo],
  ['GET', '/api/admin/partners', handlers.adminPartners, { parentOnly: true }],
  ['POST', '/api/admin/partners', handlers.createPartner, { parentOnly: true }],
  ['PUT', '/api/admin/partners/:id', handlers.updatePartner, { parentOnly: true }],
  ['DELETE', '/api/admin/partners/:id', handlers.deletePartner, { parentOnly: true }],
  ['POST', '/api/admin/partners/:id/logo', handlers.setPartnerLogo, { parentOnly: true }],
  ['DELETE', '/api/admin/partners/:id/logo', handlers.clearPartnerLogo, { parentOnly: true }],
  ['GET', '/api/admin/marketplace/rewards', handlers.adminRewards, { parentOnly: true }],
  ['POST', '/api/admin/marketplace/rewards', handlers.createReward, { parentOnly: true }],
  ['PUT', '/api/admin/marketplace/rewards/:id', handlers.updateReward, { parentOnly: true }],
  ['DELETE', '/api/admin/marketplace/rewards/:id', handlers.deleteReward, { parentOnly: true }],
  ['GET', '/api/admin/marketplace/codes', handlers.adminRewardCodes, { parentOnly: true }],
  ['POST', '/api/admin/marketplace/codes', handlers.addRewardCodes, { parentOnly: true }],
  ['POST', '/api/admin/marketplace/codes/:id/status', handlers.setRewardCodeStatus, { parentOnly: true }],
  ['GET', '/api/admin/marketplace/redemptions', handlers.adminRedemptions, { parentOnly: true }],
];

function matchRoute(method, pathname) {
  for (const [routeMethod, pattern, handler, opts] of ROUTES) {
    if (routeMethod !== method) continue;
    const patternParts = pattern.split('/').filter(Boolean);
    const pathParts = pathname.split('/').filter(Boolean);
    if (patternParts.length !== pathParts.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < patternParts.length; i++) {
      const p = patternParts[i];
        const raw = pathParts[i];
      if (raw.length > 200 || /[\u0000-\u001f\u007f]/.test(raw)) { ok = false; break; }
      if (p.startsWith(':')) {
        try {
          params[p.slice(1)] = decodeURIComponent(raw);
        } catch {
          ok = false;
          break;
        }
      } else if (p !== raw) { ok = false; break; }
    }
    if (ok) return { handler, params, opts };
  }
  return null;
}

// H3.6.96: appens egen ingång. Den publika landningssidan ligger på "/" och
// appen på /app.html. Utan den här mappningen föll "/app" (och "/app/") igenom
// till SPA-fallbacken och gav landningssidan – alltså såg det ut som att
// "Starta appen" öppnade marknadssidan i stället för appen. Mappningen gäller
// bara dessa två exakta sökvägar; den publika sidan och appen förblir separata.
const APP_ENTRY_PATHS = new Set(['/app', '/app/']);

// Publika logotyper ligger direkt i DATA_DIR/uploads med ett slumpat namn.
// Bara filer med exakt det namnmönstret får serveras, så privata
// användaruppladdningar i underkataloger aldrig blir publika.
const PUBLIC_LOGO_RE = /^\/uploads\/(logo-[a-f0-9]{32}\.(png|jpg|webp|gif))$/;
const PUBLIC_LOGO_MIME = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };

function servePublicLogo(req, res, pathname) {
  const match = PUBLIC_LOGO_RE.exec(pathname);
  if (!match) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  const filename = match[1];
  const filePath = path.join(STORAGE_DIR, filename);
  if (!isInside(STORAGE_DIR, filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  fs.lstat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filename).slice(1).toLowerCase();
    res.writeHead(200, {
      'Content-Type': PUBLIC_LOGO_MIME[ext] || 'application/octet-stream',
      'Content-Length': String(stat.size),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Disposition': 'inline',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') { res.end(); return; }
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end();
    });
    stream.pipe(res);
  });
}

function serveStatic(req, res, pathname) {
  const relative = pathname === '/'
    ? 'index.html'
    : APP_ENTRY_PATHS.has(pathname) ? 'app.html' : pathname.replace(/^\/+/, '');
  const isLucide = pathname === '/vendor/lucide.js';
  const filePath = isLucide ? LUCIDE_FILE : path.join(PUBLIC_DIR, relative);
  // H3.6.96: jämför med kataloggräns, inte med enbart strängprefix. Annars
  // godkänns en syskonkatalog som börjar med samma namn (t.ex. public-old).
  if (!isLucide && !isInside(PUBLIC_DIR, filePath)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      // SPA-fallback för klientsidans rutter.
      const index = path.join(PUBLIC_DIR, 'index.html');
      fs.readFile(index, (readErr, data) => {
        if (readErr) { res.writeHead(404); res.end('Not found'); return; }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
        res.end(data);
      });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    // Kod och HTML får revalideras varje gång så att ändringar slår igenom direkt.
    const cacheable = ['.png', '.jpg', '.jpeg', '.svg', '.webp', '.ico', '.woff2'].includes(ext);
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': cacheable ? 'public, max-age=3600' : 'no-cache',
    });
    // H3.7.01: utan en error-lyssnare kastar en ReadStream vars fil försvunnit
    // eller inte kan läsas ett ohanterat 'error' som dödar hela processen. En
    // oautentiserad GET mot en otillgänglig statisk fil skulle då stoppa
    // servern. Svaret avslutas i stället snyggt; rubrikerna är redan skickade,
    // så bara anslutningen stängs.
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end();
    });
    stream.pipe(res);
  });
}

/**
 * Stripe-webhook. Signaturen verifieras med STRIPE_WEBHOOK_SECRET innan något
 * aktiveras. Endpointen tar rå bodyn eftersom signaturen räknas på exakta bytes.
 */
async function handleStripeWebhook(req, res) {
  // H3.7.11: är betalningar avstängda ska en kvarlämnad webhook-hemlighet inte
  // kunna aktivera Premium. Endpointen svarar 503 innan signaturen läses.
  if (!paymentsEnabled()) {
    json(res, 503, { error: { code: 'PAYMENTS_DISABLED', message: 'Betalningar är avstängda i den här installationen.' } });
    return;
  }
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    json(res, 503, { error: { code: 'WEBHOOK_NOT_CONFIGURED', message: 'STRIPE_WEBHOOK_SECRET saknas.' } });
    return;
  }
  // N-05: räkna bara misslyckade signaturförsök, per klientadress. Adressen
  // kommer från clientIp(), som bara litar på X-Forwarded-For när proxykedjan
  // är uttryckligen konfigurerad – annars socketadressen. En giltig leverans
  // nollställer räknaren, så Stripes egna retries blockeras aldrig.
  const failureKey = `webhook:signature:${clientIpKey(clientIp(req))}`;
  const failureState = checkLimit(failureKey);
  const signatureHeader = String(req.headers['stripe-signature'] || '');
  // Bara förfrågningar som inte ens ser ut som Stripe-signaturer stoppas före
  // kroppen. En riktig leverans (med tidsstämpel och v1-signatur) släpps alltid
  // fram till signaturprövningen, så Stripes egna retries kan aldrig blockeras
  // av någon annans spam. Vid blockering svarar vi 429 i stället för att läsa
  // upp till 1 MB kropp.
  const looksSigned = /(?:^|,)\s*t=\d+/.test(signatureHeader) && /(?:^|,)\s*v1=/.test(signatureHeader);
  if (failureState.blocked && !looksSigned) {
    res.setHeader('Retry-After', String(failureState.retryAfter));
    json(res, 429, { error: { code: 'RATE_LIMITED', message: 'För många ogiltiga webhookförsök.' } });
    return;
  }
  const signatureFailure = (status, code, message) => {
    // Redan blockerad adress: svara 429 utan att räkna upp ytterligare.
    if (failureState.blocked) {
      res.setHeader('Retry-After', String(failureState.retryAfter));
      json(res, 429, { error: { code: 'RATE_LIMITED', message: 'För många ogiltiga webhookförsök.' } });
      return;
    }
    recordFailure(failureKey, { limit: WEBHOOK_FAILURE_LIMIT, windowMs: WEBHOOK_FAILURE_WINDOW_MS });
    json(res, status, { error: { code, message } });
  };
  // Avvisa för stora förfrågningar redan på Content-Length, innan kroppen läses.
  const declared = Number(req.headers['content-length'] || 0);
  if (Number.isFinite(declared) && declared > MAX_WEBHOOK_BODY) {
    recordFailure(failureKey, { limit: WEBHOOK_FAILURE_LIMIT, windowMs: WEBHOOK_FAILURE_WINDOW_MS });
    res.setHeader('Connection', 'close');
    json(res, 413, { error: { code: 'TOO_LARGE', message: 'Förfrågan är för stor.' } });
    res.on('finish', () => req.destroy());
    return;
  }
  let rawBuffer;
  try {
    rawBuffer = await readRawBody(req, MAX_WEBHOOK_BODY, WEBHOOK_BODY_TIMEOUT_MS);
  } catch (caught) {
    const error = asThrown(caught);
    if (error instanceof HttpError && (error.status === 413 || error.status === 408)) {
      // Kroppen kom aldrig (eller var för stor): räkna det som ett misslyckat
      // försök, precis som en felaktig signatur.
      recordFailure(failureKey, { limit: WEBHOOK_FAILURE_LIMIT, windowMs: WEBHOOK_FAILURE_WINDOW_MS });
      res.setHeader('Connection', 'close');
      json(res, error.status, { error: { code: error.code, message: error.message } });
      res.on('finish', () => req.destroy());
      return;
    }
    throw error;
  }
  const raw = rawBuffer.toString('utf8');
  const header = String(req.headers['stripe-signature'] || '');
  // Stripe kan skicka flera v1-signaturer samtidigt under en nyckelrotation.
  // Alla måste prövas: annars avvisas giltiga händelser med 400 så snart en
  // ny hemlighet har lagts till.
  const parts = header.split(',').map((part) => part.split('='));
  const timestamp = Number(parts.find(([name]) => name.trim() === 't')?.[1]);
  const signatures = parts
    .filter(([name]) => name.trim() === 'v1')
    .map(([, value]) => String(value || '').trim())
    .filter(Boolean);
  if (!timestamp || !signatures.length) {
    signatureFailure(400, 'BAD_SIGNATURE', 'Signaturen saknas.');
    return;
  }
  if (Math.abs(Date.now() / 1000 - timestamp) > 300) {
    signatureFailure(400, 'STALE_SIGNATURE', 'Signaturen är för gammal.');
    return;
  }
  const expected = Buffer.from(crypto.createHmac('sha256', secret).update(`${timestamp}.${raw}`).digest('hex'), 'utf8');
  const signatureMatches = signatures.some((signature) => {
    const candidate = Buffer.from(signature, 'utf8');
    return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
  });
  if (!signatureMatches) {
    signatureFailure(400, 'BAD_SIGNATURE', 'Signaturen stämmer inte.');
    return;
  }
  // Giltig signatur: nollställ misslyckanderäknaren så att Stripe alltid kan
  // leverera om en händelse, även om adressen nyligen skickat skräp.
  resetLimit(failureKey);
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    json(res, 400, { error: { code: 'BAD_JSON', message: 'Ogiltig JSON.' } });
    return;
  }
  let outcome;
  try {
    outcome = await handleStripeEvent(event);
  } catch (caught) {
    const error = asThrown(caught);
    console.error('Stripe webhook:', error.message);
    json(res, 500, { error: { code: 'WEBHOOK_ERROR', message: 'Kunde inte hantera händelsen.' } });
    return;
  }
  if (outcome?.retry) {
    // 500 gör att Stripe levererar händelsen igen. Ingen aktivering har skett.
    json(res, 500, { error: { code: 'WEBHOOK_RETRY', message: 'Händelsen kunde inte hanteras just nu.' } });
    return;
  }
  // Databasen är committad. Köade abonnemangshändelser skickas härifrån; en
  // leverans som misslyckas ligger kvar i outboxen och försöks igen, utan att
  // Stripe behöver leverera om själva betalningshändelsen.
  drainOutbox();
  json(res, 200, { received: true });
}

/**
 * Hämtar payment_intent för en charge-händelse som saknar det, men bara när
 * kopplingen inte redan kan avgöras lokalt. Stripe är källan till sanningen:
 * inget antagande görs utifrån belopp, tid eller metadata.
 *
 * Ett delat charge-id (flera ordrar) eller ett redan sparat charge-id ger
 * inget externt anrop – då får ingen automatisk åtgärd ske alls.
 */
async function enrichChargeEvent(event) {
  const type = String(event?.type ?? '');
  if (type !== 'charge.refunded' && !type.startsWith('charge.dispute.')) {
    return { event, lookup: null };
  }
  const object = event?.data?.object ?? {};
  if (paymentIntentOf(object.payment_intent)) return { event, lookup: null };
  // H3.5: metadata.order_id är ingen ägarbevisning. En charge kan bära ett
  // order-id som inte hör ihop med dess betalning (återanvänd eller kopierad
  // metadata), och då bands händelsen tidigare till fel order: orderns
  // charge_id skrevs över och en annan kunds Premium kunde återkallas. Nu slås
  // betalningen alltid upp när den inte redan är känd lokalt, så att
  // charge → payment_intent → order kan jämföras innan något ändras.
  // (Kopplingen kan fortfarande avgöras lokalt: sameCharge/paymentIntentForCharge
  // nedan används när databasen redan bevisar relationen.)
  const chargeId = type === 'charge.refunded'
    ? (typeof object.id === 'string' ? object.id : null)
    : (typeof object.charge === 'string' ? object.charge
      : (typeof object.charge?.id === 'string' ? object.charge.id : null));
  if (!chargeId) return { event, lookup: null };
  const sameCharge = db.prepare('SELECT COUNT(*) AS n FROM payment_orders WHERE charge_id = ?')
    .get(chargeId)?.n ?? 0;
  if (sameCharge > 0 || paymentIntentForCharge(chargeId)) return { event, lookup: null };
  const lookup = await lookupChargePaymentIntent(chargeId);
  if (!lookup.ok) return { event, lookup: { ...lookup, chargeId } };
  return {
    event: { ...event, data: { ...event.data, object: { ...object, payment_intent: lookup.paymentIntent } } },
    lookup: null,
  };
}

/**
 * Avstämningsorsak för ett misslyckat Stripe-uppslag. Orsaken är en fast kod –
 * aldrig Stripes svarskropp, en nyckel eller en e-postadress – så att
 * avvikelsen kan visas och följas upp utan att läcka något.
 */
const LOOKUP_INCIDENT_REASONS = {
  // H3.5: en betald checkout utan payment_intent kan inte verifieras alls.
  no_payment: 'PAYMENT_WITHOUT_PAYMENT_INTENT',
  timeout: 'LOOKUP_TIMEOUT',
  network: 'LOOKUP_NETWORK',
  http_5xx: 'LOOKUP_HTTP_5XX',
  http_429: 'LOOKUP_RATE_LIMITED',
  http_408: 'LOOKUP_TIMEOUT',
  http_401: 'LOOKUP_AUTH_FAILED',
  http_403: 'LOOKUP_AUTH_FAILED',
  not_configured: 'LOOKUP_NOT_CONFIGURED',
  http_404: 'LOOKUP_CHARGE_NOT_FOUND',
  invalid_json: 'LOOKUP_INVALID_RESPONSE',
  missing_intent: 'LOOKUP_MISSING_PAYMENT_INTENT',
  missing_charge: 'LOOKUP_MISSING_PAYMENT_INTENT',
  unexpected: 'LOOKUP_UNEXPECTED_RESPONSE',
};
const lookupIncidentReason = (lookup) =>
  LOOKUP_INCIDENT_REASONS[lookup?.kind] ?? 'LOOKUP_UNEXPECTED_RESPONSE';

/**
 * True när avvikelsen för händelsen skapades av ett misslyckat Stripe-uppslag.
 * Den får stängas automatiskt först när ett nytt försök har gett en koppling –
 * aldrig av att händelsen bara levereras igen utan att uppslaget lyckats.
 */
function priorLookupIncident(eventId) {
  if (!eventId) return false;
  const row = db.prepare('SELECT reason FROM stripe_incidents WHERE event_id = ?').get(eventId);
  return typeof row?.reason === 'string' && row.reason.startsWith('LOOKUP_');
}

/** Orsaker som betyder att order-, charge- och betalningsuppgifterna inte hör ihop. */
const RESOLUTION_CONFLICTS = new Set(['CHARGE_ORDER_MISMATCH', 'AMBIGUOUS_CHARGE', 'PAYMENT_MISMATCH']);
/**
 * Typvakt: efter anropet är orsaken en sträng, så att den kan skickas vidare
 * till avstämningsposten utan en cast. Kontrollen motsvarar Set.has(null),
 * som alltid är false.
 * @param {string|null|undefined} reason
 * @returns {reason is string}
 */
function isResolutionConflict(reason) {
  return typeof reason === 'string' && RESOLUTION_CONFLICTS.has(reason);
}

/**
 * H3.6.4: underlaget för granskningsraden när en Stripe-webhook ändrar Premium.
 * Utföraren är alltid 'system' – ingen inloggad användare ligger bakom – och
 * event-id:t sparas på raden, så åtgärden kan spåras till exakt den leverans
 * som utlöste den. Raden skrivs av statuslagret i samma transaktion som
 * övergången, och bara när statusen faktiskt ändras.
 */
function systemAudit(event, type, orderId, action, reason) {
  return {
    orderId,
    eventId: String(event?.id ?? '') || null,
    action,
    reason: `Stripe ${type}: ${reason}`,
  };
}

/**
 * Hanterar en Stripe-händelse. Alla orderövergångar går genom plans.mjs, där
 * markOrderPaid är idempotent: en dubblerad händelse ger ingen extra period och
 * en betalning som kommer efter att ordern avbrutits eller gått ut aktiveras
 * ändå, eftersom kunden har betalat.
 *
 * Returnerar { retry: true } när händelsen inte kan behandlas nu och Stripe bör
 * leverera den igen. Loggningen anger händelsetyp, händelse-id, order-id och en
 * orsak – aldrig e-postadresser, kortuppgifter eller rå payload.
 */
async function handleStripeEvent(event) {
  const type = String(event?.type ?? 'okänd');
  const eventId = String(event?.id ?? 'utan-id');
  const session = event?.data?.object ?? {};
  const orderId = typeof session.metadata?.order_id === 'string' ? session.metadata.order_id : '';
  const log = (reason) => console.error(`Stripe-webhook ${type} (${eventId}): order ${orderId || '-'} – ${reason}`);

  // En händelse som redan hanterats klart behandlas aldrig igen. Händelser som
  // avbröts med retry sparas inte, så nästa leverans försöker på nytt.
  if (eventId !== 'utan-id' && stripeEventSeen(eventId)) {
    log('händelsen är redan hanterad');
    return null;
  }

  // Kopplingen hämtas före transaktionen: ett externt anrop får aldrig ske
  // inuti den, och en redan hanterad händelse ska inte ge ett nytt anrop.
  // Utan koppling sparas händelsen som en öppen avstämningspost.
  const enriched = await enrichChargeEvent(event);
  // En betalning får inte aktivera Premium förrän varje återbetalning/tvist som
  // sparats utan betalningskoppling har verifierats mot Stripe. Anropet sker
  // före transaktionen och bara när sådana rader finns.
  /** @type {Awaited<ReturnType<typeof linkPendingChargeEventsToPayment>> | null} */
  let pendingLink = null;
  if (type === 'checkout.session.completed' || type === 'checkout.session.async_payment_succeeded') {
    const session = enriched.event?.data?.object ?? {};
    if (session.payment_status === 'paid') {
      // H3.5: kontrollen gäller varje betald checkout – även när sessionen
      // saknar payment_intent. Då kan betalningen inte verifieras mot Stripe,
      // och Premium får inte aktiveras (se spärren i applyStripeEvent).
      pendingLink = await linkPendingChargeEventsToPayment(
        paymentIntentOf(session.payment_intent), { requirePayment: true, orderId },
      );
    }
  }
  // Hela händelsen – inklusive orderövergång, periodstatus, outbox-rad och
  // markeringen att händelsen är hanterad – är en enda databastransaktion.
  // Ett fel mitt i rullar tillbaka allt och webhooken svarar 500, så Stripe
  // levererar igen. Inga externa anrop görs inuti transaktionen; outboxen
  // skickas först efter commit.
  const outcome = withTransaction(() => {
    const result = applyStripeEvent(enriched.event, type, log, { lookup: enriched.lookup, pendingLink });
    if (!result?.retry && eventId !== 'utan-id') recordStripeEvent(eventId, type);
    return result;
  });
  if (outcome?.retry) return outcome;
  return outcome ?? null;
}

/** Avstämningspost för en händelse som inte kunde hanteras automatiskt. */
/**
 * @param {Record<string, any>} event @param {Record<string, any>} object
 * @param {string} reason @param {string|null} [orderId]
 */
function stripeIncident(event, object, reason, orderId = null) {
  const created = Number(event?.created);
  return {
    eventId: String(event?.id ?? 'utan-id'),
    eventType: String(event?.type ?? 'okänd'),
    sessionId: typeof object?.id === 'string' ? object.id : null,
    paymentReference: typeof object?.payment_intent === 'string' ? object.payment_intent : null,
    orderId,
    amountOre: Number.isInteger(object?.amount_total) ? object.amount_total
      : Number.isInteger(object?.amount) ? object.amount : null,
    currency: typeof object?.currency === 'string' ? object.currency.toLowerCase() : null,
    reason,
    eventCreatedAt: Number.isFinite(created) && created > 0 ? new Date(created * 1000).toISOString() : null,
  };
}

/**
 * Ordern som hör till en händelse. Ordningen är avsiktlig: ett explicit
 * order-id först, sedan en payment_intent, och sist ett charge-id – men bara
 * när redan sparade återbetalningar/tvister med samma charge pekar ut exakt en
 * betalning. Annars gissas ingen order. Returvärdet innehåller också den
 * betalning som kunde härledas, så att händelsen sparas på rätt nyckel.
 */
function resolvePayment(orderId, paymentIntent, chargeId = null) {
  const explicit = orderId ? orderById(orderId) : null;
  if (orderId && !explicit) return { order: null, paymentIntent, reason: 'UNKNOWN_ORDER' };

  if (chargeId) {
    const byCharge = orderByChargeId(chargeId);
    // Flera ordrar med samma charge-id är ingen entydig koppling.
    const sameCharge = db.prepare('SELECT COUNT(*) AS n FROM payment_orders WHERE charge_id = ?')
      .get(chargeId)?.n ?? 0;
    if (sameCharge > 1) return { order: null, paymentIntent: null, reason: 'AMBIGUOUS_CHARGE' };
    if (explicit) {
      // Ett charge-id som hör till en annan order – eller en annan charge än
      // den metadata-ordern redan har – får aldrig användas mot metadata-ordern.
      if (explicit.charge_id && explicit.charge_id !== chargeId) {
        return { order: null, paymentIntent, reason: 'CHARGE_ORDER_MISMATCH' };
      }
      if (byCharge && byCharge.id !== explicit.id) {
        return { order: null, paymentIntent, reason: 'CHARGE_ORDER_MISMATCH' };
      }
      if (paymentIntent && explicit.payment_intent && explicit.payment_intent !== paymentIntent) {
        return { order: null, paymentIntent, reason: 'CHARGE_ORDER_MISMATCH' };
      }
      // H3.5: metadata.order_id räcker inte som bevis. Händelsen får bara binda
      // till ordern när ett redan sparat charge-id eller betalnings-id styrker
      // relationen. Annars sparas raden per betalning och tillämpas när
      // betalningen registreras – aldrig på en order som inte kan bevisas.
      const owner = paymentIntent ? orderByPaymentIntent(paymentIntent) : null;
      if (owner && owner.id !== explicit.id) {
        return { order: null, paymentIntent, reason: 'PAYMENT_MISMATCH' };
      }
      const proven = Boolean(
        (paymentIntent && explicit.payment_intent === paymentIntent)
        || (chargeId && explicit.charge_id === chargeId),
      );
      if (!proven) return { order: null, paymentIntent, reason: 'UNKNOWN_ORDER' };
      return { order: explicit, paymentIntent: paymentIntent ?? explicit.payment_intent ?? null };
    }
    if (byCharge) {
      if (paymentIntent && byCharge.payment_intent && byCharge.payment_intent !== paymentIntent) {
        return { order: null, paymentIntent, reason: 'CHARGE_ORDER_MISMATCH' };
      }
      return { order: byCharge, paymentIntent: paymentIntent ?? byCharge.payment_intent ?? null };
    }
  }

  if (explicit) {
    if (paymentIntent && explicit.payment_intent && explicit.payment_intent !== paymentIntent) {
      return { order: null, paymentIntent, reason: 'PAYMENT_MISMATCH' };
    }
    const owner = paymentIntent ? orderByPaymentIntent(paymentIntent) : null;
    if (owner && owner.id !== explicit.id) {
      return { order: null, paymentIntent, reason: 'PAYMENT_MISMATCH' };
    }
    return { order: explicit, paymentIntent: paymentIntent ?? explicit.payment_intent ?? null };
  }

  const effectiveIntent = paymentIntent ?? paymentIntentForCharge(chargeId);
  const order = effectiveIntent ? orderByPaymentIntent(effectiveIntent) : null;
  return {
    order,
    paymentIntent: effectiveIntent,
    reason: order ? null : 'UNKNOWN_ORDER',
  };
}

/**
 * Tillämpar en Stripe-händelse. Returnerar { retry: true } när händelsen inte
 * kan behandlas nu och Stripe bör leverera den igen.
 */
function applyStripeEvent(event, type, log, context = {}) {
  // Ett misslyckat Stripe-uppslag är inte samma sak som en händelse som saknar
  // koppling. Händelsen sparas ändå varaktigt (återbetalning/tvist per charge
  // och en avvikelse), men ett tillfälligt fel får inte räknas som hanterat:
  // då svarar webhooken 500 så att Stripe levererar igen och uppslaget görs om.
  const lookup = context.lookup ?? null;
  const lookupFailed = Boolean(lookup && lookup.ok === false);
  const object = event?.data?.object ?? {};
  const orderId = typeof object.metadata?.order_id === 'string' ? object.metadata.order_id : '';
  // Stripe kan skicka id:n som sträng eller som ett expanderat objekt. Båda
  // normaliseras till sträng så att en expanderad payload inte tyst tappar
  // kopplingen till betalningen.
  const paymentIntent = paymentIntentOf(object.payment_intent);
  const chargeId = typeof object.charge === 'string'
    ? object.charge
    : (typeof object.charge?.id === 'string' ? object.charge.id : null);

  switch (type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      // Fördröjd betalning som ännu inte är bekräftad ger inget att göra nu.
      if (object.payment_status !== 'paid') return null;
      if (!orderId) { log('session utan order-id ignoreras'); return null; }
      const order = orderById(orderId);
      if (!order) {
        // Utan order finns inget att aktivera. Händelsen sparas för utredning och
        // Stripe får leverera igen, så att ett senare återställt databassystem
        // kan slutföra köpet i stället för att betalningen tyst försvinner.
        noteStripeIncident(stripeIncident(event, object, 'UNKNOWN_ORDER', orderId));
        log('ordern finns inte – avstämningspost skapad, Stripe får leverera igen');
        return { retry: true };
      }


      // Beloppet måste vara ett giltigt heltal i rätt valuta. Saknas det är
      // händelsen ofullständig: ingen aktivering, och Stripe får leverera om.
      const amount = object.amount_total;
      if (amount === 0) {
        // H3.5: en nollbeloppssession är inte ett betalflöde i den här appen –
        // alla planer kostar pengar. Den avgränsas därför explicit i stället
        // för att behandlas som en vanlig betalning eller retryas i evighet.
        noteStripeIncident(stripeIncident(event, object, 'ZERO_AMOUNT_CHECKOUT', orderId));
        log('nollbeloppssession – ingen aktivering, avstämningspost skapad');
        return null;
      }
      if (!Number.isInteger(amount) || amount < 0) {
        log('beloppet saknas eller är ogiltigt');
        return { retry: true };
      }
      // Fel valuta kan inte rättas genom en ny leverans: ordern noteras för
      // granskning i stället för att aktiveras.
      if (String(object.currency || '').toLowerCase() !== ORDER_CURRENCY) {
        noteOrder(orderId, `Valutan ${String(object.currency ?? 'okänd')} stämmer inte med orderns ${ORDER_CURRENCY} (Stripe ${object.id}).`);
        log('valutan stämmer inte');
        return null;
      }
      if (amount < Number(order.amount_ore)) {
        // Betalningen täcker inte ordern: ingen aktivering, utan en notering
        // som administratören kan granska och hantera manuellt.
        noteOrder(orderId, `Beloppet ${amount} öre understiger ordens ${order.amount_ore} öre (Stripe ${object.id}).`);
        log('beloppet understiger orderns belopp');
        return null;
      }
      // Sist, precis före aktiveringen: en tidigare återbetalning eller tvist
      // som sparats utan betalningskoppling måste verifieras mot Stripe. Går
      // det inte nu får ingen Premium skapas – ett tillfälligt fel ger 500 så
      // att Stripe levererar igen, ett bestående sparas som öppen avvikelse och
      // kan köras om av en administratör. Belopps- och valutafel noteras innan
      // den här kontrollen, så deras förklaring går aldrig förlorad.
      if (context.pendingLink && context.pendingLink.ok === false) {
        noteStripeIncident(stripeIncident(event, object, lookupIncidentReason(context.pendingLink), orderId));
        log('en tidigare återbetalning/tvist kunde inte verifieras – ingen aktivering');
        return { retry: context.pendingLink.retryable === true };
      }
      const paid = markOrderPaid(orderId, {
        providerRef: object.id,
        paymentIntent,
        note: 'Stripe-webhook',
        // H3.6.4: en återbetalning/tvist som redan fanns när betalningen
        // registreras stänger Premium i den här transaktionen. Övergången får
        // samma granskningsrad som när händelserna kommer i omvänd ordning.
        audit: { orderId: null, eventId: String(event?.id ?? '') || null, type },
      });
      if (paid.userMissing) {
        // Kontot raderades innan betalningen registrerades. Ordern är betald och
        // bevaras anonymt, men ingen Premium aktiveras. Posten kräver manuell
        // återbetalning; Stripe ska inte leverera händelsen igen.
        noteStripeIncident(stripeIncident(event, object, 'PAID_AFTER_ACCOUNT_DELETION', orderId));
        log('betalningen gäller ett raderat konto – ingen aktivering, avstämningspost skapad');
        return null;
      }
      if (paid.settlement === 'refund_revoked') {
        appendOrderNote(orderId, `Full återbetalning fanns registrerad före betalningen (Stripe ${object.id}). Premium skapades och återkallades direkt.`);
        log('full återbetalning kom före betalningen – Premium återkallat direkt');
      } else if (paid.settlement === 'dispute_paused') {
        appendOrderNote(orderId, `Tvist fanns registrerad före betalningen (Stripe ${object.id}). Premium pausades direkt.`);
        log('tvist kom före betalningen – Premium pausat direkt');
      } else if (paid.settlement === 'dispute_revoked') {
        appendOrderNote(orderId, `Förlorad tvist fanns registrerad före betalningen (Stripe ${object.id}). Premium skapades och återkallades direkt.`);
        log('förlorad tvist kom före betalningen – Premium återkallat direkt');
      }
      // En tidigare avstämningspost för samma händelse är nu utredd, och en
      // tvist som sparats före betalningen har fått sin orderkoppling.
      resolveStripeIncident(String(event?.id ?? ''));
      if (paymentIntent && paid.disputeState && paid.disputeState !== 'none') {
        resolveDisputeIncidentsForPayment(paymentIntent);
      }
      if (paid.refundState === 'partial') {
        // Delåterbetalningen kräver manuell bedömning av Premium. Posten skapas
        // efter resolve-anropet, så att den ligger kvar som öppen. Har
        // återbetalningshändelsen redan skapat en öppen post för samma order
        // (den kom före betalningen) skapas ingen dubblett.
        appendOrderNote(orderId, `Delåterbetalning fanns registrerad före betalningen (Stripe ${object.id}). Kräver manuell bedömning av Premium.`);
        const existing = db.prepare(`SELECT 1 FROM stripe_incidents
          WHERE order_id = ? AND reason = 'PARTIAL_REFUND_MANUAL' AND resolved_at IS NULL`).get(orderId);
        if (!existing) noteStripeIncident(stripeIncident(event, object, 'PARTIAL_REFUND_MANUAL', orderId));
        log('delåterbetalning fanns före betalningen – avstämningspost skapad');
      }
      return null;
    }

    case 'checkout.session.expired':
      if (orderId) expireOrder(orderId, 'Stripe-sessionen gick ut.');
      return null;

    case 'checkout.session.async_payment_failed':
      if (orderId) failOrder(orderId, 'Stripe rapporterade att betalningen misslyckades.');
      return null;

    case 'charge.refunded': {
      // charge.refunded är Stripes auktoritativa besked om att en återbetalning
      // har genomförts. Ordern hittas via order-id, betalningens id eller – bara
      // när en sparad rad med samma charge pekar ut exakt en betalning – via
      // charge-id:t.
      const amount = Number.isInteger(object.amount) ? object.amount : null;
      const refunded = Number.isInteger(object.amount_refunded) ? object.amount_refunded : null;
      const full = object.refunded === true
        || (amount !== null && refunded !== null && amount > 0 && refunded >= amount);
      const chargeId = typeof object.id === 'string' ? object.id : null;
      const resolved = resolvePayment(orderId, paymentIntent, chargeId);
      // Order-, charge- och betalningsuppgifterna motsäger varandra. Ingen
      // återbetalning får då kopplas till någon order – varken nu eller när en
      // senare betalning registreras. Händelsen sparas för manuell granskning.
      if (isResolutionConflict(resolved.reason)) {
        // H3.5: beviset sparas även när kopplingen avvisas. Annars finns ingen
        // sparad återbetalning för avvikelsen och en administratör kan varken
        // granska eller köra om den. Ingen order rörs.
        recordPendingRefund({
          eventId: String(event?.id ?? ''),
          paymentIntent: resolved.paymentIntent,
          chargeId,
          amountOre: amount,
          refundedOre: refunded,
          full,
        });
        // H3.6: beviset får en köpost så att det kan bindas när Stripe svarar.
        enqueueReconciliation({
          kind: 'refund', eventId: String(event?.id ?? ''),
          paymentIntent: resolved.paymentIntent, chargeId,
        });
        noteStripeIncident(stripeIncident(event, object, resolved.reason));
        log(`uppgifterna stämmer inte överens (${resolved.reason}) – ingen åtgärd, avstämningspost skapad`);
        return null;
      }
      const order = resolved.order;
      if (order) linkChargeToOrder(order.id, chargeId, resolved.paymentIntent);
      if (!order) {
        // Ingen order ännu (betalningshändelsen kan komma senare, eller så
        // saknar charge-objektet order-id). Återbetalningen sparas per
        // payment_intent/charge och tillämpas när betalningen registreras, så
        // att en full återbetalning aldrig kan lämna ett aktivt Premium.
        const pending = resolved.paymentIntent ? pendingRefundForPayment(resolved.paymentIntent) : null;
        recordPendingRefund({
          eventId: String(event?.id ?? ''),
          paymentIntent: resolved.paymentIntent,
          chargeId,
          amountOre: amount,
          refundedOre: refunded,
          full,
        });
        if (!full && pending?.full) {
          // En sen delåterbetalning efter en redan sparad full återbetalning
          // får inte skapa en manuell delåterbetalningspost. Full förblir full.
          log('sen delåterbetalning efter full återbetalning ignoreras');
          return null;
        }
        // H3.6: kön försöker binda beviset till rätt betalning och order.
        enqueueReconciliation({
          kind: 'refund', eventId: String(event?.id ?? ''),
          paymentIntent: resolved.paymentIntent, chargeId,
        });
        // H3.5: en delåterbetalning som ännu inte kan kopplas till en order
        // behöver ändå en manuell bedömning av Premium. Därför får den
        // PARTIAL_REFUND_MANUAL som orsak redan här; posten stängs inte
        // automatiskt när betalningen registreras.
        noteStripeIncident(stripeIncident(event, object,
          lookupFailed ? lookupIncidentReason(lookup)
            : (!full ? 'PARTIAL_REFUND_MANUAL' : 'REFUND_UNKNOWN_ORDER')));
        log(lookupFailed
          ? 'Stripe-uppslaget misslyckades – återbetalningen sparad per charge, avstämningspost skapad'
          : 'återbetalningen kunde inte kopplas till en order – sparad per payment_intent, avstämningspost skapad');
        // Ett tidigare uppslagsfel är nu utrett: återbetalningen är kopplad till
        // betalningen och tillämpas när den registreras. Bara en avvikelse som
        // just gällde uppslaget stängs – en vanlig "okänd order" ligger kvar.
        if (resolved.paymentIntent && priorLookupIncident(String(event?.id ?? ''))) {
          resolveStripeIncident(String(event?.id ?? ''),
            'Stripe-uppslaget lyckades vid en ny leverans. Återbetalningen är kopplad till betalningen.');
        }
        // Ett tillfälligt uppslagsfel (timeout, 5xx, 429) betyder att händelsen
        // inte är färdigbehandlad: 500 gör att Stripe levererar igen och
        // uppslaget görs om. Bestående fel sparas som öppen avvikelse.
        return lookupFailed && lookup.retryable ? { retry: true } : null;
      }
      // En full återbetalning är slutgiltig. En fördröjd eller upprepad
      // delåterbetalning får varken sänka läget, öppna en ny manuell post
      // eller skriva över orderns befintliga förklaring.
      if (order.refund_state === 'full') {
        resolveStripeIncident(String(event?.id ?? ''));
        resolvePartialRefundIncidents(order.id);
        log('återbetalningen är redan full – ingen ny åtgärd');
        return null;
      }
      // Återbetalningen sparas på ordern innan något annat avgörs. Den kan komma
      // före betalningshändelsen, och betalningen ska då avgöras på samma sätt
      // som om den kommit efter. Läget är monotont och idempotent.
      recordOrderRefund(String(order.id), { full, refundedOre: refunded });
      // H3.5: en rad som sparades innan ordern kunde matchas får nu sin
      // orderkoppling, så att avvikelsen och ordern pekar på samma post.
      recordPendingRefund({
        eventId: String(event?.id ?? ''),
        paymentIntent: resolved.paymentIntent,
        chargeId,
        orderId: String(order.id),
        amountOre: amount,
        refundedOre: refunded,
        full,
      });
      if (order.status !== 'paid') {
        // Ingen period finns ännu. Nästa betalningshändelse använder det
        // sparade läget och lämnar aldrig ett aktivt Premium efter en full
        // återbetalning. Ingen avstämningspost behövs.
        noteOrder(order.id, full
          ? `Full återbetalning ${refunded ?? '?'} av ${amount ?? '?'} öre registrerad före betalningen (Stripe ${object.id ?? '-'}).`
          : `Delåterbetalning ${refunded ?? '?'} av ${amount ?? '?'} öre registrerad före betalningen (Stripe ${object.id ?? '-'}).`);
        log('återbetalning registrerad före betalningen – ingen aktivering ännu');
        return null;
      }
      if (!full) {
        // Delåterbetalning: ingen automatisk proportionell beräkning av Premium.
        // Ordern noteras och händelsen sparas för manuell hantering.
        appendOrderNote(order.id, `Delåterbetalning ${refunded ?? '?'} av ${amount ?? '?'} öre (Stripe ${object.id ?? '-'}). Kräver manuell bedömning av Premium.`);
        noteStripeIncident(stripeIncident(event, object, 'PARTIAL_REFUND_MANUAL', String(order.id)));
        log('delåterbetalning noterad för manuell hantering');
        return null;
      }
      // Full återbetalning: kunden ska inte behålla en betald tjänst. Perioden
      // återkallas, men raden och betalningshistoriken ligger kvar.
      appendOrderNote(order.id, `Återbetald i sin helhet (Stripe ${object.id ?? '-'}). Premium återkallades.`);
      const subscription = subscriptionForOrder(order.id);
      if (subscription) {
        revokeSubscription(String(subscription.id), 'Full återbetalning', {
          audit: systemAudit(event, type, order.id, 'webhook-revoke',
            'full återbetalning. Premium återkallades.'),
        });
        resolveStripeIncident(String(event?.id ?? ''));
        // En tidigare delåterbetalning är nu full och kräver ingen manuell
        // bedömning längre.
        resolvePartialRefundIncidents(order.id);
        log('full återbetalning hanterad – Premium återkallat');
      } else {
        noteStripeIncident(stripeIncident(event, object, 'REFUND_WITHOUT_SUBSCRIPTION', String(order.id)));
        log('återbetalningen saknar en prenumeration – avstämningspost skapad');
      }
      return null;
    }

    case 'charge.dispute.created':
    case 'charge.dispute.updated':
    case 'charge.dispute.closed': {
      const disputeId = typeof object.id === 'string' ? object.id : '';
      const status = String(object.status ?? '');
      if (!disputeId) { log('tvist utan id ignoreras'); return null; }
      const resolved = resolvePayment(orderId, paymentIntent, chargeId);
      // Samma skydd som för återbetalningar: en tvist som inte hör ihop med
      // metadata-ordern får varken pausa eller återkalla någon period.
      if (isResolutionConflict(resolved.reason)) {
        // Samma som för återbetalningar: spara beviset, men rör ingen order.
        recordDispute({
          disputeId,
          paymentIntent: resolved.paymentIntent,
          chargeId,
          amountOre: Number.isInteger(object.amount) ? object.amount : null,
          currency: typeof object.currency === 'string' ? object.currency.toLowerCase() : null,
          status: status || 'unknown',
          // H3.6.8 (A1): bevisets händelse följer med till kön.
          eventId: String(event?.id ?? '') || null,
        });
        // H3.6.10 (A1-2): även i konfliktdalen ska ett terminalt closed/lost
        // låsas som outcome. Annars kunde en sen created/needs_response skriva
        // tillbaka en icke-terminal status eftersom outcome var NULL.
        if (type === 'charge.dispute.closed' && (status === 'won' || status === 'lost')) {
          closeDispute(disputeId, status, String(event?.id ?? '') || undefined);
        }
        enqueueReconciliation({
          kind: 'dispute', eventId: String(event?.id ?? ''), disputeId,
          paymentIntent: resolved.paymentIntent, chargeId,
        });
        noteStripeIncident(stripeIncident(event, object, resolved.reason));
        log(`uppgifterna stämmer inte överens (${resolved.reason}) – ingen åtgärd, avstämningspost skapad`);
        return null;
      }
      let order = resolved.order;
      if (order) linkChargeToOrder(order.id, chargeId, resolved.paymentIntent);
      // Tvisten sparas alltid, även när ordern inte kan matchas ännu. Stripe
      // skickar inget order-id i dispute.metadata (fältet är tomt och ärver
      // inte PaymentIntent-metadata), så payment_intent och charge är de
      // bestående kopplingarna. När betalningen senare registreras tillämpas
      // läget i samma transaktion i markOrderPaid.
      const recordedDispute = recordDispute({
        disputeId,
        orderId: order ? String(order.id) : null,
        userId: order ? String(order.user_id) : null,
        paymentIntent: resolved.paymentIntent,
        chargeId,
        amountOre: Number.isInteger(object.amount) ? object.amount : null,
        currency: typeof object.currency === 'string' ? object.currency.toLowerCase() : null,
        status: status || 'unknown',
        // H3.6.8 (A1): bevisets händelse följer med till kön.
        eventId: String(event?.id ?? '') || null,
      });
      const record = type === 'charge.dispute.closed' && (status === 'won' || status === 'lost')
        ? closeDispute(disputeId, status, String(event?.id ?? '') || null)
        : recordedDispute;
      // H3.6.10 (A1-1): arbetaren kan ha kopplat tvisten till en order och
      // kört klart innan den här händelsen hann fram. Ordern kan då inte lösas
      // från händelsen (Stripe-uppslaget kan tillfälligt ha misslyckats), men
      // den bestående tvisteraden bär redan en verifierad orderkoppling. Den
      // används här – efter samma bevisprövning som en vanlig koppling – så
      // att ett terminalt beslut inte tappas. Ingen metadata-koppling och
      // ingen gissning används; ordern måste fortfarande matcha betalningen.
      if (!order && record?.order_id) {
        const recovered = resolvePayment(
          record.order_id, record.payment_intent ?? resolved.paymentIntent, null,
        );
        if (recovered.order && recovered.order.id === record.order_id
          && !isResolutionConflict(recovered.reason)) {
          order = recovered.order;
          linkChargeToOrder(order.id, chargeId, record.payment_intent ?? resolved.paymentIntent);
          // Fyller eventuella saknade kopplingsfält på den sparade raden. Inget
          // bevis ändras, så köpostens event-id rör sig inte här.
          recordDispute({
            disputeId,
            orderId: String(order.id),
            userId: String(order.user_id),
            paymentIntent: record.payment_intent ?? resolved.paymentIntent,
            chargeId: record.charge_id ?? chargeId,
            amountOre: Number.isInteger(object.amount) ? object.amount : null,
            currency: typeof object.currency === 'string' ? object.currency.toLowerCase() : null,
            status: status || 'unknown',
          });
          log('tvisten kopplades till ordern via sparat bevis – läget tillämpas');
        }
      }
      if (!order) {
        enqueueReconciliation({
          kind: 'dispute', eventId: String(event?.id ?? ''), disputeId,
          paymentIntent: resolved.paymentIntent, chargeId,
        });
        noteStripeIncident(stripeIncident(event, object,
          lookupFailed ? lookupIncidentReason(lookup) : 'DISPUTE_UNKNOWN_ORDER'));
        log(lookupFailed
          ? 'Stripe-uppslaget misslyckades – tvisten sparad per charge, avstämningspost skapad'
          : 'tvisten kunde inte kopplas till en order – sparad per payment_intent, avstämningspost skapad');
        if (resolved.paymentIntent && priorLookupIncident(String(event?.id ?? ''))) {
          resolveStripeIncident(String(event?.id ?? ''),
            'Stripe-uppslaget lyckades vid en ny leverans. Tvisten är kopplad till betalningen.');
        }
        return lookupFailed && lookup.retryable ? { retry: true } : null;
      }
      // Tvistens läge sparas på ordern innan perioden slås upp, så att en
      // betalningshändelse som kommer senare kan pausas eller återkallas. Ett
      // avgjort utfall är slutgiltigt och skrivs aldrig över av en fördröjd
      // "created"-händelse. Orderns sammanfattning räknas ur alla tvister som
      // hör till ordern, så en vunnen tvist kan inte dölja en förlorad.
      const persistedDispute = type === 'charge.dispute.closed'
        ? (status === 'won' || status === 'lost' ? status : null)
        : (type === 'charge.dispute.created' ? 'open' : null);
      if (persistedDispute) recordOrderDispute(String(order.id), { state: persistedDispute, disputeId });

      if (type === 'charge.dispute.closed') {
        if (status !== 'won' && status !== 'lost') {
          noteStripeIncident(stripeIncident(event, object, 'DISPUTE_UNKNOWN_STATUS', String(order.id)));
          log(`tvisten stängdes med okänd status "${status}" – avstämningspost skapad`);
          return null;
        }
        const subscription = subscriptionForOrder(order.id);
        if (!subscription) {
          if (order.status !== 'paid') {
            // Betalningen har inte registrerats ännu. Läget ligger kvar på
            // ordern och tillämpas när betalningshändelsen kommer.
            log('tvisten stängdes före betalningen – läget sparas på ordern');
            return null;
          }
          noteStripeIncident(stripeIncident(event, object, 'DISPUTE_WITHOUT_SUBSCRIPTION', String(order.id)));
          log('tvisten kunde inte kopplas till en prenumeration – avstämningspost skapad');
          return null;
        }
        const summary = orderDisputeSummary(order.id) ?? status;
        if (status === 'won') {
          // En vunnen tvist återställer bara perioden om ingen annan tvist för
          // samma order fortfarande är öppen eller förlorad. Annars är
          // Premium fortsatt pausat/återkallat.
          if (subscription.status === 'paused') {
            if (summary === 'won') {
              const resumed = resumeSubscription(String(subscription.id), 'Tvist vunnen', {
                audit: systemAudit(event, type, order.id, 'webhook-resume',
                  'tvist vunnen. Premium återupptogs.'),
              });
              if (resumed?.resumeBlocked === 'EXPIRED') {
                appendOrderNote(order.id, `Tvist vunnen (Stripe ${disputeId}) men perioden har gått ut; Premium återupptas inte.`);
                log('tvist vunnen men perioden har gått ut – ingen återupptagning');
              } else {
                log('tvist vunnen – Premium återställt');
              }
            } else {
              log('tvist vunnen men andra tvister är fortfarande öppna eller förlorade – perioden förblir pausad');
            }
          } else if (summary === 'lost' && subscription.status !== 'revoked') {
            revokeSubscription(String(subscription.id), 'Tvist förlorad', {
              audit: systemAudit(event, type, order.id, 'webhook-revoke',
                'tvist vunnen men en annan tvist är förlorad. Premium återkallades.'),
            });
            log('tvist vunnen men en annan tvist är förlorad – Premium återkallat');
          } else {
            log(`tvist vunnen – perioden är ${subscription.status}`);
          }
        } else {
          if (subscription.status !== 'revoked') {
            revokeSubscription(String(subscription.id), 'Tvist förlorad', {
              audit: systemAudit(event, type, order.id, 'webhook-revoke',
                'tvist förlorad. Premium återkallades.'),
            });
            log('tvist förlorad – Premium återkallat');
          } else {
            log('tvist förlorad – perioden var redan återkallad');
          }
          appendOrderNote(order.id, `Tvist förlorad (Stripe ${disputeId}). Premium återkallades.`);
        }
        resolveStripeIncident(String(event?.id ?? ''));
        return null;
      }

      // En fördröjd "created" som kommer efter att tvisten avgjorts får inte
      // pausa ett konto som redan hanterats.
      if (record?.outcome) {
        log('tvisten är redan avgjord – fördröjd händelse ignoreras');
        return null;
      }
      const subscription = subscriptionForOrder(order.id);
      if (!subscription) {
        if (order.status !== 'paid') {
          // Tvisten kom före betalningen. Ordern pausas när betalningen
          // registreras, så att slutresultatet blir detsamma som vid omvänd
          // ordning. Ingen avstämningspost behövs.
          log('tvisten öppnades före betalningen – läget sparas på ordern');
          return null;
        }
        noteStripeIncident(stripeIncident(event, object, 'DISPUTE_WITHOUT_SUBSCRIPTION', String(order.id)));
        log('tvisten kunde inte kopplas till en prenumeration – avstämningspost skapad');
        return null;
      }
      if (subscription.status === 'active') {
        pauseSubscription(String(subscription.id), `Tvist öppnad (${status || 'okänd status'})`, {
          audit: systemAudit(event, type, order.id, 'webhook-pause',
            `tvist öppnad (${status || 'okänd status'}). Premium pausades.`),
        });
        log('tvist öppnad – Premium pausat');
      } else {
        log(`tvist öppnad men perioden är redan ${subscription.status}`);
      }
      return null;
    }

    default:
      return null;
  }
}

async function handleRequest(req, res) {
  applySecurityHeaders(req, res);
  // Under en kontrollerad avstängning tas inga nya förfrågningar emot – inte
  // heller på en redan öppen keep-alive-anslutning. En förfrågan som redan
  // passerat den här kontrollen får slutföras.
  if (shuttingDown) {
    res.setHeader('Connection', 'close');
    json(res, 503, { error: { code: 'SHUTTING_DOWN', message: 'Servern stängs. Försök igen om en stund.' } });
    return;
  }
  // Ett saknat, tomt eller felformat Host-värde avvisas direkt. Det används
  // aldrig för att bygga en URL, så det kan inte längre krascha processen.
  // HTTP/1.0 kräver ingen Host-header; en sådan förfrågan accepteras därför om
  // headern helt saknas (men aldrig om den finns och är felaktig).
  const hostMissingHttp10 = req.headers.host === undefined && String(req.httpVersion || '') === '1.0';
  if (!hostMissingHttp10 && !validHostHeader(req.headers.host)) {
    json(res, 400, { error: { code: 'BAD_HOST', message: 'Ogiltig Host-header.' } });
    return;
  }
  if (String(req.url || '').length > 8192) {
    json(res, 414, { error: { code: 'URI_TOO_LONG', message: 'Adressen är för lång.' } });
    return;
  }
  const url = parseRequestUrl(req.url);
  if (!url) {
    json(res, 400, { error: { code: 'BAD_URL', message: 'Ogiltig adress i förfrågan.' } });
    return;
  }
  const pathname = url.pathname;

  if (pathname === '/api/webhooks/stripe' && req.method === 'POST') {
    try {
      await handleStripeWebhook(req, res);
    } catch (caught) {
      const error = asThrown(caught);
      // H3.7.13: en klient som kopplar ner mitt i webhookkroppen är inget
      // webhookfel. Den ska inte ge en falsk 500-rad i driftloggen.
      if (error?.code === 'REQUEST_ABORTED') return;
      console.error('Stripe webhook:', error?.message || error);
      if (!res.headersSent) {
        json(res, 500, { error: { code: 'WEBHOOK_ERROR', message: 'Kunde inte hantera händelsen.' } });
      }
    }
    return;
  }

  if (!pathname.startsWith('/api/')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
    if (pathname.startsWith('/uploads/')) {
      servePublicLogo(req, res, pathname);
      return;
    }
    serveStatic(req, res, pathname);
    return;
  }

  const route = matchRoute(req.method, pathname);
  if (!route) {
    // En okänd POST/PUT/DELETE kan ha en kropp som ingen läser. Stäng
    // anslutningen efter svaret i stället för att lämna kvar bytes som kan
    // tolkas som en ny förfrågan på en keep-alive-anslutning.
    if (req.method !== 'GET') {
      res.setHeader('Connection', 'close');
      res.on('finish', () => req.destroy());
    }
    json(res, 404, { error: { code: 'NOT_FOUND', message: 'Saknas.' } });
    return;
  }

  try {
    if (req.method !== 'GET' && !sameOrigin(req)) {
      throw new HttpError(403, 'BAD_ORIGIN', 'Förfrågan kommer från fel ursprung.');
    }
    if (req.method !== 'GET') {
      // API:et tar JSON. HTML-formulär och andra innehållstyper avvisas, vilket
      // stänger ute klassiska cross-site-formulär.
      const type = String(req.headers['content-type'] || '').toLowerCase();
      if (type && !type.startsWith('application/json')) {
        throw new HttpError(415, 'BAD_CONTENT_TYPE', 'Förfrågan måste skickas som JSON.');
      }
    }
    const isUpload = req.method === 'POST' && pathname === '/api/uploads';
    const isAuthBodyPath = pathname.startsWith('/api/auth/')
      || pathname === '/api/parent/active-child';
    const jsonLimit = isAuthBodyPath ? MAX_AUTH_JSON_BODY : MAX_JSON_BODY;
    let parsedBody;
    if (req.method === 'GET') {
      parsedBody = {};
    } else {
      // H3.6.73: en långsam eller halvfärdig auth-kropp håller en socket i upp
      // till tio sekunder. Utan ett tak kan en angripare öppna många sådana
      // samtidigt och tränga ut normal trafik. Platsen tas innan första byten
      // läses och lämnas alltid tillbaka i finally – vid 413, 408, trasig
      // JSON, klientavbrott och normal läsning.
      /** @type {null | (() => void)} */
      let releaseBodyBudget = null;
      /** @type {null | (() => void)} */
      let releaseUploadBudget = null;
      try {
        if (isAuthBodyPath) {
          releaseBodyBudget = authBodyBudget.acquire(
            clientIpKey(clientIp(req)),
            authAdmissionClass(req.method, pathname) === 'high' ? 'high' : 'low',
          );
        } else if (isUpload) {
          // M-03: en uppladdningskropp kan vara 25 MiB. Utan tak på antalet
          // samtidiga kroppar kunde ett konto binda hundratals megabyte.
          releaseUploadBudget = uploadBodyBudget.acquire(clientIpKey(clientIp(req)));
        }
        parsedBody = await readJsonBody(req, {
          limit: isUpload ? MAX_UPLOAD_BODY : jsonLimit,
          timeoutMs: isUpload ? UPLOAD_BODY_TIMEOUT_MS
            : isAuthBodyPath ? AUTH_BODY_TIMEOUT_MS : JSON_BODY_TIMEOUT_MS,
          tooLargeMessage: isUpload ? UPLOAD_TOO_LARGE_MESSAGE : '',
        });
      } finally {
        if (releaseBodyBudget) releaseBodyBudget();
        if (releaseUploadBudget) releaseUploadBudget();
      }
    }
    // Ett JSON-värde som inte är ett objekt (t.ex. null) får inte kasta i en
    // handler och bli ett 500. Tomt objekt ger samma valideringssvar som en
    // tom kropp; arrayer lämnas orörda för routrar som uttryckligen läser dem.
    const body = parsedBody && typeof parsedBody === 'object' ? parsedBody : {};
    const auth = userFromRequest(req);
    // ADMIN_EMAIL: ett konto som matchar får rollen admin i databasen automatiskt.
    const currentUser = auth?.user ? syncAdminRole(auth.user) : null;
    // H3.7.03: en session som kom via det gamla cookienamnet flyttas till
    // __Host-namnet redan på nästa autentiserade svar. Det sker utan ny
    // inloggning och utan att någon session skapas.
    const upgradeCookie = sessionCookieUpgrade(req, auth?.token ?? null);
    const ctx = {
      req, res, body, params: route.params, query: url.searchParams,
      user: currentUser, token: auth?.token ?? sessionTokenFromCookies(parseCookies(req.headers.cookie || '')),
      // H3.7.13: en handler som är klar med sitt dyra arbete kan lämna tillbaka
      // sin intagsplats innan den väntar (t.ex. inloggningsfördröjningen). Utan
      // det höll fyra väntande fel på ett konto kontots alla fyra platser i upp
      // till 30 minuter, och rätt lösenord fick 503 – samma inlåsning som M-1
      // tog bort. Anropet är idempotent; finally släpper alltid resten.
      releaseAdmission: () => {},
    };
    if (!route.opts?.public && !ctx.user) throw new HttpError(401, 'UNAUTHENTICATED', 'Du måste vara inloggad.');
    // Elevidentiteten löses upp en gång per request, innan någon handler körs.
    // En session som pekar på en raderad eller främmande barnprofil nekas här.
    if (!route.opts?.public) learnerFor(ctx);
    // Barnläget ärver förälderns session. Allt som rör föräldrakontot, ekonomin
    // eller administrationen kräver att föräldern har växlat tillbaka, annars
    // kunde ett barn radera eller ändra förälderns konto.
    if (route.opts?.parentOnly && activeChild(ctx)) {
      throw new HttpError(403, 'CHILD_MODE', 'Växla tillbaka till föräldraläget för att göra det här.');
    }
    // Alla adminrutter kräver adminroll (role = 'admin' eller ADMIN_EMAIL), även
    // om en enskild handler skulle glömma kontrollen. Handlerns requireAdmin
    // returnerar sedan admin-kontot.
    if (pathname === '/api/admin' || pathname.startsWith('/api/admin/')) {
      if (!isAdminUser(ctx.user)) throw new HttpError(403, 'FORBIDDEN', 'Endast administratörer har åtkomst.');
    }
    // Intagskontrollen ligger nära handlern: kroppen är redan läst och
    // autentiseringen är klar, så en avvisad förfrågan lämnar ingen halvläst
    // anslutning och kan inte använda en e-postadress som nyckel. Släppningen
    // sker alltid i finally, även när handlern kastar.
    const admissionClass = authAdmissionClass(req.method, pathname);
    const admissionAccount = admissionClass
      ? authAccountKey(req.method, pathname, body, ctx.user)
      : null;
    /** @type {null | (() => void)} */
    let releaseAdmission = null;
    const releaseAdmissionOnce = () => {
      if (!releaseAdmission) return;
      releaseAdmission();
      releaseAdmission = null;
    };
    ctx.releaseAdmission = releaseAdmissionOnce;
    try {
      if (admissionClass) releaseAdmission = authAdmission.acquire(clientIpKey(clientIp(req)), admissionClass, admissionAccount);
      const result = await route.handler(ctx);
      // Handlerns egen kaka vinner. Annars läggs uppgraderingen till, så att
      // svaret aldrig kan innehålla två __Host-kakor med olika värden.
      const responseCookies = withUpgradeCookie(result?.cookies, upgradeCookie);
      if (result?.raw) {
        res.writeHead(result.status ?? 200, {
          'Cache-Control': 'private, no-store',
          ...(result.headers || {}),
          ...(responseCookies.length ? { 'Set-Cookie': responseCookies } : {}),
        });
        res.end(result.body);
        return;
      }
      const payload = result && typeof result === 'object' && 'body' in result ? result.body : result;
      json(res, result?.status ?? 200, payload, responseCookies.length ? { 'Set-Cookie': responseCookies } : {});
    } finally {
      releaseAdmissionOnce();
    }
  } catch (caught) {
    const error = asThrown(caught);
    // Databasspärren mot raderade barnprofiler ska aldrig nås i normal drift
    // (servern kontrollerar före skrivningen), men ger ett tydligt 401 i
    // stället för 500 om en framtida kodväg missar kontrollen.
    if (String(error?.message || '').includes('LEARNER_REMOVED')) {
      json(res, 401, { error: { code: 'INVALID_SESSION', message: 'Sessionen gäller en barnprofil som inte längre finns. Logga in igen.' } });
      return;
    }
    // Kön för lösenordsberäkningar är full eller gav upp väntan. Det är en
    // tillfällig kapacitetsgräns, inte ett serverfel, och svaret är identiskt
    // oavsett vilken e-postadress som efterfrågades.
    if (error && error.code === 'SCRYPT_BUSY') {
      res.setHeader('Retry-After', String(error.retryAfter ?? 2));
      json(res, 503, { error: { code: 'SERVICE_BUSY', message: 'Servern är tillfälligt överbelastad. Försök igen om en stund.' } });
      return;
    }
    // Kroppsbudgeten är full. Begäran avvisas innan kroppen lästs, så svaret
    // är identiskt oavsett e-postadress och anslutningen stängs direkt.
    if (error && (error.code === 'BODY_BUDGET_BUSY' || error.code === 'UPLOAD_BUDGET_BUSY')) {
      res.setHeader('Retry-After', String(error.retryAfter ?? 1));
      res.setHeader('Connection', 'close');
      json(res, 503, { error: { code: 'SERVICE_BUSY', message: 'Servern är tillfälligt överbelastad. Försök igen om en stund.' } });
      res.on('finish', () => req.destroy());
      return;
    }
    // Klienten är redan borta; det finns ingen mottagare för ett svar.
    if (error && error.code === 'REQUEST_ABORTED') return;
    // En trasig cookie är klientdata och ska ge ett kontrollerat 400-svar.
    if (error && error.code === 'BAD_COOKIE' && !(error instanceof HttpError)) {
      json(res, 400, { error: { code: 'BAD_COOKIE', message: 'Cookien kunde inte tolkas. Logga in igen.' } });
      return;
    }
    if (error instanceof HttpError || error instanceof MarketplaceError) {
      // Vid för stor body, fel innehållstyp eller fel ursprung är resten av
      // förfrågan oläst. Svara och stäng sedan, så att kvarvarande bytes inte
      // kan tolkas som en ny förfrågan på samma keep-alive-anslutning.
      const unreadBody = error.status === 413 || error.status === 408 || error.code === 'BAD_JSON'
        || error.code === 'BAD_CONTENT_TYPE' || error.code === 'BAD_ORIGIN';
      if (unreadBody) res.setHeader('Connection', 'close');
      const extra = /** @type {{ extra?: Record<string, unknown> }} */ (error).extra;
      json(res, error.status, { error: { code: error.code, message: error.message, ...extra } });
      if (unreadBody) res.on('finish', () => req.destroy());
      return;
    }
    // H3.6.92: logga bara meddelandet, aldrig hela objektet (kan bära
    // request-härledd text och stack). Se docs/monitoring.md §3.
    console.error('Unhandled error:', error.message || String(caught));
    json(res, 500, { error: { code: 'SERVER_ERROR', message: 'Något gick fel på servern. Försök igen.' } });
  }
}

/**
 * Varje förfrågan hanteras i ett eget löfte. Ett fel som ändå slipper ut här
 * loggas och besvaras med 500 i stället för att bli en ohanterad rejection som
 * avslutar hela serverprocessen.
 */
const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((caught) => {
    const error = asThrown(caught);
    console.error('Unhandled request error:', error.message || String(caught));
    if (!res.headersSent) {
      json(res, 500, { error: { code: 'SERVER_ERROR', message: 'Något gick fel på servern. Försök igen.' } });
    } else {
      res.destroy();
    }
  });
});

// H3.6.73: håll lediga keep-alive-anslutningar längre än klienter och proxys
// (standard 65 s). Annars kan en klient eller proxy skicka nästa förfrågan på en
// anslutning som servern just stängt, vilket ger intermittenta
// "other side closed"/502-fel för POST-anrop som inte görs om automatiskt.
const httpTimeouts = httpTimeoutsFromEnv();
server.keepAliveTimeout = httpTimeouts.keepAliveTimeout;
server.headersTimeout = httpTimeouts.headersTimeout;

// Trasiga HTTP-meddelanden ska besvaras med 400 och stängd anslutning i stället
// för att lämna anslutningen hängande eller krascha processen.
server.on('clientError', (error, socket) => {
  if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
  else socket.destroy();
});

// Utgångna sessioner städas vid start och därefter var sjätte timme. Rutinen
// rör bara sessioner som redan är ogiltiga.
function cleanupExpiredSessions() {
  try {
    const removed = deleteExpiredSessions();
    if (removed) console.log(`Rensade ${removed} utgångna sessioner.`);
    // H3.6.97 (§10): utgångna engångstoken städades aldrig. Städningen är
    // begränsad per anrop (högst 500 rader per grupp) och rör aldrig giltiga,
    // oanvända token.
    const tokens = cleanupExpiredAuthTokens({ batchSize: 500 });
    if (tokens.expired || tokens.used) {
      console.log(`Rensade ${tokens.expired} utgångna och ${tokens.used} använda engångstoken.`);
    }
    // H3.6.97 (§3): tempfiler från en krasch städas, och en rad vars fil
    // saknas rapporteras. Inga sökvägar med användar-id loggas.
    const uploads = uploadStore.reconcile({
      /** @returns {Array<{ id: string, file_path?: string | null }>} */
      listRows: () => db.prepare('SELECT id, file_path FROM uploads').all()
        .map((row) => ({ id: String(row.id), file_path: row.file_path == null ? null : String(row.file_path) })),
    });
    if (uploads.removed.length || uploads.recovered.length || uploads.missingFiles.length) {
      console.log(`Uppladdningsstädning: ${uploads.removed.length} tempfiler borttagna, ${uploads.recovered.length} återställda, ${uploads.missingFiles.length} rader utan fil.`);
    }
    // Trunkera WAL även när inget städades: gamla sidor kan ligga kvar där.
    // TRUNCATE kan möta en pågående läsning/skrivning; då hoppar vi över i
    // stället för att vänta och blockera andra anrop.
    const checkpoint = db.prepare('PRAGMA wal_checkpoint(TRUNCATE)').get();
    if (checkpoint?.busy) console.warn('WAL-checkpoint hoppades över: databasen var upptagen.');
  } catch (caught) {
    console.error('Sessionsstädning:', asThrown(caught).message);
  }
}
cleanupExpiredSessions();
backgroundTimers.push(setInterval(cleanupExpiredSessions, 6 * 3600_000).unref());

// ADMIN_EMAIL: ge redan registrerade konton med samma adress rollen admin.
// Premium följer sedan adminrollen automatiskt (se plans.mjs).
try {
  const syncedAdmins = syncAdminRoles();
  if (syncedAdmins) console.log(`Admin: ${syncedAdmins} konto(n) fick rollen admin via ADMIN_EMAIL.`);
} catch (caught) {
  console.error('Adminroll:', asThrown(caught).message);
}

/**
 * M-02: när kravet på verifierad e-post slås på får befintliga konton inte
 * låsas ute. Konton som redan fanns när kravet aktiverades markerades en gång
 * som verifierade; kravet gäller från och med nästa registrering. Åtgärden
 * sparas som en flagga i schema_meta och körs därför aldrig om – en senare
 * registrering utan verifiering blir inte automatiskt godkänd.
 */
function grandfatherExistingAccounts() {
  if (!emailVerificationRequired()) return;
  const done = db.prepare("SELECT value FROM schema_meta WHERE key = 'email_verification_backfill'").get();
  if (done) return;
  const ts = nowIso();
  const changed = db.prepare('UPDATE users SET email_verified_at = ? WHERE email_verified_at IS NULL AND created_at <= ?')
    .run(ts, ts).changes;
  db.prepare(`INSERT INTO schema_meta (key, value) VALUES ('email_verification_backfill', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value`).run(ts);
  if (changed) {
    console.log(`E-postverifiering: ${changed} befintliga konton markerades som verifierade en gång.`);
  }
}

try {
  grandfatherExistingAccounts();
} catch (caught) {
  const error = asThrown(caught);
  console.error('E-postverifiering: kunde inte uppdatera befintliga konton:', error?.message || error);
}

// Outboxen kan ha rader kvar från en tidigare process (t.ex. ett avbrott mellan
// commit och leverans). De skickas vid start och därefter varje minut.
drainOutbox();
backgroundTimers.push(setInterval(drainOutbox, 60_000).unref());

// H3.6: fyll mutabakatskön från bevis som redan finns. Inga externa anrop görs
// här, och en stor historik kan inte blockera uppstarten.
try {
  seedReconciliationTasks();
} catch (caught) {
  const error = asThrown(caught);
  console.error('Mutabakat:', error?.message || error);
}
if (reconciliationEnabled()) {
  backgroundTimers.push(setInterval(() => {
    runBackground('Mutabakat', () => runReconciliationTick());
  }, RECONCILIATION_INTERVAL_MS).unref());
}

server.listen(PORT, HOST, () => {
  console.log(`Study Reward körs på http://${HOST}:${PORT}`);
});

// Kontrollerad avstängning. Första SIGTERM/SIGINT stänger lyssnaren, väntar in
// pågående svar och bakgrundsjobb, checkpointar WAL och stänger databasen.
// Andra signalen avslutar direkt (se server/shutdown.mjs).
const shutdown = createShutdownController({
  server,
  // Samma instans som importerades; rawDb bär node:sqlite-typen som
  // avstängningskontrollern deklarerar.
  db: rawDb,
  timeoutMs: shutdownTimeoutMs(),
  beforeDrain: () => {
    shuttingDown = true;
    for (const timer of backgroundTimers) clearInterval(timer);
    backgroundTimers.length = 0;
    // H3.7.13: väntande inloggningsfördröjningar avbryts direkt, så att
    // tömningen inte behöver vänta ut en 30-minuterstimer. Scrypt-kön rörs
    // inte här: redan accepterade förfrågningar får köras klart inom
    // tidsgränsen, och först efter tömningen avbryts eventuella rester (se
    // drainExtra).
    const cancelledDelays = loginDelayGate.cancelAll();
    console.log(`Avstängning: avbröt ${cancelledDelays} väntande inloggningsfördröjningar.`);
  },
  drainExtra: async () => {
    // HTTP-trafiken är tömd. En post som fortfarande väntar i scrypt-kön har
    // ingen klient kvar att svara (förfrågan är klar eller anslutningen är
    // stängd), så den avbryts nu i stället för att hålla en timer till
    // processens slut. Normalt är kön redan tom.
    const cancelledScrypt = cancelScryptWaiters();
    if (cancelledScrypt) {
      console.log(`Avstängning: avbröt ${cancelledScrypt} kvarvarande väntande scrypt-arbeten efter tömningen.`);
    }
    // Ett avslutande bakgrundsjobb kan i sin tur starta ett nytt (t.ex. en
    // mutabakatsomgång som köar outboxen). Loopen tömmer tills inget återstår;
    // kontrollerns tidsgräns sätter ett hårt tak.
    while (backgroundTasks.size) await Promise.allSettled([...backgroundTasks]);
    // Diagnostik utan PII: efter tömning ska inga scrypt-arbeten återstå. Om
    // tidsgränsen tvingade fram en stängning syns det här i loggen.
    const queue = scryptQueueStats();
    const queueDiagnostics = scryptQueueDiagnostics();
    const admission = authAdmission.stats();
    const body = authBodyBudget.stats();
    console.log(`Scrypt-kö vid avstängning: aktiva=${queue.active}, väntande=${queue.waiting}`);
    console.log(`Scrypt-köns mätning: uppmätt=${queueDiagnostics.measuredMs} ms, långsammaste=${queueDiagnostics.slowestMs} ms, förväntad sluttid=${queueDiagnostics.projectedFinishMs} ms, tidiga avvisningar=${queueDiagnostics.earlyRejections}, väntetidsavbrott=${queueDiagnostics.timedOutWaiters}`);
    console.log(`Admission vid avstängning: aktiva=${admission.inFlight}, låga=${admission.lowInFlight}, konton=${admission.accounts}, källor=${admission.sources}`);
    console.log(`Auth-body-budget vid avstängning: aktiva=${body.inFlight}, låga=${body.lowInFlight}, källor=${body.sources}`);
    const uploads = uploadBodyBudget.stats();
    console.log(`Upload-body-budget vid avstängning: aktiva=${uploads.inFlight}, källor=${uploads.sources}`);
  },
});
installShutdownHandlers(shutdown);
