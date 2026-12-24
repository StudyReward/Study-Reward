// Gemensam standard för alla genomgångar (Lgr22 och Gy25).
//
// Byggarna nedan ändrar inte den gamla lektionsdatan. De lägger till standard-
// fälten (coreIdea, keyConcepts, parts, conceptTable, process, examples,
// misconceptions, depth) som renderarna visar i sex delar. På så vis fungerar
// befintliga quiz, validatorer och tidigare fält oförändrat.

import {
  clean,
  cap,
  firstSentence,
  sentences,
  truncate,
  uniqueStrings,
  profileFor,
  depthForGrade,
  depthForGymLevel,
  depthParagraphs,
  depthChecklist,
  profileMisconceptions,
  profileStepLabels,
  profileExamplePrompt,
  profileInterpretation,
  profileImpact,
  profileGoal,
  profileTierGoal,
} from './depth.mjs';

const ensurePeriod = (value) => {
  const text = clean(value);
  if (!text) return '';
  return /[.!?…]$/.test(text) ? text : `${text}.`;
};

const isGenericExplanation = (value) =>
  /är ett av områdets begrepp|är ett centralt begrepp|tränas i lektionens/i.test(String(value ?? ''));

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findSentenceWithTerm(term, texts, exclude = '') {
  const needle = clean(term).toLowerCase();
  if (needle.length < 2) return '';
  let pattern;
  try {
    pattern = new RegExp(`(?:^|[^a-zåäö])${escapeRegex(needle)}(?:$|[^a-zåäö])`, 'i');
  } catch {
    pattern = null;
  }
  const genericFraming = /^(i det här kapitlet|i detta kapitel|här arbetar du|du arbetar med|kapitlet (behandlar|ger)|i det här området|i den här lektionen|vi (undersöker|lär oss|beräknar|skiljer)|nivåns mål|området hör|begreppen att kunna|du behöver visa|här får du)/i;
  for (const text of texts) {
    for (const sentence of sentences(text)) {
      if (sentence.length < 35 || sentence.length > 260) continue;
      if (exclude && sentence.toLowerCase() === exclude.toLowerCase()) continue;
      if (isGenericExplanation(sentence) || genericFraming.test(sentence)) continue;
      if (sentence.toLowerCase().startsWith(`${needle}:`)) continue;
      if (/^[a-zåäö][a-zåäö\s-]{1,32}:\s/i.test(sentence) && !/^exempel:/i.test(sentence)) continue;
      if (pattern ? pattern.test(sentence) : sentence.toLowerCase().includes(needle)) return sentence;
    }
  }
  return '';
}

/**
 * @param {{
 *   terms?: any,
 *   explanations?: any,
 *   fallbackEntry?: ((term: string) => any) | null,
 *   title: string,
 *   profile: any,
 *   sourceText: string[],
 * }} args
 */
function makeKeyConcepts({ terms, explanations, fallbackEntry = null, title, profile, sourceText }) {
  const cleanTerms = uniqueStrings(Array.isArray(terms) ? terms : []).slice(0, 12);
  const list = cleanTerms.map((term, index) => {
    let meaning = clean(explanations?.[index]);
    if (!meaning || isGenericExplanation(meaning)) {
      const entry = fallbackEntry?.(term);
      const candidate = typeof entry === 'string' ? entry : entry?.meaning;
      if (clean(candidate).length > 35) meaning = clean(candidate);
    }
    if (!meaning) meaning = `${cap(term)} är ett centralt begrepp i ${title.toLowerCase()}.`;
    meaning = sentences(meaning)[0] ? firstSentence(meaning, 230) : truncate(meaning, 230);
    const hit = findSentenceWithTerm(term, sourceText, meaning);
    const impact = hit ? `I uppgifter: ${firstSentence(hit, 210)}` : profileImpact(profile, term, title);
    return { term, meaning, impact };
  });
  if (list.length) return list;
  return [
    {
      term: title,
      meaning: `${title} är områdets huvudidé och knyter ihop begreppen i genomgången.`,
      impact: profileImpact(profile, title.toLowerCase(), title),
    },
  ];
}

