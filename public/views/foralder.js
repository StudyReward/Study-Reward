// Föräldrafunktionen (årskurs 1–6): barnprofiler, belöningar och godkännanden.
import { esc, fmtDate, fmtPoints, toast } from '../ui.js';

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

// ---------------------------------------------------------------- förälderns tre delar
// Föräldrakontot ser bara Hem (barnens översikt), Utveckling (barnets
// studieframsteg) och Belöningar (barnets belöningar och förfrågningar).

function parentActivityStatus(activity = {}) {
  const last = activity.lastActiveAt;
  if (!last) return { text: 'Ingen aktivitet än', tone: 'gray' };
  const diff = Date.now() - new Date(last).getTime();
  if (Number.isFinite(diff) && diff < 24 * 60 * 60 * 1000) return { text: 'Aktiv idag', tone: 'green' };
  if (Number.isFinite(diff) && diff < 7 * 24 * 60 * 60 * 1000) return { text: 'Aktiv denna vecka', tone: 'green' };
  return { text: `Senast aktiv ${fmtDate(last)}`, tone: 'gray' };
}

function selectedChild(children, query) {
  const wanted = query?.get ? query.get('child') : '';
  return children.find((child) => child.id === wanted) || children[0] || null;
}

function childPicker(children, selectedId, path) {
  if (children.length <= 1) return '';
  return `
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px" role="navigation" aria-label="Välj barn">
      ${children.map((child) => `<a class="btn ${child.id === selectedId ? 'btn-primary' : 'btn-ghost'} btn-sm" href="#${path}?child=${encodeURIComponent(child.id)}">${esc(child.name)} · åk ${esc(child.grade)}</a>`).join('')}
    </div>`;
}

function bindChildCards(el, ctx) {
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
        await ctx.refreshAll();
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
        await ctx.refreshAll();
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });
}

// Startsidan för föräldrakontot: översikt över kopplade barns konton.
export async function parentHomeView(ctx) {
  const data = await ctx.api.get('/api/parent');
  const parentName = ctx.state.user?.name || 'förälder';
  const pendingCount = data.requests.filter((request) => request.status === 'pending').length;
  const totalPoints = data.children.reduce((sum, child) => sum + Number(child.points || 0), 0);
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Förälder</p>
          <h1>Hej ${esc(parentName)}!</h1>
          <p class="muted">Översikt över dina barns konton: namn, aktivitet och poäng.</p>
        </div>
        <span class="badge green">Förälder</span>
      </header>

      <div class="hub-stats" style="margin-bottom:18px">
        <div><span class="hub-stat-v">${data.children.length}</span><span class="hub-stat-k">barnprofiler</span></div>
        <div><span class="hub-stat-v">${fmtPoints(totalPoints)}</span><span class="hub-stat-k">poäng totalt</span></div>
        <div><span class="hub-stat-v">${pendingCount}</span><span class="hub-stat-k">väntar på beslut</span></div>
      </div>

      <section class="card" style="margin-bottom:18px">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Mina barn</h2>
          <span class="muted small">${data.children.length} av ${data.maxChildren}</span>
        </div>
        ${data.children.length ? `<div class="grid three">
          ${data.children.map((child) => {
            const activity = child.activity || {};
            const status = parentActivityStatus(activity);
            return `
            <div class="card child-card">
              <div class="between"><b>${esc(child.name)}</b><span class="badge">Årskurs ${esc(child.grade)}</span></div>
              <div class="child-points">${fmtPoints(child.points)} p</div>
              <div class="row" style="gap:6px;margin-bottom:10px;flex-wrap:wrap">
                <span class="badge ${status.tone}">${esc(status.text)}</span>
                ${activity.answered !== undefined ? `<span class="badge gray">${fmtPoints(activity.answered)} svar · ${activity.percent ?? 0}% rätt</span>` : ''}
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <a class="btn btn-ghost btn-sm" href="#/utveckling?child=${encodeURIComponent(child.id)}">Utveckling</a>
                <a class="btn btn-ghost btn-sm" href="#/belonningar?child=${encodeURIComponent(child.id)}">Belöningar</a>
              </div>
              <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
                <button class="btn btn-primary btn-sm" data-switch="${esc(child.id)}">Studera som ${esc(child.name)}</button>
                <select data-grade="${esc(child.id)}" style="width:auto;padding:7px 9px;font-size:12.5px" aria-label="Årskurs för ${esc(child.name)}">
                  ${data.allowedGrades.map((grade) => `<option value="${grade}" ${grade === child.grade ? 'selected' : ''}>Åk ${grade}</option>`).join('')}
                </select>
                <button class="btn btn-ghost btn-sm" data-delete="${esc(child.id)}">Ta bort</button>
              </div>
            </div>`;
          }).join('')}
        </div>` : '<p class="muted small">Inga barnprofiler ännu. Lägg till ett barn nedan för att komma igång.</p>'}
        ${data.children.length < data.maxChildren ? `
        <form class="row" id="child-form" style="margin-top:14px;align-items:flex-end">
          <label class="field" style="flex:1;margin:0"><span>Barnets namn</span><input type="text" id="child-name" maxlength="40" placeholder="t.ex. Alva"></label>
          <label class="field" style="margin:0"><span>Årskurs</span><select id="child-grade">${data.allowedGrades.map((grade) => `<option value="${grade}">Årskurs ${grade}</option>`).join('')}</select></label>
          <button class="btn btn-secondary" type="submit">Lägg till barnprofil</button>
        </form>` : '<p class="muted tiny" style="margin-top:12px">Du har nått gränsen på fem barnprofiler.</p>'}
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
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  });
  bindChildCards(el, ctx);
  return el;
}

