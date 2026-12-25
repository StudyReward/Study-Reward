// Frågebank: proceduellt genererade matematikfrågor för alla årskurser/nivåer
// samt granskade frågeset för utvalda områden. Alla frågor har fyra alternativ
// och en förklaring som visas efter rättning.

import { getAreas, resolveAreaKey } from './catalog.mjs';
import { getFeaturedExercises, getFeaturedQuestions } from './featured-swedish.mjs';
import { buildTeachingExercises, buildTeachingQuestions } from './teaching/questions.mjs';
import { getAreaQuiz } from './quiz-grund.mjs';
import { universalizeQuestion, universalType } from './universal-question.mjs';

const withUniversalFallback = (question) => universalizeQuestion({ ...question, type: universalType(question.type) });

const rnd = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const int = (rand, min, max) => min + Math.floor(rand() * (max - min + 1));
const pick = (rand, arr) => arr[Math.floor(rand() * arr.length)];
const fmt = (n) => {
  const rounded = Math.round(n * 100) / 100;
  return String(rounded).replace('.', ',');
};

/** Builds a four-option numeric question with plausible distractors. */
function numericQuestion(rand, prompt, answer, explanation, spread = [1, 2, 3, 5, 10]) {
  const correct = Math.round(answer * 100) / 100;
  const options = new Set([fmt(correct)]);
  let guard = 0;
  while (options.size < 4 && guard++ < 80) {
    const delta = pick(rand, spread) * (rand() < 0.5 ? -1 : 1);
    const candidate = Math.round((correct + delta) * 100) / 100;
    if (candidate < 0 && correct >= 0) continue;
    options.add(fmt(candidate));
  }
  while (options.size < 4) options.add(fmt(correct + options.size * 7));
  const list = [...options];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return { prompt, options: list, correctIndex: list.indexOf(fmt(correct)), explanation };
}

function textQuestion(rand, prompt, correct, distractors, explanation) {
  const list = [correct, ...distractors.filter((d) => d !== correct)].filter((v, i, arr) => arr.indexOf(v) === i).slice(0, 4);
  while (list.length < 4) list.push(`${correct} (${list.length})`);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return { prompt, options: list, correctIndex: list.indexOf(correct), explanation };
}

// ---------------------------------------------------------------- topics

function addSub(rand, band) {
  if (band === 'lag') {
    const a = int(rand, 2, 18);
    const b = int(rand, 1, 20 - a);
    return rand() < 0.5
      ? numericQuestion(rand, `${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}. Vi lägger ihop talen.`)
      : numericQuestion(rand, `${a + b} − ${b} = ?`, a, `Vi tar bort ${b} från ${a + b} och får ${a}.`);
  }
  if (band === 'mellan') {
    const a = int(rand, 120, 980);
    const b = int(rand, 40, 250);
    return rand() < 0.5
      ? numericQuestion(rand, `${a} + ${b} = ?`, a + b, `Vi adderar ental för sig och tiotal för sig: ${a} + ${b} = ${a + b}.`)
      : numericQuestion(rand, `${a} − ${b} = ?`, a - b, `Vi subtraherar ${b} från ${a} och får ${a - b}.`);
  }
  const a = int(rand, 1200, 9800);
  const b = int(rand, 150, 990);
  return numericQuestion(rand, `${fmt(a / 10)},5 + ${fmt(b / 10)},25 = ?`, a / 10 + b / 10 + 0.75, `Vi summerar hela tal och decimaler var för sig: ${fmt(a / 10 + b / 10 + 0.75)}.`);
}

function negative(rand) {
  const a = int(rand, -12, -2);
  const b = int(rand, 3, 15);
  return numericQuestion(rand, `(${a}) + ${b} = ?`, a + b, `Ett negativt tal plus ett positivt tal: ${b} − ${Math.abs(a)} = ${a + b}.`);
}

function multiplication(rand, band) {
  const max = band === 'lag' ? 5 : band === 'mellan' ? 9 : 12;
  const a = int(rand, 2, max);
  const b = int(rand, 2, max);
  const kind = rand();
  if (kind < 0.45) {
    return numericQuestion(rand, `${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}. Multiplikation är upprepad addition: ${Array(Math.min(b, 4)).fill(a).join(' + ')}${b > 4 ? ' …' : ''}.`);
  }
  if (kind < 0.75) {
    return numericQuestion(rand, `Du har ${b} grupper med ${a} i varje. Hur många är det tillsammans?`, a * b, `${b} grupper med ${a} blir ${b} · ${a} = ${a * b}.`, [1, 2, 3, 5]);
  }
  return numericQuestion(rand, `Vilken faktor saknas? ${a} · ? = ${a * b}`, b, `Eftersom ${a} · ${b} = ${a * b} är den saknade faktorn ${b}.`, [1, 2, 3]);
}

function division(rand, band) {
  const max = band === 'lag' ? 5 : band === 'mellan' ? 9 : 12;
  const b = int(rand, 2, max);
  const result = int(rand, 2, max);
  return numericQuestion(rand, `${b * result} ÷ ${b} = ?`, result, `Eftersom ${b} · ${result} = ${b * result} är ${b * result} ÷ ${b} = ${result}.`);
}

