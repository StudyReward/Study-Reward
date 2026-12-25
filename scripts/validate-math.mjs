// Verifierar matematikmotorn för alla årskurser och kurser:
// - varje matematikområde (åk 1–9) och varje matematikkapitel (GY) har 10/10/10
// - fyra unika alternativ, exakt ett rätt svar och en steg-för-steg-förklaring
// - facit räknas om från frågans uttryck och måste stämma med rätt alternativ

import { getSubjects, getAreas } from '../content/catalog.mjs';
import { getAreaQuiz } from '../content/quiz-grund.mjs';
import { getGymQuiz } from '../content/gymnasium/quiz.mjs';
import { getGymSubject, getGymChapters } from '../content/gymnasium/index.mjs';
import { UNIVERSAL_TYPE_IDS, canonicalType, universalBalanceIssues } from '../content/universal-question.mjs';

const problems = [];
const stats = {
  areas: 0, chapters: 0, questions: 0, verified: 0, correctIndexCounts: [0, 0, 0, 0],
  levels: 0, distinctKinds: 0, minKinds: Infinity, maxSameKind: 0,
};

function parseOption(text) {
  const value = String(text).replace(/\s/g, '').replace(/,/g, '.').replace(/[^0-9./-]/g, '');
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(value)) {
    const [a, b] = value.split('/').map(Number);
    return b === 0 ? NaN : a / b;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

function evaluate(expr) {
  try {
    // Uttrycken kommer från motorn själv (endast tal och Math-operationer).
    return Function(`"use strict"; return (${expr});`)();
  } catch {
    return NaN;
  }
}

function checkQuiz(label, quiz, expectedEngine) {
  if (!quiz) return problems.push(`${label}: quizet saknas`);
  if (quiz.engine !== expectedEngine) problems.push(`${label}: fel motor (${quiz.engine})`);
  if (quiz.all?.length !== 30) problems.push(`${label}: ${quiz.all?.length} frågor i stället för 30`);
  for (const issue of universalBalanceIssues(quiz)) problems.push(`${label}: ${issue}`);
  for (const tier of ['grund', 'medel', 'avancerad']) {
    const prompts = new Set();
    const list = quiz.tierQuestions?.[tier] ?? [];
    if (list.length !== 10) problems.push(`${label}/${tier}: ${list.length} frågor`);
    // Varje nivå ska blanda flera frågetyper, inte upprepa samma typ tio gånger.
    const kinds = list.map((item) => item.kind).filter(Boolean);
    const uniqueKinds = [...new Set(kinds)];
    const sameKind = uniqueKinds.length
      ? Math.max(...uniqueKinds.map((kind) => kinds.filter((item) => item === kind).length))
      : 0;
    stats.levels++;
    stats.distinctKinds += uniqueKinds.length;
    stats.minKinds = Math.min(stats.minKinds, uniqueKinds.length);
    stats.maxSameKind = Math.max(stats.maxSameKind, sameKind);
    if (uniqueKinds.length < 2) problems.push(`${label}/${tier}: bara ${uniqueKinds.length} frågetyp`);
    if (sameKind > 6) problems.push(`${label}/${tier}: ${sameKind} frågor av samma typ`);
    for (const item of list) {
      stats.questions++;
      const where = `${label}/${tier}/${item.prompt}`;
      const questionType = canonicalType(item.type);
      if (!UNIVERSAL_TYPE_IDS.includes(questionType)) problems.push(`${where}: fel frågetyp (${item.type})`);
      if (item.legacyType !== 'matematik') problems.push(`${where}: matematikmotorn saknas`);
      if (quiz.focus?.length && !quiz.focus.includes(item.topic)) {
        problems.push(`${where}: momentet ${item.topic} hör inte till kapitlets innehåll (${quiz.focus.join(', ')})`);
      }
      if (!Array.isArray(item.options) || item.options.length !== 4) {
        problems.push(`${where}: antal alternativ`);
        continue;
      }
      if (new Set(item.options).size !== 4) problems.push(`${where}: dubbletter bland alternativen`);
      if (!(item.correctIndex >= 0 && item.correctIndex < 4)) problems.push(`${where}: correctIndex`);
      if (!item.explanation?.includes('Steg 1:')) problems.push(`${where}: steg-för-steg saknas`);
      if (item.optionExplanations?.length !== 4) problems.push(`${where}: alternativförklaringar saknas`);
      if (item.options.some((text) => /NaN|undefined|Infinity/.test(String(text)))) problems.push(`${where}: ogiltigt alternativ`);
      if (prompts.has(item.prompt)) problems.push(`${where}: dubbel fråga`);
      prompts.add(item.prompt);
      const value = Number(item.math?.value);
      const computed = evaluate(item.math?.expr ?? '');
      if (!Number.isFinite(value) || !Number.isFinite(computed) || Math.abs(value - computed) > 0.011) {
        problems.push(`${where}: facit stämmer inte med uttrycket (${value} vs ${computed})`);
        continue;
      }
      if (questionType === 'berakning' || questionType === 'felanalys') {
        const chosen = parseOption(item.options[item.correctIndex]);
        if (!Number.isFinite(chosen) || Math.abs(chosen - value) > 0.011) {
          problems.push(`${where}: rätt alternativ (${item.options[item.correctIndex]}) stämmer inte med facit (${value})`);
          continue;
        }
        const others = item.options.filter((_, index) => index !== item.correctIndex).map(parseOption);
        if (others.some((other) => Number.isFinite(other) && Math.abs(other - value) <= 0.011)) {
          problems.push(`${where}: ett felaktigt alternativ motsäger facit`);
          continue;
        }
      }
      stats.verified++;
      stats.correctIndexCounts[item.correctIndex]++;
    }
  }
}

// Grundskolan: alla matematikområden i åk 1–9.
for (let grade = 1; grade <= 9; grade++) {
  const subject = getSubjects('grund', String(grade)).find((item) => item.id === 'matematik');
  if (!subject) continue;
  for (const area of getAreas('grund', String(grade), 'matematik', String(grade)) ?? []) {
    stats.areas++;
    checkQuiz(area.key, getAreaQuiz(area.key), 'matematik');
  }
}

// Gymnasiet: alla matematikkurser och deras kapitel.
let gymChapters = 0;
for (const subjectId of ['matematik', 'matematik-fortsattning']) {
  const subject = getGymSubject(subjectId);
  for (const level of subject?.levels ?? []) {
    const chapters = getGymChapters(subjectId, level.id) ?? [];
    if (!chapters.length) continue;
    for (const chapter of chapters) {
      stats.chapters++;
      gymChapters++;
      checkQuiz(`${subjectId}:${level.id}:${chapter.slug}`, getGymQuiz(subjectId, level.id, chapter.slug), 'matematik');
    }
  }
}

console.log(`grundområden: ${stats.areas} | gymkapitel: ${gymChapters}`);
console.log(`frågor: ${stats.questions} | maskinellt verifierade facit: ${stats.verified}`);
console.log(`rätt svar fördelade på A-D: ${stats.correctIndexCounts.join(', ')}`);
console.log(`frågetyper per nivå: minst ${stats.minKinds} | i snitt ${(stats.distinctKinds / stats.levels).toFixed(1)} | vanligaste typen högst ${stats.maxSameKind} av 10`);
for (const problem of problems.slice(0, 25)) console.log('  ', problem);
console.log(problems.length ? `FEL: ${problems.length}` : 'ALLA KONTROLLER GODKÄNDA');
if (problems.length) process.exitCode = 1;
