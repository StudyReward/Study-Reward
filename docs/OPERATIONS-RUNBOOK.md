# Operasyon Kılavuzu (H3.7.03, uppdaterad H3.7.27)

Bu kılavuz StudyReward sunucusunu işleten kişi içindir. Komutlar Debian 12,
Docker Compose ve `/opt/studyreward` kurulumu içindir. **Burada hiçbir gizli
anahtar, parola, token veya gerçek kullanıcı verisi yoktur.** Tehlikeli
komutlar otomatik çalışmaz; önce ne yaptıkları yazılıdır.

> Kural: üretim verisiyle test yapılmaz. Geri dönüşü olmayan her işlemden önce
> doğrulanmış bir yedek alınır.

## 0. Yetki sınırları

| İşlem | Kim yapabilir |
| --- | --- |
| Sunucuyu başlatma/durdurma, log okuma | Operatör (root veya `docker` grubu) |
| Yedek alma, yedek doğrulama | Operatör |
| Geri yükleme (restore) | Yetkili operatör + ikinci onay |
| Outbox dead-letter inceleme | Operatör (salt okuma) |
| Outbox dead-letter **discard** | Yalnız `admin` rollü kullanıcı, kayıt altında |
| Upload izin düzeltme `--apply` | Dosya sahibi/root, yazılı onaydan sonra |
| Ödeme/webhook müdahalesi | Yetkili operatör + admin |
| Veritabanı migrasyonu | Yalnız sürüm dağıtımıyla, elle değil |

Karar gerektiren her işlem için tarih, kişi ve gerekçe bir olay kaydına
yazılır. Komut çıktısını saklayın (`tee`).

## 0b. Lanseringens läge (H3.7.27)

Tabloda **READY** betyder att beteendet är prövat i den här arbetsmiljön med
riktig kod och egna tester. **NOT VERIFIED** betyder att det inte finns bevis
från en riktig server, domän eller extern tjänst. **BLOCKED** betyder att
förutsättningen (konto, maskin, nyckel) saknas.

| Område | Status | Bevis eller vad som saknas |
| --- | --- | --- |
| Lokal demo (isolerad) | **READY** | `npm run demo`; webbläsar-E2E 22 PASS 2026-12-13; egen `DATA_DIR`, loopback, betalningar/e-post/AI av |
| Betalningsspärr (`PAYMENTS_ENABLED=0`) | **READY** | H3.7.26: produktion är av som standard; checkout, webhook, confirm och admin mark-paid svarar 503; egna tester |
| Publik produktion | **NOT VERIFIED** | Ingen server, domän eller deploy har gjorts |
| Docker/container-runtime | **NOT VERIFIED** | Docker finns inte i arbetsmiljön; körplan i `docs/docker-runtime-test.md` |
| Domän, DNS och TLS | **NOT VERIFIED** | Ingen domänkontroll; Caddyfilen är läst, inte validerad med `caddy validate` |
| Resend, SPF/DKIM/DMARC och riktig e-post | **NOT VERIFIED** | Ingen Resend-sandbox; endast lokal attrapp i tester |
| Offsite-backup (krypterad) | **NOT VERIFIED** i drift | Skripten är granskade; ingen riktig mottagare har använts |
| Backup-verifiering och isolerad restore | **READY** lokalt | Genomförd övning 2026-12-08: verifiering, restore, login, 38 rökprovskontroller |
| Monitoring och larm | **NOT VERIFIED** live | Skript och trösklar finns; ingen riktig disk-/cert-/backupalarm har utlösts |
| Kapacitet 4 vCPU, OOM och diskfull | **BLOCKED** | Maskinen har 2 vCPU; health-gaten föll på 2 vCPU. Se `docs/capacity-report.md` |
| Kontrollerad omstart (SIGTERM) | **READY** lokalt | `tests/security/shutdown.test.mjs`; containerstop **NOT VERIFIED** |
| Staging med egen domän | **BLOCKED** | Ingen staging-server; se `docs/staging.md` |

Slutsats: demon och betalningsspärren får kallas READY. Publik produktion får
**inte** kallas READY förrän varje NOT VERIFIED-rad ovan har bevis.

## 0c. Produktionsordning – elva steg

Detaljerna finns i `docs/hosting-setup.md` (samma numrering ungefär),
`docs/restore-runbook.md`, `docs/monitoring.md` och `docs/docker-runtime-test.md`.
Tabellen är körordningen och tidsbudgeten. Kör inte steg 2–10 innan steg 1 är
bevisat.

Tiderna är aktiv operatörstid respektive väntan på en extern part (DNS, ACME,
Resend, leverantör). De är uppskattningar, inte garantier.

