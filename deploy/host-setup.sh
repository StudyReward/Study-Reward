#!/usr/bin/env bash
# StudyReward – engångsinstallation av värden (Debian 12, Hetzner CX33).
#
# Torrkörning är standard. Ingenting ändras förrän du kör med --yes:
#   sudo ./deploy/host-setup.sh            # visar bara vad som skulle göras
#   sudo ./deploy/host-setup.sh --yes      # utför
#
# H-01 (H3.6.89): Docker installeras från Dockers officiella APT-repo med
# signerad nyckel (signed-by). Debian 12 har INTE paketet docker-compose-plugin
# i sitt eget arkiv – bara docker-compose 1.29 (Compose v1), som saknar
# underkommandot `docker compose`. Därför installeras docker-ce + compose-plugin
# från download.docker.com och `docker compose version` verifieras innan
# skriptet rapporterar att det är klart. Ett halvt eller misslyckat
# Docker-installation får aldrig se ut som en lyckad körning.
#
# M-07: SSH-porten är en variabel (SSH_PORT, standard 22) som både brandväggen
# och dokumentationen använder. SSH-härdningen är dessutom opt-in
# (--harden-ssh) och kräver att en fungerande nyckel hittas – standardkörningen
# rör aldrig sshd, så en befintlig session kan inte låsas ute av misstag.
#
# M-06: DATA_DIR och BACKUP_DIR kan pekas ut (och därmed ligga på olika diskar).
# Journald och Docker-loggarna har tak. backup.sh kontrollerar diskutrymmet.
#
# M-08: Automatisk omstart är uttryckligen AV. En daglig kontroll loggar när en
# omstart behövs, så operatören kan planera den.
#
# Skriptet är idempotent: det kan köras om utan att skriva över env-filen,
# datakatalogen eller backuperna.
set -Eeuo pipefail

APPLY=0
HARDEN_SSH=0
for arg in "$@"; do
  case "$arg" in
    --yes) APPLY=1 ;;
    --harden-ssh) HARDEN_SSH=1 ;;
    -h|--help)
      cat <<'EOF'
Användning: sudo ./deploy/host-setup.sh [--yes] [--harden-ssh]

  (inget)        torrkörning – visar varje ändring
  --yes          utför ändringarna
  --harden-ssh   skriver även SSH-härdningen (kräver en hittad authorized_keys)

Miljö:
  SSH_PORT=22                 SSH-porten som brandväggen öppnar
  DATA_DIR=/srv/studyreward-data
  BACKUP_DIR=/srv/studyreward-backups   (lägg gärna på en egen disk)
  REPO_DIR=/opt/studyreward
EOF
      exit 0
      ;;
    *) echo "okänt argument: $arg" >&2; exit 2 ;;
  esac
done

DATA_DIR="${DATA_DIR:-/srv/studyreward-data}"
BACKUP_DIR="${BACKUP_DIR:-/srv/studyreward-backups}"
ENV_DIR=/etc/studyreward
REPO_DIR="${REPO_DIR:-/opt/studyreward}"
SSH_PORT="${SSH_PORT:-22}"
SSH_DROPIN=/etc/ssh/sshd_config.d/99-studyreward.conf
DOCKER_KEYRING=/etc/apt/keyrings/docker.asc
DOCKER_LIST=/etc/apt/sources.list.d/docker.list
# H3.6.95 (LOW-B): hela fingeravtrycket, inte kort key-ID. Värdet är hämtat
# från https://download.docker.com/linux/debian/gpg och bekräftat mot samma
# nyckel via https://download.docker.com/linux/ubuntu/gpg och
# keyserver.ubuntu.com (se docs/hosting-setup.md). Nyckeln jämförs mot detta
# värde innan den installeras; en utbytt nyckel stoppar installationen.
DOCKER_GPG_FINGERPRINT=9DC858229FC7DD38854AE2D88D81803C0EBFCD88
OFFSITE_STATE=/var/lib/studyreward-offsite

