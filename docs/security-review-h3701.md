# Säkerhetsgranskning H3.7.01

Runda H3.7.01 bygger på H3.7.00. Den lägger till en förkontroll av minne och
tmpfs före backup/återställning, utreder testantalet 4 109 → 4 107, granskar
alla 159 ändringar i arbetskatalogen och kör upload-kommandot som torrkörning.
Inget commitades, pushades eller deployades.

## 1. Förkontroll av minne och tmpfs (ny)

`scripts/ops-preflight.mjs` läser systemets verkliga värden och avbryter före
första skrivningen. Den körs:

| Plats | När |
| --- | --- |
| `scripts/backup.mjs` | före `createBackup`, och före `verifyBackup` i `--verify` |
| `scripts/restore.mjs` | efter att servern bevisats stoppad, före `verifyBackup` |
| `deploy/backup.sh` | före `docker compose run` (bash-versionen) |
| `node scripts/ops-preflight.mjs --operation <backup|verify|restore>` | manuellt |

Kontrollerna:

1. **Ledigt utrymme** på filsystemet för `/tmp` (`statfs`).
2. **tmpfs-taket** ur `size=` i `/proc/self/mountinfo`.
3. **cgroup-minnestaket** ur v2 `memory.max`/`memory.current` eller v1
   `memory.limit_in_bytes`/`usage_in_bytes`. `max` och v1:s oändliga tal
   behandlas som "inget tak" och ger en varning, aldrig ett falskt stopp.
4. **tmpfs mot minnestaket**: tmpfs-tak + 256 MiB Node-marginal måste rymmas i
   cgroupens tak. Det fångar en höjd `STUDYREWARD_BACKUP_TMPFS_SIZE` utan höjt
   `mem_limit`, som annars dödar verifieringen med OOM.
5. **Värdens minnesbudget**: app 1024 MiB + ett ops-jobb 1792 MiB mot
   `MemTotal`. De två jobben delar värdens RAM.
6. **Värdens lediga minne**: `MemAvailable` mot behov + 256 MiB.
7. **Målkatalogen**: datakatalogen (återställning) eller backupkatalogen
   (backup). En katalog som ännu inte finns mäts via närmaste befintliga
   förälder, så en ny installation inte stoppas av sin egen kontroll.

Behovet räknas, inte gissas: databasens storlek + uppladdningsträdets storlek
för en backup, och databasens storlek + den uppackade storleken ur `tar -tvzf`
för verifiering/återställning. Ett trasigt arkiv rapporteras av `verifyBackup`,
inte av kapacitetskontrollen; då används den komprimerade storleken som undre
gräns.

### Compose-värdena är granskade, inte ändrade

- `tmpfs 1280 MiB + 256 MiB = 1536 MiB ≤ mem_limit 1792 MiB`. Marginalen är
  256 MiB, samma tal som förkontrollen använder.
- `app 1024 MiB + ops 1792 MiB = 2816 MiB ≤ 3907 MiB` (4 GB-värd).
- Ingen gräns höjdes eller sänktes i H3.7.01.

### Tester

`tests/security/ops-preflight.test.mjs` (43 kontroller, 0 FAIL) prövar
storlekstolkning, `/proc/meminfo`, cgroup v1/v2, mountinfo, varje gräns i
bedömningen och två CLI-körningar mot en fixtur av `/proc` och `/sys`. Testet
bevisar också att databas och uppladdningar är oförändrade efter en körning.

**BLOCKED:** en riktig container med tmpfs, en riktig OOM-död, `docker stats`
och en riktig 4 vCPU-värd. Inget av detta rapporteras som PASS.

## 2. Testantalet 4 109 → 4 107: NOT VERIFIED

Mätningar:

| Underlag | Filer | PASS | FAIL |
| --- | --- | --- | --- |
| H3.7.00-loggen (`/tmp/full-test.log`) | 114 | 4 107 | 0 |
| H3.7.01-körningen | 115 | 4 151 | 0 |

Per fil skiljer bara två saker: `ip-key-shared` 19 → 20 (ny kontroll för den
fullt utskrivna IPv4-mappade formen) och den nya filen `ops-preflight` med
43 PASS. Alla andra 113 gemensamma filer har exakt samma antal som i
H3.7.00-loggen. Körningen är alltså deterministisk per fil och inget test har
tystnat mellan två körningar.

För H3.6.99 finns **ingen logg och ingen sparad filversion**. Testfilerna är
untracked (`git status` visar `??`), så det finns ingen git-historik att jämföra
med. Det som går att säga:

- H3.7.00 lade till 25 kontroller (19 + 6). De 112 filer som fanns före
  H3.7.00 summerar i H3.7.00-trädet till 4 082 PASS.
