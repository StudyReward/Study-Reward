// Matematik – nivå 2 (Gy25).
//
// Kapitel 1 behandlar derivata och ändringshastighet. Därefter följer algebra,
// linjära funktioner, exponentialfunktioner, deriveringsregler, tillämpningar
// av derivata samt sannolikhet och statistik.

export const matematik2 = {
  'derivata-och-andringshastighet': {
    title: 'Derivata och ändringshastighet',
    summary:
      'Kapitlet behandlar genomsnittlig ändringshastighet, sekant och tangent, derivatans definition samt hur derivatan tolkas i grafer och tillämpningar.',
    concepts: ['ändringshastighet', 'sekant', 'tangent', 'derivata', 'gränsvärde'],
    intro: [
      'Derivatan är ett av matematikens viktigaste begrepp. Den beskriver hur snabbt en storhet förändras och gör det möjligt att studera tillväxt, hastighet och lutning.',
      'Kapitlet bygger upp begreppet steg för steg: från ett medelvärde över ett intervall till ett exakt värde i en punkt.',
    ],
    parts: [
      {
        heading: 'Genomsnittlig ändringshastighet',
        paragraphs: [
          'Den genomsnittliga ändringshastigheten över ett intervall anger hur mycket funktionsvärdet ändras per enhet i x. Den beräknas som Δy/Δx = (f(b) − f(a))/(b − a).',
          'Geometriskt motsvarar detta lutningen hos sekanten genom punkterna (a, f(a)) och (b, f(b)). Sekanten är alltså en rät linje mellan två punkter på grafen.',
          'Ett negativt värde betyder att funktionen avtar i genomsnitt, ett positivt att den ökar. Storleken anger hur snabbt förändringen sker.',
        ],
      },
      {
        heading: 'Från sekant till tangent',
        paragraphs: [
          'Låter man den andra punkten närma sig den första blir sekanten allt mer lik tangenten i punkten. Tangentens lutning är den momentana ändringshastigheten.',
          'Tangenten är den räta linje som bäst följer grafen just i tangeringspunkten. Dess lutning kallas derivatan i punkten och betecknas f′(a).',
          'Att gå från ett medelvärde över ett intervall till ett värde i en punkt är hela idén bakom derivatan. Intervallet krymper till en punkt.',
        ],
      },
      {
        heading: 'Derivatans definition',
        paragraphs: [
          'Derivatan definieras som gränsvärdet f′(x) = lim(h→0) (f(x + h) − f(x))/h. Gränsvärdet finns om kvoten närmar sig ett bestämt tal när h går mot noll.',
          'För f(x) = x² blir kvoten (2xh + h²)/h = 2x + h, som går mot 2x när h går mot noll. Alltså är f′(x) = 2x.',
          'Derivatan är själv en funktion. Den ger lutningen för varje x där den är definierad, och kan därför plottas som en egen graf.',
        ],
      },
      {
        heading: 'Tolkning och enheter',
        paragraphs: [
          'Derivatan anger förändring per enhet i den oberoende variabeln. Är s(t) sträcka i meter och t tid i sekunder blir s′(t) hastighet i meter per sekund.',
          'Enheten för derivatan är kvoten mellan enheterna: om y mäts i kronor och x i antal enheter blir derivatan kronor per enhet.',
          'Tecknet på derivatan avgör om funktionen växer eller avtar. Är derivatan noll har grafen en horisontell tangent, vilket ofta markerar ett maximum eller minimum.',
        ],
      },
      {
        heading: 'Grafisk och numerisk bestämning',
        paragraphs: [
          'Grafiskt uppskattas derivatan genom att rita tangenten och bestämma dess lutning med två punkter på tangenten, inte på grafen.',
          'Numeriskt kan derivatan approximeras med en differenskvot för ett litet h. Ju mindre h, desto bättre närmevärde, men alltför litet h kan ge avrundningsfel.',
          'Digitala verktyg använder derivatans definition eller symbolisk derivering. Det är ändå viktigt att kunna tolka resultatet, inte bara få fram ett tal.',
        ],
      },
    ],
    model: {
      title: 'Modell: ändringshastighet och derivata',
      formula: 'k = Δy/Δx = (f(b) − f(a))/(b − a)        f′(x) = lim(h→0) (f(x + h) − f(x))/h',
      symbols: [
        { symbol: 'Δy/Δx', meaning: 'genomsnittlig ändringshastighet, sekantens lutning' },
        { symbol: 'f′(x)', meaning: 'derivatan, tangentens lutning i punkten x' },
        { symbol: 'h', meaning: 'litet steg i x-led' },
      ],
      note: 'Sekanten ger ett medelvärde över ett intervall, tangenten ger det momentana värdet i en punkt.',
    },
    process: {
      title: 'Bestäm en ändringshastighet',
      steps: [
        { label: '1. Bestäm vad som ändras', text: 'Identifiera vilken storhet som beror på vilken.' },
        { label: '2. Välj metod', text: 'Medelvärde över intervall ger sekant, värde i punkt ger derivata.' } ,
        { label: '3. Ställ upp kvoten', text: 'Skriv Δy/Δx eller differenskvoten med litet h.' } ,
        { label: '4. Förenkla', text: 'Utveckla och förkorta innan gränsvärdet beräknas.' } ,
        { label: '5. Tolka', text: 'Ange enhet och förklara vad talet betyder i sammanhanget.' } ,
      ],
      note: 'Svara alltid med enhet. Utan enhet är en ändringshastighet svår att bedöma.',
    },
    example: {
      title: 'Genomräknat exempel: derivata ur definitionen',
      steps: [
        { label: '1. Utgå från f(x) = x²', text: 'Beräkna f(x + h) = (x + h)² = x² + 2xh + h².' },
        { label: '2. Bilda differensen', text: 'f(x + h) − f(x) = 2xh + h².' },
        { label: '3. Dividera med h', text: 'Kvoten blir 2x + h för h ≠ 0.' },
        { label: '4. Låt h → 0', text: 'Gränsvärdet är 2x, alltså f′(x) = 2x.' },
        { label: '5. Kontrollera', text: 'I x = 3 blir lutningen 6, vilket stämmer med att kurvan blir brantare längre ut.' },
      ],
    },
    misconceptions: [
      { myth: 'Derivatan är samma sak som funktionens värde.', correction: 'Funktionsvärdet anger höjden, derivatan anger lutningen i punkten.' },
      { myth: 'Sekantens lutning är derivatan i punkten.', correction: 'Sekanten ger ett medelvärde över ett intervall. Derivatan är gränsvärdet när intervallet krymper.' },
      { myth: 'Om derivatan är noll är funktionen noll.', correction: 'Derivatan noll betyder horisontell tangent, inte att funktionsvärdet är noll.' },
      { myth: 'En stor derivata betyder ett stort funktionsvärde.', correction: 'Derivatan beskriver förändringens storlek, inte nivån. En liten funktion kan ha stor lutning.' },
    ],
    exam: [
      'Kunna beräkna genomsnittlig ändringshastighet.',
      'Kunna förklara skillnaden mellan sekant och tangent.',
      'Kunna använda derivatans definition.',
      'Kunna tolka derivatan i ett sammanhang med enhet.',
      'Kunna uppskatta en derivata grafiskt.',
      'Kunna avgöra om en funktion växer eller avtar med derivatans tecken.',
    ],
    inquiry: 'Mät temperaturen i ett glas vatten som svalnar och jämför genomsnittlig ändringshastighet med den momentana vid en tidpunkt.',
    assessment:
      'Du visar att du kan området när du kan gå från sekant till tangent, beräkna derivatan ur definitionen och tolka resultatet med enhet.',
  },

  'algebra-och-ekvationer': {
    title: 'Algebra, faktorisering och ekvationer',
    summary:
      'Kapitlet behandlar algebraiska uttryck, kvadreringsregler, faktorisering, andragradsekvationer och linjära ekvationssystem.',
    concepts: ['kvadreringsregel', 'konjugatregel', 'faktorisering', 'andragradsekvation', 'ekvationssystem'],
    intro: [
      'Algebra är språket för att beskriva samband generellt. Med regler för utveckling och faktorisering kan uttryck förenklas och ekvationer lösas exakt.',
      'Kapitlet repeterar räknereglerna och går vidare till andragradsekvationer och system av ekvationer.',
    ],
    parts: [
      {
        heading: '1. Uttryck och algebraiska regler',
        paragraphs: [
          'Ett algebraiskt uttryck innehåller variabler och tal. Likformiga termer kan summeras, och faktorer kan flyttas enligt distributiva lagen: a(b + c) = ab + ac.',
          'Kvadreringsreglerna ger (a + b)² = a² + 2ab + b² och (a − b)² = a² − 2ab + b². Konjugatregeln ger (a + b)(a − b) = a² − b².',
          'Reglerna är användbara åt båda hållen: de används för att utveckla parenteser och för att faktorisera tillbaka till produkter.',
        ],
      },
      {
        heading: '2. Faktorisering',
        paragraphs: [
          'Att faktorisera innebär att skriva ett uttryck som en produkt. Först bryts gemensamma faktorer ut, till exempel 3x² + 6x = 3x(x + 2).',
          'Därefter kan konjugat- och kvadreringsreglerna användas baklänges, till exempel x² − 9 = (x + 3)(x − 3).',
          'Faktorisering är grunden för att lösa ekvationer med nollproduktmetoden: om en produkt är noll måste minst en faktor vara noll.',
        ],
      },
      {
        heading: '3. Andragradsekvationer',
        paragraphs: [
          'En andragradsekvation kan skrivas ax² + bx + c = 0. Om den faktoriseras kan lösningarna läsas direkt ur nollproduktmetoden.',
          'I allmän form används pq-formeln efter division med a: x = −p/2 ± √((p/2)² − q), där ekvationen är x² + px + q = 0.',
          'Uttrycket under rottecknet kallas diskriminant. Är det positivt finns två reella lösningar, är det noll finns en dubbelrot och är det negativt saknas reella lösningar.',
        ],
      },
      {
        heading: '4. Linjära ekvationssystem',
        paragraphs: [
          'Ett ekvationssystem med två variabler kan lösas med substitution eller addition. Båda metoderna syftar till att få en ekvation med bara en obekant.',
          'Geometriskt motsvarar varje ekvation en rät linje. Lösningen är linjernas skärningspunkt, och saknas skärning finns ingen lösning.',
          'Ett system kan ha en lösning, ingen lösning eller oändligt många. Det avgörs av om linjerna skär varandra, är parallella eller sammanfaller.',
        ],
      },
    ],
    model: {
      title: 'Modell: andragradsekvationen',
      formula: 'x² + px + q = 0   ⇒   x = −p/2 ± √((p/2)² − q)',
      symbols: [
        { symbol: 'p', meaning: 'koefficienten framför x' },
        { symbol: 'q', meaning: 'konstanttermen' },
        { symbol: 'D', meaning: 'diskriminanten (p/2)² − q' },
      ],
      note: 'Dividera först med koefficienten framför x² så att ekvationen får formen x² + px + q = 0 innan pq-formeln används.',
    },
    process: {
      title: 'Lös en andragradsekvation',
      steps: [
        { label: '1. Skriv i allmän form', text: 'Samla alla termer på en sida så att ekvationen blir lika med noll.' },
        { label: '2. Dividera', text: 'Dela med koefficienten framför x² så att den blir 1.' },
        { label: '3. Pröva faktorisering', text: 'Går ekvationen att faktorisera snabbt är det ofta enklare.' },
        { label: '4. Använd pq-formeln', text: 'Sätt in p och q och beräkna diskriminanten.' },
        { label: '5. Kontrollera', text: 'Sätt tillbaka lösningarna i ursprungsekvationen.' },
      ],
      note: 'Glöm inte att kontrollera lösningarna. Vid kvadrering och vid ekvationer med nämnare kan falska rötter uppstå.',
    },
    example: {
      title: 'Genomräknat exempel: andragradsekvation',
      steps: [
        { label: '1. Ekvationen', text: 'Lös x² − 5x + 6 = 0.' },
        { label: '2. Identifiera p och q', text: 'p = −5 och q = 6.' },
        { label: '3. Sätt in i pq-formeln', text: 'x = 2,5 ± √(6,25 − 6) = 2,5 ± 0,5.' },
        { label: '4. Lösningarna', text: 'x = 3 eller x = 2.' },
        { label: '5. Kontroll', text: '3² − 5·3 + 6 = 0 och 2² − 5·2 + 6 = 0, båda stämmer.' },
      ],
    },
    misconceptions: [
      { myth: '(a + b)² = a² + b².', correction: 'Kvadreringsregeln ger ett blandat termer: (a + b)² = a² + 2ab + b².' },
      { myth: 'En andragradsekvation har alltid två lösningar.', correction: 'Antalet reella lösningar beror på diskriminanten: två, en eller ingen.' },
      { myth: 'Man får dividera en ekvation med en variabel utan vidare.', correction: 'Division med ett uttryck som kan vara noll kan förlora lösningar. Undersök det fallet separat.' },
      { myth: 'Ett ekvationssystem har alltid en lösning.', correction: 'Systemet kan sakna lösning eller ha oändligt många beroende på linjernas läge.' },
    ],
    exam: [
      'Kunna utveckla och förenkla algebraiska uttryck.',
      'Kunna använda kvadrerings- och konjugatregeln.',
      'Kunna faktorisera enkla uttryck.',
      'Kunna lösa andragradsekvationer med pq-formeln.',
      'Kunna tolka diskriminanten.',
      'Kunna lösa linjära ekvationssystem.',
    ],
    inquiry: 'Undersök hur antalet lösningar till x² + px + q = 0 beror på q för ett fast p.',
    assessment:
      'Du visar att du kan området när du kan välja metod, motivera faktoriseringen och kontrollera lösningarna.',
  },

  'linjara-funktioner-och-modeller': {
    title: 'Linjära funktioner och modeller',
    summary:
      'Kapitlet behandlar räta linjens ekvation, lutning, skärningspunkter, parallella och vinkelräta linjer samt linjära modeller.',
    concepts: ['lutning', 'skärningspunkt', 'riktningskoefficient', 'linjär modell', 'anpassning'],
    intro: [
      'Linjära funktioner beskriver förändring med konstant hastighet. De är enkla att räkna med men kan ändå modellera många praktiska förlopp över begränsade intervall.',
      'Kapitlet ger verktyg för att ställa upp, tolka och jämföra linjära modeller.',
    ],
    parts: [
      {
        heading: '1. Räta linjens ekvation',
        paragraphs: [
          'En linjär funktion skrivs y = kx + m. Konstanten k är lutningen och m är funktionens värde då x = 0, alltså skärningen med y-axeln.',
          'Lutningen anger förändringen i y när x ökar med 1. Är k positiv stiger linjen, är k negativ sjunker den, och k = 0 ger en horisontell linje.',
          'Grafen är en rät linje. Två punkter räcker för att bestämma den, eftersom lutningen är densamma överallt på linjen.',
        ],
      },
      {
        heading: '2. Lutning ur två punkter',
        paragraphs: [
          'Lutningen beräknas som k = (y₂ − y₁)/(x₂ − x₁). Ordningen mellan punkterna spelar ingen roll så länge täljare och nämnare tar punkterna i samma ordning.',
          'En lodrät linje kan inte skrivas på formen y = kx + m eftersom lutningen är oändlig. Den skrivs i stället x = a.',
          'När k och en punkt är kända kan m bestämmas genom insättning. Då får man linjens ekvation på formen y = kx + m.',
        ],
      },
      {
        heading: '3. Parallella och vinkelräta linjer',
        paragraphs: [
          'Två linjer är parallella om de har samma lutning men olika m. De skär aldrig varandra och ekvationssystemet saknar lösning.',
          'Två linjer är vinkelräta om produkten av deras lutningar är −1, alltså k₁ · k₂ = −1. Då är den ena lutningen den negativa inverterade av den andra.',
          'Skärningspunkten mellan två linjer fås genom att lösa ekvationssystemet. Skärningen är den punkt där båda ekvationerna är uppfyllda samtidigt.',
        ],
      },
      {
        heading: '4. Linjära modeller',
        paragraphs: [
          'En linjär modell används när en storhet förändras med konstant takt, till exempel en fast kostnad plus ett pris per enhet.',
          'I en modell har k en tolkning som förändringstakt med enhet, och m en tolkning som startvärde. Tolkningen är viktigare än själva uträkningen.',
          'Modellen gäller ofta bara inom ett intervall. En linjär modell för befolkning eller kostnad kan bli orimlig utanför det område där den prövats.',
        ],
      },
    ],
    model: {
      title: 'Modell: räta linjen',
      formula: 'y = kx + m        k = (y₂ − y₁)/(x₂ − x₁)        k₁ · k₂ = −1 (vinkelräta)',
      symbols: [
        { symbol: 'k', meaning: 'lutning, förändring per enhet i x' },
        { symbol: 'm', meaning: 'skärning med y-axeln' },
        { symbol: 'y₂ − y₁', meaning: 'ändring i y mellan två punkter' },
      ],
      note: 'Lutningen har enhet: y-enhet per x-enhet. Ange den när modellen ska tolkas.',
    },
    process: {
      title: 'Ställ upp en linjär modell',
      steps: [
        { label: '1. Bestäm variablerna', text: 'Vad är x och vad är y? Ange enheter.' },
        { label: '2. Bestäm startvärdet', text: 'Vilket värde gäller när x = 0? Det ger m.' },
        { label: '3. Bestäm förändringstakten', text: 'Hur mycket ändras y per steg i x? Det ger k.' },
        { label: '4. Skriv modellen', text: 'Sätt in k och m i y = kx + m.' },
        { label: '5. Pröva och tolka', text: 'Beräkna ett värde, kontrollera rimligheten och tolka k och m i ord.' },
      ],
      note: 'En modell är en förenkling. Ange alltid vilket intervall den kan användas inom.',
    },
    example: {
      title: 'Genomräknat exempel: linje genom två punkter',
      steps: [
        { label: '1. Punkterna', text: 'Linjen går genom (2, 5) och (6, 13).' },
        { label: '2. Beräkna lutningen', text: 'k = (13 − 5)/(6 − 2) = 8/4 = 2.' },
        { label: '3. Bestäm m', text: 'Sätt in (2, 5): 5 = 2·2 + m, så m = 1.' },
        { label: '4. Ekvationen', text: 'y = 2x + 1.' },
        { label: '5. Kontroll', text: 'Sätt in x = 6: y = 13, vilket stämmer med den andra punkten.' },
      ],
    },
    misconceptions: [
      { myth: 'm är lutningen.', correction: 'k är lutningen och m är skärningen med y-axeln, alltså värdet då x = 0.' },
      { myth: 'Vinkelräta linjer har motsatt lutning.', correction: 'De har lutningar vars produkt är −1, alltså negativ inverterad, inte bara motsatt tecken.' },
      { myth: 'En linjär modell gäller överallt.', correction: 'Modellen är giltig inom det intervall där den är prövad och kan bli orimlig utanför.' },
      { myth: 'Lutningen är enhetslös.', correction: 'Lutningen har enheten y per x, till exempel kronor per timme.' },
    ],
    exam: [
      'Kunna tolka k och m i y = kx + m.',
      'Kunna beräkna lutningen ur två punkter.',
      'Kunna bestämma ekvationen för en linje.',
      'Kunna avgöra om två linjer är parallella eller vinkelräta.',
      'Kunna lösa skärningspunkten mellan två linjer.',
      'Kunna ställa upp och tolka en linjär modell.',
    ],
    inquiry: 'Mät hur kostnaden för ett mobilabonnemang beror på antalet samtal och anpassa en linjär modell till data.',
    assessment:
      'Du visar att du kan området när du kan gå mellan graf, ekvation och situation och tolka lutning och startvärde med enheter.',
  },

  'exponential-och-potensfunktioner': {
    title: 'Exponential- och potensfunktioner',
    summary:
      'Kapitlet behandlar exponentialfunktioner, procentuell förändring, potensfunktioner, potenslagar och lösning av exponentialekvationer med logaritm.',
    concepts: ['exponentialfunktion', 'förändringsfaktor', 'potensfunktion', 'potenslag', 'logaritm'],
    intro: [
      'Exponentiella förlopp förändras med en konstant faktor per steg, medan potensfunktioner förändras med en konstant exponent. Skillnaden är viktig när data ska modelleras.',
      'Kapitlet visar hur de båda funktionstyperna känns igen, hur de skrivs och hur exponentialekvationer löses.',
      'Förändringsfaktorn knyter samman procenträkning och exponentialfunktioner: f = nytt värde / gammalt värde, nytt värde = gammalt värde · f och förändringen i procent = (f − 1) · 100 %. Vid f > 1 ökar värdet, vid 0 < f < 1 minskar det och vid f = 1 är värdet oförändrat.',
    ],
    parts: [
      {
        heading: '1. Exponentialfunktioner',
        paragraphs: [
          'En exponentialfunktion skrivs f(x) = C · aˣ, där C är startvärdet och a är förändringsfaktorn. Kravet är a > 0 och a ≠ 1.',
          'Är a > 1 växer funktionen, är 0 < a < 1 avtar den. Ju längre från 1, desto snabbare förändring.',
          'Grafen blir brantare och brantare vid tillväxt och närmar sig noll vid avtagande, men når aldrig noll. Det gör att modellen lämpar sig för tillväxt och sönderfall.',
        ],
      },
      {
        heading: '2. Procentuell förändring och förändringsfaktor',
        paragraphs: [
          'En ökning med 8 procent motsvarar förändringsfaktorn 1,08 och en minskning med 8 procent motsvarar 0,92. Faktorn är alltså 1 plus eller minus förändringen i decimalform.',
          'Vid upprepad förändring multipliceras faktorerna. Tre år med 5 procents ökning ger den sammanlagda faktorn 1,05³, inte 1,15.',
          'För att gå från faktor till procentuell förändring dras 1 bort och resultatet skrivs i procent. Faktorn 1,25 motsvarar 25 procents ökning.',
          'De tre fallen hanteras på samma sätt. En banan som ökar från 25 kronor till 30 kronor har faktorn 30 / 25 = 1,2, alltså 20 % ökning. En jacka som sänks från 800 kronor till 600 kronor har faktorn 600 / 800 = 0,75, alltså 25 % minskning. Ett oförändrat värde ger faktorn 1 och 0 % förändring.',
          'Ett negativt värde på f kan inte uppstå om både det gamla och det nya värdet är noll eller positiva. Faktorn 0 betyder att det nya värdet är 0, vilket inträffar vid en sänkning med 100 %. Då går ursprungsvärdet inte att räkna fram genom division.',
        ],
      },
      {
        heading: '3. Upprepade förändringar, procentenheter och modellens gränser',
        paragraphs: [
          'Flera förändringar i följd motsvarar produkten av faktorerna. En höjning med 20 % följt av en sänkning med 20 % ger 1,20 · 0,80 = 0,96, alltså 4 % lägre värde. Procentsatserna får inte adderas, eftersom varje förändring räknas från ett nytt värde.',
          'Vid n lika stora förändringar blir den sammanlagda faktorn f^n. Tio år med 5 % ökning ger 1,05^10 ≈ 1,6289, alltså 62,89 % ökning – inte 50 %.',
          'Procentenheter är skillnaden mellan två andelar som redan anges i procent, medan procent är den relativa förändringen. En andel som går från 20 % till 25 % ökar med 5 procentenheter men 25 % relativt, eftersom 5 / 20 = 0,25.',
          'Exponentialmodellen gäller bara så länge faktorn per steg är konstant. Vid verklig tillväxt avtar takten ofta när resurser blir begränsande, och då passar modellen bara inom det intervall där antagandet håller.',
        ],
      },
      {
        heading: '4. Potensfunktioner och potenslagar',
        paragraphs: [
          'En potensfunktion skrivs f(x) = xⁿ, där exponenten är konstant och basen variabel. Det skiljer den från exponentialfunktionen, där basen är konstant.',
          'Potenslagarna gäller vid multiplikation och division av potenser med samma bas: aᵐ · aⁿ = aᵐ⁺ⁿ och aᵐ/aⁿ = aᵐ⁻ⁿ.',
          'Negativ exponent betyder invertering och exponenten 1/2 betyder kvadratrot. Reglerna gör det möjligt att förenkla uttryck innan de deriveras.',
        ],
      },
      {
        heading: '5. Lösa exponentialekvationer',
        paragraphs: [
          'En exponentialekvation har den obekanta i exponenten, till exempel 3ˣ = 20. Den löses genom att ta logaritmen av båda leden.',
          'Med tiologaritm fås x · log 3 = log 20, alltså x = log 20 / log 3, vilket är ungefär 2,73.',
          'Logaritmen är invers till exponentialfunktionen. Det innebär att log(aˣ) = x · log a, vilket är det steg som frigör exponenten.',
        ],
      },
    ],
    model: {
      title: 'Modell: exponentialfunktion och logaritm',
      formula: 'f = nytt värde / gammalt värde        förändring i procent = (f − 1) · 100 %        f(x) = C · aˣ        aˣ = b  ⇒  x = log b / log a',
      symbols: [
        { symbol: 'f', meaning: 'förändringsfaktor mellan två värden; större än 1 vid ökning, mellan 0 och 1 vid minskning och exakt 1 vid oförändrat värde' },
        { symbol: 'nytt värde', meaning: 'värdet efter förändringen' },
        { symbol: 'gammalt värde', meaning: 'utgångsvärdet; det får inte vara 0 när f beräknas med division' },
        { symbol: 'C', meaning: 'startvärde, värdet då x = 0' },
        { symbol: 'a', meaning: 'förändringsfaktor per steg' },
        { symbol: 'log', meaning: 'tiologaritm; vilken bas som helst fungerar om den används i båda leden' },
      ],
      note: 'Förändringsfaktorn är inte samma sak som procentuell förändring. Faktor 1,08 är 8 procents ökning. För icke-negativa värden kan faktorn aldrig bli negativ, och faktorn 0 betyder att det nya värdet är 0.',
    },
    process: {
      title: 'Välj och använd en modell',
      steps: [
        { label: '1. Studera data', text: 'Ändras värdet med konstant differens eller konstant kvot?' },
        { label: '2. Välj modelltyp', text: 'Konstant differens ger linjär modell, konstant kvot ger exponentialmodell.' },
        { label: '3. Bestäm parametrar', text: 'Startvärde C och förändringsfaktor a ur två mätvärden.' },
        { label: '4. Beräkna det som söks', text: 'Sätt in x eller lös ekvationen med logaritm.' },
        { label: '5. Bedöm', text: 'Kontrollera rimlighet och ange modellens giltighetsområde.' },
      ],
      note: 'Ett vanligt fel är att addera procentsatser i stället för att multiplicera förändringsfaktorer.',
    },
    example: {
      title: 'Genomräknat exempel: exponentialekvation',
      steps: [
        { label: '1. Ekvationen', text: 'Lös 1,06ˣ = 1,5.' },
        { label: '2. Ta logaritmen', text: 'x · log 1,06 = log 1,5.' },
        { label: '3. Lös ut x', text: 'x = log 1,5 / log 1,06 ≈ 0,176/0,0253 ≈ 6,96.' },
        { label: '4. Tolkning', text: 'Vid 6 procents årlig ökning tar det cirka 7 år innan värdet ökat med 50 procent.' },
      ],
    },
    examples: [
      {
        title: 'Exempel 1: faktor från två värden',
        prompt: 'Ett pris går från 250 kronor till 300 kronor. Beräkna förändringsfaktorn och den procentuella förändringen.',
        steps: [
          { label: '1. Bestäm utgångsvärdet', text: 'Utgångsvärdet är 250 kronor. Det får inte vara 0, annars är divisionen inte definierad.' },
          { label: '2. Dividera', text: 'f = 300 / 250 = 1,2.' },
          { label: '3. Beräkna procenten', text: '(1,2 − 1) · 100 % = 20 %.' },
          { label: '4. Kontrollera', text: '20 % av 250 kronor är 50 kronor, och 250 + 50 = 300. Eftersom f > 1 är det en ökning.' },
        ],
        answer: 'f = 1,2 och ökningen är 20 %.',
        interpretation: 'Tecknet på (f − 1) anger riktningen: positivt betyder ökning, negativt betyder minskning. Här är 1,2 − 1 = 0,2 positivt.',
      },
      {
        title: 'Exempel 2: minskning och baklängesräkning',
        prompt: 'En jacka kostar 800 kronor och sänks med 25 %. Beräkna det nya priset och visa hur priset räknas tillbaka.',
        steps: [
          { label: '1. Skriv faktorn', text: 'En sänkning med 25 % ger f = 1 − 0,25 = 0,75. Faktorn ligger mellan 0 och 1.' },
          { label: '2. Multiplicera framåt', text: '800 · 0,75 = 600 kronor.' },
          { label: '3. Dividera bakåt', text: '600 / 0,75 = 800 kronor. Faktorn är inte 0, så divisionen är tillåten.' },
          { label: '4. Kontrollera', text: 'Rabatten är 200 kronor, och 200 / 800 = 0,25 = 25 %. Svaret 600 kronor är 75 % av utgångspriset.' },
        ],
        answer: 'Nytt pris 600 kronor och utgångspriset 800 kronor.',
        interpretation: 'Minskningen är 25 % av 800 kronor, inte av 600 kronor. Det är därför baklängesräkning kräver division med faktorn och inte addition av samma procent.',
      },
      {
        title: 'Exempel 3: upprepad förändring över tio år',
        prompt: 'Ett värde är 4 000 kronor och ökar med 5 % per år i tio år. Beräkna det nya värdet och den sammanlagda procentuella ökningen.',
        steps: [
          { label: '1. Skriv faktorn', text: 'En ökning med 5 % ger f = 1,05 per år.' },
          { label: '2. Bestäm antalet steg', text: 'Tio år ger n = 10, så den sammanlagda faktorn är 1,05^10.' },
          { label: '3. Beräkna potensen', text: '1,05^10 ≈ 1,6289, alltså en sammanlagd faktor på cirka 1,6289.' },
          { label: '4. Beräkna värdet', text: '4 000 · 1,6289 ≈ 6 516 kronor. Ökningen är cirka 2 516 kronor.' },
          { label: '5. Tolkning', text: 'Den sammanlagda ökningen är (1,6289 − 1) · 100 % ≈ 62,89 %, inte 10 · 5 % = 50 %. Skillnaden beror på att varje år räknas på ett större belopp.' },
        ],
        answer: '4 000 · 1,05^10 ≈ 6 516 kronor, alltså cirka 62,89 % ökning.',
        interpretation: 'Potensen f^n beskriver upprepad multiplikation. Procentsatser får inte adderas eftersom räntan varje år räknas på ett nytt belopp.',
      },
      {
        title: 'Exempel 4: fördubblingstid med logaritm',
        prompt: 'Hur lång tid tar det innan ett värde som ökar med 5 % per år har fördubblats?',
        steps: [
          { label: '1. Ställ upp ekvationen', text: 'N = N₀ · 1,05^t och N = 2 · N₀ ger 1,05^t = 2.' },
          { label: '2. Ta logaritmen', text: 't · log 1,05 = log 2.' },
          { label: '3. Lös ut t', text: 't = log 2 / log 1,05 ≈ 0,3010 / 0,0212 ≈ 14,2 år.' },
          { label: '4. Kontrollera', text: '1,05^14 ≈ 1,98 och 1,05^15 ≈ 2,08, så fördubblingen sker mellan år 14 och år 15.' },
        ],
        answer: 'Cirka 14,2 år.',
        interpretation: 'Fördubblingstiden beror på faktorn och inte på startvärdet. Därför kan samma svar användas för alla belopp med 5 % årlig tillväxt.',
      },
    ],
    notes: [
      'Utgångsvärdet får inte vara 0 när förändringsfaktorn beräknas med division, eftersom division med 0 inte är definierad.',
      'För icke-negativa värden kan förändringsfaktorn inte bli negativ. En sänkning med 100 % ger faktorn 0, inte −1.',
      'Faktorn 0 betyder att det nya värdet är 0. Då finns inget unikt utgångsvärde, och baklängesräkning med division går inte.',
      'Procent och procentenheter är olika mått. En ändring från 20 % till 25 % är 5 procentenheter men 25 % relativ ökning.',
      'En höjning med 20 % följt av en sänkning med 20 % ger 1,20 · 0,80 = 0,96, alltså 4 % lägre värde. Procentsatserna får inte adderas.',
      'Exponentialmodellen kräver en konstant faktor per steg och gäller bara inom det intervall där antagandet håller.',
    ],
    misconceptions: [
      { myth: 'x² och 2ˣ är samma typ av funktion.', correction: 'x² är en potensfunktion med variabel bas, 2ˣ är en exponentialfunktion med variabel exponent.' },
      { myth: 'Procentuella förändringar kan adderas.', correction: 'Vid upprepade förändringar multipliceras förändringsfaktorerna.' },
      { myth: 'Exponentialfunktionen kan bli noll.', correction: 'Vid avtagande närmar sig värdet noll men når det aldrig för ändligt x.' },
      { myth: 'Logaritmen gör att ekvationen blir fel om basen inte är 10.', correction: 'Vilken logaritmbas som helst fungerar, så länge samma bas används i båda leden.' },
      { myth: 'Procent och procentenheter kan användas omväxlande.', correction: 'Procentenheter är skillnaden mellan två andelar i procent. Procent är den relativa förändringen. En ändring från 20 % till 25 % är 5 procentenheter men 25 % ökning.' },
      { myth: 'Baklängesräkning görs genom att dra av eller lägga till samma procent.', correction: 'Baklängesräkning kräver division med faktorn. Efter en sänkning med 25 % till 600 kronor är utgångsvärdet 600 / 0,75 = 800 kronor.' },
    ],
    exam: [
      'Kunna känna igen en exponentialfunktion.',
      'Kunna räkna med förändringsfaktor.',
      'Kunna skilja exponential- och potensfunktion.',
      'Kunna använda potenslagarna.',
      'Kunna lösa en exponentialekvation med logaritm.',
      'Kunna välja modelltyp utifrån data.',
      'Kunna avgöra riktningen ur förändringsfaktorn och förklara vad faktor 1 betyder.',
      'Kunna räkna baklänges med division och beräkna en fördubblingstid.',
    ],
    inquiry: 'Mät hur ett värde förändras över tid och avgör om en linjär eller exponentiell modell passar bäst.',
    assessment:
      'Du visar att du kan området när du kan skilja funktionstyperna, räkna med förändringsfaktor och lösa exponentialekvationer.',
  },

  'deriveringsregler': {
    title: 'Deriveringsregler',
    summary:
      'Kapitlet behandlar derivatan av potensfunktioner, konstant- och summaregeln, derivatan av exponentialfunktioner samt tangentens ekvation.',
    concepts: ['deriveringsregel', 'potensregeln', 'summaregel', 'exponentialderivata', 'tangent'],
    intro: [
      'Att derivera med definitionen varje gång är onödigt. Med deriveringsregler går det snabbt att derivera vanliga funktioner.',
      'Kapitlet bygger upp reglerna och visar hur de används för att bestämma tangentens ekvation.',
    ],
    parts: [
      {
        heading: '1. Derivatan av en potens',
        paragraphs: [
          'Potensregeln säger att derivatan av xⁿ är n · xⁿ⁻¹, för alla reella n där funktionen är definierad.',
          'Regeln ger exempelvis derivatan av x³ som 3x² och derivatan av x som 1. För x⁻¹ blir derivatan −x⁻².',
          'Regeln kan motiveras med derivatans definition, men i praktiken används den direkt. Det är viktigt att exponenten minskar med ett och blir faktor framför.',
        ],
      },
      {
        heading: '2. Konstant- och summaregeln',
        paragraphs: [
          'Derivatan av en konstant är noll, eftersom en konstant funktion inte ändras. Derivatan av 5 är alltså 0.',
          'En konstant faktor kan flyttas ut: derivatan av k · f(x) är k · f′(x). Summaregeln ger att derivatan av en summa är summan av derivatorna.',
          'Tillsammans gör reglerna att alla polynom kan deriveras term för term, till exempel f(x) = 3x² − 4x + 7 ger f′(x) = 6x − 4.',
        ],
      },
      {
        heading: '3. Derivatan av exponentialfunktioner',
        paragraphs: [
          'Derivatan av aˣ är proportionell mot funktionen själv: d/dx(aˣ) = k · aˣ, där k beror på basen a.',
          'För basen e blir proportionalitetskonstanten 1, vilket ger den särskilt enkla regeln d/dx(eˣ) = eˣ. Talet e är ungefär 2,718.',
          'Det gör e till den naturliga basen för exponentialfunktioner. Vid tillväxt- och sönderfallsmodeller är e-formen vanlig eftersom derivatan då blir enkel att hantera.',
        ],
      },
      {
        heading: '4. Tangentens ekvation',
        paragraphs: [
          'Tangentens lutning i punkten x = a är f′(a). Med enpunktsformen får man tangentens ekvation: y − f(a) = f′(a)(x − a).',
          'Tangenten används för att approximera funktionen nära punkten. För små ändringar i x ger tangenten ett bra närmevärde till ändringen i y.',
          'Linjärisering är just detta: att ersätta en kurva med sin tangent nära en punkt. Approximationen blir sämre längre bort från punkten.',
        ],
      },
    ],
    model: {
      title: 'Modell: deriveringsregler',
      formula: 'd/dx(xⁿ) = n·xⁿ⁻¹        d/dx(k·f) = k·f′        d/dx(eˣ) = eˣ',
      symbols: [
        { symbol: 'n', meaning: 'exponent, reellt tal' },
        { symbol: 'k', meaning: 'konstant faktor' },
        { symbol: 'e', meaning: 'Eulers tal, cirka 2,718' },
      ],
      note: 'Tangentens ekvation: y − f(a) = f′(a)(x − a). Punkten och lutningen måste höra till samma x-värde.',
    },
    process: {
      title: 'Derivera och bestäm tangent',
      steps: [
        { label: '1. Identifiera termerna', text: 'Dela upp funktionen i summor av potenser och exponentialuttryck.' },
        { label: '2. Derivera term för term', text: 'Använd potensregeln och konstantregeln.' },
        { label: '3. Förenkla', text: 'Samla termer och kontrollera exponenterna.' },
        { label: '4. Beräkna lutningen', text: 'Sätt in x-värdet i derivatan för att få f′(a).' },
        { label: '5. Ställ upp tangenten', text: 'Använd y − f(a) = f′(a)(x − a) och förenkla.' },
      ],
      note: 'Kontrollera derivatan genom att jämföra med lutningen i grafen vid ett par punkter.',
    },
    example: {
      title: 'Genomräknat exempel: tangent till en kurva',
      steps: [
        { label: '1. Funktionen', text: 'f(x) = x² + 2x, bestäm tangenten i x = 1.' },
        { label: '2. Derivera', text: 'f′(x) = 2x + 2.' },
        { label: '3. Lutningen', text: 'f′(1) = 4.' },
        { label: '4. Punkten', text: 'f(1) = 3, alltså tangeringspunkten (1, 3).' },
        { label: '5. Ekvationen', text: 'y − 3 = 4(x − 1), vilket ger y = 4x − 1.' },
      ],
    },
    misconceptions: [
      { myth: 'Derivatan av x³ är x².', correction: 'Potensregeln ger 3x². Exponenten blir faktor och minskar med ett.' },
      { myth: 'Derivatan av en konstant är konstanten.', correction: 'Derivatan av en konstant är noll eftersom värdet inte ändras.' },
      { myth: 'Derivatan av 2ˣ är 2ˣ.', correction: 'Endast för basen e gäller att derivatan är funktionen själv. För andra baser tillkommer en faktor.' },
      { myth: 'Tangenten skär kurvan bara i en punkt.', correction: 'Tangenten tangerar i punkten men kan skära kurvan på andra ställen.' },
    ],
    exam: [
      'Kunna använda potensregeln.',
      'Kunna derivera polynom term för term.',
      'Kunna derivera exponentialfunktioner.',
      'Kunna beräkna derivatans värde i en punkt.',
      'Kunna ställa upp tangentens ekvation.',
      'Kunna använda tangenten som approximation.',
    ],
    inquiry: 'Jämför tangentens värde med funktionens värde nära tangeringspunkten och undersök hur felet växer med avståndet.',
    assessment:
      'Du visar att du kan området när du kan derivera säkert och använda derivatan för att bestämma tangentens ekvation.',
  },

  'tillampningar-av-derivata': {
    title: 'Tillämpningar av derivata',
    summary:
      'Kapitlet behandlar kritiska punkter, extremvärden, teckentabell, andraderivata och optimeringsproblem.',
    concepts: ['kritisk punkt', 'extremvärde', 'teckentabell', 'andraderivata', 'optimering'],
    intro: [
      'Derivatan används för att hitta de punkter där en funktion vänder. Det ger metoder för att bestämma max- och minvärden och för att optimera praktiska storheter.',
      'Kapitlet visar hur tecknet på derivatan och andraderivatan används för att dra slutsatser om grafen.',
    ],
    parts: [
      {
        heading: '1. Kritiska punkter och extremvärden',
        paragraphs: [
          'En kritisk punkt är ett x där derivatan är noll eller saknas. Där kan funktionen ha ett lokalt maximum, ett lokalt minimum eller en terrasspunkt.',
          'Att derivatan är noll är ett nödvändigt villkor för ett inre extremvärde, men inte tillräckligt. Punkten måste också undersökas med teckenstudium eller andraderivata.',
          'Ett lokalt maximum är den största punkten i en omgivning, medan ett globalt maximum är funktionens största värde på hela det studerade intervallet.',
        ],
      },
      {
        heading: '2. Teckentabell och växande',
        paragraphs: [
          'Funktionen är växande där derivatan är positiv och avtagande där den är negativ. Det följer av att derivatan anger lutningen.',
          'En teckentabell sammanställer derivatans tecken på intervall mellan de kritiska punkterna. Tabellen visar var funktionen växer och avtar och därmed var extremvärdena finns.',
          'Växlar derivatan från positiv till negativ vid en kritisk punkt är det ett maximum. Växlar den från negativ till positiv är det ett minimum.',
        ],
      },
      {
        heading: '3. Andraderivata och konkavitet',
        paragraphs: [
          'Andraderivatan är derivatan av derivatan. Den beskriver hur lutningen ändras och därmed grafens krökning.',
          'Är andraderivatan negativ i en kritisk punkt är kurvan konkav nedåt och punkten ett maximum. Är den positiv är kurvan konkav uppåt och punkten ett minimum.',
          'Är andraderivatan noll ger testet ingen slutsats. Då krävs teckenstudium av första derivatan, eftersom punkten kan vara en terrasspunkt.',
        ],
      },
      {
        heading: '4. Optimeringsproblem',
        paragraphs: [
          'Vid optimering söks det största eller minsta värdet av en storhet under givna villkor, till exempel minsta materialåtgång för en låda med bestämd volym.',
          'Arbetssättet är att ställa upp en funktion för den storhet som ska optimeras, använda villkoret för att få en variabel och sedan derivera.',
          'Svaret måste tolkas i sin situation: kontrollera att punkten ligger inom det tillåtna intervallet och att den ger rätt typ av extremvärde.',
        ],
      },
    ],
    model: {
      title: 'Modell: extremvärden',
      formula: 'f′(x) = 0  ⇒  kritisk punkt        f″(x) < 0 ⇒ maximum        f″(x) > 0 ⇒ minimum',
      symbols: [
        { symbol: 'f′', meaning: 'första derivatan, lutning' },
        { symbol: 'f″', meaning: 'andra derivatan, krökning' },
        { symbol: 'extremvärde', meaning: 'max- eller minvärde, lokalt eller globalt' },
      ],
      note: 'Andraderivatatestet är bekvämt men fungerar inte när f″(x) = 0. Teckenstudium behövs då.',
    },
    process: {
      title: 'Bestäm ett extremvärde',
      steps: [
        { label: '1. Derivera', text: 'Beräkna f′(x) och lös f′(x) = 0.' },
        { label: '2. Bestäm kritiska punkter', text: 'Ta även med punkter där derivatan saknas och intervallets ändpunkter.' },
        { label: '3. Studera tecknet', text: 'Gör en teckentabell eller beräkna andraderivatan.' },
        { label: '4. Klassificera', text: 'Avgör om punkten är maximum, minimum eller terrasspunkt.' },
        { label: '5. Beräkna värdet', text: 'Sätt in x i ursprungsfunktionen och tolka resultatet.' },
      ],
      note: 'Glöm inte ändpunkterna i ett slutet intervall. Det globala extremvärdet kan ligga där även om derivatan inte är noll.',
    },
    example: {
      title: 'Genomräknat exempel: maximal area',
      steps: [
        { label: '1. Situationen', text: 'Ett staket på 40 m ska inhägna en rektangel med maximal area.' },
        { label: '2. Ställ upp', text: 'Låt bredden vara x. Då är längden 20 − x och arean A(x) = x(20 − x) = 20x − x².' },
        { label: '3. Derivera', text: 'A′(x) = 20 − 2x, som är noll för x = 10.' },
        { label: '4. Klassificera', text: 'A″(x) = −2 < 0, alltså maximum.' },
        { label: '5. Svaret', text: 'Bredden 10 m och längden 10 m ger den kvadratiska inhägnaden med arean 100 m².' },
      ],
    },
    misconceptions: [
      { myth: 'Varje punkt där derivatan är noll är ett extremvärde.', correction: 'Det kan också vara en terrasspunkt. Tecknet på derivatan runt punkten avgör.' },
      { myth: 'Det globala extremvärdet finns alltid där derivatan är noll.', correction: 'Det kan ligga i en ändpunkt av intervallet eller där derivatan saknas.' },
      { myth: 'Andraderivatan ger alltid svar.', correction: 'Är andraderivatan noll ger testet ingen slutsats och teckenstudium krävs.' },
      { myth: 'Optimeringsproblem behöver inga villkor.', correction: 'Villkoren bestämmer sambandet mellan variablerna och därmed vilken funktion som ska optimeras.' },
    ],
    exam: [
      'Kunna bestämma kritiska punkter.',
      'Kunna avgöra växande och avtagande med derivatans tecken.',
      'Kunna använda andraderivatan för klassificering.',
      'Kunna skilja lokala och globala extremvärden.',
      'Kunna ställa upp en optimeringsmodell.',
      'Kunna tolka resultatet i situationen.',
    ],
    inquiry: 'Undersök hur arean av en rektangel med given omkrets beror på sidlängden och bestäm maximum med derivata.',
    assessment:
      'Du visar att du kan området när du kan motivera varför en punkt är ett extremvärde och lösa ett optimeringsproblem med tolkning.',
  },

  'sannolikhet-och-statistik': {
    title: 'Sannolikhet och statistik',
    summary:
      'Kapitlet behandlar sannolikhetsbegreppet, komplementhändelser, beroende och oberoende händelser, läges- och spridningsmått samt tolkning av statistiska undersökningar.',
    concepts: ['sannolikhet', 'komplementhändelse', 'oberoende', 'standardavvikelse', 'korrelation'],
    intro: [
      'Sannolikhet beskriver hur trolig en händelse är, medan statistik beskriver och drar slutsatser ur data. Båda kräver att man förstår vad siffrorna bygger på.',
      'Kapitlet repeterar grundläggande sannolikhetsregler och ger verktyg för att bedöma statistiska påståenden kritiskt.',
    ],
    parts: [
      {
        heading: '1. Sannolikhet och komplement',
        paragraphs: [
          'Sannolikheten för en händelse A ligger mellan 0 och 1. Vid likformigt utfallsrum beräknas den som antalet gynnsamma utfall delat med antalet möjliga utfall.',
          'Komplementhändelsen till A är att A inte inträffar. Sannolikheterna summerar till 1: P(A) + P(inte A) = 1.',
          'Komplementet är ofta det enklaste sättet att beräkna "minst en"-sannolikheter. P(minst en) = 1 − P(ingen).',
        ],
      },
      {
        heading: '2. Beroende och oberoende händelser',
        paragraphs: [
          'Två händelser är oberoende om den ena inte påverkar sannolikheten för den andra. Då gäller P(A och B) = P(A) · P(B).',
          'Vid dragning utan återläggning ändras sannolikheterna efter hand, och händelserna är beroende. Då måste den nya sannolikheten användas i nästa steg.',
          'Ett träddiagram gör flerstegsförsök överskådliga. Sannolikheten för en väg genom trädet är produkten av sannolikheterna längs vägen.',
        ],
      },
      {
        heading: '3. Läges- och spridningsmått',
        paragraphs: [
          'Medelvärde, median och typvärde beskriver var data ligger. Medianen är mindre känslig för extremvärden än medelvärdet.',
          'Spridningsmått beskriver hur utspridda värdena är. Variationsbredd är skillnaden mellan största och minsta värde, och standardavvikelsen anger den genomsnittliga avvikelsen från medelvärdet.',
          'Två datamängder kan ha samma medelvärde men helt olika spridning. Därför behövs alltid både lägesmått och spridningsmått för att beskriva data.',
        ],
      },
      {
        heading: '4. Statistiska undersökningar',
        paragraphs: [
          'En undersökning måste bygga på ett representativt urval. Ett snedvridet urval ger slutsatser som inte gäller för populationen, oavsett hur många svar man fått.',
          'Korrelation innebär att två variabler varierar tillsammans. Det bevisar inte orsakssamband, eftersom en tredje faktor kan påverka båda.',
          'Vid tolkning av diagram ska skalan granskas. En bruten axel kan få en liten förändring att se dramatisk ut.',
        ],
      },
    ],
    model: {
      title: 'Modell: sannolikhetsregler',
      formula: 'P(A) + P(inte A) = 1        P(A och B) = P(A)·P(B) vid oberoende',
      symbols: [
        { symbol: 'P(A)', meaning: 'sannolikheten för händelse A' },
        { symbol: 'oberoende', meaning: 'händelserna påverkar inte varandras sannolikhet' },
        { symbol: 's', meaning: 'standardavvikelse, spridningsmått' },
      ],
      note: 'Multiplikationsregeln gäller bara vid oberoende. Vid dragning utan återläggning ändras sannolikheten mellan stegen.',
    },
    process: {
      title: 'Analysera en statistisk undersökning',
      steps: [
        { label: '1. Bestäm populationen', text: 'Vilka gäller slutsatserna för?' },
        { label: '2. Granska urvalet', text: 'Är det slumpmässigt och representativt?' },
        { label: '3. Studera måtten', text: 'Vilka läges- och spridningsmått redovisas?' },
        { label: '4. Tolka försiktigt', text: 'Skilj på korrelation och orsakssamband.' },
        { label: '5. Bedöm redovisningen', text: 'Kontrollera skala, bortfall och vilka slutsatser som faktiskt stöds.' },
      ],
      note: 'Ett stort urval kompenserar inte för ett snedvridet urval. Urvalets kvalitet avgör slutsatsens giltighet.',
    },
    example: {
      title: 'Genomräknat exempel: dragning utan återläggning',
      steps: [
        { label: '1. Situationen', text: 'En påse innehåller 3 röda och 5 blå kulor. Två kulor dras utan återläggning.' },
        { label: '2. Första draget', text: 'P(röd) = 3/8.' },
        { label: '3. Andra draget', text: 'Om den första var röd finns 2 röda kvar av 7 kulor, så P(röd igen) = 2/7.' },
        { label: '4. Multiplicera', text: 'P(två röda) = 3/8 · 2/7 = 6/56 ≈ 0,107, alltså cirka 11 procent.' },
        { label: '5. Kontroll', text: 'Sannolikheten är mindre än 3/8, vilket är rimligt eftersom den andra dragningen sker med färre röda kulor.' },
      ],
    },
    misconceptions: [
      { myth: 'Sannolikheter kan adderas vid "och".', correction: 'Vid oberoende händelser multipliceras sannolikheterna. Addition används för "eller" när händelserna inte kan inträffa samtidigt.' },
      { myth: 'Korrelation betyder orsakssamband.', correction: 'Korrelation visar samvariation. Orsaken kan vara en annan faktor eller ren slump.' },
      { myth: 'Medelvärdet beskriver alltid data bra.', correction: 'Extremvärden kan dra medelvärdet kraftigt. Median och spridningsmått behövs också.' },
      { myth: 'Ett stort urval gör alla undersökningar tillförlitliga.', correction: 'Ett snedvridet urval ger felaktiga slutsatser även om det är stort.' },
    ],
    exam: [
      'Kunna beräkna sannolikhet i ett likformigt utfallsrum.',
      'Kunna använda komplementhändelsen.',
      'Kunna skilja på beroende och oberoende händelser.',
      'Kunna beräkna medelvärde, median och standardavvikelse.',
      'Kunna bedöma ett urvals representativitet.',
      'Kunna skilja på korrelation och orsakssamband.',
    ],
    inquiry: 'Gör en enkät med ett litet urval och diskutera vilka slutsatser som är rimliga att dra.',
    assessment:
      'Du visar att du kan området när du kan räkna med sannolikheter och kritiskt bedöma vilka slutsatser en undersökning stöder.',
  },
};

export const matematik2Chapters = Object.entries(matematik2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
