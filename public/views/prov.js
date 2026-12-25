// Prov: övningsprov med tidsgräns, autosparning och resultat per kunskapsområde.
import { esc, fmtClock, toast } from '../ui.js';
import { audioControl } from '../audio.js';
import { iconFor } from '../icons.js';

export async function provView(ctx, query) {
  const id = query.get('id');
  if (id) return examRunner(ctx, id);
  const data = await ctx.api.get('/api/exams');
  const el = document.createElement('div');

  if (!data.premium) {
    el.innerHTML = `
      <div class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Prov</p>
            <h1>Övningsprov som liknar riktiga skolprov</h1>
            <p class="muted">Prov med tidsgräns, blandade frågetyper och resultat per kunskapsområde ingår i Premium.</p>
          </div>
          <span class="badge">Premium</span>
        </header>
        <section class="card">
          <h2>Så fungerar proven</h2>
          <ul class="check-list">
            <li>Välj ämne, antal frågor och tidsgräns – högst 100 minuter.</li>
            <li>Blandade svårighetsgrader: grundläggande, medel och avancerad.</li>
            <li>Svaren sparas löpande så att ett tekniskt avbrott inte tappar arbetet.</li>
            <li>När tiden tar slut lämnas de svar som redan sparats in automatiskt.</li>
            <li>Efteråt får du resultat per område, förklaringar och nästa steg.</li>
          </ul>
          <p class="muted small">Du kan göra om ett prov hur många gånger som helst för att träna. Poäng ges bara första gången du svarar rätt på en fråga.</p>
          <a class="btn btn-primary" href="#/premium">Läs mer om Premium</a>
        </section>
      </div>`;
    return el;
  }

  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Prov</p>
          <h1>Övningsprov</h1>
          <p class="muted">Välj ämne och tidsgräns. Provet blandar grundläggande, medel och avancerad nivå och ger feedback per kunskapsområde.</p>
        </div>
        <span class="badge green">Premium</span>
      </header>

      <section class="card" style="margin-bottom:18px">
        <h2>Starta ett prov</h2>
        <div class="row" id="exam-subjects" style="margin-bottom:12px">
          ${data.subjects.map((subject, index) => `<button class="chip ${index === 0 ? 'active' : ''}" data-exam-subject="${subject.id}" data-level="${esc(subject.levelId || '')}">${iconFor(subject.icon)} ${esc(subject.name)}${subject.levelName ? ` ${esc(subject.levelName)}` : ''}</button>`).join('')}
        </div>
        <div class="exam-chapters" id="exam-chapters"></div>
        <div class="row" style="align-items:flex-end">
          <label class="field" style="margin:0"><span>Frågor</span>
            <select id="exam-count">${data.suggestions.map((item) => `<option value="${item.count}" ${item.count === 20 ? 'selected' : ''}>${item.count} frågor</option>`).join('')}</select>
          </label>
          <label class="field" style="margin:0"><span>Tidsgräns</span>
            <select id="exam-minutes">${data.suggestions.map((item) => `<option value="${item.minutes}" ${item.minutes === 60 ? 'selected' : ''}>${item.label} – ${item.minutes} min</option>`).join('')}</select>
          </label>
          <button class="btn btn-primary" id="exam-start">Starta provet</button>
          <span class="muted tiny">Högst ${data.maxMinutes} minuter.</span>
        </div>
      </section>

      <section class="card">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Tidigare prov</h2>
          <span class="muted small">${data.attempts.length} genomförda</span>
        </div>
        ${data.attempts.length ? `<div class="stack">
          ${data.attempts.map((attempt) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px">
              <div>
                <b>${esc(attempt.subject)}</b>
                ${attempt.chapters?.length ? `<div class="muted tiny">${attempt.chapters.map(esc).join(' · ')}</div>` : ''}
                <div class="muted small">${new Date(attempt.startedAt).toLocaleString('sv-SE')}${attempt.autoSubmitted ? ' · inlämnat när tiden tog slut' : ''}</div>
              </div>
              <div class="row">
                ${attempt.score != null ? `<span class="badge ${attempt.percent >= 75 ? 'green' : 'gray'}">${attempt.score}/${attempt.total} · ${attempt.percent}%</span>` : '<span class="badge gray">Ej inlämnat</span>'}
                ${attempt.score == null ? `<a class="btn btn-ghost btn-sm" href="#/prov?id=${esc(attempt.id)}">Fortsätt</a>` : ''}
              </div>
            </div>`).join('')}
        </div>` : '<p class="muted small">Du har inte gjort något prov ännu.</p>'}
      </section>
    </div>`;

  const requestedSubject = query.get('subject');
  const requestedChapter = query.get('kapitel');
  const initial = data.subjects.find((subject) => subject.id === requestedSubject) ?? data.subjects[0];
  let subjectId = initial?.id ?? '';
  let levelId = initial?.levelId ?? '';
  let scope = requestedChapter ? 'valda' : 'alla';
  const selected = new Set();

  const subjectChapters = () => data.subjects.find((subject) => subject.id === subjectId)?.chapters ?? [];

  const renderChapterPicker = () => {
    const box = el.querySelector('#exam-chapters');
    if (!box) return;
    const chapters = subjectChapters();
    if (!chapters.length) {
      box.innerHTML = '<p class="muted small" style="margin:0 0 10px">Det här ämnet har inga kapitel för din årskurs.</p>';
      return;
    }
    if (requestedChapter && initial?.id === subjectId) {
      const match = chapters.find((chapter) => chapter.id === requestedChapter || chapter.key === requestedChapter);
      if (match && !selected.size) selected.add(match.key);
    }
    box.innerHTML = `
      <div class="row" style="margin-bottom:8px;gap:16px">
        <label class="radio-line"><input type="radio" name="exam-scope" value="alla" ${scope === 'alla' ? 'checked' : ''}> <span>Hela ämnet</span></label>
        <label class="radio-line"><input type="radio" name="exam-scope" value="valda" ${scope === 'valda' ? 'checked' : ''}> <span>Valda kapitel</span></label>
        <span class="muted tiny">Välj ett kapitel eller flera – resultatet sparas per kapitel.</span>
      </div>
      <div class="chapter-checks">
        ${chapters.map((chapter) => `
          <label class="chapter-check ${selected.has(chapter.key) ? 'selected' : ''}">
            <input type="checkbox" value="${esc(chapter.key)}" ${selected.has(chapter.key) ? 'checked' : ''} ${scope === 'alla' ? 'disabled' : ''}>
            <span><b>${esc(chapter.title)}</b><span class="muted tiny">${chapter.areaCount} delkapitel</span></span>
          </label>`).join('')}
      </div>`;

    box.querySelectorAll('input[name="exam-scope"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        scope = radio.value;
        renderChapterPicker();
      });
    });
    box.querySelectorAll('.chapter-check input').forEach((input) => {
      input.addEventListener('change', () => {
        if (input.checked) selected.add(input.value);
        else selected.delete(input.value);
        input.closest('.chapter-check')?.classList.toggle('selected', input.checked);
      });
    });
  };

  el.querySelectorAll('[data-exam-subject]').forEach((chip) => {
    chip.addEventListener('click', () => {
      el.querySelectorAll('[data-exam-subject]').forEach((item) => item.classList.toggle('active', item === chip));
      subjectId = chip.dataset.examSubject;
      levelId = chip.dataset.level;
      scope = 'alla';
      selected.clear();
      renderChapterPicker();
    });
  });

  renderChapterPicker();

  el.querySelector('#exam-start')?.addEventListener('click', async () => {
    const button = el.querySelector('#exam-start');
    if (scope === 'valda' && !selected.size) {
      toast('Välj minst ett kapitel, eller välj Hela ämnet.', 'error');
      return;
    }
    button.disabled = true;
    try {
      const result = await ctx.api.post('/api/exams', {
        subject: subjectId,
        level: levelId || undefined,
        chapters: scope === 'valda' ? [...selected] : [],
        count: Number(el.querySelector('#exam-count').value),
        minutes: Number(el.querySelector('#exam-minutes').value),
      });
      ctx.go(`/prov?id=${result.exam.id}`);
    } catch (error) {
      button.disabled = false;
      toast(error.message, 'error');
    }
  });

  return el;
}