function makeConceptTable(keyConcepts) {
  return {
    title: 'Begreppsöversikt: så hänger begrepp och svar ihop',
    head: ['Begrepp', 'Betydelse', 'Så använder du det'],
    rows: keyConcepts.slice(0, 10).map((entry) => [
      entry.term,
      truncate(entry.meaning, 150),
      truncate(String(entry.impact).replace(/^I uppgifter:\s*/i, ''), 150),
    ]),
    note: 'Använd tabellen som snabbkontroll: kan du förklara varje begrepp och säga hur det påverkar ditt svar?',
  };
}

function findFocus(text, keyConcepts, fallbackTitle) {
  const haystack = clean(text).toLowerCase();
  const match = keyConcepts.find((entry) => haystack.includes(entry.term.toLowerCase()));
  return match?.term ?? keyConcepts[0]?.term ?? fallbackTitle;
}

function addDepthToParts(parts, { title, profile, depth, keyConcepts }) {
  return parts.map((part, index) => {
    const heading = clean(part.heading) || `${index + 1}. ${title}`;
    const paragraphs = uniqueStrings(part.paragraphs ?? []);
    const focus = findFocus(`${heading} ${paragraphs.join(' ')}`, keyConcepts, title);
    const layers = depthParagraphs(profile, { title, heading, focus, depth, index });
    return {
      ...part,
      heading,
      paragraphs: uniqueStrings([...paragraphs, ...layers]),
    };
  });
}

function buildSteps({ rawProcess, rawSteps, keyConcepts, title, profile, depth }) {
  let steps = [];
  if (Array.isArray(rawProcess?.steps) && rawProcess.steps.length) {
    steps = rawProcess.steps
      .map((step, index) => {
        if (typeof step === 'string') return { label: `Steg ${index + 1}`, text: clean(step) };
        return { ...step, label: clean(step.label) || `Steg ${index + 1}`, text: clean(step.text) };
      })
      .filter((step) => step.text);
  } else if (Array.isArray(rawSteps) && rawSteps.length) {
    const labels = profileStepLabels(profile);
    steps = rawSteps
      .map((step, index) => {
        const text = typeof step === 'string' ? clean(step) : clean(step?.text ?? step?.label);
        if (!text) return null;
        const label = (typeof step === 'object' && clean(step.label)) || labels[index % labels.length] || `Steg ${index + 1}`;
        return { label, text };
      })
      .filter(Boolean);
  }
  if (!steps.length) {
    const terms = keyConcepts.slice(0, 3).map((entry) => entry.term).join(', ') || title.toLowerCase();
    steps = [
      { label: 'Identifiera och förklara', text: `Bestäm vad som efterfrågas i ${title.toLowerCase()} och förklara begreppen: ${terms}.` },
      { label: 'Genomför och motivera', text: `${profileExamplePrompt(profile)} Motivera varje val med ett begrepp från genomgången.` },
      { label: 'Kontrollera och förklara', text: profileInterpretation(profile) },
    ];
  }
  if (depth.tier === 'fordjupad') {
    steps.push({
      label: 'Kontrollera förutsättningarna',
      text: `Förklara varför varje steg är giltigt och kontrollera att förutsättningarna stämmer. ${profileInterpretation(profile)}`,
    });
  } else if (depth.tier === 'avancerad') {
    steps.push({
      label: 'Pröva och värdera',
      text: `Pröva slutsatsen mot ett motexempel: vad skulle ändra resultatet, vilket antagande är avgörande och hur säkert är svaret? ${profileInterpretation(profile)}`,
    });
  }

  const existingChecklist = Array.isArray(rawProcess?.checklist) ? rawProcess.checklist.map(clean).filter(Boolean) : [];
  let checklist = uniqueStrings([...existingChecklist, ...depthChecklist(profile, depth, keyConcepts)]);
  if (depth.tier === 'fordjupad' && !checklist.some((item) => /förutsättning|motiverat varje steg/i.test(item))) {
    checklist.push('Har jag motiverat varje steg och kontrollerat att förutsättningarna stämmer?');
  }
  if (depth.tier === 'avancerad' && !checklist.some((item) => /motexempel|osäkert/i.test(item))) {
    checklist.push('Har jag prövat slutsatsen mot ett motexempel och bedömt vad som är osäkert?');
  }
  checklist = checklist.slice(0, 9);

  return {
    ...(rawProcess ?? {}),
    title: clean(rawProcess?.title) || `Arbetsgång: ${title}`,
    steps,
    checklist,
    note: clean(rawProcess?.note) || `Arbeta i ordning och motivera varje steg. ${profileInterpretation(profile)}`,
  };
}