function fractions(rand, band = 'mellan') {
  if (band === 'hog') {
    const whole = pick(rand, [40, 60, 80, 120, 240]);
    const den = pick(rand, [2, 4, 5, 8]);
    const num = int(rand, 1, den - 1);
    const amount = (whole * num) / den;
    return numericQuestion(rand, `Vad är ${num}/${den} av ${whole}?`, amount, `${whole} ÷ ${den} = ${fmt(whole / den)}, sedan · ${num} = ${fmt(amount)}.`, [1, 2, 3, 4]);
  }
  const kind = rand();
  if (kind < 0.5) {
    const den = pick(rand, [4, 5, 6, 8, 10]);
    const a = int(rand, 1, den - 2);
    const b = int(rand, 1, den - a);
    return textQuestion(
      rand,
      `${a}/${den} + ${b}/${den} = ?`,
      `${a + b}/${den}`,
      [`${a + b}/${den * 2}`, `${a * b}/${den}`, `${a + b + 1}/${den}`],
      `Bråken har samma nämnare. Vi adderar täljarna: ${a} + ${b} = ${a + b}, alltså ${a + b}/${den}.`,
    );
  }
  if (kind < 0.8) {
    const tenths = int(rand, 1, 9);
    const value = tenths / 10;
    return textQuestion(rand, `Skriv ${fmt(value)} som bråk med nämnaren 10.`, `${tenths}/10`, [`${tenths}/100`, `${tenths + 1}/10`, `${tenths * 10}/10`], `${fmt(value)} betyder ${tenths} tiondelar, alltså ${tenths}/10.`);
  }
  const den = pick(rand, [4, 5, 8, 10]);
  const num = int(rand, 1, den - 1);
  const whole = int(rand, 20, 80);
  const amount = (whole * num) / den;
  return numericQuestion(rand, `Vad är ${num}/${den} av ${whole}?`, amount, `${whole} ÷ ${den} = ${fmt(whole / den)}, sedan · ${num} = ${fmt(amount)}.`, [1, 2, 3.5, 5]);
}

function percent(rand, band) {
  if (band === 'gym') {
    const before = int(rand, 200, 2400);
    const change = pick(rand, [5, 8, 12, 15, 25, 30]);
    const after = Math.round(before * (1 + change / 100));
    return numericQuestion(rand, `Priset ${before} kr höjs med ${change} %. Vad blir det nya priset?`, after, `Förändringsfaktorn är 1 + ${change}/100 = ${fmt(1 + change / 100)}. ${before} · ${fmt(1 + change / 100)} = ${after} kr.`, [10, 20, 25, 50]);
  }
  const whole = pick(rand, [80, 120, 200, 240, 400, 500, 650]);
  const p = pick(rand, [5, 10, 15, 20, 25, 40, 75]);
  const answer = (whole * p) / 100;
  return numericQuestion(rand, `Hur mycket är ${p} % av ${whole}?`, answer, `${p} % = ${p}/100. ${whole} · ${p}/100 = ${fmt(answer)}.`, [1, 2, 5, 10]);
}

function percentChange(rand) {
  const before = int(rand, 120, 2400);
  const p = pick(rand, [5, 10, 15, 20, 25, 30, 40]);
  const after = Math.round(before * (1 - p / 100));
  return numericQuestion(rand, `En vara kostar ${before} kr och sänks med ${p} %. Vad kostar den efter sänkningen?`, after, `Förändringsfaktorn är 1 − ${p}/100 = ${fmt(1 - p / 100)}. ${before} · ${fmt(1 - p / 100)} = ${after} kr.`, [10, 25, 50, 100]);
}

function numberSense(rand, band) {
  if (band === 'lag') {
    const a = int(rand, 1, 18);
    const b = int(rand, 1, 18);
    const kind = rand();
    if (kind < 0.4) {
      return numericQuestion(rand, `Vilket tal är störst: ${a} eller ${b}?`, Math.max(a, b), `${Math.max(a, b)} är störst. Talet längre till höger på tallinjen är större.`, [1, 2, 3]);
    }
    if (kind < 0.7) {
      return numericQuestion(rand, `Vilket tal kommer efter ${a}?`, a + 1, `Efter ${a} kommer ${a + 1}. Varje steg åt höger ökar talet med 1.`, [1, 2, 3]);
    }
    return numericQuestion(rand, `Vilket tal kommer före ${a + 2}?`, a + 1, `Före ${a + 2} kommer ${a + 1}.`, [1, 2, 3]);
  }
  const n = int(rand, 120, 980);
  const hundreds = Math.floor(n / 100) * 100;
  const tens = Math.floor(n / 10) * 10;
  if (rand() < 0.5) {
    return numericQuestion(rand, `Vilket värde har hundratalssiffran i ${n}?`, hundreds, `Hundratalssiffran i ${n} är ${Math.floor(n / 100)}, alltså ${hundreds}.`, [10, 50, 100]);
  }
  return numericQuestion(rand, `Avrunda ${n} till närmaste tiotal.`, tens, `${n} ligger närmast ${tens} på tallinjen.`, [1, 2, 5, 10]);
}

function rounding(rand, band) {
  const n = int(rand, 120, 980);
  const nearest = band === 'lag' ? 10 : pick(rand, [10, 100]);
  const rounded = Math.round(n / nearest) * nearest;
  return numericQuestion(rand, `Avrunda ${n} till närmaste ${nearest === 10 ? 'tiotal' : 'hundratal'}.`, rounded, `${n} ligger närmast ${rounded}.`, [1, 2, 5, 10]);
}

