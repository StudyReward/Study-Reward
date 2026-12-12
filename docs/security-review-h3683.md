# Säkerhetsgranskning H3.6.83 — oberoende genomgång av H3.6.38–H3.6.82

Datum: 2026-12-08
Granskat: arbetskatalogen **som den är**, inklusive ej committade ändringar
(13 modifierade + 19 nya filer, HEAD `c72d276c6641cca9e14f0a34012794a239e051af`,
gren `freebuff/b0f6b58479e422bec89a1c25`).

Metod: manuell kodgranskning av autentisering, sessioner, auktorisering, CSRF,
proxy, SQLite/WAL, avstängning, backup/återställning, betalningar, AI, uppladdningar,
hemligheter och loggning. Kompletterad med två riktade testkörningar
(`node tests/security/production-config.test.mjs` → **60 PASS / 0 FAIL**).
Ingen full testsvit kördes (annan process använde CPU:n).

**Ingen extern penetrationstestning har utförts.** Se avsnittet i slutet för
föreslagen omfattning.

---

## Sammanfattning

| Allvarlighetsgrad | Antal |
|---|---|
| CRITICAL | 0 |
| HIGH | 0 |
| MEDIUM | 3 |
| LOW | 3 |
| INFORMATIONAL | 8 |

Inga kritiska eller höga brister hittades i autentisering, behörighet, CSRF,
proxyspårning, SQLite/WAL, avstängning eller backup/återställning. De tre
MEDIUM-fynden gäller **informationsläckage vid lösenordsåterställning**, **val av
AI-leverantör i drift** och **minnesbelastning vid samtidiga uppladdningar** —
ingen av dem ger åtkomst till andra användares data.

---

## Fynd

### M-01 — Lösenordsåterställning avslöjar om ett konto finns (tids- och svarsorakel)

**Allvarlighetsgrad:** MEDIUM (informationsläckage / kontouppräkning)
**Plats:** `server/index.mjs:1653-1686` (särskilt `:1677` `await sendMail(...)` och
`:1673`/`:1685` `delivery`), `server/mailer.mjs:18-34`.

**Beskrivning.** `forgotPassword` svarar med samma JSON-body oavsett om adressen
finns, men för ett **befintligt** konto `await`:ar den HTTP-anropet till Resend
(`sendMail` → `fetch('https://api.resend.com/emails')` med 10 s timeout) innan
svaret skickas. För en **okänd** adress görs inget nätanrop alls.

**Angreppsscenario.** En angripare mäter svarstiden för `POST /api/auth/forgot`
mot en lista adresser. Befintliga konton svarar först efter Resends svarstid
(typiskt 50–300 ms, vid problem upp till 10 s); okända adresser svarar på några
millisekunder. Därmed kan ett konto bekräftas utan lösenord. Ett andra, svagare
orakel: `delivery` blir `'unconfigured'` för ett befintligt konto när utskicket
misslyckas, men `'email'` för en okänd adress (eftersom ingen sändning försöks).

**Varför det spelar roll.** Inloggningen är noggrant tidsutjämnad (450 ms golv,
`server/auth.mjs:120-148`, uppmätt 452 ms för både okänt konto och fel lösenord i
H3.6.73). Samma skydd saknas i återställningsflödet, som är den enklaste vägen
till samma information. Frekvensbegränsningen (`forgot:ip` 20/h, `forgot:email`
3/15 min) saktar ner men stoppar inte uppräkning över tid och över flera IP:n.

**Säker åtgärd (rekommenderad).**
1. Skicka mejlet utan att invänta nätverket: skapa token synkront, anropa
   `sendMail(...).then(...).catch(...)` (fire-and-forget med loggning) och svara
   direkt. Servern är en långlivad Node-process (H3.6.74), så ett icke inväntat
   löfte avbryts inte.
2. Gör `delivery` oberoende av om kontot finns: `delivery: mailConfigured() ? 'email' : 'unconfigured'`.
3. Valfritt: behåll en liten konstant fördröjning (t.ex. 50 ms) så att även
   databasskillnaden (token-skrivning) döljs.

**Kvarstående rest efter åtgärd:** några millisekunders skillnad från
databasskrivningen. Det är acceptabelt; nätanropet är den dominerande kanalen.

