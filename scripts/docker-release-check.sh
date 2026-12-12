#!/usr/bin/env bash
# StudyReward – Docker-publiceringsprov (H3.7.09, H3.7.12)
#
# Det här skriptet är den körbara formen av docs/docker-runtime-test.md avsnitt
# 10. Det bevisar Docker-checklistan på en maskin som har Docker: compose
# config, build, health/readiness, runtime-gränser, tmpfs/cgroup, SIGTERM,
# betalningsspärr (PAYMENTS_ENABLED=0), e-postberedskap, backup och restore med
# 300 MB databas + 600 MB uppladdningar, kontrollerad OOM och kontrollerad
# ENOSPC.
#
# H3.7.12: två prober med olika syfte prövas separat. Docker-healthchecken
# använder /api/ready (databasfråga) och Caddy använder /api/health (liveness).
# Ett prov som använder fel endpoint ska bli FAIL, inte PASS.
#
# Användning:
#   scripts/docker-release-check.sh            # DRY-RUN: bara miljökontroll
#   scripts/docker-release-check.sh --run      # kör hela provet
#   scripts/docker-release-check.sh --help
#
# Miljövariabler:
#   SR_CHECK_PORT        hostport för appen (standard 18080)
#   SR_CHECK_PROJECT     compose-projektnamn (standard sr-docker-check)
#   SR_CHECK_IMAGE       image-tagg (standard studyreward:check, aldrig :local)
#   SR_CHECK_WORK        bas för tillfälliga kataloger (standard $TMPDIR)
#
# Returkoder (samma betydelse i dry-run och i --run):
#   0  allt som kördes blev PASS (i dry-run: miljön är redo)
#   2  felaktig användning (okänd flagga, fel katalog)
#   3  BLOCKED: Docker, disk, minne eller compose-version räcker inte
#   4  ett prov blev FAIL
#   5  städningen misslyckades (resurser kan ligga kvar)
#
# Säkerhet:
#   * Provet körs bara i kataloger som skriptet själv skapar med mktemp under
#     $SR_CHECK_WORK/$TMPDIR. Produktionens data- och backupkataloger
#     (/srv/studyreward-*, /opt/studyreward, /etc/studyreward) rörs aldrig.
#   * Compose-filen och env-filen kopieras till den tillfälliga katalogen, så
#     att containernamnet blir sr-check-app och env-filen blir testvärden.
#   * Ingen riktig användardata används. Konton, databas och uppladdningar är
#     syntetiska och skapas i den tillfälliga katalogen.
#   * Städningen tar bort exakt de sökvägar och containrar som skriptet har
#     registrerat i OWNED_*. Inget annat.
#   * Utan --run körs inga kommandon som ändrar något. Skriptet skriver då bara
#     ut planen och miljökontrollen.
#   * Saknas Docker, disk eller minne avbryts provet med kod 3 (fail-closed).
#     Ett saknat prov blir BLOCKED, aldrig PASS.

set -uo pipefail

readonly EXIT_OK=0
readonly EXIT_USAGE=2
readonly EXIT_BLOCKED=3
readonly EXIT_FAIL=4
readonly EXIT_CLEANUP=5

readonly SCRIPT_NAME="${0##*/}"
readonly ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

RUN=0
PORT="${SR_CHECK_PORT:-18080}"
PROJECT="${SR_CHECK_PROJECT:-sr-docker-check}"
IMAGE="${SR_CHECK_IMAGE:-studyreward:check}"
APP_CONTAINER="sr-check-app"
OOM_CONTAINER="sr-check-oom"
BASE="${SR_CHECK_WORK:-${TMPDIR:-/tmp}}"

WORK=""
COMPOSE=""
OVERRIDE=""
DATA_DIR=""
BACKUP_DIR=""
ENV_FILE=""

PASS_N=0
FAIL_N=0
BLOCKED_N=0

OWNED_CONTAINERS=()
OWNED_DIRS=()

# ------------------------------------------------------------------- utskrift

log() { printf '%s\n' "$*"; }
section() { printf '\n== %s ==\n' "$*"; }

pass() {
  PASS_N=$((PASS_N + 1))
  printf 'PASS     %s – %s\n' "$1" "$2"
}

fail() {
  FAIL_N=$((FAIL_N + 1))
  printf 'FAIL     %s – %s\n' "$1" "$2"
}

blocked() {
  BLOCKED_N=$((BLOCKED_N + 1))
  printf 'BLOCKED  %s – %s\n' "$1" "$2"
}

usage() {
  cat <<EOF
Användning: $SCRIPT_NAME [--run] [--help]

  (inget)   DRY-RUN: kontrollerar miljön och skriver ut provplanen.
  --run     Kör hela Docker-provet. Kräver Docker, Compose 2.24+, ~6 GiB ledig
            disk och minst 3328 MiB tillgängligt minne.
  --help    Visa den här texten.

Returkoder: 0 PASS/redo, 2 fel användning, 3 BLOCKED, 4 FAIL, 5 städning.
Läs docs/docker-runtime-test.md innan du kör --run på en delad maskin.
EOF
}

die_usage() {
  printf 'FEL: %s\n' "$*" >&2
  usage >&2
  exit "$EXIT_USAGE"
}

# --------------------------------------------------------------------- städning

