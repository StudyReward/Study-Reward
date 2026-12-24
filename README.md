# Study Reward

Study Reward gör varje studietimme till ett steg närmare en belöning. Appen hjälper elever att studera, följa sin progress och samla poäng som kan lösas in mot belöningar.

Den här versionen är en fungerande app med server, databas och inloggning – inte bara en landningssida. Landningssidan ligger kvar i `index.html`.

## Starta

Kräver Node.js 24 eller senare (inbyggd `node:sqlite`; `unpdf` för PDF-text kräver Node 24). Beroendena är `unpdf` (PDF-text) och `svix` (utgående webhooks); installera med `npm install`.

```bash
npm start          # http://localhost:3000
npm run dev        # samma server med --watch
npm run check      # syntaxkontroll + innehållsvalidering
npm run lint       # npm run check + changelint
npm run typecheck  # typkontroll (changelint-konfig + utvalda servermoduler)
```

### Demo (lokal och isolerad)

```bash
npm run demo                     # http://127.0.0.1:3000/app.html
node scripts/demo.mjs --port 4100
```

Demon startar servern mot en ny, tillfällig datakatalog under systemets
tempkatalog. Betalningar (`PAYMENTS_ENABLED=0`), e-post, AI och utgående
webhooks är avstängda, inga hemligheter följer med och `data/` används aldrig.
Skapa ett konto i demon – allt är tillfälligt. Stäng med Ctrl+C, då tas
katalogen bort. Fungerar på Windows, macOS och Linux.

`npm run lint` kör även `changelint`, som granskar ändringen före commit. Verktyget
kräver `CHANGELINT_API_KEY` i `.env.local` (git ignoreras); se `.env.example`.

Första gången skapas `data/studyreward.db` automatiskt med tabeller och exempeldata.

## Free och Premium

| | Free | Premium |
|---|---|---|
| Ämnen, områden och all teori | Ja | Ja |
| Frågor efter varje teoriavsnitt | 30 | 30 + hela frågebanken per ämne |
| Separat Quiz-del (välj ämne, område, nivå, svårighet och antal) | Nej | Ja |
| Svårighetsgrader | Alla tre | Alla tre |
| Poäng för rätta svar | Ja | Ja |
| AI-chatt | 10 meddelanden/dag | Obegränsat för normal användning (300/dag som trygghetsgräns, 20/min) |
| Övningsprov med tidsgräns | Nej | Ja |
| Personlig AI-studieplan | Nej | Ja |
| Utvecklingssida | Ja | Ja, med rekommendationer |
| Föräldrafunktion åk 1–6 | Ja | Ja |

Priser (engångsköp, ingen automatisk förnyelse): 1 månad 49 kr (49 kr/mån), 3 månader 139 kr (46,33 kr/mån, spara 8 kr mot månadsköp), 6 månader 279 kr (46,50 kr/mån, spara 15 kr mot månadsköp). Beloppen finns bara i `server/plans.mjs`; prissida, ordrar och Stripe Checkout läser dem därifrån.

### Betalningar

Alla köp registreras som ordrar i `payment_orders` med belopp, period, metod, referens och status. En order kan bli betald på tre sätt, och Premium aktiveras först när betalningen är bekräftad – alltid på servern och aldrig av klienten.

1. **Kortbetalning (Stripe).** Med `STRIPE_SECRET_KEY` skapas en Stripe Checkout-session där beloppet sätts på servern. Köpet bekräftas antingen genom att appen hämtar sessionen från Stripe vid återkomst (`POST /api/subscription/confirm`) eller genom webhooken `POST /api/webhooks/stripe`, som verifierar signaturen med `STRIPE_WEBHOOK_SECRET`. Samma order kan aldrig aktiveras två gånger.
2. **Faktura/betalningsreferens.** Fungerar utan betalningsleverantör: eleven väljer period och får en order med referens (t.ex. `SR-D710C6F6`) och betalningsuppgifter. En administratör markerar ordern som betald i Premium-vyn när betalningen har kommit in, och då aktiveras Premium direkt.
3. **Aktiveringskod.** Administratörer skapar koder via Premium-vyn eller `POST /api/admin/premium-codes`; eleven löser in dem med `POST /api/subscription/redeem`.

Miljövariabler:

| Variabel | Används till |
|---|---|
| `STRIPE_SECRET_KEY` | Kortbetalningar via Stripe Checkout |
| `STRIPE_WEBHOOK_SECRET` | Signaturverifiering för `/api/webhooks/stripe` |
| `PAYMENT_RECIPIENT`, `PAYMENT_BANKGIRO`, `PAYMENT_SWISH`, `PAYMENT_EMAIL` | Betalningsuppgifter som visas på ordern |

Utan `STRIPE_SECRET_KEY` visas tydligt att kortbetalning inte är aktiverad, och köpknappen skapar i stället en fakturaorder. Inga låtsasbetalningar genomförs. Misslyckas Stripe-anropet avbryts ordern och inget aktiveras.

Administratörens orderlista finns i Premium-vyn (`GET /api/admin/orders`). Där kan obetalda ordrar markeras som betalda (`POST /api/admin/orders/:id/paid`) eller avbrytas.

Varje konto får högst tio checkoutförsök per tio minuter. Gränsen ligger per konto (inte per IP), så en delad skola inte stänger ute varandra, och ett försök som avvisas innan en order skapas – till exempel kortbetalning utan `STRIPE_SECRET_KEY` – räknas inte. Över gränsen svarar API:t `429` med `RATE_LIMITED` och `Retry-After`.

Premium kontrolleras alltid i backend. En Free-användare kan inte låsa upp Premium genom att ändra klientkod eller skicka egna anrop. Den separata Quiz-delen (`#/quiz`) kräver Premium både i menyn och i API:t (`/api/premium/quiz/*`); Free behåller all teori och de 30 frågorna efter varje teoriavsnitt.

## Funktioner

- **Konton och sessioner** – registrering, inloggning, utloggning, radering av konto. Lösenord hashas med scrypt (N=2^17, r=8, p=1, 16-byte salt; parametrarna står i hashen, så äldre hashar kan verifieras). Registrering, återställning och lösenordsbyte hashar asynkront innan något skrivs, och en äldre hash skrivs om automatiskt vid lyckad inloggning. Sessionen ligger i en HttpOnly-cookie (`SameSite=Lax`, `Secure` i drift). Servern accepterar ingen sessionstoken i URL, `Authorization`-header eller `localStorage`; klienten skickar cookien automatiskt och läsbar JavaScript kan aldrig läsa den.
- **Navigering** – fast sidomeny på desktop och en fast bottenmeny med de viktigaste flikarna på mobil. Aktuell sida markeras och sidinnehållet har plats ovanför listen.
- **Årskursval** – endast svensk grundskola, årskurs 1–9 enligt Lgr22. Årskursen väljs vid registreringen och kan ändras på kontot. Allt innehåll, alla övningar och alla quizfrågor är kopplade till vald årskurs.
- **Studieområden** – 296 områden i årskurs 1–9. Varje område har en sexdelad standardlektion, sex övningar och ett 30-frågorsquiz. Lektionen kan läsas utan AI-coachen och anpassas efter årskursens djup.
- **Quiz** – 30 frågor med fyra alternativ, automatisk rättning, förklaring per fråga, 20 poäng per rätt svar och 50 bonuspoäng vid fullt resultat. Alla områden har en frågebank; matematikfrågor genereras per årskurs och övriga områden använder begrepps- och förståelsefrågor.
- **StudieTimer** – start, paus, stopp, dagens/veckans/totala tid, veckodiagram och studiedagar.
- **Poäng** – poäng ges endast för rätta svar: 1 poäng grundläggande, 2 medel, 3 avancerad. Varje fråga har en unik nyckel per elev, så poängen delas ut exakt en gång även om eleven gör om quizet eller provet. Läsning, uppladdning, chatt och timer ger inga poäng.
- **Prov** – övningsprov med 5–40 frågor, högst 100 minuters tidsgräns, autosparning, automatisk inlämning när tiden tar slut och resultat per kunskapsområde med rekommendationer. Prov kan göras om; nya frågor kan ge poäng.
- **Utveckling** – resultat per ämne och område, rätt/fel, poäng, 14-dagarsdiagram, provhistorik och rekommendationer. Premium får dessutom en personlig studieplan (AI eller regelbaserad) utifrån mål, tid och resultat.
- **Föräldrafunktion (åk 1–6, ingår i Free)** – upp till fem barnprofiler per föräldrakonto, egen årskurs och egen poängsaldo, belöningar som föräldern skapar samt inlösenförfrågningar som föräldern godkänner eller avslår. Barnläget kan inte ändra förälderns inställningar eller godkänna sina egna belöningar.
- **Partner & belöningar** – företag, belöningar och unika koder hanteras i partner-marknaden (se avsnittet längre ner). Den tidigare sidan **Belöningar** med erbjudanden är borttagen ur gränssnittet; API:et och tabellerna finns kvar för bakåtkompatibilitet.
- **AI-coach** – ett separat stöd i Chat-fliken, inte lektionskällan. Coachen anpassas efter elevens årskurs och svarar på elevens språk. Ladda upp PDF, Word (DOCX), PowerPoint (PPTX), text eller bilder (max 15 MB), bifoga dem till en fråga och få förklaringar, sammanfattningar och övningsfrågor som bygger på materialet. **Mina studiematerial** listar, visar och raderar elevens filer. Materialet är privat per konto och originalfilerna lagras utanför webbroten.
- **Administration** – betalningsavvikelser granskas under **Admin**. Partner, belöningar och koder hanteras under **Admin → Partneradmin**.

## Poängregler

| Aktivitet | Poäng | Skydd |
|---|---:|---|
| Rätt svar, grundläggande | +1 | en gång per elev och fråga |
| Rätt svar, medel | +2 | en gång per elev och fråga |
| Rätt svar, avancerad | +3 | en gång per elev och fråga |
| Fel svar | 0 | – |
| Läsa teori, välja område, chatta, ladda upp, timer | 0 | – |

Alla poäng skrivs till en server-side liggare med unika nycklar (`question_rewards` + `points_ledger`/`child_points_ledger`), så varken klienten eller upprepade försök kan ge dubbla poäng. Gamla poäng i liggaren finns kvar; nya poäng kommer endast från frågor.

## AI

I produktion är AI-coachen **avstängd tills en leverantör är uttryckligen vald**: utan `AI_PROVIDER` och nyckel svarar `/api/chat` med `AI_NOT_CONFIGURED` i stället för att skicka elevens text till en anonym gratistjänst. Pollinations används bara när `AI_PROVIDER=pollinations` angetts medvetet (och automatiskt i utveckling/test), så inga användartexter lämnar tjänsten av misstag.

AI-coachen använder i första hand **Groq Cloud** med en server-side nyckel i `GROQ_API_KEY`. Groqs gratisnivå kräver inget betalkort och använder enligt Groqs villkor inte API-input för att träna modeller. Ingen OpenAI-nyckel behövs.

