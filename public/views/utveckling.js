// Utveckling: en plats för AI-coachen, prov, studietimern och framstegen.
import { esc, fmtDate, fmtPoints, toast } from '../ui.js';
import { icon } from '../icons.js';

export async function utvecklingView(ctx) {
  let data = null;
  try {
    data = await ctx.api.get('/api/progress');
    ctx.setBalance(data.balance);
  } catch { /* hubben fungerar utan statistik */ }

  const tools = [
    { href: '#/chatt', icon: 'message-circle', title: 'AI-coachen', text: 'Förklaringar, steg-för-steg-hjälp och sammanfattningar av ditt material.' },
    { href: '#/prov', icon: 'notebook-pen', title: 'Prov och övningsprov', text: 'Träna på tid med blandade frågor och se resultat per område.' },
    { href: '#/utveckling/framsteg', icon: 'chart-no-axes-combined', title: 'Framsteg och resultat', text: 'Rätt och fel per ämne, dina styrkor och nästa steg.' },
    { href: '#/timer', icon: 'timer', title: 'Studietimer', text: 'Mät din studietid och följ veckans pass.' },
  ];

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Utveckling</p>
          <h1>Din lärstudio</h1>
          <p class="muted">Coach, prov, resultat och studietid samlade på ett ställe.</p>
        </div>
        <span class="badge ${data?.premium ? 'green' : ''}">${data?.premium ? 'Premium' : 'Free'}</span>
      </header>

      ${data ? `<div class="hub-stats">
        <div><span class="hub-stat-v">${fmtPoints(data.balance)}</span><span class="hub-stat-k">poäng</span></div>
        <div><span class="hub-stat-v">${fmtPoints(data.answered)}</span><span class="hub-stat-k">besvarade frågor</span></div>
        <div><span class="hub-stat-v">${data.percent}%</span><span class="hub-stat-k">rätt</span></div>
        <div><span class="hub-stat-v">${data.exams.length}</span><span class="hub-stat-k">prov</span></div>
      </div>` : ''}

      <div class="hub-grid">
        ${tools.map(tool => `
          <a class="hub-card" href="${tool.href}">
            <span class="hub-icon" aria-hidden="true">${icon(tool.icon)}</span>
            <b>${tool.title}</b>
            <span class="muted small">${tool.text}</span>
            <span class="hub-arrow" aria-hidden="true">→</span>
          </a>`).join('')}
      </div>
    </div>`;
  return el;
}

// Detaljerad framstegssida med resultat per ämne och personlig studieplan.
export async function progressView(ctx) {
  const data = await ctx.api.get('/api/progress');
  ctx.setBalance(data.balance);
  let plan = null;
  if (data.premium) {
    try {
      const result = await ctx.api.get('/api/study-plan');
      plan = result.plan;
    } catch { /* planen är frivillig */ }
  }

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow"><a href="#/utveckling">Utveckling</a> / Framsteg</p>
          <h1>Din utveckling</h1>
          <p class="muted">Allt räknas från dina svar: rätt och fel per ämne, poäng och genomförda prov.</p>
        </div>
        <span class="badge ${data.premium ? 'green' : ''}">${data.premium ? 'Premium' : 'Free'}</span>
      </header>

      <div class="grid three" style="margin-bottom:18px">
        <div class="card stat"><div class="k">Poäng</div><div class="v">${fmtPoints(data.balance)}</div><div class="s">1–3 poäng per rätt svar</div></div>
        <div class="card stat"><div class="k">Besvarade frågor</div><div class="v">${fmtPoints(data.answered)}</div><div class="s">${fmtPoints(data.correct)} rätt · ${fmtPoints(data.wrong)} fel</div></div>
        <div class="card stat"><div class="k">Andel rätt</div><div class="v">${data.percent}%</div><div class="s">${data.exams.length} genomförda prov</div></div>
      </div>

      <div class="grid two" style="margin-bottom:18px">
        <section class="card">
          <h3>Dina starkaste ämnen</h3>
          ${data.strongest.length ? data.strongest.map((subject) => `
            <div class="between" style="margin-top:10px">
              <span>${esc(subject.name)}</span><span class="badge green">${subject.percent}%</span>
            </div>`).join('') : '<p class="muted small">Gör fler frågor så syns dina styrkor här.</p>'}
        </section>
        <section class="card">
          <h3>Här har du mest att vinna</h3>
          ${data.weakest.length ? data.weakest.map((subject) => `
            <div class="between" style="margin-top:10px">
              <span>${esc(subject.name)}</span><span class="badge gold">${subject.percent}%</span>
            </div>`).join('') : '<p class="muted small">Inget område sticker ut som svagt ännu.</p>'}
        </section>
      </div>

      ${data.timeline.length ? `
      <section class="card" style="margin-bottom:18px">
        <h3>Senaste två veckorna</h3>
        <div class="timeline">
          ${data.timeline.map((day) => {
            const max = Math.max(...data.timeline.map((item) => item.total), 1);
            return `<div class="timeline-col" title="${day.day}: ${day.correct}/${day.total} rätt">
              <div class="timeline-bar"><i style="height:${Math.max(6, Math.round((day.total / max) * 100))}%;background:${day.total ? 'linear-gradient(180deg,var(--pink),var(--berry))' : 'var(--line)'}"></i></div>
              <span class="tiny muted">${day.day.slice(8)}</span>
            </div>`;
          }).join('')}
        </div>
      </section>` : ''}

      <section class="card" style="margin-bottom:18px">
        <div class="between" style="margin-bottom:8px">
          <h3 style="margin:0">Resultat per ämne</h3>
          <span class="muted small">${data.subjects.length} ämnen med svar</span>
        </div>
        ${data.subjects.length ? `<div class="stack">
          ${data.subjects.map((subject) => `
            <details class="subject-result">
              <summary>
                <span><b>${esc(subject.name)}</b> <span class="muted small">${subject.correct}/${subject.total} rätt</span></span>
                <span class="badge ${subject.percent >= 75 ? 'green' : subject.percent >= 50 ? 'gold' : 'gray'}">${subject.percent}%</span>
              </summary>
              <div class="stack" style="margin-top:10px">
                ${(subject.chapters?.length ? subject.chapters : [{ key: null, title: null, areas: subject.areas }]).map((chapter) => `
                  <div class="chapter-progress">
                    ${chapter.title ? `
                      <div class="between">
                        <b class="small"><a href="#/kapitel/${esc(subject.id)}/${encodeURIComponent(String(chapter.key).split(':kap:')[1] || '')}">${esc(chapter.title)}</a></b>
                        <span class="muted tiny">${chapter.correct}/${chapter.total} · ${chapter.percent}%</span>
                      </div>
                      <div class="progress" style="margin-top:4px"><i style="width:${chapter.percent}%"></i></div>` : ''}
                    <div class="stack" style="margin-top:6px;padding-left:10px;border-left:2px solid var(--line)">
                      ${chapter.areas.map((area) => `
                        <div>
                          <div class="between">
                            <span class="small">${esc(area.title)}</span>
                            <span class="muted tiny">${area.correct}/${area.total} · ${area.percent}%</span>
                          </div>
                          <div class="progress" style="margin-top:4px"><i style="width:${area.percent}%"></i></div>
                        </div>`).join('')}
                    </div>
                  </div>`).join('')}
              </div>
            </details>`).join('')}
        </div>` : '<p class="muted small">Du har inte svarat på några frågor ännu. <a href="#/quiz">Gör ett quiz</a> för att komma igång.</p>'}
      </section>

      <section class="card" style="margin-bottom:18px">
        <h3>Genomförda prov</h3>
        ${data.exams.length ? `<div class="stack">
          ${data.exams.map((exam) => `
            <div class="between" style="border-bottom:1px solid var(--line);padding-bottom:8px">
              <div><b>${esc(exam.subject)}</b><div class="muted tiny">${esc(exam.title)} · ${fmtDate(exam.submittedAt)}${exam.autoSubmitted ? ' · tiden tog slut' : ''}</div></div>
              <span class="badge ${exam.percent >= 75 ? 'green' : 'gray'}">${exam.score}/${exam.total} · ${exam.percent}%</span>
            </div>`).join('')}
        </div>` : '<p class="muted small">Inga prov ännu.</p>'}
      </section>

      <section class="card" style="margin-bottom:18px">
        <h3>Rekommendationer</h3>
        <ul class="check-list">${data.recommendations.map((tip) => `<li>${esc(tip)}</li>`).join('')}</ul>
      </section>

      <section class="card">
        <div class="between" style="margin-bottom:6px">
          <h3 style="margin:0">Personlig studieplan</h3>
          ${data.premium ? '<span class="badge green">Premium</span>' : '<span class="badge">Premium</span>'}
        </div>
        ${data.premium ? `
          ${plan ? renderPlan(plan) : '<p class="muted small">Du har ingen studieplan ännu. Svara på tre frågor och få en plan utifrån dina resultat.</p>'}
          <form id="plan-form" class="plan-form">
            <div class="row" style="align-items:flex-end">
              <label class="field" style="flex:1;margin:0"><span>Ditt mål</span><input type="text" id="plan-goal" placeholder="t.ex. bli säkrare på bråk" value="${esc(plan?.goal || '')}"></label>
              <label class="field" style="margin:0"><span>Minuter per dag</span><input type="number" id="plan-minutes" min="10" max="180" value="${plan?.minutesPerDay ?? 30}"></label>
              <label class="field" style="margin:0"><span>Dagar per vecka</span><input type="number" id="plan-days" min="1" max="7" value="${plan?.daysPerWeek ?? 5}"></label>
              <label class="field" style="margin:0"><span>Provdatum</span><input type="date" id="plan-exam" value="${esc(plan?.examDate || '')}"></label>
            </div>
            <button class="btn btn-primary" type="submit" style="margin-top:12px">${plan ? 'Uppdatera planen' : 'Skapa min plan'}</button>
          </form>` : `
          <p class="muted small">Med Premium skapar AI en plan utifrån dina resultat: vad du bör träna på, hur länge per dag och vad du gör nästa gång.</p>
          <a class="btn btn-secondary" href="#/premium">Läs mer om Premium</a>`}
      </section>
    </div>`;

  el.querySelector('#plan-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = event.target.querySelector('button[type=submit]');
    button.disabled = true;
    button.textContent = 'Skapar plan …';
    try {
      const result = await ctx.api.post('/api/study-plan', {
        goal: el.querySelector('#plan-goal').value,
        minutesPerDay: Number(el.querySelector('#plan-minutes').value),
        daysPerWeek: Number(el.querySelector('#plan-days').value),
        examDate: el.querySelector('#plan-exam').value || null,
      });
      plan = result.plan;
      toast(result.plan.source === 'ai' ? 'Din AI-plan är klar.' : 'Din plan är klar.', 'success');
      ctx.go('/utveckling/framsteg');
    } catch (error) {
      toast(error.message, 'error');
      button.disabled = false;
      button.textContent = 'Skapa min plan';
    }
  });

  return el;
}

