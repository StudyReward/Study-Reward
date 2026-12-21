// Gör en befintlig användare till administratör (role = 'admin' i databasen).
// Kontot får då både adminåtkomst och Premium automatiskt.
// Användning: npm run seed:admin -- elev@exempel.se
// Kräver delad datakatalog: STUDYREWARD_ALLOW_SHARED_DATA_DIR=1 DATA_DIR=...
import { db } from '../server/db.mjs';

const email = (process.argv[2] || '').trim().toLowerCase();
if (!email) {
  console.error('Ange e-postadressen för kontot som ska vara administratör.');
  process.exit(1);
}
const user = db.prepare(`SELECT id, email, role FROM users
  WHERE lower(trim(email)) = ?
  ORDER BY CASE WHEN email = ? THEN 0 ELSE 1 END, created_at ASC, rowid ASC LIMIT 1`).get(email, email);
if (!user) {
  console.error(`Hittade inget konto med ${email}. Registrera kontot i appen först.`);
  process.exit(1);
}
const changed = db.prepare(`UPDATE users SET role = 'admin'
  WHERE id = ? AND lower(trim(COALESCE(role, ''))) <> 'admin'`).run(user.id).changes;
console.log(changed
  ? `${email} har nu rollen admin i databasen. Kontot får adminåtkomst och Premium automatiskt.`
  : `${email} har redan rollen admin. Kontot får adminåtkomst och Premium automatiskt.`);
console.log(`Vill du även styra behörigheten via miljön: sätt ADMIN_EMAIL=${email} och starta om servern.`);