function units(rand) {
  const kind = rand();
  if (kind < 0.34) {
    const meters = int(rand, 2, 14);
    return numericQuestion(rand, `Hur många centimeter är ${meters} meter?`, meters * 100, `1 meter är 100 centimeter, så ${meters} · 100 = ${meters * 100} cm.`, [10, 50, 100]);
  }
  if (kind < 0.67) {
    const kilos = int(rand, 2, 14);
    return numericQuestion(rand, `Hur många gram är ${kilos} kilogram?`, kilos * 1000, `1 kilogram är 1 000 gram, så ${kilos} · 1 000 = ${kilos * 1000} g.`, [100, 500, 1000]);
  }
  const liters = int(rand, 2, 14);
  return numericQuestion(rand, `Hur många milliliter är ${liters} liter?`, liters * 1000, `1 liter är 1 000 milliliter, så ${liters} · 1 000 = ${liters * 1000} ml.`, [100, 500, 1000]);
}

function shapeBasics(rand) {
  const n = int(rand, 2, 9);
  const kind = rand();
  if (kind < 0.25) {
    return numericQuestion(rand, `Hur många hörn har ${n} trianglar tillsammans?`, n * 3, `Varje triangel har 3 hörn, så ${n} · 3 = ${n * 3}.`, [1, 2, 3]);
  }
  if (kind < 0.5) {
    return numericQuestion(rand, `Hur många sidor har ${n} kvadrater tillsammans?`, n * 4, `Varje kvadrat har 4 sidor, så ${n} · 4 = ${n * 4}.`, [1, 2, 4]);
  }
  if (kind < 0.75) {
    return numericQuestion(rand, `En kvadrat har sidan ${n} cm. Vilken omkrets har den?`, n * 4, `Omkretsen är summan av sidorna: 4 · ${n} = ${n * 4} cm.`, [1, 2, 3]);
  }
  return numericQuestion(rand, `En rektangel har sidorna ${n} cm och ${n + 1} cm. Vilken omkrets har den?`, 2 * (2 * n + 1), `Omkretsen är 2 · (${n} + ${n + 1}) = ${2 * (2 * n + 1)} cm.`, [2, 4, 6]);
}

function angles(rand) {
  const kind = rand();
  if (kind < 0.4) {
    const angle = int(rand, 10, 80);
    return numericQuestion(rand, `Två vinklar är tillsammans 90 grader. Den ena är ${angle} grader. Hur stor är den andra?`, 90 - angle, `90 − ${angle} = ${90 - angle} grader.`, [1, 5, 10]);
  }
  if (kind < 0.7) {
    const angle = int(rand, 100, 170);
    return numericQuestion(rand, `Två vinklar på en rät linje är tillsammans 180 grader. Den ena är ${angle} grader. Hur stor är den andra?`, 180 - angle, `180 − ${angle} = ${180 - angle} grader.`, [1, 5, 10]);
  }
  const sides = int(rand, 3, 6);
  return numericQuestion(rand, `Hur stor är vinkelsumman i en ${sides}-hörning?`, (sides - 2) * 180, `Vinkelsumman är (${sides} − 2) · 180 = ${(sides - 2) * 180} grader.`, [180, 90, 360]);
}

function geometry(rand, band = 'mellan') {
  if (band === 'lag') return shapeBasics(rand);
  const kind = rand();
  if (kind < 0.4) {
    const b = int(rand, 4, 15);
    const h = int(rand, 3, 12);
    return numericQuestion(rand, `En rektangel har sidorna ${b} cm och ${h} cm. Vilken area har den?`, b * h, `Area = längd · bredd = ${b} · ${h} = ${b * h} cm².`, [1, 2, 3, 5]);
  }
  if (kind < 0.7) {
    const b = int(rand, 4, 14);
    const h = int(rand, 4, 12);
    return numericQuestion(rand, `En triangel har basen ${b} cm och höjden ${h} cm. Vilken area har den?`, (b * h) / 2, `Area = bas · höjd / 2 = ${b} · ${h} / 2 = ${fmt((b * h) / 2)} cm².`, [1, 2, 3, 4]);
  }
  const r = int(rand, 2, 9);
  const area = Math.PI * r * r;
  return numericQuestion(rand, `En cirkel har radien ${r} cm. Vilken area har den (avrunda till en decimal)?`, area, `Area = π · r² = π · ${r}² ≈ ${fmt(area)} cm².`, [1, 2, 5, 10]);
}

function volume(rand) {
  const a = int(rand, 2, 8);
  const b = int(rand, 2, 8);
  const c = int(rand, 2, 8);
  return numericQuestion(rand, `En låda har måtten ${a} cm × ${b} cm × ${c} cm. Vilken volym har den?`, a * b * c, `Volym = ${a} · ${b} · ${c} = ${a * b * c} cm³.`, [2, 4, 6, 12]);
}

function scale(rand) {
  const factor = pick(rand, [2, 5, 10, 50]);
  const real = int(rand, 3, 12) * factor;
  return numericQuestion(rand, `Skalan är 1:${factor}. En sträcka på ritningen är ${real / factor} cm. Hur lång är den i verkligheten (i cm)?`, real, `Skala 1:${factor} betyder att 1 cm på ritningen är ${factor} cm i verkligheten. ${real / factor} · ${factor} = ${real} cm.`);
}

function algebraEvaluate(rand) {
  const x = int(rand, 2, 9);
  const k = int(rand, 2, 7);
  const m = int(rand, -6, 9);
  const answer = k * x + m;
  return numericQuestion(rand, `Beräkna värdet av ${k}x ${m >= 0 ? '+' : '−'} ${Math.abs(m)} då x = ${x}.`, answer, `Sätt in x = ${x}: ${k} · ${x} ${m >= 0 ? '+' : '−'} ${Math.abs(m)} = ${answer}.`);
}

function solveLinear(rand) {
  const x = int(rand, 2, 12);
  const a = int(rand, 2, 9);
  const b = int(rand, 1, 20);
  return numericQuestion(rand, `Lös ekvationen ${a}x + ${b} = ${a * x + b}.`, x, `Subtrahera ${b} från båda sidor: ${a}x = ${a * x}. Dividera med ${a}: x = ${x}.`, [1, 2, 3]);
}

