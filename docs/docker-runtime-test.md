# Docker – build och runtime-test (H3.6.93)

Det här dokumentet är den exakta körplanen för att bevisa Docker-checklistan
på en maskin som har Docker. **Ingen del av det har körts i den här miljön.**
Drift och felsökning står i [OPERATIONS-RUNBOOK.md](OPERATIONS-RUNBOOK.md);
den här filen är publiceringsprovet, inte den dagliga driften.

## 0. Status i den här miljön: BLOCKED

| Kontroll | Resultat |
| --- | --- |
| `command -v docker` | tomt – binären finns inte |
| `docker compose version` | kan inte köras |
| `docker compose config` | kan inte köras |
| build, up, healthcheck, SIGTERM | kan inte köras |

Maskinen är dessutom en oprevilegierad sandbox (`id -u` ≠ 0, ingen
`systemd`, `nproc` = 2). Docker saknas i basavbildningen och att installera
det skulle kräva root och en daemon som inte får plats i den här miljön.
Därför är **hela avsnitt 2 ett NOT VERIFIED**, inte ett PASS.

Det som gick att göra här är en statisk granskning av `Dockerfile`,
`docker-compose.yml` och `.dockerignore` mot serverkoden. Resultatet står i
avsnitt 9.

## 0.1 H3.7.01: förkontroll av minne och tmpfs före varje jobb

`scripts/ops-preflight.mjs` körs först i `scripts/backup.mjs` (skapa och
`--verify`) och i `scripts/restore.mjs`. `deploy/backup.sh` har samma två
kontroller före `docker compose run`. Kontrollerna är:

| Kontroll | Underlag | Avbryter när |
| --- | --- | --- |
| Ledigt utrymme på /tmp | `statfs` | behovet är större än ledigt utrymme |
| tmpfs-tak | `size=` i `/proc/self/mountinfo` | taket är mindre än behovet |
| cgroup-minnestak | `/sys/fs/cgroup/memory.max` (v2) eller `memory.limit_in_bytes` (v1) | behov + 512 MiB marginal, eller använt + behov, överstiger taket |
| tmpfs mot minnestak | mountinfo + cgroup | tmpfs-tak + 512 MiB överstiger cgroup-taket (felkonfigurerad compose) |
| Värdens minnesbudget | `/proc/meminfo` | app 1024 MiB + ops 1792 MiB överstiger värdens RAM |
| Värdens lediga minne | `MemAvailable` | ledigt minne under behov + 512 MiB |
| Målkatalog | `statfs` | datakatalogen (återställning) eller backupkatalogen (backup) har för lite plats |

Behovet räknas, inte gissas: databasens storlek plus uppladdningsträdets
storlek för en backup, och databasens storlek plus den uppackade storleken ur
`tar -tvzf` för en verifiering eller återställning. Okända värden (cgroup
`max`, en `/tmp` som inte är tmpfs) ger en **varning**, aldrig ett falskt PASS.

Provat utan Docker: `tests/security/ops-preflight.test.mjs` (43 kontroller)
prövar varje gräns med påhittade värden och ett CLI-fall mot en fixtur av
`/proc` och `/sys`. **BLOCKED:** en riktig container med tmpfs, en riktig
OOM-död och `docker stats` på 4 vCPU.

## 1. Förutsättningar på testmaskinen

* Linux med Docker Engine 27+ och Docker Compose v2 (`docker compose version`).
* 2 vCPU räcker för funktionstestet. 4 vCPU krävs bara för kapacitetstestet
  (se `docs/capacity-4vcpu.md`).
* En **tom, isolerad** maskin eller VM. Använd aldrig riktig produktionsdata.
* Repot utcheckat, t.ex. i `/opt/studyreward-test`.

```bash
cd /opt/studyreward-test
docker compose version
docker info --format '{{.ServerVersion}} {{.Driver}}'
```

## 2. Skapa testmiljö (isoleras från produktion)

Compose-filen läser `/etc/studyreward/env`. Skapa den med **testvärden** på
testmaskinen (aldrig riktiga nycklar):

```bash
sudo install -d -m 700 /etc/studyreward
sudo tee /etc/studyreward/env >/dev/null <<'EOF'
APP_ORIGIN=http://127.0.0.1:18080
COOKIE_SECURE=0
RATE_LIMIT_STORE=sqlite
EOF
sudo chmod 600 /etc/studyreward/env
```