**Bevis.** Kodvägsanalys. Ingen live-mätning har gjorts: `mailer.mjs` har en fast
värd (`api.resend.com`) och ingen sandboxnyckel finns, och inga förfrågningar får
skickas till tredje part utan tillstånd. Skillnaden är strukturell (nätanrop vs
inget nätanrop) och syns direkt i `forgotPassword`/`sendMail`.

---

### M-02 — AI-leverantör kan i drift bli en extern gratistjänst utan beslut eller avtal

**Allvarlighetsgrad:** MEDIUM (dataskydd / barns uppgifter)
**Plats:** `server/ai.mjs:31-34` (`activeProvider()` faller tillbaka på
`pollinations` när `GROQ_API_KEY` saknas), `server/ai.mjs:14-20`,
`server/index.mjs:100-190` (produktionskontrollen ställer inget krav på AI).

**Beskrivning.** Om `AI_PROVIDER` är osatt och `GROQ_API_KEY` saknas används
`text.pollinations.ai` automatiskt. Det kräver ingen nyckel, ingen registrering
och inget personuppgiftsbiträdesavtal. Chatttext, uppladdat material (upp till
`materialChars`) och profilkontext skickas dit.

**Angreppsscenario.** Ingen angripare behövs: en produktionssättning utan
`GROQ_API_KEY` skickar automatiskt elevers frågor, bifogat studiematerial och
årskursinfo till en tredjepart utan avtal, utanför organisationens kontroll och
utan att någon har fattat beslutet. Det är en regelefterlevnadsrisk (GDPR art. 28
och 32, barns uppgifter), inte en intrångsväg.

**Säker åtgärd.** Kräv ett uttryckligt val i produktion, t.ex. i
`validateProductionConfig`: `AI_PROVIDER` måste vara satt och får inte vara
`pollinations` när `NODE_ENV=production`; alternativt kräv `GROQ_API_KEY` (eller
`OPENAI_API_KEY` med `AI_PROVIDER=openai`). Utan val ska AI vara avstängt
(`AI_NOT_CONFIGURED`) i stället för att tyst använda en gratistjänst. Dokumentera
leverantören i dataskyddsdokumentationen.

---

### M-03 — Samtidiga uppladdningar buffras obegränsat (25 MiB × N i minnet)

**Allvarlighetsgrad:** MEDIUM (tillgänglighet, autentiserad användare)
**Plats:** `server/index.mjs:83` (`MAX_BODY = 25 MiB`), `:5963`
(`readBody(req, isUpload ? MAX_BODY : jsonLimit)`), `:2786` (`uploadMaterial`).

**Beskrivning.** Hela uppladdningskroppen läses in i minnet (`chunks` + base64-
sträng + `Buffer.from(data,'base64')`), alltså cirka 25 MiB JSON + 15 MiB buffer
per pågående förfrågan. `UPLOAD_LIMIT_PER_HOUR` (20/timme) räknar **försök**, inte
samtidighet, och det finns ingen global samtidighetsgräns för uppladdningar
(motsvarande `authBodyBudget` finns bara för auth-vägar).

**Angreppsscenario.** Ett inloggat föräldrakonto (gratis) skickar 20 samtidiga
`POST /api/uploads` med 25 MiB kroppar: cirka 500–800 MB buffras samtidigt på en
server med 3–4 GB RAM. Upprepas det från två konton kan processen få slut på
minne och dö — en otillgänglighetsattack som kräver ett konto, inte ett intrång.

**Säker åtgärd.** Inför en liten samtidighetsgräns för uppladdningskroppar
(t.ex. 2–4 per process, återanvänd mönstret från `auth-body-budget.mjs` med 503 +
`Retry-After`), och/eller sänk `MAX_BODY` för `/api/uploads` till strax över
base64-gränsen för 15 MiB (≈ 20,1 MiB + marginal) i stället för 25 MiB. Behåll
15 MiB-gränsen för den avkodade filen.

---

### L-01 — Kontoutelåsning: fem felaktiga lösenord låser ett känt konto i 15 minuter

**Allvarlighetsgrad:** LOW (tillgänglighet)
**Plats:** `server/index.mjs:1588-1601` (`guardLocked(ctx, accountKey, …)`,
`recordFailure(accountKey, { limit: 5, windowMs: 15 * 60_000 })`).

**Scenario.** Den som känner till en e-postadress kan skicka fem felaktiga
lösenord och därmed spärra kontot i 15 minuter; upprepas spärren så länge
angriparen vill. Offret kan inte logga in ens med rätt lösenord under spärren.

