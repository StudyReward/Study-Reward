// Gymnasiet: program → inriktning → studieår → mina ämnen → kapitel.
// Ämnena väljer eleven själv per årskurs; favoriter och val sparas på kontot.
import { esc, toast } from '../ui.js';
import { icon, iconFor } from '../icons.js';

let savedKey = '';

const YEAR_IDS = ['GY1', 'GY2', 'GY3'];
const keyOf = (s) => `${s.subjectId}:${s.levelId}`;

export async function gymView(ctx, parts, query) {
  const programCode = parts[1] ? decodeURIComponent(parts[1]).toUpperCase() : null;
  const subjectId = parts[2] ? decodeURIComponent(parts[2]) : null;
  const chapterSlug = parts[3] ? decodeURIComponent(parts[3]) : null;

  if (!programCode) return programPicker(ctx);
  if (chapterSlug) return chapterPage(ctx, programCode, subjectId, chapterSlug, query);

  const params = new URLSearchParams();
  if (query.get('inriktning')) params.set('inriktning', query.get('inriktning'));
  const data = await ctx.api.get(`/api/gym/programs/${encodeURIComponent(programCode)}${params.size ? `?${params}` : ''}`);
  const year = YEAR_IDS.includes(query.get('year')) ? query.get('year') : ctx.state.profile?.track === 'gym' ? ctx.state.profile.scope : 'GY1';

  await remember(ctx, {
    track: 'gym',
    program: data.program.code,
    inriktning: data.inriktning?.id ?? '',
    year,
  });

  if (subjectId) return subjectPage(ctx, data, subjectId, year, query);
  return selectionPage(ctx, data, year);
}

async function remember(ctx, selection) {
  const key = `${selection.program}|${selection.inriktning}|${selection.year}`;
  if (savedKey === key) return;
  savedKey = key;
  try {
    const result = await ctx.api.put('/api/profile', selection);
    ctx.state.profile = result.profile ?? ctx.state.profile;
  } catch {
    /* valet sparas nästa gång – vyn fungerar ändå */
  }
}

function header(ctx, crumbs, title, subtitle) {
  return `
    <p class="eyebrow">${crumbs}</p>
    <header class="page-head">
      <div>
        <h1>${title}</h1>
        <p class="muted">${subtitle}</p>
      </div>
      <div class="row" style="gap:8px;flex:none">
        <a class="btn btn-ghost" href="#/gymnasiet">Byt program</a>
        <a class="btn btn-ghost" href="#/konto">Konto</a>
      </div>
    </header>`;
}

function starButton(subject, favorite) {
  const data = `${subject.subjectId}|${subject.levelId}`;
  const label = favorite
    ? `Ta bort ${subject.name} ${subject.levelName} som favorit`
    : `Favoritmarkera ${subject.name} ${subject.levelName}`;
  return `<button type="button" class="gym-star${favorite ? ' on' : ''}" data-star="${esc(data)}" aria-pressed="${favorite ? 'true' : 'false'}" aria-label="${esc(label)}" title="${favorite ? 'Favorit' : 'Favoritmarkera'}">${icon('star')}</button>`;
}