function linearFunction(rand) {
  const k = int(rand, 2, 6);
  const m = int(rand, -5, 8);
  const x = int(rand, 1, 6);
  return numericQuestion(rand, `f(x) = ${k}x ${m >= 0 ? '+' : '−'} ${Math.abs(m)}. Vad är f(${x})?`, k * x + m, `f(${x}) = ${k} · ${x} ${m >= 0 ? '+' : '−'} ${Math.abs(m)} = ${k * x + m}.`);
}

function pythagoras(rand) {
  const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];
  const base = pick(rand, triples);
  const scale = pick(rand, [1, 2, 3]);
  const [a, b, c] = base.map((n) => n * scale);
  if (rand() < 0.6) {
    return numericQuestion(rand, `En rätvinklig triangel har kateterna ${a} cm och ${b} cm. Hur lång är hypotenusan?`, c, `Pythagoras sats: a² + b² = c². ${a}² + ${b}² = ${a * a + b * b}, alltså c = √${a * a + b * b} = ${c} cm.`, [1, 2, 3, 4]);
  }
  return numericQuestion(rand, `En rätvinklig triangel har hypotenusan ${c} cm och ena kateten ${a} cm. Hur lång är den andra kateten?`, b, `Pythagoras sats: b² = c² − a² = ${c * c} − ${a * a} = ${b * b}, alltså b = √${b * b} = ${b} cm.`, [1, 2, 3, 4]);
}

function trig(rand) {
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41], [20, 21, 29]];
  const base = pick(rand, triples);
  const scale = pick(rand, [1, 2, 3]);
  const [a, b, c] = base.map((n) => n * scale);
  const kind = pick(rand, ['sin', 'cos', 'tan']);
  if (kind === 'sin') {
    const ratio = a / c;
    return numericQuestion(rand, `I en rätvinklig triangel är motstående katet ${a} cm och hypotenusan ${c} cm. Vad är sinus för vinkeln (2 decimaler)?`, ratio, `sin v = motstående / hypotenusa = ${a}/${c} ≈ ${fmt(ratio)}.`, [0.05, 0.1, 0.2]);
  }
  if (kind === 'cos') {
    const ratio = b / c;
    return numericQuestion(rand, `I en rätvinklig triangel är närliggande katet ${b} cm och hypotenusan ${c} cm. Vad är cosinus för vinkeln (2 decimaler)?`, ratio, `cos v = närliggande / hypotenusa = ${b}/${c} ≈ ${fmt(ratio)}.`, [0.05, 0.1, 0.2]);
  }
  const ratio = a / b;
  return numericQuestion(rand, `I en rätvinklig triangel är motstående katet ${a} cm och närliggande katet ${b} cm. Vad är tangens för vinkeln (2 decimaler)?`, ratio, `tan v = motstående / närliggande = ${a}/${b} ≈ ${fmt(ratio)}.`, [0.05, 0.1, 0.2]);
}

function statistics(rand) {
  const values = Array.from({ length: 5 }, () => int(rand, 2, 20));
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  return numericQuestion(rand, `Medelvärdet av talen ${values.join(', ')} är?`, mean, `Summan är ${values.reduce((s, v) => s + v, 0)}. ${values.reduce((s, v) => s + v, 0)} ÷ 5 = ${fmt(mean)}.`, [1, 2, 3, 4]);
}

function probability(rand) {
  const kind = rand();
  if (kind < 0.5) {
    const p = pick(rand, [1, 2, 3, 4, 5]);
    return textQuestion(rand, 'Du kastar en vanlig tärning. Hur stor är sannolikheten att få ett jämnt tal?', '3/6 = 1/2', ['1/6', '2/6 = 1/3', '4/6 = 2/3'], 'De jämna talen är 2, 4 och 6, alltså 3 av 6 möjliga utfall: 3/6 = 1/2.');
  }
  const red = int(rand, 2, 6);
  const blue = int(rand, 2, 6);
  return textQuestion(rand, `En påse har ${red} röda och ${blue} blå kulor. Hur stor är sannolikheten att dra en röd kula?`, `${red}/${red + blue}`, [`${blue}/${red + blue}`, `${red}/${blue}`, `${red + blue}/${red}`], `Det finns ${red} gynnsamma utfall av ${red + blue} möjliga: ${red}/${red + blue}.`);
}

function systems(rand) {
  const x = int(rand, 1, 9);
  const y = int(rand, 1, 9);
  return numericQuestion(rand, `Lös ekvationssystemet: x + y = ${x + y} och x − y = ${x - y}. Vad är x?`, x, `Addera ekvationerna: 2x = ${2 * x}, alltså x = ${x}.`, [1, 2, 3]);
}

function derivative(rand) {
  const a = int(rand, 2, 6);
  const n = int(rand, 2, 4);
  const b = int(rand, 1, 9);
  const answer = `${a * n}x^${n - 1} + ${b}`;
  return textQuestion(rand, `Derivera f(x) = ${a}x^${n} + ${b}x.`, answer, [`${a}x^${n - 1} + ${b}`, `${a * n}x^${n} + ${b}`, `${a}x^${n} + ${b}x`], `Derivatan av ${a}x^${n} är ${a * n}x^${n - 1} och derivatan av ${b}x är ${b}. Alltså ${answer}.`);
}