async function examRunner(ctx, id) {
  const data = await ctx.api.get(`/api/exams/${id}`);
  const exam = data.exam;
  const el = document.createElement('div');

  if (exam.submittedAt) {
    el.innerHTML = `
      <div class="page">
        <p class="eyebrow">Prov</p>
        <h1>Provet är inlämnat</h1>
        <div class="banner info" style="margin-bottom:16px"><div><b>${esc(exam.title)}</b>Provet lämnades in ${new Date(exam.submittedAt).toLocaleString('sv-SE')}. Resultatet finns på utvecklingssidan.</div></div>
        <div class="row"><a class="btn btn-primary" href="#/prov">Till proven</a><a class="btn btn-ghost" href="#/utveckling">Utveckling</a></div>
      </div>`;
    return el;
  }

  const answers = new Array(exam.total).fill(null);
  (exam.answers || []).forEach((value, index) => {
    if (Number.isInteger(value)) answers[index] = value;
  });
  let index = answers.findIndex((value) => value === null);
  if (index < 0) index = 0;
  let finished = false;
  let remaining = exam.remainingSeconds;
  let saving = false;

  el.className = 'page';

  const save = async () => {
    if (finished || saving) return;
    saving = true;
    try {
      await ctx.api.put(`/api/exams/${exam.id}`, { answers });
    } catch {
      /* sparas igen vid nästa tillfälle */
    } finally {
      saving = false;
    }
  };

  const submit = async (auto = false) => {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    await save();
    try {
      const result = await ctx.api.post(`/api/exams/${exam.id}/submit`, { answers });
      ctx.setBalance(result.balance);
      renderResult(result.result);
    } catch (error) {
      finished = false;
      toast(error.message, 'error');
    }
  };

  const renderQuestion = () => {
    const question = exam.questions[index];
    el.innerHTML = `
      <div class="between" style="margin-bottom:10px">
        <p class="eyebrow" style="margin:0">Prov · ${esc(exam.subject)} · ${esc(exam.grade)}</p>
        <div class="exam-clock" id="clock">${fmtClock(remaining)}</div>
      </div>
      <header class="page-head">
        <div>
          <h1>${esc(exam.title)}</h1>
          <p class="muted">Fråga ${index + 1} av ${exam.total} · ${exam.minutes} minuters tidsgräns</p>
        </div>
        <button class="btn btn-ghost btn-sm" id="exam-submit">Lämna in</button>
      </header>
      <div class="quiz-progress">
        <div class="progress"><i style="width:${Math.round(((answers.filter((value) => value !== null).length) / exam.total) * 100)}%"></i></div>
        <span class="small muted">${answers.filter((value) => value !== null).length}/${exam.total} besvarade</span>
      </div>
      <section class="card question-card">
        <div class="quiz-instruction">
          <span class="muted small">Läs frågan och välj ett svar.</span>
          ${audioControl('Läs frågan och välj ett svar.', 'Lyssna på instruktionen')}
        </div>
        <div class="between" style="align-items:flex-start;gap:12px">
          <h3 style="margin:0">${esc(question.prompt)}</h3>
          <span class="badge gray">${question.tier === 'avancerad' ? 'Avancerad · 3 p' : question.tier === 'medel' ? 'Medel · 2 p' : 'Grund · 1 p'}</span>
        </div>
        <div class="muted tiny" style="margin-top:2px">${esc(question.areaTitle || '')}</div>
        <div class="question-audio">${audioControl(question.prompt, 'Lyssna på frågan')}</div>
        ${question.figure?.svg ? `<figure class="lesson-figure"><div class="lesson-figure-svg">${question.figure.svg}</div></figure>` : ''}
        <div class="options">
          ${question.options.map((option, optionIndex) => `<div class="option-row">
            <button class="option ${answers[index] === optionIndex ? 'selected' : ''}" data-option="${optionIndex}">
              <span class="letter">${'ABCD'[optionIndex]}</span><span>${esc(option)}</span>
            </button>
            ${audioControl(option, `Lyssna på alternativ ${'ABCD'[optionIndex]}`)}
          </div>`).join('')}
        </div>
        <div class="between">
          <button class="btn btn-ghost" id="prev" ${index === 0 ? 'disabled' : ''}>← Föregående</button>
          <button class="btn btn-primary" id="next">${index === exam.total - 1 ? 'Gå till inlämning' : 'Nästa fråga →'}</button>
        </div>
      </section>
      <div class="q-grid" style="margin-top:14px">
        ${exam.questions.map((item, itemIndex) => `<button class="q-dot ${answers[itemIndex] !== null ? 'answered' : ''} ${itemIndex === index ? 'current' : ''}" data-jump="${itemIndex}" aria-label="Fråga ${itemIndex + 1}">${itemIndex + 1}</button>`).join('')}
      </div>`;

    el.querySelectorAll('[data-option]').forEach((button) => {
      button.addEventListener('click', () => {
        answers[index] = Number(button.dataset.option);
        save();
        renderQuestion();
      });
    });
    el.querySelectorAll('[data-jump]').forEach((button) => {
      button.addEventListener('click', () => { index = Number(button.dataset.jump); renderQuestion(); });
    });
    el.querySelector('#prev').addEventListener('click', () => { index = Math.max(0, index - 1); renderQuestion(); });
    el.querySelector('#next').addEventListener('click', () => {
      if (index < exam.total - 1) { index += 1; renderQuestion(); return; }
      el.querySelector('#exam-submit').click();
    });
    el.querySelector('#exam-submit').addEventListener('click', () => {
      const unanswered = answers.filter((value) => value === null).length;
      const message = unanswered
        ? `Du har ${unanswered} obesvarade frågor. Vill du lämna in ändå?`
        : 'Vill du lämna in provet?';
      if (window.confirm(message)) submit(false);
    });
  };

  const renderResult = (result) => {
    const percent = result.percent;
    el.innerHTML = `
      <p class="eyebrow">Resultat · ${esc(exam.subject)}</p>
      <header class="page-head">
        <div>
          <h1>${result.correct} av ${result.total} rätt</h1>
          <p class="muted">${esc(exam.title)} · ${result.minutesUsed} minuter${result.autoSubmitted ? ' · tiden tog slut' : ''}</p>
        </div>
        <div class="badge ${percent >= 75 ? 'green' : 'gold'}" style="font-size:14px;padding:8px 14px">${percent}%</div>
      </header>
      <div class="grid three" style="margin-bottom:18px">
        <div class="card stat"><div class="k">Rätt svar</div><div class="v">${result.correct}/${result.total}</div><div class="s">${percent} % rätt</div></div>
        <div class="card stat"><div class="k">Nya poäng</div><div class="v">+${result.pointsAwarded}</div><div class="s">endast frågor som inte gett poäng förut</div></div>
        <div class="card stat"><div class="k">Nivå</div><div class="v">${esc(result.grade)}</div><div class="s">provbetyg A–F</div></div>
      </div>

      <section class="card" style="margin-bottom:18px">
        <h2>Resultat per kapitel</h2>
        <p class="muted small">Kapitlen redovisas var för sig så att resultaten aldrig blandas.</p>
        <div class="stack">
          ${(result.chapters ?? result.areas ?? []).map((chapter) => `<div>
            <div class="between"><b>${esc(chapter.title)}</b><span class="muted small">${chapter.correct}/${chapter.total} · ${chapter.percent}%</span></div>
            <div class="progress" style="margin-top:6px"><i style="width:${chapter.percent}%;background:${chapter.percent >= 75 ? 'linear-gradient(90deg,#7ED3B2,#1F8A70)' : 'linear-gradient(90deg,var(--pink),var(--berry))'}"></i></div>
          </div>`).join('')}
        </div>
        ${result.areas?.length ? `<details style="margin-top:12px">
          <summary class="small">Resultat per delkapitel</summary>
          <div class="stack" style="margin-top:8px">
            ${result.areas.map((area) => `<div class="between small">
              <span>${esc(area.title)}</span><span class="muted">${area.correct}/${area.total} · ${area.percent}%</span>
            </div>`).join('')}
          </div>
        </details>` : ''}
      </section>

      <section class="card" style="margin-bottom:18px">
        <h2>Nästa steg</h2>
        <ul class="check-list">${result.recommendations.map((tip) => `<li>${esc(tip)}</li>`).join('')}</ul>
        ${result.strengths.length ? `<p class="small"><b>Du behärskar:</b> ${result.strengths.map(esc).join(', ')}</p>` : ''}
        <div class="row" style="margin-top:8px">
          <a class="btn btn-primary" href="#/studie">Läs teorin igen</a>
          <a class="btn btn-secondary" href="#/prov">Gör om ett prov</a>
          <a class="btn btn-ghost" href="#/utveckling">Se utvecklingen</a>
        </div>
      </section>

      <h2>Alla frågor</h2>
      <div class="stack" style="margin-top:12px">
        ${result.results.map((item) => `
          <div class="result-item ${item.correct ? 'ok' : 'bad'}">
            <div class="between" style="align-items:flex-start">
              <b>${esc(item.prompt)}</b>
              <span class="badge ${item.correct ? 'green' : 'gray'}">${item.correct ? 'Rätt' : 'Fel'}${item.pointsAwarded ? ` · +${item.pointsAwarded} p` : ''}</span>
            </div>
            <div class="row" style="margin-top:6px">${audioControl(item.prompt, 'Lyssna på frågan')}</div>
            <div class="small muted" style="margin-top:6px">Rätt svar: ${esc(item.options[item.correctIndex])}${item.correct ? '' : ` · ditt svar: ${item.answer === null ? 'inget' : esc(item.options[item.answer])}`}</div>
            <div class="explain">${esc(item.explanation || '')}</div>
            <div class="row" style="margin-top:6px">${audioControl(item.explanation || '', 'Lyssna på förklaringen')}</div>
            ${item.optionExplanations?.length ? `<details class="option-why"><summary>Varför varje alternativ är rätt eller fel</summary><ul>
              ${item.options.map((option, optionIndex) => `<li class="option-why-row ${optionIndex === item.correctIndex ? 'ok' : optionIndex === item.answer ? 'bad' : ''}">
                <span class="letter">${'ABCD'[optionIndex]}</span><div><b>${esc(option)}</b><p>${esc(item.optionExplanations[optionIndex] || '')}</p></div></li>`).join('')}
            </ul></details>` : ''}
          </div>`).join('')}
      </div>`;
  };

  const timer = setInterval(() => {
    remaining = Math.max(0, remaining - 1);
    const clock = el.querySelector('#clock');
    if (clock) clock.textContent = fmtClock(remaining);
    if (remaining === 0) submit(true);
  }, 1000);

  window.addEventListener('hashchange', () => clearInterval(timer), { once: true });
  renderQuestion();
  return el;
}
