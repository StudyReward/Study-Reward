// Frågemodell för StudyRewards quizstandard.
//
// Varje kapitel får 30 frågor i tre nivåer: 10 grundläggande, 10 medelsvåra och
// 10 avancerade. Varje fråga har fyra unika alternativ, exakt ett rätt svar, en
// förklaring till rätt svar och en förklaring per alternativ. Frågor kan bära en
// figur (SVG) som eleven behöver läsa av.
//
// Frågorna byggs av kapitlets eget innehåll: begrepp, teoridelar, modell,
// process, exempel, missuppfattningar och provpunkter. Felalternativen hämtas
// från andra kapitel i samma ämne så att de är sakligt nära men otvetydigt fel.
//
// Kapitel som har en granskad frågebank använder den i stället för generatorn.
//
// Alla frågor har en av de fyra eviga typerna begrepp, analys, berakning och
// felanalys. Varje nivå har tio frågor med fördelningen 3/3/2/2, så att hela
// 30-frågesetet blir 7/8/8/7 och varje typ finns på alla nivåer.

import {
  UNIVERSAL_TYPES,
  typeName,
  universalType,
  selectBalancedQuestions,
  withFigureExplanation,
  universalizeQuestion,
  universalBalanceIssues,
} from './universal-question.mjs';

export const QUIZ_TIERS = [
  {
    id: 'grund',
    name: 'Grundläggande',
    short: 'Grund',
    count: 10,
    description: 'Kolay: temel bilgi, tek adımlı uygulama och igenkänning av begrepp och figurer.',
  },
  {
    id: 'medel',
    name: 'Medelsvår',
    short: 'Medel',
    count: 10,
    description: 'Orta: använd begrepp i nya exempel och två steg, läs av figurer och jämför.',
  },
  {
    id: 'avancerad',
    name: 'Avancerad',
    short: 'Avancerad',
    count: 10,
    description: 'Zor: väg flera variabler, skilj på nyanser och rätta vanliga missuppfattningar.',
  },
];

export const QUIZ_TIER_IDS = QUIZ_TIERS.map((tier) => tier.id);

const hash = (value) => {
  let h = 2166136261;
  const text = String(value);
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, rand) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const firstSentence = (value, max = 240) => {
  const text = clean(value);
  const cut = text.indexOf('. ');
  const sentence = cut === -1 ? text : text.slice(0, cut + 1);
  return sentence.length > max ? `${sentence.slice(0, max - 1)}…` : sentence;
};

export function escapeXml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** Schematisk bild av kapitlets process. Används i frågor som läser av ett schema. */
export function buildProcessFigure(process) {
  const steps = (process?.steps ?? []).filter((step) => clean(step.label));
  if (steps.length < 2) return null;
  const height = 46 + steps.length * 52;
  const boxes = steps
    .map((step, index) => {
      const y = 18 + index * 52;
      const arrow = index
        ? `<path d="M170 ${y - 14} L170 ${y - 4}" stroke="#b06a8a" stroke-width="2" marker-end="url(#arrow)"/>`
        : '';
      return `${arrow}
      <rect x="18" y="${y}" width="304" height="40" rx="10" fill="#fff4f7" stroke="#e5b8c8"/>
      <text x="30" y="${y + 18}" font-size="10" fill="#a2436a">${escapeXml(index + 1)}</text>
      <text x="46" y="${y + 18}" font-size="11" fill="#4a2b3a">${escapeXml(clean(step.label).slice(0, 42))}</text>
      <text x="46" y="${y + 32}" font-size="9" fill="#7d6470">${escapeXml(firstSentence(step.text, 52))}</text>`;
    })
    .join('');
  const svg = `<svg viewBox="0 0 340 ${height}" role="img" aria-label="${escapeXml(process.title || 'Processchema')}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block" font-family="system-ui,Segoe UI,Arial,sans-serif">
    <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#b06a8a"/></marker></defs>
    ${boxes}
  </svg>`;
  return {
    title: process.title || 'Processen steg för steg',
    alt: `Schema över ${process.title || 'processen'} i ${steps.length} steg: ${steps.map((s) => clean(s.label)).join(', ')}.`,
    caption: `Schemat visar ${process.title || 'processen'} i ${steps.length} steg i den ordning de ska göras.`,
    svg,
  };
}

/** Begreppskarta: områdets titel i mitten och begreppen runt omkring. */
export function buildConceptMapFigure(title, concepts) {
  const terms = (concepts ?? []).filter(Boolean).slice(0, 6);
  if (terms.length < 3) return null;
  const centerY = 110;
  const nodes = terms.map((term, index) => {
    const angle = (Math.PI * 2 * index) / terms.length - Math.PI / 2;
    const x = 170 + Math.cos(angle) * 112;
    const y = centerY + Math.sin(angle) * 74;
    const anchor = x < 150 ? 'end' : x > 190 ? 'start' : 'middle';
    const labelX = x < 150 ? x - 7 : x > 190 ? x + 7 : x;
    return `<line x1="170" y1="${centerY}" x2="${x}" y2="${y}" stroke="#e5b8c8" stroke-width="1.4"/>
      <circle cx="${x}" cy="${y}" r="5" fill="#c92750"/>
      <text x="${labelX}" y="${y - 9}" text-anchor="${anchor}" font-size="10" fill="#4a2b3a">${escapeXml(term)}</text>`;
  }).join('');
  const svg = `<svg viewBox="0 0 340 220" role="img" aria-label="Begreppskarta för ${escapeXml(title)}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block" font-family="system-ui,Segoe UI,Arial,sans-serif">
    <rect x="2" y="2" width="336" height="216" rx="14" fill="#fffafc" stroke="#f0dfe6"/>
    <ellipse cx="170" cy="${centerY}" rx="62" ry="34" fill="#fde8ef" stroke="#e5b8c8" stroke-width="2"/>
    <text x="170" y="${centerY - 2}" text-anchor="middle" font-size="10" fill="#8e2342">${escapeXml(title.slice(0, 26))}</text>
    <text x="170" y="${centerY + 12}" text-anchor="middle" font-size="9" fill="#a2436a">begreppskarta</text>
    ${nodes}
  </svg>`;
  return {
    title: `Begreppskarta: ${title}`,
    alt: `Begreppskarta med området ${title} i mitten och begreppen ${terms.join(', ')} runt omkring.`,
    caption: `Begreppskartan visar de begrepp som hör till ${title.toLowerCase()}: ${terms.join(', ')}.`,
    readout: `Vilka begrepp hör till området enligt kartan?`,
    parts: terms.map((term) => ({ label: term, text: '' })),
    conceptMap: true,
    svg,
  };
}

