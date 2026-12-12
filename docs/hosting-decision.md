# H3.6.74 – Hostingval för StudyReward

**Status: config och rekommendation klara. Ingen hosting är köpt eller deployad.**
Saknade förutsättningar finns i [BLOCKED](#blocked).

## 1. Vad backenden kräver

| Krav | Källa i koden/repo |
|---|---|
| Långkörande Node **24** (inte serverless/edge) | `package.json: engines >=24`, `npm start = node server/index.mjs` |
| `node:sqlite` (`DatabaseSync`) mot riktig fil | `server/db.mjs` |
| Persistent, skrivbar katalog för DB, WAL, SHM och uppladdningar | `DATA_DIR`, `STORAGE_DIR = DATA_DIR/uploads` |
| En process per datakatalog (rate-limit-fönster, sessionsstädning, scrypt-kö, admission i processminnet) | `README.md` "Driftsmodell"; H3.6.78 |
| Kontrollerad avstängning på SIGTERM/SIGINT inom 10 s | `server/shutdown.mjs`, `SHUTDOWN_TIMEOUT_MS` |
| HTTPS med egen domän | `APP_ORIGIN` måste vara https i produktion |
| Secrets via miljövariabler, aldrig i imagen | `deploy/env.production.example` |
| Health check | `GET /api/health` (200 utan databasfråga) |
| Kapacitet: **≥4 vCPU, 4 GB RAM**, fd-gräns **8192** | H3.6.73/H3.6.75 |
| Backup och återställning av volymen | `scripts/backup.mjs`, `scripts/restore.mjs`, `docs/restore-runbook.md` |

Hårdaste tekniska begränsningen: **appen kan inte köras på Cloudflare Workers.**
Workers har inget persistent filsystem och inget `node:sqlite`; D1 är en annan
produkt med andra transaktions- och filsemantik. Att flytta dit är en
omskrivning av datalagret (schema, WAL-beteende, backup/restore, fillås), inte
ett hostingbyte. Workers/Sites är därför uteslutet som backend för den här
koden. (Det finns inte heller någon `wrangler`-konfiguration i repot i dag.)

## 2. Jämförelse (listpriser 2026, ungefärliga – verifiera före köp)

| Alternativ | Node 24 | `node:sqlite` | Persistent disk | 4 vCPU/4–8 GB | fd 8192 | HTTPS/domän | Secrets | Backuper | Kostnad/mån | Arkitekturändring |
|---|---|---|---|---|---|---|---|---|---|---|
| **Hetzner Cloud CX33 + Docker Compose + Caddy** | Ja | Ja | Ja (volym eller rotdisk) | Ja, 4 vCPU/8 GB | Ja (`LimitNOFILE`) | Ja (Caddy, automatisk TLS) | `.env` 0600 / systemd | Egna snapshots + `scripts/backup.mjs` | **≈ €8,5–10** + IP | **Liten** – Dockerfile finns |
| DigitalOcean Droplet 4 vCPU/8 GB + Compose | Ja | Ja | Ja | Ja | Ja | Ja | Ja | Snapshots (betald) | ≈ $48 | Liten |
| Fly.io `performance-2x` (4 GB) + volym | Ja (Docker) | Ja | Ja (Fly volume) | Ja (2 dedikerade kärnor) | Ja (machine config) | Ja | `fly secrets` | Volym-snapshots (beta) | ≈ $66 + volym | Liten/medel – `fly.toml` krävs |
| Fly.io `shared-cpu-4x` + 4 GB + volym | Ja | Ja | Ja | Delade kärnor, ej dedikerade | Ja | Ja | Ja | Ja | ≈ $33–35 | Liten |
| Railway (volym) | Ja | Ja | Ja, men **volymtak 5 GB** på Hobby | Ja (användningsbaserat) | Delvis | Ja | Ja | Nej (egen lösning) | ≈ $20–40 | Liten |
| Render Web Service 4 CPU/8 GB + disk | Ja | Ja | Ja ($0,25/GB) | Ja | Delvis | Ja | Ja | Disk-snapshots (betald) | ≈ $175 + disk | Liten |
| DigitalOcean App Platform | Ja | Ja | **Nej** – inga persistenta diskar för services | Ja | Nej | Ja | Ja | Nej | ≈ $25+ | Stor (måste byta datalager) |
| AWS ECS/Fargate + EFS | Ja | Ja | Ja (EFS) | Ja | Ja | ALB + ACM | Secrets Manager | AWS Backup | $60+ | Stor (VPC,ALB,EFS,IAM) |
| Cloudflare Workers/Sites | **Nej** | **Nej** | **Nej** | – | – | Ja | Ja | – | – | **Omskrivning** |

## 3. Rekommendation

**Primär: en Hetzner Cloud CX33 (4 vCPU, 8 GB, 80 GB) med Docker Compose och
Caddy som TLS-proxy.** Det är den enda kombinationen som ger dedikerade
4 vCPU, persistent disk, full kontroll över fd-gräns och SIGTERM, och som
kräver **noll** ändringar i applikationskoden – bara den medföljande
`Dockerfile` och `deploy/env.production.example`.

**Alternativ om man vill slippa serverdrift: Fly.io med en maskin och en volym**
(`shared-cpu-4x`, 4 GB, 10 GB volym). Samma image, men volymen får bara
monteras på exakt en maskin – vilket passar den uttalade
en-process-per-datakatalog-modellen.

Varför inte de andra: Render är 5–20× dyrare för samma kärnor; Railway Hobby
har 5 GB volymtak (WAL + uppladdningar kan nå det); DO App Platform saknar
persistent disk helt; ECS/EFS är en stor arkitekturändring utan vinst här.

## 4. Driftsättning (förberedd, inte utförd)

De faktiska filerna och de exakta kommandona finns i `docs/hosting-setup.md`.
Avsnittet nedan är beslutsprotokollet; setup-dokumentet är körordningen.

```bash
# 1. Server (kräver konto + betalning – BLOCKED)
#    Hetzner CX33, Debian 12, SSH-nyckel, IPv4.

# 2. Bas – använd deploy/host-setup.sh (officiellt Docker-repo, signed-by)
#    Debian 12:s eget arkiv har bara docker.io och Compose v1 (docker-compose).
#    Skriptet installerar docker-ce + docker-compose-plugin och verifierar
#    `docker compose version` innan det fortsätter.
cd /opt/studyreward
sudo ./deploy/host-setup.sh --yes
printf 'fs.file-max=200000\n' >/etc/sysctl.d/99-study.conf   # skriptet gör detta

# 3. Kod (git-arkiv eller image-registry – välj en väg)
git clone <repo> /opt/studyreward && cd /opt/studyreward
docker build -t studyreward:$(git rev-parse --short HEAD) .

# 4. Datavolym som uid 1000 kan skriva i
install -d -o 1000 -g 1000 -m 700 /srv/studyreward-data

# 5. Miljö (root:root 0600, utanför repot)
install -m 600 -o root -g root deploy/env.production.example /etc/studyreward/env
$EDITOR /etc/studyreward/env

# 6. Compose (använd den versionerade docker-compose.yml)
#    volumes: /srv/studyreward-data -> /var/lib/studyreward
#             /srv/studyreward-backups -> /var/lib/studyreward/backups (skrivskyddad i appen)
#    env_file: /etc/studyreward/env
#    ulimits: nofile 8192:8192
#    stop_grace_period: 30s
#    restart: unless-stopped
#    ports: 127.0.0.1:8080:8080   (Caddy äger 443/80)

# 7. TLS + proxy (Caddy)
#    app.example.com {
#      reverse_proxy 127.0.0.1:8080
#      health_uri /api/health
#    }
#    -> TRUST_PROXY=1, TRUST_PROXY_HOPS=1 (Caddy är enda hoppet)

# 8. Autostart
systemctl enable --now caddy
systemctl enable --now docker
```

**Health check:** `GET /api/health` var 30:e sekund, timeout 5 s, 3 fel i rad
= unhealthy. Healthcheck finns även i `Dockerfile`.

**Graceful shutdown:** `STOPSIGNAL SIGTERM`, `stop_grace_period: 30s` (servern
gör klart på ≤10 s), `SHUTDOWN_TIMEOUT_MS=10000`. Lastbalanserarens drain ska
vara minst lika lång som `stop_grace_period`.

**Secrets:** `env_file` med rättighet 0600, aldrig i image eller repo. Vid
rotation: ny fil, `docker compose up -d` (rolling restart), verifiera
`/api/health` och inloggning, behåll den gamla filen i 24 h som rollback.

**fd-gräns:** `ulimits.nofile: 8192` i compose (eller `LimitNOFILE=8192` i
systemd). Standard i containern är 1024–4096 och räcker inte för
64 auth-body-platser + 155 öppna filer som uppmätts i sweep-testet.

## <a id="blocked"></a>5. BLOCKED

| Punkt | Orsak | Vad som behövs |
|---|---|---|
| Hosting köpt/skapad | Inget konto, ingen betalning, ingen köpauktorisation | Användarens godkännande + konto |
| Deploy till staging/produktion | Samma, plus att det uttryckligen är förbjudet i uppdraget | Skriftligt godkännande |
| 4 vCPU-körning | Ingen 4 vCPU-maskin finns (denna VM har 2) | Se `docs/capacity-4vcpu.md` |
| Riktig domän + TLS | Ingen domänkontroll | DNS-åtkomst |
| Image-bygge verifierat | `docker` finns inte i denna miljö | `docker build` på en maskin med Docker |
| Fly.io/Render/Railway-specifika filer | Kräver konton för att prövas | Endast `Dockerfile` + doc är förberedda med flit |
