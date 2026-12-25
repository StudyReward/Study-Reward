// Ljudmotor för StudyReward.
//
// - En röst i taget: allt tidigare ljud stoppas när något nytt startar.
// - Uppläsning sker med webbläsarens inbyggda talsyntes (fungerar på mobil,
//   surfplatta och dator och oftast även offline, eftersom rösterna finns i
//   enheten). Om en färdig MP3-fil finns i /audio/manifest.json används den i
//   stället och cachas av webbläsaren, så samma ljud aldrig skapas om.
// - Texter styckas och cachas per text, så samma mening bearbetas en gång.
// - Tydlig återkoppling om ljudet inte kan spelas.
import { toast } from './ui.js';
import { icon } from './icons.js';

const MODE_KEY = 'sr_audio_mode';

// Ljudträning finns bara för årskurs 1–3. Appen slår av funktionen när den
// inloggade eleven har en annan årskurs, så att knappar, kort och genvägar
// försvinner även om en vy skulle rita dem.
let audioEnabled = true;

export const AUDIO_MODES = [
  { id: 'sjalv', label: 'Läs själv', hint: 'Inget läses upp automatiskt. Du trycker på högtalaren när du vill lyssna.' },
  { id: 'instruktioner', label: 'Lyssna på instruktioner', hint: 'Instruktioner läses upp automatiskt när de visas.' },
  { id: 'fraga', label: 'Lyssna på hela frågan och svarsalternativen', hint: 'Frågan och alla svarsalternativ läses upp automatiskt.' },
];

const registry = new Map(); // nyckel -> { text }
const chunkCache = new Map(); // text -> stycken att läsa
const fileCache = new Map(); // sökväg -> HTMLAudioElement
let manifest = null;
let sequence = 0;
let session = null;
let voiceCache;

const synth = () => (typeof window !== 'undefined' && window.speechSynthesis) || null;
const normalize = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();

/** Fogar ihop delar till flytande tal utan dubbeltecken. */
const joinSpeech = (parts) => parts
  .filter(Boolean)
  .map((part) => {
    const text = String(part).trim();
    return /[.!?…]$/.test(text) ? text : `${text}.`;
  })
  .join(' ');

export const audioSupported = () => Boolean(synth() && typeof window.SpeechSynthesisUtterance === 'function');

/** Slår på eller stänger av ljudfunktionen för den inloggade eleven. */
export function setAudioEnabled(value) {
  audioEnabled = Boolean(value);
  if (!audioEnabled) stopAudio();
}

/** True bara när eleven går i årskurs 1, 2 eller 3. */
export function audioEnabledFor(profile, child) {
  const grade = audioGradeFor(profile, child);
  return Number.isFinite(grade) && grade >= 1 && grade <= 3;
}

export function getAudioMode() {
  try {
    const saved = localStorage.getItem(MODE_KEY);
    if (AUDIO_MODES.some((mode) => mode.id === saved)) return saved;
  } catch { /* localStorage kan vara avstängt */ }
  return 'sjalv';
}

export function setAudioMode(mode) {
  if (!AUDIO_MODES.some((item) => item.id === mode)) return;
  try { localStorage.setItem(MODE_KEY, mode); } catch { /* ignoreras */ }
  document.dispatchEvent(new CustomEvent('sr:audio-mode', { detail: { mode } }));
}

// ---------------------------------------------------------------- röster

function pickVoice() {
  if (voiceCache) return voiceCache;
  const list = synth()?.getVoices?.() ?? [];
  if (!list.length) return null;
  const swedish = list.filter((voice) => /^sv/i.test(voice.lang));
  voiceCache = swedish.find((voice) => voice.localService) || swedish[0]
    || list.find((voice) => /^en/i.test(voice.lang)) || list[0];
  return voiceCache;
}

// ---------------------------------------------------------------- styckning

