// Validerar teoridelen för moderna språk: struktur, innehåll och kunskapstest.
import { theoryLanguages, theoryLanguage, theoryLesson, buildTheoryChecks } from '../content/sprak/theory.mjs';
import { TEORI_CATEGORIES, TEORI_STAGES } from '../content/sprak/teori/helpers.mjs';

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);

if (theoryLanguages.length !== 3) fail(`Förväntade 3 språk med teori, hittade ${theoryLanguages.length}.`);

for (const meta of theoryLanguages) {
  const language = theoryLanguage(meta.id);
  if (!language) { fail(`${meta.id}: språket kunde inte slås upp.`); continue; }
  if (language.lessons.length !== 18) fail(`${meta.id}: förväntade 18 lektioner, hittade ${language.lessons.length}.`);
  const ids = new Set();
  for (const lesson of language.lessons) {
    const where = `${meta.id}/${lesson.id}`;
    if (ids.has(lesson.id)) fail(`${where}: dubbelt lektions-id.`);
    ids.add(lesson.id);
    if (!lesson.title || lesson.title.length < 6) fail(`${where}: titel saknas eller är för kort.`);
    if (!lesson.description || lesson.description.length < 20) fail(`${where}: beskrivning saknas.`);
    if (!lesson.intro || lesson.intro.length < 80) fail(`${where}: introduktion är för kort.`);
    if ((lesson.goals ?? []).length < 3) fail(`${where}: färre än tre mål.`);
    if ((lesson.explain ?? []).length < 2) fail(`${where}: förklaringen har färre än två stycken.`);
    if ((lesson.rules ?? []).length < 3) fail(`${where}: färre än tre regler.`);
    if ((lesson.tables ?? []).length < 2) fail(`${where}: färre än två tabeller.`);
    if ((lesson.examples ?? []).length < 8) fail(`${where}: färre än åtta exempel.`);
    if (!lesson.compare?.rows?.length) fail(`${where}: jämförelse saknas.`);
    if (!lesson.why || lesson.why.length < 40) fail(`${where}: motivering saknas.`);
    if ((lesson.mistakes ?? []).length < 3) fail(`${where}: färre än tre vanliga misstag.`);
    if ((lesson.exceptions ?? []).length < 2) fail(`${where}: färre än två undantag.`);
    if ((lesson.vocab ?? []).length < 8) fail(`${where}: färre än åtta ord.`);
    if ((lesson.dialogue?.lines ?? []).length < 4) fail(`${where}: dialogen har färre än fyra repliker.`);
    if ((lesson.practice ?? []).length < 2) fail(`${where}: färre än två övningar.`);
    if ((lesson.summary ?? []).length < 3) fail(`${where}: sammanfattningen är för kort.`);
    if ((lesson.apply ?? []).length < 2) fail(`${where}: inga tillämpningsuppgifter.`);
    for (const example of lesson.examples ?? []) {
      if (!example.target || !example.sv || !example.why) fail(`${where}: exempel saknar målform, översättning eller förklaring.`);
    }
    for (const rule of lesson.rules ?? []) {
      for (const pair of rule.examples ?? []) {
        if (!pair[0] || !pair[1]) fail(`${where}: regelexempel saknar översättning.`);
      }
    }
    for (const item of lesson.vocab ?? []) {
      if (!item[0] || !item[1]) fail(`${where}: ordlista har tom post.`);
    }
    for (const mistake of lesson.mistakes ?? []) {
      if (!mistake.wrong || !mistake.right || !mistake.why) fail(`${where}: misstag saknar fel, rätt eller förklaring.`);
    }
    const checks = buildTheoryChecks(lesson, language);
    if (checks.length !== 10) fail(`${where}: kunskapstestet har ${checks.length} frågor i stället för 10.`);
    for (const check of checks) {
      if (!check.prompt) fail(`${where}: fråga utan text.`);
      if (check.options.length !== 4) fail(`${where}: fråga utan fyra alternativ.`);
      if (new Set(check.options).size !== 4) fail(`${where}: frågan har dubbletter bland alternativen.`);
      if (check.correctIndex < 0 || check.correctIndex > 3) fail(`${where}: frågan saknar rätt svar.`);
      if (!check.explanation || check.explanation.length < 10) fail(`${where}: frågan saknar förklaring.`);
      if ((check.optionExplanations ?? []).length !== 4) fail(`${where}: alternativen saknar förklaringar.`);
    }
  }
  for (const stage of TEORI_STAGES) {
    for (const category of TEORI_CATEGORIES) {
      const found = language.lessons.filter((lesson) => lesson.stage === stage.id && lesson.category === category.slug);
      if (found.length !== 1) fail(`${meta.id}: ${stage.id}/${category.slug} har ${found.length} lektioner, förväntade 1.`);
    }
  }
  const sample = theoryLesson(meta.id, 'g6', language.lessons[0].id);
  if (!sample) fail(`${meta.id}: lektionsuppslaget fungerar inte.`);
  else if (sample.checks.length !== 10) fail(`${meta.id}: lektionsvyn ger inte tio frågor.`);
}

if (!errors.length) {
  const total = theoryLanguages.reduce((sum, language) => sum + language.lessonCount, 0);
  console.log(`Teori: ${theoryLanguages.length} språk, ${total} lektioner, ${total * 10} kunskapsfrågor – alla kontroller godkända.`);
  for (const language of theoryLanguages) {
    console.log(`  ${language.name}: ${language.lessonCount} lektioner (6 områden × 3 nivåsteg).`);
  }
}
for (const warning of warnings) console.warn(`Varning: ${warning}`);
if (errors.length) {
  console.error(`Teorin har ${errors.length} fel:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
