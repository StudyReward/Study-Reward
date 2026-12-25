// Frågepoäng, prov, frågebank och utvecklingsstatistik. Allt räknas på servern
// och knyts till en "learner" – antingen kontot självt eller en barnprofil.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, newId, nowIso } from './db.mjs';
import { award, balance } from './points.mjs';
import { getAreas, getSubjects, subjectGroupFor, resolveAreaKey, lgr22 } from '../content/catalog.mjs';
import { chapterForArea, chaptersFor } from '../content/chapters.mjs';
import { getAreaQuiz } from '../content/quiz-grund.mjs';
import { getGymQuiz } from '../content/gymnasium/quiz.mjs';
import { getGymChapters, getGymSubject, getGymLevel } from '../content/gymnasium/index.mjs';
import { toPremiumQuestion, universalizeQuestion } from '../content/universal-question.mjs';

export const TIER_POINTS = { grund: 1, medel: 2, avancerad: 3 };

export const tierPoints = (tier) => TIER_POINTS[tier] ?? TIER_POINTS.grund;

export const TIER_LABELS = { grund: 'Grundläggande', medel: 'Medel', avancerad: 'Avancerad' };

export const userLearner = (id) => ({ kind: 'user', id });
export const childLearner = (id) => ({ kind: 'child', id });

/** Frågans identitet: samma fråga ger aldrig poäng två gånger. */
export function questionKeyOf(areaKey, question) {
  return `${areaKey}:${question.id ?? question.prompt}`;
}

export function learnerBalance(learner) {
  if (learner.kind === 'child') {
    return Number(db.prepare('SELECT COALESCE(SUM(delta), 0) AS total FROM child_points_ledger WHERE child_id = ?').get(learner.id)?.total ?? 0);
  }
  return balance(learner.id);
}

