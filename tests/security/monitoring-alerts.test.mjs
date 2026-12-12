#!/usr/bin/env node
// H3.6.93 – övervakning och larm i deploy-skripten.
//
// Provar de trösklar som docs/monitoring.md anger:
//   • disk 80 % (varning) och 90 % (larm, inget OK)
//   • den nyaste backupen äldre än 26 h
//   • den nyaste lokala offsite-kopian äldre än 26 h
//   • återställningsövning 90/180 dagar (markörfil)
//   • sekretess: adresser och nyckelvärden tas bort ur logg och larm
//   • negativa fall: ett misslyckat larm, en trasig tröskel och en misslyckad
//     offsite-körning ger nollskild exit och aldrig "OK"
//
// Allt körs i en isolerad TMPDIR med attrappar för docker, curl, df och age.
// Ingen produktionsdata, ingen riktig webhook och inga hemligheter används.
// Certifikatets ålder kontrolleras inte här: den hör till Caddy/värden och
// mäts med openssl enligt docs/monitoring.md §5.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LIB = path.join(ROOT, 'deploy', 'lib', 'alert-json.sh');
const BACKUP = path.join(ROOT, 'deploy', 'backup.sh');
const OFFSITE = path.join(ROOT, 'deploy', 'offsite-backup.sh');
const DOCS = path.join(ROOT, 'docs', 'monitoring.md');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-monitoring-'));
process.on('exit', () => { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ } });

let pass = 0;
let fail = 0;
const check = (name, ok, detail = '') => {
  if (ok) { pass += 1; console.log(`PASS ${name}`); return; }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
};

const sha256 = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex');
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600_000);
const daysAgo = (days) => new Date(Date.now() - days * 86400_000);

// ------------------------------------------------------------------ attrappar
const bin = path.join(tmp, 'bin');
fs.mkdirSync(bin, { recursive: true });

// df: procenten kommer från en sekvens, så att före- och efterkontrollen kan
// få olika värden i samma körning.
fs.writeFileSync(path.join(bin, 'df'), `#!/usr/bin/env bash
set -u
counter="\${FAKE_DF_COUNTER:?}"
n=0
[ -f "$counter" ] && n="$(cat "$counter")"
printf '%s' "$((n + 1))" >"$counter"
pct="\${FAKE_DF_PERCENT:-10}"
if [ -n "\${FAKE_DF_SEQUENCE:-}" ]; then
  IFS=',' read -r -a parts <<<"\${FAKE_DF_SEQUENCE}"
  idx=$n
  [ "$idx" -ge "\${#parts[@]}" ] && idx=$(( \${#parts[@]} - 1 ))
  pct="\${parts[$idx]}"
fi
printf 'Filesystem 1024-blocks Used Available Capacity Mounted on\\n'
printf '/dev/fake 100000 82000 18000 %s%% /\\n' "$pct"
`, { mode: 0o755 });

// curl: sparar varje kropp och argumenten så att testet kan läsa dem.
fs.writeFileSync(path.join(bin, 'curl'), `#!/usr/bin/env bash
set -u
body="$(cat)"
printf '%s\\n' "$body" >>"\${FAKE_CURL_LOG:?}"
printf '%s\\n' "$*" >>"\${FAKE_CURL_ARGS:?}"
exit "\${FAKE_CURL_EXIT:-0}"
`, { mode: 0o755 });

// docker: skapar en verifierbar backupkatalog på samma sätt som det riktiga
// jobbet gör, och godkänner --verify.
fs.writeFileSync(path.join(bin, 'docker'), `#!/usr/bin/env bash
set -u
case " $* " in
  *" --verify "*) exit 0 ;;
  *" scripts/backup.mjs "*)
    ts="$(date -u +%Y%m%dT%H%M%S%NZ)"
    d="\${FAKE_BACKUP_DIR:?}/clean-$ts"
    mkdir -p "$d" || exit 1
    printf 'db' >"$d/studyreward.db"
    printf 'uploads' >"$d/uploads.tar.gz"
    ( cd "$d" && sha256sum studyreward.db uploads.tar.gz >SHA256SUMS ) || exit 1
    exit 0
    ;;
  *" rm "*) exit 0 ;;
esac
exit 0
`, { mode: 0o755 });

// age: krypterar genom att kopiera. Testet prövar flödet, inte kryptot.
fs.writeFileSync(path.join(bin, 'age'), `#!/usr/bin/env bash
set -u
out=""; input=""
while [ $# -gt 0 ]; do
  case "$1" in
    --output) out="$2"; shift 2 ;;
    --recipient) shift 2 ;;
    --encrypt) shift ;;
    *) input="$1"; shift ;;
  esac
done
[ -n "$out" ] && [ -n "$input" ] || exit 1
cp -- "$input" "$out"
`, { mode: 0o755 });

