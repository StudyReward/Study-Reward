// Matematikmotorn: gemensam generator för räkneuppgifter i åk 1–9 och
// gymnasiets matematikkurser.
//
// Varje fråga är en riktig uppgift med ett numeriskt facit. Frågan bär också ett
// `math`-fält med uttrycket som facit räknats fram ur, så att facit kan
// verifieras maskinellt (scripts/validate-math.mjs). Alla frågor har fyra
// alternativ, exakt ett rätt och en steg-för-steg-förklaring.

export const MATH_TIERS = [
  { id: 'grund', name: 'Grundläggande', short: 'Nivå 1', count: 10, description: 'Grundläggande beräkningar med kursens begrepp.' },
  { id: 'medel', name: 'Tillämpning', short: 'Nivå 2', count: 10, description: 'Tillämpningar och problemlösning.' },
  { id: 'avancerad', name: 'Avancerad', short: 'Nivå 3', count: 10, description: 'Avancerade beräkningar och resonemang.' },
];
export const MATH_TIER_IDS = MATH_TIERS.map((tier) => tier.id);

// ------------------------------------------------------------------ helpers

export function mathRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (text) => {
  let h = 2166136261;
  for (const char of String(text)) {
    h ^= char.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const int = (rand, min, max) => min + Math.floor(rand() * (max - min + 1));
const pick = (rand, list) => list[Math.floor(rand() * list.length)];
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

function shuffle(rand, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Tal som text: svenska decimaler, högst tre decimaler. */
export function mathFmt(value) {
  if (!Number.isFinite(value)) return String(value);
  const rounded = Math.round(value * 1000) / 1000;
  return String(rounded).replace('.', ',');
}

const roundKey = (value) => (Math.round(value * 1e6) / 1e6).toFixed(6);

/** Koefficient med variabel, utan "1x" och med korrekt minustecken. */
const coeff = (value, variable = 'x') => {
  if (value === 1) return variable;
  if (value === -1) return `−${variable}`;
  if (value < 0) return `−${Math.abs(value)}${variable}`;
  return `${value}${variable}`;
};

/** Polynom av andra graden som text: ax² + bx + c. */
const poly2 = (a, b, c) => `${coeff(a, 'x²')} ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;

/** Integrand som text: ax^n utan "1x". */
const integrand = (a, n) => (a === 1 ? (n === 1 ? 'x' : `x^${n}`) : `${a}${n === 1 ? 'x' : `x^${n}`}`);

function withUnit(text, unit) {
  return unit ? `${text} ${unit}` : text;
}

/**
 * Bygger en fråga. `mistakes` är typiska räknefel med egen förklaring; om de
 * inte räcker fyller motorn på med nära felvärden.
 *
 * Typerna beskriver det som funktionen faktiskt kräver. Utan dem blev
 * standardvärdet `[]` typat som `never[]`, vilket gjorde att varje anrop med
 * typiska fel underkändes av typkontrollen.
 *
 * @param {{
 *   tier: string,
 *   topic: string,
 *   prompt: string,
 *   value: number,
 *   text?: string | null,
 *   unit?: string,
 *   mistakes?: Array<{ value: number, text?: string, why: string }>,
 *   steps: string[],
 *   expr: string,
 * }} spec
 * @returns {{
 *   tier: string, type: string, topic: string, prompt: string,
 *   options: string[], correctIndex: number, explanation: string,
 *   optionExplanations: string[], math: { expr: string, value: number },
 * } | null}
 */
function question({ tier, topic, prompt, value, text = null, unit = '', mistakes = [], steps, expr }) {
  if (!Number.isFinite(value)) return null;
  if (!steps?.length || !expr) return null;
  const answerText = text ?? withUnit(mathFmt(value), unit);
  const options = [{ text: answerText, value, ok: true, why: `Rätt: ${answerText}.` }];
  const seenText = new Set([answerText]);
  const seenValue = new Set([roundKey(value)]);
  const add = (candidate) => {
    if (options.length >= 4) return;
    if (!Number.isFinite(candidate.value)) return;
    const candidateText = candidate.text ?? withUnit(mathFmt(candidate.value), unit);
    if (seenText.has(candidateText) || seenValue.has(roundKey(candidate.value))) return;
    seenText.add(candidateText);
    seenValue.add(roundKey(candidate.value));
    options.push({ text: candidateText, value: candidate.value, ok: false, why: `Fel: ${candidate.why}` });
  };
  for (const mistake of mistakes) add(mistake);
  const magnitude = Math.max(1, Math.abs(value));
  const deltas = [1, -1, 2, -2, 0.5, -0.5, 3, -3, 10, -10, 0.1, -0.1];
  for (const delta of deltas) {
    add({ value: value + delta * (magnitude >= 100 ? 10 : 1), why: 'vanligt räknefel – kontrollera räknesättet och räkna om steg för steg.' });
    if (options.length >= 4) break;
  }
  if (options.length < 4) return null;
  const mixed = shuffle(mathRng(hash(`${prompt}|${answerText}`)), options);
  return {
    tier,
    type: 'matematik',
    topic,
    prompt,
    options: mixed.map((option) => option.text),
    correctIndex: mixed.findIndex((option) => option.ok),
    explanation: steps.map((step, index) => `Steg ${index + 1}: ${step}`).join(' '),
    optionExplanations: mixed.map((option) => option.why),
    math: { expr, value: Math.round(value * 1e6) / 1e6 },
  };
}

// ------------------------------------------------------------------ tal

function addSub(rand, ctx) {
  const max = ctx.stage === 1 ? 20 : ctx.stage === 2 ? 200 : 2000;
  const a = int(rand, Math.floor(max / 4), max);
  const b = int(rand, 1, Math.floor(max / 2));
  const plus = rand() < 0.5;
  const value = plus ? a + b : a - b;
  return question({
    tier: 'grund', topic: 'number',
    prompt: plus ? `${a} + ${b} = ?` : `${a} − ${b} = ?`,
    value,
    mistakes: [
      { value: plus ? a + b - 10 : a - b + 10, why: 'minnessiffra eller lån glömdes bort.' },
      { value: plus ? a + b + 1 : a - b - 1, why: 'ett räknefel i entalssiffran.' },
    ],
    steps: plus
      ? [`Dela upp talen i tiotal och ental.`, `${a} + ${b} = ${value}.`, `Kontrollera med överslag: svaret ligger nära ${Math.round(value / 10) * 10}.`]
      : [`Subtrahera entalen först och sedan tiotalen.`, `${a} − ${b} = ${value}.`, `Kontrollera: ${value} + ${b} = ${a}.`],
    expr: plus ? `${a} + ${b}` : `${a} - ${b}`,
  });
}

function multiplication(rand, ctx) {
  const max = ctx.stage === 1 ? 5 : ctx.stage === 2 ? 9 : 12;
  const a = int(rand, 2, max);
  const b = int(rand, 2, max);
  return question({
    tier: 'grund', topic: 'number',
    prompt: `${a} · ${b} = ?`,
    value: a * b,
    mistakes: [
      { value: a * b + a, why: 'en grupp för mycket lades till.' },
      { value: a * b - b, why: 'en grupp för lite räknades.' },
      { value: a + b, why: 'talen adderades i stället för att multipliceras.' },
    ],
    steps: [`Multiplikation är upprepad addition: ${a} taget ${b} gånger.`, `${b} · ${a} = ${a * b}.`],
    expr: `${a} * ${b}`,
  });
}

function placeValue(rand) {
  const digits = [int(rand, 1, 9), int(rand, 0, 9), int(rand, 0, 9)];
  const number = digits[0] * 100 + digits[1] * 10 + digits[2];
  const index = int(rand, 0, 2);
  const place = 10 ** (2 - index);
  const value = digits[index] * place;
  return question({
    tier: 'grund', topic: 'number',
    prompt: `I talet ${number}, vilket värde har siffran ${digits[index]}?`,
    value,
    mistakes: [
      { value: digits[index], why: 'siffran lästes utan sitt platsvärde.' },
      { value: digits[index] * place * 10, why: 'platsvärdet blev en tiopotens för stort.' },
    ],
    steps: [`Siffran ${digits[index]} står på ${place === 100 ? 'hundratalets' : place === 10 ? 'tiotalets' : 'entalets'} plats.`, `Värdet är ${digits[index]} · ${place} = ${value}.`],
    expr: `${digits[index]} * ${place}`,
  });
}

function orderOfOperations(rand) {
  const a = int(rand, 2, 9);
  const b = int(rand, 2, 9);
  const c = int(rand, 2, 5);
  const value = a + b * c;
  return question({
    tier: 'medel', topic: 'number',
    prompt: `${a} + ${b} · ${c} = ?`,
    value,
    mistakes: [
      { value: (a + b) * c, why: 'räknade additionen före multiplikationen.' },
      { value: a + b + c, why: 'blandade ihop multiplikation med addition.' },
    ],
    steps: [`Prioritera multiplikation: ${b} · ${c} = ${b * c}.`, `Addera sedan: ${a} + ${b * c} = ${value}.`],
    expr: `${a} + ${b} * ${c}`,
  });
}

function negatives(rand) {
  const a = int(rand, -12, -2);
  const b = int(rand, 3, 15);
  const value = a + b;
  return question({
    tier: 'medel', topic: 'number',
    prompt: `(${a}) + ${b} = ?`,
    value,
    mistakes: [
      { value: -(Math.abs(a) + b), why: 'adderade absolutvärdena och behöll minustecknet.' },
      { value: Math.abs(a) - b, why: 'bytte tecken på det negativa talet.' },
    ],
    steps: [`Det negativa talet ligger ${Math.abs(a)} steg till vänster om noll.`, `Gå ${b} steg åt höger: ${a} + ${b} = ${value}.`],
    expr: `${a} + ${b}`,
  });
}

function rounding(rand) {
  const number = int(rand, 120, 980) + pick(rand, [0.25, 0.4, 0.75]);
  const target = pick(rand, [10, 100]);
  const value = Math.round(number / target) * target;
  return question({
    tier: 'medel', topic: 'number',
    prompt: `Avrunda ${mathFmt(number)} till närmaste ${target === 10 ? 'tiotal' : 'hundratal'}.`,
    value,
    mistakes: [
      { value: Math.floor(number / target) * target, why: 'avrundade nedåt utan att titta på siffran efter.' },
      { value: Math.ceil(number / target) * target, why: 'avrundade uppåt utan att titta på siffran efter.' },
    ],
    steps: [`Titta på siffran i ${target === 10 ? 'entalet' : 'tiotalet'}.`, `Den avgör om vi avrundar uppåt eller nedåt: ${mathFmt(number)} blir ${value}.`],
    expr: `Math.round(${number} / ${target}) * ${target}`,
  });
}

function powers(rand, ctx) {
  const base = int(rand, 2, ctx.stage >= 3 ? 7 : 4);
  const exponent = int(rand, 2, 3);
  const value = base ** exponent;
  return question({
    tier: 'avancerad', topic: 'number',
    prompt: `${base}^${exponent} = ?`,
    value,
    mistakes: [
      { value: base * exponent, why: 'multiplicerade basen med exponenten i stället för att upprepa multiplikationen.' },
      { value: base ** (exponent - 1), why: 'använde en exponent för lite.' },
    ],
    steps: [`${base}^${exponent} betyder ${Array(exponent).fill(base).join(' · ')}.`, `Beräkna: ${value}.`],
    expr: `${base} ** ${exponent}`,
  });
}

function roots(rand) {
  const root = int(rand, 3, 12);
  const value = root;
  return question({
    tier: 'avancerad', topic: 'number',
    prompt: `√${root * root} = ?`,
    value,
    mistakes: [
      { value: root * root / 2, why: 'halverade talet i stället för att dra kvadratroten.' },
      { value: root + 1, why: 'avrundade uppåt.' },
    ],
    steps: [`Kvadratroten frågar: vilket tal gånger sig självt blir ${root * root}?`, `${root} · ${root} = ${root * root}, alltså är √${root * root} = ${root}.`],
    expr: `Math.sqrt(${root * root})`,
  });
}

function gcdLcm(rand) {
  const a = int(rand, 6, 36);
  const b = int(rand, 6, 36);
  const d = gcd(a, b);
  const value = (a * b) / d;
  return question({
    tier: 'avancerad', topic: 'number',
    prompt: `Vilket är minsta gemensamma multipel (MGM) till ${a} och ${b}?`,
    value,
    mistakes: [
      { value: d, why: 'angav största gemensamma delare i stället för minsta gemensamma multipel.' },
      { value: a * b, why: 'multiplicerade talen utan att dela med den gemensamma faktorn.' },
    ],
    steps: [`Största gemensamma delare är ${d}.`, `MGM = ${a} · ${b} ÷ ${d} = ${value}.`],
    expr: `(${a} * ${b}) / ${d}`,
  });
}

function scientificNotation(rand) {
  const coefficient = int(rand, 12, 89) / 10;
  const exponent = int(rand, 2, 5);
  const value = coefficient * 10 ** exponent;
  return question({
    tier: 'avancerad', topic: 'number',
    prompt: `Skriv ${mathFmt(coefficient)} · 10^${exponent} som ett vanligt tal.`,
    value,
    mistakes: [
      { value: coefficient * 10 ** (exponent - 1), why: 'räknade med en tiopotens för lite.' },
      { value: coefficient * exponent * 10, why: 'multiplicerade med exponenten i stället för tiopotensen.' },
    ],
    steps: [`10^${exponent} = ${10 ** exponent}.`, `${mathFmt(coefficient)} · ${10 ** exponent} = ${mathFmt(value)}.`],
    expr: `${coefficient} * 10 ** ${exponent}`,
  });
}

// ------------------------------------------------------------------ bråk

function fractionOfWhole(rand, ctx) {
  const den = pick(rand, ctx.stage === 1 ? [2, 4] : [3, 4, 5, 8]);
  const num = int(rand, 1, den - 1);
  const whole = den * int(rand, 2, ctx.stage === 1 ? 5 : 12);
  const value = (whole * num) / den;
  return question({
    tier: 'grund', topic: 'fractions',
    prompt: `Vad är ${num}/${den} av ${whole}?`,
    value,
    mistakes: [
      { value: whole / den, why: 'räknade bara en del och glömde multiplicera med täljaren.' },
      { value: whole - (whole * num) / den, why: 'beräknade resten i stället för delen.' },
    ],
    steps: [`Dela helheten i ${den} lika stora delar: ${whole} ÷ ${den} = ${whole / den}.`, `Ta ${num} sådana delar: ${num} · ${whole / den} = ${value}.`],
    expr: `(${whole} * ${num}) / ${den}`,
  });
}

function equivalentFractions(rand) {
  const den = pick(rand, [2, 3, 4, 5]);
  const num = int(rand, 1, den - 1);
  const factor = int(rand, 2, 5);
  const value = num * factor;
  return question({
    tier: 'grund', topic: 'fractions',
    prompt: `${num}/${den} = ?/${den * factor}. Vilket tal ska stå i stället för frågetecknet?`,
    value,
    mistakes: [
      { value: num, why: 'ändrade nämnaren men inte täljaren.' },
      { value: num + factor, why: 'adderade faktorn i stället för att multiplicera.' },
    ],
    steps: [`Nämnaren multiplicerades med ${factor}: ${den} · ${factor} = ${den * factor}.`, `Gör samma sak med täljaren: ${num} · ${factor} = ${value}.`],
    expr: `${num} * ${factor}`,
  });
}

function addFractions(rand) {
  const den = pick(rand, [4, 5, 6, 8, 10]);
  const a = int(rand, 1, den - 2);
  const b = int(rand, 1, den - a);
  const sum = a + b;
  const divisor = gcd(sum, den);
  const value = sum / den;
  return question({
    tier: 'medel', topic: 'fractions',
    prompt: `${a}/${den} + ${b}/${den} = ?`,
    value,
    text: `${sum / divisor}/${den / divisor}`,
    mistakes: [
      { value: (a + b) / (den + den), why: 'adderade även nämnarna.' },
      { value: a + b, why: 'adderade täljarna utan att behålla nämnaren.' },
    ],
    steps: [`Nämnarna är lika, så addera täljarna: ${a} + ${b} = ${a + b}.`, `Behåll nämnaren: ${a + b}/${den}.`, divisor > 1 ? `Förkorta med ${divisor}: ${sum / divisor}/${den / divisor}.` : `Bråket går inte att förkorta.`],
    expr: `(${a} + ${b}) / ${den}`,
  });
}

function fractionDecimal(rand, ctx) {
  const den = pick(rand, ctx.stage === 1 ? [2, 4] : [4, 5, 8, 10, 20, 25]);
  const num = int(rand, 1, den - 1);
  const value = num / den;
  return question({
    tier: 'medel', topic: 'fractions',
    prompt: `Skriv ${num}/${den} som decimaltal.`,
    value,
    mistakes: [
      { value: den / num, why: 'bytte plats på täljare och nämnare.' },
      { value: num / (den * 10), why: 'flyttade decimaltecknet ett steg för långt.' },
    ],
    steps: [`Dividera täljaren med nämnaren: ${num} ÷ ${den}.`, `${num}/${den} = ${mathFmt(value)}.`],
    expr: `${num} / ${den}`,
  });
}

function multiplyFractions(rand) {
  const denA = pick(rand, [2, 3, 4, 5]);
  const denB = pick(rand, [3, 4, 5, 6]);
  const numA = int(rand, 1, denA - 1);
  const numB = int(rand, 1, denB - 1);
  const value = (numA * numB) / (denA * denB);
  const num = numA * numB;
  const den = denA * denB;
  const divisor = gcd(num, den);
  return question({
    tier: 'avancerad', topic: 'fractions',
    prompt: `${numA}/${denA} · ${numB}/${denB} = ?`,
    value,
    text: `${num / divisor}/${den / divisor}`,
    mistakes: [
      { value: (numA * numB) / (denA + denB), why: 'adderade nämnarna i stället för att multiplicera.' },
      { value: numA * denB / (denA * numB), why: 'korsade faktorerna fel vid multiplikation.' },
    ],
    steps: [`Multiplicera täljare med täljare: ${numA} · ${numB} = ${num}.`, `Multiplicera nämnare med nämnare: ${denA} · ${denB} = ${den}.`, `Resultatet ${num}/${den}${divisor > 1 ? ` förkortas med ${divisor} till ${num / divisor}/${den / divisor}` : ''}.`],
    expr: `(${numA} * ${numB}) / (${denA} * ${denB})`,
  });
}

function divideFractions(rand) {
  const denA = pick(rand, [2, 3, 4, 5]);
  const numA = int(rand, 1, denA - 1);
  const denB = pick(rand, [2, 3, 4]);
  const numB = int(rand, 1, denB - 1);
  const value = (numA * denB) / (denA * numB);
  return question({
    tier: 'avancerad', topic: 'fractions',
    prompt: `${numA}/${denA} ÷ ${numB}/${denB} = ?`,
    value,
    mistakes: [
      { value: (numA * numB) / (denA * denB), why: 'multiplicerade rakt över i stället för att invertera.' },
      { value: (denA * denB) / (numA * numB), why: 'inverterade båda bråken.' },
    ],
    steps: [`Division med ett bråk är samma sak som multiplikation med det inverterade bråket: ${numA}/${denA} · ${denB}/${numB}.`, `Multiplicera: ${numA * denB}/${denA * numB} = ${mathFmt(value)}.`],
    expr: `(${numA} / ${denA}) / (${numB} / ${denB})`,
  });
}

// ------------------------------------------------------------------ procent

function percentOf(rand, ctx) {
  const percent = pick(rand, ctx.stage === 1 ? [10, 25, 50] : [5, 12, 15, 20, 25, 40]);
  const amount = pick(rand, ctx.stage === 1 ? [40, 80, 120, 200] : [240, 400, 600, 850, 1200]);
  const value = (percent * amount) / 100;
  return question({
    tier: 'grund', topic: 'percent',
    prompt: `Hur mycket är ${percent} % av ${amount}?`,
    value,
    mistakes: [
      { value: amount / percent, why: 'dividerade med procentsatsen i stället för att ta andelen.' },
      { value: (percent / 100) * amount * 10, why: 'räknade med en nolla för mycket.' },
    ],
    steps: [`${percent} % = ${mathFmt(percent / 100)}.`, `Multiplicera med helheten: ${mathFmt(percent / 100)} · ${amount} = ${mathFmt(value)}.`],
    expr: `(${percent} / 100) * ${amount}`,
  });
}

function fractionToPercent(rand) {
  const den = pick(rand, [2, 4, 5, 10, 20, 25]);
  const num = int(rand, 1, den - 1);
  const value = (num / den) * 100;
  return question({
    tier: 'grund', topic: 'percent',
    prompt: `Skriv ${num}/${den} i procent.`,
    value,
    unit: '%',
    mistakes: [
      { value: (den / num) * 100, why: 'bytte plats på täljare och nämnare.' },
      { value: num / den, why: 'angav andelen som decimaltal utan att göra om till procent.' },
    ],
    steps: [`Gör om bråket till decimaltal: ${num} ÷ ${den} = ${mathFmt(num / den)}.`, `Multiplicera med 100: ${mathFmt(num / den)} · 100 = ${mathFmt(value)} %.`],
    expr: `(${num} / ${den}) * 100`,
  });
}

function percentIncrease(rand) {
  const price = pick(rand, [200, 400, 500, 800, 1200, 2500]);
  const percent = pick(rand, [10, 15, 20, 25, 30]);
  const value = price * (1 + percent / 100);
  return question({
    tier: 'medel', topic: 'percent',
    prompt: `Ett pris är ${price} kr. Det höjs med ${percent} %. Vad blir det nya priset?`,
    value,
    unit: 'kr',
    mistakes: [
      { value: price + percent, why: 'adderade procentsatsen som kronor.' },
      { value: price * (1 - percent / 100), why: 'sänkte priset i stället för att höja det.' },
    ],
    steps: [`Förändringsfaktorn är 1 + ${mathFmt(percent / 100)} = ${mathFmt(1 + percent / 100)}.`, `Nytt pris: ${price} · ${mathFmt(1 + percent / 100)} = ${mathFmt(value)} kr.`],
    expr: `${price} * (1 + ${percent} / 100)`,
  });
}

function percentChange(rand) {
  const before = pick(rand, [200, 250, 400, 500, 800]);
  const after = before - pick(rand, [20, 40, 50, 100, 150]);
  const value = ((before - after) / before) * 100;
  return question({
    tier: 'medel', topic: 'percent',
    prompt: `Priset gick från ${before} kr till ${after} kr. Hur många procent sjönk priset?`,
    value,
    unit: '%',
    mistakes: [
      { value: ((before - after) / after) * 100, why: 'dividerade med det nya priset i stället för det gamla.' },
      { value: before - after, why: 'angav förändringen i kronor, inte i procent.' },
    ],
    steps: [`Förändringen är ${before} − ${after} = ${before - after} kr.`, `Jämför med utgångspriset: ${before - after} ÷ ${before} = ${mathFmt((before - after) / before)}.`, `I procent: ${mathFmt(value)} %.`],
    expr: `((${before} - ${after}) / ${before}) * 100`,
  });
}

function reversePercent(rand) {
  const percent = pick(rand, [20, 25, 40, 50]);
  const original = pick(rand, [400, 500, 800, 1200]);
  const price = original * (1 - percent / 100);
  return question({
    tier: 'avancerad', topic: 'percent',
    prompt: `Efter ${percent} % rabatt kostar en vara ${mathFmt(price)} kr. Vad kostade den före rabatten?`,
    value: original,
    unit: 'kr',
    mistakes: [
      { value: price * (1 + percent / 100), why: 'lade på rabatten på reapriset i stället för att dividera med förändringsfaktorn.' },
      { value: price + original * (percent / 100), why: 'räknade rabatten på det gamla priset och adderade fel.' },
    ],
    steps: [`Reapriset är ${mathFmt(1 - percent / 100)} av originalpriset.`, `Dela med förändringsfaktorn: ${mathFmt(price)} ÷ ${mathFmt(1 - percent / 100)} = ${original} kr.`],
    expr: `${price} / (1 - ${percent} / 100)`,
  });
}

function compoundInterest(rand) {
  const start = pick(rand, [2000, 5000, 8000, 10000]);
  const rate = pick(rand, [3, 4, 5, 6]);
  const years = pick(rand, [2, 3]);
  const value = Math.round(start * (1 + rate / 100) ** years * 100) / 100;
  return question({
    tier: 'avancerad', topic: 'percent',
    prompt: `${start} kr sätts in till ${rate} % årlig ränta. Hur mycket finns det efter ${years} år?`,
    value,
    unit: 'kr',
    mistakes: [
      { value: start * (1 + (rate * years) / 100), why: 'räknade enkel ränta i stället för ränta på ränta.' },
      { value: start + rate * years, why: 'adderade räntesatsen som kronor.' },
    ],
    steps: [`Förändringsfaktorn per år är ${mathFmt(1 + rate / 100)}.`, `Efter ${years} år: ${start} · ${mathFmt(1 + rate / 100)}^${years} ≈ ${mathFmt(value)} kr.`],
    expr: `${start} * (1 + ${rate} / 100) ** ${years}`,
  });
}

// ------------------------------------------------------------------ proportionalitet

function unitPrice(rand) {
  const count = int(rand, 3, 8);
  const priceEach = int(rand, 5, 25);
  const value = priceEach;
  return question({
    tier: 'grund', topic: 'proportional',
    prompt: `${count} pennor kostar ${count * priceEach} kr. Vad kostar en penna?`,
    value,
    unit: 'kr',
    mistakes: [
      { value: count * priceEach, why: 'angav totalpriset i stället för priset per penna.' },
      { value: count, why: 'angav antalet pennor i stället för priset.' },
    ],
    steps: [`Dela totalpriset med antalet: ${count * priceEach} ÷ ${count}.`, `En penna kostar ${priceEach} kr.`],
    expr: `(${count} * ${priceEach}) / ${count}`,
  });
}

function scaleMap(rand) {
  const scale = pick(rand, [100, 200, 500]);
  const cm = int(rand, 2, 9);
  const value = cm * scale / 100;
  return question({
    tier: 'medel', topic: 'proportional',
    prompt: `En karta har skalan 1:${scale}. Hur många meter är ${cm} cm på kartan?`,
    value,
    unit: 'm',
    mistakes: [
      { value: cm * scale, why: 'glömde göra om centimeter till meter.' },
      { value: cm * scale / 1000, why: 'delade med 1000 i stället för 100.' },
    ],
    steps: [`1 cm på kartan motsvarar ${scale} cm i verkligheten.`, `${cm} cm motsvarar ${cm * scale} cm = ${mathFmt(value)} m.`],
    expr: `(${cm} * ${scale}) / 100`,
  });
}

function speedDistance(rand) {
  const speed = pick(rand, [40, 50, 60, 70, 80]);
  const hours = pick(rand, [1.5, 2, 2.5, 3]);
  const value = speed * hours;
  return question({
    tier: 'medel', topic: 'proportional',
    prompt: `En bil kör ${speed} km/h i ${mathFmt(hours)} timmar. Hur långt kommer den?`,
    value,
    unit: 'km',
    mistakes: [
      { value: speed / hours, why: 'dividerade i stället för att multiplicera.' },
      { value: speed + hours, why: 'adderade hastighet och tid.' },
    ],
    steps: [`Sträcka = hastighet · tid.`, `${speed} · ${mathFmt(hours)} = ${mathFmt(value)} km.`],
    expr: `${speed} * ${hours}`,
  });
}

function ratioShare(rand) {
  const partsA = int(rand, 1, 4);
  const partsB = int(rand, 1, 4);
  const unit = int(rand, 20, 80);
  const total = (partsA + partsB) * unit;
  const value = partsA * unit;
  return question({
    tier: 'avancerad', topic: 'proportional',
    prompt: `${total} kr delas i förhållandet ${partsA}:${partsB}. Hur mycket får den som har den första delen?`,
    value,
    unit: 'kr',
    mistakes: [
      { value: partsB * unit, why: 'angav den andra delen i stället för den första.' },
      { value: total / 2, why: 'delade lika i stället för att följa förhållandet.' },
    ],
    steps: [`Förhållandet har ${partsA} + ${partsB} = ${partsA + partsB} delar.`, `En del är ${total} ÷ ${partsA + partsB} = ${unit} kr.`, `Första delen: ${partsA} · ${unit} = ${value} kr.`],
    expr: `(${total} / (${partsA} + ${partsB})) * ${partsA}`,
  });
}

// ------------------------------------------------------------------ algebra

function evaluateExpression(rand) {
  const a = int(rand, 2, 6);
  const b = int(rand, 1, 9);
  const x = int(rand, 2, 7);
  const value = a * x + b;
  return question({
    tier: 'grund', topic: 'algebra',
    prompt: `Beräkna värdet av ${a}x + ${b} när x = ${x}.`,
    value,
    mistakes: [
      { value: a + x + b, why: 'adderade koefficienten och x i stället för att multiplicera.' },
      { value: a * (x + b), why: 'satte parentes kring hela uttrycket.' },
    ],
    steps: [`Sätt in x = ${x}: ${a} · ${x} + ${b}.`, `Multiplicera först: ${a * x} + ${b}.`, `Addera: ${value}.`],
    expr: `${a} * ${x} + ${b}`,
  });
}

function missingNumber(rand) {
  const a = int(rand, 3, 15);
  const b = int(rand, 2, 12);
  const value = a;
  return question({
    tier: 'grund', topic: 'algebra',
    prompt: `Vilket tal saknas? ${b} + ? = ${a + b}`,
    value,
    mistakes: [
      { value: a + b + b, why: 'adderade b en gång för mycket.' },
      { value: a + b, why: 'angav summan i stället för det saknade talet.' },
    ],
    steps: [`Utgå från summan ${a + b}.`, `Dra bort ${b}: ${a + b} − ${b} = ${a}.`],
    expr: `(${a + b}) - ${b}`,
  });
}

function solveLinear(rand) {
  const a = int(rand, 2, 7);
  const x = int(rand, 2, 9);
  const b = int(rand, 1, 12);
  const value = x;
  return question({
    tier: 'medel', topic: 'algebra',
    prompt: `Lös ekvationen ${a}x + ${b} = ${a * x + b}.`,
    value,
    mistakes: [
      { value: x + b, why: 'adderade b i stället för att subtrahera.' },
      { value: (a * x + b) / a, why: 'glömde subtrahera b först.' },
    ],
    steps: [`Subtrahera ${b} på båda sidor: ${a}x = ${a * x}.`, `Dividera med ${a}: x = ${x}.`],
    expr: `(${a * x + b} - ${b}) / ${a}`,
  });
}

function simplifyExpression(rand) {
  const a = int(rand, 2, 6);
  const b = int(rand, 2, 9);
  const x = int(rand, 1, 5);
  const value = a * x + a * b;
  return question({
    tier: 'medel', topic: 'algebra',
    prompt: `Förenkla ${a}(x + ${b}) och beräkna värdet när x = ${x}.`,
    value,
    mistakes: [
      { value: a * x + b, why: `multiplicerade bara x med ${a} och glömde ${a} · ${b}.` },
      { value: a + x + b, why: 'adderade i stället för att multiplicera in faktorn.' },
    ],
    steps: [`Multiplicera in ${a}: ${a}x + ${a * b}.`, `Sätt in x = ${x}: ${a * x} + ${a * b} = ${value}.`],
    expr: `${a} * ${x} + ${a} * ${b}`,
  });
}

function linearSystem(rand) {
  const x = int(rand, 2, 9);
  const y = int(rand, 1, 8);
  const value = x;
  return question({
    tier: 'avancerad', topic: 'algebra',
    prompt: `Lös ekvationssystemet: x + y = ${x + y} och x − y = ${x - y < 0 ? `−${Math.abs(x - y)}` : x - y}. Vad är x?`,
    value,
    mistakes: [
      { value: y, why: 'angav y i stället för x.' },
      { value: x + y, why: 'angav summan i stället för x.' },
    ],
    steps: [`Addera ekvationerna: (x + y) + (x − y) = ${x + y} + ${x - y}.`, `2x = ${2 * x}, alltså x = ${x}.`],
    expr: `(${x + y} + ${x - y}) / 2`,
  });
}

function quadraticRoot(rand) {
  const r1 = int(rand, 1, 6);
  const r2 = int(rand, 1, 6);
  const b = -(r1 + r2);
  const c = r1 * r2;
  const value = Math.max(r1, r2);
  return question({
    tier: 'avancerad', topic: 'algebra',
    prompt: `Ekvationen x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x + ${c} = 0 har två positiva rötter. Vad är den största roten?`,
    value,
    mistakes: [
      { value: Math.min(r1, r2), why: 'angav den mindre roten.' },
      { value: r1 + r2, why: 'angav summan av rötterna i stället för en rot.' },
    ],
    steps: [`Faktorisera: (x − ${r1})(x − ${r2}) = 0.`, `Rötterna är ${r1} och ${r2}.`, `Den största roten är ${value}.`],
    expr: `Math.max(${r1}, ${r2})`,
  });
}

function inequality(rand) {
  const a = int(rand, 2, 6);
  const b = int(rand, 1, 9);
  const limit = int(rand, 1, 6);
  const value = limit;
  return question({
    tier: 'avancerad', topic: 'algebra',
    prompt: `Lös olikheten ${a}x + ${b} < ${a * limit + b + 1}. Vilket är det största heltal x som uppfyller olikheten?`,
    value,
    mistakes: [
      { value: limit + 1, why: 'tog med gränsen som inte uppfyller olikheten.' },
      { value: limit - 1, why: 'avrundade nedåt i onödan.' },
    ],
    steps: [`Subtrahera ${b}: ${a}x < ${a * limit + 1}.`, `Dividera med ${a}: x < ${mathFmt(limit + 1 / a)}.`, `Största heltal är ${limit}.`],
    expr: `Math.ceil((${a * limit + b + 1} - ${b}) / ${a}) - 1`,
  });
}

// ------------------------------------------------------------------ funktioner

function linearValue(rand) {
  const k = int(rand, 2, 6);
  const m = int(rand, -5, 8);
  const x = int(rand, 1, 6);
  const value = k * x + m;
  return question({
    tier: 'grund', topic: 'functions',
    prompt: `f(x) = ${k}x ${m < 0 ? '−' : '+'} ${Math.abs(m)}. Beräkna f(${x}).`,
    value,
    mistakes: [
      { value: k + x + m, why: 'adderade koefficienten och x.' },
      { value: k * (x + m), why: 'multiplicerade in m i parentesen felaktigt.' },
    ],
    steps: [`Sätt in x = ${x}: ${k} · ${x} ${m < 0 ? '−' : '+'} ${Math.abs(m)}.`, `${k * x} ${m < 0 ? '−' : '+'} ${Math.abs(m)} = ${value}.`],
    expr: `${k} * ${x} + (${m})`,
  });
}

function functionTable(rand) {
  const start = int(rand, 2, 9);
  const step = int(rand, 2, 6);
  const value = start + 4 * step;
  return question({
    tier: 'grund', topic: 'functions',
    prompt: `En funktion följer mönstret ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, … Vad blir nästa värde?`,
    value,
    mistakes: [
      { value: start + 5 * step, why: 'hoppade över ett steg.' },
      { value: start + 3 * step + 1, why: 'antog att ökningen var ett.' },
    ],
    steps: [`Differensen mellan talen är ${step}.`, `${start + 3 * step} + ${step} = ${value}.`],
    expr: `${start} + 4 * ${step}`,
  });
}

function slope(rand) {
  const x1 = int(rand, -4, 3);
  const x2 = x1 + int(rand, 2, 6);
  const k = int(rand, -4, 5) || 2;
  const m = int(rand, -6, 6);
  const y1 = k * x1 + m;
  const y2 = k * x2 + m;
  return question({
    tier: 'medel', topic: 'functions',
    prompt: `Linjen går genom punkterna (${x1}, ${y1}) och (${x2}, ${y2}). Vilken lutning har linjen?`,
    value: k,
    mistakes: [
      { value: -k, why: 'bytte tecken på lutningen.' },
      { value: (x2 - x1) / (y2 - y1), why: 'dividerade x-förändringen med y-förändringen.' },
    ],
    steps: [`Lutning = (y₂ − y₁) / (x₂ − x₁).`, `(${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1} = ${k}.`],
    expr: `(${y2} - ${y1}) / (${x2} - ${x1})`,
  });
}

function exponentialValue(rand) {
  const start = int(rand, 2, 6);
  const factor = pick(rand, [2, 3]);
  const x = int(rand, 2, 4);
  const value = start * factor ** x;
  return question({
    tier: 'medel', topic: 'functions',
    prompt: `f(x) = ${start} · ${factor}^x. Beräkna f(${x}).`,
    value,
    mistakes: [
      { value: start * factor * x, why: 'multiplicerade med exponenten i stället för att upphöja.' },
      { value: start * factor ** (x - 1), why: 'använde en exponent för lite.' },
    ],
    steps: [`Beräkna potensen: ${factor}^${x} = ${factor ** x}.`, `Multiplicera med ${start}: ${start} · ${factor ** x} = ${value}.`],
    expr: `${start} * ${factor} ** ${x}`,
  });
}

function vertex(rand) {
  const a = pick(rand, [1, 1, 2]);
  const xv = int(rand, -3, 4);
  const k = int(rand, -5, 8);
  const b = -2 * a * xv;
  const c = a * xv * xv + k;
  const value = xv;
  return question({
    tier: 'avancerad', topic: 'functions',
    prompt: `Funktionen f(x) = ${poly2(a, b, c)} har en minimipunkt. Vilket x-värde har den?`,
    value,
    mistakes: [
      { value: -xv, why: 'bytte tecken på x-värdet.' },
      { value: k, why: 'angav y-värdet i stället för x-värdet.' },
    ],
    steps: [`För en andragradsfunktion ligger extrempunkten vid x = −b/(2a).`, `x = −(${b}) / (2 · ${a}) = ${xv}.`],
    expr: `-(${b}) / (2 * ${a})`,
  });
}

function logarithm(rand) {
  const base = pick(rand, [2, 3, 10]);
  const exponent = int(rand, 2, 3);
  const argument = base ** exponent;
  const value = exponent;
  return question({
    tier: 'avancerad', topic: 'functions',
    prompt: `Beräkna log${base === 10 ? '' : base} ${argument}.`,
    value,
    mistakes: [
      { value: argument / base, why: 'dividerade argumentet med basen i stället för att ta logaritmen.' },
      { value: base, why: 'angav basen i stället för exponenten.' },
    ],
    steps: [`Logaritmen frågar vilken exponent basen ska upphöjas till.`, `${base}^${exponent} = ${argument}, alltså är logaritmen ${exponent}.`],
    expr: `Math.log(${argument}) / Math.log(${base})`,
  });
}

function inverseValue(rand) {
  const k = int(rand, 2, 5);
  const m = int(rand, 1, 6);
  const y = int(rand, 8, 30);
  const value = (y - m) / k;
  return question({
    tier: 'avancerad', topic: 'functions',
    prompt: `f(x) = ${k}x + ${m}. Vilket x ger f(x) = ${k * value + m}?`,
    value,
    mistakes: [
      { value: y / k, why: 'glömde subtrahera ${m} före divisionen.' },
      { value: y * k - m, why: 'multiplicerade i stället för att dividera.' },
    ],
    steps: [`Lös ekvationen ${k}x + ${m} = ${k * value + m}.`, `Subtrahera ${m}: ${k}x = ${k * value}.`, `Dividera med ${k}: x = ${value}.`],
    expr: `(${k * value + m} - ${m}) / ${k}`,
  });
}

// ------------------------------------------------------------------ geometri

function rectangle(rand) {
  const width = int(rand, 3, 12);
  const height = int(rand, 2, 9);
  const area = rand() < 0.5;
  const value = area ? width * height : 2 * (width + height);
  return question({
    tier: 'grund', topic: 'geometry',
    prompt: area
      ? `En rektangel är ${width} cm lång och ${height} cm bred. Vilken area har den?`
      : `En rektangel är ${width} cm lång och ${height} cm bred. Vilken omkrets har den?`,
    value,
    unit: area ? 'cm²' : 'cm',
    mistakes: [
      { value: area ? 2 * (width + height) : width * height, why: area ? 'beräknade omkretsen i stället för arean.' : 'beräknade arean i stället för omkretsen.' },
      { value: width + height, why: 'adderade sidorna utan att multiplicera.' },
    ],
    steps: area
      ? [`Area = längd · bredd.`, `${width} · ${height} = ${value} cm².`]
      : [`Omkrets = 2 · (längd + bredd).`, `2 · (${width} + ${height}) = ${value} cm.`],
    expr: area ? `${width} * ${height}` : `2 * (${width} + ${height})`,
  });
}

function triangleArea(rand) {
  const base = int(rand, 4, 16);
  const height = int(rand, 3, 12);
  const value = (base * height) / 2;
  return question({
    tier: 'grund', topic: 'geometry',
    prompt: `En triangel har basen ${base} cm och höjden ${height} cm. Vilken area har den?`,
    value,
    unit: 'cm²',
    mistakes: [
      { value: base * height, why: 'glömde dividera med 2.' },
      { value: base + height, why: 'adderade bas och höjd.' },
    ],
    steps: [`Area = bas · höjd / 2.`, `${base} · ${height} / 2 = ${value} cm².`],
    expr: `(${base} * ${height}) / 2`,
  });
}

function triangleAngles(rand) {
  const a = int(rand, 30, 80);
  const b = int(rand, 30, 80);
  const value = 180 - a - b;
  return question({
    tier: 'grund', topic: 'geometry',
    prompt: `I en triangel är två vinklar ${a}° och ${b}°. Hur stor är den tredje vinkeln?`,
    value,
    unit: '°',
    mistakes: [
      { value: a + b, why: 'angav summan av de kända vinklarna.' },
      { value: 360 - a - b, why: 'använde 360° i stället för 180°.' },
    ],
    steps: [`Vinkelsumman i en triangel är 180°.`, `180° − ${a}° − ${b}° = ${value}°.`],
    expr: `180 - ${a} - ${b}`,
  });
}

function circle(rand) {
  const radius = int(rand, 2, 9);
  const area = rand() < 0.5;
  const value = area ? Math.PI * radius * radius : 2 * Math.PI * radius;
  const rounded = Math.round(value * 10) / 10;
  return question({
    tier: 'medel', topic: 'geometry',
    prompt: area
      ? `En cirkel har radien ${radius} cm. Vilken area har den? Avrunda till en decimal.`
      : `En cirkel har radien ${radius} cm. Vilken omkrets har den? Avrunda till en decimal.`,
    value: rounded,
    unit: area ? 'cm²' : 'cm',
    mistakes: [
      { value: Math.round((area ? 2 * Math.PI * radius : Math.PI * radius * radius) * 10) / 10, why: area ? 'beräknade omkretsen i stället för arean.' : 'beräknade arean i stället för omkretsen.' },
      { value: Math.round((area ? Math.PI * radius : 2 * Math.PI * radius * radius) * 10) / 10, why: 'använde radien i stället för diametern, eller tvärtom.' },
    ],
    steps: area
      ? [`Area = π · r².`, `π · ${radius}² = π · ${radius * radius} ≈ ${mathFmt(rounded)} cm².`]
      : [`Omkrets = 2 · π · r.`, `2 · π · ${radius} ≈ ${mathFmt(rounded)} cm.`],
    expr: area ? `Math.round(Math.PI * ${radius} * ${radius} * 10) / 10` : `Math.round(2 * Math.PI * ${radius} * 10) / 10`,
  });
}

function boxVolume(rand) {
  const length = int(rand, 2, 7);
  const width = int(rand, 2, 6);
  const height = int(rand, 2, 5);
  const value = length * width * height;
  return question({
    tier: 'medel', topic: 'geometry',
    prompt: `En låda är ${length} cm lång, ${width} cm bred och ${height} cm hög. Vilken volym har den?`,
    value,
    unit: 'cm³',
    mistakes: [
      { value: 2 * (length + width + height), why: 'beräknade omkretsliknande summa i stället för volym.' },
      { value: length * width, why: 'beräknade bottenarean och glömde höjden.' },
    ],
    steps: [`Volym = längd · bredd · höjd.`, `${length} · ${width} · ${height} = ${value} cm³.`],
    expr: `${length} * ${width} * ${height}`,
  });
}

function pythagoras(rand) {
  const triple = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
  const scale = pick(rand, [1, 1, 2]);
  const [a, b, c] = triple.map((n) => n * scale);
  return question({
    tier: 'medel', topic: 'geometry',
    prompt: `En rätvinklig triangel har kateterna ${a} cm och ${b} cm. Hur lång är hypotenusan?`,
    value: c,
    unit: 'cm',
    mistakes: [
      { value: a + b, why: 'adderade kateterna rakt av.' },
      { value: Math.abs(b - a), why: 'subtraherade kateterna.' },
    ],
    steps: [`Pythagoras sats: a² + b² = c².`, `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}.`, `c = √${c * c} = ${c} cm.`],
    expr: `Math.sqrt(${a} * ${a} + ${b} * ${b})`,
  });
}

function coneVolume(rand) {
  const radius = int(rand, 2, 6);
  const height = int(rand, 3, 12);
  const value = Math.round((Math.PI * radius * radius * height) / 3 * 10) / 10;
  return question({
    tier: 'avancerad', topic: 'geometry',
    prompt: `En kon har radien ${radius} cm och höjden ${height} cm. Vilken volym har den? Avrunda till en decimal.`,
    value,
    unit: 'cm³',
    mistakes: [
      { value: Math.round(Math.PI * radius * radius * height * 10) / 10, why: 'glömde dividera med 3.' },
      { value: Math.round((Math.PI * radius * height) / 3 * 10) / 10, why: 'använde r i stället för r².' },
    ],
    steps: [`Volym = π · r² · h / 3.`, `π · ${radius}² · ${height} / 3 ≈ ${mathFmt(value)} cm³.`],
    expr: `Math.round(Math.PI * ${radius} * ${radius} * ${height} / 3 * 10) / 10`,
  });
}

function similarTriangles(rand) {
  const scale = pick(rand, [2, 3, 4]);
  const small = int(rand, 3, 8);
  const value = small * scale;
  return question({
    tier: 'avancerad', topic: 'geometry',
    prompt: `Två trianglar är likformiga. Den mindre har sidan ${small} cm och den större har motsvarande sida ${small * scale} cm. Hur lång är den större triangelns sida som motsvarar ${small + 2} cm i den mindre?`,
    value: (small + 2) * scale,
    unit: 'cm',
    mistakes: [
      { value: small + 2 + scale, why: 'adderade skalfaktorn i stället för att multiplicera.' },
      { value: small * scale, why: 'återanvände den kända sidan.' },
    ],
    steps: [`Skalfaktorn är ${small * scale} ÷ ${small} = ${scale}.`, `Motsvarande sida blir (${small} + 2) · ${scale} = ${(small + 2) * scale} cm.`],
    expr: `(${small} + 2) * ${scale}`,
  });
}

function sectorArea(rand) {
  const radius = int(rand, 3, 10);
  const angle = pick(rand, [30, 45, 60, 90, 120]);
  const value = Math.round((angle / 360) * Math.PI * radius * radius * 10) / 10;
  return question({
    tier: 'avancerad', topic: 'geometry',
    prompt: `En cirkelsektor har radien ${radius} cm och vinkeln ${angle}°. Vilken area har sektorn? Avrunda till en decimal.`,
    value,
    unit: 'cm²',
    mistakes: [
      { value: Math.round(Math.PI * radius * radius * 10) / 10, why: 'beräknade hela cirkelns area.' },
      { value: Math.round((angle / 180) * Math.PI * radius * 10) / 10, why: 'använde 180° i stället för 360°.' },
    ],
    steps: [`Sektorns andel av cirkeln är ${angle}/360.`, `Area = (${angle}/360) · π · ${radius}² ≈ ${mathFmt(value)} cm².`],
    expr: `Math.round((${angle} / 360) * Math.PI * ${radius} * ${radius} * 10) / 10`,
  });
}

// ------------------------------------------------------------------ statistik

function meanValue(rand) {
  const values = Array.from({ length: 5 }, () => int(rand, 2, 20));
  const sum = values.reduce((s, v) => s + v, 0);
  const value = sum / values.length;
  return question({
    tier: 'grund', topic: 'statistics',
    prompt: `Medelvärdet av talen ${values.join(', ')} är?`,
    value,
    mistakes: [
      { value: sum, why: 'angav summan i stället för medelvärdet.' },
      { value: Math.max(...values) - Math.min(...values), why: 'angav variationsbredden.' },
    ],
    steps: [`Summan är ${values.join(' + ')} = ${sum}.`, `Dela med antalet tal: ${sum} ÷ ${values.length} = ${mathFmt(value)}.`],
    expr: `(${values.join(' + ')}) / ${values.length}`,
  });
}

function rangeValue(rand) {
  const values = Array.from({ length: 6 }, () => int(rand, 1, 30));
  const value = Math.max(...values) - Math.min(...values);
  return question({
    tier: 'grund', topic: 'statistics',
    prompt: `Vilken variationsbredd har talen ${values.join(', ')}?`,
    value,
    mistakes: [
      { value: Math.max(...values), why: 'angav största värdet i stället för skillnaden.' },
      { value: Math.min(...values), why: 'angav minsta värdet.' },
    ],
    steps: [`Största värdet är ${Math.max(...values)} och minsta är ${Math.min(...values)}.`, `Variationsbredd = ${Math.max(...values)} − ${Math.min(...values)} = ${value}.`],
    expr: `Math.max(${values.join(', ')}) - Math.min(${values.join(', ')})`,
  });
}

function medianValue(rand) {
  const values = Array.from({ length: 5 }, () => int(rand, 1, 25)).sort((a, b) => a - b);
  const value = values[2];
  return question({
    tier: 'medel', topic: 'statistics',
    prompt: `Vilken median har talen ${values.join(', ')}?`,
    value,
    mistakes: [
      { value: values.reduce((s, v) => s + v, 0) / values.length, why: 'angav medelvärdet i stället för medianen.' },
      { value: values[3], why: 'valde fel mittenvärde.' },
    ],
    steps: [`Sortera talen: ${values.join(', ')}.`, `Medianen är det mittersta talet: ${value}.`],
    expr: `[${values.join(', ')}].sort((a, b) => a - b)[2]`,
  });
}

function weightedMean(rand) {
  const a = int(rand, 10, 15);
  const b = int(rand, 15, 20);
  const countA = int(rand, 2, 4);
  const countB = int(rand, 2, 4);
  const value = (a * countA + b * countB) / (countA + countB);
  return question({
    tier: 'medel', topic: 'statistics',
    prompt: `I en grupp har ${countA} elever ${a} poäng och ${countB} elever ${b} poäng. Vilket är gruppens medelvärde?`,
    value,
    mistakes: [
      { value: (a + b) / 2, why: 'tog medelvärdet av de två poängen utan hänsyn till antalet elever.' },
      { value: a * countA + b * countB, why: 'angav summan i stället för medelvärdet.' },
    ],
    steps: [`Summan av poängen är ${a * countA} + ${b * countB} = ${a * countA + b * countB}.`, `Antalet elever är ${countA + countB}.`, `Medelvärdet = ${a * countA + b * countB} ÷ ${countA + countB} = ${mathFmt(value)}.`],
    expr: `(${a} * ${countA} + ${b} * ${countB}) / (${countA} + ${countB})`,
  });
}

function standardDeviation(rand) {
  const mean = int(rand, 8, 15);
  const spread = pick(rand, [2, 3, 4]);
  const values = [mean - spread, mean, mean + spread];
  const value = Math.sqrt(spread * spread * 2 / 3);
  return question({
    tier: 'avancerad', topic: 'statistics',
    prompt: `Beräkna standardavvikelsen för talen ${values.join(', ')}. Avrunda till två decimaler.`,
    value: Math.round(value * 100) / 100,
    mistakes: [
      { value: Math.round(spread * 100) / 100, why: 'angav avvikelsen från medelvärdet, inte standardavvikelsen.' },
      { value: Math.round((spread * 2) * 100) / 100, why: 'angav variationsbredden.' },
    ],
    steps: [`Medelvärdet är ${mean}.`, `Kvadrerade avvikelser: ${spread}², 0², ${spread}² = ${spread * spread}, 0, ${spread * spread}.`, `Standardavvikelsen = √(${2 * spread * spread}/3) ≈ ${mathFmt(Math.round(value * 100) / 100)}.`],
    expr: `Math.round(Math.sqrt(${2 * spread * spread} / 3) * 100) / 100`,
  });
}

function newMean(rand) {
  const values = Array.from({ length: 4 }, () => int(rand, 4, 16));
  const sum = values.reduce((s, v) => s + v, 0);
  const added = int(rand, 2, 10);
  const value = (sum + added) / 5;
  return question({
    tier: 'avancerad', topic: 'statistics',
    prompt: `Fyra tal har summan ${sum}. Ett femte tal, ${added}, läggs till. Vilket blir det nya medelvärdet?`,
    value,
    mistakes: [
      { value: sum / 5, why: 'glömde lägga till det nya talet i summan.' },
      { value: (sum + added) / 4, why: 'behöll det gamla antalet tal.' },
    ],
    steps: [`Ny summa: ${sum} + ${added} = ${sum + added}.`, `Nytt antal tal: 5.`, `Nytt medelvärde: ${sum + added} ÷ 5 = ${mathFmt(value)}.`],
    expr: `(${sum} + ${added}) / 5`,
  });
}

// ------------------------------------------------------------------ sannolikhet

function diceProbability(rand) {
  const favorable = pick(rand, [2, 3, 4]);
  const value = favorable / 6;
  return question({
    tier: 'grund', topic: 'probability',
    prompt: `Du kastar en vanlig tärning. Hur stor är sannolikheten att få ${favorable === 2 ? 'ett jämnt tal' : favorable === 3 ? 'ett tal som är högst 3' : 'ett tal större än 2'}? Svara som decimaltal.`,
    value,
    mistakes: [
      { value: 1 / 6, why: 'räknade bara ett gynnsamt utfall.' },
      { value: favorable, why: 'angav antalet utfall i stället för sannolikheten.' },
    ],
    steps: [`Antalet gynnsamma utfall är ${favorable}.`, `Antalet möjliga utfall är 6.`, `Sannolikheten = ${favorable}/6 ≈ ${mathFmt(value)}.`],
    expr: `${favorable} / 6`,
  });
}

function marbleProbability(rand) {
  const red = int(rand, 2, 6);
  const blue = int(rand, 2, 6);
  const value = red / (red + blue);
  return question({
    tier: 'grund', topic: 'probability',
    prompt: `En påse har ${red} röda och ${blue} blå kulor. Hur stor är sannolikheten att dra en röd kula?`,
    value,
    mistakes: [
      { value: blue / (red + blue), why: 'angav sannolikheten för blå kula.' },
      { value: red / blue, why: 'dividerade med antalet blå i stället för totalt antal.' },
    ],
    steps: [`Gynnsamma utfall: ${red}.`, `Möjliga utfall: ${red} + ${blue} = ${red + blue}.`, `Sannolikheten = ${red}/${red + blue} ≈ ${mathFmt(value)}.`],
    expr: `${red} / (${red} + ${blue})`,
  });
}

function complementProbability(rand) {
  const percent = pick(rand, [20, 25, 30, 40, 60, 75]);
  const value = 100 - percent;
  return question({
    tier: 'medel', topic: 'probability',
    prompt: `Sannolikheten att det regnar en dag är ${percent} %. Hur stor är sannolikheten att det inte regnar?`,
    value,
    unit: '%',
    mistakes: [
      { value: percent, why: 'angav samma sannolikhet.' },
      { value: 100 + percent, why: 'adderade i stället för att subtrahera från 100.' },
    ],
    steps: [`Komplementhändelsen är att det inte regnar.`, `100 % − ${percent} % = ${value} %.`],
    expr: `100 - ${percent}`,
  });
}

function twoCoins(rand) {
  const coins = int(rand, 2, 3);
  const value = 1 / 2 ** coins;
  return question({
    tier: 'medel', topic: 'probability',
    prompt: `Du kastar ${coins} mynt. Hur stor är sannolikheten att alla visar krona?`,
    value,
    mistakes: [
      { value: 1 / 2, why: 'räknade bara ett mynt.' },
      { value: coins / 2, why: 'adderade sannolikheterna i stället för att multiplicera dem.' },
    ],
    steps: [`Varje mynt har sannolikheten 1/2 för krona.`, `Multiplicera: (1/2)^${coins} = 1/${2 ** coins}.`, `Det är ${mathFmt(value)}.`],
    expr: `1 / 2 ** ${coins}`,
  });
}

function withoutReplacement(rand) {
  const red = int(rand, 3, 6);
  const blue = int(rand, 2, 5);
  const value = (red / (red + blue)) * ((red - 1) / (red + blue - 1));
  return question({
    tier: 'avancerad', topic: 'probability',
    prompt: `En påse har ${red} röda och ${blue} blå kulor. Du drar två kulor utan att lägga tillbaka den första. Hur stor är sannolikheten att båda är röda?`,
    value: Math.round(value * 1000) / 1000,
    mistakes: [
      { value: Math.round((red / (red + blue)) ** 2 * 1000) / 1000, why: 'räknade som om kulan lades tillbaka.' },
      { value: Math.round((red / (red + blue)) * 2 * 1000) / 1000, why: 'adderade sannolikheterna i stället för att multiplicera.' },
    ],
    steps: [`Första kulan: ${red}/${red + blue}.`, `Andra kulan: ${red - 1}/${red + blue - 1}.`, `Multiplicera: ${mathFmt(Math.round(value * 1000) / 1000)}.`],
    expr: `(${red} / (${red} + ${blue})) * ((${red} - 1) / (${red} + ${blue} - 1))`,
  });
}

function combinations(rand) {
  const n = int(rand, 4, 7);
  const k = int(rand, 2, 3);
  const fact = (x) => (x <= 1 ? 1 : x * fact(x - 1));
  const value = fact(n) / (fact(k) * fact(n - k));
  return question({
    tier: 'avancerad', topic: 'probability',
    prompt: `Hur många olika grupper med ${k} personer kan man välja ur en grupp på ${n} personer?`,
    value,
    mistakes: [
      { value: n * k, why: 'multiplicerade antalet i stället för att kombinera.' },
      { value: fact(n) / fact(n - k), why: 'räknade permutationer där ordningen spelar roll.' },
    ],
    steps: [`Antalet kombinationer är C(${n}, ${k}) = ${n}! / (${k}! · ${n - k}!).`, `Beräkna: ${value} olika grupper.`],
    expr: `(${Array.from({ length: n }, (_, i) => i + 1).join(' * ')}) / ((${Array.from({ length: k }, (_, i) => i + 1).join(' * ')}) * (${Array.from({ length: n - k }, (_, i) => i + 1).join(' * ') || 1}))`,
  });
}

// ------------------------------------------------------------------ talföljder

function arithmeticNext(rand) {
  const start = int(rand, 1, 9);
  const step = int(rand, 2, 7);
  const value = start + 4 * step;
  return question({
    tier: 'grund', topic: 'sequences',
    prompt: `Vilket tal kommer härnäst? ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, …`,
    value,
    mistakes: [
      { value: start + 5 * step, why: 'hoppade över ett steg.' },
      { value: start + 3 * step + 1, why: 'antog att ökningen var 1.' },
    ],
    steps: [`Differensen är ${step}.`, `${start + 3 * step} + ${step} = ${value}.`],
    expr: `${start} + 4 * ${step}`,
  });
}

function geometricNext(rand) {
  const start = int(rand, 1, 4);
  const factor = int(rand, 2, 3);
  const value = start * factor ** 4;
  return question({
    tier: 'grund', topic: 'sequences',
    prompt: `Vilket tal kommer härnäst? ${start}, ${start * factor}, ${start * factor ** 2}, ${start * factor ** 3}, …`,
    value,
    mistakes: [
      { value: start * factor ** 3 + (start * factor ** 3 - start * factor ** 2), why: 'fortsatte med samma differens i stället för kvot.' },
      { value: start * factor ** 3 * factor ** 2, why: 'hoppade över ett steg.' },
    ],
    steps: [`Kvoten mellan talen är ${factor}.`, `${start * factor ** 3} · ${factor} = ${value}.`],
    expr: `${start} * ${factor} ** 4`,
  });
}

function arithmeticTerm(rand) {
  const start = int(rand, 2, 8);
  const step = int(rand, 2, 6);
  const n = int(rand, 8, 15);
  const value = start + (n - 1) * step;
  return question({
    tier: 'medel', topic: 'sequences',
    prompt: `En aritmetisk talföljd börjar med ${start} och ökar med ${step} varje steg. Vad är det ${n}:e talet?`,
    value,
    mistakes: [
      { value: start + n * step, why: 'räknade ett steg för mycket.' },
      { value: start + step, why: 'angav det andra talet.' },
    ],
    steps: [`Formeln är aₙ = a₁ + (n − 1) · d.`, `a_${n} = ${start} + (${n} − 1) · ${step} = ${value}.`],
    expr: `${start} + ${n - 1} * ${step}`,
  });
}

function geometricTerm(rand) {
  const start = int(rand, 1, 3);
  const factor = int(rand, 2, 3);
  const n = int(rand, 4, 6);
  const value = start * factor ** (n - 1);
  return question({
    tier: 'medel', topic: 'sequences',
    prompt: `En geometrisk talföljd börjar med ${start} och har kvoten ${factor}. Vad är det ${n}:e talet?`,
    value,
    mistakes: [
      { value: start * factor ** n, why: 'räknade ett steg för mycket.' },
      { value: start + (n - 1) * factor, why: 'behandlade följden som aritmetisk.' },
    ],
    steps: [`Formeln är aₙ = a₁ · k^(n − 1).`, `a_${n} = ${start} · ${factor}^${n - 1} = ${value}.`],
    expr: `${start} * ${factor} ** ${n - 1}`,
  });
}

function arithmeticSum(rand) {
  const start = int(rand, 1, 6);
  const step = int(rand, 2, 5);
  const n = int(rand, 6, 10);
  const value = (n * (2 * start + (n - 1) * step)) / 2;
  return question({
    tier: 'avancerad', topic: 'sequences',
    prompt: `Beräkna summan av de ${n} första talen i talföljden ${start}, ${start + step}, ${start + 2 * step}, …`,
    value,
    mistakes: [
      { value: n * start, why: 'antog att alla tal var lika stora som det första.' },
      { value: start + (n - 1) * step, why: 'angav det sista talet i stället för summan.' },
    ],
    steps: [`Sista talet är ${start} + (${n} − 1) · ${step} = ${start + (n - 1) * step}.`, `Summan = n · (a₁ + aₙ) / 2 = ${n} · (${start} + ${start + (n - 1) * step}) / 2 = ${value}.`],
    expr: `${n} * (${start} + ${start + (n - 1) * step}) / 2`,
  });
}

function geometricSum(rand) {
  const start = int(rand, 1, 3);
  const factor = pick(rand, [2, 3]);
  const n = int(rand, 4, 6);
  const value = (start * (factor ** n - 1)) / (factor - 1);
  return question({
    tier: 'avancerad', topic: 'sequences',
    prompt: `Beräkna summan av de ${n} första talen i den geometriska talföljden ${start}, ${start * factor}, ${start * factor ** 2}, …`,
    value,
    mistakes: [
      { value: start * factor ** n, why: 'angav nästa tal i stället för summan.' },
      { value: n * start * factor, why: 'multiplicerade antalet termer med en term.' },
    ],
    steps: [`Formeln är Sₙ = a₁ · (kⁿ − 1) / (k − 1).`, `S_${n} = ${start} · (${factor}^${n} − 1) / (${factor} − 1) = ${value}.`],
    expr: `${start} * (${factor} ** ${n} - 1) / (${factor} - 1)`,
  });
}

// ------------------------------------------------------------------ derivata och integral

function derivativeAtPoint(rand) {
  const a = int(rand, 2, 6);
  const n = int(rand, 2, 4);
  const x = int(rand, 1, 4);
  const value = a * n * x ** (n - 1);
  return question({
    tier: 'grund', topic: 'derivatives',
    prompt: `f(x) = ${a}x^${n}. Beräkna f'(${x}).`,
    value,
    mistakes: [
      { value: a * x ** n, why: 'beräknade funktionsvärdet i stället för derivatan.' },
      { value: a * n * x ** n, why: 'behöll exponenten i stället för att minska den.' },
    ],
    steps: [`Derivatan av x^${n} är ${n}x^${n - 1}.`, `f'(x) = ${a * n}x^${n - 1}.`, `f'(${x}) = ${a * n} · ${x}^${n - 1} = ${value}.`],
    expr: `${a} * ${n} * ${x} ** ${n - 1}`,
  });
}