| # | Steg | Förutsättning | Gör | Verifiera | Förväntat | Stopp/rollback | Aktiv tid | Extern väntan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hosting och container | Konto, betalning, SSH-nyckel, Debian 12 | `deploy/host-setup.sh --yes`; `docker build`; `docker compose config --quiet` | `docker compose version`, `docker info`, `docker build` exit 0 | Image byggs och `config` är tyst | Avbryt före `docker compose up`; radera servern | 30–45 min | 5–15 min |
| 2 | Domän, DNS, HTTPS, Caddy | DNS-åtkomst, A-post till servern | A-post (DNS only), `deploy/Caddyfile`, `caddy validate` | `dig +short`, `curl -sI https://<domän>`, certutfärdande i loggen | 200/301 över HTTPS, giltigt cert | Ta bort A-posten eller stoppa Caddy; appen på 8080 är orörd | 20–30 min | 15 min–24 h |
| 3 | Miljö och hemligheter | `/etc/studyreward/env` 0600, riktiga nycklar | Fyll i enligt mallen; `PAYMENTS_ENABLED=0`; ingen `ALLOW_STRIPE_TEST_KEY` | `docker compose config --quiet`; start; `GET /api/plans` | Servern startar; `paymentsEnabled:false` | Sätt tillbaka föregående env-fil; starta om | 20–30 min | 0 |
| 4 | Resend, SPF, DKIM, DMARC | Domän hos Resend, DNS-åtkomst | Verifiera domänen; sätt `MAIL_FROM` på samma domän | Skicka ett testmejl till en adress du äger; kontrollera `Authentication-Results` | SPF/DKIM/DMARC pass; mejlet kommer fram | Stäng av registrering tillfälligt (12d); byt inte till `REQUIRE_EMAIL_VERIFICATION=0` | 30–45 min | 0–48 h |
| 5 | SQLite, volym, omstart | Volymägd av uid 1000, 0700 | Starta appen, skapa ett testkonto, `docker compose stop app` | `docker inspect …ExitCode`, `Avstängning klar.`, `-wal`/`-shm` checkpointade | Exit 0; data kvar efter start | Behåll volymen; starta om; återställ endast från verifierad backup | 15 min | 0 |
| 6 | Krypterad offsite-backup | Mottagare (age/GPG), mål (SSH/S3/rclone) | Konfigurera `/etc/studyreward/backup.env`; kör `deploy/backup.sh` | `OK:` i loggen; offsite-filen finns med förväntat datum | Exit 0, både lokal och offsite kopia | Stoppa timern; ändra inte den enda kopian | 30–45 min | 0–30 min |
| 7 | Backup-verifiering och isolerad restore | Steg 6 klar, ledigt utrymme | `--verify` på backupen; restore till en **tom** katalog med appen stoppad | `PASS: backupen är komplett…`; `integrity_check` ok; login mot återställd DB | Data och filer identiska | Avbryt; den riktiga datan är orörd (restore går till tom katalog) | 30–45 min | 0 |
| 8 | Monitoring, logg och larm | Steg 1–6 klara | Installera healthcheck/cron; testa ett larm | `journalctl` visar mätningen; framkalla ett ofarligt larm | Larm når mottagaren | Ta bort testlarmet; behåll övervakningen | 20–30 min | 0–15 min |
| 9 | Kapacitet, disk, OOM | 4 vCPU/4–8 GB | Kör `tests/security/sustained-load.test.mjs` och `scripts/capacity-4vcpu.mjs` | `fourVcpu:true`, `healthMaxMs < 2000`, `allPass:true`, `df -h` | Alla gates PASS | Sänk inte trösklarna; skala upp eller stoppa lanseringen | 15–30 min | 0 |
| 10 | Produktionsrökprov | Steg 2–9 klara | `scripts/smoke-test.mjs` kan inte köras mot produktion; kör HTTP-kontrollerna i 12c och ett riktigt testkonto | Health, readiness, login, quiz, betalningsspärr | Alla svar som väntat; inga nya `payment_orders` | Stoppa trafiken i Caddy; rulla tillbaka koden | 20–30 min | 0 |
| 11 | Rollback och incident | Känd förra commit, verifierad backup | Öva `git checkout <förra> && docker compose build && up -d` och en restore | Health 200, login, data kvar | Tillbaka till känd version | Restore från backup om data påverkats | 15 min (övning) | 0 |

Total aktiv tid är cirka 4–5 timmar plus väntan. Lägg in en paus efter steg 4
och steg 7: där upptäcks de fel som annars syns först när riktiga användare
kommer in.

## 0d. Publiceringsgrindar

Tre olika grindar. Klara inte av en grind med bevis från en annan.

### Lokal demo – READY

- `npm run demo` startar på `127.0.0.1` med en ny katalog under `TMPDIR`.
- Inga riktiga nycklar, ingen e-post, inga betalningar, ingen AI.
- Webbläsar-E2E: landningssida, registrering, premiumvy, quiz och mobilvy
  passerar; inga JavaScript-fel och inga externa anrop.

### Staging – kriterier (i dag BLOCKED)

- Egen server, egen domän och eget certifikat; ingen produktionsvolym
  monterad.
- `NODE_ENV=production` startar med egen `DATA_DIR` och egna hemligheter.
- Resend sandbox levererar verifieringsmejl; SPF/DKIM/DMARC är verifierade.
- Proxykedjan är mätt (`TRUST_PROXY_HOPS`), och en spoofad
  `X-Forwarded-For` ger ingen ny räknare.
- Backup → verifiering → isolerad restore är kärd mot stagingvolymer.
- Alla kontroller i `docs/staging.md` §4 är sparade.

### Publik produktion – kriterier (i dag NOT VERIFIED)

Alla P0-punkter måste vara stängda och bevisade:

1. Hosting och container-runtime bevisade (build, compose, healthcheck,
   SIGTERM, OOM/ENOSPC).
2. Domän, DNS och HTTPS med giltigt certifikat från en riktig CA.
3. Produktionsmiljö med riktiga hemligheter, `PAYMENTS_ENABLED=0` explicit och
   grön `validateProductionConfig`. `ALLOW_STRIPE_TEST_KEY` är **inte** satt;
   den finns bara för staging med `NODE_ENV=production`.
4. Resend-domänen verifierad; ett riktigt verifieringsmejl levererat.
5. Persistent volym som överlever omstart; data kvar efter `stop`/`start`.
6. Krypterad offsite-backup och en isolerad restore som är verifierad.
7. Monitoring med minst ett larm som har nått mottagaren.
8. Kapacitetsgates på 4 vCPU (health, p95, max, minne, återhämtning).
9. Produktionsrökprov enligt 12c, inklusive betalningsspärren.
10. Rollback övad och en verifierad backup finns före första riktiga trafiken.

Stripe live (kortbetalning) är **inte** en del av den första lanseringen och
kräver ett eget skriftligt godkännande, egna live-nycklar och en egen
riskbedömning. Se 12b.

## 1. Başlatma ve durdurma

```bash
cd /opt/studyreward
docker compose config --quiet          # dosyayı doğrular, sır yazdırmaz
docker compose ps
docker compose up -d
docker compose logs -f --tail=100 app  # izlemek için; Ctrl+C ile çıkın
```

Güvenli durdurma (WAL checkpoint ve bağlantı boşaltma için SIGTERM gerekir):

```bash
docker compose stop app     # grace period 30 s; zorla kesmeyin
```

`docker kill`, `docker compose down -v` veya veri dizinini silmek yasaktır.
`restart: unless-stopped` sağlıksız container'ı otomatik yeniden başlatmaz;
bu bilinçli bir karardır.