function integral(rand) {
  const a = int(rand, 2, 9);
  const n = int(rand, 1, 4);
  const b = int(rand, 0, 5);
  const coefficient = a % (n + 1) === 0 ? String(a / (n + 1)) : `${a}/${n + 1}`;
  const answer = `${coefficient}x^${n + 1}${b ? ` + ${b}x` : ''} + C`;
  return textQuestion(
    rand,
    `Beräkna ∫ (${a}x^${n}${b ? ` + ${b}` : ''}) dx.`,
    answer,
    [`${a}x^${n + 1} + C`, `${a * n}x^${n + 1} + C`, `${coefficient}x^${n}${b ? ` + ${b}x` : ''} + C`],
    `Integralen av x^${n} är x^${n + 1}/${n + 1}, så ${a}x^${n} blir ${coefficient}x^${n + 1}.${b ? ` Konstanten ${b} blir ${b}x.` : ''} Glöm inte + C.`,
  );
}

function complex(rand) {
  const a = int(rand, 1, 6);
  const b = int(rand, 1, 6);
  const c = int(rand, 1, 6);
  const d = int(rand, 1, 6);
  return textQuestion(rand, `Beräkna (${a} + ${b}i) + (${c} + ${d}i).`, `${a + c} + ${b + d}i`, [`${a + c} + ${b - d}i`, `${a * c} + ${b * d}i`, `${a - c} + ${b + d}i`], `Real- och imaginärdelar adderas var för sig: ${a} + ${c} = ${a + c} och ${b} + ${d} = ${b + d}.`);
}

function exponential(rand) {
  const start = pick(rand, [2000, 5000, 10000]);
  const rate = pick(rand, [5, 10, 20]);
  const years = 2;
  const value = Math.round(start * (1 + rate / 100) ** years);
  return numericQuestion(rand, `Ett kapital på ${start} kr växer med ${rate} % per år. Vad är det värt efter ${years} år?`, value, `Värdet = ${start} · ${fmt(1 + rate / 100)}² ≈ ${value} kr.`, [100, 250, 500, 1000]);
}

function time(rand) {
  const h = int(rand, 8, 20);
  const m = pick(rand, [0, 15, 30, 45]);
  const add = pick(rand, [45, 60, 90]);
  const total = h * 60 + m + add;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  return textQuestion(rand, `Klockan är ${h}.${String(m).padStart(2, '0')}. Vad är klockan om ${add} minuter?`, `${String(nh).padStart(2, '0')}.${String(nm).padStart(2, '0')}`, [`${String(nh).padStart(2, '0')}.${String((nm + 30) % 60).padStart(2, '0')}`, `${String((nh + 1) % 24).padStart(2, '0')}.${String(nm).padStart(2, '0')}`, `${String((nh + 1) % 24).padStart(2, '0')}.${String((nm + 15) % 60).padStart(2, '0')}`], `${h}.${String(m).padStart(2, '0')} plus ${add} minuter blir ${String(nh).padStart(2, '0')}.${String(nm).padStart(2, '0')}.`);
}

function money(rand) {
  const price = int(rand, 15, 95);
  const paid = 100;
  return numericQuestion(rand, `Du handlar för ${price} kr och betalar med 100 kr. Hur mycket får du tillbaka?`, paid - price, `100 − ${price} = ${paid - price} kr.`, [1, 2, 5, 10]);
}

function pattern(rand) {
  const start = int(rand, 1, 9);
  const step = int(rand, 2, 6);
  const seq = [start, start + step, start + 2 * step, start + 3 * step];
  return numericQuestion(rand, `Vilket tal kommer härnäst? ${seq.join(', ')}, …`, start + 4 * step, `Varje tal ökar med ${step}. ${seq[3]} + ${step} = ${start + 4 * step}.`, [1, 2, 3, 5]);
}

// ---------------------------------------------------------------- selection

/**
 * Ämnesregler: första elementet är ett mönster, andra en generator. Tuplen
 * skrivs ut så att mönstret inte blandas ihop med generatorn.
 * @type {Array<[RegExp, (rand: any, band?: any) => any]>}
 */
const TOPICS = [
  [/taluppfattning|jamfora tal|storleksordning/, (rand, band) => numberSense(rand, band)],
  [/avrundning|stora-tal/, (rand, band) => rounding(rand, band)],
  [/matning|enheter/, (rand) => units(rand)],
  [/positionssystem|platsvarde/, (rand, band) => numberSense(rand, band)],
  [/vinklar|vinkelsumma/, (rand) => angles(rand)],
  [/symmetri/, (rand) => shapeBasics(rand)],
  [/pythagoras/, (rand) => pythagoras(rand)],
  [/trigonometri|sinus|cosinus/, (rand) => trig(rand)],
  [/derivat|funktionsstudier/, (rand) => derivative(rand)],
  [/integral/, (rand) => integral(rand)],
  [/komplex/, (rand) => complex(rand)],
  [/ekvationssystem/, (rand) => systems(rand)],
  [/ekvation/, (rand) => solveLinear(rand)],
  [/funktion|modell|grafer|linjara/, (rand) => linearFunction(rand)],
  [/exponentiell|procent|ranta|lan|forandring/, (rand) => percentChange(rand)],
  [/brak|decimal/, (rand, band) => fractions(rand, band)],
  [/volym/, (rand) => volume(rand)],
  [/skala/, (rand) => scale(rand)],
  [/geometri|area|omkrets|vinklar|likformighet/, (rand) => geometry(rand)],
  [/statistik|medelvarde|sannolikhet/, (rand) => statistics(rand)],
  [/algebra|uttryck/, (rand) => algebraEvaluate(rand)],
  [/multiplikation/, (rand) => multiplication(rand, 'mellan')],
  [/division/, (rand) => division(rand, 'mellan')],
  [/tid|klockan/, (rand) => time(rand)],
  [/pengar/, (rand) => money(rand)],
  [/monster/, (rand) => pattern(rand)],
  [/negativa/, (rand) => negative(rand)],
];