function tangentSlope(rand) {
  const a = pick(rand, [1, 2, 3]);
  const b = pick(rand, [-4, -3, -2, 2, 3, 4]);
  const x = int(rand, 1, 4);
  const value = 2 * a * x + b;
  return question({
    tier: 'grund', topic: 'derivatives',
    prompt: `f(x) = ${coeff(a, 'x²')} ${b < 0 ? '−' : '+'} ${Math.abs(b)}x. Vilken lutning har tangenten i x = ${x}?`,
    value,
    mistakes: [
      { value: 2 * a * x, why: 'glömde derivatan av b-termen.' },
      { value: a * x * x + b * x, why: 'beräknade funktionsvärdet i stället för lutningen.' },
    ],
    steps: [`f'(x) = ${2 * a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}.`, `f'(${x}) = ${2 * a * x} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${value}.`],
    expr: `2 * ${a} * ${x} + (${b})`,
  });
}

function derivativeRules(rand) {
  const a = int(rand, 2, 5);
  const b = int(rand, 1, 6);
  const x = int(rand, 1, 3);
  const value = 3 * a * x ** 2 + 2 * b * x;
  return question({
    tier: 'medel', topic: 'derivatives',
    prompt: `f(x) = ${a}x³ + ${b}x². Beräkna f'(${x}).`,
    value,
    mistakes: [
      { value: a * x ** 3 + b * x ** 2, why: 'beräknade funktionsvärdet.' },
      { value: 3 * a * x ** 3 + 2 * b * x ** 2, why: 'behöll exponenterna.' },
    ],
    steps: [`Derivera term för term: f'(x) = ${3 * a}x² + ${2 * b}x.`, `Sätt in x = ${x}: ${3 * a} · ${x * x} + ${2 * b} · ${x} = ${value}.`],
    expr: `3 * ${a} * ${x} ** 2 + 2 * ${b} * ${x}`,
  });
}

