// Samhällsvetenskapliga programmet – Geografi 1 och Samhällskunskap 3 (Gy25).

export const geografi1 = {
  'jordens-system-och-klimat': {
    title: 'Jordens system och klimat',
    summary:
      'Kapitlet behandlar jordens klimat- och ekosystem, klimatzoner, väder och hur människan påverkar systemen.',
    concepts: ['klimatzon', 'ekosystem', 'klimatfaktor', 'växthuseffekt', 'naturgeografi'],
    intro: [
      'Jordens system hänger samman: atmosfär, hydrosfär, biosfär och litosfär påverkar varandra.',
      'Kapitlet behandlar klimatets uppbyggnad och människans påverkan på systemen.',
    ],
    parts: [
      {
        heading: '1. Klimatfaktorer',
        paragraphs: [
          'Breddgrad, höjd över havet, havsströmmar och närhet till hav avgör klimatet på en plats.',
          'Klimatet beskrivs med medelvärden och variationer över lång tid, medan väder är kortvarigt.',
          'Klimatzoner ger en förenklad bild av globala mönster.',
        ],
      },
      {
        heading: '2. Växthuseffekten',
        paragraphs: [
          'Växthusgaser håller kvar värme i atmosfären och gör jorden beboelig.',
          'Utsläpp från förbränning och markanvändning förstärker effekten.',
          'Klimatförändringar märks i temperatur, nederbörd och extrema väderhändelser.',
        ],
      },
      {
        heading: '3. Ekosystem',
        paragraphs: [
          'Ekosystem består av samspel mellan levande organismer och deras miljö.',
          'Klimat och mark avgör vilka ekosystem som kan finnas på en plats.',
          'Biologisk mångfald påverkar ekosystemens motståndskraft.',
        ],
      },
      {
        heading: '4. Människa och miljö',
        paragraphs: [
          'Jordbruk, skogsbruk och urbanisering förändrar mark och vattenflöden.',
          'Miljöpåverkan är ojämnt fördelad mellan regioner.',
          'Anpassning och utsläppsminskning är två skilda strategier i klimatarbetet.',
        ],
      },
    ],
    model: {
      title: 'Modell: klimatsystemet',
      formula: 'solenergi + atmosfär + hav + mark → klimat',
      symbols: [
        { symbol: 'klimatzon', meaning: 'område med likartat klimat' },
        { symbol: 'växthuseffekt', meaning: 'gasers förmåga att hålla kvar värme' },
        { symbol: 'ekosystem', meaning: 'samspel mellan organismer och miljö' },
      ],
      note: 'Klimat och väder skiljer sig i tidsskala. En kall vinter motsäger inte en uppvärmningstrend.',
    },
    process: {
      title: 'Analysera klimatet på en plats',
      steps: [
        { label: '1. Bestäm läget', text: 'Breddgrad, höjd och avstånd till hav.' },
        { label: '2. Läs klimatdata', text: 'Temperatur och nederbörd över året.' },
        { label: '3. Identifiera zonen', text: 'Vilken klimatzon stämmer med data?' },
        { label: '4. Förklara avvikelser', text: 'Vad gör platsen annorlunda?' },
        { label: '5. Bedöm påverkan', text: 'Hur påverkar klimatet människor och natur?' },
      ],
      note: 'Jämför data med zonen. Avvikelserna förklarar mer än medelvärdena.',
    },
    example: {
      title: 'Genomfört exempel: klimat vid en kuststad',
      steps: [
        { label: '1. Läget', text: 'Staden ligger på 60 grader nordlig bredd vid havet.' },
        { label: '2. Datan', text: 'Milda vintrar och svala somrar med jämn nederbörd.' },
        { label: '3. Zonen', text: 'Tempererat klimat med marina drag.' },
        { label: '4. Avvikelsen', text: 'Havsströmmar värmer kusten mer än inlandet.' },
        { label: '5. Påverkan', text: 'Lång växtsäsong men risk för stormar och erosion.' },
      ],
    },
    misconceptions: [
      { myth: 'Klimat och väder är samma sak.', correction: 'Väder är kortvarigt, klimat är mönster över lång tid.' },
      { myth: 'Växthuseffekten är skapad av människan.', correction: 'Den är naturlig men förstärks av utsläpp.' },
      { myth: 'Klimatet är detsamma inom en klimatzon.', correction: 'Höjd, hav och vind ger stora lokala skillnader.' },
      { myth: 'Ekosystem påverkas bara av temperatur.', correction: 'Nederbörd, mark och mänsklig markanvändning spelar också roll.' },
    ],
    exam: [
      'Kunna redogöra för faktorer som påverkar klimatet.',
      'Kunna skilja på väder och klimat.',
      'Kunna förklara växthuseffektens uppbyggnad.',
      'Kunna beskriva vad ett ekosystem är.',
      'Kunna ge exempel på mänsklig påverkan på jordens system.',
      'Kunna motivera skillnaden mellan anpassning och utsläppsminskning.',
    ],
    inquiry: 'Analysera klimatdata för en plats och förklara avvikelser från klimatzonen.',
    assessment:
      'Du visar att du kan området när du kan förklara klimat och ekosystem utifrån geografiska faktorer.',
  },

  'befolkning-och-migration': {
    title: 'Befolkning och migration',
    summary:
      'Kapitlet behandlar befolkningsutveckling, åldersstruktur, urbanisering och orsaker till migration.',
    concepts: ['befolkningspyramid', 'urbanisering', 'push-pull', 'demografisk transition', 'migration'],
    intro: [
      'Befolkningens storlek och sammansättning påverkar samhällets behov av skola, vård och arbete.',
      'Kapitlet behandlar befolkningsförändringar och migration.',
    ],
    parts: [
      {
        heading: '1. Befolkningsdata',
        paragraphs: [
          'Befolkningspyramider visar ålders- och könsfördelning.',
          'Födelsetal, dödstal och medellivslängd beskriver förändring över tid.',
          'Den demografiska transitionen förklarar hur befolkningar växer och sedan stabiliseras.',
        ],
      },
      {
        heading: '2. Urbanisering',
        paragraphs: [
          'Urbanisering innebär att en växande andel bor i städer.',
          'Städer erbjuder arbete och service men ställer krav på bostäder och infrastruktur.',
          'Splittrad bebyggelse ökar transportbehov och markanvändning.',
        ],
      },
      {
        heading: '3. Migration',
        paragraphs: [
          'Push-faktorer driver människor från en plats, pull-faktorer drar dem till en annan.',
          'Arbete, konflikt, klimat och familj är vanliga orsaker.',
          'Migration påverkar både ursprungs- och destinationsområden.',
        ],
      },
      {
        heading: '4. Konsekvenser',
        paragraphs: [
          'Åldrande befolkning ökar behovet av vård och minskar arbetskraften.',
          'Ung befolkning kräver utbildning och arbetstillfällen.',
          'Befolkningsprognoser är osäkra eftersom de bygger på antaganden.',
        ],
      },
    ],
    model: {
      title: 'Modell: befolkningsförändring',
      formula: 'födda − döda + invandring − utvandring',
      symbols: [
        { symbol: 'demografisk transition', meaning: 'modell för befolkningens utveckling i fyra faser' },
        { symbol: 'push-faktor', meaning: 'förhållande som driver människor bort' },
        { symbol: 'åldersstruktur', meaning: 'fördelning av befolkningen efter ålder' },
      ],
      note: 'Prognoser är antaganden, inte fakta. Osäkerheten växer med tidshorisonten.',
    },
    process: {
      title: 'Analysera en befolkningsförändring',
      steps: [
        { label: '1. Läs statistiken', text: 'Födelsetal, dödstal och migration.' },
        { label: '2. Studera åldersstrukturen', text: 'Hur ser pyramiden ut?' },
        { label: '3. Bestäm fasen', text: 'Var i transitionen befinner sig området?' },
        { label: '4. Identifiera orsaker', text: 'Vilka push- och pull-faktorer finns?' },
        { label: '5. Bedöm konsekvenser', text: 'Vad betyder det för service och arbetsmarknad?' },
      ],
      note: 'Jämför områden med varandra. Skillnader förklarar mer än enskilda siffror.',
    },
    example: {
      title: 'Genomfört exempel: avfolkning i en inlandskommun',
      steps: [
        { label: '1. Statistiken', text: 'Fler dör än föds och ungdomar flyttar ut.' },
        { label: '2. Åldersstrukturen', text: 'Pyramiden är topptung med få unga.' },
        { label: '3. Fasen', text: 'Kommunen befinner sig i en sen fas med minskande befolkning.' },
        { label: '4. Orsakerna', text: 'Få arbetstillfällen och längre avstånd till utbildning.' },
        { label: '5. Konsekvenserna', text: 'Skolan hotas och äldreomsorgen behöver mer resurser.' },
      ],
    },
    misconceptions: [
      { myth: 'Befolkningstillväxt beror bara på födelsetal.', correction: 'Migration påverkar minst lika mycket i många områden.' },
      { myth: 'Urbanisering innebär att landsbygden töms helt.', correction: 'Både städer och landsbygd förändras, men ojämnt.' },
      { myth: 'Migration är alltid frivillig.', correction: 'Konflikt och katastrofer tvingar människor.' },
      { myth: 'Befolkningsprognoser är exakta.', correction: 'De bygger på antaganden om framtida beteende.' },
    ],
    exam: [
      'Kunna tolka en befolkningspyramid.',
      'Kunna förklara den demografiska transitionens faser.',
      'Kunna redogöra för orsaker till urbanisering.',
      'Kunna skilja på push- och pull-faktorer.',
      'Kunna beskriva konsekvenser av en åldrande befolkning.',
      'Kunna motivera varför prognoser är osäkra.',
    ],
    inquiry: 'Jämför befolkningsstatistik för två områden och förklara skillnaderna.',
    assessment:
      'Du visar att du kan området när du kan analysera befolkningsutveckling och migration.',
  },

  'resurser-och-hallbarhet': {
    title: 'Resurser och hållbarhet',
    summary:
      'Kapitlet behandlar naturresurser, förnybara och ändliga resurser samt hur resursanvändning kan bli hållbar.',
    concepts: ['naturresurs', 'förnybar', 'ändlig', 'ekologiskt fotavtryck', 'resurskonflikt'],
    intro: [
      'Tillgången till resurser skiljer sig mellan regioner och påverkar ekonomi och makt.',
      'Kapitlet behandlar resursanvändning ur ett hållbarhetsperspektiv.',
    ],
    parts: [
      {
        heading: '1. Resurstyper',
        paragraphs: [
          'Förnybara resurser kan återbildas om de används inom sin gräns.',
          'Ändliga resurser som mineraler kan bara användas en gång.',
          'Förnybarhet garanterar inte hållbarhet om uttaget är för stort.',
        ],
      },
      {
        heading: '2. Användning',
        paragraphs: [
          'Energi, vatten, mark och mineraler används i olika grad i olika länder.',
          'Ekologiskt fotavtryck visar hur stor yta som krävs för en befolknings konsumtion.',
          'Effektivisering kan minska resursbehovet per producerad enhet.',
        ],
      },
      {
        heading: '3. Konflikter',
        paragraphs: [
          'Vatten, jordbruksmark och mineraler kan ge upphov till konflikter.',
          'Resursrikedom leder inte automatiskt till välstånd.',
          'Lokala intressen krockar ofta med nationella och globala behov.',
        ],
      },
      {
        heading: '4. Hållbar förvaltning',
        paragraphs: [
          'Hållbar förvaltning kräver kunskap om hur mycket som kan uttas.',
          'Cirkulära flöden minskar behovet av ny råvara.',
          'Internationella avtal sätter ramar men kräver genomförande lokalt.',
        ],
      },
    ],
    model: {
      title: 'Modell: hållbart uttag',
      formula: 'uttag ≤ återbildning',
      symbols: [
        { symbol: 'ekologiskt fotavtryck', meaning: 'yta som krävs för en befolknings konsumtion' },
        { symbol: 'ändlig resurs', meaning: 'resurs som inte kan återbildas' },
        { symbol: 'resurskonflikt', meaning: 'konflikt om tillgång till resurser' },
      ],
      note: 'Förnybar betyder inte oändlig. Uttaget måste rymmas inom återbildningen.',
    },
    process: {
      title: 'Bedöm resursanvändningen i ett område',
      steps: [
        { label: '1. Kartlägg resurserna', text: 'Vilka resurser används och till vad?' },
        { label: '2. Bedöm förnybarheten', text: 'Kan de återbildas och hur snabbt?' },
        { label: '3. Beräkna uttaget', text: 'Hur mycket används per år?' },
        { label: '4. Jämför med gränsen', text: 'Ligger uttaget inom återbildningen?' },
        { label: '5. Föreslå åtgärder', text: 'Hur kan användningen bli hållbar?' },
      ],
      note: 'Jämför uttag med återbildning, inte med dagens efterfrågan.',
    },
    example: {
      title: 'Genomfört exempel: grundvatten i ett jordbruksområde',
      steps: [
        { label: '1. Resursen', text: 'Grundvatten används för bevattning.' },
        { label: '2. Förnybarheten', text: 'Vattnet fylls på långsamt under regnsäsongen.' },
        { label: '3. Uttaget', text: 'Bevattningen överstiger påfyllningen under torrår.' },
        { label: '4. Jämförelsen', text: 'Nivåerna sjunker och brunnar riskerar att sina.' },
        { label: '5. Åtgärden', text: 'Bevattningstak och effektivare teknik införs.' },
      ],
    },
    misconceptions: [
      { myth: 'Förnybara resurser kan användas obegränsat.', correction: 'Uttaget måste rymmas inom återbildningen.' },
      { myth: 'Resursrikedom ger automatiskt välstånd.', correction: 'Förvaltning och institutioner avgör utfallet.' },
      { myth: 'Resursproblem är lokala.', correction: 'Handel gör att konsumtion påverkar resurser globalt.' },
      { myth: 'Effektivisering löser alla resursproblem.', correction: 'Lägre kostnad kan öka den totala konsumtionen.' },
    ],
    exam: [
      'Kunna skilja på förnybara och ändliga resurser.',
      'Kunna förklara vad ekologiskt fotavtryck visar.',
      'Kunna ge exempel på resurskonflikter.',
      'Kunna beskriva vad hållbart uttag innebär.',
      'Kunna analysera en resursanvändning mot sin gräns.',
      'Kunna motivera åtgärder för hållbar förvaltning.',
    ],
    inquiry: 'Analysera en resurs i din närhet och bedöm om användningen är hållbar.',
    assessment:
      'Du visar att du kan området när du kan bedöma resursanvändning ur hållbarhetssynpunkt.',
  },

  'kartor-och-geografiska-metoder': {
    title: 'Kartor och geografiska metoder',
    summary:
      'Kapitlet behandlar kartor, skalor, projektioner, GIS och hur geografiska data samlas in och tolkas.',
    concepts: ['karta', 'skala', 'projektion', 'GIS', 'geografisk data'],
    intro: [
      'Kartor är förenklade modeller av verkligheten och påverkar vad vi ser.',
      'Kapitlet behandlar kartor och metoder för geografisk analys.',
    ],
    parts: [
      {
        heading: '1. Kartans grunder',
        paragraphs: [
          'Skalan anger förhållandet mellan karta och verklighet.',
          'Symboler, färger och höjdkurvor förmedlar information.',
          'Teckenförklaringen är avgörande för att kunna läsa kartan rätt.',
        ],
      },
      {
        heading: '2. Projektioner',
        paragraphs: [
          'En projektion överför jordens sfär till ett plant underlag.',
          'Alla projektioner ger någon form av distortion i yta, form eller avstånd.',
          'Valet av projektion ska styras av kartans syfte.',
        ],
      },
      {
        heading: '3. GIS',
        paragraphs: [
          'GIS kombinerar kartdata med information i lager.',
          'Analyser kan visa samband mellan till exempel befolkning och service.',
          'Datakvalitet och skalnivå påverkar resultatet.',
        ],
      },
      {
        heading: '4. Metoder',
        paragraphs: [
          'Fältstudier, mätningar och intervjuer ger egen data.',
          'Statistik och register ger underlag för jämförelser.',
          'Källkritik krävs även för kartor och statistik.',
        ],
      },
    ],
    model: {
      title: 'Modell: kartan',
      formula: 'skala + projektion + symboler + syfte',
      symbols: [
        { symbol: 'projektion', meaning: 'metod att avbilda jordytan på plan yta' },
        { symbol: 'GIS', meaning: 'program för analys av geografiska data' },
        { symbol: 'skala', meaning: 'förhållande mellan karta och verklighet' },
      ],
      note: 'Fråga alltid vad kartan utelämnar. Alla kartor gör ett urval.',
    },
    process: {
      title: 'Genomför en geografisk analys',
      steps: [
        { label: '1. Formulera frågan', text: 'Vad ska undersökas?' },
        { label: '2. Välj data', text: 'Vilka kartor och statistik behövs?' },
        { label: '3. Kontrollera kvaliteten', text: 'Skala, år och avgränsning.' },
        { label: '4. Analysera', text: 'Jämför lager och mönster.' },
        { label: '5. Redovisa', text: 'Karta, slutsats och osäkerhet.' },
      ],
      note: 'Kontrollera vilket år datan gäller. Gamla data kan ge fel slutsatser.',
    },
    example: {
      title: 'Genomfört exempel: tillgång till service',
      steps: [
        { label: '1. Frågan', text: 'Hur långt har invånarna till närmaste vårdcentral?' },
        { label: '2. Datan', text: 'Befolkningsdata och vårdcentralernas läge.' },
        { label: '3. Kvaliteten', text: 'Data är från samma år och samma områdesindelning.' },
        { label: '4. Analysen', text: 'Lager kombineras och avstånd beräknas.' },
        { label: '5. Redovisningen', text: 'Kartan visar områden med mer än 20 minuters restid.' },
      ],
    },
    misconceptions: [
      { myth: 'En karta visar verkligheten exakt.', correction: 'Kartor är förenklade modeller med urval.' },
      { myth: 'Alla projektioner visar ytor korrekt.', correction: 'Varje projektion ger distortion någonstans.' },
      { myth: 'GIS ger automatiskt korrekta svar.', correction: 'Resultatet beror på datans kvalitet och analysval.' },
      { myth: 'Statistik är objektiv.', correction: 'Avgränsning och insamling påverkar resultatet.' },
    ],
    exam: [
      'Kunna läsa en karta med skala och teckenförklaring.',
      'Kunna förklara vad en projektion innebär.',
      'Kunna beskriva hur GIS används i analys.',
      'Kunna ge exempel på geografiska metoder.',
      'Kunna bedöma kvaliteten i geografisk data.',
      'Kunna motivera val av karta för ett syfte.',
    ],
    inquiry: 'Gör en enkel GIS-analys och redovisa resultatet med karta och slutsats.',
    assessment:
      'Du visar att du kan området när du kan använda kartor och geografiska metoder för analys.',
  },
};

