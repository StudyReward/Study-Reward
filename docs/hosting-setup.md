# Hosting-setup – Hetzner CX33 från noll till verifierad drift

Körordning för den som sätter upp StudyReward på en egen server. Allt här är
förberett och granskat lokalt; **ingenting är kört mot en riktig server**, och
varje steg som kräver konto, domän eller betalning är markerat.

### Status i arbetsmiljön (H3.6.95)

| Steg | Status | Bevis |
|---|---|---|
| `deploy/host-setup.sh` | PASS (statisk + isolerad körning av de nya delarna) | `bash -n` OK; övervakningsskriptet kört med fejkad `df`/`journalctl`; Caddy-nyckelparsern prövad mot quoted och oquoted `Environment=` |
| Docker-APT-nyckelns fingeravtryck | PASS (verifierat mot tre källor) | `9DC858229FC7DD38854AE2D88D81803C0EBFCD88`; jämförs före installation, se §2 och `docs/security-review-h3695.md` §5 |
| Basimagens digest | PASS (hämtad från registret, lokal hash jämförd med `Docker-Content-Digest`) | `sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f`, se §4 |
| `deploy/Caddyfile` | NOT VERIFIED | Caddy-binären finns inte i arbetsmiljön. Syntaxen är läst mot dokumentationen för Caddy 2.6.2 (Debian 12) |
| `deploy/studyreward-backup.{service,timer}` | NOT VERIFIED | `systemd-analyze` och systemd finns inte; enheterna är lästa, inte laddade |
| `docker build`, `docker compose config`, healthcheck | NOT VERIFIED | Docker finns inte i arbetsmiljön |
| Debian 12-paket, Docker-repo, ufw, Caddy | BLOCKED | Kräver root på en riktig server. Skriptet vägrar köra utan Debian 12 och root |
| DNS, TLS/ACME, Hetzner Cloud Firewall | BLOCKED | Kräver konto, domän och server utanför arbetsmiljön |

Caddy-konfigurationen har två H3.6.93-ändringar som måste bekräftas med
`caddy validate` på servern: ett `servers`-block med `read_header 10s` /
`read_body 300s`, och `transport http { keepalive 30s }` på upstream. Den
senare är kortare än appens 65 s keep-alive (`HTTP_KEEPALIVE_TIMEOUT_MS`), så
Caddy stänger en ledig backend-anslutning innan appen gör det. Utan det kan
Caddy återanvända en anslutning som appen redan stängt och svara 502 på en POST
som inte får göras om.

| Fil | Roll |
|---|---|
| `Dockerfile`, `.dockerignore` | produktionsimage (icke-root, ingen hemlighet i imagen) |
| `docker-compose.yml` | app + engångsjobb för backup, volymer, ulimits, loggrotation |
| `deploy/Caddyfile` | HTTPS, säkerhetsrubriker, åtkomstlogg, proxy till 127.0.0.1:8080 |
| `deploy/host-setup.sh` | paket, Docker-repo, brandvägg, kataloger (torrkörning som standard) |
| `deploy/backup.sh` + `studyreward-backup.{service,timer}` | daglig backup med verifiering, lås och larm |
| `deploy/offsite-backup.sh` | krypterad offsite-kopia med innehållsverifiering |
| `deploy/env.production.example` | mall för `/etc/studyreward/env` (inga aktiva platshållare) |

## 0. Förutsättningar (kräver dig) – BLOCKED utan konto och domän

- Hetzner-konto med betalning, en CX33 (4 vCPU / 8 GB / 80 GB), Debian 12, IPv4.
- En domän du kontrollerar, t.ex. `app.dindomän.se` → serverns IP.
- Din publika SSH-nyckel uppladdad i Hetzner-konsolen **innan** första start.
- Ett beslut om AI: Groq/OpenAI-nyckel eller AI avstängt (appen kör vidare utan).
- En mottagare för offsite: en publik age-nyckel (privat nyckel offline) eller
  en GPG-nyckel, samt ett mål (SSH-maskin, S3/B2 via rclone, eller monterad disk).

### DNS (görs hos din registrar, före första start)

| Typ | Namn | Värde | TTL |
|---|---|---|---|
| A | `app` | serverns IPv4 | 300 |
| AAAA | `app` | serverns IPv6 (om den används) | 300 |

- Använd **samma** namn i `APP_ORIGIN` och i `APP_DOMAIN`. Ett `www` eller en
  annan domän kräver en egen post och ett eget `APP_ORIGINS`-värde.
- Sätt posten till "DNS only" (grå moln) första gången. Ligger domänen bakom en
  proxande CDN (t.ex. Cloudflare orange cloud) misslyckas HTTP-01-utmaningen
  och Caddy får inget certifikat. Vill du ha proxan på måste ACME använda
  DNS-01, vilket kräver ett DNS-plugin som inte finns i Debian-paketet.
