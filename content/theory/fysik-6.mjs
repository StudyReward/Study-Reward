// Teorikapitel för fysik i årskurs 6.

export const fysik6 = {
  'Rörelse och hastighet – beräkningar': {
    figures: ['rorelse-diagram'],
    intro: [
      'Hastighet beskriver hur snabbt något rör sig. I årskurs 5 jämförde du rörelser, nu lär du dig räkna med dem: sträcka, tid och hastighet hänger ihop i ett enkelt samband som du kan använda på cykelturen, i trafiken och i idrotten.',
      'Du ska också kunna skilja på medelhastighet och momentan hastighet och förstå varför en genomsnittlig hastighet kan dölja stora variationer.',
    ],
    parts: [
      {
        heading: 'Sambandet mellan sträcka, tid och hastighet',
        paragraphs: [
          'Hastighet är sträcka delat med tid. Kör du 60 kilometer på en timme är hastigheten 60 km/h. Samma hastighet kan anges i meter per sekund; 1 m/s motsvarar 3,6 km/h, vilket är bra att kunna när du jämför en sprinter med en bil.',
          'Sambandet kan skrivas om på tre sätt: hastighet = sträcka / tid, sträcka = hastighet · tid och tid = sträcka / hastighet. Genom att välja rätt form kan du räkna ut vilken storhet som helst om du känner de två andra.',
          'Formeln v = s / t är en omskrivning av ett enkelt faktum: hastigheten talar om hur många meter som avverkas varje sekund. Om du vet två av de tre storheterna kan den tredje alltid räknas ut, och det är därför triangelmodellen med v överst och s och t under fungerar. I praktiken är det enheterna som avgör om svaret blir rimligt, inte själva räkningen. Skriv därför alltid ut enheterna i varje steg och kontrollera att de tar ut varandra.',
        ],
      },
      {
        heading: 'Medelhastighet och momentanhastighet',
        paragraphs: [
          'Medelhastigheten är den totala sträckan delat med den totala tiden. Den säger inget om hur fort du körde i varje ögonblick. Momentanhastigheten är hastigheten i ett visst ögonblick, som en bils hastighetsmätare visar.',
          'På en motorväg kan medelhastigheten vara 90 km/h även om bilen tidvis kört 110 och tidvis stått stilla i kö. Vid beräkningar måste du därför veta om det är medelvärdet eller ett ögonblicksvärde som efterfrågas.',
          'Skillnaden mellan medel- och momentanhastighet märks tydligt på en bilresa. Hastighetsmätaren visar momentanhastigheten i varje ögonblick och ändrar sig hela tiden, medan medelhastigheten för hela resan kan räknas ut först när du vet total sträcka och total tid. En resa på 120 kilometer som tar två timmar har medelhastigheten 60 km/h, även om bilen stundtals kört 110 km/h och stundtals stått stilla i kö. Medelhastigheten döljer alltså variationerna men är användbar för att uppskatta restider.',
        ],
      },
      {
        heading: 'Diagram och rörelse',
        paragraphs: [
          'Ett sträcka-tid-diagram visar hur läget förändras. En rak, brant linje betyder hög hastighet, en flack linje låg. En horisontell linje betyder att föremålet står stilla. Lutningen i diagrammet motsvarar alltså hastigheten.',
          'Genom att läsa av ett diagram kan du jämföra två rörelser utan att räkna varje gång. Diagrammet visar också när en rörelse ändras, till exempel när en bil stannar. Att tolka grafer är en viktig färdighet i fysik.',
          'Ett sträcka-tid-diagram gör det möjligt att läsa av en rörelse utan att räkna i varje punkt. En vågrät linje betyder att sträckan inte ändras, alltså att föremålet står stilla, och en linje som lutar nedåt skulle innebära att det rör sig tillbaka mot startpunkten. Vid kurvor är det lutningen i just den punkten som ger momentanhastigheten, vilket kan uppskattas genom att dra en tangent. Diagrammet sammanfattar därför hela förloppet i en enda bild, vilket är skälet till att det används flitigt i både skolan och i trafikforskning.',
        ],
      },
    ],
    concepts: [
      { term: 'hastighet', text: 'Sträcka per tidsenhet, till exempel meter per sekund eller kilometer i timmen.' },
      { term: 'medelhastighet', text: 'Total sträcka delat med total tid för en hel rörelse.' },
      { term: 'momentanhastighet', text: 'Hastigheten i ett visst ögonblick, som en bils hastighetsmätare visar.' },
      { term: 'sträcka-tid-diagram', text: 'En graf där lutningen visar hastigheten vid olika tidpunkter.' },
      { term: 'omvandling', text: 'Att byta enhet, till exempel från meter per sekund till kilometer i timmen.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna restid',
      steps: [
        { label: '1. Läs uppgiften', text: 'Du cyklar 24 km med medelhastigheten 16 km/h.' },
        { label: '2. Välj formel', text: 'Tid = sträcka / hastighet.' },
        { label: '3. Sätt in värden', text: 'Tid = 24 km / 16 km/h = 1,5 h.' },
        { label: '4. Gör om', text: '1,5 h motsvarar 1 timme och 30 minuter.' },
        { label: '5. Kontrollera', text: '16 km/h i 1,5 h ger 24 km, vilket stämmer.' },
      ],
    },
    connections: [
      'Hastighet är grunden för acceleration, kraft och energi som kommer i nästa kapitel.',
      'Sambandet används i trafik, idrott och teknik och tränar algebraiskt tänkande.',
    ],
    summary: [
      'Hastighet = sträcka / tid, och sambandet kan skrivas om för att beräkna sträcka eller tid. Enheter kan växlas mellan m/s och km/h.',
      'Medelhastighet gäller hela rörelsen, momentanhastighet ett ögonblick. I ett sträcka-tid-diagram visar lutningen hastigheten.',
    ],
    exam: [
      'Kunna beräkna hastighet, sträcka eller tid med sambandet.',
      'Kunna omvandla mellan m/s och km/h.',
      'Kunna skilja på medelhastighet och momentanhastighet.',
      'Kunna tolka lutningen i ett sträcka-tid-diagram.',
      'Kunna förklara varför medelhastighet kan dölja variationer.',
      'Kunna lösa en enkel uppgift om restid i vardagen.',
    ],
    process: {
      title: 'Räkna ut en hastighet steg för steg',
      steps: [
        { label: '1. Bestäm vad som mäts', text: 'Skilj på sträcka och tid. Sträckan mäts i meter eller kilometer, tiden i sekunder eller timmar, och enheterna måste passa ihop innan du räknar.' },
        { label: '2. Mät sträckan', text: 'Mät med måttband eller läs av en karta. Vid längre sträckor används kilometer, och då måste tiden anges i timmar för att svaret ska bli kilometer per timme.' },
        { label: '3. Mät tiden', text: 'Starta tidtagningen när rörelsen börjar och stoppa den när den slutar. Vid kortare försök används tidtagarur med hundradelar för att minska felet.' },
        { label: '4. Sätt in värdena i formeln', text: 'Hastigheten är sträckan delad med tiden, v = s / t. Skriv ut räkningen med enheter så syns det direkt om något är feltänkt.' },
        { label: '5. Räkna och avrunda', text: 'Utför divisionen och avrunda till rimligt antal siffror. 100 meter på 12,5 sekunder ger 8 m/s, vilket är rimligt för en springande elev.' },
        { label: '6. Kontrollera rimligheten', text: 'Jämför svaret med kända värden: gångfart är ungefär 1,4 m/s och en bil på motorväg ungefär 30 m/s. Avviker svaret kraftigt har du troligen blandat enheterna.' },
      ],
      note: 'Medelhastighet är hela sträckan delad med hela tiden och säger inget om variationer under vägen. Momentanhastigheten är hastigheten i ett bestämt ögonblick, till exempel den bilens hastighetsmätare visar.',
    },
    model: {
      title: 'Modell: sambandet mellan sträcka, tid och hastighet',
      formula: 'v = s / t   →   s = v · t   →   t = s / v',
      symbols: [
        { symbol: 'v', meaning: 'hastighet, mätt i meter per sekund (m/s) eller kilometer per timme (km/h)' },
        { symbol: 's', meaning: 'tillryggalagd sträcka, mätt i meter (m)' },
        { symbol: 't', meaning: 'tid, mätt i sekunder (s)' },
        { symbol: 'medelhastighet', meaning: 'hela sträckan delad med hela tiden för en rörelse' },
      ],
      note: 'Omvandling: 1 m/s = 3,6 km/h. Dividera med 3,6 för att gå från km/h till m/s och multiplicera med 3,6 för att gå åt andra hållet.',
    },
    misconceptions: [
      { myth: 'Hastighet och fart är helt olika saker.', correction: 'I vardagsspråket används orden om varandra. I fysiken menar man med hastighet ofta fart i en bestämd riktning, men storleken beräknas på samma sätt.' },
      { myth: 'Medelhastigheten visar hur fort det gick hela tiden.', correction: 'Medelhastigheten är ett genomsnitt. Under resan kan farten ha varierat kraftigt, till exempel vid rödljus och köer.' },
      { myth: 'Man kan blanda meter och timmar i formeln.', correction: 'Enheterna måste höra ihop. Meter med sekunder ger m/s, kilometer med timmar ger km/h, annars blir svaret fel utan att siffrorna ser konstiga ut.' },
      { myth: 'Dubbelt så lång sträcka ger alltid dubbelt så hög hastighet.', correction: 'Hastigheten beror på både sträcka och tid. Dubblas sträckan men tiden fyrdubblas blir hastigheten i stället halverad.' },
    ],

    pitfall: {
      myth: 'Att hastighetsmätarens värde alltid är detsamma som medelhastigheten under resan.',
      correction: 'Mätaren visar momentanhastigheten. Medelhastigheten beräknas över hela resan och kan vara betydligt lägre.',
    },
    inquiry: 'Mät tiden för tio varv på en bana och beräkna medelhastigheten. Rita ett sträcka-tid-diagram för tre varv.',
    assessment: 'Du visar att du kan området när du kan beräkna hastighet, sträcka och tid och tolka en rörelsegraf.',
  },

  'Acceleration och kraft': {
    figures: ['kraftdiagram'],
    intro: [
      'När hastigheten ändras sker en acceleration. En bil som ökar från 0 till 100 km/h accelererar, och en bil som bromsar har en negativ acceleration. Acceleration kräver alltid en kraft, och hur stor accelerationen blir beror på kraften och massan.',
      'I det här kapitlet lär du dig sambandet mellan kraft, massa och acceleration och varför en tung lastbil behöver längre tid att komma upp i fart.',
    ],
    parts: [
      {
        heading: 'Acceleration',
        paragraphs: [
          'Acceleration är hastighetsändring per sekund och mäts i meter per sekund i kvadrat, m/s². Om hastigheten ökar med 4 m/s varje sekund är accelerationen 4 m/s². Vid inbromsning är accelerationen negativ, eftersom hastigheten minskar.',
          'Farten kan ändras i storlek eller i riktning. Även en bil som kör i konstant fart genom en kurva accelererar, eftersom riktningen ändras. Därför känns det som en kraft som pressar dig utåt i kurvan.',
          'Acceleration mäts i meter per sekund i kvadrat, vilket kan låta krångligt men betyder att hastigheten ändras med så många meter per sekund varje sekund. En bil som ökar från 0 till 20 m/s på fyra sekunder har accelerationen 5 m/s². Vid inbromsning är accelerationen riktad motsatt rörelsen och brukar kallas retardation, men fysikaliskt är det samma storhet. Ett föremål som rör sig i en cirkelbana ändrar hela tiden riktning och accelererar därför även om farten är konstant.',
        ],
      },
      {
        heading: 'Kraft, massa och acceleration',
        paragraphs: [
          'Newtons andra lag säger att kraft = massa · acceleration. En större kraft ger större acceleration, och en större massa ger mindre acceleration vid samma kraft. Det förklarar varför en lastbil accelererar långsammare än en personbil med samma motoreffekt.',
          'Samma lag förklarar varför en fotboll flyger iväg när den sparkas: kraften från foten ger bollen en acceleration. Ju hårdare spark, desto större acceleration, men en tyngre boll får mindre acceleration av samma kraft.',
          'Sambandet F = m · a förklarar varför en lastbil behöver mycket större kraft än en personbil för att accelerera lika snabbt. Massan fungerar som ett mått på trögheten, det vill säga motståndet mot att ändra rörelse. Det gör också att en fullastad kundvagn är svårare att både starta och stoppa än en tom. I beräkningar måste massan anges i kilogram och kraften i newton, annars stämmer inte enheterna i svaret.',
        ],
      },
      {
        heading: 'Krafter i vardagen',
        paragraphs: [
          'När du står i en buss som bromsar kastas du framåt eftersom kroppen fortsätter i sin rörelse. Det är trögheten, inte en kraft som knuffar dig. Säkerhetsbältet ser till att du bromsas samtidigt som bilen.',
          'Friluftsliv och idrott bygger på acceleration: en skridskoåkare som trycker ifrån får kraft och ökar farten, och en simmare som vänder trycker mot väggen. Att förstå krafterna gör det lättare att förbättra teknik och undvika skador.',
          'Krafter verkar alltid i par och går att dela upp i komponenter. När en låda står stilla på ett bord är tyngdkraften nedåt lika stor som normalkraften uppåt, och summan är noll. När du drar i en väska med vinkel mot marken är det bara den del av kraften som pekar framåt som bidrar till rörelsen. Att rita ett kraftdiagram med pilar i skala är det snabbaste sättet att se vilka krafter som tar ut varandra och vilken som blir kvar.',
        ],
      },
    ],
    concepts: [
      { term: 'acceleration', text: 'Hastighetsändring per sekund, mätt i meter per sekund i kvadrat.' },
      { term: 'newtons andra lag', text: 'Sambandet kraft = massa · acceleration, som beskriver hur kraft påverkar rörelse.' },
      { term: 'tröghet', text: 'En egenskap som gör att föremål behåller sin rörelse eller vila om ingen kraft verkar.' },
      { term: 'resultant', text: 'Summan av alla krafter som verkar på ett föremål.' },
      { term: 'inbromsning', text: 'Negativ acceleration när hastigheten minskar.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna kraft',
      steps: [
        { label: '1. Läs uppgiften', text: 'En vagn med massan 2 kg accelererar med 3 m/s².' },
        { label: '2. Välj formel', text: 'Kraft = massa · acceleration.' },
        { label: '3. Sätt in värden', text: 'Kraft = 2 kg · 3 m/s² = 6 N.' },
        { label: '4. Jämför', text: 'Med massan 4 kg hade kraften behövt vara 12 N för samma acceleration.' },
        { label: '5. Slutsats', text: 'Tyngre föremål kräver större kraft för samma acceleration.' },
      ],
    },
    connections: [
      'Acceleration förklarar rörelse, krockar och säkerhet och bygger vidare på hastighetsberäkningar.',
      'Kapitlet förbereder arbetet med arbete, energi och Newtons lagar i åk 7–9.',
    ],
    summary: [
      'Acceleration är hastighetsändring per sekund och kan vara positiv eller negativ. Även riktningsändring är acceleration.',
      'Resultanten är produkten av massa och acceleration. Större kraft ger större acceleration, och större massa ger mindre acceleration.',
    ],
    exam: [
      'Kunna förklara vad acceleration är och vilken enhet den har.',
      'Kunna förklara varför en riktningsändring är en acceleration.',
      'Kunna använda sambandet kraft = massa · acceleration.',
      'Kunna förklara varför en lastbil accelererar långsammare än en bil.',
      'Kunna förklara varför man kastas framåt när en buss bromsar.',
      'Kunna ge tre exempel på acceleration i idrott.',
    ],
    process: {
      title: 'Från krafter till acceleration',
      steps: [
        { label: '1. Rita alla krafter', text: 'Rita föremålet som en punkt eller låda och sätt ut alla krafter som verkar: tyngdkraft nedåt, normalkraft uppåt, dragkraft framåt och friktion bakåt.' },
        { label: '2. Summera krafterna', text: 'Krafter som pekar åt samma håll adderas och krafter som pekar mot varandra dras ifrån. Det som blir kvar är den resulterande kraften.' },
        { label: '3. Bestäm massan', text: 'Väg föremålet eller läs av massan i kilogram. Massan är ett mått på hur mycket materia föremålet innehåller och ändras inte om du flyttar det.' },
        { label: '4. Beräkna accelerationen', text: 'Accelerationen är den resulterande kraften delad med massan, a = F / m. En kraft på 10 N på 2 kg ger accelerationen 5 m/s².' },
        { label: '5. Tolka accelerationen', text: 'Acceleration betyder att hastigheten ändras med ett visst antal meter per sekund varje sekund. 5 m/s² betyder att farten ökar med 5 m/s varje sekund.' },
        { label: '6. Kontrollera med vardagen', text: 'Jämför med kända situationer: en buss accelererar mjukt, en cykel snabbare och en krock innebär en mycket stor acceleration under kort tid. Stämmer storleksordningen är resultatet rimligt.' },
      ],
      note: 'Newtons andra lag säger att kraft är massa gånger acceleration, F = m · a. Samma kraft ger mindre acceleration på ett tungt föremål än på ett lätt, vilket märks när du sparkar en boll jämfört med en sten.',
    },
    model: {
      title: 'Modell: kraft, massa och acceleration',
      formula: 'F = m · a   →   a = F / m',
      symbols: [
        { symbol: 'F', meaning: 'resulterande kraft, mätt i newton (N)' },
        { symbol: 'm', meaning: 'massa, mätt i kilogram (kg)' },
        { symbol: 'a', meaning: 'acceleration, mätt i meter per sekund i kvadrat (m/s²)' },
        { symbol: 'resulterande kraft', meaning: 'summan av alla krafter när riktningen räknats in' },
      ],
      note: 'Tyngdkraften på ett kilogram är ungefär 9,8 N vid jordytan. En person med massan 60 kg påverkas därför av en tyngdkraft på cirka 590 N.',
    },
    misconceptions: [
      { myth: 'En konstant kraft ger konstant hastighet.', correction: 'En konstant resulterande kraft ger konstant acceleration, alltså ökande hastighet. Konstant hastighet kräver att krafterna tar ut varandra.' },
      { myth: 'Tunga föremål faller alltid snabbare än lätta.', correction: 'Utan luftmotstånd faller alla föremål med samma acceleration. I luft spelar luftmotståndet roll, och då kan en fjäder falla långsammare än en sten.' },
      { myth: 'Massa och tyngd är samma sak.', correction: 'Massan mäts i kilogram och är lika stor överallt. Tyngden är en kraft i newton och beror på var föremålet befinner sig.' },
      { myth: 'Acceleration betyder alltid att något ökar farten.', correction: 'Acceleration är varje ändring av hastighet, även inbromsning och riktningsändring. En bil som bromsar accelererar bakåt.' },
    ],

    pitfall: {
      myth: 'Att acceleration bara handlar om att öka farten och att en konstant fart betyder att ingen kraft verkar.',
      correction: 'Bromsning och riktningsändring är också acceleration. Vid konstant fart är krafterna i balans, men krafter kan fortfarande verka.',
    },
    inquiry: 'Rulla en vagn med olika vikter och mät hur långt den går på samma tid. Jämför med sambandet kraft = massa · acceleration.',
    assessment: 'Du visar att du kan området när du kan förklara acceleration och använda sambandet mellan kraft, massa och acceleration.',
  },

  'Arbete och effekt': {
    figures: ['arbete-effekt'],
    intro: [
      'Arbete utförs när en kraft flyttar något en sträcka. Effekt anger hur snabbt arbetet utförs. Att lyfta en låda till en hylla är ett arbete, och att göra det snabbt kräver högre effekt än att göra det långsamt.',
      'I det här kapitlet lär du dig beräkna arbete och effekt och förstå varför en motor med hög effekt kan utföra samma arbete på kortare tid.',
    ],
    parts: [
      {
        heading: 'Arbete',
        paragraphs: [
          'Arbete beräknas som kraft gånger sträcka i kraftens riktning och mäts i joule. Lyfter du en väska som väger 50 N en meter utför du 50 J arbete. Bär du den sedan utan att höja den utför du inget arbete i fysikalisk mening, eftersom höjden inte ändras.',
          'Arbete kan också vara negativt när kraften motverkar rörelsen, som friktion. Då omvandlas rörelseenergi till värme. Det är anledningen till att bromsar blir varma och att maskiner behöver smörjas.',
          'Arbete kräver både kraft och förflyttning, och bara den del av kraften som pekar i rörelsens riktning räknas. Det förklarar varför det är tyngre att bära en väska uppför en trappa än att bära den längs en plan gång: i trappan flyttas väskan uppåt, i kraftens riktning. Arbete anges i joule, och ett joule är ungefär den energi som krävs för att lyfta ett äpple en meter. När arbetet är uträttat har energi flyttats från en form till en annan.',
        ],
      },
      {
        heading: 'Effekt',
        paragraphs: [
          'Effekt är arbete per tid och mäts i watt. En motor som utför 1000 J arbete på 2 sekunder har effekten 500 W. Effekten anger alltså hur snabbt energi omvandlas, inte hur mycket energi som finns.',
          'En mikrovågsugn och en spis kan tillföra samma mängd energi till maten, men ugnen gör det snabbare och har därför högre effekt. I hemmet mäts energianvändning i kilowattimmar, vilket är effekt gånger tid.',
          'Effekt beskriver hur snabbt energi omvandlas och mäts i watt, där en watt är en joule per sekund. Två personer kan utföra exakt samma arbete med en låda, men den som lyfter den på två sekunder har dubbelt så hög effekt som den som tar fyra sekunder. Samma sak gäller apparater: en mikrovågsugn på 800 W omvandlar elenergi snabbare än en på 600 W. Märkeffekten på en apparat anger den högsta effekt den använder under drift, inte hur mycket energi den förbrukar totalt.',
        ],
      },
      {
        heading: 'Arbete i kroppen och tekniken',
        paragraphs: [
          'När du går i trappor utför musklerna arbete mot tyngdkraften. Ju snabbare du går, desto högre effekt utvecklar du. En cyklist som trampar uppför en backe utför arbete och behöver hög effekt under kort tid.',
          'Maskiner som hissar, grävmaskiner och vindkraftverk är byggda för att utföra arbete med lämplig effekt. Att välja rätt effekt handlar om att matcha uppgiften: för låg effekt tar för lång tid, för hög effekt slösar energi och kostar mer.',
          'Muskler utför arbete genom att dra ihop sig och flytta skelettdelar, och energin kommer från kemiska bindningar i näringsämnen. En cykel använder hävstänger och kedja för att omvandla muskelarbete till rörelse, medan en grävmaskin gör samma sak med hydraulik. Verkningsgraden skiljer sig kraftigt: en människa omvandlar ungefär en femtedel av energin till nyttigt arbete, resten blir värme, medan en elmotor kan komma upp mot nittio procent. Därför blir maskiner ofta effektivare än muskler för tunga, upprepade lyft.',
        ],
      },
    ],
    concepts: [
      { term: 'arbete', text: 'Kraft gånger sträcka i kraftens riktning, mätt i joule.' },
      { term: 'effekt', text: 'Arbete eller energi per tidsenhet, mätt i watt.' },
      { term: 'watt', text: 'Enheten för effekt, där 1 W = 1 J per sekund.' },
      { term: 'kilowattimme', text: 'En energienhet som motsvarar 1 kW under en timme.' },
      { term: 'verkningsgrad', text: 'Andelen av tillförd energi som blir nyttigt arbete.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna arbete och effekt',
      steps: [
        { label: '1. Bestäm kraften', text: 'En låda väger 200 N.' },
        { label: '2. Bestäm sträckan', text: 'Den lyfts 1,5 m rakt upp.' },
        { label: '3. Beräkna arbetet', text: 'Arbete = 200 N · 1,5 m = 300 J.' },
        { label: '4. Beräkna effekten', text: 'Om lyftet tar 2 s blir effekten 300 J / 2 s = 150 W.' },
        { label: '5. Jämför', text: 'Samma arbete på 1 s ger 300 W, alltså dubbelt så hög effekt.' },
      ],
    },
    connections: [
      'Arbete och effekt binder ihop kraft, energi och tid och förklarar energianvändning i hem och teknik.',
      'Kapitlet förbereder beräkningar av energi och verkningsgrad i åk 7–9.',
    ],
    summary: [
      'Arbete = kraft · sträcka och mäts i joule. Effekt = arbete / tid och mäts i watt, vilket anger hur snabbt energi omvandlas.',
      'Verkningsgrad anger hur stor del av energin som blir nyttigt arbete; resten blir oftast värme.',
    ],
    exam: [
      'Kunna förklara vad arbete är och när det inte utförs.',
      'Kunna beräkna arbete med kraft och sträcka.',
      'Kunna förklara skillnaden mellan arbete och effekt.',
      'Kunna beräkna effekt när arbete och tid är kända.',
      'Kunna förklara vad en kilowattimme är.',
      'Kunna resonera om verkningsgrad i en maskin.',
    ],
    process: {
      title: 'Beräkna arbete och effekt',
      steps: [
        { label: '1. Bestäm kraften', text: 'Ta reda på hur stor kraft som verkar i rörelsens riktning. Lyfter du en låda är det tyngdkraften på lådan som ska övervinnas.' },
        { label: '2. Mät sträckan', text: 'Mät hur långt föremålet flyttas i kraftens riktning. Bär du en väska horisontellt utför du inget arbete i fysikens mening, eftersom kraften är riktad uppåt och rörelsen framåt.' },
        { label: '3. Beräkna arbetet', text: 'Multiplicera kraften med sträckan, W = F · s. Lyfter du 20 kg en meter behövs ungefär 196 N över en meter, alltså cirka 196 J.' },
        { label: '4. Mät tiden', text: 'Ta tid på hur länge arbetet pågår. Tiden behövs för att kunna räkna ut effekten och ska anges i sekunder.' },
        { label: '5. Beräkna effekten', text: 'Dela arbetet med tiden, P = W / t. 196 J på två sekunder ger effekten 98 W, medan samma arbete på en sekund ger 196 W.' },
        { label: '6. Jämför med märkeffekt', text: 'Jämför den beräknade effekten med apparatens märkeffekt. En vanlig hiss har högre effekt än en person, och en lampa på 10 W gör samma arbete mycket långsammare.' },
      ],
      note: 'Arbete mäts i joule och effekt i watt, där 1 W = 1 J/s. En kilowattimme är energi, inte effekt: 1 kWh = 3,6 miljoner joule.',
    },
    model: {
      title: 'Modell: arbete och effekt',
      formula: 'W = F · s     P = W / t',
      symbols: [
        { symbol: 'W', meaning: 'arbete, mätt i joule (J)' },
        { symbol: 'F', meaning: 'kraft i rörelsens riktning, mätt i newton (N)' },
        { symbol: 's', meaning: 'sträcka i kraftens riktning, mätt i meter (m)' },
        { symbol: 'P', meaning: 'effekt, mätt i watt (W), där 1 W = 1 J/s' },
      ],
      note: 'När en maskin lyfter en last utför den arbete mot tyngdkraften. Verkningsgraden anger hur stor del av den tillförda energin som blir nyttigt arbete.',
    },
    misconceptions: [
      { myth: 'Att hålla en tung väska stilla är ett stort arbete.', correction: 'Arbete kräver förflyttning i kraftens riktning. Håller du väskan stilla utförs inget arbete, även om musklerna blir trötta.' },
      { myth: 'Effekt och energi är samma sak.', correction: 'Effekt är energi per sekund. En apparat med hög effekt använder mycket energi på kort tid, medan en svag apparat kan använda lika mycket energi under längre tid.' },
      { myth: 'En stark motor gör alltid mer arbete.', correction: 'Motorns effekt avgör hur snabbt arbetet utförs. Hur stort arbetet blir beror på lasten och sträckan, inte bara på motorn.' },
      { myth: 'Kilowattimme är en enhet för effekt.', correction: 'Kilowattimme är energi: effekt gånger tid. En lampa på 1 000 W som lyser en timme använder 1 kWh.' },
    ],

    pitfall: {
      myth: 'Att man utför arbete bara genom att hålla något tungt stilla.',
      correction: 'Arbete kräver att en kraft flyttar något en sträcka. Att hålla stilla kan kännas jobbigt men är inget fysikaliskt arbete.',
    },
    inquiry: 'Mät tiden det tar att gå och springa uppför samma trappa. Beräkna arbetet med din vikt och höjden och jämför effekten.',
    assessment: 'Du visar att du kan området när du kan beräkna arbete och effekt och förklara skillnaden mellan dem.',
  },

  'Energi i system och verkningsgrad': {
    figures: ['energikedja'],
    intro: [
      'Energi kan lagras, omvandlas och överföras, men aldrig skapas eller förstöras. I ett system beskriver vi hur energi flödar in, omvandlas och lämnar systemet. Verkningsgraden visar hur stor del som blir nyttig.',
      'I det här kapitlet lär du dig göra energibudgetar för enkla system och förklara varför förluster alltid uppstår som värme.',
    ],
    parts: [
      {
        heading: 'Energibudget för ett system',
        paragraphs: [
          'En energibudget är en redovisning av energi in och ut. En lampa får 10 J elektrisk energi, avger 2 J som ljus och 8 J som värme. Summan stämmer alltid, eftersom energi bevaras. Att göra en sådan budget gör det lätt att se var förlusterna finns.',
          'Systemet avgränsas med en gräns: lampan, huset eller kroppen. Energi kan korsa gränsen som el, värme eller arbete. Utan en tydlig avgränsning blir redovisningen otydlig, och därför börjar man alltid med att bestämma systemet.',
          'En energibudget är ett bokföringssystem för energi och fungerar som en hushållsbudget: det som förs in ska vara lika stort som det som förs ut plus det som lagras. För en cyklist går kemisk energi från maten in, och ut kommer rörelseenergi, värme och lägesenergi om hon cyklar uppför. Genom att ställa upp en sådan budget syns det vilka poster som dominerar, och det blir lättare att föreslå var en förbättring gör störst nytta.',
        ],
      },
      {
        heading: 'Verkningsgrad i praktiken',
        paragraphs: [
          'Verkningsgrad = nyttig energi / tillförd energi. En elmotor kan ha 90 procents verkningsgrad, medan en glödlampa bara ger några procent ljus. Värmepumpar kan ge mer värme än den el de använder, eftersom de flyttar värme i stället för att skapa den.',
          'Verkningsgraden påverkas av friktion, värmeavgivning och hur väl systemet är isolerat. Att förbättra verkningsgraden minskar energianvändningen utan att nyttan blir mindre, vilket är en av de billigaste klimatåtgärderna.',
          'Verkningsgraden påverkas av friktion, värmeavgivning och andra förluster som aldrig helt går att undvika. En vanlig glödlampa omvandlar bara några procent av elen till ljus, medan resten blir värme, och en LED-lampa kommer upp mot fyrtio procent. I en bilmotor försvinner en stor del av bränslets energi som värme genom kylaren och avgaserna. Att jämföra verkningsgrader är därför ett sätt att avgöra vilken teknik som är lämpligast för ett visst ändamål, inte att avgöra vilken som är modernast.',
        ],
      },
      {
        heading: 'Energi i samhället',
        paragraphs: [
          'I samhället förloras energi i produktion, distribution och användning. En del el försvinner som värme i ledningarna, och äldre apparater använder mer än moderna. Att mäta och följa upp energianvändning är därför centralt i energiarbetet.',
          'Energisystem behöver också lagring, eftersom sol och vind varierar. Batterier, pumpkraftverk och vätgas är exempel på lagringslösningar. Alla har förluster, och därför är verkningsgrad en nyckel när alternativ jämförs.',
          'Samhällets energianvändning delas in i sektorer som bostäder, transporter och industri, och varje sektor har sina egna förluster. I bostäder går mycket energi till uppvärmning, där isolering och värmepumpar kan minska behovet kraftigt. Transporter domineras av fossila bränslen, där elfordon blir effektivare eftersom elmotorn har hög verkningsgrad. Industrin använder energi både för uppvärmning och som råvara i processer, vilket gör att återvinning av material kan spara stora mängder energi.',
        ],
      },
    ],
    concepts: [
      { term: 'system', text: 'En avgränsad del av verkligheten som man studerar energi och materia i.' },
      { term: 'energibudget', text: 'En redovisning av hur energi flödar in i, omvandlas i och lämnar ett system.' },
      { term: 'verkningsgrad', text: 'Kvoten mellan nyttig energi och tillförd energi, ofta angiven i procent.' },
      { term: 'förlust', text: 'Energi som lämnar systemet som värme i stället för att bli nyttig.' },
      { term: 'energilagring', text: 'Att spara energi för senare användning, till exempel i batterier eller vattenmagasin.' },
    ],
    example: {
      title: 'Genomfört exempel: energibudget för en lampa',
      steps: [
        { label: '1. Mät tillförd energi', text: 'Lampan använder 10 J elektrisk energi under en sekund.' },
        { label: '2. Mät ljuset', text: 'Ungefär 2 J lämnar lampan som ljus.' },
        { label: '3. Beräkna resten', text: '8 J blir värme som sprids till rummet.' },
        { label: '4. Beräkna verkningsgrad', text: '2 / 10 = 20 procent.' },
        { label: '5. Jämför', text: 'En lysdiod med 50 procents verkningsgrad ger mer ljus för samma energi.' },
      ],
    },
    connections: [
      'Energibudgetar knyter ihop arbete, effekt och energiomvandlingar och förklarar energisparande.',
      'Kapitlet förbereder arbetet med energi och hållbarhet i åk 7–9.',
    ],
    summary: [
      'En energibudget redovisar energi in och ut ur ett system, och summan stämmer eftersom energi bevaras. Förluster blir alltid värme.',
      'Verkningsgrad anger hur stor del av energin som blir nyttig. Bättre verkningsgrad minskar energianvändningen.',
    ],
    exam: [
      'Kunna förklara vad ett system är i fysikalisk mening.',
      'Kunna göra en enkel energibudget.',
      'Kunna beräkna verkningsgrad.',
      'Kunna förklara varför förluster alltid blir värme.',
      'Kunna ge exempel på energilagring och dess förluster.',
      'Kunna resonera om varför verkningsgrad är viktig för samhället.',
    ],
    process: {
      title: 'Följ energin genom ett system',
      steps: [
        { label: '1. Avgränsa systemet', text: 'Bestäm vad som ska räknas som system och vad som är omgivning. En cyklist kan vara systemet, medan vägen och luften hör till omgivningen.' },
        { label: '2. Lista energiformerna', text: 'Skriv upp vilka energiformer som finns före och efter: rörelseenergi, lägesenergi, värme, kemisk energi och elektrisk energi. Då syns vad som omvandlas.' },
        { label: '3. Kontrollera energiprincipen', text: 'Energi kan inte skapas eller förstöras, bara omvandlas. Summan av energin före ska vara lika stor som summan efter, om systemet är slutet.' },
        { label: '4. Hitta förlusterna', text: 'I verkligheten blir en del energi värme genom friktion och luftmotstånd. Den energin är inte borta, men den är svårare att använda.' },
        { label: '5. Beräkna verkningsgraden', text: 'Dela den nyttiga energin med den tillförda energin och gör om till procent. En lampa som ger 15 W ljus av 60 W el har verkningsgraden 25 procent.' },
        { label: '6. Föreslå förbättring', text: 'Jämför förlusterna med varandra och välj den åtgärd som ger störst effekt. Ofta är det värmeläckage eller friktion som står för den största delen.' },
      ],
      note: 'Verkningsgraden kan aldrig bli högre än 100 procent. I en vanlig glödlampa blir ungefär 95 procent av elen värme och bara en liten del ljus, medan en LED-lampa kommer upp mot 40 procent.',
    },
    model: {
      title: 'Modell: energi och verkningsgrad',
      formula: 'η = nyttig energi / tillförd energi',
      symbols: [
        { symbol: 'η', meaning: 'verkningsgrad, ofta angiven i procent' },
        { symbol: 'nyttig energi', meaning: 'den del av energin som utför det önskade arbetet' },
        { symbol: 'tillförd energi', meaning: 'den energi som tillförs systemet' },
        { symbol: 'förlust', meaning: 'energi som omvandlas till värme eller ljud och inte kan användas' },
      ],
      note: 'En elmotor med verkningsgraden 90 procent omvandlar 90 procent av elenergin till rörelse. Resten blir värme i lindningarna, vilket märks på att motorn blir varm.',
    },
    misconceptions: [
      { myth: 'Energi förbrukas när den används.', correction: 'Energin omvandlas till andra former men försvinner inte. Det vi kallar förbrukning är egentligen omvandling till mindre användbar energi, oftast värme.' },
      { myth: 'Verkningsgraden kan bli över 100 procent med bra teknik.', correction: 'En verkningsgrad över 100 procent skulle innebära att energi skapas, vilket strider mot energiprincipen. Värmepumpar kan leverera mer värme än elenergi de använder, men då hämtas energi från omgivningen.' },
      { myth: 'Värme är förlorad energi som inte finns kvar.', correction: 'Värmen finns kvar och värmer omgivningen, men den är svår att använda till nytt arbete. Därför räknas den som en förlust i systemet.' },
      { myth: 'En apparat med hög verkningsgrad använder ingen energi.', correction: 'Även en effektiv apparat använder energi, men en större del blir nyttig. Verkningsgraden säger inget om hur mycket energi som används totalt.' },
    ],

    pitfall: {
      myth: 'Att verkningsgrad kan bli 100 procent i en verklig maskin och att energi försvinner vid förluster.',
      correction: 'I verkligheten blir en del alltid värme, så verkningsgraden är under 100 procent. Energin försvinner inte, den sprids som värme.',
    },
    inquiry: 'Mät hur mycket vatten värms av en doppvärmare under en minut och beräkna verkningsgraden med känd effekt. Diskutera felkällor.',
    assessment: 'Du visar att du kan området när du kan göra en energibudget och förklara verkningsgradens betydelse.',
  },

  'Värme, temperatur och energiförflyttning': {
    figures: ['varmeledning'],
    intro: [
      'Temperatur anger hur snabbt partikkarna i ett ämne rör sig, medan värme är energi som förflyttas på grund av en temperaturskillnad. Värme flödar alltid från varmt till kallt, aldrig tvärtom av sig själv.',
      'I det här kapitlet lär du dig hur värme leds, strömmar och strålar, vad värmekapacitet betyder och hur isolering minskar energiförlusterna.' ,
    ],
    parts: [
      {
        heading: 'Temperatur och värmekapacitet',
        paragraphs: [
          'Temperatur mäts i grader Celsius och anger den genomsnittliga rörelseenergin hos partikkarna. När temperaturen stiger rör sig partikkarna snabbare. Vid absoluta nollpunkten, ungefär 273 grader under noll, upphör rörelsen nästan helt.' ,
          'Värmekapacitet anger hur mycket energi som krävs för att värma ett ämne. Vatten har hög värmekapacitet, vilket betyder att det krävs mycket energi för att höja temperaturen. Därför värms och kyls vatten långsamt, och därför jämnar havet ut klimatet.' ,
          'Värmekapaciteten förklarar varför en kastrull med vatten tar lång tid att koka upp medan en metallsked blir varm nästan direkt. Vatten behöver mycket energi för varje grads temperaturhöjning, medan metall behöver lite. Samma egenskap gör att vatten lämnar ifrån sig värme långsamt när det svalnar, vilket är skälet till att varmvattendunkar håller temperaturen länge och att havet värmer kusten på hösten.',
        ],
      },
      {
        heading: 'Ledning, strömning och strålning',
        paragraphs: [
          'Värme kan överföras på tre sätt. Vid ledning transporteras energin genom partikelkollisioner, snabbast i metaller. Vid strömning rör sig varm vätska eller gas och tar med sig energin, som i en radiator. Vid strålning färdas energin som infraröd strålning, vilket gör att solen kan värma jorden genom rymden.' ,
          'Glas släpper igenom ljus men hindrar en del av värmestrålningen, vilket är principen för ett växthus. Samma effekt gör att en bil kan bli mycket varm i solen. Att förstå de tre överföringssätten gör det möjligt att välja rätt isolering.' ,
          'Värme förflyttas på tre sätt, och i vardagen samverkar de ofta. I en yttervägg sker ledning genom materialet, i ett rum med element sker strömning när varm luft stiger, och från en brasa sker strålning som kan uppfattas på långt håll. Eftersom strålning inte behöver något medium kan solens värme nå jorden genom rymden, medan ledning och strömning kräver materia. Att känna igen vilken typ som dominerar i en situation är första steget mot att kunna minska energiförlusterna.',
        ],
      },
      {
        heading: 'Isolering och energiförluster',
        paragraphs: [
          'Isolering minskar energiförflyttningen genom att innehålla luft, som leder värme dåligt. Mineralull, frigolit och dubbla fönster används därför i hus. En termos har dubbla väggar med vakuum, vilket nästan helt stoppar både ledning och strömning.' ,
          'Energiförluster från ett hus beror på temperaturskillnaden mot ute, isoleringens tjocklek och otätheter. Att täta springor och ventilera rätt kan spara mycket energi. Dålig isolering ger både högre kostnader och sämre komfort.' ,
          'Isolering fungerar genom att materialet innehåller mycket stillastående luft, som leder värme dåligt. Därför isolerar både frigolit, mineralull och ett fårskinn bra, trots att de ser helt olika ut. Köldbryggor, som en oisolerad betongbalk genom väggen, kan leda bort värme och göra att en i övrigt välisolerad byggnad ändå läcker energi. Drag vid fönster och dörrar är en annan vanlig förlust, som ofta åtgärdas med tätningslister och treskiktglas.',
        ],
      },
    ],
    concepts: [
      { term: 'temperatur', text: 'Ett mått på den genomsnittliga rörelseenergin hos partikkarna i ett ämne.' },
      { term: 'värme', text: 'Energi som förflyttas från ett varmare till ett kallare område.' },
      { term: 'värmekapacitet', text: 'Hur mycket energi som krävs för att värma ett ämne en viss temperatur.' },
      { term: 'värmeledning', text: 'Överföring av värme genom partikelkollisioner, snabbast i metaller.' },
      { term: 'isolering', text: 'Material som bromsar värmeöverföring genom att innehålla luft.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför material',
      steps: [
        { label: '1. Förbered', text: 'Fyll tre muggar med lika varmt vatten.' },
        { label: '2. Isolera', text: 'Linda en med ull, en med aluminiumfolie och lämna en utan.' },
        { label: '3. Mät', text: 'Mät temperaturen efter tio minuter.' },
        { label: '4. Jämför', text: 'Ullen behåller värmen bäst, metallen leder bort värme snabbast.' },
        { label: '5. Förklara', text: 'Luft i ullen bromsar ledning, medan metall leder värme bra.' },
      ],
    },
    connections: [
      'Värme knyter ihop energi, materia och väder och förklarar både husets energibehov och klädval.' ,
      'Kapitlet förbereder arbetet med termodynamik i åk 7–9.' ,
    ],
    summary: [
      'Temperatur beskriver partiklarnas rörelse, medan värme är energi som förflyttas från varmt till kallt. Vatten har hög värmekapacitet.' ,
      'Värme överförs genom ledning, strömning och strålning. Isolering med luft minskar förlusterna, och täta hus sparar energi.' ,
    ],
    exam: [
      'Kunna förklara skillnaden mellan temperatur och värme.' ,
      'Kunna förklara vad värmekapacitet innebär.' ,
      'Kunna beskriva tre sätt som värme kan överföras på.' ,
      'Kunna förklara varför metall känns kallare än trä.' ,
      'Kunna förklara hur isolering fungerar.' ,
      'Kunna ge tre åtgärder som minskar värmeförluster i ett hus.' ,
    ],
    process: {
      title: 'Räkna på uppvärmning av vatten',
      steps: [
        { label: '1. Mät massan', text: 'Väg vattnet eller mät volymen i en mätcylinder. En liter vatten väger ungefär ett kilogram, vilket gör omräkningen enkel.' },
        { label: '2. Mät starttemperaturen', text: 'Sätt ned termometern i vattnet och vänta tills värdet är stabilt. Läs av temperaturen i grader Celsius och skriv upp värdet.' },
        { label: '3. Värm vattnet', text: 'Värm med en doppvärmare eller på platta under omrörning så att temperaturen blir jämn i hela behållaren. Rör försiktigt så att värmen sprids.' },
        { label: '4. Mät sluttemperaturen', text: 'Läs av temperaturen igen när vattnet är varmare och räkna ut temperaturändringen ΔT. Höjning från 20 till 60 grader ger ΔT = 40 grader.' },
        { label: '5. Beräkna energin', text: 'Använd Q = c · m · ΔT, där c för vatten är ungefär 4,18 kJ per kilogram och grad. Två kilogram som värms 40 grader kräver cirka 334 kJ.' },
        { label: '6. Jämför med tillförd effekt', text: 'Dela energin med uppvärmningstiden för att få effekten. Stämmer den inte med doppvärmarens märkeffekt har en del värme läckt ut till omgivningen.' },
      ],
      note: 'Vattens värmekapacitet är hög, 4,18 kJ per kilogram och grad. Det gör vatten lämpligt som kylmedel och förklarar varför havet jämnar ut temperaturen vid kusten.',
    },
    model: {
      title: 'Modell: värmeenergi vid temperaturändring',
      formula: 'Q = c · m · ΔT',
      symbols: [
        { symbol: 'Q', meaning: 'tillförd eller avgiven värmeenergi, mätt i joule (J) eller kilojoule (kJ)' },
        { symbol: 'c', meaning: 'värmekapacitet, energi per kilogram och grad (kJ/(kg·°C))' },
        { symbol: 'm', meaning: 'massa, mätt i kilogram (kg)' },
        { symbol: 'ΔT', meaning: 'temperaturändring i grader Celsius' },
      ],
      note: 'Vatten har c = 4,18 kJ/(kg·°C), medan järn har ungefär 0,45. Därför värms en järnsked mycket snabbare än samma mängd vatten i samma kastrull.',
    },
    misconceptions: [
      { myth: 'Värme och temperatur är samma sak.', correction: 'Temperatur är ett mått på partiklarnas genomsnittliga rörelseenergi, medan värme är energi som förflyttas mellan föremål med olika temperatur.' },
      { myth: 'En stor isbit har alltid högre temperatur än en liten.', correction: 'Temperaturen bestämmer om isen smälter, inte storleken. En stor isbit innehåller mer energi totalt men har samma temperatur som en liten vid samma förhållanden.' },
      { myth: 'Metall känns kallare än trä för att det har lägre temperatur.', correction: 'Metall och trä i samma rum har samma temperatur. Metallen leder värme bättre från handen och känns därför kallare.' },
      { myth: 'Värme stiger alltid uppåt av sig själv.', correction: 'Varm luft stiger eftersom den har lägre densitet, men värme kan också ledas nedåt i ett material. Rörelseriktningen beror på vilken typ av värmetransport som sker.' },
    ],

    pitfall: {
      myth: 'Att kall luft drar in i huset genom väggarna och att metall är kallare än trä vid samma temperatur.' ,
      correction: 'Värme går ut, inte kyla in. Metall och trä har samma temperatur, men metall leder bort värme från huden snabbare och känns därför kallare.' ,
    },
    inquiry: 'Mät temperatur i tre muggar med olika isolering under tio minuter. Rita ett diagram och förklara skillnaderna med ledning och strömning.' ,
    assessment: 'Du visar att du kan området när du kan förklara temperatur, värmeöverföring och isolering med egna mätningar.' ,
  },

  'Elektricitet i hemmet och elsäkerhet': {
    figures: ['krets-ohm'],
    intro: [
      'I hemmet används elektricitet till belysning, matlagning, uppvärmning och laddning. Elnätet levererar växelström med ungefär 230 volt, och säkringar och jordfelsbrytare skyddar installationen. I det här kapitlet lär du dig hur elen kommer till hemmet och hur du använder den säkert.' ,
      'Du ska också kunna beräkna energianvändning och förklara varför felaktig användning kan leda till brand.' ,
    ],
    parts: [
      {
        heading: 'Från elnät till vägguttag',
        paragraphs: [
          'Elen produceras i kraftverk och transporteras i högspänningsledningar till transformatorstationer, som sänker spänningen innan den når bostäderna. I hemmet finns vanligen 230 V växelström, där strömmen byter riktning femtio gånger per sekund.' ,
          'En krets i hemmet är parallellkopplad, så att varje apparat får full spänning och kan användas oberoende av de andra. Säkringar begränsar strömmen i varje grupp, och jordfelsbrytaren bryter strömmen om den går fel väg, till exempel genom en person.' ,
          'Elnätet transporterar energi med hög spänning för att minska förlusterna i ledningarna, och transformatorer sänker sedan spänningen i flera steg innan den når hemmet. I Sverige är spänningen i vägguttaget 230 V, medan elnätets stamledningar kan ligga på 400 000 V. Skillnaden i spänning är skälet till att elnätet byggs i nivåer, och till att transformatorstationer finns nära bostadsområden. I hemmet fördelas sedan strömmen på olika grupper med var sin säkring.',
        ],
      },
      {
        heading: 'Effekt och energianvändning',
        paragraphs: [
          'Effekten i en apparat anges i watt. En apparat på 2000 W som används en timme använder 2 kWh. Energianvändningen beräknas som effekt gånger tid, vilket gör att både hög effekt och lång användningstid ökar förbrukningen.' ,
          'Standby-läge och laddare som sitter kvar kan använda energi utan nytta. Att släcka, dra ur och välja effektiva apparater minskar förbrukningen. Eftersom elen ofta produceras med viss miljöpåverkan sparar det också resurser.' ,
          'En apparats effekt tillsammans med användningstiden avgör hur mycket energi den drar, och elräkningen mäts i kilowattimmar. En tvättmaskin på 2 000 W som körs en timme använder 2 kWh, medan en lampa på 10 W som lyser 200 timmar använder lika mycket. Standby-lägen kan sammantaget stå för en märkbar del av hushållets elanvändning, eftersom många apparater drar ström även när de inte används aktivt. Att mäta med en energimätare i uttaget ger en konkret bild av var energin går.',
        ],
      },
      {
        heading: 'Elsäkerhet',
        paragraphs: [
          'Vatten och el ska hållas åtskilda. Man rör aldrig strömförande delar med våta händer, och trasiga sladdar ska bytas. För många apparater i samma gren kan överbelasta kretsen och leda till brand, eftersom ledningarna blir varma.' ,
          'Vid elolycka ska man bryta strömmen innan man rör personen och larma. Batterier får inte kortslutas eller utsättas för värme, och laddning ska ske med rätt laddare. Kunskap om riskerna är det bästa skyddet, tillsammans med fungerande skydd i installationen.' ,
          'Elsäkerhet bygger på att hindra ström från att gå genom kroppen och att förhindra överhettning i ledningar. Jordfelsbrytaren känner av om ström försvinner ut ur kretsen, till exempel genom en person, och bryter då snabbt. Säkringen skyddar i stället ledningarna mot för stor ström, som kan uppstå vid kortslutning eller överbelastning av ett uttag. Vått utrymme är särskilt riskfyllt eftersom vatten sänker hudens motstånd, så där gäller särskilda regler för uttag och apparater.',
        ],
      },
    ],
    concepts: [
      { term: 'växelström', text: 'Elektrisk ström som byter riktning med jämna mellanrum, som i hemmet.' },
      { term: 'jordfelsbrytare', text: 'Ett skydd som bryter strömmen om den går fel väg, till exempel genom en person.' },
      { term: 'säkring', text: 'Ett skydd som bryter kretsen vid för stark ström.' },
      { term: 'överbelastning', text: 'När för många apparater används i samma krets så att ledningarna blir för varma.' },
      { term: 'kilowattimme', text: 'Energienheten som används på elräkningen, effekt gånger tid.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna elanvändning',
      steps: [
        { label: '1. Läs effekten', text: 'En vattenkokare har effekten 2000 W = 2 kW.' },
        { label: '2. Läs tiden', text: 'Den används 15 minuter per dag, alltså 0,25 h.' },
        { label: '3. Beräkna', text: '2 kW · 0,25 h = 0,5 kWh per dag.' },
        { label: '4. Summera', text: 'På en månad blir det cirka 15 kWh.' },
        { label: '5. Jämför', text: 'En lampa på 10 W som lyser 5 h per dag använder 0,05 kWh per dag.' },
      ],
    },
    connections: [
      'El i hemmet knyter ihop effekt, energi och säkerhet och förklarar elräkningen.' ,
      'Kapitlet förbereder arbetet med elproduktion och hållbar energi.' ,
    ],
    summary: [
      'Hemmets el är växelström med 230 V i parallellkopplade kretsar, skyddade av säkringar och jordfelsbrytare.' ,
      'Energianvändning = effekt · tid och mäts i kWh. Elsäkerhet bygger på att undvika vatten, överbelastning och trasiga sladdar.' ,
    ],
    exam: [
      'Kunna förklara hur elen når hemmet.' ,
      'Kunna förklara varför hemmets kretsar är parallellkopplade.' ,
      'Kunna beräkna energianvändning i kWh.' ,
      'Kunna förklara vad en jordfelsbrytare gör.' ,
      'Kunna ge tre regler för elsäkerhet.' ,
      'Kunna förklara varför överbelastning är farlig.' ,
    ],
    process: {
      title: 'Följ strömmen i en sluten krets',
      steps: [
        { label: '1. Rita kretsen', text: 'Rita batteri, ledningar, strömbrytare och lampa som ett schema. Schemat gör det lättare att se om kretsen är sluten och var strömmen går.' },
        { label: '2. Kontrollera spänningen', text: 'Läs av batteriets spänning i volt. Spänningen är den drivande kraften som pressar laddningarna genom kretsen och är ungefär 1,5 V i ett vanligt batteri.' },
        { label: '3. Slut kretsen', text: 'Stäng strömbrytaren så att det bildas en obruten väg. Först då går ström, eftersom laddningarna behöver en återväg till batteriets andra pol.' },
        { label: '4. Mät strömmen', text: 'Koppla amperemetern i serie med lampan och läs av strömmen i ampere. Strömmen är lika stor överallt i en enkel seriekopplad krets.' },
        { label: '5. Beräkna effekten', text: 'Multiplicera spänning med ström, P = U · I. En lampa med 4,5 V över sig och 0,2 A genom sig använder 0,9 W.' },
        { label: '6. Beräkna energin', text: 'Multiplicera effekten med tiden för att få energin. 0,9 W i två timmar ger 1,8 Wh, alltså 0,0018 kWh, vilket är en rimlig storlek för en liten lampa.' },
      ],
      note: 'Ohms lag säger att strömmen ökar när spänningen ökar och minskar när motståndet ökar: I = U / R. En kortslutning ger mycket lågt motstånd och därför en farligt hög ström.',
    },
    model: {
      title: 'Modell: spänning, ström och effekt',
      formula: 'I = U / R      P = U · I      E = P · t',
      symbols: [
        { symbol: 'U', meaning: 'spänning, mätt i volt (V)' },
        { symbol: 'I', meaning: 'ström, mätt i ampere (A)' },
        { symbol: 'R', meaning: 'motstånd, mätt i ohm (Ω)' },
        { symbol: 'P', meaning: 'effekt, mätt i watt (W)' },
      ],
      note: 'En apparat på 2 000 W som används en timme drar 2 kWh. Samma energi skulle en lampa på 20 W behöva hundra timmar för att använda.',
    },
    misconceptions: [
      { myth: 'Strömmen förbrukas i lampan så att det blir mindre kvar.', correction: 'Strömmen är lika stor före och efter lampan i en seriekopplad krets. Det är energin som omvandlas, inte mängden laddning.' },
      { myth: 'Det är spänningen som är farlig, inte strömmen.', correction: 'Strömmen genom kroppen avgör skadan, men spänningen bestämmer hur stor strömmen blir. Därför är båda viktiga, och torr hud ger högre motstånd än våt.' },
      { myth: 'Ett batteri kan ge hur mycket ström som helst utan risk.', correction: 'Ett kortslutet batteri kan ge mycket hög ström och bli mycket varmt. Därför ska batteripoler aldrig kopplas ihop med metallföremål.' },
      { myth: 'En starkare lampa har alltid högre motstånd.', correction: 'En lampa med hög effekt vid samma spänning har lägre motstånd, eftersom den släpper igenom mer ström.' },
    ],

    pitfall: {
      myth: 'Att en apparat med hög effekt alltid använder mest energi och att det är ofarligt att byta säkring till en starkare.' ,
      correction: 'Energianvändningen beror på effekt och tid. En starkare säkring än ledningen tål kan orsaka brand.' ,
    },
    inquiry: 'Läs effekten på fem apparater hemma och beräkna veckoanvändningen. Föreslå två åtgärder som minskar förbrukningen mest.' ,
    assessment: 'Du visar att du kan området när du kan beräkna elanvändning och förklara hur elsäkerhet fungerar.' ,
  },

  'Ljusets brytning och linser': {
    figures: ['brytning'],
    intro: [
      'När ljus går från ett material till ett annat ändrar det riktning. Det kallas brytning och beror på att ljusets hastighet skiljer sig mellan material. Brytning gör att en pinne i vattnet ser bruten ut och att en lins kan samla ljus.' ,
      'I det här kapitlet lär du dig hur brytning fungerar, hur linser avbildar och hur ögat och glasögon använder samma principer.' ,
    ],
    parts: [
      {
        heading: 'Brytning vid gränsytor',
        paragraphs: [
          'Ljus färdas snabbare i luft än i vatten och glas. När ljuset går snett in i ett tätare medium bromsas det och böjs mot normalen, den linje som är vinkelrät mot ytan. Går det från tätare till tunnare medium böjs det i stället bort från normalen.' ,
          'Brytningen förklarar speglingar i vatten, regnbågar och varför en fisk ser större ut än den är. Vid en viss vinkel kan ljuset inte längre lämna mediet utan reflekteras helt, vilket kallas totalreflektion och används i fiberoptik.' ,
          'Brytning uppstår när ljuset byter medium och därmed ändrar hastighet, vilket får strålen att ändra riktning. Hur mycket den böjs beror på infallsvinkeln och på skillnaden i brytningsindex mellan materialen. Vid en viss vinkel kan ljuset inte längre komma ut utan reflekteras inifrån, vilket kallas totalreflektion och utnyttjas i fiberoptik. Samma fenomen gör att en pinne i vatten ser avbruten ut och att en fisk kan se ut att ligga på ett annat ställe än den gör.',
        ],
      },
      {
        heading: 'Linser och avbildning',
        paragraphs: [
          'En konvex lins är tjockast i mitten och samlar parallellt ljus i en brännpunkt. En konkav lins är tunnast i mitten och sprider ljuset. Linsens styrka beror på hur krökt ytan är och på materialets brytningsindex.' ,
          'I en kamera och i ögat bildas en bild på en skärm eller näthinna. Bilden blir upp-och-nedvänd och mindre när föremålet är långt borta. Genom att ändra avståndet mellan lins och skärm kan bilden bli skarp, vilket kallas att fokusera.' ,
          'En lins kan beskrivas med brännvidden, som anger hur starkt den samlar ljuset. Ju kortare brännvidd, desto kraftigare brytning och desto större förstoring vid ett givet avstånd. Kameraobjektiv, förstoringsglas och glasögon bygger på samma princip men används på olika sätt. I en systemkamera kan objektivet bytas för att ändra brännvidd, medan ögats lins i stället ändrar form för att ställa in skärpan på olika avstånd.',
        ],
      },
      {
        heading: 'Ögat och synfel',
        paragraphs: [
          'Ögats lins kan ändra form för att fokusera på olika avstånd. Närläsning kräver en tjockare lins än att titta på avlägsna föremål. Med åldern blir linsen stelare, och därför blir det svårare att läsa utan glasögon.' ,
          'Närsynthet innebär att bilden hamnar framför näthinnan och avhjälps med en konkav lins. Översynthet innebär att bilden hamnar bakom näthinnan och avhjälps med en konvex lins. Glasögon flyttar alltså bilden till rätt plats på näthinnan.' ,
          'Ögats lins arbetar tillsammans med hornhinnan för att samla ljuset på näthinnan, där bilden blir upp och ned. Närsynthet innebär att bilden hamnar framför näthinnan och avhjälps med en konkav lins, medan översynthet innebär att den hamnar bakom och kräver en konvex lins. Ålderssynthet beror på att linsen blir stelare och har svårare att ställa om till närseende. Synfel mäts i dioptrier, och ju högre tal med minustecken, desto starkare närsynthet.',
        ],
      },
    ],
    concepts: [
      { term: 'brytning', text: 'När ljus ändrar riktning då det går mellan två material med olika ljushastighet.' },
      { term: 'normal', text: 'Den linje som är vinkelrät mot en yta och används för att beskriva brytning.' },
      { term: 'konvex lins', text: 'En lins som är tjockast i mitten och samlar parallellt ljus i en brännpunkt.' },
      { term: 'brännpunkt', text: 'Den punkt där en konvex lins samlar parallellt infallande ljus.' },
      { term: 'närsynthet', text: 'Ett synfel där bilden hamnar framför näthinnan och avhjälps med en konkav lins.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök brytning',
      steps: [
        { label: '1. Förbered', text: 'Fyll ett glas med vatten och lägg en penna i det.' },
        { label: '2. Observera', text: 'Pennan ser bruten ut vid vattenytan.' },
        { label: '3. Variera', text: 'Prova att titta från olika vinklar.' },
        { label: '4. Förklara', text: 'Ljuset från pennan bryts när det lämnar vattnet och når ögat från en annan vinkel.' },
        { label: '5. Slutsats', text: 'Brytning ändrar ljusets riktning och därmed hur vi uppfattar föremålets läge.' },
      ],
    },
    connections: [
      'Brytning knyter ihop ljus, geometri och optik och förklarar både glasögon och kamera.' ,
      'Kapitlet förbereder arbetet med vågor och strålning i åk 7–9.' ,
    ],
    summary: [
      'Ljus bryts när det går mellan material med olika ljushastighet. Brytningen beror på infallsvinkeln och materialens täthet.' ,
      'Konvexa linser samlar ljus och konkava sprider det. Ögat fokuserar med linsen, och synfel korrigeras med glasögon.' ,
    ],
    exam: [
      'Kunna förklara varför ljus bryts.' ,
      'Kunna beskriva skillnaden mellan konvex och konkav lins.' ,
      'Kunna förklara vad brännpunkt är.' ,
      'Kunna förklara varför en penna ser bruten ut i vatten.' ,
      'Kunna förklara hur ögat fokuserar.' ,
      'Kunna förklara hur närsynthet korrigeras.' ,
    ],
    process: {
      title: 'Följ en ljusstråle genom en lins',
      steps: [
        { label: '1. Rita en optisk axel', text: 'Dra en rak linje genom linsens mitt och markera linsens läge. Axeln är den referens som alla avstånd mäts från.' },
        { label: '2. Markera brännpunkten', text: 'Bestäm linsens brännvidd och sätt ut brännpunkten på axeln. En starkt välvd lins har kort brännvidd och bryter ljuset kraftigt.' },
        { label: '3. Rita strålen från föremålet', text: 'Utgå från föremålets topp och rita en stråle parallellt med axeln. Efter linsen går den genom brännpunkten på andra sidan.' },
        { label: '4. Rita den andra strålen', text: 'Rita en stråle genom linsens mitt. Den går rakt igenom utan att ändra riktning, eftersom den träffar linsen vinkelrätt.' },
        { label: '5. Hitta bildpunkten', text: 'Där de två strålarna möts bildas bilden. Är föremålet längre bort än brännvidden blir bilden reell och kan fångas på en skärm.' },
        { label: '6. Beskriv bilden', text: 'Avgör om bilden är större eller mindre, upprätt eller omvänd och reell eller skenbild. En förstoringslins ger en skenbild som inte kan fångas på en skärm.' },
      ],
      note: 'Brytning sker eftersom ljusets hastighet ändras när det går mellan två material. Ljuset böjs mot normalen när det går från luft till glas och bort från normalen när det går tillbaka ut i luft.',
    },
    model: {
      title: 'Modell: linsens avbildning',
      formula: '1/f = 1/a + 1/b      förstoring = b / a',
      symbols: [
        { symbol: 'f', meaning: 'brännvidd, avståndet från linsen till brännpunkten' },
        { symbol: 'a', meaning: 'avståndet från föremålet till linsen' },
        { symbol: 'b', meaning: 'avståndet från linsen till bilden' },
        { symbol: 'brytningsindex', meaning: 'mått på hur mycket ett material bromsar ljuset' },
      ],
      note: 'En konvex lins samlar ljuset och kan ge en reell bild, medan en konkav lins sprider ljuset och bara ger en mindre skenbild. Det är därför närsynta använder konkava glas.',
    },
    misconceptions: [
      { myth: 'Ljuset böjs för att linsen är gjord av glas.', correction: 'Brytningen beror på att ljusets hastighet ändras mellan materialen, inte på glaset i sig. Även vatten och plast bryter ljus.' },
      { myth: 'En lins förstorar alltid bilden.', correction: 'En lins kan både förstora och förminska. Det beror på avståndet mellan föremålet och linsen jämfört med brännvidden.' },
      { myth: 'En skenbild finns på en bestämd plats i rummet.', correction: 'En skenbild kan inte fångas på en skärm, eftersom strålarna inte möts där. Den uppstår i betraktarens öga som en förlängning av strålarna.' },
      { myth: 'Glasögon botar närsynthet.', correction: 'Glasögonen flyttar bilden så att den hamnar på näthinnan, men ögats form är oförändrad. De kompenserar synfelet men botar det inte.' },
    ],

    pitfall: {
      myth: 'Att ljus alltid går rakt igenom genomskinliga material och att en lins bara förstorar.' ,
      correction: 'Ljus bryts vid gränsytor, och en lins kan både förstora, förminska och vända bilden beroende på avstånd.' ,
    },
    inquiry: 'Mät brännvidden för en lupp genom att fokusera solljus på papper. Jämför med en starkare lins och förklara skillnaden.' ,
    assessment: 'Du visar att du kan området när du kan förklara brytning, linsers verkan och hur synfel korrigeras.' ,
  },

  'Färg och ljus': {
    figures: ['fargspektrum'],
    intro: [
      'Vitt ljus innehåller alla färger. När ljus träffar ett föremål absorberas en del färger och resten reflekteras. Den färg vi ser är den som når ögat. I det här kapitlet lär du dig hur färger uppstår och varför en röd tröja ser svart ut i grönt ljus.' ,
      'Du ska också kunna förklara regnbågen och varför färgblandning i ljus fungerar annorlunda än färgblandning i färg.' ,
    ],
    parts: [
      {
        heading: 'Spektrum och färgblandning',
        paragraphs: [
          'Vitt ljus kan delas upp i ett spektrum av rött, orange, gult, grönt, blått och violett med hjälp av ett prisma. Det sker eftersom olika färger bryts olika mycket. Regnbågen bildas när solljus bryts och reflekteras i regndroppar.' ,
          'I ljus blandas färger additivt: rött, grönt och blått ljus ger vitt tillsammans. I färg blandas pigment subtraktivt: blandar du alla färger blir resultatet mörkt, eftersom varje pigment absorberar en del av ljuset. Därför skiljer sig färgblandning i en skärm från färgblandning med kritor.' ,
          'Färger kan blandas på två helt olika sätt, och det är lätt att blanda ihop dem. I en skärm blandas ljus additivt: rött, grönt och blått ljus ger tillsammans vitt, och skärmens pixlar lyser med olika styrka för att ge alla färger. När färgpigment blandas subtraktivt fungerar det motsatt, eftersom varje pigment tar bort våglängder. Därför blir blandning av röd och grön färg i en skärm gul, medan blandning av röd och grön färg i en målarlåda ger en grumlig brun ton.',
        ],
      },
      {
        heading: 'Varför föremål har färg',
        paragraphs: [
          'Ett föremål ser rött ut när det reflekterar rött ljus och absorberar andra färger. Ett vitt föremål reflekterar nästan allt ljus, medan ett svart absorberar nästan allt. Färgen beror alltså både på föremålet och på ljuset som belyser det.' ,
          'Belyser du en röd tröja med grönt ljus ser den nästan svart ut, eftersom det inte finns rött ljus att reflektera. Samma sak gäller i butiker med starkt färgat ljus, där kläder kan se annorlunda ut än i dagsljus.' ,
          'Ett föremåls färg bestäms av vilka våglängder dess yta reflekterar och vilka den absorberar. En grön yta reflekterar grönt ljus och omvandlar resten till värme, vilket gör att mörka ytor blir varmare i solen. Färgen beror också på ljuset: i natriumlampors gulorange sken ser nästan allt gult eller grått ut, eftersom det bara finns vissa våglängder att reflektera. Därför är det viktigt att bedöma färg i dagsljus eller i en ljuskälla med fullt spektrum.',
        ],
      },
      {
        heading: 'Färg i vardagen',
        paragraphs: [
          'Färg används för signaler, som röda och gröna trafikljus, och för säkerhet, som reflexer och varningsskyltar. Kontrasten mellan färger påverkar läsbarheten, och därför är färgval viktigt i design och skyltning.' ,
          'Tryck och skärmar bygger på olika färgsystem. En skärm blandar ljus, medan ett tryck blandar pigment, vilket gör att samma bild kan se olika ut. Att känna till skillnaden hjälper dig att förstå varför färger inte alltid stämmer mellan skärm och papper.' ,
          'Färg används för att förmedla information och påverka upplevelsen, från varningsskyltar till klädsel och inredning. Rött används ofta för förbud och varning eftersom det syns tydligt även på långt håll, medan grönt signalerar säkerhet eller tillåtet. I trafiken är kontrasten viktigare än färgen i sig: en reflex som reflekterar ljuset tillbaka mot föraren syns mycket bättre än en ljus yta som sprider ljuset åt alla håll. Därför är reflexer och varselkläder konstruerade för att returnera ljuset i samma riktning som det kom.',
        ],
      },
    ],
    concepts: [
      { term: 'spektrum', text: 'Uppdelningen av vitt ljus i olika färger efter våglängd.' },
      { term: 'absorption', text: 'När ett föremål tar upp en del av ljuset och omvandlar det till värme.' },
      { term: 'reflektion', text: 'När ljus studsar mot en yta och når ögat.' },
      { term: 'additiv färgblandning', text: 'När färgat ljus blandas, till exempel rött, grönt och blått som ger vitt.' },
      { term: 'subtraktiv färgblandning', text: 'När pigment blandas och allt fler färger absorberas, vilket ger mörkare resultat.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök färger med ljus',
      steps: [
        { label: '1. Förbered', text: 'Lägg föremål i olika färger på ett bord.' },
        { label: '2. Belys', text: 'Använd en röd lampa i ett mörkt rum.' },
        { label: '3. Observera', text: 'Röda föremål syns tydligt, medan gröna och blå ser mörka ut.' },
        { label: '4. Förklara', text: 'Föremålen kan bara reflektera färger som finns i ljuset.' },
        { label: '5. Slutsats', text: 'Upplevd färg beror på både föremålets reflektion och ljuskällans spektrum.' },
      ],
    },
    connections: [
      'Färg knyter ihop ljus, ögat och teknik och förklarar både regnbågar och skärmar.' ,
      'Kapitlet förbereder arbetet med våglängder och elektromagnetiskt spektrum.' ,
    ],
    summary: [
      'Vitt ljus innehåller alla färger, och föremål får sin färg av det ljus de reflekterar. Färger kan blandas additivt i ljus och subtraktivt med pigment.' ,
      'Upplevd färg beror på belysningen, vilket förklarar varför kläder kan se olika ut i olika ljus.' ,
    ],
    exam: [
      'Kunna förklara hur ett spektrum uppstår.' ,
      'Kunna förklara varför ett föremål ser rött ut.' ,
      'Kunna skilja på additiv och subtraktiv färgblandning.' ,
      'Kunna förklara varför en röd tröja ser mörk ut i grönt ljus.' ,
      'Kunna förklara hur en regnbåge bildas.' ,
      'Kunna ge exempel på färgens betydelse för säkerhet.' ,
    ],
    process: {
      title: 'Dela upp vitt ljus och förklara en färg',
      steps: [
        { label: '1. Rikta vitt ljus mot ett prisma', text: 'Låt en smal ljusstråle träffa ett prisma i ett mörkt rum. Prismat bryter olika våglängder olika mycket och delar därför upp ljuset.' },
        { label: '2. Fånga spektrumet', text: 'Sätt en vit skärm bakom prismat så syns färgerna i ordning: rött, orange, gult, grönt, blått och violett. Ordningen är alltid densamma.' },
        { label: '3. Mät våglängderna', text: 'Rött ljus har längre våglängd, ungefär 700 nanometer, medan violett ligger kring 400 nanometer. Våglängden avgör vilken färg ögat uppfattar.' },
        { label: '4. Belys ett föremål', text: 'Låt vitt ljus falla på ett färgat papper. En röd yta reflekterar de röda våglängderna och absorberar de övriga, som i stället blir värme.' },
        { label: '5. Byt ljuskälla', text: 'Belys samma yta med grönt ljus. Den röda ytan reflekterar nästan inget och ser nästan svart ut, eftersom det inte finns något rött ljus att reflektera.' },
        { label: '6. Jämför och förklara', text: 'Jämför de två situationerna och förklara att föremålets färg uppstår i samspelet mellan ljuset och ytan. Färgen finns varken bara i ljuset eller bara i föremålet.' },
      ],
      note: 'Vitt ljus är en blandning av alla synliga våglängder. När färger blandas additivt, som i en skärm, blir rött, grönt och blått tillsammans vitt, medan blandning av färgpigment fungerar subtraktivt.',
    },
    model: {
      title: 'Modell: ljusets väg till ögat',
      formula: 'vit ljus = alla våglängder | färg = reflekterad våglängd',
      symbols: [
        { symbol: 'våglängd', meaning: 'avstånd mellan två vågtoppar, anges i nanometer (nm)' },
        { symbol: 'spektrum', meaning: 'ljus uppdelat efter våglängd från rött till violett' },
        { symbol: 'absorption', meaning: 'när ett föremål tar upp ljus och omvandlar det till värme' },
        { symbol: 'reflektion', meaning: 'när ljus studsar tillbaka från en yta' },
      ],
      note: 'En vit yta reflekterar alla våglängder, en svart yta absorberar nästan allt. Därför blir en svart bil varmare i solen än en vit, eftersom mer ljus omvandlas till värme.',
    },
    misconceptions: [
      { myth: 'Färg finns i föremålet oavsett ljus.', correction: 'Färgen uppstår när ljus träffar föremålet och vissa våglängder reflekteras. I mörker syns ingen färg alls.' },
      { myth: 'Blandar man alla färger får man alltid svart.', correction: 'Det beror på om man blandar ljus eller pigment. Ljus i alla färger blir vitt, medan pigment som blandas drar ifrån varandra och närmar sig svart.' },
      { myth: 'Rött ljus är starkare än blått.', correction: 'Rött och blått är olika våglängder, inte olika styrkor. Styrkan beror på hur mycket ljus som kommer in, oavsett färg.' },
      { myth: 'En spegel har ingen egen färg, så den är vit.', correction: 'En spegel reflekterar nästan allt ljus och ser därför ut som omgivningen. En vit yta sprider ljuset åt alla håll i stället för att ge en bild.' },
    ],

    pitfall: {
      myth: 'Att ett föremål har en egen färg som alltid ser likadan ut och att alla färger blandas på samma sätt.' ,
      correction: 'Färgen beror på belysningen och på vilket ljus som reflekteras. Ljus blandas additivt, pigment subtraktivt.' ,
    },
        inquiry: 'Belys färgade papper med rött, grönt och blått ljus och anteckna hur färgerna förändras. Förklara med absorption och reflektion.',
    assessment: 'Du visar att du kan området när du kan förklara spektrum, färgblandning och varför föremål ser olika ut i olika ljus.' ,
  },

  'Ljudets egenskaper och buller': {
    figures: ['ljudvag'],
    intro: [
      'Ljud är en tryckvåg som fortplantas genom luft, vatten eller fast material. Frekvensen bestämmer tonhöjden och amplituden styrkan. Hur vi upplever ljud beror också på hörseln och på omgivningen.' ,
      'I det här kapitlet lär du dig om frekvens, decibel, resonans och buller, och varför hörselskydd är viktigt i skolan, på konserter och i arbetslivet.' ,
    ],
    parts: [
      {
        heading: 'Frekvens, våglängd och tonhöjd',
        paragraphs: [
          'Frekvensen anger antalet svängningar per sekund och mäts i hertz. Människan hör ungefär mellan 20 och 20 000 Hz, men förmågan avtar med åldern. Hundar och fladdermöss hör högre frekvenser, vilket är anledningen till att en hundvisselpipa kan vara ohörbar för oss.' ,
          'En hög ton har kort våglängd och en låg ton lång våglängd, eftersom våglängd och frekvens hänger ihop genom ljudets hastighet. I luft är ljudhastigheten cirka 340 m/s, vilket gör att en åskknall hörs flera sekunder efter blixten.' ,
          'Tonhöjden bestäms av frekvensen, alltså antalet svängningar per sekund, och anges i hertz. En ton med dubbla frekvensen uppfattas som en oktav högre, vilket är grunden för musikens tonsystem. Människans hörselomfång sträcker sig ungefär från 20 till 20 000 Hz, och förmågan att höra de högsta tonerna avtar normalt med åldern. Instrument stäms efter bestämda frekvenser, till exempel 440 Hz för kammarton A.',
        ],
      },
      {
        heading: 'Ljudstyrka och decibel',
        paragraphs: [
          'Ljudstyrka mäts i decibel, som är en logaritmisk skala. En ökning med 10 dB upplevs ungefär dubbelt så stark. Normalt samtal ligger runt 60 dB, medan en konsert kan nå 100 dB eller mer.' ,
          'Långvarig exponering över 85 dB kan ge hörselskador, och mycket starka ljud kan skada direkt. Därför finns regler för buller på arbetsplatser och i skolor, och hörselskydd rekommenderas vid konserter och arbete med maskiner.' ,
          'Ljudstyrka mäts i decibel på en logaritmisk skala, eftersom örat uppfattar ljud över ett mycket stort område. En ökning med 3 dB motsvarar ungefär en fördubbling av ljudintensiteten, medan 10 dB upplevs som ungefär dubbelt så starkt. Därför kan en liten siffra i tabellen betyda en stor skillnad i praktiken. Vid 85 dB under en arbetsdag finns risk för hörselskada, och vid konserter kan nivåerna ligga över 100 dB nära scenen.',
        ],
      },
      {
        heading: 'Resonans, eko och buller',
        paragraphs: [
          'Resonans uppstår när ett föremål sätts i svängning av en frekvens som passar dess egen svängning. En stämgaffel kan få en annan att ljuda, och en sångare kan krossa ett glas med rätt ton. Resonans kan också förstärka oönskat buller i byggnader.' ,
          'Eko uppstår när ljud reflekteras mot hårda ytor. Mjuka material dämpar ljud och används i ljudisolering. Buller är oönskat ljud som kan störa sömn, koncentration och hälsa, och åtgärder handlar både om att dämpa källan och att skydda mottagaren.' ,
          'Resonans uppstår när ett föremål träffas av en svängning med samma frekvens som dess egen, vilket gör att svängningen förstärks. Det är därför en glasflöjt kan få ett glas att vibrera och varför vissa byggnader svajar i takt med vinden. Eko är en fördröjd reflektion av ljudet som hörs tydligt i stora, hårda rum men dämpas av mjuka material. Buller definieras som oönskat ljud och kan minskas vid källan, på vägen eller hos mottagaren med hörselskydd.',
        ],
      },
    ],
    concepts: [
      { term: 'frekvens', text: 'Antalet svängningar per sekund, mätt i hertz, som bestämmer tonhöjden.' },
      { term: 'decibel', text: 'En logaritmisk enhet för ljudstyrka där höga värden kan skada hörseln.' },
      { term: 'resonans', text: 'När ett föremål sätts i svängning av en frekvens som matchar dess egen.' },
      { term: 'buller', text: 'Oönskat ljud som kan störa sömn, koncentration och hälsa.' },
      { term: 'ljudisolering', text: 'Material och konstruktioner som dämpar ljudets utbredning.' },
    ],
    example: {
      title: 'Genomfört exempel: mät ljudnivåer',
      steps: [
        { label: '1. Mät vila', text: 'Mät ljudnivån i ett tyst klassrum med en ljudmätare eller app.' },
        { label: '2. Mät samtal', text: 'Mät under ett normalt samtal.' },
        { label: '3. Mät musik', text: 'Mät på behaglig och på hög volym.' },
        { label: '4. Jämför', text: 'Skillnaden i decibel är stor trots att volymen bara ändrats något.' },
        { label: '5. Bedöm', text: 'Avgör vilka nivåer som kräver hörselskydd och varför.' },
      ],
    },
    connections: [
      'Ljud knyter ihop vågrörelser, hörsel och hälsa och förklarar varför buller regleras.' ,
      'Kapitlet förbereder arbetet med vågor och signaler i nästa kapitel.' ,
    ],
    summary: [
      'Ljud är en tryckvåg. Frekvensen bestämmer tonhöjden och mäts i hertz, medan styrkan mäts i decibel på en logaritmisk skala.' ,
      'Resonans förstärker ljud vid vissa frekvenser, och buller kan skada hörseln. Dämpning och hörselskydd är viktiga åtgärder.' ,
    ],
    exam: [
      'Kunna förklara vad frekvens och amplitud betyder för ljud.' ,
      'Kunna ange hörselområdet för en människa.' ,
      'Kunna förklara varför decibelskalan är logaritmisk.' ,
      'Kunna ge exempel på ljudnivåer i vardagen.' ,
      'Kunna förklara vad resonans är.' ,
      'Kunna ge tre sätt att skydda hörseln mot buller.' ,
    ],
    process: {
      title: 'Mät ljudets hastighet och styrka',
      steps: [
        { label: '1. Skapa ett tydligt ljud', text: 'Slå två träklossar mot varandra eller använd en startpistol. Ljudet ska vara kort och ha en skarp start så att tiden går att mäta.' },
        { label: '2. Mät avståndet', text: 'Mät upp en sträcka på minst femtio meter utomhus, där det inte finns hinder som ger eko. Avståndet ska vara känt med några decimeters noggrannhet.' },
        { label: '3. Mät tiden till ekot', text: 'Starta tidtagningen när du ser slaget och stoppa den när ljudet hörs. Ljuset når dig nästan omedelbart, medan ljudet tar tid på sig.' },
        { label: '4. Räkna ut hastigheten', text: 'Dela dubbla sträckan med tiden, eftersom ljudet går fram och tillbaka. Vid 20 grader blir resultatet ungefär 340 m/s.' },
        { label: '5. Mät ljudnivån', text: 'Använd en ljudnivåmätare och håll den på samma avstånd från ljudkällan varje gång. Decibelskalan är logaritmisk, så 10 dB högre innebär tio gånger högre ljudintensitet.' },
        { label: '6. Jämför med gränsvärden', text: 'Jämför mätningen med riktvärdena för buller, till exempel 85 dB som gräns vid arbete under en åttatimmarsdag. Dra slutsats om hörselskydd behövs.' },
      ],
      note: 'Ljud behöver ett medium och kan inte färdas i vakuum. Hastigheten är högst i fasta material, lägre i vätskor och lägst i luft, eftersom partiklarna sitter tätare i fast form.',
    },
    model: {
      title: 'Modell: ljudets storheter',
      formula: 'v = f · λ      L = 20 · log(I / I₀)',
      symbols: [
        { symbol: 'f', meaning: 'frekvens i hertz (Hz), bestämmer tonhöjden' },
        { symbol: 'λ', meaning: 'våglängd i meter, avståndet mellan två förtätningar' },
        { symbol: 'v', meaning: 'ljudets hastighet i mediet, cirka 340 m/s i luft' },
        { symbol: 'dB', meaning: 'decibel, logaritmisk enhet för ljudnivå' },
      ],
      note: 'Människan hör ungefär mellan 20 Hz och 20 000 Hz, och förmågan att höra höga frekvenser avtar med åldern. Ljud över 20 000 Hz kallas ultraljud.',
    },
    misconceptions: [
      { myth: 'Ljud färdas snabbare i luft än i vatten.', correction: 'Ljud går snabbare i vatten, ungefär 1 500 m/s, och ännu snabbare i stål. Tätare partiklar förmedlar svängningen effektivare.' },
      { myth: 'Dubbelt så hög decibelsiffra betyder dubbelt så starkt ljud.', correction: 'Decibelskalan är logaritmisk. En ökning med 10 dB motsvarar tio gånger högre intensitet, och 20 dB hundra gånger.' },
      { myth: 'Ljud kan färdas i rymden.', correction: 'Rymden är nästan vakuum och saknar tillräckligt med partiklar för att föra ljudet vidare. Därför är det helt tyst mellan stjärnorna.' },
      { myth: 'Hörselskador av buller märks direkt.', correction: 'Hörselnedsättning av buller utvecklas ofta långsamt och märks först när den är bestående. Därför är skydd viktigt även vid ljud som inte känns obehagligt.' },
    ],

    pitfall: {
      myth: 'Att ljudstyrka mäts i en vanlig linjär skala och att stark musik bara påverkar hörseln tillfälligt.' ,
      correction: 'Decibel är logaritmisk, så 10 dB mer är mycket starkare. Upprepad exponering för starkt ljud kan ge bestående hörselskador.' ,
    },
    inquiry: 'Mät ljudnivån i olika miljöer under en skoldag och jämför med rekommenderade nivåer. Föreslå åtgärder för den bullrigaste platsen.' ,
    assessment: 'Du visar att du kan området när du kan förklara ljudets egenskaper och resonera om buller och hörselskydd.' ,
  },

  'Tryck i vätskor och gaser': {
    figures: ['tryck-djup'],
    intro: [
      'Tryck är kraft per yta. I vätskor och gaser ökar trycket med djupet, eftersom mer material pressar nedåt. Atmosfären har också ett tryck som påverkar allt omkring oss, från vädret till hur en simbassäng känns i öronen.' ,
      'I det här kapitlet lär du dig hur tryck uppstår, vad som händer med trycket på hög höjd och hur tryck används i teknik, till exempel hydraulik.' ,
    ],
    parts: [
      {
        heading: 'Tryck och djup',
        paragraphs: [
          'Tryck mäts i pascal, där 1 Pa = 1 N/m². I en vätska ökar trycket med djupet eftersom vätskan ovanför pressar nedåt. Därför blir öronen tryckta när du dyker, och en dykare måste andas luft med högre tryck på stora djup.' ,
          'Trycket beror på vätskans densitet och på djupet, men inte på kärlets form. En smal och en vid behållare med samma djup har samma tryck vid botten. Det kallas Pascals princip och förklarar hur hydrauliska system kan lyfta tunga laster.' ,
          'Trycket i en vätska ökar linjärt med djupet, och det beror på att varje kvadratmeter längre ned bär vikten av all vätska ovanför. Vid tio meters djup i vatten är trycket ungefär dubbelt så stort som vid ytan, eftersom vattnet där ger ett extra tryck på cirka 100 kPa. Dykare måste därför andas luft med samma tryck som omgivningen och avge den långsamt vid uppstigning. Samma princip förklarar varför en damm med högt vattenstånd behöver tjockare väggar längst ned.',
        ],
      },
      {
        heading: 'Lufttryck och höjd',
        paragraphs: [
          'Lufttrycket vid havsytan är cirka 100 kPa, vilket motsvarar tyngden av en luftpelare ovanför. Med höjden minskar mängden luft ovanför, och trycket blir lägre. Därför måste flygplan ha kabintryck och bergsbestigare anpassa sig gradvis.' ,
          'När trycket sjunker kokar vatten vid lägre temperatur, eftersom kokning sker när ångtrycket blir lika stort som lufttrycket. På höga berg kan därför vatten koka redan vid 90 grader, vilket påverkar matlagningen.' ,
          'Lufttrycket minskar med höjden eftersom en mindre del av atmosfären ligger ovanför. På 5 500 meters höjd är trycket ungefär hälften av det vid havsytan, vilket gör att syrehalten per andetag sjunker och kroppen måste kompensera. Samma effekt gör att flygplan har kabintryck och att förpackningar kan svälla när de fraktas över berg. Väderomslag ändrar också lufttrycket, och därför mäts det noggrant i meteorologiska stationer.',
        ],
      },
      {
        heading: 'Tryck i teknik och kroppen',
        paragraphs: [
          'Hydraulik använder tryck för att överföra kraft. En liten kolv som trycks ned kan skapa en stor kraft på en större kolv, vilket används i grävmaskiner och bromsar. Pneumatik gör samma sak med luft, som i bussdörrar och verktyg.' ,
          'Kroppen använder tryck i blodomloppet och i andningen. Blodtrycket anger kraften mot kärlväggarna, och andningen bygger på tryckskillnader mellan lungor och omgivning. Att förstå tryck gör det lättare att förklara både dykning och hälsa.' ,
          'Tryck används tekniskt för att skapa kraft med liten insats, som i en hydraulisk domkraft där en liten kolv trycker på en stor. Kroppen utnyttjar också tryck: hjärtat skapar ett blodtryck som driver blodet genom kärlen, och lungorna använder tryckskillnader för att fylla lungblåsorna. Blodtrycket anges som två tal, till exempel 120/80, där det första är trycket när hjärtat drar ihop sig. Både för högt och för lågt tryck kan påverka hälsan, vilket gör mätningen till ett vanligt hälsoprov.',
        ],
      },
    ],
    concepts: [
      { term: 'tryck', text: 'Kraft per yta, mätt i pascal.' },
      { term: 'pascal', text: 'Enheten för tryck, 1 Pa = 1 newton per kvadratmeter.' },
      { term: 'hydraulik', text: 'Teknik som använder tryck i vätska för att överföra och förstärka kraft.' },
      { term: 'lufttryck', text: 'Det tryck som luften utövar, som avtar med höjden.' },
      { term: 'hydrostatiskt tryck', text: 'Trycket i en vätska som ökar med djupet.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök tryck med en flaska',
      steps: [
        { label: '1. Förbered', text: 'Gör tre hål på olika höjd i en plastflaska.' },
        { label: '2. Fyll', text: 'Fyll flaskan med vatten och sätt på korken.' },
        { label: '3. Observera', text: 'Vattnet sprutar längst från det nedersta hålet.' },
        { label: '4. Förklara', text: 'Trycket är störst vid botten eftersom mer vatten pressar nedåt.' },
        { label: '5. Slutsats', text: 'Tryck i en vätska ökar med djupet och är oberoende av kärlets form.' },
      ],
    },
    connections: [
      'Tryck knyter ihop kraft, vätskor och gaser och förklarar både dyking och hydraulik.' ,
      'Kapitlet förbereder arbetet med vätskors och gasers mekanik i högre årskurser.' ,
    ],
    summary: [
      'Tryck är kraft per yta och mäts i pascal. I vätskor ökar trycket med djupet och beror inte på kärlets form.' ,
      'Lufttrycket avtar med höjden och påverkar kokpunkten. Hydraulik utnyttjar tryck för att överföra kraft.' ,
    ],
    exam: [
      'Kunna förklara vad tryck är och vilken enhet det mäts i.' ,
      'Kunna förklara varför trycket ökar med djupet.' ,
      'Kunna förklara varför kärlets form inte påverkar trycket vid botten.' ,
      'Kunna förklara hur lufttrycket ändras med höjden.' ,
      'Kunna förklara varför vatten kokar vid lägre temperatur på hög höjd.' ,
      'Kunna ge exempel på hydraulik i vardagen.' ,
    ],
    process: {
      title: 'Undersök tryck med en manometer',
      steps: [
        { label: '1. Fyll ett kärl med vatten', text: 'Använd en genomskinlig behållare så att djupet syns tydligt. Markera vattenytan och mät upp bestämda djup med linjal.' },
        { label: '2. Sänk ned mätdelen', text: 'Koppla en tryckmätare till en påse eller ett rör och sänk ned den till det första djupet. Se till att mätaren är i vågrätt läge.' },
        { label: '3. Läs av trycket', text: 'Läs av manometern när värdet är stabilt och skriv upp trycket tillsammans med djupet. Vänta några sekunder så att vattnet hinner trycka jämnt.' },
        { label: '4. Upprepa på flera djup', text: 'Mät på ett, två och tre meters djup om kärlet räcker, annars i decimetersteg. Fler mätpunkter gör sambandet tydligare.' },
        { label: '5. Rita ett diagram', text: 'Sätt djupet på den vågräta axeln och trycket på den lodräta. Punkterna bildar en rät linje, vilket visar att trycket ökar jämnt med djupet.' },
        { label: '6. Beräkna och jämför', text: 'Jämför med p = ρ · g · h. Varje decimeter vatten ger ungefär 1 kPa extra tryck, och en meter ungefär 10 kPa.' },
      ],
      note: 'Tryck mäts i pascal, där 1 Pa = 1 N/m². Normalt lufttryck vid havsytan är ungefär 101 kPa, vilket motsvarar vikten av en luftpelare ovanför varje kvadratmeter.',
    },
    model: {
      title: 'Modell: tryck i vätska och gas',
      formula: 'p = F / A      p = ρ · g · h',
      symbols: [
        { symbol: 'p', meaning: 'tryck, mätt i pascal (Pa)' },
        { symbol: 'F', meaning: 'kraft vinkelrätt mot ytan, mätt i newton (N)' },
        { symbol: 'A', meaning: 'area, mätt i kvadratmeter (m²)' },
        { symbol: 'h', meaning: 'djup under vätskeytan, mätt i meter (m)' },
      ],
      note: 'Samma kraft på mindre yta ger högre tryck. Det är principen bakom en vass kniv, en nål och en snösko som fördelar vikten över stor yta.',
    },
    misconceptions: [
      { myth: 'Trycket beror på hur mycket vatten som finns totalt.', correction: 'Trycket beror på djupet, inte på volymen. En smal och en bred behållare med samma vattendjup har samma tryck på botten.' },
      { myth: 'Lufttrycket är större på hög höjd.', correction: 'Lufttrycket minskar med höjden eftersom det finns mindre luft ovanför. Därför blir det svårare att andas på höga berg.' },
      { myth: 'Tryck och kraft är samma sak.', correction: 'Tryck är kraft per area. Samma kraft kan ge mycket olika tryck beroende på hur stor ytan är.' },
      { myth: 'Vatten trycker bara nedåt.', correction: 'Trycket verkar åt alla håll i vätskan. Därför kan en dykare känna tryck mot öronen även från sidan.' },
    ],

    pitfall: {
      myth: 'Att trycket i en vätska beror på hur mycket vätska som finns totalt och att lufttrycket ökar med höjden.' ,
      correction: 'Trycket beror på djupet och densiteten, inte på total volym. Lufttrycket minskar med höjden eftersom mindre luft finns ovanför.' ,
    },
    inquiry: 'Gör hål på olika höjd i en flaska och mät hur långt vattnet sprutar. Förklara resultatet med tryck och djup.' ,
    assessment: 'Du visar att du kan området när du kan förklara tryck i vätskor och gaser och ge exempel på teknisk användning.' ,
  },

  'Magnetism, kompasser och jordens fält': {
    figures: ['magnetfalt'],
    intro: [
      'Magneter har nordpol och sydpol, och lika poler stöter bort varandra medan olika poler dras samman. Magnetfältet kan visas med fältlinjer och påverkar vissa material, som järn, nickel och kobolt.' ,
      'I det här kapitlet lär du dig hur magneter och kompasser fungerar, hur jordens magnetfält uppstår och hur magnetism används i teknik.' ,
    ],
    parts: [
      {
        heading: 'Magnetfält och material',
        paragraphs: [
          'Ett magnetfält är det område där magnetiska krafter verkar. Fältlinjerna går från nordpol till sydpol utanför magneten. Ju tätare linjer, desto starkare fält. Fältet är starkast vid polerna och avtar med avståndet.' ,
          'Ferromagnetiska material som järn, nickel och kobolt dras till magneter och kan magnetiseras. Andra material, som koppar och plast, påverkas inte märkbart. Att sortera material med magnet är därför en enkel separationsmetod i återvinning.' ,
          'Material reagerar olika starkt på magnetfält, och det beror på hur atomernas egna små magnetfält kan ställa in sig. I järn, nickel och kobolt kan de riktas åt samma håll och förstärka varandra, vilket ger stark magnetisk dragning. I aluminium och koppar finns ingen sådan ordning, och materialet påverkas därför nästan inte alls. Uppvärmning kan störa ordningen, eftersom atomerna då rör sig mer och riktningen går förlorad ovanför en bestämd temperatur.',
        ],
      },
      {
        heading: 'Kompassen och jordens fält',
        paragraphs: [
          'Jordens magnetfält skapas av rörelser i den flytande yttre järnkärnan och liknar fältet från en stor stavmagnet. En kompassnål ställer sig längs fältlinjerna och pekar därför mot norr, vilket har gjort navigation möjlig i århundraden.' ,
          'Den magnetiska nordpolen sammanfaller inte exakt med den geografiska, och avvikelsen kallas missvisning. Fältet skyddar också mot laddade partiklar från solen och ger norrsken när partiklarna fångas in vid polerna.' ,
          'Kompassen har använts för navigering i hundratals år och bygger på att en lättrörlig nål ställer in sig längs jordens magnetfält. Eftersom fältet inte pekar exakt mot den geografiska nordpolen måste navigatören räkna med missvisningen, som varierar beroende på var på jorden man befinner sig. I Sverige är missvisningen några grader, medan den är betydligt större nära polerna. Moderna kompasser i telefoner använder i stället små sensorspolar tillsammans med satellitpositionering för att kompensera.',
        ],
      },
      {
        heading: 'Magnetism i tekniken',
        paragraphs: [
          'Magneter finns i högtalare, hårddiskar, elmotorer och generatorer. I en elmotor får magnetfält en spole att rotera, och i en generator omvandlas rörelse till elektrisk energi. Elektromagneter kan slås av och på och används i kranar och dörrlås.' ,
          'Magnetisk lagring och magnetiska sensorer används i mobiler och bilar. Även tåg kan lyftas med magnetiska krafter i magnetsvævetåg. Magnetism är därför ett område som binder ihop fysik med teknik och samhälle.' ,
          'Magnetism används i en mängd apparater, ofta utan att det syns. En elmotor låter ström i en spole skapa ett magnetfält som får rotorn att snurra, medan en högtalare använder en magnet och en spole för att sätta en membran i svängning. I en generator sker det omvända: rörelse skapar ström. Elektromagneter kan slås av och på och används därför i kranar som lyfter skrot, i tåg och i dörrlås.',
        ],
      },
    ],
    concepts: [
      { term: 'magnetfält', text: 'Området där magnetiska krafter verkar, starkast vid polerna.' },
      { term: 'ferromagnetisk', text: 'Ett material som järn, nickel eller kobolt som dras till magneter och kan magnetiseras.' },
      { term: 'kompass', text: 'Ett instrument med en magnetnål som ställer sig längs jordens magnetfält.' },
      { term: 'missvisning', text: 'Skillnaden mellan magnetisk nord och geografisk nord.' },
      { term: 'elektromagnet', text: 'En magnet som skapas av en strömförande spole och kan slås av och på.' },
    ],
    example: {
      title: 'Genomfört exempel: kartlägg ett magnetfält',
      steps: [
        { label: '1. Förbered', text: 'Lägg en stavmagnet under ett papper.' },
        { label: '2. Strö', text: 'Strö järnfilspån försiktigt över papperet.' },
        { label: '3. Observera', text: 'Spånen ordnar sig i linjer mellan polerna.' },
        { label: '4. Rita', text: 'Rita av mönstret och markera nord och syd.' },
        { label: '5. Slutsats', text: 'Fältlinjerna visar magnetfältets riktning och styrka.' },
      ],
    },
    connections: [
      'Magnetism knyter ihop el, rörelse och navigation och förklarar både motorer och norrsken.' ,
      'Kapitlet förbereder arbetet med elektromagnetism och induktion i åk 7–9.' ,
    ],
    summary: [
      'Magneter har två poler och ett magnetfält som är starkast vid polerna. Ferromagnetiska material påverkas starkt av magneter.' ,
      'Jordens magnetfält gör kompassen användbar och skyddar mot solpartiklar. Elektromagneter används i motorer, kranar och sensorer.' ,
    ],
    exam: [
      'Kunna förklara vad ett magnetfält är.' ,
      'Kunna ge exempel på ferromagnetiska material.' ,
      'Kunna förklara hur en kompass fungerar.' ,
      'Kunna förklara varför magnetisk nord inte är densamma som geografisk nord.' ,
      'Kunna ge tre tekniska användningar av magnetism.' ,
      'Kunna förklara vad norrsken beror på.' ,
    ],
    process: {
      title: 'Undersök ett magnetfält',
      steps: [
        { label: '1. Bestäm magnetens poler', text: 'Lägg en stavmagnet på bordet och hitta nord- och sydpolen. Polerna är där magneten drar starkast och de ligger alltid parvis.' },
        { label: '2. Strö ut järnfilspån', text: 'Lägg ett papper över magneten och strö försiktigt ut järnfilspån. Spånen ordnar sig i linjer som visar fältets riktning.' },
        { label: '3. Rita fältlinjerna', text: 'Rita av mönstret och sätt pilar som går från nordpol till sydpol utanför magneten. Tätheten mellan linjerna visar fältets styrka.' },
        { label: '4. Pröva med kompass', text: 'Lägg en kompass i olika lägen runt magneten. Nålen ställer in sig längs fältlinjen, och nordänden pekar mot magnetens sydpol.' },
        { label: '5. Jämför material', text: 'Pröva om gem av järn, aluminium och plast dras till magneten. Järn, nickel och kobolt är magnetiska, medan de flesta andra material inte är det.' },
        { label: '6. Koppla till jordens fält', text: 'Jämför magnetens fält med jordens magnetfält. Kompassnålen pekar mot norr eftersom den ställer in sig längs jordens fält, inte för att det finns en magnet i närheten.' },
      ],
      note: 'Ett magnetfält uppstår när laddningar rör sig, till exempel i en elektrisk ledning eller i jordens flytande järnkärna. Därför kan en strömförande ledning påverka en kompassnål.',
    },
    model: {
      title: 'Modell: magnetfältets egenskaper',
      formula: 'fältlinjer: nord → syd utanför magneten',
      symbols: [
        { symbol: 'nordpol', meaning: 'den pol som en kompassnål riktar sig mot när den pekar norrut' },
        { symbol: 'sydpol', meaning: 'den motsatta polen, där fältlinjerna går in i magneten' },
        { symbol: 'fältlinje', meaning: 'tänkt linje som visar magnetfältets riktning' },
        { symbol: 'ferromagnetisk', meaning: 'material som dras starkt till magneter, till exempel järn' },
      ],
      note: 'Lika poler stöter bort varandra och olika poler drar till varandra. En magnet som delas i två bitar får två nya poler, eftersom poler alltid finns parvis.',
    },
    misconceptions: [
      { myth: 'Magneter drar till alla metaller.', correction: 'Bara järn, nickel och kobolt dras starkt till magneter. Aluminium, koppar och guld är metaller men påverkas nästan inte alls.' },
      { myth: 'Jordens magnetiska nordpol ligger på samma plats som den geografiska.', correction: 'Den magnetiska polen ligger hundratals kilometer från den geografiska och flyttar sig långsamt. Därför behövs missvisning när man navigerar med kompass.' },
      { myth: 'En magnet tappar sin kraft om man tappar den.', correction: 'En hård stöt kan störa magnetiseringen i en permanentmagnet, men de flesta magneter klarar normal hantering utan att förlora märkbar styrka.' },
      { myth: 'Magnetfältet syns som linjer i luften.', correction: 'Fältlinjerna är en modell och syns inte. Det är bara med järnfilspån eller instrument som mönstret blir synligt.' },
    ],

    pitfall: {
      myth: 'Att magneter drar till sig alla metaller och att jordens magnetfält är oföränderligt.' ,
      correction: 'Bara vissa metaller, som järn och nickel, påverkas starkt. Jordens magnetfält varierar och har bytt riktning många gånger.' ,
    },
    inquiry: 'Kartlägg magnetfältet runt en stavmagnet med järnfilspån och testa vilka material som dras till magneten.' ,
    assessment: 'Du visar att du kan området när du kan förklara magnetfält, kompassens funktion och magnetisk teknik.' ,
  },

  'Vågor och signaler': {
    figures: ['vagor-signaler'],
    intro: [
      'Ljud, ljus och radiovågor är alla vågor, men av olika slag. En våg överför energi utan att materialet flyttar sig långa sträckor. Vågor beskrivs med frekvens, våglängd och amplitud.' ,
      'I det här kapitlet lär du dig skillnaden mellan mekaniska och elektromagnetiska vågor och hur signaler används för kommunikation.' ,
    ],
    parts: [
      {
        heading: 'Vågens egenskaper',
        paragraphs: [
          'Våglängd är avståndet mellan två likadana punkter i vågen, och frekvens är antalet svängningar per sekund. Våghastigheten är våglängd gånger frekvens. En lång våglängd med hög frekvens ger samma hastighet som en kort med låg, om mediet är detsamma.' ,
          'Amplituden anger hur stora svängningarna är och motsvarar energin i vågen. I ljud blir det styrka, i ljus blir det intensitet. En våg kan reflekteras, brytas, spridas och interferera med andra vågor, vilket ger många praktiska effekter.' ,
          'Alla vågor kan beskrivas med samma storheter: amplitud, våglängd, frekvens och hastighet. Amplituden anger hur stort utslaget är och därmed hur mycket energi vågen bär, medan frekvensen anger hur ofta svängningen upprepas. Våglängden blir kortare när frekvensen ökar om hastigheten är densamma, vilket förklarar varför höga toner har kortare våglängd än låga. Samma matematik beskriver ljud, ljus, radiovågor och vågor på vattnet.',
        ],
      },
      {
        heading: 'Mekaniska och elektromagnetiska vågor',
        paragraphs: [
          'Mekaniska vågor behöver ett medium, som ljud i luft eller vatten. Elektromagnetiska vågor behöver inget medium och kan färdas genom vakuum. Ljus, radiovågor, mikrovågor och röntgen är alla elektromagnetiska vågor med olika våglängd.' ,
          'Det elektromagnetiska spektret ordnas efter våglängd: radiovågor är långa, medan röntgen och gammastrålar är mycket korta. Ju kortare våglängd, desto högre energi. Därför kan röntgenstrålning skada vävnad medan radiovågor är ofarliga vid låg effekt.' ,
          'Skillnaden mellan vågtyperna ligger i om de behöver ett medium. Mekaniska vågor, som ljud och vågor på en fjäder, kräver partiklar som kan svänga och kan därför inte gå genom vakuum. Elektromagnetiska vågor består av svängande elektriska och magnetiska fält och klarar sig utan medium, vilket är skälet till att solljus kan nå jorden genom rymden. Båda typerna transporterar energi men inte materia.',
        ],
      },
      {
        heading: 'Signaler och kommunikation',
        paragraphs: [
          'Signaler kan överföras trådlöst med elektromagnetiska vågor eller i ledningar. Mobiltelefoner använder radiovågor, och fiberoptik använder ljus i glasfibrer. Informationen kodas genom att ändra vågens amplitud, frekvens eller fas.' ,
          'Eftersom vågor dämpas med avståndet behövs master, satelliter och förstärkare. Samtidigt kan signaler störas av hinder och av andra signaler. Att förstå vågor gör det möjligt att förklara både täckning och varför viss teknik fungerar bättre i vissa miljöer.' ,
          'En signal är en förändring som bär information, och den kan färdas som ljus i en fiberkabel, som radiovågor genom luften eller som elektrisk ström i en ledning. Digital information byggs av ettor och nollor, som representeras av till exempel hög och låg spänning eller ljust och mörkt. Ju högre frekvens en bärare har, desto mer information kan den föra vidare per sekund, vilket är skälet till att 5G-nät använder högre frekvenser än äldre mobilnät.',
        ],
      },
    ],
    concepts: [
      { term: 'våglängd', text: 'Avståndet mellan två likadana punkter i en våg, till exempel två toppar.' },
      { term: 'frekvens', text: 'Antalet svängningar per sekund, mätt i hertz.' },
      { term: 'amplitud', text: 'Hur stora svängningarna är, vilket motsvarar vågens energi.' },
      { term: 'elektromagnetisk våg', text: 'En våg av elektriska och magnetiska fält som kan färdas i vakuum.' },
      { term: 'signal', text: 'Information som överförs som en förändring i en våg eller i en elektrisk ström.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna våglängd',
      steps: [
        { label: '1. Utgå från ljud', text: 'Ljudhastigheten i luft är cirka 340 m/s.' },
        { label: '2. Välj frekvens', text: 'En ton på 170 Hz.' },
        { label: '3. Beräkna', text: 'Våglängd = hastighet / frekvens = 340 / 170 = 2 m.' },
        { label: '4. Jämför', text: 'En ton på 340 Hz ger våglängden 1 m.' },
        { label: '5. Slutsats', text: 'Högre frekvens ger kortare våglängd vid samma hastighet.' },
      ],
    },
    connections: [
      'Vågor knyter ihop ljud, ljus och kommunikation och förklarar varför olika teknik används för olika ändamål.' ,
      'Kapitlet förbereder arbetet med strålning och vågfysik i åk 7–9.' ,
    ],
    summary: [
      'Vågor beskrivs med våglängd, frekvens och amplitud, och våghastigheten är våglängd gånger frekvens. Mekaniska vågor behöver ett medium, elektromagnetiska gör det inte.' ,
      'Signaler överförs genom att ändra en våg och används i mobil, radio och fiberoptik. Kortare våglängd betyder högre energi.' ,
    ],
    exam: [
      'Kunna förklara våglängd, frekvens och amplitud.' ,
      'Kunna beräkna våglängd när hastighet och frekvens är kända.' ,
      'Kunna skilja på mekaniska och elektromagnetiska vågor.' ,
      'Kunna ordna några vågor i det elektromagnetiska spektret.' ,
      'Kunna förklara varför kortare våglängd ger högre energi.' ,
      'Kunna ge tre exempel på trådlös kommunikation.' ,
    ],
    process: {
      title: 'Mät en våg och räkna ut frekvensen',
      steps: [
        { label: '1. Skapa en våg', text: 'Använd en fjäder, ett rep eller en vågbassäng där en våg kan röra sig. En tydlig våg gör det lättare att mäta avstånd och tid.' },
        { label: '2. Mät våglängden', text: 'Mät avståndet mellan två på varandra följande vågtoppar med linjal. Våglängden betecknas λ och anges i meter.' },
        { label: '3. Mät periodtiden', text: 'Ta tid på hur lång tid det tar för en punkt att gå från vågtopp till nästa vågtopp. Den tiden är periodtiden T och mäts i sekunder.' },
        { label: '4. Beräkna frekvensen', text: 'Frekvensen är antalet svängningar per sekund, f = 1 / T. En periodtid på 0,25 sekunder ger frekvensen 4 Hz.' },
        { label: '5. Beräkna hastigheten', text: 'Multiplicera frekvens med våglängd, v = f · λ. 4 Hz med våglängden 0,5 meter ger utbredningshastigheten 2 m/s.' },
        { label: '6. Jämför med signaler', text: 'Jämför med en radiosignal, där frekvensen är miljoner gånger högre och våglängden därför mycket kortare. Sambandet v = f · λ gäller för alla vågor.' },
      ],
      note: 'Mekaniska vågor behöver ett medium, medan elektromagnetiska vågor kan färdas i vakuum. Ljus, radio och röntgen är elektromagnetiska vågor med olika våglängd.',
    },
    model: {
      title: 'Modell: vågens storheter',
      formula: 'v = f · λ      f = 1 / T',
      symbols: [
        { symbol: 'v', meaning: 'utbredningshastighet, mätt i meter per sekund (m/s)' },
        { symbol: 'f', meaning: 'frekvens, mätt i hertz (Hz)' },
        { symbol: 'λ', meaning: 'våglängd, mätt i meter (m)' },
        { symbol: 'T', meaning: 'periodtid, tiden för en hel svängning, mätt i sekunder (s)' },
      ],
      note: 'Amplituden anger vågens höjd och påverkar till exempel ljudstyrka och ljusstyrka, medan frekvensen avgör tonhöjd och färg. De två storheterna beskriver olika saker.',
    },
    misconceptions: [
      { myth: 'Hög frekvens betyder alltid hög hastighet.', correction: 'Hastigheten beror på mediet och är densamma för alla frekvenser av samma vågtyp i samma medium. Högre frekvens ger i stället kortare våglängd.' },
      { myth: 'Radiovågor och ljus är helt olika fenomen.', correction: 'Båda är elektromagnetiska vågor och skiljer sig bara i våglängd och frekvens. Radio, mikrovågor, ljus och röntgen bildar tillsammans ett spektrum.' },
      { myth: 'En våg flyttar materialet med sig.', correction: 'Vågen för vidare energi och rörelse, men partiklarna svänger kring sitt jämviktsläge. En våg på vattnet flyttar inte vattnet framåt i någon större utsträckning.' },
      { myth: 'Amplituden bestämmer vilken ton vi hör.', correction: 'Frekvensen bestämmer tonhöjden och amplituden bestämmer ljudstyrkan. En stark ton och en svag ton kan ha samma frekvens.' },
    ],

    pitfall: {
      myth: 'Att ljus och ljud är samma sorts våg och att alla vågor behöver luft för att färdas.' ,
      correction: 'Ljud är en mekanisk våg som behöver ett medium, medan ljus är elektromagnetisk och kan färdas i vakuum.' ,
    },
    inquiry: 'Mät våglängden för ljud med hjälp av resonans i ett rör och jämför med beräknat värde.' ,
    assessment: 'Du visar att du kan området när du kan beskriva vågegenskaper och förklara hur signaler överförs.' ,
  },

  'Rymden, stjärnor och universum': {
    figures: ['stjarnans-liv'],
    intro: [
      'Universum är oerhört stort. Vår sol är en av hundratals miljarder stjärnor i Vintergatan, och det finns miljarder galaxer. Avstånden mäts i ljusår, den sträcka ljuset färdas på ett år.' ,
      'I det här kapitlet lär du dig hur stjärnor bildas och utvecklas, vad en galax är och hur vi kan veta något om universums historia.' ,
    ],
    parts: [
      {
        heading: 'Stjärnors liv',
        paragraphs: [
          'En stjärna bildas ur ett moln av gas och stoft som dras samman av gravitationen. När temperaturen i mitten blir tillräckligt hög startar fusion, där väte bildar helium och energi frigörs. Då börjar stjärnan lysa och håller sig stabil så länge bränslet räcker.' ,
          'Vår sol är ungefär 4,6 miljarder år och har ungefär halva livet kvar. Tunga stjärnor brinner snabbare och slutar som supernovor och neutronstjärnor eller svarta hål. Lätta stjärnor blir röda jättar och sedan vita dvärgar.' ,
          'En stjärnas liv bestäms nästan helt av dess massa. Lätta stjärnor som solen brinner länge och stilla, medan tunga stjärnor förbrukar sitt bränsle snabbt och lever bara några miljoner år. När vätet i kärnan tar slut börjar stjärnan fusionera tyngre grundämnen och sväller till en röd jätte. Därefter kastar den av sig sina yttre lager och lämnar en vit dvärg, om massan är måttlig, eller exploderar som supernova om den är tillräckligt tung.',
        ],
      },
      {
        heading: 'Galaxer och avstånd',
        paragraphs: [
          'En galax är ett system av stjärnor, gas och stoft som hålls samman av gravitation. Vintergatan är en spiralgalax, och solen ligger ungefär 26 000 ljusår från centrum. Ett ljusår är cirka 9,5 biljoner kilometer, vilket visar hur enorma avstånden är.' ,
          'Närmaste stjärna efter solen ligger ungefär 4,2 ljusår bort. Ljuset vi ser från avlägsna galaxer lämnade dem för miljontals år sedan, så att titta ut i rymden är att titta bakåt i tiden.' ,
          'En galax är ett system av miljarder stjärnor som hålls samman av gravitationen, och Vintergatan är den galax solen tillhör. Avstånden mellan galaxerna är så stora att ljusår blir för litet som enhet, och därför används megaparsek. Ju längre bort en galax är, desto snabbare tycks den röra sig bort från oss, vilket upptäcktes genom att ljuset från avlägsna galaxer förskjuts mot rött. Den observationen är grunden för bilden av ett expanderande universum.',
        ],
      },
      {
        heading: 'Universums historia',
        paragraphs: [
          'Observationer visar att galaxerna rör sig bort från varandra, vilket tyder på att universum expanderar. Om vi tänker bakåt i tiden blir allt tätare och hetare, och för ungefär 13,8 miljarder år sedan började expansionen. Det kallas Big Bang.' ,
          'Big Bang var ingen explosion i tom rymd, utan en expansion av själva rummet. Kosmisk bakgrundsstrålning är ett slags eko från den tidiga, heta perioden och är ett av de starkaste stöden för modellen. Modellen utvecklas fortfarande när nya observationer görs.' ,
          'Universum antas ha börjat för ungefär 13,8 miljarder år sedan i ett tillstånd av mycket hög temperatur och densitet, och har sedan dess expanderat och svalnat. De lätta grundämnena bildades tidigt, medan tyngre grundämnen skapades senare i stjärnor och supernovor. Den kosmiska bakgrundsstrålningen är ett slags efterglöd från den tidiga expansionen och mäts fortfarande som en svag mikrovågsstrålning från alla håll på himlen. Observationerna stöder modellen men ger ännu inga svar på vad som fanns före expansionen.',
        ],
      },
    ],
    concepts: [
      { term: 'stjärna', text: 'Ett lysande himlakropp som bildas av gas och får energi genom fusion i sin kärna.' },
      { term: 'fusion', text: 'När lätta atomkärnor smälter samman och frigör energi, som i solens kärna.' },
      { term: 'galax', text: 'Ett stort system av stjärnor, gas och stoft som hålls samman av gravitation.' },
      { term: 'ljusår', text: 'Den sträcka ljuset färdas på ett år, cirka 9,5 biljoner kilometer.' },
      { term: 'Big Bang', text: 'Modellen att universum började expandera från ett mycket tätt och hett tillstånd.' },
    ],
    example: {
      title: 'Genomfört exempel: räkna med ljusår',
      steps: [
        { label: '1. Utgå från ljusets fart', text: 'Ljuset färdas cirka 300 000 km/s.' },
        { label: '2. Räkna per år', text: 'På ett år blir det cirka 9,5 biljoner km.' } ,
        { label: '3. Jämför', text: 'En stjärna 4,2 ljusår bort är 4,2 · 9,5 biljoner km bort.' } ,
        { label: '4. Tolka', text: 'Ljuset vi ser lämnade stjärnan för 4,2 år sedan.' } ,
        { label: '5. Slutsats', text: 'Ju längre bort, desto längre tillbaka i tiden ser vi.' },
      ],
    },
    connections: [
      'Rymden knyter ihop gravitation, energi och vågor med astronomi och ger perspektiv på jordens plats.' ,
      'Kapitlet förbereder arbetet med strålning och universums utveckling i högre årskurser.' ,
    ],
    summary: [
      'Stjärnor bildas ur gasmoln och får energi genom fusion. Deras livslängd beror på massan, och tunga stjärnor slutar som supernovor eller svarta hål.' ,
      'Galaxer hålls samman av gravitation, och avstånd mäts i ljusår. Universum expanderar enligt Big Bang-modellen.' ,
    ],
    exam: [
      'Kunna förklara hur en stjärna bildas och får energi.' ,
      'Kunna förklara vad som händer när en tung stjärna dör.' ,
      'Kunna förklara vad en galax är.' ,
      'Kunna förklara vad ett ljusår är.' ,
      'Kunna resonera om varför vi ser bakåt i tiden när vi tittar ut i rymden.' ,
      'Kunna beskriva vad Big Bang-modellen innebär.' ,
    ],
    process: {
      title: 'Mät avstånd i rymden med ljuset',
      steps: [
        { label: '1. Bestäm avståndet till solen', text: 'Ljuset från solen tar ungefär åtta minuter och tjugo sekunder till jorden. Avståndet är därför cirka 150 miljoner kilometer, vilket kallas en astronomisk enhet.' },
        { label: '2. Använd ljusår för stjärnor', text: 'Ett ljusår är den sträcka ljuset färdas på ett år, ungefär 9,5 biljoner kilometer. Avståndet till närmaste stjärna är drygt fyra ljusår.' },
        { label: '3. Mät parallax', text: 'När jorden rör sig runt solen förskjuts en nära stjärna mot bakgrunden. Ju större förskjutning, desto närmare stjärnan, och metoden fungerar för de närmaste stjärnorna.' },
        { label: '4. Läs av spektrum', text: 'Ljuset från en stjärna delas upp i ett spektrum med mörka linjer. Linjerna visar vilka grundämnen stjärnan innehåller och vilken temperatur ytan har.' },
        { label: '5. Bestäm storlek och ålder', text: 'Utifrån ljusstyrka, färg och spektrum går det att uppskatta stjärnans storlek och ålder. Blå stjärnor är varma och unga, röda är svalare.' },
        { label: '6. Sätt in i ett sammanhang', text: 'Jämför stjärnan med solen och placera den i stjärnornas livscykel. Då syns det att tunga stjärnor lever kortare och slutar som supernova.' },
      ],
      note: 'När vi tittar på en stjärna ser vi den som den var när ljuset lämnade den. Ju längre bort stjärnan är, desto längre tillbaka i tiden blickar vi, vilket gör astronomin till en form av tidsresa.',
    },
    model: {
      title: 'Modell: avstånd och ljusstyrka',
      formula: '1 ljusår ≈ 9,5 · 10¹² km      1 AU ≈ 150 miljoner km',
      symbols: [
        { symbol: 'ljusår', meaning: 'sträckan ljuset färdas på ett år' },
        { symbol: 'AU', meaning: 'astronomisk enhet, avståndet mellan jorden och solen' },
        { symbol: 'parallax', meaning: 'stjärnans skenbara förskjutning mot bakgrunden under ett år' },
        { symbol: 'spektrum', meaning: 'ljus uppdelat i våglängder med mörka absorptionslinjer' },
      ],
      note: 'Vår galax, Vintergatan, är ungefär 100 000 ljusår tvärs över. Universum är cirka 13,8 miljarder år gammalt, vilket bestämts bland annat genom att mäta den kosmiska bakgrundsstrålningen.',
    },
    misconceptions: [
      { myth: 'Ett ljusår är en tid.', correction: 'Ett ljusår är en sträcka, nämligen den ljuset färdas på ett år. Tiden mäts i år, sträckan i ljusår.' },
      { myth: 'Stjärnorna på himlen är på ungefär samma avstånd.', correction: 'Avstånden varierar från fyra ljusår till miljarder. Det är bara för att de syns på samma himlavalv som de verkar ligga på samma yta.' },
      { myth: 'Solen är en typisk liten stjärna som snart slocknar.', correction: 'Solen är en medelstor stjärna i mitten av sitt liv och har ungefär fem miljarder år kvar i huvudserien. Först därefter sväller den till en röd jätte.' },
      { myth: 'Stjärnor lyser för att de brinner som ett bål.', correction: 'Stjärnor lyser genom fusion, där vätekärnor smälter samman till helium i den heta kärnan. Det är en kärnprocess, inte en kemisk förbränning.' },
    ],

    pitfall: {
      myth: 'Att Big Bang var en explosion i ett tomt rum och att ljusår är en tid.' ,
      correction: 'Big Bang beskriver en expansion av rummet självt. Ljusår är ett avstånd, inte en tid.' ,
    },
    inquiry: 'Gör en skalenlig modell av solsystemet med en lampa och markera avstånden till närmaste stjärna. Diskutera varför en helt skalenlig modell är svår att bygga.' ,
    assessment: 'Du visar att du kan området när du kan beskriva stjärnors liv, galaxer och universums expansion.' ,
  },

  'Fysikens arbetssätt: mätningar och modeller': {
    figures: ['matning-osakerhet'],
    intro: [
      'Fysik bygger på observationer, mätningar och modeller. En modell är en förenkling av verkligheten som hjälper oss att förklara och förutsäga. Ingen modell är fullständig, men en bra modell beskriver det viktigaste för frågan.' ,
      'I det här kapitlet lär du dig planera en undersökning, mäta noggrant, hantera osäkerhet och värdera om en slutsats håller.' ,
    ],
    parts: [
      {
        heading: 'Från fråga till undersökning',
        paragraphs: [
          'En undersökning börjar med en fråga som går att besvara med mätningar. Sedan formuleras en hypotes, det vill säga en förklaring som kan testas. Variabler väljs ut, och bara en variabel ändras i taget om undersökningen ska visa orsak och verkan.' ,
          'En kontrollgrupp eller ett referensförsök gör resultatet jämförbart. Om du testar hur isolering påverkar avsvalning ska alla muggar vara lika från början utom just isoleringen. Annars blir slutsatsen osäker.' ,
          'En bra undersökning börjar med en fråga som går att besvara med mätningar och som är tillräckligt avgränsad för att rymmas inom den tid som finns. Frågan styr sedan valet av metod: ska något mätas direkt, jämföras i två grupper eller undersökas genom att variera en storhet i taget? Det är också viktigt att bestämma i förväg vad som ska räknas som ett stöd för hypotesen, så att resultatet inte anpassas i efterhand.',
        ],
      },
      {
        heading: 'Mätning och osäkerhet',
        paragraphs: [
          'Alla mätningar har en osäkerhet som beror på instrumentet och på den som mäter. Genom att upprepa mätningen och beräkna medelvärde minskar slumpens inverkan. Systematiska fel, som ett felkalibrerat instrument, påverkar alla mätningar åt samma håll.' ,
          'Enheter och noggrannhet ska redovisas, liksom antalet värden bakom ett medelvärde. Att avrunda för mycket kan ge ett intryck av större precision än vad som finns. God rapportering gör att andra kan upprepa försöket. Dokumentation med ord, bilder och tabeller gör det möjligt att gå tillbaka och kontrollera vad som faktiskt gjordes och mättes.',
          'Varje mätning har en osäkerhet som beror på instrumentets noggrannhet, avläsningen och förhållandena under mätningen. Osäkerheten anges ofta som ett intervall, till exempel 4,2 ± 0,1 cm, och intervallet ska spegla hur noggrant mätningen faktiskt gjordes. Digitala instrument kan visa många decimaler utan att för den skull vara mer exakta, eftersom felet kan ligga i sensorn. Att redovisa osäkerheten är en del av resultatet och inte ett tecken på slarv.',
        ],
      },
      {
        heading: 'Modeller och kritisk granskning',
        paragraphs: [
          'Modeller kan vara konkreta, som en vattenmodell av en krets, eller matematiska, som sambandet kraft = massa · acceleration. En modell kan göra en förutsägelse som sedan prövas mot mätningar. Stämmer inte förutsägelsen måste modellen ändras.' ,
          'Kritisk granskning innebär att ifrågasätta både metoden och slutsatsen: var mätningen noggrann, var urvalet representativt och kan andra förklaringar finnas? Att skilja på observation och tolkning är centralt, och det gäller både i skolan och i samhällsdebatten. Fysikens historia visar också hur upptäckter har förändrat människors livsvillkor: Newtons lagar gjorde det möjligt att förutsäga rörelser, upptäckten av elektromagnetism ledde till elnät och motorer, och förståelsen av atomen gav kärnkraft och medicinsk strålning.',
          'En modell är alltid en förenkling och kan därför aldrig ge en fullständig bild av verkligheten. Partikelmodellen förklarar tryck och temperatur men säger inget om atomernas inre struktur, medan en atommodell med skal förklarar bindningar men inte rörelsen hos elektronerna. Att granska en modell innebär att fråga vad den kan förklara, vad den inte kan förklara och vilka antaganden den bygger på. En modell som klarar ett test är användbar men inte bevisad för all framtid.',
        ],
      },
    ],
    concepts: [
      { term: 'hypotes', text: 'En testbar förklaring till en observation som kan prövas med mätningar.' },
      { term: 'variabel', text: 'En storhet som ändras eller hålls konstant i en undersökning.' },
      { term: 'mätosäkerhet', text: 'Den osäkerhet som finns i varje mätning på grund av instrument och metod.' },
      { term: 'systematiskt fel', text: 'Ett fel som påverkar alla mätningar åt samma håll, till exempel felkalibrering.' },
      { term: 'modell', text: 'En förenklad beskrivning av verkligheten som används för att förklara och förutsäga.' },
    ],
    example: {
      title: 'Genomfört exempel: planera en undersökning',
      steps: [
        { label: '1. Fråga', text: 'Hur påverkar underlaget hur långt en vagn rullar?' } ,
        { label: '2. Hypotes', text: 'Vagnen rullar längre på slät yta eftersom friktionen är lägre.' } ,
        { label: '3. Variabler', text: 'Samma vagn, samma höjd och samma start, men olika underlag.' } ,
        { label: '4. Mät', text: 'Mät sträckan tre gånger per underlag och beräkna medelvärde.' } ,
        { label: '5. Slutsats', text: 'Jämför medelvärdena och bedöm om hypotesen stöds.' },
      ],
    },
    connections: [
      'Arbetssättet gäller all fysik och återkommer i alla laborationer, från kraft till vågor.' ,
      'Kapitlet förbereder arbetet med vetenskapliga rapporter och källkritik i åk 7–9.' ,
    ],
    summary: [
      'En undersökning börjar med en testbar fråga och hypotes, och bara en variabel ändras i taget om orsak ska kunna visas. Upprepade mätningar minskar slumpens inverkan.' ,
      'Modeller förenklar verkligheten och prövas mot mätningar. Kritisk granskning av metod och slutsats är en del av det fysikaliska arbetssättet.' ,
    ],
    exam: [
      'Kunna formulera en testbar fråga och en hypotes.' ,
      'Kunna förklara varför bara en variabel ändras i taget.' ,
      'Kunna förklara vad en kontrollgrupp används till.' ,
      'Kunna skilja på systematiskt och slumpmässigt fel.' ,
      'Kunna förklara vad en modell är och vad den används till.' ,
      'Kunna granska en slutsats kritiskt utifrån metod och data.' ,
    ],
    process: {
      title: 'Från fråga till hållbar slutsats',
      steps: [
        { label: '1. Formulera en prövbar fråga', text: 'Frågan ska gå att undersöka med mätningar, till exempel hur en pendels period beror på dess längd. Frågor om tycke och smak hör inte hit.' },
        { label: '2. Gör en hypotes', text: 'Skriv en förutsägelse som bygger på en modell eller tidigare erfarenhet. Hypotesen ska kunna visas fel, annars går den inte att pröva.' },
        { label: '3. Variera en sak i taget', text: 'Ändra bara den variabel du undersöker och håll övriga konstanta. Annars går det inte att veta vad som orsakade förändringen.' },
        { label: '4. Mät och upprepa', text: 'Gör flera mätningar på varje nivå och notera alla värden, även de som avviker. Upprepningarna visar om resultatet är stabilt.' },
        { label: '5. Bearbeta resultaten', text: 'Beräkna medelvärde och rita ett diagram med storheterna på rätt axlar. Dra en slutsats om sambandet och ange osäkerheten i mätningen.' },
        { label: '6. Granska kritiskt', text: 'Fråga dig om metoden mäter det den ska, om något annat kan ha påverkat resultatet och om slutsatsen gäller utanför försöket. Först då blir slutsatsen hållbar.' },
      ],
      note: 'En modell är en förenkling som förklarar det viktigaste i ett fenomen. Modellen kan aldrig vara exakt lika verkligheten, men den ska kunna förutsäga något som går att kontrollera.',
    },
    model: {
      title: 'Modell: undersökningens delar',
      formula: 'fråga → hypotes → metod → mätdata → slutsats',
      symbols: [
        { symbol: 'variabel', meaning: 'storhet som ändras eller hålls konstant i ett försök' },
        { symbol: 'kontrollvariabel', meaning: 'storhet som hålls oförändrad för att jämförelsen ska bli rättvis' },
        { symbol: 'medelvärde', meaning: 'summan av mätvärdena delad med antalet mätningar' },
        { symbol: 'modell', meaning: 'förenklad beskrivning som förklarar och förutsäger ett fenomen' },
      ],
      note: 'Ett diagram ska ha storheternas namn och enheter på axlarna. Lutningen på en rät linje kan ofta kopplas till en fysikalisk storhet, som hastighet eller densitet.',
    },
    misconceptions: [
      { myth: 'Ett försök som ger det förväntade resultatet bevisar hypotesen.', correction: 'Resultatet stöder hypotesen men bevisar den inte. Nya mätningar med bättre metoder kan ge ett annat svar.' },
      { myth: 'Man kan ändra flera variabler samtidigt för att spara tid.', correction: 'Då går det inte att avgöra vilken variabel som orsakade effekten. Bara en variabel ska ändras åt gången.' },
      { myth: 'Ett avvikande mätvärde ska alltid tas bort.', correction: 'Avvikelser kan vara viktiga och ska undersökas, inte tystas. Bara om det finns ett känt fel får värdet uteslutas, och då ska det redovisas.' },
      { myth: 'En modell är sann om den är ritad snyggt.', correction: 'En modell bedöms efter hur väl den förklarar och förutsäger verkligheten, inte efter utseendet. Flera modeller kan beskriva samma fenomen på olika nivå.' },
    ],

    pitfall: {
      myth: 'Att en mätning ger det exakta sanna värdet och att en modell är sann om den stämmer en gång.' ,
      correction: 'Alla mätningar har osäkerhet, och modeller är förenklingar som prövas mot många mätningar innan de accepteras.' ,
    },
    inquiry: 'Planera och genomför en undersökning av friktion på tre underlag med tre upprepningar per underlag. Redovisa medelvärde, spridning och en slutsats.' ,
    assessment: 'Du visar att du kan området när du kan planera en undersökning, hantera osäkerhet och granska en slutsats kritiskt.' ,
  },
};
