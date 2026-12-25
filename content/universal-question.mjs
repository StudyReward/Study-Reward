// Evigt gemensam frågemodell för StudyReward.
//
// Alla frågor – grundskola, gymnasium, matematik, moderna språk och premium –
// använder samma fyra frågetyper och samma tre nivåer. Modulen innehåller
// typnormalisering, balanserad urval, figurdetaljer och fördjupning av
// premiumfrågor så att varje motor får samma kontrakt.

export const UNIVERSAL_TYPES = [
  {
    id: 'begrepp',
    name: 'Begrepp & definition',
    short: 'Begrepp',
    description: 'Känna igen och skilja på begrepp, regler, symboler och strukturer.',
  },
  {
    id: 'analys',
    name: 'Analys & orsak–verkan',
    short: 'Analys',
    description: 'Läsa av en situation, figur eller förändring och förklara varför något händer.',
  },
  {
    id: 'berakning',
    name: 'Beräkning & tillämpning',
    short: 'Tillämpning',
    description: 'Använda en regel, formel eller arbetsgång steg för steg för att nå ett resultat.',
  },
  {
    id: 'felanalys',
    name: 'Felanalys & bedömning',
    short: 'Felanalys',
    description: 'Hitta felet i ett påstående eller en lösning och välja rätt bedömning.',
  },
];

export const UNIVERSAL_TYPE_IDS = UNIVERSAL_TYPES.map((type) => type.id);
export const UNIVERSAL_TYPE_BY_ID = Object.fromEntries(UNIVERSAL_TYPES.map((type) => [type.id, type]));
export const UNIVERSAL_TYPE_NAMES = Object.fromEntries(UNIVERSAL_TYPES.map((type) => [type.id, type.name]));

// Nivåerna behåller appens id (grund/medel/avancerad) men motsvarar
// Kolay / Orta / Zor. Varje nivå har tio frågor och fördelningen 3/3/2/2
// roterar så att hela 30-frågesetet blir 7/8/8/7 över typerna.
export const UNIVERSAL_LEVELS = [
  { id: 'grund', name: 'Grundläggande', label: 'Kolay', description: 'Temel bilgi veya doğrudan tek adımlı uygulama.' },
  { id: 'medel', name: 'Medelsvår', label: 'Orta', description: 'Kavramı yeni bir örnekte veya iki adımlı mantıkta kullanma.' },
  { id: 'avancerad', name: 'Avancerad', label: 'Zor', description: 'Çoklu değişkeni değerlendirme, incelikli ayrım ve yaygın yanılgıları çözme.' },
];

export const UNIVERSAL_TYPE_QUOTAS = {
  grund: { begrepp: 3, berakning: 3, analys: 2, felanalys: 2 },
  medel: { begrepp: 2, berakning: 2, analys: 3, felanalys: 3 },
  avancerad: { begrepp: 2, berakning: 3, analys: 3, felanalys: 2 },
};

const LEGACY_TYPE_MAP = {
  begrepp: 'begrepp',
  definition: 'begrepp',
  modell: 'begrepp',
  omrade: 'begrepp',
  område: 'begrepp',
  ord: 'begrepp',
  fras: 'begrepp',
  form: 'begrepp',
  uttal: 'begrepp',
  process: 'berakning',
  exempel: 'berakning',
  ordning: 'berakning',
  metod: 'berakning',
  skrivande: 'berakning',
  struktur: 'analys',
  sammanfattning: 'analys',
  samband: 'analys',
  introduktion: 'analys',
  slutsats: 'analys',
  undersokning: 'analys',
  analys: 'analys',
  figur: 'analys',
  provpunkt: 'analys',
  påstående: 'analys',
  skillnad: 'analys',
  sammanhang: 'analys',
  lasforstaelse: 'analys',
  dialog: 'analys',
  kultur: 'analys',
  missuppfattning: 'felanalys',
  felanalys: 'felanalys',
  berakning: 'berakning',
  'beräkning': 'berakning',
};

export function canonicalType(value) {
  const key = String(value ?? '').trim().toLowerCase();
  if (UNIVERSAL_TYPE_IDS.includes(key)) return key;
  if (UNIVERSAL_TYPE_IDS.includes(String(value ?? '').trim())) return String(value).trim();
  return LEGACY_TYPE_MAP[key] ?? null;
}

