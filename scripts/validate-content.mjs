// Kontrollerar Lgr22-katalogen, de sex lektionsdelarna och alla frågebanker.
// Appen innehåller endast grundskolan; gymnasiet ingår inte i valideringen.
import { lgr22 } from '../content/lgr22.mjs';
import { bandSubjectsFor } from '../content/band-subjects.mjs';
import { allAreaKeys } from '../content/catalog.mjs';
import { buildExercises, buildQuestionPool } from '../content/questions.mjs';
import { buildLesson } from '../content/lessons.mjs';
import { getFeaturedLesson } from '../content/featured-swedish.mjs';
import {
  areaExampleCoverage,
  getAreaExample,
  getAreaNote,
  getConceptEntry,
  SUBJECT_TEACHING,
} from '../content/teaching/index.mjs';
import { CHAPTERS, getChapter } from '../content/theory/index.mjs';
import { getFigure } from '../content/theory/figures.mjs';

// Årskurs 6–9 har dessutom tre moderna språk med tio områden vardera.
const expected = { 1: 17, 2: 18, 3: 18, 4: 72, 5: 76, 6: 125, 7: 126, 8: 127, 9: 126 };
const sectionTitles = ['Introduktion', 'Grundläggande begrepp', 'Fördjupad teori', 'Samband', 'Tänka själv', 'Sammanfattning'];
let failed = false;
let teacherLessons = 0;
const openings = new Map();
const ideas = new Map();
let missingNotes = 0;

