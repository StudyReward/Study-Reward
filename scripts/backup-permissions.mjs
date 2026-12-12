// Säkerhetskontroller för backupkatalogen (H3.6.97, descriptor-baserade i H3.6.98).
//
// H3.6.96: en backupkatalog med mode 0755 gav bara en varning, och körningen
// fortsatte. En backup innehåller hela användardatabasen och uppladdningarna,
// så grupp- och andraåtkomst avvisas nu innan något skrivs eller verifieras.
//
// H3.6.98: kontrollen var "lstat, sedan öppna samma sökväg igen". Mellan de två
// stegen kunde katalogen bytas ut (TOCTOU). Nu öppnas katalogen med
// O_NOFOLLOW|O_DIRECTORY och alla egenskaper läses från filhandtaget (fstat).
// Sökvägen jämförs därefter mot handtagets dev:ino, och skrivningar sker via
// /proc/self/fd/<fd> på Linux, så att en senare omdöpning inte kan flytta dem
// till en annan katalog. Saknas /proc (t.ex. macOS/Windows) används sökvägen
// men identiteten kontrolleras före och efter varje steg.
//
// Kontrollerna ligger i en egen modul (i stället för i backup-lib.mjs) så att
// de kan prövas isolerat, utan databas och utan att en riktig backup skapas.
import fs from 'node:fs';
import path from 'node:path';

export const BACKUP_DIR_MODE = 0o700;
export const BACKUP_FILE_MODE = 0o600;
export const BACKUP_FILES = ['studyreward.db', 'uploads.tar.gz', 'SHA256SUMS'];

/** Processens uid, eller null där plattformen saknar POSIX-ägare. */
const PROCESS_UID = typeof process.getuid === 'function' ? process.getuid() : null;

const O_NOFOLLOW = fs.constants.O_NOFOLLOW ?? 0;
const O_DIRECTORY = fs.constants.O_DIRECTORY ?? 0;

const octal = (mode) => `0${(mode & 0o777).toString(8)}`;

function modeProblem(stat, expected, label) {
  const mode = stat.mode & 0o777;
  if ((mode & 0o077) !== 0) {
    return `${label} har behörigheterna ${octal(mode)} – grupp och andra får inte ha åtkomst (kräver ${octal(expected)})`;
  }
  return null;
}

function ownerProblem(stat, expectedUid, label) {
  if (expectedUid === null || expectedUid === undefined) return null;
  if (stat.uid === expectedUid) return null;
  return `${label} ägs av uid ${stat.uid} men måste ägas av uid ${expectedUid}`;
}

/** Ett fel som anroparen kan skilja från ett verifieringsfel. */
export function backupPermissionError(problems) {
  const error = /** @type {Error & { code?: string, problems?: string[] }} */ (new Error(problems.join('; ')));
  error.code = 'BACKUP_PERMISSIONS';
  error.problems = problems;
  return error;
}

/**
 * Problem med en katalogpost. `label` används i feltexten så att samma
 * formulering används av både CLI, deploy/backup.sh och testerna.
 */
export function directoryProblems(stat, label, expectedUid = PROCESS_UID) {
  if (!stat.isDirectory()) return [`${label} är inte en katalog`];
  const problems = [];
  const mode = modeProblem(stat, BACKUP_DIR_MODE, label);
  if (mode) problems.push(mode);
  const owner = ownerProblem(stat, expectedUid, label);
  if (owner) problems.push(owner);
  return problems;
}

function fileProblems(stat, label, expectedUid = PROCESS_UID) {
  if (!stat.isFile()) return [`${label} är inte en vanlig fil`];
  const problems = [];
  const mode = modeProblem(stat, BACKUP_FILE_MODE, label);
  if (mode) problems.push(mode);
  // Filens ägare följer katalogen. Kontrollen fångar en fil som lagts dit av
  // en annan användare mellan två körningar.
  const owner = ownerProblem(stat, expectedUid, label);
  if (owner) problems.push(owner);
  return problems;
}

/**
 * Öppnar en katalog säkert och returnerar ett verifierat filhandtag.
 *
 * - `create: true` skapar katalogen med 0700 om den saknas och sätter mode
 *   explicit (umask får inte göra den vidare). En befintlig katalog ändras
 *   aldrig – fel mode ger ett fel i stället.
 * - Symlink avvisas av O_NOFOLLOW och av en efterföljande identitetskontroll.
 * - `path` är en descriptor-sökväg (/proc/self/fd/N) där den finns, annars den
 *   vanliga sökvägen. Skrivningar bör använda den.
 */
