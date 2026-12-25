// Moderna språk: sammanställer språkens nivåinnehåll till lektioner och
// frågebanker i samma form som övriga ämnen använder.
//
// Lektionen har samma sex delar som StudyRewards lärarbyggda lektioner, men
// byggs här av språkets eget material: ord, fraser, grammatik, verb, text,
// dialog, uttal, kultur och skrivuppgifter. Frågebankerna testar faktisk
// språkanvändning (betydelse, form, läsförståelse, dialog och kultur) i stället
// för att bara fråga efter rubriker.

import { spanska } from './spanska.mjs';
import { franskaGrund } from './franska-grund.mjs';
import { franskaGym } from './franska-gym.mjs';
import { tyskaGrund } from './tyska-grund.mjs';
import { tyskaGym } from './tyska-gym.mjs';
import { italienska } from './italienska.mjs';
import { GRUND_LEVELS, GYM_LEVELS, SPRak_AREAS, areasForLevel, levelById } from './levels.mjs';
import { buildConceptMapFigure } from '../quiz-standard.mjs';
import {
  UNIVERSAL_TYPES,
  universalType,
  typeName,
  withFigureExplanation,
  selectBalancedQuestions,
  universalizeQuestion,
} from '../universal-question.mjs';

const LANGUAGES = [
  { ...spanska, grund: spanska.levels, gym: spanska.levels },
  { id: 'franska', name: 'Franska', icon: '🇫🇷', native: 'français', grund: franskaGrund, gym: franskaGym },
  { id: 'tyska', name: 'Tyska', icon: '🇩🇪', native: 'Deutsch', grund: tyskaGrund, gym: tyskaGym },
  { ...italienska, grund: italienska.levels, gym: italienska.levels },
];

const LANGUAGE_BY_ID = Object.fromEntries(LANGUAGES.map((language) => [language.id, language]));

export const languageIds = LANGUAGES.map((language) => language.id);
export const languageList = LANGUAGES.map((language) => ({ id: language.id, name: language.name, icon: language.icon }));

/** Språkets data för en nivå (g6–g9 eller nyb1–fordj3), eller null. */
export function languageLevel(languageId, levelId) {
  const language = LANGUAGE_BY_ID[languageId];
  if (!language) return null;
  const level = levelById(levelId);
  if (!level) return null;
  const bank = level.grade ? language.grund : language.gym;
  const data = bank?.[levelId];
  return data ? { language, level, data } : null;
}

/** Grundskolans språkämnen för en årskurs. Endast årskurs 6–9. */
export function languageSubjectsForGrade(grade) {
  const level = GRUND_LEVELS.find((item) => item.grade === Number(grade));
  if (!level) return [];
  return LANGUAGES.map((language) => ({
    id: language.id,
    name: language.name,
    icon: language.icon,
    native: language.native,
    levels: GRUND_LEVELS.map((item) => ({
      id: String(item.grade),
      name: item.label,
      short: item.short,
      cefr: item.cefr,
      grade: item.grade,
    })),
    areas: areasForLevel(level, language.name).map((area) => ({
      slug: area.slug,
      title: area.title,
      summary: area.summary,
      concepts: area.concepts,
    })),
  }));
}

// ---------------------------------------------------------------- lektionen

const p = (items) => items.filter(Boolean).join(' ');
const bulletList = (items) => items.filter(Boolean).join(' · ');

function wordsText(level, count = 10) {
  return level.w.slice(0, count).map(([target, sv]) => `${target} – ${sv}`).join(', ');
}

function targetName(language) {
  return language.native ?? language.name.toLowerCase();
}

function grammarBlock(level) {
  return (level.g ?? []).map((point) => `${point.title}: ${point.rule} Exempel: ${point.examples.map(([target, sv]) => `${target} (${sv})`).join(', ')}.`).join(' ');
}

function verbBlock(level) {
  return (level.v ?? []).map((verb) => `${verb.inf} (${verb.sv}): ${verb.forms.map(([form, sv]) => `${form} – ${sv}`).join(', ')}.`).join(' ');
}

function readingBlock(level) {
  return `${level.r.text.join(' ')} Översättning: ${level.r.sv.join(' ')}`;
}

function dialogueBlock(level) {
  return level.d.lines.map(([who, target, sv]) => `${who}: ${target} (${sv})`).join(' ');
}

function pronunciationBlock(level) {
  return level.pr.map(([topic, text]) => `${topic}: ${text}`).join(' ');
}

function cultureBlock(level) {
  return level.c.map(([title, text]) => `${title}: ${text}`).join(' ');
}

