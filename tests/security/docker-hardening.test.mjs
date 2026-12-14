#!/usr/bin/env node
// H3.6.97 – statisk granskning av containerhärdningen och CI-matrisen.
//
// Docker-daemon, macOS-runner och Windows-runner finns inte i den här
// arbetsmiljön. Testet kan därför bara läsa de versionerade filerna och pröva
// att gränserna finns, har rätt form och hänger ihop med de uppmätta värdena.
// Det ersätter inte `docker compose config`, `docker build` eller en riktig
// körning på respektive runner – de är BLOCKED (se docs/docker-runtime-test.md).
import fs from 'node:fs';
import path from 'node:path';

import { check, summary, ROOT } from '../support/server-harness.mjs';

const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const occurrences = (text, re) => (text.match(re) ?? []).length;

function serviceBlock(compose, name) {
  const start = compose.indexOf(`  ${name}:`);
  if (start === -1) return '';
  const rest = compose.slice(start + 1);
  const next = rest.search(/\n {2}[a-z][a-z0-9_-]*:\s*\n/);
  return next === -1 ? rest : rest.slice(0, next);
}

/** "1g", "1792m", "512m" -> MiB. */
function toMiB(value) {
  const match = /^(\d+)([mg])$/.exec(String(value).trim());
  if (!match) return null;
  return Number(match[1]) * (match[2] === 'g' ? 1024 : 1);
}