const webhook = 'https://hooks.example.test/services/SECRET-PATH-TOKEN';
const curlLog = path.join(tmp, 'curl-bodies.log');
const curlArgsLog = path.join(tmp, 'curl-args.log');
const resetCurl = () => {
  fs.rmSync(curlLog, { force: true });
  fs.rmSync(curlArgsLog, { force: true });
};
const alertBodies = () => (fs.existsSync(curlLog)
  ? fs.readFileSync(curlLog, 'utf8').split('\n').filter(Boolean).map((line) => {
    try { return JSON.parse(line); } catch { return null; }
  }).filter(Boolean)
  : []);
const alertTitles = () => alertBodies().map((body) => String(body.text || ''));

const drillMarker = path.join(tmp, 'restore-drill.last');

/** Ny isolerad katalog för en körning. */
function makeCase(label) {
  const dir = path.join(tmp, label);
  const dataDir = path.join(dir, 'data');
  const backupDir = path.join(dir, 'backups');
  fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(dataDir, 'studyreward.db'), 'syntetisk databas');
  return { dir, dataDir, backupDir };
}

const baseEnv = {
  PATH: `${bin}:${process.env.PATH}`,
  BACKUP_ENV_FILE: path.join(tmp, 'saknas.env'),
  COMPOSE_DIR: ROOT,
  KEEP: '1',
  DATA_UID: String(process.getuid?.() ?? 1000),
  DATA_GID: String(process.getgid?.() ?? 1000),
  OFFSITE_ENABLED: '0',
  OFFSITE_ALLOW_LOCAL_ONLY: '1',
  ALERT_WEBHOOK_URL: webhook,
  DRILL_MARKER: drillMarker,
  FAKE_CURL_LOG: curlLog,
  FAKE_CURL_ARGS: curlArgsLog,
  FAKE_DF_COUNTER: path.join(tmp, 'df-counter'),
};

const runBackup = (scene, extra = {}) => {
  fs.writeFileSync(baseEnv.FAKE_DF_COUNTER, '0');
  return spawnSync('bash', [BACKUP], {
    cwd: tmp,
    encoding: 'utf8',
    timeout: 60_000,
    env: {
      ...process.env,
      ...baseEnv,
      DATA_DIR: scene.dataDir,
      BACKUP_DIR: scene.backupDir,
      FAKE_BACKUP_DIR: scene.backupDir,
      ...extra,
    },
  });
};

// En färsk markör, så att bara det testet som gäller övningen påverkar.
fs.writeFileSync(drillMarker, `${daysAgo(5).toISOString().slice(0, 10)}\n`);

// --------------------------------------------------------------- disk 80 %
{
  resetCurl();
  const scene = makeCase('disk-80');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '82' });
  const out = `${result.stdout}${result.stderr}`;
  check('disk 80: varningen skrivs vid 82 %', /varningsgräns 80/.test(result.stdout), out);
  check('disk 80: körningen fortsätter och slutar som DELVIS (exit 3)', result.status === 3, `${result.status}\n${out}`);
  check('disk 80: larmet skickas med rubriken WARNING',
    alertTitles().some((text) => text.startsWith('StudyReward backup WARNING:') && /82%/.test(text)),
    JSON.stringify(alertTitles()));
  check('disk 80: inget larm på 90-nivån', !/larmgräns 90/.test(out), out);
}

// --------------------------------------------------------------- disk 90 %
{
  resetCurl();
  const scene = makeCase('disk-90');
  // Före kontrollen: 10 %. Efter skrivningen: 92 %.
  const result = runBackup(scene, { FAKE_DF_SEQUENCE: '10,10,92,92' });
  const out = `${result.stdout}${result.stderr}`;
  check('disk 90: larmgränsen ger exit 1', result.status === 1, `${result.status}\n${out}`);
  check('disk 90: larmet nämner larmgränsen', /larmgräns 90/.test(out) && /92%/.test(out), out);
  check('disk 90: inget OK skrivs', !/^OK:/m.test(result.stdout), result.stdout);
  check('disk 90: larmet skickas med rubriken FAILED',
    alertTitles().some((text) => text.startsWith('StudyReward backup FAILED:') && /larmgräns 90/.test(text)),
    JSON.stringify(alertTitles()));
}

