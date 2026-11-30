# Study Reward

Study Reward gör varje studietimme till ett steg närmare en belöning. Appen hjälper elever att studera, följa sin progress och samla poäng som kan lösas in mot belöningar.

Den här versionen är en fungerande app med server, databas och inloggning – inte bara en landningssida. Landningssidan ligger kvar i `index.html`.

## Starta

Kräver Node.js 24 eller senare (inbyggd `node:sqlite`; `unpdf` för PDF-text kräver Node 24). Beroendena är `unpdf` (PDF-text) och `svix` (utgående webhooks); installera med `npm install`.

```bash
npm start          # http://localhost:3000
npm run dev        # samma server med --watch
npm run check      # syntaxkontroll + innehållsvalidering
```

Första gången skapas `data/studyreward.db` automatiskt med tabeller och exempel-erbjudanden.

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

Premium kontrolleras alltid i backend. En Free-användare kan inte låsa upp Premium genom att ändra klientkod eller skicka egna anrop. Den separata Quiz-delen (`#/quiz`) kräver Premium både i menyn och i API:t (`/api/premium/quiz/*`); Free behåller all teori och de 30 frågorna efter varje teoriavsnitt.

## Funktioner

- **Konton och sessioner** – registrering, inloggning, utloggning, radering av konto. Lösenord hashas med scrypt, sessionen ligger i en httpOnly-cookie med token-fallback för inbäddade förhandsvisningar.
- **Navigering** – fast sidomeny på desktop och en fast bottenmeny med sex flikar (Hem, Studera, Quiz, Chatt, Timer, Belöningar) på mobil. Aktuell sida markeras och sidinnehållet har plats ovanför listen.
- **Årskursval** – endast svensk grundskola, årskurs 1–9 enligt Lgr22. Årskursen väljs vid registreringen och kan ändras på kontot. Allt innehåll, alla övningar och alla quizfrågor är kopplade till vald årskurs.
- **Studieområden** – 296 områden i årskurs 1–9. Varje område har en sexdelad standardlektion, sex övningar och ett 30-frågorsquiz. Lektionen kan läsas utan AI-coachen och anpassas efter årskursens djup.
- **Quiz** – 30 frågor med fyra alternativ, automatisk rättning, förklaring per fråga, 20 poäng per rätt svar och 50 bonuspoäng vid fullt resultat. Alla områden har en frågebank; matematikfrågor genereras per årskurs och övriga områden använder begrepps- och förståelsefrågor.
- **StudieTimer** – start, paus, stopp, dagens/veckans/totala tid, veckodiagram och studiedagar.
- **Poäng** – poäng ges endast för rätta svar: 1 poäng grundläggande, 2 medel, 3 avancerad. Varje fråga har en unik nyckel per elev, så poängen delas ut exakt en gång även om eleven gör om quizet eller provet. Läsning, uppladdning, chatt och timer ger inga poäng.
- **Prov** – övningsprov med 5–40 frågor, högst 100 minuters tidsgräns, autosparning, automatisk inlämning när tiden tar slut och resultat per kunskapsområde med rekommendationer. Prov kan göras om; nya frågor kan ge poäng.
- **Utveckling** – resultat per ämne och område, rätt/fel, poäng, 14-dagarsdiagram, provhistorik och rekommendationer. Premium får dessutom en personlig studieplan (AI eller regelbaserad) utifrån mål, tid och resultat.
- **Föräldrafunktion (åk 1–6, ingår i Free)** – upp till fem barnprofiler per föräldrakonto, egen årskurs och egen poängsaldo, belöningar som föräldern skapar samt inlösenförfrågningar som föräldern godkänner eller avslår. Barnläget kan inte ändra förälderns inställningar eller godkänna sina egna belöningar.
- **Belöningar** – nivåer (1 000 / 2 500 / 5 000 poäng), erbjudanden, unika koder vid inlösen, poängavdrag och historik. Erbjudandena är tydligt markerade som exempel tills avtal finns.
- **AI-coach** – ett separat stöd i Chat-fliken, inte lektionskällan. Coachen anpassas efter elevens årskurs och svarar på elevens språk. Ladda upp PDF, Word (DOCX), PowerPoint (PPTX), text eller bilder (max 15 MB), bifoga dem till en fråga och få förklaringar, sammanfattningar och övningsfrågor som bygger på materialet. **Mina studiematerial** listar, visar och raderar elevens filer. Materialet är privat per konto och originalfilerna lagras utanför webbroten.
- **Administration** – administratörer kan skapa, redigera, aktivera/avaktivera och ta bort erbjudanden.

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

AI-coachen använder i första hand **Groq Cloud** med en server-side nyckel i `GROQ_API_KEY`. Groqs gratisnivå kräver inget betalkort och använder enligt Groqs villkor inte API-input för att träna modeller. Ingen OpenAI-nyckel behövs.

Gratisnivån ger i skrivande stund 30 anrop/minut, 1 000 anrop/dag, 8 000 tokens/minut och 200 000 tokens/dag per modell. Det räcker för utveckling och mindre elevgrupper, inte för en hel skola. Appen begränsar därför Free till 10 AI-meddelanden per dag (svensk midnatt) och Premium till 300 per dag med högst 20 per minut, samt kortar materialet så att en fråga ryms inom gratisgränsen.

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

`node scripts/ai-e2e.mjs` startar en lokal OpenAI-kompatibel testserver och en tillfällig appinstans. Testet laddar upp en PDF med fotosyntesfakta, bifogar den i chatten och verifierar att dokumenttexten når modellanropet och att svaret använder innehållet. Det kontrollerar även DOCX/PPTX-utdrag, bilddelar, materialbibliotek, radering och att en annan elev inte kommer åt filerna. Testet kräver ingen riktig API-nyckel; det bevisar uppkopplingen och dokumentflödet, inte en viss modells svar.

`node scripts/ai-live-test.mjs` är det skarpa testet mot den körande servern. Det fungerar direkt med det tillfälliga Pollinations-läget, eller med Groq om `GROQ_API_KEY` finns. Skriptet laddar upp en PDF, ställer en fråga om innehållet, skriver ut modellens svar och kontrollerar att dokumentets fakta finns med. Pollinations tillåter en fråga per 30 sekunder, så vänta en stund om testet precis har kört en annan AI-fråga.

## Administration

Registrera ett konto i appen och gör det till administratör:

```bash
npm run seed:admin -- namn@skola.se
```

Logga sedan in och öppna **Admin** i menyn.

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
- Uppladdningar begränsas till 15 MB och en vitlista av filtyper.
- AI-nycklar läses endast på servern; `GROQ_API_KEY` skickas aldrig till webbläsaren.
- Integritetspolicy och villkor finns på `/integritet.html` och `/villkor.html`.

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