Gratisnivån ger i skrivande stund 30 anrop/minut, 1 000 anrop/dag, 8 000 tokens/minut och 200 000 tokens/dag per modell. Det räcker för utveckling och mindre elevgrupper, inte för en hel skola. Appen begränsar därför Free till 10 AI-meddelanden per dag (svensk midnatt) och Premium till 300 per dag med högst 20 per minut, samt kortar materialet så att en fråga ryms inom gratisgränsen.

Kvoten kontrolleras och reserveras atomiskt i samma SQLite-transaktion, så att samtidiga anrop inte kan ta fler platser än gränsen. Ett pågående anrop räknas som använt medan det väntar på AI-svaret. Om AI-anropet misslyckas sparas inget svar och reservationen släpps, så **ett misslyckat AI-anrop drar ingen kvot**. En kraschad process lämnar högst en reservation som löper ut automatiskt efter fem minuter.

Samma kvot gäller även frågeseten som skapas från uppladdat material och den AI-genererade studieplanen (`/api/study-plan`). En studieplan som faller tillbaka på regelverket kostar inget AI-anrop och räknas därför inte, och planraden och reservationen skrivs i samma transaktion så att ett och samma anrop aldrig räknas två gånger. Premiumgränserna (300 per dag och 20 per minut) är oförändrade.

Standardmodeller:

- Text: `openai/gpt-oss-120b`
- Bilder: `qwen/qwen3.8-27b` (en bild per fråga på gratisnivån)

Valfria variabler: `GROQ_MODEL`, `GROQ_VISION_MODEL`, `AI_DAILY_LIMIT` och `AI_BASE_URL` för test. `AI_PROVIDER=openai` aktiverar ett äldre OpenAI/Freebuff-läge och kräver då `OPENAI_API_KEY`; det är inte standard.

### Tillfälligt gratisläge utan nyckel

Saknas `GROQ_API_KEY` använder appen automatiskt **Pollinations klassiska gratis-API** (`text.pollinations.ai`). Det kräver ingen registrering eller nyckel och ger riktiga modellsvar, men är avsett som en tillfällig utvecklingslösning:

- endast en textfråga per 30 sekunder och IP-adress
- ingen bildtolkning; bildfrågor kräver Groq
- ingen uptime-garanti och modellen kan bytas
- materialet skickas till Pollinations. Enligt deras villkor används prompts inte för träning utan opt-in, men det är en tredjepartstjänst som kan cacha svar. Ladda därför inte upp känsliga personuppgifter.

Sätt `AI_PROVIDER=groq` för att stänga av reservläget och kräva Groq. Sätt `AI_PROVIDER=pollinations` för att välja det uttryckligen. Pollinations textmodell är `openai` (GPT-OSS 20B) och kan bytas med `POLLINATIONS_MODEL`.

Appen visar vilken provider som används och vilka begränsningar som gäller i chatten. Om AI-tjänsten inte kan nås visas ett tydligt svenskt fel i stället för att appen kraschar. AI-funktioner som används: chatt med bifogat material och övningsfrågor från material. Coachen är separat från Studie-fliken och anpassar svar efter elevens årskurs och valda område.

Texten läses ur PDF, DOCX, PPTX, TXT och Markdown vid uppladdning. Bilder av anteckningar skickas som bilddelar till modellens bildtolkning när de bifogas en fråga. Skannade PDF:er utan textlager kan inte läsas som text – ladda då upp en bild i stället.

### Testa AI-flödet

`node scripts/ai-e2e.mjs` startar en lokal OpenAI-kompatibel testserver och en tillfällig appinstans. Testet laddar upp en PDF med fotosyntesfakta, bifogar den i chatten och verifierar att dokumenttexten når modellanropet och att svaret använder innehållet. Det kontrollerar även DOCX/PPTX-utdrag, bilddelar, materialbibliotek, radering och att en annan elev inte kommer åt filerna. Testet kräver ingen riktig API-nyckel och kontaktar aldrig en extern AI-, Stripe-, Svix- eller e-posttjänst; det bevisar uppkopplingen och dokumentflödet, inte en viss modells svar. Det autentiserar sig uteslutande med appens HttpOnly-sessioncookie och CSRF-headern, aldrig med en token i `Authorization`.

`node scripts/ai-live-test.mjs` prövar dokumentflödet i ett mindre, fokuserat förlopp. Det startar en egen appinstans med en lokal AI-attrapp på loopback och en tillfällig datakatalog, loggar in med HttpOnly-sessioncookien, laddar upp en PDF, ställer en fråga och kontrollerar att svaret bygger på dokumentets fakta, att bilagan sparas i historiken och att kontoraderingen tar bort elevens uppladdade filer. Det kräver varken `GROQ_API_KEY` eller nätverk: riktiga AI-nycklar skrivs över och ingen extern AI-, Stripe-, Svix- eller e-posttjänst anropas. Båda AI-skripten avvisar `NODE_ENV=production`, kräver loopback och en `DATA_DIR` under `TMPDIR`, och `tests/security/bearer-scripts.test.mjs` fallerar om något av dem börjar skicka en token i `Authorization` igen.

## Administration

Registrera ett konto i appen och sätt sedan miljövariabeln `ADMIN_EMAIL` till kontots e-postadress:

```bash
ADMIN_EMAIL=namn@skola.se npm start
```

Jämförelsen sker på servern och utan hänsyn till skiftläge. Ett konto är administratör när databasens `role` är `admin`, när e-postadressen är det inbyggda ägarkontot `nareaybar@gmail.com` eller när e-postadressen matchar `ADMIN_EMAIL`. Servern sätter automatiskt `role = 'admin'` för dessa konton (vid start, registrering och inloggning). Ägarkontot är alltid administratör även om `ADMIN_EMAIL` är tom. Ett konto med rollen `admin` kan också skapas direkt i databasen, t.ex. `UPDATE users SET role = 'admin' WHERE email = 'namn@skola.se';` eller med `npm run seed:admin -- namn@skola.se`.

Alla `/api/admin/*`-rutter kräver adminroll. Administratörer har dessutom Premium automatiskt så länge kontot är administratör (svaret har `source: 'admin'` och ingen period sparas i `subscriptions`). För att ta bort behörigheten för ett `ADMIN_EMAIL`-konto: sätt `role = 'student'` i databasen och ta bort adressen från `ADMIN_EMAIL`. Ägarkontot `nareaybar@gmail.com` är alltid administratör enligt koden ovan.

Logga sedan in och öppna **Admin** i menyn. Där finns **Betalningsavvikelser**; partner, belöningar, poängkrav, koder och logotyper hanteras under **Admin → Partneradmin**.

### Betalningsavvikelser (stripe_incidents)

Betalningar som kräver manuell granskning hamnar i `stripe_incidents` och granskas i Admin-vyn. Sidan visar typ, händelse, orderreferens, belopp, tidpunkt och status, och har filter för öppen/granskad/löst samt sidnumrering (högst 50 poster per sida). En post kan markeras som granskad eller löst, eller återöppnas – alltid med en kort anteckning. Posterna raderas aldrig: varje åtgärd sparas dessutom som en rad i `stripe_incident_events` med utförare och tidpunkt.

API:t kräver `ADMIN_EMAIL` och föräldraläge (en barnprofil får `403 CHILD_MODE`):

| Metod | Väg | Beskrivning |
|---|---|---|
| `GET` | `/api/admin/stripe-incidents?status=open\|reviewed\|resolved\|all&limit=&offset=` | Lista med sidnumrering |
| `GET` | `/api/admin/stripe-incidents/:eventId` | Detalj med granskningshistorik och kopplad period |
| `POST` | `/api/admin/stripe-incidents/:eventId/status` | `{ status, note }` – granska, lös eller återöppna |
| `POST` | `/api/admin/stripe-incidents/:eventId/premium` | `{ action, reason, subscriptionId? }` – `revoke`, `pause` eller `resume` |
| `POST` | `/api/admin/stripe-incidents/:eventId/link` | `{ orderId, chargeId?, paymentIntent?, confirm? }` – koppla avvikelsen till en verifierad order |
| `POST` | `/api/admin/stripe-incidents/:eventId/reprocess` | Kör om avvikelsen mot ordern efter en färsk Stripe-verifiering |

**Länk och omkörning (H3.4).** En avvikelse som skapades innan betalningen kunde kopplas (t.ex. en charge-only återbetalning vars Stripe-uppslag misslyckades) kan kopplas till en order utan att någon rör databasen för hand. Länken kräver att ordern finns och har ett konto, att charge-id/betalnings-id inte motsäger avvikelsens sparade bevis, att charge-id:t inte hör till flera ordrar och att betalningen inte redan hör till en annan order. Saknar ordern helt sparat charge-/betalnings-id krävs `confirm: true`, och kopplingen loggas som manuellt bekräftad med administratörens id i `stripe_incident_events`. Länken ändrar aldrig Premium och stänger aldrig ärendet.

Omkörningen verifierar först charge-id:t mot Stripe och tillämpar därefter återbetalningen/tvisten i en transaktion: orderns läge, Premium (återkallat/pausat/återupptaget) och outbox-raden skrivs tillsammans. Avvikelsen stängs bara när åtgärden lyckats; ett misslyckat Stripe-anrop lämnar den öppen, svarar `503` (tillfälligt) eller `409` (bestående) och sparas som `reprocess-failed`. Upprepade omkörningar är idempotenta – lägena är monotona och en redan gjord statusövergång köar ingen ny händelse.

Premium-åtgärden rättar bara appens åtkomst. Den gör **ingen återbetalning**, ändrar ingenting hos Stripe och lämnar ärendet öppet för den ekonomiska bedömningen. Bara en faktisk statusövergång skriver en ny rad i granskningshistoriken; samma åtgärd två gånger ger samma svar utan ny rad, och en återkallad period kan aldrig återuppstå via `resume`. En pausad period som redan gått ut kan inte återupptas: `resume` svarar `409 SUBSCRIPTION_EXPIRED`, statusen förblir `paused`, ingen `subscription.resumed` köas och avvisningen sparas i historiken.

Webhook-outboxen kan granskas på `GET /api/admin/webhook-outbox?limit=&cursor=` (leveransmetadata, aldrig payload eller användar-id). Listan sorteras stabilt på den globala sekvensen och sidnumreras med `nextCursor`; `limit` är högst 100. En dead-letter-rad kan köas om med `POST /api/admin/webhook-outbox/:id/retry`. Båda kräver administratörsroll och har egna rate limits. En omkörning som skulle återställa ett inaktuellt läge avvisas med `409` (`NEWER_EVENT_DELIVERED` eller `STALE_EVENT`) i stället för att levereras, och varje försök – även avvisat eller redan levererat – sparas i `webhook_outbox_retries` med admin-id, händelse-id, tidigare läge och resultat (aldrig payload eller betalningsuppgifter).