## 1b. Kontrollerad avstängning (SIGTERM)

Använd alltid `docker compose stop app` (30 s frist). Skicka aldrig en andra
signal: den avslutar omedelbart med exit 1 och hoppar över WAL-checkpointen
(`server/shutdown.mjs`). `docker kill` och `down -v` är förbjudna.

Ordningen vid en kontrollerad avstängning:

1. Nya auth-arbeten tas inte emot.
2. Väntande login-fördröjningar avbryts (`cancelAll`); ingen timer håller kvar
   processen.
3. Redan accepterade requests får köra klart, även aktiva scrypt-arbeten.
4. När kön är tömd avbryts scrypt-poster som fortfarande bara väntar.
5. WAL checkpointas och processen avslutas med exit 0.

Kontrollera resultatet:

```bash
docker inspect studyreward-app --format '{{.State.ExitCode}}'
docker compose logs --since=10m app | grep -E 'vid avstängning|Avstängning klar'
```

Förväntat: `Scrypt-kö vid avstängning: aktiva=0, väntande=0`, samma nollrader
för admission och body-budget, och `Avstängning klar.` med exit 0. Exit 1
betyder att checkpoint, transaktion eller tömning rapporterade fel – läs loggen
innan du startar igen. En avbruten väntan loggas som `cancelled`; det är normalt
vid avstängning och inte ett fel.

## 2. Sağlık ve log

```bash
curl -fsS http://127.0.0.1:8080/api/health; echo
docker inspect studyreward-app --format '{{.State.Health.Status}}'
docker compose logs --since=30m app | grep -E 'FEL|ERROR|WARN'
journalctl -u studyreward-backup -n 100 --no-pager
```

- `healthy` değilse: `docker compose logs app`, disk (`df -h`), bellek
  (`free -m`, `docker stats --no-stream`) ve son deploy'a bakın.
- Log satırlarında token, çerez veya e-posta **aramayın ve kopyalamayın**;
  gerekirse yalnız hata kodunu paylaşın.

## 2b. Health och readiness

Två endpoints med olika betydelse:

| Endpoint | Fråga | Används av | Fel svarar |
| --- | --- | --- | --- |
| `GET /api/health` | Lever processen och event-loopen? Ingen DB-fråga. | Caddy (`health_uri`), extern probe | 200 så länge processen lever |
| `GET /api/ready` | Kan SQLite läsa schemat? En `SELECT` mot `users`. | Docker-proben (30 s) | 503 `{ok:false,checks:{database:'error'}}` |

Så tolkar du dem:

- **Båda OK:** tjänsten är frisk.
- **Health OK, readiness 503:** processen lever men databasen går inte att
  läsa. Leta efter SQLite-lås, full disk eller en WAL som inte checkpointas.
  Caddy fortsätter skicka trafik (avsiktligt); appen svarar kontrollerat fel.
- **Health fel:** processen eller event-loopen svarar inte. Se CPU, RSS, OOM
  och `docker inspect`. Caddy tar bort instansen från upstream.
- **Båda fel:** behandla som S1-incident (`docs/incident-response.md`).

Readiness-svaret namnger aldrig tabeller, sökvägar eller felmeddelanden. Fråga
därför aldrig efter mer text i svaret; läs loggen i stället.

## 2c. 429 och 503 – operatörsprocedur

Båda är kontrollerade svar, inte krascher. `Retry-After` anger hur många
sekunder klienten ska vänta.

| Svar | Kod | Kommer från | Gör så här |
| --- | --- | --- | --- |
| 429 | `RATE_LIMITED` | Konto- eller IP-räknare | Kontrollera om många klienter delar en IP (proxy, NAT). Höj **inte** appens gränser. |
| 503 | `SERVICE_BUSY` | Admission (18), body-budget (64) eller scrypt-kön (2+16) | Mät CPU/RSS. Kort burst är normalt; bestående takt är kapacitetsbrist eller attack. |
| 503 | `PAYMENTS_DISABLED` | `PAYMENTS_ENABLED=0` | Förväntat vid lansering. Se 12b. |
| 503 | `PAYMENTS_NOT_CONFIGURED` | Kortbetalning utan Stripe-nyckel | Förväntat när betalningar är på men Stripe saknas. |
| 503 | readiness | Databasen kan inte läsas | Se 2b. |

Procedur vid hög 429/503:

1. Läs statuskoden och `Retry-After` i Caddys åtkomstlogg – inte i appens logg,
   som bara skriver fel och livscykel.
2. Kontrollera att klientadressen är riktig: `TRUST_PROXY=1` och
   `TRUST_PROXY_HOPS` måste matcha topologin. Är de fel räknas alla klienter som
   samma proxy-IP, och en angripare slår ut alla andras inloggning.
3. Mät `nproc`, CPU, RSS och antal öppna filhandtag. Se `docs/monitoring.md`.
4. Vid attack: blockera vid kanten (Cloudflare). Höj inte `AUTH_*`-gränserna och
   sänk inte scrypt-kostnaden.
5. Vid kapacitetsbrist: starta inte en andra app-instans mot samma SQLite-fil
   som en lösning; se `docs/multi-instance-policy.md`.
6. Skriv ned tid, frekvens, IP-nyckel (hashad) och åtgärd i incidentloggen.

## 2d. Skol-NAT och IP-gränserna 50/200

Alla enheter bakom en skolas NAT delar en publik IP och därmed samma räknare
`login:ip:<hash>`.

| Räknare | Gräns | Nollställs av | Fönster |
| --- | --- | --- | --- |
| `login:ip` (mjuk) | 50 misslyckade | En lyckad inloggning | 15 min |
| `login:ip-hard` (hård) | 200 misslyckade | Endast tiden | 15 min |

Konsekvenser:

- Når den mjuka räknaren 50 får **alla** på samma IP 429 i upp till 15 minuter,
  även med rätt lösenord: IP-kontrollen ligger före verifieringen. En lyckad
  inloggning nollställer räknaren bara **innan** taket är nått.
