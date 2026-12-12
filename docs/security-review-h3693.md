# H3.6.93 – De sju låga fynden: beslut och bevis

Senast uppdaterad: 2026-12-08

Detta dokument stänger de sju LOW-fynd som H3.6.92 lämnade öppna. Varje fynd
har ett beslut: **ÅTGÄRDAT** (kod och test finns) eller **ACCEPTERAT**
(medvetet kvar, med skrivet skäl och kvarvarande risk). Inget tröskelvärde i en
befintlig kontroll har sänkts.

Kör beviset med:

```bash
node tests/security/h3693-fixes.test.mjs
```

## Sammanfattning

| # | Fynd | Beslut | Bevis |
| --- | --- | --- | --- |
| 1 | Känd e-post låses i 15 min efter 5 fel | ACCEPTERAT | `tests/security/login-rate-limit.test.mjs` (11 PASS) |
| 2 | Session 30 dagar utan tomgångssgräns | ÅTGÄRDAT | `h3693-fixes` LOW-2 (9 kontroller) |
| 3 | Registrering avslöjar e-post via 409 | ACCEPTERAT | `tests/security/low-findings.test.mjs`, `production-config` |
| 4 | PDF/DOCX serveras inline utan sandbox-CSP | ÅTGÄRDAT | `h3693-fixes` LOW-4 (6 kontroller) |
| 5 | `X-Forwarded-Host` påverkar CSRF-hostmatchningen | ÅTGÄRDAT | `h3693-fixes` LOW-5 (3 kontroller) |
| 6 | Felkonfigurerad `APP_ORIGINS` kan vidga förtroendet | ÅTGÄRDAT | `h3693-fixes` LOW-6 (7 kontroller) |
| 7 | Svix feltext visas för admin via outboxen | ÅTGÄRDAT | `h3693-fixes` LOW-7 (4 kontroller) |

## 1. Kontospärr efter fem fel – ACCEPTERAT

**Risk:** en angripare som känner till en adress kan låsa kontot i upp till
15 minuter med fem felaktiga lösenord (availability).

**Varför den inte ändras:** spärren är den enda åtgärden som stoppar gissning
mot ett enskilt konto. Att höja gränsen eller låta ett korrekt lösenord passera
spärren vore att sänka en säkerhetströskel, och det är uttryckligen inte
tillåtet i denna uppgift. Skadan är begränsad:

- spärren gäller bara **nya inloggningar**; sessioner som redan finns fortsätter
  att fungera,
- fönstret är 15 minuter och räknas från första felet – det förlängs inte av
  fler försök (spärrade försök räknas inte),
- en lösenordsåterställning häver spärren (`resetLimit` i `resetPassword`), så
  ägaren kan alltid komma tillbaka,
- per IP gäller dessutom 50 fel per 15 minuter, så en angripare kan inte låsa
  många konton från en adress utan att själv spärras,
- känd och okänd adress får identiskt svar och identisk svarstid.

**Kvarvarande risk:** låg. Rekommendation om kravet ändras: gör spärren
progressiv (t.ex. 1, 2, 5, 15 min) i stället för att höja antalet försök.

## 2. Sessionens livslängd – ÅTGÄRDAT

**Fynd:** sessionen levde i 30 dagar utan tomgångsgräns, så en stulen eller
kvarglömd token var giltig även om kontot aldrig användes.

**Ändring (`server/auth.mjs`):**

- **tomgångstak 14 dagar** (`SESSION_IDLE_DAYS`, 1–30, standard 14). Fönstret
  förnyas när sessionen används, men bara när halva fönstret är förbrukat – en
  aktiv klient kostar alltså ungefär en skrivning per vecka, inte en per anrop,
- **absolut tak 30 dagar** från `created_at`, även om sessionen används flitigt,
- en session som passerat något av taken **raderas** vid första användning,
- cookiens `Max-Age` är kvar på 30 dagar; servern är alltid den som avgör.

**Test:** `h3693-fixes` LOW-2 visar 14-dagarsfönstret, förlängningen vid
aktivitet, att en utgången session ger 401 och raderas, att det absoluta taket
gäller, och att `SESSION_IDLE_DAYS=1` styr fönstret.

