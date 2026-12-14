// Bygger en full lektion för ett Lgr22-område. Lektionen är kapitelfokuserad:
// den förklarar områdets begrepp, metod och exempel i stället för att beskriva
// ämnet i allmänhet. Språket anpassas efter årskursband (1–3, 4–6, 7–9) och
// matematiken får ett genomräknat exempel med siffror. AI-coachen används aldrig
// för att skapa innehållet.

import { getAreas } from '../catalog.mjs';
import { sprakSubjects } from './subjects-sprak.mjs';
import { naturSubjects } from './subjects-natur.mjs';
import { samhalleSubjects } from './subjects-samhalle.mjs';
import { matematikAreas } from './areas-matematik.mjs';
import { svenskaAreas } from './areas-svenska.mjs';
import { engelskaAreas } from './areas-engelska.mjs';
import { biologiAreas } from './areas-biologi.mjs';
import { kemiAreas } from './areas-kemi.mjs';
import { fysikAreas } from './areas-fysik.mjs';
import { samhallskunskapAreas } from './areas-samhallskunskap.mjs';
import { religionskunskapAreas } from './areas-religionskunskap.mjs';
import { historiaAreas } from './areas-historia.mjs';
import { geografiAreas } from './areas-geografi.mjs';
import { getFigure } from '../theory/figures.mjs';
import { getChapter, getChapterConcept } from '../theory/index.mjs';
import { matematikConcepts } from './concepts-matematik.mjs';
import { svenskaConcepts } from './concepts-svenska.mjs';
import { engelskaConcepts } from './concepts-engelska.mjs';
import { biologiConcepts, kemiConcepts } from './concepts-biologi-kemi.mjs';
import { fysikConcepts } from './concepts-fysik.mjs';
import {
  samhallskunskapConcepts,
  religionskunskapConcepts,
  historiaConcepts,
  geografiConcepts,
} from './concepts-samhalle.mjs';
import { matematikExamples } from './examples-matematik.mjs';

export const SUBJECT_TEACHING = {
  ...sprakSubjects,
  ...naturSubjects,
  ...samhalleSubjects,
};

export const AREA_NOTES = {
  matematik: matematikAreas,
  svenska: svenskaAreas,
  engelska: engelskaAreas,
  biologi: biologiAreas,
  kemi: kemiAreas,
  fysik: fysikAreas,
  samhallskunskap: samhallskunskapAreas,
  religionskunskap: religionskunskapAreas,
  historia: historiaAreas,
  geografi: geografiAreas,
};

// Områden med genomräknade exempel. Fler ämnen kan läggas till här utan att
// lektionsmotorn ändras.
export const AREA_EXAMPLES = {
  matematik: matematikExamples,
};

const lower = (value) => String(value).trim().toLowerCase();
// Behåll namn som pH, GIS och DNA intakta, men versalstarta vanliga begrepp.
const cap = (value) => {
  const text = String(value ?? '');
  if (!text) return text;
  return /[A-ZÅÄÖ]/.test(text) ? text : text.charAt(0).toUpperCase() + text.slice(1);
};

const normaliseBank = (bank) =>
  Object.fromEntries(Object.entries(bank ?? {}).map(([key, value]) => [lower(key), value]));

const CONCEPT_BANKS = {
  matematik: normaliseBank(matematikConcepts),
  svenska: normaliseBank(svenskaConcepts),
  engelska: normaliseBank(engelskaConcepts),
  biologi: normaliseBank(biologiConcepts),
  kemi: normaliseBank(kemiConcepts),
  fysik: normaliseBank(fysikConcepts),
  samhallskunskap: normaliseBank(samhallskunskapConcepts),
  religionskunskap: normaliseBank(religionskunskapConcepts),
  historia: normaliseBank(historiaConcepts),
  geografi: normaliseBank(geografiConcepts),
};

function bandFor(grade) {
  const value = Number(grade);
  if (!Number.isFinite(value)) return 'mellan';
  if (value <= 3) return 'lag';
  if (value <= 6) return 'mellan';
  return 'hog';
}

/** Returns the reviewed explanation for one concept, or null. */
export function getConceptEntry(subjectId, term) {
  const key = lower(term);
  const own = CONCEPT_BANKS[subjectId];
  if (own && own[key]) return own[key];
  const chapterText = getChapterConcept(term);
  if (chapterText) return chapterText;
  for (const bank of Object.values(CONCEPT_BANKS)) {
    if (bank && bank[key]) return bank[key];
  }
  return null;
}

