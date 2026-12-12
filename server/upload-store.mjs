// Atomisk lagring av uppladdade filer (H3.6.97, fynd U-01).
//
// Problemet: filsystemet och SQLite är två separata transaktioner. Skrev man
// filen inuti databastransaktionen och commit misslyckades, låg en fil kvar som
// ingen rad pekade på (yetorf). Skrev man den efter commit kunde en krasch
// lämna en rad utan fil. En halvskriven fil kunde dessutom bli synlig under
// sitt riktiga namn.
//
// Modellen här är "pending → final":
//
//   1. Filen skrivs till en dold tempfil i SAMMA katalog som den slutliga
//      filen (samma filsystem, alltså en atomisk rename), med O_EXCL,
//      0600 och fsync. Det slutliga namnet finns aldrig förrän commit är klar.
//   2. Databastransaktionen (kvotkontroll + INSERT) körs av anroparen i sin
//      egen transaktion. Vi rör inte DB-kopplingens transaktion här.
//   3. Först efter lyckad commit byts tempfilen in med rename. Rename är
//      atomisk på POSIX: läsaren ser antingen ingen fil eller hela filen.
//
// Kraschfönster och varför de är säkra:
//
//   A. Krasch efter skrivning, före commit: bara en tempfil finns. Den syns
//      aldrig som uppladdning och städas av reconcile() när den är äldre än
//      staleTempMs.
//   B. Krasch efter commit, före rename: raden finns, tempfilen finns. Om
//      tempfilen är yngre än staleTempMs behandlar reconcile() den som en
//      pågående skrivning och rör den inte. Är den äldre och raden finns byter
//      reconcile() in den (återställning) i stället för att radera den – filen
//      kommer tillbaka utan att något skrivs om.
//   C. Krasch efter rename: både rad och fil finns. Klart.
//   D. Rename misslyckas direkt efter commit: raden tas bort igen
//      (removeRow). Går inte det heller får felet koden
//      UPLOAD_FILE_MISSING, och reconcile() rapporterar den saknade filen så
//      att anroparen kan logga den. Ingen tyst halv uppladdning.
//
// Tempnamnet innehåller det slutliga namnet, så reconcile() kan para ihop en
// tempfil med sin rad utan en extra tabell:
//   .<id>.<ext>.<pid>-<slump>.part
//
// Konstanter och dokumentation är avsiktligt små: modulen har inga beroenden
// utöver node:fs och isInside(), och den öppnar aldrig en katalog eller fil
// som ligger utanför storageDir.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

import { isInside } from './db-guard.mjs';

export const DEFAULT_STALE_TEMP_MS = 60 * 60_000;
const TEMP_RE = /^\.([0-9A-Za-z-]+)\.([a-z0-9]+)\.(\d+)-([0-9a-f]+)\.part$/;
const USER_ID_RE = /^[0-9A-Za-z][0-9A-Za-z._-]{0,63}$/;
const EXT_RE = /^[a-z0-9]{1,10}$/;

/** Kastas när en rad finns men dess fil saknas efter en misslyckad rename. */
export class UploadFileMissingError extends Error {
  constructor(filePath) {
    super(`Uppladdningen kunde inte slutföras: filen saknas (${filePath}).`);
    this.name = 'UploadFileMissingError';
    this.code = 'UPLOAD_FILE_MISSING';
    this.filePath = filePath;
  }
}

function tempFileName(id, ext, pid) {
  return `.${id}.${ext}.${pid}-${crypto.randomBytes(6).toString('hex')}.part`;
}

/**
 * Skapar en lagringsinstans för en katalog. `fsImpl` gör det möjligt att
 * injicera fel i test (t.ex. en rename som kastar); i drift används node:fs.
 *
 * @param {{ storageDir: string, fsImpl?: Record<string, Function>, now?: () => number,
 *   staleTempMs?: number, pid?: number }} options
 */
