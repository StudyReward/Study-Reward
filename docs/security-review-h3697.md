# H3.6.97 – Kökapacitet, LOW-fynd, uppladdningsatomicitet och oberoende granskning

Senast uppdaterad: 2026-12-10

Detta dokument sammanfattar H3.6.97. Utgångspunkten var H3.6.96-rapporten:
0 CRITICAL, 0 HIGH, 2 MEDIUM (en rättad, en öppen) och 30 LOW (en rättad, åtta
accepterade, 21 öppna). Inget tröskelvärde i en befintlig kontroll har sänkts,
ingen rate limit har tagits bort och scrypt är oförändrat (N=131072, r=8, p=1,
keylen=64, maxmem=256 MiB).

## 1. Login-kö – mätt kapacitet i stället för fast antal

Tidigare accepterade intagskontrollen 18 samtidiga autentiseringar (2 aktiva +
16 väntande). På en överlastad 2 vCPU-maskin hann bara 10–13 bli klara inom
köns 5-sekundstidsgräns; resten fick 503 **efter** att ha väntat i fem sekunder.

Ändringen i `server/scrypt-queue.mjs`:

| Parameter | Värde | Kommentar |
|---|---|---|
| `maxActive` | 2 | Oförändrat. 2 × 128 MiB scrypt ryms i 256 MiB. |
| `maxWaiting` | 16 | Oförändrat. Kön kan aldrig växa obegränsat. |
| `waitTimeoutMs` | 5000 | Oförändrat. |
| `estimateInitialMs` | 450 | Nytt, endast den riktiga servern. Startvärde för mätningen. |

Kön mäter nu hur lång en körning faktiskt tar (glidande medelvärde, klampat
10 ms–30 s). En ny post avvisas **direkt** med samma 503 (`SERVICE_BUSY`,
`Retry-After: 2`) när dess förväntade sluttid ligger utanför tidsgränsen.
Uppskattningen kan bara minska antalet insläppta, aldrig öka det. Enhetstesterna
skapar kön utan `estimateInitialMs` och behåller därför sitt gamla beteende.

Mätt på 2 vCPU (loadtest, 2026-12-10): se `docs/capacity-report.md` och
lastloggarna. Antalet som hinner klart varierar med maskinens last; det som
garanteras är taket (högst 18), att varje avvisning är omedelbar och att ingen
förfrågan tappas. 4 vCPU är **BLOCKED** – ingen sådan maskin finns här.

## 2. Rättade fynd

