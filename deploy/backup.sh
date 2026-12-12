#!/usr/bin/env bash
# StudyReward – schemalagd säkerhetskopiering.
#
# Körs av deploy/studyreward-backup.timer (eller manuellt av root).
# Använder appens befintliga, testade verktyg – ingen egen kopiering av
# db/WAL. VACUUM INTO ger en konsekvent kopia även medan servern kör.
#
# H3.6.98: backupjobbet monterar datakatalogen read-only och skriver bara i den
# separata backupkatalogen (/backup i containern). Skriptet bevisar före varje
# körning att monteringen verkligen är read-only; en skrivbar montering avbryter
# innan någon backup skapas.
#
# H3.6.89:
#   M-02  Samma fil (/etc/studyreward/backup.env) läses av både den
#         schemalagda tjänsten och en manuell körning. Ingen skillnad längre.
#   M-03  KEEP måste vara ett heltal ≥ 1. 0, negativa och icke-numeriska värden
#         avbryter INNAN något raderas. Den nyaste backupen raderas aldrig.
#   M-06  Diskutrymmet kontrolleras före och efter; taket är konfigurerbart.
#   L-03  timeout skickar SIGTERM och dödar efter 30 s; en kvarlämnad
#         engångscontainer städas på vägen ut.
#   L-04  flock hindrar två samtidiga körningar.
#   L-06  Backupkatalogen får rätt ägare (uid/gid 1000) så att både
#         container-jobb och root kan läsa den.
#   Offsite räknas som en del av körningen: utan verifierad, krypterad
#   offsite-kopia skrivs aldrig enbart "OK".
# H3.6.94:
#   Endast en backupkatalog som skapades under den här körningen får
#   verifieras och skickas. En gammal kopia kan aldrig rapporteras som ny,
#   och retention rör aldrig en katalog från den här körningen.
#
# Miljö (i /etc/studyreward/backup.env, läses även manuellt):
#   COMPOSE_DIR  standard /opt/studyreward
#   DATA_DIR     /srv/studyreward-data
#   BACKUP_DIR   /srv/studyreward-backups
#   KEEP         antal backuper att behålla (standard 7, minst 1)
#   OFFSITE_ENABLED=1 (standard) – kräver konfigurerad offsite
#   OFFSITE_ALLOW_LOCAL_ONLY=1 – medvetet undantag: lokal backup godkänns,
#                  men då skrivs "DELVIS" och exit 3, aldrig "OK"
#   DISK_MAX_PERCENT  85   avbryt om disken redan är så full
#   DISK_WARN_PERCENT 80   varning i logg och larm, körningen fortsätter
#   DISK_ALERT_PERCENT 90  larm efter körningen; inget OK skrivs
#   DISK_CRITICAL_PERCENT 95  hård gräns efter körningen (larm, exit 1)
#   BACKUP_STALE_HOURS 26  varna när den nyaste backupen är äldre
#   DRILL_MARKER  /var/lib/studyreward-offsite/restore-drill.last
#   DRILL_WARN_DAYS 90 / DRILL_ALERT_DAYS 180  ålder på återställningsövningen
#   ALERT_WEBHOOK_URL  webhook som får ett JSON-larm vid fel (valfritt)
#
# Utdata: en rad per steg, och "OK" först när allt är verifierat inklusive
# offsite. Vid minsta fel skrivs inget OK – skriptet larmar och avslutar
# med nollskild kod.
set -Eeuo pipefail
umask 077

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=deploy/lib/alert-json.sh
. "$SCRIPT_DIR/lib/alert-json.sh" || { echo "FEL: deploy/lib/alert-json.sh saknas" >&2; exit 1; }

