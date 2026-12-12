# H3.6.95 – Granskning, stall-bevis och leverantörskedja

Senast uppdaterad: 2026-12-09

Detta dokument sammanfattar H3.6.95: en oberoende genomgång av all säkerhetskritisk
kod, den nya diagnostiken för main-thread-stall, de rättade LOW-fynden och
pinningen av Docker-imagen och Docker-APT-nyckeln. Inget tröskelvärde i en
befintlig kontroll har sänkts, ingen rate limit har tagits bort och scrypt är
oförändrat (N=131072, r=8, p=1).

## 1. Vad som granskades

| Område | Filer | Resultat |
|---|---|---|
| Autentisering, session, CSRF, XSS, SQL, SSRF, uppladdning, kvoter | `server/*.mjs` | Inga CRITICAL/HIGH/MEDIUM. Fyra LOW, se §3 |
| Data, backup, restore, offsite, skal | `scripts/*.mjs`, `deploy/*.sh`, `deploy/lib/*` | Två MEDIUM och sex LOW, alla rättade eller dokumenterade |
| Docker, Caddy, systemd, CI | `Dockerfile`, `docker-compose.yml`, `.github/workflows/*`, `deploy/Caddyfile`, `deploy/host-setup.sh` | Två MEDIUM, fem LOW, se §3 |

Granskningen gjordes som statisk läsning plus isolerade körningar under `TMPDIR`.
Docker, Caddy, systemd och en riktig 4 vCPU-server finns inte i arbetsmiljön, så
allt som kräver dem är **BLOCKED** eller **NOT VERIFIED** (§7).

## 2. Nya fynd och rättningar

| # | Allvar | Fynd | Åtgärd | Bevis |
|---|---|---|---|---|
| 1 | MEDIUM | `deploy/backup.sh` anropade `docker compose` utan `STUDYREWARD_DATA_DIR`/`STUDYREWARD_BACKUP_DIR`. Compose monterade då standardkatalogerna medan skriptet letade i `DATA_DIR`/`BACKUP_DIR`; en körning kunde verifiera fel volym och avbryta varje gång | Variablerna exporteras från `DATA_DIR`/`BACKUP_DIR`; ett avvikande värde i skalet avbryter | `h3695-fixes` G: docker-attrappen får exakt rätt två värden |
| 2 | MEDIUM | Appcontainern hade backupkatalogen skrivbar. En komprometterad app kunde radera historiken eller lägga in en förfalskad backup | `:ro` i apptjänsten; bara `ops`-jobbet har skrivrätt | `docker-compose.yml` (statisk kontroll; runtime är BLOCKED) |
| 3 | MEDIUM | `OFFSITE_LOCAL_DIR` accepterade vilken absolut sökväg som helst. `install -d -m 700` kunde sätta 0700 på `/etc` och skriva backuper där | `require_local_dir`: absolut, ingen `..`, inga kontrolltecken, ingen systemkatalog, ingen symlink i något led, valfri `OFFSITE_LOCAL_ROOT` | `h3695-fixes` F (sex avvisade värden) |
| 4 | MEDIUM | Lokal offsite-transport skrev direkt till det färdiga namnet. En avbruten eller felaktig kopia låg kvar som en komplett fil | Skriv till `.part.<pid>`, verifiera SHA-256, `mv -n`, ta bort filen vid felaktig återläsning | `h3695-fixes` E/F |
| 5 | LOW | SSH-transporten lämnade `.<namn>.part` vid avbrott och kunde lämna en overifierad fil med färdigt namn | Delnamn per process, `trap cleanup_part`, borttagning av den egna filen vid felaktig hash, städning av delar äldre än 60 min | `offsite-ssh-quoting` (82 PASS) och `h3695-fixes` E |
| 6 | LOW | Larmets curl saknade `--fail`; ett 4xx/5xx från webhooken såg ut som en lyckad leverans | `--fail` tillagt. Retry skickar samma JSON-body (verifierat: `--data-binary @-` läses in en gång) | `h3695-fixes` D |
| 7 | LOW | `DATA_DIR` och `COMPOSE_DIR` i `backup.sh` kontrollerades inte (relativ sökväg, `..`, systemkatalog, symlink) | `require_host_dir` för båda; symlink till databasfilen avvisas | `h3695-fixes` G |
| 8 | LOW | En halv `clean-*`-katalog (SIGKILL) räknades som en färsk backup | Bara kataloger med `SHA256SUMS` räknas | `monitoring-alerts` 42 PASS |
| 9 | LOW | Offsite-fräschkontroll räknade dolda `.part`-filer som en ny kopia | Dolda filer undantas | `offsite-ssh-quoting` |
| 10 | LOW | Webhookens rå-body hade ingen tidsgräns; en långsam body kunde hålla en socket och kringgå spärren | `WEBHOOK_BODY_TIMEOUT_MS` (10 s), 408 räknas som misslyckat försök | `server/index.mjs`; produktionssviten |
| 11 | LOW | Kontoraderingen tog bort filerna före databaskommitten | Databaskontot raderas först, filerna städas efter commit | `server/index.mjs` |
| 12 | LOW | Dockerfile använde en flytande frontend- och basimage-tagg | Frontend-raden borttagen; basimagen pinnad till digest (§4) | `Dockerfile`, `h3695-fixes` A |
| 13 | LOW | host-setup skrev bara ut Docker-nyckelns fingeravtryck | Nyckeln jämförs med hela fingeravtrycket och avbryter vid avvikelse (§5) | `h3695-fixes` B |