run() {
  if [ "$APPLY" = "1" ]; then
    "$@"
  else
    printf '[torrkörning] %s\n' "$*"
  fi
}

say() { printf '\n== %s\n' "$*"; }

[ "$(id -u)" -eq 0 ] || { echo "FEL: kör som root (sudo)." >&2; exit 1; }

# Skriptet är skrivet för Debian 12 (Hetzner CX33). Andra versioner har andra
# paketnamn och en annan journald/sysctl-layout. Vi vägrar hellre än att
# halvinstallera. STUDYREWARD_ALLOW_UNSUPPORTED_OS=1 är en medveten överstyrning.
if [ -r /etc/os-release ]; then
  # shellcheck disable=SC1091
  . /etc/os-release
  if [ "${ID:-}" != "debian" ] || [ "${VERSION_ID:-0}" != "12" ]; then
    if [ "${STUDYREWARD_ALLOW_UNSUPPORTED_OS:-0}" != "1" ]; then
      echo "FEL: skriptet kräver Debian 12 (hittade ${ID:-okänt} ${VERSION_ID:-okänt})." >&2
      echo "     Sätt STUDYREWARD_ALLOW_UNSUPPORTED_OS=1 för att köra ändå." >&2
      exit 1
    fi
    echo "VARNING: ${ID:-okänt} ${VERSION_ID:-okänt} – fortsätter (STUDYREWARD_ALLOW_UNSUPPORTED_OS=1)."
  fi
fi

