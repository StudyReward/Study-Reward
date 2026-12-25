// Frågor som prövar förståelse av områdets begrepp: definitioner, exempel,
// påståenden och gränsdragningar. Alla frågor har fyra alternativ och en
// förklaring som knyter an till begreppsförklaringen.

import { getAreas } from '../catalog.mjs';
import { getConceptEntry } from './index.mjs';
import { universalType, typeName } from '../universal-question.mjs';

const cap = (value) => (value ? value.charAt(0).toUpperCase() + value.slice(1) : value);

function definitionOf(text) {
  const value = String(text);
  const at = value.indexOf('Exempel:');
  return (at === -1 ? value : value.slice(0, at)).trim();
}

function exampleOf(text) {
  const value = String(text);
  const at = value.indexOf('Exempel:');
  return at === -1 ? '' : value.slice(at + 8).trim();
}

function rotate(list, offset) {
  if (!list.length) return list;
  const start = offset % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

function optionsFor(correct, pool, offset) {
  const others = [];
  for (const item of rotate(pool, offset)) {
    if (item && item !== correct && !others.includes(item)) others.push(item);
    if (others.length === 3) break;
  }
  const all = [correct, ...others];
  const shift = offset % all.length;
  return [...all.slice(shift), ...all.slice(0, shift)];
}

function question(prompt, correct, pool, explanation, difficulty, type, offset) {
  const options = optionsFor(correct, pool, offset);
  if (options.length !== 4 || new Set(options).size !== 4) return null;
  const typeId = universalType(type);
  return {
    prompt,
    options,
    correctIndex: options.indexOf(correct),
    explanation,
    difficulty,
    tier: difficulty === 'fordjupning' ? 'avancerad' : difficulty,
    type: typeId,
    typeName: typeName(typeId),
    optionExplanations: options.map((option) => (option === correct ? `Rätt: ${explanation}` : 'Fel: alternativet stämmer inte med områdets innehåll.')),
  };
}

function entriesFor(area, subjectId) {
  return (area.concepts || [])
    .map((term) => ({ term, text: getConceptEntry(subjectId, term) }))
    .filter((entry) => Boolean(entry.text));
}

function siblingEntriesFor(resolved) {
  const areas = getAreas('grund', resolved.grade, resolved.subject.id, String(resolved.grade)) ?? [];
  const own = new Set((resolved.area.concepts || []).map((term) => term.toLowerCase()));
  const terms = [];
  for (const sibling of areas) {
    if (sibling.key === resolved.key) continue;
    for (const term of sibling.concepts || []) {
      const key = term.toLowerCase();
      if (!own.has(key) && !terms.some((item) => item.toLowerCase() === key)) terms.push(term);
    }
  }
  return terms
    .map((term) => ({ term, text: getConceptEntry(resolved.subject.id, term) }))
    .filter((entry) => Boolean(entry.text));
}

function areaQuestions(resolved, siblings) {
  const { area, subject } = resolved;
  const siblingTitles = siblings.map((item) => item.title).filter((title) => title !== area.title);
  const siblingSummaries = siblings.map((item) => item.summary).filter(Boolean);
  const ownTerms = area.concepts || [];
  const siblingTerms = siblings.flatMap((item) => item.concepts || []).filter((term) => !ownTerms.includes(term));
  const firstStep = 'Läs hela texten eller exemplet och beskriv vad du ser';
  const questions = [
    question(
      `Vilken beskrivning passar området "${area.title}"?`,
      area.summary,
      siblingSummaries,
      `${area.title}: ${area.summary}`,
      'grund',
      'område',
      0,
    ),
    question(
      `Vilket område beskrivs så här: "${area.summary}"?`,
      area.title,
      siblingTitles,
      `Beskrivningen hör till ${area.title}.`,
      'grund',
      'område',
      1,
    ),
    question(
      `Vilket begrepp är ett nyckelbegrepp i området "${area.title}"?`,
      ownTerms[0],
      siblingTerms,
      `${ownTerms[0]} är ett nyckelbegrepp i ${area.title}.`,
      'grund',
      'område',
      2,
    ),
    question(
      `Vilket begrepp hör INTE till området "${area.title}"?`,
      siblingTerms[0],
      ownTerms.slice(0, 4),
      `${siblingTerms[0]} hör till ett annat område i ${subject.name}.`,
      'medel',
      'område',
      3,
    ),
    question(
      `Vad är en rimlig första handling när du arbetar med "${area.title}"?`,
      firstStep,
      [
        'Gissa svaret och leta sedan efter ett citat som passar',
        'Lära sig alla begrepp utantill utan exempel',
        'Jämföra med ett annat ämne innan du läst området',
      ],
      `I ${area.title} börjar du med att undersöka helheten innan du drar slutsatser. ${firstStep}.`,
      'medel',
      'metod',
      4,
    ),
    question(
      `Vilket påstående om området "${area.title}" stämmer?`,
      `${area.title} handlar om ${area.summary.charAt(0).toLowerCase()}${area.summary.slice(1)}`,
      siblingSummaries.map((summary) => `Ett annat område handlar om ${summary.charAt(0).toLowerCase()}${summary.slice(1)}`),
      `Det stämmer: ${area.summary}`,
      'medel',
      'område',
      5,
    ),
  ];
  for (const term of ownTerms.slice(0, 3)) {
    const otherTerm = ownTerms.find((item) => item !== term);
    if (!otherTerm) continue;
    questions.push(question(
      `Vilket begrepp hör till området "${area.title}" förutom ${term}?`,
      otherTerm,
      siblingTerms,
      `Både ${term} och ${otherTerm} är nyckelbegrepp i ${area.title}.`,
      'grund',
      'område',
      6,
    ));
  }

  return questions.filter(Boolean);
}

/**
 * Builds 30 questions for a non-mathematics area from its reviewed concept
 * explanations. Returns null when the area has too few reviewed concepts.
 */
export function buildTeachingQuestions(resolved, count = 30) {
  if (!resolved?.area || !resolved?.subject) return null;
  const entries = entriesFor(resolved.area, resolved.subject.id);
  if (entries.length < 2) return null;
  const siblings = siblingEntriesFor(resolved);
  const { area } = resolved;
  const termPool = [...new Set([...entries.map((entry) => entry.term), ...siblings.map((entry) => entry.term)])];
  const definitionPool = [...new Set([...entries, ...siblings].map((entry) => definitionOf(entry.text)))];
  const examplePool = [...new Set([...entries, ...siblings].map((entry) => exampleOf(entry.text)).filter(Boolean))];
  const questions = [];

  const push = (item) => {
    if (!item) return;
    if (questions.some((existing) => existing.prompt === item.prompt)) return;
    questions.push(item);
  };

  let round = 0;
  while (questions.length < count && round < 160) {
    const entry = entries[round % entries.length];
    const other = entries[(round + 1) % entries.length];
    const definition = definitionOf(entry.text);
    const example = exampleOf(entry.text);
    const difficulty = round % 3 === 0 ? 'grund' : round % 3 === 1 ? 'medel' : 'fordjupning';
    const variant = round % 10;

    if (variant === 0) {
      push(question(
        `Vilket begrepp beskrivs: "${definition}"?`,
        entry.term,
        termPool,
        `${cap(entry.term)}: ${entry.text}`,
        difficulty,
        'begrepp',
        round,
      ));
    } else if (variant === 1) {
      push(question(
        `Vad betyder ${entry.term} i området ${area.title}?`,
        definition,
        definitionPool,
        `${cap(entry.term)}: ${entry.text}`,
        difficulty,
        'begrepp',
        round,
      ));
    } else if (variant === 2) {
      push(example ? question(
        `Vilket begrepp hör ihop med exemplet: "${example}"?`,
        entry.term,
        termPool,
        `${cap(entry.term)}: ${entry.text}`,
        difficulty,
        'exempel',
        round,
      ) : question(
        `Vilken förklaring passar begreppet ${entry.term}?`,
        definition,
        definitionPool,
        `${cap(entry.term)}: ${entry.text}`,
        difficulty,
        'begrepp',
        round,
      ));
    } else if (variant === 3) {
      push(question(
        `Vilket påstående stämmer om ${entry.term}?`,
        entry.text,
        [...entries, ...siblings].filter((item) => item.term !== entry.term).map((item) => item.text),
        `Det stämmer: ${entry.text}`,
        difficulty,
        'påstående',
        round,
      ));
    } else if (variant === 4) {
      push(example ? question(
        `Vilket exempel hör till ${entry.term}?`,
        example,
        examplePool.filter((item) => item !== example),
        `${cap(entry.term)}: ${entry.text}`,
        difficulty,
        'exempel',
        round,
      ) : question(
        `Vilket påstående beskriver ${entry.term}?`,
        entry.text,
        [...entries, ...siblings].filter((item) => item.term !== entry.term).map((item) => item.text),
        `Det stämmer: ${entry.text}`,
        difficulty,
        'påstående',
        round,
      ));
    } else if (variant === 5) {
      push(question(
        `Vilken förklaring hör INTE till ${entry.term}?`,
        definitionOf(other.text),
        [definition, ...definitionPool.filter((item) => item !== definitionOf(other.text))],
        `${entry.term} beskrivs som: ${definition}. Den valda förklaringen hör till ${other.term}.`,
        difficulty,
        'skillnad',
        round,
      ));
    } else if (variant === 6) {
      push(question(
        `Vilket begrepp hör till samma område som ${other.term}?`,
        entry.term,
        siblings.map((item) => item.term),
        `Både ${entry.term} och ${other.term} är nyckelbegrepp i ${area.title}.`,
        difficulty,
        'sammanhang',
        round,
      ));
    } else if (variant === 7) {
      push(question(
        `Vilket begrepp hör ihop med ${entry.term} i området ${area.title}?`,
        other.term,
        siblings.map((item) => item.term),
        `Både ${entry.term} och ${other.term} behövs för att förklara ${area.title.toLowerCase()}.`,
        difficulty,
        'sammanhang',
        round,
      ));
    } else if (variant === 8) {
      push(question(
        `Vilket begrepp är också ett nyckelbegrepp i ${area.title}, vid sidan av ${entry.term}?`,
        other.term,
        siblings.map((item) => item.term),
        `${other.term} är ett nyckelbegrepp i ${area.title}. ${other.text}`,
        difficulty,
        'område',
        round,
      ));
    } else {
      push(example ? question(
        `Vilket påstående om exemplet "${example}" stämmer?`,
        entry.text,
        [...entries, ...siblings].filter((item) => item.term !== entry.term).map((item) => item.text),
        `Exemplet hör till ${entry.term}: ${entry.text}`,
        difficulty,
        'exempel',
        round,
      ) : question(
        `Vilken mening sammanfattar ${entry.term}?`,
        entry.text,
        [...entries, ...siblings].filter((item) => item.term !== entry.term).map((item) => item.text),
        `${cap(entry.term)}: ${entry.text}`,
        difficulty,
        'begrepp',
        round,
      ));
    }
    round++;
  }

  for (const item of areaQuestions(resolved, getAreas('grund', resolved.grade, resolved.subject.id, String(resolved.grade)) ?? [])) {
    if (questions.length >= count) break;
    push(item);
  }

  return questions.slice(0, count);
}

/** Short practice set for the Study view, deliberately different from the quiz start. */
export function buildTeachingExercises(resolved, count = 6) {
  const questions = buildTeachingQuestions(resolved, 30);
  if (!questions) return null;
  const preferred = questions.filter((item) => item.type === 'analys' || item.type === 'berakning' || item.type === 'felanalys');
  const chosen = [];
  for (const item of preferred) {
    if (chosen.length >= count) break;
    chosen.push(item);
  }
  for (const item of questions) {
    if (chosen.length >= count) break;
    if (!chosen.includes(item)) chosen.push(item);
  }
  return chosen.slice(0, count).map((item, index) => ({ ...item, id: `tex${index + 1}` }));
}
