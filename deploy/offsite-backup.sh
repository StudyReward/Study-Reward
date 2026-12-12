#!/usr/bin/env bash
# StudyReward – krypterad offsite-kopia av en verifierad backup.
#
#   deploy/offsite-backup.sh <backup-katalog>
#
# Designprinciper:
#   • Klartext lämnar aldrig maskinen: utan mottagen publik nyckel avbryts
#     körningen (fail-closed). Ingen "skicka ändå"-väg.
#   • Kopian verifieras (SHA256SUMS) både före packning och efter överföring.
#   • Inget OK skrivs förrän innehållet har jämförts med en lokal SHA-256.
#
# H3.6.89:
#   H-02  Tjänsten kör med ProtectHome=true, så ingenting letas i $HOME.
#         Alla nycklar pekas ut explicit och ligger under /etc/studyreward
#         (skrivskyddat) eller i systemd StateDirectory.
#   M-04  rclone-kopians innehåll läses tillbaka och jämförs med SHA-256 –
#         inte bara storleken.
#   M-05  Host-nyckeln är pinnad (StrictHostKeyChecking=yes mot en egen
#         known_hosts). Ingen accept-new. Den uppladdade filen hämtas hem
#         och jämförs lokalt, så ett svar från fjärrsidan ensamt kan aldrig
#         bevisa att kopian är intakt.
#   L-12  (H3.6.91) Inget konfigurationsvärde byggs in i en fjärrkommando.
#         Kommandona är fast text; katalognamn, filnamn och storlek skickas
#         som rader på stdin och används av fjärrshellen bara som "$d"/"$n".
#         Ingen eval, ingen printf %q, ingen rsync (vars fjärrsida bygger en
#         egen shellsträng). OFFSITE_SSH_HOST valideras så att den aldrig kan
#         bli en ssh-flagga. En avbruten överföring kan aldrig lämna en fil
#         med det färdiga namnet: innehållet skrivs till .<namn>.part och byts
#         in först när storleken stämmer.
#
# Miljö:
#   OFFSITE_ENCRYPTION   age (standard) | gpg
#   AGE_RECIPIENT        publik age-nyckel (age1...)
#   GPG_RECIPIENT        GPG-nyckelns fingerprint/e-post
#   OFFSITE_TRANSPORT    ssh | rclone | local
#   OFFSITE_SSH_HOST     user@host  (ssh; inga flaggor, inga metatecken)
#   OFFSITE_SSH_DIR      absolut katalog på fjärrsidan, utan ".." eller
#                        radbrytning (ssh)
#   OFFSITE_SSH_KEY_FILE /etc/studyreward/ssh/id_ed25519   (0600)
#   OFFSITE_SSH_KNOWN_HOSTS /etc/studyreward/ssh/known_hosts (0600, pinnad)
#   OFFSITE_RCLONE_REMOTE  t.ex. b2:bucket/studyreward (rclone)
#   OFFSITE_LOCAL_DIR    monterad NAS/katalog (local, även för test)
#   OFFSITE_STALE_HOURS  26   varna när den nyaste lokala offsite-kopian är
#                        äldre (local-transport; ssh/rclone kontrolleras av
#                        övervakningen, se docs/monitoring.md)
set -Eeuo pipefail
umask 077

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=deploy/lib/alert-json.sh
. "$SCRIPT_DIR/lib/alert-json.sh" || { echo "FEL: deploy/lib/alert-json.sh saknas" >&2; exit 1; }

SRC_ARG="${1:-}"
[ -n "$SRC_ARG" ] || { echo "användning: $0 <backup-katalog>" >&2; exit 1; }
# H3.6.97: exakt ett argument. Ett extra argument (t.ex. en flagga som råkat
# hamna efter katalogen) avvisas i stället för att tyst ignoreras.
if [ "$#" -gt 1 ]; then
  echo "användning: $0 <backup-katalog> (exakt ett argument, fick $#)" >&2
  exit 1
fi
SRC=""
NAME=""
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
ENCRYPTION="${OFFSITE_ENCRYPTION:-age}"
TRANSPORT="${OFFSITE_TRANSPORT:-}"
ALERT_WEBHOOK_URL="${ALERT_WEBHOOK_URL:-}"
OFFSITE_STALE_HOURS="${OFFSITE_STALE_HOURS:-26}"
SSH_KEY_FILE="${OFFSITE_SSH_KEY_FILE:-/etc/studyreward/ssh/id_ed25519}"
KNOWN_HOSTS_FILE="${OFFSITE_SSH_KNOWN_HOSTS:-/etc/studyreward/ssh/known_hosts}"
GNUPGHOME="${GNUPGHOME:-/var/lib/studyreward-offsite/gnupg}"
RCLONE_CONFIG="${RCLONE_CONFIG:-/etc/studyreward/rclone.conf}"
export GNUPGHOME RCLONE_CONFIG

