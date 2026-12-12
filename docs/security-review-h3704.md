# Säkerhetsgranskning H3.7.04

Runda H3.7.04 granskar H3.7.00–H3.7.03 oberoende, stänger de återstående
LOW-fynden och prövar om H3.7.03 kan commitas separat. Inget commitades,
pushades eller deployades. Produktionsdatabasen rördes inte.

## 1. Granskningens resultat

| Område | Resultat |
| --- | --- |
| Cookieövergång och solnedgång | Inga nya fel. `__Host-` vinner, uppgradering sker bara över HTTPS och bara när den gamla kakan finns. |
| Sessionstak och verify-transaktion | Inga nya fel. Taket raderar äldsta raden först; verifieringen är en enda `BEGIN IMMEDIATE`. |
| Outbox, trigger, migration | Triggern jämför bara `discarded_at`, så äldre kolumner kan fortfarande migreras. En kastad rad kan inte återuppstå. |
| Eski binär mot ny databas | `schema_version` 5; en äldre binär kan inte skicka en kastad rad eftersom triggern stoppar UPDATE. Körboken förbjuder ändå rollback efter en kastning. |
| Preflight och restore-ordning | Preflight ligger före lås och recovery. `verify-backups` har samma kontroll. |
| Backup, WAL, tmpfs, minne | Marginalen är 512 MiB i kod, compose och skript. tmpfs utan känd minnesgräns avbryter. |
| IP-normalisering och rate-limit | Inga nya fel i den här rundan. |
| Upload och symlink | Inga nya fel. Tar-listningen har samma typ- och sökvägskontroller som förut. |
| Stripe och webhook | Discard kräver admin, audit läcker ingen payload. Retention är ny och torrkör först. |
| CI och tester | `moderate`-tröskeln gäller båda stegen. Nya tester kör applikationskoden, inte bara källtext. |

## 2. Restore-namnrymden (LOW → åtgärdad)

**Problemet:** `restore.mjs` letar efter en öppen databas i `/proc/<pid>/fd` och
prövar om appens port är ledig. Inne i en Docker-container ser processen bara
containerns egna pid- och nätverksnamnrymder. Körs jobbet medan appen är uppe på
värden, hittar kontrollen ingenting och återställningen kan byta databas under
en körande server.

**Lösningen:** `scripts/restore-namespace.mjs` avgör om namnrymden är isolerad:

- `/run/.containerenv` (Podman m.fl.) → isolerad.
- `/.dockerenv` **och** process 1 har samma cgroup som den här processen →
  isolerad. På en värd som bara har filen kvar skiljer cgrouperna sig.
- Går läget inte att läsa → isolerad (strikt).
- `STUDYREWARD_RESTORE_NAMESPACE=isolated` kan tvinga det strikta läget.
  Värdet `host` accepteras inte, så skyddet kan inte stängas av av misstag.

I isolerat läge krävs `--app-stopped` innan låset, recovery eller någon annan
skrivning. Flaggan är operatörens kvitto på att appen på värden är stoppad.
Utan flaggan avbryts körningen med `FEL` och `Ingenting har ändrats`.

Testet `tests/security/restore-namespace.test.mjs` (16 PASS) prövar ren
funktion, avbrott utan flagga, fortsatt körning med flagga och att värdläget
inte påverkas. Det bevisar också att datakatalogen är orörd efter avbrottet.

## 3. Tar-listning (LOW → åtgärdad)

`readTarListing` använde `execFileSync` med `maxBuffer: 512 MiB` för både
namn- och typlistningen. En stor uploads-katalog kunde alltså lägga upp till
512 MiB text i heapen två gånger, samtidigt som tmpfs redan låg nära
cgroup-taket.

Nu strömmas varje listning till en privat temporär fil (0600) och läses i
64 KiB-block. Bara postnamnen och en teckenarray för typflaggan behålls.
Gränsen är 2 000 000 poster; ett större arkiv avvisas för manuell granskning.
Path traversal-, symlink- och specialfilskontrollerna är oförändrade: samma
`entry.type`, samma namnnormalisering och samma avvisanden i konsumenterna.

Kvarstående kostnad: själva listningstexten ligger i `/tmp`, som i containern är
tmpfs och alltså räknas mot cgroup-minnet. Normal storlek är tiotals kilobyte;
2 000 000 poster är ett tak, inte ett uppmätt normalfall. Node-heapen håller sig
under 64 MiB i testet, men tmpfs-kostnaden för ett extremt arkiv är inte mätt.

Testet `tests/security/tar-streaming.test.mjs` (8 PASS) prövar 3000 poster med
långa namn (heap under 64 MiB), symlänk (typ `l`), avkortat arkiv, skräpdata och
att ingen temporär fil ligger kvar.

## 4. Retention (LOW → ny, säker modell)

`scripts/prune-history.mjs` är torrkörning som standard. `--apply` kräver
`--yes`, annars avbryts körningen med exit 2. Verktyget migrerar inte själv och
vägrar köra om tabeller eller kolumner saknas.

