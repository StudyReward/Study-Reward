/**
 * Förklaringsbilder för teorikapitlen.
 *
 * Varje teoriområde får en bild som visar kapitlets egna begrepp i en struktur
 * som passar ämnet: kretslopp i biologin, partikelmodell i kemin, krafter i
 * fysiken, koordinatsystem i matematiken, tidslinje i historien, karta i
 * geografin, flöde i samhällskunskapen och så vidare.
 *
 * Bilderna byggs av kapitlets titel och begrepp, så de skiljer sig mellan
 * områden men är alltid desamma för samma område. Ingen extern bildfil behövs:
 * allt är SVG med svenska beteckningar.
 */

const FONT = 'font-family="system-ui,Segoe UI,Arial,sans-serif"';
const W = 340;
const H = 210;

/** Färg per ämnesfamilj – dämpad rosa/vinröd/grön/blå palett som passar appen. */
const PALETTES = {
  biologi: { bg: '#f4faf4', line: '#7cae86', ink: '#2e5c3c', soft: '#e2f1e5', accent: '#c46a86' },
  kemi: { bg: '#f7f4fb', line: '#9a7fc0', ink: '#4a3670', soft: '#ece4f7', accent: '#c46a86' },
  fysik: { bg: '#f4f7fb', line: '#6e93c4', ink: '#2d4a72', soft: '#e2ebf6', accent: '#b4556f' },
  matematik: { bg: '#fbf5f7', line: '#c07f97', ink: '#7a2f48', soft: '#f6e4ea', accent: '#8f4c8f' },
  svenska: { bg: '#fdf6f8', line: '#c98ca0', ink: '#7d3348', soft: '#f9e7ec', accent: '#9a6bb0' },
  sprak: { bg: '#f6f7fc', line: '#8892c8', ink: '#3a4380', soft: '#e6e9f7', accent: '#c46a86' },
  historia: { bg: '#fbf6f1', line: '#bd9670', ink: '#6f4a28', soft: '#f4e8da', accent: '#a8556f' },
  geografi: { bg: '#f2f8f7', line: '#6fa79f', ink: '#2f5f59', soft: '#dff0ed', accent: '#b4556f' },
  samhalle: { bg: '#f8f5fa', line: '#a98bbd', ink: '#5a3a6b', soft: '#efe6f5', accent: '#c46a86' },
  religion: { bg: '#faf6f8', line: '#b98fa6', ink: '#6b3450', soft: '#f4e6ee', accent: '#7d9c6a' },
  yrke: { bg: '#f6f8fa', line: '#8fa3b5', ink: '#3b4f61', soft: '#e5ecf1', accent: '#b4556f' },
};

const DEFAULT_PALETTE = { bg: '#fbf6f8', line: '#b98fa6', ink: '#6b3450', soft: '#f4e6ee', accent: '#c46a86' };

function escapeXml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function hash(value) {
  let h = 0;
  for (let i = 0; i < String(value).length; i += 1) h = (h * 31 + String(value).charCodeAt(i)) % 100000;
  return h;
}

/** Kort etikett som får plats i bilden. */
function shortLabel(value, max = 18) {
  let text = String(value ?? '').trim();
  text = text.replace(/\s*\([^)]*\)\s*$/, '').trim();
  if (text.charAt(0) === text.charAt(0).toLowerCase()) text = text.charAt(0).toUpperCase() + text.slice(1);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(' ');
  return `${(space > 8 ? cut.slice(0, space) : cut).trim()}…`;
}

function firstSentence(text, max = 150) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const end = clean.search(/[.!?](\s|$)/);
  const sentence = end === -1 ? clean : clean.slice(0, end + 1);
  return sentence.length > max ? `${sentence.slice(0, max - 1).trim()}…` : sentence;
}