- Den hårda räknaren (200) nollställs aldrig av en lyckad inloggning och löper
  alltid hela 15-minutersfönstret. Den är ett skydd mot maskinell gissning, inte
  en normal gräns.
- Bakom felaktig proxykonfiguration blir **alla** klienter en enda IP. Det är den
  vanligaste orsaken till att en hel skola får 429 samtidigt. Kontrollera
  `TRUST_PROXY_HOPS` först.

Åtgärd: identifiera IP:n (hashen kan inte räknas tillbaka), verifiera
proxykedjan och kontakta skolan. Höj inte den globala gränsen och lägg inte in
en permanent IP-undantag utan skriftlig säkerhetsbedömning. Tillfällig
edge-blockering används bara mot en faktisk attack.

## 2e. När Resend inte fungerar

Produktion kräver `REQUIRE_EMAIL_VERIFICATION=1` och därmed `RESEND_API_KEY` och
`MAIL_FROM`; servern startar inte utan dem. Nya konton kan därför inte logga in
förrän verifieringsmejlet har gått fram.

Symtom och kontroll:

- Registrering ger 201 men användaren får inget mejl.
- Loggen visar ett fel utan e-postadress (adressen loggas aldrig).
- Kontrollera i Resend-panelen: API-nyckelns status, domänens SPF, DKIM och
  DMARC, samt att `MAIL_FROM` använder samma domän.
- Kontrollera att `RESEND_API_BASE` inte är satt i produktion (den finns bara för
  test).

Procedur:

1. **Sätt aldrig `REQUIRE_EMAIL_VERIFICATION=0` i produktion.** Servern vägrar
   starta, och att kringgå kravet skulle lämna overifierade konton öppna.
2. Rätta nyckeln eller domänen i Resend och starta om appen så att den nya
   miljön läses.
3. Låt användaren begära en ny verifieringslänk. Länken ligger i URL-fragmentet
   och hamnar därför inte i åtkomstloggen.
4. Redan verifierade konton kan logga in under tiden; gratisfunktionerna
   påverkas inte.
5. Skicka aldrig ett testmejl till en riktig användare från driftmiljön. Använd
   sandbox och `docs/integrations-verification.md`.
6. Om leveransen fortfarande failar: eskalera som S1 och skriv ned vilka konton
   som väntar på verifiering (utan att kopiera adresser till loggen).

## 3. Yedek alma ve doğrulama

```bash
sudo -E /opt/studyreward/deploy/backup.sh 2>&1 | tee /tmp/backup-$(date -u +%Y%m%dT%H%M%SZ).log
ls -lh /srv/studyreward-backups/
```

- Çıktı `OK:` ile bitmeli. `DELVIS` (exit 3) offsite kopya olmadığı anlamına
  gelir; yedek eksik sayılır.
- Her yedek `SHA256SUMS` içerir. Doğrulama:

```bash
cd /srv/studyreward-backups/clean-<zaman>
sha256sum --check --strict SHA256SUMS
docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify /backup/clean-<zaman>
```

`PASS: backupen är komplett, läsbar och verifierad` görülmeden yedek "var" sayılmaz.

## 4. Geri yükleme (restore)

Öncesi:

1. Yeni ve doğrulanmış bir yedek alın (bölüm 3).
2. Uygulamayı durdurun: `docker compose stop app`.
3. Hedef yedeğin tarihini ve nedenini kaydedin.
4. Disk alanı: `df -h` — en az yedek boyutunun iki katı boş olmalı.

```bash
docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs /backup/clean-<zaman> \
  --data-dir /var/lib/studyreward --yes --app-stopped
```

`--app-stopped` zorunludur: container kendi PID ve ağ alanını görür, host'taki
app'i göremez. Bu bayrak olmadan restore ilk yazmadan önce durur. Bayrağı
**yalnız** app'i gerçekten durdurduktan sonra verin.

Sonrası:

```bash
docker compose start app
curl -fsS http://127.0.0.1:8080/api/health; echo
node scripts/verify-token-storage.mjs
docker compose logs --since=10m app | grep -E 'FEL|ERROR'
```

- Restore `--yes` olmadan çalışmaz; bu bilinçlidir.
- `--allow-root` yalnız root çalıştırırken ve sahiplik ayarlanacaksa kullanılır.
- Container içinde pid/port kontrolü host'u görmez; bu yüzden `--app-stopped`
  açık bir operatör onayıdır ve atlanamaz.
- Başarısız restore otomatik geri alınır. `DATA_DIR/.restore-*` içindeki
  `journal.json` ve `previous/` silinmez; önce okunur.

## 5. Ops preflight hataları

Job başlamadan `Förkontroll` satırları basılır. `FEL` görürseniz **işlem
başlamamıştır** ve veri değişmemiştir.

| Mesaj | Anlamı | Yapılacak |
| --- | --- | --- |
| `tillfälligt utrymme … behov` | `/tmp` boş alanı yetmiyor | Container `/tmp` tmpfs boyutunu artırın veya uploads'ı küçültün |
| `tmpfs-tak … behov` | tmpfs tavanı yetmiyor | `STUDYREWARD_BACKUP_TMPFS_SIZE` / `RESTORE_TMPFS_SIZE` artırın |
| `tmpfs mot cgroup-tak` | tmpfs + Node, `mem_limit`'e sığmıyor | tmpfs ile `mem_limit`'i birlikte artırın |
| `cgroup-minne` | İş için bellek yetmiyor | `mem_limit` artırın veya eşzamanlı işi durdurun |
| `värdens minnesbudget` | app + ops host RAM'ini aşıyor | Host RAM artırın veya limitleri düşürün |
| `värdens lediga minne` | Host o anda dolu | Diğer süreçleri durdurun, sonra tekrar deneyin |
| `minnesläge` | `/tmp` tmpfs ama cgroup takı ve host RAM'i okunamıyor | Container limitini açıkça verin; ölçüm olmadan işi başlatmayın |
| `datautrymme` / `backupmål` | Hedef disk dolu | Yer açın; `KEEP` ile eski yedekleri azaltın |