- Kontrollera utifrån innan du startar: `dig +short app.dindomän.se` ska ge
  serverns IP, och `curl -sI http://app.dindomän.se` ska nå servern.

### Brandvägg på två ställen

`ufw` i `host-setup.sh` räcker **inte** om Hetzner Cloud Firewall också är
aktiverad – den ligger framför servern. Öppna då samma portar där:

| Port | Protokoll | Källa | Varför |
|---|---|---|---|
| SSH_PORT (22) | TCP | din IP om möjligt | administration |
| 80 | TCP | alla | ACME HTTP-01 och HTTP→HTTPS |
| 443 | TCP | alla | HTTPS |
| 443 | UDP | alla | HTTP/3 (valfritt; stäng av om du inte vill ha det) |

8080 öppnas aldrig, varken i `ufw` eller i Hetzner-firewallen.

## 1. Förbered servern

```bash
# som root, i /opt/studyreward (git clone eller uppladdad katalog)
./deploy/host-setup.sh                 # torrkörning: visar varje ändring
SSH_PORT=22 ./deploy/host-setup.sh --yes
```

Skriptet:

1. installerar grundpaket (caddy, ufw, age, unattended-upgrades); `rsync`
   installeras inte – offsite-kopieringen använder stdin och `ssh`/`cat`;
2. lägger upp Dockers **officiella** APT-repo med `signed-by`-nyckel och
   installerar `docker-ce`, `containerd.io` och `docker-compose-plugin`.
   Nyckeln måste ha det pinnade fingeravtrycket
   `9DC858229FC7DD38854AE2D88D81803C0EBFCD88` (hela värdet, inte ett kort
   key-ID); en annan, återkallad eller utgången nyckel stoppar installationen.
   `docker compose version` och `docker info` verifieras innan skriptet
   fortsätter – ett halvt Docker-installation kan inte se ut som en lyckad
   körning. (Debian 12 har inte `docker-compose-plugin` i sitt eget arkiv.)
3. sätter `fs.file-max=200000`;
4. brandvägg: `deny incoming`, `limit $SSH_PORT/tcp`, `allow 80`, `allow 443`
   (tcp+udp för HTTP/3). 8080 öppnas aldrig. Innan ufw aktiveras jämförs
   `SSH_PORT` med `sshd -T`; en annan port avbryter körningen;
5. skapar `/srv/studyreward-data` och `/srv/studyreward-backups` som uid 1000
   med 0700, `/etc/studyreward` (0700) och `/etc/studyreward/ssh` (0700);
   varnar om data och backuper ligger på samma filsystem;
6. kopierar env-mallen till `/etc/studyreward/env` (0600) om den inte finns;
7. SSH-härdning **endast** med `--harden-ssh`, och bara om en giltig
   `authorized_keys` hittas. Utan flaggan rörs sshd inte alls;
8. sätter `Unattended-Upgrade::Automatic-Reboot "false"` och en daglig
   påminnelse i journalen när `/var/run/reboot-required` finns;
9. sätter tak på journald (`SystemMaxUse=500M`);
10. verifierar Docker, kör `docker compose config --quiet` (utan att skriva ut
    hemligheter) och aktiverar caddy **först när** `/etc/caddy/Caddyfile` är
    StudyRewards fil, `APP_DOMAIN`/`ACME_EMAIL` finns i systemd-overriden och
    `caddy validate` godkänt den. Debian-paketets standard-Caddyfile godtas
    aldrig som "vår" (den saknar `reverse_proxy 127.0.0.1:8080`);
11. installerar `/usr/local/bin/studyreward-healthcheck` (0700) och
    `/etc/cron.d/studyreward-monitor` (timvis, minut 23): disk 80/90 %,
    backup/offsite 26 h och certifikat 21/7 dagar, allt till journalen.

Skriptet kräver **Debian 12 och root**. På en annan distribution avbryter det
med en förklaring (`STUDYREWARD_ALLOW_UNSUPPORTED_OS=1` överstyr medvetet).
`DATA_DIR`/`BACKUP_DIR` måste vara absoluta sökvägar utan mellanslag, eftersom
de skrivs in i övervakningsskriptet. De får inte vara `/`, `/etc`, `/var` eller
ligga inuti en systemkatalog. `realpath` följer symlänkar innan sökvägen
godkänns, eftersom `install -d` sätter ägare och behörighet även på en katalog
som redan finns – ett slarvfel skulle annars kunna chown:a systemet till uid
1000.

