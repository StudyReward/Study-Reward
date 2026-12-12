# Integrationsverifiering – Stripe, Resend, Svix och AI (H3.7.00)

Datum: 2026-12-11. Miljö: utvecklingssandbox, 2 vCPU, inga riktiga nycklar.
Metod: statisk kodgranskning plus de lokala attrapparna i testsviten. Inga
utgående anrop till Stripe, Resend, Svix eller en AI-leverantör gjordes, och
inga nycklar finns i miljön. Alla liveprov är därför **NOT VERIFIED**.

| Integration | Riktning | Status | Kommentar |
| --- | --- | --- | --- |
| Stripe webhook | in | PASS (statiskt) | HMAC-SHA256, 300 s fönster, permanent event-dedupe |
| Stripe API | ut | PASS (statiskt) | 20 s timeout, fail-closed utan nyckel, testnyckel avvisas i drift |
| Resend | ut (e-post) | PASS (statiskt) | https, 10 s timeout, ingen mottagare i logg |
| Resend webhook | – | **FINNS INTE** | Ingen inkommande endpoint, ingen signatur att verifiera |
| Svix webhook | ut | PASS (statiskt) | Idempotent eventId, 10 s timeout, lease, dead-letter |
| Svix webhook | in | **FINNS INTE** | Signaturen verifieras av mottagaren, inte av appen |
| AI | ut | PASS (statiskt) | https/loopback, nyckel bara i Authorization, atomisk kvot |
| Live-prov med sandboxnycklar | – | NOT VERIFIED | Kräver nycklar som inte finns här |

## 0. Gemensamma regler

- Hemligheter ligger bara i `/etc/studyreward/env` (root:root 0600) och läses
  via `env_file`. De skrivs aldrig i `docker-compose.yml`, loggar eller svar.
- Ingen rå webhook-payload sparas. Stripe-händelser sparas som ett event-id och
  en typ; avvikelser sparas som namngivna betalningsfält (avsnitt 1.5).
- Loggdisciplinen finns i `docs/monitoring.md` §3. Inga e-postadresser, tokens,
  `Cookie`/`Authorization`-huvuden eller leverantörstexter loggas.
- Alla tider är UTC. Returfönster och retention räknas i sekunder/dygn.

## 1. Stripe – inkommande webhook

### 1.1 Endpoint och storlek

- `POST /api/webhooks/stripe` (`server/index.mjs:6240`).
- Rå body läses med hård gräns **1 MiB** (`MAX_WEBHOOK_BODY`,
  `server/index.mjs:384`) och tidsgräns **10 s** (`WEBHOOK_BODY_TIMEOUT_MS`,
  `server/index.mjs:458`). Större body ger 413 innan den läses; utebliven body
  ger 408. Båda räknas som misslyckade försök.
- Innehållstypen tolkas inte. Signaturen räknas på exakta bytes, så ingen
  JSON-normalisering får ske före kontrollen.

### 1.2 Fält som koden läser

| Fält | Används till |
| --- | --- |
| `id` | dedupe i `stripe_events`, spårning i logg och granskningsrad |
| `type` | händelseväg; okänd typ ignoreras utan att något aktiveras |
| `created` | sparas på avstämningsposter |
| `data.object` | session, charge eller dispute |
| `data.object.metadata.order_id` | koppling till `payment_orders` |
| `data.object.payment_status` | `paid` krävs för aktivering av checkout |
| `data.object.payment_intent` | koppling till betalning; saknas den aktiveras ingen Premium |
| `data.object.amount_total` / `amount` | beloppskontroll och avstämning |
| `data.object.currency` | valuta på avstämningsposten |
| `data.object.id` | sessions-/charge-id på avstämningsposten |

Händelsetyper som hanteras: `checkout.session.completed`,
`checkout.session.async_payment_succeeded`, `checkout.session.expired`,
`checkout.session.async_payment_failed`, `charge.refunded`,
`charge.dispute.created`, `charge.dispute.updated`, `charge.dispute.closed`
(`server/index.mjs:5740–6111`).

### 1.3 Signatur

- Header: `Stripe-Signature` i formen `t=<unix>,v1=<hex>[,v1=<hex>...]`.
- HMAC-SHA256 över `${t}.${rå body}` med `STRIPE_WEBHOOK_SECRET`
  (`server/index.mjs:5422`). Alla `v1` prövas, så en nyckelrotation bryter inte
  leveransen. Jämförelsen är `crypto.timingSafeEqual`.
