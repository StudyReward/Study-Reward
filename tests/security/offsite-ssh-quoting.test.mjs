#!/usr/bin/env node
// H3.6.91 – L-12: inget konfigurationsvärde får bli en del av ett fjärrkommando.
//
// Testet kör deploy/offsite-backup.sh med en falsk `ssh` i PATH. Den falska
// ssh:n loggar exakt den kommandosträng som skulle skickats till fjärrsidan och
// kör den sedan med `sh -c` (dash), så båda shellagren granskas: den lokala
// shellen bygger kommandot, den "fjärrans" tolkar det.
//
// Bevisen:
//   • kommandosträngen är byte-identisk för ofarliga och fientliga katalognamn,
//   • fientliga namn skapas som literala kataloger och körs aldrig som kod,
//   • katalog, filnamn och storlek transporteras på stdin,
//   • avbruten överföring, fel SHA-256 och host key-fel ger aldrig "OK".
//
// Allt sker i en isolerad TMPDIR. Ingen riktig SSH-server, inga riktiga nycklar
// och inga riktiga hemligheter används; GPG-nyckeln är en testfixtur som skapas
// och tas bort med katalogen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OFFSITE = path.join(ROOT, 'deploy', 'offsite-backup.sh');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-offsite-'));
const keepTmp = process.env.KEEP_TMP === '1';
const cleanup = () => { if (!keepTmp) { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* redan borta */ } } };
process.on('exit', cleanup);
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => { cleanup(); process.exit(signal === 'SIGINT' ? 130 : 143); });
}

let pass = 0;
let fail = 0;
const check = (name, ok, detail = '') => {
  if (ok) {
    pass += 1;
    console.log(`PASS ${name}`);
    return;
  }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
};

const shimDir = path.join(tmp, 'bin');
const shim = path.join(shimDir, 'ssh');
const logFile = path.join(tmp, 'ssh.log');
fs.mkdirSync(shimDir, { recursive: true });
fs.writeFileSync(shim, `#!/usr/bin/env bash
set -u
log="\${FAKE_SSH_LOG:?}"
host=""; cmd=""; ddash=0
while [ "$#" -gt 0 ]; do
  case "$1" in
    -o|-i|-p|-l|-F) shift 2 ;;
    --) ddash=1; shift ;;
    -*) printf 'FAKE_SSH: oväntad flagga %s\\n' "$1" >&2; exit 90 ;;
    *) if [ -z "$host" ]; then host="$1"; else cmd="$1"; fi; shift ;;
  esac
done
printf 'ddash=%s host=%s\\ncmd=%s\\n---\\n' "$ddash" "$host" "$cmd" >>"$log"
if [ "\${FAKE_SSH_FAIL:-}" = "hostkey" ]; then
  printf 'Host key verification failed.\\n' >&2
  exit 255
fi
if [ "\${FAKE_SSH_TRUNCATE:-0}" = "1" ]; then
  case "$cmd" in
    *'.part'*)
      IFS= read -r d || exit 255
      IFS= read -r n || exit 255
      IFS= read -r s || exit 255
      head -c 5 >"$d/.$n.part" 2>/dev/null || true
      exit 255
      ;;
  esac
fi
if [ "\${FAKE_SSH_CORRUPT:-0}" = "1" ]; then
  case "$cmd" in
    *'exec cat'*)
      out="$(mktemp)"
      sh -c "$cmd" >"$out" || { rm -f "$out"; exit 1; }
      cat "$out"
      printf 'x'
      rm -f "$out"
      exit 0
      ;;
  esac
fi
exec "\${FAKE_SSH_SHELL:-sh}" -c "$cmd"
`, { mode: 0o755 });

// --------------------------------------------------------------- fixturer
const src = path.join(tmp, 'backups', 'clean-20260101T000000Z');
fs.mkdirSync(src, { recursive: true });
fs.writeFileSync(path.join(src, 'studyreward.db'), 'databas-innehall');
fs.writeFileSync(path.join(src, 'uploads.tar.gz'), 'uppladdningar');
const sums = spawnSync('bash', ['-c', 'sha256sum studyreward.db uploads.tar.gz >SHA256SUMS'], { cwd: src });
check('fixture: SHA256SUMS skapades', sums.status === 0, String(sums.stderr));

