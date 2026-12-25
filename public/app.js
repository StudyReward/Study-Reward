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
import { utvecklingView, progressView } from './views/utveckling.js';
import { foralderView, parentHomeView, parentProgressView, parentRewardsView } from './views/foralder.js';
import { theoryView } from './views/theory.js';
import { lyssnaView } from './views/lyssna.js';
import { kapitelView } from './views/kapitel.js';
import { initAudio, stopAudio, setAudioEnabled, audioEnabledFor } from './audio.js';
import { icon, initIcons } from './icons.js';

const app = document.getElementById('app');

const state = { user: null, profile: null, content: null, ai: null, child: null, subscription: null };

// Bottenmenyn har bara fyra huvuddelar. Gymnasiet, quiz, prov, chatt, timer,
// partner, förälder och premium nås inifrån respektive del eller via profilen.
const NAV = [
  { path: '/start', label: 'Hem', icon: 'house' },
  { path: '/studie', label: 'Studera', icon: 'library' },
  { path: '/utveckling', label: 'Utveckling', icon: 'chart-no-axes-combined' },
  { path: '/belonningar', label: 'Belöningar', icon: 'gift' },
];

// Föräldrakontot har exakt tre delar: Hem, Utveckling och Belöningar.
// Studera visas bara för elevkonton och för barn i barnläget.
const PARENT_NAV = [
  { path: '/start', label: 'Hem', icon: 'house' },
  { path: '/utveckling', label: 'Utveckling', icon: 'chart-no-axes-combined' },
  { path: '/belonningar', label: 'Belöningar', icon: 'gift' },
];

/** Sant när ett föräldrakonto är i föräldraläget, inte i ett barns profil. */
function isParentAccount() {
  return state.profile?.accountType === 'parent' && !state.child;
}

// Lyssna och lär är en genväg inuti Studera. Rutten finns kvar men posten
// visas aldrig som ett eget menyval.
const STUDY_SHORTCUTS = [
  { path: '/lyssna', label: 'Lyssna och lär', icon: 'headphones' },
];

const ctx = {
  api,
  state,
  shortcuts: [],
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

// Sidor som hör till en av de fyra huvuddelarna markerar rätt menyval.
const SECTION_OF = {
  start: '/start',
  studie: '/studie', kapitel: '/studie', teori: '/studie', lyssna: '/studie',
  quiz: '/studie', gymnasiet: '/studie', gymnasiequiz: '/studie',
  utveckling: '/utveckling', prov: '/utveckling', chatt: '/utveckling', timer: '/utveckling',
  belonningar: '/belonningar', partner: '/belonningar',
};

function activePath() {
  const { parts } = parseRoute();
  if (!parts[0]) return '/start';
  // Admin har två egna sidor; markera rätt av dem i menyn.
  if (parts[0] === 'admin' && parts[1]) return `/admin/${parts[1]}`;
  return SECTION_OF[parts[0]] || `/${parts[0]}`;
}

async function loadMe() {
  const me = await api.get('/api/auth/me');
  state.user = me.user;
  state.profile = me.profile;
  state.ai = me.ai;
  state.child = me.child ?? null;
  state.subscription = me.subscription ?? null;
  // Ljudfunktionen följer elevens sparade årskurs, inte sidan eller menyn.
  setAudioEnabled(audioEnabledFor(state.profile, state.child));
  return me;
}

function navLink(item) {
  return `<a class="nav-link" href="#${item.path}" data-nav="${item.path}">
    <span class="ico">${icon(item.icon)}</span><span>${item.label}</span></a>`;
}

function bottomNavLink(item) {
  return `<a href="#${item.path}" data-nav="${item.path}" aria-label="${item.label}"><span class="ico" aria-hidden="true">${icon(item.icon)}</span><span class="label">${item.label}</span></a>`;
}

// Profilmenyn i övre högra hörnet. Konto, Premium och Föräldrar bor här i
// stället för som egna menyval.
function profileMenu(isAdmin) {
  const parentMode = isParentAccount();
  const name = state.child?.name || state.user?.name || 'Elev';
  const meta = state.child
    ? `Barnprofil · Årskurs ${esc(state.child.grade)}`
    : state.profile?.accountType === 'parent'
      ? 'Förälder'
      : state.profile?.track === 'gym'
        ? `${esc(state.profile.programName || state.profile.program || 'Gymnasiet')} · ${esc(state.profile.scope || '')}`
        : `Årskurs ${esc(state.profile?.scope || '')}`;
  return `
    <div class="profile-wrap">
      <button type="button" class="profile-btn" data-profile-btn aria-haspopup="menu" aria-expanded="false" aria-label="Profil, konto och inställningar">
        <span class="avatar">${esc(initials(state.user?.name || state.user?.email))}</span>
      </button>
      <div class="profile-menu" data-profile-menu role="menu" hidden>
        <div class="profile-menu-head">
          <b>${esc(name)}</b>
          <span>${meta}</span>
        </div>
        <a role="menuitem" href="#/konto">Konto och profil</a>
        ${state.child ? '' : '<a role="menuitem" href="#/premium">Premium och prenumeration</a>'}
        ${parentMode ? '' : '<a role="menuitem" href="#/foralder">Föräldrar</a>'}
        ${isAdmin ? '<a role="menuitem" href="#/admin">Admin</a><a role="menuitem" href="#/admin/partner">Partneradmin</a>' : ''}
        <button type="button" role="menuitem" class="profile-logout" data-profile-logout>Logga ut</button>
      </div>
    </div>`;
}

function closeProfileMenus() {
  document.querySelectorAll('[data-profile-menu]').forEach((menu) => { menu.hidden = true; });
  document.querySelectorAll('[data-profile-btn]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
}

function bindProfileMenus() {
  document.querySelectorAll('[data-profile-btn]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const menu = button.parentElement.querySelector('[data-profile-menu]');
      const open = menu.hidden;
      closeProfileMenus();
      menu.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    });
  });
  document.querySelectorAll('[data-profile-logout]').forEach((button) => {
    button.addEventListener('click', () => doLogout());
  });
}

