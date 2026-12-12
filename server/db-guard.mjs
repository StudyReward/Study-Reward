// H3.6.18 – filidentitet för databasen och jämförelse av kataloger.
//
// Före H3.6.18 kontrollerade db.mjs databasfilen med lstat/stat på en sökväg och
// öppnade den sedan med DatabaseSync. Mellan kontrollen och öppningen kunde
// sökvägen bytas ut (TOCTOU): en symbolisk länk, en hårdlänk till
// produktionsdatabasen eller ett annat mål för samma namn. Den här modulen gör
// kontrollen på en filbeskrivning som öppnats med O_NOFOLLOW, och verifierar
// efter öppningen vilken fil SQLite faktiskt har öppnat. På Linux läses
// /proc/self/fd, så jämförelsen gäller den öppna filbeskrivningen och inte
// sökvägen. På plattformar utan /proc/self/fd (Windows, macOS) görs i stället
// en andra sökvägskontroll utan att följa länkar – se README om kvarstående risk.
import fs from 'node:fs';
import path from 'node:path';

/**
 * O_CLOEXEC finns på alla plattformar som Node stöder men saknas i vissa
 * typdefinitioner. Den läses via en typad vy, så koden beter sig likadant.
 * @type {{ O_NOFOLLOW?: number, O_CLOEXEC?: number }}
 */
const GUARD_CONSTANTS = fs.constants;
const NOFOLLOW = typeof GUARD_CONSTANTS.O_NOFOLLOW === 'number' ? GUARD_CONSTANTS.O_NOFOLLOW : 0;
const CLOEXEC = typeof GUARD_CONSTANTS.O_CLOEXEC === 'number' ? GUARD_CONSTANTS.O_CLOEXEC : 0;
const PROC_FD = process.platform === 'linux' ? '/proc/self/fd' : null;
const DELETED_SUFFIX = ' (deleted)';

/** Databasens filer: huvudfilen och SQLite:s WAL/SHM-filer. */
export const DATABASE_SUFFIXES = ['', '-wal', '-shm'];

/**
 * Läser en fils identitet utan att följa en symbolisk länk. Filen öppnas bara
 * för läsning och stängs direkt; ingen SQLite-anslutning öppnas.
 */
export function fileIdentity(file) {
  let entry;
  try {
    entry = fs.lstatSync(file);
  } catch (error) {
    const failure = /** @type {NodeJS.ErrnoException} */ (error);
    if (failure.code === 'ENOENT' || failure.code === 'ENOTDIR') return { exists: false };
    throw error;
  }
  // På Windows finns inget O_NOFOLLOW. lstat visar ändå en symbolisk länk eller
  // en junction, så länken avvisas innan filen öppnas.
  if (entry.isSymbolicLink()) return { exists: true, symlink: true };

  let fd;
  try {
    fd = fs.openSync(file, fs.constants.O_RDONLY | NOFOLLOW | CLOEXEC);
  } catch (error) {
    const failure = /** @type {NodeJS.ErrnoException} */ (error);
    if (failure.code === 'ENOENT' || failure.code === 'ENOTDIR') return { exists: false };
    if (failure.code === 'ELOOP' || failure.code === 'EMLINK') return { exists: true, symlink: true };
    throw error;
  }
  try {
    const stat = fs.fstatSync(fd);
    return {
      exists: true,
      symlink: false,
      regular: stat.isFile(),
      dev: Number(stat.dev),
      ino: Number(stat.ino),
      size: stat.size,
    };
  } finally {
    fs.closeSync(fd);
  }
}

/**
 * Läser en sökvägs identitet utan att öppna filen. Används för -wal/-shm, som
 * SQLite redan har öppnat och skriver i: att öppna dem en gång till stör en
 * samtidig skrivning i onödan. En symbolisk länk avvisas på lstat, och
 * identiteten jämförs sedan med den filbeskrivning SQLite har öppen.
 */
export function pathIdentity(file) {
  let entry;
  try {
    entry = fs.lstatSync(file);
  } catch (error) {
    const failure = /** @type {NodeJS.ErrnoException} */ (error);
    if (failure.code === 'ENOENT' || failure.code === 'ENOTDIR') return { exists: false };
    throw error;
  }
  if (entry.isSymbolicLink()) return { exists: true, symlink: true };
  const stat = fs.statSync(file);
  return {
    exists: true,
    symlink: false,
    regular: stat.isFile(),
    dev: Number(stat.dev),
    ino: Number(stat.ino),
    size: stat.size,
  };
}

