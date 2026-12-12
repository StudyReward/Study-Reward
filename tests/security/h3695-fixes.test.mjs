#!/usr/bin/env node
// H3.6.95: regressionstest för de fynd som rättades i den här granskningen.
//
//   A  Dockerfile pinnerar basimagen till en verifierad digest (ingen flytande tagg)
//   B  host-setup jämför Dockers APT-nyckel mot hela fingeravtrycket och avbryter
//   C  oförändrat: UFW limit + nyckel-SSH, ingen fail2ban-beroende
//   D  larmets curl använder --fail och skickar samma JSON-body på varje försök
//   E  offsite lämnar ingen .part och ingen overifierad fil med färdigt namn
//   F  OFFSITE_LOCAL_DIR avvisar systemkataloger, ".." och symlinkar
//   G  backup.sh kräver absolut DATA_DIR/COMPOSE_DIR och skickar compose-variablerna
//
// Allt körs i en isolerad TMPDIR med attrappar för docker och curl. Ingen
// produktionsdata, inga riktiga webhooks och inga hemligheter används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-h3695-'));
process.on('exit', () => { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ } });

let pass = 0;
let fail = 0;
let notVerified = 0;
const check = (name, ok, detail = '') => {
  if (ok) { pass += 1; console.log(`PASS ${name}`); return; }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
};
const note = (name, reason) => { notVerified += 1; console.log(`NOT VERIFIED ${name} – ${reason}`); };

const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const run = (command, args, options = {}) => spawnSync(command, args, {
  cwd: options.cwd ?? ROOT,
  env: { ...process.env, ...(options.env ?? {}) },
  input: options.input,
  encoding: 'utf8',
  timeout: options.timeout ?? 90_000,
});

// ============================================================ A. image digest
const dockerfile = read('Dockerfile');
const pinned = /^ARG NODE_BASE=node:24-bookworm-slim@sha256:([0-9a-f]{64})$/m.exec(dockerfile);
check('A: Dockerfile pinnerar node:24-bookworm-slim till en sha256-digest',
  Boolean(pinned), dockerfile.split('\n').find((line) => line.startsWith('ARG NODE_BASE')) ?? 'saknas');
check('A: digesten är 64 hexadecimala tecken (inte en kort eller påhittad form)',
  Boolean(pinned) && pinned[1].length === 64);
check('A: ingen flytande tagg är kvar som standard',
  !/^ARG NODE_BASE=node:24-bookworm-slim$/m.test(dockerfile));
