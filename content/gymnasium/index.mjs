// Uppslag för gymnasiet: program, inriktningar, ämnen i fem kategorier och
// färdigskrivna kapitel. Allt innehåll är gemensamt och återanvänds mellan
// programmen – ett ämne finns bara en gång i databasen.

import { gymPrograms, programTypes, getProgram } from './programs.mjs';
import { gymSubjects, getGymSubject, getGymLevel } from './subjects.mjs';
import { createConceptIndex, explainConcepts } from './concepts.mjs';
import { getFigure } from '../theory/figures.mjs';
import { standardizeGymLesson } from '../teaching/standard.mjs';
import { biologi1 } from './biologi-1.mjs';
import { kemi1 } from './kemi-1.mjs';
import { fysik1b } from './fysik-1b.mjs';
import { biologi2 } from './biologi-2.mjs';
import { kemi2 } from './kemi-2.mjs';
import { fysik2 } from './fysik-2.mjs';
import { matematik2 } from './matematik-2.mjs';
import { matematik4 } from './matematik-4.mjs';
import { matematik3b, matematik3c } from './matematik-3.mjs';
import { svenska1 } from './svenska-1.mjs';
import { svenska2, svenska3 } from './svenska-2-3.mjs';
import { engelska1 } from './engelska-1.mjs';
import { engelska2 } from './engelska-2.mjs';
import { historia1b1 } from './historia-1b1.mjs';
import { historia1b } from './historia-1b.mjs';
import { historia2b } from './historia-2b.mjs';
import { historia1a1 } from './historia-nivaer.mjs';
import { samhallskunskap1b1 } from './samhallskunskap-1b1.mjs';
import { samhallskunskap1a1, samhallskunskap1a2, samhallskunskap1b } from './samhallskunskap-nivaer.mjs';
import { samhallskunskap2 } from './samhallskunskap-2.mjs';
import { religionskunskap1 } from './religionskunskap-1.mjs';
import { religionskunskap2 } from './religionskunskap-2.mjs';
import { idrottOchHalsa1 } from './idrott-och-halsa-1.mjs';
import { naturkunskap1b } from './naturkunskap-1b.mjs';
import { psykologi1, psykologi2 } from './psykologi.mjs';
import { sociologi1 } from './sociologi-1.mjs';
import { filosofi1 } from './filosofi-1.mjs';
import { foretagsekonomi1 } from './foretagsekonomi-1.mjs';
import { foretagsekonomi2 } from './foretagsekonomi-2.mjs';
import { entreprenorskap1 } from './entreprenorskap-1.mjs';
import { juridik1 } from './juridik-1.mjs';
import { matematik5 } from './matematik-5.mjs';
import { matematikFortsattning1b } from './matematik-fortsattning-1b.mjs';
import { programmering1 } from './programmering-1.mjs';
import { idrottOchHalsa2 } from './idrott-och-halsa-2.mjs';
import { modernaSprak1 } from './moderna-sprak-1.mjs';
import { modernaSprak3 } from './moderna-sprak-3.mjs';
import { modernaSprak4 } from './moderna-sprak-4.mjs';
import { engelska3 } from './engelska-3.mjs';
import { engelska4 } from './engelska-4.mjs';
import { engelska5 } from './engelska-5.mjs';
import { engelska6 } from './engelska-6.mjs';
import { engelska7 } from './engelska-7.mjs';
import { elteknik1, automationsteknik1 } from './yrke-elteknik.mjs';
import {
  datorOchKommunikationsteknik1,
  energiteknik1,
} from './yrke-natverk-energi.mjs';
import { byggOchAnlaggning1, byggOchAnlaggning2 } from './yrke-bygg.mjs';
import { fordonOchTransport1, fordonOchTransport2 } from './yrke-fordon.mjs';
import { handel1, handel2 } from './yrke-handel.mjs';
import {
  forsaljningOchKundservice1,
  forsaljningOchKundservice2,
  forsaljningOchKundservice3,
} from './yrke-forsaljning.mjs';
import {
  handelOchHallbarUtveckling1,
  informationOchKommunikation1,
} from './yrke-service-handel.mjs';
import {
  harvardOchSalongskunskap1,
  harvardOchSalongskunskap2,
} from './yrke-frisor.mjs';
import { teknik1, teknik2 } from './yrke-teknik.mjs';
import {
  teknik3,
  arkitektur1,
  byggnadsverk1,
} from './yrke-teknik-samhalle.mjs';
import {
  hallbartSamhallsbyggande1,
  produktionsmetoder1,
  automatiseradeProcesser1,
} from './yrke-teknik-produktion.mjs';
import {
  design1,
  bildOchVisualisering1,
  konstruktion1,
} from './yrke-teknik-design.mjs';
import {
  hallbarProduktion1,
  informationsteknik1,
  webbutveckling1,
} from './yrke-teknik-it.mjs';
import {
  entreprenorskapOchForetagande1,
  juridik2,
  juridik3,
} from './ekonomi-foretagande.mjs';
import {
  estetiskKommunikation1,
  konstarternaOchSamhallet1,
} from './estetiska-amnen.mjs';
import {
  konstOchKultur1,
  konstOchKultur2,
  filosofi2,
} from './humaniora-konst.mjs';
import {
  manniskansSprak1,
  latin1,
  litteratur1,
} from './humaniora-sprak.mjs';
import { modernaSprak2, modernaSprak5 } from './moderna-sprak-nivaer.mjs';
import { languageChapterBank, languageIds } from '../sprak/index.mjs';
import { GYM_LEVELS } from '../sprak/levels.mjs';
import {
  geografi1,
  samhallskunskap3,
  sociologi2,
  ledarskapOchOrganisation1,
} from './samhalle-geografi.mjs';
import { medieproduktion1, medieproduktion2 } from './medieproduktion.mjs';
import {
  medierJournalistik1,
  medierJournalistik2,
} from './medier-journalistik.mjs';
import {
  pedagogik1,
  pedagogik2,
  specialpedagogik1,
  halsopedagogik1,
} from './bf-pedagogik.mjs';
import { naturkunskap1a1, naturkunskap1a2 } from './naturkunskap-nivaer.mjs';
import { matematik1a } from './matematik-1a.mjs';
import { matematik1b } from './matematik-1b.mjs';
import { matematik1c } from './matematik-1c.mjs';

