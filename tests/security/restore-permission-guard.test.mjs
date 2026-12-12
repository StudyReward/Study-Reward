// H3.6.98: återställningen ska vägra en backupkatalog som grupp eller andra
// kan skriva i.
//
// H3.6.97 kontrollerade bara `backup.mjs --verify`. restore.mjs anropade
// verifyBackup direkt, som bara *varnar* för 0770/0755. En gruppmedlem kunde
// därför byta ut databas, arkiv och SHA256SUMS tillsammans och få en förfalskad
// databas återställd. Testet kör det riktiga skriptet mot en isolerad katalog.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-restore-perm-'));
const DATA_DIR = path.join(WORK, 'data');
const BACKUP_DIR = path.join(WORK, 'backup');
// En ledig port långt från testsvitens vanliga; servern ska vara stoppad.
const PORT = 25_000 + Math.floor(Math.random() * 5_000);

function restoreAgainst(dir) {
  return spawnSync(process.execPath, [
    path.join(ROOT, 'scripts/restore.mjs'), dir,
    '--data-dir', DATA_DIR, '--port', String(PORT), '--yes',
  ], { cwd: ROOT, encoding: 'utf8', timeout: 30_000 });
}

try {
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  fs.mkdirSync(BACKUP_DIR, { recursive: true, mode: 0o700 });
  fs.chmodSync(BACKUP_DIR, 0o770);
  check('testets backupkatalog har 0770', (fs.lstatSync(BACKUP_DIR).mode & 0o777) === 0o770,
    (fs.lstatSync(BACKUP_DIR).mode & 0o777).toString(8));

  const refused = restoreAgainst(BACKUP_DIR);
  const output = `${refused.stdout ?? ''}${refused.stderr ?? ''}`;
  check('återställningen avbryter en katalog som gruppen kan skriva i',
    refused.status === 1, `status=${refused.status} ${output.slice(-300)}`);
  check('felet förklarar behörighetskravet',
    /grupp och andra får inte ha åtkomst/.test(output), output.slice(-300));
  check('inget lås lämnas kvar efter avbrottet',
    !fs.existsSync(path.join(DATA_DIR, '.backup.lock')),
    fs.readdirSync(DATA_DIR).join(','));

  fs.chmodSync(BACKUP_DIR, 0o700);
  const missing = restoreAgainst(path.join(WORK, 'finns-inte'));
  check('en saknad backupkatalog ger fortfarande ett tydligt fel och exit 1',
    missing.status === 1 && !/grupp och andra/.test(`${missing.stdout}${missing.stderr}`),
    `${missing.status} ${String(missing.stderr).slice(-200)}`);
} finally {
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
