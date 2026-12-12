// Teorimotor för moderna språk.
//
// Samlar de sex områdena och tre progressionsstegen per språk, slår upp
// lektioner och bygger ett kunskapstest med tio frågor ur lektionens egna
// exempel, regler, tabeller, misstag och dialog. Frågorna får alltid fyra
// svarsalternativ, ett rätt svar och förklaringar till varje alternativ.

import { TEORI_CATEGORIES, TEORI_STAGES, stageForLevel } from './teori/helpers.mjs';
import { spanskaGrammatik } from './teori/spanska-grammatik.mjs';
import { spanskaOrdforrad } from './teori/spanska-ordforrad.mjs';
import { spanskaUttal } from './teori/spanska-uttal.mjs';
import { spanskaKommunikation } from './teori/spanska-kommunikation.mjs';
import { spanskaKultur } from './teori/spanska-kultur.mjs';
import { spanskaLasforstaelse } from './teori/spanska-lasforstaelse.mjs';
import { franskaGrammatik } from './teori/franska-grammatik.mjs';
import { franskaOrdforrad } from './teori/franska-ordforrad.mjs';
import { franskaUttal } from './teori/franska-uttal.mjs';
import { franskaKommunikation } from './teori/franska-kommunikation.mjs';
import { franskaKultur } from './teori/franska-kultur.mjs';
import { franskaLasforstaelse } from './teori/franska-lasforstaelse.mjs';
import { tyskaGrammatik } from './teori/tyska-grammatik.mjs';
import { tyskaOrdforrad } from './teori/tyska-ordforrad.mjs';
import { tyskaUttal } from './teori/tyska-uttal.mjs';
import { tyskaKommunikation } from './teori/tyska-kommunikation.mjs';
import { tyskaKultur } from './teori/tyska-kultur.mjs';
import { tyskaLasforstaelse } from './teori/tyska-lasforstaelse.mjs';

const LANGUAGES = {
  spanska: {
    name: 'Spanska',
    icon: '🇪🇸',
    native: 'español',
    lessons: [spanskaGrammatik, spanskaOrdforrad, spanskaUttal, spanskaKommunikation, spanskaKultur, spanskaLasforstaelse],
  },
  franska: {
    name: 'Franska',
    icon: '🇫🇷',
    native: 'français',
    lessons: [franskaGrammatik, franskaOrdforrad, franskaUttal, franskaKommunikation, franskaKultur, franskaLasforstaelse],
  },
  tyska: {
    name: 'Tyska',
    icon: '🇩🇪',
    native: 'Deutsch',
    lessons: [tyskaGrammatik, tyskaOrdforrad, tyskaUttal, tyskaKommunikation, tyskaKultur, tyskaLasforstaelse],
  },
};

export const theoryLanguages = Object.entries(LANGUAGES).map(([id, language]) => ({
  id,
  name: language.name,
  icon: language.icon,
  native: language.native,
  lessonCount: language.lessons.flat().length,
}));

const byId = {};
for (const [id, language] of Object.entries(LANGUAGES)) {
  const lessons = language.lessons.flat().map((lesson) => ({
    ...lesson,
    id: `${lesson.category}-${lesson.slug}`,
  }));
  byId[id] = { ...language, id, lessons };
}

export function theoryLanguage(languageId) {
  return byId[String(languageId)] ?? null;
}

const words = (lesson) => {
  const chunks = [lesson.title, lesson.description, lesson.intro, ...(lesson.goals ?? []), ...(lesson.explain ?? [])];
  for (const rule of lesson.rules ?? []) chunks.push(rule.title, rule.text);
  for (const example of lesson.examples ?? []) chunks.push(example.target, example.sv, example.why, example.note);
  for (const mistake of lesson.mistakes ?? []) chunks.push(mistake.wrong, mistake.right, mistake.why);
  chunks.push(...(lesson.exceptions ?? []), ...(lesson.summary ?? []), ...(lesson.apply ?? []));
  for (const table of lesson.tables ?? []) chunks.push(table.title, table.note, ...table.rows.flat());
  for (const item of lesson.vocab ?? []) chunks.push(...item);
  for (const line of lesson.dialogue?.lines ?? []) chunks.push(...line);
  return chunks.filter(Boolean).join(' ').split(/\s+/).length;
};

const minutesFor = (lesson) => Math.max(4, Math.round(words(lesson) / 180));

