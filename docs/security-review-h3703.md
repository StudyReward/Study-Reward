# Säkerhetsgranskning H3.7.03

Runda H3.7.03 granskar testnoggrannheten, slutför cookiebytet, prövar
outbox-migreringen och lägger till en operatörskörbok. Inget commitades,
pushades eller deployades. Produktionsdatabasen rördes inte. Allt som kräver
Docker, riktig HTTPS-webbläsare eller extern sandbox är **BLOCKED** och står i
avsnitt 9.

## 1. Testnoggrannhet: svaga matchningar rättade

H3.7.02 bytte två testselektorer till `^(__Host-)?sr_session=`. Det gjorde
testet grönt men **svagare**: ett svar som satte det gamla namnet över HTTPS
hade också godkänts.

Nu gäller exakta påståenden i `tests/security/production-config.test.mjs`, som
startar den riktiga servern och loggar in över HTTP:

| Miljö | Påstående |
| --- | --- |
| Produktion (`COOKIE_SECURE=1`) | kakan börjar med `__Host-sr_session=` och inget `sr_session=`-huvud finns |
| HTTPS bakom betrodd proxy | kakan börjar med `__Host-sr_session=` |
| Vanlig http-förfrågan | kakan börjar med `sr_session=` och **ingen** `__Host-`-kaka sätts |

Det sista påståendet är viktigt: webbläsaren avvisar en `__Host-`-kaka utan
Secure, så ett sådant svar vore tyst trasigt. `tests/security/low-findings.test.mjs`
behåller en tillåtande selektor, men den används bara för att hämta kakan till
nästa anrop; namnbeviset ligger i produktions- och cookietestet.

## 2. Cookiebytet är slutfört

- **HTTPS:** `__Host-sr_session` (`Secure`, `Path=/`, `HttpOnly`,
  `SameSite=Lax`, ingen `Domain`).
- **http://localhost:** `sr_session` utan Secure. `__Host-` sätts aldrig där.
- **Uppgradering:** en autentiserad förfrågan med det gamla namnet får
  `__Host-`-kakan i samma svar, med samma token. Ingen ny session och ingen ny
  inloggning. Handlerns egen kaka vinner; svaret kan inte innehålla två
  `__Host-`-kakor med olika värden (`withUpgradeCookie`).
- **Prioritet:** `__Host-` läses först. Finns båda vinner `__Host-`.
- **Utloggning och kontoradering:** båda namnen rensas över HTTPS.
- **Solnedgång:** det gamla namnet läses till **2027-06-30** som standard
  (`SESSION_LEGACY_COOKIE_UNTIL`), aldrig längre än **2028-06-30**. Efter det
  måste klienten logga in igen och får då `__Host-`.
- **Session fixation:** inloggning roterar token som förut; den gamla sessionen
  förstörs oavsett vilket namn den kom från.
- **CSRF:** oförändrat (JSON, samma origin, `X-Requested-With`).

Kvarvarande risk: en klient som bara har den gamla kakan och aldrig gör en
autentiserad HTTPS-förfrågan behåller den till sitt `Max-Age` (högst 30 dagar)
eller till solnedgången. Det är avsiktligt – alternativet vore att logga ut
aktiva användare.

**BLOCKED:** riktig webbläsare, riktig HTTPS och en fientlig syskonsubdomän.
Cookie tossing är bara bevisat på kodenivå (namn, attribut, prioritet).

## 3. Outbox, migration och discard

**HIGH – hittad och rättad:** `discarded_at` fanns bara i `CREATE TABLE`. En
befintlig databas fick aldrig kolumnen, och då kastade `flushOutbox`, claim och
sorteringen `no such column: discarded_at`. All webhookleverans hade stannat
tyst. Nu finns en idempotent `ALTER TABLE`-migrering.

`tests/security/outbox-migration.test.mjs` bevisar:

- ny databas får kolumnen och `schema_version` 5,
- en databas utan kolumnen (ombysgd tabell, som en äldre v5-databas) får den
  tillbaka vid start,
- ingen rad ändras eller försvinner; `dead_letter_at` och payload är orörda,
- en andra start är idempotent,
- den kastade raden får `discarded_at` först när en operatör kastar den.

`schema_version` stannar på **5**. Kolumnen är additiv och NULL-beteendet är
oförändrat. Att höja till 6 skulle tvinga varje äldre binär att vägra starta,
vilket är en större ändring än fyndet motiverar.

**MEDIUM – stängd med trigger:** en binär före H3.7.02 känner inte till
`discarded_at` och kunde via `retry` rensa `dead_letter_at` och skicka en kastad
händelse. Databasens trigger `webhook_outbox_discarded_immutable` stoppar varje
försök att rensa `dead_letter_at` eller sätta `sent_at` på en kastad rad, även
med rå SQL och även från en äldre binär. `tests/security/outbox-discard.test.mjs`
prövar triggern direkt (B11–B13). Driftregeln står i körboken: kör inte en
binär före H3.7.02 mot en databas där något har kastats; återställ i stället
yedekten från före uppgraderingen.

