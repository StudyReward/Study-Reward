# Staging-miljö (H3.6.76)

En staging-miljö för StudyReward ska vara **helt isolerad från produktion**: egen
databas, egna hemligheter, egna konton och ingen möjlighet att nå produktionsdata
eller produktionsfilsystem. Det här dokumentet beskriver hur miljön byggs, vad som
redan är verifierat i den här workspacen och vad som återstår när en riktig
staging-server finns.

## 1. Status

| Del | Status | Bevis |
|---|---|---|
| Isolerad staging-instans lokalt (loopback, egen DATA_DIR) | **PASS** | `tests/support/server-harness.mjs` startar varje svit i `mkdtemp`-katalog; `tests/security/backup-restore-isolated.test.mjs`, `scripts/smoke-test.mjs` (38 kontroller) |
| Backup → restore → login → API mot återställd DB | **PASS** | `docs/backup-restore-drill.md` |
| Production-liknande start (NODE_ENV=production, HTTPS-origin, COOKIE_SECURE=1, TRUST_PROXY) | **PASS** | produktionsstart mot `/api/health` 200, DB 0600, SIGTERM exit 0 (se `docs/hosting-decision.md`) |
| Riktig staging-server med HTTPS, egen domän, riktig proxy | **BLOCKED** | ingen staging-åtkomst, ingen domän, inget hostingkonto |
| Riktig e-postleverans i staging (Resend sandbox) | **NOT VERIFIED** | ingen sandbox-nyckel; `RESEND_API_KEY`/`MAIL_FROM` saknas |
| Riktig proxy-kedja (Cloudflare → origin) | **NOT VERIFIED** | se `docs/edge-rate-limiting.md` |

## 2. Isoleringsregler (oförhandlingsbara)

1. **Egen DATA_DIR.** Staging använder en katalog som bara staging-processen äger,
   t.ex. `/var/lib/studyreward-staging`. Produktionens `data/` får aldrig mountas,
   kopieras eller läsas.
2. **Egna hemligheter.** Inga produktionsnycklar kopieras. Alla nycklar skapas
   separat för staging (Stripe test, Resend testdomän, egen AI-nyckel eller ingen
   AI alls). `docs/hosting-decision.md` och `deploy/env.production.example` listar
   namnen; värdena sätts i plattformens secret store, aldrig i git.
3. **Egna konton.** Endast påhittade testkonton (`*@example.test`). Inga riktiga
   användare importeras, och ingen e-post skickas till riktiga adresser.
4. **Egen domän och eget certifikat**, t.ex. `staging.studyreward.example`.
   Produktionsdomänen får inte peka mot staging.
5. **Ingen produktionsmigration.** Schemaversionen följer koden; staging får
   migreras fritt eftersom databasen är påhittad.
6. **Loggar utan PII och hemligheter.** Se `docs/monitoring.md` avsnitt
   logghygien. Kontrollera med `grep` innan trafik släpps på.

## 3. Startkommando (samma image som produktion)

```bash
# Volymen måste ägas av uid 1000: imagen kör som node och SQLite skapar
# DB/WAL/SHM där. En root-ägd katalog ger SQLITE_CANTOPEN.
install -d -o 1000 -g 1000 -m 700 /srv/studyreward-staging

docker run -d --name studyreward-staging \
  --env-file /etc/studyreward/staging.env \
  -e NODE_ENV=production \
  -e DATA_DIR=/var/lib/studyreward-staging \
  -e APP_ORIGIN=https://staging.studyreward.example \
  -e COOKIE_SECURE=1 \
  -e TRUST_PROXY=1 -e TRUST_PROXY_HOPS=1 \
  -v /srv/studyreward-staging:/var/lib/studyreward-staging \
  -p 127.0.0.1:8080:8080 \
  --ulimit nofile=8192:8192 \
  --stop-timeout 30 \
  studyreward:staging
```

`APP_ORIGIN` måste vara den publika HTTPS-origin som användaren faktiskt besöker;
servern bygger återställningslänkar enbart från den och startar inte i produktion
utan giltig origin. `TRUST_PROXY_HOPS` måste matcha den verkliga kedjan (en hop för
en ensam Cloudflare/Caddy-proxy).

## 4. Verifieringschecklista efter deploy till staging

Kör i ordning och spara utskrifterna:

```bash
# 1. Hälsa och konfiguration
curl -fsS https://staging.studyreward.example/api/health
curl -fsS https://staging.studyreward.example/api/content | head -c 400

# 2. Rökprov: health, innehåll och ett riktigt konto
#    (scripts/smoke-test.mjs körs medvetet bara mot en loopback-testinstans med
#     DATA_DIR under TMPDIR och NODE_ENV=test – den kan inte pekas på staging.)
curl -fsS https://staging.studyreward.example/api/health
curl -fsS https://staging.studyreward.example/api/content | head -c 400

# 3. Registrera ett påhittat testkonto och logga in. Med
#    REQUIRE_EMAIL_VERIFICATION=1 (samma som produktion) måste kontot verifieras
#    först – använd länken som staging-mejlet ger, eller sätt
#    email_verified_at direkt i stagingdatabasen.
curl -s -X POST https://staging.studyreward.example/api/auth/register \
  -H 'Content-Type: application/json' -H 'X-Requested-With: studyreward' \
  -d '{"email":"staging-test@example.test","password":"Staging-Losenord-12345","name":"Staging Test"}'

# 3b. Proxy-huvuden: spoofad X-Forwarded-For får inte ge ny räknare
curl -s -o /dev/null -w '%{http_code}\n' -H 'X-Forwarded-For: 203.0.113.9' \
  https://staging.studyreward.example/api/auth/login

# 4. Cookie-flaggor
curl -sI https://staging.studyreward.example/api/health | grep -i set-cookie || true
# efter login: HttpOnly; Secure; SameSite=Lax förväntas

# 5. Kontrollerad avstängning
docker stop studyreward-staging   # exit 0, "Avstängning klar." i loggen
docker logs --tail 20 studyreward-staging
```

`scripts/smoke-test.mjs` vägrar köra mot `NODE_ENV=production`, mot en `DATA_DIR`
utanför `TMPDIR` och mot en icke-loopback-`BASE`, så det kan inte av misstag träffa
produktion. Det används därför mot en lokal testinstans (som i
`tests/security/smoke-test.test.mjs`), inte mot staging-containern; staging
verifieras med HTTP-kommandona ovan.

## 5. Vad som inte får göras i staging

- Ingen produktions-URL i `APP_ORIGIN`, `APP_ORIGINS` eller e-postlänkar.
- Ingen mount av produktionsvolymen, ingen `scp` av produktionsdatabasen.
- Inga riktiga användarkonton, inga riktiga e-postadresser.
- Inga riktiga Stripe-nycklar (`sk_live_...`) och ingen live-webhook.
- Inget `TRUST_CF_CONNECTING_IP=1` utan att kedjan faktiskt är Cloudflare.

## 6. Kvar att göra (kräver åtkomst)

1. Skapa staging-servern enligt `docs/hosting-decision.md`.
2. Sätt staging-hemligheter i plattformens secret store.
3. Peka `staging.`-domänen och utfärda certifikat.
4. Kör checklistan i avsnitt 4 och spara resultaten.
5. Upprepa `docs/backup-restore-drill.md` mot staging-volymen med schemalagd
   backup, så att RPO/RTO mäts på riktig datastorlek.

Tills dess rapporteras riktig staging som **BLOCKED** och proxy/e-post som
**NOT VERIFIED** — aldrig som PASS.
