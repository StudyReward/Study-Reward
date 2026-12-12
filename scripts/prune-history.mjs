#!/usr/bin/env node
// H3.7.04: retention för webhook- och Stripe-historik.
//
// Standard är TORRKÖRNING: ingenting skrivs. Först med både --apply och --yes
// raderas rader, och då bara de som reglerna nedan uttryckligen tillåter.
//
// Principerna:
//  - En webhook som inte är levererad (väntande, dead-letter eller kastad)
//    raderas aldrig automatiskt. Dead-letter och kastade rader är operatörens
//    beslutsunderlag och ska granskas manuellt.
//  - Retry-audit behålls så länge outbox-raden finns. En kastad rads audit
//    försvinner alltså inte när raden blir gammal.
//  - stripe_events är idempotensskyddet. Det raderas först efter en lång
//    karens, och bara om operatören väljer det.
//  - stripe_incidents som är öppna eller granskade raderas aldrig. Bara
//    avslutade ärenden kan bli gamla.
//
// Användning:
//   node scripts/prune-history.mjs [--db <fil>] [--apply --yes]
//     [--outbox-days N] [--retries-days N] [--stripe-events-days N] [--incidents-days N]
//
// Standardvärdena är driftmässiga, inte juridiska. Två tabeller är avstängda
// som standard eftersom de skyddar mot dubbelleverans:
//  - webhook_outbox har dedupe_key UNIQUE. Tas en levererad rad bort kan samma
//    övergång köas igen och skickas en andra gång.
//  - stripe_events är idempotensskyddet. Stripe kan skicka om en gammal
//    händelse manuellt, även efter lång tid.
// Därför kräver de två ett uttryckligt val (t.ex. --outbox-days 365). Audit och
// avslutade incidenter har en rekommenderad men valfri kvarhållning.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DEFAULTS = Object.freeze({
  outboxDays: 0,
  retriesDays: 730,
  stripeEventsDays: 0,
  incidentsDays: 730,
});

const fail = (message) => {
  console.error(`FEL: ${message}`);
  process.exit(1);
};

const USAGE = `Användning: node scripts/prune-history.mjs [--db <fil>] [--apply --yes]
  --db <fil>              databasen (standard: DATA_DIR eller ./data)/studyreward.db
  --apply                 utför raderingen; utan flaggan skrivs bara en rapport
  --yes                   bekräftar raderingen tillsammans med --apply
  --outbox-days N         levererade webhook-rader äldre än N dagar (0 = av; minst 365)
  --retries-days N        audit-rader utan outbox-rad äldre än N dagar (standard 730)
  --stripe-events-days N  stripe_events äldre än N dagar (0 = av; minst 400)
  --incidents-days N      avslutade stripe_incidents äldre än N dagar (standard 730)
  --help                  visa den här texten`;

/** @type {{ db: string | null, apply: boolean, yes: boolean, outboxDays: number, retriesDays: number, stripeEventsDays: number, incidentsDays: number }} */
const opts = { db: null, apply: false, yes: false, ...DEFAULTS };
const argv = process.argv.slice(2);
for (let index = 0; index < argv.length; index += 1) {
  const arg = argv[index];
  const value = () => {
    const next = argv[++index];
    if (next === undefined) fail(`${arg} kräver ett värde`);
    return next;
  };
  if (arg === '--help' || arg === '-h') { console.log(USAGE); process.exit(0); }
  else if (arg === '--apply') opts.apply = true;
  else if (arg === '--yes' || arg === '-y') opts.yes = true;
  else if (arg === '--db') opts.db = value();
  else if (arg.startsWith('--db=')) opts.db = arg.slice('--db='.length);
  else if (arg.startsWith('--outbox-days')) opts.outboxDays = Number(arg.includes('=') ? arg.split('=')[1] : value());
  else if (arg.startsWith('--retries-days')) opts.retriesDays = Number(arg.includes('=') ? arg.split('=')[1] : value());
  else if (arg.startsWith('--stripe-events-days')) opts.stripeEventsDays = Number(arg.includes('=') ? arg.split('=')[1] : value());
  else if (arg.startsWith('--incidents-days')) opts.incidentsDays = Number(arg.includes('=') ? arg.split('=')[1] : value());
  else fail(`okänt argument: ${arg}\n\n${USAGE}`);
}
for (const key of ['outboxDays', 'retriesDays', 'stripeEventsDays', 'incidentsDays']) {
  if (!Number.isInteger(opts[key]) || opts[key] < 0) fail(`${key} måste vara 0 eller ett positivt heltal`);
}
// H3.7.06: hårda golv, inte juridiska krav. Under dem tas skyddet mot
// dubbelleverans bort i praktiken. 0 betyder fortfarande avstängt.
if (opts.outboxDays > 0 && opts.outboxDays < 365) {
  fail('--outbox-days måste vara 0 (av) eller minst 365 dagar. Kortare fönster tar bort dedupe-skyddet.');
}
if (opts.stripeEventsDays > 0 && opts.stripeEventsDays < 400) {
  fail('--stripe-events-days måste vara 0 (av) eller minst 400 dagar. Kortare fönster tar bort idempotensskyddet.');
}
if (opts.apply && !opts.yes) {
  console.error('Avbruten: --apply raderar data. Kör om med --yes efter att ha granskat torrkörningen.');
  process.exit(2);
}
if (!opts.apply && opts.yes) fail('--yes används bara tillsammans med --apply');

