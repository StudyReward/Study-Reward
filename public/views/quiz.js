// Quiz: den separata Quiz-delen är endast för Premium. Gratisversionen behåller
// de 30 teorifrågorna som nås från studieområdena (#/quiz?area=...).
import { esc, LETTERS, toast } from '../ui.js';
import { audioControl, autoRead } from '../audio.js';
import { iconFor } from '../icons.js';

const QUIZ_INSTRUCTION = 'Läs frågan och välj ett svar.';

const scoreKey = (key) => `sr_quiz_${key}`;
const TIERS = [
  { id: 'grund', name: 'Grundläggande', count: 10 },
  { id: 'medel', name: 'Medelsvår', count: 10 },
  { id: 'avancerad', name: 'Avancerad', count: 10 },
  { id: 'alla', name: 'Alla 30', count: 30 },
];

function readScores(key) {
  try {
    return JSON.parse(localStorage.getItem(scoreKey(key)) || '{}');
  } catch {
    return {};
  }
}

function saveScore(key, tier, correct, total) {
  const all = readScores(key);
  const previous = all[tier];
  if (!previous || correct > previous.correct) all[tier] = { correct, total };
  try {
    localStorage.setItem(scoreKey(key), JSON.stringify(all));
  } catch {
    /* localStorage kan vara avstängt – resultatet visas ändå */
  }
}

function figureHtml(figure) {
  if (!figure?.svg) return '';
  return `
    <figure class="lesson-figure" style="margin:14px 0">
      <figcaption class="lesson-figure-title">${esc(figure.title || 'Figur')}</figcaption>
      <div class="lesson-figure-svg">${figure.svg}</div>
      ${figure.caption ? `<p class="lesson-figure-caption">${esc(figure.caption)}</p>` : ''}
    </figure>`;
}

export async function quizView(ctx, query) {
  const chapterKey = query.get('kapitel');
  if (chapterKey) return chapterQuiz(ctx, chapterKey, query.get('tier'));
  const areaKey = query.get('area');
  const tier = query.get('tier');
  if (areaKey && TIERS.some((item) => item.id === tier)) return startQuiz(ctx, areaKey, tier);
  // Teorifrågorna efter varje avsnitt är kvar för alla konton.
  if (areaKey) return tierPicker(ctx, areaKey);
  // Den separata Quiz-delen kräver Premium – både i menyn och via direktlänk.
  if (!ctx.state.subscription?.premium) return premiumGate(ctx);
  return premiumHub(ctx);
}

