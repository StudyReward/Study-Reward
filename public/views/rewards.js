// Belöningar: nivåer, erbjudanden, inlösen och tidigare koder.
import { esc, fmtDate, fmtPoints, toast } from '../ui.js';

export async function rewardsView(ctx) {
  const data = await ctx.api.get('/api/rewards');
  ctx.setBalance(data.balance);

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Belöningar</p>
          <h1>Dina poäng blir belöningar</h1>
          <p class="muted">Lös in poäng mot rabatter och erbjudanden. Varje inlösen ger en unik kod.</p>
        </div>
        <div class="card" style="padding:14px 20px;text-align:right">
          <div class="muted tiny">Saldo</div>
          <div style="font-size:28px;font-weight:800;color:var(--berry)" data-balance>${fmtPoints(data.balance)}</div>
        </div>
      </header>

      <div class="banner" style="margin-bottom:18px">
        <div><b>Erbjudandena är exempel.</b>De visas som en del av planen för Study Reward och gäller inte som riktiga rabatter förrän avtal är tecknade med respektive företag.</div>
      </div>

      <section class="card" style="margin-bottom:18px">
        <h3>Nivåer</h3>
        <div class="grid three">
          ${data.levels.map((level) => `
            <div class="card" style="box-shadow:none;background:${level.reached ? '#FFF3F6' : '#fff'}">
              <div class="between">
                <b>Nivå ${level.level}</b>
                <span class="badge ${level.reached ? 'green' : 'gray'}">${level.reached ? 'Uppnådd' : `${fmtPoints(level.pointsToGo)} kvar`}</span>
              </div>
              <div style="font-size:22px;font-weight:800;margin:8px 0 2px;color:var(--berry)">${fmtPoints(level.points)} p</div>
              <div class="muted small">${esc(level.reward)}</div>
            </div>`).join('')}
        </div>
      </section>

      <section style="margin-bottom:22px">
        <div class="between" style="margin-bottom:12px">
          <h2 style="margin:0">Tillgängliga erbjudanden</h2>
          <span class="muted small">${data.offers.length} erbjudanden</span>
        </div>
        <div class="grid offers">
          ${data.offers.map((offer) => `
            <div class="card offer-card">
              <div class="between">
                <span class="company">${esc(offer.company)}</span>
                <span class="badge ${offer.pointsCost <= data.balance ? 'green' : 'gray'}">${fmtPoints(offer.pointsCost)} p</span>
              </div>
              <div class="discount">${esc(offer.discount)}</div>
              <div class="small">${esc(offer.title)}</div>
              <div class="muted tiny">${esc(offer.description)}</div>
              <div class="muted tiny" style="border-top:1px solid var(--line);padding-top:8px">${esc(offer.terms)}${offer.validUntil ? ` · Giltig till ${esc(offer.validUntil)}` : ''}</div>
              <button class="btn ${offer.pointsCost <= data.balance ? 'btn-primary' : 'btn-ghost'} btn-block" data-redeem="${offer.id}" ${offer.pointsCost <= data.balance ? '' : 'disabled'}>
                ${offer.pointsCost <= data.balance ? 'Lös in' : `${fmtPoints(offer.pointsCost - data.balance)} poäng kvar`}
              </button>
            </div>`).join('')}
        </div>
      </section>

      <section class="card">
        <div class="between" style="margin-bottom:12px">
          <h3 style="margin:0">Inlösta belöningar</h3>
          <span class="muted small">${data.redemptions.length} totalt</span>
        </div>
        ${data.redemptions.length ? `<div class="stack">
          ${data.redemptions.map((r) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:14px">
              <div>
                <b>${esc(r.company)} · ${esc(r.title)}</b>
                <div class="muted small">${fmtDate(r.createdAt)} · ${fmtPoints(r.pointsSpent)} poäng</div>
              </div>
              <div class="code-box" style="min-width:180px">${esc(r.code)}</div>
            </div>`).join('')}
        </div>` : '<p class="muted small">Du har inte löst in någon belöning ännu.</p>'}
      </section>
    </div>`;

  el.querySelectorAll('[data-redeem]').forEach((button) => {
    button.addEventListener('click', async () => {
      if (!confirm('Vill du lösa in den här belöningen? Poängen dras direkt från ditt saldo.')) return;
      button.disabled = true;
      try {
        const result = await ctx.api.post('/api/rewards/redeem', { offerId: button.dataset.redeem });
        ctx.setBalance(result.balance);
        toast(`Inlöst! Din kod: ${result.redemption.code}`, 'success');
        ctx.go('/beloningar');
      } catch (error) {
        button.disabled = false;
        toast(error.message, 'error');
      }
    });
  });

  return el;
}