Skapa data- och backupkataloger med rätt ägare (uid/gid 1000 = containerns
`node`-användare). Utan detta kan SQLite inte skapa DB/WAL/SHM:

```bash
sudo install -d -o 1000 -g 1000 -m 700 /srv/sr-test-data
sudo install -d -o 1000 -g 1000 -m 700 /srv/sr-test-backups
```

Testoverride: annan port, egen datakatalog och utvecklingsläge så att
registrering ger en session utan e-postutskick. Lägg den **utanför** repot:

```bash
cat > /tmp/docker-compose.test.yml <<'EOF'
services:
  app:
    environment:
      NODE_ENV: development
      PORT: "8080"
      DATA_DIR: /var/lib/studyreward
    ports: !override
      - "127.0.0.1:18080:8080"
    volumes: !override
      - /srv/sr-test-data:/var/lib/studyreward
      - /srv/sr-test-backups:/var/lib/studyreward/backups
  backup:
    volumes: !override
      - /srv/sr-test-data:/var/lib/studyreward:ro
      - /srv/sr-test-backups:/backup
EOF
```

`!override` kräver Compose 2.24+. På äldre versioner: sätt
`STUDYREWARD_DATA_DIR` och `STUDYREWARD_BACKUP_DIR` i skalet i stället och
hoppa över `ports`/`volumes` i overriden (porten blir då 8080).

```bash
export STUDYREWARD_DATA_DIR=/srv/sr-test-data
export STUDYREWARD_BACKUP_DIR=/srv/sr-test-backups
export COMPOSE_PROJECT_NAME=sr-test
```

## 3. `docker compose config` – statisk sanning

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml config > /tmp/sr-compose-config.yml
grep -E 'read_only|cap_drop|no-new-privileges|published|target|stop_grace_period|user' /tmp/sr-compose-config.yml
```

Förväntat (app-tjänsten):

| Fält | Värde |
| --- | --- |
| `read_only` | `true` |
| `cap_drop` | `[ALL]` |
| `security_opt` | `no-new-privileges:true` |
| `published` (ports) | `18080` (test) / `8080` (drift), host-IP `127.0.0.1` |
| `user` | `1000:1000` |
| `stop_grace_period` | `30s` |
| `tmpfs` | `/tmp` med `noexec,nosuid` (appen 256 MB, backupjobbet 2 GB) |
| `healthcheck` | `node -e fetch(.../api/ready)` (readiness; Caddy använder `/api/health`) |

Kontrollera också att inga hemligheter fastnar i den utskrivna configen:

```bash
grep -Ei 'api_key|secret|password|token' /tmp/sr-compose-config.yml && echo "FEL: hemlighet i config" || echo "OK: inga hemligheter"
```

## 4. Build

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml build --no-cache app
docker image inspect studyreward:local --format '{{.Config.User}} {{json .Config.Env}}'
```

Förväntat: `node` (eller tom, eftersom compose sätter `1000:1000`) och
`NODE_ENV=production` i image-Env. Inga nycklar i `Config.Env`.

Kontrollera att data och hemligheter inte hamnade i imagen:

```bash
docker run --rm --entrypoint sh studyreward:local -c 'ls -a /app; ls /app/data 2>&1; ls -a /app | grep -E "^\.env" || true'
```

Förväntat: ingen `/app/data`, ingen `.env*`, ingen `node_modules/.cache`.

## 5. Start och healthcheck

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml up -d app
# Healthchecken har start_period 30 s. Polla i upp till 60 s i stället för att
# läsa status en gång och råka se "starting".
for i in $(seq 1 60); do
  status=$(docker inspect --format '{{.State.Health.Status}}' studyreward-app 2>/dev/null)
  [ "$status" = "healthy" ] && break
  sleep 1
done
echo "health=$status"
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml ps
curl -fsS http://127.0.0.1:18080/api/ready
curl -fsS http://127.0.0.1:18080/api/health
```

Förväntat: `healthy`, JSON från `/api/ready` med `checks.database: "ok"` och
JSON från `/api/health` utan `checks` (liveness). Healthchecken i Dockerfile och
compose frågar `/api/ready`; Caddy frågar `/api/health`. Loggen ska visa att
servern lyssnar på `0.0.0.0:8080`:

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml logs --tail=30 app
```

