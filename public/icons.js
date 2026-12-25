// Enhetliga UI-ikoner från Lucide. Alla ikoner ritas med samma linjetjocklek
// (stroke-width 2) och ärver sin färg från omgivande text (currentColor).
const EMOJI_ICONS = {
  '🏠': 'house',
  '📚': 'library',
  '📖': 'book-open',
  '📘': 'book-open',
  '📕': 'book-text',
  '📄': 'file-text',
  '📈': 'chart-no-axes-combined',
  '📊': 'chart-column',
  '🎁': 'gift',
  '🏷': 'tags',
  '✨': 'sparkles',
  '⭐': 'star',
  '★': 'star',
  '☆': 'star',
  '🎓': 'graduation-cap',
  '🛠': 'wrench',
  '🔧': 'wrench',
  '🏬': 'store',
  '🏪': 'store',
  '🎧': 'headphones',
  '🔊': 'volume-2',
  '🔇': 'volume-x',
  '⏸': 'pause',
  '▶': 'play',
  '⏱': 'timer',
  '⏳': 'loader-circle',
  '💬': 'message-circle',
  '🧠': 'brain',
  '👨‍👩‍👧': 'users-round',
  '👥': 'users',
  '🔒': 'lock',
  '📎': 'paperclip',
  '📝': 'notebook-pen',
  '🖼': 'image',
  '⚠': 'triangle-alert',
  '🔬': 'microscope',
  '🌍': 'globe',
  '🌐': 'globe',
  '🌱': 'sprout',
  '⚗': 'flask-conical',
  '🧲': 'magnet',
  '➗': 'calculator',
  '🧮': 'calculator',
  '🏃': 'dumbbell',
  '🏺': 'amphora',
  '🏛': 'landmark',
  '🕊': 'bird',
  '⚙': 'settings',
  '💭': 'message-circle',
  '⚖': 'scale',
  '🚀': 'rocket',
  '🎭': 'drama',
  '🗣': 'mic-vocal',
  '🧭': 'compass',
  '🎬': 'clapperboard',
  '📰': 'newspaper',
  '🎨': 'palette',
  '✏': 'pencil-line',
  '📐': 'ruler',
  '💻': 'laptop',
  '⌨': 'keyboard',
  '🤖': 'bot',
  '♻': 'recycle',
  '🏗': 'construction',
  '🏙': 'building-2',
  '❤': 'heart',
  '🧑‍🏫': 'presentation',
  '🧑': 'presentation',
  '🏫': 'school',
  '🤝': 'handshake',
  '🧱': 'brick-wall',
  '⚡': 'zap',
  '🔋': 'battery-charging',
  '🚚': 'truck',
  '✂': 'scissors',
  '🛒': 'shopping-cart',
  '🔤': 'spell-check',
  '🔢': 'hash',
  '👉': 'arrow-right',
  '❓': 'circle-help',
  '🧩': 'puzzle',
  '🇪🇸': 'languages',
  '🇫🇷': 'languages',
  '🇩🇪': 'languages',
  '🇬🇧': 'languages',
  '🇮🇹': 'languages',
};

/** Returnerar HTML för en Lucide-ikon med enhetlig klass och linjetjocklek. */
export function icon(name, className = '') {
  const safeName = String(name || 'book-open').replace(/[^a-z0-9-]/gi, '');
  const extra = className ? ` ${className}` : '';
  return `<i data-lucide="${safeName}" class="ui-icon${extra}" aria-hidden="true"></i>`;
}

/**
 * Mappar en emoji från befintlig UI-data (t.ex. ämnesikon) till en Lucide-ikon.
 * Därmed kan data och lektionsinnehåll vara orörda medan araytt visar ikoner.
 */
export function iconFor(value, fallback = 'book-open') {
  const raw = String(value ?? '').trim();
  const key = raw.replace(/\uFE0F/g, '');
  if (/^[a-z0-9-]+$/.test(key)) return icon(key);
  return icon(EMOJI_ICONS[raw] || EMOJI_ICONS[key] || fallback);
}

const toPascalCase = (name) => String(name)
  .split('-')
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join('');

/** Ersätter alla data-lucide-platshållare i root med SVG från Lucide. */
export function renderIcons(root = document) {
  const lucide = globalThis.lucide;
  if (!lucide?.createElement || !lucide.icons || !root) return;
  root.querySelectorAll('i[data-lucide]').forEach((placeholder) => {
    const name = placeholder.getAttribute('data-lucide');
    const iconNode = lucide.icons[toPascalCase(name)];
    if (!iconNode) return;
    const extra = (placeholder.getAttribute('class') || '')
      .split(/\s+/)
      .filter((item) => item && item !== 'ui-icon');
    const svg = lucide.createElement(iconNode, {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '1em',
      height: '1em',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      class: ['lucide', `lucide-${name}`, 'ui-icon', ...extra].join(' '),
      'aria-hidden': 'true',
      'data-lucide': name,
    });
    placeholder.replaceWith(svg);
  });
}

let observer = null;
let scheduled = false;

/**
 * Startar en MutationObserver så att ikoner i dynamiskt renderad HTML alltid
 * byts ut automatiskt, utan att varje vy behöver komma ihåg ett extra anrop.
 */
export function initIcons() {
  renderIcons(document);
  if (observer || !document.body) return;
  const hasIcon = (node) => node?.nodeType === 1
    && (node.matches?.('i[data-lucide]') || node.querySelector?.('i[data-lucide]'));
  observer = new MutationObserver((mutations) => {
    if (!mutations.some((mutation) => Array.from(mutation.addedNodes).some(hasIcon))) return;
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      renderIcons(document);
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