function maxMin(rand) {
  const a = -int(rand, 1, 3);
  const xv = int(rand, 1, 5);
  const k = int(rand, 1, 9);
  const b = -2 * a * xv;
  const c = a * xv * xv + k;
  return question({
    tier: 'medel', topic: 'derivatives',
    prompt: `Funktionen f(x) = ${poly2(a, b, c)} har en maximipunkt. Vilket x-värde har den?`,
    value: xv,
    mistakes: [
      { value: -xv, why: 'bytte tecken.' },
      { value: k, why: 'angav funktionsvärdet i stället för x-värdet.' },
    ],
    steps: [`Sätt f'(x) = 0: ${2 * a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = 0.`, `x = ${xv}.`],
    expr: `-(${b}) / (2 * ${a})`,
  });
}

function definiteIntegral(rand) {
  const a = int(rand, 1, 3);
  const n = int(rand, 1, 2);
  const upper = int(rand, 2, 4);
  const value = (a * upper ** (n + 1)) / (n + 1);
  return question({
    tier: 'avancerad', topic: 'integrals',
    prompt: `Beräkna ∫₀^${upper} ${integrand(a, n)} dx.`,
    value,
    mistakes: [
      { value: a * upper ** n, why: 'integrerade inte upp exponenten.' },
      { value: (a * upper ** n) / n, why: 'glömde öka exponenten med 1.' },
    ],
    steps: [`Primitiv funktion: ${a}/${n + 1} · x^${n + 1}.`, `Sätt in gränserna: ${a}/${n + 1} · ${upper}^${n + 1} = ${mathFmt(value)}.`],
    expr: `(${a} * ${upper} ** ${n + 1}) / (${n + 1})`,
  });
}