Ölçüm "bilinmiyor" ise (cgroup `max`, tmpfs değil) satır `VARNING` olur; bu
PASS değildir, ama tek başına işlemi durdurmaz. **İstisna:** `/tmp` tmpfs ise
ve ne cgroup takı ne host RAM'i okunabiliyorsa işlem `FEL` ile durur; o
durumda sınır bilinmez, OOM riski gerçektir. Emin değilseniz işlemi
başlatmayın ve `docs/docker-runtime-test.md` bölüm 10.5'i uygulayın.

## 6. Disk, tmpfs ve RAM yetersizliği

```bash
df -h /srv/studyreward-data /srv/studyreward-backups /tmp
du -sh /srv/studyreward-data/uploads /srv/studyreward-backups
docker stats --no-stream
free -m
```

- Disk %85'i geçtiyse yedek script'i durur. `KEEP` değerini düşürmek eski
  yedekleri siler; **en yenisini asla silmeyin**.
- tmpfs kalıcı değildir; container durunca içeriği gider. Önemli dosya
  `/tmp`'ye yazılmaz.
- RAM baskısında önce backup/restore job'larını durdurun, sonra app'i.

### 6b. WAL- och diskväxt

Databasen kör i WAL-läge. `-wal` och `-shm` är en del av databasen och får
**aldrig** raderas medan appen kör.

```bash
stat -c '%n %s' /srv/studyreward-data/studyreward.db /srv/studyreward-data/studyreward.db-wal
df -P /srv/studyreward-data /srv/studyreward-backups /tmp
```

| Mätning | Varning | Kritisk | Åtgärd |
| --- | --- | --- | --- |
| WAL-storlek | > 64 MiB | > 256 MiB | Kontrollera checkpoint, långa läsare och diskens svarstid |
| Disk (data) | ≥ 80 % | ≥ 90 % | Friköp utrymme; stoppa uppladdningar först |
| Disk (backup) | ≥ 80 % | ≥ 90 % | Minska `KEEP`; radera aldrig den nyaste yedekten |

- `wal_autocheckpoint = 256` sidor (cirka 1 MiB) och
  `journal_size_limit = 16 MiB` är satta i koden. En WAL som växer obegränsat
  betyder att checkpoint inte hinner eller att en läsare håller kvar en
  ögonblicksbild.
- En kontrollerad omstart checkpointar WAL. Gör det bara inom ett
  underhållsfönster och alltid med `docker compose stop app`.
- Vid full disk: stoppa uppladdningar och backupjobb, frigör utrymme, och starta
  sedan om appen. En halvskriven databas återställs från en verifierad yedek –
  aldrig genom att handredigera `-wal`.
- Uppladdningar: 15 MiB per fil, 100 filer och 200 MiB per konto. Mät
  `du -sh /srv/studyreward-data/uploads` före en stor lansering.

## 7. Docker OOM ve ENOSPC

OOM belirtisi: container `Exited (137)`, `docker inspect` içinde
`OOMKilled=true`, logda aniden kesilme.

```bash
docker inspect studyreward-app --format '{{.State.OOMKilled}} {{.State.ExitCode}}'
dmesg | tail -30            # yalnız okuma; kök gerekir
docker stats --no-stream
```

- App OOM olduysa: limit yetersizdir veya bir istek çok büyüktür. Limiti
  körlemesine yükseltmeyin; `docs/capacity-report.md` değerlerine bakın.
- Ops job OOM olduysa: tmpfs + `mem_limit` uyumunu kontrol edin (bölüm 5).
- ENOSPC: `no space left on device`. Önce yer açın, sonra job'u tekrar
  çalıştırın. Yarım `.partial` katalog otomatik temizlenir; elle silmeyin.
- OOM/ENOSPC sonrası **her zaman** yeni bir yedek alıp `--verify` çalıştırın.

## 8. Outbox dead-letter ve kontrollü discard

Salt okuma:

```
GET /api/admin/webhook-outbox
```

Karar: olay gerçekten teslim edilemiyor mu, yoksa endpoint geçici mi kapalı?
Geçiciyse `retry` deneyin (`POST …/:id/retry`). Kalıcıysa (müşteri 400
döndürüyor, abonelik kapanmış) discard gerekir.

Discard (yalnız admin, geri alınamaz):

```
POST /api/admin/webhook-outbox/<id>/discard
{ "reason": "kunden svarar 400; avtalsstatus kontrollerad 2026-06-01" }
```

- Yalnız dead-letter satırı kast edilebilir; bekleyen satır `409`, teslim
  edilmiş satır `409 ALREADY_SENT` döner.
- Kast edilen satır bir daha gönderilmez ve retry edilemez.
- Aynı aboneliğin sonraki olayları artık ilerler.
- Her deneme `webhook_outbox_retries` tablosuna yazılır (kim, ne zaman, neden).
- Payload/parola/token audit'e yazılmaz; `reason` alanına kişisel veri koymayın.
- Toplu discard yoktur. Her satır ayrı değerlendirilir.

### 8b. Saklama (retention) — yalnız onayla

Önce kuru çalıştırma. Hiçbir şey yazmaz:

```bash
docker compose --profile ops run --rm --no-deps backup \
  node scripts/prune-history.mjs --db /var/lib/studyreward/studyreward.db
```

Raporu okuyun. Sonra yalnız yazılı onay varsa:

```bash
docker compose --profile ops run --rm --no-deps backup \
  node scripts/prune-history.mjs --db /var/lib/studyreward/studyreward.db --apply --yes
```

Varsayılan olarak iki tablo **kapalıdır**: teslim edilmiş webhook satırları
(`webhook_outbox`) ve `stripe_events`. İkisi de tekrar gönderim koruması taşır.
Açmak ayrı ve yazılı bir karardır. Alt sınırlar kodda zorlanır: **365** ve
**400** günden kısa değer kabul edilmez ve hiçbir satır silinmez. Bu sınırlar
yasal süre değil, güvenlik sınırıdır. Önerilen pencereler 365 ve 400 gündür:

```bash
docker compose --profile ops run --rm --no-deps backup \
  node scripts/prune-history.mjs --db /var/lib/studyreward/studyreward.db \
  --apply --yes --outbox-days 365 --stripe-events-days 400
```

