# Monitoring, larm och loggdisciplin (H3.6.80)

Designen utgår från vad appen faktiskt exponerar i dag. Det finns **ingen
metrics-endpoint** och ingen exporterad event-loop-mätare; allt nedan bygger på
hälsoprobet, HTTP-statusar, loggrader, `/proc`, databasfiler och de befintliga
admin-endpointerna. Inget är kopplat till en molntjänst.

## 1. Vad som mäts och varifrån

| Metrik | Källa (exakt) | Typ | Föreslagen varning | Föreslagen kritisk | Motivering |
|---|---|---|---|---|---|
| Hälsa (liveness) | `GET /api/health` → `{"ok":true,"time":...}` (`handlers.health`, ingen DB-fråga) | extern probe var 10 s; Caddy var 30 s | 2 missade svar i rad | 3 i rad (30 s) | Enkel, billig och oberoende av databasen. Mäter bara att processen och event-loopen lever. |
| Readiness | `GET /api/ready` → `{"ok":true,"checks":{"database":"ok"}}`, 503 vid DB-fel (`handlers.ready`, en `SELECT` mot schemat) | Docker-proben var 30 s; extern probe var 60 s | 2 svar i rad med 503 | 3 i rad (90 s) | Skiljer "processen lever" från "appen kan läsa databasen". Svaret namnger aldrig tabeller, sökvägar eller felmeddelanden. Docker-proben använder den här endpointen; Caddy använder `/api/health`. |
| Health-latens P95 | samma probe, mät i proben | histogram | > 500 ms i 5 min | > 2000 ms i 5 min | 2000 ms är projektets egen lastgräns (oförändrad). Uppmätt på 2 vCPU: P95 **643 ms**, max **4712 ms** (H3.6.73) och **6693/6883 ms** i två av fyra 300 s-körningar i H3.6.94 – en enstaka main-thread-paus, inte en lastnivå. Se `docs/capacity-report.md` §6–§7. P50 för login **~490 ms** (450 ms floor). På 4 vCPU förväntas P95 under 100 ms. |
| HTTP 5xx | access-logg/proxy | räknare | > 1 på 5 min | > 0,1 % av trafiken | Varje 500 är en bugg; appen svarar kontrollerat på allt annat. |
| `503 SERVICE_BUSY` | status + `error.code` | räknare | > 5/min | > 30/min i 5 min | Kommer från admission (18), body-budget (64) eller scrypt-kön (2+16). Edge-faserna i lasttestet ger legitima bursts på 12–14 st; sustained nivå är onormal. |
| `429 RATE_LIMITED` | status | räknare | > 50/min | > 200/min | Appens gränser (t.ex. 5 inloggningar/15 min per konto) ger låga tal för normal trafik; höga tal betyder attack eller trasig klient. |
| Misslyckade logins | 401 på `/api/auth/login` | räknare | > 100/min | > 500/min | 236 av 1175 förfrågningar (20 %) var 401 i lasttestet — men då var varannan förfrågan avsiktligt fel. |
| Scrypt-kö | `Scrypt-kö vid avstängning: aktiva=…, väntande=…` | logg vid shutdown | väntande > 0 vid stängning | — | Kön exporteras inte löpande; 503-takten är den praktiska indikatorn. Raden finns i `server/index.mjs:6182`. |
| Admission | `Admission vid avstängning: aktiva=…, låga=…, konton=…, källor=…` | logg vid shutdown | aktiva > 0 | — | `server/index.mjs:6183`. Samma princip: 503 är den löpande signalen. |
| Body-budget | `Auth-body-budget vid avstängning: aktiva=…, låga=…, källor=…` | logg vid shutdown | aktiva > 0 | — | `server/index.mjs:6184`. |
| CPU | `top`/`/proc/stat` | gauge | > 80 % i 5 min | > 95 % i 10 min | 2 aktiva scrypt à ~128 MiB; uppmätt **124–142 %** av 200 % under login-last på 2 vCPU. |
| RSS | `/proc/<pid>/status` `VmRSS` | gauge | > 600 MB | > 900 MB | Baslinje **122 MB**, topp **394 MB** under 300 s last (2 samtidiga scrypt). Lasttestet har 900 MiB som hårt tak. |
| File descriptors | `/proc/<pid>/fd` antal | gauge | > 70 % av `ulimit -n` | > 90 % | Budget-svepet mätte **155** öppna fd vid 128 samtidiga kroppar (baslinje 27). Compose sätter `nofile 8192` (docker-compose.yml), så 70 % = 5734 och 90 % = 7372. |
| Disk | `df` på data- och uppladdningskatalogen | gauge | > 80 % | > 90 % | Uppladdningar: 100 filer och 200 MiB per konto, 15 MiB per fil. |
| WAL-storlek | `stat -c %s data/studyreward.db-wal` | gauge | > 64 MiB | > 256 MiB | `journal_size_limit = 16 MiB`, `wal_autocheckpoint = 256` sidor (~1 MiB). En WAL som växer obegränsat betyder att checkpoint inte hinner. |
| SQLite upptagen | 5xx med `SQLITE_BUSY` i loggen, samt svarstider | räknare | någon per timme | > 10/min | `busy_timeout = 5000`; en låsspärr blockerar event-loopen i upp till 5 s. |
| Backup | `npm run verify-backups` exitkod, `node scripts/backup.mjs --verify <dir>` | jobb | ingen backup på 26 h | verifiering exit ≠ 0 | Se `docs/restore-runbook.md`; verifieringen är skrivskyddad. H3.6.99: även en **tom** backupkatalog, en backup med mode 0755 och en backup som ägs av fel uid ger exit ≠ 0. `--allow-empty` finns bara för övningskörningar. |
| Shutdown | `Avstängning klar.` (exit 0) vs `Avstängning klar med N fel.` (exit 1) | logg + exitkod | exit 1 | exit 1 två gånger i rad | `server/shutdown.mjs`; exit 1 betyder att checkpoint, transaktion eller tömning rapporterade fel. |
| Outbox | `pendingOutboxRows()` / `deadLetterOutboxRows()` (`server/outbox.mjs:307–312`), admin-API `GET /api/admin/webhook-outbox` | gauge | pending > 100 i 15 min | dead letter > 0 | Outboxen driver Stripe-händelser; en dödlåda betyder att en betalning inte synkats. |
| Stripe-avvikelser | `GET /api/admin/stripe-incidents?status=open` | gauge | > 0 i 30 min | > 5 | Incidentverktyget finns i `server/index.mjs:4029–4103`. |

