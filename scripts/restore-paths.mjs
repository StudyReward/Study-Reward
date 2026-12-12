// Säkerhetsregler för ägarbytet i scripts/restore.mjs (H3.6.90).
//
// Bakgrund: en återställning som körs som root får bara ändra ägare på den
// verifierade StudyReward-datakatalogen. Tidigare räckte det att peka
// --data-dir mot en annan katalog (t.ex. /etc eller /) för att chown skulle
// köras rekursivt där i stället. Reglerna här är avsiktligt fristående från
// restore.mjs så att de kan testas utan root – även chown-omfånget, genom att
// chown-funktionen injiceras.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// UID/GID 0 (root) avvisas: ett ägarbyte till root återskapar precis det fel
// (SQLITE_CANTOPEN i containern) som --allow-root finns för att undvika.
// 4294967295 är (-1) i många API:er och avvisas därför också.
export const OWNERSHIP_MIN = 1;
export const OWNERSHIP_MAX = 4294967294;

// Systemkataloger som aldrig får bli föremål för chown/chmod.
const PROTECTED_EXACT = new Set([
  '/',
  '/tmp',
  '/var',
  '/var/lib',
  '/srv',
  '/opt',
  '/usr',
  '/etc',
  '/home',
  '/root',
  '/bin',
  '/sbin',
  '/lib',
  '/lib64',
  '/boot',
  '/dev',
  '/proc',
  '/sys',
  '/run',
  '/media',
  '/mnt',
  '/lost+found',
]);

// Hela träd som aldrig får ägas om av en återställning.
const PROTECTED_PREFIXES = [
  '/etc',
  '/usr',
  '/bin',
  '/sbin',
  '/lib',
  '/lib64',
  '/boot',
  '/proc',
  '/sys',
  '/dev',
  '/root',
  '/home',
  '/run',
];

// Toppnivåposter i datakatalogen som ägarbytet får röra. Allt annat lämnas
// orört och rapporteras, så att en främmande fil inte blir chownad av misstag.
const ALLOWED_TOP_LEVEL = new Set([
  'studyreward.db',
  'studyreward.db-wal',
  'studyreward.db-shm',
  'studyreward.db-journal',
  'uploads',
  'backups',
  'server.pid',
]);

const RESTORE_WORKDIR = /^\.restore-[A-Za-z0-9._-]+$/;

export function isAllowedTopLevel(name) {
  return ALLOWED_TOP_LEVEL.has(name) || RESTORE_WORKDIR.test(name);
}

// Returnerar true när target ligger inuti root (inte root självt).
export function isInside(root, target) {
  const relative = path.relative(root, target);
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative);
}

function isSameOrInside(root, target) {
  return path.resolve(root) === path.resolve(target) || isInside(path.resolve(root), path.resolve(target));
}

// Två tal utan tecken, inga flaggor, inga flyttal. Ett tomt värde är ett fel –
// det får inte tyst falla tillbaka på standardvärdet.
export function parseOwnership(name, raw, fallback) {
  if (raw === undefined || raw === null) return fallback;
  const text = String(raw);
  if (text === '') throw new Error(`${name} är tomt – ange ett heltal mellan ${OWNERSHIP_MIN} och ${OWNERSHIP_MAX}`);
  if (!/^[0-9]+$/.test(text)) {
    throw new Error(`${name}="${text}" är inte ett heltal utan tecken – inget ägarbyte görs`);
  }
  if (text.length > 10) {
    throw new Error(`${name}=${text} är för stort – tillåtna värden är ${OWNERSHIP_MIN}–${OWNERSHIP_MAX}`);
  }
  const value = Number(text);
  if (!Number.isSafeInteger(value) || value < OWNERSHIP_MIN || value > OWNERSHIP_MAX) {
    throw new Error(`${name}=${text} ligger utanför ${OWNERSHIP_MIN}–${OWNERSHIP_MAX} (0/root och 4294967295 avvisas)`);
  }
  return value;
}

