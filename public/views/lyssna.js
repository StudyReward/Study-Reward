// Lyssna och lär: ljudmaterial för årskurs 1–3, med stora högtalarknappar.
import { esc } from '../ui.js';
import { audioControl, audioSettingsCard, bindAudioSettings } from '../audio.js';
import { icon, iconFor } from '../icons.js';

function listenRow(item, label = 'Lyssna') {
  return `<div class="listen-item">
    <div class="listen-item-text">
      <b>${esc(item.label)}</b>
      ${item.note ? `<span>${esc(item.note)}</span>` : ''}
    </div>
    ${audioControl(item.say, label)}
  </div>`;
}

function storyBlock(section) {
  const story = section.story;
  return `
    <div class="listen-story-head">
      <h3 style="margin:0">${esc(story.title)}</h3>
      ${audioControl(story.paragraphs.join(' '), 'Lyssna på hela berättelsen')}
    </div>
    <div class="listen-list">
      ${story.paragraphs.map((paragraph, index) => listenRow({ label: `Del ${index + 1}`, note: paragraph, say: paragraph }, 'Lyssna på stycket')).join('')}
    </div>`;
}

function dialogueBlock(section) {
  const dialogue = section.dialogue;
  const full = dialogue.lines.map(([speaker, line]) => `${speaker} säger: ${line}`).join(' ');
  return `
    <div class="listen-story-head">
      <h3 style="margin:0">${esc(dialogue.title)}</h3>
      ${audioControl(full, 'Lyssna på hela dialogen')}
    </div>
    <div class="listen-list">
      ${dialogue.lines.map(([speaker, line]) => listenRow({ label: speaker, note: line, say: `${speaker} säger: ${line}` }, 'Lyssna på raden')).join('')}
    </div>`;
}

function itemsBlock(section) {
  if (section.layout === 'grid') {
    return `<div class="listen-grid">${section.items.map((item) => listenRow(item)).join('')}</div>`;
  }
  return `<div class="listen-list">${section.items.map((item) => listenRow(item)).join('')}</div>`;
}

function groupsBlock(section) {
  return section.groups.map((group) => `
    <h3>${esc(group.title)}</h3>
    <div class="listen-list">${group.items.map((item) => listenRow(item)).join('')}</div>`).join('');
}

function sectionBody(section) {
  if (section.layout === 'story') return storyBlock(section);
  if (section.layout === 'dialogue') return dialogueBlock(section);
  if (section.groups) return groupsBlock(section);
  return itemsBlock(section);
}

export async function lyssnaView(ctx) {
  const data = await ctx.api.get('/api/audio/material');
  const grade = ctx.state.child?.grade ?? (ctx.state.profile?.track === 'grund' ? ctx.state.profile.scope : null);
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page listen-page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Lyssna och lär</p>
          <h1>${icon('headphones')} ${esc(data.title)}</h1>
          <p class="muted">${esc(data.intro)}</p>
        </div>
        <span class="badge">${grade ? `Årskurs ${esc(grade)}` : 'Ljudträning'}</span>
      </header>

      ${audioSettingsCard()}

      <nav class="listen-tabs" aria-label="Ljudavsnitt">
        ${data.sections.map((section) => `<a href="#lyssna-${esc(section.id)}">${iconFor(section.icon)} ${esc(section.title)}</a>`).join('')}
      </nav>

      ${data.sections.map((section) => `
        <section class="card listen-section" id="lyssna-${esc(section.id)}">
          <div class="between" style="align-items:flex-start;gap:12px;flex-wrap:wrap">
            <div>
              <h2 style="margin:0">${iconFor(section.icon)} ${esc(section.title)}</h2>
              <p class="muted small" style="margin:4px 0 0">${esc(section.intro)}</p>
            </div>
            ${section.listenAll ? audioControl(section.listenAll, 'Lyssna på allt') : ''}
          </div>
          ${sectionBody(section)}
        </section>`).join('')}

      <section class="card listen-help">
        <h2 style="margin-top:0">Var hittar du högtalarna?</h2>
        <p class="muted small">Högtalaren finns bredvid frågor, svarsalternativ, instruktioner, teoriförklaringar, matematiska uppgifter, svenska och engelska ord och meningar samt NO- och SO-texter. Du kan lyssna hur många gånger du vill.</p>
        <ul class="listen-help-list">
          ${data.notes.map((note) => `<li>${esc(note)}</li>`).join('')}
        </ul>
        <div class="row">
          <a class="btn btn-primary" href="#/studie">Till ämnena</a>
          <a class="btn btn-ghost" href="#/start">Till startsidan</a>
        </div>
      </section>
    </div>`;
  bindAudioSettings(el);
  return el;
}