export const samhallskunskap3 = {
  'politiska-system-och-demokrati': {
    title: 'Politiska system och demokrati',
    summary:
      'Kapitlet behandlar demokratins former, det svenska politiska systemet och hur politiskt inflytande kan utövas.',
    concepts: ['demokrati', 'representativitet', 'maktdelning', 'förvaltning', 'politiskt deltagande'],
    intro: [
      'Politiska system fördelar makt och fattar beslut som gäller alla.',
      'Kapitlet behandlar demokratins villkor och det svenska systemets uppbyggnad.',
    ],
    parts: [
      {
        heading: '1. Demokratimodeller',
        paragraphs: [
          'Representativ demokrati bygger på valda företrädare, direkt demokrati på folkomröstningar.',
          'Majoritetsprincipen vägs mot minoritetsskydd.',
          'Rättsstatens principer begränsar vad majoriteten får besluta.',
        ],
      },
      {
        heading: '2. Det svenska systemet',
        paragraphs: [
          'Riksdagen stiftar lagar, regeringen styr och domstolarna dömer.',
          'Förvaltningen genomför politiska beslut enligt lag.',
          'Grundlagarna skyddar yttrandefrihet och rättssäkerhet.',
        ],
      },
      {
        heading: '3. Inflytande',
        paragraphs: [
          'Väljare, partier och intresseorganisationer påverkar besluten.',
          'Remissvar och medborgarförslag ger andra vägar till inflytande.',
          'Vem som deltar påverkar vilka frågor som prioriteras.',
        ],
      },
      {
        heading: '4. Utmaningar',
        paragraphs: [
          'Desinformation och polarisering försvårar samtalet.',
          'Lågt valdeltagande i vissa grupper snedvrider representationen.',
          'Demokrati kräver ständigt underhåll av institutioner och normer.',
        ],
      },
    ],
    model: {
      title: 'Modell: demokratins kedja',
      formula: 'medborgare → val → beslut → förvaltning → prövning',
      symbols: [
        { symbol: 'representativitet', meaning: 'att valda företrädare speglar väljarna' },
        { symbol: 'rättsstat', meaning: 'att makt utövas enligt lag' },
        { symbol: 'maktdelning', meaning: 'att makt fördelas mellan organ' },
      ],
      note: 'Demokrati är mer än val. Rättssäkerhet och minoritetsskydd är lika centrala.',
    },
    process: {
      title: 'Analysera ett demokratiskt problem',
      steps: [
        { label: '1. Beskriv beslutet', text: 'Vem fattar och på vilken grund?' },
        { label: '2. Kontrollera lagstödet', text: 'Finns stöd i lag och grundlag?' },
        { label: '3. Bedöm inflytandet', text: 'Vilka har kunnat påverka?' },
        { label: '4. Bedöm konsekvenserna', text: 'Vem gynnas och vem drabbas?' },
        { label: '5. Föreslå förbättring', text: 'Hur kan inflytandet breddas?' },
      ],
      note: 'Fråga vilka som inte hördes. Tystnaden är en del av analysen.',
    },
    example: {
      title: 'Genomfört exempel: beslut om skolnedläggning',
      steps: [
        { label: '1. Beslutet', text: 'Kommunfullmäktige beslutar att lägga ned en skola.' },
        { label: '2. Lagstödet', text: 'Beslutet ligger inom kommunens ansvarsområde.' },
        { label: '3. Inflytandet', text: 'Föräldrar har lämnat synpunkter men sent i processen.' },
        { label: '4. Konsekvenserna', text: 'Längre skolväg för barn i ytterområdena.' },
        { label: '5. Förbättringen', text: 'Tidigare dialog och bättre underlag föreslås.' },
      ],
    },
    misconceptions: [
      { myth: 'Demokrati betyder att majoriteten alltid bestämmer.', correction: 'Minoritetsskydd och rättsstat sätter gränser för majoriteten.' },
      { myth: 'Förvaltningen är politiskt neutral i praktiken.', correction: 'Den ska vara saklig men påverkar genom tolkning och prioriteringar.' },
      { myth: 'Ett val räcker för att demokratin ska fungera.', correction: 'Demokrati kräver löpande deltagande och granskning.' },
      { myth: 'Alla grupper deltar på lika villkor.', correction: 'Valdeltagande skiljer sig mellan grupper och påverkar representationen.' },
    ],
    exam: [
      'Kunna skilja på representativ och direkt demokrati.',
      'Kunna redogöra för riksdagens, regeringens och domstolarnas roller.',
      'Kunna beskriva hur medborgare kan påverka beslut.',
      'Kunna förklara vad rättsstatens principer innebär.',
      'Kunna ge exempel på demokratins utmaningar.',
      'Kunna motivera varför minoritetsskydd behövs.',
    ],
    inquiry: 'Analysera ett kommunalt beslut och bedöm hur inflytandet fungerade.',
    assessment:
      'Du visar att du kan området när du kan analysera politiska beslut och demokratins villkor.',
  },

  'ekonomi-och-valfard': {
    title: 'Ekonomi och välfärd',
    summary:
      'Kapitlet behandlar samhällsekonomins grunder, välfärdens finansiering och konflikten mellan olika ekonomiska mål.',
    concepts: ['BNP', 'skattefinansiering', 'omfördelning', 'konjunktur', 'incitament'],
    intro: [
      'Samhällsekonomin fördelar resurser mellan individer och verksamheter.',
      'Kapitlet behandlar välfärdens finansiering och ekonomiska målkonflikter.',
    ],
    parts: [
      {
        heading: '1. Ekonomiska mått',
        paragraphs: [
          'BNP mäter produktionens värde men säger lite om fördelning.',
          'Arbetslöshet, inflation och tillväxt används för att beskriva ekonomin.',
          'Måttens avgränsning påverkar vad de kan visa.',
        ],
      },
      {
        heading: '2. Välfärdens finansiering',
        paragraphs: [
          'Skatter finansierar skola, vård och omsorg.',
          'Försäkringar och avgifter kompletterar skattefinansieringen.',
          'Omfördelning minskar skillnader men påverkar incitament.',
        ],
      },
      {
        heading: '3. Målkonflikter',
        paragraphs: [
          'Effektivitet och jämlikhet kan dra i olika riktningar.',
          'Kortsiktiga satsningar kan ge långsiktiga kostnader.',
          'Politiska val handlar om prioriteringar mellan mål.',
        ],
      },
      {
        heading: '4. Offentlig sektor',
        paragraphs: [
          'Offentlig sektor producerar tjänster som marknaden inte löser.',
          'Upphandling och styrning påverkar kvalitet och kostnad.',
          'Demografiska förändringar pressar välfärdens finansiering.',
        ],
      },
    ],
    model: {
      title: 'Modell: välfärdens finansiering',
      formula: 'skatt + avgift + försäkring = välfärd',
      symbols: [
        { symbol: 'omfördelning', meaning: 'att resurser flyttas mellan grupper' },
        { symbol: 'incitament', meaning: 'drivkraft att arbeta, spara eller investera' },
        { symbol: 'konjunktur', meaning: 'svängningar i den ekonomiska aktiviteten' },
      ],
      note: 'Varje finansieringsform har kostnader utöver pengarna: incitament, administration och legitimitet.',
    },
    process: {
      title: 'Analysera ett välfärdspolitiskt förslag',
      steps: [
        { label: '1. Beskriv förslaget', text: 'Vad ska förändras och för vem?' },
        { label: '2. Beräkna kostnaden', text: 'Vem betalar och hur mycket?' },
        { label: '3. Bedöm fördelningseffekterna', text: 'Vilka grupper gynnas?' },
        { label: '4. Bedöm incitamenten', text: 'Hur påverkas beteenden?' },
        { label: '5. Väg samman', text: 'Vilka mål uppnås och vilka offras?' },
      ],
      note: 'Följ pengarna. Den som betalar och den som får är sällan samma person.',
    },
    example: {
      title: 'Genomfört exempel: avgiftsfri kollektivtrafik',
      steps: [
        { label: '1. Förslaget', text: 'All kollektivtrafik ska bli avgiftsfri.' },
        { label: '2. Kostnaden', text: 'Biljettintäkterna måste ersättas med skattemedel.' },
        { label: '3. Fördelningen', text: 'Låginkomsttagare och unga gynnas mest.' },
        { label: '4. Incitamenten', text: 'Fler reser kollektivt men kapaciteten kan brista.' },
        { label: '5. Avvägningen', text: 'Miljömål uppnås men resurser tas från andra områden.' },
      ],
    },
    misconceptions: [
      { myth: 'BNP visar hur bra människor har det.', correction: 'BNP mäter produktion, inte fördelning eller livskvalitet.' },
      { myth: 'Skatter är bara en kostnad.', correction: 'De finansierar tjänster och omfördelning som påverkar samhället.' },
      { myth: 'Det finns alltid en lösning utan målkonflikt.', correction: 'Politiska beslut innebär prioriteringar mellan mål.' },
      { myth: 'Offentlig sektor kan inte effektiviseras.', correction: 'Styrning och upphandling påverkar både kvalitet och kostnad.' },
    ],
    exam: [
      'Kunna förklara vad BNP mäter och inte mäter.',
      'Kunna redogöra för hur välfärden finansieras.',
      'Kunna ge exempel på målkonflikter i ekonomisk politik.',
      'Kunna förklara vad omfördelning innebär.',
      'Kunna beskriva offentlig sektors roll.',
      'Kunna motivera ett ställningstagande i en välfärdsfråga.',
    ],
    inquiry: 'Analysera ett välfärdspolitiskt förslag utifrån kostnad, fördelning och målkonflikt.',
    assessment:
      'Du visar att du kan området när du kan analysera ekonomiska förslag och välfärdens finansiering.',
  },

  'internationella-relationer': {
    title: 'Internationella relationer',
    summary:
      'Kapitlet behandlar internationellt samarbete, konflikter, globalisering och hur stater och organisationer samverkar.',
    concepts: ['suveränitet', 'internationell organisation', 'globalisering', 'konflikt', 'sanktion'],
    intro: [
      'Stater är självständiga men beroende av varandra genom handel, miljö och säkerhet.',
      'Kapitlet behandlar internationellt samarbete och konflikthantering.',
    ],
    parts: [
      {
        heading: '1. Suveränitet och samarbete',
        paragraphs: [
          'Suveränitet innebär att en stat bestämmer inom sitt territorium.',
          'Internationella organisationer begränsar suveräniteten genom avtal och regler.',
          'FN, EU och regionala organisationer har olika mandat och styrka.',
        ],
      },
      {
        heading: '2. Konflikter',
        paragraphs: [
          'Konflikter kan handla om territorium, resurser, identitet eller makt.',
          'Diplomati, sanktioner och fredsinsatser är vanliga medel.',
          'Humanitär rätt sätter gränser för hur krig får föras.',
        ],
      },
      {
        heading: '3. Globalisering',
        paragraphs: [
          'Handel, kapital och information rör sig över gränser.',
          'Globalisering skapar tillväxt men också beroenden och ojämlikhet.',
          'Internationella värdekedjor gör ansvar svårt att placera.',
        ],
      },
      {
        heading: '4. Globala frågor',
        paragraphs: [
          'Klimat, migration och pandemier kräver samordning mellan stater.',
          'Avtal utan sanktioner är svåra att genomdriva.',
          'Länder har olika förmåga och vilja att bidra.',
        ],
      },
    ],
    model: {
      title: 'Modell: internationellt samarbete',
      formula: 'intresse + avtal + organisation + genomförande',
      symbols: [
        { symbol: 'suveränitet', meaning: 'statens rätt att bestämma inom sitt territorium' },
        { symbol: 'sanktion', meaning: 'åtgärd för att tvinga en stat att ändra beteende' },
        { symbol: 'globalisering', meaning: 'ökad sammankoppling över gränser' },
      ],
      note: 'Avtal utan genomförandemekanism förändrar sällan beteenden i praktiken.',
    },
    process: {
      title: 'Analysera en internationell fråga',
      steps: [
        { label: '1. Identifiera parterna', text: 'Vilka stater och organisationer berörs?' },
        { label: '2. Kartlägg intressena', text: 'Vad vill varje part uppnå?' },
        { label: '3. Granska regelverket', text: 'Vilka avtal och organ gäller?' },
        { label: '4. Bedöm genomförandet', text: 'Finns medel att upprätthålla besluten?' },
        { label: '5. Slutsats', text: 'Vad förklarar utfallet?' },
      ],
      note: 'Skilj på vad som är beslutat och vad som faktiskt genomförs.',
    },
    example: {
      title: 'Genomfört exempel: klimatavtal',
      steps: [
        { label: '1. Parterna', text: 'Stater möts i en global förhandling.' },
        { label: '2. Intressena', text: 'Rika länder vill breda åtaganden, fattiga vill ha finansiering.' },
        { label: '3. Regelverket', text: 'Avtalet bygger på nationella åtaganden.' },
        { label: '4. Genomförandet', text: 'Uppföljningen är svag och sanktioner saknas.' },
        { label: '5. Slutsatsen', text: 'Avtalet skapar riktning men genomförandet är osäkert.' },
      ],
    },
    misconceptions: [
      { myth: 'FN kan tvinga stater att följa beslut.', correction: 'FN har begränsade medel och är beroende av medlemsstaterna.' },
      { myth: 'Globalisering gynnar alla länder lika.', correction: 'Effekterna skiljer sig kraftigt mellan regioner och grupper.' },
      { myth: 'Suveränitet betyder att stater aldrig samarbetar.', correction: 'Suveränitet och samarbete kombineras genom avtal.' },
      { myth: 'Internationell rätt saknar betydelse.', correction: 'Den påverkar handel, krigföring och mänskliga rättigheter.' },
    ],
    exam: [
      'Kunna förklara vad suveränitet innebär.',
      'Kunna redogöra för FN:s och EU:s roller.',
      'Kunna ge exempel på konflikthanteringens medel.',
      'Kunna beskriva globaliseringens effekter.',
      'Kunna analysera varför internationella avtal är svåra att genomdriva.',
      'Kunna motivera en bedömning av en internationell fråga.',
    ],
    inquiry: 'Analysera en internationell fråga och redovisa parter, intressen och genomförande.',
    assessment:
      'Du visar att du kan området när du kan analysera internationellt samarbete och konflikter.',
  },

  'samhallsvetenskaplig-metod': {
    title: 'Samhällsvetenskaplig metod',
    summary:
      'Kapitlet behandlar hur samhällsvetenskapliga undersökningar planeras, genomförs och granskas kritiskt.',
    concepts: ['metod', 'validitet', 'reliabilitet', 'urval', 'orsakssamband'],
    intro: [
      'Samhällsvetenskap studerar människor och samhällen med systematiska metoder.',
      'Kapitlet behandlar metodval, genomförande och kritisk granskning.',
    ],
    parts: [
      {
        heading: '1. Metodval',
        paragraphs: [
          'Kvantitativa metoder mäter och jämför med siffror.',
          'Kvalitativa metoder undersöker innebörder genom intervjuer och observationer.',
          'Metoden ska passa frågan, inte tvärtom.',
        ],
      },
      {
        heading: '2. Urval',
        paragraphs: [
          'Urvalet avgör vilka slutsatser som kan dras om en större grupp.',
          'Slumpmässiga urval ger bättre representativitet än bekvämlighetsurval.',
          'Bortfall kan snedvrida resultatet.',
        ],
      },
      {
        heading: '3. Kvalitet',
        paragraphs: [
          'Validitet innebär att undersökningen mäter det den avser att mäta.',
          'Reliabilitet innebär att resultatet blir detsamma vid upprepning.',
          'Felkällor ska redovisas, inte döljas.',
        ],
      },
      {
        heading: '4. Orsak och verkan',
        paragraphs: [
          'Ett samband är inte samma sak som orsak.',
          'Bakomliggande faktorer kan förklara båda variablerna.',
          'Experiment och longitudinella studier ger starkare belägg än tvärsnitt.',
        ],
      },
    ],
    model: {
      title: 'Modell: undersökningen',
      formula: 'fråga + metod + urval + granskning',
      symbols: [
        { symbol: 'validitet', meaning: 'att undersökningen mäter rätt sak' },
        { symbol: 'reliabilitet', meaning: 'att resultatet är stabilt vid upprepning' },
        { symbol: 'bortfall', meaning: 'andel som inte besvarar eller deltar' },
      ],
      note: 'Ett samband i data är en observation. Orsak kräver ett argument och ett belägg.',
    },
    process: {
      title: 'Granska en samhällsvetenskaplig studie',
      steps: [
        { label: '1. Läs frågan', text: 'Vad ville studien undersöka?' },
        { label: '2. Bedöm metoden', text: 'Passar metoden frågan?' },
        { label: '3. Granska urvalet', text: 'Vilka ingår och hur valdes de?' },
        { label: '4. Kontrollera felkällor', text: 'Bortfall, formuleringar och mätning.' },
        { label: '5. Bedöm slutsatsen', text: 'Bär data verkligen slutsatsen?' },
      ],
      note: 'Läs frågan först. En välgjord studie av fel fråga hjälper ingen.',
    },
    example: {
      title: 'Genomfört exempel: enkät om skolmat',
      steps: [
        { label: '1. Frågan', text: 'Hur nöjda är eleverna med skolmaten?' },
        { label: '2. Metoden', text: 'Enkät är rimlig för att mäta nöjdhet i en stor grupp.' },
        { label: '3. Urvalet', text: 'Endast besökare i matsalen svarar.' },
        { label: '4. Felkällan', text: 'Elever som undviker matsalen saknas i urvalet.' },
        { label: '5. Slutsatsen', text: 'Resultatet överskattar nöjdheten.' },
      ],
    },
    misconceptions: [
      { myth: 'Statistik ger alltid säkra svar.', correction: 'Resultatet beror på urval, mätning och tolkning.' },
      { myth: 'Kvalitativa metoder är mindre vetenskapliga.', correction: 'De svarar på andra frågor och följer egna kvalitetskrav.' },
      { myth: 'Ett samband bevisar orsak.', correction: 'Bakomliggande faktorer kan förklara sambandet.' },
      { myth: 'Bortfall spelar liten roll.', correction: 'Systematiskt bortfall snedvrider resultatet kraftigt.' },
    ],
    exam: [
      'Kunna skilja på kvantitativ och kvalitativ metod.',
      'Kunna förklara vad ett representativt urval innebär.',
      'Kunna redogöra för validitet och reliabilitet.',
      'Kunna ge exempel på bortfall och dess effekter.',
      'Kunna skilja på samband och orsak.',
      'Kunna granska en studies slutsats kritiskt.',
    ],
    inquiry: 'Genomför en liten undersökning och redovisa metod, urval och felkällor.',
    assessment:
      'Du visar att du kan området när du kan planera och granska en samhällsvetenskaplig undersökning.',
  },
};

