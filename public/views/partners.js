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

// Kopierar en publik rabattkod. Clipboard-API:t kan saknas i en äldre
// webbläsare eller i en osäker kontext, så en dold textruta används som reserv.
async function copyToClipboard(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const input = document.createElement('textarea');
    input.value = value;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    input.remove();
    return copied;
  }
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
          <h1>Belöningar</h1>
          <p class="muted">Samla poäng och lås upp erbjudanden från våra partner. Vissa samarbeten har en rabattkod som du kan använda direkt.</p>
        </div>
        <div class="card" style="padding:14px 20px;text-align:right">
          <div class="muted tiny">Ditt saldo</div>
          <div style="font-size:28px;font-weight:800;color:var(--berry)" data-balance>${fmtPoints(balance)}</div>
        </div>
      </header>

      ${data.partners.length ? `<div class="between" style="margin:18px 0 10px">
        <h2 style="margin:0">Våra samarbeten</h2>
        <span class="muted small">${data.partners.length} företag</span>
      </div>` : ''}
      ${data.partners.length ? data.partners.map((partner) => {
        const list = rewards.filter((reward) => reward.partnerId === partner.id);
        return `
        <section class="card partner-card">
          <div class="partner-head">
            ${logoMarkup(partner)}
            <div class="partner-meta">
              <div class="between">
                <h2>${esc(partner.name)}</h2>
                ${partner.website ? `<a class="partner-site muted tiny" href="${esc(partner.website)}" target="_blank" rel="noopener noreferrer">Webbplats</a>` : ''}
              </div>
              <p class="muted small">${esc(partner.description)}</p>
              ${partner.category || partner.discountCode ? `<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">
                ${partner.category ? `<span class="badge gray">${esc(partner.category)}</span>` : ''}
                ${partner.discountCode ? '<span class="badge green">Samarbete</span>' : ''}
              </div>` : ''}
            </div>
          </div>
          ${partner.offer ? `<div class="partner-offer"><span class="badge">Erbjudande</span><span class="small">${esc(partner.offer)}</span></div>` : ''}
          ${partner.discountCode ? `<div class="partner-code">
            <div class="code-box" style="flex:1;min-width:140px;margin:0">${esc(partner.discountCode)}</div>
            <button class="btn btn-secondary btn-sm" type="button" data-copy-code="${esc(partner.discountCode)}">Kopiera kod</button>
          </div>
          <p class="muted tiny" style="margin:0">Ange koden i kassan${partner.website ? ` hos <a href="${esc(partner.website)}" target="_blank" rel="noopener noreferrer">${esc(partner.name)}</a>` : ''}. Ingen poäng krävs.</p>` : ''}
          ${list.length ? `<div class="grid offers partner-rewards">
            ${list.map((reward) => {
              const demo = isDemo(partner.name, partner.description, reward.title, reward.description);
              return `
              <div class="card offer-card reward-card">
                <div class="between">
                  <span class="company">${esc(partner.name)} ${demo ? '<span class="badge gray">DEMO</span>' : ''}</span>
                  <span class="badge ${balance >= reward.pointsCost ? 'green' : 'gray'}">${fmtPoints(reward.pointsCost)} poäng</span>
                </div>
                <div class="discount">${esc(reward.title)}</div>
                <div class="muted tiny">${esc(reward.description)}</div>
                ${reward.claimed
                  ? `<div class="code-box">${esc(reward.redemption.code)}</div>
                     <p class="muted tiny" style="margin:0">Använd koden när du handlar${partner.website ? ` hos <a href="${esc(partner.website)}" target="_blank" rel="noopener noreferrer">${esc(partner.name)}</a>` : ''}.</p>`
                  : demo
                    ? '<button class="btn btn-ghost btn-block" disabled>DEMO – kan inte lösas in</button>'
                    : reward.availableCodes === 0
                      ? '<button class="btn btn-ghost btn-block" disabled>Slut på koder</button>'
                      : balance < reward.pointsCost
                        ? `<button class="btn btn-ghost btn-block" disabled>Lås upp för ${fmtPoints(reward.pointsCost)} poäng</button>
                           <p class="muted tiny" style="margin:0">Du har ${fmtPoints(balance)} poäng. Du behöver ${fmtPoints(reward.pointsCost - balance)} poäng till.</p>`
                        : `<button class="btn btn-primary btn-block" data-unlock="${esc(reward.id)}">Lås upp för ${fmtPoints(reward.pointsCost)} poäng</button>`}
                <div class="muted tiny" style="border-top:1px solid var(--line);padding-top:8px">
                  ${reward.pointsMode === 'deduct' ? 'Poängen dras en gång vid upplåsning. Koden sparas på ditt konto.' : 'Poängen behålls – kravet är en tröskel.'}
                </div>
              </div>`;
            }).join('')}
          </div>` : (partner.discountCode ? '' : '<p class="muted small" style="margin:12px 0 0">Inga belöningar från det här företaget ännu.</p>')}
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
          <li>Poängen dras en gång när du låser upp erbjudandet.</li>
          <li>Koden visas direkt efter upplåsning och sparas under Mina belöningar.</li>
          <li>Vissa samarbeten har en rabattkod som gäller direkt utan poäng.</li>
          <li>Vissa erbjudanden har ett begränsat antal koder.</li>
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

  el.querySelectorAll('[data-copy-code]').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.dataset.copyCode;
      const copied = await copyToClipboard(code);
      toast(copied ? `Koden ${code} är kopierad.` : 'Kunde inte kopiera. Markera koden och kopiera manuellt.', copied ? 'success' : 'error');
    });
  });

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
