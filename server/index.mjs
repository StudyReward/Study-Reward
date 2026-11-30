// HTTP-server och API för Study Reward.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { db, newId, nowIso } from './db.mjs';
import {
  createUser, getUserByEmail, getUserById, createSession, destroySession, destroyAllSessions,
  sessionCookie, requestIsHttps, deleteExpiredSessions, rotateSession, userFromRequest,
  deleteAccount, SESSION_COOKIE, parseCookies,
  passwordProblem, passwordNeedsRehash, verifyPasswordOrDummy, setPassword,
  createAuthToken, consumeAuthToken, revokeAuthTokens, markEmailVerified, isEmailVerified,
  sessionTokenHash,
} from './auth.mjs';
import { attempt, checkLimit, recordFailure, resetLimit, clientIp } from './rate-limit.mjs';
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
import { chaptersFor, chapterForArea, chapterKey, parseChapterKey, chapterDefs } from '../content/chapters.mjs';
import {
  programOverview, subjectsForProgram, buildGymLesson, gymCategories, gymStudyYears, getProgram, programTypes,
  getGymSubject, getGymLevel, getGymChapters,
} from '../content/gymnasium/index.mjs';
import { getGymQuiz } from '../content/gymnasium/quiz.mjs';
import { getAreaQuiz } from '../content/quiz-grund.mjs';
import { chat, aiStatus, aiConfigured, aiLimits, systemPrompt, AiError } from './ai.mjs';
import { extractDocument } from './extract.mjs';
import { publicBaseUrl } from './origin.mjs';
import { emitWebhookEvent } from './webhooks.mjs';
import {
  PLANS, priceList, planById, planSummary, paymentsConfigured, subscriptionFor, isPremium, activate,
  createCheckout as stripeCheckout, confirmCheckout as stripeConfirm, createPremiumCode, redeemPremiumCode, aiAllowance,
  createOrder, orderById, orderPayloadById, userOrders, pendingOrders, allOrders, markOrderPaid, cancelOrder, invoiceInstructions,
  aiUsageToday, FREE_AI_MESSAGES_PER_DAY,
} from './plans.mjs';
import {
  TIER_LABELS, userLearner, childLearner, recordQuestion, learnerBalance, questionKeyOf,
  grundSubjectBank, gymSubjectBank, bankOverview, bankTotalsBySubject, buildExam, gradeExam, progressOverview,
  areaProgressFor, chapterProgressOf, buildPlan, MAX_EXAM_MINUTES,
} from './learning.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const MAX_BODY = 25 * 1024 * 1024;
const MAX_UPLOAD = 15 * 1024 * 1024;
const TIER_NAMES = { grund: 'Grundläggande', medel: 'Medelsvår', avancerad: 'Avancerad', alla: 'Alla 30' };
const PREMIUM_QUIZ_COUNTS = [10, 20, 30, 50, 100];
const PREMIUM_QUIZ_TIERS = [
  { id: 'grund', name: 'Grundläggande', points: 1 },
  { id: 'medel', name: 'Medel', points: 2 },
  { id: 'avancerad', name: 'Avancerad', points: 3 },
  { id: 'blandad', name: 'Blandad svårighetsgrad', points: null },
];
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
const STORAGE_DIR = path.join(DATA_DIR, 'uploads');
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

class HttpError extends Error {
  constructor(status, code, message, extra = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.extra = extra;
  }
}

const json = (res, status, data, headers = {}) => {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end(body);
};

// JSON-API:er behöver aldrig mer än så här; uppladdningar har egen gräns.
const MAX_JSON_BODY = 1024 * 1024;
// Stripe skickar små händelser. Taket gäller innan något buffras.
const MAX_WEBHOOK_BODY = 1024 * 1024;

/**
 * Säkerhetsheaders på alla svar (HTML, API och filer). CSP:n tillåter bara
 * egna resurser; inline-stilar behövs eftersom appen sätter style-attribut.
 * Ramskyddet kan öppnas för specifika värdar med FRAME_ANCESTORS.
 */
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
  `frame-ancestors ${String(process.env.FRAME_ANCESTORS || '').trim() || "'self'"}`,
].join('; ');

function applySecurityHeaders(req, res) {
  res.setHeader('Content-Security-Policy', CONTENT_SECURITY_POLICY);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), camera=(), microphone=()');
  // X-Frame-Options för äldre webbläsare. Utelämnas när FRAME_ANCESTORS tillåter
  // inbäddning, eftersom XFO inte kan uttrycka en lista med värdar.
  if (!String(process.env.FRAME_ANCESTORS || '').trim()) res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  // HSTS bara när anslutningen faktiskt är krypterad.
  if (requestIsHttps(req)) res.setHeader('Strict-Transport-Security', 'max-age=15552000');
}