/**
 * Vilka filer som processen faktiskt har öppna under en sökväg. På Linux visar
 * /proc/self/fd den öppna filbeskrivningen; en sökväg som bytts ut efter
 * öppningen syns då som antingen en annan identitet eller som " (deleted)".
 */
let warnedAboutProc = false;

export function openedFileIdentities(file, { procDir = PROC_FD, readdir = fs.readdirSync } = {}) {
  if (!procDir) return { supported: false, entries: [] };
  const wanted = path.resolve(file);
  let names;
  try {
    names = readdir(procDir);
  } catch {
    // På Linux finns /proc/self/fd alltid för den egna processen. Kan katalogen
    // ändå inte läsas (t.ex. en sandlåda med begränsad /proc) faller
    // kontrollen tillbaka på en andra sökvägskontroll. Det är svagare, så det
    // får inte ske tyst: skriv en varning en gång per process.
    if (!warnedAboutProc) {
      warnedAboutProc = true;
      console.warn('[db-guard] /proc/self/fd kunde inte läsas. Filidentiteten verifieras bara på sökvägen; en länk som byts tillbaka mellan kontrollerna upptäcks inte.');
    }
    return { supported: false, entries: [] };
  }
  const entries = [];
  for (const name of names) {
    if (!/^\d+$/.test(name)) continue;
    let link;
    try {
      link = fs.readlinkSync(`${procDir}/${name}`);
    } catch {
      continue;
    }
    const deleted = link.endsWith(DELETED_SUFFIX);
    const target = deleted ? link.slice(0, -DELETED_SUFFIX.length) : link;
    if (target !== wanted) continue;
    let stat;
    try {
      stat = fs.fstatSync(Number(name));
    } catch {
      continue;
    }
    entries.push({
      fd: Number(name),
      deleted,
      regular: stat.isFile(),
      dev: Number(stat.dev),
      ino: Number(stat.ino),
    });
  }
  return { supported: true, entries };
}

export const sameIdentity = (left, right) => Boolean(
  left && right && left.dev === right.dev && left.ino === right.ino,
);

export const identityText = (identity) => (identity
  ? `dev=${identity.dev} ino=${identity.ino}`
  : 'okänd');

/**
 * Verifierar att den fil SQLite öppnade är samma fil som kontrollen godkände.
 *
 * `expected` är identiteten från kontrollen före öppningen (null när filen inte
 * fanns då), `production` är produktionsdatabasens identitet och `requireFd`
 * kräver att en öppen filbeskrivning hittas. Alla fel är fail-closed.
 */