// Utveckling för föräldrakontot: barnets studieframsteg och statistik.
export async function parentProgressView(ctx, query) {
  const parent = await ctx.api.get('/api/parent');
  const selected = selectedChild(parent.children, query);
  const el = document.createElement('div');
  if (!selected) {
    el.innerHTML = `
      <div class="page">
        <header class="page-head"><div><p class="eyebrow">Utveckling</p><h1>Utveckling</h1><p class="muted">Lägg till en barnprofil för att följa studieframstegen.</p></div></header>
        <div class="empty"><h3>Inga barnprofiler ännu</h3><p>Skapa en barnprofil på startsidan först.</p><a class="btn btn-primary" href="#/start">Till startsidan</a></div>
      </div>`;
    return el;
  }

  const data = await ctx.api.get(`/api/progress?childId=${encodeURIComponent(selected.id)}`);
  const status = parentActivityStatus(selected.activity || {});
  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Utveckling</p>
          <h1>${esc(selected.name)}s utveckling</h1>
          <p class="muted">Studieframsteg och statistik för ${esc(selected.name)}, årskurs ${esc(selected.grade)}.</p>
        </div>
        <span class="badge ${status.tone}">${esc(status.text)}</span>
      </header>

      ${childPicker(parent.children, selected.id, '/utveckling')}

      <div class="hub-stats" style="margin-bottom:18px">
        <div><span class="hub-stat-v">${fmtPoints(data.balance)}</span><span class="hub-stat-k">poäng</span></div>
        <div><span class="hub-stat-v">${fmtPoints(data.answered)}</span><span class="hub-stat-k">besvarade frågor</span></div>
        <div><span class="hub-stat-v">${data.percent}%</span><span class="hub-stat-k">rätt svar</span></div>
        <div><span class="hub-stat-v">${data.exams.length}</span><span class="hub-stat-k">prov</span></div>
      </div>

      <div class="grid two" style="margin-bottom:18px">
        <section class="card">
          <h3>Starkaste ämnen</h3>
          ${data.strongest.length ? data.strongest.map((subject) => `
            <div class="between" style="margin-top:10px">
              <span>${esc(subject.name)}</span><span class="badge green">${subject.percent}%</span>
            </div>`).join('') : `<p class="muted small">${esc(selected.name)} behöver svara på fler frågor innan styrkorna syns här.</p>`}
        </section>
        <section class="card">
          <h3>Områden att träna mer på</h3>
          ${data.weakest.length ? data.weakest.map((subject) => `
            <div class="between" style="margin-top:10px">
              <span>${esc(subject.name)}</span><span class="badge gold">${subject.percent}%</span>
            </div>`).join('') : `<p class="muted small">Inget område sticker ut som svagt ännu.</p>`}
        </section>
      </div>

      ${data.timeline.length ? `
      <section class="card" style="margin-bottom:18px">
        <h3>Senaste två veckorna</h3>
        <div class="timeline">
          ${data.timeline.map((day) => {
            const max = Math.max(...data.timeline.map((item) => item.total), 1);
            return `<div class="timeline-col" title="${day.day}: ${day.correct}/${day.total} rätt">
              <div class="timeline-bar"><i style="height:${Math.max(6, Math.round((day.total / max) * 100))}%;background:${day.total ? 'linear-gradient(180deg,var(--pink),var(--berry))' : 'var(--line)'}"></i></div>
              <span class="tiny muted">${day.day.slice(8)}</span>
            </div>`;
          }).join('')}
        </div>
      </section>` : ''}

      <section class="card" style="margin-bottom:18px">
        <div class="between" style="margin-bottom:8px">
          <h3 style="margin:0">Resultat per ämne</h3>
          <span class="muted small">${data.subjects.length} ämnen med svar</span>
        </div>
        ${data.subjects.length ? `<div class="stack">
          ${data.subjects.map((subject) => `
            <details class="subject-result">
              <summary>
                <span><b>${esc(subject.name)}</b> <span class="muted small">${subject.correct}/${subject.total} rätt</span></span>
                <span class="badge ${subject.percent >= 75 ? 'green' : subject.percent >= 50 ? 'gold' : 'gray'}">${subject.percent}%</span>
              </summary>
              <div class="stack" style="margin-top:10px">
                ${(subject.chapters?.length ? subject.chapters : [{ key: null, title: null, areas: subject.areas }]).map((chapter) => `
                  <div class="chapter-progress">
                    ${chapter.title ? `
                      <div class="between">
                        <b class="small">${esc(chapter.title)}</b>
                        <span class="muted tiny">${chapter.correct}/${chapter.total} · ${chapter.percent}%</span>
                      </div>
                      <div class="progress" style="margin-top:4px"><i style="width:${chapter.percent}%"></i></div>` : ''}
                    <div class="stack" style="margin-top:6px;padding-left:10px;border-left:2px solid var(--line)">
                      ${chapter.areas.map((area) => `
                        <div>
                          <div class="between">
                            <span class="small">${esc(area.title)}</span>
                            <span class="muted tiny">${area.correct}/${area.total} · ${area.percent}%</span>
                          </div>
                          <div class="progress" style="margin-top:4px"><i style="width:${area.percent}%"></i></div>
                        </div>`).join('')}
                    </div>
                  </div>`).join('')}
              </div>
            </details>`).join('')}
        </div>` : `<p class="muted small">${esc(selected.name)} har inte svarat på några frågor ännu.</p>`}
      </section>

      <section class="card" style="margin-bottom:18px">
        <h3>Genomförda prov</h3>
        ${data.exams.length ? `<div class="stack">
          ${data.exams.map((exam) => `
            <div class="between" style="border-bottom:1px solid var(--line);padding-bottom:8px">
              <div><b>${esc(exam.subject)}</b><div class="muted tiny">${esc(exam.title)} · ${fmtDate(exam.submittedAt)}${exam.autoSubmitted ? ' · tiden tog slut' : ''}</div></div>
              <span class="badge ${exam.percent >= 75 ? 'green' : 'gray'}">${exam.score}/${exam.total} · ${exam.percent}%</span>
            </div>`).join('')}
        </div>` : '<p class="muted small">Inga prov ännu.</p>'}
      </section>

      <section class="card">
        <h3>Rekommendationer</h3>
        <ul class="check-list">${data.recommendations.map((tip) => `<li>${esc(tip)}</li>`).join('')}</ul>
      </section>
    </div>`;
  return el;
}

// Belöningar för föräldrakontot: barnets belöningar, låsta/upplåsta förmåner,
// förfrågningar och möjligheten att skapa och ta bort belöningar.
export async function parentRewardsView(ctx, query) {
  const data = await ctx.api.get('/api/parent');
  const selected = selectedChild(data.children, query);
  const el = document.createElement('div');
  if (!selected) {
    el.innerHTML = `
      <div class="page">
        <header class="page-head"><div><p class="eyebrow">Belöningar</p><h1>Belöningar</h1><p class="muted">Lägg till en barnprofil för att skapa och följa belöningar.</p></div></header>
        <div class="empty"><h3>Inga barnprofiler ännu</h3><p>Skapa en barnprofil på startsidan först.</p><a class="btn btn-primary" href="#/start">Till startsidan</a></div>
      </div>`;
    return el;
  }

  const rewards = data.rewards.filter((reward) => reward.childId === selected.id);
  const requests = data.requests.filter((request) => request.childId === selected.id);
  const pending = requests.filter((request) => request.status === 'pending');
  const unlockedCount = rewards.filter((reward) => selected.points >= reward.pointsCost).length;
  const lockedCount = rewards.length - unlockedCount;
  const pendingFor = (rewardId) => pending.find((request) => request.rewardId === rewardId);
  const lastDecisionFor = (rewardId) => requests.find((request) => request.rewardId === rewardId && request.status !== 'pending');

  el.innerHTML = `
    <div class="page">
      <header class="page-head">
        <div>
          <p class="eyebrow">Belöningar</p>
          <h1>${esc(selected.name)}s belöningar</h1>
          <p class="muted">Se vilka belöningar ${esc(selected.name)} har låst upp, vänta på beslut och skapa nya belöningar.</p>
        </div>
        <div class="card" style="padding:14px 20px;text-align:right">
          <div class="muted tiny">${esc(selected.name)}s poäng</div>
          <div style="font-size:28px;font-weight:800;color:var(--berry)">${fmtPoints(selected.points)}</div>
        </div>
      </header>

      ${childPicker(data.children, selected.id, '/belonningar')}

      <div class="hub-stats" style="margin-bottom:18px">
        <div><span class="hub-stat-v">${rewards.length}</span><span class="hub-stat-k">belöningar</span></div>
        <div><span class="hub-stat-v">${unlockedCount}</span><span class="hub-stat-k">upplåsta</span></div>
        <div><span class="hub-stat-v">${lockedCount}</span><span class="hub-stat-k">låsta</span></div>
        <div><span class="hub-stat-v">${pending.length}</span><span class="hub-stat-k">väntar på beslut</span></div>
      </div>

      <section style="margin-bottom:22px">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Belöningar</h2>
          <span class="muted small">${rewards.length} totalt</span>
        </div>
        ${rewards.length ? `<div class="grid offers">
          ${rewards.map((reward) => {
            const unlocked = selected.points >= reward.pointsCost;
            const missing = Math.max(0, reward.pointsCost - selected.points);
            const waiting = pendingFor(reward.id);
            const decided = lastDecisionFor(reward.id);
            return `<div class="card offer-card">
              <div class="between"><b>${esc(reward.name)}</b><span class="badge ${unlocked ? 'green' : 'gray'}">${unlocked ? 'Upplåst' : 'Låst'}</span></div>
              <p class="muted small" style="margin:6px 0">${esc(reward.description)}</p>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <span class="badge">${fmtPoints(reward.pointsCost)} p</span>
                ${waiting ? '<span class="badge gold">Väntar på beslut</span>' : ''}
                ${!waiting && decided ? `<span class="badge ${decided.status === 'approved' ? 'green' : 'gray'}">${decided.status === 'approved' ? 'Godkänd' : 'Avslagen'}</span>` : ''}
              </div>
              <p class="muted tiny" style="margin:8px 0">${unlocked
                ? `${esc(selected.name)} har tillräckligt med poäng och kan begära belöningen.`
                : `${esc(selected.name)} behöver ${fmtPoints(missing)} poäng till.`}</p>
              <button class="btn btn-ghost btn-sm" data-reward-delete="${esc(reward.id)}">Ta bort</button>
            </div>`;
          }).join('')}
        </div>` : `<p class="muted small">Inga belöningar ännu för ${esc(selected.name)}. Skapa en nedan.</p>`}
      </section>

      <section class="card" style="margin-bottom:18px">
        <h2>Skapa belöning</h2>
        <p class="muted small">Bestäm vad belöningen är och hur många poäng den kostar. Barnet kan be om belöningen – du godkänner eller avslår.</p>
        <form class="row" id="reward-form" style="align-items:flex-end">
          <label class="field" style="margin:0"><span>Barn</span><select id="reward-child">${data.children.map((child) => `<option value="${esc(child.id)}" ${child.id === selected.id ? 'selected' : ''}>${esc(child.name)}</option>`).join('')}</select></label>
          <label class="field" style="flex:1;margin:0"><span>Belöning</span><input type="text" id="reward-name" maxlength="60" placeholder="t.ex. Glass"></label>
          <label class="field" style="flex:1;margin:0"><span>Beskrivning</span><input type="text" id="reward-desc" maxlength="300" placeholder="t.ex. En glass efter maten"></label>
          <label class="field" style="margin:0"><span>Poäng</span><input type="number" id="reward-cost" min="1" max="100000" value="50"></label>
          <button class="btn btn-primary" type="submit">Skapa</button>
        </form>
      </section>

      <section class="card">
        <div class="between" style="margin-bottom:10px">
          <h2 style="margin:0">Förfrågningar</h2>
          <span class="badge ${pending.length ? 'gold' : 'gray'}">${pending.length} väntar</span>
        </div>
        ${requests.length ? `<div class="stack">
          ${requests.map((request) => `
            <div class="between" style="border:1px solid var(--line);border-radius:14px;padding:12px 14px">
              <div><b>${esc(request.rewardName)}</b>
                <div class="muted tiny">${fmtPoints(request.pointsSpent || 0)} p · ${request.status === 'pending' ? 'väntar på ditt beslut' : request.status === 'approved' ? 'godkänd' : 'avslagen'}</div>
              </div>
              ${request.status === 'pending' ? `<div class="row" style="gap:6px">
                <button class="btn btn-primary btn-sm" data-approve="${esc(request.id)}">Godkänn</button>
                <button class="btn btn-ghost btn-sm" data-reject="${esc(request.id)}">Avslå</button>
              </div>` : `<span class="badge ${request.status === 'approved' ? 'green' : 'gray'}">${request.status === 'approved' ? 'Godkänd' : 'Avslagen'}</span>`}
            </div>`).join('')}
        </div>` : `<p class="muted small">Inga förfrågningar från ${esc(selected.name)} ännu.</p>`}
      </section>
    </div>`;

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
      await ctx.refreshAll();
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
        await ctx.refreshAll();
      } catch (error) {
        toast(error.message, 'error');
      }
    });
  });

  const decide = async (id, approve) => {
    try {
      await ctx.api.post(`/api/parent/requests/${id}/decide`, { approve });
      toast(approve ? 'Belöningen är godkänd.' : 'Förfrågan är avslagen.', approve ? 'success' : '');
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  };
  el.querySelectorAll('[data-approve]').forEach((button) => {
    button.addEventListener('click', () => decide(button.dataset.approve, true));
  });
  el.querySelectorAll('[data-reject]').forEach((button) => {
    button.addEventListener('click', () => decide(button.dataset.reject, false));
  });
  return el;
}