export function universalType(value) {
  return canonicalType(value) ?? 'begrepp';
}

export function typeName(value) {
  return UNIVERSAL_TYPE_NAMES[universalType(value)];
}

export function typePlanForTier(tierId, count = 10) {
  const quota = UNIVERSAL_TYPE_QUOTAS[tierId] ?? UNIVERSAL_TYPE_QUOTAS.grund;
  const order = ['begrepp', 'berakning', 'analys', 'felanalys'];
  const plan = [];
  let guard = 0;
  while (plan.length < count && guard++ < 100) {
    let added = false;
    for (const type of order) {
      if (plan.length >= count) break;
      if (plan.filter((item) => item === type).length >= quota[type]) continue;
      plan.push(type);
      added = true;
    }
    if (!added) break;
  }
  while (plan.length < count) {
    plan.push(order[plan.length % order.length]);
  }
  return plan;
}

const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

function hash(value) {
  let h = 2166136261;
  for (const char of String(value)) {
    h ^= char.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffle(list, seed) {
  let s = hash(seed) || 7;
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Lägger till den kritiska detaljen från figuren i förklaringen. */
export function withFigureExplanation(explanation, figure, critical = '') {
  const base = clean(explanation);
  if (!figure?.svg) return base;
  const title = clean(figure.title || 'figuren');
  const caption = clean(figure.caption || figure.alt || '');
  const detail = clean(critical) || caption;
  if (!detail) return base;
  if (base.includes(title) && base.includes(detail)) return base;
  const lead = base ? `${base} ` : '';
  return clean(`${lead}Viktig detalj i figuren ”${title}”: ${detail}.`);
}

/** Normaliserar en färdig fråga till det gemensamma kontraktet. */
export function universalizeQuestion(question) {
  if (!question) return question;
  const type = universalType(question.type);
  const options = Array.isArray(question.options) ? question.options.map(clean) : [];
  const optionExplanations = Array.isArray(question.optionExplanations)
    ? question.optionExplanations.map((text) => clean(text))
    : [];
  while (optionExplanations.length < options.length) optionExplanations.push('Fel: alternativet stämmer inte med underlaget.');
  const explanation = question.figure
    ? withFigureExplanation(question.explanation, question.figure, question.figure.caption)
    : clean(question.explanation);
  return {
    ...question,
    type,
    typeName: typeName(type),
    explanation,
    optionExplanations,
  };
}

/**
 * Väljer tio frågor till en nivå enligt typkvoterna 3/3/2/2. Figurfrågor
 * prioriteras inuti sin typ så att de alltid följer med.
 */
export function selectBalancedQuestions(pool, tierId, count = 10, usedPrompts = new Set()) {
  const seen = new Set();
  /** @type {any[]} */
  const candidates = [];
  for (const raw of pool ?? []) {
    if (!raw) continue;
    const item = universalizeQuestion(raw);
    const key = clean(item.prompt).toLowerCase();
    if (!key || seen.has(key) || usedPrompts.has(key)) continue;
    seen.add(key);
    candidates.push(item);
  }
  if (!candidates.length) return [];
  /** @type {Record<string, any[]>} */
  const byType = Object.fromEntries(UNIVERSAL_TYPE_IDS.map((type) => [type, []]));
  for (const item of candidates) byType[universalType(item.type)].push(item);
  for (const type of UNIVERSAL_TYPE_IDS) {
    byType[type].sort((a, b) => Number(Boolean(b.figure?.svg)) - Number(Boolean(a.figure?.svg)));
  }
  const plan = typePlanForTier(tierId, count);
  /** @type {any[]} */
  const chosen = [];
  const usedKeys = new Set();
  const take = (type, wanted) => {
    let taken = 0;
    for (const item of byType[type]) {
      if (taken >= wanted || chosen.length >= count) break;
      const key = clean(item.prompt).toLowerCase();
      if (usedKeys.has(key)) continue;
      chosen.push(item);
      usedKeys.add(key);
      taken += 1;
    }
  };
  const counts = {};
  for (const type of plan) counts[type] = (counts[type] ?? 0) + 1;
  for (const type of UNIVERSAL_TYPE_IDS) take(type, counts[type] ?? 0);
  if (chosen.length < count) {
    // Om en typ har för få kandidater fylls nivån från övriga typer hellre än
    // att quizet blir kortare än tio frågor.
    for (const type of UNIVERSAL_TYPE_IDS) take(type, count);
    for (const item of candidates) {
      if (chosen.length >= count) break;
      const key = clean(item.prompt).toLowerCase();
      if (usedKeys.has(key)) continue;
      chosen.push(item);
      usedKeys.add(key);
    }
  }
  // Behåll planens ordning så att typerna blandas jämnt i quizet.
  /** @type {any[]} */
  const ordered = [];
  /** @type {Record<string, any[]>} */
  const pools = Object.fromEntries(UNIVERSAL_TYPE_IDS.map((type) => [type, chosen.filter((item) => universalType(item.type) === type)]));
  for (const type of plan) {
    const item = pools[type]?.shift();
    if (item) ordered.push(item);
  }
  for (const item of chosen) {
    if (!ordered.includes(item) && ordered.length < count) ordered.push(item);
  }
  return ordered.slice(0, count);
}

/** Sant om quizet har alla fyra typer på varje nivå och en jämn 30-fördelning. */
export function universalBalanceIssues(quiz) {
  const issues = [];
  const totals = Object.fromEntries(UNIVERSAL_TYPE_IDS.map((type) => [type, 0]));
  for (const tier of UNIVERSAL_LEVELS) {
    const list = quiz?.tierQuestions?.[tier.id] ?? [];
    const counts = Object.fromEntries(UNIVERSAL_TYPE_IDS.map((type) => [type, 0]));
    for (const question of list) {
      const type = canonicalType(question.type);
      if (!type) {
        issues.push(`${tier.id}: frågan saknar evig typ`);
        continue;
      }
      counts[type] += 1;
      totals[type] += 1;
    }
    for (const type of UNIVERSAL_TYPE_IDS) {
      if (list.length && counts[type] < 2) issues.push(`${tier.id}: bara ${counts[type]} ${type}-frågor (minst 2 krävs)`);
    }
  }
  for (const type of UNIVERSAL_TYPE_IDS) {
    if (totals[type] < 7 || totals[type] > 8) issues.push(`30-setet har ${totals[type]} ${type}-frågor (ska vara 7–8)`);
  }
  return issues;
}

// ---------------------------------------------------------------- matematik

function stepsOf(question) {
  const text = clean(question?.explanation);
  const parts = text.split(/Steg \d+:\s*/u).map((part) => clean(part)).filter(Boolean);
  return parts.length ? parts : [text];
}

const stripPrefix = (value) => clean(value).replace(/^(Rätt|Fel)\s*:\s*/iu, '');

function makeTransformed(base, targetType, { prompt, options, correctIndex, explanation, optionExplanations }) {
  return {
    ...base,
    type: targetType,
    typeName: typeName(targetType),
    legacyType: base.legacyType ?? base.type ?? 'matematik',
    prompt: clean(prompt),
    options,
    correctIndex,
    explanation: clean(explanation),
    optionExplanations,
  };
}

function withMathType(base, targetType, siblings) {
  const options = base.options.map(clean);
  const correctText = options[base.correctIndex];
  const wrongIndices = options.map((_, index) => index).filter((index) => index !== base.correctIndex);
  const wrongExplanations = base.optionExplanations ?? [];

  if (targetType === 'berakning') {
    const why = options.map((option, index) => clean(wrongExplanations[index] || (index === base.correctIndex ? `Rätt: ${base.explanation}` : 'Fel: svaret stämmer inte med uträkningen.')));
    return makeTransformed(base, 'berakning', {
      prompt: base.prompt,
      options,
      correctIndex: base.correctIndex,
      explanation: `Räkna steg för steg. ${base.explanation}`,
      optionExplanations: why,
    });
  }

  if (targetType === 'felanalys') {
    const badIndex = wrongIndices.find((index) => clean(wrongExplanations[index])) ?? wrongIndices[0];
    const badText = options[badIndex];
    const badWhy = stripPrefix(wrongExplanations[badIndex] || 'ett vanligt räknefel.');
    const why = options.map((option, index) => {
      if (index === base.correctIndex) return `Rätt: ${base.explanation}`;
      if (index === badIndex) return `Fel: ${badText} uppstår när eleven ${badWhy}`;
      return clean(wrongExplanations[index] || 'Fel: svaret stämmer inte med uträkningen.');
    });
    return makeTransformed(base, 'felanalys', {
      prompt: `En elev får svaret ${badText} på uppgiften: ${base.prompt} Eleven har räknat fel. Vilket svar är rätt?`,
      options,
      correctIndex: base.correctIndex,
      explanation: `Elevens svar ${badText} är fel eftersom eleven ${badWhy} Rätt svar är ${correctText}. ${base.explanation}`,
      optionExplanations: why,
    });
  }

  if (targetType === 'begrepp') {
    const steps = stepsOf(base);
    const correct = steps[0] || base.explanation;
    const wrongPool = [];
    for (const other of siblings ?? []) {
      if (other === base) continue;
      wrongPool.push(stepsOf(other)[0]);
    }
    for (const index of wrongIndices) {
      const text = stripPrefix(wrongExplanations[index] || '');
      if (text) wrongPool.push(text);
    }
    const wrong = [];
    const seen = new Set([correct.toLowerCase()]);
    for (const text of wrongPool) {
      const value = clean(text);
      if (!value || seen.has(value.toLowerCase())) continue;
      seen.add(value.toLowerCase());
      wrong.push(value);
      if (wrong.length === 3) break;
    }
    while (wrong.length < 3) wrong.push(`Ett annat räknesätt än det som uppgiften kräver (${wrong.length + 1}).`);
    const all = deterministicShuffle(
      [
        { text: correct, ok: true, why: `Rätt: det är första steget i arbetsgången för uppgiften. ${base.explanation}` },
        ...wrong.map((text) => ({ text, ok: false, why: 'Fel: den regeln eller arbetsgången passar inte på den här uppgiften.' })),
      ],
      `${base.prompt}:begrepp`,
    );
    return makeTransformed(base, 'begrepp', {
      prompt: `Vilken regel eller arbetsgång ska du börja med för att lösa uppgiften: ${base.prompt}`,
      options: all.map((item) => item.text),
      correctIndex: all.findIndex((item) => item.ok),
      explanation: `Rätt arbetsgång börjar med: ${correct} Hela lösningen är: ${base.explanation}`,
      optionExplanations: all.map((item) => item.why),
    });
  }

  // analys: välj den motivering som förklarar varför rätt svar är rätt.
  const correctWhy = base.explanation;
  const wrongPool = [];
  for (const other of siblings ?? []) {
    if (other === base) continue;
    wrongPool.push(other.explanation);
  }
  for (const index of wrongIndices) {
    const text = stripPrefix(wrongExplanations[index] || '');
    if (text) wrongPool.push(text);
  }
  const wrong = [];
  const seen = new Set([clean(correctWhy).toLowerCase()]);
  for (const text of wrongPool) {
    const value = clean(text);
    if (!value || seen.has(value.toLowerCase())) continue;
    seen.add(value.toLowerCase());
    wrong.push(value);
    if (wrong.length === 3) break;
  }
  while (wrong.length < 3) wrong.push(`En annan lösning än den som uppgiften kräver (${wrong.length + 1}).`);
  const all = deterministicShuffle(
    [
      { text: correctWhy, ok: true, why: `Rätt: motiveringen visar varför svaret ${correctText} är rätt.` },
      ...wrong.map((text) => ({ text, ok: false, why: 'Fel: motiveringen beskriver antingen en annan uppgift eller ett räknefel.' })),
    ],
    `${base.prompt}:analys`,
  );
  return makeTransformed(base, 'analys', {
    prompt: `Vilken motivering förklarar varför rätt svar på uppgiften ”${base.prompt}” är ${correctText}?`,
    options: all.map((item) => item.text),
    correctIndex: all.findIndex((item) => item.ok),
    explanation: `Rätt svar är ${correctText}. ${base.explanation} De andra alternativen beskriver en annan uträkning eller ett räknefel.`,
    optionExplanations: all.map((item) => item.why),
  });
}

/** Gör om matematikmotorns 10/10/10-frågor till samma fyra eviga typer. */
export function universalizeMathQuiz(quiz) {
  const tiers = {};
  for (const tier of UNIVERSAL_LEVELS) {
    const list = quiz?.tiers?.[tier.id] ?? [];
    const plan = typePlanForTier(tier.id, list.length);
    tiers[tier.id] = list.map((base, index) => {
      const targetType = plan[index] ?? 'berakning';
      const siblings = list.filter((item) => item !== base);
      return { id: base.id, ...withMathType(base, targetType, siblings), tier: tier.id };
    });
  }
  return {
    tiers,
    all: UNIVERSAL_LEVELS.flatMap((tier) => tiers[tier.id]),
  };
}

// ---------------------------------------------------------------- premium

/**
 * Fördjupar en standardfråga till premium: scenariot kräver två steg eller en
 * analytisk avvägning och förklaringen säger uttryckligen varför rätt svar är
 * rätt och varför varje annat alternativ är fel.
 */
export function toPremiumQuestion(question, meta = {}) {
  if (!question) return question;
  const type = universalType(question.type);
  const topic = clean(meta.areaTitle || meta.chapterTitle || question.areaTitle || meta.subjectName || 'området');
  const options = (question.options ?? []).map(clean);
  const correctIndex = Number.isInteger(question.correctIndex) ? question.correctIndex : -1;
  if (options.length !== 4 || correctIndex < 0 || correctIndex >= 4) return universalizeQuestion(question);
  const correct = options[correctIndex];
  const baseExplanations = (question.optionExplanations ?? []).map(clean);
  const optionWhy = options.map((option, index) => {
    if (index === correctIndex) {
      const existing = baseExplanations[index] ? stripPrefix(baseExplanations[index]) : clean(question.explanation);
      return `Rätt: ${existing || correct}`;
    }
    const existing = baseExplanations[index] ? stripPrefix(baseExplanations[index]) : 'alternativet stämmer inte med underlaget.';
    return `Fel: ${existing}`;
  });
  const wrongReview = options
    .map((option, index) => (index === correctIndex ? null : `”${option}” är fel eftersom ${stripPrefix(optionWhy[index])}`))
    .filter(Boolean)
    .join(' ');
  const scenario = {
    begrepp: `Fördjupad begreppsuppgift om ${topic}: skilj först på två närliggande begrepp och avgör sedan vilken innebörd som håller i ett nytt sammanhang.`,
    analys: `Fördjupad analysuppgift om ${topic}: väg två möjliga tolkningar mot underlaget och dra sedan slutsatsen om orsak och verkan.`,
    berakning: `Fördjupad tillämpning om ${topic} i två steg: välj först rätt regel eller arbetsgång, utför den sedan och kontrollera resultatet.`,
    felanalys: `Fördjupad felanalys om ${topic}: identifiera först det vanliga missförståndet eller felet och välj sedan den rätta bedömningen.`,
  }[type];
  let baseExplanation = clean(question.explanation);
  if (question.figure?.svg) baseExplanation = withFigureExplanation(baseExplanation, question.figure, question.figure.caption);
  const explanation = clean(
    `${scenario} Rätt svar: ${correct}. ${stripPrefix(optionWhy[correctIndex])} ${baseExplanation} Därför är de andra alternativen fel: ${wrongReview}`,
  );
  return {
    ...universalizeQuestion(question),
    id: question.id ? `prem-${question.id}` : `prem-${hash(`${question.prompt}:${type}`)}`,
    type,
    typeName: typeName(type),
    prompt: clean(`${scenario} ${question.prompt}`),
    options,
    correctIndex,
    explanation,
    optionExplanations: optionWhy,
    premium: true,
    premiumDepth: 'fördjupad',
    sourceTier: question.tier ?? 'grund',
    areaTitle: question.areaTitle ?? meta.areaTitle ?? null,
  };
}