// Rå body med hård gräns. Används av Stripe-webhooken, som behöver exakta
// bytes för signaturverifieringen.
const readRawBody = (req, limit) => new Promise((resolve, reject) => {
  let size = 0;
  let settled = false;
  const chunks = [];
  req.on('data', (chunk) => {
    if (settled) return;
    size += chunk.length;
    if (size > limit) {
      settled = true;
      req.pause();
      reject(new HttpError(413, 'TOO_LARGE', 'Förfrågan är för stor.'));
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (settled) return;
    settled = true;
    resolve(Buffer.concat(chunks));
  });
  req.on('error', (error) => {
    if (!settled) { settled = true; reject(error); }
  });
});

const readBody = (req, limit = MAX_JSON_BODY) => new Promise((resolve, reject) => {
  let size = 0;
  let settled = false;
  const chunks = [];
  req.on('data', (chunk) => {
    if (settled) return;
    size += chunk.length;
    if (size > limit) {
      // Stoppa buffringen men låt svaret skickas innan anslutningen stängs.
      settled = true;
      req.pause();
      reject(new HttpError(413, 'TOO_LARGE', limit > MAX_JSON_BODY
        ? 'Förfrågan är för stor. Maximal filstorlek är 15 MB.'
        : 'Förfrågan är för stor.'));
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (settled) return;
    settled = true;
    if (!chunks.length) return resolve({});
    try {
      resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    } catch {
      reject(new HttpError(400, 'BAD_JSON', 'Ogiltig JSON i förfrågan.'));
    }
  });
  req.on('error', (error) => {
    if (!settled) { settled = true; reject(error); }
  });
});

// Extra webbadresser som får skicka formulär till appen, t.ex. via en tunnel
// eller proxy. Sätts som kommaseparerad lista i APP_ORIGINS.
const extraOriginHosts = new Set(
  (process.env.APP_ORIGINS || '')
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((value) => {
      try {
        return new URL(value.includes('://') ? value : `https://${value}`).host.toLowerCase();
      } catch {
        return null;
      }
    })
    .filter(Boolean)
);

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

/**
 * CSRF-skydd: alla anrop som ändrar data måste komma från appens eget ursprung.
 * Origin jämförs med Host (och X-Forwarded-Host bakom proxy). Saknas Origin
 * (ovanligt i moderna webbläsare) används Referer, och Sec-Fetch-Site avvisar
 * allt som webbläsaren själv klassar som cross-site.
 */
const sameOrigin = (req) => {
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite === 'cross-site') return false;
  // Webbläsaren intygar att anropet görs från appens eget ursprung. Headern
  // sätts av webbläsaren och kan inte förfalskas av en annan sajt, så den
  // fungerar även bakom proxys som skriver om Host.
  if (fetchSite === 'same-origin') return true;

  const allowedHosts = new Set(
    [req.headers.host, headerHost(req.headers['x-forwarded-host'])].filter(Boolean)
  );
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

  // Icke-webbläsarklient (curl, API-klient) utan Origin/Referer.
  return true;
};


const publicUser = (user) => ({
  id: user.id,
  email: user.email,
  name: user.display_name,
  role: user.role,
  createdAt: user.created_at,
  emailVerified: Boolean(user.email_verified_at),
});

// ---------------------------------------------------------------- auth-skydd
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const emailVerificationRequired = () => process.env.REQUIRE_EMAIL_VERIFICATION === '1';
const emailKey = (email) => crypto.createHash('sha256').update(String(email).toLowerCase()).digest('hex').slice(0, 32);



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

/** Stoppar förfrågan om nyckeln redan är låst (används före inloggningsförsök). */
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
function sendVerificationEmail(user) {
  if (!mailConfigured()) return { delivery: 'unconfigured' };
  const base = publicBaseUrl();
  if (!base) {
    console.error('Verifieringsmejl kunde inte skickas: APP_ORIGIN saknas eller är ogiltig.');
    return { delivery: 'unconfigured' };
  }
  const token = createAuthToken(user.id, 'verify', 48 * 60);
  const link = `${base}/#/verifiera?token=${token}`;
  sendMail({
    to: user.email,
    subject: 'Verifiera din e-postadress – Study Reward',
    text: `Hej!\n\nBekräfta din e-postadress för Study Reward genom att öppna länken:\n${link}\n\nLänken gäller i 48 timmar. Om du inte skapade kontot kan du ignorera mejlet.\n`,
  }).catch(() => {});
  return { delivery: 'email' };
}

function getProfile(userId) {
  const row = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(userId);
  if (!row) return { track: 'grund', scope: '7', year: null };
  if (row.track === 'gym' && getProgram(row.program)) {
    const program = getProgram(row.program);
    const inriktning =
      program.inriktningar.find((i) => i.id === row.inriktning) ?? program.inriktningar[0] ?? null;
    return {
      track: 'gym',
      scope: row.study_year || 'GY1',
      year: row.study_year || 'GY1',
      program: program.code,
      programName: program.name,
      inriktning: inriktning?.id ?? null,
      inriktningName: inriktning?.name ?? null,
    };
  }
  if (row.track === 'grund' && /^[1-9]$/.test(String(row.scope))) {
    return { track: 'grund', scope: String(row.scope), year: null };
  }
  return { track: 'grund', scope: '7', year: null };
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

/** Det samlade svaret som gymnasievyn och startsidan bygger på. */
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

function studyDaysThisWeek(userId) {
  const week = isoWeekKey();
  const rows = db.prepare(`SELECT DISTINCT substr(started_at, 1, 10) AS day FROM study_sessions
    WHERE user_id = ? AND started_at >= ?`).all(userId, weekStartIso());
  return rows.map((r) => r.day);
}

function weekStartIso() {
  const now = new Date();
  const day = (now.getUTCDay() + 6) % 7;
  const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - day));
  return monday.toISOString().slice(0, 10);
}

function maybeAwardFiveDays(userId) {
  const days = studyDaysThisWeek(userId);
  if (days.length < 5) return { awarded: false, days: days.length };
  const result = award(userId, POINTS.fiveStudyDays, 'Studerat fem dagar samma vecka', `${days.length} studiedagar`, `week5:${isoWeekKey()}`);
  return { awarded: result.awarded, days: days.length };
}

function recordSession(userId, startedAt, endedAt, seconds, areaKeyValue, subjectId, { completed = false } = {}) {
  const id = newId();
  db.prepare(`INSERT INTO study_sessions (id, user_id, area_key, subject_id, started_at, ended_at, seconds, completed_at, points_awarded)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)`)
    .run(id, userId, areaKeyValue ?? null, subjectId ?? null, startedAt, endedAt, seconds, completed ? nowIso() : null);
  return id;
}