function addPoints(learner, points, questionKey, detail) {
  if (points <= 0) return;
  if (learner.kind === 'child') {
    db.prepare(`INSERT OR IGNORE INTO child_points_ledger (id, child_id, delta, reason, detail, dedupe_key, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .run(newId(), learner.id, points, 'Rätt svar', detail, `q:${questionKey}`, nowIso());
  } else {
    award(learner.id, points, 'Rätt svar', detail, `q:${questionKey}`);
  }
}

let transactionDepth = 0;

/**
 * Kör en funktion i en transaktion. Ett anrop inifrån en pågående transaktion
 * använder en SAVEPOINT, så att en inre misslyckad skrivning bara rullar
 * tillbaka sitt eget steg. Quiz, belöning och poäng kan därför aldrig hamna
 * halvvägs registrerade.
 */
export function withTransaction(fn) {
  const depth = transactionDepth;
  const savepoint = `sr_tx_${depth}`;
  if (depth === 0) db.exec('BEGIN IMMEDIATE');
  else db.exec(`SAVEPOINT ${savepoint}`);
  transactionDepth = depth + 1;
  try {
    const result = fn();
    if (depth === 0) db.exec('COMMIT');
    else db.exec(`RELEASE ${savepoint}`);
    return result;
  } catch (error) {
    try {
      if (depth === 0) db.exec('ROLLBACK');
      else { db.exec(`ROLLBACK TO ${savepoint}`); db.exec(`RELEASE ${savepoint}`); }
    } catch { /* transaktionen är redan avbruten */ }
    throw error;
  } finally {
    transactionDepth = depth;
  }
}

/**
 * Loggar ett svar och delar ut poäng första gången frågan besvaras rätt.
 * Ett fel svar ger alltid noll poäng, men frågan kan ge poäng senare.
 * Försöket, belöningen och poängraden skrivs i en och samma transaktion.
 */
export function recordQuestion(input) {
  return withTransaction(() => recordQuestionWrites(input));
}

function recordQuestionWrites({ learner, ownerUserId, questionKey, areaKey, subjectId, subjectName, grade, tier, correct, source }) {
  db.prepare(`INSERT INTO question_attempts
    (id, learner_kind, learner_id, owner_user_id, question_key, area_key, subject_id, subject_name, grade, tier, correct, source, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(newId(), learner.kind, learner.id, ownerUserId, questionKey, areaKey ?? null, subjectId ?? null, subjectName ?? null, grade ?? null, tier ?? null, correct ? 1 : 0, source, nowIso());
  if (!correct) return { points: 0, firstCorrect: false };
  const existing = db.prepare('SELECT points FROM question_rewards WHERE learner_kind = ? AND learner_id = ? AND question_key = ?')
    .get(learner.kind, learner.id, questionKey);
  if (existing) return { points: 0, firstCorrect: false };
  const points = tierPoints(tier);
  const inserted = db.prepare(`INSERT OR IGNORE INTO question_rewards
    (learner_kind, learner_id, question_key, points, area_key, subject_id, tier, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(learner.kind, learner.id, questionKey, points, areaKey ?? null, subjectId ?? null, tier ?? null, nowIso());
  if (!inserted.changes) return { points: 0, firstCorrect: false };
  addPoints(learner, points, questionKey, detailFor(areaKey, subjectName, tier));
  return { points, firstCorrect: true };
}

function detailFor(areaKey, subjectName, tier) {
  const [track, scope, subjectId] = String(areaKey ?? '').split(':');
  const label = subjectName || subjectId || 'Fråga';
  const grade = track === 'grund' && scope ? ` åk ${String(scope).replace('g', '')}` : '';
  return `${label}${grade} · ${TIER_LABELS[tier] ?? 'Grundläggande'}`;
}

// ---------------------------------------------------------------- kapitelprogress

/**
 * Antal besvarade frågor och andel rätt per område för en elev i ett ämne.
 * Används för att visa framsteg per kapitel och delkapitel i studie- och
 * utvecklingsvyn. Resultaten blandas aldrig mellan kapitel.
 */
export function areaProgressFor(learner, subjectId) {
  const rows = db.prepare(`SELECT area_key, correct FROM question_attempts
    WHERE learner_kind = ? AND learner_id = ? AND subject_id = ?`).all(learner.kind, learner.id, subjectId);
  const map = new Map();
  for (const row of rows) {
    if (!row.area_key) continue;
    const entry = map.get(row.area_key) ?? { answered: 0, correct: 0 };
    entry.answered += 1;
    if (row.correct) entry.correct += 1;
    map.set(row.area_key, entry);
  }
  for (const entry of map.values()) {
    entry.percent = entry.answered ? Math.round((entry.correct / entry.answered) * 100) : 0;
  }
  return map;
}

/** Summerar områdesprogress till ett kapitel. */
export function chapterProgressOf(chapter, areaProgress) {
  let answered = 0;
  let correct = 0;
  for (const area of chapter.areas) {
    const entry = areaProgress.get(area.key);
    if (!entry) continue;
    answered += entry.answered;
    correct += entry.correct;
  }
  return { answered, correct, percent: answered ? Math.round((correct / answered) * 100) : 0 };
}

// ---------------------------------------------------------------- frågebank

const bankCache = new Map();

/** Alla frågor i ett grundskoleämne för elevens årskurs. */
export function grundSubjectBank(profile, subjectId) {
  const cacheKey = `grund:${subjectId}:${profile.scope}`;
  if (bankCache.has(cacheKey)) return bankCache.get(cacheKey);
  const subject = getSubjects(profile.track, profile.scope).find((s) => s.id === subjectId);
  const areas = getAreas(profile.track, profile.scope, subjectId, profile.scope) ?? [];
  const questions = [];
  for (const area of areas) {
    const quiz = getAreaQuiz(area.key);
    const list = quiz?.all ?? [];
    for (const raw of list) {
      const question = toPremiumQuestion(universalizeQuestion(raw), {
        areaTitle: area.title,
        subjectName: subject?.name ?? subjectId,
        grade: String(profile.scope),
      });
      questions.push({
        ...question,
        key: questionKeyOf(area.key, question),
        areaKey: area.key,
        areaTitle: area.title,
        chapterKey: area.key,
        chapterTitle: chapterForArea(subjectId, area.slug)?.title ?? null,
        subjectId,
        subjectName: subject?.name ?? subjectId,
        grade: String(profile.scope),
        track: 'grund',
      });
    }
  }
  const payload = { subject: { id: subjectId, name: subject?.name ?? subjectId }, questions };
  bankCache.set(cacheKey, payload);
  return payload;
}

/** Alla frågor i ett gymnasieämne på en nivå. */
export function gymSubjectBank(subjectId, levelId) {
  const cacheKey = `gym:${subjectId}:${levelId}`;
  if (bankCache.has(cacheKey)) return bankCache.get(cacheKey);
  const subject = getGymSubject(subjectId);
  const level = getGymLevel(subjectId, levelId);
  const questions = [];
  for (const chapter of getGymChapters(subjectId, levelId)) {
    const areaKey = `gym:${subjectId}:${levelId}:${chapter.slug}`;
    const quiz = getGymQuiz(subjectId, levelId, chapter.slug);
    for (const raw of quiz?.all ?? []) {
      const question = toPremiumQuestion(universalizeQuestion(raw), {
        areaTitle: chapter.title,
        subjectName: subject?.name ?? subjectId,
        grade: level?.label ?? levelId,
      });
      questions.push({
        ...question,
        key: questionKeyOf(areaKey, question),
        areaKey,
        areaTitle: chapter.title,
        chapterKey: areaKey,
        chapterTitle: chapter.title,
        subjectId,
        subjectName: subject?.name ?? subjectId,
        grade: level?.label ?? levelId,
        track: 'gym',
      });
    }
  }
  const payload = { subject: { id: subjectId, name: subject?.name ?? subjectId, level: levelId }, questions };
  bankCache.set(cacheKey, payload);
  return payload;
}

/**
 * Antal frågor per ämne i hela grundskolan (alla årskurser). Premiummålet är
 * 1 000 frågor per ämne totalt, inte per årskurs.
 */
/** @type {Array<{ id: string, name: string, icon: string, count: number }> | null} */
let totalsCache = null;
const COUNTS_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'quiz-counts.json');
/** @returns {Array<{ id: string, name: string, icon: string, count: number }>} */
export function bankTotalsBySubject() {
  if (totalsCache) return totalsCache;
  // Den färdigräknade filen läses direkt; att generera alla frågebanker tar
  // över en minut och får aldrig blockera en förfrågan.
  try {
    const data = JSON.parse(fs.readFileSync(COUNTS_FILE, 'utf8'));
    if (Array.isArray(data.subjects) && data.subjects.length) {
      totalsCache = data.subjects;
      return data.subjects;
    }
  } catch { /* filen saknas – räkna i stället */ }
  const map = new Map();
  for (const grade of lgr22.grades) {
    for (const subject of getSubjects('grund', String(grade.grade))) {
      const entry = map.get(subject.id) ?? { id: subject.id, name: subject.name, icon: subject.icon, count: 0 };
      for (const area of subject.areas) {
        const key = `grund:g${grade.grade}:${subject.id}:${area.slug}`;
        entry.count += getAreaQuiz(key)?.all?.length ?? 0;
      }
      map.set(subject.id, entry);
    }
  }
  totalsCache = [...map.values()].sort((a, b) => b.count - a.count);
  return totalsCache;
}

/** Hur många frågor som faktiskt finns per ämne, med mål och lucka. */
export function bankOverview(profile) {
  const target = 1_000;
  if (profile.track === 'gym') return { target, track: 'gym', subjects: [] };
  const subjects = getSubjects(profile.track, profile.scope).map((subject) => {
    const bank = grundSubjectBank(profile, subject.id);
    const group = subjectGroupFor(subject.id);
    return {
      id: subject.id,
      name: subject.name,
      icon: subject.icon,
      group: group ? { id: group.id, name: group.name } : null,
      count: bank.questions.length,
      target,
      missing: Math.max(0, target - bank.questions.length),
      reached: bank.questions.length >= target,
    };
  });
  return { target, track: 'grund', subjects };
}

// ---------------------------------------------------------------- prov

export const MAX_EXAM_MINUTES = 100;

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickByTier(questions, count) {
  const byTier = { grund: [], medel: [], avancerad: [] };
  for (const question of questions) {
    const tier = TIER_POINTS[question.tier] ? question.tier : 'grund';
    byTier[tier].push(question);
  }
  /** @type {[string, number][]} */
  const plan = [
    ['grund', Math.round(count * 0.4)],
    ['medel', Math.round(count * 0.35)],
    ['avancerad', Math.round(count * 0.25)],
  ];
  const picked = [];
  const used = new Set();
  for (const [tier, wanted] of plan) {
    for (const question of shuffled(byTier[tier])) {
      if (picked.length >= count) break;
      if (picked.filter((q) => q.tier === tier).length >= wanted) break;
      if (used.has(question.key)) continue;
      picked.push(question);
      used.add(question.key);
    }
  }
  if (picked.length < count) {
    for (const question of shuffled(questions)) {
      if (picked.length >= count) break;
      if (used.has(question.key)) continue;
      picked.push(question);
      used.add(question.key);
    }
  }
  return shuffled(picked).slice(0, count);
}

/**
 * @param {{ profile: any, subjectId: string, levelId?: string | null,
 *   count?: number | string, minutes?: number | string, chapters?: string[] }} options
 */
export function buildExam({ profile, subjectId, levelId = null, count = 20, minutes = 60, chapters = [] }) {
  const safeCount = Math.min(40, Math.max(5, Number(count) || 20));
  const safeMinutes = Math.min(MAX_EXAM_MINUTES, Math.max(5, Number(minutes) || 60));
  let bank;
  if (profile.track === 'gym') {
    bank = gymSubjectBank(subjectId, levelId ?? profile.scope);
  } else {
    bank = grundSubjectBank(profile, subjectId);
  }
  if (!bank.questions.length) return null;

  // Provet kan gälla hela ämnet, ett kapitel eller flera valda kapitel.
  const wanted = (Array.isArray(chapters) ? chapters : []).map(String).filter(Boolean);
  let pool = bank.questions;
  let chapterInfo = [];
  if (wanted.length && profile.track === 'gym') {
    const level = levelId ?? profile.scope;
    const defined = new Map(getGymChapters(subjectId, level).map((chapter) => [`gym:${subjectId}:${level}:${chapter.slug}`, chapter.title]));
    const chosen = [...defined.entries()].filter(([key, title]) => wanted.includes(key) || wanted.includes(title));
    const keys = new Set(chosen.map(([key]) => key));
    pool = pool.filter((question) => keys.has(question.areaKey));
    chapterInfo = chosen.map(([key, title]) => ({ key, title }));
  } else if (wanted.length) {
    const defs = chaptersFor(Number(profile.scope), subjectId, getAreas('grund', profile.scope, subjectId) ?? []);
    const chosen = defs.filter((chapter) => wanted.includes(chapter.id) || wanted.includes(chapter.key));
    const areaKeys = new Set(chosen.flatMap((chapter) => chapter.areas.map((area) => area.key)));
    pool = pool.filter((question) => areaKeys.has(question.areaKey));
    chapterInfo = chosen.map((chapter) => ({ key: chapter.key, title: chapter.title }));
  }
  if (!pool.length) return null;
  const questions = pickByTier(pool, safeCount).map((question) => ({
    key: question.key,
    id: question.id,
    prompt: question.prompt,
    options: question.options,
    correctIndex: question.correctIndex,
    explanation: question.explanation,
    optionExplanations: question.optionExplanations ?? [],
    tier: question.tier ?? 'grund',
    figure: question.figure ?? null,
    areaKey: question.areaKey,
    areaTitle: question.areaTitle,
    chapterKey: question.areaKey,
    chapterTitle: question.chapterTitle,
    subjectId: question.subjectId,
    subjectName: question.subjectName,
  }));
  const subjectName = bank.subject.name;
  const gradeLabel = profile.track === 'gym' ? (levelId ?? profile.scope) : `Årskurs ${profile.scope}`;
  const chapterLabel = chapterInfo.length === 1 ? chapterInfo[0].title : chapterInfo.length > 1 ? `${chapterInfo.length} kapitel` : null;
  return {
    title: chapterLabel ? `${subjectName} – ${chapterLabel}` : `${subjectName} – övningsprov`,
    subjectId,
    subjectName,
    grade: gradeLabel,
    track: profile.track,
    minutes: safeMinutes,
    total: questions.length,
    chapterKeys: chapterInfo.map((chapter) => chapter.key),
    chapterTitles: chapterInfo.map((chapter) => chapter.title),
    questions,
  };
}

export function gradeExam(attempt, answers, { learner, ownerUserId }) {
  const questions = JSON.parse(attempt.questions);
  const byArea = new Map();
  const byChapter = new Map();
  const results = [];
  let correct = 0;
  let points = 0;
  questions.forEach((question, index) => {
    const raw = answers[index];
    const answer = Number.isInteger(raw) ? raw : null;
    const ok = answer === question.correctIndex;
    if (ok) correct += 1;
    const reward = recordQuestion({
      learner,
      ownerUserId,
      questionKey: question.key,
      areaKey: question.areaKey,
      subjectId: question.subjectId,
      subjectName: question.subjectName,
      grade: attempt.grade,
      tier: question.tier,
      correct: ok,
      source: 'exam',
    });
    points += reward.points;
    const bucket = byArea.get(question.areaKey) ?? { key: question.areaKey, title: question.areaTitle, total: 0, correct: 0 };
    bucket.total += 1;
    if (ok) bucket.correct += 1;
    byArea.set(question.areaKey, bucket);
    const chapterKeyValue = question.chapterKey ?? question.areaKey;
    const chapter = byChapter.get(chapterKeyValue) ?? { key: chapterKeyValue, title: question.chapterTitle ?? question.areaTitle, total: 0, correct: 0 };
    chapter.total += 1;
    if (ok) chapter.correct += 1;
    byChapter.set(chapterKeyValue, chapter);
    results.push({
      key: question.key,
      prompt: question.prompt,
      options: question.options,
      answer,
      correctIndex: question.correctIndex,
      correct: ok,
      tier: question.tier,
      areaTitle: question.areaTitle,
      explanation: question.explanation,
      optionExplanations: question.optionExplanations ?? [],
      figure: question.figure ?? null,
      pointsAwarded: reward.points,
      firstCorrect: reward.firstCorrect,
    });
  });
  const withPercent = (entry) => ({ ...entry, percent: Math.round((entry.correct / entry.total) * 100) });
  const areas = [...byArea.values()].map(withPercent);
  const chapterResults = [...byChapter.values()].map(withPercent);
  const percent = Math.round((correct / questions.length) * 100);
  return {
    correct,
    total: questions.length,
    percent,
    pointsAwarded: points,
    areas,
    chapters: chapterResults,
    results,
    grade: percent >= 90 ? 'A' : percent >= 75 ? 'C' : percent >= 60 ? 'E' : 'F',
    strengths: areas.filter((area) => area.percent >= 80).map((area) => area.title),
    focus: areas.filter((area) => area.percent < 60).map((area) => area.title),
    recommendations: recommendationsFrom(chapterResults),
  };
}

export function recommendationsFrom(areas) {
  const weak = areas.filter((area) => area.percent < 70).sort((a, b) => a.percent - b.percent).slice(0, 3);
  if (!weak.length) return ['Du behärskar det här området väl. Prova ett svårare prov eller ett annat ämne för att fortsätta utvecklas.'];
  return weak.map((area) => `Läs igenom "${area.title}" igen och gör om frågorna i grundläggande nivå innan du går vidare till medel.`);
}

// ---------------------------------------------------------------- utveckling

/** Områdets titel och kapitel, för grundskolan och gymnasiet. */
function areaInfoFor(subjectId, areaKey) {
  const raw = String(areaKey ?? '');
  if (raw.startsWith('gym:')) {
    const [, gymSubjectId, levelId, slug] = raw.split(':');
    const chapter = getGymChapters(gymSubjectId, levelId).find((item) => item.slug === slug);
    const title = chapter?.title ?? slug;
    return { areaTitle: title, chapterKey: raw, chapterTitle: title };
  }
  const resolved = resolveAreaKey(raw);
  if (!resolved) return null;
  const def = chapterForArea(subjectId ?? resolved.subject.id, resolved.area.slug);
  return {
    areaTitle: resolved.area.title,
    chapterKey: def ? `grund:g${resolved.grade}:${resolved.subject.id}:kap:${def.id}` : raw,
    chapterTitle: def?.title ?? 'Kapitel',
  };
}

export function progressOverview(profile, learner) {
  const rows = db.prepare(`SELECT subject_id, subject_name, area_key, tier, correct, created_at
    FROM question_attempts WHERE learner_kind = ? AND learner_id = ? ORDER BY created_at`).all(learner.kind, learner.id);
  const subjects = new Map();
  let answered = 0;
  let correct = 0;
  const days = new Map();
  for (const row of rows) {
    answered += 1;
    if (row.correct) correct += 1;
    const id = row.subject_id ?? 'ovrigt';
    const subject = subjects.get(id) ?? { id, name: row.subject_name ?? id, total: 0, correct: 0, areas: new Map(), chapters: new Map() };
    subject.total += 1;
    if (row.correct) subject.correct += 1;
    if (row.area_key) {
      const area = subject.areas.get(row.area_key) ?? { key: row.area_key, total: 0, correct: 0, chapterKey: null };
      area.total += 1;
      if (row.correct) area.correct += 1;
      const info = areaInfoFor(row.subject_id, row.area_key);
      if (info) {
        area.title = info.areaTitle;
        area.chapterKey = info.chapterKey;
        area.chapterTitle = info.chapterTitle;
      }
      subject.areas.set(row.area_key, area);
      if (info) {
        const chapter = subject.chapters.get(info.chapterKey) ?? { key: info.chapterKey, title: info.chapterTitle, total: 0, correct: 0, areas: new Map() };
        chapter.total += 1;
        if (row.correct) chapter.correct += 1;
        const inner = chapter.areas.get(row.area_key) ?? { key: row.area_key, title: info.areaTitle, total: 0, correct: 0 };
        inner.total += 1;
        if (row.correct) inner.correct += 1;
        chapter.areas.set(row.area_key, inner);
        subject.chapters.set(info.chapterKey, chapter);
      }
    }
    subjects.set(id, subject);
    const day = String(row.created_at).slice(0, 10);
    const bucket = days.get(day) ?? { day, total: 0, correct: 0 };
    bucket.total += 1;
    if (row.correct) bucket.correct += 1;
    days.set(day, bucket);
  }
  const subjectList = [...subjects.values()]
    .map((subject) => {
      const percentOf = (entry) => ({ ...entry, percent: Math.round((entry.correct / entry.total) * 100) });
      const areaList = [...subject.areas.values()].map((area) => ({
        ...percentOf(area),
        title: area.title ?? area.key.split(':').pop(),
      })).sort((a, b) => a.percent - b.percent);
      const chapterList = [...subject.chapters.values()].map((chapter) => ({
        ...percentOf(chapter),
        areas: [...chapter.areas.values()].map(percentOf).sort((a, b) => a.percent - b.percent),
      })).sort((a, b) => a.percent - b.percent);
      return {
        id: subject.id,
        name: subject.name,
        total: subject.total,
        correct: subject.correct,
        percent: Math.round((subject.correct / subject.total) * 100),
        areas: areaList,
        chapters: chapterList,
      };
    })
    .sort((a, b) => b.total - a.total);

  const exams = db.prepare(`SELECT id, subject_name, title, score, total, submitted_at, auto_submitted
    FROM exam_attempts WHERE learner_kind = ? AND learner_id = ? AND submitted_at IS NOT NULL
    ORDER BY submitted_at DESC LIMIT 20`).all(learner.kind, learner.id).map((row) => ({
    id: row.id,
    title: row.title,
    subject: row.subject_name,
    score: row.score,
    total: row.total,
    percent: Number(row.total) ? Math.round((Number(row.score) / Number(row.total)) * 100) : 0,
    submittedAt: row.submitted_at,
    autoSubmitted: Boolean(row.auto_submitted),
  }));

  const timeline = [...days.values()].sort((a, b) => a.day.localeCompare(b.day)).slice(-14);
  const rewards = db.prepare(`SELECT question_key, points, tier, created_at FROM question_rewards
    WHERE learner_kind = ? AND learner_id = ? ORDER BY created_at DESC LIMIT 30`).all(learner.kind, learner.id);

  return {
    // Bara elevens identitet – aldrig barnraden med förälderns id.
    learner: { kind: learner.kind, id: learner.id },
    balance: learnerBalance(learner),
    answered,
    correct,
    wrong: answered - correct,
    percent: answered ? Math.round((correct / answered) * 100) : 0,
    subjects: subjectList,
    strongest: subjectList.filter((subject) => subject.total >= 5 && subject.percent >= 70).slice(0, 3),
    weakest: subjectList.filter((subject) => subject.total >= 5 && subject.percent < 70).slice(0, 3),
    timeline,
    exams,
    recentPoints: rewards.map((row) => ({
      points: row.points,
      tier: row.tier,
      createdAt: row.created_at,
    })),
    recommendations: subjectList.length
      ? subjectList.filter((subject) => subject.percent < 70 && subject.total >= 3).slice(0, 3).map((subject) => {
        const chapter = subject.chapters[0];
        const area = chapter?.areas[0];
        return `Träna mer på ${subject.name}${chapter ? ` – börja med kapitlet "${chapter.title}"` : ''}${area ? ` och delkapitlet "${area.title}"` : ''}.`;
      })
      : ['Gör ditt första quiz så börjar utvecklingen synas här.'],
  };
}

// ---------------------------------------------------------------- studieplan

const WEEKDAYS = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];

/**
 * Regelbaserad plan som alltid fungerar, även utan AI. AI:n kan sedan skriva en
 * mer personlig text utifrån samma statistik.
 */
/**
 * @param {{ profile: any, stats: any, goal?: string, minutesPerDay?: number,
 *   daysPerWeek?: number, examDate?: string | null }} options
 */
export function buildPlan({ profile, stats, goal = '', minutesPerDay = 30, daysPerWeek = 5, examDate = null }) {
  const minutes = Math.min(180, Math.max(10, Number(minutesPerDay) || 30));
  const days = Math.min(7, Math.max(1, Number(daysPerWeek) || 5));
  const focus = stats.weakest.length
    ? stats.weakest.map((subject) => ({
      subject: subject.name,
      area: subject.areas[0]?.title ?? null,
      percent: subject.percent,
      why: `${subject.percent} % rätt hittills – mest att vinna här.`,
    }))
    : (stats.subjects.length ? [{
      subject: stats.subjects[0].name,
      area: stats.subjects[0].areas[0]?.title ?? null,
      percent: stats.subjects[0].percent,
      why: 'Fortsätt där du är – repetition befäster kunskaperna.',
    }] : [{ subject: 'Välj ämne', area: null, percent: 0, why: 'Börja med ett quiz så får planen ett tydligt fokus.' }]);

  const week = [];
  for (let i = 0; i < days; i++) {
    const item = focus[i % focus.length];
    const phase = i % 2 === 0 ? 'Läs teori och gör grundläggande frågor' : 'Träna medel och avancerade frågor';
    week.push({
      day: WEEKDAYS[i],
      minutes,
      focus: item.subject,
      area: item.area,
      tasks: [
        `${item.area ?? item.subject}: ${phase.toLowerCase()}`,
        i % 3 === 2 ? 'Gör ett kort övningsprov (10 frågor)' : 'Repetera förra passets fel svar',
      ],
    });
  }
  return {
    summary: examDate
      ? `Plan fram till ${examDate}: ${days} studiedagar i veckan, ${minutes} minuter per pass.`
      : `${days} studiedagar i veckan, ${minutes} minuter per pass.`,
    goal: goal || 'Förbättra resultaten i de ämnen där du har mest att vinna.',
    minutesPerDay: minutes,
    daysPerWeek: days,
    examDate,
    focus,
    week,
    nextStep: focus[0]
      ? `Börja med ${focus[0].subject}${focus[0].area ? ` – ${focus[0].area}` : ''}.`
      : 'Gör ett quiz först så vet vi var du står.',
    createdAt: nowIso(),
  };
}
