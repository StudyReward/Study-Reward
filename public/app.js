// Appens skal: laddar innehåll, hanterar inloggning, navigering och rutter.
import { api, ApiError } from './api.js';
import { toast, esc, initials } from './ui.js';
import { authView } from './views/auth.js';
import { startView } from './views/start.js';
import { studyView } from './views/study.js';
import { quizView } from './views/quiz.js';
import { chatView } from './views/chat.js';
import { timerView } from './views/timer.js';
import { adminView } from './views/admin.js';
import { adminMarketplaceView } from './views/admin-marketplace.js';
import { partnersView } from './views/partners.js';
import { accountView } from './views/account.js';
import { gymView } from './views/gym.js';
import { gymQuizView } from './views/gym-quiz.js';
import { premiumView } from './views/premium.js';
import { provView } from './views/prov.js';
import { utvecklingView } from './views/utveckling.js';
import { foralderView } from './views/foralder.js';
import { theoryView } from './views/theory.js';
import { lyssnaView } from './views/lyssna.js';
import { kapitelView } from './views/kapitel.js';
import { initAudio, stopAudio, audioGradeFor } from './audio.js';

const app = document.getElementById('app');

const state = { user: null, profile: null, content: null, ai: null, child: null, subscription: null };

const NAV = [
  { path: '/start', label: 'Hem', icon: '🏠' },
  { path: '/studie', label: 'Studera', icon: '📚' },
  { path: '/lyssna', label: 'Lyssna', icon: '🎧', audioOnly: true },
  { path: '/gymnasiet', label: 'Gymnasiet', icon: '🎓' },
  { path: '/quiz', label: 'Quiz', icon: '🧠', premiumOnly: true },
  { path: '/prov', label: 'Prov', icon: '📝' },
  { path: '/utveckling', label: 'Utveckling', icon: '📈' },
  { path: '/chatt', label: 'Chatt', icon: '💬' },
  { path: '/timer', label: 'Timer', icon: '⏱️' },
  { path: '/partner', label: 'Partner', icon: '🛍️' },
  { path: '/foralder', label: 'Förälder', icon: '👨‍👩‍👧' },
  { path: '/premium', label: 'Premium', icon: '⭐' },
];

const ctx = {
  api,
  state,
  go(path) {
    if (location.hash === `#${path}`) route();
    else location.hash = `#${path}`;
  },
  setBalance(value) {
    document.querySelectorAll('[data-balance]').forEach((el) => {
      el.textContent = new Intl.NumberFormat('sv-SE').format(Number(value) || 0);
    });
  },
  async refreshAll() {
    await loadMe();
    renderShell();
  },
  logout: doLogout,
};

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/start';
  const [pathPart, queryPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  return { parts, query: new URLSearchParams(queryPart || '') };
}

function activePath() {
  const { parts } = parseRoute();
  if (!parts[0]) return '/start';
  // Admin har två egna sidor; markera rätt av dem i menyn.
  if (parts[0] === 'admin' && parts[1]) return `/admin/${parts[1]}`;
  return `/${parts[0]}`;
}

async function loadMe() {
  const me = await api.get('/api/auth/me');
  state.user = me.user;
  state.profile = me.profile;
  state.ai = me.ai;
  state.child = me.child ?? null;
  state.subscription = me.subscription ?? null;
  return me;
}

function navLink(item) {
  return `<a class="nav-link" href="#${item.path}" data-nav="${item.path}">
    <span class="ico">${item.icon}</span><span>${item.label}</span></a>`;
}