function depthStepForExample(profile, depth, keyConcepts) {
  const focus = keyConcepts[0]?.term ?? 'innehållet';
  if (depth.tier === 'grund') {
    return {
      label: 'Kontrollera och förklara',
      text: `Kontrollera svaret mot exemplet och förklara med egna ord varför det stämmer. ${profileInterpretation(profile)}`,
    };
  }
  if (depth.tier === 'fordjupad') {
    return {
      label: 'Kontrollera och motivera',
      text: `Kontrollera lösningen: vilka antaganden används, varför håller slutsatsen och vad skulle förändras om ett värde eller en förutsättning byttes? ${profileInterpretation(profile)}`,
    };
  }
  if (depth.tier === 'avancerad') {
    return {
      label: 'Värdera och pröva mot motexempel',
      text: `Vänd på resonemanget: vilket motexempel skulle ändra slutsatsen, vilket antagande är avgörande och hur säkert är svaret? Förklara också gränserna för ${focus}.`,
    };
  }
  return null;
}

const tidyExampleText = (value, profile) => {
  let text = clean(value);
  if (profile.label === 'språk') {
    // Det genererade språkmaterialet kan innehålla "... betyder ..." inuti
    // exempelmeningar. Gör om det till läsbar form utan att ändra innehållet.
    text = text
      .replace(/([.!?])\s+betyder\s+/gi, ' – ')
      .replace(/^([^.:]{2,70}?)\s+betyder\s+/i, '$1: ');
  }
  return text.replace(/([.!?])\.+/g, '$1');
};

function normalizeExample(item, { title, profile, keyConcepts, addDepth, sourceText = [] }) {
  if (!item || typeof item !== 'object') return null;
  const rawSteps = Array.isArray(item.steps) ? item.steps : [];
  let extractedInterpretation = '';
  const steps = rawSteps
    .map((step, index) => {
      if (typeof step === 'string') return { label: `Steg ${index + 1}`, text: tidyExampleText(step, profile) };
      return {
        ...step,
        label: clean(step.label) || `Steg ${index + 1}`,
        text: tidyExampleText(step.text, profile),
      };
    })
    .filter((step) => {
      if (!step.text) return false;
      if (/^tolkning$/i.test(clean(step.label))) {
        extractedInterpretation = step.text;
        return false;
      }
      return true;
    });
  if (!steps.length) return null;

  const rawTitle = (clean(item.title) || `Genomräknat exempel: ${title}`).replace(
    /^Genomfört exempel/i,
    'Genomräknat exempel',
  );
  const shortTitle = rawTitle.replace(/^(?:Genomräknat|Genomfört) exempel:?\s*/i, '');
  const prompt =
    clean(item.prompt || item.question) ||
    `Arbeta igenom exemplet "${shortTitle}" och motivera varje steg. ${profileExamplePrompt(profile)}`;

  // Korta exempel (t.ex. språkens exempelmeningar) byggs ut med ett
  // förklarande steg innan nivåsteget läggs till, så att alla exempel har minst
  // fyra steg och visar både genomförande och kontroll.
  const terms = keyConcepts.slice(0, 3).map((entry) => entry.term).join(', ') || title.toLowerCase();
  const onlyListedExamples = steps.every((step) => /^exempel\b/i.test(clean(step.label).replace(/^\s*(?:steg\s*)?\d+\s*[.):-]\s*/i, '')));
  if (steps.length < 3 || onlyListedExamples) {
    const explainSentence =
      findSentenceWithTerm(keyConcepts[0]?.term ?? title, sourceText, '') ||
      firstSentence(sourceText[0] ?? '', 200);
    steps.push({
      label: 'Förklara valen',
      text: explainSentence
        ? `Använd begreppen ${terms} och förklara exemplet: ${explainSentence} Koppla resonemanget till varje steg och motivera varför svaret är rätt.`
        : `Förklara varför exemplet fungerar: använd begreppen ${terms} och säg vad varje steg bidrar med.`,
    });
  }
  if (steps.length < 3) {
    steps.push({ label: 'Jämför med målet', text: profileInterpretation(profile) });
  }
  if (addDepth) {
    const extra = depthStepForExample(profile, addDepth, keyConcepts);
    if (extra) steps.push(extra);
  }
  return {
    ...item,
    title: rawTitle,
    prompt,
    steps,
    answer: clean(item.answer),
    interpretation: clean(item.interpretation) || extractedInterpretation || profileInterpretation(profile),
  };
}

