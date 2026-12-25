// Studievy: ämnesval, områden, förklaringar, studiesession och genvägar.
import { esc, fmtClock, toast, LETTERS } from '../ui.js';
import { audioControl } from '../audio.js';
import { icon, iconFor } from '../icons.js';

let ticker = null;

export async function studyView(ctx, parts, query) {
  if (ticker) { clearInterval(ticker); ticker = null; }
  const subjectId = parts[1];
  if (!subjectId) return subjectPicker(ctx);

  const level = query.get('level') || '';
  const areaSlug = parts[2] ? decodeURIComponent(parts[2]) : null;
  const params = new URLSearchParams();
  if (level) params.set('level', level);
  if (areaSlug) params.set('area', areaSlug);
  const data = await ctx.api.get(`/api/study/${encodeURIComponent(subjectId)}${params.size ? `?${params}` : ''}`);
  const area = areaSlug ? data.areas.find((a) => a.slug === areaSlug || a.key === areaSlug) : null;

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <p class="eyebrow"><a href="#/studie">Studera</a> / ${esc(data.subject.name)}</p>
      <header class="page-head">
        <div>
          <h1>${iconFor(data.subject.icon)} ${esc(data.subject.name)}</h1>
          <p class="muted">Årskurs ${esc(ctx.state.profile?.scope)} · ${data.chapters?.length ?? 0} kapitel · ${data.areas.length} delkapitel</p>
        </div>
        ${data.subject.levels?.length > 1 ? `
          <div class="field" style="margin:0;min-width:220px">
            <label for="level">Nivå</label>
            <select id="level">${data.subject.levels.map((l) => `<option value="${l.id}" ${l.id === data.levelId ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select>
          </div>` : ''}
      </header>

      ${THEORY_SUBJECTS.includes(data.subject.id) ? theoryCard(data) : ''}

      ${data.curriculum ? renderCurriculum(data.curriculum) : ''}

      ${area ? renderArea(area, data) : ''}

      ${renderChapters(data)}
    </div>`;

  el.querySelector('#level')?.addEventListener('change', (event) => {
    ctx.go(`/studie/${data.subject.id}?level=${encodeURIComponent(event.target.value)}`);
  });

  if (area) attachAreaActions(el, ctx, data, area);
  return el;
}

function statusBadge(status) {
  if (status === 'full') return '<span class="badge green">Fullständigt</span>';
  if (status === 'partial') return '<span class="badge gold">Delvis</span>';
  return '<span class="badge gray">Saknas</span>';
}

function renderCurriculum(curriculum) {
  const criteria = curriculum.criteria;
  const criteriaBody = criteria.levels
    ? Object.entries(criteria.levels).map(([level, paragraphs]) => `
        <div class="lesson-section">
          <h4>Betyget ${esc(level)}</h4>
          <ul class="lesson-bullets">${paragraphs.map((paragraph) => `<li>${esc(paragraph)}</li>`).join('')}</ul>
        </div>`).join('')
    : `<ul class="lesson-bullets">${criteria.paragraphs.map((paragraph) => `<li>${esc(paragraph)}</li>`).join('')}</ul>`;
  return `
    <details class="card" style="margin-bottom:16px">
      <summary style="cursor:pointer">
        <b>Kursplan ${esc(curriculum.code)}</b>
        <span class="muted small"> · ${esc(curriculum.band.label)} · ${curriculum.summary.full}/${curriculum.summary.total} punkter fullständigt behandlade</span>
      </summary>
      <div class="lesson-section" style="margin-top:14px">
        <h3>Syfte</h3>
        ${curriculum.purpose.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
        <ul class="lesson-bullets">${curriculum.purpose.abilities.map((ability) => `<li>${esc(ability)}</li>`).join('')}</ul>
        <p class="muted small">${esc(curriculum.purpose.progression)}</p>
      </div>
      <div class="lesson-section">
        <h3>Centralt innehåll</h3>
        <p class="muted small">Status jämförs mot lektionernas faktiska text, inte mot rubriker.</p>
        ${curriculum.sections.map((section) => `
          <div class="lesson-section">
            <h4>${esc(section.heading)}</h4>
            <ul class="lesson-bullets">
              ${section.points.map((point) => `<li>${statusBadge(point.status)} ${esc(point.text)}</li>`).join('')}
            </ul>
          </div>`).join('')}
      </div>
      <div class="lesson-section">
        <h3>${esc(criteria.heading)}</h3>
        ${criteriaBody}
        ${criteria.note ? `<p class="muted small">${esc(criteria.note)}</p>` : ''}
      </div>
      <p class="muted small">Källa: ${esc(curriculum.source)}, version ${esc(curriculum.version)} (senast ändrad ${esc(curriculum.lastModified)}).</p>
    </details>`;
}

/** Ämnesöversikt: kapitel i läroplanens ordning med delkapitel och framsteg. */
function renderChapters(data) {
  if (!data.chapters?.length) {
    return `
      <section class="card" style="margin-top:16px">
        <div class="between" style="margin-bottom:12px">
          <h2 style="margin:0">Studieområden</h2>
          <span class="muted small">Välj ett område för förklaring och övning</span>
        </div>
        <div class="area-list">
          ${data.areas.map((item) => `
            <a class="area-item ${item.selected ? 'selected' : ''}" href="#/studie/${data.subject.id}/${encodeURIComponent(item.slug)}">
              <div>
                <h4>${esc(item.title)}</h4>
                <p>${esc(item.summary)}</p>
                <div class="concepts">${item.concepts.map((c) => `<span class="concept">${esc(c)}</span>`).join('')}</div>
              </div>
            </a>`).join('')}
        </div>
      </section>`;
  }
  return `
    <section style="margin-top:22px">
      <div class="between" style="margin-bottom:10px;align-items:flex-end;gap:12px">
        <div>
          <h2 style="margin:0">Kapitel</h2>
          <p class="muted small" style="margin:2px 0 0">Välj ett kapitel för att lära dig, öva eller göra prov. Varje kapitel har egna resultat.</p>
        </div>
        <span class="badge gray">${data.chapters.length} kapitel</span>
      </div>
      <div class="stack chapter-list">
        ${data.chapters.map((chapter) => `
          <section class="card chapter-card" id="kapitel-${esc(chapter.id)}">
            <div class="between" style="align-items:flex-start;gap:14px;flex-wrap:wrap">
              <div style="flex:1;min-width:240px">
                <p class="eyebrow" style="margin:0">Kapitel ${chapter.order}</p>
                <h3 style="margin:2px 0 4px"><a href="#/kapitel/${esc(data.subject.id)}/${encodeURIComponent(chapter.id)}">${esc(chapter.title)}</a></h3>
                <p class="muted small" style="margin:0">${esc(chapter.description)}</p>
              </div>
              <div class="chapter-score">
                <span class="badge ${chapter.progress.percent >= 75 ? 'green' : chapter.progress.answered ? 'gold' : 'gray'}">${chapter.progress.percent}% rätt</span>
                <span class="muted tiny">${chapter.areas.length} delkapitel</span>
              </div>
            </div>
            <div class="progress" style="margin-top:10px"><i style="width:${chapter.progress.percent}%"></i></div>
            <div class="row chapter-actions">
              <a class="btn btn-primary btn-sm" href="#/kapitel/${esc(data.subject.id)}/${encodeURIComponent(chapter.id)}">Lär dig kapitlet</a>
              <a class="btn btn-secondary btn-sm" href="#/quiz?kapitel=${encodeURIComponent(chapter.key)}">Öva på frågor</a>
              <a class="btn btn-ghost btn-sm" href="#/prov?subject=${encodeURIComponent(data.subject.id)}&kapitel=${encodeURIComponent(chapter.id)}">Gör prov</a>
            </div>
            <details class="chapter-areas" ${chapter.id === data.chapters[0]?.id ? 'open' : ''}>
              <summary>${chapter.areas.length} delkapitel i kapitlet</summary>
              <div class="area-list" style="margin-top:8px">
                ${chapter.areas.map((item) => `
                  <a class="area-item ${item.selected ? 'selected' : ''}" href="#/studie/${esc(data.subject.id)}/${encodeURIComponent(item.slug)}">
                    <div>
                      <h4>${esc(item.title)}</h4>
                      <p>${esc(item.summary)}</p>
                      <div class="concepts">${item.concepts.map((c) => `<span class="concept">${esc(c)}</span>`).join('')}</div>
                    </div>
                    <div class="row" style="gap:6px;flex:none">
                      ${item.selected ? '<span class="badge green">Valt</span>' : ''}
                      <span class="badge ${item.progress?.percent >= 75 ? 'green' : item.progress?.answered ? 'gold' : 'gray'}">${item.progress?.percent ?? 0}%</span>
                    </div>
                  </a>`).join('')}
              </div>
            </details>
          </section>`).join('')}
      </div>
    </section>`;
}

function renderArea(area, data) {
  const chapter = data.chapters?.find((item) => item.areas.some((child) => child.key === area.key));
  return `
    <section class="card detail-head" style="margin-bottom:16px">
      <p class="eyebrow">${esc(data.subject.name)}${chapter ? ` · <a href="#/kapitel/${esc(data.subject.id)}/${encodeURIComponent(chapter.id)}">${esc(chapter.title)}</a>` : ''} · Årskurs ${esc(data.profile.scope)}</p>
      <h2>${esc(area.title)}</h2>
      <p style="max-width:720px">${esc(area.summary)}</p>
      <div class="concepts">${area.concepts.map((c) => `<span class="concept">${esc(c)}</span>`).join('')}</div>
      <div class="row" style="margin-top:10px">${audioControl(area.summary, 'Lyssna på sammanfattningen')}</div>
      <div class="lesson-flow" aria-label="Lärflöde"><span class="active">1. Läs</span><span>2. Öva</span><span>3. Quiz</span><span>4. Följ upp</span></div>
      <div class="row" style="margin-top:16px">
        <button class="btn btn-primary" id="select-area" ${area.selected ? 'disabled' : ''}>
          ${area.selected ? 'Området är valt' : 'Välj område'}
        </button>
        <a class="btn btn-ghost" href="#/chatt?area=${encodeURIComponent(area.key)}">Fråga coachen om du fastnar</a>
      </div>
      <div class="tier-actions" aria-label="Välj quiznivå">
        <span class="small muted">Quiz per nivå:</span>
        <a class="btn btn-secondary btn-sm" href="#/quiz?area=${encodeURIComponent(area.key)}&tier=grund">Grundläggande 10</a>
        <a class="btn btn-secondary btn-sm" href="#/quiz?area=${encodeURIComponent(area.key)}&tier=medel">Medelsvår 10</a>
        <a class="btn btn-secondary btn-sm" href="#/quiz?area=${encodeURIComponent(area.key)}&tier=avancerad">Avancerad 10</a>
        <a class="btn btn-primary btn-sm" href="#/quiz?area=${encodeURIComponent(area.key)}&tier=alla">Alla 30</a>
      </div>
    </section>

    ${area.lesson ? renderLesson(area.lesson) : ''}
    ${area.exercises?.length ? renderExercises(area.exercises, area.key) : ''}

    <section class="card" id="session-card">
      <div class="between">
        <div>
          <h3 style="margin:0">Studiesession</h3>
          <p class="muted small" style="margin:4px 0 0">Plugga i minst 3 minuter och avsluta passet för att spara det i din statistik.</p>
        </div>
        <div class="session-box" style="flex:1;max-width:460px" id="session-box"></div>
      </div>
    </section>`;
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

function renderReading(reading) {
  if (!reading?.paragraphs?.length) return '';
  return `
    <figure class="lesson-reading">
      <figcaption><span class="badge gray">Lästext</span> <b>${esc(reading.title)}</b></figcaption>
      <div class="row" style="margin:0 0 8px">${audioControl(`${reading.title}. ${reading.paragraphs.join(' ')}`, 'Lyssna på texten')}</div>
      ${reading.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
    </figure>`;
}

/** Texten som läses upp för ett helt lektionsavsnitt. */
function sectionSpeech(section) {
  const parts = [section.title];
  if (section.paragraphs?.length) parts.push(...section.paragraphs);
  if (section.bullets?.length) parts.push(...section.bullets);
  for (const sub of section.subsections ?? []) {
    parts.push(sub.heading);
    if (sub.paragraphs?.length) parts.push(...sub.paragraphs);
    if (sub.bullets?.length) parts.push(...sub.bullets);
  }
  return parts.filter(Boolean).join('. ');
}

/** Hela lektionen i en följd, för knappen "Lyssna på hela lektionen". */
function lessonSpeech(lesson) {
  const parts = [lesson.title, lesson.intro];
  for (const section of lesson.sections ?? []) parts.push(sectionSpeech(section));
  for (const section of lesson.practiceSections ?? []) parts.push(sectionSpeech(section));
  if (lesson.workedExample?.steps?.length) {
    parts.push(lesson.workedExample.title ?? 'Genomfört exempel');
    parts.push(...lesson.workedExample.steps.map((step) => `${step.label}. ${step.text}`));
  }
  if (lesson.summary) parts.push(lesson.summary);
  return parts.filter(Boolean).join('. ');
}

function renderConceptList(lesson) {
  return `<ul class="lesson-bullets">${lesson.concepts.map((concept, index) => `<li><b>${esc(concept)}</b>${lesson.conceptExplanations?.[index] ? ` – ${esc(lesson.conceptExplanations[index])}` : ''}</li>`).join('')}</ul>`;
}

function renderSectionBody(section, lesson) {
  if (section.title === 'Grundläggande begrepp' && lesson?.concepts?.length && lesson.conceptExplanations?.length) {
    return renderConceptList(lesson);
  }
  if (section.subsections?.length) {
    return section.subsections.map((sub) => `
      <h4>${esc(sub.heading)}</h4>
      ${(sub.paragraphs ?? []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
      ${(sub.bullets ?? []).length ? `<ul class="lesson-bullets">${sub.bullets.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
      ${renderFigure(sub.figure)}`).join('');
  }
  if (section.paragraphs?.length) {
    return section.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('');
  }
  return `<p>${esc(section.body)}</p>`;
}

function renderProcess(process) {
  if (!process?.steps?.length) return '';
  return `
    <div class="lesson-process">
      <h3>${esc(process.title || 'Processen steg för steg')}</h3>
      <ol class="lesson-process-steps">
        ${process.steps.map((step, index) => `<li><b>${esc(step.label || `Steg ${index + 1}`)}</b><p>${esc(step.text)}</p></li>`).join('')}
      </ol>
      ${process.note ? `<p class="muted small">${esc(process.note)}</p>` : ''}
    </div>`;
}

function renderModel(model) {
  if (!model?.formula && !model?.symbols?.length) return '';
  return `
    <div class="lesson-model">
      <h3>${esc(model.title || 'Modell och formel')}</h3>
      ${model.formula ? `<p class="lesson-model-formula">${esc(model.formula)}</p>` : ''}
      ${model.symbols?.length ? `<ul class="lesson-bullets">${model.symbols.map((item) => `<li><b>${esc(item.symbol)}</b> – ${esc(item.meaning)}${item.unit ? ` (${esc(item.unit)})` : ''}</li>`).join('')}</ul>` : ''}
      ${model.note ? `<p>${esc(model.note)}</p>` : ''}
    </div>`;
}

function renderWorkedExample(worked) {
  if (!worked?.steps?.length) return '';
  return `
    <div class="lesson-worked">
      <h3>${esc(worked.title || 'Genomfört exempel')}</h3>
      <div class="row" style="margin:0 0 8px">${audioControl(`${worked.title ?? 'Genomfört exempel'}. ${worked.steps.map((step) => `${step.label}. ${step.text}`).join(' ')}`, 'Lyssna på exemplet')}</div>
      <ol class="worked-steps">
        ${worked.steps.map((step) => `<li><b>${esc(step.label)}</b><p>${esc(step.text)}</p></li>`).join('')}
      </ol>
    </div>`;
}

function renderExamples(examples) {
  if (!examples?.length) return '';
  return `
    <div class="lesson-examples">
      <h3>Genomräknade exempel</h3>
      ${examples.map((example, index) => `
        <div class="lesson-example-block">
          <h4>${esc(example.title || `Exempel ${index + 1}`)}</h4>
          ${example.prompt ? `<p>${esc(example.prompt)}</p>` : ''}
          <ol class="worked-steps">
            ${example.steps.map((step) => `<li><b>${esc(step.label)}</b><p>${esc(step.text)}</p></li>`).join('')}
          </ol>
          ${example.answer ? `<p class="lesson-answer"><b>${esc(example.answer)}</b></p>` : ''}
          ${example.interpretation ? `<p class="muted">${esc(example.interpretation)}</p>` : ''}
        </div>`).join('')}
    </div>`;
}

function renderNotes(notes) {
  if (!notes?.length) return '';
  return `
    <div class="lesson-notes">
      <h3>Gränser och undantag</h3>
      <ul class="lesson-bullets">${notes.map((note) => `<li>${esc(note)}</li>`).join('')}</ul>
    </div>`;
}

function renderMisconceptions(items) {
  if (!items?.length) return '';
  return `
    <div class="lesson-misconceptions">
      <h3>Vanliga missuppfattningar</h3>
      <div class="misconception-list">
        ${items.map((item) => `
          <div class="misconception">
            <p class="myth"><span aria-hidden="true">✗</span> ${esc(item.myth)}</p>
            <p class="fix"><span aria-hidden="true">✓</span> ${esc(item.correction)}</p>
          </div>`).join('')}
      </div>
    </div>`;
}

function renderIndependentQuestions(questions) {
  if (!questions?.length) return '';
  return `
    <div class="lesson-reflect">
      <h3>Frågor att tänka själv</h3>
      <p class="muted small">Det finns inte ett enda rätt svar. Motivera med belägg från texten.</p>
      <ul class="lesson-bullets">${questions.map((question) => `<li>${esc(question)}</li>`).join('')}</ul>
    </div>`;
}

// ------------------------------------------------------------------ Lgr22-standard
// Alla grundlektioner får samma sexdelade standard som gymnasiet. Den gamla
// vyn finns kvar som reserv om en lektion saknar standardfälten.

const stripStandardStepNumber = (label) => String(label ?? '').replace(/^\s*(?:steg\s*)?\d+\s*[.):-]\s*/i, '');

function renderStandardTable(table) {
  if (!table?.head?.length || !table?.rows?.length) return '';
  const head = table.head.map((cell) => `<th>${esc(cell)}</th>`).join('');
  const rows = table.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="theory-table gym-table">
    ${table.title ? `<p class="gym-table-title"><b>${esc(table.title)}</b></p>` : ''}
    <table class="table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>
    ${table.note ? `<p class="muted small">${esc(table.note)}</p>` : ''}
  </div>`;
}

function renderStandardConcepts(items) {
  if (!items?.length) return '';
  return `<div class="gym-concepts">
    ${items.map((item) => `<div class="gym-concept">
      <b>${esc(item.term)}</b>
      <p>${esc(item.meaning)}</p>
      ${item.impact ? `<p class="gym-concept-impact"><b>Så påverkar det svaret:</b> ${esc(item.impact)}</p>` : ''}
    </div>`).join('')}
  </div>`;
}

function renderStandardParts(parts) {
  return (parts ?? []).map((part) => {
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
    html += renderStandardTable(part.table);
    return `${html}</div>`;
  }).join('');
}

function renderStandardExample(example) {
  if (!example?.steps?.length) return '';
  return `<div class="gym-example">
    <h4>${esc(example.title || 'Genomräknat exempel')}</h4>
    ${example.prompt ? `<p class="gym-example-prompt"><b>Uppgift:</b> ${esc(example.prompt)}</p>` : ''}
    <ol class="lesson-bullets">${example.steps.map((step) => `<li><b>${esc(stripStandardStepNumber(step.label))}</b> – ${esc(step.text)}</li>`).join('')}</ol>
    ${example.answer ? `<p class="gym-example-answer"><b>Svar:</b> ${esc(example.answer)}</p>` : ''}
    ${example.interpretation ? `<p class="muted small"><b>Tolkning:</b> ${esc(example.interpretation)}</p>` : ''}
  </div>`;
}

function standardLessonSpeech(lesson) {
  const chunks = [lesson.title, ...(lesson.coreIdea ?? [])];
  for (const concept of lesson.keyConcepts ?? []) {
    chunks.push(`${concept.term}. ${concept.meaning} ${concept.impact ?? ''}`);
  }
  for (const part of lesson.parts ?? []) {
    chunks.push(part.heading);
    chunks.push(...(part.paragraphs ?? []));
  }
  const examples = [lesson.workedExample, ...(lesson.examples ?? [])].filter((example) => example?.steps?.length);
  for (const example of examples) {
    chunks.push(example.title ?? 'Genomräknat exempel');
    chunks.push(...example.steps.map((step) => `${stripStandardStepNumber(step.label)}. ${step.text}`));
  }
  for (const section of lesson.practiceSections ?? []) {
    chunks.push(section.title);
    if (section.paragraphs?.length) chunks.push(...section.paragraphs);
    else if (section.body) chunks.push(section.body);
    if (section.bullets?.length) chunks.push(...section.bullets);
  }
  if (lesson.summary) chunks.push(lesson.summary);
  return chunks.filter(Boolean).join('. ');
}

function renderStandardLesson(lesson) {
  const examples = [lesson.workedExample, ...(lesson.examples ?? [])].filter((example) => example?.steps?.length);
  const depth = lesson.depth ?? {};
  const practice = lesson.practiceSections ?? [];
  const examPoints = lesson.examPoints ?? [];
  const badgeClass = depth.tier === 'avancerad' ? 'gold' : depth.tier === 'fordjupad' ? 'green' : 'gray';
  return `
    <div class="standard-lesson" id="lesson-card">
      <section class="card lesson-section" style="margin-bottom:16px">
        <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
          <div>
            <p class="eyebrow">Lektion · ${esc(lesson.source)}</p>
            <h2 style="margin:4px 0 0">${esc(lesson.title || 'Läs och förstå')}</h2>
          </div>
          <div class="row" style="gap:6px">
            <span class="badge ${badgeClass}">${esc(depth.tierLabel || 'Standard')}</span>
            <span class="badge green">Standardlektion</span>
          </div>
        </div>
        <div class="row" style="margin:10px 0 4px">${audioControl(standardLessonSpeech(lesson), 'Lyssna på hela lektionen')}</div>
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>1. Kärnidé och mål</h3>
        ${(lesson.coreIdea ?? []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
        ${depth.note ? `<p class="muted small"><b>Nivå:</b> ${esc(depth.note)}</p>` : ''}
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>2. Nyckelbegrepp med betydelse</h3>
        <p class="muted small">Varje begrepp förklaras med vad det betyder och hur det påverkar svaret i en uppgift.</p>
        ${renderStandardConcepts(lesson.keyConcepts)}
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>3. Fördjupad förklaring</h3>
        ${renderStandardParts(lesson.parts)}
        ${renderStandardTable(lesson.conceptTable)}
        ${lesson.model ? `<div class="gym-model">
          <h4>${esc(lesson.model.title || 'Modell')}</h4>
          ${lesson.model.formula ? `<p class="gym-formula">${esc(lesson.model.formula)}</p>` : ''}
          ${(lesson.model.symbols ?? []).length ? `<ul class="lesson-bullets">${lesson.model.symbols.map((item) => `<li><b>${esc(item.symbol)}</b> – ${esc(item.meaning)}</li>`).join('')}</ul>` : ''}
          ${lesson.model.note ? `<p class="muted small">${esc(lesson.model.note)}</p>` : ''}
        </div>` : ''}
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>4. Arbetsgång / checklista</h3>
        <h4>${esc(lesson.process?.title || 'Arbetsgång')}</h4>
        <ol class="lesson-bullets">${(lesson.process?.steps ?? []).map((step) => `<li><b>${esc(stripStandardStepNumber(step.label))}</b> – ${esc(step.text)}</li>`).join('')}</ol>
        ${(lesson.process?.checklist ?? []).length ? `<div class="gym-checklist">
          <p><b>Checklista innan du lämnar svaret:</b></p>
          <ul class="lesson-bullets">${lesson.process.checklist.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        </div>` : ''}
        ${lesson.process?.note ? `<p class="muted small"><b>Kom ihåg:</b> ${esc(lesson.process.note)}</p>` : ''}
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>5. Genomräknat exempel</h3>
        ${examples.length ? examples.map(renderStandardExample).join('') : '<p class="muted">Exempel saknas.</p>'}
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>6. Vanliga missuppfattningar (Fel vs. Rätt)</h3>
        ${(lesson.misconceptions ?? []).map((item) => `<div class="gym-myth"><p><b>Fel:</b> ${esc(item.myth)}</p><p class="muted"><b>Rätt:</b> ${esc(item.correction)}</p></div>`).join('')}
      </section>

      <section class="card lesson-section gym-standard-section" style="margin-bottom:16px">
        <h3>Träna inför provet</h3>
        <p>${esc(lesson.summary)}</p>
        ${practice.length ? practice.map((section) => `
          <div class="lesson-section" style="margin-top:12px">
            <h4>${esc(section.title)}</h4>
            ${(section.paragraphs ?? []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
            ${!section.paragraphs?.length && section.body ? `<p>${esc(section.body)}</p>` : ''}
            ${(section.bullets ?? []).length ? `<ul class="lesson-bullets">${section.bullets.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
          </div>`).join('') : examPoints.length ? `<h4>Provpunkter</h4>
        <ul class="lesson-bullets">${examPoints.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        ${lesson.independentQuestions?.length ? `<div class="lesson-reflect" style="margin-top:12px">
          <h4>Frågor att tänka själv</h4>
          <ul class="lesson-bullets">${lesson.independentQuestions.map((question) => `<li>${esc(question)}</li>`).join('')}</ul>
        </div>` : ''}
      </section>
    </div>`;
}

function renderLesson(lesson) {
  if (lesson?.standard === 'lgr22-v2') return renderStandardLesson(lesson);
  return `
    <section class="card lesson-card" id="lesson-card" style="margin-bottom:16px">
      <div class="between" style="align-items:flex-start">
        <div>
          <p class="eyebrow">Lektion · ${esc(lesson.source)}</p>
          <h2 style="margin:4px 0 0">${esc(lesson.title || 'Läs och förstå')}</h2>
        </div>
        <span class="badge green">Standardlektion</span>
      </div>
      <div class="row" style="margin:10px 0 4px">${audioControl(lessonSpeech(lesson), 'Lyssna på hela lektionen')}</div>
      <p class="lesson-intro">${esc(lesson.intro)}</p>
      <div class="row" style="margin:-6px 0 12px">${audioControl(lesson.intro, 'Lyssna på introduktionen')}</div>
      ${(lesson.figures ?? []).map(renderFigure).join('')}
      ${renderReading(lesson.reading)}
      ${lesson.sections.map((section) => `
        <div class="lesson-section">
          <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0">${esc(section.title)}</h3>
            ${audioControl(sectionSpeech(section), 'Lyssna på avsnittet')}
          </div>
          ${renderSectionBody(section, lesson)}
          ${section.bullets?.length ? `<ul class="lesson-bullets">${section.bullets.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        </div>`).join('')}
      ${(lesson.practiceSections ?? []).map((section) => `
        <div class="lesson-section">
          <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0">${esc(section.title)}</h3>
            ${audioControl(sectionSpeech(section), 'Lyssna på avsnittet')}
          </div>
          ${renderSectionBody(section)}
          ${section.bullets?.length ? `<ul class="lesson-bullets">${section.bullets.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        </div>`).join('')}
      ${renderProcess(lesson.process)}
      ${renderModel(lesson.model)}
      ${renderWorkedExample(lesson.workedExample)}
      ${renderExamples(lesson.examples)}
      ${renderNotes(lesson.notes)}
      ${renderMisconceptions(lesson.misconceptions)}
      ${renderIndependentQuestions(lesson.independentQuestions)}
      <div class="lesson-method">
        <h3>Så arbetar du</h3>
        <ol class="lesson-steps">${lesson.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
      </div>
      ${lesson.example ? `<div class="lesson-example"><b>Så kan du göra</b><p>${esc(lesson.example)}</p></div>` : ''}
      <div class="lesson-summary">
        <div class="between" style="align-items:flex-start;gap:10px;flex-wrap:wrap">
          <b>Sammanfattning</b>
          ${audioControl(`Sammanfattning. ${lesson.summary}`, 'Lyssna på sammanfattningen')}
        </div>
        <p>${esc(lesson.summary)}</p>
      </div>
    </section>`;
}

function renderExercises(exercises, areaKey) {
  return `
    <section class="card" id="exercises-card" style="margin-bottom:16px">
      <div class="between" style="align-items:flex-start">
        <div>
          <p class="eyebrow">Öva</p>
          <h2 style="margin:4px 0 0">Kontrollera att du förstår</h2>
        </div>
        <span class="badge gray">${exercises.length} frågor</span>
      </div>
      <p class="muted small">Svara och läs förklaringen direkt. När du är klar kan du göra det stora quizet.</p>
      ${exercises.map((q, index) => `
        <div class="exercise" data-ex="${index}">
          <div class="between" style="align-items:flex-start;gap:12px">
            <b>${index + 1}. ${esc(q.prompt)}</b>
            <span class="badge gray">${esc(q.difficulty || 'medel')}</span>
          </div>
          <div class="row" style="margin:6px 0 0">${audioControl(q.prompt, 'Lyssna på frågan')}</div>
          <div class="options exercise-options">
            ${q.options.map((option, optionIndex) => `<div class="option-row">
              <button type="button" class="option" data-ex-option="${optionIndex}"><span class="letter">${LETTERS[optionIndex]}</span><span>${esc(option)}</span></button>
              ${audioControl(option, `Lyssna på alternativ ${LETTERS[optionIndex]}`)}
            </div>`).join('')}
          </div>
          <div class="exercise-feedback" hidden></div>
        </div>`).join('')}
      <a class="btn btn-primary" href="#/quiz?area=${encodeURIComponent(areaKey)}">Gå vidare till quizet</a>
    </section>`;
}

function sessionKey(ctx, area) {
  return `sr_session_${ctx.state.user.id}_${area.key}`;
}

function readSession(ctx, area) {
  try {
    const raw = localStorage.getItem(sessionKey(ctx, area));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function attachAreaActions(el, ctx, data, area) {
  const box = el.querySelector('#session-box');
  const selectButton = el.querySelector('#select-area');

  selectButton?.addEventListener('click', async () => {
    selectButton.disabled = true;
    try {
      const result = await ctx.api.post('/api/study/select-area', { key: area.key });
      ctx.setBalance(result.balance);
      toast('Området är valt.', 'success');
      ctx.go(`/studie/${data.subject.id}/${encodeURIComponent(area.slug)}`);
    } catch (error) {
      selectButton.disabled = false;
      toast(error.message, 'error');
    }
  });

  const renderSession = () => {
    const saved = readSession(ctx, area);
    if (!saved) {
      box.innerHTML = `<div class="muted small">Ingen pågående session.</div>
        <button class="btn btn-primary" id="start-session">Starta studiesession</button>`;
      box.querySelector('#start-session').addEventListener('click', async () => {
        try {
          const started = await ctx.api.post('/api/study/session/start', { key: area.key });
          localStorage.setItem(sessionKey(ctx, area), JSON.stringify({ id: started.id, startedAt: started.startedAt }));
          renderSession();
          toast('Studiesession startad. Lycka till!', 'success');
        } catch (error) {
          toast(error.message, 'error');
        }
      });
      return;
    }
    const startedAt = new Date(saved.startedAt).getTime();
    box.innerHTML = `
      <div>
        <div class="muted tiny">Pågående session</div>
        <div class="timer-text" id="session-clock">00:00:00</div>
        <div class="muted tiny" id="session-hint">Minst 3 minuter behövs för poäng.</div>
      </div>
      <div class="row" style="gap:8px">
        <button class="btn btn-ghost btn-sm" id="cancel-session">Avbryt</button>
        <button class="btn btn-primary btn-sm" id="complete-session">Avsluta (+100)</button>
      </div>`;

    const clock = box.querySelector('#session-clock');
    const hint = box.querySelector('#session-hint');
    const completeButton = box.querySelector('#complete-session');
    const update = () => {
      if (!document.body.contains(box)) { if (ticker) { clearInterval(ticker); ticker = null; } return; }
      const seconds = Math.floor((Date.now() - startedAt) / 1000);
      clock.textContent = fmtClock(seconds);
      completeButton.disabled = seconds < 180;
      hint.textContent = seconds < 180
        ? `Minst 3 minuter behövs (${fmtClock(180 - seconds)} kvar).`
        : 'Du kan avsluta sessionen och få dina poäng.';
    };
    update();
    if (ticker) clearInterval(ticker);
    ticker = setInterval(update, 1000);

    box.querySelector('#cancel-session').addEventListener('click', () => {
      localStorage.removeItem(sessionKey(ctx, area));
      if (ticker) { clearInterval(ticker); ticker = null; }
      renderSession();
    });
    completeButton.addEventListener('click', async () => {
      completeButton.disabled = true;
      try {
        const result = await ctx.api.post('/api/study/session/complete', { id: saved.id });
        localStorage.removeItem(sessionKey(ctx, area));
        if (ticker) { clearInterval(ticker); ticker = null; }
        ctx.setBalance(result.balance);
        toast('Studiepasset är sparat.', 'success');
        ctx.go(`/studie/${data.subject.id}/${encodeURIComponent(area.slug)}`);
      } catch (error) {
        completeButton.disabled = false;
        toast(error.message, 'error');
      }
    });
  };

  renderSession();
  attachExercises(el, area);
}

function attachExercises(el, area) {
  const card = el.querySelector('#exercises-card');
  if (!card || !area.exercises?.length) return;
  card.querySelectorAll('[data-ex]').forEach((block) => {
    const index = Number(block.dataset.ex);
    const question = area.exercises[index];
    if (!question) return;
    const feedback = block.querySelector('.exercise-feedback');
    block.querySelectorAll('[data-ex-option]').forEach((button) => {
      button.addEventListener('click', () => {
        if (block.dataset.answered) return;
        block.dataset.answered = 'true';
        const choice = Number(button.dataset.exOption);
        const correct = choice === question.correctIndex;
        block.querySelectorAll('[data-ex-option]').forEach((option) => {
          option.disabled = true;
          const optionIndex = Number(option.dataset.exOption);
          if (optionIndex === question.correctIndex) option.classList.add('correct');
          if (optionIndex === choice && !correct) option.classList.add('wrong');
        });
        feedback.hidden = false;
        feedback.className = `exercise-feedback ${correct ? 'ok' : 'bad'}`;
        const message = `${correct ? 'Rätt!' : 'Inte riktigt.'} ${question.explanation}`;
        feedback.innerHTML = `<p>${esc(message)}</p><div class="row">${audioControl(message, 'Lyssna på förklaringen')}</div>`;
      });
    });
  });
}

const THEORY_SUBJECTS = ['spanska', 'franska', 'tyska'];

function theoryCard(data) {
  return `
    <section class="card theory-entry" style="margin:16px 0">
      <div class="between" style="align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <p class="eyebrow" style="margin:0">Teori</p>
          <h2 style="margin:4px 0 6px">Läs teorin innan du övar</h2>
          <p class="muted small" style="margin:0">Sex områden med förklaringar, tabeller, exempel, dialoger och ett kunskapstest på tio frågor – anpassat till vald nivå.</p>
        </div>
        <a class="btn btn-secondary" href="#/teori/${encodeURIComponent(data.subject.id)}?level=${encodeURIComponent(data.levelId || '')}">Öppna teorin</a>
      </div>
      <div class="concepts" style="margin-top:12px">
        ${['Grammatik', 'Ordförråd', 'Uttal och stavning', 'Kommunikation', 'Kultur och samhälle', 'Läsförståelse och text'].map((title) => `<span class="concept">${title}</span>`).join('')}
      </div>
    </section>`;
}

const GROUP_INFO = {
  no: { icon: 'microscope', description: 'Biologi, fysik och kemi' },
  so: { icon: 'globe', description: 'Historia, geografi, religionskunskap och samhällskunskap' },
  sprak: { icon: 'languages', description: 'Spanska, franska, tyska och italienska – välj språk och nivå' },
};

function subjectCard(subject) {
  return `
    <a class="subject-card" href="#/studie/${subject.id}">
      <div class="top"><span class="emoji">${iconFor(subject.icon)}</span><span class="badge gray">${subject.areaCount} områden</span></div>
      <b>${esc(subject.name)}</b>
      <div class="muted">${subject.levels?.length > 1 ? subject.levels.map((l) => l.name).join(' · ') : 'Läs, öva och gör quiz'}</div>
    </a>`;
}

async function subjectPicker(ctx) {
  const data = await ctx.api.get('/api/profile');
  const profile = data.profile;
  ctx.state.profile = profile;
  const level = `Grundskola · Årskurs ${profile.scope}`;
  const standalone = data.subjects.filter((subject) => !subject.group);
  const groups = [];
  for (const subject of data.subjects.filter((item) => item.group)) {
    let group = groups.find((item) => item.id === subject.group.id);
    if (!group) {
      group = { id: subject.group.id, name: subject.group.name, subjects: [] };
      groups.push(group);
    }
    group.subjects.push(subject);
  }
  for (const group of groups) group.subjects.sort((a, b) => (a.group.order ?? 0) - (b.group.order ?? 0));
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Studera</p>
          <h1>Välj ämne</h1>
          <p class="muted">${esc(level)}</p>
        </div>
        <a class="btn btn-ghost" href="#/konto">Byt nivå</a>
      </header>
      <div class="grid subjects">
        ${standalone.map(subjectCard).join('')}
      </div>
      ${groups.map((group) => {
        const info = GROUP_INFO[group.id] || {};
        return `
          <section style="margin-top:26px">
            <div class="between" style="margin-bottom:10px;align-items:flex-end;gap:12px">
              <div>
                <h2 style="margin:0">${icon(info.icon || 'library')} ${esc(group.name)}</h2>
                <p class="muted small" style="margin:2px 0 0">${esc(info.description || '')}</p>
              </div>
              <span class="badge gray">${group.subjects.length} delämnen</span>
            </div>
            <div class="grid subjects">${group.subjects.map(subjectCard).join('')}</div>
          </section>`;
      }).join('')}
      ${(ctx.shortcuts || []).map((shortcut) => `
        <section class="card" style="margin-top:20px">
          <div class="between">
            <div>
              <p class="eyebrow">Lyssna</p>
              <h2 style="margin:0">${esc(shortcut.label)}</h2>
              <p class="muted small" style="margin:4px 0 0">Bokstäver, siffror, ord och berättelser med uppläsning.</p>
            </div>
            <a class="btn btn-primary" href="#${shortcut.path}">Öppna</a>
          </div>
        </section>`).join('')}
    </div>`;
  return el;
}
