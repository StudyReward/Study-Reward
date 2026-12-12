#!/usr/bin/env node
// H3.7.01 – förkontroll före säkerhetskopiering och återställning.
//
// Backup- och återställningsjobben packar upp hela uploads-arkivet i /tmp, som i
// containern är tmpfs. tmpfs-sidor räknas mot cgroupens minnestak. Om tmpfs är
// större än jobbet får använda, eller om värdens lediga minne inte räcker, dödas
// jobbet mitt i verifieringen (OOM) eller får ENOSPC. En halv verifiering är
// säker – inget publiceras – men schemat stannar tyst.
//
// Den här modulen kontrollerar därför, innan något skrivs:
//   1. ledigt utrymme på det filsystem som /tmp ligger på,
//   2. tmpfs-taket (size= i mountinfo) mot det som behövs,
//   3. cgroupens minnestak (v2 memory.max eller v1 memory.limit_in_bytes),
//   4. tmpfs-taket + Node-marginal mot cgroupens tak (felkonfigurerad compose),
//   5. att appens tak + ett ops-jobs tak ryms i värdens RAM (delad värd),
//   6. värdens lediga minne mot det som behövs,
//   7. ledigt utrymme i datakatalogen (återställning skriver dit).
//
// Vid för lite minne eller utrymme avbryts körningen före första skrivningen.
// Otestbara värden (t.ex. cgroup "max" eller en /tmp som inte är tmpfs) ger en
// varning, aldrig ett falskt PASS och aldrig ett falskt stopp.
//
// Allt kan prövas utan Docker: funktionerna är rena och läser bara textfiler.
// STUDYREWARD_PREFLIGHT_ROOT pekar om /proc och /sys till en fixturkatalog i
// testerna.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export const MiB = 1024 * 1024;
// Node-baslinje ~122 MB (docs/capacity-report.md) plus utrymme för tarbollar
// och SQLite-sidor. Används både mot cgroupens tak och värdens lediga minne.
// H3.7.03: 512 MiB, samma marginal som docker-compose.yml räknar med
// (tmpfs 1280 + 512 = ops-taket 1792). Tidigare användes 256 här och 512 i
// compose, så en tmpfs på 1536 MiB passerade båda kontrollerna men lämnade
// bara 256 MiB till Node – mindre än den dokumenterade marginalen.
export const DEFAULT_RESERVE_BYTES = 512 * MiB;
// Compose-standarderna. Används bara när miljön inte säger något annat.
export const DEFAULT_APP_MEM_LIMIT_BYTES = 1024 * MiB;
export const DEFAULT_OPS_MEM_LIMIT_BYTES = 1792 * MiB;
// cgroup v1 rapporterar "oändligt" som ett mycket stort tal (~2^63).
const UNLIMITED_THRESHOLD = 2 ** 60;

/**
 * Tolkar storlekar som compose använder: "1280m", "1792m", "1g", "512k",
 * "1048576". Returnerar byte eller null.
 * @param {unknown} value
 * @returns {number|null}
 */
export function parseSizeBytes(value) {
  if (typeof value !== 'string') return null;
  const match = /^\s*(\d+)\s*([kmgt]?)i?b?\s*$/i.exec(value);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isSafeInteger(amount)) return null;
  const unit = match[2].toLowerCase();
  const factor = { '': 1, k: 1024, m: MiB, g: 1024 ** 3, t: 1024 ** 4 }[unit];
  const bytes = amount * factor;
  return Number.isSafeInteger(bytes) ? bytes : null;
}