const gnupg = path.join(tmp, 'gnupg');
fs.mkdirSync(gnupg, { recursive: true, mode: 0o700 });
const keyGen = spawnSync('gpg', ['--batch', '--passphrase', '', '--quick-generate-key',
  'StudyReward Offsite Test <offsite-ssh@example.invalid>', 'default', 'default', 'never'],
{ env: { ...process.env, GNUPGHOME: gnupg }, encoding: 'utf8', timeout: 60_000 });
const gpgAvailable = keyGen.status === 0;
check('fixture: tillfällig GPG-nyckel skapades (testfixtur)', gpgAvailable, keyGen.stderr?.slice(0, 300));

const keyFile = path.join(tmp, 'id_ed25519');
fs.writeFileSync(keyFile, 'testnyckel-endast-for-test\n', { mode: 0o600 });
fs.chmodSync(keyFile, 0o600);
const knownHosts = path.join(tmp, 'known_hosts');
fs.writeFileSync(knownHosts, 'backup.example.test ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAITEST testfixtur\n', { mode: 0o600 });
fs.chmodSync(knownHosts, 0o600);

const remoteBase = path.join(tmp, 'remote');
fs.mkdirSync(remoteBase, { recursive: true });

const baseEnv = {
  PATH: `${shimDir}:${process.env.PATH}`,
  GNUPGHOME: gnupg,
  OFFSITE_ENCRYPTION: 'gpg',
  GPG_RECIPIENT: 'offsite-ssh@example.invalid',
  OFFSITE_TRANSPORT: 'ssh',
  OFFSITE_SSH_HOST: 'backup@example.test',
  OFFSITE_SSH_KEY_FILE: keyFile,
  OFFSITE_SSH_KNOWN_HOSTS: knownHosts,
  OFFSITE_SSH_DIR: path.join(remoteBase, 'studyreward'),
  FAKE_SSH_LOG: logFile,
};

const resetLog = () => { try { fs.rmSync(logFile, { force: true }); } catch { /* fanns inte */ } };
const commands = () => {
  if (!fs.existsSync(logFile)) return [];
  return fs.readFileSync(logFile, 'utf8').split('\n').filter((line) => line.startsWith('cmd='));
};
const runOffsite = (extra = {}) => {
  resetLog();
  const result = spawnSync('bash', [OFFSITE, src], {
    env: { ...process.env, ...baseEnv, ...extra },
    // cwd = testkatalogen: en eventuell injektion skulle hamna här, aldrig i repot.
    cwd: tmp,
    encoding: 'utf8',
    timeout: 120_000,
  });
  return { status: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
};
const remoteFiles = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);
const walkNames = (dir, hits = []) => {
  for (const name of fs.readdirSync(dir)) {
    hits.push(name);
    const full = path.join(dir, name);
    const stat = fs.lstatSync(full);
    if (stat.isDirectory()) walkNames(full, hits);
  }
  return hits;
};
// Bara exakta filnamn räknas: de fientliga katalognamnen innehåller själva
// strängen "PWNED" som en del av sitt literala namn.
const injections = () => walkNames(tmp).filter((name) => /^PWNED\d*$/.test(name));

fs.mkdirSync(baseEnv.OFFSITE_SSH_DIR, { recursive: true, mode: 0o700 });

// --------------------------------------------------- 1. lyckad överföring
const baseline = runOffsite();
check('ssh: lyckad krypterad överföring ger OK', baseline.status === 0 && /OK: .*överförd/.test(baseline.out), baseline.out);
check('ssh: innehållet lästes tillbaka och verifierades', /tillbakaläst kopia verifierad med SHA-256/.test(baseline.out), baseline.out);
check('ssh: inget "OK" skrivs före verifieringen',
  baseline.out.indexOf('tillbakaläst') < baseline.out.lastIndexOf('OK:'), baseline.out);
const stored = remoteFiles(baseEnv.OFFSITE_SSH_DIR).filter((name) => name.endsWith('.gpg'));
check('ssh: exakt en krypterad fil ligger på fjärrsidan', stored.length === 1, stored.join(','));
check('ssh: inga .part-filer ligger kvar', !remoteFiles(baseEnv.OFFSITE_SSH_DIR).some((name) => name.endsWith('.part')),
  remoteFiles(baseEnv.OFFSITE_SSH_DIR).join(','));