/** Väljer diagramtyp utifrån ämne och kapitlets titel. */
function familyFor(subjectId, title) {
  const id = String(subjectId ?? '').toLowerCase();
  const t = String(title ?? '').toLowerCase();

  // Matematiken har egna diagram för geometri, tallinje och statistik.
  if (id.startsWith('matematik')) {
    if (/geometri|form|cirkel|triangel|vinkel|area|volym|symmetri|kropp|skala/.test(t)) return 'shapes';
    if (/statistik|sannolikhet|diagram|medel|median|spridning|lägesmått|tabell/.test(t)) return 'bars';
    if (/tal|siff|addition|subtraktion|multiplikation|division|bråk|procent|decimal|tallinje|negativ|överslag|rimlighet/.test(t)) return 'numberline';
    return 'axis';
  }

  // Yrkes- och estetiska ämnen där formen är själva innehållet.
  if (/^(arkitektur|konstruktion|design|byggnadsverk|hallbart-samhallsbyggande)/.test(id)) return 'shapes';
  if (/^(fordon|produktionsmetoder|automatiserade|hallbar-produktion)/.test(id)) return 'flow';
  if (id === 'litteratur' || id === 'latin') return 'textmap';

  // Starka ledtrådar i kapitlets titel som gäller oavsett ämne.
  if (/\bkarta\b|\bkartor\b/.test(t)) return 'map';
  if (/tidslinje|revolution|medeltid|antiken|världskrig|forntid/.test(t)) return 'timeline';
  if (/kretslopp|näringskedja|näringsväv/.test(t)) return 'cycle';
  if (/partikelmodell|atommodell|molekylmodell/.test(t)) return 'particles';
  if (/religion|etik|livsåskådning|moral/.test(t)) return 'venn';
  if (/dialog|samtal/.test(t)) return 'dialogue';

  // Ämnets standardbild: den struktur som ämnet oftast använder.
  if (id.startsWith('biologi') || id === 'naturkunskap') return 'cycle';
  if (id.startsWith('kemi')) return 'particles';
  if (id.startsWith('fysik')) return 'vector';
  if (id.startsWith('svenska') || id.startsWith('estetiska')) return 'textmap';
  if (id.startsWith('engelska') || id.startsWith('moderna') || id.includes('sprak')) return 'dialogue';
  if (id.startsWith('historia')) return 'timeline';
  if (id.startsWith('geografi') || id.startsWith('samhalle-geografi')) return 'map';
  if (id.startsWith('samhall') || id.startsWith('sociologi') || id.startsWith('juridik') || id.startsWith('foretag') || id.startsWith('entreprenor') || id.startsWith('psykologi') || id.startsWith('filosofi')) return 'flow';
  if (id.startsWith('religion')) return 'venn';
  if (id.startsWith('programmering') || id.startsWith('webbutveckling') || id.startsWith('informationsteknik')) return 'flow';
  if (id.startsWith('yrke') || id.includes('teknik') || id.startsWith('idrott') || id.startsWith('medie') || id.startsWith('bf-') || id.startsWith('humaniora')) return 'flow';
  return 'conceptmap';
}

function paletteFor(family, subjectId) {
  const id = String(subjectId ?? '').toLowerCase();
  if (id.startsWith('biologi') || id === 'naturkunskap') return PALETTES.biologi;
  if (id.startsWith('kemi')) return PALETTES.kemi;
  if (id.startsWith('fysik')) return PALETTES.fysik;
  if (id.startsWith('matematik')) return PALETTES.matematik;
  if (id.startsWith('svenska')) return PALETTES.svenska;
  if (id.startsWith('engelska') || id.startsWith('moderna') || id.includes('sprak')) return PALETTES.sprak;
  if (id.startsWith('historia')) return PALETTES.historia;
  if (id.startsWith('geografi') || id.startsWith('samhalle-geografi')) return PALETTES.geografi;
  if (id.startsWith('religion')) return PALETTES.religion;
  if (id.startsWith('samhall') || id.startsWith('sociologi')) return PALETTES.samhalle;
  if (id.startsWith('yrke') || id.includes('teknik')) return PALETTES.yrke;
  const byFamily = {
    cycle: PALETTES.biologi, particles: PALETTES.kemi, vector: PALETTES.fysik,
    axis: PALETTES.matematik, shapes: PALETTES.matematik, numberline: PALETTES.matematik,
    bars: PALETTES.matematik, textmap: PALETTES.svenska, dialogue: PALETTES.sprak,
    timeline: PALETTES.historia, map: PALETTES.geografi, flow: PALETTES.samhalle,
    venn: PALETTES.religion,
  };
  return byFamily[family] ?? DEFAULT_PALETTE;
}

// ---------------------------------------------------------------- diagramtyper