async function programPicker(ctx) {
  const data = await ctx.api.get('/api/gym/programs');
  const profile = ctx.state.profile;
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      ${header(
        ctx,
        'Gymnasiet · Gy25',
        'Välj program',
        `${data.programs.length} nationella program enligt Gy25. Steg 1: program och inriktning. Steg 2: årskurs. Steg 3: dina ämnen.`
      )}
      ${profile?.track === 'gym' ? `
        <div class="card gym-current">
          <div>
            <p class="eyebrow">Ditt val</p>
            <b>${esc(profile.programName || '')}${profile.inriktningName ? ` · ${esc(profile.inriktningName)}` : ''}</b>
            <p class="muted small" style="margin:4px 0 0">${esc(profile.scope)} · dina ämnesval sparas per årskurs</p>
          </div>
          <a class="btn btn-primary" href="#/gymnasiet/${esc(profile.program)}?year=${esc(profile.scope)}">Mina ämnen</a>
        </div>` : ''}
      ${data.types.map((type) => `
        <section style="margin-top:22px">
          <h2 class="gym-group-title">${esc(type.name)}</h2>
          <div class="gym-grid">
            ${data.programs.filter((p) => p.type === type.id).map((p) => `
              <a class="gym-card" href="#/gymnasiet/${esc(p.code)}">
                <span class="gym-code">${esc(p.code)}</span>
                <b>${esc(p.name)}</b>
                <span class="muted small">${esc(p.description || '')}</span>
                <span class="gym-meta small">${p.inriktningar.length ? `${p.inriktningar.length} inriktningar` : 'Inga inriktningar'} · ${p.verified ? 'Kontrollerad struktur' : 'Delvis kontrollerad'}</span>
              </a>`).join('')}
          </div>
        </section>`).join('')}
    </div>`;
  return el;
}
async function selectionPage(ctx, data, year) {
  const el = document.createElement('div');
  const programCode = data.program.code;
  const inriktningId = data.inriktning?.id ?? '';
  let state = await ctx.api.get('/api/gym/selection');

  const linkTo = (subject, yearId = year) =>
    `#/gymnasiet/${esc(programCode)}/${esc(subject.subjectId)}?level=${encodeURIComponent(subject.levelId)}&inriktning=${encodeURIComponent(inriktningId)}&year=${encodeURIComponent(yearId)}`;

  function categorySection(category, subjects, selectedKeys, favoriteKeys) {
    if (!subjects.length) return '';
    const hint =
      category.id === 'inriktning'
        ? '<p class="muted small" style="margin:0 0 10px">Inriktningsämnen för det val du gjort ovan. Skolan kan lägga till fler.</p>'
        : category.id === 'fordjupning'
          ? '<p class="muted small" style="margin:0 0 10px">Möjliga alternativ – skolan och din studieplan avgör vad du faktiskt läser.</p>'
          : category.id === 'individuellt'
            ? '<p class="muted small" style="margin:0 0 10px">Individuellt val, 200 poäng. Här är exempel som skolan kan erbjuda.</p>'
            : '';
    return `
      <details class="card gym-category" ${category.id === 'gemensamma' ? 'open' : ''}>
        <summary>
          <span><b>${esc(category.name)}</b> <span class="muted small">${subjects.length} ämnen</span></span>
          <span class="badge">${subjects.reduce((sum, s) => sum + (Number(s.points) || 0), 0)} p</span>
        </summary>
        ${hint}
        <div class="gym-pick-list">
          ${subjects.map((s) => {
            const added = selectedKeys.has(keyOf(s));
            return `
            <div class="gym-pick${added ? ' added' : ''}">
              <div class="gym-pick-main">
                <b>${iconFor(s.icon)} ${esc(s.name)}</b>
                <p class="muted small">${esc(s.levelName)} · ${s.points} p ${s.hasContent ? `· ${s.chapterCount} kapitel` : ''}</p>
              </div>
              <div class="gym-pick-actions">
                ${starButton(s, favoriteKeys.has(keyOf(s)))}
                ${added
                  ? `<span class="badge green">Tillagd</span><button type="button" class="btn btn-sm btn-ghost" data-toggle="${esc(keyOf(s))}|off">Ta bort</button>`
                  : `<button type="button" class="btn btn-sm btn-secondary" data-toggle="${esc(keyOf(s))}|on">Lägg till</button>`}
              </div>
            </div>`;
          }).join('')}
        </div>
      </details>`;
  }

  function draw() {
    const selected = state.years?.[year] ?? [];
    const selectedKeys = new Set(selected.map(keyOf));
    const favoriteKeys = new Set((state.favorites ?? []).map(keyOf));
    const totalPoints = selected.reduce((sum, s) => sum + (Number(s.points) || 0), 0);
    const groups = ['gemensamma', 'programgemensamma', 'inriktning', 'fordjupning', 'individuellt'];
    const byCategory = (id) => (data.groups?.[id] ?? []).map((s) => ({ ...s, category: id, categoryName: data.categories.find((c) => c.id === id)?.name ?? id }));
    const favorites = state.favorites ?? [];

    el.innerHTML = `
      <div class="page">
        ${header(
          ctx,
          `<a href="#/gymnasiet">Gymnasiet</a> / ${esc(data.program.name)}`,
          esc(data.program.name),
          esc(data.program.description || '')
        )}
        ${data.program.notes?.length ? `<div class="card gym-note"><b>Notera</b>${data.program.notes.map((n) => `<p class="muted small" style="margin:4px 0 0">${esc(n)}</p>`).join('')}</div>` : ''}

        <section class="card" style="margin-top:16px">
          <p class="eyebrow">Steg 1 · inriktning</p>
          <h2 style="margin-top:0">${data.inriktning ? esc(data.inriktning.name) : 'Programmet har ingen inriktning'}</h2>
          ${data.inriktningar.length ? `<div class="gym-chips">
            ${data.inriktningar.map((i) => `<a class="chip ${i.id === data.inriktning?.id ? 'active' : ''}" href="#/gymnasiet/${esc(programCode)}?inriktning=${encodeURIComponent(i.id)}&year=${encodeURIComponent(year)}">${esc(i.name)}</a>`).join('')}
          </div>` : '<p class="muted small">Alla läser samma programstruktur.</p>'}
        </section>

        <section class="card" style="margin-top:16px">
          <p class="eyebrow">Steg 2 · årskurs</p>
          <div class="gym-chips">
            ${YEAR_IDS.map((y) => `<a class="chip ${y === year ? 'active' : ''}" href="#/gymnasiet/${esc(programCode)}?inriktning=${encodeURIComponent(inriktningId)}&year=${y}">${y}</a>`).join('')}
          </div>
          <p class="muted small" style="margin-top:10px">Varje årskurs har sina egna ämnesval. Skolan placerar ämnen olika år – appen antar inte att alla nivåer läses samtidigt.</p>
        </section>

        <section class="card" style="margin-top:16px" id="mina-amnen">
          <div class="between" style="margin-bottom:12px">
            <div>
              <p class="eyebrow">Steg 3 · mina ämnen</p>
              <h2 style="margin:0">Mina ämnen i ${esc(year)}</h2>
            </div>
            <span class="badge">${selected.length} ämnen · ${totalPoints} p</span>
          </div>
          ${selected.length ? `<div class="gym-pick-list">
            ${selected.map((s) => `
              <div class="gym-pick added">
                <div class="gym-pick-main">
                  <b><a href="${linkTo(s)}">${iconFor(s.icon)} ${esc(s.name)}</a></b>
                  <p class="muted small">${esc(s.levelName)} · ${s.points} p ${s.hasContent ? `· ${s.chapterCount} kapitel` : '· kapitel saknas'}</p>
                </div>
                <div class="gym-pick-actions">
                  ${starButton(s, favoriteKeys.has(keyOf(s)))}
                  <a class="btn btn-sm btn-secondary" href="${linkTo(s)}">Öppna</a>
                  <button type="button" class="btn btn-sm btn-ghost" data-toggle="${esc(keyOf(s))}|off">Ta bort</button>
                </div>
              </div>`).join('')}
          </div>` : `<p class="muted" style="margin:0">Du har inte lagt till några ämnen i ${esc(year)} än. Välj bland programmets ämnen nedan – du kan ändra när som helst.</p>`}
        </section>

        ${favorites.length ? `<section class="card" style="margin-top:16px">
          <div class="between" style="margin-bottom:10px">
            <div>
              <p class="eyebrow">Favoriter</p>
              <h2 style="margin:0">Dina favoritämnen</h2>
            </div>
            <span class="badge">${favorites.length}</span>
          </div>
          <div class="gym-fav-list">
            ${favorites.map((f) => `
              <div class="gym-fav">
                <a href="${linkTo(f)}"><b>${iconFor(f.icon)} ${esc(f.name)}</b><span class="muted small">${esc(f.levelName)} · ${f.points} p</span></a>
                ${starButton(f, true)}
              </div>`).join('')}
          </div>
          <p class="muted tiny" style="margin:10px 0 0">Favoriterna visas också på startsidan.</p>
        </section>` : ''}

        <section style="margin-top:22px">
          <div class="between" style="margin-bottom:10px">
            <div>
              <p class="eyebrow">Lägg till ämnen</p>
              <h2 style="margin:0">Alla ämnen i programmet</h2>
            </div>
          </div>
          <p class="muted small" style="margin-top:0">Komplett lista över programmets ämnen och nivåer. Välj dem du läser i ${esc(year)} – inget läggs till automatiskt. Stjärnan favoritmarkerar.</p>
          ${groups.map((id) => categorySection(
            data.categories.find((c) => c.id === id),
            byCategory(id),
            selectedKeys,
            favoriteKeys
          )).join('')}
        </section>
      </div>`;

    el.querySelectorAll('[data-star]').forEach((button) => {
      button.addEventListener('click', () => toggleFavorite(button.dataset.star, button));
    });
    el.querySelectorAll('[data-toggle]').forEach((button) => {
      button.addEventListener('click', () => toggleSubject(button.dataset.toggle, button));
    });
  }

  async function toggleFavorite(value, button) {
    const [subjectId, levelId] = String(value).split('|');
    const favorite = !(button.classList.contains('on'));
    button.disabled = true;
    try {
      state = await ctx.api.put('/api/gym/favorites', { subjectId, levelId, favorite });
      draw();
    } catch (error) {
      button.disabled = false;
      toast(error.message, 'error');
    }
  }

  async function toggleSubject(value, button) {
    const [subjectId, levelId, action] = String(value).split('|');
    button.disabled = true;
    try {
      state = await ctx.api.put('/api/gym/subjects', { year, subjectId, levelId, selected: action === 'on' });
      draw();
      toast(action === 'on' ? 'Ämnet är tillagt.' : 'Ämnet är borttaget.');
    } catch (error) {
      button.disabled = false;
      toast(error.message, 'error');
    }
  }

  draw();
  return el;
}