function bandFor(area) {
  if (area.grade <= 3) return 'lag';
  if (area.grade <= 6) return 'mellan';
  return 'hog';
}

/** Generates `count` unique questions for a mathematics area. */
export function generateMathQuestions(area, count = 30) {
  const rand = rnd(String(area.key).split('').reduce((s, c) => s * 31 + c.charCodeAt(0), 7));
  const band = bandFor(area);
  const slug = area.area.slug;
  const topic = TOPICS.find(([re]) => re.test(slug))?.[1] ?? null;
  const questions = [];
  const seen = new Set();
  let guard = 0;
  while (questions.length < count && guard++ < 6000) {
    let fn;
    if (topic) fn = () => topic(rand, band);
    else if (band === 'lag') fn = pick(rand, [() => addSub(rand, 'lag'), () => multiplication(rand, 'lag'), () => time(rand), () => money(rand), () => pattern(rand)]);
    else if (band === 'mellan') fn = pick(rand, [() => addSub(rand, 'mellan'), () => multiplication(rand, 'mellan'), () => division(rand, 'mellan'), () => fractions(rand, 'mellan'), () => geometry(rand, 'mellan'), () => percent(rand, 'mellan')]);
    else fn = pick(rand, [() => solveLinear(rand), () => percentChange(rand), () => pythagoras(rand), () => linearFunction(rand), () => statistics(rand), () => geometry(rand, 'hog')]);
    const q = fn();
    if (seen.has(q.prompt)) continue;
    seen.add(q.prompt);
    questions.push({
      id: `m${questions.length + 1}`,
      difficulty: band === 'lag' ? 'grund' : band === 'mellan' ? 'medel' : 'fordjupning',
      ...q,
    });
  }
  return questions;
}

// ---------------------------------------------------------------- curated banks