Varje rättning har ett regressionstest i `tests/security/h3695-fixes.test.mjs`,
`tests/security/offsite-ssh-quoting.test.mjs` eller
`tests/security/monitoring-alerts.test.mjs`.

## 3. LOW-fynd från H3.6.94 – slutstatus

| Fynd | Status | Grund |
|---|---|---|
| A. Base image digest | **ÅTGÄRDAT** | Pinnad till `sha256:f3690d9…`, se §4 |
| B. Docker GPG fingerprint | **ÅTGÄRDAT** | Hela fingeravtrycket jämförs, se §5 |
| C. fail2ban | **ACCEPTERAT** | Se nedan |
| D. `curl --retry` och stdin | **ÅTGÄRDAT** | `--fail` tillagt; body är oförändrad på varje försök |
| E. Offsite `.part` | **ÅTGÄRDAT** | Per-process-del, trap, borttagning vid fel, 60-minutersstädning |
| F. `OFFSITE_LOCAL_DIR` | **ÅTGÄRDAT** | `require_local_dir` med systemkatalog- och symlinkkontroll |
| G. `DATA_DIR` i backup.sh | **ÅTGÄRDAT** | Absolut, ingen `..`, ingen systemkatalog, ingen symlink |
| H. LOW-1 och LOW-3 | **ACCEPTERAT** | Oförändrad risk, se nedan |

### C. fail2ban

Risken bedöms som tillräckligt låg utan fail2ban:

- SSH är nyckelbaserat (`PasswordAuthentication no`, `PermitRootLogin
  prohibit-password`) och härdningen kräver en fungerande nyckel.
- `ufw limit` ger 6 nya anslutningar per 30 s per källa; `MaxAuthTries 3` och
  `LoginGraceTime 20` begränsar varje anslutning.
- Appens egna gränser (inloggning per konto och per IP, webhook-spärr) ligger
  framför appen, inte bakom SSH.

Ett fail2ban-beroende skulle lägga till en daemon som läser journalen och
ändrar brandväggen, med nya fellägen (okänd loggformat, dubbla regler, egen
lockout). Det är inte motiverat för en enda administratörsnyckel. Om kraven
ändras (lösenords-SSH eller flera användare) ska fail2ban införas tillsammans
med en testad jail för `sshd`.

### H. LOW-1 och LOW-3 (H3.6.93)

- **LOW-1, kontospärr efter fem fel:** fortfarande accepterad. Spärren är det
  enda skyddet mot gissning mot ett enskilt konto; att höja gränsen eller släppa
  igenom ett korrekt lösenord vore att sänka en tröskel. Återställning häver
  spärren, och per IP gäller 50 fel per 15 minuter.
- **LOW-3, registrering avslöjar e-post via 409:** fortfarande accepterad. Ett
  generiskt svar kräver ett nytt mejlflöde med nya kvarvarande risker, och
  fyndet ger bara "adressen finns", inte åtkomst. Registreringen är begränsad
  till 10 konton per IP och 10 minuter.

Riskbilden är oförändrad sedan H3.6.93, så ingen kod ändrades för dessa två.

### Ytterligare en LOW som inte ändrades

