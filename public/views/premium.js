// Premium: priser, köp, aktiveringskod och hela frågebanken för premiumkonton.
import { esc, fmtPoints, toast } from '../ui.js';
import { iconFor } from '../icons.js';

const kr = (value) => new Intl.NumberFormat('sv-SE', { style: 'currency', currency: 'SEK', maximumFractionDigits: 2 }).format(Number(value) || 0);
const kr0 = (value) => new Intl.NumberFormat('sv-SE', { style: 'currency', currency: 'SEK', maximumFractionDigits: 0 }).format(Number(value) || 0);

export async function premiumView(ctx, query) {
  const [planData, subData, profileData, overview] = await Promise.all([
    ctx.api.get('/api/plans'),
    ctx.api.get('/api/subscription'),
    ctx.api.get('/api/profile'),
    ctx.api.get('/api/premium/overview').catch(() => null),
  ]);
  const premium = subData.subscription.premium;
  const el = document.createElement('div');
  const checkout = query.get('checkout');

  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Premium</p>
          <h1>${premium ? 'Ditt Premium' : 'Mer träning, prov och personlig hjälp'}</h1>
          <p class="muted">Gratisversionen ger dig all teori, alla ämnen och 30 frågor efter varje avsnitt. Premium lägger till hela frågebanken, prov, studieplaner och obegränsad AI.</p>
        </div>
        ${premium ? '<span class="badge green" style="font-size:13px;padding:7px 13px">Premium aktivt</span>' : '<span class="badge">Free</span>'}
      </header>

      ${checkout === 'cancelled' ? '<div class="banner info" style="margin-bottom:16px"><div>Köpet avbröts. Inget har dragits och du är kvar på Free.</div></div>' : ''}
      <div id="order-panel"></div>

      ${premium ? premiumStatus(subData.subscription) : pricing(planData)}

      ${ordersSection(subData)}

      <section class="card" style="margin-top:20px">
        <h2>Free och Premium</h2>
        <div class="compare">
          <div>
            <h3>Free</h3>
            <ul class="check-list">
              <li>Alla ämnen och kunskapsområden</li>
              <li>All teori och alla lektioner</li>
              <li>30 frågor efter varje teoriavsnitt med förklaringar</li>
              <li>Poäng för rätta svar (1–3 per fråga)</li>
              <li>10 AI-meddelanden per dag</li>
              <li>Föräldrafunktionen för årskurs 1–6</li>
            </ul>
          </div>
          <div class="premium-col">
            <h3>Premium</h3>
            <ul class="check-list">
              <li>Allt som ingår i Free</li>
              <li>Hela frågebanken per ämne med alla svårighetsgrader</li>
              <li>Separat Quiz-del: välj ämne, område, årskurs, svårighetsgrad och 10–100 frågor</li>
              <li>Övningsprov med tidsgräns, resultat per område och feedback</li>
              <li>AI-genererade personliga studieplaner</li>
              <li>Obegränsad AI-chatt med rimlig användningsgräns</li>
              <li>Utvecklingssida med styrkor, svagheter och rekommendationer</li>
            </ul>
          </div>
        </div>
      </section>

      ${overview ? bankTotals(overview) : ''}

      ${premium ? bankSection(profileData) : `
      <section class="card" style="margin-top:20px" id="code-card">
        <h2>Aktiveringskod</h2>
        <p class="muted small">Har du fått en kod? Ange den här så aktiveras perioden direkt på kontot.</p>
        <form class="row" id="code-form" style="align-items:flex-end">
          <label class="field" style="flex:1;margin:0"><span>Kod</span><input type="text" id="code-input" placeholder="SRP-XXXX-XXXX" autocomplete="off"></label>
          <button class="btn btn-secondary" type="submit">Aktivera</button>
        </form>
      </section>`}

      ${ctx.state.user?.isAdmin === true ? adminCodes() : ''}
      ${ctx.state.user?.isAdmin === true ? '<section class="card" style="margin-top:20px" id="admin-orders"><p class="muted small">Laddar ordrar …</p></section>' : ''}
    </div>`;

  if (checkout === 'success' && query.get('session_id')) {
    try {
      const result = await ctx.api.post('/api/subscription/confirm', { sessionId: query.get('session_id') });
      toast(result.paid ? 'Betalningen är klar – Premium är aktiverat.' : 'Betalningen är inte genomförd ännu.', result.paid ? 'success' : 'error');
      if (result.paid) await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  }

  el.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', async () => {
      button.disabled = true;
      try {
        const result = await ctx.api.post('/api/subscription/checkout', {
          planId: button.dataset.plan,
          method: button.dataset.method || 'invoice',
        });
        if (result.url) {
          window.location.href = result.url;
          return;
        }
        if (result.order) {
          const panel = el.querySelector('#order-panel');
          panel.innerHTML = orderPanel(result.order, result.invoice);
          panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
          toast('Order skapad. Betala med referensen nedan.', 'success');
        }
      } catch (error) {
        toast(error.message, 'error');
      } finally {
        button.disabled = false;
      }
    });
  });

  el.querySelectorAll('[data-cancel-order]').forEach((button) => {
    button.addEventListener('click', async () => {
      if (!window.confirm('Avbryt ordern? Då kan den inte betalas längre.')) return;
      try {
        await ctx.api.post(`/api/subscription/orders/${button.dataset.cancelOrder}/cancel`);
        toast('Ordern är avbruten.', 'success');
        ctx.go('/premium');
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });

  const codeForm = el.querySelector('#code-form');
  codeForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      await ctx.api.post('/api/subscription/redeem', { code: el.querySelector('#code-input').value });
      toast('Koden är inlöst – Premium är aktiverat.', 'success');
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  });

  el.querySelector('#admin-codes')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const result = await ctx.api.post('/api/admin/premium-codes', {
        planId: el.querySelector('#code-plan').value,
        count: Number(el.querySelector('#code-count').value) || 1,
        note: el.querySelector('#code-note').value,
      });
      el.querySelector('#new-codes').innerHTML = result.codes.map((code) => `<div class="code-box">${esc(code)}</div>`).join('');
      toast(`${result.codes.length} kod(er) skapade.`, 'success');
      await loadAdminCodes(el, ctx, { page: 1 });
    } catch (error) {
      toast(error.message, 'error');
    }
  });

  if (premium) bindBank(el, ctx, profileData);
  if (ctx.state.user?.isAdmin === true) bindAdminCodeFilters(el, ctx);
  if (ctx.state.user?.isAdmin === true) loadAdminOrders(el, ctx);
  return el;
}

function ordersSection(data) {
  const labels = { pending: 'Väntar på betalning', paid: 'Betald', cancelled: 'Avbruten', expired: 'Utgången' };
  return `
    <section class="card" style="margin-top:20px">
      <div class="between" style="margin-bottom:8px">
        <h2 style="margin:0">Mina ordrar</h2>
        <span class="badge gray">${data.orders.length}</span>
      </div>
      ${data.orders.length ? `<div class="stack">
        ${data.orders.map((order) => `
          <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px">
            <div>
              <b>${esc(order.planLabel)} · ${kr0(order.amountKr)}</b>
              <div class="muted tiny">${new Date(order.createdAt).toLocaleDateString('sv-SE')} · ${order.method === 'invoice' ? 'Faktura' : 'Kort'} · referens ${esc(order.reference)}</div>
            </div>
            <div class="row" style="gap:6px">
              <span class="badge ${order.status === 'paid' ? 'green' : order.status === 'pending' ? 'gold' : 'gray'}">${labels[order.status] || order.status}</span>
              ${order.status === 'pending' ? `<button class="btn btn-ghost btn-sm" data-cancel-order="${esc(order.id)}">Avbryt</button>` : ''}
            </div>
          </div>`).join('')}
      </div>` : '<p class="muted small" style="margin:0">Inga ordrar ännu.</p>'}
    </section>`;
}

function orderPanel(order, invoice) {
  const details = [
    invoice?.bankgiro ? `Bankgiro: <b>${esc(invoice.bankgiro)}</b>` : '',
    invoice?.swish ? `Swish: <b>${esc(invoice.swish)}</b>` : '',
    invoice?.email ? `Frågor: <b>${esc(invoice.email)}</b>` : '',
  ].filter(Boolean).join(' · ');
  return `
    <div class="card" style="margin-bottom:20px;border-color:var(--pink);background:#FFF8FA">
      <p class="eyebrow">Order skapad</p>
      <h2 style="margin:0">${esc(order.planLabel)} – ${kr0(order.amountKr)}</h2>
      <p class="muted small" style="margin:6px 0 12px">Betalning: ${order.method === 'invoice' ? 'faktura' : 'kort'} · referens <b>${esc(order.reference)}</b>. Ordern gäller i sju dagar.</p>
      ${order.method === 'invoice' ? `
        <div class="code-box" style="margin-bottom:12px">${esc(order.reference)}</div>
        <p class="small" style="margin:0">Ange referensen som betalningsmeddelande. ${details || 'Skolan skickar betalningsuppgifter till din e-post.'}</p>
        <p class="muted small" style="margin:8px 0 0">Premium aktiveras när betalningen har registrerats av en administratör – normalt inom en skoldag. Du kan följa status under <b>Mina ordrar</b>.</p>`
      : '<p class="muted small">Slutför betalningen i det öppna fönstret. Premium aktiveras automatiskt när betalningen är bekräftad.</p>'}
    </div>`;
}

async function loadAdminOrders(el, ctx) {
  const panel = el.querySelector('#admin-orders');
  if (!panel) return;
  try {
    const data = await ctx.api.get('/api/admin/orders');
    const pending = data.orders.filter((order) => order.status === 'pending');
    panel.innerHTML = `
      <div class="between" style="margin-bottom:8px">
        <div><p class="eyebrow">Administration</p><h2 style="margin:0">Ordrar</h2></div>
        <span class="badge ${pending.length ? 'gold' : 'gray'}">${pending.length} obetalda</span>
      </div>
      <p class="muted small">Markera en faktura som betald när pengarna har kommit in. Premium aktiveras då direkt på elevens konto. Kortbetalningar hanteras automatiskt av Stripe.</p>
      ${data.orders.length ? `<div class="stack">
        ${data.orders.map((order) => `
          <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px">
            <div>
              <b>${esc(order.email || order.userId)} · ${esc(order.planLabel)} · ${kr0(order.amountKr)}</b>
              <div class="muted tiny">${order.method === 'invoice' ? 'Faktura' : 'Kort'} · referens ${esc(order.reference)} · ${new Date(order.createdAt).toLocaleString('sv-SE')}</div>
            </div>
            <div class="row" style="gap:6px">
              <span class="badge ${order.status === 'paid' ? 'green' : order.status === 'pending' ? 'gold' : 'gray'}">${order.status === 'paid' ? 'Betald' : order.status === 'pending' ? 'Väntar' : 'Avbruten'}</span>
              ${order.status === 'pending' ? `<button class="btn btn-primary btn-sm" data-order-paid="${esc(order.id)}">Markera betald</button>
              <button class="btn btn-ghost btn-sm" data-order-cancel="${esc(order.id)}">Avbryt</button>` : ''}
            </div>
          </div>`).join('')}
      </div>` : '<p class="muted small">Inga ordrar ännu.</p>'}`;

    panel.querySelectorAll('[data-order-paid]').forEach((button) => {
      button.addEventListener('click', async () => {
        if (!window.confirm('Har betalningen kommit in? Premium aktiveras direkt.')) return;
        button.disabled = true;
        try {
          await ctx.api.post(`/api/admin/orders/${button.dataset.orderPaid}/paid`, { note: 'Betalning bekräftad i adminpanelen' });
          toast('Ordern är markerad som betald och Premium är aktiverat.', 'success');
          ctx.go('/premium');
        } catch (error) {
          button.disabled = false;
          toast(error.message, 'error');
        }
      });
    });
    panel.querySelectorAll('[data-order-cancel]').forEach((button) => {
      button.addEventListener('click', async () => {
        if (!window.confirm('Avbryt ordern?')) return;
        try {
          await ctx.api.post(`/api/admin/orders/${button.dataset.orderCancel}/cancel`);
          toast('Ordern är avbruten.', 'success');
          ctx.go('/premium');
        } catch (error) {
          toast(error.message, 'error');
        }
      });
    });
  } catch (error) {
    panel.innerHTML = `<p class="muted small">${esc(error.message)}</p>`;
  }
}

function premiumStatus(subscription) {
  if (subscription.source === 'admin' && !subscription.expiresAt) {
    return `
    <section class="card" style="margin-bottom:20px">
      <div class="between">
        <div>
          <p class="eyebrow">Aktivt abonnemang</p>
          <h2 style="margin:0">${esc(subscription.plan?.label || 'Administratör')}</h2>
          <p class="muted small" style="margin:4px 0 0">Premium ingår i administratörsrollen så länge kontot är administratör.</p>
        </div>
        <span class="badge green">Premium</span>
      </div>
    </section>`;
  }
  const until = new Date(subscription.expiresAt).toLocaleDateString('sv-SE', { year: 'numeric', month: 'long', day: 'numeric' });
  return `
    <section class="card" style="margin-bottom:20px">
      <div class="between">
        <div>
          <p class="eyebrow">Aktivt abonnemang</p>
          <h2 style="margin:0">${esc(subscription.plan?.label || 'Premium')}</h2>
          <p class="muted small" style="margin:4px 0 0">Gäller till ${esc(until)} · ${subscription.daysLeft} dagar kvar · engångsköp, ingen automatisk förnyelse.</p>
        </div>
        <span class="badge green">Premium</span>
      </div>
    </section>`;
}

function pricing(data) {
  // H3.7.11: paymentsEnabled kan stänga av hela köpflödet. Då visas inga
  // köpknappar och ingen fakturatext alls – servern svarar dessutom 503.
  const enabled = data.paymentsEnabled !== false;
  const configured = Boolean(data.paymentsConfigured) && enabled;
  const monthlyFull = data.plans[0]?.totalKr ?? 49;
  return `
    <section>
      <div class="grid three plan-grid">
        ${data.plans.map((plan) => `
          <div class="card plan-card ${plan.months === 6 ? 'featured' : ''}">
            ${plan.months === 6 ? '<span class="badge gold">Bäst värde</span>' : ''}
            <h3>${esc(plan.label)}</h3>
            <div class="price">${kr0(plan.totalKr)}</div>
            <p class="muted small" style="margin:0">${plan.months > 1 ? `${kr(plan.perMonthKr)}/mån i genomsnitt` : 'per månad'}</p>
            ${plan.savingKr > 0
              ? `<p class="small" style="color:var(--green);font-weight:700;margin:6px 0 0">Du sparar ${kr0(plan.savingKr)} mot ${kr0(monthlyFull)}/månad</p>`
              : `<p class="small muted" style="margin:6px 0 0">${kr0(monthlyFull)} per månad utan bindning</p>`}
            <p class="tiny muted">Engångsköp för ${plan.months} månad${plan.months > 1 ? 'er' : ''}. Ingen automatisk förnyelse.</p>
            ${enabled
              ? `<button class="btn ${plan.months === 6 ? 'btn-primary' : 'btn-secondary'} btn-block" data-plan="${plan.id}" data-method="${configured ? 'card' : 'invoice'}">${configured ? `Betala ${kr0(plan.totalKr)} med kort` : 'Välj och få betalningsuppgifter'}</button>
            ${configured ? `<button class="btn btn-ghost btn-sm" data-plan="${plan.id}" data-method="invoice">eller betala med faktura</button>` : ''}`
              : '<p class="small muted" style="margin:8px 0 0">Kan inte köpas just nu.</p>'}
          </div>`).join('')}
      </div>
      ${enabled ? `<div class="banner info" style="margin-top:14px">
        <div><b>Så fungerar betalningen.</b>${esc(data.terms.description)} Du betalar hela perioden på en gång. Ingen uppsägning behövs eftersom inget förnyas automatiskt.</div>
      </div>` : ''}
      <div class="banner ${configured ? 'info' : ''}" style="margin-top:14px">
        <div>${enabled
          ? `<b>${configured ? 'Kortbetalning är aktiverad.' : 'Kortbetalning är inte aktiverad i den här installationen.'}</b>${configured
            ? 'Betalningen sker i Stripe Checkout med beloppet satt på servern. Premium aktiveras automatiskt när betalningen är bekräftad.'
            : 'Du kan ändå köpa Premium: välj period och få en betalningsreferens. Skolan registrerar betalningen och då aktiveras Premium.'}`
          : '<b>Betalningar är inte aktiverade ännu.</b>Premium kan inte köpas just nu. Alla gratisfunktioner, dina poäng och dina framsteg fungerar som vanligt.'}</div>
      </div>
    </section>`;
}

function bankTotals(overview) {
  return `
    <section class="card" style="margin-top:20px">
      <div class="between" style="margin-bottom:8px">
        <div>
          <p class="eyebrow">Frågebanken i dag</p>
          <h2 style="margin:0">${fmtPoints(overview.total)} frågor i grundskolan</h2>
        </div>
        <span class="badge">Mål ${fmtPoints(overview.target)} per ämne</span>
      </div>
      <p class="muted small">Så många frågor som faktiskt finns tillgängliga per ämne, räknat över alla årskurser. Frågebanken byggs ut stegvis och kvalitetssäkras innan nya frågor publiceras.</p>
      <div class="subject-totals">
        ${overview.subjects.map((subject) => `
          <div class="subject-total">
            <div class="between"><span>${iconFor(subject.icon)} ${esc(subject.name)}</span><span class="badge ${subject.reached ? 'green' : 'gray'}">${fmtPoints(subject.count)}${subject.reached ? '' : ` / ${fmtPoints(subject.target)}`}</span></div>
            <div class="progress" style="margin-top:6px"><i style="width:${Math.min(100, Math.round((subject.count / subject.target) * 100))}%"></i></div>
          </div>`).join('')}
      </div>
    </section>`;
}

function bankSection(profileData) {
  const subjects = profileData.subjects ?? [];
  return `
    <section class="card" style="margin-top:20px" id="bank-card">
      <div class="between" style="margin-bottom:8px">
        <div>
          <p class="eyebrow">Premium-frågebank</p>
          <h2 style="margin:0">Hela frågebanken per ämne</h2>
        </div>
        <span class="badge" id="bank-total">–</span>
      </div>
      <p class="muted small">Öva på alla frågor i ämnet, inte bara de 30 i avsnittsquizet. Varje fråga ger poäng första gången du svarar rätt – 1 poäng grundläggande, 2 medel, 3 avancerad.</p>
      <div class="row" id="bank-subjects" style="margin-bottom:12px">
        ${subjects.map((subject, index) => `<button class="chip ${index === 0 ? 'active' : ''}" data-bank-subject="${subject.id}">${iconFor(subject.icon)} ${esc(subject.name)}</button>`).join('')}
      </div>
      <div id="bank-body"><p class="muted small">Välj ämne ovan.</p></div>
    </section>`;
}

function adminCodes() {
  return `
    <section class="card" style="margin-top:20px" id="admin-codes-section">
      <h2>Administration: aktiveringskoder</h2>
      <p class="muted small">Koder används för att aktivera Premium utan betalning, till exempel i skolklasser eller vid test. Varje kod kan användas en gång.</p>
      <form class="row" id="admin-codes" style="align-items:flex-end">
        <label class="field" style="margin:0"><span>Period</span>
          <select id="code-plan"><option value="1m">1 månad</option><option value="3m">3 månader</option><option value="6m">6 månader</option></select>
        </label>
        <label class="field" style="margin:0"><span>Antal</span><input type="number" id="code-count" min="1" max="10" value="1"></label>
        <label class="field" style="flex:1;margin:0"><span>Anteckning</span><input type="text" id="code-note" placeholder="t.ex. klass 8B"></label>
        <button class="btn btn-secondary" type="submit">Skapa koder</button>
      </form>
      <div class="row" id="new-codes" style="margin-top:12px"></div>

      <div style="margin-top:22px" id="admin-code-list">
        <div class="between" style="margin-bottom:8px">
          <h3 style="margin:0">Skapade koder</h3>
          <span class="badge gray" id="code-total">–</span>
        </div>
        <div class="row" style="flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:10px">
          <label class="field" style="margin:0"><span>Period</span>
            <select id="code-filter-plan">
              <option value="">Alla</option>
              <option value="1m">1 månad</option>
              <option value="3m">3 månader</option>
              <option value="6m">6 månader</option>
            </select>
          </label>
          <label class="field" style="margin:0"><span>Användning</span>
            <select id="code-filter-usage">
              <option value="all">Alla</option>
              <option value="unused">Oanvända</option>
              <option value="used">Använda</option>
            </select>
          </label>
          <label class="field" style="margin:0"><span>Status</span>
            <select id="code-filter-state">
              <option value="all">Alla</option>
              <option value="active">Aktiva</option>
              <option value="revoked">Spärrade</option>
            </select>
          </label>
          <label class="field" style="margin:0"><span>Från</span><input type="date" id="code-filter-from"></label>
          <label class="field" style="margin:0"><span>Till</span><input type="date" id="code-filter-to"></label>
          <button class="btn btn-secondary btn-sm" type="button" id="code-filter-apply">Filtrera</button>
        </div>
        <div id="code-list-error"></div>
        <div id="code-list-body"><p class="muted small">Laddar koder …</p></div>
        <div class="between" id="code-pager" style="margin-top:10px"></div>
      </div>
    </section>`;
}

const CODE_PLANS = { '1m': '1 månad', '3m': '3 månader', '6m': '6 månader' };
const codeDate = (value) => (value ? new Date(value).toLocaleString('sv-SE') : '');

/**
 * H3.7.29: adminlistan. Sidan och filtren skickas till servern, som gör
 * filtreringen i SQL. Knappen Spärra visas bara för koder som är aktiva och
 * inte redan spärrade. Att dölja knappen är bara en hjälp för ögat – servern
 * kontrollerar adminrollen och spärren på nytt vid varje anrop.
 */
function loadAdminCodes(el, ctx, state = { page: 1 }) {
  const body = el.querySelector('#code-list-body');
  if (!body) return Promise.resolve();
  const errorBox = el.querySelector('#code-list-error');
  if (errorBox) errorBox.innerHTML = '';
  body.innerHTML = '<p class="muted small">Laddar koder …</p>';
  const params = new URLSearchParams();
  params.set('page', String(state.page));
  params.set('limit', '50');
  const plan = el.querySelector('#code-filter-plan')?.value || '';
  const usage = el.querySelector('#code-filter-usage')?.value || 'all';
  const filterState = el.querySelector('#code-filter-state')?.value || 'all';
  const from = el.querySelector('#code-filter-from')?.value || '';
  const to = el.querySelector('#code-filter-to')?.value || '';
  if (plan) params.set('plan', plan);
  if (usage !== 'all') params.set('usage', usage);
  if (filterState !== 'all') params.set('state', filterState);
  if (from) params.set('from', from);
  if (to) params.set('to', to);

  return ctx.api.get(`/api/admin/premium-codes?${params.toString()}`).then((data) => {
    state.page = data.page;
    state.limit = data.limit;
    state.total = data.total;
    state.totalPages = data.totalPages;
    renderAdminCodes(el, ctx, data, state);
  }).catch((error) => {
    body.innerHTML = '';
    if (errorBox) {
      errorBox.innerHTML = `<div class="banner error"><div><b>Kodlistan kunde inte hämtas.</b> ${esc(error.message)}</div>
        <button class="btn btn-ghost btn-sm" type="button" id="code-list-retry">Försök igen</button></div>`;
      errorBox.querySelector('#code-list-retry')?.addEventListener('click', () => loadAdminCodes(el, ctx, state));
    }
  });
}

function codeAction(item, busy) {
  if (item.revoked) return '<span class="badge gray">Spärrad</span>';
  return `<button class="btn btn-ghost btn-sm" type="button" data-revoke-code="${esc(item.codeId)}"${busy ? ' disabled' : ''}>Spärra</button>`;
}

function codeConfirmRow(item, busy) {
  const disabled = busy ? ' disabled' : '';
  return `
    <tr data-confirm-row="${esc(item.codeId)}">
      <td colspan="6">
        <div class="banner info" role="group" aria-label="Bekräfta spärr av kod ${esc(item.codeId)}" data-confirm-box="${esc(item.codeId)}">
          <div><b>Spärra koden ${esc(item.codeId)}?</b> Koden kan inte användas efteråt, och åtgärden kan inte ångras. Om koden redan har använts behåller eleven sin aktiva Premiumperiod – den tas inte bort.</div>
          <div class="row" style="gap:8px;margin-top:8px">
            <button class="btn btn-primary btn-sm" type="button" data-confirm-revoke="${esc(item.codeId)}"${disabled}>${busy ? 'Spärrar …' : 'Ja, spärra koden'}</button>
            <button class="btn btn-ghost btn-sm" type="button" data-cancel-revoke="${esc(item.codeId)}"${disabled}>Avbryt</button>
          </div>
        </div>
      </td>
    </tr>`;
}

function renderAdminCodes(el, ctx, data, state) {
  const body = el.querySelector('#code-list-body');
  const pager = el.querySelector('#code-pager');
  const totalEl = el.querySelector('#code-total');
  if (totalEl) totalEl.textContent = `${data.total} koder`;
  if (!data.items.length) {
    body.innerHTML = '<p class="muted small">Inga koder matchar filtret.</p>';
  } else {
    body.innerHTML = `
      <div class="table-wrap" style="overflow-x:auto">
        <table class="table">
          <thead><tr><th>Kod-ID</th><th>Period</th><th>Skapad</th><th>Användning</th><th>Status</th><th>Åtgärd</th></tr></thead>
          <tbody>
            ${data.items.map((item) => {
              const busy = state.busy?.has(item.codeId);
              return `<tr data-code-row="${esc(item.codeId)}">
                <td><b>${esc(item.codeId || '–')}</b>${item.note ? `<div class="muted tiny">${esc(item.note)}</div>` : ''}</td>
                <td>${esc(CODE_PLANS[item.planId] || item.planId)}</td>
                <td>${esc(codeDate(item.createdAt))}</td>
                <td>${item.used ? `Använd <span class="muted tiny">${esc(codeDate(item.usedAt))}</span>` : '<span class="muted">Oanvänd</span>'}</td>
                <td>${item.revoked ? '<span class="badge gray">Spärrad</span>' : '<span class="badge green">Aktiv</span>'}</td>
                <td>${codeAction(item, busy)}</td>
              </tr>
              ${state.confirm === item.codeId ? codeConfirmRow(item, busy) : ''}`;
            }).join('')}
          </tbody>
        </table>
      </div>`;
  }
  if (pager) {
    const pages = data.totalPages || 1;
    pager.innerHTML = `
      <span class="muted small">Sida ${data.page} av ${pages} · ${data.total} koder</span>
      <span class="row" style="gap:6px">
        <button class="btn btn-ghost btn-sm" type="button" id="code-prev"${data.page <= 1 ? ' disabled' : ''}>← Föregående</button>
        <button class="btn btn-ghost btn-sm" type="button" id="code-next"${data.page >= pages ? ' disabled' : ''}>Nästa →</button>
      </span>`;
    pager.querySelector('#code-prev')?.addEventListener('click', () => {
      state.confirm = null;
      loadAdminCodes(el, ctx, { ...state, page: Math.max(1, data.page - 1) });
    });
    pager.querySelector('#code-next')?.addEventListener('click', () => {
      state.confirm = null;
      loadAdminCodes(el, ctx, { ...state, page: data.page + 1 });
    });
  }

  const focusConfirm = () => el.querySelector(`[data-confirm-revoke="${state.confirm}"]`)?.focus();
  if (state.confirm) focusConfirm();

  body.querySelectorAll('[data-revoke-code]').forEach((button) => {
    button.addEventListener('click', () => {
      state.busy = state.busy || new Set();
      state.confirm = button.dataset.revokeCode;
      renderAdminCodes(el, ctx, data, state);
      focusConfirm();
    });
  });
  body.querySelectorAll('[data-cancel-revoke]').forEach((button) => {
    button.addEventListener('click', () => {
      state.confirm = null;
      renderAdminCodes(el, ctx, data, state);
    });
  });
  body.querySelectorAll('[data-confirm-revoke]').forEach((button) => {
    button.addEventListener('click', async () => {
      const codeId = button.dataset.confirmRevoke;
      state.busy = state.busy || new Set();
      // Dubbelklick och två flikar ska inte ge två anrop; servern är dessutom
      // idempotent, men knappen ska inte kunna skicka igen medan den väntar.
      if (state.busy.has(codeId)) return;
      state.busy.add(codeId);
      renderAdminCodes(el, ctx, data, state);
      focusConfirm();
      try {
        await ctx.api.post(`/api/admin/premium-codes/${encodeURIComponent(codeId)}/revoke`, {});
        toast('Koden är spärrad och kan inte längre lösas in.', 'success');
        state.confirm = null;
        await loadAdminCodes(el, ctx, { page: data.page });
      } catch (error) {
        state.busy.delete(codeId);
        state.confirm = null;
        renderAdminCodes(el, ctx, data, state);
        const errorBox = el.querySelector('#code-list-error');
        if (errorBox) {
          errorBox.innerHTML = `<div class="banner error"><div><b>Koden spärrades inte.</b> ${esc(error.message)}</div></div>`;
        }
      }
    });
  });
}

function bindAdminCodeFilters(el, ctx) {
  const section = el.querySelector('#admin-codes-section');
  if (!section) return;
  const state = { page: 1 };
  const apply = () => {
    state.page = 1;
    state.confirm = null;
    loadAdminCodes(el, ctx, state);
  };
  el.querySelector('#code-filter-apply')?.addEventListener('click', apply);
  ['code-filter-plan', 'code-filter-usage', 'code-filter-state', 'code-filter-from', 'code-filter-to']
    .forEach((id) => el.querySelector(`#${id}`)?.addEventListener('change', apply));
  // Escape stänger bekräftelsen utan att spärra något.
  section.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const box = section.querySelector('[data-confirm-box]');
    if (!box) return;
    event.preventDefault();
    state.confirm = null;
    const codeId = box.dataset.confirmBox;
    const row = section.querySelector(`[data-code-row="${codeId}"] [data-revoke-code]`);
    loadAdminCodes(el, ctx, state).then(() => {
      section.querySelector(`[data-code-row="${codeId}"] [data-revoke-code]`)?.focus() || row?.focus();
    });
  });
  loadAdminCodes(el, ctx, state);
}

