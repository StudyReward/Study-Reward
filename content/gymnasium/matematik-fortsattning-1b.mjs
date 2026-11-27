// Matematik – fortsättning, nivå 1b (Gy25).
//
// Fyra kapitel: algebra och ekvationer, funktioner och grafer, geometri samt
// statistik och sannolikhet.

export const matematikFortsattning1b = {
  'algebra-och-ekvationer': {
    title: 'Algebra och ekvationer',
    summary:
      'Kapitlet behandlar algebraiska uttryck, linjära ekvationer, ekvationssystem och andragradsekvationer med faktorisering och pq-formel.',
    concepts: ['variabel', 'ekvation', 'ekvationssystem', 'faktorisering', 'pq-formel'],
    intro: [
      'Algebra gör det möjligt att beskriva samband med bokstäver och lösa problem som inte går att räkna direkt.',
      'Kapitlet repeterar och fördjupar ekvationslösning, som är grunden för resten av kursen.',
    ],
    parts: [
      {
        heading: '1. Uttryck och förenkling',
        paragraphs: [
          'Ett algebraiskt uttryck innehåller variabler, tal och räkneoperationer men inget likhetstecken.',
          'Lika termer kan slås samman: 3x + 5x = 8x. Olika potenser av x kan inte slås samman.',
          'Distributiva lagen används för att multiplicera in i parenteser: a(b + c) = ab + ac.',
          'Konjugatregeln och kvadreringsreglerna förenklar multiplikation av parenteser.',
        ],
      },
      {
        heading: '2. Linjära ekvationer',
        paragraphs: [
          'En linjär ekvation har variabeln i första potensen och löses genom att samla variabeltermer på ena sidan.',
          'Samma operation ska utföras på båda sidor för att likheten ska bevaras.',
          'Ekvationer med variabel i nämnaren kräver kontroll av att lösningen inte gör nämnaren noll.',
          'En ekvation kan sakna lösning eller ha oändligt många, beroende på hur termerna tar ut varandra.',
        ],
      },
      {
        heading: '3. Ekvationssystem',
        paragraphs: [
          'Ett ekvationssystem med två variabler löses med substitution eller additionsmetoden.',
          'Substitution innebär att en variabel uttrycks med hjälp av den andra och sätts in i den andra ekvationen.',
          'Additionsmetoden innebär att ekvationerna kombineras så att en variabel försvinner.',
          'Geometriskt motsvarar lösningen skärningspunkten mellan två linjer. Parallella linjer ger ingen lösning.',
        ],
      },
      {
        heading: '4. Andragradsekvationer',
        paragraphs: [
          'En andragradsekvation kan lösas med pq-formel efter att koefficienten framför x² gjorts till ett.',
          'Faktorisering fungerar när ekvationen kan skrivas som en produkt av två faktorer.',
          'Nollproduktmetoden säger att om en produkt är noll måste minst en faktor vara noll.',
          'Diskriminanten avgör antalet reella lösningar: positiv ger två, noll ger en och negativ ger ingen.',
        ],
      },
    ],
    model: {
      title: 'Modell: pq-formeln',
      formula: 'x = −p/2 ± √((p/2)² − q) för x² + px + q = 0',
      symbols: [
        { symbol: 'p', meaning: 'koefficienten framför x' },
        { symbol: 'q', meaning: 'konstanttermen' },
        { symbol: 'diskriminant', meaning: 'uttrycket under rottecknet' },
      ],
      note: 'Formeln kräver att koefficienten framför x² är 1. Dela hela ekvationen med den först om så inte är fallet.',
    },
    process: {
      title: 'Lös en andragradsekvation',
      steps: [
        { label: '1. Skriv om', text: 'Samla alla termer på en sida så att ekvationen är lika med noll.' },
        { label: '2. Normalisera', text: 'Dela med koefficienten framför x² om den inte är 1.' },
        { label: '3. Identifiera p och q', text: 'Läs av koefficienterna med tecken.' },
        { label: '4. Sätt in i formeln', text: 'Beräkna diskriminanten och sedan rötterna.' },
        { label: '5. Kontrollera', text: 'Sätt in lösningarna i ursprungliga ekvationen.' },
      ],
      note: 'Teckenfel är den vanligaste orsaken till fel svar. Skriv ut p och q tydligt innan du sätter in dem.',
    },
    example: {
      title: 'Genomfört exempel: en andragradsekvation',
      steps: [
        { label: '1. Ekvationen', text: 'x² − 6x + 8 = 0.' },
        { label: '2. p och q', text: 'p = −6 och q = 8.' },
        { label: '3. Insättning', text: 'x = 3 ± √(9 − 8).' },
        { label: '4. Rötterna', text: 'x = 3 ± 1 ger x = 4 eller x = 2.' },
        { label: '5. Kontrollen', text: '4² − 24 + 8 = 0 och 2² − 12 + 8 = 0, båda stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Man kan flytta en term utan att ändra tecken.', correction: 'En term som flyttas över likhetstecknet byter tecken.' },
      { myth: 'pq-formeln kan användas direkt utan att normalisera.', correction: 'Koefficienten framför x² måste vara 1 innan formeln används.' },
      { myth: 'En andragradsekvation har alltid två lösningar.', correction: 'Antalet reella lösningar beror på diskriminanten.' },
      { myth: 'Roten ur ett negativt tal ger en reell lösning.', correction: 'Negativ diskriminant ger inga reella rötter.' },
    ],
    exam: [
      'Kunna förenkla algebraiska uttryck.',
      'Kunna lösa linjära ekvationer med variabler på båda sidor.',
      'Kunna lösa ett ekvationssystem med substitution.',
      'Kunna lösa ett ekvationssystem med additionsmetoden.',
      'Kunna använda pq-formeln.',
      'Kunna tolka diskriminantens betydelse.',
    ],
    inquiry: 'Lös ett ekvationssystem från en verklig situation, till exempel två abonnemang med olika fast och rörlig kostnad.',
    assessment:
      'Du visar att du kan området när du kan lösa linjära och kvadratiska ekvationer och kontrollera dina svar.',
  },

  'funktioner-och-grafer': {
    title: 'Funktioner och grafer',
    summary:
      'Kapitlet behandlar funktionsbegreppet, linjära funktioner, exponentialfunktioner, grafer och hur modeller tolkas.',
    concepts: ['funktion', 'rikningskoefficient', 'exponentialfunktion', 'graf', 'definitionsmängd'],
    intro: [
      'En funktion beskriver ett samband där varje invärde ger exakt ett utvärde.',
      'Kapitlet behandlar de vanligaste funktionstyperna och hur deras grafer tolkas.',
    ],
    parts: [
      {
        heading: '1. Funktionsbegreppet',
        paragraphs: [
          'En funktion f tilldelar varje x i definitionsmängden ett värde f(x) i värdemängden.',
          'Vertikallinjetestet avgör om en graf visar en funktion: en lodrät linje får skära grafen högst en gång.',
          'Värdemängden är mängden av alla värden funktionen antar, vilket inte alltid är lätt att se direkt ur formeln.',
          'Funktioner kan anges med formel, tabell, graf eller beskrivning i ord.',
        ],
      },
      {
        heading: '2. Linjära funktioner',
        paragraphs: [
          'En linjär funktion skrivs y = kx + m, där k är lutningen och m är skärningen med y-axeln.',
          'Lutningen beräknas som förändring i y delat med förändring i x mellan två punkter.',
          'Parallella linjer har samma k. Vinkelräta linjer har k-värden vars produkt är −1.',
          'Linjära modeller passar situationer med konstant förändringstakt.',
        ],
      },
      {
        heading: '3. Exponentialfunktioner',
        paragraphs: [
          'En exponentialfunktion skrivs y = C·aˣ, där a är förändringsfaktorn.',
          'Om a > 1 ökar värdet, om 0 < a < 1 avtar det. Förändringsfaktorn 1,05 motsvarar 5 procents ökning.',
          'Exponentiell förändring ger konstant procentuell förändring per tidsenhet, till skillnad från linjär förändring.',
          'Fördubblingstiden kan beräknas ur förändringsfaktorn och är oberoende av startvärdet.',
        ],
      },
      {
        heading: '4. Tolkning av grafer',
        paragraphs: [
          'Grafen visar sambandet visuellt. Skärningspunkter visar var två storheter är lika.',
          'En graf ska läsas med axlarnas skalor och enheter i åtanke, eftersom skalval kan överdriva förändringar.',
          'Modeller gäller ofta inom ett begränsat intervall. Utanför det är förutsägelserna osäkra.',
          'Vid tolkning av en modell ska man skilja på vad grafen visar och vad den inte kan visa.',
        ],
      },
    ],
    model: {
      title: 'Modell: räta linjen',
      formula: 'y = kx + m',
      symbols: [
        { symbol: 'k', meaning: 'lutning, förändring per steg i x' },
        { symbol: 'm', meaning: 'skärning med y-axeln' },
        { symbol: 'a', meaning: 'förändringsfaktor i exponentialfunktionen' },
      ],
      note: 'Lutningen är en förändringstakt. Ett högt k betyder snabb förändring, inte högt värde.',
    },
    process: {
      title: 'Bestäm en linjes ekvation',
      steps: [
        { label: '1. Läs två punkter', text: 'Välj två punkter på linjen och läs av koordinaterna.' },
        { label: '2. Beräkna k', text: 'Dela skillnaden i y med skillnaden i x.' },
        { label: '3. Sätt in en punkt', text: 'Använd y = kx + m för att lösa ut m.' },
        { label: '4. Skriv ekvationen', text: 'Ange funktionen med k och m.' },
        { label: '5. Kontrollera', text: 'Pröva med den andra punkten.' },
      ],
      note: 'Rita linjen som kontroll. Stämmer den inte med punkterna har du räknat fel på k eller m.',
    },
    example: {
      title: 'Genomfört exempel: kostnad för en taxiresa',
      steps: [
        { label: '1. Punkterna', text: '2 km kostar 95 kr och 6 km kostar 175 kr.' },
        { label: '2. Lutningen', text: 'k = (175 − 95) / (6 − 2) = 20 kr per km.' },
        { label: '3. Fast kostnad', text: '95 = 20·2 + m ger m = 55 kr.' },
        { label: '4. Funktionen', text: 'y = 20x + 55.' },
        { label: '5. Tolkningen', text: 'Resan kostar 55 kr i startavgift och 20 kr per kilometer.' },
      ],
    },
    misconceptions: [
      { myth: 'En funktion får ge två olika värden för samma x.', correction: 'En funktion ger exakt ett värde för varje x i definitionsmängden.' },
      { myth: 'En brant graf betyder alltid ett stort värde.', correction: 'Branthet visar förändringstakten, inte nivån.' },
      { myth: 'Exponentiell ökning är samma sak som linjär ökning med större lutning.', correction: 'Exponentiell ökning ger konstant procentuell förändring, linjär ger konstant absolut förändring.' },
      { myth: 'En modell kan användas utanför det intervall den bygger på.', correction: 'Utanför det prövade intervallet blir förutsägelserna osäkra.' },
    ],
    exam: [
      'Kunna förklara vad en funktion är.',
      'Kunna beräkna lutningen mellan två punkter.',
      'Kunna bestämma ekvationen för en linje genom två punkter.',
      'Kunna tolka k och m i en situation.',
      'Kunna skilja på linjär och exponentiell förändring.',
      'Kunna kritiskt tolka en graf och dess skalor.',
    ],
    inquiry: 'Samla data från en verklig förändring och avgör om en linjär eller exponentiell modell passar bäst.',
    assessment:
      'Du visar att du kan området när du kan bestämma och tolka en funktion utifrån en situation eller en graf.',
  },

  'geometri': {
    title: 'Geometri',
    summary:
      'Kapitlet behandlar area och volym, likformighet, Pythagoras sats och trigonometri i rätvinkliga trianglar.',
    concepts: ['area', 'volym', 'likformighet', 'Pythagoras sats', 'trigonometri'],
    intro: [
      'Geometri handlar om form, storlek och läge. Den används i allt från byggnation till grafisk formgivning.',
      'Kapitlet behandlar beräkningar i plan och rum samt samband i trianglar.',
    ],
    parts: [
      {
        heading: '1. Area och omkrets',
        paragraphs: [
          'Arean av en rektangel är basen gånger höjden, och av en triangel basen gånger höjden delat med två.',
          'Cirkelns area är πr² och omkretsen 2πr.',
          'Sammansatta figurer delas upp i enklare delar innan arean beräknas.',
          'Enheter måste vara lika innan beräkningen. 1 m² är 10 000 cm².',
        ],
      },
      {
        heading: '2. Volym och yta',
        paragraphs: [
          'Volymen av ett rätblock är längd gånger bredd gånger höjd. Cylinderns volym är basarean gånger höjden.',
          'Pyramid och kon har en tredjedel av motsvarande prisma eller cylinder.',
          'Klotets volym är 4πr³/3 och dess yta 4πr².',
          'Volymenheter skalar med kubens tredje potens: dubbel kantlängd ger åtta gånger volymen.',
        ],
      },
      {
        heading: '3. Likformighet',
        paragraphs: [
          'Två figurer är likformiga om alla motsvarande vinklar är lika och alla sidor skalar med samma faktor.',
          'Vid likformighet med skalfaktorn k skalar arean med k² och volymen med k³.',
          'Likformighet används för att beräkna höjder som är svåra att mäta direkt.',
          'Topptriangelsatsen ger likformiga trianglar när en linje är parallell med en sida.',
        ],
      },
      {
        heading: '4. Pythagoras sats och trigonometri',
        paragraphs: [
          'Pythagoras sats gäller i rätvinkliga trianglar: a² + b² = c², där c är hypotenusan.',
          'Sinus, cosinus och tangens definieras som förhållanden mellan sidor i en rätvinklig triangel.',
          'Med trigonometri kan sidor och vinklar beräknas när en vinkel och en sida är kända.',
          'Kontrollera alltid att räknaren är inställd på grader när vinklar anges i grader.',
        ],
      },
    ],
    model: {
      title: 'Modell: trigonometri',
      formula: 'sin v = motstående/hypotenusa, cos v = närliggande/hypotenusa, tan v = motstående/närliggande',
      symbols: [
        { symbol: 'hypotenusa', meaning: 'sidan mitt emot den räta vinkeln' },
        { symbol: 'k', meaning: 'skalfaktor vid likformighet' },
        { symbol: 'π', meaning: 'förhållandet mellan omkrets och diameter, cirka 3,14' },
      ],
      note: 'Trigonometrins definitioner gäller i rätvinkliga trianglar. Andra trianglar kräver sinussatsen eller cosinussatsen.',
    },
    process: {
      title: 'Lös ett geometriskt problem',
      steps: [
        { label: '1. Rita figuren', text: 'Markera kända mått och det som söks.' },
        { label: '2. Identifiera samband', text: 'Är det area, volym, likformighet eller trigonometri?' },
        { label: '3. Välj formel', text: 'Använd rätt formel och kontrollera vilka enheter som gäller.' },
        { label: '4. Beräkna', text: 'Sätt in värdena och räkna med rimlig precision.' },
        { label: '5. Bedöm svaret', text: 'Är storleken rimlig, och har svaret rätt enhet?' },
      ],
      note: 'Ett svar med fel enhet är fel svar. Skriv enheten i varje steg.',
    },
    example: {
      title: 'Genomfört exempel: höjd med trigonometri',
      steps: [
        { label: '1. Situationen', text: 'En person står 20 m från ett träd och ser toppen i 32 graders vinkel.' },
        { label: '2. Sambandet', text: 'Höjden är motstående sida och avståndet närliggande, så tangens används.' },
        { label: '3. Ekvationen', text: 'tan 32° = h / 20.' },
        { label: '4. Beräkningen', text: 'h = 20 · tan 32° ≈ 12,5 m.' },
        { label: '5. Tolkningen', text: 'Trädet är cirka 12,5 m högt, mätt från personens ögonhöjd.' },
      ],
    },
    misconceptions: [
      { myth: 'Dubbel sidlängd ger dubbel volym.', correction: 'Volymen skalar med k³, så dubbel sidlängd ger åtta gånger volymen.' },
      { myth: 'Pythagoras sats gäller i alla trianglar.', correction: 'Den gäller endast i rätvinkliga trianglar.' },
      { myth: 'Man kan blanda meter och centimeter i samma beräkning.', correction: 'Enheterna måste vara lika innan beräkningen.' },
      { myth: 'Sinus och cosinus ger alltid värden större än 1.', correction: 'Sinus och cosinus ligger mellan −1 och 1, medan tangens kan anta alla värden.' },
    ],
    exam: [
      'Kunna beräkna area av sammansatta figurer.',
      'Kunna beräkna volym av rätblock och cylinder.',
      'Kunna förklara hur area och volym skalar vid likformighet.',
      'Kunna använda Pythagoras sats.',
      'Kunna beräkna en sida med sinus, cosinus eller tangens.',
      'Kunna bedöma rimligheten i ett geometriskt svar.',
    ],
    inquiry: 'Mät upp ett föremål i din omgivning och beräkna dess volym med två olika metoder som kontroll.',
    assessment:
      'Du visar att du kan området när du kan välja rätt samband och redovisa en geometrisk beräkning med enhet.',
  },

  'statistik-och-sannolikhet': {
    title: 'Statistik och sannolikhet',
    summary:
      'Kapitlet behandlar lägesmått, spridningsmått, diagram, sannolikhetsberäkning och hur statistiska påståenden granskas kritiskt.',
    concepts: ['medelvärde', 'median', 'standardavvikelse', 'sannolikhet', 'urval'],
    intro: [
      'Statistik sammanfattar data så att mönster blir synliga. Sannolikhet beskriver hur troliga olika utfall är.',
      'Kapitlet behandlar både beräkningar och kritisk granskning av statistiska påståenden.',
    ],
    parts: [
      {
        heading: '1. Lägesmått',
        paragraphs: [
          'Medelvärdet är summan av värdena delat med antalet. Det påverkas starkt av extremvärden.',
          'Medianen är det mittersta värdet när data sorterats och påverkas inte av extremvärden på samma sätt.',
          'Typvärdet är det vanligaste värdet och används för kategoridata.',
          'Vilket lägesmått som är lämpligt beror på datans karaktär och fördelning.',
        ],
      },
      {
        heading: '2. Spridning',
        paragraphs: [
          'Variationsbredden är skillnaden mellan största och minsta värde och påverkas av enstaka extremvärden.',
          'Standardavvikelsen beskriver hur mycket värdena i genomsnitt avviker från medelvärdet.',
          'Kvartiler delar data i fyra delar och används ofta i lådagram.',
          'Lika medelvärde kan dölja helt olika spridning, vilket gör spridningsmått nödvändiga.',
        ],
      },
      {
        heading: '3. Sannolikhet',
        paragraphs: [
          'Sannolikheten för ett utfall är antalet gynnsamma utfall delat med antalet möjliga utfall, när alla är lika sannolika.',
          'Sannolikheter ligger mellan 0 och 1 och summan av alla utfalls sannolikheter är 1.',
          'Komplementhändelsen används ofta: sannolikheten att något inte inträffar är 1 minus sannolikheten att det inträffar.',
          'Vid oberoende händelser multipliceras sannolikheterna. Vid beroende händelser ändras förutsättningarna.',
        ],
      },
      {
        heading: '4. Kritisk granskning',
        paragraphs: [
          'Ett urval måste vara representativt för att slutsatser ska kunna gälla en större grupp.',
          'Ett samband i data är inte samma sak som orsak. En tredje faktor kan förklara båda.',
          'Diagram kan vilseleda genom avklippta axlar eller val av skalor.',
          'Procentuella förändringar ska relateras till en tydlig bas, annars blir påståendet missvisande.',
        ],
      },
    ],
    model: {
      title: 'Modell: sannolikhet',
      formula: 'P(A) = gynnsamma utfall / möjliga utfall',
      symbols: [
        { symbol: 'P(A)', meaning: 'sannolikheten för händelsen A' },
        { symbol: 'standardavvikelse', meaning: 'genomsnittlig avvikelse från medelvärdet' },
        { symbol: 'median', meaning: 'mittersta värdet i sorterad data' },
      ],
      note: 'Formeln kräver att alla utfall är lika sannolika. Annars måste sannolikheten bestämmas på annat sätt.',
    },
    process: {
      title: 'Granska ett statistiskt påstående',
      steps: [
        { label: '1. Hitta ursprunget', text: 'Vem har tagit fram siffrorna och varför?' },
        { label: '2. Kontrollera urvalet', text: 'Vilka ingår, och är gruppen representativ?' },
        { label: '3. Läs måtten', text: 'Vilka läges- och spridningsmått används?' },
        { label: '4. Leta efter alternativa förklaringar', text: 'Kan en tredje faktor förklara sambandet?' },
        { label: '5. Bedöm slutsatsen', text: 'Bär data verkligen den slutsats som dras?' },
      ],
      note: 'Fråga alltid vad som jämförs med vad. Många påståenden faller på en otydlig bas.',
    },
    example: {
      title: 'Genomfört exempel: två klasser med samma medelvärde',
      steps: [
        { label: '1. Data', text: 'Båda klasserna har medelvärdet 15 poäng på ett prov.' },
        { label: '2. Spridningen', text: 'Klass A har standardavvikelse 1,8 och klass B 5,4.' },
        { label: '3. Tolkningen', text: 'Klass A är jämn, medan klass B har både mycket låga och mycket höga resultat.' },
        { label: '4. Slutsatsen', text: 'Medelvärdet ensamt ger en missvisande bild av klasserna.' },
        { label: '5. Åtgärden', text: 'Klass B behöver stöd till de svagaste, inte höjt medelvärde.' },
      ],
    },
    misconceptions: [
      { myth: 'Medelvärdet beskriver alltid gruppen bra.', correction: 'Extremvärden kan göra medelvärdet missvisande. Medianen kan då vara bättre.' },
      { myth: 'Sannolikhet är samma sak som relativ frekvens.', correction: 'Relativ frekvens är ett observerat mått. Sannolikhet är en teoretisk modell.' },
      { myth: 'Ett samband i ett diagram visar orsak.', correction: 'Samband kan bero på en bakomliggande faktor eller på urvalet.' },
      { myth: 'Ett litet urval ger samma säkerhet som ett stort.', correction: 'Små urval ger större osäkerhet i slutsatserna.' },
    ],
    exam: [
      'Kunna beräkna medelvärde och median.',
      'Kunna förklara vad standardavvikelse visar.',
      'Kunna tolka ett lådagram.',
      'Kunna beräkna sannolikhet för ett utfall.',
      'Kunna använda komplementhändelsen.',
      'Kunna kritiskt granska ett statistiskt påstående.',
    ],
    inquiry: 'Samla in data från din vardag, sammanställ den i ett diagram och redovisa läges- och spridningsmått.',
    assessment:
      'Du visar att du kan området när du kan beräkna sannolikhet och bedöma om statistik stöder sin slutsats.',
  },
};

export const matematikFortsattning1bChapters = Object.entries(matematikFortsattning1b).map(
  ([slug, chapter]) => ({ slug, ...chapter }),
);