- H3.6.99 rapporterade 4 109 för en kedja utan dessa två filer, alltså 27 fler
  än de 112 filerna ger idag. Skillnaden kan bara komma från filer som skrevs
  om i H3.7.00, eller från att de två siffrorna mättes på olika kedjor.
- Inget test är borttaget: `git status` har noll borttagna filer. Inga tester
  hoppas över på grund av flaggor; de fyra ställena som kan skriva
  `NOT VERIFIED` kräver root eller Docker och räknas aldrig som PASS.

**Slutsats: NOT VERIFIED.** Utan H3.6.99-loggen eller en sparad kopia av
testfilerna går de 27 kontrollerna inte att peka ut. Ingen gissning görs och
inget test har tagits bort eller mjukats upp.

## 3. Granskning av de 159 ändringarna

Alla 159 poster granskades områdesvis. Klassificering enligt CRITICAL / HIGH /
MEDIUM / LOW.

| Område | Filer (urval) | Resultat |
| --- | --- | --- |
| Auth, session, lösenord | `server/auth.mjs`, `auth-admission`, `scrypt-queue`, `public/views/auth.js` | Inga CRITICAL/HIGH. Hashning, tokenlagring, sessionsrotation och CSRF är korrekta. 1 MEDIUM (cookie-namn) och 7 LOW. |
| Rate-limit, IP, AI-kvot | `rate-limit.mjs`, `ip-key.mjs`, `ai-ip-quota.mjs`, `premium-code-quota.mjs` | Inga CRITICAL/HIGH/MEDIUM. 1 LOW som är rättad (mappad IPv6), 3 LOW kvar (dokumenterade). |
| Backup, restore, WAL | `backup-lib.mjs`, `restore.mjs`, `restore-paths.mjs`, `deploy/backup.sh` | Inga CRITICAL/HIGH. 1 MEDIUM (tmpfs mot cgroup) är stängd av förkontrollen. 3 LOW kvar. |
| Stripe, webhook, outbox | `webhooks.mjs`, `outbox.mjs`, `plans.mjs` | Inga CRITICAL/HIGH. 1 MEDIUM (dead-letter blockerar prenumerationen) kvar som dokumenterad risk. 4 LOW, varav 3 var dokumentfel som är rättade. |
| Uppladdning, statiska filer, HTTP, CI | `index.mjs` (statiska rutter), `upload-store.mjs`, `http-timeouts.mjs`, `.github/workflows` | 1 MEDIUM (ohanterat stream-fel) är rättad. 4 LOW kvar. CI-actions är pinnade, inga hemligheter, inga `pull_request_target`. |

## 4. Nya fynd som är åtgärdade

| # | Allvar | Fynd | Åtgärd | Verifiering |
| --- | --- | --- | --- | --- |
| 1 | MEDIUM | `serveStatic` kopplade en `ReadStream` utan `error`-lyssnare. En statisk fil som försvunnit eller inte kan läsas gav ett ohanterat `error` som dödar hela processen – en oautentiserad GET kunde stoppa servern. | `server/index.mjs`: lyssnare som avslutar svaret (404 om rubrikerna inte skickats) i stället för att kasta. | `node --check` och full testsvit. **Inte** reproducerat i en körande server. |
| 2 | LOW | `mappedIpv4Of` släppte inte igenom den fullt utskrivna formen `0:0:0:0:0:ffff:102:304`; grenen som hanterar den var död. Alla sådana klienter hamnade i en gemensam /64-kvot. | `server/ip-key.mjs`: `isIP` + `ipv6Groups` + `mappedIpv4` för alla former. | `tests/security/ip-key-shared.test.mjs` 20 PASS (+1). |
| 3 | LOW | `fix-upload-permissions.mjs` kastade ett ohanterat `ENOENT` om en fil försvann mellan `readdir` och `lstat`. | Hoppar över posten; andra fel blir kommandots `FEL`-rad. | Torrkörning mot `data` gick igenom (11 filer, 0 fel). |
| 4 | LOW | `migrate-premium-codes.mjs` anropade `process.exit` inuti `try`, så `finally` stängde aldrig databasen och WAL checkpointades inte på den vägen. | `failAfterClose()` stänger först, avslutar sedan. | Statisk granskning; skriptet kördes **inte** mot produktionsdata. |
| 5 | LOW | `docs/integrations-verification.md` namngav `enqueueWebhookEvent` (finns inte) och listade inte `stripe_incidents` hanteringskolumner. Dead-letter-blockeringen saknades. | Dokumentet rättat mot koden. | Läsning mot `server/outbox.mjs`, `server/db.mjs`. |

## 5. Öppna fynd