## 6. Runtime-säkerhet via `docker inspect`

```bash
docker inspect studyreward-app --format '
read_only={{.HostConfig.ReadonlyRootfs}}
cap_drop={{json .HostConfig.CapDrop}}
security_opt={{json .HostConfig.SecurityOpt}}
port_binding={{json .HostConfig.PortBindings}}
user={{.Config.User}}
memory={{.HostConfig.Memory}}'
```

Förväntat: `read_only=true`, `cap_drop=["ALL"]`,
`security_opt=["no-new-privileges:true"]`,
`port_binding={"8080/tcp":[{"HostIp":"127.0.0.1","HostPort":"18080"}]}`,
`user=1000:1000`.

Bevisa att rotfilsystemet är skrivskyddat och att `/tmp` är tmpfs:

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml exec app sh -c 'touch /app/ska-faila' ; echo "exit=$?"
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml exec app sh -c 'mount | grep " /tmp "'
```

Förväntat: `exit=1` (Read-only file system) och `/tmp` monterad som `tmpfs`
med `noexec,nosuid`.

Bevisa att porten bara nås på loopback (från en annan värd i samma nät ska
anslutningen nekas):

```bash
ss -ltnp | grep 18080        # ska visa 127.0.0.1:18080, inte 0.0.0.0:18080
```

## 7. Persistent SQLite-volym och UID/GID

```bash
BASE=http://127.0.0.1:18080
EMAIL="docker-$(date +%s)@example.test"
curl -fsS -c /tmp/sr-cookie -H 'Content-Type: application/json' \
  -H 'X-Requested-With: studyreward' \
  -d "{\"email\":\"$EMAIL\",\"password\":\"TestLosenord12345\",\"name\":\"Docker\"}" \
  "$BASE/api/auth/register" | head -c 300; echo
stat -c '%u:%g %a %n' /srv/sr-test-data /srv/sr-test-data/studyreward.db \
  /srv/sr-test-data/studyreward.db-wal /srv/sr-test-data/studyreward.db-shm
```

Förväntat: registreringen ger `201`, och **alla** filer ägs av `1000:1000`.
Databasen och WAL/SHM ska vara `600` (katalogen `700`).

Starta om containern och bevisa att datan finns kvar:

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml restart app
sleep 8
curl -fsS -b /tmp/sr-cookie "$BASE/api/auth/me" | head -c 200; echo
```

Förväntat: samma användare som före omstarten.

## 8. SIGTERM och graceful shutdown

```bash
start=$(date +%s)
docker stop -t 30 studyreward-app
end=$(date +%s)
echo "stopptid=$((end-start))s"
docker inspect studyreward-app --format 'exit={{.State.ExitCode}}'
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml logs --tail=20 app | grep -E 'Scrypt-kö|Admission|WAL'
```

Förväntat: `exit=0`, stopptiden är kortare än `stop_grace_period` (30 s) och
loggen visar att kön tömdes och WAL checkpointades. Ingen `SIGKILL` (exit 137).
H3.7.13: raden `Avstängning: avbröt N väntande inloggningsfördröjningar.` ska
finnas. N får vara 0 i en tom testkörning; poängen är att ingen 30-minuters-
timer håller kvar processen. Redan accepterade scrypt-arbeten får köras klart;
först efter tömningen avbryts eventuella rester, med raden `Avstängning: avbröt
M kvarvarande väntande scrypt-arbeten efter tömningen.`.

## 9. Backup och restore i containern

```bash
# Backup (körs som uid 1000 mot den monterade datakatalogen)
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml \
  --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --data-dir /var/lib/studyreward --keep 7

NEWEST=$(find /srv/sr-test-backups -maxdepth 1 -type d -name 'clean-*' -printf '%f\n' | sort | tail -n 1)
echo "nyaste=$NEWEST"
(cd "/srv/sr-test-backups/$NEWEST" && sha256sum --check --strict SHA256SUMS)

# Verifiering med appens eget verktyg
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml \
  --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify "/backup/$NEWEST"
```

Förväntat: `PASS: backupen är komplett, läsbar och verifierad.` och att
`/srv/sr-test-backups/$NEWEST` ägs av `1000:1000`.

