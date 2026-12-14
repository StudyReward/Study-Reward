// Kontrollerar undervisningsstandarden för matematik: varje färdigskrivet
// kapitel ska ha introduktion, teori i flera delar, begrepp, formel med
// symbolförklaring, arbetsgång, minst två genomräknade exempel med tolkning,
// gränser och undantag, missuppfattningar och provpunkter. Kapitlet måste
// dessutom höra till ett område som faktiskt finns i årskursen.
import { lgr22 } from '../content/lgr22.mjs';
import { CHAPTERS } from '../content/theory/index.mjs';
import { buildLesson } from '../content/lessons.mjs';

const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };

const mathByGrade = new Map();
for (const grade of lgr22.grades) {
  const subject = grade.subjects.find((item) => item.id === 'matematik');
  if (subject) mathByGrade.set(grade.grade, { subject, areas: subject.areas });
}

const improved = [];
const bank = CHAPTERS.matematik ?? {};

for (const [gradeKey, chapters] of Object.entries(bank)) {
  const grade = Number(gradeKey);
  const entry = mathByGrade.get(grade);
  check(Boolean(entry), `Matematikkapitel finns för årskurs ${grade}, som saknar matematik.`);
  if (!entry) continue;
  for (const [title, chapter] of Object.entries(chapters)) {
    const label = `åk ${grade} "${title}"`;
    const area = entry.areas.find((item) => item.title === title);
    check(Boolean(area), `${label}: titeln matchar inget område i Lgr22 och används därför aldrig.`);
    if (!area) continue;

    check(chapter.title === title, `${label}: kapitlets title stämmer inte med nyckeln.`);
    check(Array.isArray(chapter.summary) && chapter.summary.length >= 2, `${label}: sammanfattningen behöver minst två meningar.`);
    check(Array.isArray(chapter.intro) && chapter.intro.length >= 2, `${label}: introduktionen behöver minst två stycken.`);
    check(chapter.intro?.every((text) => typeof text === 'string' && text.length >= 120), `${label}: ett introduktionsstycke är för kort.`);

    check(Array.isArray(chapter.concepts) && chapter.concepts.length >= 4, `${label}: minst fyra begrepp med definition krävs.`);
    for (const concept of chapter.concepts ?? []) {
      check(typeof concept?.term === 'string' && concept.term.trim().length > 0, `${label}: begrepp saknar term.`);
      check(typeof concept?.text === 'string' && concept.text.length >= 60, `${label}: begreppet "${concept?.term}" har ingen riktig förklaring.`);
    }

    check(Array.isArray(chapter.parts) && chapter.parts.length >= 3, `${label}: teorin behöver minst tre delar.`);
    for (const part of chapter.parts ?? []) {
      check(typeof part?.heading === 'string' && part.heading.length > 0, `${label}: teoridel saknar rubrik.`);
      check(Array.isArray(part?.paragraphs) && part.paragraphs.length >= 2, `${label}: teoridelen "${part?.heading}" behöver minst två stycken.`);
      check(part?.paragraphs?.every((text) => typeof text === 'string' && text.length >= 80), `${label}: ett stycke i "${part?.heading}" är för kort.`);
    }

    check(Boolean(chapter.model?.formula), `${label}: modellen saknar formel.`);
    check(Array.isArray(chapter.model?.symbols) && chapter.model.symbols.length >= 2, `${label}: formelns symboler måste förklaras.`);
    for (const symbol of chapter.model?.symbols ?? []) {
      check(Boolean(symbol?.symbol && symbol?.meaning), `${label}: en symbol i formeln saknar förklaring.`);
    }
    check(Boolean(chapter.model?.note), `${label}: modellen saknar förklaring av när den används.`);

    check(Array.isArray(chapter.process?.steps) && chapter.process.steps.length >= 4, `${label}: arbetsgången behöver minst fyra steg.`);

    check(Array.isArray(chapter.examples) && chapter.examples.length >= 2, `${label}: minst två genomräknade exempel krävs.`);
    for (const example of chapter.examples ?? []) {
      check(typeof example?.title === 'string' && example.title.length > 0, `${label}: ett exempel saknar rubrik.`);
      check(Array.isArray(example?.steps) && example.steps.length >= 3, `${label}: exemplet "${example?.title}" behöver minst tre steg.`);
      check(example?.steps?.every((step) => Boolean(step?.label && step?.text)), `${label}: ett steg i "${example?.title}" saknar text.`);
      check(typeof example?.answer === 'string' && example.answer.length > 0, `${label}: exemplet "${example?.title}" saknar svar.`);
      check(typeof example?.interpretation === 'string' && example.interpretation.length >= 40, `${label}: exemplet "${example?.title}" saknar tolkning av svaret.`);
    }

    check(Array.isArray(chapter.notes) && chapter.notes.length >= 2, `${label}: gränser och undantag behöver minst två punkter.`);
    check(Array.isArray(chapter.misconceptions) && chapter.misconceptions.length >= 3, `${label}: minst tre vanliga misstag krävs.`);
    check(Array.isArray(chapter.exam) && chapter.exam.length >= 4, `${label}: minst fyra provpunkter krävs.`);
    check(Array.isArray(chapter.connections) && chapter.connections.length >= 1, `${label}: sambanden med andra områden saknas.`);

    // Lektionen som eleven får måste innehålla de nya blocken. Det första
    // exemplet blir lektionens genomgångna exempel (fråga, steg, svar,
    // tolkning) och resten ligger i exempellistan.
    const lesson = buildLesson(area, entry.subject, { grade });
    check((lesson.workedExample?.steps?.length ?? 0) >= 5, `${label}: lektionen saknar ett genomgånget exempel med minst fem steg.`);
    const workedText = (lesson.workedExample?.steps ?? []).map((step) => step.text).join(' ');
    check(/\d/.test(workedText) && /[=+−·÷/]/.test(workedText), `${label}: det genomgångna exemplet innehåller ingen räkning.`);
    check(Array.isArray(lesson.examples) && lesson.examples.length >= 1, `${label}: lektionen visar inte de övriga genomräknade exemplen.`);
    check(Array.isArray(lesson.notes) && lesson.notes.length >= 2, `${label}: lektionen visar inte gränser och undantag.`);
    const titles = [lesson.workedExample?.title, ...(lesson.examples ?? []).map((example) => example.title)];
    check(new Set(titles).size === titles.length, `${label}: samma exempel visas två gånger.`);

    improved.push({ grade, title, parts: chapter.parts.length, examples: chapter.examples.length, concepts: chapter.concepts.length });
  }
}

