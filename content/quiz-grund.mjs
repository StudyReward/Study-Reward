// Grundskolequiz: kopplar Lgr22-områdena till frågemodellen i quiz-standard.mjs.
//
// Området har ingen egen kapitelbank. Frågorna byggs därför av den färdiga
// lektionen: teoridelarna, begreppen, modellen, arbetsgången, det genomförda
// exemplet, missuppfattningarna och de självständiga frågorna. Varje område får
// dessutom en begreppskarta som figur, och områden med sakfigurer (biologi, kemi,
// fysik) använder dem i figurfrågor.

import { getSubjects, getAreas, resolveAreaKey } from './catalog.mjs';
import { buildLesson } from './lessons.mjs';
import { buildChapterQuiz, buildConceptMapFigure, QUIZ_TIERS } from './quiz-standard.mjs';
import { getGrundMathQuiz } from './math/index.mjs';
import { buildLanguageQuiz, languageIds } from './sprak/index.mjs';

/**
 * Lektionen från buildLesson har olika form beroende på ämne (Lgr22-mall,
 * lärarbyggd lektion, språk eller matematik). Det här är de fält som quizbygget
 * läser; alla är valfria eftersom en form kan sakna dem.
 * @typedef {{
 *   sections?: Array<{ title?: string, body?: string, paragraphs?: string[] }>,
 *   practiceSections?: Array<{ title?: string, body?: string, paragraphs?: string[] }>,
 *   conceptExplanations?: string[],
 *   intro?: string,
 *   model?: any,
 *   workedExample?: { steps?: string[] } | null,
 *   misconceptions?: Array<{ myth?: string, correction?: string }>,
 *   independentQuestions?: string[],
 *   figures?: any[],
 * }} LessonForQuiz
 */
const isLanguageSubject = (subjectId) => languageIds.includes(String(subjectId));

const cache = new Map();
const chapterCache = new Map();

function chapterFor(resolved) {
  if (chapterCache.has(resolved.key)) return chapterCache.get(resolved.key);
  // Den dynamiska lektionsformen smalnas av en gång här, så resten av filen
  // läser valfria fält utan att varje anrop behöver en egen kontroll.
  const lesson = /** @type {LessonForQuiz} */ (/** @type {unknown} */ (
    buildLesson(resolved.area, resolved.subject, { grade: resolved.grade })
  ));
  const sections = [...(lesson.sections ?? []), ...(lesson.practiceSections ?? [])]
    .map((section) => ({
      heading: String(section.title ?? '').trim(),
      paragraphs: [section.body, ...(section.paragraphs ?? [])].filter(Boolean),
    }))
    .filter((section) => section.heading && section.paragraphs.length);
  const conceptMap = buildConceptMapFigure(resolved.area.title, resolved.area.concepts ?? []);
  const chapter = {
    title: resolved.area.title,
    summary: resolved.area.summary,
    concepts: (resolved.area.concepts ?? []).filter(Boolean),
    conceptExplanations: (lesson.conceptExplanations ?? []).filter(Boolean),
    intro: [lesson.intro].filter(Boolean),
    parts: sections,
    // Grundskolans lektioner har ingen modell eller process i samma mening som
    // gymnasiekapitlen. De fält som saknas hoppas över av generatorn.
    model: lesson.model ?? null,
    process: null,
    example: lesson.workedExample?.steps?.length ? lesson.workedExample : null,
    misconceptions: (lesson.misconceptions ?? []).filter((item) => item?.myth && item?.correction),
    exam: (lesson.independentQuestions ?? []).filter(Boolean),
    inquiry: '',
    figures: [...(lesson.figures ?? []), ...(conceptMap ? [conceptMap] : [])],
  };
  chapterCache.set(resolved.key, chapter);
  return chapter;
}

function siblingsFor(resolved) {
  /** @type {any[]} */
  const siblings = [];
  for (let grade = 1; grade <= 9; grade++) {
    const subject = getSubjects('grund', String(grade)).find((item) => item.id === resolved.subject.id);
    if (!subject) continue;
    for (const area of getAreas('grund', String(grade), subject.id, String(grade)) ?? []) {
      if (area.key === resolved.key) continue;
      const sibling = resolveAreaKey(area.key);
      if (sibling) siblings.push(chapterFor(sibling));
    }
  }
  return siblings;
}

/** Hela frågesetet (30 frågor i tre nivåer) för ett grundskoleområde. */
export function getAreaQuiz(areaKey) {
  const resolved = resolveAreaKey(areaKey);
  if (!resolved) return null;
  if (cache.has(areaKey)) return cache.get(areaKey);
  // Matematik går alltid genom matematikmotorn med riktiga räkneuppgifter.
  if (resolved.subject.id === 'matematik') {
    const mathQuiz = getGrundMathQuiz(resolved);
    cache.set(areaKey, mathQuiz);
    return mathQuiz;
  }
  // Moderna språk har en egen frågemotor med betydelse, form och förståelse.
  if (isLanguageSubject(resolved.subject.id)) {
    const languageQuiz = buildLanguageQuiz({
      languageId: resolved.subject.id,
      levelId: `g${resolved.grade}`,
      areaSlug: resolved.area.slug,
      areaTitle: resolved.area.title,
    });
    // Saknas nivån i språkbanken blir svaret null i stället för en krasch.
    if (!languageQuiz) return null;
    const payload = {
      key: areaKey,
      engine: 'sprak',
      grade: resolved.grade,
      subject: { id: resolved.subject.id, name: resolved.subject.name, icon: resolved.subject.icon },
      area: { slug: resolved.area.slug, title: resolved.area.title, summary: resolved.area.summary },
      figures: 1,
      tiers: QUIZ_TIERS.map((tier) => ({ id: tier.id, name: tier.name, short: tier.short, count: tier.count, description: tier.description })),
      tierQuestions: languageQuiz.tierQuestions,
      all: languageQuiz.all,
    };
    cache.set(areaKey, payload);
    return payload;
  }
  const chapter = chapterFor(resolved);
  const quiz = buildChapterQuiz(chapter, { siblings: siblingsFor(resolved), key: areaKey });
  const payload = {
    key: areaKey,
    grade: resolved.grade,
    subject: { id: resolved.subject.id, name: resolved.subject.name, icon: resolved.subject.icon },
    area: { slug: resolved.area.slug, title: resolved.area.title, summary: resolved.area.summary },
    figures: chapter.figures.length,
    tiers: QUIZ_TIERS.map((tier) => ({ id: tier.id, name: tier.name, short: tier.short, count: tier.count, description: tier.description })),
    tierQuestions: quiz.tiers,
    all: quiz.all,
  };
  cache.set(areaKey, payload);
  return payload;
}

/** Frågor för en nivå, eller alla 30 när tier är 'alla'. */
export function areaQuizQuestions(areaKey, tier = 'alla') {
  const quiz = getAreaQuiz(areaKey);
  if (!quiz) return null;
  if (tier === 'alla' || tier === 'all') return { quiz, tier: 'alla', questions: quiz.all };
  if (!quiz.tierQuestions[tier]) return null;
  return { quiz, tier, questions: quiz.tierQuestions[tier] };
}