log() { printf '%s %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }

# S-09: samma JSON-kodare som backup.sh; adressen loggas aldrig.
# H3.6.93: ett misslyckat larm får aldrig ändra körningens resultat.
send_alert_safely() {
  local title="$1" message="$2" rc=0
  [ -n "$ALERT_WEBHOOK_URL" ] || return 0
  send_alert "$ALERT_WEBHOOK_URL" "$title" "$message" || rc=$?
  if [ "$rc" -eq 100 ]; then
    log "VARNING: ALERT_WEBHOOK_URL är ogiltig (endast https, ingen användare i adressen) – inget larm skickades"
  elif [ "$rc" -ne 0 ]; then
    log "VARNING: kunde inte skicka larm till webhook (curl-kod $rc)"
  fi
  return 0
}

notify_failure() {
  local message
  message="$(redact_secrets "$1")"
  log "FEL: $message"
  logger -t studyreward-offsite -p user.err "FEL: $message" 2>/dev/null || true
  send_alert_safely "StudyReward offsite FAILED" "$message"
  return 0
}

notify_warning() {
  local message
  message="$(redact_secrets "$1")"
  log "VARNING: $message"
  logger -t studyreward-offsite -p user.warning "VARNING: $message" 2>/dev/null || true
  send_alert_safely "StudyReward offsite WARNING" "$message"
  return 0
}

# H3.6.93: åldern på den senaste offsite-kopian. Bara local-transporten kan
# läsas här. För ssh och rclone mäts åldern av övervakningen, eftersom en
# fjärrlistning skulle kräva ännu ett kommando mot fjärrsidan.
check_offsite_freshness() {
  local newest epoch now age
  case "$TRANSPORT" in
    local) ;;
    ssh|rclone)
      log "åldern på offsite-kopian kontrolleras av övervakningen ($TRANSPORT, se docs/monitoring.md)"
      return 0
      ;;
    *) return 0 ;;
  esac
  if [ -z "${OFFSITE_LOCAL_DIR:-}" ]; then
    return 0
  fi
  case "$OFFSITE_LOCAL_DIR" in
    /*) ;;
    *) return 0 ;;
  esac
  if [ ! -d "$OFFSITE_LOCAL_DIR" ]; then
    log "offsite-katalogen finns inte än – det här blir den första kopian"
    return 0
  fi
  # H3.6.95: dolda filer räknas inte. En kvarlämnad .<namn>.part.fil från en
  # avbruten körning är inte en färdig kopia och får inte dölja att den nyaste
  # riktiga kopian är gammal.
  newest="$(find "$OFFSITE_LOCAL_DIR" -maxdepth 1 -type f ! -name 'MANIFEST' ! -name '.*' -printf '%T@\n' 2>/dev/null \
    | LC_ALL=C sort -n | tail -n 1)"
  if [ -z "$newest" ]; then
    log "ingen tidigare offsite-kopia finns – ålderskontrollen hoppas över"
    return 0
  fi
  epoch="${newest%%.*}"
  now="$(date +%s)"
  age=$(( (now - epoch) / 3600 ))
  if [ "$age" -ge "$OFFSITE_STALE_HOURS" ]; then
    notify_warning "den nyaste offsite-kopian är ${age} timmar gammal (gräns ${OFFSITE_STALE_HOURS} h)"
  else
    log "nyaste offsite-kopian är ${age} timmar gammal (gräns ${OFFSITE_STALE_HOURS} h)"
  fi
  return 0
}

# ------------------------------------------------- H3.6.91: säkra fjärrvärden
# L-12: värden som skickas till en fjärrsida får aldrig bli en del av en
# shellsträng. Därför transporteras de på stdin, och dessa kontroller avvisar
# allt som inte kan transporteras så (tomt, relativt, "/", "..", kontrolltecken).
require_remote_dir() {
  local value="$1" label="$2"
  if [ -z "$value" ]; then
    notify_failure "$label är tom – ange en absolut katalog på fjärrsidan"
    exit 1
  fi
  case "$value" in
    /*) ;;
    *)
      notify_failure "$label måste vara en absolut sökväg (fick \"$value\")"
      exit 1
      ;;
  esac
  case "$value" in
    *$'\n'*|*$'\r'*)
      notify_failure "$label får inte innehålla radbrytning"
      exit 1
      ;;
  esac
  case "$value" in
    *[[:cntrl:]]*)
      notify_failure "$label får inte innehålla kontrolltecken"
      exit 1
      ;;
  esac
  case "/$value/" in
    */../*)
      notify_failure "$label får inte innehålla \"..\""
      exit 1
      ;;
  esac
  if [ "$value" = "/" ]; then
    notify_failure "$label får inte vara /"
    exit 1
  fi
}

# H3.6.95 (LOW-F): OFFSITE_LOCAL_DIR är en katalog på den här maskinen, inte
# en fjärrsökväg. Samma skydd som BACKUP_DIR i deploy/backup.sh gäller: absolut
# sökväg, ingen "..", inga kontrolltecken, ingen systemkatalog och ingen
# symlink i något led. Utan kontrollen kunde ett felstavat värde i backup.env
# få `install -d -m 700` att sätta 0700 på /etc och sedan skriva backuper där.
# OFFSITE_LOCAL_ROOT (valfri) låser målet till en enda rot.
require_local_dir() {
  local value="$1" label="$2" probe="" part old_ifs value_real root_real
  if [ -z "$value" ]; then
    notify_failure "$label är tom – ange en absolut katalog"
    exit 1
  fi
  case "$value" in
    /*) ;;
    *)
      notify_failure "$label måste vara en absolut sökväg (fick \"$value\")"
      exit 1
      ;;
  esac
  case "$value" in
    *$'\n'*|*$'\r'*|*[[:cntrl:]]*)
      notify_failure "$label får inte innehålla kontrolltecken"
      exit 1
      ;;
  esac
  case "/$value/" in
    */../*)
      notify_failure "$label får inte innehålla \"..\""
      exit 1
      ;;
  esac
  case "$value" in
    /|/etc|/etc/*|/usr|/usr/*|/bin|/bin/*|/sbin|/sbin/*|/lib|/lib/*|/lib32|/lib32/*|/lib64|/lib64/*|/boot|/boot/*|/proc|/proc/*|/sys|/sys/*|/dev|/dev/*|/root|/root/*|/home|/home/*|/run|/run/*|/var|/var/lib|/srv|/opt|/tmp)
      notify_failure "$label=$value är en systemkatalog – välj en egen katalog, t.ex. /srv/studyreward-offsite"
      exit 1
      ;;
  esac
  # Varje befintlig del av sökvägen kontrolleras. En symlink i sista ledet
  # hade annars följts av install/cp och skrivit i målet bakom länken.
  old_ifs="$IFS"
  IFS='/'
  for part in $value; do
    [ -n "$part" ] || continue
    probe="$probe/$part"
    if [ -L "$probe" ]; then
      IFS="$old_ifs"
      notify_failure "$label går genom en symlink ($probe) – avbryter"
      exit 1
    fi
    if [ ! -e "$probe" ]; then break; fi
  done
  IFS="$old_ifs"
  if [ -e "$value" ] && [ ! -d "$value" ]; then
    notify_failure "$label finns men är inte en katalog: $value"
    exit 1
  fi
  if [ -n "${OFFSITE_LOCAL_ROOT:-}" ]; then
    value_real="$(realpath -m -- "$value")"
    root_real="$(realpath -m -- "$OFFSITE_LOCAL_ROOT")"
    case "$value_real" in
      "$root_real"|"$root_real"/*) ;;
      *)
        notify_failure "$label ligger utanför OFFSITE_LOCAL_ROOT ($root_real)"
        exit 1
        ;;
    esac
  fi
}

# En värd som börjar med "-" skulle bli en ssh-flagga (argumentinjektion).
# Bara user@host, IPv4/IPv6 och port får förekomma.
require_ssh_host() {
  local host="$1" leftover
  if [ -z "$host" ]; then
    notify_failure "OFFSITE_SSH_HOST är tom"
    exit 1
  fi
  case "$host" in
    -*) notify_failure "OFFSITE_SSH_HOST får inte börja med \"-\" (skulle bli en ssh-flagga)"; exit 1 ;;
  esac
  # Allt som inte är user@host/IP-tecken tas bort; blir något kvar avvisas värdet.
  # Det täcker även kontrolltecken och newline utan att förlita sig på att en
  # regexklass med hakparenteser tolkas likadant i alla bash-versioner.
  leftover="$(printf '%s' "$host" | LC_ALL=C tr -d 'A-Za-z0-9._@:%-[]')"
  if [ -n "$leftover" ]; then
    notify_failure "OFFSITE_SSH_HOST är ogiltig (\"$host\") – bara user@host, inga flaggor eller metatecken"
    exit 1
  fi
}

require_safe_name() {
  local value="$1" label="$2"
  if [[ ! "$value" =~ ^[A-Za-z0-9._-]+$ ]]; then
    notify_failure "$label är ogiltigt (\"$value\")"
    exit 1
  fi
}

# ------------------------------------------- H3.6.97: mottagare och fjärrmål
# En mottagare som börjar med "-" blir en flagga till age/gpg. Både tecken-
# och formatkontroll sker före packningen, så ett fel upptäcks innan något
# arbete eller någon klartext skapas.
require_age_recipient() {
  local value="${AGE_RECIPIENT:-}"
  if [ -z "$value" ]; then
    notify_failure "AGE_RECIPIENT saknas – vägrar skicka klartext"; exit 1
  fi
  case "$value" in
    -*) notify_failure "AGE_RECIPIENT får inte börja med \"-\" (skulle bli en age-flagga)"; exit 1 ;;
  esac
  if [[ ! "$value" =~ ^age1[0-9a-z]{20,}$ ]]; then
    notify_failure "AGE_RECIPIENT har ogiltigt format (väntar age1 följt av minst 20 gemena tecken, inga flaggor)"
    exit 1
  fi
}

require_gpg_recipient() {
  local value="${GPG_RECIPIENT:-}"
  if [ -z "$value" ]; then
    notify_failure "GPG_RECIPIENT saknas – vägrar skicka klartext"; exit 1
  fi
  case "$value" in
    -*) notify_failure "GPG_RECIPIENT får inte börja med \"-\" (skulle bli en gpg-flagga)"; exit 1 ;;
  esac
  if [[ ! "$value" =~ ^[A-Za-z0-9@._+=-]{1,320}$ ]]; then
    notify_failure "GPG_RECIPIENT har ogiltigt format (fingeravtryck eller e-post, inga flaggor eller kontrolltecken)"
    exit 1
  fi
}

# rclone tar en remote:bucket/sökväg som första argument. Ett värde som börjar
# med "-" hade blivit en flagga, och ".." hade kunnat peka utanför bucketen.
require_rclone_remote() {
  local value="${OFFSITE_RCLONE_REMOTE:-}"
  if [ -z "$value" ]; then
    notify_failure "OFFSITE_RCLONE_REMOTE saknas"; exit 1
  fi
  case "$value" in
    -*) notify_failure "OFFSITE_RCLONE_REMOTE får inte börja med \"-\""; exit 1 ;;
  esac
  if [[ ! "$value" =~ ^[A-Za-z0-9._-]+:[A-Za-z0-9._/-]+$ ]]; then
    notify_failure "OFFSITE_RCLONE_REMOTE har ogiltigt format (väntar remote:bucket/sökväg, inga flaggor)"
    exit 1
  fi
  case "/$value/" in
    */../*) notify_failure "OFFSITE_RCLONE_REMOTE får inte innehålla \"..\""; exit 1 ;;
  esac
}

# ------------------------------------------------ H3.6.92 (S-11): källan
# Bara en riktig backupkatalog får skickas: ingen symlink (varken katalogen
# själv eller någon del av sökvägen), inga symlinkar/FIFO/socket/enheter inuti,
# och en SHA256SUMS vars poster är vanliga filer i samma katalog.
require_source_dir() {
  case "$SRC_ARG" in
    -*) notify_failure "källkatalogen får inte börja med \"-\""; exit 1 ;;
  esac
  [ -d "$SRC_ARG" ] || { notify_failure "källkatalogen finns inte: $SRC_ARG"; exit 1; }
  if [ -L "$SRC_ARG" ]; then
    notify_failure "källkatalogen är en symlink – avbryter"; exit 1
  fi
  local src_dir logical physical
  src_dir="$(dirname -- "$SRC_ARG")"
  logical="$(cd -- "$src_dir" && pwd -L)/$(basename -- "$SRC_ARG")"
  physical="$(cd -- "$src_dir" && pwd -P)/$(basename -- "$SRC_ARG")"
  if [ "$logical" != "$physical" ]; then
    notify_failure "sökvägen går genom en symlink ($SRC_ARG → $physical) – avbryter"; exit 1
  fi
  SRC="$physical"
  NAME="$(basename -- "$SRC")"
  require_safe_name "$NAME" "Backupkatalogens namn"
  case "$NAME" in
    .*) notify_failure "backupkatalogens namn får inte börja med \".\" ($NAME)"; exit 1 ;;
  esac
  ROOT_REAL="$(cd -- "$(dirname -- "$SRC")" && pwd -P)"
  if [ -n "${OFFSITE_BACKUP_ROOT:-}" ]; then
    [ -d "$OFFSITE_BACKUP_ROOT" ] \
      || { notify_failure "OFFSITE_BACKUP_ROOT finns inte: $OFFSITE_BACKUP_ROOT"; exit 1; }
    local root_real
    root_real="$(cd -- "$OFFSITE_BACKUP_ROOT" && pwd -P)"
    if [ "$ROOT_REAL" != "$root_real" ]; then
      notify_failure "källan ligger inte direkt under OFFSITE_BACKUP_ROOT ($root_real)"; exit 1
    fi
  fi
}

verify_source_tree() {
  local path
  while IFS= read -r -d '' path; do
    if [ -L "$path" ]; then
      notify_failure "källan innehåller en symlink ($path) – avbryter"; exit 1
    fi
    if [ ! -f "$path" ] && [ ! -d "$path" ]; then
      notify_failure "källan innehåller något som inte är en vanlig fil eller katalog ($path) – avbryter"
      exit 1
    fi
  done < <(find "$SRC" -xdev -mindepth 1 -print0)
}

manifest_names() {
  local line name
  while IFS= read -r line || [ -n "$line" ]; do
    [ -n "$line" ] || continue
    name="${line#* }"
    name="${name# }"
    name="${name#\*}"
    printf '%s\n' "$name"
  done <"$SRC/SHA256SUMS"
}

verify_manifest() {
  local line hash name count=0
  if [ ! -f "$SRC/SHA256SUMS" ] || [ -L "$SRC/SHA256SUMS" ]; then
    notify_failure "SHA256SUMS saknas eller är inte en vanlig fil i $SRC"; exit 1
  fi
  while IFS= read -r line || [ -n "$line" ]; do
    [ -n "$line" ] || continue
    hash="${line%% *}"
    name="${line#* }"
    name="${name# }"
    name="${name#\*}"
    if [[ ! "$hash" =~ ^[0-9a-fA-F]{64}$ ]]; then
      notify_failure "SHA256SUMS har en rad utan 64 tecken hexadecimal summa"; exit 1
    fi
    case "$name" in
      ''|.|..|*/*|*\\*)
        notify_failure "SHA256SUMS pekar utanför backupkatalogen (\"$name\")"; exit 1 ;;
    esac
    require_safe_name "$name" "Filnamn i SHA256SUMS"
    if [ -L "$SRC/$name" ] || [ ! -f "$SRC/$name" ]; then
      notify_failure "SHA256SUMS listar $name, som inte är en vanlig fil"; exit 1
    fi
    count=$((count + 1))
  done <"$SRC/SHA256SUMS"
  [ "$count" -ge 1 ] || { notify_failure "SHA256SUMS är tom"; exit 1; }
}

