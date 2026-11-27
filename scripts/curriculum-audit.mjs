// Granskar varje punkt i det centrala innehållet mot lektionernas faktiska
// text. En punkt räknas som fullständigt behandlad först när alla dess
// beläggsord finns i minst en lektion i årskursbandet.
import { curriculumOverview, gradeBand } from '../content/curriculum/index.mjs';
import { matematikCurriculum } from '../content/curriculum/matematik.mjs';
import { svenskaCurriculum } from '../content/curriculum/svenska.mjs';
import { engelskaCurriculum } from '../content/curriculum/engelska.mjs';
import { biologiCurriculum } from '../content/curriculum/biologi.mjs';
import { kemiCurriculum } from '../content/curriculum/kemi.mjs';
import { fysikCurriculum } from '../content/curriculum/fysik.mjs';
import { samhallskunskapCurriculum } from '../content/curriculum/samhallskunskap.mjs';
import { religionskunskapCurriculum } from '../content/curriculum/religionskunskap.mjs';
import { historiaCurriculum } from '../content/curriculum/historia.mjs';
import { geografiCurriculum } from '../content/curriculum/geografi.mjs';
import { lgr22 } from '../content/lgr22.mjs';
import { bandSubjectsFor } from '../content/band-subjects.mjs';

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
const EXPECTED_ABILITIES = { matematik: 5, svenska: 5, engelska: 4, biologi: 3, kemi: 3, fysik: 3, samhallskunskap: 3, religionskunskap: 3, historia: 3, geografi: 3 };
const HAS_GRADE3_CRITERIA = { matematik: true, svenska: true, engelska: false };

const subjectId = process.argv[2] ?? 'matematik';
const grades = process.argv.slice(3).map(Number).filter(Boolean);
const targetGrades = grades.length ? grades : [3, 6, 9];
const labels = { full: 'Fullständigt', partial: 'Delvis', missing: 'Saknas' };

let failed = false;

const curriculum = CURRICULA[subjectId];
if (curriculum) {
  const expectedAbilities = EXPECTED_ABILITIES[subjectId] ?? curriculum.purpose.abilities.length;
  if (!curriculum.purpose.paragraphs.length || curriculum.purpose.abilities.length !== expectedAbilities) {
    console.log(`FEL: syftet eller de ${expectedAbilities} förmågorna saknas.`);
    failed = true;
  }
  const levelCounts = [curriculum.criteria.grade6, curriculum.criteria.grade9]
    .map((criteria) => Object.keys(criteria.levels).join(','));
  if (levelCounts.some((levels) => levels !== 'E,C,A')) {
    console.log('FEL: betygskriterierna för åk 6 och 9 måste omfatta E, C och A.');
    failed = true;
  }
  if (HAS_GRADE3_CRITERIA[subjectId] !== false && !curriculum.criteria.grade3.paragraphs.length) {
    console.log('FEL: kriterierna för åk 3 saknas.');
    failed = true;
  }
}

for (const grade of targetGrades) {
  const gradeEntry = lgr22.grades.find((item) => item.grade === grade);
  const offered = [...(gradeEntry?.subjects ?? []), ...bandSubjectsFor(grade)].some((item) => item.id === subjectId);
  if (!offered) {
    console.log(`\nÅrskurs ${grade}: ämnet erbjuds inte i den här årskursen – hoppas över.`);
    continue;
  }
  const overview = curriculumOverview(subjectId, grade);
  if (!overview) {
    console.log(`Ingen kursplan registrerad för ${subjectId}.`);
    process.exitCode = 1;
    continue;
  }
  console.log(`\n${overview.name} – ${overview.band.label} (${overview.code}, version ${overview.version})`);
  console.log(`Källa: ${overview.source}`);
  console.log(`Syfte: ${overview.purpose.paragraphs.length} stycken, ${overview.purpose.abilities.length} förmågor. Kriterier: ${overview.criteria.heading}.`);
  console.log('');

  for (const section of overview.sections) {
    console.log(section.heading);
    for (const point of section.points) {
      const missing = point.missingEvidence.length ? ` – saknar: ${point.missingEvidence.join(', ')}` : '';
      console.log(`  [${labels[point.status]}] ${point.text}${missing}`);
      if (point.status !== 'full') failed = true;
    }
  }

  const { total, full, partial, missing } = overview.summary;
  console.log('');
  console.log(`Sammanställning ${overview.band.label}: ${full}/${total} fullständiga, ${partial} delvis, ${missing} saknas.`);
  if (missing || partial) failed = true;
}

if (failed) {
  console.log('\nGranskningen hittade punkter som inte är fullständigt behandlade. Ämnet är inte färdigt.');
  process.exit(1);
}
console.log('\nAlla granskade punkter är fullständigt behandlade.');