**Restore ska köras på värden, inte i en sidocontainer.** Restore-skriptet
kontrollerar att inget lyssnar på appens port. En ny container har ett eget
nätverksnamnrum och ser därför aldrig appens socket, så kontrollen skulle bli
verkningslös.

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml stop app
node scripts/restore.mjs "/srv/sr-test-backups/$NEWEST" \
  --data-dir /srv/sr-test-data --port 18080 --yes
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml start app
sleep 8
curl -fsS -b /tmp/sr-cookie "$BASE/api/auth/me" | head -c 200; echo
```

Förväntat: restore rapporterar kontrollerad återställning, ägaren är kvar
`1000:1000`, och samma konto kan logga in efter start.

## 10. Städa testmiljön

```bash
docker compose -f docker-compose.yml -f /tmp/docker-compose.test.yml down -v
sudo rm -rf /srv/sr-test-data /srv/sr-test-backups /tmp/sr-cookie /tmp/sr-compose-config.yml
```

`down -v` tar bara testprojektets volymer (`COMPOSE_PROJECT_NAME=sr-test`).
Kontrollera namnet innan du kör kommandot på en delad maskin.

## 11. Statisk granskning som gjordes här (PASS/FAIL per punkt)

| Punkt | Status | Bevis |
| --- | --- | --- |
| Multi-stage build | PASS (statiskt) | `Dockerfile`: `deps` → runtime |
| Icke-root | PASS (statiskt) | `USER node` + `user: "1000:1000"` |
| UID/GID mot värdkatalog | PASS (statiskt) | compose `user`, `deploy/host-setup.sh` `install -d -o 1000` |
| `read_only` | PASS (statiskt) | `read_only: true` i båda tjänsterna |
| `/tmp` som tmpfs | PASS (statiskt) | `tmpfs: /tmp:rw,noexec,nosuid` |
| `cap_drop: ALL` | PASS (statiskt) | båda tjänsterna |
| `no-new-privileges` | PASS (statiskt) | båda tjänsterna |
| Loopback-port | PASS (statiskt) | `127.0.0.1:8080:8080` |
| Healthcheck `/api/ready` | PASS (statiskt) | route är `public: true`; compose + Dockerfile; Caddy använder `/api/health` (liveness) |
| Persistent volym | PASS (statiskt) | bind mount för DATA_DIR och backups |
| SIGTERM/exec-form | PASS (statiskt) | `CMD ["node", ...]`, `stop_grace_period: 30s` |
| Inga hemligheter i imagen | PASS (statiskt) | `.dockerignore` `.env*`, `env_file` bara i compose |
| `.dockerignore` | PASS (statiskt) | `node_modules`, `data`, `.git`, `tests`, `docs`, `*.db*` |
| Skrivningar utanför DATA_DIR | PASS (statiskt) | endast `DATA_DIR/uploads` och `os.tmpdir()` |
| Faktisk build/up/health/SIGTERM/backup/restore | **NOT VERIFIED** | Docker saknas |

### Kända risker som bara runtime kan avgöra

1. `read_only: true` kombinerat med `node:sqlite` – SQLite skriver tempfiler
   till `/tmp`, som är tmpfs. Fungerar i teorin; måste bevisas i körning 29.
2. Bind-monterade kataloger som Docker själv skapar blir `root:root`. Därför
   krävs `install -d -o 1000` **innan** första `up`. Utan det får man
   `SQLITE_CANTOPEN`.
3. Nested bind mount (`data` + `data/backups`) kan ge oväntad ägare på
   `backups` om värden och underkatalogen ligger på olika filsystem.
4. `start_period: 30s` kan vara för kort för en mycket stor databas vid första
   migreringen; healthchecken skulle då ge `unhealthy` innan servern hunnit
   svara.
5. Backupcontainerns `/tmp` är en tmpfs. `--verify` packar upp hela
   `uploads.tar.gz` där, så taket måste rymma det uppackade arkivet. Standard
   är 1280 MiB (`STUDYREWARD_BACKUP_TMPFS_SIZE`, H3.7.00). Är uploads större
   måste värdet höjas, annars underkänns en frisk backup med `ENOSPC`. Höj då
   också `mem_limit` i `docker-compose.yml` med samma värde, så att appen +
   ops-jobbet fortfarande ryms i värdens RAM:
   `STUDYREWARD_BACKUP_TMPFS_SIZE=2g docker compose --profile ops run --rm --no-deps backup …`
   (2 GiB tmpfs kräver `mem_limit: 2560m`.)
6. `restart: unless-stopped` startar **inte** om en container som är
   `unhealthy`; den fortsätter köra. Caddy:s `health_uri` ger då 502 tills en
   operatör agerar. Det är avsiktligt (ingen automatisk omstart av en process
   som kan ha data i minnet), men larmet i `docs/monitoring.md` måste vara på.

## 9. H3.6.97 – statisk härdning och vad som är BLOCKED

H3.6.97 lade till hårda resursgränser i `docker-compose.yml`:

| Tjänst | `mem_limit` | `pids_limit` | Räknas fram ur |
|---|---|---|---|
| app | `1g` | `256` | Topp-RSS 404 MB under 300 s last; 2 scrypt à 128 MiB + 3 uppladdningskroppar à ~70 MiB + Node-bas 122 MiB = ~589 MB värsta fall. 1 GiB är ~2,5x toppen och över larmgränsen 900 MB. |
| backup | `1792m` | `128` | Verifieringen packar upp i tmpfs (1280 MiB tak). tmpfs-sidor räknas i cgroupen, så taket är 1280 MiB + 512 MiB Node-marginal. |
| restore | `1792m` | `128` | Samma räkning som backup. Bara ett ops-jobb kör i taget. |

H3.7.00 rättade den sammanlagda minnesbudgeten. Tidigare var app 1024 MiB +
backup 2560 MiB = 3584 MiB på en värd med 4 GB, alltså bara ~450 MiB kvar
till OS, Caddy och diskcache. Nu är app 1024 MiB + ett ops-jobb 1792 MiB =
**2816 MiB**, med ~1,1 GB kvar. Höj aldrig `STUDYREWARD_BACKUP_TMPFS_SIZE`
eller `STUDYREWARD_RESTORE_TMPFS_SIZE` utan att höja `mem_limit` med samma
värde och räkna om summan mot värdens RAM.

Appen har medvetet inget CPU-tak: värden dimensioneras efter 4 vCPU och ett
`cpus:`-tak skulle tyst sänka den uppmätta kapaciteten. Backup- och
restorejobben har `cpus: "1.0"`, så en lång verifiering inte kan svälta appen
eller Caddy på en 4 vCPU-värd. `deploy/backup.sh` loggar appens hälsa före och
efter jobbet.

Siffrorna är en statisk beräkning. Ingen Docker-daemon finns här, så
`docker compose config`, `docker stats` och en verklig OOM-prov är **BLOCKED**
(se avsnitt 11).

Dessa kontroller går **inte** att göra i den här arbetsmiljön och är därför
**BLOCKED**, inte PASS:

- `docker compose config` och `docker build` (ingen Docker-daemon).
- Att läsa `HostConfig.Memory` och `HostConfig.PidsLimit` med `docker inspect`.
- Att verifiera att Node-basimens digest fortfarande är den som
  `registry-1.docker.io` svarar med (ingen garanterad registry-åtkomst).
- CI-jobbet `macos` på `macos-14` och `windows` på `windows-2022`: filerna är
  granskade statiskt, men ingen runner har körts härifrån.

Det statiska skyddet ligger i `tests/security/docker-hardening.test.mjs` och
`tests/security/workflow-runner-policy.test.mjs`.

## 10. H3.7.02 – samlad publiceringsprovning (körs på en Docker-värd)

Hela avsnittet är **BLOCKED** i den här miljön: ingen Docker-daemon, ingen
root och ingen 4 vCPU-maskin. Inget av stegen nedan är kört här. Kör dem i
ordning på en **isolerad** maskin eller VM med testdata – aldrig mot
produktion.

Samma steg ur operatörens synvinkel, med felåtgärder och rollback, finns i
`docs/OPERATIONS-RUNBOOK.md` (turkiska). De två dokumenten ska säga samma sak:
ändra båda när ett steg ändras.

### 10.0 Förberedelse (engångs)

```bash
# Isolerad katalog, aldrig /opt/studyreward (produktion).
git clone <repo> /srv/sr-publish-test && cd /srv/sr-publish-test
sudo install -d -m 700 /etc/studyreward-test
sudo install -d -o 1000 -g 1000 -m 700 /srv/sr-test-data
sudo install -d -o 1000 -g 1000 -m 700 /srv/sr-test-backups
```

Skapa `/etc/studyreward-test/env` med **testvärden**:

```
NODE_ENV=production
APP_ORIGIN=http://127.0.0.1:18080
COOKIE_SECURE=0
COOKIE_SAMESITE=lax
RATE_LIMIT_STORE=sqlite
```

Sätt `STUDYREWARD_DATA_DIR=/srv/sr-test-data` och
`STUDYREWARD_BACKUP_DIR=/srv/sr-test-backups` i skalet. Sätt även
`export COMPOSE_DIR=/srv/sr-publish-test`; `deploy/backup.sh` letar annars i
`/opt/studyreward` och stannar i 10.7. Compose läser
`/etc/studyreward/env`; för testet kan filen kopieras dit **endast** på den
isolerade maskinen, eller så används en `docker-compose.test.yml`-override.

### 10.1 `docker compose config`

```bash
docker compose config > /tmp/compose-rendered.yml; echo "exit=$?"
docker compose --profile ops config | grep -E 'mem_limit|tmpfs|cpus|pids_limit|read_only'
```

Godkänt när:

- exit 0 och inga `${...}`-platshållare utan värde,
- `mem_limit: 1073741824` för appen (1g) och `1879048192` för backup/restore,
- tmpfs `size=1342177280` (1280 MiB) för båda ops-jobben,
- `cpus: 1` på ops-jobben och inget `cpus` på appen,
- `read_only: true` på alla tre tjänsterna.

### 10.2 Image-build

```bash
docker compose build --pull 2>&1 | tee /tmp/build.log
docker image inspect studyreward:local --format '{{.Id}} {{.Config.User}}'
docker run --rm studyreward:local node -v
```

Godkänt när bygget går igenom, användaren är `node` (uid 1000) och
`node -v` visar 24.x. Kontrollera att inga hemligheter hamnade i lagren:
`docker history --no-trunc studyreward:local | grep -iE 'secret|password|api_key'` ska vara tomt.

### 10.3 Start, hälsa och gränser

```bash
docker compose up -d
docker compose ps
docker inspect studyreward-app \
  --format '{{.State.Health.Status}} mem={{.HostConfig.Memory}} pids={{.HostConfig.PidsLimit}}'