/** Kapitel per ämne och nivå. Fler ämnen läggs till här när de skrivs. */
const CHAPTERS = {
  'biologi:1': biologi1,
  'kemi:2': kemi2,
  'fysik:2': fysik2,
  'matematik:2a': matematik2,
  'matematik:2b': matematik2,
  'matematik:2c': matematik2,
  'matematik-fortsattning:2': matematik2,
  'matematik:4': matematik4,
  'matematik:3b': matematik3b,
  'matematik:3c': matematik3c,
  'svenska:1': svenska1,
  'svenska:2': svenska2,
  'svenska:3': svenska3,
  'engelska:1': engelska1,
  'engelska:2': engelska2,
  'historia:1b1': historia1b1,
  'historia:1a1': historia1a1,
  'historia:1b': historia1b,
  'historia:2b': historia2b,
  'historia:2a': historia2b,
  'samhallskunskap:1b1': samhallskunskap1b1,
  'samhallskunskap:1a1': samhallskunskap1a1,
  'samhallskunskap:1a2': samhallskunskap1a2,
  'samhallskunskap:1b': samhallskunskap1b,
  'samhallskunskap:2': samhallskunskap2,
  'religionskunskap:1': religionskunskap1,
  'religionskunskap:2': religionskunskap2,
  'idrott-och-halsa:1': idrottOchHalsa1,
  'naturkunskap:1b': naturkunskap1b,
  'psykologi:1': psykologi1,
  'psykologi:2': psykologi2,
  'sociologi:1': sociologi1,
  'filosofi:1': filosofi1,
  'foretagsekonomi:1': foretagsekonomi1,
  'foretagsekonomi:2': foretagsekonomi2,
  'entreprenorskap:1': entreprenorskap1,
  'juridik:1': juridik1,
  'matematik:5': matematik5,
  'matematik-fortsattning:1b': matematikFortsattning1b,
  // 1c-varianten har samma centrala innehållsområden som 1b och använder därför samma kapitelbank.
  'matematik-fortsattning:1c': matematikFortsattning1b,
  'programmering:1': programmering1,
  'idrott-och-halsa:2': idrottOchHalsa2,
  'moderna-sprak:1': modernaSprak1,
  'moderna-sprak:3': modernaSprak3,
  'moderna-sprak:4': modernaSprak4,
  'engelska:3': engelska3,
  'engelska:4': engelska4,
  'engelska:5': engelska5,
  'engelska:6': engelska6,
  'engelska:7': engelska7,
  'elteknik:1': elteknik1,
  'automationsteknik:1': automationsteknik1,
  'dator-och-kommunikationsteknik:1': datorOchKommunikationsteknik1,
  'energiteknik:1': energiteknik1,
  'bygg-och-anlaggning:1': byggOchAnlaggning1,
  'bygg-och-anlaggning:2': byggOchAnlaggning2,
  'fordon-och-transport:1': fordonOchTransport1,
  'fordon-och-transport:2': fordonOchTransport2,
  'handel:1': handel1,
  'handel:2': handel2,
  'forsaljning-och-kundservice:1': forsaljningOchKundservice1,
  'forsaljning-och-kundservice:2': forsaljningOchKundservice2,
  'forsaljning-och-kundservice:3': forsaljningOchKundservice3,
  'handel-och-hallbar-utveckling:1': handelOchHallbarUtveckling1,
  'information-och-kommunikation:1': informationOchKommunikation1,
  'harvard-och-salongskunskap:1': harvardOchSalongskunskap1,
  'harvard-och-salongskunskap:2': harvardOchSalongskunskap2,
  'teknik:1': teknik1,
  'teknik:2': teknik2,
  'teknik:3': teknik3,
  'arkitektur:1': arkitektur1,
  'byggnadsverk:1': byggnadsverk1,
  'hallbart-samhallsbyggande:1': hallbartSamhallsbyggande1,
  'produktionsmetoder:1': produktionsmetoder1,
  'automatiserade-processer:1': automatiseradeProcesser1,
  'design:1': design1,
  'bild-och-visualisering:1': bildOchVisualisering1,
  'konstruktion:1': konstruktion1,
  'hallbar-produktion:1': hallbarProduktion1,
  'informationsteknik:1': informationsteknik1,
  'webbutveckling:1': webbutveckling1,
  'entreprenorskap-och-foretagande:1': entreprenorskapOchForetagande1,
  'juridik:2': juridik2,
  'juridik:3': juridik3,
  'estetisk-kommunikation:1': estetiskKommunikation1,
  'konstarterna-och-samhallet:1': konstarternaOchSamhallet1,
  'konst-och-kultur:1': konstOchKultur1,
  'konst-och-kultur:2': konstOchKultur2,
  'filosofi:2': filosofi2,
  'manniskans-sprak:1': manniskansSprak1,
  'latin:1': latin1,
  'litteratur:1': litteratur1,
  'moderna-sprak:2': modernaSprak2,
  'moderna-sprak:5': modernaSprak5,
  'geografi:1': geografi1,
  'samhallskunskap:3': samhallskunskap3,
  'sociologi:2': sociologi2,
  'ledarskap-och-organisation:1': ledarskapOchOrganisation1,
  'medieproduktion:1': medieproduktion1,
  'medieproduktion:2': medieproduktion2,
  'medier-journalistik-och-kommunikation:1': medierJournalistik1,
  'medier-journalistik-och-kommunikation:2': medierJournalistik2,
  'pedagogik:1': pedagogik1,
  'pedagogik:2': pedagogik2,
  'specialpedagogik:1': specialpedagogik1,
  'halsopedagogik:1': halsopedagogik1,
  'naturkunskap:1a1': naturkunskap1a1,
  'naturkunskap:1a2': naturkunskap1a2,
  'biologi:2': biologi2,
  'fysik:1b': fysik1b,
  'kemi:1': kemi1,
  'matematik:1a': matematik1a,
  'matematik:1b': matematik1b,
  'matematik:1c': matematik1c,
};

