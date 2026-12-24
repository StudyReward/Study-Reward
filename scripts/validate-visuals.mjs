// Kontrollerar lektionernas bilder.
//
// Regeln är att en bild bara får visas när kapitlet pekar ut en granskad figur
// som förklarar just det området. Automatiskt genererade "förklaringsbilder"
// (samma mall för alla områden, med begrepp som etiketter) är borttagna.
//
// Skriptet kontrollerar:
//   1. att den automatiska bildgeneratorn inte används längre,
//   2. att varje granskad figur har rubrik, alt-text, förklaring, läsanvisning
//      och minst två namngivna delar,
//   3. att varje kapitel som pekar ut en figur får just den figuren,
//   4. att lektioner utan granskad figur inte visar någon bild alls,
//   5. att matematikfigurerna innehåller de kontrollerade siffrorna.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lgr22 } from '../content/lgr22.mjs';
import { bandSubjectsFor } from '../content/band-subjects.mjs';
import { buildLesson } from '../content/lessons.mjs';
import { CHAPTERS } from '../content/theory/index.mjs';
import { FIGURES, getFigure } from '../content/theory/figures.mjs';
import { gymSubjects, getGymChapters, getGymChapter, buildGymLesson } from '../content/gymnasium/index.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const textsOf = (svg) => [...String(svg).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((match) => match[1].trim());

// ------------------------------------------------------- ingen automatisk bild
check(!fs.existsSync(path.join(root, 'content/theory/illustrations.mjs')), 'Den automatiska bildgeneratorn finns kvar.');
for (const file of ['content/lessons.mjs', 'content/teaching/index.mjs', 'content/gymnasium/index.mjs', 'content/featured-swedish.mjs']) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  check(!source.includes('buildIllustration'), `${file} använder fortfarande den automatiska bildgeneratorn.`);
}

// ------------------------------------------------------- granskade figurer
const figureIds = Object.keys(FIGURES);
for (const [id, figure] of Object.entries(FIGURES)) {
  const texts = textsOf(figure.svg);
  check(typeof figure.title === 'string' && figure.title.trim().length >= 8, `Figuren ${id} saknar rubrik.`);
  check(/role="img"/.test(figure.svg), `Figuren ${id} saknar role="img".`);
  check(/aria-label="[^"]{8,}"/.test(figure.svg), `Figuren ${id} saknar alt-text.`);
  check(texts.length >= 4, `Figuren ${id} har för få etiketter (${texts.length}).`);
  check(texts.every((text) => text.length > 0), `Figuren ${id} har en tom etikett.`);
  check(!texts.some((text) => /^(exempel|ämnet|kapitlet)$/i.test(text)), `Figuren ${id} har en platshållaretikett.`);
  check(typeof figure.caption === 'string' && figure.caption.length >= 60, `Figuren ${id} saknar en förklarande bildtext.`);
  check(typeof figure.readout === 'string' && figure.readout.length >= 40, `Figuren ${id} saknar en läsanvisning.`);
  check(Array.isArray(figure.parts) && figure.parts.length >= 2, `Figuren ${id} saknar namngivna delar.`);
  check((figure.parts ?? []).every((part) => part?.label && part?.text), `Figuren ${id} har en del utan etikett eller text.`);
}

// ------------------------------------------------------- kapitel och lektioner
let chapterReferences = 0;
const chaptersWithFigures = new Set();
const usedFigures = new Set();
for (const [subjectId, grades] of Object.entries(CHAPTERS)) {
  for (const [grade, bank] of Object.entries(grades)) {
    for (const [title, chapter] of Object.entries(bank)) {
      const ids = [...(chapter.figures ?? []), ...(chapter.parts ?? []).map((part) => part.figure).filter(Boolean)];
      if (!ids.length) continue;
      chaptersWithFigures.add(`${subjectId}:${grade}:${title}`);
      for (const id of ids) {
        const figure = getFigure(id);
        check(Boolean(figure), `Kapitlet ${subjectId}/${grade}/${title} pekar på figuren "${id}" som inte finns.`);
        if (figure) {
          chapterReferences += 1;
          usedFigures.add(id);
        }
      }
    }
  }
}

const mathChapters = CHAPTERS.matematik ?? {};
const expectedMathFigures = {
  '1:Addition och subtraktion': 'tallinje-addition',
  '3:Bråk som delar av helhet': 'brak-delar',
  '6:Procent och förändring': 'procent-rabatt',
  '8:Procent och förändring': 'procent-faktor-bar',
};
for (const [key, figureId] of Object.entries(expectedMathFigures)) {
  const [grade, title] = key.split(':');
  check(mathChapters[grade]?.[title]?.figures?.includes(figureId), `Matematikkapitlet ${key} saknar figuren ${figureId}.`);
}