curl -fsS http://127.0.0.1:8080/api/health; echo
```

Godkänt när health är `healthy` inom 60 s, `Memory=1073741824`,
`PidsLimit=256`, och health-svaret är 200 utan databasfråga.

### 10.4 `docker stats` och cpu/memory

```bash
docker stats --no-stream --format '{{.Name}} {{.MemUsage}} {{.MemPerc}} {{.CPUPerc}} {{.PIDs}}' \
  studyreward-app | tee /tmp/stats-idle.txt
# last: 60 s enkel blandad last (t.ex. hey/ab mot /api/health och inloggning)
docker stats --no-stream --format '{{.Name}} {{.MemUsage}} {{.CPUPerc}}' studyreward-app
```

Godkänt när appens RSS är under 900 MiB (larmgränsen) och aldrig når
1024 MiB-taket. Ops-jobbet ska ligga på högst ~100 % CPU under en kärna.

### 10.5 Verifiera tmpfs på riktigt

```bash
docker compose --profile ops run --rm --no-deps backup \
  sh -c 'df -h /tmp; grep " /tmp " /proc/self/mountinfo; cat /sys/fs/cgroup/memory.max'
```

Godkänt när mountinfo visar `size=1342177280` och `memory.max` är
`1879048192`. `df -h` visar `1.3G`; jämför bytes i mountinfo, inte texten i
`df`. Kör även förkontrollen i containern:

```bash
docker compose --profile ops run --rm --no-deps backup node scripts/ops-preflight.mjs \
  --operation backup --data-dir /var/lib/studyreward --backup-dir /backup