/** @param {number|null|undefined} bytes */
export function formatBytes(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes)) return 'okänt';
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GiB`;
  if (bytes >= MiB) return `${(bytes / MiB).toFixed(1)} MiB`;
  return `${bytes} B`;
}

/**
 * Läser MemTotal och MemAvailable ur /proc/meminfo. I en container visar den
 * värdens siffror, vilket är exakt vad vi vill jämföra med.
 * @param {string} text
 * @returns {{ totalBytes: number|null, availableBytes: number|null }}
 */
export function parseMeminfo(text) {
  /** @type {{ totalBytes: number|null, availableBytes: number|null }} */
  const result = { totalBytes: null, availableBytes: null };
  for (const line of String(text ?? '').split('\n')) {
    const match = /^(MemTotal|MemAvailable):\s+(\d+)\s*kB/i.exec(line.trim());
    if (!match) continue;
    const bytes = Number(match[2]) * 1024;
    if (!Number.isSafeInteger(bytes)) continue;
    if (match[1].toLowerCase() === 'memtotal') result.totalBytes = bytes;
    else result.availableBytes = bytes;
  }
  return result;
}

/**
 * Tolkar cgroup v2 (memory.max/memory.current) och v1
 * (memory.limit_in_bytes/memory.usage_in_bytes). "max" och v1:s oändliga tal
 * blir null, alltså "inget tak".
 * @param {{ v2Limit?: string|null, v2Current?: string|null, v1Limit?: string|null, v1Usage?: string|null }} input
 * @returns {{ limitBytes: number|null, currentBytes: number|null, unlimited: boolean, source: string }}
 */
export function parseCgroupMemory({ v2Limit = null, v2Current = null, v1Limit = null, v1Usage = null } = {}) {
  const numeric = (value) => {
    const text = String(value ?? '').trim();
    if (!text || text === 'max') return null;
    if (!/^\d+$/.test(text)) return null;
    const bytes = Number(text);
    if (!Number.isSafeInteger(bytes)) return null;
    if (bytes >= UNLIMITED_THRESHOLD) return null;
    return bytes;
  };
  const v2 = numeric(v2Limit);
  const v1 = numeric(v1Limit);
  const limitBytes = v2 ?? v1;
  const currentBytes = numeric(v2Current) ?? numeric(v1Usage);
  const source = v2 !== null ? 'cgroup-v2' : (v1 !== null ? 'cgroup-v1' : 'ingen');
  return { limitBytes, currentBytes, unlimited: limitBytes === null, source };
}

/** @param {string} value */
function unescapeMount(value) {
  return value.replace(/\\([0-7]{3})/g, (_, octal) => String.fromCharCode(Number.parseInt(octal, 8)));
}

/**
 * Tolkar /proc/self/mountinfo. Returnerar en post per montering med tmpfs-taket
 * från superoptionerna (`size=1342177280`).
 * @param {string} text
 * @returns {Array<{ mountPoint: string, fsType: string, source: string, superOptions: string, sizeBytes: number|null }>}
 */
export function parseMountinfo(text) {
  const entries = [];
  for (const line of String(text ?? '').split('\n')) {
    if (!line.trim()) continue;
    const separator = line.indexOf(' - ');
    if (separator < 0) continue;
    const before = line.slice(0, separator).trim().split(' ');
    const after = line.slice(separator + 3).trim().split(' ');
    if (before.length < 5 || after.length < 3) continue;
    const superOptions = after.slice(2).join(' ');
    /** @type {number|null} */
    let sizeBytes = null;
    for (const option of superOptions.split(',')) {
      const match = /^size=(\d+)$/.exec(option);
      if (match) sizeBytes = Number(match[1]);
    }
    entries.push({
      mountPoint: unescapeMount(before[4]),
      fsType: after[0],
      source: after[1],
      superOptions,
      sizeBytes: Number.isSafeInteger(sizeBytes) ? sizeBytes : null,
    });
  }
  return entries;
}

/**
 * Hittar den mest specifika monteringen för en sökväg. Samma regel som kärnan:
 * längsta mountpoint-prefix med kataloggräns.
 * @param {Array<{ mountPoint: string, fsType: string, source: string, superOptions: string, sizeBytes: number|null }>} entries
 * @param {string} target
 * @returns {{ mountPoint: string, fsType: string, source: string, superOptions: string, sizeBytes: number|null }|null}
 */
export function findMount(entries, target) {
  const resolved = path.resolve(target);
  /** @type {{ mountPoint: string, fsType: string, source: string, superOptions: string, sizeBytes: number|null }|null} */
  let best = null;
  for (const entry of entries) {
    const mountPoint = entry.mountPoint;
    const withSlash = mountPoint.endsWith('/') ? mountPoint : `${mountPoint}/`;
    if (resolved !== mountPoint && !resolved.startsWith(withSlash)) continue;
    if (!best || mountPoint.length > best.mountPoint.length) best = entry;
  }
  return best;
}

/**
 * Ledigt utrymme på filsystemet för en sökväg. En katalog som ännu inte finns
 * (t.ex. BACKUP_DIR vid första körningen) kontrolleras via närmaste befintliga
 * förälder – annars skulle en ny installation stoppas av sin egen preflight.
 * @param {string} dir
 */
function freeBytesOf(dir) {
  let target = path.resolve(dir);
  for (let depth = 0; depth < 64; depth += 1) {
    try {
      const stats = fs.statfsSync(target);
      return Number(stats.bavail) * Number(stats.bsize);
    } catch {
      // Bara en katalog som inte finns får mätas via föräldern. En katalog som
      // finns men inte kan läsas (EACCES/EPERM) ger null, alltså ett FEL – att
      // hoppa till en förälder skulle kunna rapportera ett annat filsystems
      // utrymme som tillräckligt.
      if (fs.existsSync(target)) return null;
      const parent = path.dirname(target);
      if (parent === target) return null;
      target = parent;
    }
  }
  return null;
}

/** @param {string} file @returns {number} */
function regularFileSize(file) {
  try {
    const stat = fs.lstatSync(file);
    return stat.isFile() ? stat.size : 0;
  } catch {
    return 0;
  }
}

/**
 * Summan av filstorlekarna i uppladdningsträdet. Samma tal som det uppackade
 * arkivet får, eftersom tar lagrar filerna okomprimerat inuti gzip.
 * @param {string} dir
 * @param {string[]} warnings
 * @returns {number}
 */
export function uploadsTreeBytes(dir, warnings = []) {
  let total = 0;
  /** @type {string[]} */
  const stack = [dir];
  while (stack.length) {
    const current = stack.pop();
    if (!current) continue;
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch (error) {
      if (/** @type {NodeJS.ErrnoException} */ (error).code === 'ENOENT') continue;
      warnings.push(`kunde inte läsa ${current}: ${/** @type {Error} */ (error).message}`);
      continue;
    }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      let stat;
      try {
        stat = fs.lstatSync(full);
      } catch {
        continue;
      }
      if (stat.isSymbolicLink()) {
        warnings.push(`symbolisk länk räknas inte: ${full}`);
        continue;
      }
      if (stat.isDirectory()) {
        stack.push(full);
        continue;
      }
      if (stat.isFile()) total += stat.size;
    }
  }
  return total;
}

/**
 * Uppackad storlek för ett tar.gz-arkiv. Läses ur `tar -tvzf` i stället för att
 * gissa på en komprimeringsgrad. Returnerar null om arkivet inte kan listas.
 * @param {string} archive
 * @returns {number|null}
 */
export function archiveUncompressedBytes(archive) {
  let output;
  try {
    output = execFileSync('tar', ['-tvzf', archive], { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
  } catch {
    return null;
  }
  let total = 0;
  for (const line of output.split('\n')) {
    if (!line.trim()) continue;
    const tokens = line.trim().split(/\s+/);
    // GNU tar: "-rw-r--r-- 0/0 1234 2026-01-01 12:00 uploads/x". Storleken är
    // talet som följs av datumet; ägarfältet kan vara "0/0" eller två ord.
    for (let index = 0; index + 1 < tokens.length; index += 1) {
      if (!/^\d+$/.test(tokens[index])) continue;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(tokens[index + 1])) continue;
      total += Number(tokens[index]);
      break;
    }
  }
  return Number.isSafeInteger(total) ? total : null;
}

/**
 * Räknar ut hur mycket tillfälligt utrymme operationen behöver.
 * @param {{ operation: string, dataDir: string, backupDir: string, warnings?: string[], problems?: string[] }} input
 * @returns {{ requiredBytes: number, warnings: string[], problems: string[] }}
 */
export function measureRequirements({ operation, dataDir, backupDir, warnings = [], problems = [] }) {
  let requiredBytes = 0;
  if (operation === 'backup') {
    requiredBytes += regularFileSize(path.join(dataDir, 'studyreward.db'));
    requiredBytes += uploadsTreeBytes(path.join(dataDir, 'uploads'), warnings);
  } else {
    requiredBytes += regularFileSize(path.join(backupDir, 'studyreward.db'));
    const archive = path.join(backupDir, 'uploads.tar.gz');
    if (fs.existsSync(archive)) {
      const expanded = archiveUncompressedBytes(archive);
      if (expanded === null) {
        // Ett trasigt arkiv ska rapporteras av verifyBackup, inte av
        // kapacitetskontrollen. Den komprimerade storleken är en undre gräns,
        // så kontrollen kan aldrig bli för tillåtande.
        warnings.push('uppladdningsarkivet kan inte listas med tar – behovet räknas på den komprimerade storleken');
        requiredBytes += regularFileSize(archive);
      } else {
        requiredBytes += expanded;
      }
    }
  }
  return { requiredBytes, warnings, problems };
}

/**
 * Ren bedömning. Allt underlag kommer in som tal, så testet kan pröva varje
 * gräns utan Docker, tmpfs eller cgroup.
 *
 * @param {{
 *   operation: string,
 *   requiredBytes: number,
 *   reserveBytes?: number,
 *   temp: { path: string, freeBytes: number|null, fsType: string|null, sizeBytes: number|null },
 *   dataFreeBytes?: number|null,
 *   backupFreeBytes?: number|null,
 *   cgroup: { limitBytes: number|null, currentBytes: number|null, unlimited: boolean },
 *   memory: { totalBytes: number|null, availableBytes: number|null },
 *   appMemLimitBytes?: number,
 *   opsMemLimitBytes?: number,
 *   warnings?: string[],
 *   problems?: string[],
 * }} model
 * @returns {{ ok: boolean, failures: string[], warnings: string[], checks: Array<{ ok: boolean, name: string, detail: string }> }}
 */
export function evaluatePreflight(model) {
  const reserve = Number.isFinite(model.reserveBytes) ? Number(model.reserveBytes) : DEFAULT_RESERVE_BYTES;
  const failures = [];
  /** @type {string[]} */
  const warnings = [...(model.warnings ?? [])];
  /** @type {Array<{ ok: boolean, name: string, detail: string }>} */
  const checks = [];

  const add = (ok, name, detail) => {
    checks.push({ ok, name, detail });
    if (!ok) failures.push(`${name}: ${detail}`);
  };

  const required = model.requiredBytes;
  if (!Number.isFinite(required) || required < 0) {
    add(false, 'behov', 'kunde inte räkna ut hur mycket tillfälligt utrymme som behövs');
  } else {
    add(true, 'behov', `${formatBytes(required)} (+ ${formatBytes(reserve)} marginal)`);
  }
  for (const problem of model.problems ?? []) add(false, 'underlag', problem);

  // 1. Filsystemet som /tmp ligger på.
  if (model.temp.freeBytes === null) {
    add(false, 'tillfälligt utrymme', `kunde inte läsa ledigt utrymme för ${model.temp.path}`);
  } else if (Number.isFinite(required)) {
    add(model.temp.freeBytes >= required, 'tillfälligt utrymme',
      `${model.temp.path} (${model.temp.fsType ?? 'okänd typ'}): ${formatBytes(model.temp.freeBytes)} ledigt, behov ${formatBytes(required)}`);
  }

  // 2. tmpfs-taket. Utan tak (icke-tmpfs) hoppas kontrollen över.
  if (model.temp.fsType === 'tmpfs') {
    if (model.temp.sizeBytes === null) {
      warnings.push(`${model.temp.path} är tmpfs men storleken saknas i mountinfo`);
    } else if (Number.isFinite(required)) {
      add(model.temp.sizeBytes >= required, 'tmpfs-tak',
        `${formatBytes(model.temp.sizeBytes)} tak, behov ${formatBytes(required)}`);
    }
  } else if (model.temp.fsType) {
    warnings.push(`${model.temp.path} är ${model.temp.fsType}, inte tmpfs – utrymmet kommer från disken`);
  }

  // 3. cgroupens minnestak.
  const limit = model.cgroup.limitBytes;
  if (limit === null) {
    warnings.push('cgroupens minnestak är okänt (max) – kontrollen mot taket hoppas över');
  } else {
    if (Number.isFinite(required)) {
      add(required + reserve <= limit, 'cgroup-minne',
        `behov ${formatBytes(required)} + marginal ${formatBytes(reserve)} mot tak ${formatBytes(limit)}`);
    }
    if (model.cgroup.currentBytes === null) {
      warnings.push('cgroupens använda minne är okänt – kontrollen mot taket just nu hoppas över');
    } else if (Number.isFinite(required)) {
      add(model.cgroup.currentBytes + required <= limit, 'cgroup-minne nu',
        `använt ${formatBytes(model.cgroup.currentBytes)} + behov ${formatBytes(required)} mot tak ${formatBytes(limit)}`);
    }
  }

  // 4. tmpfs + Node måste rymmas i cgroupens tak. Det här fångar en höjd
  //    STUDYREWARD_BACKUP_TMPFS_SIZE utan höjt mem_limit.
  if (limit !== null && model.temp.fsType === 'tmpfs' && model.temp.sizeBytes !== null) {
    add(model.temp.sizeBytes + reserve <= limit, 'tmpfs mot cgroup-tak',
      `tmpfs ${formatBytes(model.temp.sizeBytes)} + marginal ${formatBytes(reserve)} mot tak ${formatBytes(limit)}`);
  }

  // 4b. H3.7.03: tmpfs-sidor kommer från RAM. Om varken cgroupens tak eller
  //     värdens totala minne går att läsa finns ingen gräns att lita på. Då
  //     räcker inte en varning: jobbet kan dödas av OOM mitt i verifieringen.
  if (model.temp.fsType === 'tmpfs' && limit === null && model.memory.totalBytes === null) {
    add(false, 'minnesläge', 'tmpfs används men varken cgroup-tak eller värdens minne kan läsas');
  }

  // 5. Appen och ops-jobbet delar värdens RAM.
  const appLimit = model.appMemLimitBytes ?? DEFAULT_APP_MEM_LIMIT_BYTES;
  const opsLimit = model.opsMemLimitBytes ?? DEFAULT_OPS_MEM_LIMIT_BYTES;
  if (model.memory.totalBytes === null) {
    warnings.push('värdens totala minne är okänt – budgetkontrollen hoppas över');
  } else {
    add(appLimit + opsLimit <= model.memory.totalBytes, 'värdens minnesbudget',
      `app ${formatBytes(appLimit)} + ops ${formatBytes(opsLimit)} mot värdens ${formatBytes(model.memory.totalBytes)}`);
  }

  // 6. Värdens lediga minne just nu.
  if (model.memory.availableBytes === null) {
    warnings.push('värdens lediga minne är okänt – kontrollen hoppas över');
  } else if (Number.isFinite(required)) {
    add(model.memory.availableBytes >= required + reserve, 'värdens lediga minne',
      `${formatBytes(model.memory.availableBytes)} ledigt mot behov ${formatBytes(required)} + marginal ${formatBytes(reserve)}`);
  }

  // 7. Målkatalogerna.
  if (model.operation === 'restore' && model.dataFreeBytes !== undefined) {
    if (model.dataFreeBytes === null) {
      add(false, 'datautrymme', 'kunde inte läsa ledigt utrymme i datakatalogen');
    } else if (Number.isFinite(required)) {
      add(model.dataFreeBytes >= required, 'datautrymme',
        `${formatBytes(model.dataFreeBytes)} ledigt mot behov ${formatBytes(required)}`);
    }
  }
  if (model.operation === 'backup' && model.backupFreeBytes !== undefined) {
    if (model.backupFreeBytes === null) {
      add(false, 'backupmål', 'kunde inte läsa ledigt utrymme i backupkatalogen');
    } else if (Number.isFinite(required)) {
      add(model.backupFreeBytes >= required, 'backupmål',
        `${formatBytes(model.backupFreeBytes)} ledigt mot behov ${formatBytes(required)}`);
    }
  }

  return { ok: failures.length === 0, failures, warnings, checks };
}

/**
 * Läser systemets värden. `root` pekar om /proc och /sys (endast för tester).
 * @param {{ root?: string, env?: NodeJS.ProcessEnv, tempDir?: string }} [options]
 */
export function readSystemState({ root = '', env = process.env, tempDir = os.tmpdir() } = {}) {
  const read = (relative) => {
    try { return fs.readFileSync(`${root}${relative}`, 'utf8'); } catch { return null; }
  };
  const mountinfo = parseMountinfo(read('/proc/self/mountinfo') ?? '');
  const tempMount = findMount(mountinfo, tempDir);
  const cgroup = parseCgroupMemory({
    v2Limit: env.STUDYREWARD_CGROUP_MEMORY_MAX ?? read('/sys/fs/cgroup/memory.max'),
    v2Current: env.STUDYREWARD_CGROUP_MEMORY_CURRENT ?? read('/sys/fs/cgroup/memory.current'),
    v1Limit: env.STUDYREWARD_CGROUP_V1_LIMIT ?? read('/sys/fs/cgroup/memory/memory.limit_in_bytes'),
    v1Usage: env.STUDYREWARD_CGROUP_V1_USAGE ?? read('/sys/fs/cgroup/memory/memory.usage_in_bytes'),
  });
  return {
    temp: {
      path: tempDir,
      freeBytes: freeBytesOf(tempDir),
      fsType: tempMount?.fsType ?? null,
      sizeBytes: tempMount?.sizeBytes ?? null,
    },
    cgroup,
    memory: parseMeminfo(read('/proc/meminfo') ?? ''),
    dataFreeBytes: (dir) => freeBytesOf(dir),
    backupFreeBytes: (dir) => freeBytesOf(dir),
  };
}

/**
 * Kör hela förkontrollen och returnerar en rapport. Skriver ingenting och
 * ändrar ingenting.
 * @param {{
 *   operation: 'backup'|'verify'|'restore',
 *   dataDir: string,
 *   backupDir: string,
 *   tempDir?: string,
 *   env?: NodeJS.ProcessEnv,
 *   root?: string,
 *   appMemLimitBytes?: number,
 *   opsMemLimitBytes?: number,
 * }} options
 */
export function runPreflight(options) {
  const env = options.env ?? process.env;
  const tempDir = options.tempDir ?? os.tmpdir();
  const state = readSystemState({ root: options.root ?? env.STUDYREWARD_PREFLIGHT_ROOT ?? '', env, tempDir });
  const { requiredBytes, warnings, problems } = measureRequirements({
    operation: options.operation,
    dataDir: options.dataDir,
    backupDir: options.backupDir,
  });
  const appMemLimitBytes = options.appMemLimitBytes
    ?? parseSizeBytes(env.STUDYREWARD_APP_MEM_LIMIT ?? '')
    ?? DEFAULT_APP_MEM_LIMIT_BYTES;
  const opsMemLimitBytes = options.opsMemLimitBytes
    ?? parseSizeBytes(env.STUDYREWARD_OPS_MEM_LIMIT ?? '')
    ?? DEFAULT_OPS_MEM_LIMIT_BYTES;
  const report = evaluatePreflight({
    operation: options.operation,
    requiredBytes,
    temp: state.temp,
    cgroup: state.cgroup,
    memory: state.memory,
    dataFreeBytes: options.operation === 'restore' ? state.dataFreeBytes(options.dataDir) : undefined,
    backupFreeBytes: options.operation === 'backup' ? state.backupFreeBytes(options.backupDir) : undefined,
    appMemLimitBytes,
    opsMemLimitBytes,
    warnings,
    problems,
  });
  return { ...report, operation: options.operation, requiredBytes, reserveBytes: DEFAULT_RESERVE_BYTES };
}

/**
 * Skriver rapporten och avslutar med kod 1 om något krav inte är uppfyllt.
 * @param {ReturnType<typeof runPreflight>} report
 */
export function printPreflight(report) {
  console.log(`Förkontroll (${report.operation}):`);
  for (const check of report.checks) {
    console.log(`  ${check.ok ? 'OK  ' : 'FEL '} ${check.name}: ${check.detail}`);
  }
  for (const warning of report.warnings) console.log(`  VARNING: ${warning}`);
}

/**
 * Avbryter körningen före första skrivningen när underlaget inte räcker.
 * @param {Parameters<typeof runPreflight>[0]} options
 */
export function preflightOrExit(options) {
  const report = runPreflight(options);
  printPreflight(report);
  if (!report.ok) {
    for (const failure of report.failures) console.error(`FEL: ${failure}`);
    console.error('Avbryter: minne eller utrymme räcker inte. Ingenting har skrivits.');
    process.exit(1);
  }
  return report;
}

// ---------------------------------------------------------------------- CLI
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const args = process.argv.slice(2);
  /** @type {{ operation: string|null, dataDir: string|null, backupDir: string|null, json: boolean }} */
  const options = { operation: null, dataDir: null, backupDir: null, json: false };
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '--operation') options.operation = args[++index] ?? null;
    else if (arg === '--data-dir') options.dataDir = args[++index] ?? null;
    else if (arg === '--backup-dir') options.backupDir = args[++index] ?? null;
    else if (arg === '--json') options.json = true;
    else if (arg === '--help' || arg === '-h') {
      console.log('Användning: node scripts/ops-preflight.mjs --operation <backup|verify|restore> [--data-dir <dir>] [--backup-dir <dir>] [--json]');
      console.log('  Kontrollerar minne och tillfälligt utrymme före ett backup- eller återställningsjobb.');
      console.log('  Avslutar med kod 1 när underlaget inte räcker. Ändrar ingenting.');
      process.exit(0);
    } else {
      console.error(`FEL: okänt argument: ${arg}`);
      process.exit(1);
    }
  }
  if (!options.operation || !['backup', 'verify', 'restore'].includes(options.operation)) {
    console.error('FEL: --operation måste vara backup, verify eller restore');
    process.exit(1);
  }
  if (!options.dataDir) options.dataDir = path.resolve(process.env.DATA_DIR ?? path.join(process.cwd(), 'data'));
  if (!options.backupDir) options.backupDir = path.resolve(process.env.BACKUP_DIR ?? path.join(options.dataDir, 'backups'));
  const report = runPreflight({
    operation: /** @type {'backup'|'verify'|'restore'} */ (options.operation),
    dataDir: path.resolve(options.dataDir),
    backupDir: path.resolve(options.backupDir),
  });
  if (options.json) console.log(JSON.stringify(report, null, 2));
  else printPreflight(report);
  process.exit(report.ok ? 0 : 1);
}
