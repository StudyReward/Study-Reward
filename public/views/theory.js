// Teori för moderna språk: översikt per nivå och lektionssida med kunskapstest.
import { esc, toast, LETTERS } from '../ui.js';
import { audioControl, audioMini } from '../audio.js';
import { icon, iconFor } from '../icons.js';

const stageLevelFor = (stage, levels) => {
  const ids = levels.map((level) => level.id);
  for (const id of stage.levels ?? []) {
    if (ids.includes(id)) return id;
    const short = String(id).replace(/^g/, '');
    if (ids.includes(short)) return short;
  }
  return levels[0]?.id ?? '';
};

const hrefOverview = (subjectId, level) => `#/teori/${encodeURIComponent(subjectId)}${level ? `?level=${encodeURIComponent(level)}` : ''}`;
const hrefLesson = (subjectId, lessonId, level) => `#/teori/${encodeURIComponent(subjectId)}/${encodeURIComponent(lessonId)}${level ? `?level=${encodeURIComponent(level)}` : ''}`;

export async function theoryView(ctx, parts, query) {
  const subjectId = parts[1];
  if (!subjectId) return theoryPicker(ctx);
  const level = query.get('level') || '';
  const lessonId = parts[2] ? decodeURIComponent(parts[2]) : '';
  const params = new URLSearchParams();
  if (level) params.set('level', level);
  const suffix = params.size ? `?${params}` : '';
  if (lessonId) {
    const data = await ctx.api.get(`/api/study/theory/${encodeURIComponent(subjectId)}/${encodeURIComponent(lessonId)}${suffix}`);
    return lessonPage(ctx, data, level);
  }
  const data = await ctx.api.get(`/api/study/theory/${encodeURIComponent(subjectId)}${suffix}`);
  return overviewPage(ctx, data, level);
}

function levelPicker(data, level, subjectId) {
  if (!data.levels?.length) return '';
  return `
    <div class="field" style="margin:0;min-width:220px">
      <label for="theory-level">Nivå</label>
      <select id="theory-level">
        ${data.levels.map((item) => `<option value="${esc(item.id)}" ${String(item.id) === String(level) ? 'selected' : ''}>${esc(item.label)} · ${esc(item.cefr)}</option>`).join('')}
      </select>
      <p class="muted small" style="margin:6px 0 0">Nivåerna är StudyRewards egen progression och följer Lgr22 och Gy25.</p>
    </div>`;
}

function attachLevel(ctx, el, data, subjectId) {
  el.querySelector('#theory-level')?.addEventListener('change', (event) => {
    ctx.go(`/teori/${subjectId}?level=${encodeURIComponent(event.target.value)}`);
  });
}

