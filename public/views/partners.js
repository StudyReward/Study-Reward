// Partner & belöningsmarknad för eleven: företag med logotyp, beskrivning och
// specialerbjudande, plus deras belöningar. Poängkravet kontrolleras alltid på
// servern; knappen här är bara en förhandsvisning av samma regel.
import { esc, fmtDate, fmtPoints, toast } from '../ui.js';

// Demoerbjudanden är exempel och får aldrig lösas in. De märks med DEMO.
const isDemo = (...values) => /demo/i.test(values.filter(Boolean).join(' '));

function logoMarkup(partner) {
  if (partner.logoUrl) {
    return `<img class="partner-logo" src="${esc(partner.logoUrl)}" alt="${esc(partner.name)}" loading="lazy">`;
  }
  return `<div class="partner-logo partner-logo-fallback" aria-hidden="true">${esc(String(partner.name).slice(0, 1).toUpperCase())}</div>`;
}

function rewardButton(reward, balance, demo) {
  if (demo) return '<button class="btn btn-ghost btn-block" disabled>DEMO – kan inte lösas in</button>';
  if (reward.claimed) return '<span class="badge green">Upplåst</span>';
  if (reward.availableCodes === 0) return '<button class="btn btn-ghost btn-block" disabled>Slut på koder</button>';
  if (balance < reward.pointsCost) {
    return `<button class="btn btn-ghost btn-block" disabled>${fmtPoints(reward.pointsCost - balance)} poäng kvar</button>`;
  }
  return `<button class="btn btn-primary btn-block" data-unlock="${esc(reward.id)}">Lås upp belöning</button>`;
}