# Sökvägarna skrivs in i övervakningsskriptet längre ner. Ett mellanslag eller
# citattecken skulle kunna bryta det, och en relativ sökväg blir fel i cron.
for path_value in "$DATA_DIR" "$BACKUP_DIR"; do
  case "$path_value" in
    /*) ;;
    *) echo "FEL: DATA_DIR och BACKUP_DIR måste vara absoluta sökvägar (fick \"$path_value\")." >&2; exit 1 ;;
  esac
  # Sökvägen skrivs in i övervakningsskriptet med sed. Ett "&", "|" eller
  # "\\" skulle då ändra texten (eller avbryta mitt i filen). Bara tecken som
  # övervakningsskriptet kan hantera tillåts.
  case "$path_value" in
    *[!A-Za-z0-9/._-]*)
      echo "FEL: sökvägar får bara innehålla A-Z, a-z, 0-9, /, ., _ och - (fick \"$path_value\")." >&2
      exit 1 ;;
  esac
  # `install -d` sätter ägare och behörighet även på en katalog som redan
  # finns. Ett slarvfel som DATA_DIR=/etc skulle därför chown:a och chmod:a
  # själva systemet till uid 1000. Sådana sökvägar avvisas innan något körs.
  # realpath följer symlänkar, så en länk till /etc fastnar också här.
  resolved_path="$(realpath -m -- "$path_value")"
  case "$resolved_path" in
    /|/bin|/boot|/dev|/etc|/home|/lib|/lib32|/lib64|/media|/mnt|/opt|/proc|/root|/run|/sbin|/srv|/sys|/tmp|/usr|/var|/var/lib|/var/log)
      echo "FEL: $path_value pekar på systemkatalogen $resolved_path." >&2
      echo "     DATA_DIR och BACKUP_DIR måste vara egna kataloger, t.ex. /srv/studyreward-data." >&2
      exit 1 ;;
    /bin/*|/boot/*|/dev/*|/etc/*|/home/*|/lib/*|/lib32/*|/lib64/*|/proc/*|/root/*|/run/*|/sbin/*|/sys/*|/usr/*)
      echo "FEL: $path_value ligger inuti systemkatalogen $resolved_path." >&2
      echo "     DATA_DIR och BACKUP_DIR måste vara egna kataloger, t.ex. /srv/studyreward-data." >&2
      exit 1 ;;
  esac
  if [ "$resolved_path" = "/" ]; then
    echo "FEL: $path_value pekar på rotfilsystemet." >&2
    exit 1
  fi
done

case "$SSH_PORT" in
  ''|*[!0-9]*) echo "FEL: SSH_PORT måste vara ett heltal (fick \"$SSH_PORT\")." >&2; exit 1 ;;
esac
if [ "$APPLY" != "1" ]; then
  echo "TORRKÖRNING – ingenting ändras. Kör med --yes för att utföra."
fi

say "1. Grundpaket"
run apt-get update
run env DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
  ca-certificates curl gnupg ufw unattended-upgrades \
  caddy age openssl

say "2. Docker från officiellt, signerat repo (H-01)"
if [ "$APPLY" = "1" ]; then
  install -m 0755 -d /etc/apt/keyrings
  # H3.6.95 (LOW-B): nyckeln hämtas över HTTPS och måste ha exakt det pinnade
  # fingeravtrycket innan den får bli en betrodd APT-nyckel. En utbytt eller
  # felaktig nyckel avbryter installationen (fail-closed) – den installeras
  # aldrig "för att APT kan verifiera paketen mot den".
  key_tmp="$(mktemp)"
  if ! curl -fsSL https://download.docker.com/linux/debian/gpg -o "$key_tmp"; then
    rm -f -- "$key_tmp"
    echo "FEL: kunde inte hämta Dockers APT-nyckel." >&2
    exit 1
  fi
  key_fpr="$(gpg --show-keys --with-colons --with-fingerprint "$key_tmp" 2>/dev/null \
    | awk -F: '/^fpr:/ { print $10; exit }')"
  if [ "$key_fpr" != "$DOCKER_GPG_FINGERPRINT" ]; then
    rm -f -- "$key_tmp"
    echo "FEL: Dockers APT-nyckel har fel fingeravtryck." >&2
    echo "     förväntat: $DOCKER_GPG_FINGERPRINT" >&2
    echo "     fick:      ${key_fpr:-inget}" >&2
    echo "     Nyckeln installeras inte. Kontrollera download.docker.com och" >&2
    echo "     uppdatera DOCKER_GPG_FINGERPRINT i det här skriptet medvetet." >&2
    exit 1
  fi
  if ! gpg --show-keys --with-colons --with-fingerprint "$key_tmp" 2>/dev/null \
       | awk -F: '$1 == "pub" && ($2 == "r" || $7 != "") { bad = 1 } END { exit bad ? 1 : 0 }'; then
    rm -f -- "$key_tmp"
    echo "FEL: Dockers APT-nyckel är återkallad eller har gått ut – avbryter." >&2
    exit 1
  fi
  install -m 0644 "$key_tmp" "$DOCKER_KEYRING"
  rm -f -- "$key_tmp"
  echo "Docker APT-nyckel verifierad: $key_fpr"
  printf 'deb [arch=%s signed-by=%s] https://download.docker.com/linux/debian %s stable\n' \
    "$(dpkg --print-architecture)" "$DOCKER_KEYRING" \
    "$(. /etc/os-release && echo "${VERSION_CODENAME:-bookworm}")" >"$DOCKER_LIST"
  chmod 644 "$DOCKER_LIST"
  apt-get update
  env DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
    docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
else
  echo "[torrkörning] skulle lägga upp $DOCKER_KEYRING och $DOCKER_LIST"
  echo "[torrkörning] skulle installera docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin"
fi

say "3. Filgränser"
if [ "$APPLY" = "1" ]; then
  printf 'fs.file-max=200000\n' >/etc/sysctl.d/99-studyreward.conf
  sysctl --system >/dev/null
else
  echo "[torrkörning] fs.file-max=200000 -> /etc/sysctl.d/99-studyreward.conf"
fi

# M-07: brandväggen får inte öppna en annan port än sshd lyssnar på. Kör man
# med standard 22 på en server där sshd lyssnar på t.ex. 2222, stängs nya
# SSH-sessioner ute direkt när ufw aktiveras. Kontrollera därför först.
SSHD_PORTS=""
if command -v sshd >/dev/null 2>&1; then
  SSHD_PORTS="$(sshd -T 2>/dev/null | awk '$1 == "port" { print $2 }' | sort -u | tr '\n' ' ' || true)"
  SSHD_PORTS="${SSHD_PORTS% }"
fi
if [ -z "$SSHD_PORTS" ]; then
  echo "VARNING: kunde inte läsa sshd:s port (sshd -T). Brandväggen öppnar SSH_PORT=$SSH_PORT."
  echo "         Kontrollera med 'sshd -T | grep ^port' innan du stänger sessionen."
elif ! printf ' %s ' "$SSHD_PORTS" | grep -qF " $SSH_PORT "; then
  FIRST_SSHD_PORT="${SSHD_PORTS%% *}"
  if [ "${STUDYREWARD_ALLOW_PORT_MISMATCH:-0}" = "1" ]; then
    echo "VARNING: sshd lyssnar på $SSHD_PORTS men SSH_PORT=$SSH_PORT (tillåtet med STUDYREWARD_ALLOW_PORT_MISMATCH=1)."
  else
    echo "FEL: sshd lyssnar på port $SSHD_PORTS men SSH_PORT=$SSH_PORT." >&2
    echo "     Brandväggen skulle då stänga ute nya SSH-sessioner. Kör om med rätt port:" >&2
    echo "       SSH_PORT=$FIRST_SSHD_PORT ./deploy/host-setup.sh --yes" >&2
    echo "     (eller sätt STUDYREWARD_ALLOW_PORT_MISMATCH=1 om du vet vad du gör)." >&2
    exit 1
  fi
fi

say "4. Brandvägg (SSH_PORT=$SSH_PORT, 80, 443)"
run ufw --force default deny incoming
run ufw --force default allow outgoing
# Samma port som sshd faktiskt lyssnar på. Standard 22 om inget annat angetts.
run ufw limit "$SSH_PORT/tcp"
run ufw allow 80/tcp
run ufw allow 443/tcp
run ufw allow 443/udp
run ufw --force enable
# 8080 nämns inte med flit: appen ska bara nås via Caddy på loopback.

say "5. Kataloger"
# SQLite skapar DB/WAL/SHM som uid 1000 (containerns "node"-användare).
run install -d -o 1000 -g 1000 -m 700 "$DATA_DIR"
run install -d -o 1000 -g 1000 -m 700 "$BACKUP_DIR"
run install -d -o 1000 -g 1000 -m 700 "$DATA_DIR/uploads"
run install -d -o root -g root -m 700 "$ENV_DIR"
run install -d -o root -g root -m 700 "$ENV_DIR/ssh"
run install -d -o root -g root -m 700 "$OFFSITE_STATE"
run install -d -o caddy -g adm -m 750 /var/log/caddy
# Jämför bara när båda katalogerna finns. I en torrkörning på en ny maskin
# finns de inte än, och df ger då tomma värden för båda – vilket tidigare gav
# en falsk varning om att de låg på samma filsystem.
# pipefail+set -e: en saknad katalog får inte avbryta torrkörningen. Tomt
# värde hanteras i jämförelsen nedan.
DATA_DEV="$(df -P "$DATA_DIR" 2>/dev/null | awk 'NR==2 {print $1}' || true)"
BACKUP_DEV="$(df -P "$BACKUP_DIR" 2>/dev/null | awk 'NR==2 {print $1}' || true)"
if [ -n "$DATA_DEV" ] && [ -n "$BACKUP_DEV" ] && [ "$DATA_DEV" = "$BACKUP_DEV" ]; then
  echo "VARNING: $DATA_DIR och $BACKUP_DIR ligger på samma filsystem."
  echo "         En full datadisk slår då ut både live-datan och backuperna."
  echo "         Peka BACKUP_DIR mot en egen disk/mount för fullt skydd (M-06)."
elif [ -z "$DATA_DEV" ] || [ -z "$BACKUP_DEV" ]; then
  echo "HOPPAR ÖVER jämförelsen: katalogen finns inte än (skapas ovan)."
fi

say "6. Miljöfil"
if [ -f "$ENV_DIR/env" ]; then
  echo "finns redan: $ENV_DIR/env (rörs inte)"
elif [ -f "$REPO_DIR/deploy/env.production.example" ]; then
  run install -o root -g root -m 600 "$REPO_DIR/deploy/env.production.example" "$ENV_DIR/env"
  echo "SKAPAD: $ENV_DIR/env – fyll i värdena innan start (se docs/hosting-setup.md)."
  echo "Mallen har inga aktiva platshållare: servern vägrar starta tills de är ifyllda."
else
  echo "VARNING: hittar ingen mall på $REPO_DIR/deploy/env.production.example"
fi

# Behörigheten är en del av skyddet: filen innehåller alla hemligheter.
if [ "$APPLY" = "1" ] && [ -f "$ENV_DIR/env" ]; then
  ENV_MODE="$(stat -c '%a' "$ENV_DIR/env")"
  if [ "$ENV_MODE" != "600" ]; then
    chmod 600 "$ENV_DIR/env"
    echo "rättade behörigheten på $ENV_DIR/env: $ENV_MODE -> 600"
  fi
  echo "behörighet: $(stat -c '%U %G %a' "$ENV_DIR/env") – förväntat root root 600"
  if grep -qE '^[A-Z0-9_]+=.*replace_me' "$ENV_DIR/env" 2>/dev/null; then
    echo "VARNING: $ENV_DIR/env innehåller fortfarande replace_me-värden."
    echo "         Servern vägrar starta med dem – fyll i riktiga värden."
  fi
fi


say "7. SSH-härdning (opt-in)"
if [ "$HARDEN_SSH" != "1" ]; then
  echo "HOPPAR ÖVER: SSH-härdning är opt-in. Kör om med --harden-ssh när du vet"
  echo "att din nyckel fungerar. Skriptet rör inte sshd i det här läget."
else
  KEYS=""
  for candidate in /root/.ssh/authorized_keys /home/*/.ssh/authorized_keys; do
    # Bara en nyckelfil som faktiskt innehåller en nyckel (inte bara finns).
    if [ -s "$candidate" ] && grep -qE '^(ssh-(rsa|ed25519)|ecdsa-sha2-|sk-ssh-)' "$candidate"; then
      KEYS="$candidate"; break
    fi
  done
  if [ -z "$KEYS" ]; then
    echo "HOPPAR ÖVER: ingen giltig authorized_keys hittades. Lägg upp din publika"
    echo "nyckel först (Hetzner-konsolen), annars kan du låsa ut dig själv."
    echo "Kvarhåll dessutom en öppen session och Hetzner-konsolen redo (se M-07)."
  else
    echo "hittade nyckel: $KEYS"
    if [ "$APPLY" = "1" ]; then
      cat >"$SSH_DROPIN" <<EOF