# Tar bort de containrar och kataloger som skriptet har skapat. Varje sökväg
# kontrolleras mot den tillfälliga arbetskatalogen innan den tas bort, så att en
# felaktig variabel aldrig kan peka på produktion.
cleanup() {
  local problems=0

  if [ "$RUN" -eq 1 ]; then
    if [ -n "$COMPOSE" ] && [ -f "$COMPOSE" ]; then
      COMPOSE_PROJECT_NAME="$PROJECT" \
      STUDYREWARD_DATA_DIR="$DATA_DIR" \
      STUDYREWARD_BACKUP_DIR="$BACKUP_DIR" \
        docker compose -f "$COMPOSE" -f "$OVERRIDE" --profile ops down -v --remove-orphans \
        >/dev/null 2>&1 || problems=$((problems + 1))
    fi
    local name
    for name in "${OWNED_CONTAINERS[@]:-}"; do
      [ -n "$name" ] || continue
      docker rm -f "$name" >/dev/null 2>&1 || true
    done
  fi

  local dir
  for dir in "${OWNED_DIRS[@]:-}"; do
    [ -n "$dir" ] || continue
    case "$dir" in
      "$WORK"|"$WORK"/*) ;;
      *) printf 'FEL: vägrar ta bort %s (utanför arbetskatalogen)\n' "$dir" >&2; problems=$((problems + 1)); continue ;;
    esac
    case "$dir" in
      /|/srv|/srv/*|/opt|/opt/*|/etc|/etc/*|"$ROOT"|"$ROOT"/*)
        printf 'FEL: vägrar ta bort skyddad sökväg %s\n' "$dir" >&2
        problems=$((problems + 1))
        continue
        ;;
    esac
    rm -rf -- "$dir" || problems=$((problems + 1))
  done

  if [ -n "$WORK" ] && [ -d "$WORK" ]; then
    case "$WORK" in
      "$BASE"/sr-docker-check.*) rm -rf -- "$WORK" || problems=$((problems + 1)) ;;
      *) printf 'FEL: oväntad arbetskatalog %s\n' "$WORK" >&2; problems=$((problems + 1)) ;;
    esac
  fi

  return "$problems"
}

on_exit() {
  local code=$?
  # INT och TERM följs av EXIT; städa bara en gång.
  if [ "${CLEANED:-0}" -eq 1 ]; then exit "$code"; fi
  CLEANED=1
  if [ "$RUN" -eq 1 ]; then
    section "städning"
    if cleanup; then
      log "OK: tillfälliga containrar, volymer och kataloger är borta."
    else
      log "FEL: städningen lyckades inte. Kontrollera docker ps -a och $BASE manuellt."
      [ "$code" -eq 0 ] && code=$EXIT_CLEANUP
    fi
  fi
  exit "$code"
}

# ------------------------------------------------------------------- verktyg

have() { command -v "$1" >/dev/null 2>&1; }

compose() {
  COMPOSE_PROJECT_NAME="$PROJECT" \
  STUDYREWARD_DATA_DIR="$DATA_DIR" \
  STUDYREWARD_BACKUP_DIR="$BACKUP_DIR" \
  STUDYREWARD_TAG="check" \
    docker compose -f "$COMPOSE" -f "$OVERRIDE" "$@"
}

free_kib() { df -Pk "$1" | awk 'NR==2 {print $4}'; }

mem_available_kib() {
  awk '/^MemAvailable:/ {print $2}' /proc/meminfo 2>/dev/null || echo 0
}

cgroup_mem_max_bytes() {
  if [ -r /sys/fs/cgroup/memory.max ]; then
    cat /sys/fs/cgroup/memory.max
  elif [ -r /sys/fs/cgroup/memory/memory.limit_in_bytes ]; then
    cat /sys/fs/cgroup/memory/memory.limit_in_bytes
  else
    echo unknown
  fi
}

# Jämför två versionsträngar "2.24.0" mot ett minimum. Returnerar 0 när
# versionen är minst lika stor.
version_ge() {
  local have_v="$1" need_v="$2"
  local IFS=.
  local -a a b
  read -r -a a <<<"$have_v"
  read -r -a b <<<"$need_v"
  local i
  for i in 0 1 2; do
    local x="${a[i]:-0}" y="${b[i]:-0}"
    x="${x%%[!0-9]*}"; y="${y%%[!0-9]*}"
    x="${x:-0}"; y="${y:-0}"
    if [ "$x" -gt "$y" ]; then return 0; fi
    if [ "$x" -lt "$y" ]; then return 1; fi
  done
  return 0
}

# ------------------------------------------------------------- statisk kontroll

# Kontrollerar repots filer utan Docker. Det här är det enda som kan köras på en
# maskin utan Docker; resultatet är PASS/FAIL och miljön blir sedan BLOCKED.
static_checks() {
  section "statiska kontroller (utan Docker)"

  if grep -q 'api/ready' "$ROOT/Dockerfile"; then
    pass "Dockerfile-healthcheck" "använder /api/ready"
  else
    fail "Dockerfile-healthcheck" "Dockerfile använder inte /api/ready"
  fi

  if grep -q 'api/ready' "$ROOT/docker-compose.yml"; then
    pass "compose-healthcheck" "använder /api/ready"
  else
    fail "compose-healthcheck" "docker-compose.yml använder inte /api/ready"
  fi

  if grep -q 'health_uri /api/health' "$ROOT/deploy/Caddyfile" \
      && ! grep -q 'health_uri /api/ready' "$ROOT/deploy/Caddyfile"; then
    pass "Caddy-liveness" "health_uri /api/health"
  else
    fail "Caddy-liveness" "deploy/Caddyfile använder inte health_uri /api/health"
  fi

  if grep -q "'/api/ready'" "$ROOT/server/index.mjs" \
      && grep -q "checks: { database: 'ok' }" "$ROOT/server/index.mjs"; then
    pass "readiness-rutt" "/api/ready frågar databasen"
  else
    fail "readiness-rutt" "/api/ready saknas eller frågar inte databasen"
  fi

  if grep -q 'PAYMENTS_DISABLED' "$ROOT/server/index.mjs" \
      && grep -q 'async checkout(ctx)' "$ROOT/server/index.mjs"; then
    pass "betalningsspärr i koden" "checkout kontrollerar PAYMENTS_ENABLED"
  else
    fail "betalningsspärr i koden" "PAYMENTS_DISABLED hittades inte"
  fi

  if grep -q "'/api/auth/verify/resend'" "$ROOT/server/index.mjs"; then
    pass "om-sändning av verifiering" "rutt finns"
  else
    fail "om-sändning av verifiering" "rutt saknas"
  fi

  if grep -q 'RESEND_API_KEY' "$ROOT/server/index.mjs" \
      && grep -q 'REQUIRE_EMAIL_VERIFICATION' "$ROOT/server/index.mjs"; then
    pass "produktionskrav på e-post" "RESEND_API_KEY och MAIL_FROM krävs"
  else
    fail "produktionskrav på e-post" "startkontrollen saknas"
  fi
}

# --------------------------------------------------------------- miljökontroll

# Fail-closed förkontroll. Returnerar 0 när miljön kan köra provet, annars
# EXIT_BLOCKED. Skriver en rad per hinder.
env_preflight() {
  local blocked=0

  section "miljökontroll"

  if have docker; then
    pass "docker-binär" "$(command -v docker)"
  else
    blocked "docker-binär" "docker saknas i PATH"
    blocked=1
  fi

  if have docker && docker info >/dev/null 2>&1; then
    pass "docker-daemon" "$(docker info --format '{{.ServerVersion}} {{.Driver}}' 2>/dev/null)"
  else
    blocked "docker-daemon" "docker info misslyckas (ingen daemon eller ingen åtkomst)"
    blocked=1
  fi

  if have docker && docker compose version >/dev/null 2>&1; then
    local compose_version
    compose_version="$(docker compose version --short 2>/dev/null | head -1)"
    if version_ge "${compose_version#v}" "2.24.0"; then
      pass "compose-version" "$compose_version (kräver 2.24+ för !override)"
    else
      blocked "compose-version" "$compose_version är äldre än 2.24; !override stöds inte"
      blocked=1
    fi
  else
    blocked "compose-version" "docker compose saknas"
    blocked=1
  fi

  if have node; then
    pass "node" "$(node -v)"
  else
    blocked "node" "node saknas (behövs inte i containern, men används för hashning)"
  fi

  for tool in curl sha256sum df mktemp awk sed grep; do
    have "$tool" || { blocked "verktyg $tool" "saknas i PATH"; blocked=1; }
  done

  [ "$(id -u)" -eq 0 ] && \
    blocked "root" "skriptet ska köras som en vanlig användare, inte root" || \
    pass "användare" "uid $(id -u), inte root"

  local cpus
  cpus="$(nproc 2>/dev/null || echo 0)"
  if [ "$cpus" -ge 4 ]; then
    pass "cpu" "$cpus vCPU"
  else
    blocked "cpu" "$cpus vCPU; kapacitetsprovet kräver 4 vCPU"
  fi

  local avail_mem max_mem
  avail_mem="$(mem_available_kib)"
  max_mem="$(cgroup_mem_max_bytes)"
  if [ "$avail_mem" -ge $((3328 * 1024)) ]; then
    pass "minne" "$((avail_mem / 1024)) MiB tillgängligt (krav 3328 MiB)"
  else
    blocked "minne" "$((avail_mem / 1024)) MiB tillgängligt, krav 3328 MiB (app 1024 + ops 1792 + marginal 512)"
    blocked=1
  fi
  case "$max_mem" in
    max|unknown)
      blocked "cgroup-minnestak" "okänt tak; kan inte verifiera att provet ryms"
      blocked=1
      ;;
    *)
      if [ "$max_mem" -ge $((3328 * 1024 * 1024)) ]; then
        pass "cgroup-minnestak" "$((max_mem / 1024 / 1024)) MiB"
      else
        blocked "cgroup-minnestak" "$((max_mem / 1024 / 1024)) MiB, krav 3328 MiB"
        blocked=1
      fi
      ;;
  esac

  local free_kib_value
  free_kib_value="$(free_kib "${BASE}")"
  if [ "${free_kib_value:-0}" -ge $((6 * 1024 * 1024)) ]; then
    pass "disk" "$((free_kib_value / 1024 / 1024)) GiB ledigt i $BASE (krav 6 GiB)"
  else
    blocked "disk" "$((free_kib_value / 1024 / 1024)) GiB ledigt i $BASE, krav 6 GiB"
    blocked=1
  fi

  case "$PORT" in
    ''|*[!0-9]*) blocked "port" "SR_CHECK_PORT=$PORT är inte ett portnummer"; blocked=1 ;;
    *)
      if have ss && ss -ltn 2>/dev/null | awk '{print $4}' | grep -qE "[:.]${PORT}$"; then
        blocked "port" "port $PORT används redan; sätt SR_CHECK_PORT"
        blocked=1
      else
        pass "port" "$PORT är ledig på 127.0.0.1"
      fi
      ;;
  esac

  [ "$blocked" -eq 0 ] && return 0
  return "$EXIT_BLOCKED"
}

# ------------------------------------------------------------- provplan (dry)

print_plan() {
  cat <<'EOF'

== provplan (körs bara med --run) ==
Steg 1  compose config          exit 0; read_only=true, cap_drop=ALL,
                                no-new-privileges, mem_limit 1g/1792m,
                                pids_limit 256/128, cpus 1 på ops-jobben,
                                tmpfs 1280 MiB; inga hemligheter i utdata
Steg 2  image-build             exit 0; node -v = 24.x; ingen /app/data,
                                ingen .env i imagen
Steg 3  start + health          healthy inom 60 s; healthcheck pekar på
                                /api/ready; GET /api/ready = 200 med
                                checks.database=ok; GET /api/health = 200 utan
                                databasfråga (liveness för Caddy)
Steg 4  runtime via inspect     ReadonlyRootfs=true, CapDrop=[ALL],
                                SecurityOpt=[no-new-privileges:true],
                                User=1000:1000, Memory=1 GiB, PidsLimit=256
Steg 5  skrivskyddat rot        touch /app/x ger exit != 0; /tmp är tmpfs
Steg 6  loopback-port           porten lyssnar bara på 127.0.0.1
Steg 7  docker stats            RSS < 900 MiB (larmgräns) och < 1 GiB (tak)
Steg 8  tmpfs + cgroup i ops    mountinfo size=1342177280, memory.max=1879048192
Steg 9  SQLite-volym            registrering 201; DB/WAL/SHM ägs av 1000:1000,
                                mode 600; datan finns kvar efter omstart
Steg 10 SIGTERM                 stopp < 30 s, exit 0, ingen SIGKILL (137),
                                loggen visar WAL-checkpoint
Steg 11 300 MB + 600 MB         backup verifieras med SHA256SUMS och
                                scripts/backup.mjs --verify
Steg 12 restore-guard           restore utan --app-stopped nekas, datan orörd
Steg 13 restore                 DB byte-identisk med backupens DB; appen healthy
Steg 14 OOM                     engångscontainer med 256m dödas (exit 137,
                                OOMKilled=true); appen fortsätter svara 200
Steg 15 ENOSPC                  tmpfs 16 MiB stoppar både backup och restore med
                                FEL/exit != 0; datakatalogens hash oförändrad
Steg 16 betalningsspärr         PAYMENTS_ENABLED=0: checkout 503
                                PAYMENTS_DISABLED, webhook 503 innan
                                signaturen, premium ej aktivt
Steg 17 e-postberedskap         om-sändning 429 efter 3 försök per adress;
                                produktion utan RESEND_API_KEY startar inte
Steg 18 städning                compose down -v, tillfälliga kataloger borta

Förväntade felkoder i stegen:
  compose config/build/up        exit 0 annars FAIL
  health ej healthy inom 60 s    FAIL
  restore utan --app-stopped     exit != 0 annars FAIL
  OOM-container                  exit 137 annars FAIL
  ENOSPC                         exit != 0 och ingen clean-* katalog annars FAIL
  hela provet                    exit 0 = PASS, 3 = BLOCKED, 4 = FAIL, 5 = städning
EOF
}

# ------------------------------------------------------------------ förbered

prepare_workspace() {
  WORK="$(mktemp -d "$BASE/sr-docker-check.XXXXXX")" || die_usage "kunde inte skapa arbetskatalog i $BASE"
  OWNED_DIRS+=("$WORK")
  case "$WORK" in
    "$ROOT"|"$ROOT"/*) die_usage "arbetskatalogen hamnade i repot: $WORK" ;;
  esac
  [ -d "$ROOT/.git" ] || log "VARNING: $ROOT ser inte ut som ett git-repo."

  DATA_DIR="$WORK/data"
  BACKUP_DIR="$WORK/backups"
  COMPOSE="$WORK/compose.yml"
  OVERRIDE="$WORK/override.yml"
  ENV_FILE="$WORK/env"

  mkdir -p "$DATA_DIR" "$BACKUP_DIR" || die_usage "kunde inte skapa testkataloger"
  chmod 700 "$DATA_DIR" "$BACKUP_DIR"

  # Compose-filen kopieras och skrivs om: container_name, byggkontext och
  # env_file pekas om till testmiljön. Originalfilen i repot ändras aldrig.
  sed -e "s|^    container_name: studyreward-app|    container_name: ${APP_CONTAINER}|" \
      -e "s|^      context: \.$|      context: ${ROOT}|" \
      -e "s|^      - /etc/studyreward/env|      - ${ENV_FILE}|" \
      "$ROOT/docker-compose.yml" >"$COMPOSE" || die_usage "kunde inte läsa docker-compose.yml"

  grep -q "container_name: ${APP_CONTAINER}" "$COMPOSE" \
    || die_usage "container_name kunde inte skrivas om i compose-kopian"
  grep -q "context: ${ROOT}" "$COMPOSE" \
    || die_usage "byggkontexten kunde inte skrivas om i compose-kopian"
  grep -q -- "- ${ENV_FILE}" "$COMPOSE" \
    || die_usage "env_file kunde inte skrivas om i compose-kopian"

  # PAYMENTS_ENABLED=0 är en del av provet: checkout och webhook ska svara 503
  # oavsett om en Stripe-hemlighet ligger kvar. Den syntetiska hemligheten gör
  # att ett 503 från betalningsspärren kan skiljas från ett 400 på signaturen.
  cat >"$ENV_FILE" <<EOF
# Syntetiska testvärden. Inga riktiga nycklar, ingen riktig e-post.
NODE_ENV=development
APP_ORIGIN=http://127.0.0.1:${PORT}
COOKIE_SECURE=0
COOKIE_SAMESITE=lax
RATE_LIMIT_STORE=sqlite
TRUST_PROXY=0
PAYMENTS_ENABLED=0
STRIPE_WEBHOOK_SECRET=whsec_sr_check_dummy
LOGIN_DELAY_SCALE=0
EOF
  chmod 600 "$ENV_FILE"

  cat >"$OVERRIDE" <<EOF
services:
  app:
    environment:
      NODE_ENV: development
    ports: !override
      - "127.0.0.1:${PORT}:8080"
EOF

  # Sista skyddsräcket: allt provet skriver eller tar bort måste ligga under
  # den egna arbetskatalogen. Ett fel här avbryter innan Docker startas.
  local owned
  for owned in "$DATA_DIR" "$BACKUP_DIR" "$COMPOSE" "$OVERRIDE" "$ENV_FILE"; do
    case "$owned" in
      "$WORK"/*) ;;
      *) die_usage "provet pekar utanför arbetskatalogen: $owned" ;;
    esac
  done

  log "arbetskatalog: $WORK"
  log "testdata:      $DATA_DIR"
  log "testbackuper:  $BACKUP_DIR"
}

# ---------------------------------------------------------------- provstegen

step_config() {
  section "steg 1: docker compose config"
  local out="$WORK/compose-config.yml"
  if compose config >"$out" 2>"$WORK/config.err"; then
    pass "compose config" "exit 0"
  else
    fail "compose config" "$(head -3 "$WORK/config.err" | tr '\n' ' ')"
    return 1
  fi

  expect_grep() {
    local label="$1" pattern="$2" file="$3"
    if grep -qE "$pattern" "$file"; then
      pass "$label" "$pattern"
    else
      fail "$label" "förväntade $pattern i $file"
    fi
  }

  expect_grep "app read_only" 'read_only: true' "$out"
  expect_grep "app cap_drop" 'cap_drop:' "$out"
  expect_grep "no-new-privileges" 'no-new-privileges:true' "$out"
  expect_grep "app mem_limit 1g" '(mem_limit|memory): "?(1073741824|1g)"?' "$out"
  expect_grep "app pids_limit" 'pids: ?256|pids_limit: ?256' "$out"
  expect_grep "ops mem_limit 1792m" '(mem_limit|memory): "?(1879048192|1792m)"?' "$out"
  expect_grep "ops cpus 1" 'cpus: ?"?1(\.0)?"?' "$out"
  expect_grep "tmpfs 1280 MiB" 'size=1342177280' "$out"
  expect_grep "stop_grace_period" 'stop_grace_period: ?30s' "$out"
  expect_grep "loopback-port" '127\.0\.0\.1:' "$out"
  # H3.7.12: healthchecken måste fråga readiness, inte liveness. Ett gammalt
  # värde (/api/health) gör att `docker ps` står healthy trots en trasig databas.
  expect_grep "healthcheck använder /api/ready" 'api/ready' "$out"
  if grep -q 'api/health' "$out"; then
    fail "healthcheck använder inte /api/health" "config innehåller fortfarande api/health"
  else
    pass "healthcheck använder inte /api/health" "endast /api/ready i config"
  fi

  # Caddy ska använda liveness. Readiness där skulle ta bort en frisk app från
  # trafiken vid en kortvarig databaslåsning.
  if grep -q 'health_uri /api/health' "$ROOT/deploy/Caddyfile" \
      && ! grep -q 'health_uri /api/ready' "$ROOT/deploy/Caddyfile"; then
    pass "Caddy använder liveness" "health_uri /api/health"
  else
    fail "Caddy använder liveness" "deploy/Caddyfile använder inte health_uri /api/health"
  fi

  if grep -qiE 'api_key|secret|password|token=' "$out"; then
    fail "inga hemligheter i config" "config innehåller ett hemlighetsliknande värde"
  else
    pass "inga hemligheter i config" "inga nyckelord hittade"
  fi

  return 0
}

step_build() {
  section "steg 2: image-build"
  if compose build --pull app >"$WORK/build.log" 2>&1; then
    pass "image-build" "exit 0"
  else
    fail "image-build" "$(tail -3 "$WORK/build.log" | tr '\n' ' ')"
    return 1
  fi

  local node_version user
  node_version="$(docker run --rm "$IMAGE" node -v 2>/dev/null || echo '')"
  case "$node_version" in
    v24.*) pass "node i image" "$node_version" ;;
    *) fail "node i image" "förväntade v24.x, fick ${node_version:-inget}" ;;
  esac

  user="$(docker image inspect "$IMAGE" --format '{{.Config.User}}' 2>/dev/null || echo '')"
  if [ "$user" = "node" ]; then
    pass "image-användare" "node"
  else
    fail "image-användare" "förväntade node, fick ${user:-inget}"
  fi

  if docker history --no-trunc "$IMAGE" 2>/dev/null | grep -qiE 'secret|password|api_key'; then
    fail "inga hemligheter i lager" "docker history visar ett hemlighetsliknande värde"
  else
    pass "inga hemligheter i lager" "docker history är ren"
  fi

  if docker run --rm --entrypoint sh "$IMAGE" -c 'ls /app/data 2>/dev/null; ls -a /app | grep -E "^\.env" || true' 2>/dev/null | grep -q .; then
    fail "ingen data eller .env i image" "imagen innehåller data eller .env"
  else
    pass "ingen data eller .env i image" "inga träffar"
  fi

  return 0
}

wait_healthy() {
  local i status
  for i in $(seq 1 60); do
    status="$(docker inspect --format '{{.State.Health.Status}}' "$APP_CONTAINER" 2>/dev/null || echo missing)"
    [ "$status" = "healthy" ] && { echo healthy; return 0; }
    sleep 1
  done
  echo "${status:-missing}"
  return 1
}

step_start() {
  section "steg 3: start, health och runtime-gränser"
  OWNED_CONTAINERS+=("$APP_CONTAINER")
  if ! compose up -d app >"$WORK/up.log" 2>&1; then
    fail "compose up" "$(tail -3 "$WORK/up.log" | tr '\n' ' ')"
    return 1
  fi
  pass "compose up" "containern startad"

  local health
  health="$(wait_healthy)"
  if [ "$health" = "healthy" ]; then
    pass "healthcheck" "healthy inom 60 s"
  else
    fail "healthcheck" "status $health efter 60 s"
    docker logs "$APP_CONTAINER" --tail 20 >"$WORK/app.log" 2>&1 || true
    return 1
  fi

  local body code
  body="$(curl -fsS --max-time 5 "http://127.0.0.1:${PORT}/api/health" 2>/dev/null)"
  code=$?
  if [ "$code" -eq 0 ] && [ -n "$body" ]; then
    pass "GET /api/health" "$(printf '%s' "$body" | head -c 120)"
  else
    fail "GET /api/health" "curl misslyckades (exit $code)"
  fi
  # Liveness ska inte köra en databasfråga.
  if printf '%s' "$body" | grep -q '"checks"'; then
    fail "liveness utan databasfråga" "/api/health innehöll checks"
  else
    pass "liveness utan databasfråga" "svaret har inget checks-fält"
  fi

  # H3.7.12: readiness ska köra en riktig SQLite-fråga.
  local ready ready_code
  ready="$(curl -fsS --max-time 5 "http://127.0.0.1:${PORT}/api/ready" 2>/dev/null)"
  ready_code=$?
  if [ "$ready_code" -eq 0 ] && printf '%s' "$ready" | grep -q '"database":"ok"'; then
    pass "GET /api/ready" "$(printf '%s' "$ready" | head -c 120)"
  else
    fail "GET /api/ready" "exit $ready_code: $(printf '%s' "$ready" | head -c 120)"
  fi

  # Healthchecken i den körande containern, inte bara compose-filen.
  local health_test
  health_test="$(docker inspect --format '{{json .Config.Healthcheck.Test}}' "$APP_CONTAINER" 2>/dev/null)"
  if printf '%s' "$health_test" | grep -q 'api/ready'; then
    pass "healthcheck i containern" "använder /api/ready"
  else
    fail "healthcheck i containern" "använder inte /api/ready: ${health_test:-tomt}"
  fi

  local inspect
  inspect="$(docker inspect "$APP_CONTAINER" 2>/dev/null)"
  printf '%s' "$inspect" | grep -q '"ReadonlyRootfs": *true' \
    && pass "read_only" "ReadonlyRootfs=true" || fail "read_only" "ReadonlyRootfs är inte true"
  printf '%s' "$inspect" | grep -qE '"CapDrop": *\[ *"ALL" *\]' \
    && pass "cap_drop" "[ALL]" || fail "cap_drop" "CapDrop är inte [ALL]"
  printf '%s' "$inspect" | grep -q 'no-new-privileges:true' \
    && pass "no-new-privileges" "satt" || fail "no-new-privileges" "saknas"
  printf '%s' "$inspect" | grep -q '"User": *"1000:1000"' \
    && pass "user" "1000:1000" || fail "user" "User är inte 1000:1000"
  printf '%s' "$inspect" | grep -q '"Memory": *1073741824' \
    && pass "mem_limit" "1073741824" || fail "mem_limit" "Memory är inte 1 GiB"
  printf '%s' "$inspect" | grep -q '"PidsLimit": *256' \
    && pass "pids_limit" "256" || fail "pids_limit" "PidsLimit är inte 256"

  # Skrivskyddat rotfilsystem.
  if compose exec -T app sh -c 'touch /app/sr-ska-faila' >/dev/null 2>&1; then
    fail "rotfilsystem skrivskyddat" "kunde skriva i /app"
  else
    pass "rotfilsystem skrivskyddat" "skrivning i /app nekades"
  fi

  if compose exec -T app sh -c 'grep " /tmp " /proc/self/mountinfo' 2>/dev/null | grep -q 'noexec'; then
    pass "/tmp är tmpfs" "noexec,nosuid"
  else
    fail "/tmp är tmpfs" "mountinfo visar ingen tmpfs med noexec"
  fi

  if have ss; then
    if ss -ltn 2>/dev/null | awk '{print $4}' | grep -q "^0\.0\.0\.0:${PORT}$"; then
      fail "loopback-port" "porten lyssnar på 0.0.0.0:${PORT}"
    else
      pass "loopback-port" "porten lyssnar inte på 0.0.0.0:${PORT}"
    fi
  else
    blocked "loopback-port" "ss saknas"
  fi

  return 0
}

step_stats() {
  section "steg 4: docker stats"
  local line used
  line="$(docker stats --no-stream --format '{{.Name}} {{.MemUsage}} {{.MemPerc}} {{.CPUPerc}}' "$APP_CONTAINER" 2>/dev/null | tail -1)"
  if [ -z "$line" ]; then
    fail "docker stats" "inget svar"
    return 0
  fi
  pass "docker stats" "$line"
  used="$(printf '%s' "$line" | awk '{print $2}')"
  local mib
  mib="$(printf '%s' "$used" | awk '
    /GiB/ {gsub(/[^0-9.]/,""); printf "%d", $1*1024; next}
    /MiB/ {gsub(/[^0-9.]/,""); printf "%d", $1; next}
    /KiB/ {gsub(/[^0-9.]/,""); printf "%d", $1/1024; next}
    {print 0}')"
  if [ "${mib:-0}" -lt 900 ]; then
    pass "RSS under larmgränsen" "${mib} MiB < 900 MiB"
  else
    fail "RSS under larmgränsen" "${mib} MiB >= 900 MiB"
  fi
  [ "${mib:-0}" -lt 1024 ] \
    && pass "RSS under taket" "${mib} MiB < 1024 MiB" \
    || fail "RSS under taket" "${mib} MiB >= 1024 MiB"
}

step_ops_limits() {
  section "steg 5: tmpfs och cgroup i ops-jobbet"
  local mount_line max
  mount_line="$(compose --profile ops run --rm --no-deps restore sh -c 'grep " /tmp " /proc/self/mountinfo' 2>/dev/null)"
  if printf '%s' "$mount_line" | grep -q 'size=1342177280'; then
    pass "tmpfs i ops" "size=1342177280"
  else
    fail "tmpfs i ops" "förväntade size=1342177280, fick: ${mount_line:-tomt}"
  fi

  max="$(compose --profile ops run --rm --no-deps restore sh -c 'cat /sys/fs/cgroup/memory.max' 2>/dev/null | tr -d '[:space:]')"
  if [ "$max" = "1879048192" ]; then
    pass "cgroup-tak i ops" "1879048192"
  else
    fail "cgroup-tak i ops" "förväntade 1879048192, fick ${max:-tomt}"
  fi

  if compose --profile ops run --rm --no-deps restore node scripts/ops-preflight.mjs \
      --operation backup --data-dir /var/lib/studyreward --backup-dir /backup \
      >"$WORK/preflight.log" 2>&1; then
    pass "ops-preflight i containern" "exit 0"
  else
    fail "ops-preflight i containern" "$(tail -3 "$WORK/preflight.log" | tr '\n' ' ')"
  fi
}

step_persistence() {
  section "steg 6: SQLite-volym, ägare och omstart"
  local email cookie="$WORK/cookie.txt"
  email="sr-check-$(date +%s)-$$@example.test"
  local code
  code="$(curl -sS --max-time 10 -o "$WORK/register.json" -w '%{http_code}' \
    -c "$cookie" -H 'Content-Type: application/json' \
    -H 'X-Requested-With: studyreward' \
    -d "{\"email\":\"$email\",\"password\":\"TestLosenord12345\",\"name\":\"Dockerprov\"}" \
    "http://127.0.0.1:${PORT}/api/auth/register" 2>/dev/null)"

  if [ "$code" = "201" ]; then
    pass "registrering" "201"
  else
    fail "registrering" "HTTP $code ($(head -c 200 "$WORK/register.json" 2>/dev/null | tr '\n' ' '))"
  fi

  local f owner mode
  for f in "$DATA_DIR/studyreward.db" "$DATA_DIR/studyreward.db-wal" "$DATA_DIR/studyreward.db-shm"; do
    if [ -e "$f" ]; then
      owner="$(stat -c '%u:%g' "$f")"
      mode="$(stat -c '%a' "$f")"
      [ "$owner" = "1000:1000" ] \
        && pass "ägare $(basename "$f")" "$owner" \
        || fail "ägare $(basename "$f")" "$owner, förväntade 1000:1000"
      [ "$mode" = "600" ] \
        && pass "mode $(basename "$f")" "$mode" \
        || fail "mode $(basename "$f")" "$mode, förväntade 600"
    else
      blocked "$(basename "$f")" "filen finns inte (WAL/SHM skapas vid skrivning)"
    fi
  done

  if compose restart app >/dev/null 2>&1 && sleep 8; then
    local me
    me="$(curl -fsS --max-time 10 -b "$cookie" "http://127.0.0.1:${PORT}/api/auth/me" 2>/dev/null)"
    if printf '%s' "$me" | grep -q "${email%%@*}"; then
      pass "datan kvar efter omstart" "samma konto svarar"
    else
      fail "datan kvar efter omstart" "svaret innehöll inte kontot: $(printf '%s' "$me" | head -c 160)"
    fi
  else
    fail "datan kvar efter omstart" "compose restart misslyckades"
  fi
}

step_payments_disabled() {
  section "steg 16: betalningsspärr (PAYMENTS_ENABLED=0)"

  local overview
  overview="$(curl -fsS --max-time 5 "http://127.0.0.1:${PORT}/api/premium/overview" 2>/dev/null)"
  if printf '%s' "$overview" | grep -q '"paymentsEnabled":false'; then
    pass "paymentsEnabled=false" "den publika prislistan säger att betalningar är av"
  else
    fail "paymentsEnabled=false" "svaret saknar paymentsEnabled=false: $(printf '%s' "$overview" | head -c 160)"
  fi

  local email cookie="$WORK/pay-cookie.txt" code
  email="sr-pay-$(date +%s)-$$@example.test"
  code="$(curl -sS --max-time 10 -o "$WORK/pay-register.json" -w '%{http_code}' \
    -c "$cookie" -H 'Content-Type: application/json' -H 'X-Requested-With: studyreward' \
    -d "{\"email\":\"$email\",\"password\":\"TestLosenord12345\",\"name\":\"Betalprov\"}" \
    "http://127.0.0.1:${PORT}/api/auth/register" 2>/dev/null)"
  if [ "$code" = "201" ]; then
    pass "konto för betalprov" "201"
  else
    fail "konto för betalprov" "HTTP $code"
  fi

  local checkout_code
  checkout_code="$(curl -sS --max-time 10 -o "$WORK/checkout.json" -w '%{http_code}' \
    -b "$cookie" -H 'Content-Type: application/json' -H 'X-Requested-With: studyreward' \
    -d '{"planId":"1m","method":"invoice"}' \
    "http://127.0.0.1:${PORT}/api/subscription/checkout" 2>/dev/null)"
  if [ "$checkout_code" = "503" ] && grep -q 'PAYMENTS_DISABLED' "$WORK/checkout.json"; then
    pass "checkout 503" "PAYMENTS_DISABLED före plan och order"
  else
    fail "checkout 503" "HTTP $checkout_code: $(head -c 200 "$WORK/checkout.json" 2>/dev/null | tr '\n' ' ')"
  fi

  # Webhook-hemligheten är satt i testmiljön. Svaret ska ändå vara 503 från
  # spärren – inte 400 på signaturen. Det bevisar att kontrollen ligger först.
  local webhook_code
  webhook_code="$(curl -sS --max-time 10 -o "$WORK/webhook.json" -w '%{http_code}' \
    -H 'Content-Type: application/json' -H 'stripe-signature: t=1,v1=00' \
    -d '{"id":"evt_sr_check","type":"checkout.session.completed","data":{"object":{}}}' \
    "http://127.0.0.1:${PORT}/api/webhooks/stripe" 2>/dev/null)"
  if [ "$webhook_code" = "503" ] && grep -q 'PAYMENTS_DISABLED' "$WORK/webhook.json"; then
    pass "webhook 503" "spärren ligger före signaturen"
  else
    fail "webhook 503" "HTTP $webhook_code: $(head -c 200 "$WORK/webhook.json" 2>/dev/null | tr '\n' ' ')"
  fi

  local subscription
  subscription="$(curl -fsS --max-time 5 -b "$cookie" "http://127.0.0.1:${PORT}/api/subscription" 2>/dev/null)"
  if printf '%s' "$subscription" | grep -q '"premium":false' \
      && printf '%s' "$subscription" | grep -q '"invoice":null'; then
    pass "ingen premium och ingen faktura" "premium=false, invoice=null"
  else
    fail "ingen premium och ingen faktura" "$(printf '%s' "$subscription" | head -c 200)"
  fi
}

step_email_readiness() {
  section "steg 17: e-postberedskap"

  # 3 per adress och 15 minuter. Det fjärde försöket ska spärras.
  local email body code blocked=""
  email="sr-resend-$(date +%s)-$$@example.test"
  local i
  for i in 1 2 3 4; do
    code="$(curl -sS --max-time 10 -o "$WORK/resend-$i.json" -w '%{http_code}' \
      -H 'Content-Type: application/json' -H 'X-Requested-With: studyreward' \
      -d "{\"email\":\"$email\"}" \
      "http://127.0.0.1:${PORT}/api/auth/verify/resend" 2>/dev/null)"
    if [ "$code" = "429" ]; then blocked="$i"; break; fi
  done
  if [ -n "$blocked" ]; then
    pass "om-sändning spärras" "försök $blocked gav 429"
  else
    fail "om-sändning spärras" "fyra försök gav ingen 429 (sista HTTP $code)"
  fi

  # Adressen får inte hamna i appens logg.
  if docker logs "$APP_CONTAINER" 2>&1 | grep -qF "$email"; then
    fail "adressen loggas inte" "loggen innehåller testadressen"
  else
    pass "adressen loggas inte" "ingen träff i containerloggen"
  fi

  # Produktion utan Resend-inställningar måste vägra starta. Containern får
  # bara en tmpfs som datakatalog och inget nätverk.
  timeout 60 docker run --rm --read-only --network none --user 1000:1000 \
    --tmpfs /var/lib/studyreward:rw,size=64m \
    -e NODE_ENV=production \
    -e APP_ORIGIN=https://example.test \
    -e COOKIE_SECURE=1 \
    -e REQUIRE_EMAIL_VERIFICATION=1 \
    -e RATE_LIMIT_STORE=sqlite \
    "$IMAGE" node server/index.mjs \
    >"$WORK/prod-mail.log" 2>&1
  local prod_code=$?
  if [ "$prod_code" -ne 0 ] && grep -q 'RESEND_API_KEY' "$WORK/prod-mail.log"; then
    pass "produktion kräver Resend" "exit $prod_code och besked om RESEND_API_KEY"
  else
    fail "produktion kräver Resend" "exit $prod_code: $(tail -2 "$WORK/prod-mail.log" | tr '\n' ' ')"
  fi
}

step_sigterm() {
  section "steg 7: SIGTERM och kontrollerad avslutning"
  local start end
  start="$(date +%s)"
  if docker stop -t 30 "$APP_CONTAINER" >/dev/null 2>&1; then
    end="$(date +%s)"
    local elapsed=$((end - start))
    if [ "$elapsed" -lt 30 ]; then
      pass "stopptid" "${elapsed}s < 30s"
    else
      fail "stopptid" "${elapsed}s >= stop_grace_period 30s"
    fi
  else
    fail "docker stop" "kommandot misslyckades"
    return 0
  fi

  local exit_code
  exit_code="$(docker inspect --format '{{.State.ExitCode}}' "$APP_CONTAINER" 2>/dev/null || echo unknown)"
  if [ "$exit_code" = "0" ]; then
    pass "exitkod efter SIGTERM" "0"
  else
    fail "exitkod efter SIGTERM" "$exit_code (137 = SIGKILL)"
  fi

  if docker logs "$APP_CONTAINER" --tail 40 2>&1 | grep -qiE 'WAL|checkpoint|stäng'; then
    pass "avslutningslogg" "loggen visar tömning/checkpoint"
  else
    blocked "avslutningslogg" "ingen rad om WAL/checkpoint i de sista 40 raderna"
  fi
}

make_big_dataset() {
  section "steg 8: syntetisk testdata 300 MB + 600 MB"
  compose stop app >/dev/null 2>&1 || true

  if ! compose --profile ops run --rm --no-deps restore node -e '
    const { DatabaseSync } = require("node:sqlite");
    const db = new DatabaseSync("/var/lib/studyreward/studyreward.db");
    db.exec("CREATE TABLE IF NOT EXISTS publish_fill (id INTEGER PRIMARY KEY, payload BLOB)");
    db.exec("BEGIN");
    const insert = db.prepare("INSERT INTO publish_fill (payload) VALUES (randomblob(1048576))");
    for (let i = 0; i < 300; i += 1) insert.run();
    db.exec("COMMIT");
    db.close();
  ' >"$WORK/fill-db.log" 2>&1; then
    fail "300 MB databas" "$(tail -3 "$WORK/fill-db.log" | tr '\n' ' ')"
  else
    pass "300 MB databas" "publish_fill fylld med 300 rader"
  fi

  if ! compose --profile ops run --rm --no-deps restore node -e '
    const fs = require("node:fs"); const path = require("node:path");
    const root = "/var/lib/studyreward/uploads";
    fs.mkdirSync(root, { recursive: true });
    const dir = path.join(root, "sr-check-load");
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    for (let i = 0; i < 600; i += 1) fs.writeFileSync(path.join(dir, `f${i}.bin`), Buffer.alloc(1048576, i % 251), { mode: 0o600 });
  ' >"$WORK/fill-uploads.log" 2>&1; then
    fail "600 MB uppladdningar" "$(tail -3 "$WORK/fill-uploads.log" | tr '\n' ' ')"
  else
    pass "600 MB uppladdningar" "600 filer à 1 MiB"
  fi

  local db_size uploads_size
  db_size="$(stat -c '%s' "$DATA_DIR/studyreward.db" 2>/dev/null || echo 0)"
  uploads_size="$(du -sb "$DATA_DIR/uploads" 2>/dev/null | awk '{print $1}')"
  [ "${db_size:-0}" -ge 300000000 ] \
    && pass "databasens storlek" "$((db_size / 1024 / 1024)) MiB" \
    || fail "databasens storlek" "$((db_size / 1024 / 1024)) MiB, förväntade >= 300 MB"
  [ "${uploads_size:-0}" -ge 600000000 ] \
    && pass "uppladdningarnas storlek" "$((uploads_size / 1024 / 1024)) MiB" \
    || fail "uppladdningarnas storlek" "$((uploads_size / 1024 / 1024)) MiB, förväntade >= 600 MB"

  compose start app >/dev/null 2>&1 || true
}

step_backup() {
  section "steg 9: backup 300 MB + 600 MB"
  if compose --profile ops run --rm --no-deps backup \
      node scripts/backup.mjs --data-dir /var/lib/studyreward --backup-dir /backup --keep 7 \
      >"$WORK/backup.log" 2>&1; then
    pass "backup" "exit 0"
  else
    fail "backup" "$(tail -3 "$WORK/backup.log" | tr '\n' ' ')"
    return 1
  fi

  grep -q 'datakatalogen är skrivskyddad' "$WORK/backup.log" \
    && pass "skrivskyddad datakatalog" "loggrad finns" \
    || blocked "skrivskyddad datakatalog" "loggraden saknas"

  # Bind-monteringen :ro ska neka skrivning, inte bara rapporteras i loggen.
  if compose --profile ops run --rm --no-deps backup \
      sh -c 'touch /var/lib/studyreward/sr-ska-faila' >/dev/null 2>&1; then
    fail "datakatalogen är read-only i backupjobbet" "kunde skriva i /var/lib/studyreward"
  else
    pass "datakatalogen är read-only i backupjobbet" "skrivning nekades"
  fi

  local newest
  newest="$(find "$BACKUP_DIR" -maxdepth 1 -type d -name 'clean-*' -printf '%f\n' 2>/dev/null | sort | tail -1)"
  if [ -z "$newest" ]; then
    fail "backupkatalog" "ingen clean-* hittades"
    return 1
  fi
  pass "backupkatalog" "$newest"
  echo "$newest" >"$WORK/newest.txt"

  if (cd "$BACKUP_DIR/$newest" && sha256sum --check --strict SHA256SUMS >/dev/null 2>&1); then
    pass "SHA256SUMS" "verifierar på värden"
  else
    fail "SHA256SUMS" "sha256sum --check --strict misslyckades"
  fi

  if compose --profile ops run --rm --no-deps backup \
      node scripts/backup.mjs --verify "/backup/$newest" >"$WORK/verify.log" 2>&1 \
      && grep -q 'PASS: backupen är komplett' "$WORK/verify.log"; then
    pass "backup --verify" "PASS: backupen är komplett, läsbar och verifierad"
  else
    fail "backup --verify" "$(tail -3 "$WORK/verify.log" | tr '\n' ' ')"
  fi

  local owner
  owner="$(stat -c '%u:%g' "$BACKUP_DIR/$newest")"
  [ "$owner" = "1000:1000" ] \
    && pass "backupens ägare" "$owner" \
    || fail "backupens ägare" "$owner, förväntade 1000:1000"
  return 0
}

step_restore_guard() {
  section "steg 10: restore kräver stoppad app"
  local newest before after
  newest="$(cat "$WORK/newest.txt" 2>/dev/null)"
  [ -n "$newest" ] || { blocked "restore-guard" "ingen backup från steg 9"; return 0; }

  compose stop app >/dev/null 2>&1 || true
  before="$(sha256sum "$DATA_DIR/studyreward.db" 2>/dev/null | awk '{print $1}')"

  if compose --profile ops run --rm --no-deps restore \
      node scripts/restore.mjs "/backup/$newest" --data-dir /var/lib/studyreward --yes \
      >"$WORK/restore-guard.log" 2>&1; then
    fail "restore utan --app-stopped" "kommandot accepterades, förväntade avbrott"
  else
    pass "restore utan --app-stopped" "nekades (exit != 0)"
  fi

  after="$(sha256sum "$DATA_DIR/studyreward.db" 2>/dev/null | awk '{print $1}')"
  if [ "$before" = "$after" ]; then
    pass "datan orörd efter nekat restore" "${before:0:12}…"
  else
    fail "datan orörd efter nekat restore" "hash ändrades"
  fi
}

step_restore() {
  section "steg 11: restore och integritet"
  local newest before after
  newest="$(cat "$WORK/newest.txt" 2>/dev/null)"
  [ -n "$newest" ] || { blocked "restore" "ingen backup från steg 9"; return 0; }

  local backup_db="$BACKUP_DIR/$newest/studyreward.db"
  local live_db="$DATA_DIR/studyreward.db"

  # Appen är stoppad i steg 10. --app-stopped är kvittot som krävs eftersom
  # containern inte ser värdens processer.
  if compose --profile ops run --rm --no-deps restore \
      node scripts/restore.mjs "/backup/$newest" --data-dir /var/lib/studyreward --yes --app-stopped \
      >"$WORK/restore.log" 2>&1; then
    pass "restore" "exit 0"
  else
    fail "restore" "$(tail -3 "$WORK/restore.log" | tr '\n' ' ')"
    return 0
  fi

  before="$(sha256sum "$backup_db" 2>/dev/null | awk '{print $1}')"
  after="$(sha256sum "$live_db" 2>/dev/null | awk '{print $1}')"
  [ "$before" = "$after" ] && [ -n "$before" ] \
    && pass "databasen byte-identisk" "${before:0:12}…" \
    || fail "databasen byte-identisk" "backup ${before:0:12}… vs live ${after:0:12}…"

  local owner
  owner="$(stat -c '%u:%g' "$live_db" 2>/dev/null)"
  [ "$owner" = "1000:1000" ] \
    && pass "ägare efter restore" "$owner" \
    || fail "ägare efter restore" "${owner:-saknas}, förväntade 1000:1000"

  local files_before files_after
  files_before="$(cd "$BACKUP_DIR/$newest" && tar -tzf uploads.tar.gz 2>/dev/null | grep -vc '/$')"
  files_after="$(find "$DATA_DIR/uploads" -type f 2>/dev/null | wc -l)"
  [ "${files_before:-0}" -eq "${files_after:-0}" ] \
    && pass "uppladdningar efter restore" "$files_after filer" \
    || fail "uppladdningar efter restore" "$files_after filer, backup har $files_before"

  compose start app >/dev/null 2>&1 || true
  sleep 8
  local health
  health="$(wait_healthy)"
  [ "$health" = "healthy" ] \
    && pass "health efter restore" "healthy" \
    || fail "health efter restore" "status $health"
}

step_oom() {
  section "steg 12: kontrollerad OOM"
  docker rm -f "$OOM_CONTAINER" >/dev/null 2>&1 || true
  OWNED_CONTAINERS+=("$OOM_CONTAINER")

  docker create --name "$OOM_CONTAINER" --memory 256m --memory-swap 256m "$IMAGE" \
    node -e 'const a=[]; for(;;) a.push(Buffer.alloc(8*1024*1024, 1));' >/dev/null 2>&1 \
    || { fail "OOM-container" "docker create misslyckades"; return 0; }

  docker start -a "$OOM_CONTAINER" >/dev/null 2>&1
  local code=$?
  if [ "$code" -eq 137 ]; then
    pass "OOM exitkod" "137 (SIGKILL från cgroupen)"
  else
    fail "OOM exitkod" "$code, förväntade 137"
  fi

  local oomkilled
  oomkilled="$(docker inspect --format '{{.State.OOMKilled}}' "$OOM_CONTAINER" 2>/dev/null)"
  [ "$oomkilled" = "true" ] \
    && pass "OOMKilled" "true" \
    || fail "OOMKilled" "$oomkilled, förväntade true"

  local health
  health="$(wait_healthy)"
  [ "$health" = "healthy" ] \
    && pass "appen efter OOM" "healthy" \
    || fail "appen efter OOM" "status $health"

  docker rm -f "$OOM_CONTAINER" >/dev/null 2>&1 || true
}

step_enospc() {
  section "steg 13: kontrollerad ENOSPC"
  local before after
  before="$(sha256sum "$DATA_DIR/studyreward.db" 2>/dev/null | awk '{print $1}')"

  # Litet tmpfs i stället för loopback-disk: samma ENOSPC utan root och utan
  # att röra värdens filsystem.
  local listing
  docker run --rm --read-only --user 1000:1000 \
    --tmpfs /tmp:rw,noexec,nosuid,size=64m \
    --tmpfs /backup:rw,nosuid,size=16m \
    -v "$DATA_DIR:/var/lib/studyreward:ro" \
    "$IMAGE" sh -c 'node scripts/backup.mjs --data-dir /var/lib/studyreward --backup-dir /backup --keep 1; echo "backup_exit=$?"; echo "---innehall---"; ls -a /backup' \
    >"$WORK/enospc-backup.log" 2>&1

  if grep -q 'backup_exit=0' "$WORK/enospc-backup.log"; then
    fail "backup mot 16 MiB tmpfs" "backupen rapporterade OK, förväntade ENOSPC"
  else
    pass "backup mot 16 MiB tmpfs" "exit != 0"
    grep -qiE 'ENOSPC|utrymme|plats' "$WORK/enospc-backup.log" \
      && pass "ENOSPC-meddelande" "$(grep -oiE '(ENOSPC|utrymme|plats)[^"]{0,60}' "$WORK/enospc-backup.log" | head -1)" \
      || blocked "ENOSPC-meddelande" "loggen namnger inte orsaken"
  fi

  # Listan tas i samma container som skrev, eftersom tmpfs /backup försvinner
  # när containern avslutas. En halv katalog syns därför bara här.
  listing="$(sed -n '/---innehall---/,$p' "$WORK/enospc-backup.log")"
  if printf '%s' "$listing" | grep -qE 'clean-|\.partial'; then
    fail "ingen halv backup" "en .partial eller clean-* ligger kvar i /backup"
  else
    pass "ingen halv backup" "arbetskatalogen är städad"
  fi

  # Förkontrollen ska stoppa restore innan något skrivs.
  local newest
  newest="$(cat "$WORK/newest.txt" 2>/dev/null)"
  if [ -n "$newest" ]; then
    if STUDYREWARD_RESTORE_TMPFS_SIZE=16m \
        compose --profile ops run --rm --no-deps restore \
        node scripts/restore.mjs "/backup/$newest" --data-dir /var/lib/studyreward --yes --app-stopped \
        >"$WORK/enospc-restore.log" 2>&1; then
      fail "restore med 16 MiB tmpfs" "accepterades, förväntade avbrott i förkontrollen"
    else
      pass "restore med 16 MiB tmpfs" "avbröts (exit != 0)"
    fi
  else
    blocked "restore med 16 MiB tmpfs" "ingen backup från steg 9"
  fi

  after="$(sha256sum "$DATA_DIR/studyreward.db" 2>/dev/null | awk '{print $1}')"
  [ "$before" = "$after" ] \
    && pass "datan orörd efter ENOSPC" "${before:0:12}…" \
    || fail "datan orörd efter ENOSPC" "hash ändrades"

  local health
  health="$(wait_healthy)"
  [ "$health" = "healthy" ] \
    && pass "appen under ENOSPC-provet" "healthy" \
    || fail "appen under ENOSPC-provet" "status $health"
}

run_all() {
  prepare_workspace
  step_config || true
  step_build || true
  step_start || true
  step_stats || true
  step_ops_limits || true
  step_persistence || true
  step_sigterm || true
  make_big_dataset || true
  step_backup || true
  step_restore_guard || true
  step_restore || true
  step_oom || true
  step_enospc || true
  step_payments_disabled || true
  step_email_readiness || true
}

summary() {
  section "sammanfattning"
  printf 'PASS %d  FAIL %d  BLOCKED %d\n' "$PASS_N" "$FAIL_N" "$BLOCKED_N"
  if [ "$FAIL_N" -gt 0 ]; then
    log "Provet är INTE godkänt. Rätta felen och kör om."
    return "$EXIT_FAIL"
  fi
  if [ "$BLOCKED_N" -gt 0 ]; then
    log "Provet är ofullständigt: minst en kontroll är BLOCKED."
    log "BLOCKED är aldrig PASS. Kör om på en maskin som uppfyller kraven."
    return "$EXIT_BLOCKED"
  fi
  log "Alla kontroller är PASS."
  return "$EXIT_OK"
}

# ----------------------------------------------------------------------- main

while [ $# -gt 0 ]; do
  case "$1" in
    --run) RUN=1 ;;
    --help|-h) usage; exit "$EXIT_OK" ;;
    *) die_usage "okänd flagga: $1" ;;
  esac
  shift
done

case "$BASE" in
  ''|'/') die_usage "SR_CHECK_WORK/TMPDIR får inte vara tom eller /" ;;
esac
[ -d "$BASE" ] || die_usage "bas-katalogen $BASE finns inte"

# Skyddsräcken mot att provet rör en riktig installation: eget projektnamn och
# en egen image-tagg. `down -v` och `build` skulle annars kunna stoppa
# produktionsstacken eller skriva över dess rollback-image.
case "$PROJECT" in
  sr-docker-check*|sr-check-*) ;;
  *) die_usage "SR_CHECK_PROJECT måste börja med sr-docker-check eller sr-check (fick: $PROJECT)" ;;
esac
case "$IMAGE" in
  *:local|studyreward:latest)
    die_usage "SR_CHECK_IMAGE=$IMAGE kan skriva över produktionsimagen. Använd t.ex. studyreward:check." ;;
  *:*) ;;
  *) die_usage "SR_CHECK_IMAGE=$IMAGE saknar tagg" ;;
esac
if have docker && docker ps --format '{{.Names}}' 2>/dev/null | grep -qx 'studyreward-app'; then
  die_usage "containern studyreward-app körs på den här värden; kör provet på en isolerad maskin"
fi

trap on_exit EXIT INT TERM

log "StudyReward Docker-publiceringsprov"
log "repo:   $ROOT"
log "läge:   $([ "$RUN" -eq 1 ] && echo 'RUN (ändrar containrar och filer)' || echo 'DRY-RUN (bara kontroll)')"

static_checks
if [ "$FAIL_N" -gt 0 ]; then
  summary
  log "Ett statiskt prov blev FAIL. Rätta det innan Docker-provet körs."
  exit "$EXIT_FAIL"
fi

if ! env_preflight; then
  print_plan
  log ""
  log "BLOCKED: miljön uppfyller inte kraven. Inget prov kördes."
  log "Ingen kontroll i det här läget får rapporteras som PASS."
  exit "$EXIT_BLOCKED"
fi

if [ "$RUN" -eq 0 ]; then
  print_plan
  log ""
  log "DRY-RUN klar: miljön är redo. Kör med --run för att köra proven."
  log "Inga containrar startades och ingen fil utanför arbetskatalogen ändrades."
  exit "$EXIT_OK"
fi

run_all
summary
code=$?
[ "$code" -eq 0 ] && log "Tid: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
exit "$code"