if (stored.length === 1) {
  const storedPath = path.join(baseEnv.OFFSITE_SSH_DIR, stored[0]);
  const mode = (fs.statSync(storedPath).mode & 0o777).toString(8);
  check('ssh: den lagrade filen är 600', mode === '600', mode);
  const head = fs.readFileSync(storedPath).subarray(0, 2);
  check('ssh: den lagrade filen är krypterad (inte gzip-klartext)', !(head[0] === 0x1f && head[1] === 0x8b), head.toString('hex'));
  const logged = /krypterad kopia: \S+ \(([a-f0-9]{64})\)/.exec(baseline.out);
  const storedSum = spawnSync('sha256sum', [storedPath], { encoding: 'utf8' }).stdout.trim().split(/\s+/)[0];
  check('ssh: den lagrade filens SHA-256 är den som rapporterades', Boolean(logged) && logged[1] === storedSum, `${logged?.[1]} vs ${storedSum}`);
  if (gpgAvailable) {
    const plain = path.join(tmp, 'decrypted.tar.gz');
    const dec = spawnSync('gpg', ['--batch', '--yes', '--decrypt', '--output', plain, storedPath],
      { env: { ...process.env, GNUPGHOME: gnupg }, encoding: 'utf8' });
    const listing = dec.status === 0 ? spawnSync('tar', ['-tzf', plain], { encoding: 'utf8' }) : null;
    check('ssh: filen kan dekrypteras och innehåller backupen',
      Boolean(listing) && listing.status === 0 && listing.stdout.includes('clean-20260101T000000Z/studyreward.db'),
      `${dec.stderr} ${listing?.stdout ?? ''}`);
  }
}

const baselineCommands = commands();
check('ssh: kommandona skickas efter "--" och innehåller inga värden',
  baselineCommands.length === 3
    && baselineCommands.every((line) => !line.includes('studyreward'))
    && /ddash=1/.test(fs.readFileSync(logFile, 'utf8')), baselineCommands.join('\n'));

// Samma överföring med bash som "fjärrshell": kommandona är POSIX och får inte
// bero på en specifik shell.
const bashRemote = runOffsite({ OFFSITE_SSH_DIR: path.join(remoteBase, 'bash-remote'), FAKE_SSH_SHELL: 'bash' });
check('ssh: samma resultat med bash som fjärrshell',
  bashRemote.status === 0 && /OK: .*överförd/.test(bashRemote.out), bashRemote.out);
check('ssh: bash som fjärrshell får samma kommandon',
  JSON.stringify(commands()) === JSON.stringify(baselineCommands), commands().join('\n'));

// --------------------------------------- 2. fientliga katalog- och värdnamn
const hostileDirNames = [
  "quote' ; touch PWNED1 ; echo '",
  'double"$(touch PWNED2)"',
  'spaces and  double  spaces',
  'dollar$HOME`touch PWNED3`',
  'semi;colon && touch PWNED4 || true',
  'glob*?[abc]{}',
  'back\\slash #hash ~tilde !bang',
  'trailing space and (parens) ',
];
for (const [index, name] of hostileDirNames.entries()) {
  const dir = path.join(remoteBase, `hostile-${index}`, name);
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  const result = runOffsite({ OFFSITE_SSH_DIR: dir });
  const ok = result.status === 0 && /OK: .*överförd/.test(result.out);
  check(`ssh: katalognamn ${JSON.stringify(name)} behandlas som literal`, ok && fs.existsSync(dir) && fs.statSync(dir).isDirectory(), result.out);
  check(`ssh: katalognamn ${JSON.stringify(name)} ändrar inte kommandosträngen`,
    JSON.stringify(commands()) === JSON.stringify(baselineCommands), commands().join('\n'));
}
check('ssh: inga injicerade kommandon kördes', injections().length === 0, injections().join(','));