Efter att Caddyfilen och overriden är på plats (§3): kör om skriptet med
`--yes` så att Caddy valideras och startas. Det är idempotent och rör inte
env-filen, datan eller backuperna.

### SSH: undvik att låsa ut dig (M-07)

- `SSH_PORT` verifieras mot `sshd -T` innan brandväggen aktiveras. Stämmer den
  inte avbryter skriptet, eftersom nya sessioner annars stängs ute.
  `STUDYREWARD_ALLOW_PORT_MISMATCH=1` är en medveten överstyrning.
- Håll en **andra** session öppen och Hetzner-konsolen redo innan du kör
  `--harden-ssh`.
- **Konsol-katastrofläge:** Hetzner Cloud → servern → *Console* (VNC). Logga in
  med root-lösenordet om nyckelinloggning skulle misslyckas. Därifrån:
  ```bash
  rm -f /etc/ssh/sshd_config.d/99-studyreward.conf
  sshd -t && systemctl reload ssh
  ufw allow 22/tcp        # eller din SSH_PORT
  ```
  Konsolen kräver att du har satt ett root-lösenord i förväg
  (`passwd root`) – gör det omgående efter första start, innan SSH-härdningen.

## 2. Fyll i miljöfilen

```bash
$EDITOR /etc/studyreward/env     # root:root 0600, aldrig i git
```

**Mallen har inga aktiva platshållare.** En orörd kopia startar inte: servern
namnger den variabel som saknas. Minsta innehåll:

```
NODE_ENV=production
APP_ORIGIN=https://app.dindomän.se
COOKIE_SECURE=1
REQUIRE_EMAIL_VERIFICATION=1
RATE_LIMIT_STORE=sqlite
TRUST_PROXY=1
TRUST_PROXY_HOPS=1
DATA_DIR=/var/lib/studyreward
RESEND_API_KEY=re_...                    # riktig nyckel
MAIL_FROM=StudyReward <no-reply@dindomän.se>
```

Servern avvisar dessutom varje hemlighet som börjar med `replace_me` eller
innehåller `placeholder_replace_me`, samt `APP_ORIGIN` på `app.example.com`.

Valfritt men vanligt: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`SVIX_API_KEY`, `AI_PROVIDER` + nyckel. Utan Stripe-nycklar startar appen men
betalningar är avstängda; utan AI-nyckel svarar `/api/chat` 503
`AI_NOT_CONFIGURED` (fail-closed).

Kontrollera behörigheten: `stat -c '%U %G %a' /etc/studyreward/env` →
`root root 600`.

## 3. Caddy

```bash
install -m 644 deploy/Caddyfile /etc/caddy/Caddyfile
install -d -o caddy -g adm -m 750 /var/log/caddy
mkdir -p /etc/systemd/system/caddy.service.d
cat >/etc/systemd/system/caddy.service.d/override.conf <<'EOF'
[Service]
Environment=APP_DOMAIN=app.dindomän.se
Environment=ACME_EMAIL=drift@dindomän.se
EOF
systemctl daemon-reload
caddy validate --config /etc/caddy/Caddyfile     # måste säga "Valid configuration"
systemctl restart caddy && systemctl status caddy --no-pager
```

Båda variablerna är obligatoriska. `admin off` stänger admin-API:t. Appen nås
bara via `127.0.0.1:8080`; port 8080 publiceras aldrig och brandväggen öppnar
den inte.

HSTS skickas av Caddy med `defer`, alltså **efter** att appens rubriker
kopierats, så svaret innehåller exakt ett `Strict-Transport-Security`-fält.
(Utan defer fick klienten två fält, och webbläsaren ignorerar då HSTS helt.)
Det finns bara ett HSTS-värde i svaret: Caddys `max-age=31536000;
includeSubDomains` ersätter appens `max-age=15552000`. Lägg inte till en tredje
rubrik i något annat lager.

Kontrollera efter start (alla måste ge väntat svar):

```bash
caddy validate --config /etc/caddy/Caddyfile          # "Valid configuration"
caddy fmt --diff /etc/caddy/Caddyfile                 # tom utdata = redan formaterad
curl -sI https://app.dindomän.se | grep -ci strict-transport-security   # 1
curl -sI https://app.dindomän.se | grep -i '^server:'                  # ingen rad
curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\n' http://app.dindomän.se   # 308 -> https
curl -s http://127.0.0.1:2019/config/ >/dev/null; echo "admin=$?"      # 7 = stängt (admin off)
ss -ltnp | grep -E ':(80|443|8080)\b'                # caddy på 80/443, appen bara 127.0.0.1:8080
```

Certifikat och förnyelse:

