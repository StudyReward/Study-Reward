// Poängmotorn. Alla poäng skrivs till en server-side liggare med ett unikt
// dedupe-nyckel per aktivitet, så samma aktivitet aldrig kan ge poäng två gånger.
import { db, newId, nowIso } from './db.mjs';

export const POINTS = {
  chatQuestion: 10,
  upload: 20,
  quizCorrect: 20,
  quizPerfectBonus: 50,
  newArea: 30,
  studySession: 100,
  fiveStudyDays: 50,
};

// Dagliga tak som skyddar mot att poäng samlas in genom upprepning.
export const DAILY_CAPS = {
  chatRewarded: 10,
  uploadsRewarded: 10,
  quizzesPerArea: 3,
};

export const LEVELS = [
  { level: 1, points: 1000, reward: '10 % rabatt' },
  { level: 2, points: 2500, reward: '20 % rabatt' },
  { level: 3, points: 5000, reward: 'Större belöning eller presentkort' },
];

export function award(userId, delta, reason, detail, dedupeKey) {
  if (!Number.isInteger(delta) || delta === 0) return { awarded: false, delta: 0 };
  const result = db.prepare(
    'INSERT OR IGNORE INTO points_ledger (id, user_id, delta, reason, detail, dedupe_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
  ).run(newId(), userId, delta, reason, detail ?? null, dedupeKey, nowIso());
  return { awarded: result.changes > 0, delta: result.changes > 0 ? delta : 0 };
}

export function balance(userId) {
  // SUM ger alltid ett tal; Number() beskriver det för typkontrollen.
  return Number(db.prepare('SELECT COALESCE(SUM(delta), 0) AS total FROM points_ledger WHERE user_id = ?').get(userId)?.total ?? 0);
}

export function history(userId, limit = 50) {
  return db.prepare('SELECT delta, reason, detail, created_at FROM points_ledger WHERE user_id = ? ORDER BY created_at DESC LIMIT ?')
    .all(userId, limit);
}

export function levelProgress(total) {
  const next = LEVELS.find((l) => total < l.points) ?? null;
  const current = [...LEVELS].reverse().find((l) => total >= l.points) ?? null;
  const floor = current ? current.points : 0;
  const ceiling = next ? next.points : LEVELS[LEVELS.length - 1].points;
  const progress = next ? Math.min(100, Math.round(((total - floor) / (ceiling - floor)) * 100)) : 100;
  return {
    currentLevel: current?.level ?? 0,
    currentReward: current?.reward ?? 'Ingen nivå ännu',
    nextLevel: next?.level ?? null,
    nextAt: next?.points ?? null,
    pointsToNext: next ? next.points - total : 0,
    progress,
  };
}

/** Number of points awarded today for a reason prefix, used for daily caps. */
export function awardedToday(userId, reasonPrefix) {
  const day = new Date().toISOString().slice(0, 10);
  const row = db.prepare(
    "SELECT COUNT(*) AS n FROM points_ledger WHERE user_id = ? AND reason LIKE ? AND created_at LIKE ?",
  ).get(userId, `${reasonPrefix}%`, `${day}%`);
  return row?.n ?? 0;
}

/** Monday-based ISO week key, e.g. 2026-W45. */
export function isoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  // getTime() ger samma millisekundskillnad som Date-subtraktion, men utan att
  // typen blir en Date i en aritmetisk operation.
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

export function dayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}