// Moderna språk: spanska, franska och tyska får en kapitelbank per Gy25-nivå.
for (const languageId of languageIds) {
  for (const level of GYM_LEVELS) {
    const bank = languageChapterBank(languageId, level.id);
    if (bank) CHAPTERS[`${languageId}:${level.id}`] = bank;
  }
}

/** Möjliga ämnen inom individuellt val (200 p). Skolans utbud avgör.
 *
 * Engelska 3–5 och matematik 2a ligger här av samma skäl som engelska 6–7 och
 * matematik 4–5: de är giltiga nivåer i ämneskatalogen som ingen programstruktur
 * gör obligatoriska. Matematik 2a är yrkesprogrammens variant av Matematik 2 och
 * använder samma kapitelbank som 2b och 2c.
 *
 * Halvnivåerna har ingen egen nyckel i CHAPTERS. Samhällskunskap 1b2 samt
 * Naturkunskap 1b1 och 1b2 är delar av den sammanhållna nivå 1b och deras kapitel
 * ligger redan i bankerna för 1b, som är den nivå programstrukturerna anger.
 * Samhällskunskap 1b1 är däremot en egen programrad (NA, 50 p) och har egen bank.
 */
const individuelltVal = [
  // Moderna språk: eleven väljer språk och nivå utifrån sina förkunskaper.
  ...languageIds.flatMap((languageId) => GYM_LEVELS.map((level) => [languageId, level.id])),
  ['moderna-sprak', '3'], ['moderna-sprak', '4'],
  ['engelska', '3'], ['engelska', '4'], ['engelska', '5'],
  ['engelska', '6'], ['engelska', '7'],
  ['matematik', '2a'], ['matematik', '4'], ['matematik', '5'],
  ['idrott-och-halsa', '2'],
  ['programmering', '1'], ['entreprenorskap', '1'],
  ['psykologi', '1'], ['filosofi', '1'],
];

