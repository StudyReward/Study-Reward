#!/usr/bin/env node
// H3.6.43 (L-7) – temp-katalogsläckan i startServer.
//
// startServer skapar en egen katalog under TMPDIR innan servern startas. Före
// H3.6.43 städades den bara av stop(): ett misslyckat spawn, ett barn som dog
// före health-svaret eller en tidsgräns lämnade kvar `sr-*`-kataloger. Testet
// framkallar varje felväg deterministiskt med en egen process och en egen
// borttagning, och kontrollerar att städningen aldrig döljer det ursprungliga
// felet eller rör en annan testkörnings katalog.
//
// Allt sker i egna kataloger under systemets temp-katalog. Ingen
// produktionsdata, inga riktiga konton och inga externa tjänster används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startServer, check, summary } from '../support/server-harness.mjs';

const TMP = os.tmpdir();
const ownDirs = (prefix) => fs.readdirSync(TMP).filter((name) => name.startsWith(prefix));
const removeAll = (names) => {
  for (const name of names) {
    try { fs.rmSync(path.join(TMP, name), { recursive: true, force: true }); } catch { /* redan borta */ }
  }
};
const expectReject = async (fn) => {
  try {
    await fn();
    return null;
  } catch (error) {
    return error;
  }
};

const extraRoots = [];
try {
  // ------------------------------------------------- 1. Normal start och städning
  const normal = await startServer({ label: 'l7-normal' });
  check('en vanlig start returnerar en levande server', normal.alive() === true);
  await normal.stop();
  check('en vanlig städning tar bort den egna temp-katalogen',
    !fs.existsSync(path.dirname(normal.dataDir)), path.dirname(normal.dataDir));

  // --------------------------------------- 2. Spawn misslyckas vid start
  // En binär som inte finns ger ett 'error'-event utan 'exit'. Före fixen
  // hängde startförsöket i 20 sekunder och lämnade katalogen kvar.
  const spawnFailure = await expectReject(() => startServer({
    label: 'l7-spawn',
    spawnCommand: { path: path.join(TMP, 'finns-inte-l7'), args: [] },
  }));
  check('ett spawn-fel ger ett kontrollerat fel med orsaken',
    Boolean(spawnFailure) && /servern kunde inte startas/.test(spawnFailure.message)
      && /ENOENT/.test(spawnFailure.message),
    spawnFailure?.message ?? 'inget fel kastades');
  check('ett spawn-fel lämnar ingen temp-katalog', ownDirs('sr-l7-spawn-').length === 0,
    ownDirs('sr-l7-spawn-').join(', '));

  // ------------------------- 3. Barnet avslutas efter en påbörjad start
  // Barnet skriver till stderr och avslutar med kod 3 innan health-svaret.
  // Felet ska innehålla barnets logg, inte bara en tidsgräns.
  const earlyExit = await expectReject(() => startServer({
    label: 'l7-exit',
    spawnCommand: {
      path: process.execPath,
      args: ['-e', "console.error('avsiktligt startfel'); process.exit(3)"],
    },
  }));
  check('ett barn som dör före health-svaret ger fel med loggen',
    Boolean(earlyExit) && /servern startade inte/.test(earlyExit.message)
      && /avsiktligt startfel/.test(earlyExit.message),
    earlyExit?.message ?? 'inget fel kastades');
  check('ett tidigt avslutat barn lämnar ingen temp-katalog', ownDirs('sr-l7-exit-').length === 0,
    ownDirs('sr-l7-exit-').join(', '));

  // ----------------------------------------- 4. Cleanup kan anropas två gånger
  const twice = await startServer({ label: 'l7-twice' });
  await twice.stop();
  let secondStopError = null;
  try {
    await twice.stop();
  } catch (error) {
    secondStopError = error;
  }
  check('stop kan anropas två gånger utan fel', secondStopError === null,
    secondStopError?.message ?? '');
  check('den dubbla städningen lämnar ingen temp-katalog',
    !fs.existsSync(path.dirname(twice.dataDir)), path.dirname(twice.dataDir));

  // ------------- 5. Ett städningsfel får inte dölja det ursprungliga felet
  const cleanupFailure = await expectReject(() => startServer({
    label: 'l7-cleanup-fail',
    spawnCommand: { path: path.join(TMP, 'finns-inte-l7b'), args: [] },
    removeDir: () => { throw new Error('avsiktligt städningsfel'); },
  }));
  check('städningsfelet läggs till utan att ersätta det ursprungliga felet',
    Boolean(cleanupFailure)
      && /servern kunde inte startas/.test(cleanupFailure.message)
      && /ENOENT/.test(cleanupFailure.message)
      && /avsiktligt städningsfel/.test(cleanupFailure.message),
    cleanupFailure?.message ?? 'inget fel kastades');
  check('det ursprungliga felet finns kvar som cause',
    cleanupFailure?.cause instanceof Error
      && /servern kunde inte startas/.test(cleanupFailure.cause.message),
    cleanupFailure?.cause?.message ?? 'ingen cause');
  // Städningen misslyckades med avsikt: katalogen finns kvar och måste tas bort
  // av testet självt innan slutkontrollen.
  const cleanupLeaks = ownDirs('sr-l7-cleanup-fail-');
  check('ett städningsfel lämnar katalogen kvar (felet var verkligt)',
    cleanupLeaks.length === 1, cleanupLeaks.join(', '));
  removeAll(cleanupLeaks);

  // ------------------------------- 6. En annan testkörnings katalog rörs inte
  const sibling = fs.mkdtempSync(path.join(TMP, 'sr-granne-l7-'));
  extraRoots.push(sibling);
  const isolated = await startServer({ label: 'l7-granne' });
  await isolated.stop();
  check('städningen tar inte bort en annan testkörnings katalog', fs.existsSync(sibling),
    sibling);

  // --------------------- 7. En delad datakatalog med cleanup: false lämnas kvar
  const sharedBase = fs.mkdtempSync(path.join(TMP, 'sr-delad-l7-'));
  extraRoots.push(sharedBase);
  const sharedData = path.join(sharedBase, 'data');
  const shared = await startServer({ label: 'l7-delad', dataDir: sharedData, cleanup: false });
  await shared.stop();
  check('cleanup: false lämnar den delade datakatalogen orörd', fs.existsSync(sharedData),
    sharedData);

  // -------------------------------------------- 8. Inga egna kataloger kvar
  check('inga sr-l7-* kataloger finns kvar efter testet',
    ownDirs('sr-l7-').length === 0, ownDirs('sr-l7-').join(', '));
} finally {
  for (const dir of extraRoots) {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* redan borta */ }
  }
  removeAll(ownDirs('sr-l7-'));
}

process.exit(summary() === 0 ? 0 : 1);
