// Inloggning, registrering, lösenordsåterställning och e-postverifiering.
import { esc } from '../ui.js';
import { icon } from '../icons.js';

const MODE_TEXT = {
  login: { title: 'Välkommen tillbaka', sub: 'Logga in för att fortsätta samla poäng.', submit: 'Logga in' },
  register: { title: 'Skapa ditt konto', sub: 'Det är gratis och tar mindre än en minut.', submit: 'Skapa konto' },
  forgot: { title: 'Återställ lösenordet', sub: 'Ange din e-postadress så skickar vi en återställningslänk.', submit: 'Skicka länk' },
  reset: { title: 'Välj ett nytt lösenord', sub: 'Länken kan bara användas en gång.', submit: 'Spara nytt lösenord' },
};

export function authView(ctx, onAuthed) {
  const el = document.createElement('div');
  el.className = 'auth-page';

  const hash = location.hash || '';
  const token = (/[?&]token=([a-f0-9]{64})/.exec(hash) || [])[1] || '';
  const isReset = hash.startsWith('#/aterstall') && token;
  const isVerify = hash.startsWith('#/verifiera') && token;
  // H3.7.03: token behövs bara för den här renderingen. Ta bort den från
  // adressfältet och historiken, så att den inte ligger kvar i ett bokmärke
  // eller en delad länk. replaceState utlöser ingen ny route.
  if (token) history.replaceState(null, '', isReset ? '#/aterstall' : '#/verifiera');
  let mode = isReset ? 'reset' : 'login';

  el.innerHTML = `
    <section class="auth-brand">
      <div>
        <img src="/assets/logo.png" alt="Study Reward">
        <h1>Plugga. Samla poäng.<br>Få belöningar.</h1>
        <p>Study Reward hjälper dig att studera smartare, följa din progress och belöna dig för varje avklarad studieinsats.</p>
        <div class="auth-features">
          <span>${icon('library')} Anpassat innehåll för årskurs 1–9 och gymnasiet</span>
          <span>${icon('brain')} Quiz med förklaringar och poäng</span>
          <span>${icon('message-circle')} Personlig AI-studiecoach</span>
          <span>${icon('gift')} Poäng till rabatter och belöningar</span>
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
        <div id="auth-success" class="banner success hidden" style="margin-bottom:14px"></div>
        <form id="auth-form" novalidate>
          <div class="field" id="name-field" style="display:none">
            <label for="name">Namn</label>
            <input id="name" type="text" autocomplete="name" placeholder="Förnamn">
          </div>
          <div id="level-fields" style="display:none">
            <div class="field" id="reg-role-field">
              <label>Jag är</label>
              <div class="segmented" id="reg-role" role="group" aria-label="Kontotyp">
                <button type="button" data-role="student" class="active">Elev</button>
                <button type="button" data-role="parent">Förälder</button>
              </div>
            </div>
            <div class="field" id="reg-grade-field">
              <label for="reg-grade">Årskurs</label>
              <select id="reg-grade">
                <optgroup label="Grundskola">
                  ${Array.from({ length: 9 }, (_, i) => `<option value="${i + 1}" ${i + 1 === 7 ? 'selected' : ''}>Årskurs ${i + 1}</option>`).join('')}
                </optgroup>
                <optgroup label="Gymnasiet">
                  <option value="GY1">Gy 1</option>
                  <option value="GY2">Gy 2</option>
                  <option value="GY3">Gy 3</option>
                </optgroup>
              </select>
            </div>
          </div>
          <div class="field" id="email-field">
            <label for="email">E-postadress</label>
            <input id="email" type="email" autocomplete="email" placeholder="namn@skola.se" required>
          </div>
          <div class="field" id="password-field">
            <label for="password">Lösenord</label>
            <input id="password" type="password" autocomplete="current-password" placeholder="Minst 8 tecken" required>
          </div>
          <div class="field" id="confirm-field" style="display:none">
            <label for="password2">Upprepa lösenordet</label>
            <input id="password2" type="password" autocomplete="new-password" placeholder="Upprepa lösenordet">
          </div>
          <p class="small" id="forgot-row" style="margin:-4px 0 14px;text-align:right"><a href="#" id="forgot-link">Glömt lösenordet?</a></p>
          <p class="small" id="back-row" style="display:none;margin:-4px 0 14px"><a href="#" id="back-link">← Tillbaka till inloggning</a></p>
          <div id="auth-error" class="banner error hidden" style="margin-bottom:14px"></div>
          <button class="btn btn-primary btn-block" type="submit" id="submit">Logga in</button>
        </form>
        <p class="auth-legal">Genom att skapa ett konto godkänner du våra <a href="/villkor.html">användarvillkor</a> och vår <a href="/integritet.html">integritetspolicy</a>.</p>
      </div>
    </section>`;

  const form = el.querySelector('#auth-form');
  const errorBox = el.querySelector('#auth-error');
  const successBox = el.querySelector('#auth-success');
  const submit = el.querySelector('#submit');
  const tabs = el.querySelector('.auth-tabs');
  const nameField = el.querySelector('#name-field');
  const levelFields = el.querySelector('#level-fields');
  const passwordField = el.querySelector('#password-field');
  const confirmField = el.querySelector('#confirm-field');
  const forgotRow = el.querySelector('#forgot-row');
  const backRow = el.querySelector('#back-row');
  const emailField = el.querySelector('#email-field');
  const emailInput = el.querySelector('#email');
  const passwordInput = el.querySelector('#password');
  const confirmInput = el.querySelector('#password2');
  const regGradeField = el.querySelector('#reg-grade-field');
  let accountRole = 'student';

  el.querySelectorAll('#reg-role button').forEach((button) => {
    button.addEventListener('click', () => {
      accountRole = button.dataset.role;
      el.querySelectorAll('#reg-role button').forEach((other) => other.classList.toggle('active', other === button));
      // Ett föräldrakonto har ingen årskurs; fältet döljs helt.
      regGradeField.style.display = accountRole === 'parent' ? 'none' : '';
    });
  });

  const showError = (message) => {
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
  };
  const showSuccess = (message) => {
    successBox.textContent = message;
    successBox.classList.remove('hidden');
  };
  // H3.7.11: när verifieringsmejlet inte kunde skickas ska användaren kunna
  // begära ett nytt direkt i stället för att kontakta supporten.
  const offerResend = (address) => {
    if (!address) return;
    const existing = el.querySelector('#resend-verification');
    if (existing) existing.remove();
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'resend-verification';
    button.className = 'btn btn-secondary btn-block';
    button.style.marginTop = '10px';
    button.textContent = 'Skicka nytt verifieringsmejl';
    button.addEventListener('click', async () => {
      button.disabled = true;
      try {
        const data = await ctx.api.post('/api/auth/verify/resend', { email: address });
        if (data.delivery === 'email') {
          showSuccess('Ett nytt verifieringsmejl är skickat. Kontrollera inkorgen och skräpposten.');
        } else if (data.delivery === 'failed') {
          showError('Mejlet kunde inte skickas just nu. Försök igen om en stund.');
        } else {
          showSuccess('E-postutskick är inte aktiverat i den här installationen. Kontakta administratören för att verifiera adressen.');
        }
      } catch (error) {
        showError(error.message);
      } finally {
        button.disabled = false;
      }
    });
    errorBox.insertAdjacentElement('afterend', button);
  };
  const clearMessages = () => {
    errorBox.classList.add('hidden');
    successBox.classList.add('hidden');
  };

  const setMode = (next) => {
    mode = next;
    const isRegister = mode === 'register';
    tabs.style.display = mode === 'reset' ? 'none' : '';
    el.querySelectorAll('.auth-tabs button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    nameField.style.display = isRegister ? '' : 'none';
    levelFields.style.display = isRegister ? '' : 'none';
    passwordField.style.display = mode === 'forgot' ? 'none' : '';
    confirmField.style.display = mode === 'reset' ? '' : 'none';
    // Vid återställning är e-postadressen redan känd via länken.
    emailField.style.display = mode === 'reset' ? 'none' : '';
    emailInput.required = mode !== 'reset';
    forgotRow.style.display = mode === 'login' ? '' : 'none';
    backRow.style.display = mode === 'forgot' || mode === 'reset' ? '' : 'none';
    el.querySelector('#auth-title').textContent = MODE_TEXT[mode].title;
    el.querySelector('#auth-sub').textContent = MODE_TEXT[mode].sub;
    submit.textContent = MODE_TEXT[mode].submit;
    submit.disabled = false;
    passwordInput.autocomplete = isRegister || mode === 'reset' ? 'new-password' : 'current-password';
    emailInput.readOnly = mode === 'reset';
    clearMessages();
  };

  el.querySelectorAll('.auth-tabs button').forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.mode));
  });
  el.querySelector('#forgot-link').addEventListener('click', (event) => {
    event.preventDefault();
    setMode('forgot');
  });
  el.querySelector('#back-link').addEventListener('click', (event) => {
    event.preventDefault();
    setMode('login');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearMessages();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (mode === 'reset' && password !== confirmInput.value) {
      showError('Lösenorden matchar inte.');
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Väntar …';
    try {
      if (mode === 'forgot') {
        const data = await ctx.api.post('/api/auth/forgot', { email });
        if (data.delivery === 'unconfigured') {
          showSuccess('E-postutskick är inte aktiverat i den här installationen ännu, så ingen länk kan skickas. Kontakta administratören för att återställa lösenordet.');
        } else {
          showSuccess('Om adressen finns hos oss har vi skickat en återställningslänk. Kontrollera inkorgen och skräpposten.');
        }
        submit.disabled = false;
        submit.textContent = MODE_TEXT.forgot.submit;
        return;
      }

      if (mode === 'reset') {
        if (!token) {
          showError('Länken saknar en giltig token. Begär en ny återställning.');
          submit.disabled = false;
          submit.textContent = MODE_TEXT.reset.submit;
          return;
        }
        await ctx.api.post('/api/auth/reset', { token, password });
        history.replaceState(null, '', `${location.pathname}#/start`);
        setMode('login');
        passwordInput.value = '';
        confirmInput.value = '';
        showSuccess('Lösenordet är ändrat och alla enheter är utloggade. Logga in med ditt nya lösenord.');
        return;
      }

      const payload = { email, password };
      if (mode === 'register') {
        payload.name = el.querySelector('#name').value.trim();
        payload.accountType = accountRole;
        if (accountRole === 'student') {
          const year = el.querySelector('#reg-grade').value;
          if (year.startsWith('GY')) {
            payload.track = 'gym';
            payload.year = year;
          } else {
            payload.track = 'grund';
            payload.scope = year;
          }
        }
      }
      const result = await ctx.api.post(mode === 'register' ? '/api/auth/register' : '/api/auth/login', payload);
      // När e-postverifiering krävs får registreringen ingen session: visa
      // beskedet i stället för att försöka öppna appen.
      if (mode === 'register' && result?.emailVerification?.required) {
        setMode('login');
        passwordInput.value = '';
        confirmInput.value = '';
        const delivery = result.emailVerification.delivery;
        if (delivery === 'failed') {
          // Servern säger att inget mejl kunde skickas. Säg det rakt ut och
          // erbjud ett nytt försök – aldrig "kontrollera inkorgen".
          showError('Vi kunde inte skicka något mejl just nu. Försök igen om en stund.');
          offerResend(email);
        } else {
          showSuccess(delivery === 'unconfigured'
            ? 'E-postutskick är inte aktiverat i den här installationen. Kontakta administratören om du behöver verifiera adressen.'
            : 'Tack! Kontrollera din e-post. Om adressen behöver verifieras finns en verifieringslänk i mejlet. Du kan sedan logga in – kontrollera även skräpposten.');
        }
        submit.disabled = false;
        submit.textContent = MODE_TEXT.register.submit;
        return;
      }
      await onAuthed();
    } catch (error) {
      showError(error.message);
      // H3.7.11: ett overifierat konto ska kunna begära ett nytt mejl direkt.
      if (error?.code === 'EMAIL_NOT_VERIFIED') offerResend(email);
      submit.disabled = false;
      submit.textContent = MODE_TEXT[mode].submit;
    }
  });

  if (isReset) setMode('reset');

  if (isVerify) {
    (async () => {
      try {
        // H3.6.97 (§8): token skickas i kroppen, inte i URL:en, så att den
        // aldrig hamnar i en access-log eller i webbläsarhistoriken.
        await ctx.api.post('/api/auth/verify', { token });
        history.replaceState(null, '', `${location.pathname}#/start`);
        showSuccess('Din e-postadress är verifierad. Du kan logga in som vanligt.');
      } catch (error) {
        history.replaceState(null, '', `${location.pathname}#/start`);
        showError(error.message);
      }
    })();
  }

  return el;
}