// ------------------------------------------------------- disk 99 % (före)
{
  resetCurl();
  const scene = makeCase('disk-99');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '99' });
  check('disk 99: avbryter före backupen och skriver inget OK',
    result.status !== 0 && /disken för/.test(result.stdout) && !/^OK:/m.test(result.stdout),
    `${result.status}\n${result.stdout}`);
}

// ------------------------------------------------------- backup äldre än 26 h
{
  resetCurl();
  const scene = makeCase('stale-backup');
  const oldDir = path.join(scene.backupDir, 'clean-20261201T000000Z');
  fs.mkdirSync(oldDir, { recursive: true });
  // H3.6.95: bara en katalog med SHA256SUMS räknas som en färdig backup, så
  // fixturer måste se ut som en riktig backup (annars mäts ingen ålder).
  fs.writeFileSync(path.join(oldDir, 'SHA256SUMS'), '');
  fs.utimesSync(oldDir, hoursAgo(30), hoursAgo(30));
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  const out = `${result.stdout}${result.stderr}`;
  check('26 h: en 30 timmar gammal backup ger en varning',
    /nyaste backupen är 30 timmar gammal \(gräns 26 h\)/.test(result.stdout), out);
  check('26 h: varningen går ut som larm med rubriken WARNING',
    alertTitles().some((text) => /backup WARNING/.test(text) && /30 timmar/.test(text)),
    JSON.stringify(alertTitles()));
  check('26 h: körningen fortsätter', result.status === 3, `${result.status}\n${out}`);
}

// ------------------------------------------------------- backup yngre än 26 h
{
  resetCurl();
  const scene = makeCase('fresh-backup');
  const recent = path.join(scene.backupDir, 'clean-20261208T000000Z');
  fs.mkdirSync(recent, { recursive: true });
  fs.writeFileSync(path.join(recent, 'SHA256SUMS'), '');
  fs.utimesSync(recent, hoursAgo(1), hoursAgo(1));
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  check('26 h: en färsk backup ger ingen åldersvarning',
    /nyaste backupen är 1 timmar gammal/.test(result.stdout) && !/VARNING: den nyaste backupen/.test(result.stdout),
    result.stdout);
}

// ------------------------------------------------- återställningsövning 90/180
{
  resetCurl();
  fs.writeFileSync(drillMarker, `${daysAgo(100).toISOString().slice(0, 10)}\n`);
  const scene = makeCase('drill-90');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  check('90 dagar: övningen ger varning på varningsgränsen',
    /återställningsövningen är 100 dagar gammal \(varningsgräns 90\)/.test(result.stdout), result.stdout);
  check('90 dagar: inget larm på 180-nivån', !/kritisk gräns 180/.test(result.stdout), result.stdout);
}
{
  resetCurl();
  fs.writeFileSync(drillMarker, `${daysAgo(200).toISOString().slice(0, 10)}\n`);
  const scene = makeCase('drill-180');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  check('180 dagar: övningen ger en kritisk varning',
    /återställningsövningen är 200 dagar gammal \(kritisk gräns 180\)/.test(result.stdout), result.stdout);
  check('180 dagar: körningen avbryts inte av varningen',
    result.status === 3 && /DELVIS/.test(result.stdout), `${result.status}\n${result.stdout}`);
}
{
  resetCurl();
  fs.rmSync(drillMarker, { force: true });
  const scene = makeCase('drill-missing');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  check('markör saknas: varning om att ingen övning är registrerad',
    /ingen återställningsövning är registrerad/.test(result.stdout), result.stdout);
  fs.writeFileSync(drillMarker, `${daysAgo(5).toISOString().slice(0, 10)}\n`);
}
{
  resetCurl();
  fs.writeFileSync(drillMarker, `${daysAgo(5).toISOString().slice(0, 10)}\n`);
  const scene = makeCase('drill-fresh');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  check('färsk övning: ingen varning',
    /återställningsövningen är 5 dagar gammal/.test(result.stdout)
      && !/VARNING: återställningsövningen/.test(result.stdout), result.stdout);
}

// -------------------------------------------------------- trasiga trösklar
{
  resetCurl();
  const scene = makeCase('bad-threshold');
  const result = runBackup(scene, { DISK_WARN_PERCENT: 'abc' });
  check('tröskel: ett icke-numeriskt värde avvisas',
    result.status !== 0 && /DISK_WARN_PERCENT måste vara ett heltal/.test(result.stdout), result.stdout);
}
{
  resetCurl();
  const scene = makeCase('bad-order');
  const result = runBackup(scene, { DISK_WARN_PERCENT: '95', DISK_ALERT_PERCENT: '90' });
  check('tröskel: varning över larmgränsen avvisas',
    result.status !== 0 && /högre än DISK_ALERT_PERCENT/.test(result.stdout), result.stdout);
}