/**
 * Begreppets egen förklaring i ämnets begreppsbank. Till skillnad från
 * getConceptEntry söks inte andra ämnen, så att ett begrepp inte får en
 * förklaring från fel ämne (t.ex. kemi i stället för biologi).
 */
export function getOwnConceptEntry(subjectId, term) {
  const bank = CONCEPT_BANKS[subjectId];
  if (!bank) return '';
  return bank[lower(term)] ?? '';
}

/**
 * Returns the reviewed area text for a subject, grade and title. Grade-specific
 * keys win over band-wide keys ("*:<titel>") so that a title used in several
 * grades can still get its own text.
 */
export function getAreaNote(subjectId, grade, title) {
  const bank = AREA_NOTES[subjectId];
  if (!bank) return null;
  const clean = String(title ?? '').trim();
  const gradeKey = grade ? `g${Number(grade)}:${clean}` : null;
  return (gradeKey && bank[gradeKey]) || bank[`*:${clean}`] || null;
}

/** Returns the worked example for a subject, grade and title, or null. */
export function getAreaExample(subjectId, grade, title) {
  const bank = AREA_EXAMPLES[subjectId];
  if (!bank) return null;
  const clean = String(title ?? '').trim();
  const gradeKey = grade ? `g${Number(grade)}:${clean}` : null;
  return (gradeKey && bank[gradeKey]) || bank[`*:${clean}`] || null;
}

export function areaNoteCoverage() {
  return Object.fromEntries(Object.entries(AREA_NOTES).map(([id, bank]) => [id, Object.keys(bank ?? {}).length]));
}

export function areaExampleCoverage() {
  return Object.fromEntries(Object.entries(AREA_EXAMPLES).map(([id, bank]) => [id, Object.keys(bank ?? {}).length]));
}

export function conceptCoverage() {
  return Object.fromEntries(
    Object.entries(CONCEPT_BANKS).map(([id, bank]) => [id, Object.keys(bank ?? {}).length]),
  );
}