function bindBank(el, ctx, profileData) {
  const body = el.querySelector('#bank-body');
  const totalEl = el.querySelector('#bank-total');
  const subjects = profileData.subjects ?? [];
  let subjectId = subjects[0]?.id;
  let page = 1;
  let data = null;
  let answers = {};

  const render = () => {
    if (!data) return;
    totalEl.textContent = `${fmtPoints(data.total)} frågor i din årskurs`;
    const answered = data.questions.every((question) => Number.isInteger(answers[question.key]));
    body.innerHTML = `
      <div class="between" style="margin-bottom:10px">
        <span class="muted small">Sida ${data.page} av ${data.pages} · mål ${fmtPoints(data.target)} frågor</span>
        <span class="row" style="gap:6px">
          <button class="btn btn-ghost btn-sm" id="bank-prev" ${data.page <= 1 ? 'disabled' : ''}>← Föregående</button>
          <button class="btn btn-ghost btn-sm" id="bank-next" ${data.page >= data.pages ? 'disabled' : ''}>Nästa →</button>
        </span>
      </div>
      <div class="stack">
        ${data.questions.map((question, index) => `
          <div class="bank-question">
            <div class="between" style="align-items:flex-start;gap:10px">
              <b>${index + 1}. ${esc(question.prompt)}</b>
              <span class="badge gray">${question.tier === 'avancerad' ? 'Avancerad · 3 p' : question.tier === 'medel' ? 'Medel · 2 p' : 'Grund · 1 p'}</span>
            </div>
            <div class="muted tiny" style="margin-top:2px">${esc(question.areaTitle || '')}</div>
            <div class="options" style="margin:12px 0 0">
              ${question.options.map((option, optionIndex) => `<button class="option ${answers[question.key] === optionIndex ? 'selected' : ''}" data-key="${esc(question.key)}" data-option="${optionIndex}">
                <span class="letter">${'ABCD'[optionIndex]}</span><span>${esc(option)}</span></button>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <div class="row" style="margin-top:14px">
        <button class="btn btn-primary" id="bank-check" ${answered ? '' : 'disabled'}>Rätta sidan</button>
        <span class="muted small">Poäng ges bara första gången du svarar rätt.</span>
      </div>
      <div id="bank-result" class="stack" style="margin-top:14px"></div>`;

    body.querySelectorAll('[data-key]').forEach((button) => {
      button.addEventListener('click', () => {
        answers[button.dataset.key] = Number(button.dataset.option);
        render();
      });
    });
    body.querySelector('#bank-prev')?.addEventListener('click', () => { page = Math.max(1, page - 1); load(); });
    body.querySelector('#bank-next')?.addEventListener('click', () => { page += 1; load(); });
    body.querySelector('#bank-check')?.addEventListener('click', async () => {
      const button = body.querySelector('#bank-check');
      button.disabled = true;
      try {
        const payload = data.questions.map((question) => ({ key: question.key, answer: answers[question.key] }));
        const result = await ctx.api.post('/api/premium/bank/submit', { subject: subjectId, answers: payload });
        ctx.setBalance(result.balance);
        body.querySelector('#bank-result').innerHTML = `
          <div class="banner info"><div><b>${result.results.filter((item) => item.correct).length} av ${result.results.length} rätt.</b>${result.pointsAwarded ? `Du fick ${result.pointsAwarded} nya poäng.` : 'Inga nya poäng – frågorna har redan gett poäng tidigare.'}</div></div>
          ${result.results.map((item) => `<div class="result-item ${item.correct ? 'ok' : 'bad'}">
            <b>${esc(item.prompt)}</b>
            <div class="small muted" style="margin-top:4px">Rätt svar: ${esc(item.options[item.correctIndex])}${item.correct ? ' · du svarade rätt' : ''}</div>
            <div class="explain">${esc(item.explanation || '')}</div>
          </div>`).join('')}`;
        if (result.pointsAwarded) toast(`+${result.pointsAwarded} poäng`, 'success');
      } catch (error) {
        button.disabled = false;
        toast(error.message, 'error');
      }
    });
  };

  const load = async () => {
    body.innerHTML = '<p class="muted small">Laddar frågor …</p>';
    try {
      data = await ctx.api.get(`/api/premium/bank?subject=${encodeURIComponent(subjectId)}&page=${page}&size=10`);
      answers = {};
      render();
    } catch (error) {
      body.innerHTML = `<div class="banner error"><div>${esc(error.message)}</div></div>`;
    }
  };

  el.querySelectorAll('[data-bank-subject]').forEach((chip) => {
    chip.addEventListener('click', () => {
      el.querySelectorAll('[data-bank-subject]').forEach((item) => item.classList.toggle('active', item === chip));
      subjectId = chip.dataset.bankSubject;
      page = 1;
      load();
    });
  });

  if (subjectId) load();
}
