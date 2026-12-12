#!/usr/bin/env node
// H3.6.92 – S-09, S-10 och S-12.
//
//   S-09  larmets JSON byggs av deploy/lib/alert-json.sh och tolkas här med
//         riktig JSON-parser (JSON.parse). Citattecken, snedstreck, newline,
//         tab, styrtecken och UTF-8 prövas. Adressen måste vara https och får
//         aldrig hamna i loggen. Ett misslyckat larm får inte se ut som OK.
//   S-10  LOCK_FILE får bara ligga direkt i BACKUP_DIR, får inte vara en
//         symlink eller hårdlänk, ska bli 0600 och ska ge exit 75 vid
//         överlappning (flock).
//   S-12  rsync installeras inte längre och används inte av något skript.
//
// Allt körs i en isolerad TMPDIR med attrappar för docker, curl och df.
// Ingen produktionsdata, inga riktiga webhooks och inga hemligheter används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LIB = path.join(ROOT, 'deploy', 'lib', 'alert-json.sh');
const BACKUP = path.join(ROOT, 'deploy', 'backup.sh');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-alert-lock-'));
process.on('exit', () => { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ } });

let pass = 0;
let fail = 0;
const check = (name, ok, detail = '') => {
  if (ok) { pass += 1; console.log(`PASS ${name}`); return; }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
};

const bin = path.join(tmp, 'bin');
fs.mkdirSync(bin, { recursive: true });

// ------------------------------------------------------- riktig JSON-parser
const payloadFor = (title, message) => spawnSync('bash', [
  '-c', '. "$1"; build_alert_payload "$2" "$3"', '_', LIB, title, message,
], { encoding: 'utf8', timeout: 20_000 });

const cases = [
  ['citattecken', 'säger "hej" och \'hej\''],
  ['snedstreck', 'C:\\temp\\studyreward\\db'],
  ['newline', 'rad 1\nrad 2'],
  ['tab', 'kolumn1\tkolumn2'],
  ['vagnretur', 'a\rb'],
  ['styrtecken 0x01', 'a\u0001b'],
  ['styrtecken 0x1f', 'a\u001fb'],
  ['utf-8', 'ÅÄÖ åäö 日本語 😀'],
  ['blandat', '"\\\n\t\u0002 åäö 😀 \\"'],
  ['tom text', ''],
  ['lång text', 'x'.repeat(5000)],
];
for (const [label, text] of cases) {
  const result = payloadFor('StudyReward backup FAILED', text);
  let parsed = null;
  let error = '';
  try { parsed = JSON.parse(result.stdout); } catch (parseError) { error = parseError.message; }
  check(`S-09: ${label} ger giltig JSON`,
    result.status === 0 && Boolean(parsed) && typeof parsed.text === 'string', error || result.stderr);
  check(`S-09: ${label} bevaras exakt efter JSON.parse`,
    Boolean(parsed) && parsed.text === `StudyReward backup FAILED: ${text}`,
    JSON.stringify(parsed?.text?.slice(0, 120)));
  check(`S-09: ${label} innehåller ingen rå radbrytning`,
    result.status === 0 && !result.stdout.includes('\n') && !result.stdout.includes('\r'), result.stdout.slice(0, 120));
}

// ------------------------------------------------------------ adresskontroll
const urlCases = [
  ['https://hooks.slack.com/services/T000/B000/XXXX', true],
  ['https://example.com:8443/hook', true],
  ['https://127.0.0.1:8080/hook', true],
  ['https://backup.example.net/larm?token=abc', true],
  ['http://hooks.slack.com/services/T/B/X', false],
  ['hooks.slack.com/services/T/B/X', false],
  ['', false],
  ['https://user:pass@example.com/hook', false],
  ['https://example.com/a b', false],
  ['https://example.com/x\nY', false],
  ['https://example.com/x#fragment', false],
  ['https://-bad.example/hook', false],
  ['https://example.com:99999/hook', false],
  ['https://example/hook', false],
  ['https://example.com/\u0001', false],
];
for (const [url, expected] of urlCases) {
  const result = spawnSync('bash', ['-c', '. "$1"; alert_url_is_valid "$2"', '_', LIB, url],
    { encoding: 'utf8', timeout: 20_000 });
  check(`S-09: adressen ${JSON.stringify(url)} ${expected ? 'godkänns' : 'avvisas'}`,
    (result.status === 0) === expected, `status=${result.status}`);
}

