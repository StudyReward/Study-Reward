# H3.6.98 – backupisolering, kömotståndskraft, typkontroll och oberoende granskning

Detta är protokollet för H3.6.98. Rapporten till beställaren finns i
samtalsloggen; den här filen är den tekniska uppföljningen.

## 1. Vad som ändrades

### Backup och återställning
- Backupjobbet monterar datakatalogen **read-only** (`${STUDYREWARD_DATA_DIR}:/var/lib/studyreward:ro`)
  och skriver bara i en separat backupkatalog (`/backup`).
- `scripts/backup-lib.mjs`: `VACUUM INTO` läser en read-only anslutning.
  Read-only WAL stöds av SQLite så länge `-shm` finns; om anslutningen inte
  kan öppnas används en privat kopia av `db`+`-wal` med `integrity_check`, och
  källan ändras aldrig.
- Publicering sker atomiskt via `.partial` → `clean-*`. Före publiceringen
  kontrolleras att ingen **annan** process håller återställningslåset.
- `openVerifiedDirectory` öppnar med `O_NOFOLLOW|O_DIRECTORY` och verifierar
  ägare, mode 0700 och `dev:ino` via `fstat`; skrivningar går via
  `/proc/self/fd/<fd>` där det finns.
- Ny tjänst `restore` (profilen `ops`) har datakatalogen skrivbar;
  backupjobbet kan därför aldrig skriva i live-datan.
- `restore.mjs` kräver samma 0700/0600-standard som `backup.mjs --verify`
  (tidigare bara en varning).
- `deploy/backup.sh` provar före varje körning att datakatalogen är skrivskyddad.

### Login-kö och kapacitet
- `estimateInitialMs=700`, `WAIT_SAFETY_FACTOR=1.3`, EWMA 70/30, sampel
  10 ms–10 s, `maxActive=2`, `maxWaiting=16`, `waitTimeoutMs=5000` oförändrat.
- Uppskattningen använder nu `max(EWMA, långsammaste jobb sedan kön var tom)`.
- Varje gång ett jobb blir klart omprövas väntande poster. En post som inte
  längre hinner klart får 503 **direkt** i stället för efter 5 s.
- `diagnostics()` visar `slowestMs` och `timedOutWaiters`; avstängningsloggen
  skriver båda utan PII.

### Typkontroll
- `tsconfig.json` omfattar `server/**`, `content/**` samt backup-, restore- och
  premiummigreringsskripten. `strict` på, `noImplicitAny` av (befintlig JS).
- Kvar utanför: `public/**` (webbläsarkod), `tests/**`, övriga `scripts/**`.
- CI kör `npm run typecheck` även i Linux-jobbet.

### Premiumkoder
- Nya rader lagras bara som SHA-256 (`code_hash`); klartexten returneras en gång
  vid skapandet och skrivs aldrig till DB eller logg.
- `server/premium-code-migration.mjs` backfillar och bygger om tabellen i en
  transaktion, läser raderna **inuti** skrivlåset, kör `VACUUM` +
  `wal_checkpoint(TRUNCATE)` och kontrollerar radantal, FK och integritet.
- Migreringen körs aldrig automatiskt; produktionskörning kräver ägarens
  godkännande (BLOCKED).
- Kvoter: konto 10/15 min (oförändrat), adress 120/15 min + 480/dygn,
  IPv6 per /64, IPv4-mappad IPv6 i v4-kvoten.

### Databas
- `rebuildPaymentOrdersForHistory` bevarar nu `refund_state`, `refunded_ore`,
  `dispute_state`, `dispute_id` och `charge_id` (H3.6.98 HIGH).
- `premium_codes` har CHECK på 64 hextecken; FK/CHECK för övriga tabeller
  analyserades utan att nya spekulativa villkor lades till
  (`docs/premium-code-migration.md`).

### Klientadresser i räknare
- `clientIpKey()`: IPv4-mappad IPv6 → v4, IPv6 → /64, övrigt oförändrat.
  Används av registrerings-, login-, glömt-, återställnings-, verifierings- och
  webhook-signaturräknarna.

## 2. Oberoende granskning (fyra läsare, ändrade inget)

| Område | CRITICAL | HIGH | MEDIUM | LOW |
|---|---|---|---|---|
| Auth, lösenord, kö, kvoter | 0 | 0 | 2 | 4 |
| Databas, premium, migrering | 0 | 1 | 2 | 4 |
| Backup, restore, filsystem, upload | 0 | 0 | 2 | 8 |
| AI, PII, betalningar, Docker, CI | 0 | 0 | 2 | 7 |

Åtgärdat i den här rundan: HIGH i `payment_orders`-ombyggnaden, MEDIUM för
restore-behörigheter, premiummigreringens låsgräns och WAL-checkpoint,
accepterad-och-sedan-tidsutgång i kön, backup/restore-överlappning, restore-
containerns `/tmp` (256 MB → 2 GB) samt testet som saknade `DATA_DIR`.

Kvar som öppna LOW/MEDIUM: se rapportens avsnitt L.

## 3. Verifiering

- Fokustester: scrypt-queue 53, rate-limit-ip-key 22, payment-orders-rebuild 7,
  auth-body-limit 40, password-hardening 49, db-constraints 18,
  premium-code-migration 24, backup-permissions 38, backup-isolation 39,
  restore-permission-guard 5, restore 233, restore-negative 9 – alla 0 FAIL.
- `npm run check`, `npm run typecheck`: exit 0.
- Full testsvit (`npm test`, 110 testfiler): **4065 PASS, 0 FAIL, 1 NOT VERIFIED
  (BLOCKED: chown som riktig root finns inte i testmiljön)**, exit 0
  (2026-12-11 00:15 UTC).
- 300 s lastkörningar (2 vCPU): login p50 653–1037 ms, p95 892–1673 ms,
  p99 903–2232 ms, max 1094–3741 ms; mixed p50 892–1148 ms, p95 1591–1705 ms,
  p99 1663–2232 ms, max 3066 ms. Efter köfixen gavs inga sena 503: alla
  avvisade förfrågningar kom inom 10–54 ms. En login-körning föll på
  hälso­mätningen (max 2537 ms mot gränsen 2000 ms) under CPU-brist; övriga
  40 kontroller i samma körning och alla andra körningar var gröna.

## 4. BLOCKED i den här miljön

Docker-daemon (compose-montage, `restore`-tjänsten, OOM-test), Caddy, systemd,
riktig offsite (SSH/rclone/age), Stripe/Resend/Svix-sandbox, live-AI,
Windows/macOS-runner, 4 vCPU/NVMe, produktionsmigrering och riktig
återställningsövning. Inget av detta rapporteras som PASS.