Svaren innehåller orderns referens, plan, belopp och betalningsläge, men aldrig e-postadresser, Stripe-sessioner eller hemligheter. Listan och åtgärden har egna rate limits per administratör.

## Partner & belöningsmarknad

Marknaden låter administratörer skapa företag (partner), belöningar och en egen kodpool per belöning. Eleven ser företagens logotyp, beskrivning och specialerbjudande på **Partner** i menyn och låser upp belöningar med sina poäng. Varje upplåsning tilldelar eleven en unik kod som sedan ligger kvar under **Mina belöningar**. Företag, belöningar och koder skapas och redigeras i **Admin → Partneradmin**.

Kodstatusarna är `available`, `assigned`, `redeemed` och `disabled`. Koder är globalt unika (`UNIQUE(code)`), en kod kan bara tillhöra en elev, och en elev kan bara lösa in samma belöning en gång (`UNIQUE(user_id, reward_id)`). Att klicka igen är idempotent och ger samma kod.

### Poäng vid upplåsning (produktbeslut)

Poängkravet är alltid en tröskel som kontrolleras på servern. Om poängen dras eller inte är konfigurerbart **per belöning**:

- `deduct` (standard) – poängen dras från `points_ledger` vid upplåsning, med en unik `dedupe_key` så att ett dubbelklick aldrig drar poäng två gånger.
- `none` – poängen används bara som tröskel och liggaren lämnas orörd.

Standardläget för nya belöningar styrs av `MARKETPLACE_POINTS_MODE=deduct|none` (standard `deduct`, samma princip som de befintliga erbjudandena). Admin kan alltid ändra läget per belöning i formuläret.

### Atomicitet och samtidighet

Upplåsningen körs i en `BEGIN IMMEDIATE`-transaktion: poängkontroll, val av ledig kod, poängavdrag, tilldelning och historikrad skrivs tillsammans. Kodraden uppdateras med `WHERE status = 'available'`, så två samtidiga aktiveringar – även från två serverprocesser – aldrig kan få samma kod. Saknas poäng eller lediga koder rullas allt tillbaka. Det finns ingen separat bakgrundsprocess: en kod tilldelas först vid elevens aktivering.

Kodpoolerna hanteras i adminvyn: enstaka koder, en lista med en kod per rad, eller CSV (första kolumnen per rad används). Dubbletter – även mot en annan belönings pool – hoppas över och rapporteras. En tilldelad kod kan markeras som använd (`redeemed`), en ledig kod kan stängas av eller aktiveras igen. Företag och belöningar med utdelade eller använda koder kan inte tas bort; stäng av dem i stället så att historiken finns kvar.

### API

Elevrutter kräver inloggning. Adminrutterna kräver dessutom rollen `admin` och föräldraläge (en barnprofil får `403 CHILD_MODE`). Logotypen serveras bara till inloggade konton.

| Metod | Väg | Beskrivning |
|---|---|---|
| `GET` | `/api/marketplace` | Elevens partner, belöningar med `requiredPoints`, saldo och egna inlösta koder. Koder för låsta belöningar skickas aldrig. |
| `POST` | `/api/marketplace/rewards/:id/unlock` | Lås upp en belöning och få en unik kod |
| `GET` | `/uploads/:filename` | Publik logotyp från `DATA_DIR/uploads` (PNG/JPEG/WebP/GIF) |
| `GET` | `/api/partners/:id/logo` | Äldre autentiserad logotypväg för bakåtkompatibilitet |
| `GET` | `/api/admin/partners` | Företag med belönings- och kodstatistik |
| `POST` | `/api/admin/partners` | `{ name, description, offer?, website?, sortOrder?, active? }` |
| `PUT` | `/api/admin/partners/:id` | Redigera företag (endast angivna fält ändras) |
| `DELETE` | `/api/admin/partners/:id` | Ta bort företag utan inlösenhistorik |
| `POST` | `/api/admin/partners/:id/logo` | `{ dataUrl }` – PNG/JPEG/WebP/GIF, högst 256 kB. Sparas i `DATA_DIR/uploads` och returnerar `logoUrl`. |
| `DELETE` | `/api/admin/partners/:id/logo` | Ta bort logotypen |
| `GET` | `/api/admin/marketplace/rewards?partnerId=` | Alla belöningar |
| `POST` | `/api/admin/marketplace/rewards` | `{ partnerId, title, description?, requiredPoints (eller pointsCost), pointsMode?, active? }` |
| `PUT` | `/api/admin/marketplace/rewards/:id` | Redigera belöning |
| `DELETE` | `/api/admin/marketplace/rewards/:id` | Ta bort belöning utan utdelade koder |
| `GET` | `/api/admin/marketplace/codes?rewardId=&status=&limit=&offset=` | Kodpool med statusräknare |
| `POST` | `/api/admin/marketplace/codes` | `{ rewardId, codes?: string[], csv?: string }` |
| `POST` | `/api/admin/marketplace/codes/:id/status` | `{ status }` – stäng av, aktivera eller markera använd |
| `GET` | `/api/admin/marketplace/redemptions?partnerId=&limit=&offset=` | Inlösenhistorik per elev, belöning och kod |

### Schema och rollback

Marknadens tabeller (`partners`, `partner_rewards`, `reward_codes`, `reward_redemptions`) läggs till additivt med `CREATE TABLE IF NOT EXISTS`. `SCHEMA_VERSION` är kvar på 5: en äldre H3.5-server ignorerar de nya tabellerna och rör ingen befintlig rad, så H3.5:s versionsvakt och rollback-skydd är oförändrade. Logotypen ligger som BLOB i databasen så att säkerhetskopiering och återställning alltid tar med den.

Samma begränsningar som för de befintliga erbjudandena gäller: barnläget visar ingen partnerdata (belöningar hanteras av en vuxen), och när ett konto raderas kaskadraderas elevens inlösenhistorik medan kodraden blir kvar som `assigned` utan elev. En administratör kan då stänga av eller markera koden som använd.

## Innehåll och kvalitet

- Den uppladdade Lgr22-filen innehåller tio ämnen och 86 ämnesrubriker. Appen bygger på dessa tio ämnen: matematik, svenska, engelska, biologi, kemi, fysik, samhällskunskap, religionskunskap, historia och geografi. Därtill kommer moderna språk – spanska, franska och tyska – från årskurs 6.
- Grundskolans områdesantal är 17, 18, 18, 72, 76, 125, 126, 127 och 126 för årskurs 1–9, totalt 705 områden. Årskurs 4–6 och 7–9 använder bandgemensamma områden för de fyra SO-ämnena, och årskurs 6–9 har dessutom tre moderna språk med tio områden vardera.
- Filen är **inte** en fullständig nationell Lgr22. Ämnen som bild, musik, idrott och hälsa, slöjd, teknik, hem- och konsumentkunskap och svenska som andraspråk saknas i underlaget och har därför inte hittats på. De behöver läggas till från ett komplett källunderlag innan de kan granskas och publiceras.
- Varje grundskoleområde har en sexdelad lektion: introduktion, grundläggande begrepp, fördjupad teori, samband, självständigt tänkande och sammanfattning. Därtill kommer arbetssteg, vardagsexempel, sex övningar och ett 30-frågorsquiz.
- Lektionen är gemensamt strukturerad för alla tio ämnen men använder ämnesspecifik didaktik. Innehållet blir mer abstrakt och analytiskt i årskurs 7–9 än i årskurs 1–3; det är inte bara längre texter.
- Alla 705 grundskoleområden har 30 quizfrågor. Matematikfrågor genereras per årskurs, moderna språk använder en egen frågemotor (se nedan) och övriga områden använder begrepps-, definitions-, områdes- och tillämpningsfrågor.

### Moderna språk

- Spanska, franska och tyska är egna ämnen med egna områdesnycklar, så progress, poäng och quiz hålls åtskilda per språk.
- Grundskolan: årskurs 6 introduktion och nybörjarnivå, årskurs 7–9 grundläggande nivå 1–3. Nivånamnen är StudyRewards pedagogiska indelning, inte officiella kursnamn från Skolverket.
- Eleven kan byta nivå i Studie-vyn och läsa en nivå som passar de faktiska kunskaperna, även om den inte motsvarar årskursen.
- Gymnasiet: sju nivåer enligt Gy25, från nybörjare nivå 1 till fördjupning nivå 3, 100 poäng vardera och valbara under Individuellt val. Elever som läst språket i grundskolan kan fortsätta på en fortsättningsnivå, och elever som börjar med ett nytt språk kan välja nybörjarnivå.
- Varje nivå har tio områden: grammatik, ordförråd, läsförståelse, hörförståelse, skrivförmåga, muntlig kommunikation, dialoger och vardagliga situationer, uttal och språkljud, kultur och samhälle samt repetition och kunskapstester.
- Varje område har en lektion i sex delar och 30 teorifrågor. Frågorna testar betydelse, verbformer, läsförståelse, dialog, uttal, kultur och vanliga missuppfattningar – inte bara rubriker.
- Innehållet är StudyRewards eget material skrivet utifrån Lgr22 och Gy25 och är inte knutet till en lärobok. Varje nivå har eget ord- och grammatikstoff, egna texter, dialoger, uttalsanvisningar och kulturkunskaper i `content/sprak/`.
- `node scripts/validate-grund-quiz.mjs` och `node scripts/validate-gym-quiz.mjs` kontrollerar språkens frågebanker på samma sätt som övriga ämnen.
- Innehållet är sammanställt som stöd och **måste granskas av lärare** innan det används av riktiga elever. Det är inte ordagrant jämfört med Skolverkets texter.
- `npm run check` verifierar områdesantal, att varje område har sex kompletta lektionsdelar och att varje fråga har fyra unika alternativ, giltigt rätt svar och förklaring.
- `node scripts/build-quiz-counts.mjs` räknar om antalet frågor per ämne och skriver `content/quiz-counts.json`. Körs när frågebankerna ändras; servern läser den färdiga filen i stället för att generera alla frågor vid en förfrågan.

### Teoridel för moderna språk