function frame(p, inner, label) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(label)}" ${FONT} style="width:100%;height:auto;display:block">
    <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="12" fill="${p.bg}" stroke="${p.soft}"/>
    ${inner}
  </svg>`;
}

function cycle(p, labels, title) {
  const cx = 170;
  const cy = 112;
  const rx = 106;
  const ry = 62;
  const spots = [
    { x: cx, y: cy - ry },
    { x: cx + rx, y: cy },
    { x: cx, y: cy + ry },
    { x: cx - rx, y: cy },
  ];
  const nodes = spots.slice(0, Math.min(4, labels.length)).map((spot, index) => `
    <g>
      <rect x="${spot.x - 46}" y="${spot.y - 15}" width="92" height="30" rx="15" fill="#ffffff" stroke="${p.line}" stroke-width="1.6"/>
      <text x="${spot.x}" y="${spot.y + 4}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(labels[index])}</text>
    </g>`).join('');
  const arrows = spots.slice(0, Math.min(4, labels.length)).map((spot, index, all) => {
    const next = all[(index + 1) % all.length];
    const mx = (spot.x + next.x) / 2;
    const my = (spot.y + next.y) / 2;
    const dx = next.x - spot.x;
    const dy = next.y - spot.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const startX = spot.x + ux * 48;
    const startY = spot.y + uy * 18;
    const endX = mx - uy * 0 + ux * 12;
    const endY = my + uy * 4;
    const wing = 5;
    return `<g stroke="${p.line}" stroke-width="1.6" fill="none">
      <path d="M${startX} ${startY} Q${mx} ${my} ${endX} ${endY}"/>
      <path d="M${endX - ux * wing - uy * wing} ${endY - uy * wing + ux * wing} L${endX} ${endY} L${endX - ux * wing + uy * wing} ${endY - uy * wing - ux * wing}" fill="${p.line}" stroke="none"/>
    </g>`;
  }).join('');
  return frame(p, `
    <text x="${cx}" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – delarna påverkar varandra</text>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${p.soft}" stroke-width="1.2" stroke-dasharray="4 5"/>
    ${arrows}
    ${nodes}
    <circle cx="${cx}" cy="${cy}" r="4" fill="${p.accent}" opacity="0.6"/>`, `Kretslopp med begreppen ${labels.join(', ')}`);
}

function particles(p, labels, title) {
  const atoms = [
    { x: 96, y: 78, r: 15, label: labels[0] },
    { x: 172, y: 62, r: 12, label: labels[1] },
    { x: 150, y: 132, r: 14, label: labels[2] },
    { x: 236, y: 112, r: 12, label: labels[3] },
  ].filter((atom) => atom.label);
  const circles = atoms.map((atom) => `
    <circle cx="${atom.x}" cy="${atom.y}" r="${atom.r}" fill="${p.soft}" stroke="${p.line}" stroke-width="1.8"/>
    <circle cx="${atom.x - atom.r / 3}" cy="${atom.y - atom.r / 3}" r="${atom.r / 4}" fill="#ffffff" opacity="0.8"/>`).join('');
  const bonds = [
    [0, 1], [0, 2], [1, 3], [2, 3],
  ].filter(([a, b]) => atoms[a] && atoms[b]).map(([a, b]) => `
    <line x1="${atoms[a].x}" y1="${atoms[a].y}" x2="${atoms[b].x}" y2="${atoms[b].y}" stroke="${p.line}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.85"/>`).join('');
  const tags = atoms.map((atom, i) => {
    const left = atom.x < 170;
    const tx = left ? atom.x - atom.r - 6 : atom.x + atom.r + 6;
    return `<text x="${tx}" y="${atom.y + 3}" text-anchor="${left ? 'end' : 'start'}" font-size="9" fill="${p.ink}">${escapeXml(labels[i])}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="22" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – partiklar och bindningar</text>
    <rect x="34" y="34" width="272" height="158" rx="10" fill="#ffffff" opacity="0.55" stroke="${p.soft}"/>
    ${bonds}
    ${circles}
    ${tags}`, `Partikelmodell för ${labels.join(', ')}`);
}

function vector(p, labels, title) {
  const arrows = [
    { x1: 150, y1: 100, x2: 150, y2: 170, label: labels[0] ?? '' },
    { x1: 150, y1: 100, x2: 236, y2: 70, label: labels[1] ?? '' },
    { x1: 150, y1: 100, x2: 74, y2: 74, label: labels[2] ?? '' },
    { x1: 150, y1: 100, x2: 228, y2: 142, label: labels[3] ?? '' },
  ].filter((arrow) => arrow.label);
  const drawn = arrows.map((arrow) => {
    const dx = arrow.x2 - arrow.x1;
    const dy = arrow.y2 - arrow.y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const wing = 7;
    return `<g stroke="${p.line}" stroke-width="2" fill="none">
      <line x1="${arrow.x1}" y1="${arrow.y1}" x2="${arrow.x2}" y2="${arrow.y2}"/>
      <path d="M${arrow.x2 - ux * wing - uy * wing} ${arrow.y2 - uy * wing + ux * wing} L${arrow.x2} ${arrow.y2} L${arrow.x2 - ux * wing + uy * wing} ${arrow.y2 - uy * wing - ux * wing}" fill="${p.line}" stroke="none"/>
    </g>
    <text x="${arrow.x2 + ux * 16}" y="${arrow.y2 + uy * 12 + 3}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(arrow.label)}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="22" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – krafter och storheter</text>
    <line x1="30" y1="180" x2="310" y2="180" stroke="${p.line}" stroke-width="1.6"/>
    <rect x="124" y="82" width="52" height="36" rx="6" fill="${p.soft}" stroke="${p.line}" stroke-width="1.8"/>
    <text x="150" y="105" text-anchor="middle" font-size="9" fill="${p.ink}">objekt</text>
    ${drawn}`, `Kraftbild för ${labels.join(', ')}`);
}

function axis(p, labels, title) {
  const pts = [
    { x: 70, y: 158 }, { x: 130, y: 134 }, { x: 190, y: 100 }, { x: 258, y: 62 },
  ];
  const curve = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x} ${pt.y}`).join(' ');
  const dots = pts.slice(0, Math.min(4, labels.length)).map((pt, i) => {
    const anchorEnd = pt.x > 232;
    return `
    <circle cx="${pt.x}" cy="${pt.y}" r="4" fill="${p.accent}"/>
    <text x="${pt.x + (anchorEnd ? -6 : 6)}" y="${pt.y - 8}" text-anchor="${anchorEnd ? 'end' : 'start'}" font-size="9" fill="${p.ink}">${escapeXml(labels[i])}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="22" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – samband i ett diagram</text>
    <line x1="52" y1="180" x2="300" y2="180" stroke="${p.line}" stroke-width="1.8"/>
    <line x1="52" y1="180" x2="52" y2="40" stroke="${p.line}" stroke-width="1.8"/>
    <text x="300" y="196" text-anchor="end" font-size="8" fill="${p.ink}" opacity="0.7">x</text>
    <text x="40" y="46" text-anchor="start" font-size="8" fill="${p.ink}" opacity="0.7">y</text>
    <path d="M52 180 L70 158 L130 134 L190 100 L258 62" fill="none" stroke="${p.line}" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.7"/>
    <path d="${curve}" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
    ${dots}`, `Koordinatsystem som visar ${labels.join(', ')}`);
}

