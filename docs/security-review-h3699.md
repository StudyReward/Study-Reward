# H3.6.99 – stängda LOW/MEDIUM-fynd och hårdare övervakning

Teknisk uppföljning till H3.6.98. Rapporten till beställaren finns i
samtalsloggen. Inget commit, ingen push och ingen produktionsmigrering gjordes
i den här rundan.

## 1. Vad som ändrades

### Klientadresser i räknare
- `server/rate-limit.mjs`: `clientIpKey()` mappar nu även **hexformen** av en
  IPv4-mappad IPv6-adress (`::ffff:cb00:7107` → `203.0.113.7`). Tidigare hamnade
  den i `::/64`-bucketen och delade kvot med `::1`. Samma mappning finns i
  `server/ai-ip-quota.mjs` (`aiIpBucket`).
- `server/index.mjs`: de tre minnesbaserade taken per källa
  (`authBodyBudget`, `uploadBodyBudget`, `authAdmission`) använder nu
  `clientIpKey(clientIp(req))` i stället för den råa adressen. En angripare med
  ett IPv6-/64 fick tidigare en egen plats per adress.

### Sessioner
- `server/auth.mjs`: cookiens `Max-Age` är kvar på det **absoluta** taket (30
dagar). En tidig variant i den här rundan satte `Max-Age` till
tomgångsfönstret (14 dagar); den loggade ut aktiva användare trots en giltig
session och togs bort igen. Servern är den som avgör livslängden:
tomgångsfönstret (14 dagar, `SESSION_IDLE_DAYS`) och det absoluta taket.
  Ett nytt test (`session-cookie-age`) läser fast båda värdena.

### Backup och övervakning
- `scripts/verify-backups.mjs`: kör nu `assertBackupDirectorySafe` per backup,
  samma behörighetskrav som `backup.mjs --verify` och `restore.mjs`. En backup
  med mode 0755 ger exit 1. Ägaren jämförs med **backuprotens** ägare, inte med
  processens uid: Compose kör jobbet som uid 1000 medan en cron-timer ofta kör
  som root, och en monitor som larmar på en korrekt installation slutar snart
  användas. En **tom** backupkatalog ger också exit 1; `--allow-empty` finns
  bara för övningar.
- `scripts/backup-permissions.mjs`: `openVerifiedDirectory({ create: true })`
  skapar sista katalogen icke-rekursivt och sätter mode med `fchmodSync` på
  filhandtaget efter `O_NOFOLLOW`-kontrollen. Tidigare kunde `chmodSync` följa
  en planterad symbolisk länk.
- `scripts/backup-lib.mjs`: `createUploadsSnapshot` öppnar backuproten och
  målkatalogen med `openVerifiedDirectory`, som `createBackup` redan gjorde.

### Uppladdningar
- Nytt kommando `scripts/fix-upload-permissions.mjs`: torrkörning som standard,
  `--apply` ändrar bara mode (0600 för filer, 0700 för kataloger) och hoppar
  över symboliska länkar. Innehållet läses eller skrivs aldrig. Behövs för
  filer som skapades före H3.6.97 och fortfarande kan vara 0644. **Kommandot
  är inte kört på riktiga uppladdningar i den här rundan** – det kräver
  ägarens godkännande. Se README för kommandot.

### CI
- `.github/workflows/ci.yml` kör `npm audit --audit-level=high` och
  `npm audit --omit=dev --audit-level=high`. Lokal körning i den här rundan:
  0 sårbarheter i båda.

### Dokumentation
- `docs/monitoring.md`: backupraden beskriver de nya larmfallen (tom katalog,
  fel mode, fel ägare).

## 2. Nya regressionstester

| Test | Täcker |
|---|---|
| `tests/security/session-cookie-age.test.mjs` | cookie-`Max-Age` mot tomgångsfönstret, `SESSION_IDLE_DAYS`, clear |
| `tests/security/upload-permissions.test.mjs` | torrkörning, `--apply`, oförändrat innehåll, symlink, fel argument |
| `tests/security/ai-ip-quota-degraded.test.mjs` | fail-open med `degraded`, blockerad kvot, /64, hexform |
| `tests/security/rate-limit-ip-key.test.mjs` (utökad) | hexform i båda modulerna, tre nya anropssätten |
| `tests/security/backup-isolation.test.mjs` (utökad) | planterad symlink vid create, länkmålets mode |
| `tests/backup/verify-backups.test.mjs` (utökad) | tom katalog → exit 1, `--allow-empty`, 0755 → exit 1 |

## 3. Risker som kvarstår (accepterade)

- **AI-adresskvoten faller öppet** när räknarlagret inte kan användas
  (`degraded: true`). Kontokvoten är fail-closed. Kvoten är ett missbruksskydd,
  inte en säkerhetsgräns.
- **Rå IPv4 sparas i `rate_limits.key`** i upp till ett dygn (dagfönster).
  Ingen IP-kolumn finns i någon annan tabell. Retentionen styrs av `reset_at`.
- **Legacy-lösenordshashar** förblir svaga till nästa inloggning. En forcerad
  utgång skulle låsa ute användare.
- **Sessionstoken är en bearer-credential** till tomgångs- eller absoluttaket.
- **Cookien lever 30 dagar** även om servern kastar sessionen efter 14 dagars
  tomgång. En död cookie ger 401 nästa gång och städas vid inloggning.
- **Per-källa-taken (`authBodyBudget`, `uploadBodyBudget`, `authAdmission`)
  nycklas per IPv6-/64.** Det stänger adressväxlingen, men en enstaka värd i
  ett /64 kan hålla alla platser för prefixet. De globala taken (64/18/3)
  begränsar skadan. Alternativet – per exakt adress – öppnar den kända
  adressväxlingen igen; valet är medvetet.
- **Backupens WAL-fallback** kopierar `-wal` före `db`. En checkpoint mitt
  emellan kan ge en äldre logisk bild; vägen används bara efter en krasch och
  försöks tre gånger.

## 4. BLOCKED i den här miljön

Ingen Docker-daemon, ingen Caddy, ingen systemd, ingen riktig offsite
(SSH/rclone/age), ingen Stripe/Resend/Svix-sandbox, ingen live-AI, ingen
Windows/macOS-runner, ingen 4 vCPU-maskin och ingen produktionsmigrering.
Inget av detta rapporteras som PASS.