# StudyReward: endast nyckelautentisering. Lösenord och root-inloggning med
# lösenord är avstängt; root får logga in med nyckel. Port: $SSH_PORT
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin prohibit-password
PermitEmptyPasswords no
MaxAuthTries 3
LoginGraceTime 20
MaxSessions 10
X11Forwarding no
AllowAgentForwarding no
EOF
      chmod 644 "$SSH_DROPIN"
      if sshd -t; then
        systemctl reload ssh 2>/dev/null || systemctl reload sshd
        echo "SSH-konfigurationen validerad och omladdad."
        echo "Lämna den nuvarande sessionen öppen tills en NY inloggning har testats."
      else
        echo "FEL: sshd -t underkände konfigurationen – filen tas bort, inget laddas om." >&2
        rm -f "$SSH_DROPIN"
        exit 1
      fi
    else
      echo "[torrkörning] skulle skriva $SSH_DROPIN och ladda om ssh"
    fi
  fi
fi

say "8. Automatiska säkerhetsuppdateringar (M-08)"
if [ "$APPLY" = "1" ]; then
  cat >/etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF
  # Automatisk omstart är uttryckligen AV: en omstart mitt i natten kan
  # avbryta en backup eller en betalningsavstämning. Operatören planerar den.
  cat >/etc/apt/apt.conf.d/52-studyreward-unattended.conf <<'EOF'