// Alla grundskolelektioner: bild bara om kapitlet har en granskad figur.
let grundLessons = 0;
let grundWithFigure = 0;
for (const grade of lgr22.grades) {
  for (const subject of [...grade.subjects, ...bandSubjectsFor(grade.grade)]) {
    for (const area of subject.areas) {
      const lesson = buildLesson(area, subject, { grade: grade.grade });
      grundLessons += 1;
      for (const figure of lesson.figures ?? []) {
        check(Boolean(figure.id), `${subject.id}/${area.slug} (åk ${grade.grade}) visar en bild som inte är en granskad figur.`);
      }
      if ((lesson.figures ?? []).length) grundWithFigure += 1;
      const chapter = CHAPTERS[subject.id]?.[grade.grade]?.[area.title];
      const expected = (chapter?.figures ?? []).length;
      check((lesson.figures ?? []).length === expected, `${subject.id}/${area.slug} (åk ${grade.grade}) visar ${(lesson.figures ?? []).length} bilder, kapitlet anger ${expected}.`);
    }
  }
}

// Gymnasiet: samma regel.
let gymLessons = 0;
let gymWithFigure = 0;
for (const [subjectId, subject] of Object.entries(gymSubjects)) {
  for (const level of subject.levels ?? []) {
    for (const chapter of getGymChapters(subjectId, level.id) ?? []) {
      const lesson = buildGymLesson(subjectId, level.id, chapter.slug ?? chapter.id);
      gymLessons += 1;
      if (!lesson) continue;
      // Gy25-standard: figurer kan ligga både i kapitlet och inne i en
      // fördjupad del (part.figures). Alla måste vara granskade figurer.
      const rawChapter = getGymChapter(subjectId, level.id, chapter.slug ?? chapter.id);
      for (const part of rawChapter?.parts ?? []) {
        const ids = [
          ...(part.figure ? [part.figure] : []),
          ...(part.figures ?? []).map((entry) => entry?.id ?? entry).filter(Boolean),
        ];
        for (const id of ids) {
          check(Boolean(getFigure(id)), `Gymnasiet ${subjectId}/${level.id}/${chapter.slug} pekar på figuren "${id}" som inte finns.`);
        }
      }
      const inlineFigures = (lesson.parts ?? []).flatMap((part) => [
        ...(part.figure ? [part.figure] : []),
        ...(part.figures ?? []).map((entry) => entry.figure).filter(Boolean),
      ]);
      const figures = [...(lesson.figures ?? []), ...inlineFigures];
      for (const figure of figures) {
        check(Boolean(figure.id), `Gymnasiet ${subjectId}/${level.id}/${chapter.slug} visar en bild som inte är en granskad figur.`);
        check(Boolean(figure.caption) && Boolean(figure.svg), `Gymnasiet ${subjectId}/${level.id}/${chapter.slug} visar en figur utan bildtext eller SVG.`);
      }
      if (figures.length) gymWithFigure += 1;
    }
  }
}

// Matematikfigurernas siffror ska stämma med exemplet i texten.
const mathFacts = {
  'tallinje-addition': ['5 + 3 = 8', '8 − 3 = 5'],
  'brak-delar': ['3/4', 'Nämnaren 4'],
  'procent-rabatt': ['0,20 · 800 = 160', '800 − 160 = 640'],
  'procent-faktor-bar': ['480/500 = 0,96', '(0,96 − 1) · 100 % = −4 %'],
};
for (const [id, facts] of Object.entries(mathFacts)) {
  const text = `${FIGURES[id].title} ${textsOf(FIGURES[id].svg).join(' ')} ${FIGURES[id].caption}`;
  for (const fact of facts) check(text.includes(fact), `Figuren ${id} saknar kontrollen "${fact}".`);
}

const removed = grundLessons + gymLessons + 1;
console.log('Bilder i lektionerna');
console.log(`  Granskade figurer i banken: ${figureIds.length} (används ${chapterReferences} gånger i ${chaptersWithFigures.size} kapitel).`);
console.log(`  Nya matematikfigurer: 4 (åk 1, 3, 6 och 8).`);
console.log(`  Lektioner med bild: ${grundWithFigure} av ${grundLessons} i grundskolan, ${gymWithFigure} av ${gymLessons} i gymnasiet.`);
console.log(`  Borttagna automatiska bilder: ${removed} (${grundLessons} grundlektioner, ${gymLessons} gymkapitel, 1 svensklektion).`);

if (errors.length) {
  console.error('Bildkontrollen hittade fel:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log('Bilder: alla visade bilder är granskade figurer med förklaring och läsanvisning.');