**Bedömning.** Spärren är avsiktlig och tidsbegränsad (ingen permanent
utelåsning), och den kräver att adressen är känd. Det är en vanlig avvägning
mot brute force.

**Åtgärd (om ni vill minska risken).** Låt spärren gälla per (konto, källa) i
stället för per konto globalt, eller inför gradvis fördröjning (1 s, 2 s, 4 s …)
i stället för hård 429 efter fem försök. Behåll den globala räknaren som ett
larm, inte som spärr.

---

### L-02 — IP-spärr kan stänga ute en hel skola/NAT i 15 minuter

**Allvarlighetsgrad:** LOW (tillgänglighet)
**Plats:** `server/index.mjs:1590,1600` (`login:ip`, 50 misslyckanden/15 min).

**Scenario.** Bakom en gemensam utgående adress (skola, bibliotek, mobiloperatör)
räcker 50 misslyckade inloggningar under 15 minuter — från vem som helst på
samma adress — för att alla på adressen får 429. Det kan inträffa av misstag
(glömda lösenord i en klass) eller utlösas medvetet av en elev.

**Åtgärd.** Höj gränsen per IP (t.ex. 200/15 min) och behåll den lägre gränsen
per konto, eller räkna bara misslyckanden per (IP, konto) och låt en lyckad
inloggning nollställa IP-räknaren (den senare görs redan för kontoräknaren).

---

### L-03 — Legacy-hash ger mätbar tidsskillnad vid lyckad inloggning

**Allvarlighetsgrad:** LOW (informationsläckage)
**Plats:** `server/auth.mjs:198-220` (`rehashAfterLogin`), `server/index.mjs:1609`.

**Beskrivning.** Vid lyckad inloggning med en äldre hash (`salt:hash`, N=2^14)
skrivs hashen om till N=2^17 **efter** verifieringen. I H3.6.73-mätningen
(30 prover per scenario, HTTP-nivå) tog ett legacy-konto med rätt lösenord
P50 819 ms mot 470 ms för ett konto med aktuell hash och 452 ms för okänt konto.

**Bedömning.** Skillnaden avslöjar bara att kontot hade en äldre hash, och bara
för den som redan kan lösenordet. Det är **inte** en kanal för kontouppräkning:
okänt konto och fel lösenord ligger på samma 452 ms oavsett hashformat.

**Åtgärd (valfri).** Om ni vill jämna ut även lyckade inloggningar: mät golvet
över hela inloggningsvägen (verifiering + eventuell omskrivning + session) i
stället för bara över verifieringen. Kostar cirka 350 ms extra för legacy-konton
under övergångsperioden.

---

### I-01 — `Sec-Fetch-Site: none` godkänns utan att Origin jämförs

**Plats:** `server/index.mjs:516-527`.

`sameOrigin()` returnerar `true` direkt för `same-origin` och `none` innan
Origin/Referer jämförs. `Sec-Fetch-*` kan inte sättas av en annan sajts
JavaScript, så en cross-site-sida kan inte producera `none`; en icke-webbläsare
som sätter headern har ändå inget offerts cookie. Ingen sårbarhet, men
försvarsdjupet blir starkare om Origin jämförs när den finns, även för `none`.
Rekommendation: flytta `none`-genvägen efter Origin-kontrollen.

### I-02 — Statisk filsökväg kontrolleras med `startsWith(PUBLIC_DIR)`

**Plats:** `server/index.mjs:4988-4993`.

Prefixkontrollen skulle godkänna en systerkatalog som heter `public-…`.
Det är inte exploaterbart i dag: `pathname` kommer från WHATWG-URL:en, som
normaliserar bort `.`/`..` (även procentkodade), och det finns ingen syster till
`public/` med den prefixen. Rekommendation: `path.relative(PUBLIC_DIR, filePath)`
och avvisa värden som börjar med `..` eller är absoluta.

### I-03 — Registrering avslöjar att en adress finns (409)

**Plats:** `server/index.mjs:1546,1554`.

`EMAIL_TAKEN` är nödvändigt för ett användbart registreringsflöde och begränsas
av 10 försök/10 min per IP. Kvarstår som uppräkningskanal i långsam takt.
Rekommendation: behåll som nu, men överväg samma svar som vid lyckad registrering
plus verifieringsmejl ("om adressen är ledig har vi skickat ett mejl") om ni
senare vill stänga kanalen helt.

