#!/usr/bin/env node
// Tester för scripts/verify-backups.mjs.
//
// Allt arbete sker i en egen katalog under TMPDIR: inga live-data och inga
// riktiga backuper läses eller ändras. Varje skada görs på en kopia.
import fs from 'node:fs';
import path from 'node:path';
import { createHarness } from '../restore/harness.mjs';

const h = createHarness('sr-verify-');
const { check } = h;

const source = h.newData('vb');
const good = h.newBackup(source, 'vb-good');
const NAME = 'clean-20260101T000000000Z';

const copyBackup = (root, name = NAME) => {
  const target = path.join(root, name);
  fs.cpSync(good, target, { recursive: true });
  return target;
};

// ------------------------------------------------------------- alla OK
const okRoot = path.join(h.tmp, 'ok', 'backups');
fs.mkdirSync(okRoot, { recursive: true, mode: 0o700 });
copyBackup(okRoot);
const beforeTree = h.snapshotTree(okRoot);
const ok = h.runVerifyBackups([okRoot]);
check('verify-backups: alla OK ger exit 0', ok.code === 0, ok.out);
check('verify-backups: rapporterar varje backup separat', new RegExp(`\\[1/1\\] ${NAME}`).test(ok.out), ok.out);
check('verify-backups: visar PASS och räknevärden', /PASS/.test(ok.out) && /användare=1/.test(ok.out), ok.out);
check('verify-backups: visar uploads-arkiv', /uploads-arkiv: 1 filer/.test(ok.out), ok.out);
check('verify-backups: ändrar ingenting', h.snapshotTree(okRoot) === beforeTree);

// ------------------------------------------------------- hjälpare för skador
const damaged = (tag, mutate) => {
  const root = path.join(h.tmp, tag, 'backups');
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  const target = copyBackup(root);
  mutate(target);
  const before = h.snapshotTree(root);
  const run = h.runVerifyBackups([root]);
  return { run, unchanged: h.snapshotTree(root) === before };
};

const badDb = damaged('skadad-db', (target) => {
  const file = path.join(target, 'studyreward.db');
  fs.truncateSync(file, fs.statSync(file).size - 1);
});
check('verify-backups: skadad databas ger exit 1', badDb.run.code === 1, badDb.run.out);
check('verify-backups: skadad databas rapporteras med namn', new RegExp(`\\[1/1\\] ${NAME}`).test(badDb.run.out) && /FAIL/.test(badDb.run.out), badDb.run.out);
check('verify-backups: skadad databas lämnas orörd', badDb.unchanged);

const badArchive = damaged('skadad-arkiv', (target) => {
  const file = path.join(target, 'uploads.tar.gz');
  const buffer = fs.readFileSync(file);
  buffer[buffer.length - 1] ^= 0xff;
  fs.writeFileSync(file, buffer);
});
check('verify-backups: skadat arkiv ger exit 1', badArchive.run.code === 1, badArchive.run.out);
check('verify-backups: skadat arkiv lämnas orört', badArchive.unchanged);

const badExtra = damaged('extra-fil', (target) => {
  fs.writeFileSync(path.join(target, 'kvarlamnad.tmp'), 'x');
});
check('verify-backups: oväntad fil ger exit 1', badExtra.run.code === 1, badExtra.run.out);
check('verify-backups: oväntad fil rapporteras', /oväntad post/.test(badExtra.run.out), badExtra.run.out);

const badSums = damaged('utan-sums', (target) => {
  fs.rmSync(path.join(target, 'SHA256SUMS'));
});
check('verify-backups: saknad SHA256SUMS ger exit 1', badSums.run.code === 1, badSums.run.out);
check('verify-backups: saknad SHA256SUMS rapporteras', /saknar SHA256SUMS/.test(badSums.run.out), badSums.run.out);

const badSymlink = damaged('symlink', (target) => {
  fs.rmSync(path.join(target, 'studyreward.db'));
  fs.symlinkSync(path.join(good, 'studyreward.db'), path.join(target, 'studyreward.db'));
});
check('verify-backups: symlink i backupen ger exit 1', badSymlink.run.code === 1, badSymlink.run.out);
check('verify-backups: symlink rapporteras', /symbolisk länk/.test(badSymlink.run.out), badSymlink.run.out);

// --------------------------------------------------- blandad katalog + kantfall
const mixedRoot = path.join(h.tmp, 'blandad', 'backups');
fs.mkdirSync(mixedRoot, { recursive: true, mode: 0o700 });
copyBackup(mixedRoot, 'clean-20260101T000000000Z');
copyBackup(mixedRoot, 'clean-20260102T000000000Z');
fs.truncateSync(path.join(mixedRoot, 'clean-20260102T000000000Z', 'studyreward.db'), 100);
const mixed = h.runVerifyBackups([mixedRoot]);
check('verify-backups: blandad katalog ger exit 1', mixed.code === 1, mixed.out);
check('verify-backups: båda rapporteras', /\[1\/2\]/.test(mixed.out) && /\[2\/2\]/.test(mixed.out), mixed.out);
check('verify-backups: sammanfattar 1 OK och 1 fel', /1 OK, 1 felaktig\(a\) av 2 backuper/.test(mixed.out), mixed.out);
check('verify-backups: namnger den felaktiga', /Felaktiga: clean-20260102T000000000Z/.test(mixed.out), mixed.out);

const emptyRoot = path.join(h.tmp, 'tom', 'backups');
fs.mkdirSync(emptyRoot, { recursive: true, mode: 0o700 });
const empty = h.runVerifyBackups([emptyRoot]);
check('verify-backups: tom katalog ger exit 0 med besked', empty.code === 0 && /Inga backuper hittades/.test(empty.out), empty.out);

const missing = h.runVerifyBackups([path.join(h.tmp, 'finns-inte')]);
check('verify-backups: saknad katalog ger exit 1', missing.code === 1 && /hittar ingen backupkatalog/.test(missing.out), missing.out);

const unknown = h.runVerifyBackups(['--fel']);
check('verify-backups: okänt argument avvisas', unknown.code === 1 && /okänt argument/.test(unknown.out), unknown.out);

process.exit(h.summary() === 0 ? 0 : 1);
