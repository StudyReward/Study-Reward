// Startsidan: välkomsthälsning, favoritämnen, Studie-genväg och studieaktivitet.
import { esc, fmtDate, fmtPoints, greeting } from '../ui.js';
import { audioSettingsCard, bindAudioSettings, audioGradeFor } from '../audio.js';
import { icon, iconFor } from '../icons.js';

export async function startView(ctx) {
  const name = ctx.state.user?.name || 'elev';
  const isGym = ctx.state.profile?.track === 'gym' && !ctx.state.child;
  const [gym, points, progress] = await Promise.all([
    isGym ? ctx.api.get('/api/gym/selection') : Promise.resolve(null),
    ctx.api.get('/api/points'),
    ctx.api.get('/api/progress').catch(() => null),
  ]);
  ctx.setBalance(points.total);
  const audioGrade = audioGradeFor(ctx.state.profile, ctx.state.child);
  const showAudio = audioGrade !== null && audioGrade >= 1 && audioGrade <= 3;

  const program = gym?.program;
  const favorites = gym?.favorites ?? [];
  const studyHref = program
    ? `#/gymnasiet/${esc(program.code)}?year=${encodeURIComponent(gym.year)}`
    : '#/studie';
  const linkTo = (subject) =>
    `#/gymnasiet/${esc(program.code)}/${esc(subject.subjectId)}?level=${encodeURIComponent(subject.levelId)}&inriktning=${encodeURIComponent(program.inriktning || '')}&year=${encodeURIComponent(gym.year)}`;
  const exams = progress?.exams ?? [];

  const el = document.createElement('div');
  el.innerHTML = `
    <div class="page home-page">
      <header class="home-welcome">
        <p class="eyebrow">Din översikt</p>
        <h1>${greeting()}, ${esc(name)}!</h1>
        <p class="muted">Redo att lära dig något nytt idag?</p>
      </header>

      <a class="home-start-card" href="${studyHref}">
        <span class="home-start-icon" aria-hidden="true">${icon('library')}</span>
        <span class="home-start-text">
          <b>Studera</b>
          <span>${program ? 'Dina ämnen, kapitel och lektioner' : 'Välj ämne och kom igång'}</span>
        </span>
        <span class="home-start-arrow" aria-hidden="true">→</span>
      </a>

      ${program ? `
      <section class="card home-favorites" aria-label="Favoritämnen">
        <div class="between" style="margin-bottom:10px">
          <div>
            <p class="eyebrow">Favoriter</p>
            <h2 style="margin:0">Dina favoritämnen</h2>
          </div>
          <a class="btn btn-ghost btn-sm" href="${studyHref}">Mina ämnen</a>
        </div>
        ${favorites.length ? `
          <div class="gym-fav-list">
            ${favorites.map((f) => `
              <div class="gym-fav">
                <a href="${linkTo(f)}"><b>${iconFor(f.icon)} ${esc(f.name)}</b><span class="muted small">${esc(f.levelName)} · ${f.points} p</span></a>
                <span class="home-fav-star" aria-hidden="true">${icon('star')}</span>
              </div>`).join('')}
          </div>`
        : `<p class="muted small" style="margin:0">Inga favoriter än. Stjärnmärk ämnen i <a href="${studyHref}">Studera</a> så samlas de här.</p>`}
      </section>` : ''}

      ${showAudio ? `
      <section class="card home-audio" aria-label="Lyssna och lär">
        <div class="between">
          <div>
            <p class="eyebrow">Lyssna</p>
            <b>Lyssna och lär</b>
            <p class="muted small" style="margin:2px 0 0">Bokstäver, siffror, ord och berättelser.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="#/lyssna">Öppna</a>
        </div>
      </section>
      ${audioSettingsCard()}` : ''}

      <section class="card home-activity" aria-label="Din studieaktivitet">
        <div class="between" style="margin-bottom:12px">
          <div>
            <p class="eyebrow">Din aktivitet</p>
            <h2 style="margin:0">Senaste studier</h2>
          </div>
          <a class="btn btn-ghost btn-sm" href="#/utveckling/framsteg">All utveckling</a>
        </div>
        <div class="home-stats">
          <div>
            <span class="home-stat-v" data-balance>${fmtPoints(points.total)}</span>
            <span class="home-stat-k">poäng</span>
          </div>
          <div>
            <span class="home-stat-v">${fmtPoints(progress?.answered ?? 0)}</span>
            <span class="home-stat-k">besvarade frågor</span>
          </div>
          <div>
            <span class="home-stat-v">${progress?.percent ?? 0}%</span>
            <span class="home-stat-k">rätt svar</span>
          </div>
        </div>
        ${exams.length ? `<div class="stack home-exams">
          ${exams.slice(0, 3).map((exam) => `
            <div class="between">
              <div><b>${esc(exam.subject)}</b><div class="muted tiny">${esc(exam.title)} · ${fmtDate(exam.submittedAt)}</div></div>
              <span class="badge ${exam.percent >= 75 ? 'green' : 'gray'}">${exam.percent}%</span>
            </div>`).join('')}
        </div>` : `<p class="muted small" style="margin:12px 0 0">Inga prov ännu. Börja studera så syns din aktivitet här.</p>`}
      </section>
    </div>`;
  bindAudioSettings(el);
  return el;
}