# Lista över exakt det träd som ska packas (kataloger med /, filer utan).
# Jämförs med tarbollens innehåll efter packningen, så ett tillagt eller
# borttaget objekt upptäcks även om SHA256SUMS råkar stämma.
snapshot_source() {
  {
    printf '%s/\n' "$NAME"
    ( cd "$SRC" && find . -xdev -mindepth 1 \
        \( -type d -printf '%P/\n' -o -type f -printf '%P\n' \) ) \
      | LC_ALL=C sed "s|^|$NAME/|"
  } | LC_ALL=C sort
}

WORK=""
# H3.6.95: den lokala .part-filen är per körning (pid). Städningen tar bara
# bort den här körningens egen fil, aldrig en annan överförings.
LOCAL_PART=""
cleanup() {
  # Klartext-tarbollen finns bara under körningen.
  if [ -n "$WORK" ] && [ -d "$WORK" ]; then rm -rf -- "$WORK"; fi
  if [ -n "$LOCAL_PART" ] && [ -f "$LOCAL_PART" ]; then rm -f -- "$LOCAL_PART"; fi
}
on_error() {
  local code=$?
  notify_failure "offsite-backup.sh avbröts på rad $LINENO (kod $code)"
  exit "$code"
}
trap cleanup EXIT
trap on_error ERR