export const gymStudyYears = [
  { id: 'GY1', name: 'GY1' },
  { id: 'GY2', name: 'GY2' },
  { id: 'GY3', name: 'GY3' },
];

export const gymCategories = [
  { id: 'gemensamma', name: 'Gymnasiegemensamma ämnen' },
  { id: 'programgemensamma', name: 'Programgemensamma ämnen' },
  { id: 'inriktning', name: 'Inriktningsämnen' },
  { id: 'fordjupning', name: 'Programfördjupning' },
  { id: 'individuellt', name: 'Individuellt val' },
];

export { gymPrograms, programTypes, getProgram, gymSubjects, getGymSubject, getGymLevel };

/** Kapitel för ett ämne på en nivå, eller tom lista. */
export function getGymChapters(subjectId, levelId) {
  const bank = CHAPTERS[`${subjectId}:${levelId}`];
  if (!bank) return [];
  return Object.entries(bank).map(([slug, chapter]) => ({
    slug,
    title: chapter.title,
    summary: chapter.summary,
    concepts: chapter.concepts ?? [],
  }));
}

/** Ett enskilt kapitel med hela innehållet, eller null. */
export function getGymChapter(subjectId, levelId, slug) {
  return CHAPTERS[`${subjectId}:${levelId}`]?.[String(slug)] ?? null;
}

/** Sant om nivån har färdigskrivna kapitel. */
export function hasGymContent(subjectId, levelId) {
  return Boolean(CHAPTERS[`${subjectId}:${levelId}`]);
}

function subjectEntry(subjectId, levelId, points, category) {
  const subject = getGymSubject(subjectId);
  const level = getGymLevel(subjectId, levelId);
  if (!subject || !level) return null;
  const chapters = getGymChapters(subjectId, levelId);
  return {
    category,
    subjectId,
    name: subject.name,
    icon: subject.icon,
    levelId,
    levelName: level.label,
    points: points ?? level.points,
    chapterCount: chapters.length,
    hasContent: chapters.length > 0,
    chapters,
  };
}

function listFrom(rows, category) {
  return rows.map(([subjectId, levelId, points]) => subjectEntry(subjectId, levelId, points, category)).filter(Boolean);
}

/** Alla ämnen för ett program, grupperade i de fem kategorierna. */
export function subjectsForProgram(code, inriktningId = null) {
  const program = getProgram(code);
  if (!program) return null;
  const inriktning = program.inriktningar.find((i) => i.id === inriktningId) ?? program.inriktningar[0] ?? null;
  const groups = {
    gemensamma: listFrom(program.general, 'gemensamma'),
    programgemensamma: listFrom(program.program, 'programgemensamma'),
    inriktning: listFrom(inriktning?.subjects ?? [], 'inriktning'),
    fordjupning: listFrom(program.fordjupning ?? [], 'fordjupning'),
    individuellt: listFrom(individuelltVal, 'individuellt'),
  };
  return { program, inriktning, groups };
}