| # | Allvar | Fynd | Åtgärd | Test |
|---|---|---|---|---|
| 1 | MEDIUM | Accepterat arbete väntade 5 s och fick sedan 503 | Mätt tidig avvisning i scrypt-kön | `scrypt-queue`, `queue-fairness`, `sustained-load` |
| 2 | MEDIUM | Fil skrevs före DB-commit; krasch gav yetorf eller rad utan fil | `server/upload-store.mjs`: tempfil + fsync + rename efter commit + `reconcile()` | `upload-atomicity` (24) |
| 3 | LOW | `FRAME_ANCESTORS` gick rakt in i CSP:n (`;`-injektion) | `frameAncestorPolicy()`: bara `'self'` och rena origins; CR/LF avvisar hela värdet | `frame-ancestors` (14) |
| 4 | LOW | Ingen tidsgräns för vanlig JSON- eller uppladdningskropp | `JSON_BODY_TIMEOUT_MS` (15 s), `UPLOAD_BODY_TIMEOUT_MS` (60 s), 408 + `Connection: close` | `body-timeout` (11) |
| 5 | LOW | Verifieringstoken i URL-query (access-log, historik, Referer) | POST `/api/auth/verify` med token i kroppen; GET-vägen borttagen | `verify-token-post` (17) |
| 6 | LOW | E-post och namn skickades till Svix; namn till AI | Minimal payload (`user.id`), namnfält borttagna, `minimizeMessages()` som skyddsnät | `ai-pii` (54), `subscription-events`, `outbox-*` |
| 7 | LOW | Uppladdat material låg i systemroll utan datagräns | `wrapUntrusted`/`untrustedMessage`/`untrustedFilesMessage`, alltid `user`-roll | `ai-pii`, `ai-endpoint` |
| 8 | LOW | Ingen AI-kvot per IP | `server/ai-ip-quota.mjs` (60/min, 480/dag; IPv6 per /64, mappad IPv4 normaliseras) | `ai-pii` |
| 9 | LOW | Premiumkoder hade ~40 bitars entropi och lagrades i klartext | 80 bitar (CSPRNG), `code_hash` + hashuppslag, klartextuppgradering vid första inlösen | `premium-token-db` (30) |
| 10 | LOW | Utgångna `auth_tokens` städades aldrig | `cleanupExpiredAuthTokens()` (max 500 rader/grupp), kopplad till 6-timmarsstädningen | `premium-token-db` |
| 11 | LOW | `payment_disputes.user_id` saknade FK; `auth_tokens.purpose` saknade CHECK | Två bevisat säkra constraints, idempotent ombyggnad, SCHEMA_VERSION oförändrad | `premium-token-db`, `schema-*` |
| 12 | LOW | Backupkatalog med 0755 gav bara en varning | Fail-closed: 0700 krävs före och efter; ägarkontroll som root | `backup-permissions` (35) |
| 13 | LOW | Backupjobbet kunde öppna live-databasen skrivbart | `readOnly: true` för `VACUUM INTO`; behörighetsgrind i `deploy/backup.sh` | `backup-permissions` |
| 14 | LOW | Offsite-skriptet accepterade extra argument och osäkra nyckelformat | Exakt ett argument, `AGE_RECIPIENT`/`GPG_RECIPIENT` valideras, `install --` | `backup-permissions` |
| 15 | LOW | Container saknade `mem_limit` och `pids_limit` | 1 GiB / 256 pids (app), 2560 MiB / 128 pids (backup), med räkneexempel | `docker-hardening` (37) |
| 16 | LOW | CI saknade macOS, Windows-runner var flytande, Node ej pinnad | `macos-14`, `windows-2022`, Node 24.22.1, strikt validator | `workflow-runner-policy` (79) |
| 17 | LOW | `changelint` låg som produktionsberoende | Flyttad till `devDependencies`; runtime-imagen installerar `--omit=dev` | `docker-hardening` |
| 18 | LOW | Typecheck täckte bara en konfigurationsfil | `allowJs`/`checkJs` + tre riktiga servermoduler i `tsconfig.json` | `npm run typecheck` |

## 3. Accepterade fynd (omprövade)

| Fynd | Status | Grund |
|---|---|---|
| Ingen fail2ban | ACCEPTERAT | Nyckelbaserad SSH, `ufw limit`, `MaxAuthTries 3`; appens egna gränser ligger framför |
| Kontospärr efter fem fel | ACCEPTERAT | Enda skyddet mot gissning mot ett konto; höjd gräns vore en sänkning |
| Registrering avslöjar e-post via 409 | ACCEPTERAT | Ger bara "adressen finns"; 10 konton per IP och 10 minuter |
| `persist-credentials` i checkout | ACCEPTERAT | Token är `contents: read`, runners är efemära |

Riskbilden är oförändrad; ingen kod ändrades för dessa.

## 4. Kvarstående risk och BLOCKED

- En modell kan fortfarande följa en instruktion som *ser ut* som data.
  Datagränsen minskar risken; den garanterar inget.
- Klartextkolumnen `premium_codes.code` finns kvar eftersom adminpanelen visar
  koden vid utdelning. Hash används för uppslag och uppgraderas vid inlösen;
  kolumnen kan droppas först när inga oanvända klartextkoder återstår.
- `reconcile()` körs vid start och var sjätte timme. En krasch mellan commit och
  rename ger en rad utan fil i upp till en timme; då återställs filen.
- **BLOCKED:** Docker build/run, Caddy, systemd, riktig offsite-SSH/rclone,
  Stripe/Resend/Svix sandbox, live-AI, Windows/macOS-runner, 4 vCPU/NVMe,
  produktionsmigration och produktionsbackup. Ingen av dem är körd.