async function theoryPicker(ctx) {
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Studera</p>
          <h1>Teori i moderna språk</h1>
          <p class="muted">Spanska, franska och tyska – sex områden och tre nivåsteg per språk.</p>
        </div>
        <a class="btn btn-ghost" href="#/studie">Alla ämnen</a>
      </header>
      <div class="grid subjects">
        ${['spanska', 'franska', 'tyska'].map((id) => `
          <a class="subject-card" href="#/teori/${id}">
            <div class="top"><span class="emoji">${icon('languages')}</span><span class="badge gray">18 lektioner</span></div>
            <b>${id === 'spanska' ? 'Spanska' : id === 'franska' ? 'Franska' : 'Tyska'}</b>
            <div class="muted">Grammatik · Ordförråd · Uttal · Kommunikation · Kultur · Läsförståelse</div>
          </a>`).join('')}
      </div>
    </div>`;
  return el;
}

function overviewPage(ctx, data, level) {
  const subjectId = data.language.id;
  const current = level || (data.stage.levels.find((id) => /^\d$/.test(id)) ?? data.levelId);
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="#/studie">Studera</a> / ${esc(data.language.name)} / Teori</p>
      <header class="page-head">
        <div>
          <h1>${iconFor(data.language.icon)} Teori i ${esc(data.language.name.toLowerCase())}</h1>
          <p class="muted">${data.totals.lessons} lektioner i ${data.totals.categories} områden · ${data.totals.completed} genomförda · ${esc(data.stage.label)} (${esc(data.stage.cefr)})</p>
        </div>
        ${levelPicker(data, current, subjectId)}
      </header>

      <section class="card" style="margin-bottom:16px">
        <div class="between" style="align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div style="flex:1;min-width:240px">
            <h2 style="margin:0">Välj nivåsteg</h2>
            <p class="muted small" style="margin:6px 0 0">Varje steg har sex lektioner – en per område. Innehållet bygger på varandra men kan läsas i valfri ordning.</p>
          </div>
          <div class="theory-stages">
            ${data.stages.map((stage) => `
              <a class="chip ${stage.current ? 'active' : ''}" href="${hrefOverview(subjectId, stageLevelFor(stage, data.levels))}">
                ${esc(stage.label)} · ${esc(stage.cefr)} <span class="muted small">(${stage.lessonCount})</span>
              </a>`).join('')}
          </div>
        </div>
        <p class="muted small" style="margin-top:10px">${esc(data.stage.description)}</p>
      </section>

      <div class="theory-cats">
        ${data.categories.map((category) => `
          <section class="card theory-cat">
            <div class="between" style="align-items:flex-start;gap:10px">
              <h2 style="margin:0">${iconFor(category.icon)} ${esc(category.title)}</h2>
              <span class="badge gray">${category.lessons.length} lektion${category.lessons.length === 1 ? '' : 'er'}</span>
            </div>
            <p class="muted small">${esc(category.description)}</p>
            <div class="theory-lessons">
              ${category.lessons.map((lesson) => `
                <a class="theory-lesson" href="${hrefLesson(subjectId, lesson.id, current)}">
                  <div>
                    <b>${esc(lesson.title)}</b>
                    <p>${esc(lesson.description)}</p>
                    <span class="muted small">${lesson.minutes} min · ${lesson.examples} exempel · ${lesson.vocabulary} ord</span>
                  </div>
                  <div class="theory-lesson-status">
                    ${lesson.completed ? `<span class="badge green">Klar${lesson.bestScore ? ` · ${lesson.bestScore.correct}/${lesson.bestScore.total}` : ''}</span>` : '<span class="badge">Ny</span>'}
                  </div>
                </a>`).join('')}
            </div>
          </section>`).join('')}
      </div>
    </div>`;
  attachLevel(ctx, el, data, subjectId);
  return el;
}

