// Matematik – nivå 1c (Gy25) med färdigskrivna kapitel.
//
// Nivå 1c läses på naturvetenskaps- och teknikprogrammet. Kapitlen lägger
// större vikt vid resonemang, härledning och modellers giltighet än nivå 1a
// och 1b, men bygger på samma grundläggande begrepp.

export const matematik1c = {
  'tal-och-talmangder-1c': {
    title: 'Talmängder, räknelagar och algebraiska bevis',
    summary:
      'Kapitlet behandlar talens uppbyggnad och hur ett påstående kan bevisas med algebra. Skillnaden mellan att pröva exempel och att bevisa är central.',
    concepts: ['talmängd', 'primtal', 'delbarhet', 'bevis', 'motexempel'],
    intro: [
      'Matematik bygger på att påståenden ska gälla generellt. Att ett mönster håller för de första talen är ingen garanti, och därför behövs algebraiska argument.',
      'Kapitlet repetererar talmängderna och delbarhet och går vidare till enkla bevis och motexempel.',
    ],
    parts: [
      {
        heading: 'Talmängder och deras egenskaper',
        paragraphs: [
          'De naturliga talen utökas med negativa tal till de hela talen. Bråk mellan hela tal bildar de rationella talen, och tal som √2 eller π är irrationella eftersom de inte kan skrivas som ett exakt bråk.',
          'Varje rationellt tal har en decimalutveckling som antingen är ändlig eller periodisk. Att 1/7 = 0,142857… upprepar sig är alltså ett exakt värde, inte en avrundning.',
          'Primtalen är byggstenar för de hela talen. Varje heltal större än 1 kan faktoriseras i primfaktorer, och faktoriseringen är unik bortsett från ordningen.',
        ],
      },
      {
        heading: 'Delbarhet och faktorisering',
        paragraphs: [
          'Delbarhetsreglerna gör det möjligt att snabbt avgöra faktorer: ett tal är delbart med 3 om siffersumman är delbar med 3, och med 9 om siffersumman är delbar med 9.',
          'Primfaktorisering används för att hitta minsta gemensamma nämnare och största gemensamma delare. Metoden är säkrare än att gissa gemensamma faktorer.',
          'Vid förkortning av bråk divideras täljare och nämnare med samma faktor. Resultatet blir ett ekvivalent bråk, eftersom värdet inte ändras.',
        ],
      },
      {
        heading: 'Bevis och motexempel',
        paragraphs: [
          'Ett motexempel räcker för att visa att ett påstående är falskt. Att pröva många exempel som stämmer bevisar däremot ingenting, eftersom nästa fall kan bryta mönstret.',
          'För att bevisa något om alla heltal används en generell representation. Ett jämnt tal skrivs 2n och ett udda 2n + 1, där n är ett heltal.',
          'Ett bevis ska gå från antagande till slutsats med motiverade steg. Varje steg ska följa av räknelagar eller definitioner, inte av att det verkar rimligt.',
        ],
      },
    ],
    model: {
      title: 'Modell: representation av tal',
      formula: 'jämnt tal = 2n        udda tal = 2n + 1        delbart med 3: a = 3k',
      symbols: [
        { symbol: 'n', meaning: 'ett godtyckligt heltal' },
        { symbol: 'k', meaning: 'ett godtyckligt heltal i en delbarhetsbeskrivning' },
        { symbol: 'a', meaning: 'det tal som undersöks' },
        { symbol: '⇒', meaning: 'medför, används mellan bevisets steg' },
      ],
      note: 'Nyckeln i ett bevis är att representationen gäller alla tal av den typen. Då blir slutsatsen generell och inte bara ett exempel.',
    },
    process: {
      title: 'Genomför ett enkelt bevis',
      steps: [
        { label: '1. Skriv påståendet', text: 'Formulera exakt vad som ska visas och vilka tal det gäller.' },
        { label: '2. Inför representation', text: 'Beskriv talen generellt, till exempel 2n och 2m för två jämna tal.' },
        { label: '3. Genomför räkningen', text: 'Använd räknelagar och visa varje steg i uträkningen.' },
        { label: '4. Formulera slutsatsen', text: 'Visa att resultatet har den form som påståendet kräver.' },
        { label: '5. Kontrollera logiken', text: 'Läs igenom och se att varje steg följer av det föregående utan att något antagande saknas.' },
      ],
      note: 'Ett motexempel avslutar en diskussion om ett påstående. Ett bevis krävs för att påståendet ska gälla generellt.',
    },
    example: {
      title: 'Genomräknat exempel: summan av två udda tal',
      steps: [
        { label: '1. Påståendet', text: 'Summan av två udda tal är ett jämnt tal.' },
        { label: '2. Representation', text: 'Låt talen vara 2n + 1 och 2m + 1, där n och m är heltal.' },
        { label: '3. Räkna', text: '(2n + 1) + (2m + 1) = 2n + 2m + 2 = 2(n + m + 1).' },
        { label: '4. Slutsats', text: 'Resultatet är två gånger ett heltal och alltså jämnt. Påståendet är bevisat för alla udda tal.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett påstående är bevisat när det stämmer för många exempel.', correction: 'Exempel visar bara att påståendet kan vara sant. Ett algebraiskt argument krävs för att det ska gälla alla tal.' },
      { myth: 'Alla tal som inte är rationella är irrationella decimaltal.', correction: 'Irrationella tal kan inte skrivas som ett bråk mellan heltal. Deras decimalutveckling är oändlig utan period.' },
      { myth: 'Primfaktoriseringen kan bli olika beroende på metod.', correction: 'Faktoriseringen i primtal är unik bortsett från ordningen. Metoden påverkar bara vägen dit.' },
      { myth: 'Ett bråk ändrar värde när det förkortas.', correction: 'Att dividera täljare och nämnare med samma faktor ger ett ekvivalent bråk med samma värde.' },
    ],
    exam: [
      'Kunna redogöra för talmängderna och deras egenskaper.',
      'Kunna primfaktorisera och förkorta bråk.',
      'Kunna skilja mellan ett motexempel och ett bevis.',
      'Kunna representera jämna och udda tal algebraiskt.',
      'Kunna genomföra ett enkelt bevis steg för steg.',
      'Kunna bedöma om ett påstående gäller generellt.',
    ],
    inquiry: 'Undersök om produkten av två udda tal alltid är udda och bevisa eller motbevisa påståendet.',
    assessment:
      'Du visar att du kan området när du kan föra ett generellt resonemang och skilja mellan exempel, motexempel och bevis.',
  },

  'potenser-och-rotter-1c': {
    title: 'Potenser, rötter och exponentialuttryck',
    summary:
      'Potenslagarna gör det möjligt att skriva om uttryck effektivt. Kapitlet behandlar potenser med hela och rationella exponenter, rötter och förenkling av exponentialuttryck.',
    concepts: ['potens', 'potenslag', 'rot', 'rationell exponent', 'förenkling'],
    intro: [
      'Potenser används för att beskriva upprepad multiplikation och förekommer i allt från area till ränta och datastorlekar.',
      'Kapitlet bygger upp potenslagarna och visar hur rötter kan skrivas som potenser med rationell exponent.',
    ],
    parts: [
      {
        heading: 'Potenslagar',
        paragraphs: [
          'Vid multiplikation av potenser med samma bas adderas exponenterna: aᵐ · aⁿ = aᵐ⁺ⁿ. Vid division subtraheras exponenterna.',
          'En potens upphöjd till en potens multiplicerar exponenterna: (aᵐ)ⁿ = aᵐⁿ. Den lagen är grunden för att förenkla sammansatta uttryck.',
          'En negativ exponent betyder inverterat värde: a⁻ⁿ = 1/aⁿ. En exponent noll ger värdet 1 för alla a ≠ 0.',
        ],
      },
      {
        heading: 'Rötter och rationella exponenter',
        paragraphs: [
          'Kvadratroten ur a är det positiva tal vars kvadrat är a. Roten skrivs √a och kan också skrivas a^(1/2).',
          'Allmänt gäller att n:te roten ur a skrivs a^(1/n). Då blir potenslagarna användbara även för rotuttryck.',
          'Ekvationen x² = a har två lösningar, x = ±√a, när a är positiv. Roten i sig är definitionsmässigt den positiva lösningen.',
        ],
      },
      {
        heading: 'Förenkling av exponentialuttryck',
        paragraphs: [
          'Förenkling sker genom att faktorisera och använda potenslagarna så att baser och exponenter kan kombineras.',
          'Vid addition av potenser kan gemensam faktor brytas ut: 2ⁿ + 2ⁿ⁺¹ = 2ⁿ(1 + 2) = 3 · 2ⁿ. Det är en vanlig förenkling i bevis och modeller.',
          'Stora och små tal skrivs ofta i grundpotensform, a · 10ⁿ med 1 ≤ a < 10. Formen gör det lätt att jämföra storleksordningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: potenslagarna',
      formula: 'aᵐ · aⁿ = aᵐ⁺ⁿ        aᵐ / aⁿ = aᵐ⁻ⁿ        (aᵐ)ⁿ = aᵐⁿ',
      symbols: [
        { symbol: 'a', meaning: 'basen, som inte får vara noll vid division' },
        { symbol: 'm, n', meaning: 'exponenter, hela eller rationella tal' },
        { symbol: 'a⁻ⁿ', meaning: 'inverterat värde, 1 delat med aⁿ' },
        { symbol: 'a^(1/n)', meaning: 'n:te roten ur a' },
      ],
      note: 'Potenslagarna gäller för samma bas. Uttryck som 2³ · 3³ kan förenklas till 6³ eftersom exponenten är gemensam, men 2³ · 3² kan inte slås samman.',
    },
    process: {
      title: 'Förenkla ett potensuttryck',
      steps: [
        { label: '1. Skriv om rötter', text: 'Gör om rotuttryck till potenser med rationell exponent.' },
        { label: '2. Samla samma bas', text: 'Gruppera faktorer med samma bas och använd potenslagarna.' },
        { label: '3. Hantera negativa exponenter', text: 'Skriv om negativa exponenter som inverterade värden vid behov.' },
        { label: '4. Förenkla exponenterna', text: 'Addera eller subtrahera exponenter och kontrollera tecken.' },
        { label: '5. Kontrollera med ett tal', text: 'Sätt in ett enkelt värde i uttrycket före och efter förenklingen.' },
      ],
      note: 'Ett uttryck är förenklat när det har så få faktorer och så enkla exponenter som möjligt utan att värdet ändras.',
    },
    example: {
      title: 'Genomräknat exempel: förenkla ett uttryck',
      steps: [
        { label: '1. Utgå från uttrycket', text: 'Förenkla (2⁵ · 2⁻²) / 2².' },
        { label: '2. Addera exponenterna i täljaren', text: '2⁵ · 2⁻² = 2³.' },
        { label: '3. Dividera', text: '2³ / 2² = 2¹ = 2.' },
        { label: '4. Kontrollera', text: 'Täljaren är 32 · 0,25 = 8 och nämnaren 4. 8/4 = 2, vilket stämmer.' },
      ],
    },
    misconceptions: [
      { myth: '(a + b)² kan förenklas med potenslagen till a² + b².', correction: 'Potenslagarna gäller produkter, inte summor. (a + b)² = a² + 2ab + b².' },
      { myth: 'En negativ exponent gör uttrycket negativt.', correction: 'Negativ exponent betyder inverterat värde. 2⁻³ är 1/8, alltså positivt.' },
      { myth: '√(a + b) är lika med √a + √b.', correction: 'Roten av en summa kan inte delas upp på det sättet. Pröva a = 9 och b = 16.' },
      { myth: 'x² = 16 har bara lösningen x = 4.', correction: 'Ekvationen har två lösningar, 4 och −4. Roten √16 är däremot 4.' },
    ],
    exam: [
      'Kunna använda potenslagarna vid förenkling.',
      'Kunna skriva om rötter som potenser.',
      'Kunna hantera negativa och rationella exponenter.',
      'Kunna skriva tal i grundpotensform.',
      'Kunna förenkla uttryck med gemensam bas.',
      'Kunna kontrollera en förenkling med insatta värden.',
    ],
    inquiry: 'Jämför storleksordningen hos 2¹⁰, 10³ och 3⁶ utan att räkna ut alla siffror.',
    assessment:
      'Du visar att du kan området när du kan förenkla potensuttryck korrekt och motivera varje potenslag som används.',
  },

  'uttryck-och-ekvationer-1c': {
    title: 'Algebraiska uttryck, ekvationssystem och olikheter',
    summary:
      'Kapitlet fördjupar algebraisk räkning: utveckling, faktorisering, ekvationssystem och olikheter. Tonvikten ligger på strukturella resonemang.',
    concepts: ['faktorisering', 'ekvationssystem', 'substitution', 'olikhet', 'ekvivalens'],
    intro: [
      'Algebra handlar om att beskriva strukturer och att omforma dem utan att ändra värdet. Det gör det möjligt att lösa problem som inte kan lösas genom att pröva sig fram.',
      'Kapitlet bygger vidare från enkla ekvationer till system av ekvationer och olikheter, där lösningsmängden kan vara ett intervall.',
    ],
    parts: [
      {
        heading: 'Utveckling och faktorisering',
        paragraphs: [
          'Vid utveckling multipliceras varje term i den ena parentesen med varje term i den andra. Ordningen spelar ingen roll, men systematik förebygger fel.',
          'Faktorisering är motsatt operation och görs genom att bryta ut gemensam faktor, använda konjugatregeln eller kvadreringsreglerna.',
          'Ett uttryck kan ofta förenklas mer genom faktorisering än genom utveckling. Valet beror på om målet är att lösa en ekvation eller att beräkna ett värde.',
        ],
      },
      {
        heading: 'Ekvationssystem',
        paragraphs: [
          'Ett ekvationssystem består av två eller flera ekvationer som ska vara uppfyllda samtidigt. Lösningen är den punkt som ligger på alla ingående linjer.',
          'Substitutionsmetoden innebär att en variabel uttrycks ur en ekvation och sätts in i den andra. Additionsmetoden innebär att ekvationerna adderas eller subtraheras så att en variabel försvinner.',
          'Geometriskt svarar lösningen mot skärningspunkten mellan linjerna. Saknas skärningspunkt saknar systemet lösning, och om linjerna sammanfaller finns oändligt många lösningar.',
        ],
      },
      {
        heading: 'Olikheter',
        paragraphs: [
          'En olikhet löses på liknande sätt som en ekvation, men vid multiplikation eller division med ett negativt tal vänds olikhetstecknet.',
          'Lösningen till en olikhet är ett intervall eller en mängd av värden, inte ett enskilt tal. Intervallet kan anges med olikhetstecken eller på tallinjen.',
          'Vid kontroll av en olikhet prövas ett värde inuti intervallet och ett utanför. Det avslöjar om tecknet vändes fel.',
        ],
      },
    ],
    model: {
      title: 'Modell: konjugat- och kvadreringsregeln',
      formula: '(a + b)(a − b) = a² − b²        (a ± b)² = a² ± 2ab + b²',
      symbols: [
        { symbol: 'a, b', meaning: 'tal eller uttryck' },
        { symbol: 'a² − b²', meaning: 'differensen mellan två kvadrater' },
        { symbol: '2ab', meaning: 'den dubbla produkten i kvadreringen' },
        { symbol: '±', meaning: 'tecknet gäller för både plus och minus' },
      ],
      note: 'Reglerna kan härledas genom att multiplicera parenteserna. Att kunna härleda dem är viktigare än att memorera dem.',
    },
    process: {
      title: 'Lös ett ekvationssystem',
      steps: [
        { label: '1. Välj metod', text: 'Substitution passar när en variabel är lätt att lösa ut, addition när koefficienterna passar varandra.' },
        { label: '2. Utför operationen', text: 'Lös ut eller eliminera en variabel med tillåtna operationer.' },
        { label: '3. Lös den återstående ekvationen', text: 'Nu återstår en ekvation med en variabel som löses på vanligt sätt.' },
        { label: '4. Beräkna den andra variabeln', text: 'Sätt tillbaka värdet i en av ursprungsekvationerna.' },
        { label: '5. Pröva i båda ekvationerna', text: 'Lösningen måste stämma i båda, annars har ett fel uppstått.' },
      ],
      note: 'En lösning till ett ekvationssystem är ett talpar. Att bara kontrollera den ena ekvationen räcker inte.',
    },
    example: {
      title: 'Genomräknat exempel: substitutionsmetoden',
      steps: [
        { label: '1. Systemet', text: 'y = 2x + 1 och 3x + y = 11.' },
        { label: '2. Substituera', text: '3x + (2x + 1) = 11 ger 5x + 1 = 11.' },
        { label: '3. Lös ut x', text: '5x = 10, alltså x = 2.' },
        { label: '4. Beräkna y och pröva', text: 'y = 2 · 2 + 1 = 5. Båda ekvationerna stämmer: 3 · 2 + 5 = 11.' },
      ],
    },
    misconceptions: [
      { myth: 'Olikhetstecknet behålls alltid vid division med negativt tal.', correction: 'Vid multiplikation eller division med ett negativt tal vänds tecknet. Annars blir lösningsmängden fel.' },
      { myth: 'Ett ekvationssystem har alltid exakt en lösning.', correction: 'Systemet kan sakna lösning eller ha oändligt många, beroende på om linjerna skär, är parallella eller sammanfaller.' },
      { myth: 'Parenteser kan tas bort utan att tecknen ändras.', correction: 'Ett minustecken framför parentesen ändrar tecken på alla termer inuti.' },
      { myth: 'Faktorisering och utveckling ger olika värden.', correction: 'De är ekvivalenta omformningar. Vilken form som är lämpligast beror på syftet.' },
    ],
    exam: [
      'Kunna utveckla och faktorisera algebraiska uttryck.',
      'Kunna lösa ekvationssystem med substitution och addition.',
      'Kunna tolka ett ekvationssystem grafiskt.',
      'Kunna lösa linjära olikheter.',
      'Kunna hantera vändning av olikhetstecken.',
      'Kunna pröva en lösning i alla ingående ekvationer.',
    ],
    inquiry: 'Undersök hur antalet lösningar till ett ekvationssystem beror på linjernas lutning.',
    assessment:
      'Du visar att du kan området när du kan välja metod, genomföra lösningen utan att tappa ekvivalens och pröva resultatet.',
  },

  'funktioner-och-grafer-1c': {
    title: 'Funktioner, linjära modeller och lutning',
    summary:
      'Funktionsbegreppet är centralt i hela gymnasie-matematiken. Kapitlet behandlar definitionsmängd, linjära funktioner, lutning och tolkning av grafer.',
    concepts: ['funktion', 'definitionsmängd', 'värdemängd', 'lutning', 'nollställe'],
    intro: [
      'En funktion beskriver hur en storhet beror av en annan. Med funktioner kan förlopp jämföras, förutsägas och analyseras.',
      'Kapitlet går från grundbegreppen till linjära modeller och grafisk tolkning, med tonvikt på att motivera slutsatser.',
    ],
    parts: [
      {
        heading: 'Funktionens begrepp',
        paragraphs: [
          'En funktion tilldelar varje tillåtet x-värde exakt ett y-värde. Skrivsättet f(3) = 7 betyder att funktionen ger 7 för x = 3.',
          'Definitionsmängden är de värden som får sättas in. För f(x) = 1/(x − 2) får x inte vara 2, eftersom nämnaren då blir noll.',
          'Värdemängden är de värden som funktionen kan anta. För en linjär funktion med lutning skild från noll är värdemängden alla reella tal om definitionsmängden är det.',
        ],
      },
      {
        heading: 'Linjära funktioner',
        paragraphs: [
          'En linjär funktion skrivs y = kx + m. Lutningen k anger förändringen i y per enhet i x och m är värdet då x = 0.',
          'Lutningen beräknas ur två punkter som (y₂ − y₁)/(x₂ − x₁). Är x-värdena lika är linjen vertikal och lutningen är inte definierad.',
          'Två linjer är parallella om de har samma lutning. De skär varandra i exakt en punkt om lutningarna skiljer sig.',
        ],
      },
      {
        heading: 'Grafisk tolkning',
        paragraphs: [
          'Nollstället är det x-värde där grafen skär x-axeln, det vill säga där f(x) = 0. Nollstället löses ur ekvationen kx + m = 0.',
          'Skärningspunkten mellan två grafer motsvarar lösningen till f(x) = g(x). Grafisk lösning ger ofta ett närmevärde som sedan kan kontrolleras algebraiskt.',
          'En modells giltighetsområde begränsas av sammanhanget. En linjär modell för en tank som töms gäller bara till dess att tanken är tom.',
        ],
      },
    ],
    model: {
      title: 'Modell: linjär funktion',
      formula: 'f(x) = kx + m        k = Δy/Δx        nollställe: x = −m/k',
      symbols: [
        { symbol: 'k', meaning: 'lutning, förändring per enhet' },
        { symbol: 'm', meaning: 'skärning med y-axeln' },
        { symbol: 'Δy/Δx', meaning: 'ändring i y delat med ändring i x' },
        { symbol: 'f(x)', meaning: 'funktionsvärdet för ett givet x' },
      ],
      note: 'En linje genom origo har m = 0 och beskriver ett proportionellt samband. Då är kvoten f(x)/x konstant.',
    },
    process: {
      title: 'Bestäm och tolka en linjär modell',
      steps: [
        { label: '1. Identifiera variablerna', text: 'Bestäm vilken storhet som är oberoende och vilken som beror av den.' },
        { label: '2. Beräkna lutningen', text: 'Använd två punkter och beräkna ändringen i y delat med ändringen i x.' },
        { label: '3. Bestäm startvärdet', text: 'Sätt in en punkt i f(x) = kx + m och lös ut m.' },
        { label: '4. Ange definitionsmängd', text: 'Bestäm vilka x-värden som är möjliga i sammanhanget.' },
        { label: '5. Tolka och pröva', text: 'Förklara lutning och startvärde med ord och pröva modellen mot en känd punkt.' },
      ],
      note: 'Lutningens enhet är y-enheten delad med x-enheten. Enheten är en del av tolkningen, inte ett tillägg.',
    },
    example: {
      title: 'Genomräknat exempel: två punkter',
      steps: [
        { label: '1. Punkterna', text: 'Linjen går genom (2, 7) och (5, 16).' },
        { label: '2. Lutningen', text: 'k = (16 − 7)/(5 − 2) = 9/3 = 3.' },
        { label: '3. Startvärdet', text: '7 = 3 · 2 + m ger m = 1.' },
        { label: '4. Kontroll', text: 'f(x) = 3x + 1 ger f(5) = 16 och f(2) = 7, vilket stämmer med båda punkterna.' },
      ],
    },
    misconceptions: [
      { myth: 'En funktion får ge två värden för samma x.', correction: 'Då är det inte en funktion. Varje tillåtet x-värde ska ge exakt ett y-värde.' },
      { myth: 'Lutningen är detsamma som funktionens värde.', correction: 'Lutningen beskriver förändringen, värdet beskriver nivån i en punkt.' },
      { myth: 'En vertikal linje är en funktion.', correction: 'En vertikal linje ger flera y-värden för samma x och är därför inte en funktion av x.' },
      { myth: 'En modell gäller för alla x om den passar två punkter.', correction: 'Två punkter bestämmer en linje men säger inget om giltigheten utanför det undersökta intervallet.' },
    ],
    exam: [
      'Kunna förklara funktionsbegreppet och ange definitionsmängd.',
      'Kunna bestämma en linjes ekvation ur två punkter.',
      'Kunna beräkna och tolka lutning.',
      'Kunna bestämma nollställe algebraiskt.',
      'Kunna tolka skärningspunkt grafiskt och algebraiskt.',
      'Kunna ange en modells giltighetsområde.',
    ],
    inquiry: 'Mät hur vattennivån i en behållare sjunker och undersök om en linjär modell är rimlig.',
    assessment:
      'Du visar att du kan området när du kan växla mellan formel, graf och tabell och motivera tolkningen av lutning och nollställe.',
  },

  'geometri-och-bevis-1c': {
    title: 'Geometri, likformighet och trigonometri',
    summary:
      'Kapitlet behandlar area och volym, likformighet, skala och trigonometri i rätvinkliga trianglar, med tonvikt på härledning och noggrannhet.',
    concepts: ['likformighet', 'skala', 'trigonometri', 'area', 'volym'],
    intro: [
      'Geometri kräver både beräkning och resonemang. Ett resultat ska kunna motiveras utifrån definitioner och samband, inte bara räknas fram.',
      'Kapitlet repeterar area och volym, fördjupar likformighet och avslutar med trigonometri och enkla härledningar.',
    ],
    parts: [
      {
        heading: 'Area, volym och enheter',
        paragraphs: [
          'Area mäts i kvadratenheter och volym i kubikenheter. Vid omvandling ska skalfaktorn kvadreras respektive kubiseras.',
          'Volymen av en cylinder är basarean gånger höjden. Kon och pyramid har en tredjedel av motsvarande cylinder eller prisma.',
          'Vid sammansatta kroppar delas figuren in i enklare delar. Det är viktigt att inte räkna överlappande volymer två gånger.',
        ],
      },
      {
        heading: 'Likformighet och skala',
        paragraphs: [
          'Två figurer är likformiga om alla vinklar är lika och motsvarande sidor är proportionella. Skalan är kvoten mellan motsvarande längder.',
          'Vid likformighet ändras area med skalans kvadrat och volym med skalans kub. Det förklarar varför en dubbelt så stor modell har fyra gånger så stor yta.',
          'Skalan på en ritning anger förhållandet mellan ritning och verklighet. Vid area- och volymberäkningar måste skalfaktorn först kvadreras eller kubiseras.',
        ],
      },
      {
        heading: 'Trigonometri i rätvinkliga trianglar',
        paragraphs: [
          'Sinus, cosinus och tangens definieras som kvoter mellan sidorna i en rätvinklig triangel. Definitionerna bygger på att kvoterna är desamma för alla likformiga trianglar med samma vinkel.',
          'Tangens används när båda kateterna är kända, sinus eller cosinus när hypotenusan ingår. Fel val av kvot ger ett svar som inte är rimligt.',
          'Kontrollera alltid att en beräknad katet är kortare än hypotenusan. Är den längre har fel kvot eller fel vinkel använts.',
        ],
      },
    ],
    model: {
      title: 'Modell: trigonometriska kvoter',
      formula: 'sin v = a/c        cos v = b/c        tan v = a/b',
      symbols: [
        { symbol: 'v', meaning: 'en spetsig vinkel i triangeln' },
        { symbol: 'a', meaning: 'motstående katet till v' },
        { symbol: 'b', meaning: 'närliggande katet till v' },
        { symbol: 'c', meaning: 'hypotenusan, den längsta sidan' },
      ],
      note: 'Definitionerna gäller bara i rätvinkliga trianglar. För godtyckliga trianglar krävs sinus- och cosinussatsen.',
    },
    process: {
      title: 'Lös ett geometriskt problem med motivering',
      steps: [
        { label: '1. Rita och märk', text: 'Rita figuren och markera kända mått, räta vinklar och den sökta storheten.' },
        { label: '2. Motivera sambandet', text: 'Ange vilken definition eller sats som används och varför den är tillämplig.' },
        { label: '3. Gör om enheter', text: 'Se till att alla mått har samma enhet före beräkningen.' },
        { label: '4. Beräkna', text: 'Sätt in värden och räkna utan att avrunda i mellanleden.' },
        { label: '5. Kontrollera', text: 'Jämför med överslag och kontrollera att enheten och storleken är rimlig.' },
      ],
      note: 'En härledning ska visa varför sambandet gäller, inte bara att det ger rätt svar i ett exempel.',
    },
    example: {
      title: 'Genomräknat exempel: likformighet och volym',
      steps: [
        { label: '1. Utgå från skalan', text: 'Två likformiga modeller har skalan 1:3.' },
        { label: '2. Area', text: 'Areaskalan är 3² = 9, så den stora modellens yta är nio gånger större.' },
        { label: '3. Volym', text: 'Volymskalan är 3³ = 27, så volymen är 27 gånger större.' },
        { label: '4. Kontroll', text: 'En liten modell på 2 liter motsvarar alltså 54 liter i den stora modellen.' },
      ],
    },
    misconceptions: [
      { myth: 'Area ändras i samma proportion som längden.', correction: 'Arean ändras med skalans kvadrat och volymen med skalans kub.' },
      { myth: 'Tangens kan användas när hypotenusan är känd men ingen katet.', correction: 'Tangens kräver båda kateterna. Är hypotenusan känd behövs sinus eller cosinus.' },
      { myth: 'En beräknad sida kan vara längre än hypotenusan.', correction: 'Hypotenusan är alltid den längsta sidan i en rätvinklig triangel. Annars har fel kvot använts.' },
      { myth: 'En kon har samma volym som en cylinder med samma bas och höjd.', correction: 'Konens volym är en tredjedel av cylinderns.' },
    ],
    exam: [
      'Kunna beräkna area och volym för vanliga kroppar.',
      'Kunna använda likformighet och skala.',
      'Kunna beräkna areaskala och volymskala.',
      'Kunna beräkna sidor och vinklar med trigonometri.',
      'Kunna motivera val av samband.',
      'Kunna kontrollera ett geometriskt resultat.',
    ],
    inquiry: 'Mät en verklig cylinder och beräkna volymen, jämför sedan med volymen som anges på förpackningen.',
    assessment:
      'Du visar att du kan området när du kan välja och motivera samband, hantera skala och enheter och kontrollera resultatet.',
  },

  'procent-och-tillvaxt-1c': {
    title: 'Procent, tillväxt och förändringsfaktorer',
    summary:
      'Kapitlet behandlar procentuell förändring, upprepade förändringar och exponentialt tillväxttänkande, samt tolkning av index och procentenheter.',
    concepts: ['förändringsfaktor', 'procentenhet', 'index', 'exponentiell tillväxt', 'ränta'],
    intro: [
      'Procentuell förändring är grunden för ränta, inflation, befolkning och tillväxt. Skillnaden mellan att addera procent och multiplicera faktorer är avgörande.',
      'Kapitlet tränar faktorräkning, tolkning av index och hur upprepad procentuell förändring kan beskrivas med en potens.',
      'Förändringsfaktorn f sammanfattar hela förändringen: f > 1 ger ökning, 0 < f < 1 ger minskning och f = 1 ger ingen förändring. Den procentuella förändringen är (f − 1) · 100 %, och ett positivt resultat betyder ökning medan ett negativt resultat betyder minskning.',
    ],
    parts: [
      {
        heading: 'Förändringsfaktor och upprepning',
        paragraphs: [
          'En ökning med p procent ger faktorn 1 + p/100, en minskning ger 1 − p/100. Faktorn är det tal som det gamla värdet multipliceras med.',
          'Upprepade förändringar multipliceras: efter n steg är värdet startvärdet gånger faktorn upphöjd till n. Det ger en potens, inte en linjär ökning.',
          'Vid jämförelse bakåt divideras med faktorn. Är värdet efter en höjning känt kan ursprungsvärdet beräknas exakt.',
        ],
      },
      {
        heading: 'Tre fall och två räkneriktningar',
        paragraphs: [
          'Fall 1: ökning. Ett pris går från 250 kronor till 300 kronor. Faktorn är 300 / 250 = 1,2, alltså 20 % ökning eftersom (1,2 − 1) · 100 % = 20 %.',
          'Fall 2: minskning. En jacka kostar 800 kronor och sänks till 600 kronor. Faktorn är 600 / 800 = 0,75, alltså 25 % minskning eftersom (1 − 0,75) · 100 % = 25 %. Faktorn ligger mellan 0 och 1.',
          'Fall 3: ingen förändring. Om värdet är oförändrat blir faktorn exakt 1 och den procentuella förändringen 0 %. Faktorn 1 är neutral vid multiplikation.',
          'Framåt räknas nytt värde = gammalt värde · f. Bakåt räknas gammalt värde = nytt värde / f. Är priset 600 kronor efter en sänkning med 25 % är utgångspriset 600 / 0,75 = 800 kronor. Kontroll: 800 · 0,75 = 600.',
          'Baklängesräkning kräver att utgångsvärdet inte är 0 och att faktorn inte är 0. För icke-negativa värden kan faktorn aldrig bli negativ, och faktorn 0 betyder att det nya värdet är 0 – då går ursprungsvärdet inte att återskapa.',
        ],
      },
      {
        heading: 'Procent, procentenheter och index',
        paragraphs: [
          'Procentenheter anger skillnaden mellan två andelar, medan procent anger den relativa förändringen. En ökning från 10 till 15 procent är 5 procentenheter men 50 procents relativ ökning.',
          'Index jämför värden över tid med ett basår. Basåret har index 100 och övriga år anges i förhållande till det.',
          'Vid tolkning av index måste basåret anges. Ett index på 120 betyder 20 procents ökning sedan basåret, inte sedan föregående år.',
        ],
      },
      {
        heading: 'Procentenheter skiljer sig från procent',
        paragraphs: [
          'Procentenheter är skillnaden mellan två andelar som redan anges i procent. Procent är den relativa förändringen i förhållande till utgångsvärdet. Går en andel från 20 % till 25 % är skillnaden 5 procentenheter, men den relativa ökningen är 5 / 20 = 0,25, alltså 25 %.',
          'När andelen är liten blir den relativa förändringen stor av få procentenheter. En ökning från 2 % till 4 % är 2 procentenheter men 100 % relativt. Därför måste svaret alltid ange vilket mått som används.',
          'Samma skillnad syns i index. Ett index på 130 jämfört med basåret 100 är en ökning med 30 indexenheter och 30 % – men bara om basåret är 100. Är basåret ett annat måste förändringen räknas i förhållande till det värdet.',
        ],
      },
      {
        heading: 'Exponentiell tillväxt',
        paragraphs: [
          'Vid konstant procentuell tillväxt växer värdet exponentiellt: N = N₀ · a^t, där a är förändringsfaktorn per tidssteg.',
          'Exponentiell tillväxt kan beskrivas med fördubblingstid. Vid 7 procents årlig tillväxt fördubblas värdet på ungefär tio år.',
          'Exponentiella modeller gäller bara så länge tillväxttakten är konstant. I verkligheten avtar tillväxten ofta när resurser blir begränsande.',
        ],
      },
    ],
    model: {
      title: 'Modell: upprepad procentuell förändring',
      formula: 'f = nytt värde / gammalt värde        förändring i procent = (f − 1) · 100 %        nytt värde = startvärde · f^n        N = N₀ · a^t',
      symbols: [
        { symbol: 'f', meaning: 'förändringsfaktor per steg; större än 1 vid ökning, mellan 0 och 1 vid minskning och exakt 1 vid oförändrat värde' },
        { symbol: 'n', meaning: 'antal steg eller perioder' },
        { symbol: 'N₀', meaning: 'startvärdet vid t = 0' },
        { symbol: 'a', meaning: 'tillväxtfaktor per tidsenhet, alltså samma tal som f när steget är en tidsenhet' },
        { symbol: 't', meaning: 'antal tidsenheter sedan starten' },
      ],
      note: 'Vid minskning är faktorn mellan 0 och 1. Även då kan modellen skrivas som en potens, vilket gör beräkningen överskådlig. Startvärdet får inte vara 0 när faktorn beräknas med division.',
    },
    process: {
      title: 'Räkna med upprepad förändring',
      steps: [
        { label: '1. Bestäm startvärdet', text: 'Ta reda på vilket värde förändringen utgår från.' },
        { label: '2. Skriv faktorn', text: 'Omvandla procenten till en faktor och kontrollera om det är ökning eller minskning.' },
        { label: '3. Bestäm antalet steg', text: 'Räkna hur många perioder förändringen upprepas.' },
        { label: '4. Beräkna potensen', text: 'Multiplicera startvärdet med faktorn upphöjd till antalet steg.' },
        { label: '5. Tolkning', text: 'Ange enhet, tid och om svaret är en andel, ett belopp eller ett index.' },
      ],
      note: 'Vid långa tidsperioder blir potensen stor. Jämför alltid med en överslagsräkning för att upptäcka felaktig exponent.',
    },
    example: {
      title: 'Genomräknat exempel: sparande med ränta',
      steps: [
        { label: '1. Utgå från uppgiften', text: '2 000 kronor sätts in till 4 procents årlig ränta. Hur mycket finns efter 3 år?' },
        { label: '2. Faktorn', text: 'Räntan ger faktorn 1,04 per år.' },
        { label: '3. Beräkna', text: '2 000 · 1,04³ = 2 000 · 1,124864 ≈ 2 249,73 kronor.' },
        { label: '4. Kontroll', text: 'Tre år med cirka 80 kronor per år ger ungefär 240 kronor i ränta – rimligt.' },
      ],
    },
    examples: [
      {
        title: 'Exempel 1: faktor från två priser',
        prompt: 'Ett pris höjs från 250 kronor till 300 kronor. Hur stor är den procentuella ökningen?',
        steps: [
          { label: '1. Bestäm utgångsvärdet', text: 'Utgångsvärdet är 250 kronor, eftersom det är därifrån ökningen räknas.' },
          { label: '2. Dividera', text: 'f = 300 / 250 = 1,2. Utgångsvärdet är inte 0.' },
          { label: '3. Omvandla till procent', text: '(1,2 − 1) · 100 % = 20 %.' },
          { label: '4. Kontrollera', text: '20 % av 250 kronor är 50 kronor, och 250 + 50 = 300. Faktorn 1,2 är större än 1, så det är en ökning.' },
        ],
        answer: '300 / 250 = 1,2, alltså 20 % ökning.',
        interpretation: 'Svaret är en relativ förändring. Ökningen är 50 kronor, men 50 / 300 ≈ 16,7 %, så det är viktigt att dividera med det gamla värdet.',
      },
      {
        title: 'Exempel 2: baklängesräkning efter en sänkning',
        prompt: 'Efter en sänkning med 25 % kostar en jacka 600 kronor. Vad kostade den före sänkningen?',
        steps: [
          { label: '1. Skriv faktorn', text: 'En sänkning med 25 % ger f = 1 − 0,25 = 0,75.' },
          { label: '2. Ställ upp sambandet', text: '600 = gammalt värde · 0,75.' },
          { label: '3. Dividera', text: 'gammalt värde = 600 / 0,75 = 800 kronor. Faktorn är inte 0, så divisionen är tillåten.' },
          { label: '4. Kontrollera', text: '800 · 0,75 = 600, vilket stämmer med det givna priset. Rabatten var 200 kronor, och 200 / 800 = 25 %.' },
        ],
        answer: '600 / 0,75 = 800 kronor.',
        interpretation: 'Ett vanligt fel är att lägga till 25 % på 600 kronor. Det ger 750 kronor, men 750 · 0,75 = 562,50, alltså fel pris. Division med faktorn krävs.',
      },
      {
        title: 'Exempel 3: upprepad procentuell förändring',
        prompt: 'En lön är 28 000 kronor och höjs med 3,5 % varje år i sex år. Vad är lönen efter sex år?',
        steps: [
          { label: '1. Skriv faktorn', text: 'En höjning med 3,5 % ger f = 1 + 0,035 = 1,035.' },
          { label: '2. Bestäm antalet steg', text: 'Höjningen sker en gång per år i sex år, så n = 6.' },
          { label: '3. Beräkna potensen', text: '1,035^6 ≈ 1,2293. Den sammanlagda ökningen är alltså cirka 22,93 %, inte 6 · 3,5 % = 21 %.' },
          { label: '4. Beräkna lönen', text: '28 000 · 1,035^6 ≈ 34 419 kronor (den avrundade faktorn 1,2293 ger 34 420 kronor).' },
          { label: '5. Kontrollera', text: 'En ökning med knappt 2 300 kronor per år i sex år ger cirka 6 400 kronor. 28 000 + 6 400 = 34 400, vilket stämmer med avrundningen.' },
        ],
        answer: '28 000 · 1,035^6 ≈ 34 419 kronor.',
        interpretation: 'Den sammanlagda faktorn 1,2293 motsvarar 22,93 % ökning. Procentsatserna får inte adderas, eftersom varje höjning räknas på ett större belopp än året före.',
      },
      {
        title: 'Exempel 4: fördubblingstid vid tillväxt',
        prompt: 'Ett värde växer med 5 % per år. Hur lång tid tar det innan värdet har fördubblats?',
        steps: [
          { label: '1. Ställ upp modellen', text: 'N = N₀ · 1,05^t. Fördubbling betyder N = 2 · N₀, alltså 1,05^t = 2.' },
          { label: '2. Ta logaritmen', text: 't · log 1,05 = log 2.' },
          { label: '3. Lös ut t', text: 't = log 2 / log 1,05 ≈ 0,3010 / 0,0212 ≈ 14,2 år.' },
          { label: '4. Kontrollera', text: '1,05^14 ≈ 1,98 och 1,05^15 ≈ 2,08. Fördubblingen sker alltså mellan år 14 och år 15.' },
        ],
        answer: 'Cirka 14,2 år.',
        interpretation: 'Fördubblingstiden beror på faktorn, inte på startvärdet. Vid 5 % årlig tillväxt fördubblas värdet på drygt 14 år.',
      },
    ],
    notes: [
      'Utgångsvärdet får inte vara 0 när förändringsfaktorn beräknas med division, eftersom division med 0 inte är definierad.',
      'För icke-negativa värden kan förändringsfaktorn inte bli negativ. En sänkning med 100 % ger faktorn 0, inte −1.',
      'Faktorn 0 betyder att det nya värdet är 0. Då kan ursprungsvärdet inte beräknas genom division.',
      'Procent och procentenheter får inte blandas. En ändring från 20 % till 25 % är 5 procentenheter men 25 % relativ ökning.',
      'En höjning med 20 % följt av en sänkning med 20 % ger 1,20 · 0,80 = 0,96, alltså 4 % lägre värde. Procentsatser adderas inte.',
      'Exponentialmodellen förutsätter en konstant faktor per period. Vid ändrad ränta eller tillväxttakt måste faktorn bytas för respektive period.',
    ],
    misconceptions: [
      { myth: 'Procentuella förändringar kan adderas.', correction: 'De ska multipliceras som faktorer. Två höjningar på 10 procent ger 21 procents ökning, inte 20.' },
      { myth: 'Index och procent är samma sak.', correction: 'Index är ett jämförelsetal med basår 100. Förändringen i procent beräknas ur indexförändringen.' },
      { myth: 'Exponentiell tillväxt är en snabb linjär ökning.', correction: 'Vid exponentiell tillväxt ökar värdet med en konstant faktor per period, vilket ger en allt brantare kurva.' },
      { myth: 'En modell med ränta på ränta kan användas för alla tidsperioder.', correction: 'Modellen förutsätter konstant ränta. Ändras räntan måste faktorn bytas för respektive period.' },
      { myth: 'Man kan räkna baklänges genom att lägga till samma procent.', correction: 'Baklängesräkning kräver division med faktorn. Efter en sänkning med 25 % till 600 kronor är utgångspriset 600 / 0,75 = 800 kronor, inte 750.' },
      { myth: 'Faktorn kan bli negativ när värdet minskar kraftigt.', correction: 'För icke-negativa värden ligger faktorn mellan 0 och oändligheten. Faktorn 0 betyder att det nya värdet är 0.' },
    ],
    exam: [
      'Kunna använda förändringsfaktor vid upprepad förändring.',
      'Kunna skriva en exponentialmodell för ett tillväxtförlopp.',
      'Kunna skilja på procent och procentenheter.',
      'Kunna tolka indexvärden med basår.',
      'Kunna räkna baklänges till ett startvärde.',
      'Kunna bedöma en tillväxtmodells giltighet.',
      'Kunna avgöra riktningen ur faktorn och förklara vad faktor 1 betyder.',
      'Kunna beräkna en fördubblingstid med logaritm.',
    ],
    inquiry: 'Jämför hur ett sparande växer med enkel och sammansatt ränta under tio år.',
    assessment:
      'Du visar att du kan området när du kan välja rätt faktor, hantera potenser och tolka resultatet i tid och enhet.',
  },

  'statistik-och-spridning-1c': {
    title: 'Statistik, spridning och kritiskt granskande',
    summary:
      'Kapitlet behandlar lägesmått, spridningsmått, diagram och hur statistiska slutsatser kan granskas. Standardavvikelse och urval är centrala begrepp.',
    concepts: ['medelvärde', 'standardavvikelse', 'urval', 'bortfall', 'samband'],
    intro: [
      'Statistik används för att beskriva osäkerhet och variation. Ett medelvärde utan spridning ger en ofullständig bild av ett datamaterial.',
      'Kapitlet tränar beräkning av spridningsmått och granskning av statistiska påståenden i samhälle och naturvetenskap.',
    ],
    parts: [
      {
        heading: 'Lägesmått och deras egenskaper',
        paragraphs: [
          'Medelvärdet påverkas av alla värden och därför starkt av extremvärden. Medianen är det mittersta värdet och påverkas inte av enstaka avvikelser.',
          'Typvärdet är det vanligaste värdet och används för kategoridata. Vilket mått som är lämpligt beror på datatyp och fördelning.',
          'Vid sned fördelning, som inkomster eller handläggningstider, ger medianen ofta en mer rättvisande bild av det typiska fallet.',
        ],
      },
      {
        heading: 'Spridning',
        paragraphs: [
          'Variationsbredden är största minus minsta värde. Den är enkel att beräkna men känslig för enstaka extremvärden.',
          'Standardavvikelsen anger hur mycket värdena i genomsnitt avviker från medelvärdet och har samma enhet som data. Den beräknas ur kvadrerade avvikelser.',
          'Standardavvikelsen delas ofta upp i en population och ett urval, där urvalet dividerar med n − 1. Skillnaden blir liten vid stora material men är viktig principiellt.',
        ],
      },
      {
        heading: 'Urval, bortfall och orsak',
        paragraphs: [
          'Ett slumpmässigt urval ger ett representativt underlag. Ett bekvämlighetsurval kan ge systematiskt skeva svar eftersom vissa grupper överrepresenteras.',
          'Bortfall påverkar resultatet om de som inte svarar skiljer sig från dem som svarar. Svarsfrekvensen ska därför redovisas tillsammans med resultatet.',
          'Samvariation är inte samma sak som orsak. En bakomliggande faktor kan påverka båda storheterna, och en statistisk studie kan sällan ensam avgöra orsaksriktningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: standardavvikelse',
      formula: 's = √(Σ(x − x̄)² / (n − 1))',
      symbols: [
        { symbol: 'x̄', meaning: 'medelvärdet av mätvärdena' },
        { symbol: 'n', meaning: 'antalet mätvärden' },
        { symbol: 's', meaning: 'standardavvikelsen i datats enhet' },
        { symbol: 'Σ', meaning: 'summan av alla kvadrerade avvikelser' },
      ],
      note: 'Standardavvikelsen kan inte jämföras direkt mellan material med olika enheter. Då används variationskoefficienten s/x̄.',
    },
    process: {
      title: 'Granska ett statistiskt påstående',
      steps: [
        { label: '1. Identifiera underlaget', text: 'Ta reda på urval, storlek, tidpunkt och hur data samlades in.' },
        { label: '2. Kontrollera bortfallet', text: 'Se hur stor svarsfrekvensen är och om bortfallet kan vara systematiskt.' },
        { label: '3. Beräkna måtten', text: 'Beräkna lägesmått och spridning för att beskriva materialet.' },
        { label: '4. Granska diagrammet', text: 'Kontrollera axlar, skalor och om diagramtypen är lämplig för datatypen.' },
        { label: '5. Bedöm slutsatsen', text: 'Avgör om slutsatsen följer av underlaget eller om den går längre än data tillåter.' },
      ],
      note: 'Ett statistiskt samband kan vara starkt utan att vara orsak. Slutsatser om orsak kräver annan typ av underlag.',
    },
    example: {
      title: 'Genomräknat exempel: jämför spridning',
      steps: [
        { label: '1. Data', text: 'Material A: 9, 10, 11. Material B: 2, 10, 18.' },
        { label: '2. Medelvärden', text: 'Båda har medelvärdet 10.' },
        { label: '3. Spridning', text: 'Variationsbredden är 2 i A och 16 i B. Standardavvikelsen är 1 i A och 8 i B.' },
        { label: '4. Slutsats', text: 'Samma medelvärde men helt olika spridning. Material B är betydligt mer variabelt.' },
      ],
    },
    misconceptions: [
      { myth: 'Medelvärdet beskriver alltid materialet bäst.', correction: 'Vid sned fördelning eller extremvärden är medianen ofta mer rättvisande.' },
      { myth: 'Standardavvikelse kan jämföras mellan olika enheter.', correction: 'Den har datats enhet. För jämförelse mellan skalor behövs variationskoefficienten.' },
      { myth: 'Ett stort urval eliminerar alla fel.', correction: 'Ett stort men skevt urval ger fortfarande ett systematiskt fel. Urvalets sammansättning är avgörande.' },
      { myth: 'Ett samband i ett diagram visar orsak.', correction: 'Samvariation kan bero på en bakomliggande faktor. Orsak kräver mer än ett samband.' },
    ],
    exam: [
      'Kunna beräkna och tolka lägesmått.',
      'Kunna beräkna standardavvikelse för ett litet material.',
      'Kunna jämföra spridning mellan två material.',
      'Kunna granska urval och bortfall.',
      'Kunna bedöma om ett diagram är missvisande.',
      'Kunna skilja mellan samband och orsak.',
    ],
    inquiry: 'Samla in tio mätvärden, beräkna standardavvikelsen och jämför med ett annat datamaterial.',
    assessment:
      'Du visar att du kan området när du kan beskriva både nivå och spridning och granska ett statistiskt påstående källkritiskt.',
  },

  'modellering-1c': {
    title: 'Modellering, felgränser och digitala verktyg',
    summary:
      'Kapitlet behandlar modelleringens steg, antaganden, giltighetsområde och hur digitala verktyg används utan att ersätta det matematiska resonemanget.',
    concepts: ['modell', 'antagande', 'parameter', 'giltighetsområde', 'felgräns'],
    intro: [
      'En modell är en förenkling av verkligheten. Kvaliteten avgörs inte av hur komplicerad den är, utan av hur väl den svarar på frågan inom sitt område.',
      'Kapitlet sammanfattar kursens modelleringsarbete och tränar bedömning av antaganden och noggrannhet.',
    ],
    parts: [
      {
        heading: 'Från fråga till modell',
        paragraphs: [
          'Modellering börjar med en avgränsad fråga. Därefter väljs en matematisk struktur utifrån hur förloppet ser ut: linjärt, proportionellt eller exponentiellt.',
          'Antagandena ska skrivas ned och motiveras. Att bortse från luftmotstånd eller anta konstant tillväxt är förenklingar som påverkar modellens träffsäkerhet.',
          'Parametrarna anpassas till mätdata, ofta med digitala verktyg. Anpassningen ska redovisas så att någon annan kan upprepa beräkningen.',
        ],
      },
      {
        heading: 'Felgränser och noggrannhet',
        paragraphs: [
          'Mätvärden har alltid en osäkerhet. Anges ett mått som 24,0 cm är osäkerheten högst en halv tiondel om avrundning skett till en decimal.',
          'Vid beräkningar fortplantar sig osäkerheten. Ju fler steg och ju känsligare sambandet är, desto större blir osäkerheten i resultatet.',
          'Antalet siffror i svaret ska matcha indatas noggrannhet. Fler decimaler ger ett falskt intryck av precision.',
        ],
      },
      {
        heading: 'Digitala verktyg och tolkning',
        paragraphs: [
          'Kalkylprogram och graffunktioner gör det snabbt att pröva modeller. Verktyget ger ett resultat men inte ett argument, och därför krävs tolkning.',
          'Inställningar som avrundning, skala och startvärde påverkar resultatet. De ska redovisas tillsammans med modellen.',
          'Ett rimlighetstest är alltid nödvändigt. Jämför resultatet med en överslagsräkning och med det sammanhang uppgiften gäller.',
        ],
      },
    ],
    model: {
      title: 'Modell: modelleringscykeln',
      formula: 'fråga → antaganden → modell → beräkning → tolkning → prövning',
      symbols: [
        { symbol: 'antagande', meaning: 'en medveten förenkling av verkligheten' },
        { symbol: 'parameter', meaning: 'ett tal i modellen som anpassas till data' },
        { symbol: 'giltighetsområde', meaning: 'det intervall där modellen är prövad' },
        { symbol: 'felgräns', meaning: 'största möjliga avvikelse i ett mätvärde' },
      ],
      note: 'Modelleringscykeln är iterativ. Nya data kan visa att antagandena behöver ändras och att arbetet måste börjas om.',
    },
    process: {
      title: 'Bygg, pröva och rapportera en modell',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Bestäm vilken storhet som ska förutsägas och vilka faktorer som påverkar den.' },
        { label: '2. Skriv antagandena', text: 'Redovisa vilka förenklingar som gjorts och varför de är rimliga.' },
        { label: '3. Anpassa modellen', text: 'Beräkna parametrarna ur data och redovisa vilka punkter som använts.' },
        { label: '4. Beräkna och tolka', text: 'Använd modellen för att besvara frågan och tolka svaret i verkligheten.' },
        { label: '5. Pröva och rapportera', text: 'Jämför med nya data, ange giltighetsområde och redovisa osäkerheten.' },
      ],
      note: 'En modell som ger fel svar utanför sitt område är inte felaktig i sig. Felet uppstår när den används där den inte gäller.',
    },
    example: {
      title: 'Genomräknat exempel: exponentialmodell',
      steps: [
        { label: '1. Utgå från data', text: 'En population är 500 individer och växer 6 procent per år.' },
        { label: '2. Ställ upp modellen', text: 'N = 500 · 1,06^t, där t är antal år.' },
        { label: '3. Beräkna', text: 'Efter 10 år är N = 500 · 1,06¹⁰ ≈ 895 individer.' },
        { label: '4. Bedöm giltigheten', text: 'Modellen förutsätter konstant tillväxt. Vid begränsade resurser avtar tillväxten och modellen gäller inte längre.' },
      ],
    },
    misconceptions: [
      { myth: 'En modell som passar data är sann.', correction: 'Modellen är en anpassning inom ett intervall. Den beskriver inte verkligheten exakt och gäller inte utanför området.' },
      { myth: 'Fler decimaler gör modellen säkrare.', correction: 'Antalet siffror ska matcha mätnoggrannheten. Fler decimaler ger falsk precision.' },
      { myth: 'Digitala verktyg ger alltid korrekt svar.', correction: 'Verktyget räknar det du matar in. Fel enhet eller fel modell ger fel svar även med korrekt teknik.' },
      { myth: 'Antaganden behöver inte redovisas.', correction: 'Utan antaganden går resultatet inte att värdera eller upprepa. De är en del av modellen.' },
    ],
    exam: [
      'Kunna beskriva modelleringens steg.',
      'Kunna ange och motivera antaganden.',
      'Kunna anpassa en modell till mätdata.',
      'Kunna bedöma felgränser och noggrannhet.',
      'Kunna ange modellens giltighetsområde.',
      'Kunna använda digitala verktyg och redovisa inställningar.',
    ],
    inquiry: 'Mät ett förlopp under några veckor och jämför en linjär och en exponentiell modell.',
    assessment:
      'Du visar att du kan området när du kan bygga en modell, motivera antagandena och bedöma när resultatet är tillförlitligt.',
  },
};

export const matematik1cChapters = Object.entries(matematik1c).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
