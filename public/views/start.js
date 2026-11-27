// Startsidan: välkomsthälsning, favoritämnen för gymnasiet, startkort och poäng.
import { esc, fmtPoints, greeting } from '../ui.js';
import { audioSettingsCard, bindAudioSettings, audioGradeFor } from '../audio.js';

export async function startView(ctx) {
  const gym = ctx.state.profile?.track === 'gym' && !ctx.state.child ? await ctx.api.get('/api/gym/selection') : null;
  const points = await ctx.api.get('/api/points');
  ctx.setBalance(points.total);
  const name = ctx.state.user?.name || 'elev';
  const audioGrade = audioGradeFor(ctx.state.profile, ctx.state.child);
  const showAudio = audioGrade !== null && audioGrade >= 1 && audioGrade <= 3;

  const program = gym?.program;
  const favorites = gym?.favorites ?? [];
  const selected = gym?.years?.[gym.year] ?? [];
  const linkTo = (subject) =>
    `#/gymnasiet/${esc(program.code)}/${esc(subject.subjectId)}?level=${encodeURIComponent(subject.levelId)}&inriktning=${encodeURIComponent(program.inriktning || '')}&year=${encodeURIComponent(gym.year)}`;

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page home-page">
      <header class="home-welcome">
        <p class="eyebrow">Din översikt</p>
        <h1>${greeting()}, ${esc(name)}!</h1>
        <p class="muted">Redo att lära dig något nytt idag?</p>
      </header>

      ${showAudio ? audioSettingsCard() : ''}

      ${program ? `
      <section class="card home-gym" aria-label="Ditt gymnasieval">
        <div class="between">
          <div>
            <p class="eyebrow">Ditt gymnasieval</p>
            <b>${esc(program.name)}${program.inriktningName ? ` · ${esc(program.inriktningName)}` : ''}</b>
            <p class="muted small" style="margin:2px 0 0">${esc(gym.year)} · ${selected.length} valda ämnen</p>
          </div>
          <a class="btn btn-ghost btn-sm" href="#/gymnasiet/${esc(program.code)}?year=${encodeURIComponent(gym.year)}">Mina ämnen</a>
        </div>
      </section>

      <section class="card home-favorites" aria-label="Favoritämnen">
        <div class="between" style="margin-bottom:10px">
          <div>
            <p class="eyebrow">Favoriter</p>
            <h2 style="margin:0">Dina favoritämnen</h2>
          </div>
          <span class="badge">${favorites.length}</span>
        </div>
        ${favorites.length ? `
          <div class="gym-fav-list">
            ${favorites.map((f) => `
              <div class="gym-fav">
                <a href="${linkTo(f)}"><b>${esc(f.icon || '📘')} ${esc(f.name)}</b><span class="muted small">${esc(f.levelName)} · ${f.points} p</span></a>
                <span class="home-fav-star" aria-hidden="true">★</span>
              </div>`).join('')}
          </div>`
        : `<p class="muted small" style="margin:0">Inga favoriter än. Stjärnmärk ämnen i <a href="#/gymnasiet">Gymnasiet</a> så samlas de här.</p>`}
      </section>` : ''}

      ${ctx.state.child ? `<a class="home-start-card" href="#/foralder">
        <span class="home-start-icon" aria-hidden="true">🎁</span>
        <span class="home-start-text"><b>Dina belöningar</b><span>Se vad du kan samla poäng till</span></span>
        <span class="home-start-arrow" aria-hidden="true">→</span>
      </a>` : ''}
      ${showAudio ? `<a class="home-start-card" href="#/lyssna">
        <span class="home-start-icon" aria-hidden="true">🎧</span>
        <span class="home-start-text"><b>Lyssna och lär</b><span>Bokstäver, siffror, ord och berättelser</span></span>
        <span class="home-start-arrow" aria-hidden="true">→</span>
      </a>` : ''}
      <a class="home-start-card" href="${program ? `#/gymnasiet/${esc(program.code)}?year=${encodeURIComponent(gym.year)}` : '#/studie'}">
        <span class="home-start-icon" aria-hidden="true">📚</span>
        <span class="home-start-text">
          <b>Börja studera</b>
          <span>${program ? 'Dina ämnen och kapitel' : 'Välj ämne och kom igång'}</span>
        </span>
        <span class="home-start-arrow" aria-hidden="true">→</span>
      </a>

      <section class="home-points" aria-label="Dina poäng">
        <p class="eyebrow">Dina poäng</p>
        <div class="home-points-total"><span data-balance>${fmtPoints(points.total)}</span> <span class="home-points-unit">poäng</span></div>
        <p class="muted small" style="margin:0">Dina poäng sparas på ditt konto.</p>
      </section>
    </div>`;
  bindAudioSettings(el);
  return el;
}