export const sociologi2 = {
  'sociala-strukturer-och-ojamlikhet': {
    title: 'Sociala strukturer och ojämlikhet',
    summary:
      'Kapitlet behandlar klass, kön, etnicitet och hur sociala strukturer skapar och upprätthåller ojämlikhet.',
    concepts: ['social struktur', 'klass', 'genus', 'social rörlighet', 'segregation'],
    intro: [
      'Sociologi studerar hur samhälleliga strukturer formar människors möjligheter.',
      'Kapitlet behandlar ojämlikhetens former och mekanismer.',
    ],
    parts: [
      {
        heading: '1. Strukturer',
        paragraphs: [
          'Sociala strukturer är mönster av relationer som består över tid.',
          'De syns i utbildning, arbetsmarknad, bostadsområden och hälsa.',
          'Strukturer påverkar individer utan att någon enskild har bestämt dem.',
        ],
      },
      {
        heading: '2. Klass och rörlighet',
        paragraphs: [
          'Klass handlar om resurser som utbildning, inkomst och sociala nätverk.',
          'Social rörlighet beskriver möjligheten att förändra sin position.',
          'Ursprungsfamiljens resurser påverkar skolresultat och yrkesval.',
        ],
      },
      {
        heading: '3. Genus och etnicitet',
        paragraphs: [
          'Genus skapas i sociala relationer och förväntningar, inte bara av kön.',
          'Etnicitet och diskriminering påverkar tillgång till arbete och bostad.',
          'Olika former av ojämlikhet förstärker varandra.',
        ],
      },
      {
        heading: '4. Konsekvenser',
        paragraphs: [
          'Segregation minskar kontaktytor mellan grupper.',
          'Ojämlikhet påverkar hälsa, tillit och demokratiskt deltagande.',
          'Åtgärder kan riktas mot individer eller mot strukturer.',
        ],
      },
    ],
    model: {
      title: 'Modell: ojämlikhetens mekanismer',
      formula: 'resurs + norm + institution + nätverk',
      symbols: [
        { symbol: 'social rörlighet', meaning: 'möjlighet att byta social position' },
        { symbol: 'genus', meaning: 'socialt skapade föreställningar om kön' },
        { symbol: 'segregation', meaning: 'åtskillnad mellan grupper i rum och samhälle' },
      ],
      note: 'Ojämlikhet upprätthålls ofta av vanor och institutioner, inte av avsiktliga beslut.',
    },
    process: {
      title: 'Analysera en ojämlikhet',
      steps: [
        { label: '1. Beskriv mönstret', text: 'Vilken skillnad syns och mellan vilka grupper?' },
        { label: '2. Sök mekanismer', text: 'Vilka normer och institutioner bidrar?' },
        { label: '3. Pröva alternativ', text: 'Finns andra förklaringar?' },
        { label: '4. Bedöm konsekvenserna', text: 'Vad betyder skillnaden för individer?' },
        { label: '5. Föreslå åtgärd', text: 'Vilken nivå bör åtgärden riktas mot?' },
      ],
      note: 'Skilj på att beskriva ett mönster och att förklara det. Båda behövs.',
    },
    example: {
      title: 'Genomfört exempel: betygsskillnader mellan skolor',
      steps: [
        { label: '1. Mönstret', text: 'Betygen skiljer sig mellan skolor i olika områden.' },
        { label: '2. Mekanismer', text: 'Föräldrars utbildning och skolors resurser påverkar.' },
        { label: '3. Alternativet', text: 'Skillnader i undervisningens kvalitet kan också bidra.' },
        { label: '4. Konsekvenserna', text: 'Elever får olika möjligheter att välja utbildning.' },
        { label: '5. Åtgärden', text: 'Riktade resurser och tidiga insatser föreslås.' },
      ],
    },
    misconceptions: [
      { myth: 'Ojämlikhet beror på att vissa anstränger sig mindre.', correction: 'Strukturer och resurser påverkar möjligheterna kraftigt.' },
      { myth: 'Klass handlar bara om inkomst.', correction: 'Utbildning, nätverk och kulturellt kapital spelar också roll.' },
      { myth: 'Genus är samma sak som kön.', correction: 'Genus är socialt skapade föreställningar om kön.' },
      { myth: 'Sverige har ingen ojämlikhet.', correction: 'Ojämlikhet finns i alla samhällen, men former och nivåer varierar.' },
    ],
    exam: [
      'Kunna förklara vad en social struktur är.',
      'Kunna redogöra för klasstillhörighetens betydelse.',
      'Kunna skilja på kön och genus.',
      'Kunna beskriva hur segregation uppstår.',
      'Kunna ge exempel på mekanismer bakom ojämlikhet.',
      'Kunna motivera åtgärder på strukturell nivå.',
    ],
    inquiry: 'Analysera en ojämlikhet i din närhet och föreslå förklaringar och åtgärder.',
    assessment:
      'Du visar att du kan området när du kan analysera sociala strukturer och ojämlikhet.',
  },

  'identitet-och-kultur': {
    title: 'Identitet och kultur',
    summary:
      'Kapitlet behandlar hur identitet formas i samspel med grupper, normer, medier och kulturella föreställningar.',
    concepts: ['identitet', 'socialisation', 'norm', 'roll', 'subkultur'],
    intro: [
      'Identitet skapas i samspel mellan individ och omgivning.',
      'Kapitlet behandlar socialisation, roller och kulturella föreställningar.',
    ],
    parts: [
      {
        heading: '1. Socialisation',
        paragraphs: [
          'Socialisation är processen där människor lär sig normer och värderingar.',
          'Familj, skola, vänner och medier är viktiga socialisationsagenter.',
          'Socialisation pågår hela livet, inte bara i barndomen.',
        ],
      },
      {
        heading: '2. Roller och normer',
        paragraphs: [
          'Roller är förväntningar knutna till en position, som elev eller anställd.',
          'Normer kan vara formella i lagar eller informella i umgänge.',
          'Avvikelse från normer kan leda till sanktioner eller utanförskap.',
        ],
      },
      {
        heading: '3. Identitet',
        paragraphs: [
          'Identitet formas av både självbild och hur andra ser på en.',
          'Grupptillhörighet ger trygghet men kan också begränsa.',
          'Identiteter förändras över tid och i olika sammanhang.',
        ],
      },
      {
        heading: '4. Kultur och medier',
        paragraphs: [
          'Medier förmedlar förebilder och normaliserar beteenden.',
          'Subkulturer skapar egna normer och symboler.',
          'Kulturella föreställningar påverkar vilka identiteter som accepteras.',
        ],
      },
    ],
    model: {
      title: 'Modell: identitet',
      formula: 'självbild + grupp + norm + berättelse',
      symbols: [
        { symbol: 'socialisation', meaning: 'inlärning av normer och värderingar' },
        { symbol: 'roll', meaning: 'förväntningar knutna till en position' },
        { symbol: 'subkultur', meaning: 'grupp med egna normer och uttryck' },
      ],
      note: 'Identitet är inte ett val helt fritt från omgivningen. Den formas i samspel.',
    },
    process: {
      title: 'Analysera identitetsskapande',
      steps: [
        { label: '1. Beskriv situationen', text: 'Var och när formas identiteten?' },
        { label: '2. Identifiera agenterna', text: 'Vilka påverkar genom normer och förväntningar?' },
        { label: '3. Se på rollerna', text: 'Vilka förväntningar finns i rollen?' },
        { label: '4. Pröva motstånd', text: 'Var bryter individen mot förväntningarna?' },
        { label: '5. Slutsats', text: 'Hur samspelar individ och struktur?' },
      ],
      note: 'Lyssna efter var individen beskriver sig annorlunda än andra beskriver hen.',
    },
    example: {
      title: 'Genomfört exempel: ny i en skolklass',
      steps: [
        { label: '1. Situationen', text: 'En elev börjar i en ny klass.' },
        { label: '2. Agenterna', text: 'Klasskamrater, lärare och sociala medier påverkar.' },
        { label: '3. Rollerna', text: 'Förväntningar på hur en ny elev ska bete sig.' },
        { label: '4. Motståndet', text: 'Eleven behåller intressen som inte är vanliga i klassen.' },
        { label: '5. Slutsatsen', text: 'Identiteten formas både av anpassning och av gränssättning.' },
      ],
    },
    misconceptions: [
      { myth: 'Identitet är något man föds med.', correction: 'Identitet formas i samspel med omgivningen genom livet.' },
      { myth: 'Socialisation avslutas i vuxen ålder.', correction: 'Den pågår livet ut, till exempel vid nya arbeten.' },
      { myth: 'Roller är desamma som personlighet.', correction: 'Roller är förväntningar knutna till positioner.' },
      { myth: 'Medier påverkar inte normer.', correction: 'De förmedlar förebilder och normaliserar beteenden.' },
    ],
    exam: [
      'Kunna förklara vad socialisation innebär.',
      'Kunna ge exempel på socialisationsagenter.',
      'Kunna skilja på roll och identitet.',
      'Kunna beskriva hur normer upprätthålls.',
      'Kunna analysera mediers roll för identitet.',
      'Kunna motivera hur individ och struktur samspelar.',
    ],
    inquiry: 'Intervjua en person om identitet och analysera påverkan från grupper och normer.',
    assessment:
      'Du visar att du kan området när du kan analysera identitet och kultur ur ett sociologiskt perspektiv.',
  },

  'sociologisk-teori-och-metod': {
    title: 'Sociologisk teori och metod',
    summary:
      'Kapitlet behandlar centrala sociologiska perspektiv och hur sociologiska undersökningar genomförs.',
    concepts: ['funktionalism', 'konfliktperspektiv', 'interaktionism', 'metod', 'empiri'],
    intro: [
      'Sociologiska perspektiv avgör vilka frågor som ställs och vad som blir synligt.',
      'Kapitlet behandlar teorier och metoder för sociologisk analys.',
    ],
    parts: [
      {
        heading: '1. Perspektiv',
        paragraphs: [
          'Funktionalismen ser samhället som ett system där delar fyller funktioner.',
          'Konfliktperspektivet betonar makt, resurser och motsättningar.',
          'Interaktionismen studerar vardagliga möten och hur betydelser skapas.',
        ],
      },
      {
        heading: '2. Teorins roll',
        paragraphs: [
          'Teorier styr vilka observationer som uppmärksammas.',
          'Ingen teori förklarar allt. Valet ska motiveras.',
          'Teorier kan prövas mot empiri och revideras.',
        ],
      },
      {
        heading: '3. Metod',
        paragraphs: [
          'Intervjuer ger djup, enkäter ger bredd.',
          'Observation studerar beteenden i deras sammanhang.',
          'Dokument och statistik ger historiska och strukturella perspektiv.',
        ],
      },
      {
        heading: '4. Etik',
        paragraphs: [
          'Deltagare ska informeras och samtycka.',
          'Uppgifter ska anonymiseras och förvaras säkert.',
          'Känsliga frågor kräver särskild hänsyn.',
        ],
      },
    ],
    model: {
      title: 'Modell: sociologisk analys',
      formula: 'perspektiv + empiri + metod + slutsats',
      symbols: [
        { symbol: 'empiri', meaning: 'data insamlade genom systematisk undersökning' },
        { symbol: 'interaktionism', meaning: 'perspektiv på vardagliga möten' },
        { symbol: 'konfliktperspektiv', meaning: 'perspektiv på makt och motsättningar' },
      ],
      note: 'Redovisa perspektivet. Samma material kan ge olika slutsatser beroende på teori.',
    },
    process: {
      title: 'Genomför en sociologisk undersökning',
      steps: [
        { label: '1. Formulera frågan', text: 'Vad ska undersökas och varför?' },
        { label: '2. Välj perspektiv', text: 'Vilken teori belyser frågan?' },
        { label: '3. Välj metod', text: 'Intervju, enkät eller observation.' },
        { label: '4. Samla empiri', text: 'Med hänsyn till etiska krav.' },
        { label: '5. Analysera', text: 'Koppla resultatet till perspektivet.' },
      ],
      note: 'Pröva resultatet mot en annan teori. Det avslöjar vad det valda perspektivet missar.',
    },
    example: {
      title: 'Genomfört exempel: studier av skoltrivsel',
      steps: [
        { label: '1. Frågan', text: 'Hur upplever elever trivsel i skolan?' },
        { label: '2. Perspektivet', text: 'Interaktionism riktar fokus mot vardagliga möten.' },
        { label: '3. Metoden', text: 'Observation och intervjuer i två klasser.' },
        { label: '4. Empirin', text: 'Mönster i hur elever talar med varandra syns.' },
        { label: '5. Analysen', text: 'Trivsel hänger samman med hur samtal organiseras.' },
      ],
    },
    misconceptions: [
      { myth: 'En teori är sanning om samhället.', correction: 'Teorier är verktyg som belyser vissa aspekter.' },
      { myth: 'Metodval spelar mindre roll än resultat.', correction: 'Metoden avgör vilket resultat som kan bli tillförlitligt.' },
      { myth: 'Etik är en formalitet i små studier.', correction: 'Etiska krav gäller alla undersökningar med människor.' },
      { myth: 'Empiri talar för sig själv.', correction: 'Data tolkas alltid genom begrepp och perspektiv.' },
    ],
    exam: [
      'Kunna redogöra för tre sociologiska perspektiv.',
      'Kunna förklara hur teori styr analysen.',
      'Kunna välja metod för en sociologisk fråga.',
      'Kunna redogöra för etiska krav i undersökningar.',
      'Kunna koppla empiri till ett perspektiv.',
      'Kunna motivera teori- och metodval.',
    ],
    inquiry: 'Genomför en liten sociologisk undersökning och redovisa perspektiv, metod och resultat.',
    assessment:
      'Du visar att du kan området när du kan genomföra och motivera en sociologisk undersökning.',
  },
};

