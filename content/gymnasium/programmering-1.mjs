// Programmering – nivå 1 (Gy25).
//
// Fyra kapitel: problemlösning och algoritmer, variabler och styrsatser,
// funktioner och programstruktur samt data, testning och säkerhet.

export const programmering1 = {
  'problem-och-algoritmer': {
    title: 'Problem och algoritmer',
    summary:
      'Kapitlet behandlar hur ett problem avgränsas, hur en algoritm beskrivs med pseudokod eller flödesschema och hur lösningar värderas.',
    concepts: ['algoritm', 'pseudokod', 'flödesschema', 'iteration', 'avgränsning'],
    intro: [
      'Programmering börjar inte med kod utan med att förstå problemet. En otydlig problembeskrivning ger en lösning som löser fel sak.',
      'Kapitlet behandlar hur man går från problem till en beskriven lösning som går att kontrollera.',
    ],
    parts: [
      {
        heading: '1. Avgränsa problemet',
        paragraphs: [
          'Ett problem ska beskrivas med indata, förväntad utdata och de villkor som gäller.',
          'Avgränsning innebär att bestämma vad programmet ska göra och vad det inte ska hantera.',
          'Randvillkor, som tomma listor eller negativa tal, avgör ofta om lösningen håller i praktiken.',
          'Att dela upp problemet i mindre delproblem gör det lättare att lösa och testa varje del.',
        ],
      },
      {
        heading: '2. Algoritmer',
        paragraphs: [
          'En algoritm är en ändlig sekvens av entydiga steg som löser ett problem.',
          'Algoritmen ska vara deterministisk: samma indata ska ge samma resultat.',
          'En algoritm kan beskrivas i ord, som pseudokod eller som flödesschema.',
          'Samma problem kan lösas med olika algoritmer som skiljer sig i hastighet och minnesbehov.',
        ],
      },
      {
        heading: '3. Grundläggande mönster',
        paragraphs: [
          'Sekvens innebär att stegen utförs i ordning. Selektion innebär att ett villkor avgör vilket steg som tas.',
          'Iteration innebär att ett steg upprepas tills ett villkor är uppfyllt.',
          'Ackumulering är ett vanligt mönster där ett värde byggs upp steg för steg, till exempel en summa.',
          'Att känna igen mönster gör det möjligt att återanvända lösningar i stället för att börja om varje gång.',
        ],
      },
      {
        heading: '4. Värdera en lösning',
        paragraphs: [
          'En lösning ska vara korrekt, läsbar och rimligt effektiv.',
          'Effektivitet kan mätas i hur antalet operationer växer när indata blir större.',
          'En enkel lösning som går att förstå är oftast bättre än en komplicerad som ingen kan underhålla.',
          'Lösningen ska prövas mot de fall som beskrevs i avgränsningen, inte bara mot ett lyckat exempel.',
        ],
      },
    ],
    model: {
      title: 'Modell: algoritmbeskrivning',
      formula: 'indata → steg (sekvens, selektion, iteration) → utdata',
      symbols: [
        { symbol: 'pseudokod', meaning: 'beskrivning av algoritmen i kodliknande text' },
        { symbol: 'iteration', meaning: 'upprepning av ett steg tills villkoret är uppfyllt' },
        { symbol: 'randvillkor', meaning: 'gränsfall som en lösning måste hantera' },
      ],
      note: 'Algoritmen ska kunna följas av någon annan utan förklaring. Otydliga steg är ett tecken på att problemet inte är färdigtänkt.',
    },
    process: {
      title: 'Lös ett programmeringsproblem',
      steps: [
        { label: '1. Läs och tolka', text: 'Vad ska programmet göra, med vilken indata och vilken utdata?' },
        { label: '2. Dela upp', text: 'Dela problemet i delproblem som går att lösa var för sig.' },
        { label: '3. Skriv algoritmen', text: 'Beskriv stegen i pseudokod innan du skriver kod.' },
        { label: '4. Pröva för hand', text: 'Gå igenom algoritmen med ett litet exempel och ett gränsfall.' },
        { label: '5. Implementera och testa', text: 'Skriv koden och jämför resultatet med den förväntade utdatan.' },
      ],
      note: 'Fel som hittas i pseudokoden kostar minuter. Samma fel i färdig kod kostar timmar.',
    },
    example: {
      title: 'Genomfört exempel: hitta det största talet',
      steps: [
        { label: '1. Indata', text: 'En lista med heltal, till exempel 4, 9, 2, 7.' },
        { label: '2. Algoritmen', text: 'Sätt störst till första talet och gå igenom resten.' },
        { label: '3. Villkoret', text: 'Om talet är större än störst, uppdatera störst.' },
        { label: '4. Utdata', text: 'När listan är genomgången returneras störst.' },
        { label: '5. Gränsfallet', text: 'En tom lista måste hanteras separat, annars saknas ett startvärde.' },
      ],
    },
    misconceptions: [
      { myth: 'Programmering handlar mest om att skriva kod snabbt.', correction: 'Tiden går främst till att förstå problemet, dela upp det och pröva lösningen.' },
      { myth: 'En algoritm måste skrivas i ett visst programspråk.', correction: 'Algoritmen är oberoende av språk. Språket används först vid implementationen.' },
      { myth: 'Om programmet fungerar på ett exempel är det klart.', correction: 'Gränsfall och oväntad indata måste också prövas.' },
      { myth: 'Kortare kod är alltid bättre.', correction: 'Läsbarhet och korrekthet väger tyngre än korthet.' },
    ],
    exam: [
      'Kunna beskriva ett problem med indata, utdata och villkor.',
      'Kunna förklara vad som kännetecknar en algoritm.',
      'Kunna skriva pseudokod för ett enkelt problem.',
      'Kunna rita ett flödesschema med selektion och iteration.',
      'Kunna identifiera randvillkor i ett problem.',
      'Kunna värdera en lösning utifrån korrekthet och läsbarhet.',
    ],
    inquiry: 'Välj en vardaglig uppgift och beskriv den som en algoritm med pseudokod och flödesschema.',
    assessment:
      'Du visar att du kan området när du kan beskriva en algoritm som någon annan kan följa och pröva den mot gränsfall.',
  },

  'variabler-och-styrsatser': {
    title: 'Variabler och styrsatser',
    summary:
      'Kapitlet behandlar variabler, datatyper, tilldelning, villkor, loopar och hur indata och utdata hanteras.',
    concepts: ['variabel', 'datatyp', 'tilldelning', 'villkor', 'loop'],
    intro: [
      'Variabler lagrar värden som programmet arbetar med, och styrsatser avgör i vilken ordning och hur många gånger koden körs.',
      'Kapitlet behandlar de byggstenar som nästan all programmering vilar på.',
    ],
    parts: [
      {
        heading: '1. Variabler och datatyper',
        paragraphs: [
          'En variabel är ett namn som refererar till ett värde i minnet.',
          'Vanliga datatyper är heltal, decimaltal, text och sant/falskt. Typen avgör vilka operationer som är möjliga.',
          'Tilldelning skriver ett nytt värde till variabeln. Jämförelse kontrollerar om två värden är lika och ändrar inget.',
          'Namngivning ska beskriva innehållet. Korta namn som a och b gör koden svårläst.',
        ],
      },
      {
        heading: '2. Villkor',
        paragraphs: [
          'Ett villkor avgör vilken gren av programmet som ska köras.',
          'Logiska operatorer som och, eller och inte kombinerar villkor.',
          'Jämförelser med decimaltal kan ge oväntade resultat på grund av avrundning. Jämför med en tolerans i stället.',
          'Nästlade villkor blir snabbt svåra att följa. Ofta kan de förenklas genom att vända på logiken.',
        ],
      },
      {
        heading: '3. Loopar',
        paragraphs: [
          'En for-loop används när antalet upprepningar är känt i förväg.',
          'En while-loop används när upprepningen ska fortsätta tills ett villkor ändras.',
          'En loop måste ha ett villkor som till slut blir falskt, annars uppstår en oändlig loop.',
          'Bryt-satser kan avsluta en loop i förtid, men gör koden svårare att följa om de används slarvigt.',
        ],
      },
      {
        heading: '4. Indata och utdata',
        paragraphs: [
          'Indata ska kontrolleras innan den används. Ett program som kraschar på felaktig indata är inte färdigt.',
          'Utdata ska vara tydlig för användaren och ange enheter där det behövs.',
          'Felmeddelanden ska förklara vad som är fel och hur det kan rättas.',
          'Att skriva ut mellanliggande värden är ett effektivt sätt att hitta fel i logiken.',
        ],
      },
    ],
    model: {
      title: 'Modell: styrsatser',
      formula: 'sekvens + villkor + loop = programflöde',
      symbols: [
        { symbol: 'tilldelning', meaning: 'ger en variabel ett nytt värde' },
        { symbol: 'jämförelse', meaning: 'prövar ett samband och ger sant eller falskt' },
        { symbol: 'loopvillkor', meaning: 'villkor som avgör om loopen fortsätter' },
      ],
      note: 'Blanda inte ihop tilldelning med jämförelse. Det är ett av de vanligaste felen för nybörjare.',
    },
    process: {
      title: 'Bygg en loop med villkor',
      steps: [
        { label: '1. Bestäm upprepningen', text: 'Ska antalet varv vara känt eller bero på ett villkor?' },
        { label: '2. Initiera variabler', text: 'Vilka värden behövs innan loopen startar?' },
        { label: '3. Skriv loopvillkoret', text: 'När ska loopen fortsätta och när ska den sluta?' },
        { label: '4. Uppdatera i loopen', text: 'Se till att något förändras så att villkoret till slut blir falskt.' },
        { label: '5. Pröva', text: 'Kör med noll varv, ett varv och många varv.' },
      ],
      note: 'Om programmet hänger sig är en oändlig loop den vanligaste orsaken. Kontrollera att variabeln i villkoret uppdateras.',
    },
    example: {
      title: 'Genomfört exempel: summera tal till användaren skriver noll',
      steps: [
        { label: '1. Initiering', text: 'Summa sätts till 0 och tal läses in.' },
        { label: '2. Villkoret', text: 'Så länge tal inte är 0 ska loopen fortsätta.' },
        { label: '3. Inuti loopen', text: 'Summa ökas med tal och ett nytt tal läses in.' },
        { label: '4. Avslut', text: 'När tal är 0 avslutas loopen och summan skrivs ut.' },
        { label: '5. Gränsfallet', text: 'Om första talet är 0 blir summan 0, vilket är korrekt.' },
      ],
    },
    misconceptions: [
      { myth: 'En variabel kan bara byta värde en gång.', correction: 'En variabel kan tilldelas nya värden så ofta programmet behöver.' },
      { myth: 'Text och tal kan alltid jämföras direkt.', correction: 'Datatyperna måste hanteras rätt, annars jämförs fel saker.' },
      { myth: 'En while-loop körs alltid minst en gång.', correction: 'Om villkoret är falskt från början körs loopen noll gånger.' },
      { myth: 'Fler variabler gör programmet tydligare.', correction: 'Onödiga variabler ökar risken för fel. Använd så många som behövs, inte fler.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan tilldelning och jämförelse.',
      'Kunna välja lämplig datatyp för ett värde.',
      'Kunna skriva ett villkor med logiska operatorer.',
      'Kunna välja mellan for-loop och while-loop.',
      'Kunna förklara varför en loop kan bli oändlig.',
      'Kunna kontrollera indata innan den används.',
    ],
    inquiry: 'Skriv ett program med en loop och ett villkor som löser en vardaglig beräkning, och pröva det med gränsfall.',
    assessment:
      'Du visar att du kan området när du kan använda variabler, villkor och loopar så att programmet ger rätt resultat för alla indata du prövat.',
  },

  'funktioner-och-struktur': {
    title: 'Funktioner och programstruktur',
    summary:
      'Kapitlet behandlar funktioner, parametrar, returvärden, uppdelning i moduler och hur man felsöker ett program systematiskt.',
    concepts: ['funktion', 'parameter', 'returvärde', 'modul', 'felsökning'],
    intro: [
      'Funktioner gör det möjligt att dela upp ett program i delar som kan förstås, testas och återanvändas var för sig.',
      'Kapitlet behandlar hur strukturen påverkar möjligheten att hitta och rätta fel.',
    ],
    parts: [
      {
        heading: '1. Funktioner',
        paragraphs: [
          'En funktion tar emot indata i form av parametrar och kan lämna tillbaka ett returvärde.',
          'En funktion ska göra en sak. Om den gör flera saker blir den svår att testa och återanvända.',
          'Variabler som bara används inuti funktionen ska vara lokala, så att de inte påverkar resten av programmet.',
          'Funktionsnamn ska beskriva vad funktionen gör, inte hur den gör det.',
        ],
      },
      {
        heading: '2. Struktur och moduler',
        paragraphs: [
          'Ett program delas upp i delar med tydligt ansvar, ofta i filer eller moduler.',
          'Moduler kan återanvändas i flera program och gör det lättare att arbeta flera personer i samma projekt.',
          'Beroenden mellan delar ska vara tydliga. Otydliga beroenden gör ändringar riskabla.',
          'Kommentarer ska förklara varför, inte upprepa vad koden redan säger.',
        ],
      },
      {
        heading: '3. Felsökning',
        paragraphs: [
          'Felsökning börjar med att återskapa felet på ett kontrollerat sätt.',
          'Därefter isoleras felet genom att successivt avgränsa var det uppstår.',
          'Utskrifter av mellanliggande värden eller en felsökare som stegar genom koden visar vad som faktiskt händer.',
          'Vanliga felkällor är felaktiga villkor, fel datatyp och variabler som inte initierats.',
        ],
      },
      {
        heading: '4. Testning',
        paragraphs: [
          'Test ska pröva både normala fall och gränsfall, som tomma listor och nollvärden.',
          'Ett test ska ha en tydlig förväntan så att resultatet kan bedömas utan tolkning.',
          'Att testa varje funktion för sig gör det lättare att hitta felet när något går sönder.',
          'Ett program som inte testats är ett program som inte vetts fungera.',
        ],
      },
    ],
    model: {
      title: 'Modell: funktion',
      formula: 'funktion(parametrar) → returvärde',
      symbols: [
        { symbol: 'parameter', meaning: 'indata som funktionen tar emot' },
        { symbol: 'returvärde', meaning: 'det värde funktionen lämnar tillbaka' },
        { symbol: 'lokal variabel', meaning: 'variabel som bara finns inuti funktionen' },
      ],
      note: 'En funktion som både ändrar globala värden och returnerar något är svår att resonera om. Välj ett tydligt ansvar.',
    },
    process: {
      title: 'Felsök ett program',
      steps: [
        { label: '1. Återskapa felet', text: 'Vilken indata ger felet, och hur visar det sig?' },
        { label: '2. Läs felmeddelandet', text: 'Var i koden rapporteras felet och vilken typ av fel är det?' },
        { label: '3. Avgränsa', text: 'Vilken del av programmet fungerar och vilken fungerar inte?' },
        { label: '4. Inspektera värden', text: 'Skriv ut eller granska variablernas värden vid felet.' },
        { label: '5. Rätta och testa om', text: 'Ändra orsaken, inte symptomet, och kör testerna igen.' },
      ],
      note: 'Rätta aldrig flera saker samtidigt under felsökning. Då vet du inte vilken ändring som löste problemet.',
    },
    example: {
      title: 'Genomfört exempel: funktion för medelvärde',
      steps: [
        { label: '1. Uppgiften', text: 'En funktion ska beräkna medelvärdet av en lista med tal.' },
        { label: '2. Parametern', text: 'Funktionen tar emot listan som parameter.' },
        { label: '3. Logiken', text: 'Summan beräknas i en loop och delas med antalet element.' },
        { label: '4. Gränsfallet', text: 'En tom lista ger division med noll, så funktionen måste hantera det.' },
        { label: '5. Returvärdet', text: 'Funktionen returnerar medelvärdet och skriver inte ut det själv.' },
      ],
    },
    misconceptions: [
      { myth: 'Fler kommentarer gör koden bättre.', correction: 'Tydlig kod med bra namn behöver få kommentarer. Kommentarer som upprepar koden blir brus.' },
      { myth: 'En funktion bör göra så mycket som möjligt.', correction: 'En funktion med ett tydligt ansvar är lättare att testa och återanvända.' },
      { myth: 'Felsökning handlar om att gissa.', correction: 'Felsökning ska vara systematisk: återskapa, avgränsa, inspektera och rätta.' },
      { myth: 'Om programmet inte kraschar fungerar det.', correction: 'Ett program kan ge fel resultat utan att krascha. Test behövs för att avgöra det.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan parameter och returvärde.',
      'Kunna dela upp ett program i funktioner med tydligt ansvar.',
      'Kunna förklara varför lokala variabler används.',
      'Kunna beskriva en systematisk felsökningsprocess.',
      'Kunna skriva testfall för normala fall och gränsfall.',
      'Kunna motivera varför kod ska vara läsbar.',
    ],
    inquiry: 'Skriv ett program med minst tre funktioner och testa varje funktion för sig, inklusive ett gränsfall.',
    assessment:
      'Du visar att du kan området när du kan dela upp ett program i funktioner och hitta fel systematiskt.',
  },

  'data-och-sakerhet': {
    title: 'Data och säkerhet',
    summary:
      'Kapitlet behandlar listor och filhantering, datastrukturer, personuppgifter, säker programmering och etiska frågor kring program.',
    concepts: ['lista', 'filhantering', 'personuppgift', 'säkerhet', 'integritet'],
    intro: [
      'Program hanterar data som måste lagras, sorteras och skyddas. Hur det görs påverkar både prestanda och säkerhet.',
      'Kapitlet behandlar grundläggande datastrukturer och de regler och risker som följer med att hantera data.',
    ],
    parts: [
      {
        heading: '1. Listor och datastrukturer',
        paragraphs: [
          'En lista lagrar flera värden i ordning och nås via index, som oftast börjar på noll.',
          'En ordbok eller dictionary lagrar värden kopplade till nycklar, vilket ger snabb uppslagning.',
          'Valet av datastruktur påverkar hur enkelt och snabbt en uppgift kan lösas.',
          'Att söka igenom en lista går snabbt för små data men kan bli långsamt vid stora mängder.',
        ],
      },
      {
        heading: '2. Filhantering',
        paragraphs: [
          'Data kan sparas i textfiler eller i strukturerade format som JSON eller CSV.',
          'Filer ska öppnas och stängas på ett kontrollerat sätt så att data inte går förlorad.',
          'Programmet måste hantera att filen saknas eller innehåller fel format.',
          'Strukturerad data ska valideras innan den används, eftersom filer kan ändras utanför programmet.',
        ],
      },
      {
        heading: '3. Säkerhet och personuppgifter',
        paragraphs: [
          'Personuppgifter får bara samlas in och sparas när det finns ett syfte och stöd i reglerna.',
          'Lösenord ska aldrig lagras i klartext, och känsliga uppgifter ska skyddas både vid lagring och överföring.',
          'All indata från användare ska behandlas som otillförlitlig och kontrolleras innan den används.',
          'Behörigheter ska vara så begränsade som möjligt. Den som inte behöver åtkomst ska inte ha den.',
        ],
      },
      {
        heading: '4. Etik och ansvar',
        paragraphs: [
          'Den som skriver program ansvarar för vilka konsekvenser programmet får i användning.',
          'Algoritmer kan förstärka fördomar om de bygger på partisk data.',
          'Öppenhet om hur data används är en förutsättning för att användare ska kunna göra informerade val.',
          'Tillgänglighet är en del av kvaliteten: program ska kunna användas även av personer med funktionsnedsättning.',
        ],
      },
    ],
    model: {
      title: 'Modell: datahantering',
      formula: 'samla in + validera + lagra + skydda + radera',
      symbols: [
        { symbol: 'index', meaning: 'position i en lista' },
        { symbol: 'nyckel', meaning: 'uppslagsvärde i en ordbok' },
        { symbol: 'validering', meaning: 'kontroll att data har rätt form och rimligt värde' },
      ],
      note: 'Data som inte behövs ska inte samlas in. Det minskar både risk och ansvar.',
    },
    process: {
      title: 'Hantera data säkert i ett program',
      steps: [
        { label: '1. Bestäm syftet', text: 'Vilken data behövs, och varför?' },
        { label: '2. Välj struktur', text: 'Lista, ordbok eller fil, beroende på hur data ska användas?' },
        { label: '3. Validera indata', text: 'Kontrollera typ, format och rimlighet.' },
        { label: '4. Skydda data', text: 'Begränsa åtkomst och undvik känsliga uppgifter i klartext.' },
        { label: '5. Radera och dokumentera', text: 'Ta bort data som inte behövs och beskriv hur den hanteras.' },
      ],
      note: 'Ett program som sparar allt "för säkerhets skull" skapar onödig risk.',
    },
    example: {
      title: 'Genomfört exempel: en enkel medlemslista',
      steps: [
        { label: '1. Syftet', text: 'Föreningen behöver namn och mejladress för att skicka information.' },
        { label: '2. Strukturen', text: 'Uppgifterna sparas i en lista med poster i JSON-format.' },
        { label: '3. Valideringen', text: 'Mejladressen kontrolleras innan posten sparas.' },
        { label: '4. Skyddet', text: 'Filen ligger på en plats dit bara styrelsen har åtkomst.' },
        { label: '5. Raderingen', text: 'Den som lämnar föreningen tas bort ur listan direkt.' },
      ],
    },
    misconceptions: [
      { myth: 'Data som ligger i en fil är säker.', correction: 'Filer kan läsas av obehöriga om åtkomsten inte begränsats.' },
      { myth: 'Det är användarens ansvar att skriva in rätt data.', correction: 'Programmet måste validera indata, eftersom användare kan skriva vad som helst.' },
      { myth: 'All insamlad data kan sparas för framtida behov.', correction: 'Data får bara sparas om det finns ett syfte och stöd i reglerna.' },
      { myth: 'En algoritm är objektiv.', correction: 'En algoritm bygger på data och val som kan vara partiska.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan lista och ordbok.',
      'Kunna läsa och skriva data i ett strukturerat filformat.',
      'Kunna beskriva hur indata valideras.',
      'Kunna redogöra för grundläggande regler om personuppgifter.',
      'Kunna förklara varför lösenord inte lagras i klartext.',
      'Kunna diskutera etiska frågor kring ett program.',
    ],
    inquiry: 'Bygg ett litet program som sparar data i en fil och beskriv hur du skyddar och validerar uppgifterna.',
    assessment:
      'Du visar att du kan området när du kan hantera data i ett program och motivera hur den skyddas.',
  },
};

export const programmering1Chapters = Object.entries(programmering1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