export function assertOpenedFileIdentity({
  file,
  expected = null,
  production = null,
  requireFd = false,
  allowDeleted = false,
  description = file,
}) {
  const opened = openedFileIdentities(file);
  if (opened.supported) {
    if (opened.entries.length === 0) {
      if (requireFd) {
        throw new Error(`${description} kunde inte verifieras: sökvägen pekar inte på den fil SQLite öppnade. En länk kan ha skapats efter kontrollen. Servern startar inte.`);
      }
      if (allowDeleted) {
        const onPath = pathIdentity(file);
        if (onPath.exists && (onPath.symlink || !onPath.regular)) {
          throw new Error(`${description} pekar inte på en vanlig fil. En sådan datakatalog är inte stabil. Servern startar inte.`);
        }
        // H3.6.19: även utan öppen filbeskrivning måste en hårdlänk till
        // produktionsfilen avvisas. Annars kan en -wal/-shm som skapats efter
        // den första kontrollen peka på produktionsdatabasen och skrivas i
        // innan SQLite har öppnat den.
        if (onPath.exists && production && sameIdentity(production, onPath)) {
          throw new Error(`${description} är en hårdlänk till produktionsdatabasen (samma inode). En sådan katalog är inte isolerad. Servern startar inte.`);
        }
      }
      return;
    }
    const live = opened.entries.filter((entry) => !entry.deleted);
    for (const entry of opened.entries) {
      if (entry.deleted) {
        // SQLite tar bort -wal/-shm när den sista anslutningen stängs. Det är
        // normal drift när flera processer delar en databas, inte manipulation.
        if (allowDeleted) continue;
        throw new Error(`${description} bytte namn eller togs bort efter kontrollen (öppen filbeskrivning är markerad som borttagen). En sådan datakatalog är inte stabil. Servern startar inte.`);
      }
      if (production && sameIdentity(production, entry)) {
        throw new Error(`${description} är en hårdlänk till produktionsdatabasen (samma inode). En sådan katalog är inte isolerad. Servern startar inte.`);
      }
      if (expected && !sameIdentity(expected, entry)) {
        throw new Error(`${description} byttes ut mellan kontrollen och öppningen (förväntad ${identityText(expected)}, öppnad ${identityText(entry)}). Servern startar inte.`);
      }
    }
    const onPath = allowDeleted ? pathIdentity(file) : fileIdentity(file);
    if (allowDeleted) {
      // WAL/SHM får saknas (SQLite har stängt och tagit bort dem), men om
      // sökvägen finns måste den vara en vanlig fil med samma identitet som den
      // öppna filbeskrivningen.
      if (onPath.exists && (onPath.symlink || !onPath.regular)) {
        throw new Error(`${description} pekar inte på en vanlig fil. En sådan datakatalog är inte stabil. Servern startar inte.`);
      }
      if (onPath.exists && production && sameIdentity(production, onPath)) {
        throw new Error(`${description} är en hårdlänk till produktionsdatabasen (samma inode). En sådan katalog är inte isolerad. Servern startar inte.`);
      }
      if (onPath.exists && live.length && !sameIdentity(onPath, live[0])) {
        throw new Error(`${description} pekar på en annan fil än den som är öppen (öppnad ${identityText(live[0])}, sökvägen ${identityText(onPath)}). Servern startar inte.`);
      }
      return;
    }
    // Huvudfilen ska fortfarande peka på samma fil. Annars har katalogen ändrats
    // efter öppningen (t.ex. en länk lagts dit).
    if (!onPath.exists || onPath.symlink || !onPath.regular) {
      throw new Error(`${description} pekar inte längre på en vanlig fil efter öppningen. En sådan datakatalog är inte stabil. Servern startar inte.`);
    }
    if (!sameIdentity(onPath, opened.entries[0])) {
      throw new Error(`${description} pekar på en annan fil efter öppningen (öppnad ${identityText(opened.entries[0])}, sökvägen ${identityText(onPath)}). Servern startar inte.`);
    }
    return;
  }

  // Plattform utan /proc/self/fd: kontrollera sökvägen en gång till, utan att
  // följa länkar. Det upptäcker en utbytt sökväg som ligger kvar, men inte en
  // som hinner bytas tillbaka. README dokumenterar den kvarstående risken.
  const current = fileIdentity(file);
  if (!current.exists) {
    throw new Error(`${description} finns inte efter öppningen. Servern startar inte.`);
  }
  if (current.symlink) {
    throw new Error(`${description} är en symbolisk länk. En länk kan peka på produktionsdatabasen även om katalogen ligger under TMPDIR. Servern startar inte.`);
  }
  if (!current.regular) {
    throw new Error(`${description} är inte en vanlig fil. Servern startar inte.`);
  }
  if (production && sameIdentity(production, current)) {
    throw new Error(`${description} är en hårdlänk till produktionsdatabasen (samma inode). En sådan katalog är inte isolerad. Servern startar inte.`);
  }
  if (expected && !sameIdentity(expected, current)) {
    throw new Error(`${description} byttes ut mellan kontrollen och öppningen (förväntad ${identityText(expected)}, funnen ${identityText(current)}). Servern startar inte.`);
  }
}

/**
 * Om `child` ligger under `parent`. `pathImpl` gör det möjligt att pröva
 * Windows-semantik (path.win32) utan en Windows-maskin; den riktiga katalogen
 * använder plattformens egen path-implementation.
 */
export function isInside(parent, child, pathImpl = path) {
  const relative = pathImpl.relative(parent, child);
  return relative === ''
    || (!relative.startsWith(`..${pathImpl.sep}`) && relative !== '..' && !pathImpl.isAbsolute(relative));
}
