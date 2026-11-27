// Kontrollerar att varje grundskoleområde hör till exakt ett kapitel, att
// kapitlen är kompletta och att kapitelnycklarna är unika.
import { lgr22 } from '../content/lgr22.mjs';
import { bandSubjectsFor } from '../content/band-subjects.mjs';
import { chapterDefs, chapterForArea, chapterKey, chaptersFor } from '../content/chapters.mjs';

let failed = false;
let subjectsChecked = 0;
let areasChecked = 0;
let chaptersChecked = 0;

const subjectIds = new Set();
for (const grade of lgr22.grades) {
  for (const subject of [...grade.subjects, ...bandSubjectsFor(grade.grade)]) subjectIds.add(subject.id);
}

for (const subjectId of subjectIds) {
  const defs = chapterDefs(subjectId);
  if (!defs.length) {
    console.log(`  Ämnet ${subjectId} saknar kapitel.`);
    failed = true;
    continue;
  }
  const ids = new Set();
  for (const def of defs) {
    if (ids.has(def.id)) {
      console.log(`  Kapitel-id upprepas i ${subjectId}: ${def.id}`);
      failed = true;
    }
    ids.add(def.id);
    if (!def.title || !def.description) {
      console.log(`  Kapitel saknar titel eller beskrivning: ${subjectId}/${def.id}`);
      failed = true;
    }
    if (!Array.isArray(def.areas) || def.areas.length === 0) {
      console.log(`  Kapitel saknar delkapitel: ${subjectId}/${def.id}`);
      failed = true;
    }
    chaptersChecked += 1;
  }
}

for (const grade of lgr22.grades) {
  for (const subject of [...grade.subjects, ...bandSubjectsFor(grade.grade)]) {
    const defs = chapterDefs(subject.id);
    for (const area of subject.areas) {
      const matches = defs.filter((def) => def.areas.includes(area.slug));
      if (matches.length === 0) {
        console.log(`  Området ${subject.id}/${area.slug} (åk ${grade.grade}) saknar kapitel.`);
        failed = true;
        continue;
      }
      if (matches.length > 1) {
        console.log(`  Området ${subject.id}/${area.slug} ligger i flera kapitel: ${matches.map((m) => m.id).join(', ')}`);
        failed = true;
        continue;
      }
      const chapter = chapterForArea(subject.id, area.slug);
      const key = chapterKey(grade.grade, subject.id, chapter.id);
      if (!key.startsWith(`grund:g${grade.grade}:${subject.id}:kap:`)) {
        console.log(`  Felaktig kapitelnyckel för ${subject.id}/${area.slug}: ${key}`);
        failed = true;
      }
      areasChecked += 1;
    }
    const grouped = chaptersFor(grade.grade, subject.id, subject.areas.map((area) => ({
      ...area,
      key: `grund:g${grade.grade}:${subject.id}:${area.slug}`,
    })));
    if (grouped.length !== new Set(grouped.map((chapter) => chapter.id)).size) {
      console.log(`  Kapitel upprepas i ${subject.id} åk ${grade.grade}.`);
      failed = true;
    }
    for (const chapter of grouped) {
      if (!chapter.areas.length) {
        console.log(`  Tomt kapitel i ${subject.id} åk ${grade.grade}: ${chapter.id}`);
        failed = true;
      }
    }
    subjectsChecked += 1;
  }
}

// Kapitel ska också kunna slås upp via nyckeln.
for (const grade of lgr22.grades.slice(0, 1)) {
  for (const subject of grade.subjects) {
    for (const def of chapterDefs(subject.id)) {
      const key = chapterKey(grade.grade, subject.id, def.id);
      if (!/^grund:g[1-9]:[a-z-]+:kap:[a-z-]+$/.test(key)) {
        console.log(`  Ogiltig kapitelnyckel: ${key}`);
        failed = true;
      }
    }
  }
}

console.log(`Kapitel: ${chaptersChecked} st, kontrollerade ämnes-/årskurskombinationer: ${subjectsChecked}, områden: ${areasChecked}`);
if (failed) {
  console.log('Kapitelvalideringen misslyckades.');
  process.exit(1);
}
console.log('Kapitel: alla områden hör till exakt ett kapitel och alla kapitel är kompletta.');