function fallbackExample({ title, profile, depth, keyConcepts }) {
  const terms = keyConcepts.slice(0, 3).map((entry) => entry.term);
  const steps = [
    { label: 'Identifiera begreppen', text: `Utgå från ${title.toLowerCase()} och plocka ut begreppen ${terms.join(', ') || title.toLowerCase()}.` },
    { label: 'Förklara sambandet', text: `Förklara med egna ord hur begreppen hänger ihop och varför ${terms[0] ?? 'huvudidén'} påverkar resultatet.` },
    { label: 'Tillämpa på ett eget exempel', text: `${profileExamplePrompt(profile)} Visa hur du använder begreppen i en ny situation.` },
    { label: 'Kontrollera svaret', text: profileInterpretation(profile) },
  ];
  const extra = depthStepForExample(profile, depth, keyConcepts);
  if (extra) steps.push(extra);
  return {
    title: `Genomräknat exempel: ${title}`,
    prompt: `Använd genomgången av ${title.toLowerCase()} för att lösa uppgiften och motivera varje steg.`,
    steps,
    answer: '',
    interpretation: profileInterpretation(profile),
  };
}

function collectExamples(sources, context) {
  const result = [];
  const seen = new Set();
  sources.forEach((item) => {
    if (!item) return;
    const normalized = normalizeExample(item, { ...context, addDepth: result.length === 0 ? context.depth : null });
    if (!normalized) return;
    const key = normalized.title.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    result.push(normalized);
  });
  if (!result.length) result.push(fallbackExample(context));
  return { first: result[0], rest: result.slice(1) };
}

function buildMisconceptions(existing, { title, profile, raw, keyConcepts, depth }) {
  const out = [];
  const seen = new Set();
  const add = (myth, correction) => {
    const m = clean(myth);
    const c = clean(correction);
    if (!m || !c || seen.has(m.toLowerCase())) return;
    seen.add(m.toLowerCase());
    out.push({ myth: m, correction: c });
  };
  for (const item of existing ?? []) {
    if (!item) continue;
    if (typeof item === 'string') {
      add(firstSentence(item, 120), item);
      continue;
    }
    add(item.myth ?? item.false ?? item.fel ?? item.wrong, item.correction ?? item.truth ?? item.ratt ?? item.right);
  }
  const modelNote = clean(raw.model?.note);
  if (modelNote) {
    add(
      `Modellen i ${title.toLowerCase()} beskriver verkligheten exakt och utan förenklingar.`,
      modelNote,
    );
  }
  const processNote = clean(raw.process?.note);
  if (processNote) {
    add('Det räcker att följa arbetsgången mekaniskt utan att kontrollera förutsättningarna.', processNote);
  }
  if (out.length < 6) {
    for (const item of profileMisconceptions(profile, title, keyConcepts[0]?.term)) add(item.myth, item.correction);
  }
  if (out.length < 6) {
    const fallbackPairs = [
      [
        'Ett exempel räcker för att visa att regeln eller förklaringen gäller i alla situationer.',
        'Ett exempel visar att något är möjligt, inte att det alltid gäller. Pröva mot ett annat fall och kontrollera förutsättningarna.',
      ],
      [
        'Om svaret låter rimligt behöver det inte kontrolleras.',
        'Rimlighet är en början, inte ett bevis. Kontrollera mot begreppen, källan eller en andra metod innan du lämnar svaret.',
      ],
      [
        'Det räcker att kunna begreppen utantill utan att förstå hur de hänger ihop.',
        `I ${title.toLowerCase()} måste begreppen användas i en förklaring eller ett exempel. Visa hur de hänger ihop och vad det får för konsekvenser.`,
      ],
    ];
    for (const [myth, correction] of fallbackPairs) {
      if (out.length >= 6) break;
      add(myth, correction);
    }
  }
  if (depth.tier === 'avancerad' && out.length < 8) {
    add(
      'På denna nivå räcker det att återge rätt svar.',
      'På avancerad nivå ska du dessutom förklara gränser, pröva motexempel och värdera hur säkert svaret är.',
    );
  }
  return out.slice(0, 10);
}