### I-04 — Tillståndsändrande GET (`/api/auth/verify`)

**Plats:** `server/index.mjs:4839`, `:1709-1714`.

Länken i mejlet marknadsför e-postadressen som verifierad via GET. Utan giltig
token (64 hex, SHA-256-lagrad, engångs, 48 h) gör anropet inget, och appens
hashrouter skickar inte token i Referer till andra origin. Rekommendation:
behåll om ni accepterar mejlkonventionen, annars byt till POST från en
bekräftelsesida.

### I-05 — `PRAGMA synchronous` är inte satt (SQLite-standard = FULL)

**Plats:** `server/db.mjs:255-292`.

Varje commit fsyncar WAL på huvudtråden. I den här miljön uppmättes p95 21 ms
(boende) och 30 ms under last — inget problem. På långsam delad disk kan en
fsync fördröja event-loopen. Rekommendation: behåll FULL som standard (starkast
durabilitet) och dokumentera att `synchronous=NORMAL` är ett medvetet
durabilitetsval om latensen blir ett problem i drift.

### I-06 — Frekvensräknarna faller tillbaka på processminne vid DB-fel

**Plats:** `server/rate-limit.mjs:38-46, 190-215`.

Om SQLite-lagret kastar loggas en varning och räknarna blir processlokala.
Under en DB-störning försvagas alltså gränserna tyst (en gång loggat).
Rekommendation: larma på den loggraden; överväg att neka i stället för att
falla tillbaka när `NODE_ENV=production`.

### I-07 — Sessioner har fast 30-dagarslivstid och roteras inte vid lösenordsbyte

**Plats:** `server/auth.mjs:11, 288, 402`; `destroyAllSessions` används bara av
återställningsflödet.

Det finns ingen "byt lösenord"-endpoint (endast reset), så det finns ingen lucka
i dag. Om en sådan läggs till måste den anropa `destroyAllSessions` och rotera
den aktuella sessionen. Ingen absolut livstid utöver 30 dagar; överväg 90 dagar
som hårt tak.

### I-08 — Ohanterade fel loggas med hela felobjektet

**Plats:** `server/index.mjs:6057, 6069` (`console.error('Unhandled error:', error)`).

Loggningen innehåller stackspår; i värsta fall kan ett felmeddelande bära med
sig användarinmatad text. Inga tokens, lösenord eller e-postadresser loggas i
någon granskad loggrad (se "Verifierade kontroller"). Rekommendation: logga
`error?.stack` men sanera kända fält, eller logga bara kod + stack.

---

## Verifierade kontroller (inga fynd)

### Lösenord och tidsutjämning
- scrypt N=2^17, r=8, p=1, 64-byte nyckel, slumpat 16-byte salt, parametrar
  inbäddade i hashen (`server/auth.mjs:24-30, 88-93`).
- Legacy-format verifieras och uppgraderas vid lyckad inloggning
  (`auth.mjs:104-112, 198-220`).
- Tidsgolv 450 ms i scrypt-kön, med ett dummy-hash av **målkostnad** för okända
  konton (`auth.mjs:120-151`). H3.6.73-mätning: okänt konto P50 452 ms, fel
  lösenord 452 ms, rätt lösenord 470 ms — ingen kontouppräkning.
- `timingSafeEqual` för både lösenordshash och sessionstoken
  (`auth.mjs:114-118, 322-335`).
- Rehash-race stängs av `createSessionIfPasswordUnchanged` (IMMEDIATE-transaktion
  som jämför hashen) och `rehashPasswordIfUnchanged` (`WHERE password_hash = ?`)
  (`auth.mjs:196-205, 300-330`).

### Sessioner
- 32 byte slumpad token, lagras endast som SHA-256; uppslag kräver exakt
  64 hex-tecken (`auth.mjs:280-335`).
- Utgångna sessioner raderas vid uppslag; cookie `HttpOnly; SameSite=Lax;
  Path=/`, `Secure` när anslutningen är HTTPS eller proxyn anger https
  (`auth.mjs:370-405`).
- Produktionskontrollen vägrar `COOKIE_SECURE=0`, `SameSite=None`,
  `COOKIE_PARTITIONED=1`, saknad `APP_ORIGIN` och `TRUST_CF_CONNECTING_IP=1`
  (`index.mjs:100-190`).
