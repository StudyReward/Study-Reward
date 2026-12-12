#!/usr/bin/env node
// H3.7.04/H3.7.06: upptäcker om återställningen körs i en annan PID-namnrymd
// än appen.
//
// Problemet: kontrollerna i restore.mjs letar efter en öppen databas i
// /proc/<pid>/fd och prövar om appens port är ledig. Inne i en container ser de
// bara containerns egna processer och nätverk. Körs jobbet medan appen är uppe
// på värden, ser kontrollen ingenting och återställningen kan byta databas
// under en körande server.
//
// Lösningen är inte att gissa. När namnrymden är isolerad krävs ett uttryckligt
// operatörsbesked (--app-stopped) innan något skrivs. Vid tvekan räknas läget
// som isolerat, så att en osäker miljö aldrig ger en tyst återställning.
//
// H3.7.06: kontrollen tittar inte bara på /.dockerenv. Den läser även
// /proc/self/cgroup och /proc/1/cgroup efter kända körtidsmarkörer
// (kubepods, containerd, docker, lxc, libpod/podman, garden) och använder
// rotfilsystemet i /proc/self/mountinfo som en sista signal. Det gör att
// Kubernetes utan /.dockerenv och containrar med privat cgroup-namnrymd också
// fastnar. En normal värd har olika cgroup-sökvägar för PID 1 och sig själv och
// ext4/xfs som rot, vilket ger "host" utan falskt stopp.
//
// STUDYREWARD_RESTORE_NAMESPACE=isolated finns bara för tester och för att
// kunna tvinga det strikta läget. Värdet "host" ignoreras: skyddet kan inte
// stängas av med en miljövariabel.
import fs from 'node:fs';

// Körtidsnamnen förekommer som cgroup-delar: /docker/<id>, /kubepods/...,
// /lxc/<namn>, /libpod-... och så vidare. Bara hela delar räknas, så ett
// användarnamn som "docker" i en host-cgroup inte ger falskt stopp.
const CONTAINER_CGROUP = /(^|[/:])(docker|kubepods|containerd|lxc|libpod|podman|buildkit|garden)([/:.]|$)/i;

/** @param {(file: string) => string} readFile */
function readText(readFile, file) {
  try {
    const value = readFile(file);
    return typeof value === 'string' ? value : null;
  } catch {
    return null;
  }
}

/** Rotfilsystemets typ, eller null när mountinfo inte går att läsa. */
function rootFilesystemType(readFile) {
  const info = readText(readFile, '/proc/self/mountinfo');
  if (!info) return null;
  for (const line of info.split('\n')) {
    const separator = line.indexOf(' - ');
    if (separator === -1) continue;
    const before = line.slice(0, separator).split(' ');
    if (before[4] !== '/') continue;
    return line.slice(separator + 3).split(' ')[0] || null;
  }
  return null;
}

/**
 * @param {{ env?: NodeJS.ProcessEnv, exists?: (path: string) => boolean, readFile?: (path: string) => string }} [options]
 * @returns {'isolated' | 'host'}
 */
export function namespaceIsolation(options = {}) {
  const env = options.env ?? process.env;
  const exists = options.exists ?? fs.existsSync;
  const readFile = options.readFile ?? ((file) => fs.readFileSync(file, 'utf8'));

  // Endast "isolated" kan tvingas fram. "host" ignoreras medvetet.
  if (String(env.STUDYREWARD_RESTORE_NAMESPACE ?? '').trim() === 'isolated') return 'isolated';
  // Podman och andra OCI-körningar markerar sig här.
  if (exists('/run/.containerenv')) return 'isolated';

  const selfCgroup = readText(readFile, '/proc/self/cgroup');
  const initCgroup = readText(readFile, '/proc/1/cgroup');
  // Utan båda cgroup-värden går namnrymden inte att bedöma. Välj det strikta
  // läget i stället för att anta att det är en värd.
  if (selfCgroup === null || initCgroup === null) return 'isolated';
  if (CONTAINER_CGROUP.test(selfCgroup) || CONTAINER_CGROUP.test(initCgroup)) return 'isolated';

  const sameCgroup = selfCgroup.trim() === initCgroup.trim();

  // Docker markerar med /.dockerenv. På en riktig värd som bara råkar ha filen
  // kvar (som Freebuff-sandboxen) skiljer cgroup-vägen sig från PID 1.
  if (exists('/.dockerenv')) return sameCgroup ? 'isolated' : 'host';

  // Ingen dockermarkering. Samma cgroup som PID 1 betyder att processen lever i
  // en privat cgroup-namnrymd, vilket containrar normalt har.
  if (sameCgroup) return 'isolated';

  // Sista signal: ett overlay-rotfilsystem utan egen cgroup är typiskt för en
  // container som inte satt någon markör. Går mountinfo inte att läsa är läget
  // oklart och då stoppar vi.
  const rootType = rootFilesystemType(readFile);
  if (rootType === null) return 'isolated';
  if (/^(overlay|fuse\.overlay)$/i.test(rootType)) return 'isolated';
  return 'host';
}

/** Sant när ett uttryckligt operatörsbesked krävs. */
export function requiresAppStoppedConfirmation(options = {}) {
  return namespaceIsolation(options) === 'isolated';
}
