# Säkerhetsgranskning H3.7.02

Runda H3.7.02 bygger på H3.7.01. Den granskar förkontrollen, inför
`__Host-sr_session` med säker övergång, lägger till en manuell kastning av
dead-letter-rader i outboxen, skriver en körbar Docker-provplan och går igenom
H3.7.01:s LOW-fynd. Inget commitades, pushades eller deployades.

## 1. Förkontrollen (`scripts/ops-preflight.mjs`)

### Vad som granskades

Hela modulen lästes rad för rad. Kontrollerna körs i den här ordningen och
avbryter före första skrivningen:

| # | Kontroll | Underlag | Fel när |
| --- | --- | --- | --- |
| 1 | Tillfälligt utrymme | `statfs` på det filsystem `/tmp` ligger på | ledigt < behov, eller utrymmet inte kan läsas |
| 2 | tmpfs-tak | `size=` i `/proc/self/mountinfo` | tak < behov |
| 3 | cgroup-tak | v2 `memory.max`/`memory.current`, v1 `memory.limit_in_bytes`/`usage_in_bytes` | behov + 256 MiB, eller använt + behov, > tak |
| 4 | tmpfs mot cgroup | mountinfo + cgroup | tmpfs-tak + 256 MiB > cgroup-tak |
| 5 | Värdens budget | `/proc/meminfo` `MemTotal` | app 1024 MiB + ops 1792 MiB > värdens RAM |
| 6 | Värdens lediga minne | `MemAvailable` | ledigt < behov + 256 MiB |
| 7 | Målkatalog | `statfs` | datakatalogen (restore) eller backupkatalogen (backup) har för lite plats |

Behovet räknas ur verklig data: databasens storlek + uppladdningsträdets storlek
(backup), eller databasens storlek + uppackad storlek från `tar -tvzf`
(verify/restore). Ingen komprimeringsgrad gissas.

### Två fel som rättades i den här rundan

1. **MEDIUM (ny, rättad):** `freeBytesOf` föll tillbaka på närmaste förälder
   även när katalogen fanns men inte kunde läsas (EACCES/EPERM). Då kunde ett
   annat filsystems lediga utrymme rapporteras som tillräckligt. Nu ger en
   befintlig men oåtkomlig katalog `null` → **FEL**, och bara en katalog som
   inte finns mäts via föräldern.
2. **LOW (ny, rättad):** ett cgroup-tak kunde vara känt medan `memory.current`
   var oläsligt. Kontrollen hoppades då tyst över. Nu skrivs en varning, så det
   syns att kontrollen inte gjordes.

### Hur säkerheten är uppbyggd

- **Okänt är inte samma sak som otillräckligt.** cgroup `max`, en `/tmp` som
  inte är tmpfs och ett tmpfs utan `size=` ger varningar, inte stopp. Ett stopp
  kräver ett bevisat underskott.
- **Ett oläsligt värde som behövs stoppar.** Går det inte att läsa ledigt
  utrymme på målfilsystemet blir det FEL.
- **En trasig arkivlistning stoppar inte kapacitetskontrollen.** Då används den
  komprimerade storleken som undre gräns, och `verifyBackup` rapporterar det
  verkliga felet.
- **Ordningen är testad.** `tests/security/ops-preflight.test.mjs` läser
  källkoden och bevisar att `preflightOrExit` ligger före `createBackup`,
  före `verifyBackup(BACKUP_DIR)` och före pre-restore-backupen i
  `restore.mjs`. `deploy/backup.sh` kontrollerar minnesbudgeten före docker.
- **Ingen skrivning.** Testet jämför databasens hash och mtime före och efter
  `runPreflight`, och uppladdningsträdets innehåll.

### Nya tester

`tests/security/ops-preflight.test.mjs`: 55 PASS (H3.7.01: 43). Nya fall:

- mountpoint med escapade tecken (`\040`) avkodas,
- `/tmp2` matchar inte monteringen `/tmp`,
- tmpfs utan `size=` ger varning i stället för falskt stopp,
- tmpfs utan `size=` i modellen ger varning, inte fel,
- ENOSPC: 0 byte ledigt stoppar även ett behov på 1 byte,
- behov exakt lika stort som ledigt utrymme tillåts,
- källkodsordningen i `backup.mjs`, `restore.mjs` och `deploy/backup.sh`.

### Kvarstående begränsningar

- Riktig cgroup, riktigt tmpfs och riktig OOM är **BLOCKED** (ingen Docker).
- En katalog som är oåtkomlig kan inte provas här (processen är inte root).
- Mountinfo-läsningen hanterar escapade tecken och längsta prefix, men inte
  overlay-sammansättningar med flera lager; `/tmp` mäts alltid med `statfs`,
  som är sanningen för skrivningar.

## 2. Cookie: `__Host-sr_session`

### Design