// --------------------------------------------------- curl-attrapp (riktig I/O)
const curlShim = path.join(bin, 'curl');
const bodyFile = path.join(tmp, 'curl-body.json');
const argsFile = path.join(tmp, 'curl-args.txt');
fs.writeFileSync(curlShim, `#!/usr/bin/env bash
set -u
cat >"\${FAKE_CURL_BODY:?}"
printf '%s\\n' "$@" >"\${FAKE_CURL_ARGS:?}"
exit "\${FAKE_CURL_EXIT:-0}"
`, { mode: 0o755 });

const sendAlert = (url, message, curlExit = '0') => spawnSync('bash', [
  '-c', '. "$1"; send_alert "$2" "StudyReward backup FAILED" "$3"; printf "rc=%s" "$?"',
  '_', LIB, url, message,
], {
  encoding: 'utf8',
  timeout: 20_000,
  env: {
    ...process.env,
    PATH: `${bin}:${process.env.PATH}`,
    FAKE_CURL_BODY: bodyFile,
    FAKE_CURL_ARGS: argsFile,
    FAKE_CURL_EXIT: curlExit,
  },
});

const webhook = 'https://hooks.example.test/services/SECRET-PATH-TOKEN';
fs.rmSync(bodyFile, { force: true });
const hostileMessage = 'fel "i" \\ backup\n\t\u0001 åäö 😀';
const sent = sendAlert(webhook, hostileMessage);
let sentBody = null;
try { sentBody = JSON.parse(fs.readFileSync(bodyFile, 'utf8')); } catch { /* kontrolleras nedan */ }
const curlArgs = fs.existsSync(argsFile) ? fs.readFileSync(argsFile, 'utf8') : '';
check('S-09: send_alert skickar ett anrop', sent.status === 0 && /rc=0/.test(sent.stdout), sent.stdout + sent.stderr);
check('S-09: kroppen som curl tar emot är giltig JSON',
  Boolean(sentBody) && sentBody.text === `StudyReward backup FAILED: ${hostileMessage}`,
  JSON.stringify(sentBody));
check('S-09: Content-Type och stdin används (ingen skalsträng)',
  curlArgs.includes('Content-Type: application/json') && curlArgs.includes('--data-binary')
    && curlArgs.includes('@-') && curlArgs.includes('--url') && curlArgs.includes(webhook), curlArgs);
check('S-09: endast https tillåts av curl', curlArgs.includes('--proto') && curlArgs.includes('=https'), curlArgs);
check('S-09: adressen och innehållet läcker inte till loggen',
  !sent.stdout.includes('SECRET-PATH-TOKEN') && !sent.stdout.includes('fel "i"')
    && !sent.stderr.includes('SECRET-PATH-TOKEN'), sent.stdout + sent.stderr);

fs.rmSync(bodyFile, { force: true });
const invalid = sendAlert('http://hooks.example.test/x', 'text');
check('S-09: ogiltig adress ger rc=100 utan att anropa curl',
  /rc=100/.test(invalid.stdout) && !fs.existsSync(bodyFile), invalid.stdout + invalid.stderr);

// Ett curl-fel får inte ge intryck av lyckat larm.
fs.rmSync(bodyFile, { force: true });
const failedAlert = sendAlert(webhook, 'nätet är nere', '22');
check('S-09: misslyckat curl-anrop rapporteras som fel',
  /rc=22/.test(failedAlert.stdout), failedAlert.stdout + failedAlert.stderr);

// ------------------------------------------------------------ docker-attrapp
const backupDir = path.join(tmp, 'backups');
const dataDir = path.join(tmp, 'data');
fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
fs.writeFileSync(path.join(dataDir, 'studyreward.db'), 'syntetisk databas');

