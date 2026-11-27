// Moderna språk – nivå 2 och nivå 5 (Gy25).
//
// Bankerna är språkoberoende och beskriver färdigheter och arbetssätt som gäller
// oavsett vilket modernt språk eleven läser.

export const modernaSprak2 = {
  'vardaglig-kommunikation': {
    title: 'Vardaglig kommunikation',
    summary:
      'Kapitlet behandlar hur man samtalar i vardagliga situationer, ställer frågor, berättar och anpassar sitt språk efter sammanhanget.',
    concepts: ['samtalsstrategi', 'artighet', 'frågeord', 'register', 'uttal'],
    intro: [
      'Muntlig kommunikation i vardagen kräver både ordförråd och strategier för att hålla samtalet igång.',
      'Kapitlet behandlar hur man samtalar, frågar och berättar i vardagliga situationer.',
    ],
    parts: [
      {
        heading: '1. Samtalsmönster',
        paragraphs: [
          'Hälsningsfraser, artighetsfraser och avsked följer kulturella mönster.',
          'Att inleda, hålla kvar och avsluta ett samtal är separata färdigheter.',
          'Turtagning skiljer sig mellan språk och kulturer.',
        ],
      },
      {
        heading: '2. Frågor och svar',
        paragraphs: [
          'Frågeord och ordföljd skiljer sig mellan språk och måste tränas separat.',
          'Korta svar kan låta avvisande i vissa kulturer och naturliga i andra.',
          'Att be om upprepning eller förtydligande är en viktig strategi.',
        ],
      },
      {
        heading: '3. Att berätta',
        paragraphs: [
          'Berättelser i vardagen bygger på tidsmarkörer och bindeord.',
          'Tempusval avgör om händelsen uppfattas som pågående eller avslutad.',
          'Små berättelser om vardagliga händelser tränar både flyt och ordförråd.',
        ],
      },
      {
        heading: '4. Anpassning',
        paragraphs: [
          'Språket anpassas efter vem man talar med och situationen.',
          'Formellt och informellt tilltal skiljer sig mellan språk.',
          'Uttal och intonation påverkar begripligheten mer än enstaka grammatiska fel.',
        ],
      },
    ],
    model: {
      title: 'Modell: samtalet',
      formula: 'inledning + turtagning + innehåll + avslut',
      symbols: [
        { symbol: 'samtalsstrategi', meaning: 'sätt att hålla samtalet igång' },
        { symbol: 'register', meaning: 'anpassning av språket efter situation' },
        { symbol: 'turtagning', meaning: 'hur talare växlar i ett samtal' },
      ],
      note: 'Att kunna be om förtydligande är en färdighet, inte ett misslyckande.',
    },
    process: {
      title: 'Förbered ett vardagligt samtal',
      steps: [
        { label: '1. Bestäm situationen', text: 'Formell eller informell?' },
        { label: '2. Samla fraser', text: 'Hälsning, frågor och avslut.' },
        { label: '3. Förbered nyckelord', text: 'Vilka ord behövs för ämnet?' },
        { label: '4. Träna uttal', text: 'Säg fraserna högt flera gånger.' },
        { label: '5. Genomför och utvärdera', text: 'Vad gick bra och vad behöver tränas?' },
      ],
      note: 'Träna hela fraser, inte enskilda ord. Fraser ger flyt snabbare.',
    },
    example: {
      title: 'Genomfört exempel: köpa en biljett',
      steps: [
        { label: '1. Situationen', text: 'Köp av biljett vid en kassa.' },
        { label: '2. Fraserna', text: 'Hälsning, önskemål, fråga om pris och tack.' },
        { label: '3. Nyckelorden', text: 'Biljett, tid, tur och retur, betala.' },
        { label: '4. Uttalet', text: 'Fraserna sägs högt med rätt betoning.' },
        { label: '5. Utvärderingen', text: 'Förståelsen fungerade men siffror behöver tränas mer.' },
      ],
    },
    misconceptions: [
      { myth: 'Man måste tala felfritt för att göra sig förstådd.', correction: 'Begriplighet är viktigare än felfrihet.' },
      { myth: 'Artighetsfraser är likadana i alla språk.', correction: 'De följer kulturella mönster och måste läras separat.' },
      { myth: 'Att be om upprepning visar okunskap.', correction: 'Det är en fungerande samtalsstrategi.' },
      { myth: 'Uttal kommer automatiskt med tiden.', correction: 'Uttal behöver medveten träning.' },
    ],
    exam: [
      'Kunna inleda, hålla och avsluta ett samtal.',
      'Kunna ställa frågor med korrekt ordföljd.',
      'Kunna berätta om en vardaglig händelse.',
      'Kunna anpassa språket efter situation.',
      'Kunna använda strategier när något inte förstås.',
      'Kunna motivera val av fraser i en situation.',
    ],
    inquiry: 'Genomför ett rollspel i en vardaglig situation och utvärdera din insats.',
    assessment:
      'Du visar att du kan området när du kan samtala begripligt och situationsanpassat.',
  },

  'text-och-lyssna': {
    title: 'Text och lyssna',
    summary:
      'Kapitlet behandlar strategier för att förstå talat och skrivet språk, hur man läser olika texttyper och hur man hanterar okända ord.',
    concepts: ['läsförståelse', 'lyssnadsförståelse', 'texttyp', 'sammanhang', 'strategi'],
    intro: [
      'Receptiv förmåga bygger på att kunna förstå helhet utan att kunna varje ord.',
      'Kapitlet behandlar strategier för läs- och lyssnadsförståelse.',
    ],
    parts: [
      {
        heading: '1. Läsa för olika syften',
        paragraphs: [
          'Översiktsläsning ger en bild av innehållet, detaljäsning ger exakta uppgifter.',
          'Texttypen styr hur man läser, till exempel meny, nyhet eller brev.',
          'Rubriker och inledningar ger förväntningar som underlättar förståelsen.',
        ],
      },
      {
        heading: '2. Förstå okänt språk',
        paragraphs: [
          'Okända ord kan förstås genom sammanhanget och ordens delar.',
          'Att gissa medvetet och sedan kontrollera är effektivare än att slå upp allt.',
          'Internationella ord och lånord ger ofta ledtrådar.',
        ],
      },
      {
        heading: '3. Lyssna',
        paragraphs: [
          'Lyssna först efter helheten och nyckelinformation, sedan efter detaljer.',
          'Talhastighet, dialekt och bakgrundsljud påverkar förståelsen.',
          'Att lyssna flera gånger på samma material ger bättre resultat än att byta ofta.',
        ],
      },
      {
        heading: '4. Anteckna och sammanfatta',
        paragraphs: [
          'Anteckningar med nyckelord hjälper minnet och förståelsen.',
          'Att sammanfatta vad man hört eller läst visar om man förstått.',
          'Egna ord i sammanfattningen är ett tecken på förståelse.',
        ],
      },
    ],
    model: {
      title: 'Modell: receptiv strategi',
      formula: 'förhandsbild + helhet + detalj + kontroll',
      symbols: [
        { symbol: 'texttyp', meaning: 'kategori av text med egna mönster' },
        { symbol: 'sammanhang', meaning: 'omgivning som hjälper tolkningen' },
        { symbol: 'nyckelinformation', meaning: 'det viktigaste innehållet i ett budskap' },
      ],
      note: 'Förstå helheten först. Att fastna på ett ord stoppar resten av texten.',
    },
    process: {
      title: 'Arbeta med en främmande text',
      steps: [
        { label: '1. Titta först', text: 'Rubrik, bild och texttyp.' },
        { label: '2. Läs översiktligt', text: 'Vad handlar texten om?' },
        { label: '3. Läs detaljerat', text: 'Markera nyckelord och okända ord.' },
        { label: '4. Gissa och kontrollera', text: 'Slå upp det som är avgörande.' },
        { label: '5. Sammanfatta', text: 'Återge innehållet med egna ord.' },
      ],
      note: 'Slå inte upp varje ord. Välj ut det som behövs för att förstå helheten.',
    },
    example: {
      title: 'Genomfört exempel: en nyhetsartikel',
      steps: [
        { label: '1. Översikten', text: 'Rubriken handlar om en trafikförändring.' },
        { label: '2. Helheten', text: 'Artikeln beskriver en ny busslinje.' },
        { label: '3. Detaljerna', text: 'Tider, hållplatser och startdatum antecknas.' },
        { label: '4. Kontrollen', text: 'Två okända ord slås upp och visar sig vara avgörande.' },
        { label: '5. Sammanfattningen', text: 'Innehållet återges på tre meningar.' },
      ],
    },
    misconceptions: [
      { myth: 'Man måste förstå varje ord för att förstå texten.', correction: 'Helheten går ofta att förstå utan alla ord.' },
      { myth: 'Att slå upp allt direkt är effektivast.', correction: 'Det bryter läsningen. Gissa först och kontrollera sedan.' },
      { myth: 'Lyssningsträning ger bara effekt med infödda talare.', correction: 'Inspelat material i olika tempon fungerar bra.' },
      { myth: 'Sammanfattning är onödig om man förstått.', correction: 'Sammanfattning synliggör om förståelsen är verklig.' },
    ],
    exam: [
      'Kunna anpassa läsningen efter syfte och texttyp.',
      'Kunna förstå okända ord genom sammanhanget.',
      'Kunna lyssna efter nyckelinformation.',
      'Kunna anteckna det viktigaste ur en text.',
      'Kunna sammanfatta ett innehåll med egna ord.',
      'Kunna motivera en lässtrategi för en texttyp.',
    ],
    inquiry: 'Läs en autentisk text och en ljudfil och sammanfatta båda på målspråket.',
    assessment:
      'Du visar att du kan området när du kan förstå och sammanfatta talat och skrivet språk.',
  },

  'form-och-struktur': {
    title: 'Form och struktur',
    summary:
      'Kapitlet behandlar språkets former på nivå 2: tempus, böjning, ordföljd och hur formerna används i kommunikationen.',
    concepts: ['tempus', 'böjning', 'ordföljd', 'pronomen', 'satsdel'],
    intro: [
      'Grammatik är ett verktyg för att göra sig förstådd, inte ett mål i sig.',
      'Kapitlet behandlar de former som behövs för att kommunicera på nivå 2.',
    ],
    parts: [
      {
        heading: '1. Verb och tempus',
        paragraphs: [
          'Tempus visar när något sker och om det är avslutat eller pågående.',
          'Oregelbundna verb måste läras in som hela former.',
          'Hjälpverb används för att bilda sammansatta tider.',
        ],
      },
      {
        heading: '2. Böjning',
        paragraphs: [
          'Substantiv, adjektiv och pronomen påverkas av genus, numerus och kasus beroende på språk.',
          'Kongruens innebär att ordens former stämmer överens.',
          'Fel i böjning stör sällan förståelsen men påverkar intrycket av språklig säkerhet.',
        ],
      },
      {
        heading: '3. Ordföljd',
        paragraphs: [
          'Påståenden, frågor och negeringar har olika ordföljd i många språk.',
          'Bisatser följer ofta andra mönster än huvudsatser.',
          'Ordföljdsfel är vanliga vid överföring från svenskan.',
        ],
      },
      {
        heading: '4. Form och betydelse',
        paragraphs: [
          'Samma form kan ha flera funktioner, och samma funktion kan uttryckas på flera sätt.',
          'Formval påverkar artighetsgrad och nyans.',
          'Grammatiken ska tränas i sammanhang, inte bara som tabeller.',
        ],
      },
    ],
    model: {
      title: 'Modell: satsen',
      formula: 'subjekt + verb + objekt + bestämning',
      symbols: [
        { symbol: 'kongruens', meaning: 'överensstämmelse mellan ords former' },
        { symbol: 'tempus', meaning: 'form som anger tid' },
        { symbol: 'hjälpverb', meaning: 'verb som bildar sammansatta former' },
      ],
      note: 'Lär formerna i exempelmeningar. Lösa tabeller fastnar sällan i det aktiva språket.',
    },
    process: {
      title: 'Bearbeta ett grammatiskt fel',
      steps: [
        { label: '1. Hitta felet', text: 'Vilken form avviker från mönstret?' },
        { label: '2. Bestäm regeln', text: 'Vilken regel gäller här?' },
        { label: '3. Jämför med svenska', text: 'Är felet överföring från svenskan?' },
        { label: '4. Skriv om', text: 'Formulera meningen korrekt.' },
        { label: '5. Träna', text: 'Använd formen i tre egna meningar.' },
      ],
      note: 'Rätta egna fel i egna texter. Det ger starkare inlärning än att rätta andras.',
    },
    example: {
      title: 'Genomfört exempel: tempusfel i en berättelse',
      steps: [
        { label: '1. Felet', text: 'Berättelsen växlar mellan dåtid och nutid.' },
        { label: '2. Regeln', text: 'Huvudhandlingen ska hållas i samma tempus.' },
        { label: '3. Jämförelsen', text: 'Svenskans tempusanvändning skiljer sig på några punkter.' },
        { label: '4. Omskrivningen', text: 'Alla verbs former förs till dåtid.' },
        { label: '5. Träningen', text: 'Fem egna meningar skrivs i samma tempus.' },
      ],
    },
    misconceptions: [
      { myth: 'Grammatik är onödigt om man gör sig förstådd.', correction: 'Formerna behövs för precision och trovärdighet.' },
      { myth: 'Alla språk har samma ordföljd.', correction: 'Ordföljd skiljer sig och kräver separat träning.' },
      { myth: 'Oregelbundna verb kan härledas med regler.', correction: 'De måste till stor del läras in som former.' },
      { myth: 'Grammatik lärs bäst genom tabeller.', correction: 'Former fastnar bättre i meningsfulla sammanhang.' },
    ],
    exam: [
      'Kunna använda vanliga tempus korrekt.',
      'Kunna böja substantiv och adjektiv enligt mönstret.',
      'Kunna skilja på ordföljd i påstående och fråga.',
      'Kunna identifiera vanliga överföringsfel.',
      'Kunna rätta egna grammatiska fel.',
      'Kunna motivera en form utifrån regel och sammanhang.',
    ],
    inquiry: 'Skriv en kort text och rätta dina egna grammatiska fel med motivering.',
    assessment:
      'Du visar att du kan området när du kan använda språkets former korrekt i egen produktion.',
  },

  'kultur-i-sprakomradet': {
    title: 'Kultur i språkområdet',
    summary:
      'Kapitlet behandlar kulturella företeelser i områden där språket talas, hur man samtalar om dem och hur kulturkunskaper stödjer kommunikation.',
    concepts: ['kultur', 'tradition', 'interkulturell förståelse', 'symbol', 'värdering'],
    intro: [
      'Språk och kultur hänger samman. Kunskaper om samhälle och traditioner gör kommunikationen säkrare.',
      'Kapitlet behandlar kulturella företeelser i språkområdet.',
    ],
    parts: [
      {
        heading: '1. Vardag och tradition',
        paragraphs: [
          'Högtider, matvanor och familjestrukturer skiljer sig mellan länder och regioner.',
          'Traditioner förändras och blandas genom migration och medier.',
          'Att beskriva likheter och skillnader kräver nyansering.',
        ],
      },
      {
        heading: '2. Samhälle',
        paragraphs: [
          'Skola, arbetsliv och offentlighet fungerar olika i olika länder.',
          'Politisk organisation och välfärdssystem påverkar vardagen.',
          'Aktuella samhällsfrågor ger underlag för samtal på målspråket.',
        ],
      },
      {
        heading: '3. Språk och identitet',
        paragraphs: [
          'Dialekter och regionala språk kan ha stark identitetsbetydelse.',
          'Språkpolitik påverkar vilka språk som används i skola och offentlighet.',
          'Flerspråkighet är vanligt i många språkområden.',
        ],
      },
      {
        heading: '4. Interkulturell kommunikation',
        paragraphs: [
          'Skillnader i samtalsmönster kan leda till missförstånd.',
          'Stereotyper förenklar och skymmer variationen inom en kultur.',
          'Att ställa frågor och vara öppen för korrigering minskar missförstånd.',
        ],
      },
    ],
    model: {
      title: 'Modell: kulturmöte',
      formula: 'kunskap + nyfikenhet + jämförelse + reflektion',
      symbols: [
        { symbol: 'interkulturell förståelse', meaning: 'förståelse för skillnader i kultur och kommunikation' },
        { symbol: 'stereotyp', meaning: 'förenklad bild av en grupp' },
        { symbol: 'tradition', meaning: 'sed som förs vidare mellan generationer' },
      ],
      note: 'Beskriv skillnader utan att rangordna. Jämförelser ska belysa, inte döma.',
    },
    process: {
      title: 'Förbered ett samtal om kultur',
      steps: [
        { label: '1. Välj område', text: 'Skola, högtid eller vardagsliv?' },
        { label: '2. Samla fakta', text: 'Vad vet du och vad behöver kontrolleras?' },
        { label: '3. Jämför', text: 'Vilka likheter och skillnader finns?' },
        { label: '4. Samtala', text: 'Använd fraser för att fråga och nyansera.' },
        { label: '5. Reflektera', text: 'Vad lärde du dig och vad förvånade?' },
      ],
      note: 'Fråga hellre än att anta. Öppna frågor ger mer än påståenden.',
    },
    example: {
      title: 'Genomfört exempel: skolans högtider',
      steps: [
        { label: '1. Området', text: 'Högtider och ledighet i skolan.' },
        { label: '2. Fakta', text: 'Ländernas helgdagar och traditioner skiljer sig.' },
        { label: '3. Jämförelsen', text: 'Liknande firanden har olika innehåll.' },
        { label: '4. Samtalet', text: 'Frågor om egna erfarenheter ställs på målspråket.' },
        { label: '5. Reflektionen', text: 'Eleven upptäcker att regional variation är stor.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett land har en enda kultur.', correction: 'Länder rymmer regioner, grupper och livsstilar.' },
      { myth: 'Kulturkunskap handlar om att lära sig fakta utantill.', correction: 'Det handlar om förståelse och förmåga att samtala.' },
      { myth: 'Stereotyper är användbara förenklingar.', correction: 'De skymmer variation och kan skada kommunikationen.' },
      { myth: 'Missförstånd beror på dålig språkförmåga.', correction: 'De handlar ofta om skilda samtalsmönster.' },
    ],
    exam: [
      'Kunna beskriva kulturella företeelser i språkområdet.',
      'Kunna jämföra vardagsliv mellan länder.',
      'Kunna samtala om samhällsfrågor på målspråket.',
      'Kunna förklara vad interkulturell förståelse innebär.',
      'Kunna ge exempel på hur språk och identitet hänger samman.',
      'Kunna motivera varför nyansering är viktig i kulturmöten.',
    ],
    inquiry: 'Jämför en kulturell företeelse i två länder och presentera jämförelsen på målspråket.',
    assessment:
      'Du visar att du kan området när du kan samtala om kultur och samhälle på ett nyanserat sätt.',
  },
};

export const modernaSprak5 = {
  'avancerad-muntlig-kommunikation': {
    title: 'Avancerad muntlig kommunikation',
    summary:
      'Kapitlet behandlar hur man argumenterar, diskuterar och presenterar muntligt på nivå 5 med variation och precision.',
    concepts: ['argumentation', 'diskussion', 'presentation', 'register', 'retorik'],
    intro: [
      'På nivå 5 ska talaren kunna föra ett nyanserat samtal och anpassa språket efter syfte och mottagare.',
      'Kapitlet behandlar argumentation och muntlig framställning på avancerad nivå.',
    ],
    parts: [
      {
        heading: '1. Argumentation',
        paragraphs: [
          'Ett argument består av ett påstående och skäl som stöder det.',
          'Motargument ska bemötas sakligt, inte undvikas.',
          'Slutsatser ska följa av argumenten och inte av retorisk styrka.',
        ],
      },
      {
        heading: '2. Diskussion',
        paragraphs: [
          'Att bygga vidare på andras inlägg och ställa följdfrågor driver samtalet framåt.',
          'Nyansering med uttryck för tvekan, reservation och förstärkning ger trovärdighet.',
          'Att sammanfatta andras ståndpunkter visar förståelse.',
        ],
      },
      {
        heading: '3. Presentation',
        paragraphs: [
          'Disposition och tydliga övergångar gör en presentation begriplig.',
          'Stödord föredras framför uppläsning.',
          'Kontakt med publiken och anpassat tempo ökar genomslaget.',
        ],
      },
      {
        heading: '4. Precision och variation',
        paragraphs: [
          'Varierat ordförråd och korrekt idiomatik krävs på denna nivå.',
          'Formella och informella register används medvetet.',
          'Språkliga fel som stör begripligheten ska åtgärdas medvetet.',
        ],
      },
    ],
    model: {
      title: 'Modell: argumentet',
      formula: 'påstående + skäl + bemötande + slutsats',
      symbols: [
        { symbol: 'motargument', meaning: 'invändning mot ett påstående' },
        { symbol: 'idiomatik', meaning: 'språkets naturliga uttryckssätt' },
        { symbol: 'register', meaning: 'formell eller informell språklig nivå' },
      ],
      note: 'Ett starkt argument tål en invändning. Undvik att bygga talet på retorisk kraft.',
    },
    process: {
      title: 'Förbered ett muntligt argument',
      steps: [
        { label: '1. Bestäm ståndpunkten', text: 'Vad vill du övertyga om?' },
        { label: '2. Samla skäl', text: 'Vilka belägg finns?' },
        { label: '3. Förutse invändningar', text: 'Vad kan invändas och hur bemöts det?' },
        { label: '4. Strukturera', text: 'Inledning, argument, bemötande, slutsats.' },
        { label: '5. Framför', text: 'Anpassa tempo och språk efter publiken.' },
      ],
      note: 'Träna på invändningen, inte bara på ditt eget argument. Det är där trovärdigheten avgörs.',
    },
    example: {
      title: 'Genomfört exempel: debatt om skärmtid',
      steps: [
        { label: '1. Ståndpunkten', text: 'Skolan bör begränsa skärmanvändning i undervisningen.' },
        { label: '2. Skälen', text: 'Forskning om koncentration och sömn används som belägg.' },
        { label: '3. Invändningen', text: 'Digitala verktyg behövs för lärande. Bemöts med differentiering.' },
        { label: '4. Strukturen', text: 'Ett huvudargument och två stödargument.' },
        { label: '5. Framförandet', text: 'Talet hålls med stödord och tydliga övergångar.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett bra argument behöver inga belägg.', correction: 'Skäl och belägg gör argumentet trovärdigt.' },
      { myth: 'Man ska undvika att nämna motargument.', correction: 'Att bemöta dem stärker ståndpunkten.' },
      { myth: 'Avancerat språk betyder komplicerat språk.', correction: 'Precision och variation är viktigare än svåra ord.' },
      { myth: 'Manus ska läsas upp för att undvika fel.', correction: 'Uppläsning försämrar kontakten med publiken.' },
    ],
    exam: [
      'Kunna bygga ett argument med påstående och skäl.',
      'Kunna bemöta ett motargument sakligt.',
      'Kunna sammanfatta andras ståndpunkter.',
      'Kunna disponera en muntlig presentation.',
      'Kunna använda formellt och informellt register medvetet.',
      'Kunna motivera språkliga val i en framställning.',
    ],
    inquiry: 'Håll ett argumenterande anförande och bemöt en invändning från publiken.',
    assessment:
      'Du visar att du kan området när du kan argumentera och presentera nyanserat på målspråket.',
  },

  'textanalys-och-litteratur': {
    title: 'Textanalys och litteratur',
    summary:
      'Kapitlet behandlar analys av skönlitterära och sakprosatexter på målspråket samt läsning av litteratur från språkområdet.',
    concepts: ['textanalys', 'berättarteknik', 'litterär period', 'stil', 'tolkning'],
    intro: [
      'Läsning av litteratur ger både språklig och kulturell fördjupning.',
      'Kapitlet behandlar analys av texter på målspråket.',
    ],
    parts: [
      {
        heading: '1. Läsa litteratur',
        paragraphs: [
          'Läsning på målspråket kräver strategier för okänt språk och kulturella referenser.',
          'Korta texter och utdrag kan användas för att träna analys.',
          'Läsning i nivåer gör att längre verk blir genomförbara.',
        ],
      },
      {
        heading: '2. Analysbegrepp',
        paragraphs: [
          'Berättarperspektiv, motiv, tema och stil är användbara begrepp på målspråket.',
          'Form och innehåll analyseras tillsammans.',
          'Textens sammanhang påverkar tolkningen.',
        ],
      },
      {
        heading: '3. Sakprosa',
        paragraphs: [
          'Artiklar och essäer kräver analys av syfte, avsändare och argumentation.',
          'Skillnaden mellan fakta, åsikt och värdering ska hållas tydlig.',
          'Jämförelse mellan texter med olika syften ger djupare förståelse.',
        ],
      },
      {
        heading: '4. Tolkning och redovisning',
        paragraphs: [
          'Tolkningen ska stödjas av texten och av kunskaper om sammanhanget.',
          'Redovisning på målspråket kräver korrekt terminologi.',
          'Att jämföra med svensk litteratur ger perspektiv på båda.',
        ],
      },
    ],
    model: {
      title: 'Modell: textanalys',
      formula: 'innehåll + form + sammanhang + tolkning',
      symbols: [
        { symbol: 'motiv', meaning: 'återkommande företeelse i texten' },
        { symbol: 'berättarteknik', meaning: 'hur berättandet är organiserat' },
        { symbol: 'tolkning', meaning: 'motiverat förslag till betydelse' },
      ],
      note: 'Analysera på målspråket. Begreppen befästs snabbare när de används aktivt.',
    },
    process: {
      title: 'Analysera en text på målspråket',
      steps: [
        { label: '1. Läs helheten', text: 'Vad handlar texten om?' },
        { label: '2. Kartlägg formen', text: 'Berättare, struktur och stil.' },
        { label: '3. Sätt i sammanhang', text: 'Tid, kultur och avsändare.' },
        { label: '4. Formulera tolkning', text: 'Vad betyder texten och varför?' },
        { label: '5. Redovisa', text: 'Skriftligt eller muntligt på målspråket.' },
      ],
      note: 'Skriv analysen på målspråket även när det går långsamt. Det är så ordförrådet växer.',
    },
    example: {
      title: 'Genomfört exempel: analys av en novell',
      steps: [
        { label: '1. Helheten', text: 'En novell om en ung människa som lämnar sin hemby.' },
        { label: '2. Formen', text: 'Jagberättare och tillbakablickar.' },
        { label: '3. Sammanhanget', text: 'Texten speglar urbanisering i språkområdet.' },
        { label: '4. Tolkningen', text: 'Uppbrottet skildras som både förlust och möjlighet.' },
        { label: '5. Redovisningen', text: 'Analysen skrivs på målspråket med korrekta begrepp.' },
      ],
    },
    misconceptions: [
      { myth: 'Man måste förstå alla ord för att analysera en text.', correction: 'Helhet och mönster är viktigare än enskilda ord.' },
      { myth: 'Litteratur från språkområdet är för svår på nivå 5.', correction: 'Korta texter och utdrag gör analys möjlig.' },
      { myth: 'Sakprosa behöver inte analyseras.', correction: 'Syfte och argumentation är avgörande även där.' },
      { myth: 'Tolkning är detsamma som tyckande.', correction: 'Tolkningen ska motiveras med stöd i texten.' },
    ],
    exam: [
      'Kunna läsa och förstå skönlitteratur på målspråket.',
      'Kunna använda analysbegrepp på målspråket.',
      'Kunna analysera sakprosans syfte och argumentation.',
      'Kunna motivera en tolkning med belägg.',
      'Kunna redovisa en analys skriftligt på målspråket.',
      'Kunna jämföra en text med svensk litteratur.',
    ],
    inquiry: 'Analysera en novell på målspråket och redovisa tolkningen skriftligt.',
    assessment:
      'Du visar att du kan området när du kan analysera och tolka texter på målspråket.',
  },

  'skriftlig-produktion-och-stil': {
    title: 'Skriftlig produktion och stil',
    summary:
      'Kapitlet behandlar hur längre texter planeras, skrivs och bearbetas på nivå 5 med anpassning till syfte och mottagare.',
    concepts: ['disposition', 'stil', 'bearbetning', 'texttyp', 'sammanhang'],
    intro: [
      'Skrivande på avancerad nivå kräver planering, anpassning och bearbetning.',
      'Kapitlet behandlar hur texter för olika syften tas fram på målspråket.',
    ],
    parts: [
      {
        heading: '1. Planering',
        paragraphs: [
          'Syfte och mottagare styr textens uppbyggnad och ton.',
          'Disposition med inledning, huvuddel och avslutning ger läsaren stöd.',
          'Stödanteckningar och källor samlas innan skrivandet börjar.',
        ],
      },
      {
        heading: '2. Texttyper',
        paragraphs: [
          'Formella brev, insändare, rapporter och essäer har olika konventioner.',
          'Konventioner varierar mellan språk och kulturer.',
          'Texttypens krav ska följas även när innehållet är personligt.',
        ],
      },
      {
        heading: '3. Stil',
        paragraphs: [
          'Meningslängd, variation och bindeord påverkar flytet.',
          'Formellt språk undviker talspråkliga uttryck och förkortningar.',
          'Idiomatiska uttryck ska användas medvetet och korrekt.',
        ],
      },
      {
        heading: '4. Bearbetning',
        paragraphs: [
          'Första versionen är ett utkast, inte en färdig text.',
          'Bearbetning sker i steg: innehåll, struktur, språk och stavning.',
          'Återkoppling från läsare synliggör oklarheter.',
        ],
      },
    ],
    model: {
      title: 'Modell: skrivprocessen',
      formula: 'planera + skriva + bearbeta + korrigera',
      symbols: [
        { symbol: 'disposition', meaning: 'textens ordning och uppbyggnad' },
        { symbol: 'register', meaning: 'språklig nivå anpassad till sammanhanget' },
        { symbol: 'bearbetning', meaning: 'systematisk förbättring av ett utkast' },
      ],
      note: 'Bearbeta i lager. Rätta innehåll först och stavning sist, annars görs arbetet två gånger.',
    },
    process: {
      title: 'Skriv en text på målspråket',
      steps: [
        { label: '1. Bestäm syfte och mottagare', text: 'Vad ska texten åstadkomma?' },
        { label: '2. Gör disposition', text: 'Vilka delar behövs och i vilken ordning?' },
        { label: '3. Skriv utkast', text: 'Skriv helheten innan du finputsar.' },
        { label: '4. Bearbeta', text: 'Innehåll, struktur och språk i tur och ordning.' },
        { label: '5. Korrekturläs', text: 'Stavning, böjningsformer och interpunktion.' },
      ],
      note: 'Läs texten högt. Då hörs upprepningar och stolpiga meningar.',
    },
    example: {
      title: 'Genomfört exempel: insändare',
      steps: [
        { label: '1. Syftet', text: 'Argumentera för bättre belysning i en park.' },
        { label: '2. Dispositionen', text: 'Problem, argument, förslag och uppmaning.' },
        { label: '3. Utkastet', text: 'Hela texten skrivs i ett svep.' },
        { label: '4. Bearbetningen', text: 'Ett argument flyttas och en upprepning tas bort.' },
        { label: '5. Korrekturläsningen', text: 'Formella fraser och stavning kontrolleras.' },
      ],
    },
    misconceptions: [
      { myth: 'En text blir bättre av fler ord.', correction: 'Tydlighet går före omfång.' },
      { myth: 'Bearbetning behövs bara vid stavfel.', correction: 'Innehåll och struktur behöver också bearbetning.' },
      { myth: 'Samma texttyp ser likadan ut i alla språk.', correction: 'Konventioner skiljer sig mellan språk och kulturer.' },
      { myth: 'Talspråkliga uttryck fungerar i alla texter.', correction: 'Formella texter kräver annat register.' },
    ],
    exam: [
      'Kunna planera en text utifrån syfte och mottagare.',
      'Kunna följa konventionerna för en texttyp.',
      'Kunna anpassa stilen efter sammanhang.',
      'Kunna bearbeta ett utkast i flera steg.',
      'Kunna korrekturläsa för form och stavning.',
      'Kunna motivera språkliga val i en text.',
    ],
    inquiry: 'Skriv en text i en vald texttyp och bearbeta den efter återkoppling.',
    assessment:
      'Du visar att du kan området när du kan skriva och bearbeta texter anpassade till syfte och mottagare.',
  },

  'sprak-samhalle-och-kultur': {
    title: 'Språk, samhälle och kultur',
    summary:
      'Kapitlet behandlar språkets roll i samhället, språklig variation och hur kulturella och samhälleliga frågor diskuteras på nivå 5.',
    concepts: ['språklig variation', 'språkpolitik', 'identitet', 'samhällsfråga', 'interkulturell kommunikation'],
    intro: [
      'På nivå 5 fördjupas kunskaperna om språkets roll i samhället.',
      'Kapitlet behandlar variation, språkpolitik och samhällsfrågor i språkområdet.',
    ],
    parts: [
      {
        heading: '1. Språklig variation',
        paragraphs: [
          'Dialekter, sociolekter och register visar social och geografisk tillhörighet.',
          'Ungdomsspråk och digitala genrer förändrar språkbruket snabbt.',
          'Normer avgör vilka varieteter som uppfattas som prestigefyllda.',
        ],
      },
      {
        heading: '2. Språkpolitik',
        paragraphs: [
          'Länder hanterar minoritetsspråk och officiella språk på olika sätt.',
          'Skola och medier påverkar vilka språk som stärks eller trängs undan.',
          'Språkpolitik är ofta en fråga om makt och identitet.',
        ],
      },
      {
        heading: '3. Samhällsfrågor',
        paragraphs: [
          'Aktuella frågor som migration, klimat och arbetsmarknad diskuteras på målspråket.',
          'Källkritik krävs när samhällsfrågor behandlas i medier.',
          'Jämförelser mellan länder kräver kunskap om olika förutsättningar.',
        ],
      },
      {
        heading: '4. Kultur och identitet',
        paragraphs: [
          'Språk är en del av identitet och tillhörighet.',
          'Migration skapar flerspråkiga miljöer och nya kulturella uttryck.',
          'Stereotyper ska ifrågasättas och nyanseras i samtal.',
        ],
      },
    ],
    model: {
      title: 'Modell: språk i samhället',
      formula: 'variation + norm + politik + identitet',
      symbols: [
        { symbol: 'sociolekt', meaning: 'språkvarietet knuten till social grupp' },
        { symbol: 'språkpolitik', meaning: 'politiska beslut om språkets ställning' },
        { symbol: 'register', meaning: 'språklig nivå anpassad efter situation' },
      ],
      note: 'Språkliga normer är sociala. Fråga vem som har tolkningsföreträde.',
    },
    process: {
      title: 'Diskutera en samhällsfråga på målspråket',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Vilken aspekt ska diskuteras?' },
        { label: '2. Samla källor', text: 'Vilka fakta och perspektiv finns?' },
        { label: '3. Förbered begrepp', text: 'Vilka ord behövs för att diskutera?' },
        { label: '4. Diskutera', text: 'Argumentera och bemöt invändningar.' },
        { label: '5. Sammanfatta', text: 'Vad kom samtalet fram till?' },
      ],
      note: 'Förbered ordförrådet för ämnet. Brist på begrepp begränsar samtalet mer än grammatik.',
    },
    example: {
      title: 'Genomfört exempel: debatt om minoritetsspråk',
      steps: [
        { label: '1. Frågan', text: 'Ska minoritetsspråk ha starkare skydd i skolan?' },
        { label: '2. Källorna', text: 'Lagstiftning och rapporter om språklig revitalisering.' },
        { label: '3. Begreppen', text: 'Revitalisering, modersmål och tvåspråkighet.' },
        { label: '4. Diskussionen', text: 'Argument för rättigheter och resurser vägs mot varandra.' },
        { label: '5. Sammanfattningen', text: 'Gruppen enas om behovet av fler lärare i minoritetsspråk.' },
      ],
    },
    misconceptions: [
      { myth: 'Vissa språkvarieteter är objektivt sämre.', correction: 'Värderingar är sociala, inte språkliga.' },
      { myth: 'Språkpolitik är en teknisk fråga utan värderingar.', correction: 'Den påverkar identitet och maktförhållanden.' },
      { myth: 'Samhällsfrågor kan diskuteras utan källor.', correction: 'Källkritik behövs för att diskussionen ska vara saklig.' },
      { myth: 'Flerspråkighet är ett problem att lösa.', correction: 'Den kan vara en resurs för individ och samhälle.' },
    ],
    exam: [
      'Kunna beskriva språklig variation och dess sociala betydelse.',
      'Kunna redogöra för språkpolitikens inverkan.',
      'Kunna diskutera en samhällsfråga på målspråket.',
      'Kunna värdera källors tillförlitlighet.',
      'Kunna resonera om språk och identitet.',
      'Kunna motivera ett ställningstagande med belägg.',
    ],
    inquiry: 'Förbered och genomför en diskussion om en samhällsfråga i språkområdet.',
    assessment:
      'Du visar att du kan området när du kan diskutera språk, samhälle och kultur nyanserat på målspråket.',
  },
};
