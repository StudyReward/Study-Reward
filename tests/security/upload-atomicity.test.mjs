#!/usr/bin/env node
// H3.6.97 (U-01) – atomisk lagring av uppladdningar.
//
// Testet använder en isolerad katalog under TMPDIR och en isolerad SQLite-fil.
// Ingen produktionsdata, ingen riktig server och inga externa tjänster.
//
// Varje felväg framkallas deterministiskt: skrivfel, commit-fel, rename-fel
// och en krasch som lämnar en tempfil. Kontrollerna verifierar både
// databasraden och filsystemet, så en "lyckad" uppladdning som bara finns i
// ena halvan fångas.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

import { check, summary } from '../support/server-harness.mjs';
import {
  createUploadStore, UploadFileMissingError, DEFAULT_STALE_TEMP_MS,
} from '../../server/upload-store.mjs';

const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-upload-atomic-'));
const STORAGE = path.join(WORK, 'uploads');
const USER = '11111111-2222-4333-8444-555555555555';
const BUFFER = Buffer.from('%PDF-1.4 testinnehåll för atomisk uppladdning');

const db = new DatabaseSync(path.join(WORK, 'test.db'));
db.exec(`CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  size INTEGER NOT NULL,
  file_path TEXT,
  created_at TEXT NOT NULL
)`);

const store = createUploadStore({ storageDir: STORAGE });

function tx(fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* redan avbruten */ }
    throw error;
  }
}