const curated = {
  // Biologi 7 – Ekologi och ekosystem (30 frågor)
  'grund:g7:biologi:ekologi-ekosystem': [
    ['Vad kallas en organism som själv producerar sin näring med hjälp av fotosyntes?', ['Producent', 'Konsument', 'Nedbrytare', 'Toppkonsument'], 0, 'Producenter, som växter och alger, bildar näring genom fotosyntes och är först i näringskedjan.'],
    ['Vilken del av växten tar upp vatten och mineraler?', ['Rötterna', 'Bladen', 'Blommorna', 'Stjälken'], 0, 'Rötterna tar upp vatten och mineraler från marken och förankrar växten.'],
    ['Vad kallas processen där växter omvandlar ljusenergi till kemisk energi?', ['Fotosyntes', 'Cellandning', 'Förruttnelse', 'Transpiration'], 0, 'I fotosyntesen använder växten ljus, koldioxid och vatten för att bilda socker och syre.'],
    ['Vad äter en växtätare?', ['Växter', 'Andra djur', 'Svampar och döda växter', 'Insekter'], 0, 'Växtätare, som rådjur och harar, livnär sig på växter.'],
    ['Vilken organismgrupp bryter ner döda växtdelar och djur?', ['Nedbrytare', 'Producenter', 'Växtätare', 'Rovdjur'], 0, 'Nedbrytare, till exempel svampar och bakterier, gör om döda organismer till näringsämnen.'],
    ['I en näringskedja gräs → hare → räv, vilken är konsument av första ordningen?', ['Haren', 'Räven', 'Gräset', 'Både haren och räven'], 0, 'Haren äter producenten gräs och är därför förstahandskonsument.'],
    ['Vad händer med energin när den förs vidare i en näringskedja?', ['En del försvinner som värme', 'All energi går vidare', 'Energin fördubblas', 'Energin stannar hos producenten'], 0, 'Vid varje nivå försvinner mycket energi som värme, så näringskedjor har få nivåer.'],
    ['Vad menas med biologisk mångfald?', ['Variationen av arter och livsmiljöer', 'Antalet individer av en art', 'Mängden växter i ett område', 'Storleken på ett ekosystem'], 0, 'Biologisk mångfald handlar om variationen mellan arter, inom arter och mellan ekosystem.'],
    ['Vilken faktor begränsar ofta växters tillväxt i ett ekosystem?', ['Tillgång på ljus och vatten', 'Antalet rovdjur', 'Mängden syre i luften', 'Markens färg'], 0, 'Ljus, vatten och näringsämnen är vanliga begränsande faktorer för växter.'],
    ['Vad kallas alla individer av samma art som lever i ett område?', ['Population', 'Ekosystem', 'Biotop', 'Näringsväv'], 0, 'En population är alla individer av en art inom ett avgränsat område.'],
    ['Vad är ett ekosystem?', ['Levande organismer och deras miljö i samspel', 'Endast alla växter i ett område', 'En grupp av samma art', 'Ett område utan liv'], 0, 'Ett ekosystem består av ett samhälle av organismer och den icke-levande miljön som de samspelar med.'],
    ['Vad kallas en växts förmåga att anpassa sig till sin miljö?', ['Anpassning', 'Konkurrens', 'Symbios', 'Förruttnelse'], 0, 'Anpassningar är egenskaper som ökar organismens chans att överleva i sin miljö.'],
    ['Ett exempel på symbios är:', ['Lav som består av svamp och alg', 'En räv som äter en hare', 'Ett träd som fäller löv', 'En fisk som simmar i stim'], 0, 'I lav lever svamp och alg tillsammans och båda drar nytta av samarbetet.'],
    ['Vad händer med ekosystemet om en art försvinner helt?', ['Andra arter och näringsvävar kan påverkas', 'Ingenting händer', 'Alla andra arter ökar', 'Ekosystemet blir starkare'], 0, 'Arter är kopplade till varandra, och en försvunnen art kan påverka hela näringsväven.'],
    ['Vad kallas ett område med en viss typ av miljö, till exempel en sjö?', ['Biotop', 'Population', 'Producent', 'Näringskedja'], 0, 'En biotop är livsmiljön där en organism eller ett samhälle lever.'],
    ['Vilken av följande är en förnybar energikälla som är viktig i ekosystemet?', ['Solenergi', 'Kol', 'Olja', 'Naturgas'], 0, 'Solen är förnybar och driver fotosyntesen, som är grunden för de flesta ekosystem.'],
    ['Vad kallas djur som äter både växter och djur?', ['Allätare', 'Växtätare', 'Rovdjur', 'Nedbrytare'], 0, 'Allätare, som människan, äter både vegetabilisk och animalisk föda.'],
    ['Varför är alger viktiga i havet?', ['De producerar syre genom fotosyntes', 'De äter fiskar', 'De bryter ner berg', 'De bildar koldioxid'], 0, 'Alger står för en stor del av jordens syreproduktion och är basen i många marina näringskedjor.'],
    ['Vad menas med konkurrens i ett ekosystem?', ['Organismer tävlar om samma resurser', 'Ett djur jagar ett annat', 'Växter samarbetar om ljus', 'Svampar bryter ner löv'], 0, 'Konkurrens uppstår när flera organismer behöver samma begränsade resurser.'],
    ['Vad kallas ett diagram där flera näringskedjor kopplas samman?', ['Näringsväv', 'Stapeldiagram', 'Cirkeldiagram', 'Korsschema'], 0, 'En näringsväv visar hur flera näringskedjor hänger ihop i ett ekosystem.'],
    ['Var i näringskedjan finns den mest tillgängliga energin?', ['Hos producenterna', 'Hos toppkonsumenterna', 'Hos nedbrytarna', 'Lika mycket överallt'], 0, 'Energin minskar vid varje nivå, så producenterna har den största energimängden.'],
    ['Vilken årstid påverkar fotosyntesen mest i Sverige?', ['Sommaren', 'Hösten', 'Vintern', 'Våren'], 0, 'Sommaren ger mest ljus och värme, vilket gynnar fotosyntesen.'],
    ['Vad är en invasiv art?', ['En art som sprids snabbt och tränger ut andra arter', 'En art som nästan är utdöd', 'En art som lever i ett laboratorium', 'En art som bara lever i havet'], 0, 'Invasiva arter sprids snabbt till nya områden och kan konkurrera ut inhemska arter.'],
    ['Vad kallas mängden organiskt material som ett ekosystem kan bära?', ['Bärförmåga', 'Biomassa', 'Nettoproduktion', 'Kretslopp'], 0, 'Bärförmågan är det antal individer som en miljö kan försörja på lång sikt.'],
    ['Vilket kretslopp beskriver hur grundämnen cirkulerar i naturen?', ['Näringskretslopp', 'Vattenkraft', 'Kvävefixering', 'Fotosyntes'], 0, 'I näringskretslopp cirkulerar till exempel kol och kväve mellan levande och icke-levande naturen.'],
    ['Vad händer med döda växtdelar i en kompost?', ['Nedbrytare omvandlar dem till näring', 'De blir sten', 'De försvinner helt utan spår', 'De omvandlas till plast'], 0, 'Mikroorganismer bryter ner materialet och frigör näringsämnen som kan användas igen.'],
    ['Vilken av följande är en abiotisk faktor?', ['Temperatur', 'Rovdjur', 'Konkurrens', 'Artantal'], 0, 'Abiotiska faktorer är icke-levande, till exempel temperatur, ljus och nederbörd.'],
    ['Vad kallas det när en art försvinner från ett område?', ['Lokal utrotning', 'Migration', 'Symbios', 'Eutrofiering'], 0, 'Lokal utrotning betyder att arten inte längre finns kvar i just det området.'],
    ['Vad kan övergödning leda till i en sjö?', ['Algblomning och syrebrist', 'Ökat syreinnehåll', 'Färre näringsämnen', 'Starkare ekosystem'], 0, 'Överskott av näring ger kraftig algblomning, och när algerna bryts ner kan syret ta slut.'],
    ['Hur kan människan bidra till att skydda biologisk mångfald?', ['Skydda livsmiljöer och minska utsläpp', 'Införa fler invasiva arter', 'Torka ut våtmarker', 'Bygga fler marina anläggningar'], 0, 'Att bevara livsmiljöer och minska utsläpp och exploatering skyddar arters möjlighet att leva kvar.'],
  ],

};

/** Returns a fixed, reviewed pool for an area, or null when none exists. */
export function getCuratedQuestions(areaKey) {
  const bank = curated[areaKey];
  if (!bank) return null;
  return bank.map(([prompt, options, correctIndex, explanation], i) => ({ id: `c${i + 1}`, prompt, options, correctIndex, explanation }));
}