- Caddy begär certifikatet vid första start och förnyar automatiskt när en
  tredjedel av livstiden återstår (Let's Encrypt: ~30 dagar kvar). Ingen cron
  behövs. Förnyelsen kräver att port 80 och 443 är nåbara utifrån.
- Övervakningen (`studyreward-healthcheck`) larmar i journalen vid < 21 dagar
  (varning) och < 7 dagar (kritisk). Kontrollera manuellt med:
  ```bash
  echo | openssl s_client -connect app.dindomän.se:443 -servername app.dindomän.se \
    2>/dev/null | openssl x509 -noout -subject -dates
  ```
- `admin off` stänger admin-API:t på `localhost:2019`. Ändringar görs därför
  med fil + `systemctl reload caddy` (eller `restart`), aldrig via `caddy
  reload` mot en körande instans.
- Begärans storlek begränsas av appen (25 MiB JSON, 15 MiB per fil). Caddy 2.6
  i Debian 12 har ingen `request_body`-gräns; `read_body 300s` i Caddyfile ger
  bara en tidsgräns, inte en storleksgräns.
- Åtkomstloggen loggar URL:en. Verifierings- och återställningstoken ligger i
  URL-fragmentet (`#/...`), som aldrig skickas till servern, så de hamnar inte i
  loggen. `Cookie`, `Set-Cookie` och `Authorization` maskeras av Caddy som
  standard (`REDACTED`).

## 4. Bygg och starta

```bash
cd /opt/studyreward
docker compose config --quiet      # validerar filen utan att skriva ut hemligheter
docker compose build
docker compose up -d
docker compose ps                  # app ska bli "healthy" inom ~30 s
docker compose logs -f app
```

Containern kör som uid 1000, har `read_only` filsystem, `cap_drop: ALL`,
`no-new-privileges`, `nofile 8192`, `stop_grace_period: 30s` och json-loggar
begränsade till 5 × 10 MiB.

Vill du lägga backuperna på en egen disk (rekommenderat, M-06):

```bash
# montera disken på /srv/studyreward-backups (fstab), sedan:
install -m 600 -o root -g root /dev/null /etc/studyreward/compose.env
cat >/etc/studyreward/compose.env <<'EOF'
STUDYREWARD_DATA_DIR=/srv/studyreward-data
STUDYREWARD_BACKUP_DIR=/srv/studyreward-backups
EOF
cd /opt/studyreward
docker compose --env-file /etc/studyreward/compose.env up -d
```

**Viktigt:** `compose.env` läses inte automatiskt av Compose. Varje
`docker compose`-kommando som skapar eller återskapar containrar måste använda
samma `--env-file`, annars pekar volymen plötsligt på standardkatalogen och
appen startar mot en tom databas. `deploy/backup.sh` sätter därför
`STUDYREWARD_DATA_DIR`/`STUDYREWARD_BACKUP_DIR` från `DATA_DIR`/`BACKUP_DIR`
innan docker anropas, och avbryter om skalet har ett annat värde – annars skulle
backupjobbet verifiera en annan katalog än den det räknar i. Kontrollera alltid
med:

```bash
docker compose --env-file /etc/studyreward/compose.env config | grep -A2 'source:'
```

### Reproducerbart bygge (L-05, H3.6.95)

Basimagen är **pinnad till en digest** i `Dockerfile`:

```
node:24-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f
```

Digesten är index-digesten (multi-arch) som Docker Hub svarade med för tagen
`24-bookworm-slim`. Den innehåller `linux/amd64`, `linux/arm64/v8` och
`linux/ppc64le`. Digesten kontrollerades genom att SHA-256 av manifestlistans
exakta bytes jämfördes med svarets `Docker-Content-Digest`.

Uppdatera aldrig med ett gissat värde. Hämta den nya digesten från registret,
kontrollera att den hör till tagen, och ändra `ARG NODE_BASE` medvetet:

```bash
TOKEN=$(curl -s "https://auth.docker.io/token?service=registry.docker.io&scope=repository:library/node:pull" | jq -r .token)
curl -sI -H "Authorization: Bearer $TOKEN" \
  -H 'Accept: application/vnd.oci.image.index.v1+json' \
  https://registry-1.docker.io/v2/library/node/manifests/24-bookworm-slim \
  | grep -i docker-content-digest
# jämför med raden i Dockerfile; byt först när de stämmer
docker build --build-arg NODE_BASE=node:24-bookworm-slim@sha256:<ny digest> .
```

Tag och digest ska alltid dokumenteras tillsammans i commit-meddelandet, så att
det går att se vilken image ett bygge använde.

## 5. Verifiera innan något annat

```bash
curl -fsS https://app.dindomän.se/api/health            # {"ok":true,...}
curl -s -o /dev/null -w '%{http_code}\n' http://<server-ip>:8080/   # 000 = rätt
ss -ltnp | grep 8080                                    # 127.0.0.1:8080, inte 0.0.0.0
docker compose exec app id                              # uid=1000(node)
stat -c '%u %g %a' /srv/studyreward-data                # 1000 1000 700
curl -sI https://app.dindomän.se | grep -ci strict-transport   # exakt 1
docker stop studyreward-app; echo "exit=$?"              # 0 inom 30 s, WAL checkpointad
docker start studyreward-app
```

Logga in i webbläsaren och kontrollera att cookien har `Secure` och `HttpOnly`.
Testa att `http://app.dindomän.se` redirectar till https.

## 6. Backup, offsite och larm

```bash
# 1. Konfigurera offsite först – annars avbryter backup.sh (fail-closed).
install -m 600 -o root -g root /dev/null /etc/studyreward/backup.env
$EDITOR /etc/studyreward/backup.env
```

```bash
# /etc/studyreward/backup.env  (0600) – läses av BÅDE manuell och schemalagd körning
COMPOSE_DIR=/opt/studyreward
DATA_DIR=/srv/studyreward-data
BACKUP_DIR=/srv/studyreward-backups
KEEP=7
DISK_MAX_PERCENT=85                      # avbryt innan något skrivs
DISK_WARN_PERCENT=80                     # varning efter körningen
DISK_ALERT_PERCENT=90                    # larm efter körningen
DISK_CRITICAL_PERCENT=95                 # äldre tröskel, fungerar fortfarande
BACKUP_STALE_HOURS=26                    # varna när nyaste backupen är äldre
DRILL_MARKER=/var/lib/studyreward-offsite/restore-drill.last
DRILL_WARN_DAYS=90                       # påminnelse om återställningsövning
DRILL_ALERT_DAYS=180                     # larm om ingen övning på 180 dagar
OFFSITE_ENABLED=1
OFFSITE_ENCRYPTION=age
AGE_RECIPIENT=age1...                       # publik nyckel; privat nyckel offline
OFFSITE_TRANSPORT=ssh
OFFSITE_SSH_HOST=backup@backup.example.net
OFFSITE_SSH_DIR=/srv/offsite/studyreward
OFFSITE_SSH_KEY_FILE=/etc/studyreward/ssh/id_ed25519
OFFSITE_SSH_KNOWN_HOSTS=/etc/studyreward/ssh/known_hosts
OFFSITE_STALE_HOURS=26                  # varna när nyaste offsite-kopia är äldre
ALERT_WEBHOOK_URL=https://...               # valfritt; får bara feltext, aldrig data
```

`ALERT_WEBHOOK_URL` måste vara `https://`. Adressen loggas aldrig, och JSON:en
byggs av `deploy/lib/alert-json.sh` (citattecken, snedstreck, radbrytning, tab,
kontrolltecken och UTF-8 kodas korrekt). En ogiltig adress eller ett misslyckat
anrop ger en varning i journalen – det gör aldrig en misslyckad backup till en
lyckad.

`OFFSITE_SSH_DIR` och `OFFSITE_LOCAL_DIR` måste vara **absoluta** sökvägar utan
`..` eller radbrytning, och `OFFSITE_SSH_HOST` får bara innehålla `user@host`
(inga flaggor). `OFFSITE_LOCAL_DIR` är en katalog på den här maskinen och
avvisas om den är `/`, en systemkatalog (`/etc`, `/usr`, `/var`, `/proc` …),
innehåller `..` eller går genom en symlink – `install -d -m 700` skulle annars
kunna sätta 0700 på en systemkatalog. Sätt `OFFSITE_LOCAL_ROOT` om du vill låsa
målet till en enda rot. Skriptet bygger aldrig in dem i ett fjärrkommando: katalog,
filnamn och storlek skickas som rader på stdin till ett fast kommandoblock, så
ett värde med `'`, `"`, `$`, backtick eller `;` skapas som en literal katalog i
stället för att tolkas som kod. En avbruten överföring lämnar aldrig en fil med
det färdiga namnet – innehållet skrivs till `.<namn>.part` och byts in först när
storleken stämmer. `rsync` krävs inte och installeras inte.

`offsite-backup.sh` kontrollerar källan innan något packas: katalogen får inte
vara en symlink, ingen del av sökvägen får gå genom en symlink, trädet får bara
innehålla vanliga filer och kataloger (ingen symlink, FIFO, socket eller
enhet), och varje rad i `SHA256SUMS` måste peka på en vanlig fil direkt i
katalogen. `backup.sh` skickar `OFFSITE_BACKUP_ROOT=$BACKUP_DIR`, så en källa
utanför backupkatalogen avvisas. Efter packningen kontrolleras `SHA256SUMS`
igen och tarbollens innehåll jämförs med manifestet – ändras en fil under
körningen skrivs inget `OK` och ingenting skickas.

Nycklar och pinnade host-nycklar (M-05 – ingen `accept-new`):

```bash
install -m 700 -d /etc/studyreward/ssh
install -m 600 -o root -g root ~/.ssh/id_ed25519 /etc/studyreward/ssh/id_ed25519
ssh-keygen -lf /etc/studyreward/ssh/id_ed25519
# jämför fingerprintet med det som backup-värden publicerat, och lägg in DET:
ssh-keyscan -t ed25519 backup.example.net > /tmp/kh
ssh-keygen -lf /tmp/kh                      # kontrollera mot värden
install -m 600 -o root -g root /tmp/kh /etc/studyreward/ssh/known_hosts
rm -f /tmp/kh
```

GPG-vägen (`OFFSITE_ENCRYPTION=gpg`) och rclone: den publika nyckeln måste
importeras i **tjänstens** GNUPGHOME, eftersom `$HOME` aldrig används
(`ProtectHome=true`):

```bash
install -d -m 700 -o root -g root /var/lib/studyreward-offsite/gnupg
gpg --homedir /var/lib/studyreward-offsite/gnupg --import publik-nyckel.asc
gpg --homedir /var/lib/studyreward-offsite/gnupg --list-keys
rm -f publik-nyckel.asc

# rclone (om OFFSITE_TRANSPORT=rclone): konfigurationen läses härifrån
install -m 600 -o root -g root rclone.conf /etc/studyreward/rclone.conf
```

`backup.sh`:

- tar ett `flock`-lås (`$BACKUP_DIR/.studyreward-backup.lock` som standard) –
  två körningar kan aldrig ske samtidigt; en överlappande körning avslutar med
  kod 75. `LOCK_FILE` måste vara en absolut sökväg till en fil som heter
  `.<namn>.lock` **direkt i `BACKUP_DIR`**. En befintlig symlink eller en fil
  med fler än en hårdlänk avvisas, filen skapas exklusivt, öppnas utan
  trunkering och får 0600. Ett värde som `/etc/...` avbryter innan något öppnas;
- kräver `KEEP` som heltal ≥ 1. `0`, negativt eller skräp avbryter **innan**
  något raderas, och den nyaste backupen raderas aldrig;
- kontrollerar diskutrymmet före (`DISK_MAX_PERCENT`, avbryter) och efter
  (`DISK_WARN_PERCENT` varning, `DISK_ALERT_PERCENT` larm);
- varnar när den nyaste backupen är äldre än `BACKUP_STALE_HOURS` och när
  återställningsövningen är äldre än `DRILL_WARN_DAYS` / `DRILL_ALERT_DAYS`;
- skriver `OK` först när backupen skapats, `SHA256SUMS` verifierats på värden,
  appens `--verify` passerat och offsite-kopian innehållsverifierats;
- skriver `DELVIS` och avslutar med kod 3 om du medvetet satt
  `OFFSITE_ALLOW_LOCAL_ONLY=1`. Utan det undantaget är offsite obligatorisk.

```bash
# manuell provkörning – nu med exakt samma inställningar som timern
/opt/studyreward/deploy/backup.sh; echo "exit=$?"

install -m 644 deploy/studyreward-backup.service /etc/systemd/system/
install -m 644 deploy/studyreward-backup.timer   /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now studyreward-backup.timer
systemctl list-timers studyreward-backup.timer
journalctl -u studyreward-backup.service -n 50 --no-pager
```

Det finns **ingen separat offsite-timer**. Offsite-kopian körs i slutet av
`backup.sh` (`OFFSITE_ENABLED=1`) och är klar först när innehållet verifierats
mot källan. Samma timer styr därför båda, och en utebliven offsite-rad syns i
samma journal (övervakningen larmar efter 26 h). Retention (`KEEP`) körs först
efter att den nya kopian verifierats.

Tjänsten kör med `ProtectHome=true`; därför ligger alla nycklar under
`/etc/studyreward` (skrivskyddat för tjänsten) och GNUPGHOME i
`/var/lib/studyreward-offsite/gnupg`. Den väntar på `network-online.target`.

## 7. Återställning

**I drift körs återställningen i backup-containern**, som uid 1000. Då blir
ägaren rätt och containern kan öppna databasen efteråt.

```bash
cd /opt/studyreward
docker compose stop app

# 1. Verifiera backupen (read-only). Backupjobbet ser /backup.
docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify /backup/clean-<tidsstämpel>

# 2. Återställ. Skriptet vägrar om appen kör, och vägrar som root.
# Tjänsten restore har datakatalogen skrivbar; backupjobbet har den read-only.
docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs /backup/clean-<tidsstämpel> \
  --data-dir /var/lib/studyreward --yes

docker compose start app
curl -fsS https://app.dindomän.se/api/health
```

`restore.mjs` kontrollerar att databasen inte är öppen (via `/proc`), tar en
`pre-restore`-backup, verifierar den och rullar tillbaka vid fel. Körs den som
root avbryter den med en förklaring – en root-körning lämnar filer som
containern inte kan läsa (`SQLITE_CANTOPEN`). Behöver du ändå köra som root
går det med `--allow-root`, som sätter ägaren till 1000:1000 efter bytet.

Ägarbytet är begränsat till den verifierade datakatalogen
(`studyreward.db`, `uploads/`, `backups/` och `.restore-*`). `--data-dir` som
pekar på `/`, `/etc`, `/var`, `/usr`, hemkataloger eller en länk dit avvisas
innan något skrivs, och `STUDYREWARD_DATA_UID`/`_GID` måste vara heltal i
intervallet 1–4294967294 (0/root avvisas). Ett misslyckat `chown` avbryter och
rullar tillbaka – det rapporteras aldrig som lyckat. Kör helst ändå i
backup-containern (uid 1000) som ovan: kom ihåg att port- och
filhandtagskontrollerna inifrån en container bara ser containerns egen
namnrymd, så `docker compose stop app` är obligatoriskt före återställningen.

Öva alltid i en isolerad katalog först – se `docs/backup-restore-drill.md` och
`docs/restore-runbook.md`.

## 8. Uppdatering och rollback

```bash
git fetch && git checkout <ny commit>
docker compose config --quiet
docker compose build && docker compose up -d
curl -fsS https://app.dindomän.se/api/health
# rollback: git checkout <förra commit> && docker compose build && docker compose up -d
```

Caddy försöker igen i upp till 3 s medan containern byts ut, så ett kort
omstartfönster ger inte 502. Datamigreringar körs av appen vid start och är
additiva; en äldre image mot en nyare databas är inte garanterad. Se
`docs/rollback-runbook.md` innan du backar över en migrering.

## 9. Löpande drift

```bash
# omstart behövs?
cat /var/run/reboot-required 2>/dev/null
journalctl -t studyreward-reboot -n 5 --no-pager

# disk och loggar
df -h /srv/studyreward-data /srv/studyreward-backups
du -sh /srv/studyreward-backups
journalctl --disk-usage
docker system df
```

Automatisk omstart är avstängd. Säkerhetsuppdateringar installeras automatiskt,
men en kärnuppdatering aktiveras först vid en planerad omstart:

```bash
# planerad omstart (kontrollera först att ingen backup pågår)
systemctl list-jobs | grep -i backup
systemctl stop studyreward-app
apt-get update && apt-get upgrade -y
reboot
```

## 10. Felsökning

| Symptom | Trolig orsak |
|---|---|
| `apt-get` fel på `docker-compose-plugin` | Docker-repot lades inte upp (steg 2 i host-setup); Debian har inte paketet |
| app startar inte, `Ogiltig produktionskonfiguration` | env-filen ofullständig eller kvar på platshållare – meddelandet namnger variabeln |
| `SQLITE_CANTOPEN` | `/srv/studyreward-data` ägs inte av uid 1000, eller 0700 – eller så återställdes datan som root |
| `SQLITE_CANTOPEN` efter restore | restore kördes som root; kör om i containern (steg 7) |
| Caddy får inget certifikat | DNS pekar fel, 80/443 stängda i Hetzner-firewallen, eller `ACME_EMAIL` tom |
| 502 från Caddy | appen är inte healthy: `docker compose logs app` |
| rate-limit slår fel person | `TRUST_PROXY_HOPS` stämmer inte med antal proxar (Caddy = 1) |
| backup säger `FEL` | läs journalen; `OK` skrivs aldrig vid fel |
| backup säger `DELVIS` (exit 3) | `OFFSITE_ALLOW_LOCAL_ONLY=1` – medvetet utan offsite |
| backup exit 75 | en annan körning har låset; vänta eller kontrollera `ps` |
| offsite `FEL: ... 600` | nyckelfilen har för vida rättigheter; `chmod 600` |
| offsite `Host key verification failed` | `known_hosts` saknar värden eller nyckeln har ändrats – verifiera manuellt, lita inte på `accept-new` |
| offsite `gpg: ... No secret key` / ingen mottagare | publika nyckeln är inte importerad i `/var/lib/studyreward-offsite/gnupg` (se §6) |
| `apt-get` konflikt på `docker-ce` | `docker.io` är redan installerat; kör `apt-get remove -y docker.io docker-compose` och sedan `./deploy/host-setup.sh --yes` igen |

## 11. Komplett körning i ordning (en lista)

Kör stegen i den här ordningen på en ny CX33. Varje steg har en kontroll som
måste ge väntat svar innan nästa steg. Ingenting här är kört i arbetsmiljön.

```bash
# 0. FÖRUTSÄTTNING (BLOCKED utan konto): Hetzner CX33 Debian 12, DNS A-post
#    app.dindomän.se -> serverns IP, SSH-nyckel uppladdad i konsolen.
dig +short app.dindomän.se                       # = serverns IP

# 1. Repo och torrkörning
# Lägg koden i /opt/studyreward (git clone <repo-url> /opt/studyreward, eller
# ladda upp katalogen). Kontrollera att katalogen finns innan nästa steg.
cd /opt/studyreward
sudo ./deploy/host-setup.sh                       # torrkörning, inget ändras
sudo ./deploy/host-setup.sh --yes                 # paket, Docker-repo, ufw, kataloger

# 2. Miljöfil (0600, root:root)
$EDITOR /etc/studyreward/env                      # minst värdena i §2
stat -c '%U %G %a' /etc/studyreward/env           # root root 600

# 3. Caddy
install -m 644 /opt/studyreward/deploy/Caddyfile /etc/caddy/Caddyfile
mkdir -p /etc/systemd/system/caddy.service.d
cat >/etc/systemd/system/caddy.service.d/override.conf <<'EOF'
[Service]
Environment=APP_DOMAIN=app.dindomän.se
Environment=ACME_EMAIL=drift@dindomän.se
EOF
systemctl daemon-reload
sudo ./deploy/host-setup.sh --yes                 # validerar och startar caddy
caddy validate --config /etc/caddy/Caddyfile

# 4. Bygge och start
cd /opt/studyreward
docker compose config --quiet
docker compose build
docker compose up -d
docker compose ps                                 # app = healthy

# 5. Verifiera (§5)
curl -fsS https://app.dindomän.se/api/health
curl -sI https://app.dindomän.se | grep -ci strict-transport-security   # 1
ss -ltnp | grep 8080                              # 127.0.0.1:8080, inte 0.0.0.0
docker compose exec app id                        # uid=1000(node)

# 6. Backup, offsite och larm (§6)
$EDITOR /etc/studyreward/backup.env               # 0600, se §6
/opt/studyreward/deploy/backup.sh; echo "exit=$?" # 0 + OK-rad
install -m 644 deploy/studyreward-backup.service /etc/systemd/system/
install -m 644 deploy/studyreward-backup.timer   /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now studyreward-backup.timer
systemctl list-timers studyreward-backup.timer

# 7. Övervakning (installerad i steg 1/3)
systemctl status cron --no-pager | head -3
journalctl -t studyreward-monitor -n 20 --no-pager

# 8. Rollback och incident (§8, docs/rollback-runbook.md, docs/incident-response.md)
#    Rollback: git checkout <förra commit> && docker compose build && docker compose up -d
#    Incident: följ docs/incident-response.md; stoppa timern först om en backup pågår.
```

## 12. Inte verifierat i den här miljön

- `docker build`, `docker compose config`, `docker compose up` och
  healthcheck – Docker finns inte i arbetsmiljön.
- `caddy validate`, `caddy fmt` och en riktig reverse proxy-kedja –
  Caddy-binären finns inte här. De två nya blocken (`servers.timeouts`,
  `transport http { keepalive 30s }`) är därför **inte** bevisat giltiga.
- `systemd-analyze verify`, enhetsstart och timerns `Persistent=true` –
  systemd finns inte här. Enheterna är lästa, inte laddade.
- Sandlådan i backup-tjänsten (`ProtectHome`, `ProtectSystem`, `StateDirectory`,
  `RestrictAddressFamilies`) – inställningarna är lästa mot dokumentationen;
  `RestrictAddressFamilies` och `RestrictNamespaces` kan i teorin störa
  `docker`-CLI:t och måste prövas med en riktig körning.
- `host-setup.sh` som helhet – root och Debian 12 krävs. Bara `bash -n`,
  övervakningsskriptet och Caddy-nyckelparsern är körda (i sandlådan, med
  fejkade `df`/`journalctl`/`logger`).
- `docker compose config` mot `/etc/studyreward/env` – filen finns inte här.
- Disk-/backup-/certifikatslarmens leverans – ingen mottagare finns; bara
  loggraderna är prövade.
- Riktig server, DNS, TLS, Hetzner Cloud Firewall och 4 vCPU-körning.
- `read_only`-filsystemet är bara prövat genom att köra appen från en
  skrivskyddad katalog lokalt, inte i Docker.