- Utan `STRIPE_WEBHOOK_SECRET` svarar endpointen **503
  `WEBHOOK_NOT_CONFIGURED`** och behandlar ingenting.
- Felaktig eller saknad signatur ger **400 `BAD_SIGNATURE`**. Fler än 120
  misslyckade försök per klientadress och 10 minuter ger **429
  `RATE_LIMITED`** (`WEBHOOK_FAILURE_LIMIT`). En giltig leverans nollställer
  räknaren, så Stripes egna återförsök blockeras aldrig.
- Tidsstämpeln avvisas om den avviker mer än **300 s** från serverns klocka
  (**400 `STALE_SIGNATURE`**). Serverns klocka måste därför vara NTP-synkad.

### 1.4 Replay och idempotens

- Tidsfönstret på 300 s stoppar en gammal, avlyssnad leverans.
- `stripe_events.event_id` är primärnyckel (`server/db.mjs:713`). Samma
  event-id behandlas aldrig två gånger, inte ens efter en omstart eller dagar
  senare (`stripeEventSeen`/`recordStripeEvent`, `server/plans.mjs:568–578`).
  En händelse som svarade `retry` sparas inte, så nästa leverans försöker igen.
- Hela övergången – orderstatus, prenumerationsperiod, outbox-rad och
  event-markering – är en databastransaktion. Ett fel rullar tillbaka allt och
  ger **500 `WEBHOOK_RETRY`**, vilket får Stripe att leverera igen.
- Orderns tillståndsmaskin är idempotent: en dubblett ger ingen extra period,
  och en betalning som kommer efter avbrott aktiveras ändå
  (`markOrderPaid`, `server/plans.mjs`).

### 1.5 PII och vad som sparas

- Ingen rå payload, e-postadress, namn eller kortdata sparas från webhooken.
- `stripe_incidents` sparar `event_id`, `event_type`, `session_id`,
  `payment_reference`, `order_id`, `amount_ore`, `currency`, `reason`,
  `event_created_at`, `received_at`, samt hanteringsfälten `status`,
  `resolution_note` och `resolved_by` (`server/db.mjs:722–741`). Ingen av
  kolumnerna innehåller kunddata.
- Loggraden innehåller händelsetyp, event-id, order-id och en orsak – aldrig
  kunddata (`server/index.mjs:5595`).
- Granskningsrader (`stripe_incident_events`) sparar aktör, status och en
  anteckning; ingen betalningspayload.

### 1.6 Retention

- `stripe_events` och `stripe_incidents` har **ingen automatisk radering** i
  koden. De behålls som bevis för idempotens respektive avstämning. Operatören
  måste sätta en egen retention om lagen kräver kortare tid; radering av
  `stripe_events` försvagar idempotensen. Det är en känd kvarstående risk
  (se `docs/security-review-h3700.md`).
- `webhook_outbox` raderas aldrig automatiskt. Levererade rader behålls som
  spår; dead-letter-rader ligger kvar för manuell hantering.
- Dead-letter blockerar samma periods senare rader tills en operatör agerar
  (`server/outbox.mjs`). H3.7.02 lägger till en uttrycklig kastning:
  `POST /api/admin/webhook-outbox/:id/discard` med `{ "reason": "..." }`.
  Endpointen kräver adminroll, gäller bara en rad som är dead-letter (inte
  väntande, inte levererad), sätter `discarded_at` och skriver alltid en rad i
  `webhook_outbox_retries` med resultatet `discarded`. Den kastade raden skickas
  aldrig, kan inte köas om (`409 DISCARDED`) och räknas inte som väntande i
  ordningsspärren – därför kan periodens nästa händelse levereras. Kastningen är
  alltid manuell; inget i kön anropar den. Databasens trigger
  `webhook_outbox_discarded_immutable` stoppar även rå SQL som försöker rensa
  `dead_letter_at` eller sätta `sent_at` på en kastad rad.
- **Rollback efter kastning:** `schema_version` stannar på 5 eftersom kolumnen
  är additiv och NULL-beteendet är oförändrat. En binär före H3.7.02 saknar
  ändå `DISCARDED`-kontrollen i retry. Kör därför inte en sådan binär mot en
  databas där något har kastats; återställ i stället det verifierade yedekten
  från före uppgraderingen. Triggern hindrar visserligen en ny leverans, men
  den äldre listan och sorteringen kan bli fel.
