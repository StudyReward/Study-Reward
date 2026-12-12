#!/usr/bin/env node
// H3.7.04: listningen av uploads-arkivet strömmas till en temporär fil.
//
// Testet prövar att en stor arkivlista läses utan att all rå text hamnar i en
// enda buffer, att poster och typer är desamma som förut, och att ett skadat
// eller avkortat arkiv fortfarande avvisas. Inget test rör data/.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import { check, summary } from '../support/server-harness.mjs';
import { readTarListing } from '../../scripts/backup-lib.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-tar-stream-'));
const MiB = 1024 * 1024;

try {
  // ------------------------------------------------------------- stor arkiv
  const bigRoot = path.join(WORK, 'big');
  const files = path.join(bigRoot, 'uploads');
  fs.mkdirSync(files, { recursive: true, mode: 0o700 });
  const count = 3000;
  for (let index = 0; index < count; index += 1) {
    // Långa namn gör listningen större än en liten standardbuffer.
    fs.writeFileSync(path.join(files, `fil-${String(index).padStart(5, '0')}-${'x'.repeat(60)}.txt`), 'x');
  }
  const bigArchive = path.join(WORK, 'uploads.tar.gz');
  execFileSync('tar', ['-czf', bigArchive, '-C', bigRoot, 'uploads'], { stdio: 'pipe' });

  const before = process.memoryUsage().heapUsed;
  const entries = readTarListing(bigArchive);
  const after = process.memoryUsage().heapUsed;
  check('en stor listning läses', entries.length === count + 1, String(entries.length));
  check('katalogposten har typ d',
    entries.some((entry) => entry.name.replace(/\/$/, '') === 'uploads' && entry.type === 'd'),
    JSON.stringify(entries.slice(0, 3)));
  check('filposter har typ -',
    entries.filter((entry) => entry.type === '-').length === count);
  check('listningen håller minnet under 64 MiB för 3000 poster',
    after - before < 64 * MiB, `${Math.round((after - before) / MiB)} MiB`);

  // --------------------------------------------------------------- symlänk
  const linkRoot = path.join(WORK, 'links');
  fs.mkdirSync(path.join(linkRoot, 'uploads'), { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(linkRoot, 'uploads', 'riktig.txt'), 'x');
  fs.symlinkSync('riktig.txt', path.join(linkRoot, 'uploads', 'lank.txt'));
  const linkArchive = path.join(WORK, 'links.tar.gz');
  execFileSync('tar', ['-czf', linkArchive, '-C', linkRoot, 'uploads'], { stdio: 'pipe' });
  const linkEntries = readTarListing(linkArchive);
  check('symlänk rapporteras som typ l',
    linkEntries.some((entry) => entry.name === 'uploads/lank.txt' && entry.type === 'l'),
    JSON.stringify(linkEntries));

  // ------------------------------------------------------- avkortat arkiv
  const truncated = path.join(WORK, 'truncated.tar.gz');
  const full = fs.readFileSync(bigArchive);
  fs.writeFileSync(truncated, full.subarray(0, Math.floor(full.length / 2)));
  let truncatedError = null;
  try { readTarListing(truncated); } catch (caught) { truncatedError = String(caught?.message ?? caught); }
  check('ett avkortat arkiv avvisas', /kan inte läsas|kan inte listas|avbruten/.test(truncatedError ?? ''),
    String(truncatedError));

  // ---------------------------------------------------------- skräpindata
  const garbage = path.join(WORK, 'garbage.tar.gz');
  fs.writeFileSync(garbage, Buffer.from('detta är inte en tar-fil'));
  let garbageError = null;
  try { readTarListing(garbage); } catch (caught) { garbageError = String(caught?.message ?? caught); }
  check('skräpindata avvisas', /kan inte läsas|kan inte listas/.test(garbageError ?? ''), String(garbageError));

  // -------------------------------------------------- ingen tempfil kvar
  const left = fs.readdirSync(os.tmpdir()).filter((name) => name.startsWith('sr-tar-list-'));
  check('inga temporära listningsfiler ligger kvar', left.length === 0, left.join(','));
} finally {
  try { fs.rmSync(WORK, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary() === 0 ? 0 : 1);