function renderPlan(plan) {
  return `
    <div class="plan-summary">
      <p class="muted small" style="margin:0 0 6px">${esc(plan.summary || '')}</p>
      <p class="small" style="margin:0"><b>Nästa steg:</b> ${esc(plan.nextStep || '')}</p>
      <p class="tiny muted" style="margin:4px 0 0">${plan.source === 'ai' ? 'Skapad av AI utifrån dina resultat' : 'Skapad utifrån dina resultat'} · ${fmtDate(plan.updatedAt)}</p>
    </div>
    <div class="stack" style="margin:12px 0 16px">
      ${(plan.focus ?? []).map((item) => `<div class="between" style="border:1px solid var(--line);border-radius:12px;padding:10px 12px">
        <div><b>${esc(item.subject)}</b>${item.area ? `<div class="muted tiny">${esc(item.area)}</div>` : ''}</div>
        <span class="muted small">${esc(item.why || '')}</span>
      </div>`).join('')}
    </div>
    <div class="plan-week">
      ${(plan.week ?? []).map((day) => `<div class="plan-day">
        <div class="between"><b>${esc(day.day)}</b><span class="badge gray">${day.minutes} min</span></div>
        <div class="muted tiny" style="margin:4px 0 6px">${esc(day.focus || '')}${day.area ? ` · ${esc(day.area)}` : ''}</div>
        <ul>${(day.tasks ?? []).map((task) => `<li>${esc(task)}</li>`).join('')}</ul>
      </div>`).join('')}
    </div>`;
}