- Retention: H3.7.02 införde ingen automatisk radering. H3.7.04 lägger till
  `scripts/prune-history.mjs`, som är torrkörning som standard och kräver
  `--apply --yes`. Levererade outbox-rader och `stripe_events` är avstängda som
  standard eftersom de skyddar mot dubbelleverans; de slås på med ett
  uttryckligt fönster. H3.7.06 kräver minst **365** dagar för outbox och minst
  **400** dagar för `stripe_events`; kortare värden avvisas utan att något
  raderas. Det är säkerhetsgränser, inte lagkrav. Kastade raders audit raderas
  aldrig automatiskt. Se även
  `--apply --yes` för att radera. Reglerna:
  - `webhook_outbox`: bara levererade rader (`sent_at` satt, ingen
    `dead_letter_at`, ingen `discarded_at`) äldre än 180 dagar. Väntande,
    dead-letter och kastade rader rörs aldrig.
  - `webhook_outbox_retries`: bara rader äldre än 730 dagar vars outbox-rad
    inte längre finns. Audit för en kvarvarande dead-letter- eller kastad rad
    bevaras, eftersom raden då finns kvar.
  - `stripe_events`: äldre än 400 dagar. Det är idempotensskyddet; radera bara
    när Stripe inte längre kan leverera om händelsen.
  - `stripe_incidents`: bara `resolved` och äldre än 730 dagar. `open` och
    `reviewed` bevaras alltid.
  Värdena är driftmässiga förslag, inte juridiska krav, och kan ändras med
  flaggor. Ta en verifierad backup efter en stor radering.

### 1.7 Fel och återförsök

| Svar | Betydelse | Stripes åtgärd |
| --- | --- | --- |
| 200 | commit klar | ingen ny leverans |
| 400 `BAD_SIGNATURE` / `STALE_SIGNATURE` / `BAD_JSON` | anropet är ogiltigt | Stripe slutar (efter sina egna försök) |
| 413 / 408 | för stor eller utebliven body | räknas som misslyckat försök |
| 429 | för många ogiltiga försök från adressen | backa och försök senare |
| 500 `WEBHOOK_RETRY` / `WEBHOOK_ERROR` | kunde inte behandlas nu | Stripe levererar igen |

Stripes retry-schema ägs av Stripe. Appen har ingen egen kö för inkommande
Stripe-händelser; den enda lokala kön är den utgående outboxen.

### 1.8 Sandboxprov

Miljövariabler (endast namn): `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`STRIPE_API_BASE` (endast `NODE_ENV=test`), `ALLOW_STRIPE_TEST_KEY`.

1. Sätt en `sk_test_...`-nyckel och en `whsec_...` från en test-endpoint.
   `NODE_ENV=production` avvisar `sk_test_`/`rk_test_` utan
   `ALLOW_STRIPE_TEST_KEY=1` (startkontrollen).
2. Gör ett köp med `4242 4242 4242 4242`. Kontrollera att ordern blir betald,
   att Premium aktiveras och att `stripe_events` får exakt en rad.
3. Skicka samma händelse två gånger med `stripe trigger`. Antalet rader och
   Premium-perioden får inte ändras.
4. Skicka samma body med fel `v1`: förvänta 400 `BAD_SIGNATURE` och ingen
   orderändring. Skicka `t` 10 minuter gammalt: 400 `STALE_SIGNATURE`.
5. Skicka 121 osignerade förfrågningar från samma adress: förvänta 429.

## 2. Stripe – utgående API

- Bas: `https://api.stripe.com/v1` (`server/plans.mjs:1224`). En lokal attrapp
  används bara när `NODE_ENV` är exakt `test` och `STRIPE_API_BASE` är satt.
- Timeout: `AbortSignal.timeout(20_000)`. Fel klassas som
  `timeout`/`network`/`http_5xx`/`http_429`/`http_4xx`.
- Fail-closed: utan `STRIPE_SECRET_KEY` kastar anropet `not_configured` och
  API:t svarar 503 `PAYMENTS_NOT_CONFIGURED`.
- Nyckeln skickas bara i `Authorization`-headern. Felloggen bygger texten från
  `data.error.message` eller statuskoden, aldrig från headern.
- Ingen idempotensnyckel skickas till Stripe för checkout-skapande. En kund som
  klickar två gånger kan därför få två sessioner; ordern kopplas till den
  session som blir betald, och en obetald session löper ut. Det är accepterat
  (dubbletter ger ingen dubbel Premium).

## 3. Resend – utgående e-post (ingen webhook)

