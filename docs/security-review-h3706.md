# Säkerhetsgranskning H3.7.06

Runda H3.7.06 stänger de två MEDIUM-fynden från H3.7.05, tar hand om fyra LOW
och förbereder en säkerhetscommit utan landningssidan. Inget stageades,
commitades, pushades eller deployades. Produktionsdatabasen rördes inte.

## 1. Restore-namnrymd (MEDIUM → åtgärdad)

H3.7.04 litade på `/.dockerenv` och `/run/.containerenv`. Kubernetes och vissa
containerd-installationer saknar båda. Då blev svaret "host" och
`--app-stopped` krävdes inte, trots att pid- och portkontrollen bara såg
containern.

`scripts/restore-namespace.mjs` bedömer nu, i den här ordningen:

1. `STUDYREWARD_RESTORE_NAMESPACE=isolated` tvingar strikt läge. Värdet `host`
   ignoreras.
2. `/run/.containerenv` (Podman m.fl.) → isolerad.
3. `kubepods`, `containerd`, `docker`, `lxc`, `libpod`, `podman`, `buildkit`
   eller `garden` som hel cgroup-del i `/proc/self/cgroup` eller
   `/proc/1/cgroup` → isolerad.
4. `/.dockerenv`: samma cgroup som PID 1 → isolerad. Olika cgroup → host. Det
   senare är Freebuff-sandboxen och andra värdar som bara har filen kvar.
5. Utan markering: samma cgroup som PID 1 (privat cgroup-namnrymd) → isolerad.
6. Annars läses rotfilsystemet i `/proc/self/mountinfo`. `overlay` utan egen
   cgroup → isolerad. Går mountinfo inte att läsa → isolerad.
7. Först då blir svaret host.

En vanlig värd har olika cgroup-sökvägar för PID 1 och sessionen samt ext4/xfs
som rot, så den ger host utan falskt stopp. Vid varje tvekan väljs isolerad.
Testet `tests/security/restore-namespace.test.mjs` (22 PASS) prövar normal värd,
Docker, Kubernetes, containerd, LXC, Podman, privat cgroup, overlay, oläsbar
cgroup, oläsbar mountinfo, `host`-variabeln och CLI-beteendet före första
skrivningen.

**BLOCKED:** riktig Kubernetes, riktig Podman/LXC och riktig Docker-daemon finns
inte i den här miljön.

## 2. Retention (MEDIUM → åtgärdad)

`scripts/prune-history.mjs` har nu hårda golv:

- `--outbox-days` måste vara 0 (av) eller minst **365**.
- `--stripe-events-days` måste vara 0 (av) eller minst **400**.

Ett för litet värde ger exit 1 innan databasen öppnas; inget raderas. 0 betyder
fortfarande avstängt och är standard. `--apply --yes` krävs fortfarande.
Dessutom sätts `PRAGMA busy_timeout = 5000`; vid `SQLITE_BUSY` rullas hela
transaktionen tillbaka med ett tydligt meddelande.

Skydden är oförändrade: väntande, dead-letter och kastade rader kan inte bli
kandidater, och `discarded`-audit raderas aldrig automatiskt. Testerna
(36 PASS) prövar 364/399 avvisas, 365/400 accepteras, 0 är avstängt,
torrkörning, nekad `--apply`, skyddade rader, audit och idempotens.

Golven är säkerhetsgränser, inte lagkrav. Pensionsåldrar och avtal kan kräva
längre fönster; de besluten tas av verksamheten.

## 3. LOW

- **Tar:** den privata listfilen öppnas med `O_CREAT|O_EXCL|O_NOFOLLOW` och
  0600, så en förberedd symlänk i `/tmp` kan inte styra skrivningen.
- **Tar-fel:** `ENOBUFS` från för mycket stderr ger nu ett begripligt
  "arkivet är troligen skadat" i stället för ett internt fel. Bufferten höjs
  inte.
- **Operatörsbesked:** `--app-stopped` skrivs som en strukturerad JSON-rad
  (`event=restore_app_stopped_confirmed`, tid, pid, namnrymd) till driftloggen.
  Inga tokens, lösenord eller personuppgifter.
- **Retention/SQLite:** `busy_timeout` och säker rollback enligt ovan.

## 4. Oberoende kontroll

Auth, cookie, session, CSRF, rate limit, AI-kvot, upload, backup/restore, tar,
namnrymd, outbox/trigger, retention och frontend-token lästes igenom igen. Inga
nya CRITICAL, HIGH eller MEDIUM hittades utöver de två som stängdes här.
Regressionssviten är grön; siffrorna står i slutrapporten.

## 5. Säkerhetscommit utan landningssida

`npm run test:security:no-landing` kör samma kommandon som `test:security` men
filtrerar bort `app-cta` och `app-entry`. De två läser `public/index.html` och
hör till landningscommitten. Den vanliga `npm test` kör fortfarande allt.

Kvar att göra före commit: hunk-dela `server/index.mjs`, `package.json`,
`tests/support/server-harness.mjs` och `README.md` så att landningsändringar
ligger i landningscommitten. Inget stageas förrän det är gjort och granskat.