## 2. Insamling utan tredjepart

Allt kan köras på samma värd med cron/systemd-timer och skrivas till en lokal
fil eller skickas till valfri mottagare senare.

Färdiga kommandon för den containerbaserade driften (appen är
`studyreward-app`, port 8080 på värdens loopback; se `docker-compose.yml`):

```bash
# 1. Hälsoprobet var 10:e sekund (exit != 0 vid fel)
curl -fsS --max-time 2 http://127.0.0.1:8080/api/health >/dev/null

# 2. RSS och antal fd (värden ur containerns egen PID på värden)
pid=$(docker inspect -f '{{.State.Pid}}' studyreward-app)
awk '/VmRSS/{print $2}' "/proc/$pid/status"
ls "/proc/$pid/fd" | wc -l

# 3. WAL och disk (värden, inte containerns sökväg)
stat -c '%s' /srv/studyreward-data/studyreward.db-wal
df -P /srv/studyreward-data | tail -1

# 4. 503/429/5xx ur appens logg (Docker json-file, inte journalctl)
docker logs --since 5m studyreward-app 2>&1 \
  | grep -c '"code":"SERVICE_BUSY"'

# 5. Backup och verifiering (systemd-timern kör deploy/backup.sh)
bash deploy/backup.sh
journalctl -u studyreward-backup.service --since '-26 hours' -o cat | grep -q 'OK: '
```

Appen skriver bara fel och livscykelhändelser, inga statuskoder per förfrågan.
**Åtkomstloggen kommer därför från Caddy** (`/var/log/caddy/studyreward-access.log`,
JSON, se `deploy/Caddyfile`) och nås med `docker logs` bara för appens egen
logg. Det är en medveten begränsning, inte ett antagande.

Event-loop-lag mäts **inte** av appen. Två alternativ:

1. Använd health-probens latens som indirekt mått (rekommenderas först).
2. Lägg till `perf_hooks.monitorEventLoopDelay` i servern och logga P99 vid
   shutdown — inte implementerat i den här omgången.

## 3. Loggdisciplin

Följande får aldrig förekomma i loggar, felmeddelanden eller svar:

- lösenord (klartext eller hash),
- sessions- och reset-token,
- rå e-postadress,
- API-nycklar (Stripe, Resend, AI, Svix),
- `Cookie`- och `Authorization`-huvuden.

Vad koden gör i dag (verifierat med grep i `server/`):

| Skydd | Plats |
|---|---|
| E-postnycklar i räknare är SHA-256, trunkerade till 32 hex — aldrig adressen | `server/index.mjs:576` (`emailKey`) |
| Kontonycklar i admission är HMAC med en processhemlighet och lever bara i minnet | `server/index.mjs:582–584` |
| Webhookloggar innehåller event-id och order-id, inte kunddata | `server/index.mjs:5246` |
| Fel loggas som `error.message`, inte som objektet | `server/index.mjs:1413`, `6057`, `6069` |
| Ingen `console.*`-rad innehåller `email` | grep gav noll träffar i `server/` |
| Shutdown-raderna innehåller bara räknare | `server/index.mjs:6182–6184` |
| Larm- och backuploggar tar bort URL:er och `token=…` innan texten skrivs | `deploy/lib/alert-json.sh` (`redact_secrets`), `deploy/backup.sh`, `deploy/offsite-backup.sh` |