```

Den ska skriva `Förkontroll (backup)` med `OK` på varje rad och exit 0.

### 10.6 Testdata: 300 MB databas + 600 MB uppladdningar

Skapa datan i den **isolerade** datakatalogen, aldrig i produktion:

Stoppa appen först. Att skriva 900 MB i datakatalogen medan appen kör gör
mätningen osäker och WAL kan växa mitt i provet.

```bash
docker compose stop app
# 300 MB: fyll en hjälptabell i en kopia av en tom men migrerad databas.
# Tjänsten restore har datakatalogen skrivbar; backup monterar den :ro.
docker compose --profile ops run --rm --no-deps restore node -e '
  const { DatabaseSync } = require("node:sqlite");
  const db = new DatabaseSync("/var/lib/studyreward/studyreward.db");
  db.exec("CREATE TABLE IF NOT EXISTS publish_fill (id INTEGER PRIMARY KEY, payload BLOB)");
  db.exec("BEGIN");
  const insert = db.prepare("INSERT INTO publish_fill (payload) VALUES (randomblob(1048576))");
  for (let i = 0; i < 300; i += 1) insert.run();
  db.exec("COMMIT");
  db.close();
'
# 600 MB uppladdningar i 600 filer om 1 MiB.
docker compose --profile ops run --rm --no-deps restore node -e '
  const fs = require("node:fs"); const path = require("node:path");
  const root = "/var/lib/studyreward/uploads";
  fs.mkdirSync(root, { recursive: true });
  const dir = path.join(root, "publish-load"); fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  for (let i = 0; i < 600; i += 1) fs.writeFileSync(path.join(dir, `f${i}.bin`), Buffer.alloc(1048576, i % 251), { mode: 0o600 });