Kastning kräver admin, gäller bara en dead-letter-rad, är idempotent och skriver
audit utan payload, token eller e-post. Kastade rader kan inte claimas,
levereras, köas om eller räknas som väntande; nästa händelse för samma period
levereras.

## 4. Backup, restore och preflight

**MEDIUM – rättad ordning:** `restore.mjs` körde förkontrollen efter låset och
efter `recoverInterruptedRestores()`. Recovery skriver redan i datakatalogen, så
en full disk eller ett för litet tmpfs kunde stoppa jobbet först efter att filer
hade flyttats. Förkontrollen körs nu före låset och före recovery.

**MEDIUM – rättad:** `scripts/verify-backups.mjs` saknade förkontroll. Den packar
upp varje arkiv i `/tmp` och kunde själv gå i OOM eller ENOSPC.

**MEDIUM – rättad marginal:** `docker-compose.yml` budgeterar 512 MiB för Node
och tarbollar (1280 + 512 = 1792), men preflight och `deploy/backup.sh` använde
256. En tmpfs på 1536 MiB passerade båda kontrollerna med bara 256 MiB kvar.
Nu använder alla tre 512 MiB.

**LOW – stängd fail-open:** om `/tmp` är tmpfs och varken cgroupens tak eller
värdens totala minne kan läsas fanns ingen minnesgräns att lita på. Det gav
tidigare bara en varning. Nu avbryter förkontrollen (`minnesläge`). Ett känt
cgroup-tak räcker fortfarande, med varning för okänt värdminne.

## 5. Öppna LOW-fynd från H3.7.02

| Fynd | Status |
| --- | --- |
| Reset/verify-token i URL-fragment | **Åtgärdat:** `public/views/auth.js` tar bort token ur adressfältet med `history.replaceState` efter att den lästs. Ingen ny route startas. Webbläsarbeteende är inte kört här. |
| verifyEmail i två steg | **Åtgärdat:** `verifyEmailWithToken` förbrukar token och markerar e-posten i samma `BEGIN IMMEDIATE`-transaktion. Test: `session-limit-verify.test.mjs`. |
| Oturumssantal | **Åtgärdat:** högst 20 sessioner per konto; de äldsta tas bort först, andra konton rörs inte. Test: samma fil. |
| Restore-namespace | **Öppen:** kräver ett produktbeslut om kataloglayout och ägande. Ingen säker engångsändring finns. |
| Tar-listning i minnet | **Öppen:** `execFileSync` samlar hela listan. En strömmande variant är en refaktorering av verifieringen och kräver egna tester; inte gjord. |
| CI-audit-tröskel | **Åtgärdat:** `moderate` i båda stegen, med `validate-workflows.mjs` uppdaterad. |
| Webhook-retention | **Dokumenterad, inte automatiserad:** ingen automatisk radering. Manuell rensning kräver verifierad backup och står i `docs/integrations-verification.md`. |

## 6. Övriga fynd i den breda genomgången

- **LOW:** `deleteAccount` rensade bara ena cookienamnet. Nu används
  `clearedSessionCookies`, så båda rensas över HTTPS.
- **LOW:** `docs/docker-runtime-test.md` avsnitt 10 hade fem fel som skulle
  gjort provet ogiltigt: 300/600 MB skapades i `backup`-tjänsten som monterar
  data **read-only**, restore kördes med appen igång, `COMPOSE_DIR` sattes
  aldrig, ENOSPC-provet pekade inte jobbet på loopback-disken och `df -h`
  förväntades visa `size=1280M`. Alla fem är rättade.
- **LOW (kvarstår):** `reason` vid discard är operatörens fritext. En admin kan
  skriva personuppgifter där. Körboken säger att så inte får göras; koden
  trunkerar och tar bort kontrolltecken men kan inte avgöra innehåll.
- **Inga CRITICAL, inga nya HIGH efter rättningen.**

## 7. Körboken

`docs/OPERATIONS-RUNBOOK.md` (turkiska) täcker start/stopp, health och logg,
backup och verifiering, restore före/efter, preflight-fel, disk/tmpfs/RAM,
OOM/ENOSPC, outbox och discard, cookie/session, upload dry-run → godkännande →
`--apply`, rollback, betalning/webhook och behörighetsgränser. Inga hemligheter,
lösenord, token eller riktiga användardata finns i filen.

## 8. Verifiering i den här miljön

| Kommando | Resultat |
| --- | --- |
| `npm ci` | exit 0, 0 sårbarheter |
| `npm test` | **4253 PASS, 0 FAIL**, 119 filer |
| `npm run check` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm audit` | 0 |
| `npm audit --omit=dev` | 0 |

Före den godkända körningen avbröts en full körning av `schema-guard`:
triggern nämnde `dead_letter_at`, och testet försöker droppa den kolumnen.
Triggern jämför nu bara `discarded_at`, och samma test går igenom. Även
`outbox-discard` föll först på tre nya kontroller där en stängd databashandtag
användes; testet öppnar nu en egen anslutning. Båda felen och rättningarna står
här, inte bara den sista gröna körningen.

Databas, WAL och SHM hade samma SHA-256 före och efter: `4462e05d…`,
`016d89e8…`, `36373510…`. Inget commit, ingen push, ingen deploy, ingen
migration mot produktionsdata.
