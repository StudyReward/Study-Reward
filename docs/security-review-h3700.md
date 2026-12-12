# H3.7.00 – kvarvarande LOW/MEDIUM, minnesbudget och delad IP-normalisering

Teknisk uppföljning till H3.6.99. Rapporten till beställaren finns i
samtalsloggen. Inget commit, ingen push och ingen produktionsmigrering gjordes
i den här rundan.

## 1. Vad som ändrades

### Container och minne
- `docker-compose.yml`: backup- och restorejobben har `mem_limit: 1792m` (var
  2560m) och tmpfs 1280 MiB (var 2 GiB). Appen har kvar 1024 MiB.
  App + ett ops-jobb = **2816 MiB** på en värd med 3910 MiB RAM, alltså cirka
  1,1 GB kvar till OS, Caddy och diskcache. Tidigare var summan 3584 MiB och
  marginalen cirka 300 MiB, vilket kunde låta OOM-killern döda Caddy.
- Backup- och restorejobben har `cpus: "1.0"`. Appen har fortfarande inget
  CPU-tak, eftersom värden dimensioneras efter 4 vCPU.
- `deploy/backup.sh` loggar appens hälsa före och efter jobbet. En sjuk app
  stoppar aldrig en backup, men påverkan syns i larmet.
- `tests/security/docker-hardening.test.mjs` räknar nu även
  `app + ett ops-jobb ≤ 4 GB − 1 GB` och kräver CPU-tak på ops-jobben.

### IP-normalisering
- Ny `server/ip-key.mjs` äger `ipv6Groups`, `mappedIpv4`, `mappedIpv4Of` och
  `ipv6Prefix64`. `server/rate-limit.mjs` och `server/ai-ip-quota.mjs`
  importerar den; inga kopior finns kvar. `premium-code-quota.mjs` använder
  redan `aiIpBucket` och följer därmed samma väg.
- Beteendet är oförändrat: IPv4 som den är, IPv4-mappad IPv6 (punkt- och
  hexform) till v4, IPv6 per /64, okänt till `unknown` (rate-limit lämnar en
  icke-IP-sträng oförändrad, som förut).

### Uppladdningsbehörigheter
- `scripts/fix-upload-permissions.mjs` genomsöker hela trädet före varje
  ändring. Oväntad ägare, grupp/andra skrivbar fil eller katalog,
  setuid/setgid/sticky samt fifo/socket/enhet ger exit 1 och **inga** ändringar.
- Alla planerade ändringar skrivs ut före `--apply` (`0644 -> 0600`).
- `chmod` sker på ett filhandtag öppnat med `O_NOFOLLOW`, så en utbytt
  symbolisk länk kan inte följas. Symboliska länkar hoppas över och räknas.
- Torrkörning är fortfarande standard. Kommandot är **inte** kört med `--apply`
  på riktiga uppladdningar i den här rundan.

### Webhookdokumentation
- `docs/integrations-verification.md` beskriver nu för Stripe, Resend och Svix:
  fält, signatur, timestamp/replay, idempotens, PII, loggförbud, retention,
  fel/retry och sandboxprov. Dokumentet säger uttryckligen att Resend och Svix
  inte har någon inkommande endpoint i appen, i stället för att låtsas att en
  signaturverifiering finns.

## 2. Öppna LOW/MEDIUM – lösning, test och kvarvarande risk

