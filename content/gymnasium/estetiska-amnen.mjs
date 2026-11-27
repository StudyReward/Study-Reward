// Estetiska programmet – Estetisk kommunikation 1 och Konstarterna och samhället 1 (Gy25).
//
// Innehållet följer ämnesplanerna ESTE1000X (100 p) och KONA1000X (50 p).

export const estetiskKommunikation1 = {
  'estetiska-uttrycksformer': {
    title: 'Estetiska uttrycksformer',
    summary:
      'Kapitlet behandlar estetiska uttrycksformer, tekniker och metoder samt hur olika uttryck kan kombineras för att förmedla idéer.',
    concepts: ['uttrycksform', 'gestaltning', 'teknik', 'metafor', 'gränsöverskridande'],
    intro: [
      'Estetisk kommunikation använder form, ljud, rörelse och bild för att förmedla något till någon.',
      'Kapitlet behandlar uttrycksformerna och hur de används medvetet.',
    ],
    parts: [
      {
        heading: '1. Uttrycksformer',
        paragraphs: [
          'Bild, musik, dans, teater, film och text är olika sätt att gestalta ett innehåll.',
          'Varje uttrycksform har sina egna byggstenar, som färg, rytm, rörelse eller replik.',
          'Val av uttrycksform påverkar vilket budskap som når fram.',
        ],
      },
      {
        heading: '2. Teknik och hantverk',
        paragraphs: [
          'Tekniken är verktyget som gör gestaltningen möjlig, till exempel ljussättning, redigering eller stämföring.',
          'Hantverksskicklighet ger kontroll över uttrycket.',
          'Tekniken ska tjäna innehållet, inte bli ett självändamål.',
        ],
      },
      {
        heading: '3. Gestaltning av idéer',
        paragraphs: [
          'En idé blir begriplig först när den får en form som mottagaren kan uppfatta.',
          'Metaforer och symboler gör abstrakta tankar konkreta.',
          'Stämning och betydelse skapas av kontraster, tempo och upprepning.',
        ],
      },
      {
        heading: '4. Gränsöverskridande uttryck',
        paragraphs: [
          'Kombinationer av uttrycksformer kan ge starkare upplevelser än en enskild form.',
          'Samverkan mellan ljud, bild och rörelse kräver planering av tid och rum.',
          'Experiment med blandade uttryck kan ge oväntade resultat som måste prövas mot mottagaren.',
        ],
      },
    ],
    model: {
      title: 'Modell: estetisk kommunikation',
      formula: 'avsändare + uttrycksform + gestaltning + mottagare',
      symbols: [
        { symbol: 'gestaltning', meaning: 'den konkreta form budskapet får' },
        { symbol: 'metafor', meaning: 'bild som förklarar något genom något annat' },
        { symbol: 'uttrycksmedel', meaning: 'medel som färg, rytm, rörelse eller ljus' },
      ],
      note: 'Uttrycksformen ska väljas efter budskapet. En stark form kan dölja ett svagt innehåll.',
    },
    process: {
      title: 'Gestalta ett budskap',
      steps: [
        { label: '1. Bestäm budskapet', text: 'Vad ska mottagaren känna eller förstå?' },
        { label: '2. Välj uttrycksform', text: 'Vilken form bär budskapet bäst?' },
        { label: '3. Pröva gestaltningen', text: 'Skiss, provtagning eller improvisation.' },
        { label: '4. Kombinera medel', text: 'Ljus, ljud, tempo och rörelse samverkar.' },
        { label: '5. Pröva på mottagare', text: 'Vad uppfattas, och vad går förlorat?' },
      ],
      note: 'Visa tidigt för någon annan. Avsändaren hör ofta det hen menar, inte det som låter.',
    },
    example: {
      title: 'Genomfört exempel: gestaltning av ensamhet',
      steps: [
        { label: '1. Budskapet', text: 'Ensamhet ska kännas närvarande utan att sägas rakt ut.' },
        { label: '2. Formen', text: 'En kort scen med dans och ljud väljs.' },
        { label: '3. Prövningen', text: 'Rörelsen begränsas till en liten yta i rummet.' },
        { label: '4. Kombinationen', text: 'Tystnad och ensam ljuskägla förstärker intrycket.' },
        { label: '5. Mottagaren', text: 'Publiken beskriver instängdhet, vilket stämmer med avsikten.' },
      ],
    },
    misconceptions: [
      { myth: 'En uttrycksform passar alla budskap.', correction: 'Valet av form påverkar vad mottagaren uppfattar.' },
      { myth: 'Teknik är detsamma som konstnärlig kvalitet.', correction: 'Tekniken är ett medel, innehållet är det som kommuniceras.' },
      { myth: 'Blandade uttryck blir automatiskt starkare.', correction: 'De kräver samordning, annars splittras budskapet.' },
      { myth: 'Mottagaren uppfattar alltid det avsändaren menar.', correction: 'Upplevelsen beror på mottagarens referensramar.' },
    ],
    exam: [
      'Kunna beskriva estetiska uttrycksformer och deras byggstenar.',
      'Kunna förklara hur teknik stödjer gestaltning.',
      'Kunna ge exempel på hur en idé kan gestaltas.',
      'Kunna förklara vad en metafor gör i ett estetiskt uttryck.',
      'Kunna beskriva hur uttrycksformer kan kombineras.',
      'Kunna motivera val av uttrycksform för ett budskap.',
    ],
    inquiry: 'Gestalta samma budskap i två olika uttrycksformer och jämför mottagarnas upplevelser.',
    assessment:
      'Du visar att du kan området när du kan välja och motivera uttrycksformer för ett budskap.',
  },

  'budskap-och-gestaltning': {
    title: 'Budskap och gestaltning',
    summary:
      'Kapitlet behandlar hur budskap byggs upp, hur olika estetiska medel förstärker betydelse och hur produktioner planeras.',
    concepts: ['budskap', 'dramaturgi', 'komposition', 'kontrast', 'produktionsplan'],
    intro: [
      'En estetisk produktion kommunicerar genom uppbyggnad och rytm, inte bara genom innehåll.',
      'Kapitlet behandlar hur budskap förstärks genom medveten gestaltning.',
    ],
    parts: [
      {
        heading: '1. Budskapets uppbyggnad',
        paragraphs: [
          'Ett budskap har en kärna som ska gå att formulera i en mening.',
          'Budskapet delas upp i delar som tillsammans förklarar eller förstärker kärnan.',
          'Många samtidiga budskap konkurrerar ut varandra.',
        ],
      },
      {
        heading: '2. Dramaturgi',
        paragraphs: [
          'Dramaturgi handlar om ordning, spänning och tempo i en berättelse.',
          'Uppbyggnad med början, fördjupning och avslutning hjälper mottagaren att följa med.',
          'Överraskning och fördröjning kan öka engagemanget om de används medvetet.',
        ],
      },
      {
        heading: '3. Komposition och kontrast',
        paragraphs: [
          'Kontrast i färg, ljud eller tempo skapar uppmärksamhet.',
          'Upprepning ger igenkänning och sammanhang.',
          'Tomrum och paus ger mottagaren tid att uppfatta.',
        ],
      },
      {
        heading: '4. Produktion',
        paragraphs: [
          'En produktion kräver planering av tid, material, medverkande och teknik.',
          'Repetition och prov är en del av det konstnärliga arbetet.',
          'Rollfördelning och ansvar gör att produktionen blir genomförbar.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionens delar',
      formula: 'budskap + dramaturgi + komposition + produktion',
      symbols: [
        { symbol: 'dramaturgi', meaning: 'uppbyggnad av spänning och tempo' },
        { symbol: 'kontrast', meaning: 'skillnad som skapar uppmärksamhet' },
        { symbol: 'produktionsplan', meaning: 'plan för tid, resurser och ansvar' },
      ],
      note: 'Repetition är inte slöseri. Den ger trygghet som gör uttrycket friare.',
    },
    process: {
      title: 'Planera en estetisk produktion',
      steps: [
        { label: '1. Formulera kärnan', text: 'Vilket budskap ska gå fram?' },
        { label: '2. Bygg dramaturgin', text: 'Början, fördjupning och avslutning.' },
        { label: '3. Välj medel', text: 'Kontrast, upprepning och tempo.' },
        { label: '4. Planera resurserna', text: 'Tid, material, medverkande och teknik.' },
        { label: '5. Repetera och justera', text: 'Pröva helheten och ändra det som inte bär.' },
      ],
      note: 'Korta ner hellre än att fylla på. Det som inte behövs försvagar helheten.',
    },
    example: {
      title: 'Genomfört exempel: kort filmisk sekvens',
      steps: [
        { label: '1. Kärnan', text: 'En person väljer att stanna kvar i sin hemstad.' },
        { label: '2. Dramaturgin', text: 'Sekvensen börjar i rörelse och slutar i stillhet.' },
        { label: '3. Medlen', text: 'Ljuset skiftar från kallt till varmt.' },
        { label: '4. Planeringen', text: 'Två inspelningsdagar med en kameraförare och en skådespelare.' },
        { label: '5. Repetitionen', text: 'Klippningen kortas och slutet får mer tystnad.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett budskap blir tydligare ju mer man förklarar.', correction: 'För mycket information splittrar budskapet.' },
      { myth: 'Dramaturgi gäller bara teater och film.', correction: 'Även konserter och utställningar byggs upp dramaturgiskt.' },
      { myth: 'Kontrast ska användas hela tiden.', correction: 'Kontrast förlorar effekt om allt är kontrast.' },
      { myth: 'Planering hämmar det konstnärliga.', correction: 'Planering frigör tid för det konstnärliga arbetet.' },
    ],
    exam: [
      'Kunna formulera kärnan i ett budskap.',
      'Kunna beskriva hur dramaturgi byggs upp.',
      'Kunna förklara hur kontrast och upprepning påverkar upplevelsen.',
      'Kunna planera en produktion med tid och ansvar.',
      'Kunna beskriva repetitionens roll.',
      'Kunna motivera gestaltningsval utifrån budskapet.',
    ],
    inquiry: 'Planera och genomför en kort estetisk produktion med tydligt budskap.',
    assessment:
      'Du visar att du kan området när du kan bygga upp och genomföra en gestaltning som bär budskapet.',
  },

  'publik-och-samverkan': {
    title: 'Publik och samverkan',
    summary:
      'Kapitlet behandlar hur mottagare och publik påverkar gestaltningen, hur samarbete i produktioner fungerar och vilka regler som gäller.',
    concepts: ['mottagare', 'publik', 'samverkan', 'upphovsrätt', 'arbetsmiljö'],
    intro: [
      'Estetisk kommunikation sker alltid inför någon. Publiken är en del av verket.',
      'Kapitlet behandlar mottagaranpassning, samarbete och regler i produktioner.',
    ],
    parts: [
      {
        heading: '1. Mottagare',
        paragraphs: [
          'Mottagarens förkunskaper, ålder och förväntningar påverkar hur uttrycket uppfattas.',
          'Publikens reaktion är information om hur gestaltningen fungerar.',
          'Kontexten, till exempel lokal och tillfälle, påverkar upplevelsen.',
        ],
      },
      {
        heading: '2. Samverkan',
        paragraphs: [
          'Produktioner kräver samarbete mellan olika roller och kompetenser.',
          'Tydlig ansvarsfördelning minskar risken för att moment faller mellan stolar.',
          'Återkoppling under arbetet ger bättre resultat än kritik efteråt.',
        ],
      },
      {
        heading: '3. Regler och rättigheter',
        paragraphs: [
          'Upphovsrätt gäller musik, bild, text och film som används i produktionen.',
          'Tillstånd krävs för att använda andras verk utöver citat och undantag.',
          'Personuppgifter och bilder på medverkande kräver samtycke.',
        ],
      },
      {
        heading: '4. Arbetsmiljö',
        paragraphs: [
          'Scen, repetitioner och inspelning innebär fysiska och psykiska påfrestningar.',
          'Raster, ergonomi och säkra lokaler minskar risken för skador.',
          'Kränkande behandling ska aldrig accepteras i konstnärligt arbete.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionens ansvar',
      formula: 'publik + samverkan + rättigheter + arbetsmiljö',
      symbols: [
        { symbol: 'mottagaranpassning', meaning: 'anpassning av uttrycket efter publiken' },
        { symbol: 'upphovsrätt', meaning: 'rättigheter till musik, bild och text' },
        { symbol: 'samtycke', meaning: 'godkännande att använda bilder och uppgifter' },
      ],
      note: 'Ett starkt uttryck ger inte rätt att använda andras verk eller utsätta medverkande.',
    },
    process: {
      title: 'Förbered en produktion inför publik',
      steps: [
        { label: '1. Beskriv publiken', text: 'Vilka ska se eller höra produktionen?' },
        { label: '2. Fördela roller', text: 'Vem ansvarar för vad och när?' },
        { label: '3. Kontrollera rättigheter', text: 'Musik, bilder och samtycken.' },
        { label: '4. Säkra arbetsmiljön', text: 'Lokal, ljudnivå, raster och säkerhet.' },
        { label: '5. Följ upp', text: 'Publikens reaktion och medverkandes erfarenheter.' },
      ],
      note: 'Skriv ned vilka verk som används. Det är lättare att kontrollera rättigheter tidigt än efteråt.',
    },
    example: {
      title: 'Genomfört exempel: musikframträdande i skolan',
      steps: [
        { label: '1. Publiken', text: 'Elever och personal i en fullsatt aula.' },
        { label: '2. Rollerna', text: 'Ljud, ljus, scen och presentatör fördelas.' },
        { label: '3. Rättigheterna', text: 'Ett eget arrangemang används i stället för skyddad inspelning.' },
        { label: '4. Arbetsmiljön', text: 'Ljudnivån mäts och pauser läggs in vid repetition.' },
        { label: '5. Uppföljningen', text: 'Publiken svarar positivt men ljuset behöver justeras framtill.' },
      ],
    },
    misconceptions: [
      { myth: 'Konstnärlig frihet ger rätt att använda vilket material som helst.', correction: 'Upphovsrätt och samtycke gäller även i skolarbete.' },
      { myth: 'Publiken behöver inte beaktas, verket står för sig själv.', correction: 'Uttrycket uppfattas alltid genom mottagarens förutsättningar.' },
      { myth: 'Arbetsmiljö är oviktigt i kreativt arbete.', correction: 'Fysiska och psykiska risker finns även på scen.' },
      { myth: 'Kritik ska tas i slutet av arbetet.', correction: 'Återkoppling under arbetet ger bättre resultat.' },
    ],
    exam: [
      'Kunna beskriva hur mottagaren påverkar upplevelsen.',
      'Kunna förklara vad samverkan i en produktion kräver.',
      'Kunna redogöra för upphovsrätt i estetiska produktioner.',
      'Kunna förklara när samtycke krävs.',
      'Kunna ge exempel på arbetsmiljörisker i produktion.',
      'Kunna motivera hur produktionen anpassas efter publik och rättigheter.',
    ],
    inquiry: 'Planera en produktion inför publik och redovisa rättigheter och arbetsmiljö.',
    assessment:
      'Du visar att du kan området när du kan genomföra en produktion med hänsyn till publik, rättigheter och arbetsmiljö.',
  },
};

export const konstarternaOchSamhallet1 = {
  'konstarternas-historia': {
    title: 'Konstarternas historia',
    summary:
      'Kapitlet behandlar konstarternas historia, centrala epoker, betydelsefulla kulturskapare och samband med samhällsförändringar.',
    concepts: ['epok', 'stil', 'kulturströmning', 'verk', 'samhällsförändring'],
    intro: [
      'Konstarterna speglar och påverkar de samhällen de uppstår i.',
      'Kapitlet behandlar epoker, centrala verk och samband med samhällsförändringar.',
    ],
    parts: [
      {
        heading: '1. Epoker och stildrag',
        paragraphs: [
          'Epokbegrepp hjälper till att ordna konsthistorien, men gränserna är sällan skarpa.',
          'Stildrag kan kännas igen i form, teknik och motivval.',
          'Olika konstarter utvecklas inte alltid i takt med varandra.',
        ],
      },
      {
        heading: '2. Centrala verk',
        paragraphs: [
          'Vissa verk har fått betydelse genom att de förändrat tekniker, motiv eller synen på konstnärens roll.',
          'Verk ska förstås i sitt sammanhang: beställare, publik och tekniska möjligheter.',
          'Kanon är en urvalsfråga som förändras över tid.',
        ],
      },
      {
        heading: '3. Konst och samhälle',
        paragraphs: [
          'Krig, religion, handel och teknisk utveckling har påverkat konstens villkor.',
          'Konsten har använts både för att befästa och för att ifrågasätta makt.',
          'Nya medier har skapat nya former av konstnärligt uttryck.',
        ],
      },
      {
        heading: '4. Samtida uttryck',
        paragraphs: [
          'Samtida konst rör sig mellan genrer och använder digitala medel.',
          'Populärkultur och subkultur är en del av konstfältet.',
          'Globala utbyten gör att konsthistorien inte längre kan skrivas som en enda linje.',
        ],
      },
    ],
    model: {
      title: 'Modell: epokanalys',
      formula: 'tid + samhälle + teknik + stildrag',
      symbols: [
        { symbol: 'epok', meaning: 'tidsperiod med gemensamma kännetecken' },
        { symbol: 'stildrag', meaning: 'återkommande formmässiga kännetecken' },
        { symbol: 'kanon', meaning: 'urval av verk som anses centrala' },
      ],
      note: 'Ett verk bör inte bedömas enbart efter nutida värderingar. Sammanhanget förklarar mycket.',
    },
    process: {
      title: 'Analysera ett verk historiskt',
      steps: [
        { label: '1. Bestäm tiden', text: 'När skapades verket och av vem?' },
        { label: '2. Beskriv samhället', text: 'Vilka beställde och vilka såg konsten?' },
        { label: '3. Identifiera stildrag', text: 'Vilka formmässiga kännetecken finns?' },
        { label: '4. Jämför', text: 'Vad skiljer verket från samtida och tidigare verk?' },
        { label: '5. Bedöm betydelsen', text: 'Varför har verket blivit betydelsefullt?' },
      ],
      note: 'Jämför alltid med något. Ett verk säger mer i förhållande till det som kom före.',
    },
    example: {
      title: 'Genomfört exempel: ett porträtt från 1600-talet',
      steps: [
        { label: '1. Tiden', text: 'Porträttet är målat under 1600-talet för en adlig beställare.' },
        { label: '2. Samhället', text: 'Konst användes för att visa ställning och makt.' },
        { label: '3. Stildragen', text: 'Dramatisk ljussättning och rika material.' },
        { label: '4. Jämförelsen', text: 'Tidigare porträtt var mer statiska och mindre individbetonade.' },
        { label: '5. Betydelsen', text: 'Verket visar hur porträttet blev ett medel för identitet och status.' },
      ],
    },
    misconceptions: [
      { myth: 'Konsthistorien är en rak utveckling mot bättre konst.', correction: 'Konsten förändras i samspel med samhället, inte som en kvalitetsstege.' },
      { myth: 'Epokgränser är exakta årtal.', correction: 'Epoker är analytiska begrepp med flytande gränser.' },
      { myth: 'Kanon är objektivt given.', correction: 'Urvalet förändras och påverkas av makt och perspektiv.' },
      { myth: 'Konst kan förstås utan kunskap om sin tid.', correction: 'Beställare, teknik och publik påverkar utformningen.' },
    ],
    exam: [
      'Kunna redogöra för några centrala epoker och stildrag.',
      'Kunna nämna betydelsefulla verk och kulturskapare.',
      'Kunna beskriva samband mellan samhällsförändring och konst.',
      'Kunna förklara vad en kanon är.',
      'Kunna ge exempel på samtida kulturuttryck.',
      'Kunna motivera ett verks historiska betydelse.',
    ],
    inquiry: 'Välj ett verk och redogör för dess tid, sammanhang och stildrag.',
    assessment:
      'Du visar att du kan området när du kan sätta in konst och kultur i ett historiskt sammanhang.',
  },

  'kulturbegrepp-och-kreativa-miljoer': {
    title: 'Kulturbegrepp och kreativa miljöer',
    summary:
      'Kapitlet behandlar kulturbegreppets innebörder, skillnader mellan etablerad kultur, populärkultur och subkultur samt villkor för kreativt skapande.',
    concepts: ['kultur', 'populärkultur', 'subkultur', 'kreativ miljö', 'mecenat'],
    intro: [
      'Kultur kan betyda konstnärliga uttryck men också livsmönster och värderingar.',
      'Kapitlet behandlar begreppets olika innebörder och vad som främjar kreativitet.',
    ],
    parts: [
      {
        heading: '1. Kulturbegreppet',
        paragraphs: [
          'Ett humanistiskt kulturbegrepp avser konst, litteratur och bildning.',
          'Ett antropologiskt kulturbegrepp omfattar livsmönster, normer och traditioner.',
          'Begreppet används olika beroende på sammanhang, vilket påverkar vad som räknas som kultur.',
        ],
      },
      {
        heading: '2. Etablerat och populärt',
        paragraphs: [
          'Etablerad kultur har institutioner, kritik och offentligt stöd.',
          'Populärkultur når stora grupper och styrs av marknad och medier.',
          'Gränsen mellan finkultur och populärkultur har förskjutits historiskt.',
        ],
      },
      {
        heading: '3. Subkulturer',
        paragraphs: [
          'Subkulturer utvecklar egna stilar, symboler och gemenskaper.',
          'De kan uppstå som motreaktion mot majoritetens smak och normer.',
          'När en subkultur blir kommersiell förändras dess betydelse.',
        ],
      },
      {
        heading: '4. Kreativa miljöer',
        paragraphs: [
          'Mötesplatser, nätverk och kulturell mångfald främjar kreativt arbete.',
          'Mecenater och offentligt stöd har historiskt möjliggjort konstnärligt arbete.',
          'Villkoren skiljer sig mellan grupper, till exempel genom genus och ekonomi.',
        ],
      },
    ],
    model: {
      title: 'Modell: kreativ miljö',
      formula: 'mötesplats + resurser + mångfald + frihet',
      symbols: [
        { symbol: 'kulturbegrepp', meaning: 'olika innebörder av ordet kultur' },
        { symbol: 'mecenat', meaning: 'finansiär som stödjer konstnärligt arbete' },
        { symbol: 'subkultur', meaning: 'grupp med egna stilar och normer' },
      ],
      note: 'Kreativitet uppstår sällan isolerat. Miljö och nätverk påverkar vad som blir möjligt.',
    },
    process: {
      title: 'Analysera en kreativ miljö',
      steps: [
        { label: '1. Beskriv miljön', text: 'Vilka mötesplatser och aktörer finns?' },
        { label: '2. Kartlägg resurserna', text: 'Vem finansierar och vem får plats?' },
        { label: '3. Identifiera normerna', text: 'Vad anses vara god konst här?' },
        { label: '4. Jämför grupper', text: 'Vilka villkor har olika skapare?' },
        { label: '5. Bedöm effekten', text: 'Vilka uttryck blir möjliga och vilka uteblir?' },
      ],
      note: 'Fråga vem som inte finns i miljön. Frånvaron säger lika mycket som närvaron.',
    },
    example: {
      title: 'Genomfört exempel: lokal musikscen',
      steps: [
        { label: '1. Miljön', text: 'En klubb med regelbundna konserter och replokal.' },
        { label: '2. Resurserna', text: 'Kommunalt stöd och inträdesintäkter finansierar verksamheten.' },
        { label: '3. Normerna', text: 'Scenen domineras av ett fåtal genrer.' },
        { label: '4. Grupperna', text: 'Unga band utan nätverk får sällan speltid.' },
        { label: '5. Effekten', text: 'Fler genrer och öppen bokning införs för att bredda utbudet.' },
      ],
    },
    misconceptions: [
      { myth: 'Kultur betyder bara konst och musik.', correction: 'Kulturbegreppet omfattar även livsmönster och normer.' },
      { myth: 'Populärkultur är sämre kultur.', correction: 'Värderingen är historiskt föränderlig och inte en given sanning.' },
      { myth: 'Kreativitet är en medfödd egenskap.', correction: 'Miljö, resurser och nätverk påverkar kraftigt.' },
      { myth: 'Subkulturer förblir alltid alternativa.', correction: 'De kan tas upp av marknaden och därmed förändras.' },
    ],
    exam: [
      'Kunna redogöra för två innebörder av kulturbegreppet.',
      'Kunna skilja på etablerad kultur och populärkultur.',
      'Kunna beskriva vad en subkultur kännetecknas av.',
      'Kunna ge exempel på faktorer som främjar kreativitet.',
      'Kunna förklara vad en mecenat är.',
      'Kunna motivera varför villkoren skiljer sig mellan grupper.',
    ],
    inquiry: 'Analysera en kreativ miljö i din närhet och beskriv dess villkor.',
    assessment:
      'Du visar att du kan området när du kan diskutera kulturbegreppet och kreativa miljöers villkor.',
  },

  'analys-och-tolkning-av-konst': {
    title: 'Analys och tolkning av konst',
    summary:
      'Kapitlet behandlar hur konst och kulturuttryck analyseras och tolkas samt konstens koppling till yttrandefrihet.',
    concepts: ['analys', 'tolkning', 'yttrandefrihet', 'kontext', 'perspektiv'],
    intro: [
      'Att analysera konst är att beskriva vad man ser och sedan argumentera för vad det kan betyda.',
      'Kapitlet behandlar analys, tolkning och konstens roll i det offentliga samtalet.',
    ],
    parts: [
      {
        heading: '1. Beskrivning',
        paragraphs: [
          'Analysen börjar med en saklig beskrivning av form, material och motiv.',
          'Beskrivningen ska gå att kontrollera av någon annan som ser verket.',
          'Utan beskrivning blir tolkningen en gissning.',
        ],
      },
      {
        heading: '2. Tolkning',
        paragraphs: [
          'Tolkningen bygger på iakttagelser i verket och kunskap om sammanhanget.',
          'Flera tolkningar kan vara rimliga, men de måste stödjas av verket.',
          'Konstnärens avsikt är en möjlig tolkning, inte en facit.',
        ],
      },
      {
        heading: '3. Kontext och perspektiv',
        paragraphs: [
          'Tid, plats och mottagare påverkar hur verket förstås.',
          'Genusteoretiska, postkoloniala och klassperspektiv lyfter olika aspekter.',
          'Valet av perspektiv ska redovisas eftersom det styr vad som syns.',
        ],
      },
      {
        heading: '4. Yttrandefrihet',
        paragraphs: [
          'Konst har använts för att kritisera makt och öppna samtal.',
          'Yttrandefriheten har gränser, till exempel mot hets mot folkgrupp och förtal.',
          'Debatt om konstens gränser handlar ofta om vem som får tolka och bestämma.',
        ],
      },
    ],
    model: {
      title: 'Modell: konstanalys',
      formula: 'beskrivning + tolkning + kontext + argument',
      symbols: [
        { symbol: 'tolkning', meaning: 'förslag till betydelse grundat i verket' },
        { symbol: 'kontext', meaning: 'sammanhang som verket tillkommit i' },
        { symbol: 'perspektiv', meaning: 'utgångspunkt som styr analysen' },
      ],
      note: 'En tolkning ska kunna motiveras med iakttagelser i verket. Annars är den en association.',
    },
    process: {
      title: 'Genomför en konstanalys',
      steps: [
        { label: '1. Beskriv', text: 'Form, material, färg och motiv utan värdering.' },
        { label: '2. Sätt i sammanhang', text: 'Tid, plats, beställare och teknik.' },
        { label: '3. Föreslå tolkning', text: 'Vad kan verket betyda och varför?' },
        { label: '4. Pröva alternativ', text: 'Finns andra rimliga tolkningar?' },
        { label: '5. Argumentera', text: 'Visa vilka iakttagelser som stöder slutsatsen.' },
      ],
      note: 'Skilj på vad du ser och vad du tror. Analysen blir starkare om gränsen är tydlig.',
    },
    example: {
      title: 'Genomfört exempel: analys av ett foto',
      steps: [
        { label: '1. Beskrivningen', text: 'Ett svartvitt foto av en tom gata i motljus.' },
        { label: '2. Sammanhanget', text: 'Bilden är tagen under en period av avfolkning på landsbygden.' },
        { label: '3. Tolkningen', text: 'Tomheten kan läsas som förlust av gemenskap.' },
        { label: '4. Alternativet', text: 'Bilden kan också uttrycka lugn och stillhet.' },
        { label: '5. Argumentet', text: 'Motljus och frånvaro av människor stöder den första tolkningen.' },
      ],
    },
    misconceptions: [
      { myth: 'Det finns en enda korrekt tolkning av ett verk.', correction: 'Flera tolkningar kan vara rimliga om de stöds av verket.' },
      { myth: 'Konstnärens avsikt avgör betydelsen.', correction: 'Avsikten är en möjlig tolkning, inte ett facit.' },
      { myth: 'Analys handlar om att tycka.', correction: 'Analys bygger på iakttagelser och argument.' },
      { myth: 'Yttrandefriheten är obegränsad i konst.', correction: 'Även konst omfattas av lagens gränser.' },
    ],
    exam: [
      'Kunna genomföra en saklig beskrivning av ett verk.',
      'Kunna föreslå och motivera en tolkning.',
      'Kunna förklara varför kontexten är viktig.',
      'Kunna redogöra för vad ett perspektiv innebär i analysen.',
      'Kunna beskriva konstens koppling till yttrandefrihet.',
      'Kunna motivera en tolkning med iakttagelser i verket.',
    ],
    inquiry: 'Analysera ett konstverk och argumentera för en tolkning med stöd i verket.',
    assessment:
      'Du visar att du kan området när du kan analysera och tolka konst med sakliga argument.',
  },
};
