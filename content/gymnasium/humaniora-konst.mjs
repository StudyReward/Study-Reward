// Humanistiska programmet – Konst och kultur 1–2 samt Filosofi 2 (Gy25).

export const konstOchKultur1 = {
  'konst-och-kulturuttryck': {
    title: 'Konst och kulturuttryck',
    summary:
      'Kapitlet behandlar olika konst- och kulturuttryck, deras formspråk och hur de kan beskrivas och jämföras.',
    concepts: ['kulturuttryck', 'formspråk', 'genre', 'målgrupp', 'tradition'],
    intro: [
      'Kulturuttryck finns i allt från opera och litteratur till spel, mode och memer.',
      'Kapitlet behandlar hur uttrycken kan beskrivas och jämföras.',
    ],
    parts: [
      {
        heading: '1. Områden',
        paragraphs: [
          'Bild, form, litteratur, musik, scenkonst och rörlig bild är etablerade konstområden.',
          'Digitala och sammansatta uttryck suddar gränserna mellan områdena.',
          'Varje område har egna institutioner, utbildningar och publik.',
        ],
      },
      {
        heading: '2. Formspråk',
        paragraphs: [
          'Formspråket består av de medel som används: färg, rytm, komposition, språk eller klippning.',
          'Genrer anger förväntningar på innehåll och form.',
          'Stil kan beskrivas som återkommande val inom ett verk eller en period.',
        ],
      },
      {
        heading: '3. Tradition och förnyelse',
        paragraphs: [
          'Kulturuttryck bygger vidare på traditioner och bryter samtidigt mot dem.',
          'Återbruk av äldre material är vanligt i samtida kultur.',
          'Förnyelse kan ske genom teknik, perspektiv eller ny publik.',
        ],
      },
      {
        heading: '4. Publik och spridning',
        paragraphs: [
          'Digitala plattformar förändrar hur kultur når sin publik.',
          'Algoritmer påverkar vilka uttryck som blir synliga.',
          'Publikens deltagande, till exempel genom kommentarer och remixar, blir en del av verket.',
        ],
      },
    ],
    model: {
      title: 'Modell: kulturuttryck',
      formula: 'område + formspråk + genre + publik',
      symbols: [
        { symbol: 'formspråk', meaning: 'de medel ett uttryck byggs upp av' },
        { symbol: 'genre', meaning: 'kategori som skapar förväntningar' },
        { symbol: 'spridning', meaning: 'hur och till vem uttrycket når' },
      ],
      note: 'Ett uttryck kan tillhöra flera genrer samtidigt. Genregränser är verktyg, inte lagar.',
    },
    process: {
      title: 'Beskriv ett kulturuttryck',
      steps: [
        { label: '1. Bestäm området', text: 'Vilket konstområde hör uttrycket till?' },
        { label: '2. Beskriv formspråket', text: 'Vilka medel används och hur?' },
        { label: '3. Placera i genre', text: 'Vilka förväntningar skapar det?' },
        { label: '4. Identifiera publiken', text: 'Vem är uttrycket gjort för?' },
        { label: '5. Jämför', text: 'Vad liknar och skiljer mot andra uttryck?' },
      ],
      note: 'Jämför med något bekant. Beskrivningen blir tydligare när den har en referenspunkt.',
    },
    example: {
      title: 'Genomfört exempel: en musikvideo',
      steps: [
        { label: '1. Området', text: 'Musik och rörlig bild i kombination.' },
        { label: '2. Formspråket', text: 'Snabba klipp, starka färger och upprepad refräng.' },
        { label: '3. Genren', text: 'Pop med inslag av visuell berättelse.' },
        { label: '4. Publiken', text: 'Ung publik som möter verket via strömningstjänster.' },
        { label: '5. Jämförelsen', text: 'Äldre musikvideor hade längre tagningar och tydligare handling.' },
      ],
    },
    misconceptions: [
      { myth: 'Kultur är bara det som finns på museum.', correction: 'Kulturbegreppet omfattar även vardagliga och digitala uttryck.' },
      { myth: 'En genre har fasta gränser.', correction: 'Genrer blandas och förändras över tid.' },
      { myth: 'Publikens deltagande förstör verket.', correction: 'Deltagande kan vara en del av uttrycket.' },
      { myth: 'Form och innehåll kan skiljas helt.', correction: 'Formen påverkar hur innehållet uppfattas.' },
    ],
    exam: [
      'Kunna redogöra för flera konstområden.',
      'Kunna beskriva ett formspråk med relevanta begrepp.',
      'Kunna förklara vad en genre är.',
      'Kunna beskriva hur tradition och förnyelse samverkar.',
      'Kunna ge exempel på hur digital spridning påverkar kultur.',
      'Kunna motivera en jämförelse mellan två uttryck.',
    ],
    inquiry: 'Välj två kulturuttryck från olika områden och jämför deras formspråk.',
    assessment:
      'Du visar att du kan området när du kan beskriva och jämföra kulturuttryck med adekvata begrepp.',
  },

  'analys-och-tolkning': {
    title: 'Analys och tolkning',
    summary:
      'Kapitlet behandlar hur konst och kultur analyseras, hur tolkningar motiveras och hur perspektiv påverkar förståelsen.',
    concepts: ['analys', 'tolkning', 'perspektiv', 'symbol', 'kontext'],
    intro: [
      'Analys gör upplevelsen begriplig och möjlig att diskutera.',
      'Kapitlet behandlar metoder för analys och hur tolkningar motiveras.',
    ],
    parts: [
      {
        heading: '1. Från upplevelse till analys',
        paragraphs: [
          'Upplevelsen är utgångspunkten men räcker inte som analys.',
          'Analysen beskriver verket och undersöker hur delarna skapar verkan.',
          'Skillnaden mellan vad verket gör och vad det betyder ska hållas tydlig.',
        ],
      },
      {
        heading: '2. Verktyg',
        paragraphs: [
          'Begrepp för form, struktur och stil gör analysen precis.',
          'Jämförelser med andra verk synliggör det särpräglade.',
          'Symboler och motiv analyseras utifrån hur de används i verket.',
        ],
      },
      {
        heading: '3. Perspektiv',
        paragraphs: [
          'Genus, klass, etnicitet och makt är vanliga analytiska perspektiv.',
          'Perspektivet avgör vilka frågor som ställs till materialet.',
          'Perspektivet ska redovisas så att läsaren kan bedöma slutsatsen.',
        ],
      },
      {
        heading: '4. Tolkning och argument',
        paragraphs: [
          'En tolkning ska stödjas av iakttagelser i verket och av sammanhanget.',
          'Alternativa tolkningar ska prövas innan en väljs.',
          'Tolkningen är ett argument, inte ett påstående om en objektiv sanning.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysen',
      formula: 'iakttagelse + begrepp + tolkning + argument',
      symbols: [
        { symbol: 'symbol', meaning: 'tecken som står för något utöver sig självt' },
        { symbol: 'perspektiv', meaning: 'utgångspunkt som styr vilka frågor som ställs' },
        { symbol: 'argument', meaning: 'skäl som stöder en tolkning' },
      ],
      note: 'Ett verk kan bära flera tolkningar. Det som skiljer dem är hur väl de stöds av materialet.',
    },
    process: {
      title: 'Genomför en analys',
      steps: [
        { label: '1. Beskriv verket', text: 'Form, innehåll och sammanhang.' },
        { label: '2. Välj perspektiv', text: 'Vilka frågor ska ställas?' },
        { label: '3. Analysera delarna', text: 'Hur samverkar form och innehåll?' },
        { label: '4. Föreslå tolkning', text: 'Vad betyder verket och varför?' },
        { label: '5. Pröva invändningar', text: 'Finns andra rimliga läsningar?' },
      ],
      note: 'Formulera invändningen mot din egen tolkning. Det gör argumentet starkare.',
    },
    example: {
      title: 'Genomfört exempel: analys av en novell',
      steps: [
        { label: '1. Beskrivningen', text: 'En kort novell om en far och en son på en tågresa.' },
        { label: '2. Perspektivet', text: 'Ett genusperspektiv på faderns roll.' },
        { label: '3. Analysen', text: 'Tystnaden mellan dem upprepas och förstärks mot slutet.' },
        { label: '4. Tolkningen', text: 'Tystnaden kan läsas som ärvd oförmåga att uttrycka närhet.' },
        { label: '5. Invändningen', text: 'Tystnaden kan också vara trygghet. Slutet stöder dock det första.' },
      ],
    },
    misconceptions: [
      { myth: 'Analys betyder att man tycker om eller inte om.', correction: 'Analys undersöker hur verket fungerar, inte bara omdömet.' },
      { myth: 'En tolkning är godtycklig.', correction: 'Tolkningen måste stödjas av verket och sammanhanget.' },
      { myth: 'Perspektiv är samma sak som åsikt.', correction: 'Ett perspektiv är ett analysverktyg som ska redovisas.' },
      { myth: 'Form och innehåll kan analyseras var för sig.', correction: 'De samverkar och analyseras i förhållande till varandra.' },
    ],
    exam: [
      'Kunna skilja på beskrivning och tolkning.',
      'Kunna använda begrepp för form och struktur.',
      'Kunna redogöra för vad ett perspektiv innebär.',
      'Kunna motivera en tolkning med stöd i verket.',
      'Kunna pröva en alternativ tolkning.',
      'Kunna argumentera för en slutsats om ett verks betydelse.',
    ],
    inquiry: 'Analysera ett verk ur två perspektiv och jämför vad analyserna visar.',
    assessment:
      'Du visar att du kan området när du kan analysera och tolka ett verk med motiverade argument.',
  },

  'kulturarv-och-kulturpolitik': {
    title: 'Kulturarv och kulturpolitik',
    summary:
      'Kapitlet behandlar kulturarv, bevarande, kulturpolitikens mål och hur kulturens villkor formas av stöd och marknad.',
    concepts: ['kulturarv', 'bevarande', 'kulturpolitik', 'finansiering', 'tillgänglighet'],
    intro: [
      'Kulturarv är det som förs vidare mellan generationer, både materiellt och immateriellt.',
      'Kapitlet behandlar bevarande och de politiska villkoren för kultur.',
    ],
    parts: [
      {
        heading: '1. Kulturarv',
        paragraphs: [
          'Materiellt kulturarv omfattar byggnader, föremål och landskap.',
          'Immaterialt kulturarv omfattar traditioner, språk, musik och hantverk.',
          'Vad som bevaras och vad som glöms bort är ett urval som förändras över tid.',
        ],
      },
      {
        heading: '2. Bevarande',
        paragraphs: [
          'Bevarande kräver kunskap om material, teknik och sammanhang.',
          'Digitalisering gör samlingar tillgängliga men ersätter inte originalen.',
          'Bevarande och användning kan stå mot varandra, till exempel vid slitage.',
        ],
      },
      {
        heading: '3. Kulturpolitik',
        paragraphs: [
          'Kulturpolitiken syftar bland annat till yttrandefrihet, bildning och tillgänglighet.',
          'Stöd fördelas via stat, regioner och kommuner samt genom fonder.',
          'Armlängdsprincipen innebär att politiken inte ska styra det konstnärliga innehållet.',
        ],
      },
      {
        heading: '4. Villkor',
        paragraphs: [
          'Kulturens finansiering blandar offentligt stöd, biljetter och sponsring.',
          'Fria grupper har andra villkor än institutioner.',
          'Tillgänglighet handlar om pris, geografi, språk och fysisk utformning.',
        ],
      },
    ],
    model: {
      title: 'Modell: kulturarvet',
      formula: 'urval + bevarande + tillgänglighet + finansiering',
      symbols: [
        { symbol: 'kulturarv', meaning: 'det som förs vidare mellan generationer' },
        { symbol: 'armlängdsprincip', meaning: 'politiskt avstånd till konstnärligt innehåll' },
        { symbol: 'immateriellt arv', meaning: 'traditioner och kunskaper som förs vidare' },
      ],
      note: 'Bevarande är alltid ett urval. Frågan om vad som inte bevaras är lika viktig.',
    },
    process: {
      title: 'Bedöm ett bevarandeprojekt',
      steps: [
        { label: '1. Bestäm objektet', text: 'Vad ska bevaras och varför?' },
        { label: '2. Bedöm skicket', text: 'Vilka åtgärder krävs och vad riskeras?' },
        { label: '3. Kontrollera kraven', text: 'Vilka regler och skyddsbestämmelser gäller?' },
        { label: '4. Planera tillgänglighet', text: 'Hur kan fler ta del utan att objektet skadas?' },
        { label: '5. Bedöm ekonomin', text: 'Vem finansierar och vad händer på sikt?' },
      ],
      note: 'Räkna med löpande kostnader. Bevarande är ett åtagande över tid, inte en engångsinsats.',
    },
    example: {
      title: 'Genomfört exempel: en gammal kvarn',
      steps: [
        { label: '1. Objektet', text: 'Kvarnen är en av få kvarvarande i kommunen.' },
        { label: '2. Skicket', text: 'Taket läcker och träkonstruktionen är fuktskadad.' },
        { label: '3. Kraven', text: 'Byggnaden omfattas av varsamhetsbestämmelser.' },
        { label: '4. Tillgängligheten', text: 'Guidade visningar och digital dokumentation planeras.' },
        { label: '5. Ekonomin', text: 'Föreningsstöd och kommunalt bidrag finansierar takbytet.' },
      ],
    },
    misconceptions: [
      { myth: 'Kulturarv är bara gamla byggnader.', correction: 'Även traditioner, språk och hantverk är kulturarv.' },
      { myth: 'Bevarande betyder att allt ska sparas.', correction: 'Bevarande innebär ett medvetet urval.' },
      { myth: 'Kulturpolitik bestämmer vad konstnärer ska skapa.', correction: 'Armlängdsprincipen ska skydda det konstnärliga innehållet.' },
      { myth: 'Digitalisering ersätter originalen.', correction: 'Den ökar tillgängligheten men bevarar inte det fysiska objektet.' },
    ],
    exam: [
      'Kunna skilja på materiellt och immateriellt kulturarv.',
      'Kunna beskriva vad bevarande kräver.',
      'Kunna redogöra för kulturpolitikens mål.',
      'Kunna förklara armlängdsprincipen.',
      'Kunna ge exempel på hur kultur finansieras.',
      'Kunna motivera en avvägning mellan bevarande och tillgänglighet.',
    ],
    inquiry: 'Utred ett lokalt kulturarv och föreslå hur det kan bevaras och göras tillgängligt.',
    assessment:
      'Du visar att du kan området när du kan diskutera kulturarv och kulturens politiska villkor.',
  },
};

export const konstOchKultur2 = {
  'kulturhistoria-och-epoker': {
    title: 'Kulturhistoria och epoker',
    summary:
      'Kapitlet behandlar kulturhistoriska epoker, idéströmningar och hur konst och kultur speglar samhällsförändringar.',
    concepts: ['epok', 'idéströmning', 'modernism', 'popularisering', 'historiebruk'],
    intro: [
      'Kulturhistorien ger mönster som gör det möjligt att förstå både äldre och samtida uttryck.',
      'Kapitlet behandlar epoker, idéströmningar och historiebruk.',
    ],
    parts: [
      {
        heading: '1. Epoker och idéer',
        paragraphs: [
          'Renässans, upplysning, romantik och modernism kännetecknas av skilda synsätt på människa och kunskap.',
          'Idéströmningar påverkar flera konstarter samtidigt.',
          'Epokbegrepp förenklar en komplex verklighet och ska användas med eftertanke.',
        ],
      },
      {
        heading: '2. Modernism och popularisering',
        paragraphs: [
          'Modernismen bröt med tidigare formspråk och sökte nya uttryck.',
          'Teknik som foto, film och inspelning förändrade kulturproduktionen.',
          'Under 1900-talet blev kultur en massmarknad med nya distributionsformer.',
        ],
      },
      {
        heading: '3. Historiebruk',
        paragraphs: [
          'Historia används för att skapa identitet, legitimera makt eller sälja varor.',
          'Valet av minnen och symboler påverkar vilken bild av det förflutna som förs vidare.',
          'Kulturarv kan både förena och utesluta grupper.',
        ],
      },
      {
        heading: '4. Samtiden',
        paragraphs: [
          'Globalisering och digital teknik förändrar kulturutbytet.',
          'Samtida kultur blandar högt och lågt, lokalt och globalt.',
          'Klimat och hållbarhet har blivit återkommande teman i konst och kultur.',
        ],
      },
    ],
    model: {
      title: 'Modell: epok i samhället',
      formula: 'idéer + teknik + ekonomi + publik',
      symbols: [
        { symbol: 'idéströmning', meaning: 'gemensamma tankemönster i en tid' },
        { symbol: 'historiebruk', meaning: 'hur det förflutna används i nuet' },
        { symbol: 'popularisering', meaning: 'att kultur når breda grupper' },
      ],
      note: 'Epoker är konstruktioner. De hjälper till att se mönster men döljer undantag.',
    },
    process: {
      title: 'Analysera en epok',
      steps: [
        { label: '1. Avgränsa tiden', text: 'Vilken period och vilka områden?' },
        { label: '2. Identifiera idéerna', text: 'Vilka tankar präglade tiden?' },
        { label: '3. Koppla till teknik', text: 'Vilka tekniska möjligheter fanns?' },
        { label: '4. Beskriv publiken', text: 'Vem hade tillgång till kulturen?' },
        { label: '5. Jämför med nuet', text: 'Vad känns igen och vad skiljer?' },
      ],
      note: 'Jämför alltid med en annan epok. Kontrasten synliggör det typiska.',
    },
    example: {
      title: 'Genomfört exempel: fotografiets genombrott',
      steps: [
        { label: '1. Tiden', text: '1800-talets mitt och framåt.' },
        { label: '2. Idéerna', text: 'Vetenskap och dokumentation av verkligheten.' },
        { label: '3. Tekniken', text: 'Kameran gjorde avbildning möjlig för fler.' },
        { label: '4. Publiken', text: 'Porträtt blev tillgängliga för medelklassen.' },
        { label: '5. Jämförelsen', text: 'Måleriet frigjordes från avbildning och sökte nya uttryck.' },
      ],
    },
    misconceptions: [
      { myth: 'Epoker börjar och slutar på bestämda årtal.', correction: 'De är analytiska begrepp med flytande gränser.' },
      { myth: 'Kulturhistoria handlar bara om konstverk.', correction: 'Den omfattar teknik, publik, ekonomi och vardagsliv.' },
      { myth: 'Historiebruk är alltid oskyldigt.', correction: 'Det kan användas för att legitimera makt och utesluta grupper.' },
      { myth: 'Samtida kultur är helt ny och utan historia.', correction: 'Den bygger på och återbrukar äldre uttryck.' },
    ],
    exam: [
      'Kunna redogöra för några epoker och idéströmningar.',
      'Kunna beskriva hur teknik påverkat kulturproduktion.',
      'Kunna förklara vad historiebruk innebär.',
      'Kunna ge exempel på hur kulturarv kan utesluta grupper.',
      'Kunna beskriva drag i samtida kultur.',
      'Kunna motivera varför epokbegrepp ska användas med eftertanke.',
    ],
    inquiry: 'Analysera ett samtida kulturuttryck utifrån dess historiska rötter.',
    assessment:
      'Du visar att du kan området när du kan sätta kultur i ett historiskt och samhälleligt sammanhang.',
  },

  'gestaltning-och-kreativt-arbete': {
    title: 'Gestaltning och kreativt arbete',
    summary:
      'Kapitlet behandlar den konstnärliga arbetsprocessen, från idé till färdig gestaltning, och hur återkoppling används.',
    concepts: ['gestaltning', 'konstnärlig process', 'skiss', 'återkoppling', 'presentation'],
    intro: [
      'Kreativt arbete växlar mellan öppna idéer och medvetna val.',
      'Kapitlet behandlar processen från idé till presentation.',
    ],
    parts: [
      {
        heading: '1. Idé och research',
        paragraphs: [
          'En idé blir starkare när den prövas mot kunskap om material, tradition och publik.',
          'Research kan bestå av studier, samtal och experiment.',
          'Referenser ska användas medvetet och redovisas.',
        ],
      },
      {
        heading: '2. Skissande',
        paragraphs: [
          'Skissen är ett sätt att tänka och pröva alternativ.',
          'Många snabba skisser ger fler lösningar än en noggrann.',
          'Skisser ska sparas eftersom de visar varför val gjorts.',
        ],
      },
      {
        heading: '3. Utförande',
        paragraphs: [
          'Hantverksskicklighet ger kontroll över materialet.',
          'Tidplanering behövs eftersom torktider, repetitioner och redigering tar tid.',
          'Avvikelser från planen ska hanteras medvetet, inte av misstag.',
        ],
      },
      {
        heading: '4. Återkoppling och presentation',
        paragraphs: [
          'Återkoppling under arbetet ger bättre resultat än kommentarer i efterhand.',
          'Presentationen ska visa helhet, detalj och motivering.',
          'Mottagarens tolkning är information om hur gestaltningen fungerar.',
        ],
      },
    ],
    model: {
      title: 'Modell: den konstnärliga processen',
      formula: 'idé + prövning + utförande + presentation',
      symbols: [
        { symbol: 'gestaltning', meaning: 'den konkreta form idén får' },
        { symbol: 'skiss', meaning: 'snabbt utkast som prövar en lösning' },
        { symbol: 'återkoppling', meaning: 'respons som används i arbetet' },
      ],
      note: 'Spara skisserna. De förklarar valen när arbetet ska presenteras eller bedömas.',
    },
    process: {
      title: 'Genomför ett gestaltningsarbete',
      steps: [
        { label: '1. Formulera idén', text: 'Vad ska gestaltas och varför?' },
        { label: '2. Gör research', text: 'Material, tradition och målgrupp.' },
        { label: '3. Skissa', text: 'Pröva flera alternativ snabbt.' },
        { label: '4. Utför', text: 'Genomför med planering och hantverk.' },
        { label: '5. Presentera', text: 'Visa resultat och motivera valen.' },
      ],
      note: 'Ta emot återkoppling tidigt. Sent upptäckta problem kostar mest att åtgärda.',
    },
    example: {
      title: 'Genomfört exempel: utställning i skolan',
      steps: [
        { label: '1. Idén', text: 'Ett tema om stadens förändring ska gestaltas.' },
        { label: '2. Researchen', text: 'Äldre fotografier och samtal med boende samlas in.' },
        { label: '3. Skisserna', text: 'Tre upplägg för rummet prövas i skala.' },
        { label: '4. Utförandet', text: 'Material beställs och monteringen planeras i tid.' },
        { label: '5. Presentationen', text: 'Besökare guidas och får lämna kommentarer.' },
      ],
    },
    misconceptions: [
      { myth: 'Konstnärligt arbete styrs bara av inspiration.', correction: 'Det kräver research, planering och prövning.' },
      { myth: 'Skisser är slöseri när resultatet redan är tänkt.', correction: 'Skisser prövar alternativ och förbättrar resultatet.' },
      { myth: 'Återkoppling ska ges först när arbetet är klart.', correction: 'Tidig respons ger bättre möjligheter att ändra.' },
      { myth: 'Referenser försvagar egen originalitet.', correction: 'Medvetna referenser fördjupar arbetet om de redovisas.' },
    ],
    exam: [
      'Kunna beskriva den konstnärliga processens steg.',
      'Kunna förklara varför research behövs.',
      'Kunna använda skisser som arbetsmetod.',
      'Kunna planera tid och material i ett gestaltningsarbete.',
      'Kunna ta emot och använda återkoppling.',
      'Kunna motivera gestaltningsval i en presentation.',
    ],
    inquiry: 'Genomför ett gestaltningsarbete och presentera process och resultat.',
    assessment:
      'Du visar att du kan området när du kan driva ett gestaltningsarbete från idé till presentation.',
  },

  'kulturbransch-och-yrkesliv': {
    title: 'Kulturbransch och yrkesliv',
    summary:
      'Kapitlet behandlar kulturbranschens aktörer, yrkesroller, finansiering och de regler som styr professionellt kulturarbete.',
    concepts: ['kulturbransch', 'yrkesroll', 'finansiering', 'upphovsrätt', 'projekt'],
    intro: [
      'Kultur utövas i en bransch med egna villkor, aktörer och yrkesroller.',
      'Kapitlet behandlar hur professionellt kulturarbete är organiserat och finansierat.',
    ],
    parts: [
      {
        heading: '1. Aktörer',
        paragraphs: [
          'Institutioner, fria grupper, företag och enskilda utövare verkar sida vid sida.',
          'Producenter, tekniker, curatorer och kommunikatörer är yrkesroller vid sidan av de utövande konstnärerna.',
          'Samverkan mellan aktörer avgör vilka produktioner som blir möjliga.',
        ],
      },
      {
        heading: '2. Finansiering',
        paragraphs: [
          'Intäkter kommer från biljetter, bidrag, sponsring och uppdrag.',
          'Projektfinansiering innebär att verksamheten byggs upp kring enskilda produktioner.',
          'Beroendet av olika finansiärer påverkar vilka projekt som kan genomföras.',
        ],
      },
      {
        heading: '3. Regler och rättigheter',
        paragraphs: [
          'Upphovsrätt och avtal reglerar rätten att använda och sprida verk.',
          'Arbetsmiljö och arbetstider varierar kraftigt mellan anställning och frilans.',
          'Avtal ska reglera ersättning, rättigheter och ansvar.'
        ],
      },
      {
        heading: '4. Arbetsvillkor',
        paragraphs: [
          'Frilansande innebär frihet men också osäker inkomst.',
          'Nätverk och portfölj är avgörande för att få uppdrag.',
          'Långsiktighet kräver både konstnärlig utveckling och ekonomisk planering.',
        ],
      },
    ],
    model: {
      title: 'Modell: kulturprojektet',
      formula: 'idé + finansiering + team + avtal',
      symbols: [
        { symbol: 'projektfinansiering', meaning: 'finansiering knuten till en enskild produktion' },
        { symbol: 'upphovsrätt', meaning: 'rättigheter till ett konstnärligt verk' },
        { symbol: 'portfölj', meaning: 'samling arbeten som visar kompetens' },
      ],
      note: 'Avtal och rättigheter ska vara klara innan arbetet påbörjas, inte efter premiären.',
    },
    process: {
      title: 'Planera ett kulturprojekt',
      steps: [
        { label: '1. Formulera projektet', text: 'Vad ska göras, för vem och när?' },
        { label: '2. Sätta budget', text: 'Intäkter, kostnader och finansiering.' },
        { label: '3. Bygga teamet', text: 'Vilka roller behövs och vem ansvarar?' },
        { label: '4. Teckna avtal', text: 'Ersättning, rättigheter och ansvar.' },
        { label: '5. Följa upp', text: 'Resultat, ekonomi och erfarenheter.' },
      ],
      note: 'Räkna med oförutsedda kostnader. Kulturprojekt drar ofta över tid och budget.',
    },
    example: {
      title: 'Genomfört exempel: turné med en teatergrupp',
      steps: [
        { label: '1. Projektet', text: 'Föreställningen ska spelas på fem orter.' },
        { label: '2. Budgeten', text: 'Resor, logi och teknik är de största posterna.' },
        { label: '3. Teamet', text: 'Skådespelare, tekniker och producent fördelar ansvaret.' },
        { label: '4. Avtalen', text: 'Spelavtal och rättigheter till musiken regleras.' },
        { label: '5. Uppföljningen', text: 'Publiksiffror och kostnader utvärderas efter turnén.' },
      ],
    },
    misconceptions: [
      { myth: 'Kulturarbete kräver ingen ekonomi.', correction: 'Varje produktion har kostnader som måste finansieras.' },
      { myth: 'Upphovsrätt gäller bara kända konstnärer.', correction: 'Rättigheterna gäller alla verk oavsett hur kända de är.' },
      { myth: 'Frilansande innebär att man inte behöver planera.', correction: 'Osäker inkomst kräver mer planering, inte mindre.' },
      { myth: 'Avtal kan vänta till efter produktionen.', correction: 'Oklara rättigheter och ersättningar skapar konflikter i efterhand.' },
    ],
    exam: [
      'Kunna beskriva kulturbranschens viktigaste aktörer.',
      'Kunna redogöra för vanliga yrkesroller i en produktion.',
      'Kunna förklara hur kulturprojekt finansieras.',
      'Kunna beskriva vad avtal ska reglera.',
      'Kunna ge exempel på skillnader mellan anställning och frilans.',
      'Kunna motivera varför rättigheter och avtal hanteras tidigt.',
    ],
    inquiry: 'Planera ett kulturprojekt med budget, roller och avtal och redovisa planen.',
    assessment:
      'Du visar att du kan området när du kan beskriva kulturbranschens villkor och planera ett projekt.',
  },
};

export const filosofi2 = {
  'etiska-teorier': {
    title: 'Etiska teorier',
    summary:
      'Kapitlet behandlar de centrala etiska teorierna – konsekvensetik, pliktetik och dygdetik – och hur de skiljer sig åt.',
    concepts: ['konsekvensetik', 'pliktetik', 'dygdetik', 'plikt', 'dygd'],
    intro: [
      'Etiska teorier ger redskap att motivera varför en handling är rätt eller fel.',
      'Kapitlet behandlar de tre huvudtraditionerna och deras styrkor.',
    ],
    parts: [
      {
        heading: '1. Konsekvensetik',
        paragraphs: [
          'Konsekvensetiken bedömer handlingar efter sina följder.',
          'Utilitarismen strävar efter största möjliga nytta för största möjliga antal.',
          'Teorin kräver att följder kan förutses och jämföras, vilket sällan är enkelt.',
        ],
      },
      {
        heading: '2. Pliktetik',
        paragraphs: [
          'Pliktetiken bedömer handlingen i sig, inte följderna.',
          'Kants kategoriska imperativ kräver att man handlar så att principen kan gälla för alla.',
          'Teorin skyddar mot att använda människor som medel men kan ge omedgörliga svar.',
        ],
      },
      {
        heading: '3. Dygdetik',
        paragraphs: [
          'Dygdetiken frågar vilken sorts människa man bör vara.',
          'Ärlighet, mod och måttfullhet är exempel på dygder.',
          'Teorin ger vägledning i karaktär men mindre precisa svar i enskilda fall.',
        ],
      },
      {
        heading: '4. Jämförelse',
        paragraphs: [
          'Teorierna kan ge olika svar på samma dilemma.',
          'I praktiken kombineras ofta flera perspektiv.',
          'Att kunna argumentera för och emot en teori är viktigare än att välja en.',
        ],
      },
    ],
    model: {
      title: 'Modell: tre etiska frågor',
      formula: 'vad blir följden? vad är min plikt? vem vill jag vara?',
      symbols: [
        { symbol: 'kategoriska imperativet', meaning: 'handla så att principen kan gälla för alla' },
        { symbol: 'dygd', meaning: 'önskvärd karaktärsegenskap' },
        { symbol: 'nytta', meaning: 'välfärd eller lycka som följd av en handling' },
      ],
      note: 'Teorierna svarar på olika frågor. Valet av fråga avgör ofta vilket svar man får.',
    },
    process: {
      title: 'Analysera ett etiskt dilemma',
      steps: [
        { label: '1. Beskriv dilemmat', text: 'Vilka handlingar står till buds?' },
        { label: '2. Pröva konsekvensetiken', text: 'Vilka följder får alternativen?' },
        { label: '3. Pröva pliktetiken', text: 'Vilka plikter eller regler berörs?' },
        { label: '4. Pröva dygdetiken', text: 'Vad skulle en klok och rättvis person göra?' },
        { label: '5. Väg samman', text: 'Vilket alternativ håller bäst och varför?' },
      ],
      note: 'Pröva alla tre perspektiven innan du väljer. Det avslöjar vad som står på spel.',
    },
    example: {
      title: 'Genomfört exempel: att ljuga för att skydda någon',
      steps: [
        { label: '1. Dilemmat', text: 'Ska man ljuga för att skydda en vän?' },
        { label: '2. Konsekvenserna', text: 'Lögnen kan skydda men skadar förtroendet om den upptäcks.' },
        { label: '3. Plikten', text: 'Ärlighet som princip blir svår att hävda om lögnen tillåts.' },
        { label: '4. Dygden', text: 'En klok person söker en lösning som skyddar utan att ljuga.' },
        { label: '5. Avvägningen', text: 'Alternativet att tiga framstår som rimligare än att ljuga.' },
      ],
    },
    misconceptions: [
      { myth: 'Konsekvensetik innebär att ändamålet helgar medlen.', correction: 'Teorin kräver att alla följder vägs, även de som drabbar individer.' },
      { myth: 'Pliktetik bortser helt från följder.', correction: 'Följder beaktas vid val av handling, men bedöms inte som avgörande.' },
      { myth: 'Dygdetik ger inga svar alls.', correction: 'Den ger vägledning om hållning och omdöme, men mindre precisa regler.' },
      { myth: 'En teori måste gälla för alla dilemman.', correction: 'Teorier belyser olika aspekter och kan kombineras.' },
    ],
    exam: [
      'Kunna redogöra för konsekvensetikens huvudidé.',
      'Kunna förklara det kategoriska imperativet.',
      'Kunna beskriva dygdetikens frågeställning.',
      'Kunna jämföra teoriernas svar på ett dilemma.',
      'Kunna ge exempel på invändningar mot en teori.',
      'Kunna motivera en etisk slutsats med stöd i teorier.',
    ],
    inquiry: 'Analysera ett etiskt dilemma utifrån alla tre teorierna och jämför svaren.',
    assessment:
      'Du visar att du kan området när du kan använda etiska teorier för att motivera ställningstaganden.',
  },

  'tillampad-etik': {
    title: 'Tillämpad etik',
    summary:
      'Kapitlet behandlar etiska problem inom medicin, teknik, miljö och arbetsliv samt hur principer tillämpas i praktiken.',
    concepts: ['tillämpad etik', 'autonomi', 'rättvisa', 'ansvar', 'risk'],
    intro: [
      'Tillämpad etik prövar teorier mot verkliga problem där flera värden står mot varandra.',
      'Kapitlet behandlar etiska frågor i medicin, teknik, miljö och arbete.',
    ],
    parts: [
      {
        heading: '1. Medicinsk etik',
        paragraphs: [
          'Autonomi, göra gott, inte skada och rättvisa är grundläggande principer.',
          'Informerat samtycke kräver att patienten förstår vad hen godkänner.',
          'Prioriteringar i vården väcker frågor om rättvisa och resurser.',
        ],
      },
      {
        heading: '2. Teknik och integritet',
        paragraphs: [
          'Datainsamling och övervakning påverkar personlig integritet.',
          'Algoritmer kan reproducera fördomar om de bygger på skeva data.',
          'Ansvar för tekniska system måste gå att placera hos någon.',
        ],
      },
      {
        heading: '3. Miljöetik',
        paragraphs: [
          'Frågor om ansvar för kommande generationer och för andra arter.',
          'Klimatåtgärder kan kräva uppoffringar som fördelas ojämnt.',
          'Miljöetik handlar både om skyldigheter och om rättvisa.',
        ],
      },
      {
        heading: '4. Etik i arbetslivet',
        paragraphs: [
          'Lojalitet mot arbetsgivaren kan krocka med ansvar mot kunder eller samhälle.',
          'Visselblåsning aktualiserar frågor om trohet och allmänintresse.',
          'Etiska riktlinjer underlättar men ersätter inte omdöme.',
        ],
      },
    ],
    model: {
      title: 'Modell: etisk prövning',
      formula: 'princip + konsekvens + rättighet + ansvar',
      symbols: [
        { symbol: 'autonomi', meaning: 'rätt att bestämma över sitt eget liv' },
        { symbol: 'informerat samtycke', meaning: 'godkännande med förståelse för innebörden' },
        { symbol: 'visselblåsning', meaning: 'att avslöja missförhållanden i en organisation' },
      ],
      note: 'I tillämpad etik räcker det inte att hänvisa till en princip. Konsekvenserna måste prövas.',
    },
    process: {
      title: 'Pröva ett tillämpat etiskt problem',
      steps: [
        { label: '1. Kartlägg parterna', text: 'Vilka berörs och vilka intressen har de?' },
        { label: '2. Identifiera värdena', text: 'Vilka värden står mot varandra?' },
        { label: '3. Pröva principer', text: 'Autonomi, rättvisa, ansvar och skada.' },
        { label: '4. Bedöm konsekvenserna', text: 'Vad händer med de olika alternativen?' },
        { label: '5. Motivera beslutet', text: 'Varför väger detta tyngst?' },
      ],
      note: 'Räkna med dem som inte kan föra sin egen talan. De glöms lätt bort i avvägningen.',
    },
    example: {
      title: 'Genomfört exempel: kameror i ett klassrum',
      steps: [
        { label: '1. Parterna', text: 'Elever, lärare och skolledning berörs.' },
        { label: '2. Värdena', text: 'Trygghet ställs mot integritet.' },
        { label: '3. Principerna', text: 'Autonomi och rättvisa talar för samtycke och regler.' },
        { label: '4. Konsekvenserna', text: 'Kameror kan öka tryggheten men också skapa misstro.' },
        { label: '5. Beslutet', text: 'Begränsad övervakning med tydlig information och tidsgräns.' },
      ],
    },
    misconceptions: [
      { myth: 'Etik i arbetslivet handlar bara om att följa lagen.', correction: 'Etik prövar även handlingar som är tillåtna.' },
      { myth: 'Samtycke löser alla integritetsproblem.', correction: 'Samtycke kräver förståelse och frivillighet, vilket inte alltid finns.' },
      { myth: 'Teknik är neutral.', correction: 'Teknikens utformning påverkar vilka värden som främjas.' },
      { myth: 'Miljöetik gäller bara utsläpp.', correction: 'Den omfattar även rättvisa, ansvar och fördelning av bördor.' },
    ],
    exam: [
      'Kunna redogöra för principerna i medicinsk etik.',
      'Kunna förklara vad informerat samtycke innebär.',
      'Kunna diskutera integritet vid datainsamling.',
      'Kunna ge exempel på miljöetiska dilemman.',
      'Kunna beskriva etiska konflikter i arbetslivet.',
      'Kunna motivera ett ställningstagande i ett tillämpat dilemma.',
    ],
    inquiry: 'Analysera ett etiskt problem i din vardag och motivera en lösning.',
    assessment:
      'Du visar att du kan området när du kan pröva och motivera ställningstaganden i tillämpade dilemman.',
  },

  'kunskap-och-vetenskap': {
    title: 'Kunskap och vetenskap',
    summary:
      'Kapitlet behandlar kunskapsteori, kunskapens källor, vetenskapliga metoder och vetenskapsfilosofiska frågor.',
    concepts: ['kunskapsteori', 'empiri', 'rationalism', 'falsifierbarhet', 'paradigm'],
    intro: [
      'Kunskapsteorin frågar vad kunskap är och hur vi kan veta något.',
      'Kapitlet behandlar kunskapens källor och vad som kännetecknar vetenskap.',
    ],
    parts: [
      {
        heading: '1. Vad är kunskap?',
        paragraphs: [
          'Klassisk kunskapsteori kräver att något är sant, att man tror det och har skäl för det.',
          'Gettierproblem visar att dessa villkor inte alltid räcker.',
          'Kunskap skiljs från åsikt och från gissning genom sitt stöd.',
        ],
      },
      {
        heading: '2. Kunskapens källor',
        paragraphs: [
          'Empirismen betonar erfarenhet och observation.',
          'Rationalismen betonar förnuftet och medfödda strukturer.',
          'Vittnesmål och auktoriteter är nödvändiga eftersom ingen kan pröva allt själv.',
        ],
      },
      {
        heading: '3. Vetenskaplig metod',
        paragraphs: [
          'Hypoteser ska kunna prövas mot observationer.',
          'Falsifierbarhet innebär att ett påstående ska kunna motbevisas för att vara vetenskapligt.',
          'Reproducerbarhet och granskning skiljer vetenskap från åsiktsbildning.',
        ],
      },
      {
        heading: '4. Vetenskapsfilosofi',
        paragraphs: [
          'Kuhns paradigmteori beskriver hur vetenskap förändras genom revolutioner.',
          'Vetenskapliga resultat är alltid preliminära och kan revideras.',
          'Gränsen mellan vetenskap och pseudovetenskap är omdebatterad.',
        ],
      },
    ],
    model: {
      title: 'Modell: vetenskaplig prövning',
      formula: 'hypotes → observation → prövning → omprövning',
      symbols: [
        { symbol: 'falsifierbarhet', meaning: 'möjlighet att motbevisa ett påstående' },
        { symbol: 'paradigm', meaning: 'rådande antaganden inom ett vetenskapsområde' },
        { symbol: 'empiri', meaning: 'kunskap grundad i erfarenhet och observation' },
      ],
      note: 'Ett påstående som inte kan motbevisas säger lite om verkligheten.',
    },
    process: {
      title: 'Bedöm ett kunskapspåstående',
      steps: [
        { label: '1. Formulera påståendet', text: 'Vad sägs egentligen?' },
        { label: '2. Sök stöd', text: 'Vilka skäl och observationer finns?' },
        { label: '3. Pröva motbevis', text: 'Vad skulle tala emot?' },
        { label: '4. Bedöm källan', text: 'Vem står bakom och vilket intresse finns?' },
        { label: '5. Slutsats', text: 'Är påståendet rimligt styrkt?' },
      ],
      note: 'Fråga vad som skulle få dig att ändra uppfattning. Om svaret är "inget" är påståendet inte prövbart.',
    },
    example: {
      title: 'Genomfört exempel: påstående om ett kosttillskott',
      steps: [
        { label: '1. Påståendet', text: 'Tillskottet sägs förbättra minnet.' },
        { label: '2. Stödet', text: 'Tillverkaren hänvisar till en liten egen studie.' },
        { label: '3. Motbeviset', text: 'Oberoende studier visar ingen effekt.' },
        { label: '4. Källan', text: 'Tillverkaren har ekonomiskt intresse av resultatet.' },
        { label: '5. Slutsatsen', text: 'Påståendet är inte styrkt och bör inte behandlas som kunskap.' },
      ],
    },
    misconceptions: [
      { myth: 'Vetenskap ger säkra sanningar.', correction: 'Vetenskapliga resultat är preliminära och kan revideras.' },
      { myth: 'Egna erfarenheter är alltid tillförlitlig kunskap.', correction: 'Enskilda erfarenheter kan vara slumpmässiga eller snedvridna.' },
      { myth: 'En teori är en gissning.', correction: 'En vetenskaplig teori är en prövad förklaring.' },
      { myth: 'Allt som inte kan motbevisas är ovetenskapligt nonsens.', correction: 'Falsifierbarhet är ett kriterium för vetenskapliga påståenden, inte för allt meningsfullt.' },
    ],
    exam: [
      'Kunna redogöra för de klassiska kunskapsvillkoren.',
      'Kunna skilja på empiri och rationalism.',
      'Kunna förklara vad falsifierbarhet innebär.',
      'Kunna beskriva vad ett paradigm är.',
      'Kunna bedöma tillförlitligheten i ett kunskapspåstående.',
      'Kunna motivera varför vetenskapliga resultat är preliminära.',
    ],
    inquiry: 'Granska ett påstående som presenteras som vetenskapligt och bedöm dess stöd.',
    assessment:
      'Du visar att du kan området när du kan pröva kunskapspåståenden och resonera om vetenskapens villkor.',
  },

  'politisk-filosofi': {
    title: 'Politisk filosofi',
    summary:
      'Kapitlet behandlar frågor om rättvisa, frihet, makt och legitimitet samt centrala politiska teorier.',
    concepts: ['rättvisa', 'frihet', 'legitimitet', 'samhällskontrakt', 'jämlikhet'],
    intro: [
      'Politisk filosofi undersöker hur samhället bör organiseras och varför makt kan vara berättigad.',
      'Kapitlet behandlar rättvisa, frihet och legitimitet.',
    ],
    parts: [
      {
        heading: '1. Samhällskontraktet',
        paragraphs: [
          'Teorin förklarar statens legitimitet som ett ömsesidigt åtagande mellan medborgare och stat.',
          'Hobbes, Locke och Rousseau beskrev kontraktet olika.',
          'Kontraktstanken motiverar både lydnad och rätt till motstånd.',
        ],
      },
      {
        heading: '2. Frihet',
        paragraphs: [
          'Negativ frihet är frånvaro av hinder, positiv frihet är möjlighet att förverkliga sig.',
          'Frihet kan begränsas för att skydda andras frihet.',
          'Yttrandefrihetens gränser är en återkommande filosofisk fråga.',
        ],
      },
      {
        heading: '3. Rättvisa',
        paragraphs: [
          'Rawls föreslår principer som skulle väljas bakom en okunnighetens slöja.',
          'Nytta och behov är alternativa grunder för fördelning.',
          'Jämlikhet kan förstås som lika utfall eller lika möjligheter.',
        ],
      },
      {
        heading: '4. Makt och legitimitet',
        paragraphs: [
          'Legitimitet skiljer sig från makt att tvinga.',
          'Demokrati motiveras av deltagande, ansvarsskyldighet och skydd för minoriteter.',
          'Filosofiska argument används för att pröva politiska förslag.',
        ],
      },
    ],
    model: {
      title: 'Modell: legitim makt',
      formula: 'samtycke + rättvisa + ansvar + skydd',
      symbols: [
        { symbol: 'legitimitet', meaning: 'berättigande av maktutövning' },
        { symbol: 'okunnighetens slöja', meaning: 'tankeverktyg för opartiska principer' },
        { symbol: 'negativ frihet', meaning: 'frånvaro av yttre hinder' },
      ],
      note: 'Makt kan vara laglig utan att vara legitim. Legitimitet kräver ett moraliskt argument.',
    },
    process: {
      title: 'Pröva ett politiskt förslag filosofiskt',
      steps: [
        { label: '1. Klargör förslaget', text: 'Vad innebär det i praktiken?' },
        { label: '2. Identifiera värdena', text: 'Vilka friheter, rättigheter och behov berörs?' },
        { label: '3. Pröva rättvisan', text: 'Hur fördelas fördelar och bördor?' },
        { label: '4. Pröva legitimiteten', text: 'Finns stöd för att besluta detta?' },
        { label: '5. Slutsats', text: 'Vilka argument väger tyngst och varför?' },
      ],
      note: 'Pröva förslaget från den svagaste partens position. Där syns orättvisor tydligast.',
    },
    example: {
      title: 'Genomfört exempel: avgift på flygresor',
      steps: [
        { label: '1. Förslaget', text: 'En avgift ska minska flygandet.' },
        { label: '2. Värdena', text: 'Miljöansvar ställs mot rörelsefrihet och ekonomisk jämlikhet.' },
        { label: '3. Rättvisan', text: 'Avgiften drabbar hushåll med låg inkomst proportionellt hårdare.' },
        { label: '4. Legitimiteten', text: 'Beslutet är demokratiskt fattat men påverkar grupper olika.' },
        { label: '5. Slutsatsen', text: 'Kompletterande stöd kan motivera avgiften ur rättvisesynpunkt.' },
      ],
    },
    misconceptions: [
      { myth: 'Frihet betyder att göra vad man vill.', correction: 'Frihet måste vägas mot andras frihet och rättigheter.' },
      { myth: 'Rättvisa handlar bara om lika mycket till alla.', correction: 'Behov, förtjänst och möjligheter är andra grunder.' },
      { myth: 'Demokrati är automatiskt legitimt.', correction: 'Legitimitet kräver även skydd för minoriteter och ansvar.' },
      { myth: 'Politisk filosofi ger färdiga svar på politiska frågor.', correction: 'Den ger argument och begrepp för att pröva förslag.' },
    ],
    exam: [
      'Kunna redogöra för samhällskontraktets idé.',
      'Kunna skilja på negativ och positiv frihet.',
      'Kunna beskriva Rawls rättviseprinciper.',
      'Kunna förklara skillnaden mellan makt och legitimitet.',
      'Kunna analysera ett politiskt förslag utifrån rättvisa.',
      'Kunna motivera ett ställningstagande med filosofiska argument.',
    ],
    inquiry: 'Analysera ett politiskt förslag utifrån frihet och rättvisa och redovisa slutsatsen.',
    assessment:
      'Du visar att du kan området när du kan pröva politiska frågor med filosofiska argument.',
  },
};