/** Områdets eget teoretiska innehåll, valt utifrån områdets fokus. */
function areaTheory(area, level, language) {
  switch (area.slug) {
    case 'grammatik':
      return {
        theory: `${grammarBlock(level)} ${verbBlock(level)} Formerna tränas i egna meningar, inte som lösa tabeller: välj en form, sätt in den i en mening om din vardag och kontrollera att personen stämmer.`,
        example: level.g?.[0]?.examples?.slice(0, 3) ?? level.w.slice(0, 3),
      };
    case 'ordforrad':
      return {
        theory: `Nivåns ord: ${wordsText(level, 14)}. Fraserna: ${level.p.map(([target, sv]) => `${target} (${sv})`).join(', ')}. Orden lärs in i fraser, eftersom ett enskilt ord sällan räcker för att kommunicera.`,
        example: level.p.slice(0, 3),
      };
    case 'lasforstaelse':
      return {
        theory: `Läs strategiskt: titta först på rubriken, läs sedan helheten och till sist detaljerna. ${readingBlock(level)} Leta efter nyckelord i stället för att slå upp varje ord.`,
        example: level.r.text.slice(0, 3).map((sentence) => [sentence, '']),
      };
    case 'horforstaelse':
      return {
        theory: `Lyssna efter helheten först och detaljerna sedan. ${dialogueBlock(level)} Lägg märke till betoning och tempo: i ${targetName(language)} bär rytmen ofta mer betydelse än enskilda ljud.`,
        example: level.d.lines.slice(0, 3).map(([, target, sv]) => [target, sv]),
      };
    case 'skrivformaga':
      return {
        theory: `Skriv i tre steg: planera, skriv utkast och bearbeta. ${level.wr.map(([task, model]) => `${task} Modell: ${model}`).join(' ')} Kontrollera till slut tempus, ordföljd och att mottagaren förstår syftet.`,
        example: level.wr.slice(0, 2).map(([task, model]) => [task, model]),
      };
    case 'muntlig-kommunikation':
      return {
        theory: `Muntlig kommunikation tränas i hela fraser. ${level.p.map(([target, sv]) => `${target} (${sv})`).join(' ')} Be om upprepning när du inte förstår, och variera fraserna så att de inte fastnar i en enda situation.`,
        example: level.p.slice(0, 4),
      };
    case 'dialoger':
      return {
        theory: `Dialogen visar hur fraserna används tillsammans. ${dialogueBlock(level)} Träna hela dialogen högt och byt sedan ut namn, tider och priser.`,
        example: level.d.lines.slice(0, 4).map(([, target, sv]) => [target, sv]),
      };
    case 'uttal':
      return {
        theory: `Uttal byggs av ljud, betoning och rytm. ${pronunciationBlock(level)} Träna genom att upprepa högt efter en modell och spela in dig själv.`,
        example: level.pr.slice(0, 3).map(([topic, text]) => [topic, text]),
      };
    case 'kultur':
      return {
        theory: `Kultur och samhälle ger sammanhang åt språket. ${cultureBlock(level)} Jämför med svenska förhållanden, men undvik att göra enstaka exempel till en regel om hela språkområdet.`,
        example: level.c.slice(0, 3).map(([title, text]) => [title, text]),
      };
    default:
      return {
        theory: `Repetitionen blandar nivåns delar: ${wordsText(level, 8)}. Grammatik: ${grammarBlock(level)} Uttal: ${pronunciationBlock(level)} Kultur: ${cultureBlock(level)}`,
        example: level.w.slice(0, 4),
      };
  }
}

/**
 * Bygger lektionen för ett grundskoleområde i moderna språk. Formen följer
 * buildLesson i content/lessons.mjs: sex delar, intro, steg, exempel och
 * sammanfattning.
 */
/**
 * @param {Record<string, any>} area @param {Record<string, any>} subject
 * @param {{ grade?: number|null, levelName?: string|null }} [options]
 */
export function buildLanguageLesson(area, subject, { grade = null, levelName = null } = {}) {
  const levelId = grade ? `g${grade}` : null;
  const found = languageLevel(subject.id, levelId);
  if (!found) return null;
  const { language, level, data } = found;
  const areaDef = SPRak_AREAS.find((item) => item.slug === area.slug) ?? SPRak_AREAS[0];
  const content = areaTheory(areaDef, data, language);
  const title = area.title;
  const levelLabel = levelName || level.label;

  const intro = `I ${title.toLowerCase()} på ${level.label.toLowerCase()} (${level.cefr}) arbetar du med ${level.focus.toLowerCase()} Nivån bygger vidare steg för steg, och du kan alltid gå tillbaka till en tidigare nivå om du behöver repetera grunderna. ${levelName ? '' : ''}`;

  const sections = [
    {
      title: 'Introduktion',
      body: p([
        intro,
        `Områdets innehåll: ${area.summary}`,
        `Första steget är att känna igen orden och fraserna i sammanhang. ${content.theory.slice(0, 220)}`,
      ]),
    },
    {
      title: 'Grundläggande begrepp',
      body: p([
        `Begreppen i området är ${area.concepts.join(', ')}.`,
        'Varje begrepp beskriver en del av hur språket används: form, betydelse eller situation.',
        `I praktiken betyder det att du ska kunna ${area.concepts[0]} i en egen mening, inte bara känna igen ordet.`,
        content.theory,
      ]),
    },
    {
      title: 'Fördjupad teori',
      body: p([
        content.theory,
        `Nivåns mål är att du ska kunna använda språket i situationer som hör till ${level.focus.toLowerCase()}`,
        'Teorin är därför knuten till exempel: varje regel och varje nytt ord följs av en mening du kan säga eller skriva.',
      ]),
    },
    {
      title: 'Samband',
      body: p([
        `Området hör ihop med nivåns övriga nio områden. Orden du lär i ordförrådet återkommer i grammatiken, i läsetexten och i dialogen.`,
        `Till exempel: ${(data.p[0] ?? data.w[0])[0]} används i dialogen och byggs ut i skrivuppgiften.`,
        'När du ser samma fras i flera sammanhang blir den lättare att använda själv.',
      ]),
    },
    {
      title: 'Tänka själv',
      body: p([
        'Pröva din förståelse: välj tre ord ur nivån, skriv en egen mening med varje och förklara varför formen är rätt.',
        'Läs en av meningarna högt och jämför med modellen i lektionen.',
        'Fråga dig sedan vad som skulle hända med betydelsen om du bytte tempus, artikel eller ordföljd.',
      ]),
    },
    {
      title: 'Sammanfattning',
      body: p([
        `Du har arbetat med ${title.toLowerCase()} på ${levelLabel.toLowerCase()}.`,
        `Det viktigaste att ta med dig är ${content.example?.slice(0, 2).map(([, sv]) => sv).filter(Boolean).join(' och ') || area.concepts.join(', ')}.`,
        'Repetera med de 30 teorifrågorna efter lektionen och gå vidare till nästa område när du kan använda innehållet utan stöd.',
      ]),
    },
  ];

  return {
    source: `Lgr22 · ${subject.name} · ${levelLabel}`,
    generatedBy: 'sprak-engine',
    band: grade && grade <= 6 ? 'mellan' : 'hog',
    intro,
    sections,
    steps: [
      'Läs områdets ord och fraser och säg dem högt.',
      'Läs grammatiken och jämför med svenskan.',
      'Läs texten eller dialogen och leta efter kända ord.',
      'Skriv eller säg egna meningar med nivåns former.',
      'Gör de 30 teorifrågorna och gå tillbaka till det du missade.',
    ],
    example: content.example?.[0]
      ? `${content.example[0][0]} – ${content.example[0][1] || 'exempel från lektionen'}`
      : level.w[0][0],
    summary: `På ${levelLabel.toLowerCase()} handlar ${title.toLowerCase()} om ${area.summary.toLowerCase()} Du visar att du kan området när du kan använda orden och formerna i egna meningar och förstå dem i text och tal.`,
    concepts: area.concepts,
    conceptExplanations: area.concepts.map((term) => `${term.charAt(0).toUpperCase()}${term.slice(1)} är ett av områdets begrepp och tränas i lektionens ord, fraser och uppgifter.`),
    language: { id: language.id, name: language.name, native: language.native },
    level: { id: level.id, label: level.label, cefr: level.cefr },
  };
}

