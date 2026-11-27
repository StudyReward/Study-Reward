// Yrkesämnen – Teknikprogrammet, inriktning design och konstruktion.
//
// Design 1, Bild och visualisering 1 samt Konstruktion 1.

export const design1 = {
  'designprocessen': {
    title: 'Designprocessen',
    summary:
      'Kapitlet behandlar hur en designprocess drivs från problem till färdigt förslag, med undersökning, idéarbete och utvärdering.',
    concepts: ['designprocess', 'behovsanalys', 'idégenerering', 'prototyp', 'utvärdering'],
    intro: [
      'Design löser problem för människor. Processen gör arbetet systematiskt och motiverat.',
      'Kapitlet behandlar designprocessens steg och hur beslut fattas.',
    ],
    parts: [
      {
        heading: '1. Undersökning',
        paragraphs: [
          'Processen börjar med att förstå användaren och situationen.',
          'Intervjuer och observationer ger annan information än antaganden.',
          'Problemformuleringen ska vara avgränsad och möjlig att arbeta med.',
        ],
      },
      {
        heading: '2. Idéarbete',
        paragraphs: [
          'Många idéer tas fram innan en väljs, ofta med skisser och moodboards.',
          'Kombinationer av idéer kan ge bättre lösningar än enskilda förslag.',
          'Urval sker mot krav, funktion och genomförbarhet.',
        ],
      },
      {
        heading: '3. Prototyp och test',
        paragraphs: [
          'Enkla prototyper prövar funktion och användning tidigt.',
          'Test med användare visar problem som designern inte ser själv.',
          'Resultatet styr nästa version av förslaget.',
        ],
      },
      {
        heading: '4. Utvärdering',
        paragraphs: [
          'Förslaget värderas mot krav, hållbarhet och estetik.',
          'Avvägningar ska redovisas, inte döljas.',
          'Dokumentationen visar varför lösningen ser ut som den gör.',
        ],
      },
    ],
    model: {
      title: 'Modell: designprocessen',
      formula: 'undersöka → definiera → idé → prototyp → utvärdera',
      symbols: [
        { symbol: 'behovsanalys', meaning: 'kartläggning av användarens behov' },
        { symbol: 'moodboard', meaning: 'samling bilder som anger riktning' },
        { symbol: 'användartest', meaning: 'test där användare prövar lösningen' },
      ],
      note: 'En designprocess utan undersökning löser ofta ett problem som ingen har.',
    },
    process: {
      title: 'Driv ett designprojekt',
      steps: [
        { label: '1. Undersök', text: 'Vem har problemet och hur visar det sig?' },
        { label: '2. Definiera', text: 'Avgränsa problemet och sätt krav.' },
        { label: '3. Idéa', text: 'Ta fram flera förslag med skisser.' },
        { label: '4. Prototypa och testa', text: 'Pröva med användare tidigt.' },
        { label: '5. Utvärdera', text: 'Jämför mot krav och motivera valet.' },
      ],
      note: 'Testa tidigt och billigt. Sent upptäckta problem kostar mest att rätta.',
    },
    example: {
      title: 'Genomfört exempel: förvaring i ett klassrum',
      steps: [
        { label: '1. Undersökningen', text: 'Elever lägger väskor på golvet och snubblar.' },
        { label: '2. Definitionen', text: 'Förvaring för 30 väskor utan att blockera gångväg.' },
        { label: '3. Idéerna', text: 'Hylla, krokrad och vagn jämförs i skiss.' },
        { label: '4. Prototypen', text: 'En vagn i kartong provas under en vecka.' },
        { label: '5. Utvärderingen', text: 'Vagnen fungerar men kräver lägre höjd för yngre elever.' },
      ],
    },
    misconceptions: [
      { myth: 'Design handlar om att göra saker snygga.', correction: 'Design löser funktionella problem, ofta med estetiska medel.' },
      { myth: 'Designern vet bäst vad användaren behöver.', correction: 'Användarens behov måste undersökas.' },
      { myth: 'Prototyper görs först när idén är färdig.', correction: 'Prototyper används tidigt för att pröva idéer.' },
      { myth: 'Den slutliga lösningen behöver inte motiveras.', correction: 'Motiveringen är en del av designarbetet.' },
    ],
    exam: [
      'Kunna beskriva designprocessens steg.',
      'Kunna förklara varför behov undersöks.',
      'Kunna redogöra för idégenerering och urval.',
      'Kunna beskriva hur prototyper används.',
      'Kunna förklara vad ett användartest ger.',
      'Kunna motivera en designlösning.',
    ],
    inquiry: 'Genomför ett designprojekt från undersökning till testad prototyp.',
    assessment:
      'Du visar att du kan området när du kan driva en designprocess med undersökning och test.',
  },

  'form-och-funktion': {
    title: 'Form och funktion',
    summary:
      'Kapitlet behandlar hur form, proportion, färg och material samverkar med funktion och upplevelse i en produkt.',
    concepts: ['form', 'proportion', 'färg', 'material', 'användbarhet'],
    intro: [
      'Form och funktion är inte motpoler. En produkt som är svår att använda är också svår att uppskatta.',
      'Kapitlet behandlar hur formelement används medvetet.',
    ],
    parts: [
      {
        heading: '1. Formelement',
        paragraphs: [
          'Punkt, linje, yta och volym bygger upp all form.',
          'Kontrast och balans styr hur produkten uppfattas.',
          'Enkelhet kan göra formen tydligare men får inte ske på bekostnad av funktion.',
        ],
      },
      {
        heading: '2. Proportion',
        paragraphs: [
          'Förhållandet mellan delar påverkar upplevelsen av helhet.',
          'Proportioner ska stämma med produktens användning och grepp.',
          'Skalan i förhållande till människan är avgörande.',
        ],
      },
      {
        heading: '3. Färg och material',
        paragraphs: [
          'Färg påverkar uppmärksamhet och signalvärde.',
          'Materialets yta påverkar känsla, grepp och slitage.',
          'Färgval ska fungera även för personer med nedsatt färgseende.',
        ],
      },
      {
        heading: '4. Användbarhet',
        paragraphs: [
          'Formen ska visa hur produkten används.',
          'Affordans innebär att formen antyder funktionen.',
          'Fel som användaren gör beror ofta på utformningen, inte på användaren.',
        ],
      },
    ],
    model: {
      title: 'Modell: form och funktion',
      formula: 'form + proportion + färg + material → upplevelse',
      symbols: [
        { symbol: 'affordans', meaning: 'form som antyder hur något används' },
        { symbol: 'kontrast', meaning: 'skillnad som skapar tydlighet' },
        { symbol: 'användbarhet', meaning: 'hur väl en produkt stödjer sitt syfte' },
      ],
      note: 'Om användaren gör fel är det oftast formen som ska ändras, inte instruktionen.',
    },
    process: {
      title: 'Analysera en produkts form',
      steps: [
        { label: '1. Beskriv formen', text: 'Vilka former och proportioner dominerar?' },
        { label: '2. Beskriv färgen', text: 'Vilken funktion har färgen?' },
        { label: '3. Beskriv materialet', text: 'Hur påverkar ytan användningen?' },
        { label: '4. Pröva användningen', text: 'Är det tydligt hur produkten ska användas?' },
        { label: '5. Föreslå förbättring', text: 'Vilken förändring skulle göra den tydligare?' },
      ],
      note: 'Titta på hur produkten används i verkligheten. Det avslöjar mer än en presentation.',
    },
    example: {
      title: 'Genomfört exempel: dörrhandtag',
      steps: [
        { label: '1. Formen', text: 'Ett rakt handtag som kräver grepp.' },
        { label: '2. Färgen', text: 'Handtaget är metallfärgat och smälter in i dörren.' },
        { label: '3. Materialet', text: 'Metall ger stadigt grepp men blir kallt.' },
        { label: '4. Användningen', text: 'Besökare trycker i stället för att dra.' },
        { label: '5. Förbättringen', text: 'Ett trycke som visar rörelseriktningen löser problemet.' },
      ],
    },
    misconceptions: [
      { myth: 'Funktion och form är motstridiga.', correction: 'God form stödjer funktionen.' },
      { myth: 'Färg är bara dekoration.', correction: 'Färg signalerar funktion och påverkar läsbarhet.' },
      { myth: 'Användaren läser instruktionen om något är otydligt.', correction: 'Tydlig form minskar behovet av instruktion.' },
      { myth: 'Proportioner är en smaksak.', correction: 'Proportioner påverkar användbarhet och upplevelse.' },
    ],
    exam: [
      'Kunna beskriva formelementen.',
      'Kunna förklara vad proportion betyder i en produkt.',
      'Kunna redogöra för färgens funktion.',
      'Kunna beskriva hur materialval påverkar användningen.',
      'Kunna förklara vad affordans innebär.',
      'Kunna motivera en formförändring som ökar användbarheten.',
    ],
    inquiry: 'Analysera en vardagsprodukt ur form, färg, material och användbarhet.',
    assessment:
      'Du visar att du kan området när du kan analysera och förbättra en produkts form och funktion.',
  },

  'presentation-av-design': {
    title: 'Presentation av design',
    summary:
      'Kapitlet behandlar hur designförslag presenteras med skisser, renderingar och modeller så att idén blir begriplig.',
    concepts: ['skiss', 'rendering', 'modell', 'layout', 'argumentation'],
    intro: [
      'Ett förslag som inte kan förstås kan inte bedömas. Presentationen är en del av designarbetet.',
      'Kapitlet behandlar hur förslag visas och motiveras.',
    ],
    parts: [
      {
        heading: '1. Skisser',
        paragraphs: [
          'Skissen förklarar form och funktion snabbt.',
          'Perspektiv och vyer ska vara konsekventa.',
          'Detaljskisser kompletterar helhetsbilden.',
        ],
      },
      {
        heading: '2. Renderingar',
        paragraphs: [
          'Renderingar visar material, ljus och sammanhang.',
          'Bilden ska visa produkten i den miljö den ska användas.',
          'Överdriven rendering kan ge fel förväntan.',
        ],
      },
      {
        heading: '3. Modeller',
        paragraphs: [
          'Fysiska modeller visar volym och grepp.',
          'Skala och materialkänsla påverkar hur modellen uppfattas.',
          'Modellen ska tydligt visa vad som är avgörande i förslaget.',
        ],
      },
      {
        heading: '4. Presentationens uppbyggnad',
        paragraphs: [
          'Presentera problem, lösning och motivering i den ordningen.',
          'Få bilder med tydligt syfte fungerar bättre än många.',
          'Texten ska vara kort och förklara valen.',
        ],
      },
    ],
    model: {
      title: 'Modell: designpresentationen',
      formula: 'problem + lösning + belägg + motivering',
      symbols: [
        { symbol: 'rendering', meaning: 'digital bild av ett förslag' },
        { symbol: 'vy', meaning: 'bestämd riktning som förslaget visas från' },
        { symbol: 'layout', meaning: 'placering av bilder och text' },
      ],
      note: 'Varje bild ska svara på en fråga. Bilder utan syfte förvirrar.',
    },
    process: {
      title: 'Presentera ett designförslag',
      steps: [
        { label: '1. Beskriv problemet', text: 'Vilket behov ska lösas?' },
        { label: '2. Visa lösningen', text: 'Helhet, detalj och sammanhang.' },
        { label: '3. Visa belägg', text: 'Testresultat och användarfeedback.' },
        { label: '4. Motivera', text: 'Varför detta förslag framför alternativen?' },
        { label: '5. Redovisa brister', text: 'Vad återstår och vad är nästa steg?' },
      ],
      note: 'Redovisa brister själv. Det ökar förtroendet mer än en perfekt fasad.',
    },
    example: {
      title: 'Genomfört exempel: presentation av en förvaringslösning',
      steps: [
        { label: '1. Problemet', text: 'Väskor blockerar gångvägen i klassrummet.' },
        { label: '2. Lösningen', text: 'En vagn med plats för 30 väskor.' },
        { label: '3. Beläggen', text: 'Test i klassrum visar färre snubblingar.' },
        { label: '4. Motiveringen', text: 'Vagnen tar mindre plats än hyllan vid väggen.' },
        { label: '5. Bristerna', text: 'Hjulen låter mycket och behöver bytas.' },
      ],
    },
    misconceptions: [
      { myth: 'Snygga bilder ersätter motivering.', correction: 'Presentationen ska förklara varför förslaget fungerar.' },
      { myth: 'Fler bilder ger starkare presentation.', correction: 'Varje bild ska ha ett syfte.' },
      { myth: 'Renderingar ska visa produkten i perfekt ljus.', correction: 'De ska visa realistiska förhållanden.' },
      { myth: 'Brister ska undvikas i presentationen.', correction: 'Att redovisa brister ökar trovärdigheten.' },
    ],
    exam: [
      'Kunna beskriva hur skisser används i presentationen.',
      'Kunna förklara vad en rendering visar.',
      'Kunna redogöra för modellens roll.',
      'Kunna bygga upp en presentation av ett förslag.',
      'Kunna motivera ett designval.',
      'Kunna redovisa brister i ett förslag.',
    ],
    inquiry: 'Presentera ett designförslag med skiss, rendering och motivering.',
    assessment:
      'Du visar att du kan området när du kan presentera och motivera ett designförslag tydligt.',
  },
};

