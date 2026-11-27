// Administratörssida för att hantera erbjudanden.
import { esc, toast } from '../ui.js';

export async function adminView(ctx) {
  if (ctx.state.user?.role !== 'admin') {
    const denied = document.createElement('div');
    denied.innerHTML = '<div class="empty"><h3>Åtkomst nekad</h3><p>Bara administratörer kan öppna den här sidan.</p></div>';
    return denied;
  }

  const data = await ctx.api.get('/api/admin/offers');
  const el = document.createElement('div');
  let editing = null;

  const render = () => {
    el.innerHTML = `
      <div class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Administration</p>
            <h1>Erbjudanden</h1>
            <p class="muted">Skapa, ändra, aktivera och ta bort erbjudanden. Endast administratörer har åtkomst.</p>
          </div>
          <button class="btn btn-ghost" id="new-offer">Nytt erbjudande</button>
        </header>

        <section class="card" style="margin-bottom:18px" id="offer-form-wrap">
          <h3 id="form-title">${editing ? 'Redigera erbjudande' : 'Nytt erbjudande'}</h3>
          <form id="offer-form" class="form-grid">
            <input type="hidden" name="id" value="${editing?.id || ''}">
            <div class="field"><label for="company">Företag</label><input id="company" name="company" value="${esc(editing?.company || '')}" required></div>
            <div class="field"><label for="title">Titel</label><input id="title" name="title" value="${esc(editing?.title || '')}" required></div>
            <div class="field"><label for="discount">Rabatt</label><input id="discount" name="discount" placeholder="10 %" value="${esc(editing?.discount || '')}" required></div>
            <div class="field"><label for="pointsCost">Poängkrav</label><input id="pointsCost" name="pointsCost" type="number" min="0" value="${editing?.pointsCost ?? 1000}" required></div>
            <div class="field" style="grid-column:1/-1"><label for="description">Beskrivning</label><textarea id="description" name="description" required>${esc(editing?.description || '')}</textarea></div>
            <div class="field" style="grid-column:1/-1"><label for="terms">Villkor</label><textarea id="terms" name="terms" required>${esc(editing?.terms || '')}</textarea></div>
            <div class="field"><label for="validUntil">Giltig till (valfritt)</label><input id="validUntil" name="validUntil" type="date" value="${esc(editing?.validUntil || '')}"></div>
            <div class="field"><label for="active">Status</label>
              <select id="active" name="active">
                <option value="true" ${editing?.active !== false ? 'selected' : ''}>Aktiv</option>
                <option value="false" ${editing?.active === false ? 'selected' : ''}>Inaktiv</option>
              </select>
            </div>
            <div class="field" style="grid-column:1/-1">
              <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="isExample" ${editing?.isExample !== false ? 'checked' : ''} style="width:auto"> Markera som exempel (ej riktigt avtal)</label>
            </div>
            <div class="row" style="grid-column:1/-1">
              <button class="btn btn-primary" type="submit">${editing ? 'Spara ändringar' : 'Skapa erbjudande'}</button>
              ${editing ? '<button class="btn btn-ghost" type="button" id="cancel-edit">Avbryt</button>' : ''}
            </div>
          </form>
        </section>

        <section class="card">
          <div class="between" style="margin-bottom:12px"><h3 style="margin:0">Alla erbjudanden</h3><span class="muted small">${data.offers.length} st</span></div>
          ${data.offers.length ? `<table class="table">
            <thead><tr><th>Företag</th><th>Erbjudande</th><th>Poäng</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${data.offers.map((o) => `<tr>
                <td><b>${esc(o.company)}</b>${o.isExample ? '<div class="muted tiny">Exempel</div>' : ''}</td>
                <td>${esc(o.title)}<div class="muted tiny">${esc(o.discount)}</div></td>
                <td>${o.pointsCost}</td>
                <td><span class="badge ${o.active ? 'green' : 'gray'}">${o.active ? 'Aktiv' : 'Inaktiv'}</span></td>
                <td>
                  <div class="row" style="gap:6px">
                    <button class="btn btn-ghost btn-sm" data-edit="${o.id}">Redigera</button>
                    <button class="btn btn-ghost btn-sm" data-toggle="${o.id}" data-active="${o.active}">${o.active ? 'Stäng av' : 'Aktivera'}</button>
                    <button class="btn btn-ghost btn-sm" data-delete="${o.id}">Ta bort</button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>` : '<p class="muted small">Inga erbjudanden ännu.</p>'}
        </section>
      </div>`;

    el.querySelector('#form-title')?.scrollIntoView?.({ block: 'nearest' });
    bind();
  };

  const bind = () => {
    el.querySelector('#new-offer')?.addEventListener('click', () => { editing = null; render(); });

    el.querySelector('#offer-form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.target;
      const payload = {
        company: form.company.value.trim(),
        title: form.title.value.trim(),
        description: form.description.value.trim(),
        terms: form.terms.value.trim(),
        discount: form.discount.value.trim(),
        pointsCost: Number(form.pointsCost.value),
        validUntil: form.validUntil.value || null,
        active: form.active.value === 'true',
        isExample: form.isExample.checked,
      };
      try {
        if (editing) await ctx.api.put(`/api/admin/offers/${editing.id}`, payload);
        else await ctx.api.post('/api/admin/offers', payload);
        toast(editing ? 'Erbjudandet är uppdaterat.' : 'Erbjudandet är skapat.', 'success');
        editing = null;
        await refresh();
      } catch (error) {
        toast(error.message, 'error');
      }
    });

    el.querySelector('#cancel-edit')?.addEventListener('click', () => { editing = null; render(); });

    el.querySelectorAll('[data-edit]').forEach((button) => {
      button.addEventListener('click', () => {
        editing = data.offers.find((o) => o.id === button.dataset.edit);
        render();
      });
    });

    el.querySelectorAll('[data-toggle]').forEach((button) => {
      button.addEventListener('click', async () => {
        const offer = data.offers.find((o) => o.id === button.dataset.toggle);
        try {
          await ctx.api.put(`/api/admin/offers/${offer.id}`, { active: !offer.active });
          toast('Status uppdaterad.', 'success');
          await refresh();
        } catch (error) {
          toast(error.message, 'error');
        }
      });
    });

    el.querySelectorAll('[data-delete]').forEach((button) => {
      button.addEventListener('click', async () => {
        if (!confirm('Ta bort erbjudandet?')) return;
        try {
          await ctx.api.del(`/api/admin/offers/${button.dataset.delete}`);
          toast('Erbjudandet är borttaget.', 'success');
          await refresh();
        } catch (error) {
          toast(error.message, 'error');
        }
      });
    });
  };

  const refresh = async () => {
    const fresh = await ctx.api.get('/api/admin/offers');
    data.offers = fresh.offers;
    render();
  };

  render();
  return el;
}
