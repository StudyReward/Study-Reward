// Kopplar matematikområden och matematikkurser till den gemensamma
// matematikmotorn. Alla matematikfrågor i appen går genom den här filen, så att
// gamla procedurgenererade matematikfrågor inte längre används.

import { buildMathQuiz, MATH_TIERS, MATH_TIER_IDS } from './engine.mjs';
import { universalizeMathQuiz, UNIVERSAL_TYPES } from '../universal-question.mjs';

/**
 * Slug-/titelregler. Tuplen skrivs ut så att `pattern` är en RegExp och
 * `families` en stränglista; utan den blir varje element `RegExp | string[]`.
 * @type {Array<[RegExp, string[]]>}
 */
const RULES = [
  [/komplex/, ['complex']],
  [/trigonometri|enhetscirkeln|sinus|cosinus/, ['trigonometry']],
  [/differential/, ['differential']],
  [/integral|areaberakning/, ['integrals']],
  [/derivat|andringshastighet|optimering|funktionsstudier/, ['derivatives']],
  [/logaritm|exponential|potensfunktion/, ['functions']],
  [/brak|decimaltal|decimal/, ['fractions']],
  [/procent|ranta|lan|forandring|tillvaxt|privatekonomi/, ['percent']],
  [/sannolikhet|slump|chans|kombinatorik/, ['probability']],
  [/statistik|spridning|medelvarde|tabell|diagram|uppfoljning/, ['statistics']],
  [/talfoljd|monster/, ['sequences', 'algebra']],
  [/algebra|uttryck|ekvation|obekanta|likhetstecknet|formel/, ['algebra']],
  [/funktion|grafer|linjar|modell/, ['functions', 'algebra']],
  [/geometri|area|omkrets|volym|vinkel|pythagoras|kongruens|likformighet|symmetri|former|konstruktion|matning|enheter|harledda/, ['geometry']],
  [/skala|ritning|proportional/, ['proportional']],
  [/multiplikation|division|uppstallning|fyra-raknesatt/, ['number']],
  [/taluppfattning|talsymbol|talsystem|positionssystem|negativa|reella|stora-tal|avrundning|rakneregl|rakna|grundpotens|potens|rotter|olika-former|rimlighet|dubbelt|halften/, ['number', 'algebra']],
  [/tid|klockan|kalender/, ['number']],
  [/pengar/, ['number', 'percent']],
  [/programmering|algoritm|kalkylark|digitala/, ['number', 'functions']],
  [/bevis|resonemang|problemlosning|fragor|modellering/, ['algebra', 'functions', 'number']],
];

const DEFAULT_FOCUS = ['number', 'algebra', 'geometry'];

/** Väljer familjer utifrån kapitlets slug och titel. */
export function focusFor({ slug = '', title = '' } = {}) {
  const text = `${slug} ${title}`.toLowerCase();
  // Några kapitel har ett så tydligt eget moment att de inte ska blandas upp.
  if (/differential/.test(text)) return ['differential'];
  if (/integral/.test(text)) return ['integrals'];
  if (/trigonometriska-ekvationer/.test(text)) return ['trigequations'];
  const focus = [];
  for (const [pattern, families] of RULES) {
    if (!pattern.test(text)) continue;
    for (const family of families) if (!focus.includes(family)) focus.push(family);
  }
  return focus.length ? focus : DEFAULT_FOCUS;
}

const tierMeta = () => MATH_TIERS.map(({ id, name, short, count, description }) => ({ id, name, short, count, description }));

/** Quizpayload för ett grundskoleområde i matematik. */
export function getGrundMathQuiz(resolved) {
  const focus = focusFor(resolved.area);
  const stage = resolved.grade <= 3 ? 1 : resolved.grade <= 6 ? 2 : 3;
  const quiz = universalizeMathQuiz(buildMathQuiz({ key: resolved.key, focus, stage }));
  return {
    key: resolved.key,
    grade: resolved.grade,
    subject: { id: resolved.subject.id, name: resolved.subject.name, icon: resolved.subject.icon },
    area: { slug: resolved.area.slug, title: resolved.area.title, summary: resolved.area.summary },
    figures: 0,
    engine: 'matematik',
    focus,
    tiers: tierMeta(),
    types: UNIVERSAL_TYPES,
    tierQuestions: quiz.tiers,
    all: quiz.all,
  };
}

/** Quizpayload för ett gymnasiekapitel i matematik. */
export function getGymMathQuiz({ subjectId, levelId, slug, chapter }) {
  const focus = focusFor(chapter);
  const quiz = universalizeMathQuiz(buildMathQuiz({ key: `gym:${subjectId}:${levelId}:${slug}`, focus, stage: 4 }));
  return {
    key: `gym:${subjectId}:${levelId}:${slug}`,
    engine: 'matematik',
    focus,
    tiers: tierMeta(),
    types: UNIVERSAL_TYPES,
    tierQuestions: quiz.tiers,
    all: quiz.all,
  };
}

export { MATH_TIERS, MATH_TIER_IDS };
