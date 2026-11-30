#!/usr/bin/env node
// Negativa kontroller för kopplingskontrollen i --clean-workdirs.
//
// Bevisar att det nya skyddet verkligen är det som stoppar raderingen: en kopia
// av restore.mjs med enbart workdirPayloadProblem avstängd raderar katalogerna,
// medan den riktiga koden behåller dem. Kopian byggs vid körning ur aktuell
// källkod, så kontrollen kan inte bli inaktuell utan att fallera högljutt.
import fs from 'node:fs';
import path from 'node:path';
import { createHarness, ROOT, runNode, sha256File, treeSignature } from './harness.mjs';

const h = createHarness('sr-neg-');
const { check } = h;

const IMPORT_LINE = "from './backup-lib.mjs'";
const PAYLOAD_CALL = '      const problem = workdirPayloadProblem(workDir, journal, scratch);';
const source = fs.readFileSync(path.join(ROOT, 'scripts', 'restore.mjs'), 'utf8');
if (source.split(IMPORT_LINE).length !== 2) throw new Error('hittar inte backup-lib-importen i restore.mjs – uppdatera den negativa kontrollen');
if (source.split(PAYLOAD_CALL).length !== 2) throw new Error('hittar inte anropet till workdirPayloadProblem i restore.mjs – uppdatera den negativa kontrollen');
const patched = source
  .replace(IMPORT_LINE, `from '${path.join(ROOT, 'scripts', 'backup-lib.mjs')}'`)
  .replace(PAYLOAD_CALL, '      const problem = null; // negativ kontroll: kopplingskontrollen avstängd');
if (!patched.includes('const problem = null; // negativ kontroll')) throw new Error('kunde inte bygga den negativa kontrollen');
const disabled = path.join(h.tmp, 'restore-nocoupling.mjs');
fs.writeFileSync(disabled, patched);

function build(kind) {
  const data = h.newData(`neg-${kind}`);
  const other = h.newData(`neg-${kind}-other`);
  const snap = h.newBackup(kind === 'wrongsnap' ? other : data, `neg-${kind}-snap`);
  const work = path.join(data, '.restore-x');
  fs.mkdirSync(path.join(work, 'previous'), { recursive: true, mode: 0o700 });
  fs.copyFileSync(path.join(data, 'studyreward.db'), path.join(work, 'previous', 'studyreward.db'));
  if (kind !== 'badhash') fs.cpSync(path.join(data, 'uploads'), path.join(work, 'previous', 'uploads'), { recursive: true });
  const journal = {
    phase: 'done',
    applied: { dbInstalled: true },
    pid: 1,
    snapshot: snap,
    hadDb: true,
    beforeDbHash: kind === 'badhash' ? sha256File(path.join(other, 'studyreward.db')) : sha256File(path.join(data, 'studyreward.db')),
    hadUploads: true,
    beforeUploadsDigest: kind === 'baduploads' ? treeSignature(path.join(other, 'uploads')).digest : treeSignature(path.join(data, 'uploads')).digest,
  };
  fs.writeFileSync(path.join(work, 'journal.json'), `${JSON.stringify(journal, null, 2)}\n`);
  return { data, work };
}

for (const kind of ['badhash', 'baduploads', 'wrongsnap']) {
  const oldRun = build(kind);
  const rOld = runNode(disabled, ['--clean-workdirs', '--yes', '--data-dir', oldRun.data], h.envFor());
  check(`NEG ${kind}: utan kopplingskontroll raderas katalogen`, rOld.code === 0 && !fs.existsSync(oldRun.work), rOld.out);

  const newRun = build(kind);
  const rNew = h.runRestore(['--clean-workdirs', '--yes', '--data-dir', newRun.data]);
  check(`NEG ${kind}: med kopplingskontroll behålls katalogen`, rNew.code === 0 && fs.existsSync(newRun.work), rNew.out);
  check(`NEG ${kind}: previous/ är kvar`, fs.existsSync(path.join(newRun.work, 'previous')));
}

process.exit(h.summary() === 0 ? 0 : 1);