'
```

Databasen får inte ha WAL kvar när storleken mäts: stäng servern (`docker
compose stop app`) eller checkpointa först. Verifiera med
`ls -lh /srv/sr-test-data/studyreward.db` (≈300 MB) och
`du -sh /srv/sr-test-data/uploads` (≈600 MB). Starta appen igen med
`docker compose start app` innan nästa steg.

**Varning:** den här datan är syntetisk. Använd den aldrig tillsammans med
riktiga konton, och kopiera aldrig in en produktionsdatabas.

### 10.7 Backup med 300 MB + 600 MB

```bash
time sudo -E deploy/backup.sh 2>&1 | tee /tmp/backup-run.log; echo "exit=${PIPESTATUS[0]}"
ls -lh /srv/sr-test-backups/clean-*/; cat /srv/sr-test-backups/clean-*/SHA256SUMS
```

Godkänt när:

- raden `datakatalogen är skrivskyddad i backupjobbet` finns,
- `Förkontroll (backup)` visar `OK` för tmpfs, cgroup och värdens minne,
- SHA256SUMS verifierar på värden (`sha256sum --check --strict`),
- `deploy/backup.sh` skriver `OK: …` (eller `DELVIS` med exit 3 om offsite
  medvetet är avstängt), aldrig `OK` när offsite saknas,
- appcontainern är `healthy` före och efter (`check_app_health`-raderna).

### 10.8 Kontrollerad OOM

```bash
# Ska dödas av cgroupen, inte av värdens OOM-killer.
docker run --rm --memory 256m --memory-swap 256m studyreward:local \
  node -e 'const a=[]; for(;;) a.push(Buffer.alloc(8*1024*1024, 1));'
echo "exit=$?"   # förväntat 137
docker compose ps   # appen ska fortfarande vara healthy
```

Godkänt när exit är 137 (SIGKILL från cgroupen), `docker inspect` visar
`OOMKilled=true` för engångscontainern och appcontainern inte påverkas.
Upprepa med appens tak i en **kopia**: starta en container med
`--memory 64m`; den ska dödas på samma sätt. Starta aldrig om appcontainern
med ett för litet tak i produktion.

### 10.9 Kontrollerad ENOSPC

```bash
# 1) För litet tmpfs: förkontrollen ska stoppa jobbet före första skrivningen.
STUDYREWARD_RESTORE_TMPFS_SIZE=16m docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs /backup/clean-<tidsstämpel> --data-dir /var/lib/studyreward --yes --app-stopped; echo "exit=$?"
# förväntat: FEL tmpfs-tak ... Avbryter, exit 1

