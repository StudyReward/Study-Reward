// Teorikapitel för fysik i årskurs 5. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const fysik5 = {
  'Olika former av energi': {
    figures: ['energiformer'],
    intro: [
      'Energi är förmågan att utföra arbete eller åstadkomma förändring. Den finns i flera former: rörelseenergi hos en cyklist, lägesenergi hos en bok på en hylla, kemisk energi i mat och batterier, elektrisk energi i ledningar och strålningsenergi från solen.',
      'I det här kapitlet lär du dig skilja på energiformerna, förstå att energi mäts i joule och känna igen energiformer i vardagliga situationer.',
    ],
    parts: [
      {
        heading: 'Rörelseenergi och lägesenergi',
        paragraphs: [
          'Rörelseenergi har varje föremål som rör sig. Den beror på massan och hastigheten: ett tungt och snabbt föremål har mer rörelseenergi än ett lätt och långsamt. Därför blir skadorna större vid en krock i hög hastighet, och därför behöver bilar längre bromssträcka när de kör fort.',
          'Lägesenergi har ett föremål som befinner sig högt upp eller är spänt. En bok på en hylla har lägesenergi som kan bli rörelseenergi om den faller. En spänd fjäder eller ett uppdraget gummiband har också lagrad energi som kan frigöras.',
          'Rörelseenergin ökar snabbt när hastigheten ökar: en bil som kör dubbelt så fort har ungefär fyra gånger så mycket rörelseenergi. Lägesenergin beror i stället på höjden över en vald nivå och på massan. Tillsammans kallas de mekanisk energi, och i en bergochdalbana omvandlas de ständigt till varandra under färden.',
        ],
      },
      {
        heading: 'Kemisk, elektrisk och strålningsenergi',
        paragraphs: [
          'Kemisk energi finns bunden i bränslen, batterier och mat. När ett batteri driver en lampa omvandlas kemisk energi till elektrisk energi, och när kroppen använder mat omvandlas kemisk energi till rörelse och värme.',
          'Elektrisk energi transporteras i ledningar och kan lätt omvandlas till andra former. Strålningsenergi kommer från solen och andra ljuskällor och kan färdas genom rymden. Värmeenergi finns i all materia där partiklarna rör sig, och den sprids alltid från varmt till kallt.',
          'Kemisk energi finns lagrad i bindningar i mat, ved, bensin och batterier. När ämnet reagerar frigörs energin, och det är den som driver våra muskler och motorer. Elektrisk energi transporteras i ledningar och omvandlas lätt till andra former, medan strålningsenergi färdas genom rymden utan ledningar och når oss som ljus och värme.',
        ],
      },
      {
        heading: 'Energiflöde, ledning och isolering',
        paragraphs: [
          'Värmeenergi flödar alltid från ett varmare föremål till ett kallare, aldrig tvärtom av sig själv. Detta energiflöde fortsätter tills föremålen har samma temperatur. En kopp varmt te i ett kallt rum avger därför värme till luften tills teet svalnar.',
          'Energiflödet kan gå genom ledning, strömning eller strålning. Material som leder värme bra, som metall, transporterar energin snabbt, medan isolerande material som luft, ull och frigolit bromsar flödet. Därför har termosar dubbla väggar med luft emellan, och hus isoleras för att minska värmeförlusterna.',
          'Energi rör sig från platser med mycket energi till platser med mindre, och det kallas energiflöde. Material som leder värme bra, som metall, gör att energin snabbt lämnar en varm dryck, medan isolering som luft, ull och skumplast håller kvar värmen. Därför sitter handtaget på en kastrull av plast och termosar har dubbel vägg med luft emellan.',
        ],
      },
      {
        heading: 'Energi mäts i joule',
        paragraphs: [
          'Energi mäts i joule (J). En joule är en ganska liten mängd energi, ungefär den energi som krävs för att lyfta ett äpple en meter. Därför används ofta kilojoule (kJ), som är tusen joule. Matens energi anges ofta i kilojoule eller kilokalorier.',
          'Energi kan inte mätas direkt med ett enkelt instrument, utan beräknas eller mäts genom dess effekter, till exempel hur mycket vatten som värms eller hur länge en lampa lyser. Att kunna uppskatta energimängder hjälper dig att jämföra apparater och aktiviteter.',
          'Alla energiformer mäts i samma enhet, joule, vilket gör att de kan jämföras och adderas. En hiss som lyfter två personer tre våningar använder ungefär 40 000 J, medan en enda tablett socker innehåller kemisk energi i samma storleksordning. Enheten gör det möjligt att räkna på energi även när formerna ändras under vägen.',
        ],
      },
    ],
    concepts: [
      { term: 'energi', text: 'Förmågan att utföra arbete eller åstadkomma en förändring, mätt i joule.' },
      { term: 'rörelseenergi', text: 'Energin hos ett föremål i rörelse, som beror på massa och hastighet.' },
      { term: 'lägesenergi', text: 'Energi som är lagrad på grund av läge eller spänning, till exempel en bok på en hylla.' },
      { term: 'kemisk energi', text: 'Energi bunden i bränslen, batterier och mat som frigörs vid en kemisk reaktion.' },
      { term: 'strålningsenergi', text: 'Energi som färdas som strålning, till exempel ljus och värme från solen.' },
    ],
    example: {
      title: 'Genomfört exempel: följ energin i en rutschkana',
      steps: [
        { label: '1. Utgångsläge', text: 'Du sitter högst upp i rutschkanan och har lägesenergi.' },
        { label: '2. Rörelse', text: 'När du glider ned omvandlas lägesenergi till rörelseenergi.' },
        { label: '3. Friktion', text: 'En del energi blir värme på grund av friktion mot kanan.' },
        { label: '4. Stopp', text: 'När du stannar är rörelseenergin borta och har blivit värme och ljud.' },
        { label: '5. Slutsats', text: 'Energin har bytt form men inte försvunnit.' },
      ],
    },
    connections: [
      'Energiformerna återkommer i kapitlen om energiomvandlingar och energikällor, där du följer energin genom system.',
      'De knyter också ihop fysiken med biologi, där cellandningen frigör kemisk energi från mat.',
    ],
    summary: [
      'Energi finns i former som rörelseenergi, lägesenergi, kemisk energi, elektrisk energi, strålningsenergi och värmeenergi. Energi mäts i joule och kan omvandlas mellan formerna.',
      'Rörelseenergin beror på massa och hastighet, och lägesenergi är lagrad energi på grund av läge eller spänning.',
    ],
    exam: [
      'Kunna namnge sex energiformer och ge exempel på dem.',
      'Kunna förklara vad rörelseenergi beror på.',
      'Kunna förklara vad lägesenergi är och ge exempel.',
      'Kunna förklara skillnaden mellan kemisk energi och elektrisk energi.',
      'Kunna ange enheten för energi.',
      'Kunna följa en energiform genom en vardaglig situation.',
    ],
    process: {
      title: 'Följ energin i en gunga',
      steps: [
        { label: '1. Dra gungan åt sidan', text: 'När du drar gungan uppåt och åt sidan tillför du energi med din kropp. Gungan har nu lägesenergi eftersom den befinner sig högre upp än i sitt lägsta läge.' },
        { label: '2. Släpp', text: 'När du släpper omvandlas lägesenergi till rörelseenergi. Ju högre du drog gungan, desto mer lägesenergi fanns att omvandla och desto snabbare går den genom bottnen.' },
        { label: '3. Genom det lägsta läget', text: 'I det lägsta läget är rörelseenergin som störst och lägesenergin som minst. Hastigheten är högst just här, och det är därför det känns mest i magen.' },
        { label: '4. Upp på andra sidan', text: 'Rörelseenergin omvandlas tillbaka till lägesenergi när gungan stiger. Om ingen energi förlorades skulle den nå exakt samma höjd på andra sidan.' },
        { label: '5. Friktion och luftmotstånd', text: 'I verkligheten bromsas gungan av friktion i fästet och av luftmotstånd. En del av energin blir värme i omgivningen, och därför blir varje sväng lite lägre.' },
        { label: '6. Energin finns kvar', text: 'Den energi som försvann från rörelsen finns kvar som värme. Energiprincipen säger att energi aldrig försvinner, den byter bara form och plats.' },
      ],
      note: 'Rörelseenergi och lägesenergi brukar kallas mekanisk energi. När de omvandlas till varandra är summan nästan konstant i ett system utan friktion.',
    },
    model: {
      title: 'Modell: energiformer och enheten joule',
      formula: 'energi mäts i joule (J), 1 kJ = 1000 J',
      symbols: [
        { symbol: 'rörelseenergi', meaning: 'energi hos ett föremål i rörelse, beror på massa och hastighet' },
        { symbol: 'lägesenergi', meaning: 'energi som beror på höjd eller läge' },
        { symbol: 'kemisk energi', meaning: 'energi lagrad i bindningar i mat, bränsle och batterier' },
        { symbol: 'strålningsenergi', meaning: 'energi som färdas som ljus eller värmestrålning' },
        { symbol: 'J', meaning: 'joule, den gemensamma enheten för alla energiformer' },
      ],
      note: 'Ett äpple som lyfts en meter har ungefär 1 J i lägesenergi. En chokladbit kan innehålla 50 000 J kemisk energi, alltså 50 kJ.',
    },
    misconceptions: [
      { myth: 'Energi förbrukas när den används.', correction: 'Energi kan inte förbrukas, bara omvandlas. När vi säger att vi förbrukar el menar vi att energin omvandlas till ljus, ljud och värme.' },
      { myth: 'En tung bil har alltid mer rörelseenergi än en lätt cykel.', correction: 'Rörelseenergin beror både på massa och hastighet. En snabb cykel kan ha mer rörelseenergi än en mycket långsam bil.' },
      { myth: 'Energi är samma sak som kraft.', correction: 'Kraft mäts i newton och ändrar rörelse, energi mäts i joule och beskriver förmågan att utföra arbete. De hänger ihop men är olika storheter.' },
      { myth: 'Värme är inte energi.', correction: 'Värme är energi som överförs mellan föremål med olika temperatur. Värmestrålning är en form av strålningsenergi.' },
    ],

    pitfall: {
      myth: 'Att energi är något som finns i föremål och tar slut när det används.',
      correction: 'Energi är en egenskap som kan omvandlas mellan former. Den försvinner inte, men den kan bli mindre användbar, till exempel som utspädd värme.',
    },
    inquiry: 'Gör en lista på fem situationer i skolan där energi omvandlas. Ange vilken energiform som finns före och efter.',
    assessment: 'Du visar att du kan området när du kan namnge och identifiera energiformer i egna exempel och förklara vad energin beror på.',
  },

  'Energiomvandlingar': {
    figures: ['energikedja'],
    intro: [
      'Energi försvinner aldrig, den byter bara form. En lampa omvandlar elektrisk energi till ljus och värme, en cykel omvandlar muskelenergi till rörelse, och ett vattenkraftverk omvandlar lägesenergi till elektrisk energi. I det här kapitlet lär du dig följa energiomvandlingar steg för steg.',
      'Du ska också kunna förklara varför en del energi alltid blir värme och vad det betyder för verkningsgrad.',
    ],
    parts: [
      {
        heading: 'Energikedjor',
        paragraphs: [
          'En energikedja visar hur energi flyttas och omvandlas från en källa till en användning. I en ficklampa går kedjan från kemisk energi i batteriet till elektrisk energi i kretsen, vidare till ljus och värme i lampan.',
          'I ett vattenkraftverk lagras vatten högt upp med lägesenergi. När vattnet faller omvandlas lägesenergin till rörelseenergi i turbinen, som driver en generator där rörelseenergin blir elektrisk energi. Varje steg har förluster, oftast som värme.',
          'En energikedja skrivs som en följd av pilar mellan energiformer, till exempel strålning till kemisk energi till rörelse. Varje pil betyder att en omvandling sker i ett visst föremål, och kedjan kan göras hur lång som helst. Poängen är att visa att energin inte dyker upp eller försvinner utan byter form i varje steg.',
        ],
      },
      {
        heading: 'Verkningsgrad och förluster',
        paragraphs: [
          'Verkningsgraden anger hur stor del av energin som blir användbar i det vi vill åstadkomma. En gammal glödlampa omvandlar bara några procent av energin till ljus, resten blir värme. En lysdiod ger mer ljus per joule och har därför högre verkningsgrad.',
          'Förluster betyder inte att energi har försvunnit, utan att en del blivit värme som sprids till omgivningen. Friktion i rörliga delar, motstånd i ledningar och värmeavgivning är vanliga förluster. Att minska förlusterna är centralt i teknikutveckling.',
          'Verkningsgraden berättar hur stor del av energin som blir nyttig i stället för värme och ljud. En elmotor kan nå 90 procent, medan en glödlampa bara ger några procent ljus. Att jämföra verkningsgrad är därför ett sätt att välja teknik som använder mindre energi för samma nytta.',
        ],
      },
      {
        heading: 'Energins bevarande',
        paragraphs: [
          'Energiprincipen säger att energi inte kan skapas eller förstöras, bara omvandlas. I ett slutet system är den totala energin konstant. I praktiken är inget system helt slutet, eftersom värme alltid sprids till omgivningen.',
          'Att förstå bevarandet hjälper dig att kontrollera beräkningar: om en bil bromsar från en hastighet ska rörelseenergin omvandlas till värme i bromsarna, och bromsarna blir varma. Om energin inte stämmer har du missat en förlust eller ett steg i kedjan.',
          'Energiprincipen säger att energin i ett slutet system är konstant, hur många omvandlingar som än sker. I ett öppet system kan energi flöda in och ut, och då måste man räkna med både tillförd och bortförd energi. Principen används för att kontrollera beräkningar: summan före ska vara lika stor som summan efter.',
        ],
      },
    ],
    concepts: [
      { term: 'energiomvandling', text: 'När energi byter form, till exempel från elektrisk energi till ljus och värme i en lampa.' },
      { term: 'energikedja', text: 'En beskrivning av hur energi flyttas och omvandlas från källa till användning.' },
      { term: 'verkningsgrad', text: 'Hur stor del av energin som blir användbar i det avsedda ändamålet, angiven i procent.' },
      { term: 'förlust', text: 'Energi som blir värme och sprids till omgivningen i stället för att utföra det avsedda arbetet.' },
      { term: 'energiprincipen', text: 'Principen att energi inte kan skapas eller förstöras, bara omvandlas mellan former.' },
    ],
    example: {
      title: 'Genomfört exempel: följ energin i en cykeltur',
      steps: [
        { label: '1. Start', text: 'Du äter mat som ger kemisk energi.' },
        { label: '2. Muskler', text: 'Musklerna omvandlar kemisk energi till rörelseenergi.' },
        { label: '3. Backe', text: 'När du cyklar uppför lagras lägesenergi.' },
        { label: '4. Nedför', text: 'Lägesenergin blir rörelseenergi igen.' },
        { label: '5. Broms', text: 'När du bromsar blir rörelseenergin värme i bromsarna och händerna känns varma.' },
      ],
    },
    connections: [
      'Energiomvandlingar knyter ihop alla fysikkapitel och förklarar varför apparater blir varma och varför energisparande spelar roll.',
      'Kapitlet förbereder arbetet med effekt, arbete och energiberäkningar i högre årskurser.',
    ],
    summary: [
      'Energi omvandlas i kedjor från källa till användning, och en del blir alltid värme. Verkningsgraden anger hur stor del som blir användbar.',
      'Energiprincipen säger att energi inte kan skapas eller förstöras, bara omvandlas, vilket gör att energin i ett slutet system är konstant.',
    ],
    exam: [
      'Kunna beskriva en energikedja i tre steg.',
      'Kunna förklara vad verkningsgrad innebär.',
      'Kunna ge exempel på förluster i en apparat.',
      'Kunna förklara energiprincipen med egna ord.',
      'Kunna förklara varför bromsar blir varma.',
      'Kunna jämföra två apparaters verkningsgrad.',
    ],
    process: {
      title: 'En energikedja från sol till smörgås',
      steps: [
        { label: '1. Solen strålar', text: 'Solen sänder ut strålningsenergi som når jorden. En liten del av den träffar växternas blad och tas upp av klorofyllet.' },
        { label: '2. Växten lagrar energi', text: 'I fotosyntesen omvandlas strålningsenergi till kemisk energi i socker. Energin lagras i bindningarna mellan atomerna i sockermolekylen.' },
        { label: '3. Vi äter växten', text: 'När vi äter bröd tar kroppen upp sockret och stärkelsen. Den kemiska energin finns nu i maten i vår mage i stället för i växten.' },
        { label: '4. Kroppen omvandlar', text: 'I cellandningen omvandlas den kemiska energin till rörelseenergi i muskler och till värme. En del blir också kemisk energi i nya ämnen som kroppen bygger.' },
        { label: '5. Energin går vidare', text: 'Värmen från kroppen värmer luften i rummet. Energin har nu lämnat vår kropp och finns som rörelseenergi hos luftmolekylerna.' },
        { label: '6. Läs kedjan baklänges', text: 'Varje steg i kedjan kan beskrivas som energi in, omvandling och energi ut. Nyttig energi är den del som gör det vi vill, resten blir oftast värme.' },
      ],
      note: 'En energikedja visar bara energins väg, inte hur mycket som finns kvar. För att bedöma det behövs verkningsgraden.',
    },
    model: {
      title: 'Modell: verkningsgrad',
      formula: 'verkningsgrad = nyttig energi / tillförd energi',
      symbols: [
        { symbol: 'tillförd energi', meaning: 'energi som systemet får, till exempel el eller bränsle' },
        { symbol: 'nyttig energi', meaning: 'den del som utför det önskade arbetet, till exempel ljus' },
        { symbol: 'förlust', meaning: 'energi som blir värme eller ljud utan att göra nytta' },
        { symbol: 'η (verkningsgrad)', meaning: 'förhållandet mellan nyttig och tillförd energi, ofta i procent' },
      ],
      note: 'En glödlampa omvandlar bara cirka 5 procent av elen till ljus, resten blir värme. En LED-lampa når 30 till 50 procent, och därför behövs mindre el för samma ljus.',
    },
    misconceptions: [
      { myth: 'En maskin med hög effekt har alltid hög verkningsgrad.', correction: 'Effekt anger hur snabbt energi används, verkningsgrad hur stor del som blir nyttig. En stark motor kan slösa bort en stor del av energin som värme.' },
      { myth: 'Förluster betyder att energi har förstörts.', correction: 'Förlusterna finns kvar som värme och ljud i omgivningen. De kallas förluster bara för att de inte gör det arbete vi ville.' },
      { myth: 'Energikedjan slutar när apparaten stängs av.', correction: 'Energin fortsätter som värme i rummet och sprids vidare. Kedjan tar aldrig slut, den lämnar bara systemet vi tittar på.' },
      { myth: 'Verkningsgrad kan bli 100 procent i en bilmotor.', correction: 'En bilmotor förlorar mycket energi som värme i avgaser och kylsystem. Verkningsgraden ligger typiskt kring 30 till 40 procent.' },
    ],

    pitfall: {
      myth: 'Att energi förbrukas och försvinner när en apparat används.',
      correction: 'Energin omvandlas till andra former, ofta värme, och finns kvar. Det som tar slut är den användbara formen av energi.',
    },
    inquiry: 'Jämför en glödlampa och en lysdiod med samma ljusstyrka. Känn på dem efter några minuter och förklara skillnaden i värme med verkningsgrad.',
    assessment: 'Du visar att du kan området när du kan följa en energikedja, förklara förluster och använda energiprincipen.',
  },

  'Energikällor och energianvändning': {
    figures: ['energikallor'],
    intro: [
      'Energikällor delas in i förnybara och icke-förnybara. Sol, vind, vatten och biomassa förnyas hela tiden, medan kol, olja, naturgas och uran är ändliga. I det här kapitlet lär du dig hur energi produceras och används i samhället och vad valet av energikälla får för konsekvenser.',
      'Du ska också kunna resonera om energisparande och om skillnaden mellan effekt och energi.',
    ],
    parts: [
      {
        heading: 'Förnybara energikällor',
        paragraphs: [
          'Solen är den ursprungliga källan till nästan all förnybar energi. Solceller omvandlar strålningsenergi direkt till elektrisk energi. Vindkraftverk använder vindens rörelseenergi, och vattenkraft använder vattnets lägesenergi. Biomassa från skog och jordbruk kan förbrännas eller omvandlas till biogas.',
          'Förnybara källor förnyas hela tiden, men de är inte utan påverkan. Vindkraftverk kan påverka landskap och fåglar, vattenkraft kan hindra fiskars vandring, och biobränslen kräver mark och vatten. Därför behöver även förnybar energi planeras med hänsyn till miljön.',
          'Sol, vind, vatten och bioenergi fylls på hela tiden och tar inte slut i mänsklig tidshorisont. De ger lite utsläpp när elen produceras, men tillverkningen av solpaneler och vindkraftverk kräver energi och material. Eftersom sol och vind varierar behövs lagring, till exempel batterier eller vattenmagasin, för att elen ska räcka när produktionen är låg.',
        ],
      },
      {
        heading: 'Icke-förnybara energikällor',
        paragraphs: [
          'Kol, olja och naturgas är fossila bränslen som bildats under miljoner år av döda organismer. De är ändliga och frigör koldioxid vid förbränning, vilket bidrar till växthuseffekten. Uran används i kärnkraft och är också ändligt, men ger inga koldioxidutsläpp vid drift.',
          'Kärnkraft har andra risker och kräver säker slutförvaring av använt bränsle. Fossila bränslen ger också luftföroreningar som påverkar hälsan. Därför är energiomställningen en av de stora samhällsfrågorna.',
          'Kol, olja, naturgas och uran bildas under miljontals år och tar därför slut när de används. Fossila bränslen ger koldioxid som bidrar till växthuseffekten, medan kärnkraft ger mycket liten klimatpåverkan men lämnar radioaktivt avfall. Alla icke-förnybara källor har alltså nackdelar som måste vägas mot deras fördelar.',
        ],
      },
      {
        heading: 'Energianvändning och effekt',
        paragraphs: [
          'Energi mäts i joule, men i hemmet används ofta kilowattimmar (kWh). En kilowattimme är den energi en apparat med effekten 1 kilowatt använder på en timme. Effekt mäts i watt och anger hur snabbt energi används eller omvandlas.',
          'Att spara energi handlar om att minska effekten, tiden eller förlusterna. Att släcka lampor, sänka temperaturen, isolera huset och välja effektiva apparater minskar energianvändningen. Samtidigt behöver samhället bygga ut förnybar produktion och lagra energi för tider utan sol och vind.',
          'Hur mycket energi en apparat använder beror på effekten och på tiden den är igång. En motorvärmare på 2000 W i en timme använder mer energi än en lampa på 10 W i en vecka. Därför är det ofta effektivare att byta ut apparater som står på länge än att ändra sina vanor marginellt.',
        ],
      },
    ],
    concepts: [
      { term: 'energikälla', text: 'Något som kan ge energi, till exempel sol, vind, vatten, kol eller uran.' },
      { term: 'förnybar', text: 'En energikälla som förnyas hela tiden, till exempel sol, vind och biomassa.' },
      { term: 'fossilt bränsle', text: 'Kol, olja eller naturgas som bildats under miljoner år och som släpper ut koldioxid vid förbränning.' },
      { term: 'effekt', text: 'Hur snabbt energi används eller omvandlas, mätt i watt.' },
      { term: 'kilowattimme', text: 'En energienhet som motsvarar effekten 1 kilowatt under en timme.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna energianvändning',
      steps: [
        { label: '1. Läs effekten', text: 'En lampa har effekten 10 W, alltså 0,01 kW.' },
        { label: '2. Läs tiden', text: 'Lampan är tänd 5 timmar per dag.' },
        { label: '3. Beräkna', text: 'Energi = effekt · tid = 0,01 kW · 5 h = 0,05 kWh per dag.' },
        { label: '4. Jämför', text: 'En gammal lampa på 40 W använder 0,2 kWh per dag, fyra gånger mer.' },
        { label: '5. Slutsats', text: 'Byte till effektivare lampa sparar energi utan att ljuset blir sämre.' },
      ],
    },
    connections: [
      'Energikällor knyter ihop fysiken med samhälle, ekonomi och miljö, och återkommer i geografi och samhällskunskap.',
      'Kapitlet bygger vidare på energiomvandlingar och förbereder beräkningar av effekt och energi.',
    ],
    summary: [
      'Förnybara energikällor förnyas hela tiden, medan fossila bränslen och uran är ändliga. Alla energikällor har någon form av påverkan.',
      'Effekt anger hur snabbt energi används, och energianvändning beräknas som effekt gånger tid.',
    ],
    exam: [
      'Kunna skilja på förnybara och icke-förnybara energikällor.',
      'Kunna ge exempel på fem energikällor och deras för- och nackdelar.',
      'Kunna förklara varför fossila bränslen påverkar klimatet.',
      'Kunna förklara skillnaden mellan effekt och energi.',
      'Kunna beräkna energianvändningen för en apparat.',
      'Kunna ge tre åtgärder som minskar energianvändningen i ett hem.',
    ],
    process: {
      title: 'Från vind till lampa i hemmet',
      steps: [
        { label: '1. Vinden driver rotorbladen', text: 'Vindens rörelseenergi trycker på rotorbladen så att de roterar. Ju starkare vind och ju större bladyta, desto mer energi kan verket ta till vara.' },
        { label: '2. Generatorn omvandlar', text: 'Rotoraxeln driver en generator där rörelseenergin omvandlas till elektrisk energi. Generatorn bygger på att en magnet som rör sig i en spole ger upphov till ström.' },
        { label: '3. Spänningen transformeras', text: 'Spänningen höjs i en transformator innan elen skickas ut i nätet. Hög spänning gör att mindre energi förloras som värme i ledningarna.' },
        { label: '4. Elen transporteras', text: 'Kraftledningar för elen vidare till städer och hem. I nära anslutning till användarna sänks spänningen igen till en säker nivå.' },
        { label: '5. Apparaten använder elen', text: 'I hemmet omvandlas den elektriska energin till ljus, värme, ljud eller rörelse. Varje apparat har en effekt som anger hur snabbt den använder energi.' },
        { label: '6. Räkna på användningen', text: 'En apparat på 1000 W som är på i en timme använder 1 kWh. Energianvändningen i hemmet beror alltså både på apparatens effekt och på hur länge den är igång.' },
      ],
      note: 'Effekt anges i watt (W) och energi i kilowattimmar (kWh) när vi talar om hushållsel. 1 kWh motsvarar 3 600 000 J.',
    },
    model: {
      title: 'Modell: effekt och energianvändning',
      formula: 'effekt = energi / tid, energi = effekt · tid',
      symbols: [
        { symbol: 'P (effekt)', meaning: 'hur snabbt energi används', unit: 'watt, W' },
        { symbol: 'E (energi)', meaning: 'den totala mängden energi', unit: 'kilowattimme, kWh' },
        { symbol: 't (tid)', meaning: 'hur länge apparaten är igång', unit: 'timme, h' },
        { symbol: 'kWh', meaning: 'kilowattimme, energimängden vid 1000 W i en timme' },
      ],
      note: 'Exempel: en dator på 200 W som står på i 5 timmar använder 200 · 5 = 1000 Wh = 1 kWh. Stäng av den i stället och spara energin.',
    },
    misconceptions: [
      { myth: 'Förnybara energikällor ger inga utsläpp alls.', correction: 'De ger inga utsläpp när elen produceras, men tillverkning av solpaneler och vindkraftverk kräver energi och material. Sett över hela livscykeln är utsläppen ändå små.' },
      { myth: 'Elenergi är en egen energikälla.', correction: 'El är en energiform som måste produceras från något annat, till exempel vind, vatten eller sol. Därför kallas el ibland för energibärare.' },
      { myth: 'En apparat med hög effekt drar alltid mycket energi.', correction: 'Energin beror på effekt och tid. En kort stund med hög effekt kan ge mindre energi än en hel dag med låg effekt.' },
      { myth: 'Kärnkraft är förnybar eftersom den inte ger koldioxid.', correction: 'Kärnkraft ger mycket liten klimatpåverkan men använder uran, som är en ändlig resurs. Därför räknas den som icke-förnybar.' },
    ],

    pitfall: {
      myth: 'Att förnybar energi är helt utan miljöpåverkan.',
      correction: 'Förnybara källor förnyas, men de kan påverka landskap, djurliv och markanvändning. Även de behöver planeras med hänsyn till miljön.',
    },
    inquiry: 'Mät eller läs effekten på fem apparater hemma. Uppskatta hur länge de används per dag och beräkna deras energianvändning i kWh per vecka.',
    assessment: 'Du visar att du kan området när du kan jämföra energikällor, förklara effekt och energi och beräkna en apparats energianvändning.',
  },

  'Elektricitet och elektriska kretsar': {
    figures: ['krets'],
    intro: [
      'Elektricitet är rörliga laddningar. I en sluten krets driver ett batteri elektroner genom ledningarna, och deras energi kan användas i en lampa, en motor eller ett värmeelement. I det här kapitlet lär du dig bygga kretsar, förklara serie- och parallellkoppling och förstå varför en kortslutning är farlig.',
      'Du ska också kunna rita ett kretsschema med symboler för batteri, lampa och strömbrytare.',
    ],
    parts: [
      {
        heading: 'Ström, krets och brytare',
        paragraphs: [
          'En strömkrets består av en energikälla, ledningar och en komponent. Strömmen går från batteriets pluspol genom ledningen, genom komponenten och tillbaka till minuspolen. Bryts kretsen någonstans slutar strömmen att gå, och lampan slocknar.',
          'Elektrisk ström mäts i ampere (A) och anger hur många laddningar som passerar per sekund. En strömbrytare är en komponent som kan öppna eller sluta kretsen. Lampor, motstånd och motorer är exempel på komponenter som omvandlar elektrisk energi till andra former.',
          'Ström är laddningar i rörelse, och de rör sig bara i en sluten krets. Brytaren är den enklaste styrningen: den öppnar eller sluter vägen för laddningarna. I ett hem sitter brytare, säkringar och jordfelsbrytare på olika nivåer för att skydda både apparater och människor.',
        ],
      },
      {
        heading: 'Serie- och parallellkoppling',
        paragraphs: [
          'I en seriekoppling sitter komponenterna efter varandra, så strömmen måste passera alla. Då delar komponenterna på spänningen, och om en lampa går sönder bryts hela kretsen. I en parallellkoppling har varje komponent en egen gren, så strömmen delas och lamporna fungerar oberoende av varandra.',
          'Hemmets lampor är parallellkopplade, så att en lampa kan släckas eller gå sönder utan att de andra slocknar. Ficklampor är ofta seriekopplade eftersom batterierna då ger högre spänning tillsammans.',
          'I en seriekoppling finns bara en väg för strömmen, och alla komponenter påverkas av varandra. I en parallellkoppling har varje gren en egen väg och samma spänning, vilket gör att en trasig lampa inte släcker de andra. Hemmets eluttag och lampor är parallellkopplade av just det skälet.',
        ],
      },
      {
        heading: 'Säkerhet och kortslutning',
        paragraphs: [
          'En kortslutning uppstår när strömmen kan gå en väg med mycket lågt motstånd, till exempel om två ledningar rör vid varandra utan att passera en lampa. Då blir strömmen mycket stark, ledningarna heta och batteriet kan skadas eller börja brinna.',
          'I hemmet skyddar säkringar och jordfelsbrytare mot kortslutning och jordfel. Vatten och el ska hållas åtskilda, och man rör aldrig strömförande delar med våta händer. Ett batteri får aldrig kortslutas med en ledning i försök.',
          'En kortslutning ger en väg med mycket liten resistans, så strömmen blir stor och ledningarna heta. Säkringen eller jordfelsbrytaren bryter då kretsen innan något börjar brinna. Vatten och el hör aldrig ihop, eftersom vatten med lösta salter leder ström och kan leda den genom kroppen.',
        ],
      },
    ],
    concepts: [
      { term: 'strömkrets', text: 'En sluten väg där elektrisk ström kan gå från en pol genom komponenter och tillbaka.' },
      { term: 'ström', text: 'Rörliga elektriska laddningar som passerar en punkt i en krets, mätt i ampere.' },
      { term: 'seriekoppling', text: 'En koppling där komponenterna sitter efter varandra så att samma ström går genom alla.' },
      { term: 'parallellkoppling', text: 'En koppling där komponenterna har egna grenar så att strömmen delas.' },
      { term: 'kortslutning', text: 'När strömmen kan gå en väg med mycket lågt motstånd, vilket ger stark ström och brandrisk.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför serie och parallellt',
      steps: [
        { label: '1. Bygg serie', text: 'Koppla två lampor efter varandra till ett batteri.' },
        { label: '2. Observera', text: 'Båda lyser svagare än en ensam lampa, eftersom spänningen delas.' },
        { label: '3. Ta bort en lampa', text: 'Kretsen bryts och båda slocknar.' },
        { label: '4. Bygg parallellt', text: 'Koppla lamporna i var sin gren till samma batteri.' },
        { label: '5. Jämför', text: 'Båda lyser starkare, och om en tas bort lyser den andra fortfarande.' },
      ],
    },
    connections: [
      'Kretsar hänger ihop med ström, spänning och resistans, som förklaras i nästa kapitel, och med magnetism genom elektromagneter.',
      'Säkerhetsreglerna återkommer i alla praktiska arbeten med el och i hemmet.',
    ],
    summary: [
      'Elektrisk ström kräver en sluten krets. I en seriekoppling går samma ström genom alla komponenter, medan en parallellkoppling har egna grenar för varje komponent.',
      'Kortslutning ger stark ström och brandrisk, och säkringar och jordfelsbrytare skyddar installationen.',
    ],
    exam: [
      'Kunna rita ett enkelt kretsschema med batteri, lampa och brytare.',
      'Kunna förklara varför en lampa slocknar när kretsen bryts.',
      'Kunna skilja på serie- och parallellkoppling.',
      'Kunna förklara vad ström mäts i och vad den anger.',
      'Kunna förklara vad en kortslutning är och varför den är farlig.',
      'Kunna ange tre säkerhetsregler för el.',
    ],
    process: {
      title: 'Koppla en lampa i en sluten krets',
      steps: [
        { label: '1. Kontrollera delarna', text: 'Du behöver en strömkälla, två ledningar och en lampa. Kontrollera att batteriet inte är skadat och att ledningarnas isolering är hel.' },
        { label: '2. Bygg kretsen', text: 'Koppla en ledning från batteriets ena pol till lampans ena anslutning och en från lampans andra anslutning tillbaka till batteriet. Nu är kretsen sluten och lampan lyser.' },
        { label: '3. Bryt kretsen', text: 'Sätt en brytare i kretsen och öppna den. När kretsen bryts kan strömmen inte gå runt, och lampan slocknar eftersom kretsen inte längre är sluten.' },
        { label: '4. Prova seriekoppling', text: 'Koppla två lampor efter varandra i samma krets. Strömmen måste passera båda, och därför lyser båda svagare än en ensam lampa med samma batteri.' },
        { label: '5. Prova parallellkoppling', text: 'Koppla lamporna i var sin gren mellan samma punkter. Nu får varje lampa samma spänning, och om en lampa går sönder fortsätter den andra att lysa.' },
        { label: '6. Jämför och förklara', text: 'Jämför ljusstyrkan och förklara skillnaden med hur strömmen fördelas. I hemmet är lampor och uttag parallellkopplade just för att de ska fungera var för sig.' },
      ],
      note: 'En kortslutning uppstår när strömmen kan gå en väg med nästan ingen resistans. Då blir strömmen mycket stor, ledningarna heta och säkringen löser ut.',
    },
    model: {
      title: 'Modell: den slutna kretsens delar',
      formula: 'strömkälla + ledare + komponent + sluten väg = fungerande krets',
      symbols: [
        { symbol: 'strömkälla', meaning: 'batteri eller elnät som driver strömmen' },
        { symbol: 'ledare', meaning: 'material som leder ström, oftast koppar' },
        { symbol: 'isolator', meaning: 'material som inte leder ström, till exempel plast runt ledningen' },
        { symbol: 'brytare', meaning: 'öppnar eller sluter kretsen' },
        { symbol: 'säkring', meaning: 'skyddar mot för stor ström genom att bryta kretsen' },
      ],
      note: 'Vattenmodellen hjälper tanken: spänningen är som trycket, strömmen som flödet och resistansen som rörets trängsel. Modellen är en bild, inte en exakt beskrivning.',
    },
    misconceptions: [
      { myth: 'Strömmen förbrukas i lampan så att det blir mindre kvar.', correction: 'Samma ström går in i och ut ur lampan i en seriekoppling. Det är energin som omvandlas till ljus och värme, inte laddningarna som tar slut.' },
      { myth: 'I en parallellkoppling delas spänningen mellan lamporna.', correction: 'I en parallellkoppling har varje gren samma spänning som strömkällan. Det är strömmen som delas mellan grenarna.' },
      { myth: 'Det är farligt att ta i en ledning även om strömmen är avstängd.', correction: 'En avstängd ledning är normalt ofarlig, men sladdar kan vara felkopplade. Därför ska man alltid vara försiktig och låta vuxna kontrollera.' },
      { myth: 'Ett batteri ger ström även om kretsen är öppen.', correction: 'Batteriet har spänning hela tiden, men ström går bara när kretsen är sluten. Utan sluten väg kan laddningarna inte röra sig.' },
    ],

    pitfall: {
      myth: 'Att strömmen bara behöver gå från batteriet till lampan och att parallellkoppling ger svagare ljus.',
      correction: 'Strömmen måste gå hela vägen tillbaka till batteriet. Vid parallellkoppling har varje lampa full spänning och lyser därför starkare än i serie.',
    },
    inquiry: 'Bygg en krets med två lampor, först i serie och sedan parallellt. Jämför ljusstyrkan och vad som händer när en lampa skruvas loss.',
    assessment: 'Du visar att du kan området när du kan bygga och rita kretsar, förklara kopplingstyperna och redogöra för elsäkerhet.',
  },

  'Ström, spänning och resistans – grundläggande förståelse': {
    figures: ['krets-ohm'],
    intro: [
      'Ström, spänning och resistans är tre storheter som beskriver en elektrisk krets. Spänningen driver strömmen, strömmen är laddningarnas flöde och resistansen bromsar flödet. I det här kapitlet lär du dig vad storheterna betyder, vilka enheter de har och hur de hänger ihop på en grundläggande nivå.',
      'Du ska kunna förklara varför en tunn ledning blir varmare än en tjock och varför en lampa lyser svagare när batteriet börjar ta slut.',
    ],
    parts: [
      {
        heading: 'Spänning driver strömmen',
        paragraphs: [
          'Spänning mäts i volt (V) och anger hur mycket energi varje laddning får från energikällan. Ett batteri på 1,5 V ger varje laddning en viss energi. Ju högre spänning, desto mer energi kan varje laddning överföra till komponenten.',
          'Spänning mäts med en voltmeter som kopplas parallellt över komponenten. Ström mäts med en amperemeter som kopplas i serie i kretsen. Att mäta rätt kräver att instrumentet kopplas in på rätt sätt, annars kan mätningen bli fel eller kretsen påverkas.',
          'Spänningen är skillnaden i elektrisk energi mellan två punkter, ungefär som höjdskillnaden i ett vattenfall. Ett batteri på 1,5 V har liten spänning, medan elnätet har 230 V. Utan spänning finns ingen drivkraft, även om ledningarna är hur bra som helst.',
        ],
      },
      {
        heading: 'Resistans bromsar strömmen',
        paragraphs: [
          'Resistans mäts i ohm (Ω) och beror på material, längd och tjocklek. En lång och tunn ledning har högre resistans än en kort och tjock. Därför blir en tunn tråd varmare när samma ström går genom den, vilket används i glödlampor och värmeelement.',
          'Sambandet mellan spänning, ström och resistans brukar sammanfattas med Ohms lag: spänning = ström · resistans. Om spänningen ökar blir strömmen större, och om resistansen ökar blir strömmen mindre, så länge spänningen är densamma.',
          'Resistansen beror på material, tjocklek och längd: en tunn och lång ledning bromsar mer än en kort och tjock. Därför blir sladdar varma om de är för klena för apparatens ström. I värmeelement och glödlampor är resistansen avsiktlig, eftersom det är där elen ska omvandlas till värme.',
        ],
      },
      {
        heading: 'Energi och effekt i kretsen',
        paragraphs: [
          'När ström går genom en komponent omvandlas elektrisk energi till andra former. I en lampa blir det ljus och värme, i en motor rörelse. Effekten beräknas som spänning gånger ström, och mäts i watt. En lampa på 12 V som drar 2 A använder 24 W.',
          'Energianvändningen beror på effekten och tiden. Därför drar en apparat med hög effekt mycket energi även om den används kort tid. Det förklarar varför en vattenkokare kan använda mer energi än en lampa som står på länge.',
          'En apparats effekt anger hur mycket energi den använder per sekund, och den beror på både spänning och ström. En lampa med hög effekt lyser starkare men använder också mer energi under samma tid. Det är därför LED-lampor med låg effekt kan ge samma ljus som äldre lampor med hög effekt.',
        ],
      },
    ],
    concepts: [
      { term: 'spänning', text: 'Den energi per laddning som en energikälla ger, mätt i volt.' },
      { term: 'ström', text: 'Laddningarnas flöde genom en krets, mätt i ampere.' },
      { term: 'resistans', text: 'Motståndet mot ström i en ledare, mätt i ohm, som beror på material, längd och tjocklek.' },
      { term: 'Ohms lag', text: 'Sambandet spänning = ström · resistans, som beskriver hur storheterna hänger ihop.' },
      { term: 'effekt', text: 'Hur snabbt elektrisk energi omvandlas, beräknad som spänning gånger ström och mätt i watt.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna effekt',
      steps: [
        { label: '1. Läs värdena', text: 'En lampa är kopplad till 12 V och strömmen är 2 A.' },
        { label: '2. Använd sambandet', text: 'Effekt = spänning · ström = 12 V · 2 A.' },
        { label: '3. Beräkna', text: 'Effekten blir 24 W.' },
        { label: '4. Jämför', text: 'En lampa på 6 W ger samma spänning men lägre ström, alltså cirka 0,5 A.' },
        { label: '5. Slutsats', text: 'Hög effekt betyder att mycket energi omvandlas per sekund.' },
      ],
    },
    connections: [
      'Storheterna används i alla elektriska beräkningar och förklarar varför säkringar dimensioneras efter ström.',
      'Kapitlet förbereder Ohms lag och effektberäkningar i åk 8–9.',
    ],
    summary: [
      'Spänning i volt driver strömmen i ampere genom en krets, och resistansen i ohm bromsar den. Sambandet spänning = ström · resistans kallas Ohms lag.',
      'Effekten beräknas som spänning gånger ström och anger hur snabbt energi omvandlas.',
    ],
    exam: [
      'Kunna ange enheterna för spänning, ström och resistans.',
      'Kunna förklara vad spänning innebär.',
      'Kunna förklara vad som påverkar en ledares resistans.',
      'Kunna använda sambandet spänning = ström · resistans.',
      'Kunna beräkna effekten i en krets.',
      'Kunna förklara varför en tunn tråd blir varmare än en tjock.',
    ],
    process: {
      title: 'Mät spänning och ström i en krets',
      steps: [
        { label: '1. Bygg en enkel krets', text: 'Koppla ett batteri, en lampa och en brytare i en sluten krets. Kontrollera att alla anslutningar sitter fast innan du mäter något.' },
        { label: '2. Koppla in amperemetern', text: 'Bryt kretsen och koppla amperemetern i serie, så att strömmen måste passera genom instrumentet. Felkopplad i parallellt kan amperemetern skadas.' },
        { label: '3. Läs av strömmen', text: 'Slut kretsen och läs av värdet i ampere. Strömmen är ett mått på hur många laddningar som passerar en punkt varje sekund.' },
        { label: '4. Mät spänningen', text: 'Koppla voltmetern parallellt över lampan, alltså med en ledning till vardera sidan. Voltmetern mäter skillnaden i elektrisk energi mellan punkterna.' },
        { label: '5. Byt lampa och jämför', text: 'Byt till en lampa med annan resistans och mät igen. Med samma batteri blir strömmen mindre genom en lampa som bromsar mer.' },
        { label: '6. Förklara sambandet', text: 'Sammanfatta hur spänning, ström och resistans hänger ihop: spänningen driver, resistansen bromsar och strömmen blir resultatet. Exakta beräkningar görs i högre årskurser.' },
      ],
      note: 'Ström mäts i ampere (A), spänning i volt (V) och resistans i ohm (Ω). Instrumenten kopplas olika: amperemetern i serie, voltmetern parallellt.',
    },
    model: {
      title: 'Modell: spänning, ström och resistans',
      formula: 'spänning driver → resistans bromsar → ström blir resultatet',
      symbols: [
        { symbol: 'U (spänning)', meaning: 'skillnad i elektrisk energi mellan två punkter', unit: 'volt, V' },
        { symbol: 'I (ström)', meaning: 'mängd laddning som passerar per sekund', unit: 'ampere, A' },
        { symbol: 'R (resistans)', meaning: 'komponentens motstånd mot strömmen', unit: 'ohm, Ω' },
      ],
      note: 'Om spänningen ökar blir strömmen större, om resistansen ökar blir strömmen mindre. Sambandet skrivs U = R · I och används i årskurs 7 till 9.',
    },
    misconceptions: [
      { myth: 'Spänning och ström är samma sak.', correction: 'Spänning är skillnaden i elektrisk energi mellan två punkter och mäts i volt. Ström är hur mycket laddning som flödar per sekund och mäts i ampere.' },
      { myth: 'Ett batteri med hög spänning ger alltid farlig ström.', correction: 'Strömmen beror också på resistansen i kretsen. Ett 9 V-batteri kan ge en svag ström genom kroppen, medan elnätets 230 V kan ge en farlig ström.' },
      { myth: 'Resistans är ett fel i kretsen.', correction: 'Resistans finns i alla komponenter och behövs för att omvandla el till ljus, värme eller rörelse. Ett värmeelement är en avsiktlig resistans.' },
      { myth: 'Amperemetern kan kopplas var som helst i kretsen.', correction: 'Amperemetern ska sitta i serie eftersom den mäter strömmen som passerar genom den. Parallellkopplad kan den kortsluta kretsen.' },
    ],

    pitfall: {
      myth: 'Att spänning och ström är samma sak och att resistans bara beror på materialet.',
      correction: 'Spänning är energi per laddning och ström är laddningarnas flöde. Resistansen beror också på ledarens längd och tjocklek.',
    },
    inquiry: 'Mät spänning över och ström genom en lampa med multimeter. Beräkna effekten och jämför med lampans märkning.',
    assessment: 'Du visar att du kan området när du kan förklara de tre storheterna, använda sambandet mellan dem och beräkna effekt.',
  },

  'Magnetism och elektromagneter': {
    figures: ['magnetfalt'],
    intro: [
      'Magnetism och elektricitet är två sidor av samma kraft. En strömförande ledning skapar ett magnetfält, och en magnet som rör sig nära en ledning kan skapa en ström. I det här kapitlet lär du dig hur elektromagneter fungerar och varför de är så användbara.',
      'Du ska kunna förklara hur en elektromagnet kan slås av och på, hur styrkan kan ändras och ge exempel på användning i vardagen.',
    ],
    parts: [
      {
        heading: 'Från ström till magnetfält',
        paragraphs: [
          'När en elektrisk ström går genom en ledning bildas ett magnetfält runt ledningen. Fältet blir starkare om ledningen lindas till en spole, eftersom fälten från varje varv förstärker varandra. Med en järnkärna i spolen blir magnetfältet mycket starkare.',
          'En elektromagnet består av en spole, ofta med järnkärna, och en strömkälla. Till skillnad från en permanentmagnet kan den slås av och på med en strömbrytare, och styrkan kan ändras genom att ändra strömmen eller antalet varv i spolen.',
          'Runt varje ledning som det går ström i bildas ett magnetfält, och fältet blir starkare om ledningen lindas till en spole. Med en järnkärna i spolen förstärks fältet ytterligare. Riktningen på fältet bestäms av strömriktningen, vilket en kompass nål visar direkt.',
        ],
      },
      {
        heading: 'Användning i vardagen',
        paragraphs: [
          'Elektromagneter finns i dörrlås, kranar, högtalare, hårddiskar och lyftmagneter på skrothandlare. I en högtalare får en spole i ett magnetfält membranet att vibrera och skapa ljud. I en kran kan en elektromagnet lyfta järnskrot och släppa det genom att strömmen stängs av.',
          'I elmotorer används elektromagneter för att skapa rotation. Växelström ändrar riktning många gånger per sekund, vilket gör att magnetfältet växlar och rotorn drivs runt. Samma princip används i generatorer, men där omvandlas rörelse till elektrisk energi i stället.',
          'Elektromagneter finns i högtalare, elmotorer, dörrlås, kranar och hårddiskar. Fördelen är att magneten kan slås av och på och att styrkan kan regleras med strömmen. I en elmotor får växlande magnetfält en spole att rotera, vilket driver allt från elcyklar till tvättmaskiner.',
        ],
      },
      {
        heading: 'Magnetfältet runt jorden och kompassen',
        paragraphs: [
          'Jorden har ett magnetfält som skapas av rörelser i den flytande järnkärnan. Fältet skyddar oss delvis mot laddade partiklar från solen och gör att en kompassnål ställer sig i nord-sydlig riktning.',
          'Magnetfältet har också ett växlande förflutet: vid polerna har det bytt riktning många gånger genom jordens historia, vilket syns i magnetiska mineraler i berggrunden. Det visar att magnetism är en dynamisk process, inte en fast egenskap.',
          'Jordens magnetfält gör att en kompassnål ställer in sig i nord-sydlig riktning. Fältet skyddar också mot en del av solens laddade partiklar, som annars skulle nå atmosfären. Nära polerna kan partiklarna ge norrsken när de kolliderar med luftens atomer. Kompassnålen pekar mot den magnetiska nordpolen, som ligger något vid sidan av den geografiska nordpolen, och därför behövs en missvisning när man navigerar med karta och kompass.',
        ],
      },
    ],
    concepts: [
      { term: 'elektromagnet', text: 'En magnet som skapas av en strömförande spole, ofta med järnkärna, och som kan slås av och på.' },
      { term: 'magnetfält', text: 'Det område där magnetiska krafter verkar, till exempel runt en magnet eller en strömförande ledning.' },
      { term: 'spole', text: 'En ledning som lindats till flera varv för att förstärka magnetfältet när ström går genom den.' },
      { term: 'elmotor', text: 'En maskin som omvandlar elektrisk energi till rörelse med hjälp av elektromagneter.' },
      { term: 'generator', text: 'En maskin som omvandlar rörelseenergi till elektrisk energi genom elektromagnetisk induktion.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en elektromagnet',
      steps: [
        { label: '1. Linda', text: 'Linda en isolerad koppartråd runt en järnspik, cirka 30 varv.' },
        { label: '2. Koppla', text: 'Anslut trådens ändar till ett batteri med en strömbrytare.' },
        { label: '3. Testa', text: 'Slå på strömmen och se hur spiken drar till sig gem.' },
        { label: '4. Variera', text: 'Ändra antalet varv eller använd två batterier och jämför hur många gem som fastnar.' },
        { label: '5. Slutsats', text: 'Magnetfältet ökar med fler varv och starkare ström, och försvinner när strömmen bryts.' },
      ],
    },
    connections: [
      'Elektromagnetism hänger ihop med elektriska kretsar och med energiomvandling i motorer och generatorer.',
      'Kapitlet förbereder induktion och elektromagnetisk strålning i högre årskurser.',
    ],
    summary: [
      'En strömförande ledning skapar ett magnetfält, och en spole med järnkärna ger en stark elektromagnet som kan slås av och på. Styrkan ökar med fler varv och starkare ström.',
      'Elektromagneter används i motorer, högtalare, kranar och generatorer, och jordens magnetfält gör kompassen användbar.',
    ],
    exam: [
      'Kunna förklara hur en elektromagnet fungerar.',
      'Kunna beskriva två sätt att göra en elektromagnet starkare.',
      'Kunna ge tre exempel på användning av elektromagneter.',
      'Kunna förklara skillnaden mellan en permanentmagnet och en elektromagnet.',
      'Kunna förklara varför en kompass visar norr.',
      'Kunna beskriva hur en elmotor använder elektromagneter.',
    ],
    process: {
      title: 'Bygg en elektromagnet och pröva styrkan',
      steps: [
        { label: '1. Linda spolen', text: 'Linda isolerad koppartråd runt en järnspik, till exempel 30 varv. Lämna ändarna fria så att de kan anslutas till ett batteri.' },
        { label: '2. Anslut batteriet', text: 'Koppla trådändarna till ett batteri genom en brytare. När kretsen sluts går ström genom spolen och ett magnetfält bildas runt den.' },
        { label: '3. Pröva magneten', text: 'Håll spiken nära gem eller häftstift. Järnet i spiken förstärker magnetfältet, och elektromagneten lyfter fler gem än spolen utan järnkärna.' },
        { label: '4. Ändra antalet varv', text: 'Gör en spole med fler varv och jämför hur många gem som lyfts. Fler varv ger starkare magnetfält vid samma ström.' },
        { label: '5. Ändra strömmen', text: 'Prova med två batterier i serie och jämför igen. Starkare ström ger starkare magnetfält, men spolen blir också varmare eftersom energin omvandlas till värme.' },
        { label: '6. Vänd strömriktningen', text: 'Byt plats på trådändarna och undersök magnetens poler med en kompass. När strömriktningen vänds byter magnetfältet riktning, och nord- och sydpol byter plats.' },
      ],
      note: 'En elektromagnet är bara magnetisk så länge strömmen går. Det är skillnaden mot en permanentmagnet, som alltid har ett magnetfält.',
    },
    model: {
      title: 'Modell: elektromagnetens styrka',
      formula: 'magnetfältets styrka ökar med ström, antal varv och järnkärna',
      symbols: [
        { symbol: 'spole', meaning: 'lindad tråd som bildar magnetfält när ström går genom den' },
        { symbol: 'järnkärna', meaning: 'järn inuti spolen som förstärker magnetfältet' },
        { symbol: 'N och S', meaning: 'magnetens nordpol och sydpol' },
        { symbol: 'magnetfält', meaning: 'området runt magneten där magnetiska krafter verkar' },
      ],
      note: 'Elektromagneter används i högtalare, elmotorer, dörrlås och kranar på skrothantering, just för att de kan slås av och på.',
    },
    misconceptions: [
      { myth: 'En elektromagnet är magnetisk även när strömmen är avstängd.', correction: 'Utan ström försvinner magnetfältet nästan helt, även om en liten restmagnetism kan finnas kvar i järnkärnan. Det är därför kranar kan släppa sitt gods.' },
      { myth: 'Magneter drar bara till järn men inte till andra metaller.', correction: 'Järn, nickel och kobolt dras till magneter, medan aluminium och koppar inte gör det. Därför fungerar inte en magnet på en aluminiumburk.' },
      { myth: 'Magnetfältet syns som kraftlinjer i luften.', correction: 'Magnetfältet är osynligt. Kraftlinjerna är en modell som hjälper oss att beskriva riktningen och styrkan.' },
      { myth: 'Jordens magnetfält är bara en detalj utan betydelse.', correction: 'Kompassen fungerar tack vare jordens magnetfält, och fältet skyddar oss från en del av solens strålning. Nordljus uppstår när laddade partiklar följer fältet mot polerna.' },
    ],

    pitfall: {
      myth: 'Att en elektromagnet är magnetisk även när strömmen är avstängd.',
      correction: 'En elektromagnet är bara magnetisk när strömmen går genom spolen. Järnkärnan kan behålla lite magnetism, men fältet försvinner nästan helt när strömmen bryts.',
    },
    inquiry: 'Bygg en elektromagnet och undersök hur antalet varv och antalet batterier påverkar hur många gem som lyfts. Gör en tabell och förklara resultatet.',
    assessment: 'Du visar att du kan området när du kan förklara elektromagnetens funktion, variera dess styrka och ge exempel på användning.',
  },

  'Ljus, reflektion och skuggor': {
    figures: ['skugga'],
    intro: [
      'Ljus är strålningsenergi som vårt öga kan uppfatta. Det färdas rakt fram i rymden och kan reflekteras, brytas och spridas. I det här kapitlet lär du dig hur ljuset går, varför vi ser föremål och hur skuggor bildas.',
      'Du ska också kunna förklara skillnaden mellan spegelbild och spridd reflektion och hur en lins eller lupp kan förstora.',
    ],
    parts: [
      {
        heading: 'Ljuset går rakt fram',
        paragraphs: [
          'Ljus rör sig i rät linje så länge det inte träffar något som ändrar riktningen. Därför bildas skarpa skuggor när ett föremål skymmer en ljuskälla, och därför kan vi använda ljusstrålar för att rita upp hur ljuset går.',
          'Ljusets hastighet i vakuum är ungefär 300 000 kilometer per sekund. Det tar cirka 8 minuter för ljuset från solen att nå jorden, och därför ser vi solen som den var för åtta minuter sedan. I vatten och glas går ljuset långsammare, vilket gör att det bryts när det byter material.',
          'Ljus färdas i rät linje så länge det inte byter medium, och det är därför skuggor och solstrålar har skarpa kanter. När ljuset träffar vatten eller glas böjs det i stället, vilket kallas brytning. Brytningen gör att en pinne i vatten ser avbruten ut och att en lins kan samla ljus till en bild.',
        ],
      },
      {
        heading: 'Reflektion och varför vi ser saker',
        paragraphs: [
          'När ljus träffar en yta kan det reflekteras. I en slät spegel reflekteras ljuset samlat, så vi ser en tydlig bild. På en ojämn yta sprids ljuset åt många håll, vilket kallas diffus reflektion, och då ser vi ytan men ingen spegelbild.',
          'Vi ser ett föremål när ljus från det når vårt öga. Föremålet kan vara en ljuskälla som själv sänder ut ljus, eller det kan reflektera ljus från en annan källa. En röd tröja ser röd ut eftersom den reflekterar rött ljus och absorberar andra färger.',
          'Vi ser ett föremål när ljus som det reflekterar når våra ögon. En slät yta reflekterar ljuset i en bestämd riktning och ger en tydlig bild, medan en sträv yta sprider ljuset åt alla håll. Därför kan vi se papperet men inte spegla oss i det.',
        ],
      },
      {
        heading: 'Skuggor och linser',
        paragraphs: [
          'En skugga uppstår där ljuset hindras av ett ogenomskinligt föremål. Är ljuskällan liten och avlägsen blir skuggan skarp, som från solen. Är ljuskällan stor och nära blir skuggan mjukare med en halvskugga runt om.',
          'En lins kan samla eller sprida ljus. En konvex lins, som i en lupp, samlar ljuset och kan förstora. En konkav lins sprider ljuset. Ögat fungerar på liknande sätt: linsen samlar ljuset på näthinnan, där bilden bildas.',
          'En skugga uppstår där ljuset hindras, och dess storlek beror på avstånden mellan ljuskälla, föremål och skärm. En lins kan samla ljuset och bilda en skarp bild, som i en kamera eller ett förstoringsglas. Ögats lins fungerar på samma sätt och ändrar form för att ställa in skärpan.',
        ],
      },
    ],
    concepts: [
      { term: 'ljus', text: 'Strålningsenergi som ögat kan uppfatta och som färdas rakt fram i rät linje.' },
      { term: 'reflektion', text: 'När ljus studsar mot en yta och ändrar riktning.' },
      { term: 'diffus reflektion', text: 'När ljus sprids åt många håll från en ojämn yta, så att vi ser ytan men ingen spegelbild.' },
      { term: 'skugga', text: 'Området bakom ett föremål dit ljuset inte når.' },
      { term: 'lins', text: 'Ett genomskinligt föremål som bryter ljuset och kan samla eller sprida det.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en skugga',
      steps: [
        { label: '1. Ställ upp', text: 'Sätt en lampa, ett föremål och en vit skärm i rad.' },
        { label: '2. Variera avstånd', text: 'Flytta lampan närmare och längre ifrån föremålet.' },
        { label: '3. Mät', text: 'Mät skuggans storlek på skärmen för varje avstånd.' },
        { label: '4. Jämför', text: 'Skuggan blir större när lampan är nära och mindre när den är långt borta.' },
        { label: '5. Förklara', text: 'Ljuset sprids från lampan i olika riktningar, och föremålet skymmer en större del av ljuset när det är nära.' },
      ],
    },
    connections: [
      'Ljus hänger ihop med energi och strålning och förbereder arbetet med optik, brytning och färger i högre årskurser.',
      'Kunskaperna används när du förklarar hur ögat, kameran och glasögon fungerar.',
    ],
    summary: [
      'Ljus färdas rakt fram, reflekteras mot ytor och bryts när det byter material. Vi ser föremål när ljus från dem når ögat.',
      'Skuggor bildas där ljuset hindras, och en konvex lins kan samla ljus och förstora.',
    ],
    exam: [
      'Kunna förklara varför ljuset går rakt fram.',
      'Kunna förklara skillnaden mellan spegelreflektion och diffus reflektion.',
      'Kunna förklara varför vi ser ett föremål.',
      'Kunna förklara hur en skugga bildas och vad som påverkar dess storlek.',
      'Kunna ange ljusets ungefärliga hastighet.',
      'Kunna förklara vad en konvex lins gör med ljuset.',
    ],
    process: {
      title: 'Undersök reflektion och skugga',
      steps: [
        { label: '1. Rikta ljuset', text: 'Rikta en ficklampa mot en spegel i ett mörkt rum. Lägg ett papper vid sidan så att du kan se var ljusstrålen träffar.' },
        { label: '2. Variera vinkeln', text: 'Ändra ficklampans vinkel mot spegeln och observera hur den reflekterade strålen flyttar sig. Strålen studsar ut med samma vinkel mot spegelns normal som den kom in.' },
        { label: '3. Jämför ytor', text: 'Rikta ljuset mot ett vitt papper och sedan mot en metallsked. Den släta ytan ger en tydlig reflektion, medan den sträva ytan sprider ljuset åt alla håll.' },
        { label: '4. Skapa en skugga', text: 'Placera ett föremål mellan ficklampan och papperet. Skuggan uppstår därför att ljuset går rakt fram och hindras av föremålet.' },
        { label: '5. Flytta ljuskällan', text: 'Flytta ficklampan närmare föremålet och se hur skuggan blir större och suddigare. En liten ljuskälla ger skarpare skugga än en stor.' },
        { label: '6. Förklara resultatet', text: 'Sammanfatta vad som styr skuggans storlek och form: ljuskällans läge, föremålets läge och hur stort ljuset är. Rita strålar från ljuskällan förbi föremålets kanter.' },
      ],
      note: 'Skuggan har en mörk kärna där inget ljus når och ett halvskuggigt område runt om, där en del av ljuset från en stor ljuskälla når fram.',
    },
    model: {
      title: 'Modell: ljusets raka utbredning',
      formula: 'infallsvinkel = reflektionsvinkel, mätt mot ytans normal',
      symbols: [
        { symbol: 'stråle', meaning: 'en linje som visar ljusets riktning' },
        { symbol: 'normal', meaning: 'en tänkt linje vinkelrät mot ytan' },
        { symbol: 'infallsvinkel', meaning: 'vinkeln mellan den inkommande strålen och normalen' },
        { symbol: 'reflektionsvinkel', meaning: 'vinkeln mellan den utstudsade strålen och normalen' },
      ],
      note: 'Med en plan spegel blir bilden lika stor som föremålet och lika långt bakom spegeln som föremålet är framför. I en kupad spegel kan bilden bli förstorad.',
    },
    misconceptions: [
      { myth: 'Ljuset från en lampa når ögat direkt utan att påverkas av något.', correction: 'Vi ser ett föremål när ljus som föremålet sänder ut eller reflekterar når ögat. Utan ljus som reflekteras kan vi inte se något.' },
      { myth: 'Skuggan är alltid lika stor som föremålet.', correction: 'Skuggans storlek beror på avståndet mellan ljuskälla, föremål och skärm. Flyttar du föremålet närmare ljuset blir skuggan större.' },
      { myth: 'En spegel vänder på ljuset så att bilden blir upp och ned.', correction: 'En plan spegel ger en bild som är lika stor och upprätt men spegelvänd. Bilden ser ut att ligga bakom spegeln lika långt som föremålet är framför.' },
      { myth: 'Månen lyser av eget ljus.', correction: 'Månen reflekterar ljus från solen. Det är därför månens fas ändras när vi ser olika delar av den upplysta sidan.' },
    ],

    pitfall: {
      myth: 'Att vi ser ett föremål för att ögat sänder ut ljus mot det, och att ljus behöver ett medium för att färdas.',
      correction: 'Ljuset kommer från en ljuskälla och reflekteras till ögat. Ljus färdas också genom vakuum, vilket gör att vi ser solen och stjärnorna.',
    },
    inquiry: 'Undersök hur skuggans storlek ändras när avståndet mellan lampa, föremål och skärm varieras. Rita en tabell och förklara sambandet.',
    assessment: 'Du visar att du kan området när du kan förklara ljusets gång, reflektion och hur en skugga uppstår.',
  },

  'Ljud, vibrationer och ljudets utbredning': {
    figures: ['ljudvag'],
    intro: [
      'Ljud uppstår när något vibrerar. Stämgaffeln, högtalarens membran och stämbanden sätter luftens partiklar i rörelse, och rörelsen fortplantas som en våg till örat. I det här kapitlet lär du dig hur ljud bildas, hur det färdas och varför ljud behöver ett medium.',
      'Du ska också kunna förklara skillnaden mellan tonhöjd och styrka och varför ljud dämpas.',
    ],
    parts: [
      {
        heading: 'Ljud som vågrörelse',
        paragraphs: [
          'Ljud är en tryckvåg som fortplantas genom ett medium. När en högtalare rör sig framåt pressas luftens partiklar ihop, och när den rör sig bakåt blir det ett undertryck. Vågen färdas genom luften utan att partiklarna själva flyttar sig långa sträckor.',
          'Ljud behöver ett medium och kan inte färdas genom vakuum. Det går snabbare i vatten och stål än i luft, eftersom partiklarna sitter tätare och kan föra rörelsen vidare snabbare. Därför hörs ljud längre under vatten och genom en järnvägsräls.',
          'Ljud uppstår när något vibrerar och trycker ihop luften i vågor. Vågorna färdas genom mediet och når örat, där trumhinnan börjar röra sig. Ju tätare medium, desto snabbare går ljudet, och därför hörs tåg tidigare genom rälsen än genom luften.',
        ],
      },
      {
        heading: 'Tonhöjd och styrka',
        paragraphs: [
          'Tonhöjden beror på frekvensen, det vill säga hur många svängningar per sekund. Frekvens mäts i hertz (Hz). En hög ton har hög frekvens, som en fiolsträng som svänger snabbt. En låg ton har låg frekvens, som en bastuba.',
          'Styrkan beror på vågens amplitud, det vill säga hur stora tryckvariationerna är. Styrka mäts i decibel (dB). Långvarig exponering för starkt ljud kan skada hörseln, och därför finns gränsvärden för buller i skola och arbetsliv.',
          'Tonhöjden bestäms av hur många vibrationer som sker per sekund och anges i hertz. Styrkan beror på vibrationens storlek och anges i decibel. En flöjt och en fiol kan spela samma ton och samma styrka men ändå låta olika, eftersom de blandar frekvenser på olika sätt.',
        ],
      },
      {
        heading: 'Eko, dämpning och hörsel',
        paragraphs: [
          'När ljud träffar en hård yta reflekteras det och kan höras som eko. Tiden det tar för ekot att komma tillbaka beror på avståndet. Mjuka material som tyg, skumplast och mattor absorberar ljud och minskar eko, vilket används i bio- och musiksalar.',
          'Örat fångar upp vågen, trumhinnan vibrerar och signalen förs vidare till hjärnan. Hörseln försämras med åldern och av starkt ljud. Därför är det viktigt att sänka volymen, använda hörselskydd och ge öronen pauser vid konserter och i bullriga miljöer.',
          'Eko uppstår när ljud reflekteras mot en hård yta och kommer tillbaka fördröjt. Mjuka material som gardiner, mattor och skum dämpar ljudet i stället. Hörseln skadas av långvarig exponering för starkt ljud, och skadan går inte att reparera, vilket gör hörselskydd viktiga.',
        ],
      },
    ],
    concepts: [
      { term: 'ljudvåg', text: 'En tryckvåg som fortplantas genom ett medium när något vibrerar.' },
      { term: 'frekvens', text: 'Antalet svängningar per sekund, mätt i hertz, som bestämmer tonhöjden.' },
      { term: 'amplitud', text: 'Hur stora svängningarna är, vilket bestämmer ljudets styrka.' },
      { term: 'decibel', text: 'Enheten för ljudstyrka, där höga värden kan skada hörseln.' },
      { term: 'eko', text: 'Ljud som reflekterats mot en yta och hörs igen efter en kort stund.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök ljudets fortplantning',
      steps: [
        { label: '1. Ställ upp', text: 'Lägg en ringklocka i en genomskinlig burk med lock.' },
        { label: '2. Lyssna', text: 'Hörs ljudet genom luften i burken?' },
        { label: '3. Pumpa ut luft', text: 'Sug ut luften ur burken med en pump.' },
        { label: '4. Lyssna igen', text: 'Ljudet blir svagare och försvinner nästan när luften är borta.' },
        { label: '5. Slutsats', text: 'Ljud behöver ett medium. Utan luft finns inget som kan föra vågen vidare.' },
      ],
    },
    connections: [
      'Ljud är en vågrörelse precis som ljus, men ljus kan färdas i vakuum medan ljud inte kan, vilket visar skillnaden mellan mekaniska och elektromagnetiska vågor.',
      'Kapitlet knyter ihop fysiken med biologi genom hörseln och med teknik genom ljudisolering.',
    ],
    summary: [
      'Ljud är en tryckvåg som skapas av vibrationer och kräver ett medium. Det färdas snabbare i täta material än i luft. Tonhöjd bestäms av frekvens och styrka av amplitud.',
      'Ljud kan reflekteras som eko och dämpas av mjuka material. Starkt ljud under lång tid kan skada hörseln.',
    ],
    exam: [
      'Kunna förklara hur ljud uppstår.',
      'Kunna förklara varför ljud inte kan färdas i vakuum.',
      'Kunna förklara vad tonhöjd beror på.',
      'Kunna förklara vad ljudstyrka beror på och vilken enhet den mäts i.',
      'Kunna förklara vad eko är.',
      'Kunna ge tre sätt att skydda hörseln.',
    ],
    process: {
      title: 'Undersök hur ljud uppstår och färdas',
      steps: [
        { label: '1. Få ett föremål att vibrera', text: 'Slå lätt på en stämgaffel och håll den nära kinden. Du känner vibrationerna, och det är de som ger upphov till ljudet.' },
        { label: '2. Se vibrationerna', text: 'Sätt stämgaffeln mot vattenytan i ett glas. Vattnet stänker, vilket visar att stämgaffeln rör sig fram och tillbaka många gånger per sekund.' },
        { label: '3. Stoppa vibrationen', text: 'Ta tag i stämgaffeln med handen. Ljudet tystnar nästan direkt eftersom vibrationerna dämpas, och det visar att ljudet kräver rörelse.' },
        { label: '4. Pröva olika medier', text: 'Lägg örat mot ett bord och knacka lätt på andra änden. Ljudet hörs tydligare genom bordet än genom luften, eftersom fast material leder vibrationerna bättre.' },
        { label: '5. Ta bort luften', text: 'I en klocka under en glasklocka som töms på luft blir ljudet svagare. Ljud behöver ett medium, och i vakuum kan det inte färdas.' },
        { label: '6. Mät och jämför', text: 'Jämför en hög och en låg ton och förklara skillnaden med antalet vibrationer per sekund. Ju fler vibrationer per sekund, desto högre ton.' },
      ],
      note: 'Ljudets hastighet är ungefär 340 meter per sekund i luft, men snabbare i vatten och ännu snabbare i stål. Det förklarar varför åskan hörs efter blixten.',
    },
    model: {
      title: 'Modell: ljud som vågrörelse',
      formula: 'ljud = tryckvågor som fortplantas i ett medium',
      symbols: [
        { symbol: 'vibration', meaning: 'rörelse fram och tillbaka som skapar ljudet' },
        { symbol: 'frekvens', meaning: 'antal vibrationer per sekund', unit: 'hertz, Hz' },
        { symbol: 'amplitud', meaning: 'vibrationens storlek, avgör ljudets styrka' },
        { symbol: 'decibel', meaning: 'enhet för ljudnivå', unit: 'dB' },
      ],
      note: 'Människan hör ungefär mellan 20 och 20 000 Hz. Ljud över 85 dB under längre tid kan skada hörseln, och därför behövs hörselskydd på konserter och i bullriga miljöer.',
    },
    misconceptions: [
      { myth: 'Ljud kan färdas genom rymden.', correction: 'Rymden är nästan tom på partiklar, och ljud behöver ett medium att fortplanta sig i. Därför är rymden tyst.' },
      { myth: 'Starkt ljud och hög ton är samma sak.', correction: 'Tonhöjd bestäms av frekvensen och styrkan av amplituden. Ett starkt ljud kan ha låg ton, och en hög ton kan vara svag.' },
      { myth: 'Ljud går snabbare i luft än i vatten.', correction: 'Ljud färdas snabbare i vatten och stål än i luft, eftersom partiklarna sitter tätare och kan föra vibrationerna vidare effektivare.' },
      { myth: 'Öronen tar inte skada av ljud som inte gör ont.', correction: 'Hörselskador kan uppstå gradvis vid ljud över 85 dB utan att det känns obehagligt. Skadan märks ofta först långt senare.' },
    ],

    pitfall: {
      myth: 'Att ljud och ljus färdas på samma sätt och att ljud går snabbast i luft.',
      correction: 'Ljud är en mekanisk våg som behöver ett medium och går snabbare i vatten och stål. Ljus är elektromagnetisk strålning som färdas snabbast i vakuum.',
    },
    inquiry: 'Jämför ljudets dämpning genom att spela musik bakom olika material: tyg, kartong, skumplast och glas. Rangordna materialen efter hur mycket de dämpar.',
    assessment: 'Du visar att du kan området när du kan förklara ljudets uppkomst, utbredning och egenskaper med egna exempel.',
  },

  'Krafter, rörelse och friktion': {
    figures: ['kraftdiagram'],
    intro: [
      'En kraft är en påverkan som kan ändra ett föremåls rörelse eller form. Kraften mäts i newton (N). När krafterna på ett föremål tar ut varandra är föremålet i vila eller rör sig med konstant hastighet. I det här kapitlet lär du dig om krafter, rörelse och friktion.',
      'Du ska också kunna förklara varför en boll stannar, varför en tung låda är svårare att skjuta och varför friktion både hjälper och stjälper.',
    ],
    parts: [
      {
        heading: 'Krafter och balans',
        paragraphs: [
          'Krafter har både storlek och riktning och kan adderas. Om två personer drar i ett rep åt varsitt håll med lika stor kraft, tar krafterna ut varandra och repet rör sig inte. Om en drar hårdare blir summan en kraft i den riktningen, och repet rör sig dit.',
          'Tyngdkraften drar allt nedåt och beror på massan. En större massa ger större tyngdkraft. Normalkraften från underlaget motverkar tyngdkraften så att ett föremål på ett bord inte faller igenom. När krafterna är i balans ändras inte rörelsen.',
          'En kraft kan ändra ett föremåls hastighet eller riktning, eller forma det. När krafterna på ett föremål tar ut varandra är de i balans och rörelsen ändras inte. Det gäller både ett föremål som står stilla och ett som rör sig rakt fram i jämn fart.',
        ],
      },
      {
        heading: 'Rörelse och tröghet',
        paragraphs: [
          'Ett föremål som rör sig vill fortsätta röra sig, och ett föremål i vila vill stanna i vila. Det kallas tröghet. Därför behövs en kraft för att starta, stoppa eller ändra riktningen på en rörelse, och därför måste du spänna säkerhetsbältet i en bil som bromsar.',
          'Hastighet anger hur långt ett föremål rör sig per tidsenhet, till exempel meter per sekund. Medelhastighet beräknas som sträcka delat med tid. Att cykla 12 kilometer på 40 minuter ger en medelhastighet på 18 kilometer i timmen, även om hastigheten varierat under vägen.',
          'Ett föremål fortsätter i samma rörelse om ingen kraft påverkar det, vilket kallas tröghet. Därför behöver man säkerhetsbälte i bilen: kroppen fortsätter framåt när bilen bromsar. Trögheten beror på massan, och ett tungt föremål är svårare att starta och stoppa än ett lätt.',
        ],
      },
      {
        heading: 'Friktion och dess nytta',
        paragraphs: [
          'Friktion uppstår när två ytor rör vid varandra och motverkar rörelsen. Den beror på ytornas beskaffenhet och på hur hårt de pressas mot varandra. Friktion omvandlar rörelseenergi till värme, vilket är anledningen till att händer blir varma när man gnider dem.',
          'Friktion är ofta nödvändig: utan den skulle vi inte kunna gå, cykla eller bromsa. Samtidigt kostar friktion energi i maskiner, och därför används smörjmedel och kullager för att minska den. Att förstå friktion är att förstå både nyttan och kostnaden.',
          'Friktion uppstår när två ytor rör vid varandra och bromsar rörelsen. Den gör att vi kan gå utan att halka och att bromsarna fungerar, men den omvandlar också rörelseenergi till värme. Genom att smörja eller välja hjul och kullager minskar friktionen och mindre energi går förlorad.',
        ],
      },
    ],
    concepts: [
      { term: 'kraft', text: 'En påverkan som kan ändra ett föremåls rörelse eller form, mätt i newton.' },
      { term: 'tyngdkraft', text: 'Kraften som drar föremål mot jorden och som beror på massan.' },
      { term: 'friktion', text: 'Kraften mellan två ytor som motverkar rörelse och omvandlar rörelseenergi till värme.' },
      { term: 'tröghet', text: 'Ett föremåls benägenhet att behålla sin rörelse eller vila om ingen kraft påverkar det.' },
      { term: 'hastighet', text: 'Hur långt ett föremål rör sig per tidsenhet, till exempel meter per sekund.' },
    ],
    example: {
      title: 'Genomfört exempel: mät friktionen',
      steps: [
        { label: '1. Ställ upp', text: 'Lägg en kloss på ett bord och fäst en dynamometer i den.' },
        { label: '2. Dra långsamt', text: 'Dra tills klossen börjar röra sig och läs av kraften.' },
        { label: '3. Variera underlag', text: 'Upprepa på bord, sandpapper och plastfolie.' },
        { label: '4. Variera vikt', text: 'Lägg en tyngd på klossen och mät igen.' },
        { label: '5. Slutsats', text: 'Friktionen ökar med grövre yta och högre vikt. Den kraft du mäter är friktionskraften.' },
      ],
    },
    connections: [
      'Krafter och rörelse förbereder arbetet med Newtons lagar och beräkningar av acceleration i åk 7–9.',
      'Friktion knyter ihop fysiken med teknik och energi, eftersom den både möjliggör rörelse och orsakar förluster.',
    ],
    summary: [
      'En kraft kan ändra rörelse eller form och mäts i newton. När krafterna är i balans ändras inte rörelsen, och tröghet gör att föremål behåller sin rörelse.',
      'Friktion motverkar rörelse, omvandlar energi till värme och är både nödvändig och energikrävande.',
    ],
    exam: [
      'Kunna förklara vad en kraft är och vilken enhet den mäts i.',
      'Kunna förklara vad som menas med att krafter är i balans.',
      'Kunna förklara vad tröghet innebär med ett exempel.',
      'Kunna beräkna medelhastighet från sträcka och tid.',
      'Kunna förklara vad friktion beror på.',
      'Kunna ge exempel på när friktion är nyttig och när den är ett problem.',
    ],
    process: {
      title: 'Undersök krafter med en dynamometer',
      steps: [
        { label: '1. Häng upp föremålet', text: 'Fäst en dynamometer i ett stativ och häng ett föremål i kroken. Dynamometern visar hur stor kraft som drar i fjädern, och värdet läses av i newton.' },
        { label: '2. Läs av tyngdkraften', text: 'När föremålet hänger stilla visar dynamometern tyngdkraften på föremålet. En massa på 100 g ger ungefär 1 N, eftersom tyngdkraften är cirka 10 N per kilogram.' },
        { label: '3. Dra åt sidan', text: 'Dra försiktigt föremålet åt sidan och håll det stilla. Nu drar flera krafter i föremålet, och dynamometern visar hur stor din dragkraft är just då.' },
        { label: '4. Släpp och observera', text: 'Släpp föremålet och se hur det svänger tillbaka. Kraften från upphängningen och tyngdkraften samverkar och ändrar rörelsen, vilket gör att föremålet pendlar.' },
        { label: '5. Prova olika ytor', text: 'Dra en kloss över bordet och sedan över ett sandpapper med dynamometern. Skillnaden i kraft visar hur friktionen bromsar rörelsen mer på en sträv yta.' },
        { label: '6. Rita kraftpilarna', text: 'Rita en pil för varje kraft som verkar på föremålet, med pilens längd som storlek och riktning efter kraften. När pilarna tar ut varandra är krafterna i balans och föremålet står stilla.' },
      ],
      note: 'Kraft mäts i newton (N) och påverkar rörelsen. Ett föremål i vila påverkas ändå av krafter, men krafterna är då lika stora och motsatt riktade.',
    },
    model: {
      title: 'Modell: krafter som pilar',
      formula: 'kraft anges med storlek (N) och riktning, ofta som en pil',
      symbols: [
        { symbol: 'F (kraft)', meaning: 'en påverkan som kan ändra ett föremåls rörelse', unit: 'newton, N' },
        { symbol: 'kraftpil', meaning: 'en pil vars längd visar kraftens storlek och riktning' },
        { symbol: 'balans', meaning: 'krafterna tar ut varandra, rörelsen ändras inte' },
        { symbol: 'friktion', meaning: 'kraft som bromsar rörelse mellan två ytor som rör vid varandra' },
      ],
      note: 'Exempel: en bok som ligger på ett bord påverkas av tyngdkraften nedåt och en lika stor normalkraft uppåt. Pilarna är lika långa och boken ligger stilla.',
    },
    misconceptions: [
      { myth: 'Ett föremål som står stilla påverkas inte av några krafter.', correction: 'Ett föremål i vila påverkas av krafter, men de är i balans. Ett bord påverkas av tyngdkraften nedåt och av golvets stödjande kraft uppåt.' },
      { myth: 'Rörelse kräver en ständig kraft.', correction: 'Ett föremål i rörelse fortsätter röra sig om ingen kraft bromsar det. Det är friktion och luftmotstånd som gör att det saktar in, inte brist på kraft.' },
      { myth: 'Friktion är alltid av ondo.', correction: 'Friktion behövs för att vi ska kunna gå, hålla i saker och bromsa bilar. Nackdelen är att energi blir värme, men utan friktion skulle inget stanna.' },
      { myth: 'En tung sten faller snabbare än en lätt sten för att den har mer kraft.', correction: 'Utan luftmotstånd faller alla föremål lika snabbt, eftersom tyngdkraften ökar i samma takt som massan. Det är luftmotståndet som gör skillnad.' },
    ],

    pitfall: {
      myth: 'Att ett föremål alltid stannar när ingen kraft knuffar på det och att friktion bara är något negativt.',
      correction: 'Utan friktion skulle rörelse inte kunna bromsas och vi kunde inte gå. Friktion är nödvändig men kostar energi i maskiner.',
    },
    inquiry: 'Mät friktionskraften för en kloss på tre underlag och med två olika vikter. Rita ett diagram och förklara hur ytan och vikten påverkar friktionen.',
    assessment: 'Du visar att du kan området när du kan förklara kraftbalans, tröghet och friktion och beräkna medelhastighet.',
  },

  'Tyngdkraft och gravitation': {
    figures: ['massa-tyngd'],
    intro: [
      'Allt som har massa drar till sig annat som har massa. Det kallas gravitation. På jorden märker vi den som tyngdkraft, som drar oss nedåt och ger föremål vikt. I det här kapitlet lär du dig skillnaden mellan massa och tyngd och hur gravitationen styr både fall och himlakroppars rörelser.',
      'Du ska också kunna förklara varför astronauter väger mindre på månen och varför satelliter inte faller ned.',
    ],
    parts: [
      {
        heading: 'Massa och tyngd',
        paragraphs: [
          'Massa är mängden materia och mäts i kilogram. Massan ändras inte när du flyttar dig till en annan plats. Tyngd är den kraft som gravitationen utövar på massan och mäts i newton. På jorden ger varje kilogram en tyngd på ungefär 10 newton.',
          'På månen är gravitationen cirka en sjättedel av jordens. En person med massan 60 kg har samma massa på månen men väger bara cirka 100 N i stället för 600 N. Därför kan astronauter hoppa högre, men det krävs lika mycket kraft att ändra rörelsen eftersom massan är densamma.',
          'Massan är en egenskap hos föremålet och ändras inte när du flyttar det, medan tyngden är en kraft som beror på gravitationen. Därför väger en astronaut mindre på månen men har samma massa som på jorden. I vardagen blandas orden ofta ihop, men i fysiken är skillnaden viktig.',
        ],
      },
      {
        heading: 'Fall och luftmotstånd',
        paragraphs: [
          'Utan luftmotstånd faller alla föremål med samma acceleration, oberoende av massa. En fjäder och en sten som släpps i vakuum träffar marken samtidigt. I luft däremot bromsas lätta föremål mer av luftmotståndet, och därför faller fjädern långsammare.',
          'Ett fallande föremål ökar sin hastighet hela tiden. När luftmotståndet blir lika stort som tyngdkraften slutar hastigheten att öka, och föremålet faller med konstant hastighet. Det kallas terminalhastighet och förklarar varför regndroppar inte träffar oss med enorm fart.',
          'Utan luftmotstånd faller alla föremål med samma acceleration, oavsett massa. Luftmotståndet ökar med hastigheten och med föremålets form och yta, vilket är därför en fallskärm saktar ned. När luftmotståndet blir lika stort som tyngdkraften faller föremålet med jämn hastighet.',
        ],
      },
      {
        heading: 'Gravitation i rymden',
        paragraphs: [
          'Gravitationen håller månen i bana runt jorden och planeterna i bana runt solen. En satellit faller hela tiden mot jorden, men eftersom den rör sig snabbt i sidled missar den jorden och fortsätter i bana. Det kallas omloppsbana och är samma princip som när man svänger ett snöre med en sten.',
          'Gravitationen avtar med avståndet men når mycket långt. Den håller samman galaxer och styr stjärnors rörelse. Svarta hål är områden där gravitationen är så stark att inte ens ljus kan undkomma, vilket visar hur extrem gravitation kan bli.',
          'Gravitationen verkar mellan alla föremål med massa och blir svagare när avståndet ökar. Den håller månen i bana runt jorden och planeterna i bana runt solen. Rymdfarkoster kan använda gravitationen vid planeter för att ändra riktning utan att använda bränsle.',
        ],
      },
    ],
    concepts: [
      { term: 'massa', text: 'Mängden materia i ett föremål, mätt i kilogram, som är densamma överallt.' },
      { term: 'tyngd', text: 'Den kraft som gravitationen utövar på en massa, mätt i newton.' },
      { term: 'gravitation', text: 'Den attraherande kraft som finns mellan allt som har massa.' },
      { term: 'omloppsbana', text: 'En bana där ett föremål faller mot en himlakropp men rör sig tillräckligt snabbt i sidled för att missa den.' },
      { term: 'terminalhastighet', text: 'Den högsta hastighet ett fallande föremål når när luftmotståndet balanserar tyngdkraften.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför massa och tyngd',
      steps: [
        { label: '1. Väg massan', text: 'En väska har massan 5 kg på en balansvåg.' },
        { label: '2. Beräkna tyngden', text: 'Tyngd = massa · 10 N/kg = 5 kg · 10 N/kg = 50 N på jorden.' },
        { label: '3. Flytta till månen', text: 'Gravitationen är ungefär en sjättedel, alltså cirka 8 N.' },
        { label: '4. Kontrollera massan', text: 'Massan är fortfarande 5 kg, eftersom mängden materia inte ändras.' },
        { label: '5. Slutsats', text: 'Tyngden beror på platsen, massan gör det inte.' },
      ],
    },
    connections: [
      'Gravitation knyter ihop mekanik med astronomi och förklarar både fall på jorden och planeternas rörelser.',
      'Kapitlet förbereder arbetet med kraft, acceleration och energi i högre årskurser.',
    ],
    summary: [
      'Massa är mängden materia och ändras inte, medan tyngd är gravitationens kraft och beror på platsen. På jorden ger 1 kg ungefär 10 N.',
      'Utan luftmotstånd faller alla föremål lika snabbt. Gravitationen håller himlakroppar i omloppsbana och avtar med avståndet.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan massa och tyngd.',
      'Kunna beräkna tyngden för en given massa på jorden.',
      'Kunna förklara varför föremål faller lika snabbt i vakuum.',
      'Kunna förklara vad terminalhastighet är.',
      'Kunna förklara varför en satellit inte faller ned.',
      'Kunna ge exempel på gravitationens betydelse i rymden.',
    ],
    process: {
      title: 'Jämför massa och tyngd i försök',
      steps: [
        { label: '1. Mät massan', text: 'Väg ett föremål på en balansvåg eller digital våg. Massan anges i kilogram eller gram och ändras inte om du flyttar föremålet till en annan plats.' },
        { label: '2. Mät tyngdkraften', text: 'Häng samma föremål i en dynamometer. Dynamometern mäter tyngdkraften i newton, och för en massa på 1 kg visar den ungefär 10 N här på jorden.' },
        { label: '3. Jämför flera massor', text: 'Upprepa med 0,5 kg och 2 kg och se att tyngdkraften ökar i samma takt som massan. Sambandet är proportionellt.' },
        { label: '4. Släpp från samma höjd', text: 'Släpp en tung och en lätt boll samtidigt från samma höjd. Utan betydande luftmotstånd slår de i golvet nästan samtidigt.' },
        { label: '5. Prova med luftmotstånd', text: 'Upprepa med ett papper i stället för en boll. Papperet faller långsammare eftersom luftmotståndet bromsar det mycket mer i förhållande till dess massa.' },
        { label: '6. Förklara skillnaden', text: 'Sammanfatta att massa är en egenskap hos föremålet och tyngd är en kraft. På månen skulle tyngden bli ungefär en sjättedel, men massan vore densamma.' },
      ],
      note: 'Massa mäts i kilogram (kg) och tyngd i newton (N). Sambandet är tyngd = massa · tyngdaccelerationen, ungefär 10 N/kg vid jordytan.',
    },
    model: {
      title: 'Modell: massa och tyngd',
      formula: 'tyngd = massa · 10 N/kg',
      symbols: [
        { symbol: 'm (massa)', meaning: 'hur mycket materia ett föremål innehåller, ändras inte med platsen', unit: 'kilogram, kg' },
        { symbol: 'F (tyngd)', meaning: 'den kraft som tyngdkraften drar med', unit: 'newton, N' },
        { symbol: 'g (tyngdacceleration)', meaning: 'hur starkt tyngdkraften drar, ungefär 10 N/kg vid jordytan' },
      ],
      note: 'Exempel: en ryggsäck med massan 6 kg har tyngden 6 · 10 = 60 N på jorden. På månen skulle tyngden vara ungefär 10 N, men massan fortfarande 6 kg.',
    },
    misconceptions: [
      { myth: 'Massa och tyngd är samma sak.', correction: 'Massa är mängd materia i kilogram och gäller överallt. Tyngd är en kraft i newton som beror på var föremålet befinner sig.' },
      { myth: 'Astronauter svävar i rymden för att det inte finns någon gravitation.', correction: 'Gravitationen finns även i rymden, men astronauterna och rymdstationen faller runt jorden tillsammans. Det kallas tyngdlöshet.' },
      { myth: 'Tyngre föremål faller snabbare i alla lägen.', correction: 'Utan luftmotstånd faller föremål lika snabbt oavsett massa. Det är luftmotståndet som gör att ett papper faller långsammare än en sten.' },
      { myth: 'Gravitationen är starkast längst upp i ett berg.', correction: 'Gravitationen avtar lite när avståndet till jordens centrum ökar, alltså blir den svagare högre upp. Skillnaden är mycket liten i vardagen.' },
    ],

    pitfall: {
      myth: 'Att massa och tyngd är samma sak och att tunga föremål alltid faller snabbare än lätta.',
      correction: 'Massa mäts i kilogram och tyngd i newton. I vakuum faller alla föremål lika snabbt oberoende av massa.',
    },
    inquiry: 'Släpp två föremål med olika massa samtidigt från samma höjd. Upprepa med ett pappersark och en hopskrynklad pappersboll och förklara skillnaden med luftmotstånd.',
    assessment: 'Du visar att du kan området när du kan skilja massa från tyngd, beräkna tyngd och förklara fall och omloppsbanor.',
  },

  'Väder och vattnets kretslopp': {
    figures: ['vattenkretslopp'],
    intro: [
      'Väder uppstår när solen värmer jorden ojämnt. Varm luft stiger, kall luft sjunker, och fuktighet i luften bildar moln och nederbörd. I det här kapitlet lär du dig hur vattnets kretslopp fungerar och hur temperatur, lufttryck och vind skapar väder.',
      'Du ska också kunna förklara skillnaden mellan väder och klimat och varför moln och regn bildas.',
    ],
    parts: [
      {
        heading: 'Vattnets kretslopp',
        paragraphs: [
          'Vatten avdunstar från hav, sjöar och mark när solen värmer det. Växter avger också vattenånga genom transpiration. Ångan stiger, kyls ned och kondenseras till små droppar som bildar moln. När dropparna blir tillräckligt stora faller de som regn eller snö.',
          'En del vatten rinner på ytan tillbaka till havet, en del tränger ned i marken och bildar grundvatten. Grundvattnet kan senare komma upp i källor och vattendrag. Kretsloppet drivs av solenergi och gravitation och återanvänder samma vatten om och om igen.',
          'Vatten avdunstar, kondenserar till moln, faller som nederbörd och rinner tillbaka till hav och sjöar. Solen driver hela kretsloppet genom att tillföra energi. Mängden vatten på jorden är i stort sett konstant, men fördelningen mellan hav, is, mark och luft ändras ständigt.',
        ],
      },
      {
        heading: 'Lufttryck, vind och moln',
        paragraphs: [
          'Luft har vikt och utövar ett tryck. Trycket avtar med höjden, eftersom det finns mindre luft ovanför. Varm luft är lättare och stiger, vilket skapar lågt tryck vid marken, medan kall luft sjunker och ger högt tryck. Vind uppstår när luft rör sig från högt till lågt tryck.',
          'När varm och fuktig luft stiger kyls den ned och vattenångan kondenseras till moln. Om luften tvingas upp över en bergskedja bildas nederbörd på lovartsidan och torrare förhållanden på läsidan. Därför kan ett bergområde vara regnigt på ena sidan och torrt på den andra.',
          'Lufttrycket beror på hur mycket luft som finns ovanför en plats, och det avtar med höjden. Vind uppstår när luft rör sig från högtryck till lågtryck, och ju större skillnad, desto starkare vind. Moln bildas där fuktig luft stiger och kyls, oftast vid lågtryck och vid berg.',
        ],
      },
      {
        heading: 'Väder och klimat',
        paragraphs: [
          'Väder är tillståndet i atmosfären just nu eller de närmaste dagarna: temperatur, nederbörd, vind och molnighet. Klimat är det genomsnittliga vädret under lång tid, oftast 30 år. En kall dag säger inget om klimatet, men en lång rad av varmare år gör det.',
          'Klimatet påverkas av breddgrad, höjd över havet, närhet till hav och vindriktning. Sverige har kustklimat i söder och mer inlandsklimat i norr. Att skilja på väder och klimat är viktigt för att förstå rapporter om klimatförändringar.',
          'Vädret beskriver tillståndet just nu, medan klimatet är genomsnittet över decennier. Ett enskilt regnväder säger inget om klimatet, men långa mätserier visar tydliga förändringar. Meteorologer använder modeller och mätningar för att förutsäga väder, medan klimatmodeller räknar över långa tidsperioder.',
        ],
      },
    ],
    concepts: [
      { term: 'avdunstning', text: 'När vatten övergår från flytande form till vattenånga, ofta när det värms av solen.' },
      { term: 'kondensation', text: 'När vattenånga kyls ned och blir små vattendroppar, till exempel i moln.' },
      { term: 'lufttryck', text: 'Den kraft som luften utövar per yta, som avtar med höjden.' },
      { term: 'väder', text: 'Tillståndet i atmosfären vid en viss plats och tid, med temperatur, vind och nederbörd.' },
      { term: 'klimat', text: 'Det genomsnittliga vädret på en plats under lång tid, oftast 30 år.' },
    ],
    example: {
      title: 'Genomfört exempel: bilda moln i ett glas',
      steps: [
        { label: '1. Förbered', text: 'Häll varmt vatten i en glasburk och lägg ett lock ovanpå.' },
        { label: '2. Observera', text: 'Vattenånga stiger från ytan och fyller utrymmet.' },
        { label: '3. Kyl', text: 'Lägg is på locket så att ångan kyls ned.' },
        { label: '4. Se resultatet', text: 'Små droppar bildas på lockets undersida, som ett moln.' },
        { label: '5. Förklara', text: 'Vattenångan kondenseras när den kyls ned. Samma sak händer när moln bildas i atmosfären.' },
      ],
    },
    connections: [
      'Vattnets kretslopp knyter ihop fysik, kemi och biologi och förklarar både nederbörd och grundvatten.',
      'Skillnaden mellan väder och klimat är grundläggande för att förstå klimatförändringar.',
    ],
    summary: [
      'Vattnets kretslopp drivs av solenergi och gravitation: vatten avdunstar, kondenseras till moln och faller som nederbörd. Lufttryck och temperatur skapar vind och moln.',
      'Väder är tillståndet just nu, medan klimat är genomsnittet under lång tid.',
    ],
    exam: [
      'Kunna beskriva vattnets kretslopp i fyra steg.',
      'Kunna förklara vad som driver kretsloppet.',
      'Kunna förklara varför moln bildas.',
      'Kunna förklara hur vind uppstår.',
      'Kunna förklara varför lufttrycket avtar med höjden.',
      'Kunna skilja på väder och klimat.',
    ],
    process: {
      title: 'Följ vattnet genom väder och kretslopp',
      steps: [
        { label: '1. Avdunstning', text: 'Solen värmer vatten i hav, sjöar och mark så att det övergår till vattenånga. Växter bidrar också genom att avge vattenånga från bladen.' },
        { label: '2. Uppstigning och kylning', text: 'Varm och fuktig luft stiger eftersom den är lättare än kall luft. När luften stiger kyls den, och då kan vattenångan kondensera till små droppar.' },
        { label: '3. Moln bildas', text: 'Dropparna samlas kring små partiklar och bildar moln. Molnen kan bestå av vattendroppar eller, om det är tillräckligt kallt, av iskristaller.' },
        { label: '4. Nederbörd', text: 'När dropparna blir tillräckligt stora faller de som regn, hagel eller snö. Vad som faller beror på temperaturen genom luftlagren.' },
        { label: '5. Vattnet återvänder', text: 'En del vatten rinner ovan jord till sjöar och hav, en del tränger ned i marken och blir grundvatten. Växter och djur tar upp en del och lämnar tillbaka det genom andning och urin.' },
        { label: '6. Koppla till vädret', text: 'Kombinera stegen och förklara varför det regnar mer på vissa platser. Lufttryck, vindar och berg gör att luften tvingas stiga och kylas just där.' },
      ],
      note: 'Vattnets kretslopp drivs av solens energi. Vinden flyttar molnen, men det är temperatur och lufttryck som avgör om det blir regn.',
    },
    model: {
      title: 'Modell: vädrets byggstenar',
      formula: 'lufttryck + temperatur + fuktighet = väder',
      symbols: [
        { symbol: 'lufttryck', meaning: 'hur hårt luften pressar mot marken, mäts i hektopascal (hPa)' },
        { symbol: 'temperatur', meaning: 'hur varm luften är, mäts i grader Celsius (°C)' },
        { symbol: 'luftfuktighet', meaning: 'hur mycket vattenånga luften innehåller' },
        { symbol: 'högtryck', meaning: 'område med högre lufttryck, ger ofta klart väder' },
      ],
      note: 'I ett högtryck sjunker luften och vädret blir oftast klart. I ett lågtryck stiger luften, molnen bildas och det blir regn eller snö.',
    },
    misconceptions: [
      { myth: 'Vatten tar slut när det avdunstar.', correction: 'Vattnet finns kvar som vattenånga i luften och återvänder som regn eller snö. I kretsloppet försvinner ingen vattenmängd.' },
      { myth: 'Moln är vattenånga som syns.', correction: 'Vattenånga är osynlig. Molnen består av små flytande droppar eller iskristaller som har kondenserat.' },
      { myth: 'Det regnar för att det är kallt.', correction: 'Regn uppstår när fuktig luft stiger och kyls så att vattenångan kondenserar. Kyla behövs i processen, men kallt väder ensamt ger inget regn.' },
      { myth: 'Väder och klimat är samma sak.', correction: 'Väder är tillståndet här och nu, medan klimat är det genomsnittliga vädret över många år. Ett kallt dygn säger inget om klimatet.' },
    ],

    pitfall: {
      myth: 'Att moln består av vattenånga och att en kall dag motsäger ett varmare klimat.',
      correction: 'Moln består av små vattendroppar eller iskristaller, inte av ånga. Enstaka kalla dagar säger inget om klimatet, som är ett genomsnitt över decennier.',
    },
    inquiry: 'Gör en moln i burk och mät Temperaturen före och efter kylning. Rita en enkel modell av vattnets kretslopp och sätt ut avdunstning, kondensation och nederbörd.',
    assessment: 'Du visar att du kan området när du kan beskriva kretsloppet, förklara molnbildning och skilja väder från klimat.',
  },

  'Solsystemet och himlakroppar': {
    figures: ['solsystemet'],
    intro: [
      'Solsystemet består av solen, åtta planeter, dvärgplaneter, månar och en mängd små himlakroppar som asteroider och kometer. Solen står för merparten av systemets massa och håller allt i bana med sin gravitation. I det här kapitlet lär du dig ordningen i solsystemet och hur himlakropparna rör sig.',
      'Du ska också kunna förklara varför vi har dag och natt, årstider och månens faser.',
    ],
    parts: [
      {
        heading: 'Solen och planeterna',
        paragraphs: [
          'Solen är en stjärna som producerar energi genom fusion i sin kärna. Dess energi strålar ut och värmer planeterna. Planeterna i ordning från solen är Merkurius, Venus, jorden, Mars, Jupiter, Saturnus, Uranus och Neptunus. De fyra inre är små och steniga, medan de fyra yttre är stora gas- eller isjättar.',
          'Alla planeter rör sig i ungefär cirkulära banor i samma plan och i samma riktning. Det beror på hur solsystemet bildades ur ett roterande moln av gas och stoft. Jupiter är störst och har många månar, medan Merkurius är minst och ligger närmast solen.',
          'Solen är en stjärna och solsystemets centrum, och den står för nästan all massa i systemet. De åtta planeterna kretsar runt den i nästan cirkulära banor, och de inre planeterna är steniga medan de yttre är stora gas- eller isplaneter. Avstånden är så stora att de knappt går att föreställa sig.',
        ],
      },
      {
        heading: 'Dag, natt och årstider',
        paragraphs: [
          'Jorden roterar ett varv kring sin axel på cirka 24 timmar, vilket ger dag och natt. Den sida som vänds mot solen har dag, den andra har natt. Samtidigt kretsar jorden kring solen på cirka 365 dagar, vilket ger ett år.',
          'Jordens axel lutar cirka 23 grader. Därför träffar solens strålar olika delar av jorden olika snett under året, och dagarna blir olika långa. Det är lutningen, inte avståndet till solen, som ger årstiderna. På norra halvklotet är det sommar när nordpolen lutar mot solen.',
          'Jordens rotation ger dygn och dess kretslopp ger år, medan axelns lutning ger årstiderna. Lutningen gör att solen står högre på sommaren och dagarna blir längre. Vid ekvatorn märks årstiderna mindre, eftersom ljusets vinkel varierar mindre där.',
        ],
      },
      {
        heading: 'Månen och andra himlakroppar',
        paragraphs: [
          'Månen kretsar kring jorden på cirka 27 dagar och visar alltid samma sida mot oss. Månens faser beror på hur mycket av den solbelysta sidan vi ser från jorden. Nymåne, halvmåne och fullmåne är olika lägen i denna cykel.',
          'Månens gravitation orsakar tidvatten genom att dra olika hårt på olika delar av jorden. Asteroider finns främst i ett bälte mellan Mars och Jupiter, och kometer kommer från systemets ytterkanter med långa banor. Rymdforskning med teleskop och rymdsonder har gett oss kunskap om dessa avlägsna världar.',
          'Månen är jordens enda naturliga satellit och påverkar tidvattnet med sin dragningskraft. Andra himlakroppar är asteroider, kometer och dvärgplaneter som Pluto. Solsystemet är en liten del av Vintergatan, och ljuset från de närmaste stjärnorna tar flera år att nå oss.',
        ],
      },
    ],
    concepts: [
      { term: 'solsystemet', text: 'Solen och alla himlakroppar som kretsar kring den, som planeter, månar och kometer.' },
      { term: 'planet', text: 'En stor himlakropp som kretsar kring solen och har rensat sin bana från andra objekt.' },
      { term: 'rotation', text: 'När en himlakropp snurrar kring sin egen axel, vilket ger dag och natt på jorden.' },
      { term: 'axelns lutning', text: 'Jordaxelns lutning på cirka 23 grader som ger årstiderna.' },
      { term: 'månfas', text: 'Hur mycket av månens solbelysta sida som syns från jorden.' },
    ],
    example: {
      title: 'Genomfört exempel: modellera årstiderna',
      steps: [
        { label: '1. Ställ upp', text: 'Sätt en lampa i mitten som sol och en jordglob på avstånd.' },
        { label: '2. Luta globen', text: 'Luta globen ungefär 23 grader och behåll lutningen.' },
        { label: '3. Flytta globen', text: 'Flytta globen runt lampan i en cirkel och observera norra halvklotet.' },
        { label: '4. Jämför lägen', text: 'När nordpolen lutar mot lampan är det sommar i norr, i motsatt läge vinter.' },
        { label: '5. Slutsats', text: 'Årstiderna beror på lutningen, inte på avståndet till solen.' },
      ],
    },
    connections: [
      'Solsystemet knyter ihop gravitation, energi och rörelse med astronomi och ger perspektiv på jordens plats i universum.',
      'Kunskaperna om årstider och månfaser återkommer i geografi och i observationer av himlen.',
    ],
    summary: [
      'Solsystemet består av solen, åtta planeter och många mindre himlakroppar. Planeterna rör sig i banor kring solen på grund av gravitationen.',
      'Jordens rotation ger dag och natt, och axelns lutning ger årstiderna. Månens faser beror på vilken del av den solbelysta sidan vi ser.',
    ],
    exam: [
      'Kunna namnge planeterna i ordning från solen.',
      'Kunna skilja på inre och yttre planeter.',
      'Kunna förklara varför vi har dag och natt.',
      'Kunna förklara varför vi har årstider.',
      'Kunna förklara varför månen visar olika faser.',
      'Kunna ge exempel på andra himlakroppar i solsystemet.',
    ],
    process: {
      title: 'Förklara dag, natt och årstider',
      steps: [
        { label: '1. Jorden roterar', text: 'Jorden snurrar ett varv kring sin egen axel på ungefär 24 timmar. Den sida som är vänd mot solen har dag, den andra har natt.' },
        { label: '2. Solen står olika högt', text: 'Under dygnet ändras solens höjd över horisonten eftersom vi rör oss med jorden. Det ger morgon, middag och kväll och förklarar varför skuggor flyttar sig.' },
        { label: '3. Jorden kretsar runt solen', text: 'Samtidigt rör sig jorden i en bana runt solen och fullbordar ett varv på ungefär 365 dagar. Det är ett år.' },
        { label: '4. Axelns lutning', text: 'Jordaxeln lutar ungefär 23 grader och pekar åt samma håll hela året. Därför träffar solens strålar Sverige i olika vinkel under året.' },
        { label: '5. Årstiderna uppstår', text: 'När norra halvklotet lutar mot solen blir dagarna längre och ljuset starkare, och då har vi sommar. Ett halvår senare är det tvärtom.' },
        { label: '6. Månen och månaderna', text: 'Månen kretsar runt jorden på ungefär 29 dygn, och dess fas beror på hur stor del av den upplysta sidan vi ser. Månens dragningskraft ger också tidvatten.' },
      ],
      note: 'Årstiderna beror på jordaxelns lutning, inte på avståndet till solen. Jorden är faktiskt närmast solen i januari, alltså under vår vinter.',
    },
    model: {
      title: 'Modell: jordens rörelser',
      formula: 'rotation ett varv per dygn | kretslopp ett varv per år | axellutning cirka 23 grader',
      symbols: [
        { symbol: 'rotation', meaning: 'jordens snurrning kring sin egen axel, ger dygn' },
        { symbol: 'kretslopp', meaning: 'jordens bana runt solen, ger år' },
        { symbol: 'axellutning', meaning: 'jordaxelns lutning som ger årstiderna' },
        { symbol: 'månfas', meaning: 'den synliga delen av månens upplysta sida' },
      ],
      note: 'Modellen förklarar också varför polardag och polarnatt finns: vid polerna kan solen vara uppe eller nere ett helt dygn beroende på årstid.',
    },
    misconceptions: [
      { myth: 'Årstiderna beror på att jorden är närmare solen på sommaren.', correction: 'Avståndet varierar bara några procent och jorden är närmast solen i januari. Årstiderna beror på att jordaxeln lutar.' },
      { myth: 'Det blir mörkt på natten för att månen skymmer solen.', correction: 'Natten uppstår för att jorden roterar så att vår sida vänds bort från solen. Månförmörkelser och solförmörkelser är något annat.' },
      { myth: 'Solen kretsar runt jorden.', correction: 'Jorden och de andra planeterna kretsar runt solen. Att solen ser ut att röra sig över himlen beror på jordens rotation.' },
      { myth: 'Månen syns bara på natten.', correction: 'Månen kan synas även på dagen när den befinner sig på himlen samtidigt som solen. Hur mycket vi ser beror på månens fas och läge.' },
    ],

    pitfall: {
      myth: 'Att årstiderna beror på jordens avstånd till solen och att månen lyser av egen kraft.',
      correction: 'Årstiderna beror på jordaxelns lutning. Månen lyser genom att reflektera solljus, den har ingen egen ljuskälla.',
    },
    inquiry: 'Bygg en modell av solsystemet med rätt ordning och ungefärliga avstånd. Använd en lampa och en glob för att visa varför norra halvklotet har sommar.',
    assessment: 'Du visar att du kan området när du kan beskriva solsystemets uppbyggnad och förklara dag, natt, årstider och månfaser.',
  },
};
