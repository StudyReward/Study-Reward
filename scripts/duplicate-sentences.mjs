#!/usr/bin/env node
/**
 * Letar upp meningar som återanvänds.
 *
 * Två kontroller:
 * 1. Inom ett och samma område (kapitel): ingen mening får förekomma två gånger.
 * 2. Inom samma ämne och årskurs: en hel mening får inte delas av två kapitel.
 *
 * Kör: node scripts/duplicate-sentences.mjs [ämne] [årskurs]
 */
import { CHAPTERS } from '../content/theory/index.mjs';

const onlySubject = process.argv[2];
const onlyGrade = process.argv[3] ? Number(process.argv[3]) : null;

function sentencesOf(chapter) {
  const out = [];
  const push = (value, where) => {
    if (typeof value !== 'string') return;
    for (const part of value.split(/(?<=[.!?])\s+/)) {
      const text = part.trim();
      if (text.split(/\s+/).length < 5) continue;
      out.push({ text, where });
    }
  };
  (chapter.intro ?? []).forEach((item) => push(item, 'intro'));
  (chapter.parts ?? []).forEach((part) => {
    (part.paragraphs ?? []).forEach((item) => push(item, `del: ${part.heading}`));
    (part.bullets ?? []).forEach((item) => push(item, `del: ${part.heading}`));
  });
  (chapter.concepts ?? []).forEach((entry) => push(entry.text, `begrepp: ${entry.term}`));
  (chapter.example?.steps ?? []).forEach((step) => push(step.text, 'exempel'));
  (chapter.connections ?? []).forEach((item) => push(item, 'samband'));
  (chapter.summary ?? []).forEach((item) => push(item, 'sammanfattning'));
  (chapter.exam ?? []).forEach((item) => push(item, 'prov'));
  if (chapter.pitfall) {
    push(chapter.pitfall.myth, 'missuppfattning');
    push(chapter.pitfall.correction, 'missuppfattning');
  }
  push(chapter.inquiry, 'undersökning');
  push(chapter.assessment, 'bedömning');
  return out;
}

let withinTotal = 0;
let acrossTotal = 0;
const report = [];

for (const [subjectId, grades] of Object.entries(CHAPTERS)) {
  if (onlySubject && subjectId !== onlySubject) continue;
  for (const [grade, bank] of Object.entries(grades)) {
    if (onlyGrade && Number(grade) !== onlyGrade) continue;
    const seen = new Map();
    for (const [title, chapter] of Object.entries(bank)) {
      const list = sentencesOf(chapter);
      const local = new Map();
      for (const { text, where } of list) {
        if (local.has(text)) {
          withinTotal += 1;
          report.push(`INOM  ${subjectId} åk${grade} · ${title}\n        "${text}"\n        ${local.get(text)} + ${where}`);
        } else {
          local.set(text, where);
        }
        if (!seen.has(text)) seen.set(text, []);
        seen.get(text).push(title);
      }
    }
    for (const [text, titles] of seen) {
      if (titles.length > 1) {
        acrossTotal += 1;
        report.push(`MELLAN ${subjectId} åk${grade} · ${[...new Set(titles)].join(' | ')}\n        "${text}"`);
      }
    }
  }
}

console.log(report.join('\n'));
console.log(`\nUpprepningar inom ett område: ${withinTotal}`);
console.log(`Meningar som delas av flera kapitel i samma ämne/årskurs: ${acrossTotal}`);
process.exit(withinTotal > 0 ? 1 : 0);