| # | Fynd | Åtgärd | Test | Kvarvarande risk |
|---|---|---|---|---|
| 1 | Rå IPv4/IPv6-prefix sparas i `rate_limits.key` | Fönstret styr livslängden; utgångna rader tas bort vid läsning och av den periodiska städningen. Ingen IP-kolumn finns i någon annan tabell. | `tests/security/rate-limit-retention.test.mjs` (ny) | En databasiäläsare kan se adressen i upp till 24 h (dagfönstret). DB är 0600; offsite-kryptering är BLOCKED här. |
| 2 | Gamla lösenordshashar är svagare | Verifieras och skrivs om till N=2^17 vid nästa lyckade inloggning. Ingen forcerad utgång, som skulle låsa ute användare. | `tests/security/password-hardening.test.mjs`, `async-auth.test.mjs` | Hashen är svag till nästa inloggning. En stulen DB kan ge billigare gissning för inaktiva konton. |
| 3 | Cookie lever 30 dagar | Absolut tak 30 dagar, tomgångstak 14 dagar; servern avvisar en död session. Cookiens `Max-Age` är det absoluta taket, inte tomgångsfönstret. | `tests/security/session-cookie-age.test.mjs` | En stulen bearer-token kan användas i upp till 30 dagar om den används löpande. |
| 4 | Gamla uppladdningar kan vara 0644 | Fail-closed kommandos med torrkörning, plan och `O_NOFOLLOW`. | `tests/security/upload-permissions.test.mjs` (utökad) | 0644 ligger kvar tills ägaren kör `--apply`. Kommandot är inte kört på riktiga filer. |
| 5 | PII i webhooks | Ingen rå payload sparas; utgående payload minimeras (e-post, telefon, adress, personnamn). Outboxens `last_error` är en fast kod. Admin-API:t visar ingen payload. | `tests/security/ai-pii.test.mjs`, statisk granskning i integrationsdokumentet | `stripe_events`, `stripe_incidents`, `webhook_outbox` och `webhook_outbox_retries` har ingen automatisk retention. Operatören måste sätta en policy. |
| 6 | WAL-fallback kan ge en äldre bild | Fallbacken kopierar WAL före DB, kontrollerar `integrity_check` och försöker tre gånger. Den används bara när en read-only anslutning inte kan öppna WAL (efter krasch). | `tests/security/backup-isolation.test.mjs`, `tests/backup/verify-backups.test.mjs` | En checkpoint mitt emellan kan ge en äldre men konsekvent bild. Ingen punkt-i-tid-garanti i den vägen. |
| 7 | AI-adresskvoten faller öppet | `degraded: true` returneras; kontokvoten är fortfarande fail-closed. | `tests/security/ai-ip-quota-degraded.test.mjs` | Vid DB-avbrott stängs bara adresstaket av. Missbruk per konto begränsas fortfarande. |
| 8 | Health-check kan bli långsam under last | Ingen kodändring: `/api/health` gör ingen DB-fråga. Mätningen visar att pausen är en synkron `COMMIT` som väntar på ext4-journalen (`jbd2_log_wait_commit`), inte health-koden. | `tests/security/sustained-load.test.mjs` (oförändrade gates; health-gaten FAILade i 2 vCPU-mätningen) | En långsam disk kan blockera event-loopen i flera sekunder. 4 vCPU/riktig NVMe är **BLOCKED**; `PRAGMA synchronous=NORMAL` är ett dataskyddsbeslut som inte togs här. |

### NAT och samma /64 – vad gränserna betyder

- IPv4 bakom samma NAT delar en kvot per publik adress. Det är avsiktligt:
  annars kunde en angripare byta adress inom NAT:et och få en ny kvot. En hel
  skola bakom en NAT får därför en gemensam AI-kvot (60/min, 480/dygn) och en
  gemensam premium-inlösenkvot (120/15 min, 480/dygn). De taken är satta för en
  skolklass, inte för en enskild elev (se `server/ai-ip-quota.mjs`).
- IPv6 delas per /64, den minsta tilldelning en abonnent normalt får. Alla i
  samma /64 delar kvot, även om de har olika adresser.
- Per-källa-taken för autentisering (`authBodyBudget`, `uploadBodyBudget`,
  `authAdmission`) nycklas också per /64. En enskild värd i ett /64 kan därför
  hålla alla platser för prefixet. De globala taken (64/18/3) begränsar skadan
  och är oförändrade i den här rundan. Alternativet – per exakt adress –
  öppnar den kända adressväxlingen igen; valet är medvetet.

## 3. Nya och utökade tester

| Test | Täcker |
|---|---|
| `tests/security/ip-key-shared.test.mjs` (ny) | samma svar i rate-limit och AI-kvot, punkt/hex-mappning, /64, zon-id, NAT, premium-bucket, inga lokala kopior |
| `tests/security/rate-limit-retention.test.mjs` (ny) | rå IP bara i `rate_limits.key`, `resetLimit`, städning av utgången rad, ingen IP-kolumn någon annanstans |
| `tests/security/upload-permissions.test.mjs` (utökad) | plan före `--apply`, idempotens, farlig katalog 0777, gruppskrivbar fil, fifo, ägarfel (endast root) |
| `tests/security/docker-hardening.test.mjs` (utökad) | app + ops-jobb ryms i 4 GB, CPU-tak på ops-jobben |

## 4. Dokumentation

- `docs/integrations-verification.md` (omskriven, H3.7.00).
- `docs/docker-runtime-test.md` (minnesbudget och CPU-tak).
- `docs/monitoring.md` (oförändrad; health- och minneslarmen gäller).
- `README.md` (oförändrad i den här rundan).

## 5. BLOCKED i den här miljön

Ingen Docker-daemon, ingen Caddy, ingen systemd, ingen riktig offsite
(SSH/rclone/age), ingen Stripe/Resend/Svix-sandbox, ingen live-AI, ingen
Windows/macOS-runner, ingen 4 vCPU-maskin och ingen produktionsmigrering.
Ingen verklig OOM-prov, `docker compose config`, `docker stats` eller
restore-tatbikt kunde köras. Inget av detta rapporteras som PASS.