export const ledarskapOchOrganisation1 = {
  'ledarskapsteorier': {
    title: 'Ledarskapsteorier',
    summary:
      'Kapitlet behandlar olika syn på ledarskap, skillnaden mellan ledare och chef samt hur ledarskap påverkar grupper.',
    concepts: ['ledarskap', 'chefskap', 'ledarstil', 'makt', 'situationsanpassning'],
    intro: [
      'Ledarskap handlar om att påverka andra mot ett mål, medan chefskap handlar om formell position.',
      'Kapitlet behandlar ledarskapsteorier och deras konsekvenser i praktiken.',
    ],
    parts: [
      {
        heading: '1. Ledare och chef',
        paragraphs: [
          'En chef har formell befogenhet, en ledare får inflytande genom förtroende.',
          'Rollerna kan sammanfalla men kräver olika färdigheter.',
          'Ledarskap kan utövas utan titel i grupper och projekt.',
        ],
      },
      {
        heading: '2. Ledarstilar',
        paragraphs: [
          'Auktoritärt ledarskap fattar beslut själv, demokratiskt ledarskap involverar gruppen.',
          'Låt-gå-ledarskap avstår från styrning och kan skapa otydlighet.',
          'Stilen påverkar motivation, kvalitet och arbetsmiljö.',
        ],
      },
      {
        heading: '3. Situation och mognad',
        paragraphs: [
          'Situationsanpassat ledarskap utgår från uppgift och gruppens erfarenhet.',
          'Nya medarbetare behöver tydligare styrning än erfarna.',
          'Kris kräver snabbare beslut än utvecklingsarbete.',
        ],
      },
      {
        heading: '4. Makt och ansvar',
        paragraphs: [
          'Makt kan bygga på position, kunskap, relation eller belöning.',
          'Ansvar följer med befogenheter och ska vara tydligt fördelat.',
          'Ledarskap kan missbrukas när kontroll saknas.',
        ],
      },
    ],
    model: {
      title: 'Modell: ledarskapet',
      formula: 'mål + relation + befogenhet + situationsanpassning',
      symbols: [
        { symbol: 'ledarstil', meaning: 'återkommande sätt att leda' },
        { symbol: 'befogenhet', meaning: 'rätt att fatta beslut' },
        { symbol: 'situationsanpassning', meaning: 'anpassning av ledarskapet efter läget' },
      ],
      note: 'Det finns ingen ledarstil som passar alla situationer. Anpassning kräver omdöme.',
    },
    process: {
      title: 'Analysera ett ledarskapsfall',
      steps: [
        { label: '1. Beskriv situationen', text: 'Vilken uppgift och vilken grupp?' },
        { label: '2. Identifiera stilen', text: 'Hur utövas ledarskapet?' },
        { label: '3. Bedöm effekten', text: 'Hur påverkas motivation och resultat?' },
        { label: '4. Pröva alternativ', text: 'Vilken stil hade passat bättre?' },
        { label: '5. Föreslå förändring', text: 'Vad bör ledaren göra annorlunda?' },
      ],
      note: 'Bedöm ledarskapet mot situationen, inte mot en idealbild.',
    },
    example: {
      title: 'Genomfört exempel: ny grupp i ett projekt',
      steps: [
        { label: '1. Situationen', text: 'Fem personer ska arbeta ihop för första gången.' },
        { label: '2. Stilen', text: 'Ledaren är demokratisk men otydlig med roller.' },
        { label: '3. Effekten', text: 'Arbetet går långsamt eftersom ansvar är oklart.' },
        { label: '4. Alternativet', text: 'Tydligare styrning i starten hade gett bättre resultat.' },
        { label: '5. Förändringen', text: 'Roller fördelas och uppföljning införs.' },
      ],
    },
    misconceptions: [
      { myth: 'Ledare och chef är samma sak.', correction: 'Chefskap är en position, ledarskap ett inflytande.' },
      { myth: 'Demokratiskt ledarskap är alltid bäst.', correction: 'Effekten beror på situation och gruppens erfarenhet.' },
      { myth: 'Ledarskap handlar om personlighet.', correction: 'Färdigheter, struktur och situation påverkar resultatet.' },
      { myth: 'Makt och ansvar kan skiljas åt.', correction: 'Befogenheter ska följas av tydligt ansvar.' },
    ],
    exam: [
      'Kunna skilja på ledarskap och chefskap.',
      'Kunna beskriva tre ledarstilar.',
      'Kunna förklara vad situationsanpassat ledarskap innebär.',
      'Kunna ge exempel på maktgrunder.',
      'Kunna bedöma ledarskap i ett fall.',
      'Kunna motivera val av ledarstil utifrån situation.',
    ],
    inquiry: 'Analysera ett ledarskapsfall och föreslå förändringar med motivering.',
    assessment:
      'Du visar att du kan området när du kan analysera ledarskap utifrån situation och grupp.',
  },

  'grupper-och-motivation': {
    title: 'Grupper och motivation',
    summary:
      'Kapitlet behandlar grupputveckling, roller, konflikter och vad som skapar motivation i arbetsgrupper.',
    concepts: ['grupputveckling', 'roll', 'motivation', 'konflikt', 'återkoppling'],
    intro: [
      'Grupper utvecklas i faser och påverkas av roller, normer och mål.',
      'Kapitlet behandlar grupprocesser och motivation.',
    ],
    parts: [
      {
        heading: '1. Gruppens faser',
        paragraphs: [
          'Grupper går igenom faser av orientering, konflikt, samordning och samarbete.',
          'Konflikter i tidiga faser är vanliga och kan vara produktiva.',
          'Tydliga mål påskyndar utvecklingen mot samarbete.',
        ],
      },
      {
        heading: '2. Roller',
        paragraphs: [
          'Formella roller fördelas av organisationen, informella uppstår i samspelet.',
          'Roller kan vara uppgiftsorienterade eller relationsorienterade.',
          'Otydliga roller ger dubbelarbete och konflikter.',
        ],
      },
      {
        heading: '3. Motivation',
        paragraphs: [
          'Inre motivation kommer från intresse och meningsfullhet.',
          'Yttre motivation kommer från belöning, lön eller status.',
          'Återkoppling och tydliga förväntningar påverkar motivationen starkt.',
        ],
      },
      {
        heading: '4. Konflikter',
        paragraphs: [
          'Sakkonflikter handlar om uppgiften, personkonflikter om relationer.',
          'Tidig hantering minskar risken för låsta lägen.',
          'Medling och tydliga regler hjälper gruppen vidare.',
        ],
      },
    ],
    model: {
      title: 'Modell: gruppens utveckling',
      formula: 'orientering → konflikt → samordning → samarbete',
      symbols: [
        { symbol: 'roll', meaning: 'förväntat beteende i en grupp' },
        { symbol: 'inre motivation', meaning: 'drivkraft från intresse och mening' },
        { symbol: 'sakk konflikt', meaning: 'meningsskiljaktighet om uppgiften' },
      ],
      note: 'Konflikt är inte ett misslyckande. Undertryckta konflikter blir dyrare senare.',
    },
    process: {
      title: 'Hantera en gruppkonflikt',
      steps: [
        { label: '1. Klargör typen', text: 'Sak- eller personkonflikt?' },
        { label: '2. Lyssna på parterna', text: 'Vad vill varje part uppnå?' },
        { label: '3. Hitta gemensamt mål', text: 'Vad är gruppen överens om?' },
        { label: '4. Kom överens om väg', text: 'Regler och ansvar framåt.' },
        { label: '5. Följ upp', text: 'Fungerar överenskommelsen?' },
      ],
      note: 'Skilj på person och sak. Det gör samtalet möjligt att föra vidare.',
    },
    example: {
      title: 'Genomfört exempel: otydlig ansvarsfördelning',
      steps: [
        { label: '1. Typen', text: 'Sakkonflikt om vem som ansvarar för leveransen.' },
        { label: '2. Parterna', text: 'Två personer anser sig ha fått samma uppgift.' },
        { label: '3. Målet', text: 'Båda vill att projektet ska bli klart i tid.' },
        { label: '4. Vägen', text: 'Ansvar och tidsplan skrivs ned gemensamt.' },
        { label: '5. Uppföljningen', text: 'Konflikten upphör eftersom rollerna blev tydliga.' },
      ],
    },
    misconceptions: [
      { myth: 'Konflikter ska undvikas.', correction: 'Sakkonflikter kan förbättra beslut om de hanteras tidigt.' },
      { myth: 'Motivation handlar bara om lön.', correction: 'Mening, återkoppling och utveckling väger ofta tyngre.' },
      { myth: 'Informella roller saknar betydelse.', correction: 'De påverkar gruppens arbete lika mycket som formella.' },
      { myth: 'En grupp blir effektiv automatiskt med tydliga mål.', correction: 'Roller, normer och förtroende måste också fungera.' },
    ],
    exam: [
      'Kunna beskriva gruppens utvecklingsfaser.',
      'Kunna skilja på formella och informella roller.',
      'Kunna förklara skillnaden mellan inre och yttre motivation.',
      'Kunna skilja på sak- och personkonflikt.',
      'Kunna beskriva hur en konflikt hanteras.',
      'Kunna motivera åtgärder som stärker gruppens arbete.',
    ],
    inquiry: 'Observera en grupp och analysera roller, motivation och eventuella konflikter.',
    assessment:
      'Du visar att du kan området när du kan analysera grupprocesser och motivation.',
  },

  'organisation-och-forandring': {
    title: 'Organisation och förändring',
    summary:
      'Kapitlet behandlar organisationsstruktur, kultur, förändringsarbete och varför förändringar ofta möter motstånd.',
    concepts: ['organisation', 'organisationskultur', 'förändringsprocess', 'motstånd', 'ansvar'],
    intro: [
      'Organisationer fördelar arbete, ansvar och information.',
      'Kapitlet behandlar struktur, kultur och genomförande av förändringar.',
    ],
    parts: [
      {
        heading: '1. Struktur',
        paragraphs: [
          'Strukturen anger hur arbete fördelas och vem som beslutar.',
          'Platta organisationer ger korta beslutsvägar men kan skapa otydlighet.',
          'Hierarkier ger tydlighet men kan bromsa information.',
        ],
      },
      {
        heading: '2. Kultur',
        paragraphs: [
          'Organisationskultur är gemensamma normer och vanor.',
          'Kulturen syns i språk, ritualer och vad som belönas.',
          'Kultur förändras långsamt och påverkar alla förändringsinitiativ.',
        ],
      },
      {
        heading: '3. Förändring',
        paragraphs: [
          'Förändringar kräver tydligt syfte, delaktighet och tid.',
          'Motstånd kan bero på oro, otydlighet eller förlust av status.',
          'Förankring hos medarbetarna avgör om förändringen håller.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Förändringar ska följas upp med mätbara mål.',
          'Tidiga signaler på problem ska tas på allvar.',
          'Erfarenheter ska dokumenteras för nästa förändring.',
        ],
      },
    ],
    model: {
      title: 'Modell: förändringsprocessen',
      formula: 'syfte + delaktighet + stöd + uppföljning',
      symbols: [
        { symbol: 'organisationskultur', meaning: 'gemensamma normer och vanor i en organisation' },
        { symbol: 'motstånd', meaning: 'agerande som hindrar en förändring' },
        { symbol: 'förankring', meaning: 'att medarbetarna äger förändringen' },
      ],
      note: 'Förändring utan förankring blir en tillfällig rutin som snart överges.',
    },
    process: {
      title: 'Genomför en förändring',
      steps: [
        { label: '1. Motivera syftet', text: 'Varför behövs förändringen?' },
        { label: '2. Kartlägg berörda', text: 'Vilka påverkas och hur?' },
        { label: '3. Involvera', text: 'Låt medarbetare vara med och utforma.' }, 
        { label: '4. Ge stöd', text: 'Utbildning, tid och resurser.' },
        { label: '5. Följ upp', text: 'Mät effekten och justera.' },
      ],
      note: 'Räkna med motstånd. Det är ofta information om vad som behöver förklaras bättre.',
    },
    example: {
      title: 'Genomfört exempel: nytt schemasystem',
      steps: [
        { label: '1. Syftet', text: 'Schemaläggningen ska bli snabbare och tydligare.' },
        { label: '2. Berörda', text: 'All personal påverkas i sitt dagliga arbete.' },
        { label: '3. Involveringen', text: 'Två medarbetare deltar i införandet.' },
        { label: '4. Stödet', text: 'Utbildning och en kontaktperson finns första månaden.' },
        { label: '5. Uppföljningen', text: 'Antalet schemafel minskar och rutinen behålls.' },
      ],
    },
    misconceptions: [
      { myth: 'Förändringar genomförs genom beslut.', correction: 'De kräver förankring, stöd och uppföljning.' },
      { myth: 'Motstånd beror på att medarbetare är negativa.', correction: 'Det handlar ofta om oro eller otydlighet.' },
      { myth: 'Kultur kan ändras snabbt med nya regler.', correction: 'Kultur förändras långsamt genom vanor och belöningar.' },
      { myth: 'Struktur och kultur är oberoende av varandra.', correction: 'Strukturen formar kulturen och tvärtom.' },
    ],
    exam: [
      'Kunna beskriva vad en organisationsstruktur anger.',
      'Kunna förklara vad organisationskultur är.',
      'Kunna ge exempel på orsaker till motstånd.',
      'Kunna beskriva hur en förändring genomförs.',
      'Kunna redogöra för hur förändring följs upp.',
      'Kunna motivera varför förankring är avgörande.',
    ],
    inquiry: 'Föreslå en förändring i en organisation och planera genomförande och uppföljning.',
    assessment:
      'Du visar att du kan området när du kan analysera organisationer och planera förändringsarbete.',
  },
};