- Varsayılan: audit 730 gün, kapanmış incident 730 gün. Bunlar operasyonel
  önerilerdir; yasal süre değildir.
- Bekleyen, dead-letter ve discard edilmiş webhook satırları **asla**
  silinmez. Discard audit'i, outbox satırı silinse bile **kalıcıdır**.
- `webhook_outbox.sent_at` silindiğinde `dedupe_key` benzersizliği kalkar;
  aynı geçiş yeniden kuyruğa girip ikinci kez gönderilebilir. Bu yüzden 365
  günden kısa pencere önerilmez.
- `stripe_events` idempotency korumasıdır; Stripe eski bir olayı elle yeniden
  gönderebilir. Silmeden önce bu pencerenin kapandığından emin olun.
- Retention öncesi doğrulanmış yedek alın; sonrasında yeni yedek alın.
- Açık veya incelenmiş incident silinmez; yalnız `resolved` ve eski olanlar.
- Retention sonrası yeni ve doğrulanmış yedek alın.

## 9. Cookie ve oturum sorunları

- Üretimde çerez adı `__Host-sr_session` olmalı: `Secure`, `Path=/`,
  `HttpOnly`, `SameSite=Lax`, `Domain` yok.
- Yerel HTTP'de ad `sr_session` olur; bu normaldir.
- Eski `sr_session` oturumları 2027-06-30'a kadar kabul edilir ve HTTPS'te ilk
  istekte otomatik olarak `__Host-`'a taşınır. Süre `SESSION_LEGACY_COOKIE_UNTIL`
  ile değiştirilebilir; en geç 2028-06-30.
- Kullanıcı "sürekli çıkıyor" diyorsa: saat farkı, `COOKIE_SECURE`, proxy'nin
  `X-Forwarded-Proto` başlığı ve `TRUST_PROXY_HOPS` değerlerine bakın.
- Oturumları topluca sonlandırmak için `sessions` tablosunu **elle silmeyin**;
  parola sıfırlama akışını kullanın.

## 10. Upload izinleri

Önce daima dry-run:

```bash
cd /opt/studyreward
sudo -u '#1000' node scripts/fix-upload-permissions.mjs --data-dir /srv/studyreward-data
```

Çıktı `TORRKÖRNING (ingenting ändrat)` ile biter ve yalnız planı gösterir.
Beklenmeyen sahiplik, grup/başka yazma izni veya normal olmayan dosya türü
varsa komut `FEL` ile durur ve hiçbir şey değiştirmez.

`--apply` yalnız şu durumlarda:

1. Plan gözden geçirildi ve onaylandı,
2. yedek alındı ve doğrulandı,
3. dosya sahibi/root çalıştırıyor.

```bash
# Yalnız yazılı onaydan sonra:
sudo -u '#1000' node scripts/fix-upload-permissions.mjs --data-dir /srv/studyreward-data --apply
```

Komut yalnız mode değiştirir (0600 dosya, 0700 dizin); içerik, isim ve sahiplik
değişmez. Symlink'ler hiç izlenmez.

## 11. Geri alma (rollback)

Kod geri alma:

```bash
git -C /opt/studyreward log --oneline -5
# önceki sürüme dönüş kararı verildiyse:
git -C /opt/studyreward checkout <önceki-commit>
docker compose build && docker compose up -d
```

Veri geri alma: bölüm 4'teki restore, önceki doğrulanmış yedeğe.

Kurallar:

- Veritabanı migrasyonu geri alınmaz; yedekten dönülür.
- **Discard sonrası:** bir kez `discard` yapıldıysa H3.7.02 öncesi bir sürüme
  dönmeyin. O sürüm `DISCARDED` durumunu bilmez; veritabanı trigger'ı olayın
  yeniden gönderilmesini engeller, ama outbox listesi ve sıralama yanlış
  görünebilir. Doğru yol: discard öncesi doğrulanmış yedeğe restore etmek.
- `git reset --hard` kullanılmaz; çalışma ağacı korunur.
- Geri alma sonrası `curl /api/health`, `verify-token-storage` ve yeni yedek.

## 12. Ödeme ve webhook sorunları

- Stripe olayları `stripe_events` ile tekilleştirilir; aynı olay iki kez
  işlenmez. Şüphede `GET /api/admin/stripe-incidents` ile okuyun.
- Tutar/para birimi uyuşmazlığı otomatik düzeltilmez; olay kaydı açılır.
- Kart verisi hiçbir tabloda yoktur; Stripe panelinden bakılır.
- Outbox `last_error` yalnız hata kodudur; müşteri verisi içermez.
- **Gerçek ödeme veya webhook denemesi yapmayın.** Test için sandbox ve
  `docs/integrations-verification.md` kullanılır.
- Manuel "ödendi" işaretleme yalnız kanıt (banka dekontu) varsa och admin
  tarafından yapılır; audit kaydı oluşur. Med `PAYMENTS_ENABLED=0` avvisas
  åtgärden med `503 PAYMENTS_DISABLED`; ingen Premium aktiveras (12b).

## 12b. Betalningsspärr vid lansering (obligatorisk)

Produktionsmiljön ska ha **`PAYMENTS_ENABLED=0` uttryckligen** i
`/etc/studyreward/env`. Sedan H3.7.26 är produktionen fail-closed:

| Värde i produktion | Resultat |
| --- | --- |
| Saknas, tomt eller bara blanksteg | **Av** (ingen varning, avsiktligt) |
| `0`, `off`, `nej` | **Av** |
| `1`, `on`, `ja` **med** `STRIPE_SECRET_KEY` och `STRIPE_WEBHOOK_SECRET` | På |
| `1` **utan** `STRIPE_SECRET_KEY` | Servern **startar inte** (konfigurationsfel) |
| `1` med `STRIPE_SECRET_KEY` men **utan** `STRIPE_WEBHOOK_SECRET` | Servern **startar inte** (konfigurationsfel, H3.8) |
| Okänt värde, t.ex. `kanske` | Servern **startar inte** (konfigurationsfel) |