// ------------------------------------------------ 3. ogiltiga fjärrvärden
const rejections = [
  ['tom katalog', { OFFSITE_SSH_DIR: '' }, /är tom/],
  ['relativ katalog', { OFFSITE_SSH_DIR: 'relative/path' }, /absolut sökväg/],
  ['rot som katalog', { OFFSITE_SSH_DIR: '/' }, /får inte vara \//],
  ['path traversal', { OFFSITE_SSH_DIR: '/srv/offsite/../../etc' }, /\.\./],
  ['newline i katalogen', { OFFSITE_SSH_DIR: '/srv/offsite/rad\nbrytning' }, /radbrytning/],
  ['kontrolltecken i katalogen', { OFFSITE_SSH_DIR: '/srv/offsite/\u0001x' }, /kontrolltecken/],
  ['värd med flagga', { OFFSITE_SSH_HOST: '-oProxyCommand=touch PWNED5' }, /OFFSITE_SSH_HOST får inte börja med/],
  ['värd med metatecken', { OFFSITE_SSH_HOST: 'backup@example.test;touch PWNED6' }, /OFFSITE_SSH_HOST är ogiltig/],
  ['värd med newline', { OFFSITE_SSH_HOST: 'backup@example.test\ntouch PWNED7' }, /OFFSITE_SSH_HOST är ogiltig/],
  ['tom värd', { OFFSITE_SSH_HOST: '' }, /OFFSITE_SSH_HOST/],
];
for (const [label, extra, pattern] of rejections) {
  const result = runOffsite(extra);
  check(`ssh: ${label} avvisas`,
    result.status !== 0 && pattern.test(result.out) && !/OK:/.test(result.out), result.out);
  check(`ssh: ${label} skickar ingenting`, commands().length === 0, commands().join('\n'));
}
check('ssh: ogiltiga värden gav inga injicerade filer', injections().length === 0, injections().join(','));

// --------------------------------------------------- 4. nycklar och transport
const noKey = runOffsite({ OFFSITE_SSH_KEY_FILE: path.join(tmp, 'finns-inte') });
check('ssh: saknad nyckel avvisas utan att skicka något',
  noKey.status !== 0 && /OFFSITE_SSH_KEY_FILE saknas/.test(noKey.out) && commands().length === 0, noKey.out);

const looseKey = path.join(tmp, 'loose-key');
fs.writeFileSync(looseKey, 'x', { mode: 0o644 });
fs.chmodSync(looseKey, 0o644);
const loose = runOffsite({ OFFSITE_SSH_KEY_FILE: looseKey });
check('ssh: nyckel med för vida rättigheter avvisas',
  loose.status !== 0 && /för vida rättigheter/.test(loose.out), loose.out);

const noKnownHosts = runOffsite({ OFFSITE_SSH_KNOWN_HOSTS: path.join(tmp, 'saknas-kh') });
check('ssh: saknad known_hosts avvisas (ingen accept-new)',
  noKnownHosts.status !== 0 && /OFFSITE_SSH_KNOWN_HOSTS saknas/.test(noKnownHosts.out), noKnownHosts.out);

// ------------------------------------------------------ 5. fel under vägen
const hostkey = runOffsite({ FAKE_SSH_FAIL: 'hostkey' });
check('ssh: host key-avvikelse ger fel och inget OK',
  hostkey.status !== 0 && /Host key verification failed/.test(hostkey.out) && !/OK:/.test(hostkey.out), hostkey.out);

const corruptDir = path.join(remoteBase, 'corrupt-readback');
fs.mkdirSync(corruptDir, { recursive: true, mode: 0o700 });
const corrupt = runOffsite({ OFFSITE_SSH_DIR: corruptDir, FAKE_SSH_CORRUPT: '1' });
check('ssh: fel SHA-256 vid återläsning ger fel och inget OK',
  corrupt.status !== 0 && /matchar inte/.test(corrupt.out) && !/OK:/.test(corrupt.out), corrupt.out);
// H3.6.95: en kopia som inte gick att läsa tillbaka får inte ligga kvar med
// det färdiga namnet. Den här körningen skapade den och tar bort den.
check('ssh: den felaktiga kopian togs bort efter fel SHA-256',
  !remoteFiles(corruptDir).some((name) => name.endsWith('.gpg')),
  remoteFiles(corruptDir).join(','));
check('ssh: den felaktiga kopian togs bort med ett fast textkommando',
  commands().some((line) => line.includes('rm -f -- "$d/$n"')), commands().join('\n'));

const truncDir = path.join(remoteBase, 'truncated');
fs.mkdirSync(truncDir, { recursive: true, mode: 0o700 });
const truncated = runOffsite({ OFFSITE_SSH_DIR: truncDir, FAKE_SSH_TRUNCATE: '1' });
check('ssh: avbruten överföring ger fel och inget OK',
  truncated.status !== 0 && !/OK:/.test(truncated.out), truncated.out);
check('ssh: avbruten överföring lämnar ingen fil med färdigt namn',
  !remoteFiles(truncDir).some((name) => name.endsWith('.gpg')),
  remoteFiles(truncDir).join(','));

// ------------------------------------------------ 5b. S-11: källan är en backup
const runOffsiteDir = (dir, extra = {}) => {
  resetLog();
  const result = spawnSync('bash', [OFFSITE, dir], {
    env: { ...process.env, ...baseEnv, ...extra },
    cwd: tmp,
    encoding: 'utf8',
    timeout: 120_000,
  });
  return { status: result.status, out: `${result.stdout || ''}${result.stderr || ''}` };
};
const makeBackup = (name, mutate = (dir) => dir) => {
  const dir = path.join(tmp, 'backups', name);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'studyreward.db'), 'db');
  fs.writeFileSync(path.join(dir, 'uploads.tar.gz'), 'uploads');
  spawnSync('bash', ['-c', 'sha256sum studyreward.db uploads.tar.gz >SHA256SUMS'], { cwd: dir });
  mutate(dir);
  return dir;
};
const storedIn = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => name.endsWith('.gpg') || name.endsWith('.age')) : []);