function lessonCard(lesson, progressByKey, languageId) {
  const key = `sprak:${languageId}:${lesson.id}`;
  const saved = progressByKey.get(key);
  return {
    id: lesson.id,
    title: lesson.title,
    description: lesson.description,
    category: lesson.category,
    stage: lesson.stage,
    minutes: minutesFor(lesson),
    examples: (lesson.examples ?? []).length,
    vocabulary: (lesson.vocab ?? []).length,
    completed: Boolean(saved?.completed_at),
    bestScore: saved ? { correct: saved.correct, total: saved.total } : null,
  };
}

/** Översikt: språk, nivå, steg och kategorier med lektionskort. */
export function theoryOverview(languageId, levelId, progressRows = []) {
  const language = theoryLanguage(languageId);
  if (!language) return null;
  const stage = stageForLevel(levelId) ?? TEORI_STAGES[0];
  const progressByKey = new Map(progressRows.map((row) => [row.lesson_key, row]));
  const lessons = language.lessons
    .filter((lesson) => lesson.stage === stage.id)
    .map((lesson) => lessonCard(lesson, progressByKey, languageId));
  const categories = TEORI_CATEGORIES.map((category) => ({
    ...category,
    lessons: lessons.filter((lesson) => lesson.category === category.slug),
  }));
  const completed = language.lessons.filter((lesson) => {
    const saved = progressByKey.get(`sprak:${languageId}:${lesson.id}`);
    return Boolean(saved?.completed_at);
  }).length;
  return {
    language: { id: languageId, name: language.name, icon: language.icon, native: language.native },
    levelId,
    stage,
    stages: TEORI_STAGES.map((item) => ({
      ...item,
      lessonCount: language.lessons.filter((lesson) => lesson.stage === item.id).length,
      current: item.id === stage.id,
    })),
    categories,
    totals: {
      lessons: language.lessons.length,
      stageLessons: lessons.length,
      categories: categories.length,
      completed,
    },
  };
}

// ------------------------------------------------------------ kunskapstest