### 3.1 Fält som skickas

`POST https://api.resend.com/emails` med `from`, `to: [adress]`, `subject` och
`text` (`server/mailer.mjs:19–28`). Nyckeln ligger bara i
`Authorization: Bearer`. Ingen bilaga och ingen HTML skickas.

### 3.2 Vad som inte finns

- Det finns **ingen inkommande Resend-webhook** och ingen
  leveransstatus-endpoint. Därför finns ingen signatur att verifiera, ingen
  timestamp/replay-kontroll och ingen idempotensnyckel för inkommande
  händelser. Detta är inte en brist som är gömd: funktionen är inte byggd.
- Utgående anrop har ingen idempotensnyckel. Ett anrop som kastas om kan ge en
  dubblett. Anropande kod väntar aldrig på utskicket i registrering eller
  lösenordsåterställning och försöker inte igen.

### 3.3 PII, loggar och retention

- PII i anropet: mottagarens adress, ämne, brödtext och i vissa fall en
  engångslänk med token. Allt ligger i requesten, aldrig i en URL.
- Loggen skriver bara HTTP-status eller ett allmänt fel (`server/mailer.mjs:29,
  35`). Varken mottagare, ämne, token eller nyckel kan hamna där.
- Appen sparar ingen kopia av mejlet. Resends egen retention och
  loggpolicy är **NOT VERIFIED** och måste läsas i deras avtal före lansering.
- Fel: 4xx/5xx ger `sent: false, reason: 'FAILED'`; nätverksfel ger
  `UNREACHABLE`. Ingen retry. Ett misslyckat mejl kan begäras igen av
  användaren.

### 3.4 Sandboxprov

Sätt `RESEND_API_KEY` och `MAIL_FROM` (verifierad avsändardomän). Skicka ett
verifieringsmejl till en adress du äger. Kontrollera leverans, att länken
fungerar och att varken mottagare eller token finns i serverns logg. Stäng av
nyckeln och kontrollera att registrering fortfarande fungerar med
`NOT_CONFIGURED`.

## 4. Svix – utgående webhooks

### 4.1 Fält som skickas

`svix.message.create(appId, {...})` (`server/webhooks.mjs:118–128`):

| Fält | Värde |
| --- | --- |
| `eventType` | t.ex. `subscription.activated` |
| `eventId` | `<eventType>-<dedupe-nyckel>`, saniterad till `[A-Za-z0-9_-]`, max 256 tecken |
| `payload` | minimerad payload + `type` + `createdAt` |
| `tags` | `[eventType]` |

Ett konto = en Svix-applikation (`studyreward_<userId>`), så endpoints och
leveransloggar hålls åtskilda.

### 4.2 Signatur, timestamp och replay

- Svix signerar varje leverans enligt Standard Webhooks. **Mottagaren**
  verifierar `svix-id`, `svix-timestamp` och `svix-signature` med sin
  endpoint-hemlighet. Appen har ingen inkommande Svix-endpoint och verifierar
  därför ingen sådan signatur.
- Timestamp- och replay-skyddet ligger hos mottagaren (Standard Webhooks
  rekommenderar 5 minuters tolerans). Appen kan inte garantera det.
- Svix `eventId` är unikt i cirka 24 timmar. Det är **inte** en permanent
  dedupe-garanti. Den permanenta garantin är outboxens unika `dedupe_key` och
  `stripe_events` för betalningar.

### 4.3 Idempotens

- `webhook_outbox.dedupe_key` är unik. `INSERT … ON CONFLICT(dedupe_key) DO
  NOTHING` gör att samma övergång aldrig köas två gånger
  (`server/outbox.mjs:105–125`).
- Raden skrivs i samma transaktion som statusändringen. Ingenting skickas före
  commit.
- Svix 409 (samma eventId finns redan) behandlas som levererad. Ingen dubblett
  skickas och raden fastnar inte i evig retry.

### 4.4 PII

- `minimizeWebhookPayload` (`server/webhooks.mjs:74–100`) tar bort `email`,
  `phone`, `address` och motsvarande svenska nycklar var de än ligger.
  Namnfält tas bort när de sitter i `user`, `learner`, `student`, `child`,
  `parent` eller `account`. Ett partnernamn finns kvar.
- Prenumerationspayloaden innehåller kontots id, periodens id, plan, månader,
  källa, start/slut, status, `statusSeq` och `updatedAt` – inga personuppgifter
  (`server/outbox.mjs:49–70`).