function renderShell() {
  const isAdmin = state.user?.isAdmin === true;
  const parentMode = isParentAccount();
  const nav = parentMode ? PARENT_NAV : NAV;
  const showAudio = !parentMode && audioEnabledFor(state.profile, state.child);
  ctx.shortcuts = showAudio ? STUDY_SHORTCUTS : [];
  const adminNav = isAdmin ? [
    { path: '/admin', label: 'Admin', icon: 'wrench' },
    { path: '/admin/partner', label: 'Partneradmin', icon: 'store' },
  ] : [];
  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand"><a href="#/start"><img src="/assets/logo.png" alt="Study Reward"></a></div>
        <nav class="side-nav" aria-label="Huvudmeny">${nav.map(navLink).join('')}</nav>
        ${isAdmin ? `<div class="side-admin"><p class="eyebrow">Admin</p><nav class="side-nav">${adminNav.map(navLink).join('')}</nav></div>` : ''}
        <div class="side-bottom">
          ${parentMode ? '' : `<div class="points-pill">
            <span>${icon('star')} Poäng</span>
            <span data-balance>0</span>
          </div>`}
          <div class="side-user">
            <div class="avatar">${esc(initials(state.user?.name || state.user?.email))}</div>
            <div class="meta">
              <b>${esc(state.user?.name || 'Elev')}</b>
              ${state.child
                ? `<span>Barnprofil · Årskurs ${esc(state.child.grade)} · <a href="#/foralder">Byt</a></span>`
                : parentMode
                  ? '<span>Förälder</span>'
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
      <div class="main-col">
        <header class="top-bar">
          ${profileMenu(isAdmin)}
        </header>
        <header class="mobile-head">
          <a href="#/start"><img src="/assets/logo.png" alt="Study Reward"></a>
          <div class="mobile-head-actions">
            ${parentMode ? '' : `<div class="points-pill"><span>${icon('star')} Poäng</span><span data-balance>0</span></div>`}
            ${profileMenu(isAdmin)}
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
      ${nav.map(bottomNavLink).join('')}
    </nav>`;

  bindProfileMenus();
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
  closeProfileMenus();
  const { parts, query } = parseRoute();
  const parentMode = isParentAccount();
  updateNav();
  // Föräldrakontot kommer bara åt sina tre delar (samt konto, premium och
  // administration via profilen). Studera och övriga elevvyer skickas till Hem.
  if (parentMode) {
    const section = parts[0] || 'start';
    const allowed = new Set(['start', 'utveckling', 'belonningar', 'konto', 'premium', 'admin']);
    if (!allowed.has(section)) {
      location.hash = '#/start';
      return;
    }
  }
  try {
    let node;
    if (!parts.length || parts[0] === 'start') node = parentMode ? await parentHomeView(ctx) : await startView(ctx);
    else if (parts[0] === 'studie' && !ctx.state.child && ctx.state.profile?.track === 'gym' && !parts[1]) node = await gymView(ctx, ['gymnasiet'], query);
    else if (parts[0] === 'studie') node = await studyView(ctx, parts, query);
    else if (parts[0] === 'kapitel') node = await kapitelView(ctx, parts);
    else if (parts[0] === 'lyssna') {
      // Ljudträning är bara för årskurs 1–3. En annan elev skickas till Studera.
      if (!audioEnabledFor(state.profile, state.child)) {
        toast('Lyssna och lär finns för årskurs 1–3.', 'error');
        location.hash = '#/studie';
        return;
      }
      node = await lyssnaView(ctx, query);
    }
    else if (parts[0] === 'gymnasiet' && ctx.state.child) node = await studyView(ctx, ['studie'], query);
    else if (parts[0] === 'gymnasiet') node = await gymView(ctx, parts, query);
    else if (parts[0] === 'gymnasiequiz') node = await gymQuizView(ctx, query);
    else if (parts[0] === 'teori') node = await theoryView(ctx, parts, query);
    else if (parts[0] === 'quiz') node = await quizView(ctx, query);
    else if (parts[0] === 'prov') node = await provView(ctx, query);
    else if (parts[0] === 'utveckling' && parentMode) node = await parentProgressView(ctx, query);
    else if (parts[0] === 'utveckling' && parts[1] === 'framsteg') node = await progressView(ctx);
    else if (parts[0] === 'utveckling') node = await utvecklingView(ctx);
    else if (parts[0] === 'foralder') node = await foralderView(ctx);
    else if (parts[0] === 'premium') node = await premiumView(ctx, query);
    else if (parts[0] === 'chatt') node = await chatView(ctx, query);
    else if (parts[0] === 'timer') node = await timerView(ctx);
    else if (parts[0] === 'belonningar') node = parentMode ? await parentRewardsView(ctx, query) : await partnersView(ctx);
    else if (parts[0] === 'partner') { location.hash = '#/belonningar'; return; }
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
    // Föräldrakonton börjar på startsidan med barnöversikten. En gymnasieelev
    // som ännu inte valt program börjar i programväljaren i stället för på en
    // tom startsida.
    if (state.profile?.accountType === 'parent') location.hash = '#/start';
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
  initIcons();
  initAudio();
  try {
    const [content, me] = await Promise.all([api.get('/api/content'), api.get('/api/auth/me')]);
    state.content = content;
    state.user = me.user;
    state.profile = me.profile;
    state.ai = me.ai;
    state.child = me.child ?? null;
    state.subscription = me.subscription ?? null;
    // Ljudfunktionen följer elevens sparade årskurs även vid första laddningen.
    setAudioEnabled(audioEnabledFor(state.profile, state.child));
    if (!me.user) renderAuth();
    else renderShell();
  } catch (error) {
    app.innerHTML = `<div class="empty" style="margin:60px auto;max-width:520px">
      <h3>Kunde inte starta Study Reward</h3><p>${esc(error.message)}</p>
      <button class="btn btn-primary" id="boot-reload">Ladda om</button></div>`;
    app.querySelector('#boot-reload')?.addEventListener('click', () => location.reload());
  }
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('.profile-wrap')) closeProfileMenus();
});

window.addEventListener('hashchange', () => {
  if (state.user) route();
  // Återställnings- och verifieringslänkar ska fungera även när ingen är inloggad.
  else if (/^#\/(aterstall|verifiera)/.test(location.hash)) renderAuth();
});

boot();
