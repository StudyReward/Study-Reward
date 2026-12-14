// Färdigskrivna matematikkapitel för årskurs 4–6.
//
// Kapitlen följer samma undervisningsstandard som övriga matematikkapitel:
// introduktion, definitioner, formler med förklarade symboler, fall som
// behandlas var för sig, flera genomräknade exempel med tolkning, gränser för
// metoderna, vanliga fel och en sammanfattning. Djupet ökar från årskurs 4 till
// årskurs 6. Alla beräkningar är kontrollerade för hand och med node.

const brakDecimal = {
  title: 'Bråk och decimaltal',
  summary: [
    'Ett bråk och ett decimaltal kan beskriva samma del av en helhet. Att växla mellan formerna är en grundfärdighet som behövs i all räkning med delar, mått och pengar.',
    'Du lär dig läsa bråk, skriva om bråk till decimaltal genom division och avgöra vilken av två andelar som är störst.',
  ],
  concepts: [
    { term: 'bråk', text: 'Ett tal som beskriver en eller flera lika stora delar av en helhet, till exempel 3/4, som betyder tre av fyra lika stora delar.' },
    { term: 'täljare', text: 'Talet ovanför bråkstrecket. Täljaren anger hur många delar du har. I 3/4 är 3 täljaren.' },
    { term: 'nämnare', text: 'Talet under bråkstrecket. Nämnaren anger hur många lika stora delar helheten är delad i. I 3/4 är 4 nämnaren.' },
    { term: 'decimaltal', text: 'Ett tal skrivet med decimaltecken, till exempel 0,75. Siffrorna efter tecknet anger tiondelar, hundradelar och tusendelar.' },
    { term: 'tiondel och hundradel', text: 'En tiondel är 1/10 = 0,1. En hundradel är 1/100 = 0,01. Nio hundradelar skrivs 0,09, alltså med en nolla på tiondelsplatsen.' },
  ],
  intro: [
    'Du har redan arbetat med hela tal och med enkla delar som en halv och en fjärdedel. Nu får delarna ett eget skrivsätt. Bråk och decimaltal är två sätt att skriva samma tanke: en del av en helhet.',
    'Du behöver kunna växla mellan bråk och decimaltal för att kunna jämföra priser, mäta längder och läsa recept. Utan växlingen är det lätt att tro att 0,5 och 1/5 betyder samma sak, fast de skiljer sig mycket.',
  ],
  parts: [
    {
      heading: '1. Bråk beskriver lika stora delar',
      paragraphs: [
        'Ett bråk bygger på att en helhet delas i lika stora delar. Om en pizza delas i fyra lika stora bitar och du äter tre av dem har du ätit 3/4 av pizzan. Delarna måste vara lika stora, annars beskriver bråket inte en andel av helheten.',
        'Nämnaren bestämmer hur stora delarna är och täljaren bestämmer hur många delar du tar. Det betyder att 1/4 är mindre än 1/2, eftersom en hel delad i fyra ger mindre bitar än en hel delad i två. Ett större tal i nämnaren ger alltså mindre delar.',
        'Samma andel kan skrivas på flera sätt. 2/4 och 1/2 är lika stora, eftersom två av fyra delar är exakt hälften. Att skriva om ett bråk så att täljare och nämnare blir så små som möjligt kallas att förkorta.',
      ],
      bullets: [
        'Nämnaren får aldrig vara noll: en helhet kan inte delas i noll delar.',
        'Täljaren kan vara större än nämnaren, till exempel 5/4, som betyder en hel och en fjärdedel.',
        '2/4 = 1/2 och 3/6 = 1/2 är samma andel skriven på olika sätt.',
      ],
    },
    {
      heading: '2. Decimaltal och positionssystemet',
      paragraphs: [
        'Ett decimaltal är ett annat sätt att skriva delar. I talet 0,75 står 7 på tiondelsplatsen och 5 på hundradelsplatsen. Talet betyder alltså sju tiondelar och fem hundradelar, vilket är samma sak som 75 hundradelar.',
        'Decimaltecknet markerar var hela tal slutar. I Sverige skriver vi kommatecken, till exempel 2,5, medan många länder använder punkt. Båda betyder två och en halv; det är bara tecknet som skiljer.',
        'Nollor efter sista decimalsiffran ändrar inte värdet. 0,5 och 0,50 är lika stora, precis som 3 och 3,0 är lika stora. Däremot ändrar en nolla före siffrorna värdet: 0,05 är fem hundradelar, medan 0,5 är fem tiondelar.',
      ],
      bullets: [
        '0,1 = en tiondel = 1/10',
        '0,01 = en hundradel = 1/100',
        '0,25 = tjugofem hundradelar = 25/100 = 1/4',
      ],
    },
    {
      heading: '3. Från bråk till decimaltal med division',
      paragraphs: [
        'Ett bråkstreck betyder division. Bråket 3/4 betyder 3 delat med 4. Därför kan du alltid skriva om ett bråk till ett decimaltal genom att dividera täljaren med nämnaren: 3 ÷ 4 = 0,75.',
        'Samma metod fungerar för alla bråk. 1/2 = 1 ÷ 2 = 0,5 och 1/5 = 1 ÷ 5 = 0,2. När divisionen går jämnt ut får du ett exakt decimaltal. När den inte gör det får du ett decimaltal som fortsätter, till exempel 1/3 = 0,333… .',
        'Ibland är det lättare att först förlänga bråket så att nämnaren blir 10 eller 100. 3/5 kan förlängas med 2 till 6/10, och 6/10 = 0,6. Båda metoderna ger samma svar; välj den som är enklast för bråket.',
      ],
      bullets: [
        '1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75',
        '1/5 = 0,2 · 2/5 = 0,4 · 3/5 = 0,6',
        '1/10 = 0,1 · 7/10 = 0,7 · 1/100 = 0,01',
      ],
    },
    {
      heading: '4. Jämföra bråk och decimaltal',
      paragraphs: [
        'För att avgöra vilket av två tal som är störst är det enklast att skriva båda i samma form. Jämför du 0,6 med 5/8 kan du räkna om bråket: 5 ÷ 8 = 0,625. Då syns det att 0,625 är större än 0,6.',
        'Ett vanligt fel är att jämföra decimaltal som om de vore hela tal. Talet 0,25 är mindre än 0,3, fast 25 är större än 3, eftersom 25 står för hundradelar och 3 står för tiondelar. Jämför därför alltid samma platsvärde, eller skriv talen med lika många decimaler: 0,25 och 0,30.',
      ],
      bullets: [
        'Skriv båda talen i samma form innan du jämför.',
        'Fyll ut med nollor så att båda talen har lika många decimaler: 0,4 blir 0,40 när du jämför med 0,36.',
        'Ett bråk med större nämnare är inte automatiskt större. 1/8 är mindre än 1/4.',
      ],
    },
  ],
  model: {
    title: 'Modell: bråk och decimaltal',
    formula: 'a/b = a ÷ b       0,75 = 75/100 = 3/4',
    symbols: [
      { symbol: 'a', meaning: 'täljaren, antalet delar du har' },
      { symbol: 'b', meaning: 'nämnaren, antalet lika stora delar helheten delas i (b ≠ 0)' },
      { symbol: '÷', meaning: 'division, alltså hur många gånger nämnaren ryms i täljaren' },
    ],
    note: 'Bråkstrecket och divisionstecknet betyder samma sak. Därför kan varje bråk skrivas som ett decimaltal, och varje ändligt decimaltal kan skrivas som ett bråk med 10, 100 eller 1 000 i nämnaren.',
  },
  process: {
    title: 'Så växlar du mellan bråk och decimaltal',
    steps: [
      { label: '1. Läs bråket', text: 'Bestäm vad täljaren och nämnaren står för i situationen. Nämnaren säger hur stora delarna är.' },
      { label: '2. Dividera', text: 'Räkna täljaren delat med nämnaren, till exempel 3 ÷ 4.' },
      { label: '3. Skriv decimaltalet', text: 'Sätt ut decimaltecknet på rätt plats. 3 ÷ 4 = 0,75, inte 0,075.' },
      { label: '4. Kontrollera', text: 'Multiplicera tillbaka: 0,75 · 4 = 3. Stämmer det är omvandlingen rätt.' },
      { label: '5. Jämför vid behov', text: 'Skriv båda talen i samma form och jämför siffra för siffra från vänster.' },
    ],
    note: 'Om divisionen inte går jämnt ut får du ett decimaltal som fortsätter, till exempel 1/3 = 0,333… . Avrunda då enligt uppgiftens krav och skriv att talet är avrundat.',
  },
  examples: [
    {
      title: 'Exempel 1: skriv 3/4 som decimaltal',
      prompt: 'Ett glas är fyllt till 3/4. Hur stor del av glaset är fyllt, skrivet som decimaltal?',
      steps: [
        { label: '1. Läs bråket', text: 'Täljaren är 3 och nämnaren är 4. Glaset är delat i fyra lika stora delar och tre av dem är fyllda.' },
        { label: '2. Dividera', text: 'Bråkstrecket betyder division: 3 ÷ 4.' },
        { label: '3. Räkna', text: '3 ÷ 4 = 0,75, eftersom 0,75 · 4 = 3.' },
        { label: '4. Kontrollera', text: '0,75 är tre fjärdedelar av 1. Det stämmer med bilden av glaset.' },
      ],
      answer: 'Svar: 0,75 av glaset är fyllt.',
      interpretation: 'Decimaltalet 0,75 och bråket 3/4 beskriver exakt samma mängd. Decimaltalet säger hur stor del det är av en hel, inte hur många deciliter glaset rymmer.',
    },
    {
      title: 'Exempel 2: vilket tal är störst?',
      prompt: 'Vilket är störst: 0,6 eller 5/8?',
      steps: [
        { label: '1. Välj form', text: 'Båda talen ska stå i samma form. Här är det enklast att göra om bråket till decimaltal.' },
        { label: '2. Dividera', text: '5 ÷ 8 = 0,625, eftersom 0,625 · 8 = 5.' },
        { label: '3. Jämför', text: 'Skriv talen med lika många decimaler: 0,600 och 0,625.' },
        { label: '4. Läs av', text: '0,625 är större än 0,600. Alltså är 5/8 störst.' },
      ],
      answer: 'Svar: 5/8 är större än 0,6.',
      interpretation: 'Skillnaden är 0,025, alltså två och en halv hundradel. Den är liten men verklig, och den syns bara när båda talen skrivs i samma form.',
    },
    {
      title: 'Exempel 3: skriv 0,4 som bråk',
      prompt: 'Skriv decimaltalet 0,4 som ett bråk i enklaste form.',
      steps: [
        { label: '1. Läs platsvärdet', text: 'Siffran 4 står på tiondelsplatsen. Alltså är 0,4 = 4/10.' },
        { label: '2. Förkorta', text: 'Både 4 och 10 kan delas med 2: 4/10 = 2/5.' },
        { label: '3. Kontrollera', text: '2 ÷ 5 = 0,4. Omvandlingen stämmer.' },
      ],
      answer: 'Svar: 0,4 = 2/5.',
      interpretation: 'Bråket 2/5 och decimaltalet 0,4 är samma andel. Att förkorta ändrar inte värdet, bara skrivsättet.',
    },
  ],
  notes: [
    'Nämnaren i ett bråk får inte vara 0. Division med 0 är inte definierad.',
    'Alla bråk går inte att skriva som ett kort exakt decimaltal. 1/3 = 0,333… fortsätter utan slut och måste avrundas.',
    'Decimaltecknet i svensk text är kommatecken. I många andra länder används punkt, men betydelsen är densamma.',
    'Att en nämnare är större betyder mindre delar. 1/8 är mindre än 1/4, även om 8 är större än 4.',
  ],
  connections: [
    'Bråk och decimaltal återkommer i procent, eftersom procent också beskriver delar av en helhet. 1/4, 0,25 och 25 % är samma andel skriven i tre former.',
    'När du mäter längd och volym använder du decimaltal, till exempel 1,5 meter. När du delar en kaka använder du bråk. Samma matematik ligger bakom båda.',
  ],
  misconceptions: [
    { myth: 'Att 0,5 och 1/5 är samma sak.', correction: '0,5 är en halv, alltså 1/2. 1/5 är en femtedel, som är 0,2. Skillnaden är stor.' },
    { myth: 'Att 0,25 är större än 0,3 eftersom 25 är större än 3.', correction: 'Siffrorna står på olika platser. 0,25 är 25 hundradelar och 0,3 är 30 hundradelar, så 0,3 är störst.' },
    { myth: 'Att 1/8 är större än 1/4 eftersom 8 är större än 4.', correction: 'Ju fler delar helheten delas i, desto mindre blir varje del. Därför är 1/8 mindre än 1/4.' },
    { myth: 'Att ett bråk alltid går att skriva som ett kort exakt decimaltal.', correction: '1/3 = 0,333… fortsätter utan slut. Då får du avrunda och skriva att svaret är avrundat.' },
  ],
  exam: [
    'Kunna förklara vad täljare och nämnare betyder.',
    'Kunna skriva om enkla bråk till decimaltal genom division.',
    'Kunna skriva om enkla decimaltal till bråk och förkorta.',
    'Kunna jämföra ett bråk och ett decimaltal.',
    'Kunna avgöra om två bråk beskriver samma andel.',
  ],
  inquiry: 'Mät hur mycket vatten som ryms i ett glas och fyll det till 1/4, 1/2 och 3/4. Skriv varje mängd som decimaltal och jämför med din mätning.',
  assessment: 'Du visar att du kan området när du kan växla mellan bråk och decimaltal, förklara vad siffrorna betyder och avgöra vilket av två tal som är störst.',
};