- Teoridelen ligger i `content/sprak/teori/` och har 18 lektioner per språk: sex områden (grammatik, ordförråd, uttal och stavning, kommunikation, kultur och samhälle samt läsförståelse och text) i tre progressionssteg. Sammanlagt 54 lektioner för spanska, franska och tyska.
- Stegen är `nyb1` (årskurs 6–7, nybörjare 1 och grund 1), `forts1` (årskurs 8–9, fortsättning 1–2) och `fordj1` (fördjupning 1–3). Nivåerna är StudyRewards egen progression och presenteras inte som officiella kursnamn.
- Varje lektion har introduktion och mål, grundförklaring, regler, tabeller, minst åtta exempel med översättning och förklaring, jämförelse, undantag och vanliga misstag med rättelse, ordlista, dialog med översättning, övningar, sammanfattning och ett kunskapstest på tio frågor.
- Kunskapstestet byggs i `content/sprak/theory.mjs` ur lektionens egna exempel, regler, tabeller, misstag, ord och dialog. Varje fråga har fyra unika alternativ, ett rätt svar, en förklaring och en förklaring per alternativ.
- Eleverna når teorin via `#/teori/<språk>` och `#/teori/<språk>/<lektion>`, eller via Teori-kortet i Studie-vyn och knappen i gymnasievyn. API:et är `GET /api/study/theory/:subjectId`, `GET /api/study/theory/:subjectId/:lessonId` och `POST /api/study/theory/progress`.
- Genomförda lektioner och resultat sparas i tabellen `theory_progress` per användare och lektion. Teorin delar ut inga poäng; "Öva vidare" länkar till det befintliga quizet som ger poäng enligt samma regler som förut.
- Italienska finns kvar som språk men har ingen teoridel; teorivyn visar då ett tydligt felmeddelande i stället för att krascha.
- `node scripts/validate-theory.mjs` kontrollerar att alla 54 lektioner har alla delar, att varje steg har alla sex områden och att varje kunskapstest har tio giltiga frågor. Skriptet ingår i `npm run check`.

### Kapitel och delkapitel

- Varje ämne är organiserat i kapitel enligt Lgr22:s centrala innehåll. Matematik har till exempel kapitlen Taluppfattning och tals användning, Algebra, Geometri, Sannolikhet och statistik, Samband och förändring samt Problemlösning. Svenska, engelska, NO- och SO-ämnena samt moderna språk har motsvarande kapitel utifrån sina kursplaner.
- Delkapitlen är de befintliga studieområdena. Deras area-nycklar är oförändrade, så progress, quiz, prov och poäng fortsätter att fungera. Varje område hör till exakt ett kapitel; `node scripts/validate-chapters.mjs` kontrollerar att alla 705 områden är placerade.
- Kapitelsidan (`#/kapitel/<ämne>/<kapitel>`) har tre separata vägar: **Lär dig kapitlet**, **Öva på frågor** och **Gör prov på kapitlet**. Där visas också framsteg och sparade resultat för just det kapitlet.
- Eleven kan göra prov på ett kapitel, på flera valda kapitel eller på hela ämnet. Provresultatet redovisas per kapitel och sparas med kapitlets nyckel (`quiz_attempts.chapter_key`, `exam_attempts.chapter_keys`), så resultat från olika kapitel blandas inte.
- Utvecklingssidan visar framsteg per kapitel med delkapitlen under varje kapitel. Gymnasiet behåller sin struktur med program, ämne, nivå och färdigskrivna kapitel; även där kan provet begränsas till valda kapitel.
- `npm run check` kör kapitelvalideringen tillsammans med innehålls-, teori- och ljudvalideringen.

### Ljud för årskurs 1–3

- Ljudmotorn ligger i `public/audio.js`. Den använder webbläsarens inbyggda talsyntes, väljer en svensk röst när enheten har en och läser styckvis så att långa texter inte tappar slutet.
- Bara ett ljud spelas åt gången: när ett nytt ljud startar stoppas det föregående, och varje knapp kan pausas, fortsättas och spelas igen hur många gånger som helst.
- Högtalarknappar finns i quizet (instruktion, fråga, varje svarsalternativ, förklaring och resultat), studievyn (områdessammanfattning, hela lektionen, varje avsnitt, lästext, räknat exempel, sammanfattning och övningsfrågor), teorin (förklaringar, regler, exempel, ord, dialog och kunskapstest) samt i provvyn.
- `#/lyssna` (Lyssna och lär) samlar ljudmaterialet för årskurs 1–3: alfabetet med 29 bokstäver, siffror 0–100, svenska och engelska ord, begrepp, korta meningar, instruktioner, matematik, en berättelse, en dialog och frågor med svar. Länken visas i menyn och på startsidan för årskurs 1–3.
- Ljudinställningen har tre lägen och sparas i `localStorage`: **Läs själv**, **Lyssna på instruktioner** och **Lyssna på hela frågan och svarsalternativen**. Automatisk uppläsning startar först när en fråga eller instruktion visas, och bara om eleven valt det.
- Om ljudet inte kan spelas visas en tydlig text vid knappen och en kort förklaring, så att eleven kan läsa i stället. Det finns också en synlig "Stoppa ljudet"-knapp.
- Samma text styckas och cachas en gång i minnet. Om färdiga MP3-filer läggs i `public/audio/` och registreras i `public/audio/manifest.json` (text → filnamn) används de i stället för talsyntesen och cachas av webbläsaren, så samma ljud aldrig skapas om. Utan manifest fungerar allt med talsyntesen, som oftast även fungerar offline eftersom rösterna finns i enheten.
- `node scripts/validate-audio.mjs` kontrollerar materialets omfattning och att knapparna finns i alla vyer. Skriptet ingår i `npm run check`.

## Webhooks (Svix)