async function subjectPage(ctx, data, subjectId, year, query) {
  const levelId = query.get('level');
  const all = ['gemensamma', 'programgemensamma', 'inriktning', 'fordjupning', 'individuellt'].flatMap((id) =>
    (data.groups[id] ?? []).map((s) => ({ ...s, categoryId: id }))
  );
  const subject = all.find((s) => s.subjectId === subjectId && (!levelId || s.levelId === levelId)) ?? all.find((s) => s.subjectId === subjectId);
  const el = document.createElement('div');
  if (!subject) {
    el.innerHTML = `<div class="page">${header(ctx, 'Gymnasiet', 'Ämnet finns inte', 'Välj ett ämne i programmet.')}
      <a class="btn btn-primary" href="#/gymnasiet/${esc(data.program.code)}">Tillbaka</a></div>`;
    return el;
  }
  const chapters = subject.chapters ?? [];
  el.innerHTML = `
    <div class="page">
      ${header(
        ctx,
        `<a href="#/gymnasiet">Gymnasiet</a> / <a href="#/gymnasiet/${esc(data.program.code)}?inriktning=${encodeURIComponent(data.inriktning?.id || '')}&year=${year}">${esc(data.program.name)}</a>`,
        `${iconFor(subject.icon)} ${esc(subject.name)}`,
        `${esc(subject.levelName)} · ${subject.points} p · ${esc(data.program.code)} ${esc(data.inriktning?.name || '')} · ${esc(year)}`
      )}
      <section class="card">
        <div class="between" style="margin-bottom:12px;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0">Kapitel</h2>
          <div class="row" style="gap:8px;align-items:center">
            ${['spanska', 'franska', 'tyska'].includes(subject.subjectId) ? `<a class="btn btn-sm btn-secondary" href="#/teori/${esc(subject.subjectId)}?level=${encodeURIComponent(subject.levelId)}">Teori i ${esc(subject.name)}</a>` : ''}
            <span class="badge">${chapters.length} kapitel</span>
          </div>
        </div>
        ${chapters.length ? `<div class="area-list">
          ${chapters.map((c, index) => `
            <a class="area-item" href="#/gymnasiet/${esc(data.program.code)}/${esc(subject.subjectId)}/${encodeURIComponent(c.slug)}?level=${encodeURIComponent(subject.levelId)}&inriktning=${encodeURIComponent(data.inriktning?.id || '')}&year=${year}">
              <div>
                <h4>${index + 1}. ${esc(c.title)}</h4>
                <p>${esc(c.summary)}</p>
                <div class="concepts">${c.concepts.slice(0, 4).map((x) => `<span class="concept">${esc(x)}</span>`).join('')}</div>
              </div>
              <span class="badge green">Teori</span>
            </a>`).join('')}
        </div>` : `<p class="muted">Kapitel för ${esc(subject.name)} ${esc(subject.levelName)} skrivs i nästa etapp och publiceras först när de är färdiga.</p>`}
      </section>
    </div>`;
  return el;
}