check('A: ingen flytande dockerfile-frontend är kvar',
  !/^#\s*syntax=docker\/dockerfile:/.test(dockerfile));
check('A: uppdateringsproceduren hämtar digesten från registret',
  /docker-content-digest/.test(dockerfile) && /registry-1\.docker\.io/.test(dockerfile));

// ====================================================== B. Docker GPG-nyckel
const hostSetup = read('deploy/host-setup.sh');
const fingerprint = /DOCKER_GPG_FINGERPRINT=([0-9A-F]{40})/.exec(hostSetup);
check('B: host-setup har hela fingeravtrycket (40 tecken)', Boolean(fingerprint), fingerprint?.[1] ?? 'saknas');
check('B: nyckeln jämförs mot fingeravtrycket innan den installeras',
  hostSetup.includes('"$key_fpr" != "$DOCKER_GPG_FINGERPRINT"') && hostSetup.includes('exit 1'));
check('B: en nyckel med fel fingeravtryck installeras inte',
  hostSetup.indexOf('key_fpr != "$DOCKER_GPG_FINGERPRINT"') < hostSetup.indexOf('install -m 0644 "$key_tmp" "$DOCKER_KEYRING"'));
check('B: återkallad eller utgången nyckel avbryter',
  /\$2 == "r"/.test(hostSetup) && /\$7 != ""/.test(hostSetup));
check('B: inget kort key-ID används för att hämta nyckeln',
  !/--recv-keys\s+[0-9A-F]{8}\b/.test(hostSetup) && !/search=0x[0-9A-F]{8}\b/.test(hostSetup));

// ================================================== C. fail2ban är inte infört
check('C: ingen fail2ban-beroende har lagts till',
  !/fail2ban/.test(hostSetup) && !/fail2ban/.test(read('docker-compose.yml')));
check('C: UFW limit och nyckel-SSH finns kvar',
  hostSetup.includes('ufw limit "$SSH_PORT/tcp"')
    && hostSetup.includes('PasswordAuthentication no')
    && hostSetup.includes('MaxAuthTries 3'));

// ======================================================= D. larmet och stdin
const alertLib = read('deploy/lib/alert-json.sh');
check('D: send_alert använder --fail (4xx/5xx är inte en lyckad leverans)',
  /curl[^\n]*--fail/.test(alertLib) && alertLib.includes('--data-binary @-'));
const curlDir = path.join(tmp, 'curl-bin');
fs.mkdirSync(curlDir, { recursive: true });
const curlBody = path.join(tmp, 'alert-body.json');
const curlArgs = path.join(tmp, 'alert-args.txt');
fs.writeFileSync(path.join(curlDir, 'curl'), `#!/usr/bin/env bash
set -u
cat >"\${FAKE_CURL_BODY:?}"
printf '%s\\n' "$@" >"\${FAKE_CURL_ARGS:?}"
exit "\${FAKE_CURL_EXIT:-0}"
`, { mode: 0o755 });
const alertRun = run('bash', ['-c', '. "$1"; send_alert "$2" "titel" "text"; printf "rc=%s" "$?"',
  '_', path.join(ROOT, 'deploy/lib/alert-json.sh'), 'https://hooks.example.test/SECRET'],
{ env: { PATH: `${curlDir}:${process.env.PATH}`, FAKE_CURL_BODY: curlBody, FAKE_CURL_ARGS: curlArgs } });
const argsText = fs.existsSync(curlArgs) ? fs.readFileSync(curlArgs, 'utf8') : '';
let bodyOk = false;
try { bodyOk = JSON.parse(fs.readFileSync(curlBody, 'utf8')).text === 'titel: text'; } catch { bodyOk = false; }
check('D: kroppen är giltig JSON och skickas på stdin', alertRun.status === 0 && bodyOk, alertRun.stdout + alertRun.stderr);
check('D: --fail och --retry finns på anropet', argsText.includes('--fail') && argsText.includes('--retry'), argsText);
check('D: adressen läcker inte till utdata', !alertRun.stdout.includes('SECRET') && !alertRun.stderr.includes('SECRET'));

// ======================================================= E. .part och städning
const offsiteSource = read('deploy/offsite-backup.sh');
check('E: lokal överföring skriver till en .part-fil först',
  offsiteSource.includes('LOCAL_PART="$LOCAL_DIR_REAL/.$ENC_NAME.part.$$"')
    && offsiteSource.includes('mv -n -- "$LOCAL_PART" "$LOCAL_FINAL"'));
check('E: en misslyckad återläsning tar bort den här körningens fil',
  offsiteSource.includes('rm -f -- "$LOCAL_FINAL"'));
check('E: en befintlig färdig fil skrivs aldrig över',
  offsiteSource.includes('skriver inte över'));
check('E: fjärrdelen städas av en funktion (ingen eval av sökvägen)',
  offsiteSource.includes('cleanup_part() { rm -f -- "$p"; }; trap cleanup_part EXIT HUP INT TERM')
    && !/trap\s+"rm -f/.test(offsiteSource));
check('E: bara delar äldre än 60 minuter städas (en aktiv transfer rörs inte)',
  offsiteSource.includes('-mmin +60'));
check('E: nästa körning tar bort sin egen .part vid avbrott',
  offsiteSource.includes('rm -f -- "$LOCAL_PART"'));

// Den fjärrstyrda kommandosträngen prövas direkt: ett fientligt katalognamn får
// aldrig bli kod, och en avbruten storlekskontroll får inte lämna en .part.
{
  const line = offsiteSource.split('\n').find((entry) => entry.includes('p="$d/.$n.part.$$"'));
  const command = line ? line.slice(line.indexOf("'") + 1, line.lastIndexOf("'")) : '';
  check('E: den fjärrstyrda kommandosträngen kunde läsas ut', Boolean(command) && command.includes('cleanup_part'));
  if (command) {
    const hostileDir = path.join(tmp, 'remote', 'double"$(touch PWNED95)"');
    fs.mkdirSync(hostileDir, { recursive: true });
    const trapRun = run('sh', ['-c', command], {
      cwd: tmp,
      input: `${hostileDir}\nstudyreward-test.gpg\n999999\nkort\n`,
    });
    check('E: en avbruten storlek ger felkod 4', trapRun.status === 4, `${trapRun.status} ${trapRun.stderr}`);
    check('E: katalognamnet kördes aldrig som kod', !fs.existsSync(path.join(tmp, 'PWNED95')));
    check('E: ingen .part ligger kvar efter avbrottet', fs.readdirSync(hostileDir).length === 0,
      fs.readdirSync(hostileDir).join(','));
  }
}

// ================================================== F. OFFSITE_LOCAL_DIR
const makeBackup = (name) => {
  const dir = path.join(tmp, 'backups', name);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'studyreward.db'), 'db');
  fs.writeFileSync(path.join(dir, 'uploads.tar.gz'), 'uploads');
  spawnSync('bash', ['-c', 'sha256sum studyreward.db uploads.tar.gz >SHA256SUMS'], { cwd: dir });
  return dir;
};
const src = makeBackup('clean-20261209T000000Z');
const gnupg = path.join(tmp, 'gnupg');
fs.mkdirSync(gnupg, { recursive: true, mode: 0o700 });
const keyGen = spawnSync('gpg', ['--batch', '--passphrase', '', '--quick-generate-key',
  'StudyReward H3695 <offsite-h3695@example.invalid>', 'default', 'default', 'never'],
{ env: { ...process.env, GNUPGHOME: gnupg }, encoding: 'utf8', timeout: 60_000 });
const gpgReady = keyGen.status === 0;
if (!gpgReady) note('F/E: lokal offsite-körning', `gpg kunde inte skapa en testnyckel: ${keyGen.stderr?.slice(0, 160)}`);

