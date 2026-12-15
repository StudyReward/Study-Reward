// Adminpanel för partner, belöningar, kodpooler och inlösenhistorik.
import { esc, fmtDate, toast } from '../ui.js';

const TABS = [
  ['partners', 'Partner'],
  ['rewards', 'Belöningar'],
  ['codes', 'Koder'],
  ['history', 'Historik'],
];

const CODE_STATUS = {
  available: { label: 'Tillgänglig', badge: 'green' },
  assigned: { label: 'Tilldelad', badge: '' },
  redeemed: { label: 'Använd', badge: 'gray' },
  disabled: { label: 'Avstängd', badge: 'gray' },
};

export async function adminMarketplaceView(ctx) {
  if (ctx.state.user?.role !== 'admin') {
    const denied = document.createElement('div');
    denied.innerHTML = '<div class="empty"><h3>Åtkomst nekad</h3><p>Bara administratörer kan öppna den här sidan.</p></div>';
    return denied;
  }

  const state = {
    tab: 'partners',
    partners: [],
    stats: null,
    rewards: [],
    codes: [],
    codeCounts: {},
    redemptions: [],
    editingPartner: null,
    editingReward: null,
    codeRewardId: '',
    codeStatus: '',
    csv: '',
  };

  const el = document.createElement('div');

  const load = async () => {
    const [partners, rewards, codes, redemptions] = await Promise.all([
      ctx.api.get('/api/admin/partners'),
      ctx.api.get('/api/admin/marketplace/rewards'),
      ctx.api.get('/api/admin/marketplace/codes?limit=500'),
      ctx.api.get('/api/admin/marketplace/redemptions?limit=200'),
    ]);
    state.partners = partners.partners;
    state.stats = partners.stats;
    state.rewards = rewards.rewards;
    state.codes = codes.codes;
    state.codeCounts = codes.counts;
    state.redemptions = redemptions.redemptions;
    if (!state.codeRewardId && state.rewards.length) state.codeRewardId = state.rewards[0].id;
  };

  const uploadPartnerLogo = async (partnerId, file) => {
    if (!file) throw new Error('Välj en bild först.');
    if (file.size > 256 * 1024) throw new Error('Logotypen är större än 256 kB.');
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Filen kunde inte läsas.'));
      reader.readAsDataURL(file);
    });
    return ctx.api.post(`/api/admin/partners/${encodeURIComponent(partnerId)}/logo`, { dataUrl });
  };

  const partnerForm = () => {
    const editing = state.editingPartner;
    return `
      <section class="card" style="margin-bottom:18px">
        <h3>${editing ? 'Redigera företag' : 'Nytt företag'}</h3>
        <form id="partner-form" class="form-grid">
          <input type="hidden" name="id" value="${esc(editing?.id || '')}">
          <div class="field"><label for="p-name">Namn</label><input id="p-name" name="name" value="${esc(editing?.name || '')}" required maxlength="80"></div>
          <div class="field"><label for="p-sort">Sortering</label><input id="p-sort" name="sortOrder" type="number" value="${esc(editing?.sortOrder ?? 0)}"></div>
          <div class="field" style="grid-column:1/-1"><label for="p-description">Beskrivning</label><textarea id="p-description" name="description" required maxlength="600">${esc(editing?.description || '')}</textarea></div>
          <div class="field" style="grid-column:1/-1"><label for="p-offer">Specialerbjudande (valfritt)</label><textarea id="p-offer" name="offer" maxlength="400">${esc(editing?.offer || '')}</textarea></div>
          <div class="field"><label for="p-website">Webbplats (valfritt)</label><input id="p-website" name="website" value="${esc(editing?.website || '')}" placeholder="https://"></div>
          <div class="field"><label for="p-active">Status</label>
            <select id="p-active" name="active">
              <option value="true" ${editing?.active !== false ? 'selected' : ''}>Aktiv</option>
              <option value="false" ${editing?.active === false ? 'selected' : ''}>Inaktiv</option>
            </select>
          </div>
          ${editing ? '' : `<div class="field" style="grid-column:1/-1">
            <label for="partner-logo-file">Logotyp (valfritt)</label>
            <input id="partner-logo-file" name="logo" type="file" accept="image/*">
            <span class="muted tiny">PNG, JPEG, WebP eller GIF, högst 256 kB. Laddas upp direkt efter att företaget har skapats.</span>
          </div>`}
          <div class="row" style="grid-column:1/-1">
            <button class="btn btn-primary" type="submit">${editing ? 'Spara ändringar' : 'Skapa företag'}</button>
            ${editing ? '<button class="btn btn-ghost" type="button" id="cancel-partner">Avbryt</button>' : ''}
          </div>
        </form>
      </section>`;
  };

  const logoForm = () => {
    const editing = state.editingPartner;
    if (!editing) return '';
    return `
      <section class="card" style="margin-bottom:18px">
        <h3>Logotyp – ${esc(editing.name)}</h3>
        <div class="row" style="gap:16px;align-items:center;flex-wrap:wrap">
          ${editing.logoUrl
            ? `<img class="partner-logo" src="${esc(editing.logoUrl)}" alt="${esc(editing.name)}">`
            : '<div class="partner-logo partner-logo-fallback" aria-hidden="true">?</div>'}
          <div class="stack" style="gap:8px">
            <input id="logo-file" type="file" accept="image/*">
            <div class="row" style="gap:6px">
              <button class="btn btn-ghost btn-sm" type="button" id="logo-upload">Ladda upp logotyp</button>
              ${editing.logoUrl ? '<button class="btn btn-ghost btn-sm" type="button" id="logo-remove">Ta bort logotyp</button>' : ''}
            </div>
            <p class="muted tiny" style="margin:0">PNG, JPEG, WebP eller GIF, högst 256 kB. Filen sparas i den persistenta uploads-katalogen.</p>
          </div>
        </div>
      </section>`;
  };

  const partnersTab = () => `
    ${partnerForm()}
    ${logoForm()}
    <section class="card">
      <div class="between" style="margin-bottom:12px"><h3 style="margin:0">Alla företag</h3><span class="muted small">${state.partners.length} st</span></div>
      ${state.partners.length ? `<table class="table">
        <thead><tr><th>Företag</th><th>Belöningar</th><th>Koder</th><th>Status</th><th></th></tr></thead>
        <tbody>${state.partners.map((partner) => `<tr>
          <td>
            <div class="row" style="gap:10px;align-items:center">
              ${partner.logoUrl ? `<img class="partner-logo partner-logo-sm" src="${esc(partner.logoUrl)}" alt="">` : '<div class="partner-logo partner-logo-sm partner-logo-fallback" aria-hidden="true">•</div>'}
              <div><b>${esc(partner.name)}</b><div class="muted tiny">${esc(partner.offer || partner.description).slice(0, 80)}</div></div>
            </div>
          </td>
          <td>${partner.rewardCount}</td>
          <td class="small">${partner.codeCounts.available} lediga · ${partner.codeCounts.assigned} tilldelade · ${partner.codeCounts.redeemed} använda</td>
          <td><span class="badge ${partner.active ? 'green' : 'gray'}">${partner.active ? 'Aktiv' : 'Inaktiv'}</span></td>
          <td><div class="row" style="gap:6px">
            <button class="btn btn-ghost btn-sm" data-edit-partner="${esc(partner.id)}">Redigera</button>
            <button class="btn btn-ghost btn-sm" data-toggle-partner="${esc(partner.id)}" data-active="${partner.active}">${partner.active ? 'Stäng av' : 'Aktivera'}</button>
            <button class="btn btn-ghost btn-sm" data-delete-partner="${esc(partner.id)}">Ta bort</button>
          </div></td>
        </tr>`).join('')}</tbody>
      </table>` : '<p class="muted small">Inga företag ännu. Skapa det första ovan.</p>'}
    </section>`;

  const rewardsTab = () => {
    const editing = state.editingReward;
    return `
      <section class="card" style="margin-bottom:18px">
        <h3>${editing ? 'Redigera belöning' : 'Ny belöning'}</h3>
        ${state.partners.length ? `<form id="reward-form" class="form-grid">
          <input type="hidden" name="id" value="${esc(editing?.id || '')}">
          <div class="field"><label for="r-partner">Företag</label>
            <select id="r-partner" name="partnerId" ${editing ? 'disabled' : ''}>
              ${state.partners.map((partner) => `<option value="${esc(partner.id)}" ${editing?.partnerId === partner.id ? 'selected' : ''}>${esc(partner.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field"><label for="r-title">Namn</label><input id="r-title" name="title" value="${esc(editing?.title || '')}" required maxlength="100"></div>
          <div class="field"><label for="r-points">Poängkrav</label><input id="r-points" name="requiredPoints" type="number" min="1" max="1000000" value="${esc(editing?.requiredPoints ?? editing?.pointsCost ?? 1000)}" required></div>
          <div class="field"><label for="r-mode">Poäng vid upplåsning</label>
            <select id="r-mode" name="pointsMode">
              <option value="deduct" ${editing?.pointsMode !== 'none' ? 'selected' : ''}>Dra poängen</option>
              <option value="none" ${editing?.pointsMode === 'none' ? 'selected' : ''}>Behåll poängen (endast tröskel)</option>
            </select>
          </div>
          <div class="field" style="grid-column:1/-1"><label for="r-description">Beskrivning</label><textarea id="r-description" name="description" maxlength="600">${esc(editing?.description || '')}</textarea></div>
          <div class="field"><label for="r-active">Status</label>
            <select id="r-active" name="active">
              <option value="true" ${editing?.active !== false ? 'selected' : ''}>Aktiv</option>
              <option value="false" ${editing?.active === false ? 'selected' : ''}>Inaktiv</option>
            </select>
          </div>
          <div class="row" style="grid-column:1/-1">
            <button class="btn btn-primary" type="submit">${editing ? 'Spara ändringar' : 'Skapa belöning'}</button>
            ${editing ? '<button class="btn btn-ghost" type="button" id="cancel-reward">Avbryt</button>' : ''}
          </div>
        </form>` : '<p class="muted small">Skapa ett företag först.</p>'}
      </section>
      <section class="card">
        <div class="between" style="margin-bottom:12px"><h3 style="margin:0">Alla belöningar</h3><span class="muted small">${state.rewards.length} st</span></div>
        ${state.rewards.length ? `<table class="table">
          <thead><tr><th>Företag</th><th>Belöning</th><th>Poäng</th><th>Koder</th><th>Status</th><th></th></tr></thead>
          <tbody>${state.rewards.map((reward) => `<tr>
            <td><b>${esc(reward.partnerName)}</b></td>
            <td>${esc(reward.title)}<div class="muted tiny">${reward.pointsMode === 'none' ? 'Behåller poäng' : 'Drar poäng'}</div></td>
            <td>${reward.requiredPoints ?? reward.pointsCost}</td>
            <td class="small">${reward.codeCounts.available} lediga · ${reward.codeCounts.assigned} tilldelade</td>
            <td><span class="badge ${reward.active ? 'green' : 'gray'}">${reward.active ? 'Aktiv' : 'Inaktiv'}</span></td>
            <td><div class="row" style="gap:6px">
              <button class="btn btn-ghost btn-sm" data-edit-reward="${esc(reward.id)}">Redigera</button>
              <button class="btn btn-ghost btn-sm" data-toggle-reward="${esc(reward.id)}" data-active="${reward.active}">${reward.active ? 'Stäng av' : 'Aktivera'}</button>
              <button class="btn btn-ghost btn-sm" data-codes-reward="${esc(reward.id)}">Koder</button>
              <button class="btn btn-ghost btn-sm" data-delete-reward="${esc(reward.id)}">Ta bort</button>
            </div></td>
          </tr>`).join('')}</tbody>
        </table>` : '<p class="muted small">Inga belöningar ännu.</p>'}
      </section>`;
  };

  const codesTab = () => {
    const filtered = state.codes.filter((code) => (!state.codeRewardId || code.rewardId === state.codeRewardId)
      && (!state.codeStatus || code.status === state.codeStatus));
    return `
      <section class="card" style="margin-bottom:18px">
        <h3>Lägg till koder</h3>
        ${state.rewards.length ? `<div class="form-grid">
          <div class="field"><label for="c-reward">Belöning</label>
            <select id="c-reward">
              ${state.rewards.map((reward) => `<option value="${esc(reward.id)}" ${state.codeRewardId === reward.id ? 'selected' : ''}>${esc(reward.partnerName)} · ${esc(reward.title)} (${reward.requiredPoints ?? reward.pointsCost} p)</option>`).join('')}
            </select>
          </div>
          <div class="field"><label for="c-file">CSV-fil</label><input id="c-file" type="file" accept=".csv,text/csv,text/plain"></div>
          <div class="field" style="grid-column:1/-1"><label for="c-text">Koder (en per rad)</label><textarea id="c-text" rows="5" placeholder="KOD-1001&#10;KOD-1002"></textarea></div>
          <div class="row" style="grid-column:1/-1">
            <button class="btn btn-primary" type="button" id="c-add">Lägg till koder</button>
            <span class="muted tiny" id="c-csv-note"></span>
          </div>
        </div>` : '<p class="muted small">Skapa en belöning först.</p>'}
      </section>
      <section class="card">
        <div class="between" style="margin-bottom:12px;gap:10px;flex-wrap:wrap">
          <h3 style="margin:0">Kodpool</h3>
          <div class="row" style="gap:8px">
            <select id="c-filter-status" style="width:auto" aria-label="Filtrera status">
              <option value="">Alla statusar</option>
              ${Object.entries(CODE_STATUS).map(([value, meta]) => `<option value="${value}" ${state.codeStatus === value ? 'selected' : ''}>${meta.label}</option>`).join('')}
            </select>
            <span class="muted small">${state.codeCounts.available ?? 0} lediga · ${state.codeCounts.assigned ?? 0} tilldelade · ${state.codeCounts.redeemed ?? 0} använda · ${state.codeCounts.disabled ?? 0} avstängda</span>
          </div>
        </div>
        ${filtered.length ? `<table class="table">
          <thead><tr><th>Kod</th><th>Belöning</th><th>Status</th><th>Tilldelad</th><th></th></tr></thead>
          <tbody>${filtered.slice(0, 300).map((code) => `<tr>
            <td><b>${esc(code.code)}</b></td>
            <td class="small">${esc(code.partnerName)} · ${esc(code.rewardTitle)}</td>
            <td><span class="badge ${CODE_STATUS[code.status]?.badge ?? 'gray'}">${CODE_STATUS[code.status]?.label ?? esc(code.status)}</span></td>
            <td class="small">${code.assignedTo ? esc(code.assignedTo) : '–'}${code.assignedAt ? `<div class="muted tiny">${fmtDate(code.assignedAt)}</div>` : ''}</td>
            <td><div class="row" style="gap:6px">
              ${code.status === 'available' ? `<button class="btn btn-ghost btn-sm" data-code-status="${esc(code.id)}" data-status="disabled">Stäng av</button>` : ''}
              ${code.status === 'disabled' ? `<button class="btn btn-ghost btn-sm" data-code-status="${esc(code.id)}" data-status="available">Aktivera</button>` : ''}
              ${code.status === 'assigned' ? `<button class="btn btn-ghost btn-sm" data-code-status="${esc(code.id)}" data-status="redeemed">Markera använd</button>` : ''}
            </div></td>
          </tr>`).join('')}</tbody>
        </table>${filtered.length > 300 ? '<p class="muted tiny">Visar de 300 senaste. Filtrera för att se fler.</p>' : ''}` : '<p class="muted small">Inga koder med det här filtret.</p>'}
      </section>`;
  };

  const historyTab = () => `
    <section class="card">
      <div class="between" style="margin-bottom:12px"><h3 style="margin:0">Inlösenhistorik</h3><span class="muted small">${state.redemptions.length} senaste</span></div>
      ${state.redemptions.length ? `<table class="table">
        <thead><tr><th>Elev</th><th>Belöning</th><th>Kod</th><th>Poäng</th><th>Datum</th></tr></thead>
        <tbody>${state.redemptions.map((row) => `<tr>
          <td><b>${esc(row.userName || 'Elev')}</b><div class="muted tiny">${esc(row.userEmail || '')}</div></td>
          <td class="small">${esc(row.partnerName)} · ${esc(row.rewardTitle)}</td>
          <td><span class="code-box" style="display:inline-block;padding:4px 8px">${esc(row.code)}</span><div class="muted tiny">${esc(row.codeStatus || '')}</div></td>
          <td>${row.pointsSpent || 0}</td>
          <td class="small">${fmtDate(row.createdAt)}</td>
        </tr>`).join('')}</tbody>
      </table>` : '<p class="muted small">Inga belöningar har lösts in ännu.</p>'}
    </section>`;

  const render = () => {
    el.innerHTML = `
      <div class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Administration</p>
            <h1>Partner & belöningar</h1>
            <p class="muted">Hantera företag, belöningar, kodpooler och inlösen. Endast administratörer har åtkomst.</p>
          </div>
          <div class="row" style="gap:8px">
            <div class="card" style="padding:10px 16px;text-align:center"><div class="muted tiny">Företag</div><b>${state.stats?.partners ?? 0}</b></div>
            <div class="card" style="padding:10px 16px;text-align:center"><div class="muted tiny">Lediga koder</div><b>${state.stats?.availableCodes ?? 0}</b></div>
            <div class="card" style="padding:10px 16px;text-align:center"><div class="muted tiny">Inlösta</div><b>${state.stats?.redemptions ?? 0}</b></div>
          </div>
        </header>
        <div class="segmented" style="margin-bottom:16px">
          ${TABS.map(([value, label]) => `<button type="button" data-tab="${value}" class="${state.tab === value ? 'active' : ''}">${label}</button>`).join('')}
        </div>
        <div id="tab-body">
          ${state.tab === 'partners' ? partnersTab()
            : state.tab === 'rewards' ? rewardsTab()
              : state.tab === 'codes' ? codesTab()
                : historyTab()}
        </div>
      </div>`;
    bind();
  };

  const refresh = async () => {
    try {
      await load();
      render();
    } catch (error) {
      toast(error.message, 'error');
    }
  };

  const bind = () => {
    el.querySelectorAll('[data-tab]').forEach((button) => {
      button.addEventListener('click', () => {
        state.tab = button.dataset.tab;
        state.editingPartner = null;
        state.editingReward = null;
        render();
      });
    });

    el.querySelector('#partner-form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.target;
      const payload = {
        name: form.name.value.trim(),
        description: form.description.value.trim(),
        offer: form.offer.value.trim(),
        website: form.website.value.trim() || null,
        sortOrder: Number(form.sortOrder.value) || 0,
        active: form.active.value === 'true',
      };
      try {
        const logoFile = form.querySelector('#partner-logo-file')?.files?.[0] ?? null;
        const result = state.editingPartner
          ? await ctx.api.put(`/api/admin/partners/${encodeURIComponent(state.editingPartner.id)}`, payload)
          : await ctx.api.post('/api/admin/partners', payload);
        const partnerId = result?.partner?.id ?? state.editingPartner?.id;
        let logoError = null;
        if (logoFile && partnerId) {
          try { await uploadPartnerLogo(partnerId, logoFile); } catch (error) { logoError = error; }
        }
        if (logoError) toast(`Företaget sparades, men logotypen kunde inte laddas upp: ${logoError.message}`, 'error');
        else toast(state.editingPartner ? 'Företaget är uppdaterat.' : 'Företaget är skapat.', 'success');
        state.editingPartner = null;
        await refresh();
      } catch (error) { toast(error.message, 'error'); }
    });

    el.querySelector('#cancel-partner')?.addEventListener('click', () => { state.editingPartner = null; render(); });

    el.querySelectorAll('[data-edit-partner]').forEach((button) => {
      button.addEventListener('click', () => {
        state.editingPartner = state.partners.find((p) => p.id === button.dataset.editPartner) || null;
        render();
      });
    });

    el.querySelectorAll('[data-toggle-partner]').forEach((button) => {
      button.addEventListener('click', async () => {
        const partner = state.partners.find((p) => p.id === button.dataset.togglePartner);
        try {
          await ctx.api.put(`/api/admin/partners/${encodeURIComponent(partner.id)}`, { active: !partner.active });
          toast('Status uppdaterad.', 'success');
          await refresh();
        } catch (error) { toast(error.message, 'error'); }
      });
    });

    el.querySelectorAll('[data-delete-partner]').forEach((button) => {
      button.addEventListener('click', async () => {
        if (!confirm('Ta bort företaget? Belöningar och oanvända koder tas bort. Historik skyddar företag med inlösta belöningar.')) return;
        try {
          await ctx.api.del(`/api/admin/partners/${encodeURIComponent(button.dataset.deletePartner)}`);
          toast('Företaget är borttaget.', 'success');
          await refresh();
        } catch (error) { toast(error.message, 'error'); }
      });
    });

    el.querySelector('#logo-upload')?.addEventListener('click', async () => {
      const file = el.querySelector('#logo-file')?.files?.[0];
      try {
        await uploadPartnerLogo(state.editingPartner.id, file);
        toast('Logotypen är uppladdad.', 'success');
        await refresh();
      } catch (error) { toast(error.message, 'error'); }
    });

    el.querySelector('#logo-remove')?.addEventListener('click', async () => {
      try {
        await ctx.api.del(`/api/admin/partners/${encodeURIComponent(state.editingPartner.id)}/logo`);
        toast('Logotypen är borttagen.', 'success');
        await refresh();
      } catch (error) { toast(error.message, 'error'); }
    });

    el.querySelector('#reward-form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.target;
      const payload = {
        title: form.title.value.trim(),
        description: form.description.value.trim(),
        requiredPoints: Number(form.requiredPoints.value),
        pointsMode: form.pointsMode.value,
        active: form.active.value === 'true',
      };
      try {
        if (state.editingReward) {
          await ctx.api.put(`/api/admin/marketplace/rewards/${encodeURIComponent(state.editingReward.id)}`, payload);
        } else {
          await ctx.api.post('/api/admin/marketplace/rewards', { ...payload, partnerId: form.partnerId.value });
        }
        toast(state.editingReward ? 'Belöningen är uppdaterad.' : 'Belöningen är skapad.', 'success');
        state.editingReward = null;
        await refresh();
      } catch (error) { toast(error.message, 'error'); }
    });

    el.querySelector('#cancel-reward')?.addEventListener('click', () => { state.editingReward = null; render(); });

    el.querySelectorAll('[data-edit-reward]').forEach((button) => {
      button.addEventListener('click', () => {
        state.editingReward = state.rewards.find((r) => r.id === button.dataset.editReward) || null;
        render();
      });
    });

    el.querySelectorAll('[data-toggle-reward]').forEach((button) => {
      button.addEventListener('click', async () => {
        const reward = state.rewards.find((r) => r.id === button.dataset.toggleReward);
        try {
          await ctx.api.put(`/api/admin/marketplace/rewards/${encodeURIComponent(reward.id)}`, { active: !reward.active });
          toast('Status uppdaterad.', 'success');
          await refresh();
        } catch (error) { toast(error.message, 'error'); }
      });
    });

    el.querySelectorAll('[data-delete-reward]').forEach((button) => {
      button.addEventListener('click', async () => {
        if (!confirm('Ta bort belöningen och dess oanvända koder?')) return;
        try {
          await ctx.api.del(`/api/admin/marketplace/rewards/${encodeURIComponent(button.dataset.deleteReward)}`);
          toast('Belöningen är borttagen.', 'success');
          await refresh();
        } catch (error) { toast(error.message, 'error'); }
      });
    });

    el.querySelectorAll('[data-codes-reward]').forEach((button) => {
      button.addEventListener('click', () => {
        state.codeRewardId = button.dataset.codesReward;
        state.tab = 'codes';
        render();
      });
    });

    el.querySelector('#c-reward')?.addEventListener('change', (event) => {
      state.codeRewardId = event.target.value;
      render();
    });
    el.querySelector('#c-filter-status')?.addEventListener('change', (event) => {
      state.codeStatus = event.target.value;
      render();
    });
    el.querySelector('#c-file')?.addEventListener('change', async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (file.size > 1024 * 1024) { toast('CSV-filen är större än 1 MB.', 'error'); return; }
      try {
        state.csv = await file.text();
        const note = el.querySelector('#c-csv-note');
        if (note) note.textContent = `${file.name} inläst – klicka på Lägg till koder.`;
      } catch { toast('Filen kunde inte läsas.', 'error'); }
    });

    el.querySelector('#c-add')?.addEventListener('click', async () => {
      const rewardId = el.querySelector('#c-reward')?.value;
      const codes = String(el.querySelector('#c-text')?.value || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (!rewardId) { toast('Välj en belöning.', 'error'); return; }
      if (!codes.length && !state.csv) { toast('Ange minst en kod eller välj en CSV-fil.', 'error'); return; }
      try {
        const result = await ctx.api.post('/api/admin/marketplace/codes', { rewardId, codes, csv: state.csv });
        toast(`${result.added} koder tillagda${result.skipped ? `, ${result.skipped} dubbletter hoppades över` : ''}.`, 'success');
        state.csv = '';
        await refresh();
      } catch (error) { toast(error.message, 'error'); }
    });

    el.querySelectorAll('[data-code-status]').forEach((button) => {
      button.addEventListener('click', async () => {
        try {
          await ctx.api.post(`/api/admin/marketplace/codes/${encodeURIComponent(button.dataset.codeStatus)}/status`, { status: button.dataset.status });
          toast('Koden är uppdaterad.', 'success');
          await refresh();
        } catch (error) { toast(error.message, 'error'); }
      });
    });
  };

  try {
    await load();
  } catch (error) {
    el.innerHTML = `<div class="empty"><h3>Kunde inte läsa partnerdata</h3><p>${esc(error.message)}</p></div>`;
    return el;
  }
  render();
  return el;
}