function renderFigure(figure) {
  if (!figure?.svg) return '';
  const parts = (figure.parts ?? [])
    .map((part) => `<li><b>${esc(part.label)}</b> – ${esc(part.text)}</li>`)
    .join('');
  return `
    <figure class="lesson-figure">
      <figcaption class="lesson-figure-title">${esc(figure.title)}</figcaption>
      <div class="lesson-figure-svg">${figure.svg}</div>
      <p class="lesson-figure-caption">${esc(figure.caption)}</p>
      ${parts ? `<ul class="lesson-figure-parts">${parts}</ul>` : ''}
      ${figure.readout ? `<p class="lesson-figure-readout"><b>Läs ur bilden:</b> ${esc(figure.readout)}</p>` : ''}
    </figure>`;
}

function renderTable(table) {
  if (!table?.head?.length || !table?.rows?.length) return '';
  const head = table.head.map((cell) => `<th>${esc(cell)}</th>`).join('');
  const rows = table.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="theory-table gym-table">
    ${table.title ? `<p class="gym-table-title"><b>${esc(table.title)}</b></p>` : ''}
    <table class="table">
      <thead><tr>${head}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${table.note ? `<p class="muted small">${esc(table.note)}</p>` : ''}
  </div>`;
}

function renderPart(part) {
  const figures = part.figures ?? [];
  const paragraphs = part.paragraphs ?? [];
  let html = `<div class="gym-part"><h4>${esc(part.heading)}</h4>`;
  paragraphs.forEach((paragraph, index) => {
    html += `<p>${esc(paragraph)}</p>`;
    for (const entry of figures) {
      if (entry.afterParagraph === index && entry.figure) html += renderFigure(entry.figure);
    }
  });
  for (const entry of figures) {
    if (entry.afterParagraph == null && entry.figure) html += renderFigure(entry.figure);
  }
  if (part.figure) html += renderFigure(part.figure);
  if ((part.bullets ?? []).length) {
    html += `<ul class="lesson-bullets">${part.bullets.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
  }
  html += renderTable(part.table);
  return `${html}</div>`;
}

