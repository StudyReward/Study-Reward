// Granskningsskript för quizstandarden: 30 frågor per teorikapitel,
// 10 grund / 10 medel / 10 avancerad, fyra alternativ och förklaring.
//
// Skriptet är read-only. Kör: node scripts/audit-quiz-standard.mjs
import { getSubjects, getAreas } from '../content/catalog.mjs';
import { buildQuestionPool } from '../content/questions.mjs';
import { buildLesson } from '../content/lessons.mjs';
import { getChapter } from '../content/theory/index.mjs';
import { gymPrograms, subjectsForProgram, getGymChapters } from '../content/gymnasium/index.mjs';

const DIFFS = ['grund', 'medel', 'fordjupning'];
const norm = (s) => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();

const rows = [];
let visualQuestions = 0;
const problems = { options: 0, correctIndex: 0, explanation: 0, duplicate: 0, tooFew: 0, diffMissing: 0 };

for (let grade = 1; grade <= 9; grade++) {
  const subjects = getSubjects('grund', String(grade));
  for (const subject of subjects) {
    const areas = getAreas('grund', String(grade), subject.id, String(grade)) ?? [];
    for (const area of areas) {
      const lesson = buildLesson(area, subject, { grade });
      const custom = Boolean(getChapter(subject.id, grade, area.title));
      const pool = buildQuestionPool(area.key, 30) ?? [];
      const counts = { grund: 0, medel: 0, fordjupning: 0 };
      const seen = new Set();
      let dup = 0;
      let vis = 0;
      for (const q of pool) {
        if (q.difficulty && counts[q.difficulty] !== undefined) counts[q.difficulty]++;
        const opts = Array.isArray(q.options) ? q.options : [];
        if (opts.length !== 4 || new Set(opts).size !== 4) problems.options++;
        if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= opts.length) problems.correctIndex++;
        if (!q.explanation || String(q.explanation).trim().length < 15) problems.explanation++;
        const key = norm(q.prompt);
        if (seen.has(key)) dup++; else seen.add(key);
        if (q.figure || q.svg || q.image || q.diagram || q.table || q.chart) { vis++; visualQuestions++; }
      }
      if (dup) problems.duplicate += dup;
      if (pool.length < 30) problems.tooFew++;
      const missingDiffs = DIFFS.filter((d) => counts[d] === 0);
      if (missingDiffs.length) problems.diffMissing++;
      rows.push({
        grade, subject: subject.id, subjectName: subject.name, area: area.slug, areaTitle: area.title,
        pool: pool.length, unique: seen.size, dup, ...counts, custom,
        figures: (lesson.figures ?? []).length + (lesson.sections ?? []).reduce((n, s) => n + (s.subsections ?? []).reduce((m, x) => m + (x.figure ? 1 : 0), 0), 0),
        visual: vis,
        missingDiffs: missingDiffs.join(','),
      });
    }
  }
}

// Gymnasiet: kapitel och quizzläge
const gymRows = [];
for (const program of gymPrograms) {
  const inriktningar = program.inriktningar.length ? program.inriktningar : [null];
  for (const inriktning of inriktningar) {
    const res = subjectsForProgram(program.code, inriktning?.id ?? null);
    if (!res) continue;
    for (const list of Object.values(res.groups)) {
      for (const entry of list ?? []) {
        const chapters = getGymChapters(entry.subjectId, entry.levelId);
        for (const chapter of chapters) {
          gymRows.push({ program: program.code, subject: entry.subjectId, level: entry.levelId, chapter: chapter.slug });
        }
      }
    }
  }
}

const byGrade = {};
for (const row of rows) {
  const k = row.grade;
  byGrade[k] ??= { areas: 0, pool30: 0, custom: 0, figures: 0, grund: 0, medel: 0, fordjupning: 0, subjects: new Set() };
  const g = byGrade[k];
  g.areas++;
  if (row.pool >= 30) g.pool30++;
  if (row.custom) g.custom++;
  g.figures += row.figures;
  g.grund += row.grund; g.medel += row.medel; g.fordjupning += row.fordjupning;
  g.subjects.add(row.subject);
}

const uniqueGymChapters = new Set(gymRows.map((r) => `${r.subject}:${r.level}:${r.chapter}`));

console.log('=== GRUNDSKOLA: per årskurs ===');
console.log('åk | ämnen | områden | quiz(>=30) | teorikapitel | figurer | grund/medel/avanc');
for (const [grade, g] of Object.entries(byGrade)) {
  console.log(
    `${grade}  | ${String(g.subjects.size).padStart(5)} | ${String(g.areas).padStart(7)} | ${String(g.pool30).padStart(9)} | ${String(g.custom).padStart(11)} | ${String(g.figures).padStart(7)} | ${g.grund}/${g.medel}/${g.fordjupning}`,
  );
}
const totalAreas = rows.length;
const totalPool30 = rows.filter((r) => r.pool >= 30).length;
const totalCustom = rows.filter((r) => r.custom).length;
const totalFigs = rows.reduce((n, r) => n + r.figures, 0);
console.log('---');
console.log('områden totalt:', totalAreas, '| med 30 frågor:', totalPool30, '| utan:', totalAreas - totalPool30);
console.log('färdigskrivna teorikapitel bland områdena:', totalCustom, '| figurer i teorin:', totalFigs);
console.log('frågor med visuellt stöd:', visualQuestions);

console.log('\n=== SVÅRIGHETSGRADER (per område, krav 10/10/10) ===');
const exact = rows.filter((r) => r.grund === 10 && r.medel === 10 && r.fordjupning === 10).length;
const wrong = rows.filter((r) => !(r.grund === 10 && r.medel === 10 && r.fordjupning === 10));
console.log('områden med exakt 10/10/10:', exact, '| avvikande:', wrong.length);
for (const r of wrong.slice(0, 25)) {
  console.log(`  åk${r.grade} ${r.subject}/${r.area}: ${r.grund}/${r.medel}/${r.fordjupning} (pool ${r.pool}, unika ${r.unique})`);
}

console.log('\n=== KVALITETSPROBLEM ===');
console.log(problems);

console.log('\n=== GYMNASIUM ===');
console.log('program:', gymPrograms.length, '| programrader×kapitel:', gymRows.length, '| unika kapitel:', uniqueGymChapters.size);
console.log('gymkapitel med quiz (area-baserat quiz):', 0);

const details = rows.filter((r) => r.pool < 30 || r.dup > 0 || r.grund !== 10 || r.medel !== 10 || r.fordjupning !== 10);
console.log('\n=== OMRÅDEN SOM AVVIKER (max 40) ===');
for (const r of details.slice(0, 40)) {
  console.log(`åk${r.grade} ${r.subjectName}/${r.areaTitle}: pool ${r.pool}, unika ${r.unique}, dup ${r.dup}, diff ${r.grund}/${r.medel}/${r.fordjupning}, teori ${r.custom ? 'egen' : 'generisk'}, figurer ${r.figures}`);
}
console.log('\nantal avvikande områden:', details.length);