const dockerLog = path.join(tmp, 'docker.log');
const dockerShim = path.join(bin, 'docker');
fs.writeFileSync(dockerShim, `#!/usr/bin/env bash
set -u
printf '%s\\n' "$*" >>"\${FAKE_DOCKER_LOG:?}"
case " $* " in
  *" --verify "*) exit 0 ;;
  *" scripts/backup.mjs "*)
    case "\${FAKE_DOCKER_MODE:-ok}" in
      fail) exit 1 ;;
      sleep) sleep 5 ;;
      noop) exit 0 ;;
    esac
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

const fullBin = path.join(tmp, 'full-disk-bin');
fs.mkdirSync(fullBin, { recursive: true });
const dfShim = path.join(fullBin, 'df');
fs.writeFileSync(dfShim, `#!/usr/bin/env bash
printf 'Filesystem 1024-blocks Used Available Capacity Mounted on\\n'
printf '/dev/fake 100000 99000 1000 99%% /\\n'
`, { mode: 0o755 });

const baseEnv = {
  PATH: `${bin}:${process.env.PATH}`,
  BACKUP_ENV_FILE: path.join(tmp, 'saknas.env'),
  COMPOSE_DIR: ROOT,
  DATA_DIR: dataDir,
  BACKUP_DIR: backupDir,
  KEEP: '1',
  OFFSITE_ENABLED: '0',
  OFFSITE_ALLOW_LOCAL_ONLY: '1',
  ALERT_WEBHOOK_URL: '',
  FAKE_DOCKER_LOG: dockerLog,
  FAKE_BACKUP_DIR: backupDir,
  FAKE_CURL_BODY: bodyFile,
  FAKE_CURL_ARGS: argsFile,
};
const runBackup = (extra = {}) => spawnSync('bash', [BACKUP], {
  cwd: tmp, encoding: 'utf8', timeout: 60_000, env: { ...process.env, ...baseEnv, ...extra },
});
const dockerCalls = () => (fs.existsSync(dockerLog) ? fs.readFileSync(dockerLog, 'utf8').split('\n').filter(Boolean) : []);

// --------------------------------------------------------- S-10: LOCK_FILE
const lockTarget = path.join(tmp, 'utanfor.lock');
fs.writeFileSync(lockTarget, 'orörd');
fs.mkdirSync(path.join(tmp, 'annan'), { recursive: true });

const lockCases = [
  ['systemkatalog /etc', '/etc/studyreward-backup.lock', /LOCK_FILE/, '/etc/studyreward-backup.lock'],
  ['rotkatalog /', '/.studyreward-backup.lock', /LOCK_FILE/, null],
  ['hemkatalog', path.join(os.homedir(), '.studyreward-backup.lock'), /LOCK_FILE/, null],
  ['utanför backupkatalogen', path.join(tmp, 'annan', '.studyreward-backup.lock'), /måste ligga direkt i BACKUP_DIR/, null],
  ['utan .lock-ändelse', path.join(backupDir, 'studyreward.lock'), /LOCK_FILE/, null],
  ['relativ sökväg', '.studyreward-backup.lock', /absolut sökväg/, null],
  ['path traversal', `${backupDir}/../x/.studyreward-backup.lock`, /LOCK_FILE/, null],
];
for (const [label, value, pattern, mustNotExist] of lockCases) {
  const before = dockerCalls().length;
  const result = runBackup({ LOCK_FILE: value });
  const out = `${result.stdout}${result.stderr}`;
  check(`S-10: ${label} avvisas innan backupen startar`,
    result.status !== 0 && pattern.test(out) && !/OK:/.test(result.stdout), out);
  check(`S-10: ${label} startar ingen docker-körning`, dockerCalls().length === before, dockerCalls().slice(before).join('\n'));
  if (mustNotExist) check(`S-10: ${label} skapar ingen fil`, !fs.existsSync(mustNotExist), mustNotExist);
}
check('S-10: en fil utanför backupkatalogen rördes inte', fs.readFileSync(lockTarget, 'utf8') === 'orörd');

const symlinkLock = path.join(backupDir, '.symlink.lock');
fs.symlinkSync(lockTarget, symlinkLock);
const symlinkResult = runBackup({ LOCK_FILE: symlinkLock });
check('S-10: en symlink som LOCK_FILE avvisas',
  symlinkResult.status !== 0 && /symlink/.test(`${symlinkResult.stdout}${symlinkResult.stderr}`), symlinkResult.stdout);
fs.rmSync(symlinkLock, { force: true });

const hardlinkLock = path.join(backupDir, '.hardlink.lock');
fs.linkSync(lockTarget, hardlinkLock);
const hardlinkResult = runBackup({ LOCK_FILE: hardlinkLock });
check('S-10: en hårdlänk som LOCK_FILE avvisas',
  hardlinkResult.status !== 0 && /hårdlänkar/.test(`${hardlinkResult.stdout}${hardlinkResult.stderr}`), hardlinkResult.stdout);
fs.rmSync(hardlinkLock, { force: true });

const validLock = path.join(backupDir, '.giltigt.lock');
const validResult = runBackup({ LOCK_FILE: validLock });
const validMode = fs.existsSync(validLock) ? (fs.statSync(validLock).mode & 0o777).toString(8) : 'saknas';
check('S-10: ett giltigt lås i BACKUP_DIR accepteras', /DELVIS/.test(validResult.stdout) && validResult.status === 3,
  `${validResult.status}\n${validResult.stdout}`);
check('S-10: låsfilen får 0600', validMode === '600', validMode);

const defaultRun = runBackup({ LOCK_FILE: '' });
const defaultLock = path.join(backupDir, '.studyreward-backup.lock');
check('S-10: standardlåset ligger i BACKUP_DIR',
  fs.existsSync(defaultLock) && defaultRun.status === 3, `${defaultRun.status}\n${defaultRun.stdout}`);
check('S-10: standardlåset är 0600',
  fs.existsSync(defaultLock) && (fs.statSync(defaultLock).mode & 0o777).toString(8) === '600');

// flock: två samtidiga körningar – den andra får exit 75.
const concurrentLock = path.join(backupDir, '.concurrent.lock');
const first = spawn('bash', [BACKUP], {
  cwd: tmp,
  env: { ...process.env, ...baseEnv, LOCK_FILE: concurrentLock, FAKE_DOCKER_MODE: 'sleep' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let firstOut = '';
first.stdout.on('data', (chunk) => { firstOut += chunk; });
first.stderr.on('data', (chunk) => { firstOut += chunk; });
const lockDeadline = Date.now() + 10_000;
while (!fs.existsSync(concurrentLock) && Date.now() < lockDeadline) {
  await new Promise((resolve) => setTimeout(resolve, 50));
}
const second = runBackup({ LOCK_FILE: concurrentLock });
check('S-10: en överlappande körning avvisas med exit 75',
  second.status === 75 && /pågår/.test(second.stdout), `${second.status}\n${second.stdout}`);
// H3.6.96: vänta på att den första körningen själv loggar att den startat,
// i stället för att anta att den hunnit dit på den tid den andra körningen tar.
// På en långsam maskin (2 vCPU) hann den första processen skapa låset men inte
// nå loggrader "skapar säkerhetskopia" innan den dödades – testet blev flaky
// utan att något var fel i backup.sh. Fake-docker-läget "sleep" gör att den
// första processen inte kan avsluta av sig själv medan vi väntar.
const startDeadline = Date.now() + 30_000;
while (!/skapar säkerhetskopia/.test(firstOut) && Date.now() < startDeadline) {
  await new Promise((resolve) => setTimeout(resolve, 50));
}
const firstExited = new Promise((resolve) => first.once('exit', resolve));
first.kill('SIGKILL');
await firstExited;
check('S-10: den första körningen startade verkligen', /skapar säkerhetskopia/.test(firstOut), firstOut.slice(0, 400));

// --------------------------------------------------- S-09: larm vid fel
fs.rmSync(dockerLog, { force: true });
fs.rmSync(bodyFile, { force: true });
const failedRun = runBackup({
  ALERT_WEBHOOK_URL: webhook,
  FAKE_DOCKER_MODE: 'fail',
  FAKE_CURL_EXIT: '22',
});
check('S-09: ett misslyckat larm gör inte körningen lyckad',
  failedRun.status !== 0 && !/OK:/.test(failedRun.stdout), `${failedRun.status}\n${failedRun.stdout}`);
check('S-09: webhook-felet rapporteras som varning',
  /kunde inte skicka larm/.test(failedRun.stdout), failedRun.stdout);
let failureBody = null;
try { failureBody = JSON.parse(fs.readFileSync(bodyFile, 'utf8')); } catch { /* kontrolleras nedan */ }
check('S-09: larmet som skickades var giltig JSON med felet',
  Boolean(failureBody) && /StudyReward backup FAILED/.test(failureBody.text), JSON.stringify(failureBody));
check('S-09: larmet innehåller ingen hemlighet eller adress',
  Boolean(failureBody) && !failureBody.text.includes('SECRET-PATH-TOKEN'));

// -------------------------------------------------------- S-10: disk full
fs.rmSync(dockerLog, { force: true });
const fullResult = runBackup({ PATH: `${fullBin}:${bin}:${process.env.PATH}` });
check('S-10/M-06: full disk avbryter innan backupen startar',
  fullResult.status !== 0 && /disken för/.test(fullResult.stdout) && !/OK:/.test(fullResult.stdout),
  `${fullResult.status}\n${fullResult.stdout}`);
check('S-10/M-06: ingen docker-körning startas vid full disk',
  !dockerCalls().some((line) => line.includes('scripts/backup.mjs')), dockerCalls().join('\n'));

// ------------------------------------------------- H3.6.94: ingen ny kopia
// En körning som inte skapar någon ny katalog får aldrig verifiera, skicka
// eller rapportera en gammal backup som OK.
const staleDirName = 'clean-20260101T000000Z';
const staleDir = path.join(backupDir, staleDirName);
fs.mkdirSync(staleDir, { recursive: true });
fs.writeFileSync(path.join(staleDir, 'studyreward.db'), 'gammal db');
fs.writeFileSync(path.join(staleDir, 'uploads.tar.gz'), 'gammalt arkiv');
spawnSync('bash', ['-c', 'sha256sum studyreward.db uploads.tar.gz >SHA256SUMS'], { cwd: staleDir });
const noNewRun = runBackup({ FAKE_DOCKER_MODE: 'noop' });
const noNewOut = `${noNewRun.stdout}${noNewRun.stderr}`;
check('H3.6.94: en körning utan ny backupkatalog avbryts',
  noNewRun.status !== 0 && /ingen ny backupkatalog skapades/.test(noNewOut), `${noNewRun.status}\n${noNewOut}`);
check('H3.6.94: den gamla katalogen rapporteras aldrig som ny',
  !/OK:/.test(noNewRun.stdout) && !/DELVIS/.test(noNewRun.stdout), noNewRun.stdout);
check('H3.6.94: den gamla katalogen är kvar och orörd',
  fs.existsSync(path.join(staleDir, 'SHA256SUMS'))
    && fs.readFileSync(path.join(staleDir, 'studyreward.db'), 'utf8') === 'gammal db');

// -------------------------------------------------------------- S-12: rsync
const hostSetup = fs.readFileSync(path.join(ROOT, 'deploy', 'host-setup.sh'), 'utf8');
const activeSetup = hostSetup.split('\n').filter((line) => !line.trim().startsWith('#')).join('\n');
check('S-12: host-setup installerar inte rsync', !/\brsync\b/.test(activeSetup),
  activeSetup.split('\n').filter((line) => line.includes('apt-get install')).join('\n'));
check('S-12: ingen komponent anropar rsync',
  !/\brsync\b/.test(fs.readFileSync(BACKUP, 'utf8').split('\n').filter((l) => !l.trim().startsWith('#')).join('\n'))
    && !/\brsync\b/.test(fs.readFileSync(path.join(ROOT, 'deploy', 'offsite-backup.sh'), 'utf8')
      .split('\n').filter((l) => !l.trim().startsWith('#')).join('\n')));
check('S-12: dokumentationen säger att rsync inte krävs',
  /rsync/.test(fs.readFileSync(path.join(ROOT, 'docs', 'hosting-setup.md'), 'utf8'))
    && /installeras inte|krävs inte/.test(fs.readFileSync(path.join(ROOT, 'docs', 'hosting-setup.md'), 'utf8')));

// S-09: båda skripten använder den delade kodaren, inte printf-JSON.
const backupSource = fs.readFileSync(BACKUP, 'utf8');
const offsiteSource = fs.readFileSync(path.join(ROOT, 'deploy', 'offsite-backup.sh'), 'utf8');
check('S-09: båda skripten läser in den delade larmhjälpen',
  backupSource.includes('lib/alert-json.sh') && offsiteSource.includes('lib/alert-json.sh'));
check('S-09: ingen inline printf-JSON finns kvar',
  !/printf '\{"text"/.test(backupSource) && !/printf '\{"text"/.test(offsiteSource));
check('S-09: båda anropar send_alert',
  backupSource.includes('send_alert "$ALERT_WEBHOOK_URL"') && offsiteSource.includes('send_alert "$ALERT_WEBHOOK_URL"'));

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