**Access-loggen och tokens (H3.6.94, läst ur koden):** verifierings- och
återställningslänkarna lägger token i URL-fragmentet
(`server/index.mjs:728` `/#/verifiera?token=` och `:1724` `/#/aterstall?token=`).
Ett fragment skickas aldrig till servern och tas bort ur `Referer`, så token kan
inte hamna i Caddys åtkomstlogg. `POST /api/auth/reset` har token i JSON-kroppen,
och Caddy loggar aldrig kroppar. Det finns i dag ingen token i en query-sträng.
Caddy loggar `Cookie`, `Set-Cookie`, `Authorization` och `Proxy-Authorization` som
`REDACTED` som standard. Kvar att verifiera: att den riktiga Caddyn (och en
eventuell Cloudflare-logg) inte loggar query-strängar för andra vägar. Om en
framtida väg lägger en hemlighet i query ska `format filter { request>uri query {
replace token REDACTED } }` läggas till i `deploy/Caddyfile`; syntaxen finns i
Caddys loggdokumentation men är **inte** validerad här (ingen `caddy`-binär).

## 4. Larmvägar och svarskrav

| Allvarlighet | Exempel | Kanal | Kvittering |
|---|---|---|---|
| S1 (sida) | health nere, 5xx > 0,1 %, DB-fel, backup misslyckad, dead letter > 0 | telefon/SMS + chatt | 15 min |
| S2 | health P95 > 2 s, 503 > 30/min, RSS > 900 MB, fd > 90 % | chatt | 1 h |
| S3 | 429-takt hög, WAL > 64 MiB, outbox pending > 100 | chatt/daglig sammanställning | nästa arbetsdag |

Trösklarna är satta mot uppmätta värden (tabellen i avsnitt 1), inte mot
gissningar. De ska justeras när 4 vCPU-mätningen finns.

## 5. Larm för backup, offsite, certifikat och återställningsövning (H3.6.92)

Trösklarna är satta för en CX33 (4 vCPU, 80 GB). De är förberedda men **inte
provade mot en riktig mottagare**.

| Kontroll | Källa | Varning | Kritisk | Åtgärd |
|---|---|---|---|---|
| Disk (data och backup) | `df -P` | ≥ 80 % | ≥ 90 % | incident-response 5 |
| Backup | journalen för `studyreward-backup.service` | ingen `OK`-rad på 26 h | `Result != success` | incident-response 5 |
| Offsite | samma journal, offsite-raden | ingen ”överförd och innehållsverifierad” på 26 h | `FEL`-rad | kör `backup.sh` manuellt |
| Återställningsövning | `/var/lib/studyreward-offsite/restore-drill.last` | > 90 dagar | > 180 dagar | `docs/backup-restore-drill.md` |
| Certifikat | `openssl s_client` eller Caddy-loggen | < 21 dagar | < 7 dagar | kontrollera DNS, port 80/443, `ACME_EMAIL` |
| Health (liveness) | `/api/health` | 2 missade svar | 3 missade (30 s) | incident-response 7 |
| Readiness | `/api/ready` | 503 i 30 s | 503 i 90 s | kontrollera SQLite-lås, disk och WAL; incident-response 5 |

```bash
# disk 80/90
pct=$(df -P /srv/studyreward-data | awk 'NR==2{gsub("%","",$5);print $5}')
[ "$pct" -ge 80 ] && logger -t studyreward-disk -p user.warning "data ${pct}% full"

# backup och offsite: en verifierad OK-rad krävs varje dygn
journalctl -u studyreward-backup.service --since '-26 hours' -o cat | grep -q 'OK: ' \
  || logger -t studyreward-backup -p user.err "ingen verifierad backup på 26 h"

# certifikatet: dagar kvar
end=$(openssl s_client -connect app.dindomän.se:443 -servername app.dindomän.se </dev/null 2>/dev/null \
  | openssl x509 -noout -enddate | cut -d= -f2)
days=$(( ( $(date -d "$end" +%s) - $(date +%s) ) / 86400 ))
[ "$days" -lt 21 ] && logger -t studyreward-tls -p user.warning "certifikatet går ut om ${days} dagar"

# kvartalsövning: skriv datum när drillen är körd
date -u +%Y-%m-%d >/var/lib/studyreward-offsite/restore-drill.last
```