fs.writeFileSync(path.join(tmp, 'outside-secret'), 'hemlig');
const withSymlink = makeBackup('clean-20260201T000000Z', (dir) => {
  fs.symlinkSync(path.join(tmp, 'outside-secret'), path.join(dir, 'extra.txt'));
});
const symlinkInTree = runOffsiteDir(withSymlink);
check('S-11: en symlink i källan avvisas',
  symlinkInTree.status !== 0 && /symlink/.test(symlinkInTree.out) && !/OK:/.test(symlinkInTree.out), symlinkInTree.out);
check('S-11: en symlink i källan skickar ingenting', commands().length === 0, commands().join('\n'));

const srcLink = path.join(tmp, 'backups', 'clean-20260202T000000Z');
fs.symlinkSync(withSymlink, srcLink);
const symlinkSrc = runOffsiteDir(srcLink);
check('S-11: en källkatalog som är en symlink avvisas',
  symlinkSrc.status !== 0 && /symlink/.test(symlinkSrc.out) && !/OK:/.test(symlinkSrc.out), symlinkSrc.out);

const withParentLink = makeBackup('clean-20260203T000000Z');
const linkedParent = path.join(tmp, 'backups-link');
fs.symlinkSync(path.join(tmp, 'backups'), linkedParent);
const parentLink = runOffsiteDir(path.join(linkedParent, path.basename(withParentLink)));
check('S-11: en symlink i sökvägen avvisas',
  parentLink.status !== 0 && /symlink/.test(parentLink.out) && !/OK:/.test(parentLink.out), parentLink.out);

const traversal = makeBackup('clean-20260204T000000Z', (dir) => {
  fs.writeFileSync(path.join(dir, 'SHA256SUMS'),
    `${'a'.repeat(64)}  ../studyreward.db\n`);
});
const traversalResult = runOffsiteDir(traversal);
check('S-11: ett manifest som pekar på ../ avvisas',
  traversalResult.status !== 0 && /pekar utanför/.test(traversalResult.out) && !/OK:/.test(traversalResult.out),
  traversalResult.out);

const fifoDir = makeBackup('clean-20260205T000000Z');
const fifo = path.join(fifoDir, 'socket-fifo');
const fifoMade = spawnSync('mkfifo', [fifo]).status === 0;
if (fifoMade) {
  const fifoResult = runOffsiteDir(fifoDir);
  check('S-11: en FIFO i källan avvisas',
    fifoResult.status !== 0 && /vanlig fil eller katalog/.test(fifoResult.out) && !/OK:/.test(fifoResult.out),
    fifoResult.out);
} else {
  check('S-11: en FIFO i källan avvisas (mkfifo saknas – kontrollen är statisk)',
    fs.readFileSync(OFFSITE, 'utf8').includes('inte en vanlig fil eller katalog'));
}

const rootMismatch = makeBackup('clean-20260206T000000Z');
const rootResult = runOffsiteDir(rootMismatch, { OFFSITE_BACKUP_ROOT: path.join(tmp, 'annan-rot') });
check('S-11: en källa utanför OFFSITE_BACKUP_ROOT avvisas',
  rootResult.status !== 0 && /OFFSITE_BACKUP_ROOT/.test(rootResult.out) && !/OK:/.test(rootResult.out),
  rootResult.out);

const dotName = makeBackup('.dold-backup');
const dotResult = runOffsiteDir(dotName);
check('S-11: ett katalognamn som börjar med punkt avvisas',
  dotResult.status !== 0 && !/OK:/.test(dotResult.out), dotResult.out);