// ------------------------------------------------------------- negativt larm
// Ett fel som utlöser ett larm, medan curl misslyckas: körningen ska ändå ge
// sin egen felkod och aldrig skriva OK.
{
  resetCurl();
  const scene = makeCase('alert-fail');
  const missingData = path.join(scene.dir, 'saknas');
  fs.mkdirSync(missingData, { recursive: true });
  const result = runBackup(scene, { DATA_DIR: missingData, FAKE_CURL_EXIT: '22' });
  check('larm: ett misslyckat larm gör inte körningen lyckad',
    result.status === 1 && /kunde inte skicka larm/.test(result.stdout) && !/^OK:/m.test(result.stdout),
    `${result.status}\n${result.stdout}`);
}

// --------------------------------------------------- sekretess i larm och logg
{
  resetCurl();
  const sent = spawnSync('bash', [
    '-c', '. "$1"; send_alert "$2" "Test" "$3"; printf "rc=%s" "$?"',
    '_', LIB, webhook, 'fel i https://user:pass@example.test/x?token=hemlig123 och token=abc456',
  ], { encoding: 'utf8', timeout: 20_000, env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, FAKE_CURL_LOG: curlLog, FAKE_CURL_ARGS: curlArgsLog } });
  const body = alertBodies()[0];
  const text = String(body?.text || '');
  check('sekretess: larmet skickas', /rc=0/.test(sent.stdout), sent.stdout + sent.stderr);
  check('sekretess: adressen tas bort ur larmtexten',
    text.includes('[URL]') && !text.includes('user:pass') && !text.includes('example.test'), text);
  check('sekretess: nyckelvärdet tas bort ur larmtexten',
    text.includes('token=[REDAKTERAD]') && !text.includes('hemlig123') && !text.includes('abc456'), text);
  check('sekretess: webhookadressen syns inte i utdata',
    !sent.stdout.includes('SECRET-PATH-TOKEN') && !sent.stderr.includes('SECRET-PATH-TOKEN'), sent.stdout + sent.stderr);
}
{
  resetCurl();
  const scene = makeCase('redact-log');
  const result = runBackup(scene, { FAKE_DF_PERCENT: '10' });
  check('sekretess: loggen innehåller inte webhookadressen eller dess sökväg',
    !result.stdout.includes('SECRET-PATH-TOKEN'), result.stdout.slice(0, 400));
}

// ------------------------------------------------- offsite 26 h och fail-closed
const makeSource = (label) => {
  const dir = path.join(tmp, label);
  const src = path.join(dir, 'clean-20261201T000000Z');
  fs.mkdirSync(src, { recursive: true });
  const files = { 'studyreward.db': 'db-bytes', 'uploads.tar.gz': 'uploads-bytes' };
  const lines = [];
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(src, name), content);
    lines.push(`${sha256(Buffer.from(content))}  ${name}`);
  }
  fs.writeFileSync(path.join(src, 'SHA256SUMS'), `${lines.join('\n')}\n`);
  return { src };
};

const offsiteEnv = (extra = {}) => ({
  ...process.env,
  PATH: `${bin}:${process.env.PATH}`,
  ALERT_WEBHOOK_URL: webhook,
  OFFSITE_TRANSPORT: 'local',
  OFFSITE_ENCRYPTION: 'age',
  AGE_RECIPIENT: 'age1testonly0000000000000000000000000000000000000000000000000',
  FAKE_CURL_LOG: curlLog,
  FAKE_CURL_ARGS: curlArgsLog,
  ...extra,
});

