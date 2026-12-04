// StudieTimer med start, paus, stopp och veckostatistik.
import { esc, fmtClock, fmtMinutes, toast } from '../ui.js';

const STORE = 'sr_timer_state';
let interval = null;

// Barnläget har en egen nyckel, så en pågående föräldratimer aldrig visas för
// barnet i samma webbläsare.
const timerStoreKey = (ctx) => (ctx.state?.childMode ? `${STORE}:child:${ctx.state.user?.id ?? ''}` : STORE);

function readState(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { accMs: 0, startedAt: null };
    const parsed = JSON.parse(raw);
    return { accMs: Number(parsed.accMs) || 0, startedAt: parsed.startedAt || null };
  } catch {
    return { accMs: 0, startedAt: null };
  }
}

function writeState(key, state) {
  localStorage.setItem(key, JSON.stringify(state));
}

function elapsedSeconds(state) {
  const running = state.startedAt ? Date.now() - new Date(state.startedAt).getTime() : 0;
  return Math.floor((state.accMs + Math.max(0, running)) / 1000);
}

export async function timerView(ctx) {
  if (interval) { clearInterval(interval); interval = null; }
  let stats = await ctx.api.get('/api/timer/stats');
  const storeKey = timerStoreKey(ctx);
  let state = readState(storeKey);

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">StudieTimer</p>
          <h1>Fokusera på studierna</h1>
          <p class="muted">Starta timern när du börjar plugga. Tiden sparas på ditt konto och syns på alla enheter.</p>
        </div>
      </header>

      <section class="card timer-hero" style="margin-bottom:18px">
        <div class="clock" id="clock">00:00:00</div>
        <p class="muted small" id="timer-hint" style="margin-top:10px">Redo att starta.</p>
        <div class="timer-actions">
          <button class="btn btn-primary" id="start">Starta</button>
          <button class="btn btn-secondary" id="pause">Pausa</button>
          <button class="btn btn-ghost" id="stop">Stoppa och spara</button>
        </div>
        <p class="muted tiny" style="margin:16px 0 0">Tid ger statistik och studiedagar. Poäng får du när du slutför en studiesession i ett studieområde eller gör ett quiz.</p>
      </section>

      <div class="grid three" style="margin-bottom:18px">
        <div class="card stat"><div class="k">Idag</div><div class="v">${fmtMinutes(stats.todayMinutes)}</div><div class="s">registrerad studietid</div></div>
        <div class="card stat"><div class="k">Denna vecka</div><div class="v">${fmtMinutes(stats.weekMinutes)}</div><div class="s">måndag till idag</div></div>
        <div class="card stat"><div class="k">Totalt</div><div class="v">${fmtMinutes(stats.totalMinutes)}</div><div class="s">sedan start</div></div>
      </div>

      <section class="card">
        <div class="between" style="margin-bottom:12px">
          <h3 style="margin:0">Din vecka</h3>
          <span class="badge ${stats.studyDaysThisWeek >= 5 ? 'green' : 'gray'}">${stats.studyDaysThisWeek} av 5 studiedagar den här veckan</span>
        </div>
        <div class="chart" id="chart">
          ${renderChart(stats.chart)}
        </div>
        <p class="muted tiny" style="margin:12px 0 0">Studera fem dagar under samma vecka och få 50 bonuspoäng.</p>
      </section>
    </div>`;

  const clock = el.querySelector('#clock');
  const hint = el.querySelector('#timer-hint');
  const startButton = el.querySelector('#start');
  const pauseButton = el.querySelector('#pause');
  const stopButton = el.querySelector('#stop');

  const paint = () => {
    const seconds = elapsedSeconds(state);
    clock.textContent = fmtClock(seconds);
    const running = Boolean(state.startedAt);
    startButton.disabled = running;
    pauseButton.disabled = !running;
    stopButton.disabled = seconds < 10;
    hint.textContent = running
      ? 'Timern går – du kan pausa när du vill.'
      : state.accMs > 0
        ? `Pausad på ${fmtClock(Math.floor(state.accMs / 1000))}.`
        : 'Redo att starta.';
  };

  paint();
  interval = setInterval(() => {
    if (!document.body.contains(el)) { clearInterval(interval); interval = null; return; }
    paint();
  }, 1000);

  startButton.addEventListener('click', () => {
    state = { accMs: state.accMs, startedAt: new Date().toISOString() };
    writeState(storeKey, state);
    paint();
  });

  pauseButton.addEventListener('click', () => {
    if (!state.startedAt) return;
    const runningMs = Date.now() - new Date(state.startedAt).getTime();
    state = { accMs: state.accMs + runningMs, startedAt: null };
    writeState(storeKey, state);
    paint();
  });

  stopButton.addEventListener('click', async () => {
    const seconds = elapsedSeconds(state);
    if (seconds < 10) { toast('Studera minst 10 sekunder innan du stoppar.', 'error'); return; }
    stopButton.disabled = true;
    try {
      const result = await ctx.api.post('/api/timer/sessions', { seconds });
      state = { accMs: 0, startedAt: null };
      writeState(storeKey, state);
      stats = result.timer;
      toast(`Studietid sparad: ${fmtMinutes(Math.round(seconds / 60))}.`, 'success');
      if (stats.studyDaysThisWeek >= 5) toast('Fem studiedagar den här veckan!', 'success');
      ctx.go('/timer');
    } catch (error) {
      stopButton.disabled = false;
      toast(error.message, 'error');
    }
  });

  return el;
}

function renderChart(chart) {
  const max = Math.max(1, ...chart.map((c) => c.minutes));
  return chart.map((c) => `
    <div class="col">
      <span class="val">${c.minutes ? c.minutes : ''}</span>
      <div class="bar" style="height:${Math.round((c.minutes / max) * 100)}%"></div>
      <span class="lbl">${esc(c.label)}</span>
    </div>`).join('');
}