| # | Allvar | Fynd | Varför den är öppen |
| --- | --- | --- | --- |
| 1 | MEDIUM | Sessionscookien heter `sr_session`, inte `__Host-sr_session`. En kontrollerad syskon-subdomän kan sätta en kaka med samma namn och skugga den riktiga (cookie tossing). | Ett namnbyte kräver migrering och utloggning av alla; det görs inte i en säkerhetsrunda utan fönster. |
| 2 | MEDIUM | En dead-letter-rad i `webhook_outbox` blockerar senare rader för samma prenumeration. `retryOutboxRow` avvisar den som `STALE_EVENT` när statusen ändrats, och det finns ingen "kasta"-åtgärd. | Kräver en produktbeslutad åtgärd (skip eller admin-discard) och en ny ordningsregel. Dokumenterad i `docs/integrations-verification.md`. |
| 3 | LOW | Lyckad inloggning nollställer `login:email:*` men inte `login:ip:*`; 50 fel bakom en skol-NAT låser alla i 15 min. | Dokumenterat beteende; kräver avvägning mot adressväxling. |
| 4 | LOW | Reset- och verifieringstoken ligger i URL-fragmentet och blir kvar i historiken till `replaceState`. | Kräver ny landningssida. |
| 5 | LOW | `verifyEmail` förbrukar token före markeringen; ett DB-fel bränner länken. | Liten, men ändrar en transaktion som är testad. |
| 6 | LOW | Obegränsat antal sessioner per konto (14 dagars tomgång, 30 dagars tak). | Kräver retention policy. |
| 7 | LOW | Återställningens "servern är stoppad"-kontroll ser bara containerns PID/nät-namespace. | Dokumenterad kvarstående risk i `docs/restore-runbook.md`. |
| 8 | LOW | `readTarListing` buffrar två `tar`-listningar upp till 512 MiB var. | Bundet av 100 filer/200 MB per konto idag. |
| 9 | LOW | CI kör `npm audit --audit-level=high`; moderate syns bara manuellt. | Policybeslut. |
| 10 | LOW | `stripe_events`, `stripe_incidents`, `webhook_outbox` och `webhook_outbox_retries` har ingen automatisk retention. | Operatören måste sätta en policy. |

Inga CRITICAL- eller HIGH-fynd finns öppna.

## 6. Upload-behörigheter: torrkörning

Katalogen `data/uploads` finns i den här arbetskatalogen och ägs av samma uid
som processen. Kommandot kördes **utan** `--apply`:

```
node scripts/fix-upload-permissions.mjs --data-dir data
```

| Resultat | Antal |
| --- | --- |
| Kataloger att rätta | 0 |
| Filer att rätta | 11 (0644 → 0600) |
| Redan korrekta | 12 |
| Symboliska länkar | 0 (hoppas alltid över) |
| Övriga posttyper (fifo, socket, enhet) | 0 |
| Exit-kod | 0 |

Trädet innehåller 11 filer, 12 kataloger och 0 länkar (110 395 byte). Före och
efter jämfördes varje post på sökväg, typ, mode, ägare och storlek: identiska.
Ingen fil ändrades. `--apply` kördes aldrig.

## 7. Databas, WAL och SHM

| Fil | sha256 före och efter |
| --- | --- |
| `data/studyreward.db` | `4462e05d286c136cfb8b40a108ba1725a2cdd06dfa93ed75cb4c5ac78a5ded0f` |
| `data/studyreward.db-wal` | `016d89e8eb5b7b1aa8e629fce7a46d45f246d29ab256153b589e1e60b1552593` |
| `data/studyreward.db-shm` | `36373510ca5b2ace9f9812345748d1ee4c2248df53738685b55e1e99ce33810d` |

Hasharna är identiska med H3.7.00. Inget test, ingen förkontroll och ingen
torrkörning skrev i produktionsfilerna.

## 8. BLOCKED i den här miljön

Ingen Docker-daemon, ingen cgroup med minnestak, inget riktigt tmpfs-prov med
OOM, ingen 4 vCPU-maskin, ingen Caddy, ingen systemd, ingen riktig offsite
(SSH/rclone/age), ingen Stripe/Resend/Svix-sandbox, ingen live-AI, ingen
Windows/macOS-runner och ingen produktionsmigrering. Root-ägartestet kördes
inte (processen är inte root).

## 9. Beslut

- **DEMO READY: ja, med begränsningar.** Appen, testerna och dokumentationen är
  konsekventa, och en demo kan köras lokalt. Kända MEDIUM-fynd påverkar inte en
  demo utan syskon-subdomän och utan verklig Stripe-trafik.
- **PUBLIC RELEASE READY: nej.** Öppna MEDIUM (cookie-namn, dead-letter) och
  alla BLOCKED-punkter måste stängas först, och en riktig Docker-/OOM-körning
  saknas.