{
  resetCurl();
  const { src } = makeSource('offsite-stale');
  const localDir = path.join(tmp, 'offsite-stale-remote');
  fs.mkdirSync(localDir, { recursive: true, mode: 0o700 });
  const oldCopy = path.join(localDir, 'studyreward-old.tar.gz.age');
  fs.writeFileSync(oldCopy, 'gammal');
  fs.utimesSync(oldCopy, hoursAgo(30), hoursAgo(30));
  const result = spawnSync('bash', [OFFSITE, src], {
    encoding: 'utf8', timeout: 60_000, env: offsiteEnv({ OFFSITE_LOCAL_DIR: localDir }),
  });
  check('offsite 26 h: en 30 timmar gammal kopia ger en varning',
    /nyaste offsite-kopian är 30 timmar gammal \(gräns 26 h\)/.test(result.stdout),
    `${result.status}\n${result.stdout}${result.stderr}`);
  check('offsite 26 h: överföringen genomförs ändå',
    result.status === 0 && /OK:/.test(result.stdout) && /innehållsverifierad/.test(result.stdout),
    `${result.status}\n${result.stdout}${result.stderr}`);
  check('offsite 26 h: varningen går ut som larm',
    alertTitles().some((text) => /offsite WARNING/.test(text) && /30 timmar/.test(text)),
    JSON.stringify(alertTitles()));
}
{
  resetCurl();
  const { src } = makeSource('offsite-fresh');
  const localDir = path.join(tmp, 'offsite-fresh-remote');
  fs.mkdirSync(localDir, { recursive: true, mode: 0o700 });
  const copy = path.join(localDir, 'studyreward-new.tar.gz.age');
  fs.writeFileSync(copy, 'färsk');
  fs.utimesSync(copy, hoursAgo(1), hoursAgo(1));
  const result = spawnSync('bash', [OFFSITE, src], {
    encoding: 'utf8', timeout: 60_000, env: offsiteEnv({ OFFSITE_LOCAL_DIR: localDir }),
  });
  check('offsite 26 h: en färsk kopia ger ingen varning',
    /nyaste offsite-kopian är 1 timmar gammal/.test(result.stdout)
      && !/VARNING: den nyaste offsite-kopian/.test(result.stdout), result.stdout);
  check('offsite: lyckad körning skriver OK', result.status === 0 && /OK:/.test(result.stdout), result.stdout);
}
{
  resetCurl();
  const { src } = makeSource('offsite-no-key');
  const localDir = path.join(tmp, 'offsite-no-key-remote');
  const result = spawnSync('bash', [OFFSITE, src], {
    encoding: 'utf8', timeout: 60_000, env: offsiteEnv({ OFFSITE_LOCAL_DIR: localDir, AGE_RECIPIENT: '' }),
  });
  const offsiteOut = `${result.stdout}${result.stderr}`;
  check('offsite: utan mottagarnyckel avbryts körningen (fail-closed)',
    result.status !== 0 && /AGE_RECIPIENT saknas/.test(offsiteOut) && !/^OK:/m.test(result.stdout),
    `${result.status}\n${offsiteOut}`);
  check('offsite: ingen fil läggs i målkatalogen',
    !fs.existsSync(localDir) || fs.readdirSync(localDir).length === 0, localDir);
}

// ---------------------------------------------------------- statiska kontroller
const backupSource = fs.readFileSync(BACKUP, 'utf8');
const offsiteSource = fs.readFileSync(OFFSITE, 'utf8');
const libreSource = fs.readFileSync(LIB, 'utf8');
const docs = fs.readFileSync(DOCS, 'utf8');

check('statiskt: backup.sh har trösklarna 80/90 och 26 h',
  /DISK_WARN_PERCENT="\$\{DISK_WARN_PERCENT:-80\}"/.test(backupSource)
    && /DISK_ALERT_PERCENT="\$\{DISK_ALERT_PERCENT:-90\}"/.test(backupSource)
    && /BACKUP_STALE_HOURS="\$\{BACKUP_STALE_HOURS:-26\}"/.test(backupSource));
check('statiskt: backup.sh har 90/180 dagar för övningen',
  /DRILL_WARN_DAYS:-90/.test(backupSource) && /DRILL_ALERT_DAYS:-180/.test(backupSource));
check('statiskt: offsite-backup.sh har 26 h',
  /OFFSITE_STALE_HOURS:-26/.test(offsiteSource));
check('statiskt: båda skripten tar bort hemligheter i logg och larm',
  (backupSource.match(/redact_secrets/g) || []).length >= 2
    && (offsiteSource.match(/redact_secrets/g) || []).length >= 2
    && /redact_secrets\(\)/.test(libreSource));
check('statiskt: inga certifikatkontroller påstås i skripten',
  !/openssl/.test(backupSource.replace(/^#.*$/gm, '')) && !/openssl/.test(offsiteSource.replace(/^#.*$/gm, '')));
check('dokumentationen anger 80/90, 26 h, 90/180 och 21/7',
  /≥ 80 %/.test(docs) && /≥ 90 %/.test(docs) && /26 h/.test(docs)
    && /90 dagar/.test(docs) && /180 dagar/.test(docs) && /21 dagar/.test(docs));
check('dokumentationen säger att certifikatet mäts med openssl', /openssl s_client/.test(docs));
check('dokumentationen säger att larmet inte är levererat utan mottagare',
  /räknas inte som levererat/.test(docs));

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