for (const grade of lgr22.grades) {
  const subjects = [...grade.subjects, ...bandSubjectsFor(grade.grade)];
  const areas = subjects.reduce((sum, s) => sum + s.areas.length, 0);
  const ok = expected[grade.grade] === areas;
  console.log(`Årskurs ${grade.grade}: ${areas} områden ${ok ? 'OK' : `FEL (förväntat ${expected[grade.grade]})`}`);
  if (!ok) failed = true;

  for (const subject of subjects) {
    for (const area of subject.areas) {
      if (!area.slug || !area.title || !area.summary || !Array.isArray(area.concepts) || area.concepts.length === 0) {
        console.log(`  Ofullständigt område: ${subject.id}/${area.slug}`);
        failed = true;
      }
      const lesson = buildLesson(area, subject, { grade: grade.grade });
      if (lesson.sections?.length !== 6 || lesson.sections.some((section, index) => section.title !== sectionTitles[index])) {
        console.log(`  Lektionen har inte sex rätt delar: ${subject.id}/${area.slug}`);
        failed = true;
      }
      if (!lesson.intro || lesson.steps?.length < 4 || !lesson.summary) {
        console.log(`  Lektionen saknar introduktion, steg eller sammanfattning: ${subject.id}/${area.slug}`);
        failed = true;
      }
      if (lesson.sections.some((section) => typeof section.body !== 'string' || section.body.length < 120)) {
        console.log(`  Lektionsdel är för kort: ${subject.id}/${area.slug}`);
        failed = true;
      }
      if (String(lesson.generatedBy ?? '').startsWith('teaching-')) {
        teacherLessons++;
        const chapter = getChapter(subject.id, grade.grade, area.title);
        const note = getAreaNote(subject.id, grade.grade, area.title) ?? (chapter
          ? { open: chapter.intro[0], idea: chapter.summary[0], pitfall: chapter.pitfall }
          : null);
        if (!note) {
          console.log(`  Området saknar egen text: ${subject.id}/${area.slug}`);
          missingNotes++;
          failed = true;
        } else {
          if (!note.open || note.open.length < 60) {
            console.log(`  Området saknar egen inledning: ${subject.id}/${area.slug}`);
            failed = true;
          }
          if (!note.idea || note.idea.length < 40) {
            console.log(`  Området saknar egen kärnidé: ${subject.id}/${area.slug}`);
            failed = true;
          }
          if (!note.pitfall?.myth || !note.pitfall?.correction) {
            console.log(`  Området saknar egen missuppfattning: ${subject.id}/${area.slug}`);
            failed = true;
          }
          if (!lesson.sections[0].body.includes(note.open)) {
            console.log(`  Lektionen använder inte områdets egen inledning: ${subject.id}/${area.slug}`);
            failed = true;
          }
          // Samma område återkommer i flera årskurser (t.ex. åk 4–6). Det är
          // avsiktligt att texten då är gemensam. Två olika områden får däremot
          // inte dela inledning eller kärnidé.
          const identity = `${subject.id}|${area.title}`;
          for (const [value, label] of [[note.open, 'inledning'], [note.idea, 'kärnidé']]) {
            const map = label === 'inledning' ? openings : ideas;
            const owner = map.get(value);
            if (owner && owner !== identity) {
              console.log(`  Samma ${label} används av ${owner} och ${identity}`);
              failed = true;
            } else {
              map.set(value, identity);
            }
          }
        }
        if ((lesson.workedExample?.steps?.length ?? 0) < 5) {
          console.log(`  Lektionen saknar genomfört exempel: ${subject.id}/${area.slug}`);
          failed = true;
        }
        if ((lesson.misconceptions?.length ?? 0) < 4) {
          console.log(`  Lektionen saknar missuppfattningar: ${subject.id}/${area.slug}`);
          failed = true;
        }
        if ((lesson.independentQuestions?.length ?? 0) < 4) {
          console.log(`  Lektionen saknar frågor att tänka själv: ${subject.id}/${area.slug}`);
          failed = true;
        }
        // Kapitelfokus: lektionen ska förklara området, inte beskriva ämnet.
        const teaching = SUBJECT_TEACHING[subject.id];
        const bandName = grade.grade <= 3 ? 'lag' : grade.grade <= 6 ? 'mellan' : 'hog';
        const bandInfo = teaching?.bands?.[bandName];
        const lessonText = [
          lesson.intro,
          ...lesson.sections.map((section) => section.body),
          ...(lesson.workedExample?.steps ?? []).map((step) => step.text),
          lesson.summary,
        ].join(' ');
        for (const [label, text] of [
          ['ämnesbeskrivning', teaching?.essence],
          ['ämnessamband', teaching?.connection],
          ['ämnesmotiv', teaching?.why],
          ['bandfokus', bandInfo?.focus],
          ['bandexempel', bandInfo?.realWorld],
        ]) {
          if (text && lessonText.includes(text)) {
            console.log(`  Lektionen beskriver ämnet i stället för kapitlet (${label}): ${subject.id}/${area.slug}`);
            failed = true;
          }
        }
        const lessonParagraphs = lesson.sections.flatMap((section) => section.paragraphs ?? []);
        const seenParagraphs = new Set();
        for (const paragraph of lessonParagraphs) {
          if (paragraph.length < 80) continue;
          if (seenParagraphs.has(paragraph)) {
            console.log(`  Samma stycke upprepas i lektionen: ${subject.id}/${area.slug}`);
            failed = true;
            break;
          }
          seenParagraphs.add(paragraph);
        }
        if (subject.id === 'matematik') {
          const example = getAreaExample('matematik', grade.grade, area.title);
          if (!example) {
            console.log(`  Matematikområdet saknar räkneexempel: ${area.slug}`);
            failed = true;
          } else if (!/\d/.test(example) || !/[=+−·÷/]/.test(example)) {
            console.log(`  Räkneexemplet saknar siffror eller uträkning: ${area.slug}`);
            failed = true;
          }
          const workedText = (lesson.workedExample?.steps ?? []).map((step) => step.text).join(' ');
          if (!/\d/.test(workedText) || !/[=+−·÷/]/.test(workedText)) {
            console.log(`  Matematiklektionen saknar genomräknat steg: ${subject.id}/${area.slug}`);
            failed = true;
          }
        }
        for (const concept of area.concepts) {
          if (!getConceptEntry(subject.id, concept)) {
            console.log(`  Begrepp saknar förklaring: ${subject.id}/${area.slug}/${concept}`);
            failed = true;
          }
        }
      }
    }
  }
}