// Ändras en fil efter den första kontrollen ska den andra kontrollen fånga det.
const mutationDir = makeBackup('clean-20260207T000000Z');
const shaShimDir = path.join(tmp, 'sha-bin');
const shaCount = path.join(tmp, 'sha-count');
fs.mkdirSync(shaShimDir, { recursive: true });
fs.writeFileSync(path.join(shaShimDir, 'sha256sum'), `#!/usr/bin/env bash
set -u
n=0
[ -f "$FAKE_SHA_COUNT" ] && n="$(cat "$FAKE_SHA_COUNT")"
n=$((n + 1))
printf '%s' "$n" >"$FAKE_SHA_COUNT"
/usr/bin/sha256sum "$@"
rc=$?
if [ "$n" = "1" ] && [ "$rc" = "0" ] && [ -n "\${FAKE_SHA_MUTATE:-}" ]; then
  printf 'tamper' >>"$FAKE_SHA_MUTATE"
fi
exit "$rc"
`, { mode: 0o755 });
const mutation = runOffsiteDir(mutationDir, {
  PATH: `${shaShimDir}:${process.env.PATH}`,
  FAKE_SHA_COUNT: shaCount,
  FAKE_SHA_MUTATE: path.join(mutationDir, 'studyreward.db'),
});
check('S-11: en källfil som ändras under körningen fångas',
  mutation.status !== 0 && /ändrades under packningen/.test(mutation.out) && !/OK:/.test(mutation.out),
  mutation.out);
check('S-11: en ändrad källa skickar ingenting', commands().length === 0, commands().join('\n'));
check('S-11: målet innehåller ingen kopia efter avbrott',
  !storedIn(baseEnv.OFFSITE_SSH_DIR).some((name) => name.includes('20260207')), storedIn(baseEnv.OFFSITE_SSH_DIR).join(','));

// ------------------------------------------------------- 6. statiska bevis
const source = fs.readFileSync(OFFSITE, 'utf8');
const code = source.split('\n').filter((line) => !line.trim().startsWith('#')).join('\n');
check('offsite: inget eval i koden', !/\beval\b/.test(code));
check('offsite: inget rsync (fjärrsidan bygger egen shellsträng)', !/\brsync\b/.test(code));
check('offsite: ingen printf %q som enda skydd', !/printf\s+%q/.test(code));
check('offsite: katalogen skickas på stdin till fasta kommandon',
  (code.match(/IFS= read -r d/g) || []).length === 4
    && code.includes("'set -eu; IFS= read -r d; mkdir -p -- \"$d\"; chmod 700 -- \"$d\"'")
    && code.includes("'set -eu; IFS= read -r d; IFS= read -r n; exec cat -- \"$d/$n\"'")
    && !/\$OFFSITE_SSH_DIR[^"]*\| *"?\$\{SSH_BASE/.test(code), code.slice(0, 400));
check('offsite: källan kontrolleras för symlink och manifest',
  code.includes('verify_source_tree') && code.includes('verify_manifest')
    && code.includes('OFFSITE_BACKUP_ROOT'));
check('offsite: storleken kontrolleras före namnbytet',
  code.includes('wc -c < "$p"') && code.includes('mv -- "$p" "$d/$n"')
    && code.includes('p="$d/.$n.part.$$"'));
check('offsite: delnamnet är per process och städas av en funktion (ingen eval)',
  code.includes('cleanup_part() { rm -f -- "$p"; }; trap cleanup_part EXIT HUP INT TERM')
    && code.includes('-mmin +60')
    && !/trap\s+"rm -f/.test(code));
check('offsite: den lagrade filen får 600',
  code.includes('chmod 600 -- "$d/$n"'));
check('offsite: hostnyckeln är fortfarande pinnad',
  code.includes('StrictHostKeyChecking=yes') && !code.includes('accept-new'));
check('offsite: webhook-adressen kan inte bli en curl-flagga',
  code.includes('send_alert "$ALERT_WEBHOOK_URL"')
    && fs.readFileSync(path.join(ROOT, 'deploy', 'lib', 'alert-json.sh'), 'utf8').includes('--url "$url"'));

console.log(`\n${pass} PASS, ${fail} FAIL${keepTmp ? ` (temp behållen: ${tmp})` : ''}`);
if (keepTmp) console.log(`Testernas katalog: ${tmp}`);
process.exit(fail === 0 ? 0 : 1);