function stringSeed(value) {
  return [...String(value)].reduce((hash, char) => (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0, 2166136261);
}

function uniqueConcepts(areas, exclude = '') {
  return [...new Set(areas.flatMap((item) => item.concepts || []).filter((word) => word && word !== exclude))];
}

/**
 * Generated comprehension questions for a non-mathematics area. The questions
 * use the area's Lgr22 summary and key concepts, and draw distractors from
 * sibling areas so every option remains tied to the current level and subject.
 */
export function generateConceptQuestions(resolved, count = 30) {
  const current = resolved.area;
  const scope = resolved.grade;
  const siblings = (getAreas(resolved.track, scope, resolved.subject.id, resolved.levelId) || [])
    .filter((item) => item.key !== resolved.key);
  if (!siblings.length) return [];

  const concepts = current.concepts?.length ? current.concepts : [current.title];
  const siblingConcepts = uniqueConcepts(siblings);
  const siblingSummaries = siblings.map((item) => item.summary).filter(Boolean);
  const siblingTitles = siblings.map((item) => item.title).filter(Boolean);
  const rand = rnd(stringSeed(resolved.key));
  const questions = [];

  for (let i = 0; i < count; i++) {
    const variant = i % 5;
    const concept = concepts[Math.floor(i / 5) % concepts.length];
    const difficulty = i % 3 === 0 ? 'grund' : i % 3 === 1 ? 'medel' : 'fordjupning';

    if (variant === 0) {
      questions.push({
        ...textQuestion(
          rand,
          `Vilket begrepp är ett nyckelbegrepp i området "${current.title}"?`,
          concept,
          siblingConcepts.slice(0, 3),
          `${concept} är ett nyckelbegrepp i området ${current.title}.`,
        ),
        id: `k${i + 1}`,
        difficulty,
      });
      continue;
    }

    if (variant === 1) {
      questions.push({
        ...textQuestion(
          rand,
          `Vilken beskrivning passar området "${current.title}"?`,
          current.summary,
          siblingSummaries.slice(0, 3),
          `Området ${current.title} handlar om: ${current.summary}`,
        ),
        id: `k${i + 1}`,
        difficulty,
      });
      continue;
    }

    if (variant === 2) {
      questions.push({
        ...textQuestion(
          rand,
          `Vilket område beskrivs så här? "${current.summary}"`,
          current.title,
          siblingTitles.slice(0, 3),
          `Beskrivningen hör till området ${current.title}.`,
        ),
        id: `k${i + 1}`,
        difficulty,
      });
      continue;
    }

    if (variant === 3 && concepts.length >= 3) {
      const foreign = siblingConcepts[0];
      questions.push({
        ...textQuestion(
          rand,
          `Vilket begrepp hör INTE till området "${current.title}"?`,
          foreign,
          concepts.slice(0, 3),
          `${foreign} hör till ett annat område. ${concepts.slice(0, 3).join(', ')} är nyckelbegrepp i ${current.title}.`,
        ),
        id: `k${i + 1}`,
        difficulty,
      });
      continue;
    }

    questions.push({
      ...textQuestion(
        rand,
        `Vilket påstående stämmer om området "${current.title}"?`,
        `${current.title}: ${current.summary}`,
        siblings.slice(0, 3).map((item) => `${item.title}: ${item.summary}`),
        `Det korrekta påståendet beskriver ${current.title}: ${current.summary}`,
      ),
      id: `k${i + 1}`,
      difficulty,
    });
  }

  return questions;
}

/**
 * Builds a question pool of the requested size for an area key.
 * Mathematics is generated procedurally; reviewed banks are used where they
 * exist, and every other area gets curriculum-grounded comprehension questions.
 */
export function buildQuestionPool(key, count = 30) {
  const area = resolveAreaKey(key);
  if (!area) return null;
  // Grundskolan använder samma 30-frågestandard som gymnasiet: 10 frågor per
  // nivå, fyra alternativ, förklaring per alternativ och figurfrågor.
  try {
    const standard = getAreaQuiz(key);
    if (standard?.all?.length >= 30) {
      const pool = standard.all.map((question, index) => ({
        ...universalizeQuestion(question),
        id: `${key}:${question.tier}:${index + 1}`,
        difficulty: question.tier,
      }));
      return count >= pool.length ? pool : pool.slice(0, count);
    }
  } catch {
    // En ofullständig bank får aldrig sänka studieområdet – då används de
    // äldre generatorerna nedan. Matematik har ingen äldre reserv: hellre inget
    // quiz än gamla matematikfrågor.
    if (area.subject.id === 'matematik') return null;
  }
  const featured = getFeaturedQuestions(key);
  if (featured) return featured.slice(0, count).map(withUniversalFallback);
  // Matematik får aldrig falla tillbaka på de gamla procedurfrågorna.
  if (area.subject.id === 'matematik') return null;
  const teaching = buildTeachingQuestions(area, count);
  if (teaching && teaching.length >= count) return teaching.slice(0, count).map(withUniversalFallback);
  const curated = getCuratedQuestions(key);
  if (curated && curated.length >= count) return curated.map(withUniversalFallback);
  return generateConceptQuestions(area, count).map(withUniversalFallback);
}

export function hasQuestionPool(key) {
  const pool = buildQuestionPool(key, 30);
  return Boolean(pool && pool.length >= 30);
}

/**
 * Builds the short practice set shown directly in the Study view. Reviewed
 * exercises are used where they exist, so practice tests analysis rather than
 * repeating the quiz.
 */
export function buildExercises(key, count = 6) {
  const featured = getFeaturedExercises(key);
  if (featured) return featured.slice(0, count).map(withUniversalFallback);
  const area = resolveAreaKey(key);
  if (area && area.subject.id !== 'matematik') {
    const teaching = buildTeachingExercises(area, count);
    if (teaching?.length) return teaching;
  }
  return (buildQuestionPool(key, count) ?? []).map((question) => withUniversalFallback({ ...question, type: universalType(question.type) }));
}
