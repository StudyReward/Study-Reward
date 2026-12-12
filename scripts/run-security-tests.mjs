#!/usr/bin/env node
// H3.7.06: kör enbart säkerhetstesterna, utan de två landningstesterna.
//
// Testgruppen är till för att verifiera ett säkerhetscommit som medvetet inte
// innehåller landningssidan. Den hoppar inte över något i den vanliga sviten:
// `npm test` kör fortfarande `npm run test:security` med alla tester, inklusive
// app-cta och app-entry. Här filtreras bara de två kommandon som läser
// public/index.html och därför kräver landningsfilerna.
//
// Listan läses från package.json så att den inte kan glida ifrån den riktiga
// sviten. Varje kommando körs separat och första felet avbryter med samma
// exitkod.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const chain = String(pkg.scripts?.['test:security'] ?? '');
if (!chain) {
  console.error('FEL: package.json saknar test:security');
  process.exit(1);
}

const LANDING_TESTS = ['tests/security/app-cta.test.mjs', 'tests/security/app-entry.test.mjs'];
const commands = chain.split(' && ').map((part) => part.trim()).filter(Boolean);
const selected = commands.filter((command) => !LANDING_TESTS.some((file) => command.includes(file)));

if (selected.length === 0) {
  console.error('FEL: inga säkerhetstester hittades i test:security');
  process.exit(1);
}

console.log(`Säkerhetssvit utan landningstester: ${selected.length} kommandon `
  + `(hoppar över ${commands.length - selected.length} som kräver public/index.html).`);

for (const command of selected) {
  const result = spawnSync(command, { cwd: ROOT, stdio: 'inherit', shell: true, env: process.env });
  if (result.error) {
    console.error(`FEL: kunde inte köra "${command}": ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`FEL: "${command}" avslutades med exit ${result.status}`);
    process.exit(result.status ?? 1);
  }
}

console.log('Säkerhetssviten utan landningstester är grön.');
