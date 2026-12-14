// Matematik – nivå 1a (Gy25) med färdigskrivna kapitel.
//
// Nivå 1a läses på yrkesprogrammen. Kapitlen tar därför utgångspunkt i
// arbetslivsnära situationer: mått, material, lön, tid, kvalitet och
// dokumentation – men matematiken är densamma som i övriga nivåer.

export const matematik1a = {
  'tal-och-rimlighet-1a': {
    title: 'Tal, enheter och rimlighetsbedömning',
    summary:
      'I arbetslivet är ett svar utan enhet eller rimlighetskontroll värdelöst. Kapitlet tränar räkning med mått, överslag och kontroll av att resultatet håller i verkligheten.',
    concepts: ['enhet', 'överslag', 'rimlighet', 'avrundning', 'mätosäkerhet'],
    intro: [
      'De flesta fel i yrkesmatematik uppstår inte i själva räkningen utan i enheten eller i en orimlig storleksordning. Därför börjar den här nivån med att räkna med mått och att kontrollera svar.',
      'Du kommer att arbeta med samma räknesätt som tidigare, men ställa kravet att varje svar ska gå att försvara i en verklig situation.',
    ],
    parts: [
      {
        heading: 'Mått och enheter i arbete',
        paragraphs: [
          'Längd mäts i meter, area i kvadratmeter och volym i kubikmeter. Vid omvandling mellan enheter måste skalfaktorn hanteras rätt: 1 m = 100 cm, men 1 m² = 10 000 cm² och 1 m³ = 1 000 000 cm³.',
          'Tid räknas i timmar, minuter och sekunder, och vid löneberäkning behövs omvandling mellan timmar och decimaltimmar. 1 timme och 30 minuter är 1,5 timmar, inte 1,30.',
          'Många yrken arbetar med blandade enheter, till exempel millimeter i ritningar och meter på byggplatsen. Byt till en gemensam enhet innan du räknar, aldrig efteråt.',
        ],
      },
      {
        heading: 'Överslag och avrundning',
        paragraphs: [
          'Ett överslag görs genom att avrunda till enklare tal, till exempel 48 · 21 ≈ 50 · 20 = 1 000. Överslaget ger en storleksordning som det exakta svaret ska ligga nära.',
          'Avrundning sker till lämpligt antal siffror beroende på sammanhang. Vid beställning av material avrundas uppåt, eftersom för lite material stoppar arbetet.',
          'Mätvärden har alltid en osäkerhet. Ett mått som anges som 2,4 meter kan i praktiken vara 2,35–2,45 meter, och den osäkerheten fortplantar sig i beräkningen.',
        ],
      },
      {
        heading: 'Rimlighetsbedömning i praktiken',
        paragraphs: [
          'Rimlighetsbedömning innebär att jämföra svaret med kända storheter: en hink rymmer ungefär tio liter, en dörr är ungefär två meter hög och en arbetsdag är åtta timmar.',
          'Om en beräkning ger att en vägg behöver 800 liter färg har något gått fel, även om multiplikationen är korrekt utförd. Då ska enheten och uppställningen kontrolleras igen.',
          'Ett bra arbetssätt är att skriva ned enheten i varje mellanled. Då syns det tidigt om en area multiplicerats med en längd utan att det var avsikten.',
        ],
      },
    ],
    model: {
      title: 'Modell: enhetsomvandling',
      formula: '1 m = 100 cm        1 m² = 10 000 cm²        1 m³ = 1 000 000 cm³',
      symbols: [
        { symbol: 'm', meaning: 'meter, grundenhet för längd' },
        { symbol: 'm²', meaning: 'kvadratmeter, enhet för area' },
        { symbol: 'm³', meaning: 'kubikmeter, enhet för volym' },
        { symbol: '≈', meaning: 'ungefär lika med, används vid överslag' },
      ],
      note: 'Vid omvandling av area och volym ska skalfaktorn kvadreras respektive kubiseras. Det är det vanligaste felet i yrkesberäkningar.',
    },
    process: {
      title: 'Räkna ett praktiskt mått',
      steps: [
        { label: '1. Läs uppgiften', text: 'Bestäm vilken storhet som söks och vilken enhet svaret ska ha.' },
        { label: '2. Samma enhet', text: 'Gör om alla mått till samma enhet innan du sätter in dem i en formel.' },
        { label: '3. Överslag först', text: 'Beräkna ett ungefärligt svar med avrundade tal så att du vet vilken storleksordning som är rimlig.' },
        { label: '4. Exakt beräkning', text: 'Räkna med de riktiga talen och behåll enheten i mellanleden.' },
        { label: '5. Kontroll', text: 'Jämför med överslaget och med kända storheter. Avviker svaret kraftigt, leta efter enhetsfel.' },
      ],
      note: 'Ett svar utan enhet är ofullständigt. Skriv alltid ut om det gäller meter, liter, timmar eller kronor.',
    },
    example: {
      title: 'Genomräknat exempel: färg till en vägg',
      steps: [
        { label: '1. Läs uppgiften', text: 'En vägg är 4,2 m lång och 2,5 m hög. Färgen räcker till 8 m² per liter. Hur mycket färg behövs?' },
        { label: '2. Beräkna arean', text: 'A = 4,2 · 2,5 = 10,5 m².' },
        { label: '3. Dividera med täckningen', text: '10,5 / 8 = 1,3125 liter.' },
        { label: '4. Avrunda uppåt och kontrollera', text: 'Beställ 1,5 liter, eftersom två strykningar krävs. Överslag: 4 · 2,5 = 10 m², alltså drygt 1 liter per strykning – rimligt.' },
      ],
    },
    misconceptions: [
      { myth: '1 kvadratmeter är 100 kvadratcentimeter.', correction: '1 m² = 100 cm · 100 cm = 10 000 cm². Skalfaktorn ska kvadreras.' },
      { myth: '1 timme och 30 minuter skrivs 1,30 timmar.', correction: '30 minuter är 0,5 timmar, så tiden är 1,5 timmar. Decimaltimmar räknas i hundradelar, inte i minuter.' },
      { myth: 'Ett exakt uträknat svar behöver inte kontrolleras.', correction: 'Även korrekt räkning kan bygga på fel enhet eller fel formel. Rimlighetsbedömningen är en del av lösningen.' },
      { myth: 'Man kan avrunda nedåt när material beställs.', correction: 'Vid materialåtgång avrundas uppåt. För lite material innebär extra arbete och stillestånd.' },
    ],
    exam: [
      'Kunna omvandla mellan längd-, area- och volymenheter.',
      'Kunna räkna med tid i timmar och decimaltimmar.',
      'Kunna göra överslag och bedöma storleksordning.',
      'Kunna avgöra när ett svar är rimligt i en praktisk situation.',
      'Kunna redovisa svar med rätt enhet.',
      'Kunna hantera mätosäkerhet i en beräkning.',
    ],
    inquiry: 'Mät en verklig yta hemma eller på arbetsplatsen och jämför din beräknade area med ett överslag.',
    assessment:
      'Du visar att du kan området när du kan räkna med rätt enhet, göra överslag och förklara varför svaret är rimligt.',
  },

  'procent-och-privatekonomi-1a': {
    title: 'Procent, lön och privatekonomi',
    summary:
      'Lön, skatt, ränta och rabatter är procentberäkningar i praktiken. Kapitlet tränar förändringsfaktor, påslag, avdrag och att räkna baklänges till ett ursprungsvärde.',
    concepts: ['procent', 'förändringsfaktor', 'påslag', 'moms', 'ränta'],
    intro: [
      'Procent används i lönebesked, fakturor, rabatter och låneavtal. De flesta misstag handlar om vilket värde procenten räknas från.',
      'Kapitlet bygger upp en vana: bestäm utgångsvärdet först, skriv förändringsfaktorn och räkna därefter.',
      'Förändringsfaktorn är kapitlets viktigaste verktyg. Den gör om en procentuell förändring till en multiplikation, och då kan flera förändringar räknas ihop utan mellanled. Här finns tre fall att hålla isär: en ökning (faktor större än 1), en minskning (faktor mellan 0 och 1) och ingen förändring alls (faktor exakt 1).',
    ],
    parts: [
      {
        heading: 'Procent och förändringsfaktor',
        paragraphs: [
          'Procent betyder hundradelar, så 35 procent är 0,35. En höjning med 12 procent ger faktorn 1,12 och en sänkning med 12 procent faktorn 0,88.',
          'Flera förändringar i följd multipliceras. Två höjningar på 5 procent ger 1,05 · 1,05 = 1,1025, alltså 10,25 procents höjning – inte 10.',
          'För att gå baklänges divideras med faktorn. Är priset med moms 1 250 kronor och momsen 25 procent är priset utan moms 1 250 / 1,25 = 1 000 kronor.',
        ],
      },
      {
        heading: 'Tre fall: ökning, minskning och ingen förändring',
        paragraphs: [
          'Fall 1: en ökning. När det nya värdet är större än det gamla blir kvoten större än 1. En banan kostar 25 kronor och höjs till 30 kronor. Då är förändringsfaktorn 30 / 25 = 1,2. Faktorn är 1,2, alltså en ökning med (1,2 − 1) · 100 % = 20 %.',
          'Fall 2: en minskning. När det nya värdet är mindre än det gamla blir kvoten mellan 0 och 1. En jacka kostar 800 kronor och sänks till 600 kronor. Då är faktorn 600 / 800 = 0,75. Minskningen är (1 − 0,75) · 100 % = 25 %.',
          'Fall 3: ingen förändring. När det nya värdet är lika stort som det gamla blir faktorn exakt 1. Då är den procentuella förändringen 0 %. Faktorn 1 är alltså det neutrala värdet, och att multiplicera med 1 ändrar ingenting.',
          'Riktningen syns direkt på faktorn: f > 1 betyder ökning, 0 < f < 1 betyder minskning och f = 1 betyder ingen förändring. Ett negativt värde på f kan inte uppstå om både det gamla och det nya värdet är noll eller positiva, eftersom en kvot av två positiva tal är positiv. Faktorn 0 betyder att det nya värdet är 0, till exempel när ett pris sänks med 100 %.',
          'För att gå från en procentsats till en faktor används f = 1 + förändringen i decimalform. En höjning med 20 % ger 1 + 0,20 = 1,20, och en sänkning med 25 % ger 1 − 0,25 = 0,75. Minustecknet hör alltså till sänkningen, inte till faktorn.',
        ],
      },
      {
        heading: 'Procent eller procentenheter',
        paragraphs: [
          'Procent betyder hundradelar och beskriver en andel av något. Procentenheter beskriver skillnaden mellan två andelar som redan är angivna i procent. Om andelen rökare går från 20 % till 25 % har den ökat med 5 procentenheter, men den relativa ökningen är 5 / 20 = 0,25, alltså 25 %.',
          'De två måtten svarar på olika frågor. Procentenheter säger hur stor skillnaden är i samma skala, medan procent säger hur stor förändringen är i förhållande till utgångsvärdet. Därför får man olika svar beroende på vilket mått man väljer, och båda kan vara korrekta.',
          'När en andel är liten blir den relativa förändringen stor av få procentenheter. En ökning från 2 % till 4 % är 2 procentenheter men hela 100 % i relativ ökning. Därför måste man alltid ange vilket mått som används.',
        ],
      },
      {
        heading: 'Lön, skatt och avdrag',
        paragraphs: [
          'Bruttolön är lön före skatt och nettolön är det belopp som betalas ut. Skillnaden består av skatt och eventuella avdrag.',
          'En skattesats på 30 procent motsvarar faktorn 0,70 på nettolön. Vid beräkning av nettolön multipliceras bruttolönen med 0,70, inte med 0,30.',
          'Övertid och OB-tillägg anges ofta som procent av timlönen. Ett tillägg på 50 procent ger 1,5 gånger ordinarie timlön för de timmarna.',
        ],
      },
      {
        heading: 'Moms, påslag och rabatt',
        paragraphs: [
          'Påslag och rabatt räknas från olika utgångsvärden. Ett påslag på 25 procent följt av 25 procents rabatt ger inte samma pris, eftersom rabatten räknas på det höjda priset.',
          'Momsen räknas på priset utan moms. För att lägga till 25 procent moms multipliceras med 1,25, och för att ta bort den divideras med 1,25.',
          'Vid jämförelse av erbjudanden ska totalkostnaden beräknas, inte bara rabatten. Ett erbjudande med lägre pris men dyrare frakt kan bli dyrare totalt.',
        ],
      },
    ],
    model: {
      title: 'Modell: förändringsfaktor',
      formula: 'f = nytt värde / gammalt värde        nytt värde = gammalt värde · f        gammalt värde = nytt värde / f        förändring i procent = (f − 1) · 100 %',
      symbols: [
        { symbol: 'f', meaning: 'förändringsfaktor, till exempel 1,25 vid 25 procents ökning och 0,75 vid 25 procents minskning' },
        { symbol: 'nytt värde', meaning: 'värdet efter förändringen, till exempel priset efter en höjning' },
        { symbol: 'gammalt värde', meaning: 'utgångsvärdet som förändringen räknas från; det får inte vara 0 när f beräknas med division' },
        { symbol: 'brutto', meaning: 'lön före skatt och avdrag' },
        { symbol: 'netto', meaning: 'belopp efter skatt och avdrag' },
        { symbol: 'moms', meaning: 'skatt som läggs på priset utan moms' },
      ],
      note: 'Faktorn för en minskning ligger mellan 0 och 1, och faktorn för en ökning är större än 1. Faktorn 1 betyder ingen förändring. När faktorn räknas ut med division måste utgångsvärdet vara skilt från noll, och för två icke-negativa värden kan faktorn aldrig bli negativ.',
    },
    process: {
      title: 'Räkna en ekonomisk förändring',
      steps: [
        { label: '1. Bestäm utgångsvärdet', text: 'Ta reda på vilket belopp procenten räknas från. Det avgör hela beräkningen.' },
        { label: '2. Skriv faktorn', text: 'Ökning ger faktor över 1, minskning faktor under 1. Flera steg multipliceras.' },
        { label: '3. Beräkna', text: 'Multiplicera eller dividera med faktorn och behåll enheten kronor.' },
        { label: '4. Kontrollera moms', text: 'Avgör om beloppet är med eller utan moms innan du jämför med andra belopp.' },
        { label: '5. Bedöm rimlighet', text: 'Jämför med överslag och kontrollera att förändringen har rimlig storlek.' },
      ],
      note: 'Fråga alltid om beloppet är inklusive eller exklusive moms. Att blanda de två ger fel i nästan varje jämförelse.',
    },
    example: {
      title: 'Genomräknat exempel: lön och övertid',
      steps: [
        { label: '1. Läs uppgiften', text: 'Timlönen är 180 kronor. En person arbetar 8 timmar ordinarie och 3 timmar med 50 procents tillägg.' },
        { label: '2. Ordinarie lön', text: '8 · 180 = 1 440 kronor.' },
        { label: '3. Övertidslön', text: '3 · 180 · 1,5 = 810 kronor.' },
        { label: '4. Summera och kontrollera', text: '1 440 + 810 = 2 250 kronor. Överslag: 11 timmar à knappt 200 kronor ger drygt 2 000 – rimligt.' },
      ],
    },
    examples: [
      {
        title: 'Exempel 1: faktor från två priser (ökning)',
        prompt: 'Ett pris höjs från 25 kronor till 30 kronor. Hur stor är den procentuella ökningen?',
        steps: [
          { label: '1. Bestäm utgångsvärdet', text: 'Det gamla priset är 25 kronor och det nya är 30 kronor. Utgångsvärdet är alltså 25 kronor, inte 30.' },
          { label: '2. Dividera', text: 'f = 30 / 25 = 1,2. Utgångsvärdet är inte noll, så divisionen är tillåten.' },
          { label: '3. Gör om faktorn till procent', text: '(1,2 − 1) · 100 % = 0,2 · 100 % = 20 %.' },
          { label: '4. Kontrollera', text: '25 · 1,2 = 30, vilket stämmer med det nya priset. 20 % av 25 kronor är 5 kronor, och 25 + 5 = 30.' },
        ],
        answer: '30 / 25 = 1,2, alltså en ökning med 20 %.',
        interpretation: 'Faktorn är större än 1, så värdet har ökat. Svaret 20 % betyder att ökningen är 20 hundradelar av det gamla priset, inte av det nya.',
      },
      {
        title: 'Exempel 2: minskning räknad framåt',
        prompt: 'En jacka kostar 800 kronor och sänks med 25 %. Vad kostar jackan efter sänkningen?',
        steps: [
          { label: '1. Skriv faktorn', text: 'En sänkning med 25 % ger f = 1 − 0,25 = 0,75.' },
          { label: '2. Multiplicera', text: '800 · 0,75 = 600. Priset blir 600 kronor.' },
          { label: '3. Kontrollera med rabatten', text: '25 % av 800 kronor är 0,25 · 800 = 200 kronor. 800 − 200 = 600 kronor, vilket stämmer.' },
          { label: '4. Läs av faktorn', text: 'Faktorn 0,75 ligger mellan 0 och 1, så det nya värdet är mindre än det gamla. Minskningen är (1 − 0,75) · 100 % = 25 %.' },
        ],
        answer: '800 · 0,75 = 600 kronor.',
        interpretation: 'Svaret 600 kronor är 75 % av utgångspriset. Rabatten är 200 kronor, men det är inte samma sak som att priset är 200 kronor.',
      },
      {
        title: 'Exempel 3: två förändringar i följd',
        prompt: 'En vara kostar 400 kronor. Priset höjs först med 25 % och sänks sedan med 20 %. Vad blir slutpriset?',
        steps: [
          { label: '1. Skriv båda faktorerna', text: 'Höjningen ger 1,25 och sänkningen ger 0,80. Sänkningen räknas på det nya, höjda priset.' },
          { label: '2. Multiplicera faktorerna', text: '1,25 · 0,80 = 1,00. Den sammanlagda faktorn är alltså 1,00.' },
          { label: '3. Beräkna slutpriset', text: '400 · 1,00 = 400 kronor.' },
          { label: '4. Kontrollera steg för steg', text: '400 · 1,25 = 500 och 500 · 0,80 = 400. Slutpriset är tillbaka på utgångsvärdet.' },
          { label: '5. Tolka resultatet', text: 'Den sammanlagda faktorn 1,00 betyder ingen förändring, trots att två förändringar har gjorts. Det beror på att sänkningen räknades på ett högre belopp.' },
        ],
        answer: '400 · 1,25 · 0,80 = 400 kronor.',
        interpretation: 'Två procentsatser kan inte adderas. Hade de adderats hade svaret blivit 5 % höjning, men rätt svar är oförändrat pris.',
      },
    ],
    notes: [
      'Utgångsvärdet får inte vara 0 när förändringsfaktorn beräknas med division, eftersom division med 0 inte är definierad.',
      'För icke-negativa gamla och nya värden kan förändringsfaktorn inte bli negativ. En negativ faktor skulle kräva att ett av värdena är negativt.',
      'Faktorn 0 betyder att det nya värdet är 0, vilket inträffar vid en sänkning med 100 %. Det är inte samma sak som att faktorn saknas.',
      'Procentenheter och procent är olika mått. En ändring från 20 % till 25 % är 5 procentenheter men 25 % relativ ökning.',
      'En höjning med 20 % följt av en sänkning med 20 % ger faktorn 1,20 · 0,80 = 0,96, alltså 4 % lägre än utgångsvärdet.',
    ],
    misconceptions: [
      { myth: 'Moms dras av genom att multiplicera med 0,75.', correction: 'Momsen räknas på priset utan moms, så den tas bort genom att dividera med 1,25 – inte genom att dra av 25 procent.' },
      { myth: 'En höjning och en sänkning med samma procent tar ut varandra.', correction: 'Faktorerna multipliceras och produkten är mindre än 1. Utgångsvärdet ändras mellan stegen.' },
      { myth: 'Nettolön är bruttolön gånger skattesatsen.', correction: 'Nettolön är bruttolön gånger (1 − skattesatsen). Med 30 procents skatt blir faktorn 0,70.' },
      { myth: 'Rabatt och påslag kan jämföras direkt i procent.', correction: 'De räknas från olika belopp. Jämför i kronor eller räkna ut totalkostnaden.' },
      { myth: 'Procent och procentenheter är samma sak.', correction: 'Procentenheter är skillnaden mellan två andelar i procent. Procent är den relativa förändringen. En ändring från 20 % till 25 % är 5 procentenheter men 25 % ökning.' },
      { myth: 'Förändringsfaktorn kan vara negativ när priset sänks mycket.', correction: 'För icke-negativa värden är faktorn alltid 0 eller positiv. En sänkning med 100 % ger faktorn 0, inte −1.' },
    ],
    exam: [
      'Kunna omvandla mellan procent, decimaltal och bråk.',
      'Kunna använda förändringsfaktor vid ökning och minskning.',
      'Kunna räkna ut nettolön och OB-tillägg.',
      'Kunna lägga till och ta bort moms.',
      'Kunna räkna baklänges till ett ursprungsvärde.',
      'Kunna jämföra erbjudanden utifrån totalkostnad.',
      'Kunna skilja på procent och procentenheter.',
      'Kunna förklara varför två lika stora procentuella ändringar inte alltid tar ut varandra.',
    ],
    inquiry: 'Jämför två erbjudanden om samma vara med olika rabatt och frakt och avgör vilket som blir billigast.',
    assessment:
      'Du visar att du kan området när du kan välja rätt utgångsvärde, använda faktorn korrekt och förklara skillnaden mellan belopp med och utan moms.',
  },

  'formler-och-ekvationer-1a': {
    title: 'Formler och ekvationer i arbetet',
    summary:
      'Formler beskriver samband mellan mått, tid och kostnad. Kapitlet tränar att sätta in värden, lösa ut en variabel och ställa upp en ekvation från en praktisk uppgift.',
    concepts: ['formel', 'variabel', 'ekvation', 'balansmetod', 'insättning'],
    intro: [
      'En formel är en färdig beskrivning av ett samband. Genom att sätta in värden kan du beräkna det som efterfrågas utan att härleda sambandet varje gång.',
      'I arbetslivet behöver du ofta vända på en formel, till exempel räkna ut tiden när sträcka och hastighet är kända.',
    ],
    parts: [
      {
        heading: 'Sätta in värden i formler',
        paragraphs: [
          'När ett värde sätts in i en formel ska hela uttrycket räknas med prioriteringsreglerna. Parenteser och potenser först, sedan multiplikation och division.',
          'Skriv alltid in enheten tillsammans med värdet. Då upptäcks det snabbt om formeln kräver meter men du har angett centimeter.',
          'Ett vanligt fel är att sätta in värdet på fel plats i formeln. Läs formelns beteckningar och jämför med uppgiftens storheter innan du räknar.',
        ],
      },
      {
        heading: 'Lösa enkla ekvationer',
        paragraphs: [
          'En ekvation löses med balansmetoden: samma operation görs på båda sidor. Subtraheras 15 från vänster led subtraheras 15 också från höger led.',
          'Målet är att variabeln ska stå ensam. Arbeta i omvänd ordning mot prioriteringsreglerna: ta först bort addition och subtraktion, sedan multiplikation och division.',
          'Pröva alltid lösningen i den ursprungliga ekvationen. Stämmer inte båda leden har ett räknefel uppstått någonstans i kedjan.',
        ],
      },
      {
        heading: 'Ställa upp egna ekvationer',
        paragraphs: [
          'Börja med att införa en variabel och skriv vad den betecknar. Därefter översätts uppgiftens upplysningar till uttryck.',
          'Vid kostnadsberäkningar är en vanlig modell att totalkostnaden är fast kostnad plus rörlig kostnad per enhet gånger antalet enheter.',
          'Tolka svaret i uppgiftens sammanhang. Ett svar som anger ett negativt antal timmar eller ett antal personer som inte är heltal visar att modellen eller tolkningen behöver ses över.',
        ],
      },
    ],
    model: {
      title: 'Modell: kostnad och tid',
      formula: 'K = F + r · x        s = v · t',
      symbols: [
        { symbol: 'K', meaning: 'totalkostnad i kronor' },
        { symbol: 'F', meaning: 'fast kostnad som inte beror av antalet' },
        { symbol: 'r', meaning: 'rörlig kostnad per enhet' },
        { symbol: 'x', meaning: 'antal enheter, timmar eller liknande' },
      ],
      note: 'Samma modell kan användas för tid och sträcka: s = v · t. Att känna igen strukturen gör det lättare att ställa upp egna samband.',
    },
    process: {
      title: 'Lös en praktisk ekvation',
      steps: [
        { label: '1. Inför variabeln', text: 'Skriv vad x betecknar och vilken enhet den har.' },
        { label: '2. Ställ upp sambandet', text: 'Översätt uppgiften till en ekvation där båda leden beskriver samma storhet.' },
        { label: '3. Förenkla', text: 'Samla likformiga termer innan ekvationen löses.' },
        { label: '4. Lös med balansmetoden', text: 'Gör samma operation på båda sidor tills variabeln står ensam.' },
        { label: '5. Pröva och tolka', text: 'Sätt in lösningen i ursprungsekvationen och kontrollera att svaret är möjligt i sammanhanget.' },
      ],
      note: 'En ekvation kan ha en lösning som är matematiskt korrekt men orimlig i praktiken. Tolkningen är en del av uppgiften.',
    },
    example: {
      title: 'Genomräknat exempel: lösa ut tiden',
      steps: [
        { label: '1. Utgå från formeln', text: 's = v · t. Sträckan är 210 km och hastigheten 70 km/h. Beräkna tiden.' },
        { label: '2. Dividera med v', text: 't = s / v.' },
        { label: '3. Sätt in värdena', text: 't = 210 / 70 = 3 timmar.' },
        { label: '4. Kontrollera', text: '3 timmar gånger 70 km/h ger 210 km, vilket stämmer med uppgiften.' },
      ],
    },
    misconceptions: [
      { myth: 'Man kan flytta en term till andra sidan utan att byta tecken.', correction: 'Vid balansmetoden görs samma operation på båda sidor. En term som subtraheras från ena sidan subtraheras också från den andra.' },
      { myth: 'Formler måste memoreras för att kunna användas.', correction: 'Det viktiga är att förstå vilka storheter som hör ihop. Då kan formeln sättas upp eller kontrolleras.' },
      { myth: 'Enheten spelar ingen roll när man sätter in värden.', correction: 'Formeln förutsätter bestämda enheter. Blandas kilometer och meter blir svaret fel med en faktor 1 000.' },
      { myth: 'Ett svar som inte är ett heltal är alltid fel i praktiska uppgifter.', correction: 'Många storheter är kontinuerliga och kan vara decimaltal. Det är bara antal som måste vara heltal.' },
    ],
    exam: [
      'Kunna sätta in värden i en formel korrekt.',
      'Kunna lösa enkla ekvationer med balansmetoden.',
      'Kunna lösa ut en variabel ur en formel.',
      'Kunna ställa upp en kostnadsmodell från en text.',
      'Kunna pröva en lösning i ursprungsekvationen.',
      'Kunna tolka lösningen i sitt sammanhang.',
    ],
    inquiry: 'Mät tiden för en arbetsuppgift och ställ upp en modell för hur lång tid ett visst antal uppgifter tar.',
    assessment:
      'Du visar att du kan området när du kan sätta upp, lösa och pröva ekvationer och förklara vad lösningen betyder.',
  },

  'geometri-och-material-1a': {
    title: 'Geometri, area och materialåtgång',
    summary:
      'Area och omkrets behövs vid materialberäkning, ytskikt och inredning. Kapitlet tränar area för vanliga figurer, sammansatta ytor och uppskattning av åtgång.',
    concepts: ['omkrets', 'area', 'sammansatt figur', 'materialåtgång', 'spill'],
    intro: [
      'Att beräkna area är en förutsättning för att beställa rätt mängd material. För lite material stoppar arbetet, för mycket kostar pengar.',
      'Kapitlet går från enkla figurer till sammansatta ytor och visar hur spill och överlapp hanteras.',
    ],
    parts: [
      {
        heading: 'Omkrets och area',
        paragraphs: [
          'Omkretsen är längden runt en figur och mäts i längdenheter. Arean är ytan innanför och mäts i kvadratenheter.',
          'Rektangelns area är längd gånger bredd, triangelns area är bas gånger höjd delat med två och cirkelns area är π gånger radien i kvadrat.',
          'Cirkelns omkrets beräknas med diametern gånger π. Använd 3,14 som närmevärde när uppgiften inte kräver större noggrannhet.',
        ],
      },
      {
        heading: 'Sammansatta ytor',
        paragraphs: [
          'En sammansatt yta delas in i enkla figurer. Areorna beräknas var för sig och summeras, men överlappande delar får bara räknas en gång.',
          'Ett annat sätt är att beräkna en stor rektangel och dra bort de delar som inte ska ingå. Metoden är ofta snabbare när figuren har urtag.',
          'Rita alltid en skiss med måtten utsatta. Skissen behöver inte vara skalenlig, men den ska visa vilka mått som hör till vilken sida.',
        ],
      },
      {
        heading: 'Materialåtgång och spill',
        paragraphs: [
          'Vid beställning av färg, tapet eller golv behövs arean plus ett tillägg för spill. Spill uppstår vid kapning, mönsterpassning och skador.',
          'Ett vanligt tillägg är 10 procent vid enkel läggning och mer vid mönster eller många vinklar. Tillägget läggs på arean, inte på antalet paket.',
          'Antalet förpackningar avrundas alltid uppåt. Räcker materialet till 4,2 paket beställs 5 paket, eftersom ett halvt paket inte går att köpa.',
        ],
      },
    ],
    model: {
      title: 'Modell: area för vanliga figurer',
      formula: 'A = b · h        A = b · h / 2        A = π · r²',
      symbols: [
        { symbol: 'b', meaning: 'bas eller bredd' },
        { symbol: 'h', meaning: 'höjd vinkelrät mot basen' },
        { symbol: 'r', meaning: 'cirkelns radie, halva diametern' },
        { symbol: 'π', meaning: 'cirkelns konstant, ungefär 3,14' },
      ],
      note: 'Arean anges alltid i kvadratenheter. Kontrollera att bas och höjd har samma enhet innan de multipliceras.',
    },
    process: {
      title: 'Beräkna materialåtgång',
      steps: [
        { label: '1. Skissa ytan', text: 'Rita figuren och sätt ut alla mått med enhet.' },
        { label: '2. Dela upp', text: 'Dela sammansatta ytor i rektanglar, trianglar eller cirklar.' },
        { label: '3. Beräkna delareorna', text: 'Räkna varje del för sig och summera eller subtrahera.' },
        { label: '4. Lägg till spill', text: 'Lägg på 10 procent eller mer beroende på material och mönster.' },
        { label: '5. Avrunda uppåt', text: 'Beräkna antal förpackningar och avrunda uppåt till hela förpackningar.' },
      ],
      note: 'Ett vanligt fel är att blanda meter och centimeter i samma area. Gör om alla mått till meter först.',
    },
    example: {
      title: 'Genomräknat exempel: golv i ett rum',
      steps: [
        { label: '1. Läs uppgiften', text: 'Ett rum är 3,6 m långt och 2,8 m brett. Golvet säljs i paket för 2,2 m².' },
        { label: '2. Beräkna arean', text: 'A = 3,6 · 2,8 = 10,08 m².' },
        { label: '3. Lägg till spill', text: '10,08 · 1,10 = 11,088 m².' },
        { label: '4. Antal paket', text: '11,088 / 2,2 = 5,04, alltså 6 paket. Kontroll: 10 m² plus spill är rimligt.' },
      ],
    },
    misconceptions: [
      { myth: 'Area och omkrets mäts i samma enhet.', correction: 'Omkrets mäts i meter och area i kvadratmeter. Enheterna beskriver olika saker.' },
      { myth: 'Man kan dra av spill från arean.', correction: 'Spill läggs till arean. Material som kapats bort ska ändå köpas.' },
      { myth: 'Ett decimaltal paket kan köpas.', correction: 'Förpackningar säljs hela. Antalet avrundas uppåt även om decimalen är liten.' },
      { myth: 'Höjden i en triangel är alltid en av sidorna.', correction: 'Höjden ska vara vinkelrät mot basen. I en trubbig triangel kan höjden ligga utanför figuren.' },
    ],
    exam: [
      'Kunna beräkna omkrets och area för vanliga figurer.',
      'Kunna dela upp en sammansatt yta i enkla figurer.',
      'Kunna beräkna area med rätt enhet.',
      'Kunna lägga till spill och avrunda uppåt.',
      'Kunna beräkna antal förpackningar.',
      'Kunna bedöma om en materialåtgång är rimlig.',
    ],
    inquiry: 'Mät ett rum och beräkna hur mycket färg som behövs för väggarna vid två strykningar.',
    assessment:
      'Du visar att du kan området när du kan dela upp ytor, räkna med rätt enhet och beställa material med rimlig marginal.',
  },

  'volym-och-matning-1a': {
    title: 'Volym, mätning och skala',
    summary:
      'Volymberäkning används vid beställning av massor, vätskor och utrymmen. Kapitlet behandlar volym för vanliga kroppar, skala och mätning i praktiken.',
    concepts: ['volym', 'liter', 'skala', 'mätning', 'omvandling'],
    intro: [
      'Volym anges i kubikenheter eller liter. I yrkesarbete är det vanligt att mått anges i millimeter medan volymen beställs i kubikmeter eller ton.',
      'Kapitlet tränar volymberäkning, omvandling och hur skala används vid ritningsläsning.',
    ],
    parts: [
      {
        heading: 'Volym för vanliga kroppar',
        paragraphs: [
          'Rätblocket har volymen längd gånger bredd gånger höjd. Cylinderns volym är basarean gånger höjden, och konens volym är en tredjedel av cylinderns.',
          'En liter motsvarar en kubikdecimeter. Det betyder att 1 m³ = 1 000 liter och 1 dm³ = 1 liter.',
          'Vid sammansatta kroppar delas volymen upp på samma sätt som vid area. Volymerna adderas, men överlapp räknas bara en gång.',
        ],
      },
      {
        heading: 'Skala och ritning',
        paragraphs: [
          'Skalan anger förhållandet mellan ritning och verklighet. Skalan 1:100 betyder att 1 cm på ritningen är 100 cm i verkligheten.',
          'Vid area och volym måste skalfaktorn kvadreras respektive kubiseras. En modell i skala 1:10 har 100 gånger mindre area och 1 000 gånger mindre volym.',
          'Mät på ritningen med linjal och multiplicera med skalfaktorn. Kontrollera därefter att måttet är rimligt jämfört med andra kända mått i ritningen.',
        ],
      },
      {
        heading: 'Mätning i praktiken',
        paragraphs: [
          'Mät alltid flera gånger och på olika ställen när ytan inte är exakt rektangulär. Ett medelvärde av flera mätningar ger ett säkrare underlag.',
          'Vid invändiga mått ska hänsyn tas till tjockleken på material som ska monteras. Mät därför i det skede som gäller för uppgiften.',
          'Mätosäkerhet ska redovisas när den påverkar resultatet. Ett mått på 2,40 meter kan variera några centimeter och därmed ändra volymen märkbart.',
        ],
      },
    ],
    model: {
      title: 'Modell: volym',
      formula: 'V = l · b · h        V = π · r² · h        V = π · r² · h / 3',
      symbols: [
        { symbol: 'l, b, h', meaning: 'längd, bredd och höjd i samma enhet' },
        { symbol: 'r', meaning: 'radien i cylinder eller kon' },
        { symbol: 'V', meaning: 'volym i kubikenheter eller liter' },
        { symbol: 'skala', meaning: 'förhållandet mellan ritning och verklighet' },
      ],
      note: '1 dm³ = 1 liter och 1 m³ = 1 000 liter. Den kopplingen gör omvandlingen mellan volym och liter enkel.',
    },
    process: {
      title: 'Beräkna volym från en ritning',
      steps: [
        { label: '1. Läs skalan', text: 'Ta reda på ritningens skala och vilka mått som är angivna.' },
        { label: '2. Mät eller läs av', text: 'Läs av måtten på ritningen och räkna om dem till verkliga mått.' },
        { label: '3. Samma enhet', text: 'Gör om alla mått till meter innan volymen beräknas.' },
        { label: '4. Beräkna volymen', text: 'Använd rätt formel för figuren och räkna steg för steg.' },
        { label: '5. Kontrollera', text: 'Jämför volymen med en överslagsräkning och med kända storheter.' },
      ],
      note: 'En ritning kan vara förminskad i längd men arean och volymen minskar med skalans kvadrat respektive kub.',
    },
    example: {
      title: 'Genomräknat exempel: volym betong',
      steps: [
        { label: '1. Läs uppgiften', text: 'En platta är 4,0 m lång, 3,0 m bred och 0,10 m tjock.' },
        { label: '2. Beräkna volymen', text: 'V = 4,0 · 3,0 · 0,10 = 1,2 m³.' },
        { label: '3. Gör om till liter', text: '1,2 m³ = 1 200 liter.' },
        { label: '4. Kontrollera', text: 'Plattan är 12 m² och 10 cm tjock, vilket ger 1,2 m³ – rimligt för en liten platta.' },
      ],
    },
    misconceptions: [
      { myth: '1 kubikmeter är 100 liter.', correction: '1 m³ = 1 000 dm³ = 1 000 liter. Skalfaktorn ska kubiseras.' },
      { myth: 'Skalan gäller även för area och volym.', correction: 'Skalan gäller längder. Area ändras med skalans kvadrat och volym med skalans kub.' },
      { myth: 'En kon har samma volym som en cylinder med samma mått.', correction: 'Konens volym är en tredjedel av cylinderns volym.' },
      { myth: 'Det räcker att mäta en gång.', correction: 'Upprepa mätningen på flera ställen. Avvikelser visar om ytan inte är rektangulär.' },
    ],
    exam: [
      'Kunna beräkna volym för rätblock, cylinder och kon.',
      'Kunna omvandla mellan kubikmeter, kubikdecimeter och liter.',
      'Kunna använda skala på en ritning.',
      'Kunna beräkna area och volym från skalenliga mått.',
      'Kunna hantera mätosäkerhet.',
      'Kunna bedöma om en volym är rimlig.',
    ],
    inquiry: 'Mät en behållare och beräkna dess volym, jämför sedan med volymen som anges på förpackningen.',
    assessment:
      'Du visar att du kan området när du kan välja rätt formel, hantera skala och enheter och kontrollera svaret mot verkligheten.',
  },

  'diagram-och-linjar-1a': {
    title: 'Tabeller, diagram och linjära samband',
    summary:
      'Tabeller och diagram används för att följa upp tid, kostnad och produktion. Kapitlet tränar avläsning, linjära samband och tolkning av lutning.',
    concepts: ['tabell', 'diagram', 'linjärt samband', 'lutning', 'skärningspunkt'],
    intro: [
      'Ett diagram gör det möjligt att se mönster som är svåra att upptäcka i en tabell. Men diagrammet måste läsas med kunskap om skalor och enheter.',
      'Kapitlet tränar att gå mellan tabell, graf och formel och att tolka vad lutningen betyder i en praktisk situation.',
    ],
    parts: [
      {
        heading: 'Läsa tabeller och diagram',
        paragraphs: [
          'Börja med att läsa axlarnas beteckningar och enheter. Ett diagram utan enheter går inte att tolka korrekt.',
          'Kontrollera skalans steg. Ett diagram där y-axeln börjar på 90 kan få en liten skillnad att se stor ut, medan ett diagram som börjar på noll visar den verkliga proportionen.',
          'Läs av värdet genom att följa från axeln till punkten och vidare till den andra axeln. Vid avläsning mellan markeringar blir värdet en uppskattning.',
        ],
      },
      {
        heading: 'Linjära samband',
        paragraphs: [
          'Ett linjärt samband har formen y = kx + m, där k är lutningen och m är startvärdet. Grafen blir en rät linje.',
          'Lutningen anger förändringen per enhet: hur många kronor kostnaden ökar per timme, eller hur många meter som tillryggaläggs per sekund.',
          'En proportionell linje går genom origo och saknar startvärde. Då är kvoten y/x konstant, vilket är användbart vid jämförelse av priser per enhet.',
        ],
      },
      {
        heading: 'Tolkning i praktiken',
        paragraphs: [
          'Skärningspunkten mellan två linjer anger där två alternativ kostar lika mycket. Före och efter den punkten är det ena alternativet billigare.',
          'En linje som beskriver ett verkligt förlopp gäller oftast bara inom ett intervall. Efter en viss tid eller mängd ändras förutsättningarna.',
          'Jämför alltid modellen med verkliga mätvärden. Om punkterna systematiskt avviker från linjen är ett linjärt samband inte lämpligt.',
        ],
      },
    ],
    model: {
      title: 'Modell: linjärt samband',
      formula: 'y = kx + m        k = (y₂ − y₁)/(x₂ − x₁)',
      symbols: [
        { symbol: 'k', meaning: 'lutning, förändring per enhet' },
        { symbol: 'm', meaning: 'startvärde, värdet då x = 0' },
        { symbol: 'x', meaning: 'den storhet du själv väljer, till exempel tid' },
        { symbol: 'y', meaning: 'den storhet som beror av x, till exempel kostnad' },
      ],
      note: 'Lutningens enhet är kvoten mellan y-axelns och x-axelns enheter, till exempel kronor per timme.',
    },
    process: {
      title: 'Tolka ett diagram',
      steps: [
        { label: '1. Läs axlarna', text: 'Bestäm vilka storheter som visas och i vilka enheter.' },
        { label: '2. Kontrollera skalan', text: 'Se var axlarna börjar och hur stora stegen är.' },
        { label: '3. Läs av punkter', text: 'Följ från axel till punkt och vidare till den andra axeln.' },
        { label: '4. Bestäm lutningen', text: 'Beräkna ändringen i y delat med ändringen i x mellan två punkter.' },
        { label: '5. Tolka i sammanhanget', text: 'Beskriv med ord vad lutningen och skärningspunkten betyder.' },
      ],
      note: 'Ett diagram som är korrekt ritat men feltolkat ger ändå fel slutsats. Tolkningen ska ske mot uppgiftens sammanhang.',
    },
    example: {
      title: 'Genomräknat exempel: jämför två kostnader',
      steps: [
        { label: '1. Läs uppgiften', text: 'Alternativ A kostar 300 kronor i startavgift och 200 kronor per timme. Alternativ B kostar 500 kronor per timme utan startavgift.' },
        { label: '2. Ställ upp modellerna', text: 'A: y = 300 + 200x. B: y = 500x.' },
        { label: '3. Sätt lika', text: '300 + 200x = 500x ger 300 = 300x, alltså x = 1.' },
        { label: '4. Tolkning', text: 'Vid en timme kostar båda 500 kronor. Vid längre tid är A billigast eftersom timpriset är lägre.' },
      ],
    },
    misconceptions: [
      { myth: 'En brant linje betyder alltid ett högt värde.', correction: 'Branthet beskriver förändringen, inte nivån. En brant linje kan börja lågt.' },
      { myth: 'Diagrammet visar den verkliga skillnaden även om axeln inte börjar på noll.', correction: 'En axel som börjar högt förstärker visuellt små skillnader. Läs värdena, inte bara höjden.' },
      { myth: 'En rät linje genom punkterna bevisar ett linjärt samband.', correction: 'Linjen är en anpassning. Avvikelser och giltighetsområde måste bedömas innan slutsatser dras.' },
      { myth: 'Lutningen är samma sak som startvärdet.', correction: 'Lutningen är förändringen per enhet och startvärdet är värdet vid x = 0. De beskriver olika saker.' },
    ],
    exam: [
      'Kunna läsa av värden i tabeller och diagram.',
      'Kunna bedöma om ett diagram är missvisande.',
      'Kunna bestämma lutning ur två punkter.',
      'Kunna tolka lutning och startvärde i en praktisk situation.',
      'Kunna jämföra två linjära modeller.',
      'Kunna ange ett rimligt giltighetsområde.',
    ],
    inquiry: 'Mät kostnaden för två abonnemang och rita båda modellerna i samma diagram.',
    assessment:
      'Du visar att du kan området när du kan läsa diagram korrekt, beräkna lutning och förklara vad sambandet betyder.',
  },

  'statistik-och-uppfoljning-1a': {
    title: 'Statistik och kvalitetsuppföljning',
    summary:
      'Uppföljning av tid, kvalitet och kostnader kräver statistik. Kapitlet behandlar lägesmått, spridning och hur data kan sammanställas rättvist.',
    concepts: ['medelvärde', 'median', 'spridning', 'mätpunkt', 'uppföljning'],
    intro: [
      'I arbetslivet används statistik för att se om en förändring gett effekt. Fel mått eller för få mätpunkter kan ge en slutsats som inte håller.',
      'Kapitlet tränar att sammanställa mätvärden, välja lämpligt lägesmått och bedöma spridningen.',
    ],
    parts: [
      {
        heading: 'Lägesmått',
        paragraphs: [
          'Medelvärdet är summan av värdena delat med antalet. Det påverkas av enstaka extremvärden, till exempel en dag med ovanligt många ärenden.',
          'Medianen är det mittersta värdet i sorterad ordning. Den är mindre känslig för extremvärden och passar när fördelningen är sned.',
          'Typvärdet är det vanligaste värdet. Det används när data är kategorier, som vanligaste felorsaken eller vanligaste ärendetypen.',
        ],
      },
      {
        heading: 'Spridning och mätpunkter',
        paragraphs: [
          'Variationsbredden är skillnaden mellan största och minsta värde. Den ger en snabb bild av hur stor spridningen är.',
          'Standardavvikelsen anger hur mycket värdena i genomsnitt avviker från medelvärdet. Den kräver fler beräkningar men beskriver spridningen bättre.',
          'Antalet mätpunkter påverkar tillförlitligheten. Ett enda mätvärde säger nästan ingenting om variationen, medan flera mätningar över tid visar om resultatet är stabilt.',
        ],
      },
      {
        heading: 'Uppföljning och rättvis jämförelse',
        paragraphs: [
          'Vid jämförelse mellan perioder ska samma mått och samma enhet användas. Annars kan en förbättring vara en artefakt av mätmetoden.',
          'Jämför alltid med ett jämförbart underlag. En vecka med semester påverkar belastningen och ska inte jämföras rakt av med en normalvecka.',
          'Redovisa både lägesmått och spridning. Ett medelvärde utan spridning ger en ofullständig bild av kvaliteten.',
        ],
      },
    ],
    model: {
      title: 'Modell: lägesmått',
      formula: 'x̄ = Σx/n        median = mittersta värdet        R = max − min',
      symbols: [
        { symbol: 'x̄', meaning: 'medelvärdet' },
        { symbol: 'n', meaning: 'antalet mätvärden' },
        { symbol: 'Σ', meaning: 'summan av alla värden' },
        { symbol: 'R', meaning: 'variationsbredden' },
      ],
      note: 'Medianen beräknas efter sortering. Är antalet värden jämnt blir medianen medelvärdet av de två mittersta.',
    },
    process: {
      title: 'Följ upp ett resultat',
      steps: [
        { label: '1. Bestäm måttet', text: 'Välj vilken storhet som ska följas upp och i vilken enhet.' },
        { label: '2. Samla mätvärden', text: 'Mät vid flera tillfällen och dokumentera när och hur mätningen gjordes.' },
        { label: '3. Sortera och beräkna', text: 'Beräkna medelvärde, median och variationsbredd.' },
        { label: '4. Jämför perioder', text: 'Jämför med ett likvärdigt underlag och kontrollera att mätmetoden är densamma.' },
        { label: '5. Dra slutsats', text: 'Beskriv både nivå och spridning, och ange vilka begränsningar underlaget har.' },
      ],
      note: 'Ett samband i statistiken är inte automatiskt en orsak. Andra faktorer kan förklara förändringen.',
    },
    example: {
      title: 'Genomräknat exempel: handläggningstider',
      steps: [
        { label: '1. Läs data', text: 'Tiderna är 4, 5, 5, 6, 7, 8 och 22 dagar.' },
        { label: '2. Beräkna medelvärdet', text: 'Summan är 57 och antalet 7, så medelvärdet är 8,1 dagar.' },
        { label: '3. Beräkna medianen', text: 'Det mittersta värdet är 6 dagar.' },
        { label: '4. Jämför och tolka', text: 'Skillnaden visar att ett extremvärde drar upp medelvärdet. Medianen beskriver det typiska ärendet bättre.' },
      ],
    },
    misconceptions: [
      { myth: 'Medelvärdet är alltid det mest rättvisande måttet.', correction: 'Extremvärden kan förskjuta medelvärdet. Vid sned fördelning är medianen ofta mer rättvisande.' },
      { myth: 'Ett mätvärde räcker för att bedöma kvalitet.', correction: 'Enstaka mätningar säger inget om variationen. Fler mätpunkter behövs för en säker slutsats.' },
      { myth: 'En förbättring mellan två veckor bevisar att åtgärden fungerade.', correction: 'Underlaget kan skilja sig åt. Jämförelsen måste göras mot likvärdiga perioder och med samma mätmetod.' },
      { myth: 'Spridning behöver inte redovisas om medelvärdet är känt.', correction: 'Två material med samma medelvärde kan ha helt olika spridning, vilket påverkar slutsatsen.' },
    ],
    exam: [
      'Kunna beräkna medelvärde, median och typvärde.',
      'Kunna beräkna och tolka variationsbredd.',
      'Kunna välja lägesmått med motivering.',
      'Kunna bedöma ett underlags tillförlitlighet.',
      'Kunna jämföra två perioder rättvist.',
      'Kunna redovisa både nivå och spridning.',
    ],
    inquiry: 'Följ upp tiden för en återkommande uppgift under en vecka och jämför medelvärde och median.',
    assessment:
      'Du visar att du kan området när du kan sammanställa data, välja mått med skäl och beskriva både nivå och spridning.',
  },

  'kalkylark-och-modeller-1a': {
    title: 'Kalkylark, modeller och digitala verktyg',
    summary:
      'Kalkylark används för att beräkna kostnader, tider och material. Kapitlet tränar uppställning av modeller, formler i celler och kontroll av resultat.',
    concepts: ['kalkylark', 'cell', 'formel', 'modell', 'rimlighetskontroll'],
    intro: [
      'Ett kalkylark räknar snabbt, men det räknar precis det du skriver. Därför är struktur och kontroll viktigare än snabbhet.',
      'Kapitlet visar hur en modell byggs upp med indata, beräkningar och resultat, och hur resultatet kontrolleras innan det används.',
    ],
    parts: [
      {
        heading: 'Bygga en modell i kalkylark',
        paragraphs: [
          'Dela upp arket i tre delar: indata, beräkningar och resultat. Då syns det vilka värden som är förutsättningar och vilka som är beräknade.',
          'En formel börjar med likhetstecken och refererar till celler i stället för att innehålla fasta tal. Då uppdateras resultatet när indata ändras.',
          'Namnge viktiga celler och skriv enheter i rubriken. Ett ark utan enheter är svårt att kontrollera och lätt att feltolka.',
        ],
      },
      {
        heading: 'Vanliga funktioner',
        paragraphs: [
          'Summafunktionen adderar ett område, medelvärde beräknar genomsnitt och antal räknar celler med värden. Funktionerna sparar tid men kräver att området är korrekt markerat.',
          'Vid procentberäkning används multiplikation med förändringsfaktor på samma sätt som vid räkning för hand. Formeln ska visa faktorn, inte ett färdigt svar.',
          'Avrundning görs först i presentationen, inte i mellanleden. Avrundade mellanled ger fel i slutsumman.',
        ],
      },
      {
        heading: 'Kontroll av resultat',
        paragraphs: [
          'Gör alltid en överslagsräkning vid sidan av arket. Stämmer inte storleksordningen har en cell eller ett område blivit fel.',
          'Kontrollera att formlerna kopierats med rätt referenser. Ett vanligt fel är att en formel pekar på fel rad efter kopiering.',
          'Spara en kopia av mallen innan större ändringar. Då går det att jämföra resultat före och efter och upptäcka oavsiktliga ändringar.',
        ],
      },
    ],
    model: {
      title: 'Modell: kalkylarkets struktur',
      formula: 'resultat = indata · faktor + fast del',
      symbols: [
        { symbol: 'indata', meaning: 'värden som användaren ändrar' },
        { symbol: 'formel', meaning: 'beräkning som refererar till celler' },
        { symbol: 'resultat', meaning: 'beräknat värde som presenteras' },
        { symbol: 'enhet', meaning: 'mått som ska anges i rubriken' },
      ],
      note: 'Ett kalkylark är en modell. Den blir inte mer korrekt än de antaganden som ligger i indata.',
    },
    process: {
      title: 'Bygg en beräkning i kalkylark',
      steps: [
        { label: '1. Bestäm syftet', text: 'Skriv vilken fråga arket ska besvara och vilken enhet resultatet ska ha.' },
        { label: '2. Ange indata', text: 'Lägg alla förutsättningar i egna celler med rubrik och enhet.' },
        { label: '3. Skriv formler', text: 'Bygg beräkningen steg för steg med cellreferenser i stället för fasta tal.' },
        { label: '4. Kontrollera', text: 'Jämför resultatet med en överslagsräkning och pröva att ändra en indata.' },
        { label: '5. Dokumentera', text: 'Skriv kort vad modellen antar och vilket område den gäller för.' },
      ],
      note: 'Om en ändring i indata inte slår igenom i resultatet är en formel felaktig eller så används ett fast tal i stället för en referens.',
    },
    example: {
      title: 'Genomräknat exempel: kostnadskalkyl',
      steps: [
        { label: '1. Ange indata', text: 'Timlön 220 kronor, antal timmar 37,5 och materialkostnad 1 450 kronor.' },
        { label: '2. Beräkna lönekostnaden', text: '220 · 37,5 = 8 250 kronor.' },
        { label: '3. Summera', text: '8 250 + 1 450 = 9 700 kronor.' },
        { label: '4. Kontrollera', text: 'Överslag: 200 · 40 = 8 000 plus material ger cirka 9 500 – resultatet är rimligt.' },
      ],
    },
    misconceptions: [
      { myth: 'Kalkylarket räknar alltid rätt.', correction: 'Arket räknar det du skrivit. Fel referens eller enhet ger fel svar även om formeln är tekniskt korrekt.' },
      { myth: 'Fasta tal i formler är enklare och säkrare.', correction: 'Fasta tal gör modellen svår att uppdatera och döljer samband. Använd cellreferenser.' },
      { myth: 'Det går bra att avrunda i varje mellanled.', correction: 'Avrunda först i presentationen. Avrundning i mellanleden ackumulerar fel.' },
      { myth: 'Ett snyggt diagram bevisar att modellen stämmer.', correction: 'Diagrammet visar bara de värden som matats in. Rimlighetskontroll och antaganden måste granskas separat.' },
    ],
    exam: [
      'Kunna bygga en enkel modell med indata, formler och resultat.',
      'Kunna använda cellreferenser i stället för fasta tal.',
      'Kunna använda summa, medelvärde och antal.',
      'Kunna kontrollera ett resultat med överslag.',
      'Kunna dokumentera en modells antaganden.',
      'Kunna bedöma när en modell inte längre gäller.',
    ],
    inquiry: 'Bygg en kostnadskalkyl för en arbetsuppgift och pröva hur resultatet ändras när timlönen höjs med 5 procent.',
    assessment:
      'Du visar att du kan området när du kan bygga en tydlig modell, kontrollera resultatet och förklara vilka antaganden den vilar på.',
  },
};

export const matematik1aChapters = Object.entries(matematik1a).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
