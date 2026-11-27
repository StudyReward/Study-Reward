// Moderna språk – nivå 4 (Gy25).
//
// Fyra kapitel: muntlig framställning, fördjupad textläsning, skrivande för
// olika syften samt språk, identitet och samhälle.

export const modernaSprak4 = {
  'muntlig-framstallning': {
    title: 'Muntlig framställning',
    summary:
      'Kapitlet behandlar hur man förbereder och håller en presentation, använder stöd och anpassar språket till en publik.',
    concepts: ['presentation', 'disposition', 'stödord', 'publik', 'framförande'],
    intro: [
      'En muntlig framställning kräver både språklig säkerhet och förmåga att strukturera sitt innehåll.',
      'Kapitlet behandlar förberedelse, framförande och hur man hanterar nervositet.',
    ],
    parts: [
      {
        heading: '1. Planera innehållet',
        paragraphs: [
          'Utgå från syftet: ska publiken informeras, övertygas eller underhållas?',
          'En tydlig huvudfråga håller framställningen samman och gör det lättare att välja bort sidospår.',
          'Dispositionen bör bestå av en kort inledning, två till fyra huvudpunkter och en avslutning.',
          'Tidsramen ska prövas genom att hålla presentationen högt innan den framförs.',
        ],
      },
      {
        heading: '2. Stöd och hjälpmedel',
        paragraphs: [
          'Stödord på kort är bättre än en fullständig text, eftersom uppläsning sänker kontakten med publiken.',
          'Bilder och diagram ska stödja budskapet, inte upprepa det som sägs.',
          'För många punkter på en bild gör att publiken läser i stället för att lyssna.',
          'Att numrera sina huvudpunkter gör det lättare att hitta tillbaka om man tappar tråden.',
        ],
      },
      {
        heading: '3. Framförandet',
        paragraphs: [
          'Talhastighet, pauser och betoning påverkar hur begriplig framställningen blir.',
          'Ögonkontakt med publiken skapar förtroende och gör det lättare att anpassa tempot.',
          'Att stå stilla och andas lugnt ger ett säkrare intryck än att röra sig oroligt.',
          'Nervositet är normalt och minskar oftast när inledningen är väl inövad.',
        ],
      },
      {
        heading: '4. Interaktion och frågor',
        paragraphs: [
          'Frågor från publiken ska tas emot med tid för eftertanke, inte besvaras i hast.',
          'Om man inte kan svara är det bättre att säga det och föreslå hur svaret kan hittas.',
          'Att upprepa frågan så att alla hör visar hänsyn och ger tid att tänka.',
          'Avslutningen ska knyta ihop framställningen och inte introducera nytt material.',
        ],
      },
    ],
    model: {
      title: 'Modell: presentationens struktur',
      formula: 'inledning + huvudpunkter + avslutning + frågor',
      symbols: [
        { symbol: 'stödord', meaning: 'korta nyckelord som hjälper talaren minnas' },
        { symbol: 'disposition', meaning: 'ordningen mellan framställningens delar' },
        { symbol: 'publik', meaning: 'de som lyssnar och deras förkunskaper' },
      ],
      note: 'En väl inövad inledning ger trygghet som räcker genom hela framställningen.',
    },
    process: {
      title: 'Förbered en presentation',
      steps: [
        { label: '1. Bestäm syftet', text: 'Vad ska publiken veta eller kunna efteråt?' },
        { label: '2. Välj huvudpunkter', text: 'Vilka tre saker är viktigast?' },
        { label: '3. Skriv stödord', text: 'Korta nyckelord, inte hela meningar.' },
        { label: '4. Öva högt', text: 'Håll tiden och träna på övergångar mellan delarna.' },
        { label: '5. Framför och utvärdera', text: 'Vad fungerade, och vad ändrar du till nästa gång?' },
      ],
      note: 'Öva på övergångarna mellan delarna. Det är där presentationer oftast tappar flyt.',
    },
    example: {
      title: 'Genomfört exempel: en presentation om en stad',
      steps: [
        { label: '1. Syftet', text: 'Publiken ska få en bild av stadens historia och nutid.' },
        { label: '2. Huvudpunkterna', text: 'Historia, näringsliv och kultur.' },
        { label: '3. Stödorden', text: 'Fyra nyckelord per punkt på ett kort.' },
        { label: '4. Övningen', text: 'Presentationen hålls på fem minuter och tiden justeras.' },
        { label: '5. Utvärderingen', text: 'Publiken vill höra mer om kulturen, så den delen utökas.' },
      ],
    },
    misconceptions: [
      { myth: 'Man ska läsa upp en färdig text för att vara säker.', correction: 'Uppläsning sänker kontakten med publiken. Stödord ger bättre framförande.' },
      { myth: 'Fler bilder gör presentationen bättre.', correction: 'Bilder ska stödja budskapet. För mycket material splittrar uppmärksamheten.' },
      { myth: 'Nervositet syns alltid mer än man tror.', correction: 'Publiken märker oftast mindre än talaren tror, särskilt om inledningen är inövad.' },
      { myth: 'Man måste kunna svara på alla frågor.', correction: 'Att ärligt säga att man inte vet och föreslå hur svaret kan hittas är ett bra svar.' },
    ],
    exam: [
      'Kunna planera en framställning utifrån syfte och publik.',
      'Kunna disponera en presentation i inledning, huvudpunkter och avslutning.',
      'Kunna använda stödord i stället för manus.',
      'Kunna anpassa talhastighet och betoning.',
      'Kunna hantera frågor från publiken.',
      'Kunna utvärdera sitt eget framförande.',
    ],
    inquiry: 'Håll en femminuterspresentation på målspråket och utvärdera den tillsammans med en kamrat.',
    assessment:
      'Du visar att du kan området när du kan framföra en strukturerad presentation med begripligt språk och kontakt med publiken.',
  },

  'fordjupad-textlasning': {
    title: 'Fördjupad textläsning',
    summary:
      'Kapitlet behandlar läsning av längre och mer avancerade texter, hur man analyserar struktur, perspektiv och argument samt hur källor värderas.',
    concepts: ['textanalys', 'perspektiv', 'argumentationsanalys', 'källkritik', 'genre'],
    intro: [
      'På nivå 4 möter du längre texter med mer komplexa resonemang, och förståelsen måste gå bortom ordnivån.',
      'Kapitlet behandlar hur man analyserar en text och bedömer dess trovärdighet.',
    ],
    parts: [
      {
        heading: '1. Textens struktur',
        paragraphs: [
          'En längre text kan delas in i avsnitt med olika funktion, till exempel bakgrund, problem och lösning.',
          'Att kartlägga styckenas funktion gör det lättare att förstå hur resonemanget är uppbyggt.',
          'Övergångar mellan avsnitt visar hur författaren förflyttar sig mellan idéer.',
          'Rubriker och underrubriker ger ledtrådar om textens hierarki.',
        ],
      },
      {
        heading: '2. Perspektiv och röst',
        paragraphs: [
          'En text kan vara skriven ur ett tydligt perspektiv, till exempel en grupp eller en tidsepok.',
          'Vems röst som hörs och vems som saknas påverkar vilken bild texten ger.',
          'Berättarperspektiv i skönlitteratur styr vad läsaren får veta.',
          'Att identifiera perspektiv gör det möjligt att läsa kritiskt utan att avvisa texten.',
        ],
      },
      {
        heading: '3. Argumentationsanalys',
        paragraphs: [
          'I en argumenterande text ska påståenden, skäl och slutsats kunna identifieras.',
          'Retoriska grepp som upprepning, frågor och värdeladdade ord påverkar läsaren utöver sakskälen.',
          'Att skilja på sakliga belägg och känslomässiga appeller är centralt i analysen.',
          'En text kan vara övertygande utan att vara välgrundad, vilket analysen ska synliggöra.',
        ],
      },
      {
        heading: '4. Källkritik',
        paragraphs: [
          'Källkritik prövar vem som står bakom uppgiften, i vilket syfte den sprids och när den är gjord.',
          'Primärkällor är närmare händelsen än sekundärkällor som återberättar den.',
          'Att söka samma uppgift i oberoende källor ger bättre grund än en enda källa.',
          'Bilder och videor kan vara manipulerade och behöver granskas med samma skärpa som text.',
        ],
      },
    ],
    model: {
      title: 'Modell: textanalys',
      formula: 'struktur + perspektiv + argument + trovärdighet',
      symbols: [
        { symbol: 'perspektiv', meaning: 'utgångspunkten från vilken texten är skriven' },
        { symbol: 'primärkälla', meaning: 'källa nära händelsen eller originaldokumentet' },
        { symbol: 'retorik', meaning: 'språkliga grepp som påverkar läsaren' },
      ],
      note: 'Att förstå en text är inte samma sak som att hålla med den. Analysen ska beskriva innan den värderar.',
    },
    process: {
      title: 'Analysera en text',
      steps: [
        { label: '1. Läs hela texten', text: 'Läs utan att stanna vid detaljer för att få helheten.' },
        { label: '2. Kartlägg strukturen', text: 'Vilken funktion har varje avsnitt?' },
        { label: '3. Identifiera perspektivet', text: 'Vems röst hörs, och vems saknas?' },
        { label: '4. Analysera argumenten', text: 'Vilka påståenden stöds av vilka skäl?' },
        { label: '5. Bedöm trovärdigheten', text: 'Vem står bakom, och stöds uppgifterna av andra källor?' },
      ],
      note: 'Citera texten när du gör en tolkning. En analys utan stöd i texten blir en gissning.',
    },
    example: {
      title: 'Genomfört exempel: en debattartikel om kollektivtrafik',
      steps: [
        { label: '1. Helheten', text: 'Artikeln argumenterar för utökad busstrafik på landsbygden.' },
        { label: '2. Strukturen', text: 'Problem, orsak, förslag och bemötande av invändningar.' },
        { label: '3. Perspektivet', text: 'Författaren talar för boende utan bil, men arbetsgivarnas röst saknas.' },
        { label: '4. Argumenten', text: 'Statistik om resvanor används som belägg, känsloladdade exempel som stöd.' },
        { label: '5. Trovärdigheten', text: 'Uppgifterna stämmer med officiell statistik, men kostnaden diskuteras inte.' },
      ],
    },
    misconceptions: [
      { myth: 'En text har ett enda möjligt perspektiv.', correction: 'Samma händelse kan beskrivas ur flera perspektiv som ger olika bilder.' },
      { myth: 'En källa är trovärdig om den är välskriven.', correction: 'Trovärdighet bedöms utifrån avsändare, syfte, belägg och oberoende stöd.' },
      { myth: 'Retorik är ett tecken på att argumentet är svagt.', correction: 'Retorik finns i alla texter. Frågan är om den ersätter eller stöder sakskälen.' },
      { myth: 'Källkritik handlar bara om att kontrollera datum.', correction: 'Avsändare, syfte, belägg och oberoende källor är minst lika viktiga.' },
    ],
    exam: [
      'Kunna kartlägga en texts struktur.',
      'Kunna identifiera ett perspektiv i en text.',
      'Kunna skilja på påstående, skäl och slutsats.',
      'Kunna beskriva retoriska grepp i en text.',
      'Kunna bedöma en källas trovärdighet.',
      'Kunna motivera en tolkning med citat ur texten.',
    ],
    inquiry: 'Analysera en debattartikel på målspråket utifrån struktur, perspektiv och argument.',
    assessment:
      'Du visar att du kan området när du kan analysera en text och motivera din tolkning med stöd i texten.',
  },

  'skrivande-for-olika-syften': {
    title: 'Skrivande för olika syften',
    summary:
      'Kapitlet behandlar hur man skriver argumenterande, utredande och kreativa texter med passande struktur och stil.',
    concepts: ['argumenterande text', 'utredande text', 'kreativt skrivande', 'disposition', 'stil'],
    intro: [
      'Olika syften kräver olika textuppbyggnad. Den argumenterande texten vill övertyga, den utredande vill förklara.',
      'Kapitlet behandlar hur man väljer form och hur man håller en text sammanhängande.',
    ],
    parts: [
      {
        heading: '1. Argumenterande text',
        paragraphs: [
          'En argumenterande text inleder med en tydlig ståndpunkt.',
          'Därefter följer skäl med belägg, och minst ett motargument som bemöts.',
          'Avslutningen sammanfattar och förstärker ståndpunkten utan att upprepa allt.',
          'Ton och ordval ska vara sakliga. Värdeladdade ord försvagar trovärdigheten.',
        ],
      },
      {
        heading: '2. Utredande text',
        paragraphs: [
          'En utredande text redogör för olika sidor av en fråga utan att ta ställning.',
          'Frågeställningen ska vara tydlig och besvaras i avslutningen.',
          'Källor ska anges och skiljas från egna reflektioner.',
          'Strukturen bygger ofta på aspekter, till exempel orsaker, konsekvenser och åtgärder.',
        ],
      },
      {
        heading: '3. Kreativt skrivande',
        paragraphs: [
          'Berättande texter bygger på personer, miljö och handling, och tempus ska vara konsekvent.',
          'Dramaturgi handlar om uppbyggnad: inledning, konflikt och upplösning.',
          'Dialog kan föra handlingen framåt och visa personlighet utan att förklaras.',
          'Bildspråk och detaljer gör texten levande, men för många detaljer bromsar tempot.',
        ],
      },
      {
        heading: '4. Sammanhang och stil',
        paragraphs: [
          'Bindningsord och tydliga referenser gör texten sammanhängande.',
          'Stylval ska vara konsekvent: formellt språk blandas inte med talspråk utan avsikt.',
          'Variation i meningslängd gör texten lättare att läsa.',
          'Bearbetning i flera steg förbättrar både innehåll och språk.',
        ],
      },
    ],
    model: {
      title: 'Modell: argumenterande text',
      formula: 'ståndpunkt + skäl + bemött motargument + slutsats',
      symbols: [
        { symbol: 'belägg', meaning: 'fakta eller exempel som stöder ett skäl' },
        { symbol: 'bemötande', meaning: 'svar på ett motargument' },
        { symbol: 'dramaturgi', meaning: 'uppbyggnad av en berättelse' },
      ],
      note: 'Ett motargument som bemöts stärker texten. Ett motargument som ignoreras lämnar luckor.',
    },
    process: {
      title: 'Skriv en argumenterande text',
      steps: [
        { label: '1. Bestäm ståndpunkt', text: 'Vad vill du övertyga läsaren om?' },
        { label: '2. Välj skäl', text: 'Vilka två eller tre skäl är starkast?' },
        { label: '3. Skaffa belägg', text: 'Vilka fakta eller exempel stöder skälen?' },
        { label: '4. Bemöt motargumentet', text: 'Vilken är den starkaste invändningen, och hur svarar du?' },
        { label: '5. Bearbeta', text: 'Kontrollera struktur, sammanhang och stil.' },
      ],
      note: 'Skriv motargumentet ärligt. En svag halmgubbe övertygar ingen.',
    },
    example: {
      title: 'Genomfört exempel: argumenterande text om idrott',
      steps: [
        { label: '1. Ståndpunkten', text: 'Skolidrotten bör innehålla fler valbara aktiviteter.' },
        { label: '2. Skälen', text: 'Fler elever blir fysiskt aktiva och elever med olika förutsättningar kan delta.' },
        { label: '3. Beläggen', text: 'Studier visar att valmöjlighet ökar deltagandet.' },
        { label: '4. Motargumentet', text: 'Val kräver resurser. Bemötande: färre inköp av specialutrustning kan frigöra tid.' },
        { label: '5. Slutsatsen', text: 'Fler valbara aktiviteter ger bättre förutsättningar för alla elever.' },
      ],
    },
    misconceptions: [
      { myth: 'En argumenterande text ska bara presentera egna skäl.', correction: 'Att bemöta motargument gör texten mer övertygande och trovärdig.' },
      { myth: 'En utredande text ska avslutas med skribentens åsikt.', correction: 'Utredande texter redogör för frågan. Åsikten hör till argumenterande text.' },
      { myth: 'Kreativt skrivande kräver invecklat språk.', correction: 'Tydliga detaljer och trovärdiga personer är viktigare än komplicerade formuleringar.' },
      { myth: 'Stil spelar mindre roll än innehåll.', correction: 'Stil och struktur avgör om innehållet når läsaren.' },
    ],
    exam: [
      'Kunna skriva en argumenterande text med ståndpunkt och skäl.',
      'Kunna bemöta ett motargument i text.',
      'Kunna skriva en utredande text med tydlig frågeställning.',
      'Kunna använda källor i en utredande text.',
      'Kunna bygga en berättelse med inledning, konflikt och upplösning.',
      'Kunna bearbeta en text för sammanhang och stil.',
    ],
    inquiry: 'Skriv två korta texter om samma fråga, en argumenterande och en utredande, och jämför uppbyggnaden.',
    assessment:
      'Du visar att du kan området när du kan skriva en sammanhängande text som passar syftet och håller en konsekvent stil.',
  },

  'sprak-identitet-och-samhalle': {
    title: 'Språk, identitet och samhälle',
    summary:
      'Kapitlet behandlar hur språk formar identitet, vilken ställning målspråket har i världen och hur flerspråkighet påverkar individ och samhälle.',
    concepts: ['flerspråkighet', 'identitet', 'språkpolitik', 'dialekt', 'globalisering'],
    intro: [
      'Språk är både ett redskap för kommunikation och en del av människors identitet.',
      'Kapitlet behandlar språkets roll i samhället och hur flerspråkighet påverkar människor.',
    ],
    parts: [
      {
        heading: '1. Språk och identitet',
        paragraphs: [
          'Språkval signalerar tillhörighet, till exempel grupptillhörighet, generation eller region.',
          'Att byta språk i olika sammanhang är vanligt och kallas kodväxling.',
          'Flerspråkiga personer kan uppleva att olika språk förknippas med olika delar av identiteten.',
          'Språk kan också användas för att utesluta, vilket gör språkfrågor till maktfrågor.',
        ],
      },
      {
        heading: '2. Målspråkets ställning',
        paragraphs: [
          'Språk har olika status beroende på ekonomi, politik och historia.',
          'Engelska dominerar inom forskning och digital kommunikation, vilket påverkar andra språks villkor.',
          'Många språk talas av få personer och riskerar att försvinna när de inte förs vidare till barn.',
          'Språkpolitik handlar om vilka språk som lärs ut, används i myndigheter och skyddas.',
        ],
      },
      {
        heading: '3. Flerspråkighet',
        paragraphs: [
          'Flerspråkighet är vanligare i världen än enspråkighet.',
          'Flerspråkiga har ofta fördelar i att växla mellan perspektiv och att lära nya språk.',
          'Skolans språk kan skilja sig från hemmets, vilket påverkar lärande och identitet.',
          'Att värdera alla språk en elev har stärker både självkänsla och inlärning.',
        ],
      },
      {
        heading: '4. Språk i förändring',
        paragraphs: [
          'Språk förändras ständigt genom lånord, ny teknik och nya sociala praktiker.',
          'Digital kommunikation har skapat nya genrer med egna normer för korthet och ton.',
          'Purism, viljan att skydda ett språk från påverkan, förekommer i många länder.',
          'Språklig variation är inte ett tecken på förfall utan en del av språkets liv.',
        ],
      },
    ],
    model: {
      title: 'Modell: språkets roll',
      formula: 'kommunikation + identitet + makt + förändring',
      symbols: [
        { symbol: 'kodväxling', meaning: 'att växla mellan språk i samma samtal' },
        { symbol: 'språkpolitik', meaning: 'beslut om vilka språk som används och stöds i samhället' },
        { symbol: 'purism', meaning: 'strävan att skydda ett språk från yttre påverkan' },
      ],
      note: 'Språkfrågor är sällan bara språkliga. De handlar ofta om makt, resurser och tillhörighet.',
    },
    process: {
      title: 'Diskutera en språkfråga',
      steps: [
        { label: '1. Formulera frågan', text: 'Till exempel vilken roll engelska bör ha i undervisningen.' },
        { label: '2. Kartlägg intressen', text: 'Vilka grupper gynnas och vilka missgynnas?' },
        { label: '3. Samla exempel', text: 'Vilka konkreta situationer visar frågan?' },
        { label: '4. Väg argumenten', text: 'Vilka skäl väger tyngst, och varför?' },
        { label: '5. Formulera slutsats', text: 'Vad bör göras, och vilka invändningar finns?' },
      ],
      note: 'Språkdebatter blandar fakta och värderingar. Skilj på vad som är belagt och vad som är en ståndpunkt.',
    },
    example: {
      title: 'Genomfört exempel: engelska i högre utbildning',
      steps: [
        { label: '1. Frågan', text: 'Bör all undervisning på universitet ges på engelska?' },
        { label: '2. Intressena', text: 'Internationella studenter gynnas, medan vissa studenter får svårare att tillgodogöra sig innehållet.' },
        { label: '3. Exemplen', text: 'Kurslitteratur på engelska men seminarier på svenska.' },
        { label: '4. Argumenten', text: 'Internationalisering vägs mot förståelse och språklig utveckling.' },
        { label: '5. Slutsatsen', text: 'Blandade lösningar kan vara rimligare än ett generellt beslut.' },
      ],
    },
    misconceptions: [
      { myth: 'Flerspråkighet förvirrar barns språkutveckling.', correction: 'Flerspråkighet är normal och ger oftast fördelar, förutsatt att språken får stöd.' },
      { myth: 'Ett språk blir sämre av att låna ord.', correction: 'Lånord är ett normalt inslag i språkförändring och tecken på kontakt, inte förfall.' },
      { myth: 'Språkfrågor är enbart kulturella.', correction: 'De handlar också om ekonomi, makt och tillgång till samhällsservice.' },
      { myth: 'Dialekt är felaktigt språk.', correction: 'Dialekt är en variant med egna mönster, inte en felaktig version av standardspråket.' },
    ],
    exam: [
      'Kunna förklara hur språk kan signalera identitet.',
      'Kunna beskriva vad kodväxling innebär.',
      'Kunna redogöra för målspråkets ställning i världen.',
      'Kunna förklara vad språkpolitik är.',
      'Kunna diskutera fördelar och utmaningar med flerspråkighet.',
      'Kunna argumentera i en språkfråga med belägg och invändningar.',
    ],
    inquiry: 'Undersök hur ett språk används i din närmiljö och diskutera vad det säger om identitet och samhälle.',
    assessment:
      'Du visar att du kan området när du kan diskutera språkets roll i samhället med belägg och nyanserade argument.',
  },
};

export const modernaSprak4Chapters = Object.entries(modernaSprak4).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
