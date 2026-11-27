// Gör en befintlig användare till administratör.
// Användning: npm run seed:admin -- elev@exempel.se
import { db } from '../server/db.mjs';

const email = (process.argv[2] || '').trim().toLowerCase();
if (!email) {
  console.error('Ange e-postadressen för kontot som ska bli administratör.');
  process.exit(1);
}
const result = db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run(email);
if (result.changes === 0) {
  console.error(`Hittade inget konto med ${email}. Registrera kontot i appen först.`);
  process.exit(1);
}
console.log(`${email} är nu administratör.`);