function premiumGate(ctx) {
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Premium · Quiz</p>
          <h1>Quiz ingår i Premium</h1>
          <p class="muted">Den separata Quiz-delen är exklusiv för Premium. Du kan välja ämne, område, årskurs, svårighetsgrad och antal frågor ur hela frågebanken.</p>
        </div>
        <span class="badge gold">Premium</span>
      </header>

      <section class="card">
        <div class="between" style="align-items:flex-start;gap:16px">
          <div>
            <h2 style="margin:0">Det här får du med Premium</h2>
            <ul class="check-list" style="margin-top:10px">
              <li>Hela frågebanken per ämne, inte bara avsnittets 30 frågor</li>
              <li>Quiz med 10, 20, 30, 50, 100 eller alla tillgängliga frågor</li>
              <li>Grundläggande (1 p), medel (2 p), avancerad (3 p) eller blandad svårighetsgrad</li>
              <li>Resultat per kunskapsområde med vad du behöver träna mer på</li>
            </ul>
          </div>
          <div class="card" style="flex:none;max-width:280px;background:#FFF8FA;border-color:var(--pink)">
            <p class="eyebrow" style="margin:0">Ingår i Free</p>
            <b>All teori och 30 frågor efter varje avsnitt</b>
            <p class="muted small" style="margin:8px 0 0">Dina teorifrågor finns kvar precis som tidigare. Öppna ett område i Studera och välj en quiznivå där.</p>
            <a class="btn btn-ghost btn-sm btn-block" style="margin-top:10px" href="#/studie">Till teorin</a>
          </div>
        </div>
        <div class="row" style="margin-top:16px">
          <a class="btn btn-primary" href="#/premium">Uppgradera till Premium</a>
          <a class="btn btn-ghost" href="#/studie">Fortsätt med teorifrågorna</a>
        </div>
      </section>
    </div>`;
  return el;
}

function subjectChip(subject, mode, active) {
  const value = mode === 'gym' ? subject.key : subject.id;
  const label = mode === 'gym' ? `${subject.name} ${subject.levelName}` : subject.name;
  return `<button class="chip ${active ? 'active' : ''}" data-subject="${esc(value)}">${iconFor(subject.icon)} ${esc(label)}</button>`;
}

async function premiumHub(ctx) {
  const el = document.createElement('div');
  const state = {
    mode: ctx.state.profile?.track === 'gym' ? 'gym' : 'grund',
    grade: ctx.state.profile?.track === 'gym' ? '' : String(ctx.state.profile?.scope || ''),
    subject: '',
    area: 'alla',
    tier: 'blandad',
    count: 10,
    base: null,
    detail: null,
  };

  const boot = (text) => {
    el.innerHTML = `<div class="page"><div class="boot">${esc(text)}</div></div>`;
  };

  const loadDetail = async () => {
    if (!state.subject) {
      state.detail = null;
      return;
    }
    const params = new URLSearchParams();
    if (state.mode === 'grund') params.set('grade', state.grade);
    params.set('subject', state.subject);
    state.detail = await ctx.api.get(`/api/premium/quiz/options?${params}`);
    state.area = 'alla';
    if (typeof state.count === 'number' && state.count > state.detail.total) state.count = 'alla';
  };

  const loadBase = async () => {
    const params = new URLSearchParams();
    if (state.mode === 'grund' && state.grade) params.set('grade', state.grade);
    state.base = await ctx.api.get(`/api/premium/quiz/options${params.size ? `?${params}` : ''}`);
    state.mode = state.base.mode;
    state.grade = state.base.grade || state.grade;
    const first = state.base.subjects[0];
    state.subject = first ? (state.mode === 'gym' ? first.key : first.id) : '';
    await loadDetail();
  };

  const render = () => {
    const base = state.base;
    const detail = state.detail;
    const subjects = base?.subjects ?? [];
    const standalone = subjects.filter((subject) => !subject.group);
    const groups = [];
    for (const subject of subjects.filter((item) => item.group)) {
      let group = groups.find((item) => item.id === subject.group.id);
      if (!group) {
        group = { id: subject.group.id, name: subject.group.name, subjects: [] };
        groups.push(group);
      }
      group.subjects.push(subject);
    }
    const selectedArea = detail?.areas.find((area) => area.key === state.area);
    const available = state.area === 'alla' ? (detail?.total ?? 0) : (selectedArea?.count ?? 0);
    const tierLabel = state.tier === 'blandad'
      ? 'Blandad svårighetsgrad'
      : state.tier === 'grund' ? 'Grundläggande · 1 poäng'
        : state.tier === 'medel' ? 'Medel · 2 poäng' : 'Avancerad · 3 poäng';

    el.innerHTML = `
      <div class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Premium · Quiz</p>
            <h1>Bygg ditt eget quiz</h1>
            <p class="muted">Välj nivå, ämne, område, svårighetsgrad och antal frågor. Efteråt får du rätt, fel, procent, poäng, förklaringar och vilka områden du behöver träna mer på.</p>
          </div>
          <span class="badge green">Premium</span>
        </header>

        <section class="card" style="margin-bottom:14px">
          <div class="row" style="align-items:flex-end;gap:16px;flex-wrap:wrap">
            ${state.mode === 'grund' ? `
              <label class="field" style="margin:0;min-width:210px">
                <span>Årskurs</span>
                <select id="quiz-grade">
                  ${(base?.grades ?? []).map((grade) => `<option value="${esc(grade.id)}" ${grade.id === state.grade ? 'selected' : ''}>${esc(grade.name)}</option>`).join('')}
                </select>
              </label>`
              : `<div>
                  <p class="eyebrow" style="margin:0">Gymnasieprogram</p>
                  <b>${esc(base?.program?.name || 'Gymnasiet')}</b>
                  <p class="muted small" style="margin:2px 0 0">${esc(base?.program?.inriktning || '')}${base?.program?.inriktning ? ' · ' : ''}${esc(base?.program?.year || '')} · <a href="#/gymnasiet">Byt program</a></p>
                </div>`}
            <div class="muted small" style="margin-left:auto">
              ${detail ? `<b>${detail.total}</b> frågor i ämnet${state.mode === 'grund' ? ` för årskurs ${esc(state.grade)}` : ''}` : 'Välj ämne för att se antalet frågor'}
            </div>
          </div>
        </section>

        <section class="card" style="margin-bottom:14px">
          <h3 style="margin:0 0 10px">1. Välj ämne</h3>
          <div class="row" id="quiz-subjects">
            ${standalone.map((subject) => subjectChip(subject, state.mode, (state.mode === 'gym' ? subject.key : subject.id) === state.subject)).join('')}
            ${groups.map((group) => `
              <span class="small muted" style="align-self:center;margin-left:4px">${esc(group.name)}:</span>
              ${group.subjects.map((subject) => subjectChip(subject, state.mode, (state.mode === 'gym' ? subject.key : subject.id) === state.subject)).join('')}
            `).join('')}
          </div>
          ${subjects.length ? '' : '<p class="muted small" style="margin:10px 0 0">Inga ämnen med frågor hittades. Välj program i Gymnasiet först.</p>'}
        </section>

        <section class="card" style="margin-bottom:14px">
          <div class="between" style="margin-bottom:10px">
            <h3 style="margin:0">2. Område</h3>
            <span class="badge">${available} frågor i valet</span>
          </div>
          <label class="field" style="margin:0">
            <span>Kunskapsområde eller hela ämnet</span>
            <select id="quiz-area" ${detail?.areas?.length ? '' : 'disabled'}>
              <option value="alla" ${state.area === 'alla' ? 'selected' : ''}>Hela ämnet (${detail?.total ?? 0} frågor)</option>
              ${(detail?.areas ?? []).map((area) => `<option value="${esc(area.key)}" ${area.key === state.area ? 'selected' : ''}>${esc(area.title)} (${area.count} frågor)</option>`).join('')}
            </select>
          </label>
        </section>

        <section class="card" style="margin-bottom:14px">
          <h3 style="margin:0 0 10px">3. Svårighetsgrad</h3>
          <div class="row" id="quiz-tiers">
            ${[
              ['grund', 'Grundläggande', '1 poäng'],
              ['medel', 'Medel', '2 poäng'],
              ['avancerad', 'Avancerad', '3 poäng'],
              ['blandad', 'Blandad', 'Blandade poäng'],
            ].map(([id, name, note]) => `<button class="chip ${state.tier === id ? 'active' : ''}" data-tier="${id}">${name} · ${note}</button>`).join('')}
          </div>
          <p class="muted small" style="margin:10px 0 0">Endast rätta svar ger poäng – 1 poäng grundläggande, 2 medel och 3 avancerad. Varje fråga ger poäng en gång per konto.</p>
        </section>

        <section class="card" style="margin-bottom:14px">
          <div class="between" style="margin-bottom:10px">
            <h3 style="margin:0">4. Antal frågor</h3>
            <span class="muted small">Alla tillgängliga: ${available}</span>
          </div>
          <div class="row" id="quiz-counts">
            ${[10, 20, 30, 50, 100].map((count) => {
              const disabled = count > available;
              return `<button class="chip ${state.count === count ? 'active' : ''}" data-count="${count}" ${disabled ? 'disabled title="Det finns inte så många frågor i valet"' : ''}>${count}</button>`;
            }).join('')}
            <button class="chip ${state.count === 'alla' ? 'active' : ''}" data-count="alla">Alla tillgängliga (${available})</button>
          </div>
        </section>

        <div class="row" style="align-items:center;gap:14px">
          <button class="btn btn-primary" id="quiz-start" ${available ? '' : 'disabled'}>Starta quizet</button>
          <span class="muted small">${available} frågor · ${esc(tierLabel)}${state.area !== 'alla' && selectedArea ? ` · ${esc(selectedArea.title)}` : ''}</span>
        </div>
      </div>`;

    el.querySelector('#quiz-grade')?.addEventListener('change', async (event) => {
      state.grade = event.target.value;
      state.subject = '';
      boot('Laddar frågor …');
      try {
        await loadBase();
        render();
      } catch (error) {
        toast(error.message, 'error');
        render();
      }
    });

    el.querySelectorAll('#quiz-subjects [data-subject]').forEach((chip) => {
      chip.addEventListener('click', async () => {
        state.subject = chip.dataset.subject;
        boot('Laddar frågor …');
        try {
          await loadDetail();
          render();
        } catch (error) {
          toast(error.message, 'error');
          render();
        }
      });
    });

    el.querySelector('#quiz-area')?.addEventListener('change', (event) => {
      state.area = event.target.value;
      const chosen = state.detail?.areas.find((area) => area.key === state.area);
      const areaAvailable = state.area === 'alla' ? (state.detail?.total ?? 0) : (chosen?.count ?? 0);
      if (typeof state.count === 'number' && state.count > areaAvailable) state.count = 'alla';
      render();
    });

    el.querySelectorAll('#quiz-tiers [data-tier]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.tier = chip.dataset.tier;
        render();
      });
    });

    el.querySelectorAll('#quiz-counts [data-count]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.count = chip.dataset.count === 'alla' ? 'alla' : Number(chip.dataset.count);
        render();
      });
    });

    el.querySelector('#quiz-start')?.addEventListener('click', async () => {
      const button = el.querySelector('#quiz-start');
      button.disabled = true;
      button.textContent = 'Bygger quizet …';
      try {
        const quiz = await ctx.api.post('/api/premium/quiz/start', {
          grade: state.mode === 'grund' ? state.grade : undefined,
          subject: state.subject,
          area: state.area,
          tier: state.tier,
          count: state.count,
        });
        el.replaceChildren(quizRunner(ctx, quiz, { noScore: true, showAreas: true, backHref: '/quiz', retryHref: '#/quiz' }));
      } catch (error) {
        button.disabled = false;
        button.textContent = 'Starta quizet';
        toast(error.message, 'error');
      }
    });
  };

  boot('Laddar quizval …');
  try {
    await loadBase();
    render();
  } catch (error) {
    if (error.status === 402) return premiumGate(ctx);
    el.innerHTML = `
      <div class="page">
        <p class="eyebrow">Premium · Quiz</p>
        <h1>Quizet kunde inte laddas</h1>
        <div class="banner" style="margin:16px 0"><div>${esc(error.message)}</div></div>
        <a class="btn btn-primary" href="#/studie">Till studievyn</a>
      </div>`;
  }
  return el;
}

/** Övningsquiz för ett helt kapitel, alla delkapitel blandas men resultatet stannar i kapitlet. */
async function chapterQuiz(ctx, key, tier) {
  const el = document.createElement('div');
  let meta;
  try {
    meta = await ctx.api.get(`/api/quiz/chapter?key=${encodeURIComponent(key)}`);
  } catch (error) {
    el.innerHTML = `
      <div class="page">
        <p class="eyebrow">Kapitel · Öva</p>
        <h1>Kapitlet kunde inte laddas</h1>
        <div class="banner" style="margin:16px 0"><div>${esc(error.message)}</div></div>
        <a class="btn btn-primary" href="#/studie">Till studievyn</a>
      </div>`;
    return el;
  }
  const chapterHref = `#/kapitel/${encodeURIComponent(meta.chapter.subjectId)}/${encodeURIComponent(meta.chapter.id)}`;

  if (tier) {
    try {
      const quiz = await ctx.api.post('/api/quiz/chapter/start', { chapter: key, tier });
      return quizRunner(ctx, quiz, {
        showAreas: true,
        backHref: chapterHref,
        retryHref: `#/quiz?kapitel=${encodeURIComponent(key)}`,
      });
    } catch (error) {
      if (error.code !== 'QUIZ_NOT_READY') throw error;
      el.innerHTML = `
        <div class="page">
          <p class="eyebrow">Kapitel · Öva</p>
          <h1>Inga frågor på den nivån</h1>
          <div class="banner" style="margin:16px 0"><div>${esc(error.message)}</div></div>
          <a class="btn btn-primary" href="${chapterHref}">Tillbaka till kapitlet</a>
        </div>`;
      return el;
    }
  }

  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="${chapterHref}">${esc(meta.chapter.title)}</a> / Öva</p>
      <header class="page-head">
        <div>
          <h1>Öva på ${esc(meta.chapter.title)}</h1>
          <p class="muted">Frågorna blandas från kapitlets delkapitel. Välj nivå – resultatet sparas på kapitlet.</p>
        </div>
        <a class="btn btn-ghost" href="${chapterHref}">Till kapitlet</a>
      </header>
      ${meta.best != null ? `<p class="small"><b>Bästa resultat i kapitlet:</b> ${meta.best}%</p>` : ''}
      <div class="tier-grid">
        ${meta.tiers.map((item) => `
          <section class="card tier-card">
            <div class="between">
              <h3 style="margin:0">${esc(item.name)}</h3>
              <span class="badge gray">${item.count} frågor</span>
            </div>
            <p class="muted small">${esc(item.description || '')}</p>
            ${item.count
              ? `<a class="btn ${item.id === 'alla' ? 'btn-secondary' : 'btn-primary'}" href="#/quiz?kapitel=${encodeURIComponent(key)}&tier=${item.id}">Starta ${esc(item.name.toLowerCase())}</a>`
              : '<span class="badge gray">Inga frågor ännu</span>'}
          </section>`).join('')}
      </div>
    </div>`;
  return el;
}

async function tierPicker(ctx, areaKey) {
  const el = document.createElement('div');
  const back = '#/quiz';
  let meta;
  try {
    meta = await ctx.api.get(`/api/quiz/standard?area=${encodeURIComponent(areaKey)}`);
  } catch (error) {
    el.innerHTML = `
      <div class="page">
        <p class="eyebrow">Quiz</p>
        <h1>Quizet kunde inte laddas</h1>
        <div class="banner" style="margin:16px 0"><div>${esc(error.message)}</div></div>
        <a class="btn btn-primary" href="#/studie">Tillbaka till studievyn</a>
      </div>`;
    return el;
  }

  const scores = readScores(meta.key);
  const tiers = meta.tiers?.length ? meta.tiers : TIERS;
  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="${back}">Quiz</a> / ${esc(meta.area.subject)}</p>
      <header class="page-head">
        <div>
          <h1>${esc(meta.area.title)}</h1>
          <p class="muted">Välj nivå. Varje nivå har 10 frågor med fyra alternativ, figurstöd och förklaring till varje alternativ.</p>
        </div>
        <a class="btn btn-ghost" href="#/studie">Till studievyn</a>
      </header>
      <div class="tier-grid">
        ${tiers.map((tier) => {
          const best = scores[tier.id];
          return `<section class="card tier-card">
            <div class="between">
              <h3 style="margin:0">${esc(tier.name)}</h3>
              <span class="badge gray">${tier.count} frågor</span>
            </div>
            <p class="muted small">${esc(tier.description || '')}</p>
            ${best ? `<p class="small"><b>Bästa resultat:</b> ${best.correct} av ${best.total}</p>` : '<p class="muted small">Inte gjort ännu.</p>'}
            <a class="btn ${tier.id === 'alla' ? 'btn-secondary' : 'btn-primary'}" href="#/quiz?area=${encodeURIComponent(meta.key)}&tier=${tier.id}">Starta ${esc(tier.name.toLowerCase())}</a>
          </section>`;
        }).join('')}
      </div>
    </div>`;
  return el;
}

