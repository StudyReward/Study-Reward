// Inloggning och registrering för grundskolan årskurs 1–9.
import { esc } from '../ui.js';

export function authView(ctx, onAuthed) {
  const el = document.createElement('div');
  el.className = 'auth-page';
  let mode = 'login';

  el.innerHTML = `
    <section class="auth-brand">
      <div>
        <img src="/assets/logo.png" alt="Study Reward">
        <h1>Plugga. Samla poäng.<br>Få belöningar.</h1>
        <p>Study Reward hjälper dig att studera smartare, följa din progress och belöna dig för varje avklarad studieinsats.</p>
        <div class="auth-features">
          <span>📚 Anpassat innehåll för årskurs 1–9 enligt Lgr22</span>
          <span>🧠 Quiz med förklaringar och poäng</span>
          <span>💬 Personlig AI-studiecoach</span>
          <span>🎁 Poäng till rabatter och belöningar</span>
        </div>
      </div>
      <p class="small" style="opacity:.75;margin:0">© 2026 Study Reward · Läs mer om hur vi hanterar uppgifter i vår <a href="/integritet.html" style="color:#fff;text-decoration:underline">integritetspolicy</a>.</p>
    </section>
    <section class="auth-panel">
      <div class="auth-form">
        <div class="auth-tabs">
          <button data-mode="login" class="active">Logga in</button>
          <button data-mode="register">Skapa konto</button>
        </div>
        <h2 id="auth-title">Välkommen tillbaka</h2>
        <p class="muted small" id="auth-sub">Logga in för att fortsätta samla poäng.</p>
        <form id="auth-form" novalidate>
          <div class="field" id="name-field" style="display:none">
            <label for="name">Namn</label>
            <input id="name" type="text" autocomplete="name" placeholder="Förnamn">
          </div>
          <div id="level-fields" style="display:none">
            <div class="field" id="reg-grade-field">
              <label for="reg-grade">Årskurs</label>
              <select id="reg-grade">${Array.from({ length: 9 }, (_, i) => `<option value="${i + 1}" ${i + 1 === 7 ? 'selected' : ''}>Årskurs ${i + 1}</option>`).join('')}</select>
            </div>
          </div>
          <div class="field">
            <label for="email">E-postadress</label>
            <input id="email" type="email" autocomplete="email" placeholder="namn@skola.se" required>
          </div>
          <div class="field">
            <label for="password">Lösenord</label>
            <input id="password" type="password" autocomplete="current-password" placeholder="Minst 8 tecken" required>
          </div>
          <div id="auth-error" class="banner error hidden" style="margin-bottom:14px"></div>
          <button class="btn btn-primary btn-block" type="submit" id="submit">Logga in</button>
        </form>
        <p class="auth-legal">Genom att skapa ett konto godkänner du våra <a href="/villkor.html">användarvillkor</a> och vår <a href="/integritet.html">integritetspolicy</a>.</p>
      </div>
    </section>`;

  const form = el.querySelector('#auth-form');
  const errorBox = el.querySelector('#auth-error');
  const submit = el.querySelector('#submit');
  const nameField = el.querySelector('#name-field');
  const levelFields = el.querySelector('#level-fields');

  const setMode = (next) => {
    mode = next;
    el.querySelectorAll('.auth-tabs button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    nameField.style.display = mode === 'register' ? '' : 'none';
    levelFields.style.display = mode === 'register' ? '' : 'none';
    el.querySelector('#auth-title').textContent = mode === 'register' ? 'Skapa ditt konto' : 'Välkommen tillbaka';
    el.querySelector('#auth-sub').textContent = mode === 'register'
      ? 'Det är gratis och tar mindre än en minut.'
      : 'Logga in för att fortsätta samla poäng.';
    submit.textContent = mode === 'register' ? 'Skapa konto' : 'Logga in';
    el.querySelector('#password').autocomplete = mode === 'register' ? 'new-password' : 'current-password';
    errorBox.classList.add('hidden');
  };

  el.querySelectorAll('.auth-tabs button').forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.mode));
  });


  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorBox.classList.add('hidden');
    submit.disabled = true;
    submit.textContent = 'Väntar …';
    try {
      const payload = {
        email: el.querySelector('#email').value.trim(),
        password: el.querySelector('#password').value,
      };
      if (mode === 'register') {
        payload.name = el.querySelector('#name').value.trim();
        payload.track = 'grund';
        payload.scope = el.querySelector('#reg-grade').value;
      }
      await ctx.api.post(mode === 'register' ? '/api/auth/register' : '/api/auth/login', payload);
      await onAuthed();
    } catch (error) {
      errorBox.textContent = error.message;
      errorBox.classList.remove('hidden');
      submit.disabled = false;
      submit.textContent = mode === 'register' ? 'Skapa konto' : 'Logga in';
    }
  });

  return el;
}