/** Samlar kapitlets fakta till byggstenar för frågor. */
function factsOf(chapter) {
  return {
    title: clean(chapter.title),
    summary: clean(chapter.summary),
    concepts: (chapter.concepts ?? []).map(clean).filter(Boolean),
    conceptExplanations: (chapter.conceptExplanations ?? []).map(clean).filter(Boolean),
    intro: (chapter.intro ?? []).map(clean).filter(Boolean),
    parts: (chapter.parts ?? []).map((part) => ({
      heading: clean(part.heading),
      first: firstSentence((part.paragraphs ?? [])[0], 260),
      text: clean((part.paragraphs ?? []).join(' ')),
    })),
    symbols: (chapter.model?.symbols ?? []).map((s) => ({
      symbol: clean(s.symbol),
      meaning: clean(s.meaning),
      unit: clean(s.unit),
    })),
    formula: clean(chapter.model?.formula),
    modelTitle: clean(chapter.model?.title),
    modelNote: firstSentence(chapter.model?.note, 240),
    steps: (chapter.process?.steps ?? []).map((s) => ({ label: clean(s.label), text: clean(s.text) })),
    processTitle: clean(chapter.process?.title),
    processNote: firstSentence(chapter.process?.note, 240),
    exampleTitle: clean(chapter.example?.title),
    exampleSteps: (chapter.example?.steps ?? []).map((s) => ({ label: clean(s.label), text: clean(s.text) })),
    myths: (chapter.misconceptions ?? []).map((m) => ({ myth: clean(m.myth), correction: clean(m.correction) })),
    exam: (chapter.exam ?? []).map(clean).filter(Boolean),
    inquiry: clean(chapter.inquiry),
    figures: (chapter.figures ?? []).filter((figure) => figure && figure.svg),
  };
}

function siblingPool(siblings, field, own) {
  const values = [];
  const seen = new Set();
  for (const sibling of siblings) {
    const facts = factsOf(sibling);
    // Fält som summary, formula och modelNote är strängar. De får inte loopas
    // tecken för tecken – då blir felalternativen enstaka bokstäver.
    const raw = facts[field];
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    for (const value of list) {
      const text = typeof value === 'string'
        ? value
        : value.text ?? value.meaning ?? value.correction ?? value.heading ?? value.summary ?? value.inquiry ?? value.caption;
      if (!text) continue;
      if (own.includes(text) || seen.has(text)) continue;
      seen.add(text);
      values.push({ text, from: facts.title });
    }
  }
  return values;
}

/** Första meningen i grannkapitlens avsnitt, för rubrikfrågor. */
function siblingPartTexts(siblings, own) {
  const values = [];
  const seen = new Set();
  for (const sibling of siblings) {
    const facts = factsOf(sibling);
    for (const part of facts.parts) {
      if (!part.first || own.includes(part.first) || seen.has(part.first)) continue;
      seen.add(part.first);
      values.push({ text: part.first, from: facts.title });
    }
  }
  return values;
}

// Feralternativen ska komma från olika kapitel, annars blir tre av fyra
// alternativ lätta att utesluta på att de hör till samma grannkapitel.
const fromOther = (pool, what = 'påståendet', limit = 3) => {
  const out = [];
  const usedChapters = new Set();
  const usedTexts = new Set();
  const add = (entry) => {
    if (usedTexts.has(entry.text)) return false;
    usedTexts.add(entry.text);
    out.push({ text: entry.text, why: `Fel: ${what} hör till kapitlet ”${entry.from}”.` });
    return out.length >= limit;
  };
  for (const entry of pool) {
    if (usedChapters.has(entry.from)) continue;
    usedChapters.add(entry.from);
    if (add(entry)) return out;
  }
  // Räcker inte kapitlen till fyller vi på från samma kapitel hellre än att
  // frågan blir utan fyra alternativ.
  for (const entry of pool) {
    if (add(entry)) break;
  }
  return out;
};

/**
 * Bygger en fråga. `correct` är rätt text, `distractors` är minst tre feltexter
 * med egen förklaring. Returnerar null om frågan inte kan bli entydig.
 */
function makeQuestion(rand, { tier, type, prompt, correct, correctWhy, wrong, explanation, figure = null }) {
  if (!correct || !correctWhy) return null;
  const seen = new Set([clean(correct).toLowerCase()]);
  const options = [{ text: clean(correct), why: clean(correctWhy), ok: true }];
  for (const item of wrong) {
    const text = clean(item?.text);
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    options.push({ text, why: clean(item.why) || `Fel: det stämmer inte med kapitlet.`, ok: false });
    if (options.length === 4) break;
  }
  if (options.length < 4) return null;
  const mixed = shuffle(options, rand);
  const universalTypeId = universalType(type);
  const baseExplanation = clean(explanation || correctWhy);
  const figureInfo = /** @type {any} */ (figure);
  return {
    tier,
    type: universalTypeId,
    typeName: typeName(universalTypeId),
    prompt: clean(prompt),
    options: mixed.map((option) => option.text),
    correctIndex: mixed.findIndex((option) => option.ok),
    explanation: figureInfo
      ? withFigureExplanation(baseExplanation, figureInfo, figureInfo.caption)
      : baseExplanation,
    optionExplanations: mixed.map((option) => option.why),
    ...(figure ? { figure } : {}),
  };
}

function conceptDistractors(facts, siblings) {
  return siblingPool(siblings, 'concepts', facts.concepts)
    .slice(0, 6)
    .map((entry) => ({ text: entry.text, why: `Fel: begreppet hör till kapitlet ”${entry.from}”.` }));
}

