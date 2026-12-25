// AI-coachen: chatt med bifogat material, uppladdning och "Mina studiematerial".
import { esc, LETTERS, toast } from '../ui.js';
import { icon } from '../icons.js';

const MAX_FILE = 15 * 1024 * 1024;
const IMAGE_KINDS = new Set(['png', 'jpg', 'webp']);
const KIND = {
  pdf: { icon: 'book-text', label: 'PDF' },
  docx: { icon: 'file-text', label: 'Word' },
  pptx: { icon: 'chart-column', label: 'PowerPoint' },
  txt: { icon: 'notebook-pen', label: 'Text' },
  md: { icon: 'notebook-pen', label: 'Markdown' },
  png: { icon: 'image', label: 'Bild' },
  jpg: { icon: 'image', label: 'Bild' },
  webp: { icon: 'image', label: 'Bild' },
};
const kindMeta = (kind) => KIND[kind] || { icon: 'paperclip', label: 'Fil' };
const sizeLabel = (bytes) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} kB`);

export async function chatView(ctx, query) {
  const areaKey = query.get('area') || '';
  // Bilagor tillhör föräldrakontot och är stängda i barnläget. Vi hämtar dem
  // inte ens, så sidan fungerar även om uppladdningsrutterna svarar 403.
  const childMode = Boolean(ctx.state.childMode);
  const [history, uploadsData] = await Promise.all([
    ctx.api.get('/api/chat/history'),
    childMode ? Promise.resolve({ uploads: [] }) : ctx.api.get('/api/uploads'),
  ]);
  const ai = history.ai;
  const allowance = history.allowance ?? null;
  const materials = uploadsData.uploads || [];
  const selected = new Set();

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Studiecoach</p>
          <h1>AI-coachen</h1>
          <p class="muted">Förklaringar, steg-för-steg-hjälp, sammanfattningar och övningsfrågor – separat från Studie-fliken och anpassat efter årskurs ${esc(ctx.state.profile?.scope || '')}.</p>
        </div>
        <div class="stack" style="gap:6px;align-items:flex-end">
          <div class="badge ${ai.available ? 'green' : 'gray'}">${ai.available ? `AI aktiv · ${esc(ai.providerLabel || 'AI')}${ai.temporary ? ' (tillfällig)' : ''}` : 'AI ej konfigurerad'}</div>
          ${allowance ? `<div class="badge ${allowance.premium ? 'green' : 'gray'}" id="ai-allowance">${allowance.premium ? 'Obegränsad chatt' : `${allowance.remaining} av ${allowance.limit} meddelanden kvar idag`}</div>` : ''}
        </div>
      </header>

      ${ai.temporary ? `<div class="banner" style="margin-bottom:16px"><div><b>Tillfällig gratis-AI.</b> Pollinations används eftersom GROQ_API_KEY saknas. En fråga per 30 sekunder. Bildfrågor kräver Groq. Ladda inte upp känsliga personuppgifter.</div></div>` : ''}
      ${ai.available ? '' : `<div class="banner" style="margin-bottom:16px"><div><b>AI-coachen är inte aktiverad ännu.</b>${esc(ai.message)}</div></div>`}
      ${childMode ? `<div class="banner" style="margin-bottom:16px"><div><b>Bilagor är avstängda i barnläget.</b>Ställ frågan med text i stället. Uppladdat material tillhör föräldrakontot.</div></div>` : ''}

      <div class="chat-wrap">
        <section class="card chat-card">
          <div class="chat-log" id="chat-log">
            ${history.messages.length ? history.messages.map(messageBubble).join('') : `
              <div class="msg assistant"><div class="who">AI-coachen</div>Hej! Vad vill du förstå bättre idag? Ladda upp en PDF, Word-fil, PowerPoint, text${ai.vision ? ' eller en bild av dina anteckningar' : ''} och ställ en fråga om innehållet.${ai.vision ? '' : ' Bildfrågor kräver en Groq-nyckel.'}</div>`}
          </div>

          <div class="attachment-tray" id="attachment-tray" hidden></div>

          <form class="chat-input" id="chat-form">
            <textarea id="chat-text" rows="2" placeholder="${ai.available ? (ai.temporary ? 'Skriv din fråga … (en fråga per 30 sekunder)' : 'Skriv din fråga … t.ex. sammanfatta materialet eller förklara begreppet') : 'AI-coachen är inte aktiverad ännu'}" ${ai.available ? '' : 'disabled'}></textarea>
            <div class="chat-actions">
              ${childMode ? '' : `<button type="button" class="btn btn-ghost btn-sm upload-trigger">${icon('paperclip')} Ladda upp material</button>`}
              <button class="btn btn-primary btn-sm" type="submit" ${ai.available ? '' : 'disabled'}>Skicka</button>
            </div>
          </form>
          <p class="muted tiny" style="margin:10px 0 0">${allowance?.premium ? 'Premium: obegränsad AI-chatt för normal användning. ' : `Free: ${allowance?.limit ?? 10} meddelanden per dag, räknat från midnatt svensk tid. `}AI ger ingen poäng – poäng kommer endast från rätta svar. Coachen vägleder och ger inte färdiga provsvar.${ai.temporary ? ' Tillfällig gratisnivå: en fråga per 30 sekunder.' : ''}</p>
        </section>

        <aside class="stack">
          <section class="card">
            <div class="between" style="margin-bottom:4px">
              <h3 style="margin:0">${childMode ? 'Bilagor' : 'Mina studiematerial'}</h3>
              ${childMode ? '' : `<button type="button" class="btn btn-ghost btn-sm upload-trigger">${icon('plus')} Ladda upp</button>`}
            </div>
            <p class="muted tiny">${childMode
              ? 'Bilagor tillhör föräldrakontot och kan inte läsas eller laddas upp i barnläget.'
              : 'PDF, Word, PowerPoint, text och bilder (max 15 MB). Materialet är privat för ditt konto. Ladda inte upp känsliga personuppgifter.'}</p>
            <div class="material-list" id="material-list"></div>
          </section>
          <section class="card" id="material-questions"></section>
        </aside>
      </div>

      <input type="file" id="file-input" accept=".pdf,.docx,.pptx,.txt,.md,.png,.jpg,.jpeg,.webp,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain,image/png,image/jpeg,image/webp" multiple hidden>

      <dialog class="material-preview" id="material-preview">
        <div class="between" style="margin-bottom:12px">
          <h3 id="preview-title" style="margin:0">Material</h3>
          <button type="button" class="btn btn-ghost btn-sm" id="preview-close">Stäng</button>
        </div>
        <div class="material-preview-body" id="preview-body"></div>
      </dialog>
    </div>`;

  const log = el.querySelector('#chat-log');
  const form = el.querySelector('#chat-form');
  const textarea = el.querySelector('#chat-text');
  const list = el.querySelector('#material-list');
  const tray = el.querySelector('#attachment-tray');
  const fileInput = el.querySelector('#file-input');
  const preview = el.querySelector('#material-preview');
  const previewTitle = el.querySelector('#preview-title');
  const previewBody = el.querySelector('#preview-body');
  const submitButton = form.querySelector('button[type=submit]');
  const scrollDown = () => { log.scrollTop = log.scrollHeight; };
  scrollDown();

  const renderMaterials = () => {
    if (childMode) {
      list.innerHTML = '<div class="empty" style="padding:18px"><b style="display:block">Inga bilagor i barnläget</b><span class="small muted">Be en vuxen logga in på föräldrakontot för att ladda upp material.</span></div>';
      return;
    }
    if (!materials.length) {
      list.innerHTML = '<div class="empty" style="padding:18px"><b style="display:block">Inget material ännu</b><span class="small muted">Ladda upp en fil för att börja.</span></div>';
      return;
    }
    list.innerHTML = materials.map((upload) => {
      const meta = kindMeta(upload.kind);
      const attached = selected.has(upload.id);
      const imageBlocked = IMAGE_KINDS.has(upload.kind) && !ai.vision;
      const info = upload.hasText
        ? `${upload.chars} tecken${upload.pages ? ` · ${upload.pages} sidor` : ''}`
        : IMAGE_KINDS.has(upload.kind) ? (imageBlocked ? 'Bildfrågor kräver Groq-nyckel' : 'AI läser bilden') : 'ingen text hittades';
      return `<div class="material-item" data-id="${esc(upload.id)}">
        <div class="material-icon">${icon(meta.icon)}</div>
        <div class="material-meta">
          <b title="${esc(upload.name)}">${esc(upload.name)}</b>
          <span class="muted tiny">${meta.label} · ${sizeLabel(upload.size)} · ${info}</span>
        </div>
        <div class="material-actions">
          <button type="button" class="btn ${attached ? 'btn-secondary' : 'btn-ghost'} btn-sm" data-attach="${esc(upload.id)}" ${imageBlocked ? 'disabled title="Bildfrågor kräver en Groq-nyckel"' : ''}>${attached ? 'Bifogad' : 'Bifoga'}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-view="${esc(upload.id)}">Visa</button>
          ${upload.hasText ? `<button type="button" class="btn btn-ghost btn-sm" data-questions="${esc(upload.id)}">Frågor</button>` : ''}
          <button type="button" class="btn btn-ghost btn-sm" data-delete="${esc(upload.id)}">Radera</button>
        </div>
      </div>`;
    }).join('');
  };

  const renderTray = () => {
    const chosen = materials.filter((upload) => selected.has(upload.id));
    tray.hidden = chosen.length === 0;
    tray.innerHTML = chosen.length
      ? `${chosen.map((upload) => `<span class="attachment-chip">${icon(kindMeta(upload.kind).icon)} ${esc(upload.name)}<button type="button" data-unattach="${esc(upload.id)}" aria-label="Ta bort ${esc(upload.name)}">${icon('x')}</button></span>`).join('')}<span class="muted tiny" style="align-self:center">${chosen.length} av 5 bifogade</span>`
      : '';
  };

  const append = (role, content, attachments = []) => {
    const div = document.createElement('div');
    div.className = `msg ${role}`;
    const who = document.createElement('div');
    who.className = 'who';
    who.textContent = role === 'user' ? 'Du' : 'AI-coachen';
    div.appendChild(who);
    div.appendChild(document.createTextNode(content));
    if (attachments.length) {
      const chips = document.createElement('div');
      chips.className = 'msg-files';
      for (const attachment of attachments) {
        const chip = document.createElement('span');
        chip.className = 'attachment-chip';
        chip.innerHTML = `${icon(kindMeta(attachment.kind).icon)} ${esc(attachment.name)}`;
        chips.appendChild(chip);
      }
      div.appendChild(chips);
    }
    log.appendChild(div);
    scrollDown();
    return div;
  };

  const addPending = () => {
    const div = document.createElement('div');
    div.className = 'msg assistant pending';
    div.innerHTML = '<div class="who">AI-coachen</div><span class="typing"><i></i><i></i><i></i></span> <span class="muted small">läser och tänker …</span>';
    log.appendChild(div);
    scrollDown();
    return div;
  };

  const uploadFiles = async (files) => {
    const chosen = [...files];
    if (!chosen.length) return;
    for (const file of chosen) {
      if (file.size > MAX_FILE) {
        toast(`${file.name} är större än 15 MB.`, 'error');
        continue;
      }
      const temp = document.createElement('div');
      temp.className = 'material-item';
      temp.innerHTML = `<div class="material-icon">${icon('loader-circle')}</div><div class="material-meta"><b>${esc(file.name)}</b><span class="muted tiny">Läser in och tolkar filen …</span></div>`;
      list.prepend(temp);
      try {
        const data = await readBase64(file);
        const result = await ctx.api.post('/api/uploads', { name: file.name, mime: file.type || '', data });
        materials.unshift(result.upload);
        if (selected.size < 5 && (!IMAGE_KINDS.has(result.upload.kind) || ai.vision)) selected.add(result.upload.id);
        renderMaterials();
        renderTray();
        ctx.setBalance(result.balance);
        toast(`${file.name} uppladdad.`, 'success');
        if (!result.upload.hasText && !IMAGE_KINDS.has(result.upload.kind)) {
          toast('Ingen text kunde läsas i filen. Prova en annan fil eller en bild.', 'error');
        }
      } catch (error) {
        temp.remove();
        toast(error.message, 'error');
        if (!list.children.length) renderMaterials();
      }
    }
    renderMaterials();
    fileInput.value = '';
  };

  el.querySelectorAll('.upload-trigger').forEach((button) => {
    button.addEventListener('click', () => fileInput.click());
  });
  fileInput.addEventListener('change', () => uploadFiles(fileInput.files || []));

  list.addEventListener('click', async (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const { attach, view, delete: deleteId, questions } = button.dataset;
    if (attach) {
      const upload = materials.find((item) => item.id === attach);
      if (IMAGE_KINDS.has(upload?.kind) && !ai.vision) {
        toast('Bildfrågor kräver en Groq-nyckel. Lägg till GROQ_API_KEY för att låta coachen läsa bilder.', 'error');
        return;
      }
      if (selected.has(attach)) selected.delete(attach);
      else if (selected.size >= 5) toast('Du kan bifoga högst 5 filer per fråga.', 'error');
      else selected.add(attach);
      renderTray();
      renderMaterials();
      return;
    }
    if (view) return showPreview(view);
    if (questions) return makeQuestions(questions, button);
    if (!deleteId) return;
    const upload = materials.find((item) => item.id === deleteId);
    if (!upload) return;
    if (!window.confirm(`Radera "${upload.name}"? Filen tas bort permanent.`)) return;
    button.disabled = true;
    try {
      await ctx.api.del(`/api/uploads/${upload.id}`);
      const index = materials.findIndex((item) => item.id === upload.id);
      if (index >= 0) materials.splice(index, 1);
      selected.delete(upload.id);
      renderMaterials();
      renderTray();
      toast('Materialet raderat.', 'success');
    } catch (error) {
      button.disabled = false;
      toast(error.message, 'error');
    }
  });

  tray.addEventListener('click', (event) => {
    const button = event.target.closest('[data-unattach]');
    if (!button) return;
    selected.delete(button.dataset.unattach);
    renderTray();
    renderMaterials();
  });

  const showPreview = async (id) => {
    const upload = materials.find((item) => item.id === id);
    if (!upload) return;
    previewTitle.textContent = upload.name;
    previewBody.innerHTML = '<p class="muted small">Laddar material …</p>';
    if (!preview.open) preview.showModal();
    try {
      const result = await ctx.api.get(`/api/uploads/${id}`);
      const item = result.upload;
      if (IMAGE_KINDS.has(item.kind)) {
        previewBody.innerHTML = `<img class="material-image" src="/api/uploads/${encodeURIComponent(id)}/file" alt="${esc(item.name)}">`;
      } else if (item.preview) {
        previewBody.innerHTML = `<pre class="material-text">${esc(item.preview)}</pre>
          ${item.chars > item.preview.length ? `<p class="muted tiny">Visar början av materialet (${item.chars} tecken totalt).</p>` : ''}`;
      } else {
        previewBody.innerHTML = '<div class="banner"><div>Ingen text kunde läsas ur filen. Ladda upp en bild av materialet i stället.</div></div>';
      }
    } catch (error) {
      previewBody.innerHTML = `<div class="banner error"><div>${esc(error.message)}</div></div>`;
    }
  };
  el.querySelector('#preview-close').addEventListener('click', () => preview.close());
  preview.addEventListener('click', (event) => { if (event.target === preview) preview.close(); });

  const makeQuestions = async (uploadId, button) => {
    const panel = el.querySelector('#material-questions');
    button.disabled = true;
    panel.innerHTML = '<h3>Övningsfrågor</h3><p class="muted small">AI-coachen läser materialet och skapar fem frågor …</p>';
    try {
      const set = await ctx.api.post(`/api/uploads/${uploadId}/questions`, { key: areaKey || undefined });
      renderMaterialQuiz(panel, ctx, set, uploadId);
    } catch (error) {
      panel.innerHTML = `<h3>Övningsfrågor</h3><div class="banner error"><div>${esc(error.message)}</div></div>`;
    } finally {
      button.disabled = false;
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = textarea.value.trim();
    if (!message) {
      textarea.focus();
      return;
    }
    const uploadIds = [...selected].slice(0, 5);
    const attachments = materials.filter((upload) => uploadIds.includes(upload.id));
    textarea.value = '';
    append('user', message, attachments);
    const pending = addPending();
    submitButton.disabled = true;
    try {
      const result = await ctx.api.post('/api/chat', { message, key: areaKey || undefined, uploadIds });
      pending.remove();
      append('assistant', result.reply, result.attachments || []);
      selected.clear();
      renderTray();
      renderMaterials();
      ctx.setBalance(result.balance);
      if (result.allowance) {
        const badge = el.querySelector('#ai-allowance');
        if (badge) badge.textContent = result.allowance.premium ? 'Obegränsad chatt' : `${result.allowance.remaining} av ${result.allowance.limit} meddelanden kvar idag`;
      }
    } catch (error) {
      pending.remove();
      const node = append('assistant', `Fel: ${error.message}`);
      node.classList.add('error');
      for (const id of uploadIds) selected.add(id);
      renderTray();
      renderMaterials();
    } finally {
      submitButton.disabled = false;
      textarea.focus();
    }
  });

  textarea?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  renderMaterials();
  renderTray();
  return el;
}

function readBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(new Error('Filen kunde inte läsas.'));
    reader.readAsDataURL(file);
  });
}

function messageBubble(message) {
  const attachments = message.attachments || [];
  return `<div class="msg ${message.role === 'user' ? 'user' : 'assistant'}">
    <div class="who">${message.role === 'user' ? 'Du' : 'AI-coachen'}</div>${esc(message.content)}
    ${attachments.length ? `<div class="msg-files">${attachments.map((attachment) => `<span class="attachment-chip">${icon(kindMeta(attachment.kind).icon)} ${esc(attachment.name)}</span>`).join('')}</div>` : ''}
  </div>`;
}

function renderMaterialQuiz(panel, ctx, set, uploadId) {
  const answers = new Array(set.questions.length).fill(null);
  let submitted = null;

  const render = () => {
    if (submitted) {
      panel.innerHTML = `<h3>Resultat</h3>
        <p class="muted small">${submitted.score} av ${submitted.total} rätt</p>
        <div class="stack" style="margin-top:12px">
          ${set.questions.map((q, i) => `<div class="result-item ${submitted.results[i].correct ? 'ok' : 'bad'}">
            <b style="font-size:13.5px">${esc(q.prompt)}</b>
            <div class="small muted">Rätt svar: ${esc(q.options[submitted.results[i].correctIndex])}</div>
            <div class="explain">${esc(submitted.results[i].explanation)}</div>
          </div>`).join('')}
        </div>`;
      return;
    }
    panel.innerHTML = `<h3>Övningsfrågor</h3>
      <p class="muted small">Frågorna bygger på materialet. Du får förklaring efter rättning.</p>
      <div class="material-form">
        ${set.questions.map((q, qi) => `<div style="border-top:1px solid var(--line);padding-top:10px">
          <b style="font-size:13px">${qi + 1}. ${esc(q.prompt)}</b>
          <div class="stack" style="gap:6px;margin-top:8px">
            ${q.options.map((option, oi) => `<button class="option ${answers[qi] === oi ? 'selected' : ''}" data-q="${qi}" data-o="${oi}">
              <span class="letter">${LETTERS[oi]}</span><span>${esc(option)}</span></button>`).join('')}
          </div>
        </div>`).join('')}
        <button class="btn btn-primary btn-block" id="submit-material" ${answers.includes(null) ? 'disabled' : ''}>Rätta mina svar</button>
      </div>`;

    panel.querySelectorAll('[data-q]').forEach((button) => {
      button.addEventListener('click', () => {
        answers[Number(button.dataset.q)] = Number(button.dataset.o);
        render();
      });
    });
    panel.querySelector('#submit-material')?.addEventListener('click', async () => {
      try {
        submitted = await ctx.api.post(`/api/uploads/${uploadId}/questions/${set.id}/submit`, { answers });
        render();
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  };
  render();
}