function shapes(p, labels, title) {
  const cells = [
    { x: 64, kind: 'square' }, { x: 136, kind: 'circle' },
    { x: 208, kind: 'triangle' }, { x: 280, kind: 'rect' },
  ].slice(0, Math.min(4, labels.length));
  const drawn = cells.map((cell, i) => {
    const shape = cell.kind === 'square'
      ? `<rect x="${cell.x - 24}" y="62" width="48" height="48" rx="3" fill="#ffffff" stroke="${p.line}" stroke-width="1.8"/>`
      : cell.kind === 'circle'
        ? `<circle cx="${cell.x}" cy="86" r="25" fill="#ffffff" stroke="${p.line}" stroke-width="1.8"/>`
        : cell.kind === 'triangle'
          ? `<path d="M${cell.x} 59 L${cell.x + 26} 111 L${cell.x - 26} 111 Z" fill="#ffffff" stroke="${p.line}" stroke-width="1.8"/>`
          : `<rect x="${cell.x - 28}" y="70" width="56" height="34" rx="3" fill="#ffffff" stroke="${p.line}" stroke-width="1.8"/>`;
    return `${shape}
      <text x="${cell.x}" y="128" text-anchor="middle" font-size="8.5" fill="${p.ink}">${escapeXml(shortLabel(labels[i], 14))}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – former, mått och vinklar</text>
    ${drawn}
    <line x1="28" y1="146" x2="312" y2="146" stroke="${p.soft}" stroke-width="1.2"/>
    <text x="170" y="172" text-anchor="middle" font-size="8" fill="${p.ink}" opacity="0.7">Jämför formerna: sidor, hörn, vinklar och area</text>`,
  `Former som visar ${labels.join(', ')}`);
}

function numberline(p, labels, title) {
  const ticks = Array.from({ length: 11 }, (_, i) => i);
  const x0 = 40;
  const step = 24;
  const y = 118;
  const tickMarks = ticks.map((n) => `
    <line x1="${x0 + n * step}" y1="${y - 4}" x2="${x0 + n * step}" y2="${y + 4}" stroke="${p.line}" stroke-width="1.2"/>
    <text x="${x0 + n * step}" y="${y + 18}" text-anchor="middle" font-size="7.5" fill="${p.ink}" opacity="0.7">${n}</text>`).join('');
  const marks = labels.slice(0, 4).map((label, i) => {
    const px = x0 + (2 + i * 2.4) * step;
    const above = i % 2 === 0;
    return `
    <circle cx="${px}" cy="${y}" r="5" fill="${p.accent}"/>
    <line x1="${px}" y1="${above ? y - 8 : y + 8}" x2="${px}" y2="${above ? y - 26 : y + 26}" stroke="${p.line}" stroke-width="1.1"/>
    <text x="${px}" y="${above ? y - 32 : y + 40}" text-anchor="middle" font-size="8.5" fill="${p.ink}">${escapeXml(shortLabel(label, 14))}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – steg på tallinjen</text>
    <line x1="${x0 - 8}" y1="${y}" x2="${x0 + 10 * step + 12}" y2="${y}" stroke="${p.line}" stroke-width="2"/>
    <path d="M${x0 + 10 * step + 20} ${y} L${x0 + 10 * step + 12} ${y - 4} L${x0 + 10 * step + 12} ${y + 4} Z" fill="${p.line}"/>
    ${tickMarks}
    ${marks}`,
  `Tallinje som visar ${labels.join(', ')}`);
}

function bars(p, labels, title) {
  const rows = labels.slice(0, 4);
  const values = [64, 96, 48, 80];
  const drawn = rows.map((label, i) => {
    const y = 52 + i * 34;
    return `
      <text x="118" y="${y + 14}" text-anchor="end" font-size="8.5" fill="${p.ink}">${escapeXml(shortLabel(label, 16))}</text>
      <rect x="126" y="${y}" width="${values[i]}" height="20" rx="4" fill="${i % 2 ? p.soft : p.accent}" opacity="${i % 2 ? 1 : 0.75}" stroke="${p.line}" stroke-width="1.1"/>`;
  }).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – jämför med staplar</text>
    <line x1="126" y1="42" x2="126" y2="186" stroke="${p.line}" stroke-width="1.4"/>
    <line x1="126" y1="186" x2="292" y2="186" stroke="${p.line}" stroke-width="1.4"/>
    ${drawn}
    <text x="296" y="196" text-anchor="end" font-size="7.5" fill="${p.ink}" opacity="0.7">större stapel = större värde</text>`,
  `Stapeldiagram över ${labels.join(', ')}`);
}

function textmap(p, labels, title) {
  const boxes = labels.slice(0, 4);
  const rows = boxes.map((label, i) => {
    const y = 40 + i * 38;
    const width = 230 - i * 10;
    return `
      <rect x="${56 + i * 5}" y="${y}" width="${width}" height="30" rx="7" fill="#ffffff" stroke="${p.line}" stroke-width="1.5"/>
      <text x="${66 + i * 5}" y="${y + 19}" font-size="9" fill="${p.ink}">${i + 1}. ${escapeXml(label)}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – ordning och struktur</text>
    <rect x="44" y="34" width="252" height="162" rx="10" fill="${p.bg}" stroke="${p.soft}"/>
    ${rows}`, `Strukturmodell för ${labels.join(', ')}`);
}

function dialogue(p, labels, title) {
  const left = labels.slice(0, 2);
  const right = labels.slice(2, 4);
  const bubbles = (items, x, y, anchor, fill) => items.map((label, i) => `
    <g>
      <rect x="${x}" y="${y + i * 46}" width="122" height="38" rx="12" fill="${fill}" stroke="${p.line}" stroke-width="1.4"/>
      <text x="${anchor}" y="${y + i * 46 + 23}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(label)}</text>
    </g>`).join('');
  return frame(p, `
    <text x="170" y="22" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – språk i samspel</text>
    <circle cx="70" cy="46" r="12" fill="${p.soft}" stroke="${p.line}"/>
    <circle cx="270" cy="46" r="12" fill="#ffffff" stroke="${p.line}"/>
    ${bubbles(left, 16, 68, 77, '#ffffff')}
    ${bubbles(right, 200, 92, 261, p.soft)}
    <path d="M120 52 Q170 40 220 52" fill="none" stroke="${p.line}" stroke-width="1.3" stroke-dasharray="3 3"/>`, `Samtal som visar ${labels.join(', ')}`);
}

function timeline(p, labels, title) {
  const items = labels.slice(0, 4);
  const step = 236 / Math.max(items.length - 1, 1);
  const nodes = items.map((label, i) => {
    const x = 52 + i * step;
    const above = i % 2 === 0;
    return `
      <circle cx="${x}" cy="112" r="5.5" fill="${p.accent}"/>
      <line x1="${x}" y1="${above ? 70 : 112}" x2="${x}" y2="${above ? 107 : 117}" stroke="${p.line}" stroke-width="1.2"/>
      <text x="${x}" y="${above ? 62 : 140}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(label)}</text>`;
  }).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – i tidsordning</text>
    <line x1="34" y1="112" x2="306" y2="112" stroke="${p.line}" stroke-width="2"/>
    ${nodes}
    <text x="34" y="176" font-size="8" fill="${p.ink}" opacity="0.65">tidigare</text>
    <text x="306" y="176" text-anchor="end" font-size="8" fill="${p.ink}" opacity="0.65">senare</text>`, `Tidslinje med ${labels.join(', ')}`);
}

function map(p, labels, title) {
  const regions = [
    { d: 'M52 62 C92 40, 140 52, 146 84 C152 116, 116 138, 82 130 C50 122, 34 88, 52 62 Z', x: 96, y: 92 },
    { d: 'M160 58 C204 42, 262 58, 276 92 C290 126, 246 152, 204 142 C166 132, 142 90, 160 58 Z', x: 216, y: 96 },
    { d: 'M96 142 C130 128, 186 138, 196 164 C188 186, 130 188, 106 174 C92 166, 88 150, 96 142 Z', x: 148, y: 168 },
  ].slice(0, Math.min(3, labels.length));
  const shapes = regions.map((region, i) => `
    <path d="${region.d}" fill="${i % 2 ? p.soft : '#ffffff'}" stroke="${p.line}" stroke-width="1.5" opacity="0.95"/>
    <text x="${region.x}" y="${region.y}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(labels[i])}</text>`).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – områden och mönster</text>
    <rect x="30" y="34" width="280" height="160" rx="12" fill="${p.bg}" stroke="${p.soft}"/>
    ${shapes}
    <g transform="translate(292 178)" stroke="${p.ink}" fill="${p.ink}" opacity="0.7">
      <line x1="0" y1="10" x2="0" y2="-6" stroke-width="1.4"/>
      <path d="M0 -10 L4 -3 L-4 -3 Z"/>
      <text x="-8" y="16" font-size="7">N</text>
    </g>`, `Karta över ${labels.join(', ')}`);
}

function flow(p, labels, title) {
  const items = labels.slice(0, 4);
  const nodes = items.map((label, i) => {
    const y = 46 + i * 38;
    return `
      <rect x="86" y="${y}" width="168" height="28" rx="7" fill="${i % 2 ? '#ffffff' : p.soft}" stroke="${p.line}" stroke-width="1.5"/>
      <text x="170" y="${y + 18}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(label)}</text>
      ${i < items.length - 1 ? `<path d="M170 ${y + 28} L170 ${y + 38}" stroke="${p.line}" stroke-width="1.6"/><path d="M166 ${y + 34} L170 ${y + 39} L174 ${y + 34}" fill="${p.line}" stroke="none"/>` : ''}`;
  }).join('');
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – från orsak till följd</text>
    ${nodes}`, `Flödesschema för ${labels.join(', ')}`);
}