function shuffle(list, seed) {
  const out = [...list];
  let s = Math.abs(seed) || 7;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

function hash(text) {
  let value = 17;
  for (let i = 0; i < text.length; i++) value = (value * 31 + text.charCodeAt(i)) % 2147483647;
  return value;
}

/**
 * Bygger en fråga med fyra unika alternativ. `distractors` är en lista av
 * { text, why }. Returnerar null om fyra alternativ inte kan bildas.
 */
function makeQuestion({ type, prompt, correct, distractors, explanation, correctWhy = '', wrongWhy = '' }) {
  const ok = clean(correct);
  if (!ok) return null;
  const seen = new Set([ok.toLowerCase()]);
  const options = [{ text: ok, ok: true, why: clean(correctWhy) || clean(explanation) || ok }];
  for (const item of distractors ?? []) {
    const text = clean(item?.text ?? item);
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    options.push({ text, ok: false, why: clean(item?.why) || clean(wrongWhy) || 'Fel: det stämmer inte med lektionen.' });
    if (options.length === 4) break;
  }
  if (options.length < 4) return null;
  const mixed = shuffle(options, hash(prompt));
  return {
    type,
    prompt: clean(prompt),
    options: mixed.map((option) => option.text),
    correctIndex: mixed.findIndex((option) => option.ok),
    explanation: clean(explanation),
    optionExplanations: mixed.map((option) => option.why),
  };
}

function languagePool(language) {
  const sv = [];
  const targets = [];
  const ruleTitles = [];
  const wrongs = [];
  const vocabSv = [];
  for (const lesson of language.lessons) {
    for (const example of lesson.examples ?? []) {
      if (example.sv) sv.push(example.sv);
      if (example.target) targets.push(example.target);
    }
    for (const rule of lesson.rules ?? []) ruleTitles.push(rule.title);
    for (const mistake of lesson.mistakes ?? []) wrongs.push({ text: mistake.wrong, why: `Fel: ${mistake.why}` });
    for (const item of lesson.vocab ?? []) if (item[1]) vocabSv.push(item[1]);
  }
  const unique = (list) => [...new Map(list.map((item) => [clean(item.text ?? item).toLowerCase(), item])).values()];
  return { sv: unique(sv), ruleTitles: unique(ruleTitles), wrongs: unique(wrongs), vocabSv: unique(vocabSv) };
}

/** Tio frågor ur lektionens material, med facit och förklaringar. */
export function buildTheoryChecks(lesson, language) {
  const pool = languagePool(language);
  const questions = [];
  const usedPrompts = new Set();

  const push = (question) => {
    if (!question) return false;
    const key = question.prompt.toLowerCase();
    if (usedPrompts.has(key)) return false;
    usedPrompts.add(key);
    questions.push(question);
    return true;
  };

  const meaningQuestion = (example, index) => makeQuestion({
    type: 'betydelse',
    prompt: `Vad betyder meningen ”${example.target}”?`,
    correct: example.sv,
    distractors: [
      ...(lesson.examples ?? []).filter((item) => item.sv !== example.sv).map((item) => ({ text: item.sv, why: `Fel: det är översättningen av ”${item.target}”.` })),
      ...pool.sv.map((item) => ({ text: item, why: 'Fel: det hör till en annan mening i språket.' })),
    ],
    explanation: `”${example.target}” betyder ”${example.sv}”. ${example.why ?? ''}`.trim(),
    correctWhy: `Rätt: ${example.sv}. ${example.why ?? ''}`.trim(),
    wrongWhy: 'Fel: översättningen hör inte till meningen.',
  });

  const exampleList = lesson.examples ?? [];
  const exampleIndexes = [...new Set([0, Math.floor(exampleList.length / 2), exampleList.length - 1])];
  for (const index of exampleIndexes) {
    if (exampleList[index]) push(meaningQuestion(exampleList[index], index));
  }

  for (const rule of (lesson.rules ?? []).slice(0, 2)) {
    const example = rule.examples?.[0];
    if (!example) continue;
    push(makeQuestion({
      type: 'regel',
      prompt: `Vilken regel förklarar exemplet ”${example[0]}”?`,
      correct: rule.title,
      distractors: [
        ...(lesson.rules ?? []).filter((item) => item.title !== rule.title).map((item) => ({ text: item.title, why: `Fel: den regeln handlar om något annat.` })),
        ...pool.ruleTitles.filter((title) => title !== rule.title).map((title) => ({ text: title, why: 'Fel: regeln hör till ett annat område.' })),
      ],
      explanation: `${rule.title}: ${rule.text} Exempel: ${example[0]} – ${example[1]}.`,
      correctWhy: `Rätt: ${rule.text}`,
    }));
  }

  for (const mistake of (lesson.mistakes ?? []).slice(0, 2)) {
    push(makeQuestion({
      type: 'rätta-felet',
      prompt: 'Vilken mening är korrekt?',
      correct: mistake.right,
      distractors: [
        ...(lesson.mistakes ?? []).filter((item) => item.right !== mistake.right).map((item) => ({ text: item.wrong, why: `Fel: ${item.why}` })),
        ...pool.wrongs.filter((item) => item.text !== mistake.right).map((item) => ({ text: item.text, why: item.why })),
      ],
      explanation: `Rätt: ${mistake.right}. ${mistake.why}`,
      correctWhy: `Rätt: ${mistake.right}`,
      wrongWhy: 'Fel: meningen innehåller ett typiskt misstag.',
    }));
  }

  const vocab = lesson.vocab ?? [];
  if (vocab[0]) {
    push(makeQuestion({
      type: 'ordförråd',
      prompt: `Vad betyder ”${vocab[0][0]}”?`,
      correct: vocab[0][1],
      distractors: [
        ...vocab.slice(1).map((item) => ({ text: item[1], why: `Fel: ${item[0]} betyder ${item[1]}.` })),
        ...pool.vocabSv.map((item) => ({ text: item, why: 'Fel: ordet hör till en annan lektion.' })),
      ],
      explanation: `${vocab[0][0]} betyder ${vocab[0][1]}.`,
      correctWhy: `Rätt: ${vocab[0][1]}`,
    }));
  }

  const table = (lesson.tables ?? [])[0];
  if (table && table.rows?.length >= 3) {
    const row = table.rows.find((item) => item[1] && item[1] !== item[0]) ?? table.rows[0];
    const column = table.head?.[1] ? `”${table.head[1]}”` : 'den andra kolumnen';
    push(makeQuestion({
      type: 'tabell',
      prompt: `I tabellen ”${table.title}”: vilken form står i kolumnen ${column} för ”${row[0]}”?`,
      correct: row[1],
      distractors: [
        ...table.rows.filter((item) => item[1] && item[1] !== row[1]).map((item) => ({ text: item[1], why: `Fel: ${item[1]} hör till ”${item[0]}”.` })),
        ...exampleList.map((item) => ({ text: item.target, why: 'Fel: det är ett exempel, inte en tabellform.' })),
      ],
      explanation: `${table.title}: ${table.rows.map((item) => `${item[0]} – ${item[1]}`).join(', ')}. ${table.note ?? ''}`.trim(),
      correctWhy: `Rätt: ${row[1]} hör till ${row[0]}.`,
    }));
  }

  const dialogue = lesson.dialogue;
  if (dialogue?.lines?.length >= 4) {
    const line = dialogue.lines[0];
    const speakers = [...new Set(dialogue.lines.map((item) => item[0]))];
    const speaker = speakers.length >= 4;
    push(speaker
      ? makeQuestion({
          type: 'dialog',
          prompt: `I dialogen ”${dialogue.title}”: vem säger ”${line[1]}”?`,
          correct: line[0],
          distractors: speakers.filter((item) => item !== line[0]).map((item) => ({ text: item, why: 'Fel: repliken sägs av någon annan.' })),
          explanation: `${line[0]}: ${line[1]} – ${line[2]}`,
          correctWhy: `Rätt: ${line[0]} säger repliken.`,
        })
      : makeQuestion({
          type: 'dialog',
          prompt: `I dialogen ”${dialogue.title}”: vilken replik säger ${line[0]}?`,
          correct: line[1],
          distractors: dialogue.lines.filter((item) => item[1] !== line[1]).map((item) => ({ text: item[1], why: `Fel: den repliken säger ${item[0]}.` })),
          explanation: `${line[0]}: ${line[1]} – ${line[2]}`,
          correctWhy: `Rätt: ${line[1]}`,
        }));
  }

  // Fyll på till tio frågor om någon källa inte räckte.
  for (const example of exampleList) {
    if (questions.length >= 10) break;
    push(meaningQuestion(example, 0));
  }
  for (const item of vocab) {
    if (questions.length >= 10) break;
    push(makeQuestion({
      type: 'ordförråd',
      prompt: `Vad betyder ”${item[0]}” på svenska?`,
      correct: item[1],
      distractors: vocab.filter((other) => other[1] !== item[1]).map((other) => ({ text: other[1], why: `Fel: ${other[0]} betyder ${other[1]}.` })),
      explanation: `${item[0]} betyder ${item[1]}.`,
    }));
  }
  for (const rule of lesson.rules ?? []) {
    if (questions.length >= 10) break;
    push(makeQuestion({
      type: 'regel',
      prompt: `Vad säger regeln ”${rule.title}”?`,
      correct: rule.text,
      distractors: (lesson.rules ?? []).filter((item) => item.text !== rule.text).map((item) => ({ text: item.text, why: `Fel: det beskriver ${item.title}.` })),
      explanation: `${rule.title}: ${rule.text}`,
    }));
  }
  for (const mistake of lesson.mistakes ?? []) {
    if (questions.length >= 10) break;
    push(makeQuestion({
      type: 'rätta-felet',
      prompt: `Vilken rättelse hör till meningen ”${mistake.wrong}”?`,
      correct: mistake.right,
      distractors: (lesson.mistakes ?? []).filter((item) => item.right !== mistake.right).map((item) => ({ text: item.right, why: 'Fel: rättelsen hör till en annan mening.' })),
      explanation: `${mistake.wrong} → ${mistake.right}. ${mistake.why}`,
    }));
  }

  return questions.slice(0, 10).map((question, index) => ({
    id: `${lesson.id}-fraga-${index + 1}`,
    ...question,
  }));
}

/** Full lektion med kunskapstest och grannlektioner. */
export function theoryLesson(languageId, levelId, lessonId) {
  const language = theoryLanguage(languageId);
  if (!language) return null;
  const lesson = language.lessons.find((item) => item.id === lessonId);
  if (!lesson) return null;
  const stage = TEORI_STAGES.find((item) => item.id === lesson.stage) ?? stageForLevel(levelId) ?? TEORI_STAGES[0];
  const ordered = language.lessons.filter((item) => item.stage === lesson.stage);
  const index = ordered.findIndex((item) => item.id === lesson.id);
  const neighbour = (offset) => {
    if (ordered.length < 2) return { id: lesson.id, title: lesson.title, category: lesson.category, stage: lesson.stage };
    const item = ordered[(index + offset + ordered.length) % ordered.length];
    return item ? { id: item.id, title: item.title, category: item.category, stage: item.stage } : null;
  };
  const category = TEORI_CATEGORIES.find((item) => item.slug === lesson.category) ?? null;
  return {
    language: { id: languageId, name: language.name, icon: language.icon, native: language.native },
    levelId,
    stage,
    category,
    lesson,
    checks: buildTheoryChecks(lesson, language),
    previous: neighbour(-1),
    next: neighbour(1),
    quiz: category ? { area: category.area, title: category.title } : null,
  };
}

/** Slår upp en lektion utan nivå, används av valideringen. */
export function theoryLessonById(languageId, lessonId) {
  const language = theoryLanguage(languageId);
  if (!language) return null;
  return language.lessons.find((item) => item.id === lessonId) ?? null;
}

export { TEORI_CATEGORIES, TEORI_STAGES };