Unattended-Upgrade::Automatic-Reboot "false";
Unattended-Upgrade::Automatic-Reboot-WithUsers "false";
Unattended-Upgrade::Remove-Unused-Dependencies "false";
EOF
  # Daglig påminnelse i journalen när en omstart behövs.
  cat >/etc/cron.d/studyreward-reboot-check <<'EOF'
# StudyReward: logga när en omstart behövs, starta aldrig om automatiskt.
17 6 * * * root if [ -f /var/run/reboot-required ]; then logger -t studyreward-reboot -p user.warning "omstart krävs: $(cat /var/run/reboot-required 2>/dev/null)"; fi
EOF
  chmod 644 /etc/cron.d/studyreward-reboot-check
  systemctl enable --now unattended-upgrades
else
  echo "[torrkörning] skulle aktivera unattended-upgrades med Automatic-Reboot=false"
  echo "[torrkörning] skulle lägga upp /etc/cron.d/studyreward-reboot-check"
fi

say "9. Loggtak (M-06)"
if [ "$APPLY" = "1" ]; then
  install -d -m 755 /etc/systemd/journald.conf.d
  cat >/etc/systemd/journald.conf.d/99-studyreward.conf <<'EOF'
# Utan tak kan journalen fylla disken. Docker- och Caddy-loggarna har egna tak
# (docker-compose.yml: 10m x 5, Caddyfile: 10MiB x 10).
[Journal]
SystemMaxUse=500M
SystemMaxFileSize=50M
RuntimeMaxUse=100M
EOF
  systemctl restart systemd-journald