function buildExam(rawExam, { keyConcepts, title, profile }) {
  const list = uniqueStrings((rawExam ?? []).map(clean));
  if (list.length >= 3) return list;
  const extra = keyConcepts.slice(0, 4).map((entry) => `Förklara ${entry.term} och använd begreppet i ett svar.`);
  extra.push(`Förklara orsak och verkan i ${title.toLowerCase()} och ge ett eget exempel.`);
  extra.push(`Motivera ditt svar med stöd i begrepp och belägg (${profileGoal(profile)}).`);
  return uniqueStrings([...list, ...extra]).slice(0, 9);
}

function harvestTexts(...values) {
  const out = [];
  const walk = (value, depth = 0) => {
    if (value == null || depth > 6) return;
    if (typeof value === 'string') {
      const text = clean(value);
      if (text.length > 25) out.push(text);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => walk(item, depth + 1));
      return;
    }
    if (typeof value === 'object') {
      if (value.svg || value.type === 'svg') return;
      for (const [key, item] of Object.entries(value)) {
        if (['id', 'svg', 'figure', 'figures', 'caption', 'readout', 'parts'].includes(key)) continue;
        walk(item, depth + 1);
      }
    }
  };
  values.forEach((value) => walk(value));
  return uniqueStrings(out);
}

// ------------------------------------------------------------------- Gy25

function makeGymCoreIdea(raw, { title, profile, depth }) {
  const out = [];
  const add = (value) => {
    const text = ensurePeriod(firstSentence(value, 260));
    if (!text || out.some((item) => item.toLowerCase() === text.toLowerCase())) return;
    out.push(text);
  };
  add(raw.summary);
  add((raw.intro ?? [])[0]);
  if (out.length < 3) add(raw.assessment);
  if (out.length < 3) add(`Efter kapitlet ska du kunna ${profileGoal(profile)}.`);
  if (out.length >= 4) out.length = 3;
  out.push(ensurePeriod(`På ${depth.tierLabel.toLowerCase()} nivå ska du dessutom ${profileTierGoal(profile, depth)}`));
  return out.slice(0, 4);
}