`actions/checkout` i CI behåller `GITHUB_TOKEN` i `.git/config`
(`persist-credentials` är inte satt). `scripts/validate-workflows.mjs` tillåter
inte `with:` på checkout i CI, och att luckra den regeln vore att ändra en
grind. Risken är låg: token är `contents: read`, runners är efemära och
PR-koden kör redan i jobbet. Fyndet dokumenteras i stället för att rättas.

## 4. Docker base image – verifierad digest

| Fält | Värde |
|---|---|
| Tag | `node:24-bookworm-slim` |
| Registry | `registry-1.docker.io`, repo `library/node` |
| Digest (index, multi-arch) | `sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f` |
| Plattformar i indexen | `linux/amd64`, `linux/arm64/v8`, `linux/ppc64le` (+ tre attestations) |
| Debian | bookworm (12), slim |

Bevis:

1. En anonym pull-token hämtades från `auth.docker.io` för `library/node`.
2. Manifestlistan hämtades med `Accept: application/vnd.oci.image.index.v1+json`.
   Svaret innehöll `Docker-Content-Digest: sha256:f3690d9…`.
3. SHA-256 av svarets exakta bytes beräknades lokalt och är **identisk** med
   headern. Digesten hör alltså till det dokument som listar plattformarna.
4. `linux/amd64`-manifestet i listan är `sha256:8e12e31d…`; Docker väljer det
   automatiskt när digesten är en index-digest.

Dockerfile använder `ARG NODE_BASE=node:24-bookworm-slim@sha256:f3690d9…`.
Uppdateringsproceduren finns i `docs/hosting-setup.md` §4. Ett gissat eller
förkortat digestvärde kan inte smyga in: värdet måste vara 64 hexadecimala
tecken och hämtas från registret.

## 5. Docker APT-nyckel – verifierat fingeravtryck

| Fält | Värde |
|---|---|
| Fil | `https://download.docker.com/linux/debian/gpg` |
| SHA-256 på filen | `1500c1f56fa9e26b9b8f42452a553675796ade0807cdce11975eb98170b3a570` |
| Fingeravtryck (primärnyckel) | `9DC858229FC7DD38854AE2D88D81803C0EBFCD88` |
| Krypteringssubnyckel | `D3306A018370199E527AE7997EA0A9C3F273FCD8` |
| UID | `Docker Release (CE deb) <docker@docker.com>` |

Fingeravtrycket räknades fram lokalt med `gpg --show-keys --with-colons` och
jämfördes mot tre oberoende hämtningar:

1. samma nyckelfil från `download.docker.com/linux/debian/gpg`,
2. `download.docker.com/linux/ubuntu/gpg` (identisk fil, samma SHA-256),
3. `keyserver.ubuntu.com` (samma primärnyckel och subnyckel).

`deploy/host-setup.sh` jämför den hämtade nyckelns fingeravtryck med det pinnade
värdet **innan** nyckeln installeras, och avbryter om värdet skiljer sig, om
nyckeln är återkallad eller om den har gått ut. Kort key-ID används inte.

**Rotation:** när Docker byter nyckel publiceras den nya på samma URL. Då ska
operatören (1) hämta filen, (2) räkna fram fingeravtrycket, (3) jämföra med
Dockers publicerade värde och med keyserver.ubuntu.com, (4) ändra
`DOCKER_GPG_FINGERPRINT` i en granskad commit, (5) köra `host-setup.sh` igen.
Skriptet vägrar installera en nyckel som inte matchar, så ett byte kan inte ske
av misstag.

## 6. Stall – diagnostik och bevis

Diagnostiken ligger i `tests/support/stall-diagnostics.mjs` (förladdning),
`tests/support/stall-sampler.mjs` (Worker) och `scripts/analyze-stall-log.mjs`
(analys). Den mäter:

- event-loop-fördröjning var 50 ms (tröskel 250 ms),
- event-loop-utilization var 500 ms,
- GC per sekund samt enstaka GC över 100 ms,
- CPU-tid (user/system), RSS, trådar, schemaläggningsväntan (`schedstat`),
  CPU-pressure (`/proc/pressure/cpu`), `wchan` och `write_bytes` var 100 ms,
- synkrona SQLite- och fs-anrop över 50 ms,
- aktiva resurser och minne vid själva pausen.

Skrivningen sker i en Worker-tråd, så loggen överlever att main thread står
still. Inga request-bodies, tokens, cookies eller adresser loggas.

Resultaten från H3.6.95 finns i `docs/capacity-report.md` §7.