Appens viktigaste händelser skickas som signerade webhooks till kundernas egna system med [Svix](https://docs.svix.com): `user.registered`, `quiz.completed`, `reward.redeemed` och `subscription.activated`. Varje konto får en egen Svix-applikation, så endpoints och leveransloggar hålls åtskilda. Signeringen följer Standard Webhooks och Svix sköter återförsök och leveransloggar.

Sätt `SVIX_API_KEY` (se `.env.example`). Utan nyckel stängs webhooks av och appen fungerar som vanligt – inga anrop görs och inga fel visas för eleven. Med nyckel skapas applikationen automatiskt vid första händelsen; lägg till kundens endpoint i Svix-dashboarden under applikationen.

## Säkerhet

- Poäng beräknas och verifieras enbart på servern.
- All data är kopplad till inloggad användare; andra elever kan inte läsa eller ändra den.
- Mutationsanrop kontrolleras mot samma ursprung, och sessionscookien är httpOnly med SameSite=Lax.
- Uppladdningar begränsas till 15 MB och en vitlista av filtyper. Alla rutter för uppladdat material kräver föräldraläget; i barnläget är de stängda, även vid direkta API-anrop.
- I barnläget lämnas bara barnprofilens egna uppgifter ut. Förälderns e-post, namn, roll, verifieringsstatus, ordrar, fakturainstruktioner och betalningsreferenser visas aldrig.
- Elevidentiteten löses upp en gång per request. En session som pekar på en barnprofil som raderats, eller som tillhör ett annat konto, nekas med `401`; den faller aldrig tillbaka till förälderns elev.
- Att lämna barnläget kräver förälderns lösenord, som kontrolleras på servern med spärr mot upprepade gissningar.
- När en förälder raderar en barnprofil avslutas alla sessioner som sitter i barnläget direkt, och barnets aktiviteter raderas i samma transaktion. Förälderns och syskonens data ligger kvar.
- Prov är alltid kopplade till exakt en elev: ett barns prov kan inte läsas eller ändras i föräldraläget och tvärtom. Ett barn är också låst till sin egen årskurs i quiz, teorinivåer och gymnasieinnehåll.

### Isolerad datakatalog och utbytt sökväg

Serverprocessen använder `<cwd>/data` eller `DATA_DIR`. Tester och hjälpskript måste peka på en uttrycklig katalog under `TMPDIR`, och `NODE_ENV=test` får aldrig använda en katalog utanför den – inte ens med `STUDYREWARD_ALLOW_SHARED_DATA_DIR=1`. Katalogen får inte heller omfatta projektet eller ligga inuti det, och en `TMPDIR` som ligger inuti projektet avvisas.

Databasfilen kontrolleras på en filbeskrivning som öppnats med `O_NOFOLLOW` (symboliska länkar och junctions avvisas), och en fil som är en hårdlänk till produktionsdatabasen avvisas. Efter att SQLite har öppnat databasen jämförs den öppna filbeskrivningens identitet (enhet och inode) med identiteten som kontrollerades före öppningen. En sökväg som byts ut i det tidsfönstret avvisas alltså i stället för att litas på. `-wal` och `-shm` kontrolleras på samma sätt när SQLite har öppnat dem: de får inte vara länkar och aldrig produktionsfilen.

På Linux läses `/proc/self/fd`, så jämförelsen gäller den fil som faktiskt är öppen. Kan katalogen ändå inte läsas (t.ex. i en sandlåda med begränsad `/proc`) skrivs en varning en gång och kontrollen faller tillbaka på sökvägen, alltså samma svagare läge som på Windows och macOS; det sker aldrig tyst. Även en `-wal`/`-shm` som ännu inte öppnats av SQLite avvisas om den är en hårdlänk till produktionsfilen. På Windows och macOS finns ingen `/proc`-motsvarighet; där görs kontrollen om på sökvägen utan att följa länkar, vilket upptäcker en utbytt sökväg som ligger kvar men inte en som hinner bytas tillbaka. Skyddet är därför starkare på Linux än på Windows och macOS. Windows-fallen (drive letter, UNC, skiftläge, symlänk, junction och hårdlänk) prövas av CI-jobbet `.github/workflows/windows-data-dir.yml` på `windows-latest`; de kördes inte på en Windows-maskin när ändringen infördes.

**R1 (H3.6.20) – WAL-fönstret vid en helt ny databas.** SQLite skapar `-wal` och `-shm` först vid den första skrivningen, alltså efter datakatalogens första kontroll. En process med skrivrättighet i katalogen (samma OS-användare eller root) kan i det ögonblicket lägga en länk på platsen; kontrollen efter skrivningen upptäcker länken och stoppar servern, men först efter att SQLite kan ha försökt skriva. Risken är **accepterad, inte åtgärdad**: datakatalogen skapas med `0700` och databasen med `0600`, så bara samma OS-användare eller root kommer åt den, och samma användare kan redan läsa produktionsdatabasen direkt – fönstret ger alltså ingen ny kapacitet. Att skapa `-wal`/`-shm` i förväg prövades i H3.6.18 och gav `SQLITE_BUSY_RECOVERY`/`SIGBUS` vid samtidig start, så det återinförs inte. `tests/security/wal-window.test.mjs` kör en riktig tävling (30 varv med en process som ständigt återskapar länken) och prövar dessutom att åtta samtidiga starter mot samma nya databas lämnar en hel databas utan länkar; i alla körningar har den syntetiska produktionsdatabasens DB, WAL och SHM varit oförändrade.

### Historisk attribution i elevdata

Elevdata (chatt, studiepass, quiz, prov, studieplaner, framsteg och frågepoäng) är kopplad till en learner: kontot självt (`learner_kind = 'user'`, `learner_id = user_id`) eller en barnprofil (`learner_kind = 'child'`, `learner_id = <barnprofilens id>`).

- Rader som skapades innan learner-gränsen infördes migreras till kontots egen learner. Det går inte att i efterhand avgöra vilken elev som skapade en äldre aktivitet, eftersom raden inte innehåller någon sådan uppgift.
- Barn ärver därför aldrig historisk data. Vissa äldre aktiviteter som i praktiken gjordes av ett barn kan därför ligga kvar hos föräldrakontot.
- Ingen automatisk omfördelning görs. En rad flyttas bara manuellt när både konto och barnprofil är kända och verifierade.
- Inlösen av Premium-koder har en gräns per konto, så koder inte kan gissas i bulk.
- En trasig cookie eller en request-target som börjar med `//` avvisas med ett kontrollerat `400`-svar.
- AI-nycklar läses endast på servern; `GROQ_API_KEY` skickas aldrig till webbläsaren.
- Integritetspolicy och villkor finns på `/integritet.html` och `/villkor.html`.

## Driftsmodell och produktionskonfiguration

Appen använder SQLite i WAL-läge. Den rekommenderade driftsmodellen är fortfarande **en serverprocess per datakatalog** – rate-limit-fönster och sessionsstädning hålls i processminnet – men själva outboxen är sedan H3.4 säker även om två processer delar databasen: varje rad tas med en atomisk `UPDATE` (`BEGIN IMMEDIATE`) och en lease (`claimed_by`, `lease_until`), så en rad kan bara levereras av en process i taget. En lease som gått ut (processen dog) får tas över, och en levande lease rörs inte.

**Leveransen är at-least-once, inte exakt en gång.** Om leverantören har tagit emot meddelandet men processen dör innan `sent_at` hunnit skrivas, ligger raden kvar som osänd. När leasen går ut tar en annan process över den och skickar samma händelse igen. Leasen förhindrar att två processer levererar samtidigt – den kan inte avgöra om ett meddelande som skickades precis före en krasch nådde fram. Därför ska mottagaren alltid behandla händelser idempotent, med `eventId` som nyckel. Svix egen deduplicering på `eventId` minskar risken för dubbletter hos mottagaren, men är ingen garanti för exakt-en-gång-leverans. Säkerhetskopiering/återställning kräver fortfarande att servern är stoppad. Databasen väntar i upp till fem sekunder på ett lås (`busy_timeout`) i stället för att ge upp direkt; en Stripe-webhook som ändå möter ett lås svarar 500 och levereras om av Stripe, utan att någon betalning tappas eller aktiveras två gånger.

### Kontrollerad avstängning

Första `SIGTERM` eller `SIGINT` startar en kontrollerad avstängning (`server/shutdown.mjs`): lyssnaren stängs så att inga nya anslutningar tas emot, pågående HTTP-svar får slutföras, startade bakgrundsjobb (outbox, mutabakat) får avslutas, WAL checkpointas med `TRUNCATE` och SQLite-anslutningen stängs. Committad data ligger kvar i WAL även om processen skulle dö före checkpointen. Databasen stängs aldrig mitt i en transaktion; om en transaktion ändå skulle vara aktiv lämnas anslutningen öppen och processen avslutas med felkod.

Tidsgränsen är 10 sekunder och kan sättas med `SHUTDOWN_TIMEOUT_MS` (1000–60000). Om den nås tvingas kvarvarande anslutningar bort, städningen fortsätter och processen avslutas med exit 1. **En andra `SIGTERM`/`SIGINT` avslutar processen omedelbart med exit 1** utan att vänta på databasen; det är en nödutgång, inte en garanterad stängning. `SIGKILL` och strömavbrott kan aldrig fångas – WAL gör att committad data ändå återställs vid nästa start. Under tömningen sänks serverns keep-alive till 1 ms, så en anslutning som blir ledig efter att `closeIdleConnections()` redan körts stängs direkt i stället för att ligga kvar i upp till 65 sekunder och tvinga fram tidsgränsen. Exit 0 betyder att stängningen och checkpointen lyckades; exit 1 betyder att något steg rapporterade fel.

### Lösenordsberäkning och kö

Scrypt med N=2^17 använder cirka 128 MiB per beräkning. Servern kör därför högst **2 samtidiga** beräkningar och har plats för högst **16 väntande**; fler avvisas direkt med `503 SERVICE_BUSY` och `Retry-After: 2`. En väntande post har en tidsgräns på 5 sekunder. Vid uppmätt kapacitet (cirka 6 beräkningar per sekund) motsvarar 16 väntande ungefär 2,5–3 sekunder, vilket ryms inom tidsgränsen men håller minnet bundet (2 × 128 MiB aktivt, köposterna är små). Login, registrering, återställning och de få åtgärder som kräver lösenordet igen delar samma kö; rate-limiterna gäller fortfarande före kön. H3.7.13: verifieringar har hög prioritet och går före registrering och återställning som redan väntar, men när ett lågprioriterat arbete väntar får det varannan plats, så ingen sida svälts ut. En avvisad begäran räknas inte som ett misslyckat lösenordsförsök och avslöjar inte om en e-postadress finns. Alla verifieringar har dessutom en minsta körtid på 450 ms inne i scrypt-kön. Golvet ligger över den uppmätta tiden för både målkostnaden och en legacy-beräkning, så ett legacy-konto inte kan skiljas från en okänd adress på svarstiden; 16 väntande × 450 ms / 2 aktiva = 3,6 s, inom kön femsekundersväntan.

Autentiseringsförfrågningar har ett eget bodytak på **16 KiB** (vanliga JSON-API:er 1 MiB, uppladdningar 15 MiB), så en anstormning mot login/register/reset inte kan buffra stora kroppar före intagskontrollen. Taket gäller alla `/api/auth/*`-poster samt `POST /api/parent/active-child` och prövas före både databasen och scrypt. Ett för stort, felaktigt typat, fel-origin- eller trasigt JSON-svar stänger anslutningen sedan svaret skickats, så kvarvarande bytes inte kan tolkas som en ny keep-alive-förfrågan. En auth-kropp som inte blir komplett inom 10 sekunder (`AUTH_BODY_TIMEOUT_MS`, 0,1–60 s) avbryts med `408 REQUEST_TIMEOUT` och stängd anslutning i stället för att hålla kvar anslutningen i Nodes 300-sekundersstandard.

Ovanpå bodytaket finns en budget för hur många auth-kroppar som får läsas samtidigt: högst **64** per process, varav högst **48** får vara registrering, återställning, glömt lösenord eller verifiering. Minst **16** platser är alltså alltid reserverade för login och andra lösenordsverifieringar, så en burst av registreringar kan inte stänga ute inloggning. Högst **4** samtidiga kroppar får komma från samma klientadress (samma tak som intagskontrollen), så det krävs 16 olika adresser för att fylla hela budgeten med långsamma kroppar. En normal auth-kropp är några hundra byte och släpper sin plats inom en millisekund; taket slår bara till när kroppar medvetet skickas långsamt. En förfrågan som inte får plats avvisas direkt med `503 SERVICE_BUSY`, `Retry-After: 1` och stängd anslutning, innan kroppen lästs; platsen lämnas alltid tillbaka i `finally`, även vid 413, 408, 415, trasig JSON och klientavbrott. Budgeten är process-lokal (`AUTH_BODY_MAX_CONCURRENT`, `AUTH_BODY_MAX_LOW`, `AUTH_BODY_MAX_PER_SOURCE`), så flera instanser har var sin och taket för hela tjänsten är summan.

Uppladdningar har en egen budget: högst **3** samtidiga uppladdningskroppar per process, varav högst **2** från samma klientadress (`UPLOAD_BODY_MAX_CONCURRENT`, `UPLOAD_BODY_MAX_PER_SOURCE`). Varje kropp kan vara 25 MiB och avkodas till en buffert i minnet, så utan taket kunde ett enda konto binda hundratals megabyte med parallella uppladdningar. En förfrågan som inte får plats avvisas med `503 SERVICE_BUSY` och `Retry-After: 3` innan kroppen lästs; platsen lämnas alltid tillbaka, även vid 413, 415, trasig JSON och avbrott. Kvoten (100 filer / 200 MiB) och takten (20 per timme) gäller fortfarande per konto.

Servern håller lediga keep-alive-anslutningar i **65 sekunder** (`HTTP_KEEPALIVE_TIMEOUT_MS`, 1–600 s; `headersTimeout` sätts alltid en sekund högre). Det är längre än klienter (webbläsare och undici stänger efter cirka 4 sekunder) och vanliga proxys (60 s), så servern stänger aldrig en anslutning som klienten just ska återanvända. Med Nodes standardvärde på 5 sekunder kunde en klient som varit upptagen skicka nästa förfrågan på en stängd anslutning och få ett intermittent nätverksfel i stället för ett svar – en POST görs aldrig om automatiskt.

Ovanpå kön finns en intagskontroll: högst **18** samtidiga autentiseringsarbeten, varav högst **12** får vara registrering/återställning. Minst 6 platser är alltså reserverade för login och andra lösenordsverifieringar. Högst **4** samtidiga arbeten får komma från samma klientadress, så en enda källa kan inte fylla kön; två normala användare bakom samma NAT kan fortfarande logga in. Dessutom får ett enskilt konto högst **4** samtidiga login/verifieringar. Kontot identifieras med en HMAC av den normaliserade e-postadressen (eller det verifierade användar-id:t) med en slumpad processhemlighet; rå e-post eller användar-id lagras aldrig i kartan, och kända och okända adresser följer samma regel. Posten lever bara medan arbetet pågår och tas bort i `finally`, även vid fel, timeout och avbruten anslutning. En väntande inloggningsfördröjning lämnar tillbaka sin plats innan väntan börjar (H3.7.13). Kontrollen har ingen väntelista och ingen timer, och läser X-Forwarded-For endast när `TRUST_PROXY=1` och `TRUST_PROXY_HOPS` är uttryckligen satta. Även här blir svaret `503 SERVICE_BUSY` med `Retry-After`.

Kontogränsen är en medveten avvägning: en angripare som känner till en adress kan hålla fyra samtidiga hashningar igång och få tillfälliga 503 för det kontot. Det ger ingen bestående låsning, räknas inte som ett misslyckat lösenordsförsök och är svagare än den befintliga kontospärren (fem fel ger 15 minuters väntan), som redan kan användas för samma sak. Gränsen är därför satt ovanför normal användning (fyra flikar/enheter) men långt under den globala kapaciteten.

Reset-token kontrolleras igen **efter** den asynkrona hashningen och inne i transaktionen. En token som går ut medan scrypt pågår förbrukas inte, parolähashen ändras inte och sessionerna raderas inte; hela transaktionen rullas tillbaka.

För den långa lasten finns `npm run test:load` (300 sekunder login + 300 sekunder blandad last). Efter varje lastfas kör den också edge-faser: samma källa och samma konto från många källor, många oberoende källor, stora auth-bodies, login+signup, login+reset, tre fyllnings-/tömningsvågor samt avbruten anslutning under hashning. Den kontrollerar till slut att scrypt-kön och admission är tomma i avstängningsloggen. Det är ett separat test eftersom det tar cirka elva minuter.

### Schemaversion och rollback

Databasschemat har `schema_version = 5`. H3.5 höjer versionen från 4 därför att H3.4 lade till `webhook_outbox.claimed_by` och `lease_until` utan att höja den: en H3.3-server (som också stöder 4) skulle annars acceptera databasen, ignorera leasen och kunna leverera en rad som en annan process redan äger. Med version 5 avvisar äldre kod databasen innan något skrivs. Kolumnerna och deras index läggs till idempotent även på en befintlig v4-databas; ingen rad, inget försöksantal och inget lease-värde ändras av migreringen. Versionen höjdes i H3.3 när `subscriptions.status_seq`, `webhook_outbox_retries` och ett outboxindex tillkom, och i H3.5 när lease-kolumnerna blev en del av schemat. H3.2 lade additiva kolumner och tabeller ovanpå version 3 utan att höja den – det är rättat här, eftersom ett versionsnummer som inte ändras när schemat ändras inte längre kan skilja en äldre server från en nyare.

En sparad version läses på den huvudanslutning vars filidentitet just har verifierats (H3.6.55), **innan** varje DDL, ALTER, backfill och WAL-läget. En databas med högre version avvisas därför utan att en enda rad, kolumn eller avvikelsestatus ändras (`Databasen har schema_version 6, men servern stöder högst 5`; huvudfilens SHA-256 är oförändrad). Ett värde som inte är ett icke-negativt heltal – `4x`, tomt, negativt – avvisas också i stället för att tyst tolkas som 0 och migreras. Saknas `schema_meta`, eller raden `schema_version` (en avbruten allra första start), behandlas databasen som version 0 och migreras.

Versionen läses på samma anslutning som filidentiteten verifierats på (H3.6.55), innan WAL-läget slås på och innan någon migrering körs. Ett avslag stänger anslutningen utan att skriva; huvudfilen och eventuella WAL/SHM-filer lämnas oförändrade. På ett helt skrivskyddat filsystem kan servern därför inte starta – den stoppar med ett tydligt fel i stället för att starta utan kontroll.

**H3.1 finns inte som commit i det här repot.** Det enda committade förstadiet är `dd01f19` (H3), som saknar både schema_version-kontroll och outbox. Att bara byta tillbaka koden är därför inte en säker rollback: `dd01f19` öppnar en v4-databas utan att klaga, känner inte igen outboxen och kan lämna köade händelser osända. Guards i H3.1/H3.2/H3.3 skyddar bara mot databaser med en **högre** version; kod utan guard påverkas inte av versionen. En säker rollback kräver en verifierad säkerhetskopia tagen före uppgraderingen.

Säker rollback kräver en verifierad säkerhetskopia tagen före uppgraderingen:

1. Stoppa servern helt och kontrollera att inga `-wal`/`-shm`-filer ligger kvar.
2. Kör `node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>` och fortsätt bara vid `PASS`.
3. Kontrollera att kopians `schema_version` är den förväntade för den kod du går tillbaka till.
4. Återställ enligt runbooken nedan och starta den äldre koden.
5. Verifiera efteråt: `/api/health`, `schema_version`, `PRAGMA foreign_key_check`, samt antal ordrar, prenumerationer och avvikelser mot kopian.

En återställning kastar bort allt som hänt efter kopian – även betalningar och webhookhändelser. Det är ett medvetet databortfall, inte en nedgradering.

`NODE_ENV` måste vara uttryckligen satt: `production` i drift, `development` lokalt och `test` i testsviten. Saknas variabeln, eller har den ett okänt värde, startar servern inte – ett saknat `NODE_ENV` får aldrig tyst ge svagare skydd. Kör lokalt med `NODE_ENV=development npm run dev` och i drift med `NODE_ENV=production npm start`.

I produktion gäller dessutom:

- `APP_ORIGIN` måste vara en ren **https**-adress och är obligatorisk i drift. En osäker, ogiltig eller saknad adress stoppar starten med ett tydligt fel: utan den kan varken verifieringslänkar eller återställningslänkar byggas.
- `COOKIE_SECURE` måste vara `1`, eller `auto` tillsammans med `TRUST_PROXY=1` bakom en betrodd TLS-proxy som sätter `X-Forwarded-Proto` och tar bort klientens egna värden för samma header. `COOKIE_SECURE=0` och en `auto` utan betrodd proxy stoppar starten, eftersom sessionscookien då skulle kunna skickas i klartext.
- Sessionscookien är `SameSite=Lax` som standard, eller `strict`. `COOKIE_SAMESITE=none` och `COOKIE_PARTITIONED=1` finns bara för inbäddade HTTPS-förhandsvisningar (t.ex. en panel) och **stoppar starten i produktion**; kör en sådan förhandsvisning med `NODE_ENV=development`.
- `REQUIRE_EMAIL_VERIFICATION=1` är obligatoriskt i produktion, tillsammans med `RESEND_API_KEY` och `MAIL_FROM`. Registreringen ger då ingen session förrän adressen är verifierad. Konton som fanns när kravet slogs på markeras som verifierade en gång (flagga i `schema_meta`), så befintliga användare låses inte ute.
- `TRUST_PROXY=1` kräver ett uttryckligt `TRUST_PROXY_HOPS` (1–5). Antalet hopp avgör vilket värde i `X-Forwarded-For` som räknas som klientens: värdet läses från höger, alltså det som den betrodda proxyn själv skrev, och måste vara en giltig IP-adress. Annars faller IP:t tillbaka på socket-adressen. `CF-Connecting-IP` används inte: headern kan sättas av klienten och kan inte verifieras utan en Cloudflare-allowlist. Cloudflare skickar även `X-Forwarded-For`; `TRUST_CF_CONNECTING_IP=1` avvisas i produktion.
- `RATE_LIMIT_STORE=sqlite` (standard) delar räknarna mellan alla processer som använder samma databas och överlever en omstart. `memory` avvisas i produktion.
- `PAYMENT_RECONCILIATION` måste vara `on` eller `off`. `off` avvisas i produktion när `STRIPE_SECRET_KEY` är satt, eftersom sparade återbetalningar och tvister då aldrig stäms av automatiskt.
- Med Secure-cookien sätter servern även `Strict-Transport-Security` (HSTS) på krypterade svar.
- `STRIPE_API_BASE` (lokal Stripe-attrapp för testerna) används **bara** när `NODE_ENV=test`. I alla andra fall används riktig Stripe.
- `CHECKOUT_RATE_WINDOW_MS` kan korta checkoutfönstret i testerna och läses **bara** när `NODE_ENV=test`. I drift är fönstret alltid tio minuter.
- `SVIX_SERVER_URL` (lokal Svix-attrapp) och `OUTBOX_RETRY_BASE_MS` (snabbare backoff) läses **bara** när `NODE_ENV=test`. I drift används riktig Svix och normal backoff.

Alla variabler finns dokumenterade i `.env.example`, inklusive betalningsuppgifterna för fakturaflödet (`PAYMENT_RECIPIENT`, `PAYMENT_BANKGIRO`, `PAYMENT_SWISH`, `PAYMENT_EMAIL`).

### Betalningshändelser, återbetalningar och tvister

Stripe-webhooken är idempotent: varje händelse-id behandlas en gång, och en order kan bara bli betald en gång. En betald händelse för ett okänt order-id svarar `500` så att Stripe levererar igen, och en avstämningspost sparas i `stripe_incidents` (händelse-id, session, betalningsreferens, belopp, valuta, tidpunkt och orsak – aldrig kortdata eller rå payload). Upprepade leveranser ger bara en post, och posten stängs när händelsen senare kan hanteras.

- **Full återbetalning** återkallar Premium för den ordern; perioden och betalningshistoriken ligger kvar. En full återbetalning är slutgiltig: en fördröjd eller upprepad delåterbetalning sänker inte läget, öppnar ingen ny manuell post och skriver inte över orderns förklaring.
- **Delåterbetalning** ändrar aldrig Premium automatiskt. Ordern noteras och händelsen sparas för manuell bedömning. En delåterbetalning som senare blir full stänger den tidigare manuella posten.
- **Öppen tvist** pausar perioden. Vunnen tvist återställer en pausad period; förlorad tvist återkallar Premium. En fördröjd tvisthändelse kan inte ändra en redan avgjord tvist.
- Händelser som inte kan kopplas till en order eller en period sparas som avstämningspost i stället för att tyst ignoreras.
- **Ordningen spelar ingen roll för det slutliga läget.** En återbetalning eller tvist som levereras innan betalningen sparas varaktigt – på ordern när den redan är kopplad, annars per `payment_intent`/`charge` i `payment_refunds` och `payment_disputes`. När betalningen sedan registreras tillämpas läget i samma transaktion: full återbetalning och förlorad tvist återkallar perioden direkt, en öppen tvist pausar den. En fullt återbetald order lämnar därför aldrig ett aktivt Premium. Delåterbetalning ändrar aldrig Premium automatiskt utan skapar en öppen avstämningspost för manuell bedömning.

  Saknar en `charge.refunded`- eller `charge.dispute.*`-händelse `payment_intent` hämtas det från Stripe (`GET /v1/charges/:id`) innan transaktionen öppnas. Det är Stripes egen koppling och alltså ingen gissning. Anropet görs aldrig i testsviten utan lokal attrapp, och bara när kopplingen inte redan kan avgöras lokalt. Misslyckas det, eller är charge-id:t delat mellan flera ordrar, sparas händelsen som en **öppen** avstämningspost och ingen Premium aktiveras eller ändras. Posten stängs först när en säker koppling har tillämpats.

- `metadata.order_id` är inte ensam sanning. Om charge-id:t eller `payment_intent` pekar ut en annan order än metadata gör, vidtas ingen åtgärd: händelsen sparas som `CHARGE_ORDER_MISMATCH` (eller `PAYMENT_MISMATCH`) och varken period eller återbetalning rörs. Samma sak gäller ett charge-id som finns på flera ordrar (`AMBIGUOUS_CHARGE`) och ett delat `payment_intent`.

  Stripe skickar `dispute.metadata` **tomt** – det ärver inte PaymentIntent-metadata. Kopplingen sker därför via `dispute.payment_intent` (och `dispute.charge`), aldrig via ett order-id i tvisten. En tvist som ännu inte kan kopplas till en order ligger kvar som `DISPUTE_UNKNOWN_ORDER` och stängs automatiskt när betalningen registreras och läget har tillämpats. En tvist som inte har någon kopplingsnyckel alls (varken betalning eller charge) gissas aldrig mot en order: den ligger kvar som öppen avstämningspost tills en administratör granskar den, och Premium kan då rättas med `POST /api/admin/stripe-incidents/:eventId/premium`.

- Ett charge-id används bara som väg till en order när ordern själv har sparat charge-id:t, eller när en redan sparad återbetalning/tvist med samma charge pekar ut **exakt en** betalning. Flera ordrar eller betalningar (eller ingen) ger ingen automatisk koppling: händelsen blir en manuell avstämningspost. Charge-id:t är aldrig i sig en ordernyckel.
- Flera tvister kan höra till samma order. Orderns `dispute_state` räknas fram ur alla tvister: förlorad väger tyngst, därefter öppen, sist vunnen. En vunnen tvist återställer Premium bara om ingen annan tvist för samma order är öppen eller förlorad; en förlorad tvist återkallar Premium och ordern visas som förlorad även om en annan tvist vanns.
- `charge.refunded` innehåller charge-metadata som Stripe kopierar från PaymentIntent, så order-id finns normalt där. Även om metadata skulle saknas sparas återbetalningen per `payment_intent`/`charge` och tillämpas vid betalningen. En delåterbetalning som senare blir full stänger den tidigare `PARTIAL_REFUND_MANUAL`-posten automatiskt.

### Mutabakat av ospårade återbetalningar och tvister (H3.6)

Bevis som inte kunde bindas till en order när händelsen kom ligger kvar i `payment_refunds` och `payment_disputes`. En köpost i `payment_reconciliation` ger dem en livscykel i stället för att bli liggande för alltid, eftersom Stripe inte levererar om en händelse som redan markerats som hanterad.

- **Arbetaren är begränsad.** Den kör var femte minut (`PAYMENT_RECONCILIATION_INTERVAL_MS`, lägst 60 sekunder), tar högst 20 poster per omgång och kan stängas av med `PAYMENT_RECONCILIATION=off` (avvisas i produktion när `STRIPE_SECRET_KEY` är satt). Utan `STRIPE_SECRET_KEY` gör den inga anrop. En post tas med en atomisk lease på 60 sekunder, så två processer aldrig försöker samtidigt; en kraschad process låser inte posten för alltid.
- **Kön fylls på löpande.** Varje omgång läser alla ospårade bevis i batchar (inte bara de första 500 vid uppstart), så ett längre avbrott kan inte lämna återbetalningar eller tvister utanför kön. `GET /api/admin/payment-evidence` visar `unqueuedTotal`: bevis som ännu saknar köpost.
- **Backoff, inte storm.** Ett tillfälligt fel (timeout, 429, 5xx, nätverk) ger nytt försök efter 5 min, 15 min, 1 timme, 6 timmar och därefter 24 timmar. Efter åtta försök blir posten `unverifiable` och kräver en människa. Ett bevis utan både charge-id och betalnings-id blir `unverifiable` direkt: det finns ingen koppling att verifiera och ingen gissning görs.
- **Ingen gissning.** En order binds bara när Stripe säger att charge-id:t tillhör exakt en betalning som i sin tur hör till exakt en order. E-post, belopp, tidpunkt eller kundlikhet används aldrig. Ett delat charge- eller betalnings-id ger `ambiguous` och ingen åtgärd.
- **Ingen automatisk återkallelse när verifieringen misslyckas.** Misslyckas Stripe-uppslaget ändras varken orderns `refund_state`/`dispute_state` eller periodens status. Först när kopplingen är verifierad tillämpas samma idempotenta funktioner som webhooken använder: full återbetalning och förlorad tvist återkallar, öppen tvist pausar, vunnen tvist återupptar. Delåterbetalning lämnar Premium aktivt och skapar en öppen manuell post.
- **Bara den egna ordern.** En ospårad rad som hör till en annan kund eller ett annat köp blockerar aldrig en ny checkout. Saknar en äldre session order-id får globala rader inte heller spärra aktiveringen; de ligger kvar som avstämningspost. Kön rör bara den order som beviset bevisligen hör till, aldrig en annan period för samma kund.
- **Admin.** `GET /api/admin/payment-evidence` listar ospårade bevis med könstatus (inga e-postadresser, kortdata eller rå payload). `POST /api/admin/reconciliation/run` kör en begränsad omgång manuellt (högst 20 poster, rate limit) och kräver Stripe-nyckel. `POST /api/admin/orders/:id/premium` återkallar, pausar eller återupptar Premium för exakt den orderns period när Stripe inte kan nås eller avvikelsen saknar egen periodkoppling. Den rör aldrig betalningen eller Stripes data, kräver en orsak och sparas append-only i `payment_admin_actions` tillsammans med utföraren. En redan återkallad period kan inte återuppstå, och en utgången pausad period kan inte återupptas.
- **Schema.** De två tabellerna är additiva och `schema_version` är kvar på 5. En äldre server ignorerar dem och rör inga befintliga rader; en äldre databas utan tabellerna startar den nya servern på, varefter de skapas idempotent. Det finns ett eget regressionstest för båda riktningarna.
- **Punkter och belöningar rörs inte.** En iade återkallar bara Premium för den berörda ordern. Intjänade poäng i `points_ledger`, historiken och redan inlösta ödelskoder ligger kvar oförändrade. Redan förbrukad Premium-användning (t.ex. AI-kvot) kan inte tas tillbaka och försöker inte heller göra det.

### Abonnemangshändelser till externa system

Abonnemangshändelser skickas via en **transactional outbox** (`webhook_outbox`): raden skrivs i samma databastransaktion som statusändringen och levereras först efter att transaktionen committats. Rullas transaktionen tillbaka skickas ingenting, och en period som skapas och återkallas i samma transaktion rapporteras aldrig som aktiverad.

- Händelserna är `subscription.activated`, `subscription.paused`, `subscription.resumed` och `subscription.revoked`. Payloaden innehåller alltid periodens slutliga `status`.
- Statusändringen och outbox-raden skrivs i **samma databastransaktion**. Kan raden inte skrivas rullas även statusändringen tillbaka – appens Premium och de externa händelserna kan inte glida isär. Ingen extern tjänst anropas inuti transaktionen.
- Varje övergång får en idempotensnyckel (`period-id + status + status_seq`). `status_seq` är ett monotont löpnummer som bara ökar vid en faktisk statusändring, så `pause → resume → pause` inom samma millisekund blir tre distinkta händelser. Rader som skrivits före schema v4 (där `status_seq` är 0) behåller den gamla nyckelformen, så en redan köad övergång inte dubbleras vid uppgraderingen. Outboxens unika nyckel är permanent, medan Svix `eventId` bara är unikt i cirka 24 timmar. Svix-fönstret är alltså **inte** en permanent dedupe-garanti; den lokala outboxen och `stripe_events` är det.
- En rad får en global, monoton sekvens när den skrivs. Leveransen är dessutom **ordnad per period**: en rad skickas inte om en tidigare rad för samma `subscription_id` ännu inte levererats – även om den ligger i backoff eller är dead-letter. Andra perioder blockeras inte. Det förhindrar att ett `resumed` går före det `paused` som aldrig kom fram.
- En misslyckad leverans ligger kvar med felorsak och försöks igen med backoff (30 s, 60 s, 2 min … högst en timme). Kön töms vid start, efter varje Stripe-händelse som ändrat en period och därefter varje minut. En trasig Svix-leverans påverkar aldrig svaret till Stripe. Ett `409` från Svix (samma händelse finns redan, t.ex. efter en krasch mellan leverans och markering) räknas som levererad: ingen dubblett skickas och raden fastnar inte i evig retry.
- `429`, timeout och `5xx` är tillfälliga och retryas vidare. Permanenta `4xx` (utom `408`, `409` och `429`) blir **dead-letter** efter tre försök: raden ligger kvar med felorsak, försöksantal och tidpunkt, men skickas inte automatiskt igen. Dead-letter-rader raderas aldrig och räknas inte som levererade. En administratör kan lista dem på `GET /api/admin/webhook-outbox?limit=&cursor=` och köa om en rad med `POST /api/admin/webhook-outbox/:id/retry`; listan innehåller ingen payload, inget användar-id och inga betalningsuppgifter. En omkörning avvisas med `409` om en nyare händelse för samma period redan levererats (`NEWER_EVENT_DELIVERED`) eller om radens status inte längre är periodens (`STALE_EVENT`); annars köas den om. Varje försök sparas i `webhook_outbox_retries` (admin-id, händelse-id, tidigare dead-letter/tidigare försök, resultat och orsak).

### Kontoradering och betalningshistorik

Ett köp är en bokföringspost. När ett konto raderas tas kopplingen till kontot bort (`payment_orders.user_id` blir `NULL`), medan orderns belopp, plan, referens och Stripes betalnings-id ligger kvar. Prenumerationen (behörigheten) raderas med kontot och kan aldrig återaktiveras automatiskt. Tvister anonymiseras på samma sätt men behåller orderkopplingen. Därmed kan återbetalningar, tvister och avstämning hanteras även efter en radering, utan att mer personuppgifter än nödvändigt sparas. Hur länge historiken ska sparas är ett rättsligt beslut och ska inte avgöras av koden.

Betalningsskrivningar sker aldrig blint efter ett `await`. Checkout och confirm kontrollerar sessionen och kontot igen innan en order eller period sparas. Har kontot raderats under väntan avbryts i stället den externa Checkout-sessionen som en separat kompensationsåtgärd. En betalning som ändå kommer för ett raderat konto bokförs anonymt, aktiverar inget och sparas som avstämningspost för manuell återbetalning.

## Säkerhetskopiering och återställning

Sessionscookies lagras endast som SHA-256-hashar i databasen, och databasen körs i WAL-läge. En säkerhetskopia får därför **inte** tas med `cp` eller `tar` på `data/studyreward.db*`: en sådan kopia kan bli inkonsekvent (WAL:en ligger i en separat fil) och kan bära med sig gamla sidor med känsligt innehåll.

Använd det medföljande skriptet, som skapar en konsekvent kopia med `VACUUM INTO`, arkiverar uppladdningarna och skriver `SHA256SUMS`:

```bash
node scripts/backup.mjs              # data/backups/clean-<tidsstämpel>/
node scripts/backup.mjs --keep 7     # rapporterar retention mot 7 backuper
node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>   # read-only kontroll
```

Skriptet raderar aldrig något. Retention rapporteras och hanteras manuellt. Kontrollera när som helst att inga råa sessionstoken ligger kvar på disk:

```bash
node scripts/verify-token-storage.mjs
```

### Återställning från en säkerhetskopia

**Servern måste vara stoppad under hela återställningen.** SQLite återställer en WAL-fil till den databasfil som ligger bredvid den, utan att kontrollera vilken databas WAL:en kommer från. Ligger `studyreward.db-wal` eller `studyreward.db-shm` kvar när databasen byts ut kan den gamla databasens sidor skrivas in i den återställda kopian, med trasig databas eller återuppståndna rader som följd. Startas servern innan kontrollerna är klara kan den dessutom hinna skriva till en halvåterställd databas.

Kontrollera först att backupen är komplett. Kommandot är read-only: det läser bara kopior i en tillfällig katalog och rör varken live-databasen eller backupkatalogen.

```bash
node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>
```

Det ska sluta med `PASS`. Fortsätt inte vid `FAIL`. Verifieringen avvisar bland annat kvarlämnade `-wal`/`-shm`-filer, dubbletter i `SHA256SUMS`, symlänkar och hårda länkar i arkivet, poster utanför `uploads/`, uppladdningar som saknas i arkivet, felaktiga filantal och databaser som saknar appens tabeller.

Stoppa servern och kör sedan återställningen:

```bash
node scripts/restore.mjs data/backups/clean-<tidsstämpel> --yes
```

Ange `--port <port>` om servern använder en annan port än 3000, och `--data-dir <katalog>` om datan ligger någon annanstans än i `./data`. Utan `--yes` gör skriptet ingenting.

Skriptet arbetar i den här ordningen:

1. **Kontrollerar att servern är stoppad.** Porten måste vara ledig, ingen annan process får ha databasen öppen och `data/server.pid` får inte peka på en körande server. Saknas `tar` avbryts återställningen direkt.
2. **Verifierar backupen** med samma kontroller som `--verify`.
3. **Tar en pre-restore-backup** av nuvarande databas och uppladdningar (`data/backups/pre-restore-<tidsstämpel>`) och verifierar den. Saknas databasfilen men `data/uploads` finns, sparas uppladdningarna i stället i en egen verifierad arkivkopia (`data/backups/pre-restore-uploads-<tidsstämpel>`), så att de aldrig raderas utan att först ha säkrats.
4. **Förbereder allt i en privat arbetskatalog** (`data/.restore-<tidsstämpel>`): databasen kopieras och kontrolleras mot backupens SHA-256, uppladdningarna packas upp där, och varje uppladdning i databasen måste finnas i arkivet med rätt storlek.
5. **Byter in databasen och uppladdningarna med atomiska namnbyten.** Den gamla databasen och de gamla uppladdningarna flyttas undan – de raderas aldrig direkt.
6. **Verifierar resultatet:** databasens SHA-256 ska vara identisk med backupens, integritet och främmande nycklar ska vara okej, och uppladdningarna ska vara byte-identiska med det verifierade arkivet. Först därefter tas arbetskatalogen bort.

Behörigheterna sätts automatiskt: kataloger 700 och känsliga filer 600.

Misslyckas något steg avbryts återställningen och live-datat lämnas orört. Misslyckas något **efter** att bytet har påbörjats rullas det tillbaka automatiskt, och skriptet kontrollerar att databasen och uppladdningarna är identiska med utgångsläget innan det avslutar med felkod. Dödas processen mitt i bytet (strömavbrott, `kill -9`) ligger en journal kvar i arbetskatalogen, och nästa körning rullar då tillbaka den avbrutna återställningen innan den gör något annat.

Både `backup.mjs` och `restore.mjs` tar ett exklusivt lås (`data/.backup.lock`) medan de arbetar. Startas en säkerhetskopiering eller återställning medan en annan körning pågår avbryts den direkt med ett tydligt fel, i stället för att båda byter ut data under varandra. Låset innehåller pid och processtart; ett lås från en process som inte längre körs tas över automatiskt.

Vid återstart används journalen bara för att avsluta en pågående återställning. Är den markerad som `done` eller `rolled-back` behandlas den som historik och kan aldrig rulla tillbaka eller blockera en senare återställning. Enda undantaget är om databasen saknas eller inte är en SQLite-fil – då läggs kopian i arbetskatalogens `previous/` tillbaka och verifieras mot journalens `beforeDbHash`/`beforeUploadsDigest`. Saknar journalen dessa värden skrivs det uttryckligen ut att verifieringen är ofullständig och att datat måste kontrolleras manuellt. Servern kontrolleras vara stoppad både före och efter recovery.

Recovery körs **innan** den nya backupens sökväg har verifierats. En felstavad sökväg kan därför först avsluta en tidigare avbruten återställning och därefter avbryta med fel. Det är avsiktligt – ett avbrutet byte ska alltid avslutas – men innebär att live-datat kan ha ändrats även när kommandot i övrigt misslyckas.

Kvarlämnade arbetskataloger (`.restore-*`) rapporteras alltid men raderas aldrig automatiskt. Deras storlek redovisas, och de kan städas med:

```bash
node scripts/restore.mjs --clean-workdirs --yes
```

Vill du bara se vad som skulle tas bort kör du en skrivskyddad dry-run:

```bash
node scripts/restore.mjs --clean-workdirs --dry-run
```

Dry-run kräver inget `--yes`, tar inget lås, kontrollerar inte servern och skriver ingenting i datakatalogen. Saknas datakatalogen avslutar den med beskedet att det inte finns något att städa. Den visar `SKULLE TA BORT` respektive `BEHÅLLEN` med samma verifiering och samma skäl som den riktiga städningen; den enda filskrivningen sker i en privat katalog under `TMPDIR` med databas- och uppladdningskopior.

Den katalogen städas vid normal avslutning, vid `process.exit()` och vid hanterade `SIGINT`/`SIGTERM` (exit 130 respektive 143). `SIGKILL` och plötsliga strömavbrott kan inte fångas – då kan en `studyreward-clean-*`-katalog ligga kvar i `TMPDIR`. Den är 700, innehåller bara kopior av redan existerande data och används aldrig av återställningen; den kan tas bort manuellt. Se [runbooken för backup och återställning](docs/restore-runbook.md).

Städningen kräver att servern är stoppad, att låset kan tas och att `data/studyreward.db` finns och är en giltig SQLite-fil. Utan `--yes` görs ingenting (exit 2). Den raderar bara:

- kataloger **utan** journal där `previous/` är tom (inget att förlora), och
- kataloger med fas `done` eller `rolled-back` där hela innehållet i `previous/` bevisligen finns i den angivna pre-restore-backupen: `previous/studyreward.db` måste ha samma SHA-256 som journalens `beforeDbHash`, `previous/uploads` samma digest som `beforeUploadsDigest`, och båda måste dessutom motsvara innehållet i den verifierade backupen (databasen jämförs via en deterministisk `VACUUM INTO`-kopia, uppladdningarna fil för fil).

Saknas journal, hashvärden eller en verifierbar backup – eller stämmer något inte – behålls hela katalogen och skälet skrivs ut. Inga backuper och ingen live-data rörs.

Kataloger utan journal kan alltså behandlas olika beroende på `previous/`: är den tom tas katalogen bort som en ofarlig rest, men innehåller den filer behålls den och både återställning och städning stoppar med hänvisning till manuell granskning. En katalog som blir kvar efter ett avbrott mitt under städningen hanteras på samma sätt vid nästa körning: har journalen kvarstått städas den som vanligt, annars gäller regeln ovan. Ta bort en sådan katalog manuellt först när du kontrollerat att innehållet finns i en verifierad backup.

`fsync` av kataloger (`previous/`, `staging/`, `data/`) görs före varje journalanteckning. På filsystem som inte stöder fsync av kataloger (vissa nätverks- och FUSE-filsystem) ignoreras felet: datat är då skrivet, men katalogposternas varaktighet vid ett strömavbrott kan inte garanteras.

Uppladdningar som skapades **efter** backupen finns inte i backupen, men de raderas inte: de finns kvar i pre-restore-backupen och kan plockas fram därifrån om de behövs. Efter en lyckad återställning innehåller `data/uploads` exakt de filer som hör till den återställda databasen, utan föräldralösa filer.

Starta servern först när skriptet har skrivit att återställningen är genomförd och verifierad:

```bash
node scripts/verify-token-storage.mjs
npm start
```

Kör alltid `node scripts/verify-token-storage.mjs` efter en återställning, särskilt av en äldre kopia. Startskriptet kör eventuella migreringar och städar gamla session-sidor med `VACUUM` när en migrering faktiskt genomförts.

### Verifiera alla backuper

```bash
npm run verify-backups                 # data/backups
npm run verify-backups -- /väg/till/backuper
```

Kommandot läser varje backup, rapporterar den separat och avslutar med exit 1 om någon är felaktig. Det använder samma verifiering som `backup.mjs --verify` och `restore.mjs`, och ändrar, reparerar eller raderar aldrig en backup.

Exit 1 ges också när katalogen är tom, när en backup har mode 0755 eller när en backup ägs av en annan uid än backupkatalogen. Det är avsiktligt: övervakningen använder exitkoden som larm (`docs/monitoring.md`). Flaggan `--allow-empty` finns bara för övningskörningar.

### Rätta äldre uppladdningars behörigheter

Filer som skapades före H3.6.97 kan vara 0644. Kommandot nedan ändrar bara mode (0600 för filer, 0700 för kataloger), hoppar över symboliska länkar och rör aldrig innehållet. Det är en torrkörning utan `--apply`:

```bash
node scripts/fix-upload-permissions.mjs --data-dir data           # torrkörning
node scripts/fix-upload-permissions.mjs --data-dir data --apply   # ändrar mode
```

### Tester

Återställningslogiken har permanenta tester som körs helt isolerat i en egen katalog under `TMPDIR` – de läser eller kopierar aldrig live-data och kräver ingen befintlig backup:

```bash
npm run test:restore
```

Sviten bygger egna fixturdatabaser, kör hela återställningsflödet och täcker glad väg, avbrutna byten i samtliga tio faser, rollback, journalfel, städning, kopplingskontroll, `--dry-run`, `SIGINT`/`SIGTERM`, saknad eller otillgänglig `TMPDIR` och samtidig dry-run och städning. De negativa kontrollerna bygger en kopia av `restore.mjs` med skyddet avstängt och visar att det är skyddet som stoppar raderingen. Backupverifieringen har egna tester, inklusive avsiktligt skadade kopior.

```bash
npm test              # hela sviten: npm run test:restore && npm run test:backups
KEEP_TMP=1 npm test   # behåll testernas katalog under TMPDIR för felsökning
```

Testernas katalog städas automatiskt vid avslut, även vid fel; `KEEP_TMP=1` är enda undantaget.

### Rökprov mot en körande testserver

`scripts/smoke-test.mjs` prövar hela flödet över HTTP med samma HttpOnly-sessioncookie som webbläsaren – ingen Bearer-token, ingen token i URL eller på disk. Det körs bara mot en lokal testinstans med en uttryckligen angiven datakatalog under `TMPDIR`:

```bash
DATA_DIR=/tmp/sr-smoke BASE=http://127.0.0.1:3100 node scripts/smoke-test.mjs
```

Rökprovet avvisar `NODE_ENV=production`, en `DATA_DIR` utanför `TMPDIR` och en `BASE` som inte är loopback. Det kontrollerar att servern använder samma databas, att CSRF-skyddet nekar en cookie-mutation utan appens header och att utloggning rensar sessionen. Det anropar aldrig `/api/chat` och därmed ingen AI-, Stripe-, Svix- eller e-posttjänst.

Testkrokarna (`STUDYREWARD_RESTORE_TEST`) är avstängda om inte `NODE_ENV=test` är satt: en produktionskörning med variabeln satt avbryts innan något rörs.

## Struktur

```
server/        HTTP-server, databas, auth, poängmotor, AI-proxy, fil- och textutdrag
content/       Lgr22, kataloguppslag, lektioner och frågebanker
public/        Frontend (vanilla ES-moduler), vyer och stilar
scripts/       Innehållsvalidering, admin-verktyg, backup och återställning
docs/          Runbook för backup och återställning
data/          SQLite-databas (skapas vid start, versionshanteras inte)
```
