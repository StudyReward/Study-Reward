#!/usr/bin/env node
// H3.6.89 – hosting-konfigurationens säkerhet, prövad på riktigt.
//
// Testet täcker fyra lager:
//   1. statiska oföränderligheter i de versionerade filerna (compose, Caddy,
//      host-setup, backup, offsite, systemd, env-mall, Dockerfile);
//   2. backup.sh:s beteende med en attrapp för `docker`: KEEP-gränser,
//      retention som aldrig rör den nyaste, lås, offsite-krav;
//   3. offsite-backup.sh:s felscenarier (saknad mottagare, trasig kopia,
//      transportfel) och en riktig lyckad överföring med lokal transport;
//   4. hela kedjan backup → checksumma → verify → restore → health → login
//      mot en isolerad tillfällig databas.
//
// Allt körs under TMPDIR. Produktionsdata, riktiga konton och riktiga
// hemligheter rörs aldrig. Den GPG-nyckel som används i offsite-testet skapas
// i en tillfällig GNUPGHOME och tas bort med katalogen – den är en testfixtur,
// inte en hemlighet.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { startServer, check, summary, freePort, ROOT } from '../support/server-harness.mjs';

const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-hosting-'));

let notVerified = 0;
const note = (name, reason) => {
  notVerified += 1;
  console.log(`NOT VERIFIED ${name} – ${reason}`);
};

const run = (command, args, options = {}) => spawnSync(command, args, {
  cwd: options.cwd ?? ROOT,
  env: { ...process.env, ...(options.env ?? {}) },
  encoding: 'utf8',
  timeout: options.timeout ?? 60_000,
});