/** Delar lång text i lagom stycken så att talsyntesen inte tappar slutet. */
function chunkText(text, max = 180) {
  const clean = normalize(text);
  if (!clean) return [];
  if (clean.length <= max) return [clean];
  const sentences = clean.match(/[^.!?…]+[.!?…]*\s*/g) ?? [clean];
  const chunks = [];
  let buffer = '';
  for (const sentence of sentences) {
    if ((buffer + sentence).length > max) {
      if (buffer.trim()) chunks.push(buffer.trim());
      if (sentence.length > max) {
        let rest = sentence;
        while (rest.length > max) {
          const cut = rest.lastIndexOf(' ', max);
          const at = cut > 40 ? cut : max;
          chunks.push(rest.slice(0, at).trim());
          rest = rest.slice(at);
        }
        buffer = rest;
      } else {
        buffer = sentence;
      }
    } else {
      buffer += sentence;
    }
  }
  if (buffer.trim()) chunks.push(buffer.trim());
  return chunks.filter(Boolean);
}

function chunksFor(text) {
  const key = normalize(text);
  if (!chunkCache.has(key)) chunkCache.set(key, chunkText(key));
  return chunkCache.get(key);
}

// ---------------------------------------------------------------- innehåll

/** Registrerar en text och returnerar nyckeln som knapparna använder. */
export function registerAudio(text) {
  const key = `ljud-${++sequence}`;
  registry.set(key, { text: normalize(text) });
  return key;
}

/** Stor högtalarknapp med paus, fortsätt och "spela igen". */
export function audioControl(text, label = 'Lyssna') {
  if (!audioEnabled) return '';
  const key = registerAudio(text);
  return `<span class="audio-controls" data-audio data-audio-state="idle">
    <button class="audio-btn" type="button" data-audio-main="${key}" data-audio-label="${label}" aria-label="${label}" title="${label}">
      <span class="audio-glyph" aria-hidden="true">${icon('volume-2')}</span>
      <span class="audio-text">${label}</span>
    </button>
    <button class="audio-replay" type="button" data-audio-replay="${key}" aria-label="Spela igen" title="Spela igen">
      <span aria-hidden="true">${icon('rotate-ccw')}</span>
    </button>
    <span class="audio-status" role="status" aria-live="polite"></span>
  </span>`;
}

/** Liten knapp för att lyssna på en rad i en tabell eller lista. */
export function audioMini(text, label = 'Lyssna') {
  if (!audioEnabled) return '';
  const key = registerAudio(text);
  return `<span class="audio-controls audio-controls-mini" data-audio data-audio-state="idle">
    <button class="audio-btn audio-btn-mini" type="button" data-audio-main="${key}" data-audio-label="${label}" aria-label="${label}" title="${label}">
      <span class="audio-glyph" aria-hidden="true">${icon('volume-2')}</span>
    </button>
    <span class="audio-status" role="status" aria-live="polite"></span>
  </span>`;
}

// ---------------------------------------------------------------- uppspelning

function setButtonState(button, state) {
  if (!button) return;
  const wrap = button.closest?.('[data-audio]');
  if (wrap) wrap.dataset.audioState = state;
  const glyph = button.querySelector('.audio-glyph');
  const text = button.querySelector('.audio-text');
  if (glyph) glyph.innerHTML = icon(state === 'playing' ? 'pause' : state === 'paused' ? 'play' : state === 'loading' ? 'loader-circle' : state === 'error' ? 'volume-x' : 'volume-2');
  if (text) text.textContent = state === 'playing' ? 'Pausa' : state === 'paused' ? 'Fortsätt' : state === 'loading' ? 'Laddar' : button.dataset.audioLabel || 'Lyssna';
  button.setAttribute('aria-pressed', state === 'playing' ? 'true' : 'false');
  if (state === 'error') {
    const status = wrap?.querySelector('.audio-status');
    if (status) status.textContent = 'Ljudet kunde inte spelas. Läs texten i stället.';
  }
}

function finish(target) {
  if (session !== target) return;
  setButtonState(target.button, 'idle');
  session = null;
}

function fail(target) {
  if (session && session !== target) return;
  if (target) {
    setButtonState(target.button, 'error');
    if (target.state !== 'error') {
      toast('Ljudet kunde inte spelas på den här enheten. Läs texten i stället.', 'error');
    }
  }
  try { synth()?.cancel(); } catch { /* ignoreras */ }
  session = null;
}