const dbFile = path.resolve(opts.db || path.join(process.env.DATA_DIR || path.join(process.cwd(), 'data'), 'studyreward.db'));
let db;
try {
  db = new DatabaseSync(dbFile, { readOnly: !opts.apply });
  // H3.7.06: servern kan skriva samtidigt. Vänta kort i stället för att ge upp
  // direkt; blir det ändå upptaget rullas hela transaktionen tillbaka.
  db.exec('PRAGMA busy_timeout = 5000');
} catch (error) {
  fail(`kan inte öppna ${dbFile}: ${error.message}`);
}
if (!opts.apply) {
  // En skrivskyddad anslutning kan inte råka ändra något, inte ens av misstag.
}

const iso = (days) => new Date(Date.now() - days * 86_400_000).toISOString();

function countReady(table, where, cutoff) {
  return db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`).get(cutoff).n;
}

try {
  const quick = db.prepare('PRAGMA quick_check').get()?.quick_check;
  if (quick !== 'ok') fail(`databasen klarar inte quick_check (${quick}) – ingenting raderas`);

  // Verktyget migrerar inte själv. En databas som servern aldrig har öppnat
  // saknar kolumnerna, och då ska ingenting raderas av misstag.
  const tables = new Set(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map((row) => row.name));
  for (const table of ['webhook_outbox', 'webhook_outbox_retries', 'stripe_events', 'stripe_incidents']) {
    if (!tables.has(table)) fail(`tabellen ${table} saknas – starta servern en gång så att schemat migreras`);
  }
  const outboxColumns = new Set(db.prepare('PRAGMA table_info(webhook_outbox)').all().map((row) => row.name));
  for (const column of ['created_at', 'sent_at', 'dead_letter_at', 'discarded_at']) {
    if (!outboxColumns.has(column)) fail(`webhook_outbox saknar ${column} – starta servern en gång så att schemat migreras`);
  }

  const plan = [];
  if (opts.outboxDays > 0) {
    plan.push({
      name: 'webhook_outbox (levererade)',
      table: 'webhook_outbox',
      where: 'sent_at IS NOT NULL AND dead_letter_at IS NULL AND discarded_at IS NULL AND created_at < ?',
      cutoff: iso(opts.outboxDays),
    });
  }
  if (opts.retriesDays > 0) {
    // En kastad rads audit är beviset på operatörens beslut och raderas aldrig
    // automatiskt, inte ens när outbox-raden har försvunnit.
    plan.push({
      name: 'webhook_outbox_retries (utan kvarvarande rad)',
      table: 'webhook_outbox_retries',
      where: "created_at < ? AND result <> 'discarded' AND outbox_id NOT IN (SELECT id FROM webhook_outbox)",
      cutoff: iso(opts.retriesDays),
    });
  }
  if (opts.stripeEventsDays > 0) {
    plan.push({
      name: 'stripe_events',
      table: 'stripe_events',
      where: 'handled_at < ?',
      cutoff: iso(opts.stripeEventsDays),
    });
  }
  if (opts.incidentsDays > 0) {
    plan.push({
      name: 'stripe_incidents (avslutade)',
      table: 'stripe_incidents',
      where: "status = 'resolved' AND resolved_at IS NOT NULL AND resolved_at < ?",
      cutoff: iso(opts.incidentsDays),
    });
  }

  console.log(`Retention ${opts.apply ? '(APPLY)' : '(torrkörning)'} för ${dbFile}`);
  for (const [name, days] of [['webhook_outbox (levererade)', opts.outboxDays], ['stripe_events', opts.stripeEventsDays]]) {
    if (days === 0) console.log(`  ${name}: avstängd (0 dagar) – dedupe/idempotens skyddas`);
  }
  let total = 0;
  for (const item of plan) {
    const ready = countReady(item.table, item.where, item.cutoff);
    total += ready;
    console.log(`  ${item.name}: ${ready} rad(er) före ${item.cutoff}`);
  }
  console.log(`  Summa: ${total} rad(er). Väntande, dead-letter och kastade webhooks rörs aldrig.`);

  if (!opts.apply) {
    console.log('Torrkörning: ingenting har ändrats. Kör med --apply --yes för att radera.');
    db.close();
    process.exit(0);
  }

  db.exec('BEGIN IMMEDIATE');
  try {
    for (const item of plan) {
      // Bunden sats och små omgångar: ingen stor transaktion, ingen strängkonkat.
      let removed = 0;
      for (;;) {
        const result = db.prepare(`DELETE FROM ${item.table} WHERE rowid IN (
          SELECT rowid FROM ${item.table} WHERE ${item.where} LIMIT 5000)`).run(item.cutoff);
        removed += Number(result.changes ?? 0);
        if (!result.changes) break;
      }
      console.log(`  Raderade ${removed} ur ${item.table}.`);
    }
    db.exec('COMMIT');
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    const busy = /SQLITE_BUSY|database is locked/i.test(String(error.message));
    if (busy) {
      fail('raderingen avbröts: databasen var upptagen (SQLITE_BUSY) och hela transaktionen rullades tillbaka. Kör igen när appen är lugn eller stoppa appen först.');
    }
    fail(`raderingen avbröts och rullades tillbaka: ${error.message}`);
  }
  console.log('Klart. Kör en verifierad backup efter retention om raderingen var stor.');
} finally {
  try { db.close(); } catch { /* redan stängd */ }
}
if (!fs.existsSync(dbFile)) fail(`databasen försvann under körningen: ${dbFile}`);