/** Programöversikt utan ämneslistor, för första steget i valet. */
export function programOverview() {
  return gymPrograms.map((p) => ({
    code: p.code,
    name: p.name,
    type: p.type,
    description: p.description,
    inriktningar: p.inriktningar.map((i) => ({ id: i.id, name: i.name })),
    hasInriktningar: p.inriktningar.length > 0,
    verified: p.verified,
    notes: p.notes ?? [],
  }));
}

/** Uppslag begrepp → förklaring, byggt en gång för alla kapitel. */
/** @type {Map<string, { sentence: string, tier: number, score: number }> | null} */
let conceptIndex = null;
function gymConceptIndex() {
  if (!conceptIndex) {
    const entries = [];
    for (const [key, bank] of Object.entries(CHAPTERS)) {
      const subjectId = key.split(':')[0];
      for (const chapter of Object.values(bank)) entries.push({ subjectId, chapter });
    }
    conceptIndex = createConceptIndex(entries);
  }
  return conceptIndex;
}

/** Sammanställd lektion för ett gymnasiekapitel. */
export function buildGymLesson(subjectId, levelId, slug) {
  const chapter = getGymChapter(subjectId, levelId, slug);
  const subject = getGymSubject(subjectId);
  const level = getGymLevel(subjectId, levelId);
  if (!chapter || !subject || !level) return null;
  const concepts = chapter.concepts ?? [];
  const resolveFigure = (value) => {
    if (!value) return null;
    if (typeof value === 'string') return getFigure(value);
    return value.svg ? value : null;
  };
  // Nya genomgångar (standard gy25-v2) placerar granskade figurer inne i
  // den fördjupade förklaringen, direkt efter stycket de hör till.
  const parts = (chapter.parts ?? []).map((part) => ({
    ...part,
    figure: resolveFigure(part.figure),
    figures: (part.figures ?? []).map((entry) => ({
      id: entry.id ?? '',
      afterParagraph: Number.isInteger(entry.afterParagraph) ? entry.afterParagraph : null,
      figure: resolveFigure(entry.id ?? entry.figure),
    })),
  }));
  const lesson = {
    source: `Gy25 · ${subject.name} · ${level.label}`,
    subject: { id: subject.id, name: subject.name, icon: subject.icon },
    level: { id: level.id, name: level.label, points: level.points },
    slug,
    title: chapter.title,
    summary: chapter.summary,
    standard: chapter.standard ?? null,
    concepts,
    // Nya genomgångar har handskrivna begreppsförklaringar i keyConcepts. De
    // används först; äldre kapitel faller tillbaka på den automatiska analysen.
    conceptExplanations: (() => {
      const explained = explainConcepts(concepts, gymConceptIndex(), { chapter, subjectId });
      const keyed = chapter.keyConcepts ?? [];
      return concepts.map((term, index) =>
        keyed.find((entry) => entry.term === term)?.meaning ?? explained[index] ?? '');
    })(),
    // Endast granskade figurer som kapitlet själv pekar ut.
    figures: (chapter.figures ?? []).map((id) => getFigure(id)).filter(Boolean),
    intro: chapter.intro ?? [],
    coreIdea: chapter.coreIdea ?? [],
    keyConcepts: chapter.keyConcepts ?? [],
    parts,
    model: chapter.model ?? null,
    process: chapter.process ?? null,
    example: chapter.example ?? null,
    // Flera genomräknade exempel och gränser/undantag enligt matematikens
    // undervisningsstandard. Tomma listor för kapitel som inte har dem.
    examples: chapter.examples ?? [],
    notes: chapter.notes ?? [],
    misconceptions: chapter.misconceptions ?? [],
    exam: chapter.exam ?? [],
    inquiry: chapter.inquiry ?? '',
    assessment: chapter.assessment ?? '',
  };
  // Alla kapitel får den sexdelade standarden. Handskrivna kapitel som redan
  // följer gy25-v2 behålls oförändrade; övriga får nivåanpassad fördjupning.
  return standardizeGymLesson(lesson, { subjectId, levelId });
}

/** Kontroll att ett kapitel finns i ämnet och på nivån. */
export function gymChapterExists(subjectId, levelId, slug) {
  return Boolean(getGymChapter(subjectId, levelId, slug));
}
