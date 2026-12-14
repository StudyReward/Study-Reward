// Matematik – nivå 1b (Gy25) med färdigskrivna kapitel.
//
// Varje kapitel följer samma didaktiska struktur som grundskolans teorikapitel:
// introduktion, delområden, begrepp, modell, arbetsgång, genomräknat exempel,
// missuppfattningar, sammanfattning och provpunkter.

export const matematik1b = {
  'tal-rakneregler': {
    title: 'Tal, räkneregler och matematiska resonemang',
    summary:
      'Räknelagarna, prioriteringsreglerna och de olika talmängderna är grunden för all räkning på gymnasiet. Kapitlet tränar också skillnaden mellan att räkna ut ett svar och att argumentera för att svaret måste vara rätt.',
    concepts: ['räknelag', 'prioriteringsregel', 'talmängd', 'motexempel', 'rimlighetsbedömning'],
    intro: [
      'På gymnasiet räcker det inte att kunna räkna rätt. Du ska också kunna förklara varför en metod fungerar och varför ett påstående gäller för alla tal, inte bara för de tal du råkade pröva.',
      'Det här kapitlet repeterar räknelagarna och bygger vidare till ett matematiskt resonemang där varje steg har ett skäl.',
    ],
    parts: [
      {
        heading: 'Räknelagar och prioritering',
        paragraphs: [
          'Addition och multiplikation är kommutativa, vilket betyder att ordningen inte spelar roll: a + b = b + a och a · b = b · a. Subtraktion och division är inte kommutativa, så 7 − 3 är inte samma sak som 3 − 7.',
          'Den associativa lagen gör att parenteser kan flyttas vid addition och multiplikation, medan den distributiva lagen kopplar ihop dem: a(b + c) = ab + ac. Den lagen är grunden för all algebraisk förenkling.',
          'Prioriteringsreglerna bestämmer ordningen: parenteser först, sedan potenser, därefter multiplikation och division från vänster till höger, och sist addition och subtraktion. Bryts ordningen blir svaret fel även om varje delsteg är korrekt.',
        ],
      },
      {
        heading: 'Talmängder och talens egenskaper',
        paragraphs: [
          'De naturliga talen 0, 1, 2, 3 … utökas med negativa tal till de hela talen. Bråk mellan hela tal ger de rationella talen, och tal som √2 eller π är irrationella eftersom de inte kan skrivas som ett exakt bråk.',
          'Varje rationellt tal kan skrivas i decimalform, men decimalutvecklingen blir antingen ändlig eller periodisk. Att 1/3 = 0,333… är alltså inte en avrundning utan ett exakt värde.',
          'Primtal, delbarhet och faktorisering används när bråk ska förkortas eller när gemensamma nämnare behövs. Att faktorisera i primfaktorer gör det lätt att hitta den minsta gemensamma nämnaren.',
        ],
      },
      {
        heading: 'Resonemang och bevisidé',
        paragraphs: [
          'Ett påstående kan motbevisas med ett enda motexempel. Att pröva tio tal som alla stämmer bevisar däremot ingenting, eftersom det elfte talet kan bryta mönstret.',
          'För att visa att något gäller för alla tal behövs ett algebraiskt argument. Vill du visa att summan av två udda tal är jämn kan du skriva talen som 2n + 1 och 2m + 1, och då blir summan 2(n + m + 1), vilket är ett jämnt tal.',
          'Rimlighetsbedömning hör till resonemanget. Ett svar som 0,3 liter när frågan gäller en full badtunna är felaktigt även om uträkningen är korrekt utförd, eftersom storleksordningen inte stämmer.',
        ],
      },
    ],
    model: {
      title: 'Modell: räknelagarna',
      formula: 'a(b + c) = ab + ac        a/b + c/d = (ad + bc)/bd',
      symbols: [
        { symbol: 'a, b, c', meaning: 'tal som kan vara positiva, negativa eller noll' },
        { symbol: 'a(b + c)', meaning: 'produkten av a och parentesens summa' },
        { symbol: 'b, d', meaning: 'nämnare, som inte får vara noll' },
        { symbol: 'MGN', meaning: 'minsta gemensamma nämnare vid addition av bråk' },
      ],
      note: 'Den distributiva lagen gäller även åt andra hållet: ab + ac = a(b + c). Att bryta ut en gemensam faktor är ofta det som gör en förenkling möjlig.',
    },
    process: {
      title: 'Räkna och argumentera steg för steg',
      steps: [
        { label: '1. Läs uttrycket', text: 'Identifiera vilka räknesätt som ingår och om det finns parenteser eller potenser.' },
        { label: '2. Följ prioriteringsordningen', text: 'Börja med parenteser och potenser, fortsätt med multiplikation och division, avsluta med addition och subtraktion.' },
        { label: '3. Skriv mellanled', text: 'Skriv ett nytt led för varje förändring. Då syns det vilken lag som används och var ett fel uppstår.' },
        { label: '4. Kontrollera med ett tal', text: 'Sätt in ett enkelt värde i ursprungsuttrycket och i det förenklade uttrycket. Samma värde betyder att förenklingen kan vara riktig.' },
        { label: '5. Bedöm rimligheten', text: 'Jämför svaret med en överslagsräkning. Avviker svaret kraftigt är något fel i uppställningen.' },
      ],
      note: 'Ett motexempel räcker för att visa att ett påstående är falskt. För att visa att det är sant krävs ett argument som gäller alla tal.',
    },
    example: {
      title: 'Genomräknat exempel: förenkla och motivera',
      steps: [
        { label: '1. Utgå från uttrycket', text: 'Förenkla 3(x + 4) − 2(x − 1).' },
        { label: '2. Utveckla parenteserna', text: '3x + 12 − 2x + 2. Minustecknet framför parentesen byter tecken på båda termerna.' },
        { label: '3. Samla termerna', text: '3x − 2x = x och 12 + 2 = 14, så uttrycket blir x + 14.' },
        { label: '4. Kontrollera', text: 'Med x = 2 ger originalet 3 · 6 − 2 · 1 = 16 och det förenklade 2 + 14 = 16. Värdena stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Minus framför en parentes ändrar bara första termen.', correction: 'Minustecknet gäller hela parentesen, så alla termer byter tecken: −(a + b) = −a − b.' },
      { myth: 'Ett påstående som stämmer för tio tal är bevisat.', correction: 'Tio exempel visar bara att påståendet kan vara sant. Ett enda motexempel eller ett algebraiskt argument avgör saken.' },
      { myth: 'Bråk med olika nämnare adderas genom att addera nämnarna.', correction: 'Bråk måste först skrivas med gemensam nämnare. Att addera nämnarna ger ett felaktigt värde, som 1/2 + 1/2 = 2/4 i stället för 1.' },
      { myth: 'Roten ur ett tal kan vara negativ när talet är positivt.', correction: 'Kvadratroten ur ett positivt tal är definitionsmässigt den positiva lösningen. Ekvationen x² = 9 har däremot två lösningar, 3 och −3.' },
    ],
    exam: [
      'Kunna redogöra för och använda räknelagarna.',
      'Kunna förenkla uttryck med parenteser och negativa tecken.',
      'Kunna avgöra om ett påstående motbevisas av ett motexempel.',
      'Kunna föra ett algebraiskt resonemang om udda och jämna tal.',
      'Kunna bedöma rimligheten i ett beräknat svar.',
      'Kunna växla mellan bråk, decimaltal och procent.',
    ],
    inquiry: 'Undersök när uttrycket n² + n alltid blir ett jämnt tal och förklara varför med algebra.',
    assessment:
      'Du visar att du kan området när du kan räkna korrekt, motivera varje steg och avgöra om ett påstående gäller för alla tal eller bara för några.',
  },

  'algebraiska-uttryck': {
    title: 'Algebraiska uttryck och formler',
    summary:
      'Ett algebraiskt uttryck beskriver ett samband med variabler. Kapitlet handlar om att förenkla, utveckla och faktorisera uttryck samt att lösa ut en variabel ur en formel.',
    concepts: ['variabel', 'koefficient', 'utveckla', 'faktorisera', 'lösa ut'],
    intro: [
      'Algebra är ett språk för samband. I stället för att räkna på ett enda fall kan du skriva ett uttryck som gäller för alla värden på variabeln.',
      'Kapitlet tränar de operationer som återkommer i alla senare matematikkurser: förenkling, utveckling av parenteser, faktorisering och omformning av formler.',
    ],
    parts: [
      {
        heading: 'Variabler, termer och koefficienter',
        paragraphs: [
          'En term är en del av ett uttryck som binds samman med plus eller minus. I uttrycket 5x − 3y + 7 är 5x, −3y och 7 tre termer, där 5 och −3 är koefficienter.',
          'Bara likformiga termer kan slås samman. 5x och 3x är likformiga eftersom variabeln och exponenten är desamma, medan 5x och 5x² inte är det.',
          'Ett uttrycks värde beräknas genom att sätta in ett tal för variabeln. Då måste hela uttrycket räknas ut med prioriteringsreglerna, inte bara den del som variabeln står i.',
        ],
      },
      {
        heading: 'Utveckla och faktorisera',
        paragraphs: [
          'Att utveckla en parentes innebär att multiplicera in varje term: (x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6. Varje term i första parentesen multipliceras med varje term i den andra.',
          'Faktorisering är motsatt operation. Först letas en gemensam faktor, sedan används konjugatregeln a² − b² = (a + b)(a − b) eller kvadreringsreglerna.',
          'Att faktorisera är avgörande när en ekvation ska lösas. Om en produkt är noll måste minst en faktor vara noll, vilket ger lösningarna direkt.',
        ],
      },
      {
        heading: 'Formler och att lösa ut variabler',
        paragraphs: [
          'En formel är ett samband mellan storheter, som s = v · t. Att lösa ut en variabel innebär att göra den ensam i ena ledet genom att utföra samma operation på båda sidor.',
          'Ordningen spelar roll. Ska t ensamt kvarstå i s = v · t divideras båda leden med v, vilket ger t = s/v. Division med noll är aldrig tillåten, så v ≠ 0 måste anges.',
          'När en formel har flera variabler kan samma omformning behöva göras i flera steg. Varje steg ska vara en tillåten operation på hela ekvationen.',
        ],
      },
    ],
    model: {
      title: 'Modell: kvadrerings- och konjugatregeln',
      formula: '(a + b)² = a² + 2ab + b²        (a + b)(a − b) = a² − b²',
      symbols: [
        { symbol: 'a, b', meaning: 'tal eller uttryck som kvadreras eller multipliceras' },
        { symbol: '(a + b)²', meaning: 'produkten av parentesen med sig själv' },
        { symbol: '2ab', meaning: 'den dubbla produkten, som ofta glöms bort' },
        { symbol: 'a² − b²', meaning: 'differensen mellan två kvadrater' },
      ],
      note: 'Reglerna kan härledas genom att multiplicera parenteserna. Att härleda dem själv är ett säkrare sätt att komma ihåg dem än att memorera.',
    },
    process: {
      title: 'Förenkla ett algebraiskt uttryck',
      steps: [
        { label: '1. Ta bort parenteser', text: 'Multiplicera in och håll reda på tecken, särskilt när ett minustecken står framför parentesen.' },
        { label: '2. Samla likformiga termer', text: 'Addera koefficienterna för termer med samma variabel och exponent.' },
        { label: '3. Faktorisera vid behov', text: 'Bryt ut gemensamma faktorer eller använd konjugat- och kvadreringsreglerna.' },
        { label: '4. Pröva med ett tal', text: 'Sätt in ett enkelt värde i uttrycket före och efter förenklingen och jämför resultaten.' },
        { label: '5. Ange villkor', text: 'Skriv ut om någon nämnare inte får vara noll eller om något annat villkor gäller.' },
      ],
      note: 'En förenkling ska ge ett uttryck som är lika med det ursprungliga för alla tillåtna värden på variabeln.',
    },
    example: {
      title: 'Genomräknat exempel: lös ut en variabel',
      steps: [
        { label: '1. Utgå från formeln', text: 'Arean av en triangel är A = b · h / 2. Lös ut höjden h.' },
        { label: '2. Multiplicera med 2', text: '2A = b · h. Samma operation görs i båda leden.' },
        { label: '3. Dividera med b', text: 'h = 2A / b, förutsatt att b ≠ 0.' },
        { label: '4. Kontrollera', text: 'Med A = 12 och b = 6 blir h = 24/6 = 4. Insatt i originalformeln ger 6 · 4 / 2 = 12, vilket stämmer.' },
      ],
    },
    misconceptions: [
      { myth: '(a + b)² är lika med a² + b².', correction: 'Kvadrering av en summa ger även den dubbla produkten 2ab. Utan den termen blir resultatet för litet.' },
      { myth: 'Parenteser kan tas bort utan att tecknen ändras.', correction: 'Ett minustecken framför parentesen ändrar tecken på alla termer inuti. Utan det bytet blir uttrycket fel.' },
      { myth: 'Ett uttryck är färdigförenklat när alla parenteser är borta.', correction: 'Efter utveckling ska likformiga termer samlas, och ibland blir faktorisering den enklaste formen.' },
      { myth: 'Man får dividera med vilken variabel som helst.', correction: 'Division med noll är inte definierad. Därför måste villkor som b ≠ 0 anges när en variabel står i nämnaren.' },
    ],
    exam: [
      'Kunna förenkla uttryck med parenteser och potenser.',
      'Kunna utveckla produkten av två parenteser.',
      'Kunna faktorisera med gemensam faktor och konjugatregeln.',
      'Kunna lösa ut en variabel ur en formel.',
      'Kunna ange villkor för att ett uttryck ska vara definierat.',
      'Kunna kontrollera en förenkling med insatta värden.',
    ],
    inquiry: 'Visa med algebra varför (a + b)² alltid är större än a² + b² när a och b är positiva.',
    assessment:
      'Du visar att du kan området när du kan förenkla uttryck steg för steg, motivera varje operation och kontrollera resultatet.',
  },

  'ekvationer-problemlosning': {
    title: 'Ekvationer och problemlösning',
    summary:
      'En ekvation är en fråga om vilket värde som gör två uttryck lika. Kapitlet behandlar linjära och enkla andragradsekvationer samt hur en textuppgift översätts till en ekvation.',
    concepts: ['ekvation', 'balansmetod', 'nollprodukt', 'pq-formeln', 'prövning'],
    intro: [
      'Ekvationer är matematikens sätt att ställa en fråga med ett okänt svar. Metoden bygger på att samma operation utförs på båda sidor så att likheten bevaras.',
      'Kapitlet tränar linjära ekvationer, andragradsekvationer och den viktigaste färdigheten i problemlösning: att översätta en text till matematik.',
    ],
    parts: [
      {
        heading: 'Linjära ekvationer',
        paragraphs: [
          'En linjär ekvation har variabeln i första potensen, som 3x + 5 = 20. Den löses genom att variabeltermerna samlas på ena sidan och konstanterna på den andra.',
          'Balansmetoden innebär att varje operation görs på hela båda leden. Subtraheras 5 från vänster led måste 5 också subtraheras från höger led.',
          'En ekvation kan ha en lösning, ingen lösning eller oändligt många. 2x + 1 = 2x + 3 saknar lösning, medan 2(x + 1) = 2x + 2 gäller för alla x.',
        ],
      },
      {
        heading: 'Andragradsekvationer',
        paragraphs: [
          'En andragradsekvation kan skrivas ax² + bx + c = 0 med a ≠ 0. Är ekvationen faktoriserbar ger nollproduktmetoden lösningarna snabbt.',
          'När ekvationen inte är enkel att faktorisera används pq-formeln efter att koefficienten framför x² gjorts till ett. Då fås lösningarna ur x = −p/2 ± √((p/2)² − q).',
          'Diskriminanten (p/2)² − q avgör antalet lösningar. Är den positiv finns två reella lösningar, är den noll finns en och är den negativ saknas reella lösningar.',
        ],
      },
      {
        heading: 'Från text till ekvation',
        paragraphs: [
          'Börja med att införa en variabel och skriv tydligt vad den står för. Därefter översätts varje upplysning i texten till ett matematiskt uttryck.',
          'Pröva alltid lösningen mot den ursprungliga texten, inte bara mot ekvationen. En lösning som x = −4 kan vara matematiskt korrekt men omöjlig om x står för en längd.',
          'Svara med enhet och sammanhang. Ett svar utan enhet är ofta ofullständigt, eftersom frågan gällde en storhet och inte bara ett tal.',
        ],
      },
    ],
    model: {
      title: 'Modell: pq-formeln',
      formula: 'x² + px + q = 0        x = −p/2 ± √((p/2)² − q)',
      symbols: [
        { symbol: 'p', meaning: 'koefficienten framför x när koefficienten framför x² är 1' },
        { symbol: 'q', meaning: 'konstanttermen i ekvationen' },
        { symbol: '±', meaning: 'att både plus och minus ger en lösning' },
        { symbol: 'D', meaning: 'diskriminanten, som avgör antalet reella lösningar' },
      ],
      note: 'Formeln fungerar bara efter att ekvationen skrivits som x² + px + q = 0. Dividera först hela ekvationen med koefficienten framför x².',
    },
    process: {
      title: 'Lös en textuppgift med ekvation',
      steps: [
        { label: '1. Inför en variabel', text: 'Skriv vad variabeln betecknar, till exempel att x är antalet minuter.' },
        { label: '2. Ställ upp ekvationen', text: 'Översätt varje upplysning till ett uttryck och sätt de två sidorna lika.' },
        { label: '3. Förenkla båda leden', text: 'Utveckla parenteser och samla likformiga termer innan ekvationen löses.' },
        { label: '4. Lös ekvationen', text: 'Använd balansmetoden eller pq-formeln beroende på gradtal.' },
        { label: '5. Pröva och tolka', text: 'Sätt in lösningen i texten, kontrollera enheten och förkasta orimliga lösningar.' },
      ],
      note: 'En ekvation kan ge flera lösningar medan problemet bara har en rimlig. Tolkningen är en del av lösningen.',
    },
    example: {
      title: 'Genomräknat exempel: andragradsekvation',
      steps: [
        { label: '1. Utgå från ekvationen', text: 'Lös x² − 6x + 5 = 0.' },
        { label: '2. Identifiera p och q', text: 'Här är p = −6 och q = 5.' },
        { label: '3. Sätt in i formeln', text: 'x = 3 ± √(9 − 5) = 3 ± 2.' },
        { label: '4. Ange lösningarna', text: 'x = 5 eller x = 1. Insatta i ekvationen ger båda noll.' },
      ],
    },
    misconceptions: [
      { myth: 'Man kan addera olika mycket till de två leden.', correction: 'Likheten bevaras bara om samma operation görs på hela båda leden. Annars är ekvationen inte längre ekvivalent med den ursprungliga.' },
      { myth: 'En andragradsekvation har alltid två lösningar.', correction: 'Antalet reella lösningar beror på diskriminanten. Är den noll finns en lösning, och är den negativ saknas reella lösningar.' },
      { myth: 'pq-formeln kan användas direkt på 2x² + 4x − 6 = 0.', correction: 'Koefficienten framför x² måste vara 1. Dividera hela ekvationen med 2 först, annars blir p och q fel.' },
      { myth: 'Alla lösningar till ekvationen är svar på problemet.', correction: 'Lösningen måste också vara möjlig i sammanhanget. Negativa längder eller tider förkastas även om de löser ekvationen.' },
    ],
    exam: [
      'Kunna lösa linjära ekvationer med balansmetoden.',
      'Kunna avgöra om en ekvation saknar lösning eller har oändligt många.',
      'Kunna lösa andragradsekvationer med nollprodukt och pq-formel.',
      'Kunna tolka diskriminanten.',
      'Kunna ställa upp en ekvation från en textuppgift.',
      'Kunna pröva och värdera lösningar i sitt sammanhang.',
    ],
    inquiry: 'Undersök hur antalet lösningar till x² + px + q = 0 beror på q när p hålls konstant.',
    assessment:
      'Du visar att du kan området när du kan ställa upp, lösa och tolka ekvationer och förklara varje steg i lösningen.',
  },

  'procent-proportionalitet': {
    title: 'Procent, förändringsfaktor och proportionalitet',
    summary:
      'Procent och proportionalitet används i privatekonomi, statistik och naturvetenskap. Kapitlet tränar förändringsfaktor, procentenheter och proportionella samband.',
    concepts: ['procent', 'förändringsfaktor', 'procentenhet', 'proportionalitet', 'index'],
    intro: [
      'Procent betyder hundradelar, men de flesta fel uppstår inte i räkningen utan i tolkningen. Skillnaden mellan procent och procentenheter är avgörande för att förstå en förändring.',
      'Proportionella samband återkommer i allt från recept till densitet och hastighet. Kapitlet visar hur de kan beskrivas med en konstant och en rät linje genom origo.',
      'Förändringsfaktorn är verktyget som gör en procentuell förändring till en enda multiplikation. Med den kan tre fall hanteras på samma sätt: en ökning (faktor större än 1), en minskning (faktor mellan 0 och 1) och ingen förändring alls (faktor exakt 1).',
    ],
    parts: [
      {
        heading: 'Procent och förändringsfaktor',
        paragraphs: [
          'En ökning med 20 procent motsvarar förändringsfaktorn 1,20 och en minskning med 20 procent faktorn 0,80. Faktorerna gör det möjligt att kedja flera förändringar genom multiplikation.',
          'Upprepade förändringar multipliceras. Två höjningar på 10 procent ger 1,10 · 1,10 = 1,21, alltså 21 procents ökning och inte 20.',
          'Vid jämförelse bakåt divideras med förändringsfaktorn. Har priset efter en höjning blivit 120 kronor med faktorn 1,20 var ursprungspriset 120/1,20 = 100 kronor.',
        ],
      },
      {
        heading: 'Tre fall: ökning, minskning och ingen förändring',
        paragraphs: [
          'Fall 1: en ökning. Det nya värdet är större, så faktorn blir större än 1. En banan kostar 25 kronor och höjs till 30 kronor. Då är f = 30 / 25 = 1,2, vilket motsvarar (1,2 − 1) · 100 % = 20 % ökning. Ökningen är 5 kronor, och 5 / 25 = 0,2.',
          'Fall 2: en minskning. Det nya värdet är mindre, så faktorn ligger mellan 0 och 1. En jacka kostar 800 kronor och sänks till 600 kronor. Då är f = 600 / 800 = 0,75, vilket motsvarar (1 − 0,75) · 100 % = 25 % minskning. Minskningen är 200 kronor, och 200 / 800 = 0,25.',
          'Fall 3: ingen förändring. Om det nya värdet är lika stort som det gamla blir f = 1 och den procentuella förändringen 0 %. Faktorn 1 är neutral: att multiplicera med 1 ändrar inget värde.',
          'Riktningen läses direkt ur faktorn: f > 1 ger ökning, 0 < f < 1 ger minskning och f = 1 ger oförändrat värde. Ett negativt f kan inte uppstå när båda värdena är icke-negativa, eftersom kvoten av två positiva tal är positiv. Faktorn 0 betyder att det nya värdet är 0.',
          'Omvänt gäller att en procentsats först skrivs i decimalform: f = 1 + förändringen. En höjning med 20 % ger f = 1 + 0,20 = 1,20, och en sänkning med 25 % ger f = 1 − 0,25 = 0,75. Minustecknet hör till sänkningen, inte till faktorn.',
        ],
      },
      {
        heading: 'Baklängesräkning med faktor',
        paragraphs: [
          'När det nya värdet och faktorn är kända fås utgångsvärdet genom division: gammalt värde = nytt värde / f. Har priset efter en höjning med 20 % blivit 120 kronor är ursprungspriset 120 / 1,20 = 100 kronor.',
          'Samma metod används efter en sänkning. Är priset 120 kronor efter en sänkning med 20 % är f = 0,80 och ursprungspriset 120 / 0,80 = 150 kronor. Kontroll: 150 · 0,80 = 120.',
          'Baklängesräkning kräver att utgångsvärdet inte är 0 och att faktorn inte är 0. Division med 0 är inte definierad, och faktorn 0 betyder att det nya värdet är 0 oavsett utgångsvärde, så ursprungsvärdet kan då inte återskapas.',
        ],
      },
      {
        heading: 'Procentenheter och index',
        paragraphs: [
          'Om en andel ökar från 20 till 25 procent är ökningen 5 procentenheter men 25 procent i relativ ökning. De två måtten beskriver olika saker och får inte blandas ihop.',
          'Index används för att jämföra värden över tid med ett basår. Basåret får index 100, och övriga år anges i förhållande till det.',
          'Vid tolkning av index måste basåret anges. Ett index på 130 betyder 30 procents ökning jämfört med basåret, inte jämfört med föregående år.',
        ],
      },
      {
        heading: 'Proportionella samband',
        paragraphs: [
          'Två storheter är proportionella om kvoten mellan dem är konstant: y/x = k. Grafen blir då en rät linje genom origo.',
          'Proportionalitet skiljer sig från linjära samband med konstant term. Sambandet y = 3x + 5 är linjärt men inte proportionellt, eftersom kvoten y/x ändras med x.',
          'Vid räkning med proportionalitet är enhetsmetoden effektiv: beräkna först värdet för en enhet och multiplicera sedan med antalet enheter.',
        ],
      },
    ],
    model: {
      title: 'Modell: förändringsfaktor och proportionalitet',
      formula: 'f = nytt värde / gammalt värde        nytt värde = gammalt värde · f        förändring i procent = (f − 1) · 100 %        y = k · x',
      symbols: [
        { symbol: 'f', meaning: 'förändringsfaktor, till exempel 1,25 vid 25 procents ökning och 0,75 vid 25 procents minskning' },
        { symbol: 'nytt värde', meaning: 'värdet efter förändringen' },
        { symbol: 'gammalt värde', meaning: 'utgångsvärdet som förändringen räknas från; det får inte vara 0 vid division' },
        { symbol: 'k', meaning: 'proportionalitetskonstanten, kvoten y/x' },
        { symbol: 'x', meaning: 'den oberoende storheten' },
        { symbol: 'y', meaning: 'den beroende storheten' },
      ],
      note: 'Procentenheter beskriver skillnaden mellan två andelar, medan procent beskriver den relativa förändringen. Båda behövs för en fullständig beskrivning. Faktorn 1 betyder ingen förändring, och för icke-negativa värden kan faktorn aldrig bli negativ.',
    },
    process: {
      title: 'Räkna med procent i flera steg',
      steps: [
        { label: '1. Bestäm utgångsvärdet', text: 'Ta reda på vilket värde förändringen räknas från. Det avgör vilken faktor som ska användas.' },
        { label: '2. Skriv förändringsfaktorn', text: 'Ökning ger faktor större än 1, minskning faktor mindre än 1. Flera steg multipliceras.' },
        { label: '3. Beräkna det nya värdet', text: 'Multiplicera utgångsvärdet med den sammanlagda faktorn.' },
        { label: '4. Räkna baklänges vid behov', text: 'Dividera med faktorn för att återfå utgångsvärdet.' },
        { label: '5. Tolkning och rimlighet', text: 'Ange om svaret är en andel, en förändring i procent eller i procentenheter, och bedöm om storleken är rimlig.' },
      ],
      note: 'Ett vanligt fel är att addera procentuella förändringar. Faktorer ska multipliceras eftersom varje förändring utgår från ett nytt värde.',
    },
    example: {
      title: 'Genomräknat exempel: två förändringar',
      steps: [
        { label: '1. Läs uppgiften', text: 'En vara kostar 400 kronor. Priset höjs 25 procent och sänks sedan 20 procent.' },
        { label: '2. Skriv faktorerna', text: 'Höjningen ger 1,25 och sänkningen 0,80.' },
        { label: '3. Multiplicera', text: '1,25 · 0,80 = 1,00, så slutpriset blir 400 · 1,00 = 400 kronor.' },
        { label: '4. Kontrollera', text: '400 · 1,25 = 500 och 500 · 0,80 = 400. Slutpriset är alltså tillbaka på utgångsvärdet.' },
      ],
    },
    examples: [
      {
        title: 'Exempel 1: faktor från två priser',
        prompt: 'Ett pris höjs från 25 kronor till 30 kronor. Hur stor är den procentuella ökningen?',
        steps: [
          { label: '1. Bestäm utgångsvärdet', text: 'Det gamla priset är 25 kronor. Det är utgångsvärdet som förändringen räknas från.' },
          { label: '2. Dividera', text: 'f = 30 / 25 = 1,2. Utgångsvärdet är inte 0, så divisionen är tillåten.' },
          { label: '3. Omvandla till procent', text: '(1,2 − 1) · 100 % = 0,2 · 100 % = 20 %.' },
          { label: '4. Kontrollera', text: '25 · 1,2 = 30, vilket stämmer. Ökningen är 5 kronor, och 5 / 25 = 0,2 = 20 %.' },
        ],
        answer: '30 / 25 = 1,2, alltså en ökning med 20 %.',
        interpretation: 'Faktorn är större än 1, så värdet har ökat. De 20 procenten gäller det gamla priset, inte det nya.',
      },
      {
        title: 'Exempel 2: minskning räknad framåt',
        prompt: 'En jacka kostar 800 kronor och sänks med 25 %. Vad kostar jackan efter sänkningen?',
        steps: [
          { label: '1. Skriv faktorn', text: 'En sänkning med 25 % ger f = 1 − 0,25 = 0,75.' },
          { label: '2. Multiplicera', text: '800 · 0,75 = 600. Priset blir 600 kronor.' },
          { label: '3. Kontrollera med rabatten', text: '25 % av 800 kronor är 200 kronor. 800 − 200 = 600 kronor, vilket stämmer.' },
          { label: '4. Läs av faktorn', text: '0 < 0,75 < 1, så värdet har minskat. Minskningen är (1 − 0,75) · 100 % = 25 %.' },
        ],
        answer: '800 · 0,75 = 600 kronor.',
        interpretation: '600 kronor är 75 % av utgångspriset. Rabatten är 200 kronor, men det är inte samma sak som att det nya priset är 200 kronor.',
      },
      {
        title: 'Exempel 3: två förändringar i följd',
        prompt: 'En vara kostar 400 kronor. Priset höjs först med 25 % och sänks sedan med 20 %. Vad blir slutpriset?',
        steps: [
          { label: '1. Skriv båda faktorerna', text: 'Höjningen ger 1,25 och sänkningen ger 0,80. Sänkningen räknas på det höjda priset.' },
          { label: '2. Multiplicera faktorerna', text: '1,25 · 0,80 = 1,00. Den sammanlagda faktorn är 1,00.' },
          { label: '3. Beräkna slutpriset', text: '400 · 1,00 = 400 kronor.' },
          { label: '4. Kontrollera steg för steg', text: '400 · 1,25 = 500 och 500 · 0,80 = 400. Slutpriset är tillbaka på utgångsvärdet.' },
          { label: '5. Tolka', text: 'Den sammanlagda faktorn 1,00 betyder ingen förändring, trots två ändringar. Procentsatserna får inte adderas: 25 − 20 = 5 skulle ge fel svar.' },
        ],
        answer: '400 · 1,25 · 0,80 = 400 kronor.',
        interpretation: 'Att faktorerna multipliceras beror på att varje förändring utgår från ett nytt värde. Därför kan två förändringar aldrig adderas som procenttal.',
      },
    ],
    notes: [
      'Utgångsvärdet får inte vara 0 när förändringsfaktorn beräknas med division, eftersom division med 0 inte är definierad.',
      'För icke-negativa gamla och nya värden kan förändringsfaktorn inte bli negativ. En negativ faktor skulle kräva ett negativt värde.',
      'Faktorn 0 betyder att det nya värdet är 0, vilket inträffar vid en sänkning med 100 %. Då kan ursprungsvärdet inte återskapas genom division.',
      'Procent och procentenheter är olika mått. En ändring från 20 % till 25 % är 5 procentenheter men 25 % relativ ökning.',
      'En höjning med 20 % följt av en sänkning med 20 % ger faktorn 1,20 · 0,80 = 0,96, alltså 4 % lägre än utgångsvärdet.',
    ],
    misconceptions: [
      { myth: 'En höjning med 25 procent och en sänkning med 25 procent tar ut varandra.', correction: 'Faktorerna 1,25 och 0,75 ger produkten 0,9375, alltså en minskning med 6,25 procent. Utgångspunkten ändras mellan stegen.' },
      { myth: 'Procent och procentenheter är samma sak.', correction: 'Procentenheter anger skillnaden mellan två andelar. Procent anger den relativa förändringen, som är större när andelen är liten.' },
      { myth: 'Ett proportionellt samband kan ha en konstant term.', correction: 'Vid proportionalitet går grafen genom origo och kvoten y/x är konstant. En konstant term ger ett linjärt men inte proportionellt samband.' },
      { myth: 'Man kan räkna baklänges genom att dra av samma procent.', correction: 'Baklängesräkning kräver division med förändringsfaktorn. Att dra av 20 procent efter en höjning med 20 procent ger inte ursprungsvärdet.' },
      { myth: 'Faktorn blir negativ när värdet minskar kraftigt.', correction: 'För icke-negativa värden ligger faktorn alltid mellan 0 och oändligheten. En sänkning med 100 procent ger faktorn 0, inte −1.' },
      { myth: 'Man kan räkna ut ursprungsvärdet även när faktorn är 0.', correction: 'När faktorn är 0 är det nya värdet 0 oavsett utgångsvärde. Då finns ingen unik lösning, och division med 0 är inte definierad.' },
    ],
    exam: [
      'Kunna omvandla mellan procent, decimaltal och bråk.',
      'Kunna använda förändringsfaktor vid upprepade förändringar.',
      'Kunna skilja på procent och procentenheter.',
      'Kunna tolka och beräkna indexvärden.',
      'Kunna avgöra om ett samband är proportionellt.',
      'Kunna räkna baklänges från ett förändrat värde.',
      'Kunna avgöra riktningen ur faktorn och förklara vad faktor 1 betyder.',
      'Kunna förklara varför faktorer multipliceras vid upprepade förändringar.',
    ],
    inquiry: 'Jämför två varor som höjs med 10 respektive 20 procent och undersök hur slutpriserna förhåller sig efter ytterligare en höjning.',
    assessment:
      'Du visar att du kan området när du kan välja rätt faktor, kedja förändringar och förklara skillnaden mellan procent och procentenheter.',
  },

  'funktioner-grafer': {
    title: 'Funktioner, tabeller och grafer',
    summary:
      'En funktion beskriver hur ett värde beror av ett annat. Kapitlet behandlar funktionsbegreppet, linjära funktioner, grafisk tolkning och hur modeller kan anpassas till data.',
    concepts: ['funktion', 'definitionsmängd', 'värdemängd', 'lutning', 'skärningspunkt'],
    intro: [
      'Funktionsbegreppet är gymnasie-matematikens viktigaste verktyg. Det gör det möjligt att beskriva förändring, jämföra alternativ och förutsäga värden.',
      'Kapitlet utgår från tabeller och grafer och går vidare till linjära funktioner och tolkning av lutning och skärningspunkter.',
    ],
    parts: [
      {
        heading: 'Funktionsbegreppet',
        paragraphs: [
          'En funktion f kopplar varje tillåtet x-värde till exakt ett y-värde. Skrivsättet f(3) = 7 betyder att funktionen ger värdet 7 när x är 3.',
          'Definitionsmängden är de x-värden som får sättas in, och värdemängden är de y-värden som kan komma ut. För f(x) = 1/x får x inte vara noll.',
          'En funktion kan beskrivas med formel, tabell, graf eller text. Att växla mellan representationerna är en central färdighet.',
        ],
      },
      {
        heading: 'Linjära funktioner',
        paragraphs: [
          'En linjär funktion skrivs y = kx + m, där k är lutningen och m är skärningen med y-axeln. Lutningen anger hur mycket y ändras när x ökar med en enhet.',
          'Är k positiv ökar funktionen, är k negativ minskar den och är k noll är funktionen konstant. Ju större absolutvärde k har, desto brantare är grafen.',
          'En rät linje kan bestämmas ur två punkter. Lutningen beräknas som (y₂ − y₁)/(x₂ − x₁), och därefter löses m ur en av punkterna.',
        ],
      },
      {
        heading: 'Grafisk tolkning och modeller',
        paragraphs: [
          'En skärningspunkt mellan två grafer anger det x-värde där funktionerna ger samma y-värde. Grafiskt svarar det mot ekvationen f(x) = g(x).',
          'Nollstället är det x-värde där grafen skär x-axeln, det vill säga där f(x) = 0. Nollstället har ofta en konkret betydelse i en tillämpning.',
          'En modell är en förenkling av verkligheten. När en linje anpassas till mätdata är det viktigt att ange inom vilket intervall modellen kan användas.',
        ],
      },
    ],
    model: {
      title: 'Modell: linjär funktion',
      formula: 'y = kx + m        k = (y₂ − y₁)/(x₂ − x₁)',
      symbols: [
        { symbol: 'k', meaning: 'lutningen, förändringen i y per enhet i x' },
        { symbol: 'm', meaning: 'skärningen med y-axeln, värdet då x = 0' },
        { symbol: 'x', meaning: 'den oberoende variabeln' },
        { symbol: 'y', meaning: 'funktionsvärdet, den beroende variabeln' },
      ],
      note: 'En proportionell funktion är ett specialfall där m = 0. Då går grafen genom origo och y/x är konstant.',
    },
    process: {
      title: 'Bestäm en linje ur två punkter',
      steps: [
        { label: '1. Läs av punkterna', text: 'Skriv punkterna som (x₁, y₁) och (x₂, y₂) och kontrollera att x-värdena skiljer sig.' },
        { label: '2. Beräkna lutningen', text: 'Dividera ändringen i y med ändringen i x.' },
        { label: '3. Bestäm m', text: 'Sätt in en av punkterna i y = kx + m och lös ut m.' },
        { label: '4. Skriv funktionen', text: 'Ange funktionsuttrycket med de beräknade värdena på k och m.' },
        { label: '5. Kontrollera', text: 'Sätt in båda punkterna i den färdiga funktionen och se att de stämmer.' },
      ],
      note: 'Två punkter räcker för en rät linje. Med fler punkter kan du i stället bedöma om ett linjärt samband är rimligt.',
    },
    example: {
      title: 'Genomräknat exempel: linje genom två punkter',
      steps: [
        { label: '1. Utgå från punkterna', text: 'Linjen går genom (1, 5) och (3, 11).' },
        { label: '2. Beräkna lutningen', text: 'k = (11 − 5)/(3 − 1) = 6/2 = 3.' },
        { label: '3. Bestäm m', text: '5 = 3 · 1 + m ger m = 2.' },
        { label: '4. Kontrollera', text: 'y = 3x + 2 ger vid x = 3 värdet 11, vilket stämmer med punkten.' },
      ],
    },
    misconceptions: [
      { myth: 'En funktion får ge två olika y-värden för samma x.', correction: 'Då är det inte en funktion. Varje tillåtet x-värde ska ge exakt ett y-värde.' },
      { myth: 'Lutningen är detsamma som grafens höjd.', correction: 'Lutningen beskriver förändringen per enhet i x. Höjden anger funktionsvärdet i en viss punkt.' },
      { myth: 'En linje som är brant har alltid positiv lutning.', correction: 'Brantheten mäts med absolutvärdet av k. En brant linje kan mycket väl ha negativ lutning.' },
      { myth: 'En modell som stämmer på mätdata gäller för alla x.', correction: 'Modeller har ett giltighetsområde. Utanför det intervall som data täcker kan modellen ge felaktiga svar.' },
    ],
    exam: [
      'Kunna förklara vad en funktion är och ange definitionsmängd.',
      'Kunna tolka och beräkna lutning.',
      'Kunna bestämma en linjes ekvation ur två punkter.',
      'Kunna tolka skärningspunkt och nollställe.',
      'Kunna växla mellan formel, tabell och graf.',
      'Kunna bedöma en modells giltighetsområde.',
    ],
    inquiry: 'Mät hur temperaturen i en kopp te förändras och undersök om en linjär modell är rimlig för hela mätperioden.',
    assessment:
      'Du visar att du kan området när du kan tolka grafer, bestämma funktionsuttryck och resonera om modellers begränsningar.',
  },

  'geometri-matning': {
    title: 'Geometri och mätning',
    summary:
      'Geometri handlar om form, storlek och rumsliga samband. Kapitlet behandlar area, volym, likformighet och trigonometri i rätvinkliga trianglar.',
    concepts: ['area', 'volym', 'likformighet', 'skala', 'trigonometri'],
    intro: [
      'Geometriska beräkningar kräver att enheter och modeller hanteras noggrant. Ett svar med fel enhet är fel även om talet är korrekt.',
      'Kapitlet knyter ihop area, volym, likformighet och trigonometri och visar hur de används i praktiska mätningar.',
    ],
    parts: [
      {
        heading: 'Area och volym',
        paragraphs: [
          'Area mäts i kvadratenheter och volym i kubikenheter. Vid omvandling mellan enheter ska skalfaktorn upphöjas: 1 m² = 10 000 cm² och 1 m³ = 1 000 000 cm³.',
          'Volymen av en cylinder beräknas som basarean gånger höjden, medan en kon eller pyramid har en tredjedel av motsvarande cylinder eller prisma.',
          'Vid sammansatta kroppar delas figuren in i enklare delar. Volymerna adderas, men överlappande delar får bara räknas en gång.',
        ],
      },
      {
        heading: 'Likformighet och skala',
        paragraphs: [
          'Två figurer är likformiga om alla vinklar är lika och sidorna är proportionella. Skalan anger förhållandet mellan motsvarande längder.',
          'Vid likformighet ändras area med skalans kvadrat och volym med skalans kub. En fördubbling av längden ger fyra gånger så stor area och åtta gånger så stor volym.',
          'Skalan 1:50 betyder att 1 cm på ritningen motsvarar 50 cm i verkligheten. Vid area- och volymberäkningar måste skalfaktorn först kvadreras eller kubiseras.',
        ],
      },
      {
        heading: 'Trigonometri i rätvinkliga trianglar',
        paragraphs: [
          'I en rätvinklig triangel definieras sinus, cosinus och tangens som kvoter mellan sidorna. Sinus är motstående katet delat med hypotenusan.',
          'Tangens används när båda kateterna är kända, medan sinus eller cosinus används när hypotenusan ingår. Rätt val av kvot avgör om svaret blir rimligt.',
          'Kontrollera alltid att den beräknade sidan är kortare än hypotenusan. Om den inte är det har fel kvot eller fel vinkel använts.',
        ],
      },
    ],
    model: {
      title: 'Modell: trigonometriska kvoter',
      formula: 'sin v = a/c        cos v = b/c        tan v = a/b',
      symbols: [
        { symbol: 'v', meaning: 'en spetsig vinkel i den rätvinkliga triangeln' },
        { symbol: 'a', meaning: 'motstående katet till vinkeln v' },
        { symbol: 'b', meaning: 'närliggande katet till vinkeln v' },
        { symbol: 'c', meaning: 'hypotenusan, den längsta sidan' },
      ],
      note: 'Trigonometriska kvoter gäller bara i rätvinkliga trianglar. För andra trianglar behövs sinus- och cosinussatsen, som behandlas senare.',
    },
    process: {
      title: 'Lös ett geometriskt problem',
      steps: [
        { label: '1. Rita figuren', text: 'Markera kända mått, okänd storhet och eventuella räta vinklar.' },
        { label: '2. Välj formel', text: 'Avgör om det gäller area, volym, likformighet eller trigonometri.' },
        { label: '3. Gör om enheter', text: 'Se till att alla mått har samma enhet innan beräkningen.' },
        { label: '4. Beräkna', text: 'Sätt in värdena och räkna steg för steg utan att avrunda i mellanleden.' },
        { label: '5. Kontrollera', text: 'Jämför med en överslagsräkning och kontrollera att enheten på svaret stämmer.' },
      ],
      note: 'En skiss behöver inte vara skalenlig, men den ska visa vilka mått som är kända och vilken storhet som söks.',
    },
    example: {
      title: 'Genomräknat exempel: likformighet',
      steps: [
        { label: '1. Läs uppgiften', text: 'En modell av ett hus är 20 cm hög och skalan är 1:50.' },
        { label: '2. Bestäm skalfaktorn', text: 'Skalan 1:50 betyder att verkligheten är 50 gånger större.' },
        { label: '3. Beräkna höjden', text: '20 cm · 50 = 1 000 cm = 10 meter.' },
        { label: '4. Kontrollera', text: 'En tio meter hög byggnad är rimlig, och enheten har omvandlats korrekt från centimeter till meter.' },
      ],
    },
    misconceptions: [
      { myth: 'Area ändras i samma proportion som längden.', correction: 'Arean ändras med skalans kvadrat. En fördubbling av längden ger fyra gånger så stor area.' },
      { myth: 'Man kan blanda centimeter och meter i samma formel.', correction: 'Alla mått måste ha samma enhet innan beräkningen. Annars blir resultatet fel med en faktor 100 eller 1 000.' },
      { myth: 'Tangens kan användas även när hypotenusan är känd men ingen katet.', correction: 'Tangens kräver båda kateterna. Är hypotenusan känd behövs sinus eller cosinus.' },
      { myth: 'En kon har samma volym som en cylinder med samma bas och höjd.', correction: 'Konens volym är en tredjedel av cylinderns. Formlerna skiljer sig med faktorn 1/3.' },
    ],
    exam: [
      'Kunna beräkna area och volym för vanliga figurer.',
      'Kunna omvandla mellan area- och volymenheter.',
      'Kunna använda likformighet och skala.',
      'Kunna beräkna sidor och vinklar med trigonometri.',
      'Kunna dela upp sammansatta figurer.',
      'Kunna bedöma rimligheten i ett geometriskt svar.',
    ],
    inquiry: 'Mät en verklig föremål och beräkna dess volym både genom mätning och genom undanträngning av vatten, och jämför resultaten.',
    assessment:
      'Du visar att du kan området när du kan välja rätt formel, hantera enheter och kontrollera att svaret är rimligt.',
  },

  'statistik-modeller': {
    title: 'Statistik, data och tolkning',
    summary:
      'Statistik används för att sammanfatta och jämföra data. Kapitlet behandlar lägesmått, spridningsmått, diagram och hur statistiska påståenden kan granskas.',
    concepts: ['medelvärde', 'median', 'standardavvikelse', 'spridning', 'urval'],
    intro: [
      'Ett medelvärde säger lite om hur data ser ut. För att beskriva ett material behövs också spridning, fördelning och kunskap om hur data samlades in.',
      'Kapitlet tränar sammanfattning av data och kritisk granskning av statistiska påståenden, vilket behövs i både samhällskunskap och naturvetenskap.',
    ],
    parts: [
      {
        heading: 'Lägesmått',
        paragraphs: [
          'Medelvärdet är summan av alla värden delat med antalet. Det påverkas starkt av extrema värden, eftersom varje värde ingår i summan.',
          'Medianen är det mittersta värdet när data sorterats. Den påverkas inte av enstaka extremvärden och passar därför bättre för till exempel inkomster.',
          'Typvärdet är det värde som förekommer flest gånger. Det är användbart för kategoridata där medelvärde saknar mening.',
        ],
      },
      {
        heading: 'Spridning och diagram',
        paragraphs: [
          'Variationsbredden är skillnaden mellan största och minsta värde. Standardavvikelsen anger hur mycket värdena i genomsnitt avviker från medelvärdet.',
          'Ett histogram visar fördelningen av numeriska data i intervall, medan ett lådagram visar median, kvartiler och extremvärden.',
          'Diagram ska ha skalor som börjar på noll när det är möjligt. En axel som börjar högt upp kan få en liten skillnad att se dramatisk ut.',
        ],
      },
      {
        heading: 'Urval och källkritik',
        paragraphs: [
          'Ett slumpmässigt urval ger ett representativt underlag. Ett bekvämlighetsurval, som att fråga dem som råkar finnas nära, kan ge systematiskt skeva svar.',
          'Bortfall påverkar resultatet om de som inte svarar skiljer sig från dem som svarar. Därför ska svarsfrekvens redovisas tillsammans med resultatet.',
          'Statistik kan användas selektivt genom val av period, grupp eller mått. Kritisk granskning innebär att kontrollera hela underlaget, inte bara slutsatsen.',
        ],
      },
    ],
    model: {
      title: 'Modell: medelvärde och standardavvikelse',
      formula: 'x̄ = Σx/n        s = √(Σ(x − x̄)²/(n − 1))',
      symbols: [
        { symbol: 'x̄', meaning: 'medelvärdet av alla värden' },
        { symbol: 'n', meaning: 'antalet värden i materialet' },
        { symbol: 's', meaning: 'standardavvikelsen, ett mått på spridningen' },
        { symbol: 'Σ', meaning: 'summan av alla termer' },
      ],
      note: 'Standardavvikelsen anges i samma enhet som data. Det gör den lättare att tolka än variansen, som anges i kvadratiska enheter.',
    },
    process: {
      title: 'Sammanfatta och granska ett datamaterial',
      steps: [
        { label: '1. Kontrollera insamlingen', text: 'Ta reda på hur många som tillfrågats, hur urvalet gjordes och hur stort bortfallet var.' },
        { label: '2. Sortera och sammanställ', text: 'Sortera värdena och beräkna lägesmått som medelvärde och median.' },
        { label: '3. Beräkna spridningen', text: 'Ange variationsbredd och standardavvikelse för att beskriva hur samlade värdena är.' },
        { label: '4. Välj diagram', text: 'Välj diagramtyp efter datatyp och syfte, och märk axlarna med storhet och enhet.' },
        { label: '5. Granska slutsatsen', text: 'Jämför slutsatsen med underlaget och kontrollera om urval, bortfall eller måttval kan förklara resultatet.' },
      ],
      note: 'Ett statistiskt samband är inte samma sak som en orsak. En tredje faktor kan påverka båda storheterna.',
    },
    example: {
      title: 'Genomräknat exempel: jämför två grupper',
      steps: [
        { label: '1. Läs data', text: 'Grupp A har värdena 4, 5, 6, 7, 8 och grupp B har 1, 5, 6, 7, 17.' },
        { label: '2. Beräkna medelvärdena', text: 'Båda grupperna har medelvärdet 6.' },
        { label: '3. Jämför spridningen', text: 'Medianen är 6 i båda, men variationsbredden är 4 i A och 16 i B.' },
        { label: '4. Dra slutsats', text: 'Medelvärdet räcker inte för att beskriva skillnaden. Spridningen visar att grupp B är mycket mer utspridd.' },
      ],
    },
    misconceptions: [
      { myth: 'Medelvärdet beskriver alltid materialet bäst.', correction: 'Extremvärden kan förskjuta medelvärdet kraftigt. Medianen är då ett mer rättvisande lägesmått.' },
      { myth: 'Standardavvikelsen kan jämföras mellan olika enheter.', correction: 'Standardavvikelsen har samma enhet som data. För jämförelser mellan olika skalor behövs variationskoefficienten.' },
      { myth: 'Ett samband i ett diagram visar orsak.', correction: 'Samvariation kan bero på en bakomliggande faktor. Orsak kräver mer än ett samband i ett datamaterial.' },
      { myth: 'Ett stort urval gör alla fel försumbara.', correction: 'Ett stort men skevt urval ger fortfarande ett systematiskt fel. Urvalets sammansättning är minst lika viktig som storleken.' },
    ],
    exam: [
      'Kunna beräkna medelvärde, median och typvärde.',
      'Kunna tolka standardavvikelse och variationsbredd.',
      'Kunna välja lämplig diagramtyp.',
      'Kunna granska ett urval och ett bortfall.',
      'Kunna skilja på samband och orsak.',
      'Kunna bedöma om ett diagram är missvisande.',
    ],
    inquiry: 'Samla in 20 mätvärden från klassen och jämför medelvärde, median och spridning.',
    assessment:
      'Du visar att du kan området när du kan sammanfatta data, välja mått med skäl och granska statistiska påståenden kritiskt.',
  },

  'modeller-digitala-verktyg': {
    title: 'Matematiska modeller och digitala verktyg',
    summary:
      'En matematisk modell beskriver ett verkligt förlopp med matematik. Kapitlet behandlar modelleringens steg, tolkning av resultat och hur digitala verktyg kan användas på ett kontrollerat sätt.',
    concepts: ['modell', 'antagande', 'anpassning', 'giltighetsområde', 'digitalt verktyg'],
    intro: [
      'Modeller används när verkligheten är för komplex för att beskrivas exakt. En modell är därför alltid en förenkling med tydliga antaganden.',
      'Kapitlet går igenom modelleringsprocessen från fråga till slutsats och visar hur digitala verktyg kan användas utan att ersätta det matematiska resonemanget.',
    ],
    parts: [
      {
        heading: 'Modellens uppbyggnad',
        paragraphs: [
          'Modellering börjar med en fråga och en avgränsning. Därefter väljs en matematisk struktur, som en linjär funktion eller en exponentialfunktion, utifrån hur förloppet ser ut.',
          'Antagandena ska skrivas ned. Att bortse från luftmotstånd eller anta konstant tillväxt är förenklingar som påverkar hur väl modellen stämmer.',
          'När modellen är uppställd anpassas parametrarna till data. Därefter används modellen för att beräkna värden eller jämföra scenarier.',
        ],
      },
      {
        heading: 'Tolkning och giltighetsområde',
        paragraphs: [
          'Resultatet måste tolkas i sitt sammanhang och jämföras med rimliga storlekar. Ett negativt värde på en längd eller en tid visar att modellen används utanför sitt område.',
          'Giltighetsområdet är det intervall där modellen är prövad. Utanför intervallet är förutsägelserna osäkra, även om formeln fortfarande går att räkna med.',
          'Modeller kan förbättras genom fler parametrar, men då ökar komplexiteten. Ofta är en enkel modell med tydliga begränsningar mer användbar än en komplicerad.',
        ],
      },
      {
        heading: 'Digitala verktyg',
        paragraphs: [
          'Kalkylprogram och graffunktioner gör det snabbt att pröva modeller och jämföra grafer. Verktyget ger dock bara ett svar, inte ett argument.',
          'Vid användning av digitala verktyg ska inställningar och antaganden redovisas. Det gäller särskilt avrundning, skala och vilka data som anpassats.',
          'Ett rimlighetstest är alltid nödvändigt. Jämför det beräknade resultatet med en överslagsräkning och med det sammanhang uppgiften gäller.',
        ],
      },
    ],
    model: {
      title: 'Modell: modelleringscykeln',
      formula: 'verklighet → modell → beräkning → tolkning → ny prövning',
      symbols: [
        { symbol: 'fråga', meaning: 'den verkliga fråga modellen ska besvara' },
        { symbol: 'antagande', meaning: 'en medveten förenkling av verkligheten' },
        { symbol: 'parameter', meaning: 'ett tal i modellen som anpassas till data' },
        { symbol: 'giltighetsområde', meaning: 'det intervall där modellen är prövad' },
      ],
      note: 'Modelleringscykeln är iterativ: när modellen prövats mot nya data kan antagandena behöva ändras och arbetet börja om.',
    },
    process: {
      title: 'Bygg och pröva en modell',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Bestäm vilken storhet som ska förutsägas och vilka faktorer som rimligen påverkar den.' },
        { label: '2. Välj modelltyp', text: 'Avgör om förloppet är linjärt, proportionellt eller växer snabbare, och välj struktur därefter.' },
        { label: '3. Anpassa till data', text: 'Beräkna parametrarna ur mätvärden och redovisa vilka punkter som använts.' },
        { label: '4. Beräkna och tolka', text: 'Använd modellen för att besvara frågan och tolka svaret i verkligheten.' },
        { label: '5. Pröva och rapportera', text: 'Jämför med nya data, ange giltighetsområde och redovisa osäkerheten.' },
      ],
      note: 'En modell som ger fel svar utanför sitt område är inte felaktig i sig. Felet uppstår när modellen används där den inte gäller.',
    },
    example: {
      title: 'Genomräknat exempel: linjär modell',
      steps: [
        { label: '1. Utgå från data', text: 'En tank innehåller 200 liter och töms med 15 liter per minut.' },
        { label: '2. Ställ upp modellen', text: 'V = 200 − 15t, där V är volymen i liter och t tiden i minuter.' },
        { label: '3. Beräkna ett värde', text: 'Efter 8 minuter är V = 200 − 120 = 80 liter.' },
        { label: '4. Ange giltighetsområde', text: 'Modellen gäller för 0 ≤ t ≤ 13,3 minuter. Därefter är tanken tom och modellen ger negativa volymer.' },
      ],
    },
    misconceptions: [
      { myth: 'En modell är sann om den stämmer med alla mätpunkter.', correction: 'En modell är en förenkling. Att den passar data betyder att den är användbar inom området, inte att den beskriver verkligheten exakt.' },
      { myth: 'Digitala verktyg ger alltid rätt svar.', correction: 'Verktyget räknar det du matar in. Fel inmatning, fel enhet eller fel modell ger fel svar även med korrekt teknik.' },
      { myth: 'En modell kan användas för alla värden på variabeln.', correction: 'Modellen är prövad inom ett giltighetsområde. Utanför det kan den ge orimliga resultat.' },
      { myth: 'Fler decimaler i modellens svar gör den säkrare.', correction: 'Antalet siffror måste matcha datats noggrannhet. Fler decimaler ger ett falskt intryck av precision.' },
    ],
    exam: [
      'Kunna beskriva modelleringens steg.',
      'Kunna ange och motivera antaganden i en modell.',
      'Kunna anpassa en enkel modell till mätdata.',
      'Kunna tolka resultatet i sitt sammanhang.',
      'Kunna bedöma modellens giltighetsområde.',
      'Kunna använda digitala verktyg och redovisa inställningar.',
    ],
    inquiry: 'Mät hur en växt växer under tre veckor och undersök om en linjär modell eller en exponentialmodell passar bäst.',
    assessment:
      'Du visar att du kan området när du kan bygga en modell, motivera antagandena och bedöma när resultatet är tillförlitligt.',
  },
};

export const matematik1bChapters = Object.entries(matematik1b).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