// ---------------------------------------------------------------- frågebanker

const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

function shuffle(list, seed) {
  const out = [...list];
  let s = seed || 7;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Bygger en fråga med fyra unika alternativ. `figure` är en färdig SVG-figur
 * och får vara vilket objekt som helst som frågepayloaden kan bära.
 * @param {{
 *   tier: string, type: string, prompt: string, correct: string,
 *   wrong: any[], explanation: string, figure?: object | null,
 * }} spec
 */
function question({ tier, type, prompt, correct, wrong, explanation, figure = null }) {
  const ok = clean(correct);
  if (!ok) return null;
  const seen = new Set([ok.toLowerCase()]);
  const options = [{ text: ok, why: `Rätt: ${clean(explanation) || ok}`, ok: true }];
  for (const item of wrong) {
    const text = clean(item?.text);
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    options.push({ text, why: clean(item.why) || 'Fel: det stämmer inte med lektionen.', ok: false });
    if (options.length === 4) break;
  }
  if (options.length < 4) return null;
  const mixed = shuffle(options, prompt.length + prompt.charCodeAt(0));
  const typeId = universalType(type);
  const baseExplanation = clean(explanation) || ok;
  const figureInfo = /** @type {any} */ (figure);
  return {
    tier,
    type: typeId,
    typeName: typeName(typeId),
    prompt: clean(prompt),
    options: mixed.map((option) => option.text),
    correctIndex: mixed.findIndex((option) => option.ok),
    explanation: figureInfo
      ? withFigureExplanation(baseExplanation, figureInfo, figureInfo.caption)
      : baseExplanation,
    optionExplanations: mixed.map((option) => option.why),
    ...(figure ? { figure } : {}),
  };
}

const otherTexts = (list, skip) =>
  list.filter((item) => clean(item[0]) !== clean(skip[0])).map((item) => ({ text: item[1], why: `Fel: det hör till ${clean(item[0])}.` }));

const otherTargets = (list, skip) =>
  list.filter((item) => clean(item[0]) !== clean(skip[0])).map((item) => ({ text: item[0], why: `Fel: ${item[0]} betyder ${item[1]}.` }));

/**
 * Bygger 30 frågor (10 per nivå) för ett område. Frågorna hämtas från nivåns
 * eget material och testar betydelse, form, läsförståelse, dialog och kultur.
 */
function buildLanguageQuizLegacy({ languageId, levelId, areaSlug, areaTitle }) {
  const found = languageLevel(languageId, levelId);
  if (!found) return null;
  const { language, data, level } = found;
  const area = SPRak_AREAS.find((item) => item.slug === areaSlug) ?? SPRak_AREAS[0];
  const name = language.name;
  const pool = [];

  // Ord: betydelse åt båda håll.
  data.w.forEach((pair, index) => {
    pool.push(question({
      tier: 'grund',
      type: 'ord',
      prompt: `Vad betyder ”${pair[0]}” på svenska?`,
      correct: pair[1],
      wrong: otherTexts(data.w, pair).slice(0, 3),
      explanation: `${pair[0]} betyder ${pair[1]}.`,
    }));
    if (index % 2 === 0) {
      pool.push(question({
        tier: 'grund',
        type: 'ord',
        prompt: `Hur säger man ”${pair[1]}” på ${name.toLowerCase()}?`,
        correct: pair[0],
        wrong: otherTargets(data.w, pair).slice(0, 3),
        explanation: `${pair[1]} heter ${pair[0]} på ${name.toLowerCase()}.`,
      }));
    }
  });

  // Fraser.
  data.p.forEach((pair) => {
    pool.push(question({
      tier: 'grund',
      type: 'fras',
      prompt: `Vad betyder frasen ”${pair[0]}”?`,
      correct: pair[1],
      wrong: otherTexts(data.p, pair).slice(0, 3),
      explanation: `${pair[0]} betyder ${pair[1]}.`,
    }));
    pool.push(question({
      tier: 'medel',
      type: 'fras',
      prompt: `Vilken fras betyder ”${pair[1]}”?`,
      correct: pair[0],
      wrong: otherTargets(data.p, pair).slice(0, 3),
      explanation: `${pair[1]} säger man ${pair[0]}.`,
    }));
  });

  // Verbformer.
  (data.v ?? []).forEach((verb) => {
    verb.forms.forEach((form) => {
      pool.push(question({
        tier: 'medel',
        type: 'form',
        prompt: `Vilken form av ${verb.inf} betyder ”${form[1]}”?`,
        correct: form[0],
        wrong: verb.forms.filter(([value]) => value !== form[0]).map(([value, sv]) => ({ text: value, why: `Fel: ${value} betyder ${sv}.` })),
        explanation: `${form[1]} heter ${form[0]}.`,
      }));
    });
  });

  // Grammatikregler och exempel.
  (data.g ?? []).forEach((point) => {
    pool.push(question({
      tier: 'medel',
      type: 'grammatik',
      prompt: `Vilket exempel hör till regeln ”${point.title}”?`,
      correct: point.examples[0][0],
      wrong: (data.g ?? []).filter((other) => other.title !== point.title).flatMap((other) => other.examples.map(([target]) => ({ text: target, why: `Fel: det exemplet hör till ${other.title}.` }))).slice(0, 3),
      explanation: `${point.title}: ${point.rule} Exempel: ${point.examples.map(([target, sv]) => `${target} (${sv})`).join(', ')}.`,
    }));
    pool.push(question({
      tier: 'avancerad',
      type: 'grammatik',
      prompt: `Vad säger regeln ”${point.title}” i ${name.toLowerCase()}?`,
      correct: point.rule,
      wrong: (data.g ?? []).filter((other) => other.title !== point.title).map((other) => ({ text: other.rule, why: `Fel: det beskriver ${other.title}.` })).slice(0, 3),
      explanation: `${point.title}: ${point.rule}`,
    }));
  });

  // Läsförståelse.
  data.r.questions.forEach((item) => {
    pool.push(question({
      tier: 'medel',
      type: 'lasforstaelse',
      prompt: `Läs texten ”${data.r.title}”: ${item.q}`,
      correct: item.options[item.answer],
      wrong: item.options.filter((_, index) => index !== item.answer).map((option) => ({ text: option, why: 'Fel: svaret stöds inte av texten.' })),
      explanation: `Texten säger: ${data.r.text.join(' ')}`,
    }));
  });

  // Dialog.
  data.d.lines.slice(0, 4).forEach(([who, target, sv]) => {
    pool.push(question({
      tier: 'medel',
      type: 'dialog',
      prompt: `I dialogen ”${data.d.title}”: vilken replik säger ${who}?`,
      correct: target,
      wrong: data.d.lines.filter(([, value]) => value !== target).slice(0, 3).map(([, value, meaning]) => ({ text: value, why: `Fel: repliken betyder ${meaning}.` })),
      explanation: `${who}: ${target} – ${sv}`,
    }));
  });

  // Uttal.
  data.pr.forEach(([topic, text]) => {
    pool.push(question({
      tier: 'avancerad',
      type: 'uttal',
      prompt: `Vad gäller för ”${topic}” i ${name.toLowerCase()}?`,
      correct: text,
      wrong: data.pr.filter(([other]) => other !== topic).map(([other, explanation]) => ({ text: explanation, why: `Fel: det beskriver ${other}.` })).slice(0, 3),
      explanation: `${topic}: ${text}`,
    }));
  });

  // Kultur.
  data.c.forEach(([title, text]) => {
    pool.push(question({
      tier: 'avancerad',
      type: 'kultur',
      prompt: `Vilket påstående om ${title.toLowerCase()} stämmer?`,
      correct: text,
      wrong: data.c.filter(([other]) => other !== title).map(([, explanation]) => ({ text: explanation, why: 'Fel: påståendet handlar om en annan företeelse.' })).slice(0, 3),
      explanation: `${title}: ${text}`,
    }));
  });

  // Missuppfattningar: rättelse som rätt svar, påståenden som fel.
  if (data.pit?.length >= 2) {
    pool.push(question({
      tier: 'avancerad',
      type: 'missuppfattning',
      prompt: `Vilket påstående om ${name.toLowerCase()} är korrekt?`,
      correct: data.pit[0][1],
      wrong: data.pit.map(([myth]) => ({ text: myth, why: 'Fel: det är en vanlig missuppfattning.' })).slice(0, 3),
      explanation: data.pit[0][1],
    }));
  }

  // Skrivuppgifter.
  if (data.wr?.length) {
    pool.push(question({
      tier: 'avancerad',
      type: 'skrivande',
      prompt: `Vilken modelltext hör till uppgiften ”${data.wr[0][0]}”?`,
      correct: data.wr[0][1],
      wrong: data.wr.slice(1).map(([, model]) => ({ text: model, why: 'Fel: modellen hör till en annan uppgift.' })).slice(0, 3),
      explanation: `Modell: ${data.wr[0][1]}`,
    }));
  }

  // Figurfråga: begreppskartan för området.
  const conceptMap = buildConceptMapFigure(areaTitle ?? area.title, area.concepts);
  if (conceptMap) {
    const concept = area.concepts[0];
    const wrong = data.w.slice(0, 3).map(([target]) => ({ text: target, why: 'Fel: det är ett ord ur nivån, inte ett begrepp i området.' }));
    pool.push(question({
      tier: 'grund',
      type: 'figur',
      prompt: `Läs begreppskartan: vilket begrepp hör till ${(areaTitle ?? area.title).toLowerCase()}?`,
      correct: concept,
      wrong,
      explanation: `Begreppskartan visar ${area.concepts.join(', ')}.`,
      figure: conceptMap,
    }));
  }

  /** @type {Array<{ prompt: string, tier: string, figure?: unknown }>} */
  const unique = [];
  const seen = new Set();
  for (const item of pool) {
    if (!item) continue;
    const key = item.prompt.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  /** @type {{ grund: any[], medel: any[], avancerad: any[] }} */
  const tiers = { grund: [], medel: [], avancerad: [] };
  for (const item of unique) (tiers[item.tier] ?? tiers.grund).push(item);
  // Figurfrågan ska alltid finnas med i grundnivån, annars kapas den bort.
  const figureItem = unique.find((item) => item.figure);
  if (figureItem && !tiers.grund.slice(0, 10).some((item) => item.figure)) {
    for (const id of ['grund', 'medel', 'avancerad']) {
      tiers[id] = tiers[id].filter((item) => item.prompt !== figureItem.prompt);
    }
    tiers.grund = [figureItem, ...tiers.grund].slice(0, 10);
  }
  const used = new Set();
  for (const tierId of ['grund', 'medel', 'avancerad']) {
    const chosen = tiers[tierId].slice(0, 10);
    chosen.forEach((item) => used.add(item.prompt));
    tiers[tierId] = chosen;
  }
  // Fyll på från resten om en nivå har färre än tio egna frågor.
  const leftovers = unique.filter((item) => !used.has(item.prompt));
  for (const tierId of ['grund', 'medel', 'avancerad']) {
    while (tiers[tierId].length < 10 && leftovers.length) {
      const item = leftovers.shift();
      if (!item) break;
      used.add(item.prompt);
      tiers[tierId].push(item);
    }
  }
  const total = tiers.grund.length + tiers.medel.length + tiers.avancerad.length;
  if (total < 30) {
    throw new Error(`Moderna språk: ${languageId}/${levelId}/${area.slug} gav bara ${total} frågor.`);
  }

  const withIds = (list, tier) => list.map((item, index) => ({ id: `${tier}-${index + 1}`, ...item }));
  const tierQuestions = {
    grund: withIds(tiers.grund, 'grund'),
    medel: withIds(tiers.medel, 'medel'),
    avancerad: withIds(tiers.avancerad, 'avancerad'),
  };
  return {
    key: `sprak:${languageId}:${levelId}:${area.slug}`,
    engine: 'sprak',
    subject: { id: language.id, name: language.name, icon: language.icon },
    level: { id: level.id, label: level.label, cefr: level.cefr },
    area: { slug: area.slug, title: area.title, summary: area.summary },
    tierQuestions,
    all: [...tierQuestions.grund, ...tierQuestions.medel, ...tierQuestions.avancerad],
  };
}

/**
 * Bygger 30 frågor (10 per nivå) med samma fyra eviga typer som övriga
 * ämnen. Varje typ fylls från språkets eget material: ord och fraser
 * (begrepp/tillämpning), grammatik och verbformer (tillämpning), texter,
 * dialoger och begreppskarta (analys) samt vanliga missuppfattningar
 * (felanalys). Nivåerna får 3/3/2/2 frågor av varje typ så att setet blir
 * 7/8/8/7 och varje typ finns på alla nivåer.
 */
export function buildLanguageQuiz({ languageId, levelId, areaSlug, areaTitle }) {
  const found = languageLevel(languageId, levelId);
  if (!found) return null;
  const { language, data, level } = found;
  const area = SPRak_AREAS.find((item) => item.slug === areaSlug) ?? SPRak_AREAS[0];
  const label = nameOrTitle(language);
  const title = areaTitle ?? area.title;
  const candidates = [];

  const add = (spec) => {
    const item = question(spec);
    if (item) candidates.push(item);
  };

  const uniqueWrong = (pool, correct, why, limit = 3) => {
    const out = [];
    const seen = new Set([clean(correct).toLowerCase()]);
    for (const entry of pool ?? []) {
      const value = clean(typeof entry === 'string' ? entry : entry?.text);
      if (!value || seen.has(value.toLowerCase())) continue;
      seen.add(value.toLowerCase());
      out.push({ text: value, why: typeof why === 'function' ? why(entry) : why });
      if (out.length >= limit) break;
    }
    return out;
  };

  const words = (data.w ?? []).map(([target, sv]) => ({ target: clean(target), sv: clean(sv) }));
  const phrases = (data.p ?? []).map(([target, sv]) => ({ target: clean(target), sv: clean(sv) }));
  const verbForms = (data.v ?? []).flatMap((verb) => verb.forms.map(([form, sv]) => ({ text: clean(form), sv: clean(sv), inf: clean(verb.inf) })));
  const grammar = (data.g ?? []).map((point) => ({ title: clean(point.title), rule: clean(point.rule), examples: point.examples.map(([target, sv]) => ({ text: clean(target), sv: clean(sv) })) }));
  const examples = grammar.flatMap((point) => point.examples.map((example) => ({ ...example, rule: point.title })));
  const dialogue = data.d.lines.map(([who, target, sv]) => ({ who: clean(who), text: clean(target), sv: clean(sv) }));
  const culture = (data.c ?? []).map(([heading, text]) => ({ title: clean(heading), text: clean(text) }));
  const pitfalls = (data.pit ?? []).map(([myth, correction]) => ({ myth: clean(myth), correction: clean(correction) }));
  const allTexts = [
    ...words.map((word) => word.sv), ...phrases.map((phrase) => phrase.sv),
    ...verbForms.map((form) => form.text), ...grammar.map((point) => point.rule),
    ...culture.map((item) => item.text), ...dialogue.map((line) => line.sv),
  ];
  const wrongMeaning = (skip, fallbackPool = []) => [
    ...uniqueWrong(words.map((word) => ({ text: word.sv, from: word.target })), skip, (entry) => `Fel: ”${entry.from}” betyder något annat.`),
    ...uniqueWrong(phrases.map((phrase) => ({ text: phrase.sv, from: phrase.target })), skip, (entry) => `Fel: frasen ”${entry.from}” betyder något annat.`),
    ...uniqueWrong(fallbackPool, skip, 'Fel: betydelsen hör till ett annat ord eller en annan fras.'),
  ];
  const wrongTarget = (skip, fallbackPool = []) => [
    ...uniqueWrong(words.map((word) => ({ text: word.target, sv: word.sv })), skip, (entry) => `Fel: ”${entry.text}” betyder ${entry.sv}.`),
    ...uniqueWrong(phrases.map((phrase) => ({ text: phrase.target, sv: phrase.sv })), skip, (entry) => `Fel: ”${entry.text}” betyder ${entry.sv}.`),
    ...uniqueWrong(fallbackPool, skip, 'Fel: uttrycket betyder något annat.'),
  ];
  const wrongForms = (skip) => uniqueWrong(verbForms, skip, (entry) => `Fel: formen ”${entry.text}” betyder ${entry.sv}.`);
  const wrongExamples = (correct, ruleTitle) => [
    ...uniqueWrong(examples.filter((example) => example.rule !== ruleTitle), correct, (entry) => `Fel: exemplet hör till regeln ”${entry.rule}”.`),
    ...uniqueWrong(examples.filter((example) => example.rule === ruleTitle), correct, 'Fel: exemplet tillämpar inte regeln på det sätt som frågan avser.'),
  ];
  const wrongDialogueLines = (skip) => uniqueWrong(dialogue, skip, (entry) => `Fel: repliken säger ${entry.who}: ${entry.sv}.`);
  const wrongDialogueMeanings = (skip) => uniqueWrong(dialogue.map((line) => ({ text: line.sv, who: line.who, target: line.text })), skip, (entry) => `Fel: det är betydelsen av ”${entry.target}”.`);
  const wrongReadingOptions = (questionItem) => questionItem.options
    .map((option, index) => ({ text: option, index }))
    .filter((item) => item.index !== questionItem.answer)
    .map((item) => ({ text: item.text, why: 'Fel: svaret stöds inte av texten.' }));

  // Begrepp & definition – ord, fraser och deras betydelse.
  for (const word of words) {
    add({
      tier: 'grund', type: 'begrepp',
      prompt: `Vad betyder ”${word.target}” på svenska?`,
      correct: word.sv,
      wrong: wrongMeaning(word.sv),
      explanation: `${word.target} betyder ${word.sv}.`,
    });
    add({
      tier: 'medel', type: 'begrepp',
      prompt: `I en ny mening möter du ordet ”${word.target}”. Vilken betydelse passar?`,
      correct: word.sv,
      wrong: wrongMeaning(word.sv),
      explanation: `I det nya sammanhanget betyder ${word.target} fortfarande ${word.sv}.`,
    });
    add({
      tier: 'avancerad', type: 'begrepp',
      prompt: `Vilket ord på ${label.toLowerCase()} motsvarar ”${word.sv}”?`,
      correct: word.target,
      wrong: wrongTarget(word.target),
      explanation: `${word.sv} heter ${word.target} på ${label.toLowerCase()}.`,
    });
  }
  for (const phrase of phrases) {
    add({
      tier: 'grund', type: 'begrepp',
      prompt: `Vad betyder frasen ”${phrase.target}”?`,
      correct: phrase.sv,
      wrong: wrongMeaning(phrase.sv),
      explanation: `${phrase.target} betyder ${phrase.sv}.`,
    });
    add({
      tier: 'medel', type: 'begrepp',
      prompt: `Vad betyder frasen ”${phrase.target}” i ett samtal?`,
      correct: phrase.sv,
      wrong: wrongMeaning(phrase.sv),
      explanation: `Frasen ${phrase.target} betyder ${phrase.sv} och används i samtal.`,
    });
    add({
      tier: 'avancerad', type: 'begrepp',
      prompt: `Vilken fras betyder ”${phrase.sv}”?`,
      correct: phrase.target,
      wrong: wrongTarget(phrase.target),
      explanation: `${phrase.sv} säger man ${phrase.target}.`,
    });
  }

  // Beräkning & tillämpning – verbformer och grammatikregler i bruk.
  for (const form of verbForms) {
    add({
      tier: 'grund', type: 'berakning',
      prompt: `Vilken form av verbet ${form.inf} hör till ”${form.sv}”?`,
      correct: form.text,
      wrong: wrongForms(form.text),
      explanation: `${form.sv} heter ${form.text} (verb ${form.inf}).`,
    });
    add({
      tier: 'medel', type: 'berakning',
      prompt: `Vilken form av verbet ${form.inf} används för att säga ”${form.sv}”?`,
      correct: form.text,
      wrong: wrongForms(form.text),
      explanation: `För att säga ${form.sv} används formen ${form.text}.`,
    });
    add({
      tier: 'avancerad', type: 'berakning',
      prompt: `En elev ska säga ”${form.sv}” med verbet ${form.inf}. Vilken form ska eleven välja?`,
      correct: form.text,
      wrong: wrongForms(form.text),
      explanation: `${form.sv} uttrycks med ${form.text}, som är rätt form av ${form.inf}.`,
    });
  }
  for (const phrase of phrases) {
    add({
      tier: 'medel', type: 'berakning',
      prompt: `Vilken fras ska du använda när du vill säga ”${phrase.sv}”?`,
      correct: phrase.target,
      wrong: wrongTarget(phrase.target),
      explanation: `${phrase.sv} säger man ${phrase.target}.`,
    });
    add({
      tier: 'avancerad', type: 'berakning',
      prompt: `Du ska uttrycka ”${phrase.sv}” i ett samtal. Vilken fras passar?`,
      correct: phrase.target,
      wrong: wrongTarget(phrase.target),
      explanation: `I samtalet passar frasen ${phrase.target} för ${phrase.sv}.`,
    });
  }
  for (const point of grammar) {
    const otherExamples = examples.filter((example) => example.rule !== point.title);
    if (otherExamples.length < 3) continue;
    point.examples.forEach((example, index) => {
      const tier = index === 0 ? 'grund' : index === 1 ? 'medel' : 'avancerad';
      add({
        tier, type: 'berakning',
        prompt: tier === 'grund'
          ? `Vilket exempel hör till regeln ”${point.title}”?`
          : tier === 'medel'
            ? `Vilket exempel tillämpar regeln ”${point.title}” korrekt?`
            : `En elev ska använda regeln ”${point.title}”. Vilket exempel visar rätt användning?`,
        correct: example.text,
        wrong: wrongExamples(example.text, point.title),
        explanation: `${point.title}: ${point.rule} Exempel: ${example.text} (${example.sv}).`,
      });
    });
  }

  // Analys & orsak–verkan – läsa text, dialog och begreppskarta.
  const conceptMap = buildConceptMapFigure(title, area.concepts);
  if (conceptMap) {
    const concept = area.concepts[0];
    const wrong = uniqueWrong(words.map((word) => word.target), concept, 'Fel: det är ett ord ur nivån, inte ett begrepp i området.');
    const extraWrong = uniqueWrong(allTexts, concept, 'Fel: begreppet finns inte som nod i begreppskartan.');
    add({
      tier: 'grund', type: 'analys',
      prompt: `Läs begreppskartan: vilket begrepp hör till ${title.toLowerCase()}?`,
      correct: concept,
      wrong: [...wrong, ...extraWrong],
      explanation: `Begreppskartan visar noderna ${area.concepts.join(', ')} runt området ${title.toLowerCase()}; ${concept} är en av noderna.`,
      figure: conceptMap,
    });
  }
  (data.r?.questions ?? []).forEach((item, index) => {
    add({
      tier: index === 0 ? 'grund' : 'medel', type: 'analys',
      prompt: `Läs texten ”${clean(data.r.title)}”: ${clean(item.q)}`,
      correct: item.options[item.answer],
      wrong: wrongReadingOptions(item),
      explanation: `Texten säger: ${data.r.text.join(' ')}`,
    });
    add({
      tier: 'avancerad', type: 'analys',
      prompt: `En elev analyserar texten ”${clean(data.r.title)}”. ${clean(item.q)}`,
      correct: item.options[item.answer],
      wrong: wrongReadingOptions(item),
      explanation: `Slutsatsen bygger på texten: ${data.r.text.join(' ')}`,
    });
  });
  dialogue.slice(0, 3).forEach((line) => {
    add({
      tier: 'grund', type: 'analys',
      prompt: `I dialogen ”${clean(data.d.title)}”: vilken replik säger ${line.who}?`,
      correct: line.text,
      wrong: wrongDialogueLines(line.text),
      explanation: `${line.who}: ${line.text} – ${line.sv}`,
    });
  });
  dialogue.slice(3, 6).forEach((line) => {
    add({
      tier: 'medel', type: 'analys',
      prompt: `I dialogen ”${clean(data.d.title)}”: vad svarar ${line.who}?`,
      correct: line.text,
      wrong: wrongDialogueLines(line.text),
      explanation: `${line.who} svarar: ${line.text} (${line.sv}).`,
    });
  });
  dialogue.slice(0, 4).forEach((line) => {
    add({
      tier: 'avancerad', type: 'analys',
      prompt: `I dialogen ”${clean(data.d.title)}”: vad betyder repliken ”${line.text}”?`,
      correct: line.sv,
      wrong: wrongDialogueMeanings(line.sv),
      explanation: `Repliken ${line.text} betyder ${line.sv} i sammanhanget.`,
    });
  });
  culture.forEach((item) => {
    const wrong = [
      ...uniqueWrong(culture.filter((other) => other.title !== item.title), item.text, (entry) => `Fel: påståendet handlar om ${entry.title}, inte ${item.title}.`),
      ...uniqueWrong(allTexts, item.text, 'Fel: påståendet hör till en annan del av språkets innehåll.'),
    ];
    add({
      tier: 'avancerad', type: 'analys',
      prompt: `Vilket påstående om ${item.title.toLowerCase()} stämmer?`,
      correct: item.text,
      wrong,
      explanation: `${item.title}: ${item.text}`,
    });
  });

  // Felanalys & bedömning – vanliga missuppfattningar och deras rättelser.
  pitfalls.forEach((pitfall) => {
    const wrong = [
      ...uniqueWrong(pitfalls.filter((other) => other.myth !== pitfall.myth).map((other) => other.myth), pitfall.correction, 'Fel: påståendet är en annan vanlig missuppfattning.'),
      ...uniqueWrong(pitfalls.filter((other) => other.correction !== pitfall.correction).map((other) => other.correction), pitfall.correction, (entry) => `Fel: rättelsen hör till ett annat påstående.`),
      ...uniqueWrong(allTexts, pitfall.correction, 'Fel: det förklarar inte varför påståendet är en missuppfattning.'),
    ];
    add({
      tier: 'grund', type: 'felanalys',
      prompt: `En elev säger: ”${pitfall.myth}”. Vad är rätt?`,
      correct: pitfall.correction,
      wrong,
      explanation: `Påståendet ”${pitfall.myth}” är en missuppfattning. ${pitfall.correction}`,
    });
    add({
      tier: 'medel', type: 'felanalys',
      prompt: `En elev påstår: ”${pitfall.myth}”. Vilken rättelse stämmer?`,
      correct: pitfall.correction,
      wrong,
      explanation: `Rättelse: ${pitfall.correction} Det är fel att påstå att ${pitfall.myth.charAt(0).toLowerCase()}${pitfall.myth.slice(1)}`,
    });
    add({
      tier: 'avancerad', type: 'felanalys',
      prompt: `Någon påstår: ”${pitfall.myth}”. Vilket svar visar att påståendet är fel?`,
      correct: pitfall.correction,
      wrong,
      explanation: `Påståendet är fel eftersom ${pitfall.correction.charAt(0).toLowerCase()}${pitfall.correction.slice(1)}`,
    });
  });

  const tiers = { grund: [], medel: [], avancerad: [] };
  const used = new Set();
  for (const tierId of ['grund', 'medel', 'avancerad']) {
    const own = candidates.filter((item) => item.tier === tierId);
    let chosen = selectBalancedQuestions(own, tierId, 10, used);
    if (chosen.length < 10) {
      const leftovers = candidates.filter((item) => !used.has(item.prompt.toLowerCase()) && !chosen.some((picked) => picked.prompt.toLowerCase() === item.prompt.toLowerCase()));
      chosen = [...chosen, ...leftovers.map(universalizeQuestion)].slice(0, 10);
    }
    if (chosen.length < 10) {
      throw new Error(`Moderna språk: ${languageId}/${levelId}/${area.slug} gav bara ${chosen.length} ${tierId}-frågor.`);
    }
    chosen.forEach((item) => used.add(item.prompt.toLowerCase()));
    tiers[tierId] = chosen.map(universalizeQuestion);
  }

  const withIds = (list, tier) => list.map((item, index) => ({ id: `${tier}-${index + 1}`, ...item }));
  const tierQuestions = {
    grund: withIds(tiers.grund, 'grund'),
    medel: withIds(tiers.medel, 'medel'),
    avancerad: withIds(tiers.avancerad, 'avancerad'),
  };
  return {
    key: `sprak:${languageId}:${levelId}:${area.slug}`,
    engine: 'sprak',
    subject: { id: language.id, name: language.name, icon: language.icon },
    level: { id: level.id, label: level.label, cefr: level.cefr },
    area: { slug: area.slug, title: area.title, summary: area.summary },
    types: UNIVERSAL_TYPES,
    tierQuestions,
    all: [...tierQuestions.grund, ...tierQuestions.medel, ...tierQuestions.avancerad],
  };
}

function nameOrTitle(language) {
  return language?.name ?? 'språket';
}

// ---------------------------------------------------------------- gymnasiet

/** Kapitelbank för ett språk och en gymnasienivå: tio kapitel per nivå. */
export function languageChapterBank(languageId, levelId) {
  const found = languageLevel(languageId, levelId);
  if (!found) return null;
  const { language, level, data } = found;
  const bank = {};
  for (const area of SPRak_AREAS) {
    const content = areaTheory(area, data, language);
    bank[area.slug] = {
      title: area.title,
      summary: `${area.summary} Nivå: ${level.label} (${level.cefr}).`,
      concepts: area.concepts,
      intro: [
        `Kapitlet behandlar ${area.title.toLowerCase()} på ${level.label.toLowerCase()}. ${level.focus}`,
        content.theory,
      ],
      parts: [
        {
          heading: `1. ${area.title} på ${level.short.toLowerCase()}`,
          paragraphs: [
            content.theory,
            `Nivån motsvarar ${level.cefr} och bygger på att du använder språket i sammanhang, inte bara lär dig listor.`,
          ],
        },
        {
          heading: '2. Exempel från nivån',
          paragraphs: [
            (content.example ?? []).slice(0, 3).map(([target, sv]) => (sv ? `${target} (${sv})` : target)).join(' · ') || wordsText(data, 8),
            `Orden och fraserna kommer från nivåns eget material och återkommer i läsetexten och dialogen.`,
          ],
        },
        {
          heading: '3. Kontroll av förståelse',
          paragraphs: [
            'Kontrollera att du kan använda innehållet i en egen mening och att du förstår det i tal och skrift.',
            'Om du bara känner igen orden men inte kan använda dem har du repeterat för lite.',
          ],
        },
      ],
      model: {
        title: `Modell: ${area.title.toLowerCase()}`,
        formula: area.concepts.join(' + '),
        symbols: area.concepts.map((concept, index) => ({ symbol: concept, meaning: (content.example?.[index]?.[1] || `${concept} tränas i kapitlets exempel`) })),
        note: 'Använd begreppen i egna meningar. Det är först då de blir användbara.',
      },
      process: {
        title: `Arbeta med ${area.title.toLowerCase()}`,
        steps: [
          { label: '1. Läs', text: 'Läs kapitlets exempel och översätt dem.' },
          { label: '2. Repetera', text: 'Säg orden och fraserna högt.' },
          { label: '3. Skriv', text: 'Skriv egna meningar med nivåns former.' },
          { label: '4. Lyssna', text: 'Lyssna på dialogen och leta efter kända fraser.' },
          { label: '5. Kontrollera', text: 'Gör quizet och gå tillbaka till det du missade.' },
        ],
        note: 'Repetera hellre kort och ofta än länge och sällan.',
      },
      example: {
        title: `Genomfört exempel: ${area.title.toLowerCase()}`,
        steps: (content.example ?? data.w.slice(0, 5)).slice(0, 5).map(([target, sv], index) => ({
          label: `${index + 1}. Exempel`,
          text: sv ? `${target} betyder ${sv}.` : target,
        })),
      },
      misconceptions: (data.pit ?? []).slice(0, 4).map(([myth, correction]) => ({ myth, correction })),
      exam: [
        `Kunna använda ${area.concepts[0]} i en egen mening.`,
        `Kunna förstå ${area.concepts[1] ?? area.concepts[0]} i tal och skrift.`,
        `Kunna förklara skillnaden mellan svenska och ${language.name.toLowerCase()} i området.`,
        'Kunna använda nivåns ord och fraser i ett sammanhang.',
      ],
      inquiry: `Använd ${area.title.toLowerCase()} i en kort text eller ett samtal om ${level.focus.toLowerCase()}`,
      assessment: `Du visar att du kan området när du kan använda det i eget tal och egen skrift på ${level.cefr}-nivå.`,
    };
  }
  return bank;
}

export { GRUND_LEVELS, GYM_LEVELS, SPRak_AREAS, LANGUAGES };
