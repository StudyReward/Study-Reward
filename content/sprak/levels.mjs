// Moderna språk: spanska, franska, tyska och italienska.
//
// Nivåerna följer StudyRewards pedagogiska indelning för grundskolan och Gy25
// för gymnasiet. Nivånamnen är appens egen progression – de är inte officiella
// kursnamn från Skolverket. Innehållet är skrivet för StudyReward och följer
// Lgr22 (årskurs 6–9) och Gy25 (gymnasiet) när det gäller syfte, centralt
// innehåll och kommunikativa förmågor.
//
// Varje nivå har samma tio kunskapsområden. Områdena är identiska mellan
// språken så att eleven känner igen strukturen, men innehållet är språk- och
// nivåspecifikt.

export const SPRak_AREAS = [
  {
    slug: 'grammatik',
    title: 'Grammatik',
    summary: 'Verb, böjning, ordföljd och de former du behöver för att bygga egna meningar.',
    concepts: ['verb', 'tempus', 'ordföljd', 'böjning'],
    slice: 'grammar',
  },
  {
    slug: 'ordforrad',
    title: 'Ordförråd',
    summary: 'Ord och fraser för vardagen, sorterade efter tema och tränade i sammanhang.',
    concepts: ['ordförråd', 'tema', 'fras', 'ordklass'],
    slice: 'vocab',
  },
  {
    slug: 'lasforstaelse',
    title: 'Läsförståelse',
    summary: 'Strategier för att förstå helhet, detaljer och budskap i texter på målspråket.',
    concepts: ['läsförståelse', 'nyckelord', 'budskap', 'sammanhang'],
    slice: 'reading',
  },
  {
    slug: 'horforstaelse',
    title: 'Hörförståelse',
    summary: 'Att uppfatta talat språk: nyckelord, tempo, betoning och sammanhang.',
    concepts: ['hörförståelse', 'nyckelinformation', 'tempo', 'betoning'],
    slice: 'listening',
  },
  {
    slug: 'skrivformaga',
    title: 'Skrivförmåga',
    summary: 'Att skriva meddelanden, beskrivningar och längre texter med tydlig struktur.',
    concepts: ['texttyp', 'disposition', 'bindeord', 'bearbetning'],
    slice: 'writing',
  },
  {
    slug: 'muntlig-kommunikation',
    title: 'Muntlig kommunikation',
    summary: 'Att samtala, fråga, förtydliga och presentera muntligt på målspråket.',
    concepts: ['samtalsstrategi', 'turtagning', 'uttal', 'presentation'],
    slice: 'speaking',
  },
  {
    slug: 'dialoger',
    title: 'Dialoger och vardagliga situationer',
    summary: 'Fasta fraser för affär, café, skola, resor och andra vardagliga situationer.',
    concepts: ['dialog', 'fras', 'artighet', 'situation'],
    slice: 'dialogue',
  },
  {
    slug: 'uttal',
    title: 'Uttal och språkljud',
    summary: 'Ljud, betoning och rytm som gör att du blir förstådd och förstår andra.',
    concepts: ['uttal', 'betoning', 'ljud', 'rytm'],
    slice: 'pronunciation',
  },
  {
    slug: 'kultur',
    title: 'Kultur och samhälle',
    summary: 'Vardagsliv, traditioner och samhälle i områden där språket talas.',
    concepts: ['kultur', 'tradition', 'samhälle', 'interkulturell förståelse'],
    slice: 'culture',
  },
  {
    slug: 'repetition',
    title: 'Repetition och kunskapstester',
    summary: 'Blandade uppgifter som repeterar nivåns ord, former, texter och kulturkunskaper.',
    concepts: ['repetition', 'självbedömning', 'kunskapstest', 'progression'],
    slice: 'mixed',
  },
];