| Miljö | Namn | Attribut |
| --- | --- | --- |
| HTTPS (produktion, eller `COOKIE_SECURE=1`) | `__Host-sr_session` | `Secure; Path=/; HttpOnly; SameSite=Lax`, ingen `Domain` |
| http:// (lokal utveckling, `COOKIE_SECURE=0`) | `sr_session` | `Path=/; HttpOnly; SameSite=Lax`, ingen `Secure` |
| `COOKIE_PARTITIONED=1` | `__Host-sr_session` | `Secure; SameSite=None; Partitioned; Path=/` |

`__Host-` kräver Secure, `Path=/` och ingen `Domain`. Därför väljs namnet först
när Secure är känt: en http-förfrågan får det gamla namnet, annars skulle
webbläsaren avvisa kakan och ingen kunde logga in på localhost.

### Bakåtkompatibilitet

- **Läsning:** `sessionTokenFromCookies` läser `__Host-sr_session` först och
  `sr_session` som reserv. En session som skapades före bytet fungerar alltså
  utan ny inloggning.
- **Skrivning:** nya inloggningar och registreringar sätter `__Host-` över
  HTTPS. En gammal kaka ligger kvar till sitt `Max-Age` (högst 30 dagar) och
  används bara om `__Host-` saknas.
- **Utloggning:** över HTTPS rensas båda namnen; över HTTP bara det gamla.
- **Ingen tvångsutloggning.** Ingen sessionsrad ändras och ingen token
  ogiltigförklaras av bytet.
- **Cookie tossing:** en syskon-subdomän kan inte sätta `__Host-`-namnet
  (webbläsaren avvisar `Domain=` och `Secure` krävs). Om en angripare ändå
  lyckas plantera det gamla namnet vinner `__Host-`, så den riktiga sessionen
  används.
- **Session fixation:** inloggning roterar token som förut (`prior` destrueras
  oavsett vilket namn den kom från). CSRF-skyddet (samma origin + JSON +
  `X-Requested-With`) är oförändrat.

### Tester

`tests/security/host-cookie.test.mjs`: 22 PASS. Testet prövar namnval,
attribut, att `Domain` aldrig finns, att båda namnen läses, att `__Host-` vinner
när båda finns, att utloggning rensar rätt kakor, partitionerad kaka, samt två
riktiga sessioner (en per namn) via `userFromRequest`.

Två befintliga tester letade efter kakor med `startsWith('sr_session=')`. De
matchar nu `^(__Host-)?sr_session=` – samma påståenden (Secure, SameSite), bara
namnbytet tillåtet. Inga tester är borttagna eller mjukade.

## 3. Outbox: manuell kastning av dead-letter

### Säkerhetsmodell

| Krav | Lösning |
| --- | --- |
| Bara behörig operatör | `POST /api/admin/webhook-outbox/:id/discard`, `parentOnly` + `requireAdmin` + `enforceAttempt` (60/15 min per admin) |
| Bara en riktig dead-letter | `409 NOT_DEAD_LETTER` för väntande rad, `409 ALREADY_SENT` för levererad rad |
| Aldrig automatiskt | Inget i `flushOutbox` anropar `discardOutboxRow`; bara HTTP-handlern gör det |
| Aldrig skickas igen | `discarded_at` sätts; kön, claim och ordningsspärr utesluter raden; `retryOutboxRow` svarar `409 DISCARDED` |
| Nästa händelse kan gå vidare | Ordningsspärren räknar inte en kastad rad som väntande, så samma periods nästa rad levereras |
| Spårbart | Varje försök skrivs i `webhook_outbox_retries` (`discarded`, `already_discarded`, `rejected`, `not_found`) med admin-id, tidigare dead-letter-tid, försöksantal och orsak |
| Ingen känslig data | Audit-tabellen har ingen payload-, e-post- eller användarkolumn. Orsaken saniteras (kontrolltecken bort, max 200 tecken) |
| Idempotent | En andra kastning ger `202` med `alreadyDiscarded: true`; en kapplöpning mellan två processer ger `CONFLICT` i stället för en halv rad |
| Ingen dataförlust | Raden raderas aldrig; `dead_letter_at` behålls |

Databasschemat får en additiv kolumn `discarded_at` (samma mönster som
`lease_until`). `schema_version` höjs inte. En äldre server som stöder v5 ser
kolumnen som okänd och blockerar på den kastade raden – den skickar aldrig något
fel, men perioden står stilla tills servern uppgraderas. Det är den säkra
riktningen.

### Tester

`tests/security/outbox-discard.test.mjs`: 25 PASS. Del A (databaslagret) visar
att en dead-letter blockerar, att kastning släpper fram nästa händelse, att den
kastade raden aldrig skickas, att omkörning avvisas, att väntande och levererade
rader inte får kastas, att räknarna utesluter kastade rader och att varje
kastning audit-loggas. Del B (HTTP) visar 403 för vanlig användare, 404, 409,
202, idempotens, `409 DISCARDED` vid omkörning, audit med admin-id och att listan
visar `discarded_at`.

## 4. Docker-provplan

`docs/docker-runtime-test.md` avsnitt 10 är en komplett, körbar procedur:
`docker compose config`, build, health, `docker stats`, cpu/minne, tmpfs i
containern, 300 MB databas + 600 MB uppladdningar, backup, kontrollerad OOM
(förväntat exit 137), kontrollerad ENOSPC (förkontrollen stoppar före skrivning),
restore med byte-jämförelse och `--verify`, backup-fel som inte stoppar appen,
samt logg- och rollback-väg.

