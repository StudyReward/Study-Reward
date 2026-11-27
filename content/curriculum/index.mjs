// Kursplansöversikt per ämne och årskurs. Statusen för varje punkt i det
// centrala innehållet bygger på vilka ord och uttryck som faktiskt förekommer i
// lektionerna för årskurserna i bandet – inte på att rubriken finns med.

import { lgr22 } from '../lgr22.mjs';
import { bandSubjectsFor } from '../band-subjects.mjs';
import { buildLesson } from '../lessons.mjs';
import { matematikCurriculum } from './matematik.mjs';
import { svenskaCurriculum } from './svenska.mjs';
import { engelskaCurriculum } from './engelska.mjs';
import { biologiCurriculum } from './biologi.mjs';
import { kemiCurriculum } from './kemi.mjs';
import { fysikCurriculum } from './fysik.mjs';
import { samhallskunskapCurriculum } from './samhallskunskap.mjs';
import { religionskunskapCurriculum } from './religionskunskap.mjs';
import { historiaCurriculum } from './historia.mjs';
import { geografiCurriculum } from './geografi.mjs';

const CURRICULA = {
  matematik: matematikCurriculum,
  svenska: svenskaCurriculum,
  engelska: engelskaCurriculum,
  biologi: biologiCurriculum,
  kemi: kemiCurriculum,
  fysik: fysikCurriculum,
  samhallskunskap: samhallskunskapCurriculum,
  religionskunskap: religionskunskapCurriculum,
  historia: historiaCurriculum,
  geografi: geografiCurriculum,
};
const STATUS_ORDER = { full: 0, partial: 1, missing: 2 };

export function gradeBand(grade) {
  if (grade <= 3) return '1-3';
  if (grade <= 6) return '4-6';
  return '7-9';
}

function lessonTextFor(subjectId, band) {
  const parts = [];
  for (const grade of band.grades) {
    const entry = lgr22.grades.find((item) => item.grade === grade);
    if (!entry) continue;
    const subjects = [...entry.subjects, ...bandSubjectsFor(grade)].filter((subject) => subject.id === subjectId);
    for (const subject of subjects) {
      for (const area of subject.areas) {
        const lesson = buildLesson(area, subject, { grade });
        parts.push(lesson.intro ?? '');
        for (const section of lesson.sections ?? []) {
          parts.push(section.body ?? '');
          parts.push(...(section.paragraphs ?? []));
          parts.push(...(section.bullets ?? []));
        }
        parts.push(...(lesson.steps ?? []));
        parts.push(lesson.summary ?? '');
        parts.push(lesson.example ?? '');
      }
    }
  }
  return parts.join(' ').toLowerCase();
}

function statusFor(point, text) {
  const found = point.evidence.filter((word) => text.includes(String(word).toLowerCase()));
  const status = found.length === point.evidence.length ? 'full' : found.length > 0 ? 'partial' : 'missing';
  return { status, found: found.length, total: point.evidence.length, missingEvidence: point.evidence.filter((word) => !found.includes(word)) };
}

const cache = new Map();

export function curriculumOverview(subjectId, grade) {
  const curriculum = CURRICULA[subjectId];
  if (!curriculum) return null;
  const key = `${subjectId}:${grade}`;
  if (cache.has(key)) return cache.get(key);

  // Ämnen som inte erbjuds i årskursen ska inte visa ett kursplanekort alls.
  const offered = [
    ...(lgr22.grades.find((entry) => entry.grade === grade)?.subjects ?? []),
    ...bandSubjectsFor(grade),
  ].some((subject) => subject.id === subjectId);
  if (!offered) return null;

  const bandId = gradeBand(grade);
  const band = curriculum.centralContent.find((item) => item.band === bandId);
  // Ämnen som erbjuds först från årskurs 4 har inget innehåll för åk 1–3.
  if (!band) return null;
  const lessonText = lessonTextFor(subjectId, band);
  const sections = band.sections.map((section) => ({
    heading: section.heading,
    points: section.points.map((point) => ({ text: point.text, ...statusFor(point, lessonText) })),
  }));
  const flat = sections.flatMap((section) => section.points);
  const criteria = bandId === '1-3' ? curriculum.criteria.grade3 : bandId === '4-6' ? curriculum.criteria.grade6 : curriculum.criteria.grade9;

  const overview = {
    subject: curriculum.subject,
    name: curriculum.name,
    code: curriculum.code,
    source: curriculum.source,
    sourceUrl: curriculum.sourceUrl,
    version: curriculum.version,
    validFrom: curriculum.validFrom,
    lastModified: curriculum.lastModified,
    band: { id: band.band, label: band.label },
    purpose: {
      paragraphs: curriculum.purpose.paragraphs,
      abilities: curriculum.purpose.abilities,
      progression: curriculum.purpose.progression.find((line) => line.startsWith(band.label)) ?? curriculum.purpose.progression[0],
    },
    criteria,
    sections,
    summary: {
      total: flat.length,
      full: flat.filter((point) => point.status === 'full').length,
      partial: flat.filter((point) => point.status === 'partial').length,
      missing: flat.filter((point) => point.status === 'missing').length,
    },
  };
  cache.set(key, overview);
  return overview;
}

export function curriculumSubjects() {
  return Object.keys(CURRICULA);
}

export { STATUS_ORDER };
