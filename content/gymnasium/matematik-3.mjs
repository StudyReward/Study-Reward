// Matematik – nivå 3b och 3c (Gy25).
//
// Gemensam kärna för 3b och 3c: funktioner och derivata, polynom, exponential-
// och logaritmfunktioner, deras derivator samt optimering. Nivå 3c omfattar
// dessutom trigonometri med enhetscirkel, ekvationer och derivator.

export const matematik3Gemensam = {
  'funktioner-och-derivata': {
    title: 'Funktioner och derivata',
    summary:
      'Kapitlet behandlar funktionsbegreppet, polynomfunktioner, derivatans tolkning samt kedje-, produkt- och kvotregeln.',
    concepts: ['definitionsmängd', 'värdemängd', 'polynomfunktion', 'kedjeregeln', 'produktregeln'],
    intro: [
      'Derivatan beskriver förändring och används för att analysera funktioner. För sammansatta uttryck räcker inte enkla deriveringsregler, utan kedjeregeln behövs.',
      'Kapitlet repeterer funktionsbegreppet och bygger ut deriveringstekniken så att den räcker för de funktionstyper som behandlas i kursen.',
    ],
    parts: [
      {
        heading: '1. Funktionsbegreppet',
        paragraphs: [
          'En funktion tilldelar varje x i definitionsmängden exakt ett värde f(x). Definitionsmängden är de x som får sättas in, och värdemängden är de värden som kan komma ut.',
          'För rationella uttryck måste nämnaren vara skild från noll, och för kvadratrötter måste uttrycket under roten vara icke-negativt. Det begränsar definitionsmängden.',
          'Funktioner kan beskrivas med formel, tabell, graf eller text. Ofta behövs flera beskrivningar för att förstå ett samband.',
        ],
      },
      {
        heading: '2. Polynomfunktioner',
        paragraphs: [
          'En polynomfunktion är en summa av termer aₙxⁿ. Graden är den högsta exponenten och avgör grafens övergripande form.',
          'Ett polynom av udda grad går från negativa till positiva värden eller tvärtom, medan ett polynom av jämn grad har samma beteende i båda ändar.',
          'Nollställena är de x där polynomet är noll. De svarar mot grafens skärningspunkter med x-axeln och kan bestämmas genom faktorisering.',
        ],
      },
      {
        heading: '3. Derivatan som ändringshastighet',
        paragraphs: [
          'Derivatan f′(x) anger lutningen och den momentana ändringshastigheten. Den kan beräknas med deriveringsregler eller uppskattas ur en graf.',
          'För polynom används potensregeln term för term. Derivatan av en summa är summan av derivatorna.',
          'Andraderivatan f″(x) anger hur lutningen ändras och används för att avgöra om en graf kröker uppåt eller nedåt.',
        ],
      },
      {
        heading: '4. Kedjeregeln',
        paragraphs: [
          'Kedjeregeln används för sammansatta funktioner: om y = f(g(x)) är derivatan y′ = f′(g(x)) · g′(x). Den yttre derivatan multipliceras alltså med den inre.',
          'För y = (3x + 1)⁵ blir derivatan 5(3x + 1)⁴ · 3. Den inre funktionens derivata får aldrig glömmas bort.',
          'Kedjeregeln är den vanligaste orsaken till fel vid derivering av sammansatta uttryck. Skriv gärna ut inre och yttre funktion innan du deriverar.',
        ],
      },
      {
        heading: '5. Produkt- och kvotregeln',
        paragraphs: [
          'Produktregeln säger att (f · g)′ = f′ · g + f · g′. Den behövs när två funktioner av x multipliceras.',
          'Kvotregeln ger (f/g)′ = (f′ · g − f · g′)/g². Nämnaren kvadreras och ordningen i täljaren är viktig.',
          'Välj regel efter uttryckets form. Går det att förenkla innan derivering blir räkningen ofta enklare och säkrare.',
        ],
      },
    ],
    model: {
      title: 'Modell: deriveringsregler',
      formula: '(f(g(x)))′ = f′(g(x))·g′(x)        (f·g)′ = f′g + fg′        (f/g)′ = (f′g − fg′)/g²',
      symbols: [
        { symbol: 'f′, g′', meaning: 'derivator av de ingående funktionerna' },
        { symbol: 'g(x)', meaning: 'inre funktion i en sammansatt funktion' },
        { symbol: 'f(g(x))', meaning: 'yttre funktion tillämpad på den inre' },
      ],
      note: 'Kedjeregeln kräver att den inre funktionens derivata multipliceras in. Det är det steg som oftast glöms.',
    },
    process: {
      title: 'Derivera ett sammansatt uttryck',
      steps: [
        { label: '1. Identifiera strukturen', text: 'Är uttrycket en summa, produkt, kvot eller sammansättning?' },
        { label: '2. Dela upp', text: 'Bestäm yttre och inre funktion vid sammansättning.' },
        { label: '3. Derivera stegvis', text: 'Använd rätt regel och multiplicera med inre derivatan.' },
        { label: '4. Förenkla', text: 'Samla termer och kontrollera att inga faktorer tappats.' },
        { label: '5. Kontrollera', text: 'Jämför med en numerisk derivata i en punkt om möjligt.' },
      ],
      note: 'Skriv ut mellanled. Det gör det lättare att hitta fel och att visa hur regeln använts.',
    },
    example: {
      title: 'Genomräknat exempel: kedjeregeln',
      steps: [
        { label: '1. Funktionen', text: 'Derivera y = (2x² + 1)³.' },
        { label: '2. Yttre funktion', text: 'Yttre är u³ med derivatan 3u².' },
        { label: '3. Inre funktion', text: 'Inre är u = 2x² + 1 med derivatan 4x.' },
        { label: '4. Kombinera', text: 'y′ = 3(2x² + 1)² · 4x = 12x(2x² + 1)².' },
        { label: '5. Kontroll', text: 'I x = 0 blir derivatan 0, vilket stämmer eftersom den inre derivatan är noll där.' },
      ],
    },
    misconceptions: [
      { myth: 'Kedjeregeln ger bara den yttre derivatan.', correction: 'Den inre funktionens derivata måste multipliceras in, annars blir resultatet fel.' },
      { myth: 'Produktregeln är (f·g)′ = f′·g′.', correction: 'Produktregeln är f′g + fg′. Derivatan av en produkt är inte produkten av derivatorna.' },
      { myth: 'Definitionsmängden är alltid alla reella tal.', correction: 'Nämnare och rotuttryck kan begränsa vilka x som är tillåtna.' },
      { myth: 'Andraderivatan är samma sak som andra funktionen.', correction: 'Andraderivatan är derivatan av derivatan och beskriver krökningen.' },
    ],
    exam: [
      'Kunna bestämma definitions- och värdemängd.',
      'Kunna beskriva polynomfunktioners grafer.',
      'Kunna derivera med potensregeln.',
      'Kunna använda kedjeregeln.',
      'Kunna använda produkt- och kvotregeln.',
      'Kunna tolka derivata och andraderivata.',
    ],
    inquiry: 'Jämför en numerisk derivata med den framräknade derivatan för en sammansatt funktion.',
    assessment:
      'Du visar att du kan området när du kan välja rätt deriveringsregel och motivera varje steg.',
  },

  'polynom-och-faktorsatsen': {
    title: 'Polynom, faktorsatsen och olikheter',
    summary:
      'Kapitlet behandlar polynomdivision, faktorsatsen, nollställens multiplicitet samt lösning av polynomolikheter med teckentabell.',
    concepts: ['polynomdivision', 'faktorsats', 'multiplicitet', 'teckentabell', 'olikhet'],
    intro: [
      'Polynom är grundläggande i algebra. Med polynomdivision och faktorsatsen kan nollställen hittas systematiskt, även för polynom av högre grad.',
      'Kapitlet visar också hur teckenväxlingar används för att lösa polynomolikheter.',
    ],
    parts: [
      {
        heading: '1. Polynomdivision',
        paragraphs: [
          'Vid polynomdivision divideras ett polynom med en divisor, ungefär som vid vanlig division med rest. Resultatet blir en kvot och en rest.',
          'Division med (x − a) kan göras med liggande stolen eller syntetisk division. Metoden är särskilt användbar när ett nollställe redan är känt.',
          'Om resten blir noll går divisionen jämnt upp, vilket innebär att divisorn är en faktor i polynomet.',
        ],
      },
      {
        heading: '2. Faktorsatsen',
        paragraphs: [
          'Faktorsatsen säger att (x − a) är en faktor i polynomet p(x) om och endast om p(a) = 0. Ett nollställe svarar alltså mot en faktor.',
          'Satsen gör det möjligt att faktorisera ett polynom steg för steg: hitta ett nollställe, dividera bort faktorn och fortsätt med kvoten.',
          'Ett polynom av grad n har som mest n reella nollställen. Det följer av att varje nollställe ger en faktor av grad ett.',
        ],
      },
      {
        heading: '3. Multiplicitet och grafens form',
        paragraphs: [
          'Ett nollställe kan förekomma flera gånger, vilket kallas multiplicitet. Faktorn (x − a)² ger ett dubbelt nollställe.',
          'Vid udda multiplicitet skär grafen x-axeln, medan den vid jämn multiplicitet tangerar axeln utan att byta tecken.',
          'Multipliciteten påverkar alltså grafens utseende nära nollstället och måste beaktas vid skiss av polynom.',
        ],
      },
      {
        heading: '4. Polynomolikheter',
        paragraphs: [
          'För att lösa en olikhet som p(x) > 0 faktoriseras polynomet och nollställena markeras på en tallinje.',
          'En teckentabell visar tecknet i varje intervall. Det räcker att pröva ett värde per intervall, eftersom tecknet bara kan ändras vid nollställen.',
          'Lösningen anges som ett eller flera intervall. Vid strikta olikheter ingår inte nollställena, vid icke-strikta gör de det.',
        ],
      },
    ],
    model: {
      title: 'Modell: faktorsatsen',
      formula: 'p(a) = 0  ⇔  (x − a) är en faktor i p(x)',
      symbols: [
        { symbol: 'p(x)', meaning: 'polynomfunktion' },
        { symbol: 'a', meaning: 'nollställe till polynomet' },
        { symbol: 'multiplicitet', meaning: 'antal gånger faktorn (x − a) förekommer' },
      ],
      note: 'Faktorsatsen ger ett systematiskt sätt att faktorisera: hitta ett nollställe, dividera, upprepa.',
    },
    process: {
      title: 'Faktorisera ett polynom',
      steps: [
        { label: '1. Pröva enkla värden', text: 'Testa x = 0, ±1, ±2 för att hitta ett nollställe.' },
        { label: '2. Dividera', text: 'Dividera polynomet med (x − a) för det nollställe du hittat.' },
        { label: '3. Upprepa', text: 'Fortsätt med kvoten tills den är av grad två eller mindre.' },
        { label: '4. Lös resten', text: 'Använd pq-formeln på den återstående andragradsfaktorn.' },
        { label: '5. Skriv produkten', text: 'Samla alla faktorer och ange multiplicitet.' },
      ],
      note: 'Kontrollera genom att multiplicera ihop faktorerna igen. Det fångar fel i divisionen.',
    },
    example: {
      title: 'Genomräknat exempel: faktorisering',
      steps: [
        { label: '1. Polynomet', text: 'Faktorisera p(x) = x³ − 4x² + x + 6.' },
        { label: '2. Hitta nollställe', text: 'p(2) = 8 − 16 + 2 + 6 = 0, så (x − 2) är en faktor.' },
        { label: '3. Dividera', text: 'Division ger x² − 2x − 3.' },
        { label: '4. Faktorisera kvoten', text: 'x² − 2x − 3 = (x − 3)(x + 1).' },
        { label: '5. Resultat', text: 'p(x) = (x − 2)(x − 3)(x + 1), med nollställena 2, 3 och −1.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett polynom av grad n har alltid n reella nollställen.', correction: 'Det har som mest n reella nollställen. Vissa kan vara komplexa eller sammanfalla.' },
      { myth: 'Ett dubbelt nollställe ger en skärning med x-axeln.', correction: 'Vid jämn multiplicitet tangerar grafen axeln utan att byta tecken.' },
      { myth: 'Tecknet kan ändras var som helst.', correction: 'För ett polynom kan tecknet bara ändras vid nollställena.' },
      { myth: 'Olikheter löses som ekvationer.', correction: 'Olikheten kräver intervallbedömning med teckentabell, inte bara nollställena.' },
    ],
    exam: [
      'Kunna utföra polynomdivision.',
      'Kunna använda faktorsatsen.',
      'Kunna faktorisera polynom av högre grad.',
      'Kunna förklara multiplicitetens betydelse.',
      'Kunna lösa polynomolikheter med teckentabell.',
      'Kunna skissera ett polynom utifrån nollställen och grad.',
    ],
    inquiry: 'Undersök hur grafen ändras när ett nollställe görs dubbelt i ett polynom.',
    assessment:
      'Du visar att du kan området när du kan faktorisera systematiskt och motivera teckenväxlingarna i en olikhet.',
  },

  'exponentialfunktioner-och-logaritmer': {
    title: 'Exponentialfunktioner och logaritmer',
    summary:
      'Kapitlet behandlar logaritmens definition och lagar, talet e, naturliga logaritmen samt modeller med halverings- och fördubblingstid.',
    concepts: ['logaritm', 'logaritmlag', 'talet e', 'naturlig logaritm', 'halveringstid'],
    intro: [
      'Logaritmen är invers till exponentialfunktionen och gör det möjligt att lösa ekvationer där det obekanta står i exponenten.',
      'Kapitlet bygger upp logaritmlagarna och visar hur de används i tillväxt- och sönderfallsmodeller.',
    ],
    parts: [
      {
        heading: '1. Logaritmens definition',
        paragraphs: [
          'Logaritmen med basen a är invers till exponentialfunktionen med basen a: y = aˣ är ekvivalent med x = logₐ y, för y > 0.',
          'Av definitionen följer att logₐ 1 = 0 och logₐ a = 1. Logaritmen är bara definierad för positiva tal.',
          'Tiologaritmen skrivs ofta lg och används när basen är 10. Den svarar mot frågan vilken exponent 10 ska upphöjas till.',
        ],
      },
      {
        heading: '2. Logaritmlagar',
        paragraphs: [
          'Produktregeln ger log(xy) = log x + log y, och kvotregeln ger log(x/y) = log x − log y. Potensregeln ger log(xⁿ) = n · log x.',
          'Lagarna följer av motsvarande potenslagar och gäller för alla logaritmbaser, så länge argumenten är positiva.',
          'Potensregeln är den viktigaste vid ekvationslösning, eftersom den flyttar ned exponenten till en faktor.',
        ],
      },
      {
        heading: '3. Talet e och naturliga logaritmen',
        paragraphs: [
          'Talet e ≈ 2,718 är den bas som gör att derivatan av exponentialfunktionen blir lika med funktionen själv.',
          'Den naturliga logaritmen ln är logaritmen med basen e. Den är invers till eˣ: ln(eˣ) = x och e^(ln x) = x för x > 0.',
          'Alla exponentialfunktioner kan skrivas om med basen e. Det förenklar både derivering och modellering.',
        ],
      },
      {
        heading: '4. Halverings- och fördubblingstid',
        paragraphs: [
          'Vid exponentiellt sönderfall anger halveringstiden hur lång tid det tar innan hälften återstår. Den är konstant, oberoende av utgångsmängden.',
          'Vid tillväxt anger fördubblingstiden motsvarande tid för en fördubbling. Båda bestäms ur modellens förändringsfaktor eller ur ekvationen.',
          'Modellerna skrivs ofta som N(t) = N₀ · e^(kt), där k är negativ vid sönderfall och positiv vid tillväxt. Tecknet på k avgör förloppets riktning.',
        ],
      },
    ],
    model: {
      title: 'Modell: logaritmlagar och exponentialmodell',
      formula: 'log(xⁿ) = n·log x        N(t) = N₀·e^(kt)        T_halv = ln 2/|k|',
      symbols: [
        { symbol: 'N₀', meaning: 'utgångsmängd vid t = 0' },
        { symbol: 'k', meaning: 'tillväxt- eller sönderfallskonstant' },
        { symbol: 'T_halv', meaning: 'halveringstid' },
      ],
      note: 'Halveringstid och fördubblingstid beräknas med ln 2 dividerat med absolutvärdet av k. De är oberoende av N₀.',
    },
    process: {
      title: 'Lös en exponentialekvation',
      steps: [
        { label: '1. Isolera exponentialuttrycket', text: 'Få ekvationen till formen aˣ = b.' },
        { label: '2. Kontrollera b', text: 'Måste b vara positiv för att lösning ska finnas?' },
        { label: '3. Ta logaritmen', text: 'Använd valfri bas, men samma i båda leden.' },
        { label: '4. Lös ut exponenten', text: 'Använd potensregeln för logaritmer.' },
        { label: '5. Kontrollera', text: 'Sätt in lösningen och bedöm om svaret är rimligt i sammanhanget.' },
      ],
      note: 'Ekvationen aˣ = b saknar lösning om b ≤ 0, eftersom en exponentialfunktion alltid är positiv.',
    },
    example: {
      title: 'Genomräknat exempel: halveringstid',
      steps: [
        { label: '1. Modellen', text: 'En mängd avtar enligt N(t) = 80 · e^(−0,023t), där t är i år.' },
        { label: '2. Ställ upp halvering', text: 'Sök t då N(t) = 40, alltså e^(−0,023t) = 0,5.' },
        { label: '3. Ta logaritmen', text: '−0,023t = ln 0,5 ≈ −0,693.' },
        { label: '4. Lös ut t', text: 't ≈ 0,693/0,023 ≈ 30 år.' },
        { label: '5. Kontroll', text: 'Halveringstiden är cirka 30 år och oberoende av utgångsmängden 80.' },
      ],
    },
    misconceptions: [
      { myth: 'log(x + y) = log x + log y.', correction: 'Produktregeln gäller för log(xy). Logaritmen av en summa kan inte förenklas så.' },
      { myth: 'Logaritmen är definierad för negativa tal.', correction: 'Logaritmen kräver positiva argument. log(−1) är inte definierat bland de reella talen.' },
      { myth: 'Halveringstiden beror på utgångsmängden.', correction: 'Vid exponentiellt sönderfall är halveringstiden konstant, oberoende av N₀.' },
      { myth: 'e är bara en avrundning av 2,7.', correction: 'e är ett irrationellt tal med oändlig icke-periodisk decimalutveckling, ungefär 2,71828.' },
    ],
    exam: [
      'Kunna använda logaritmens definition.',
      'Kunna tillämpa logaritmlagarna.',
      'Kunna växla mellan eˣ och ln x.',
      'Kunna lösa exponentialekvationer.',
      'Kunna beräkna halveringstid och fördubblingstid.',
      'Kunna tolka en exponentialmodell i en tillämpning.',
    ],
    inquiry: 'Mät hur temperaturen i en kopp avtar och uppskatta modellens halveringstid.',
    assessment:
      'Du visar att du kan området när du kan lösa exponentialekvationer säkert och tolka parametrarna i en modell.',
  },

  'derivatan-av-exponential-och-logaritmfunktioner': {
    title: 'Derivatan av exponential- och logaritmfunktioner',
    summary:
      'Kapitlet behandlar derivatan av e^(kx), aˣ och ln x, kedjeregeln på dessa funktioner samt tillväxthastighet i modeller.',
    concepts: ['derivata av e^x', 'derivata av a^x', 'derivata av ln x', 'tillväxthastighet', 'relativ tillväxt'],
    intro: [
      'Exponentialfunktioner beskriver förlopp där ändringshastigheten är proportionell mot nuvarande värde. Därför är deras derivator särskilt enkla och användbara.',
      'Kapitlet visar hur exponential- och logaritmfunktioner deriveras och hur derivatan tolkas som tillväxthastighet.',
    ],
    parts: [
      {
        heading: '1. Derivatan av e^(kx)',
        paragraphs: [
          'Derivatan av eˣ är eˣ. Med kedjeregeln blir derivatan av e^(kx) lika med k · e^(kx).',
          'Det innebär att funktionens tillväxthastighet är proportionell mot funktionens värde, med proportionalitetskonstanten k.',
          'Är k positiv växer funktionen, är k negativ avtar den. Ju större absolutvärde på k, desto snabbare förlopp.',
        ],
      },
      {
        heading: '2. Derivatan av aˣ',
        paragraphs: [
          'För en godtycklig bas a gäller d/dx(aˣ) = aˣ · ln a. Faktorn ln a kommer från omskrivningen aˣ = e^(x · ln a).',
          'Eftersom ln a = 1 när a = e försvinner faktorn och derivatan blir funktionen själv. Det är skälet att e är den naturliga basen.',
          'För baser mellan 0 och 1 är ln a negativ, vilket ger en avtagande funktion med negativ derivata.',
        ],
      },
      {
        heading: '3. Derivatan av ln x',
        paragraphs: [
          'Derivatan av ln x är 1/x för x > 0. Den avtar snabbt för små x och närmar sig noll för stora x.',
          'Med kedjeregeln blir derivatan av ln(g(x)) lika med g′(x)/g(x). Den inre derivatan hamnar i täljaren.',
          'Logaritmen växer långsamt. Det förklarar varför en logaritmisk skala kan visa stora intervall utan att grafen blir oöverskådlig.',
        ],
      },
      {
        heading: '4. Tillväxthastighet i modeller',
        paragraphs: [
          'Derivatan av en modell anger hur snabbt storheten ändras vid en given tidpunkt. Den kan anges i samma enhet per tidsenhet som modellen.',
          'Relativ tillväxt anger ändringen i förhållande till nuvarande värde. För en exponentialmodell är den relativt sett konstant.',
          'Vid tolkning skiljer man på absolut ändring och relativ ändring. En stor population kan ha stor absolut ökning men liten relativ ökning.',
        ],
      },
    ],
    model: {
      title: 'Modell: derivator',
      formula: 'd/dx(e^(kx)) = k·e^(kx)        d/dx(aˣ) = aˣ·ln a        d/dx(ln x) = 1/x',
      symbols: [
        { symbol: 'k', meaning: 'konstant i exponenten' },
        { symbol: 'a', meaning: 'bas, a > 0 och a ≠ 1' },
        { symbol: 'ln', meaning: 'naturlig logaritm' },
      ],
      note: 'Vid sammansatta uttryck kombineras dessa regler med kedjeregeln. Den inre derivatan multipliceras alltid in.',
    },
    process: {
      title: 'Derivera en exponential- eller logaritmfunktion',
      steps: [
        { label: '1. Bestäm basen', text: 'Är basen e eller något annat? Skilj på e^(kx) och aˣ.' },
        { label: '2. Identifiera inre funktion', text: 'Vid sammansättning, bestäm den inre funktionen och dess derivata.' },
        { label: '3. Tillämpa regeln', text: 'Använd rätt deriveringsregel och multiplicera med inre derivatan.' },
        { label: '4. Förenkla', text: 'Samla faktorer och kontrollera tecknet.' },
        { label: '5. Tolka', text: 'Vid modeller, ange vad derivatan betyder med enhet.' },
      ],
      note: 'Ett vanligt fel är att derivera aˣ som om basen vore e. Faktorn ln a måste vara med.',
    },
    example: {
      title: 'Genomräknat exempel: derivata av en exponentialmodell',
      steps: [
        { label: '1. Modellen', text: 'N(t) = 500 · e^(0,08t), där t är i år.' },
        { label: '2. Derivera', text: 'N′(t) = 500 · 0,08 · e^(0,08t) = 40 · e^(0,08t).' },
        { label: '3. Vid t = 0', text: 'N′(0) = 40, alltså ökar mängden med 40 enheter per år vid start.' },
        { label: '4. Vid t = 10', text: 'N′(10) ≈ 40 · 2,23 ≈ 89 enheter per år.' },
        { label: '5. Tolkning', text: 'Den absoluta ökningen blir större med tiden eftersom den är proportionell mot nuvarande värde.' },
      ],
    },
    misconceptions: [
      { myth: 'Derivatan av 2ˣ är 2ˣ.', correction: 'Endast för basen e gäller att derivatan är funktionen själv. För 2ˣ tillkommer faktorn ln 2.' },
      { myth: 'Derivatan av ln x är ln x.', correction: 'Derivatan av ln x är 1/x.' },
      { myth: 'Exponentiell tillväxt har konstant absolut ökning.', correction: 'Den absoluta ökningen växer med tiden. Den relativa tillväxten är däremot konstant.' },
      { myth: 'Man kan derivera ln x för alla x.', correction: 'Derivatan gäller för x > 0, eftersom ln x bara är definierad för positiva x.' },
    ],
    exam: [
      'Kunna derivera e^(kx).',
      'Kunna derivera aˣ med faktorn ln a.',
      'Kunna derivera ln x och ln(g(x)).',
      'Kunna kombinera reglerna med kedjeregeln.',
      'Kunna tolka derivatan som tillväxthastighet.',
      'Kunna skilja på absolut och relativ tillväxt.',
    ],
    inquiry: 'Mät en bakteriekulturs tillväxt och jämför den uppmätta tillväxthastigheten med modellens derivata.',
    assessment:
      'Du visar att du kan området när du kan derivera exponential- och logaritmfunktioner och tolka derivatan i en modell.',
  },

  'optimering-och-modeller': {
    title: 'Optimering och modeller',
    summary:
      'Kapitlet behandlar extremvärden, optimeringsproblem, marginalbegrepp i ekonomiska modeller samt rimlighetsbedömning av modeller.',
    concepts: ['extremvärde', 'optimeringsproblem', 'marginalkostnad', 'bivillkor', 'modellkritik'],
    intro: [
      'Derivatan är ett verktyg för att hitta bästa möjliga värde: minsta kostnad, största area eller högsta vinst. Sådana problem kallas optimeringsproblem.',
      'Kapitlet visar hur problem ställs upp, löss och tolkas, samt hur derivata används i ekonomiska sammanhang.',
    ],
    parts: [
      {
        heading: '1. Extremvärden och teckenstudium',
        paragraphs: [
          'Kandidater till extremvärden är kritiska punkter där derivatan är noll eller saknas, samt intervallets ändpunkter.',
          'Ett teckenstudium visar om funktionen växer eller avtar före och efter punkten, vilket avgör om det är maximum eller minimum.',
          'Andraderivatan kan ge snabbare besked: negativ i punkten ger maximum, positiv ger minimum. Är den noll krävs teckenstudium.',
        ],
      },
      {
        heading: '2. Optimeringsproblem',
        paragraphs: [
          'Vid optimering söks det största eller minsta värdet av en storhet. Först ställs en funktion upp för storheten, ofta med hjälp av ett bivillkor.',
          'Bivillkoret används för att eliminera en variabel, så att funktionen bara beror av en variabel. Därefter deriveras och kritiska punkter bestäms.',
          'Svaret måste kontrolleras mot problemets villkor: punkten ska ligga inom det tillåtna intervallet och ge rätt typ av extremvärde.',
        ],
      },
      {
        heading: '3. Derivata i ekonomiska modeller',
        paragraphs: [
          'Marginalkostnad är derivatan av totalkostnaden och anger kostnaden för ytterligare en enhet. Marginalintäkt är derivatan av totalintäkten.',
          'Vinsten maximeras där marginalintäkten är lika med marginalkostnaden, om vinstfunktionen är konkav nedåt.',
          'Marginalbegreppen är approximationer: derivatan anger förändringen per enhet när enheterna är små och många.',
        ],
      },
      {
        heading: '4. Modeller och rimlighetsbedömning',
        paragraphs: [
          'En modell byggs av antaganden och data. Den ska redovisas med vilka storheter som ingår, vilka enheter de har och vilka förenklingar som gjorts.',
          'Resultatet ska kontrolleras: är tecknet rimligt, ligger värdet inom giltigt intervall och stämmer storleksordningen med verkligheten?',
          'Modeller har begränsningar. En modell som beskriver ett förlopp väl i ett intervall kan ge felaktiga förutsägelser utanför det.',
        ],
      },
    ],
    model: {
      title: 'Modell: optimering',
      formula: 'V′(x) = 0  ⇒  kritisk punkt        maximera: V″(x) < 0        marginalintäkt = marginalkostnad',
      symbols: [
        { symbol: 'V(x)', meaning: 'funktionen som ska maximeras eller minimeras' },
        { symbol: 'V″', meaning: 'andraderivatan, avgör typ av extremvärde' },
        { symbol: 'bivillkor', meaning: 'samband som begränsar variablerna' },
      ],
      note: 'Kontrollera alltid ändpunkterna. Det globala extremvärdet kan ligga där även om derivatan inte är noll.',
    },
    process: {
      title: 'Lös ett optimeringsproblem',
      steps: [
        { label: '1. Bestäm storheten', text: 'Vad ska maximeras eller minimeras? Ange enhet.' },
        { label: '2. Ställ upp bivillkor', text: 'Vilket samband begränsar variablerna?' },
        { label: '3. Skriv en funktion av en variabel', text: 'Använd bivillkoret för att eliminera övriga variabler.' },
        { label: '4. Derivera och lös', text: 'Sätt derivatan till noll och bestäm kritiska punkter.' },
        { label: '5. Kontrollera och tolka', text: 'Pröva ändpunkter, avgör typ och svara med enhet.' },
      ],
      note: 'Svara på den fråga som ställdes. Om problemet frågar efter en area ska arean anges, inte bara sidlängden.',
    },
    example: {
      title: 'Genomräknat exempel: minsta materialåtgång',
      steps: [
        { label: '1. Situationen', text: 'En öppen låda med kvadratisk botten ska rymma 32 dm³. Bestäm sidan så att materialåtgången blir minsta möjliga.' },
        { label: '2. Bivillkor', text: 'Volymen ger x²h = 32, alltså h = 32/x².' },
        { label: '3. Area', text: 'A(x) = x² + 4xh = x² + 128/x.' },
        { label: '4. Derivera', text: 'A′(x) = 2x − 128/x², som är noll då 2x³ = 128, alltså x = 4.' },
        { label: '5. Kontroll', text: 'A″(4) = 2 + 256/64 > 0, alltså minimum. Sidan 4 dm ger höjden 2 dm och arean 48 dm².' },
      ],
    },
    misconceptions: [
      { myth: 'Det räcker att sätta derivatan till noll.', correction: 'Ändpunkter och punkter där derivatan saknas måste också prövas för det globala extremvärdet.' },
      { myth: 'Marginalkostnaden är totalkostnaden för en enhet.', correction: 'Marginalkostnaden är derivatan av totalkostnaden och anger ändringen vid ytterligare en enhet.' },
      { myth: 'En modell som passar data är alltid användbar.', correction: 'Modellen måste också vara rimlig utanför mätpunkterna och inom sitt giltighetsområde.' },
      { myth: 'Optimeringsproblem behöver inget bivillkor.', correction: 'Utan bivillkor saknas samband mellan variablerna och funktionen kan inte uttryckas i en variabel.' },
    ],
    exam: [
      'Kunna bestämma extremvärden med derivata.',
      'Kunna avgöra typ av extremvärde.',
      'Kunna ställa upp och lösa ett optimeringsproblem.',
      'Kunna använda bivillkor för att eliminera variabler.',
      'Kunna tolka marginalkostnad och marginalintäkt.',
      'Kunna bedöma en modells rimlighet och giltighet.',
    ],
    inquiry: 'Optimera en förpackning med given volym och jämför med en verklig förpackning.',
    assessment:
      'Du visar att du kan området när du kan ställa upp modellen, motivera extremvärdet och tolka svaret i situationen.',
  },
};

export const matematik3b = matematik3Gemensam;

// Kapitel som bara ingår i nivå 3c.
export const matematik3cBara = {
  'trigonometri-och-enhetscirkeln-3c': {
    title: 'Trigonometri och enhetscirkeln',
    summary:
      'Kapitlet behandlar radianer, enhetscirkeln, trigonometriska funktioner, sinus- och cosinussatsen samt derivator av sinus och cosinus.',
    concepts: ['radian', 'enhetscirkel', 'sinussatsen', 'cosinussatsen', 'derivata av sinus'],
    intro: [
      'Trigonometrin utvidgas från räta trianglar till alla vinklar med hjälp av enhetscirkeln. Det gör den användbar för svängningar och periodiska förlopp.',
      'Kapitlet behandlar radianer, de trigonometriska funktionerna och deras derivator samt satser för godtyckliga trianglar.',
    ],
    parts: [
      {
        heading: '1. Radianer och enhetscirkeln',
        paragraphs: [
          'En vinkel i radianer motsvarar båglängden på enhetscirkeln. Ett helt varv är 2π radianer, vilket är 360 grader.',
          'Punkten på enhetscirkeln vid vinkeln v har koordinaterna (cos v, sin v). Därmed är funktionerna definierade för alla vinklar.',
          'Radianer är den naturliga vinkelenheten i analysen. Derivationsreglerna för sinus och cosinus förutsätter radianer.',
        ],
      },
      {
        heading: '2. Trigonometriska funktioner',
        paragraphs: [
          'Sinus och cosinus är periodiska med perioden 2π, medan tangens har perioden π. Tangens är odefinierad där cos v = 0.',
          'Värdemängden för sinus och cosinus är −1 till 1. Det avgör vilka ekvationer som har lösning.',
          'Funktionerna kan skrivas som A·sin(kx + φ) + m, där A är amplitud, k styr perioden och φ är fasförskjutning.',
        ],
      },
      {
        heading: '3. Sinus- och cosinussatsen',
        paragraphs: [
          'Sinussatsen ger sambandet a/sin A = b/sin B = c/sin C i en godtycklig triangel. Den används när en sida och dess motstående vinkel är kända.',
          'Cosinussatsen ger c² = a² + b² − 2ab·cos C. Den är en generalisering av Pythagoras sats och används när två sidor och mellanliggande vinkel är kända.',
          'Satserna används vid triangulering, navigation och mätning av avstånd som inte kan mätas direkt.',
        ],
      },
      {
        heading: '4. Derivator av sinus och cosinus',
        paragraphs: [
          'Derivatan av sin x är cos x och derivatan av cos x är −sin x, förutsatt att x anges i radianer.',
          'Med kedjeregeln blir derivatan av sin(kx) lika med k·cos(kx). Faktorn k kommer från den inre derivatan.',
          'Andraderivatan av sin x är −sin x, vilket visar att sinus uppfyller ekvationen y″ = −y. Det är samma ekvation som beskriver en harmonisk svängning.',
        ],
      },
    ],
    model: {
      title: 'Modell: trigonometri',
      formula: 'sin²v + cos²v = 1        a/sin A = b/sin B        c² = a² + b² − 2ab·cos C        (sin x)′ = cos x',
      symbols: [
        { symbol: 'A, B, C', meaning: 'triangelns vinklar' },
        { symbol: 'a, b, c', meaning: 'motstående sidor' },
        { symbol: 'v', meaning: 'vinkel i radianer' },
      ],
      note: 'Vinklarna i satserna mäts i samma enhet. Blanda inte grader och radianer i samma beräkning.',
    },
    process: {
      title: 'Lös en triangel',
      steps: [
        { label: '1. Rita triangeln', text: 'Markera kända sidor och vinklar och vilka som söks.' },
        { label: '2. Välj sats', text: 'Sinussatsen vid sida och motstående vinkel, cosinussatsen vid två sidor och mellanliggande vinkel.' },
        { label: '3. Ställ upp ekvationen', text: 'Sätt in värden och kontrollera enheten.' },
        { label: '4. Lös', text: 'Beräkna den sökta storheten och överväg om två lösningar är möjliga.' },
        { label: '5. Kontrollera', text: 'Vinkelsumman ska vara 180 grader eller π radianer.' },
      ],
      note: 'Sinussatsen kan ge två möjliga trianglar. Kontrollera därför om den givna informationen tillåter ett alternativ.',
    },
    example: {
      title: 'Genomräknat exempel: cosinussatsen',
      steps: [
        { label: '1. Uppgiften', text: 'I en triangel är a = 5 cm, b = 7 cm och vinkeln C = 60 grader. Beräkna c.' },
        { label: '2. Sätt in i cosinussatsen', text: 'c² = 25 + 49 − 2·5·7·cos 60°.' },
        { label: '3. Beräkna', text: 'cos 60° = 0,5, så c² = 74 − 35 = 39.' },
        { label: '4. Svaret', text: 'c = √39 ≈ 6,2 cm.' },
        { label: '5. Kontroll', text: 'Sidan c ligger mellan 5 och 7 cm, vilket är rimligt eftersom vinkeln mellan dem är 60 grader.' },
      ],
    },
    misconceptions: [
      { myth: 'Trigonometriska funktioner gäller bara för vinklar under 90 grader.', correction: 'Med enhetscirkeln definieras de för alla vinklar, positiva och negativa.' },
      { myth: 'Cosinussatsen är bara Pythagoras sats.', correction: 'Den övergår i Pythagoras sats när vinkeln är 90 grader, men gäller alla vinklar.' },
      { myth: 'Derivatan av cos x är sin x.', correction: 'Derivatan av cos x är −sin x. Tecknet är lätt att tappa.' },
      { myth: 'Radianer och grader kan blandas i formler.', correction: 'Enheterna måste vara samma. Derivationsreglerna kräver radianer.' },
    ],
    exam: [
      'Kunna omvandla mellan grader och radianer.',
      'Kunna använda enhetscirkeln.',
      'Kunna använda sinussatsen.',
      'Kunna använda cosinussatsen.',
      'Kunna derivera sinus och cosinus.',
      'Kunna beskriva amplitud och period hos en trigonometrisk funktion.',
    ],
    inquiry: 'Mät en triangel i verkligheten och beräkna en svåråtkomlig sida med sinussatsen.',
    assessment:
      'Du visar att du kan området när du kan välja rätt sats och hantera vinklar i rätt enhet.',
  },

  'trigonometriska-ekvationer-3c': {
    title: 'Trigonometriska ekvationer',
    summary:
      'Kapitlet behandlar ekvationer med sinus, cosinus och tangens, fullständiga lösningsmängder och tillämpningar på periodiska förlopp.',
    concepts: ['lösningsmängd', 'basvinkel', 'period', 'fasförskjutning', 'harmonisk svängning'],
    intro: [
      'Eftersom trigonometriska funktioner är periodiska har deras ekvationer oftast oändligt många lösningar. Lösningarna anges därför med periodtermer.',
      'Kapitlet visar hur alla lösningar beskrivs systematiskt och hur de tolkas i periodiska modeller.',
    ],
    parts: [
      {
        heading: '1. Ekvationer med sinus',
        paragraphs: [
          'Ekvationen sin v = a har lösning om −1 ≤ a ≤ 1. Basvinkeln är v₀ = arcsin a, och den andra lösningen i perioden är π − v₀.',
          'Den fullständiga lösningsmängden är v = v₀ + 2πn eller v = π − v₀ + 2πn, där n är ett heltal.',
          'Utan periodtermerna får man bara en del av lösningarna. Det är det vanligaste felet i trigonometriska ekvationer.',
        ],
      },
      {
        heading: '2. Ekvationer med cosinus och tangens',
        paragraphs: [
          'Ekvationen cos v = a har lösningarna v = ±arccos a + 2πn, där symmetrin kring x-axeln ger de två baslösningarna.',
          'Ekvationen tan v = a har lösningarna v = arctan a + πn, eftersom tangens har perioden π. Den har alltid lösning.',
          'Om a ligger utanför värdemängden saknas lösning. Det ska anges tydligt i svaret.',
        ],
      },
      {
        heading: '3. Omskrivning av ekvationer',
        paragraphs: [
          'Ekvationer som 2·sin(3x) = 1 löses genom att först isolera sinus och sedan lösa ut x ur argumentet.',
          'Vid ekvationer med både sinus och cosinus kan trigonometriska ettan eller substitutionsmetoden användas för att få en ekvation i en funktion.',
          'Vid ekvationer av typen A·sin x + B·cos x = C kan uttrycket skrivas om till en enda sinusfunktion med amplitud och fasförskjutning.',
        ],
      },
      {
        heading: '4. Tillämpningar',
        paragraphs: [
          'I en harmonisk svängning y = A·sin(ωt + φ) anger lösningarna till y = k de tidpunkter då systemet passerar nivån k.',
          'Perioden T = 2π/ω anger hur lång tid en hel svängning tar, och frekvensen f = 1/T anger antalet svängningar per tidsenhet.',
          'Modeller av dygns- och årstidsvariationer byggs ofta med sinusfunktioner. Amplitud, period och fasförskjutning bestäms ur data.',
        ],
      },
    ],
    model: {
      title: 'Modell: lösningsmängder',
      formula: 'sin v = a ⇒ v = v₀ + 2πn eller v = π − v₀ + 2πn        cos v = a ⇒ v = ±v₀ + 2πn        tan v = a ⇒ v = v₀ + πn',
      symbols: [
        { symbol: 'v₀', meaning: 'basvinkel från arcsin, arccos eller arctan' },
        { symbol: 'n', meaning: 'godtyckligt heltal' },
        { symbol: 'ω', meaning: 'vinkelhastighet i svängningsmodell' },
      ],
      note: 'Kontrollera alltid om argumentet är kx + φ. Då måste hela uttrycket lösas ut och perioden justeras.',
    },
    process: {
      title: 'Lös en trigonometrisk ekvation',
      steps: [
        { label: '1. Isolera funktionen', text: 'Få ekvationen till sin u = a, cos u = a eller tan u = a.' },
        { label: '2. Kontrollera värdet', text: 'Ligger a inom funktionens värdemängd?' },
        { label: '3. Bestäm basvinkeln', text: 'Använd invers funktion och håll reda på enheten.' },
        { label: '4. Skriv alla lösningar', text: 'Ta med periodtermen och eventuell symmetrilösning.' },
        { label: '5. Lös ut x', text: 'Om argumentet är kx + φ, lös ut x och kontrollera perioden.' },
      ],
      note: 'Rita enhetscirkeln. Den visar varför sinus ger två lösningsserier och cosinus två symmetriska.',
    },
    example: {
      title: 'Genomräknat exempel: ekvation med argument',
      steps: [
        { label: '1. Ekvationen', text: 'Lös sin(2x) = 0,5.' },
        { label: '2. Basvinkel', text: '2x = π/6 + 2πn eller 2x = 5π/6 + 2πn.' },
        { label: '3. Dividera med 2', text: 'x = π/12 + πn eller x = 5π/12 + πn.' },
        { label: '4. Kontroll', text: 'Perioden halveras jämfört med sin x = 0,5, eftersom argumentet är 2x.' },
      ],
    },
    misconceptions: [
      { myth: 'En trigonometrisk ekvation har en enda lösning.', correction: 'Den har normalt oändligt många lösningar på grund av periodiciteten.' },
      { myth: 'Dividera bara bort sinus när den finns i båda leden.', correction: 'Division med ett uttryck som kan vara noll förlorar lösningar. Undersök nollfallen separat.' },
      { myth: 'Tangensekvationer har två lösningsserier.', correction: 'Tangens har perioden π och ger en lösningsserie.' },
      { myth: 'arcsin ger alla lösningar.', correction: 'arcsin ger en basvinkel. Övriga fås med symmetri och periodterm.' },
    ],
    exam: [
      'Kunna lösa sin v = a med full lösningsmängd.',
      'Kunna lösa cos v = a och tan v = a.',
      'Kunna lösa ekvationer med argumentet kx + φ.',
      'Kunna avgöra när en ekvation saknar lösning.',
      'Kunna tolka amplitud, period och frekvens.',
      'Kunna tillämpa trigonometriska ekvationer på periodiska förlopp.',
    ],
    inquiry: 'Mät hur en pendel rör sig och bestäm vid vilka tidpunkter den passerar en viss nivå.',
    assessment:
      'Du visar att du kan området när du kan ange fullständiga lösningsmängder och motivera dem med enhetscirkeln.',
  },
};

export const matematik3c = { ...matematik3Gemensam, ...matematik3cBara };

export const matematik3bChapters = Object.entries(matematik3b).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));

export const matematik3cChapters = Object.entries(matematik3c).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
