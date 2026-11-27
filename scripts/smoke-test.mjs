// End-to-end-rökprov mot en körande server. Kör: node scripts/smoke-test.mjs
import { db } from '../server/db.mjs';
import { award } from '../server/points.mjs';

const BASE = process.env.BASE || 'http://127.0.0.1:3100';
// Testkontona skapas med ett slumpat lösenord per körning – inga lösenord i repot.
const PASSWORD = `test-${crypto.randomUUID()}`;
let cookie = '';
let passed = 0;
let failed = 0;

const check = (name, condition, detail = '') => {
  if (condition) { passed++; console.log(`PASS  ${name}`); }
  else { failed++; console.log(`FAIL  ${name}${detail ? ` – ${detail}` : ''}`); }
};

async function req(path, { method = 'GET', body } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (cookie) headers.Cookie = cookie;
  const response = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    redirect: 'manual',
  });
  const setCookie = response.headers.getSetCookie?.() ?? [];
  const data = await response.json().catch(() => ({}));
  return { status: response.status, data, setCookie, cookie: cookie };
}

const email = `test-${Date.now()}@example.com`;

const health = await req('/api/health');
check('health', health.status === 200 && health.data.ok === true);

const content = await req('/api/content');
const totalAreas = content.data.grades?.reduce((sum, g) => sum + g.subjects.reduce((n, s) => n + s.areaCount, 0), 0);
check('content: 9 årskurser', content.data.grades?.length === 9);
check('content: 327 grundskoleområden', totalAreas === 327, `fick ${totalAreas}`);
check('content: endast grundskolan', content.data.tracks?.length === 1 && content.data.tracks[0].id === 'grund', JSON.stringify(content.data.tracks));
check('content: gymnasiet är bortkopplat', !('programs' in content.data) && !('gymYears' in content.data) && !('gymSubjects' in content.data));

const register = await req('/api/auth/register', { method: 'POST', body: { email, password: PASSWORD, name: 'Test Elev' } });
check('registrering', register.status === 201, JSON.stringify(register.data));
cookie = (register.setCookie[0] || '').split(';')[0];

const duplicate = await req('/api/auth/register', { method: 'POST', body: { email, password: PASSWORD } });
check('dublett e-post nekas', duplicate.status === 409);

const sessionToken = register.data.token;
check('registrering returnerar sessionstoken', typeof sessionToken === 'string' && /^[a-f0-9]{64}$/.test(sessionToken));
const bearerMe = await fetch(`${BASE}/api/auth/me`, { headers: { Authorization: `Bearer ${sessionToken}` } });
const bearerMeData = await bearerMe.json();
check('bearer-token fungerar utan cookie', bearerMe.status === 200 && bearerMeData.user?.email === email);