/** @param {any} raw @param {{ subjectId?: string, levelId?: string }} [ctx] */
export function standardizeGymLesson(raw, ctx = {}) {
  const { subjectId, levelId } = ctx;
  const depth = depthForGymLevel(levelId, subjectId);
  // Handskrivna genomgångar som redan följer standarden (t.ex. Organisk kemi)
  // behålls orörda; de får bara nivåinformation för visning.
  if (
    raw.standard === 'gy25-v2' &&
    raw.coreIdea?.length >= 3 &&
    raw.keyConcepts?.length >= 3 &&
    raw.process?.checklist?.length >= 3 &&
    raw.misconceptions?.length >= 6 &&
    (raw.example || raw.examples?.length)
  ) {
    return { ...raw, depth, conceptTable: raw.conceptTable ?? makeConceptTable(raw.keyConcepts) };
  }

  const profile = profileFor(subjectId);
  const title = clean(raw.title) || 'Kapitlet';
  const sourceText = harvestTexts(raw.parts, raw.model, raw.exam, raw.assessment, raw.intro);
  const keyConcepts = makeKeyConcepts({
    terms: raw.concepts,
    explanations: raw.conceptExplanations,
    title,
    profile,
    sourceText,
  });

  const baseParts = Array.isArray(raw.parts) && raw.parts.length
    ? raw.parts.map((part, index) => ({
        ...part,
        heading: clean(part.heading) || `${index + 1}. ${title}`,
        paragraphs: uniqueStrings(
          Array.isArray(part.paragraphs) && part.paragraphs.length
            ? part.paragraphs
            : [...(part.bullets ?? []), ...(part.table ? [] : [])],
        ),
      }))
    : [{ heading: `1. ${title}`, paragraphs: uniqueStrings((raw.intro ?? []).length ? raw.intro : [raw.summary]) }];

  if (baseParts.length < 4) {
    const terms = keyConcepts.slice(0, 3).map((entry) => entry.term).join(', ') || title.toLowerCase();
    baseParts.push({
      heading: '4. Samband, gränser och egen analys',
      paragraphs: [
        `I ${title.toLowerCase()} hänger begreppen ihop: förklara hur ${terms} påverkar varandra och ge ett eget exempel där de används tillsammans.`,
        `Pröva förklaringen mot ett nytt fall: vilka förutsättningar måste gälla och vad skulle ändra slutsatsen? Utgå från genomgången och motivera med belägg.`,
      ],
    });
  }
  const parts = addDepthToParts(baseParts, { title, profile, depth, keyConcepts });
  const conceptTable = makeConceptTable(keyConcepts);
  const coreIdea = makeGymCoreIdea(raw, { title, profile, depth });
  const process = buildSteps({
    rawProcess: raw.process,
    rawSteps: null,
    keyConcepts,
    title,
    profile,
    depth,
  });
  const examples = collectExamples([raw.example, ...(raw.examples ?? [])], {
    title,
    profile,
    depth,
    keyConcepts,
    sourceText,
  });
  const misconceptions = buildMisconceptions(raw.misconceptions, { title, profile, raw, keyConcepts, depth });
  const exam = buildExam(raw.exam, { keyConcepts, title, profile });

  return {
    ...raw,
    standard: 'gy25-v2',
    depth,
    coreIdea,
    keyConcepts,
    parts,
    conceptTable,
    process,
    example: examples.first,
    examples: examples.rest,
    misconceptions,
    exam,
    summary: clean(raw.summary) || firstSentence(raw.intro?.[0]) || firstSentence(raw.assessment) || title,
    assessment: clean(raw.assessment) || `Du visar att du kan området när du ${profileGoal(profile)}.`,
  };
}

// ------------------------------------------------------------------- Lgr22

function sectionParagraphs(section) {
  if (!section) return [];
  if (Array.isArray(section.paragraphs) && section.paragraphs.length) return section.paragraphs.map(clean).filter(Boolean);
  return String(section.body ?? '')
    .split(/\n{2,}/)
    .map(clean)
    .filter(Boolean);
}

function makeGrundCoreIdea(raw, { title, profile, depth, area, sections }) {
  const out = [];
  const add = (value) => {
    const text = ensurePeriod(firstSentence(value, 260));
    if (!text || out.some((item) => item.toLowerCase() === text.toLowerCase())) return;
    out.push(text);
  };
  add(area?.summary);
  add(raw.intro);
  if (out.length < 2) {
    const first = sections.flatMap(sectionParagraphs)[0];
    add(first);
  }
  if (out.length < 3) add(`Efter området ska du kunna ${profileGoal(profile)}.`);
  if (out.length >= 4) out.length = 3;
  out.push(ensurePeriod(`På ${depth.tierLabel.toLowerCase()} nivå ska du dessutom ${profileTierGoal(profile, depth)}`));
  return out.slice(0, 4);
}

const figureWords = (value) =>
  clean(value)
    .toLowerCase()
    .split(/[^a-zåäö0-9]+/)
    .filter((word) => word.length >= 4);

