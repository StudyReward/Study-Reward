/**
 * Fysik åk 9 – kapitel med färdigskriven teori enligt Lgr22.
 * Samma struktur som åk 4–8: introduktion, tre delområden, begrepp,
 * genomfört exempel, samband, sammanfattning, provpunkter,
 * missuppfattning, undersökning och bedömning.
 */
export const fysik9 = {
  'Rörelse och krafter i två dimensioner': {
    figures: ['kastrorelse','kraftdiagram'],
    intro: [
      'I verkliga situationer verkar krafter ofta i olika riktningar samtidigt. För att analysera dem delas krafterna upp i komposanter och summeras som vektorer.',
      'I det här kapitlet lär du dig rita kraftdiagram, dela upp krafter och beräkna resultant i två dimensioner.',
    ],
    parts: [
      {
        heading: 'Vektorer',
        paragraphs: [
          'En vektor har storlek och riktning, till skillnad från en skalär som bara har storlek. Kraft, hastighet och acceleration är vektorer, medan massa och tid är skalärer.',
          'En vektor kan delas upp i en vågrät och en lodrät komposant. Med Pythagoras sats beräknas storleken, och med trigonometri bestäms riktningen.',
          'Vektorer ritas som pilar med längd efter storlek och riktning enligt pilspetsen. Två krafter kan ersättas av en enda resultant med samma verkan.',
          'Addition av vektorer sker genom att lägga pilarna efter varandra. Ordningen spelar ingen roll, resultatet blir detsamma.',
          'En skalär anges bara med tal och enhet. Massa, tid och temperatur är skalärer, medan kraft och hastighet är vektorer.',
          'En vektor kan flyttas parallellt utan att ändra betydelse, eftersom det är storlek och riktning som räknas. Därför kan pilar läggas efter varandra i valfri ordning.',
          'Motriktade vektorer får olika tecken när de summeras. En kraft på tio newton åt höger och en på fyra newton åt vänster ger resultanten sex newton åt höger.',
        ],
      },
      {
        heading: 'Kraftjämvikt',
        paragraphs: [
          'Ett föremål är i jämvikt när summan av alla krafter är noll. Då kan krafterna bilda en sluten triangel, vilket används för att beräkna okända krafter i till exempel hissar och broar.',
          'På ett lutande plan delas tyngdkraften i en komposant längs planet och en vinkelrät mot planet. Det förklarar varför en vagn rullar lättare på brantare underlag.',
          'Vid jämvikt är summan av krafterna noll i varje riktning. Då kan okända krafter beräknas om de övriga är kända.',
          'En lampa som hänger i två sneda linor är ett typiskt jämviktsproblem. Linornas krafter har lodräta komposanter som tillsammans bär lampans tyngd.',
          'Ju mer sneda linorna är, desto större kraft behövs i varje lina. Därför går en lina lättare av när den spänns nästan vågrät.',
        ],
      },
      {
        heading: 'Kaströrelse',
        paragraphs: [
          'Vid kaströrelse verkar bara tyngdkraften, och rörelsen kan delas i en vågrät del med konstant hastighet och en lodrät del med konstant acceleration.',
          'Därför följer en kastad boll en parabel och når marken samtidigt som en boll som tappas rakt ned från samma höjd, om luftmotståndet försummas.',
          'Kaströrelse kan delas upp i två oberoende rörelser: en vågrät med konstant hastighet och en lodrät med tyngdacceleration.',
          'Två föremål som släpps respektive kastas vågrät når marken samtidigt. Den lodräta rörelsen påverkas inte av den vågräta.',
          'Kastvinkeln avgör banans längd. Vid 45 grader når kastet längst om start- och landningshöjd är lika och luftmotståndet försummas.',
          'Tiden i luften bestäms enbart av den lodräta rörelsen. Ett kast som släpps från högre höjd stannar längre i luften och når därför längre, även om den vågräta hastigheten är densamma.',
          'Kastlängden beräknas som vågrät hastighet gånger tiden i luften. Villkoret är att start och landning sker på samma höjd och att luftmotståndet försummas.',
          'I verkligheten bromsas föremålet av luftmotstånd, som ökar med hastigheten. Därför blir banan brantare på nedvägen och kastlängden kortare än modellen förutsäger.',
        ],
      },
    ],
    concepts: [
      { term: 'vektor', text: 'Storhet med både storlek och riktning.' },
      { term: 'komposant', text: 'En del av en vektor i en viss riktning.' },
      { term: 'resultant', text: 'Summan av alla krafter som vektorer.' },
      { term: 'kraftjämvikt', text: 'När summan av alla krafter på ett föremål är noll.' },
      { term: 'kaströrelse', text: 'Rörelse där bara tyngdkraften påverkar ett kastat föremål.' },
    ],
    example: {
      title: 'Genomfört exempel: dela upp en kraft',
      steps: [
        { label: '1. Läs kraften', text: 'En kraft på 50 N verkar i 30 graders vinkel.' },
        { label: '2. Vågrät komposant', text: '50 · cos 30° ≈ 43 N.' },
        { label: '3. Lodrät komposant', text: '50 · sin 30° = 25 N.' },
        { label: '4. Kontrollera', text: '43² + 25² ger ungefär 50², vilket stämmer.' },
        { label: '5. Slutsats', text: 'Uppdelning gör det möjligt att analysera varje riktning för sig.' },
      ],
    },
    connections: [
      'Vektoranalys knyter ihop mekanik med matematik och används i konstruktion, trafik och idrott.',
      'Kapitlet förbereder arbetet med cirkelrörelse, gravitation och energiberäkningar.',
    ],
    summary: [
      'Krafter är vektorer som kan delas i komposanter och summeras. Kraftjämvikt råder när resultanten är noll.',
      'Vid kaströrelse analyseras vågrät och lodrät rörelse var för sig, vilket ger en parabelbana.',
    ],
    exam: [
      'Kunna skilja på vektor och skalär.',
      'Kunna dela upp en kraft i komposanter.',
      'Kunna beräkna resultant med Pythagoras sats.',
      'Kunna förklara kraftjämvikt.',
      'Kunna analysera rörelse på ett lutande plan.',
      'Kunna förklara varför en kastad boll följer en parabel.',
    ],
    process: {
      title: 'Lös en kraftuppgift i två dimensioner',
      steps: [
        { label: '1. Rita situationen', text: 'Skissa föremålet och alla krafter som verkar på det. Markera en vågrät och en lodrät axel i figuren.' },
        { label: '2. Dela upp i komposanter', text: 'Dela varje sned kraft i en vågrät och en lodrät del med cosinus och sinus. Vinkeln mäts från den vågräta axeln.' },
        { label: '3. Summera riktningarna', text: 'Summera alla vågräta krafter för sig och alla lodräta för sig. Håll ordning på tecken för höger, vänster, upp och ned.' },
        { label: '4. Bestäm resultanten', text: 'Beräkna storleken med Pythagoras sats och riktningen med tangens. Resultanten ersätter alla krafterna.' },
        { label: '5. Använd Newtons andra lag', text: 'Dividera resultanten med massan för att få accelerationen. Vid jämvikt är båda summorna noll.' },
        { label: '6. Kontrollera rimligheten', text: 'Jämför resultatet med situationen. En vagn som dras snett ska accelerera mindre än om kraften verkat rakt fram.' },
      ],
      note: 'Vid kaströrelse verkar bara tyngdkraften efter starten. Den vågräta hastigheten är då konstant medan den lodräta ändras med 9,8 meter per sekund varje sekund.',
    },
    model: {
      title: 'Modell: komposanter och resultant',
      formula: 'F(x) = F · cos α        F(y) = F · sin α        F = √(F(x)² + F(y)²)',
      symbols: [
        { symbol: 'F', meaning: 'kraftens storlek i newton' },
        { symbol: 'α', meaning: 'vinkeln mellan kraften och den vågräta axeln' },
        { symbol: 'F(x)', meaning: 'kraftens vågräta komposant' },
        { symbol: 'F(y)', meaning: 'kraftens lodräta komposant' },
      ],
      note: 'Komposanterna är inte nya krafter utan delar av samma kraft. Tillsammans ger de exakt samma verkan som originalkraften.',
    },
    misconceptions: [
      { myth: 'En sned kraft ger lika stor acceleration som en rak kraft.', correction: 'Bara komposanten längs rörelsen driver föremålet framåt. En kraft som drar snett utnyttjas därför sämre än en kraft rakt fram.' },
      { myth: 'Ett föremål i jämvikt måste stå stilla.', correction: 'Jämvikt betyder att resultanten är noll, och då är hastigheten konstant. Ett föremål som rör sig rakt fram i jämn fart är också i jämvikt.' },
      { myth: 'Vid kaströrelse fortsätter kraften framåt hela banan.', correction: 'Efter kastet verkar bara tyngdkraften om luftmotståndet försummas. Föremålet rör sig framåt på grund av tröghet, inte på grund av en kvarvarande kraft.' },
      { myth: 'Den vågräta hastigheten minskar när föremålet stiger.', correction: 'Den vågräta komposanten påverkas inte av tyngdkraften och är därför konstant. Det är den lodräta komposanten som minskar och sedan vänder nedåt.' },
    ],

    pitfall: {
      myth: 'Att krafter i olika riktningar kan adderas som vanliga tal och att en kastad boll faller långsammare än en tappad.',
      correction: 'Krafter adderas som vektorer, och lodrät rörelse påverkas lika mycket oavsett vågrät hastighet.',
    },
    inquiry: 'Mät hur en vagn rullar på olika lutning och jämför med beräknad komposant.',
    assessment: 'Du visar att du kan området när du kan analysera krafter och rörelse i två dimensioner.',
  },

  'Cirkelrörelse och gravitation': {
    figures: ['gravitationskraft'],
    intro: [
      'Cirkelrörelse kräver en kraft riktad mot centrum, annars fortsätter föremålet rakt fram. Gravitationen är den kraft som håller planeter i banor och ger tyngd på jorden.',
      'I det här kapitlet lär du dig om centripetalkraft, varv per sekund och gravitationskraftens avståndsberoende.',
    ],
    parts: [
      {
        heading: 'Centripetalkraft',
        paragraphs: [
          'Ett föremål i cirkelrörelse ändrar riktning hela tiden och har därför acceleration mot centrum. Den kraft som ger accelerationen kallas centripetalkraft.',
          'Centripetalkraften kan vara spänning i ett snöre, friktion mellan däck och väg eller gravitation för en satellit. Utan den fortsätter föremålet rakt fram i tangentens riktning.',
          'Centripetalkraften är ingen egen kraft utan en roll som någon kraft tar. I en sväng är det oftast friktionen som håller kvar bilen på vägen.',
          'Kraften behövs bara så länge riktningen ändras. Släpps den plötsligt fortsätter föremålet rakt fram längs tangenten.',
          'Behovet av centripetalkraft ökar med kvadraten på hastigheten. Därför måste en bil svänga långsammare i skarpa kurvor.',
          'I en loopar-bana måste vagnen ha tillräcklig fart högst upp för att normalkraften inte ska bli negativ. Annars tappar vagnen kontakten med banan och faller.',
          'Vid en sväng på cykel lutar cyklisten inåt kurvan. Lutningen gör att den sammanlagda kraften från underlaget pekar mot centrum och ger den nödvändiga centripetalkraften.',
        ],
      },
      {
        heading: 'Period och frekvens',
        paragraphs: [
          'Perioden är tiden för ett varv och frekvensen är antal varv per sekund. De är varandras invers, så en period på 0,25 s ger frekvensen 4 Hz.',
          'Farten i cirkelbanan beror på omkrets och period. Därför måste ett föremål längre ut från centrum hålla högre fart för samma varvtid.',
          'Perioden T är tiden för en hel cykel och frekvensen f är antalet cykler per sekund. De hänger ihop genom att f är ett delat med T.',
          'Frekvensen mäts i hertz, där en hertz är en svängning per sekund. En tvättmaskin som centrifugerar med 1 400 varv per minut har en period på cirka 0,043 sekunder.',
          'Samma samband används för vågor, hjul och omloppsbanor. Det gör periodbegreppet användbart i många olika sammanhang.',
          'En centrifug använder hög frekvens för att skilja ämnen med olika densitet. Ju större varvtal, desto större centripetalkraft och desto snabbare separation.',
          'För satelliter gäller att högre bana ger längre period. En satellit på 36 000 kilometers höjd har en period på ett dygn och står stilla över samma punkt.',
        ],
      },
      {
        heading: 'Gravitation',
        paragraphs: [
          'Gravitationskraften mellan två massor ökar med massorna och avtar med kvadraten på avståndet. Därför är tyngdkraften mindre på månen och avtar långsamt med höjden över jorden.',
          'Gravitationen förklarar omloppsbanor: en satellit faller hela tiden mot jorden men har tillräcklig fart för att missa den. Keplerlagarna beskriver banornas form och perioder.',
          'Gravitationskraften mellan två massor ökar med båda massorna och avtar med kvadraten på avståndet. Avståndet räknas mellan massornas centrum.',
          'Satelliter i låg bana behöver hög hastighet för att stanna kvar, medan högre banor ger längre omloppstid. Hastigheten beräknas ur kravet att gravitationen ska ge centripetalkraft.',
          'Samma lag förklarar både fall på jorden och planeternas rörelser. Det var Newtons stora insikt att en enda lag kunde beskriva båda.',
          'Tyngdaccelerationen på månen är ungefär en sjättedel av jordens. Därför hoppar en astronaut högre där, trots att massan är densamma.',
          'Gravitationskraften mellan två vanliga föremål är försumbar eftersom konstanten G är mycket liten. Mellan himlakroppar blir massorna så stora att kraften dominerar.',
        ],
      },
    ],
    concepts: [
      { term: 'centripetalkraft', text: 'Kraft riktad mot centrum som krävs för cirkelrörelse.' },
      { term: 'period', text: 'Tiden för ett varv i en cirkelrörelse.' },
      { term: 'frekvens', text: 'Antal varv eller svängningar per sekund, i hertz.' },
      { term: 'gravitationskraft', text: 'Dragningskraft mellan två massor.' },
      { term: 'omloppsbana', text: 'Den bana en satellit eller planet följer runt en annan kropp.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna fart i bana',
      steps: [
        { label: '1. Läs radien', text: 'En kula snurrar i 0,50 m radie.' },
        { label: '2. Läs perioden', text: 'Ett varv tar 0,40 s.' },
        { label: '3. Beräkna omkrets', text: '2 · 3,14 · 0,50 ≈ 3,14 m.' },
        { label: '4. Beräkna fart', text: '3,14 / 0,40 ≈ 7,9 m/s.' },
        { label: '5. Slutsats', text: 'Farten ökar med radien vid konstant varvtid.' },
      ],
    },
    connections: [
      'Cirkelrörelse knyter ihop mekanik med astronomi och fordonsteknik och förklarar satelliters banor.',
      'Kapitlet förbereder arbetet med energi i omloppsbanor och rymdfart.',
    ],
    summary: [
      'Cirkelrörelse kräver centripetalkraft mot centrum, annars går rörelsen rakt fram. Period och frekvens är varandras invers.',
      'Gravitationen avtar med kvadraten på avståndet och håller planeter och satelliter i sina banor.',
    ],
    exam: [
      'Kunna förklara varför cirkelrörelse kräver en kraft.',
      'Kunna ge tre exempel på centripetalkraft.',
      'Kunna räkna mellan period och frekvens.',
      'Kunna beräkna fart i en cirkelbana.',
      'Kunna förklara hur gravitationen beror på massa och avstånd.',
      'Kunna förklara varför en satellit inte faller ned.',
    ],
    process: {
      title: 'Beräkna en cirkelrörelse och en omloppsbana',
      steps: [
        { label: '1. Bestäm radien', text: 'Mät avståndet från rörelsens centrum till föremålet. Radien ska anges i meter för att enheterna ska stämma.' },
        { label: '2. Bestäm perioden', text: 'Mät tiden för ett helt varv, eller räkna antalet varv under en känd tid och dividera.' },
        { label: '3. Beräkna hastigheten', text: 'Dividera omkretsen med perioden. Hastigheten är riktad längs tangenten till banan, inte mot centrum.' },
        { label: '4. Beräkna centripetalaccelerationen', text: 'Använd a = v² / r. Accelerationen är riktad mot centrum och ändrar hastighetens riktning, inte dess storlek.' },
        { label: '5. Beräkna kraften', text: 'Multiplicera massan med centripetalaccelerationen. Kraften som håller föremålet i banan måste vara riktad mot centrum.' },
        { label: '6. Jämför med gravitationen', text: 'Sätt centripetalkraften lika med gravitationskraften för att få hastigheten i en omloppsbana. Kontrollera mot kända värden.' },
      ],
      note: 'Vid cirkelrörelse med konstant fart finns fortfarande acceleration. Hastigheten ändrar riktning hela tiden, och det kräver en kraft mot centrum.',
    },
    model: {
      title: 'Modell: cirkelrörelse och gravitation',
      formula: 'v = 2πr / T        a = v² / r        F = G · m₁ · m₂ / r²',
      symbols: [
        { symbol: 'r', meaning: 'banans radie i meter' },
        { symbol: 'T', meaning: 'perioden, tiden för ett varv i sekunder' },
        { symbol: 'v', meaning: 'hastighet längs banan i meter per sekund' },
        { symbol: 'G', meaning: 'gravitationskonstanten, 6,67 · 10⁻¹¹ N·m²/kg²' },
      ],
      note: 'Frekvensen är antalet varv per sekund och beräknas som ett delat med perioden. En period på en femtondels sekund ger frekvensen 50 hertz.',
    },
    misconceptions: [
      { myth: 'Det finns en kraft som trycker föremålet utåt i en kurva.', correction: 'Den kraft som behövs är riktad inåt mot centrum. Upplevelsen av att pressas utåt beror på trögheten i kroppen, inte på en utåtriktad kraft.' },
      { myth: 'Ett föremål i cirkelbana med konstant fart har ingen acceleration.', correction: 'Farten är konstant men riktningen ändras hela tiden, vilket är en acceleration. Den kallas centripetalacceleration och är riktad mot centrum.' },
      { myth: 'Månen rör sig i en cirkel för att det inte finns någon kraft i rymden.', correction: 'Månen påverkas av jordens gravitation som fungerar som centripetalkraft. Utan den skulle månen röra sig rakt fram i tangentens riktning.' },
      { myth: 'Tyngdlöshet betyder att gravitationskraften är noll.', correction: 'Gravitationen finns kvar men allt faller fritt tillsammans. Därför känns ingen tyngd trots att kraften verkar.' },
    ],

    pitfall: {
      myth: 'Att det finns en utåtriktad kraft i cirkelrörelse och att en satellit svävar utan gravitation.',
      correction: 'Kraften är riktad inåt mot centrum, och en satellit påverkas hela tiden av gravitationen.',
    },
    inquiry: 'Undersök hur farten måste ändras när radien ökar vid konstant varvtid med en modell eller simulering.',
    assessment: 'Du visar att du kan området när du kan förklara cirkelrörelse och gravitationens verkan.',
  },

  'Arbete, energi och effekt i system': {
    figures: ['energikedja','arbete-effekt'],
    intro: [
      'Energi kan lagras, omvandlas och överföras men aldrig skapas eller förstöras. I system räknas energi in, energi ut och förluster som värme.',
      'I det här kapitlet lär du dig göra energibudgetar och beräkna verkningsgrad för tekniska system.',
    ],
    parts: [
      {
        heading: 'Energibudget',
        paragraphs: [
          'En energibudget visar hur tillförd energi fördelas mellan nyttig energi, lagrad energi och förluster. Budgeten kan ritas som ett Sankeydiagram med flöden som bredder.',
          'Förluster försvinner inte utan blir värme i omgivningen. Därför är summan av nyttig energi och förluster alltid lika stor som den tillförda energin.',
          'En energibudget redovisar var energin kommer från och vart den tar vägen. Summan av nyttig energi och förluster ska vara lika stor som den tillförda.',
          'I ett hus är energibudgeten värmeförluster genom väggar, tak, fönster och ventilation. Tillförseln kommer från uppvärmning, solinstrålning och människor.',
          'Energibudgeten kan förbättras genom isolering och återvinning av värme ur ventilationsluften. Då minskar behovet av tillförd energi utan att komforten försämras.',
          'En energibudget kan göras för ett hus, en bil eller en hel stad. Ju större system, desto fler poster måste redovisas och desto viktigare blir det att avgränsa.',
          'När en energibudget inte stämmer beror det oftast på en förlust som glömts bort. Ventilation, läckage och värme i ledningar är vanliga poster som förbises.',
        ],
      },
      {
        heading: 'Verkningsgrad',
        paragraphs: [
          'Verkningsgraden är nyttig energi dividerad med tillförd energi och anges ofta i procent. En elmotor kan ha hög verkningsgrad, medan en glödlampa omvandlar större delen till värme.',
          'Systemverkningsgraden för en kedja av omvandlingar är produkten av stegens verkningsgrader. Därför blir långa kedjor ofta betydligt sämre än en enskild komponent.',
          'Verkningsgraden anger hur stor del av den tillförda energin som blir nyttig. Resten lämnar systemet som värme, ljud eller ljus.',
          'I en kedja av omvandlingar multipliceras stegens verkningsgrader. Därför blir den sammanlagda verkningsgraden snabbt låg, även om varje steg är ganska bra.',
          'En värmepump kan redovisa ett värde över ett eftersom den flyttar värme i stället för att skapa den. Värdet anger då hur mycket värme som levereras per tillförd el.',
          'Verkningsgraden kan anges för en enskild komponent eller för hela kedjan. Det är viktigt att veta vilken som avses när två system jämförs.',
          'En elbil har hög verkningsgrad från el till rörelse, men den totala verkningsgraden beror också på hur elen producerades. Därför måste hela kedjan jämföras.',
        ],
      },
      {
        heading: 'Effekt och val av system',
        paragraphs: [
          'Effekt är energi per tid, och hög effekt krävs när mycket energi ska överföras snabbt. Samtidigt ger hög effekt ofta större förluster och högre belastning på komponenter.',
          'Val av system handlar om mer än verkningsgrad: kostnad, livslängd, miljöpåverkan och tillgänglighet vägs in. Därför kan det bästa valet skilja sig mellan olika sammanhang.',
          'Effektbehovet avgör hur snabbt ett arbete kan utföras. En motor med högre effekt klarar samma arbete på kortare tid men kräver mer tillförd effekt.',
          'Vid val av system vägs verkningsgrad mot kostnad, utrymme och livslängd. I ett kallt klimat kan en något lägre verkningsgrad accepteras om systemet är driftsäkert.',
          'Rätt dimensionering är ofta viktigare än högsta möjliga verkningsgrad. En överdimensionerad anläggning går sällan på sin bästa punkt.',
          'Ett system kan ha hög verkningsgrad vid full last men låg vid dellast. Därför är det viktigt att dimensionera efter den vanligaste driftsituationen.',
          'Vid val av uppvärmning påverkar både klimatet och byggnadens isolering vilket system som blir lämpligt. I ett välisolerat hus räcker ofta en mindre värmekälla.',
        ],
      },
    ],
    concepts: [
      { term: 'energibudget', text: 'Redovisning av hur tillförd energi fördelas i ett system.' },
      { term: 'verkningsgrad', text: 'Nyttig energi dividerad med tillförd energi.' },
      { term: 'systemverkningsgrad', text: 'Verkningsgraden för en hel kedja av energiomvandlingar.' },
      { term: 'förlust', text: 'Energi som lämnar systemet utan att bli nyttig, oftast som värme.' },
      { term: 'Sankeydiagram', text: 'Diagram där energiflöden visas som band med olika bredd.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna systemverkningsgrad',
      steps: [
        { label: '1. Läs stegen', text: 'Motor 40 procent, transmission 90 procent, hjul 95 procent.' },
        { label: '2. Multiplicera', text: '0,40 · 0,90 · 0,95 = 0,342.' },
        { label: '3. Tolka', text: 'Cirka 34 procent av bränslens energi når hjulen.' },
        { label: '4. Jämför', text: 'Elmotor har högre verkningsgrad i flera steg.' },
        { label: '5. Slutsats', text: 'Kedjor av omvandlingar sänker den totala verkningsgraden.' },
      ],
    },
    connections: [
      'Energisystem knyter ihop mekanik, el och samhällets energifrågor och ger underlag för tekniska val.',
      'Kapitlet förbereder arbetet med termodynamik och energikvalitet.',
    ],
    summary: [
      'En energibudget visar nyttig energi, lagring och förluster, och summan bevaras alltid.',
      'Verkningsgraden anger nyttig andel, och i kedjor multipliceras stegens verkningsgrader.',
    ],
    exam: [
      'Kunna rita och tolka en energibudget.',
      'Kunna beräkna verkningsgrad.',
      'Kunna beräkna systemverkningsgrad.',
      'Kunna förklara vart förluster tar vägen.',
      'Kunna jämföra två system utifrån verkningsgrad.',
      'Kunna resonera om fler faktorer än verkningsgrad vid systemval.',
    ],
    process: {
      title: 'Sätt upp en energibudget för ett system',
      steps: [
        { label: '1. Avgränsa systemet', text: 'Bestäm vad som ingår i systemet och vad som är omgivning. Energin som korsar gränsen ska redovisas.' },
        { label: '2. Förteckna tillförd energi', text: 'Lista alla energiformer som förs in, som el, bränsle eller arbete. Ange värden med enhet.' },
        { label: '3. Förteckna nyttig energi', text: 'Bestäm vilken energi som är den avsedda nyttan, till exempel rörelse, värme i huset eller ljus.' },
        { label: '4. Beräkna förlusterna', text: 'Skillnaden mellan tillförd och nyttig energi är förluster. Kontrollera att de kan förklaras, oftast som värme.' },
        { label: '5. Beräkna verkningsgraden', text: 'Dividera nyttig energi med tillförd energi och ange resultatet i procent. Gör samma beräkning för varje steg i kedjan.' },
        { label: '6. Jämför system', text: 'Jämför verkningsgrad, effektbehov och kostnad mellan alternativen. Ett system kan vara effektivt men ändå olämpligt i en viss miljö.' },
      ],
      note: 'Verkningsgraden för en hel kedja fås genom att multiplicera stegens verkningsgrader. Fyra steg med 80 procent ger sammanlagt cirka 41 procent.',
    },
    model: {
      title: 'Modell: energi, effekt och verkningsgrad',
      formula: 'E = P · t        η = E(nyttig) / E(tillförd)        η(tot) = η₁ · η₂',
      symbols: [
        { symbol: 'E', meaning: 'energi i joule eller kilowattimmar' },
        { symbol: 'P', meaning: 'effekt i watt' },
        { symbol: 't', meaning: 'tid i sekunder eller timmar' },
        { symbol: 'η', meaning: 'verkningsgrad, ett tal mellan noll och ett' },
      ],
      note: 'En kilowattimme är 3,6 miljoner joule. Vid jämförelse av energianvändning är kilowattimmar ofta mer överskådliga än joule.',
    },
    misconceptions: [
      { myth: 'Ett system med hög verkningsgrad är alltid bäst.', correction: 'Verkningsgraden säger bara hur stor del av energin som blir nyttig. Kostnad, livslängd och miljöpåverkan måste vägas in också.' },
      { myth: 'Förlusterna i ett system försvinner.', correction: 'Förlusterna lämnar systemet som värme och finns kvar i omgivningen. Det är bara den användbara delen som minskar.' },
      { myth: 'Verkningsgraden kan bli hundra procent med tillräckligt bra teknik.', correction: 'Varje verklig omvandling ger en del lågvärdig värme. Verkningsgraden kan förbättras men aldrig nå exakt hundra procent.' },
      { myth: 'Effekt och verkningsgrad mäter samma sak.', correction: 'Effekt anger hur snabbt energi omvandlas, verkningsgrad hur stor andel som blir nyttig. En stark motor kan ha låg verkningsgrad.' },
    ],

    pitfall: {
      myth: 'Att förluster betyder att energi förstörs och att den komponent med högst verkningsgrad alltid är det bästa valet.',
      correction: 'Förluster blir värme men energin finns kvar, och valet beror också på kostnad och miljö.',
    },
    inquiry: 'Mät verkningsgraden för en enkel energiomvandling och rita en energibudget.',
    assessment: 'Du visar att du kan området när du kan analysera energisystem och beräkna verkningsgrad.',
  },

  'Termodynamik: energi och entropi': {
    figures: ['energikvalitet','smaltkurva'],
    intro: [
      'Termodynamiken beskriver energiomvandlingar i system. Två principer styr allt: energi bevaras, och entropin i ett slutet system ökar.',
      'I det här kapitlet lär du dig varför värme inte kan omvandlas helt till arbete och vad energikvalitet betyder.',
    ],
    parts: [
      {
        heading: 'Termodynamikens principer',
        paragraphs: [
          'Första principen säger att energi inte kan skapas eller förstöras, bara omvandlas. Andra principen säger att värme av sig själv går från varmt till kallt och att entropin ökar i ett slutet system.',
          'Därför kan en värmemaskin aldrig få verkningsgraden 100 procent. En del energi måste lämna systemet som värme till en kallare omgivning.',
          'Termodynamiken beskriver sambandet mellan värme, arbete och inre energi. Den första huvudsatsen är energiprincipen tillämpad på ett system med värme och arbete.',
          'Inre energi är summan av partiklarnas rörelse och bindningar. När temperaturen stiger ökar den inre energin.',
          'Arbete kan omvandlas helt till värme, men värme kan aldrig omvandlas helt till arbete. Den asymmetrin är kärnan i andra huvudsatsen.',
          'Temperaturen mäts i kelvin när termodynamiska samband används. Noll grader celsius motsvarar 273 kelvin, och temperaturen får aldrig bli negativ i kelvin.',
          'En gas som komprimeras snabbt blir varm eftersom arbetet tillförs gasen. Vid expansion kyls den i stället ned, vilket används i kylmaskiner.',
        ],
      },
      {
        heading: 'Entropi och energikvalitet',
        paragraphs: [
          'Entropi är ett mått på oordning och på hur utspridd energin är. Koncentrerad energi, som el eller kemisk energi, har högre kvalitet än spridd värme vid låg temperatur.',
          'När energikvaliteten minskar blir energin mindre användbar även om mängden är densamma. Därför är det värdefullt att spara högvärdig energi och använda lågvärdig värme till uppvärmning.',
          'Entropi är ett mått på hur energin är fördelad i ett system. När energi sprids som lågvärdig värme ökar entropin.',
          'Energikvalitet beskriver hur användbar energin är, inte hur mycket energi som finns. El har hög kvalitet eftersom den kan omvandlas till nästan vilken form som helst.',
          'Spillvärme vid låg temperatur innehåller energi men kan bara utnyttjas om det finns en kallare omgivning. Därför är det svårt att återvinna all värme i ett rum.',
          'Ett rum som värmts med el har samma temperatur som ett rum som värmts med en värmepump, men energianvändningen skiljer sig kraftigt. El ger högvärdig energi direkt till lågvärdig värme.',
          'Entropin kan minska lokalt om arbete tillförs, som när ett kylskåp kyler sin insida. Samtidigt ökar entropin i omgivningen mer, så totalen ökar alltid.',
        ],
      },
      {
        heading: 'Tillämpningar',
        paragraphs: [
          'Värmepumpar flyttar värme från kallt till varmt med hjälp av arbete och kan ge mer värme än den el de använder. Det är möjligt eftersom värme tas från omgivningen.',
          'Kraftverk, kylskåp och kroppens ämnesomsättning följer samma principer. Därför ger termodynamiken en gemensam ram för teknik och biologi.',
          'Värmepumpar flyttar värme från uteluften till huset. Även kall luft innehåller värme så länge temperaturen ligger över absoluta nollpunkten.',
          'Kraftverk med ångprocess begränsas av temperaturskillnaden mellan ångan och kylvattnet. Högre ångtemperatur ger bättre verkningsgrad men kräver bättre material.',
          'Kylskåp och frysar arbetar enligt samma princip som värmepumpen men med omvänd nytta. Värmen från baksidan tillförs rummet och måste ventileras bort.',
          'En ångmaskin som driver en generator omvandlar värme till arbete och sedan till el. Varje steg har förluster, och den sammanlagda verkningsgraden blir därför måttlig.',
          'Vid mycket låga temperaturer nära absoluta nollpunkten uppträder nya fenomen, som supraledning. Då kan ström gå utan resistans i vissa material.',
        ],
      },
    ],
    concepts: [
      { term: 'termodynamikens första princip', text: 'Energi kan inte skapas eller förstöras, bara omvandlas.' },
      { term: 'termodynamikens andra princip', text: 'Entropin ökar i ett slutet system och värme går av sig själv från varmt till kallt.' },
      { term: 'entropi', text: 'Mått på oordning och energins utspridning.' },
      { term: 'energikvalitet', text: 'Hur användbar en energiform är för att utföra arbete.' },
      { term: 'värmepump', text: 'Anordning som flyttar värme från kallt till varmt med hjälp av arbete.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en värmemaskin',
      steps: [
        { label: '1. Läs tillförd energi', text: 'Bränslet ger 100 J.' },
        { label: '2. Läs nyttigt arbete', text: 'Maskinen utför 35 J arbete.' },
        { label: '3. Beräkna verkningsgrad', text: '35 / 100 = 35 procent.' },
        { label: '4. Förklara resten', text: '65 J lämnar som värme till omgivningen.' },
        { label: '5. Slutsats', text: 'Andra principen hindrar verkningsgraden från att nå 100 procent.' },
      ],
    },
    connections: [
      'Termodynamik knyter ihop energi, teknik och klimat och förklarar varför energikvalitet är central.',
      'Kapitlet förbereder arbetet med energisystem och hållbar energianvändning.',
    ],
    summary: [
      'Energi bevaras men entropin ökar, så värme kan inte helt omvandlas till arbete.',
      'Energikvalitet beskriver hur användbar energin är, och värmepumpar kan flytta värme med hjälp av arbete.',
    ],
    exam: [
      'Kunna formulera termodynamikens två principer.',
      'Kunna förklara varför verkningsgraden aldrig blir 100 procent.',
      'Kunna förklara vad entropi innebär.',
      'Kunna ge exempel på högvärdig och lågvärdig energi.',
      'Kunna förklara hur en värmepump fungerar.',
      'Kunna resonera om varför energikvalitet spelar roll.',
    ],
    process: {
      title: 'Analysera en termodynamisk process',
      steps: [
        { label: '1. Bestäm systemet', text: 'Välj vilken gas eller vilket föremål som ska analyseras. Systemet kan vara slutet eller öppet beroende på om massa passerar gränsen.' },
        { label: '2. Bestäm tillförd värme', text: 'Mät eller beräkna hur mycket värme som tillförs. Ange värdet med tecken: positivt vid tillförsel, negativt vid avgivning.' },
        { label: '3. Bestäm utfört arbete', text: 'Arbetet beror på hur volymen ändras. Vid expansion utför systemet arbete, vid kompression tillförs arbete.' },
        { label: '4. Använd första huvudsatsen', text: 'Ändringen i inre energi är tillförd värme minus utfört arbete. Kontrollera att enheterna är joule i alla termer.' },
        { label: '5. Bedöm energikvaliteten', text: 'Avgör hur stor del av energin som kan bli arbete. Lågvärdig värme vid omgivningens temperatur kan inte driva en maskin.' },
        { label: '6. Beräkna verkningsgraden', text: 'Jämför nyttigt arbete med tillförd värme. En värmemaskin begränsas av temperaturskillnaden mellan varm och kall sida.' },
      ],
      note: 'Andra huvudsatsen säger att entropin i ett slutet system aldrig minskar. Därför kan värme av sig själv bara gå från varmt till kallt.',
    },
    model: {
      title: 'Modell: första huvudsatsen',
      formula: 'ΔU = Q − W        η(max) = 1 − T(kall) / T(varm)',
      symbols: [
        { symbol: 'ΔU', meaning: 'ändring i inre energi i joule' },
        { symbol: 'Q', meaning: 'tillförd värme i joule, negativ om värme avgår' },
        { symbol: 'W', meaning: 'utfört arbete i joule' },
        { symbol: 'T', meaning: 'temperatur i kelvin, där noll kelvin är absoluta nollpunkten' },
      ],
      note: 'Verkningsgraden för en ideal värmemaskin beror bara på temperaturerna. Ju större skillnad mellan varm och kall sida, desto bättre verkningsgrad.',
    },
    misconceptions: [
      { myth: 'Värme kan flöda av sig själv från kallt till varmt.', correction: 'Värme går spontant från varmt till kallt. Att flytta värme åt andra hållet kräver arbete, vilket en värmepump gör.' },
      { myth: 'Entropi betyder att allt blir kaotiskt och slutar fungera.', correction: 'Entropi är ett mått på hur utspridd energin är. Ökad entropi betyder att energin blir mindre ordnad och svårare att använda till arbete.' },
      { myth: 'En kylskåp skapar kyla utan att tillföra energi.', correction: 'Kylskåpet flyttar värme från insidan till utsidan och behöver el för arbetet. Värmen lämnas i rummet bakom skåpet.' },
      { myth: 'Verkningsgraden för en värmemaskin beror på bränslet.', correction: 'För en ideal maskin begränsas verkningsgraden av temperaturerna, inte av bränslet. Bränslet påverkar i stället utsläpp och energiinnehåll.' },
    ],

    pitfall: {
      myth: 'Att entropi betyder att allt blir kaos direkt och att en värmepump skapar energi.',
      correction: 'Entropin ökar gradvis, och värmepumpen flyttar värme men kräver tillförd el.',
    },
    inquiry: 'Jämför temperaturen i två vattenmängder före och efter blandning och resonera om energins utspridning.',
    assessment: 'Du visar att du kan området när du kan förklara termodynamikens principer och energikvalitet.',
  },

  'Vågor, ljus och ljud': {
    figures: ['vagor-signaler','fargspektrum'],
    intro: [
      'Vågor transporterar energi utan att transportera materia. Ljus och ljud är vågor med olika egenskaper, och båda kan beskrivas med frekvens, våglängd och amplitud.',
      'I det här kapitlet lär du dig om vågrörelse, interferens och praktiska tillämpningar som ultraljud och fiberoptik.',
    ],
    parts: [
      {
        heading: 'Vågens egenskaper',
        paragraphs: [
          'En våg har frekvens, våglängd och amplitud, och hastigheten är frekvens gånger våglängd. I en longitudinell våg svänger partiklarna längs utbredningen, i en transversell vinkelrätt mot den.',
          'Ljud är longitudinell och kräver ett medium, medan ljus är transversell och kan färdas i vakuum. Det förklarar varför ljus når oss från solen men ljud inte.',
          'En våg transporterar energi utan att mediet flyttas med. Partiklarna svänger kring sitt jämviktsläge medan vågen rör sig framåt.',
          'Våglängd, frekvens och amplitud beskriver vågen. Amplituden anger hur stor svängningen är och därmed hur mycket energi vågen bär.',
          'Ljus är en tvärvåg med elektriskt och magnetiskt fält, medan ljud i luft är en longitudinell tryckvåg. Det förklarar varför ljus kan passera vakuum men inte ljud.',
          'Amplituden avgör hur mycket energi vågen bär, men inte hur snabbt den rör sig. Två ljud med samma frekvens kan ha olika styrka men samma hastighet.',
          'Ljusets hastighet i vakuum är densamma för alla observatörer, oavsett hur de rör sig. Detta antagande ligger till grund för relativitetsteorin.',
        ],
      },
      {
        heading: 'Interferens och resonans',
        paragraphs: [
          'Vågor kan förstärka eller försvaga varandra beroende på fasläge. Vid konstruktiv interferens summeras amplituderna, vid destruktiv tar de ut varandra.', 'Interferens används i brusreducerande hörlurar och i optiska skikt på glasögon. Resonans uppstår när ett system träffas av sin egenfrekvens och svänger kraftigt.',
          'Interferens uppstår när två vågor möts. Är de i fas förstärks svängningen, och är de i motfas tar de ut varandra.',
          'Tunnfilmsinterferens ger färgskiftningar i såpbubblor och oljefläckar. Färgen beror på vilka våglängder som förstärks vid den tunna filmen.',
          'Resonans uppstår när ett system träffas av sin egen frekvens. Svängningen växer och kan bli så stor att konstruktionen skadas.',
          'Stående vågor uppstår när en våg reflekteras och möter sig själv. Läget för noder och bukar beror på våglängd och avstånd mellan ändarna.',
          'Ett blåsinstrument ändrar tonhöjd genom att ändra den luftpelare som svänger. Kortare pelare ger högre frekvens och därmed högre ton.',
          'Antireflexbehandling på glasögon bygger på att reflekterat ljus släcks ut genom interferens. Då går mer ljus igenom linsen i stället för att studsa tillbaka.',
        ],
      },
      {
        heading: 'Tillämpningar',
        paragraphs: [
          'Ultraljud används för avbildning och rengöring, och radar bygger på reflektion av mikrovågor. Fiberoptik använder totalreflektion för att transportera ljus över långa avstånd med låg förlust.',
          'Trådlös kommunikation använder elektromagnetiska vågor med olika frekvenser. Därför är kunskap om vågor grunden för modern informationsteknik.',
          'Bullerdämpning utnyttjar absorption och avskärmning. Mjuka material omvandlar ljudenergi till värme, medan täta skivor reflekterar ljudet.',
          'Aktiv bullerdämpning skickar ut en motfasvåg som släcker det oönskade ljudet. Tekniken används i hörlurar och i moderna bilar.',
          'Fiberoptik bygger på totalreflektion i en tunn glasfiber. Ljuset studsar längs fibern och kan bära stora mängder information över långa avstånd.',
          'Ultraljud används både för avbildning och för rengöring. I avbildning studeras ekot från gränsytor i kroppen, och i rengöring lossnar partiklar av tryckvågorna.',
          'Radar och sonar bygger på samma princip som ekolod. En puls skickas ut och tiden till ekot ger avståndet, eftersom vågens hastighet är känd.',
          'Färg på skärmar byggs av tre grundfärger som blandas additivt. Ögat uppfattar blandningen som en annan färg än varje enskild komponent.',
        ],
      },
    ],
    concepts: [
      { term: 'våglängd', text: 'Avståndet mellan två lika punkter i en våg.' },
      { term: 'longitudinell våg', text: 'Våg där svängningen sker längs utbredningsriktningen.' },
      { term: 'transversell våg', text: 'Våg där svängningen sker vinkelrätt mot utbredningsriktningen.' },
      { term: 'interferens', text: 'När vågor överlagras och förstärker eller försvagar varandra.' },
      { term: 'totalreflektion', text: 'När ljus reflekteras helt vid övergång till ett tunnare medium.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna våglängd',
      steps: [
        { label: '1. Läs frekvensen', text: 'En våg har 250 Hz.' },
        { label: '2. Läs hastigheten', text: 'Vågen går 340 m/s.' },
        { label: '3. Använd sambandet', text: 'Våglängd = hastighet / frekvens.' },
        { label: '4. Beräkna', text: '340 / 250 = 1,36 m.' },
        { label: '5. Slutsats', text: 'Lägre frekvens ger längre våglängd.' },
      ],
    },
    connections: [
      'Vågor knyter ihop ljud, ljus och kommunikation och förklarar teknik som ultraljud, radar och fiber.',
      'Kapitlet förbereder arbetet med optik och elektromagnetism.',
    ],
    summary: [
      'Vågor beskrivs med frekvens, våglängd och amplitud, och hastigheten är frekvens gånger våglängd. Ljud kräver medium, ljus gör det inte.',
      'Interferens kan förstärka eller släcka vågor, och totalreflektion används i fiberoptik.',
    ],
    exam: [
      'Kunna skilja på longitudinell och transversell våg.',
      'Kunna beräkna våglängd ur frekvens och hastighet.',
      'Kunna förklara varför ljus kan gå i vakuum men inte ljud.',
      'Kunna förklara konstruktiv och destruktiv interferens.',
      'Kunna ge tre tillämpningar av vågor.',
      'Kunna förklara varför fiberoptik fungerar.',
    ],
    process: {
      title: 'Beräkna med en vågmodell',
      steps: [
        { label: '1. Bestäm vågtypen', text: 'Avgör om det är en mekanisk våg, som ljud, eller en elektromagnetisk, som ljus. Det avgör vilket medium som behövs.' },
        { label: '2. Bestäm frekvensen', text: 'Frekvensen bestäms av källan och ändras inte när vågen går in i ett nytt medium. Ange den i hertz.' },
        { label: '3. Bestäm hastigheten', text: 'Slå upp våghastigheten i mediet. Ljus går snabbast i vakuum, medan ljud behöver materia för att fortplantas.' },
        { label: '4. Beräkna våglängden', text: 'Dividera hastigheten med frekvensen. Våglängden blir då i meter om hastigheten anges i meter per sekund.' },
        { label: '5. Analysera interferens', text: 'Jämför vågors vägskillnad. Lika lång väg ger förstärkning, medan en halv våglängds skillnad ger utsläckning.' },
        { label: '6. Bedöm tillämpningen', text: 'Koppla resultatet till en tillämpning, som stämning av instrument, färgblandning eller avskärmning av buller.' },
      ],
      note: 'För ljus gäller att färg bestäms av frekvensen. Vitt ljus innehåller alla synliga frekvenser, och ett prisma delar upp dem eftersom brytningen skiljer sig mellan dem.',
    },
    model: {
      title: 'Modell: vågekvationen',
      formula: 'v = f · λ        E(foton) = h · f',
      symbols: [
        { symbol: 'v', meaning: 'vågens hastighet i meter per sekund' },
        { symbol: 'f', meaning: 'frekvens i hertz' },
        { symbol: 'λ', meaning: 'våglängd i meter' },
        { symbol: 'h', meaning: 'Plancks konstant, 6,63 · 10⁻³⁴ J·s' },
      ],
      note: 'Fotonenergin ökar med frekvensen. Därför har ultraviolett ljus högre energi per foton än infrarött, vilket förklarar dess skadliga verkan på hud.',
    },
    misconceptions: [
      { myth: 'Ljus behöver luft för att fortplantas.', correction: 'Ljus är en elektromagnetisk våg och fortplantas bäst i vakuum. Det är ljud som behöver ett medium.' },
      { myth: 'Frekvensen ändras när ljuset går in i vatten.', correction: 'Frekvensen bestäms av källan och är konstant. Det är hastigheten och därmed våglängden som ändras i ett annat medium.' },
      { myth: 'Interferens betyder att vågor krockar och förstörs.', correction: 'Vid interferens överlagras vågorna. Där vågtoppar möts blir rörelsen större, och där topp möter dal tar de ut varandra.' },
      { myth: 'Allt ljud över hörbar frekvens är skadligt.', correction: 'Ultraljud används i sjukvård och teknik utan att skada. Risken beror på intensitet och exponeringstid, inte enbart på frekvens.' },
    ],

    pitfall: {
      myth: 'Att vågor transporterar materia och att interferens alltid ger starkare signal.',
      correction: 'Vågor transporterar energi, och interferens kan också släcka ut signalen.',
    },
    inquiry: 'Undersök interferens med två högtalare eller en laservåg och beskriv mönstret.',
    assessment: 'Du visar att du kan området när du kan förklara vågegenskaper och deras tillämpningar.',
  },

  'Optik och optiska instrument': {
    figures: ['linsavbildning','brytning'],
    intro: [
      'Optik handlar om ljusets utbredning, reflektion och brytning. Med linser och speglar byggs instrument som kamera, mikroskop och teleskop.',
      'I det här kapitlet lär du dig hur bilder bildas och hur optiska instrument förstorar och förbättrar synen.',
    ],
    parts: [
      {
        heading: 'Bildkonstruktion',
        paragraphs: [
          'En konvex lins kan ge en verklig bild som är omvänd och kan fångas på en skärm. Bildens storlek och läge beror på föremålets avstånd från linsen.',
          'Med strålkonstruktion ritas tre typiska strålar: en parallell som bryts genom brännpunkten, en genom centrum som går rakt och en genom brännpunkten som blir parallell.',
          'Bildkonstruktion bygger på att strålar från en punkt samlas i en annan punkt. Varje punkt på föremålet avbildas separat, vilket ger en skarp bild.',
          'En stråle parallell med axeln bryts genom brännpunkten, och en stråle genom linsens centrum går rakt fram. Skärningspunkten ger bildens läge.',
          'En konkav spegel kan ge en verklig bild som kan fångas på en skärm. Därför används konkava speglar i teleskop och strålkastare.',
          'En bild kan konstrueras grafiskt eller beräknas med linsformeln. Båda metoderna bör ge samma resultat, vilket är ett bra sätt att kontrollera uträkningen.',
          'När föremålet står i brännpunkten bildas ingen bild alls, eftersom strålarna lämnar linsen parallellt. Avståndet till bilden blir då oändligt stort.',
        ],
      },
      {
        heading: 'Förstoring',
        paragraphs: [
          'Förstoringen är bildens storlek dividerad med föremålets storlek. En lupp ger förstoring genom att föremålet placeras inom brännvidden och en skenbild uppstår.',
          'Mikroskop kombinerar två linser för hög förstoring, medan teleskop samlar ljus från avlägsna objekt. Därför beror instrumentens användning på vilken typ av bild som behövs.',
          'Förstoringen anger hur många gånger bilden är större än föremålet. Ett negativt värde betyder att bilden är upp och ned.',
          'För ett förstoringsglas är förstoringen störst när föremålet ligger nära brännpunkten. Bilden blir då skenbar och kan inte fångas på en skärm.',
          'Mikroskop och teleskop använder två linser efter varandra. Den sammanlagda förstoringen är produkten av de båda linsernas förstoring.',
          'Förstoringen är inte detsamma som upplösning. Ett starkt förstorat men suddigt instrument ger ingen ny information om detaljer.',
          'Upplösningen begränsas av linsens diameter och av ljusets våglängd. Därför kan ett rymdteleskop se detaljer som ett markbaserat teleskop av samma storlek inte klarar.',
        ],
      },
      {
        heading: 'Synfel och korrigering',
        paragraphs: [
          'Närsynthet beror på att bilden hamnar framför näthinnan, och översynthet på att den hamnar bakom. Konkava respektive konvexa linser korrigerar felen.', 'Synfel kan också bero på linsens form eller ögats längd, och åldersförändringar minskar förmågan att ställa om skärpan. Därför behövs regelbundna synkontroller.',
          'Närsynthet innebär att bilden hamnar framför näthinnan, medan översynthet innebär att den hamnar bakom. Båda korrigeras med linser som flyttar bilden.',
          'Närsynthet korrigeras med spridningslins och översynthet med samlingslins. Styrkan anges i dioptrier, där ett genom brännvidden i meter ger värdet.',
          'Ålderssynthet beror på att ögats lins blir mindre elastisk. Då försämras förmågan att ställa om mellan nära och långt håll.',
          'Astigmatism beror på att hornhinnan är ojämnt välvd, så ljuset samlas inte i en enda punkt. Den korrigeras med en lins som verkar olika i olika riktningar.',
          'Kontaktlinser placeras direkt på ögat och följer dess rörelser. De ger ett vidare synfält än glasögon men kräver noggrann hygien.',
        ],
      },
    ],
    concepts: [
      { term: 'verklig bild', text: 'Bild som kan fångas på en skärm och är omvänd.' },
      { term: 'skenbild', text: 'Bild som inte kan fångas på en skärm.' },
      { term: 'förstoring', text: 'Bildens storlek dividerad med föremålets storlek.' },
      { term: 'närsynthet', text: 'Synfel där bilden hamnar framför näthinnan.' },
      { term: 'brännvidd', text: 'Avståndet från linsens centrum till brännpunkten.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna förstoring',
      steps: [
        { label: '1. Mät föremålet', text: 'Föremålet är 2,0 cm högt.' },
        { label: '2. Mät bilden', text: 'Bilden på skärmen är 6,0 cm hög.' },
        { label: '3. Beräkna', text: '6,0 / 2,0 = 3,0 gånger.' },
        { label: '4. Beskriv bilden', text: 'Bilden är verklig och omvänd.' },
        { label: '5. Slutsats', text: 'Förstoringen anger hur mycket större bilden är.' },
      ],
    },
    connections: [
      'Optik knyter ihop vågor med teknik och medicin och förklarar hur instrument förstärker våra sinnen.',
      'Kapitlet förbereder arbetet med elektromagnetisk strålning och modern fysik.',
    ],
    summary: [
      'Konvexa linser kan ge verkliga, omvända bilder, och strålkonstruktion visar bildens läge. Förstoringen är bildens storlek dividerad med föremålets.',
      'Mikroskop och teleskop kombinerar linser, och synfel korrigeras med linser av rätt typ.',
    ],
    exam: [
      'Kunna skilja på verklig bild och skenbild.',
      'Kunna rita en enkel strålkonstruktion.',
      'Kunna beräkna förstoring.',
      'Kunna förklara hur ett mikroskop förstorar.',
      'Kunna förklara närsynthet och översynthet.',
      'Kunna resonera om varför olika instrument används.',
    ],
    process: {
      title: 'Konstruera en bild med lins eller spegel',
      steps: [
        { label: '1. Rita den optiska axeln', text: 'Dra en vågrät linje genom linsens eller spegelns centrum. Alla avstånd mäts längs denna axel.' },
        { label: '2. Markera brännpunkterna', text: 'Sätt ut brännpunkten på båda sidor om linsen på avståndet f. För en spegel ligger brännpunkten framför spegeln.' },
        { label: '3. Rita tre huvudstrålar', text: 'Använd en stråle parallell med axeln, en genom centrum och en genom brännpunkten. Två av dem räcker för att bestämma bilden.' },
        { label: '4. Bestäm bildens läge', text: 'Där strålarna skärs finns en verklig bild. Skärs de inte framför linsen ligger bilden bakom som en skenbild.' },
        { label: '5. Beräkna med linsformeln', text: 'Sätt in föremålsavstånd och brännvidd i formeln. Kontrollera att bildavståndet får rimligt tecken och storlek.' },
        { label: '6. Bestäm förstoringen', text: 'Dividera bildavstånd med föremålsavstånd. Avgör om bilden är förstorad eller förminskad och om den är upp- eller nedvänd.' },
      ],
      note: 'En verklig bild kan fångas på en skärm eftersom ljuset verkligen möts där. En skenbild kan bara ses genom instrumentet.',
    },
    model: {
      title: 'Modell: linsformeln och förstoring',
      formula: '1/f = 1/a + 1/b        m = b / a',
      symbols: [
        { symbol: 'f', meaning: 'brännvidd i meter' },
        { symbol: 'a', meaning: 'avstånd från föremål till lins i meter' },
        { symbol: 'b', meaning: 'avstånd från lins till bild i meter' },
        { symbol: 'm', meaning: 'förstoring, bildens storlek delat med föremålets' },
      ],
      note: 'För en samlingslins är brännvidden positiv och för en spridningslins negativ. Tecknen avgör om bilden är verklig eller skenbar.',
    },
    misconceptions: [
      { myth: 'En lins kan förstora hur mycket som helst.', correction: 'Förstoringen beror på avstånden och linsens brännvidd. En enkel lins ger begränsad förstoring och avbildningsfel som blir tydliga vid hög förstoring.' },
      { myth: 'En spegel ger alltid en mindre bild.', correction: 'En plan spegel ger en bild i samma storlek som föremålet. En konkav spegel kan ge både förstorad och förminskad bild beroende på avståndet.' },
      { myth: 'Närsynthet beror på att ögats lins är för svag.', correction: 'Vid närsynthet blir bilden skarp framför näthinnan, ofta för att ögat är för långt. Det korrigeras med en spridningslins.' },
      { myth: 'Glasögon botar synfel.', correction: 'Glasögon flyttar bilden till rätt plan men ändrar inte ögats form. Synfelet finns kvar när glasögonen tas av.' },
    ],

    pitfall: {
      myth: 'Att en lins alltid ger förstorad bild och att en skenbild kan fångas på en skärm.',
      correction: 'Bildens storlek beror på avståndet, och skenbilder kan inte fångas på en skärm.',
    },
    inquiry: 'Mät bildavstånd och bildstorlek för en lins vid olika föremålsavstånd och jämför med teorin.',
    assessment: 'Du visar att du kan området när du kan förklara bilder, förstoring och optiska instrument.',
  },

  'Ellära: växelström och elkraft': {
    figures: ['vaxelstrom','krets-ohm'],
    intro: [
      'I hemmet kommer elen som växelström med cirka 230 V och 50 Hz. Växelström gör det möjligt att transformera spänningen och transportera el med låga förluster.',
      'I det här kapitlet lär du dig om växelström, effekt, energi och elsäkerhet i hemmet.',
    ],
    parts: [
      {
        heading: 'Växelström',
        paragraphs: [
          'I växelström ändrar strömmen riktning periodiskt. Frekvensen 50 Hz betyder 50 perioder per sekund, och den effektiva spänningen 230 V är ett medelvärde för energin.',
          'Växelström används eftersom transformatorer bara fungerar med växlande fält. Därför kan spänningen höjas för transport och sänkas nära användaren.',
          'Växelström ändrar riktning med jämna mellanrum. I det svenska elnätet sker femtio sådana växlingar per sekund, vilket ger frekvensen 50 hertz.',
          'Spänningen varierar som en sinusvåg mellan ett positivt och ett negativt toppvärde. Effektivvärdet 230 volt motsvarar ett toppvärde på cirka 325 volt.',
          'Växelström valdes för elnätet eftersom spänningen lätt kan transformeras. Det gör det möjligt att transportera el med små förluster.',
          'Växelströmmen i ett hem är kopplad till samma fasnät som grannarna. Därför måste alla anslutningar ske så att fas och nolla aldrig blandas ihop.',
          'Trefasström används för större laster eftersom effekten blir jämnare och kablarna kan göras tunnare. Spisen och laddboxen för elbil är ofta trefasanslutna.',
          'Frekvensen hålls gemensamt i det europeiska nätet. Avvikelser i ett land fortplantar sig därför snabbt till grannländerna genom sammankopplade ledningar.',
        ],
      },
      {
        heading: 'Effekt och energi',
        paragraphs: [
          'Elektrisk effekt beräknas som spänning gånger ström. Energianvändning fås genom att multiplicera effekten med tiden och anges ofta i kilowattimmar.', 'Apparater med hög effekt kräver grövre ledningar och egna säkringar. Överbelastning ger värmeutveckling, vilket är den vanligaste orsaken till elbränder.',
          'Aktiv effekt är den del av effekten som utför arbete eller utvecklar värme. Vid motorer och andra induktiva laster tillkommer reaktiv effekt som inte gör nytta men belastar nätet.',
          'Energi mäts i kilowattimmar och är effekt gånger tid. En apparat på 1 000 watt som används en timme förbrukar en kilowattimme.',
          'Elräkningen bygger på förbrukad energi, inte på effekten i sig. Därför spelar både apparatens effekt och användningstiden roll.',
          'Elmätaren registrerar både förbrukad energi och, i vissa nät, effekttoppar. Höga toppar kan ge högre nätavgift eftersom de belastar nätet mer.',
          'En apparat som står i standby drar lite effekt men under lång tid. Sammanlagt kan standbyförbrukningen i ett hem motsvara flera hundra kilowattimmar per år.',
        ],
      },
      {
        heading: 'Elsäkerhet',
        paragraphs: [
          'Skyddsjord leder felström bort, och jordfelsbrytaren bryter strömmen vid jordfel. Säkringar skyddar mot överström men inte mot alla jordfel, därför behövs båda.',
          'Vatten och el är en farlig kombination eftersom vatten leder ström. Därför ska apparater inte användas med skadad sladd eller nära vatten utan skydd.',
          'Skyddsjord ger en säker väg för felströmmen om isolationen brister. Då löser jordfelsbrytaren ut innan någon hinner skadas.',
          'Vatten och el hör inte ihop eftersom vatten leder ström och minskar motståndet i kroppen. Därför finns särskilda regler för badrum och utomhusbruk.',
          'En vanlig säkring på tio ampere klarar cirka 2 300 watt vid 230 volt. Kopplas mer effekt på samma gren blir ledningen varm och säkringen löser ut.',
          'Jordfelsbrytaren jämför strömmen i fas och nolla. Skiljer de sig läcker ström någon annanstans, och brytaren löser ut inom några hundradels sekund.',
          'Kablar ska vara avsedda för den ström de belastas med. En tunn förlängningssladd till en värmefläkt blir varm och kan börja brinna.',
          'Vid arbete i elskåp ska strömmen alltid brytas och spänningslösheten kontrolleras. En spänningsprovare visar om anläggningen verkligen är spänningslös.',
        ],
      },
    ],
    concepts: [
      { term: 'växelström', text: 'Ström som periodiskt byter riktning.' },
      { term: 'frekvens', text: 'Antal perioder per sekund, i Sverige 50 Hz för elnätet.' },
      { term: 'skyddsjord', text: 'Ledning som leder felström till jord och skyddar mot elstötar.' },
      { term: 'jordfelsbrytare', text: 'Skydd som bryter strömmen vid jordfel.' },
      { term: 'kilowattimme', text: 'Energienhet som motsvarar 1 kW under 1 timme.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna elanvändning',
      steps: [
        { label: '1. Läs effekten', text: 'En apparat använder 1500 W.' },
        { label: '2. Läs tiden', text: 'Den är på 2 timmar.' },
        { label: '3. Beräkna energin', text: '1,5 kW · 2 h = 3,0 kWh.' },
        { label: '4. Beräkna strömmen', text: '1500 / 230 ≈ 6,5 A.' },
        { label: '5. Slutsats', text: 'Hög effekt ger hög ström och kräver rätt säkring.' },
      ],
    },
    connections: [
      'Ellära knyter ihop energi, säkerhet och samhällets elförsörjning och förklarar hemmetsteknik.',
      'Kapitlet förbereder arbetet med elektromagnetism och energisystem.',
    ],
    summary: [
      'Växelström gör transformering möjlig och används för att transportera el med låga förluster. Effekt är spänning gånger ström.',
      'Säkringar och jordfelsbrytare skyddar mot överbelastning och jordfel, och vatten ökar risken för elstötar.',
    ],
    exam: [
      'Kunna förklara vad växelström är.',
      'Kunna förklara varför växelström används i elnätet.',
      'Kunna beräkna effekt och energi.',
      'Kunna beräkna ström i en apparat.',
      'Kunna förklara skillnaden mellan säkring och jordfelsbrytare.',
      'Kunna resonera om elsäkerhet i hemmet.',
    ],
    process: {
      title: 'Beräkna effekt och energi i en elkraftskrets',
      steps: [
        { label: '1. Bestäm spänningen', text: 'Läs av nätets effektivvärde, 230 volt i svenska hem. Toppvärdet är cirka 1,41 gånger högre.' },
        { label: '2. Bestäm strömmen', text: 'Dividera effekten med spänningen för att få strömmen. Alternativt mäts strömmen med en tångamperemeter.' },
        { label: '3. Beräkna effekten', text: 'Multiplicera spänning och ström. Vid induktiva laster som motorer tillkommer en effektfaktor som sänker den aktiva effekten.' },
        { label: '4. Beräkna energin', text: 'Multiplicera effekten med tiden i timmar för att få kilowattimmar. Det är den enhet elräkningen bygger på.' },
        { label: '5. Kontrollera säkringen', text: 'Jämför strömmen med säkringens märkström. Flera apparater på samma gren kan tillsammans överstiga gränsen.' },
        { label: '6. Bedöm elsäkerheten', text: 'Kontrollera jordning, isolation och att utrustningen är avsedd för spänningen. Felaktig anslutning kan ge brand eller elchock.' },
      ],
      note: 'Växelström används i elnätet eftersom spänningen enkelt kan transformeras. Det minskar förlusterna vid överföring över långa avstånd.',
    },
    model: {
      title: 'Modell: effekt i växelströmskrets',
      formula: 'P = U · I        E = P · t        U(topp) = U(eff) · √2',
      symbols: [
        { symbol: 'U', meaning: 'spänning i volt, angiven som effektivvärde' },
        { symbol: 'I', meaning: 'ström i ampere, angiven som effektivvärde' },
        { symbol: 'P', meaning: 'aktiv effekt i watt' },
        { symbol: 'cos φ', meaning: 'effektfaktor, som anger hur stor del av effekten som är aktiv' },
      ],
      note: 'Effektivvärdet är det likströmsvärde som ger samma värmeutveckling i ett motstånd. Därför anges nätets 230 volt som effektivvärde.',
    },
    misconceptions: [
      { myth: 'Växelström är farligare än likström vid samma spänning.', correction: 'Vid låga spänningar kan likström vara minst lika farlig eftersom den ger ihållande muskelkramp. Risken beror på spänning, strömväg och tid.' },
      { myth: 'En apparat drar alltid sin märkeffekt.', correction: 'Märkeffekten gäller vid full belastning. En dammsugare drar mindre effekt när den går lätt och en laptop betydligt mindre vid viloläge.' },
      { myth: 'Säkringen skyddar mot elchock.', correction: 'Säkringen skyddar ledningarna mot överhettning. Personskydd kräver jordfelsbrytare och skyddsjord.' },
      { myth: 'Hög spänning i ledningarna är farlig för hushållen.', correction: 'Spänningen transformeras ned innan den når hemmen. Den höga spänningen finns bara i transmissionsnätet, väl avskärmad.' },
    ],

    pitfall: {
      myth: 'Att 230 V är ett fast värde hela tiden och att en säkring skyddar mot alla elolyckor.',
      correction: '230 V är ett effektivvärde som varierar, och säkringen skyddar inte mot jordfel.',
    },
    inquiry: 'Mät effekten för olika apparater och beräkna kostnaden för en veckas användning.',
    assessment: 'Du visar att du kan området när du kan förklara växelström, effekt och elsäkerhet.',
  },

  'Elektromagnetism och induktion': {
    figures: ['magnetfalt'],
    intro: [
      'Elektricitet och magnetism är två sidor av samma fenomen. En ström skapar ett magnetfält, och ett föränderligt magnetfält kan skapa en spänning.',
      'I det här kapitlet lär du dig om induktion, transformatorer och hur el produceras i generatorer.',
    ],
    parts: [
      {
        heading: 'Induktion',
        paragraphs: [
          'När en magnet rör sig i en spole ändras magnetflödet och en spänning induceras. Även en spole som rör sig i ett magnetfält ger induktion, vilket är grunden för generatorer.',
          'Spänningen blir större med fler varv, starkare magnet och snabbare förändring. Riktningen bestäms av rörelseriktningen, vilket gör att växelström uppstår när spolen roterar.',
          'Induktion uppstår när det magnetiska flödet genom en spole ändras. Spänningen finns bara medan förändringen pågår.',
          'Ju fler varv spolen har och ju snabbare fältet ändras, desto högre blir den inducerade spänningen. Det förklarar varför generatorer arbetar med många varv.',
          'Lenz lag säger att den inducerade strömmen motverkar förändringen. Därför känns en generator tyngre att vrida ju mer ström som tas ut.',
          'En generator i ett vindkraftverk roterar med varierande varvtal beroende på vinden. Elektroniken anpassar sedan spänning och frekvens till nätets krav.',
          'Vid regenerativ bromsning i en elbil används motorn som generator. Rörelseenergi omvandlas till el som laddar batteriet, och bilen bromsas samtidigt.',
        ],
      },
      {
        heading: 'Transformatorer',
        paragraphs: [
          'En transformator har två spolar på en gemensam kärna. Växelström i den ena spolen ger ett föränderligt fält som inducerar spänning i den andra.',
          'Förhållandet mellan varven bestämmer spänningsändringen. Vid upptransformering minskar strömmen, och effekten bevaras bortsett från förluster i värme.',
          'En transformator har två spolar på en gemensam järnkärna. Växelströmmen i primärspolen skapar ett ändrat flöde som inducerar spänning i sekundärspolen.',
          'Förhållandet mellan spänningarna är lika med förhållandet mellan antalet varv. Fler varv på sekundärsidan ger högre spänning.',
          'Transformationen sker i flera steg mellan kraftverk och hem. Spänningen höjs för transport och sänks sedan i lokala nätstationer.',
          'En transformator kan inte lagra energi och svarar direkt på ändringar i belastningen. Därför följer sekundärsidan primärsidans växlingar momentant.',
          'Höga spänningar i transmissionsnätet kräver stora avstånd till mark och byggnader. Det är en av anledningarna till att kraftledningar blir omdiskuterade lokalt.',
          'En transformator märks med effekt och spänningar, inte med energi. Överbelastas den blir lindningarna för varma och isolationen kan skadas.',
        ],
      },
      {
        heading: 'Tillämpningar',
        paragraphs: [
          'Höga spänningar i överföringsledningar minskar strömmen och därmed energiförlusterna. Därför transformeras elen upp vid kraftverket och ned nära användaren.',
          'Induktion används också i induktionshällar, trådlös laddning och elmotorer. Tekniken bygger på samma princip men är anpassad för olika frekvenser och effekter.',
          'Induktionsplattor värmer kärlet med virvelströmmar i bottnen. Förlusterna blir små eftersom glasytan inte värms direkt.',
          'Trådlös laddning bygger på samma princip som en transformator med delad kärna. Energin överförs genom ett magnetfält över ett litet avstånd.',
          'Metallsökare använder en spole som ändrar sitt magnetfält. När metall kommer nära ändras induktansen och sökaren ger signal.',
          'I en högtalare driver en spole i ett magnetfält en kon som sätter luften i rörelse. Växelströmmen genom spolen ger den rörelse som blir ljud.',
          'Magnetisk inneslutning används i fusionsforskning för att hålla det heta plasmat borta från väggarna. Starka magnetfält ersätter där den behållare som saknas.',
          'I en induktionshäll skapas virvelströmmar i kastrullens botten. Kärlet blir varmt medan glasytan förblir sval, vilket ger små förluster.',
        ],
      },
    ],
    concepts: [
      { term: 'induktion', text: 'När en ändring i magnetfält ger upphov till en elektrisk spänning.' },
      { term: 'generator', text: 'Anordning som omvandlar rörelseenergi till el genom induktion.' },
      { term: 'transformator', text: 'Anordning som ändrar spänningens storlek med hjälp av två spolar.' },
      { term: 'växelström', text: 'Ström som periodiskt ändrar riktning.' },
      { term: 'överföringsförlust', text: 'Energi som försvinner som värme i ledningar vid transport av el.' },
    ],
    example: {
      title: 'Genomfört exempel: transformera spänning',
      steps: [
        { label: '1. Läs varven', text: 'Primärspolen har 100 varv och sekundärspolen 1000 varv.' },
        { label: '2. Beräkna förhållandet', text: '1000 / 100 = 10 gånger.' },
        { label: '3. Bestäm spänningen', text: '12 V blir 120 V.' },
        { label: '4. Bestäm strömmen', text: 'Strömmen blir en tiondel om effekten bevaras.' },
        { label: '5. Slutsats', text: 'Högre spänning ger lägre ström vid samma effekt.' },
      ],
    },
    connections: [
      'Elektromagnetism knyter ihop elproduktion med teknik och samhällets energiförsörjning.',
      'Kapitlet förbereder arbetet med energisystem och hållbar elförsörjning.',
    ],
    summary: [
      'Induktion uppstår när magnetflödet genom en spole ändras, och generatorer omvandlar rörelse till el.',
      'Transformatorer ändrar spänning och ström, vilket minskar förlusterna vid överföring.',
    ],
    exam: [
      'Kunna förklara vad induktion är.',
      'Kunna förklara hur en generator fungerar.',
      'Kunna förklara varför en transformator behöver växelström.',
      'Kunna beräkna spänning från varvförhållandet.',
      'Kunna förklara varför hög spänning minskar förluster.',
      'Kunna ge två tillämpningar av induktion.',
    ],
    process: {
      title: 'Förklara induktion och transformering',
      steps: [
        { label: '1. Identifiera fältet', text: 'Bestäm var magnetfältet kommer från och hur det går genom spolen. Fältets riktning och styrka avgör flödet.' },
        { label: '2. Bestäm förändringen', text: 'Avgör om flödet ändras genom rörelse, rotation eller ändrad ström. Utan förändring induceras ingen spänning.' },
        { label: '3. Beräkna den inducerade spänningen', text: 'Använd att spänningen är proportionell mot antalet varv och mot hur snabbt flödet ändras.' },
        { label: '4. Bestäm riktningen', text: 'Använd Lenz lag: den inducerade strömmen motverkar den förändring som skapade den. Riktningen blir därför motsatt rörelsen.' },
        { label: '5. Analysera transformatorn', text: 'Jämför antalet varv i primär och sekundär spole. Spänningsförhållandet är lika med varvtalsförhållandet.' },
        { label: '6. Bedöm förlusterna', text: 'Verkliga transformatorer har förluster i järnkärna och lindningar. Verkningsgraden är hög men aldrig hundra procent.' },
      ],
      note: 'En transformator fungerar bara med växelström, eftersom fältet måste ändras för att inducera en spänning i sekundärspolen.',
    },
    model: {
      title: 'Modell: induktion och transformator',
      formula: 'U(ind) = −N · ΔΦ / Δt        U₁ / U₂ = N₁ / N₂',
      symbols: [
        { symbol: 'N', meaning: 'antal lindningsvarv i spolen' },
        { symbol: 'Φ', meaning: 'magnetiskt flöde genom spolen i weber' },
        { symbol: 'U₁ / U₂', meaning: 'spänning i primär- respektive sekundärspole' },
        { symbol: 'N₁ / N₂', meaning: 'antal varv i primär- respektive sekundärspole' },
      ],
      note: 'Vid transformering gäller att effekten är nästan oförändrad. Höjs spänningen sjunker strömmen i samma proportion.',
    },
    misconceptions: [
      { myth: 'En transformator kan höja effekten.', correction: 'Transformatorn ändrar spänning och ström men inte effekten. Högre spänning ger lägre ström, och effekten är i stort sett oförändrad.' },
      { myth: 'Induktion kräver en permanent magnet.', correction: 'Det som krävs är ett ändrat magnetiskt flöde. Det kan skapas av en elektromagnet, en rörlig spole eller en växlande ström.' },
      { myth: 'Generatorer skapar energi ur ingenting.', correction: 'Generatorn omvandlar rörelseenergi till el. Energin kommer från vatten, vind eller ånga som driver rotationen.' },
      { myth: 'Magnetfältet från en spole finns bara inuti spolen.', correction: 'Fältet finns både inuti och utanför spolen. Utanför är det svagare men kan användas, som i en transformator eller en induktionsplatta.' },
    ],

    pitfall: {
      myth: 'Att en transformator kan höja effekten och att induktion kräver en permanent magnet som rör sig.',
      correction: 'Effekten bevaras bortsett från förluster, och det är förändringen i magnetfältet som ger induktion.',
    },
    inquiry: 'Bygg en enkel generator med spole och magnet och undersök hur spänningen beror på varvtalet.',
    assessment: 'Du visar att du kan området när du kan förklara induktion och transformatorns funktion.',
  },

  'Kärnfysik och strålning – fördjupning': {
    figures: ['halveringstid','atom-skal'],
    intro: [
      'Atomkärnan hålls samman av stark växelverkan, som övervinner den elektriska repulsionen mellan protonerna. Vissa kärnor är instabila och sönderfaller.',
      'I det här kapitlet lär du dig om sönderfall, massdefekt, fission och fusion och hur strålning används och skyddas emot.',
    ],
    parts: [
      {
        heading: 'Sönderfall och strålning',
        paragraphs: [
          'Vid alfasönderfall avges en heliumkärna, vid betasönderfall omvandlas en neutron till proton och en elektron avges, och vid gammasönderfall avges energi som strålning.',
          'Varje isotop har en karakteristisk halveringstid, och aktiviteten mäts i becquerel. Dosen i sievert tar hänsyn till strålningens biologiska effekt, inte bara mängden.',
          'Vid alfasönderfall lämnar en heliumkärna moderkärnan. Masstalet minskar med fyra och laddningstalet med två, vilket ger ett nytt grundämne.',
          'Vid betasönderfall omvandlas en neutron till en proton eller tvärtom. Masstalet behålls men grundämnet ändras eftersom laddningstalet ändras.',
          'Gammastrålning är överskottsenergi från en exciterad kärna. Den ändrar inte grundämnet utan avges när kärnan går till ett lägre energitillstånd.',
          'Radioaktiva ämnen används som spårämnen i medicin och teknik. Kort halveringstid är en fördel eftersom aktiviteten avtar snabbt efter undersökningen.',
          'Strålningsdos mäts i sievert och anger den biologiska effekten. En röntgenundersökning ger en liten dos jämfört med den naturliga bakgrundsstrålningen under ett år.',
        ],
      },
      {
        heading: 'Massdefekt och bindningsenergi',
        paragraphs: [
          'En kärna väger mindre än summan av sina beståndsdelar, och skillnaden kallas massdefekt. Den motsvarar den energi som frigörs när kärnan bildas, enligt sambandet mellan massa och energi.', 'Bindningsenergin per nukleon är högst för medeltunga kärnor. Därför kan både fission av tunga kärnor och fusion av lätta kärnor frigöra energi.',
          'Massan av en kärna är mindre än summan av dess beståndsdelar. Skillnaden kallas massdefekt och motsvarar den energi som binder kärnan samman.',
          'Bindningsenergin per nukleon anger hur hårt kärnan hålls samman. Ju högre värde, desto stabilare kärna.',
          'Kurvan över bindningsenergi har maximum kring järn. Det förklarar varför både mycket lätta och mycket tunga kärnor kan frigöra energi genom kärnreaktioner.',
          'Massdefekten är liten men ger stor energi eftersom den multipliceras med ljusets hastighet i kvadrat. Några gram massa motsvarar enorma energimängder.',
          'Bindningsenergin förklarar varför stjärnor kan lysa i miljarder år. Fusion i solens inre omvandlar väte till helium och frigör energi vid varje reaktion.',
        ],
      },
      {
        heading: 'Fission, fusion och risker',
        paragraphs: [
          'I kärnkraft delas tunga kärnor i en kedjereaktion som kontrolleras av styrstavar och moderator. I fusion förenas lätta kärnor och kräver mycket hög temperatur, vilket ännu är svårt att utnyttja kommersiellt.',
          'Risker handlar om radioaktivt avfall, olyckor och spridning av material. Samtidigt används strålning i cancerbehandling och diagnostik, där nyttan ofta är stor men dosen måste begränsas.',
          'Vid fission klyvs en tung kärna av en neutron och frigör energi samt nya neutroner. Kedjereaktionen hålls i schack av styrstavar i reaktorn.',
          'Vid fusion smälter lätta kärnor samman och frigör energi. Processen kräver mycket hög temperatur eftersom kärnorna måste övervinna sin elektriska repulsion.',
          'Risker med kärnteknik omfattar olyckor, spridning av material och långlivat avfall. Därför finns internationella avtal och tillsyn.',
          'Kylningen är avgörande för säkerheten i ett kärnkraftverk. Stannar kylningen kan bränslet överhettas även efter att reaktorn stängts av, eftersom restvärme bildas.',
          'Slutförvaring av använt kärnbränsle kräver att materialet isoleras från grundvatten i hundratusentals år. Därför används flera barriärer av koppar och lera.',
        ],
      },
    ],
    concepts: [
      { term: 'halveringstid', text: 'Tiden det tar för hälften av en mängd instabila kärnor att sönderfalla.' },
      { term: 'aktivitet', text: 'Antal sönderfall per sekund, mätt i becquerel.' },
      { term: 'massdefekt', text: 'Skillnaden mellan en kärnas massa och summan av dess beståndsdelar.' },
      { term: 'fission', text: 'När en tung kärna delas i lättare kärnor.' },
      { term: 'fusion', text: 'När lätta kärnor förenas till en tyngre kärna.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna aktivitet',
      steps: [
        { label: '1. Läs halveringstiden', text: 'Ett prov har 8,0 dygns halveringstid.' },
        { label: '2. Bestäm mängden', text: 'Efter 24 dygn har tre halveringar skett.' },
        { label: '3. Beräkna andelen', text: '1/2³ = 1/8 av den ursprungliga mängden återstår.' },
        { label: '4. Jämför aktivitet', text: 'Aktiviteten har minskat till en åttondel.' },
        { label: '5. Slutsats', text: 'Aktiviteten avtar exponentiellt med tiden.' },
      ],
    },
    connections: [
      'Kärnfysik knyter ihop atommodeller med energi, medicin och riskbedömning i samhället.',
      'Kapitlet förbereder arbetet med energisystem och samhällsdebatt om kärnkraft.',
    ],
    summary: [
      'Instabila kärnor sönderfaller med karakteristisk halveringstid, och dosen mäts i sievert eftersom strålningens biologiska effekt varierar.',
      'Massdefekt förklarar kärnenergi, och både fission och fusion frigör energi. Risker måste vägas mot nytta.',
    ],
    exam: [
      'Kunna beskriva tre sönderfallstyper.',
      'Kunna skilja på aktivitet och dos.',
      'Kunna beräkna återstående mängd efter halveringstider.',
      'Kunna förklara vad massdefekt innebär.',
      'Kunna skilja på fission och fusion.',
      'Kunna resonera om risker och nytta med strålning.',
    ],
    process: {
      title: 'Analysera ett kärnfysikaliskt sönderfall',
      steps: [
        { label: '1. Skriv reaktionen', text: 'Utgå från moderkärnan och ange vilken partikel som sänds ut. Massa- och laddningstal ska bevaras.' },
        { label: '2. Bestäm strålningstypen', text: 'Alfasönderfall minskar masstalet med fyra och laddningstalet med två. Betaändring ändrar laddningstalet men behåller masstalet.' },
        { label: '3. Beräkna massdefekten', text: 'Jämför massan före och efter reaktionen. Skillnaden omvandlas till energi enligt E = m · c².' },
        { label: '4. Beräkna energin', text: 'Multiplicera massdefekten i kilogram med ljusets hastighet i kvadrat. Resultatet blir i joule, men anges ofta i elektronvolt.' },
        { label: '5. Bedöm bindningsenergin', text: 'Jämför bindningsenergi per nukleon mellan olika kärnor. Högst värde ligger kring järn, vilket förklarar både fission och fusion.' },
        { label: '6. Värdera risken', text: 'Väg strålningstyp, aktivitet och exponeringstid mot nyttan. Redovisa både nytta och risk i slutsatsen.' },
      ],
      note: 'Bindningsenergin per nukleon är störst för kärnor kring järn. Lättare kärnor frigör energi genom fusion och tyngre genom fission.',
    },
    model: {
      title: 'Modell: massdefekt och sönderfall',
      formula: 'E = Δm · c²        N = N₀ · (1/2)^(t/T)',
      symbols: [
        { symbol: 'Δm', meaning: 'massdefekten i kilogram' },
        { symbol: 'c', meaning: 'ljusets hastighet, 3,0 · 10⁸ meter per sekund' },
        { symbol: 'T', meaning: 'halveringstiden för isotopen' },
        { symbol: 'eV', meaning: 'elektronvolt, energienhet som passar för atomära processer' },
      ],
      note: 'En liten massdefekt ger stor energi eftersom ljusets hastighet i kvadrat är ett mycket stort tal. Det förklarar kärnenergins storlek.',
    },
    misconceptions: [
      { myth: 'Kärnkraftverk kan explodera som en atombomb.', correction: 'Bränslet i ett kärnkraftverk är för lågt anrikat för en kärnexplosion. Risken är i stället överhettning och utsläpp av radioaktiva ämnen.' },
      { myth: 'Fusion är lätt att åstadkomma eftersom solen gör det hela tiden.', correction: 'Solen har enormt tryck och gravitation som håller plasma samman. På jorden krävs extrem temperatur och inneslutning, vilket är tekniskt svårt.' },
      { myth: 'Allt kärnavfall är farligt för alltid.', correction: 'Farligheten avtar med halveringstiderna och skiljer sig mellan isotoper. En del avfall är farligt i hundratusentals år, annat sönderfaller snabbare.' },
      { myth: 'Strålning från kärnkraft är den största strålkällan för människor.', correction: 'Bakgrundsstrålning från mark, radon och medicinsk diagnostik ger normalt större dos än kärnkraftens normaldrift.' },
    ],

    pitfall: {
      myth: 'Att all strålning är livsfarlig och att kärnkraft inte ger några utsläpp alls under hela kedjan.',
      correction: 'Strålning används medicinskt i kontrollerade doser, och kärnkraftens kedja har påverkan vid utvinning och avfall.',
    },
    inquiry: 'Modellera sönderfall med tärningar och jämför kurvan med halveringstidens innebörd.',
    assessment: 'Du visar att du kan området när du kan förklara kärnfysik och bedöma strålningens risker.',
  },

  'Energisystem och samhällets elförsörjning': {
    figures: ['energikallor'],
    intro: [
      'Ett elsystem måste hela tiden balansera produktion och förbrukning. Olika kraftslag bidrar med olika egenskaper, och lagring samt överföring avgör hur väl systemet fungerar.',
      'I det här kapitlet lär du dig analysera ett energisystem och bedöma åtgärder för ökad hållbarhet.',
    ],
    parts: [
      {
        heading: 'Produktion och balans',
        paragraphs: [
          'Vind och sol ger variabel effekt, medan vattenkraft och gasturbiner kan regleras snabbt. Balansen upprätthålls genom att produktionsplanering följer förbrukningens variationer.',
          'Frekvensen i nätet är en indikator på balansen: sjunker den produceras för lite el. Därför är frekvensreglering en central uppgift i elsystemet.',
          'Elsystemet måste hela tiden producera lika mycket som det förbrukas. Balansen hålls genom att reglera produktionen mot förbrukningen sekund för sekund.',
          'Nätfrekvensen fungerar som ett mått på balansen. Sjunker frekvensen under 50 hertz betyder det att förbrukningen är större än produktionen.',
          'Olika kraftslag har olika snabbhet i regleringen. Vattenkraft kan ändras på sekunder, medan kärnkraft kräver timmar för större ändringar.',
          'Reservkraft hålls tillgänglig för att snabbt kunna startas vid bortfall. Den används sällan men är avgörande för driftsäkerheten vid till exempel ett kraftverkshaveri.',
          'Vid mycket kallt väder ökar både elbehovet och risken för driftstörningar. Då blir marginalerna i systemet viktigare än under normala dagar.',
        ],
      },
      {
        heading: 'Lagring och överföring',
        paragraphs: [
          'Lagring kan ske i batterier, pumpkraftverk och som värme. Kapacitet, kostnad och verkningsgrad skiljer sig stort mellan teknologierna.', 'Överföringskapaciteten begränsar hur el kan flyttas mellan regioner. Därför kan lokala skillnader i produktion och förbrukning kräva utbyggd nätdrift.',
          'Batterier lämpar sig för korta effekttoppar och frekvensreglering. Kapaciteten räcker för timmar, inte för veckor eller säsonger.',
          'Pumpkraft lagrar energi genom att pumpa vatten till en högre bassäng. När elen behövs får vattnet driva turbiner nedåt igen.',
          'Överföringskapaciteten mellan regioner avgör hur väl överskott och underskott kan utjämnas. Begränsad kapacitet ger lokala prisskillnader.',
          'Ett batteri kan svara på ändringar inom millisekunder och används därför för frekvensreglering. Kapaciteten är begränsad men effekten kan vara mycket hög.',
          'Vätgas kan lagra energi över lång tid men har låg verkningsgrad eftersom energi förloras vid varje omvandling. Därför används den främst där andra alternativ saknas.',
          'Ett smart elnät kan flytta förbrukning till tider med god tillgång. Elbilar och värmepumpar kan då laddas eller köras när belastningen är låg.',
        ],
      },
      {
        heading: 'Hållbarhet och mål',
        paragraphs: [
          'Bedömning av ett energisystem omfattar utsläpp, markanvändning, materialbehov och sociala faktorer. Livscykelanalys används för att jämföra hela kedjan från utvinning till avfall.',
          'Effektivisering minskar behovet av ny produktion och är ofta den snabbaste åtgärden. Kombinationen av effektivisering, förnybar produktion och lagring ger robustare system.',
          'Sveriges elproduktion är till stor del fossilfri, men transporterna använder fortfarande fossila bränslen. Därför är elektrifiering av transporter en viktig del av omställningen.',
          'Hållbarhet omfattar ekologiska, ekonomiska och sociala aspekter. En lösning som är miljömässigt bra men oöverkomligt dyr blir svår att genomföra.',
          'Uppföljning sker med indikatorer som utsläpp, andel förnybar energi och effektbalans. Målen följs upp över tid och justeras när kunskapen ökar.',
          'Elanvändningen förväntas öka när transporter och industri elektrifieras. Det ställer krav på både produktion och ett starkare nät.',
          'Lokal produktion kan avlasta nätet men räcker sällan för hela behovet. Kombinationen av lokal och central produktion ger robustare försörjning.',
          'Beslut om utbyggnad kräver avvägning mellan lokala intrång och global nytta. Därför prövas både miljöpåverkan och samhällsintresse innan tillstånd ges.',
        ],
      },
    ],
    concepts: [
      { term: 'reglerkraft', text: 'Produktion som snabbt kan ökas eller minskas för att balansera elnätet.' },
      { term: 'lagring', text: 'Att spara energi för senare användning, till exempel i batterier.' },
      { term: 'frekvensreglering', text: 'Att hålla elnätets frekvens stabil genom att balansera produktion och förbrukning.' },
      { term: 'överföringskapacitet', text: 'Hur mycket el som kan transporteras i ett nät.' },
      { term: 'effektivisering', text: 'Att utföra samma nytta med mindre energi.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en åtgärd i elsystemet',
      steps: [
        { label: '1. Bestäm problemet', text: 'Variabel vindkraft ger obalans vissa timmar.' },
        { label: '2. Föreslå åtgärd', text: 'Batterilagring och flexibel förbrukning.' },
        { label: '3. Beräkna nytta', text: 'Hur mycket obalans kan hanteras?' },
        { label: '4. Bedöm kostnad', text: 'Investering, livslängd och förluster.' },
        { label: '5. Slutsats', text: 'Åtgärden bedöms över hela systemet och följs upp.' },
      ],
    },
    connections: [
      'Energisystem knyter ihop fysik, teknik och samhällsekonomi och ger underlag för energi- och klimatpolitik.',
      'Kapitlet förbereder arbetet med hållbar utveckling och tekniska system.',
    ],
    summary: [
      'Elsystemet kräver ständig balans mellan produktion och förbrukning, och reglerkraft samt lagring hanterar variationer.',
      'Hållbarhetsbedömning omfattar hela livscykeln, och effektivisering är ofta den snabbaste åtgärden.',
    ],
    exam: [
      'Kunna förklara varför produktion och förbrukning måste balansera.',
      'Kunna ge exempel på reglerkraft.',
      'Kunna beskriva tre lagringsformer.',
      'Kunna förklara varför överföringskapacitet spelar roll.',
      'Kunna ge exempel på effektivisering.',
      'Kunna resonera om målkonflikter i energisystemet.',
    ],
    process: {
      title: 'Analysera elsystemets balans',
      steps: [
        { label: '1. Bestäm efterfrågan', text: 'Ta reda på hur förbrukningen varierar över dygnet och året. Topparna styr hur mycket produktionskapacitet som behövs.' },
        { label: '2. Förteckna produktionen', text: 'Lista vilka kraftslag som finns och hur snabbt de kan regleras. Vattenkraft och gasturbiner kan ändras fort, kärnkraft långsamt.' },
        { label: '3. Beräkna effektbalansen', text: 'Jämför produktion och förbrukning i varje ögonblick. Differensen måste hela tiden vara nära noll för att frekvensen ska hållas vid 50 hertz.' },
        { label: '4. Bedöm överföringen', text: 'Kontrollera om nätet kan föra el från områden med överskott till områden med underskott. Flaskhalsar ger lokala prisskillnader.' },
        { label: '5. Värdera lagring', text: 'Jämför lagringsalternativ som batterier, pumpkraft och vätgas. Valet beror på om lagringen ska vara kort eller lång.' },
        { label: '6. Bedöm hållbarheten', text: 'Väg in utsläpp, resursanvändning och påverkan på naturen över hela livscykeln. Slutsatsen ska redovisa både fördelar och begränsningar.' },
      ],
      note: 'Elsystemet måste vara i balans i varje sekund, till skillnad från de flesta andra varusystem där lager kan jämna ut skillnader.',
    },
    model: {
      title: 'Modell: effektbalans i elsystemet',
      formula: 'P(produktion) = P(förbrukning) + P(förlust)        f = 50 Hz',
      symbols: [
        { symbol: 'P(produktion)', meaning: 'summan av alla kraftverks inmatade effekt' },
        { symbol: 'P(förbrukning)', meaning: 'den effekt som användarna tar ut' },
        { symbol: 'P(förlust)', meaning: 'förluster i överföring och transformering' },
        { symbol: 'f', meaning: 'nätfrekvensen, som i Europa ska vara 50 hertz' },
      ],
      note: 'Ökar förbrukningen mer än produktionen sjunker frekvensen. Därför används frekvensen som mått på om balansen är god.',
    },
    misconceptions: [
      { myth: 'El kan lagras i elnätet i stor skala.', correction: 'Elnätet transporterar el men lagrar mycket lite energi. Lagring kräver batterier, pumpkraft eller andra system.' },
      { myth: 'Ett elöverskott kan sparas till nästa år.', correction: 'Överskott måste användas eller lagras i någon form. Lagring över säsonger är möjlig men dyr och begränsad.' },
      { myth: 'Sveriges elnät klarar vilken utbyggnad som helst.', correction: 'Nätet har begränsad överföringskapacitet. Nya anslutningar kan behöva vänta på förstärkning av ledningar och stationer.' },
      { myth: 'Mer förnybar el löser alla klimatproblem.', correction: 'Elproduktionen är bara en del av utsläppen. Transporter, industri och jordbruk behöver också ställas om.' },
    ],

    pitfall: {
      myth: 'Att el kan lagras i nätet utan lagringsteknik och att ett kraftslag kan bedömas enbart efter utsläpp vid drift.',
      correction: 'El måste lagras eller balanseras i realtid, och bedömningen kräver hela livscykeln.',
    },
    inquiry: 'Jämför två elproduktionssystem med avseende på utsläpp, reglerförmåga och kostnad.',
    assessment: 'Du visar att du kan området när du kan analysera energisystem och bedöma åtgärder.',
  },

  'Fysikens metoder och modeller': {
    figures: ['matning-osakerhet','graf-samband'],
    intro: [
      'Fysikens kunskap bygger på mätningar, modeller och prövning av hypoteser. En modell är en förenkling som ska beskriva det väsentliga i ett system.',
      'I det här kapitlet lär du dig planera undersökningar, analysera mätosäkerhet och granska modellers giltighet.',
    ],
    parts: [
      {
        heading: 'Undersökningens uppbyggnad',
        paragraphs: [
          'En undersökning börjar med undersökningsbara frågor och en hypotes. Sedan väljs variabler, metod och antal mätningar så att resultatet kan besvara frågan.',
          'Kontrollvariabler hålls konstanta, och mätningar upprepas för att minska slumpens inverkan. Utan denna struktur går det inte att avgöra vad som orsakade resultatet.',
          'En undersökning börjar med en fråga som går att besvara med mätningar. Frågan styr vilken utrustning och vilka storheter som behövs.',
          'En hypotes ska vara prövbar och bygga på kunskap, inte på en lös gissning. Den formuleras så att resultatet kan visa att den är fel.',
          'Bara en faktor varieras i taget medan övriga hålls konstanta. Annars går det inte att avgöra vilken faktor som orsakade förändringen.',
          'En kontrollmätning utan den varierade faktorn visar vad som händer annars. Utan den kan en förändring felaktigt tillskrivas försöket.',
          'Mätningar ska dokumenteras direkt och inte skrivas ned ur minnet i efterhand. Minnesfel är en vanlig orsak till fel i elevrapporter.',
        ],
      },
      {
        heading: 'Mätosäkerhet och analys',
        paragraphs: [
          'Rapporter ska redovisa mätosäkerhet med spridning, instrumentets noggrannhet och antal gällande siffror. Resultatet avrundas så att det inte ser mer exakt ut än mätningen tillåter.', 'Grafisk analys används för att hitta samband: linjär anpassning ger lutning och skärningspunkt, och avvikelser kan visa på systematiska fel.',
          'Osäkerheten består av instrumentets noggrannhet, avläsningen och spridningen mellan upprepade mätningar. Den ska anges tillsammans med resultatet.',
          'Ett resultat avrundas till samma decimal som osäkerheten. Fler siffror ger ett falskt intryck av precision.',
          'Vid jämförelse av två mätningar måste skillnaden vara större än osäkerheten för att slutsatsen ska vara hållbar. Annars krävs fler mätningar.',
          'Vid upprepade mätningar används spridningen som mått på slumpfelets storlek. En stor spridning kräver fler mätningar för att medelvärdet ska bli tillförlitligt.',
          'En graf kan dölja spridning om bara medelvärden ritas ut. Därför bör osäkerheten visas med felstaplar när det är möjligt.',
          'Vid beräkningar bör värden inte avrundas i mellanleden. Avrundning görs först när slutresultatet anges, annars kan felet växa.',
        ],
      },
      {
        heading: 'Modeller och källkritik',
        paragraphs: [
          'Modeller har ett giltighetsområde och bygger på antaganden som måste redovisas. Partikelmodellen fungerar för gaser men inte för att beskriva kvantfenomen.', 'Källkritik innebär att granska mätmetoder, urval och intressen bakom informationen. Det behövs både i skolarbeten och när fysik används i samhällsdebatten.',
          'En modell är en förenkling som beskriver det viktigaste i ett system. Vilka detaljer som utelämnas beror på vad modellen ska användas till.',
          'Modellens giltighetsområde anger inom vilka gränser den ger tillförlitliga svar. Utanför området kan den ge resultat som strider mot verkligheten.',
          'Källkritik innebär att granska vem som står bakom uppgifterna, vilka mätningar som ligger till grund och om slutsatsen är rimlig. Även övertygande diagram kan bygga på svagt underlag.',
          'Simuleringar bygger på matematiska modeller och kan hantera system som är för komplexa för att räkna på för hand. Resultatet är ändå beroende av modellens antaganden.',
          'När två modeller ger olika svar är det ofta antagandena som skiljer. Genom att jämföra dem kan svaga punkter i resonemanget hittas.',
          'En modell kan förfinas genom att lägga till fler faktorer, men då ökar också komplexiteten. Det gäller att hitta en nivå som ger svar med rimlig arbetsinsats.',
        ],
      },
    ],
    concepts: [
      { term: 'hypotes', text: 'Prövbar förutsägelse om resultatet av en undersökning.' },
      { term: 'kontrollvariabel', text: 'Faktor som hålls konstant för att slutsatsen ska bli entydig.' },
      { term: 'mätosäkerhet', text: 'Den osäkerhet som finns i varje mätvärde.' },
      { term: 'giltighetsområde', text: 'Det område där en modell ger tillförlitliga resultat.' },
      { term: 'källkritik', text: 'Att granska informationens ursprung, metod och rimlighet.' },
    ],
    example: {
      title: 'Genomfört exempel: granska en mätning',
      steps: [
        { label: '1. Läs metoden', text: 'Tio mätningar gjordes med samma instrument.' },
        { label: '2. Beräkna medelvärde', text: 'Medelvärdet är 4,82 enheter.' },
        { label: '3. Beräkna spridning', text: 'Värdena varierar mellan 4,7 och 4,9.' },
        { label: '4. Bedöm noggrannhet', text: 'Resultatet anges som 4,8 enheter.' },
        { label: '5. Slutsats', text: 'Osäkerheten begränsar hur många siffror som är rimliga.' },
      ],
    },
    connections: [
      'Metodkunskap gäller alla fysikområden och knyter ihop laborationer med källkritik i samhällsdebatten.',
      'Kapitlet förbereder gymnasiet och avslutar grundskolans fysik.',
    ],
    summary: [
      'Undersökningar kräver fråga, hypotes och kontroll av variabler. Mätosäkerhet styr hur resultatet anges.',
      'Modeller har giltighetsområde och antaganden, och källkritik krävs för att bedöma information.',
    ],
    exam: [
      'Kunna formulera en undersökningsbar fråga.',
      'Kunna förklara varför kontrollvariabler behövs.',
      'Kunna ange resultat med rimligt antal siffror.',
      'Kunna tolka en graf med anpassad linje.',
      'Kunna förklara vad giltighetsområde innebär.',
      'Kunna granska en källa kritiskt.',
    ],
    process: {
      title: 'Genomför en undersökning och granska resultatet',
      steps: [
        { label: '1. Formulera en prövbar fråga', text: 'Skriv frågan så att den kan besvaras med mätningar. Bestäm vilka storheter som ska varieras och mätas.' },
        { label: '2. Ställ upp hypotes', text: 'Utgå från en modell eller tidigare resultat och förutsäg vad som ska hända. Hypotesen ska kunna motbevisas.' },
        { label: '3. Planera mätningarna', text: 'Välj utrustning med lämplig noggrannhet och bestäm antal upprepningar. Variera bara en faktor i taget.' },
        { label: '4. Bearbeta data', text: 'Beräkna medelvärde och spridning. Rita diagram med beteckningar och enheter på axlarna.' },
        { label: '5. Analysera osäkerheten', text: 'Bedöm hur stor osäkerheten är och om skillnaden mellan mätningarna är större än den. En skillnad mindre än osäkerheten är inte säker.' },
        { label: '6. Granska modellen', text: 'Jämför resultatet med modellens förutsägelse. Diskutera antaganden, felkällor och modellens giltighetsområde.' },
      ],
      note: 'En slutsats ska bygga på mätdata och inte på förväntningar. Avvikelser ska redovisas och förklaras, inte tas bort.',
    },
    model: {
      title: 'Modell: mätvärde, osäkerhet och samband',
      formula: 'v̄ = Σv / n        resultat = v̄ ± Δv        y = k · x + m',
      symbols: [
        { symbol: 'v̄', meaning: 'medelvärde av mätningarna' },
        { symbol: 'Δv', meaning: 'osäkerheten i resultatet' },
        { symbol: 'k', meaning: 'linjens lutning, som anger hur snabbt y ändras med x' },
        { symbol: 'm', meaning: 'linjens skärning med y-axeln' },
      ],
      note: 'Om skillnaden mellan två medelvärden är mindre än osäkerheten går det inte att säga att den ena är större. Då behövs fler eller bättre mätningar.',
    },
    misconceptions: [
      { myth: 'Ett experiment är bevis för en teori.', correction: 'Ett resultat kan stödja en modell men aldrig bevisa den slutgiltigt. Ett enda motstridande resultat kan däremot visa att modellen behöver ändras.' },
      { myth: 'Alla mätfel kan räknas bort i efterhand.', correction: 'Systematiska fel kan korrigeras om de identifieras, men slumpmässiga fel minskar bara med fler mätningar. Okända fel kan inte tas bort.' },
      { myth: 'En modell ska stämma exakt för att vara användbar.', correction: 'Modeller är förenklingar och används inom ett giltighetsområde. Det viktiga är att de ger tillräckligt bra svar för sitt syfte.' },
      { myth: 'Två storheter som varierar tillsammans har ett orsakssamband.', correction: 'Samvariation kan bero på en tredje bakomliggande faktor. Orsak kräver mer än ett samband i ett diagram.' },
    ],

    pitfall: {
      myth: 'Att en modell gäller överallt och att fler decimaler alltid är bättre.',
      correction: 'Modeller har begränsat giltighetsområde, och antalet siffror ska spegla mätosäkerheten.',
    },
    inquiry: 'Genomför en undersökning med tio mätningar, beräkna spridning och jämför med ett teoretiskt värde.',
    assessment: 'Du visar att du kan området när du kan planera, analysera och granska en fysikalisk undersökning.',
  },

  'Fysik, teknik och samhälle': {
    figures: ['teknikresa'],
    intro: [
      'Fysikens upptäckter ligger bakom teknik som elnät, medicinsk bildteknik och kommunikation. Samtidigt skapar tekniken frågor om risker, resurser och ansvar.',
      'I det här kapitlet lär du dig analysera tekniska system ur flera perspektiv och föra ett underbyggt resonemang om teknikval.',
    ],
    parts: [
      {
        heading: 'Från upptäckt till teknik',
        paragraphs: [
          'Teknikutveckling bygger på vetenskaplig kunskap men också på ekonomi, lagstiftning och behov. Därför kan samma upptäckt få genomslag snabbt i en bransch och långsamt i en annan.',
          'Prototyper testas och förbättras innan de når marknaden. Fel i tidiga skeden kan bli dyra, vilket gör noggrann provning och riskanalys viktig.',
          'En fysikalisk upptäckt blir teknik först när den kan tillverkas och användas. Vägen dit går genom prototyper, tester och förbättringar.',
          'Många upptäckter ligger oanvända i decennier innan material, metoder eller behov gör dem användbara. Transistorn är ett exempel på snabb utveckling, medan vissa material dröjt länge.',
          'Krav från samhället driver utvecklingen vidare. Nya behov och nya regler skapar forskningsfrågor som leder till nästa generation teknik.',
          'Patent och publicering påverkar hur snabbt en upptäckt blir teknik. Öppen publicering kan skynda på utvecklingen men ger också andra länder tillgång till kunskapen.',
          'Standardisering gör att produkter från olika tillverkare fungerar ihop. Utan gemensamma standarder skulle till exempel laddning av elbilar bli svår.',
        ],
      },
      {
        heading: 'Risker och ansvar',
        paragraphs: [
          'Tekniska system kan ge stora vinster men också olyckor och miljöpåverkan. Därför behövs säkerhetsmarginaler, redundans och tydligt ansvar för drift och underhåll.', 'Riskbedömning väger sannolikhet mot konsekvens. Allvarliga men osannolika händelser kräver särskild beredskap, som i kärnkraft och flyg.',
          'En händelse som inträffar sällan behöver inte vara ofarlig. Får den stora följder kan den ändå motivera omfattande skydd och beredskap.',
          'Ansvar är fördelat mellan tillverkare, användare och myndigheter. Tillverkaren ansvarar för konstruktion och information, användaren för hantering enligt anvisning.',
          'Försiktighetsprincipen innebär att åtgärder kan vidtas även när skadan inte är bevisad. Principen används när konsekvenserna kan bli allvarliga och kunskapen är osäker.',
          'Säkerhetsarbete bygger på att både teknik och människa kan fela. Därför konstrueras system med marginaler och med larm som upptäcker avvikelser tidigt.',
          'Användarens kunskap är en del av säkerheten. Felaktig hantering av en i sig säker produkt kan ändå ge allvarliga olyckor.',
        ],
      },
      {
        heading: 'Resonemang och källkritik',
        paragraphs: [
          'Teknikdebatt innehåller ofta förenklade påståenden, till exempel att ett system är helt riskfritt eller helt värdelöst. Att granska siffror och antaganden är därför avgörande.',
          'Ett underbyggt resonemang redovisar fakta, osäkerhet och avvägningar. Det gör det möjligt att diskutera teknikfrågor utan att fastna i motsatta ytterligheter.',
          'Ett underbyggt resonemang skiljer på fakta, antaganden och värderingar. Läsaren ska kunna se vilka delar som bygger på mätningar och vilka som är ställningstaganden.',
          'Statistik kan användas selektivt genom att välja period eller grupp. Därför ska hela underlaget granskas, inte bara det diagram som presenteras.',
          'Källkritik omfattar även egna slutsatser. Att söka argument mot sin egen slutsats är ett sätt att pröva om den håller.',
          'Ett argument kan vara logiskt giltigt men bygga på felaktiga premisser. Därför måste både slutledningen och underlaget granskas.',
          'Källor med egenintresse, som en tillverkare som säljer produkten, bör läsas med extra omsorg. Oberoende granskning ger starkare stöd.',
        ],
      },
    ],
    concepts: [
      { term: 'tekniskt system', text: 'Sammanhängande komponenter som löser en teknisk uppgift.' },
      { term: 'redundans', text: 'Extra komponenter som tar över om en del fallerar.' },
      { term: 'riskbedömning', text: 'Att väga sannolikhet mot konsekvens för en händelse.' },
      { term: 'säkerhetsmarginal', text: 'Extra utrymme i konstruktionen för att klara oväntade belastningar.' },
      { term: 'källkritik', text: 'Att pröva vem som står bakom ett påstående och om underlaget håller.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm ett tekniskt påstående',
      steps: [
        { label: '1. Läs påståendet', text: 'Systemet är helt säkert enligt tillverkaren.' },
        { label: '2. Sök data', text: 'Olycksstatistik och oberoende provningar.' },
        { label: '3. Granska metoden', text: 'Vilka scenarier testades och vilka saknas?' },
        { label: '4. Väg risker', text: 'Sannolikhet och konsekvens för olika fel.' },
        { label: '5. Slutsats', text: 'Påståendet nyanseras med stöd i data och osäkerhet.' },
      ],
    },
    connections: [
      'Området knyter ihop fysik med teknik, samhällsekonomi och etik och tränar källkritisk argumentation.',
      'Kapitlet avslutar åk 9 och förbereder gymnasiets fysik och teknikämnen.',
    ],
    summary: [
      'Teknik bygger på vetenskap men formas också av ekonomi och lagstiftning. Risker hanteras med marginaler, redundans och ansvar.',
      'Teknikdebatt kräver granskning av siffror och antaganden, och ett underbyggt resonemang redovisar osäkerhet och avvägningar.',
    ],
    exam: [
      'Kunna beskriva vägen från upptäckt till teknik.',
      'Kunna ge exempel på redundans.',
      'Kunna förklara vad en säkerhetsmarginal är.',
      'Kunna utföra en enkel riskbedömning.',
      'Kunna granska ett tekniskt påstående kritiskt.',
      'Kunna föra ett resonemang som väger nytta mot risk.',
    ],
    process: {
      title: 'Bedöm en teknik ur flera perspektiv',
      steps: [
        { label: '1. Beskriv principen', text: 'Förklara vilken fysikalisk princip som tekniken bygger på och varför den fungerar.' },
        { label: '2. Följ utvecklingen', text: 'Beskriv vägen från upptäckt till produkt. Ange vilka problem som löstes på vägen och vilka som återstår.' },
        { label: '3. Analysera nyttan', text: 'Bestäm vilket behov tekniken fyller och för vem. Jämför med alternativ som redan finns.' },
        { label: '4. Identifiera riskerna', text: 'Lista risker för användare, miljö och samhälle. Skilj på sannolikhet och konsekvens.' },
        { label: '5. Värdera åtgärder', text: 'Föreslå hur riskerna kan minskas, genom konstruktion, regler eller utbildning. Bedöm vad åtgärderna kostar.' },
        { label: '6. Argumentera med belägg', text: 'Väg nytta mot risk och redovisa vilka antaganden slutsatsen bygger på. Skilj på fakta och värderingar.' },
      ],
      note: 'Teknikens risker kan minskas men inte elimineras. Därför behövs både tekniska lösningar och regler, tillsyn och kunskap hos användarna.',
    },
    model: {
      title: 'Modell: risk och nytta',
      formula: 'risk = sannolikhet · konsekvens',
      symbols: [
        { symbol: 'sannolikhet', meaning: 'hur ofta en händelse inträffar under en given tid' },
        { symbol: 'konsekvens', meaning: 'hur allvarliga följderna blir när händelsen inträffar' },
        { symbol: 'nytta', meaning: 'den förbättring tekniken ger jämfört med alternativen' },
        { symbol: 'försiktighetsprincipen', meaning: 'att vid osäkerhet vidta åtgärder innan skadan är bevisad' },
      ],
      note: 'En liten sannolikhet med mycket stor konsekvens kan ge hög risk. Därför räcker det inte att bara titta på hur ofta något händer.',
    },
    misconceptions: [
      { myth: 'Ny teknik är alltid bättre än gammal.', correction: 'Ny teknik kan lösa problem men också skapa nya. Bedömningen måste göras mot alternativen och mot vilka behov som faktiskt finns.' },
      { myth: 'Om en risk är liten behöver den inte hanteras.', correction: 'Även små risker kan behöva åtgärder om konsekvenserna är allvarliga eller om många människor utsätts.' },
      { myth: 'Forskare är alltid eniga om vilka risker som finns.', correction: 'Forskare kan göra olika bedömningar av samma underlag. Osäkerhet ska redovisas öppet i stället för att döljas.' },
      { myth: 'Tekniska lösningar räcker för att lösa samhällsproblem.', correction: 'Teknik fungerar i ett sammanhang av lagar, ekonomi och beteenden. Utan dessa delar blir även bra teknik verkningslös.' },
    ],

    pitfall: {
      myth: 'Att ett tekniskt system kan vara helt riskfritt och att ny teknik alltid är bättre än gammal.',
      correction: 'Alla system har risker som kan minskas men inte elimineras, och ny teknik måste bedömas i sitt sammanhang.',
    },
    inquiry: 'Analysera ett tekniskt system i närmiljön och föreslå en åtgärd som minskar en identifierad risk.',
    assessment: 'Du visar att du kan området när du kan analysera teknik ur flera perspektiv och argumentera underbyggt.',
  },
};