try {
  // ======================================================= 1. statiska regler
  const compose = read('docker-compose.yml');
  const caddy = read('deploy/Caddyfile');
  const hostSetup = read('deploy/host-setup.sh');
  const backupSh = read('deploy/backup.sh');
  const offsiteSh = read('deploy/offsite-backup.sh');
  const service = read('deploy/studyreward-backup.service');
  const envTemplate = read('deploy/env.production.example');
  const dockerfile = read('Dockerfile');
  const setupDoc = read('docs/hosting-setup.md');

  // --- compose: isolering och dolda standardvärden
  check('compose: appen publiceras bara på loopback',
    compose.includes('"127.0.0.1:8080:8080"') && !/^\s*-\s*"8080:8080"\s*$/m.test(compose));
  // H3.6.98: varje tjänst prövas för sig. Ett antal "två" skulle bli fel så
  // snart en tredje tjänst (restore) lades till, och en ny tjänst utan skydd
  // skulle då inte upptäckas.
  /** @param {string} name */
  const composeService = (name) => {
    const lines = compose.split('\n');
    const start = lines.findIndex((line) => new RegExp(`^  ${name}:\\s*$`).test(line));
    if (start === -1) return '';
    const rest = [];
    for (const line of lines.slice(start + 1)) {
      if (/^  [a-z][a-z0-9-]*:\s*$/.test(line)) break;
      if (/^\S/.test(line)) break;
      rest.push(line);
    }
    return rest.join('\n');
  };
  const hardenedServices = ['app', 'backup', 'restore'];
  check('compose: read_only på alla tjänster',
    hardenedServices.every((name) => /read_only:\s*true/.test(composeService(name))),
    hardenedServices.filter((name) => !/read_only:\s*true/.test(composeService(name))).join(','));
  check('compose: cap_drop ALL på alla tjänster',
    hardenedServices.every((name) => /cap_drop:\s*\n\s*-\s*ALL/.test(composeService(name))),
    hardenedServices.filter((name) => !/cap_drop:\s*\n\s*-\s*ALL/.test(composeService(name))).join(','));
  check('compose: no-new-privileges på alla tjänster',
    hardenedServices.every((name) => /no-new-privileges:true/.test(composeService(name))),
    hardenedServices.filter((name) => !/no-new-privileges:true/.test(composeService(name))).join(','));
  check('compose: env-filen ligger utanför repo och läses som env_file',
    compose.includes('env_file:') && compose.includes('/etc/studyreward/env'));
  check('compose: inga hemligheter i filen',
    !/sk_live|sk_test|whsec_|re_[A-Za-z0-9]{8}|password\s*=|secret\s*=/i.test(compose));
  check('compose: grace 30 s, nofile 8192 och loggtak',
    compose.includes('stop_grace_period: 30s') && compose.includes('soft: 8192')
      && compose.includes('max-size: "10m"') && compose.includes('max-file: "5"'));
  check('compose: backupjobbet kräver explicit profil',
    compose.includes('profiles: ["ops"]'));
  check('compose: data och backuper kan ligga på olika diskar',
    compose.includes('STUDYREWARD_DATA_DIR') && compose.includes('STUDYREWARD_BACKUP_DIR'));

  // --- Caddy: exakt ett HSTS-fält, defer, ingen publik bindning
  const activeCaddyLines = caddy.split('\n').filter((line) => !line.trim().startsWith('#'));
  const stsLines = activeCaddyLines.filter((line) => /^\s*Strict-Transport-Security\s+"/.test(line));
  check('Caddyfile: exakt en aktiv HSTS-rad', stsLines.length === 1, `fick ${stsLines.length}`);
  check('Caddyfile: header-blocket är defer:at (skriver över appens rubriker)',
    /\n[ \t]*header[ \t]*\{[\s\S]*?\n[ \t]*defer\n/.test(caddy));
  check('Caddyfile: proxar bara loopback och stänger admin-API:t',
    caddy.includes('reverse_proxy 127.0.0.1:8080') && caddy.includes('admin off'));
  check('Caddyfile: ingen 0.0.0.0-bindning och ingen egen X-Forwarded-For',
    !caddy.includes('0.0.0.0') && !activeCaddyLines.some((line) => /^\s*header_up\s+X-Forwarded-For/.test(line)));
  check('Caddyfile: ACME_EMAIL är dokumenterat obligatorisk',
    caddy.includes('{$ACME_EMAIL}') && /ACME_EMAIL/.test(caddy) && /obligatoriska/i.test(caddy));
  check('Caddyfile: kort omstartsfönster täcks av retry',
    caddy.includes('lb_try_duration') && caddy.includes('lb_try_interval'));

  // --- host-setup: officiellt Docker-repo, port, opt-in SSH, reboot
  check('host-setup: Docker installeras från signed-by-repo',
    hostSetup.includes('download.docker.com') && hostSetup.includes('signed-by')
      && hostSetup.includes('docker-compose-plugin'));
  check('host-setup: installerar inte Debians docker.io/compose v1',
    !/apt-get install[^\n]*docker\.io/.test(hostSetup));
  check('host-setup: verifierar docker compose och daemonen',
    hostSetup.includes('docker compose version') && hostSetup.includes('docker info'));
  check('host-setup: brandväggen använder SSH_PORT',
    hostSetup.includes('ufw limit "$SSH_PORT/tcp"'));
  check('host-setup: SSH-härdning är opt-in',
    hostSetup.includes('--harden-ssh') && hostSetup.includes('if [ "$HARDEN_SSH" != "1" ]'));
  check('host-setup: automatisk omstart är avstängd',
    hostSetup.includes('Unattended-Upgrade::Automatic-Reboot "false"')
      && hostSetup.includes('studyreward-reboot-check'));
  check('host-setup: journalen har ett tak',
    hostSetup.includes('SystemMaxUse=500M'));
  check('host-setup: Caddy valideras innan den aktiveras',
    hostSetup.indexOf('caddy validate') < hostSetup.indexOf('systemctl enable --now caddy'));

  // --- backup.sh: lås, KEEP, disk, städning
  check('backup.sh: tar ett icke-blockerande lås',
    backupSh.includes('flock --nonblock'));
  check('backup.sh: läser samma backup.env som systemd',
    backupSh.includes('BACKUP_ENV_FILE') && backupSh.includes('. "$BACKUP_ENV_FILE"'));
  check('backup.sh: avvisar KEEP under 1',
    backupSh.includes('KEEP=$KEEP är mindre än 1') && backupSh.includes('[ "$KEEP" -lt 1 ]'));
  check('backup.sh: kontrollerar diskutrymme före och efter',
    backupSh.includes('require_disk_room "$DATA_DIR"')
      && backupSh.includes('require_disk_room "$BACKUP_DIR"')
      && backupSh.includes('final_pct'));
  check('backup.sh: städar containern vid timeout',
    backupSh.includes('--kill-after=30') && backupSh.includes('rm --stop --force backup'));
  check('backup.sh: vägrar radera den nyaste backupen',
    backupSh.includes('VÄGRAR ta bort den nyaste backupen'));
  check('backup.sh: offsite får inte hoppas över tyst',
    backupSh.includes('OFFSITE_ALLOW_LOCAL_ONLY') && backupSh.includes('DELVIS'));

  // --- offsite: pinnade hostnycklar och innehållsverifiering
  // Kommentarerna nämner accept-new som det beteende som tagits bort; bara
  // den aktiva koden får kontrolleras.
  const offsiteCode = offsiteSh.split('\n').filter((line) => !line.trim().startsWith('#')).join('\n');
  check('offsite: hostnyckeln är pinnad (ingen accept-new i koden)',
    offsiteCode.includes('StrictHostKeyChecking=yes') && !offsiteCode.includes('accept-new'));
  check('offsite: använder explicita nyckelsökvägar, inte $HOME',
    offsiteSh.includes('/etc/studyreward/ssh/id_ed25519')
      && offsiteSh.includes('/etc/studyreward/ssh/known_hosts')
      && offsiteSh.includes('IdentitiesOnly=yes'));
  check('offsite: kontrollerar nyckelfilernas rättigheter',
    offsiteSh.includes('require_private_file'));
  check('offsite: verifierar innehållet som lästes tillbaka',
    offsiteSh.includes('verify_pulled') && offsiteSh.includes('rclone cat'));
  check('offsite: GNUPGHOME ligger utanför $HOME',
    offsiteSh.includes('/var/lib/studyreward-offsite/gnupg'));

  // --- systemd
  check('service: väntar på nätet och behåller ProtectHome',
    service.includes('network-online.target') && service.includes('ProtectHome=true'));
  check('service: hemligheter pekas ut utanför $HOME',
    service.includes('GNUPGHOME=/var/lib/studyreward-offsite/gnupg')
      && service.includes('StateDirectory=studyreward-offsite')
      && service.includes('ReadOnlyPaths=/etc/studyreward'));

  // --- env-mall och image
  const activeEnvLines = envTemplate.split('\n').filter((line) => line && !line.trim().startsWith('#'));
  check('env-mall: inga aktiva platshållare',
    !activeEnvLines.some((line) => /replace_me|placeholder/i.test(line)));
  check('env-mall: obligatoriska värden är avkommenterade',
    !activeEnvLines.some((line) => /^APP_ORIGIN=|^RESEND_API_KEY=|^MAIL_FROM=/.test(line)));
  check('Dockerfile: kör som icke-root och har en pinnad basimage (digest)',
    /^USER node$/m.test(dockerfile)
      && /^ARG NODE_BASE=node:24-bookworm-slim@sha256:[0-9a-f]{64}$/m.test(dockerfile));
  check('Dockerfile: innehåller inga hemligheter',
    !/replace_me|sk_live|whsec_/i.test(dockerfile));

  // --- dokumentation (L-01 och H-03)
  check('dokumentation: inget läckt användarnamn i stat-exemplet',
    !/fbb/.test(setupDoc) && setupDoc.includes("stat -c '%u %g %a'"));
  check('dokumentation: återställning sker i containern',
    setupDoc.includes('docker compose --profile ops run --rm --no-deps backup')
      && setupDoc.includes('--allow-root'));

  // --- H3.6.94: dokumentationen ska visa den containerbaserade driften
  const monitoringDoc = read('docs/monitoring.md');
  const edgeDoc = read('docs/edge-rate-limiting.md');
  check('monitoring: health-proben använder driftsporten 8080',
    monitoringDoc.includes('127.0.0.1:8080/api/health'),
    'porten måste stämma med docker-compose och Caddyfile (inte kodens standard 3000)');
  check('monitoring: appens logg läses med docker logs, inte en systemd-unit',
    monitoringDoc.includes('docker logs --since 5m studyreward-app')
      && !/journalctl -u studyreward /m.test(monitoringDoc),
    'det finns ingen studyreward.service; appen körs i compose');
  check('edge: Cloudflare framför Caddy kräver trusted_proxies (inte bara fler hopp)',
    /trusted_proxies/.test(edgeDoc)
      && !/med en enda Cloudflare-proxy framför appen är/.test(edgeDoc));

  // ================================== 2. backup.sh: KEEP, retention, offsite
  const shimDir = path.join(tmpRoot, 'bin');
  const fakeBackupDir = path.join(tmpRoot, 'backups');
  fs.mkdirSync(shimDir, { recursive: true });
  // H3.6.97: backup.sh kräver nu att BACKUP_DIR är privat (0700).
  fs.mkdirSync(fakeBackupDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(fakeBackupDir, 0o700);
  fs.writeFileSync(path.join(shimDir, 'docker'), `#!/usr/bin/env bash
set -u
[ "\${1:-}" = "compose" ] && shift
case " $* " in
  *" --verify "*) exit 0 ;;
  *" scripts/backup.mjs "*)
    ts="$(date -u +%Y%m%dT%H%M%S%NZ)"
    d="$FAKE_BACKUP_DIR/clean-$ts"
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

  const backupDataDir = path.join(tmpRoot, 'backup-data');
  fs.mkdirSync(backupDataDir, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(backupDataDir, 'studyreward.db'), 'x');

  const backupEnv = {
    PATH: `${shimDir}:${process.env.PATH}`,
    BACKUP_ENV_FILE: path.join(tmpRoot, 'no-such-backup.env'),
    COMPOSE_DIR: ROOT,
    DATA_DIR: backupDataDir,
    BACKUP_DIR: fakeBackupDir,
    LOCK_FILE: path.join(fakeBackupDir, '.hosting-test.lock'),
    FAKE_BACKUP_DIR: fakeBackupDir,
    ALERT_WEBHOOK_URL: '',
    OFFSITE_ALLOW_LOCAL_ONLY: '0',
  };
  const runBackup = (extra = {}) => run('bash', ['deploy/backup.sh'], { env: { ...backupEnv, ...extra } });

  const makeOld = (name) => {
    fs.mkdirSync(path.join(fakeBackupDir, name), { recursive: true });
    return path.join(fakeBackupDir, name);
  };
  const cleanDirs = () => fs.readdirSync(fakeBackupDir).filter((name) => name.startsWith('clean-')).sort();

  // KEEP=0 / -1 / skräp: avbryt innan något raderas.
  for (const bad of ['0', '-1', 'abc']) {
    const olds = [makeOld('clean-20260101T000000Z'), makeOld('clean-20260102T000000Z')];
    const before = cleanDirs().length;
    const result = runBackup({ KEEP: bad, OFFSITE_ALLOW_LOCAL_ONLY: '1' });
    check(`backup.sh: KEEP=${bad} avbryter med felkod`,
      result.status !== 0 && /KEEP/.test(`${result.stdout}${result.stderr}`),
      `status=${result.status}`);
    check(`backup.sh: KEEP=${bad} raderar ingenting`,
      cleanDirs().length === before && olds.every((dir) => fs.existsSync(dir)));
    check(`backup.sh: KEEP=${bad} skriver inget OK`, !/OK:/.test(result.stdout));
    for (const dir of olds) fs.rmSync(dir, { recursive: true, force: true });
  }

  // KEEP=2: behåll de två nyaste, rör aldrig den nya.
  makeOld('clean-20260101T000000Z');
  makeOld('clean-20260102T000000Z');
  makeOld('clean-20260103T000000Z');
  const keepResult = runBackup({ KEEP: '2', OFFSITE_ENABLED: '0', OFFSITE_ALLOW_LOCAL_ONLY: '1' });
  const kept = cleanDirs();
  check('backup.sh: KEEP=2 avslutar med DELVIS (exit 3) och utan OK',
    keepResult.status === 3 && /DELVIS/.test(keepResult.stdout) && !/OK:/.test(keepResult.stdout),
    `status=${keepResult.status}\n${keepResult.stdout}`);
  check('backup.sh: retention behåller exakt två backuper', kept.length === 2, kept.join(', '));
  check('backup.sh: den nyaste backupen finns kvar efter retention',
    kept[kept.length - 1] !== 'clean-20260104T000000Z' && fs.existsSync(path.join(fakeBackupDir, kept[kept.length - 1], 'SHA256SUMS')));
  check('backup.sh: äldsta och näst äldsta är borttagna',
    !fs.existsSync(path.join(fakeBackupDir, 'clean-20260101T000000Z'))
      && !fs.existsSync(path.join(fakeBackupDir, 'clean-20260102T000000Z'))
      && fs.existsSync(path.join(fakeBackupDir, 'clean-20260103T000000Z')));

  // Offsite får inte hoppas över tyst.
  const noOffsite = runBackup({ KEEP: '2', OFFSITE_ENABLED: '0' });
  check('backup.sh: OFFSITE_ENABLED=0 utan undantag ger fel, inte OK',
    noOffsite.status !== 0 && /OFFSITE_ENABLED=0/.test(noOffsite.stdout) && !/OK:/.test(noOffsite.stdout),
    `status=${noOffsite.status}`);

  // ============================= 3. offsite-backup.sh: fel och lyckad överföring
  const offsiteDir = path.join(tmpRoot, 'offsite-src');
  fs.mkdirSync(offsiteDir, { recursive: true });
  const srcFile = path.join(offsiteDir, 'studyreward.db');
  fs.writeFileSync(srcFile, 'innehåll');
  fs.writeFileSync(path.join(offsiteDir, 'uploads.tar.gz'), 'arkiv');
  spawnSync('bash', ['-c', 'sha256sum studyreward.db uploads.tar.gz >SHA256SUMS'], { cwd: offsiteDir });
  const target = path.join(tmpRoot, 'offsite-target');

  const gnupg = path.join(tmpRoot, 'gnupg');
  fs.mkdirSync(gnupg, { recursive: true, mode: 0o700 });
  const gpgEnv = { ...process.env, GNUPGHOME: gnupg };
  const keyGen = spawnSync('gpg', ['--batch', '--passphrase', '', '--quick-generate-key',
    'StudyReward Test <offsite-test@example.invalid>', 'default', 'default', 'never'],
  { env: gpgEnv, encoding: 'utf8', timeout: 60_000 });
  const gpgAvailable = keyGen.status === 0;
  if (!gpgAvailable) note('offsite med gpg', `gpg kunde inte skapa en testnyckel: ${keyGen.stderr?.slice(0, 200)}`);

  const runOffsite = (extra = {}) => run('bash', ['deploy/offsite-backup.sh', offsiteDir], {
    env: {
      ...process.env,
      GNUPGHOME: gnupg,
      OFFSITE_ENCRYPTION: 'gpg',
      OFFSITE_TRANSPORT: 'local',
      OFFSITE_LOCAL_DIR: target,
      ...extra,
    },
  });

  const noRecipient = runOffsite({ GPG_RECIPIENT: '' });
  check('offsite: utan mottagare skickas ingen klartext (fail-closed)',
    noRecipient.status !== 0 && /GPG_RECIPIENT saknas/.test(noRecipient.stdout));

  const corruptDir = path.join(tmpRoot, 'offsite-corrupt');
  fs.mkdirSync(corruptDir, { recursive: true });
  fs.writeFileSync(path.join(corruptDir, 'studyreward.db'), 'original');
  fs.writeFileSync(path.join(corruptDir, 'uploads.tar.gz'), 'arkiv');
  spawnSync('bash', ['-c', 'sha256sum studyreward.db uploads.tar.gz >SHA256SUMS'], { cwd: corruptDir });
  fs.writeFileSync(path.join(corruptDir, 'studyreward.db'), 'ändrad');
  const corrupt = run('bash', ['deploy/offsite-backup.sh', corruptDir], {
    env: { ...process.env, GNUPGHOME: gnupg, OFFSITE_ENCRYPTION: 'gpg', OFFSITE_TRANSPORT: 'local', OFFSITE_LOCAL_DIR: target, GPG_RECIPIENT: 'offsite-test@example.invalid' },
  });
  check('offsite: en kopia som inte matchar sin checksumma skickas inte',
    corrupt.status !== 0 && /checksumman stämmer inte/.test(corrupt.stdout));

  if (gpgAvailable) {
    const brokenTransport = runOffsite({
      GPG_RECIPIENT: 'offsite-test@example.invalid',
      OFFSITE_LOCAL_DIR: '/proc/studyreward-offsite-test',
    });
    check('offsite: transportfel ger felkod och ingen OK-rad',
      brokenTransport.status !== 0 && !/OK:/.test(brokenTransport.stdout),
      `status=${brokenTransport.status}`);

    const ok = runOffsite({ GPG_RECIPIENT: 'offsite-test@example.invalid' });
    check('offsite: lyckad överföring verifieras och rapporteras som OK',
      ok.status === 0 && /OK:/.test(ok.stdout) && /innehållsverifierad/.test(ok.stdout),
      `status=${ok.status}\n${ok.stdout}${ok.stderr}`);
    const stored = fs.existsSync(target) ? fs.readdirSync(target).filter((name) => name.endsWith('.gpg')) : [];
    check('offsite: den lagrade filen är krypterad och finns på målet', stored.length === 1);
    if (stored.length === 1) {
      const manifest = fs.readFileSync(path.join(target, 'MANIFEST'), 'utf8');
      const digest = spawnSync('sha256sum', ['-b', path.join(target, stored[0])], { encoding: 'utf8' }).stdout.slice(0, 64);
      check('offsite: manifestets summa motsvarar den lagrade filen', manifest.includes(digest));
    }
  }

  // ================================================ 4. M-09: platshållare
  const placeholderEnv = (extra) => ({
    ...process.env,
    NODE_ENV: 'production',
    DATA_DIR: fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ph-')),
    APP_ORIGIN: 'https://studyreward.se',
    COOKIE_SECURE: '1',
    REQUIRE_EMAIL_VERIFICATION: '1',
    RATE_LIMIT_STORE: 'sqlite',
    RESEND_API_KEY: 're_riktig_nyckel_123',
    MAIL_FROM: 'StudyReward <no-reply@studyreward.se>',
    ...extra,
  });

  const placeholder = spawnSync(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env: placeholderEnv({ RESEND_API_KEY: 'replace_me_resend_api_key' }), encoding: 'utf8', timeout: 20_000,
  });
  check('M-09: replace_me-nyckel stoppar produktionsstarten',
    placeholder.status === 1 && /RESEND_API_KEY/.test(placeholder.stderr) && /platshållare/.test(placeholder.stderr),
    `${placeholder.status}: ${placeholder.stderr}`);

  const fakeOrigin = spawnSync(process.execPath, ['server/index.mjs'], {
    cwd: ROOT, env: placeholderEnv({ APP_ORIGIN: 'https://app.example.com' }), encoding: 'utf8', timeout: 20_000,
  });
  check('M-09: mallens app.example.com stoppar produktionsstarten',
    fakeOrigin.status === 1 && /APP_ORIGIN/.test(fakeOrigin.stderr),
    `${fakeOrigin.status}: ${fakeOrigin.stderr}`);

  // ================== 5. hela kedjan: backup → verify → restore → health → login
  const chainData = path.join(tmpRoot, 'chain-data');
  const PASSWORD = 'Lösenord12345';
  const first = await startServer({ label: 'chain', dataDir: chainData, cleanup: false, env: { RATE_LIMIT_DISABLED: '1' } });
  const registered = await first.register({ email: 'kedja@example.test', password: PASSWORD });
  check('kedja: kontot skapas i den isolerade databasen', registered.result.status === 201, registered.result.text);
  const firstLogin = await first.client().post('/api/auth/login', { email: 'kedja@example.test', password: PASSWORD });
  check('kedja: inloggning fungerar före backupen', firstLogin.status === 200, firstLogin.text);
  await first.stop();

  const backupRun = run(process.execPath, ['scripts/backup.mjs', '--data-dir', chainData, '--keep', '2']);
  const backupDir = /Backup: (.+)/.exec(backupRun.stdout)?.[1]?.trim();
  check('kedja: backupen skapas', backupRun.status === 0 && Boolean(backupDir), backupRun.stdout + backupRun.stderr);
  check('kedja: backupens checksumma verifieras', Boolean(backupDir) && (() => {
    const sums = run('sha256sum', ['--check', '--strict', '--status', 'SHA256SUMS'], { cwd: backupDir });
    return sums.status === 0;
  })());
  const verifyRun = backupDir ? run(process.execPath, ['scripts/backup.mjs', '--verify', backupDir]) : null;
  check('kedja: --verify godkänner backupen',
    Boolean(verifyRun) && verifyRun.status === 0 && /PASS/.test(verifyRun.stdout), verifyRun?.stdout ?? 'ingen backup');

  const restorePort = await freePort();
  const restoreRun = backupDir ? run(process.execPath,
    ['scripts/restore.mjs', backupDir, '--data-dir', chainData, '--port', String(restorePort), '--yes'],
    { timeout: 120_000 }) : null;
  check('kedja: återställningen lyckas',
    Boolean(restoreRun) && restoreRun.status === 0, `${restoreRun?.status}: ${restoreRun?.stdout ?? ''}${restoreRun?.stderr ?? ''}`);
  check('kedja: återställningen rapporterar inget root-ägarfel',
    Boolean(restoreRun) && !/SQLITE_CANTOPEN/.test(restoreRun.stderr));

  const restarted = await startServer({ label: 'chain2', dataDir: chainData, cleanup: false, env: { RATE_LIMIT_DISABLED: '1' } });
  const health = await fetch(`${restarted.base}/api/health`).catch(() => null);
  check('kedja: servern svarar på health efter återställningen', Boolean(health?.ok));
  const afterLogin = await restarted.client().post('/api/auth/login', { email: 'kedja@example.test', password: PASSWORD });
  check('kedja: inloggning fungerar med data från backupen', afterLogin.status === 200, afterLogin.text);
  await restarted.stop();
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

const failures = summary();
if (notVerified) console.log(`${notVerified} kontroll(er) markerade NOT VERIFIED`);
process.exit(failures === 0 ? 0 : 1);