function venn(p, labels, title) {
  const left = labels[0] ?? '';
  const right = labels[1] ?? '';
  const center = labels[2] ?? '';
  return frame(p, `
    <text x="170" y="24" text-anchor="middle" font-size="9" fill="${p.ink}" opacity="0.75">${escapeXml(shortLabel(title, 34))} – likheter och skillnader</text>
    <circle cx="128" cy="116" r="66" fill="${p.soft}" stroke="${p.line}" stroke-width="1.6" opacity="0.85"/>
    <circle cx="212" cy="116" r="66" fill="#ffffff" stroke="${p.line}" stroke-width="1.6" opacity="0.85"/>
    <text x="98" y="112" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(shortLabel(left, 14))}</text>
    <text x="242" y="112" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(shortLabel(right, 14))}</text>
    <text x="170" y="120" text-anchor="middle" font-size="8" fill="${p.ink}">${escapeXml(shortLabel(center, 12))}</text>
    <text x="170" y="196" text-anchor="middle" font-size="8" fill="${p.ink}" opacity="0.7">gemensamt i mitten</text>`, `Venn-diagram över ${labels.join(', ')}`);
}

function conceptmap(p, labels, title) {
  const spots = [
    { x: 76, y: 62, anchor: 'middle' },
    { x: 264, y: 62, anchor: 'middle' },
    { x: 76, y: 162, anchor: 'middle' },
    { x: 264, y: 162, anchor: 'middle' },
  ];
  const center = { x: 170, y: 112 };
  const nodes = spots.slice(0, Math.min(4, labels.length)).map((spot, i) => `
    <line x1="${center.x}" y1="${center.y}" x2="${spot.x}" y2="${spot.y}" stroke="${p.line}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <rect x="${spot.x - 52}" y="${spot.y - 17}" width="104" height="34" rx="10" fill="#ffffff" stroke="${p.line}" stroke-width="1.5"/>
    <text x="${spot.x}" y="${spot.y + 4}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(labels[i])}</text>`).join('');
  return frame(p, `
    <ellipse cx="${center.x}" cy="${center.y}" rx="72" ry="30" fill="${p.soft}" stroke="${p.line}" stroke-width="1.8"/>
    <text x="${center.x}" y="${center.y + 4}" text-anchor="middle" font-size="9" fill="${p.ink}">${escapeXml(shortLabel(title, 26))}</text>
    ${nodes}`, `Begreppskarta över ${labels.join(', ')}`);
}