**Kvarvarande risk:** en stulen token kan användas i upp till 14 dagar om
angriparen använder den kontinuerligt, och i högst 30 dagar totalt. HTTPS,
HttpOnly och Secure-cookien är fortsatt det viktigaste skyddet.

## 3. 409 EMAIL_TAKEN vid registrering – ACCEPTERAT

**Risk:** svaret avslöjar att en e-postadress har ett konto (enumeration).

**Varför den inte ändras:** ett generiskt svar kräver att registreringen skickar
ett mejl till den befintliga adressen och att det nya kontot inte får en
session direkt. Det vore en stor ändring av inloggningsflödet med nya
kvarvarande risker (mejl levereras inte alltid, användaren fastnar), och
fyndet är LOW. Nuvarande skydd:

- registrering är begränsad till **10 konton per IP och 10 minuter**,
- svaret innehåller ingen annan uppgift än att adressen finns,
- inloggning och lösenordsåterställning avslöjar inget (identiskt svar).

**Kvarvarande risk:** låg. Den som vill kan med ett konto per försök prova
adresser långsamt; det ger bara "adressen finns", inte åtkomst.

## 4. PDF/DOCX inline och CSP-sandbox – ÅTGÄRDAT

**Fynd:** alla filer serverades med `Content-Disposition: inline`, så en PDF
eller DOCX kunde renderas i appens ursprung. En PDF med inbäddat skript är en
känd väg till skriptkörning i webbläsarens PDF-visare.

**Ändring (`server/index.mjs`, `uploadFile`):**

- bara **bilder** (`png`, `jpg`, `webp`) serveras `inline`,
- PDF, DOCX, PPTX, text och markdown serveras som `attachment`,
- varje filsvar bär `Content-Security-Policy: default-src 'none'; sandbox`,
  så en webbläsare som ändå renderar innehållet kör det i ett ogenomskinligt
  ursprung utan skript och utan nätverk,
- `X-Content-Type-Options: nosniff` och `Cross-Origin-Resource-Policy:
  same-origin` finns kvar respektive läggs till.

**Test:** `h3693-fixes` LOW-4 kontrollerar bild (inline + sandbox), PDF och
DOCX (attachment + sandbox) samt nosniff.

**Beteendeändring:** en PDF laddas nu ner i stället för att öppnas i fliken.
Det är avsiktligt.

## 5. `X-Forwarded-Host` i CSRF-kontrollen – ÅTGÄRDAT

**Fynd:** `sameOrigin` godkände ett `Origin` om värdet matchade antingen
`Host` **eller** `X-Forwarded-Host`. Headern kan komma från klienten, så en
förfalskad `X-Forwarded-Host` kunde godkänna ett främmande `Origin`.

**Ändring (`server/index.mjs`, `sameOrigin`):** bara `Host` är betrodd som
standard. `X-Forwarded-Host` läggs till i mängden **endast** när värdet finns i
den uttryckligen konfigurerade `APP_ORIGINS`-listan. En proxy som skriver om
`Host` måste alltså ange sin publika värd i `APP_ORIGINS` – då är förtroendet
ett medvetet konfigurationsbeslut, inte något klienten styr.

**Test:** `h3693-fixes` LOW-5 visar att samma ursprung fungerar, att en
konfigurerad extravärd fungerar, och att `Origin: evil.test` +
`X-Forwarded-Host: evil.test` (även med matchande `Referer`) ger 403.

## 6. `APP_ORIGINS` kunde vidga förtroendet – ÅTGÄRDAT

**Fynd:** varje post i `APP_ORIGINS` blev en betrodd värd, även `*`, en post
med sökväg, en post med inloggningsuppgifter eller en `http`-adress i drift.

**Ändring (`server/origin.mjs`, `parseExtraOriginHosts`):**

- posten måste vara en ren värd med valfri port: ingen sökväg, query, fragment
  eller inloggningsuppgift,