| Tabell | Standard | Raderas | Skydd |
| --- | --- | --- | --- |
| `webhook_outbox` | **av** (0 dagar) | endast med `--outbox-days`, levererade rader (`sent_at` satt, ingen dead-letter, ingen discard) | väntande, dead-letter och kastade rader rörs aldrig; `dedupe_key` försvinner när raden tas bort |
| `webhook_outbox_retries` | 730 dagar | endast rader vars outbox-rad inte finns och som inte är `discarded` | audit för kastade rader raderas aldrig |
| `stripe_events` | **av** (0 dagar) | endast med `--stripe-events-days` | idempotensskydd; Stripe kan skicka om manuellt |
| `stripe_incidents` | 730 dagar | endast `status='resolved'` med `resolved_at` satt | `open` och `reviewed` bevaras alltid |

De två avstängda tabellerna skyddar mot dubbelleverans. Att slå på dem är ett
uttryckligt beslut, rekommenderat 365 dagar för outbox och 400 dagar för
`stripe_events`. Alla valda tabeller körs i en `BEGIN IMMEDIATE`-transaktion, i
omgångar om 5000 rader. Index på `created_at` och `handled_at` gör urvalet till
en intervallscan.

Testet `tests/security/webhook-retention.test.mjs` (32 PASS) bevisar torrkörning
utan ändring, nekad `--apply` utan `--yes`, att de två skyddade tabellerna är
avstängda som standard, att kastad audit finns kvar även när outbox-raden är
borta, att gamla incidenter raderas, att ett uttryckligt fönster fungerar och
att en andra körning är idempotent.

## 5. Frontend och token i adressfältet

`public/views/auth.js` tar bort token ur adressfältet med
`history.replaceState` innan verifierings- eller återställningsanropet. Token
ligger i fragmentet (`#/aterstall?token=…`), skickas bara i JSON-kroppen och
fragmentet går aldrig i Referer. Ingen `console`, `localStorage`,
`sessionStorage` eller query-sträng används.

- **Refresh:** efter rensningen visar sidan inloggning; en oanvänd länk kan
  alltså inte användas efter omladdning. Det är avsiktligt och kräver en ny
  länk.
- **Back:** `replaceState` ersätter den aktuella posten; bakåt går till föregående
  sida, inte tillbaka till en token-URL.
- **Fel:** felmeddelandet från servern visas; token ligger inte kvar i URL:en.

`tests/security/frontend-token.test.mjs` (8 PASS) är en statisk
kontraktkontroll av ordning och läckvägar. **En riktig webbläsare är BLOCKED**,
så beteendet vid refresh, back och skärmläsare är inte kört här.

## 6. Commit

Ingen commit gjordes. Skälet: rundorna ligger i samma filer och samma hunks.
`git diff` innehåller H3.7.02- och H3.7.03-markeringar i `server/auth.mjs`
(1 + 4), H3.7.01/02/03 i `server/index.mjs` (1 + 3 + 3) och H3.7.01/03/04 i
`scripts/restore.mjs` (1 + 1 + 1). H3.7.03-testet använder dessutom H3.7.02:s
hjälpfunktioner (`clearedSessionCookies`, `sessionCookieUpgrade`). En
filbaserad commit skulle antingen ta med H3.7.02 eller lämna H3.7.03 utan
beroenden. Landing page-filerna (`public/index.html`, `public/styles.css`,
`public/views/partners.js`, `app-bilder/`) är samtidigt blandade i arbetskopian.
Inget är staged (`git diff --cached` tomt).

Säker plan: granska och commita hela säkerhetsserien H3.7.00–H3.7.04 som en
enhet utan landing page-filerna, eller dela upp den i granskade per-runda
patchar först. En commit med bara H3.7.03 är inte säker utan en sådan delning.

## 7. Verifiering

| Kommando | Resultat |
| --- | --- |
| `npm ci` | exit 0, 0 sårbarheter |
| `npm test` | **4317 PASS, 0 FAIL**, 123 filer |
| `npm run check` | exit 0 |
| `npm run typecheck` | först 3 typfel (saknad `appStopped` i JSDoc), sedan exit 0 |
| `npm audit` / `--omit=dev` | 0 / 0 |

Före den gröna körningen föll retentionstestet på två egna förväntningar: en
kontroll krävde att audit för en kvarvarande outbox-rad togs bort, och två
jämförelser använde `String.includes`, så `rt_old_sent` matchade
`rt_old_sent_recent`. Båda rättades. Den tidigare fulla körningen i H3.7.03
(4253 PASS) är referens; den här rundan lade till 64 tester: namespace 16,
tar 8, retention 32 och frontend 8.

En påbörjad full körning under utvecklingen räknas inte som resultat; bara den
avslutade körningen ovan.

Databas, WAL och SHM hade samma SHA-256 före och efter (`4462e05d…`,
`016d89e8…`, `36373510…`).