export async function partnersView(ctx) {
  const data = await ctx.api.get('/api/marketplace');
  ctx.setBalance(data.balance);

  const el = document.createElement('div');
  const balance = data.balance;

  if (data.childMode) {
    el.innerHTML = `
      <div class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Belöningar</p>
            <h1>Belöningar</h1>
            <p class="muted">I barnläget hanteras belöningar av en vuxen på Förälder-sidan.</p>
          </div>
          <div class="card" style="padding:14px 20px;text-align:right">
            <div class="muted tiny">Ditt saldo</div>
            <div style="font-size:28px;font-weight:800;color:var(--berry)" data-balance>${fmtPoints(balance)}</div>
          </div>
        </header>
        <div class="empty"><h3>Belöningar för barn</h3><p>Be en vuxen öppna Förälder-sidan för att se och godkänna belöningar.</p></div>
      </div>`;
    return el;
  }

  const rewards = data.rewards;
  const claimed = data.redemptions;
  const unavailable = rewards.filter((reward) => !reward.claimed && reward.availableCodes === 0);

  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Belöningar</p>
          <h1>Lås upp belöningar från våra partner</h1>
          <p class="muted">Samla poäng och byt dem mot unika koder hos varje företag. Koden är personlig och kan bara användas en gång.</p>
        </div>
        <div class="card" style="padding:14px 20px;text-align:right">
          <div class="muted tiny">Ditt saldo</div>
          <div style="font-size:28px;font-weight:800;color:var(--berry)" data-balance>${fmtPoints(balance)}</div>
        </div>
      </header>

      ${data.partners.length ? data.partners.map((partner) => {
        const list = rewards.filter((reward) => reward.partnerId === partner.id);
        return `
        <section class="card partner-card" style="margin-bottom:18px">
          <div class="partner-head">
            ${logoMarkup(partner)}
            <div class="partner-meta">
              <h2>${esc(partner.name)}</h2>
              <span class="badge">🤝 Samarbetspartner</span>
              <p class="muted small">${esc(partner.description)}</p>
            </div>
          </div>
          ${partner.offer ? `<div class="partner-offer"><span class="badge">Specialerbjudande</span><div class="small">${esc(partner.offer)}</div></div>` : ''}
          ${list.length ? `<div class="grid offers" style="margin-top:14px">
            ${list.map((reward) => `
              <div class="card offer-card reward-card">
                <div class="between">
                  <span class="company">${esc(partner.name)} ${isDemo(partner.name, partner.description, reward.title, reward.description) ? '<span class="badge gray">DEMO</span>' : ''}</span>
                  <span class="badge ${balance >= reward.pointsCost ? 'green' : 'gray'}">${fmtPoints(reward.pointsCost)} p</span>
                </div>
                <div class="discount">${esc(reward.title)}</div>
                <div class="muted tiny">${esc(reward.description)}</div>
                <div class="muted tiny" style="border-top:1px solid var(--line);padding-top:8px">
                  ${reward.pointsMode === 'deduct' ? 'Poängen dras vid upplåsning' : 'Poängen behålls – kravet är en tröskel'}
                </div>
                ${reward.claimed
                  ? `<div class="code-box">${esc(reward.redemption.code)}</div><span class="muted tiny">Sparas under Mina belöningar</span>`
                  : rewardButton(reward, balance, isDemo(partner.name, partner.description, reward.title, reward.description))}
              </div>`).join('')}
          </div>` : '<p class="muted small" style="margin:12px 0 0">Inga belöningar från det här företaget ännu.</p>'}
        </section>`;
      }).join('') : '<div class="empty"><h3>Inga partnererbjudanden ännu</h3><p>Kom tillbaka snart – nya partner och belöningar dyker upp här.</p></div>'}

      ${unavailable.length ? `
      <section class="card" style="margin-bottom:18px">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Ej tillgängliga erbjudanden</h2>
          <span class="badge gray">${unavailable.length}</span>
        </div>
        <p class="muted small">De här erbjudandena är slut på koder just nu. De kan bli tillgängliga igen.</p>
        <div class="stack">
          ${unavailable.map((reward) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px;gap:12px;flex-wrap:wrap">
              <div>
                <b>${esc(reward.partnerName)} · ${esc(reward.title)} ${isDemo(reward.partnerName, reward.title) ? '<span class="badge gray">DEMO</span>' : ''}</b>
                <div class="muted small">${esc(reward.description)}</div>
              </div>
              <span class="badge gray">${fmtPoints(reward.pointsCost)} p · slut på koder</span>
            </div>`).join('')}
        </div>
      </section>` : ''}

      <section class="card" style="margin-bottom:18px">
        <h2>Så fungerar belöningarna</h2>
        <ul class="check-list">
          <li>Varje erbjudande visar hur många poäng som krävs.</li>
          <li>Poängen dras bara när erbjudandet är markerat att poängen dras. Annars är kravet bara en tröskel.</li>
          <li>Du får en personlig kod som du visar hos partnern.</li>
          <li>Koden kan användas en gång och sparas under Mina belöningar.</li>
          <li>Antalet koder är begränsat. Ett erbjudande kan vara slut på koder.</li>
        </ul>
      </section>

      <section class="card">
        <div class="between" style="margin-bottom:12px">
          <h3 style="margin:0">Mina belöningar</h3>
          <span class="muted small">${claimed.length} totalt</span>
        </div>
        ${claimed.length ? `<div class="stack">
          ${claimed.map((row) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:14px;gap:12px;flex-wrap:wrap">
              <div>
                <b>${esc(row.partnerName)} · ${esc(row.rewardTitle)}</b>
                <div class="muted small">${fmtDate(row.createdAt)} · ${row.pointsSpent ? `${fmtPoints(row.pointsSpent)} poäng` : 'Inga poäng dragna'}</div>
              </div>
              <div class="code-box" style="min-width:180px">${esc(row.code)}</div>
            </div>`).join('')}
        </div>` : '<p class="muted small">Du har inte låst upp någon belöning ännu.</p>'}
      </section>
    </div>`;

  el.querySelectorAll('[data-unlock]').forEach((button) => {
    button.addEventListener('click', async () => {
      const reward = rewards.find((item) => item.id === button.dataset.unlock);
      if (!reward) return;
      const spend = reward.pointsMode === 'deduct'
        ? `Poängen dras direkt från ditt saldo.`
        : `Poängen dras inte – kravet är bara en tröskel.`;
      if (!confirm(`Låsa upp ${reward.title}? ${spend}`)) return;
      button.disabled = true;
      try {
        const result = await ctx.api.post(`/api/marketplace/rewards/${encodeURIComponent(reward.id)}/unlock`, {});
        ctx.setBalance(result.balance);
        toast(`Upplåst! Din kod: ${result.redemption.code}`, 'success');
        ctx.go('/belonningar');
      } catch (error) {
        button.disabled = false;
        toast(error.message, 'error');
      }
    });
  });

  return el;
}
