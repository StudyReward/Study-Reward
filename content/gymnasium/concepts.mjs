// Korta begreppsförklaringar till gymnasiekapitlen.
//
// Kapitlen listar sina bärande begrepp som rena ord. Den här modulen plockar ut
// den mening i kapitlets egen teori som faktiskt förklarar begreppet, så att
// avsnittet "Grundläggande begrepp" kan visa en förklaring på en mening i
// stället för en hänvisning till texten längre ner.
//
// Ordningen är medvetet strikt:
//   1. en mening som definierar begreppet i det egna kapitlet,
//   2. första meningen i den del vars rubrik motsvarar begreppet, om den är en
//      definition,
//   3. begreppslistan (handskriven kortförklaring),
//   4. en svagare mening i kapitlet (omnämnande),
//   5. en förklaring från ett annat kapitel i samma ämne.
//
// Ingen mening får användas två gånger i samma kapitel, så två begrepp aldrig
// får samma rad.

import { getOwnConceptEntry } from '../teaching/index.mjs';
import { conceptGlossary } from './concept-glossary.mjs';

// \b fungerar inte med å, ä och ö, eftersom de räknas som icke-ordtecken.
// Därför används unicode-gränser i stället: då matchar inte "är" i "där".
const WORD_START = '(?<![\\p{L}\\p{N}])';
const WORD_END = '(?![\\p{L}\\p{N}])';
const LETTERS = '[\\p{L}\\p{N}]';

// Verb som inleder en förklaring av vad begreppet betyder.
const STRONG_VERBS =
  'innebär|betyder|kallas|kallas för|avser|definieras|står för|handlar om|beskriver|mäts i|används för|räknas som|består av|omfattar|inbegriper|uppstår|kännetecknas|anger|sker|beräknas|ger';
const WEAK_VERBS = 'är|var|har|ger';

const STRONG_IN_SENTENCE = new RegExp(`${WORD_START}(${STRONG_VERBS})${WORD_END}`, 'iu');
const DEFINITION_VERB = new RegExp(`${WORD_START}(${STRONG_VERBS}|${WEAK_VERBS})${WORD_END}`, 'iu');
// Begreppet direkt följt av ett verb som säger vad det är eller betyder.
const FOLLOWS_DEFINITION = new RegExp(`^\\s+(${STRONG_VERBS}|är|var)${WORD_END}`, 'iu');
// Ett uttalat definitionsverb, till skillnad från "är" som också används i påståenden.
const EXPLICIT_DEFINITION = new RegExp(`^\\s+(${STRONG_VERBS})${WORD_END}`, 'iu');
// Ett påstående om begreppet i stället för en förklaring av det:
// "Urbaniseringen är den tydligaste följden" eller en årtalsspäckad mening.
const CLAIM_MARKER = new RegExp(
  `${WORD_START}(tydligaste|största|minsta|vanligaste|viktigaste|första|bästa|sämsta|följd|följden|orsak|orsaken|beror|leder|resulterar)${WORD_END}`,
  'iu',
);
const CLAIM_YEAR = /\b\d{3,4}\b/;
const CLAIM_PERCENT = /\d+\s*(procent|%)/iu;
// Meningar som bara hänvisar bakåt ("Det rubbar balansen i kolcykeln") eller
// ger en instruktion ("Målgruppen ska vara tydligt avgränsad") förklarar inte
// begreppet.
const BACK_REFERENCE = new RegExp(`^(det|detta|denna|dessa|den|de)\\s`, 'iu');
const INSTRUCTION = new RegExp(`${WORD_START}(ska|bör|måste|kan|behöver)${WORD_END}`, 'iu');
// Berättande preteritum: "Nationalismen förstärkte motsättningarna" är ett
// påstående om begreppet, inte en förklaring av det.
const PAST_TENSE = new RegExp(
  `${WORD_START}(\\p{L}{3,}(?:ade|de|te)|var|hade|blev|kom|upphörde|började|infördes|bildades|antogs)${WORD_END}`,
  'iu',
);
// "En cell är en avgränsad enhet, där ..." är en definition; "Urbaniseringen är
// den tydligaste följden" är ett påstående om begreppet.
const CATEGORY_FOLLOW = new RegExp(`^\\s+(är|var)\\s+(en|ett)${WORD_END}`, 'iu');
const CATEGORY_MARKER = new RegExp(`${WORD_START}(som|där|vilken|vilket|vilka)${WORD_END}`, 'iu');