export function openVerifiedDirectory(dir, {
  create = false,
  expectedUid = PROCESS_UID,
  label = `backupkatalogen ${dir}`,
} = {}) {
  let existed = true;
  try {
    fs.lstatSync(dir);
  } catch (error) {
    const err = /** @type {NodeJS.ErrnoException} */ (error);
    if (err.code !== 'ENOENT') throw error;
    existed = false;
  }
  // H3.6.99: katalogen skapas utan chmod via sökväg. `chmodSync` följer en
  // symbolisk länk, så en länk som planteras mellan lstat och mkdir kunde få
  // processen att byta mode på en främmande katalog. Föräldrarna skapas utan
  // modeändring, sista ledet skapas icke-rekursivt, och modet sätts först via
  // filhandtaget efter att O_NOFOLLOW-kontrollen har lyckats.
  let createdHere = false;
  if (create && !existed) {
    const parent = path.dirname(dir);
    if (parent !== dir) fs.mkdirSync(parent, { recursive: true });
    try {
      fs.mkdirSync(dir, { mode: BACKUP_DIR_MODE });
      createdHere = true;
    } catch (error) {
      const err = /** @type {NodeJS.ErrnoException} */ (error);
      if (err.code !== 'EEXIST') throw error;
    }
  }

  let fd;
  try {
    fd = fs.openSync(dir, fs.constants.O_RDONLY | O_DIRECTORY | O_NOFOLLOW);
  } catch (error) {
    const err = /** @type {NodeJS.ErrnoException} */ (error);
    if (err.code === 'ELOOP' || err.code === 'ENOTDIR') {
      throw backupPermissionError([`${label} är en symbolisk länk eller inte en katalog – den måste vara en riktig katalog`]);
    }
    throw error;
  }

  let stat;
  try {
    stat = fs.fstatSync(fd);
  } catch (error) {
    fs.closeSync(fd);
    throw error;
  }

  if (createdHere) {
    try {
      fs.fchmodSync(fd, BACKUP_DIR_MODE);
      stat = fs.fstatSync(fd);
    } catch (error) {
      fs.closeSync(fd);
      throw error;
    }
  }

  const problems = directoryProblems(stat, label, expectedUid);
  if (problems.length) {
    fs.closeSync(fd);
    throw backupPermissionError(problems);
  }

  // Sökvägen måste fortfarande peka på samma inode som handtaget. Annars har
  // någon bytt ut katalogen mellan lstat och open.
  let viaPath;
  try {
    viaPath = fs.lstatSync(dir);
  } catch (error) {
    const err = /** @type {NodeJS.ErrnoException} */ (error);
    fs.closeSync(fd);
    throw backupPermissionError([`${label} försvann under öppningen (${err.code ?? 'okänt fel'})`]);
  }
  if (viaPath.dev !== stat.dev || viaPath.ino !== stat.ino) {
    fs.closeSync(fd);
    throw backupPermissionError([`${label} byttes ut under öppningen – avbryter`]);
  }

  return {
    dir,
    stat,
    fd,
    path: descriptorPath(fd, dir),
    close() {
      try { fs.closeSync(fd); } catch { /* redan stängd */ }
    },
  };
}

/**
 * Sökväg som går genom filhandtaget. På Linux pekar /proc/self/fd/N på
 * katalogens inode, så en omdöpning av sökvägen kan inte styra skrivningen
 * någon annanstans.
 */
export function descriptorPath(fd, fallback) {
  if (process.platform === 'linux') return `/proc/self/fd/${fd}`;
  return fallback;
}

/**
 * Undersöker en backupkatalog utan att ändra något. Returnerar
 * `{ exists, problems }`. En saknad katalog är inte ett behörighetsproblem:
 * `--verify` rapporterar den som saknad på vanligt sätt.
 */
export function inspectBackupDirectory(dir, {
  lstat = fs.lstatSync,
  expectedUid = PROCESS_UID,
  checkFiles = true,
} = {}) {
  const problems = [];
  let stat;
  try {
    stat = lstat(dir);
  } catch (error) {
    const err = /** @type {NodeJS.ErrnoException} */ (error);
    if (err.code === 'ENOENT') return { exists: false, problems };
    throw error;
  }
  if (stat.isSymbolicLink()) {
    problems.push(`backupkatalogen ${dir} är en symbolisk länk – den måste vara en riktig katalog`);
    return { exists: true, problems };
  }
  if (!stat.isDirectory()) {
    problems.push(`backupkatalogen ${dir} är inte en katalog`);
    return { exists: true, problems };
  }
  problems.push(...directoryProblems(stat, `backupkatalogen ${dir}`, expectedUid));

  if (!checkFiles) return { exists: true, problems };
  for (const name of BACKUP_FILES) {
    const full = path.join(dir, name);
    let entry;
    try {
      entry = lstat(full);
    } catch {
      // En saknad fil rapporteras av verifyBackup med sitt vanliga fel.
      continue;
    }
    if (entry.isSymbolicLink()) {
      problems.push(`${name} är en symbolisk länk – en backup får bara innehålla vanliga filer`);
      continue;
    }
    problems.push(...fileProblems(entry, name, expectedUid));
  }
  return { exists: true, problems };
}

/**
 * H3.6.98: platsen för backupkatalogen prövas innan något skapas. Utan den här
 * kontrollen hann låset skapa <data>/uploads/backups innan createBackup
 * avvisade sökvägen.
 */
export function backupRootProblems(dataDir, backupDir) {
  const data = path.resolve(dataDir);
  const root = path.resolve(backupDir);
  const problems = [];
  if (root === data) {
    problems.push('backupkatalogen får inte vara samma katalog som datakatalogen');
  }
  const uploads = path.join(data, 'uploads');
  const rel = path.relative(uploads, root);
  if (rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))) {
    problems.push('backupkatalogen får inte ligga i uploads/ – arkivet skulle då innehålla sig självt');
  }
  return problems;
}

export function assertBackupRootLocation(dataDir, backupDir) {
  const problems = backupRootProblems(dataDir, backupDir);
  if (!problems.length) return;
  throw backupPermissionError(problems);
}

/**
 * Kastar ett fel när katalogen (eller dess filer) är läsbar för grupp eller
 * andra, ägs av fel användare eller är en länk. Felet har
 * `code = 'BACKUP_PERMISSIONS'` så att anroparen kan skilja det från ett
 * verifieringsfel.
 */
export function assertBackupDirectorySafe(dir, options = {}) {
  const { problems } = inspectBackupDirectory(dir, options);
  if (!problems.length) return;
  throw backupPermissionError(problems);
}