/** Grundskolans nivåer, årskurs 6–9. */
export const GRUND_LEVELS = [
  {
    id: 'g6',
    grade: 6,
    label: 'Introduktion och nybörjarnivå',
    short: 'Introduktion',
    cefr: 'A1.1',
    stage: 'nyborjare',
    focus: 'Hälsa, presentera sig, siffror, färger, familj, mat och enkla meningar.',
  },
  {
    id: 'g7',
    grade: 7,
    label: 'Grundläggande nivå 1',
    short: 'Grundläggande 1',
    cefr: 'A1.2',
    stage: 'grund',
    focus: 'Beskriva personer och platser, vardag och intressen, presens och enkla frågor.',
  },
  {
    id: 'g8',
    grade: 8,
    label: 'Grundläggande nivå 2',
    short: 'Grundläggande 2',
    cefr: 'A2.1',
    stage: 'grund',
    focus: 'Dåtid, kortare texter, samtal om det som hänt och enkla argument.',
  },
  {
    id: 'g9',
    grade: 9,
    label: 'Grundläggande nivå 3',
    short: 'Grundläggande 3',
    cefr: 'A2.2',
    stage: 'fortsattning',
    focus: 'Framtid, sammanhängande texter, argumentation och längre samtal.',
  },
];

/** Gymnasiets nivåer enligt Gy25. Alla är 100 poäng. */
export const GYM_LEVELS = [
  { id: 'nyb1', label: 'Moderna språk – nybörjare, nivå 1', short: 'Nybörjare 1', cefr: 'A1.1', stage: 'nyborjare', points: 100, focus: 'Första kontakten med språket: hälsa, presentera sig och klara enkla situationer.' },
  { id: 'grund1', label: 'Moderna språk – grund, nivå 1', short: 'Grund 1', cefr: 'A1.2', stage: 'grund', points: 100, focus: 'Vardagliga samtal, presens, ordförråd för skola, fritid och familj.' },
  { id: 'forts1', label: 'Moderna språk – fortsättning, nivå 1', short: 'Fortsättning 1', cefr: 'A2.1', stage: 'fortsattning', points: 100, focus: 'Dåtid, berättande, kortare texter och samtal om erfarenheter.' },
  { id: 'forts2', label: 'Moderna språk – fortsättning, nivå 2', short: 'Fortsättning 2', cefr: 'A2.2', stage: 'fortsattning', points: 100, focus: 'Framtid, sammanhängande texter, åsikter och argumentation.' },
  { id: 'fordj1', label: 'Moderna språk – fördjupning, nivå 1', short: 'Fördjupning 1', cefr: 'B1.1', stage: 'fordjupning', points: 100, focus: 'Längre texter, nyanserad grammatik och samtal om samhälle och kultur.' },
  { id: 'fordj2', label: 'Moderna språk – fördjupning, nivå 2', short: 'Fördjupning 2', cefr: 'B1.2', stage: 'fordjupning', points: 100, focus: 'Argumenterande texter, presentationer och analys av innehåll.' },
  { id: 'fordj3', label: 'Moderna språk – fördjupning, nivå 3', short: 'Fördjupning 3', cefr: 'B2.1', stage: 'fordjupning', points: 100, focus: 'Självständig kommunikation, litteratur, samhällsfrågor och språkliga nyanser.' },
];

export const LANGUAGE_IDS = ['spanska', 'franska', 'tyska', 'italienska'];

export const isLanguageSubject = (subjectId) => LANGUAGE_IDS.includes(String(subjectId));

/** Nivåuppslag för ett språk: grundskolan använder g6–g9, gymnasiet nyb1–fordj3. */
export function levelById(id) {
  return [...GRUND_LEVELS, ...GYM_LEVELS].find((level) => level.id === String(id)) ?? null;
}

/** Områdena för en nivå, med nivåns egen formulering av sammanfattningen. */
export function areasForLevel(level, languageName) {
  return SPRak_AREAS.map((area) => ({
    slug: area.slug,
    title: area.title,
    summary: `${area.summary} Nivå: ${level.label} (${level.cefr}) i ${languageName.toLowerCase()}.`,
    concepts: area.concepts,
    slice: area.slice,
  }));
}