I `development` och `test` behåller tomt värde det gamla beteendet (på),
eftersom fakturaflödet och testsviten bygger på det. Ett uttryckligt av-värde
stänger av även där. Det är därför **tomt värde aldrig får lämnas i drift** –
avsikten ska synas.

Vad som stängs av när värdet är av:

- `POST /api/subscription/checkout` svarar `503 PAYMENTS_DISABLED` **före**
  planval, orderrad och Stripe-anrop. Ingen order och ingen faktura skapas.
- Stripe-webhooken `POST /api/webhooks/stripe` svarar `503 PAYMENTS_DISABLED`
  före signaturkontrollen; inga betalningshändelser behandlas.
- `POST /api/subscription/confirm` svarar `503 PAYMENTS_DISABLED` före
  Stripe-anropet. En gammal checkout-session kan därför inte aktivera Premium.
- `POST /api/admin/orders/:id/paid` svarar `503 PAYMENTS_DISABLED` efter
  behörighetskontrollen. Admin kan inte registrera en betalning manuellt.
- `invoice` är `null` i prenumerations- och ordersvaren; Premium-knapparna
  visas inte.
- Gratisfunktionerna (quiz, poäng, AI inom gratiskvoten, marketplace) påverkas
  inte. En Premium-period som redan finns i databasen gäller som förut.

**Premiumkoder är inte en betalning.** `POST /api/subscription/redeem` fungerar
även med betalningarna avstängda. Det är en medveten manuell väg för skolor.
Se avsnitt 12e.

Sätt värdet, verifiera och starta om:

```bash
grep -n '^PAYMENTS_ENABLED=' /etc/studyreward/env   # måste visa exakt 0
cd /opt/studyreward && docker compose up -d app
docker compose logs --since=5m app | grep -i 'PAYMENTS_ENABLED' || echo 'ingen varning'
```

Om appen inte startar: läs den första `Ogiltig produktionskonfiguration`-raden.
Rätta värdet till `0` eller sätt en riktig `STRIPE_SECRET_KEY` **och**
`STRIPE_WEBHOOK_SECRET`. Använd aldrig ett okänt värde och slå aldrig på
betalningar "tillfälligt" för att komma förbi felet.

## 12c. Verifiera betalningsspärrarna efter deploy

Kör kontrollerna mot den riktiga domänen. De skapar ingen betalning och ingen
order. Steg 3–6 kräver ett påhittat testkonto och en admininloggning som du äger.

1. **Planlistan:** `GET /api/plans` ska ha `paymentsEnabled: false`.
   `invoice` finns inte i det svaret; det kontrolleras i steg 2.
2. **Prenumerationen:** `GET /api/subscription` med testkontot ska ha
   `paymentsEnabled: false`, `invoice: null` och inga bankgiro-/Swish-uppgifter.
   Samma gäller `GET /api/subscription/orders`.
3. **Checkout:** `POST /api/subscription/checkout` utan inloggning svarar 401.
   Med testkontot svarar den `503 PAYMENTS_DISABLED`. Antalet rader i
   `payment_orders` får inte öka:

   ```bash
docker compose exec app node -e "const {DatabaseSync}=require('node:sqlite');const d=new DatabaseSync('/var/lib/studyreward/studyreward.db');console.log(d.prepare('SELECT COUNT(*) AS n FROM payment_orders').get().n)"
   ```

4. **Confirm:** `POST /api/subscription/confirm` med ett påhittat men giltigt
   format, t.ex. `{"sessionId":"cs_test_lansering"}`, svarar
   `503 PAYMENTS_DISABLED`. Ingen prenumeration skapas. Använd aldrig ett riktigt
   session-id från Stripe.
5. **Webhook:** ett POST till `/api/webhooks/stripe` utan signatur svarar
   `503 PAYMENTS_DISABLED` före signaturkontrollen. Skicka aldrig en riktig
   Stripe-händelse.
6. **Admin mark-paid:** med en admininloggning svarar
   `POST /api/admin/orders/:id/paid` `503 PAYMENTS_DISABLED`. Använd en order som
   redan finns i testmiljön; skapa ingen ny. En vanlig användare ska fortfarande
   få 403, och en anonym anropare 401.
7. **Loggen:** ingen `Ogiltig produktionskonfiguration` och ingen
   `PAYMENTS_ENABLED har ett okänt värde`.
8. **Regression:** `npm run test:payments-off` prövar checkout, webhook, confirm,
   admin mark-paid, gamla sessioner och produktionsdefaulten utan riktiga
   nycklar. `tests/security/release-gates.test.mjs` prövar dessutom att
   gratisfunktionerna fungerar.

Markera aldrig spärren som verifierad utan steg 1–6 mot den riktiga miljön. Ett
grönt enhetstest är inte samma sak som en verifierad deploy.

## 12d. Stänga registreringen tillfälligt (nödläge)

Det finns **ingen** inbyggd miljövariabel som stänger registreringen. Det är
avsiktligt: registrering är en kärnfunktion och ska inte kunna slås av av en
felstavad variabel. Använd i den här ordningen, med skriftligt godkännande:

1. **Kanten (rekommenderas):** en Cloudflare-regel som blockerar eller utmanar
   `POST /api/auth/register`. Se `deploy/cloudflare-rate-limits.example.json`
   och `docs/edge-rate-limiting.md`. Inloggning och befintliga konton påverkas
   inte.
2. **Caddy (tillfällig nödåtgärd):** lägg före `reverse_proxy` i site-blocket:

   ```caddy
   @register path /api/auth/register
   respond @register 503
   ```

   Kör `caddy validate --config /etc/caddy/Caddyfile` och sedan
   `systemctl reload caddy`. Syntaxen är inte prövad i den här miljön (ingen
   `caddy`-binär); verifiera i staging först. Ta bort regeln när nödläget är
   över.
3. **Gör inte** `REQUIRE_EMAIL_VERIFICATION=0`: servern vägrar starta i
   produktion, och overifierade konton skulle öppnas.

Registrera beslutet i incidentloggen: tid, orsak, vem som godkände och när
regeln togs bort. Övervaka 429/503 under tiden så att åtgärden inte slår mot
inloggning.

