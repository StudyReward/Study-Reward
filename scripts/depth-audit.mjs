#!/usr/bin/env node
/**
 * Mäter undervisningsdjupet i varje kapitel.
 *
 * Flaggar kapitel som är för tunna för att fungera som läromedelstext:
 * för få ord, för få stycken per delområde, för få begrepp, för kort exempel
 * eller saknad figur. Kör: node scripts/depth-audit.mjs [--lista]
 */
import { CHAPTERS, getChapter } from '../content/theory/index.mjs';

const list = process.argv.includes('--lista');

const words = (value) => String(value ?? '').trim().split(/\s+/).filter(Boolean).length;

function measure(chapter) {
  const parts = chapter.parts ?? [];
  const partWords = parts.map((part) => (part.paragraphs ?? []).reduce((sum, p) => sum + words(p), 0) + words((part.bullets ?? []).join(' ')));
  const total =
    (chapter.intro ?? []).reduce((sum, p) => sum + words(p), 0) +
    partWords.reduce((sum, n) => sum + n, 0) +
    (chapter.concepts ?? []).reduce((sum, c) => sum + words(c.text), 0) +
    (chapter.example?.steps ?? []).reduce((sum, s) => sum + words(s.text), 0) +
    (chapter.connections ?? []).reduce((sum, p) => sum + words(p), 0) +
    (chapter.summary ?? []).reduce((sum, p) => sum + words(p), 0) +
    words(chapter.pitfall?.myth) + words(chapter.pitfall?.correction) +
    words(chapter.inquiry) + words(chapter.assessment);
  const extra =
    (chapter.process?.steps ?? []).reduce((sum, st) => sum + words(st.text), 0) +
    (chapter.model?.symbols ?? []).reduce((sum, item) => sum + words(item.meaning), 0) +
    (chapter.misconceptions ?? []).reduce((sum, item) => sum + words(item.myth) + words(item.correction), 0);
  const flags = [];
  if ((chapter.misconceptions ?? []).length < 2) flags.push('missuppfattningar saknas');
  if (parts.some((part) => part.heading) && !chapter.process && !(chapter.parts ?? []).every((part) => (part.paragraphs ?? []).length >= 3)) flags.push('process saknas');
  if (parts.length < 3) flags.push('färre än 3 delområden');
  if (partWords.some((n) => n < 110)) flags.push('tunt delområde');
  if ((chapter.concepts ?? []).length < 5) flags.push('färre än 5 begrepp');
  if ((chapter.example?.steps ?? []).length < 5) flags.push('kort exempel');
  if ((chapter.exam ?? []).length < 6) flags.push('färre än 6 provpunkter');
  if (!(chapter.figures ?? []).length && !parts.some((part) => part.figure)) flags.push('saknar figur');
  const sum = total + extra;
  if (sum < 900) flags.push('få ord');
  return { total: sum, partWords, flags };
}

const rows = [];
for (const [subjectId, grades] of Object.entries(CHAPTERS)) {
  for (const [grade, bank] of Object.entries(grades)) {
    for (const [title, chapter] of Object.entries(bank)) {
      const m = measure(chapter);
      rows.push({ subjectId, grade, title, ...m });
    }
  }
}

const byGrade = new Map();
for (const row of rows) {
  const key = `${row.subjectId} åk${row.grade}`;
  if (!byGrade.has(key)) byGrade.set(key, []);
  byGrade.get(key).push(row);
}

console.log('Område              kapitel  snittord  tunnast  utan figur  flaggade');
for (const [key, list2] of [...byGrade].sort()) {
  const sorted = [...list2].sort((a, b) => a.total - b.total);
  console.log(
    `${key.padEnd(18)} ${String(list2.length).padStart(4)} ${String(Math.round(list2.reduce((s, r) => s + r.total, 0) / list2.length)).padStart(9)} ${String(sorted[0].total).padStart(8)} ${String(list2.filter((r) => r.flags.includes('saknar figur')).length).padStart(10)} ${String(list2.filter((r) => r.flags.length).length).padStart(9)}`
  );
}

const thin = rows.filter((r) => r.flags.length).sort((a, b) => a.total - b.total);
console.log(`\nKapitel med minst en flagga: ${thin.length} av ${rows.length}`);
console.log(`Kapitel med figur: ${rows.filter((r) => !r.flags.includes('saknar figur')).length} av ${rows.length}`);
if (list) {
  console.log('\nTunnaste kapitlen:');
  for (const row of thin.slice(0, 25)) {
    console.log(`  ${row.subjectId} åk${row.grade} · ${row.title} – ${row.total} ord, ${row.flags.join(', ')}`);
  }
}