# M-02: läs samma konfiguration som systemd-tjänsten. Utan detta använde en
# manuell körning andra värden än den schemalagda, och offsite kunde se ut att
# vara "avstängt" i ett test fast det var påslaget i drift.
BACKUP_ENV_FILE="${BACKUP_ENV_FILE:-/etc/studyreward/backup.env}"
if [ -r "$BACKUP_ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  . "$BACKUP_ENV_FILE"
  set +a
fi

COMPOSE_DIR="${COMPOSE_DIR:-/opt/studyreward}"
DATA_DIR="${DATA_DIR:-/srv/studyreward-data}"
BACKUP_DIR="${BACKUP_DIR:-/srv/studyreward-backups}"
KEEP="${KEEP:-7}"
DISK_MAX_PERCENT="${DISK_MAX_PERCENT:-85}"
# H3.6.93: två larmnivåer enligt docs/monitoring.md. Varningen på 80 % ska
# komma innan disken är full, inte först när jobbet redan har stoppats.
DISK_WARN_PERCENT="${DISK_WARN_PERCENT:-80}"
DISK_ALERT_PERCENT="${DISK_ALERT_PERCENT:-90}"
DISK_CRITICAL_PERCENT="${DISK_CRITICAL_PERCENT:-95}"
# H3.6.93: ett schema som aldrig körs syns inte i journalen. Jobbet
# kontrollerar därför åldern på den nyaste backupen och på den senaste
# återställningsövningen, och larmar utan att avbryta.
BACKUP_STALE_HOURS="${BACKUP_STALE_HOURS:-26}"
DRILL_MARKER="${DRILL_MARKER:-/var/lib/studyreward-offsite/restore-drill.last}"
DRILL_WARN_DAYS="${DRILL_WARN_DAYS:-90}"
DRILL_ALERT_DAYS="${DRILL_ALERT_DAYS:-180}"
OFFSITE_ENABLED="${OFFSITE_ENABLED:-1}"
OFFSITE_ALLOW_LOCAL_ONLY="${OFFSITE_ALLOW_LOCAL_ONLY:-0}"
ALERT_WEBHOOK_URL="${ALERT_WEBHOOK_URL:-}"
# H3.6.90: - i stället för :- så att ett uttryckligt tomt värde i backup.env
# avvisas av require_id i stället för att tyst bli 1000.
DATA_UID="${DATA_UID-1000}"
DATA_GID="${DATA_GID-1000}"
# S-10 (H3.6.92): tomt värde = standardlåset i BACKUP_DIR. En godtycklig
# sökväg (t.ex. /etc/... i en felskriven backup.env) avvisas längre fram.
LOCK_FILE="${LOCK_FILE:-}"

log() { printf '%s %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }

# S-09: JSON:en byggs av deploy/lib/alert-json.sh. Adressen loggas aldrig,
# och en ogiltig adress ger ett tydligt besked i stället för ett tyst 400.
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
  # Adresser och nyckelvärden tas bort innan texten når loggen eller larmet.
  message="$(redact_secrets "$1")"
  log "FEL: $message"
  logger -t studyreward-backup -p user.err "FEL: $message" 2>/dev/null || true
  send_alert_safely "StudyReward backup FAILED" "$message"
  return 0
}

# H3.6.93: varning är ett larm utan att körningen avbryts. Den används för
# disk 80 %, gammal backup och gammal återställningsövning.
notify_warning() {
  local message
  message="$(redact_secrets "$1")"
  log "VARNING: $message"
  logger -t studyreward-backup -p user.warning "VARNING: $message" 2>/dev/null || true
  send_alert_safely "StudyReward backup WARNING" "$message"
  return 0
}

# L-03: en timeout dödar `docker compose` men inte nödvändigtvis containern.
# Städa engångstjänsten på vägen ut, oavsett hur vi lämnar skriptet.
BACKUP_STARTED=0
cleanup_backup_container() {
  # Städa bara om ett backupjobb faktiskt startades. Ett avbrott i
  # valideringen (t.ex. fel LOCK_FILE) ska inte röra docker alls.
  [ "$BACKUP_STARTED" = "1" ] || return 0
  if [ -d "$COMPOSE_DIR" ] && command -v docker >/dev/null 2>&1; then
    ( cd "$COMPOSE_DIR" && docker compose --profile ops rm --stop --force backup >/dev/null 2>&1 ) || true
  fi
}

on_error() {
  local code=$?
  notify_failure "backup.sh avbröts på rad $LINENO (kod $code)"
  exit "$code"
}
trap cleanup_backup_container EXIT
trap on_error ERR

# ------------------------------------------- H3.6.90: ägare och målkatalog
# DATA_UID/DATA_GID används i en chown som körs som root. Ett tomt värde, en
# flagga ("-R") eller ett flyttal får aldrig nå chown. 0 (root) avvisas av
# samma skäl som i restore.mjs: filer ägda av root kan containern inte läsa.
require_id() {
  local value="$1" name="$2"
  case "$value" in
    ''|*[!0-9]*)
      notify_failure "$name måste vara ett heltal utan tecken (fick \"$value\") – avbryter utan att ändra något"
      exit 1
      ;;
  esac
  if [ "${#value}" -gt 10 ] || [ "$value" -lt 1 ] || [ "$value" -gt 4294967294 ]; then
    notify_failure "$name=$value ligger utanför 1–4294967294 – avbryter utan att ändra något"
    exit 1
  fi
}
require_id "$DATA_UID" DATA_UID
require_id "$DATA_GID" DATA_GID

# H3.6.93: trösklarna används i jämförelser. Ett tomt eller icke-numeriskt
# värde skulle ge ett skriptfel i stället för ett larm, så det avvisas här.
require_percent() {
  local value="$1" name="$2"
  case "$value" in
    ''|*[!0-9]*)
      notify_failure "$name måste vara ett heltal 1–100 (fick \"$value\") – avbryter"
      exit 1
      ;;
  esac
  if [ "${#value}" -gt 3 ] || [ "$value" -lt 1 ] || [ "$value" -gt 100 ]; then
    notify_failure "$name=$value ligger utanför 1–100 – avbryter"
    exit 1
  fi
}
require_percent "$DISK_WARN_PERCENT" DISK_WARN_PERCENT
require_percent "$DISK_ALERT_PERCENT" DISK_ALERT_PERCENT
require_percent "$DISK_CRITICAL_PERCENT" DISK_CRITICAL_PERCENT
if [ "$DISK_WARN_PERCENT" -gt "$DISK_ALERT_PERCENT" ]; then
  notify_failure "DISK_WARN_PERCENT=$DISK_WARN_PERCENT är högre än DISK_ALERT_PERCENT=$DISK_ALERT_PERCENT – avbryter"
  exit 1