function doublingTime(rand) {
  const k = pick(rand, [0.05, 0.1, 0.2]);
  const value = Math.round((Math.log(2) / k) * 100) / 100;
  return question({
    tier: 'medel', topic: 'differential',
    prompt: `En storhet följer y' = ${mathFmt(k)}y. Hur lång tid tar det innan storheten har fördubblats? Avrunda till två decimaler.`,
    value,
    mistakes: [
      { value: Math.round((1 / k) * 100) / 100, why: 'använde 1/k i stället för ln 2/k.' },
      { value: Math.round((Math.log(10) / k) * 100) / 100, why: 'räknade tiden till tiofaldig ökning.' },
    ],
    steps: [`Lösningen är y = y₀ · e^(kt).`, `Fördubbling: e^(kt) = 2, alltså t = ln 2 / k.`, `t = ln 2 / ${mathFmt(k)} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((Math.log(2) / ${k}) * 100) / 100`,
  });
}

function halfLife(rand) {
  const k = pick(rand, [0.05, 0.1, 0.2]);
  const value = Math.round((Math.log(2) / k) * 100) / 100;
  return question({
    tier: 'avancerad', topic: 'differential',
    prompt: `En mängd avtar enligt y' = −${mathFmt(k)}y. Hur lång är halveringstiden? Avrunda till två decimaler.`,
    value,
    mistakes: [
      { value: Math.round((1 / k) * 100) / 100, why: 'använde 1/k i stället för ln 2/k.' },
      { value: Math.round((Math.log(10) / k) * 100) / 100, why: 'räknade tiden till en tiondel.' },
    ],
    steps: [`Lösningen är y = y₀ · e^(−kt).`, `Halvering: e^(−kt) = 1/2, alltså t = ln 2 / k.`, `t = ln 2 / ${mathFmt(k)} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((Math.log(2) / ${k}) * 100) / 100`,
  });
}

function areaUnderCurve(rand) {
  const a = int(rand, 1, 2);
  const b = int(rand, 1, 4);
  const upper = pick(rand, [2, 3]);
  const value = (a * upper ** 3) / 3 + (b * upper ** 2) / 2;
  return question({
    tier: 'avancerad', topic: 'integrals',
    prompt: `Beräkna arean under grafen till f(x) = ${coeff(a, 'x²')} + ${coeff(b)} mellan x = 0 och x = ${upper}.`,
    value,
    mistakes: [
      { value: a * upper ** 2 + b * upper, why: 'beräknade funktionsvärdet i övre gränsen.' },
      { value: (a * upper ** 3) / 3 + b * upper, why: 'integrerade b-termen fel.' },
    ],
    steps: [`Primitiv funktion: ${a}x³/3 + ${b}x²/2.`, `Area = ${a}·${upper}³/3 + ${b}·${upper}²/2 = ${mathFmt(value)}.`],
    expr: `${a} * ${upper} ** 3 / 3 + ${b} * ${upper} ** 2 / 2`,
  });
}

function chainDerivative(rand) {
  const a = int(rand, 2, 4);
  const b = int(rand, 1, 5);
  const n = int(rand, 2, 3);
  const x = int(rand, 1, 3);
  const value = n * a * (a * x + b) ** (n - 1);
  return question({
    tier: 'avancerad', topic: 'derivatives',
    prompt: `f(x) = (${a}x + ${b})^${n}. Beräkna f'(${x}).`,
    value,
    mistakes: [
      { value: (a * x + b) ** n, why: 'beräknade funktionsvärdet i stället för derivatan.' },
      { value: n * (a * x + b) ** (n - 1), why: 'glömde den inre derivatan ${a}.' },
    ],
    steps: [`Yttre derivatan: ${n}(${a}x + ${b})^${n - 1}.`, `Inre derivatan är ${a}.`, `f'(${x}) = ${n} · ${a} · (${a * x + b})^${n - 1} = ${value}.`],
    expr: `${n} * ${a} * (${a} * ${x} + ${b}) ** ${n - 1}`,
  });
}

function averageRate(rand) {
  const a = int(rand, 1, 3);
  const b = int(rand, -4, 4);
  const x1 = int(rand, 0, 2);
  const x2 = x1 + int(rand, 2, 4);
  const f = (x) => a * x * x + b * x;
  const value = (f(x2) - f(x1)) / (x2 - x1);
  return question({
    tier: 'avancerad', topic: 'derivatives',
    prompt: `f(x) = ${a}x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x. Beräkna den genomsnittliga förändringshastigheten mellan x = ${x1} och x = ${x2}.`,
    value,
    mistakes: [
      { value: f(x2) - f(x1), why: 'angav funktionsskillnaden men dividerade inte med intervallängden.' },
      { value: (f(x2) + f(x1)) / 2, why: 'tog medelvärdet av funktionsvärdena.' },
    ],
    steps: [`f(${x1}) = ${f(x1)} och f(${x2}) = ${f(x2)}.`, `Förändringen är ${f(x2) - f(x1)} på ${x2 - x1} steg.`, `Genomsnittlig förändringshastighet = ${mathFmt(value)}.`],
    expr: `(${a} * ${x2} * ${x2} + ${b} * ${x2} - (${a} * ${x1} * ${x1} + ${b} * ${x1})) / (${x2} - ${x1})`,
  });
}

function integralLinear(rand) {
  const a = int(rand, 2, 9);
  const upper = int(rand, 2, 6);
  const value = (a * upper * upper) / 2;
  return question({
    tier: 'grund', topic: 'integrals',
    prompt: `Beräkna ∫₀^${upper} ${a}x dx.`,
    value,
    mistakes: [
      { value: a * upper, why: 'integrerade inte upp exponenten.' },
      { value: (a * upper * upper) / 3, why: 'delade med 3 i stället för 2.' },
    ],
    steps: [`Primitiv funktion till ${a}x är ${a}x²/2.`, `Sätt in gränserna: ${a} · ${upper}²/2 = ${mathFmt(value)}.`],
    expr: `${a} * ${upper} * ${upper} / 2`,
  });
}

function trigSmallest(rand) {
  const spec = pick(rand, [
    { text: '1/2', angle: 30 },
    { text: '√2/2', angle: 45 },
    { text: '√3/2', angle: 60 },
  ]);
  return question({
    tier: 'grund', topic: 'trigequations',
    prompt: `Lös ekvationen sin x = ${spec.text} i intervallet 0° ≤ x ≤ 90°. Ange x i grader.`,
    value: spec.angle,
    unit: '°',
    mistakes: [
      { value: 90 - spec.angle, why: 'angav den komplementära vinkeln.' },
      { value: 180 - spec.angle, why: 'angav lösningen i andra kvadranten.' },
    ],
    steps: [`sin ${spec.angle}° = ${spec.text}.`, `I intervallet 0°–90° finns bara en lösning: x = ${spec.angle}°.`],
    expr: `Math.round(Math.asin(${spec.angle === 30 ? 0.5 : spec.angle === 45 ? Math.SQRT1_2 : Math.sqrt(3) / 2}) * 180 / Math.PI)`,
  });
}

function trigSecondSolution(rand) {
  return question({
    tier: 'avancerad', topic: 'trigequations',
    prompt: 'Ekvationen sin x = 1/2 har en lösning x = 30° i intervallet 0° ≤ x ≤ 360°. Vilken är den andra lösningen?',
    value: 150,
    unit: '°',
    mistakes: [
      { value: 330, why: 'räknade i fjärde kvadranten där sinus är negativt.' },
      { value: 120, why: 'använde cosinus samband i stället för sinus.' },
    ],
    steps: [`Sinus är positivt i första och andra kvadranten.`, `Andra lösningen: 180° − 30° = 150°.`],
    expr: '180 - 30',
  });
}

function trigEquation(rand) {
  const sin = pick(rand, [0.5, 0.707, 0.866]);
  const angle = sin === 0.5 ? 30 : sin < 0.8 ? 45 : 60;
  const count = 2;
  return question({
    tier: 'avancerad', topic: 'trigonometry',
    prompt: `Ekvationen sin x = ${mathFmt(sin)} har lösningar i intervallet 0° ≤ x ≤ 360°. Hur många lösningar finns det?`,
    value: count,
    mistakes: [
      { value: 1, why: 'tog bara den första lösningen och glömde den i andra kvadranten.' },
      { value: 4, why: 'räknade med lösningar utanför intervallet.' },
    ],
    steps: [`En lösning är x = ${angle}°.`, `Sinus är positivt även i andra kvadranten: x = 180° − ${angle}° = ${180 - angle}°.`, `Det finns ${count} lösningar i intervallet.`],
    expr: '2',
  });
}

function differentialEquation(rand) {
  const start = pick(rand, [100, 200, 500]);
  const k = pick(rand, [0.1, 0.2, 0.5]);
  const t = pick(rand, [2, 5, 10]);
  const value = Math.round(start * Math.exp(k * t) * 100) / 100;
  return question({
    tier: 'avancerad', topic: 'differential',
    prompt: `Lösningen till y' = ${mathFmt(k)}y är y(0) = ${start}. Vad är y(${t})? Avrunda till två decimaler.`,
    value,
    mistakes: [
      { value: Math.round(start * (1 + k * t) * 100) / 100, why: 'använde linjär tillväxt i stället för exponentiell.' },
      { value: Math.round(start * Math.exp(k) * 100) / 100, why: `satte t = 1 i stället för ${t}.` },
    ],
    steps: [`Lösningen är y(t) = y(0) · e^(kt).`, `y(${t}) = ${start} · e^(${mathFmt(k)} · ${t}) ≈ ${mathFmt(value)}.`],
    expr: `Math.round(${start} * Math.exp(${k} * ${t}) * 100) / 100`,
  });
}

// ------------------------------------------------------------------ trigonometri

function sinRatio(rand) {
  const triple = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  const [a, b, c] = triple;
  const value = Math.round((a / c) * 100) / 100;
  return question({
    tier: 'grund', topic: 'trigonometry',
    prompt: `I en rätvinklig triangel är motstående katet ${a} cm och hypotenusan ${c} cm. Vad är sinus för vinkeln? Avrunda till två decimaler.`,
    value,
    mistakes: [
      { value: Math.round((b / c) * 100) / 100, why: 'använde närliggande katet, vilket ger cosinus.' },
      { value: Math.round((a / b) * 100) / 100, why: 'använde närliggande katet i nämnaren, vilket ger tangens.' },
    ],
    steps: [`sin v = motstående / hypotenusa.`, `sin v = ${a}/${c} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((${a} / ${c}) * 100) / 100`,
  });
}

function specialAngles(rand) {
  const kind = pick(rand, [['sin', 30, 0.5], ['cos', 60, 0.5], ['sin', 90, 1], ['cos', 0, 1], ['tan', 45, 1]]);
  const [fn, angle, value] = kind;
  return question({
    tier: 'grund', topic: 'trigonometry',
    prompt: `Vad är ${fn} ${angle}°?`,
    value,
    mistakes: [
      { value: Math.round((1 / value) * 100) / 100 === value ? 0.5 : Math.round((1 / value) * 100) / 100, why: 'använde fel trigonometriskt förhållande.' },
      { value: 0, why: 'antog att värdet är noll.' },
    ],
    steps: [`Exakt värde: ${fn} ${angle}° = ${mathFmt(value)}.`, `Värdet följer av den rätvinkliga triangeln med vinklarna 30°, 60° och 90°.`],
    expr: `${fn === 'sin' ? 'Math.sin' : fn === 'cos' ? 'Math.cos' : 'Math.tan'}(${angle} * Math.PI / 180)`,
  });
}

function findSide(rand) {
  const angle = pick(rand, [30, 45, 60]);
  const hyp = pick(rand, [10, 12, 16, 20]);
  const sin = angle === 30 ? 0.5 : angle === 45 ? Math.SQRT1_2 : Math.sqrt(3) / 2;
  const value = Math.round(hyp * sin * 100) / 100;
  return question({
    tier: 'medel', topic: 'trigonometry',
    prompt: `I en rätvinklig triangel är hypotenusan ${hyp} cm och en vinkel ${angle}°. Hur lång är motstående katet? Avrunda till två decimaler.`,
    value,
    unit: 'cm',
    mistakes: [
      { value: Math.round(hyp * Math.cos((angle * Math.PI) / 180) * 100) / 100, why: 'använde cosinus och fick närliggande katet.' },
      { value: Math.round((hyp / 2) * 100) / 100, why: 'antog att kateten alltid är halva hypotenusan.' },
    ],
    steps: [`sin ${angle}° = motstående / hypotenusa.`, `Motstående = ${hyp} · sin ${angle}° ≈ ${mathFmt(value)} cm.`],
    expr: `Math.round(${hyp} * ${sin} * 100) / 100`,
  });
}

function findAngle(rand) {
  const pairs = [[0.5, 30], [Math.SQRT1_2, 45], [Math.sqrt(3) / 2, 60]];
  const [ratio, angle] = pick(rand, pairs);
  return question({
    tier: 'medel', topic: 'trigonometry',
    prompt: `I en rätvinklig triangel är sin v = ${mathFmt(ratio)}. Hur stor är vinkeln i grader?`,
    value: angle,
    unit: '°',
    mistakes: [
      { value: 90 - angle, why: 'angav den andra spetsiga vinkeln.' },
      { value: Math.round(ratio * 100), why: 'angav förhållandet i procent i stället för vinkeln.' },
    ],
    steps: [`sin v = ${mathFmt(ratio)}.`, `Vinkeln vars sinus är ${mathFmt(ratio)} är ${angle}°.`],
    expr: `Math.round(Math.asin(${ratio}) * 180 / Math.PI)`,
  });
}

function lawOfCosines(rand) {
  const a = int(rand, 5, 9);
  const b = int(rand, 5, 9);
  const angle = 60;
  const value = Math.round(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(Math.PI / 3)) * 100) / 100;
  return question({
    tier: 'avancerad', topic: 'trigonometry',
    prompt: `I en triangel är två sidor ${a} cm och ${b} cm och vinkeln mellan dem 60°. Hur lång är den tredje sidan? Avrunda till två decimaler.`,
    value,
    unit: 'cm',
    mistakes: [
      { value: a + b, why: 'adderade sidorna utan att använda cosinussatsen.' },
      { value: Math.round(Math.sqrt(a * a + b * b) * 100) / 100, why: 'använde Pythagoras sats trots att vinkeln inte är 90°.' },
    ],
    steps: [`Cosinussatsen: c² = a² + b² − 2ab · cos C.`, `c² = ${a * a} + ${b * b} − 2 · ${a} · ${b} · 0,5 = ${Math.round(a * a + b * b - a * b)}.`, `c ≈ ${mathFmt(value)} cm.`],
    expr: `Math.round(Math.sqrt(${a} * ${a} + ${b} * ${b} - 2 * ${a} * ${b} * Math.cos(Math.PI / 3)) * 100) / 100`,
  });
}

function triangleAreaTrig(rand) {
  const a = int(rand, 4, 10);
  const b = int(rand, 4, 10);
  const value = Math.round(0.5 * a * b * Math.sin(Math.PI / 2) * 100) / 100;
  return question({
    tier: 'avancerad', topic: 'trigonometry',
    prompt: `En triangel har sidorna ${a} cm och ${b} cm med 90° mellan sig. Vilken area har triangeln?`,
    value,
    unit: 'cm²',
    mistakes: [
      { value: a * b, why: 'glömde faktorn 1/2 i areasatsen.' },
      { value: Math.round((a + b) * 100) / 100, why: 'adderade sidorna i stället för att multiplicera.' },
    ],
    steps: [`Areasatsen: Area = (a · b · sin C) / 2.`, `Area = (${a} · ${b} · sin 90°) / 2 = ${mathFmt(value)} cm².`],
    expr: `(${a} * ${b} * Math.sin(Math.PI / 2)) / 2`,
  });
}

// ------------------------------------------------------------------ komplexa tal

function complexModulus(rand) {
  const triple = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  const [a, b, c] = triple;
  return question({
    tier: 'grund', topic: 'complex',
    prompt: `Beräkna |${a} + ${b}i|.`,
    value: c,
    mistakes: [
      { value: a + b, why: 'adderade real- och imaginärdel.' },
      { value: Math.abs(a - b), why: 'subtraherade delarna.' },
    ],
    steps: [`|a + bi| = √(a² + b²).`, `√(${a * a} + ${b * b}) = √${c * c} = ${c}.`],
    expr: `Math.sqrt(${a} * ${a} + ${b} * ${b})`,
  });
}

function complexAdd(rand) {
  const a = int(rand, 1, 6);
  const b = int(rand, 1, 6);
  const c = int(rand, 1, 6);
  const d = int(rand, 1, 6);
  const value = b + d;
  return question({
    tier: 'grund', topic: 'complex',
    prompt: `Beräkna (${a} + ${b}i) + (${c} + ${d}i). Vad är imaginärdelen i summan?`,
    value,
    mistakes: [
      { value: b, why: 'angav bara första imaginärdelen.' },
      { value: a + c, why: 'angav realdelen i stället för imaginärdelen.' },
    ],
    steps: [`Real- och imaginärdelar adderas var för sig.`, `Imaginärdelen: ${b} + ${d} = ${value}.`],
    expr: `${b} + ${d}`,
  });
}

function complexProductReal(rand) {
  const a = int(rand, 1, 5);
  const b = int(rand, 1, 5);
  const c = int(rand, 1, 5);
  const d = int(rand, 1, 5);
  const value = a * c - b * d;
  return question({
    tier: 'medel', topic: 'complex',
    prompt: `Beräkna (${a} + ${b}i)(${c} + ${d}i). Vad är realdelen i produkten?`,
    value,
    mistakes: [
      { value: a * c, why: 'multiplicerade bara realdelarna.' },
      { value: a * c + b * d, why: 'adderade i stället för att subtrahera i²-termen.' },
    ],
    steps: [`Multiplicera: ac + adi + bci + bdi².`, `Eftersom i² = −1 blir realdelen ac − bd = ${a * c} − ${b * d} = ${value}.`],
    expr: `${a} * ${c} - ${b} * ${d}`,
  });
}

function complexConjugate(rand) {
  const a = int(rand, 2, 7);
  const b = int(rand, 2, 7);
  const value = a * a + b * b;
  return question({
    tier: 'medel', topic: 'complex',
    prompt: `Beräkna (${a} + ${b}i)(${a} − ${b}i).`,
    value,
    mistakes: [
      { value: a * a - b * b, why: 'behandlade produkten som en vanlig kvadrering utan i² = −1.' },
      { value: 2 * a * b, why: 'angav imaginärdelen.' },
    ],
    steps: [`Konjugatregeln: (a + bi)(a − bi) = a² + b².`, `${a}² + ${b}² = ${a * a} + ${b * b} = ${value}.`],
    expr: `${a} * ${a} + ${b} * ${b}`,
  });
}

function complexPower(rand) {
  const exponent = int(rand, 3, 8);
  const cycle = [1, 'i', -1, '-i'];
  const valueMap = { 1: 1, i: 0, '-1': -1, '-i': 0 };
  const label = cycle[exponent % 4];
  const real = valueMap[String(label)];
  return question({
    tier: 'avancerad', topic: 'complex',
    prompt: `Beräkna realdelen av i^${exponent}.`,
    value: real,
    mistakes: [
      { value: exponent % 2 === 0 ? 1 : 0, why: 'antog att i^n alltid är 1 eller 0.' },
      { value: -real, why: 'bytte tecken.' },
    ],
    steps: [`Potensterna upprepas i cykeln i, −1, −i, 1.`, `i^${exponent} = ${label}, alltså är realdelen ${real}.`],
    expr: `Math.round(Math.cos(${exponent} * Math.PI / 2))`,
  });
}

function complexDivisionModulus(rand) {
  const pairs = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
  const [a1, b1, r1] = pick(rand, pairs);
  const [a2, b2, r2] = pick(rand, pairs);
  const value = Math.round((r1 / r2) * 100) / 100;
  return question({
    tier: 'avancerad', topic: 'complex',
    prompt: `Beräkna |(${a1} + ${b1}i) / (${a2} + ${b2}i)|. Avrunda till två decimaler.`,
    value,
    mistakes: [
      { value: Math.round((r2 / r1) * 100) / 100, why: 'inverterade kvoten.' },
      { value: Math.round(((a1 + b1) / (a2 + b2)) * 100) / 100, why: 'dividerade real- och imaginärdelar rakt av.' },
    ],
    steps: [`Kvotens absolutbelopp är kvoten av absolutbeloppen.`, `|z₁| = ${r1} och |z₂| = ${r2}.`, `|z₁/z₂| = ${r1}/${r2} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((${r1} / ${r2}) * 100) / 100`,
  });
}

// ------------------------------------------------------------------ lågstadiet

// Åk 1–3 har egna uppgifter som bara kräver räkning på lågstadienivå. Nivå 1 är
// ett räknesätt, nivå 2 är en vardagssituation och nivå 3 kräver två steg.

function lowCountAdd(rand) {
  const a = int(rand, 1, 8);
  const b = int(rand, 1, 10 - a);
  const value = a + b;
  return question({
    tier: 'grund', topic: 'number', prompt: `${a} + ${b} = ?`, value,
    mistakes: [{ value: value + 1, why: 'räknade ett steg för långt.' }, { value: value - 1, why: 'tappade bort ett.' }],
    steps: [`Börja på ${a} och räkna ${b} steg framåt.`, `${a} + ${b} = ${value}.`],
    expr: `${a} + ${b}`,
  });
}

function lowDoubles(rand) {
  const n = int(rand, 2, 9);
  const value = n * 2;
  return question({
    tier: 'medel', topic: 'number', prompt: `Vad är dubbelt så mycket som ${n}?`, value,
    mistakes: [{ value: n + 1, why: 'adderade 1 i stället för att dubbla.' }, { value: n, why: 'behöll samma tal.' }],
    steps: [`Dubbelt betyder två gånger talet.`, `${n} + ${n} = ${value}.`],
    expr: `${n} * 2`,
  });
}

function lowHalves(rand) {
  const value = int(rand, 2, 9);
  const total = value * 2;
  return question({
    tier: 'medel', topic: 'number', prompt: `Hälften av ${total} är?`, value,
    mistakes: [{ value: total, why: 'angav hela talet.' }, { value: total - 2, why: 'subtraherade 2 i stället för att halvera.' }],
    steps: [`Hälften betyder att dela i två lika stora delar.`, `${total} ÷ 2 = ${value}.`],
    expr: `${total} / 2`,
  });
}

function lowMissing(rand) {
  const a = int(rand, 2, 8);
  const b = int(rand, 2, 9);
  const value = b;
  return question({
    tier: 'grund', topic: 'algebra', prompt: `Vilket tal saknas? ${a} + ? = ${a + b}`, value,
    mistakes: [{ value: a + b, why: 'angav summan.' }, { value: a, why: 'angav det kända talet.' }],
    steps: [`Summan är ${a + b}.`, `Dra bort ${a}: ${a + b} − ${a} = ${b}.`],
    expr: `(${a + b}) - ${a}`,
  });
}

function lowSubtractMissing(rand) {
  const a = int(rand, 5, 12);
  const b = int(rand, 1, 4);
  const value = b;
  return question({
    tier: 'medel', topic: 'algebra', prompt: `Vilket tal ska stå i stället för frågetecknet? ${a} − ${a - b} = ?`, value,
    mistakes: [{ value: a + (a - b), why: 'adderade i stället för att subtrahera.' }, { value: a, why: 'angav utgångstalet.' }],
    steps: [`Subtrahera: ${a} − ${a - b}.`, `Svaret är ${b}.`],
    expr: `${a} - (${a - b})`,
  });
}

function lowGroups(rand) {
  const groups = int(rand, 2, 4);
  const each = int(rand, 2, 5);
  const value = groups * each;
  return question({
    tier: 'avancerad', topic: 'number', prompt: `Du har ${groups} påsar med ${each} kolor i varje. Hur många kolor har du?`, value,
    mistakes: [{ value: groups + each, why: 'adderade antalet påsar och kolor.' }, { value: value - each, why: 'glömde en påse.' }],
    steps: [`Varje påse har ${each} kolor.`, `${groups} · ${each} = ${value} kolor.`],
    expr: `${groups} * ${each}`,
  });
}

function lowMoney(rand) {
  const price = int(rand, 5, 15);
  const paid = 20;
  const value = paid - price;
  return question({
    tier: 'avancerad', topic: 'number', prompt: `Du handlar för ${price} kr och betalar med 20 kr. Hur mycket får du tillbaka?`, value,
    unit: 'kr',
    mistakes: [{ value: paid + price, why: 'adderade i stället för att subtrahera.' }, { value: price, why: 'angav priset.' }],
    steps: [`Du betalar 20 kr.`, `20 − ${price} = ${value} kr tillbaka.`],
    expr: `${paid} - ${price}`,
  });
}

function lowClock(rand) {
  const hour = int(rand, 8, 17);
  const minutes = pick(rand, [30, 60]);
  const total = hour * 60 + minutes;
  const value = Math.floor(total / 60) + (total % 60) / 60;
  return question({
    tier: 'avancerad', topic: 'number', prompt: `Klockan är ${hour}.00. Vad är klockan om ${minutes} minuter? Svara i timmar efter midnatt (t.ex. 9,5 för halv tio).`, value,
    mistakes: [{ value: hour + 1, why: 'rundade av till hel timme.' }, { value: hour, why: 'glömde minuterna.' }],
    steps: [`${minutes} minuter är ${minutes / 60} timme.`, `${hour} + ${minutes / 60} = ${mathFmt(value)}.`],
    expr: `Math.floor((${hour} * 60 + ${minutes}) / 60) + ((${hour} * 60 + ${minutes}) % 60) / 60`,
  });
}

function lowStep(rand) {
  const start = int(rand, 1, 5);
  const step = int(rand, 2, 5);
  const value = start + 3 * step;
  return question({
    tier: 'grund', topic: 'sequences', prompt: `Vilket tal kommer härnäst? ${start}, ${start + step}, ${start + 2 * step}, …`, value,
    mistakes: [{ value: start + 4 * step, why: 'hoppade över ett steg.' }, { value: start + 2 * step + 1, why: 'antog att ökningen var 1.' }],
    steps: [`Talen ökar med ${step}.`, `${start + 2 * step} + ${step} = ${value}.`],
    expr: `${start} + 3 * ${step}`,
  });
}

function lowStepBig(rand) {
  const start = int(rand, 5, 15);
  const step = int(rand, 10, 25);
  const value = start + 3 * step;
  return question({
    tier: 'medel', topic: 'sequences', prompt: `Talföljden börjar ${start}, ${start + step}, ${start + 2 * step}. Vilket tal kommer sedan?`, value,
    mistakes: [{ value: start + 3 * step, why: 'hoppade över ett steg.' }, { value: start + step, why: 'upprepade föregående tal.' }],
    steps: [`Ökningen är ${step}.`, `${start + 2 * step} + ${step} = ${value}.`],
    expr: `${start} + 2 * ${step} + ${step}`,
  });
}

function lowMode(rand) {
  const repeated = int(rand, 2, 5);
  const values = [repeated, repeated, repeated, int(rand, 6, 9)];
  return question({
    tier: 'grund', topic: 'statistics', prompt: `Vilket tal förekommer flest gånger i listan ${values.join(', ')}?`, value: repeated,
    mistakes: [{ value: Math.max(...values), why: 'angav det största talet i stället för det vanligaste.' }, { value: Math.min(...values), why: 'angav det minsta talet.' }],
    steps: [`Räkna hur många gånger varje tal finns.`, `${repeated} finns ${values.filter((v) => v === repeated).length} gånger, alltså är typvärdet ${repeated}.`],
    expr: `Number([${values.map((v) => `[${v}, ${values.filter((x) => x === v).length}]`).join(', ')}].sort((a, b) => b[1] - a[1])[0][0])`,
  });
}

function lowTableTotal(rand) {
  const a = int(rand, 3, 9);
  const b = int(rand, 2, 8);
  const c = int(rand, 2, 7);
  const value = a + b + c;
  return question({
    tier: 'medel', topic: 'statistics', prompt: `En tabell visar ${a}, ${b} och ${c}. Hur många är det tillsammans?`, value,
    mistakes: [{ value: Math.max(a, b, c) - Math.min(a, b, c), why: 'angav skillnaden i stället för summan.' }, { value: a + b, why: 'glömde sista talet.' }],
    steps: [`Summera talen: ${a} + ${b} + ${c}.`, `Summan är ${value}.`],
    expr: `${a} + ${b} + ${c}`,
  });
}

function lowRange(rand) {
  const values = Array.from({ length: 4 }, () => int(rand, 1, 20));
  const value = Math.max(...values) - Math.min(...values);
  return question({
    tier: 'avancerad', topic: 'statistics', prompt: `Vilken skillnad är det mellan största och minsta talet i listan ${values.join(', ')}?`, value,
    mistakes: [{ value: Math.max(...values), why: 'angav största talet.' }, { value: Math.min(...values), why: 'angav minsta talet.' }],
    steps: [`Största talet är ${Math.max(...values)} och minsta är ${Math.min(...values)}.`, `Skillnaden: ${Math.max(...values)} − ${Math.min(...values)} = ${value}.`],
    expr: `Math.max(${values.join(', ')}) - Math.min(${values.join(', ')})`,
  });
}

function lowChance(rand) {
  const variant = pick(rand, ['jamna', 'udda', 'storre4', 'mindre3', 'minst5', 'hogst2', 'mellan2och5', 'sex']);
  const spec = {
    jamna: { text: 'ett jämnt tal', value: 3, list: '2, 4 och 6' },
    udda: { text: 'ett udda tal', value: 3, list: '1, 3 och 5' },
    storre4: { text: 'ett tal som är större än 4', value: 2, list: '5 och 6' },
    mindre3: { text: 'ett tal som är mindre än 3', value: 2, list: '1 och 2' },
    minst5: { text: 'ett tal som är minst 5', value: 2, list: '5 och 6' },
    hogst2: { text: 'ett tal som är högst 2', value: 2, list: '1 och 2' },
    mellan2och5: { text: 'ett tal mellan 2 och 5', value: 4, list: '2, 3, 4 och 5' },
    sex: { text: 'en sexa', value: 1, list: '6' },
  }[variant];
  return question({
    tier: 'grund', topic: 'probability', prompt: `En tärning har 6 sidor. Hur många av sidorna visar ${spec.text}?`, value: spec.value,
    mistakes: [{ value: 6, why: 'räknade alla sidor.' }, { value: spec.value - 1, why: 'missade ett av utfallen.' }],
    steps: [`Utfallen är ${spec.list}.`, `Det är ${spec.value} sidor.`],
    expr: String(spec.value),
  });
}

function lowSpinner(rand) {
  const sections = pick(rand, [4, 5, 8, 10]);
  const red = int(rand, 1, sections - 1);
  const value = red / sections;
  return question({
    tier: 'avancerad', topic: 'probability', prompt: `En snurra har ${sections} lika stora fält och ${red} av dem är röda. Hur stor är sannolikheten att snurran stannar på rött? Svara som decimaltal.`, value,
    mistakes: [{ value: sections / red, why: 'bytte plats på gynnsamma och möjliga utfall.' }, { value: red, why: 'angav antalet röda fält.' }],
    steps: [`Gynnsamma utfall: ${red}.`, `Möjliga utfall: ${sections}.`, `Sannolikheten = ${red}/${sections} = ${mathFmt(value)}.`],
    expr: `${red} / ${sections}`,
  });
}

function lowCoin(rand) {
  const coins = pick(rand, [2, 3]);
  const value = 1 / 2 ** coins;
  return question({
    tier: 'avancerad', topic: 'probability', prompt: `Du kastar ${coins} mynt. Hur stor är sannolikheten att alla visar krona? Svara som decimaltal.`, value,
    mistakes: [{ value: 0.5, why: 'räknade bara ett mynt.' }, { value: coins * 0.5, why: 'adderade sannolikheterna.' }],
    steps: [`Varje mynt har sannolikheten 0,5 för krona.`, `Multiplicera: 0,5 · 0,5${coins === 3 ? ' · 0,5' : ''} = ${mathFmt(value)}.`],
    expr: `1 / 2 ** ${coins}`,
  });
}

function lowChanceBigger(rand) {
  const spec = pick(rand, [
    { text: 'ett tal mellan 2 och 5', value: 4, list: '2, 3, 4 och 5' },
    { text: 'ett tal som är minst 4', value: 3, list: '4, 5 och 6' },
    { text: 'ett tal som är högst 3', value: 3, list: '1, 2 och 3' },
  ]);
  return question({
    tier: 'medel', topic: 'probability', prompt: `Du kastar en tärning. Hur många utfall ger ${spec.text}?`, value: spec.value,
    mistakes: [{ value: spec.value - 1, why: 'missade ett utfall.' }, { value: 6, why: 'räknade alla utfall.' }],
    steps: [`Utfallen är ${spec.list}.`, `Det är ${spec.value} utfall.`],
    expr: String(spec.value),
  });
}

function lowProbabilityFraction(rand) {
  const spec = pick(rand, [
    { part: 'Hälften', fraction: '1/2', num: 1, den: 2, value: 0.5 },
    { part: 'En fjärdedel', fraction: '1/4', num: 1, den: 4, value: 0.25 },
    { part: 'Tre fjärdedelar', fraction: '3/4', num: 3, den: 4, value: 0.75 },
  ]);
  const total = spec.den * int(rand, 2, 4);
  const red = (total / spec.den) * spec.num;
  return question({
    tier: 'avancerad', topic: 'probability', prompt: `${spec.part} av ${total} kulor är röda. Hur stor andel är röda? Svara som decimaltal.`, value: spec.value,
    mistakes: [{ value: Math.round((1 - spec.value) * 100) / 100, why: 'tog andelen som inte är röda.' }, { value: red, why: 'angav antalet röda kulor.' }],
    steps: [`Antalet röda är ${red}.`, `Andelen röda: ${red}/${total} = ${mathFmt(spec.value)}.`],
    expr: `${red} / ${total}`,
  });
}

function lowHalf(rand) {
  const value = int(rand, 2, 9);
  const total = value * 2;
  return question({
    tier: 'grund', topic: 'fractions', prompt: `Vad är hälften av ${total}?`, value,
    mistakes: [{ value: total - 1, why: 'subtraherade 1 i stället för att halvera.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`Hälften betyder dela med 2.`, `${total} ÷ 2 = ${value}.`],
    expr: `${total} / 2`,
  });
}

function lowQuarter(rand) {
  const value = int(rand, 1, 6);
  const total = value * 4;
  return question({
    tier: 'medel', topic: 'fractions', prompt: `Vad är en fjärdedel av ${total}?`, value,
    mistakes: [{ value: total / 2, why: 'tog hälften i stället för en fjärdedel.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`En fjärdedel betyder dela med 4.`, `${total} ÷ 4 = ${value}.`],
    expr: `${total} / 4`,
  });
}

function lowPercentHalf(rand) {
  const total = int(rand, 1, 10) * 20;
  return question({
    tier: 'grund', topic: 'percent', prompt: `Hur mycket är 50 % av ${total}?`, value: total / 2,
    mistakes: [{ value: total, why: 'angav hela talet.' }, { value: total / 4, why: 'tog 25 % i stället för 50 %.' }],
    steps: [`50 % är hälften.`, `${total} ÷ 2 = ${total / 2}.`],
    expr: `${total} / 2`,
  });
}

function lowPercentQuarter(rand) {
  const total = int(rand, 1, 10) * 40;
  return question({
    tier: 'medel', topic: 'percent', prompt: `Hur mycket är 25 % av ${total}?`, value: total / 4,
    mistakes: [{ value: total / 2, why: 'tog 50 % i stället för 25 %.' }, { value: total / 10, why: 'tog 10 %.' }],
    steps: [`25 % är en fjärdedel.`, `${total} ÷ 4 = ${total / 4}.`],
    expr: `${total} / 4`,
  });
}

function lowUnitPrice(rand) {
  const count = int(rand, 2, 5);
  const price = int(rand, 2, 8);
  return question({
    tier: 'avancerad', topic: 'proportional', prompt: `${count} suddgummi kostar ${count * price} kr. Vad kostar ett suddgummi?`, value: price, unit: 'kr',
    mistakes: [{ value: count * price, why: 'angav totalpriset.' }, { value: count, why: 'angav antalet.' }],
    steps: [`Dela priset med antalet: ${count * price} ÷ ${count}.`, `Ett suddgummi kostar ${price} kr.`],
    expr: `(${count} * ${price}) / ${count}`,
  });
}

function lowScale(rand) {
  const perCm = int(rand, 2, 5);
  const cm = int(rand, 2, 4);
  return question({
    tier: 'medel', topic: 'proportional', prompt: `På en ritning motsvarar 1 cm ${perCm} m. Hur många meter är ${cm} cm?`, value: perCm * cm, unit: 'm',
    mistakes: [{ value: perCm + cm, why: 'adderade i stället för att multiplicera.' }, { value: perCm, why: 'angav värdet för 1 cm.' }],
    steps: [`1 cm motsvarar ${perCm} m.`, `${cm} cm motsvarar ${cm} · ${perCm} = ${perCm * cm} m.`],
    expr: `${cm} * ${perCm}`,
  });
}

function lowPercentTen(rand) {
  const total = int(rand, 5, 50) * 10;
  return question({
    tier: 'avancerad', topic: 'percent', prompt: `Hur mycket är 10 % av ${total}?`, value: total / 10,
    mistakes: [{ value: total / 5, why: 'tog 20 % i stället för 10 %.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`10 % är en tiondel.`, `${total} ÷ 10 = ${total / 10}.`],
    expr: `${total} / 10`,
  });
}

function lowStepFifth(rand) {
  const start = int(rand, 2, 9);
  const step = int(rand, 2, 6);
  const value = start + 4 * step;
  return question({
    tier: 'avancerad', topic: 'sequences', prompt: `Talföljden är ${start}, ${start + step}, ${start + 2 * step}. Vilket är det fjärde talet?`, value,
    mistakes: [{ value: start + 5 * step, why: 'räknade fram det femte talet.' }, { value: start + 2 * step + step + 1, why: 'lade till ett extra steg.' }],
    steps: [`Varje tal ökar med ${step}.`, `${start + 2 * step} + ${step} = ${value}.`],
    expr: `${start} + 4 * ${step}`,
  });
}

// Fler frågetyper på lågstadiet, så att nivå 1 inte blir tio likadana uppgifter.
function lowCountSub(rand) {
  const total = int(rand, 5, 15);
  const part = int(rand, 1, total - 1);
  const value = total - part;
  return question({
    tier: 'grund', topic: 'number', prompt: `${total} − ${part} = ?`, value,
    mistakes: [{ value: total + part, why: 'adderade i stället för att subtrahera.' }, { value: value + 1, why: 'räknade ett steg fel.' }],
    steps: [`Börja på ${total} och räkna ${part} steg bakåt.`, `${total} − ${part} = ${value}.`],
    expr: `${total} - ${part}`,
  });
}

function lowMissingSub(rand) {
  const a = int(rand, 2, 8);
  const b = int(rand, 2, 8);
  const value = a + b;
  return question({
    tier: 'grund', topic: 'algebra', prompt: `Vilket tal saknas? ? − ${a} = ${b}`, value,
    mistakes: [{ value: b, why: 'angav det kända svaret.' }, { value: a, why: 'angav det tal som subtraherades.' }],
    steps: [`Lägg till ${a} på båda sidor.`, `? = ${b} + ${a} = ${value}.`],
    expr: `${b} + ${a}`,
  });
}

function lowThird(rand) {
  const value = int(rand, 2, 6);
  const total = value * 3;
  return question({
    tier: 'grund', topic: 'fractions', prompt: `Vad är en tredjedel av ${total}?`, value,
    mistakes: [{ value: total / 2, why: 'tog hälften i stället för en tredjedel.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`En tredjedel betyder dela med 3.`, `${total} ÷ 3 = ${value}.`],
    expr: `${total} / 3`,
  });
}

function lowPercentFifth(rand) {
  const total = int(rand, 4, 20) * 5;
  return question({
    tier: 'grund', topic: 'percent', prompt: `Hur mycket är 20 % av ${total}?`, value: total / 5,
    mistakes: [{ value: total / 2, why: 'tog 50 % i stället för 20 %.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`20 % är en femtedel.`, `${total} ÷ 5 = ${total / 5}.`],
    expr: `${total} / 5`,
  });
}

function lowTotalCost(rand) {
  const count = int(rand, 3, 6);
  const price = int(rand, 4, 9);
  const value = count * price;
  return question({
    tier: 'grund', topic: 'proportional', prompt: `Du köper ${count} st för ${price} kr styck. Vad kostar det tillsammans?`, value, unit: 'kr',
    mistakes: [{ value: count + price, why: 'adderade i stället för att multiplicera.' }, { value: price, why: 'angav priset för en sak.' }],
    steps: [`Varje sak kostar ${price} kr.`, `${count} · ${price} = ${value} kr.`],
    expr: `${count} * ${price}`,
  });
}

function lowSquareArea(rand) {
  const side = int(rand, 2, 7);
  return question({
    tier: 'grund', topic: 'geometry', prompt: `En kvadrat har sidan ${side} cm. Hur stor är arean?`, value: side * side, unit: 'cm²',
    mistakes: [{ value: side * 4, why: 'beräknade omkretsen i stället för arean.' }, { value: side * 2, why: 'adderade två sidor.' }],
    steps: [`Arean av en kvadrat är sidan gånger sidan.`, `${side} · ${side} = ${side * side} cm².`],
    expr: `${side} * ${side}`,
  });
}

function lowCountList(rand) {
  const length = int(rand, 4, 6);
  const values = Array.from({ length }, () => int(rand, 1, 9));
  return question({
    tier: 'grund', topic: 'statistics', prompt: `Hur många tal finns i listan ${values.join(', ')}?`, value: length,
    mistakes: [{ value: values.reduce((sum, v) => sum + v, 0), why: 'angav summan i stället för antalet.' }, { value: length - 1, why: 'missade ett tal.' }],
    steps: ['Räkna talen i listan ett i taget.', `Det finns ${length} tal.`],
    expr: `${values.length}`,
  });
}

function lowStepBack(rand) {
  const start = int(rand, 20, 40);
  const step = int(rand, 2, 5);
  const value = start - 3 * step;
  return question({
    tier: 'grund', topic: 'sequences', prompt: `Vilket tal kommer härnäst? ${start}, ${start - step}, ${start - 2 * step}, …`, value,
    mistakes: [{ value: start - 4 * step, why: 'hoppade över ett steg.' }, { value: start - 2 * step + step, why: 'gick framåt i stället för bakåt.' }],
    steps: [`Talen minskar med ${step}.`, `${start - 2 * step} − ${step} = ${value}.`],
    expr: `${start} - 3 * ${step}`,
  });
}

function lowChanceDecimal(rand) {
  const target = int(rand, 1, 6);
  const value = Math.round((1 / 6) * 100) / 100;
  return question({
    tier: 'grund', topic: 'probability', prompt: `Hur stor är sannolikheten att en vanlig tärning visar en ${target}a? Svara som decimaltal.`, value,
    mistakes: [{ value: 0.6, why: 'angav 6/10 i stället för 1/6.' }, { value: 0.5, why: 'tog hälften.' }],
    steps: ['Det finns ett gynnsamt utfall av sex möjliga.', '1/6 ≈ 0,17.'],
    expr: 'Math.round((1 / 6) * 100) / 100',
  });
}

// Fler frågetyper på mellan- och högstadiet/gymnasiet.
function compareNumbers(rand) {
  const values = [int(rand, 10, 99), int(rand, 10, 99), int(rand, 10, 99)];
  const value = Math.max(...values);
  return question({
    tier: 'grund', topic: 'number', prompt: `Vilket av talen ${values.join(', ')} är störst?`, value,
    mistakes: [{ value: Math.min(...values), why: 'angav det minsta talet.' }, { value: values.reduce((sum, v) => sum + v, 0), why: 'angav summan av talen.' }],
    steps: ['Jämför tiotalen först och därefter entalen.', `Det största talet är ${value}.`],
    expr: `Math.max(${values.join(', ')})`,
  });
}

function compareFractions(rand) {
  const pool = [
    { text: '1/2', value: 0.5, expr: '1 / 2' },
    { text: '2/3', value: 2 / 3, expr: '2 / 3' },
    { text: '3/4', value: 0.75, expr: '3 / 4' },
    { text: '2/5', value: 0.4, expr: '2 / 5' },
    { text: '5/8', value: 0.625, expr: '5 / 8' },
    { text: '3/5', value: 0.6, expr: '3 / 5' },
  ];
  const first = pick(rand, pool);
  const second = pick(rand, pool.filter((item) => item.text !== first.text));
  const bigger = first.value > second.value ? first : second;
  const smaller = bigger === first ? second : first;
  const round2 = (value) => Math.round(value * 100) / 100;
  return question({
    tier: 'grund', topic: 'fractions', prompt: `Vilket bråk är störst, ${first.text} eller ${second.text}? Svara som decimaltal med två decimaler.`, value: round2(bigger.value),
    mistakes: [{ value: round2(smaller.value), why: 'angav det mindre bråket.' }, { value: round2(bigger.value - smaller.value), why: 'angav skillnaden mellan bråken.' }],
    steps: [`Gör om båda bråken till decimaltal: ${first.text} ≈ ${round2(first.value)} och ${second.text} ≈ ${round2(second.value)}.`, `Störst är ${bigger.text} ≈ ${round2(bigger.value)}.`],
    expr: `Math.round((${bigger.expr}) * 100) / 100`,
  });
}

function subtractFractions(rand) {
  const den = int(rand, 5, 10);
  const n1 = int(rand, 3, den - 1);
  const n2 = int(rand, 1, n1 - 1);
  const value = (n1 - n2) / den;
  return question({
    tier: 'medel', topic: 'fractions', prompt: `Beräkna ${n1}/${den} − ${n2}/${den}. Svara som decimaltal.`, value,
    mistakes: [{ value: (n1 + n2) / den, why: 'adderade i stället för att subtrahera.' }, { value: n1 - n2, why: 'glömde dividera med nämnaren.' }],
    steps: ['Bråken har samma nämnare, så subtrahera täljarna.', `${n1} − ${n2} = ${n1 - n2}, alltså ${n1 - n2}/${den} = ${mathFmt(value)}.`],
    expr: `(${n1} - ${n2}) / ${den}`,
  });
}

function fractionOfFraction(rand) {
  const pairs = [
    { outer: '1/2', inner: '2/3', value: 1 / 3, expr: '1 / 2 * 2 / 3' },
    { outer: '2/3', inner: '3/4', value: 0.5, expr: '2 / 3 * 3 / 4' },
    { outer: '3/4', inner: '2/5', value: 0.3, expr: '3 / 4 * 2 / 5' },
    { outer: '1/3', inner: '3/5', value: 0.2, expr: '1 / 3 * 3 / 5' },
  ];
  const spec = pick(rand, pairs);
  return question({
    tier: 'avancerad', topic: 'fractions', prompt: `Vad är ${spec.outer} av ${spec.inner}? Svara som decimaltal.`, value: spec.value,
    mistakes: [{ value: Math.round((spec.value + 0.2) * 100) / 100, why: 'adderade bråken i stället för att multiplicera.' }, { value: Math.round((1 - spec.value) * 100) / 100, why: 'tog resten upp till 1.' }],
    steps: ['"Av" betyder multiplicera.', `${spec.outer} · ${spec.inner} = ${mathFmt(spec.value)}.`],
    expr: spec.expr,
  });
}

function discountPrice(rand) {
  const price = int(rand, 10, 50) * 20;
  const discount = pick(rand, [10, 20, 25, 50]);
  const value = price * (1 - discount / 100);
  return question({
    tier: 'grund', topic: 'percent', prompt: `En vara kostar ${price} kr. Den sänks med ${discount} %. Vad kostar den efter sänkningen?`, value, unit: 'kr',
    mistakes: [{ value: (price * discount) / 100, why: 'angav rabatten i kronor i stället för det nya priset.' }, { value: price + (price * discount) / 100, why: 'ökade priset i stället för att sänka det.' }],
    steps: [`Rabatten är ${discount} % av ${price} kr = ${(price * discount) / 100} kr.`, `Nytt pris: ${price} − ${(price * discount) / 100} = ${mathFmt(value)} kr.`],
    expr: `${price} * (1 - ${discount} / 100)`,
  });
}

function percentShare(rand) {
  const total = pick(rand, [50, 60, 80, 120, 200]);
  const percent = pick(rand, [10, 20, 25, 50]);
  const part = (total * percent) / 100;
  return question({
    tier: 'medel', topic: 'percent', prompt: `Hur många procent är ${part} av ${total}?`, value: percent, unit: '%',
    mistakes: [{ value: part, why: 'angav delen i stället för andelen.' }, { value: Math.round((total / part) * 100) / 100, why: 'bytte plats på delen och det hela.' }],
    steps: [`Andelen = delen / det hela = ${part} / ${total}.`, `${mathFmt(part / total)} = ${percent} %.`],
    expr: `${part} / ${total} * 100`,
  });
}

function bestBuy(rand) {
  const unit1 = pick(rand, [5, 6, 7, 8]);
  const unit2 = pick(rand, [9, 10, 11, 12]);
  const count1 = int(rand, 2, 6);
  const count2 = int(rand, 2, 6);
  return question({
    tier: 'grund', topic: 'proportional', prompt: `Erbjudande A: ${count1} st för ${count1 * unit1} kr. Erbjudande B: ${count2} st för ${count2 * unit2} kr. Vilket erbjudande har lägst pris per styck? Ange priset per styck i kronor.`, value: unit1, unit: 'kr',
    mistakes: [{ value: unit2, why: 'valde det dyrare priset per styck.' }, { value: count1 * unit1, why: 'angav totalpriset för erbjudande A.' }],
    steps: [`A: ${count1 * unit1} ÷ ${count1} = ${unit1} kr/st.`, `B: ${count2 * unit2} ÷ ${count2} = ${unit2} kr/st.`, `Lägst pris per styck är ${unit1} kr.`],
    expr: `Math.min(${count1 * unit1} / ${count1}, ${count2 * unit2} / ${count2})`,
  });
}

function speedTime(rand) {
  const speed = pick(rand, [40, 50, 60, 70, 80]);
  const time = int(rand, 2, 4);
  const newTime = time + int(rand, 2, 4);
  const distance = speed * time;
  const value = speed * newTime;
  return question({
    tier: 'medel', topic: 'proportional', prompt: `På ${time} timmar kör en bil ${distance} km. Hur långt kör den på ${newTime} timmar i samma fart?`, value, unit: 'km',
    mistakes: [{ value: distance + newTime, why: 'adderade timmar i stället för att räkna proportionellt.' }, { value: distance, why: 'angav sträckan för det första antalet timmar.' }],
    steps: [`Farten är ${distance} ÷ ${time} = ${speed} km/h.`, `${speed} · ${newTime} = ${value} km.`],
    expr: `(${distance} / ${time}) * ${newTime}`,
  });
}

function priceBeforeDiscount(rand) {
  const price = pick(rand, [200, 240, 300, 400, 500, 900]);
  const discount = pick(rand, [20, 25]);
  const value = price / (1 - discount / 100);
  return question({
    tier: 'avancerad', topic: 'proportional', prompt: `Efter ${discount} % rabatt kostar en vara ${price} kr. Vad kostade den före rabatten?`, value, unit: 'kr',
    mistakes: [{ value: price * (1 + discount / 100), why: 'lade på rabatten på det rabatterade priset.' }, { value: price + (price * discount) / 100, why: 'räknade rabatten på fel pris.' }],
    steps: [`Det nya priset är ${100 - discount} % av det gamla.`, `Gamla priset = ${price} ÷ ${(100 - discount) / 100} = ${mathFmt(value)} kr.`],
    expr: `${price} / (1 - ${discount} / 100)`,
  });
}

function combineLikeTerms(rand) {
  const a = int(rand, 2, 9);
  const b = int(rand, 2, 9);
  const value = a + b;
  return question({
    tier: 'grund', topic: 'algebra', prompt: `Förenkla ${a}x + ${b}x. Ange koefficienten framför x.`, value,
    mistakes: [{ value: a * b, why: 'multiplicerade koefficienterna i stället för att addera dem.' }, { value: Math.abs(a - b), why: 'subtraherade i stället för att addera.' }],
    steps: ['Termerna har samma variabel, så addera koefficienterna.', `${a} + ${b} = ${value}, alltså ${value}x.`],
    expr: `${a} + ${b}`,
  });
}

function solveBothSides(rand) {
  const a = int(rand, 3, 6);
  const c = int(rand, 1, a - 1);
  const x = int(rand, 2, 9);
  const b = int(rand, 1, 10);
  const d = b + (a - c) * x;
  return question({
    tier: 'medel', topic: 'algebra', prompt: `Lös ekvationen ${a}x + ${b} = ${c}x + ${d}.`, value: x,
    mistakes: [{ value: Math.round((d - b) / (a - c)) + 1, why: 'räknade ett steg fel vid divisionen.' }, { value: d - b, why: 'dividerade inte med koefficientdifferensen.' }],
    steps: [`Samla x-termerna: ${a}x − ${c}x = ${d} − ${b}.`, `${a - c}x = ${d - b}.`, `x = ${d - b} ÷ ${a - c} = ${x}.`],
    expr: `(${d} - ${b}) / (${a} - ${c})`,
  });
}

function functionEvaluate(rand) {
  const a = int(rand, 2, 5);
  const b = pick(rand, [-4, -3, -2, -1, 1, 2, 3, 4]);
  const x = int(rand, 2, 6);
  const value = a * x + b;
  return question({
    tier: 'grund', topic: 'functions', prompt: `f(x) = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}. Beräkna f(${x}).`, value,
    mistakes: [{ value: a * (x + b), why: 'multiplicerade hela uttrycket med a.' }, { value: a + x + b, why: 'adderade i stället för att multiplicera.' }],
    steps: [`Sätt in x = ${x}: ${a} · ${x} ${b < 0 ? '−' : '+'} ${Math.abs(b)}.`, `f(${x}) = ${value}.`],
    expr: `${a} * ${x} + (${b})`,
  });
}

function linearModelCost(rand) {
  const start = int(rand, 20, 60);
  const per = int(rand, 8, 15);
  const km = int(rand, 4, 12);
  const value = start + per * km;
  return question({
    tier: 'medel', topic: 'functions', prompt: `En taxi kostar ${start} kr i startavgift plus ${per} kr per kilometer. Vad kostar en resa på ${km} km?`, value, unit: 'kr',
    mistakes: [{ value: per * km, why: 'glömde startavgiften.' }, { value: start + km, why: 'adderade kilometer i stället för att multiplicera med priset.' }],
    steps: [`Kostnaden är ${start} + ${per} · ${km}.`, `${per} · ${km} = ${per * km}, alltså ${value} kr.`],
    expr: `${start} + ${per} * ${km}`,
  });
}

function compositeArea(rand) {
  const width = int(rand, 5, 9);
  const height = int(rand, 3, 6);
  const base = width;
  const triangleHeight = int(rand, 2, 5);
  const value = width * height + (base * triangleHeight) / 2;
  return question({
    tier: 'avancerad', topic: 'geometry', prompt: `En rektangel är ${width} cm lång och ${height} cm bred. Ovanpå den sitter en triangel med basen ${base} cm och höjden ${triangleHeight} cm. Hur stor är den sammanlagda arean?`, value, unit: 'cm²',
    mistakes: [{ value: width * height, why: 'räknade bara rektangelns area.' }, { value: width * height + base * triangleHeight, why: 'glömde dividera triangelns area med 2.' }],
    steps: [`Rektangelns area: ${width} · ${height} = ${width * height} cm².`, `Triangelns area: ${base} · ${triangleHeight} ÷ 2 = ${(base * triangleHeight) / 2} cm².`, `Summan: ${width * height} + ${(base * triangleHeight) / 2} = ${mathFmt(value)} cm².`],
    expr: `${width} * ${height} + ${base} * ${triangleHeight} / 2`,
  });
}

function prismVolume(rand) {
  const baseArea = int(rand, 8, 30);
  const height = int(rand, 3, 9);
  return question({
    tier: 'avancerad', topic: 'geometry', prompt: `Ett prisma har basarean ${baseArea} cm² och höjden ${height} cm. Hur stor är volymen?`, value: baseArea * height, unit: 'cm³',
    mistakes: [{ value: baseArea + height, why: 'adderade basarean och höjden.' }, { value: 2 * baseArea + height, why: 'använde omkretsliknande räkning.' }],
    steps: ['Volymen av ett prisma är basarean gånger höjden.', `${baseArea} · ${height} = ${baseArea * height} cm³.`],
    expr: `${baseArea} * ${height}`,
  });
}

function medianEven(rand) {
  const start = int(rand, 2, 15);
  const values = [start, start + 2, start + 4, start + 6];
  const value = start + 3;
  return question({
    tier: 'avancerad', topic: 'statistics', prompt: `Beräkna medianen av ${values.join(', ')}.`, value,
    mistakes: [{ value: start + 2, why: 'tog det nedre mittentalet i stället för medelvärdet av de två mittersta.' }, { value: start + 4, why: 'tog det övre mittentalet.' }],
    steps: [`Talen är redan sorterade: ${values.join(', ')}.`, `De två mittersta är ${start + 2} och ${start + 4}.`, `Medianen = (${start + 2} + ${start + 4}) ÷ 2 = ${value}.`],
    expr: `(${start + 2} + ${start + 4}) / 2`,
  });
}

function medianSmall(rand) {
  const values = [int(rand, 1, 20), int(rand, 1, 20), int(rand, 1, 20)];
  const sorted = [...values].sort((a, b) => a - b);
  const value = sorted[1];
  return question({
    tier: 'grund', topic: 'statistics', prompt: `Vilket är medianen i listan ${values.join(', ')}?`, value,
    mistakes: [{ value: sorted[0], why: 'angav det minsta talet.' }, { value: sorted[2], why: 'angav det största talet.' }],
    steps: [`Sortera talen: ${sorted.join(', ')}.`, `Medianen är talet i mitten: ${value}.`],
    expr: `[...[${values.join(', ')}].sort((a, b) => a - b)][1]`,
  });
}

function meanFromTable(rand) {
  const mean = int(rand, 10, 40);
  const values = [mean - 2, mean - 1, mean + 1, mean + 2];
  return question({
    tier: 'medel', topic: 'statistics', prompt: `Beräkna medelvärdet av ${values.join(', ')}.`, value: mean,
    mistakes: [{ value: values.reduce((sum, v) => sum + v, 0), why: 'angav summan i stället för medelvärdet.' }, { value: mean - 1, why: 'delade med fel antal tal.' }],
    steps: [`Summan är ${values.reduce((sum, v) => sum + v, 0)}.`, `Dela med antalet tal: ${values.reduce((sum, v) => sum + v, 0)} ÷ 4 = ${mean}.`],
    expr: `(${values.join(' + ')}) / 4`,
  });
}

function varianceValue(rand) {
  const mean = int(rand, 10, 30);
  const spread = int(rand, 1, 4);
  const values = [mean - 3 * spread, mean - spread, mean + spread, mean + 3 * spread];
  const value = 5 * spread * spread;
  return question({
    tier: 'avancerad', topic: 'statistics', prompt: `Beräkna variansen (population) för talen ${values.join(', ')}.`, value,
    mistakes: [{ value: Math.sqrt(value), why: 'angav standardavvikelsen i stället för variansen.' }, { value: 3 * spread, why: 'angav skillnaden mellan största och minsta talet.' }],
    steps: [`Medelvärdet är ${mean}.`, `Avvikelserna i kvadrat är ${[3 * spread, spread, spread, 3 * spread].map((d) => d * d).join(', ')}.`, `Variansen = summan ÷ 4 = ${value}.`],
    expr: `${5 * spread * spread}`,
  });
}

function spinnerChance(rand) {
  const sections = pick(rand, [4, 5, 8, 10]);
  const red = int(rand, 1, sections - 1);
  const value = red / sections;
  return question({
    tier: 'grund', topic: 'probability', prompt: `En snurra har ${sections} lika stora fält och ${red} av dem är röda. Hur stor är sannolikheten att snurran stannar på rött? Svara som decimaltal.`, value,
    mistakes: [{ value: 1 - value, why: 'tog sannolikheten för att inte få rött.' }, { value: red, why: 'angav antalet röda fält.' }],
    steps: [`Gynnsamma utfall: ${red}. Möjliga utfall: ${sections}.`, `Sannolikheten = ${red}/${sections} = ${mathFmt(value)}.`],
    expr: `${red} / ${sections}`,
  });
}

function twoDiceSum(rand) {
  const target = int(rand, 5, 9);
  const value = 6 - Math.abs(target - 7);
  return question({
    tier: 'medel', topic: 'probability', prompt: `Två tärningar kastas. Hur många av de 36 utfallen ger summan ${target}?`, value,
    mistakes: [{ value: 6, why: 'antog att alla summor har lika många utfall.' }, { value: 36, why: 'angav alla möjliga utfall.' }],
    steps: [`Summera antalet par som ger ${target}.`, `Det finns ${value} utfall som ger summan ${target}.`],
    expr: `6 - Math.abs(${target} - 7)`,
  });
}

function atLeastOne(rand) {
  const p = pick(rand, [0.2, 0.25, 0.5]);
  const days = int(rand, 2, 3);
  const value = Math.round((1 - (1 - p) ** days) * 1000) / 1000;
  return question({
    tier: 'avancerad', topic: 'probability', prompt: `Sannolikheten att det regnar en dag är ${mathFmt(p)}. Hur stor är sannolikheten att det regnar minst en dag under ${days} dagar? Avrunda till tre decimaler.`, value,
    mistakes: [{ value: Math.round(p * days * 1000) / 1000, why: 'adderade sannolikheterna i stället för att använda komplementhändelsen.' }, { value: Math.round(p ** days * 1000) / 1000, why: 'beräknade att det regnar varje dag.' }],
    steps: [`Komplementet är att det inte regnar någon dag: (1 − ${mathFmt(p)})^${days}.`, `Sannolikheten = 1 − ${mathFmt(Math.round((1 - p) ** days * 1000) / 1000)} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((1 - (1 - ${p}) ** ${days}) * 1000) / 1000`,
  });
}

function arithmeticMissing(rand) {
  const start = int(rand, 2, 12);
  const step = int(rand, 2, 6);
  const value = start + 2 * step;
  return question({
    tier: 'grund', topic: 'sequences', prompt: `Talföljden är ${start}, ${start + step}, ?, ${start + 3 * step}. Vilket tal saknas?`, value,
    mistakes: [{ value: start + 3 * step, why: 'angav det sista talet.' }, { value: start + step, why: 'upprepade föregående tal.' }],
    steps: [`Talen ökar med ${step}.`, `${start + step} + ${step} = ${value}.`],
    expr: `${start + step} + ${step}`,
  });
}

function geometricRatio(rand) {
  const start = int(rand, 1, 4);
  const ratio = int(rand, 2, 4);
  return question({
    tier: 'medel', topic: 'sequences', prompt: `Talföljden ${start}, ${start * ratio}, ${start * ratio * ratio}, … är geometrisk. Vilken kvot har den?`, value: ratio,
    mistakes: [{ value: start * ratio - start, why: 'angav differensen i stället för kvoten.' }, { value: 1 / ratio, why: 'vände på kvoten.' }],
    steps: ['Dividera en term med termen före.', `${start * ratio} ÷ ${start} = ${ratio}.`],
    expr: `${start * ratio} / ${start}`,
  });
}

function seriesSum(rand) {
  const n = pick(rand, [10, 20, 50, 100]);
  const value = (n * (n + 1)) / 2;
  return question({
    tier: 'avancerad', topic: 'sequences', prompt: `Beräkna summan 1 + 2 + 3 + … + ${n}.`, value,
    mistakes: [{ value: n * n, why: 'använde n² i stället för n(n + 1)/2.' }, { value: n, why: 'angav antalet termer.' }],
    steps: ['Summan av de n första heltalen är n(n + 1)/2.', `${n} · ${n + 1} ÷ 2 = ${value}.`],
    expr: `${n} * (${n} + 1) / 2`,
  });
}

function slopeBetweenPoints(rand) {
  const x1 = int(rand, 1, 5);
  const x2 = x1 + int(rand, 2, 5);
  const slope = pick(rand, [-3, -2, 2, 3, 4]);
  const y1 = int(rand, 1, 10);
  const y2 = y1 + slope * (x2 - x1);
  return question({
    tier: 'grund', topic: 'derivatives', prompt: `En rät linje går genom punkterna (${x1}, ${y1}) och (${x2}, ${y2}). Vilken lutning har linjen?`, value: slope,
    mistakes: [{ value: y2 - y1, why: 'dividerade inte med ändringen i x.' }, { value: x2 - x1, why: 'angav ändringen i x i stället för lutningen.' }],
    steps: [`Lutningen = (y₂ − y₁) / (x₂ − x₁).`, `(${y2} − ${y1}) / (${x2} − ${x1}) = ${slope}.`],
    expr: `(${y2} - ${y1}) / (${x2} - ${x1})`,
  });
}

function secondDerivative(rand) {
  const a = int(rand, 1, 3);
  const b = pick(rand, [-4, -3, -2, -1, 1, 2, 3, 4]);
  const x = int(rand, 1, 3);
  const value = 6 * a * x + 2 * b;
  return question({
    tier: 'medel', topic: 'derivatives', prompt: `f(x) = ${a}x³ ${b < 0 ? '−' : '+'} ${Math.abs(b)}x². Beräkna f''(${x}).`, value,
    mistakes: [{ value: 3 * a * x * x + 2 * b * x, why: 'beräknade f′(x) i stället för f″(x).' }, { value: 6 * a * x, why: 'glömde termen 2b.' }],
    steps: [`f′(x) = ${3 * a}x² ${b < 0 ? '−' : '+'} ${2 * Math.abs(b)}x.`, `f″(x) = ${6 * a}x ${b < 0 ? '−' : '+'} ${2 * Math.abs(b)}.`, `f″(${x}) = ${value}.`],
    expr: `6 * ${a} * ${x} + 2 * (${b})`,
  });
}

function productDerivative(rand) {
  const a = int(rand, 2, 6);
  const b = int(rand, 2, 6);
  const x = int(rand, 1, 4);
  const value = 2 * x + a + b;
  return question({
    tier: 'avancerad', topic: 'derivatives', prompt: `f(x) = (x + ${a})(x + ${b}). Beräkna f′(${x}).`, value,
    mistakes: [{ value: (x + a) * (x + b), why: 'beräknade f(x) i stället för f′(x).' }, { value: 2 * x, why: 'deriverade bara x²-termen.' }],
    steps: [`Utveckla: f(x) = x² + ${a + b}x + ${a * b}.`, `f′(x) = 2x + ${a + b}.`, `f′(${x}) = ${value}.`],
    expr: `2 * ${x} + ${a + b}`,
  });
}

function integralConstant(rand) {
  const c = int(rand, 2, 9);
  const upper = int(rand, 3, 8);
  const value = c * upper;
  return question({
    tier: 'grund', topic: 'integrals', prompt: `Beräkna ∫₀^${upper} ${c} dx.`, value,
    mistakes: [{ value: c, why: 'angav integranden i stället för arean.' }, { value: (c * upper * upper) / 2, why: 'behandlade konstanten som om den var x.' }],
    steps: [`Primitiv funktion till ${c} är ${c}x.`, `Sätt in gränserna: ${c} · ${upper} = ${value}.`],
    expr: `${c} * ${upper}`,
  });
}

function integralSum(rand) {
  const a = int(rand, 2, 5);
  const b = pick(rand, [2, 4, 6]);
  const upper = 3;
  const value = a * 9 + b * 4.5;
  return question({
    tier: 'medel', topic: 'integrals', prompt: `Beräkna ∫₀^${upper} (${a}x² + ${b}x) dx.`, value,
    mistakes: [{ value: a * 27 + b * 9, why: 'satte in gränsen utan att dividera med exponenten.' }, { value: a * 9, why: 'integrerade bara x²-termen.' }],
    steps: [`Primitiv funktion: ${a}x³/3 + ${b}x²/2.`, `Sätt in x = ${upper}: ${a * 9} + ${b * 4.5} = ${mathFmt(value)}.`],
    expr: `${a} * 9 + ${b} * 4.5`,
  });
}

function integralPolynomial(rand) {
  const a = int(rand, 2, 4);
  const b = pick(rand, [2, 4, 6]);
  const c = int(rand, 1, 5);
  const value = a * 9 + b * 4.5 + c * 3;
  return question({
    tier: 'avancerad', topic: 'integrals', prompt: `Beräkna ∫₀^3 (${a}x² + ${b}x + ${c}) dx.`, value,
    mistakes: [{ value: a * 27 + b * 9 + c * 3, why: 'dividerade inte med exponenten.' }, { value: a * 9 + c * 3, why: 'tappade bort x-termen.' }],
    steps: [`Primitiv funktion: ${a}x³/3 + ${b}x²/2 + ${c}x.`, `Sätt in x = 3: ${a * 9} + ${b * 4.5} + ${c * 3} = ${mathFmt(value)}.`],
    expr: `${a} * 9 + ${b} * 4.5 + ${c} * 3`,
  });
}

function growthFactor(rand) {
  const k = pick(rand, [0.1, 0.2, 0.5]);
  const t = pick(rand, [2, 5, 10]);
  const value = Math.round(Math.exp(k * t) * 100) / 100;
  return question({
    tier: 'grund', topic: 'differential', prompt: `En storhet följer y′ = ${mathFmt(k)}y. Hur många gånger större är y efter ${t} år? Avrunda till två decimaler.`, value,
    mistakes: [{ value: Math.round((1 + k * t) * 100) / 100, why: 'använde linjär tillväxt i stället för exponentiell.' }, { value: Math.round(Math.exp(k) * 100) / 100, why: 'satte t = 1 år.' }],
    steps: ['Lösningen är y(t) = y(0) · e^(kt), så förändringsfaktorn är e^(kt).', `e^(${mathFmt(k)} · ${t}) ≈ ${mathFmt(value)}.`],
    expr: `Math.round(Math.exp(${k} * ${t}) * 100) / 100`,
  });
}

function growthRate(rand) {
  const doubling = pick(rand, [4, 8, 10, 12]);
  const value = Math.round((Math.LN2 / doubling) * 1000) / 1000;
  return question({
    tier: 'medel', topic: 'differential', prompt: `En storhet fördubblas på ${doubling} år enligt y′ = ky. Vilket är k? Avrunda till tre decimaler.`, value,
    mistakes: [{ value: Math.round((doubling / Math.LN2) * 1000) / 1000, why: 'vände på formeln.' }, { value: Math.round((Math.LN2 * doubling) * 1000) / 1000, why: 'multiplicerade i stället för att dividera.' }],
    steps: ['Vid fördubbling är e^(kT) = 2, alltså k = ln 2 / T.', `k = ln 2 / ${doubling} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((Math.LN2 / ${doubling}) * 1000) / 1000`,
  });
}

function decayRate(rand) {
  const halfLife = pick(rand, [5, 10, 20]);
  const value = Math.round((-Math.LN2 / halfLife) * 1000) / 1000;
  return question({
    tier: 'avancerad', topic: 'differential', prompt: `En mängd avtar enligt y′ = ky med halveringstiden ${halfLife} år. Vilket är k? Avrunda till tre decimaler.`, value,
    mistakes: [{ value: Math.round((Math.LN2 / halfLife) * 1000) / 1000, why: 'glömde att k är negativt vid avtagande.' }, { value: Math.round((-Math.LN2 * halfLife) * 1000) / 1000, why: 'multiplicerade i stället för att dividera.' }],
    steps: ['Vid halvering är e^(kT) = 1/2, alltså k = −ln 2 / T.', `k = −ln 2 / ${halfLife} ≈ ${mathFmt(value)}.`],
    expr: `Math.round((-Math.LN2 / ${halfLife}) * 1000) / 1000`,
  });
}

function trigCosineSmallest(rand) {
  const spec = pick(rand, [
    { text: '1/2', angle: 60 },
    { text: '√2/2', angle: 45 },
    { text: '√3/2', angle: 30 },
  ]);
  return question({
    tier: 'grund', topic: 'trigequations', prompt: `Lös ekvationen cos x = ${spec.text} i intervallet 0° ≤ x ≤ 90°. Ange x i grader.`, value: spec.angle, unit: '°',
    mistakes: [{ value: 90 - spec.angle, why: 'angav den komplementära vinkeln.' }, { value: 180 - spec.angle, why: 'angav lösningen i andra kvadranten.' }],
    steps: [`cos ${spec.angle}° = ${spec.text}.`, `I intervallet 0°–90° är x = ${spec.angle}°.`],
    expr: `${spec.angle}`,
  });
}

function trigLargestSolution(rand) {
  const spec = pick(rand, [
    { text: '1/2', angle: 30 },
    { text: '√2/2', angle: 45 },
    { text: '√3/2', angle: 60 },
  ]);
  const value = 180 - spec.angle;
  return question({
    tier: 'medel', topic: 'trigequations', prompt: `Ekvationen sin x = ${spec.text} har två lösningar i intervallet 0° ≤ x ≤ 360°. Den ena är ${spec.angle}°. Vilken är den största lösningen?`, value, unit: '°',
    mistakes: [{ value: spec.angle, why: 'angav den mindre lösningen.' }, { value: 360 - spec.angle, why: 'räknade i fjärde kvadranten där sinus är negativt.' }],
    steps: ['Sinus är positivt i första och andra kvadranten.', `Den andra lösningen är 180° − ${spec.angle}° = ${value}°.`],
    expr: `180 - ${spec.angle}`,
  });
}

function trigCountInterval(rand) {
  return question({
    tier: 'avancerad', topic: 'trigequations', prompt: 'Hur många lösningar har ekvationen sin x = 1/2 i intervallet 0° ≤ x ≤ 720°?', value: 4,
    mistakes: [{ value: 2, why: 'räknade bara ett varv.' }, { value: 3, why: 'missade en lösning i det andra varvet.' }],
    steps: ['I intervallet 0°–360° finns två lösningar: 30° och 150°.', 'Eftersom intervallet är två varv blir det 2 · 2 = 4 lösningar.'],
    expr: '4',
  });
}

function cosRatio(rand) {
  const triple = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  const [adjacent, opposite, hypotenuse] = triple;
  const value = adjacent / hypotenuse;
  return question({
    tier: 'grund', topic: 'trigonometry', prompt: `I en rätvinklig triangel är närstående katet ${adjacent} cm och hypotenusan ${hypotenuse} cm. Vad är cosinus för vinkeln? Svara som decimaltal.`, value,
    mistakes: [{ value: opposite / hypotenuse, why: 'använde motstående katet, alltså sinus.' }, { value: adjacent / opposite, why: 'använde tangens i stället för cosinus.' }],
    steps: ['cos v = närstående katet / hypotenusa.', `${adjacent}/${hypotenuse} = ${mathFmt(value)}.`],
    expr: `${adjacent} / ${hypotenuse}`,
  });
}

function findHypotenuse(rand) {
  const triple = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
  const [a, b, c] = triple;
  return question({
    tier: 'medel', topic: 'trigonometry', prompt: `I en rätvinklig triangel är kateterna ${a} cm och ${b} cm. Hur lång är hypotenusan?`, value: c, unit: 'cm',
    mistakes: [{ value: a + b, why: 'adderade kateterna i stället för att använda Pythagoras sats.' }, { value: Math.abs(b - a), why: 'subtraherade kateterna.' }],
    steps: ['Pythagoras sats: hypotenusan² = katet₁² + katet₂².', `${a}² + ${b}² = ${a * a + b * b}, så hypotenusan är ${c} cm.`],
    expr: `Math.sqrt(${a * a} + ${b * b})`,
  });
}

function complexSubtract(rand) {
  const a = int(rand, 2, 8);
  const b = int(rand, 2, 8);
  const c = int(rand, 1, a - 1);
  const d = int(rand, 1, b - 1);
  const value = a - c;
  return question({
    tier: 'grund', topic: 'complex', prompt: `Beräkna (${a} + ${b}i) − (${c} + ${d}i). Ange realdelen.`, value,
    mistakes: [{ value: a + c, why: 'adderade realdelarna i stället för att subtrahera.' }, { value: b - d, why: 'angav imaginärdelen.' }],
    steps: ['Subtrahera realdelarna för sig och imaginärdelarna för sig.', `Realdel: ${a} − ${c} = ${value}.`],
    expr: `${a} - ${c}`,
  });
}

function complexMultiply(rand) {
  const a = int(rand, 1, 5);
  const b = int(rand, 1, 5);
  const c = int(rand, 1, 5);
  const d = int(rand, 1, 5);
  const value = a * c - b * d;
  return question({
    tier: 'medel', topic: 'complex', prompt: `Beräkna (${a} + ${b}i)(${c} + ${d}i). Ange realdelen.`, value,
    mistakes: [{ value: a * c, why: 'multiplicerade bara realdelarna.' }, { value: a * c + b * d, why: 'glömde att i² = −1.' }],
    steps: ['Multiplicera termerna: ac + adi + bci + bdi².', 'Eftersom i² = −1 blir realdelen ac − bd.', `${a} · ${c} − ${b} · ${d} = ${value}.`],
    expr: `${a} * ${c} - ${b} * ${d}`,
  });
}

function lowMissingTimes(rand) {
  const value = int(rand, 2, 6);
  const factor = int(rand, 2, 5);
  return question({
    tier: 'medel', topic: 'algebra', prompt: `Vilket tal saknas? ${factor} · ? = ${factor * value}`, value,
    mistakes: [{ value: factor * value, why: 'angav produkten.' }, { value: factor, why: 'angav den kända faktorn.' }],
    steps: [`Produkten är ${factor * value}.`, `Dividera med ${factor}: ${factor * value} ÷ ${factor} = ${value}.`],
    expr: `${factor * value} / ${factor}`,
  });
}

function lowMissingDivision(rand) {
  const divisor = int(rand, 2, 5);
  const value = int(rand, 2, 6) * divisor;
  return question({
    tier: 'avancerad', topic: 'algebra', prompt: `Vilket tal saknas? ? ÷ ${divisor} = ${value / divisor}`, value,
    mistakes: [{ value: value / divisor, why: 'angav kvoten i stället för talet.' }, { value: divisor, why: 'angav divisorn.' }],
    steps: [`Multiplicera kvoten med divisorn.`, `${value / divisor} · ${divisor} = ${value}.`],
    expr: `${value / divisor} * ${divisor}`,
  });
}

function lowThreeQuarters(rand) {
  const value = int(rand, 2, 6);
  const total = value * 4;
  return question({
    tier: 'medel', topic: 'fractions', prompt: `Vad är tre fjärdedelar av ${total}?`, value: value * 3,
    mistakes: [{ value, why: 'tog bara en fjärdedel.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`En fjärdedel är ${total} ÷ 4 = ${value}.`, `Tre fjärdedelar är 3 · ${value} = ${value * 3}.`],
    expr: `${total} / 4 * 3`,
  });
}

function lowFractionOfSmallTwo(rand) {
  const den = pick(rand, [3, 4, 5]);
  const num = 2;
  const total = den * int(rand, 2, 8);
  return question({
    tier: 'avancerad', topic: 'fractions', prompt: `Vad är ${num}/${den} av ${total}?`, value: (total / den) * num,
    mistakes: [{ value: total / den, why: 'tog bara en del.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`Dela i ${den} delar: ${total} ÷ ${den} = ${total / den}.`, `Ta ${num} delar: ${num} · ${total / den} = ${(total / den) * num}.`],
    expr: `${total} / ${den} * ${num}`,
  });
}

function lowPercentThreeQuarters(rand) {
  const total = int(rand, 4, 20) * 20;
  return question({
    tier: 'medel', topic: 'percent', prompt: `Hur mycket är 75 % av ${total}?`, value: (total / 4) * 3,
    mistakes: [{ value: total / 4, why: 'tog 25 % i stället för 75 %.' }, { value: total / 2, why: 'tog 50 %.' }],
    steps: [`25 % är ${total} ÷ 4 = ${total / 4}.`, `75 % är 3 · ${total / 4} = ${(total / 4) * 3}.`],
    expr: `${total} / 4 * 3`,
  });
}

function lowPercentOne(rand) {
  const total = int(rand, 3, 20) * 100;
  return question({
    tier: 'avancerad', topic: 'percent', prompt: `Hur mycket är 1 % av ${total}?`, value: total / 100,
    mistakes: [{ value: total / 10, why: 'tog 10 %.' }, { value: total, why: 'angav hela talet.' }],
    steps: [`1 % är en hundradel.`, `${total} ÷ 100 = ${total / 100}.`],
    expr: `${total} / 100`,
  });
}

function lowRecipe(rand) {
  const base = pick(rand, [2, 3, 4]);
  const per = int(rand, 20, 60);
  const more = base + pick(rand, [2, 3]);
  return question({
    tier: 'medel', topic: 'proportional', prompt: `Ett recept för ${base} personer behöver ${base * per} g. Hur mycket behövs för ${more} personer?`, value: more * per, unit: 'g',
    mistakes: [{ value: base * per + more, why: 'adderade i stället för att räkna proportionellt.' }, { value: base * per, why: 'angav mängden för det första antalet personer.' }],
    steps: [`Per person: ${base * per} ÷ ${base} = ${per} g.`, `${more} personer: ${more} · ${per} = ${more * per} g.`],
    expr: `(${base * per} / ${base}) * ${more}`,
  });
}

function lowSpeed(rand) {
  const time = int(rand, 2, 4);
  const speed = int(rand, 4, 12);
  return question({
    tier: 'avancerad', topic: 'proportional', prompt: `Du cyklar ${speed * time} km på ${time} timmar. Hur många km i timmen håller du?`, value: speed,
    mistakes: [{ value: speed * time, why: 'angav sträckan i stället för farten.' }, { value: time, why: 'angav antalet timmar.' }],
    steps: [`Farten = sträcka ÷ tid.`, `${speed * time} ÷ ${time} = ${speed} km/h.`],
    expr: `${speed * time} / ${time}`,
  });
}

function lowRectangleArea(rand) {
  const width = int(rand, 2, 7);
  const height = int(rand, 2, 6);
  return question({
    tier: 'medel', topic: 'geometry', prompt: `En rektangel är ${width} cm lång och ${height} cm bred. Hur stor är arean?`, value: width * height, unit: 'cm²',
    mistakes: [{ value: 2 * (width + height), why: 'beräknade omkretsen i stället för arean.' }, { value: width + height, why: 'adderade sidorna.' }],
    steps: ['Arean av en rektangel är längd gånger bredd.', `${width} · ${height} = ${width * height} cm².`],
    expr: `${width} * ${height}`,
  });
}

function lowTriangleAreaSimple(rand) {
  const base = pick(rand, [4, 6, 8, 10]);
  const height = int(rand, 2, 6);
  const value = (base * height) / 2;
  return question({
    tier: 'avancerad', topic: 'geometry', prompt: `En triangel har basen ${base} cm och höjden ${height} cm. Hur stor är arean?`, value, unit: 'cm²',
    mistakes: [{ value: base * height, why: 'glömde dividera med 2.' }, { value: base + height, why: 'adderade basen och höjden.' }],
    steps: ['Arean av en triangel är basen gånger höjden delat med 2.', `${base} · ${height} ÷ 2 = ${mathFmt(value)} cm².`],
    expr: `${base} * ${height} / 2`,
  });
}

function lowAveragePair(rand) {
  const a = int(rand, 2, 10);
  const b = a + int(rand, 2, 8);
  const value = (a + b) / 2;
  return question({
    tier: 'medel', topic: 'statistics', prompt: `Vad är medelvärdet av ${a} och ${b}?`, value,
    mistakes: [{ value: a + b, why: 'angav summan i stället för medelvärdet.' }, { value: b - a, why: 'angav skillnaden.' }],
    steps: [`Summan är ${a + b}.`, `Dela med 2: ${a + b} ÷ 2 = ${mathFmt(value)}.`],
    expr: `(${a} + ${b}) / 2`,
  });
}

function lowMedianThree(rand) {
  const values = [int(rand, 1, 15), int(rand, 1, 15), int(rand, 1, 15)];
  const sorted = [...values].sort((x, y) => x - y);
  return question({
    tier: 'avancerad', topic: 'statistics', prompt: `Vilket är medianen i listan ${values.join(', ')}?`, value: sorted[1],
    mistakes: [{ value: sorted[0], why: 'angav det minsta talet.' }, { value: sorted[2], why: 'angav det största talet.' }],
    steps: [`Sortera: ${sorted.join(', ')}.`, `Medianen är mittenvärdet ${sorted[1]}.`],
    expr: `[...[${values.join(', ')}].sort((a, b) => a - b)][1]`,
  });
}

function lowStepDouble(rand) {
  const start = pick(rand, [1, 2, 3]);
  const value = start * 8;
  return question({
    tier: 'medel', topic: 'sequences', prompt: `Vilket tal kommer härnäst? ${start}, ${start * 2}, ${start * 4}, …`, value,
    mistakes: [{ value: start * 6, why: 'adderade i stället för att dubbla.' }, { value: start * 4, why: 'upprepade föregående tal.' }],
    steps: ['Varje tal är dubbelt så stort som talet före.', `${start * 4} · 2 = ${value}.`],
    expr: `${start * 4} * 2`,
  });
}

function lowStepRule(rand) {
  const start = int(rand, 2, 9);
  const step = int(rand, 2, 6);
  return question({
    tier: 'avancerad', topic: 'sequences', prompt: `Talföljden är ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}. Hur mycket ökar varje tal med?`, value: step,
    mistakes: [{ value: start, why: 'angav första talet.' }, { value: start + step, why: 'angav andra talet.' }],
    steps: ['Subtrahera ett tal med talet före.', `${start + step} − ${start} = ${step}.`],
    expr: `${start + step} - ${start}`,
  });
}

function lowMissingTwoStep(rand) {
  const factor = int(rand, 2, 5);
  const add = int(rand, 1, 6);
  const value = int(rand, 2, 7);
  return question({
    tier: 'avancerad', topic: 'algebra', prompt: `Vilket tal ska stå i stället för frågetecknet? ${factor} · ? + ${add} = ${factor * value + add}`, value,
    mistakes: [{ value: value + add, why: 'adderade det extra talet i stället för att subtrahera det.' }, { value: factor * value + add, why: 'angav högerledet.' }],
    steps: [`Subtrahera ${add}: ${factor} · ? = ${factor * value}.`, `Dividera med ${factor}: ? = ${value}.`],
    expr: `(${factor * value + add} - ${add}) / ${factor}`,
  });
}

function lowScaleUnit(rand) {
  const scale = pick(rand, [100, 200, 500]);
  const cm = int(rand, 2, 8);
  return question({
    tier: 'avancerad', topic: 'proportional', prompt: `En ritning har skalan 1:${scale}. Ett rum är ${cm} cm på ritningen. Hur långt är rummet i meter?`, value: (cm * scale) / 100, unit: 'm',
    mistakes: [{ value: cm * scale, why: 'glömde göra om centimeter till meter.' }, { value: cm + scale, why: 'adderade skalan i stället för att multiplicera.' }],
    steps: [`1 cm på ritningen motsvarar ${scale} cm i verkligheten.`, `${cm} cm motsvarar ${cm * scale} cm = ${mathFmt((cm * scale) / 100)} m.`],
    expr: `(${cm} * ${scale}) / 100`,
  });
}

function lowPerimeterSquare(rand) {
  const side = int(rand, 2, 8);
  return question({
    tier: 'grund', topic: 'geometry', prompt: `En kvadrat har sidan ${side} cm. Hur lång är omkretsen?`, value: side * 4, unit: 'cm',
    mistakes: [{ value: side * side, why: 'beräknade arean i stället för omkretsen.' }, { value: side + 4, why: 'adderade sidan och antalet sidor.' }],
    steps: [`En kvadrat har 4 lika långa sidor.`, `${side} + ${side} + ${side} + ${side} = ${side * 4} cm.`],
    expr: `${side} * 4`,
  });
}

function lowPerimeterTriangle(rand) {
  const side = int(rand, 2, 9);
  return question({
    tier: 'medel', topic: 'geometry', prompt: `En liksidig triangel har sidan ${side} cm. Hur lång är omkretsen?`, value: side * 3, unit: 'cm',
    mistakes: [{ value: side * 4, why: 'räknade med 4 sidor.' }, { value: side * side, why: 'beräknade area i stället för omkrets.' }],
    steps: [`En liksidig triangel har 3 lika långa sidor.`, `${side} · 3 = ${side * 3} cm.`],
    expr: `${side} * 3`,
  });
}

function lowPerimeterRectangle(rand) {
  const width = int(rand, 2, 7);
  const height = int(rand, 2, 6);
  return question({
    tier: 'avancerad', topic: 'geometry', prompt: `En rektangel är ${width} cm lång och ${height} cm bred. Hur lång är omkretsen?`, value: 2 * (width + height), unit: 'cm',
    mistakes: [{ value: width * height, why: 'beräknade arean.' }, { value: width + height, why: 'adderade bara två sidor.' }],
    steps: [`Omkretsen består av två längder och två bredder.`, `2 · (${width} + ${height}) = ${2 * (width + height)} cm.`],
    expr: `2 * (${width} + ${height})`,
  });
}

const LOW_FAMILIES = {
  number: {
    grund: [lowCountAdd, lowCountSub],
    medel: [lowDoubles, lowHalves],
    avancerad: [lowGroups, lowMoney, lowClock],
  },
  algebra: {
    grund: [lowMissing, lowMissingSub],
    medel: [lowSubtractMissing, lowMissingTimes],
    avancerad: [lowMissingTwoStep, lowMissingDivision],
  },
  fractions: {
    grund: [lowHalf, lowThird],
    medel: [lowQuarter, lowThreeQuarters],
    avancerad: [lowFractionOfSmall, lowFractionOfSmallTwo],
  },
  percent: {
    grund: [lowPercentHalf, lowPercentFifth],
    medel: [lowPercentQuarter, lowPercentThreeQuarters],
    avancerad: [lowPercentTen, lowPercentOne],
  },
  proportional: {
    grund: [lowUnitPrice, lowTotalCost],
    medel: [lowScale, lowRecipe],
    avancerad: [lowScaleUnit, lowSpeed],
  },
  geometry: {
    grund: [lowPerimeterSquare, lowSquareArea],
    medel: [lowPerimeterTriangle, lowRectangleArea],
    avancerad: [lowPerimeterRectangle, lowTriangleAreaSimple],
  },
  statistics: {
    grund: [lowMode, lowCountList],
    medel: [lowTableTotal, lowAveragePair],
    avancerad: [lowRange, lowMedianThree],
  },
  probability: {
    grund: [lowChance, lowChanceDecimal],
    medel: [lowChanceBigger, lowProbabilityFraction],
    avancerad: [lowSpinner, lowCoin],
  },
  sequences: {
    grund: [lowStep, lowStepBack],
    medel: [lowStepBig, lowStepDouble],
    avancerad: [lowStepFifth, lowStepRule],
  },
};

function lowFractionOfSmall(rand) {
  const den = pick(rand, [2, 3, 4, 5]);
  const num = 1;
  const total = den * int(rand, 2, 12);
  return question({
    tier: 'avancerad', topic: 'fractions', prompt: `Vad är ${num}/${den} av ${total}?`, value: total / den, unit: '',
    mistakes: [{ value: total, why: 'angav hela talet.' }, { value: total - den, why: 'subtraherade nämnaren.' }],
    steps: [`Dela i ${den} delar: ${total} ÷ ${den} = ${total / den}.`, `${num}/${den} av ${total} är ${total / den}.`],
    expr: `${total} / ${den}`,
  });
}

// Åk 4–6 får inte gymnasiets avancerade moment (andragradsekvationer, logaritmer,
// standardavvikelse, trigonometriska satser och komplexa tal).
const MID_EXCLUDE = new Set([
  'quadraticRoot', 'inequality', 'vertex', 'logarithm', 'inverseValue', 'coneVolume',
  'sectorArea', 'standardDeviation', 'combinations', 'geometricSum', 'lawOfCosines',
  'triangleAreaTrig', 'complexPower', 'complexDivisionModulus', 'differentialEquation',
  'compoundInterest', 'withoutReplacement', 'reversePercent',
  'varianceValue', 'atLeastOne', 'productDerivative', 'secondDerivative',
  'integralConstant', 'integralSum', 'integralPolynomial',
  'growthFactor', 'growthRate', 'decayRate',
  'trigCosineSmallest', 'trigLargestSolution', 'trigCountInterval',
  'complexSubtract', 'complexMultiply',
]);

function buildersFor(family, tier, stage) {
  const source = stage === 1 ? LOW_FAMILIES : FAMILIES;
  let builders = source[family]?.[tier] ?? [];
  if (stage === 2) builders = builders.filter((builder) => !MID_EXCLUDE.has(builder.name));
  return builders;
}

// ------------------------------------------------------------------ familjer

const FAMILIES = {
  number: {
    grund: [addSub, multiplication, placeValue, compareNumbers],
    medel: [orderOfOperations, negatives, rounding],
    avancerad: [powers, roots, gcdLcm, scientificNotation],
  },
  fractions: {
    grund: [fractionOfWhole, equivalentFractions, compareFractions],
    medel: [addFractions, fractionDecimal, subtractFractions],
    avancerad: [multiplyFractions, divideFractions, fractionOfFraction],
  },
  percent: {
    grund: [percentOf, fractionToPercent, discountPrice],
    medel: [percentIncrease, percentChange, percentShare],
    avancerad: [reversePercent, compoundInterest],
  },
  proportional: {
    grund: [unitPrice, bestBuy],
    medel: [scaleMap, speedDistance, speedTime],
    avancerad: [ratioShare, priceBeforeDiscount],
  },
  algebra: {
    grund: [evaluateExpression, missingNumber, combineLikeTerms],
    medel: [solveLinear, simplifyExpression, solveBothSides],
    avancerad: [linearSystem, quadraticRoot, inequality],
  },
  functions: {
    grund: [linearValue, functionTable, functionEvaluate],
    medel: [slope, exponentialValue, linearModelCost],
    avancerad: [vertex, logarithm, inverseValue],
  },
  geometry: {
    grund: [rectangle, triangleArea, triangleAngles],
    medel: [circle, boxVolume, pythagoras],
    avancerad: [coneVolume, similarTriangles, sectorArea, compositeArea, prismVolume],
  },
  statistics: {
    grund: [meanValue, rangeValue, medianSmall],
    medel: [medianValue, weightedMean, meanFromTable],
    avancerad: [standardDeviation, newMean, varianceValue, medianEven],
  },
  probability: {
    grund: [diceProbability, marbleProbability, spinnerChance],
    medel: [complementProbability, twoCoins, twoDiceSum],
    avancerad: [withoutReplacement, combinations, atLeastOne],
  },
  sequences: {
    grund: [arithmeticNext, geometricNext, arithmeticMissing],
    medel: [arithmeticTerm, geometricTerm, geometricRatio],
    avancerad: [arithmeticSum, geometricSum, seriesSum],
  },
  derivatives: {
    grund: [derivativeAtPoint, tangentSlope, slopeBetweenPoints],
    medel: [derivativeRules, maxMin, secondDerivative],
    avancerad: [chainDerivative, averageRate, productDerivative],
  },
  integrals: {
    grund: [integralLinear, integralConstant],
    medel: [definiteIntegral, integralSum],
    avancerad: [areaUnderCurve, integralPolynomial],
  },
  differential: {
    grund: [differentialEquation, growthFactor],
    medel: [doublingTime, growthRate],
    avancerad: [halfLife, decayRate],
  },
  trigequations: {
    grund: [trigSmallest, trigCosineSmallest],
    medel: [trigEquation, trigLargestSolution],
    avancerad: [trigSecondSolution, trigCountInterval],
  },
  trigonometry: {
    grund: [sinRatio, specialAngles, cosRatio],
    medel: [findSide, findAngle, findHypotenuse],
    avancerad: [lawOfCosines, triangleAreaTrig, trigEquation],
  },
  complex: {
    grund: [complexModulus, complexAdd, complexSubtract],
    medel: [complexProductReal, complexConjugate, complexMultiply],
    avancerad: [complexPower, complexDivisionModulus],
  },
};

export const MATH_FAMILIES = Object.keys(FAMILIES);

/** Bygger en fråga för en familj och nivå. */
export function buildMathQuestion(family, tier, rand, ctx) {
  const builders = buildersFor(family, tier, ctx.stage);
  if (!builders?.length) return null;
  const builder = builders[Math.floor(rand() * builders.length)];
  const item = builder(rand, ctx);
  return item ? { ...item, kind: builder.name } : null;
}

/**
 * Bygger 10 frågor per nivå ur de valda familjerna. Saknas underlag i en familj
 * fyller motorn på med övriga familjer på samma nivå.
 */
export function buildMathQuiz({ key, focus, stage = 3, count = 10 }) {
  const familySource = stage === 1 ? LOW_FAMILIES : FAMILIES;
  const families = (focus.length ? focus : MATH_FAMILIES).filter((family) => familySource[family]);
  const allFamilies = stage === 1 ? Object.keys(LOW_FAMILIES) : MATH_FAMILIES;
  const fillFamilies = allFamilies.filter((family) => !families.includes(family));
  const tiers = {};
  // En fråga som redan använts i en lägre nivå får inte komma tillbaka i en
  // högre. Om poolen inte räcker fylls nivån på ändå, hellre än att bli kort.
  const usedPrompts = new Set();
  for (const tier of MATH_TIERS) {
    const rand = mathRng(hash(`${key}:${tier.id}`));
    let allowReused = false;
    const ctx = { stage };
    const questions = [];
    const seen = new Set();
    const cursors = new Map();
    const kindCounts = new Map();
    const maxPerKind = Math.ceil(count / 2);
    // Hämtar nästa fråga från en familj och nivå. Frågetyperna används i
    // rundgång, så att nivån blandar alla typer innan någon upprepas.
    const nextFrom = (family, tierId) => {
      const builders = buildersFor(family, tierId, stage);
      if (!builders?.length) return null;
      const cursorKey = `${family}:${tierId}`;
      const start = cursors.get(cursorKey) ?? 0;
      for (let step = 0; step < builders.length * 8; step++) {
        const index = (start + step) % builders.length;
        const builder = builders[index];
        if ((kindCounts.get(builder.name) ?? 0) >= maxPerKind) continue;
        const item = builder(rand, ctx);
        if (!item) continue;
        const promptKey = item.prompt.toLowerCase();
        if (seen.has(promptKey)) continue;
        if (!allowReused && usedPrompts.has(promptKey)) continue;
        seen.add(promptKey);
        cursors.set(cursorKey, (index + 1) % builders.length);
        kindCounts.set(builder.name, (kindCounts.get(builder.name) ?? 0) + 1);
        return { ...item, kind: builder.name };
      }
      return null;
    };
    // Turas om mellan familjerna så att ett kapitel med flera moment blandar dem.
    const addRounds = (familyList, tierList) => {
      let added = true;
      while (questions.length < count && added) {
        added = false;
        for (const tierId of tierList) {
          for (const family of familyList) {
            if (questions.length >= count) break;
            const item = nextFrom(family, tierId);
            if (item) {
              questions.push(item);
              added = true;
            }
          }
        }
      }
    };
    // 1. Kapitelns egna moment på rätt nivå.
    addRounds(families, [tier.id]);
    // 2. Samma moment, men frågetyper från kapitlets andra nivåer.
    addRounds(families, MATH_TIER_IDS.filter((id) => id !== tier.id));
    // 3. Sist andra moment, så att en nivå alltid har tio frågor.
    addRounds(fillFamilies, [tier.id]);
    addRounds(fillFamilies, MATH_TIER_IDS.filter((id) => id !== tier.id));
    // 4. Räcker inte det unika underlaget tillåts upprepningar från lägre nivåer.
    if (questions.length < count) {
      allowReused = true;
      kindCounts.clear();
      addRounds(families, [tier.id]);
      addRounds(fillFamilies, [tier.id]);
      addRounds(fillFamilies, MATH_TIER_IDS.filter((id) => id !== tier.id));
    }
    for (const item of questions) usedPrompts.add(item.prompt.toLowerCase());
    tiers[tier.id] = questions.slice(0, count).map((item, index) => ({
      id: `${tier.id}-${index + 1}`,
      ...item,
      tier: tier.id,
    }));
  }
  return {
    tiers,
    all: MATH_TIER_IDS.flatMap((id) => tiers[id]),
  };
}

/** Sant om frågan har fyra unika alternativ och ett rätt svar. */
export function mathQuestionValid(item) {
  if (!item || item.options?.length !== 4) return false;
  if (new Set(item.options).size !== 4) return false;
  if (!(item.correctIndex >= 0 && item.correctIndex < 4)) return false;
  if (!item.explanation || !/Steg 1:/.test(item.explanation)) return false;
  if (item.optionExplanations?.length !== 4) return false;
  return item.optionExplanations.every((text) => typeof text === 'string' && text.length > 5);
}