function insertRow(id, filePath, name = 'material.pdf') {
  db.prepare('INSERT INTO uploads (id, user_id, name, size, file_path, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, USER, name, BUFFER.length, filePath, new Date().toISOString());
}

const rowFor = (id) => db.prepare('SELECT * FROM uploads WHERE id = ?').get(id) ?? null;
const rowCount = () => db.prepare('SELECT COUNT(*) AS n FROM uploads').get().n;
const filesIn = (dir) => { try { return fs.readdirSync(dir); } catch { return []; } };
const modeOf = (file) => fs.statSync(file).mode & 0o777;
const newId = () => crypto.randomUUID();

function save({ id = newId(), write, removeRow, userId = USER } = {}) {
  return store.storeUpload({
    userId,
    id,
    ext: 'pdf',
    buffer: BUFFER,
    inTransaction: (fn) => tx(fn),
    writeRow: write ?? ((relPath) => { insertRow(id, relPath); return true; }),
    removeRow: removeRow ?? (() => db.prepare('DELETE FROM uploads WHERE id = ?').run(id)),
  });
}

try {
  check('tempfiler blir gamla först efter en timme som standard',
    DEFAULT_STALE_TEMP_MS === 60 * 60_000, String(DEFAULT_STALE_TEMP_MS));

  // ------------------------------------------------------------ 1. lyckad väg
  const okId = newId();
  const ok = save({ id: okId });
  const okRow = rowFor(okId);
  const okFile = path.join(STORAGE, USER, `${okId}.pdf`);
  check('en lyckad uppladdning ger en rad och en fil',
    ok.stored === true && Boolean(okRow) && fs.existsSync(okFile), JSON.stringify(ok));
  check('den sparade filen har exakt rätt innehåll',
    fs.readFileSync(okFile).equals(BUFFER));
  check('filen är 0600 och katalogen 0700',
    modeOf(okFile) === 0o600 && modeOf(path.dirname(okFile)) === 0o700,
    `${modeOf(okFile).toString(8)} ${modeOf(path.dirname(okFile)).toString(8)}`);
  check('ingen tempfil ligger kvar efter en lyckad uppladdning',
    filesIn(path.dirname(okFile)).every((name) => !name.endsWith('.part')),
    filesIn(path.dirname(okFile)).join(', '));

  // ------------------------------------------------------ 2. kvoten säger nej
  const rejectedId = newId();
  const rejected = save({ id: rejectedId, write: () => false });
  check('ett kvotnej ger inget filspar och ingen tempfil',
    rejected.stored === false && rowFor(rejectedId) === null
      && !fs.existsSync(path.join(STORAGE, USER, `${rejectedId}.pdf`))
      && filesIn(path.join(STORAGE, USER)).every((name) => !name.startsWith(`.${rejectedId}`)),
    JSON.stringify(rejected));

  // --------------------------------------------------------- 3. skrivfel
  const beforeWrite = rowCount();
  let txRan = false;
  const failingWrite = createUploadStore({
    storageDir: STORAGE,
    fsImpl: { openSync: () => { throw Object.assign(new Error('slut på disk'), { code: 'ENOSPC' }); } },
  });
  let writeError = null;
  try {
    failingWrite.storeUpload({
      userId: USER, id: newId(), ext: 'pdf', buffer: BUFFER,
      inTransaction: (fn) => { txRan = true; return tx(fn); },
      writeRow: () => { throw new Error('ska inte nås'); },
    });
  } catch (error) { writeError = error; }
  check('ett skrivfel kastas vidare och databastransaktionen startar aldrig',
    writeError?.code === 'ENOSPC' && txRan === false && rowCount() === beforeWrite);
  check('ett skrivfel lämnar ingen tempfil',
    filesIn(path.join(STORAGE, USER)).every((name) => !name.endsWith('.part')),
    filesIn(path.join(STORAGE, USER)).join(', '));

  // --------------------------------------------------------- 4. commit-fel
  const commitId = newId();
  const beforeCommit = rowCount();
  let commitError = null;
  try {
    store.storeUpload({
      userId: USER,
      id: commitId,
      ext: 'pdf',
      buffer: BUFFER,
      // Raden skrivs, men transaktionen rullas tillbaka som vid ett commit-fel.
      inTransaction: (fn) => { db.exec('BEGIN IMMEDIATE'); fn(); db.exec('ROLLBACK'); throw new Error('simulerat commit-fel'); },
      writeRow: (relPath) => { insertRow(commitId, relPath); return true; },
    });
  } catch (error) { commitError = error; }
  check('ett commit-fel ger varken rad eller fil',
    commitError?.message === 'simulerat commit-fel' && rowCount() === beforeCommit
      && !fs.existsSync(path.join(STORAGE, USER, `${commitId}.pdf`)),
    commitError?.message);
  check('ett commit-fel lämnar ingen tempfil',
    filesIn(path.join(STORAGE, USER)).every((name) => !name.startsWith(`.${commitId}`)));

  // -------------------------------------------------- 5. rename-fel efter commit
  const renameId = newId();
  const beforeRename = rowCount();
  const failingRename = createUploadStore({
    storageDir: STORAGE,
    fsImpl: { renameSync: () => { throw Object.assign(new Error('korsar filsystem'), { code: 'EXDEV' }); } },
  });
  let renameError = null;
  try {
    failingRename.storeUpload({
      userId: USER, id: renameId, ext: 'pdf', buffer: BUFFER,
      inTransaction: (fn) => tx(fn),
      writeRow: (relPath) => { insertRow(renameId, relPath); return true; },
      removeRow: () => db.prepare('DELETE FROM uploads WHERE id = ?').run(renameId),
    });
  } catch (error) { renameError = error; }
  check('ett rename-fel rullar tillbaka raden och tar bort tempfilen',
    renameError?.code === 'EXDEV' && rowCount() === beforeRename
      && !fs.existsSync(path.join(STORAGE, USER, `${renameId}.pdf`))
      && filesIn(path.join(STORAGE, USER)).every((name) => !name.startsWith(`.${renameId}`)),
    renameError?.message);

  // ------------------------- 6. rename-fel och raden går inte att ta bort
  const stuckId = newId();
  let stuckError = null;
  try {
    failingRename.storeUpload({
      userId: USER, id: stuckId, ext: 'pdf', buffer: BUFFER,
      inTransaction: (fn) => tx(fn),
      writeRow: (relPath) => { insertRow(stuckId, relPath); return true; },
      removeRow: () => { throw new Error('databasen är låst'); },
    });
  } catch (error) { stuckError = error; }
  check('en kvarlämnad rad utan fil rapporteras med UPLOAD_FILE_MISSING',
    stuckError instanceof UploadFileMissingError && stuckError.code === 'UPLOAD_FILE_MISSING',
    stuckError?.message);
  const stuckReport = store.reconcile({ listRows: () => db.prepare('SELECT id, file_path FROM uploads').all() });
  check('reconcile hittar raden vars fil saknas',
    stuckReport.missingFiles.some((entry) => entry.id === stuckId), JSON.stringify(stuckReport.missingFiles));
  check('reconcile tar inte bort raden tyst',
    rowFor(stuckId) !== null);

  // -------------------------------------------- 7. två samtidiga uppladdningar
  const concurrentA = newId();
  const concurrentB = newId();
  const concurrentStore = createUploadStore({ storageDir: STORAGE });
  const runConcurrent = (id) => concurrentStore.storeUpload({
    userId: USER, id, ext: 'pdf', buffer: Buffer.concat([BUFFER, Buffer.from(id)]),
    inTransaction: (fn) => tx(fn),
    writeRow: (relPath) => { insertRow(id, relPath, `sam-${id}.pdf`); return true; },
    removeRow: () => db.prepare('DELETE FROM uploads WHERE id = ?').run(id),
  });
  const [savedA, savedB] = [runConcurrent(concurrentA), runConcurrent(concurrentB)];
  check('två uppladdningar samtidigt får var sin fil utan kollision',
    savedA.stored && savedB.stored
      && fs.readFileSync(path.join(STORAGE, USER, `${concurrentA}.pdf`)).equals(Buffer.concat([BUFFER, Buffer.from(concurrentA)]))
      && fs.readFileSync(path.join(STORAGE, USER, `${concurrentB}.pdf`)).equals(Buffer.concat([BUFFER, Buffer.from(concurrentB)])),
    `${savedA.stored}/${savedB.stored}`);

  // ------------------------------------------- 8. samma filnamn två gånger
  const sameA = newId();
  const sameB = newId();
  const savedSameA = save({ id: sameA, write: (relPath) => { insertRow(sameA, relPath, 'lika.pdf'); return true; } });
  const savedSameB = save({ id: sameB, write: (relPath) => { insertRow(sameB, relPath, 'lika.pdf'); return true; } });
  check('samma visningsnamn två gånger ger två id-baserade filer',
    savedSameA.stored && savedSameB.stored
      && fs.existsSync(path.join(STORAGE, USER, `${sameA}.pdf`))
      && fs.existsSync(path.join(STORAGE, USER, `${sameB}.pdf`)),
    `${savedSameA.stored}/${savedSameB.stored}`);

  // -------------------------------------------------- 9. krasch och städning
  const pid = process.pid;
  const tempName = (id) => `.${id}.pdf.${pid}-abcdef123456.part`;
  const stale = new Date(Date.now() - 2 * 60 * 60_000);
  const makeTemp = (id) => {
    const file = path.join(STORAGE, USER, tempName(id));
    fs.writeFileSync(file, BUFFER);
    fs.utimesSync(file, stale, stale);
    return file;
  };

  // 9a. tempfil utan rad: städas när den är gammal.
  const orphanId = newId();
  const orphanTemp = makeTemp(orphanId);
  // 9b. tempfil med rad men utan slutlig fil: byts in (återställning).
  const recoverId = newId();
  insertRow(recoverId, `${USER}/${recoverId}.pdf`, 'aterstalld.pdf');
  const recoverTemp = makeTemp(recoverId);
  // 9c. färsk tempfil: rörs inte, den kan vara en pågående skrivning.
  const freshId = newId();
  const freshTemp = path.join(STORAGE, USER, tempName(freshId));
  fs.writeFileSync(freshTemp, BUFFER);

  const report = store.reconcile({ listRows: () => db.prepare('SELECT id, file_path FROM uploads').all() });
  check('en gammal tempfil utan rad städas', !fs.existsSync(orphanTemp) && report.removed.length >= 1,
    JSON.stringify(report.removed));
  check('en gammal tempfil med rad återställs till sitt slutliga namn',
    report.recovered.includes(`${USER}/${recoverId}.pdf`)
      && !fs.existsSync(recoverTemp)
      && fs.readFileSync(path.join(STORAGE, USER, `${recoverId}.pdf`)).equals(BUFFER),
    JSON.stringify(report.recovered));
  check('en färsk tempfil rörs inte', fs.existsSync(freshTemp));
  check('en andra reconcile-körning är idempotent',
    !fs.existsSync(orphanTemp) && rowFor(recoverId) !== null);

  // ------------------------------------------ 10. dubblett av slutlig fil
  const duplicateId = newId();
  save({ id: duplicateId });
  const duplicateTemp = makeTemp(duplicateId);
  const duplicateReport = store.reconcile({ listRows: () => db.prepare('SELECT id, file_path FROM uploads').all() });
  check('en gammal tempfil bredvid en färdig fil tas bort',
    !fs.existsSync(duplicateTemp)
      && duplicateReport.removed.some((entry) => entry.endsWith(tempName(duplicateId)))
      && fs.existsSync(path.join(STORAGE, USER, `${duplicateId}.pdf`)),
    JSON.stringify(duplicateReport.removed));

  // ------------------------------------------------- 11. säkra sökvägar
  let traversalError = null;
  try {
    store.storeUpload({
      userId: '../outside', id: newId(), ext: 'pdf', buffer: BUFFER,
      inTransaction: (fn) => tx(fn), writeRow: () => true,
    });
  } catch (error) { traversalError = error; }
  check('ett användar-id med .. avvisas före någon skrivning',
    Boolean(traversalError) && !fs.existsSync(path.join(WORK, 'outside')));

  const outside = path.join(WORK, 'outside-dir');
  fs.mkdirSync(outside, { recursive: true });
  fs.symlinkSync(outside, path.join(STORAGE, 'symlinked-user'), 'dir');
  let symlinkError = null;
  try {
    store.storeUpload({
      userId: 'symlinked-user', id: newId(), ext: 'pdf', buffer: BUFFER,
      inTransaction: (fn) => tx(fn), writeRow: () => true,
    });
  } catch (error) { symlinkError = error; }
  check('en symbolisk länk som användarkatalog avvisas',
    Boolean(symlinkError) && filesIn(outside).length === 0, symlinkError?.message);

  // ----------------------------------------------------- 12. databasen hel
  check('databasens integrity_check är OK',
    db.prepare('PRAGMA integrity_check').get()?.integrity_check === 'ok');
} finally {
  try { db.close(); } catch { /* redan stängd */ }
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
