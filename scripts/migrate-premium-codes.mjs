#!/usr/bin/env node
// H3.6.98 – tar bort klartextkolumnen i premium_codes.
//
// Körs ALDRIG automatiskt. Standard är torrkörning som bara räknar rader.
// Migreringen är oåterkallelig: när kolumnen är borta finns klartexten inte
// kvar någonstans, och en förlorad kod måste ersättas med en ny.
//
//   node scripts/migrate-premium-codes.mjs                 # torrkörning
//   node scripts/migrate-premium-codes.mjs --apply         # kör migreringen
//   DATA_DIR=/srv/studyreward-data node scripts/... --apply
//
// Ta en verifierad backup först och pröva på en kopia (se
// docs/premium-code-migration.md). Skriptet skriver aldrig ut en kod.
import fs from 'node:fs';
import path from 'node:path';

const fail = (message) => { console.error(`FEL: ${message}`); process.exit(1); };

const args = process.argv.slice(2);
let apply = false;
for (const arg of args) {
  if (arg === '--apply') { apply = true; continue; }
  if (arg === '--help' || arg === '-h') {
    console.log('Användning: node scripts/migrate-premium-codes.mjs [--apply]');
    console.log('  Utan --apply görs bara en torrkörning. Klartextkoder skrivs aldrig ut.');
    process.exit(0);
  }
  fail(`okänt argument: ${arg}`);
}

const dataDir = path.resolve(process.env.DATA_DIR ?? path.join(process.cwd(), 'data'));
const dbFile = path.join(dataDir, 'studyreward.db');
if (!fs.existsSync(dbFile)) fail(`hittar ingen databas på ${dbFile}`);
if (!fs.lstatSync(dbFile).isFile()) fail(`${dbFile} är inte en vanlig fil – avbryter`);
// Sätts före importen: db.mjs läser DATA_DIR när modulen laddas.
process.env.DATA_DIR = dataDir;

const { db } = await import('../server/db.mjs');
const { planPremiumCodeMigration, migratePremiumCodesToHashOnly } = await import('../server/premium-code-migration.mjs');

// H3.6.98 (granskning): process.exit() inuti try hoppar över finally, så
// databasen stängdes aldrig innan "PASS" skrevs. Nu stängs anslutningen
// (och WAL checkpoints) först, och först därefter skrivs resultatet.
let exitCode = 0;
// H3.7.01: fail() anropar process.exit, som hoppar över finally. Databasen
// måste därför stängas (och WAL checkpointas) före varje sådan utgång.
const failAfterClose = (message) => {
  try { db.close(); } catch { /* redan stängd */ }
  fail(message);
};
try {
  const plan = planPremiumCodeMigration(db);
  if (plan.state === 'missing') failAfterClose('tabellen premium_codes finns inte i databasen');
  if (plan.state === 'hash-only') {
    console.log('PASS: premium_codes innehåller redan bara hash. Ingenting ändrades.');
  } else {
    console.log(`Premiumkoder: ${plan.rows} rad(er), ${plan.missingHash} utan hash, `
      + `${plan.conflicts} med avvikande hash, ${plan.duplicates} hash-dubblett(er).`);
    if (!apply) {
      console.log(plan.canApply
        ? 'Torrkörning: migreringen kan köras. Kör igen med --apply för att ta bort klartextkolumnen.'
        : 'Torrkörning: migreringen kan INTE köras förrän avvikelserna är utredda.');
      console.log('Ingenting har ändrats.');
      exitCode = plan.canApply ? 0 : 1;
    } else {
      const result = migratePremiumCodesToHashOnly({ database: db, apply: true });
      console.log(`PASS: ${result.rows} kod(er) migrerade till hash-only. `
        + `integritet=${result.integrity}, klartextkolumn=${result.plaintextColumn ? 'kvar' : 'borta'}.`);
      exitCode = result.plaintextColumn ? 1 : 0;
    }
  }
} finally {
  try { db.close(); } catch { /* redan stängd */ }
}

if (apply && exitCode === 0) {
  console.log('Klartextkolumnen är borta ur databasen och WAL är trunkerad. Kopior som togs'
    + ' före migreringen (även offsite) innehåller fortfarande klartext och måste hanteras separat.');
  console.log('Koder som inte sparades vid skapandet måste ersättas.');
}
process.exit(exitCode);