function timerStats(userId) {
  const rows = db.prepare(`SELECT started_at, seconds FROM study_sessions WHERE user_id = ? ORDER BY started_at DESC`).all(userId);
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
    totalSeconds += row.seconds;
    if (row.started_at >= weekStart) weekSeconds += row.seconds;
    if (row.started_at.slice(0, 10) === today) todaySeconds += row.seconds;
    const day = row.started_at.slice(0, 10);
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
    studyDaysThisWeek: studyDaysThisWeek(userId).length,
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

/** Aktiv barnprofil i sessionen, om föräldern har växlat till ett barn. */
function activeChild(ctx) {
  if (!ctx.user || !ctx.token) return null;
  const row = db.prepare('SELECT active_child_id FROM sessions WHERE token_hash = ?').get(sessionTokenHash(ctx.token));
  if (!row?.active_child_id) return null;
  return db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?')
    .get(row.active_child_id, ctx.user.id) ?? null;
}

/** Vem som studerar just nu: kontot eller en barnprofil. */
function learnerFor(ctx) {
  const child = activeChild(ctx);
  if (child) return { ...childLearner(child.id), child };
  return { ...userLearner(ctx.user.id), child: null };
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

/** Blandad svårighetsgrad: ungefär 40 % grund, 35 % medel och 25 % avancerad. */
function pickMixedQuestions(questions, count) {
  const byTier = { grund: [], medel: [], avancerad: [] };
  for (const question of questions) {
    const tier = question.tier === 'medel' || question.tier === 'avancerad' ? question.tier : 'grund';
    byTier[tier].push(question);
  }
  const plan = [
    ['grund', Math.round(count * 0.4)],
    ['medel', Math.round(count * 0.35)],
    ['avancerad', Math.round(count * 0.25)],
  ];
  const picked = [];
  const used = new Set();
  for (const [tier, wanted] of plan) {
    let taken = 0;
    for (const question of shuffleQuestions(byTier[tier])) {
      if (taken >= wanted || picked.length >= count) break;
      if (used.has(question.key)) continue;
      picked.push(question);
      used.add(question.key);
      taken += 1;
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
    throw new HttpError(402, 'PREMIUM_REQUIRED', 'Den här funktionen ingår i StudyReward Premium. Uppgradera för att låsa upp hela frågebanken, prov och studieplaner.', { upgrade: '/#/premium' });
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
  return db.prepare('SELECT COALESCE(SUM(delta), 0) AS total FROM child_points_ledger WHERE child_id = ?').get(childId).total;
}

function requireAdmin(ctx) {
  const user = requireUser(ctx);
  if (user.role !== 'admin') throw new HttpError(403, 'FORBIDDEN', 'Endast administratörer har åtkomst.');
  return user;
}

// ---------------------------------------------------------------- handlers

const handlers = {
  health: () => ({ ok: true, time: nowIso() }),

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
    return {
      user: publicUser(ctx.user),
      profile: getProfile(ctx.user.id),
      ai,
      subscription: subscriptionFor(ctx.user.id),
      premium: isPremium(ctx.user.id),
      aiAllowance: aiAllowance(ctx.user.id),
      plans: priceList(),
      security,
      child: child ? { id: child.id, name: child.name, grade: child.grade } : null,
    };
  },

  register(ctx) {
    const { email, password, name, track = 'grund', scope = '7' } = ctx.body;
    const normalized = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (normalized.length > 254 || !EMAIL_RE.test(normalized)) {
      throw new HttpError(400, 'BAD_EMAIL', 'Ange en giltig e-postadress.');
    }
    const problem = passwordProblem(password);
    if (problem) throw new HttpError(400, 'WEAK_PASSWORD', problem);
    enforceAttempt(ctx, `register:ip:${clientIp(ctx.req)}`, {
      limit: 10,
      windowMs: 10 * 60_000,
      message: 'För många konton skapas just nu. Vänta {seconds} sekunder och försök igen.',
    });
    const selection = track === 'gym' ? resolveGymSelection(ctx.body) : resolveSelection(track, scope);
    if (getUserByEmail(normalized)) throw new HttpError(409, 'EMAIL_TAKEN', 'Det finns redan ett konto med den e-postadressen.');
    const user = createUser(normalized, password, typeof name === 'string' ? name.slice(0, 60) : null);
    saveProfile(user.id, selection);
    const session = createSession(user.id);
    const verification = sendVerificationEmail(user);
    emitWebhookEvent(user.id, 'user.registered', {
      user: { id: user.id, email: user.email, name: user.display_name },
    }, { key: `user-${user.id}` });
    return {
      status: 201,
      body: {
        user: publicUser(user),
        profile: getProfile(user.id),
        emailVerification: { required: emailVerificationRequired(), delivery: verification.delivery },
      },
      cookies: [sessionCookie(session.token, { secure: requestIsHttps(ctx.req) })],
    };
  },

  login(ctx) {
    const { email, password } = ctx.body;
    const normalized = String(email ?? '').trim().toLowerCase();
    const ip = clientIp(ctx.req);
    const accountKey = `login:email:${emailKey(normalized)}`;
    const ipKey = `login:ip:${ip}`;
    guardLocked(ctx, accountKey, 'För många inloggningsförsök för den här e-postadressen. Vänta {seconds} sekunder och försök igen.');
    guardLocked(ctx, ipKey, 'För många inloggningsförsök just nu. Vänta {seconds} sekunder och försök igen.');
    const user = getUserByEmail(normalized);
    // Jämför alltid mot ett hash, även när kontot saknas, så att svarstiden
    // inte avslöjar vilka e-postadresser som finns.
    const valid = verifyPasswordOrDummy(String(password ?? ''), user?.password_hash ?? null);
    if (!user || !valid) {
      recordFailure(accountKey, { limit: 5, windowMs: 15 * 60_000 });
      recordFailure(ipKey, { limit: 50, windowMs: 15 * 60_000 });
      throw new HttpError(401, 'BAD_LOGIN', 'Fel e-postadress eller lösenord.');
    }
    if (emailVerificationRequired() && !isEmailVerified(user.id)) {
      throw new HttpError(403, 'EMAIL_NOT_VERIFIED', 'Verifiera din e-postadress innan du loggar in. Kontrollera inkorgen och skräpposten.');
    }
    resetLimit(accountKey);
    // Äldre hashformat uppgraderas tyst vid lyckad inloggning.
    if (passwordNeedsRehash(user.password_hash)) setPassword(user.id, password);
    // En session som klienten hade före inloggningen ska inte kunna leva vidare.
    const prior = parseCookies(ctx.req.headers.cookie || '')[SESSION_COOKIE];
    if (prior) destroySession(prior);
    const session = createSession(user.id);
    return {
      body: {
        user: publicUser(user),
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
    enforceAttempt(ctx, `forgot:ip:${clientIp(ctx.req)}`, {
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
    let delivery = mailConfigured() ? 'email' : 'unconfigured';
    if (user) {
      revokeAuthTokens(user.id, 'reset');
      const token = createAuthToken(user.id, 'reset', 60);
      const result = await sendMail({
        to: user.email,
        subject: 'Återställ ditt lösenord – Study Reward',
        text: `Hej!\n\nNågon har begärt att återställa lösenordet för ditt Study Reward-konto. Öppna länken för att välja ett nytt lösenord:\n${base}/#/aterstall?token=${token}\n\nLänken gäller i 60 minuter och kan bara användas en gång. Om det inte var du kan du ignorera mejlet – ditt lösenord är oförändrat.\n`,
      });
      if (!result.sent) delivery = 'unconfigured';
    }
    // Samma svar oavsett om adressen finns, så att konton inte kan räknas upp.
    return { body: { ok: true, delivery } };
  },

  resetPassword(ctx) {
    enforceAttempt(ctx, `reset:ip:${clientIp(ctx.req)}`, {
      limit: 20,
      windowMs: 15 * 60_000,
      message: 'För många försök. Vänta {seconds} sekunder och försök igen.',
    });
    const problem = passwordProblem(ctx.body.password);
    if (problem) throw new HttpError(400, 'WEAK_PASSWORD', problem);
    const userId = consumeAuthToken(String(ctx.body.token ?? ''), 'reset');
    if (!userId) throw new HttpError(400, 'BAD_TOKEN', 'Länken är ogiltig eller har gått ut. Begär en ny återställning.');
    setPassword(userId, ctx.body.password);
    // En lyckad återställning ska inte lämna kvar en inloggningsspärr.
    const account = getUserById(userId);
    if (account?.email) resetLimit(`login:email:${emailKey(account.email)}`);
    // Alla enheter loggas ut när lösenordet byts.
    destroyAllSessions(userId);
    revokeAuthTokens(userId, 'reset');
    return { body: { ok: true } };
  },

  verifyEmail(ctx) {
    const userId = consumeAuthToken(String(ctx.query.get('token') ?? ''), 'verify');
    if (!userId) throw new HttpError(400, 'BAD_TOKEN', 'Verifieringslänken är ogiltig eller har gått ut.');
    markEmailVerified(userId);
    return { body: { ok: true } };
  },

  logout(ctx) {
    destroySession(ctx.token);
    return { body: { ok: true }, cookies: [sessionCookie('', { clear: true, secure: requestIsHttps(ctx.req) })] };
  },

  deleteAccount(ctx) {
    const user = requireUser(ctx);
    // Ta bort elevens uppladdade originalfiler innan databaskontot raderas.
    const userDir = path.resolve(STORAGE_DIR, user.id);
    if (userDir.startsWith(`${STORAGE_DIR}${path.sep}`)) {
      try { fs.rmSync(userDir, { recursive: true, force: true }); } catch { /* filerna kan redan vara borta */ }
    }
    deleteAccount(user.id);
    return { body: { ok: true }, cookies: [sessionCookie('', { clear: true, secure: requestIsHttps(ctx.req) })] };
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
    return { body: { user: publicUser(user), profile, subjects: subjectsForProfile(profile), subscription: subscriptionFor(user.id) } };
  },

  home(ctx) {
    const user = requireUser(ctx);
    const profile = getProfile(user.id);
    const total = balance(user.id);
    const selected = db.prepare('SELECT area_key, selected_at FROM progress WHERE user_id = ? ORDER BY selected_at DESC').all(user.id);
    const quizzes = db.prepare('SELECT COUNT(*) AS n, COALESCE(AVG(correct_count * 1.0 / total), 0) AS avg FROM quiz_attempts WHERE user_id = ? AND submitted_at IS NOT NULL').get(user.id);
    return {
      body: {
        user: publicUser(user),
        profile,
        subjects: subjectsForProfile(profile),
        points: { total, ...levelProgress(total), history: history(user.id, 8) },
        progress: {
          selectedAreas: selected.length,
          recentAreas: selected.slice(0, 4).map((row) => {
            const area = resolveAreaKey(row.area_key);
            return area ? { key: row.area_key, subject: area.subject.name, title: area.area.title, selectedAt: row.selected_at } : null;
          }).filter(Boolean),
        },
        quizzes: { count: quizzes.n, average: Math.round(quizzes.avg * 100) },
        timer: timerStats(user.id),
        ai: aiStatus(),
        subscription: subscriptionFor(user.id),
        aiAllowance: aiAllowance(user.id),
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
    return { body: gymSelectionPayload(user.id) };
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
    return { body: { favorites: gymFavorites(user.id), ...gymSelectionPayload(user.id) } };
  },

  gymChapter(ctx) {
    const subjectId = ctx.query.get('subject');
    const levelId = ctx.query.get('level');
    const slug = ctx.query.get('chapter');
    const lesson = buildGymLesson(subjectId, levelId, slug);
    if (!lesson) throw new HttpError(404, 'NO_CHAPTER', 'Kapitlet finns inte.');
    return { body: { lesson } };
  },

  gymQuiz(ctx) {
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
    const results = set.map((q, index) => {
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
    });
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
    const levelId = requestedLevel && subject.levels?.length > 1 && subject.levels.some((item) => item.id === requestedLevel)
      ? requestedLevel
      : String(profile.scope);
    const gradeForSubject = Number(levelId) || Number(profile.scope);
    const areas = getAreas(profile.track, String(gradeForSubject), subjectId, levelId) ?? [];
    const learner = learnerFor(ctx);
    const areaProgress = areaProgressFor(learner, subjectId);
    const selected = new Set(db.prepare('SELECT area_key FROM progress WHERE user_id = ?').all(user.id).map((r) => r.area_key));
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
            ...(detailArea?.key === area.key ? { lesson: detail.lesson, exercises: detail.exercises } : {}),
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
    const rows = db.prepare(`SELECT lesson_key, correct, total, completed_at FROM theory_progress
      WHERE user_id = ? AND language_id = ?`).all(user.id, language.id);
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
    const saved = db.prepare(`SELECT correct, total, completed_at FROM theory_progress
      WHERE user_id = ? AND lesson_key = ?`).get(user.id, lessonKey) ?? null;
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
    db.prepare(`INSERT INTO theory_progress
        (id, user_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, lesson_key) DO UPDATE SET
        level_id = excluded.level_id,
        correct = excluded.correct,
        total = excluded.total,
        completed_at = COALESCE(theory_progress.completed_at, excluded.completed_at),
        updated_at = excluded.updated_at`)
      .run(newId(), user.id, lessonKey, language.id, levelId, correct, total, ts, ts);
    // Teorin ger inga poäng; poängen kommer från de kopplade övningarna.
    return {
      body: {
        saved: true,
        lessonKey,
        correct,
        total,
        completedAt: ts,
        pointsAwarded: 0,
        balance: balance(user.id),
      },
    };
  },

  selectArea(ctx) {
    const user = requireUser(ctx);
    const profile = getProfile(user.id);
    const area = areaInProfile(profile, ctx.body.key);
    if (!area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    const existing = db.prepare('SELECT 1 FROM progress WHERE user_id = ? AND area_key = ?').get(user.id, area.key);
    if (!existing) {
      db.prepare('INSERT INTO progress (user_id, area_key, subject_id, selected_at) VALUES (?, ?, ?, ?)')
        .run(user.id, area.key, area.subject.id, nowIso());
    }
    // Att välja eller läsa ett område ger inga poäng; poängen kommer från frågor.
    return {
      body: {
        area: { key: area.key, title: area.area.title, summary: area.area.summary, concepts: area.area.concepts },
        pointsAwarded: 0,
        alreadySelected: Boolean(existing),
        balance: balance(user.id),
      },
    };
  },

  startSession(ctx) {
    const user = requireUser(ctx);
    const profile = getProfile(user.id);
    const area = ctx.body.key ? areaInProfile(profile, ctx.body.key) : null;
    if (ctx.body.key && !area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    const id = newId();
    db.prepare(`INSERT INTO study_sessions (id, user_id, area_key, subject_id, started_at, seconds) VALUES (?, ?, ?, ?, ?, 0)`)
      .run(id, user.id, area?.key ?? null, area?.subject.id ?? null, nowIso());
    return { body: { id, startedAt: nowIso() }, status: 201 };
  },

  completeSession(ctx) {
    const user = requireUser(ctx);
    const session = db.prepare('SELECT * FROM study_sessions WHERE id = ? AND user_id = ?').get(ctx.body.id, user.id);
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
    return { body: { pointsAwarded: 0, capped: false, seconds, balance: balance(user.id), timer: timerStats(user.id) } };
  },

  timerStats(ctx) {
    const user = requireUser(ctx);
    return { body: timerStats(user.id) };
  },

  saveTimer(ctx) {
    const user = requireUser(ctx);
    const seconds = Number(ctx.body.seconds);
    if (!Number.isFinite(seconds) || seconds < 10 || seconds > 12 * 3600) {
      throw new HttpError(400, 'BAD_DURATION', 'Studietiden måste vara mellan 10 sekunder och 12 timmar.');
    }
    let area = null;
    if (ctx.body.key) {
      area = areaInProfile(getProfile(user.id), ctx.body.key);
      if (!area) throw new HttpError(400, 'BAD_AREA', 'Studieområdet matchar inte din valda nivå.');
    }
    const ended = new Date();
    const started = new Date(ended.getTime() - seconds * 1000);
    recordSession(user.id, started.toISOString(), ended.toISOString(), Math.round(seconds), area?.key ?? null, area?.subject.id ?? null);
    return { body: { ok: true, timer: timerStats(user.id) } };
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
          difficulty: tierNames.get(q.tier) ?? TIER_NAMES[q.tier] ?? q.difficulty ?? 'medel',
          ...(q.figure ? { figure: q.figure } : {}),
        })),
      },
    };
  },

  submitQuiz(ctx) {
    const user = requireUser(ctx);
    const attempt = db.prepare('SELECT * FROM quiz_attempts WHERE id = ? AND user_id = ?').get(ctx.params.id, user.id);
    if (!attempt) throw new HttpError(404, 'NO_QUIZ', 'Quizet hittades inte.');
    if (attempt.submitted_at) throw new HttpError(409, 'ALREADY_SUBMITTED', 'Quizet är redan rättat.');
    const answers = Array.isArray(ctx.body.answers) ? ctx.body.answers : [];
    const questions = JSON.parse(attempt.questions);
    if (answers.length !== questions.length) throw new HttpError(400, 'BAD_ANSWERS', 'Du måste svara på alla frågor.');
    const learner = attempt.learner_kind === 'child' && attempt.learner_id
      ? { kind: 'child', id: attempt.learner_id }
      : { kind: 'user', id: user.id };
    const areaInfo = resolveAreaKey(attempt.area_key);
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
    db.prepare('UPDATE quiz_attempts SET answers = ?, correct_count = ?, points_awarded = ?, submitted_at = ? WHERE id = ?')
      .run(JSON.stringify(answers), correct, earned, nowIso(), attempt.id);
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
        learner,
      },
    };
  },

  quizHistory(ctx) {
    const user = requireUser(ctx);
    return {
      body: {
        attempts: db.prepare(`SELECT id, area_key, chapter_title, correct_count, total, points_awarded, created_at, submitted_at
          FROM quiz_attempts WHERE user_id = ? AND submitted_at IS NOT NULL ORDER BY created_at DESC LIMIT 25`).all(user.id)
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
    const best = quizzes.reduce((top, quiz) => (!top || quiz.percent > top.percent ? quiz : top), null);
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
          difficulty: TIER_NAMES[question.tier] ?? question.tier ?? 'Medelsvår',
          areaTitle: question.areaTitle ?? null,
          ...(question.figure ? { figure: question.figure } : {}),
        })),
      },
    };
  },

  rewards(ctx) {
    const user = requireUser(ctx);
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
    } catch (error) {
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
    const rows = db.prepare('SELECT id, role, content, created_at FROM chat_messages WHERE user_id = ? ORDER BY created_at DESC LIMIT 20').all(user.id).reverse();
    const ids = rows.map((m) => m.id);
    const links = ids.length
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
        allowance: aiAllowance(user.id),
      },
    };
  },

  async sendChat(ctx) {
    const user = requireUser(ctx);
    const message = String(ctx.body.message ?? '').trim();
    if (!message) throw new HttpError(400, 'EMPTY', 'Skriv en fråga först.');
    if (message.length > 4000) throw new HttpError(400, 'TOO_LONG', 'Frågan är för lång. Max 4000 tecken.');
    const profile = getProfile(user.id);
    let area = null;
    if (ctx.body.key) area = areaInProfile(profile, ctx.body.key);

    const ids = Array.isArray(ctx.body.uploadIds)
      ? [...new Set(ctx.body.uploadIds.filter((id) => typeof id === 'string'))].slice(0, 5)
      : [];
    const attachments = ids
      .map((id) => db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(id, user.id))
      .filter(Boolean);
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
    const allowance = aiAllowance(user.id);
    if (allowance.remaining <= 0) {
      throw new HttpError(
        429,
        'AI_LIMIT',
        allowance.premium
          ? `Du har nått dagens trygghetsgräns (${allowance.limit} svar). Den återställs vid midnatt svensk tid.`
          : `Du har använt dagens ${FREE_AI_MESSAGES_PER_DAY} gratismeddelanden. Premium ger obegränsad AI-chatt. Gränsen återställs vid midnatt svensk tid.`,
        allowance.premium ? {} : { upgrade: '/#/premium' },
      );
    }
    if (allowance.lastMinute >= allowance.perMinute) {
      throw new HttpError(429, 'AI_RATE', 'Du skickar frågor väldigt snabbt. Vänta en minut och fortsätt sedan.');
    }

    const messageId = newId();
    db.prepare('INSERT INTO chat_messages (id, user_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(messageId, user.id, 'user', message, area?.key ?? null, nowIso());
    for (const attachment of attachments) {
      db.prepare('INSERT OR IGNORE INTO chat_message_uploads (message_id, upload_id) VALUES (?, ?)').run(messageId, attachment.id);
    }

    // Poäng ges endast för rätta svar på frågor – att chatta ger inga poäng.
    const reward = 0;

    const context = db.prepare('SELECT role, content FROM chat_messages WHERE user_id = ? ORDER BY created_at DESC LIMIT ?').all(user.id, limits.maxHistory).reverse();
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
    const materialText = attachments
      .filter((a) => a.text_content)
      .map((a) => `--- ${a.name} ---\n${a.text_content.slice(0, 20_000)}`)
      .join('\n\n')
      .slice(0, materialBudget);

    const prompt = [
      { role: 'system', content: `${systemPrompt(profile, area)}${attachments.length ? ` Eleven har bifogat ${attachments.length} fil(er): ${attachments.map((a) => a.name).join(', ')}.` : ''}` },
    ];
    if (materialText) {
      prompt.push({ role: 'system', content: `Material som eleven har bifogat. Använd det som primär källa och citera korta utdrag när det hjälper:\n\n${materialText}` });
    }
    prompt.push(...context.map((m) => ({ role: m.role, content: String(m.content).slice(0, limits.maxMessageChars) })));
    prompt.push({
      role: 'user',
      content: imageParts.length ? [{ type: 'text', text: message }, ...imageParts] : message,
    });

    let reply;
    try {
      reply = await chat(prompt, { maxTokens: 1200, hasImages: imageParts.length > 0 });
    } catch (error) {
      if (error instanceof AiError) {
        throw new HttpError(error.status, error.code, error.message);
      }
      throw error;
    }
    db.prepare('INSERT INTO chat_messages (id, user_id, role, content, area_key, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(newId(), user.id, 'assistant', reply, area?.key ?? null, nowIso());
    return {
      body: {
        reply,
        pointsAwarded: reward,
        balance: balance(user.id),
        ai: aiStatus(),
        allowance: aiAllowance(user.id),
        attachments: attachments.map((a) => ({ id: a.id, name: a.name, kind: a.kind })),
      },
    };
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
    return {
      raw: true,
      body: fs.readFileSync(file),
      headers: {
        'Content-Type': MIME_BY_KIND[upload.kind] || 'application/octet-stream',
        'Content-Disposition': `inline; filename="${filename}"`,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    };
  },

  async uploadMaterial(ctx) {
    const user = requireUser(ctx);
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
    const storedMime = MIME_BY_KIND[kind];
    const duplicate = db.prepare('SELECT id FROM uploads WHERE user_id = ? AND name = ? AND size = ?').get(user.id, cleanName, buffer.length);
    if (duplicate) throw new HttpError(409, 'DUPLICATE', 'Filen är redan uppladdad.');

    let extracted = { text: null, pages: null };
    if (!IMAGE_KINDS.has(kind)) {
      try {
        extracted = await extractDocument(buffer, kind);
      } catch {
        throw new HttpError(422, 'EXTRACT_FAILED', `Kunde inte läsa "${cleanName.slice(0, 80)}". Kontrollera att filen inte är skadad eller lösenordsskyddad.`);
      }
    }
    const text = extracted.text ? extracted.text.slice(0, 200_000) : null;
    const hash = crypto.createHash('sha256').update(buffer).digest('hex');
    const id = newId();
    const storedName = `${id}.${EXT_KINDS.has(ext) ? (ext === 'jpeg' ? 'jpg' : ext) : kind}`;
    const filePath = path.join(user.id, storedName);
    fs.mkdirSync(path.join(STORAGE_DIR, user.id), { recursive: true });
    fs.writeFileSync(path.join(STORAGE_DIR, filePath), buffer);
    db.prepare('INSERT INTO uploads (id, user_id, name, mime, kind, size, text_content, file_path, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(id, user.id, cleanName, storedMime, kind, buffer.length, text, filePath, nowIso());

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
    const upload = db.prepare('SELECT * FROM uploads WHERE id = ? AND user_id = ?').get(ctx.params.id, user.id);
    if (!upload) throw new HttpError(404, 'NO_UPLOAD', 'Materialet hittades inte.');
    if (!upload.text_content) {
      throw new HttpError(422, 'NO_TEXT', 'Materialet innehåller ingen läsbar text. Ladda upp en textbaserad fil, eller bifoga bilden i chatten och ställ frågan där.');
    }
    const profile = getProfile(user.id);
    const limits = aiLimits();
    const prompt = [
      { role: 'system', content: `${systemPrompt(profile, null)} Du ska skapa exakt fem flervalsfrågor (fyra alternativ) som bara bygger på det material eleven laddat upp. Svara ENDAST med JSON i formatet {"questions":[{"prompt":"...","options":["..","..","..",".."],"correctIndex":0,"explanation":"..."}]}.` },
      { role: 'user', content: `Materialet "${upload.name}":\n\n${upload.text_content.slice(0, limits.materialChars)}` },
    ];
    let raw;
    try {
      raw = await chat(prompt, { temperature: 0.2, maxTokens: 1600, hasImages: false });
    } catch (error) {
      if (error instanceof AiError) throw new HttpError(error.status, error.code, error.message);
      throw error;
    }
    const parsed = parseQuestions(raw);
    if (!parsed) throw new HttpError(502, 'AI_BAD_JSON', 'AI:n kunde inte skapa frågor från materialet. Försök igen.');
    const id = newId();
    db.prepare('INSERT INTO material_question_sets (id, user_id, upload_id, area_key, questions, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, user.id, upload.id, ctx.body?.key ?? null, JSON.stringify(parsed), nowIso());
    return {
      status: 201,
      body: { id, questions: parsed.map((q) => ({ id: q.id, prompt: q.prompt, options: q.options })) },
    };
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
    return {
      body: {
        subscription: subscriptionFor(user.id),
        paymentsConfigured: paymentsConfigured(),
        invoice: invoiceInstructions(),
        orders: userOrders(user.id),
        pending: pendingOrders(user.id),
        aiAllowance: aiAllowance(user.id),
      },
    };
  },

  async checkout(ctx) {
    const user = requireUser(ctx);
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
    // En ny order varje gång; gamla obetalda ordrar städas bort nedan.
    for (const old of pendingOrders(user.id)) cancelOrder(old.id, user.id);
    const order = createOrder(user.id, plan.id, method);
    if (method === 'invoice') {
      return { status: 201, body: { order, invoice: invoiceInstructions(), plan: planSummary(plan), payment: { method: 'invoice' } } };
    }
    const origin = (() => {
      const header = ctx.req.headers.origin;
      if (header) return header.replace(/\/$/, '');
      return `http://${ctx.req.headers.host || 'localhost'}`;
    })();
    try {
      const session = await stripeCheckout(user.id, plan.id, origin, user.email, order.id);
      db.prepare('UPDATE payment_orders SET provider_ref = ? WHERE id = ?').run(session.id, order.id);
      return { body: { url: session.url, sessionId: session.id, plan: planSummary(plan), order: orderPayloadById(order.id) } };
    } catch (error) {
      console.error('Stripe checkout:', error.message);
      cancelOrder(order.id, user.id);
      throw new HttpError(502, 'PAYMENT_ERROR', 'Betalningssteget kunde inte öppnas. Försök igen om en stund.');
    }
  },

  orders(ctx) {
    const user = requireUser(ctx);
    return { body: { orders: userOrders(user.id), invoice: invoiceInstructions(), paymentsConfigured: paymentsConfigured() } };
  },

  cancelOrder(ctx) {
    const user = requireUser(ctx);
    const cancelled = cancelOrder(ctx.params.id, user.id);
    if (!cancelled) throw new HttpError(404, 'NO_ORDER', 'Ordern hittades inte.');
    return { body: { order: cancelled } };
  },

  async subscriptionConfirm(ctx) {
    const user = requireUser(ctx);
    if (!paymentsConfigured()) throw new HttpError(503, 'PAYMENTS_NOT_CONFIGURED', 'Betalningar är inte aktiverade ännu.');
    try {
      const result = await stripeConfirm(user.id, String(ctx.body.sessionId ?? ''));
      return { body: { ...result, paymentsConfigured: true } };
    } catch (error) {
      console.error('Stripe confirm:', error.message);
      throw new HttpError(502, 'PAYMENT_ERROR', 'Betalningen kunde inte bekräftas. Kontakta support om beloppet har dragits.');
    }
  },

  redeemCode(ctx) {
    const user = requireUser(ctx);
    const result = redeemPremiumCode(user.id, ctx.body.code);
    if (!result.ok) {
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
    const results = answers.map((entry) => {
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
    }).filter(Boolean);
    return { body: { results, pointsAwarded: points, balance: learnerBalance(learner) } };
  },

  // ------------------------------------------------------------ premiumquiz

  /** Valen i den separata Quiz-delen: nivå, ämne, område och faktiska frågeantal. */
  premiumQuizOptions(ctx) {
    requirePremium(ctx);
    const profile = profileFor(ctx);
    const mode = profile.track === 'gym' ? 'gym' : 'grund';
    const grades = mode === 'grund'
      ? lgr22.grades.map((grade) => ({ id: String(grade.grade), name: grade.label }))
      : [];
    const requestedGrade = String(ctx.query.get('grade') ?? '');
    const grade = mode === 'grund'
      ? (/^[1-9]$/.test(requestedGrade) ? requestedGrade : profile.scope)
      : null;
    const subjects = mode === 'grund' ? grundQuizSubjects(grade) : gymQuizSubjects(profile);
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
      const chosen = subjects.find((subject) => subject.key === rawSubject);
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
      const grade = /^[1-9]$/.test(String(ctx.body.grade ?? '')) ? String(ctx.body.grade) : profile.scope;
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
    const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ? AND owner_user_id = ?').get(ctx.params.id, user.id);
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
    const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ? AND owner_user_id = ?').get(ctx.params.id, user.id);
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
    const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ? AND owner_user_id = ?').get(ctx.params.id, user.id);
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
    const result = gradeExam(attempt, answers, { learner, ownerUserId: user.id });
    db.prepare(`UPDATE exam_attempts SET answers = ?, score = ?, points_awarded = ?, submitted_at = ?, auto_submitted = ? WHERE id = ?`)
      .run(JSON.stringify(answers), result.correct, result.pointsAwarded, nowIso(), expired ? 1 : 0, attempt.id);
    return {
      body: {
        result: { ...result, autoSubmitted: expired, minutesUsed: Math.round(elapsed / 60) },
        balance: learnerBalance(learner),
      },
    };
  },

  // ------------------------------------------------------------ studieplan

  studyPlan(ctx) {
    const user = requireUser(ctx);
    requirePremium(ctx);
    const row = db.prepare('SELECT * FROM study_plans WHERE user_id = ? ORDER BY updated_at DESC LIMIT 1').get(user.id);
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
    if (aiConfigured()) {
      try {
        const prompt = [
          { role: 'system', content: 'Du är StudyRewards studieplanerare för svenska elever. Svara ENDAST med JSON: {"summary":"...","goal":"...","focus":[{"subject":"...","area":"...","why":"..."}],"week":[{"day":"Måndag","minutes":30,"focus":"...","area":"...","tasks":["...","..."]}],"nextStep":"..."}. Planen ska vara realistisk, uppmuntrande och bygga på statistiken.' },
          { role: 'user', content: JSON.stringify({ elev: { arskurs: profile.scope, program: profile.program ?? null, namn: ctx.user.display_name ?? null }, mal: settings.goal, tidPerDag: settings.minutesPerDay, dagarPerVecka: settings.daysPerWeek, provdatum: settings.examDate, statistik: { procent: stats.percent, besvarade: stats.answered, svagast: stats.weakest, starkast: stats.strongest } }) },
        ];
        const raw = await chat(prompt, { temperature: 0.3, maxTokens: 1400 });
        const parsed = parseStudyPlan(raw, plan);
        if (parsed) { plan = parsed; source = 'ai'; }
      } catch (error) {
        console.error('Studieplan AI:', error.message);
      }
    }
    const id = newId();
    const ts = nowIso();
    db.prepare(`INSERT INTO study_plans (id, user_id, goal, minutes_per_day, days_per_week, next_exam_date, plan, source, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, user.id, settings.goal, plan.minutesPerDay, plan.daysPerWeek, settings.examDate, JSON.stringify({ ...plan, source, updatedAt: ts }), source, ts, ts);
    return { status: 201, body: { plan: { id, ...plan, source, updatedAt: ts } } };
  },

  // ------------------------------------------------------------ utveckling

  progress(ctx) {
    const user = requireUser(ctx);
    const profile = profileFor(ctx);
    const learner = learnerFor(ctx);
    return { body: { ...progressOverview(profile, learner), premium: isPremium(user.id), profile } };
  },

  // ------------------------------------------------------------ förälder

  parent(ctx) {
    const user = requireUser(ctx);
    const active = activeChild(ctx);
    const allChildren = db.prepare('SELECT * FROM children WHERE parent_user_id = ? ORDER BY created_at').all(user.id);
    const children = (active ? allChildren.filter((row) => row.id === active.id) : allChildren).map((row) => ({
      id: row.id, name: row.name, grade: row.grade, createdAt: row.created_at, points: childPoints(row.id),
    }));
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
    const count = db.prepare('SELECT COUNT(*) AS n FROM children WHERE parent_user_id = ?').get(user.id).n;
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
    db.prepare('DELETE FROM children WHERE id = ?').run(child.id);
    db.prepare('UPDATE sessions SET active_child_id = NULL WHERE active_child_id = ?').run(child.id);
    return { body: { ok: true } };
  },

  activeChild(ctx) {
    const user = requireUser(ctx);
    const childId = ctx.body.childId ? String(ctx.body.childId) : null;
    // Ett barn får lämna sin profil men inte byta till en syskons profil.
    if (childId && activeChild(ctx)) {
      throw new HttpError(403, 'CHILD_MODE', 'Byt till vuxens konto för att välja en annan barnprofil.');
    }
    if (childId) {
      const child = db.prepare('SELECT * FROM children WHERE id = ? AND parent_user_id = ?').get(childId, user.id);
      if (!child) throw new HttpError(404, 'NO_CHILD', 'Barnprofilen hittades inte.');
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
      } catch (error) {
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
    requireAdmin(ctx);
    try {
      const result = markOrderPaid(ctx.params.id, { note: String(ctx.body.note ?? '').slice(0, 200) || 'Betalning bekräftad av administratör' });
      return { body: { order: result.order, already: result.already } };
    } catch (error) {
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

  adminPremiumCodes(ctx) {
    requireAdmin(ctx);
    return {
      body: {
        codes: db.prepare('SELECT code, plan_id, note, created_at, used_by, used_at FROM premium_codes ORDER BY created_at DESC LIMIT 50').all()
          .map((row) => ({ code: row.code, planId: row.plan_id, note: row.note, createdAt: row.created_at, usedAt: row.used_at })),
        paymentsConfigured: paymentsConfigured(),
      },
    };
  },

  createPremiumCodeHandler(ctx) {
    requireAdmin(ctx);
    const plan = planById(String(ctx.body.planId ?? '1m'));
    if (!plan) throw new HttpError(400, 'BAD_PLAN', 'Välj 1, 3 eller 6 månader.');
    const count = Math.min(10, Math.max(1, Number(ctx.body.count) || 1));
    const codes = [];
    for (let i = 0; i < count; i++) codes.push(createPremiumCode(plan.id, String(ctx.body.note ?? '').slice(0, 100) || null));
    return { status: 201, body: { codes, planId: plan.id } };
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
};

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

const ROUTES = [
  ['GET', '/api/health', handlers.health, { public: true }],
  ['GET', '/api/content', handlers.content, { public: true }],
  ['GET', '/api/auth/me', handlers.me, { public: true }],
  ['POST', '/api/auth/register', handlers.register, { public: true }],
  ['POST', '/api/auth/login', handlers.login, { public: true }],
  ['POST', '/api/auth/logout', handlers.logout, { public: true }],
  ['POST', '/api/auth/forgot', handlers.forgotPassword, { public: true }],
  ['POST', '/api/auth/reset', handlers.resetPassword, { public: true }],
  ['GET', '/api/auth/verify', handlers.verifyEmail, { public: true }],
  ['DELETE', '/api/auth/account', handlers.deleteAccount],
  ['GET', '/api/profile', handlers.profile],
  ['PUT', '/api/profile', handlers.updateProfile],
  ['GET', '/api/gym/programs', handlers.gymPrograms],
  ['GET', '/api/gym/programs/:code', handlers.gymProgram],
  ['GET', '/api/gym/selection', handlers.gymSelection],
  ['PUT', '/api/gym/selection', handlers.updateGymSelection],
  ['PUT', '/api/gym/subjects', handlers.gymSubjectChoice],
  ['PUT', '/api/gym/favorites', handlers.gymFavorite],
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
  ['GET', '/api/uploads', handlers.listUploads],
  ['POST', '/api/uploads', handlers.uploadMaterial],
  ['GET', '/api/uploads/:id', handlers.getUpload],
  ['GET', '/api/uploads/:id/file', handlers.uploadFile],
  ['DELETE', '/api/uploads/:id', handlers.deleteUpload],
  ['POST', '/api/uploads/:id/questions', handlers.materialQuestions],
  ['POST', '/api/uploads/:id/questions/:setId/submit', handlers.submitMaterialQuestions],
  ['GET', '/api/plans', handlers.plans, { public: true }],
  ['GET', '/api/subscription', handlers.subscription],
  ['POST', '/api/subscription/checkout', handlers.checkout],
  ['POST', '/api/subscription/confirm', handlers.subscriptionConfirm],
  ['POST', '/api/subscription/redeem', handlers.redeemCode],
  ['GET', '/api/subscription/orders', handlers.orders],
  ['POST', '/api/subscription/orders/:id/cancel', handlers.cancelOrder],
  ['GET', '/api/admin/orders', handlers.adminOrders],
  ['POST', '/api/admin/orders/:id/paid', handlers.markOrderPaidHandler],
  ['POST', '/api/admin/orders/:id/cancel', handlers.adminCancelOrder],
  ['GET', '/api/premium/overview', handlers.premiumOverview, { public: true }],
  ['GET', '/api/premium/bank', handlers.premiumBank],
  ['POST', '/api/premium/bank/submit', handlers.premiumBankSubmit],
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
  ['GET', '/api/parent', handlers.parent],
  ['POST', '/api/parent/children', handlers.createChild],
  ['PUT', '/api/parent/children/:id', handlers.updateChild],
  ['DELETE', '/api/parent/children/:id', handlers.deleteChild],
  ['POST', '/api/parent/active-child', handlers.activeChild],
  ['POST', '/api/parent/rewards', handlers.createChildReward],
  ['PUT', '/api/parent/rewards/:id', handlers.updateChildReward],
  ['DELETE', '/api/parent/rewards/:id', handlers.deleteChildReward],
  ['POST', '/api/parent/requests', handlers.requestChildReward],
  ['POST', '/api/parent/requests/:id/decide', handlers.decideChildReward],
  ['GET', '/api/admin/premium-codes', handlers.adminPremiumCodes],
  ['POST', '/api/admin/premium-codes', handlers.createPremiumCodeHandler],
  ['GET', '/api/admin/offers', handlers.adminOffers],
  ['POST', '/api/admin/offers', handlers.createOffer],
  ['PUT', '/api/admin/offers/:id', handlers.updateOffer],
  ['DELETE', '/api/admin/offers/:id', handlers.deleteOffer],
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

function serveStatic(req, res, pathname) {
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const filePath = path.join(PUBLIC_DIR, relative);
  if (!filePath.startsWith(PUBLIC_DIR)) {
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
    fs.createReadStream(filePath).pipe(res);
  });
}

/**
 * Stripe-webhook. Signaturen verifieras med STRIPE_WEBHOOK_SECRET innan något
 * aktiveras. Endpointen tar rå bodyn eftersom signaturen räknas på exakta bytes.
 */
async function handleStripeWebhook(req, res) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    json(res, 503, { error: { code: 'WEBHOOK_NOT_CONFIGURED', message: 'STRIPE_WEBHOOK_SECRET saknas.' } });
    return;
  }
  // Avvisa för stora förfrågningar redan på Content-Length, innan kroppen läses.
  const declared = Number(req.headers['content-length'] || 0);
  if (Number.isFinite(declared) && declared > MAX_WEBHOOK_BODY) {
    res.setHeader('Connection', 'close');
    json(res, 413, { error: { code: 'TOO_LARGE', message: 'Förfrågan är för stor.' } });
    res.on('finish', () => req.destroy());
    return;
  }
  let rawBuffer;
  try {
    rawBuffer = await readRawBody(req, MAX_WEBHOOK_BODY);
  } catch (error) {
    if (error instanceof HttpError && error.status === 413) {
      res.setHeader('Connection', 'close');
      json(res, 413, { error: { code: 'TOO_LARGE', message: 'Förfrågan är för stor.' } });
      res.on('finish', () => req.destroy());
      return;
    }
    throw error;
  }
  const raw = rawBuffer.toString('utf8');
  const header = String(req.headers['stripe-signature'] || '');
  const parts = Object.fromEntries(header.split(',').map((part) => part.split('=')));
  const timestamp = Number(parts.t);
  const signature = String(parts.v1 || '');
  if (!timestamp || !signature) {
    json(res, 400, { error: { code: 'BAD_SIGNATURE', message: 'Signaturen saknas.' } });
    return;
  }
  if (Math.abs(Date.now() / 1000 - timestamp) > 300) {
    json(res, 400, { error: { code: 'STALE_SIGNATURE', message: 'Signaturen är för gammal.' } });
    return;
  }
  const expected = crypto.createHmac('sha256', secret).update(`${timestamp}.${raw}`).digest('hex');
  const expectedBuffer = Buffer.from(expected, 'utf8');
  const signatureBuffer = Buffer.from(signature, 'utf8');
  if (expectedBuffer.length !== signatureBuffer.length || !crypto.timingSafeEqual(expectedBuffer, signatureBuffer)) {
    json(res, 400, { error: { code: 'BAD_SIGNATURE', message: 'Signaturen stämmer inte.' } });
    return;
  }
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    json(res, 400, { error: { code: 'BAD_JSON', message: 'Ogiltig JSON.' } });
    return;
  }
  try {
    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
      const session = event.data?.object ?? {};
      const orderId = session.metadata?.order_id;
      if (orderId && session.payment_status === 'paid') {
        markOrderPaid(orderId, { providerRef: session.id, note: 'Stripe-webhook' });
      }
    }
  } catch (error) {
    console.error('Stripe webhook:', error.message);
    json(res, 500, { error: { code: 'WEBHOOK_ERROR', message: 'Kunde inte hantera händelsen.' } });
    return;
  }
  json(res, 200, { received: true });
}

const server = http.createServer(async (req, res) => {
  applySecurityHeaders(req, res);
  if (String(req.url || '').length > 8192) {
    json(res, 414, { error: { code: 'URI_TOO_LONG', message: 'Adressen är för lång.' } });
    return;
  }
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  if (pathname === '/api/webhooks/stripe' && req.method === 'POST') {
    try {
      await handleStripeWebhook(req, res);
    } catch (error) {
      console.error('Stripe webhook:', error?.message || error);
      if (!res.headersSent) {
        json(res, 500, { error: { code: 'WEBHOOK_ERROR', message: 'Kunde inte hantera händelsen.' } });
      }
    }
    return;
  }

  if (!pathname.startsWith('/api/')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
    serveStatic(req, res, pathname);
    return;
  }

  const route = matchRoute(req.method, pathname);
  if (!route) { json(res, 404, { error: { code: 'NOT_FOUND', message: 'Saknas.' } }); return; }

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
    const body = req.method === 'GET' ? {} : await readBody(req, isUpload ? MAX_BODY : MAX_JSON_BODY);
    const auth = userFromRequest(req);
    const ctx = {
      req, res, body, params: route.params, query: url.searchParams,
      user: auth?.user ?? null, token: auth?.token ?? (parseCookies(req.headers.cookie || '')[SESSION_COOKIE] ?? null),
    };
    if (!route.opts?.public && !ctx.user) throw new HttpError(401, 'UNAUTHENTICATED', 'Du måste vara inloggad.');
    const result = await route.handler(ctx);
    if (result?.raw) {
      res.writeHead(result.status ?? 200, {
        'Cache-Control': 'private, no-store',
        ...(result.headers || {}),
        ...(result.cookies ? { 'Set-Cookie': result.cookies } : {}),
      });
      res.end(result.body);
      return;
    }
    const payload = result && typeof result === 'object' && 'body' in result ? result.body : result;
    json(res, result?.status ?? 200, payload, result?.cookies ? { 'Set-Cookie': result.cookies } : {});
  } catch (error) {
    if (error instanceof HttpError) {
      // Vid för stor body är resten av förfrågan oläst: svara och stäng sedan.
      if (error.status === 413) res.setHeader('Connection', 'close');
      json(res, error.status, { error: { code: error.code, message: error.message, ...error.extra } });
      if (error.status === 413) res.on('finish', () => req.destroy());
      return;
    }
    console.error('Unhandled error:', error);
    json(res, 500, { error: { code: 'SERVER_ERROR', message: 'Något gick fel på servern. Försök igen.' } });
  }
});

// Utgångna sessioner städas vid start och därefter var sjätte timme. Rutinen
// rör bara sessioner som redan är ogiltiga.
function cleanupExpiredSessions() {
  try {
    const removed = deleteExpiredSessions();
    if (removed) console.log(`Rensade ${removed} utgångna sessioner.`);
    // Trunkera WAL även när inget städades: gamla sidor kan ligga kvar där.
    // TRUNCATE kan möta en pågående läsning/skrivning; då hoppar vi över i
    // stället för att vänta och blockera andra anrop.
    const checkpoint = db.prepare('PRAGMA wal_checkpoint(TRUNCATE)').get();
    if (checkpoint?.busy) console.warn('WAL-checkpoint hoppades över: databasen var upptagen.');
  } catch (error) {
    console.error('Sessionsstädning:', error.message);
  }
}
cleanupExpiredSessions();
setInterval(cleanupExpiredSessions, 6 * 3600_000).unref();

server.listen(PORT, HOST, () => {
  console.log(`Study Reward körs på http://${HOST}:${PORT}`);
});