async function loadManifest() {
  if (manifest) return manifest;
  manifest = {};
  try {
    const response = await fetch('/audio/manifest.json', { cache: 'force-cache' });
    if (response.ok) {
      const data = await response.json();
      if (data && typeof data === 'object') manifest = data;
    }
  } catch { /* ingen ljudfilskatalog – talsyntesen används */ }
  return manifest;
}

function fileFor(text) {
  const path = manifest?.[normalize(text)];
  return typeof path === 'string' ? path : null;
}

function playFile(path, target) {
  let audio = fileCache.get(path);
  if (!audio) {
    audio = new Audio(path);
    audio.preload = 'auto';
    fileCache.set(path, audio);
  }
  target.fileEl = audio;
  audio.currentTime = 0;
  setButtonState(target.button, 'playing');
  target.state = 'playing';
  audio.onended = () => finish(target);
  audio.onerror = () => {
    if (session !== target) return;
    target.fileEl = null;
    speakNext(target);
  };
  audio.play().catch(() => {
    if (session !== target) return;
    target.fileEl = null;
    speakNext(target);
  });
}

function speakNext(target) {
  if (session !== target) return;
  if (target.index >= target.chunks.length) { finish(target); return; }
  const voice = pickVoice();
  const utterance = new SpeechSynthesisUtterance(target.chunks[target.index++]);
  if (voice) utterance.voice = voice;
  utterance.lang = voice && /^sv/i.test(voice.lang) ? voice.lang : 'sv-SE';
  utterance.rate = 0.95;
  utterance.pitch = 1.03;
  utterance.volume = 1;
  utterance.onstart = () => {
    if (session !== target) return;
    target.started = true;
    target.state = 'playing';
    clearTimeout(target.watchdog);
    setButtonState(target.button, 'playing');
  };
  utterance.onend = () => {
    if (session !== target) return;
    speakNext(target);
  };
  utterance.onerror = (event) => {
    if (session !== target) return;
    if (event.error === 'interrupted' || event.error === 'canceled') return;
    fail(target);
  };
  target.utterance = utterance;
  try {
    synth().speak(utterance);
  } catch {
    fail(target);
    return;
  }
  if (!target.started) {
    clearTimeout(target.watchdog);
    target.watchdog = setTimeout(() => {
      if (session === target && !target.started && target.state !== 'paused') fail(target);
    }, 2500);
  }
}

function playKey(key, { button = null, manual = true } = {}) {
  const entry = registry.get(key);
  if (!entry) return;
  stopAudio();
  const target = {
    key,
    chunks: chunksFor(entry.text),
    index: 0,
    button,
    manual,
    started: false,
    state: 'loading',
    fileEl: null,
    watchdog: null,
  };
  if (!target.chunks.length) return;
  session = target;
  if (!audioSupported()) { fail(target); return; }
  setButtonState(button, 'loading');
  const file = fileFor(entry.text);
  if (file) { playFile(file, target); return; }
  speakNext(target);
}

export function pauseAudio() {
  if (!session) return;
  session.state = 'paused';
  if (session.fileEl) {
    session.fileEl.pause();
  } else {
    try { synth()?.pause(); } catch { /* ignoreras */ }
  }
  setButtonState(session.button, 'paused');
}

export function resumeAudio() {
  if (!session) return;
  session.state = 'playing';
  if (session.fileEl) {
    session.fileEl.play().catch(() => fail(session));
  } else {
    try { synth()?.resume(); } catch { /* ignoreras */ }
  }
  setButtonState(session.button, 'playing');
}

export function stopAudio() {
  if (!session) return;
  clearTimeout(session.watchdog);
  const target = session;
  session = null;
  if (target.fileEl) {
    target.fileEl.onended = null;
    target.fileEl.onerror = null;
    try { target.fileEl.pause(); target.fileEl.currentTime = 0; } catch { /* ignoreras */ }
  }
  try { synth()?.cancel(); } catch { /* ignoreras */ }
  setButtonState(target.button, 'idle');
}

/** Läser upp en text direkt, utan knapp. */
export function speakText(text, options = {}) {
  if (!audioEnabled) return '';
  const key = registerAudio(text);
  playKey(key, options);
  return key;
}

