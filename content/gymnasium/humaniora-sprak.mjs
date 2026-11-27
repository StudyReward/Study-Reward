// Humanistiska programmet – Människans språk 1, Latin – språk och kultur 1 samt Litteratur 1 (Gy25).

export const manniskansSprak1 = {
  'sprakets-byggstenar': {
    title: 'Språkets byggstenar',
    summary:
      'Kapitlet behandlar språkets uppbyggnad på ljud-, ord- och satsnivå samt språks släktskap och språkfamiljer.',
    concepts: ['fonem', 'morfem', 'syntax', 'språkfamilj', 'semantik'],
    intro: [
      'Alla språk bygger på ett begränsat antal ljud och mönster som kombineras till obegränsat många yttranden.',
      'Kapitlet behandlar språkets nivåer och hur språk är släkt med varandra.',
    ],
    parts: [
      {
        heading: '1. Ljudnivå',
        paragraphs: [
          'Fonem är de minsta betydelseskiljande ljudenheter, som skillnaden mellan p och b i par och bar.',
          'Språk använder olika ljudsystem och olika antal vokaler.',
          'Transkription med fonetiska tecken gör det möjligt att beskriva uttal exakt.',
        ],
      },
      {
        heading: '2. Ord- och satsnivå',
        paragraphs: [
          'Morfem är de minsta betydelsebärande delarna, som hus och -et i huset.',
          'Ordbildning sker genom sammansättning och avledning med prefix och suffix.',
          'Syntax beskriver hur ord fogas samman till satser och vilken ordföljd språket tillåter.',
        ],
      },
      {
        heading: '3. Betydelse',
        paragraphs: [
          'Semantik handlar om ordens betydelse och hur betydelser förändras över tid.',
          'Synonymi, homonymi och metaforer visar att betydelse inte är enkel.',
          'Språkliga uttryck kan betyda mer än det som sägs bokstavligt.',
        ],
      },
      {
        heading: '4. Språksläktskap',
        paragraphs: [
          'Språk delas in i familjer utifrån gemensamt ursprung, som den indoeuropeiska.',
          'Släktskap syns i ljudmönster och grundläggande ordförråd.',
          'Svenska hör till de nordgermanska språken inom den indoeuropeiska familjen.',
        ],
      },
    ],
    model: {
      title: 'Modell: språkets nivåer',
      formula: 'ljud → morfem → ord → sats → text',
      symbols: [
        { symbol: 'fonem', meaning: 'minsta betydelseskiljande ljudenhet' },
        { symbol: 'morfem', meaning: 'minsta betydelsebärande enhet' },
        { symbol: 'syntax', meaning: 'regler för hur satser byggs' },
      ],
      note: 'Samma ljud kan vara fonem i ett språk och bara en variant i ett annat.',
    },
    process: {
      title: 'Analysera ett språkligt exempel',
      steps: [
        { label: '1. Dela i ljud', text: 'Vilka fonem ingår i ordet?' },
        { label: '2. Dela i morfem', text: 'Vilka betydelsebärande delar finns?' },
        { label: '3. Bestäm ordklasser', text: 'Vilken funktion har orden i satsen?' },
        { label: '4. Analysera ordföljden', text: 'Vilken satsstruktur används?' },
        { label: '5. Jämför med ett annat språk', text: 'Vad skiljer och vad liknar?' },
      ],
      note: 'Utgå från ett autentiskt exempel. Abstrakta regler blir tydligare i verklig språkdata.',
    },
    example: {
      title: 'Genomfört exempel: ordet "böckerna"',
      steps: [
        { label: '1. Ljuden', text: 'Ordet består av åtta fonem.' },
        { label: '2. Morfemen', text: 'bok + -er (plural) + -na (bestämd form).' },
        { label: '3. Ordklassen', text: 'Substantiv i bestämd form plural.' },
        { label: '4. Ordföljden', text: 'I satsen fungerar ordet som objekt.' },
        { label: '5. Jämförelsen', text: 'Engelskan markerar bestämdhet med artikeln the i stället för ändelse.' },
      ],
    },
    misconceptions: [
      { myth: 'Skriftspråket är det egentliga språket.', correction: 'Talet är primärt och skriften en representation av det.' },
      { myth: 'Vissa språk har inga grammatiska regler.', correction: 'Alla språk har systematik, även om den skiljer sig.' },
      { myth: 'Språkfamiljer bygger på geografisk närhet.', correction: 'De bygger på gemensamt ursprung, inte på avstånd.' },
      { myth: 'Ett ord har alltid en fast betydelse.', correction: 'Betydelser förändras och beror på sammanhang.' },
    ],
    exam: [
      'Kunna förklara vad ett fonem är.',
      'Kunna dela upp ett ord i morfem.',
      'Kunna beskriva hur ordföljd fungerar i svenska.',
      'Kunna ge exempel på hur betydelse förändras.',
      'Kunna placera svenska i en språkfamilj.',
      'Kunna motivera en språklig analys med exempel.',
    ],
    inquiry: 'Analysera ett ord eller en sats på ljud-, ord- och satsnivå.',
    assessment:
      'Du visar att du kan området när du kan beskriva språkets uppbyggnad med relevanta begrepp.',
  },

  'sprakinlarning-och-flersprakighet': {
    title: 'Språkinlärning och flerspråkighet',
    summary:
      'Kapitlet behandlar vad det innebär att kunna ett språk, hur första- och andraspråk lärs in och hur flerspråkighet fungerar.',
    concepts: ['förstaspråk', 'andraspråk', 'flerspråkighet', 'interimspråk', 'minoritetsspråk'],
    intro: [
      'Språkinlärning sker i samspel mellan omgivning, ålder och användning.',
      'Kapitlet behandlar inlärning och vad flerspråkighet innebär för individ och samhälle.',
    ],
    parts: [
      {
        heading: '1. Att kunna ett språk',
        paragraphs: [
          'Språkförmåga omfattar fonologi, ordförråd, grammatik och pragmatik.',
          'Att kunna ett språk handlar också om att kunna använda det i olika situationer.',
          'Passiv förståelse kan vara god samtidigt som produktionen är begränsad.',
        ],
      },
      {
        heading: '2. Första- och andraspråk',
        paragraphs: [
          'Förstaspråket lärs in tidigt i samspel med närstående.',
          'Andraspråk lärs in efter att ett annat språk etablerats, ofta i en miljö där språket används.',
          'Främmande språk lärs in i undervisning utan daglig kontakt med språket.',
        ],
      },
      {
        heading: '3. Inlärningsprocesser',
        paragraphs: [
          'Inlärare bygger egna mellansteg, så kallade interimspråk, som gradvis närmar sig målspråket.',
          'Överföring från förstaspråket kan både hjälpa och störa.',
          'Motivation, exponering och tillfälle att använda språket påverkar resultatet.',
        ],
      },
      {
        heading: '4. Flerspråkighet',
        paragraphs: [
          'Flerspråkighet är vanligt i världen och kan vara en resurs i lärande och identitet.',
          'Sverige har nationella minoritetsspråk med särskilt skydd.',
          'Attityder i omgivningen påverkar vilka språk som används och förs vidare.',
        ],
      },
    ],
    model: {
      title: 'Modell: språkinlärning',
      formula: 'exponering + användning + motivation + återkoppling',
      symbols: [
        { symbol: 'interimspråk', meaning: 'inlärarens tillfälliga språksystem under inlärning' },
        { symbol: 'pragmatik', meaning: 'hur språk används i sociala sammanhang' },
        { symbol: 'minoritetsspråk', meaning: 'språk med skyddad ställning i ett land' },
      ],
      note: 'Språk lärs genom användning. Att bara läsa regler ger sällan flyt.',
    },
    process: {
      title: 'Analysera en språkinlärningssituation',
      steps: [
        { label: '1. Bestäm typen', text: 'Första-, andra- eller främmande språk?' },
        { label: '2. Kartlägg exponeringen', text: 'Hur mycket och i vilka situationer används språket?' },
        { label: '3. Identifiera mönster', text: 'Vilka fel är typiska och varför?' },
        { label: '4. Bedöm stödet', text: 'Finns återkoppling och samtalspartner?' },
        { label: '5. Föreslå åtgärd', text: 'Vad skulle påskynda utvecklingen?' },
      ],
      note: 'Analysera fel som steg i utvecklingen, inte som brist på begåvning.',
    },
    example: {
      title: 'Genomfört exempel: nyanländ elevs svenska',
      steps: [
        { label: '1. Typen', text: 'Svenska är ett andraspråk som lärs in i skolmiljö.' },
        { label: '2. Exponeringen', text: 'Eleven hör svenska i skolan men talar förstaspråk hemma.' },
        { label: '3. Mönstren', text: 'Ordföljd och bestämdhet är typiska svårigheter.' },
        { label: '4. Stödet', text: 'Språklig återkoppling sker främst i svenskundervisningen.' },
        { label: '5. Åtgärden', text: 'Fler samtal i mindre grupp ger mer användning och snabbare utveckling.' },
      ],
    },
    misconceptions: [
      { myth: 'Flerspråkighet försenar språkutvecklingen.', correction: 'Forskning visar att flerspråkighet inte hindrar normal utveckling.' },
      { myth: 'Barn lär sig språk enbart genom att höra det.', correction: 'Samspel och egen produktion är avgörande.' },
      { myth: 'Brytning är ett tecken på låg språkförmåga.', correction: 'Uttal och språkförmåga är delvis skilda saker.' },
      { myth: 'Språkliga fel ska alltid rättas direkt.', correction: 'Rättelser kan hämma användning. Upprepning som modell fungerar ofta bättre.' },
    ],
    exam: [
      'Kunna förklara vad det innebär att kunna ett språk.',
      'Kunna skilja på första-, andra- och främmande språk.',
      'Kunna förklara vad ett interimspråk är.',
      'Kunna ge exempel på överföring mellan språk.',
      'Kunna redogöra för villkoren för flerspråkighet i Sverige.',
      'Kunna motivera hur inlärning kan stödjas.',
    ],
    inquiry: 'Intervjua en flerspråkig person om språkbruk och redovisa iakttagelserna.',
    assessment:
      'Du visar att du kan området när du kan beskriva språkinlärning och flerspråkighet med korrekta begrepp.',
  },

  'sprak-i-samhallet-och-kultur': {
    title: 'Språk i samhället och kultur',
    summary:
      'Kapitlet behandlar språkets roll för identitet, makt och kultur, interkulturell kommunikation samt hur språk förändras över tid.',
    concepts: ['sociolingvistik', 'språklig variation', 'interkulturell kommunikation', 'språkpolitik', 'språklig evolution'],
    intro: [
      'Språk är inte bara kommunikation utan också identitet, makt och tillhörighet.',
      'Kapitlet behandlar språkets samhälleliga och kulturella dimensioner.',
    ],
    parts: [
      {
        heading: '1. Variation',
        paragraphs: [
          'Språk varierar efter region, ålder, kön och situation.',
          'Dialekter, sociolekter och register visar hur språk markerar tillhörighet.',
          'Normer avgör vad som uppfattas som korrekt i olika sammanhang.',
        ],
      },
      {
        heading: '2. Språk och makt',
        paragraphs: [
          'Språkliga val kan bevara eller utmana maktförhållanden.',
          'Hur grupper benämns påverkar hur de uppfattas.',
          'Tillgång till ett språk kan avgöra möjligheter i utbildning och arbetsliv.',
        ],
      },
      {
        heading: '3. Interkulturell kommunikation',
        paragraphs: [
          'Kulturella referensramar styr vad som sägs, hur det sägs och vad som lämnas osagt.',
          'Hövlighet, artighet och samtalsmönster skiljer sig mellan kulturer.',
          'Missförstånd uppstår ofta av skillnader i förväntningar snarare än i ordförråd.',
        ],
      },
      {
        heading: '4. Språkets förändring',
        paragraphs: [
          'Språk uppstår, förändras och kan sluta användas.',
          'Kontakt mellan språk leder till lånord och nya varieteter.',
          'Digital kommunikation har skapat nya genrer och förkortningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: språk och samhälle',
      formula: 'användare + situation + norm + makt',
      symbols: [
        { symbol: 'sociolekt', meaning: 'språkvarietet kopplad till en social grupp' },
        { symbol: 'register', meaning: 'anpassning av språket efter situation' },
        { symbol: 'lånord', meaning: 'ord som tagits in från ett annat språk' },
      ],
      note: 'Språkliga normer är sociala. Vad som kallas fel beror ofta på vem som har tolkningsföreträde.',
    },
    process: {
      title: 'Analysera språkanvändning i ett sammanhang',
      steps: [
        { label: '1. Beskriv situationen', text: 'Vem talar, med vem och var?' },
        { label: '2. Identifiera registret', text: 'Formellt, informellt eller fackspråkligt?' },
        { label: '3. Sök variation', text: 'Vilka dialektala eller sociala drag finns?' },
        { label: '4. Bedöm normerna', text: 'Vad uppfattas som lämpligt och av vem?' },
        { label: '5. Diskutera konsekvenserna', text: 'Vilka fördelar eller hinder skapar språkbruket?' },
      ],
      note: 'Lyssna efter vad som inte sägs. Tystnad och undvikanden är också språkliga val.',
    },
    example: {
      title: 'Genomfört exempel: språk på en arbetsplats',
      steps: [
        { label: '1. Situationen', text: 'Ett möte med blandade yrkesgrupper.' },
        { label: '2. Registret', text: 'Fackspråk dominerar och utesluter nyanställda.' },
        { label: '3. Variationen', text: 'Yngre medarbetare använder engelska uttryck.' },
        { label: '4. Normerna', text: 'Den som talar först och mest får tolkningsföreträde.' },
        { label: '5. Konsekvenserna', text: 'Mötet inför enklare språk och rundor där alla får ordet.' },
      ],
    },
    misconceptions: [
      { myth: 'Det finns ett objektivt korrekt språk.', correction: 'Normer är socialt skapade och förändras.' },
      { myth: 'Dialekt är sämre svenska.', correction: 'Dialekter är fullständiga språkliga system.' },
      { myth: 'Interkulturella missförstånd beror på dåliga kunskaper i språket.', correction: 'De handlar ofta om skilda förväntningar på samtalet.' },
      { myth: 'Språkförändring är ett tecken på förfall.', correction: 'Alla levande språk förändras.' },
    ],
    exam: [
      'Kunna ge exempel på språklig variation.',
      'Kunna förklara vad ett register är.',
      'Kunna beskriva hur språk kan uttrycka makt.',
      'Kunna ge exempel på interkulturella kommunikationsskillnader.',
      'Kunna förklara hur lånord uppstår.',
      'Kunna motivera varför språkliga normer är sociala.',
    ],
    inquiry: 'Observera språkbruket i en grupp och analysera variation och normer.',
    assessment:
      'Du visar att du kan området när du kan analysera språkets roll i samhälle och kultur.',
  },
};

export const latin1 = {
  'latinets-struktur': {
    title: 'Latinets struktur',
    summary:
      'Kapitlet behandlar latinets böjningssystem, kasus, satsdelar och ordföljd samt hur språket skiljer sig från svenskan.',
    concepts: ['kasus', 'deklination', 'konjugation', 'satsdel', 'ordföljd'],
    intro: [
      'Latin har ett böjningssystem där ordens ändelser visar funktion i satsen.',
      'Kapitlet behandlar grunderna i latinets formlära och satsbyggnad.',
    ],
    parts: [
      {
        heading: '1. Kasus',
        paragraphs: [
          'Latin har sex kasus: nominativ, genitiv, dativ, ackusativ, ablativ och vokativ.',
          'Kasus visar vilken funktion ett ord har i satsen.',
          'Svenskan har i stort sett bara kvar genitiv som tydlig kasusmarkering.',
        ],
      },
      {
        heading: '2. Deklinationer och konjugationer',
        paragraphs: [
          'Substantiv böjs i fem deklinationer beroende på stam och ändelse.',
          'Verb böjs i konjugationer och anger person, numerus, tempus och modus.',
          'Oregelbundna verb som esse (vara) måste läras separat.',
        ],
      },
      {
        heading: '3. Satsdelar',
        paragraphs: [
          'Subjektet står i nominativ och objektet oftast i ackusativ.',
          'Genitiv anger ägande eller tillhörighet.',
          'Ablativ används för medel, sätt och plats och kräver preposition eller egen betydelse.',
        ],
      },
      {
        heading: '4. Ordföljd',
        paragraphs: [
          'Latinets ordföljd är friare än svenskans eftersom ändelserna visar funktionen.',
          'Verb står ofta sist i bisatser och i huvudsatser ofta sist eller näst sist.',
          'Ordföljden används för betoning och stilistisk effekt.',
        ],
      },
    ],
    model: {
      title: 'Modell: kasus och funktion',
      formula: 'ändelse → funktion → betydelse',
      symbols: [
        { symbol: 'nominativ', meaning: 'kasus för subjekt' },
        { symbol: 'ackusativ', meaning: 'kasus för objekt' },
        { symbol: 'ablativ', meaning: 'kasus för medel, sätt och plats' },
      ],
      note: 'Läs ändelsen först. I latin avgör formen funktionen, inte placeringen i satsen.',
    },
    process: {
      title: 'Översätt en latinsk sats',
      steps: [
        { label: '1. Identifiera verben', text: 'Vilket verb är predikat och i vilken form?' },
        { label: '2. Bestäm kasus', text: 'Vilken funktion har varje nominal?' },
        { label: '3. Hitta subjektet', text: 'Vilket ord står i nominativ?' },
        { label: '4. Bygg satsen', text: 'Sätt samman orden efter funktion.' },
        { label: '5. Kontrollera', text: 'Stämmer betydelsen med alla ändelser?' },
      ],
      note: 'Översätt inte ord för ord. Bygg satsen efter funktion, inte efter ordning.',
    },
    example: {
      title: 'Genomfört exempel: en kort sats',
      steps: [
        { label: '1. Verbet', text: 'amat är tredje person singular presens av amare.' },
        { label: '2. Kasus', text: 'Puella står i nominativ, rosam i ackusativ.' },
        { label: '3. Subjektet', text: 'Puella är subjekt.' },
        { label: '4. Satsen', text: 'Flickan älskar rosen.' },
        { label: '5. Kontrollen', text: 'Ändelserna stöder tolkningen av subjekt och objekt.' },
      ],
    },
    misconceptions: [
      { myth: 'Latin kan översättas ord för ord.', correction: 'Kasus och satsstruktur kräver att satsen byggs om.' },
      { myth: 'Ordföljden är helt utan betydelse.', correction: 'Den är friare men används för betoning och stil.' },
      { myth: 'Alla substantiv böjs likadant.', correction: 'Det finns fem deklinationer med olika ändelser.' },
      { myth: 'Ablativ är alltid en prepositionalkonstruktion.', correction: 'Ablativ kan också användas utan preposition med egen betydelse.' },
    ],
    exam: [
      'Kunna räkna upp latinets kasus och deras funktion.',
      'Kunna identifiera deklinationstillhörighet hos ett substantiv.',
      'Kunna beskriva hur verb böjs i person och tempus.',
      'Kunna hitta subjekt och objekt i en latinsk sats.',
      'Kunna förklara varför ordföljden är friare än i svenskan.',
      'Kunna motivera en översättning utifrån ändelser.',
    ],
    inquiry: 'Översätt en kort latinsk text och redogör för kasus och satsdelar.',
    assessment:
      'Du visar att du kan området när du kan analysera och översätta enkla latinska satser.',
  },

  'ordbildning-och-etymologi': {
    title: 'Ordbildning och etymologi',
    summary:
      'Kapitlet behandlar latinska ordrötter, prefix och suffix samt hur latinet påverkat svenskt och europeiskt ordförråd.',
    concepts: ['etymologi', 'ordrot', 'prefix', 'suffix', 'lånord'],
    intro: [
      'En stor del av svenskans fackspråk och bildade ordförråd kommer från latinet.',
      'Kapitlet behandlar ordbildning och hur ordens ursprung kan spåras.',
    ],
    parts: [
      {
        heading: '1. Ordrötter',
        paragraphs: [
          'Många latinska rötter återkommer i svenska ord, som port- i porter och transport.',
          'Roten bär kärnbetydelsen medan prefix och suffix ändrar innebörd.',
          'Att känna igen rötter gör det lättare att förstå nya ord.',
        ],
      },
      {
        heading: '2. Prefix',
        paragraphs: [
          'Prefix som in-, trans-, re- och sub- ändrar riktning eller betydelse.',
          'Samma prefix kan ha olika betydelse beroende på rot.',
          'Prefix kan vara produktiva och användas i nya ord.',
        ],
      },
      {
        heading: '3. Suffix',
        paragraphs: [
          'Suffix bildar nya ordklasser, som -tion för substantiv och -era för verb.',
          'Suffix kan också ange person eller egenskap.',
          'Latinska suffix lever vidare i internationella facktermer.',
        ],
      },
      {
        heading: '4. Etymologi',
        paragraphs: [
          'Etymologi undersöker ordens ursprung och betydelseutveckling.',
          'Lån sker ofta via andra språk, som franska och tyska, innan orden når svenskan.',
          'Falska vänner är ord som liknar varandra men betyder olika saker.',
        ],
      },
    ],
    model: {
      title: 'Modell: latinskt ord',
      formula: 'prefix + rot + suffix',
      symbols: [
        { symbol: 'rot', meaning: 'den del som bär kärnbetydelsen' },
        { symbol: 'prefix', meaning: 'förled som ändrar betydelsen' },
        { symbol: 'falsk vän', meaning: 'ord som liknar ett annat men betyder något annat' },
      ],
      note: 'Bryt ned ordet i delar. Då blir betydelsen ofta begriplig även i ett nytt ämne.',
    },
    process: {
      title: 'Analysera ett latinskt lånord',
      steps: [
        { label: '1. Dela ordet', text: 'Finns prefix, rot och suffix?' },
        { label: '2. Bestäm roten', text: 'Vilken kärnbetydelse bär den?' },
        { label: '3. Tolka förledet', text: 'Vilken betydelse tillför prefixet?' },
        { label: '4. Kontrollera i ordbok', text: 'Stämmer analysen med etymologin?' },
        { label: '5. Jämför med andra ord', text: 'Vilka ord delar samma rot?' },
      ],
      note: 'Kontrollera alltid i ordbok. Lika ljud kan komma från olika rötter.',
    },
    example: {
      title: 'Genomfört exempel: ordet "transport"',
      steps: [
        { label: '1. Uppdelningen', text: 'trans- + port- + -t.' },
        { label: '2. Roten', text: 'portare betyder bära.' },
        { label: '3. Förledet', text: 'trans- betyder över eller genom.' },
        { label: '4. Ordboken', text: 'Transport betyder överföring eller befordran.' },
        { label: '5. Jämförelsen', text: 'Samma rot finns i portabel och rapport.' },
      ],
    },
    misconceptions: [
      { myth: 'Latinska ord betyder samma sak som sina svenska arvtagare.', correction: 'Betydelser förskjuts över tid.' },
      { myth: 'Alla svenska ord kommer från latinet.', correction: 'Svenska har germanskt ursprung med lån från många språk.' },
      { myth: 'Etymologi förklarar hur ett ord bör användas.', correction: 'Den visar ursprung, inte nuvarande norm.' },
      { myth: 'Prefix betyder alltid samma sak.', correction: 'Betydelsen varierar med rot och sammanhang.' },
    ],
    exam: [
      'Kunna identifiera latinska rötter i svenska ord.',
      'Kunna förklara vad ett prefix gör med betydelsen.',
      'Kunna ge exempel på latinska suffix.',
      'Kunna beskriva vad etymologi undersöker.',
      'Kunna förklara vad en falsk vän är.',
      'Kunna motivera en ordanalys med stöd i ordbok.',
    ],
    inquiry: 'Välj tio svenska ord med latinskt ursprung och redogör för deras uppbyggnad.',
    assessment:
      'Du visar att du kan området när du kan analysera ords uppbyggnad och ursprung.',
  },

  'romersk-kultur-och-texter': {
    title: 'Romersk kultur och texter',
    summary:
      'Kapitlet behandlar romersk kultur, samhälle och litteratur samt hur antiken påverkat senare europeisk kultur.',
    concepts: ['antiken', 'retorik', 'reception', 'kulturarv', 'källtext'],
    intro: [
      'Romersk kultur har påverkat rätt, politik, arkitektur och litteratur i Europa.',
      'Kapitlet behandlar kulturen och läsning av enkla latinska texter.',
    ],
    parts: [
      {
        heading: '1. Samhälle och politik',
        paragraphs: [
          'Rom gick från kungadöme till republik och kejsardöme.',
          'Medborgarskap, rätt och förvaltning är delar av det romerska arvet.',
          'Sociala skillnader mellan fria, frigivna och slavar präglade samhället.',
        ],
      },
      {
        heading: '2. Vardagsliv och kultur',
        paragraphs: [
          'Bad, spel, mat och offentliga byggnader präglade vardagen.',
          'Arkitektur och ingenjörskonst, som akvedukter och vägar, visar teknisk skicklighet.',
          'Romersk religion förändrades när kristendomen växte fram.',
        ],
      },
      {
        heading: '3. Litteratur och retorik',
        paragraphs: [
          'Romersk litteratur byggde vidare på grekiska förebilder.',
          'Retorik var central för politik och rättsväsende.',
          'Brev, tal och historiska verk är viktiga källor till perioden.',
        ],
      },
      {
        heading: '4. Reception',
        paragraphs: [
          'Antiken har använts som förebild för konst, arkitektur och politik genom historien.',
          'Latinet levde vidare som lärdomsspråk långt efter Rom.',
          'Tolkningen av antiken förändras med varje epok.',
        ],
      },
    ],
    model: {
      title: 'Modell: källan och kulturen',
      formula: 'källa + sammanhang + syfte + reception',
      symbols: [
        { symbol: 'källtext', meaning: 'text som är en direkt källa till perioden' },
        { symbol: 'retorik', meaning: 'konsten att tala och argumentera övertygande' },
        { symbol: 'reception', meaning: 'hur senare tider använt och tolkat antiken' },
      ],
      note: 'En källa är skriven av någon med ett syfte. Fråga vem som talar och för vem.',
    },
    process: {
      title: 'Läs en romersk källtext',
      steps: [
        { label: '1. Bestäm genren', text: 'Brev, tal, dikt eller historia?' },
        { label: '2. Identifiera avsändaren', text: 'Vem skriver och till vem?' },
        { label: '3. Sammanfatta innehållet', text: 'Vad sägs och vad utelämnas?' },
        { label: '4. Sätt i sammanhang', text: 'Vilken tid och vilka intressen?' },
        { label: '5. Bedöm värdet', text: 'Vad kan texten säga om kulturen?' },
      ],
      note: 'Läs texten två gånger: först för innehållet, sedan för vad den vill åstadkomma.',
    },
    example: {
      title: 'Genomfört exempel: ett brev från Plinius',
      steps: [
        { label: '1. Genren', text: 'Ett brev avsett för publicering.' },
        { label: '2. Avsändaren', text: 'Plinius skriver till en vän om vardagliga händelser.' },
        { label: '3. Innehållet', text: 'Han beskriver landlivet och sina vanor.' },
        { label: '4. Sammanhanget', text: 'Brevets stil är medvetet formad för läsare.' },
        { label: '5. Värdet', text: 'Texten ger inblick i elitens ideal och självbild.' },
      ],
    },
    misconceptions: [
      { myth: 'Antiken är en enda enhetlig period.', correction: 'Perioden omfattar över tusen år med stora förändringar.' },
      { myth: 'Källor ger en neutral bild av det förflutna.', correction: 'De är skrivna av någon med syfte och begränsningar.' },
      { myth: 'Romersk kultur var helt självständig.', correction: 'Den byggde i hög grad på grekiska förebilder och kontakter.' },
      { myth: 'Antiken saknar betydelse i dag.', correction: 'Rätt, politik och arkitektur bygger delvis på romerska modeller.' },
    ],
    exam: [
      'Kunna redogöra för huvuddragen i Roms politiska utveckling.',
      'Kunna ge exempel på romersk arkitektur och teknik.',
      'Kunna förklara retorikens roll i Rom.',
      'Kunna beskriva vad reception innebär.',
      'Kunna läsa och sammanfatta en enkel latinsk text.',
      'Kunna motivera en källas värde som historisk källa.',
    ],
    inquiry: 'Läs en kort latinsk text och redogör för innehåll, syfte och sammanhang.',
    assessment:
      'Du visar att du kan området när du kan läsa enkla latinska texter och sätta dem i kulturellt sammanhang.',
  },
};

export const litteratur1 = {
  'litterar-analys': {
    title: 'Litterär analys',
    summary:
      'Kapitlet behandlar hur litterära texter analyseras med begrepp för berättarteknik, motiv, tema och stil.',
    concepts: ['berättarperspektiv', 'motiv', 'tema', 'stil', 'intertextualitet'],
    intro: [
      'Litterär analys undersöker hur en text är byggd och vad den gör med läsaren.',
      'Kapitlet behandlar begrepp och arbetssätt för analys av skönlitteratur.',
    ],
    parts: [
      {
        heading: '1. Berättarteknik',
        paragraphs: [
          'Berättarperspektivet avgör vem som ser och vet vad.',
          'Jag-berättaren ger närhet men begränsad överblick, allvetande berättare ger överblick men mindre närhet.',
          'Tidshandling, tillbakablickar och tempo styr läsningen.',
        ],
      },
      {
        heading: '2. Motiv och tema',
        paragraphs: [
          'Motiv är återkommande företeelser i texten, som resor eller mat.',
          'Tema är den fråga texten undersöker, till exempel skuld eller utanförskap.',
          'Temat blir synligt genom mönster, inte genom ett enda ställe i texten.',
        ],
      },
      {
        heading: '3. Språk och stil',
        paragraphs: [
          'Ordförråd, meningsbyggnad och bildspråk skapar stil.',
          'Metaforer och symboler öppnar för tolkning utöver det bokstavliga.',
          'Ironi uppstår när det sagda skiljer sig från det menade.',
        ],
      },
      {
        heading: '4. Intertextualitet',
        paragraphs: [
          'Texter refererar ofta till andra texter, genrer eller myter.',
          'Parodi och pastisch bygger på igenkänning av en förlaga.',
          'Att känna igen referenser fördjupar läsningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysen',
      formula: 'berättarteknik + motiv + tema + stil',
      symbols: [
        { symbol: 'motiv', meaning: 'återkommande företeelse i en text' },
        { symbol: 'tema', meaning: 'fråga som texten undersöker' },
        { symbol: 'intertextualitet', meaning: 'referenser till andra texter' },
      ],
      note: 'Temat ska motiveras med mönster i texten, inte med en känsla hos läsaren.',
    },
    process: {
      title: 'Genomför en litterär analys',
      steps: [
        { label: '1. Läs hela texten', text: 'Först för upplevelsen och helheten.' },
        { label: '2. Kartlägg berättandet', text: 'Vem berättar och i vilken ordning?' },
        { label: '3. Markera mönster', text: 'Vad återkommer i motiv och bilder?' },
        { label: '4. Formulera tema', text: 'Vilken fråga undersöker texten?' },
        { label: '5. Argumentera', text: 'Visa vilka textställen som stöder tolkningen.' },
      ],
      note: 'Läs om slutet efter analysen. Det förändrar ofta hur början ska förstås.',
    },
    example: {
      title: 'Genomfört exempel: en novell om en flytt',
      steps: [
        { label: '1. Helheten', text: 'En familj flyttar till ett nytt land.' },
        { label: '2. Berättandet', text: 'Ett barn berättar i jagform med begränsad insikt.' },
        { label: '3. Mönstren', text: 'Upprepade scener vid ett fönster återkommer.' },
        { label: '4. Temat', text: 'Utanförskap och längtan blir textens tema.' },
        { label: '5. Argumentet', text: 'Fönstret fungerar som gräns mellan inne och ute genom hela texten.' },
      ],
    },
    misconceptions: [
      { myth: 'Analys handlar om vad texten får mig att känna.', correction: 'Analysen ska bygga på iakttagelser i texten.' },
      { myth: 'Temat är detsamma som handlingen.', correction: 'Handlingen är vad som händer, temat vad texten undersöker.' },
      { myth: 'Symboler har en fast betydelse.', correction: 'Betydelsen bestäms av hur symbolen används i texten.' },
      { myth: 'Berättaren är alltid författaren.', correction: 'Berättaren är en konstruktion i texten.' },
    ],
    exam: [
      'Kunna redogöra för olika berättarperspektiv.',
      'Kunna skilja på motiv och tema.',
      'Kunna beskriva hur stil skapas i en text.',
      'Kunna ge exempel på bildspråk och symbolik.',
      'Kunna förklara vad intertextualitet innebär.',
      'Kunna motivera en tolkning med stöd i texten.',
    ],
    inquiry: 'Analysera en novell och redovisa berättarteknik, motiv och tema.',
    assessment:
      'Du visar att du kan området när du kan analysera en text med litterära begrepp och belägg.',
  },

  'litteraturhistoria-och-epoker': {
    title: 'Litteraturhistoria och epoker',
    summary:
      'Kapitlet behandlar litteraturhistoriska epoker, strömningar och hur litteraturen speglar samhället.',
    concepts: ['epok', 'strömning', 'modernism', 'realism', 'kanon'],
    intro: [
      'Litteraturhistorien hjälper till att förstå varför texter ser ut som de gör.',
      'Kapitlet behandlar epoker och sambandet mellan litteratur och samhälle.',
    ],
    parts: [
      {
        heading: '1. Epokindelning',
        paragraphs: [
          'Indelningen i epoker är ett verktyg som förenklar en komplex utveckling.',
          'Genombrott och förskjutningar sker gradvis och olika i olika länder.',
          'Epokbegrepp ska användas med kunskap om deras begränsningar.',
        ],
      },
      {
        heading: '2. Strömningar',
        paragraphs: [
          'Romantiken betonade känsla och fantasi, realismen vardag och samhälle.',
          'Modernismen experimenterade med form och perspektiv.',
          'Varje strömning kan förstås som en reaktion på den föregående.',
        ],
      },
      {
        heading: '3. Litteratur och samhälle',
        paragraphs: [
          'Läsning och skrivande har alltid varit knutet till utbildning, teknik och makt.',
          'Tryckkonsten förändrade spridningen radikalt.',
          'Litteratur har använts för både upplysning och propaganda.',
        ],
      },
      {
        heading: '4. Kanon och urval',
        paragraphs: [
          'Vilka författare som räknas som centrala förändras över tid.',
          'Urval påverkas av makt, utbildning och marknad.',
          'Att läsa utanför kanon breddar bilden av en period.',
        ],
      },
    ],
    model: {
      title: 'Modell: epokens litteratur',
      formula: 'samhälle + teknik + idéer + form',
      symbols: [
        { symbol: 'strömning', meaning: 'gemensamma idéer och uttryck i en tid' },
        { symbol: 'realism', meaning: 'skildring av vardag och samhälle' },
        { symbol: 'kanon', meaning: 'urval av verk som anses centrala' },
      ],
      note: 'Jämför alltid en epok med den föregående. Förändringen syns tydligast i kontrasten.',
    },
    process: {
      title: 'Analysera en text historiskt',
      steps: [
        { label: '1. Bestäm tiden', text: 'När skrevs texten och av vem?' },
        { label: '2. Identifiera strömningen', text: 'Vilka idéer och ideal syns?' },
        { label: '3. Beskriv formen', text: 'Vilka stilistiska val är typiska?' },
        { label: '4. Jämför', text: 'Vad skiljer texten från tidigare och senare verk?' },
        { label: '5. Bedöm', text: 'Vad säger texten om sin tid?' },
      ],
      note: 'Undersök vem som kunde läsa texten. Publiken förklarar mycket av formen.',
    },
    example: {
      title: 'Genomfört exempel: en realistisk roman',
      steps: [
        { label: '1. Tiden', text: 'Romanen är skriven i slutet av 1800-talet.' },
        { label: '2. Strömningen', text: 'Realismens intresse för klass och vardag syns tydligt.' },
        { label: '3. Formen', text: 'Detaljerade miljöskildringar och allvetande berättare.' },
        { label: '4. Jämförelsen', text: 'Romantikens idealiserade skildringar ersätts av samhällskritik.' },
        { label: '5. Bedömningen', text: 'Romanen speglar industrialiseringens sociala konsekvenser.' },
      ],
    },
    misconceptions: [
      { myth: 'Epoker byter plötsligt vid ett årtal.', correction: 'Förändringar sker gradvis och ojämnt.' },
      { myth: 'Kanon är en objektiv lista över bra böcker.', correction: 'Urvalet förändras och påverkas av makt och marknad.' },
      { myth: 'Litteraturhistoria handlar bara om författare.', correction: 'Läsare, teknik och institutioner är lika viktiga.' },
      { myth: 'Äldre litteratur är irrelevant i dag.', correction: 'Den visar hur frågor och former utvecklats.' },
    ],
    exam: [
      'Kunna redogöra för några litterära epoker.',
      'Kunna beskriva skillnader mellan två strömningar.',
      'Kunna förklara hur teknik påverkat litteraturens spridning.',
      'Kunna diskutera vad kanon innebär.',
      'Kunna sätta en text i sitt historiska sammanhang.',
      'Kunna motivera varför epokbegrepp ska användas med eftertanke.',
    ],
    inquiry: 'Välj en text och redogör för hur den speglar sin tids idéer.',
    assessment:
      'Du visar att du kan området när du kan sätta litteratur i ett historiskt sammanhang.',
  },

  'genrer-och-former': {
    title: 'Genrer och former',
    summary:
      'Kapitlet behandlar litterära genrer som epik, lyrik och dramatik, deras kännetecken och blandformer.',
    concepts: ['epik', 'lyrik', 'dramatik', 'genre', 'blandform'],
    intro: [
      'Genrer skapar förväntningar och hjälper läsaren att orientera sig.',
      'Kapitlet behandlar huvudgenrerna och deras kännetecken.',
    ],
    parts: [
      {
        heading: '1. Epik',
        paragraphs: [
          'Epik berättar en handling, ofta med berättare och personer.',
          'Roman, novell och kortprosa skiljer sig i omfång och koncentration.',
          'Novellen är ofta byggd kring en enda vändning.',
        ],
      },
      {
        heading: '2. Lyrik',
        paragraphs: [
          'Lyrik är koncentrerad och bygger på rytm, bild och ljud.',
          'Dikten talar ofta i jagform men jaget är inte nödvändigtvis poeten.',
          'Versmått och rim är formmedel, men modern lyrik kan vara fri.',
        ],
      },
      {
        heading: '3. Dramatik',
        paragraphs: [
          'Dramatik är skriven för scenframställning och består av repliker och scenanvisningar.',
          'Handlingen förs fram genom dialog och konflikt.',
          'Tragedin och komedin är klassiska former med skilda mönster.',
        ],
      },
      {
        heading: '4. Blandformer',
        paragraphs: [
          'Sakprosa kan använda litterära grepp och närma sig skönlitteraturen.',
          'Genreblandningar som dokumentärroman och grafisk roman är vanliga.',
          'Digitala texter skapar nya former med länkar och bilder.',
        ],
      },
    ],
    model: {
      title: 'Modell: genrekännetecken',
      formula: 'berättare + form + syfte + mottagare',
      symbols: [
        { symbol: 'epik', meaning: 'berättande text med handling' },
        { symbol: 'lyrik', meaning: 'koncentrerad text med rytm och bild' },
        { symbol: 'dramatik', meaning: 'text skriven för scenframställning' },
      ],
      note: 'Genrer är konventioner, inte lagar. Blandformer är vanliga och ofta avsiktliga.',
    },
    process: {
      title: 'Bestäm en texts genre',
      steps: [
        { label: '1. Se på formen', text: 'Berättas det, talas det eller spelas det?' },
        { label: '2. Identifiera kännetecken', text: 'Vilka typiska drag finns?' },
        { label: '3. Undersök syftet', text: 'Vill texten underhålla, informera eller provocera?' },
        { label: '4. Pröva blandformer', text: 'Blandas drag från flera genrer?' },
        { label: '5. Motivera', text: 'Varför är genrebestämningen rimlig?' },
      ],
      note: 'Utgå från texten, inte från etiketten. Genrebestämningen ska motiveras.',
    },
    example: {
      title: 'Genomfört exempel: en text med blandade drag',
      steps: [
        { label: '1. Formen', text: 'Texten berättar men innehåller också dikter.' },
        { label: '2. Kännetecknen', text: 'Handling, personer och tillbakablickar.' },
        { label: '3. Syftet', text: 'Att skildra en familjs historia.' },
        { label: '4. Blandformen', text: 'Lyriska inslag bryter berättandet.' },
        { label: '5. Motiveringen', text: 'Texten är en roman med lyriska partier, inte renodlad epik.' },
      ],
    },
    misconceptions: [
      { myth: 'En text tillhör alltid en enda genre.', correction: 'Blandformer är vanliga och medvetna.' },
      { myth: 'Lyrik måste rimma.', correction: 'Modern lyrik använder ofta fri vers.' },
      { myth: 'Dramatik är detsamma som filmmanus.', correction: 'Dramatik är skriven för scen, filmmanus för inspelning.' },
      { myth: 'Sakprosa kan inte vara litterär.', correction: 'Sakprosa använder ofta litterära grepp.' },
    ],
    exam: [
      'Kunna redogöra för epikens kännetecken.',
      'Kunna beskriva lyrikens formmedel.',
      'Kunna förklara hur dramatik är uppbyggd.',
      'Kunna ge exempel på blandformer.',
      'Kunna genrebestämma en text med motivering.',
      'Kunna förklara varför genrer är konventioner.',
    ],
    inquiry: 'Jämför en novell och en dikt och redogör för skillnader i form.',
    assessment:
      'Du visar att du kan området när du kan genrebestämma och beskriva litterära former.',
  },

  'litteratur-och-samhalle': {
    title: 'Litteratur och samhälle',
    summary:
      'Kapitlet behandlar läsningens villkor, bokmarknaden, bibliotekens roll och litteraturens betydelse i det offentliga samtalet.',
    concepts: ['läsning', 'bokmarknad', 'bibliotek', 'yttrandefrihet', 'litteratursociologi'],
    intro: [
      'Litteratur möter läsare genom institutioner: förlag, bibliotek, skola och medier.',
      'Kapitlet behandlar litteraturens villkor i samhället.',
    ],
    parts: [
      {
        heading: '1. Läsning',
        paragraphs: [
          'Läsvanor påverkas av skola, hem och fritidsintressen.',
          'Digitala medier konkurrerar om tid men skapar också nya läsformer.',
          'Tillgång till böcker och förebilder påverkar läsintresset.',
        ],
      },
      {
        heading: '2. Bokmarknaden',
        paragraphs: [
          'Förlag, agenter och bokhandel formar vilka böcker som ges ut.',
          'Fasta bokpriser och subventioner påverkar tillgängligheten.',
          'Streaming av ljudböcker förändrar både läsning och ersättning till författare.',
        ],
      },
      {
        heading: '3. Bibliotek',
        paragraphs: [
          'Folkbiblioteken ger gratis tillgång till litteratur och information.',
          'Biblioteken arbetar med läsfrämjande och digital delaktighet.',
          'Urval och inköp väcker frågor om neutralitet och representation.',
        ],
      },
      {
        heading: '4. Litteratur och debatt',
        paragraphs: [
          'Litteratur har använts för att kritisera makt och öppna samtal.',
          'Yttrandefriheten skyddar även texter som upprör.',
          'Debatt om litteraturens gränser handlar ofta om ansvar och mottagare.',
        ],
      },
    ],
    model: {
      title: 'Modell: litteraturens väg',
      formula: 'författare + förlag + distribution + läsare',
      symbols: [
        { symbol: 'bokmarknad', meaning: 'aktörer och regler för utgivning och försäljning' },
        { symbol: 'läsfrämjande', meaning: 'arbete för att öka läsning' },
        { symbol: 'litteratursociologi', meaning: 'studiet av litteraturens samhälleliga villkor' },
      ],
      note: 'En bok når läsaren genom flera led. Varje led påverkar vilka texter som blir synliga.',
    },
    process: {
      title: 'Analysera en boks väg till läsaren',
      steps: [
        { label: '1. Författaren', text: 'Vilka villkor har författaren?' },
        { label: '2. Utgivningen', text: 'Vilket förlag och vilken marknadsföring?' },
        { label: '3. Distributionen', text: 'Var säljs eller lånas boken?' },
        { label: '4. Läsaren', text: 'Vem når boken och vem når den inte?' },
        { label: '5. Bedöm', text: 'Vad säger vägen om litteraturens villkor?' },
      ],
      note: 'Fråga vilka böcker som inte syns. Frånvaron visar marknadens och institutionernas gränser.',
    },
    example: {
      title: 'Genomfört exempel: en debutants väg',
      steps: [
        { label: '1. Författaren', text: 'En debutant utan tidigare publik.' },
        { label: '2. Utgivningen', text: 'Ett mindre förlag med begränsad marknadsföring.' },
        { label: '3. Distributionen', text: 'Boken finns i bokhandel och på bibliotek.' },
        { label: '4. Läsaren', text: 'Recensioner i medier avgör spridningen.' },
        { label: '5. Bedömningen', text: 'Uppmärksamhet i medier är avgörande för debutanter.' },
      ],
    },
    misconceptions: [
      { myth: 'Bra böcker hittar alltid sina läsare.', correction: 'Distribution och uppmärksamhet avgör spridningen.' },
      { myth: 'Bibliotek är neutrala eftersom de är offentliga.', correction: 'Urval och inköp är alltid val som kan diskuteras.' },
      { myth: 'Yttrandefrihet gäller bara texter som är rumsrena.', correction: 'Skyddet omfattar även texter som upprör.' },
      { myth: 'Digitala medier har ersatt läsningen.', correction: 'Läsning pågår i nya former, men villkoren förändras.' },
    ],
    exam: [
      'Kunna beskriva faktorer som påverkar läsvanor.',
      'Kunna redogöra för bokmarknadens aktörer.',
      'Kunna förklara bibliotekens roll i samhället.',
      'Kunna diskutera litteraturens betydelse för yttrandefriheten.',
      'Kunna analysera en boks väg till läsaren.',
      'Kunna motivera varför urval alltid innebär ett ställningstagande.',
    ],
    inquiry: 'Undersök hur en vald bok nått läsare och redovisa vägen från författare till publik.',
    assessment:
      'Du visar att du kan området när du kan diskutera litteraturens villkor och väg till läsaren.',
  },
};