# En hemlig fil får inte vara läsbar för grupp/andra. Kontrolleras innan den
# används, så att en slarvig chmod inte tyst skickar med en läcker nyckel.
require_private_file() {
  local file="$1" label="$2" mode
  [ -f "$file" ] || { notify_failure "$label saknas: $file"; exit 1; }
  mode="$(stat -c '%a' "$file")"
  if [ $(( 0$mode & 077 )) -ne 0 ]; then
    notify_failure "$label har för vida rättigheter ($mode): $file – ska vara 600"
    exit 1
  fi
}

# ---------------------------------------------------------------- 1. kontroll
require_source_dir
verify_source_tree
verify_manifest
# H3.6.97: krypteringsmottagaren prövas innan något packas. Utan en giltig
# mottagare skickas aldrig klartext (fail-closed), och ett värde som börjar med
# "-" kan aldrig bli en flagga till age/gpg.
case "$ENCRYPTION" in
  age) require_age_recipient ;;
  gpg) require_gpg_recipient ;;
  *)
    notify_failure "okänt OFFSITE_ENCRYPTION=$ENCRYPTION"
    exit 1
    ;;
esac
# H3.6.93: åldern mäts före överföringen, så en lång lucka syns i journalen
# även om den här körningen sedan misslyckas.
check_offsite_freshness
log "verifierar checksumman för $NAME"
( cd "$SRC" && sha256sum --check --strict --status SHA256SUMS ) \
  || { notify_failure "checksumman stämmer inte för $NAME – inget skickas"; exit 1; }

