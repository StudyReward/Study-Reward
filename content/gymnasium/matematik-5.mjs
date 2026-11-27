// Matematik – nivå 5 (Gy25).
//
// Fyra kapitel: fördjupad derivata, integraler och areaberäkning,
// differentialekvationer samt bevis och modellering.

export const matematik5 = {
  'fordjupad-derivata': {
    title: 'Fördjupad derivata',
    summary:
      'Kapitlet behandlar derivatans definition, deriveringsregler för produkter, kvoter och sammansatta funktioner samt hur derivatan används i optimering.',
    concepts: ['derivata', 'kedjeregeln', 'produktregeln', 'kvotregeln', 'extrempunkt'],
    intro: [
      'Derivatan beskriver hur snabbt en funktion förändras. I nivå 5 utvidgas reglerna till sammansatta uttryck.',
      'Kapitlet ger verktyg för att derivera komplexa funktioner och använda derivatan för att optimera.',
    ],
    parts: [
      {
        heading: '1. Derivatan som gränsvärde',
        paragraphs: [
          'Derivatan i en punkt definieras som gränsvärdet av ändringskvoten när h går mot noll.',
          'Derivatan är lutningen på tangenten till kurvan i punkten, vilket gör den till ett mått på momentan förändringshastighet.',
          'En funktion är deriverbar i en punkt om gränsvärdet existerar. Skarpa hörn ger ingen derivata i hörnet.',
          'Beteckningarna f′(x) och dy/dx används båda för derivatan.',
        ],
      },
      {
        heading: '2. Deriveringsregler',
        paragraphs: [
          'Potensregeln säger att derivatan av xⁿ är n·xⁿ⁻¹ för alla reella n där funktionen är definierad.',
          'Produktregeln: derivatan av f·g är f′g + fg′. Kvotregeln: derivatan av f/g är (f′g − fg′)/g².',
          'Kedjeregeln används för sammansatta funktioner: derivatan av f(g(x)) är f′(g(x))·g′(x).',
          'Kedjeregeln är den regel som oftast glöms bort, särskilt när den inre funktionen är en potens eller exponentialfunktion.',
        ],
      },
      {
        heading: '3. Derivatan och grafen',
        paragraphs: [
          'Där f′(x) = 0 finns en möjlig extrempunkt. Teckenstudium av derivatan avgör om det är maximum, minimum eller terrasspunkt.',
          'Andraderivatan visar kurvans krökning. Positiv andraderivata i en stationär punkt ger ett minimum.',
          'En funktion kan vara växande på ett intervall om derivatan är positiv på hela intervallet.',
          'Asymptoter och definitionsmängd måste kontrolleras innan grafen ritas.',
        ],
      },
      {
        heading: '4. Optimering',
        paragraphs: [
          'Optimeringsproblem börjar med att teckna en funktion för det som ska maximeras eller minimeras.',
          'Villkor i problemet används för att uttrycka funktionen i en enda variabel.',
          'Derivatan sätts till noll, och lösningen prövas mot definitionsmängdens ändpunkter.',
          'Svaret ska tolkas i problemets sammanhang och anges med enhet.',
        ],
      },
    ],
    model: {
      title: 'Modell: kedjeregeln',
      formula: 'd/dx f(g(x)) = f′(g(x)) · g′(x)',
      symbols: [
        { symbol: 'f′', meaning: 'yttre funktionens derivata' },
        { symbol: 'g′', meaning: 'inre funktionens derivata' },
        { symbol: 'f′(x) = 0', meaning: 'stationär punkt, möjlig extrempunkt' },
      ],
      note: 'Derivera utifrån och in. Glömmer man den inre derivatan blir svaret fel även om regeln tillämpats.',
    },
    process: {
      title: 'Lös ett optimeringsproblem',
      steps: [
        { label: '1. Definiera variablerna', text: 'Vad ska bestämmas, och vilka storheter ingår?' },
        { label: '2. Teckna funktionen', text: 'Skriv det som ska optimeras som en funktion.' },
        { label: '3. Använd villkoret', text: 'Eliminera en variabel med hjälp av problemets villkor.' },
        { label: '4. Derivera och lös', text: 'Sätt derivatan till noll och lös ekvationen.' },
        { label: '5. Pröva och tolka', text: 'Kontrollera ändpunkter och tolka svaret med enhet.' },
      ],
      note: 'Rita gärna grafen som kontroll. Ett algebraiskt svar som inte stämmer med grafen är oftast feltolkat.',
    },
    example: {
      title: 'Genomfört exempel: största area med givet omkrets',
      steps: [
        { label: '1. Variablerna', text: 'En rektangel har sidorna x och y och omkretsen 40 m.' },
        { label: '2. Villkoret', text: '2x + 2y = 40 ger y = 20 − x.' },
        { label: '3. Funktionen', text: 'Arean A(x) = x(20 − x) = 20x − x².' },
        { label: '4. Derivatan', text: 'A′(x) = 20 − 2x = 0 ger x = 10.' },
        { label: '5. Tolkningen', text: 'Största arean är 100 m² och fås när rektangeln är en kvadrat.' },
      ],
    },
    misconceptions: [
      { myth: 'Derivatan av en produkt är produkten av derivatorna.', correction: 'Produktregeln kräver båda termerna: f′g + fg′.' },
      { myth: 'Kedjeregeln behövs bara för trigonometriska funktioner.', correction: 'Den behövs för alla sammansatta funktioner, till exempel (3x + 1)⁵.' },
      { myth: 'Där derivatan är noll finns alltid ett maximum eller minimum.', correction: 'Det kan också vara en terrasspunkt. Teckenstudium krävs.' },
      { myth: 'Det största värdet finns alltid där derivatan är noll.', correction: 'Maximum kan ligga i definitionsmängdens ändpunkt, där derivatan inte behöver vara noll.' },
    ],
    exam: [
      'Kunna förklara derivatan som gränsvärde och som tangentlutning.',
      'Kunna tillämpa produktregeln och kvotregeln.',
      'Kunna tillämpa kedjeregeln på sammansatta funktioner.',
      'Kunna avgöra extrempunkters karaktär med teckenstudium.',
      'Kunna teckna en funktion utifrån ett optimeringsproblem.',
      'Kunna tolka och redovisa ett optimeringssvar med enhet.',
    ],
    inquiry: 'Välj ett optimeringsproblem från vardagen och lös det med derivata. Redovisa funktion, derivata och tolkning.',
    assessment:
      'Du visar att du kan området när du kan derivera sammansatta uttryck och använda derivatan för att lösa ett optimeringsproblem.',
  },

  'integraler-och-areaberakning': {
    title: 'Integraler och areaberäkning',
    summary:
      'Kapitlet behandlar primitiva funktioner, bestämda integraler, areaberäkning mellan kurvor och tillämpningar som volym och medelvärde.',
    concepts: ['primitiv funktion', 'integral', 'integrationsgräns', 'area', 'medelvärde'],
    intro: [
      'Integralen är derivatans motsats och används för att summera oändligt många små bidrag.',
      'Kapitlet visar hur integraler beräknas och hur de används för att bestämma area och andra storheter.',
    ],
    parts: [
      {
        heading: '1. Primitiva funktioner',
        paragraphs: [
          'En primitiv funktion F till f uppfyller F′(x) = f(x).',
          'Primitiva funktioner är bestämda upp till en konstant, eftersom derivatan av en konstant är noll.',
          'Potensregeln baklänges ger att primitiven till xⁿ är xⁿ⁺¹/(n+1) då n ≠ −1.',
          'För 1/x är primitiven ln|x|, vilket är ett viktigt specialfall.',
        ],
      },
      {
        heading: '2. Bestämd integral',
        paragraphs: [
          'Den bestämda integralen från a till b beräknas som F(b) − F(a), där F är en primitiv funktion.',
          'Integralen kan tolkas som en summa av arean av smala rektanglar under kurvan.',
          'Om funktionen är negativ på ett intervall blir integralen negativ, eftersom arean räknas med tecken.',
          'Integrationsgränserna byts och tecknet ändras om ordningen kastas om.',
        ],
      },
      {
        heading: '3. Area mellan kurvor',
        paragraphs: [
          'Arean mellan två kurvor beräknas som integralen av den övre funktionen minus den undre.',
          'Skärningspunkterna bestämmer integrationsgränserna och måste beräknas först.',
          'Om kurvorna byter ordning inom intervallet måste integralen delas upp.',
          'Vid area mot x-axeln används absolutbelopp om kurvan ligger under axeln.',
        ],
      },
      {
        heading: '4. Tillämpningar',
        paragraphs: [
          'Medelvärdet av en funktion över ett intervall beräknas som integralen dividerat med intervallets längd.',
          'Rotationsvolymer kan beräknas med skivmetoden, där varje skiva är en cirkel.',
          'Inom fysik används integraler för att beräkna arbete och sträcka utifrån hastighet.',
          'Numerisk integration, som trapetsmetoden, används när en primitiv funktion saknas.',
        ],
      },
    ],
    model: {
      title: 'Modell: bestämd integral',
      formula: '∫ från a till b av f(x) dx = F(b) − F(a)',
      symbols: [
        { symbol: 'F', meaning: 'primitiv funktion till f' },
        { symbol: 'a, b', meaning: 'integrationsgränser' },
        { symbol: 'medelvärde', meaning: 'integralen dividerad med intervallets längd' },
      ],
      note: 'Kontrollera alltid genom att derivera primitiven. Ger derivatan integranden är primitiven rätt.',
    },
    process: {
      title: 'Beräkna area mellan två kurvor',
      steps: [
        { label: '1. Rita kurvorna', text: 'Bestäm vilken som ligger överst i intervallet.' },
        { label: '2. Hitta skärningspunkterna', text: 'Lös f(x) = g(x) för att få gränserna.' },
        { label: '3. Teckna integranden', text: 'Övre funktion minus undre funktion.' },
        { label: '4. Bestäm primitiv', text: 'Hitta primitiv funktion och sätt in gränserna.' },
        { label: '5. Kontrollera', text: 'Är arean positiv och rimlig i storlek?' },
      ],
      note: 'Om kurvorna korsar varandra i intervallet måste arean beräknas i flera delar.',
    },
    example: {
      title: 'Genomfört exempel: area mellan parabola och linje',
      steps: [
        { label: '1. Kurvorna', text: 'y = x² och y = x skär varandra i x = 0 och x = 1.' },
        { label: '2. Vilken ligger överst', text: 'På intervallet 0 till 1 ligger linjen över parabeln.' },
        { label: '3. Integranden', text: 'x − x².' },
        { label: '4. Integralen', text: '∫ (x − x²) dx = x²/2 − x³/3.' },
        { label: '5. Resultatet', text: 'Insättning ger 1/2 − 1/3 = 1/6 areaenheter.' },
      ],
    },
    misconceptions: [
      { myth: 'En integral ger alltid en positiv area.', correction: 'Integralen räknar med tecken. Områden under axeln ger negativa bidrag.' },
      { myth: 'Primitiven till en funktion är unik.', correction: 'Alla primitiva funktioner skiljer sig med en konstant.' },
      { myth: 'Man kan integrera produkter genom att integrera faktorerna var för sig.', correction: 'Det finns ingen enkel produktregel för integraler. Partiell integration eller substitution krävs.' },
      { myth: 'Integralen av 1/x är ln x utan villkor.', correction: 'Primitiven är ln|x|, eftersom 1/x är definierad även för negativa x.' },
    ],
    exam: [
      'Kunna bestämma primitiva funktioner till potensfunktioner.',
      'Kunna beräkna en bestämd integral.',
      'Kunna tolka integralens tecken.',
      'Kunna beräkna area mellan två kurvor.',
      'Kunna beräkna medelvärdet av en funktion.',
      'Kunna förklara hur numerisk integration fungerar.',
    ],
    inquiry: 'Beräkna arean av ett område som begränsas av två kurvor och redovisa varje steg.',
    assessment:
      'Du visar att du kan området när du kan bestämma primitiv funktion och använda integralen för att beräkna en area.',
  },

  'differentialekvationer': {
    title: 'Differentialekvationer',
    summary:
      'Kapitlet behandlar vad en differentialekvation är, hur enkla ekvationer löses och hur de används för att modellera förändring, tillväxt och avklingning.',
    concepts: ['differentialekvation', 'begynnelsevillkor', 'exponentialmodell', 'tillväxt', 'avklingning'],
    intro: [
      'En differentialekvation beskriver hur en storhet förändras, inte storheten själv. Det gör den användbar för alla processer som sker över tid.',
      'Kapitlet visar hur enkla differentialekvationer löses och tolkas i modeller.',
    ],
    parts: [
      {
        heading: '1. Vad en differentialekvation är',
        paragraphs: [
          'En differentialekvation innehåller en funktion och en eller flera av dess derivator.',
          'Ordningen bestäms av den högsta derivatan som förekommer i ekvationen.',
          'En lösning är en funktion som uppfyller ekvationen för alla x i ett intervall.',
          'Begynnelsevillkor anger värdet i en punkt och behövs för att bestämma konstanten i lösningen.',
        ],
      },
      {
        heading: '2. Ekvationen y′ = k·y',
        paragraphs: [
          'Ekvationen y′ = k·y har lösningen y = C·e^(kx), där C bestäms av begynnelsevillkoret.',
          'Om k är positiv beskriver modellen exponentiell tillväxt. Om k är negativ beskriver den avklingning.',
          'Modellen används för ränta, befolkningsökning, radioaktivt sönderfall och läkemedelskoncentration.',
          'Halveringstiden är den tid då värdet halverats och beror endast på k.',
        ],
      },
      {
        heading: '3. Andra enkla ekvationer',
        paragraphs: [
          'Ekvationen y′ = f(x) löses genom direkt integrering, eftersom derivatan är känd.',
          'Ekvationen y″ = konstant löses i två steg, där första integreringen ger y′ och andra ger y.',
          'Ekvationen y′ = k(A − y) beskriver en process som närmar sig ett gränsvärde, till exempel temperaturutjämning.',
          'Newtons avsvalningslag är ett exempel på en modell av den typen.',
        ],
      },
      {
        heading: '4. Modellering och prövning',
        paragraphs: [
          'En modell byggs genom att formulera ett antagande om förändringshastigheten.',
          'Modellen prövas mot verkliga data. Stämmer den inte behöver antagandet ändras.',
          'Antagandet om obegränsad tillväxt håller sällan länge. Verkliga populationer begränsas av resurser.',
          'Differentialekvationer ger en förenklad bild av verkligheten och ska behandlas som modeller, inte som sanningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: exponentiell förändring',
      formula: 'y′ = k·y  ⇒  y = C·e^(kx)',
      symbols: [
        { symbol: 'k', meaning: 'tillväxt- eller avklingningskonstant' },
        { symbol: 'C', meaning: 'begynnelsevärdet y(0)' },
        { symbol: 'halveringstid', meaning: 'tid till halverat värde, ln 2 / |k|' },
      ],
      note: 'Tecknet på k avgör om modellen beskriver tillväxt eller avklingning.',
    },
    process: {
      title: 'Lös en enkel differentialekvation',
      steps: [
        { label: '1. Identifiera typen', text: 'Är ekvationen av formen y′ = f(x) eller y′ = k·y?' },
        { label: '2. Hitta den allmänna lösningen', text: 'Integrera eller använd exponentialformen.' },
        { label: '3. Använd begynnelsevillkoret', text: 'Sätt in det kända värdet för att bestämma konstanten.' },
        { label: '4. Kontrollera', text: 'Derivera lösningen och jämför med ekvationen.' },
        { label: '5. Tolka', text: 'Vad betyder lösningen i den situation som modelleras?' },
      ],
      note: 'Derivera alltid lösningen som kontroll. Det avslöjar snabbt fel i konstanten.',
    },
    example: {
      title: 'Genomfört exempel: bakterietillväxt',
      steps: [
        { label: '1. Modellen', text: 'Antalet bakterier växer med 12 procent per timme: N′ = 0,12·N.' },
        { label: '2. Lösningen', text: 'N(t) = C·e^(0,12t).' },
        { label: '3. Begynnelsevärdet', text: 'Vid start finns 500 bakterier, så C = 500.' },
        { label: '4. Frågan', text: 'Hur många finns efter 6 timmar?' },
        { label: '5. Svaret', text: 'N(6) = 500·e^(0,72) ≈ 1 027 bakterier.' },
      ],
    },
    misconceptions: [
      { myth: 'En differentialekvation har alltid en enda lösning.', correction: 'Utan begynnelsevillkor finns en familj av lösningar som skiljer sig med en konstant.' },
      { myth: 'Exponentiell tillväxt fortsätter för alltid.', correction: 'Modellen gäller bara så länge antagandet om obegränsade resurser håller.' },
      { myth: 'k är tillväxten i procent.', correction: 'k är en konstant i ekvationen. Procenttillväxten per tidsenhet är e^k − 1.' },
      { myth: 'Lösningen kan kontrolleras genom att sätta in ett värde i ekvationen.', correction: 'Kontroll sker genom att derivera lösningen och jämföra funktionerna.' },
    ],
    exam: [
      'Kunna förklara vad en differentialekvation beskriver.',
      'Kunna lösa y′ = k·y med begynnelsevillkor.',
      'Kunna beräkna halveringstid.',
      'Kunna lösa y′ = f(x) genom integrering.',
      'Kunna tolka k i en modell.',
      'Kunna diskutera en modells begränsningar.',
    ],
    inquiry: 'Bygg en enkel modell med differentialekvation för en förändring du kan mäta och jämför med verkliga data.',
    assessment:
      'Du visar att du kan området när du kan lösa en enkel differentialekvation och tolka lösningen i sitt sammanhang.',
  },

  'bevis-och-modellering': {
    title: 'Bevis och modellering',
    summary:
      'Kapitlet behandlar matematiska bevis, direkt bevis, motsägelsebevis och induktion samt hur matematiska modeller byggs, prövas och kritiseras.',
    concepts: ['bevis', 'induktion', 'motsägelsebevis', 'modell', 'giltighet'],
    intro: [
      'Ett matematiskt påstående gäller inte för att det stämmer i några exempel, utan för att det kan bevisas.',
      'Kapitlet behandlar bevismetoder och hur matematik används för att modellera verkligheten.',
    ],
    parts: [
      {
        heading: '1. Vad ett bevis är',
        paragraphs: [
          'Ett bevis är en kedja av logiskt giltiga steg från antaganden till slutsats.',
          'Definitioner och tidigare bevisade satser får användas som grund. Det som ska bevisas får inte förutsättas.',
          'Ett motexempel räcker för att motbevisa ett allmänt påstående.',
          'Ett bevis ska vara begripligt för någon annan. Ofullständiga bevis är ett vanligt problem vid redovisning.',
        ],
      },
      {
        heading: '2. Bevismetoder',
        paragraphs: [
          'Direkt bevis utgår från antagandena och härleder slutsatsen steg för steg.',
          'Motsägelsebevis antar att slutsatsen är falsk och visar att detta leder till en orimlighet.',
          'Induktion bevisar ett påstående för alla positiva heltal i två steg: basfall och induktionssteg.',
          'I induktionssteget antas påståendet gälla för n och visas då gälla för n + 1.',
        ],
      },
      {
        heading: '3. Matematiska modeller',
        paragraphs: [
          'En modell är en förenkling av verkligheten som gör det möjligt att räkna och förutsäga.',
          'Modellen byggs av variabler, antaganden och samband. Antagandena avgör vad modellen kan användas till.',
          'En modell kan vara matematiskt korrekt men ändå olämplig om antagandena inte stämmer med verkligheten.',
          'Känslighetsanalys visar hur mycket resultatet förändras när indata ändras.',
        ],
      },
      {
        heading: '4. Pröva och kritisera',
        paragraphs: [
          'Modeller prövas mot data, men en god anpassning bevisar inte att modellen är sann.',
          'Extrapolering utanför det område där modellen är prövad är osäker.',
          'Samband är inte samma sak som orsak. En modell kan visa korrelation utan att förklara mekanismen.',
          'Redovisa osäkerheten. Ett svar utan felmarginal ger falsk precision.',
        ],
      },
    ],
    model: {
      title: 'Modell: induktionsbevis',
      formula: 'basfall P(1) + induktionssteg P(n) ⇒ P(n+1) ⇒ P(n) för alla n',
      symbols: [
        { symbol: 'basfall', meaning: 'påståendet prövas för det minsta värdet' },
        { symbol: 'induktionsantagande', meaning: 'antagandet att P(n) gäller' },
        { symbol: 'motexempel', meaning: 'ett fall som visar att påståendet är falskt' },
      ],
      note: 'Båda stegen krävs. Utan basfall bevisas ingenting, och utan induktionssteg når beviset inte vidare.',
    },
    process: {
      title: 'Skriv ett bevis',
      steps: [
        { label: '1. Formulera påståendet', text: 'Vad ska bevisas, och för vilka värden?' },
        { label: '2. Ange antagandena', text: 'Vilka definitioner och villkor gäller?' },
        { label: '3. Välj metod', text: 'Direkt bevis, motsägelse eller induktion?' },
        { label: '4. Genomför stegen', text: 'Motivera varje övergång.' },
        { label: '5. Avsluta', text: 'Markera tydligt att slutsatsen är nådd och vad den innebär.' },
      ],
      note: 'Ett bevis som hoppar över ett steg är inte ett bevis. Läsaren ska kunna följa varje övergång.',
    },
    example: {
      title: 'Genomfört exempel: summan av de n första udda talen',
      steps: [
        { label: '1. Påståendet', text: '1 + 3 + 5 + … + (2n − 1) = n².' },
        { label: '2. Basfallet', text: 'För n = 1 är vänster led 1 och höger led 1² = 1.' },
        { label: '3. Antagandet', text: 'Anta att summan till och med 2n − 1 är n².' },
        { label: '4. Induktionssteget', text: 'Lägg till nästa udda tal: n² + (2n + 1) = (n + 1)².' },
        { label: '5. Slutsatsen', text: 'Påståendet gäller för alla positiva heltal n.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett påstående som stämmer i många exempel är bevisat.', correction: 'Exempel stärker en förmodan men ersätter inte ett bevis.' },
      { myth: 'Induktion är samma sak som att prova några värden.', correction: 'Induktion kräver basfall och ett induktionssteg som gäller allmänt.' },
      { myth: 'En modell som stämmer med data är sann.', correction: 'Flera modeller kan passa samma data. Anpassning visar inte att antagandena är riktiga.' },
      { myth: 'Korrelation i en modell visar orsak.', correction: 'Samband kan bero på en tredje faktor. Orsak kräver ett antagande om mekanism.' },
    ],
    exam: [
      'Kunna förklara vad som krävs för ett matematiskt bevis.',
      'Kunna genomföra ett direkt bevis.',
      'Kunna använda ett motexempel för att motbevisa.',
      'Kunna genomföra ett induktionsbevis med basfall och induktionssteg.',
      'Kunna beskriva hur en matematisk modell byggs upp.',
      'Kunna diskutera en modells begränsningar och osäkerhet.',
    ],
    inquiry: 'Välj ett matematiskt påstående och bevisa det, eller motbevisa det med ett motexempel.',
    assessment:
      'Du visar att du kan området när du kan föra ett fullständigt bevis och kritiskt bedöma en matematisk modell.',
  },
};

export const matematik5Chapters = Object.entries(matematik5).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