const offsiteEnv = (extra) => ({
  ...process.env,
  GNUPGHOME: gnupg,
  OFFSITE_ENCRYPTION: 'gpg',
  GPG_RECIPIENT: 'offsite-h3695@example.invalid',
  OFFSITE_TRANSPORT: 'local',
  OFFSITE_LOCAL_DIR: path.join(tmp, 'target'),
  ...extra,
});
const runOffsite = (extra = {}) => run('bash', ['deploy/offsite-backup.sh', src], { env: offsiteEnv(extra) });

if (gpgReady) {
  const symlinkDir = path.join(tmp, 'target-symlink');
  fs.symlinkSync(path.join(tmp, 'target'), symlinkDir);
  const cases = [
    ['systemkatalog /etc', '/etc'],
    ['rot /', '/'],
    ['relativ sökväg', 'relativ/offsite'],
    ['path traversal', '/srv/offsite/../../etc'],
    ['proc-katalog', '/proc/studyreward-offsite'],
    ['symlink som mål', symlinkDir],
  ];
  for (const [label, value] of cases) {
    const result = runOffsite({ OFFSITE_LOCAL_DIR: value });
    check(`F: ${label} avvisas`,
      result.status !== 0 && !/OK:/.test(result.stdout) && /OFFSITE_LOCAL_DIR/.test(`${result.stdout}${result.stderr}`),
      `${result.status}\n${result.stdout}${result.stderr}`);
  }
  check('F: inga filer skrevs i de avvisade katalogerna',
    !fs.existsSync(path.join(tmp, 'target')) || fs.readdirSync(path.join(tmp, 'target')).length === 0);

  const ok = runOffsite();
  check('F: en egen katalog godkänns', ok.status === 0 && /OK:/.test(ok.stdout),
    `${ok.status}\n${ok.stdout}${ok.stderr}`);
  const targetFiles = fs.existsSync(path.join(tmp, 'target')) ? fs.readdirSync(path.join(tmp, 'target')) : [];
  check('E: ingen .part ligger kvar efter en lyckad körning',
    !targetFiles.some((name) => name.includes('.part')), targetFiles.join(','));
  check('E/F: exakt en krypterad fil och ett MANIFEST finns',
    targetFiles.filter((name) => name.endsWith('.gpg')).length === 1 && targetFiles.includes('MANIFEST'),
    targetFiles.join(','));
  const storedFile = targetFiles.find((name) => name.endsWith('.gpg'));
  if (storedFile) {
    const mode = (fs.statSync(path.join(tmp, 'target', storedFile)).mode & 0o777).toString(8);
    check('F: den lagrade filen är 600', mode === '600', mode);
  }
}

