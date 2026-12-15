// Visar hur en befintlig användare får administratörsbehörighet.
// Användning: npm run seed:admin -- elev@exempel.se
import { db } from '../server/db.mjs';

const email = (process.argv[2] || '').trim().toLowerCase();
if (!email) {
  console.error('Ange e-postadressen för kontot som ska vara administratör.');
  process.exit(1);
}
const user = db.prepare('SELECT email FROM users WHERE email = ?').get(email);
if (!user) {
  console.error(`Hittade inget konto med ${email}. Registrera kontot i appen först.`);
  process.exit(1);
}
console.log(`${email} finns. Sätt ADMIN_EMAIL=${email} i serverns miljö och starta om servern.`);