# ------------------------------------------------------------- 2. packa+kryptera
WORK="$(mktemp -d "${TMPDIR:-/tmp}/sr-offsite.XXXXXXXX")"
chmod 700 "$WORK"
TAR="$WORK/studyreward-$NAME-$STAMP.tar.gz"
snapshot_source >"$WORK/source.list"
tar -C "$ROOT_REAL" -czf "$TAR" "$NAME"
tar -tzf "$TAR" >/dev/null || { notify_failure "tarbollen går inte att läsa"; exit 1; }
# S-11: ändras en källfil efter den första kontrollen fångas det här. Inget
# skickas förrän källan och tarbollen stämmer med manifestet.
( cd "$SRC" && sha256sum --check --strict --status SHA256SUMS ) \
  || { notify_failure "källan ändrades under packningen – inget skickas"; exit 1; }
tar -tzf "$TAR" | LC_ALL=C sort >"$WORK/tar.list"
if ! cmp -s "$WORK/tar.list" "$WORK/source.list"; then
  notify_failure "tarbollen innehåller inte exakt källans filer – inget skickas"
  exit 1
fi
SUM="$(sha256sum "$TAR" | cut -d' ' -f1)"

case "$ENCRYPTION" in
  age)
    command -v age >/dev/null || { notify_failure "age saknas (apt install age)"; exit 1; }
    [ -n "${AGE_RECIPIENT:-}" ] || { notify_failure "AGE_RECIPIENT saknas – vägrar skicka klartext"; exit 1; }
    ENC="$TAR.age"
    age --encrypt --recipient "$AGE_RECIPIENT" --output "$ENC" "$TAR"
    ;;
  gpg)
    command -v gpg >/dev/null || { notify_failure "gpg saknas"; exit 1; }
    [ -n "${GPG_RECIPIENT:-}" ] || { notify_failure "GPG_RECIPIENT saknas – vägrar skicka klartext"; exit 1; }
    # GNUPGHOME ligger i StateDirectory (skrivbar), aldrig i $HOME.
    install -d -m 700 "$GNUPGHOME"
    ENC="$TAR.gpg"
    gpg --batch --yes --trust-model always --recipient "$GPG_RECIPIENT" \
      --output "$ENC" --encrypt "$TAR"
    ;;
  *)
    notify_failure "okänt OFFSITE_ENCRYPTION=$ENCRYPTION"
    exit 1
    ;;