- Barnläget roterar sessionstoken vid byte och kräver förälderns lösenord för
  att lämna läget (`index.mjs:3735-3785`).

### Auktorisering
- Alla 34 `/api/admin/*`-rutter är `parentOnly: true` **och** anropar
  `requireAdmin(ctx)` (skriptkontroll: 34/34, 0 utan kontroll) — barnläge kan
  inte nå admin.
- `/api/uploads*`, `/api/admin*`, `/api/parent/children*` är `parentOnly`.
- Uppladdningar, chatt, historik och materialfrågor filtreras alltid på
  `user_id` respektive `learner_kind`/`learner_id`; barn ser aldrig förälderns
  filer eller historik (`index.mjs:2593, 2669, 2734-2900`).
- `resolveLearner` verifierar `children.parent_user_id = user.id` och nekar en
  session som pekar på ett försvunnet/främmande barn (`index.mjs:1200-1235`).
- `assertUserActive`/`assertLearnerActive` kontrollerar sessionen igen efter
  `await` (AI/betalning) innan något skrivs.
- Uppladdade filers sökväg kontrolleras med
  `startsWith(STORAGE_DIR + path.sep)` vid läsning, skrivning och radering.

### CSRF, Host och proxyspårning
- Alla icke-GET mot `/api/*` passerar `sameOrigin()` + JSON-krav
  (`index.mjs:5929-5945`); `Origin` jämförs med `Host`/`X-Forwarded-Host`,
  annars `Referer`, annars krävs `X-Requested-With: studyreward` för
  cookie-autentiserad JSON (`index.mjs:516-556`).
- `Host` valideras med strikt regex innan något annat; absolut URL i
  request-target, kontrolltecken och trasig procentkodning avvisas
  (`index.mjs:540-590`); 30 attacker i följd och serveröverlevnad täcks av
  `tests/security/host-header.test.mjs`.
- XFF läses från höger enligt `TRUST_PROXY_HOPS` (1–5), endast med
  `TRUST_PROXY=1`; `CF-Connecting-IP` används aldrig som nyckel
  (`rate-limit.mjs:250-314`). Spoofade prefix, påhittade XFF-värden och
  `CF-Connecting-IP` ger inga extra platser (testat i
  `production-config.test.mjs` och `slow-body-budget.test.mjs`).
- Säkerhetsrubriker: CSP utan inline-script, `nosniff`, `Referrer-Policy`,
  `X-Frame-Options`/`frame-ancestors`, HSTS endast över HTTPS
  (`index.mjs:300-330`).

### Kroppsgränser och slow-body
- 16 KiB för auth, 1 MiB JSON, 25 MiB uppladdning (15 MiB fil), 1 MiB webhook;
  413/408/415 stänger anslutningen efter svaret (`index.mjs:5935-6060`).
- Auth-body-budget 64/48/4 med 503 + `Retry-After` och release i `finally`
  (`server/auth-body-budget.mjs`, 46 kontroller i
  `tests/security/slow-body-budget.test.mjs`).
- `readBody` hanterar FIN före `end` utan att tappa en komplett kropp och utan
  att lämna en upptagen budgetplats (`index.mjs:420-440`).

### SQLite, WAL och datafiler
- `busy_timeout=5000`, WAL, `secure_delete=ON`, `journal_size_limit=16 MiB`,
  `wal_autocheckpoint=256`, `foreign_keys=ON` (`db.mjs:255-292`).
- Datakatalogen måste vara explicit och under `TMPDIR` utanför servern;
  `NODE_ENV` måste vara känt före migrering; filidentitet verifieras via
  `/proc/self/fd` när det finns (`db.mjs:20-140`, `db-guard.mjs`).
- Filrättigheter 0600/0700 sätts vid start, backup och återställning.
- Kontoradering checkpointar WAL efter commit så att raderat innehåll inte
  ligger kvar (`auth.mjs:470-500`).

### Avstängning
- Lyssnaren stängs först, sedan töms HTTP, sedan bakgrundsjobb, därefter
  WAL-checkpoint och `db.close()` (`server/shutdown.mjs`).
- Transaktion pågår → anslutningen stängs inte, exit 1; checkpoint busy → exit 1
  men databasen stängs ändå; andra signalen → omedelbar exit 1.