`backup.sh` och `offsite-backup.sh` skickar bara larm när `ALERT_WEBHOOK_URL` är
satt och giltig (`https`, ingen användare i adressen). JSON:en byggs av
`deploy/lib/alert-json.sh`, så citattecken, snedstreck, radbrytning och
kontrolltecken kan inte göra larmet ogiltigt. Adressen loggas aldrig. Utan
mottagare står felet bara i journalen – det räknas inte som levererat larm.

### 5.1 Vad skripten kontrollerar själva (H3.6.93)

Fyra av kontrollerna ovan körs nu inuti jobben, så att en missad körning syns
i journalen även när ingen extern övervakning finns. De avbryter aldrig en
fungerande backup utom vid disk 90 %.

| Kontroll | Var | Tröskel | Resultat |
|---|---|---|---|
| Disk före körningen | `backup.sh` (`DISK_MAX_PERCENT`) | 85 % | avbryter före skrivning, exit 1 |
| Disk efter körningen | `backup.sh` (`DISK_WARN_PERCENT` / `DISK_ALERT_PERCENT`) | 80 % / 90 % | varning respektive larm; vid 90 % skrivs inget `OK` och exit 1 |
| Backupens ålder | `backup.sh` (`BACKUP_STALE_HOURS`) | 26 h | varning, körningen fortsätter |
| Offsite-kopians ålder | `offsite-backup.sh` (`OFFSITE_STALE_HOURS`) | 26 h | varning, bara `local`-transport |
| Återställningsövning | `backup.sh` (`DRILL_WARN_DAYS` / `DRILL_ALERT_DAYS`) | 90 / 180 dagar | varning, körningen fortsätter |

Ett larm har rubriken `StudyReward backup WARNING` (varning) eller
`StudyReward backup FAILED` (fel). Offsite använder samma mönster med
`offsite` i rubriken. Ett misslyckat larm ändrar aldrig körningens exitkod.

Offsite-kopians ålder kan bara mätas för `local`-transporten, eftersom den
katalogen är läsbar på värden. För `ssh` och `rclone` skriver skriptet en rad
om att åldern mäts av övervakningen; det är en känd begränsning, inte en
godkänd kontroll.

Provningen av de här trösklarna finns i
`tests/security/monitoring-alerts.test.mjs` (42 kontroller, isolerad `TMPDIR`
och attrappar för `docker`, `curl`, `df` och `age`).

### 5.2 Loggrotation

Journalen är den enda logg som appen skriver till. `deploy/host-setup.sh` sätter
tak på den (`SystemMaxUse`, `SystemMaxFileSize` och `RuntimeMaxUse`), så en
journal kan inte fylla disken. Docker- och Caddy-loggarna har egna tak i
`docker-compose.yml` respektive `deploy/Caddyfile`. Inga filbaserade apploggar
skrivs, så `logrotate` behövs bara om en extern insamlare införs.

```bash
# Kontrollera att journalen har ett tak (kräver root)
systemctl cat systemd-journald | grep -E 'SystemMaxUse|SystemMaxFileSize'
journalctl --disk-usage
systemctl status studyreward-backup.timer --no-pager

# Rotation om en filbaserad logg införs senare
# /etc/logrotate.d/studyreward: daily, rotate 14, compress, 0640
```

Loggarna får inte innehålla adresser med token. Båda skripten tar därför bort
hela URL:er och `token=…`/`secret=…` innan texten når loggen eller larmet
(`redact_secrets` i `deploy/lib/alert-json.sh`). Ett undantag är proxyns
tillgångslogg: den ligger utanför appen och är **inte** verifierad här.

## 6. NOT VERIFIED

- Ingen metrics-backend, inget larm-system och ingen leveranskanal finns; inga
  larm har skickats till en riktig mottagare. Trösklarna är provade mot
  attrappar, inte mot en riktig webhook.
- Certifikatets ålder (21/7 dagar) mäts inte av appen eller skripten. Det
  kräver en riktig domän och en körande Caddy; kommandot i §5 är förberett men
  aldrig kört här.
- Health-proben är ett kommando i §2, inte en installerad timer. Ingen
  schemaläggning är provad.
- Offsite-kopians ålder för `ssh` och `rclone` mäts inte automatiskt.
- Access-loggen är konfigurerad men aldrig granskad i drift (ingen Caddy i
  miljön). Att tokens ligger i fragmentet och att Caddy maskar
  `Cookie`/`Authorization` som standard är läst ur koden respektive Caddys
  dokumentation, inte mätt på en riktig loggfil. En Cloudflare-logg före Caddy
  är helt overifierad.
- Inga mätvärden finns från 4 vCPU; alla siffror är från 2 vCPU.
- Event-loop-lag mäts inte i koden.