const brakDecimalProcent = {
  title: 'Bråk, decimal och procent',
  summary: [
    'Bråk, decimaltal och procent är tre skrivsätt för samma andel av en helhet. Procent betyder hundradelar och gör det enkelt att jämföra andelar av olika stora helheter.',
    'Du lär dig växla mellan formerna, beräkna andelen av en helhet och avgöra när procent är ett bättre svar än ett bråk.',
  ],
  concepts: [
    { term: 'procent', text: 'Procent betyder hundradelar. 1 % är 1/100 = 0,01. Tecknet % läses som procent.' },
    { term: 'andel', text: 'Hur stor del av en helhet som avses. Andelen kan skrivas som bråk, decimaltal eller procent, till exempel 3/5 = 0,6 = 60 %.' },
    { term: 'procenttecken', text: 'Tecknet % som placeras efter talet. 25 % betyder 25 hundradelar, alltså 0,25.' },
    { term: 'det hela', text: 'Det värde som andelen jämförs med. I uppgiften 20 % av 500 kr är det hela 500 kr.' },
    { term: 'förlängning', text: 'Att multiplicera täljare och nämnare med samma tal så att nämnaren blir 100, till exempel 3/5 = 60/100 = 60 %.' },
  ],
  intro: [
    'I årskurs 4 arbetade du med bråk och decimaltal. Nu lägger vi till procent, som betyder hundradelar. Alla tre formerna beskriver samma sak: en del av en helhet.',
    'Procent gör det möjligt att jämföra andelar som annars är svåra att jämföra. Att 40 av 50 elever gillar matematik är svårare att tolka än 80 %, även om båda beskriver samma grupp.',
  ],
  parts: [
    {
      heading: '1. Procent betyder hundradelar',
      paragraphs: [
        'Ordet procent kommer av latinets ord för hundra. En procent är därför en hundradel av det hela. Skriver du 1 % kan du i stället skriva 1/100 eller 0,01. Alla tre betyder exakt samma andel.',
        'När helheten delas i 100 lika stora delar är varje del 1 %. Hundra procent är hela helheten, alltså 1. Femtio procent är hälften, alltså 0,5 och 1/2.',
        'Procenttalet är alltså ett annat sätt att skriva en andel. 25 % betyder 25 hundradelar, som kan skrivas 25/100, 1/4 eller 0,25. Att kunna växla mellan dessa former är nyckeln till all procenträkning.',
      ],
      bullets: [
        '10 % = 1/10 = 0,1',
        '20 % = 1/5 = 0,2',
        '25 % = 1/4 = 0,25',
        '50 % = 1/2 = 0,5',
        '100 % = 1 helhet',
      ],
    },
    {
      heading: '2. Samma andel i tre former',
      paragraphs: [
        'För att gå från bråk till procent finns två vägar. Du kan dividera täljaren med nämnaren och sedan multiplicera med 100, eller förlänga bråket så att nämnaren blir 100. Båda vägarna ger samma svar.',
        'Exemplet 3/5 kan lösas på båda sätten. Division ger 3 ÷ 5 = 0,6, och 0,6 · 100 = 60 %. Förlängning ger 3/5 = 60/100 = 60 %. Den andra vägen är snabbare när nämnaren enkelt kan bli 100.',
        'För att gå från procent till decimaltal delar du procenttalet med 100. 35 % blir 0,35. För att gå från decimaltal till procent multiplicerar du med 100. 0,07 blir 7 %.'
      ],
      bullets: [
        'Bråk → decimaltal: dividera täljaren med nämnaren.',
        'Decimaltal → procent: multiplicera med 100.',
        'Procent → decimaltal: dividera med 100.',
      ],
    },
    {
      heading: '3. Beräkna andelen av en helhet',
      paragraphs: [
        'När du ska räkna ut hur mycket en viss procent av ett värde är, gör du om procenten till decimaltal och multiplicerar med det hela. 25 % av 800 kr räknas som 0,25 · 800 = 200 kr.',
        'Samma uppgift kan lösas i två steg med tiondelar. 10 % av 800 kr är 80 kr. Då är 20 % dubbelt, alltså 160 kr, och 5 % är hälften av 10 %, alltså 40 kr. Tillsammans blir 20 % + 5 % = 25 % lika med 160 + 40 = 200 kr.',
        'När du vet andelen kan du alltid kontrollera svaret. 200 kr ska vara en fjärdedel av 800 kr, och 200 · 4 = 800. Stämmer kontrollen är beräkningen rimlig.',
      ],
      bullets: [
        'Andel = procenttalet ÷ 100.',
        'Del = andel · det hela.',
        'Det hela = delen ÷ andelen.',
      ],
    },
    {
      heading: '4. Jämför andelar med procent',
      paragraphs: [
        'Procent är särskilt användbart när helheterna är olika stora. Om 12 av 20 elever i en klass och 30 av 60 elever i en annan klass väljer frukt, är det svårt att jämföra 12 med 30 direkt. I procent blir det 12/20 = 0,6 = 60 % och 30/60 = 0,5 = 50 %. Då syns det att den första klassen har den större andelen.',
        'Procent beskriver alltså en andel, inte ett antal. 60 % av 20 elever är 12 elever, medan 60 % av 60 elever är 36 elever. Samma procent kan ge olika många personer, beroende på hur stor helheten är.',
      ],
      bullets: [
        'Jämför alltid andelar mot andelar, inte antal mot antal.',
        'Ange vad det hela är. 30 % av vad?',
        'En andel av en helhet ligger mellan 0 % och 100 %.',
      ],
    },
  ],
  model: {
    title: 'Modell: andelen i tre former',
    formula: 'andel = delen ÷ det hela        procent = andel · 100 %',
    symbols: [
      { symbol: 'delen', meaning: 'den mängd du jämför, till exempel antalet elever som valde frukt' },
      { symbol: 'det hela', meaning: 'den totala mängden som delen jämförs med, till exempel hela klassen' },
      { symbol: 'andel', meaning: 'förhållandet mellan delen och det hela, skrivet som decimaltal eller bråk' },
      { symbol: 'procent', meaning: 'andelen uttryckt i hundradelar, alltså andelen gånger 100' },
    ],
    note: 'Det hela måste vara större än noll. Delen kan inte vara större än det hela när du beskriver en andel av en helhet, och därför blir andelen då högst 100 %.',
  },
  process: {
    title: 'Så räknar du med procent i tre steg',
    steps: [
      { label: '1. Bestäm det hela', text: 'Ta reda på vilket värde som är 100 %. Utan det hela går uppgiften inte att lösa.' },
      { label: '2. Gör om procenten', text: 'Dividera procenttalet med 100 så att du får ett decimaltal, till exempel 25 % = 0,25.' },
      { label: '3. Multiplicera', text: 'Multiplicera decimaltalet med det hela: 0,25 · 800 = 200.' },
      { label: '4. Kontrollera', text: 'Bedöm om svaret är rimligt. 25 % ska vara en fjärdedel, alltså mindre än hälften av det hela.' },
    ],
    note: 'Ett vanligt fel är att multiplicera procenttalet direkt med det hela, till exempel 25 · 800. Du måste först göra om procenten till hundradelar.',
  },
  examples: [
    {
      title: 'Exempel 1: skriv 3/5 som procent',
      prompt: 'Tre av fem elever i en grupp har cyklat till skolan. Hur många procent är det?',
      steps: [
        { label: '1. Skriv som division', text: '3/5 betyder 3 ÷ 5.' },
        { label: '2. Dividera', text: '3 ÷ 5 = 0,6.' },
        { label: '3. Gör om till procent', text: '0,6 · 100 = 60. Alltså 60 %.' },
        { label: '4. Kontrollera', text: 'Förläng bråket: 3/5 = 60/100, som är 60 %. Svaret stämmer.' },
      ],
      answer: 'Svar: 60 % av eleverna har cyklat.',
      interpretation: '60 % betyder 60 hundradelar av gruppen. Det är mer än hälften men mindre än alla, vilket stämmer med att 3 av 5 elever har cyklat.',
    },
    {
      title: 'Exempel 2: räkna 25 % av 800 kr',
      prompt: 'En jacka kostar 800 kr och säljs med 25 % rabatt. Hur många kronor är rabatten?',
      steps: [
        { label: '1. Bestäm det hela', text: 'Det hela är jackans ordinarie pris, 800 kr. Det är 100 %.' },
        { label: '2. Gör om procenten', text: '25 % = 25/100 = 0,25.' },
        { label: '3. Multiplicera', text: '0,25 · 800 = 200.' },
        { label: '4. Kontrollera', text: '200 · 4 = 800, och 25 % är en fjärdedel. Rabatten är alltså 200 kr.' },
      ],
      answer: 'Svar: Rabatten är 200 kr. Du betalar 800 − 200 = 600 kr.',
      interpretation: 'Rabatten är en andel av priset, inte ett fast belopp. Hade jackan kostat 1 600 kr hade samma 25 % rabatt varit 400 kr.',
    },
    {
      title: 'Exempel 3: jämför två klasser',
      prompt: 'I klass A valde 12 av 20 elever frukt. I klass B valde 30 av 60 elever frukt. Vilken klass har den största andelen?',
      steps: [
        { label: '1. Räkna klass A', text: '12 ÷ 20 = 0,6, alltså 60 %.' },
        { label: '2. Räkna klass B', text: '30 ÷ 60 = 0,5, alltså 50 %.' },
        { label: '3. Jämför', text: '60 % är större än 50 %, så klass A har den största andelen.' },
        { label: '4. Kontrollera', text: '12 är 60 % av 20, eftersom 0,6 · 20 = 12. 30 är 50 % av 60, eftersom 0,5 · 60 = 30.' },
      ],
      answer: 'Svar: Klass A har den största andelen, 60 % mot 50 %.',
      interpretation: 'Klass B har fler elever som valde frukt, 30 mot 12, men en mindre andel. Procent gör det möjligt att jämföra grupper av olika storlek rättvist.',
    },
  ],
  notes: [
    'Det hela måste vara större än 0 när du dividerar fram en andel.',
    'Procent av en helhet ligger mellan 0 % och 100 %. Ett procenttal över 100 % beskriver i stället en förändring eller en jämförelse mot ett mindre värde.',
    '1/3 går inte att skriva exakt i procent med hela tal. 1/3 ≈ 33,3 %, och då måste svaret avrundas.',
    'Procent och procentenheter är inte samma sak. Den skillnaden behandlas i årskurs 6.',
  ],
  connections: [
    'Procent bygger på bråk och decimaltal. Varje procenttal kan skrivas som ett bråk med nämnaren 100 och som ett decimaltal.',
    'I årskurs 6 används procent för att beskriva förändringar, till exempel prisökningar och rabatter. Då behöver du kunna räkna ut både andelen och det nya värdet.',
  ],
  misconceptions: [
    { myth: 'Att 25 % är samma sak som talet 25.', correction: '25 % betyder 25 hundradelar, alltså 0,25. Talet 25 är tjugofem hela.' },
    { myth: 'Att 1/5 är 5 %.', correction: '1 ÷ 5 = 0,2, som är 20 %. Femtedelen är alltså 20 %, inte 5 %.' },
    { myth: 'Att 50 % av 80 är 50 · 80.', correction: 'Du måste först göra om procenten: 50 % = 0,5. Sedan är 0,5 · 80 = 40.' },
    { myth: 'Att samma procent alltid ger samma antal.', correction: 'Procent är en andel. 10 % av 50 är 5, medan 10 % av 500 är 50.' },
  ],
  exam: [
    'Kunna förklara vad procent betyder och skriva 1 % som bråk och decimaltal.',
    'Kunna växla mellan bråk, decimaltal och procent.',
    'Kunna beräkna en viss procent av ett givet värde.',
    'Kunna räkna ut vilken andel en del utgör av det hela.',
    'Kunna jämföra andelar i två grupper av olika storlek.',
  ],
  inquiry: 'Räkna hur många i din klass som har ett husdjur. Skriv andelen som bråk, decimaltal och procent och jämför med en annan klass.',
  assessment: 'Du visar att du kan området när du kan växla mellan de tre formerna, förklara vad det hela är och använda procent för att jämföra andelar.',
};