// Årskurs 8-kapitlet om förändringsfaktor ska ta upp alla tre fallen och skilja
// på procent och procentenheter, enligt undervisningsstandarden.
const change = bank[8]?.['Procent och förändring'];
if (!change) {
  errors.push('Kapitlet "Procent och förändring" för åk 8 saknas.');
} else {
  const text = [
    ...change.parts.flatMap((part) => [part.heading, ...part.paragraphs, ...(part.bullets ?? [])]),
    ...change.concepts.map((concept) => concept.text),
    ...change.examples.map((example) => `${example.title} ${example.prompt ?? ''} ${example.steps.map((step) => step.text).join(' ')}`),
    ...change.notes,
  ].join(' ');
  check(/nytt värde\s*\/\s*gammalt värde/i.test(text), 'Förändringsfaktor: kvoten nytt värde / gammalt värde förklaras inte.');
  check(/större än 1/i.test(text), 'Förändringsfaktor: fallet ökning (faktor större än 1) saknas.');
  check(/0\s*<\s*f\s*<\s*1|mellan 0 och 1/i.test(text), 'Förändringsfaktor: fallet minskning (0 < f < 1) saknas.');
  check(/f\s*=\s*1|faktor\s*1\b|faktorn 1\b/i.test(text), 'Förändringsfaktor: fallet ingen förändring (f = 1) saknas.');
  check(/procentenhet/i.test(text), 'Förändringsfaktor: procent och procentenheter skiljs inte åt.');
  check(/multiplicera/i.test(text), 'Förändringsfaktor: upprepade förändringar som multiplikation saknas.');
  check(/inte vara noll|inte 0|får inte vara 0|noll/i.test(text), 'Förändringsfaktor: kravet att utgångsvärdet inte är noll saknas.');
}

improved.sort((a, b) => a.grade - b.grade);
console.log('Matematik: undervisningsstandard');
for (const item of improved) {
  console.log(`  åk ${item.grade}: ${item.title} – ${item.parts} teoridelar, ${item.examples} exempel, ${item.concepts} begrepp`);
}
console.log(`  Totalt ${improved.length} färdigskrivna matematikkapitel, årskurs ${improved[0]?.grade}–${improved[improved.length - 1]?.grade}.`);

if (errors.length) {
  console.error('Matematikstandarden hittade fel:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log('Matematik: alla färdigskrivna kapitel följer undervisningsstandarden.');