- Admin-API:t för outboxen returnerar aldrig payload eller användar-id
  (`outboxOperatorRows`).

### 4.5 Loggar

Endast en kontrollerad kod sparas i `last_error` och loggas:
`SVIX_HTTP_<status>`, `SVIX_TIMEOUT`, `SVIX_ERROR` eller `REDAN_LEVERERAD`
(`server/outbox-error.mjs`). Leverantörens text kan innehålla endpoint-adresser
eller nyckeldelar och sparas aldrig.

### 4.6 Fel och återförsök

- Sändningstimeout: **10 s**. Lease: **60 s**. Batch: 20 rader.
- Backoff: 30 s, 60 s, 2 min … högst 1 timme (`nextAttemptAt`).
- Permanenta 4xx (400/401/403/404/422 m.fl.) ger dead-letter efter **3**
  försök. 408/409/425/429, timeout och 5xx försöks igen.
- Rader i dead-letter raderas aldrig; de syns i admin och kan köas om manuellt
  med granskningsspår (`webhook_outbox_retries`).
- En period levereras i insättningsordning: en senare händelse får inte gå före
  en tidigare som ännu inte levererats.

### 4.7 Retention

- `webhook_outbox` och `webhook_outbox_retries` raderas aldrig automatiskt.
  Betalningsbevis och spår finns kvar tills operatören städar enligt egen
  policy. Ingen automatisk retention finns i koden – det är en känd kvarstående
  risk, inte en gömd funktion.

### 4.8 Sandboxprov

Sätt `SVIX_API_KEY` och registrera en endpoint i en testapp. Köa en händelse
och verifiera signaturen hos mottagaren enligt Standard Webhooks. Stäng
endpointen och kontrollera att outboxen gör nya försök och till slut
dead-letter. I testsviten används en lokal attrapp endast när `NODE_ENV` är
exakt `test` och `SVIX_SERVER_URL` är satt; i drift används alltid riktig Svix.

## 5. AI (oförändrat från H3.6.99)

- Bas-URL: `https://api.groq.com/openai/v1` eller `https://api.openai.com/v1`.
  `AI_BASE_URL` måste vara https; http tillåts bara mot loopback, och
  användare/lösenord i URL:en avvisas.
- Nyckeln skickas bara som `Authorization: Bearer`. Timeout 45 s. 401/402/403/
  404/413/429 ger en egen `AiError` med allmän text; leverantörens kropp loggas
  eller visas aldrig.
- Fail-closed i produktion: utan `AI_PROVIDER` och nyckel blir leverantören
  `none` och `chat` svarar 503 `AI_NOT_CONFIGURED`.
- Kvoten är atomisk: `reserveAiUsage` före anropet, `releaseAiUsage` i
  `finally`. Adresskvoten (`server/ai-ip-quota.mjs`) är ett extra tak per
  klientadress och faller öppet (`degraded`) om räknarlagret är otillgängligt;
  kontokvoten är fortfarande fail-closed.

## 6. Kod och dokumentation – samma sak

| Påstående i det här dokumentet | Kod (funktion eller tabell) |
| --- | --- |
| 1 MiB body, 10 s body-timeout | `handleStripeWebhook`, `MAX_WEBHOOK_BODY`, `WEBHOOK_BODY_TIMEOUT_MS` |
| HMAC över `t.body`, 300 s | `handleStripeWebhook` |
| 120 fel / 10 min per adress | `WEBHOOK_FAILURE_LIMIT`, `WEBHOOK_FAILURE_WINDOW_MS` |
| Permanent event-dedupe | `stripe_events`, `stripeEventSeen`, `recordStripeEvent` |
| Outbox dedupe och backoff | `enqueueSubscriptionEvent`, `nextAttemptAt`, `flushOutbox` |
| 10 s timeout, 60 s lease | `SEND_TIMEOUT_MS`, `LEASE_MS` |
| PII-minimering | `minimizeWebhookPayload`, `sendWebhookEvent` |
| Endast felkoder i outbox | `deliveryErrorCode`, `outbox-error.mjs` |
| Resend-fält och loggar | `sendMail` |

## 7. Kvar att verifiera (BLOCKED)

- Riktiga svar från Stripe, Resend, Svix och AI (nätverk, kvoter, fakturor).
- Webhook-leverans till en riktig endpoint med riktig signatur.
- Resends och Svix leverantörsretention.
- Stripe live-läge och övergången från test till live.
