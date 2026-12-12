// Gymnasiequiz: kopplar kapitelbankerna till frågemodellen i quiz-standard.mjs.
//
// Varje kapitel får 30 frågor i tre nivåer. Felalternativen hämtas från andra
// kapitel i samma ämne, så att de är sakligt nära men tydligt fel.

import { getGymChapter, getGymChapters, getGymSubject, getGymLevel } from './index.mjs';
import { buildChapterQuiz, QUIZ_TIERS, QUIZ_TIER_IDS } from '../quiz-standard.mjs';
import { getGymMathQuiz } from '../math/index.mjs';
import { buildLanguageQuiz, languageIds } from '../sprak/index.mjs';

const isLanguageSubject = (subjectId) => languageIds.includes(String(subjectId));

const cache = new Map();

function siblingsFor(subjectId, levelId, slug) {
  /** @type {any[]} */
  const siblings = [];
  for (const level of getGymSubject(subjectId)?.levels ?? []) {
    for (const chapter of getGymChapters(subjectId, level.id)) {
      if (level.id === levelId && chapter.slug === slug) continue;
      const full = getGymChapter(subjectId, level.id, chapter.slug);
      if (full) siblings.push(full);
    }
  }
  return siblings;
}

/** Hela frågesetet för ett kapitel, eller null om kapitlet inte finns. */
export function getGymQuiz(subjectId, levelId, slug) {
  const chapter = getGymChapter(subjectId, levelId, slug);
  if (!chapter) return null;
  const key = `gym:${subjectId}:${levelId}:${slug}`;
  if (cache.has(key)) return cache.get(key);
  const subject = getGymSubject(subjectId);
  const level = getGymLevel(subjectId, levelId);
  // Moderna språk har en egen frågemotor med betydelse, form och förståelse.
  if (isLanguageSubject(subjectId)) {
    const languageQuiz = buildLanguageQuiz({ languageId: subjectId, levelId, areaSlug: slug, areaTitle: chapter.title });
    // Språkdata kan sakna nivån (t.ex. en ny levelId). Tidigare kraschade
    // anropet då på `languageQuiz.tierQuestions`; nu blir svaret null i stället.
    if (!languageQuiz) return null;
    const payload = {
      key,
      engine: 'sprak',
      subject: { id: subject.id, name: subject.name, icon: subject.icon },
      level: { id: level.id, name: level.label, points: level.points },
      chapter: { slug, title: chapter.title, summary: chapter.summary },
      tiers: QUIZ_TIERS.map((tier) => ({ id: tier.id, name: tier.name, short: tier.short, count: tier.count, description: tier.description })),
      tierQuestions: languageQuiz.tierQuestions,
      all: languageQuiz.all,
    };
    cache.set(key, payload);
    return payload;
  }
  // Matematik använder matematikmotorn i stället för den allmänna frågemodellen.
  if (String(subjectId).startsWith('matematik')) {
    const math = getGymMathQuiz({ subjectId, levelId, slug, chapter });
    const payload = {
      key,
      engine: 'matematik',
      subject: { id: subject.id, name: subject.name, icon: subject.icon },
      level: { id: level.id, name: level.label, points: level.points },
      chapter: { slug, title: chapter.title, summary: chapter.summary },
      focus: math.focus,
      tiers: math.tiers,
      tierQuestions: math.tierQuestions,
      all: math.all,
    };
    cache.set(key, payload);
    return payload;
  }
  const quiz = buildChapterQuiz(chapter, { siblings: siblingsFor(subjectId, levelId, slug), key });
  const payload = {
    key,
    subject: { id: subject.id, name: subject.name, icon: subject.icon },
    level: { id: level.id, name: level.label, points: level.points },
    chapter: { slug, title: chapter.title, summary: chapter.summary },
    tiers: QUIZ_TIERS.map((tier) => ({ id: tier.id, name: tier.name, short: tier.short, count: tier.count, description: tier.description })),
    tierQuestions: quiz.tiers,
    all: quiz.all,
  };
  cache.set(key, payload);
  return payload;
}

/** Frågor för en nivå, eller alla 30 när tier är 'alla'. */
export function gymQuizQuestions(subjectId, levelId, slug, tier = 'alla') {
  const quiz = getGymQuiz(subjectId, levelId, slug);
  if (!quiz) return null;
  if (tier === 'alla' || tier === 'all') {
    return { quiz, tier: 'alla', questions: quiz.all };
  }
  if (!QUIZ_TIER_IDS.includes(tier)) return null;
  return { quiz, tier, questions: quiz.tierQuestions[tier] };
}

export { QUIZ_TIERS };
