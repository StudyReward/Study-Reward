// Teorikapitel för kemi i årskurs 4. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const kemi4 = {
  'Vad är materia?': {
    figures: ['partikelmodell'],
    intro: [
      'Allt som har massa och tar plats är materia: vatten, luft, sten, trä, glas och din egen kropp. Materia består av mycket små partiklar som du inte kan se med blotta ögat, men som förklarar varför ämnen beter sig som de gör. I det här kapitlet lär du dig vad materia är, hur man beskriver ett ämne med egenskaper och hur partikelmodellen hjälper oss att förstå det vi observerar.',
      'Du behöver kunna skilja på ett ämne och ett material, känna igen typiska egenskaper som färg, hårdhet, densitet och löslighet, och förklara varför samma ämne kan se olika ut i olika former.',
    ],
    parts: [
      {
        heading: 'Materia består av partiklar',
        paragraphs: [
          'Ett ämne är en sorts materia med bestämda egenskaper, till exempel rent vatten eller rent järn. Ett material är det vi använder när vi bygger något, och det kan bestå av flera ämnen, som en legering eller en plastblandning. Partiklarna i ett ämne är alltid desamma, oavsett om ämnet är i fast form, flytande form eller gasform.',
          'Partikelmodellen är en förenkling: vi tänker oss att ämnet består av små kulor som rör sig olika mycket beroende på temperatur. Modellen förklarar varför socker löses upp, varför vatten avdunstar och varför en gas fyller hela behållaren. En modell är inte en bild av verkligheten utan ett verktyg för att förklara observationer.',
          'Partiklarna är så små att de inte går att se med blotta ögat, men deras rörelse förklarar mycket av det vi kan iaktta. När du känner doften av nybakat bröd har aromämnen lämnat brödet som partiklar och spridits genom luften till näsan. På samma sätt sprider sig färgämnet i ett glas vatten utan att du rör om, eftersom partiklarna rör sig slumpmässigt åt alla håll. Modellen med partiklar är alltså inte bara en bild – den hjälper oss att förutsäga vad som händer när ett ämne värms, blandas eller pressas samman.',
        ],
      },
      {
        heading: 'Egenskaper man kan undersöka',
        paragraphs: [
          'För att beskriva ett ämne använder vi egenskaper som går att observera eller mäta. Färg, glans, hårdhet och genomskinlighet ser vi direkt. Andra egenskaper kräver undersökning: om ämnet leder ström, om det är magnetiskt, om det löser sig i vatten och om det flyter eller sjunker.',
          'Densitet är en viktig egenskap. Den beskriver hur mycket massa en viss volym har. Ett ämne med lägre densitet än vatten flyter, medan ett ämne med högre densitet sjunker. Ett gem av järn sjunker, medan en bit trä flyter, trots att båda är fasta ämnen. Det är densiteten, inte hårdheten, som avgör om något flyter.',
          'Egenskaper delas ofta i två grupper. Fysikaliska egenskaper, som färg, glans, smältpunkt och densitet, kan undersökas utan att ämnet förändras till något nytt. Kemiska egenskaper handlar i stället om hur ämnet reagerar, till exempel om det brinner, rostar eller reagerar med syra. Skillnaden är viktig när du ska avgöra om en förändring är fysikalisk eller kemisk: om ämnet är detsamma efteråt har du bara undersökt en fysikalisk egenskap.',
        ],
      },
      {
        heading: 'Rent ämne eller blandning?',
        paragraphs: [
          'Ett rent ämne består av bara en sorts partiklar. En blandning består av två eller flera ämnen som är blandade men inte kemiskt förenade. Saltvatten är en blandning av salt och vatten, och luft är en blandning av flera gaser. I en blandning kan delarna ofta separeras med fysikaliska metoder, som filtrering eller avdunstning.',
          'Skillnaden är viktig i laboratoriet. När du skriver att du undersöker "vatten" måste du veta om du menar rent vatten eller kranvatten, som innehåller lösta salter. Två till synes likadana prover kan ge olika resultat om det ena är en blandning.',
          'En blandning kan delas upp i sina beståndsdelar med fysikaliska metoder, eftersom ämnena inte har reagerat med varandra. En lösning av salt i vatten kan återställas genom att vattnet får avdunsta, och en blandning av järnfilspån och sand kan delas med en magnet. Ett rent ämne kan däremot inte delas upp på det sättet, eftersom det bara består av en sorts partiklar. Att kunna skilja på rent ämne och blandning är grunden för all separation och analys i kemin.',
        ],
      },
    ],
    concepts: [
      { term: 'materia', text: 'Allt som har massa och tar plats, till exempel vatten, luft, sten och levande organismer.' },
      { term: 'partikel', text: 'En mycket liten byggsten som materia består av och som förklarar ämnets egenskaper i partikelmodellen.' },
      { term: 'egenskap', text: 'En mätbar eller observerbar kvalitet hos ett ämne, till exempel färg, hårdhet, densitet eller löslighet.' },
      { term: 'densitet', text: 'Hur mycket massa en viss volym av ett ämne har. Låg densitet jämfört med vatten gör att ämnet flyter.' },
      { term: 'blandning', text: 'Två eller flera ämnen som är blandade men inte kemiskt förenade, till exempel saltvatten eller luft.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök om ett ämne är en blandning',
      steps: [
        { label: '1. Ställ frågan', text: 'Är kranvatten ett rent ämne eller en blandning?' },
        { label: '2. Planera', text: 'Häll lite kranvatten i en ren skål och låt den stå framme.' },
        { label: '3. Observera', text: 'När vattnet avdunstat syns en tunn vit rand av salter i skålen.' },
        { label: '4. Tolka', text: 'Randen visar att det fanns lösta ämnen i vattnet. Kranvatten är alltså en blandning.' },
        { label: '5. Slutsats', text: 'Ett rent ämne skulle inte lämna någon rest efter avdunstning. Partikelmodellen förklarar det: vattnet lämnar skålen som gas, medan salterna stannar.' },
      ],
    },
    connections: [
      'Materia och partiklar återkommer i alla kemikapitel. Aggregationstillstånd, lösningar, filtrering och kemiska reaktioner förklaras alla med samma partikelmodell.',
      'Densitet och löslighet knyter ihop kemin med vardagen: varför olja flyter på vatten, varför socker försvinner i te och varför en sten sjunker.',
    ],
    summary: [
      'Materia är allt som har massa och volym och består av partiklar. Ett ämne beskrivs med egenskaper som densitet, löslighet och ledningsförmåga, och en blandning består av flera ämnen som kan separeras.',
      'Partikelmodellen är ett verktyg för att förklara observationer, inte en exakt bild av verkligheten.',
    ],
    exam: [
      'Kunna förklara vad materia är och ge exempel på olika slags materia.',
      'Kunna beskriva vad partikelmodellen innebär och vad den används till.',
      'Kunna skilja på ett ämne och ett material.',
      'Kunna namnge och undersöka minst fyra egenskaper hos ett ämne.',
      'Kunna förklara varför densitet avgör om något flyter eller sjunker.',
      'Kunna skilja på rent ämne och blandning med ett eget exempel.',
    ],
    process: {
      title: 'Så undersöker du ett ämnes egenskaper',
      steps: [
        { label: '1. Bestäm vad du ska undersöka', text: 'Välj en egenskap som går att mäta eller iaktta, till exempel om ämnet är hårt, glansigt, leder värme eller löser sig i vatten. Skriv frågan innan du börjar.' },
        { label: '2. Mät massan', text: 'Väg en bestämd mängd av ämnet på en våg. Massan anges i gram eller kilogram och ändras inte när du flyttar ämnet.' },
        { label: '3. Mät volymen', text: 'Bestäm volymen med en mätcylinder om ämnet är flytande, eller genom att sänka ned det i vatten och läsa av hur mycket nivån stiger om det är fast.' },
        { label: '4. Beräkna densiteten', text: 'Dividera massan med volymen. Densiteten berättar hur mycket ett visst utrymme av ämnet väger och gör det möjligt att jämföra ämnen som ser likadana ut.' },
        { label: '5. Dra en slutsats', text: 'Jämför ditt värde med tabeller eller med ett annat ämne och förklara vad skillnaden beror på. Slutsatsen ska svara på frågan du ställde i steg 1.' },
      ],
      note: 'En egenskap är inte samma sak som en åsikt: den ska kunna mätas eller iakttas av någon annan med samma resultat.',
    },
    model: {
      title: 'Modell: densitet',
      formula: 'densitet = massa / volym',
      symbols: [
        { symbol: 'massa (m)', meaning: 'hur mycket ämnet väger', unit: 'gram, g' },
        { symbol: 'volym (V)', meaning: 'hur stor plats ämnet tar', unit: 'kubikcentimeter, cm³' },
        { symbol: 'densitet (ρ)', meaning: 'massa per volym', unit: 'gram per kubikcentimeter, g/cm³' },
      ],
      note: 'Vatten har densiteten 1,0 g/cm³. Ett ämne med högre densitet sjunker i vatten, ett med lägre flyter. Exempel: 27 g aluminium med volymen 10 cm³ ger 27/10 = 2,7 g/cm³.',
    },
    misconceptions: [
      { myth: 'Stora föremål väger alltid mer än små.', correction: 'Vikten beror på både storlek och densitet. En liten spik av järn väger mer än en stor bit frigolit, eftersom järn har mycket högre densitet.' },
      { myth: 'Partiklarna i ett fast ämne står stilla.', correction: 'Partiklarna rör sig hela tiden, även i fast form. De sitter nära varandra och vibrerar på plats, men de är inte stilla.' },
      { myth: 'Ett ämne som ser ut som ett enda ämne är rent.', correction: 'Kranvatten och luft ser enhetliga ut men är blandningar. Rent betyder att det bara finns en sorts partiklar, vilket kräver en undersökning.' },
      { myth: 'Massa och volym är samma sak.', correction: 'Massa är mängden materia och mäts i gram. Volym är utrymmet ämnet tar och mäts i cm³ eller liter. Ett kilogram bomull har stor volym men liten densitet.' },
    ],

    pitfall: {
      myth: 'Att materia bara är sådant man kan se och ta på.',
      correction: 'Luft och andra gaser är också materia. De har massa och tar plats, även om de är osynliga och tunna.',
    },
    inquiry: 'Samla fem föremål av olika material. Undersök om de flyter eller sjunker, om de är magnetiska och om de löser sig i vatten. Gör en tabell och förklara resultaten med egenskaper och densitet.',
    assessment: 'Du visar att du kan området när du kan beskriva ett ämne med egenskaper, förklara en observation med partikelmodellen och skilja på blandning och rent ämne.',
  },

  'Fast, flytande och gasform': {
    figures: ['partikelmodell'],
    intro: [
      'Vatten kan vara is, flytande vatten eller ånga. Samma ämne, men tre olika aggregationstillstånd. Skillnaden beror på hur partiklarna rör sig och hur hårt de hålls samman, inte på att ämnet byts ut. I det här kapitlet lär du dig beskriva de tre tillstånden, förklara övergångarna mellan dem och koppla dem till temperatur och energi.',
      'Du ska kunna använda orden smältning, stelning, avdunstning, kokning, kondensering och sublimering, och förklara varför en blöt tröja torkar även när det inte är varmt.',
    ],
    parts: [
      {
        heading: 'De tre aggregationstillstånden',
        paragraphs: [
          'I fast form sitter partiklarna tätt ihop och rör sig bara genom att vibrera på sin plats. Därför har en fast kropp bestämd form och bestämd volym. I flytande form sitter partiklarna fortfarande nära varandra men kan glida omkring. Vätskan har bestämd volym men tar behållarens form. I gasform är avståndet mellan partiklarna stort och de rör sig snabbt åt alla håll. Gasen fyller hela behållaren och kan pressas samman.',
          'Samma ämne kan finnas i alla tre tillstånden beroende på temperatur och tryck. Järn är fast vid rumstemperatur men flytande i en smältugn. Kväve är gas vid rumstemperatur men blir flytande när det kyls kraftigt. Aggregationstillståndet är alltså en egenskap hos ämnet under vissa förhållanden, inte en ny sorts materia.',
          'Aggregationstillståndet bestäms av temperaturen och trycket, inte av ämnet i sig. Samma vatten kan vara is på sjön på vintern, flytande i glaset på bordet och ånga i luften ovanför en kastrull. För de flesta ämnen gäller att fast form finns vid låg temperatur och gasform vid hög, men det finns undantag: koldioxid blir fast först vid mycket låg temperatur och övergår direkt till gas vid normalt tryck.',
        ],
      },
      {
        heading: 'Övergångar mellan tillstånden',
        paragraphs: [
          'När ett fast ämne värms upp vibrerar partiklarna kraftigare. Vid smältpunkten lossnar de från sina fasta platser och ämnet blir flytande. Det kallas smältning. När vätskan kyls ned igen och partiklarna låses fast kallas det stelning. Is smälter vid 0 grader Celsius och vatten stelnar vid samma temperatur.',
          'När en vätska värms upp kan partiklar lämna ytan och bli gas. Det kallas avdunstning och sker vid alla temperaturer, men snabbare när det är varmt. Vid kokpunkten bildas gasbubblor inne i vätskan och hela vätskan övergår i gas. När gasen kyls ned och blir vätska igen kallas det kondensering, som när imma bildas på en kall flaska.',
          'Övergångarna har egna namn eftersom de beskriver olika riktningar. Fast till flytande kallas smältning, flytande till fast stelning, flytande till gas kokning eller avdunstning, och gas till flytande kondensering. Avdunstning sker även under kokpunkten, vilket förklarar varför en blöt handduk torkar i rumstemperatur och varför en pöl på asfalten försvinner en varm dag utan att någonsin koka.',
        ],
      },
      {
        heading: 'Energi och partiklarnas rörelse',
        paragraphs: [
          'För att ett ämne ska byta aggregationstillstånd krävs energi. När is smälter används energin till att lossa partiklarna från varandra, inte till att höja temperaturen. Därför stannar temperaturen vid 0 grader tills all is har smält. Samma sak gäller vid kokpunkten: temperaturen stiger inte förrän allt vatten har blivit ånga.',
          'När en gas kondenserar frigörs energi i stället. Det är därför ånga kan bränna huden värre än kokande vatten: när ångan kondenserar på huden avges mycket energi. Att förstå energin i övergångarna hjälper dig att förklara både matlagning och väder.',
          'Temperaturen är ett mått på partiklarnas genomsnittliga rörelseenergi. När temperaturen stiger rör sig partiklarna snabbare och tar mer plats, vilket är anledningen till att ämnen oftast utvidgas vid uppvärmning. Vid smältning och kokning används energin i stället till att övervinna krafterna mellan partiklarna, och därför stiger inte temperaturen under själva övergången. Det är därför en gryta med kokande vatten inte blir varmare än 100 °C, hur mycket plattan än värmer.',
        ],
      },
    ],
    concepts: [
      { term: 'aggregationstillstånd', text: 'Den form ett ämne har: fast, flytande eller gasform, beroende på hur partiklarna rör sig och hålls samman.' },
      { term: 'smältning', text: 'Övergången från fast form till flytande form när partiklarna lossnar från sina fasta platser.' },
      { term: 'stelning', text: 'Övergången från flytande form till fast form när partiklarna låses fast igen.' },
      { term: 'avdunstning', text: 'När partiklar lämnar en vätskas yta och blir gas, vilket sker vid alla temperaturer.' },
      { term: 'kondensering', text: 'Övergången från gasform till flytande form när gasen kyls ned, till exempel när imma bildas.' },
    ],
    example: {
      title: 'Genomfört exempel: följ vattnet genom ett dygn',
      steps: [
        { label: '1. Utgå från is', text: 'Lägg några isbitar i en glasbägare och mät temperaturen.' },
        { label: '2. Smältning', text: 'Isen smälter vid 0 grader. Temperaturen stiger inte förrän all is är borta.' },
        { label: '3. Uppvärmning', text: 'Vattnet värms upp och temperaturen stiger mot 100 grader.' },
        { label: '4. Kokning', text: 'Vid 100 grader bildas ånga. Temperaturen stannar tills vattnet kokat bort.' },
        { label: '5. Kondensering', text: 'Låt ångan träffa en kall tallrik. Den kondenserar till droppar, och energin avges till tallriken.' },
      ],
    },
    connections: [
      'Aggregationstillstånden hänger ihop med vattnets kretslopp: avdunstning, kondensering och nederbörd är samma övergångar som i kapitlet om vatten.',
      'Övergångarna förklarar också varför svett kyler kroppen: när svetten avdunstar från huden tas energi upp från kroppen.',
    ],
    summary: [
      'Fast, flytande och gasform skiljer sig åt i hur partiklarna rör sig och hur tätt de sitter. Smältning, stelning, avdunstning, kokning och kondensering är övergångar som kräver eller frigör energi.',
      'Temperaturen stannar vid smält- och kokpunkten tills hela ämnet har bytt tillstånd.',
    ],
    exam: [
      'Kunna beskriva hur partiklarna rör sig i fast, flytande och gasform.',
      'Kunna förklara skillnaden mellan fast form, vätska och gas med volym och form.',
      'Kunna namnge och förklara övergångarna mellan tillstånden.',
      'Kunna förklara varför temperaturen stannar vid smältning och kokning.',
      'Kunna ge exempel på avdunstning och kondensering i vardagen.',
      'Kunna förklara varför ånga kan ge värre brännskador än kokande vatten.',
    ],
    process: {
      title: 'Från is till vattenånga steg för steg',
      steps: [
        { label: '1. Fast form värms', text: 'Isen har partiklar som sitter tätt ihop i ett fast mönster och vibrerar på plats. När isen värms tillförs energi och vibrationerna ökar.' },
        { label: '2. Smältning vid 0 °C', text: 'Vid 0 °C räcker energin för att partiklarna ska släppa sina fasta platser. Isen smälter till vatten, och temperaturen stannar på 0 °C tills all is har smält.' },
        { label: '3. Vattnet värms', text: 'Nu ökar temperaturen igen. Partiklarna rör sig snabbare och glider lättare mot varandra, men de håller fortfarande ihop eftersom de attraherar varandra.' },
        { label: '4. Kokning vid 100 °C', text: 'Vid 100 °C har partiklarna så hög rörelseenergi att de lämnar vätskan och bildar gas. Även här stannar temperaturen tills vattnet har kokat bort.' },
        { label: '5. Gasen sprids', text: 'Vattenångan blandar sig med luften och fyller hela utrymmet. Partiklarna är nu långt ifrån varandra och rör sig snabbt och oordnat.' },
        { label: '6. Kondensering när det kyls', text: 'När ångan möter en kall yta förlorar partiklarna energi, rör sig långsammare och samlas igen som flytande vattendroppar. Kretsloppet kan börja om.' },
      ],
      note: 'Under smältning och kokning tillförs energi utan att temperaturen stiger. Energin används i stället till att bryta bindningarna mellan partiklarna.',
    },
    model: {
      title: 'Modell: övergångarna mellan aggregationstillstånd',
      formula: 'fast → (smältning) → flytande → (kokning) → gas',
      symbols: [
        { symbol: 'fast', meaning: 'partiklarna sitter tätt och på bestämda platser, formen är beständig' },
        { symbol: 'flytande', meaning: 'partiklarna sitter nära men kan glida, formen följer kärlet' },
        { symbol: 'gas', meaning: 'partiklarna är långt ifrån varandra och fyller hela utrymmet' },
        { symbol: 'omvänd pil', meaning: 'vid kylning sker stelning och kondensering i motsatt riktning' },
      ],
      note: 'Samma ämne kan finnas i alla tre tillstånd. Det är partiklarnas rörelse och avstånd som ändras, inte partiklarna själva.',
    },
    misconceptions: [
      { myth: 'Vattenånga syns som vit rök.', correction: 'Vattenånga är en genomskinlig gas. Den vita dimman du ser är små flytande vattendroppar som bildats när ångan kylts ned.' },
      { myth: 'Is smälter vid vilken temperatur som helst om det är varmt ute.', correction: 'Rent vatten smälter vid 0 °C vid normalt lufttryck. Temperaturen är bestämd av ämnet och trycket, inte av hur varmt det känns.' },
      { myth: 'Partiklarna förändras när vattnet fryser.', correction: 'Partiklarna är desamma i is, vatten och ånga. Det som ändras är hur tätt de sitter och hur de rör sig.' },
      { myth: 'Ånga är varmare än kokande vatten.', correction: 'Under kokningen har vatten och ånga samma temperatur, 100 °C. Ångan kan ändå ge mer skada eftersom den avger energi när den kondenserar på huden.' },
    ],

    pitfall: {
      myth: 'Att vattenånga bara är varm luft och att ånga syns som vit rök.',
      correction: 'Vattenånga är vatten i gasform och är osynlig. Den vita dimman du ser är små droppar som redan kondenserat till flytande vatten.',
    },
    inquiry: 'Lägg lika mycket vatten i två grunda skålar. Ställ en i rumstemperatur och en på en varm plats. Mät hur mycket vatten som finns kvar efter ett dygn och förklara skillnaden med avdunstning och partiklarnas rörelse.',
    assessment: 'Du visar att du kan området när du kan beskriva partiklarnas rörelse i varje tillstånd, namnge övergångarna och förklara energin i dem med ett eget exempel.',
  },

  'Vattnets egenskaper och kretslopp': {
    figures: ['vattenkretslopp'],
    intro: [
      'Vatten är det ämne som gör liv möjligt på jorden. Det löser många ämnen, transporterar näring i växter och djur och håller en jämn temperatur i kroppen. Samtidigt finns samma vatten kvar i ett ständigt kretslopp: det avdunstar, bildar moln, faller som regn eller snö och rinner tillbaka till hav och sjöar.',
      'I kapitlet lär du dig vattnets viktigaste egenskaper, varför is flyter, hur vatten kan rena sig själv och hur människan använder och påverkar vattnet. Du ska också kunna följa en vattenmolekyl genom kretsloppet.',
    ],
    parts: [
      {
        heading: 'Vattnets egenskaper',
        paragraphs: [
          'Vatten är en klar vätska utan färg och lukt. Det har en hög kokpunkt för att vara en så liten molekyl, 100 grader vid normalt tryck, och det fryser vid 0 grader. Vatten kan lösa många salter och sockerarter, vilket är anledningen till att det kallas ett bra lösningsmedel. Växter tar upp näringsämnen lösta i vatten genom rötterna.',
          'En ovanlig egenskap är att is har lägre densitet än flytande vatten. Därför flyter is på vatten i stället för att sjunka. Det gör att sjöar fryser uppifrån och att fiskar kan överleva vintern i det vatten som finns under isen. Om isen sjönk skulle sjöar kunna frysa från botten och slå ut livet i dem.',
          'Vatten har flera ovanliga egenskaper som beror på att molekylen är böjd och drar i andra vattenmolekyler. Det gör att vatten håller kvar värme länge, att is flyter på flytande vatten och att vatten kan stiga uppåt i smala rör i växternas stjälkar. Isens lägre densitet är avgörande för liv i sjöar: isen lägger sig som ett skyddande lock ovanpå vattnet, och fisken kan överleva vintern i det flytande vattnet under.',
        ],
      },
      {
        heading: 'Vattnets kretslopp',
        paragraphs: [
          'Solen värmer hav, sjöar och mark, och vatten avdunstar till vattenånga. Växter avger också vattenånga genom sina klyvöppningar, vilket kallas transpiration. I luften kyls ångan ned och kondenserar till små droppar som bildar moln. När dropparna blir tillräckligt stora faller de som regn, snö eller hagel.',
          'En del av nederbörden rinner på ytan ned i bäckar och älvar och tillbaka till haven. En annan del tränger ned i marken och bildar grundvatten, som kan tas upp av växter eller rinna ut i sjöar. Kretsloppet drivs av solenergi och renar vattnet på vägen: när vatten avdunstar lämnas salter och föroreningar kvar.',
          'Kretsloppet drivs av solenergi och tyngdkraft. Solen får vatten att avdunsta, och tyngdkraften får nederbörden att rinna nedåt mot havet igen. Människans ingrepp påverkar flödena: hårdgjorda ytor gör att vattnet rinner snabbare till diken och vattendrag i stället för att tränga ned i marken, vilket kan ge översvämningar och lägre grundvattennivåer på andra ställen.',
        ],
      },
      {
        heading: 'Vatten i samhället och miljön',
        paragraphs: [
          'Människan använder vatten till dricksvatten, matlagning, odling, industri och transporter. I Sverige renas dricksvatten i vattenverk genom filtrering och desinfektion innan det når kranen, och avloppsvatten renas i reningsverk innan det släpps ut. Utan rening skulle näringsämnen och föroreningar hamna i sjöar och hav.',
          'Vatten påverkas också av utsläpp och markanvändning. Näringsämnen från jordbruk kan ge algblomning, och plast och kemikalier kan skada djur i vattendrag. Att spara vatten, undvika onödiga kemikalier och skydda våtmarker är sätt att hålla kretsloppet friskt.',
          'Dricksvatten produceras i vattenverk där vattnet filtreras och desinficeras innan det pumpas ut i ledningsnätet. Avloppsvatten går till reningsverk som avskiljer partiklar och tar bort näringsämnen och organiskt material. Reningsverken är byggda för att klara hushållens avlopp, inte kemikalier som slängs i vasken – därför ska läkemedel och färgrester lämnas som farligt avfall.',
        ],
      },
    ],
    concepts: [
      { term: 'vatten', text: 'Ett ämne som består av vätgas och syre, löser många ämnen och är nödvändigt för allt liv.' },
      { term: 'vattenkretslopp', text: 'Den ständiga cirkulationen där vatten avdunstar, kondenserar till moln, faller som nederbörd och rinner tillbaka.' },
      { term: 'avdunstning', text: 'När vatten övergår från flytande form till vattenånga, driven av energi från solen eller från omgivningen.' },
      { term: 'grundvatten', text: 'Vatten som trängt ned i marken och fyller hålrummen mellan jordpartiklar och bergsprickor.' },
      { term: 'transpiration', text: 'Växternas avgivning av vattenånga genom klyvöppningarna, som en del av vattnets kretslopp.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en droppe genom kretsloppet',
      steps: [
        { label: '1. Havet', text: 'En vattendroppe ligger i havet en solig dag.' },
        { label: '2. Avdunstning', text: 'Solen värmer vattnet så att droppen blir vattenånga och stiger uppåt.' },
        { label: '3. Kondensering', text: 'Högt uppe är luften kall. Ångan kondenserar till små droppar som bildar ett moln.' },
        { label: '4. Nederbörd', text: 'Dropparna blir tyngre och faller som regn över land.' },
        { label: '5. Tillbaka', text: 'Vattnet rinner ned i en bäck, vidare till en sjö och tillbaka till havet, och kretsloppet börjar om.' },
      ],
    },
    connections: [
      'Vattnets kretslopp hänger ihop med aggregationstillstånden: avdunstning, kondensering och stelning är samma övergångar som du lärt dig tidigare, men nu i naturens skala.',
      'Kretsloppet knyter också ihop kemin med biologi och geografi, eftersom vatten transporterar näring, formar landskap och påverkar klimatet.',
    ],
    summary: [
      'Vatten löser många ämnen och har den ovanliga egenskapen att is flyter. I kretsloppet avdunstar vatten, kondenserar till moln, faller som nederbörd och återvänder till hav och grundvatten.',
      'Människan är beroende av rent vatten och påverkar kretsloppet genom utsläpp och markanvändning.',
    ],
    exam: [
      'Kunna beskriva vattnets viktigaste egenskaper.',
      'Kunna förklara varför is flyter och varför det är viktigt för liv i sjöar.',
      'Kunna beskriva vattnets kretslopp steg för steg.',
      'Kunna förklara skillnaden mellan ytvatten och grundvatten.',
      'Kunna förklara hur dricksvatten och avloppsvatten renas.',
      'Kunna ge exempel på hur människan påverkar vattnet och föreslå en åtgärd.',
    ],
    process: {
      title: 'Vattnets kretslopp steg för steg',
      steps: [
        { label: '1. Solen värmer vattnet', text: 'Solljus värmer hav, sjöar och fuktig mark. Vattnet tar upp energi och partiklarna rör sig snabbare.' },
        { label: '2. Avdunstning', text: 'En del vatten övergår från flytande form till vattenånga och stiger upp i luften. Växterna bidrar också genom transpiration från bladen.' },
        { label: '3. Kondensering', text: 'Högre upp är luften kallare. Vattenångan kyls, partiklarna saktar in och bildar små droppar som tillsammans syns som moln.' },
        { label: '4. Nederbörd', text: 'Dropparna växer när de kolliderar och faller till slut som regn eller snö. Var nederbörden hamnar beror på vind och landskap.' },
        { label: '5. Vattnet rinner vidare', text: 'En del vatten rinner på ytan ned i bäckar och sjöar, en del tränger ned i marken och blir grundvatten. Från grundvattnet kan det nå brunnar och växter.' },
        { label: '6. Tillbaka till havet', text: 'Via vattendrag och grundvatten når vattnet tillbaka till havet, där kretsloppet börjar om. Mängden vatten på jorden är i stort sett konstant.' },
      ],
      note: 'Kretsloppet renar inte vattnet av sig självt. Föroreningar kan följa med vattnet genom mark, grundvatten och vattendrag.',
    },
    model: {
      title: 'Modell: vattenmolekylen',
      formula: 'H₂O – två väteatomer och en syreatom',
      symbols: [
        { symbol: 'H', meaning: 'väte, den minsta atomen i molekylen' },
        { symbol: 'O', meaning: 'syre, atomen i mitten som väteatomerna sitter på' },
        { symbol: 'H₂O', meaning: 'den kemiska beteckningen för vatten, som anger vilka atomer som ingår' },
      ],
      note: 'Beteckningen beskriver sammansättningen, inte hur molekylen ser ut i rummet. Vattenmolekylen är böjd, och det förklarar många av vattnets ovanliga egenskaper.',
    },
    misconceptions: [
      { myth: 'Vatten försvinner när det avdunstar.', correction: 'Vattnet byter form till vattenånga och finns kvar i luften. Vid kondensering blir det flytande igen.' },
      { myth: 'Molnen består av vattenånga.', correction: 'Molnen består av små flytande vattendroppar eller iskristaller. Vattenångan är gasen som inte syns mellan dropparna.' },
      { myth: 'Grundvatten är stora underjordiska sjöar.', correction: 'Grundvatten finns i små hålrum mellan kornen i jorden och berget. Det rör sig långsamt genom marken och kan därför förorenas av utsläpp ovan jord.' },
      { myth: 'Det vatten som kommer ur kranen är nytt vatten som bildats i ledningen.', correction: 'Det är samma vatten som cirkulerat i kretsloppet i miljontals år. Reningen sker i vattenverket, inte genom att vattnet är nytt.' },
    ],

    pitfall: {
      myth: 'Att vatten försvinner när det avdunstar och att moln består av vattenånga som syns.',
      correction: 'Vattnet försvinner inte, det blir vattenånga och ingår i kretsloppet. Molnen består av små flytande droppar eller iskristaller, inte av osynlig ånga.',
    },
    inquiry: 'Gör ett eget kretslopp i en genomskinlig burk: lägg lite vatten i botten, täck med plastfolie och ställ i solen. Observera droppar på folien och förklara dem med avdunstning och kondensering.',
    assessment: 'Du visar att du kan området när du kan förklara vattnets egenskaper, beskriva kretsloppet och resonera om varför rent vatten behöver skyddas.',
  },

  'Blandningar och lösningar': {
    figures: ['losning'],
    intro: [
      'När du rör socker i vatten försvinner sockerkristallerna, men sockret finns kvar. Det har bildats en lösning: ett ämne är fördelat som små partiklar mellan vattnets partiklar. Blandningar är vanliga i vardagen – saft, mjölk, luft och tvättvatten är alla exempel – och i det här kapitlet lär du dig skilja på blandning och lösning och förklara vad som påverkar upplösningen.',
      'Du ska också kunna förklara skillnaden mellan löslighet och smak, varför varmt vatten löser socker snabbare och vad som händer när en lösning är mättad.',
    ],
    parts: [
      {
        heading: 'Blandning, lösning och suspension',
        paragraphs: [
          'En blandning består av två eller flera ämnen som inte är kemiskt förenade. I en grov blandning ser du ofta delarna separat, som sand och grus. I en suspension svävar små fasta partiklar i en vätska, som lera i vatten, och de sjunker så småningom. I en lösning är partiklarna så små och jämnt fördelade att blandningen ser klar ut, som saltvatten.',
          'Skillnaden mellan lösning och suspension är partiklarnas storlek, inte vilka ämnen som ingår. Ljus passerar en lösning utan att spridas, medan en suspension kan se grumlig ut eftersom partiklarna sprider ljuset. Det kan du använda när du avgör om en blandning är en lösning.',
          'En blandning kan se mycket olika ut beroende på hur stora partiklarna är. I en lösning är partiklarna så små att de aldrig faller till botten och vätskan förblir klar, som i saltvatten. I en suspension är partiklarna större, som sand i vatten, och de faller så småningom till botten om blandningen får stå still. En tredje typ är kolloid, som mjölk eller dimma, där partiklarna är så små att de svävar kvar men ändå stora nog att sprida ljus så att vätskan ser grumlig ut.',
        ],
      },
      {
        heading: 'Vad påverkar upplösningen?',
        paragraphs: [
          'När ett fast ämne löses upp lossnar partiklarna från kristallen och blandas med vätskans partiklar. Tre saker påverkar hur snabbt det går: temperaturen, hur finfördelat ämnet är och hur mycket du rör om. Varmt vatten får partiklarna att röra sig snabbare, vilket gör att sockret löses upp snabbare. Sockerkulor löses långsammare än strösocker eftersom ytan är mindre i förhållande till volymen.',
          'Varje ämne har en bestämd löslighet i en viss mängd vatten vid en viss temperatur. När inget mer kan lösas upp är lösningen mättad, och överskottet ligger kvar som fast ämne. Värmer du upp lösningen kan mer lösas, och när den kyls igen kan överskottet bilda kristaller. Det är så sockerristaller kan odlas.',
          'Hur snabbt ett ämne löses beror på flera saker som du kan undersöka i en rättvis jämförelse. Finare korn har större sammanlagd yta och löses därför snabbare än ett stort stycke av samma ämne. Högre temperatur gör att partiklarna rör sig snabbare och stöter mot ytan oftare. Omrörning för nytt vatten hela tiden intill ytan, medan mer vatten inte ändrar hur mycket som kan lösas när gränsen väl är nådd.',
        ],
      },
      {
        heading: 'Lösningar i vardagen',
        paragraphs: [
          'Många drycker är lösningar av socker, syror och smakämnen i vatten. I matlagning används lösningar för att ge smak och för att lösa upp salt. I kroppen är blodet en blandning där syre, näring och restprodukter transporteras lösta i vätskan.',
          'Löslighet förklarar också varför vissa fläckar är svåra att få bort. Fett löses inte i vatten, men i tvål eller diskmedel. När du väljer rengöringsmedel måste du därför veta vilket ämne fläcken består av, inte bara att den sitter på ett tyg.',
          'Många drycker och livsmedel är lösningar eller blandningar med bestämda halter. Koncentration anger hur mycket av ett ämne som finns i en viss volym vätska, och den kan anges i gram per liter eller i procent. I kemilaboratoriet är koncentrationen viktig eftersom en för stark lösning kan ge en annan reaktion eller skada vävnader, medan en för svag lösning inte ger något mätbart resultat.',
        ],
      },
    ],
    concepts: [
      { term: 'blandning', text: 'Två eller flera ämnen som är blandade men inte kemiskt förenade, till exempel sand och vatten.' },
      { term: 'lösning', text: 'En jämn blandning där ett ämne är fördelat som små partiklar i en vätska och blandningen ser klar ut.' },
      { term: 'löslighet', text: 'Den mängd av ett ämne som kan lösas i en viss mängd vätska vid en viss temperatur.' },
      { term: 'suspension', text: 'En blandning där små fasta partiklar svävar i en vätska och gör den grumlig, till exempel lera i vatten.' },
      { term: 'mättad lösning', text: 'En lösning där inget mer av ämnet kan lösas upp vid den aktuella temperaturen.' },
    ],
    example: {
      title: 'Genomfört exempel: lös socker i vatten',
      steps: [
        { label: '1. Förbered', text: 'Häll 100 ml vatten i ett glas och väg upp 5 gram socker.' },
        { label: '2. Lös upp', text: 'Rör ned sockret och observera att kristallerna försvinner.' },
        { label: '3. Öka mängden', text: 'Tillsätt socker en tesked i taget och rör tills inget mer löses upp.' },
        { label: '4. Mättnad', text: 'När socker ligger kvar på botten är lösningen mättad vid den temperaturen.' },
        { label: '5. Värm', text: 'Värm försiktigt lösningen och se att mer socker kan lösas. Låt den sedan svalna och observera kristallerna.' },
      ],
    },
    connections: [
      'Lösningar hänger ihop med separationsmetoderna: när vattnet avdunstar från saltvatten bildas saltkristaller, och en suspension kan separeras med filtrering.',
      'Kapitlet knyter också ihop kemin med biologin, eftersom växter tar upp mineraler lösta i vatten och kroppen transporterar näring i lösning.',
    ],
    summary: [
      'En blandning består av flera ämnen, och i en lösning är partiklarna så små att blandningen ser klar ut. Temperaturen, finfördelningen och omrörningen påverkar hur snabbt något löses upp, och en mättad lösning kan inte lösa mer.',
      'Löslighet förklarar varför vissa ämnen blandar sig med vatten och andra inte.',
    ],
    exam: [
      'Kunna skilja på blandning, lösning och suspension.',
      'Kunna förklara vad som händer med partiklarna när socker löses i vatten.',
      'Kunna ange tre faktorer som påverkar hur snabbt ett ämne löses upp.',
      'Kunna förklara vad en mättad lösning är.',
      'Kunna ge exempel på lösningar i vardagen.',
      'Kunna förklara varför fett inte löses i vatten men i tvål.',
    ],
    process: {
      title: 'Så löser sig socker i vatten',
      steps: [
        { label: '1. Sockerkornen möter vattnet', text: 'Sockret består av många sockermolekyler som sitter ihop i korn. Vattenmolekylerna rör sig och stöter mot kornets yta.' },
        { label: '2. Vattnet tränger in', text: 'Vattenmolekylerna drar i sockermolekylerna vid ytan och lossar dem ett i taget. Kornet blir mindre och mindre.' },
        { label: '3. Molekylerna sprids', text: 'De lossnade sockermolekylerna blandar sig med vattnet och sprids jämnt genom hela vätskan. Det kallas diffusion och går snabbare om du rör om.' },
        { label: '4. Blandningen blir genomskinlig', text: 'När sockret är jämnt fördelat finns inga synliga partiklar kvar. Vätskan är klar och sockerpartiklarna sjunker inte, eftersom de är lika små som vattenmolekylerna.' },
        { label: '5. Lösningen kan bli mättad', text: 'Om du fortsätter att tillsätta socker blir lösningen till slut mättad. Då kan inget mer lösas vid den temperaturen och överskottet ligger kvar som bottensats.' },
        { label: '6. Temperaturen ändrar gränsen', text: 'Varmt vatten kan lösa mer socker än kallt. Kyls en mättad varm lösning ned kan sockret kristallisera och bilda synliga kristaller.' },
      ],
      note: 'I en lösning syns inga partiklar och de sjunker inte. I en suspension, som sand i vatten, är partiklarna större och faller till botten.',
    },
    model: {
      title: 'Modell: löslighet',
      formula: 'löslighet = största mängd ämne som kan lösas i 100 g vatten vid en viss temperatur',
      symbols: [
        { symbol: 'löslighet', meaning: 'gränsen för hur mycket som kan lösas, anges i gram per 100 g vatten' },
        { symbol: 'temperatur', meaning: 'högre temperatur ger oftast högre löslighet för fasta ämnen' },
        { symbol: 'mättad', meaning: 'lösning där gränsen är nådd och överskottet inte längre löses' },
      ],
      note: 'Lösligheten gäller vid en bestämd temperatur. Därför måste temperaturen anges när man jämför hur mycket två ämnen kan lösas.',
    },
    misconceptions: [
      { myth: 'Sockret försvinner när det löses upp.', correction: 'Sockret finns kvar som enskilda molekyler i vattnet. Det märks genom att vätskan smakar sött och genom att sockret kan fås tillbaka när vattnet avdunstar.' },
      { myth: 'En lösning är alltid en blandning av två vätskor.', correction: 'En lösning kan bestå av ett fast ämne i en vätska, som socker i vatten, eller av en gas i en vätska, som koldioxid i läsk.' },
      { myth: 'Mer omrörning gör att mer socker kan lösas.', correction: 'Omrörning gör att sockret löses snabbare, men det ändrar inte hur mycket som kan lösas vid en given temperatur.' },
      { myth: 'Grumligt vatten är samma sak som en lösning.', correction: 'Grumligt vatten är oftast en suspension där partiklarna är utspridda men inte lösta. De kan filtreras bort, vilket lösta ämnen inte kan.' },
    ],

    pitfall: {
      myth: 'Att socker försvinner när det löses i vatten.',
      correction: 'Sockret finns kvar som partiklar i lösningen. Du kan visa det genom att smaka, väga eller låta vattnet avdunsta så att sockret blir kvar.',
    },
    inquiry: 'Låt tre glas med samma mängd vatten stå i kallt, ljummet och varmt vatten. Lägg en sockerbit i varje och mät tiden tills den lösts upp. Jämför och förklara med partiklarnas rörelse.',
    assessment: 'Du visar att du kan området när du kan skilja på blandning och lösning, förklara upplösning med partikelmodellen och ange vad som påverkar lösligheten.',
  },

  'Separationsmetoder – filtrering och avdunstning': {
    figures: ['filtrering'],
    intro: [
      'I naturen och i laboratoriet behöver vi ofta dela upp blandningar i sina beståndsdelar. Grumligt vatten ska bli klart, salt ska skiljas från vatten och sand ska bort från grus. Fysikaliska separationsmetoder utnyttjar skillnader i partiklarnas storlek, löslighet, densitet eller kokpunkt.',
      'I det här kapitlet lär du dig filtrering, avdunstning, dekantering och magnetisk separation, och hur du väljer metod efter vilka ämnen blandningen innehåller. Du får också öva på att beskriva metoderna steg för steg.',
    ],
    parts: [
      {
        heading: 'Filtrering',
        paragraphs: [
          'Filtrering används när en blandning består av fasta partiklar och en vätska, eller av partiklar av olika storlek. Blandningen hälls genom ett filter, ofta papper, där de stora partiklarna stannar kvar medan vätskan passerar. Sand och vatten kan separeras så, och samma princip används i vattenverk för att ta bort partiklar ur dricksvatten.',
          'Metoden fungerar inte om det fasta ämnet är löst i vätskan. Saltvatten kan inte filtreras till salt och vatten, eftersom saltpartiklarna är lika små som vattenpartiklarna och följer med genom filtret. Då behöver du en metod som bygger på skillnader i kokpunkt eller löslighet.',
          'Filtrering används både i laboratoriet och i samhället. Vattenverk filtrerar dricksvatten genom sandbäddar som håller kvar partiklar, och i en bil finns oljefilter som fångar metallpartiklar så att motorn inte slits. Gemensamt är att vätskan pressas eller rinner genom ett poröst material vars hål är mindre än partiklarna. Ju mindre porer, desto långsammare går filtreringen men desto fler partiklar stannar kvar.',
        ],
      },
      {
        heading: 'Avdunstning och kristallisation',
        paragraphs: [
          'Avdunstning används när ett ämne är löst i en vätska och du vill få tillbaka det lösta ämnet. Vätskan får avdunsta, och det som var löst stannar kvar som en rest eller bildar kristaller. Salt kan utvinnas ur havsvatten genom att vattnet avdunstar i solen, och i laboratoriet kan du värma försiktigt för att påskynda processen.',
          'Om du vill få fram rena kristaller i stället för ett pulver kan du använda kristallisation: en mättad lösning får svalna långsamt så att ämnet bildar ordnade kristaller. Långsam avdunstning ger större kristaller än snabb uppvärmning.',
          'Avdunstning används när det lösta ämnet är det man vill ta tillvara. Salt framställs genom att havsvatten avdunstar i grunda bassänger, och socker kan återvinnas ur en sockerlösning på samma sätt. Om lösningen är mättad och vattnet avdunstar bildas kristaller, eftersom ämnet inte längre får plats i lösningen. Kristallisation är därför både en separationsmetod och ett sätt att rena ett ämne, eftersom föroreningar oftast stannar i moderluten.',
        ],
      },
      {
        heading: 'Dekantering och magnet',
        paragraphs: [
          'Dekantering innebär att du försiktigt häller av vätskan från en bottenfällning utan att röra upp den. Det fungerar när det fasta ämnet har sjunkit till botten, som sand i vatten efter att blandningen fått stå stilla. Metoden är enkel men mindre noggrann än filtrering.',
          'Om ett av ämnena är magnetiskt kan du använda en magnet. Järnfilspån kan dras ut ur en blandning med sand och salt medan sanden och saltet stannar kvar. Metoden bygger på en specifik egenskap, inte på partikelstorlek eller densitet, och kan därför kombineras med de andra metoderna.',
          'Dekantering betyder att man försiktigt häller av vätskan medan bottensatsen stannar kvar i kärlet. Metoden fungerar när partiklarna är tunga och har hunnit sjunka, och den används vid vinproduktion när klarningsmedel avskiljs. En magnet kan skilja ut magnetiska material ur en blandning, till exempel järnskrot ur glaskross på en återvinningsanläggning. Båda metoderna bygger på en egenskap som skiljer ämnena åt, inte på att ämnena har reagerat.',
        ],
      },
    ],
    concepts: [
      { term: 'filtrering', text: 'En metod där en blandning hälls genom ett filter så att fasta partiklar stannar kvar och vätskan passerar.' },
      { term: 'avdunstning', text: 'En metod där vätskan lämnar blandningen som gas och det lösta ämnet stannar kvar.' },
      { term: 'dekantering', text: 'Att försiktigt hälla av en vätska från en bottenfällning utan att röra upp den.' },
      { term: 'kristallisation', text: 'En metod där ett löst ämne bildar ordnade kristaller när lösningen svalnar eller avdunstar långsamt.' },
      { term: 'fysikalisk separationsmetod', text: 'En metod som delar upp en blandning utan att ändra ämnena kemiskt, till exempel filtrering eller avdunstning.' },
    ],
    example: {
      title: 'Genomfört exempel: dela upp salt, sand och järnfilspån',
      steps: [
        { label: '1. Magnet', text: 'Dra en magnet genom blandningen och ta bort järnfilspånen.' },
        { label: '2. Vatten', text: 'Rör ned resten i vatten. Saltet löses, medan sanden blir kvar som partiklar.' },
        { label: '3. Filtrering', text: 'Häll blandningen genom ett filter. Sanden stannar i filtret och saltvattnet passerar.' },
        { label: '4. Avdunstning', text: 'Låt saltvattnet avdunsta eller värm det försiktigt. Saltet blir kvar.' },
        { label: '5. Kontroll', text: 'Nu har du tre separata ämnen: järn, sand och salt. Ingen kemisk reaktion har skett.' },
      ],
    },
    connections: [
      'Separation bygger på samma egenskaper som du lärt dig i kapitlen om materia och lösningar: partikelstorlek, löslighet, densitet och kokpunkt. Metoderna är fysikaliska, vilket betyder att ämnena behåller sina egenskaper.',
      'I samhället används separation i vattenverk, återvinning och gruvindustri. Att välja rätt metod är ofta avgörande för både kostnad och miljöpåverkan.',
    ],
    summary: [
      'Filtrering skiljer fasta partiklar från vätska, avdunstning tar bort vätskan och lämnar det lösta ämnet, dekantering häller av vätska från en bottensats och en magnet tar bort magnetiska ämnen.',
      'Metoden väljs efter vilka egenskaper som skiljer ämnena åt, och en blandning kan behöva flera metoder i följd.',
    ],
    exam: [
      'Kunna förklara hur filtrering fungerar och när den passar.',
      'Kunna förklara varför saltvatten inte kan filtreras till salt och vatten.',
      'Kunna beskriva avdunstning och kristallisation.',
      'Kunna förklara dekantering och magnetisk separation.',
      'Kunna välja metod för en given blandning och motivera valet.',
      'Kunna beskriva en separation i flera steg.',
    ],
    process: {
      title: 'Filtrering steg för steg',
      steps: [
        { label: '1. Välj metod', text: 'Filtrering fungerar när ett fast ämne är utspritt i en vätska och partiklarna är större än hålen i filtret. Är ämnet löst behövs en annan metod.' },
        { label: '2. Vik filterpapperet', text: 'Vik papperet på mitten två gånger och öppna det till en kon. Det ger en jämn yta och gör att vätskan rinner ned i tratten utan att smita förbi kanten.' },
        { label: '3. Sätt tratten i ett kärl', text: 'Tratten ska sitta stadigt i en bägare eller kolv så att filtratet kan droppa ned utan att stänka. Trattens rör ska nå nedanför kärlets kant.' },
        { label: '4. Häll blandningen försiktigt', text: 'Häll längs med en glasstav så att strålen träffar filterpapperet och inte kanten. Då fastnar alla partiklar i filtret i stället för att rinna förbi.' },
        { label: '5. Samla filtratet', text: 'Vätskan som passerar filtret samlas i kärlet. Den ska vara klar; är den grumlig har filterpapperet gått sönder eller suttit fel.' },
        { label: '6. Torka och väg resten', text: 'Det som stannat i filtret kan torkas och vägas. Massan av resten plus filtratet ska stämma med massan du började med, eftersom ingen materia försvunnit.' },
      ],
    },
    model: {
      title: 'Modell: välj separationsmetod efter egenskap',
      formula: 'skillnad i partikelstorlek → filtrering | skillnad i kokpunkt → avdunstning | skillnad i densitet → dekantering',
      symbols: [
        { symbol: 'filtrering', meaning: 'fast ämne i vätska där partiklarna är stora nog att fastna i ett filter' },
        { symbol: 'avdunstning', meaning: 'löst ämne som ska tas tillvara när vätskan får avdunsta' },
        { symbol: 'dekantering', meaning: 'två vätskor eller en vätska och en bottensats som skiljs genom att hällas försiktigt' },
        { symbol: 'magnet', meaning: 'blandning där en del är magnetisk, till exempel järnfilspån i sand' },
      ],
      note: 'Metoden väljs efter vilken egenskap som skiljer ämnena åt. Därför måste du först bestämma om ämnet är löst eller bara utspritt.',
    },
    misconceptions: [
      { myth: 'Filtrering kan skilja salt från vatten.', correction: 'Salt är löst och molekylerna passerar filtret tillsammans med vattnet. Saltet fås tillbaka genom att vattnet får avdunsta i stället.' },
      { myth: 'Det som stannar i filtret har försvunnit från blandningen.', correction: 'Resten finns kvar i filtret och kan torkas och vägas. Filtrering flyttar materia, den gör inte att materia försvinner.' },
      { myth: 'Man kan filtrera bort färg från saft.', correction: 'Färgämnen är oftast lösta och följer med vätskan genom filtret. Bara partiklar som är större än filtrets porer fastnar.' },
      { myth: 'Det går lika bra att hälla blandningen rakt ned i tratten.', correction: 'Då kan strålen träffa kanten och dra med sig partiklar förbi filtret. Man häller längs en glasstav för att skydda filtret.' },
    ],

    pitfall: {
      myth: 'Att alla blandningar kan separeras med filtrering.',
      correction: 'Filtrering fungerar bara när partiklarna har olika storlek. Ämnen som är lösta i vätskan följer med genom filtret och kräver avdunstning eller en annan metod.',
    },
    inquiry: 'Blanda sand, salt och vatten. Separera blandningen med filtrering och avdunstning. Väg sanden och saltet före och efter och förklara varför massan är ungefär densamma.',
    assessment: 'Du visar att du kan området när du kan välja rätt metod för en blandning, beskriva stegen och förklara varför metoden fungerar.',
  },

  'Material omkring oss': {
    figures: ['atervinning'],
    intro: [
      'Titta på stolen du sitter på, pennan i handen och glaset på bordet. Alla är gjorda av material som valts för sina egenskaper. Trä är lätt att bearbeta, glas är genomskinligt, metall leder värme och plast kan formas i nästan vilken färg som helst.',
      'I kapitlet lär du dig var material kommer ifrån, hur råvaror blir produkter och varför man väljer olika material för olika uppgifter. Du får också undersöka hur material kan återvinnas och varför det är viktigt.',
    ],
    parts: [
      {
        heading: 'Från råvara till material',
        paragraphs: [
          'Ett material tillverkas av en råvara som finns i naturen. Trä kommer från skogen, glas tillverkas av sand, och metaller utvinns ur malm i berggrunden. Plast tillverkas oftast av olja eller naturgas, medan papper kommer från träfibrer. Varje steg i tillverkningen kräver energi och kan påverka miljön.',
          'Materialen bearbetas sedan för att få rätt egenskaper. Metall kan smältas och gjutas, glas kan blåsas eller pressas och trä kan sågas och hyvlas. Ofta blandas ämnen för att få ett bättre material: stål är järn med kol, och brons är en blandning av koppar och tenn.',
          'Vilken råvara som används beror på vilka egenskaper materialet behöver. Glas tillverkas av sand som smälts vid hög temperatur, papper av träfibrer som pressas samman, och aluminium av bauxit som först renas till aluminiumoxid. I alla fallen krävs energi, och mängden energi skiljer sig kraftigt mellan materialen. Aluminium är särskilt energikrävande att framställa från malm, vilket är anledningen till att återvinning av aluminium sparar så mycket.',
        ],
      },
      {
        heading: 'Varför material väljs olika',
        paragraphs: [
          'När ett material ska väljas vägs flera egenskaper in: hållfasthet, vikt, pris, formbarhet och hur det påverkar miljön. En cykelram kan vara av stål, aluminium eller kolfiber. Stål är starkt och billigt men tungt, aluminium är lättare men dyrare, och kolfiber är lätt och styvt men mycket dyrt.',
          'Andra egenskaper kan vara avgörande. Glas släpper igenom ljus men går sönder lätt. Plast är lätt och formbart men kan smälta vid värme. Keramik tål värme men är sprött. Att välja material handlar därför alltid om en avvägning mellan fördelar och nackdelar, inte om ett material som är bäst i alla lägen.',
          'Ett material väljs efter en avvägning mellan egenskaper, pris och miljöpåverkan. En cykelram av aluminium är lätt men kan spricka vid hård belastning, medan en ram av stål är tyngre men tåligare. I förpackningar väljs ofta kartong eftersom den är lätt, formbar och kan återvinnas, medan plast väljs när förpackningen måste vara tät och hålla vätska. Ingen egenskap är bra i alla sammanhang, och därför behöver du kunna motivera ett val i stället för att bara namnge materialet.',
        ],
      },
      {
        heading: 'Återvinning och resurshushållning',
        paragraphs: [
          'Metall kan smältas om och användas igen utan att egenskaperna försämras nämnvärt. Glas kan också smältas om, medan plast ofta får sämre kvalitet varje gång den återvinns. Papper kan återvinnas flera gånger innan fibrerna blir för korta. Att sortera avfallet rätt gör att materialet kan användas som råvara igen.',
          'Återvinning sparar energi jämfört med att tillverka nytt material från råvara, men den löser inte allt. Det bästa är att använda material så länge som möjligt, reparera och återanvända innan man återvinner. Den ordningen kallas avfallstrappan och hjälper oss att hushålla med resurserna.',
          'Resurshushållning handlar om att använda material så länge som möjligt och att återföra dem till kretsloppet när de inte längre behövs. Det kan ske genom att produkten repareras, genom att materialet återvinns eller genom att energin i materialet tas tillvara vid förbränning. Ordningen är viktig: det som kan repareras ska inte slängas, och det som kan materialåtervinnas ska inte brännas. Att sortera rätt är den enskilt viktigaste handlingen för att återvinningen ska fungera.',
        ],
      },
    ],
    concepts: [
      { term: 'material', text: 'Ett ämne eller en blandning som används för att tillverka föremål, till exempel trä, glas eller plast.' },
      { term: 'råvara', text: 'Det som tas från naturen och används för att tillverka ett material, till exempel sand, malm eller trä.' },
      { term: 'återvinning', text: 'När ett använt material samlas in och bearbetas så att det kan användas igen som råvara.' },
      { term: 'legering', text: 'En blandning av två eller flera metaller, eller av metall och ett annat ämne, för att få bättre egenskaper.' },
      { term: 'resurshushållning', text: 'Att använda naturens resurser sparsamt och så att de räcker även för kommande generationer.' },
    ],
    example: {
      title: 'Genomfört exempel: välj material till en vattenflaska',
      steps: [
        { label: '1. Ställ krav', text: 'Flaskan ska vara lätt, tåla att tappas och inte ge smak åt vattnet.' },
        { label: '2. Jämför material', text: 'Glas tål inte stötar, aluminium är lätt men kan ge metallsmak, plast är lätt och tåligt men tillverkas av olja.' },
        { label: '3. Väg fördelar', text: 'Rostfritt stål tål stötar, ger ingen smak och kan återvinnas, men är tyngre och dyrare.' },
        { label: '4. Bedöm miljö', text: 'En flaska som används i många år ger mindre avfall än engångsflaskor, oavsett material.' },
        { label: '5. Motivera valet', text: 'Välj material utifrån kraven och förklara vilken avvägning du gjort.' },
      ],
    },
    connections: [
      'Material hänger ihop med kemins begrepp: metaller, plaster och glas har olika bindningar och egenskaper. Kapitlet om metaller och plaster fördjupar detta.',
      'Materialval hänger också ihop med hållbarhet och samhälle: vilka resurser vi använder och hur vi tar hand om avfall påverkar både miljö och ekonomi.',
    ],
    summary: [
      'Material tillverkas av råvaror från naturen och väljs efter egenskaper som hållfasthet, vikt, pris och miljöpåverkan. Ofta är valet en avvägning mellan fördelar och nackdelar.',
      'Återvinning sparar resurser, men att använda och reparera material länge är ännu bättre.',
    ],
    exam: [
      'Kunna ge exempel på vanliga material och deras råvaror.',
      'Kunna förklara hur ett material blir till från råvara.',
      'Kunna jämföra material utifrån minst tre egenskaper.',
      'Kunna förklara vad en legering är och ge ett exempel.',
      'Kunna beskriva hur metall, glas, papper och plast återvinns.',
      'Kunna motivera ett materialval utifrån krav och miljöpåverkan.',
    ],
    process: {
      title: 'Från råvara till produkt och tillbaka',
      steps: [
        { label: '1. Råvaran utvinns', text: 'Metall framställs ur malm som bryts i gruvor, och plast görs av olja. Utvinningen kräver energi och påverkar landskapet där den sker.' },
        { label: '2. Råvaran förädlas', text: 'Malmen smälts och renas i en process som kräver mycket energi. Oljan bearbetas i raffinaderier till råämnen för plasttillverkning.' },
        { label: '3. Produkten tillverkas', text: 'Materialet formas, valsas eller gjuts till föremål. Egenskaperna väljs efter användningen: hållfasthet, vikt, ledningsförmåga eller formbarhet.' },
        { label: '4. Produkten används', text: 'Under användningen slits materialet. Hur länge det håller beror på konstruktion, skötsel och om det kan repareras i stället för att kastas.' },
        { label: '5. Materialet samlas in', text: 'När produkten är uttjänt sorteras den. Rätt sorterat material kan bli råvara igen, medan felblandat material oftast måste brännas eller läggas på deponi.' },
        { label: '6. Ny råvara blir ny produkt', text: 'Metall smälts om och plast bearbetas till nytt material. Återvinning kräver energi, men oftast mindre än att framställa materialet från malm eller olja.' },
      ],
      note: 'Att återvinna är bra, men att använda en produkt längre och reparera den sparar ännu mer resurser eftersom ingen ny tillverkning behövs.',
    },
    model: {
      title: 'Modell: materialets väg',
      formula: 'råvara → tillverkning → produkt → insamling → ny råvara',
      symbols: [
        { symbol: 'råvara', meaning: 'material som hämtas från naturen, till exempel malm, olja eller trä' },
        { symbol: 'materialåtervinning', meaning: 'materialet blir nytt material och kan användas igen' },
        { symbol: 'energiåtervinning', meaning: 'materialet bränns och energin tas tillvara, men materialet går förlorat' },
        { symbol: 'deponi', meaning: 'avfall som läggs på soptipp och inte tas tillvara' },
      ],
      note: 'En lång livstid för produkten och en hög andel materialåtervinning ger minst belastning på miljön.',
    },
    misconceptions: [
      { myth: 'Allt som slängs i återvinningen blir nytt material.', correction: 'En del material går inte att återvinna, till exempel blandade eller nedsmutsade material. Då blir det energiåtervinning eller deponi i stället.' },
      { myth: 'Återvinning löser resursproblemet helt.', correction: 'Återvinning minskar behovet av ny råvara men kräver energi och ger inte samma kvalitet varje gång. Att minska och reparera är viktigare steg.' },
      { myth: 'Plast och metall kan sorteras tillsammans eftersom båda är material.', correction: 'De måste hållas åtskilda, annars förstörs båda materialens möjlighet att återvinnas. Sorteringen är avgörande för kvaliteten.' },
      { myth: 'En vara som är märkt miljövänlig behöver inte sorteras.', correction: 'Alla produkter ska sorteras efter material när de är uttjänta. Märkningen säger inget om hur materialet ska tas om hand.' },
    ],

    pitfall: {
      myth: 'Att återvinning alltid är bättre än att använda en produkt länge.',
      correction: 'Att tillverka en ny produkt kräver energi och råvara. Att använda, reparera och återanvända det man har sparar mer än att återvinna direkt.',
    },
    inquiry: 'Välj tre föremål i klassrummet av olika material. Undersök vilka egenskaper som är viktiga för just deras uppgift och föreslå ett annat material. Motivera varför ditt förslag fungerar eller inte fungerar.',
    assessment: 'Du visar att du kan området när du kan koppla en råvara till ett material, jämföra material med egenskaper och motivera ett val med både funktion och miljö.',
  },

  'Metaller, plaster och andra ämnen': {
    figures: ['partikelmodell'],
    intro: [
      'Metaller och plaster är två materialgrupper med helt olika egenskaper. Metaller leder ström och värme, är ofta starka och kan formas, medan plaster är lätta, formbara och vanligen isolerar. I det här kapitlet lär du dig varför de skiljer sig åt och hur du känner igen och sorterar olika materialsorter.',
      'Du ska också kunna förklara vad som gör en metall lämplig i en elkabel och varför plast används runt kabeln, samt hur sortering och återvinning påverkar miljön.',
    ],
    parts: [
      {
        heading: 'Metallernas egenskaper',
        paragraphs: [
          'Metaller har gemensamt att de leder elektricitet och värme, har metallglans och oftast kan bankas eller dras till tråd. Järn, aluminium, koppar och zink är vanliga metaller. Järn är starkt och magnetiskt, aluminium är lätt, koppar leder ström mycket bra och zink används för att skydda järn mot rost.',
          'Metaller kan blandas till legeringar för att få bättre egenskaper. Stål är järn med en liten mängd kol och blir hårdare än rent järn. Brons, som är koppar och tenn, är hårdare än koppar och har använts i tusentals år. Genom att välja legering kan man anpassa hårdhet, vikt och rosttålighet.',
          'Att metaller leder ström och värme beror på att en del av deras elektroner kan röra sig fritt genom materialet. När en spänning läggs över en metalltråd börjar elektronerna röra sig i samma riktning, och det är den rörelsen som är den elektriska strömmen. Samma fria elektroner gör att värme snabbt sprids i en metall, vilket är anledningen till att en metallskedja i varm soppa blir varm ända upp till handtaget.',
        ],
      },
      {
        heading: 'Plasternas egenskaper',
        paragraphs: [
          'Plast tillverkas av olja eller naturgas och består av långa molekylkedjor. Beroende på hur kedjorna är byggda blir plasten mjuk och böjlig eller hård och styv. Plast leder inte ström och därför används den som isolering runt elkablar. Den är också lätt att forma och kan färgas.',
          'Plast är svårare att återvinna än metall eftersom det finns många olika sorter som inte kan blandas. En del plast kan smältas om, medan annan blir sämre eller måste förbrännas. Därför är det viktigt att sortera plast efter sort och att undvika onödig engångsplast.',
          'Plast består av långa molekylkedjor som kallas polymerer. Kedjorna kan vara raka och glida mot varandra, vilket ger en mjuk och formbar plast, eller hårt sammankopplade i ett nätverk, vilket ger en styv och hård plast. Egenskaperna bestäms alltså av hur kedjorna är ordnade, inte bara av vilka atomer de innehåller. Det förklarar varför samma slags plast kan användas till både en tunn påse och ett hårt flasklock.',
        ],
      },
      {
        heading: 'Andra material och sortering',
        paragraphs: [
          'Glas tillverkas av sand som smälts vid hög temperatur. Det är genomskinligt, tål många kemikalier och kan återvinnas många gånger. Keramik, som porslin och tegel, är hårt och tål värme men går lätt sönder. Trä är ett förnybart material som kan återanvändas och brännas, men som också ruttnar och brinner.',
          'Ett enkelt sätt att sortera material är att undersöka ledningsförmåga, magnetism, hårdhet och om materialet flyter. Metaller känns ofta tunga och kalla, medan plast känns lätt och varm. I återvinningen används maskiner som separerar metall med magneter och virvelströmmar, medan plast sorteras optiskt.',
          'Förutom metall och plast används glas, papper, trä och kompositer, det vill säga material som satts samman av flera olika ämnen. Glas kan smältas om hur många gånger som helst utan att kvaliteten försämras nämnvärt, medan papper bara kan återvinnas ett begränsat antal gånger eftersom fibrerna blir kortare för varje gång. Kompositer är svåra att återvinna eftersom materialen sitter ihop och måste separeras innan de kan tas tillvara.',
        ],
      },
    ],
    concepts: [
      { term: 'metall', text: 'Ett material som leder ström och värme, har metallglans och ofta kan formas, till exempel järn, koppar och aluminium.' },
      { term: 'plast', text: 'Ett material av långa molekylkedjor som oftast tillverkas av olja och som är lätt, formbart och isolerande.' },
      { term: 'ledningsförmåga', text: 'Förmågan att leda elektrisk ström eller värme. Metaller leder bra, medan plast och glas isolerar.' },
      { term: 'legering', text: 'En blandning av metaller eller av metall och ett annat ämne som ger bättre egenskaper, till exempel stål.' },
      { term: 'materialåtervinning', text: 'När ett använt material samlas in och bearbetas så att det kan användas som material igen.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en elkabel',
      steps: [
        { label: '1. Beskriv', text: 'En elkabel har en inre tråd av koppar och ett yttre hölje av plast.' },
        { label: '2. Förklara tråden', text: 'Koppar leder ström bra, så strömmen kan gå genom kabeln med liten förlust.' },
        { label: '3. Förklara höljet', text: 'Plast leder inte ström och skyddar därför mot elstötar och kortslutning.' },
        { label: '4. Jämför', text: 'Om höljet var av metall skulle strömmen kunna gå genom höljet och ge farliga stötar.' },
        { label: '5. Slutsats', text: 'Materialen är valda för att kombinationen ledande och isolerande ger en säker kabel.' },
      ],
    },
    connections: [
      'Metallernas ledningsförmåga återkommer i fysikens kapitel om elektricitet, och plastens isolerande egenskap förklarar varför kablar är isolerade.',
      'Sortering och återvinning hänger ihop med kapitlet om material och med hållbar utveckling: varje material har sin egen väg tillbaka till en ny produkt.',
    ],
    summary: [
      'Metaller leder ström och värme och kan blandas till legeringar, medan plaster är lätta, formbara och isolerande. Glas, keramik och trä har andra egenskaper som passar olika användningsområden.',
      'Material sorteras efter egenskaper och återvinns på olika sätt, vilket påverkar både resursanvändning och miljö.',
    ],
    exam: [
      'Kunna ge exempel på metaller och deras typiska egenskaper.',
      'Kunna förklara vad en legering är och varför den används.',
      'Kunna förklara varför plast används som isolering runt elkablar.',
      'Kunna jämföra metall, plast, glas och trä med minst två egenskaper var.',
      'Kunna beskriva hur metall och plast kan sorteras och återvinnas.',
      'Kunna motivera materialval i en vardaglig produkt.',
    ],
    process: {
      title: 'Från malm till färdig metallprodukt',
      steps: [
        { label: '1. Malmen bryts', text: 'Järnmalm finns i berggrunden och bryts i dagbrott eller gruvor. Malmen innehåller järn bundet till syre, alltså järnoxid, blandat med bergarter.' },
        { label: '2. Malmen anrikas', text: 'Malmen krossas och sorteras så att halten av järnoxid ökar. Resten, som kallas gråberg, avskiljs innan materialet går vidare till smältning.' },
        { label: '3. Järnet frigörs i masugnen', text: 'I masugnen tillförs kol i form av koks och varm luft. Kolet tar syret från järnoxiden, och järnet frigörs som flytande metall medan slagg bildas och avskiljs.' },
        { label: '4. Järnet blir stål', text: 'Det flytande järnet tappas av och bearbetas vidare. Genom att styra kolhalten och tillsätta legeringsämnen som krom eller nickel blir det stål med önskade egenskaper.' },
        { label: '5. Produkten formas', text: 'Stålet valsas till plåt, dras till tråd eller gjuts till detaljer. Efterformning och ytbehandling avgör hur produkten tål rost, slitage och belastning.' },
        { label: '6. Materialet återvinns', text: 'Skrot av järn och stål smälts om och blir nytt stål. Det kräver mycket mindre energi än att framställa järn ur malm, eftersom syret redan är borttaget.' },
      ],
    },
    model: {
      title: 'Modell: jämför metall och plast',
      formula: 'metall: leder ström och värme, formbar, återvinns genom omsmältning',
      symbols: [
        { symbol: 'ledningsförmåga', meaning: 'metaller leder elektrisk ström och värme, plaster leder i allmänhet inte' },
        { symbol: 'formbarhet', meaning: 'metaller kan valsas och dras utan att gå sönder, hård plast kan spräckas' },
        { symbol: 'återvinning', meaning: 'metall smälts om till ny metall, plast måste sorteras efter typ och kan ofta bara återvinnas några gånger' },
      ],
      note: 'Ett material väljs efter de egenskaper som behövs. Därför är en gryta av metall och ett handtag av plast en fungerande kombination.',
    },
    misconceptions: [
      { myth: 'Alla metaller är magnetiska.', correction: 'Järn, nickel och kobolt är magnetiska, men aluminium, koppar och guld dras inte till en magnet. Magnetism är alltså ingen allmän metalleegenskap.' },
      { myth: 'Plast är ett naturmaterial eftersom den kan komma från växter.', correction: 'Vanlig plast tillverkas av olja och är inte nedbrytbar i naturen på kort tid. Bioplaster finns, men de kräver särskild behandling för att brytas ned.' },
      { myth: 'Metall som rostar har smält.', correction: 'Rost är en kemisk reaktion där järn och syre bildar järnoxid. Metallen har inte smält utan omvandlats till ett nytt ämne som är poröst och svagt.' },
      { myth: 'Ett tyngre material är alltid starkare.', correction: 'Styrka beror på materialets struktur och form, inte bara på densiteten. En lätt konstruktion kan vara starkare än en tung om den är rätt utformad.' },
    ],

    pitfall: {
      myth: 'Att alla metaller är magnetiska och att all plast smälter på samma sätt.',
      correction: 'Bara vissa metaller, som järn, kobolt och nickel, är magnetiska. Plast finns i många sorter med olika smältpunkt och olika återvinningsmöjligheter.',
    },
    inquiry: 'Testa fem föremål: om de fastnar på en magnet, leder ström i en enkel krets och flyter i vatten. Gör en tabell och avgör vilka som är metall respektive plast. Jämför med dina förväntningar.',
    assessment: 'Du visar att du kan området när du kan sortera material efter egenskaper, förklara varför metall och plast används i olika delar av en produkt och resonera om återvinning.',
  },

  'Kemiska förändringar i vardagen': {
    figures: ['reaktion'],
    intro: [
      'När ett äpple blir brunt, när ett järnstaket rostar och när en tändsticka brinner händer något annat än när is smälter. Det har skett en kemisk förändring: ämnena har omvandlats till nya ämnen med andra egenskaper. I det här kapitlet lär du dig skilja på fysikaliska och kemiska förändringar och känna igen tecken på att en kemisk reaktion sker.',
      'Du ska kunna förklara förbränning, rost och bakning med partikelmodellen och förstå att atomerna finns kvar även när ämnena ser helt annorlunda ut.',
    ],
    parts: [
      {
        heading: 'Fysikalisk eller kemisk förändring?',
        paragraphs: [
          'I en fysikalisk förändring ändras form, storlek eller aggregationstillstånd, men ämnena är desamma. Is som smälter blir vatten, och socker som löses upp är fortfarande socker. Förändringen kan oftast vändas: vattnet kan frysa igen och sockret kan återfås genom avdunstning.',
          'I en kemisk förändring bildas nya ämnen. Ved som brinner blir aska, koldioxid och vattenånga, och det går inte att få tillbaka veden genom att kyla askan. Att nya ämnen har bildats är det avgörande kriteriet, inte om det syns lågor eller bubblor.',
          'Gränsen mellan fysikalisk och kemisk förändring avgörs av om ett nytt ämne bildas, inte av hur stor förändringen ser ut. När du krossar en sten blir bitarna mindre, men ämnet är detsamma och förändringen är fysikalisk. När du bränner papper bildas koldioxid och vattenånga, alltså nya ämnen, och förändringen är kemisk. Att lösa upp socker är fysikaliskt eftersom sockermolekylerna finns kvar, medan att grädda en sockerkaka är kemiskt eftersom nya ämnen bildas och kakan inte kan bli lös igen.',
        ],
      },
      {
        heading: 'Tecken på kemisk reaktion',
        paragraphs: [
          'En kemisk reaktion kan visa sig genom att färgen ändras, att gas bildas, att värme avges eller tas upp, att en lukt uppstår eller att ett fast ämne bildas ur en lösning. När bakpulver blandas med vatten bildas koldioxidbubblor, och när stålull ligger i vatten och syre rostar den och blir varm.',
          'Ett enskilt tecken räcker inte alltid. Vatten som kokar bildar bubblor, men det är en fysikalisk förändring. Därför måste du undersöka om det bildats ett nytt ämne, till exempel genom att väga, lukta eller testa egenskaperna före och efter.',
          'Tecknen på en kemisk reaktion är gasbildning, färgförändring, temperaturförändring, ljus och att ett fast ämne bildas ur en lösning. Tecknen är indicier, inte bevis: kokande vatten bildar gas utan att en reaktion sker, och en färg kan blekna av ljus utan att ett nytt ämne bildas. Därför måste du alltid undersöka om ett nytt ämne har bildats innan du drar slutsatsen att reaktionen är kemisk.',
        ],
      },
      {
        heading: 'Förbränning, rost och bakning',
        paragraphs: [
          'Vid förbränning reagerar ett bränsle med syre och bildar koldioxid och vatten, samtidigt som energi frigörs som värme och ljus. Förbränning kräver syre, bränsle och värme för att komma igång. När du släcker en låga genom att kväva den tar du bort syret.',
          'Rost är en långsam reaktion där järn reagerar med syre och vatten och bildar rost. Rost skyddar inte järnet utan fortsätter inåt, och därför målas eller galvaniseras stål utomhus. Vid bakning reagerar bakpulver eller jäst och bildar gas som gör degen porös, medan proteiner och socker genomgår förändringar som ger smak och färg.',
          'Förbränning används också för att få energi. Fossila bränslen som kol, olja och naturgas bildades under miljontals år och tar slut, medan förnybara bränslen som ved, biogas och etanol från växter kan ersättas. Förbränning av fossila bränslen frigör koldioxid som varit bunden länge, medan förnybara bränslen ingår i ett kortare kretslopp. Ett experiment kan visa skillnaden: samla gasen från en förbränning och led den genom kalkvatten, som blir grumligt av koldioxid.',
          'Rost kräver både syre och vatten, och därför rostar en järnspik snabbare ute i regn än inomhus i torr luft. Vid bakning reagerar bakpulver med vätska och syra och bildar koldioxid, som gör degen porös, medan äggproteinerna stelnar när de värms och ger kakan fast form. Alla tre förloppen är kemiska, men de sker i mycket olika takt: förbränning på sekunder, bakning på minuter och rost under veckor eller år.',
        ],
      },
    ],
    concepts: [
      { term: 'kemisk reaktion', text: 'En förändring där nya ämnen bildas och de ursprungliga ämnenas egenskaper försvinner.' },
      { term: 'fysikalisk förändring', text: 'En förändring av form, storlek eller aggregationstillstånd där ämnena förblir desamma.' },
      { term: 'förbränning', text: 'En reaktion där ett bränsle reagerar med syre och bildar koldioxid och vatten under värme- och ljusutveckling.' },
      { term: 'rost', text: 'Det som bildas när järn reagerar med syre och vatten, vilket bryter ned metallen långsamt.' },
      { term: 'koldioxid', text: 'En gas som bildas vid förbränning, cellandning och bakning och som gör att kalkvatten blir grumligt.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en tändsticka',
      steps: [
        { label: '1. Före', text: 'Beskriv tändstickan: trä, litet rött huvud, bestämd form och vikt.' },
        { label: '2. Antänd', text: 'Tändstickan brinner och avger värme och ljus.' },
        { label: '3. Under', text: 'Rök bildas, vilket visar att gaser frigörs.' },
        { label: '4. Efter', text: 'Kvar finns aska och en bränd sticka. Form, färg och vikt har ändrats.' },
        { label: '5. Slutsats', text: 'Nya ämnen har bildats. Det var en kemisk reaktion, inte bara en formförändring.' },
      ],
    },
    connections: [
      'Kemiska reaktioner hänger ihop med kretsloppen: förbränning och cellandning frigör koldioxid, medan fotosyntesen binder den igen.',
      'Kapitlet förklarar också vardagliga fenomen som rost, matlagning och rengöring, och varför vissa reaktioner är farliga eller användbara.',
    ],
    summary: [
      'I en fysikalisk förändring behåller ämnena sina egenskaper, medan en kemisk reaktion bildar nya ämnen. Tecken kan vara färgändring, gasbildning, värme, lukt eller utfällning.',
      'Förbränning, rost och bakning är kemiska reaktioner där atomerna finns kvar men har bildat nya föreningar.',
    ],
    exam: [
      'Kunna skilja på fysikalisk förändring och kemisk reaktion med egna exempel.',
      'Kunna namnge minst fyra tecken på att en kemisk reaktion sker.',
      'Kunna förklara vad som krävs för förbränning.',
      'Kunna förklara hur rost bildas och hur man kan skydda järn.',
      'Kunna förklara varför bakning är en kemisk reaktion.',
      'Kunna resonera om varför atomerna finns kvar efter en reaktion.',
    ],
    process: {
      title: 'Förbränning steg för steg',
      steps: [
        { label: '1. Bränslet värms', text: 'Ett stearinljus, ved eller gas måste värmas tillräckligt för att avge brännbara gaser. Tändstickans låga ger den första värmen.' },
        { label: '2. Gaserna antänds', text: 'När bränslegaserna är tillräckligt varma börjar de reagera med syret i luften. Reaktionen avger värme, och därför fortsätter den av sig själv.' },
        { label: '3. Syre förbrukas', text: 'Förbränningen kräver syre. Täcks lågan över tar syret slut och lågan slocknar, trots att det finns bränsle kvar.' },
        { label: '4. Nya ämnen bildas', text: 'Kolet i bränslet förenas med syre och bildar koldioxid, och vätet bildar vattenånga. Det är därför en kemisk reaktion och inte en fysikalisk förändring.' },
        { label: '5. Energi frigörs', text: 'Reaktionen avger energi i form av värme och ljus. Energin kommer från de kemiska bindningarna i bränslet och syret.' },
        { label: '6. Restprodukterna sprids', text: 'Koldioxid och vattenånga lämnar lågan och blandas med luften. Vid ofullständig förbränning bildas också sot och kolmonoxid, som är giftig.' },
      ],
      note: 'Vid rost sker samma slags reaktion mellan järn och syre, men långsamt och utan låga. Även bakning är kemisk: nytt ämne bildas i degen.',
    },
    model: {
      title: 'Modell: förbränning av kol i ord',
      formula: 'kol + syre → koldioxid + energi',
      symbols: [
        { symbol: 'kol', meaning: 'bränslets kolatomer, till exempel i ved eller kol' },
        { symbol: 'syre', meaning: 'syret i luften som reaktionen kräver' },
        { symbol: 'koldioxid', meaning: 'gasen som bildas, CO₂' },
        { symbol: 'energi', meaning: 'värme och ljus som frigörs vid reaktionen' },
      ],
      note: 'Antalet atomer är detsamma före och efter. Kolet finns kvar i koldioxiden, men det har bytt samarbetspartner från kol till syre.',
    },
    misconceptions: [
      { myth: 'När något brinner försvinner det.', correction: 'Materialet omvandlas till gaser som sprids i luften, framför allt koldioxid och vattenånga. Massan finns kvar men syns inte längre.' },
      { myth: 'Rost är bara färg som förändrats.', correction: 'Rost är ett nytt ämne, järnoxid. Det bildas när järn reagerar med syre och vatten, och det har andra egenskaper än järn.' },
      { myth: 'Smält metall har genomgått en kemisk reaktion.', correction: 'Smältning är en fysikalisk förändring: metallen byter form men är samma ämne. Kemisk reaktion blir det först när ett nytt ämne bildas.' },
      { myth: 'En låga behöver ingen luft.', correction: 'Förbränning kräver syre. Utan syre slocknar lågan, och vid för lite syre bildas kolmonoxid i stället för koldioxid.' },
    ],

    pitfall: {
      myth: 'Att ämnen försvinner när de brinner och att bubblor alltid betyder kemisk reaktion.',
      correction: 'Vid förbränning bildas nya gaser som koldioxid och vattenånga, så massan finns kvar i luften. Bubblor kan också uppstå vid kokning, vilket är en fysikalisk förändring.',
    },
    inquiry: 'Lägg en bit stålull i en skål med lite vatten och ställ den upp och ned i ett glas. Observera temperaturen och rosten under några dagar. Förklara vad som händer med järn, syre och vatten.',
    assessment: 'Du visar att du kan området när du kan avgöra om en förändring är kemisk eller fysikalisk, ge belägg för din slutsats och förklara en vardaglig reaktion med partikelmodellen.',
  },

  'Luft, vatten och miljö': {
    figures: ['vattenkretslopp'],
    intro: [
      'Luft är en blandning av gaser, och den viktigaste för oss är syre. Växter och djur använder syre i cellandningen, medan växterna bildar syre i fotosyntesen. Vatten löser många ämnen och transporterar näring, men kan också sprida föroreningar. I det här kapitlet undersöker du vad luft och vatten innehåller och hur människan påverkar dem.',
      'Du ska kunna förklara varför rent vatten och ren luft är viktiga, ge exempel på utsläpp och beskriva enkla åtgärder som minskar påverkan.',
    ],
    parts: [
      {
        heading: 'Vad luft består av',
        paragraphs: [
          'Luft består till största delen av kväve, ungefär fyra femtedelar, och syre, ungefär en femtedel. Resten är små mängder argon, koldioxid och vattenånga. Det är syret som används i cellandningen, medan kvävet inte tas upp direkt av djur och växter utan måste omvandlas av mikroorganismer i marken.',
          'Luften kan bli förorenad av partiklar och gaser från trafik, uppvärmning och industri. Partiklar kan tränga ned i lungorna och gaser som svaveldioxid och kväveoxider kan bilda surt nedfall. Växter kan också visa tecken på dålig luftkvalitet, eftersom de tar upp gaser genom bladen.',
          'Luften är en blandning av gaser som kan separeras eftersom ämnena inte har reagerat med varandra. Kvävet används av växterna indirekt genom att kvävefixerande bakterier omvandlar det till former som växten kan ta upp, och syret används i cellandning och förbränning. Koldioxiden utgör bara omkring 0,04 procent av luften men är avgörande för fotosyntesen och för jordens värmebalans.',
        ],
      },
      {
        heading: 'Vattenkvalitet och utsläpp',
        paragraphs: [
          'Rent vatten är avgörande för hälsan. I Sverige renas dricksvatten genom filtrering, och avloppsvatten genom mekanisk, biologisk och kemisk rening. Utan rening kan näringsämnen som kväve och fosfor hamna i sjöar och göra att alger växer kraftigt, vilket kallas övergödning.',
          'Andra föroreningar är metaller, rester av läkemedel och plast. Mikroplast kan tas upp av djur och spridas i näringskedjan. Eftersom vatten rör sig mellan mark, sjöar och hav påverkar utsläpp på en plats också områden långt bort.',
          'Vattenkvalitet bedöms med mätningar av syrehalt, pH, grumlighet och halter av näringsämnen. När näringsämnen som fosfor och kväve hamnar i en sjö växer algerna snabbare, och när algerna dör bryts de ned av bakterier som förbrukar syre. Resultatet blir syrebrist, fiskdöd och grumligare vatten. Kedjan från utsläpp till syrebrist är ett tydligt exempel på hur ett ämne kan påverka ett helt ekosystem.',
        ],
      },
      {
        heading: 'Vad vi kan göra',
        paragraphs: [
          'Luft- och vattenproblem minskar när utsläppen minskar. Att byta till förnybar energi, åka kollektivt eller cykla, sortera avfall och undvika onödiga kemikalier är åtgärder som var och en kan bidra med. På samhällsnivå behövs reningsverk, miljökrav och skydd av våtmarker och skogar.',
          'Miljöarbete bygger på mätningar. Genom att mäta halter av gaser och ämnen i luft och vatten kan man avgöra om ett problem blir värre eller bättre. Utan mätningar blir miljödebatten lätt en fråga om tyckande i stället för kunskap.',
          'Åtgärder mot utsläpp kan delas in i att minska mängden, rena innan den når naturen och skydda de områden som tar hand om föroreningarna. Att minska mängden handlar om att använda mindre och byta till bättre alternativ, medan rening sker i reningsverk och filter. Våtmarker och vegetationsklädda strandzoner fungerar som naturliga filter som håller kvar näringsämnen innan de når sjön.',
        ],
      },
    ],
    concepts: [
      { term: 'luft', text: 'En blandning av gaser, mest kväve och syre, som omger jorden och behövs för andning och fotosyntes.' },
      { term: 'syre', text: 'En gas som utgör ungefär en femtedel av luften och som används i cellandningen för att frigöra energi.' },
      { term: 'utsläpp', text: 'Ämnen som släpps ut i luft eller vatten från till exempel trafik, industri och hushåll.' },
      { term: 'övergödning', text: 'När för mycket näringsämnen hamnar i vatten och orsakar kraftig algblomning och syrebrist.' },
      { term: 'rening', text: 'En process som tar bort föroreningar från vatten eller luft så att den kan användas eller släppas ut säkert.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök partiklar i luften',
      steps: [
        { label: '1. Planera', text: 'Stryk ett tunt lager vaselin på tre glasplattor.' },
        { label: '2. Placera', text: 'Sätt en platta vid en trafikerad väg, en i skolgården och en inomhus.' },
        { label: '3. Vänta', text: 'Låt plattorna sitta uppe i ett dygn.' },
        { label: '4. Jämför', text: 'Räkna och jämför mängden partiklar på plattorna med en lupp.' },
        { label: '5. Slutsats', text: 'Plattan vid vägen har mest partiklar. Förklara med trafikens utsläpp och föreslå en åtgärd.' },
      ],
    },
    connections: [
      'Luft och vatten knyter ihop kemin med biologi och geografi. Fotosyntes och cellandning är kemiska processer som påverkar luftens sammansättning, och vattnets kretslopp sprider ämnen mellan platser.',
      'Kapitlet hänger också ihop med hållbar utveckling: mätningar och åtgärder är grunden för att minska människans påverkan.',
    ],
    summary: [
      'Luft är en blandning av gaser där syre är nödvändigt för andningen, och vatten löser och transporterar ämnen. Utsläpp kan förorena både luft och vatten och spridas långt.',
      'Rening, minskade utsläpp och skydd av naturområden är åtgärder som förbättrar luft och vatten.',
    ],
    exam: [
      'Kunna beskriva vad luft består av och vilken gas som används i andningen.',
      'Kunna förklara hur luft kan förorenas och vad det gör med människor och växter.',
      'Kunna förklara varför vatten behöver renas före och efter användning.',
      'Kunna förklara vad övergödning är och hur den uppstår.',
      'Kunna ge exempel på åtgärder som minskar utsläpp.',
      'Kunna beskriva hur man kan mäta luft- eller vattenkvalitet.',
    ],
    process: {
      title: 'Från utsläpp till renare luft och vatten',
      steps: [
        { label: '1. Utsläppet uppstår', text: 'Förbränning i bilar och uppvärmning släpper ut koldioxid och kväveoxider, och jordbruk kan läcka näringsämnen till vattendrag.' },
        { label: '2. Ämnena sprids', text: 'Gaser blandas i luften och kan färdas långt med vinden. Ämnen i vatten följer strömmar och kan nå sjöar, grundvatten och hav.' },
        { label: '3. Effekter syns i naturen', text: 'Näringsämnen kan ge algblomning och syrebrist, medan försurande gaser påverkar mark och vatten. Effekterna syns ofta långt från utsläppet.' },
        { label: '4. Utsläppet begränsas', text: 'Reningsutrustning i bilar och industrier, bättre bränslen och minskad användning sänker mängden ämnen som når luft och vatten.' },
        { label: '5. Vatten och luft renas', text: 'Vattenverk renar dricksvatten genom filtrering och desinfektion, och avloppsreningsverk tar hand om näringsämnen innan vattnet släpps ut igen.' },
        { label: '6. Resultatet följs upp', text: 'Provtagning och mätningar visar om halterna sjunker. Utan uppföljning går det inte att veta om åtgärderna fungerade.' },
      ],
    },
    model: {
      title: 'Modell: luftens sammansättning',
      formula: 'luft ≈ 78 % kväve + 21 % syre + 1 % övriga gaser',
      symbols: [
        { symbol: 'kväve (N₂)', meaning: 'den vanligaste gasen i luften, används av växter indirekt via marken' },
        { symbol: 'syre (O₂)', meaning: 'gasen som behövs för förbränning och cellandning' },
        { symbol: 'övriga gaser', meaning: 'argon, koldioxid och vattenånga, där koldioxiden är viktig för klimatet trots liten halt' },
      ],
      note: 'En liten halt betyder inte liten betydelse. Koldioxid utgör en mycket liten del av luften men påverkar strålningsbalansen.',
    },
    misconceptions: [
      { myth: 'Luft är ett enda ämne.', correction: 'Luft är en blandning av flera gaser. Det märks bland annat genom att luft kan separeras industriellt till syre och kväve.' },
      { myth: 'Utsläpp försvinner när de lämnat skorstenen.', correction: 'Ämnena sprids, späds ut och kan falla ned med regn eller lagras i mark och vatten. Utsläppet finns kvar i miljön men på annan plats.' },
      { myth: 'Allt vatten i naturen är drickbart.', correction: 'Vatten kan innehålla bakterier, näringsämnen och miljögifter. Dricksvatten kräver rening och kontroll innan det är säkert.' },
      { myth: 'Algblomning beror på att vattnet blivit renare.', correction: 'Algblomning beror oftast på för mycket näringsämnen, särskilt fosfor och kväve, som läcker ut från jordbruk och avlopp.' },
    ],

    pitfall: {
      myth: 'Att luft inte väger något och att utspädd förorening försvinner.',
      correction: 'Luft har massa och påverkar trycket. Föroreningar som späds ut försvinner inte utan sprids och kan ansamlas i organismer och sediment.',
    },
    inquiry: 'Jämför vatten från en pöl, en bäck och kranen. Undersök grumlighet, lukt och om det finns partiklar kvar efter filtrering. Förklara skillnaderna och vad de betyder för vattenkvaliteten.',
    assessment: 'Du visar att du kan området när du kan beskriva luftens och vattnets innehåll, förklara hur föroreningar sprids och motivera åtgärder med belägg.',
  },

  'Säkerhet i kemilaboratoriet': {
    figures: ['faropiktogram'],
    intro: [
      'I kemisalen arbetar du med ämnen som kan vara frätande, giftiga eller brandfarliga. Reglerna finns för att alla ska kunna undersöka utan att skada sig. Innan du börjar en laboration ska du veta vad du ska göra, vilka risker som finns och vad du gör om något går fel.',
      'I kapitlet lär du dig skyddsutrustning, märkning av kemikalier, hur man hanterar glas och värme och hur en riskbedömning går till. Säkerhet är en del av själva arbetssättet, inte något som läggs till efteråt.',
    ],
    parts: [
      {
        heading: 'Skyddsutrustning och regler',
        paragraphs: [
          'Skyddsglasögon ska bära när du hanterar vätskor, glas och värme, eftersom stänk kan skada ögonen. Långt hår ska sättas upp och lösa kläder tas bort eller fästas så att de inte kommer åt lågor eller kemikalier. Händer ska tvättas före och efter arbetet, och mat och dryck hör inte hemma i kemisalen.',
          'Kemikalier ska alltid hällas i märkta kärl och aldrig tillbaka i originalflaskan, eftersom det kan förorena hela behållaren. Man luktar aldrig direkt på en flaska utan viftar försiktigt med handen ovanför öppningen. Upphettning sker i provrör eller bägare som tål värme, och provröret ska riktas bort från ansiktet.',
          'Skyddsutrustning finns för att skydda kroppen när något oväntat händer, inte för att arbetet i sig är farligt. Skyddsrocken skyddar kläder och hud, skyddsglasögonen skyddar ögonen vid stänk, och håret binds upp så att det inte kommer i kontakt med lågor eller kemikalier. Reglerna om att inte äta eller dricka i laboratoriet finns eftersom kemikalier annars kan föras till munnen med händerna.',
        ],
      },
      {
        heading: 'Märkning och riskbedömning',
        paragraphs: [
          'Kemikalier är märkta med faropiktogram: en låga betyder brandfarlig, en frätande symbol betyder frätande och ett utropstecken betyder hälsoskadlig. På etiketten står också vilka skyddsåtgärder som gäller. Innan du använder ett ämne ska du läsa etiketten och veta hur det ska spädas och lämnas tillbaka.',
          'En riskbedömning svarar på tre frågor: vad kan gå fel, hur allvarligt är det och vad gör jag för att minska risken? Om du ska värma en vätska är risken stänk och brännskador, och åtgärden är skyddsglasögon, mindre mängd och att rikta öppningen bort från dig. Riskbedömningen skrivs innan arbetet börjar.',
          'Etiketten på en kemikalie innehåller faropiktogram, faroangivelser som beskriver riskerna och skyddsangivelser som beskriver hur du ska arbeta säkert. Vid riskbedömningen kombinerar du den informationen med det du faktiskt ska göra, eftersom risken beror på mängd, koncentration och arbetssätt. Samma ämne kan vara hanterbart i liten mängd i en bägare men farligt om det värms i ett öppet kärl i stort omfång.',
        ],
      },
      {
        heading: 'När något går fel',
        paragraphs: [
          'Om en kemikalie hamnar på huden ska området sköljas med mycket vatten och läraren larmas. I ögonen sköljs ögat försiktigt med vatten medan ögonlocket hålls öppet. Vid brand i ett provrör kvävs lågan genom att provröret täcks, och elutrustning kopplas aldrig ur med våta händer.',
          'Efter laborationen ska glas diskas, bänken torkas av och avfall sorteras i rätt behållare. Kemikalierester får aldrig hällas i vasken utan instruktion. Att städa är en del av säkerheten: nästa grupp ska kunna börja i en ren och säker miljö.',
          'Om en kemikalie hamnar på huden ska området spolas med rikligt med vatten i minst femton minuter, och vid stänk i ögat används ögonspolningen direkt. Vid spill varnar du andra, stänger av värmekällor och låter läraren bedöma hur spillet ska tas om hand. Vid brand används rätt släckare och larmet går först – ordningen är larma, varna och sedan släcka om det är säkert.',
        ],
      },
    ],
    concepts: [
      { term: 'skyddsglasögon', text: 'Skyddsutrustning som ska bäras vid laborationer för att skydda ögonen mot stänk och splitter.' },
      { term: 'riskbedömning', text: 'En genomgång före arbetet av vad som kan gå fel, hur allvarligt det är och hur risken minskas.' },
      { term: 'faropiktogram', text: 'En symbol på kemikalieetiketten som visar vilken fara ämnet innebär, till exempel brandfarligt eller frätande.' },
      { term: 'laboration', text: 'Ett praktiskt undersökande arbete där du följer en instruktion och hanterar material och kemikalier säkert.' },
      { term: 'avfallshantering', text: 'Att sortera och lämna kemikalierester på rätt sätt så att de inte skadar människor eller miljö.' },
    ],
    example: {
      title: 'Genomfört exempel: riskbedöm en uppvärmning',
      steps: [
        { label: '1. Uppgift', text: 'Du ska värma 20 ml vatten i ett provrör över en låga.' },
        { label: '2. Vad kan gå fel?', text: 'Vattnet kan koka över, provröret kan spricka och het vätska kan stänka.' },
        { label: '3. Hur allvarligt?', text: 'Stänk i ögonen eller på huden kan ge brännskador.' },
        { label: '4. Minska risken', text: 'Använd skyddsglasögon, fyll bara en tredjedel, rikta öppningen bort från dig och håll avstånd.' },
        { label: '5. Efteråt', text: 'Låt provröret svalna i hållaren, diska det och torka bänken.' },
      ],
    },
    connections: [
      'Säkerhet hänger ihop med alla laborationer i kemin, oavsett om du filtrerar, värmer eller blandar. Reglerna är desamma och ska följas varje gång.',
      'Kapitlet knyter också ihop kemin med ansvar: att hantera ämnen säkert är en del av att ta ansvar för sig själv, andra och miljön.',
    ],
    summary: [
      'Säkerhet i kemisalen bygger på skyddsutrustning, märkning, riskbedömning och rätt hantering av kemikalier och avfall.',
      'Innan arbetet ska du veta vad som kan gå fel och hur du minskar risken, och efter arbetet ska du städa och sortera avfallet.',
    ],
    exam: [
      'Kunna ange vilken skyddsutrustning som används och varför.',
      'Kunna förklara varför man inte luktar direkt på en kemikalieflaska.',
      'Kunna tolka vanliga faropiktogram.',
      'Kunna göra en enkel riskbedömning med tre frågor.',
      'Kunna beskriva vad du gör om en kemikalie hamnar på huden eller i ögat.',
      'Kunna förklara hur kemikalier och glas ska hanteras efter laborationen.',
    ],
    process: {
      title: 'Riskbedömning före en laboration',
      steps: [
        { label: '1. Läs instruktionen', text: 'Ta reda på vilka ämnen som ska användas och vad som ska hända. Läs hela instruktionen innan du börjar, inte under arbetets gång.' },
        { label: '2. Läs etiketterna', text: 'Kontrollera faropiktogram och faroangivelser på varje flaska. Där står vilka risker ämnet har och vilka skyddsåtgärder som krävs.' },
        { label: '3. Identifiera riskerna', text: 'Bedöm vad som kan gå fel: stänk i ögonen, brand, giftig gas eller het yta. Skriv upp riskerna innan du bedömer hur stora de är.' },
        { label: '4. Välj skyddsåtgärder', text: 'Bestäm skyddsglasögon, handskar, dragskåp eller avstånd utifrån riskerna. Åtgärderna ska ta bort eller minska risken, inte bara påpekas.' },
        { label: '5. Planera avfall och olycka', text: 'Bestäm var avfallet ska hällas och var nödduschen, ögonspolningen och brandsläckaren finns innan arbetet börjar.' },
        { label: '6. Utvärdera efteråt', text: 'Efter laborationen går ni igenom vad som gick bra och vad som behöver ändras. Riskbedömningen är ett arbetsverktyg, inte en blankett.' },
      ],
      note: 'Skyddsglasögon skyddar ögonen mot stänk och ska bäras hela laborationen, även när du bara rör om i en bägare.',
    },
    model: {
      title: 'Modell: från faropiktogram till åtgärd',
      formula: 'risk = sannolikhet × konsekvens',
      symbols: [
        { symbol: 'risk', meaning: 'hur stor chansen är att något händer vägt mot hur allvarligt det blir' },
        { symbol: 'sannolikhet', meaning: 'hur ofta situationen inträffar, till exempel stänk vid hällning' },
        { symbol: 'konsekvens', meaning: 'hur allvarlig skadan blir, från irritation till allvarlig brännskada' },
      ],
      note: 'Risken minskas genom att sänka sannolikheten, till exempel med tratt och glasstav, eller konsekvensen, till exempel med skyddsglasögon.',
    },
    misconceptions: [
      { myth: 'Skyddsglasögon behövs bara när man värmer vätskor.', correction: 'Stänk kan uppstå vid vanlig hällning och omrörning också. Skyddsglasögon ska bäras under hela laborationen.' },
      { myth: 'Ett ämne utan faropiktogram är ofarligt.', correction: 'Piktogrammen visar de allvarligaste riskerna. Även omärkta ämnen kan irritera eller reagera med andra ämnen, och etiketten ska alltid läsas.' },
      { myth: 'Man kan smaka på ett ämne för att identifiera det.', correction: 'Kemikalier får aldrig smakas eller luktas direkt. Identifiering sker med etikett och i särskilda analyser, aldrig med kroppen.' },
      { myth: 'Kemikalieavfall kan hällas i vasken om det späds med mycket vatten.', correction: 'Avfall ska samlas i märkta behållare enligt instruktionen. Utsläpp i vasken kan skada miljön och reningsverket även utspätt.' },
    ],

    pitfall: {
      myth: 'Att det är ofarligt att smaka eller lukta på ett ämne för att identifiera det.',
      correction: 'Kemikalier får aldrig smakas, och man luktar aldrig direkt på en flaska. Identifiering sker med etikett och instruktion, inte med sinnena.',
    },
    inquiry: 'Gå igenom din skolans kemisal och lista skyddsutrustning, nöddusch, ögonsköljning och avfallskärl. Gör en riskbedömning för en laboration du ska göra och jämför med lärarens.',
    assessment: 'Du visar att du kan området när du kan följa säkerhetsreglerna, tolka märkning och göra en riskbedömning innan du börjar arbeta.',
  },
};
