// Kontosidan: årskursval och kontohantering för grundskolan.
import { esc, toast } from '../ui.js';
import { icon } from '../icons.js';

export async function accountView(ctx) {
  const content = ctx.state.content;
  const data = await ctx.api.get('/api/profile');
  const profile = data.profile;
  ctx.state.profile = profile;

  const el = document.createElement('div');
  const isParent = profile.accountType === 'parent';
  const schoolSection = isParent ? `
      <section class="card account-card">
        <h2>Förälderkonto</h2>
        <p class="muted small" style="margin-top:-4px">Du är registrerad som förälder. På startsidan ser du dina barns konton, utveckling och belöningar.</p>
        <a class="btn btn-primary" href="#/start" style="margin-top:12px">Till startsidan</a>
      </section>` : `
      <section class="card account-card">
        <h2>Skolnivå</h2>
        <div class="gym-chips" style="margin-top:8px">
          <button type="button" class="chip ${profile.track === 'gym' ? '' : 'active'}" id="show-grund">Grundskolan</button>
          <button type="button" class="chip ${profile.track === 'gym' ? 'active' : ''}" id="show-gym">Gymnasiet</button>
        </div>
      </section>

      ${profile.track === 'gym' ? `
      <section class="card account-card">
        <h2>Ditt gymnasieval</h2>
        <p class="muted small" style="margin-top:-4px">Program, inriktning och studieår sparas på kontot och finns kvar efter utloggning.</p>
        <p style="margin:12px 0 0"><b>${esc(profile.programName || profile.program || 'Välj program')}</b></p>
        <p class="muted small" style="margin:2px 0 0">${esc(profile.inriktningName || 'Ingen inriktning')} · ${esc(profile.scope || 'GY1')}</p>
        <a class="btn btn-primary" href="#/gymnasiet/${esc(profile.program || '')}?year=${esc(profile.scope || 'GY1')}" style="margin-top:12px">Byt program eller inriktning</a>
      </section>` : `
      <section class="card account-card">
        <h2>Årskurs</h2>
        <p class="muted small" style="margin-top:-4px">Välj årskurs 1–9. Lektioner, övningar och quiz anpassas direkt.</p>
        <div class="grade-grid" id="grade-grid" style="margin-top:12px">${content.grades.map((g) => `
          <button type="button" class="chip ${String(g.grade) === String(profile.scope) ? 'active' : ''}" data-grade="${g.grade}">Årskurs ${g.grade}</button>`).join('')}
        </div>
        <p class="muted tiny" style="margin:16px 0 0">Du går i årskurs ${esc(profile.scope)}.</p>
      </section>`}`;
  el.innerHTML = `
    <div class="page account-page">
      <p class="eyebrow"><a href="#/start">Hem</a> / Konto</p>
      <header class="page-head">
        <div>
          <h1>Ditt konto</h1>
          <p class="muted">Ändra din nivå eller hantera kontot. Innehållet anpassas direkt.</p>
        </div>
      </header>

      ${schoolSection}

      <section class="card account-card">
        <h2>${isParent ? 'Profil och Premium' : 'Profil, Premium och Föräldrar'}</h2>
        <p class="muted small" style="margin-top:-4px">${isParent ? 'Prenumerationen finns här i profilen.' : 'Prenumerationen och föräldrafunktionen finns här i profilen.'}</p>
        <div class="profile-links">
          <a class="profile-link" href="#/premium"><b>${icon('star')} Premium</b><span>Prenumeration, kvitton och aktiveringskod.</span></a>
          ${isParent ? '' : `<a class="profile-link" href="#/foralder"><b>${icon('users-round')} Föräldrar</b><span>Barnprofiler, belöningar och godkännanden.</span></a>`}
        </div>
      </section>

      <section class="card account-card">
        <h2>Uppgifter</h2>
        <div class="between" style="align-items:flex-start">
          <div>
            <b>${esc(data.user?.name || 'Elev')}</b>
            <div class="muted small">${esc(data.user?.email || '')}</div>
          </div>
          <button class="btn btn-ghost btn-sm" id="logout">Logga ut</button>
        </div>
        <hr class="divider">
        <button class="btn btn-ghost btn-sm" id="delete-account">Radera mitt konto</button>
      </section>
    </div>`;

  el.querySelector('#show-gym')?.addEventListener('click', () => ctx.go('/gymnasiet'));

  el.querySelector('#show-grund')?.addEventListener('click', async () => {
    if (profile.track !== 'gym') return;
    try {
      await ctx.api.put('/api/profile', { track: 'grund', scope: '7' });
      toast('Du är tillbaka i grundskolan.');
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  });

  const switchGrade = async (scope) => {
    try {
      await ctx.api.put('/api/profile', { track: 'grund', scope });
      toast('Årskursen är uppdaterad.');
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  };

  el.querySelectorAll('[data-grade]').forEach((button) => {
    button.addEventListener('click', () => switchGrade(button.dataset.grade));
  });

  el.querySelector('#logout').addEventListener('click', () => ctx.logout());

  el.querySelector('#delete-account').addEventListener('click', async () => {
    if (!confirm('Vill du radera ditt konto? Alla poäng, quizresultat och belöningar tas bort och går inte att återställa.')) return;
    // Raderingen kräver lösenordet igen: en kvarglömd session räcker inte.
    const password = prompt('Bekräfta med ditt lösenord för att radera kontot:');
    if (!password) return;
    try {
      await ctx.api.del('/api/auth/account', { password });
      ctx.state.user = null;
      toast('Ditt konto är raderat.');
      location.hash = '#/start';
      location.reload();
    } catch (error) {
      toast(error.message, 'error');
    }
  });

  return el;
}