const LEAD_IN = /^(att|en|ett|den|det|de|dessa|varje|alla)\s+/i;
const CONDITIONAL_START = new RegExp(`^(om|när|eftersom|därför|så|är|har|finns)${WORD_END}`, 'iu');

const squash = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const escapeRe = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Delar en text i meningar. */
export function sentencesOf(text) {
  return squash(text)
    .split(/(?<=[.!?])\s+/)
    .map(squash)
    .filter(Boolean);
}

/** Ordvarianter som fångar svensk böjning: prioriteringsregel → prioriteringsregler. */
function wordVariants(word) {
  const variants = new Set([word]);
  if (/(a|e)$/.test(word) && word.length > 3) variants.add(word.slice(0, -1));
  if (/(el|er)$/.test(word) && word.length > 5) variants.add(word.slice(0, -2));
  if (/ing$/.test(word) && word.length > 6) variants.add(word.slice(0, -3));
  return [...variants];
}

/** Mönster som hittar begreppet även i böjd form (räknelag → räknelagar). */
function patternsFor(term) {
  const words = squash(term).toLowerCase().split(' ').filter(Boolean);
  if (!words.length) return { strict: [], loose: [] };
  const options = words.map(wordVariants);
  /** @type {string[][]} */
  let combinations = [[]];
  for (const variants of options) {
    combinations = combinations.flatMap((prefix) => variants.map((variant) => [...prefix, variant]));
  }
  const strict = combinations
    .slice(0, 16)
    .map((combo) => new RegExp(`${WORD_START}${combo.map(escapeRe).join('\\s+')}${LETTERS}*`, 'iu'));
  // Ett sammansatt begrepp skrivs ofta om i texten (area mellan kurvor →
  // arean under kurvan). Det första ordet får då bara matcha om det är
  // tillräckligt särpräglat.
  const loose =
    words.length > 1 && words[0].length >= 7
      ? wordVariants(words[0]).map((variant) => new RegExp(`${WORD_START}${escapeRe(variant)}${LETTERS}*`, 'iu'))
      : [];
  return { strict, loose };
}

