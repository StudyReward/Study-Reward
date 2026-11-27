// Matematik – nivå 4 (Gy25).
//
// Kapitel 1 behandlar differentialekvationer och integraler. Därefter följer
// integraltillämpningar, differentialekvationer av högre ordning, komplexa tal,
// trigonometri samt modellering.

export const matematik4 = {
  'differentialekvationer-och-integraler': {
    title: 'Differentialekvationer och integraler',
    summary:
      'Kapitlet behandlar primitiva funktioner, bestämda integraler, area och volym, separabla differentialekvationer och begynnelsevillkor.',
    concepts: ['primitiv funktion', 'integral', 'integrationsgräns', 'differentialekvation', 'begynnelsevillkor'],
    intro: [
      'Integraler och differentialekvationer hör ihop: integration är att gå från en förändringshastighet till en storhet, medan en differentialekvation beskriver hur en storhet förändras.',
      'Kapitlet bygger upp integralbegreppet och visar hur enkla differentialekvationer löses och används som modeller.',
    ],
    parts: [
      {
        heading: '1. Primitiv funktion och obestämd integral',
        paragraphs: [
          'En primitiv funktion F till f är en funktion vars derivata är f, alltså F′(x) = f(x). Att bestämma F kallas att integrera.',
          'Eftersom derivatan av en konstant är noll finns oändligt många primitiva funktioner, som skiljer sig åt med en konstant C. Därför skrivs ∫f(x)dx = F(x) + C.',
          'Potensregeln baklänges ger ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C för n ≠ −1. För n = −1 blir integralen ln|x| + C.',
        ],
      },
      {
        heading: '2. Bestämd integral och integralkalkylens huvudsats',
        paragraphs: [
          'En bestämd integral ∫ från a till b anger arean under grafen, räknad med tecken. Områden under x-axeln ger negativa bidrag.',
          'Integralkalkylens huvudsats säger att den bestämda integralen är F(b) − F(a), där F är en primitiv funktion till integranden.',
          'Satsen kopplar area till förändring: integralen av en hastighet över ett tidsintervall ger den tillryggalagda sträckan.',
        ],
      },
      {
        heading: '3. Area och volym',
        paragraphs: [
          'Arean mellan två kurvor beräknas som integralen av den övre funktionen minus den undre över intervallet där den ena ligger över den andra.',
          'Vid rotation kring x-axeln ger skivmetoden volymen V = π∫(f(x))²dx. Varje tunn skiva är en cylinder med radien f(x).',
          'Vid beräkning av area och volym är det avgörande att hitta skärningspunkterna, eftersom de bestämmer integrationsgränserna.',
        ],
      },
      {
        heading: '4. Separabla differentialekvationer',
        paragraphs: [
          'En differentialekvation innehåller en funktion och dess derivata, till exempel y′ = k · y. Lösningen är en funktion, inte ett tal.',
          'Vid separabla ekvationer samlas y-termer på en sida och x-termer på den andra. Därefter integreras båda sidor och konstanten bestäms av ett begynnelsevillkor.',
          'Ekvationen y′ = k · y har lösningen y = C · e^(kx). Är k positiv beskrivs exponentiell tillväxt, är k negativ exponentiellt sönderfall.',
        ],
      },
      {
        heading: '5. Begynnelsevillkor och modeller',
        paragraphs: [
          'Ett begynnelsevillkor anger funktionens värde vid en bestämd tidpunkt, till exempel y(0) = 100. Det används för att bestämma konstanten C.',
          'Modeller med differentialekvationer beskriver förlopp där ändringshastigheten beror av nuläget, som radioaktivt sönderfall eller befolkningsökning.',
          'Alla lösningar måste tolkas i sin situation. En modell som ger negativa värden för en storhet som inte kan vara negativ är inte giltig i det området.',
        ],
      },
    ],
    model: {
      title: 'Modell: integral och differentialekvation',
      formula: '∫f(x)dx = F(x) + C        ∫(a→b) f(x)dx = F(b) − F(a)        y′ = k·y ⇒ y = C·e^(kx)',
      symbols: [
        { symbol: 'F', meaning: 'primitiv funktion till f' },
        { symbol: 'C', meaning: 'integrationskonstant, bestäms av begynnelsevillkor' },
        { symbol: 'k', meaning: 'proportionalitetskonstant i differentialekvationen' },
        { symbol: 'a, b', meaning: 'integrationsgränser' },
      ],
      note: 'Glöm inte konstanten C vid obestämd integration, och sätt in begynnelsevillkoret innan du anger den slutliga lösningen.',
    },
    process: {
      title: 'Lös en differentialekvation med begynnelsevillkor',
      steps: [
        { label: '1. Identifiera typen', text: 'Är ekvationen av formen y′ = k·y eller går den att separera?' },
        { label: '2. Separera variablerna', text: 'Samla y och dy på en sida, x och dx på den andra.' },
        { label: '3. Integrera båda sidor', text: 'Beräkna primitiva funktioner och sätt in konstanten C.' },
        { label: '4. Använd begynnelsevillkoret', text: 'Sätt in det kända värdet och lös ut C.' },
        { label: '5. Kontrollera', text: 'Derivera lösningen och kontrollera att differentialekvationen uppfylls.' },
      ],
      note: 'Derivera alltid tillbaka som kontroll. Det fångar både fel i integrationen och fel i konstanten.',
    },
    example: {
      title: 'Genomräknat exempel: area under en kurva',
      steps: [
        { label: '1. Uppgiften', text: 'Beräkna arean under f(x) = x² från x = 0 till x = 3.' },
        { label: '2. Primitiv funktion', text: 'F(x) = x³/3.' },
        { label: '3. Sätt in gränserna', text: 'F(3) − F(0) = 27/3 − 0 = 9.' },
        { label: '4. Svaret', text: 'Arean är 9 areaenheter.' },
        { label: '5. Kontroll', text: 'Arean är rimlig eftersom kurvan stiger från 0 till 9 över intervallet, och en grov uppskattning ger samma storleksordning.' },
      ],
    },
    misconceptions: [
      { myth: 'En funktion har bara en primitiv funktion.', correction: 'Alla primitiva funktioner skiljer sig åt med en konstant. Därför behövs integrationskonstanten C.' },
      { myth: 'En integral ger alltid en positiv area.', correction: 'Bestämd integral räknar med tecken. Områden under x-axeln ger negativa bidrag.' },
      { myth: 'En differentialekvation löses genom att hitta ett tal.', correction: 'Lösningen är en funktion som uppfyller ekvationen, ofta bestämd av ett begynnelsevillkor.' } ,
      { myth: 'Begynnelsevillkoret kan sättas in när som helst i räkningen.', correction: 'Det används efter integrationen för att bestämma C, och ger då den entydiga lösningen.' },
    ],
    exam: [
      'Kunna bestämma primitiva funktioner till potenser och exponentialfunktioner.',
      'Kunna beräkna en bestämd integral med integralkalkylens huvudsats.',
      'Kunna beräkna area mellan kurvor.',
      'Kunna beräkna rotationsvolym med skivmetoden.',
      'Kunna lösa y′ = k·y med begynnelsevillkor.',
      'Kunna tolka en lösning i en tillämpad modell.',
    ],
    inquiry: 'Mät hur ett värde avtar över tid och anpassa en exponentiell modell genom att lösa en differentialekvation.',
    assessment:
      'Du visar att du kan området när du kan integrera säkert, motivera integrationsgränserna och lösa en differentialekvation med begynnelsevillkor.',
  },

  'integraler-och-tillampningar': {
    title: 'Integraler och tillämpningar',
    summary:
      'Kapitlet behandlar area mellan kurvor, rotationsvolymer, numerisk integration, medelvärde och tillämpningar inom rörelse och ekonomi.',
    concepts: ['area mellan kurvor', 'rotationsvolym', 'trapetsmetoden', 'medelvärde', 'ackumulation'],
    intro: [
      'Integralen är ett redskap för att summera oändligt många små bidrag. Det gör den användbar för area, volym, medelvärde och ackumulerade storheter.',
      'Kapitlet visar hur integraler ställs upp i olika situationer och hur de kan beräknas numeriskt när en exakt primitiv funktion saknas.',
    ],
    parts: [
      {
        heading: '1. Area mellan kurvor',
        paragraphs: [
          'Arean mellan två kurvor beräknas som integralen av skillnaden mellan funktionerna. Man tar den övre minus den undre på det intervall där ordningen är densamma.',
          'Skärningspunkterna bestämmer gränserna. Om kurvorna byter ordning måste intervallet delas upp, annars tar man skillnaden med fel tecken.',
          'Metoden fungerar också när den ena kurvan är x-axeln, eftersom den då svarar mot funktionen y = 0.',
        ],
      },
      {
        heading: '2. Rotationsvolymer',
        paragraphs: [
          'När ett område roterar kring x-axeln bildas en rotationskropp. Skivmetoden ger volymen V = π∫(f(x))²dx, eftersom varje skiva är en cylinder.',
          'Kvadreringen kommer från cirkelns area. En skiva med radien f(x) och tjockleken dx har volymen π(f(x))²dx.',
          'Området mellan två kurvor roterar ger volymen π∫((f(x))² − (g(x))²)dx, där f är den yttre radien och g den inre.',
        ],
      },
      {
        heading: '3. Numerisk integration',
        paragraphs: [
          'När en primitiv funktion är svår eller omöjlig att hitta kan integralen beräknas numeriskt. Trapetsmetoden delar in området i trapetser och summerar deras areor.',
          'Ju fler delintervall, desto bättre blir approximationen. Felet minskar snabbt när antalet intervall ökas, men avrundningsfel sätter till slut en gräns.',
          'Digitala verktyg använder ofta mer avancerade metoder, men principen är densamma: area under grafen approximeras med enkla geometriska figurer.',
        ],
      },
      {
        heading: '4. Medelvärde och ackumulation',
        paragraphs: [
          'Medelvärdet av en funktion över ett intervall är integralen dividerad med intervallets längd. Det ger ett genomsnitt över en kontinuerlig variabel.',
          'Om f(t) är en flödeshastighet ger integralen över ett tidsintervall den totala mängden som passerat. Detta kallas ackumulation.',
          'Samma idé används för sträcka ur hastighet, energi ur effekt och kostnad ur marginalkostnad. Tolkningen av enheterna är avgörande för svaret.',
        ],
      },
    ],
    model: {
      title: 'Modell: area, volym och medelvärde',
      formula: 'A = ∫(a→b)(f(x) − g(x))dx        V = π∫(a→b)(f(x))²dx        f_medel = (1/(b−a))∫(a→b)f(x)dx',
      symbols: [
        { symbol: 'f, g', meaning: 'övre respektive undre funktion' },
        { symbol: 'V', meaning: 'rotationsvolym' },
        { symbol: 'f_medel', meaning: 'funktionens medelvärde över intervallet' },
      ],
      note: 'Enheterna följer med genom räkningen: area i areaenheter, volym i volymenheter och medelvärde i funktionens egen enhet.',
    },
    process: {
      title: 'Ställ upp en integral för en situation',
      steps: [
        { label: '1. Rita området', text: 'Skissa kurvorna och markera det område som ska beräknas.' },
        { label: '2. Bestäm gränser', text: 'Hitta skärningspunkter eller det givna intervallet.' },
        { label: '3. Bestäm integranden', text: 'Vilken skillnad eller vilken kvadrerad radie ska integreras?' },
        { label: '4. Integrera', text: 'Bestäm primitiv funktion eller använd numerisk metod.' },
        { label: '5. Tolka med enhet', text: 'Ange svar med rätt enhet och bedöm rimligheten.' },
      ],
      note: 'Kontrollera alltid att integrationsgränserna ligger i rätt ordning. Om de byts kastas tecknet på integralen.',
    },
    example: {
      title: 'Genomräknat exempel: volym av en kon',
      steps: [
        { label: '1. Situationen', text: 'Linjen y = x/2 roterar kring x-axeln från x = 0 till x = 4. Det ger en kon.' },
        { label: '2. Ställ upp integralen', text: 'V = π∫(0→4)(x/2)²dx = π∫(0→4)x²/4 dx.' },
        { label: '3. Integrera', text: 'Primitiv funktion är x³/12, så V = π · [4³/12 − 0] = π · 64/12.' },
        { label: '4. Svaret', text: 'V = 16π/3 ≈ 16,8 volymenheter, vilket stämmer med konformeln V = πr²h/3 med r = 2 och h = 4.' },
      ],
    },
    misconceptions: [
      { myth: 'Arean mellan kurvor är alltid integralen av summan.', correction: 'Man integrerar skillnaden mellan övre och undre funktion, inte summan.' },
      { myth: 'Rotationsvolymen fås genom att integrera f(x) utan kvadrering.', correction: 'Skivmetoden kräver (f(x))² eftersom skivans area är πr².' },
      { myth: 'Numerisk integration ger ett exakt svar.', correction: 'Numeriska metoder ger en approximation. Felet beror på antalet intervall och metodens ordning.' },
      { myth: 'Medelvärdet av en funktion är medelvärdet av ändvärdena.', correction: 'Medelvärdet fås genom integralen dividerad med intervallets längd och kan skilja sig från ändvärdenas medelvärde.' },
    ],
    exam: [
      'Kunna beräkna area mellan två kurvor.',
      'Kunna bestämma integrationsgränser ur skärningspunkter.',
      'Kunna beräkna rotationsvolym med skivmetoden.',
      'Kunna använda trapetsmetoden för en integral.',
      'Kunna beräkna medelvärdet av en funktion.',
      'Kunna tolka en integral som en ackumulerad storhet.',
    ],
    inquiry: 'Beräkna arean under en uppmätt kurva med trapetsmetoden och jämför med ett digitalt verktygs värde.',
    assessment:
      'Du visar att du kan området när du kan ställa upp rätt integral för en situation och tolka svaret med enhet.',
  },

  'differentialekvationer-av-hogre-ordning': {
    title: 'Differentialekvationer av högre ordning',
    summary:
      'Kapitlet behandlar linjära första ordningens ekvationer, andra ordningens homogena ekvationer, dämpade svängningar och logistisk tillväxt.',
    concepts: ['karakteristisk ekvation', 'homogen lösning', 'dämpning', 'logistisk tillväxt', 'jämviktslösning'],
    intro: [
      'Många modeller kräver derivator av högre ordning. Acceleration är andraderivatan av sträcka, och svängningar beskrivs av ekvationer som innehåller y″.',
      'Kapitlet visar metoder för att lösa linjära differentialekvationer och hur lösningarna tolkas i fysikaliska modeller.',
    ],
    parts: [
      {
        heading: '1. Linjära ekvationer av första ordningen',
        paragraphs: [
          'En linjär differentialekvation av första ordningen kan skrivas y′ + a·y = b, där a och b är konstanter.',
          'Lösningen består av en homogen del C·e^(−ax) och en partikulär lösning y = b/a. Den senare är den stationära nivån som systemet närmar sig.',
          'Begynnelsevillkoret bestämmer C. Med tiden avklingar den homogena delen och lösningen närmar sig jämviktsvärdet b/a.',
        ],
      },
      {
        heading: '2. Andra ordningens homogena ekvationer',
        paragraphs: [
          'En homogen ekvation av andra ordningen skrivs y″ + p·y′ + q·y = 0. Lösningen söks med den karakteristiska ekvationen r² + p·r + q = 0.',
          'Har ekvationen två olika reella rötter r₁ och r₂ blir lösningen y = C₁e^(r₁x) + C₂e^(r₂x). Vid dubbelrot tillkommer en term med x·e^(rx).',
          'Har den komplexa rötter α ± βi blir lösningen en svängning med avklingande amplitud, uttryckt med sinus och cosinus multiplicerat med e^(αx).',
        ],
      },
      {
        heading: '3. Dämpade svängningar',
        paragraphs: [
          'En fjäder med dämpning beskrivs av ekvationen m·y″ + c·y′ + k·y = 0, där m är massa, c dämpning och k fjäderkonstant.',
          'Beroende på dämpningen fås olika beteenden: svag dämpning ger oscillerande rörelse, kritisk dämpning ger snabbast återgång utan svängning och stark dämpning ger långsam återgång.',
          'Lösningens reella del av rötterna styr hur snabbt svängningen avklingar. Ju mer negativ den är, desto snabbare dör svängningen ut.',
        ],
      },
      {
        heading: '4. Logistisk tillväxt',
        paragraphs: [
          'Vid begränsad tillväxt växer en population snabbt i början men bromsas när den närmar sig miljöns bärförmåga. Modellen skrivs y′ = k·y·(1 − y/M).',
          'Lösningen är en S-formad kurva som närmar sig M utan att passera den. Till skillnad från ren exponentiell tillväxt finns alltså en övre gräns.',
          'Modellen används för populationer, smittspridning och marknadsmättnad. Den är mer realistisk än exponentiell tillväxt över längre tid.',
        ],
      },
    ],
    model: {
      title: 'Modell: karakteristisk ekvation',
      formula: 'y″ + p·y′ + q·y = 0  ⇒  r² + p·r + q = 0        y′ = k·y(1 − y/M)',
      symbols: [
        { symbol: 'r', meaning: 'rot till den karakteristiska ekvationen' },
        { symbol: 'C₁, C₂', meaning: 'konstanter bestämda av begynnelsevillkor' },
        { symbol: 'M', meaning: 'bärförmåga i logistisk modell' },
      ],
      note: 'Rötternas typ avgör lösningens form: två reella rötter ger summa av exponentialfunktioner, komplexa rötter ger svängning.',
    },
    process: {
      title: 'Lös en andra ordningens ekvation',
      steps: [
        { label: '1. Ställ upp den karakteristiska ekvationen', text: 'Byt y″ mot r², y′ mot r och y mot 1.' },
        { label: '2. Lös andragradsekvationen', text: 'Beräkna diskriminanten och avgör om rötterna är reella eller komplexa.' },
        { label: '3. Skriv den allmänna lösningen', text: 'Formen beror på om rötterna är olika, lika eller komplexa.' },
        { label: '4. Använd begynnelsevillkoren', text: 'Sätt in y(0) och y′(0) för att bestämma konstanterna.' },
        { label: '5. Tolka', text: 'Beskriv förloppet: avklingande, växande eller oscillerande.' },
      ],
      note: 'För att bestämma två konstanter behövs två villkor, till exempel både läge och hastighet vid tiden noll.',
    },
    example: {
      title: 'Genomräknat exempel: karakteristisk ekvation',
      steps: [
        { label: '1. Ekvationen', text: 'Lös y″ − 5y′ + 6y = 0.' },
        { label: '2. Karakteristisk ekvation', text: 'r² − 5r + 6 = 0.' },
        { label: '3. Rötterna', text: 'r = 2,5 ± √(6,25 − 6) = 2,5 ± 0,5, alltså r₁ = 3 och r₂ = 2.' },
        { label: '4. Allmän lösning', text: 'y = C₁e^(3x) + C₂e^(2x).' },
        { label: '5. Tolkning', text: 'Båda exponenterna är positiva, så lösningen växer obegränsat om inte konstanterna är noll.' },
      ],
    },
    misconceptions: [
      { myth: 'Andra ordningens ekvationer har alltid svängande lösningar.', correction: 'Svängning kräver komplexa rötter. Reella rötter ger summor av exponentialfunktioner.' },
      { myth: 'En differentialekvation bestämmer en unik lösning utan villkor.', correction: 'Den allmänna lösningen innehåller konstanter. Begynnelsevillkor krävs för en entydig lösning.' },
      { myth: 'Logistisk tillväxt växer snabbare än exponentiell.', correction: 'Logistisk tillväxt bromsas av bärförmågan och planar ut, medan exponentiell tillväxt fortsätter obegränsat.' },
      { myth: 'Dämpning påverkar bara amplituden, inte frekvensen.', correction: 'Dämpning påverkar både avklingningen och, vid stark dämpning, hela beteendet så att svängningen försvinner.' },
    ],
    exam: [
      'Kunna lösa y′ + ay = b med begynnelsevillkor.',
      'Kunna ställa upp den karakteristiska ekvationen.',
      'Kunna skriva lösningen för reella och komplexa rötter.',
      'Kunna förklara dämpad svängning.',
      'Kunna tolka logistisk tillväxt.',
      'Kunna bestämma konstanter med begynnelsevillkor.',
    ],
    inquiry: 'Modellera en dämpad svängning med en fjäder och jämför modellens avklingning med mätdata.',
    assessment:
      'Du visar att du kan området när du kan välja lösningsform utifrån rötterna och motivera modellens beteende.',
  },

  'komplexa-tal': {
    title: 'Komplexa tal',
    summary:
      'Kapitlet behandlar det imaginära talet i, räkneregler, konjugat, modul, polär form och andragradsekvationer med komplexa rötter.',
    concepts: ['imaginär enhet', 'realdel', 'konjugat', 'modul', 'polär form'],
    intro: [
      'Komplexa tal utvidgar de reella talen så att alla andragradsekvationer får lösningar. De visar sig också vara ett effektivt verktyg för svängningar och geometri i planet.',
      'Kapitlet bygger upp räknereglerna och visar hur komplexa tal kan skrivas i olika former.',
    ],
    parts: [
      {
        heading: '1. Imaginära tal och komplexa tal',
        paragraphs: [
          'Den imaginära enheten i definieras genom i² = −1. Med den kan ekvationen x² = −1 lösas: x = ±i.',
          'Ett komplext tal skrivs z = a + bi, där a är realdelen och b är imaginärdelen. De reella talen är specialfallet b = 0.',
          'Komplexa tal kan representeras som punkter i ett plan, det komplexa talplanet, med realdelen på x-axeln och imaginärdelen på y-axeln.',
        ],
      },
      {
        heading: '2. Räkneregler, konjugat och modul',
        paragraphs: [
          'Addition och subtraktion sker termvis: realdel för sig och imaginärdel för sig. Multiplikation sker som vanlig parentesmultiplikation med i² = −1.',
          'Konjugatet till z = a + bi är z̄ = a − bi. Produkten z · z̄ = a² + b² är alltid ett reellt tal, vilket används vid division.',
          'Modulen |z| = √(a² + b²) anger avståndet från origo i det komplexa talplanet. Den motsvarar absolutbeloppet för reella tal.',
        ],
      },
      {
        heading: '3. Polär form och de Moivres formel',
        paragraphs: [
          'Ett komplext tal kan skrivas i polär form z = r(cos θ + i·sin θ), där r är modulen och θ är argumentet, alltså vinkeln från positiva realaxeln.',
          'Vid multiplikation multipliceras modulerna och argumenten adderas. Det gör polär form särskilt lämplig för potenser och rötter.',
          'De Moivres formel ger zⁿ = rⁿ(cos nθ + i·sin nθ). Den används för att beräkna potenser och för att hitta alla n:te rötter till ett komplext tal.',
        ],
      },
      {
        heading: '4. Andragradsekvationer med komplexa rötter',
        paragraphs: [
          'När diskriminanten är negativ saknas reella rötter, men ekvationen har två komplexa rötter som är varandras konjugat.',
          'För x² + px + q = 0 med negativ diskriminant blir rötterna x = −p/2 ± i√(−D), där D är diskriminanten.',
          'Att rötterna är konjugerade följer av att koefficienterna är reella. Det gör att komplexa lösningar alltid uppträder i par.',
        ],
      },
    ],
    model: {
      title: 'Modell: komplexa tal',
      formula: 'z = a + bi        |z| = √(a² + b²)        z = r(cos θ + i·sin θ)',
      symbols: [
        { symbol: 'a', meaning: 'realdel' },
        { symbol: 'b', meaning: 'imaginärdel' },
        { symbol: 'r', meaning: 'modul, avståndet till origo' },
        { symbol: 'θ', meaning: 'argument, vinkel mot positiva realaxeln' },
      ],
      note: 'Argumentet är inte entydigt: θ och θ + 360° beskriver samma tal. Vid rötter måste alla varv beaktas.',
    },
    process: {
      title: 'Räkna med komplexa tal',
      steps: [
        { label: '1. Välj form', text: 'Rektangulär form för addition, polär form för multiplikation och potenser.' },
        { label: '2. Utför räkningen', text: 'Håll reda på i² = −1 vid multiplikation.' },
        { label: '3. Förenkla', text: 'Samla realdel och imaginärdel för sig.' },
        { label: '4. Kontrollera modulen', text: 'Modulen ska vara rimlig relativt termerna.' },
        { label: '5. Tolka', text: 'Vid tillämpningar tolkas realdel och imaginärdel i sin kontext.' },
      ],
      note: 'Vid division förlängs bråket med nämnarens konjugat så att nämnaren blir reell.',
    },
    example: {
      title: 'Genomräknat exempel: division med konjugat',
      steps: [
        { label: '1. Uppgiften', text: 'Beräkna (3 + 2i)/(1 − i).' },
        { label: '2. Förläng med konjugatet', text: 'Multiplicera täljare och nämnare med (1 + i).' },
        { label: '3. Nämnaren', text: '(1 − i)(1 + i) = 1 + 1 = 2.' },
        { label: '4. Täljaren', text: '(3 + 2i)(1 + i) = 3 + 3i + 2i + 2i² = 1 + 5i.' },
        { label: '5. Resultatet', text: '(1 + 5i)/2 = 0,5 + 2,5i.' },
      ],
    },
    misconceptions: [
      { myth: 'Komplexa tal är påhittade och saknar tillämpning.', correction: 'De används i ellära, signalbehandling, reglerteknik och kvantmekanik, och förenklar många beräkningar.' },
      { myth: 'i är ett reellt tal.', correction: 'i är inte reellt. Dess kvadrat är −1, vilket inget reellt tal uppfyller.' },
      { myth: 'z · z̄ är ett komplext tal.', correction: 'Produkten är alltid reell och lika med modulen i kvadrat.' },
      { myth: 'En andragradsekvation med negativ diskriminant saknar lösningar.', correction: 'Den saknar reella lösningar men har två komplexa lösningar.' },
    ],
    exam: [
      'Kunna räkna med komplexa tal i rektangulär form.',
      'Kunna bestämma konjugat och modul.',
      'Kunna skriva ett komplext tal i polär form.',
      'Kunna använda de Moivres formel.',
      'Kunna lösa andragradsekvationer med komplexa rötter.',
      'Kunna tolka komplexa tal geometriskt.',
    ],
    inquiry: 'Undersök hur potenser av ett komplext tal rör sig i det komplexa talplanet.',
    assessment:
      'Du visar att du kan området när du kan växla mellan former och motivera valet av metod.',
  },

  'trigonometri-och-enhetscirkeln': {
    title: 'Trigonometri och enhetscirkeln',
    summary:
      'Kapitlet behandlar radianer, enhetscirkeln, trigonometriska funktioner för alla vinklar, identiteter samt derivator och kurvegenskaper.',
    concepts: ['radian', 'enhetscirkel', 'amplitud', 'period', 'trigonometrisk identitet'],
    intro: [
      'Trigonometrin kopplar vinklar till förhållanden i räta trianglar och utvidgas med enhetscirkeln till alla vinklar. Det gör den användbar för svängningar och periodiska förlopp.',
      'Kapitlet bygger upp enhetscirkeln, identiteterna och derivatorna för sinus och cosinus.',
    ],
    parts: [
      {
        heading: '1. Radianer och enhetscirkeln',
        paragraphs: [
          'En vinkel i radianer anger båglängden på enhetscirkeln. Ett helt varv är 2π radianer, vilket motsvarar 360 grader.',
          'På enhetscirkeln är en punkts koordinater (cos v, sin v). Det gör att sinus och cosinus är definierade för alla vinklar, inte bara i trianglar.',
          'Tecknen varierar mellan kvadranterna: sinus är positiv i första och andra kvadranten, cosinus i första och fjärde.',
        ],
      },
      {
        heading: '2. Trigonometriska funktioner och deras egenskaper',
        paragraphs: [
          'Tangens definieras som sin v / cos v och är odefinierad där cos v = 0. Den har perioden π, medan sinus och cosinus har perioden 2π.',
          'Sinus är udda och cosinus är jämn: sin(−v) = −sin v och cos(−v) = cos v. Det följer direkt av enhetscirkelns symmetri.',
          'Funktionerna är begränsade: −1 ≤ sin v ≤ 1 och −1 ≤ cos v ≤ 1. Det förklarar varför ekvationer som sin v = 2 saknar lösning.',
        ],
      },
      {
        heading: '3. Identiteter',
        paragraphs: [
          'Trigonometriska ettan säger att sin²v + cos²v = 1. Den följer av Pythagoras sats i enhetscirkeln och används för att byta mellan sinus och cosinus.',
          'Additionsformlerna ger sinus och cosinus för summor och differenser av vinklar, till exempel sin(u + v) = sin u · cos v + cos u · sin v.',
          'Med additionsformlerna kan man härleda formler för dubbla vinkeln. De används för att förenkla uttryck och lösa ekvationer.',
        ],
      },
      {
        heading: '4. Derivator och kurvor',
        paragraphs: [
          'Derivatan av sin x är cos x och derivatan av cos x är −sin x, förutsatt att x anges i radianer. I grader tillkommer en faktor π/180.',
          'Kurvan y = A·sin(kx + φ) + m har amplituden |A|, perioden 2π/k och en fasförskjutning som bestäms av φ. Konstanten m flyttar kurvan vertikalt.',
          'Periodiska modeller används för dygns- och årstidsvariationer, ljud och växelström. Amplitud och period är då de viktigaste parametrarna att bestämma.',
        ],
      },
    ],
    model: {
      title: 'Modell: trigonometriska samband',
      formula: 'sin²v + cos²v = 1        (sin x)′ = cos x        (cos x)′ = −sin x        T = 2π/k',
      symbols: [
        { symbol: 'v, x', meaning: 'vinkel i radianer' },
        { symbol: 'A', meaning: 'amplitud' },
        { symbol: 'k', meaning: 'vinkelhastighet, påverkar perioden' },
        { symbol: 'T', meaning: 'period' },
      ],
      note: 'Deriveringsreglerna förutsätter radianer. Används grader måste omräkning göras först.',
    },
    process: {
      title: 'Analysera en trigonometrisk kurva',
      steps: [
        { label: '1. Identifiera formen', text: 'Skriv funktionen som A·sin(kx + φ) + m.' },
        { label: '2. Bestäm amplituden', text: 'Amplituden är |A|, halva skillnaden mellan max och min.' },
        { label: '3. Bestäm perioden', text: 'T = 2π/k, eller läs av mellan två toppar i grafen.' },
        { label: '4. Bestäm förskjutningen', text: 'Jämför med nollgenomgångar eller toppar.' },
        { label: '5. Kontrollera', text: 'Sätt in ett känt x-värde och jämför med grafen.' },
      ],
      note: 'Period och frekvens är omvända storheter: f = 1/T. Ange vilken storhet som avses.',
    },
    example: {
      title: 'Genomräknat exempel: egenskaper hos en kurva',
      steps: [
        { label: '1. Funktionen', text: 'y = 3·sin(2x) + 1.' },
        { label: '2. Amplitud', text: 'A = 3, så kurvan varierar mellan 1 − 3 = −2 och 1 + 3 = 4.' },
        { label: '3. Period', text: 'T = 2π/2 = π.' },
        { label: '4. Derivata', text: 'y′ = 6·cos(2x).' },
        { label: '5. Tolkning', text: 'Kurvan svänger kring linjen y = 1 med amplitud 3 och en period på π radianer.' },
      ],
    },
    misconceptions: [
      { myth: 'Sinus och cosinus kan bara användas i räta trianglar.', correction: 'Med enhetscirkeln definieras de för alla vinklar, även utanför 0–90 grader.' },
      { myth: 'Derivatan av sin x är cos x även i grader.', correction: 'Regeln gäller i radianer. I grader tillkommer en faktor π/180.' },
      { myth: 'Tangens är definierad för alla vinklar.', correction: 'Tangens är odefinierad där cos v = 0, alltså vid 90 grader och 270 grader.' },
      { myth: 'Amplituden är skillnaden mellan max och min.', correction: 'Amplituden är halva den skillnaden, alltså avståndet från medelvärdet till toppen.' },
    ],
    exam: [
      'Kunna omvandla mellan grader och radianer.',
      'Kunna bestämma sinus och cosinus ur enhetscirkeln.',
      'Kunna använda trigonometriska ettan.',
      'Kunna använda additionsformlerna.',
      'Kunna derivera sinus och cosinus.',
      'Kunna bestämma amplitud och period ur en funktion.',
    ],
    inquiry: 'Mät hur en pendel svänger och anpassa en sinusmodell till mätdata.',
    assessment:
      'Du visar att du kan området när du kan växla mellan enhetscirkel, formel och graf och motivera parametrarnas betydelse.',
  },

  'trigonometriska-ekvationer': {
    title: 'Trigonometriska ekvationer',
    summary:
      'Kapitlet behandlar ekvationer med sinus, cosinus och tangens, periodiska lösningsmängder, omskrivning av ekvationer och tillämpningar.',
    concepts: ['lösningsmängd', 'period', 'basvinkel', 'triangulering', 'fasförskjutning'],
    intro: [
      'Trigonometriska ekvationer har ofta oändligt många lösningar eftersom funktionerna är periodiska. Därför anges lösningarna med en periodterm.',
      'Kapitlet visar hur alla lösningar kan beskrivas systematiskt, oavsett om ekvationen är enkel eller kräver omskrivning.',
    ],
    parts: [
      {
        heading: '1. Ekvationer med sinus',
        paragraphs: [
          'Ekvationen sin v = a har lösningar om −1 ≤ a ≤ 1. En lösning är basvinkeln v₀ = arcsin a, och den andra ligger i andra kvadranten: π − v₀.',
          'Eftersom sinus har perioden 2π upprepas lösningarna: v = v₀ + 2πn eller v = π − v₀ + 2πn, för heltal n.',
          'Utan periodtermen får man bara en del av lösningarna. Det är det vanligaste felet vid trigonometriska ekvationer.',
        ],
      },
      {
        heading: '2. Ekvationer med cosinus',
        paragraphs: [
          'Ekvationen cos v = a har lösningarna v = ±arccos a + 2πn. Symmetrin kring x-axeln ger de två baslösningarna.',
          'Är a = 1 eller a = −1 sammanfaller de två lösningsserierna, eftersom cosinus bara når dessa värden i en punkt per period.',
          'Saknar a ett värde i intervallet −1 till 1 finns ingen lösning. Det ska anges, inte tvingas fram genom avrundning.',
        ],
      },
      {
        heading: '3. Tangens och omskrivning',
        paragraphs: [
          'Ekvationen tan v = a har lösningarna v = arctan a + πn, eftersom tangens har perioden π. Det finns alltid en lösning.',
          'Ekvationer som 2·sin(3x) = 1 löses genom att först isolera sinus och sedan lösa den enklare ekvationen. Glöm inte att lösa ut x till sist.',
          'Vid ekvationer som innehåller både sinus och cosinus kan identiteter eller substitution användas för att få en ekvation i en enda funktion.',
        ],
      },
      {
        heading: '4. Tillämpningar',
        paragraphs: [
          'Trigonometriska ekvationer används för att bestämma tidpunkter då en periodisk storhet når ett visst värde, som temperaturen under ett dygn.',
          'Vid triangulering bestäms avstånd med sinus- och cosinussatsen. De ger samband mellan sidor och vinklar i godtyckliga trianglar.',
          'I svängningsmodeller anger lösningarna till en ekvation de tidpunkter då systemet passerar en viss nivå. Perioden bestämmer hur ofta det upprepas.',
        ],
      },
    ],
    model: {
      title: 'Modell: lösningsmängder',
      formula: 'sin v = a ⇒ v = v₀ + 2πn eller v = π − v₀ + 2πn        cos v = a ⇒ v = ±v₀ + 2πn        tan v = a ⇒ v = v₀ + πn',
      symbols: [
        { symbol: 'v₀', meaning: 'basvinkel från arcsin, arccos eller arctan' },
        { symbol: 'n', meaning: 'godtyckligt heltal' },
        { symbol: 'a', meaning: 'funktionsvärde, för sinus och cosinus i [−1, 1]' },
      ],
      note: 'Kontrollera alltid om ekvationens argument är en funktion av x, till exempel 3x. Då måste hela uttrycket lösas ut.',
    },
    process: {
      title: 'Lös en trigonometrisk ekvation',
      steps: [
        { label: '1. Isolera funktionen', text: 'Få ekvationen till formen sin u = a, cos u = a eller tan u = a.' },
        { label: '2. Kontrollera värdet', text: 'Ligger a inom funktionens värdemängd?' },
        { label: '3. Bestäm basvinkeln', text: 'Använd arcsin, arccos eller arctan och håll reda på enheten.' },
        { label: '4. Skriv lösningsmängden', text: 'Ta med alla lösningar med periodterm.' },
        { label: '5. Lös ut x', text: 'Om argumentet är kx + φ, lös ut x och kontrollera perioden.' },
      ],
      note: 'Rita gärna enhetscirkeln. Den visar varför sinus ger två lösningsserier och cosinus två symmetriska.',
    },
    example: {
      title: 'Genomräknat exempel: sinusekvation',
      steps: [
        { label: '1. Ekvationen', text: 'Lös 2·sin x = 1.' },
        { label: '2. Isolera', text: 'sin x = 0,5, alltså x = π/6 + 2πn eller x = 5π/6 + 2πn.' },
        { label: '3. Kontroll', text: 'Båda värdena ger sinus 0,5 och motsvarar 30 respektive 150 grader.' },
        { label: '4. Tolkning', text: 'I intervallet 0 till 2π finns två lösningar, eftersom sinus når 0,5 två gånger per period.' },
      ],
    },
    misconceptions: [
      { myth: 'En trigonometrisk ekvation har en lösning.', correction: 'Den har normalt oändligt många lösningar på grund av periodiciteten, om inte intervallet begränsas.' },
      { myth: 'arcsin ger alla lösningar.', correction: 'arcsin ger bara en basvinkel. Övriga lösningar fås med symmetri och periodterm.' },
      { myth: 'Man kan dividera bort sinus i en ekvation.', correction: 'Division med ett uttryck som kan vara noll förlorar lösningar. Undersök nollfallen separat.' },
      { myth: 'Tangensekvationer har två lösningsserier.', correction: 'Tangens har perioden π och ger därför en lösningsserie, inte två.' },
    ],
    exam: [
      'Kunna lösa sin v = a med full lösningsmängd.',
      'Kunna lösa cos v = a med full lösningsmängd.',
      'Kunna lösa tan v = a.',
      'Kunna lösa ekvationer med argumentet kx + φ.',
      'Kunna avgöra när en ekvation saknar lösning.',
      'Kunna tillämpa trigonometriska ekvationer på periodiska förlopp.',
    ],
    inquiry: 'Mät dygnstemperaturen och bestäm vid vilka tidpunkter den passerar ett visst värde med en sinusmodell.',
    assessment:
      'Du visar att du kan området när du kan ange fullständiga lösningsmängder och motivera dem med enhetscirkeln.',
  },

  'modellering-och-tillampningar': {
    title: 'Modellering och tillämpningar',
    summary:
      'Kapitlet behandlar arbetet med att bygga matematiska modeller, välja funktionstyp, bestämma parametrar och bedöma modellens giltighet.',
    concepts: ['modell', 'parameter', 'anpassning', 'giltighetsområde', 'felkälla'],
    intro: [
      'En matematisk modell är en förenkling av en verklig situation. Kvaliteten beror både på hur väl modellen beskriver data och på om antagandena är rimliga.',
      'Kapitlet sammanfattar arbetssättet från frågeställning till färdig modell och visar hur modeller ska kritiseras och redovisas.',
    ],
    parts: [
      {
        heading: '1. Från situation till modell',
        paragraphs: [
          'Modellering börjar med en frågeställning och en avgränsning: vilka storheter ska ingå och vilka kan försummas?',
          'Därefter identifieras sambandet mellan storheterna, ofta med en funktion eller en differentialekvation. Variablerna tilldelas enheter.',
          'Modellen prövas mot data. Stämmer den inte får antagandena ändras, eller en annan modelltyp väljas.',
        ],
      },
      {
        heading: '2. Val av funktionstyp',
        paragraphs: [
          'Linjär modell passar när ändringen är konstant per steg. Exponentiell modell passar när ändringen är proportionell mot nuvarande värde.',
          'Potensmodell passar när en storhet skalar med en exponent, till exempel volym mot längd. Trigonometrisk modell passar periodiska förlopp.',
          'Differentialekvationer behövs när ändringshastigheten beror på situationen, som vid begränsad tillväxt eller dämpad svängning.',
        ],
      },
      {
        heading: '3. Parameterbestämning och anpassning',
        paragraphs: [
          'Parametrar bestäms ur mätdata. För en linjär modell räcker två punkter, medan en exponentialmodell kräver att kvoten mellan värdena är konstant.',
          'Vid anpassning till många mätvärden används regressionsmetoder, som minimerar avvikelserna mellan modell och data.',
          'En god anpassning betyder inte automatiskt en bra modell. Modellen måste också vara rimlig utanför de mätpunkter som använts.',
        ],
      },
      {
        heading: '4. Modellkritik och giltighet',
        paragraphs: [
          'Varje modell har ett giltighetsområde. Utanför det kan förutsägelserna bli helt fel, även om modellen stämmer väl inom intervallet.',
          'Felkällor ska redovisas: mätfel, avrundningar, förenklade antaganden och bortfall i data. De påverkar hur säkra slutsatserna är.',
          'En modell ska redovisas med antaganden, parametrar, giltighetsområde och en bedömning av osäkerheten. Då går resultatet att granska och återanvända.',
        ],
      },
    ],
    model: {
      title: 'Modell: modelleringscykeln',
      formula: 'frågeställning → antaganden → modell → prövning mot data → revidering',
      symbols: [
        { symbol: 'parameter', meaning: 'tal i modellen som bestäms ur data' },
        { symbol: 'giltighetsområde', meaning: 'intervall där modellen är prövad' },
        { symbol: 'residual', meaning: 'skillnaden mellan modellvärde och mätvärde' },
      ],
      note: 'Modellering är iterativ. En första modell är sällan den bästa, och revidering är en del av arbetet.',
    },
    process: {
      title: 'Genomför ett modelleringsarbete',
      steps: [
        { label: '1. Formulera frågan', text: 'Vad ska modellen svara på och vilka storheter behövs?' },
        { label: '2. Gör antaganden', text: 'Förenkla medvetet och skriv ned vad som försummas.' },
        { label: '3. Bygg modellen', text: 'Välj funktionstyp eller differentialekvation och bestäm parametrar.' },
        { label: '4. Pröva mot data', text: 'Jämför modellens värden med mätningar och studera avvikelserna.' },
        { label: '5. Redovisa', text: 'Ange giltighetsområde, osäkerhet och vilka slutsatser som stöds.' },
      ],
      note: 'Redovisa alltid enheterna. En modell utan enheter är svår att kontrollera och omöjlig att tolka.',
    },
    example: {
      title: 'Genomräknat exempel: välj modelltyp',
      steps: [
        { label: '1. Data', text: 'Ett värde är 100, 120, 144 och 172,8 vid fyra mättillfällen.' },
        { label: '2. Testa linjär', text: 'Differenserna är 20, 24 och 28,8, alltså inte konstanta. Linjär modell passar inte.' },
        { label: '3. Testa exponential', text: 'Kvoterna är 1,20 varje steg. Det tyder på en exponentialmodell med förändringsfaktor 1,2.' },
        { label: '4. Modellen', text: 'y = 100 · 1,2ˣ.' },
        { label: '5. Kritik', text: 'Modellen gäller för det studerade intervallet. Vid lång tid kan tillväxten bromsas och då behövs en logistisk modell.' },
      ],
    },
    misconceptions: [
      { myth: 'En modell som passar data är sann.', correction: 'En modell är en förenkling. God anpassning betyder inte att modellen beskriver orsakerna.' },
      { myth: 'Modellen kan användas utanför mätintervallet.', correction: 'Utanför giltighetsområdet är förutsägelserna osäkra och kan bli helt fel.' },
      { myth: 'Fler parametrar ger alltid en bättre modell.', correction: 'Fler parametrar kan ge bättre anpassning men sämre förutsägelser och svagare motivering.' },
      { myth: 'Osäkerhet behöver inte redovisas om modellen passar bra.', correction: 'Osäkerhet och felkällor ska alltid redovisas så att slutsatserna kan bedömas.' },
    ],
    exam: [
      'Kunna formulera en modell utifrån en situation.',
      'Kunna välja lämplig funktionstyp.',
      'Kunna bestämma parametrar ur data.',
      'Kunna bedöma en modells giltighetsområde.',
      'Kunna redovisa felkällor och osäkerhet.',
      'Kunna kritiskt granska en given modell.',
    ],
    inquiry: 'Modellera ett verkligt förlopp med minst två modelltyper och jämför deras förutsägelser och begränsningar.',
    assessment:
      'Du visar att du kan området när du kan bygga, pröva och kritisera en modell samt redovisa dess begränsningar.',
  },
};

export const matematik4Chapters = Object.entries(matematik4).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