console.log(`Lärarbyggda lektioner: ${teacherLessons}`);
console.log(`Unika områdesinledningar: ${openings.size}, unika kärnidéer: ${ideas.size}, områden utan egen text: ${missingNotes}`);
console.log(`Områden med egna räkneexempel: ${JSON.stringify(areaExampleCoverage())}`);
if (teacherLessons !== 544) {
  console.log('  Fel: alla områden utom den färdigskrivna svensklektionen ska ha en lärarbyggd lektion.');
  failed = true;
}

const keys = [...allAreaKeys()];
console.log(`Totalt ${keys.length} grundskoleområden`);

// Utvald färdigskriven lektion: kontrollera att den verkligen innehåller den
// undervisning som Studiefliken ska visa, inte bara sex rubriker.
const featuredKey = 'grund:g9:svenska:litteraturanalys';
const featuredLesson = getFeaturedLesson('svenska', 'litteraturanalys', 9);
if (!featuredLesson) {
  console.log('  Fel: den färdigskrivna svensklektionen saknas.');
  failed = true;
} else {
  const readingParagraphs = featuredLesson.reading?.paragraphs?.length ?? 0;
  const workedSteps = featuredLesson.workedExample?.steps?.length ?? 0;
  const misconceptions = featuredLesson.misconceptions?.length ?? 0;
  const independentQuestions = featuredLesson.independentQuestions?.length ?? 0;
  const featuredExercises = buildExercises(featuredKey, 6);
  const featuredQuiz = buildQuestionPool(featuredKey, 30);
  if (readingParagraphs < 5) { console.log('  Fel: lästexten är för kort.'); failed = true; }
  if (workedSteps < 5) { console.log('  Fel: det genomförda exemplet saknar steg.'); failed = true; }
  if (misconceptions < 5) { console.log('  Fel: lektionen tar inte upp tillräckligt många missuppfattningar.'); failed = true; }
  if (independentQuestions < 5) { console.log('  Fel: lektionen saknar frågor för eget tänkande.'); failed = true; }
  if (featuredExercises.length !== 6) { console.log('  Fel: den färdigskrivna lektionen ska ha sex övningar.'); failed = true; }
  if (!featuredQuiz || featuredQuiz.length !== 30) { console.log('  Fel: den färdigskrivna lektionen ska ha 30 quizfrågor.'); failed = true; }
  console.log(`Färdigskriven lektion: ${readingParagraphs} stycken text, ${workedSteps} exempelsteg, ${misconceptions} missuppfattningar, ${featuredExercises.length} övningar, ${featuredQuiz?.length ?? 0} quizfrågor`);
}

let withQuiz = 0;
for (const key of keys) {
  const pool = buildQuestionPool(key, 30);
  const prompts = new Set();
  if (!pool) continue;
  withQuiz++;
  if (pool.length !== 30) {
    console.log(`  Frågebank ${key} har ${pool.length} frågor`);
    failed = true;
  }
  for (const q of pool) {
    if (q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3) {
      console.log(`  Ogiltig fråga i ${key}: ${q.prompt}`);
      failed = true;
      break;
    }
    if (new Set(q.options).size !== 4) {
      console.log(`  Dubblettalternativ i ${key}: ${q.prompt} -> ${q.options.join(' | ')}`);
      failed = true;
      break;
    }
    if (!q.explanation) {
      console.log(`  Saknar förklaring i ${key}: ${q.prompt}`);
      failed = true;
      break;
    }
    if (prompts.has(q.prompt)) {
      console.log(`  Upprepad fråga i ${key}: ${q.prompt}`);
      failed = true;
      break;
    }
    prompts.add(q.prompt);
  }
}
console.log(`Områden med frågebank: ${withQuiz}/${keys.length}`);
if (withQuiz !== keys.length) {
  console.log('  Fel: alla områden måste ha minst 30 frågor.');
  failed = true;
}

