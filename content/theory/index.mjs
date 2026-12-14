// Färdigskrivna teorikapitel med hela strukturen: introduktion, huvudteori i
// delområden, begrepp, exempel, samband, sammanfattning och provkunskaper.
// Kapitlen är knutna till ämne, årskurs och områdets titel och används i
// stället för den generiska lektionsmallen när de finns.

import { biologi4 } from './biologi-4.mjs';
import { biologi5 } from './biologi-5.mjs';
import { biologi6 } from './biologi-6.mjs';
import { biologi7 } from './biologi-7.mjs';
import { biologi8 } from './biologi-8.mjs';
import { kemi8 } from './kemi-8.mjs';
import { fysik8 } from './fysik-8.mjs';
import { biologi9 } from './biologi-9.mjs';
import { kemi9 } from './kemi-9.mjs';
import { fysik9 } from './fysik-9.mjs';
import { kemi4 } from './kemi-4.mjs';
import { kemi5 } from './kemi-5.mjs';
import { kemi6 } from './kemi-6.mjs';
import { kemi7 } from './kemi-7.mjs';
import { fysik4 } from './fysik-4.mjs';
import { fysik5 } from './fysik-5.mjs';
import { fysik6 } from './fysik-6.mjs';
import { fysik7 } from './fysik-7.mjs';
import { matematikLag } from './matematik-lag.mjs';
import { matematikMellan } from './matematik-mellan.mjs';
import { matematikHog } from './matematik-hog.mjs';

export const CHAPTERS = {
  // Matematik har färdigskrivna kapitel i stället för den generiska mallen,
  // så att varje lektion får formler, flera genomräknade exempel och gränser.
  matematik: { ...matematikLag, ...matematikMellan, ...matematikHog },
  biologi: { 4: biologi4, 5: biologi5, 6: biologi6, 7: biologi7, 8: biologi8, 9: biologi9 },
  kemi: { 4: kemi4, 5: kemi5, 6: kemi6, 7: kemi7, 8: kemi8, 9: kemi9 },
  fysik: { 4: fysik4, 5: fysik5, 6: fysik6, 7: fysik7, 8: fysik8, 9: fysik9 },
};

/** Returnerar det färdigskrivna kapitlet för ett område, eller null. */
export function getChapter(subjectId, grade, title) {
  const byGrade = CHAPTERS[subjectId];
  if (!byGrade) return null;
  const bank = byGrade[Number(grade)];
  if (!bank) return null;
  return bank[String(title ?? '').trim()] ?? null;
}

/** Returnerar en granskad begreppsförklaring från ett teorikapitel, eller null. */
export function getChapterConcept(term) {
  const key = String(term ?? '').trim().toLowerCase();
  if (!key) return null;
  for (const grades of Object.values(CHAPTERS)) {
    for (const bank of Object.values(grades)) {
      for (const chapter of Object.values(bank)) {
        const hit = (chapter.concepts ?? []).find((entry) => String(entry.term).trim().toLowerCase() === key);
        if (hit) return hit.text;
      }
    }
  }
  return null;
}

export function chapterCoverage() {
  return Object.fromEntries(
    Object.entries(CHAPTERS).map(([subjectId, grades]) => [
      subjectId,
      Object.fromEntries(Object.entries(grades).map(([grade, bank]) => [grade, Object.keys(bank).length])),
    ]),
  );
}