try {
  const compose = read('docker-compose.yml');
  const dockerfile = read('Dockerfile');
  const ci = read('.github/workflows/ci.yml');
  const windows = read('.github/workflows/windows-data-dir.yml');

  const app = serviceBlock(compose, 'app');
  const backup = serviceBlock(compose, 'backup');
  check('compose: app- och backuptjänsterna hittas', app.length > 0 && backup.length > 0);

  // ------------------------------------------------------------ minnestak
  const restoreBlock = serviceBlock(compose, 'restore');
  const appMem = /mem_limit:\s*([0-9]+[mg])/.exec(app)?.[1] ?? null;
  const backupMem = /mem_limit:\s*([0-9]+[mg])/.exec(backup)?.[1] ?? null;
  const restoreMem = /mem_limit:\s*([0-9]+[mg])/.exec(restoreBlock)?.[1] ?? null;
  check('compose: appen har ett hårt minnestak', appMem === '1g', String(appMem));
  check('compose: backupjobbet har ett hårt minnestak', backupMem === '1792m', String(backupMem));
  check('compose: restorejobbet har samma minnestak som backupjobbet',
    restoreMem === backupMem, `${restoreMem} / ${backupMem}`);

  // Uppmätt topp-RSS under 300 s last är 404 MB (docs/capacity-report.md).
  // Taket ska ligga över larmgränsen 900 MB, annars dödas containern innan
  // larmet hinner gå, och under värdens 4 GB.
  const appMemMiB = toMiB(appMem);
  const peakMiB = 404;
  const alarmMiB = 900;
  check('compose: apptaket ligger över uppmätt topp och över larmgränsen',
    appMemMiB !== null && appMemMiB > peakMiB && appMemMiB > alarmMiB && appMemMiB <= 4096,
    `${appMemMiB} MiB (topp ${peakMiB}, larm ${alarmMiB})`);
  check('compose: apptaket ger minst 2x marginal mot uppmätt topp',
    appMemMiB !== null && appMemMiB >= peakMiB * 2, `${appMemMiB} vs ${peakMiB * 2}`);

  // Backupjobbet packar upp i tmpfs. tmpfs-sidor räknas i cgroupen, så taket
  // måste rymma tmpfs-taket (1280 MiB som standard) plus Node.
  const tmpfsMatch = /STUDYREWARD_BACKUP_TMPFS_SIZE:-(\d+)([mg])/.exec(backup);
  const tmpfsMiB = tmpfsMatch
    ? Number(tmpfsMatch[1]) * (tmpfsMatch[2] === 'g' ? 1024 : 1) : null;
  const backupMemMiB = toMiB(backupMem);
  check('compose: backuptaket rymmer tmpfs-taket plus Node-marginal',
    tmpfsMiB !== null && backupMemMiB !== null && backupMemMiB >= tmpfsMiB + 256,
    `backup=${backupMemMiB} MiB tmpfs=${tmpfsMiB} MiB`);
  // H3.7.00: appen och ett ops-jobb kan köras samtidigt. Tillsammans måste de
  // rymmas i värdens 4 GB med minst 1 GiB kvar till OS, Caddy och diskcache.
  const appPlusOps = (toMiB(appMem) ?? 0) + Math.max(backupMemMiB ?? 0, toMiB(restoreMem) ?? 0);
  check('compose: app + ett ops-jobb ryms i 4 GB med 1 GiB marginal',
    appPlusOps > 0 && appPlusOps <= 4096 - 1024, `${appPlusOps} MiB`);

  // --------------------------------------------------------------- PID-tak
  check('compose: appen har pids_limit 256', /pids_limit:\s*256\b/.test(app));
  check('compose: backupjobbet har pids_limit 128', /pids_limit:\s*128\b/.test(backup));
  check('compose: pids_limit är ett positivt heltal i båda tjänsterna',
    /pids_limit:\s*\d+\b/.test(app) && /pids_limit:\s*\d+\b/.test(backup));

  // H3.7.00: appen har medvetet inget CPU-tak (värden dimensioneras efter
  // 4 vCPU). Ett ops-jobb får däremot bara en kärna, så en lång verifiering
  // inte kan svälta appen och Caddy.
  check('compose: appen har inget cpus-tak', !/^\s*cpus:/m.test(app));
  check('compose: backup och restore är begränsade till en kärna',
    /cpus:\s*"1\.0"/.test(backup) && /cpus:\s*"1\.0"/.test(restoreBlock));
  check('compose: beslutet om CPU-tak är dokumenterat',
    /cpus|CPU-tak/i.test(app) || /CPU/i.test(compose));

  // ------------------------------------------- befintlig härdning behålls
  // H3.6.98: antalet tjänster är inte längre exakt två (restore tillkom).
  // Kontrollen gäller i stället varje tjänst, vilket är striktare än en
  // räkning som råkar stämma.
  check('compose: restore-tjänsten finns (H3.6.98)', restoreBlock.length > 0);
  const hardened = [['app', app], ['backup', backup], ['restore', restoreBlock]];
  check('compose: read_only på alla tjänster',
    hardened.every(([, block]) => /read_only:\s*true/.test(block)),
    hardened.map(([name, block]) => `${name}=${/read_only:\s*true/.test(block)}`).join(' '));
  check('compose: cap_drop ALL på alla tjänster',
    hardened.every(([, block]) => /cap_drop:\s*\n\s*-\s*ALL/.test(block)));
  check('compose: no-new-privileges på alla tjänster',
    hardened.every(([, block]) => /no-new-privileges:true/.test(block)));
  check('compose: icke-root-användare 1000:1000 på alla tjänster',
    hardened.every(([, block]) => /user:\s*"1000:1000"/.test(block)));
  check('compose: loggtak och rotation finns kvar',
    compose.includes('max-size: "10m"') && compose.includes('max-file: "5"'));
  check('compose: graceful shutdown finns kvar',
    compose.includes('stop_grace_period: 30s') && compose.includes('stop_signal: SIGTERM'));
  check('compose: appen publiceras bara på loopback', compose.includes('"127.0.0.1:8080:8080"'));
  check('compose: inga hemligheter i filen',
    !/sk_live|sk_test|whsec_|password\s*=|secret\s*=/i.test(compose));

  // ------------------------------------------------------------- Dockerfile
  const digest = /ARG NODE_BASE=node:24-bookworm-slim@sha256:([0-9a-f]{64})\b/.exec(dockerfile);
  check('Dockerfile: basimagen är pinnad till en fullständig digest', Boolean(digest), digest?.[1]);
  check('Dockerfile: ingen flytande node-tagg används i FROM',
    !/^FROM\s+node:24\b/m.test(dockerfile) && !/node:latest/.test(dockerfile));
  check('Dockerfile: kör som icke-root', /^USER node$/m.test(dockerfile));
  check('Dockerfile: SIGTERM når Node (exec-form, ingen shell)', /STOPSIGNAL SIGTERM/.test(dockerfile)
    && /CMD \["node", "server\/index\.mjs"\]/.test(dockerfile));
  check('Dockerfile: healthcheck finns och datan skrivs till /data utan VOLUME',
    /HEALTHCHECK/.test(dockerfile)
      && /DATA_DIR=\/data\b/.test(dockerfile)
      && !/^\s*VOLUME\b/m.test(dockerfile));
  check('Dockerfile: produktionsberoenden installeras utan devDependencies',
    /npm ci --omit=dev/.test(dockerfile));
  check('Dockerfile: digesten får inte ändras utan ny hämtning',
    /Ändra den aldrig utan att hämta/.test(dockerfile));

  // ------------------------------------------------------------------- CI
  check('CI: Linux-jobbet använder den fasta etiketten ubuntu-24.04',
    /runs-on:\s*ubuntu-24\.04\b/.test(ci) && !/runs-on:\s*ubuntu-latest\b/.test(ci));
  check('CI: macOS-jobbet finns med den fasta etiketten macos-14',
    /runs-on:\s*macos-14\b/.test(ci) && !/macos-latest/.test(ci));
  check('CI: Windows-jobbet använder den fasta etiketten windows-2022',
    /runs-on:\s*windows-2022\b/.test(windows) && !/^\s*runs-on:\s*windows-latest\b/m.test(windows));
  check('CI: Node-versionen är pinnad till 24.22.1 i alla workflows',
    occurrences(ci, /node-version:\s*24\.22\.1\b/g) === 3
      && occurrences(windows, /node-version:\s*24\.22\.1\b/g) === 1,
    `ci=${occurrences(ci, /node-version:\s*24\.22\.1\b/g)} windows=${occurrences(windows, /node-version:\s*24\.22\.1\b/g)}`);
  check('CI: ingen rörlig latest-etikett någonstans',
    !/runs-on:\s*[a-z]+-latest\b/.test(ci) && !/runs-on:\s*[a-z]+-latest\b/.test(windows));
  check('CI: minsta behörighet (contents: read) i båda filerna',
    /permissions:\s*\n\s*contents:\s*read/.test(ci) && /permissions:\s*\n\s*contents:\s*read/.test(windows));
  check('CI: inga hemligheter och inga pull_request_target',
    !/secrets\s*\./.test(ci + windows) && !/github\.token/.test(ci + windows)
      && !/pull_request_target/.test(ci + windows));
  check('CI: actions är pinnade till fullständiga commit-SHA',
    occurrences(ci, /uses:\s*actions\/(checkout|setup-node)@[0-9a-f]{40}\b/g) === 6
      && occurrences(windows, /uses:\s*actions\/(checkout|setup-node)@[0-9a-f]{40}\b/g) === 2,
    `ci=${occurrences(ci, /uses:\s*actions\/(checkout|setup-node)@[0-9a-f]{40}\b/g)} windows=${occurrences(windows, /uses:\s*actions\/(checkout|setup-node)@[0-9a-f]{40}\b/g)}`);
  check('CI: macOS-jobbet prövar SQLite-schema och datakatalog',
    /node tests\/security\/schema-order\.test\.mjs/.test(ci)
      && /node tests\/security\/data-dir-guard\.test\.mjs/.test(ci));

  // ------------------------------------------------------------- typecheck
  const tsconfig = JSON.parse(read('tsconfig.json').replace(/^\s*\/\/.*$/gm, ''));
  check('typecheck: omfattar mer än bara changelint-konfigurationen',
    Array.isArray(tsconfig.include) && tsconfig.include.filter((p) => p.endsWith('.mjs')).length >= 3,
    JSON.stringify(tsconfig.include));
  check('typecheck: checkJs är på och strict null-kontroll är på',
    tsconfig.compilerOptions.checkJs === true && tsconfig.compilerOptions.strict === true);
} finally {
  /* Inget att städa: testet läser bara filer. */
}

process.exit(summary());