/**
 * Automatisk uppläsning enligt vald inställning.
 * kind: 'instruction' (instruktion) eller 'question' (fråga + alternativ).
 */
export function autoRead(kind, parts = {}, button = null) {
  if (!audioEnabled) return;
  const mode = getAudioMode();
  if (mode === 'sjalv') return;
  if (session?.manual) return;
  let text = '';
  if (kind === 'instruction') text = parts.instruction || '';
  if (kind === 'question') {
    text = mode === 'fraga'
      ? joinSpeech([parts.instruction, parts.prompt, ...(parts.options ?? [])])
      : (parts.instruction || '');
  }
  const clean = normalize(text);
  if (!clean) return;
  if (session) stopAudio();
  const key = registerAudio(clean);
  setTimeout(() => {
    if (session) return;
    playKey(key, { button, manual: false });
  }, 420);
}

// ---------------------------------------------------------------- inställningar

export function audioSettingsCard() {
  if (!audioEnabled) return '';
  return `<section class="card audio-settings" id="audio-settings">
    <div class="between" style="align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:240px">
        <p class="eyebrow" style="margin:0">Ljud</p>
        <h2 style="margin:4px 0 6px">Hur vill du lyssna?</h2>
        <p class="muted small" style="margin:0">Välj om du vill läsa själv eller få hjälp att lyssna. Du kan alltid trycka på den stora högtalaren bredvid en fråga för att höra den igen.</p>
      </div>
      <span class="badge">${icon('volume-2')} Ljud</span>
    </div>
    <div class="audio-modes" role="group" aria-label="Ljudinställning">
      ${AUDIO_MODES.map((mode) => `<button type="button" class="audio-mode" data-audio-mode="${mode.id}" aria-pressed="false">
        <b>${mode.label}</b><span>${mode.hint}</span>
      </button>`).join('')}
    </div>
    <div class="row" style="margin-top:12px">
      ${audioControl('Hej! Nu lyssnar vi. Tryck på högtalaren när du vill höra igen.', 'Prova ljudet')}
      <button type="button" class="btn btn-ghost btn-sm" data-audio-stop>Stoppa ljudet</button>
      <span class="muted tiny">Ljudet startar bara när du trycker, om du inte valt automatisk uppläsning. Rösterna finns i enheten och fungerar därför oftast även utan internet.</span>
    </div>
  </section>`;
}

export function bindAudioSettings(root) {
  const sync = () => {
    root.querySelectorAll('[data-audio-mode]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.audioMode === getAudioMode()));
    });
  };
  sync();
  root.querySelectorAll('[data-audio-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      setAudioMode(button.dataset.audioMode);
      sync();
      toast(button.dataset.audioMode === 'sjalv' ? 'Du läser själv. Tryck på högtalaren när du vill lyssna.' : 'Inställningen är sparad.', 'success');
    });
  });
}

// ---------------------------------------------------------------- start

let started = false;

export function initAudio() {
  if (started) return;
  started = true;
  document.addEventListener('click', (event) => {
    const stop = event.target.closest?.('[data-audio-stop]');
    if (stop) { event.preventDefault(); stopAudio(); return; }

    const main = event.target.closest?.('[data-audio-main]');
    if (main) {
      event.preventDefault();
      const key = main.dataset.audioMain;
      if (session && session.key === key && session.button === main) {
        if (session.state === 'playing' || session.state === 'loading') pauseAudio();
        else if (session.state === 'paused') resumeAudio();
        else playKey(key, { button: main });
      } else {
        playKey(key, { button: main });
      }
      return;
    }

    const replay = event.target.closest?.('[data-audio-replay]');
    if (replay) {
      event.preventDefault();
      playKey(replay.dataset.audioReplay, { button: replay.closest('[data-audio]')?.querySelector('[data-audio-main]') ?? null });
    }
  });

  if (audioSupported()) {
    const resetVoices = () => { voiceCache = undefined; };
    synth()?.addEventListener?.('voiceschanged', resetVoices);
    resetVoices();
  }
  loadManifest();
}

export function audioGradeFor(profile, child) {
  const grade = child ? Number(child.grade) : profile?.track === 'grund' ? Number(profile.scope) : NaN;
  return Number.isFinite(grade) ? grade : null;
}