async function startQuiz(ctx, areaKey, tier) {
  try {
    const quiz = await ctx.api.post('/api/quiz/start', { key: areaKey, tier });
    return quizRunner(ctx, quiz);
  } catch (error) {
    if (error.code !== 'QUIZ_NOT_READY') throw error;
    const el = document.createElement('div');
    el.innerHTML = `
      <div class="page">
        <p class="eyebrow">Quiz</p>
        <h1>Frågebanken granskas</h1>
        <div class="banner" style="margin:16px 0">
          <div><b>Det här området har inget färdigt quiz ännu.</b>${esc(error.message)}</div>
        </div>
        <a class="btn btn-primary" href="#/studie">Tillbaka till studievyn</a>
        <a class="btn btn-ghost" href="#/chatt" style="margin-left:8px">Fråga coachen</a>
      </div>`;
    return el;
  }
}

function quizRunner(ctx, quiz, opts = {}) {
  const el = document.createElement('div');
  const answers = new Array(quiz.total).fill(null);
  let index = 0;
  const tierName = quiz.tier?.name || 'Alla 30';
  const backHref = opts.backHref ?? '/quiz';
  const retryHref = opts.retryHref ?? `#/quiz?area=${encodeURIComponent(quiz.area.key)}`;

  el.className = 'page';

  const renderQuestion = () => {
    const q = quiz.questions[index];
    el.innerHTML = `
      <p class="eyebrow">Quiz · ${esc(quiz.area.subject)} · ${esc(tierName)}</p>
      <header class="page-head">
        <div>
          <h1>${esc(quiz.area.title)}</h1>
          <p class="muted">Fråga ${index + 1} av ${quiz.total}</p>
        </div>
        <button class="btn btn-ghost btn-sm" id="quit">Avbryt</button>
      </header>
      <div class="quiz-progress">
        <div class="progress"><i style="width:${Math.round(((index + 1) / quiz.total) * 100)}%"></i></div>
        <span class="small muted">${index + 1}/${quiz.total}</span>
      </div>
      <section class="card question-card">
        <div class="quiz-instruction">
          <span class="muted small">${QUIZ_INSTRUCTION}</span>
          ${audioControl(QUIZ_INSTRUCTION, 'Lyssna på instruktionen')}
        </div>
        <div class="between" style="align-items:flex-start;gap:12px">
          <h3 style="margin:0">${esc(q.prompt)}</h3>
          <div class="row" style="gap:6px;justify-content:flex-end;flex-wrap:wrap">
            ${q.typeName ? `<span class="badge">${esc(q.typeName)}</span>` : ''}
            <span class="badge gray">${esc(q.difficulty || tierName)}</span>
          </div>
        </div>
        ${opts.showAreas && q.areaTitle ? `<p class="muted tiny" style="margin:6px 0 0">${esc(q.areaTitle)}</p>` : ''}
        <div class="question-audio" data-audio-question>${audioControl(q.prompt, 'Lyssna på frågan')}</div>
        ${figureHtml(q.figure)}
        <div class="options">
          ${q.options.map((option, i) => `<div class="option-row">
            <button class="option ${answers[index] === i ? 'selected' : ''}" data-option="${i}">
              <span class="letter">${LETTERS[i]}</span><span>${esc(option)}</span>
            </button>
            ${audioControl(option, `Lyssna på alternativ ${LETTERS[i]}`)}
          </div>`).join('')}
        </div>
        <div class="between">
          <button class="btn btn-ghost" id="prev" ${index === 0 ? 'disabled' : ''}>← Föregående</button>
          <button class="btn btn-primary" id="next" ${answers[index] === null ? 'disabled' : ''}>
            ${index === quiz.total - 1 ? 'Rätta quizet' : 'Nästa fråga →'}
          </button>
        </div>
      </section>`;

    el.querySelectorAll('[data-option]').forEach((button) => {
      button.addEventListener('click', () => {
        answers[index] = Number(button.dataset.option);
        el.querySelectorAll('[data-option]').forEach((b) => b.classList.toggle('selected', b === button));
        el.querySelector('#next').disabled = false;
      });
    });
    el.querySelector('#prev').addEventListener('click', () => { index = Math.max(0, index - 1); renderQuestion(); });
    el.querySelector('#next').addEventListener('click', async () => {
      if (index < quiz.total - 1) { index++; renderQuestion(); return; }
      await submit();
    });
    el.querySelector('#quit').addEventListener('click', () => {
      if (confirm('Vill du avbryta quizet? Dina svar sparas inte.')) ctx.go(backHref);
    });
    autoRead('question', { instruction: QUIZ_INSTRUCTION, prompt: q.prompt, options: q.options }, el.querySelector('[data-audio-question] [data-audio-main]'));
  };

  const submit = async () => {
    if (answers.some((a) => a === null)) {
      toast('Svara på alla frågor innan du rättar.', 'error');
      return;
    }
    const nextButton = el.querySelector('#next');
    nextButton.disabled = true;
    nextButton.textContent = 'Rättar …';
    try {
      const data = await ctx.api.post(`/api/quiz/${quiz.id}/submit`, { answers });
      ctx.setBalance(data.balance);
      if (!opts.noScore) saveScore(quiz.area.key, quiz.tier?.id || 'alla', data.result.correct, data.result.total);
      renderResults(data.result);
    } catch (error) {
      nextButton.disabled = false;
      nextButton.textContent = 'Rätta quizet';
      toast(error.message, 'error');
    }
  };

  const optionList = (q, r) => {
    if (!r.optionExplanations?.length) return '';
    return `
      <details class="option-why">
        <summary>Varför varje alternativ är rätt eller fel</summary>
        <ul>
          ${q.options.map((option, i) => `<li class="option-why-row ${i === r.correctIndex ? 'ok' : i === r.answer ? 'bad' : ''}">
            <span class="letter">${LETTERS[i]}</span>
            <div><b>${esc(option)}</b><p>${esc(r.optionExplanations[i] || '')}</p></div>
          </li>`).join('')}
        </ul>
      </details>`;
  };

  const renderResults = (result) => {
    const percent = Math.round((result.correct / result.total) * 100);
    const wrong = result.wrong ?? (result.total - result.correct);
    const weak = (result.areas ?? []).filter((area) => area.percent < 70);
    el.innerHTML = `
      <p class="eyebrow">Resultat · ${esc(tierName)}</p>
      <header class="page-head">
        <div>
          <h1>${result.correct} av ${result.total} rätt</h1>
          <p class="muted">${esc(quiz.area.subject)} · ${esc(quiz.area.title)}${quiz.level ? ` · ${esc(quiz.level)}` : ''}</p>
        </div>
        <div class="badge ${percent >= 80 ? 'green' : 'gold'}" style="font-size:14px;padding:8px 14px">${percent}%</div>
      </header>
      <div class="grid three" style="margin-bottom:18px">
        <div class="card stat"><div class="k">Rätt svar</div><div class="v">${result.correct}/${result.total}</div></div>
        ${opts.showAreas ? `<div class="card stat"><div class="k">Fel svar</div><div class="v">${wrong}</div></div>` : ''}
        <div class="card stat"><div class="k">Nya poäng</div><div class="v">+${result.pointsAwarded}</div><div class="s">1–3 poäng per rätt – bara första gången</div></div>
        ${opts.showAreas ? `<div class="card stat"><div class="k">Procent rätt</div><div class="v">${percent}%</div><div class="s">${wrong} fel</div></div>` : ''}
      </div>
      <div class="row" style="margin-bottom:16px">
        <a class="btn btn-primary" href="${retryHref}">${opts.showAreas ? 'Gör ett nytt quiz' : 'Gör om en nivå'}</a>
        <a class="btn btn-ghost" href="#/studie">Till studievyn</a>
      </div>

      ${opts.showAreas && result.areas?.length ? `
      <section class="card" style="margin-bottom:18px">
        <h2 style="margin-top:0">Områden att träna mer på</h2>
        <p class="muted small">Så här gick det per kunskapsområde i det här quizet. Läs teorin och gör om quizet för att förbättra områdena med lägst resultat.</p>
        <div class="stack">
          ${result.areas.map((area) => `
            <div>
              <div class="between">
                <b>${esc(area.title)}</b>
                <span class="badge ${area.percent >= 70 ? 'green' : 'gold'}">${area.correct}/${area.total} · ${area.percent}%</span>
              </div>
              <div class="progress" style="margin-top:6px"><i style="width:${area.percent}%"></i></div>
            </div>`).join('')}
        </div>
        ${weak.length
          ? `<p class="small" style="margin:12px 0 0">Prioritera: <b>${weak.map((area) => esc(area.title)).join(', ')}</b></p>`
          : '<p class="small" style="margin:12px 0 0">Du ligger på 70 % eller mer i alla områden i det här quizet.</p>'}
      </section>` : ''}

      <div class="stack">
        ${result.results.map((r, i) => {
          const q = quiz.questions[i];
          return `<div class="result-item ${r.correct ? 'ok' : 'bad'}">
            <div class="between" style="align-items:flex-start">
              <div>
                <b>${esc(q.prompt)}</b>
                ${opts.showAreas && r.areaTitle ? `<div class="muted tiny" style="margin-top:2px">${esc(r.areaTitle)}${q.typeName ? ` · ${esc(q.typeName)}` : ''}</div>` : (q.typeName ? `<div class="muted tiny" style="margin-top:2px">${esc(q.typeName)}</div>` : '')}
              </div>
              <span class="badge ${r.correct ? 'green' : 'gray'}">${r.correct ? 'Rätt' : 'Fel'}</span>
            </div>
            <div class="row" style="margin-top:6px">${audioControl(q.prompt, 'Lyssna på frågan')}</div>
            ${figureHtml(r.figure || q.figure)}
            <div class="small muted" style="margin-top:6px">Rätt svar: ${esc(q.options[r.correctIndex])}${r.correct ? '' : ` · ditt svar: ${r.answer === null ? 'inget' : esc(q.options[r.answer])}`}</div>
            <div class="explain">${esc(r.explanation)}</div>
            <div class="row" style="margin-top:6px">${audioControl(r.explanation, 'Lyssna på förklaringen')}</div>
            ${r.pointsAwarded ? `<div class="badge green" style="margin-top:8px">+${r.pointsAwarded} poäng</div>` : ''}
            ${optionList(q, r)}
          </div>`;
        }).join('')}
      </div>`;
  };

  renderQuestion();
  return el;
}