// Kontrollerar en redan upplöst (realpath) datakatalog. Kastar ett fel med
// tydligt skäl, eller returnerar den normaliserade sökvägen.
export function assertSafeOwnershipRoot(realDir, { appDir = process.cwd(), home = os.homedir() } = {}) {
  const normalized = path.resolve(realDir);
  const root = path.parse(normalized).root;
  if (normalized === root) throw new Error(`vägrar: datakatalogen är filsystemets rot (${normalized})`);
  if (PROTECTED_EXACT.has(normalized)) {
    throw new Error(`vägrar: ${normalized} är en systemkatalog, inte en StudyReward-datakatalog`);
  }
  for (const prefix of PROTECTED_PREFIXES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}${path.sep}`)) {
      throw new Error(`vägrar: ${normalized} ligger under ${prefix}, som aldrig får ägas om av en återställning`);
    }
  }
  if (PROTECTED_EXACT.has(path.dirname(normalized))) {
    throw new Error(`vägrar: ${normalized} ligger direkt i ${path.dirname(normalized)} – använd en egen katalog, t.ex. /srv/studyreward-data`);
  }
  if (normalized.split(path.sep).filter(Boolean).length < 2) {
    throw new Error(`vägrar: ${normalized} ligger direkt under / – använd en egen katalog, t.ex. /srv/studyreward-data`);
  }
  const resolvedApp = path.resolve(appDir);
  if (isSameOrInside(normalized, resolvedApp)) {
    throw new Error(`vägrar: applikationskatalogen ${resolvedApp} ligger inuti datakatalogen ${normalized}`);
  }
  const resolvedHome = path.resolve(home);
  if (isSameOrInside(resolvedHome, normalized)) {
    throw new Error(`vägrar: ${normalized} ligger i hemkatalogen ${resolvedHome} – använd en egen katalog, t.ex. /srv/studyreward-data`);
  }
  if (isSameOrInside(normalized, resolvedHome)) {
    throw new Error(`vägrar: hemkatalogen ${resolvedHome} ligger inuti datakatalogen ${normalized}`);
  }
  return normalized;
}

/**
 * Kastade värden är `unknown` under strict. Allt som kastas här är Error-
 * instanser (fs eller våra egna), men typen måste smalnas av innan `.message`
 * och `.code` läses. Samma instans returneras – inget döljs eller byts ut.
 * @param {unknown} value
 * @returns {Error & { code?: string }}
 */
function asThrown(value) {
  if (value instanceof Error) return /** @type {Error & { code?: string }} */ (value);
  return new Error(String(value));
}

// Löser upp datakatalogen till sin verkliga sökväg och verifierar den. Saknas
// katalogen kontrolleras i stället den plats den skulle skapas på, så att
// --data-dir /etc eller en länk dit avvisas innan något skrivs.
export function inspectDataDirForOwnership(dir, options = {}) {
  const resolved = path.resolve(dir);
  /** @type {string | null} */
  let real = null;
  try {
    real = fs.realpathSync(resolved);
  } catch (caught) {
    const error = asThrown(caught);
    if (error.code !== 'ENOENT') throw error;
  }
  if (real) {
    const stat = fs.lstatSync(real);
    if (!stat.isDirectory()) throw new Error(`vägrar: ${real} är inte en katalog`);
    return assertSafeOwnershipRoot(real, options);
  }

  let parentReal;
  try {
    parentReal = fs.realpathSync(path.dirname(resolved));
  } catch {
    throw new Error(`vägrar: katalogen ${resolved} finns inte och dess föräldrakatalog kan inte verifieras – skapa datakatalogen först`);
  }
  const intended = path.join(parentReal, path.basename(resolved));
  return assertSafeOwnershipRoot(intended, options);
}

// chmod som inte följer en länk: filen öppnas med O_NOFOLLOW och ändras via
// filhandtaget. En länk som byts in mellan lstat-kontrollen och ändringen kan
// därför inte ge en fil utanför datakatalogen nya rättigheter (TOCTOU).
// Returnerar false när målet är en länk – då rörs ingenting.
export function chmodNoFollow(target, mode, { directory = false, open = fs.openSync, fchmod = fs.fchmodSync, close = fs.closeSync } = {}) {
  const flags = fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW
    | (directory ? fs.constants.O_DIRECTORY : 0);
  let fd;
  try {
    fd = open(target, flags);
  } catch (caught) {
    const error = asThrown(caught);
    if (error.code === 'ELOOP') return false;
    throw error;
  }
  try {
    fchmod(fd, mode);
  } finally {
    close(fd);
  }
  return true;
}

// Rekursivt ägarbyte som bara rör sig inuti root och bara över tillåtna
// toppnivåposter. Symboliska länkar följs aldrig (varken rot eller inuti), och
// varje katalog som ska traverseras verifieras mot sin realpath först.
/**
 * @param {{ root: string, uid: number, gid: number,
 *   chown?: (target: string) => unknown,
 *   lstat?: typeof fs.lstatSync,
 *   realpath?: typeof fs.realpathSync,
 *   readdir?: typeof fs.readdirSync }} options
 */
export function chownScoped({
  root,
  uid,
  gid,
  // lchown: följer aldrig en länk, så ett utbyte till en länk mellan lstat och
  // chown kan inte ge ett mål utanför datakatalogen ny ägare.
  chown = (target) => fs.lchownSync(target, uid, gid),
  lstat = fs.lstatSync,
  realpath = fs.realpathSync,
  readdir = fs.readdirSync,
}) {
  if (!Number.isInteger(uid) || !Number.isInteger(gid)) throw new Error('chownScoped kräver numeriska uid och gid');
  // Den angivna roten måste vara den verkliga katalogen. En länk hit skulle
  // kunna bytas ut mellan kontrollen och chown, så den avvisas i stället för
  // att följas.
  const givenStat = lstat(root);
  if (givenStat.isSymbolicLink()) {
    throw new Error(`vägrar: ${root} är en symbolisk länk – ägarbytet kräver den verkliga sökvägen`);
  }
  const realRoot = realpath(root);
  const rootStat = lstat(realRoot);
  if (rootStat.isSymbolicLink()) throw new Error(`vägrar: ${realRoot} är en symbolisk länk`);
  if (!rootStat.isDirectory()) throw new Error(`vägrar: ${realRoot} är inte en katalog`);

  /** @type {{ directories: number, files: number, skippedSymlinks: number, skippedSpecial: number, skippedNotAllowed: string[] }} */
  const result = { directories: 0, files: 0, skippedSymlinks: 0, skippedSpecial: 0, skippedNotAllowed: [] };
  chown(realRoot);
  result.directories += 1;

  /** @param {string} full */
  function visit(full) {
    const stat = lstat(full);
    if (stat.isSymbolicLink()) {
      result.skippedSymlinks += 1;
      return;
    }
    if (stat.isDirectory()) {
      const real = realpath(full);
      if (!isInside(realRoot, real)) {
        throw new Error(`vägrar: ${full} pekar på ${real}, utanför datakatalogen`);
      }
      chown(full);
      result.directories += 1;
      for (const name of readdir(full).sort()) visit(path.join(full, name));
      return;
    }
    if (stat.isFile()) {
      chown(full);
      result.files += 1;
      return;
    }
    result.skippedSpecial += 1;
  }

  for (const name of readdir(realRoot).sort()) {
    if (!isAllowedTopLevel(name)) {
      result.skippedNotAllowed.push(name);
      continue;
    }
    visit(path.join(realRoot, name));
  }
  return result;
}
