// Uppslag och validering för grundskolans Lgr22-innehåll.
// Appen exponerar endast grundskolan. Gymnasieskolan och Gy25 är avsiktligt
// bortkopplade från katalog, API och användargränssnitt.
import { lgr22 } from './lgr22.mjs';
import { bandSubjectsFor, getBandSubject } from './band-subjects.mjs';

export const tracks = [
  { id: 'grund', name: 'Grundskola', description: 'Årskurs 1–9 enligt Lgr22' },
];

/** Area key used as the stable id in progress, quiz and points data. */
export function areaKey(track, scope, subjectId, areaSlug) {
  return `${track}:${scope}:${subjectId}:${areaSlug}`;
}

export function getGrade(grade) {
  return lgr22.grades.find((g) => g.grade === Number(grade)) ?? null;
}

/**
 * Subjects available for a grade. Band subjects (samhällskunskap,
 * religionskunskap, historia and geografi) are merged into grades 4–9.
 */
export function getSubjects(track, scope) {
  if (track !== 'grund') return [];
  const grade = getGrade(scope);
  if (!grade) return [];
  const levels = [{ id: String(grade.grade), name: grade.label }];
  // Moderna språk har egna nivåer (åk 6–9) som eleven kan välja mellan.
  const gradeLevels = (s) => (s.levels?.length > 1 ? s.levels : levels);
  return [
    ...grade.subjects.map((s) => ({ ...s, levels: gradeLevels(s) })),
    ...bandSubjectsFor(grade.grade).map((s) => ({ ...s, levels })),
  ];
}

/** All areas for a subject within a grade. */
/**
 * Grundskolans huvudämnen i menyn. Biologi, fysik och kemi visas under NO och
 * historia, geografi, religionskunskap och samhällskunskap under SO – de är
 * delämnen, inte egna huvudämnen. Områdesnycklarna är oförändrade så att
 * progress, quiz och poäng fortsätter att fungera.
 */
export const SUBJECT_GROUPS = [
  {
    id: 'no',
    name: 'NO',
    icon: '🔬',
    description: 'Naturorienterande ämnen: biologi, fysik och kemi',
    subjectIds: ['biologi', 'fysik', 'kemi'],
  },
  {
    id: 'so',
    name: 'SO',
    icon: '🌍',
    description: 'Samhällsorienterande ämnen: historia, geografi, religionskunskap och samhällskunskap',
    subjectIds: ['historia', 'geografi', 'religionskunskap', 'samhallskunskap'],
  },
  {
    id: 'sprak',
    name: 'Moderna språk',
    icon: '🌍',
    description: 'Spanska, franska, tyska och italienska från årskurs 6',
    subjectIds: ['spanska', 'franska', 'tyska', 'italienska'],
  },
];

/** NO/SO-gruppen som ett ämne hör till, eller null för matematik, svenska och engelska. */
export function subjectGroupFor(subjectId) {
  return SUBJECT_GROUPS.find((group) => group.subjectIds.includes(subjectId)) ?? null;
}

/** Menystruktur: fristående ämnen först, sedan NO och SO med sina delämnen. */
export function getSubjectMenu(track, scope) {
  const subjects = getSubjects(track, scope);
  const standalone = subjects.filter((subject) => !subjectGroupFor(subject.id));
  const groups = SUBJECT_GROUPS.map((group) => ({
    ...group,
    subjects: group.subjectIds.map((id) => subjects.find((subject) => subject.id === id)).filter(Boolean),
  })).filter((group) => group.subjects.length);
  return { standalone, groups };
}

export function getAreas(track, scope, subjectId, levelId) {
  if (track !== 'grund') return null;
  const grade = getGrade(scope);
  const subject = grade?.subjects.find((s) => s.id === subjectId) ?? getBandSubject(grade?.grade, subjectId);
  if (!subject) return null;
  // Ett ämne kan bara slås upp via årskursen. Saknas den finns ingen nyckel att
  // bygga, och tidigare kraschade anropet på `grade.grade`.
  if (!grade) return null;
  return subject.areas.map((area) => ({
    ...area,
    key: areaKey('grund', `g${grade.grade}`, subject.id, area.slug),
  }));
}

export function findArea(track, scope, subjectId, levelId, areaSlugOrKey) {
  const areas = getAreas(track, scope, subjectId, levelId);
  if (!areas) return null;
  return areas.find((a) => a.slug === areaSlugOrKey || a.key === areaSlugOrKey) ?? null;
}

/** Every grundskole-area that exists, used to validate incoming area keys. */
export function allAreaKeys() {
  const keys = new Set();
  for (const g of lgr22.grades) {
    for (const s of g.subjects) {
      for (const area of s.areas) keys.add(areaKey('grund', `g${g.grade}`, s.id, area.slug));
    }
    for (const s of bandSubjectsFor(g.grade)) {
      for (const area of s.areas) keys.add(areaKey('grund', `g${g.grade}`, s.id, area.slug));
    }
  }
  return keys;
}

const ALL_KEYS = allAreaKeys();

/** Resolve a stored area key back to its subject/grade metadata. */
export function resolveAreaKey(key) {
  const [track, scope, subjectId, slug] = String(key).split(':');
  if (track !== 'grund' || !ALL_KEYS.has(key)) return null;
  const grade = Number(String(scope).replace('g', ''));
  const subject = getGrade(grade)?.subjects.find((s) => s.id === subjectId) ?? getBandSubject(grade, subjectId);
  const area = subject?.areas.find((x) => x.slug === slug);
  if (!subject || !area) return null;
  return { track, scope, grade, subject, area, levelId: String(grade), key };
}

export { lgr22 };