Allt i avsnitt 10 är **BLOCKED** i den här miljön. Bara de statiska kontrollerna
i avsnitt 9 och `tests/security/docker-hardening.test.mjs` är körda.

## 5. LOW-fynd från H3.7.01 – ny bedömning

| Fynd | Åtgärd | Status |
| --- | --- | --- |
| `login:ip` nollställdes inte vid lyckad inloggning | `resetLimit(ipKey)` efter lyckad inloggning; kontospärren står kvar som skydd mot kontogissning | **Rättad**, `login-rate-limit` 11 PASS |
| Reset/verify-token i URL-fragment | Kräver ny landningssida och frontend-flöde | **Öppen** (LOW) – för stor ändring för den här rundan |
| `verifyEmail` två steg | Kräver att `consumeAuthToken` och `markEmailVerified` blir en transaktion; nästa transaktion inuti en öppen transaktion är inte säker utan refactor | **Öppen** (LOW) |
| Obegränsat antal sessioner | Kräver en produktbeslutad gräns och radering av äldsta | **Öppen** (LOW) |
| Restore ser bara containerns namespace | Dokumenterad; kräver `pid: host` + `network_mode: host` | **Öppen** (LOW), dokumenterad |
| `tar`-listning buffer 512 MiB | Bundet av 100 filer/200 MB per konto; streaming vore en större ändring | **Öppen** (LOW) |
| CI-audit bara `high` | Provade `--audit-level=moderate`, men `validate-workflows.mjs` godkänner inte kommandot. Ändringen återställdes; CI är oförändrad | **Öppen** (LOW), kräver validatorändring |
| Webhook-retention | Ingen automatisk radering; policy och manuell ordning dokumenterade i `docs/integrations-verification.md` | **Dokumenterad** (LOW) |

## 6. Nya fynd i den här rundan

| # | Allvar | Fynd | Åtgärd |
| --- | --- | --- | --- |
| 1 | MEDIUM | `freeBytesOf` kunde mäta en förälders filsystem när målkatalogen fanns men var oåtkomlig | Rättad, se avsnitt 1 |
| 2 | LOW | Okänt `memory.current` hoppades över tyst | Rättad (varning) |
| 3 | LOW | Två tester matchade bara det gamla cookienamnet | Matchar nu båda namnen, samma påståenden |
| 4 | LOW | En kastad rad kunde fortfarande räknas som väntande i ordningsspärren om kolumnen glömdes i en fråga | Alla fem frågorna (claim, flush, spärr, pending, dead-letter) uppdaterade och testade |

Inga CRITICAL- eller HIGH-fynd finns.

## 7. Provresultat

| Kommando | Resultat |
| --- | --- |
| `npm ci` | exit 0, 0 sårbarheter |
| `npm test` | 117 filer, **4210 PASS, 0 FAIL**, inga `npm error`/`ELIFECYCLE` |
| `npm run check` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm audit` | 0 sårbarheter |
| `npm audit --omit=dev` | 0 sårbarheter |

Nya testfiler: `host-cookie` (22), `outbox-discard` (25). Utökad:
`ops-preflight` (43 → 55). Alla befintliga tester är kvar.

Jämfört med H3.7.01 (4 151 PASS, 0 FAIL, 115 filer): **+59 kontroller**
(förkontroll +12, cookie +22, discard +25) och två nya filer. Inget test är
borttaget, hoppat över eller mjukat. `npm ci` kördes före de sista kontrollerna;
lockfilen är oförändrad.

## 8. Databas, WAL och SHM

| Fil | sha256 (samma före och efter) |
| --- | --- |
| `data/studyreward.db` | `4462e05d286c136cfb8b40a108ba1725a2cdd06dfa93ed75cb4c5ac78a5ded0f` |
| `data/studyreward.db-wal` | `016d89e8eb5b7b1aa8e629fce7a46d45f246d29ab256153b589e1e60b1552593` |
| `data/studyreward.db-shm` | `36373510ca5b2ace9f9812345748d1ee4c2248df53738685b55e1e99ce33810d` |

Produktionsoutboxen rördes inte: ingen rad i `data/studyreward.db` skrevs av
testet, som kör mot egna tillfälliga kataloger.

## 9. BLOCKED

Docker-daemon, riktig cgroup/tmpfs, OOM, ENOSPC på riktig disk, 4 vCPU,
Caddy, systemd, offsite (SSH/rclone/age), Stripe/Resend/Svix-sandbox, live-AI,
Windows/macOS-runner, root-ägartest och produktionsmigrering.

## 10. Beslut

- **DEMO READY: ja, med begränsningar.** Ingen känd CRITICAL/HIGH. Lokal demo
  fungerar; HTTP-läget behåller det gamla cookienamnet.
- **PUBLIC RELEASE READY: nej.** Kräver minst en riktig Docker-körning enligt
  avsnitt 10 och beslut om de öppna LOW-fynden.