export const bildOchVisualisering1 = {
  'bildsprak-och-komposition': {
    title: 'Bildspråk och komposition',
    summary:
      'Kapitlet behandlar hur bilder byggs upp med komposition, ljus, färg och perspektiv för att förmedla ett budskap.',
    concepts: ['komposition', 'perspektiv', 'ljussättning', 'färgton', 'fokuspunkt'],
    intro: [
      'En bild förmedlar ett budskap genom hur den är uppbyggd, inte bara genom vad den visar.',
      'Kapitlet behandlar bildens byggstenar.',
    ],
    parts: [
      {
        heading: '1. Komposition',
        paragraphs: [
          'Tredjedelsregeln placerar motivet där blicken söker sig.',
          'Linjer i bilden leder blicken mot eller bort från motivet.',
          'Tomrum kan vara ett medvetet val som ger lugn.',
        ],
      },
      {
        heading: '2. Ljus',
        paragraphs: [
          'Ljusets riktning avgör form och skugga.',
          'Hårt ljus ger kontrast, mjukt ljus ger jämnhet.',
          'Motljus kan skapa silhuett eller problem med exponering.',
        ],
      },
      {
        heading: '3. Färg',
        paragraphs: [
          'Färgtemperatur påverkar stämningen i bilden.',
          'Komplementfärger ger kontrast, närliggande färger ger harmoni.',
          'Färg ska fungera även för personer med nedsatt färgseende.',
        ],
      },
      {
        heading: '4. Perspektiv',
        paragraphs: [
          'Bildvinkel påverkar hur motivet uppfattas.',
          'Brännvidd ändrar förhållandet mellan förgrund och bakgrund.',
          'Fågel- och grodperspektiv ger olika maktförhållanden i bilden.',
        ],
      },
    ],
    model: {
      title: 'Modell: bildens uppbyggnad',
      formula: 'komposition + ljus + färg + perspektiv',
      symbols: [
        { symbol: 'fokuspunkt', meaning: 'det blicken dras till först' },
        { symbol: 'ledande linje', meaning: 'linje som styr blicken i bilden' },
        { symbol: 'brännvidd', meaning: 'objektivets bildvinkel och perspektivverkan' },
      ],
      note: 'En bild med flera fokuspunkter får ingen fokuspunkt alls.',
    },
    process: {
      title: 'Bygg upp en bild medvetet',
      steps: [
        { label: '1. Bestäm budskapet', text: 'Vad ska betraktaren förstå?' },
        { label: '2. Välj fokuspunkt', text: 'Var ska blicken landa?' },
        { label: '3. Placera motivet', text: 'Använd komposition och linjer.' },
        { label: '4. Välj ljus', text: 'Vilken riktning och hårdhet passar budskapet?' },
        { label: '5. Kontrollera helheten', text: 'Störs blicken av något i bilden?' },
      ],
      note: 'Bestäm budskapet först. Alla andra val ska stödja det.',
    },
    example: {
      title: 'Genomfört exempel: bild av en produkt',
      steps: [
        { label: '1. Budskapet', text: 'Produkten ska uppfattas som hållbar och enkel.' },
        { label: '2. Fokuspunkten', text: 'Produkten placeras i bildens vänstra tredjedel.' },
        { label: '3. Kompositionen', text: 'En ledande linje från bakgrunden pekar mot produkten.' },
        { label: '4. Ljuset', text: 'Mjukt sidoljus visar materialets yta.' },
        { label: '5. Helheten', text: 'Störande element i bakgrunden tas bort.' },
      ],
    },
    misconceptions: [
      { myth: 'En bra bild kräver dyr utrustning.', correction: 'Komposition, ljus och budskap väger tyngre.' },
      { myth: 'Motivet ska alltid vara i mitten.', correction: 'Placering utanför mitten ger ofta mer dynamik.' },
      { myth: 'Mer ljus är alltid bättre.', correction: 'Ljusets riktning och karaktär avgör resultatet.' },
      { myth: 'Färg är bara estetik.', correction: 'Färg styr uppmärksamhet och läsbarhet.' },
    ],
    exam: [
      'Kunna beskriva kompositionens byggstenar.',
      'Kunna förklara hur ljusriktning påverkar bilden.',
      'Kunna redogöra för färgens roll i bilden.',
      'Kunna förklara hur perspektiv påverkar upplevelsen.',
      'Kunna identifiera fokuspunkt i en bild.',
      'Kunna motivera bildval utifrån budskap.',
    ],
    inquiry: 'Ta tre bilder av samma motiv med olika komposition och jämför budskapen.',
    assessment:
      'Du visar att du kan området när du kan bygga bilder som stödjer ett bestämt budskap.',
  },

  'digital-bildbehandling': {
    title: 'Digital bildbehandling',
    summary:
      'Kapitlet behandlar filformat, upplösning, färgrymder och hur bilder bearbetas och exporteras för olika medier.',
    concepts: ['upplösning', 'filformat', 'färgrymd', 'lager', 'komprimering'],
    intro: [
      'Digitala bilder måste anpassas efter var de ska användas.',
      'Kapitlet behandlar filformat, upplösning och bearbetning.',
    ],
    parts: [
      {
        heading: '1. Upplösning',
        paragraphs: [
          'Bildskärmar mäts i pixlar, tryck i punkter per tum.',
          'För låg upplösning ger suddigt tryck.',
          'Bilden ska ha rätt storlek från början, skalning uppåt försämrar kvaliteten.',
        ],
      },
      {
        heading: '2. Filformat',
        paragraphs: [
          'JPEG komprimerar med kvalitetsförlust och passar foton.',
          'PNG bevarar skärpa och stödjer genomskinlighet.',
          'Vektorgrafik kan skalas utan kvalitetsförlust.',
        ],
      },
      {
        heading: '3. Färg',
        paragraphs: [
          'RGB används för skärm, CMYK för tryck.',
          'Färger kan se olika ut i olika färgrymder.',
          'Kalibrering minskar skillnaden mellan skärm och tryck.',
        ],
      },
      {
        heading: '4. Bearbetning',
        paragraphs: [
          'Lager gör det möjligt att ändra delar utan att förstöra originalet.',
          'Justeringslager bevarar originalinformationen.',
          'Arbetsfiler sparas separat från exportfiler.',
        ],
      },
    ],
    model: {
      title: 'Modell: bild för rätt medium',
      formula: 'upplösning + format + färgrymd + storlek',
      symbols: [
        { symbol: 'pixlar', meaning: 'bildpunkter på en skärm' },
        { symbol: 'dpi', meaning: 'punkter per tum vid tryck' },
        { symbol: 'komprimering', meaning: 'minskning av filstorlek med viss kvalitetsförlust' },
      ],
      note: 'En bild som är för liten kan inte räddas genom att skalas upp.',
    },
    process: {
      title: 'Förbered en bild för publicering',
      steps: [
        { label: '1. Bestäm mediet', text: 'Skärm, tryck eller sociala medier?' },
        { label: '2. Kontrollera upplösningen', text: 'Räcker pixlarna för ändamålet?' },
        { label: '3. Bearbeta i lager', text: 'Behåll originalet orört.' },
        { label: '4. Välj format', text: 'JPEG, PNG eller vektor beroende på innehåll.' },
        { label: '5. Exportera och kontrollera', text: 'Se filen i rätt storlek och miljö.' },
      ],
      note: 'Spara arbetsfilen. Exporten är en kopia, inte originalet.',
    },
    example: {
      title: 'Genomfört exempel: bild till tryckt affisch',
      steps: [
        { label: '1. Mediet', text: 'Affischen ska tryckas i A2.' },
        { label: '2. Upplösningen', text: 'Bilden behöver minst 300 dpi i tryckstorlek.' },
        { label: '3. Bearbetningen', text: 'Justeringar görs i lager utan att originalet ändras.' },
        { label: '4. Formatet', text: 'TIFF väljs för tryck med hög kvalitet.' },
        { label: '5. Kontrollen', text: 'Provutskrift visar att färgerna stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla bilder kan skalas upp utan förlust.', correction: 'Uppskalning ger suddighet och artefakter.' },
      { myth: 'JPEG passar för allt.', correction: 'JPEG förlorar kvalitet och passar inte linjegrafik.' },
      { myth: 'Skärm och tryck visar samma färger.', correction: 'RGB och CMYK ger olika färgåtergivning.' },
      { myth: 'Originalfilen kan sparas över när exporten är klar.', correction: 'Arbetsfilen behövs för framtida ändringar.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan skärm- och tryckupplösning.',
      'Kunna välja filformat för olika innehåll.',
      'Kunna redogöra för RGB och CMYK.',
      'Kunna beskriva nyttan med lager.',
      'Kunna förklara vad komprimering innebär.',
      'Kunna motivera exportval för ett medium.',
    ],
    inquiry: 'Förbered samma bild för skärm och tryck och jämför resultaten.',
    assessment:
      'Du visar att du kan området när du kan bearbeta och exportera bilder för rätt medium.',
  },

  'visualisering-av-teknik': {
    title: 'Visualisering av teknik',
    summary:
      'Kapitlet behandlar hur tekniska samband, funktioner och processer kan visualiseras så att de blir begripliga.',
    concepts: ['infografik', 'diagram', 'skala', 'förenkling', 'läsbarhet'],
    intro: [
      'Teknisk information blir begriplig först när den visualiseras på rätt sätt.',
      'Kapitlet behandlar diagram, infografik och hur förenkling görs utan att budskapet förvanskas.',
    ],
    parts: [
      {
        heading: '1. Val av diagram',
        paragraphs: [
          'Stapeldiagram jämför storheter, linjediagram visar förändring över tid.',
          'Cirkeldiagram fungerar bara för delar av en helhet.',
          'Fel diagramtyp försvårar läsningen mer än dålig formgivning.',
        ],
      },
      {
        heading: '2. Skala och axlar',
        paragraphs: [
          'Axlar ska vara tydliga och ha enhet.',
          'Avbruten skala kan förstärka skillnader och måste markeras.',
          'Nollpunkten påverkar hur skillnader uppfattas.',
        ],
      },
      {
        heading: '3. Förenkling',
        paragraphs: [
          'En visualisering ska ta bort det som inte behövs för budskapet.',
          'Förenkling får inte ändra proportioner eller samband.',
          'Symboler ska förklaras i bilden.',
        ],
      },
      {
        heading: '4. Läsbarhet',
        paragraphs: [
          'Textstorlek och kontrast avgör om bilden kan läsas.',
          'Färg ska inte vara enda informationsbärare.',
          'Bilden ska fungera i den storlek den publiceras.',
        ],
      },
    ],
    model: {
      title: 'Modell: tekniskt diagram',
      formula: 'budskap + diagramtyp + skala + förklaring',
      symbols: [
        { symbol: 'infografik', meaning: 'bild som förklarar information visuellt' },
        { symbol: 'axel', meaning: 'referenslinje med skala i ett diagram' },
        { symbol: 'teckenförklaring', meaning: 'förklaring av symboler och färger' },
      ],
      note: 'Välj diagram efter vilken fråga bilden ska svara på, inte efter vad som ser snyggt ut.',
    },
    process: {
      title: 'Skapa en teknisk visualisering',
      steps: [
        { label: '1. Bestäm frågan', text: 'Vad ska läsaren kunna utläsa?' },
        { label: '2. Välj diagramtyp', text: 'Jämförelse, förändring eller fördelning?' },
        { label: '3. Sätt skala', text: 'Tydliga axlar och enheter.' },
        { label: '4. Förenkla', text: 'Ta bort det som inte behövs.' },
        { label: '5. Kontrollera', text: 'Kan någon annan läsa bilden rätt?' },
      ],
      note: 'Låt någon annan tolka bilden. Om tolkningen blir fel är bilden otydlig.',
    },
    example: {
      title: 'Genomfört exempel: energianvändning i en byggnad',
      steps: [
        { label: '1. Frågan', text: 'Hur fördelas energianvändningen över året?' },
        { label: '2. Diagramtypen', text: 'Linjediagram visar variation över tid.' },
        { label: '3. Skalan', text: 'Axeln visar kWh per månad med nollpunkt.' },
        { label: '4. Förenklingen', text: 'Endast tre mätserier visas.' },
        { label: '5. Kontrollen', text: 'En kollega läser av topparna korrekt.' },
      ],
    },
    misconceptions: [
      { myth: 'Cirkeldiagram passar för all statistik.', correction: 'Det fungerar bara för delar av en helhet.' },
      { myth: 'Avbruten axel är alltid fel.', correction: 'Den kan användas om den tydligt markeras.' },
      { myth: 'Färg kan ersätta förklaringar.', correction: 'Färg får inte vara enda informationsbärare.' },
      { myth: 'Enkel bild betyder otydlig bild.', correction: 'Förenkling gör budskapet tydligare om proportioner bevaras.' },
    ],
    exam: [
      'Kunna välja diagramtyp för en fråga.',
      'Kunna förklara hur skala påverkar upplevelsen.',
      'Kunna redogöra för regler för förenkling.',
      'Kunna beskriva hur läsbarhet säkras.',
      'Kunna förklara varför teckenförklaring behövs.',
      'Kunna motivera val av visualisering för ett tekniskt samband.',
    ],
    inquiry: 'Visualisera ett tekniskt samband och låt en annan person tolka bilden.',
    assessment:
      'Du visar att du kan området när du kan visualisera teknisk information begripligt och korrekt.',
  },
};

export const konstruktion1 = {
  'konstruktionsprinciper': {
    title: 'Konstruktionsprinciper',
    summary:
      'Kapitlet behandlar hur konstruktioner utformas för att bära laster, undvika brott och klara tillverkning.',
    concepts: ['konstruktion', 'kraft', 'jämvikt', 'infästning', 'säkerhet'],
    intro: [
      'En konstruktion ska klara sina laster under hela livstiden.',
      'Kapitlet behandlar grundläggande principer för utformning.',
    ],
    parts: [
      {
        heading: '1. Krafter och jämvikt',
        paragraphs: [
          'Krafter ska vara i jämvikt för att konstruktionen ska stå still.',
          'Krafter leds genom konstruktionen till stöd och infästningar.',
          'Rörelsefrihet och inspänning påverkar hur krafter fördelas.',
        ],
      },
      {
        heading: '2. Utformning',
        paragraphs: [
          'Material ska placeras där påkänningen är störst.',
          'Skarpa hörn och plötsliga tvärsnittsbyten ger spänningskoncentrationer.',
          'Enkla former är lättare att beräkna och tillverka.',
        ],
      },
      {
        heading: '3. Infästningar',
        paragraphs: [
          'Skruv, svets och lim har olika egenskaper och begränsningar.',
          'Infästningar dimensioneras med marginal eftersom krafterna är svåra att beräkna exakt.',
          'Åtkomst för montering och kontroll måste finnas.',
        ],
      },
      {
        heading: '4. Säkerhet',
        paragraphs: [
          'Säkerhetsfaktorn täcker osäkerhet i laster och material.',
          'Konstruktionen ska ge varning innan brott, till exempel genom deformation.',
          'Provbelastning verifierar beräkningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: konstruktionens jämvikt',
      formula: 'Σ krafter = 0 och Σ moment = 0',
      symbols: [
        { symbol: 'spänningskoncentration', meaning: 'lokal förhöjning av påkänning' },
        { symbol: 'inspänning', meaning: 'hur en del är fäst och hindrad att röra sig' },
        { symbol: 'säkerhetsfaktor', meaning: 'marginal mot brott' },
      ],
      note: 'Brott börjar nästan alltid i en detalj: ett hål, ett hörn eller en fog.',
    },
    process: {
      title: 'Utforma en konstruktion',
      steps: [
        { label: '1. Bestäm lasterna', text: 'Vilka krafter ska tas upp och var?' },
        { label: '2. Rita kraftvägen', text: 'Hur leds krafterna till stöden?' },
        { label: '3. Utforma tvärsnitt', text: 'Material där påkänningen är störst.' },
        { label: '4. Dimensionera infästningar', text: 'Med marginal för osäkerhet.' },
        { label: '5. Verifiera', text: 'Beräkna och provbelasta.' },
      ],
      note: 'Rita kraftvägen innan du ritar detaljerna. Det avslöjar var konstruktionen är svag.',
    },
    example: {
      title: 'Genomfört exempel: konsol för en hylla',
      steps: [
        { label: '1. Lasterna', text: 'Hyllan bär 40 kg på 30 cm avstånd från väggen.' },
        { label: '2. Kraftvägen', text: 'Lasten ger böjning och drag i övre infästningen.' },
        { label: '3. Tvärsnittet', text: 'Hög profil ger styvhet med lite material.' },
        { label: '4. Infästningen', text: 'Två skruvar med marginal för dragkraft.' },
        { label: '5. Verifieringen', text: 'Provbelastning med 60 kg ger ingen bestående deformation.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett starkt material räcker som konstruktionslösning.', correction: 'Utformning och infästning avgör ofta mer.' },
      { myth: 'Skarpa hörn är starkare än rundade.', correction: 'Skarpa hörn ger spänningskoncentrationer.' },
      { myth: 'Infästningar kan beräknas exakt.', correction: 'De kräver marginal eftersom krafterna är svårberäknade.' },
      { myth: 'Säkerhetsfaktor är överdriven försiktighet.', correction: 'Den täcker verklig osäkerhet i last och material.' },
    ],
    exam: [
      'Kunna förklara vad jämvikt innebär för en konstruktion.',
      'Kunna beskriva hur krafter leds genom en konstruktion.',
      'Kunna förklara vad spänningskoncentration innebär.',
      'Kunna jämföra två infästningsmetoder.',
      'Kunna redogöra för säkerhetsfaktorns funktion.',
      'Kunna motivera provbelastning.',
    ],
    inquiry: 'Utforma en enkel konsol och verifiera med beräkning och provbelastning.',
    assessment:
      'Du visar att du kan området när du kan utforma en konstruktion som bär sina laster säkert.',
  },

  'material-och-hallfasthet': {
    title: 'Material och hållfasthet',
    summary:
      'Kapitlet behandlar materialegenskaper, spänning och deformation samt hur material väljs utifrån belastning och miljö.',
    concepts: ['hållfasthet', 'spänning', 'elasticitet', 'utmattning', 'korrosion'],
    intro: [
      'Material beter sig olika under last. Kunskap om egenskaperna styr materialvalet.',
      'Kapitlet behandlar hållfasthet och materialval.',
    ],
    parts: [
      {
        heading: '1. Egenskaper',
        paragraphs: [
          'Hållfasthet, styvhet och seghet är olika egenskaper.',
          'Ett segt material deformeras innan det brister, ett sprött brister plötsligt.',
          'Densitet påverkar vikten och därmed lasterna.',
        ],
      },
      {
        heading: '2. Spänning och deformation',
        paragraphs: [
          'Spänning är kraft per yta och jämförs med materialets hållfasthet.',
          'Elastisk deformation försvinner när lasten tas bort, plastisk blir bestående.',
          'Förlängning vid brott anger materialets seghet.',
        ],
      },
      {
        heading: '3. Utmattning',
        paragraphs: [
          'Upprepad last kan ge brott vid spänningar under hållfasthetsgränsen.',
          'Skador börjar ofta vid ytan eller en anvisning.',
          'Utmattning är vanlig orsak till brott i roterande och vibrerande delar.',
        ],
      },
      {
        heading: '4. Miljöpåverkan',
        paragraphs: [
          'Korrosion angriper metaller i fuktig miljö.',
          'Temperatur och kemikalier påverkar polymerer.',
          'Ytbehandling och materialval skyddar mot nedbrytning.',
        ],
      },
    ],
    model: {
      title: 'Modell: spänning',
      formula: 'σ = F / A',
      symbols: [
        { symbol: 'σ', meaning: 'spänning i materialet' },
        { symbol: 'F', meaning: 'kraft' },
        { symbol: 'A', meaning: 'tvärsnittsarea' },
      ],
      note: 'Samma kraft ger dubbelt så hög spänning om arean halveras.',
    },
    process: {
      title: 'Välj material för en detalj',
      steps: [
        { label: '1. Bestäm belastningen', text: 'Statisk eller upprepad last?' },
        { label: '2. Beräkna spänningen', text: 'Kraft dividerat med area.' },
        { label: '3. Jämför med hållfastheten', text: 'Med säkerhetsmarginal.' },
        { label: '4. Bedöm miljön', text: 'Fukt, temperatur och kemikalier.' },
        { label: '5. Väg in tillverkning', text: 'Bearbetbarhet, kostnad och återvinning.' },
      ],
      note: 'Räkna med utmattning vid varierande last, även om spänningen är låg.',
    },
    example: {
      title: 'Genomfört exempel: fäste i utomhusmiljö',
      steps: [
        { label: '1. Belastningen', text: 'Fästet utsätts för vindlast som varierar.' },
        { label: '2. Spänningen', text: 'Beräkning visar låg spänning men många lastväxlingar.' },
        { label: '3. Jämförelsen', text: 'Utmattning blir dimensionerande, inte brottgränsen.' },
        { label: '4. Miljön', text: 'Fukt kräver rostfritt eller ytbehandling.' },
        { label: '5. Valet', text: 'Rostfritt stål väljs trots högre kostnad.' },
      ],
    },
    misconceptions: [
      { myth: 'Låg spänning utesluter brott.', correction: 'Utmattning kan ge brott vid låg spänning.' },
      { myth: 'Hårt material är alltid bättre.', correction: 'Hårt och sprött material tål stötar sämre.' },
      { myth: 'Korrosion är bara ett utseendeproblem.', correction: 'Korrosion minskar tvärsnitt och hållfasthet.' },
      { myth: 'Materialdata gäller oavsett miljö.', correction: 'Temperatur och fukt förändrar egenskaperna.' },
    ],
    exam: [
      'Kunna skilja på hållfasthet, styvhet och seghet.',
      'Kunna beräkna spänning i en detalj.',
      'Kunna förklara skillnaden mellan elastisk och plastisk deformation.',
      'Kunna redogöra för utmattning.',
      'Kunna ge exempel på korrosion och skydd.',
      'Kunna motivera ett materialval utifrån last och miljö.',
    ],
    inquiry: 'Jämför två material för samma detalj utifrån spänning, miljö och kostnad.',
    assessment:
      'Du visar att du kan området när du kan välja material och bedöma hållfasthet i en konstruktion.',
  },

  'berakning-och-dokumentation': {
    title: 'Beräkning och dokumentation',
    summary:
      'Kapitlet behandlar hur konstruktionsberäkningar genomförs, kontrolleras och dokumenteras så att de kan granskas.',
    concepts: ['beräkning', 'antagande', 'kontroll', 'dokumentation', 'granskning'],
    intro: [
      'En beräkning är bara användbar om den kan följas och kontrolleras av någon annan.',
      'Kapitlet behandlar beräkningsarbetets ordning och dokumentation.',
    ],
    parts: [
      {
        heading: '1. Antaganden',
        paragraphs: [
          'Beräkningen bygger på antaganden om last, material och inspänning.',
          'Antagandena ska skrivas ned och motiveras.',
          'Felaktiga antaganden ger fel resultat även om matematiken stämmer.',
        ],
      },
      {
        heading: '2. Genomförande',
        paragraphs: [
          'Beräkningen görs steg för steg med enheter utskrivna.',
          'Rimlighetsbedömning görs löpande, inte bara i slutet.',
          'Jämförelse med liknande konstruktioner ger extra kontroll.',
        ],
      },
      {
        heading: '3. Kontroll',
        paragraphs: [
          'Resultatet kontrolleras med en alternativ metod eller av en kollega.',
          'Känslighetsanalys visar vilket antagande som påverkar mest.',
          'Avrundningar ska göras efter beräkningen, inte under.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Beräkningen ska innehålla förutsättningar, metod och resultat.',
          'Ritningar och beräkningar ska höra ihop med samma version.',
          'Dokumentationen är underlag för granskning och framtida ändringar.',
        ],
      },
    ],
    model: {
      title: 'Modell: beräkningsgången',
      formula: 'förutsättning + metod + resultat + kontroll',
      symbols: [
        { symbol: 'antagande', meaning: 'förutsättning som beräkningen bygger på' },
        { symbol: 'känslighetsanalys', meaning: 'prövning av hur resultatet påverkas av antaganden' },
        { symbol: 'rimlighetsbedömning', meaning: 'kontroll att resultatet är troligt' },
      ],
      note: 'Skriv enheterna. De flesta beräkningsfel syns i enheten innan de syns i siffran.',
    },
    process: {
      title: 'Genomför och dokumentera en beräkning',
      steps: [
        { label: '1. Skriv förutsättningarna', text: 'Laster, material och inspänning.' },
        { label: '2. Välj metod', text: 'Vilken beräkningsmodell gäller?' },
        { label: '3. Beräkna steg för steg', text: 'Med enheter och rimlighetskontroll.' },
        { label: '4. Kontrollera', text: 'Alternativ metod eller kollega.' },
        { label: '5. Dokumentera', text: 'Förutsättningar, metod, resultat och slutsats.' },
      ],
      note: 'Dokumentera antagandena först. De är det som granskas hårdast.',
    },
    example: {
      title: 'Genomfört exempel: nedböjning av en balk',
      steps: [
        { label: '1. Förutsättningarna', text: 'Jämnt fördelad last, fritt upplagd balk.' },
        { label: '2. Metoden', text: 'Standardformel för nedböjning används.' },
        { label: '3. Beräkningen', text: 'Varje steg skrivs med enheter.' },
        { label: '4. Kontrollen', text: 'Resultatet jämförs med en förenklad överslagsberäkning.' },
        { label: '5. Dokumentationen', text: 'Beräkningen sparas med ritningens version.' },
      ],
    },
    misconceptions: [
      { myth: 'Rätt formel ger alltid rätt svar.', correction: 'Fel antaganden ger fel svar även med rätt formel.' },
      { myth: 'Rimlighetsbedömning kan göras i slutet.', correction: 'Den görs löpande för att upptäcka fel tidigt.' },
      { myth: 'En beräkning behöver inte kontrolleras om den är noggrann.', correction: 'Oberoende kontroll fångar systematiska fel.' },
      { myth: 'Dokumentation kan förenklas.', correction: 'Utan förutsättningar går beräkningen inte att granska.' },
    ],
    exam: [
      'Kunna formulera antaganden för en beräkning.',
      'Kunna genomföra en beräkning med enheter.',
      'Kunna göra en rimlighetsbedömning.',
      'Kunna beskriva hur en beräkning kontrolleras.',
      'Kunna förklara vad en känslighetsanalys visar.',
      'Kunna dokumentera en beräkning så att den kan granskas.',
    ],
    inquiry: 'Genomför en konstruktionsberäkning och låt en kamrat granska underlaget.',
    assessment:
      'Du visar att du kan området när du kan genomföra, kontrollera och dokumentera en beräkning.',
  },
};
