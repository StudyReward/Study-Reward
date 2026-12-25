// Gymnasiequiz: välj nivå (grundläggande, medelsvår, avancerad eller alla 30),
// svara på frågor med fyra alternativ och läs förklaringen per alternativ.
import { esc, LETTERS, toast } from '../ui.js';

const scoreKey = (key) => `sr_gymquiz_${key}`;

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
      <figcaption class="lesson-figure-title">${esc(figure.title)}</figcaption>
      <div class="lesson-figure-svg">${figure.svg}</div>
      <p class="lesson-figure-caption">${esc(figure.caption || '')}</p>
    </figure>`;
}

function messageView(ctx, title, text, back = null) {
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="#/gymnasiet">Gymnasiet</a> / Quiz</p>
      <header class="page-head"><div><h1>${esc(title)}</h1><p class="muted">${esc(text)}</p></div></header>
      <div class="row">
        ${back ? `<a class="btn btn-primary" href="${esc(back)}">Tillbaka till kapitlet</a>` : ''}
        <a class="btn btn-ghost" href="#/gymnasiet">Välj program</a>
      </div>
    </div>`;
  return el;
}

export async function gymQuizView(ctx, query) {
  const subject = query.get('subject') || '';
  const level = query.get('level') || '';
  const chapter = query.get('chapter') || '';
  const tier = query.get('tier') || '';
  const back = `#/gymnasiet/${esc(query.get('program') || '')}/${esc(subject)}?level=${encodeURIComponent(level)}&inriktning=${encodeURIComponent(query.get('inriktning') || '')}&year=${encodeURIComponent(query.get('year') || '')}`;

  if (!subject || !level || !chapter) {
    return messageView(ctx, 'Kapitlet saknas', 'Öppna quizet från ett kapitel i gymnasiet.');
  }

  let meta;
  try {
    meta = await ctx.api.get(
      `/api/gym/quiz?subject=${encodeURIComponent(subject)}&level=${encodeURIComponent(level)}&chapter=${encodeURIComponent(chapter)}&tier=grund`,
    );
  } catch (error) {
    return messageView(ctx, 'Quizet kunde inte laddas', error.message, back);
  }

  if (!tier) return tierPicker(ctx, meta, back);
  if (tier !== 'alla' && !meta.tiers.some((t) => t.id === tier)) {
    return messageView(ctx, 'Nivån finns inte', 'Välj grundläggande, medelsvår, avancerad eller alla 30.', back);
  }
  return runner(ctx, meta, tier, back, query);
}