// Kapitelns egna figurer ligger på toppnivå i den gamla lektionsdatan. Placera
// dem i den fördjupade del vars text passar figuren bäst, så att de inte
// försvinner när den sexdelade vyn renderas och får en förklarande bildtext.
function attachChapterFigures(parts, figures) {
  const result = parts.map((part) => ({
    ...part,
    figures: Array.isArray(part.figures)
      ? [...part.figures]
      : part.figure?.svg
        ? [{ id: part.figure.id ?? '', afterParagraph: null, figure: part.figure }]
        : [],
  }));
  if (!Array.isArray(figures) || !figures.length) return result;
  const shown = new Set(result.flatMap((part) => part.figures.map((entry) => entry.figure?.id).filter(Boolean)));
  for (const figure of figures) {
    if (!figure?.svg) continue;
    const id = figure.id ?? '';
    if (id && shown.has(id)) continue;
    const keywords = new Set([...figureWords(id), ...figureWords(figure.title)]);
    let best = 0;
    let bestScore = 0;
    result.forEach((part, index) => {
      const words = new Set(figureWords(`${part.heading} ${(part.paragraphs ?? []).join(' ')}`));
      let score = 0;
      for (const word of keywords) if (words.has(word)) score += 1;
      if (score > bestScore) {
        bestScore = score;
        best = index;
      }
    });
    result[best].figures.push({ id, afterParagraph: null, figure });
    if (id) shown.add(id);
  }
  return result;
}

function makeGrundParts(raw, { title, profile, depth, keyConcepts, sections, area }) {
  const subsections = Array.isArray(sections?.[2]?.subsections) ? sections[2].subsections : [];
  let baseParts;
  if (subsections.length >= 2) {
    baseParts = subsections.map((sub, index) => {
      const figure = sub.figure && sub.figure.svg ? sub.figure : null;
      const figures = figure
        ? [{ id: figure.id ?? '', afterParagraph: null, figure }]
        : Array.isArray(sub.figures)
          ? sub.figures
          : [];
      return {
        heading: clean(sub.heading) || `${index + 1}. ${title}`,
        paragraphs: uniqueStrings(sectionParagraphs(sub)),
        bullets: Array.isArray(sub.bullets) ? sub.bullets : [],
        figures,
      };
    });
  } else {
    const chunks = sections.map((section) => ({ section, paragraphs: sectionParagraphs(section) }));
    const pick = (index, max = 3) => chunks[index]?.paragraphs.slice(0, max) ?? [];
    const pickRange = (indexes, max = 4) => uniqueStrings(indexes.flatMap((index) => pick(index, 3))).slice(0, max);

    baseParts = [
      {
        heading: '1. Sammanhang, syfte och kärnfråga',
        paragraphs: uniqueStrings([
          ...pick(0, 3),
          ...(area?.summary ? [area.summary] : []),
        ]).slice(0, 4),
      },
      {
        heading: '2. Begrepp, orsaker och sammanhang',
        paragraphs: uniqueStrings([
          ...pickRange([2, 1], 4),
          ...(keyConcepts.length
            ? [`Knyt ihop begreppen ${keyConcepts.map((entry) => entry.term).join(', ')} och förklara hur de påverkar varandra i ${title.toLowerCase()}.`]
            : []),
        ]).slice(0, 5),
      },
      {
        heading: '3. Använd i nya sammanhang och pröva slutsatser',
        paragraphs: uniqueStrings([
          ...pickRange([3, 4], 4),
          `Pröva förklaringen: vilket exempel stöder den, vilket exempel säger emot den och vad skulle du behöva undersöka för att bli säkrare? ${profileExamplePrompt(profile)}`,
        ]).slice(0, 5),
      },
      {
        heading: '4. Sammanfatta och kontrollera',
        paragraphs: uniqueStrings([
          ...pickRange([5, 0], 3),
          ...(clean(raw.summary) ? [raw.summary] : []),
        ]).slice(0, 4),
      },
    ];
    baseParts = baseParts.map((part) => ({
      ...part,
      paragraphs: part.paragraphs.length ? part.paragraphs : [(area?.summary || `${title} är ett område i ${profile.label}.`)],
    }));
  }
  const partsWithFigures = attachChapterFigures(baseParts, raw.figures);
  return addDepthToParts(partsWithFigures, { title, profile, depth, keyConcepts });
}