- jokertecken avvisas,
- `https` krävs i drift (`http` tillåts bara utanför drift, t.ex. localhost),
- mallens `app.example.com` avvisas,
- högst 20 poster,
- i drift **stoppar en ogiltig post serverns start** i stället för att tyst
  ignoreras; utanför drift loggas en varning och posten ignoreras.

**Test:** `h3693-fixes` LOW-6 har sju kontroller (giltig, jokertecken, sökväg,
inloggningsuppgifter, `http` i drift, malladress, localhost i utveckling).

## 7. Svix feltext till admin – ÅTGÄRDAT

**Fynd:** `outbox.mjs` sparade `String(error.message)` i `last_error`, och
`outboxOperatorRows` visar fältet för en administratör. Providerns meddelande
kan innehålla endpoint-adresser, interna värdnamn eller delar av en nyckel.

**Ändring:** ny modul `server/outbox-error.mjs` översätter felet till en kort
kod: `SVIX_HTTP_<status>`, `SVIX_TIMEOUT`, en känd versal kod eller
`SVIX_ERROR`. Ingen text från providern sparas. `REDAN_LEVERERAD` (409) är
oförändrat, liksom retry-, lease- och dead-letter-logiken.

**Test:** `h3693-fixes` LOW-7 prövar fyra felformer, och en statisk kontroll
säkerställer att `outbox.mjs` anropar `deliveryErrorCode(error)` och inte
längre sparar `error.message`.

## Nytt fynd i denna granskning – Stripe-nyckelns läge

**Fynd (LOW, hittat i H3.6.93):** en `sk_test_...`-nyckel accepterades i
produktion. Följden är inte en säkerhetsläcka utan en tyst funktionsnedsättning:
inga riktiga betalningar går igenom, och felet syns först när en kund försöker
betala.

**Åtgärd:** `validateProductionConfig` avvisar nu `sk_test_` när
`NODE_ENV=production`, om inte `ALLOW_STRIPE_TEST_KEY=1` är satt. En
staging-miljö som kör produktionsläge måste alltså välja testläget
uttryckligen (`deploy/env.production.example`).

**Test:** `tests/security/production-config.test.mjs` prövar startkontrollen.
Det befintliga fallet med `PAYMENT_RECONCILIATION=off` och en Stripe-nyckel får
fortfarande sitt eget fel först, eftersom den kontrollen ligger före. H3.6.94
lade till tre fall: `sk_test_` stoppar starten, `rk_test_` stoppar starten, och
`ALLOW_STRIPE_TEST_KEY=1` släpper förbi nyckeln.

## Funktionsfel som fullsviten avslöjade – ÅTGÄRDAT

Den första fulla körningen i H3.6.93 föll på rökprovets kontroll "timern sparar
tid": `todayMinutes` var 0 trots att 2 minuter just sparats.

**Orsak:** studiedtiden grupperades på `started_at`, medan "idag" räknades fram
ur `new Date()`. Ett pass som börjar 23:58 och slutar 00:01 hamnade därför på
fel dag. Felet syns bara i timmen kring midnatt och var därför inte känt sedan
tidigare.

**Ändring (`server/index.mjs`):** en session tillhör nu den dag den
**avslutades** (`ended_at`, med `started_at` som reserv för äldre rader).
Samma regel används i `timerStats` och i `studyDaysThisWeek`, så siffror och
stapeldiagram alltid pekar på samma dag.

**Test:** `h3693-fixes` har tre kontroller som bygger en rad 23:58–00:01 från
dagens datum och kräver att tiden syns i `todayMinutes`, i diagrammet och i
antalet studiedagar. Testet är oberoende av när det körs.

Ingen tröskel och ingen poängregel ändrades.

## Vad som inte ändrades

- Inget tröskelvärde för inloggning, AI-kvot, uppladdning eller latens har
  sänkts.
- `SameSite`, `HttpOnly`, `Secure`, CSRF-headern och `Sec-Fetch-*`-reglerna är
  oförändrade.
- Ingen ny databaskolumn och ingen migrering: tomgångstaket använder
  `sessions.expires_at` och `sessions.created_at` som redan finns.