function renderShell() {
  const isAdmin = state.user?.role === 'admin';
  const audioGrade = audioGradeFor(state.profile, state.child);
  const showAudio = audioGrade !== null && audioGrade >= 1 && audioGrade <= 3;
  const nav = [
    ...NAV.filter((item) => (!item.premiumOnly || state.subscription?.premium)
      && (!item.audioOnly || showAudio)
      && (!state.child || item.path !== '/premium')),
    ...(isAdmin ? [
      { path: '/admin', label: 'Admin', icon: '🛠️' },
      { path: '/admin/partner', label: 'Partneradmin', icon: '🏬' },
    ] : []),
  ];
  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand"><a href="#/start"><img src="/assets/logo.png" alt="Study Reward"></a></div>
        <nav class="side-nav">${nav.map(navLink).join('')}</nav>
        <div class="side-bottom">
          <div class="points-pill">
            <span>⭐ Poäng</span>
            <span data-balance>0</span>
          </div>
          <div class="side-user">
            <div class="avatar">${esc(initials(state.user?.name || state.user?.email))}</div>
            <div class="meta">
              <b>${esc(state.user?.name || 'Elev')}</b>
              ${state.child
                ? `<span>Barnprofil · Årskurs ${esc(state.child.grade)} · <a href="#/foralder">Byt</a></span>`
                : state.profile?.accountType === 'parent'
                  ? '<span>Förälder · <a href="#/foralder">Mina barn</a></span>'
                  : state.profile?.track === 'gym'
                  ? `<span>${esc(state.profile.program || 'Gymnasiet')} · ${esc(state.profile.scope || '')} · <a href="#/konto">Konto</a></span>`
                  : `<span>Årskurs ${esc(state.profile?.scope || '')} · <a href="#/konto">Konto</a></span>`}
              ${state.child
                ? ''
                : state.subscription?.premium ? '<span style="color:var(--green);font-weight:700">Premium</span>' : '<a href="#/premium" style="font-size:11px;font-weight:700">Uppgradera</a>'}
            </div>
          </div>
        </div>
      </aside>
      <div>
        <header class="mobile-head">
          <a href="#/start"><img src="/assets/logo.png" alt="Study Reward"></a>
          <div class="mobile-head-actions">
            <div class="points-pill"><span>⭐</span><span data-balance>0</span></div>
            <a class="mobile-account" href="#/konto" aria-label="Konto">👤</a>
          </div>
        </header>
        <main class="main">
          ${state.child ? `<div class="child-banner">
            <span>Du är inne på <b>${esc(state.child.name)}</b>s profil (årskurs ${esc(state.child.grade)}). Poängen sparas på barnprofilen.</span>
            <button class="btn btn-ghost btn-sm" id="leave-child">Till vuxens konto</button>
          </div>` : ''}
          <div id="view"><div class="boot">Laddar …</div></div>
        </main>
      </div>
    </div>
    <nav class="bottom-nav" aria-label="Huvudnavigering">
      ${nav.map((item) => `<a href="#${item.path}" data-nav="${item.path}" aria-label="${item.label}"><span class="ico" aria-hidden="true">${item.icon}</span><span class="label">${item.label}</span></a>`).join('')}
    </nav>`;

  document.getElementById('logout')?.addEventListener('click', (event) => {
    event.preventDefault();
    doLogout();
  });
  document.getElementById('leave-child')?.addEventListener('click', async () => {
    // Att lämna barnläget ger full tillgång till vuxens konto och kräver därför
    // förälderns lösenord, som kontrolleras på servern.
    const password = prompt('Bekräfta med förälderns lösenord för att gå till vuxens konto:');
    if (!password) return;
    try {
      await api.post('/api/parent/active-child', { password });
      await ctx.refreshAll();
    } catch (error) {
      toast(error.message, 'error');
    }
  });
  refreshBalance();
  route();
}

async function refreshBalance() {
  try {
    const data = await api.get('/api/points');
    ctx.setBalance(data.total);
  } catch {
    /* ignoreras – visas nästa gång */
  }
}

function updateNav() {
  const current = activePath();
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const isActive = link.dataset.nav === current;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function errorView(error) {
  const box = document.createElement('div');
  box.className = 'empty';
  box.innerHTML = `<h3>Något gick fel</h3><p>${esc(error.message || 'Försök igen om en stund.')}</p>
    <button class="btn btn-primary" id="retry">Försök igen</button>`;
  box.querySelector('#retry').addEventListener('click', () => route());
  return box;
}

async function route() {
  const viewEl = document.getElementById('view');
  if (!viewEl) return;
  if (!state.user) { renderAuth(); return; }
  stopAudio();
  const { parts, query } = parseRoute();
  updateNav();
  try {
    let node;
    if (!parts.length || parts[0] === 'start') node = await startView(ctx);
    else if (parts[0] === 'studie' && !ctx.state.child && ctx.state.profile?.track === 'gym' && !parts[1]) node = await gymView(ctx, ['gymnasiet'], query);
    else if (parts[0] === 'studie') node = await studyView(ctx, parts, query);
    else if (parts[0] === 'kapitel') node = await kapitelView(ctx, parts);
    else if (parts[0] === 'lyssna') node = await lyssnaView(ctx, query);
    else if (parts[0] === 'gymnasiet' && ctx.state.child) node = await studyView(ctx, ['studie'], query);
    else if (parts[0] === 'gymnasiet') node = await gymView(ctx, parts, query);
    else if (parts[0] === 'gymnasiequiz') node = await gymQuizView(ctx, query);
    else if (parts[0] === 'teori') node = await theoryView(ctx, parts, query);
    else if (parts[0] === 'quiz') node = await quizView(ctx, query);
    else if (parts[0] === 'prov') node = await provView(ctx, query);
    else if (parts[0] === 'utveckling') node = await utvecklingView(ctx);
    else if (parts[0] === 'foralder') node = await foralderView(ctx);
    else if (parts[0] === 'premium') node = await premiumView(ctx, query);
    else if (parts[0] === 'chatt') node = await chatView(ctx, query);
    else if (parts[0] === 'timer') node = await timerView(ctx);
    else if (parts[0] === 'partner') node = await partnersView(ctx);
    else if (parts[0] === 'admin') node = parts[1] === 'partner' ? await adminMarketplaceView(ctx) : await adminView(ctx);
    // Konto- och premiumsidorna visar vuxens uppgifter. I barnläget finns de
    // inte; barnet har sin egen sida i stället.
    else if (parts[0] === 'konto' && !ctx.state.child) node = await accountView(ctx);
    else if ((parts[0] === 'konto' || parts[0] === 'premium') && ctx.state.child) node = await foralderView(ctx);
    else node = errorView(new Error('Sidan finns inte.'));
    viewEl.replaceChildren(node);
    window.scrollTo({ top: 0 });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      state.user = null;
      renderAuth();
      return;
    }
    viewEl.replaceChildren(errorView(error));
  }
}

function renderAuth() {
  app.replaceChildren(authView(ctx, async () => {
    await loadMe();
    // Föräldrakonton börjar på Förälder-sidan. En gymnasieelev som ännu inte
    // valt program börjar i programväljaren i stället för på en tom startsida.
    if (state.profile?.accountType === 'parent') location.hash = '#/foralder';
    else if (state.profile?.track === 'gym' && !state.profile.program) location.hash = '#/gymnasiet';
    renderShell();
  }));
}

async function doLogout() {
  try { await api.post('/api/auth/logout'); } catch { /* ignoreras */ }
  state.user = null;
  state.profile = null;
  toast('Du är utloggad.');
  renderAuth();
}

async function boot() {
  initAudio();
  try {
    const [content, me] = await Promise.all([api.get('/api/content'), api.get('/api/auth/me')]);
    state.content = content;
    state.user = me.user;
    state.profile = me.profile;
    state.ai = me.ai;
    state.child = me.child ?? null;
    state.subscription = me.subscription ?? null;
    if (!me.user) renderAuth();
    else renderShell();
  } catch (error) {
    app.innerHTML = `<div class="empty" style="margin:60px auto;max-width:520px">
      <h3>Kunde inte starta Study Reward</h3><p>${esc(error.message)}</p>
      <button class="btn btn-primary" id="boot-reload">Ladda om</button></div>`;
    app.querySelector('#boot-reload')?.addEventListener('click', () => location.reload());
  }
}

window.addEventListener('hashchange', () => {
  if (state.user) route();
  // Återställnings- och verifieringslänkar ska fungera även när ingen är inloggad.
  else if (/^#\/(aterstall|verifiera)/.test(location.hash)) renderAuth();
});

boot();