// Inget kapitel får upprepa en mening, och två kapitel i samma ämne och
// årskurs får inte dela en hel mening. Eleven ska möta ny text varje gång.
function chapterSentences(chapter) {
  const out = [];
  const push = (value) => {
    if (typeof value !== 'string') return;
    for (const part of value.split(/(?<=[.!?])\s+/)) {
      const text = part.trim();
      if (text.split(/\s+/).length >= 5) out.push(text);
    }
  };
  (chapter.intro ?? []).forEach(push);
  (chapter.parts ?? []).forEach((part) => {
    (part.paragraphs ?? []).forEach(push);
    (part.bullets ?? []).forEach(push);
  });
  (chapter.concepts ?? []).forEach((entry) => push(entry.text));
  (chapter.example?.steps ?? []).forEach((step) => push(step.text));
  (chapter.connections ?? []).forEach(push);
  (chapter.summary ?? []).forEach(push);
  (chapter.exam ?? []).forEach(push);
  if (chapter.pitfall) push(chapter.pitfall.myth), push(chapter.pitfall.correction);
  push(chapter.inquiry);
  push(chapter.assessment);
  return out;
}

let repeatedInside = 0;
let sharedAcrossChapters = 0;
for (const [subjectId, grades] of Object.entries(CHAPTERS)) {
  for (const [grade, bank] of Object.entries(grades)) {
    const owners = new Map();
    for (const [title, chapter] of Object.entries(bank)) {
      const local = new Set();
      for (const text of chapterSentences(chapter)) {
        if (local.has(text)) {
          console.log(`  Meningen upprepas i ${subjectId}/${grade}: ${title} – "${text.slice(0, 60)}"`);
          repeatedInside += 1;
        }
        local.add(text);
        if (!owners.has(text)) owners.set(text, new Set());
        owners.get(text).add(title);
      }
    }
    for (const [text, titles] of owners) {
      if (titles.size > 1) {
        console.log(`  Samma mening i ${subjectId}/${grade}: ${[...titles].join(' | ')} – "${text.slice(0, 50)}"`);
        sharedAcrossChapters += 1;
      }
    }
  }
}
console.log(`Upprepade meningar inom ett område: ${repeatedInside}`);
console.log(`Meningar som delas av flera kapitel: ${sharedAcrossChapters}`);
if (repeatedInside > 0 || sharedAcrossChapters > 0) failed = true;

// Varje kapitel ska kunna visa sina figurer: id:t måste finnas i figurbanken och
// figuren måste ha rubrik, förklaring, SVG, läsanvisning och namngivna delar.
let figuresUsed = 0;
let figureErrors = 0;
for (const [subjectId, grades] of Object.entries(CHAPTERS)) {
  for (const [grade, bank] of Object.entries(grades)) {
    for (const [title, chapter] of Object.entries(bank)) {
      const ids = [...(chapter.figures ?? []), ...(chapter.parts ?? []).map((part) => part.figure).filter(Boolean)];
      for (const id of ids) {
        const figure = getFigure(id);
        if (!figure) {
          console.log(`  Figuren ${id} saknas i figurbanken: ${subjectId}/${grade} ${title}`);
          figureErrors += 1;
          continue;
        }
        figuresUsed += 1;
        if (!figure.title || !figure.caption || !figure.readout) {
          console.log(`  Figuren ${id} saknar rubrik, förklaring eller läsanvisning: ${title}`);
          figureErrors += 1;
        }
        if (!String(figure.svg ?? '').startsWith('<svg') || !String(figure.svg).includes('viewBox')) {
          console.log(`  Figuren ${id} har ingen giltig SVG: ${title}`);
          figureErrors += 1;
        }
        if ((figure.parts ?? []).length < 2) {
          console.log(`  Figuren ${id} saknar namngivna delar: ${title}`);
          figureErrors += 1;
        }
      }
    }
  }
}
const chaptersWithFigures = Object.values(CHAPTERS).reduce(
  (sum, grades) => sum + Object.values(grades).reduce((inner, bank) => inner + Object.values(bank).filter((chapter) => (chapter.figures ?? []).length || (chapter.parts ?? []).some((part) => part.figure)).length, 0),
  0
);
console.log(`Kapitel med figur: ${chaptersWithFigures}, figurer inkopplade: ${figuresUsed}`);
if (figureErrors > 0) failed = true;

process.exit(failed ? 1 : 0);