function makeGrundExamples(raw, { title, profile, depth, keyConcepts, sourceText }) {
  const sources = [];
  if (raw.workedExample && typeof raw.workedExample === 'object') sources.push(raw.workedExample);
  for (const item of raw.examples ?? []) if (item && typeof item === 'object') sources.push(item);

  if (!sources.length && clean(raw.example)) {
    const labels = profileStepLabels(profile);
    const steps = (raw.steps ?? []).map((step, index) => ({
      label: labels[index % labels.length] || `Steg ${index + 1}`,
      text: clean(step),
    }));
    if (!steps.length) {
      steps.push({ label: 'Utgå från exemplet', text: `Läs exemplet och bestäm vad som ska förklaras i ${title.toLowerCase()}.` });
      steps.push({ label: 'Förklara med begrepp', text: `Använd ${keyConcepts.map((entry) => entry.term).join(', ')} för att förklara exemplet.` });
    }
    sources.push({
      title: `Genomräknat exempel: ${title}`,
      prompt: `Utgå från exemplet och förklara vad det visar om ${title.toLowerCase()}.`,
      steps,
      answer: clean(raw.example),
      interpretation: profileInterpretation(profile),
    });
  }
  return collectExamples(sources, { title, profile, depth, keyConcepts, sourceText });
}

function makeGrundExam(raw, { title, keyConcepts, profile }) {
  const fromPractice = [];
  for (const section of raw.practiceSections ?? []) {
    for (const bullet of section.bullets ?? []) fromPractice.push(bullet);
  }
  const list = uniqueStrings(fromPractice.map(clean));
  if (list.length >= 3) return list.slice(0, 9);
  return buildExam(list, { keyConcepts, title, profile }).slice(0, 9);
}

/** @param {any} raw @param {{ area?: any, subject?: any, grade?: number | null, conceptEntry?: ((term: string) => any) | null }} [ctx] */
export function standardizeGrundLesson(raw, ctx = {}) {
  const { area, subject, grade, conceptEntry } = ctx;
  if (raw?.standard === 'lgr22-v2') return raw;
  const depth = depthForGrade(grade);
  const profile = profileFor(subject?.id);
  const title = clean(raw.title || area?.title) || 'Lektionen';
  const sections = Array.isArray(raw.sections) ? raw.sections : [];
  const sourceText = harvestTexts(
    sections.map((section) => ({ ...section, subsections: section.subsections?.map((sub) => ({ ...sub })) })),
    raw.workedExample,
    raw.misconceptions,
    raw.steps,
    raw.example,
  );
  const keyConcepts = makeKeyConcepts({
    terms: raw.concepts,
    explanations: raw.conceptExplanations,
    fallbackEntry: conceptEntry,
    title,
    profile,
    sourceText,
  });
  const coreIdea = makeGrundCoreIdea(raw, { title, profile, depth, area, sections });
  const parts = makeGrundParts(raw, { title, profile, depth, keyConcepts, sections, area });
  const process = buildSteps({
    rawProcess: raw.process,
    rawSteps: raw.steps,
    keyConcepts,
    title,
    profile,
    depth,
  });
  const examples = makeGrundExamples(raw, { title, profile, depth, keyConcepts, sourceText });
  const misconceptions = buildMisconceptions(raw.misconceptions, { title, profile, raw, keyConcepts, depth });
  const examPoints = makeGrundExam(raw, { title, keyConcepts, profile });

  return {
    ...raw,
    title,
    standard: 'lgr22-v2',
    depth,
    coreIdea,
    keyConcepts,
    parts,
    conceptTable: makeConceptTable(keyConcepts),
    process,
    examples: examples.rest,
    workedExample: examples.first,
    misconceptions,
    examPoints,
    summary: clean(raw.summary) || clean(area?.summary) || title,
  };
}