function renderKeyConcepts(items) {
  if (!items?.length) return '';
  return `<div class="gym-concepts">
    ${items.map((item) => `<div class="gym-concept">
      <b>${esc(item.term)}</b>
      <p>${esc(item.meaning)}</p>
      ${item.impact ? `<p class="gym-concept-impact"><b>Så påverkar det svaret:</b> ${esc(item.impact)}</p>` : ''}
    </div>`).join('')}
  </div>`;
}

// Stegen numreras av <ol> i vyn. Etiketter i innehållet inleds ofta med "1."
// för läsbarhet i källkoden; ta bort den siffran så att den inte visas dubbelt.
const stripStepNumber = (label) => String(label ?? '').replace(/^\s*\d+\.\s*/, '');

function renderExampleBlock(example) {
  if (!example?.steps?.length) return '';
  return `<div class="gym-example">
    <h4>${esc(example.title || 'Genomräknat exempel')}</h4>
    ${example.prompt ? `<p class="gym-example-prompt"><b>Uppgift:</b> ${esc(example.prompt)}</p>` : ''}
    <ol class="lesson-bullets">${example.steps.map((step) => `<li><b>${esc(stripStepNumber(step.label))}</b> – ${esc(step.text)}</li>`).join('')}</ol>
    ${example.answer ? `<p class="gym-example-answer"><b>Svar:</b> ${esc(example.answer)}</p>` : ''}
    ${example.interpretation ? `<p class="muted small"><b>Tolkning:</b> ${esc(example.interpretation)}</p>` : ''}
  </div>`;
}

