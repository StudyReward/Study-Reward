// Kontrollerar att grundskolans områden klarar 30-frågestandarden:
// 10 frågor per nivå, fyra unika alternativ, förklaring och en förklaring per
// alternativ, samt minst en figurfråga per område.

import { getSubjects, getAreas } from '../content/catalog.mjs';
import { getAreaQuiz } from '../content/quiz-grund.mjs';
import { UNIVERSAL_TYPE_IDS, canonicalType, universalBalanceIssues } from '../content/universal-question.mjs';

// Matematik valideras separat i scripts/validate-math.mjs (räkneuppgifter utan
// figurer), så den här kontrollen gäller övriga ämnen.
const keys = [];
for (let grade = 1; grade <= 9; grade++) {
  for (const subject of getSubjects('grund', String(grade))) {
    if (subject.id === 'matematik') continue;
    for (const area of getAreas('grund', String(grade), subject.id, String(grade)) ?? []) keys.push(area.key);
  }
}

let approved = 0;
let questions = 0;
let figureQuestions = 0;
let areasWithFigure = 0;
const failures = [];

for (const key of keys) {
  try {
    const quiz = getAreaQuiz(key);
    if (!quiz) throw new Error('området saknas');
    if (quiz.all.length !== 30) throw new Error(`30 frågor krävs, fick ${quiz.all.length}`);
    const balance = universalBalanceIssues(quiz);
    if (balance.length) throw new Error(balance[0]);
    let figures = 0;
    for (const tier of ['grund', 'medel', 'avancerad']) {
      const list = quiz.tierQuestions[tier] ?? [];
      if (list.length !== 10) throw new Error(`${tier}: 10 frågor krävs, fick ${list.length}`);
      if (new Set(list.map((q) => q.prompt)).size !== 10) throw new Error(`${tier}: dubbletter`);
      for (const q of list) {
        if (!UNIVERSAL_TYPE_IDS.includes(canonicalType(q.type))) throw new Error(`ogiltig frågetyp: ${q.type}`);
        if (q.options.length !== 4) throw new Error('fyra alternativ krävs');
        if (new Set(q.options).size !== 4) throw new Error('alternativen är inte unika');
        if (!(q.correctIndex >= 0 && q.correctIndex < 4)) throw new Error('correctIndex saknas');
        if (!q.explanation || q.explanation.length < 10) throw new Error('förklaring saknas');
        if (q.optionExplanations?.length !== 4 || q.optionExplanations.some((text) => !text || text.length < 5)) {
          throw new Error('förklaring per alternativ saknas');
        }
        questions++;
        if (q.figure) {
          if (!q.figure.svg || !/<svg[\s>]/u.test(q.figure.svg) || !/viewBox=/u.test(q.figure.svg)) throw new Error('figuren saknar giltig SVG');
          if (!q.figure.title) throw new Error('figuren saknar titel');
          if (!q.figure.caption && !q.figure.alt) throw new Error('figuren saknar beskrivning');
          if (!q.explanation.includes(q.figure.title)) throw new Error('förklaringen saknar figurens kritiska detalj');
          if (/<image[\s>]|href=["']https?:/iu.test(q.figure.svg)) throw new Error('figuren använder extern bild');
          figures++; figureQuestions++;
        }
      }
    }
    if (!figures) throw new Error('ingen figurfråga');
    areasWithFigure++;
    approved++;
  } catch (error) {
    failures.push(`${key} – ${error.message}`);
  }
}

console.log(`områden: ${keys.length} | godkända: ${approved} | underkända: ${failures.length}`);
console.log(`frågor: ${questions} | frågor med figur: ${figureQuestions} | områden med figurfråga: ${areasWithFigure}`);
for (const failure of failures.slice(0, 20)) console.log('  ', failure);
if (failures.length) process.exitCode = 1;
