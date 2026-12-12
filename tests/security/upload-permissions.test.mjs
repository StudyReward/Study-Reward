#!/usr/bin/env node
// H3.6.99: regressionstester för scripts/fix-upload-permissions.mjs.
//
// Testet bevisar att kommandot rättar mode 0644/0755 till 0600/0700, att det
// inte ändrar innehåll, att det hoppar över symboliska länkar och att en
// torrkörning inte ändrar något. Allt arbete sker under TMPDIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCRIPT = path.join(ROOT, 'scripts', 'fix-upload-permissions.mjs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-upload-perms-'));
const run = (args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const modeOf = (target) => fs.statSync(target).mode & 0o777;

try {
  const data = path.join(tmp, 'data');
  const userDir = path.join(data, 'uploads', 'user-1');
  fs.mkdirSync(userDir, { recursive: true, mode: 0o755 });
  fs.chmodSync(path.join(data, 'uploads'), 0o755);
  fs.chmodSync(userDir, 0o755);
  const loose = path.join(userDir, 'file.txt');
  fs.writeFileSync(loose, 'innehåll');
  fs.chmodSync(loose, 0o644);
  const good = path.join(userDir, 'good.txt');
  fs.writeFileSync(good, 'bra');
  fs.chmodSync(good, 0o600);
  const before = sha(loose);

  const dry = run(['--data-dir', data]);
  check('torrkörning: exit 0', dry.status === 0, dry.stderr);
  check('torrkörning: ändrar inte mode', modeOf(loose) === 0o644, modeOf(loose).toString(8));
  check('torrkörning: säger att ingenting ändrats', /TORRKÖRNING/.test(dry.stdout), dry.stdout);

  const applied = run(['--data-dir', data, '--apply']);
  check('apply: exit 0', applied.status === 0, applied.stderr);
  check('apply: filen blir 0600', modeOf(loose) === 0o600, modeOf(loose).toString(8));
  check('apply: katalogen blir 0700', modeOf(userDir) === 0o700, modeOf(userDir).toString(8));
  check('apply: innehållet är oförändrat', sha(loose) === before);
  check('apply: redan korrekt fil lämnas', modeOf(good) === 0o600);

  const link = path.join(userDir, 'link.txt');
  fs.symlinkSync('/etc/hostname', link);
  const withLink = run(['--data-dir', data, '--apply']);
  check('symlink: hoppas över utan fel', withLink.status === 0 && /symboliska länkar:\s+1/.test(withLink.stdout), withLink.stdout);
  check('symlink: målet utanför katalogen rörs inte', fs.existsSync(link) && fs.lstatSync(link).isSymbolicLink());

  const missing = run(['--data-dir', path.join(tmp, 'finns-inte')]);
  check('saknad katalog: exit 1', missing.status === 1 && /hittar ingen uppladdningskatalog/.test(missing.stderr), missing.stderr);

  const unknown = run(['--fel']);
  check('okänt argument: exit 1', unknown.status === 1 && /okänt argument/.test(unknown.stderr), unknown.stderr);

  // --------------------------------------- H3.7.00: plan, idempotens, fel
  const data2 = path.join(tmp, 'data2');
  const dir2 = path.join(data2, 'uploads', 'user-2');
  fs.mkdirSync(dir2, { recursive: true, mode: 0o700 });
  fs.chmodSync(path.join(data2, 'uploads'), 0o700);
  fs.chmodSync(dir2, 0o700);
  const planned = path.join(dir2, 'planned.txt');
  fs.writeFileSync(planned, 'planerad');
  fs.chmodSync(planned, 0o644);
  const dry2 = run(['--data-dir', data2]);
  check('torrkörning: listar varje planerad ändring',
    dry2.status === 0 && /SKULLE ÄNDRA user-2\/planned\.txt\s+0644 -> 0600/.test(dry2.stdout), dry2.stdout);
  check('torrkörning: mode är kvar efter listningen', modeOf(planned) === 0o644);
  const apply2 = run(['--data-dir', data2, '--apply']);
  check('apply: ändrar den listade filen', apply2.status === 0 && modeOf(planned) === 0o600);
  const again = run(['--data-dir', data2, '--apply']);
  check('andra körningen är idempotent',
    again.status === 0 && /filer att rätta:\s+0/.test(again.stdout), again.stdout);

  // En katalog som grupp/andra får skriva i är inte ett känt äldre värde.
  // Kommandot ska stanna utan att ändra något, även med --apply.
  const data3 = path.join(tmp, 'data3');
  const dir3 = path.join(data3, 'uploads', 'user-3');
  fs.mkdirSync(dir3, { recursive: true, mode: 0o700 });
  fs.chmodSync(path.join(data3, 'uploads'), 0o700);
  fs.chmodSync(dir3, 0o777);
  const unsafeFile = path.join(dir3, 'unsafe.txt');
  fs.writeFileSync(unsafeFile, 'orörd');
  fs.chmodSync(unsafeFile, 0o644);
  const unsafeHash = sha(unsafeFile);
  const unsafe = run(['--data-dir', data3, '--apply']);
  check('farlig katalogbehörighet: exit 1',
    unsafe.status === 1 && /farliga behörigheter/.test(unsafe.stderr), unsafe.stderr);
  check('farlig katalogbehörighet: ingenting ändras',
    modeOf(dir3) === 0o777 && modeOf(unsafeFile) === 0o644 && sha(unsafeFile) === unsafeHash,
    `${modeOf(dir3).toString(8)} / ${modeOf(unsafeFile).toString(8)}`);

  const data4 = path.join(tmp, 'data4');
  const dir4 = path.join(data4, 'uploads', 'user-4');
  fs.mkdirSync(dir4, { recursive: true, mode: 0o700 });
  fs.chmodSync(path.join(data4, 'uploads'), 0o700);
  const writable = path.join(dir4, 'writable.txt');
  fs.writeFileSync(writable, 'gruppskrivbar');
  fs.chmodSync(writable, 0o664);
  const groupWritable = run(['--data-dir', data4, '--apply']);
  check('gruppskrivbar fil: exit 1 och oförändrad',
    groupWritable.status === 1 && modeOf(writable) === 0o664, groupWritable.stderr);

  // Ägarfel kan bara framkallas som root. På en vanlig utvecklarmaskin är
  // kontrollen därför BLOCKED; koden finns och prövas i CI när testet körs som
  // root (det gör den inte i den här miljön).
  if (typeof process.getuid === 'function' && process.getuid() === 0) {
    const data5 = path.join(tmp, 'data5');
    const dir5 = path.join(data5, 'uploads', 'user-5');
    fs.mkdirSync(dir5, { recursive: true, mode: 0o700 });
    fs.chmodSync(path.join(data5, 'uploads'), 0o700);
    const foreign = path.join(dir5, 'foreign.txt');
    fs.writeFileSync(foreign, 'främmande');
    fs.chmodSync(foreign, 0o644);
    fs.chownSync(foreign, 65534, 65534);
    const owner = run(['--data-dir', data5, '--apply']);
    check('oväntad ägare: exit 1 och oförändrad',
      owner.status === 1 && /måste ägas av uid/.test(owner.stderr) && modeOf(foreign) === 0o644,
      owner.stderr);
  }

  const fifoDir = path.join(data4, 'uploads', 'user-4');
  const fifo = path.join(fifoDir, 'pipe');
  const fifoResult = spawnSync('mkfifo', [fifo], { encoding: 'utf8' });
  if (fifoResult.status === 0) {
    const withFifo = run(['--data-dir', data4]);
    check('oväntad posttyp (fifo): exit 1',
      withFifo.status === 1 && /inte en vanlig fil/.test(withFifo.stderr), withFifo.stderr);
  }
} catch (error) {
  console.error(error);
  process.exit(1);
} finally {
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