const TEMPLATES = { cycle, particles, vector, axis, shapes, numberline, bars, textmap, dialogue, timeline, map, flow, venn, conceptmap };

// ------------------------------------------------------------------- byggaren

const CAPTIONS = {
  cycle: (title, labels) => `Bilden visar ${title.toLowerCase()} som ett kretslopp: ${labels.join(' → ')}. Varje del påverkar nästa, och därför måste du kunna hela kedjan – inte bara ett begrepp i taget.`,
  particles: (title, labels) => `Bilden visar ${title.toLowerCase()} på partikelnivå. Cirklarna är partiklar och de streckade linjerna visar hur de binds samman: ${labels.join(', ')}.`,
  vector: (title, labels) => `Bilden visar ${title.toLowerCase()} med krafter och storheter som pilar. Pilarnas riktning är lika viktig som storleken: ${labels.join(', ')}.`,
  axis: (title, labels) => `Bilden visar ${title.toLowerCase()} i ett koordinatsystem. Punkterna och kurvan visar sambandet mellan storheterna: ${labels.join(', ')}.`,
  shapes: (title, labels) => `Bilden visar ${title.toLowerCase()} som former att jämföra: ${labels.join(', ')}. Sidor, hörn, vinklar och area är det du ska kunna beskriva.`,
  numberline: (title, labels) => `Bilden visar ${title.toLowerCase()} på en tallinje: ${labels.join(', ')}. Varje markering är ett steg, och riktningen på tallinjen visar vad som blir större eller mindre.`,
  bars: (title, labels) => `Bilden visar ${title.toLowerCase()} i ett stapeldiagram: ${labels.join(', ')}. Staplarnas längd gör det lätt att jämföra värden som annars bara är siffror.`,
  textmap: (title, labels) => `Bilden visar hur ${title.toLowerCase()} är uppbyggt, del för del i rätt ordning: ${labels.join(' → ')}. Strukturen är det du ska kunna återanvända i ditt eget arbete.`,
  dialogue: (title, labels) => `Bilden visar ${title.toLowerCase()} som ett samtal där varje replik har en funktion: ${labels.join(', ')}. Lägg märke till vad motparten svarar och varför.`,
  timeline: (title, labels) => `Bilden visar ${title.toLowerCase()} i tidsordning: ${labels.join(' → ')}. Ordningen förklarar varför händelserna hänger ihop.`,
  map: (title, labels) => `Bilden visar ${title.toLowerCase()} som områden på en karta: ${labels.join(', ')}. Mönstren på kartan är det du ska kunna förklara med begrepp.`,
  flow: (title, labels) => `Bilden visar ${title.toLowerCase()} som en kedja från orsak till följd: ${labels.join(' → ')}. Varje steg är en förutsättning för nästa.`,
  venn: (title, labels) => `Bilden visar ${title.toLowerCase()} som två överlappande områden: ${labels.join(', ')}. Det som bara finns i ena cirkeln är en skillnad, det som finns i mitten är en likhet.`,
  conceptmap: (title, labels) => `Bilden sammanfattar ${title.toLowerCase()} som en begreppskarta: ${labels.join(', ')}. Begreppen används tillsammans och ska kopplas till ett exempel.`,
};

