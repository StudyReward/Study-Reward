// Ger ett konto Premium i utvecklingsdatabasen – utan betalning – eller tar bort
// dev-Premium så att Free-läget kan testas.
// Användning: npm run seed:premium -- elev@exempel.se [1m|3m|6m|free]
// Perioden läggs till efter en eventuell pågående period, precis som ett köp.
import { db } from '../server/db.mjs';
import { activate, isPremium, planById, PLANS } from '../server/plans.mjs';

const email = (process.argv[2] || '').trim().toLowerCase();
const planId = (process.argv[3] || '6m').trim();

if (!email) {
  console.error('Ange e-postadressen för kontot som ska få Premium.');
  process.exit(1);
}
const wantsFree = ['free', 'off', 'nej'].includes(planId.toLowerCase());
const plan = wantsFree ? null : planById(planId);
if (!wantsFree && !plan) {
  console.error(`Okänd period "${planId}". Använd ${PLANS.map((item) => item.id).join(', ')}, free.`);
  process.exit(1);
}
const user = db.prepare(`SELECT id, email FROM users
  WHERE lower(trim(email)) = ?
  ORDER BY CASE WHEN email = ? THEN 0 ELSE 1 END, created_at ASC, rowid ASC LIMIT 1`).get(email, email);
if (!user) {
  console.error(`Hittade inget konto med ${email}. Registrera kontot i appen först.`);
  process.exit(1);
}

if (wantsFree) {
  const removed = db.prepare("DELETE FROM subscriptions WHERE user_id = ? AND source = 'dev'").run(user.id).changes;
  console.log(`${email}: ${removed} dev-period(er) borttagna. Premium: ${isPremium(user.id) ? 'ja (annan källa)' : 'nej'}.`);
  console.log('Ladda om sidan i appen – Quiz-fliken är då borta igen och teorifrågorna finns kvar.');
  process.exit(0);
}

const already = isPremium(user.id);
const { subscription } = activate(user.id, plan.id, { source: 'dev' });
const expires = new Date(subscription.expires_at).toISOString().slice(0, 10);

console.log(
  already
    ? `${email} hade redan Premium – perioden är förlängd till ${expires} (+${plan.label}, dev-källa).`
    : `${email} har nu Premium till ${expires} (${plan.label}, dev-källa).`,
);
console.log('Logga in i appen och ladda om sidan – Quiz-fliken syns direkt i menyn.');