function standardChapterPage(lesson, { programCode, subjectId, chapterSlug, query, back }) {
  const level = query.get('level') || '';
  const examples = [lesson.example, ...(lesson.examples ?? [])].filter((example) => example?.steps?.length);
  const quizHref = `#/gymnasiequiz?subject=${encodeURIComponent(subjectId)}&level=${encodeURIComponent(level)}&chapter=${encodeURIComponent(chapterSlug)}&program=${encodeURIComponent(programCode)}&inriktning=${encodeURIComponent(query.get('inriktning') || '')}&year=${encodeURIComponent(query.get('year') || '')}`;
  return `
    <div class="page">
      <p class="eyebrow"><a href="#/gymnasiet">Gymnasiet</a> / <a href="${back}">${esc(lesson.subject.name)} ${esc(lesson.level.name)}</a> / Kapitel</p>
      <header class="page-head">
        <div>
          <h1>${esc(lesson.title)}</h1>
          <p class="muted">${esc(lesson.source)} · ${lesson.level.points} p ${lesson.depth ? `· <span class="badge ${lesson.depth.tier === 'avancerad' ? 'gold' : lesson.depth.tier === 'fordjupad' ? 'green' : 'gray'}">${esc(lesson.depth.tierLabel)}</span>` : ''}</p>
        </div>
        <div class="row" style="gap:8px">
          <a class="btn btn-ghost" href="${back}">Alla kapitel</a>
        </div>
      </header>

      <section class="card lesson-section gym-standard-section">
        <h3>1. Kärnidé och mål</h3>
        ${(lesson.coreIdea ?? []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
        ${lesson.depth?.note ? `<p class="muted small gym-depth-note"><b>Nivå:</b> ${esc(lesson.depth.note)}</p>` : ''}
      </section>

      <section class="card lesson-section gym-standard-section">
        <h3>2. Nyckelbegrepp med betydelse</h3>
        <p class="muted small">Varje begrepp förklaras med vad det betyder och hur det påverkar svaret i en uppgift.</p>
        ${renderKeyConcepts(lesson.keyConcepts)}
      </section>

      <section class="card lesson-section gym-standard-section">
        <h3>3. Fördjupad förklaring</h3>
        ${(lesson.parts ?? []).map(renderPart).join('')}
        ${renderTable(lesson.conceptTable)}
        ${lesson.model ? `<div class="gym-model">
          <h4>${esc(lesson.model.title)}</h4>
          <p class="gym-formula">${esc(lesson.model.formula)}</p>
          <ul class="lesson-bullets">${(lesson.model.symbols ?? []).map((item) => `<li><b>${esc(item.symbol)}</b> – ${esc(item.meaning)}</li>`).join('')}</ul>
          <p class="muted small">${esc(lesson.model.note)}</p>
        </div>` : ''}
      </section>

      ${lesson.process ? `<section class="card lesson-section gym-standard-section">
        <h3>4. Arbetsgång / checklista</h3>
        <h4>${esc(lesson.process.title)}</h4>
        <ol class="lesson-bullets">${(lesson.process.steps ?? []).map((step) => `<li><b>${esc(stripStepNumber(step.label))}</b> – ${esc(step.text)}</li>`).join('')}</ol>
        ${(lesson.process.checklist ?? []).length ? `<div class="gym-checklist">
          <p><b>Checklista innan du lämnar svaret:</b></p>
          <ul class="lesson-bullets">${lesson.process.checklist.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        </div>` : ''}
        ${lesson.process.note ? `<p class="muted small"><b>Kom ihåg:</b> ${esc(lesson.process.note)}</p>` : ''}
      </section>` : ''}

      ${examples.length ? `<section class="card lesson-section gym-standard-section">
        <h3>5. Genomräknat exempel</h3>
        ${examples.map(renderExampleBlock).join('')}
      </section>` : ''}

      ${(lesson.misconceptions ?? []).length ? `<section class="card lesson-section gym-standard-section">
        <h3>6. Vanliga missuppfattningar (Fel vs. Rätt)</h3>
        ${lesson.misconceptions.map((item) => `<div class="gym-myth"><p><b>Fel:</b> ${esc(item.myth)}</p><p class="muted"><b>Rätt:</b> ${esc(item.correction)}</p></div>`).join('')}
      </section>` : ''}

      <section class="card lesson-section gym-standard-section">
        <h3>Träna inför provet</h3>
        <p>${esc(lesson.summary)}</p>
        <p class="muted small">${esc(lesson.assessment)}</p>
        ${lesson.inquiry ? `<p><b>Undersök:</b> ${esc(lesson.inquiry)}</p>` : ''}
        ${(lesson.exam ?? []).length ? `<h4>Provpunkter</h4>
        <ul class="lesson-bullets">${lesson.exam.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        <a class="btn btn-primary" href="${quizHref}" style="margin-top:10px">Träna med quiz (30 frågor)</a>
      </section>
    </div>`;
}

async function chapterPage(ctx, programCode, subjectId, chapterSlug, query) {
  const params = new URLSearchParams({ subject: subjectId, level: query.get('level') || '', chapter: chapterSlug });
  const { lesson } = await ctx.api.get(`/api/gym/chapter?${params}`);
  const back = `#/gymnasiet/${esc(programCode)}/${esc(subjectId)}?level=${encodeURIComponent(query.get('level') || '')}&inriktning=${encodeURIComponent(query.get('inriktning') || '')}&year=${encodeURIComponent(query.get('year') || '')}`;
  const el = document.createElement('div');
  if (lesson.standard === 'gy25-v2') {
    el.innerHTML = standardChapterPage(lesson, { programCode, subjectId, chapterSlug, query, back });
    return el;
  }
  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="#/gymnasiet">Gymnasiet</a> / <a href="${back}">${esc(lesson.subject.name)} ${esc(lesson.level.name)}</a> / Kapitel</p>
      <header class="page-head">
        <div>
          <h1>${esc(lesson.title)}</h1>
          <p class="muted">${esc(lesson.source)} · ${lesson.level.points} p</p>
        </div>
        <div class="row" style="gap:8px">
          ${['spanska', 'franska', 'tyska'].includes(subjectId) ? `<a class="btn btn-secondary" href="#/teori/${esc(subjectId)}?level=${encodeURIComponent(query.get('level') || '')}">Läs teorin</a>` : ''}
          <a class="btn btn-ghost" href="${back}">Alla kapitel</a>
        </div>
      </header>

      <section class="card lesson-section">
        <h3>1. Introduktion</h3>
        ${lesson.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
        <p class="muted small">${esc(lesson.summary)}</p>
        <div class="concepts">${lesson.concepts.map((c) => `<span class="concept">${esc(c)}</span>`).join('')}</div>
        ${(lesson.figures ?? []).map(renderFigure).join('')}
      </section>

      <section class="card lesson-section">
        <h3>2. Grundläggande begrepp</h3>
        <ul class="lesson-bullets">${lesson.concepts.map((c, i) => `<li><b>${esc(c)}</b>${lesson.conceptExplanations?.[i] ? ` – ${esc(lesson.conceptExplanations[i])}` : ''}</li>`).join('')}</ul>
      </section>

      <section class="card lesson-section">
        <h3>3. Fördjupad teori</h3>
        ${lesson.parts.map((part) => `<h4>${esc(part.heading)}</h4>${part.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}`).join('')}
      </section>

      ${lesson.model ? `<section class="card lesson-section">
        <h3>4. Modell</h3>
        <h4>${esc(lesson.model.title)}</h4>
        <p class="gym-formula">${esc(lesson.model.formula)}</p>
        <ul class="lesson-bullets">${lesson.model.symbols.map((s) => `<li><b>${esc(s.symbol)}</b> – ${esc(s.meaning)}</li>`).join('')}</ul>
        <p class="muted small">${esc(lesson.model.note)}</p>
      </section>` : ''}

      ${lesson.process ? `<section class="card lesson-section">
        <h3>5. Arbetsgång</h3>
        <h4>${esc(lesson.process.title)}</h4>
        <ol class="lesson-bullets">${lesson.process.steps.map((s) => `<li><b>${esc(s.label)}</b> – ${esc(s.text)}</li>`).join('')}</ol>
        <p class="muted small">${esc(lesson.process.note)}</p>
      </section>` : ''}

      ${(lesson.example || lesson.examples?.length
        ? `<section class="card lesson-section">
        <h3>6. Genomräknade exempel</h3>
        ${lesson.example ? `<div class="gym-example">
          <h4>${esc(lesson.example.title)}</h4>
          <ol class="lesson-bullets">${lesson.example.steps.map((s) => `<li><b>${esc(s.label)}</b> – ${esc(s.text)}</li>`).join('')}</ol>
        </div>` : ''}
        ${(lesson.examples ?? []).map((example, index) => `<div class="gym-example">
          <h4>${esc(example.title || `Exempel ${index + 1}`)}</h4>
          ${example.prompt ? `<p>${esc(example.prompt)}</p>` : ''}
          <ol class="lesson-bullets">${example.steps.map((step) => `<li><b>${esc(step.label)}</b> – ${esc(step.text)}</li>`).join('')}</ol>
          ${example.answer ? `<p><b>${esc(example.answer)}</b></p>` : ''}
          ${example.interpretation ? `<p class="muted">${esc(example.interpretation)}</p>` : ''}
        </div>`).join('')}
      </section>` : '')}

      ${lesson.notes?.length ? `<section class="card lesson-section">
        <h3>7. Gränser och undantag</h3>
        <ul class="lesson-bullets">${lesson.notes.map((note) => `<li>${esc(note)}</li>`).join('')}</ul>
      </section>` : ''}

      ${lesson.misconceptions.length ? `<section class="card lesson-section">
        <h3>8. Vanliga missuppfattningar</h3>
        ${lesson.misconceptions.map((m) => `<div class="gym-myth"><p><b>Fel:</b> ${esc(m.myth)}</p><p class="muted"><b>Rätt:</b> ${esc(m.correction)}</p></div>`).join('')}
      </section>` : ''}

      <section class="card lesson-section">
        <h3>9. Sammanfattning och kontroll</h3>
        <p>${esc(lesson.summary)}</p>
        <p class="muted small">${esc(lesson.assessment)}</p>
        ${lesson.inquiry ? `<p><b>Undersök:</b> ${esc(lesson.inquiry)}</p>` : ''}
        <h4>Provpunkter</h4>
        <ul class="lesson-bullets">${lesson.exam.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
        <a class="btn btn-primary" href="#/gymnasiequiz?subject=${encodeURIComponent(subjectId)}&level=${encodeURIComponent(query.get('level') || '')}&chapter=${encodeURIComponent(chapterSlug)}&program=${encodeURIComponent(programCode)}&inriktning=${encodeURIComponent(query.get('inriktning') || '')}&year=${encodeURIComponent(query.get('year') || '')}" style="margin-top:10px">Träna med quiz (30 frågor)</a>
      </section>
    </div>`;
  return el;
}