- `keepAliveTimeout = 1` under tömning stänger sockets som blir lediga efter
  `closeIdleConnections()` (H3.6.73-fixen), verifierat med 40 kontroller.

### Backup och återställning
- Backup skapas med `VACUUM INTO` (aldrig `cp` av db/wal), `uploads.tar.gz` och
  `SHA256SUMS` (`scripts/backup-lib.mjs:600-700`).
- Kopian kontrolleras med `integrity_check`, `foreign_key_check`, tabell- och
  kolumnkontroll samt en genomsökning efter **råa sessionstoken** (0 tillåtna)
  (`backup-lib.mjs:655-700`).
- `verifyBackup` är read-only och avvisar tar-poster med `..` eller absolut
  sökväg, och jämför arkivinnehåll mot databasens `file_path`
  (`backup-lib.mjs:505, 560`).
- Återställning stagingas i `staging/`, kontrollerar `lstat` (vanlig fil, inte
  symlink), behåller `previous/` och sätter 0600/0700 (`scripts/restore.mjs:358,
  381, 487, 619-632, 750-890`).
- Låsfil hindrar samtidig backup och återställning (`backup-lib.mjs:167-231`).

### Betalningar och webhooks
- Stripe-signaturen verifieras som HMAC-SHA256 över `"<t>.<raw body>"` med
  `timingSafeEqual`, 300 s tolerans och stöd för flera `v1`-signaturer under
  nyckelrotation (`index.mjs:5090-5117`).
- Endast misslyckade signaturförsök räknas, och en giltig leverans nollställer
  räknaren, så Stripes egna retries blockeras inte (`index.mjs:5025-5060`).
- Händelser dedupliceras (`stripeEventSeen`/`recordStripeEvent`), belopp och
  order bindning verifieras, och en misslyckad behandling ger 500 så att Stripe
  levererar om (`index.mjs:5118-5132`). Outboxen är atomisk och har
  dead-letter (tester: `outbox-atomic`, `outbox-dead-letter`,
  `outbox-subscription-ordering`).
- Svix används via officiell SDK med nyckeln endast på servern och
  deterministiska `eventId` för idempotens (`server/webhooks.mjs`).

### AI-dataisolering
- Nyckeln läses endast från `process.env` på servern och skickas aldrig till
  klienten (`server/ai.mjs:44-50`).
- Kontexten byggs av `chat_messages` filtrerat på `learner_kind`/`learner_id`,
  bilagor filtreras på `user_id`, och barnläget får inga bilagor alls
  (`index.mjs:2621-2680`).
- Kvoten reserveras atomiskt och släpps i `finally` (`assertAiAllowance`,
  `releaseAiUsage`).

### Uppladdningar
- Tillåten MIME **och** filändelse, plus signaturkontroll av innehållet
  (PNG/JPEG/WebP/PDF/ZIP-baserade Office) (`index.mjs:200-240, 2800-2830`).
- 15 MiB per fil, 100 filer/200 MB per konto, 20 uppladdningar/timme, kvot
  kontrollerad igen i samma transaktion som raden skrivs.
- Lagras som `<user-id>/<uuid>.<kind>`; serveras med typ från den validerade
  kinden, `nosniff` och `Cache-Control: private, no-store`; filnamn saneras för
  CR/LF och citattecken i `Content-Disposition`.

### Loggning och hemligheter
- Inga loggrader innehåller lösenord, sessionstoken, reset-token, rå e-postadress
  eller cookie/Authorization. Mejlutskick loggar endast HTTP-status; Stripe
  loggar händelsetyp, event-id och orderreferens (`index.mjs:5246`).
- Alla hemligheter läses från `process.env`; inga nycklar i repo, klientkod
  eller loggar. `.env`-filer ingår inte i sökningen och har inte lästs.

---

## Begränsningar

- Ingen extern penetrationstestning, ingen lasttestning och ingen
  produktionsmiljö har använts.
- M-01 kunde inte mätas live (ingen sandboxnyckel och inga förfrågningar får
  skickas till tredje part); fyndet vilar på kodvägen.
- Granskningen är statisk läsning av den nuvarande arbetskatalogen. Dynamiska
  egenskaper som faktisk Resend-latens, Cloudflare-beteende och
  produktionsdiskens fsync-latens har inte uppmätts.
- Endast `tests/security/production-config.test.mjs` kördes (60 PASS / 0 FAIL).
  Resterande svit verifieras i H3.6.84.