else
  echo "[torrkörning] skulle sätta SystemMaxUse=500M i journald"
fi

say "10. Tjänster"
run systemctl enable --now docker
if [ "$APPLY" = "1" ]; then
  # H-01: ett halvt Docker-installation får aldrig se ut som en lyckad körning.
  if ! docker compose version >/dev/null 2>&1; then
    echo "FEL: 'docker compose' fungerar inte efter installationen." >&2
    echo "     docker-compose-plugin saknas eller är fel version. Avbryter." >&2
    exit 1
  fi
  echo "docker compose: $(docker compose version --short 2>/dev/null || docker compose version | head -n 1)"
  if ! docker info >/dev/null 2>&1; then
    echo "FEL: Docker-daemonen svarar inte. Avbryter innan något annat startas." >&2
    exit 1
  fi
  # Validera compose-filen utan att skriva ut hemligheter. Ett syntaxfel ska
  # synas här, inte vid första `docker compose up`.
  if [ -f "$REPO_DIR/docker-compose.yml" ] && [ -f "$ENV_DIR/env" ]; then
    if docker compose --project-directory "$REPO_DIR" -f "$REPO_DIR/docker-compose.yml" config --quiet 2>/dev/null; then
      echo "docker compose config: OK"
    else
      echo "VARNING: 'docker compose config' underkände $REPO_DIR/docker-compose.yml." >&2
    fi
  fi
else
  echo "[torrkörning] skulle verifiera 'docker compose version' och 'docker info'"
fi

say "11. Caddy"
CADDY_CONF=/etc/caddy/Caddyfile
if [ ! -f "$CADDY_CONF" ] || ! command -v caddy >/dev/null 2>&1; then
  echo "HOPPAR ÖVER: $CADDY_CONF eller caddy-binären finns inte än (se docs/hosting-setup.md §3)."
elif ! grep -q 'reverse_proxy 127.0.0.1:8080' "$CADDY_CONF"; then
  # Debian-paketet installerar en standard-Caddyfile. Den får aldrig räknas som
  # "vår" konfiguration, och Caddy ska inte rapporteras aktiverad för den.
  echo "HOPPAR ÖVER: $CADDY_CONF är inte StudyRewards fil (saknar reverse_proxy 127.0.0.1:8080)."
  echo "           Installera deploy/Caddyfile först – Caddy aktiveras inte här."