/** Första meningen av en längre begreppsförklaring. */
function firstSentence(text) {
  const clean = squash(text);
  if (!clean) return '';
  return clean.split(/(?<=[.!?])\s+(?=[A-ZÅÄÖ0-9"»])/)[0] ?? clean;
}

// Gymnasieämnen som har en egen begreppsbank i grundskolans material.
const SUBJECT_BANKS = new Set([
  'matematik',
  'svenska',
  'engelska',
  'biologi',
  'kemi',
  'fysik',
  'samhallskunskap',
  'religionskunskap',
]);

/** Färdigskriven kortförklaring ur ämnets egen begreppsbank, om den finns. */
function bankDefinition(subjectId, term) {
  const base = String(subjectId ?? '').split('-')[0];
  if (!SUBJECT_BANKS.has(base)) return '';
  return firstSentence(getOwnConceptEntry(base, term));
}

function wordIndexAt(sentence, index) {
  return sentence.slice(0, index).split(/\s+/).filter(Boolean).length;
}

/** Hel påståendemening, inte en rubrik, en fråga eller en punktfras. */
function looksLikeSentence(sentence) {
  return /^[\p{Lu}\p{N}]/u.test(sentence) && /[.!]$/.test(sentence) && sentence.split(' ').length >= 5;
}

/**
 * Klassar en mening: 3 = definierar begreppet, 2 = nämner det i ett påstående,
 * 1 = nämner det i förbigående, 0 = ingen träff.
 */
function classify(sentence, patterns) {
  let best = { tier: 0, score: 0 };
  for (const pattern of patterns) {
    const match = pattern.exec(sentence);
    if (!match) continue;

    const rest = sentence.slice(match.index + match[0].length);
    const before = sentence.slice(0, match.index).replace(LEAD_IN, '');
    const starts = before.length === 0 || /^[^\p{L}]*$/u.test(before);
    const early = wordIndexAt(sentence, match.index) <= 8;
    const length = sentence.length;

    const explicit = EXPLICIT_DEFINITION.test(rest);
    const claim =
      !explicit &&
      (CLAIM_MARKER.test(sentence) ||
        CLAIM_YEAR.test(sentence) ||
        CLAIM_PERCENT.test(sentence) ||
        PAST_TENSE.test(sentence));
    // Ett omnämnande måste handla om begreppet i början av meningen.
    const aboutTerm = wordIndexAt(sentence, match.index) <= 4 && !BACK_REFERENCE.test(sentence);
    const strongFollow = FOLLOWS_DEFINITION.test(rest);
    const category = CATEGORY_FOLLOW.test(rest) && CATEGORY_MARKER.test(sentence);
    const strong =
      !claim && (strongFollow || (category && (starts || early)) || (starts && STRONG_IN_SENTENCE.test(sentence)));
    const weak = !INSTRUCTION.test(sentence) && (aboutTerm || claim);

    let score = 0;
    if (starts) score += 6;
    if (strongFollow) score += 6;
    if (category) score += 4;
    if (DEFINITION_VERB.test(sentence)) score += 2;
    if (length >= 25 && length <= 180) score += 2;
    else if (length > 240) score -= 3;
    if (CONDITIONAL_START.test(sentence)) score -= 2;
    if (sentence.split(' ').length < 4) score -= 4;

    const tier = strong ? 3 : weak ? 2 : 1;
    if (tier > best.tier || (tier === best.tier && score > best.score)) best = { tier, score };
  }
  return best;
}

/** Alla meningar i ett kapitel, med vikt efter var de står. */
function chapterCandidates(chapter) {
  const candidates = [];
  const push = (text, weight) => {
    for (const sentence of sentencesOf(text)) candidates.push({ sentence, weight });
  };

  for (const paragraph of chapter.intro ?? []) push(paragraph, 3);
  for (const part of chapter.parts ?? []) {
    for (const paragraph of part.paragraphs ?? []) push(paragraph, 4);
    for (const bullet of part.bullets ?? []) push(bullet, 2);
  }
  for (const symbol of chapter.model?.symbols ?? []) push(symbol.meaning, 2);
  push(chapter.model?.note, 1);
  for (const step of chapter.process?.steps ?? []) push(step.text, 1);
  for (const step of chapter.example?.steps ?? []) push(step.text, 1);
  for (const item of chapter.misconceptions ?? []) push(item.correction, 1);
  for (const paragraph of chapter.summary ?? []) push(paragraph, 3);
  for (const paragraph of chapter.connections ?? []) push(paragraph, 1);

  return candidates;
}

/** Bästa meningen för mönstren, med möjlighet att hoppa över redan använda. */
/**
 * @param {any[]} candidates
 * @param {RegExp[]} patterns
 * @param {{ used?: Set<string> | null, minTier?: number }} [options]
 */
function bestIn(candidates, patterns, options = /** @type {{ used?: Set<string> | null, minTier?: number }} */ ({})) {
  const { used = null, minTier = 1 } = options;
  /** @type {{ sentence: string, tier: number, total: number } | null} */
  let best = null;
  for (const { sentence, weight } of candidates) {
    if (used?.has(sentence)) continue;
    if (!looksLikeSentence(sentence)) continue;
    const { tier, score } = classify(sentence, patterns);
    if (tier < minTier) continue;
    const total = score + weight;
    if (!best || tier > best.tier || (tier === best.tier && total > best.total)) {
      best = { sentence, tier, total };
    }
  }
  return best;
}

/** Första definierande meningen i den del vars rubrik motsvarar begreppet. */
/** @param {Set<string> | null | undefined} used */
function headingDefinition(chapter, patterns, used) {
  const part = (chapter?.parts ?? []).find((item) =>
    patterns.some((pattern) => pattern.test(item.heading ?? '')),
  );
  if (!part) return '';
  return (
    (part.paragraphs ?? [])
      .flatMap(sentencesOf)
      .find(
        (sentence) =>
          !used?.has(sentence) &&
          looksLikeSentence(sentence) &&
          STRONG_IN_SENTENCE.test(sentence) &&
          !CLAIM_MARKER.test(sentence) &&
          !CLAIM_YEAR.test(sentence) &&
          !PAST_TENSE.test(sentence),
      ) ?? ''
  );
}

/**
 * Bygger uppslag från begrepp till förklaring. Ett uppslag per ämne och ett
 * gemensamt, så att ett begrepp som förklaras i ett kapitel kan återanvändas i
 * ett annat kapitel i samma ämne.
 */
export function createConceptIndex(entries) {
  const index = new Map();
  const remember = (key, sentence, tier, score) => {
    const current = index.get(key);
    if (!current || tier > current.tier || (tier === current.tier && score > current.score)) {
      index.set(key, { sentence, tier, score });
    }
  };

  for (const { subjectId, chapter } of entries) {
    const candidates = chapterCandidates(chapter);
    for (const term of chapter.concepts ?? []) {
      const key = squash(term).toLowerCase();
      if (!key) continue;
      const patterns = patternsFor(term);
      const found =
        bestIn(candidates, patterns.strict, { minTier: 3 }) ||
        bestIn(candidates, patterns.strict, { minTier: 2 }) ||
        bestIn(candidates, patterns.loose);
      if (!found) continue;
      remember(`subject:${subjectId}:${key}`, found.sentence, found.tier, found.total);
      remember(`all:${key}`, found.sentence, found.tier, found.total);
    }
  }

  return index;
}

/**
 * En kort förklaring per begrepp, med källa till var den kom ifrån. Källan
 * används av kontrollskriptet och av den vanliga listan i kapitlet.
 */
export function explainConceptsDetailed(concepts, index, options = /** @type {{ chapter?: any, subjectId?: string }} */ ({})) {
  const { chapter, subjectId } = options;
  const local = chapter ? chapterCandidates(chapter) : [];
  /** @type {Set<string>} */
  const used = new Set();

  return (concepts ?? []).map((term) => {
    const key = squash(term).toLowerCase();
    const patterns = patternsFor(term);
    const take = (sentence, source) => {
      used.add(sentence);
      return { term, sentence, source };
    };

    const definition = bestIn(local, patterns.strict, { used, minTier: 3 });
    if (definition) return take(definition.sentence, 'definition');

    const heading = headingDefinition(chapter, patterns.strict, used);
    if (heading) return take(heading, 'rubrik');

    const curated = conceptGlossary[key];
    if (curated && !used.has(curated)) return take(curated, 'ordlista');

    const fromBank = bankDefinition(subjectId, term);
    if (fromBank && !used.has(fromBank)) return take(fromBank, 'begreppsbank');

    const weak = bestIn(local, patterns.strict, { used, minTier: 2 }) ?? bestIn(local, patterns.loose, { used });
    if (weak) return take(weak.sentence, 'omnämnande');

    for (const [candidate, source] of [
      [index?.get(`subject:${subjectId}:${key}`)?.sentence, 'ämne'],
      [index?.get(`all:${key}`)?.sentence, 'annat kapitel'],
    ]) {
      if (candidate && !used.has(candidate)) return take(candidate, source);
    }

    return { term, sentence: '', source: 'saknas' };
  });
}

/**
 * En kort förklaring per begrepp, i samma ordning som begreppen. Tom sträng
 * betyder att ingen mening i materialet förklarar begreppet.
 */
export function explainConcepts(concepts, index, options = {}) {
  return explainConceptsDetailed(concepts, index, options).map((item) => item.sentence);
}