// =========================================================== G. DATA_DIR
const binDir = path.join(tmp, 'bin');
fs.mkdirSync(binDir, { recursive: true });
const dockerLog = path.join(tmp, 'docker-env.log');
fs.writeFileSync(path.join(binDir, 'docker'), `#!/usr/bin/env bash
set -u
printf '%s|%s\\n' "\${STUDYREWARD_DATA_DIR:-}" "\${STUDYREWARD_BACKUP_DIR:-}" >>"\${FAKE_DOCKER_LOG:?}"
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

const dataDir = path.join(tmp, 'data');
const backupDir = path.join(tmp, 'backup-target');
fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
fs.writeFileSync(path.join(dataDir, 'studyreward.db'), 'x');
const backupEnv = {
  PATH: `${binDir}:${process.env.PATH}`,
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
};
const runBackup = (extra = {}) => run('bash', [path.join(ROOT, 'deploy/backup.sh')],
  { cwd: tmp, env: { ...backupEnv, ...extra } });

const dirCases = [
  ['relativ DATA_DIR', { DATA_DIR: 'relativ/data' }, /absolut sökväg/],
  ['DATA_DIR /etc', { DATA_DIR: '/etc' }, /systemkatalog/],
  ['DATA_DIR med ..', { DATA_DIR: `${tmp}/x/../etc` }, /\.\./],
  ['relativ COMPOSE_DIR', { COMPOSE_DIR: 'opt/studyreward' }, /absolut sökväg/],
];
for (const [label, extra, pattern] of dirCases) {
  const result = runBackup(extra);
  const out = `${result.stdout}${result.stderr}`;
  check(`G: ${label} avvisas innan backupen startar`,
    result.status !== 0 && pattern.test(out) && !/OK:/.test(result.stdout), `${result.status}\n${out}`);
}
const symlinkData = path.join(tmp, 'data-link');
fs.symlinkSync(dataDir, symlinkData);
check('G: en symlink som DATA_DIR avvisas',
  /symlink/.test(`${runBackup({ DATA_DIR: symlinkData }).stdout}`));

const dbLink = path.join(tmp, 'db-link');
fs.mkdirSync(dbLink, { recursive: true });
fs.symlinkSync(path.join(dataDir, 'studyreward.db'), path.join(dbLink, 'studyreward.db'));
check('G: en symlink till databasfilen avvisas',
  /symlink/.test(`${runBackup({ DATA_DIR: dbLink }).stdout}`));

check('G: en avvikande STUDYREWARD_DATA_DIR avvisas (annars pekar compose fel)',
  /skiljer sig från DATA_DIR/.test(`${runBackup({ STUDYREWARD_DATA_DIR: path.join(tmp, 'annan') }).stdout}`));

// Den här kontrollen är hela poängen med MEDIUM-fyndet: compose måste få
// exakt samma kataloger som skriptet räknar i.
fs.rmSync(dockerLog, { force: true });
const good = runBackup();
check('G: en normal körning avslutas med DELVIS (lokal kopia tillåten)',
  good.status === 3 && /DELVIS/.test(good.stdout), `${good.status}\n${good.stdout}`);
const loggedVars = fs.existsSync(dockerLog) ? fs.readFileSync(dockerLog, 'utf8').trim().split('\n')[0] : '';
check('G: docker compose får DATA_DIR och BACKUP_DIR som miljövariabler',
  loggedVars === `${dataDir}|${backupDir}`, loggedVars);

console.log(`\n${pass} PASS, ${fail} FAIL${notVerified ? `, ${notVerified} NOT VERIFIED` : ''}`);
process.exit(fail === 0 ? 0 : 1);
