// Föräldrafunktionen (årskurs 1–6): barnprofiler, belöningar och godkännanden.
import { esc, fmtPoints, toast } from '../ui.js';

export async function foralderView(ctx) {
  const data = await ctx.api.get('/api/parent');
  const el = document.createElement('div');
  if (data.childMode && data.activeChild) renderChild(el, ctx, data);
  else renderParent(el, ctx, data);
  return el;
}

function renderChild(el, ctx, data) {
  const child = data.activeChild;
  const pending = new Map(
    data.requests.filter((request) => request.status === 'pending').map((request) => [request.rewardId, request]),
  );
  const lastDecision = new Map(
    data.requests.filter((request) => request.status !== 'pending').map((request) => [request.rewardId, request]),
  );
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Min sida</p>
          <h1>Hej ${esc(child.name)}!</h1>
          <p class="muted">Du går i årskurs ${child.grade}. Svara rätt på frågor för att samla poäng till belöningar.</p>
        </div>
        <div class="card" style="padding:14px 20px;text-align:right">
          <div class="muted tiny">Dina poäng</div>
          <div style="font-size:28px;font-weight:800;color:var(--berry)">${fmtPoints(child.points)}</div>
        </div>
      </header>

      <div class="row" style="margin-bottom:16px">
        <a class="btn btn-primary" href="#/quiz">Träna och tjäna poäng</a>
        <a class="btn btn-ghost" href="#/studie">Läs teori</a>
      </div>

      <section style="margin-bottom:22px">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Belöningar</h2>
          <span class="muted small">${data.rewards.length} tillgängliga</span>
        </div>
        ${data.rewards.length ? `<div class="grid offers">
          ${data.rewards.map((reward) => {
            const waiting = pending.get(reward.id);
            const decided = lastDecision.get(reward.id);
            const enough = child.points >= reward.pointsCost;
            return `<div class="card offer-card">
              <div class="between"><b>${esc(reward.name)}</b><span class="badge ${enough ? 'green' : 'gray'}">${fmtPoints(reward.pointsCost)} p</span></div>
              <p class="muted small" style="margin:6px 0">${esc(reward.description)}</p>
              ${waiting ? '<span class="badge gold">Väntar på vuxen</span>' : ''}
              ${!waiting && decided ? `<span class="badge ${decided.status === 'approved' ? 'green' : 'gray'}">${decided.status === 'approved' ? 'Godkänd' : 'Avslagen'}</span>` : ''}
              ${!waiting && !decided ? `<button class="btn ${enough ? 'btn-primary' : 'btn-ghost'} btn-block" data-request="${esc(reward.id)}" ${enough ? '' : 'disabled'}>
                ${enough ? 'Be om den här' : `${fmtPoints(reward.pointsCost - child.points)} poäng kvar`}</button>` : ''}
              ${!waiting && decided && decided.status === 'rejected' ? `<button class="btn btn-secondary btn-block" data-request="${esc(reward.id)}" style="margin-top:8px">Be igen</button>` : ''}
            </div>`;
          }).join('')}
        </div>` : '<p class="muted small">Inga belöningar ännu. En vuxen kan skapa belöningar på sin sida.</p>'}
      </section>

      <section class="card">
        <h3>Mina förfrågningar</h3>
        ${data.requests.length ? `<div class="stack">
          ${data.requests.map((request) => `
            <div class="between" style="border-bottom:1px solid var(--line);padding-bottom:8px">
              <div><b>${esc(request.rewardName)}</b><div class="muted tiny">${request.status === 'approved' ? 'Godkänd' : request.status === 'rejected' ? 'Avslagen' : 'Väntar på svar'}</div></div>
              <span class="badge ${request.status === 'approved' ? 'green' : request.status === 'rejected' ? 'gray' : 'gold'}">${request.status === 'approved' ? 'Godkänd' : request.status === 'rejected' ? 'Avslagen' : 'Väntar'}</span>
            </div>`).join('')}
        </div>` : '<p class="muted small">Du har inte bett om någon belöning ännu.</p>'}
        <button class="btn btn-ghost btn-sm" id="leave-child" style="margin-top:12px">Till vuxens sida</button>
      </section>
    </div>`;

  el.querySelectorAll('[data-request]').forEach((button) => {
    button.addEventListener('click', async () => {
      button.disabled = true;
      try {
        await ctx.api.post('/api/parent/requests', { rewardId: button.dataset.request });
        toast('Förfrågan skickad. En vuxen svarar snart.', 'success');
        ctx.go('/foralder');
      } catch (error) {
        button.disabled = false;
        toast(error.message, 'error');
      }
    });
  });

  el.querySelector('#leave-child').addEventListener('click', async () => {
    // Förälderns lösenord krävs för att lämna barnläget; det kontrolleras på
    // servern och får inte kunna gissas obegränsat.
    const password = prompt('Bekräfta med förälderns lösenord för att gå till vuxens sida:');
    if (!password) return;
    try {
      await ctx.api.post('/api/parent/active-child', { password });
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  });
}

function renderParent(el, ctx, data) {
  const pending = data.requests.filter((request) => request.status === 'pending');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Förälder</p>
          <h1>Föräldrafunktionen</h1>
          <p class="muted">Skapa barnprofiler för årskurs 1–6, följ poängen och bestäm vilka belöningar som finns. Ingår även i Free.</p>
        </div>
        <span class="badge green">Ingår i Free</span>
      </header>

      <section class="card" style="margin-bottom:18px">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Barnprofiler</h2>
          <span class="muted small">${data.children.length} av ${data.maxChildren}</span>
        </div>
        ${data.children.length ? `<div class="grid three">
          ${data.children.map((child) => `
            <div class="card child-card">
              <div class="between"><b>${esc(child.name)}</b><span class="badge">Årskurs ${child.grade}</span></div>
              <div class="child-points">${fmtPoints(child.points)} p</div>
              <div class="row" style="gap:6px">
                <button class="btn btn-primary btn-sm" data-switch="${esc(child.id)}">Studera som ${esc(child.name)}</button>
                <select data-grade="${esc(child.id)}" style="width:auto;padding:7px 9px;font-size:12.5px">
                  ${data.allowedGrades.map((grade) => `<option value="${grade}" ${grade === child.grade ? 'selected' : ''}>Åk ${grade}</option>`).join('')}
                </select>
                <button class="btn btn-ghost btn-sm" data-delete="${esc(child.id)}">Ta bort</button>
              </div>
            </div>`).join('')}
        </div>` : '<p class="muted small">Inga barnprofiler ännu.</p>'}
        ${data.children.length < data.maxChildren ? `
        <form class="row" id="child-form" style="margin-top:14px;align-items:flex-end">
          <label class="field" style="flex:1;margin:0"><span>Barnets namn</span><input type="text" id="child-name" maxlength="40" placeholder="t.ex. Alva"></label>
          <label class="field" style="margin:0"><span>Årskurs</span><select id="child-grade">${data.allowedGrades.map((grade) => `<option value="${grade}">Årskurs ${grade}</option>`).join('')}</select></label>
          <button class="btn btn-secondary" type="submit">Lägg till barnprofil</button>
        </form>` : '<p class="muted tiny" style="margin-top:12px">Du har nått gränsen på fem barnprofiler.</p>'}
      </section>

      <section class="card" style="margin-bottom:18px">
        <h2>Belöningar</h2>
        <p class="muted small">Bestäm själv vad belöningarna är och hur många poäng de kostar. Barnet kan be om en belöning – du godkänner eller avslår.</p>
        ${data.children.length ? `
        <form class="row" id="reward-form" style="align-items:flex-end;margin-bottom:14px">
          <label class="field" style="margin:0"><span>Barn</span><select id="reward-child">${data.children.map((child) => `<option value="${esc(child.id)}">${esc(child.name)}</option>`).join('')}</select></label>
          <label class="field" style="flex:1;margin:0"><span>Belöning</span><input type="text" id="reward-name" maxlength="60" placeholder="t.ex. Glass"></label>
          <label class="field" style="flex:1;margin:0"><span>Beskrivning</span><input type="text" id="reward-desc" maxlength="300" placeholder="t.ex. En glass efter maten"></label>
          <label class="field" style="margin:0"><span>Poäng</span><input type="number" id="reward-cost" min="1" max="100000" value="50"></label>
          <button class="btn btn-primary" type="submit">Skapa</button>
        </form>
        ${data.rewards.length ? `<div class="stack">
          ${data.rewards.map((reward) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px">
              <div><b>${esc(reward.name)}</b><div class="muted tiny">${esc(reward.description)} · ${data.children.find((child) => child.id === reward.childId)?.name ?? ''}</div></div>
              <div class="row" style="gap:6px">
                <span class="badge">${fmtPoints(reward.pointsCost)} p</span>
                <button class="btn btn-ghost btn-sm" data-reward-delete="${esc(reward.id)}">Ta bort</button>
              </div>
            </div>`).join('')}
        </div>` : '<p class="muted small">Inga belöningar ännu.</p>'}` : '<p class="muted small">Lägg till en barnprofil först.</p>'}
      </section>

      <section class="card">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Förfrågningar</h2>
          <span class="badge ${pending.length ? 'gold' : 'gray'}">${pending.length} väntar</span>
        </div>
        ${data.requests.length ? `<div class="stack">
          ${data.requests.map((request) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px">
              <div><b>${esc(request.childName)} · ${esc(request.rewardName)}</b>
                <div class="muted tiny">${fmtPoints(request.pointsSpent || 0)} p · ${request.status === 'pending' ? 'väntar på ditt beslut' : request.status === 'approved' ? 'godkänd' : 'avslagen'}</div>
              </div>
              ${request.status === 'pending' ? `<div class="row" style="gap:6px">
                <button class="btn btn-primary btn-sm" data-approve="${esc(request.id)}">Godkänn</button>
                <button class="btn btn-ghost btn-sm" data-reject="${esc(request.id)}">Avslå</button>
              </div>` : `<span class="badge ${request.status === 'approved' ? 'green' : 'gray'}">${request.status === 'approved' ? 'Godkänd' : 'Avslagen'}</span>`}
            </div>`).join('')}
        </div>` : '<p class="muted small">Inga förfrågningar ännu.</p>'}
      </section>
    </div>`;

  el.querySelector('#child-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      await ctx.api.post('/api/parent/children', {
        name: el.querySelector('#child-name').value,
        grade: Number(el.querySelector('#child-grade').value),
      });
      toast('Barnprofilen är skapad.', 'success');
      ctx.go('/foralder');
    } catch (error) {
      toast(error.message, 'error');
    }
  });

  el.querySelectorAll('[data-switch]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await ctx.api.post('/api/parent/active-child', { childId: button.dataset.switch });
        await ctx.refreshAll();
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });

  el.querySelectorAll('[data-grade]').forEach((select) => {
    select.addEventListener('change', async () => {
      try {
        await ctx.api.put(`/api/parent/children/${select.dataset.grade}`, { grade: Number(select.value) });
        toast('Årskursen är uppdaterad.', 'success');
        ctx.go('/foralder');
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });

  el.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', async () => {
      if (!window.confirm('Ta bort barnprofilen? Poäng, belöningar och förfrågningar tas bort.')) return;
      try {
        await ctx.api.del(`/api/parent/children/${button.dataset.delete}`);
        toast('Barnprofilen är borttagen.', 'success');
        ctx.go('/foralder');
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });

  el.querySelector('#reward-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      await ctx.api.post('/api/parent/rewards', {
        childId: el.querySelector('#reward-child').value,
        name: el.querySelector('#reward-name').value,
        description: el.querySelector('#reward-desc').value,
        pointsCost: Number(el.querySelector('#reward-cost').value),
      });
      toast('Belöningen är skapad.', 'success');
      ctx.go('/foralder');
    } catch (error) {
      toast(error.message, 'error');
    }
  });

  el.querySelectorAll('[data-reward-delete]').forEach((button) => {
    button.addEventListener('click', async () => {
      if (!window.confirm('Ta bort belöningen?')) return;
      try {
        await ctx.api.del(`/api/parent/rewards/${button.dataset.rewardDelete}`);
        toast('Belöningen är borttagen.', 'success');
        ctx.go('/foralder');
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });

  el.querySelectorAll('[data-approve]').forEach((button) => {
    button.addEventListener('click', () => decide(ctx, button.dataset.approve, true));
  });
  el.querySelectorAll('[data-reject]').forEach((button) => {
    button.addEventListener('click', () => decide(ctx, button.dataset.reject, false));
  });
}

async function decide(ctx, id, approve) {
  try {
    await ctx.api.post(`/api/parent/requests/${id}/decide`, { approve });
    toast(approve ? 'Belöningen är godkänd.' : 'Förfrågan är avslagen.', approve ? 'success' : '');
    ctx.go('/foralder');
  } catch (error) {
    toast(error.message, 'error');
  }
}