const loginRes = await fetch(`${BASE}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password: PASSWORD }),
});
const loginData = await loginRes.json();
check('inloggning returnerar sessionstoken', loginRes.status === 200 && /^[a-f0-9]{64}$/.test(loginData.token || ''));
check('inloggning behåller kontots uppgifter', loginData.user?.email === email && loginData.profile?.track === 'grund');
const logoutBearer = await fetch(`${BASE}/api/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${loginData.token}` } });
check('utloggning med token', logoutBearer.status === 200);
const logoutMeRes = await fetch(`${BASE}/api/auth/me`, { headers: { Authorization: `Bearer ${loginData.token}` } });
const logoutMeData = await logoutMeRes.json();
check('token är ogiltig efter utloggning', logoutMeRes.status === 200 && logoutMeData.user === null);

const badTrack = await req('/api/auth/register', { method: 'POST', body: { email: `bad-track-${Date.now()}@example.com`, password: PASSWORD, track: 'gymnasiet', scope: '7' } });
check('gymnasiet nekas vid registrering', badTrack.status === 400 && badTrack.data.error?.code === 'BAD_TRACK', JSON.stringify(badTrack.data));
const yearRegister = await req('/api/auth/register', { method: 'POST', body: { email: `year-${Date.now()}@example.com`, password: PASSWORD, track: 'grund', scope: '3' } });
check('registrering med årskurs sparas', yearRegister.status === 201 && yearRegister.data.profile?.scope === '3', JSON.stringify(yearRegister.data));

const me = await req('/api/auth/me');
check('inloggad session', me.data.user?.email === email);
const userId = me.data.user?.id;

const profile = await req('/api/profile');
check('profil: årskurs 7', profile.data.profile?.track === 'grund' && profile.data.profile?.scope === '7');

const switchGrade = await req('/api/profile', { method: 'PUT', body: { track: 'grund', scope: '5' } });
check('årskurs sparas på kontot', switchGrade.data.profile?.scope === '5', JSON.stringify(switchGrade.data));
check('ämnena följer med årskursen', switchGrade.data.subjects?.length > 0, JSON.stringify(switchGrade.data.subjects));
await req('/api/profile', { method: 'PUT', body: { track: 'grund', scope: '7' } });

const study = await req('/api/study/matematik');
check('studieområden matematik åk 7', study.data.areas?.length === 9, `fick ${study.data.areas?.length}`);
check('matematikquiz finns', study.data.areas?.every((a) => a.quizReady));

const areaKey = study.data.areas[0].key;
const select1 = await req('/api/study/select-area', { method: 'POST', body: { key: areaKey } });
check('välja område ger 30 poäng', select1.data.pointsAwarded === 30, JSON.stringify(select1.data));
const select2 = await req('/api/study/select-area', { method: 'POST', body: { key: areaKey } });
check('samma område ger inga nya poäng', select2.data.pointsAwarded === 0);

const wrongLevel = await req('/api/study/select-area', { method: 'POST', body: { key: 'grund:g9:matematik:procent-ranta-lan' } });
check('område utanför nivån nekas', wrongLevel.status === 400);

const quiz = await req('/api/quiz/start', { method: 'POST', body: { key: areaKey } });
check('quiz har 30 frågor', quiz.data.questions?.length === 30, `fick ${quiz.data.questions?.length}`);
check('quiz döljer rätt svar', quiz.data.questions?.every((q) => q.correctIndex === undefined && q.options.length === 4));

const submit = await req(`/api/quiz/${quiz.data.id}/submit`, { method: 'POST', body: { answers: new Array(30).fill(0) } });
check('quiz rättas', submit.data.result?.results?.length === 30);
check('poäng = 20 per rätt (+50 bonus)', submit.data.result?.pointsAwarded === submit.data.result.correct * 20 + (submit.data.result.correct === 30 ? 50 : 0), JSON.stringify(submit.data.result && { c: submit.data.result.correct, p: submit.data.result.pointsAwarded }));
const resubmit = await req(`/api/quiz/${quiz.data.id}/submit`, { method: 'POST', body: { answers: new Array(30).fill(0) } });
check('quiz kan inte rättas två gånger', resubmit.status === 409);

const bio = await req('/api/quiz/start', { method: 'POST', body: { key: 'grund:g7:biologi:ekologi-ekosystem' } }).catch(() => ({ data: {} }));
check('granskat biologi-quiz finns', bio.data.questions?.length === 30, `fick ${bio.data.questions?.length}`);

const sessionStart = await req('/api/study/session/start', { method: 'POST', body: { key: areaKey } });
check('studiesession startar', sessionStart.status === 201);
const tooShort = await req('/api/study/session/complete', { method: 'POST', body: { id: sessionStart.data.id } });
check('för kort session nekas', tooShort.status === 400 && tooShort.data.error.code === 'TOO_SHORT');

const timer = await req('/api/timer/sessions', { method: 'POST', body: { seconds: 120 } });
check('timer sparar tid', timer.status === 200 && timer.data.timer?.todayMinutes >= 2);
const timerTooLong = await req('/api/timer/sessions', { method: 'POST', body: { seconds: 999999 } });
check('orimlig tid nekas', timerTooLong.status === 400);

const rewards = await req('/api/rewards');
check('belöningar listas', rewards.data.offers?.length === 5);
const cheapest = rewards.data.offers?.[0];
const poor = await req('/api/rewards/redeem', { method: 'POST', body: { offerId: cheapest.id } });
check('inlösen utan poäng nekas', poor.status === 400);

// Fyll på poäng direkt i databasen för att testa inlösen.
award(userId, 2000, 'Testpoäng', 'rökprov', `smoke:${Date.now()}`);
const redeem = await req('/api/rewards/redeem', { method: 'POST', body: { offerId: cheapest.id } });
check('inlösen lyckas', redeem.status === 200 && /^SR-[0-9A-F]{4}-[0-9A-F]{6}$/.test(redeem.data.redemption?.code || ''), JSON.stringify(redeem.data));
const rewardsAfter = await req('/api/rewards');
check('inlösen sparas med kod', rewardsAfter.data.redemptions?.length === 1);
check('poäng dras vid inlösen', rewardsAfter.data.balance === redeem.data.balance);

const adminDenied = await req('/api/admin/offers');
check('admin nekas för elev', adminDenied.status === 403);

db.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(userId);
const adminOk = await req('/api/admin/offers');
check('admin får lista erbjudanden', adminOk.status === 200 && adminOk.data.offers.length === 5);
const created = await req('/api/admin/offers', { method: 'POST', body: { company: 'Testbolaget', title: 'Testrabatt', description: 'Test', terms: 'Testvillkor', discount: '5 %', pointsCost: 100, active: true, isExample: true } });
check('admin skapar erbjudande', created.status === 201);
const updated = await req(`/api/admin/offers/${created.data.id}`, { method: 'PUT', body: { active: false } });
check('admin uppdaterar erbjudande', updated.status === 200);
const removed = await req(`/api/admin/offers/${created.data.id}`, { method: 'DELETE' });
check('admin tar bort erbjudande', removed.status === 200);

if (content.data.ai?.available) {
  check('AI-chatt är aktiverad', ['groq', 'pollinations', 'openai'].includes(content.data.ai.provider), JSON.stringify(content.data.ai));
} else {
  const chat = await req('/api/chat', { method: 'POST', body: { message: 'Hej!' } });
  check('chatt utan AI-nyckel ger tydligt fel', chat.status === 503 && /AI/.test(chat.data.error?.message || ''), JSON.stringify(chat.data));
}

const upload = await req('/api/uploads', { method: 'POST', body: { name: 'anteckningar.txt', mime: 'text/plain', data: Buffer.from('Fotosyntes är hur växter bildar socker av ljus, vatten och koldioxid.').toString('base64') } });
check('uppladdning ger poäng', upload.status === 201 && upload.data.pointsAwarded === 20, JSON.stringify(upload.data));
const badType = await req('/api/uploads', { method: 'POST', body: { name: 'x.exe', mime: 'application/x-msdownload', data: 'QQ==' } });
check('otillåten filtyp nekas', badType.status === 415);

const points = await req('/api/points');
check('poänghistorik finns', points.data.history?.length > 0 && points.data.total > 0);
check('nivåberäkning', typeof points.data.progress === 'number' && points.data.nextAt === 2500);

const logout = await req('/api/auth/logout', { method: 'POST' });
check('utloggning', logout.status === 200);
cookie = '';
const afterLogout = await req('/api/points');
check('skyddade sidor kräver inloggning', afterLogout.status === 401);

const badOrigin = await fetch(`${BASE}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' },
  body: JSON.stringify({ email, password: PASSWORD }),
});
check('främmande ursprung nekas', badOrigin.status === 403);

console.log(`\n${passed} passerade, ${failed} misslyckades`);
process.exit(failed ? 1 : 0);
