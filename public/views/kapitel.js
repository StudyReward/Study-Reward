// Kapitelvy: ett kapitel med delkapitel, lärande, övning, prov och resultat.
import { esc, fmtDate } from '../ui.js';
import { audioControl } from '../audio.js';

function progressBar(progress) {
  const percent = progress?.percent ?? 0;
  return `<div class="progress" style="margin-top:6px"><i style="width:${percent}%"></i></div>
    <div class="muted tiny" style="margin-top:4px">${progress?.answered ? `${progress.correct} av ${progress.answered} rätt · ${percent}%` : 'Inga svar ännu'}</div>`;
}

function resultList(items, empty) {
  if (!items.length) return `<p class="muted small" style="margin:8px 0 0">${esc(empty)}</p>`;
  return `<div class="stack" style="margin-top:10px">
    ${items.map((item) => `<div class="between chapter-result-row">
      <div>
        <b>${item.score != null ? `${item.score}/${item.total}` : `${item.correct}/${item.total}`}</b>
        <span class="muted small"> · ${item.percent}%</span>
        ${item.title ? `<div class="muted tiny">${esc(item.title)}</div>` : ''}
      </div>
      <span class="muted tiny">${item.submittedAt ? fmtDate(item.submittedAt) : ''}</span>
    </div>`).join('')}
  </div>`;
}

export async function kapitelView(ctx, parts) {
  const subjectId = decodeURIComponent(parts[1] || '');
  const chapterId = decodeURIComponent(parts[2] || '');
  const data = await ctx.api.get(`/api/chapters/${encodeURIComponent(subjectId)}/${encodeURIComponent(chapterId)}`);
  const chapter = data.chapter;
  const first = chapter.areas[0];
  const el = document.createElement('div');
  el.className = 'page';

  el.innerHTML = `
    <p class="eyebrow"><a href="#/studie">Studera</a> / <a href="#/studie/${esc(data.subject.id)}">${esc(data.subject.name)}</a> / Kapitel ${chapter.order}</p>
    <header class="page-head">
      <div>
        <h1>${esc(chapter.title)}</h1>
        <p class="muted">${esc(chapter.description)}</p>
        <p class="muted small">Årskurs ${data.grade} · ${chapter.areas.length} delkapitel</p>
      </div>
      <div class="row" style="gap:8px;flex:none">
        <span class="badge ${chapter.progress.percent >= 75 ? 'green' : chapter.progress.answered ? 'gold' : 'gray'}">${chapter.progress.percent}% rätt</span>
        <span class="badge gray">${chapter.progress.answered} svar</span>
      </div>
    </header>

    <section class="card" style="margin-bottom:16px">
      <div class="between" style="align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <h3 style="margin:0">Ditt resultat i kapitlet</h3>
          <p class="muted small" style="margin:4px 0 0">Resultaten sparas separat för det här kapitlet och blandas aldrig med andra kapitel.</p>
        </div>
        <a class="btn btn-ghost btn-sm" href="#/utveckling">Se all utveckling</a>
      </div>
      ${progressBar(chapter.progress)}
    </section>

    <div class="grid three" style="margin-bottom:16px">
      <section class="card">
        <p class="eyebrow">1. Lärande</p>
        <h3>Lär dig kapitlet</h3>
        <p class="muted small">Läs delkapitlen i tur och ordning med förklaringar, exempel och övningar.</p>
        ${first ? `<a class="btn btn-primary btn-block" href="#/studie/${esc(data.subject.id)}/${encodeURIComponent(first.slug)}">Börja med ${esc(first.title)}</a>` : ''}
      </section>
      <section class="card">
        <p class="eyebrow">2. Övning</p>
        <h3>Öva på frågor</h3>
        <p class="muted small">Träna på kapitlets alla delkapitel med frågor och förklaringar. Välj nivå själv.</p>
        <a class="btn btn-secondary btn-block" href="#/quiz?kapitel=${encodeURIComponent(chapter.key)}">Öva på frågor</a>
      </section>
      <section class="card">
        <p class="eyebrow">3. Prov</p>
        <h3>Gör prov på kapitlet</h3>
        <p class="muted small">Ett tidsbegränsat prov med blandade nivåer, bara för det här kapitlet.</p>
        <a class="btn btn-ghost btn-block" href="#/prov?subject=${encodeURIComponent(data.subject.id)}&kapitel=${encodeURIComponent(chapter.id)}">Gör prov på kapitlet</a>
      </section>
    </div>

    <section class="card" style="margin-bottom:16px" id="kapitel-delkapitel">
      <div class="between" style="margin-bottom:10px">
        <h2 style="margin:0">Kapitlets delkapitel</h2>
        <span class="muted small">${chapter.areas.length} st</span>
      </div>
      <div class="stack">
        ${chapter.areas.map((area, index) => `
          <div class="chapter-area-card">
            <div class="between" style="align-items:flex-start;gap:12px">
              <div>
                <b>${index + 1}. ${esc(area.title)}</b>
                <p class="muted small" style="margin:4px 0 0">${esc(area.summary)}</p>
                <div class="concepts" style="margin-top:6px">${area.concepts.map((concept) => `<span class="concept">${esc(concept)}</span>`).join('')}</div>
              </div>
              <div class="row" style="gap:6px;flex:none">
                <a class="btn btn-ghost btn-sm" href="#/studie/${esc(data.subject.id)}/${encodeURIComponent(area.slug)}">Läs</a>
                <a class="btn btn-secondary btn-sm" href="#/quiz?area=${encodeURIComponent(area.key)}">Öva</a>
              </div>
            </div>
            <div class="row" style="margin-top:6px">${audioControl(area.summary, 'Lyssna på sammanfattningen')}</div>
            ${progressBar(area.progress)}
          </div>`).join('')}
      </div>
    </section>

    <div class="grid two">
      <section class="card">
        <h3 style="margin-top:0">Prov i kapitlet</h3>
        ${resultList(data.results.exams, 'Du har inte gjort något prov i det här kapitlet ännu.')}
      </section>
      <section class="card">
        <h3 style="margin-top:0">Övningsquiz i kapitlet</h3>
        ${data.results.best ? `<p class="small" style="margin:0 0 6px">Bästa resultat: <b>${data.results.best.percent}%</b></p>` : ''}
        ${resultList(data.results.quizzes, 'Du har inte gjort något övningsquiz i det här kapitlet ännu.')}
      </section>
    </div>

    <div class="row" style="margin-top:16px">
      <a class="btn btn-ghost" href="#/studie/${esc(data.subject.id)}">← Alla kapitel i ${esc(data.subject.name)}</a>
    </div>`;

  return el;
}
