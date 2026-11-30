#!/usr/bin/env node
// Read-only kontroll: finns några råa sessionstoken kvar på disk?
// Skriver aldrig ut tokenvärden eller hashvärden – bara antal och filnamn.
//
// Användning:
//   node scripts/verify-token-storage.mjs [--data-dir <katalog>]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const args = process.argv.slice(2);
const valueOf = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};
const DATA_DIR = path.resolve(valueOf('--data-dir', process.env.DATA_DIR || path.join(process.cwd(), 'data')));
const DB_PATH = path.join(DATA_DIR, 'studyreward.db');
const MAX_FILE_BYTES = 50 * 1024 * 1024;

if (!fs.existsSync(DB_PATH)) {
  console.error(`FEL: hittar ingen databas på ${DB_PATH}`);
  process.exit(1);
}

const db = new DatabaseSync(DB_PATH, { readOnly: true });
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map((row) => row.name);
const plainTokenColumns = [];
for (const table of tables) {
  for (const column of db.prepare(`PRAGMA table_info("${table}")`).all()) {
    if (/^token$/i.test(column.name)) plainTokenColumns.push(`${table}.${column.name}`);
  }
}
const sessionColumns = db.prepare('PRAGMA table_info(sessions)').all().map((column) => column.name);
const storedHashes = db.prepare('SELECT token_hash AS h FROM sessions').all().map((row) => row.h);
const hashes = new Set(storedHashes);
const malformedHashes = storedHashes.filter((value) => !/^[0-9a-f]{64}$/.test(String(value))).length;
db.close();

const files = [];
const walk = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
};
walk(DATA_DIR);

const hits = [];
let rawTotal = 0;
for (const file of files) {
  const stat = fs.statSync(file);
  if (!stat.isFile() || stat.size > MAX_FILE_BYTES) continue;
  const text = fs.readFileSync(file).toString('latin1');
  const candidates = text.match(/(?<![0-9a-fA-F])[0-9a-f]{64}(?![0-9a-fA-F])/g) || [];
  let raw = 0;
  for (const candidate of new Set(candidates)) {
    if (hashes.has(crypto.createHash('sha256').update(candidate).digest('hex'))) raw += 1;
  }
  if (raw) { rawTotal += raw; hits.push(`${path.relative(DATA_DIR, file)}: ${raw}`); }
}

const schemaOk = sessionColumns.includes('token_hash') && !sessionColumns.includes('token');
console.log(`Databas: ${path.relative(process.cwd(), DB_PATH) || DB_PATH}`);
console.log(`  sessionstabell: ${sessionColumns.join(',')}`);
console.log(`  sessioner: ${storedHashes.length}, ogiltiga hashformat: ${malformedHashes}`);
console.log(`  kolumner som heter "token": ${plainTokenColumns.length ? plainTokenColumns.join(', ') : 'inga'}`);
console.log(`Filer genomsökta: ${files.length}`);
console.log(`Råa sessionstoken på disk: ${rawTotal}`);
if (hits.length) console.log(`  träffar: ${hits.join(', ')}`);

const ok = schemaOk && rawTotal === 0 && plainTokenColumns.length === 0 && malformedHashes === 0;
console.log(ok ? 'PASS: endast hashade sessionstoken lagras.' : 'FAIL: kontrollera ovanstående.');
process.exit(ok ? 0 : 1);
