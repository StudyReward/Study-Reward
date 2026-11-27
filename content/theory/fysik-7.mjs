// Teorikapitel för fysik i årskurs 7.

export const fysik7 = {
  'Krafter och Newtons lagar': {
    figures: ['kraftdiagram'],
    intro: [
      'Newtons tre lagar beskriver hur krafter påverkar rörelse. Första lagen säger att ett föremål behåller sin rörelse om krafterna är i balans, andra lagen ger sambandet kraft = massa · acceleration och tredje lagen säger att krafter alltid uppträder i par.',
      'I det här kapitlet lär du dig tillämpa lagarna på vardagliga situationer och rita kraftdiagram.',
    ],
    parts: [
      {
        heading: 'Första lagen: tröghet',
        paragraphs: [
          'Ett föremål i vila stannar i vila och ett föremål i rörelse fortsätter med konstant hastighet om summan av krafterna är noll. Det kallas tröghet och förklarar varför säkerhetsbälte behövs och varför en puck glider långt på is.',
          'I vardagen bromsar friktion och luftmotstånd, så rörelsen avtar utan drivkraft. Newtons första lag gäller när dessa krafter är små eller balanserade, vilket är lättare att se i rymden eller på en luftkudde.',
          'Newtons första lag säger att ett föremål fortsätter i vila eller i rätlinjig rörelse med konstant fart om summan av krafterna är noll. Egenskapen att motstå förändring kallas tröghet.',
          'Trögheten beror på massan: en tyngre kropp kräver större kraft för att ändra sin rörelse. Därför är en lastbil svårare att få stopp på än en cykel.',
          'I vardagen döljs lagen ofta av friktion och luftmotstånd, som hela tiden bromsar. Därför behöver en bil motor kraft för att hålla jämn fart.',
          'Säkerhetsbälten utnyttjar trögheten: vid en kollision fortsätter kroppen framåt medan bilen stannar. Bältet ger då en kraft som bromsar kroppen kontrollerat.',
        ],
      },
      {
        heading: 'Andra lagen: kraft och acceleration',
        paragraphs: [
          'Kraft = massa · acceleration innebär att accelerationen är proportionell mot resultanten och omvänt proportionell mot massan. En dubbelt så stor kraft ger dubbelt så stor acceleration, medan dubbelt så stor massa ger halva accelerationen.',
          'Resultanten är summan av alla krafter. Om två krafter verkar åt olika håll subtraheras de. Därför måste man rita kraftdiagram för att veta vilken kraft som faktiskt driver rörelsen.',
          'Newtons andra lag säger att accelerationen är proportionell mot den resulterande kraften och omvänt proportionell mot massan. Sambandet skrivs F = m · a.',
          'Samma kraft ger olika acceleration beroende på massan: en kundvagn accelererar snabbare än en fullastad vagn med samma knuff. Det är massan som avgör trögheten.',
          'Accelerationen har samma riktning som den resulterande kraften. Bromsar en bil verkar kraften bakåt och accelerationen blir negativ, vilket kallas retardation.',
          'Enheten för kraft är newton, som är lika med ett kilogrammeter per sekund i kvadrat. Kraften ett newton ger alltså massan ett kilogram accelerationen en meter per sekund i kvadrat.',
        ],
      },
      {
        heading: 'Tredje lagen: verkan och motverkan',
        paragraphs: [
          'När du trycker på ett bord trycker bordet tillbaka med lika stor kraft. Vid en raket stöter gasen bakåt och raketen framåt. Krafterna är lika stora men verkar på olika föremål, vilket är avgörande för att förstå lagen.',
          'Tredje lagen förklarar gång, simning och segling. Att simma framåt kräver att man trycker vatten bakåt, och att gå kräver friktion mot marken. Utan motkraft skulle ingen rörelse kunna startas.',
          'Newtons tredje lag säger att varje kraft har en lika stor motkraft i motsatt riktning. Krafterna verkar alltid på två olika föremål.',
          'När du trycker på ett bord påverkar bordet dig med lika stor kraft tillbaka. Därför känns det som om bordet trycker mot handen.',
          'En raket drivs framåt genom att gaser skjuts bakåt. Gaserna påverkar raketen med en lika stor kraft framåt, vilket ger acceleration.',
          'Att motkrafterna inte tar ut varandra beror på att de verkar på olika föremål. I ett kraftdiagram för ett föremål tas bara krafterna på just det föremålet med.',
        ],
      },
    ],
    concepts: [
      { term: 'tröghet', text: 'En egenskap som gör att föremål behåller sin rörelse om krafterna är i balans.' },
      { term: 'resultant', text: 'Summan av alla krafter som verkar på ett föremål.' },
      { term: 'newtons andra lag', text: 'Sambandet kraft = massa · acceleration.' },
      { term: 'motkraft', text: 'Den kraft som ett föremål påverkar tillbaka med enligt tredje lagen.' },
      { term: 'kraftdiagram', text: 'En ritning som visar alla krafter som verkar på ett föremål.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna acceleration',
      steps: [
        { label: '1. Bestäm krafterna', text: 'En vagn dras med 6 N och friktionen är 2 N.' },
        { label: '2. Beräkna resultant', text: 'Resultanten blir 6 − 2 = 4 N.' },
        { label: '3. Läs massan', text: 'Vagnen väger 2 kg.' },
        { label: '4. Beräkna', text: 'a = F / m = 4 / 2 = 2 m/s².' },
        { label: '5. Slutsats', text: 'Nettoresultanten, inte den dragande kraften ensam, styr accelerationen.' },
      ],
    },
    connections: [
      'Lagarna är grunden för all mekanik och återkommer i kapitlen om rörelse, energi och gravitation.',
      'Kraftdiagram är ett verktyg som används i hela fysiken.',
    ],
    summary: [
      'Första lagen: krafter i balans ger oförändrad rörelse. Andra lagen: kraft = massa · acceleration. Tredje lagen: krafter uppträder i par.',
      'Resultanten avgör accelerationen, och motkrafter förklarar hur rörelse kan startas.',
    ],
    exam: [
      'Kunna formulera Newtons tre lagar.',
      'Kunna beräkna resultanten av två krafter.',
      'Kunna beräkna acceleration med kraft och massa.',
      'Kunna förklara varför säkerhetsbälte behövs med första lagen.',
      'Kunna ge exempel på verkan och motverkan.',
      'Kunna rita ett enkelt kraftdiagram.',
    ],
    process: {
      title: 'Analysera en situation med Newtons lagar',
      steps: [
        { label: '1. Rita ett kraftdiagram', text: 'Rita föremålet som en punkt och sätt ut alla krafter som verkar på det. Krafter som föremålet självt utövar ska inte vara med.' },
        { label: '2. Bestäm rörelsetillståndet', text: 'Avgör om föremålet står stilla eller rör sig med konstant fart. Vid konstant rörelse är summan av krafterna noll.' },
        { label: '3. Summera krafterna', text: 'Lägg ihop krafter som pekar åt samma håll och dra av dem som pekar åt motsatt håll. Summan kallas resultant.' },
        { label: '4. Beräkna accelerationen', text: 'Använd F = m · a och lös ut accelerationen. Resultatet anger hur snabbt hastigheten ändras, inte hur snabbt föremålet rör sig.' },
        { label: '5. Kontrollera motverkan', text: 'Identifiera vilket föremål som påverkas av motkraften. Varje kraft har en motkraft på ett annat föremål, aldrig på samma.' },
        { label: '6. Bedöm rimligheten', text: 'Jämför accelerationen med vardagliga erfarenheter. En bil som accelererar till tio meter per sekund på en sekund är orimligt snabb.' },
      ],
      note: 'Newtons andra lag gäller summan av alla krafter, inte en enskild kraft. Därför måste kraftdiagrammet vara komplett innan beräkningen börjar.',
    },
    model: {
      title: 'Modell: Newtons lagar',
      formula: 'ΣF = m · a        F = m · g        g ≈ 9,8 N/kg',
      symbols: [
        { symbol: 'ΣF', meaning: 'summan av alla krafter som verkar på föremålet, i newton' },
        { symbol: 'm', meaning: 'massa i kilogram' },
        { symbol: 'a', meaning: 'acceleration i meter per sekund i kvadrat' },
        { symbol: 'g', meaning: 'tyngdaccelerationen, ungefär 9,8 newton per kilogram nära jordytan' },
      ],
      note: 'Massa anges i kilogram och tyngd i newton. En person med massan 60 kilogram har tyngden ungefär 590 newton, men massan ändras inte om personen åker till månen.',
    },
    misconceptions: [
      { myth: 'En kraft behövs för att hålla ett föremål i rörelse.', correction: 'Vid konstant hastighet är summan av krafterna noll. Kraften behövs bara för att övervinna friktion och luftmotstånd, inte för rörelsen i sig.' },
      { myth: 'Verkan och motverkan tar ut varandra.', correction: 'Krafterna verkar på olika föremål och kan därför inte summeras i samma kraftdiagram. Det är därför en häst kan dra en vagn framåt.' },
      { myth: 'Tyngd och massa är samma sak.', correction: 'Massan är en egenskap hos föremålet och mäts i kilogram, medan tyngden är en kraft som beror på gravitationen och mäts i newton.' },
      { myth: 'Tunga föremål faller snabbare än lätta.', correction: 'Utan luftmotstånd faller alla föremål med samma acceleration. Att en fjäder faller långsammare beror på luftmotståndet, inte på massan.' },
    ],

    pitfall: {
      myth: 'Att en konstant kraft ger konstant hastighet och att verkan och motverkan tar ut varandra.',
      correction: 'En konstant resultant ger konstant acceleration, alltså ökande hastighet. Verkan och motverkan verkar på olika föremål och tar inte ut varandra.',
    },
    inquiry: 'Dra en vagn med olika vikter och mät accelerationen. Rita graf och jämför med kraft = massa · acceleration.',
    assessment: 'Du visar att du kan området när du kan tillämpa Newtons lagar och beräkna acceleration.',
  },

  'Rörelse och acceleration': {
    figures: ['rorelse-diagram'],
    intro: [
      'Rörelse beskrivs med sträcka, hastighet och acceleration. Vid jämnt accelererad rörelse ändras hastigheten lika mycket varje sekund, vilket gör det möjligt att beräkna sträcka och sluthastighet.',
      'I det här kapitlet lär du dig använda rörelseformler och tolka hastighet-tid-diagram.',
    ],
    parts: [
      {
        heading: 'Hastighet och acceleration',
        paragraphs: [
          'Acceleration är hastighetsändring per tid: a = Δv / Δt. Ökar hastigheten från 0 till 20 m/s på 5 s är accelerationen 4 m/s². Vid inbromsning blir accelerationen negativ.',
          'Vid jämnt accelererad rörelse gäller v = v₀ + a · t. Sträckan kan beräknas med s = v₀t + at²/2, eller som arean under hastighet-tid-grafen, vilket ofta är enklare.',
          'Hastighet är sträcka per tid och mäts i meter per sekund. Medelhastigheten beräknas över en sträcka, medan momentanhastigheten gäller ett ögonblick.',
          'Acceleration är ändring av hastighet per tid. Den kan vara positiv när farten ökar och negativ när farten minskar, men också uppstå när riktningen ändras.',
          'Vid jämn acceleration ökar hastigheten lika mycket varje sekund. Då kan sträckan beräknas ur medelhastigheten under tiden.',
          'Vardagliga fordons acceleration anges ofta som tid från noll till hundra kilometer i timmen. Värdet beskriver hur snabbt hastigheten kan ändras, inte toppfarten.',
        ],
      },
      {
        heading: 'Grafer och tolkning',
        paragraphs: [
          'I ett hastighet-tid-diagram är lutningen accelerationen och arean under kurvan sträckan. En horisontell linje betyder konstant hastighet, alltså noll acceleration. En brant linje betyder stor acceleration.',
          'I ett sträcka-tid-diagram är lutningen hastigheten. En kurva som blir brantare visar acceleration. Att kunna växla mellan grafer och beskrivningar är centralt för att förstå rörelse.',
          'I ett sträcka-tid-diagram visar lutningen hastigheten. En rät linje betyder konstant hastighet, medan en krökt kurva betyder att hastigheten ändras.',
          'I ett hastighet-tid-diagram visar lutningen accelerationen och arean under kurvan den tillryggalagda sträckan. Grafen ger alltså två upplysningar samtidigt.',
          'En horisontell linje i ett hastighet-tid-diagram betyder konstant hastighet och därmed noll acceleration. En fallande linje betyder inbromsning.',
          'Grafer ska alltid ha beteckningar och enheter på axlarna. Utan dem går det inte att avgöra vad lutningen och arean representerar.',
          'En graf med tid på den vågräta axeln och hastighet på den lodräta visar accelerationen som grafens lutning. Ju brantare linje, desto snabbare förändras hastigheten.',
          'Arean under en hastighetsgraf motsvarar den sträcka som tillryggalagts. Vid konstant hastighet blir arean en rektangel, vid jämn acceleration en triangel.',
        ],
      },
      {
        heading: 'Fritt fall',
        paragraphs: [
          'Nära jordens yta faller föremål med accelerationen cirka 9,8 m/s² om luftmotståndet försummas. Det innebär att hastigheten ökar med ungefär 10 m/s varje sekund. Efter 3 s är hastigheten cirka 30 m/s.',
          'I verkligheten bromsar luftmotståndet, och föremål når en terminalhastighet. För tunga, kompakta föremål är avvikelsen liten under korta fall, medan lätta föremål som fjädrar påverkas starkt.',
          'Nära jordytan faller föremål med accelerationen ungefär 9,8 meter per sekund i kvadrat om luftmotståndet försummas. Accelerationen kallas tyngdaccelerationen.',
          'Ett föremål som faller fritt i två sekunder når hastigheten omkring 20 meter per sekund. Hastigheten ökar alltså med ungefär tio meter per sekund varje sekund.',
          'Luftmotståndet ökar med hastigheten och gör att föremål till slut når en jämn fallhastighet. Därför faller en fjäder långsamt medan en sten faller snabbt.',
          'På månen är tyngdaccelerationen ungefär en sjättedel av jordens, vilket förklarar varför astronauter kan hoppa högre där.',
        ],
      },
    ],
    concepts: [
      { term: 'acceleration', text: 'Hastighetsändring per tidsenhet, mätt i m/s².' },
      { term: 'jämnt accelererad rörelse', text: 'Rörelse där hastigheten ändras lika mycket varje sekund.' },
      { term: 'hastighet-tid-diagram', text: 'En graf där lutningen visar acceleration och arean visar sträcka.' },
      { term: 'fritt fall', text: 'Fall där bara tyngdkraften verkar, med accelerationen cirka 9,8 m/s².' },
      { term: 'terminalhastighet', text: 'Den högsta hastighet ett fallande föremål når när luftmotståndet balanserar tyngdkraften.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna fallsträcka',
      steps: [
        { label: '1. Utgå från vila', text: 'v₀ = 0 och a = 9,8 m/s².' },
        { label: '2. Välj tid', text: 'Föremålet faller i 2 s.' },
        { label: '3. Beräkna sträcka', text: 's = at²/2 = 9,8 · 4 / 2 = 19,6 m.' },
        { label: '4. Beräkna hastighet', text: 'v = a · t = 19,6 m/s.' },
        { label: '5. Slutsats', text: 'Både sträcka och hastighet ökar snabbt med tiden.' },
      ],
    },
    connections: [
      'Rörelseformler används i mekanik, trafiksäkerhet och idrott och bygger vidare på kraftbegreppet.',
      'Kapitlet förbereder arbetet med energi och arbete.',
    ],
    summary: [
      'Acceleration är hastighetsändring per tid, och vid jämnt accelererad rörelse gäller v = v₀ + at och s = v₀t + at²/2.',
      'I hastighet-tid-diagram är lutningen acceleration och arean sträcka. Fritt fall har accelerationen cirka 9,8 m/s².',
    ],
    exam: [
      'Kunna beräkna acceleration från hastighetsändring.',
      'Kunna beräkna sluthastighet vid jämn acceleration.',
      'Kunna beräkna sträcka vid acceleration från vila.',
      'Kunna tolka lutning och area i ett hastighet-tid-diagram.',
      'Kunna förklara fritt fall och luftmotståndets roll.',
      'Kunna lösa en uppgift om bromssträcka.',
    ],
    process: {
      title: 'Beräkna rörelse ur mätdata',
      steps: [
        { label: '1. Mät sträckan', text: 'Mät hur långt föremålet rört sig med måttband eller genom att läsa av en graf. Sträckan anges i meter.' },
        { label: '2. Mät tiden', text: 'Använd tidtagarur och mät under en tillräckligt lång sträcka för att felet ska bli litet. Tiden anges i sekunder.' },
        { label: '3. Beräkna medelhastigheten', text: 'Dela sträckan med tiden: v = s / t. Svaret anger hur snabbt föremålet i genomsnitt rört sig.' },
        { label: '4. Mät hastighetsändringen', text: 'Läs av hastigheten vid två tillfällen och subtrahera startvärdet. Ändringen kan vara positiv eller negativ.' },
        { label: '5. Beräkna accelerationen', text: 'Dela hastighetsändringen med tiden: a = Δv / Δt. Enheten blir meter per sekund i kvadrat.' },
        { label: '6. Tolka grafen', text: 'Jämför lutningen i ett sträcka-tid-diagram med den beräknade hastigheten. Lutningen motsvarar hastigheten i varje punkt.' },
      ],
      note: 'Medelhastighet och momentanhastighet är olika begrepp. Medelhastigheten gäller hela sträckan, medan momentanhastigheten gäller ett ögonblick, som bilens hastighetsmätare visar.',
    },
    model: {
      title: 'Modell: hastighet och acceleration',
      formula: 'v = s / t        a = Δv / Δt        s = v · t',
      symbols: [
        { symbol: 's', meaning: 'sträcka i meter' },
        { symbol: 't', meaning: 'tid i sekunder' },
        { symbol: 'v', meaning: 'hastighet i meter per sekund' },
        { symbol: 'a', meaning: 'acceleration i meter per sekund i kvadrat' },
      ],
      note: 'För att räkna om meter per sekund till kilometer per timme multipliceras med 3,6. Tio meter per sekund motsvarar alltså trettiosex kilometer i timmen.',
    },
    misconceptions: [
      { myth: 'Acceleration betyder att farten ökar.', correction: 'Acceleration är varje ändring av hastigheten, även när farten minskar eller riktningen ändras. Inbromsning är därför också acceleration.' },
      { myth: 'Hög hastighet betyder hög acceleration.', correction: 'Ett flygplan kan flyga mycket snabbt med nästan ingen acceleration. Acceleration handlar om hur snabbt hastigheten ändras, inte hur stor den är.' },
      { myth: 'En brant graf betyder att föremålet är långt borta.', correction: 'I ett sträcka-tid-diagram visar lutningen hastigheten. En brant linje betyder hög hastighet, inte lång sträcka.' },
      { myth: 'Fritt fall innebär att luftmotståndet är noll i alla sammanhang.', correction: 'Fritt fall är en modell där luftmotståndet försummas. I verkligheten påverkas fallande föremål av luftmotstånd, särskilt vid hög fart.' },
    ],

    pitfall: {
      myth: 'Att sträckan är hastighet gånger tid även när hastigheten ändras.',
      correction: 'Vid acceleration måste medelhastigheten användas, eller arean under grafen beräknas.',
    },
    inquiry: 'Mät tid och sträcka för en vagn som rullar nedför en ramp och beräkna accelerationen. Jämför med teorin.',
    assessment: 'Du visar att du kan området när du kan beräkna rörelse och tolka rörelsegrafer.',
  },

  'Arbete, energi och effekt – beräkningar': {
    figures: ['arbete-effekt'],
    intro: [
      'Arbete utförs när en kraft flyttar ett föremål, och energi är förmågan att utföra arbete. Effekt anger hur snabbt arbetet sker. Dessa begrepp binder ihop mekanik med energi.' ,
      'I det här kapitlet lär du dig beräkna arbete, rörelseenergi, lägesenergi och effekt i praktiska situationer.' ,
    ],
    parts: [
      {
        heading: 'Arbete och energi',
        paragraphs: [
          'Arbete beräknas som W = F · s, där kraften verkar i rörelsens riktning. Lyfts en väska på 100 N en meter utförs 100 J arbete. Bärs den horisontellt utförs inget arbete mot tyngdkraften.' ,
          'Rörelseenergi beräknas som E = mv²/2 och lägesenergi som E = mgh. När ett föremål faller omvandlas lägesenergi till rörelseenergi, och summan är konstant om friktion försummas.' ,
          'Arbete utförs när en kraft flyttar ett föremål i kraftens riktning, och beräknas som W = F · s. Enheten joule är densamma som newtonmeter.',
          'När arbete utförs överförs energi från en form till en annan. Att lyfta en väska ökar dess lägesenergi, medan att bromsa en cykel omvandlar rörelseenergi till värme.',
          'Lägesenergin beror på massan, tyngdaccelerationen och höjden. Rörelseenergin beror på massan och hastigheten i kvadrat, vilket gör att dubbel hastighet ger fyra gånger så mycket energi.',
          'Energi mäts i joule, men i vardagen används ofta kilowattimmar för el. En kilowattimme motsvarar 3,6 miljoner joule.',
        ],
      },
      {
        heading: 'Effekt och verkningsgrad',
        paragraphs: [
          'Effekt är P = W / t och mäts i watt. En motor som utför 6000 J på 20 s har effekten 300 W. Elektrisk effekt beräknas som P = U · I, vilket kopplar mekanik till el.' ,
          'Verkningsgraden är nyttig energi delat med tillförd energi. Resten blir värme. En hiss kan ha hög verkningsgrad, medan en glödlampa har låg. Att minska förlusterna är centralt i teknik.' ,
          'Effekt är energi per tid och mäts i watt. En apparat på 1000 watt använder en kilowattimme på en timme.',
          'Verkningsgrad anger hur stor del av den tillförda energin som blir nyttig. Resten försvinner oftast som värme på grund av friktion eller förluster i elektroniken.',
          'En glödlampa har låg verkningsgrad eftersom större delen av energin blir värme, medan en lysdiod ger mer ljus per watt. Därför har belysningstekniken förändrats.',
          'I en bil blir bara en del av bränslets energi rörelseenergi. Resten lämnar motorn som värme genom kylare och avgasystem.',
        ],
      },
      {
        heading: 'Energiprincipen i system',
        paragraphs: [
          'Energi bevaras i slutna system. I praktiken är system sällan slutna, och förluster sker som värme till omgivningen. Energibudgetar visar var energin tar vägen och hjälper till att identifiera förbättringar.' ,
          'I en berg-och-dalbana omvandlas lägesenergi till rörelseenergi och tillbaka, medan friktion successivt minskar den totala mekaniska energin. Därför måste tåget tillföras energi för nästa varv.' ,
          'Energiprincipen säger att energi inte kan skapas eller förstöras, bara omvandlas. I ett slutet system är den totala energin därför konstant.',
          'I ett system med friktion minskar den mekaniska energin, men den finns kvar som värme. Summan av alla energiformer är alltså oförändrad.',
          'Energikedjor visar hur energi omvandlas steg för steg, till exempel från solens strålning till rörelseenergi i en cyklist. Varje steg innebär förluster.',
          'Energiprincipen används för att kontrollera beräkningar. Om summan inte stämmer har någon energiform glömts bort i modellen.',
        ],
      },
    ],
    concepts: [
      { term: 'arbete', text: 'Kraft gånger sträcka i kraftens riktning, mätt i joule.' },
      { term: 'rörelseenergi', text: 'Energin hos ett föremål i rörelse, mv²/2.' },
      { term: 'lägesenergi', text: 'Energi på grund av höjd, mgh.' },
      { term: 'effekt', text: 'Arbete per tid, mätt i watt.' },
      { term: 'verkningsgrad', text: 'Nyttig energi delat med tillförd energi.' },
    ],
    example: {
      title: 'Genomfört exempel: energi i en backe',
      steps: [
        { label: '1. Bestäm höjd', text: 'En cyklist på 70 kg kör upp 10 m.' },
        { label: '2. Beräkna lägesenergi', text: 'E = mgh = 70 · 9,8 · 10 ≈ 6 900 J.' },
        { label: '3. Beräkna effekt', text: 'Om det tar 30 s blir P = 6900 / 30 = 230 W.' },
        { label: '4. Jämför', text: 'Snabbbare uppfart kräver högre effekt men samma energi.' },
        { label: '5. Slutsats', text: 'Energi och effekt är olika storheter som ofta förväxlas.' },
      ],
    },
    connections: [
      'Arbete och energi knyter ihop mekanik med el och värme och förbereder energiberäkningar i åk 9.' ,
      'Kapitlet används i trafiksäkerhet, idrott och teknik.' ,
    ],
    summary: [
      'Arbete = kraft · sträcka, rörelseenergi = mv²/2 och lägesenergi = mgh. Energin omvandlas men bevaras i slutna system.' ,
      'Effekt = arbete / tid, och verkningsgrad anger hur stor del som blir nyttig energi.' ,
    ],
    exam: [
      'Kunna beräkna arbete med kraft och sträcka.' ,
      'Kunna beräkna rörelseenergi och lägesenergi.' ,
      'Kunna förklara energiomvandling i en backe.' ,
      'Kunna beräkna effekt.' ,
      'Kunna beräkna verkningsgrad.' ,
      'Kunna skilja på energi och effekt i en uppgift.' ,
    ],
    process: {
      title: 'Beräkna arbete, effekt och verkningsgrad',
      steps: [
        { label: '1. Bestäm kraften', text: 'Ta reda på hur stor kraft som verkar i rörelsens riktning. Krafter vinkelrätt mot rörelsen utför inget arbete.' },
        { label: '2. Mät sträckan', text: 'Mät hur långt föremålet förflyttas i kraftens riktning. Sträckan anges i meter.' },
        { label: '3. Beräkna arbetet', text: 'Multiplicera kraften med sträckan: W = F · s. Arbetet anges i joule eller newtonmeter.' },
        { label: '4. Mät tiden', text: 'Ta tid på hur lång tid arbetet utförs. Tiden behövs för att beräkna effekten.' },
        { label: '5. Beräkna effekten', text: 'Dela arbetet med tiden: P = W / t. Effekten anges i watt, där en watt är en joule per sekund.' },
        { label: '6. Beräkna verkningsgraden', text: 'Dela den nyttiga energin med den tillförda och multiplicera med hundra. Resultatet visar hur stor del som blev användbar.' },
      ],
      note: 'Arbete utförs bara när en kraft flyttar något i kraftens riktning. Att bära en väska horisontellt utför inget arbete mot tyngdkraften, eftersom rörelsen är vinkelrät mot kraften.',
    },
    model: {
      title: 'Modell: arbete, effekt och verkningsgrad',
      formula: 'W = F · s        P = W / t        η = E(nyttig) / E(tillförd)',
      symbols: [
        { symbol: 'W', meaning: 'arbete i joule, lika med kraft gånger sträcka' },
        { symbol: 'P', meaning: 'effekt i watt, lika med arbete per tid' },
        { symbol: 'η', meaning: 'verkningsgrad, ofta angiven i procent' },
        { symbol: 'E', meaning: 'energi i joule, där 1 kilowattimme är 3,6 miljoner joule' },
      ],
      note: 'Effekt säger inget om hur mycket energi som används totalt. En liten motor med hög effekt kan göra ett litet arbete snabbt, medan en stor motor gör ett stort arbete under längre tid.',
    },
    misconceptions: [
      { myth: 'Att hålla ett tungt föremål stilla är ett arbete.', correction: 'Utan förflyttning utförs inget arbete i fysikalisk mening, eftersom sträckan är noll. Muskeln använder ändå energi, men det räknas inte som mekaniskt arbete.' },
      { myth: 'Hög effekt betyder hög energi.', correction: 'Effekt är energi per tid. En apparat med hög effekt använder mycket energi om den är igång länge, men kan använda lite om tiden är kort.' },
      { myth: 'Verkningsgrad kan bli hundra procent i en verklig maskin.', correction: 'En del energi blir alltid värme på grund av friktion och andra förluster. Därför ligger verkningsgraden alltid under hundra procent.' },
      { myth: 'Joule och watt är samma enhet.', correction: 'Joule mäter energi och arbete, medan watt mäter effekt, alltså energi per sekund. Enheterna beskriver olika storheter.' },
    ],

    pitfall: {
      myth: 'Att hög effekt alltid betyder mer energi och att arbete utförs även när kraften är vinkelrät mot rörelsen.' ,
      correction: 'Energi beror på effekt och tid. Arbete kräver att kraften har en komponent i rörelseriktningen.' ,
    },
    inquiry: 'Mät tiden att springa uppför en trappa och beräkna effekt. Jämför med att gå samma sträcka.' ,
    assessment: 'Du visar att du kan området när du kan beräkna arbete, energi och effekt i praktiska exempel.' ,
  },

  'Energiprinciper och verkningsgrad': {
    figures: ['energikedja'],
    intro: [
      'Energiprincipen säger att energi inte kan skapas eller förstöras. I varje omvandling blir en del värme som sprids, vilket begränsar verkningsgraden. Därför är energikvalitet ett viktigt begrepp.' ,
      'I det här kapitlet lär du dig analysera energisystem, förklara förluster och bedöma effektivitet.' ,
    ],
    parts: [
      {
        heading: 'Energikvalitet',
        paragraphs: [
          'Elektrisk energi och lägesenergi är högkvalitativ energi som lätt kan omvandlas till andra former. Värme vid låg temperatur är svår att använda till arbete. Vid varje omvandling minskar mängden högkvalitativ energi.' ,
          'Därför talar man om att energi inte förbrukas utan degraderas. En lampa förbrukar inte energi, den omvandlar el till ljus och värme. Att spara energi handlar om att minska behovet av högkvalitativ energi.' ,
          'Energikvalitet beskriver hur användbar en energiform är för att utföra arbete. El och kemisk energi är högvärdiga, medan värme vid låg temperatur är lågvärdig.',
          'När energi omvandlas går den normalt från högvärdig till lågvärdig form. Därför kan el bli värme i ett element, men värmen kan inte bli el igen utan ny energitillförsel.',
          'Förlusterna i ett system är därför inte bara bortkastad energi utan energi som spridits som lågvärdig värme. Den kan fortfarande användas till uppvärmning men inte till arbete.',
          'Energikvaliteten förklarar varför el är värdefull även om samma energimängd finns i ljummet vatten. Användbarheten skiljer sig trots att joulemängden är densamma.',
        ],
      },
      {
        heading: 'Verkningsgrad i system',
        paragraphs: [
          'Verkningsgraden beräknas för varje steg: kraftverk, distribution och apparat. En lågenergilampa kan ge samma ljus med en femtedel av energin. Värmepumpar kan ge mer värme än elenergi insatt, eftersom de flyttar värme.' ,
          'Systemverkningsgrad är produkten av stegens verkningsgrader. Därför är förluster i distribution och standby viktiga: en effektiv apparat kan ändå bli ineffektiv i ett dåligt system.' ,
          'Verkningsgraden beräknas som nyttig energi delat med tillförd energi. I ett kraftverk jämförs elproduktionen med bränslets energiinnehåll.',
          'I en bilmotor blir en betydande del av bränslets energi värme i avgaser och kylsystem. Därför är motorns verkningsgrad långt under hundra procent.',
          'Värmeåtervinning kan höja den totala verkningsgraden genom att ta till vara energi som annars skulle släppas ut. Då används samma bränsle till fler nyttiga ändamål.',
          'I en byggnad handlar verkningsgraden om hur väl värmen stannar inne. Isolering och täthet minskar förlusterna och sänker energibehovet.',
        ],
      },
      {
        heading: 'Energisystem och lagring',
        paragraphs: [
          'Förnybar el varierar med väder, och lagring behövs för balans. Batterier har hög verkningsgrad men begränsad kapacitet, pumpkraftverk har lägre verkningsgrad men stor kapacitet, och vätgas har flera omvandlingssteg med förluster.' ,
          'Att välja lagring handlar om tidsskala och behov. Korta svängningar hanteras av batterier, säsongsvariationer kräver andra lösningar. Energilagring är därför en central del av omställningen.' ,
          'Ett energisystem består av produktion, distribution, lagring och användning. Systemet måste hela tiden balansera tillförsel och förbrukning.',
          'El måste produceras i samma stund som den används, eftersom lagring är begränsad. Därför varieras produktionen efter förbrukningen under dygnet.',
          'Lagring kan ske i batterier, pumpkraftverk eller som vätgas. Varje metod har förluster, och verkningsgraden skiljer sig kraftigt mellan dem.',
          'Varierande produktion från sol och vind gör lagring och flexibilitet viktigare. Då kan överskottsel sparas till tillfällen med låg produktion.',
        ],
      },
    ],
    concepts: [
      { term: 'energiprincipen', text: 'Energi kan inte skapas eller förstöras, bara omvandlas.' },
      { term: 'energikvalitet', text: 'Hur användbar en energiform är för att utföra arbete.' },
      { term: 'systemverkningsgrad', text: 'Produkten av verkningsgraderna i ett systems olika steg.' },
      { term: 'degradering', text: 'När högkvalitativ energi omvandlas till värme som är svårare att använda.' },
      { term: 'energilagring', text: 'Att spara energi för senare användning, som i batterier eller vattenmagasin.' },
    ],
    example: {
      title: 'Genomfört exempel: systemverkningsgrad',
      steps: [
        { label: '1. Steg 1', text: 'Ett kraftverk har 40 procents verkningsgrad.' },
        { label: '2. Steg 2', text: 'Distributionen har 95 procents verkningsgrad.' },
        { label: '3. Steg 3', text: 'Apparaten har 80 procents verkningsgrad.' },
        { label: '4. Multiplicera', text: '0,40 · 0,95 · 0,80 = 0,30.' },
        { label: '5. Slutsats', text: 'Systemet ger 30 procent nyttig energi av bränslets energi.' },
      ],
    },
    connections: [
      'Energiprinciper knyter ihop mekanik, el och värme och förklarar energisystemets begränsningar.' ,
      'Kapitlet förbereder arbetet med hållbar energi i åk 9.' ,
    ],
    summary: [
      'Energi bevaras men degraderas till värme vid varje omvandling. Högkvalitativ energi är mer användbar än lågtemperaturvärme.' ,
      'Systemverkningsgraden är produkten av stegens verkningsgrader, och energilagring krävs för att balansera variabel produktion.' ,
    ],
    exam: [
      'Kunna förklara energiprincipen.' ,
      'Kunna förklara vad energikvalitet innebär.' ,
      'Kunna beräkna systemverkningsgrad.' ,
      'Kunna ge exempel på energilagring med förluster.' ,
      'Kunna förklara varför värmepump kan ge mer värme än insatt el.' ,
      'Kunna resonera om varför energi inte kan återvinnas fullt ut.' ,
    ],
    process: {
      title: 'Analysera ett energisystem steg för steg',
      steps: [
        { label: '1. Rita en energikedja', text: 'Markera energikällan och alla omvandlingar fram till den nyttiga formen. Kedjan synliggör var förlusterna uppstår.' },
        { label: '2. Bestäm tillförd energi', text: 'Beräkna eller läs av hur mycket energi som tillförs systemet. Ange enhet och tidsperiod.' },
        { label: '3. Bestäm nyttig energi', text: 'Ta reda på hur mycket energi som blir användbar, som ljus, rörelse eller värme i rummet. Resten är förluster.' },
        { label: '4. Beräkna verkningsgraden', text: 'Dela nyttig energi med tillförd energi och ange resultatet i procent. Jämför med rimliga värden för tekniken.' },
        { label: '5. Bedöm energikvaliteten', text: 'Jämför hur lätt energin kan användas till arbete före och efter omvandlingen. Högvärdig energi kan bli lågvärdig men inte tvärtom utan insats.' },
        { label: '6. Föreslå förbättring', text: 'Välj åtgärd som minskar förlusterna, som bättre isolering eller värmeåtervinning. Åtgärden ska riktas mot det största förluststeget.' },
      ],
      note: 'Verkningsgraden kan förbättras men aldrig nå hundra procent i ett verkligt system. En del energi blir alltid värme som sprids till omgivningen.',
    },
    model: {
      title: 'Modell: energi, effekt och verkningsgrad',
      formula: 'η = E(nyttig) / E(tillförd)        E = P · t',
      symbols: [
        { symbol: 'η', meaning: 'verkningsgrad i procent, alltid under hundra i praktiken' },
        { symbol: 'E', meaning: 'energi i joule eller kilowattimmar' },
        { symbol: 'P', meaning: 'effekt i watt' },
        { symbol: 'energikvalitet', meaning: 'hur användbar energin är för att utföra arbete' },
      ],
      note: 'El är högvärdig energi som kan omvandlas till nästan vilken form som helst. Värme vid låg temperatur är lågvärdig och kan bara delvis bli arbete.',
    },
    misconceptions: [
      { myth: 'Energi kan ta slut.', correction: 'Energi förstörs aldrig, men den kan omvandlas till en form som är svår att använda. Det är energikvaliteten, inte mängden, som minskar.' },
      { myth: 'Verkningsgrad kan förbättras hur mycket som helst.', correction: 'Termodynamiken sätter en gräns för hur stor del av värmen som kan omvandlas till arbete. Därför finns en teoretisk övre gräns.' },
      { myth: 'En värmepump bryter mot energiprincipen.', correction: 'Värmepumpen flyttar värme från kallt till varmt med hjälp av el. Den tillförda elen plus värmen från uteluften blir den värme som avges.' },
      { myth: 'Låg verkningsgrad betyder att apparaten är trasig.', correction: 'Verkningsgraden är en egenskap hos tekniken. En äldre motor kan ha låg verkningsgrad utan att vara defekt.' },
    ],

    pitfall: {
      myth: 'Att verkningsgrad kan bli 100 procent och att energi försvinner när den används.' ,
      correction: 'Förluster blir alltid värme, så verkningsgraden är under 100 procent. Energin finns kvar men i mindre användbar form.' ,
    },
    inquiry: 'Mät temperaturökning i vatten som värms av en känd el-effekt och beräkna verkningsgraden. Diskutera förluster.' ,
    assessment: 'Du visar att du kan området när du kan analysera energisystem och beräkna verkningsgrader.' ,
  },

  'Värme och termodynamik': {
    figures: ['smaltkurva'],
    intro: [
      'Termodynamik beskriver hur värme och arbete omvandlas. Värme flödar från varmt till kallt, och energi kan omvandlas till arbete men aldrig fullständigt. Det finns gränser för hur effektiva värmemaskiner kan bli.' ,
      'I det här kapitlet lär du dig om värmekapacitet, fasomvandlingar och termodynamikens huvudprinciper.' ,
    ],
    parts: [
      {
        heading: 'Värmekapacitet och fasomvandling',
        paragraphs: [
          'Värmemängden beräknas som q = m · c · ΔT. Vattnets höga värmekapacitet gör att det lagrar mycket energi. Vid fasomvandling, som smältning eller kokning, ändras inte temperaturen trots att energi tillförs, eftersom energin används till att bryta bindningar.' ,
          'Smältvärme och ångbildningsvärme anger hur mycket energi som krävs per kilogram. Därför tar det lång tid att koka bort vatten, och därför kyler svettning effektivt: vatten avdunstar och tar med sig värme.' ,
          'Värmekapaciteten anger hur mycket energi som krävs för att höja temperaturen hos ett gram av ett ämne en grad. Vatten har hög värmekapacitet och värms därför långsamt.',
          'Vid smältning och kokning tillförs energi utan att temperaturen stiger. Energin används till att bryta bindningar mellan partiklarna, inte till att öka rörelsen.',
          'Smältvärme och ångbildningsvärme anges per gram och skiljer sig kraftigt mellan ämnen. Därför kan svettning kyla kroppen effektivt: vatten avdunstar och tar med sig värme.',
          'Vid beräkning delas förloppet upp i delar om både uppvärmning och fasomvandling sker. Varje del beräknas för sig och resultaten adderas.',
        ],
      },
      {
        heading: 'Termodynamikens principer',
        paragraphs: [
          'Första principen säger att energi bevaras: tillförd värme blir ökad inre energi plus utfört arbete. Andra principen säger att värme inte spontant går från kallt till varmt, och att entropin i ett slutet system inte minskar.' ,
          'Det innebär att en värmemaskin aldrig kan omvandla all värme till arbete. En del värme måste avges till en kallare reservoar. Därför har förbränningsmotorer och kraftverk en teoretisk maxgräns för verkningsgraden.' ,
          'Termodynamikens första princip är energiprincipen: energi kan inte skapas eller förstöras, bara omvandlas. Tillförd värme blir antingen arbete eller ökad inre energi.',
          'Värme strömmar alltid spontant från varmt till kallt. För att flytta värme åt andra hållet krävs arbete, vilket är principen bakom en värmepump.',
          'Termodynamikens andra princip säger att oordningen i ett slutet system ökar. Därför kan värme inte fullständigt omvandlas till arbete.',
          'Principerna förklarar varför en maskin aldrig kan bli hundra procent effektiv. En del energi blir alltid lågvärdig värme som sprids till omgivningen.',
        ],
      },
      {
        heading: 'Värme i vardagen',
        paragraphs: [
          'Isolering, täthet och ventilation avgör hur mycket värme ett hus behöver. Värmepumpar flyttar värme från ute till inne och kan ge mer värme än den el de använder. Golvvärme och radiatorer fördelar värme genom strömning och strålning.' ,
          'Vid kyla skyddar kläder genom att hålla kvar luft, som isolerar. Vind och fukt ökar värmeförlusten eftersom vatten leder värme bättre än luft. Därför är torra, vindtäta kläder viktiga vid friluftsliv.' ,
          'Värme överförs genom ledning, strömning och strålning. I en metallsked sker ledning, i en kastrull med kokande vatten sker strömning och från en brasa sker strålning.',
          'Isolering minskar värmeöverföringen genom att fånga luft i små porer. Därför värmer dubbelglas och ull bättre än ett tunt lager material.',
          'Kläder värmer inte i sig utan hindrar kroppens värme från att lämna huden. Flera lager fångar luft och ger bättre isolering än ett tjockt lager.',
          'I byggnader står ventilation och otätheter för en stor del av värmeförlusterna. Därför är värmeåtervinning i ventilationssystemet en effektiv åtgärd.',
        ],
      },
    ],
    concepts: [
      { term: 'värmekapacitet', text: 'Energi som krävs för att värma ett gram av ett ämne en grad.' },
      { term: 'smältvärme', text: 'Energi som krävs för att smälta ett kilogram av ett ämne utan temperaturökning.' },
      { term: 'entropi', text: 'Ett mått på oordning som ökar i spontana processer i slutna system.' },
      { term: 'värmemaskin', text: 'En maskin som omvandlar värme till arbete, som en förbränningsmotor.' },
      { term: 'fasomvandling', text: 'Övergång mellan fast, flytande och gasform, som smältning och kokning.' },
    ],
    example: {
      title: 'Genomfört exempel: smälta is',
      steps: [
        { label: '1. Väg isen', text: '100 g is vid 0 grader.' },
        { label: '2. Använd smältvärme', text: 'Smältvärmet för is är cirka 334 J/g.' },
        { label: '3. Beräkna', text: 'q = 100 · 334 = 33 400 J.' },
        { label: '4. Jämför', text: 'Att värma samma vatten 10 grader kräver bara cirka 4 200 J.' },
        { label: '5. Slutsats', text: 'Fasomvandling kräver mycket mer energi än temperaturändring.' },
      ],
    },
    connections: [
      'Termodynamik knyter ihop värme, arbete och energi och förklarar energisystemets gränser.' ,
      'Kapitlet förbereder arbetet med värmemaskiner och klimat i åk 9.' ,
    ],
    summary: [
      'Värme beräknas med q = m · c · ΔT, och fasomvandlingar kräver energi utan temperaturändring. Termodynamikens principer begränsar verkningsgraden.' ,
      'Värme går spontant från varmt till kallt, och entropin ökar. Isolering och värmepumpar utnyttjar dessa principer.' ,
    ],
    exam: [
      'Kunna beräkna värmemängd med värmekapacitet.' ,
      'Kunna förklara varför temperaturen inte stiger vid kokning.' ,
      'Kunna formulera termodynamikens två principer.' ,
      'Kunna förklara varför verkningsgraden har en gräns.' ,
      'Kunna förklara hur en värmepump fungerar.' ,
      'Kunna ge exempel på värmeöverföring i vardagen.' ,
    ],
    process: {
      title: 'Beräkna värmemängd vid uppvärmning och fasomvandling',
      steps: [
        { label: '1. Bestäm ämnet och massan', text: 'Ta reda på vilket ämne som värms och hur stor massa det har. Värmekapaciteten skiljer sig mellan ämnen.' },
        { label: '2. Kontrollera fasen', text: 'Avgör om ämnet är fast, flytande eller gas under förloppet. Vid fasomvandling används smältvärme eller ångbildningsvärme i stället.' },
        { label: '3. Beräkna temperaturändringen', text: 'Subtrahera starttemperaturen från sluttemperaturen. Ändringen anges i kelvin eller grader celsius, eftersom skalan har samma steg.' },
        { label: '4. Beräkna värmemängden', text: 'Använd Q = c · m · ΔT för temperaturändringen och Q = l · m vid fasomvandling. Lägg ihop delarna om båda sker.' },
        { label: '5. Kontrollera energins riktning', text: 'Avgiven värme är negativ och upptagen värme positiv. Summan för systemet ska bli noll om inget läcker ut.' },
        { label: '6. Bedöm rimligheten', text: 'Jämför med vardagliga erfarenheter, som att vatten tar lång tid att koka upp. Stora avvikelser tyder på en felaktig enhet.' },
      ],
      note: 'Vid smältning och kokning stiger inte temperaturen trots att energi tillförs. Energin används i stället till att bryta bindningar mellan partiklarna.',
    },
    model: {
      title: 'Modell: värmemängd och fasomvandling',
      formula: 'Q = c · m · ΔT        Q = l · m',
      symbols: [
        { symbol: 'Q', meaning: 'värmemängd i joule' },
        { symbol: 'c', meaning: 'värmekapacitet, för vatten 4,18 J per gram och kelvin' },
        { symbol: 'ΔT', meaning: 'temperaturändring i kelvin eller grader celsius' },
        { symbol: 'l', meaning: 'specifik smält- eller ångbildningsvärme i joule per gram' },
      ],
      note: 'För att smälta is krävs ungefär 334 joule per gram, medan uppvärmning av vatten en grad kräver 4,18 joule per gram. Smältningen kräver alltså energi motsvarande omkring åttio grader.',
    },
    misconceptions: [
      { myth: 'Vatten kan inte bli varmare än 100 grader i en vanlig kastrull.', correction: 'Vid normalt lufttryck kokar vatten vid 100 grader, men ångan kan bli mycket varmare. I en tryckkokare kokar vattnet vid högre temperatur.' },
      { myth: 'Värme och temperatur är samma sak.', correction: 'Temperatur anger hur varmt något är, medan värme är energi som överförs på grund av temperaturskillnad. En hink med varmt vatten innehåller mer värme än en tesked med samma temperatur.' },
      { myth: 'Ett ämne med hög temperatur har alltid hög värmekapacitet.', correction: 'Värmekapaciteten är en materialegenskap som anger hur mycket energi som krävs för att höja temperaturen. Den påverkas inte av temperaturen på det sättet.' },
      { myth: 'Kyla kan strömma in i ett föremål.', correction: 'Det är värme som strömmar från varmt till kallt. Kyla är bara frånvaro av värme och rör sig inte som ett ämne.' },
    ],

    pitfall: {
      myth: 'Att värme kan flyttas från kallt till varmt utan energitillförsel och att kokning alltid höjer temperaturen.' ,
      correction: 'Värme går spontant från varmt till kallt. Vid kokning används energin till fasomvandling, så temperaturen stannar vid kokpunkten.' ,
    },
    inquiry: 'Mät hur lång tid det tar att smälta is i vatten och beräkna energin. Jämför med att värma samma mängd vatten.' ,
    assessment: 'Du visar att du kan området när du kan förklara värme, fasomvandling och termodynamikens principer.' ,
  },

  'Elektricitet: Ohms lag': {
    figures: ['krets'],
    intro: [
      'Ohms lag beskriver sambandet mellan spänning, ström och resistans: U = R · I. Den används för att beräkna strömmar i kretsar och för att förstå varför apparater behöver olika spänning.' ,
      'I det här kapitlet lär du dig räkna med Ohms lag och effektlagen P = U · I.' ,
    ],
    parts: [
      {
        heading: 'Ohms lag',
        paragraphs: [
          'Spänning mäts i volt, ström i ampere och resistans i ohm. Om en resistor på 10 Ω ansluts till 5 V blir strömmen 0,5 A. Ökar resistansen sjunker strömmen vid samma spänning.' ,
          'För metaller är resistansen ungefär konstant vid konstant temperatur, men den ökar något när ledaren blir varm. För glödlampor ändras resistansen kraftigt med temperaturen, vilket gör sambandet icke-linjärt.' ,
          'Ohms lag säger att spänningen över en ledare är proportionell mot strömmen genom den. Proportionalitetskonstanten är resistansen, vilket ger U = R · I.',
          'Resistansen beror på material, längd och tvärsnittsarea. En lång och tunn ledning har högre resistans än en kort och tjock.',
          'I en sluten krets driver spänningen laddningarna genom kretsen. Utan potentialskillnad går ingen ström, även om kretsen är sluten.',
          'Resistansen ökar med temperaturen i metaller, eftersom atomerna rör sig mer och hindrar elektronerna. Därför ändras lampors resistans när de blir varma.',
        ],
      },
      {
        heading: 'Effekt och energi',
        paragraphs: [
          'Elektrisk effekt beräknas som P = U · I, och energi som E = P · t. En apparat på 12 V som drar 2 A använder 24 W. Energianvändningen i kWh fås genom att multiplicera effekten i kW med tiden i timmar.' ,
          'Resistansen omvandlar elektrisk energi till värme. Det används i värmeelement och glödlampor men är en förlust i ledningar. Därför används hög spänning vid distribution, vilket minskar strömmen och därmed förlusterna.' ,
          'Effekten i en elektrisk komponent beräknas som P = U · I och anges i watt. En lampa med hög effekt omvandlar mer energi per sekund.',
          'Energianvändningen fås genom att multiplicera effekten med tiden. Därför mäts elförbrukning i kilowattimmar, inte i watt.',
          'I en resistor omvandlas all elektrisk energi till värme. I en motor blir en del rörelseenergi, men även där uppstår värme genom förluster.',
          'Högre effekt ger mer värme i ledningar, vilket är skälet till att tjocka kablar behövs vid stora strömmar. Annars kan ledningen bli överhettad.',
        ],
      },
      {
        heading: 'Mätning i praktiken',
        paragraphs: [
          'En voltmeter kopplas parallellt över komponenten, medan en amperemeter kopplas i serie. Ett motstånd kan mätas direkt med en ohmmeter när kretsen är bruten. Fel koppling kan ge fel värden eller skada instrumentet.' ,
          'Vid laboration är det viktigt att börja med låg spänning och kontrollera kopplingen innan strömmen slås på. Att dokumentera mätvärden och beräkna avvikelser är en del av arbetssättet.' ,
          'Voltmetern kopplas parallellt över komponenten och har hög resistans för att inte påverka kretsen. Amperemetern kopplas i serie och har låg resistans.',
          'Vid mätning ska instrumenten vara inställda på rätt storhet och område. Fel område kan ge missvisande värden eller skada instrumentet.',
          'Mätvärden ska antecknas med enhet och jämföras med beräknade värden. Skillnader ska förklaras, inte justeras bort.',
          'Vid felsökning mäts spänningen över varje komponent i tur och ordning. Då syns var potentialskillnaden försvinner och felet kan lokaliseras.',
        ],
      },
    ],
    concepts: [
      { term: 'ohms lag', text: 'Sambandet U = R · I mellan spänning, resistans och ström.' },
      { term: 'resistans', text: 'Motståndet mot ström i en ledare, mätt i ohm.' },
      { term: 'effektlagen', text: 'P = U · I, som ger den elektriska effekten i en krets.' },
      { term: 'voltmeter', text: 'Instrument som mäter spänning och kopplas parallellt över en komponent.' },
      { term: 'amperemeter', text: 'Instrument som mäter ström och kopplas i serie i kretsen.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna ström och effekt',
      steps: [
        { label: '1. Läs värdena', text: 'U = 12 V och R = 6 Ω.' },
        { label: '2. Beräkna ström', text: 'I = U / R = 12 / 6 = 2 A.' },
        { label: '3. Beräkna effekt', text: 'P = U · I = 12 · 2 = 24 W.' },
        { label: '4. Beräkna energi', text: 'På 0,5 h blir E = 0,024 kW · 0,5 h = 0,012 kWh.' },
        { label: '5. Slutsats', text: 'Ohms lag och effektlagen ger tillsammans energianvändningen.' },
      ],
    },
    connections: [
      'Ohms lag knyter ihop el med energi och förbereder kretsberäkningar i serie och parallellt.' ,
      'Kapitlet används i allt från ficklampor till elnät.' ,
    ],
    summary: [
      'Ohms lag ger sambandet U = R · I, och effektlagen P = U · I. Energi beräknas som effekt gånger tid.' ,
      'Resistansen omvandlar el till värme, vilket både utnyttjas och orsakar förluster. Mätning kräver rätt koppling av instrument.' ,
    ],
    exam: [
      'Kunna använda U = R · I.' ,
      'Kunna beräkna effekt med P = U · I.' ,
      'Kunna beräkna energianvändning i kWh.' ,
      'Kunna förklara varför resistansen ökar i en varm glödlampa.' ,
      'Kunna koppla voltmeter och amperemeter rätt.' ,
      'Kunna förklara varför hög spänning minskar förluster i ledningar.' ,
    ],
    process: {
      title: 'Mät och beräkna i en elektrisk krets',
      steps: [
        { label: '1. Rita kretsschemat', text: 'Rita batteri, ledningar och komponenter med symboler. Schemat gör det tydligt hur strömmen kan gå.' },
        { label: '2. Koppla in mätinstrumenten', text: 'Amperemetern kopplas i serie med komponenten och voltmetern parallellt över den. Fel koppling kan ge kortslutning.' },
        { label: '3. Mät spänningen', text: 'Läs av spänningen över komponenten i volt. Spänningen är skillnaden i elektrisk potential mellan två punkter.' },
        { label: '4. Mät strömmen', text: 'Läs av strömmen genom komponenten i ampere. Strömmen anger hur mycket laddning som passerar per sekund.' },
        { label: '5. Beräkna resistansen', text: 'Använd R = U / I och jämför med komponentens märkning. Avvikelser kan bero på temperatur eller på felkoppling.' },
        { label: '6. Beräkna effekten', text: 'Använd P = U · I för att få effekten i watt. Kontrollera att värdet stämmer med komponentens effektmärkning.' },
      ],
      note: 'Ohms lag gäller för ledare vid konstant temperatur. I en glödlampa ökar resistansen när tråden blir varm, vilket gör att sambandet inte är helt linjärt.',
    },
    model: {
      title: 'Modell: Ohms lag och effekt',
      formula: 'U = R · I        P = U · I        E = P · t',
      symbols: [
        { symbol: 'U', meaning: 'spänning i volt, skillnaden i elektrisk potential' },
        { symbol: 'I', meaning: 'ström i ampere, laddning per sekund' },
        { symbol: 'R', meaning: 'resistans i ohm' },
        { symbol: 'P', meaning: 'effekt i watt, energi per sekund' },
      ],
      note: 'Högre spänning ger större ström vid samma resistans. Därför blir en lampa starkare om den kopplas till ett batteri med högre spänning, men den kan också gå sönder.',
    },
    misconceptions: [
      { myth: 'Strömmen förbrukas i en lampa.', correction: 'Laddningarna förbrukas inte, utan energin omvandlas till ljus och värme. Strömmen är lika stor före och efter en komponent i en seriekopplad krets.' },
      { myth: 'Spänning och ström är samma sak.', correction: 'Spänning är skillnaden i potential som driver laddningarna, medan ström är mängden laddning som passerar per sekund. De mäts i olika enheter.' },
      { myth: 'Amperemetern kan kopplas parallellt över en lampa.', correction: 'Amperemetern har mycket låg resistans och skulle då kortsluta lampan. Den ska alltid kopplas i serie.' },
      { myth: 'Ett batteri är slut när spänningen är noll direkt vid mätning.', correction: 'Spänningen kan sjunka under belastning men återhämta sig något utan last. Därför mäts batteriets skick ofta under belastning.' },
    ],

    pitfall: {
      myth: 'Att resistansen alltid är konstant och att en amperemeter kopplas parallellt.' ,
      correction: 'Resistansen ändras med temperaturen i många komponenter. Amperemetern kopplas i serie, voltmetern parallellt.' ,
    },
    inquiry: 'Mät ström och spänning för ett motstånd vid flera spänningar och kontrollera om U/I är konstant.' ,
    assessment: 'Du visar att du kan området när du kan tillämpa Ohms lag och effektlagen i beräkningar och mätningar.' ,
  },

  'Serie- och parallellkoppling': {
    figures: ['serie-parallell'],
    intro: [
      'I en seriekoppling går samma ström genom alla komponenter och spänningarna delas. I en parallellkoppling är spänningen lika över alla grenar och strömmarna delas. Kopplingstypen påverkar hur en krets fungerar.' ,
      'I det här kapitlet lär du dig beräkna ersättningsresistans och förklara hur kopplingar används i praktiken.' ,
    ],
    parts: [
      {
        heading: 'Seriekoppling',
        paragraphs: [
          'Vid seriekoppling adderas resistanserna: R = R₁ + R₂ + ... Strömmen är densamma genom alla komponenter, och spänningen fördelas proportionellt mot resistanserna. Går en komponent sönder bryts hela kretsen.' ,
          'Seriekoppling används när man vill att komponenter ska påverkas samtidigt, som i en serie av lampor i en ljusslinga. Nackdelen är att hela kretsen slocknar om en lampa går sönder.' ,
          'I en seriekoppling ligger komponenterna efter varandra i en enda väg, och samma ström går genom alla. Spänningen fördelas mellan komponenterna efter deras resistans.',
          'Ersättningsresistansen fås genom att summera alla resistanser. Ju fler komponenter som kopplas i serie, desto större blir den totala resistansen och desto lägre ström.',
          'Om en komponent går sönder bryts hela kretsen. Därför används seriekoppling där avbrott är önskvärt, som i en säkring.',
          'Julgransbelysning i äldre modeller var seriekopplad, vilket gjorde att hela slingan slocknade när en lampa gick. Det är ett tydligt exempel på nackdelen.',
        ],
      },
      {
        heading: 'Parallellkoppling',
        paragraphs: [
          'Vid parallellkoppling är spänningen lika över varje gren, och strömmen delas. Ersättningsresistansen blir mindre än den minsta resistansen och beräknas med 1/R = 1/R₁ + 1/R₂. Fler grenar ger lägre total resistans.' ,
          'Hemmets eluttag är parallellkopplade så att varje apparat får full spänning och kan användas oberoende av andra. Då ökar dock den totala strömmen, vilket kan överbelasta kretsen om för många apparater används samtidigt.' ,
          'I en parallellkoppling ligger komponenterna i separata grenar över samma spänning. Strömmen fördelas mellan grenarna efter deras resistans.',
          'Ersättningsresistansen blir mindre än den minsta enskilda resistansen, eftersom strömmen har fler vägar. Därför ökar den totala strömmen när fler grenar kopplas in.',
          'Eftersom varje gren är oberoende fortsätter de andra att fungera när en går sönder. Det är skälet till att eluttag i hemmet är parallellkopplade.',
          'Alla apparater i hemmet får samma spänning men drar olika ström beroende på sin effekt. Den totala strömmen är summan av alla apparaters ström.',
        ],
      },
      {
        heading: 'Blandade kretsar',
        paragraphs: [
          'I praktiken kombineras serie- och parallellkoppling. Då förenklas kretsen steg för steg: först beräknas parallellgrupper, sedan seriekopplas resultaten. Till slut kan totalströmmen beräknas med Ohms lag.' ,
          'Att kunna förenkla en krets är en viktig färdighet och används i all elektronik. Fel i en förenkling ger fel ström och kan leda till att komponenter överbelastas i verkliga kretsar.' ,
          'I blandade kretsar förekommer både serie- och parallellkopplingar. Kretsen förenklas steg för steg genom att varje del beräknas för sig.',
          'Börja med den del som är tydligast, oftast parallellkopplingen, och ersätt den med en resistans. Därefter beräknas resten som en seriekrets.',
          'Delspänningarna kontrolleras genom att summera dem längs en väg genom kretsen. Summan ska motsvara batteriets spänning.',
          'En vanlig elevkrets är två lampor parallellt med ett motstånd i serie. Då får parallell-delen lägre spänning än batteriet, vilket förklarar att lamporna lyser svagare.',
        ],
      },
    ],
    concepts: [
      { term: 'seriekoppling', text: 'Koppling där komponenterna sitter efter varandra och samma ström går genom alla.' },
      { term: 'parallellkoppling', text: 'Koppling där komponenterna har egna grenar med samma spänning.' },
      { term: 'ersättningsresistans', text: 'Den sammanlagda resistansen för flera komponenter.' },
      { term: 'gren', text: 'En del av en parallellkrets med egen strömväg.' },
      { term: 'överbelastning', text: 'När för stor ström går genom en krets så att ledningarna blir för varma.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna ersättningsresistans',
      steps: [
        { label: '1. Serie', text: 'Två motstånd på 4 Ω och 6 Ω i serie ger 10 Ω.' },
        { label: '2. Parallellt', text: 'Samma motstånd parallellt ger 1/R = 1/4 + 1/6 = 0,417.' },
        { label: '3. Beräkna', text: 'R = 2,4 Ω.' },
        { label: '4. Jämför', text: 'Parallellkoppling ger lägre resistans än varje enskilt motstånd.' },
        { label: '5. Slutsats', text: 'Kopplingstypen avgör totalresistans och strömfördelning.' },
      ],
    },
    connections: [
      'Kretsberäkningar knyter ihop Ohms lag med elsäkerhet och elektronik.' ,
      'Kapitlet förbereder arbetet med växelström och elnät.' ,
    ],
    summary: [
      'I serie adderas resistanserna och strömmen är gemensam. I parallell är spänningen gemensam och ersättningsresistansen mindre än den minsta.' ,
      'Blandade kretsar förenklas steg för steg, och parallellkoppling i hemmet ökar den totala strömmen.' ,
    ],
    exam: [
      'Kunna beräkna ersättningsresistans i serie.' ,
      'Kunna beräkna ersättningsresistans parallellt.' ,
      'Kunna förklara varför strömmen är lika i en seriekoppling.' ,
      'Kunna förklara varför spänningen är lika i en parallellkoppling.' ,
      'Kunna förenkla en blandad krets.' ,
      'Kunna resonera om överbelastning i hemmet.' ,
    ],
    process: {
      title: 'Beräkna resistans i serie- och parallellkretsar',
      steps: [
        { label: '1. Rita om kretsen', text: 'Förenkla schemat så att serie- och parallell-delar syns tydligt. Då blir beräkningen överskådlig.' },
        { label: '2. Beräkna seriekopplingar', text: 'Summera resistanserna: R = R₁ + R₂. I serie är strömmen densamma genom alla komponenter.' },
        { label: '3. Beräkna parallellkopplingar', text: 'Använd 1/R = 1/R₁ + 1/R₂. Ersättningsresistansen blir alltid mindre än den minsta enskilda resistansen.' },
        { label: '4. Beräkna total ström', text: 'Använd I = U / R för hela kretsen med den sammanlagda resistansen. Strömmen är lika stor i alla delar som ligger i serie.' },
        { label: '5. Beräkna delspänningar', text: 'Använd U = R · I för varje komponent. Summan av delspänningarna i en seriekrets är lika stor som batteriets spänning.' },
        { label: '6. Kontrollera energin', text: 'Jämför summan av effekterna i komponenterna med batteriets effekt. Stämmer inte summan har något värde räknats fel.' },
      ],
      note: 'I en parallellkrets är spänningen densamma över alla grenar, medan strömmen fördelas efter grenarnas resistans. Den gren med lägst resistans får störst ström.',
    },
    model: {
      title: 'Modell: kretsberäkning',
      formula: 'serie: R = R₁ + R₂        parallell: 1/R = 1/R₁ + 1/R₂        U = R · I',
      symbols: [
        { symbol: 'R', meaning: 'ersättningsresistans för hela kretsen, i ohm' },
        { symbol: 'I', meaning: 'ström i ampere, gemensam i en seriekrets' },
        { symbol: 'U', meaning: 'spänning i volt, gemensam över grenarna i en parallellkrets' },
        { symbol: 'gren', meaning: 'en av flera vägar för strömmen i en parallellkrets' },
      ],
      note: 'Ju fler grenar som kopplas parallellt, desto lägre blir den sammanlagda resistansen. Därför ökar strömmen från batteriet när fler lampor kopplas parallellt.',
    },
    misconceptions: [
      { myth: 'Två lampor i serie lyser lika starkt som en.', correction: 'Spänningen delas mellan lamporna, så varje lampa får lägre effekt. Därför lyser de svagare än en ensam lampa.' },
      { myth: 'Ersättningsresistansen i en parallellkrets är summan av resistanserna.', correction: 'I parallell blir ersättningsresistansen mindre än den minsta enskilda resistansen. Summan gäller bara för seriekoppling.' },
      { myth: 'Strömmen är lika stor överallt i en parallellkrets.', correction: 'Strömmen fördelas mellan grenarna efter deras resistans. Den totala strömmen är summan av grenströmmarna.' },
      { myth: 'En trasig lampa släcker alla lampor i en parallellkrets.', correction: 'I en parallellkrets har varje lampa en egen väg. Därför fortsätter de andra lamporna att lysa när en går sönder.' },
    ],

    pitfall: {
      myth: 'Att parallellkoppling alltid ger högre resistans och att strömmen är lika i alla grenar.' ,
      correction: 'Parallellkoppling ger lägre total resistans, och strömmen fördelas efter grenarnas resistans.' ,
    },
    inquiry: 'Mät ström och spänning i serie- och parallellkretsar med två lampor och jämför med beräknade värden.' ,
    assessment: 'Du visar att du kan området när du kan beräkna och förklara serie- och parallellkopplingar.' ,
  },

  'Magnetism och induktion': {
    figures: ['magnetfalt'],
    intro: [
      'Ett magnetfält kan skapa en ström, och en ström kan skapa ett magnetfält. Detta samband kallas elektromagnetisk induktion och är grunden för generatorer, transformatorer och trådlös laddning.' ,
      'I det här kapitlet lär du dig hur induktion uppstår och hur el produceras i kraftverk.' ,
    ],
    parts: [
      {
        heading: 'Induktion',
        paragraphs: [
          'När en magnet rör sig nära en spole ändras magnetfältet genom spolen och en spänning induceras. Spänningen blir större med snabbare rörelse, starkare magnet och fler varv. Detta upptäcktes av Faraday och blev grunden för elproduktion.' ,
          'Induktion kräver förändring: ett statiskt magnetfält ger ingen spänning. Därför används växelström i generatorer, där magnetfältet ständigt ändras och ger kontinuerlig induktion.' ,
          'Induktion innebär att en spänning uppstår i en spole när magnetfältet genom spolen ändras. Ändringen kan ske genom rörelse eller genom att strömmen i en närliggande spole varierar.',
          'Den inducerade strömmen riktas så att den motverkar förändringen. När en magnet närmas bildas ett motriktat fält som stöter bort magneten.',
          'Spänningens storlek ökar med antalet varv, magnetfältets styrka och hur snabbt förändringen sker. Därför lindas generatorer med många varv.',
          'Induktion är grunden för elproduktion, transformatorer och induktionshällar. I alla fallen utnyttjas sambandet mellan magnetfält och elektrisk ström.',
          'Induktion uppstår när det magnetiska flödet genom en spole förändras. Det kan ske genom att magneten rör sig, spolen rör sig eller fältet varierar i styrka.',
          'Riktningen på den inducerade strömmen följer Lenz lag: strömmen skapar ett magnetfält som motverkar förändringen. Det gör att energin bevaras i omvandlingen.',
        ],
      },
      {
        heading: 'Generatorer och transformatorer',
        paragraphs: [
          'I en generator roterar en magnet eller spole, och rörelseenergi omvandlas till elektrisk energi. Vattenkraft, vindkraft och kärnkraft använder samma princip med olika energikälla för rotationen.' ,
          'En transformator ändrar spänningen med hjälp av två spolar och ett gemensamt magnetfält. Den fungerar bara med växelström. Hög spänning används vid transport för att minska förluster och sänks sedan nära användaren.' ,
          'En generator omvandlar rörelseenergi till elektrisk energi genom att en spole roterar i ett magnetfält. Rotationen gör att fältet genom spolen ständigt ändras.',
          'I ett kraftverk driver ånga, vatten eller vind turbinen som roterar generatorn. Energikällan varierar men principen är densamma.',
          'En transformator består av två spolar runt en gemensam kärna och ändrar spänningen med växelström. Förhållandet mellan varvtalen bestämmer spänningsändringen.',
          'Transformation behövs för att transportera el med hög spänning och låg ström, vilket minskar förlusterna i ledningarna. Nära användaren sänks spänningen igen.',
        ],
      },
      {
        heading: 'Tillämpningar',
        paragraphs: [
          'Induktion används i induktionshällar, trådlösa laddare och metall detektorer. I en induktionshäll skapas virvelströmmar i kastrullen, som värms upp. Det är effektivt men kräver magnetiskt material i kärlet.' ,
          'Elektromagnetisk bromsning används i tåg och träningscyklar. Magnetfältet bromsar rörelsen utan mekanisk kontakt, vilket minskar slitage. Tekniken visar hur samma princip kan användas för både energi och bromsning.' ,
          'Induktionshällar skapar virvelströmmar i kastrullens botten, vilket ger värme direkt i materialet. Därför fungerar de bara med magnetiska kastruller.',
          'Trådlös laddning bygger på samma princip: en spole i laddaren överför energi till en spole i enheten. Verkningsgraden är lägre än med kabel.',
          'I elmotorer används magnetfält för att skapa rotation. Magnetfältet från spolarna växelverkar med en magnet och ger en kraft som vrider rotorn.',
          'Metallsökare och dörrlarm utnyttjar också induktion. De reagerar på metallföremål som stör det magnetfält som apparaten skapar.',
        ],
      },
    ],
    concepts: [
      { term: 'induktion', text: 'När en spänning skapas i en ledare på grund av ett föränderligt magnetfält.' },
      { term: 'generator', text: 'En maskin som omvandlar rörelseenergi till elektrisk energi genom induktion.' },
      { term: 'transformator', text: 'En anordning som ändrar spänning i växelström med hjälp av två spolar.' },
      { term: 'virvelström', text: 'En inducerad ström i en ledare som ger upphov till värme eller bromsning.' },
      { term: 'växelström', text: 'Ström som byter riktning med jämna mellanrum.' },
    ],
    example: {
      title: 'Genomfört exempel: inducera en spänning',
      steps: [
        { label: '1. Förbered', text: 'Anslut en spole till en voltmeter.' },
        { label: '2. För in magneten', text: 'Voltmetern visar en spänning när magneten rör sig.' },
        { label: '3. Håll stilla', text: 'Spänningen försvinner när magneten står stilla.' },
        { label: '4. Variera', text: 'Snabbare rörelse och fler varv ger högre spänning.' },
        { label: '5. Slutsats', text: 'Induktion kräver ett föränderligt magnetfält.' },
      ],
    },
    connections: [
      'Induktion knyter ihop el, magnetism och energi och förklarar elproduktion.' ,
      'Kapitlet förbereder arbetet med elnät och energisystem.' ,
    ],
    summary: [
      'Induktion uppstår när magnetfältet genom en ledare ändras, och den driver generatorer och transformatorer.' ,
      'Generatorer omvandlar rörelse till el, och transformatorer ändrar spänning i växelströmsnät. Induktion används även i hällar och bromsar.' ,
    ],
    exam: [
      'Kunna förklara vad induktion är.' ,
      'Kunna ange tre faktorer som ökar inducerad spänning.' ,
      'Kunna förklara hur en generator fungerar.' ,
      'Kunna förklara varför en transformator bara fungerar med växelström.' ,
      'Kunna förklara varför hög spänning används vid distribution.' ,
      'Kunna ge exempel på induktion i vardagen.' ,
    ],
    process: {
      title: 'Förklara induktion i en praktisk situation',
      steps: [
        { label: '1. Identifiera magnetfältet', text: 'Ta reda på var magnetfältet kommer ifrån och hur det är riktat. Fältet kan komma från en magnet eller från en strömförande ledning.' },
        { label: '2. Bestäm förändringen', text: 'Undersök om fältet genom spolen ändras, genom rörelse eller genom ändrad ström. Utan förändring induceras ingen spänning.' },
        { label: '3. Bestäm riktningen', text: 'Använd regeln att inducerad ström motverkar förändringen. När magneten närmas bildas ett fält som stöter bort den.' },
        { label: '4. Bedöm spänningens storlek', text: 'Snabbare rörelse, fler varv och starkare magnet ger högre inducerad spänning. Det förklarar varför generatorer har många lindningsvarv.' },
        { label: '5. Koppla till användningen', text: 'Jämför med generator, transformator eller induktionshäll. Samma princip används men på olika sätt.' },
        { label: '6. Kontrollera energin', text: 'Jämför tillförd rörelseenergi med den elektriska energin. Verkningsgraden begränsas av förluster i lindningar och värme.' },
      ],
      note: 'Induktion kräver en förändring av magnetfältet genom spolen. Ett stilla magnetfält ger ingen inducerad spänning, även om fältet är starkt.',
    },
    model: {
      title: 'Modell: induktion och transformator',
      formula: 'U(inducerad) ökar med varv, fältstyrka och hastighet        U₁/U₂ = N₁/N₂',
      symbols: [
        { symbol: 'induktion', meaning: 'att en spänning uppstår när magnetfältet genom en spole ändras' },
        { symbol: 'varv', meaning: 'antal lindningsvarv i spolen, som förstärker den inducerade spänningen' },
        { symbol: 'N₁/N₂', meaning: 'förhållandet mellan varvtalen i en transformators lindningar' },
        { symbol: 'växelström', meaning: 'ström som byter riktning med jämna mellanrum' },
      ],
      note: 'En transformator fungerar bara med växelström, eftersom den kräver ett ständigt föränderligt magnetfält. Med likström induceras spänning bara när strömmen slås på eller av.',
    },
    misconceptions: [
      { myth: 'En magnet i närheten av en spole ger alltid spänning.', correction: 'Spänning uppstår bara när magnetfältet genom spolen förändras. En stilla magnet ger ingen inducerad spänning.' },
      { myth: 'En transformator kan höja effekten.', correction: 'Transformatorn ändrar spänning och ström men inte effekten, bortsett från förluster. Högre spänning ger motsvarande lägre ström.' },
      { myth: 'Magnetism och elektricitet är oberoende fenomen.', correction: 'En ström skapar ett magnetfält och ett ändrat magnetfält kan skapa en ström. Fenomenen hänger ihop i elektromagnetismen.' },
      { myth: 'Induktionshällen värmer genom att bli varm själv.', correction: 'Hällen skapar ett ändrat magnetfält som ger inducerade strömmar i kastrullens botten. Det är kastrullen som blir varm, inte hällen.' },
    ],

    pitfall: {
      myth: 'Att en magnet som ligger stilla i en spole ger spänning och att transformatorer fungerar med likström.' ,
      correction: 'Induktion uppstår bara när magnetflödet ändras. Transformatorer fungerar därför bara med växelström.' ,
    },
    inquiry: 'Inducera spänning med magnet och spole och undersök hur rörelsehastighet och antal varv påverkar spänningen.' ,
    assessment: 'Du visar att du kan området när du förklarar induktion och dess tillämpningar i elproduktion.' ,
  },

  'Vågor och ljud': {
    figures: ['ljudvag'],
    intro: [
      'Vågor överför energi utan att materialet flyttar sig långa sträckor. Ljud är en mekanisk tryckvåg, medan ljus är en elektromagnetisk våg. Vågor beskrivs med frekvens, våglängd och amplitud.' ,
      'I det här kapitlet lär du dig vågekvationen, skillnader mellan vågtyper och hur ljud utbreder sig i olika medier.' ,
    ],
    parts: [
      {
        heading: 'Vågens storheter',
        paragraphs: [
          'Våghastigheten ges av v = f · λ. I luft är ljudhastigheten cirka 340 m/s, i vatten cirka 1 500 m/s och i stål cirka 5 000 m/s. Ju tätare medium, desto snabbare utbredning.' ,
          'Amplituden anger vågens energi och därmed ljudstyrkan, medan frekvensen bestämmer tonhöjden. En människa hör ungefär 20 Hz till 20 kHz, men hörseln avtar med åldern.' ,
          'En våg kännetecknas av våglängd, frekvens, amplitud och utbredningshastighet. Sambandet v = f · λ knyter ihop de tre första storheterna.',
          'Frekvensen anger antalet svängningar per sekund och mäts i hertz. Människan hör ungefär mellan 20 och 20 000 hertz, men känsligheten avtar med åldern.',
          'Amplituden anger hur stor svängningen är och motsvarar ljudets styrka. Den påverkar inte tonhöjden, som bara beror på frekvensen.',
          'Vågor kan vara transversella eller longitudinella. Ljud är en longitudinell våg där partiklarna svänger i vågens riktning, medan ljus är transversellt.',
        ],
      },
      {
        heading: 'Reflektion, resonans och interferens',
        paragraphs: [
          'Ljud reflekteras mot hårda ytor och ger eko. Tiden till ekot kan användas för att mäta avstånd, vilket görs i ekolod och ultraljud. Mjuka material absorberar ljud och används för dämpning.' ,
          'Resonans uppstår när en frekvens matchar ett föremåls egenfrekvens och förstärks. Interferens innebär att vågor överlagras och kan förstärka eller släcka varandra, vilket används i bullerdämpning och musikinstrument.' ,
          'Ljud reflekteras mot hårda ytor och kan ge eko när fördröjningen är tillräckligt stor. I rum ger reflektionerna efterklang, som påverkar hur tal uppfattas.',
          'Resonans uppstår när ett föremål tvingas svänga vid sin egen egenfrekvens. Då blir svängningen stor även vid liten påverkan, som när en glasröst spräcker ett glas.',
          'Interferens innebär att två vågor överlagras. I fas förstärks de, i motfas släcker de ut varandra, vilket kan skapa tysta punkter i ett rum.',
          'Bullerdämpning bygger delvis på att motverka ljud med motfas, men i praktiken används mest absorption och avskärmning.',
        ],
      },
      {
        heading: 'Bullerskydd',
        paragraphs: [
          'Buller mäts i decibel på en logaritmisk skala. Långvarig exponering över 85 dB kan ge hörselskador, och mycket starka ljud kan skada direkt. Hörselskydd, avstånd och pauser är viktiga skyddsåtgärder.' ,
          'I samhället regleras buller i arbetsliv och boendemiljö. Åtgärder kan vara att dämpa källan, isolera byggnader och planera trafik. Att förstå ljudets egenskaper gör det möjligt att välja rätt åtgärd.' ,
          'Ljudnivån mäts i decibel på en logaritmisk skala. Långvarig exponering över 80 decibel kan ge hörselskador, och över 85 decibel krävs hörselskydd enligt reglerna.',
          'Hörselskador uppstår gradvis och märks ofta först när taluppfattningen försämras. Därför är förebyggande skydd viktigare än att upptäcka skadan i efterhand.',
          'Åtgärder mot buller kan vara att sänka ljudet vid källan, avskärma med material eller begränsa tiden i buller. Den första åtgärden är oftast effektivast.',
          'Hörselskydd ska sluta tätt och användas hela tiden under exponeringen. Korta avbrott utan skydd minskar skyddet kraftigt.',
        ],
      },
    ],
    concepts: [
      { term: 'våghastighet', text: 'Den hastighet en våg rör sig med, v = f · λ.' },
      { term: 'våglängd', text: 'Avståndet mellan två likadana punkter i en våg.' },
      { term: 'resonans', text: 'När ett föremål förstärker en frekvens som matchar dess egenfrekvens.' },
      { term: 'interferens', text: 'Överlagring av vågor som kan förstärka eller släcka varandra.' },
      { term: 'decibel', text: 'Logaritmisk enhet för ljudnivå.' },
    ],
    example: {
      title: 'Genomfört exempel: mät avstånd med eko',
      steps: [
        { label: '1. Mät tiden', text: 'Ekot kommer tillbaka efter 0,6 s.' },
        { label: '2. Beräkna sträcka', text: 's = v · t = 340 · 0,6 = 204 m fram och tillbaka.' },
        { label: '3. Halvera', text: 'Avståndet till hindret är 102 m.' },
        { label: '4. Bedöm', text: 'Mätosäkerhet i tid ger osäkerhet i avstånd.' },
        { label: '5. Slutsats', text: 'Eko kan användas för avståndsmätning, som i ekolod.' },
      ],
    },
    connections: [
      'Vågor knyter ihop ljud, ljus och signaler och förbereder optik och strålning.' ,
      'Kapitlet används i akustik, medicinsk ultraljud och kommunikation.' ,
    ],
    summary: [
      'Vågor beskrivs med v = f · λ, och ljudets hastighet beror på mediet. Amplitud ger styrka och frekvens ger tonhöjd.' ,
      'Ljud kan reflekteras, ge resonans och interferera. Buller skadar hörseln och regleras i samhället.' ,
    ],
    exam: [
      'Kunna använda v = f · λ.' ,
      'Kunna jämföra ljudhastighet i luft, vatten och stål.' ,
      'Kunna förklara hur eko kan mäta avstånd.' ,
      'Kunna förklara resonans.' ,
      'Kunna förklara vad interferens innebär.' ,
      'Kunna ange tre sätt att skydda hörseln.' ,
    ],
    process: {
      title: 'Mät och tolka en våg',
      steps: [
        { label: '1. Bestäm våglängden', text: 'Mät avståndet mellan två motsvarande punkter, som två toppar. Våglängden betecknas med lambda och anges i meter.' },
        { label: '2. Bestäm frekvensen', text: 'Räkna antalet svängningar per sekund eller läs av på en tongenerator. Frekvensen anges i hertz.' },
        { label: '3. Beräkna utbredningshastigheten', text: 'Multiplicera våglängden med frekvensen: v = f · λ. I luft blir ljudhastigheten omkring 340 meter per sekund.' },
        { label: '4. Bestäm amplituden', text: 'Mät hur stor svängningen är, alltså avståndet från jämviktsläget till toppen. Amplituden motsvarar ljudstyrka eller ljusstyrka.' },
        { label: '5. Undersök reflektionen', text: 'Jämför infallsvinkel och reflektionsvinkel mot en yta. Vinklarna mäts mot normalen och är lika stora.' },
        { label: '6. Bedöm hörbarheten', text: 'Jämför frekvensen med det hörbara området och ljudnivån med skadliga nivåer. Bedömningen ska bygga på både frekvens och amplitud.' },
      ],
      note: 'Vågor transporterar energi men inte materia. Partiklarna i luften svänger kring sitt jämviktsläge medan vågen rör sig framåt genom mediet.',
    },
    model: {
      title: 'Modell: vågens storheter',
      formula: 'v = f · λ        T = 1 / f        L = 20 · lg(p / p₀)',
      symbols: [
        { symbol: 'v', meaning: 'utbredningshastighet i meter per sekund, cirka 340 i luft' },
        { symbol: 'f', meaning: 'frekvens i hertz, antal svängningar per sekund' },
        { symbol: 'λ', meaning: 'våglängd i meter, avståndet mellan två lika punkter' },
        { symbol: 'L', meaning: 'ljudnivå i decibel, en logaritmisk skala för ljudstyrka' },
      ],
      note: 'Decibelskalan är logaritmisk: en ökning med tio decibel motsvarar ungefär en fördubbling av den upplevda ljudstyrkan men tio gånger högre ljudintensitet.',
    },
    misconceptions: [
      { myth: 'Ljud kan färdas genom rymdens vakuum.', correction: 'Ljud behöver ett medium med partiklar för att fortplanta sig. I vakuum finns inga partiklar och därför inget ljud.' },
      { myth: 'Högre tonhöjd betyder starkare ljud.', correction: 'Tonhöjd bestäms av frekvensen, medan styrkan bestäms av amplituden. En ljus ton kan vara svag och en dov ton stark.' },
      { myth: 'Ljudet går snabbare i luft än i vatten.', correction: 'Ljud fortplantar sig snabbare i vatten och stål än i luft, eftersom partiklarna sitter tätare och överför svängningen effektivare.' },
      { myth: 'Ekot beror på att ljudet böjs av.', correction: 'Eko uppstår när ljudet reflekteras mot en yta och kommer tillbaka. Fördröjningen beror på avståndet till ytan.' },
    ],

    pitfall: {
      myth: 'Att ljud går snabbast i luft och att decibelskalan är linjär.' ,
      correction: 'Ljud går snabbare i vatten och stål än i luft, och decibel är en logaritmisk skala.' ,
    },
    inquiry: 'Mät ljudhastigheten med två mikrofoner eller genom att mäta eko i ett rör och jämför med tabellvärde.' ,
    assessment: 'Du visar att du kan området när du kan beskriva vågegenskaper och ljudets utbredning.' ,
  },

  'Ljus: reflektion och brytning': {
    figures: ['brytning'],
    intro: [
      'Ljus utbreder sig rätlinjigt, reflekteras mot ytor och bryts när det går mellan material. Dessa egenskaper förklarar speglar, linser och optiska instrument.' ,
      'I det här kapitlet lär du dig reflektionslagen, brytningslagen på enkel nivå och totalreflektion.' ,
    ],
    parts: [
      {
        heading: 'Reflektion',
        paragraphs: [
          'Vid reflektion är infallsvinkeln lika stor som reflektionsvinkeln, mätt mot normalen. I en plan spegel blir bilden virtuell, lika stor som föremålet och lika långt bakom spegeln som föremålet är framför.' ,
          'På en ojämn yta sprids ljuset åt olika håll, vilket ger diffus reflektion. Därför ser vi ytan men ingen spegelbild. Reflexer på våt asfalt och i fönster är exempel på reflektion i vardagen.' ,
          'Vid reflektion kastas ljuset tillbaka från en yta, och reflektionsvinkeln är lika stor som infallsvinkeln. Vinklarna mäts mot normalen i infallspunkten.',
          'En spegel ger en bild som ligger lika långt bakom spegeln som föremålet ligger framför. Bilden är skenbar, eftersom ljuset inte faktiskt kommer från den punkten.',
          'Matt yta ger diffus reflektion, där ljuset sprids åt olika håll. Därför syns ingen bild i en vägg men väl i en spegel.',
          'Periskop och backspegel utnyttjar reflektion för att ändra ljusets riktning. I periskopet reflekteras ljuset två gånger för att nå ögat.',
        ],
      },
      {
        heading: 'Brytning',
        paragraphs: [
          'När ljus går från luft till vatten eller glas ändras hastigheten och ljuset böjs mot normalen. Från tätare till tunnare medium böjs det bort från normalen. Brytningsindex anger hur mycket ljuset bromsas i ett material.' ,
          'Brytning förklarar varför en pinne i vatten ser bruten ut och varför en fisk syns på fel plats. Regnbågen uppstår när vattendroppar bryter och reflekterar solljuset, och olika färger bryts olika mycket.' ,
          'Brytning sker när ljuset går från ett medium till ett annat och hastigheten ändras. Strålen böjs mot normalen när den går in i ett optiskt tätare medium.',
          'Brytningsindex anger hur mycket långsammare ljuset går i mediet jämfört med vakuum. Vatten har ungefär 1,33 och glas omkring 1,5.',
          'Brytningen förklarar varför en pinne i vattnet ser bruten ut och varför en pool verkar grundare än den är. Ögat förlänger den brutna strålen rakt bakåt.',
          'Olika färger har olika brytningsindex och bryts därför olika mycket. Det ger upphov till regnbågen och till att vitt ljus delas i ett prisma.',
        ],
      },
      {
        heading: 'Totalreflektion och fiberoptik',
        paragraphs: [
          'Vid en viss infallsvinkel kan ljuset inte längre lämna ett tätare medium utan reflekteras helt. Det kallas totalreflektion och inträffar bara när ljuset går mot ett tunnare medium.' ,
          'Totalreflektion används i fiberoptik, där ljuset studsar längs fibern och kan transportera stora mängder data. Samma princip gör att diamanter glittrar och att ljuset fångas i en vattenstråle.' ,
          'Totalreflektion uppstår när ljuset går mot ett tunnare medium i en vinkel större än gränsvinkeln. Då reflekteras allt ljus och ingen bruten stråle bildas.',
          'För vatten mot luft är gränsvinkeln ungefär 49 grader. Därför syns reflektionen av himlen i vattenytan vid en flack vinkel.',
          'Fiberoptik bygger på totalreflektion: ljuset studsar fram inuti en tunn fiber med högre brytningsindex än omgivningen. Därmed kan signaler färdas långt med små förluster.',
          'Samma princip används i medicinska endoskop och i sensorer. Fibrerna är böjliga, vilket gör att ljuset kan följa en krokig väg.',
        ],
      },
    ],
    concepts: [
      { term: 'reflektionslagen', text: 'Infallsvinkeln är lika stor som reflektionsvinkeln, mätt mot normalen.' },
      { term: 'brytning', text: 'När ljus ändrar riktning på grund av ändrad hastighet i ett annat material.' },
      { term: 'brytningsindex', text: 'Ett mått på hur mycket ljusets hastighet minskar i ett material.' },
      { term: 'totalreflektion', text: 'När ljus inte kan lämna ett tätare medium utan reflekteras helt.' },
      { term: 'virtuell bild', text: 'En bild som inte kan fångas på en skärm, som i en plan spegel.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök reflektion',
      steps: [
        { label: '1. Ställ upp', text: 'Rikta en ljusstråle mot en spegel med en vinkelskiva.' },
        { label: '2. Variera vinkel', text: 'Ändra infallsvinkeln och mät reflektionsvinkeln.' },
        { label: '3. Jämför', text: 'Vinklarna är lika stora vid varje mätning.' },
        { label: '4. Byt yta', text: 'Upprepa mot matt papper och se att ljuset sprids.' },
        { label: '5. Slutsats', text: 'Slät yta ger spegelbild, ojämn ger diffus reflektion.' },
      ],
    },
    connections: [
      'Reflektion och brytning knyter ihop ljus med optik och kommunikation.' ,
      'Kapitlet förbereder arbetet med linser och avbildning.' ,
    ],
    summary: [
      'Reflektionslagen säger att infallsvinkel och reflektionsvinkel är lika. Släta ytor ger spegelbild, ojämna ger diffus reflektion.' ,
      'Brytning beror på ändrad ljushastighet, och totalreflektion används i fiberoptik.' ,
    ],
    exam: [
      'Kunna formulera reflektionslagen.' ,
      'Kunna förklara skillnaden mellan spegelreflektion och diffus reflektion.' ,
      'Kunna förklara varför ljus bryts.' ,
      'Kunna förklara vad brytningsindex är.' ,
      'Kunna förklara totalreflektion och ge ett användningsområde.' ,
      'Kunna förklara hur en regnbåge uppstår.' ,
    ],
    process: {
      title: 'Följ en ljusstråle genom reflektion och brytning',
      steps: [
        { label: '1. Rita normalen', text: 'Dra en linje vinkelrät mot ytan i infallspunkten. Alla vinklar mäts mot normalen, inte mot ytan.' },
        { label: '2. Mät infallsvinkeln', text: 'Mät vinkeln mellan den inkommande strålen och normalen. Den kallas infallsvinkel i.' },
        { label: '3. Bestäm reflektionsvinkeln', text: 'Vid reflektion är reflektionsvinkeln lika stor som infallsvinkeln. Strålen ligger i samma plan som normalen.' },
        { label: '4. Jämför mediernas täthet', text: 'Avgör om ljuset går från ett optiskt tätare till ett tunnare medium eller tvärtom. Det avgör åt vilket håll strålen böjs.' },
        { label: '5. Beräkna brytningen', text: 'Använd brytningslagen med brytningsindex för de båda medierna. Ljuset böjs mot normalen när det går in i ett tätare medium.' },
        { label: '6. Kontrollera totalreflektion', text: 'Om vinkeln överstiger gränsvinkeln vid färd mot tunnare medium reflekteras allt ljus. Då finns ingen bruten stråle kvar.' },
      ],
      note: 'Ljusets hastighet är lägre i ett optiskt tätare medium, vilket är orsaken till brytningen. I vakuum är hastigheten som störst och brytningsindex därför exakt ett.',
    },
    model: {
      title: 'Modell: reflektion och brytning',
      formula: 'i = r        n₁ · sin i = n₂ · sin b',
      symbols: [
        { symbol: 'i', meaning: 'infallsvinkel mot normalen' },
        { symbol: 'r', meaning: 'reflektionsvinkel mot normalen, lika stor som infallsvinkeln' },
        { symbol: 'n', meaning: 'brytningsindex, som anger hur mycket ljusets fart sänks i mediet' },
        { symbol: 'gränsvinkel', meaning: 'den infallsvinkel där totalreflektion börjar' },
      ],
      note: 'Brytningsindex för luft är ungefär 1,0 och för vatten 1,33. Ju större skillnad mellan medierna, desto starkare böjs strålen.',
    },
    misconceptions: [
      { myth: 'Reflektionsvinkeln mäts mot ytan.', correction: 'Vinklarna mäts alltid mot normalen, alltså den linje som är vinkelrät mot ytan. Mäts de mot ytan blir sambandet fel.' },
      { myth: 'Ljuset böjs alltid mot normalen vid en gränsyta.', correction: 'Ljuset böjs mot normalen när det går in i ett tätare medium och bort från normalen när det går ut i ett tunnare.' },
      { myth: 'Brytning beror på att ljuset ändrar färg.', correction: 'Brytning beror på att ljusets hastighet ändras mellan medierna. Färgändringen vid prisma är en följd av att olika färger bryts olika mycket.' },
      { myth: 'Totalreflektion kan ske vid alla infallsvinklar.', correction: 'Totalreflektion kräver att ljuset går mot ett tunnare medium och att infallsvinkeln överstiger gränsvinkeln.' },
    ],

    pitfall: {
      myth: 'Att ljus alltid går rakt igenom vatten och att totalreflektion kan ske från tunnare till tätare medium.' ,
      correction: 'Ljus bryts vid gränsytan, och totalreflektion sker bara när ljuset går från tätare till tunnare medium.' ,
    },
    inquiry: 'Mät infalls- och reflektionsvinklar mot en spegel och undersök brytning i ett glas vatten.' ,
    assessment: 'Du visar att du kan området när du kan förklara reflektion, brytning och totalreflektion.' ,
  },

  'Optik och avbildning': {
    figures: ['linsavbildning'],
    intro: [
      'Linser kan samla eller sprida ljus och används i ögat, kameran och glasögon. Bildens läge och storlek beror på föremålets avstånd och linsens brännvidd.' ,
      'I det här kapitlet lär du dig hur en bild bildas och hur synfel korrigeras.' ,
    ],
    parts: [
      {
        heading: 'Linsformeln',
        paragraphs: [
          'För en tunn lins gäller 1/f = 1/a + 1/b, där f är brännvidd, a föremålsavstånd och b bildavstånd. Förstoringen ges av m = b/a. Formeln gäller med teckenkonventioner som kan variera mellan läroböcker.' ,
          'Är föremålet längre bort än dubbla brännvidden blir bilden mindre och upp-och-nedvänd. Är det inom brännvidden blir bilden virtuell och förstorad, som i en lupp.' ,
          'Linsformeln knyter ihop brännvidd, föremålsavstånd och bildavstånd: 1/f = 1/a + 1/b. Med den kan bildens läge beräknas utan att rita strålar.',
          'Förstoringen beräknas som kvoten mellan bildavstånd och föremålsavstånd. Är bilden längre bort än föremålet blir den förstorad.',
          'En samlingslins ger en verklig och inverterad bild när föremålet ligger längre bort än brännvidden. Är föremålet närmare linsen blir bilden skenbar och upprätt.',
          'En spridningslins ger alltid en förminskad och skenbar bild. Därför används den i glasögon för närsynta.',
          'Linsformeln kopplar avståndet till föremålet, avståndet till bilden och linsens brännvidd. För en tunn lins gäller att summan av de båda avståndens inverterade värden är lika med brännviddens inverterade värde.',
          'Förstoringen anger hur många gånger bilden är större än föremålet. Den beräknas som kvoten mellan bildavstånd och föremålsavstånd.',
        ],
      },
      {
        heading: 'Ögat och synfel',
        paragraphs: [
          'Ögat har en lins som ändrar form för att fokusera på olika avstånd. Bilden bildas på näthinnan och skickas som nervsignaler till hjärnan. Pupillen reglerar ljusmängden och iris styr pupillens storlek.' ,
          'Närsynthet innebär att bilden hamnar framför näthinnan och korrigeras med konkav lins. Översynthet innebär att bilden hamnar bakom näthinnan och korrigeras med konvex lins. Ålderssynthet beror på att linsen blir stelare.' ,
          'Ögat fungerar som en kamera: linsen samlar ljuset på näthinnan, där bilden bildas. Muskler ändrar linsens form så att bilden blir skarp på olika avstånd.',
          'Närsynthet innebär att bilden hamnar framför näthinnan, vilket gör att avlägsna föremål blir oskarpa. En spridningslins flyttar bilden bakåt.',
          'Översynthet innebär att bilden skulle hamna bakom näthinnan, vilket gör närseendet svårt. Då behövs en samlingslins.',
          'Synskärpan mäts med en tavla på bestämt avstånd. Resultatet anges som ett förhållande, där 1,0 motsvarar normal synskärpa.',
        ],
      },
      {
        heading: 'Kamera och teleskop',
        paragraphs: [
          'I en kamera ersätts näthinnan av en sensor och fokusering sker genom att ändra avståndet mellan lins och sensor. Bländaren reglerar ljusmängden och påverkar skärpedjupet.' ,
          'Teleskop samlar ljus från avlägsna objekt och förstorar bilden. Stora speglar ger mer ljus och bättre upplösning, vilket är anledningen till att moderna teleskop är så stora. Optik är därför central i astronomi.' ,
          'I en kamera bildar objektivet en verklig bild på sensorn. Bländaren styr hur mycket ljus som släpps in och påverkar skärpedjupet.',
          'Skärpedjupet är det avståndsområde som avbildas skarpt. Liten bländaröppning ger större skärpedjup men kräver längre exponeringstid.',
          'Ett teleskop samlar ljus med ett stort objektiv och förstorar med ett okular. Förstoringen är kvoten mellan deras brännvidder.',
          'I astronomi är ljusinsamlingen ofta viktigare än förstoringen, eftersom avlägsna objekt är mycket ljussvaga. Därför byggs stora teleskop med vida speglar.',
        ],
      },
    ],
    concepts: [
      { term: 'brännvidd', text: 'Avståndet från en lins till brännpunkten där parallellt ljus samlas.' },
      { term: 'linsformeln', text: 'Sambandet 1/f = 1/a + 1/b för avbildning med tunn lins.' },
      { term: 'förstoring', text: 'Förhållandet mellan bildens och föremålets storlek, m = b/a.' },
      { term: 'ackommodation', text: 'Ögats förmåga att ändra linsens form för att fokusera på olika avstånd.' },
      { term: 'skärpedjup', text: 'Det avståndsintervall där bilden upplevs skarp.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna bildavstånd',
      steps: [
        { label: '1. Läs värdena', text: 'f = 10 cm och a = 30 cm.' },
        { label: '2. Använd formeln', text: '1/b = 1/f − 1/a = 1/10 − 1/30.' },
        { label: '3. Beräkna', text: '1/b = 0,0667, alltså b = 15 cm.' },
        { label: '4. Beräkna förstoring', text: 'm = 15/30 = 0,5, bilden blir halva storleken.' },
        { label: '5. Slutsats', text: 'Bilden hamnar mellan f och 2f och är upp-och-nedvänd.' },
      ],
    },
    connections: [
      'Optik knyter ihop ljus, geometri och teknik och förklarar kamera, öga och teleskop.' ,
      'Kapitlet förbereder arbetet med vågor och strålning i åk 8–9.' ,
    ],
    summary: [
      'Linsformeln beskriver bildens läge, och förstoringen anger dess storlek. Konvexa linser samlar ljus, konkava sprider.' ,
      'Ögat fokuserar med linsen, och synfel korrigeras med glasögon. Kamera och teleskop använder samma optiska principer.' ,
    ],
    exam: [
      'Kunna använda linsformeln.' ,
      'Kunna beräkna förstoring.' ,
      'Kunna förklara hur en bild bildas i en konvex lins.' ,
      'Kunna förklara hur ögat fokuserar.' ,
      'Kunna förklara korrigering av närsynthet och översynthet.' ,
      'Kunna beskriva hur en kamera fokuserar.' ,
    ],
    process: {
      title: 'Beräkna en bild med linsformeln',
      steps: [
        { label: '1. Bestäm brännvidden', text: 'Läs av linsens brännvidd eller mät avståndet där parallella strålar samlas. Brännvidden anges i meter eller centimeter.' },
        { label: '2. Mät föremålsavståndet', text: 'Mät avståndet från föremålet till linsen. Avståndet måste anges i samma enhet som brännvidden.' },
        { label: '3. Sätt in i linsformeln', text: 'Använd 1/f = 1/a + 1/b och lös ut bildavståndet b. Räkna med bråk eller gemensam nämnare.' },
        { label: '4. Beräkna förstoringen', text: 'Dela bildavståndet med föremålsavståndet för att få förstoringen. Ett värde över ett betyder förstorad bild.' },
        { label: '5. Bedöm bildens art', text: 'Avgör om bilden är verklig eller skenbar och om den är upprätt eller inverterad. Det följer av avstånden och linjens typ.' },
        { label: '6. Kontrollera med en strålkonstruktion', text: 'Rita två strålar genom linsen och jämför skärningspunkten med det beräknade värdet. Stämmer de båda är beräkningen rimlig.' },
      ],
      note: 'En samlingslins kan ge både verklig och skenbar bild beroende på föremålets avstånd. Är föremålet närmare linsen än brännvidden blir bilden skenbar och förstorad.',
    },
    model: {
      title: 'Modell: linsformeln och förstoring',
      formula: '1/f = 1/a + 1/b        F = b / a',
      symbols: [
        { symbol: 'f', meaning: 'brännvidd i meter, positiv för samlingslins' },
        { symbol: 'a', meaning: 'avstånd från föremål till lins' },
        { symbol: 'b', meaning: 'avstånd från lins till bild' },
        { symbol: 'F', meaning: 'förstoring, bildens höjd delat med föremålets höjd' },
      ],
      note: 'Ett negativt värde på bildavståndet betyder att bilden är skenbar och ligger på samma sida som föremålet. Då kan den inte fångas på en skärm.',
    },
    misconceptions: [
      { myth: 'En lins förstorar alltid.', correction: 'En samlingslins kan också förminska bilden, som i en kamera. Förstoringen beror på avstånden mellan föremål, lins och bild.' },
      { myth: 'Bilden i en spegel är verklig eftersom den syns.', correction: 'Spegelbilden är skenbar, eftersom ljuset inte kommer från bildpunkten bakom spegeln. Verkliga bilder kan fångas på en skärm.' },
      { myth: 'Närsynthet beror på att ögats lins är för svag.', correction: 'Närsynthet beror oftast på att ögongloben är för lång, så att bilden hamnar framför näthinnan. Glasögonen flyttar bilden bakåt.' },
      { myth: 'Ett teleskop förstorar genom att linsen är stor.', correction: 'Linsens storlek avgör hur mycket ljus som samlas in, medan förstoringen beror på förhållandet mellan objektivets och okularets brännvidder.' },
    ],

    pitfall: {
      myth: 'Att en lins alltid ger förstorad bild och att ögat fokuserar genom att flytta linsen.' ,
      correction: 'Bilden kan bli mindre eller större beroende på avstånd, och ögat ändrar linsens form, inte avståndet till näthinnan.' ,
    },
    inquiry: 'Mät brännvidden för en lins och undersök var en skarp bild bildas på en skärm vid olika avstånd.' ,
    assessment: 'Du visar att du kan området när du kan beräkna avbildning och förklara ögats och kamerans optik.' ,
  },

  'Tryck och Arkimedes princip': {
    figures: ['arkimedes', 'tryck-djup'],
    intro: [
      'Tryck är kraft per yta. I vätskor ökar trycket med djupet och ger en lyftkraft på föremål som är nedsänkta. Arkimedes princip säger att lyftkraften är lika stor som tyngden av den undanträngda vätskan.' ,
      'I det här kapitlet lär du dig beräkna tryck och lyftkraft och förklara varför vissa föremål flyter.' ,
    ],
    parts: [
      {
        heading: 'Tryck i vätska',
        paragraphs: [
          'Trycket på djupet h beräknas som p = ρgh, där ρ är densiteten. Trycket beror inte på kärlets form. Vid 10 m djup i vatten ökar trycket med ungefär 100 kPa, vilket är ungefär en atmosfär.' ,
          'Därför måste dykare tryckutjämna och undervattensfarkoster byggas för att tåla stora krafter. Trycket påverkar också kokpunkten, som blir högre under tryck och lägre på höjd.' ,
          'Tryck är kraft per yta och mäts i pascal. I en vätska ökar trycket med djupet eftersom vätskan ovanför trycker nedåt.',
          'Trycket beräknas som p = ρ · g · h och beror på densitet och djup, inte på behållarens form. Därför är trycket lika stort på samma djup överallt i en behållare.',
          'I vatten ökar trycket med ungefär ett kilopascal per decimeter. På tio meters djup är trycket alltså ungefär dubbelt så stort som vid ytan.',
          'Tryckskillnader används i hydrauliska system, där en liten kraft på en liten yta kan ge stor kraft på en större yta. Principen kallas Pascals princip.',
        ],
      },
      {
        heading: 'Arkimedes princip',
        paragraphs: [
          'Ett föremål i en vätska påverkas av en lyftkraft lika stor som tyngden av den undanträngda vätskan: F = ρ · V · g. Därför kan ett tungt fartyg flyta om det tränger undan tillräckligt mycket vatten.' ,
          'Ett föremål flyter om medeldensiteten är lägre än vätskans, svävar om den är lika och sjunker om den är högre. En ubåt reglerar sin densitet genom att fylla och tömma ballasttankar med vatten eller luft.' ,
          'Av Arkimedes princip följer att det är den undanträngda vätskans tyngd som avgör lyftkraften. Alltså spelar föremålets volym och vätskans densitet roll, medan föremålets egen massa inte påverkar lyftkraften.',
          'Ett föremål flyter när medeldensiteten är lägre än vätskans. Då undanträngs en volym vätska som väger lika mycket som föremålet.',
          'Ett föremål sjunker när medeldensiteten är högre än vätskans. Lyftkraften räcker då inte för att balansera tyngden.',
          'Genom att ändra volymen kan ett föremål flyta eller sjunka, som en ubåt som fyller sina tankar med vatten. Då ökar medeldensiteten och ubåten sjunker.',
        ],
      },
      {
        heading: 'Tillämpningar',
        paragraphs: [
          'Lyftkraften används i båtar, ballonger och hydrometrar. En hydrometer mäter densitet genom att flyta olika djupt i olika vätskor. I medicin används densitetsmätningar för att bedöma vätskor.' ,
          'I luft gäller samma princip, men luftens densitet är låg. En varmluftsballong flyger eftersom varm luft har lägre densitet än omgivande luft. Skillnaden i densitet ger tillräcklig lyftkraft för att lyfta ballongen.' ,
          'Fartyg är ihåliga och undantränger en stor volym vatten, vilket ger tillräcklig lyftkraft. Lasten minskar marginalen, vilket syns på djupgåendet.',
          'Flytvästar ökar volymen utan att massan ökar mycket, så medeldensiteten blir lägre än vattnets. Därför håller de en person flytande.',
          'Varmluftsballonger utnyttjar att varm luft har lägre densitet än kall. När luften i ballongen värms minskar densiteten och lyftkraften ökar.',
          'I vattenrening och fiskodling mäts densitet för att kontrollera salthalt och temperatur. Ändrad densitet påverkar både skiktning och syrehalt.',
        ],
      },
    ],
    concepts: [
      { term: 'tryck', text: 'Kraft per yta, mätt i pascal.' },
      { term: 'lyftkraft', text: 'Den uppåtriktade kraften på ett föremål i en vätska eller gas.' },
      { term: 'arkimedes princip', text: 'Lyftkraften är lika stor som tyngden av den undanträngda vätskan.' },
      { term: 'densitet', text: 'Massa per volym, mätt i kilogram per kubikmeter.' },
      { term: 'hydrometer', text: 'Ett instrument som mäter densitet genom att flyta olika djupt.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna lyftkraft',
      steps: [
        { label: '1. Bestäm volym', text: 'En kropp tränger undan 0,002 m³ vatten.' },
        { label: '2. Använd densitet', text: 'Vattnets densitet är 1000 kg/m³.' },
        { label: '3. Beräkna', text: 'F = 1000 · 0,002 · 9,8 ≈ 19,6 N.' },
        { label: '4. Jämför med tyngd', text: 'Väger kroppen 15 N flyter den, väger den 25 N sjunker den.' },
        { label: '5. Slutsats', text: 'Flytförmågan beror på förhållandet mellan lyftkraft och tyngd.' },
      ],
    },
    connections: [
      'Tryck och lyftkraft knyter ihop mekanik med vätskor och gaser och förklarar flytning.' ,
      'Kapitlet förbereder arbetet med fluiddynamik i åk 9.' ,
    ],
    summary: [
      'Trycket i en vätska ökar med djupet enligt p = ρgh. Lyftkraften enligt Arkimedes princip är lika stor som tyngden av den undanträngda vätskan.' ,
      'Ett föremål flyter om medeldensiteten är lägre än vätskans. Samma princip gäller i luft, som för ballonger.' ,
    ],
    exam: [
      'Kunna beräkna tryck i en vätska.' ,
      'Kunna formulera Arkimedes princip.' ,
      'Kunna beräkna lyftkraft.' ,
      'Kunna förklara varför ett fartyg flyter.' ,
      'Kunna förklara hur en ubåt kan sjunka och stiga.' ,
      'Kunna förklara varför en varmluftsballong flyger.' ,
    ],
    process: {
      title: 'Beräkna tryck och lyftkraft',
      steps: [
        { label: '1. Bestäm vätskans densitet', text: 'Slå upp eller mät densiteten för vätskan. Vatten har ungefär 1000 kilogram per kubikmeter.' },
        { label: '2. Bestäm djupet', text: 'Mät hur djupt under ytan punkten ligger. Trycket ökar linjärt med djupet.' },
        { label: '3. Beräkna trycket', text: 'Använd p = ρ · g · h och lägg till lufttrycket om det totala trycket efterfrågas. Enheten blir pascal.' },
        { label: '4. Bestäm den undanträngda volymen', text: 'Mät eller beräkna hur stor volym av föremålet som ligger under ytan. Det är den volym som ger lyftkraft.' },
        { label: '5. Beräkna lyftkraften', text: 'Använd F = ρ · g · V för den undanträngda volymen. Resultatet anger hur stor uppåtriktad kraft vätskan ger.' },
        { label: '6. Jämför med tyngden', text: 'Jämför lyftkraften med föremålets tyngd. Är lyftkraften större flyter föremålet, annars sjunker det.' },
      ],
      note: 'Trycket i en vätska beror bara på djupet och densiteten, inte på kärlets form. Därför är trycket lika stort på samma djup i en smal och en vid behållare.',
    },
    model: {
      title: 'Modell: tryck och lyftkraft',
      formula: 'p = F / A        p = ρ · g · h        F(lyft) = ρ · g · V',
      symbols: [
        { symbol: 'p', meaning: 'tryck i pascal, kraft per yta' },
        { symbol: 'ρ', meaning: 'densitet i kilogram per kubikmeter' },
        { symbol: 'h', meaning: 'djup under vätskeytan i meter' },
        { symbol: 'V', meaning: 'undanträngd volym i kubikmeter' },
      ],
      note: 'Lufttrycket vid havsnivån är ungefär 101 kilopascal och minskar med höjden. I vatten ökar trycket med ungefär ett kilopascal per decimeter.',
    },
    misconceptions: [
      { myth: 'Trycket beror på hur mycket vätska som finns totalt.', correction: 'Trycket beror på djupet och densiteten, inte på mängden vätska. Därför är trycket lika stort på samma djup i en smal och en vid behållare.' },
      { myth: 'Tunga föremål sjunker alltid.', correction: 'Ett tungt men stort föremål kan flyta om det undantränger tillräckligt mycket vätska. Det är förhållandet mellan densiteterna som avgör.' },
      { myth: 'Lyftkraften beror på föremålets vikt.', correction: 'Lyftkraften beror på den undanträngda vätskans tyngd, alltså volym och densitet. Föremålets egen vikt avgör bara om det flyter.' },
      { myth: 'Ett fartyg av stål kan inte flyta eftersom stål är tyngre än vatten.', correction: 'Fartyget är ihåligt och undantränger en stor volym vatten. Den undanträngda vattnets tyngd är större än fartygets tyngd, så det flyter.' },
    ],

    pitfall: {
      myth: 'Att tunga föremål alltid sjunker och att lyftkraften beror på föremålets vikt.' ,
      correction: 'Flytning beror på densitet, inte på vikt ensam. Lyftkraften beror på undanträngd volym och vätskans densitet.' ,
    },
    inquiry: 'Mät lyftkraften på ett föremål i vatten med dynamometer och jämför med beräknad lyftkraft.' ,
    assessment: 'Du visar att du kan området när du kan beräkna tryck och lyftkraft och förklara flytning.' ,
  },

  'Energikällor och energisystem': {
    figures: ['energikallor'],
    intro: [
      'Energisystemet omfattar produktion, distribution och användning av energi. Energikällor delas in i förnybara och icke-förnybara, och varje teknik har fördelar, begränsningar och miljöpåverkan.' ,
      'I det här kapitlet lär du dig jämföra energikällor systematiskt och förklara utmaningarna i omställningen.' ,
    ],
    parts: [
      {
        heading: 'Produktionstekniker',
        paragraphs: [
          'Vattenkraft ger reglerbar el men påverkar vattendrag. Vindkraft ger mycket el men varierar med vädret. Solceller ger el på dagen och har hög kostnad per installerad effekt men sjunkande pris. Biokraft ger reglerbar el men konkurrerar om mark.' ,
          'Kärnkraft ger stor och stabil produktion utan koldioxid men kräver slutförvaring och har höga investeringskostnader. Fossila kraftverk är reglerbara men släpper ut koldioxid. Därför kombineras olika källor i ett system.' ,
          'El produceras genom att en generator roteras av ånga, vatten eller vind. I kärnkraft och bränslekraftverk värms vatten till ånga, medan vattenkraft och vindkraft driver turbinen direkt.',
          'Solceller omvandlar ljus direkt till el utan rörliga delar. Verkningsgraden är lägre än i stora kraftverk men tekniken fungerar även i liten skala.',
          'Värmekraftverk har begränsad verkningsgrad eftersom en del energi alltid lämnar som värme. Genom kraftvärme kan värmen användas till fjärrvärme och den totala verkningsgraden öka.',
          'Vattenkraft kan snabbt regleras och används därför för att balansera variationer i elsystemet. Samtidigt påverkas vattendrag och fiskvandring av dammar.',
        ],
      },
      {
        heading: 'Distribution och lagring',
        paragraphs: [
          'Elnätet transporterar el med hög spänning för att minska förluster. Balans mellan produktion och förbrukning måste hållas hela tiden, annars påverkas frekvensen. Därför krävs snabb reglering och lagring.' ,
          'Lagring kan ske i batterier, vattenmagasin, vätgas och termisk lagring. Varje teknik har olika verkningsgrad, kapacitet och kostnad. Valet beror på om lagringen ska vara kortvarig eller säsongslagring.' ,
          'El transporteras i kraftledningar med hög spänning för att minska förlusterna. Spänningen transformeras ned i flera steg innan den når hushållen.',
          'Förluster i ledningarna beror på strömmen och resistansen. Därför är hög spänning och låg ström det effektivaste sättet att överföra energi långt.',
          'Bland de vanligaste alternativen finns batterier, pumpkraftverk och vätgas. Pumpkraft kräver två vattenmagasin på olika höjd men ger i gengäld hög verkningsgrad.',
          'Efterfrågeflexibilitet innebär att förbrukningen flyttas till tider med god tillgång. Det kan minska behovet av lagring och reglerkraft.',
        ],
      },
      {
        heading: 'Omställningens utmaningar',
        paragraphs: [
          'Omställningen kräver utbyggnad av elnät, tillståndsprocesser och ny teknik. Samtidigt måste elen räcka vid toppar och vid vindstilla perioder. Energieffektivisering minskar behovet och är ofta den billigaste åtgärden.' ,
          'Energisystem påverkar också geopolitiskt, eftersom tillgång till bränsle och teknik skapar beroenden. Därför är energifrågan både teknisk, ekonomisk och politisk, och lösningarna måste bedömas ur flera perspektiv.' ,
          'Omställningen innebär att ersätta fossila bränslen med fossilfria alternativ i elproduktion, transporter och industri. Takten begränsas av teknik, kostnad och tillstånd.',
          'Varierande produktion kräver både lagring och överföringskapacitet mellan regioner. Utan det kan överskott uppstå i en del av landet samtidigt som underskott råder i en annan.',
          'Materialbehovet ökar när elnät och batterier byggs ut. Utvinning av metaller kräver energi och kan påverka miljö och lokalsamhällen.',
          'Beslut om energisystem involverar både teknik och värderingar. Därför behövs kunskap om både fysikaliska begränsningar och samhälleliga konsekvenser.',
          'Tillståndsprövning och lokal påverkan kan göra att utbyggnaden tar längre tid än den tekniska planeringen. Därför behövs långsiktiga planer för både produktion och elnät.',
        ],
      },
    ],
    concepts: [
      { term: 'energikälla', text: 'Något som kan ge energi, som sol, vind, vatten, biomassa eller uran.' },
      { term: 'reglerbar produktion', text: 'Elproduktion som snabbt kan ökas eller minskas efter behov.' },
      { term: 'elnät', text: 'Systemet av ledningar och stationer som transporterar el.' },
      { term: 'lagring', text: 'Att spara energi för senare användning i batterier, magasin eller vätgas.' },
      { term: 'effektivisering', text: 'Att minska energibehovet för samma nytta.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två kraftslag',
      steps: [
        { label: '1. Välj kriterier', text: 'Utsläpp, reglerbarhet, kostnad och markpåverkan.' },
        { label: '2. Jämför vindkraft', text: 'Låga utsläpp, variabel produktion, viss landskapspåverkan.' },
        { label: '3. Jämför vattenkraft', text: 'Låga utsläpp, reglerbar, påverkar vattendrag.' },
        { label: '4. Väg samman', text: 'Kombination ger både reglerbarhet och förnybarhet.' },
        { label: '5. Slutsats', text: 'Ingen källa är bäst i allt, systemet behöver mångfald.' },
      ],
    },
    connections: [
      'Energisystem knyter ihop fysik, teknik och samhällsfrågor och förbereder arbetet med klimat.' ,
      'Kapitlet används när elever värderar energipolitiska påståenden.' ,
    ],
    summary: [
      'Energikällor har olika egenskaper vad gäller reglerbarhet, utsläpp och kostnad. Ett robust system kombinerar flera källor och lagring.' ,
      'Distribution kräver balans mellan produktion och förbrukning, och effektivisering minskar behovet av ny produktion.' ,
    ],
    exam: [
      'Kunna skilja på förnybara och icke-förnybara energikällor.' ,
      'Kunna ge två fördelar och två nackdelar per kraftslag.' ,
      'Kunna förklara varför elnätet använder hög spänning.' ,
      'Kunna beskriva tre lagringsmetoder.' ,
      'Kunna förklara varför produktionsbalans krävs.' ,
      'Kunna resonera om omställningens utmaningar.' ,
    ],
    process: {
      title: 'Jämför två energikällor ur systemperspektiv',
      steps: [
        { label: '1. Bestäm energikällan', text: 'Ta reda på om källan är förnybar eller ändlig och vilken energiform den ursprungligen kommer från. Sol, vind och vatten är indirekt solenergi.' },
        { label: '2. Beskriv omvandlingen', text: 'Följ kedjan från källa till el eller värme. Varje steg har förluster som ska räknas in.' },
        { label: '3. Bedöm effekten över tid', text: 'Jämför hur mycket effekt som kan levereras och hur jämnt det sker. Vind och sol varierar, medan kärnkraft ger jämn effekt.' },
        { label: '4. Beräkna verkningsgraden', text: 'Dela nyttig energi med tillförd energi för hela kedjan. Kraftverk med ångprocess har begränsad verkningsgrad.' },
        { label: '5. Bedöm miljöpåverkan', text: 'Väg in utsläpp, markanvändning och avfall under hela livscykeln. Även förnybara källor har påverkan vid tillverkning.' },
        { label: '6. Jämför systemnytta', text: 'Väg samman tillgänglighet, kostnad och stabilitet. Ett elsystem behöver både produktion och reglerförmåga.' },
      ],
      note: 'Energikällor beskrivs ofta som förnybara eller icke-förnybara. Förnybar betyder att tillförseln förnyas inom rimlig tid, inte att användningen är utan påverkan.',
    },
    model: {
      title: 'Modell: energikedja och verkningsgrad',
      formula: 'E = P · t        η = E(nyttig) / E(tillförd)',
      symbols: [
        { symbol: 'P', meaning: 'effekt i watt, energi per sekund' },
        { symbol: 't', meaning: 'tid i sekunder eller timmar' },
        { symbol: 'η', meaning: 'verkningsgrad för hela kedjan från källa till användning' },
        { symbol: 'reglerkraft', meaning: 'produktion som snabbt kan ökas eller minskas för att balansera systemet' },
      ],
      note: 'Elsystemet måste hela tiden balansera produktion och förbrukning. Därför värderas reglerkraft högt, även om den inte ger mest energi per krona.',
    },
    misconceptions: [
      { myth: 'Förnybar energi är helt utan miljöpåverkan.', correction: 'Även solceller, vindkraftverk och vattenkraft har påverkan vid tillverkning, installation och avfallshantering. Påverkan är annan, inte obefintlig.' },
      { myth: 'Ett kraftverk kan omvandla all bränsleenergi till el.', correction: 'En stor del av energin lämnar kraftverket som värme i kylvattnet. Därför ligger verkningsgraden typiskt mellan trettio och sextio procent.' },
      { myth: 'El kan lagras i ledningarna.', correction: 'Ledningarna transporterar el men lagrar den inte i någon betydande mängd. Lagring kräver batterier, pumpkraft eller andra system.' },
      { myth: 'Vindkraft fungerar bara när det blåser mycket.', correction: 'Vindkraftverk producerar även vid måttlig vind, men stängs av vid storm för att skydda utrustningen. Produktionen varierar därför över tid.' },
    ],

    pitfall: {
      myth: 'Att en energikälla kan vara helt utan påverkan och att lagring löser alla balansproblem.' ,
      correction: 'Alla energikällor har någon påverkan, och lagring har förluster och begränsad kapacitet.' ,
    },
    inquiry: 'Jämför tre kraftslag utifrån fyra kriterier och föreslå en rimlig mix för ett område.' ,
    assessment: 'Du visar att du kan området när du kan jämföra energikällor och resonera om energisystemets utmaningar.' ,
  },

  'Gravitation och rymdfysik': {
    figures: ['gravitationskraft'],
    intro: [
      'Gravitationen är den svagaste av de fyra fundamentala krafterna men verkar överallt och över stora avstånd. Den håller planeter i bana, styr stjärnors rörelse och formar galaxer.' ,
      'I det här kapitlet lär du dig Newtons gravitationslag på begreppsnivå och hur omloppsbanor och tyngdlöshet förklaras.' ,
    ],
    parts: [
      {
        heading: 'Gravitationslagen',
        paragraphs: [
          'Gravitationskraften mellan två massor är proportionell mot massorna och omvänt proportionell mot kvadraten på avståndet. Därför avtar kraften snabbt med avståndet men når aldrig noll.' ,
          'På jordens yta ger gravitationen tyngdaccelerationen cirka 9,8 m/s². På månen är den ungefär en sjättedel, och på Jupiter mer än dubbelt så stor som på jorden. Det påverkar allt från hopphöjd till rymdfarkosters konstruktion.' ,
          'Gravitationslagen säger att två massor drar på varandra med en kraft som är proportionell mot båda massorna och omvänt proportionell mot kvadraten på avståndet.',
          'Gravitationskonstanten G är mycket liten, vilket gör att kraften mellan vardagliga föremål är försumbar. Mellan himlakroppar blir massorna så stora att kraften dominerar.',
          'Tyngdkraften vid jordytan är ett specialfall av gravitationslagen. Tyngdaccelerationen beror på jordens massa och avståndet till jordens centrum.',
          'Gravitationen håller planeter i banor runt solen och månen runt jorden. Samma lag förklarar både fall på jorden och rörelser i solsystemet.',
        ],
      },
      {
        heading: 'Omloppsbanor och tyngdlöshet',
        paragraphs: [
          'En satellit faller hela tiden mot jorden men rör sig så snabbt i sidled att den missar. Hastigheten och höjden bestämmer banans form. Lägre banor kräver högre hastighet och ger kortare omloppstid.' ,
          'Tyngdlöshet i en rymdstation beror inte på att gravitationen saknas, utan på att allt faller tillsammans. Astronauterna svävar eftersom de och stationen accelererar lika mycket, inte för att gravitationen är borta.' ,
          'En satellit i omloppsbana rör sig så snabbt i sidled att den ständigt missar jorden medan den faller. Gravitationskraften fungerar som centripetalkraft.',
          'Lägre bana kräver högre hastighet, medan högre bana ger längre omloppstid. Därför kretsar satelliter för kommunikation högt och för observation lågt.',
          'Tyngdlöshet uppstår i fritt fall, där allt i rymdfarkosten accelererar lika mycket. Föremål svävar eftersom de faller tillsammans med farkosten.',
          'Geostationära satelliter har en omloppstid på ett dygn och står stilla över samma punkt. Det används för TV-sändningar och väderobservation.',
        ],
      },
      {
        heading: 'Rymdfart och observationer',
        paragraphs: [
          'För att lämna jordens gravitation krävs en hög hastighet, och raketer använder stora mängder bränsle. Rymdfarkoster kan använda gravitationsslungor för att spara energi genom att passera nära en planet.' ,
          'Observationer från rymden har förändrat astronomin: teleskop utanför atmosfären ser skarpare, och sonder har besökt planeter och asteroider. Gravitationsvågor har också uppmätts och ger ny information om universum.' ,
          'För att lämna jordens gravitation krävs en hastighet på omkring elva kilometer per sekund. Därför är raketmotorer med hög effekt nödvändiga.',
          'Raketer fungerar enligt Newtons tredje lag: gaser skjuts bakåt och raketen får en kraft framåt. I vakuum spelar det ingen roll att det inte finns luft att trycka mot.',
          'Teleskop på jorden påverkas av atmosfären, som gör bilden suddig. Därför placeras rymdteleskop ovanför atmosfären.',
          'Observationer i olika våglängder ger olika information om himlakroppar. Röntgen och infrarött avslöjar fenomen som inte syns i vanligt ljus.',
        ],
      },
    ],
    concepts: [
      { term: 'gravitationslag', text: 'Kraften mellan massor är proportionell mot massorna och omvänt proportionell mot avståndet i kvadrat.' },
      { term: 'omloppsbana', text: 'En bana där ett föremål faller men rör sig tillräckligt snabbt i sidled för att missa himlakroppen.' },
      { term: 'tyngdlöshet', text: 'Tillståndet när allt faller tillsammans, som i en rymdstation i omloppsbana.' },
      { term: 'rymdfarkost', text: 'En farkost konstruerad för att färdas i rymden.' },
      { term: 'gravitationsvåg', text: 'En våg i rumtiden som uppstår vid acceleration av stora massor.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför tyngd på planeter',
      steps: [
        { label: '1. Utgå från massa', text: 'En person har massan 60 kg.' },
        { label: '2. Jordens tyngd', text: 'F = 60 · 9,8 ≈ 590 N.' },
        { label: '3. Månens tyngd', text: 'Med en sjättedel blir det cirka 100 N.' },
        { label: '4. Jupiters tyngd', text: 'Med 2,5 gånger blir det cirka 1 470 N.' },
        { label: '5. Slutsats', text: 'Massan är konstant men tyngden beror på gravitationen.' },
      ],
    },
    connections: [
      'Gravitation knyter ihop mekanik med astronomi och förklarar både fall och omloppsbanor.' ,
      'Kapitlet förbereder arbetet med rymden och universums struktur.' ,
    ],
    summary: [
      'Gravitationskraften ökar med massorna och avtar med kvadraten på avståndet. Tyngdaccelerationen varierar mellan himlakroppar.' ,
      'Omloppsbanor uppstår när ett föremål faller men rör sig i sidled. Tyngdlöshet beror på fritt fall, inte på frånvaro av gravitation.' ,
    ],
    exam: [
      'Kunna förklara gravitationslagen på begreppsnivå.' ,
      'Kunna beräkna tyngd på jorden och jämföra med månen.' ,
      'Kunna förklara varför en satellit inte faller ned.' ,
      'Kunna förklara vad tyngdlöshet beror på.' ,
      'Kunna beskriva varför raketer behöver mycket bränsle.' ,
      'Kunna ge exempel på vad rymdobservationer bidragit med.' ,
    ],
    process: {
      title: 'Beräkna en omloppsbana steg för steg',
      steps: [
        { label: '1. Bestäm massorna', text: 'Ta reda på massan hos himlakroppen och satelliten. Gravitationskraften beror på båda massorna.' },
        { label: '2. Bestäm banradien', text: 'Mät avståndet från himlakroppens centrum till satelliten. Radien räknas från centrum, inte från ytan.' },
        { label: '3. Beräkna gravitationskraften', text: 'Använd F = G · m₁ · m₂ / r² och jämför med tyngden vid ytan. Kraften avtar snabbt med avståndet.' },
        { label: '4. Sätt kraften lika med centripetalkraften', text: 'För en cirkelbana gäller att gravitationskraften är centripetalkraft. Då kan hastigheten lösas ut.' },
        { label: '5. Beräkna hastigheten', text: 'Hastigheten blir större ju närmare himlakroppen banan ligger. Låg bana kräver hög hastighet för att inte falla ned.' },
        { label: '6. Kontrollera omloppstiden', text: 'Beräkna tiden för ett varv och jämför med kända banor. Avvikelser tyder på fel i radie eller massor.' },
      ],
      note: 'En satellit i låg omloppsbana runt jorden rör sig med ungefär åtta kilometer per sekund. Det är hastigheten som gör att den hela tiden missar jorden när den faller.',
    },
    model: {
      title: 'Modell: gravitation och omloppsbana',
      formula: 'F = G · m₁ · m₂ / r²        v = √(G · M / r)',
      symbols: [
        { symbol: 'G', meaning: 'gravitationskonstanten, 6,67 · 10⁻¹¹ N·m²/kg²' },
        { symbol: 'r', meaning: 'avstånd mellan massornas centrum i meter' },
        { symbol: 'v', meaning: 'hastighet i omloppsbanan i meter per sekund' },
        { symbol: 'M', meaning: 'massan hos den centrala himlakroppen, som jorden' },
      ],
      note: 'Gravitationskraften avtar med kvadraten på avståndet. Fördubblas avståndet blir kraften en fjärdedel så stor.',
    },
    misconceptions: [
      { myth: 'Det finns ingen gravitation i rymden.', correction: 'Gravitationen finns överallt men avtar med avståndet. Astronauter svävar eftersom de faller fritt tillsammans med rymdstationen, inte för att gravitationen saknas.' },
      { myth: 'Tyngdlöshet beror på att gravitationen är noll.', correction: 'Tyngdlöshet uppstår i fritt fall, när allt omkring en faller med samma acceleration. Gravitationen finns kvar men känns inte som tyngd.' },
      { myth: 'Satelliter behöver ständigt drivas framåt.', correction: 'I vakuum finns inget luftmotstånd, så en satellit behåller sin hastighet. Mindre korrigeringar behövs för att motverka resterande luftmotstånd.' },
      { myth: 'Månen faller inte mot jorden eftersom den är för långt borta.', correction: 'Månen påverkas av jordens gravitation och faller ständigt mot jorden, men rör sig samtidigt framåt så att den missar. Det ger omloppsbanan.' },
    ],

    pitfall: {
      myth: 'Att det inte finns gravitation i rymdstationer och att en satellit svävar utan att påverkas av krafter.' ,
      correction: 'Gravitationen finns kvar i omloppsbana; tyngdlösheten beror på att station och astronauter faller tillsammans.' ,
    },
    inquiry: 'Beräkna din tyngd på tre himlakroppar och diskutera vad det skulle innebära för rörelse och idrott.' ,
    assessment: 'Du visar att du kan området när du kan förklara gravitation, omloppsbanor och tyngdlöshet.' ,
  },

  'Fysikens arbetssätt och modeller': {
    figures: ['matning-osakerhet'],
    intro: [
      'Fysik bygger på mätningar, modeller och prövning av hypoteser. En modell är en förenkling som fångar det viktigaste för en fråga, och den måste prövas mot data innan den kan användas.' ,
      'I det här kapitlet lär du dig planera undersökningar, hantera osäkerhet och granska slutsatser kritiskt.' ,
    ],
    parts: [
      {
        heading: 'Undersökningens uppbyggnad',
        paragraphs: [
          'En fråga ska vara möjlig att besvara med mätningar. Hypotesen ska vara testbar, och variablerna delas in i oberoende, beroende och konstanta. Kontrollförsök gör resultaten jämförbara och minskar risken för felaktiga slutsatser.' ,
          'Vid fältstudier kan förhållandena inte styras, och då krävs fler mätningar och noggrann dokumentation. Etiska aspekter måste beaktas, särskilt när människor eller djur ingår i studien.' ,
          'En fysikalisk undersökning börjar med en fråga som går att besvara genom mätning. Därefter formuleras en hypotes som bygger på en modell eller tidigare resultat.',
          'Vid planeringen ska bara en faktor varieras i taget, medan övriga hålls konstanta. Annars går det inte att avgöra vilken faktor som påverkade resultatet.',
          'Mätningarna ska upprepas och dokumenteras direkt. Antalet upprepningar beror på hur stor spridningen är och hur noggrant resultatet behöver vara.',
          'Slutsatsen ska svara på den ursprungliga frågan och bygga på resultatet, inte på förväntningarna. Avvikelser ska förklaras och inte tystas ned.',
        ],
      },
      {
        heading: 'Mätosäkerhet',
        paragraphs: [
          'Varje mätning har en osäkerhet som beror på instrumentets noggrannhet och på avläsningen. Slumpmässiga fel minskar med upprepade mätningar, medan systematiska fel kräver kalibrering eller ny metod.' ,
          'Medelvärde och spridning redovisas tillsammans, eftersom ett medelvärde utan spridning kan ge falsk precision. Enheter, antal mätningar och eventuella avrundningar ska anges så att resultatet kan granskas.' ,
          'Mätosäkerhet anger hur mycket ett resultat rimligen kan avvika från det sanna värdet. Den påverkas av utrustningens noggrannhet, avläsning och metod.',
          'Systematiska fel förskjuter alla värden åt samma håll, som en felkalibrerad våg. Slumpfel varierar mellan mätningarna och minskar när fler mätningar görs.',
          'Medelvärdet ger en bättre uppskattning än en enskild mätning. Spridningen mellan mätningarna används för att uppskatta osäkerheten.',
          'Resultatet avrundas till rimligt antal siffror och anges med enhet. Ett värde utan osäkerhet eller enhet är svårt att bedöma.',
        ],
      },
      {
        heading: 'Modeller och kritisk granskning',
        paragraphs: [
          'Modeller kan vara matematiska, som rörelseformler, eller fysiska, som en kretsmodell. De gör förutsägelser som kan prövas. När en förutsägelse inte stämmer måste modellen ändras eller ersättas, vilket är hur fysiken utvecklas. Historiskt har förklaringsmodeller avlöst varandra: Newtons mekanik ersatte äldre beskrivningar, och Einsteins relativitetsteori visade att Newtons modell har gränser. Denna föränderlighet är en styrka, eftersom modellerna blir allt bättre på att beskriva verkligheten.',
          'Kritisk granskning innebär att ifrågasätta metod, urval och tolkning. Man ska skilja på observation och slutsats och vara uppmärksam på om flera faktorer varierar samtidigt. Detta gäller både i skolan och i samhällsdebatten, och informationssökning samt argumentation i frågor om energi, teknik och miljö är en del av det fysikaliska arbetssättet.',
          'En modell är en förenkling av verkligheten som används för att förklara eller förutsäga. Den kan vara en bild, en formel eller ett datorsimulering.',
          'Varje modell bygger på antaganden, som att luftmotståndet försummas. Antagandena avgör inom vilka gränser modellen ger användbara svar.',
          'Kritisk granskning innebär att pröva om slutsatsen följer av mätningarna och om antagandena är rimliga. Det gäller både egna och andras resultat.',
          'Modeller utvecklas när nya mätningar visar på brister. Därför är vetenskaplig kunskap prövad och föränderlig, inte en samling fasta påståenden.',
        ],
      },
    ],
    concepts: [
      { term: 'hypotes', text: 'En testbar förklaring som kan prövas med mätningar.' },
      { term: 'variabel', text: 'En storhet som ändras eller hålls konstant i en undersökning.' },
      { term: 'systematiskt fel', text: 'Ett fel som påverkar alla mätningar åt samma håll.' },
      { term: 'medelvärde', text: 'Summan av mätvärdena delat med antalet.' },
      { term: 'modell', text: 'En förenklad beskrivning av verkligheten som används för att förklara och förutsäga.' },
    ],
    example: {
      title: 'Genomfört exempel: granska en mätning',
      steps: [
        { label: '1. Läs metoden', text: 'Hur mättes tid och sträcka?' },
        { label: '2. Bedöm instrument', text: 'Vilken noggrannhet har de?' },
        { label: '3. Kontrollera upprepningar', text: 'Gjordes flera mätningar?' },
        { label: '4. Beräkna spridning', text: 'Hur stor är variationen mellan mätningarna?' },
        { label: '5. Slutsats', text: 'Bedöm om slutsatsen är rimlig utifrån osäkerheten.' },
      ],
    },
    connections: [
      'Arbetssättet gäller alla fysikkapitel och förbereder gymnasiet.' ,
      'Kapitlet knyter ihop mätning med källkritik i samhällsdebatten.' ,
    ],
    summary: [
      'En undersökning kräver testbar hypotes, tydliga variabler och kontrollförsök. Upprepade mätningar och dokumentation ger tillförlitliga data.' ,
      'Modeller prövas mot mätningar och kan behöva ändras. Kritisk granskning skiljer observation från tolkning.' ,
    ],
    exam: [
      'Kunna formulera en testbar hypotes.' ,
      'Kunna skilja på oberoende och beroende variabel.' ,
      'Kunna förklara varför kontrollförsök behövs.' ,
      'Kunna skilja på systematiskt och slumpmässigt fel.' ,
      'Kunna redovisa medelvärde med spridning.' ,
      'Kunna granska en slutsats kritiskt.' ,
    ],
    process: {
      title: 'Genomför en fysikalisk undersökning',
      steps: [
        { label: '1. Formulera en fråga', text: 'Bestäm vad som ska undersökas och vilken storhet som ska mätas. Frågan ska gå att besvara med mätningar.' },
        { label: '2. Gör en hypotes', text: 'Förutsäg resultatet utifrån en modell eller tidigare kunskap. Hypotesen ska kunna prövas och motbevisas.' },
        { label: '3. Planera mätningarna', text: 'Välj utrustning och bestäm hur många mätningar som behövs. Variera bara en faktor i taget.' },
        { label: '4. Genomför och dokumentera', text: 'Anteckna alla värden direkt med enhet. Upprepa mätningarna för att kunna bedöma spridningen.' },
        { label: '5. Bearbeta resultatet', text: 'Beräkna medelvärde och spridning och rita graf om det är möjligt. Jämför med hypotesen.' },
        { label: '6. Dra slutsats och bedöm', text: 'Svara på frågan och redovisa osäkerheten. Diskutera felkällor och vad som kunde gjorts annorlunda.' },
      ],
      note: 'En modell är en förenkling som bara gäller inom vissa gränser. Därför ska slutsatsen alltid kopplas till vilka antaganden som gjorts.',
    },
    model: {
      title: 'Modell: mätning och modell',
      formula: 'resultat = medelvärde ± osäkerhet        modell gäller inom sitt giltighetsområde',
      symbols: [
        { symbol: 'medelvärde', meaning: 'summan av mätningarna delat med antalet mätningar' },
        { symbol: 'osäkerhet', meaning: 'hur mycket resultatet rimligen kan avvika från det sanna värdet' },
        { symbol: 'systematiskt fel', meaning: 'fel som drar alla värden åt samma håll' },
        { symbol: 'giltighetsområde', meaning: 'de förhållanden där en modell ger tillförlitliga resultat' },
      ],
      note: 'En modell kan vara användbar utan att vara sann i alla detaljer. Det avgörande är om den ger tillräckligt bra förutsägelser för det syfte den används till.',
    },
    misconceptions: [
      { myth: 'En mätning ger det exakta värdet.', correction: 'Varje mätning har en osäkerhet som beror på utrustning, avläsning och metod. Därför anges resultat med ett intervall.' },
      { myth: 'Fler decimaler gör resultatet säkrare.', correction: 'Antalet decimaler måste matcha mätningens noggrannhet. Fler siffror än underlaget medger ger ett falskt intryck av precision.' },
      { myth: 'En modell som stämmer i ett försök gäller alltid.', correction: 'Modeller har ett giltighetsområde. Utanför det kan de ge felaktiga förutsägelser, som gaslagen vid mycket högt tryck.' },
      { myth: 'Ett experiment som inte stämmer med hypotesen är misslyckat.', correction: 'Även ett resultat som motsäger hypotesen är värdefullt, eftersom det visar att modellen behöver ändras.' },
    ],

    pitfall: {
      myth: 'Att ett medelvärde är mer exakt än mätningarna och att en modell är sann när den stämmer en gång.' ,
      correction: 'Medelvärdet påverkas av mätosäkerheten, och en modell måste prövas upprepade gånger innan den accepteras.' ,
    },
    inquiry: 'Planera en undersökning av pendelns period och undersök hur längden påverkar tiden. Redovisa med osäkerhet.' ,
    assessment: 'Du visar att du kan området när du kan planera mätningar, hantera osäkerhet och granska modeller.' ,
  },
};