const procentForandring = {
  title: 'Procent och förändring',
  figures: ['procent-rabatt'],
  summary: [
    'En procentuell förändring beskriver hur mycket ett värde har ändrats i förhållande till sitt ursprungliga värde. Förändringsfaktorn är det tal du multiplicerar utgångsvärdet med.',
    'Du lär dig skilja på ökning och minskning, räkna fram förändringsfaktorn, gå baklänges till ursprungsvärdet och skilja procent från procentenheter.',
  ],
  concepts: [
    { term: 'förändringsfaktor', text: 'Det tal du multiplicerar det gamla värdet med för att få det nya: förändringsfaktor = nytt värde ÷ gammalt värde. En ökning med 20 % ger faktorn 1,20.' },
    { term: 'procentuell förändring', text: 'Förändringen uttryckt i procent av utgångsvärdet: (förändringsfaktorn − 1) · 100 %. Positivt resultat är en ökning, negativt en minskning.' },
    { term: 'utgångsvärde', text: 'Det gamla värdet som förändringen räknas från, alltså det som är 100 % före förändringen.' },
    { term: 'procentenhet', text: 'Skillnaden mellan två andelar som redan är angivna i procent. Att gå från 20 % till 25 % är en ökning med 5 procentenheter.' },
    { term: 'rabatt', text: 'En minskning av priset uttryckt i procent. 25 % rabatt betyder att du betalar 75 % av priset, alltså förändringsfaktorn 0,75.' },
  ],
  intro: [
    'Du kan redan räkna ut en andel av ett värde, till exempel 25 % av 800 kr. Nu vänder vi på frågan: hur stor är förändringen när ett värde går från ett tal till ett annat, och hur räknar du ut det nya värdet direkt?',
    'Procentuella förändringar finns överallt: priser som höjs, löner som justeras och värden som ökar eller minskar över tid. Förändringsfaktorn gör alla dessa beräkningar till en enda multiplikation och gör det möjligt att gå baklänges från ett nytt värde till det ursprungliga.',
  ],
  parts: [
    {
      heading: '1. Förändringsfaktorn och varför den fungerar',
      paragraphs: [
        'Förändringsfaktorn beskriver förhållandet mellan det nya värdet och det gamla värdet. Den räknas fram genom division: förändringsfaktor = nytt värde ÷ gammalt värde. Faktorn 1,2 betyder att det nya värdet är 1,2 gånger det gamla.',
        'Formeln fungerar eftersom det gamla värdet är 100 %, alltså 1. Om värdet ökar med 20 % blir det nya värdet 100 % + 20 % = 120 %, som är 1,20. Om värdet i stället minskar med 20 % blir det 80 % kvar, som är 0,80. Faktorn samlar hela förändringen i ett enda tal.',
        'Att räkna med faktorn är säkrare än att räkna ut förändringen i kronor först. Du behöver bara multiplicera: nytt värde = gammalt värde · förändringsfaktor. Faktorn kan också användas baklänges genom division: gammalt värde = nytt värde ÷ förändringsfaktor.',
      ],
      bullets: [
        'Faktor större än 1: värdet har ökat.',
        'Faktor lika med 1: värdet är oförändrat.',
        'Faktor mellan 0 och 1: värdet har minskat.',
      ],
    },
    {
      heading: '2. Fall 1: en ökning',
      paragraphs: [
        'När förändringsfaktorn är större än 1 har värdet ökat. En höjning med 20 % ger faktorn 1 + 0,20 = 1,20. Det nya värdet är då 120 % av det gamla.',
        'För att få den procentuella ökningen tar du faktorn minus 1 och multiplicerar med 100: (1,20 − 1) · 100 % = 20 %. Ett positivt resultat betyder alltid en ökning. En fördubbling motsvarar faktorn 2, alltså en ökning med 100 %.',
      ],
      bullets: [
        'Ökning med 10 % → faktor 1,10',
        'Ökning med 25 % → faktor 1,25',
        'Ökning med 100 % → faktor 2,00',
      ],
    },
    {
      heading: '3. Fall 2: en minskning',
      paragraphs: [
        'När förändringsfaktorn ligger mellan 0 och 1 har värdet minskat. En sänkning med 25 % ger faktorn 1 − 0,25 = 0,75. Det nya värdet är då 75 % av det gamla.',
        'Den procentuella minskningen räknas som (1 − faktorn) · 100 %, eller med samma formel som vid ökning: (faktorn − 1) · 100 %. Då blir svaret negativt, till exempel −25 %, och det negativa tecknet visar att det är en minskning. Båda skrivsätten är korrekta; välj ett och var tydlig med vad tecknet betyder.',
      ],
      bullets: [
        'Minskning med 10 % → faktor 0,90',
        'Minskning med 25 % → faktor 0,75',
        'Minskning med 50 % → faktor 0,50',
      ],
    },
    {
      heading: '4. Fall 3: ingen förändring',
      paragraphs: [
        'Om förändringsfaktorn är exakt 1 har värdet inte ändrats. Det nya värdet är lika stort som det gamla, och den procentuella förändringen är 0 %.',
        'Faktorn 1 är också en kontrollpunkt när du räknar. Får du faktorn 1 efter en höjning och en sänkning betyder det att slutvärdet är tillbaka på utgångsvärdet. Det inträffar dock bara i särskilda fall, till exempel en höjning med 25 % följd av en sänkning med 20 %, eftersom 1,25 · 0,80 = 1,00.',
      ],
    },
    {
      heading: '5. Procent eller procentenheter',
      paragraphs: [
        'Procent och procentenheter beskriver olika saker och får inte blandas ihop. Om en andel ökar från 20 % till 25 % är ökningen 5 procentenheter. Den relativa ökningen är däremot 5/20 = 0,25, alltså 25 %.',
        'Skillnaden beror på vad förändringen jämförs med. Procentenheter är en skillnad mellan två procenttal. Procent är en förändring i förhållande till utgångsvärdet. Därför blir den relativa ökningen stor när utgångsvärdet är litet.',
      ],
      bullets: [
        '20 % → 25 %: +5 procentenheter och +25 % relativt.',
        '40 % → 50 %: +10 procentenheter och +25 % relativt.',
        '20 % → 30 %: +10 procentenheter och +50 % relativt.',
      ],
    },
    {
      heading: '6. Flera förändringar efter varandra',
      paragraphs: [
        'När ett värde förändras flera gånger i följd multipliceras förändringsfaktorerna. Två höjningar med 10 % ger 1,10 · 1,10 = 1,21, alltså en sammanlagd ökning med 21 % och inte 20 %.',
        'Anledningen är att den andra höjningen räknas på det nya, högre värdet. Därför får den andra höjningen större effekt i kronor räknat. Samma sak gäller vid sänkningar: 0,90 · 0,90 = 0,81, alltså 19 % minskning totalt.',
      ],
      bullets: [
        'Höjning 20 % och sedan 50 %: 1,20 · 1,50 = 1,80, alltså +80 %.',
        'Sänkning 20 % och sedan 50 %: 0,80 · 0,50 = 0,40, alltså −60 %.',
        'Höjning 25 % och sedan sänkning 20 %: 1,25 · 0,80 = 1,00, alltså oförändrat.',
      ],
    },
  ],
  model: {
    title: 'Modell: förändringsfaktor',
    formula: 'förändringsfaktor = nytt värde ÷ gammalt värde        nytt värde = gammalt värde · förändringsfaktor        procentuell förändring = (förändringsfaktor − 1) · 100 %',
    symbols: [
      { symbol: 'gammalt värde', meaning: 'utgångsvärdet före förändringen, det som är 100 %' },
      { symbol: 'nytt värde', meaning: 'värdet efter förändringen' },
      { symbol: 'förändringsfaktor', meaning: 'förhållandet mellan nytt och gammalt värde, till exempel 1,20 vid 20 % ökning' },
      { symbol: '%', meaning: 'procent, hundradelar. 20 % = 20/100 = 0,20' },
    ],
    note: 'Det gamla värdet måste vara skilt från 0, eftersom du dividerar med det. För icke-negativa värden kan förändringsfaktorn inte bli negativ. Faktorn 0 betyder att det nya värdet är 0.',
  },
  process: {
    title: 'Så räknar du med förändringsfaktor',
    steps: [
      { label: '1. Bestäm utgångsvärdet', text: 'Skriv upp det gamla värdet. Det är 100 % och det du jämför med.' },
      { label: '2. Bestäm förändringen', text: 'Läs om det är en ökning eller en minskning och hur många procent.' },
      { label: '3. Skriv faktorn', text: 'Ökning: 1 + procenten i decimalform. Minskning: 1 − procenten i decimalform.' },
      { label: '4. Multiplicera', text: 'Nytt värde = gammalt värde · förändringsfaktor.' },
      { label: '5. Räkna baklänges vid behov', text: 'Gammalt värde = nytt värde ÷ förändringsfaktor. Dra inte av samma procent.' },
      { label: '6. Tolka och kontrollera', text: 'Avgör om svaret är en ökning eller minskning och om storleken är rimlig.' },
    ],
    note: 'Ett vanligt fel är att addera procenttal vid flera förändringar. Faktorerna ska multipliceras, eftersom varje förändring utgår från ett nytt värde.',
  },
  examples: [
    {
      title: 'Exempel 1: en ökning',
      prompt: 'Ett kilo bananer kostade 25 kr och kostar nu 30 kr. Hur många procent har priset ökat?',
      steps: [
        { label: '1. Bestäm värdena', text: 'Gammalt värde = 25 kr. Nytt värde = 30 kr.' },
        { label: '2. Räkna ut faktorn', text: '30 ÷ 25 = 1,2.' },
        { label: '3. Räkna om till procent', text: '(1,2 − 1) · 100 % = 0,2 · 100 % = 20 %.' },
        { label: '4. Kontrollera', text: '20 % av 25 kr är 0,20 · 25 = 5 kr. 25 + 5 = 30 kr. Svaret stämmer.' },
      ],
      answer: 'Svar: Priset har ökat med 20 %.',
      interpretation: 'Faktorn 1,2 betyder att det nya priset är 120 % av det gamla. Ökningen är 5 kr, och de 5 kronorna är en femtedel av 25 kr, alltså 20 %.',
    },
    {
      title: 'Exempel 2: en minskning',
      prompt: 'En jacka kostade 800 kr och kostar nu 600 kr. Hur många procent har priset minskat?',
      steps: [
        { label: '1. Bestäm värdena', text: 'Gammalt värde = 800 kr. Nytt värde = 600 kr.' },
        { label: '2. Räkna ut faktorn', text: '600 ÷ 800 = 0,75.' },
        { label: '3. Räkna om till procent', text: '(1 − 0,75) · 100 % = 0,25 · 100 % = 25 %. Med formeln (faktorn − 1) · 100 % blir svaret −25 %, som betyder en minskning.' },
        { label: '4. Kontrollera', text: '25 % av 800 kr är 0,25 · 800 = 200 kr. 800 − 200 = 600 kr. Svaret stämmer.' },
      ],
      answer: 'Svar: Priset har minskat med 25 %.',
      interpretation: 'Faktorn 0,75 betyder att du betalar 75 % av det gamla priset. Minskningen är 200 kr, och 200 är en fjärdedel av 800, alltså 25 %.',
    },
    {
      title: 'Exempel 3: räkna baklänges',
      prompt: 'Efter en höjning med 20 % kostar en vara 480 kr. Vad kostade varan före höjningen?',
      steps: [
        { label: '1. Bestäm faktorn', text: 'En höjning med 20 % ger förändringsfaktorn 1 + 0,20 = 1,20.' },
        { label: '2. Ställ upp sambandet', text: 'Gammalt värde · 1,20 = 480 kr.' },
        { label: '3. Dividera', text: 'Gammalt värde = 480 ÷ 1,20 = 400 kr.' },
        { label: '4. Kontrollera', text: '400 · 1,20 = 480 kr. Svaret stämmer.' },
      ],
      answer: 'Svar: Varan kostade 400 kr före höjningen.',
      interpretation: 'Höjningen är 80 kr, och 80 kr är 20 % av 400 kr. Att dra av 20 % från 480 kr hade gett 384 kr, vilket är fel eftersom procentsatsen då räknas på fel utgångsvärde.',
    },
  ],
  notes: [
    'Det gamla värdet får inte vara 0 när du räknar ut förändringsfaktorn, eftersom du dividerar med det.',
    'För icke-negativa värden kan förändringsfaktorn inte bli negativ. En faktor på 0 betyder att det nya värdet är 0, inte en minskning med 100 %.',
    'Procentenheter och procent är olika mått. Skriv vilket av dem du menar.',
    'Vid flera förändringar multipliceras faktorerna. Procenttalen får inte adderas.',
  ],
  connections: [
    'Förändringsfaktorn bygger på bråk och decimaltal: 20 % är 0,20, och faktorn 1,20 är samma sak som 120/100.',
    'I årskurs 7–9 används förändringsfaktorn för ränta, lån och upprepade förändringar över tid. Då är det avgörande att kunna multiplicera faktorer och att kunna räkna baklänges.',
  ],
  misconceptions: [
    { myth: 'Att en höjning med 25 % och en sänkning med 25 % tar ut varandra.', correction: 'Faktorerna 1,25 och 0,75 ger produkten 0,9375, alltså en minskning med 6,25 %. Utgångsvärdet ändras mellan stegen.' },
    { myth: 'Att man räknar baklänges genom att dra av samma procent.', correction: 'Du ska dividera med förändringsfaktorn. 480 kr efter en höjning med 20 % ger 480 ÷ 1,20 = 400 kr, inte 480 − 96 = 384 kr.' },
    { myth: 'Att 20 % och 20 procentenheter är samma sak.', correction: 'Procentenheter är skillnaden mellan två procenttal. Procent är en relativ förändring. 20 % → 25 % är 5 procentenheter men 25 % ökning.' },
    { myth: 'Att två höjningar med 10 % ger 20 % ökning.', correction: 'Faktorerna multipliceras: 1,10 · 1,10 = 1,21, alltså 21 % ökning.' },
    { myth: 'Att förändringsfaktorn kan vara negativ när värdet minskar.', correction: 'Faktorn ligger mellan 0 och 1 vid en minskning. Negativ faktor skulle kräva ett negativt värde, vilket inte är möjligt för priser och antal.' },
  ],
  exam: [
    'Kunna förklara vad förändringsfaktorn är och varför den fungerar.',
    'Kunna skriva förändringsfaktorn för en given procentuell ökning eller minskning.',
    'Kunna beräkna det nya värdet med hjälp av faktorn.',
    'Kunna beräkna den procentuella förändringen mellan två värden.',
    'Kunna räkna baklänges till utgångsvärdet genom division.',
    'Kunna skilja på procent och procentenheter.',
  ],
  inquiry: 'Jämför priset på samma vara i två butiker under tre veckor. Beräkna förändringsfaktorn mellan veckorna och undersök om två förändringar i följd ger samma resultat som en sammanlagd förändring med summan av procenttalen.',
  assessment: 'Du visar att du kan området när du kan välja rätt faktor, räkna både framåt och bakåt och förklara skillnaden mellan procent och procentenheter.',
};

brakDecimal.example = { title: brakDecimal.examples[0].title, steps: brakDecimal.examples[0].steps };
brakDecimalProcent.example = { title: brakDecimalProcent.examples[0].title, steps: brakDecimalProcent.examples[0].steps };
procentForandring.example = { title: procentForandring.examples[0].title, steps: procentForandring.examples[0].steps };

export const matematikMellan = {
  4: { 'Bråk och decimaltal': brakDecimal },
  5: { 'Bråk, decimal och procent': brakDecimalProcent },
  6: { 'Procent och förändring': procentForandring },
};
