# StudyReward – produktionsimage.
#
# Appen är en långkörande Node 24-process med node:sqlite (DatabaseSync) mot en
# riktig SQLite-fil med WAL/SHM. Den kräver därför:
#   • en persistent, skrivbar volym (DATA_DIR) som överlever omstart,
#   • att SIGTERM når Node direkt (exec-form, ingen shell-wrapper),
#   • att imagen inte innehåller några hemligheter.
#
# Cloudflare Workers kan inte köra den här processen: det finns ingen persistent
# filsystem och inget node:sqlite. Backend måste köras som container eller
# systemd-tjänst på en maskin med disk (se docs/hosting-decision.md).
#
# L-05 / H3.6.95: basimagen är pinnad till en digest. Tagen
# `node:24-bookworm-slim` flyttar sig mellan byggen; digesten gör bygget
# reproducerbart. Digesten nedan är index-digesten (multi-arch) som Docker Hub
# svarade med för tagen, och den innehåller linux/amd64, linux/arm64/v8 och
# linux/ppc64le (se docs/hosting-setup.md §4).
#
# Uppdatera medvetet – aldrig med ett påhittat värde:
#   TOKEN=$(curl -s "https://auth.docker.io/token?service=registry.docker.io&scope=repository:library/node:pull" | jq -r .token)
#   curl -sI -H "Authorization: Bearer $TOKEN" \
#     -H 'Accept: application/vnd.oci.image.index.v1+json' \
#     https://registry-1.docker.io/v2/library/node/manifests/24-bookworm-slim \
#     | grep -i docker-content-digest
# Kontrollera att tagens digest stämmer med raden nedan innan du byter.
ARG NODE_BASE=node:24-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f

# ---------------------------------------------------------------- beroenden
FROM ${NODE_BASE} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# Lockfilen styr versionerna; avvikelse ska fälla bygget.
RUN npm ci --omit=dev && npm cache clean --force

# ---------------------------------------------------------------- runtime
FROM ${NODE_BASE}

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=8080 \
    DATA_DIR=/data \
    NPM_CONFIG_UPDATE_NOTIFIER=false

WORKDIR /app

# Officiella Node-imagen har en icke-root-användare "node" (uid/gid 1000).
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node server ./server
COPY --chown=node:node public ./public
COPY --chown=node:node content ./content
COPY --chown=node:node scripts ./scripts

# Datakatalogen skapas av appen själv; volymens rot måste ägas av
# runtime-användaren, annars kan SQLite inte skapa DB/WAL/SHM.
#
# /data är den sökväg som plattformen monterar den beständiga volymen på.
# VOLUME-instruktionen är borttagen: den skapade en anonym volym i containern
# som kunde skymma den riktiga volymen, så att datan inte sparades.
RUN mkdir -p /data && chown node:node /data

# Railway monterar volymen som root. Kör tjänsten med RAILWAY_RUN_UID=0 så att
# containern får skrivrätt i /data. Sätt variabeln i tjänstens inställningar,
# inte här. Egen server med docker-compose sätter DATA_DIR och user själv.
USER node
EXPOSE 8080

# H3.7.11: två prober med olika syfte.
#   /api/health  = liveness. Svarar utan databasfråga, mäter bara att processen
#                  och event-loopen lever. Caddy använder den (se Caddyfile).
#   /api/ready   = readiness. Kör en riktig SQLite-fråga; svarar 503 när
#                  databasen inte kan användas. Docker-proben använder den här,
#                  så att `docker ps` visar unhealthy vid en databasstörning.
# Docker startar inte om en unhealthy container (restart: unless-stopped), så
# larmet i docs/monitoring.md är fortfarande det som väcker en operatör.
# Timeout 5 s och start-period 30 s täcker första migreringen.
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 8080) + '/api/ready').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

# Utan STOPSIGNAL skickar Docker SIGTERM till PID 1, vilket är Node här.
# Servern fångar SIGTERM/SIGINT i server/shutdown.mjs och tömmer anslutningar,
# checkpointar WAL och stänger databasen inom SHUTDOWN_TIMEOUT_MS (10 s).
STOPSIGNAL SIGTERM

# H3.6.97: minnes- och PID-tak sätts i docker-compose.yml (mem_limit 1g,
# pids_limit 256), inte här. En image kan inte bära ett tak som fungerar för
# både appen och engångsjobbet, och en gräns i imagen skulle ärvas av
# `docker run` utan volym. Värdena räknas ut i compose-filen.
#
# Digesten ovan kan inte verifieras om arbetsmiljön saknar åtkomst till
# registry-1.docker.io. Ändra den aldrig utan att hämta Digest-headern på nytt
# enligt proceduren ovan; att gissa ett digestvärde är ett supply chain-fel.

CMD ["node", "server/index.mjs"]
