// Validerar quizstandarden för alla gymnasiekapitel:
// 30 frågor per kapitel, 10 grund / 10 medel / 10 avancerad, fyra unika
// alternativ, ett rätt svar, förklaring och en förklaring per alternativ.
//
// Kör: node scripts/validate-gym-quiz.mjs
import {
  gymPrograms,
  subjectsForProgram,
  getGymChapters,
} from '../content/gymnasium/index.mjs';
import { getGymQuiz } from '../content/gymnasium/quiz.mjs';

const keys = new Set();
for (const program of gymPrograms) {
  for (const inriktning of program.inriktningar.length ? program.inriktningar : [null]) {
    const data = subjectsForProgram(program.code, inriktning?.id ?? null);
    for (const list of Object.values(data.groups)) {
      for (const entry of list ?? []) {
        for (const chapter of getGymChapters(entry.subjectId, entry.levelId)) {
          keys.add(`${entry.subjectId}|${entry.levelId}|${chapter.slug}`);
        }
      }
    }
  }
}

const problems = [];
let chapters = 0;
let questions = 0;
let figures = 0;

for (const key of keys) {
  const [subjectId, levelId, slug] = key.split('|');
  try {
    const quiz = getGymQuiz(subjectId, levelId, slug);
    if (!quiz) throw new Error('kapitlet saknas');
    if (quiz.all.length !== 30) throw new Error(`30 frågor krävs, fick ${quiz.all.length}`);
    for (const tier of ['grund', 'medel', 'avancerad']) {
      const list = quiz.tierQuestions[tier];
      if (list.length !== 10) throw new Error(`${tier}: 10 frågor krävs, fick ${list.length}`);
      if (new Set(list.map((q) => q.prompt)).size !== 10) throw new Error(`${tier}: dubblerade frågor`);
      for (const question of list) {
        if (question.options.length !== 4) throw new Error('fyra alternativ krävs');
        if (new Set(question.options).size !== 4) throw new Error('dubbla alternativ');
        if (!(question.correctIndex >= 0 && question.correctIndex < 4)) throw new Error('ogiltigt correctIndex');
        if (!question.explanation || question.explanation.length < 10) throw new Error('förklaring saknas');
        if (question.optionExplanations.length !== 4 || question.optionExplanations.some((text) => !text)) {
          throw new Error('förklaring per alternativ saknas');
        }
        questions++;
        if (question.figure) figures++;
      }
    }
    chapters++;
  } catch (error) {
    problems.push(`${subjectId}:${levelId}:${slug} – ${error.message}`);
  }
}

console.log(`kapitel: ${keys.size} | godkända: ${chapters} | underkända: ${problems.length}`);
console.log(`frågor: ${questions} | frågor med figur: ${figures}`);
for (const problem of problems.slice(0, 20)) console.log('  ', problem);
if (problems.length) process.exitCode = 1;