fi
case "$BACKUP_STALE_HOURS" in
  ''|*[!0-9]*)
    notify_failure "BACKUP_STALE_HOURS måste vara ett heltal (fick \"$BACKUP_STALE_HOURS\") – avbryter"
    exit 1
    ;;
esac

# ------------------------------------------------- H3.6.92 (S-10): låset
# Låsfilen får bara ligga direkt i BACKUP_DIR. bash kan inte öppna en fil med
# O_NOFOLLOW, så skyddet är i stället: katalogen är 0700 och ägs av root/1000,
# en befintlig symlink eller hårdlänk avvisas, filen skapas exklusivt (O_EXCL)
# och öppnas med >> (aldrig >, så inget trunkeras). Efter öppningen jämförs
# den öppnade filens device:inode med sökvägens – byts filen ut mellan
# kontrollen och öppningen avbryts körningen. Kvarvarande risk: en angripare
# som redan kan skriva i BACKUP_DIR (0700, root/1000) kan byta filen efter
# kontrollen men före flock; då har hen redan samma rättigheter som låset.
prepare_lock() {
  local dir base real_dir real_backup fd_id path_id links
  case "$LOCK_FILE" in
    /*) ;;
    *) notify_failure "LOCK_FILE måste vara en absolut sökväg (fick \"$LOCK_FILE\")"; exit 1 ;;
  esac
  case "/$LOCK_FILE/" in
    */../*) notify_failure "LOCK_FILE får inte innehålla \"..\": $LOCK_FILE"; exit 1 ;;
  esac
  case "$LOCK_FILE" in
    *$'\n'*|*$'\r'*|*[[:cntrl:]]*)
      notify_failure "LOCK_FILE får inte innehålla kontrolltecken"; exit 1 ;;
  esac
  dir="$(dirname -- "$LOCK_FILE")"
  base="$(basename -- "$LOCK_FILE")"
  if [[ ! "$base" =~ ^\.[A-Za-z0-9._-]+\.lock$ ]]; then
    notify_failure "LOCK_FILE måste heta .<namn>.lock (fick \"$base\")"; exit 1
  fi
  [ -d "$dir" ] || { notify_failure "katalogen för LOCK_FILE finns inte: $dir"; exit 1; }
  real_dir="$(cd -- "$dir" && pwd -P)"
  real_backup="$(cd -- "$BACKUP_DIR" && pwd -P)"
  if [ "$real_dir" != "$real_backup" ]; then
    notify_failure "LOCK_FILE måste ligga direkt i BACKUP_DIR ($real_backup), inte i $real_dir"
    exit 1
  fi
  LOCK_FILE="$real_dir/$base"
  if [ -L "$LOCK_FILE" ]; then
    notify_failure "LOCK_FILE är en symlink – avbryter (låset får inte peka någon annanstans)"
    exit 1
  fi
  if [ -e "$LOCK_FILE" ]; then
    if [ ! -f "$LOCK_FILE" ]; then
      notify_failure "LOCK_FILE finns men är inte en vanlig fil: $LOCK_FILE"; exit 1
    fi
    links="$(stat -c '%h' -- "$LOCK_FILE")"
    if [ "$links" != "1" ]; then
      notify_failure "LOCK_FILE har $links hårdlänkar – avbryter (kan vara delad med en annan fil)"
      exit 1
    fi
  else
    ( set -o noclobber; : >"$LOCK_FILE" ) 2>/dev/null \
      || { notify_failure "kan inte skapa låset $LOCK_FILE"; exit 1; }
    chmod 600 -- "$LOCK_FILE"
  fi
  exec 9>>"$LOCK_FILE" || { notify_failure "kan inte öppna låset $LOCK_FILE"; exit 1; }
  fd_id="$(stat -L -c '%d:%i' -- /proc/self/fd/9 2>/dev/null || true)"
  path_id="$(stat -L -c '%d:%i' -- "$LOCK_FILE" 2>/dev/null || true)"
  if [ -z "$fd_id" ] || [ "$fd_id" != "$path_id" ]; then
    notify_failure "låset byttes ut under öppningen – avbryter"; exit 1
  fi
  chmod 600 -- "/proc/self/fd/9" 2>/dev/null || true
  if ! flock --nonblock 9; then
    log "en annan säkerhetskopiering pågår (lås $LOCK_FILE) – hoppar över den här körningen"
    exit 75
  fi
}

# H3.6.91: compose monterar dessa sökvägar läsbara/skrivbara i containern. Ett
# felstavat värde (t.ex. "/") skulle montera en systemkatalog i stället för
# datakatalogen, så de avvisas här innan docker anropas.
for compose_var in STUDYREWARD_DATA_DIR STUDYREWARD_BACKUP_DIR; do
  compose_value="${!compose_var:-}"
  [ -n "$compose_value" ] || continue
  case "$compose_value" in
    /*) ;;
    *)
      notify_failure "$compose_var måste vara en absolut sökväg (fick \"$compose_value\")"
      exit 1
      ;;
  esac
  case "/$compose_value/" in
    */../*)
      notify_failure "$compose_var får inte innehålla \"..\": $compose_value"
      exit 1
      ;;
  esac
  case "$compose_value" in
    /|/etc|/etc/*|/usr|/usr/*|/bin|/bin/*|/sbin|/sbin/*|/lib|/lib/*|/lib64|/lib64/*|/boot|/boot/*|/proc|/proc/*|/sys|/sys/*|/dev|/dev/*|/root|/root/*|/home|/home/*|/run|/run/*|/var|/var/lib|/srv|/opt|/tmp)
      notify_failure "$compose_var=$compose_value är en systemkatalog – välj en egen katalog, t.ex. /srv/studyreward-data"
      exit 1
      ;;
  esac
done

# BACKUP_DIR skapas och chownas som root. En systemkatalog eller en sökväg med
# ".." avvisas innan install/chown körs, så ett fel i backup.env inte kan
# flytta ägandet av /etc eller /.
case "$BACKUP_DIR" in
  /*) ;;
  *)
    notify_failure "BACKUP_DIR måste vara en absolut sökväg (fick \"$BACKUP_DIR\")"
    exit 1
    ;;
esac
case "$BACKUP_DIR" in
  *..*)
    notify_failure "BACKUP_DIR får inte innehålla \"..\": $BACKUP_DIR"
    exit 1
    ;;
  /|/etc|/etc/*|/usr|/usr/*|/bin|/bin/*|/sbin|/sbin/*|/lib|/lib/*|/lib64|/lib64/*|/boot|/boot/*|/proc|/proc/*|/sys|/sys/*|/dev|/dev/*|/root|/root/*|/home|/home/*|/run|/run/*|/var|/var/lib|/srv|/opt|/tmp)
    notify_failure "BACKUP_DIR=$BACKUP_DIR är en systemkatalog – välj en egen katalog, t.ex. /srv/studyreward-backups"
    exit 1
    ;;
esac

# H3.6.95 (LOW-G): DATA_DIR och COMPOSE_DIR hade ingen kontroll. Ett relativt
# värde, en ".."-sökväg eller en systemkatalog kunde få databaskontrollen och
# diskkontrollen att peka på fel ställe. Samma regel som BACKUP_DIR gäller.
require_host_dir() {
  local value="$1" name="$2"
  case "$value" in
    /*) ;;
    *)
      notify_failure "$name måste vara en absolut sökväg (fick \"$value\")"
      exit 1
      ;;
  esac
  case "$value" in
    *$'\n'*|*$'\r'*|*[[:cntrl:]]*)
      notify_failure "$name får inte innehålla kontrolltecken"
      exit 1
      ;;
  esac
  case "/$value/" in
    */../*)
      notify_failure "$name får inte innehålla \"..\": $value"
      exit 1
      ;;
  esac
  case "$value" in
    /|/etc|/etc/*|/usr|/usr/*|/bin|/bin/*|/sbin|/sbin/*|/lib|/lib/*|/lib32|/lib32/*|/lib64|/lib64/*|/boot|/boot/*|/proc|/proc/*|/sys|/sys/*|/dev|/dev/*|/root|/root/*|/home|/home/*|/run|/run/*|/var|/var/lib|/srv|/opt|/tmp)
      notify_failure "$name=$value är en systemkatalog – välj en egen katalog"
      exit 1
      ;;
  esac
  if [ -L "$value" ]; then
    notify_failure "$name är en symlink ($value) – avbryter"
    exit 1
  fi
}

require_host_dir "$DATA_DIR" DATA_DIR
require_host_dir "$COMPOSE_DIR" COMPOSE_DIR
if [ -L "$DATA_DIR/studyreward.db" ]; then
  notify_failure "$DATA_DIR/studyreward.db är en symlink – avbryter"
  exit 1
fi

# H3.6.95 (MEDIUM): compose-filen interpolerar STUDYREWARD_DATA_DIR och
# STUDYREWARD_BACKUP_DIR. Utan dem monterar `docker compose run backup`
# standardkatalogerna medan det här skriptet letar i DATA_DIR/BACKUP_DIR – då
# verifieras och skickas aldrig den nya kopian (och en felmonterad volym kan
# rapporteras som OK). Värdena sätts därför från DATA_DIR/BACKUP_DIR, och ett
# avvikande värde i skalet avvisas i stället för att tyst peka på en annan
# katalog.
if [ -n "${STUDYREWARD_DATA_DIR:-}" ] && [ "$STUDYREWARD_DATA_DIR" != "$DATA_DIR" ]; then
  notify_failure "STUDYREWARD_DATA_DIR=$STUDYREWARD_DATA_DIR skiljer sig från DATA_DIR=$DATA_DIR – avbryter (compose och backupen måste peka på samma katalog)"
  exit 1
fi
if [ -n "${STUDYREWARD_BACKUP_DIR:-}" ] && [ "$STUDYREWARD_BACKUP_DIR" != "$BACKUP_DIR" ]; then
  notify_failure "STUDYREWARD_BACKUP_DIR=$STUDYREWARD_BACKUP_DIR skiljer sig från BACKUP_DIR=$BACKUP_DIR – avbryter (compose och backupen måste peka på samma katalog)"
  exit 1
fi
export STUDYREWARD_DATA_DIR="$DATA_DIR"
export STUDYREWARD_BACKUP_DIR="$BACKUP_DIR"

# ------------------------------------------------------------ M-03: KEEP
case "$KEEP" in
  ''|*[!0-9]*)
    notify_failure "KEEP är inte ett heltal (\"$KEEP\") – avbryter utan att radera något"
    exit 1
    ;;
esac
if [ "$KEEP" -lt 1 ]; then
  notify_failure "KEEP=$KEEP är mindre än 1 – avbryter utan att radera något (den nyaste backupen får aldrig tas bort)"
  exit 1
fi

# ----------------------------------------------------- M-06: diskutrymme
disk_percent() {
  df -P "$1" | awk 'NR==2 { gsub("%", "", $5); print $5 }'
}

require_disk_room() {
  local path="$1" label="$2" limit="$3" pct
  pct="$(disk_percent "$path" || true)"
  case "$pct" in
    ''|*[!0-9]*)
      notify_failure "kunde inte läsa diskutrymmet för $label ($path)"
      exit 1
      ;;
  esac
  if [ "$pct" -ge "$limit" ]; then
    notify_failure "disken för $label är ${pct}% full (gräns ${limit}%) – avbryter innan något skrivs"
    exit 1
  fi
  log "disk $label: ${pct}% använt (gräns ${limit}%)"
}

# H3.6.93: nivåerna efter körningen. 80 % ger en varning, 90 % ger ett larm
# och inget OK. Nästa körning stoppas ändå av DISK_MAX_PERCENT.
check_final_disk() {
  local path="$1" label="$2" final_pct
  final_pct="$(disk_percent "$path" || true)"
  case "$final_pct" in
    ''|*[!0-9]*)
      log "VARNING: kunde inte läsa diskutrymmet för $label efter körningen"
      return 0
      ;;
  esac
  if [ "$final_pct" -ge "$DISK_CRITICAL_PERCENT" ]; then
    notify_failure "disken för $label är ${final_pct}% full efter körningen (kritiskt ${DISK_CRITICAL_PERCENT}%) – åtgärda innan nästa körning"
    return 1
  fi
  if [ "$final_pct" -ge "$DISK_ALERT_PERCENT" ]; then
    notify_failure "disken för $label är ${final_pct}% full efter körningen (larmgräns ${DISK_ALERT_PERCENT}%) – inget OK skrivs"
    return 1
  fi
  if [ "$final_pct" -ge "$DISK_WARN_PERCENT" ]; then
    notify_warning "disken för $label är ${final_pct}% full (varningsgräns ${DISK_WARN_PERCENT}%)"
    return 0
  fi
  log "disk $label efter körningen: ${final_pct}% använt (varning ${DISK_WARN_PERCENT}%, larm ${DISK_ALERT_PERCENT}%)"
  return 0
}

# ------------------------------------------------- H3.6.93: ålder på bevisen
# Ett jobb som inte körs lämnar inga rader i journalen. Därför mäts åldern på
# den nyaste backupkatalogen (mtime) och på den senaste återställningsövningen
# (markörfil). Båda ger en varning – de stoppar aldrig en ny backup.
newest_backup_age_hours() {
  local newest epoch now
  # H3.6.95: bara en katalog med SHA256SUMS är en färdig backup. Ett avbrutet
  # jobb (t.ex. SIGKILL) lämnar en halv clean--katalog; den får inte dölja att
  # schemat har missats.
  newest="$(find "$BACKUP_DIR" -maxdepth 1 -type d -name 'clean-*' \
    -exec test -f '{}/SHA256SUMS' \; -printf '%T@\n' 2>/dev/null \
    | LC_ALL=C sort -n | tail -n 1)"
  [ -n "$newest" ] || return 1
  epoch="${newest%%.*}"
  now="$(date +%s)"
  printf '%s' "$(( (now - epoch) / 3600 ))"
}

check_backup_freshness() {
  local age
  if ! age="$(newest_backup_age_hours)"; then
    log "ingen tidigare backup finns – ålderskontrollen hoppas över"
    return 0
  fi
  if [ "$age" -ge "$BACKUP_STALE_HOURS" ]; then
    notify_warning "den nyaste backupen är ${age} timmar gammal (gräns ${BACKUP_STALE_HOURS} h) – det schemalagda jobbet har missats"
  else
    log "nyaste backupen är ${age} timmar gammal (gräns ${BACKUP_STALE_HOURS} h)"
  fi
  return 0
}

check_restore_drill() {
  local marker="$DRILL_MARKER" stamp epoch now days
  if [ ! -e "$marker" ]; then
    notify_warning "ingen återställningsövning är registrerad ($marker saknas) – se docs/backup-restore-drill.md"
    return 0
  fi
  if [ -L "$marker" ] || [ ! -f "$marker" ]; then
    notify_warning "återställningsmarkören är inte en vanlig fil: $marker"
    return 0
  fi
  stamp="$(head -n 1 -- "$marker" 2>/dev/null | tr -d '\r' || true)"
  if [[ ! "$stamp" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
    notify_warning "återställningsmarkören har okänt datumformat (väntar ÅÅÅÅ-MM-DD)"
    return 0
  fi
  epoch="$(date -u -d "$stamp" +%s 2>/dev/null || true)"
  if [ -z "$epoch" ]; then
    notify_warning "återställningsmarkörens datum kan inte tolkas: $stamp"
    return 0
  fi
  now="$(date -u +%s)"
  days=$(( (now - epoch) / 86400 ))
  if [ "$days" -ge "$DRILL_ALERT_DAYS" ]; then
    notify_warning "återställningsövningen är ${days} dagar gammal (kritisk gräns ${DRILL_ALERT_DAYS}) – kör en ny övning"
  elif [ "$days" -ge "$DRILL_WARN_DAYS" ]; then
    notify_warning "återställningsövningen är ${days} dagar gammal (varningsgräns ${DRILL_WARN_DAYS})"
  else
    log "återställningsövningen är ${days} dagar gammal (gräns ${DRILL_WARN_DAYS}/${DRILL_ALERT_DAYS})"
  fi
  return 0
}

# L-06: katalogen ska ägas av uid 1000 så att både container-jobbet och root
# kan läsa den, och så att en ny container inte möts av root-ägda filer.
if [ ! -d "$BACKUP_DIR" ]; then
  install -d -m 700 "$BACKUP_DIR"
fi
if ! chown "$DATA_UID:$DATA_GID" -- "$BACKUP_DIR" 2>/dev/null; then
  log "VARNING: kunde inte sätta ägare $DATA_UID:$DATA_GID på $BACKUP_DIR (kör som root för att rätta det)"
fi

# H3.6.97: en backupkatalog som är läsbar för grupp eller andra kan avslöja
# hela användardatabasen och alla uppladdningar. H3.6.96 gav bara en varning
# och fortsatte; nu avbryts körningen före docker, verifiering och offsite, så
# inget OK kan skrivas för en katalog som inte är privat. Ägaren kontrolleras
# när skriptet körs som root – den enda roll som kan rätta en felaktig ägare.
require_private_backup_dir() {
  local mode owner
  [ -d "$BACKUP_DIR" ] || { notify_failure "BACKUP_DIR finns inte: $BACKUP_DIR"; exit 1; }
  if [ -L "$BACKUP_DIR" ]; then
    notify_failure "BACKUP_DIR är en symlink ($BACKUP_DIR) – avbryter"
    exit 1
  fi
  mode="$(stat -c '%a' -- "$BACKUP_DIR" 2>/dev/null || true)"
  case "$mode" in
    ''|*[!0-7]*)
      notify_failure "kunde inte läsa behörigheterna för BACKUP_DIR ($BACKUP_DIR)"
      exit 1
      ;;
  esac
  if [ $(( 0$mode & 077 )) -ne 0 ]; then
    notify_failure "BACKUP_DIR=$BACKUP_DIR har behörigheterna $mode – grupp och andra får inte ha åtkomst (kräver 700). Inget OK skrivs."
    exit 1
  fi
  if [ "$(id -u)" = "0" ]; then
    owner="$(stat -c '%u:%g' -- "$BACKUP_DIR" 2>/dev/null || true)"
    if [ "$owner" != "$DATA_UID:$DATA_GID" ]; then
      notify_failure "BACKUP_DIR=$BACKUP_DIR ägs av $owner men ska ägas av $DATA_UID:$DATA_GID – avbryter"
      exit 1
    fi
  fi
  log "backupkatalogen är privat (mode $mode, ägare ${owner:-ej kontrollerad})"
}
require_private_backup_dir

# ------------------------------------------------------------- L-04: lås
LOCK_FILE="${LOCK_FILE:-$BACKUP_DIR/.studyreward-backup.lock}"
prepare_lock

# H3.6.93: åldern kontrolleras efter låset (en överlappande körning ska inte
# larma) och före docker, så att en missad vecka syns även om jobbet sedan
# avbryts.
check_backup_freshness
check_restore_drill

command -v docker >/dev/null || { notify_failure "docker saknas"; exit 1; }
[ -f "$DATA_DIR/studyreward.db" ] || { notify_failure "hittar ingen databas i $DATA_DIR"; exit 1; }
[ -d "$COMPOSE_DIR" ] || { notify_failure "hittar inte $COMPOSE_DIR"; exit 1; }

# H3.7.01: appen och backupjobbet delar värdens RAM. Jobbet har eget tak
# (mem_limit 1792m) och tmpfs 1280m, men ett höjt tmpfs utan höjt tak dödar
# verifieringen med OOM. Samma två kontroller körs även inne i jobbet
# (scripts/ops-preflight.mjs); här avbryts körningen innan docker startas.
require_memory_budget() {
  local app_mb="${APP_MEM_LIMIT_MB:-1024}"
  local ops_mb="${OPS_MEM_LIMIT_MB:-1792}"
  local tmpfs_raw="${STUDYREWARD_BACKUP_TMPFS_SIZE:-1280m}"
  local tmpfs_mb total_kb total_mb
  case "$app_mb" in ''|*[!0-9]*) notify_failure "APP_MEM_LIMIT_MB måste vara ett heltal (fick \"$app_mb\")"; exit 1 ;; esac
  case "$ops_mb" in ''|*[!0-9]*) notify_failure "OPS_MEM_LIMIT_MB måste vara ett heltal (fick \"$ops_mb\")"; exit 1 ;; esac
  tmpfs_mb="${tmpfs_raw%[mM]}"
  case "$tmpfs_raw" in
    *[gG]) tmpfs_mb=$(( ${tmpfs_raw%[gG]} * 1024 )) ;;
  esac
  case "$tmpfs_mb" in
    ''|*[!0-9]*)
      notify_failure "STUDYREWARD_BACKUP_TMPFS_SIZE måste se ut som 1280m eller 2g (fick \"$tmpfs_raw\")"
      exit 1
      ;;
  esac
  if [ "$ops_mb" -lt $(( tmpfs_mb + 512 )) ]; then
    notify_failure "tmpfs ${tmpfs_mb} MiB + 512 MiB Node ryms inte i ops-taket ${ops_mb} MiB – höj OPS_MEM_LIMIT_MB och mem_limit i compose"
    exit 1
  fi
  if [ -r /proc/meminfo ]; then
    total_kb="$(awk '/^MemTotal:/ { print $2 }' /proc/meminfo 2>/dev/null || true)"
    case "$total_kb" in
      ''|*[!0-9]*)
        log "VARNING: kunde inte läsa värdens minne – budgeten är inte kontrollerad"
        return 0
        ;;
    esac
    total_mb=$(( total_kb / 1024 ))
    if [ $(( app_mb + ops_mb )) -gt "$total_mb" ]; then
      notify_failure "app ${app_mb} MiB + ops ${ops_mb} MiB överstiger värdens ${total_mb} MiB – avbryter innan docker startas"
      exit 1
    fi
    log "minnesbudget: app ${app_mb} MiB + ops ${ops_mb} MiB inom värdens ${total_mb} MiB; tmpfs ${tmpfs_mb} MiB"
  fi
}
require_memory_budget

require_disk_room "$DATA_DIR" "data" "$DISK_MAX_PERCENT"
require_disk_room "$BACKUP_DIR" "backup" "$DISK_MAX_PERCENT"

cd "$COMPOSE_DIR"

# H3.6.98: compose-filen monterar datakatalogen :ro i backupjobbet, men en
# felredigerad compose-fil eller en override kan göra den skrivbar igen. Därför
# prövas monteringen i den riktiga containern före varje körning: en lyckad
# skrivning ger exit 9 och avbryter hela jobbet. En trasig container (t.ex. ett
# image som ännu inte byggts) ger bara en varning – själva backupen misslyckas
# då ändå och rapporteras som fel.
require_readonly_source_mount() {
  local rc=0
  log "kontrollerar att datakatalogen är skrivskyddad i backupjobbet"
  BACKUP_STARTED=1
  timeout --signal=TERM --kill-after=10 120 docker compose --profile ops run --rm --no-deps backup \
    node -e 'const fs=require("node:fs");const p="/var/lib/studyreward/.studyreward-write-probe";try{fs.writeFileSync(p,"x",{flag:"wx"});fs.unlinkSync(p);process.exit(9);}catch(e){process.exit(0);}' \
    || rc=$?
  if [ "$rc" -eq 9 ]; then
    notify_failure "datakatalogen är SKRIVBAR i backupjobbet (mount :ro saknas) – avbryter innan någon backup skapas"
    exit 1
  fi
  if [ "$rc" -ne 0 ]; then
    log "VARNING: kunde inte pröva skrivskyddet i backupjobbet (kod $rc) – fortsätter, men monteringen är inte bevisad"
  else
    log "datakatalogen är skrivskyddad i backupjobbet"
  fi
}
require_readonly_source_mount

# H3.6.94: kom ihåg vilka backuper som fanns före körningen. Utan listan
# kunde ett jobb som inte skapade någon ny katalog (t.ex. fel volymmontering)
# verifiera, skicka och rapportera en gammal backup som OK.
declare -A BACKUPS_BEFORE=()
while IFS= read -r existing; do
  if [ -n "$existing" ]; then BACKUPS_BEFORE["$existing"]=1; fi
done < <(find "$BACKUP_DIR" -maxdepth 1 -type d -name 'clean-*' -printf '%f\n' 2>/dev/null || true)

# H3.7.00: backupjobbet har eget minnestak (1792 MiB) och högst en kärna,
# så det kan inte tränga ut appen. Hälsan läses ändå före och efter, så en
# redan sjuk app syns i larmet och en påverkan från jobbet inte kan förbli
# oupptäckt. En sjuk app stoppar aldrig en backup – en backup är viktigare.
check_app_health() {
  local phase="$1" status
  status="$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' studyreward-app 2>/dev/null || true)"
  case "$status" in
    healthy|none) log "appens hälsa $phase: $status" ;;
    '') log "VARNING: kunde inte läsa appens hälsa $phase (container saknas?)" ;;
    *) notify_warning "appen är $status $phase – backupen fortsätter med cpus 1.0 och eget minnestak" ;;
  esac
}

check_app_health "före backupen"
log "skapar säkerhetskopia (VACUUM INTO via scripts/backup.mjs)"
BACKUP_STARTED=1
timeout --signal=TERM --kill-after=30 900 docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --data-dir /var/lib/studyreward --backup-dir /backup --keep "$KEEP"

# H3.6.94: bara en katalog som skapades under den här körningen får
# verifieras och skickas. Den nyaste väljs med högsta tidsstämpeln i namnet,
# men bara bland de nya katalogerna.
newest=""
declare -A NEW_BACKUPS=()
while IFS= read -r name; do
  [ -n "$name" ] || continue
  [ -z "${BACKUPS_BEFORE[$name]:-}" ] || continue
  NEW_BACKUPS["$name"]=1
  newest="$name"
done < <(find "$BACKUP_DIR" -maxdepth 1 -type d -name 'clean-*' -printf '%f\n' 2>/dev/null | LC_ALL=C sort)
if [ -z "$newest" ]; then
  notify_failure "ingen ny backupkatalog skapades under körningen (inga nya clean-* i $BACKUP_DIR) – en gammal kopia verifieras aldrig som ny"
  exit 1
fi
[ -f "$BACKUP_DIR/$newest/SHA256SUMS" ] || { notify_failure "SHA256SUMS saknas i $newest"; exit 1; }

# 1) Checksumman kontrolleras på värden, oberoende av containern.
log "kontrollerar SHA256SUMS för $newest"
( cd "$BACKUP_DIR/$newest" && sha256sum --check --strict --status SHA256SUMS ) \
  || { notify_failure "checksumman stämmer inte för $newest"; exit 1; }

# 2) Full verifiering med appens eget verktyg: SQLite integrity, tabeller,
#    uploads-arkiv. Read-only – rör varken live-databasen eller backupen.
log "verifierar backupen (integritet, tabeller, uppladdningar)"
timeout --signal=TERM --kill-after=30 300 docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify "/backup/$newest"
check_app_health "efter verifieringen"

# 3) Offsite (krypterad kopia). Standard är PÅ: en lokal kopia som aldrig
#    lämnar maskinen är inte en färdig säkerhetskopia.
DELVIS=0
if [ "$OFFSITE_ENABLED" = "1" ]; then
  log "skickar offsite"
  # S-11: tala om vilken katalog som är tillåten rot, så offsite-skriptet kan
  # avvisa en källa som ligger någon annanstans.
  OFFSITE_BACKUP_ROOT="$BACKUP_DIR" bash "$COMPOSE_DIR/deploy/offsite-backup.sh" "$BACKUP_DIR/$newest"
elif [ "$OFFSITE_ALLOW_LOCAL_ONLY" = "1" ]; then
  log "VARNING: OFFSITE_ENABLED=0 och OFFSITE_ALLOW_LOCAL_ONLY=1 – endast lokal kopia"
  DELVIS=1
else
  notify_failure "OFFSITE_ENABLED=$OFFSITE_ENABLED men offsite är inte tillåtet att hoppa över (sätt OFFSITE_ALLOW_LOCAL_ONLY=1 om du medvetet vill köra utan)"
  exit 1
fi

# 4) Retention: först när den nya backupen är verifierad (och offsite klar)
#    tas äldre bort. Nyaste raderas aldrig.
mapfile -t old < <(find "$BACKUP_DIR" -maxdepth 1 -type d -name 'clean-*' -printf '%f\n' | LC_ALL=C sort -r | tail -n +$((KEEP + 1)))
for dir in "${old[@]:-}"; do
  [ -n "$dir" ] || continue
  if [ "$dir" = "$newest" ]; then
    log "VÄGRAR ta bort den nyaste backupen $dir"
    continue
  fi
  if [ -n "${NEW_BACKUPS[$dir]:-}" ]; then
    log "VÄGRAR ta bort en backup som skapades i den här körningen: $dir"
    continue
  fi
  case "$dir" in
    clean-*)
      rm -rf -- "${BACKUP_DIR:?}/$dir"
      log "tog bort gammal backup $dir (behåller $KEEP)"
      ;;
  esac
done

# 5) M-06/H3.6.93: kontrollera diskutrymmet även efter skrivningen.
#    Varning vid 80 %, larm vid 90 % (inget OK) och hård gräns vid 95 %.
check_final_disk "$BACKUP_DIR" "backup" || exit 1
check_final_disk "$DATA_DIR" "data" || exit 1

if [ "$DELVIS" = "1" ]; then
  log "DELVIS: $newest är verifierad lokalt, men ingen offsite-kopia finns (medvetet undantag)"
  exit 3
fi

log "OK: $newest är verifierad lokalt och i krypterad offsite-kopia"