const READOUTS = {
  cycle: (title, labels) => `Peka ut ${labels.slice(0, 3).join(', ')} och förklara vad som händer om en av delarna i kretsloppet försvinner.`,
  particles: (title, labels) => `Peka ut partiklarna och bindningarna och förklara vad som skiljer ämnena åt på partikelnivå.`,
  vector: (title, labels) => `Peka ut varje pil och förklara vilken storhet den visar, åt vilket håll den verkar och vad som händer om den blir större.`,
  axis: (title, labels) => `Läs av en punkt i taget och förklara vad x- och y-värdet betyder i just det här kapitlet.`,
  shapes: (title, labels) => `Peka ut varje form och förklara vilka sidor, hörn och vinklar den har och hur du skulle mäta den.`,
  numberline: (title, labels) => `Peka ut varje markering och förklara åt vilket håll talet flyttas och varför det blir större eller mindre.`,
  bars: (title, labels) => `Läs av staplarna och förklara vilken som är störst, vilken som är minst och vad skillnaden beror på.`,
  textmap: (title, labels) => `Följ bilden uppifrån och ned och förklara vad som kännetecknar varje del och varför ordningen spelar roll.`,
  dialogue: (title, labels) => `Läs replikerna i tur och ordning och förklara vilken funktion varje replik har i samtalet.`,
  timeline: (title, labels) => `Peka ut händelserna i ordning och förklara vad som ledde till nästa händelse.`,
  map: (title, labels) => `Peka ut områdena och förklara varför mönstret ser ut som det gör, inte bara var det finns.`,
  flow: (title, labels) => `Peka ut varje steg och förklara vad som skulle hända om ett steg uteblev.`,
  venn: (title, labels) => `Peka ut en likhet i mitten och en skillnad i ytterkanterna och förklara dem med egna ord.`,
  conceptmap: (title, labels) => `Välj två begrepp och förklara med ett eget exempel hur de hänger ihop.`,
};