esac
rm -f -- "$TAR"
ENC_NAME="$(basename "$ENC")"
require_safe_name "$ENC_NAME" "Namnet på den krypterade filen"
ENC_SIZE="$(wc -c <"$ENC" | tr -d ' ')"
ENC_SUM="$(sha256sum "$ENC" | cut -d' ' -f1)"
log "krypterad kopia: $ENC_NAME ($ENC_SUM)"

# ---------------------------------------------------------------- 3. överför
PULL="$WORK/pulled.bin"
verify_pulled() {
  # M-04/M-05: läs tillbaka innehållet och jämför hash, inte storlek.
  # H3.6.95: returnerar i stället för att avsluta, så att anroparen kan ta bort
  # den felaktiga kopian innan den rapporterar felet.
  local pulled_sum
  pulled_sum="$(sha256sum "$PULL" | cut -d' ' -f1)"
  [ "$pulled_sum" = "$ENC_SUM" ] || return 1
  log "tillbakaläst kopia verifierad med SHA-256"
  return 0
}

case "$TRANSPORT" in
  ssh)
    [ -n "${OFFSITE_SSH_HOST:-}" ] \
      || { notify_failure "OFFSITE_SSH_HOST saknas"; exit 1; }
    require_ssh_host "$OFFSITE_SSH_HOST"
    require_remote_dir "${OFFSITE_SSH_DIR:-}" OFFSITE_SSH_DIR
    require_private_file "$SSH_KEY_FILE" "OFFSITE_SSH_KEY_FILE"
    require_private_file "$KNOWN_HOSTS_FILE" "OFFSITE_SSH_KNOWN_HOSTS"
    # M-05: ingen accept-new. En okänd eller ändrad host-nyckel avbryter.
    # Nyckelvägarna skickas som egna argument (ingen orddelning), och "--"
    # hindrar värden från att tolkas som flaggor.
    SSH_BASE=(ssh -o BatchMode=yes -i "$SSH_KEY_FILE" -o IdentitiesOnly=yes
      -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$KNOWN_HOSTS_FILE")

    # 1) Skapa katalogen. Kommandosträngen är fast text; katalognamnet läses
    #    från stdin och expanderas som "$d" – aldrig som kod.
    printf '%s\n' "$OFFSITE_SSH_DIR" \
      | "${SSH_BASE[@]}" -- "$OFFSITE_SSH_HOST" \
        'set -eu; IFS= read -r d; mkdir -p -- "$d"; chmod 700 -- "$d"'

    # 2) Skicka den krypterade filen: katalog, namn och storlek som tre rader,
    #    därefter innehållet. En avbruten överföring lämnar bara
    #    .<namn>.part.<pid> – det färdiga namnet skapas först när storleken
    #    stämmer. H3.6.95: delnamnet är per process (två körningar kan aldrig
    #    skriva i samma .part), en trap tar bort den egna delen vid avbrott, och
    #    delar för samma backup som är äldre än 60 minuter städas. En aktiv
    #    överföring är yngre och rörs inte.
    { printf '%s\n' "$OFFSITE_SSH_DIR"; printf '%s\n' "$ENC_NAME"; printf '%s\n' "$ENC_SIZE"; cat -- "$ENC"; } \
      | "${SSH_BASE[@]}" -- "$OFFSITE_SSH_HOST" \
        'set -eu; IFS= read -r d; IFS= read -r n; IFS= read -r s; if [ -e "$d/$n" ]; then echo "finns redan: $n" >&2; exit 3; fi; find "$d" -maxdepth 1 -name ".$n.part.*" -mmin +60 -exec rm -f -- {} + 2>/dev/null || true; p="$d/.$n.part.$$"; cleanup_part() { rm -f -- "$p"; }; trap cleanup_part EXIT HUP INT TERM; cat > "$p"; got=$(wc -c < "$p" | tr -d " "); if [ "$got" != "$s" ]; then echo "fel storlek: $got != $s" >&2; exit 4; fi; mv -- "$p" "$d/$n"; chmod 600 -- "$d/$n"'

    # 3) Hämta hem det som faktiskt ligger där och jämför SHA-256 lokalt.
    printf '%s\n' "$OFFSITE_SSH_DIR" "$ENC_NAME" \
      | "${SSH_BASE[@]}" -- "$OFFSITE_SSH_HOST" \
        'set -eu; IFS= read -r d; IFS= read -r n; exec cat -- "$d/$n"' >"$PULL"
    if ! verify_pulled; then
      # 4) Ta bort den felaktiga kopian. Namnet skickas på stdin och kommandot
      #    är fast text. Det kan bara ta bort den fil den här körningen just
      #    skapade: namnet innehåller körningens tidsstämpel och fick inte
      #    finnas före överföringen (steg 2 avbryter då med kod 3).
      printf '%s\n' "$OFFSITE_SSH_DIR" "$ENC_NAME" \
        | "${SSH_BASE[@]}" -- "$OFFSITE_SSH_HOST" \
          'set -eu; IFS= read -r d; IFS= read -r n; rm -f -- "$d/$n"' || true
      notify_failure "innehållet som lästes tillbaka matchar inte ($ENC_NAME) – kopian togs bort"
      exit 1
    fi
    ;;
  rclone)
    command -v rclone >/dev/null || { notify_failure "rclone saknas"; exit 1; }
    require_rclone_remote
    require_private_file "$RCLONE_CONFIG" "RCLONE_CONFIG"
    rclone copyto --immutable "$ENC" "$OFFSITE_RCLONE_REMOTE/$ENC_NAME"
    rclone cat "$OFFSITE_RCLONE_REMOTE/$ENC_NAME" >"$PULL"
    verify_pulled
    ;;
  local)
    require_local_dir "${OFFSITE_LOCAL_DIR:-}" OFFSITE_LOCAL_DIR
    install -d -m 700 "$OFFSITE_LOCAL_DIR"
    # Katalogen kan ha skapats nyss; arbeta mot den fysiska sökvägen så att en
    # länk inte kan bytas in mellan kontrollen och skrivningen.
    LOCAL_DIR_REAL="$(cd -- "$OFFSITE_LOCAL_DIR" && pwd -P)"
    LOCAL_FINAL="$LOCAL_DIR_REAL/$ENC_NAME"
    if [ -e "$LOCAL_FINAL" ] || [ -L "$LOCAL_FINAL" ]; then
      notify_failure "det finns redan en offsite-kopia med namnet $ENC_NAME – skriver inte över"
      exit 1
    fi
    # H3.6.95: gamla delar för samma backup städas (en aktiv överföring är
    # yngre än 60 minuter). Namnet är per process, så ingen annan körnings fil
    # kan träffas.
    find "$LOCAL_DIR_REAL" -maxdepth 1 -type f -name ".$ENC_NAME.part.*" -mmin +60 -delete 2>/dev/null || true
    LOCAL_PART="$LOCAL_DIR_REAL/.$ENC_NAME.part.$$"
    # "--" hindrar en sökväg som börjar med "-" från att bli en flagga.
    install -m 600 -- "$ENC" "$LOCAL_PART"
    PART_SUM="$(sha256sum "$LOCAL_PART" | cut -d' ' -f1)"
    if [ "$PART_SUM" != "$ENC_SUM" ]; then
      notify_failure "den lokala .part-filen stämmer inte med den krypterade kopian – inget OK"
      exit 1
    fi
    sync -- "$LOCAL_PART" 2>/dev/null || true
    mv -n -- "$LOCAL_PART" "$LOCAL_FINAL"
    if [ ! -f "$LOCAL_FINAL" ]; then
      notify_failure "kunde inte byta in $ENC_NAME i $LOCAL_DIR_REAL"
      exit 1
    fi
    LOCAL_PART=""
    cp -- "$LOCAL_FINAL" "$PULL"
    chmod 600 "$PULL"
    if ! verify_pulled; then
      # Bara den fil den här körningen just skapade tas bort.
      rm -f -- "$LOCAL_FINAL"
      notify_failure "innehållet som lästes tillbaka matchar inte ($ENC_NAME) – kopian togs bort"
      exit 1
    fi
    # Behåll en liten manifestrad så en återställning kan hitta rätt kopia.
    if [ -L "$LOCAL_DIR_REAL/MANIFEST" ]; then
      notify_failure "MANIFEST i $LOCAL_DIR_REAL är en symlink – avbryter"
      exit 1
    fi
    printf '%s  %s  %s\n' "$ENC_SUM" "$ENC_NAME" "$NAME" >>"$LOCAL_DIR_REAL/MANIFEST"
    chmod 600 -- "$LOCAL_DIR_REAL/MANIFEST"
    sync -- "$LOCAL_DIR_REAL/MANIFEST" 2>/dev/null || true
    ;;
  *)
    notify_failure "OFFSITE_TRANSPORT måste vara ssh, rclone eller local"
    exit 1
    ;;
esac

log "OK: $ENC_NAME överförd och innehållsverifierad ($TRANSPORT, $ENCRYPTION)"