export function createUploadStore({
  storageDir,
  fsImpl = {},
  now = () => Date.now(),
  staleTempMs = DEFAULT_STALE_TEMP_MS,
  pid = process.pid,
}) {
  if (typeof storageDir !== 'string' || !path.isAbsolute(storageDir)) {
    throw new TypeError('storageDir måste vara en absolut sökväg.');
  }
  if (!Number.isInteger(staleTempMs) || staleTempMs < 0) {
    throw new TypeError('staleTempMs måste vara ett icke-negativt heltal.');
  }
  const io = { ...fs, ...fsImpl };
  const root = path.resolve(storageDir);
  const processId = Number.isInteger(pid) ? pid : process.pid;

  /** Per-användarkatalogen, eller ett fel om id:t inte kan bli en säker sökväg. */
  function userDirFor(userId) {
    const id = String(userId ?? '');
    if (!USER_ID_RE.test(id) || id === '.' || id === '..') {
      throw new Error('Ogiltigt användar-id för uppladdningskatalogen.');
    }
    const dir = path.join(root, id);
    if (!isInside(root, dir)) throw new Error('Uppladdningskatalogen ligger utanför lagringsroten.');
    return dir;
  }

  // Katalogen skapas 0700. En befintlig symbolisk länk i sista ledet avvisas:
  // annars kunde en länk bytas in och skriva utanför lagringsroten.
  function ensureUserDir(userId) {
    const dir = userDirFor(userId);
    io.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const info = io.lstatSync(dir);
    if (info.isSymbolicLink()) throw new Error('Uppladdningskatalogen är en symbolisk länk.');
    return dir;
  }

  function writeTemp(tempPath, buffer) {
    const fd = io.openSync(tempPath, 'wx', 0o600);
    try {
      let offset = 0;
      while (offset < buffer.length) {
        const written = io.writeSync(fd, buffer, offset, buffer.length - offset, offset);
        if (!Number.isInteger(written) || written <= 0) throw new Error('Skrivningen av uppladdningen stannade.');
        offset += written;
      }
      // Fsynk före rename: annars kan rename hinna till disk medan innehållet
      // fortfarande bara ligger i sidocachen. Efter en strömavbrott skulle
      // filen då finnas med fel eller noll innehåll.
      io.fsyncSync(fd);
    } finally {
      io.closeSync(fd);
    }
  }

  function fsyncDir(dir) {
    /** @type {number|null} */
    let fd = null;
    try {
      fd = io.openSync(dir, 'r');
      io.fsyncSync(fd);
    } catch {
      // Vissa filsystem och plattformar tillåter inte fsync på en katalog.
      // Det är en best-effort-härdning, inte ett krav för atomiciteten.
    } finally {
      if (fd !== null) {
        try { io.closeSync(fd); } catch { /* redan stängd */ }
      }
    }
  }

  function removeQuietly(file) {
    try { io.unlinkSync(file); } catch { /* finns redan inte */ }
  }

  /**
   * Sparar en uppladdning med pending/final-modellen.
   *
   * `inTransaction(fn)` måste köra fn i en databastransaktion och kasta vid
   * rollback. `writeRow(filePath)` anropas inuti transaktionen, infogar raden
   * och returnerar false när kvoten säger nej (då rullas inget tillbaka och
   * tempfilen tas bort). `removeRow()` används bara om rename fallerar efter
   * commit.
   *
   * Returnerar { stored: true, filePath } eller { stored: false }.
   */
  /**
   * @param {{ userId: string, id: string, ext: string, buffer: Buffer,
   *   inTransaction: (fn: () => boolean) => boolean, writeRow: (filePath: string) => boolean,
   *   removeRow?: (() => void)|null }} upload
   */
  function storeUpload({
    userId, id, ext, buffer, inTransaction, writeRow, removeRow = null,
  }) {
    if (typeof inTransaction !== 'function' || typeof writeRow !== 'function') {
      throw new TypeError('inTransaction och writeRow krävs.');
    }
    const fileId = String(id ?? '');
    if (!USER_ID_RE.test(fileId)) throw new Error('Ogiltigt fil-id.');
    const extension = String(ext ?? '');
    if (!EXT_RE.test(extension)) throw new Error('Ogiltig filändelse.');
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) throw new Error('Filen är tom.');

    const dir = ensureUserDir(userId);
    const finalName = `${fileId}.${extension}`;
    const finalPath = path.join(dir, finalName);
    const tempPath = path.join(dir, tempFileName(fileId, extension, processId));
    const relativePath = `${String(userId)}/${finalName}`;
    if (!isInside(root, finalPath) || !isInside(root, tempPath)) {
      throw new Error('Målsökvägen ligger utanför lagringsroten.');
    }

    try {
      writeTemp(tempPath, buffer);
    } catch (error) {
      removeQuietly(tempPath);
      throw error;
    }

    let accepted;
    try {
      accepted = inTransaction(() => writeRow(relativePath));
    } catch (error) {
      // Transaktionen rullades tillbaka (eller kastade före commit): ingen rad
      // finns, så tempfilen får inte bli kvar som en halv uppladdning.
      removeQuietly(tempPath);
      throw error;
    }
    if (!accepted) {
      removeQuietly(tempPath);
      return { stored: false };
    }

    try {
      io.renameSync(tempPath, finalPath);
    } catch (renameError) {
      removeQuietly(tempPath);
      let rowRemoved = false;
      if (typeof removeRow === 'function') {
        try {
          removeRow();
          rowRemoved = true;
        } catch {
          rowRemoved = false;
        }
      }
      if (!rowRemoved) throw new UploadFileMissingError(relativePath);
      throw renameError;
    }
    fsyncDir(dir);
    return { stored: true, filePath: relativePath };
  }

  /**
   * Städar och återställer tempfiler. Idempotent och säker att köra medan
   * servern är igång: bara filer äldre än staleTempMs rörs.
   *
   * `listRows()` returnerar [{ id, file_path }] för alla uppladdningsrader.
   * Saknade filer rapporteras (och rättas aldrig tyst genom att raden tas bort).
   */
  /**
   * @param {{ listRows?: (() => Array<{ id: unknown, file_path?: unknown }>)|null }} [options]
   */
  function reconcile({ listRows = null } = {}) {
    const removed = [];
    const recovered = [];
    const rows = typeof listRows === 'function' ? (listRows() ?? []) : [];
    const rowIds = new Set(rows.map((row) => String(row.id)));

    let entries = [];
    try {
      entries = io.readdirSync(root, { withFileTypes: true });
    } catch {
      entries = [];
    }
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const dir = path.join(root, entry.name);
      if (!isInside(root, dir)) continue;
      let files = [];
      try {
        files = io.readdirSync(dir, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const file of files) {
        if (!file.isFile()) continue;
        const match = TEMP_RE.exec(file.name);
        if (!match) continue;
        const [, id, ext] = match;
        const tempPath = path.join(dir, file.name);
        const finalPath = path.join(dir, `${id}.${ext}`);
        let ageMs;
        try {
          ageMs = now() - io.lstatSync(tempPath).mtimeMs;
        } catch {
          continue;
        }
        if (ageMs < staleTempMs) continue; // en pågående skrivning
        if (io.existsSync(finalPath)) {
          // Den slutliga filen finns redan; tempfilen är en kvarbliven dubblett.
          removeQuietly(tempPath);
          removed.push(path.relative(root, tempPath));
        } else if (rowIds.has(id)) {
          // Krasch efter commit, före rename: byt in filen i stället för att
          // kasta bort en uppladdning som redan är betald i databasen.
          try {
            io.renameSync(tempPath, finalPath);
            recovered.push(path.relative(root, finalPath));
          } catch {
            /* nästa körning försöker igen */
          }
        } else {
          removeQuietly(tempPath);
          removed.push(path.relative(root, tempPath));
        }
      }
    }

    const missingFiles = [];
    for (const row of rows) {
      if (!row?.file_path) continue;
      const file = path.resolve(root, String(row.file_path));
      if (!isInside(root, file) || !io.existsSync(file)) {
        missingFiles.push({ id: String(row.id), filePath: String(row.file_path) });
      }
    }
    return { removed, recovered, missingFiles };
  }

  return { storageDir: root, userDirFor, ensureUserDir, storeUpload, reconcile };
}