function collectLabels({ entries, concepts, title }) {
  const source = [];
  for (const entry of entries ?? []) {
    const term = typeof entry === 'string' ? entry : entry?.term;
    if (term) source.push(term);
  }
  for (const concept of concepts ?? []) {
    const term = typeof concept === 'string' ? concept : concept?.term;
    if (term) source.push(term);
  }
  const seen = new Set();
  const labels = [];
  for (const term of source) {
    const label = shortLabel(term);
    const key = label.toLowerCase();
    if (!label || seen.has(key) || key === String(title).trim().toLowerCase()) continue;
    seen.add(key);
    labels.push(label);
    if (labels.length === 4) break;
  }
  if (labels.length < 2) labels.push(shortLabel(title, 18) || 'Ämnet');
  if (labels.length < 3) labels.push('Exempel');
  return labels;
}

function partText(label, entries, title) {
  const match = (entries ?? []).find((entry) => shortLabel(entry?.term ?? entry).toLowerCase() === label.toLowerCase());
  const text = typeof match === 'string' ? '' : firstSentence(match?.text);
  return text || `Begrepp i kapitlet om ${String(title).toLowerCase()} som du ska kunna förklara med egna ord.`;
}

/**
 * Bygger en förklaringsbild för ett teoriområde.
 * Samma område ger alltid samma bild, eftersom allt härleds från titel och begrepp.
 */
/**
 * Bygger en illustration. `grade` kan komma som tal eller sträng beroende på
 * anropare; den skrivs alltid ut som text i bylinen. Typerna beskriver det som
 * funktionen faktiskt klarar av.
 *
 * @param {{
 *   subjectId?: string,
 *   subjectName?: string,
 *   title?: string,
 *   grade?: string | number | null,
 *   level?: string | null,
 *   entries?: Array<{ term?: string } | string>,
 *   concepts?: string[],
 * }} [options]
 */
export function buildIllustration({ subjectId = '', subjectName = '', title = '', grade = '', level = '', entries = [], concepts = [] } = {}) {
  const cleanTitle = String(title ?? '').trim() || 'Kapitlet';
  const labels = collectLabels({ entries, concepts, title: cleanTitle });
  const family = familyFor(subjectId, cleanTitle);
  const palette = paletteFor(family, subjectId);
  const template = TEMPLATES[family] ?? conceptmap;
  const byline = [subjectName, String(grade || level || '')].filter(Boolean).join(' · ');
  const caption = CAPTIONS[family](cleanTitle, labels);
  const readout = READOUTS[family](cleanTitle, labels);
  const figureTitle = `Bild: ${cleanTitle}${byline ? ` (${byline})` : ''}`;
  return {
    title: figureTitle,
    svg: template(palette, labels, cleanTitle),
    caption,
    readout,
    parts: labels.map((label) => ({ label, text: partText(label, entries, cleanTitle) })),
    hash: hash(`${subjectId}|${cleanTitle}`),
  };
}

/** Diagramtypen som används för ett ämne – används av kontrollskripten. */
export function illustrationFamily(subjectId, title) {
  return familyFor(subjectId, title);
}