else
  # Caddyfile använder {$APP_DOMAIN} och {$ACME_EMAIL}. Utan värden blir
  # sitadressen tom och `caddy validate` underkänner filen (avsiktligt).
  # Variablerna finns i systemd-override-filen som docs §3 skapar, eller i
  # skriptets miljö. Utan dem kan skriptet inte validera, och det ska då inte
  # heller avbryta hela installationen – det ska hoppa över Caddy tydligt.
  caddy_setting() {
    setting_name="$1"
    setting_value="$(printenv "$setting_name" 2>/dev/null || true)"
    if [ -z "$setting_value" ] && [ -r /etc/systemd/system/caddy.service.d/override.conf ]; then
      setting_value="$(sed -n "s/^[[:space:]]*Environment=\"\{0,1\}$setting_name=\([^\"]*\)\"\{0,1\}[[:space:]]*$/\1/p" \
        /etc/systemd/system/caddy.service.d/override.conf | tail -n1)"
    fi
    printf '%s' "$setting_value"
  }
  APP_DOMAIN_VALUE="$(caddy_setting APP_DOMAIN)"
  ACME_EMAIL_VALUE="$(caddy_setting ACME_EMAIL)"
  if [ -z "$APP_DOMAIN_VALUE" ] || [ -z "$ACME_EMAIL_VALUE" ]; then
    echo "HOPPAR ÖVER: APP_DOMAIN/ACME_EMAIL är inte satta (se docs/hosting-setup.md §3)."
    echo "           Caddy aktiveras inte utan en validerad konfiguration."
  elif [ "$APPLY" = "1" ]; then
    # L-07: Caddy aktiveras bara när konfigurationen är validerad.
    if env APP_DOMAIN="$APP_DOMAIN_VALUE" ACME_EMAIL="$ACME_EMAIL_VALUE" \
         caddy validate --config "$CADDY_CONF" >/dev/null 2>&1; then
      systemctl enable --now caddy
      echo "Caddy validerad och aktiverad ($APP_DOMAIN_VALUE)."
    else
      echo "FEL: caddy validate underkände $CADDY_CONF – Caddy aktiveras inte." >&2
      env APP_DOMAIN="$APP_DOMAIN_VALUE" ACME_EMAIL="$ACME_EMAIL_VALUE" \
        caddy validate --config "$CADDY_CONF" || true
      exit 1
    fi
  else
    echo "[torrkörning] skulle validera $CADDY_CONF med APP_DOMAIN=$APP_DOMAIN_VALUE"
    echo "[torrkörning] och därefter aktivera caddy"
  fi
fi

say "12. Övervakning (disk, backup, certifikat)"
# Timvis kontroll enligt docs/monitoring.md §5. Skriver bara till journalen
# (logger); inga externa anrop. Trösklarna är 80/90 % disk, 26 h utan
# verifierad backup/offsite och 21/7 dagar kvar på certifikatet.
MONITOR_SCRIPT=/usr/local/bin/studyreward-healthcheck
MONITOR_CRON=/etc/cron.d/studyreward-monitor
if [ "$APPLY" = "1" ]; then
  cat >"$MONITOR_SCRIPT" <<'MONITOR'
#!/usr/bin/env bash
# StudyReward: timvis kontroll enligt docs/monitoring.md §5.
set -u
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
DATA_DIR="@DATA_DIR@"
BACKUP_DIR="@BACKUP_DIR@"
BACKUP_UNIT=studyreward-backup.service

warn() { logger -t studyreward-monitor -p user.warning -- "$*"; }
crit() { logger -t studyreward-monitor -p user.err -- "$*"; }