/** Första meningen av en begreppsförklaring, så att listan blir kort. */
function firstSentence(text) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  return clean.split(/(?<=[.!?])\s+(?=[A-ZÅÄÖ0-9"»])/)[0] ?? clean;
}

function conceptList(area, subjectId) {
  const terms = Array.isArray(area.concepts) ? area.concepts.filter(Boolean) : [];
  return terms.map((term) => ({
    term,
    text: getConceptEntry(subjectId, term) ??
      `${cap(term)} är ett centralt begrepp i området ${area.title.toLowerCase()}. ${area.summary}`,
    reviewed: Boolean(getConceptEntry(subjectId, term)),
  }));
}

function siblingTitles(area, subjectId, grade) {
  const areas = getAreas('grund', grade, subjectId, String(grade)) ?? [];
  return areas.filter((item) => item.key !== area.key).map((item) => item.title);
}

function joinParagraphs(paragraphs) {
  return paragraphs.filter(Boolean).join('\n\n');
}

// Naturlig uppräkning: "a", "a och b", "a, b och c".
function listOf(items) {
  const clean = items.filter(Boolean);
  if (clean.length <= 1) return clean.join('');
  return `${clean.slice(0, -1).join(', ')} och ${clean[clean.length - 1]}`;
}

const NUMBER_WORDS = { 1: 'ett', 2: 'två', 3: 'tre', 4: 'fyra', 5: 'fem', 6: 'sex' };

// Stabil, liten hash så att samma område alltid får samma formulering.
function seedOf(value) {
  let hash = 0;
  for (const char of String(value)) hash = (hash * 31 + char.charCodeAt(0)) % 1000003;
  return hash;
}

function pick(list, seed) {
  if (typeof list === 'string') return list;
  return list[seedOf(seed) % list.length];
}

function fill(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (vars[key] == null ? '' : String(vars[key])));
}

const GROUP_OF = {
  matematik: 'matematik',
  svenska: 'sprak',
  engelska: 'sprak',
  biologi: 'natur',
  kemi: 'natur',
  fysik: 'natur',
  samhallskunskap: 'samhalle',
  religionskunskap: 'samhalle',
  historia: 'samhalle',
  geografi: 'samhalle',
};

// Hur kapitlet arbetas igenom, formulerat för ämnesgruppen.
const GROUP_WORK = {
  matematik: 'Så räknar du i kapitlet',
  sprak: 'Så arbetar du med texten',
  natur: 'Så undersöker du i kapitlet',
  samhalle: 'Så analyserar du i kapitlet',
};

// Kontrollen är kapitelspecifik och skiljer sig mellan ämnesgrupperna.
const GROUP_CHECK = {
  matematik: 'Kontrollera med överslag, en annan metod eller genom att sätta tillbaka svaret i uppgiften.',
  sprak: 'Kontrollera att tolkningen har stöd i texten: peka på meningen eller formuleringen som bär den.',
  natur: 'Kontrollera att förklaringen håller i ett nytt exempel och att du skilt på observation och tolkning.',
  samhalle: 'Kontrollera att förklaringen anger vem som handlar, varför och vilken konsekvens det får.',
};

// I åk 7–9 avslutas metodkedjan med ett krav som passar ämnesgruppen.
const GROUP_HOG_TAIL = {
  matematik: 'Ange enheter och motivera varje övergång.',
  sprak: 'Hänvisa till belägg i texten och motivera varje tolkning.',
  natur: 'Ange enheter och motivera varje övergång.',
  samhalle: 'Hänvisa till belägg och motivera varje slutsats.',
};

// Språkregister per årskursband. Korta, konkreta meningar i åk 1–3 och mer
// abstrakta, motiverande formuleringar i åk 7–9.
const BAND_FRAMES = {
  lag: {
    introLine: [
      'Här tränar du {termList} med exempel som du kan visa.',
      'Kapitlet ger dig {termList} att använda i egna exempel.',
    ],
    start: [
      'Här arbetar du med {termList}. Vi tar ett exempel i taget och säger vad vi gör.',
      'I det här kapitlet använder du {termList}. Du visar med bild eller föremål hur du tänker.',
    ],
    how: 'Rita eller visa varje steg.',
    link: 'Kapitlet hör ihop med {siblings}. Där används orden igen, men i en annan uppgift.',
    summary: [
      'Du ska kunna använda {termList} och visa hur du kom fram till svaret.',
      'Kom ihåg: visa steget, förklara med egna ord och kontrollera.',
    ],
    close: 'Förklara för en kamrat vad du gjorde, steg för steg.',
  },
  mellan: {
    introLine: [
      'Kapitlet går igenom {termList}. Du använder begreppen i uppgifter.',
      'Du arbetar med {termList} i exempel som liknar dem du möter i uppgifter.',
    ],
    start: [
      'Här arbetar du med {termList}. Du ska kunna välja metod och förklara varför den passar.',
      'Kapitlet ger dig {termList} att använda i uppgifter som liknar dem du möter i prov och läxor.',
    ],
    how: 'Motivera varje steg kort.',
    link: 'Kapitlet hör ihop med {siblings}, där samma begrepp används i ett annat sammanhang.',
    summary: [
      'Du ska kunna välja metod, genomföra den och förklara varför svaret är rimligt.',
      'Det viktigaste är att du kan använda {termList} i en egen förklaring.',
    ],
    close: 'Jämför din lösning med ett annat exempel och förklara vad som är gemensamt.',
  },
  hog: {
    introLine: [
      'Kapitlet prövar {termList}. Förklaringen ska visa vilka samband som gör metoden giltig.',
      'Du möter {termList} i exempel där förutsättningarna ändras.',
    ],
    start: [
      'Här arbetar du med {termList}. Förklaringen ska hålla även när förutsättningarna ändras.',
      'Kapitlet prövar sambanden mellan {termList}. Du måste motivera varje steg.',
    ],
    how: 'Ange enheter och motivera varje övergång.',
    link: 'Kapitlet hör ihop med {siblings}; samma begrepp fördjupas med högre krav på motivering.',
    summary: [
      'Du ska kunna förklara sambandet, använda begreppen och bedöma rimlighet och osäkerhet.',
      'Du ska kunna förklara {termList} och visa varför förklaringen håller i ett nytt fall.',
    ],
    close: 'Pröva förklaringen mot ett motexempel och ange vad som skulle ändra slutsatsen.',
  },
};

const CONCEPT_INTROS = [
  'Kapitlet använder {nWord} begrepp. Läs varje förklaring och stanna vid det exempel eller den detalj som gör begreppet konkret.',
  'De {nWord} begreppen i {titleLower} hör till samma kapitel. Läs definitionen och stanna vid exemplet i varje rad.',
  'Här är {nWord} begrepp som hör till {titleLower}. De betyder inte samma sak, och därför behöver du kunna skilja dem åt i ett eget exempel.',
];

const THEORY_RELATIONS = [
  'De två första begreppen hänger ihop. {A}: {aText} {B}: {bText} När du kan växla mellan dem kan du förklara helheten i stället för att räkna upp ord.',
  'Lägg märke till skillnaden mellan {a} och {b}. {A}: {aText} {B}: {bText} Det är först när båda finns med i förklaringen som bilden blir komplett.',
  'Ingen av delarna räcker ensam. {A}: {aText} {B}: {bText} Tillsammans beskriver de det kapitel du arbetar med.',
];

const THINK_CHECKS = [
  'Pröva din förklaring: Vilket exempel stöder den? Vilket exempel talar emot den? Vad skulle du behöva undersöka för att bli säkrare?',
  'Testa förklaringen mot ett motexempel. Vad händer om en förutsättning ändras, och håller slutsatsen då?',
  'Förklara sambandet för någon annan. Om du inte kan svara på deras följdfrågor har du mer att undersöka.',
];

function pitfallQuestion(pitfall) {
  const myth = String(pitfall?.myth ?? '').trim().replace(/\.$/, '');
  if (!myth) return null;
  if (/^att\s/i.test(myth)) {
    const claim = myth.replace(/^att\s+/i, '');
    return `Varför stämmer det inte att ${claim}?`;
  }
  return `Varför håller inte påståendet "${myth}"?`;
}

/**
 * Builds the complete student-facing lesson. Returns null only when the
 * subject has no teaching model, so the caller can fall back.
 */
/**
 * @param {Record<string, any>} area @param {Record<string, any>} subject
 * @param {{ grade?: number|null, levelName?: string|null }} [options]
 */
export function buildTeacherLesson(area, subject, { grade = null, levelName = null } = {}) {
  const teaching = SUBJECT_TEACHING[subject.id];
  if (!teaching) return null;

  const band = bandFor(grade);
  const bandInfo = teaching.bands[band] ?? teaching.bands.mellan;
  const frames = BAND_FRAMES[band] ?? BAND_FRAMES.mellan;
  const chapter = getChapter(subject.id, grade, area.title);
  const entries = chapter
    ? chapter.concepts.map((entry) => ({ term: entry.term, text: entry.text, reviewed: true }))
    : conceptList(area, subject.id);
  const terms = entries.map((entry) => entry.term);
  const termList = listOf(terms);
  const first = entries[0];
  const second = entries[1] ?? entries[0];
  const third = entries[2] ?? second;
  const title = area.title.trim();
  const titleLower = title.toLowerCase();
  const summary = area.summary.trim();
  const level = levelName || (grade ? `Årskurs ${grade}` : subject.name);
  const siblings = siblingTitles(area, subject.id, grade || 5).filter((item) => item !== title);
  const siblingText = siblings.slice(0, 2).join(', ');
  const stepChain = bandInfo.steps.join(' → ');
  const seed = area.key || `${subject.id}:${grade}:${title}`;
  const group = GROUP_OF[subject.id] ?? 'samhalle';

  const note = getAreaNote(subject.id, grade, title) ?? (chapter
    ? {
        open: chapter.intro[0],
        idea: chapter.summary[0],
        pitfall: chapter.pitfall ?? bandInfo.misconceptions[0] ?? { myth: '', correction: '' },
        inquiry: chapter.inquiry,
        assessment: chapter.assessment,
      }
    : {
        open: `${summary}`,
        idea: `${teaching.essence}`,
        pitfall: bandInfo.misconceptions[0] ?? { myth: '', correction: '' },
      });
  const workedExample = getAreaExample(subject.id, grade, title);

  const vars = {
    title,
    titleLower,
    summary,
    nWord: NUMBER_WORDS[entries.length] ?? String(entries.length),
    n: entries.length,
    a: lower(first?.term ?? title),
    b: lower(second?.term ?? title),
    c: lower(third?.term ?? title),
    A: cap(first?.term ?? title),
    B: cap(second?.term ?? title),
    C: cap(third?.term ?? title),
    aText: first?.text ?? '',
    bText: second?.text ?? '',
    cText: third?.text ?? '',
    termList,
    siblings: siblingText,
    terms: terms.join(', '),
    steps: stepChain.replace(/\.$/, ''),
  };

  const introParagraphs = [
    note.open,
    fill(pick(frames.start, `${seed}:start`), vars),
    summary,
    note.idea,
  ];

  const conceptParagraphs = [
    fill(pick(CONCEPT_INTROS, `${seed}:concepts`), vars),
    ...entries.map((entry) => `${cap(entry.term)}: ${entry.text}`),
  ];

  const howTail = band === 'hog' ? (GROUP_HOG_TAIL[group] ?? frames.how) : frames.how;
  const theoryParagraphs = [
    `${GROUP_WORK[group]}: ${stepChain.replace(/\.$/, '')}. ${fill(howTail, vars)}`,
    fill(pick(THEORY_RELATIONS, `${seed}:relation`), vars),
    `${GROUP_CHECK[group]} ${bandInfo.check}`,
  ];

  const connectionParagraphs = [
    siblingText
      ? fill(frames.link, vars)
      : `Kapitlet hör ihop med andra kapitel i ämnet. Samma begrepp återkommer i nya sammanhang.`,
    `Begreppen används tillsammans, inte som en lista. När du förklarar ett exempel ska du kunna säga vilket begrepp som beskriver vad och varför just det begreppet behövs där.`,
    `Ett svar som bara räknar upp begreppen räcker inte. Du behöver visa vad ${lower(first?.term ?? title)} betyder i just det här kapitlet och hur det påverkar resultatet.`,
  ];

  const thinkParagraphs = [
    `Att kunna ${titleLower} betyder inte att kunna upprepa definitionerna. Det betyder att du kan använda begreppen på ett nytt exempel och förklara varför din slutsats är rimlig.`,
    fill(pick(THINK_CHECKS, `${seed}:think`), vars),
    'Om du kan förklara skillnaden mellan två av kapitlets begrepp med ett eget exempel har du kommit långt.',
  ];

  const summaryParagraphs = [
    `Det viktigaste: ${note.idea}`,
    fill(pick(frames.summary, `${seed}:summary`), vars),
    `Begreppen att kunna: ${terms.join(', ')}. ${frames.close}`,
  ];

  const workedLabels = ['Utgå från exemplet', 'Bestäm begreppen', 'Genomför', 'Kontrollera', 'Dra slutsats'];
  const workedTexts = [
    'Läs situationen i introduktionen och skriv upp vad du vet och vad du söker.',
    `Begreppen som behövs: ${termList}.`,
    workedExample
      ? `Räkna: ${workedExample}`
      : `Arbeta igenom exemplet med begreppen ${termList}.`,
    bandInfo.check,
    `${note.idea}`,
  ];
  const workedSteps = workedLabels.map((label, index) => ({
    label: `${index + 1}. ${label}`,
    text: workedTexts[index],
  }));

  const pairMisconceptions = [];
  if (entries.length >= 2) {
    pairMisconceptions.push({
      myth: `Att ${first.term} och ${second.term} är samma sak.`,
      correction: `De är inte samma sak. ${cap(first.term)}: ${first.text} ${cap(second.term)}: ${second.text}`,
    });
  }
  if (entries.length >= 3) {
    pairMisconceptions.push({
      myth: `Att man kan förstå ${titleLower} genom att bara lära sig ${third.term} utantill.`,
      correction: `Begreppet behöver kopplas till de andra begreppen och till ett exempel. ${third.text}`,
    });
  }

  // Ett område har alltid minst en egen missuppfattning. Bandets missuppfattningar
  // varvas så att två områden i samma band inte visar exakt samma urval.
  const bandPick = entries.length >= 3
    ? [pick(bandInfo.misconceptions, `${seed}:band`)]
    : bandInfo.misconceptions;
  const misconceptionItems = [
    ...(note.pitfall?.myth ? [note.pitfall] : []),
    ...bandPick,
    ...pairMisconceptions,
  ].filter((item, index, all) =>
    item?.myth && all.findIndex((other) => other.myth === item.myth) === index,
  ).slice(0, 5);

  const independentQuestions = [
    ...bandInfo.questions,
    pitfallQuestion(note.pitfall),
    `Förklara ${first?.term ?? title} med egna ord och ge ett exempel som inte står i kapitlet.`,
    `Förklara skillnaden mellan ${first?.term ?? title} och ${second?.term ?? title} med ett eget exempel.`,
    `Vad skulle hända i ett exempel om ${first?.term ?? title} inte fungerade som det ska?`,
    `Hur skulle du förklara ${titleLower} för någon som är två årskurser yngre?`,
  ].filter(Boolean).slice(0, 6);

  const practiceSections = [
    note.oral && { title: 'Muntligt: öva och lyssna', body: note.oral, paragraphs: [note.oral] },
    note.inquiry && { title: 'Undersökande: pröva och jämför', body: note.inquiry, paragraphs: [note.inquiry] },
    note.assessment && { title: 'Bedömning: så visar du vad du kan', body: note.assessment, paragraphs: [note.assessment] },
  ].filter(Boolean);

  if (chapter) {
    return buildChapterLesson({
      area,
      subject,
      grade,
      level,
      bandInfo,
      chapter,
      note,
      entries,
      terms,
      independentQuestions,
      misconceptionItems,
      practiceSections,
    });
  }

  return {
    source: `Lgr22 · ${subject.name} · ${level}`,
    title,
    band,
    generatedBy: 'teaching-v3',
    intro: fill(pick(frames.introLine, `${seed}:introLine`), vars),
    // Inga automatiskt genererade bilder. En bild visas bara när kapitlet
    // pekar ut en granskad figur som förklarar just det här området.
    figures: [],
    sections: [
      {
        title: 'Introduktion',
        body: joinParagraphs(introParagraphs),
        paragraphs: introParagraphs,
      },
      {
        title: 'Grundläggande begrepp',
        body: joinParagraphs(conceptParagraphs),
        paragraphs: conceptParagraphs,
      },
      {
        title: 'Fördjupad teori',
        body: joinParagraphs(theoryParagraphs),
        paragraphs: theoryParagraphs,
      },
      {
        title: 'Samband',
        body: joinParagraphs(connectionParagraphs),
        paragraphs: connectionParagraphs,
      },
      {
        title: 'Tänka själv',
        body: joinParagraphs(thinkParagraphs),
        paragraphs: thinkParagraphs,
        bullets: independentQuestions.slice(0, 4),
      },
      {
        title: 'Sammanfattning',
        body: joinParagraphs(summaryParagraphs),
        paragraphs: summaryParagraphs,
      },
    ],
    workedExample: {
      title: `Genomfört exempel: ${teaching.method}`,
      steps: workedSteps,
    },
    misconceptions: misconceptionItems,
    practiceSections,
    independentQuestions,
    steps: bandInfo.steps,
    example: '',
    summary: `Begrepp att kunna: ${terms.join(', ')}.`,
    concepts: terms,
    conceptExplanations: entries.map((entry) => firstSentence(entry.text)),
  };
}

/**
 * Bygger lektionen för ett kapitel som har färdigskriven teori. Kapitlet
 * levererar innehållet i de sex delarna, medan ämnesramverket bidrar med
 * arbetsmetod, missuppfattningar och kontrollfrågor.
 */
function buildChapterLesson({ area, subject, grade, level, bandInfo, chapter, note, entries, terms, independentQuestions, misconceptionItems, practiceSections }) {
  const title = area.title.trim();
  const termList = terms.join(', ');
  const parts = Array.isArray(chapter.parts) ? chapter.parts : [];
  const partParagraphs = parts.flatMap((part) => [part.heading, ...(part.paragraphs ?? [])].filter(Boolean));
  const theoryBody = parts
    .map((part) => `${part.heading}. ${(part.paragraphs ?? []).join(' ')}${(part.bullets ?? []).length ? ` ${part.bullets.join(' ')}` : ''}`)
    .join('\n\n');

  const introParagraphs = [...new Set([note.open, ...chapter.intro].filter(Boolean))];
  const conceptParagraphs = [
    `Kapitlet använder ${entries.length} begrepp. Läs förklaringen och stanna vid exemplet i varje rad – det är där begreppet blir konkret.`,
    ...entries.map((entry) => `${cap(entry.term)}: ${entry.text}`),
  ];
  const connectionParagraphs = chapter.connections;
  const summaryParagraphs = [...chapter.summary, `Begrepp att kunna: ${termList}.`];

  // Nya matematikkapitel har flera genomräknade exempel och en egen lista med
  // gränser och undantag. De visas som egna block i studievyn.
  const examples = Array.isArray(chapter.examples) ? chapter.examples : [];
  const notes = Array.isArray(chapter.notes) ? chapter.notes : [];
  // Första exemplet blir det genomgångna exemplet (fråga, steg, svar och
  // tolkning i en följd). Övriga exempel visas i sin egen lista, så att eleven
  // får flera genomräknade exempel utan att något upprepas.
  const [firstExample, ...restExamples] = examples;

  const examSection = {
    title: 'Detta måste du kunna inför provet',
    body: chapter.exam.join(' '),
    paragraphs: [],
    bullets: chapter.exam,
  };

  return {
    source: `Lgr22 · ${subject.name} · ${level}`,
    title,
    band: bandFor(grade),
    generatedBy: 'teaching-v4',
    intro: chapter.intro[0] ?? note.idea,
    figures: (chapter.figures ?? []).map((id) => getFigure(id)).filter(Boolean),
    process: chapter.process ?? null,
    model: chapter.model ?? null,
    sections: [
      {
        title: 'Introduktion',
        body: joinParagraphs(introParagraphs),
        paragraphs: introParagraphs,
      },
      {
        title: 'Grundläggande begrepp',
        body: joinParagraphs(conceptParagraphs),
        paragraphs: conceptParagraphs,
      },
      {
        title: 'Fördjupad teori',
        body: theoryBody || joinParagraphs(partParagraphs),
        paragraphs: [],
        subsections: parts.map((part) => ({
          heading: part.heading,
          paragraphs: part.paragraphs ?? [],
          bullets: part.bullets ?? [],
          figure: part.figure ? getFigure(part.figure) : null,
        })),
      },
      {
        title: 'Samband',
        body: joinParagraphs(connectionParagraphs),
        paragraphs: connectionParagraphs,
      },
      {
        title: 'Tänka själv',
        body: joinParagraphs([
          `Att kunna ${title.toLowerCase()} betyder inte att kunna upprepa definitionerna. Det betyder att du kan använda begreppen på ett nytt exempel och förklara varför din slutsats är rimlig.`,
          bandInfo.check,
          'Pröva din förklaring mot ett motexempel och avgör vad som skulle ändra slutsatsen.',
        ]),
        paragraphs: [
          `Att kunna ${title.toLowerCase()} betyder inte att kunna upprepa definitionerna. Det betyder att du kan använda begreppen på ett nytt exempel och förklara varför din slutsats är rimlig.`,
          bandInfo.check,
          'Pröva din förklaring mot ett motexempel och avgör vad som skulle ändra slutsatsen.',
        ],
        bullets: independentQuestions.slice(0, 4),
      },
      {
        title: 'Sammanfattning',
        body: joinParagraphs(summaryParagraphs),
        paragraphs: summaryParagraphs,
      },
    ],
    workedExample: firstExample
      ? {
          title: firstExample.title,
          steps: [
            ...(firstExample.prompt ? [{ label: 'Utgångspunkt', text: firstExample.prompt }] : []),
            ...firstExample.steps,
            ...(firstExample.answer ? [{ label: 'Svar', text: firstExample.answer }] : []),
            ...(firstExample.interpretation ? [{ label: 'Tolkning', text: firstExample.interpretation }] : []),
          ],
        }
      : chapter.example
        ? { title: chapter.example.title, steps: chapter.example.steps }
        : null,
    examples: restExamples,
    notes,
    misconceptions: chapter.misconceptions?.length ? chapter.misconceptions : misconceptionItems,
    practiceSections: [...practiceSections, examSection],
    independentQuestions,
    steps: bandInfo.steps,
    example: '',
    summary: chapter.summary[0] ?? note.idea,
    concepts: terms,
    conceptExplanations: entries.map((entry) => firstSentence(entry.text)),
  };
}

/** True when the lesson was produced by the reviewed teaching engine. */
export function isTeacherLesson(lesson) {
  return Boolean(lesson && String(lesson.generatedBy ?? '').startsWith('teaching-'));
}
