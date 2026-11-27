// Teoridelens gemensamma struktur för moderna språk.
//
// Sex huvudområden, tre progressionssteg och ett lektionsformat som tvingar
// fram samma pedagogiska delar i varje lektion: förklaring, regler, tabeller,
// exempel med översättning, varför regeln fungerar, vanliga misstag, undantag
// och sammanfattning. Kopplingen till övningarna anges med `practice`.

export const TEORI_CATEGORIES = [
  {
    slug: 'grammatik',
    title: 'Grammatik',
    icon: '🧩',
    description: 'Substantiv, artiklar, pronomen, adjektiv, verb, tempus, verbböjningar, meningsbyggnad, ordföljd och frågekonstruktioner.',
    covers: ['substantiv', 'artiklar', 'pronomen', 'adjektiv', 'verb', 'tempus', 'verbböjningar', 'meningsbyggnad', 'ordföljd', 'frågor'],
    area: 'grammatik',
  },
  {
    slug: 'ordforrad',
    title: 'Ordförråd',
    icon: '📚',
    description: 'Vardagliga ord, teman, synonymer, motsatser och användbara uttryck – inlärda i sammanhang.',
    covers: ['vardagliga ord', 'teman', 'synonymer', 'motsatser', 'uttryck', 'ordbildning'],
    area: 'ordforrad',
  },
  {
    slug: 'uttal',
    title: 'Uttal och stavning',
    icon: '🔊',
    description: 'Uttalsregler, ljud, betoning, stavning och alfabet.',
    covers: ['uttalsregler', 'ljud', 'betoning', 'stavning', 'alfabet'],
    area: 'uttal',
  },
  {
    slug: 'kommunikation',
    title: 'Kommunikation',
    icon: '💬',
    description: 'Hälsningar, presentationer, frågor, svar, åsikter, diskussioner och vardagliga dialoger.',
    covers: ['hälsningar', 'presentation', 'frågor', 'svar', 'åsikter', 'diskussion', 'dialog'],
    area: 'muntlig-kommunikation',
  },
  {
    slug: 'kultur',
    title: 'Kultur och samhälle',
    icon: '🌍',
    description: 'Traditioner, högtider, geografi, vardagsliv och kulturella skillnader.',
    covers: ['traditioner', 'högtider', 'geografi', 'vardagsliv', 'kulturella skillnader'],
    area: 'kultur',
  },
  {
    slug: 'lasforstaelse',
    title: 'Läsförståelse och text',
    icon: '📖',
    description: 'Texttyper, lässtrategier, textuppbyggnad och läsförståelse.',
    covers: ['texttyper', 'lässtrategier', 'textuppbyggnad', 'läsförståelse'],
    area: 'lasforstaelse',
  },
];

export const TEORI_STAGES = [
  {
    id: 'nyb1',
    label: 'Nybörjarnivå',
    cefr: 'A1',
    levels: ['g6', 'g7', 'nyb1', 'grund1'],
    description: 'Grunder, enkla meningar och grundläggande grammatik.',
  },
  {
    id: 'forts1',
    label: 'Fortsättningsnivå',
    cefr: 'A2',
    levels: ['g8', 'g9', 'forts1', 'forts2'],
    description: 'Utvecklad grammatik, längre meningar och mer varierat ordförråd.',
  },
  {
    id: 'fordj1',
    label: 'Fördjupningsnivå',
    cefr: 'B1–B2',
    levels: ['fordj1', 'fordj2', 'fordj3'],
    description: 'Avancerad grammatik, nyanserat språk, argumentation och mer komplexa texter.',
  },
];

/** Lektionshjälp: håller språkfilerna läsbara och likformiga. */
export const lesson = (category, stage, data) => ({ category, stage, ...data });

/** Steget som en nivå hör till (g6–g9 eller nyb1–fordj3). */
export function stageForLevel(levelId) {
  const id = String(levelId);
  return TEORI_STAGES.find((stage) => stage.levels.includes(id)) ?? null;
}

export function categoryBySlug(slug) {
  return TEORI_CATEGORIES.find((category) => category.slug === slug) ?? null;
}