## 12e. Premiumkoder – manuell åtkomst, inte betalning

Premiumkoder skapas av en administratör och löses in av ett konto. De fungerar
oavsett `PAYMENTS_ENABLED`, eftersom de inte är en betalning.

| Åtgärd | Vem | Skydd i koden |
| --- | --- | --- |
| Skapa koder | Endast `admin`, i föräldraläge | Max 10 per anrop, 30 anrop per 15 min; koden visas **en gång**; skapandet auditloggas |
| Lista koder | Endast `admin` | `GET /api/admin/premium-codes`; 50 per sida (högst 100), filter på plan, användning, spärrstatus och datum. Endast hash-id, plan, anteckning, skapad, inlöst och spärrad – aldrig klartext |
| Lösa in | Inloggat konto | 80 bitars slump, 10 försök per konto/15 min och ett IP-tak; engångskod |
| Spärra oanvänd kod | Endast `admin`, i föräldraläge | `POST /api/admin/premium-codes/:id/revoke`; idempotent; auditloggas |

Regler för distribution:

- Behandla en kod som ett lösenord. Skicka den inte i e-postloggar, chattar
  eller ärenden. Klartexten finns inte i databasen och kan inte visas igen.
- Skriv i kodens anteckning vilken skola/order den hör till, aldrig elevens
  namn eller e-post.
- En inlöst kod kan inte återanvändas. Premium kan därefter bara ändras via
  adminåtgärderna på ordern eller incidenten, som kräver orsak och loggas.
- **Spärra en oanvänd kod:** `POST /api/admin/premium-codes/:id/revoke` med
  `code_id` från listan (12 tecken av hashen). Första svaret har
  `alreadyRevoked: false`; en upprepad begäran svarar 200 med
  `alreadyRevoked: true` och skriver ingen ny rad. En spärrad kod kan inte lösas
  in: redeem svarar `400 CODE_REVOKED` och ingen period skapas.
- **En inlöst kod påverkas inte av spärren.** Perioden ligger kvar med samma
  status och utgångsdatum. Spärren stänger bara framtida inlösen; den raderar
  aldrig Premium automatiskt. Ska en redan inlöst kod dras tillbaka krävs en
  separat adminåtgärd på ordern eller incidenten, med orsak.
- **Listan i adminvyn:** de 50 senaste koderna visas först. Sidfoten går till
  nästa sida, och filtren plan, användning (oanvänd/använd), status
  (aktiv/spärrad) och skapad mellan två datum kan kombineras. Ett filterbyte går
  alltid tillbaka till sida 1. Sorteringen är `created_at` fallande med
  `code_hash` som andra nyckel, så två koder från samma millisekund får en fast
  ordning. API:t tar `page` och `limit` (standard 50, högst 100); ett trasigt
  värde ger standardvärdet och ett okänt filtervärde avvisas med `400`.
- **Spärra i adminvyn:** knappen **Spärra** finns bara på aktiva koder. Den
  öppnar en bekräftelse som säger att åtgärden inte kan ångras och att en redan
  inlöst kod behåller sin Premiumperiod. Först efter ett lyckat svar laddas
  listan om och statusen blir **Spärrad**. Ett fel visas som ett fel – aldrig som
  en lyckad spärr. Frontend-knappen är bara en hjälp; servern kräver alltid
  adminroll, föräldraläge och CSRF-header.
- **Audit:** tabellen `premium_code_admin_actions` är append-only. Varje
  skapande (aktör, plan, antal, tid) och varje spärr (aktör, `code_id`, plan,
  tid, resultat) får en rad. Klartextkoden skrivs aldrig dit.

### Vid läckt kod

1. Hämta `code_id` i adminlistan (matcha på plan, tid och anteckning). Använd
   datumfiltret eller sidnumreringen för en äldre kod; annars hämtas prefixet ur
   `premium_codes` (endast `substr(code_hash, 1, 12)`, aldrig klartext).
2. Spärra direkt med revoke-endpointen. Kontrollera att svaret har
   `alreadyRevoked: false`.
3. Läs `used_at` i listan. Är koden redan inlöst har spärren ingen effekt på
   den perioden – kontrollera om inlösen var legitim. Vid missbruk: dra in
   Premium via order-/incidentåtgärden med orsak, så att det loggas.
4. Läs `premium_code_admin_actions` för att se vem som skapade batchen och när.
   Jämför med `created_at` och `note` för att hitta andra koder i samma batch.
5. Spärra alla oanvända koder i batchen. Skicka aldrig ut en ny kopia av samma
   kod; skapa en ny batch i stället.
6. Skriv i incidentloggen: tid, `code_id`, antal spärrade koder, om någon kod
   hann lösas in och vilken åtgärd som godkändes.

## 13. Olay kaydı şablonu

```
Tarih (UTC):
Operatör:
İşlem: (yedek / restore / discard / apply / rollback)
Neden:
Önceki durum: (hash, sağlık, log satırı)
Komut ve çıktı: (dosya yolu)
Sonraki durum:
Onaylayan:
```

## 14. İlgili belgeler

- `docs/hosting-setup.md` — den exakta körordningen för steg 1–9 i 0c.
- `docs/docker-runtime-test.md` — Docker yayın testleri (bölüm 10).
- `docs/capacity-report.md` — 2 vCPU-mätning, 4 vCPU BLOCKED.
- `docs/restore-runbook.md` — restore ayrıntıları.
- `docs/backup-restore-drill.md` — tatbikat.
- `docs/monitoring.md` — alarmlar.
- `docs/integrations-verification.md` — Stripe/Resend/Svix sözleşmesi.
- `docs/security-review-h3704.md` — tidigare oberoende granskning.
- `docs/security-review-h3727.md` — oberoende granskning av H3.7.26-koden; 0 P0, 0 P1, 2 P2, 3 P3.
- `docs/security-review-h3717.md` — senaste oberoende granskningen före H3.7.26.
- `docs/security-review-h3714.md` — tidigare oberoende granskning.
- `scripts/prune-history.mjs` — retention (önce kuru çalıştırma).
