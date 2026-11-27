// Räknar antalet frågor per ämne i hela grundskolan och sparar resultatet i
// content/quiz-counts.json. Räknandet tar ungefär en och en halv minut eftersom
// frågebankerna genereras; servern läser i stället den färdiga filen direkt.
//
// Kör om skriptet när frågebankerna ändras:  node scripts/build-quiz-counts.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lgr22, getSubjects, subjectGroupFor } from '../content/catalog.mjs';
import { getAreaQuiz } from '../content/quiz-grund.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'content', 'quiz-counts.json');
const TARGET = 1_000;

const counts = new Map();
let total = 0;
for (const grade of lgr22.grades) {
  for (const subject of getSubjects('grund', String(grade.grade))) {
    const entry = counts.get(subject.id) ?? { id: subject.id, name: subject.name, icon: subject.icon, count: 0 };
    for (const area of subject.areas) {
      const key = `grund:g${grade.grade}:${subject.id}:${area.slug}`;
      entry.count += getAreaQuiz(key)?.all?.length ?? 0;
    }
    counts.set(subject.id, entry);
    total = [...counts.values()].reduce((sum, item) => sum + item.count, 0);
  }
}

const subjects = [...counts.values()]
  .map((subject) => {
    const group = subjectGroupFor(subject.id);
    return {
      ...subject,
      group: group ? { id: group.id, name: group.name } : null,
      target: TARGET,
      missing: Math.max(0, TARGET - subject.count),
      reached: subject.count >= TARGET,
    };
  })
  .sort((a, b) => b.count - a.count);

fs.writeFileSync(OUT, `${JSON.stringify({ generatedAt: new Date().toISOString(), target: TARGET, total, subjects }, null, 2)}\n`);
console.log(`Skrev ${OUT}: ${subjects.length} ämnen, ${total} frågor.`);
for (const subject of subjects) {
  console.log(`  ${subject.name}: ${subject.count}${subject.reached ? '' : ` (${subject.missing} kvar till ${TARGET})`}`);
}