# 2) Full disk: montera en liten loopback-disk och peka jobbet på den.
dd if=/dev/zero of=/tmp/small.img bs=1M count=64
sudo mkfs.ext4 -q /tmp/small.img
sudo mkdir -p /mnt/small-backup
sudo mount -o loop /tmp/small.img /mnt/small-backup
sudo chown 1000:1000 /mnt/small-backup
# Backupkatalogen måste vara den som compose monterar in i jobbet.
STUDYREWARD_BACKUP_DIR=/mnt/small-backup docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --data-dir /var/lib/studyreward --backup-dir /backup --keep 7; echo "exit=$?"
# förväntat: FEL ... ENOSPC, exit != 0, ingen clean-* katalog kvar
sudo umount /mnt/small-backup
rm -f /tmp/small.img
```

Godkänt när:

- förkontrollen ger exit 1 **och** datakatalogens hash (`sha256sum` före/efter)
  är oförändrad,
- en full backupdisk ger `FEL: … ENOSPC` eller `FALSKT` men aldrig `OK`,
- appcontainern fortsätter svara 200 på `/api/health` under hela provet,
- ingen halv `clean-*`-katalog ligger kvar (arbetskatalogen `.partial` städas).

### 10.10 Restore och integritet efteråt

```bash
# Appen måste vara stoppad. Containern kan inte se värdens app-process, så
# den egna kontrollen räcker inte här.
docker compose stop app
sha256sum /srv/sr-test-data/studyreward.db > /tmp/db-before.txt
time docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs /backup/clean-<tidsstämpel> --data-dir /var/lib/studyreward --yes --app-stopped
sha256sum /srv/sr-test-data/studyreward.db > /tmp/db-after.txt
diff /tmp/db-before.txt /tmp/db-after.txt && echo RESTORE_IDENTISK
docker compose start app && sleep 5
curl -fsS http://127.0.0.1:8080/api/health; echo
docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify /backup/clean-<tidsstämpel>
```

Godkänt när återställningen är byte-identisk med backupens DB, `verify` skriver
`PASS: backupen är komplett, läsbar och verifierad`, uppladdningarna har samma
antal filer och appen blir `healthy` igen. Kör även
`node scripts/verify-token-storage.mjs` efter start.

### 10.11 Backup som misslyckas får inte stoppa appen

```bash
# Gör backupkatalogen otillgänglig och kör jobbet.
sudo chmod 000 /srv/sr-test-backups
timeout 120 sudo -E deploy/backup.sh; echo "exit=$?"   # förväntat icke-noll
sudo chmod 700 /srv/sr-test-backups
curl -fsS http://127.0.0.1:8080/api/health; echo "app=$?"
docker compose ps
```

Godkänt när backupen misslyckas med ett tydligt `FEL`, exit ≠ 0, inget `OK`
skrivs, och appcontainern fortfarande är `healthy` och svarar 200. Upprepa med
en dödad container mitt i (`docker kill`) och kontrollera att nästa körning
städar `.partial` och lyckas.

### 10.12 Loggar och rollback

```bash
journalctl -u studyreward-backup -n 200 --no-pager
docker logs studyreward-app --tail 200
docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs --clean-workdirs --data-dir /var/lib/studyreward --yes
```

Vid en misslyckad återställning: arbetskatalogen `DATA_DIR/.restore-*` innehåller
journalen, och `previous/` den gamla datan. Rulla tillbaka enligt
`docs/restore-runbook.md` och använd pre-restore-backupen som skapas automatiskt.
Radera aldrig `previous/` för hand innan journalen är läst.

### 10.13 Checklista

| Steg | Förväntat | Status här |
| --- | --- | --- |
| compose config | exit 0, rätt gränser | BLOCKED |
| build | image utan hemligheter | BLOCKED |
| health | healthy < 60 s | BLOCKED |
| stats | RSS < 900 MiB | BLOCKED |
| tmpfs i containern | 1280 MiB, cgroup 1792 MiB | BLOCKED |
| backup 300/600 | verifierad, app healthy | BLOCKED |
| OOM | exit 137, app healthy | BLOCKED |
| ENOSPC | preflight stoppar, data orörd | BLOCKED |
| restore | byte-identisk, verify PASS | BLOCKED |
| backup-fel | app healthy, inget OK | BLOCKED |
| logg/rollback | journal + previous/ | BLOCKED |

Endast de statiska kontrollerna i avsnitt 9 och
`tests/security/docker-hardening.test.mjs` är körda. Allt i avsnitt 10 är
**NOT VERIFIED** tills listan är avbockad på en riktig värd.