check_disk() {
  dir="$1"
  if [ ! -d "$dir" ]; then warn "katalog saknas: $dir"; return; fi
  pct="$(df -P "$dir" 2>/dev/null | awk 'NR==2 {gsub("%","",$5); print $5}')"
  case "$pct" in ''|*[!0-9]*) warn "kunde inte läsa diskutrymme för $dir"; return ;; esac
  if [ "$pct" -ge 90 ]; then crit "disk kritiskt ${pct}% full: $dir"
  elif [ "$pct" -ge 80 ]; then warn "disk varning ${pct}% full: $dir"; fi
}
check_disk "$DATA_DIR"
check_disk "$BACKUP_DIR"

if systemctl is-enabled --quiet studyreward-backup.timer 2>/dev/null; then
  recent="$(journalctl -u "$BACKUP_UNIT" --since '-26 hours' -o cat 2>/dev/null)"
  printf '%s\n' "$recent" | grep -q 'OK: ' \
    || crit "ingen verifierad backup (OK-rad) på 26 timmar"
  printf '%s\n' "$recent" | grep -q 'innehållsverifierad' \
    || warn "ingen offsite-rad på 26 timmar – kontrollera OFFSITE_ENABLED och backup.env"
fi

domain="$(sed -n 's/^[[:space:]]*Environment=APP_DOMAIN=//p' \
  /etc/systemd/system/caddy.service.d/override.conf 2>/dev/null | tail -n1)"
if [ -n "${domain:-}" ] && command -v openssl >/dev/null 2>&1; then
  end="$(echo | openssl s_client -connect "${domain}:443" -servername "$domain" 2>/dev/null \
    | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)"
  if [ -z "${end:-}" ]; then
    warn "kunde inte läsa certifikatet för $domain"
  else
    end_epoch="$(date -d "$end" +%s 2>/dev/null || echo 0)"
    if [ "$end_epoch" -gt 0 ]; then
      days=$(( (end_epoch - $(date +%s)) / 86400 ))
      if [ "$days" -lt 7 ]; then crit "certifikatet för $domain går ut om ${days} dagar"
      elif [ "$days" -lt 21 ]; then warn "certifikatet för $domain går ut om ${days} dagar"; fi
    else
      warn "kunde inte tolka certifikatets slutdatum för $domain"
    fi
  fi
fi
MONITOR
  sed -i "s|@DATA_DIR@|$DATA_DIR|; s|@BACKUP_DIR@|$BACKUP_DIR|" "$MONITOR_SCRIPT"
  chmod 700 "$MONITOR_SCRIPT"
  cat >"$MONITOR_CRON" <<'CRON'
# StudyReward: timvis disk-, backup- och certifikatskontroll (docs/monitoring.md §5).
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
23 * * * * root /usr/local/bin/studyreward-healthcheck
CRON
  chmod 644 "$MONITOR_CRON"
  echo "installerad: $MONITOR_SCRIPT (0700) och $MONITOR_CRON"
else
  echo "[torrkörning] skulle installera $MONITOR_SCRIPT och $MONITOR_CRON"
fi

say "Klart"
cat <<EOF
Nästa steg (se docs/hosting-setup.md):
  1. Fyll i $ENV_DIR/env (root:root 0600) – inga hemligheter i git.
     Mallen har inga aktiva platshållare, så servern startar inte förrän
     APP_ORIGIN, RESEND_API_KEY och MAIL_FROM är ifyllda på riktigt.
  2. Sätt APP_DOMAIN/ACME_EMAIL för Caddy och installera deploy/Caddyfile.
     Kör sedan om det här skriptet (--yes) så att Caddy valideras och startas.
  3. cd $REPO_DIR && docker compose config --quiet && docker compose build
     && docker compose up -d
  4. Installera deploy/studyreward-backup.{service,timer} och aktivera timern.
  5. Konfigurera offsite i $ENV_DIR/backup.env (se docs/hosting-setup.md §6).
  6. Kontrollera övervakningen: journalctl -t studyreward-monitor -n 20 --no-pager
     (installationen lade /usr/local/bin/studyreward-healthcheck + cron varje timme).
EOF