function tierPicker(ctx, meta, back) {
  const scores = readScores(meta.key);
  const el = document.createElement('div');
  const allScore = scores.alla;
  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="#/gymnasiet">Gymnasiet</a> / <a href="${esc(back)}">${esc(meta.subject.name)} ${esc(meta.level.name)}</a> / Quiz</p>
      <header class="page-head">
        <div>
          <h1>${esc(meta.chapter.title)}</h1>
          <p class="muted">${esc(meta.subject.name)} · ${esc(meta.level.name)} · ${meta.level.points} p · 30 frågor i tre nivåer</p>
        </div>
        <a class="btn btn-ghost" href="${esc(back)}">Läs kapitlet</a>
      </header>

      <section class="card">
        <h2 style="margin-top:0">Välj svårighetsgrad</h2>
        <p class="muted small">Varje nivå har 10 frågor med fyra alternativ och en förklaring till varje alternativ. Du kan också träna alla 30 samtidigt.</p>
        <div class="grid three" style="margin-top:14px">
          ${meta.tiers.map((t) => {
            const best = scores[t.id];
            return `<a class="card" style="text-decoration:none" href="#/gymnasiequiz?subject=${encodeURIComponent(meta.subject.id)}&level=${encodeURIComponent(meta.level.id)}&chapter=${encodeURIComponent(meta.chapter.slug)}&tier=${encodeURIComponent(t.id)}&program=${encodeURIComponent(ctx.state.profile?.program || '')}&inriktning=${encodeURIComponent(ctx.state.profile?.inriktning || '')}&year=${encodeURIComponent(ctx.state.profile?.scope || '')}">
              <div class="between"><b>${esc(t.name)}</b><span class="badge">${t.count} frågor</span></div>
              <p class="muted small" style="margin:6px 0 0">${esc(t.description)}</p>
              <p class="small" style="margin:8px 0 0">${best ? `Bästa resultat: ${best.correct}/${best.total}` : 'Inte gjord ännu'}</p>
            </a>`;
          }).join('')}
        </div>
        <div class="row" style="margin-top:14px">
          <a class="btn btn-primary" href="#/gymnasiequiz?subject=${encodeURIComponent(meta.subject.id)}&level=${encodeURIComponent(meta.level.id)}&chapter=${encodeURIComponent(meta.chapter.slug)}&tier=alla&program=${encodeURIComponent(ctx.state.profile?.program || '')}&inriktning=${encodeURIComponent(ctx.state.profile?.inriktning || '')}&year=${encodeURIComponent(ctx.state.profile?.scope || '')}">Träna alla 30 frågor</a>
          ${allScore ? `<span class="muted small">Bästa resultat på alla 30: ${allScore.correct}/${allScore.total}</span>` : ''}
        </div>
      </section>
    </div>`;
  return el;
}

async function runner(ctx, meta, tier, back, query) {
  let quiz;
  try {
    quiz = await ctx.api.get(
      `/api/gym/quiz?subject=${encodeURIComponent(meta.subject.id)}&level=${encodeURIComponent(meta.level.id)}&chapter=${encodeURIComponent(meta.chapter.slug)}&tier=${encodeURIComponent(tier)}`,
    );
  } catch (error) {
    return messageView(ctx, 'Quizet kunde inte laddas', error.message, back);
  }

  const answers = new Array(quiz.total).fill(null);
  let index = 0;
  const el = document.createElement('div');
  el.className = 'page';

  const tierLabel = tier === 'alla' ? 'Alla 30 frågor' : quiz.tiers.find((t) => t.id === tier)?.name || tier;

  const renderQuestion = () => {
    const q = quiz.questions[index];
    el.innerHTML = `
      <p class="eyebrow"><a href="#/gymnasiet">Gymnasiet</a> / <a href="${esc(back)}">${esc(meta.chapter.title)}</a> / Quiz</p>
      <header class="page-head">
        <div>
          <h1>${esc(meta.chapter.title)}</h1>
          <p class="muted">${esc(tierLabel)} · ${esc(meta.subject.name)} ${esc(meta.level.name)}</p>
        </div>
        <button class="btn btn-ghost btn-sm" id="quit">Avbryt</button>
      </header>
      <div class="quiz-progress">
        <div class="progress"><i style="width:${Math.round(((index + 1) / quiz.total) * 100)}%"></i></div>
        <span class="small muted">${index + 1}/${quiz.total}</span>
      </div>
      <section class="card question-card">
        <div class="between" style="align-items:flex-start;gap:12px">
          <h3 style="margin:0">${esc(q.prompt)}</h3>
          <div class="row" style="gap:6px;justify-content:flex-end;flex-wrap:wrap">
            ${q.typeName ? `<span class="badge">${esc(q.typeName)}</span>` : ''}
            <span class="badge gray">${esc(quiz.tiers.find((t) => t.id === q.tier)?.short || q.tier)}</span>
          </div>
        </div>
        ${figureHtml(q.figure)}
        <div class="options">
          ${q.options.map((option, i) => `<button class="option ${answers[index] === i ? 'selected' : ''}" data-option="${i}">
            <span class="letter">${LETTERS[i]}</span><span>${esc(option)}</span></button>`).join('')}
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
      if (confirm('Vill du avbryta quizet? Dina svar sparas inte.')) ctx.go(`/gymnasiequiz?subject=${encodeURIComponent(meta.subject.id)}&level=${encodeURIComponent(meta.level.id)}&chapter=${encodeURIComponent(meta.chapter.slug)}&program=${encodeURIComponent(query.get('program') || '')}&inriktning=${encodeURIComponent(query.get('inriktning') || '')}&year=${encodeURIComponent(query.get('year') || '')}`);
    });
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
      const data = await ctx.api.post('/api/gym/quiz/submit', {
        subject: meta.subject.id,
        level: meta.level.id,
        chapter: meta.chapter.slug,
        tier,
        answers,
      });
      saveScore(meta.key, tier, data.result.correct, data.result.total);
      renderResults(data.result);
    } catch (error) {
      nextButton.disabled = false;
      nextButton.textContent = 'Rätta quizet';
      toast(error.message, 'error');
    }
  };

  const renderResults = (result) => {
    const percent = result.percent;
    el.innerHTML = `
      <p class="eyebrow"><a href="#/gymnasiet">Gymnasiet</a> / <a href="${esc(back)}">${esc(meta.chapter.title)}</a> / Resultat</p>
      <header class="page-head">
        <div>
          <h1>${result.correct} av ${result.total} rätt</h1>
          <p class="muted">${esc(tierLabel)} · ${esc(meta.subject.name)} ${esc(meta.level.name)}</p>
        </div>
        <div class="badge ${percent >= 80 ? 'green' : 'gold'}" style="font-size:14px;padding:8px 14px">${percent}%</div>
      </header>

      ${tier === 'alla' ? `<div class="grid three" style="margin-bottom:16px">
        ${Object.entries(result.byTier).map(([id, bucket]) => {
          const info = quiz.tiers.find((t) => t.id === id);
          return `<div class="card stat"><div class="k">${esc(info?.name || id)}</div><div class="v">${bucket.correct}/${bucket.total}</div><div class="s">Resultat per nivå</div></div>`;
        }).join('')}
      </div>` : ''}

      <div class="row" style="margin-bottom:16px">
        <a class="btn btn-primary" href="#/gymnasiequiz?subject=${encodeURIComponent(meta.subject.id)}&level=${encodeURIComponent(meta.level.id)}&chapter=${encodeURIComponent(meta.chapter.slug)}&program=${encodeURIComponent(query.get('program') || '')}&inriktning=${encodeURIComponent(query.get('inriktning') || '')}&year=${encodeURIComponent(query.get('year') || '')}">Gör om eller välj nivå</a>
        <a class="btn btn-ghost" href="${esc(back)}">Läs kapitlet</a>
      </div>

      <div class="stack">
        ${result.results.map((r, i) => {
          const q = quiz.questions[i];
          return `<div class="result-item ${r.correct ? 'ok' : 'bad'}">
            <div class="between" style="align-items:flex-start">
              <div>
                <b>${esc(q.prompt)}</b>
                ${q.typeName ? `<div class="muted tiny" style="margin-top:2px">${esc(q.typeName)}</div>` : ''}
              </div>
              <span class="badge ${r.correct ? 'green' : 'gray'}">${r.correct ? 'Rätt' : 'Fel'}</span>
            </div>
            ${figureHtml(q.figure)}
            <div class="small muted" style="margin-top:6px">Rätt svar: ${esc(q.options[r.correctIndex])}${r.correct ? '' : ` · ditt svar: ${r.answer === null ? 'inget' : esc(q.options[r.answer])}`}</div>
            <div class="explain"><b>Varför:</b> ${esc(r.explanation)}</div>
            <details style="margin-top:8px">
              <summary class="small" style="cursor:pointer">Förklaring per alternativ</summary>
              <ul class="lesson-bullets" style="margin-top:8px">
                ${q.options.map((option, optionIndex) => `<li><b>${LETTERS[optionIndex]}.</b> ${esc(option)} – ${esc(r.optionExplanations[optionIndex] || '')}</li>`).join('')}
              </ul>
            </details>
          </div>`;
        }).join('')}
      </div>`;
  };

  renderQuestion();
  return el;
}