const bullets = (items) => `<ul class="lesson-bullets">${(items ?? []).map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

const tableHtml = (table) => `
  <div class="theory-table">
    <table class="table">
      <thead><tr>${(table.head ?? []).map((head) => `<th>${esc(head)}</th>`).join('')}</tr></thead>
      <tbody>${(table.rows ?? []).map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    ${table.note ? `<p class="muted small">${esc(table.note)}</p>` : ''}
  </div>`;

function lessonPage(ctx, data, level) {
  const lesson = data.lesson;
  const subjectId = data.language.id;
  const current = level || (String(data.levelId).startsWith('g') ? String(data.levelId).slice(1) : data.levelId);
  const quizHref = data.profile?.track === 'gym'
    ? `#/gymnasiequiz?subject=${encodeURIComponent(subjectId)}&level=${encodeURIComponent(data.levelId)}`
    : `#/quiz?area=${encodeURIComponent(`grund:${data.profile?.scope}:${subjectId}:${data.quiz?.area ?? 'grammatik'}`)}`;
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page theory-page">
      <p class="eyebrow"><a href="#/studie">Studera</a> / <a href="${hrefOverview(subjectId, current)}">${esc(data.language.name)} · teori</a> / ${esc(data.category?.title ?? '')}</p>
      <header class="page-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:8px">
            <span class="badge">${data.category ? `${iconFor(data.category.icon)} ` : ''}${esc(data.category?.title ?? '')}</span>
            <span class="badge gray">${esc(data.stage.label)} · ${esc(data.stage.cefr)}</span>
            ${data.progress ? `<span class="badge green">Klar · ${data.progress.correct}/${data.progress.total}</span>` : ''}
          </div>
          <h1>${esc(lesson.title)}</h1>
          <p class="muted">${esc(lesson.description)}</p>
          <p class="muted small">Cirka ${Math.max(4, Math.round(lesson.examples.length + lesson.rules.length * 2))} minuters läsning · ${lesson.examples.length} exempel · ${lesson.vocab.length} ord</p>
        </div>
        ${levelPicker(data, current, subjectId)}
      </header>

      <section class="card theory-block">
        <h2>Det här lär du dig</h2>
        <p>${esc(lesson.intro)}</p>
        <div class="row" style="margin:-4px 0 10px">${audioControl(`${lesson.intro}. ${lesson.goals.join('. ')}`, 'Lyssna på introduktionen')}</div>
        <h3>Mål för lektionen</h3>
        ${bullets(lesson.goals)}
        <div class="theory-tip"><b>Läs så här:</b> Läs förklaringen först, titta sedan på exemplen och gör kunskapstestet sist. Testet bygger på lektionens egna exempel och regler.</div>
      </section>

      <section class="card theory-block">
        <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0">Grundläggande förklaring</h2>
          ${audioControl(lesson.explain.join(' '), 'Lyssna på förklaringen')}
        </div>
        ${lesson.explain.map((text) => `<p>${esc(text)}</p>`).join('')}
      </section>

      <section class="card theory-block">
        <h2>Regler och strukturer</h2>
        ${lesson.rules.map((rule) => `
          <div class="theory-rule">
            <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
              <h3 style="margin:0">${esc(rule.title)}</h3>
              ${audioControl(`${rule.title}. ${rule.text}`, 'Lyssna på regeln')}
            </div>
            <p>${esc(rule.text)}</p>
            ${rule.examples?.length ? `
              <table class="table">
                <thead><tr><th>${esc(data.language.name)}</th><th>Svenska</th></tr></thead>
                <tbody>${rule.examples.map((pair) => `<tr><td>${esc(pair[0])}</td><td>${esc(pair[1])}</td></tr>`).join('')}</tbody>
              </table>` : ''}
          </div>`).join('')}
      </section>

      ${lesson.tables?.length ? `
        <section class="card theory-block">
          <h2>Tabeller och översikter</h2>
          ${lesson.tables.map((table) => `<h3>${esc(table.title)}</h3>${tableHtml(table)}`).join('')}
        </section>` : ''}

      <section class="card theory-block">
        <h2>Exempel med förklaring</h2>
        <p class="muted small">Exemplen går från enkla till mer avancerade. Läs meningen, översättningen och varför regeln används.</p>
        ${lesson.examples.map((example, index) => `
          <div class="theory-example">
            <div class="theory-example-head">
              <span class="badge gray">${index + 1}</span>
              <div>
                <b>${esc(example.target)}</b>
                <p class="theory-example-sv">${esc(example.sv)}</p>
              </div>
              ${audioControl(`${example.target}. ${example.sv}. ${example.why}`, 'Lyssna på exemplet')}
            </div>
            <p><b>Hur meningen är uppbyggd:</b> ${esc(example.why)}</p>
            ${example.note ? `<p class="muted small">${esc(example.note)}</p>` : ''}
          </div>`).join('')}
      </section>

      ${lesson.compare ? `
        <section class="card theory-block">
          <h2>Jämförelser</h2>
          <h3>${esc(lesson.compare.title)}</h3>
          <p>${esc(lesson.compare.text)}</p>
          <table class="table">
            <thead><tr><th>${esc(data.language.name)}</th><th>Svenska</th><th>Används när</th></tr></thead>
            <tbody>${lesson.compare.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </section>` : ''}

      <section class="card theory-block">
        <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0">Varför fungerar det så?</h2>
          ${audioControl(lesson.why, 'Lyssna på förklaringen')}
        </div>
        <p>${esc(lesson.why)}</p>
      </section>

      <section class="card theory-block">
        <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0">Undantag och vanliga misstag</h2>
          ${audioControl(lesson.mistakes.map((mistake) => `Fel: ${mistake.wrong}. Rätt: ${mistake.right}. ${mistake.why}`).join(' '), 'Lyssna på misstagen')}
        </div>
        ${lesson.mistakes.map((mistake) => `
          <div class="theory-mistake">
            <p><span class="badge gray">Fel</span> <s>${esc(mistake.wrong)}</s></p>
            <p><span class="badge green">Rätt</span> <b>${esc(mistake.right)}</b></p>
            <p class="muted small">${esc(mistake.why)}</p>
          </div>`).join('')}
        <h3>Undantag att känna till</h3>
        ${bullets(lesson.exceptions)}
      </section>

      <section class="card theory-block">
        <h2>Ordförråd och viktiga begrepp</h2>
        <table class="table">
          <thead><tr><th>${esc(data.language.name)}</th><th>Svenska</th></tr></thead>
          <tbody>${lesson.vocab.map((pair) => `<tr><td><span class="vocab-cell">${esc(pair[0])}${audioMini(`${pair[0]}. ${pair[1]}.`, 'Lyssna på ordet')}</span></td><td>${esc(pair[1])}</td></tr>`).join('')}</tbody>
        </table>
      </section>

      <section class="card theory-block">
        <h2>Praktisk användning</h2>
        <h3>${esc(lesson.dialogue.title)}</h3>
        <div class="theory-dialogue">
          ${lesson.dialogue.lines.map((line) => `
            <div class="theory-line">
              <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
                <b>${esc(line[0])}</b>
                ${audioControl(line[1], 'Lyssna på meningen')}
              </div>
              <p>${esc(line[1])}</p>
              <span class="muted small">${esc(line[2])}</span>
            </div>`).join('')}
        </div>
        ${lesson.dialogue.note ? `<p class="muted small">${esc(lesson.dialogue.note)}</p>` : ''}
        <h3>Öva på egen hand</h3>
        <ol class="lesson-steps">
          ${lesson.practice.map((item) => `<li>${esc(item.task)}${item.model ? `<br><span class="muted small">Exempel: ${esc(item.model)}</span>` : ''}</li>`).join('')}
        </ol>
      </section>

      <section class="card theory-block theory-summary">
        <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0">Sammanfattning</h2>
          ${audioControl(lesson.summary.join('. '), 'Lyssna på sammanfattningen')}
        </div>
        ${bullets(lesson.summary)}
        <h3>Gör det här efter lektionen</h3>
        ${bullets(lesson.apply)}
      </section>

      <section class="card theory-block" id="theory-test">
        <div class="between" style="align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <h2 style="margin:0">Kontrollera dina kunskaper</h2>
            <p class="muted small">Tio frågor med fyra alternativ. Du får förklaring direkt och resultatet sparas i din progression.</p>
          </div>
          <span class="badge" id="theory-check-count">0 av ${data.checks.length}</span>
        </div>
        <div class="theory-checks" id="theory-checks">
          ${data.checks.map((check, index) => `
            <div class="theory-check" data-q="${index}">
              <p class="theory-check-prompt"><b>${index + 1}.</b> ${esc(check.prompt)}</p>
              <div class="row" style="margin:6px 0 0">${audioControl(check.prompt, 'Lyssna på frågan')}</div>
              <div class="options">
                ${check.options.map((option, optionIndex) => `<div class="option-row">
                  <button type="button" class="option" data-opt="${optionIndex}">
                    <span class="letter">${LETTERS[optionIndex] ?? optionIndex + 1}</span><span>${esc(option)}</span>
                  </button>
                  ${audioControl(option, 'Lyssna på alternativet')}
                </div>`).join('')}
              </div>
              <div class="theory-feedback" hidden></div>
            </div>`).join('')}
        </div>
        <div id="theory-result" hidden></div>
      </section>

      <div class="row" style="margin-top:16px">
        <a class="btn btn-ghost" href="${hrefOverview(subjectId, current)}">← Tillbaka till teorin</a>
        <a class="btn btn-ghost" href="${hrefLesson(subjectId, data.previous.id, current)}">Förra: ${esc(data.previous.title)}</a>
        <a class="btn btn-secondary" href="${hrefLesson(subjectId, data.next.id, current)}">Nästa: ${esc(data.next.title)}</a>
      </div>
    </div>`;
  attachLevel(ctx, el, data, subjectId);
  attachChecks(ctx, el, data, subjectId, current, quizHref);
  return el;
}

function attachChecks(ctx, el, data, subjectId, level, quizHref) {
  const answers = new Map();
  const total = data.checks.length;
  const counter = el.querySelector('#theory-check-count');
  const result = el.querySelector('#theory-result');
  let saved = false;

  const complete = async () => {
    const correct = data.checks.reduce((sum, check, index) => sum + (answers.get(index) === check.correctIndex ? 1 : 0), 0);
    const box = document.createElement('div');
    box.className = 'theory-result-box';
    box.innerHTML = `
      <p class="eyebrow" style="margin:0">Resultat</p>
      <h3 style="margin:4px 0">${correct} av ${total} rätt</h3>
      <p class="muted small" style="margin:0 0 12px">${correct === total ? 'Allt rätt – du har förstått lektionen.' : correct >= total * 0.7 ? 'Bra jobbat. Läs igenom förklaringarna till frågorna du missade.' : 'Läs lektionen igen och gör om testet – särskilt exemplen och misstagen.'}</p>
      <div class="row">
        <button type="button" class="btn btn-ghost" id="theory-retry">Gör om testet</button>
        <a class="btn btn-primary" href="${quizHref}">Öva vidare i quizet</a>
        <a class="btn btn-ghost" href="${hrefOverview(subjectId, level)}">Tillbaka till teorin</a>
      </div>`;
    result.hidden = false;
    result.replaceChildren(box);
    box.querySelector('#theory-retry').addEventListener('click', () => {
      answers.clear();
      el.querySelectorAll('.theory-check').forEach((block) => {
        delete block.dataset.answered;
        const feedback = block.querySelector('.theory-feedback');
        feedback.hidden = true;
        feedback.className = 'theory-feedback';
        feedback.replaceChildren();
        block.querySelectorAll('[data-opt]').forEach((button) => {
          button.disabled = false;
          button.classList.remove('correct', 'wrong', 'selected');
        });
      });
      result.hidden = true;
      result.replaceChildren();
      saved = false;
      counter.textContent = `0 av ${total}`;
      el.querySelector('#theory-test').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    if (saved) return;
    saved = true;
    try {
      const response = await ctx.api.post('/api/study/theory/progress', {
        subjectId, lessonId: data.lesson.id, level, correct, total,
      });
      if (response?.balance != null) ctx.setBalance(response.balance);
      toast('Resultatet är sparat.', 'success');
    } catch (error) {
      saved = false;
      toast(error.message || 'Resultatet kunde inte sparas.', 'error');
    }
  };

  el.querySelectorAll('.theory-check').forEach((block) => {
    const index = Number(block.dataset.q);
    const check = data.checks[index];
    const feedback = block.querySelector('.theory-feedback');
    block.querySelectorAll('[data-opt]').forEach((button) => {
      button.addEventListener('click', () => {
        if (block.dataset.answered) return;
        block.dataset.answered = 'true';
        const choice = Number(button.dataset.opt);
        const correct = choice === check.correctIndex;
        answers.set(index, choice);
        block.querySelectorAll('[data-opt]').forEach((option) => {
          option.disabled = true;
          const optionIndex = Number(option.dataset.opt);
          if (optionIndex === check.correctIndex) option.classList.add('correct');
          if (optionIndex === choice && !correct) option.classList.add('wrong');
        });
        feedback.hidden = false;
        feedback.className = `theory-feedback ${correct ? 'ok' : 'bad'}`;
        feedback.innerHTML = `
          <p><b>${correct ? 'Rätt!' : 'Inte riktigt.'}</b> ${esc(check.explanation)}</p>
          <div class="row" style="margin-top:6px">${audioControl(check.explanation, 'Lyssna på förklaringen')}</div>
          <details class="option-why">
            <summary>Varför de andra alternativen inte passar</summary>
            <ul>${check.options.map((option, optionIndex) => `
              <li class="option-why-row ${optionIndex === check.correctIndex ? 'ok' : 'bad'}">
                <b>${LETTERS[optionIndex] ?? optionIndex + 1}. ${esc(option)}</b>
                <p>${esc(check.optionExplanations?.[optionIndex] ?? '')}</p>
              </li>`).join('')}</ul>
          </details>`;
        counter.textContent = `${answers.size} av ${total}`;
        if (answers.size === total) complete();
      });
    });
  });
}