## Föreslagen omfattning för extern penetrationstestning

1. Svart låda mot staging med riktig proxy (Cloudflare + Node) och HTTPS.
2. Kontouppräkning och tidsorakel: login, register, forgot, reset (minst 500
   prover per scenario).
3. Sessioner och CSRF: cookie-scope, SameSite-beteende, fixation, rotation vid
   barnläge, cross-site-formulär och `fetch` med/utan `Origin`.
4. Behörighetsgränser: IDOR mot `/api/uploads/:id`, `/api/study/*`,
   `/api/parent/children/:id`, admin-rutter i barnläge.
5. Slow-body/DoS: långsamma auth-kroppar, många källor, stora uppladdningar,
   webhook-spam (med skriftligt tillstånd och rate limit-mätning).
6. Betalningar: webhook-replay, signaturrotation, dubbelleverans, manipulerat
   belopp (Stripe testläge).
7. Backup/återställning: manipulerat arkiv, symlink i backupkatalog, avbruten
   återställning.
8. Granskning av hemlighetshantering och loggar i staging (PII/secret-scan).

## Reproduktion av det som kördes

```
node tests/security/production-config.test.mjs     # 60 PASS, 0 FAIL
```

## Åtgärdsstatus (revision efter granskningen)

Uppdaterad i samma arbetskopia, utan commit. Alla tre MEDIUM-fynden är åtgärdade
och verifierade; inga HIGH/CRITICAL fanns.

| ID | Status | Ändring | Verifiering |
|---|---|---|---|
| M-01 | **Åtgärdad** | `server/index.mjs` `forgotPassword`: mejlet skickas utan att inväntas (`sendMail(...).catch(() => {})`, samma mönster som `sendVerificationEmail`), och `delivery` speglar bara konfigurationen, aldrig om adressen finns eller om utskicket lyckades | `tests/auth/registration.test.mjs` 19 PASS; `tests/security/production-config.test.mjs` 60 PASS; kodgranskning av den enda kvarvarande skillnaden (tokenrader, ~1–2 ms, under nätverksjitter) |
| M-02 | **Åtgärdad** | `server/ai.mjs` `activeProvider()`: i produktion returneras `none` utan `AI_PROVIDER`/nyckel, så ingen implicit tredjepart används; `aiStatus()` har egen etikett/meddelande; `vision`/`freeTier` härleds per leverantör. `deploy/env.production.example` och README dokumenterar | Produktionsstart utan AI-variabler: `ai={available:false, provider:"none"}`, `POST /api/chat` → **503 `AI_NOT_CONFIGURED`** och inget nätverksanrop; `AI_PROVIDER=pollinations` → `available:true` |
| M-03 | **Åtgärdad** | Ny `server/upload-body-budget.mjs` (3 samtidiga / 2 per källa, `UPLOAD_BODY_MAX_CONCURRENT`, `UPLOAD_BODY_MAX_PER_SOURCE`), kopplad före kroppsläsning i `server/index.mjs`, release i `finally`, `503 SERVICE_BUSY` + `Retry-After: 3` + stängd anslutning, tom budget loggas vid avstängning | `tests/security/upload-body-budget.test.mjs` **20 PASS**: globalt tak, per-källa-tak, idempotent release, 503-väg, återhämtning efter avbrott, tom budget vid shutdown |
| L-01/L-02 | **Accepterad risk** | Per-konto 5 misslyckade försök/15 min kan låsa ett känt konto; per-IP 50/15 min kan låsa en skola bakom NAT. Båda är medvetna skydd mot gissningsattacker. Rekommendation kvar: räkna per (konto, källa) eller backoff om drift visar problem | Ingen ändring; dokumenterat i `docs/incident-response.md` |
| L-03 | **Accepterad** | Legacy-hash + rätt lösenord ~350 ms långsammare (engångs-rehash); avslöjar bara hashens ålder för den som redan har lösenordet | H3.6.73-mätningen (819 vs 470 ms P50) |
| INFO | **Dokumenterade** | `Sec-Fetch-Site: none` före Origin (webbläsare kan inte förfalska headern), `startsWith(PUBLIC_DIR)` (inte utnyttjbar), 409 vid registrering (produktval), `synchronous` osatt (FULL), minnesfallback för rate limit, 30-dagarsessioner utan lösenordsbyte, hela fel loggas | Se respektive fynd i rapporten |