function grundQuestions(facts, siblings, rand, figure) {
  const items = [];

  // Begrepp som hör till kapitlet. Flera frågor om samma begreppslista får
  // olika formuleringar, annars räknas de som dubbletter.
  const conceptStems = [
    `Vilket begrepp hör till kapitlet ”${facts.title}”?`,
    `Vilket av begreppen är ett nyckelbegrepp i kapitlet ”${facts.title}”?`,
    `Vilket begrepp ska du kunna efter kapitlet ”${facts.title}”?`,
  ];
  for (const [index, concept] of facts.concepts.slice(0, 3).entries()) {
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'begrepp',
        prompt: conceptStems[index % conceptStems.length],
        correct: concept,
        correctWhy: `Rätt: ${concept} är ett av kapitlets nyckelbegrepp.`,
        wrong: conceptDistractors({ ...facts, concepts: [concept] }, siblings),
        explanation: `Kapitlet bygger på begreppen ${facts.concepts.join(', ')}.`,
      }),
    );
  }

  // Vad begreppet betyder, med lektionens egen förklaring som rätt svar.
  for (const [index, concept] of facts.concepts.slice(0, 3).entries()) {
    const meaning = facts.conceptExplanations[index];
    if (!meaning) continue;
    const sameChapter = facts.concepts
      .map((other, otherIndex) => ({
        text: facts.conceptExplanations[otherIndex],
        why: `Fel: det förklarar ${other}, inte ${concept}.`,
      }))
      .filter((item, otherIndex) => otherIndex !== index && item.text && item.text !== meaning);
    const siblingMeanings = siblingPool(siblings, 'conceptExplanations', [...facts.conceptExplanations, meaning])
      .slice(0, 3)
      .map((entry) => ({ text: entry.text, why: `Fel: förklaringen hör till kapitlet ”${entry.from}”.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'definition',
        prompt: `Vad betyder ${concept} i kapitlet ”${facts.title}”?`,
        correct: meaning,
        correctWhy: `Rätt: ${meaning}`,
        wrong: [...sameChapter, ...siblingMeanings],
        explanation: `${concept}: ${meaning}`,
      }),
    );
  }

  // Modellens symboler och deras betydelse.
  for (const symbol of facts.symbols.slice(0, 3)) {
    const others = facts.symbols
      .filter((s) => s.symbol !== symbol.symbol)
      .map((s) => ({ text: s.meaning, why: `Fel: det är betydelsen av ${s.symbol}, inte ${symbol.symbol}.` }));
    const siblingMeanings = siblingPool(siblings, 'symbols', facts.symbols.map((s) => s.meaning)).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'modell',
        prompt: `I modellen ”${facts.modelTitle}”: vad betyder ${symbol.symbol}?`,
        correct: symbol.meaning,
        correctWhy: `Rätt: ${symbol.symbol} betyder ${symbol.meaning}.`,
        wrong: [
          ...others,
          ...fromOther(siblingMeanings, 'betydelsen'),
        ],
        explanation: `I ${facts.modelTitle} står ${symbol.symbol} för ${symbol.meaning}.`,
      }),
    );
  }

  // Processens steg och vad man gör i dem.
  for (const step of facts.steps.slice(0, 2)) {
    const others = facts.steps
      .filter((s) => s.label !== step.label)
      .map((s) => ({ text: s.text, why: `Fel: det beskriver steget ”${s.label}”.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'process',
        prompt: `I processen ”${facts.processTitle}”: vad gör du i steget ”${step.label}”?`,
        correct: step.text,
        correctWhy: `Rätt: steget ”${step.label}” innebär att ${step.text.charAt(0).toLowerCase()}${step.text.slice(1)}`,
        wrong: others,
        explanation: `Steget ”${step.label}” beskrivs som: ${step.text}`,
      }),
    );
  }

  // Kapitlets rubriker.
  for (const part of facts.parts.slice(0, 2)) {
    const others = fromOther(
      siblingPool(siblings, 'parts', facts.parts.map((p) => p.heading)).slice(0, 4),
      'rubriken',
    );
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'struktur',
        prompt: `Vilken rubrik hör till texten: ”${part.first.slice(0, 110)}”?`,
        correct: part.heading,
        correctWhy: `Rätt: texten står under rubriken ”${part.heading}”.`,
        wrong: others,
        explanation: `Texten hör till avsnittet ”${part.heading}”.`,
      }),
    );
  }

  // Kapitlets sammanfattning.
  const summaryWrong = fromOther(siblingPool(siblings, 'summary', [facts.summary]).slice(0, 3), 'sammanfattningen');
  items.push(
    makeQuestion(rand, {
      tier: 'grund',
      type: 'sammanfattning',
      prompt: `Vilken sammanfattning hör till kapitlet ”${facts.title}”?`,
      correct: facts.summary,
      correctWhy: `Rätt: sammanfattningen beskriver kapitlets innehåll.`,
      wrong: summaryWrong,
      explanation: facts.summary,
      figure,
    }),
  );

  // Exemplets steg.
  for (const step of facts.exampleSteps.slice(0, 2)) {
    const others = facts.exampleSteps
      .filter((s) => s.label !== step.label)
      .map((s) => ({ text: s.text, why: `Fel: det är steget ”${s.label}”.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'exempel',
        prompt: `I exemplet ”${facts.exampleTitle}”: vad görs i steget ”${step.label}”?`,
        correct: step.text,
        correctWhy: `Rätt: i steget ”${step.label}” ${step.text.charAt(0).toLowerCase()}${step.text.slice(1)}`,
        wrong: others,
        explanation: `Exemplet visar: ${step.text}`,
      }),
    );
  }

  // Provpunkter som hör till kapitlet.
  if (facts.exam.length) {
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'provpunkt',
        prompt: `Vilken provpunkt hör till kapitlet ”${facts.title}”?`,
        correct: facts.exam[0],
        correctWhy: 'Rätt: provpunkten prövar kapitlets innehåll.',
        wrong: fromOther(siblingPool(siblings, 'exam', facts.exam).slice(0, 3), 'provpunkten'),
        explanation: `Kapitlets provpunkter: ${facts.exam.join(' · ')}`,
      }),
    );
  }

  // Ett begrepp som inte hör till kapitlet.
  const oddStems = [
    `Vilket begrepp hör INTE till kapitlet ”${facts.title}”?`,
    `Vilket begrepp tillhör ett annat kapitel än ”${facts.title}”?`,
  ];
  for (const [index, entry] of siblingPool(siblings, 'concepts', facts.concepts).slice(0, 2).entries()) {
    items.push(
      makeQuestion(rand, {
        tier: 'grund',
        type: 'begrepp',
        prompt: oddStems[index % oddStems.length],
        correct: entry.text,
        correctWhy: `Rätt: ${entry.text} hör till kapitlet ”${entry.from}”.`,
        wrong: facts.concepts.slice(0, 3).map((concept) => ({
          text: concept,
          why: `Fel: ${concept} är ett av kapitlets egna begrepp.`,
        })),
        explanation: `Kapitlets begrepp är ${facts.concepts.join(', ')}. ${entry.text} hör till ett annat kapitel.`,
      }),
    );
  }

  // Begreppskartan: eleven läser av vilka begrepp som hör till området.
  // Figurfrågorna läggs tidigt i nivån så att de alltid ryms i de tio frågorna.
  const conceptMap = facts.figures.find((figure) => figure.conceptMap);
  if (conceptMap) {
    for (const [index, concept] of facts.concepts.slice(0, 2).entries()) {
      items.push(
        makeQuestion(rand, {
          tier: 'grund',
          type: 'figur',
          prompt: index === 0
            ? `Läs begreppskartan: vilket begrepp hör till ${facts.title.toLowerCase()}?`
            : `Läs begreppskartan: vilket begrepp finns med i kartan över ${facts.title.toLowerCase()}?`,
          correct: concept,
          correctWhy: `Rätt: ${concept} finns med i begreppskartan för området.`,
          wrong: conceptDistractors({ ...facts, concepts: [concept] }, siblings),
          explanation: `Begreppskartan visar ${facts.concepts.join(', ')}.`,
          figure: conceptMap,
        }),
      );
    }
  }

  // Sakfigurer: eleven läser av delarna i en modell eller ett schema.
  for (const figure of facts.figures.filter((item) => !item.conceptMap).slice(0, 2)) {
    const parts = (figure.parts ?? []).filter((part) => part.text);
    if (parts.length >= 3) {
      const part = parts[0];
      items.push(
        makeQuestion(rand, {
          tier: 'grund',
          type: 'figur',
          prompt: `Läs figuren ”${figure.title}”: vad betyder ${part.label}?`,
          correct: part.text,
          correctWhy: `Rätt: i figuren betyder ${part.label} ${part.text}`,
          wrong: parts.slice(1).map((other) => ({ text: other.text, why: `Fel: det är betydelsen av ${other.label}.` })),
          explanation: `I figuren betyder ${part.label} ${part.text}`,
          figure,
        }),
      );
    }
  }

  return items.filter(Boolean);
}

function medelQuestions(facts, siblings, rand, figure) {
  const items = [];

  // Ordning i processen.
  for (let i = 0; i < facts.steps.length - 1 && i < 3; i++) {
    const next = facts.steps[i + 1];
    const wrong = facts.steps
      .filter((s) => s.label !== next.label)
      .map((s) => ({ text: s.label, why: `Fel: ”${s.label}” kommer inte direkt efter ”${facts.steps[i].label}”.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'ordning',
        prompt: `Enligt processen ”${facts.processTitle}”: vilket steg kommer direkt efter ”${facts.steps[i].label}”?`,
        correct: next.label,
        correctWhy: `Rätt: efter ”${facts.steps[i].label}” följer ”${next.label}”.`,
        wrong,
        explanation: `Processen går i ordningen ${facts.steps.map((s) => s.label).join(' → ')}.`,
        figure,
      }),
    );
  }

  // Modellens samband.
  if (facts.formula) {
    const siblingFormulas = siblingPool(siblings, 'formula', [facts.formula]).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'modell',
        prompt: `Vilket samband beskriver modellen ”${facts.modelTitle}”?`,
        correct: facts.formula,
        correctWhy: `Rätt: modellen skrivs ${facts.formula}.`,
        wrong: fromOther(siblingFormulas, 'sambandet'),
        explanation: `${facts.modelTitle}: ${facts.formula}`,
      }),
    );
  }

  // Omvänd symbolfråga: vilken symbol används för storheten?
  for (const symbol of facts.symbols.slice(0, 2)) {
    const wrong = facts.symbols
      .filter((s) => s.symbol !== symbol.symbol)
      .map((s) => ({ text: s.symbol, why: `Fel: ${s.symbol} betyder ${s.meaning}.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'modell',
        prompt: `Vilken symbol används för ${symbol.meaning} i modellen ”${facts.modelTitle}”?`,
        correct: symbol.symbol,
        correctWhy: `Rätt: ${symbol.symbol} står för ${symbol.meaning}.`,
        wrong,
        explanation: `I modellen betyder ${symbol.symbol} ${symbol.meaning}.`,
      }),
    );
  }

  // Var i kapitlet ett begrepp behandlas.
  for (const concept of facts.concepts.slice(0, 3)) {
    const key = concept.toLowerCase();
    const hit = (facts.parts ?? []).find((part) => part.text.toLowerCase().includes(key));
    if (!hit) continue;
    const wrong = facts.parts
      .filter((part) => part.heading !== hit.heading)
      .map((part) => ({ text: part.heading, why: `Fel: avsnittet handlar om något annat.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'samband',
        prompt: `I vilket avsnitt av kapitlet behandlas begreppet ${concept}?`,
        correct: hit.heading,
        correctWhy: `Rätt: begreppet ${concept} tas upp i avsnittet ”${hit.heading}”.`,
        wrong,
        explanation: `Avsnittet ”${hit.heading}” förklarar ${concept}.`,
      }),
    );
  }

  // Exemplets slutsats.
  if (facts.exampleSteps.length) {
    const last = facts.exampleSteps[facts.exampleSteps.length - 1];
    const siblingSteps = siblingPool(siblings, 'exampleSteps', facts.exampleSteps.map((s) => s.text)).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'exempel',
        prompt: `Vad leder exemplet ”${facts.exampleTitle}” fram till?`,
        correct: last.text,
        correctWhy: `Rätt: exemplet avslutas med att ${last.text.charAt(0).toLowerCase()}${last.text.slice(1)}`,
        wrong: fromOther(siblingSteps, 'slutet'),
        explanation: `Exemplet avslutas med steget ”${last.label}”: ${last.text}`,
      }),
    );
  }

  // Processens viktigaste regel.
  if (facts.processNote) {
    const siblingNotes = siblingPool(siblings, 'processNote', [facts.processNote]).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'process',
        prompt: `Vilken regel gäller för arbetet enligt processen ”${facts.processTitle}”?`,
        correct: facts.processNote,
        correctWhy: 'Rätt: det är processens uttalade regel.',
        wrong: fromOther(siblingNotes, 'regeln'),
        explanation: `Regeln i processen ”${facts.processTitle}”: ${facts.processNote}`,
      }),
    );
  }

  // Modellens viktigaste påpekande.
  if (facts.modelNote) {
    const siblingNotes = siblingPool(siblings, 'modelNote', [facts.modelNote]).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'modell',
        prompt: `Vad är viktigt att komma ihåg när du använder modellen ”${facts.modelTitle}”?`,
        correct: facts.modelNote,
        correctWhy: 'Rätt: det är modellens viktigaste påpekande.',
        wrong: fromOther(siblingNotes, 'påpekandet'),
        explanation: `Modellen ”${facts.modelTitle}” påminner om: ${facts.modelNote}`,
      }),
    );
  }

  // Figurtolkning: vad visar figuren och vad betyder delarna?
  const readingFigures = facts.figures.filter((figure) => !figure.conceptMap && figure.caption);
  for (const figure of readingFigures.slice(0, 2)) {
    const siblingCaptions = siblingPool(siblings, 'figures', facts.figures.map((item) => item.caption));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'figur',
        prompt: `Vad visar figuren ”${figure.title}”?`,
        correct: figure.caption,
        correctWhy: 'Rätt: beskrivningen hör till figuren.',
        wrong: fromOther(siblingCaptions, 'beskrivningen'),
        explanation: figure.caption,
        figure,
      }),
    );
    const parts = (figure.parts ?? []).filter((part) => part.text);
    if (parts.length >= 3) {
      const part = parts[parts.length - 1];
      items.push(
        makeQuestion(rand, {
          tier: 'medel',
          type: 'figur',
          prompt: `Läs figuren ”${figure.title}”: vilken förklaring hör till ${part.label}?`,
          correct: part.text,
          correctWhy: `Rätt: ${part.label} förklaras som ${part.text}`,
          wrong: parts.slice(0, -1).map((other) => ({ text: other.text, why: `Fel: det är förklaringen till ${other.label}.` })),
          explanation: `I figuren förklaras ${part.label} som ${part.text}`,
          figure,
        }),
      );
    }
  }

  // Rubriken och den inledande texten hör ihop.
  for (const part of facts.parts.slice(0, 2)) {
    const siblingTexts = siblingPartTexts(siblings, facts.parts.map((item) => item.first));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'struktur',
        prompt: `Vilken text hör till rubriken ”${part.heading}” i kapitlet ”${facts.title}”?`,
        correct: part.first,
        correctWhy: `Rätt: texten står under rubriken ”${part.heading}”.`,
        wrong: fromOther(siblingTexts, 'texten'),
        explanation: `Under ”${part.heading}” står: ${part.first}`,
      }),
    );
  }

  // Ett påstående som kapitlet rättar.
  if (facts.myths.length >= 3) {
    const myth = facts.myths[0];
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'missuppfattning',
        prompt: `Vilket påstående stämmer INTE med kapitlet ”${facts.title}”?`,
        correct: myth.myth,
        correctWhy: `Rätt: påståendet är en missuppfattning. ${myth.correction}`,
        wrong: facts.myths.slice(1).map((item) => ({ text: item.correction, why: 'Fel: påståendet stämmer med kapitlet.' })),
        explanation: `${myth.myth} stämmer inte. ${myth.correction}`,
      }),
    );
  }

  // Vilket avsnitt ett påstående kommer från.
  for (const part of facts.parts.slice(0, 4)) {
    const wrong = facts.parts
      .filter((p) => p.heading !== part.heading)
      .map((p) => ({ text: p.heading, why: `Fel: avsnittet ”${p.heading}” inleds med ett annat påstående.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'samband',
        prompt: `I vilket avsnitt står det att ${part.first.charAt(0).toLowerCase()}${part.first.slice(1)}`,
        correct: part.heading,
        correctWhy: `Rätt: påståendet är hämtat från avsnittet ”${part.heading}”.`,
        wrong,
        explanation: `Avsnittet ”${part.heading}” inleds: ${part.first}`,
      }),
    );
  }

  // Introduktionens påståenden.
  for (const [index, paragraph] of facts.intro.slice(0, 2).entries()) {
    const wrong = fromOther(siblingPool(siblings, 'intro', facts.intro).slice(0, 3), 'påståendet');
    const sentence = firstSentence(paragraph);
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'introduktion',
        prompt: `Vad säger kapitlets introduktion (del ${index + 1}) om ${facts.title.toLowerCase()}?`,
        correct: sentence,
        correctWhy: 'Rätt: påståendet är hämtat från kapitlets introduktion.',
        wrong,
        explanation: sentence,
      }),
    );
  }

  // Steget före ett annat steg.
  for (let i = 1; i < facts.steps.length && i < 3; i++) {
    const previous = facts.steps[i - 1];
    const wrong = facts.steps
      .filter((s) => s.label !== previous.label)
      .map((s) => ({ text: s.label, why: `Fel: ”${s.label}” kommer inte direkt före ”${facts.steps[i].label}”.` }));
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'ordning',
        prompt: `Enligt processen ”${facts.processTitle}”: vilket steg kommer direkt före ”${facts.steps[i].label}”?`,
        correct: previous.label,
        correctWhy: `Rätt: före ”${facts.steps[i].label}” kommer ”${previous.label}”.`,
        wrong,
        explanation: `Processen går i ordningen ${facts.steps.map((s) => s.label).join(' → ')}.`,
        figure,
      }),
    );
  }

  // Processens första och sista steg.
  if (facts.steps.length > 2) {
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'ordning',
        prompt: `Vilket steg inleder processen ”${facts.processTitle}”?`,
        correct: facts.steps[0].label,
        correctWhy: 'Rätt: det är processens första steg.',
        wrong: facts.steps.slice(1).map((s) => ({ text: s.label, why: 'Fel: steget kommer senare i processen.' })),
        explanation: `Processen börjar med ”${facts.steps[0].label}” och slutar med ”${facts.steps[facts.steps.length - 1].label}”.`,
        figure,
      }),
    );
    items.push(
      makeQuestion(rand, {
        tier: 'medel',
        type: 'ordning',
        prompt: `Vilket steg avslutar processen ”${facts.processTitle}”?`,
        correct: facts.steps[facts.steps.length - 1].label,
        correctWhy: 'Rätt: det är processens sista steg.',
        wrong: facts.steps.slice(0, -1).map((s) => ({ text: s.label, why: 'Fel: steget kommer tidigare i processen.' })),
        explanation: `Processen avslutas med ”${facts.steps[facts.steps.length - 1].label}”.`,
        figure,
      }),
    );
  }

  return items.filter(Boolean);
}

function avanceradQuestions(facts, siblings, rand, figure) {
  const items = [];

  // Missuppfattning → korrekt förklaring.
  for (const item of facts.myths.slice(0, 5)) {
    const wrong = siblingPool(siblings, 'myths', facts.myths.map((m) => m.correction)).slice(0, 4);
    items.push(
      makeQuestion(rand, {
        tier: 'avancerad',
        type: 'missuppfattning',
        prompt: `En elev säger: ”${item.myth}”. Vad är den korrekta förklaringen?`,
        correct: item.correction,
        correctWhy: `Rätt: ${item.correction}`,
        wrong: fromOther(wrong, 'förklaringen'),
        explanation: `Missuppfattningen ”${item.myth}” rättas av: ${item.correction}`,
        figure,
      }),
    );
  }

  // Identifiera missuppfattningen.
  for (const item of facts.myths.slice(0, 2)) {
    const wrong = facts.myths
      .filter((m) => m.myth !== item.myth)
      .map((m) => ({ text: m.myth, why: 'Fel: det är en annan missuppfattning i kapitlet.' }));
    items.push(
      makeQuestion(rand, {
        tier: 'avancerad',
        type: 'missuppfattning',
        prompt: 'Vilket påstående är en vanlig missuppfattning som kapitlet rättar?',
        correct: item.myth,
        correctWhy: `Rätt: kapitlet tar upp just detta och rättar det.`,
        wrong,
        explanation: `Kapitlet rättar påståendet: ${item.correction}`,
      }),
    );
  }

  // Slutsats av rättelsen.
  for (const item of facts.myths.slice(0, 3)) {
    const wrong = siblingPool(siblings, 'myths', facts.myths.map((m) => m.correction)).slice(0, 4);
    items.push(
      makeQuestion(rand, {
        tier: 'avancerad',
        type: 'slutsats',
        prompt: `Vilken slutsats följer av att ${item.correction.charAt(0).toLowerCase()}${item.correction.slice(1)}`,
        correct: `Att påståendet ”${item.myth}” inte håller.`,
        correctWhy: 'Rätt: rättelsen visar varför missuppfattningen är fel.',
        wrong: fromOther(wrong, 'slutsatsen').map((entry) => ({ text: `Att ${entry.text.charAt(0).toLowerCase()}${entry.text.slice(1)}`, why: entry.why })),
        explanation: `Eftersom ${item.correction.charAt(0).toLowerCase()}${item.correction.slice(1)} håller inte påståendet ”${item.myth}”.`,
      }),
    );
  }

  // Provpunkter: vilken förmåga prövas?
  for (const point of facts.exam.slice(0, 3)) {
    const wrong = siblingPool(siblings, 'exam', facts.exam).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'avancerad',
        type: 'provpunkt',
        prompt: 'Vilken provpunkt hör till kapitlets innehåll?',
        correct: point,
        correctWhy: 'Rätt: provpunkten prövar kapitlets innehåll.',
        wrong: fromOther(wrong, 'provpunkten'),
        explanation: `Kapitlets provpunkter är: ${facts.exam.join(' · ')}`,
      }),
    );
  }

  // Undersökningsfrågan.
  if (facts.inquiry) {
    const wrong = siblingPool(siblings, 'inquiry', [facts.inquiry]).slice(0, 3);
    items.push(
      makeQuestion(rand, {
        tier: 'avancerad',
        type: 'undersokning',
        prompt: 'Vilken undersökning hör till kapitlet?',
        correct: facts.inquiry,
        correctWhy: 'Rätt: det är kapitlets undersökningsuppgift.',
        wrong: fromOther(wrong, 'uppgiften'),
        explanation: facts.inquiry,
      }),
    );
  }

  // Ett påstående som hör till ett annat kapitel.
  for (const entry of siblingPool(siblings, 'summary', [facts.summary]).slice(0, 2)) {
    items.push(
      makeQuestion(rand, {
        tier: 'avancerad',
        type: 'analys',
        prompt: `En elev blandar ihop två kapitel. Vilket påstående hör till ett annat kapitel än ”${facts.title}”?`,
        correct: entry.text,
        correctWhy: `Rätt: påståendet beskriver kapitlet ”${entry.from}”, inte det här kapitlet.`,
        wrong: facts.parts.slice(0, 3).map((part) => ({ text: part.first, why: 'Fel: påståendet är hämtat från det här kapitlet.' })),
        explanation: `Kapitlet handlar om: ${facts.summary}`,
      }),
    );
  }

  return items.filter(Boolean);
}

/**
 * Kompletterar varje nivå med frågor så att alla fyra eviga typer finns minst
 * två gånger per nivå, även när kapitlets text har en ensidig form. Frågorna
 * byggs fortfarande enbart av kapitlets egna begrepp, modell, exempel,
 * process, missuppfattningar och figurer.
 */
function supportQuestions(facts, siblings, rand, figure, tier) {
  const items = [];
  const title = facts.title;
  const ownConcepts = facts.concepts
    .map((term, index) => ({ term, text: facts.conceptExplanations[index] }))
    .filter((entry) => entry.text);
  const meaningWrong = (skip, concept = '') => {
    const own = ownConcepts
      .filter((entry) => entry.text !== skip)
      .map((entry) => ({ text: entry.text, why: `Fel: förklaringen beskriver ${entry.term}, inte ${concept || 'begreppet'}.` }));
    const sib = siblingPool(siblings, 'conceptExplanations', [...facts.conceptExplanations, skip])
      .slice(0, 4)
      .map((entry) => ({ text: entry.text, why: `Fel: förklaringen hör till kapitlet ”${entry.from}”.` }));
    const extra = facts.concepts
      .filter((term) => term !== concept)
      .map((term) => ({ text: term, why: `Fel: det är begreppet ${term}, inte en definition av ${concept || 'begreppet'}.` }));
    return [...own, ...sib, ...extra];
  };

  // Begrepp & definition: innebörd, symboler och modellens samband.
  for (const entry of ownConcepts.slice(0, 3)) {
    const prompt = {
      grund: `Vilken förklaring hör till begreppet ${entry.term}?`,
      medel: `I en ny uppgift möter du begreppet ${entry.term}. Vilken innebörd ska du utgå från?`,
      avancerad: `Begreppet ${entry.term} används i ett nytt sammanhang. Vilken förklaring stämmer med kapitlet ”${title}”?`,
    }[tier];
    items.push(makeQuestion(rand, {
      tier,
      type: 'begrepp',
      prompt,
      correct: entry.text,
      correctWhy: `Rätt: ${entry.text}`,
      wrong: meaningWrong(entry.text, entry.term),
      explanation: `${entry.term}: ${entry.text}`,
    }));
  }
  if (facts.symbols.length) {
    for (const symbol of facts.symbols.slice(0, 2)) {
      const wrong = [
        ...facts.symbols.filter((s) => s.symbol !== symbol.symbol).map((s) => ({ text: s.meaning, why: `Fel: det är betydelsen av ${s.symbol}.` })),
        ...siblingPool(siblings, 'symbols', facts.symbols.map((s) => s.meaning)).slice(0, 3).map((entry) => ({ text: entry.text, why: `Fel: betydelsen hör till kapitlet ”${entry.from}”.` })),
        ...ownConcepts.filter((entry) => entry.text !== symbol.meaning).map((entry) => ({ text: entry.text, why: `Fel: det förklarar begreppet ${entry.term}.` })),
      ];
      items.push(makeQuestion(rand, {
        tier,
        type: 'begrepp',
        prompt: {
          grund: `I modellen ”${facts.modelTitle}”: vilken storhet beskriver symbolen ${symbol.symbol}?`,
          medel: `Vilken betydelse har symbolen ${symbol.symbol} i modellen ”${facts.modelTitle}”?`,
          avancerad: `I en fördjupad uppgift används modellen ”${facts.modelTitle}”. Vilken storhet anger symbolen ${symbol.symbol}?`,
        }[tier],
        correct: symbol.meaning,
        correctWhy: `Rätt: ${symbol.symbol} står för ${symbol.meaning}.`,
        wrong,
        explanation: `I modellen ”${facts.modelTitle}” står ${symbol.symbol} för ${symbol.meaning}.`,
      }));
    }
  }
  if (facts.formula) {
    const wrong = [
      ...siblingPool(siblings, 'formula', [facts.formula]).slice(0, 3).map((entry) => ({ text: entry.text, why: `Fel: sambandet hör till kapitlet ”${entry.from}”.` })),
      ...siblingPool(siblings, 'modelNote', [facts.formula, facts.modelNote]).slice(0, 3).map((entry) => ({ text: entry.text, why: `Fel: texten beskriver en annan modell.` })),
    ];
    items.push(makeQuestion(rand, {
      tier,
      type: 'begrepp',
      prompt: {
        grund: `Vilket samband hör till modellen ”${facts.modelTitle}” i kapitlet ”${title}”?`,
        medel: `Vilken formel ska du utgå från i modellen ”${facts.modelTitle}”?`,
        avancerad: `I en ny uppgift ska du använda modellen ”${facts.modelTitle}”. Vilket samband gäller?`,
      }[tier],
      correct: facts.formula,
      correctWhy: `Rätt: modellen skrivs ${facts.formula}.`,
      wrong,
      explanation: `Modellen ”${facts.modelTitle}” anger sambandet ${facts.formula}.`,
    }));
  }

  // Analys & orsak–verkan: läsa figurer, kedjor och slutsatser.
  const conceptMap = facts.figures.find((item) => item.conceptMap);
  if (conceptMap) {
    if (tier === 'medel') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'analys',
        prompt: `Läs begreppskartan ”${conceptMap.title}”: vilket begrepp är kopplat till området?`,
        correct: facts.concepts[0],
        correctWhy: `Rätt: ${facts.concepts[0]} står som en nod i begreppskartan.`,
        wrong: conceptDistractors({ ...facts, concepts: [facts.concepts[0]] }, siblings),
        explanation: `Begreppskartan kopplar samman ${facts.concepts.join(', ')} med området ${title.toLowerCase()}.`,
        figure: conceptMap,
      }));
    } else if (tier === 'avancerad') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'analys',
        prompt: `Figuren ”${conceptMap.title}” sammanfattar området. Vilken slutsats om begreppen stämmer?`,
        correct: `Begreppen ${facts.concepts.join(', ')} hör ihop med ${title.toLowerCase()}.`,
        correctWhy: 'Rätt: alla begrepp i figuren hör till samma område.',
        wrong: fromOther(siblingPool(siblings, 'summary', [facts.summary]).slice(0, 4), 'slutsatsen'),
        explanation: `Begreppskartan visar noderna ${facts.concepts.join(', ')} runt området ${title.toLowerCase()}.`,
        figure: conceptMap,
      }));
    }
  }
  for (const figure of facts.figures.filter((item) => !item.conceptMap && item.caption).slice(0, 2)) {
    if (tier === 'avancerad' || tier === 'grund') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'analys',
        prompt: tier === 'grund'
          ? `Läs figuren ”${figure.title}”: vilken detalj visas?`
          : `Figuren ”${figure.title}” visar ett samband i kapitlet. Vilken förklaring hör till figuren?`,
        correct: figure.caption,
        correctWhy: 'Rätt: förklaringen beskriver figurens viktigaste detalj.',
        wrong: fromOther(siblingPool(siblings, 'figures', facts.figures.map((item) => item.caption)), 'figuren'),
        explanation: figure.caption,
        figure,
      }));
    }
  }
  const partText = facts.parts[1]?.first || facts.parts[0]?.first || facts.summary;
  if (partText) {
    const wrong = [
      ...fromOther(siblingPartTexts(siblings, facts.parts.map((part) => part.first)), 'kedjan'),
      ...fromOther(siblingPool(siblings, 'summary', [facts.summary]), 'slutsatsen'),
    ];
    items.push(makeQuestion(rand, {
      tier,
      type: 'analys',
      prompt: {
        grund: `Vilken orsak–verkan-kedja stämmer enligt kapitlet ”${title}”?`,
        medel: `I en ny text om ${title.toLowerCase()}: vilken orsak–verkan-kedja håller?`,
        avancerad: `En elev analyserar ett nytt exempel om ${title.toLowerCase()}. Vilken orsak–verkan-kedja håller?`,
      }[tier],
      correct: partText,
      correctWhy: 'Rätt: kedjan är hämtad från kapitlets förklaring.',
      wrong,
      explanation: `Kapitlet beskriver kedjan så här: ${partText}`,
    }));
  }
  if (facts.summary) {
    items.push(makeQuestion(rand, {
      tier,
      type: 'analys',
      prompt: {
        grund: `En elev sammanfattar kapitlet ”${title}”. Vilken slutsats bygger på kapitlets innehåll?`,
        medel: `Vilken slutsats följer av kapitlets huvudidé om ${title.toLowerCase()}?`,
        avancerad: `En elev drar en slutsats efter att ha läst kapitlet ”${title}”. Vilken slutsats håller?`,
      }[tier],
      correct: facts.summary,
      correctWhy: 'Rätt: slutsatsen sammanfattar kapitlets innehåll.',
      wrong: fromOther(siblingPool(siblings, 'summary', [facts.summary]).slice(0, 4), 'slutsatsen'),
      explanation: facts.summary,
    }));
  }

  // Beräkning & tillämpning: följa exempel, process och regler steg för steg.
  for (const step of facts.exampleSteps.slice(0, 2)) {
    const wrong = facts.exampleSteps
      .filter((other) => other.text !== step.text)
      .map((other) => ({ text: other.text, why: `Fel: det är steget ”${other.label}”.` }));
    if (tier === 'grund') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'berakning',
        prompt: `Du följer exemplet ”${facts.exampleTitle}”. Vad görs i steget ”${step.label}”?`,
        correct: step.text,
        correctWhy: `Rätt: steget ”${step.label}” innebär att ${step.text.charAt(0).toLowerCase()}${step.text.slice(1)}`,
        wrong,
        explanation: `I exemplet görs detta i steget ”${step.label}”: ${step.text}`,
      }));
    }
  }
  for (let index = 0; index < Math.min(2, facts.exampleSteps.length - 1); index++) {
    const current = facts.exampleSteps[index];
    const next = facts.exampleSteps[index + 1];
    if (tier === 'medel') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'berakning',
        prompt: `I exemplet ”${facts.exampleTitle}”: vilket steg kommer direkt efter ”${current.label}”?`,
        correct: next.text,
        correctWhy: `Rätt: efter ”${current.label}” följer steget ”${next.label}”.`,
        wrong: facts.exampleSteps.filter((other) => other.text !== next.text).map((other) => ({ text: other.text, why: `Fel: det är steget ”${other.label}”.` })),
        explanation: `Exemplet går i ordningen ${facts.exampleSteps.map((step) => step.label).join(' → ')}.`,
      }));
    }
  }
  if (facts.exampleSteps.length) {
    const last = facts.exampleSteps[facts.exampleSteps.length - 1];
    const wrong = facts.exampleSteps.slice(0, -1).map((other) => ({ text: other.text, why: `Fel: det är ett tidigare steg (”${other.label}”).` }));
    if (tier === 'avancerad') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'berakning',
        prompt: `I en ny uppgift följer du exemplet ”${facts.exampleTitle}” från början till slut. Vilket resultat kommer sist?`,
        correct: last.text,
        correctWhy: `Rätt: exemplet avslutas med steget ”${last.label}”.`,
        wrong,
        explanation: `Exemplet avslutas med ”${last.label}”: ${last.text}`,
      }));
    }
  }
  // Före/efter-frågor i exemplet ger alltid minst tre tillämpningsfrågor per
  // nivå, även när lektionen saknar modellnot eller processnot.
  for (const index of tier === 'avancerad' ? [1, 2] : tier === 'medel' ? [2] : []) {
    if (index >= facts.exampleSteps.length) continue;
    const previous = facts.exampleSteps[index - 1];
    const current = facts.exampleSteps[index];
    if (!previous || !current) continue;
    items.push(makeQuestion(rand, {
      tier,
      type: 'berakning',
      prompt: `Du följer exemplet ”${facts.exampleTitle}” i en ny uppgift. Vilket steg kommer direkt före ”${current.label}”?`,
      correct: previous.text,
      correctWhy: `Rätt: före ”${current.label}” kommer steget ”${previous.label}”.`,
      wrong: facts.exampleSteps.filter((other) => other.text !== previous.text).map((other) => ({ text: other.text, why: `Fel: det är steget ”${other.label}”.` })),
      explanation: `Exemplet går i ordningen ${facts.exampleSteps.map((step) => step.label).join(' → ')}.`,
    }));
  }
  if (facts.steps.length) {
    const first = facts.steps[0];
    const wrong = facts.steps.slice(1).map((step) => ({ text: step.text, why: `Fel: det beskriver steget ”${step.label}”.` }));
    if (tier === 'grund') {
      items.push(makeQuestion(rand, {
        tier,
        type: 'berakning',
        prompt: `Du arbetar med processen ”${facts.processTitle}”. Vad gör du i steget ”${first.label}”?`,
        correct: first.text,
        correctWhy: `Rätt: steget ”${first.label}” innebär att ${first.text.charAt(0).toLowerCase()}${first.text.slice(1)}`,
        wrong,
        explanation: `Första steget i processen är ”${first.label}”: ${first.text}`,
        ...(figure ? { figure } : {}),
      }));
    } else if (tier === 'avancerad' && facts.steps.length > 1) {
      const next = facts.steps[1];
      items.push(makeQuestion(rand, {
        tier,
        type: 'berakning',
        prompt: `Du tillämpar processen ”${facts.processTitle}” på en ny uppgift. Vilket steg kommer direkt efter ”${first.label}”?`,
        correct: next.label,
        correctWhy: `Rätt: efter ”${first.label}” följer ”${next.label}”.`,
        wrong: facts.steps.filter((step) => step.label !== next.label).map((step) => ({ text: step.label, why: `Fel: ”${step.label}” kommer inte direkt efter ”${first.label}”.` })),
        explanation: `Processen går i ordningen ${facts.steps.map((step) => step.label).join(' → ')}.`,
        ...(figure ? { figure } : {}),
      }));
    }
  }
  if (facts.processNote) {
    items.push(makeQuestion(rand, {
      tier,
      type: 'berakning',
      prompt: {
        grund: `Vilken regel ska du följa när du arbetar med processen ”${facts.processTitle}”?`,
        medel: `Inför en ny uppgift: vilken regel gäller för processen ”${facts.processTitle}”?`,
        avancerad: `Du ska tillämpa processen ”${facts.processTitle}” på ett nytt exempel. Vilken regel är viktigast?`,
      }[tier],
      correct: facts.processNote,
      correctWhy: 'Rätt: det är processens uttalade regel.',
      wrong: fromOther(siblingPool(siblings, 'processNote', [facts.processNote]).slice(0, 4), 'regeln'),
      explanation: `Regeln i processen ”${facts.processTitle}”: ${facts.processNote}`,
      ...(figure ? { figure } : {}),
    }));
  }
  if (facts.modelNote) {
    items.push(makeQuestion(rand, {
      tier,
      type: 'berakning',
      prompt: {
        grund: `Vad ska du tänka på när du använder modellen ”${facts.modelTitle}”?`,
        medel: `I en ny uppgift med modellen ”${facts.modelTitle}”: vilket påpekande är viktigast?`,
        avancerad: `Du tillämpar modellen ”${facts.modelTitle}” i ett nytt sammanhang. Vilket påpekande avgör om svaret blir rätt?`,
      }[tier],
      correct: facts.modelNote,
      correctWhy: 'Rätt: det är modellens viktigaste påpekande.',
      wrong: fromOther(siblingPool(siblings, 'modelNote', [facts.modelNote]).slice(0, 4), 'påpekandet'),
      explanation: `Modellen ”${facts.modelTitle}” påminner om: ${facts.modelNote}`,
    }));
  }

  // Felanalys & bedömning: hitta och rätta vanliga missuppfattningar.
  for (const item of facts.myths.slice(0, 3)) {
    const wrong = [
      ...facts.myths.filter((other) => other.myth !== item.myth).map((other) => ({ text: other.myth, why: 'Fel: det är en annan missuppfattning, inte rättelsen.' })),
      ...facts.myths.filter((other) => other.correction !== item.correction).map((other) => ({ text: other.correction, why: `Fel: rättelsen hör till påståendet ”${other.myth}”.` })),
    ];
    items.push(makeQuestion(rand, {
      tier,
      type: 'felanalys',
      prompt: {
        grund: `En elev säger: ”${item.myth}”. Vad är rätt?`,
        medel: `En elev har missförstått kapitlet och säger: ”${item.myth}”. Vilken rättelse stämmer?`,
        avancerad: `En elev påstår: ”${item.myth}”. Vilket svar visar att påståendet är fel?`,
      }[tier],
      correct: item.correction,
      correctWhy: `Rätt: ${item.correction}`,
      wrong,
      explanation: `Påståendet ”${item.myth}” stämmer inte. ${item.correction}`,
    }));
  }
  const siblingConcepts = siblingPool(siblings, 'concepts', facts.concepts).slice(0, 4);
  if (siblingConcepts.length) {
    items.push(makeQuestion(rand, {
      tier,
      type: 'felanalys',
      prompt: {
        grund: `Vilket begrepp hör INTE till kapitlet ”${title}”?`,
        medel: `Vilket begrepp hör till ett annat kapitel än ”${title}”?`,
        avancerad: `En elev blandar ihop två kapitel. Vilket begrepp hör inte till ”${title}”?`,
      }[tier],
      correct: siblingConcepts[0].text,
      correctWhy: `Rätt: ${siblingConcepts[0].text} hör till kapitlet ”${siblingConcepts[0].from}”.`,
      wrong: facts.concepts.slice(0, 3).map((concept) => ({ text: concept, why: `Fel: ${concept} är ett av kapitlets egna begrepp.` })),
      explanation: `Kapitlets begrepp är ${facts.concepts.join(', ')}. ${siblingConcepts[0].text} hör till ett annat kapitel.`,
    }));
  }

  return items.filter(Boolean);
}

/**
 * Väljer ut nivåns frågor och ser till att figurfrågorna ryms. Frågorna är
 * fler än tio, och utan detta skulle figurfrågorna (som byggs sist) falla bort.
 */
function selectQuestions(items, count) {
  return items.slice(0, count);
}

/** @deprecated Behålls för äldre anrop; använd selectBalancedQuestions. */
function selectLegacyQuestions(items, count) {
  if (items.length <= count) return items.slice(0, count);
  const chosen = items.slice(0, count);
  const figureIndices = items.map((item, index) => (item.figure ? index : -1)).filter((index) => index >= 0);
  // Två figurfrågor ska alltid vara med. Ligger de utanför urvalet byter vi in
  // dem på fasta platser i stället för att bara kapa listan.
  const slots = [2, 6];
  figureIndices.slice(0, 2).forEach((source, order) => {
    if (source < count) return;
    const target = Math.min(slots[order] ?? count - 1, count - 1);
    const swapAt = !chosen[target].figure ? target : chosen.findIndex((item, index) => !item.figure && index !== source);
    if (swapAt >= 0) chosen[swapAt] = items[source];
  });
  return chosen;
}

function dedupe(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    if (!item) continue;
    const key = item.prompt.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

/**
 * Bygger 30 frågor för ett kapitel.
 * `siblings` är andra kapitel i samma ämne och används bara för felalternativ.
 */
/**
 * @param {{ siblings?: any[], key?: string }} [options]
 */
export function buildChapterQuiz(chapter, options = {}) {
  const { siblings = [], key = '' } = options;
  const facts = factsOf(chapter);
  const figure = buildProcessFigure(chapter.process);
  const tiers = {};
  // Samma fråga får inte återkomma i en senare nivå. Frågor som redan använts
  // filtreras bort, och om poolen då blir för liten fylls nivån på med de
  // överblivna frågorna hellre än att quizet blir kortare än tio.
  const usedPrompts = new Set();
  for (const tier of QUIZ_TIERS) {
    const rand = rng(hash(`${key}:${tier.id}:${facts.title}`));
    const built =
      tier.id === 'grund'
        ? grundQuestions(facts, siblings, rand, null)
        : tier.id === 'medel'
          ? medelQuestions(facts, siblings, rand, figure)
          : avanceradQuestions(facts, siblings, rand, figure);
    const support = supportQuestions(facts, siblings, rand, figure, tier.id);
    // De eviga stödfrågorna (innebörd, tillämpning, analys och felanalys) går
    // före de äldre rubrikfrågorna, så att quizet inte fastnar i att låta
    // eleven gissa kapitelrubriker.
    const pool = dedupe([...support, ...built]);
    const unique = pool.filter((item) => !usedPrompts.has(item.prompt.toLowerCase()));
    if (unique.length < tier.count) {
      for (const item of pool) {
        if (unique.length >= tier.count) break;
        if (!unique.includes(item)) unique.push(item);
      }
    }
    if (unique.length < tier.count) {
      throw new Error(`Kapitlet ”${facts.title}” gav bara ${unique.length} ${tier.id}-frågor (kräver ${tier.count}) [${unique.map((item) => item.type).join(', ')}].`);
    }
    let selectedQuestions = selectBalancedQuestions(unique, tier.id, tier.count, usedPrompts).map(universalizeQuestion);
    if (selectedQuestions.length < tier.count) {
      // Sista utvägen: fyll på med återstående frågor på samma nivå.
      for (const item of unique.map(universalizeQuestion)) {
        if (selectedQuestions.length >= tier.count) break;
        if (usedPrompts.has(item.prompt.toLowerCase())) continue;
        if (selectedQuestions.some((chosen) => chosen.prompt.toLowerCase() === item.prompt.toLowerCase())) continue;
        selectedQuestions.push(item);
      }
    }
    if (selectedQuestions.length < tier.count) {
      throw new Error(`Kapitlet ”${facts.title}” gav bara ${selectedQuestions.length} ${tier.id}-frågor efter balansering.`);
    }
    for (const item of selectedQuestions) usedPrompts.add(item.prompt.toLowerCase());
    tiers[tier.id] = selectedQuestions.map((item, index) => ({
      id: `${tier.id}-${index + 1}`,
      ...item,
    }));
  }
  return {
    tiers,
    all: QUIZ_TIER_IDS.flatMap((id) => tiers[id]),
  };
}

/** Sant om kapitlets frågebank klarar standarden. */
export function quizMeetsStandard(quiz) {
  const basic = QUIZ_TIERS.every((tier) => {
    const list = quiz.tiers[tier.id] ?? [];
    if (list.length !== tier.count) return false;
    return new Set(list.map((q) => q.prompt.toLowerCase())).size === tier.count;
  });
  return basic && universalBalanceIssues(quiz.tiers ? { tierQuestions: quiz.tiers } : quiz).length === 0;
}

export { UNIVERSAL_TYPES };
