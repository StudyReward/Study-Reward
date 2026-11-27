// Teorikapitel för kemi i årskurs 5. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const kemi5 = {
  'Materiens uppbyggnad – atomer och molekyler': {
    figures: ['atom-skal'],
    intro: [
      'All materia är uppbyggd av atomer. En atom är den minsta byggstenen i ett grundämne, och atomerna kan binda sig samman till molekyler. I årskurs 5 går vi från observationer till en första modell av materiens uppbyggnad: du ska kunna förklara vad en atom och en molekyl är och använda modellen för att förklara egenskaper och tillståndsändringar.',
      'Du ska också förstå att modellen är en förenkling som hjälper oss att förklara, inte en exakt bild av verkligheten.',
    ],
    parts: [
      {
        heading: 'Atomer och grundämnen',
        paragraphs: [
          'En atom består av en liten kärna med protoner och neutroner, omgiven av elektroner. Antalet protoner i kärnan bestämmer vilket grundämne atomen tillhör. En syreatom har åtta protoner, en kolatom sex och en järnatom tjugosex. Det finns ungefär 118 kända grundämnen, och de är materiens byggstenar.',
          'Atomer är extremt små. En droppe vatten innehåller fler vattenmolekyler än det finns stjärnor i en galax. Därför kan vi inte se dem med blotta ögat, men modellen förklarar varför ämnen har olika egenskaper: olika atomer och olika bindningar ger olika material.',
          'Grundämnet bestäms av antalet protoner i kärnan. Järn har 26 protoner och guld 79, och därför är de olika ämnen trots att båda är metaller. Antalet neutroner kan variera mellan atomer av samma grundämne, och sådana varianter kallas isotoper: de har samma kemiska egenskaper men olika massa. För årskurs 5 räcker det att hålla isär protoner, neutroner och elektroner och att veta att det yttersta skalet styr hur atomen reagerar.',
        ],
      },
      {
        heading: 'Molekyler och kemiska föreningar',
        paragraphs: [
          'När atomer binds samman bildas molekyler. En vattenmolekyl består av två väteatomer och en syreatom, och en koldioxidmolekyl av en kolatom och två syreatomer. Om molekylen består av olika grundämnen kallas ämnet en kemisk förening. Syre i luften är ett grundämne där två syreatomer sitter ihop, medan vatten är en förening.',
          'Molekylernas storlek och form påverkar ämnets egenskaper. Vattenmolekyler är små och polära, vilket gör att vatten löser många salter. Fettmolekyler är långa och opolära, vilket gör att de inte blandar sig med vatten. Egenskaperna följer alltså av uppbyggnaden.',
          'När atomer binder till varandra uppstår ett nytt ämne med egna egenskaper. Vattenmolekylen består av två väteatomer och en syreatom, och det är bindningarna mellan dem som gör vattnet flytande vid rumstemperatur. I en jonförening som koksalt sitter inte molekylerna ihop på samma sätt, utan positiva och negativa joner dras till varandra i ett fast mönster. Skillnaden förklarar varför salt är hårt och sprött medan vatten är mjukt och rinnande.',
        ],
      },
      {
        heading: 'Partikelmodellen förklarar tillstånden',
        paragraphs: [
          'I fast form sitter partiklarna tätt och vibrerar på plats. I vätska kan de glida omkring, och i gas rör de sig snabbt och fritt. När temperaturen ökar rör sig partiklarna snabbare, och vid smält- och kokpunkten kan de bryta sig loss från sina platser.',
          'Samma modell förklarar diffusion: när du öppnar en flaska parfym sprids molekylerna genom luften eftersom de rör sig slumpmässigt och krockar med luftens molekyler. Ju varmare det är, desto snabbare går diffusionen.',
          'Partikelmodellen används för att förklara skillnader mellan fast, flytande och gasform utan att man behöver se partiklarna. I fast form sitter partiklarna tätt och vibrerar kring sina platser, i vätska rör de sig fritt men ligger nära varandra och i gas rör de sig snabbt och långt ifrån varandra. Modellen förklarar också varför ett ämne utvidgar sig när det värms: partiklarna rör sig mer och behöver större utrymme.',
        ],
      },
    ],
    concepts: [
      { term: 'atom', text: 'Den minsta byggstenen i ett grundämne, med en kärna av protoner och neutroner och elektroner runt omkring.' },
      { term: 'molekyl', text: 'Två eller flera atomer som binds samman, till exempel en vattenmolekyl med två väteatomer och en syreatom.' },
      { term: 'grundämne', text: 'Ett ämne som bara består av en sorts atomer, till exempel syre, kol eller järn.' },
      { term: 'kemisk förening', text: 'Ett ämne som består av atomer av olika grundämnen bundna samman, till exempel vatten eller koldioxid.' },
      { term: 'partikelmodell', text: 'En förenklad modell där materia beskrivs som små partiklar som rör sig olika mycket beroende på temperatur.' },
    ],
    example: {
      title: 'Genomfört exempel: modellera en vattenmolekyl',
      steps: [
        { label: '1. Bestäm atomer', text: 'Vatten består av två väteatomer och en syreatom.' },
        { label: '2. Bygg modellen', text: 'Använd två små kulor för väte och en större för syre.' },
        { label: '3. Bind samman', text: 'Sätt kulorna i vinkel, ungefär 105 grader, som i en vattenmolekyl.' },
        { label: '4. Jämför', text: 'Jämför med en koldioxidmolekyl, som är rak med två syreatomer.' },
        { label: '5. Förklara', text: 'Formen påverkar hur molekylerna passar ihop och varför vatten löser salter men inte fett.' },
      ],
    },
    connections: [
      'Atomer och molekyler är grunden för all kemi: reaktioner, lösningar, syror och material bygger på hur atomerna binds.',
      'Modellen hänger också ihop med fysiken, där materiens partiklar förklarar tryck, värme och aggregationstillstånd.',
    ],
    summary: [
      'Materia består av atomer, som kan bindas samman till molekyler. Antalet protoner bestämmer grundämnet, och olika bindningar ger olika egenskaper.',
      'Partikelmodellen förklarar tillstånd och diffusion: ju varmare, desto snabbare rör sig partiklarna.',
    ],
    exam: [
      'Kunna förklara vad en atom och en molekyl är.',
      'Kunna skilja på grundämne och kemisk förening med exempel.',
      'Kunna beskriva en vattenmolekyls uppbyggnad.',
      'Kunna förklara hur partikelmodellen förklarar fast, flytande och gasform.',
      'Kunna förklara vad diffusion är och varför den går snabbare i värme.',
      'Kunna förklara varför modeller är förenklingar.',
    ],
    process: {
      title: 'Från atom till molekyl till materia',
      steps: [
        { label: '1. Atomen har en kärna', text: 'Mitt i atomen finns en kärna av protoner och neutroner. Protonerna är positiva och neutronerna saknar laddning, och nästan all massa finns i kärnan.' },
        { label: '2. Elektronerna finns i skal', text: 'Runt kärnan rör sig elektronerna i skal. Antalet elektroner är lika stort som antalet protoner i en neutral atom, och det yttersta skalet avgör hur atomen reagerar.' },
        { label: '3. Atomer binds ihop', text: 'Atomer kan lämna ifrån sig, ta upp eller dela elektroner med andra atomer. Då bildas en kemisk bindning, och atomerna sitter ihop i en molekyl eller i ett jonförening.' },
        { label: '4. Molekyler bygger ämnen', text: 'Många molekyler av samma slag bildar ett ämne med bestämda egenskaper. Vatten består av vattenmolekyler, och socker av sockermolekyler.' },
        { label: '5. Partiklarna ordnar sig', text: 'Hur molekylerna sitter i förhållande till varandra avgör om ämnet är fast, flytande eller gas. I is sitter molekylerna i ett fast mönster, i vatten rör de sig fritt men nära varandra.' },
        { label: '6. Egenskaperna följer av byggnaden', text: 'Smältpunkt, löslighet och ledningsförmåga beror på hur partiklarna är byggda och hur starkt de dras till varandra. Därför kan man förutsäga egenskaper om man känner till strukturen.' },
      ],
      note: 'Atom, molekyl och materia är tre nivåer av samma sak: atomer bygger molekyler, och molekyler bygger det vi kan se och ta på.',
    },
    model: {
      title: 'Modell: atomens uppbyggnad',
      formula: 'atom = kärna (protoner + neutroner) + elektroner i skal',
      symbols: [
        { symbol: 'proton (p⁺)', meaning: 'positiv partikel i kärnan, antalet bestämmer grundämnet' },
        { symbol: 'neutron (n)', meaning: 'partikel i kärnan utan laddning, bidrar till massan' },
        { symbol: 'elektron (e⁻)', meaning: 'negativ partikel i skalet runt kärnan' },
        { symbol: 'valenselektron', meaning: 'elektron i det yttersta skalet, avgör hur atomen reagerar' },
      ],
      note: 'Exempel: en syreatom har 8 protoner och normalt 8 neutroner samt 8 elektroner fördelade på två skal. Det yttersta skalet har 6 elektroner.',
    },
    misconceptions: [
      { myth: 'Atomer är de minsta partiklarna och kan inte delas.', correction: 'Atomer kan delas i kärnreaktioner, men inte i kemiska reaktioner. I kemin är atomen den minsta byggstenen som bevaras.' },
      { myth: 'Elektronerna sitter stilla i bestämda banor som planeter.', correction: 'Elektronerna finns i områden runt kärnan och deras exakta läge kan inte anges. Skalmodellen är en förenklad bild som hjälper oss att förklara reaktioner.' },
      { myth: 'Alla atomer i ett ämne är identiska med atomer i ett annat ämne.', correction: 'Antalet protoner skiljer grundämnena åt. En syreatom har 8 protoner och en koldioxidatom 6, och därför är de olika ämnen.' },
      { myth: 'Molekyler är bara en annan sorts atomer.', correction: 'En molekyl består av flera atomer som sitter ihop med kemiska bindningar. Atomen är byggstenen, molekylen är en sammansättning av byggstenar.' },
    ],

    pitfall: {
      myth: 'Att atomer är de minsta partiklarna som finns och att de är omöjliga att dela.',
      correction: 'Atomer kan delas i kärnreaktioner, men vid kemiska reaktioner är atomerna oförändrade byggstenar. Kemiska reaktioner bygger om molekyler, inte atomer.',
    },
    inquiry: 'Bygg modeller av vatten, koldioxid och syre med kulor eller lera. Rita dem och jämför vilka atomer de består av och hur de sitter ihop.',
    assessment: 'Du visar att du kan området när du kan förklara atomens och molekylens uppbyggnad och använda partikelmodellen för att förklara egenskaper.',
  },

  'Grundämnen och kemiska föreningar': {
    figures: ['periodiska-systemet'],
    intro: [
      'Järn, syre, kol och guld är grundämnen. Vatten, salt och koldioxid är kemiska föreningar som består av olika grundämnen bundna samman. Skillnaden är viktig: ett grundämne kan inte delas upp i enklare ämnen med kemiska metoder, medan en förening kan delas upp i sina grundämnen.',
      'I kapitlet lär du dig känna igen grundämnen och föreningar, förstå skillnaden mellan en blandning och en förening och förklara varför egenskaperna ändras när atomer binds samman.',
    ],
    parts: [
      {
        heading: 'Grundämnen i vardagen',
        paragraphs: [
          'Metaller som järn, koppar, aluminium och guld är grundämnen. Icke-metaller som syre, kväve, kol och svavel är också grundämnen. Några grundämnen finns som enskilda atomer, andra som molekyler med två atomer, som syrgas (O₂) och kvävgas (N₂).',
          'Grundämnen kan inte skapas eller förstöras i kemiska reaktioner, bara byta partner. Det är därför massan bevaras vid en reaktion: atomerna finns kvar, men i nya föreningar. Den insikten är grunden för all kemisk analys.',
          'Metaller som järn, aluminium och koppar leder ström och värme, medan icke-metaller som syre, kol och svavel oftast inte gör det. Ädelgaserna neon och helium reagerar nästan inte alls eftersom deras yttersta skal redan är fullt. Genom att jämföra sådana egenskaper kan man förutsäga hur ett grundämne uppför sig i vardagen, till exempel varför just koppar används i elledningar.',
        ],
      },
      {
        heading: 'Föreningar bildas av grundämnen',
        paragraphs: [
          'När två grundämnen reagerar kan en förening bildas. Järn och syre bildar rost, kol och syre bildar koldioxid, och natrium och klor bildar natriumklorid, det vill säga bordssalt. Föreningens egenskaper liknar ofta inte alls grundämnenas: natrium är en reaktiv metall och klor en giftig gas, men salt är ofarligt i maten.',
          'En förening har alltid en bestämd sammansättning. Vatten består alltid av två väteatomer per syreatom, oavsett var det kommer ifrån. En blandning däremot kan ha vilka proportioner som helst. Det är den viktigaste skillnaden mellan en förening och en blandning.',
          'En förening bildas när atomer av olika slag binder till varandra i ett bestämt förhållande. Vatten, salt och socker är alla föreningar, men de har helt olika egenskaper eftersom atomerna är olika och bundna på olika sätt. Vid bildningen avges eller tas energi upp, och det är därför temperaturen ofta ändras när en förening bildas ur sina grundämnen.',
        ],
      },
      {
        heading: 'Blandning eller förening?',
        paragraphs: [
          'I en blandning är ämnena inte kemiskt bundna. Saltvatten är en blandning av salt och vatten, och luft är en blandning av flera gaser. Blandningen kan ofta delas upp med fysikaliska metoder, som filtrering eller avdunstning, och ämnena behåller sina egenskaper.',
          'I en förening krävs en kemisk reaktion för att dela upp ämnena. Vatten kan delas upp i väte och syre genom elektrolys, men inte genom filtrering. Att kunna skilja på blandning och förening avgör vilken metod du ska välja i laboratoriet.',
          'Ett enkelt sätt att skilja på blandning och förening är att undersöka om ämnena kan separeras med fysikaliska metoder. En blandning av sand och vatten kan filtreras, och en blandning av järnfilspån och svavel kan delas med magnet. En förening som järnsulfid kräver däremot en kemisk reaktion för att delas, och det syns också på att den inte längre dras till magnet.',
        ],
      },
    ],
    concepts: [
      { term: 'grundämne', text: 'Ett ämne som bara består av en sorts atomer och inte kan delas upp kemiskt i enklare ämnen.' },
      { term: 'kemisk förening', text: 'Ett ämne av två eller flera grundämnen som är kemiskt bundna i bestämda proportioner.' },
      { term: 'blandning', text: 'Flera ämnen som är blandade men inte kemiskt bundna, med valfria proportioner.' },
      { term: 'atomär', text: 'Ett grundämne som finns som enskilda atomer, till exempel ädelgaser.' },
      { term: 'molekylärt grundämne', text: 'Ett grundämne som finns som molekyler med flera likadana atomer, till exempel syrgas O₂.' },
    ],
    example: {
      title: 'Genomfört exempel: skilj på blandning och förening',
      steps: [
        { label: '1. Välj prover', text: 'Saltvatten, socker och vatten, samt rent vatten.' },
        { label: '2. Testa avdunstning', text: 'Låt proverna avdunsta på glasplattor.' },
        { label: '3. Observera', text: 'Saltvatten lämnar salt, sockerlösning lämnar socker, rent vatten lämnar inget.' },
        { label: '4. Tolka', text: 'Salt och socker var lösta men inte kemiskt bundna till vattnet. Det var blandningar.' },
        { label: '5. Jämför', text: 'Vatten kan inte delas upp på samma sätt eftersom det är en förening av väte och syre.' },
      ],
    },
    connections: [
      'Kapitlet bygger vidare på atommodellen och förbereder kemiska formler, reaktioner och analysmetoder.',
      'Det förklarar också varför återvinning av metaller fungerar: metallen är ett grundämne som kan smältas om utan att bytas ut.',
    ],
    summary: [
      'Grundämnen består av en sorts atomer och kan inte delas upp kemiskt. Kemiska föreningar består av olika grundämnen i bestämda proportioner och kräver en reaktion för att delas.',
      'Blandningar har valfria proportioner och kan separeras fysikaliskt.',
    ],
    exam: [
      'Kunna skilja på grundämne och förening med exempel.',
      'Kunna ge exempel på metalliska och icke-metalliska grundämnen.',
      'Kunna förklara varför en förenings egenskaper skiljer sig från grundämnenas.',
      'Kunna förklara skillnaden mellan blandning och förening.',
      'Kunna beskriva hur en blandning kan separeras men inte en förening.',
      'Kunna förklara varför massan bevaras vid en kemisk reaktion.',
    ],
    process: {
      title: 'Hur en förening bildas av grundämnen',
      steps: [
        { label: '1. Två grundämnen blandas', text: 'Järnpulver och svavelpulver blandas. Blandningen ser grågul ut, och båda ämnena finns kvar med sina egna egenskaper.' },
        { label: '2. Blandningen värms', text: 'När blandningen värms börjar atomerna röra sig snabbare och kan reagera med varandra. Värme tillför den energi som behövs för att bindningarna ska bildas.' },
        { label: '3. Atomerna binds ihop', text: 'Järnatomerna och svavelatomerna binds till varandra i ett fast förhållande. Det bildas ett nytt ämne, järnsulfid, som inte längre liknar järn eller svavel.' },
        { label: '4. Nya egenskaper uppstår', text: 'Järnsulfid är svart, hård och dras inte till en magnet. Egenskaperna går inte att förutsäga genom att bara titta på de två ursprungliga ämnena.' },
        { label: '5. Föreningen kan inte delas mekaniskt', text: 'En blandning kan delas med magnet eller filtrering, men en förening måste brytas ned kemiskt. Järnsulfid kräver en kemisk reaktion för att delas igen.' },
        { label: '6. Förhållandet är bestämt', text: 'I en förening sitter atomerna i ett bestämt förhållande, till exempel 1:1 i järnsulfid. Det gör att massan av varje grundämne i föreningen alltid är densamma.' },
      ],
      note: 'Blandning och förening skiljer sig åt: i en blandning finns ämnena kvar var för sig, i en förening har de reagerat och bildat något nytt.',
    },
    model: {
      title: 'Modell: grundämne, förening och blandning',
      formula: 'grundämne (ett slags atom) | förening (atomer bundna i bestämt förhållande) | blandning (ämnen kvar var för sig)',
      symbols: [
        { symbol: 'grundämne', meaning: 'ämne som bara består av en sorts atomer, till exempel järn' },
        { symbol: 'förening', meaning: 'ämne där olika atomer bundits i ett bestämt förhållande' },
        { symbol: 'blandning', meaning: 'flera ämnen tillsammans utan att ha reagerat' },
      ],
      note: 'En blandning kan delas med fysikaliska metoder, en förening kräver kemisk reaktion. Det är det enklaste sättet att avgöra vilken du har.',
    },
    misconceptions: [
      { myth: 'En blandning är samma sak som en förening.', correction: 'I en blandning finns ämnena kvar med sina egna egenskaper och kan delas mekaniskt. I en förening har atomerna bundits ihop och bildat ett nytt ämne.' },
      { myth: 'Luft är en förening eftersom den innehåller flera ämnen.', correction: 'Luftens gaser har inte bundit till varandra, så luft är en blandning. Den kan separeras genom att gaserna kyls till olika temperaturer.' },
      { myth: 'Vatten är ett grundämne eftersom det är en ren vätska.', correction: 'Vatten består av väte och syre bundna till varandra, alltså en förening. Det kan delas med elektrolys, vilket visar att det inte är ett grundämne.' },
      { myth: 'Ett grundämne kan bara finnas i en form.', correction: 'Syre finns både som syrgas O₂ och som ozon O₃. Grundämnet är detsamma men molekylerna ser olika ut.' },
    ],

    pitfall: {
      myth: 'Att vatten är ett grundämne eftersom det är ett rent ämne.',
      correction: 'Vatten är en kemisk förening av väte och syre. Rent vatten är ett rent ämne, men det är inte ett grundämne.',
    },
    inquiry: 'Jämför salt, socker, vatten och luft. Avgör vilka som är grundämnen, föreningar och blandningar och motivera med hur de kan delas upp.',
    assessment: 'Du visar att du kan området när du kan klassificera ämnen som grundämne, förening eller blandning och motivera med belägg.',
  },

  'Kemiska symboler och enkla kemiska formler': {
    figures: ['molekylmodeller'],
    intro: [
      'Kemister använder symboler och formler för att beskriva ämnen kortfattat och entydigt. H betyder väte, O syre, C kol och Na natrium. En formel som H₂O visar att en vattenmolekyl består av två väteatomer och en syreatom. I det här kapitlet lär du dig läsa och skriva enkla formler.',
      'Du ska kunna förklara skillnaden mellan en atom och en molekyl i en formel, läsa indexsiffror och skriva formler för enkla föreningar.',
    ],
    parts: [
      {
        heading: 'Symboler för grundämnen',
        paragraphs: [
          'Varje grundämne har en kemisk symbol, oftast en eller två bokstäver. Den första bokstaven är alltid stor och den andra liten, vilket är viktigt: Co betyder kobolt medan CO betyder kolmonoxid. Symbolerna kommer från latin eller engelska, som Fe för järn (ferrum) och Na för natrium (natrium).',
          'Symbolen står för en atom av grundämnet. Två atomer syre skrivs 2 O, medan en molekyl syrgas skrivs O₂. Skillnaden är viktig: koefficienten framför anger antalet atomer eller molekyler, medan indexsiffran efter symbolen anger hur många atomer som ingår i en molekyl.',
          'Varje grundämne har en egen symbol som består av en eller två bokstäver, till exempel H för väte, O för syre och Fe för järn. Den första bokstaven är alltid stor och den andra liten, vilket gör att Co för kobolt inte blandas ihop med CO för kolmonoxid. Symbolerna är internationella och skrivs på samma sätt i alla länder.',
        ],
      },
      {
        heading: 'Formler för föreningar',
        paragraphs: [
          'En kemisk formel visar vilka grundämnen och hur många atomer en förening består av. H₂O betyder två väteatomer och en syreatom. CO₂ betyder en kolatom och två syreatomer. NaCl betyder en natriumjon och en kloridjon, och formeln skrivs utan index när det bara finns en av varje.',
          'Formeln säger inget om hur molekylen ser ut i rummet, bara hur många atomer den innehåller. För att visa strukturen används strukturformler med streck mellan atomerna. I en reaktionsformel skrivs utgångsämnena till vänster och produkterna till höger, med en pil emellan.',
          'En formel bygger på symbolerna och visar sammansättningen av ett ämne. Socker har den mer komplicerade formeln C₆H₁₂O₆, där indexsiffrorna anger hur många atomer av varje slag som ingår. Formeln säger inget om hur molekylen ser ut i rummet, bara vilka atomer den innehåller och i vilka mängder.',
        ],
      },
      {
        heading: 'Att skriva och tolka reaktioner',
        paragraphs: [
          'En enkel reaktionsformel är 2 H₂ + O₂ → 2 H₂O. Den säger att två vätemolekyler reagerar med en syremolekyl och bildar två vattenmolekyler. Antalet atomer av varje slag är lika stort på båda sidor, vilket är kravet för att formeln ska vara balanserad.',
          'Att läsa formler är en färdighet som kräver noggrannhet. Fråga alltid: vilka ämnen ingår, hur många atomer av varje, och stämmer antalet på båda sidor? Då undviker du att blanda ihop koefficienter och index.',
          'När du tolkar en reaktionsformel ska du först kontrollera att den är balanserad, sedan avgöra vad som är reaktanter och produkter. Formeln ger också information om massförhållanden, vilket används i beräkningar i högre årskurser. I årskurs 5 räcker det att kunna räkna atomer på varje sida och förklara varför antalet måste stämma.',
        ],
      },
    ],
    concepts: [
      { term: 'kemisk symbol', text: 'En eller två bokstäver som betecknar ett grundämne, till exempel H för väte och Fe för järn.' },
      { term: 'kemisk formel', text: 'En beteckning som visar vilka grundämnen och hur många atomer en förening består av.' },
      { term: 'indexsiffra', text: 'Den lilla siffran efter en symbol som anger antalet atomer av det slaget i en molekyl.' },
      { term: 'koefficient', text: 'Siffran framför en formel som anger hur många molekyler eller atomer som ingår.' },
      { term: 'reaktionsformel', text: 'En formel där utgångsämnen står till vänster och produkter till höger om en pil.' },
    ],
    example: {
      title: 'Genomfört exempel: tolka formeln för koldioxid',
      steps: [
        { label: '1. Läs symbolerna', text: 'C står för kol och O för syre.' },
        { label: '2. Läs index', text: 'Det finns ingen siffra efter C, alltså en kolatom. Två efter O betyder två syreatomer.' },
        { label: '3. Antal atomer', text: 'En molekyl koldioxid innehåller tre atomer totalt.' },
        { label: '4. Jämför', text: 'CO betyder en kolatom och en syreatom, ett annat ämne med andra egenskaper.' },
        { label: '5. Skriv reaktion', text: 'C + O₂ → CO₂ visar att en kolatom och en syremolekyl bildar en koldioxidmolekyl.' },
      ],
    },
    connections: [
      'Formler används i alla kemiska reaktioner och i beräkningar av massa och mängd, vilket du möter i högre årskurser.',
      'De knyter också ihop kemin med biologin, där fotosyntes och cellandning beskrivs med formler.',
    ],
    summary: [
      'Grundämnen betecknas med symboler och föreningar med formler. Indexsiffror visar antalet atomer i en molekyl och koefficienter visar antalet molekyler.',
      'I en reaktionsformel står utgångsämnen till vänster och produkter till höger, och antalet atomer ska vara lika på båda sidor.',
    ],
    exam: [
      'Kunna ange symbolerna för minst åtta vanliga grundämnen.',
      'Kunna förklara skillnaden mellan koefficient och indexsiffra.',
      'Kunna tolka formlerna H₂O, CO₂, O₂ och NaCl.',
      'Kunna skriva en enkel reaktionsformel i ord och symboler.',
      'Kunna kontrollera att antalet atomer är lika på båda sidor.',
      'Kunna förklara varför Co och CO betyder olika saker.',
    ],
    process: {
      title: 'Så skriver och kontrollerar du en reaktionsformel',
      steps: [
        { label: '1. Skriv reaktanterna', text: 'Börja med ämnena som finns före reaktionen och skriv deras formler till vänster. Kontrollera att formlerna är rätt skrivna, till exempel H₂O och CO₂.' },
        { label: '2. Skriv produkterna', text: 'Skriv formlerna för de ämnen som bildas till höger om pilen. Är produkterna okända kan de behöva undersökas experimentellt först.' },
        { label: '3. Räkna atomerna', text: 'Räkna hur många atomer av varje slag som finns på varje sida. Indexsiffran gäller bara atomen närmast före, medan en koefficient framför formeln gäller hela molekylen.' },
        { label: '4. Sätt koefficienter', text: 'Om antalet inte stämmer sätter du en siffra framför en formel. Du får aldrig ändra indexsiffrorna, eftersom det skulle ändra ämnet till något annat.' },
        { label: '5. Kontrollera igen', text: 'Räkna om alla atomer efter ändringen. Formeln är balanserad när antalet atomer av varje slag är lika stort på båda sidor.' },
        { label: '6. Kontrollera massan', text: 'Balanserade formler stämmer med massans bevarande: massan av reaktanterna är lika stor som massan av produkterna, eftersom inga atomer försvinner.' },
      ],
      note: 'Koefficienten framför en formel multiplicerar hela molekylen. 2 H₂O betyder två vattenmolekyler, alltså 4 väteatomer och 2 syreatomer.',
    },
    model: {
      title: 'Modell: symboler, index och koefficienter',
      formula: 'koefficient · formel med index, till exempel 2 H₂O',
      symbols: [
        { symbol: 'atomsymbol', meaning: 'en eller två bokstäver för grundämnet, H för väte och O för syre' },
        { symbol: 'index', meaning: 'liten siffra efter symbolen som anger antal atomer i molekylen' },
        { symbol: 'koefficient', meaning: 'stor siffra före formeln som anger antal molekyler' },
        { symbol: 'pilen →', meaning: 'visar reaktanternas omvandling till produkter' },
      ],
      note: 'Exempel: 2 H₂ + O₂ → 2 H₂O. Vänster sida har 4 väte och 2 syre, höger sida har 4 väte och 2 syre. Formeln är balanserad.',
    },
    misconceptions: [
      { myth: 'Man får ändra indexsiffran för att få formeln att stämma.', correction: 'Indexsiffran beskriver ämnet. Ändrar du den blir det ett annat ämne, till exempel H₂O₂ i stället för H₂O. Balansering sker med koefficienter.' },
      { myth: 'Koefficienten gäller bara första atomen i formeln.', correction: 'Koefficienten gäller hela molekylen. 2 CO₂ betyder två koldioxidmolekyler, alltså 2 kolatomer och 4 syreatomer.' },
      { myth: 'En reaktionsformel visar hur snabbt reaktionen går.', correction: 'Formeln visar vilka ämnen som ingår och i vilka mängder. Hastigheten beror på temperatur, koncentration och katalysatorer och syns inte i formeln.' },
      { myth: 'Pilen betyder att reaktionen går åt båda hållen.', correction: 'En enkel pil visar riktningen för reaktionen. Vid jämviktsreaktioner används en dubbelriktad pil, och det är en annan situation.' },
    ],

    pitfall: {
      myth: 'Att H₂O betyder två vätemolekyler och en syremolekyl.',
      correction: 'H₂O betyder en molekyl med två väteatomer och en syreatom. Indexsiffran gäller atomerna i molekylen, inte antalet molekyler.',
    },
    inquiry: 'Skriv formler för vatten, koldioxid, syrgas och salt. Rita sedan modeller av molekylerna och jämför formel med modell.',
    assessment: 'Du visar att du kan området när du kan tolka och skriva enkla formler och kontrollera atomantal i en reaktion.',
  },

  'Luftens sammansättning': {
    figures: ['luft'],
    intro: [
      'Luft är en blandning av gaser, inte ett enda ämne. Ungefär fyra femtedelar är kväve och en femtedel syre, med små mängder argon, koldioxid och vattenånga. Sammansättningen är avgörande för livet: syret används i cellandningen och koldioxiden i fotosyntesen.',
      'I det här kapitlet lär du dig vad luften består av, hur man kan visa det med experiment och hur mänskliga utsläpp förändrar luftens sammansättning.',
    ],
    parts: [
      {
        heading: 'Luftens gaser och deras andelar',
        paragraphs: [
          'Torr luft består till cirka 78 procent av kväve och 21 procent av syre. Argon utgör knappt 1 procent och koldioxid ungefär 0,04 procent. Dessutom finns vattenånga i varierande mängd, mellan några tiondels procent och flera procent beroende på temperatur och väder.',
          'Kvävet är kemiskt ganska passivt och används inte direkt av djur och växter. Växter behöver kväve i form av nitrat eller ammonium, som bildas av bakterier i marken. Syret däremot används direkt i cellandningen hos nästan alla organismer.',
          'Luftens sammansättning anges som volymprocent, vilket innebär att 21 procent syre betyder att 21 liter av 100 liter luft är syre. Halterna varierar mycket lite utomhus men kan ändras snabbt i ett slutet rum där många personer vistas. Därför finns regler för hur ofta luften i klassrum och bostäder ska bytas ut.',
        ],
      },
      {
        heading: 'Visa luftens innehåll med experiment',
        paragraphs: [
          'Ett klassiskt försök visar att syre behövs för förbränning. Ett stearinljus som brinner under ett glas slocknar efter en stund, eftersom syret i luften förbrukas och koldioxid och vattenånga bildas. Vattennivån stiger inuti glaset när gaserna kyls och en del syre förbrukats.',
          'Ett annat försök är att leda inandningsluft och utandningsluft genom kalkvatten. Utandningsluften gör kalkvattnet grumligare, eftersom den innehåller mer koldioxid. På så sätt kan du visa att cellandningen förbrukar syre och bildar koldioxid.',
          'Ett annat sätt att undersöka luft är att låta stålull rosta i ett slutet rör och följa hur vattennivån stiger när syret förbrukas. Metoden ger ett jämnare resultat än ett ljus, eftersom ingen värme behöver tillföras under försöket. Båda försöken visar samma sak: luft består av flera gaser med olika egenskaper.',
        ],
      },
      {
        heading: 'Föroreningar och luftkvalitet',
        paragraphs: [
          'Luften kan innehålla partiklar och gaser från trafik, uppvärmning och industri. Partiklar kan tränga ned i lungorna och påverka hälsan, särskilt hos barn och äldre. Kväveoxider och svaveldioxid kan bilda surt nedfall som skadar mark och vatten.',
          'Koldioxidhalten har ökat sedan industrialiseringen på grund av förbränning av fossila bränslen. Koldioxid är inte giftig i sig, men den påverkar klimatet genom växthuseffekten. Därför mäts luftens sammansättning noggrant på stationer över hela världen.',
          'Luftkvaliteten påverkas av partiklar från trafik, vedeldning och industri samt av gaser som kväveoxider och svaveldioxid. Halterna mäts kontinuerligt och jämförs med gränsvärden, eftersom höga halter ökar risken för luftvägssjukdomar. Inomhus kan dessutom radon och fuktproblem påverka luften betydligt mer än utomhusluften.',
        ],
      },
    ],
    concepts: [
      { term: 'luft', text: 'En blandning av gaser, mest kväve och syre, som omger jorden och behövs för liv.' },
      { term: 'kväve', text: 'Den vanligaste gasen i luften, cirka 78 procent, som växter först måste få omvandlad av bakterier för att kunna använda.' },
      { term: 'koldioxid', text: 'En gas som bildas vid cellandning och förbränning och som används i fotosyntesen.' },
      { term: 'vattenånga', text: 'Vatten i gasform som finns i luften i varierande mängd och som bildas vid avdunstning.' },
      { term: 'luftkvalitet', text: 'Hur ren luften är, det vill säga hur låga halterna av skadliga partiklar och gaser är.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök utandningsluften',
      steps: [
        { label: '1. Förbered', text: 'Häll lite kalkvatten i två glas.' },
        { label: '2. Andas in', text: 'Blås försiktigt inandningsluft genom ett sugrör ned i det första glaset.' },
        { label: '3. Andas ut', text: 'Blås utandningsluft genom ett nytt sugrör ned i det andra glaset.' },
        { label: '4. Jämför', text: 'Kalkvattnet i glaset med utandningsluft blir grumligare.' },
        { label: '5. Förklara', text: 'Utandningsluften innehåller mer koldioxid eftersom cellandningen bildar koldioxid.' },
      ],
    },
    connections: [
      'Luftens sammansättning knyter ihop fotosyntes, cellandning och förbränning: samma gaser ingår i alla tre processerna.',
      'Kapitlet hänger också ihop med miljö och klimat, där utsläpp förändrar luftens innehåll.',
    ],
    summary: [
      'Luft är en blandning av cirka 78 procent kväve, 21 procent syre och små mängder argon, koldioxid och vattenånga. Syret används i cellandningen och koldioxiden i fotosyntesen.',
      'Förbränning och utsläpp förändrar luftens sammansättning och kan påverka hälsa och klimat.',
    ],
    exam: [
      'Kunna ange luftens viktigaste gaser och deras ungefärliga andelar.',
      'Kunna förklara varför växter inte kan använda kvävgas direkt.',
      'Kunna beskriva ett experiment som visar att syre behövs för förbränning.',
      'Kunna förklara varför utandningsluft gör kalkvatten grumligt.',
      'Kunna ge exempel på luftföroreningar och deras effekter.',
      'Kunna förklara varför koldioxidhalten mäts.',
    ],
    process: {
      title: 'Undersök luftens syrehalt med ett ljus',
      steps: [
        { label: '1. Förbered kärlet', text: 'Fäst ett värmeljus i botten av ett glas och markera vattennivån utanför glaset. Glaset ska vara torrt invändigt innan försöket börjar.' },
        { label: '2. Tänd ljuset', text: 'Tänd ljuset och låt det brinna en stund. Lågan förbrukar syre ur luften inuti glaset och bildar koldioxid och vattenånga.' },
        { label: '3. Täck glaset', text: 'Sätt ett större glas över ljuset så att det blir slutet. Lågan slocknar när syrehalten sjunker under den nivå som behövs för förbränning.' },
        { label: '4. Observera vattennivån', text: 'När lågan slocknat och glaset svalnat stiger vattennivån inuti glaset. Luften har blivit mindre till volymen eftersom syret förbrukats.' },
        { label: '5. Mät förändringen', text: 'Jämför nivån före och efter. Ökningen motsvarar ungefär en femtedel av volymen, vilket stämmer med att syre utgör omkring 21 procent av luften.' },
        { label: '6. Tolka försiktigt', text: 'Värme och vattenånga påverkar resultatet, så mätningen blir ungefärlig. Slutsatsen är att luft innehåller syre, inte att halten är exakt uppmätt.' },
      ],
      note: 'Försöket visar att luft är en blandning: en del av luften förbrukas vid förbränning, medan resten inte brinner.',
    },
    model: {
      title: 'Modell: luftens sammansättning',
      formula: 'luft ≈ 78 % kväve + 21 % syre + 1 % argon, koldioxid och andra gaser',
      symbols: [
        { symbol: 'N₂', meaning: 'kvävgas, den största beståndsdelen, används av växter via marken' },
        { symbol: 'O₂', meaning: 'syrgas, behövs för förbränning och cellandning' },
        { symbol: 'Ar', meaning: 'argon, en ädelgas som inte reagerar' },
        { symbol: 'CO₂', meaning: 'koldioxid, liten halt men viktig för klimat och fotosyntes' },
      ],
      note: 'Procenttalen gäller torr luft. Fuktig luft innehåller dessutom vattenånga, vars halt varierar med väder och temperatur.',
    },
    misconceptions: [
      { myth: 'Luft är ett grundämne.', correction: 'Luft är en blandning av flera gaser som inte bundit till varandra. Det går att separera luftens gaser genom att kyla luften.' },
      { myth: 'Syre är den största delen av luften.', correction: 'Kväve utgör ungefär 78 procent och syre 21 procent. Syret är alltså mindre än en fjärdedel av luften.' },
      { myth: 'Koldioxid är farligt bara för att det är en växthusgas.', correction: 'Koldioxid är nödvändig för fotosyntesen. I höga halter inomhus kan den ge trötthet och huvudvärk, och därför behövs ventilation.' },
      { myth: 'Luftföroreningar syns alltid som rök eller dimma.', correction: 'Många föroreningar är osynliga gaser, som kväveoxider och kolmonoxid. Därför mäts luftkvalitet med instrument, inte med ögat.' },
    ],

    pitfall: {
      myth: 'Att luft består av bara syre eller att kväve är skadligt.',
      correction: 'Luft är en blandning där kväve är den största delen och syre den näst största. Kväve är inte skadligt, men det måste omvandlas innan växter kan använda det.',
    },
    inquiry: 'Låt ett ljus brinna under ett glas i en skål med vatten. Mät hur vattennivån stiger och förklara med syreförbrukning och gasernas volymförändring.',
    assessment: 'Du visar att du kan området när du kan redogöra för luftens sammansättning och visa den med ett eget experiment.',
  },

  'Vattnets egenskaper och kretslopp': {
    figures: ['partikelmodell'],
    intro: [
      'Vatten är ett av de mest ovanliga ämnena vi känner. Det löser många ämnen, har hög kokpunkt och expanderar när det fryser. Dessa egenskaper beror på vattenmolekylens form och dess förmåga att binda till andra vattenmolekyler.',
      'I det här kapitlet lär du dig förklara vattnets egenskaper på partikelnivå, följa vattnets kretslopp och förstå varför rent vatten är en resurs som måste skyddas.',
    ],
    parts: [
      {
        heading: 'Vattenmolekylen och dess bindningar',
        paragraphs: [
          'Vattenmolekylen är böjd och har en ojämn laddningsfördelning: syreatomen drar till sig elektronerna, så molekylen blir polär. Därför kan vattenmolekyler binds till varandra med vätebindningar. Det förklarar varför vatten har hög kokpunkt och ytspänning och varför is flyter.',
          'När vatten fryser ordnar molekylerna sig i ett öppet mönster med vätebindningar, vilket gör att is har lägre densitet än flytande vatten. Därför bildas is på ytan av en sjö och fungerar som isolering för livet under ytan.',
          'Vattenmolekylen är böjd, inte rak, och det gör att laddningen fördelas ojämnt mellan ändarna. Den negativa sidan dras till positiva joner och den positiva sidan till negativa, vilket är förklaringen till att vatten löser salt. Vätebindningarna mellan molekylerna är svaga var för sig men starka tillsammans, och det ger vattnet dess ovanligt höga kokpunkt.',
        ],
      },
      {
        heading: 'Vatten som lösningsmedel',
        paragraphs: [
          'Eftersom vatten är polärt löser det salter och socker men inte fett och olja. När salt löses omges jonerna av vattenmolekyler som riktar sin laddning mot jonen. Det kallas hydratisering och gör att saltet fördelas jämnt i vattnet.',
          'Vattnets lösningsförmåga är en förutsättning för liv: näringsämnen transporteras lösta i blod och växtsaft. Samtidigt innebär det att föroreningar lätt sprids i vatten och kan nå grundvatten och dricksvatten.',
          'Ett ämne löses i vatten om dess partiklar dras starkare till vattnet än till varandra. Socker och salt löses därför lätt, medan fett och olja inte gör det eftersom deras molekyler är opolära. Tvål och diskmedel fungerar genom att de har en vattenälskande och en fettälskande ände, så att fettet kan föras bort med vattnet.',
        ],
      },
      {
        heading: 'Kretslopp och vattenresurser',
        paragraphs: [
          'I vattnets kretslopp avdunstar vatten från hav och mark, kondenserar till moln och faller som nederbörd. En del rinner på ytan tillbaka till haven, en del bildar grundvatten. Växternas transpiration bidrar också med vattenånga.',
          'Bara en liten del av jordens vatten är sötvatten som är lätt tillgängligt, och det är ojämnt fördelat. Därför behöver vatten renas, sparas och skyddas. I Sverige renas dricksvatten i vattenverk och avloppsvatten i reningsverk innan det släpps ut.',
          'Sötvatten utgör bara en liten del av jordens vatten, och större delen av det är bundet i is eller ligger djupt i marken. I Sverige är tillgången god, men uttag, föroreningar och torrperioder kan ändå ge brist lokalt. Att spara vatten och skydda grundvattnet är därför viktigt även här.',
        ],
      },
    ],
    concepts: [
      { term: 'polär molekyl', text: 'En molekyl med ojämn laddningsfördelning, som vatten, vilket gör att den kan binda till andra polära ämnen.' },
      { term: 'vätebindning', text: 'En attraktion mellan vattenmolekyler som förklarar vattnets höga kokpunkt och ytspänning.' },
      { term: 'ytspänning', text: 'En kraft i vattnets yta som gör att vissa insekter kan gå på vattnet.' },
      { term: 'löslighet', text: 'Hur mycket av ett ämne som kan lösas i en viss mängd vatten vid en viss temperatur.' },
      { term: 'grundvatten', text: 'Vatten som trängt ned i marken och fyller hålrum mellan jordpartiklar och bergsprickor.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök vattnets ytspänning',
      steps: [
        { label: '1. Fyll', text: 'Fyll ett glas nästan till kanten med vatten.' },
        { label: '2. Lägg försiktigt', text: 'Lägg försiktigt en nål eller ett gem på ytan med hjälp av en gaffel.' },
        { label: '3. Observera', text: 'Föremålet kan flyta trots att det är tyngre än vattnet.' },
        { label: '4. Bryt ytan', text: 'Tillsätt en droppe diskmedel. Föremålet sjunker.' },
        { label: '5. Förklara', text: 'Diskmedlet bryter vätebindningarna i ytan, och ytspänningen minskar.' },
      ],
    },
    connections: [
      'Vattnets egenskaper förklarar lösningar, separation och syror i kemin, och vattnets kretslopp knyter ihop kemin med biologi och geografi.',
      'Kapitlet förbereder också arbetet med vattenrening och miljögifter i högre årskurser.',
    ],
    summary: [
      'Vattenmolekylen är polär och binds till andra vattenmolekyler med vätebindningar, vilket ger hög kokpunkt, ytspänning och is som flyter. Vatten löser polära ämnen men inte fett.',
      'I kretsloppet avdunstar, kondenserar och faller vattnet tillbaka, och rent sötvatten är en begränsad resurs som måste skyddas.',
    ],
    exam: [
      'Kunna förklara varför vattenmolekylen är polär.',
      'Kunna förklara varför is flyter på vatten.',
      'Kunna förklara vad ytspänning är och hur den kan brytas.',
      'Kunna förklara varför vatten löser salt men inte fett.',
      'Kunna beskriva vattnets kretslopp och grundvattenbildning.',
      'Kunna ge exempel på hur dricksvatten renas.',
    ],
    process: {
      title: 'Från havsvatten till kranvatten',
      steps: [
        { label: '1. Vattnet avdunstar', text: 'Solen värmer hav och sjöar så att vatten övergår till vattenånga. Salter och föroreningar stannar kvar eftersom de inte avdunstar.' },
        { label: '2. Ångan kondenserar', text: 'Vattenångan stiger, kyls och bildar moln av små droppar. Här sker en naturlig destillation, eftersom vattnet lämnar de lösta ämnena bakom sig.' },
        { label: '3. Nederbörd och insamling', text: 'Vattnet faller som regn eller snö och samlas i sjöar, vattendrag och grundvatten. Marken filtrerar en del partiklar, men inte alla föroreningar.' },
        { label: '4. Rening i vattenverk', text: 'Råvattnet silas, filtreras genom sand och desinficeras. Syftet är att ta bort partiklar, smakämnen och sjukdomsframkallande mikroorganismer.' },
        { label: '5. Distribution', text: 'Det renade vattnet pumpas ut i ledningsnätet under tryck. Trycket gör att vattnet når kranarna även högt upp i hus.' },
        { label: '6. Avlopp och återföring', text: 'Använt vatten går till reningsverk där partiklar, organiskt material och näringsämnen avskiljs innan vattnet släpps ut i naturen igen.' },
      ],
      note: 'Vatten renas inte genom att det är nytt, utan genom fysikaliska och kemiska steg. Samma vatten har cirkulerat i miljontals år.',
    },
    model: {
      title: 'Modell: vattenmolekylen och dess bindningar',
      formula: 'H₂O, en böjd molekyl med polära bindningar',
      symbols: [
        { symbol: 'H₂O', meaning: 'två väteatomer bundna till en syreatom' },
        { symbol: 'polär', meaning: 'molekylen har en positiv och en negativ sida, vilket gör att den dras till andra vattenmolekyler' },
        { symbol: 'vätebindning', meaning: 'svag bindning mellan vattenmolekyler som ger hög kokpunkt och ytspänning' },
        { symbol: 'lösningsmedel', meaning: 'vatten löser många salter och sockerarter eftersom molekylerna är polära' },
      ],
      note: 'Vätebindningarna förklarar varför vatten har hög kokpunkt, varför is flyter och varför vatten kan stiga i växternas rör.',
    },
    misconceptions: [
      { myth: 'Vatten är ett grundämne eftersom det är genomskinligt och rent.', correction: 'Vatten är en förening av väte och syre. Elektrolys kan dela vatten i syrgas och vätgas, vilket visar att det inte är ett grundämne.' },
      { myth: 'Vatten leder alltid elektricitet.', correction: 'Rent vatten leder mycket dåligt. Det är de lösta jonerna, till exempel salt, som gör vatten ledande, och därför är det farligt att hantera el vid vatten.' },
      { myth: 'Is flyter för att det är lättare än vatten av en slump.', correction: 'När vatten fryser ordnar molekylerna sig i ett mönster med mer tomrum, vilket ger lägre densitet. Därför flyter is, och sjöar fryser uppifrån.' },
      { myth: 'Vatten kan inte ta slut eftersom det cirkulerar.', correction: 'Mängden vatten är i stort sett konstant, men rent sötvatten är begränsat. Föroreningar och överuttag kan göra att vatten blir oanvändbart på en plats.' },
    ],

    pitfall: {
      myth: 'Att is sjunker i vatten och att vatten löser alla ämnen.',
      correction: 'Is har lägre densitet än flytande vatten och flyter därför. Vatten löser många men inte alla ämnen, till exempel inte fett och olja.',
    },
    inquiry: 'Undersök hur många mynt du kan lägga i ett fullt glas innan vattnet rinner över. Förklara med ytspänning och vätebindningar.',
    assessment: 'Du visar att du kan området när du kan koppla vattnets egenskaper till molekylens uppbyggnad och beskriva kretsloppet.',
  },

  'Lösningar och blandningar': {
    figures: ['losning'],
    intro: [
      'När du rör salt i vatten bildas en lösning. Saltet är fördelat som joner mellan vattenmolekylerna och blandningen ser klar ut. I en suspension, som lera i vatten, svävar större partiklar och vätskan blir grumlig. I det här kapitlet lär du dig skilja på olika slags blandningar och förklara vad som påverkar upplösningen.',
      'Du ska också kunna förklara mättnad, koncentration och varför en del ämnen inte blandar sig med vatten.',
    ],
    parts: [
      {
        heading: 'Blandningstyper',
        paragraphs: [
          'En lösning är en homogen blandning där partiklarna är så små att de inte syns och blandningen är klar. En suspension är en heterogen blandning med större partiklar som svävar och så småningom sjunker. En kolloid ligger mellan: partiklarna är små men sprider ljus, som i mjölk.',
          'Skillnaden syns med ljus. En lösning släpper igenom ljus utan att sprida det, medan en suspension eller kolloid sprider ljuset så att den ser grumlig ut. Det kallas Tyndalleffekten och kan användas för att avgöra blandningstyp.',
          'En blandning kan vara homogen eller heterogen. I en homogen blandning som saltvatten är beståndsdelarna jämnt fördelade och syns inte, medan en heterogen blandning som sand och vatten har synliga delar. Luft är homogen trots att den består av flera gaser, eftersom gaserna är blandade redan på partikelnivå.',
        ],
      },
      {
        heading: 'Koncentration och mättnad',
        paragraphs: [
          'Koncentrationen anger hur mycket av ett ämne som finns i en viss volym lösning, ofta i gram per liter eller mol per liter. En koncentrerad lösning innehåller mycket löst ämne, en utspädd lite. När du späder en lösning med vatten minskar koncentrationen men mängden löst ämne är densamma.',
          'Varje ämne har en löslighet som beror på temperaturen. När inget mer kan lösas upp är lösningen mättad. Värmer du upp den kan mer lösas, och vid avsvalning kan överskottet bilda kristaller. Det används vid kristallisation och vid rening av ämnen.',
          'Koncentrationen kan anges på flera sätt, men i grundskolan används oftast gram per kubikdecimeter. Om du löser 10 g salt i 0,2 dm³ vatten blir koncentrationen 50 g/dm³, medan samma mängd i 1 dm³ ger 10 g/dm³. Det visar att det är förhållandet mellan mängd och volym som avgör, inte mängden ensam.',
        ],
      },
      {
        heading: 'Varför blandar sig vissa ämnen inte?',
        paragraphs: [
          'Lika löser lika: polära ämnen löser sig i polära lösningsmedel, och opolära i opolära. Vatten är polärt och löser salter och socker, medan olja är opolär och inte löser sig i vatten. När olja och vatten skakas bildar oljan droppar som snart samlas igen.',
          'Tvål och diskmedel har en molekyl med en polär och en opolär del. Den opolära delen binder till fettet och den polära till vattnet, vilket gör att fett kan sköljas bort med vatten. Det är ett praktiskt exempel på hur molekylernas egenskaper styr blandbarheten.',
          'Opolära ämnen som olja blandar sig inte med vatten eftersom vattenmolekylerna hellre binds till varandra än till oljemolekylerna. Skakar man kraftigt bildas små droppar som svävar en stund, men de förenas igen när blandningen får stå stilla. Emulsioner som mjölk hålls kvar genom att ett emulgeringsmedel hindrar dropparna från att flyta ihop.',
        ],
      },
    ],
    concepts: [
      { term: 'lösning', text: 'En homogen blandning där ett ämne är fördelat som små partiklar i en vätska och blandningen ser klar ut.' },
      { term: 'suspension', text: 'En blandning med större partiklar som svävar i en vätska och gör den grumlig.' },
      { term: 'koncentration', text: 'Hur mycket av ett löst ämne som finns i en viss volym lösning.' },
      { term: 'mättad lösning', text: 'En lösning där inget mer av ämnet kan lösas upp vid den aktuella temperaturen.' },
      { term: 'lika löser lika', text: 'Principen att polära ämnen löser sig i polära lösningsmedel och opolära i opolära.' },
    ],
    example: {
      title: 'Genomfört exempel: späd en lösning',
      steps: [
        { label: '1. Utgå från koncentrat', text: 'Häll 10 ml saftkoncentrat i ett glas.' },
        { label: '2. Späd', text: 'Tillsätt 90 ml vatten. Volymen blir 100 ml.' },
        { label: '3. Beräkna', text: 'Koncentrationen blir en tiondel av koncentratets, eftersom volymen ökade tio gånger.' },
        { label: '4. Jämför smak', text: 'Smaka på en outspädd droppe och på den utspädda lösningen.' },
        { label: '5. Slutsats', text: 'Mängden socker är densamma, men koncentrationen har minskat.' },
      ],
    },
    connections: [
      'Lösningar hänger ihop med separationsmetoder, syror och baser och med kroppens transport av näringsämnen.',
      'Koncentration är också grunden för att förstå dosering av läkemedel och för miljöanalyser av föroreningar i vatten.',
    ],
    summary: [
      'Lösningar är homogena och klara, medan suspensioner är grumliga. Koncentrationen anger mängden löst ämne per volym, och en mättad lösning kan inte lösa mer vid den temperaturen.',
      'Lika löser lika: polära ämnen löser sig i vatten och opolära i fett, och tvål bryggar mellan dem.',
    ],
    exam: [
      'Kunna skilja på lösning, suspension och kolloid.',
      'Kunna förklara vad koncentration betyder.',
      'Kunna förklara vad som händer när en lösning späds.',
      'Kunna förklara mättnad och kristallisation.',
      'Kunna förklara principen lika löser lika.',
      'Kunna förklara hur tvål hjälper till att lösa fett i vatten.',
    ],
    process: {
      title: 'Så blandas och mäts en lösning',
      steps: [
        { label: '1. Välj lösningsmedel', text: 'Vattnet är det vanligaste lösningsmedlet eftersom det är polärt och löser många salter och sockerarter. Fett löses inte i vatten men väl i bensin eller lacknafta.' },
        { label: '2. Väg det lösta ämnet', text: 'Väg upp en bestämd massa av ämnet, till exempel 20 g salt. Massan behövs för att kunna räkna ut lösningens koncentration senare.' },
        { label: '3. Lös upp under omrörning', text: 'Rör ned ämnet i vattnet tills det är jämnt fördelat. Omrörning skyndar på upplösningen men ändrar inte hur mycket som kan lösas.' },
        { label: '4. Mät lösningens volym', text: 'Häll över lösningen i en mätcylinder och läs av volymen. Volymen av den färdiga lösningen är det som används vid beräkning av koncentration.' },
        { label: '5. Beräkna koncentrationen', text: 'Dividera massan av det lösta ämnet med lösningens volym. 20 g salt i 0,5 dm³ vatten ger 20/0,5 = 40 g/dm³.' },
        { label: '6. Pröva mättnadsgränsen', text: 'Tillsätt mer salt under omrörning. När saltet inte längre löses utan ligger kvar på botten är lösningen mättad vid den temperaturen.' },
      ],
      note: 'Koncentration anges ofta i gram per kubikdecimeter, g/dm³, där 1 dm³ är samma sak som 1 liter.',
    },
    model: {
      title: 'Modell: koncentration',
      formula: 'koncentration = massa löst ämne / volym lösning',
      symbols: [
        { symbol: 'massa', meaning: 'mängden löst ämne', unit: 'gram, g' },
        { symbol: 'volym', meaning: 'lösningens volym, inte vattnets volym före upplösning', unit: 'kubikdecimeter, dm³' },
        { symbol: 'koncentration', meaning: 'hur mycket löst ämne som finns per volym', unit: 'gram per kubikdecimeter, g/dm³' },
      ],
      note: 'Exempel: 5 g socker i 0,25 dm³ vatten ger 5/0,25 = 20 g/dm³. Späder du lösningen till dubbel volym halveras koncentrationen.',
    },
    misconceptions: [
      { myth: 'Koncentration och mängd är samma sak.', correction: 'Mängden är hur mycket ämne som finns totalt, koncentrationen är mängden per volym. En stor mängd utspädd lösning kan ha lägre koncentration än en liten stark.' },
      { myth: 'Mer vatten gör att mer ämne kan lösas.', correction: 'Mer vatten ger plats för mer ämne totalt, men lösligheten per volym vatten ändras inte av mängden vatten. Det är temperaturen som ändrar lösligheten.' },
      { myth: 'En mättad lösning kan inte lösa något mer alls.', correction: 'Mättnaden gäller ett bestämt ämne vid en bestämd temperatur. Värmer du lösningen kan mer lösas, och ett annat ämne kan fortfarande lösas.' },
      { myth: 'Grumlig vätska är en lösning.', correction: 'Grumlig vätska är oftast en suspension där partiklarna inte är lösta. De kan filtreras bort, medan lösta ämnen passerar filtret.' },
    ],

    pitfall: {
      myth: 'Att socker försvinner när det löses och att allt som ser klart ut är rent vatten.',
      correction: 'Sockret finns kvar som partiklar i lösningen och kan återfås genom avdunstning. Klar vätska kan innehålla lösta ämnen.',
    },
    inquiry: 'Gör lösningar med olika mängd salt i samma volym vatten. Jämför smak och undersök när saltet inte längre löses upp. Rita en tabell över mängd och resultat.',
    assessment: 'Du visar att du kan området när du kan skilja på blandningstyper, förklara koncentration och mättnad och använda principen lika löser lika.',
  },

  'Separationsmetoder': {
    figures: ['filtrering'],
    intro: [
      'En blandning kan delas upp med fysikaliska metoder om ämnena skiljer sig i partikelstorlek, densitet, löslighet eller kokpunkt. Filtrering, dekantering, centrifugering, avdunstning, destillation och magnetisk separation är vanliga metoder. I det här kapitlet lär du dig välja rätt metod och beskriva den steg för steg.',
      'Du ska också kunna förklara varför en metod fungerar för en blandning men inte för en annan, och hur metoder kan kombineras.',
    ],
    parts: [
      {
        heading: 'Metoder för fasta partiklar i vätska',
        paragraphs: [
          'Filtrering används när fasta partiklar ska skiljas från en vätska. Blandningen hälls genom ett filter, där partiklarna stannar och vätskan passerar. Ju mindre porer filtret har, desto mindre partiklar fastnar. Filtrering fungerar inte för lösta ämnen, eftersom de passerar genom filtret.',
          'Dekantering innebär att vätskan försiktigt hälls av efter att partiklarna sjunkit till botten. Centrifugering snabbar på samma process genom att snurra blandningen så att tyngre partiklar pressas utåt. Båda metoderna utnyttjar skillnader i densitet och partikelstorlek.',
          'Filtrering fungerar när partiklarna är större än hålen i filtret, och därför kan sand och lera avskiljas från vatten men inte salt. Sedimentation är ett långsammare alternativ där tyngdkraften får partiklarna att sjunka till botten. I vattenverk kombineras dessa metoder med kemisk fällning för att få bort även mycket små partiklar.',
        ],
      },
      {
        heading: 'Metoder för lösta ämnen',
        paragraphs: [
          'Avdunstning används när ett löst ämne ska återvinnas ur en lösning. Vätskan får avdunsta och det lösta ämnet blir kvar. Kristallisation är en variant där en mättad lösning svalnar långsamt så att ämnet bildar ordnade kristaller i stället för ett pulver.',
          'Destillation används när två vätskor med olika kokpunkt ska separeras, till exempel vatten och etanol. Vätskan värms upp, den med lägst kokpunkt avdunstar först, och ångan kyls ned och samlas upp i en annan behållare. Destillation används bland annat för att framställa dricksvatten ur saltvatten.',
          'Destillation används när två vätskor ska skiljas åt, till exempel vatten och alkohol, eftersom de förångas vid olika temperatur. Vid indunstning får man tillbaka det fasta ämnet, medan destillation ger tillbaka vätskan. Båda metoderna bygger på skillnader i kokpunkt och kräver uppvärmning.',
        ],
      },
      {
        heading: 'Välja och kombinera metoder',
        paragraphs: [
          'Metodvalet börjar med frågan: vad är blandningen gjord av och vilka egenskaper skiljer ämnena? Sand och vatten skiljs med filtrering, salt och vatten med avdunstning, järnfilspån med magnet och två vätskor med destillation. Ofta krävs flera steg i följd.',
          'Ett exempel är att separera salt, sand och järnfilspån. Först tar du bort järnet med en magnet, sedan löser du saltet i vatten och filtrerar bort sanden, och till sist får du saltet genom avdunstning. Varje steg utnyttjar en specifik egenskap, och inget ämne förändras kemiskt.',
          'I praktiken behövs ofta flera steg efter varandra. Saltvatten med sand renas genom att först filtreras och sedan indunstas, och havsvatten kan göras drickbart genom avsaltning med destillation eller omvänd osmos. Ordningen spelar roll: filtrerar man efter indunstning har saltet redan fastnat i kärlet.',
        ],
      },
    ],
    concepts: [
      { term: 'filtrering', text: 'En metod där en blandning hälls genom ett filter så att fasta partiklar stannar och vätskan passerar.' },
      { term: 'dekantering', text: 'Att försiktigt hälla av en vätska från en bottenfällning utan att röra upp den.' },
      { term: 'destillation', text: 'En metod där vätskor med olika kokpunkt separeras genom att den ena först avdunstar och sedan kondenseras.' },
      { term: 'centrifugering', text: 'En metod där blandningen snurras så att tyngre partiklar samlas i botten eller vid kanten.' },
      { term: 'kristallisation', text: 'När ett löst ämne bildar ordnade kristaller vid långsam avsvalning eller avdunstning.' },
    ],
    example: {
      title: 'Genomfört exempel: separera en blandning i tre steg',
      steps: [
        { label: '1. Magnet', text: 'Dra ut järnfilspånen ur blandningen med en magnet.' },
        { label: '2. Lös upp', text: 'Rör ned resten i vatten så att saltet löses.' },
        { label: '3. Filtrera', text: 'Häll genom ett filter. Sanden stannar, saltvattnet passerar.' },
        { label: '4. Avdunsta', text: 'Låt saltvattnet avdunsta eller värm försiktigt så att saltet blir kvar.' },
        { label: '5. Kontrollera', text: 'Väg de tre delarna och jämför med ursprungsmassan. Inget ämne har försvunnit.' },
      ],
    },
    connections: [
      'Separation bygger på egenskaper som partikelstorlek, densitet, löslighet och kokpunkt, vilka du lärt dig i kapitlen om materia och lösningar.',
      'Metoderna används i vattenverk, återvinning, läkemedelstillverkning och kemisk analys, vilket visar deras praktiska betydelse.',
    ],
    summary: [
      'Filtrering, dekantering och centrifugering skiljer fasta partiklar från vätska. Avdunstning, kristallisation och destillation används för lösta ämnen och vätskor med olika kokpunkt.',
      'Metoden väljs efter ämnenas egenskaper, och en blandning kan behöva separeras i flera steg.',
    ],
    exam: [
      'Kunna förklara hur filtrering och dekantering fungerar.',
      'Kunna förklara varför filtrering inte fungerar för saltvatten.',
      'Kunna beskriva destillation och när den används.',
      'Kunna förklara skillnaden mellan avdunstning och kristallisation.',
      'Kunna välja metod för en given blandning och motivera valet.',
      'Kunna beskriva en separation i flera steg.',
    ],
    process: {
      title: 'Rena salt ur saltvatten i tre steg',
      steps: [
        { label: '1. Bestäm vad som ska avskiljas', text: 'Saltvatten innehåller salt lösta som enskilda joner, inte som synliga partiklar. Därför räcker det inte att hälla vätskan genom ett vanligt filter.' },
        { label: '2. Filtrera bort det olösliga', text: 'Har vätskan också sand eller lera hälls den genom ett filterpapper. Fasta partiklar stannar i filtret medan vätskan passerar, och då får du en klar lösning.' },
        { label: '3. Indunsta vattnet', text: 'Värm lösningen försiktigt så att vattnet avdunstar. Saltet stannar kvar i kärlet eftersom det inte övergår till gas vid vattnets kokpunkt.' },
        { label: '4. Låt kristallerna bildas', text: 'När vattnet försvinner blir lösningen övermättad och saltkristaller växer fram. Långsam avdunstning ger större och renare kristaller än snabb kokning.' },
        { label: '5. Kontrollera resultatet', text: 'Väg saltet och jämför med den mängd som vägdes upp från början. En del salt kan ha stänkt bort, men i ett noggrant försök blir massan ungefär densamma.' },
        { label: '6. Välj metod efter blandning', text: 'Olösliga partiklar avskiljs med filtrering, lösta ämnen med indunstning eller destillation. Magnetisk separation fungerar bara när en komponent dras till en magnet.' },
      ],
      note: 'Filtrering skiljer på partikelstorlek, indunstning skiljer på kokpunkt. Att välja rätt metod kräver att du vet om ämnet är löst eller bara uppslammat.',
    },
    model: {
      title: 'Modell: metod efter partikelstorlek',
      formula: 'stora partiklar → filtrering | lösta ämnen → indunstning eller destillation | magnetiska ämnen → magnet',
      symbols: [
        { symbol: 'filtrering', meaning: 'avskiljer olösliga fasta partiklar från en vätska' },
        { symbol: 'indunstning', meaning: 'avskiljer ett löst fast ämne genom att vätskan avdunstar' },
        { symbol: 'destillation', meaning: 'avskiljer vätskor med olika kokpunkt genom att först förånga och sedan kyla' },
        { symbol: 'suspension', meaning: 'fasta partiklar som svävar i en vätska utan att vara lösta' },
      ],
      note: 'En lösning är klar och genomskinlig även om den är färgad, medan en suspension är grumlig. Det är första ledtråden när du ska välja metod.',
    },
    misconceptions: [
      { myth: 'Ett filter kan ta bort salt ur saltvatten.', correction: 'Salt är löst som joner och passerar filtret tillsammans med vattnet. Saltet måste avskiljas genom indunstning eller destillation.' },
      { myth: 'Destillation är samma sak som filtrering.', correction: 'Filtrering skiljer på partikelstorlek i en vätska. Destillation skiljer på ämnen genom att de förångas vid olika temperatur.' },
      { myth: 'Grumligt vatten är förorenat av lösta ämnen.', correction: 'Grumlighet beror oftast på olösta partiklar, som kan filtreras bort. Lösta ämnen syns inte men kan ändå finnas i klart vatten.' },
      { myth: 'Alla separationsmetoder fungerar på alla blandningar.', correction: 'Metoden måste passa blandningens egenskaper. En magnet hjälper inte mot socker, och ett filter hjälper inte mot salt.' },
    ],

    pitfall: {
      myth: 'Att alla blandningar kan separeras med samma metod och att separation ändrar ämnena kemiskt.',
      correction: 'Metoden måste passa ämnenas egenskaper, och fysikalisk separation ändrar inte ämnenas kemiska identitet.',
    },
    inquiry: 'Blanda sand, salt och vatten. Separera med filtrering och avdunstning, väg delarna och jämför med utgångsmassan.',
    assessment: 'Du visar att du kan området när du kan välja och beskriva en lämplig separationsmetod och förklara varför den fungerar.',
  },

  'Syror och baser i vardagen': {
    figures: ['ph-skala'],
    intro: [
      'Citron, ättika och kolsyrad dryck är sura. Tvål, bakpulver och bikarbonat är basiska. Syror och baser finns överallt i vardagen, och deras styrka mäts på pH-skalan. I det här kapitlet lär du dig känna igen syror och baser, förklara vad pH betyder och vad som händer när en syra möter en bas.',
      'Du ska också kunna resonera om säkerhet och om varför balansen mellan syra och bas är viktig i kroppen och i miljön.',
    ],
    parts: [
      {
        heading: 'Syror och baser',
        paragraphs: [
          'En syra avger vätejoner när den löses i vatten. En bas tar upp vätejoner eller avger hydroxidjoner. Citronsyra finns i citron, ättiksyra i ättika och kolsyra i läsk. Natriumhydroxid är en stark bas som finns i ugnsrengöring, och ammoniak är en bas som finns i vissa rengöringsmedel.',
          'Syror smakar surt och kan lösa upp kalk och metaller. Baser känns hala och löser upp fett, vilket är anledningen till att de används i rengöring. Både starka syror och starka baser är frätande och ska hanteras försiktigt med skydd och utan direkt kontakt med hud och ögon.',
          'Syror finns i citron, ättika och magsaft, medan baser finns i tvål, bakpulver och avloppsrens. Gemensamt för syror är att de avger vätejoner i vatten, och för baser att de tar upp dem. Ju fler vätejoner som frigörs, desto surare blir lösningen och desto lägre blir pH-värdet.',
        ],
      },
      {
        heading: 'pH-skalan',
        paragraphs: [
          'pH-skalan går från 0 till 14. Värden under 7 är sura, 7 är neutralt och värden över 7 är basiska. Skalan är logaritmisk, vilket betyder att pH 3 är tio gånger surare än pH 4 och hundra gånger surare än pH 5. Därför kan en liten pH-förändring betyda en stor skillnad i surhet.',
          'pH mäts med indikatorer, som lackmuspapper eller universalindikator, eller med en pH-meter. Rödkålssaft är en naturlig indikator som skiftar från rött i syra till blått och grönt i bas. Att mäta pH är viktigt i akvarier, pooler, jordbruk och livsmedel.',
          'Skalan går från 0 till 14 och är logaritmisk, vilket gör att skillnaden mellan två steg är tiofaldig. Magsaft har pH 1 till 2 och är starkt sur, rent vatten har pH 7 och blod ligger strax över 7. Växter och djur fungerar bara inom smala pH-intervall, och därför är blodets buffertar livsviktiga.',
        ],
      },
      {
        heading: 'Neutralisation och vardag',
        paragraphs: [
          'När en syra och en bas blandas kan de neutralisera varandra och bilda vatten och ett salt. Det är principen bakom bakpulver, som innehåller bikarbonat och en syra som reagerar när deg får vätska och värme. Samma princip används när man neutraliserar spill av syra med bikarbonat.',
          'I kroppen måste pH hållas inom snäva gränser. Magen är starkt sur för att bryta ned mat och döda bakterier, medan blodet är svagt basiskt. I naturen påverkas sjöar och mark av surt nedfall, och kalkning kan användas för att motverka försurning.',
          'Vid neutralisation reagerar vätejoner och hydroxidjoner med varandra och bildar vatten. Kvar blir ett salt, till exempel natriumklorid när saltsyra neutraliseras med natriumhydroxid. I jordbruket används kalk för att höja pH i sura jordar, och i tarmen neutraliseras magsaften av bikarbonat från bukspottkörteln.',
        ],
      },
    ],
    concepts: [
      { term: 'syra', text: 'Ett ämne som avger vätejoner i vatten, smakar surt och har pH under 7.' },
      { term: 'bas', text: 'Ett ämne som tar upp vätejoner eller avger hydroxidjoner, känns halt och har pH över 7.' },
      { term: 'pH', text: 'Ett mått på surhet från 0 till 14, där 7 är neutralt och skalan är logaritmisk.' },
      { term: 'indikator', text: 'Ett ämne som byter färg beroende på pH och används för att mäta surhet.' },
      { term: 'neutralisation', text: 'När en syra och en bas reagerar med varandra och bildar vatten och ett salt.' },
    ],
    example: {
      title: 'Genomfört exempel: mät pH i hushållet',
      steps: [
        { label: '1. Samla prover', text: 'Citronsaft, ättika, mjölk, vatten, tvål och bikarbonatlösning.' },
        { label: '2. Mät', text: 'Doppa universalindikator eller pH-meter i varje prov.' },
        { label: '3. Läs av', text: 'Jämför färgen med skalan och skriv upp pH-värdet.' },
        { label: '4. Sortera', text: 'Dela in proverna i sura, neutrala och basiska.' },
        { label: '5. Testa neutralisation', text: 'Blanda lite bikarbonat i ättika och mät pH igen. Värdet närmar sig neutralt.' },
      ],
    },
    connections: [
      'Syror och baser bygger på kunskapen om joner och lösningar och förbereder arbetet med pH-beräkningar i åk 7–9.',
      'De knyter också ihop kemin med biologi, eftersom kroppens pH regleras noggrant, och med miljöfrågor som försurning.',
    ],
    summary: [
      'Syror har pH under 7 och baser över 7. Skalan är logaritmisk, så små skillnader i pH motsvarar stora skillnader i surhet. Indikatorer och pH-meter används för att mäta.',
      'När en syra och en bas blandas kan de neutraliseras och bilda vatten och salt, vilket är viktigt i matlagning, kroppen och miljön.',
    ],
    exam: [
      'Kunna ge exempel på sura och basiska ämnen i vardagen.',
      'Kunna förklara vad pH-skalan visar och vad neutralt pH är.',
      'Kunna förklara varför pH-skalan är logaritmisk.',
      'Kunna beskriva hur en indikator fungerar.',
      'Kunna förklara vad som händer vid neutralisation.',
      'Kunna ge exempel på varför pH är viktigt i kroppen och miljön.',
    ],
    process: {
      title: 'Testa surhet och neutralisera',
      steps: [
        { label: '1. Ta reda på vad som ska undersökas', text: 'Bestäm om du ska mäta surheten i ett hushållsämne eller neutralisera en syra. Syror och baser ska alltid hanteras med skyddsglasögon och i små mängder.' },
        { label: '2. Använd en indikator', text: 'Lägg en droppe av vätskan på pH-papper eller tillsätt indikator. Färgen jämförs med en färgskala som ger ett ungefärligt pH-värde.' },
        { label: '3. Läs av pH-värdet', text: 'Värde under 7 betyder surt, 7 betyder neutralt och över 7 betyder basiskt. Ett lågt värde betyder starkare surhet, inte svagare.' },
        { label: '4. Välj motmedel', text: 'En syra neutraliseras med en bas och en bas med en syra. Bakpulver är en svag bas som kan användas mot spilld syra i små mängder.' },
        { label: '5. Tillsätt långsamt', text: 'Tillsätt motmedlet i små portioner under omrörning och mät pH efter varje gång. Att hälla i allt på en gång kan göra lösningen starkt basisk i stället.' },
        { label: '6. Kontrollera och sammanfatta', text: 'Mät igen tills pH ligger nära 7. Vid neutralisation bildas salt och vatten, till exempel när saltsyra möter natriumhydroxid.' },
      ],
      note: 'Vid neutralisation bildas alltid vatten och ett salt. Det är därför lösningen smakar salt och inte sur efter reaktionen.',
    },
    model: {
      title: 'Modell: pH-skalan och indikatorer',
      formula: 'pH < 7 surt | pH = 7 neutralt | pH > 7 basiskt',
      symbols: [
        { symbol: 'H⁺', meaning: 'vätejon, ju fler sådana joner desto surare lösning' },
        { symbol: 'OH⁻', meaning: 'hydroxidjon, ger basisk lösning' },
        { symbol: 'indikator', meaning: 'ämne som byter färg beroende på pH, till exempel rödkålssaft' },
        { symbol: 'neutralisation', meaning: 'syra + bas → salt + vatten' },
      ],
      note: 'pH-skalan är logaritmisk: pH 3 är tio gånger surare än pH 4, och hundra gånger surare än pH 5.',
    },
    misconceptions: [
      { myth: 'Ett högt pH-värde betyder stark syra.', correction: 'Lågt pH betyder surt och högt pH betyder basiskt. Starkare surhet ligger längre ned på skalan, inte högre upp.' },
      { myth: 'Alla syror är farliga och alla baser är ofarliga.', correction: 'Både syror och baser kan vara frätande, till exempel kaustiksoda. Styrkan beror på ämnet och koncentrationen, inte på om det kallas syra eller bas.' },
      { myth: 'Neutralisation gör lösningen helt ofarlig.', correction: 'Vid neutralisation bildas ett salt som kan vara skadligt för miljön. Lösningen ska fortfarande tas om hand på rätt sätt.' },
      { myth: 'pH-papper visar exakt vilket pH en vätska har.', correction: 'pH-papper ger ett ungefärligt värde, ofta med ett stegs noggrannhet. För exakta mätningar används pH-meter som kalibreras före användning.' },
    ],

    pitfall: {
      myth: 'Att alla syror är farliga och att starkare surhet alltid är farligare.',
      correction: 'Många syror är ofarliga i mat, som citronsyra och ättiksyra. Farligheten beror på styrka och koncentration, inte bara på pH-värdet.',
    },
    inquiry: 'Gör en indikator av rödkålssaft och testa pH i sex hushållsämnen. Gör en färgskala och jämför med universalindikator.',
    assessment: 'Du visar att du kan området när du kan mäta pH, förklara skalan och beskriva neutralisation med ett eget exempel.',
  },

  'Kemiska reaktioner': {
    figures: ['reaktion'],
    intro: [
      'En kemisk reaktion innebär att atomer byter partner och bildar nya ämnen. Atomerna själva är desamma, men molekylerna är nya och har andra egenskaper. I det här kapitlet lär du dig känna igen en reaktion, skriva enkla reaktionsformler och förklara energiförändringar.',
      'Du ska också kunna skilja på en kemisk reaktion och en fysikalisk förändring och förklara varför massan bevaras.',
    ],
    parts: [
      {
        heading: 'Tecken på reaktion och massans bevarande',
        paragraphs: [
          'En kemisk reaktion kan visa sig genom färgändring, gasbildning, värmeutveckling, ljus, lukt eller att ett fast ämne bildas ur en lösning. När järn rostar, när ved brinner och när bakpulver reagerar med vatten bildas nya ämnen. Det är det avgörande kriteriet.',
          'Massan bevaras vid en reaktion. Atomerna finns kvar, bara omgrupperade, och därför väger utgångsämnena lika mycket som produkterna. Om en gas bildas och lämnar systemet kan det se ut som om massan minskar, men gasen finns i luften. Ett slutet system krävs för att visa massans bevarande.',
          'Typiska tecken är att det bildas gas, att temperaturen ändras, att färgen ändras eller att ett fast ämne faller ut ur en lösning. Ett enskilt tecken är inte bevis, och därför upprepas försöket och jämförs med en kontroll. Massan mäts före och efter i ett slutet system för att visa att inga atomer försvunnit.',
        ],
      },
      {
        heading: 'Reaktionsformler och balansering',
        paragraphs: [
          'I en reaktionsformel skrivs utgångsämnena till vänster och produkterna till höger. Formeln för förbränning av kol är C + O₂ → CO₂. Antalet atomer av varje slag måste vara lika på båda sidor, annars är formeln inte balanserad. Att balansera handlar om att justera koefficienterna, inte att ändra indexsiffrorna.',
          'Ett exempel är vätgas som brinner: 2 H₂ + O₂ → 2 H₂O. Här finns fyra väteatomer och två syreatomer på båda sidor. Balansering är en kontroll av att ingen atom har skapats eller försvunnit, och den är grunden för alla beräkningar i kemin.',
          'Balansering handlar om att hitta de minsta heltalen som gör att antalet atomer stämmer på båda sidor. För förbränning av metan räcker det att sätta 2 framför syrgasen och 2 framför vattnet. Metoden är densamma även för mer komplicerade reaktioner, men då krävs oftast flera försök innan alla grundämnen stämmer.',
        ],
      },
      {
        heading: 'Energi i reaktioner',
        paragraphs: [
          'Reaktioner kan avge eller ta upp energi. Exoterma reaktioner avger värme, som förbränning och rostning. Endoterma reaktioner tar upp värme från omgivningen, som när bakpulver reagerar och blandningen känns kall. Energin lagras i eller frigörs från bindningarna mellan atomerna.',
          'Aktiveringsenergi är den energi som krävs för att en reaktion ska starta. Ett ljus eller en gnista kan ge tillräcklig energi för att ved ska börja brinna. En katalysator kan sänka aktiveringsenergin och påskynda reaktionen utan att själv förbrukas, vilket är viktigt i både industri och kroppens enzymer.',
          'En exoterm reaktion avger värme, som när ved brinner eller när järn rostar långsamt. En endoterm reaktion tar upp värme, som när bakpulver löses i vatten och blandningen känns kall. Energin lagras i bindningarna och flyttas mellan ämnena och omgivningen, men skapas aldrig ur tomma intet.',
        ],
      },
    ],
    concepts: [
      { term: 'kemisk reaktion', text: 'En förändring där atomer byter partner och nya ämnen bildas, medan atomerna själva finns kvar.' },
      { term: 'reaktant', text: 'Ett utgångsämne som förbrukas i en kemisk reaktion.' },
      { term: 'produkt', text: 'Ett ämne som bildas i en kemisk reaktion.' },
      { term: 'exoterm reaktion', text: 'En reaktion som avger energi, oftast som värme, till omgivningen.' },
      { term: 'aktiveringsenergi', text: 'Den energi som behövs för att en kemisk reaktion ska komma igång.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en reaktion med bakpulver',
      steps: [
        { label: '1. Väg', text: 'Väg en skål med bakpulver och en behållare med ättika.' },
        { label: '2. Blanda', text: 'Häll ättikan över bakpulvret och sätt genast på ett lock.' },
        { label: '3. Observera', text: 'Det bubblar kraftigt och bildas gas, koldioxid.' },
        { label: '4. Väg igen', text: 'Med locket på är massan densamma som före reaktionen.' },
        { label: '5. Förklara', text: 'Nya ämnen har bildats, men atomerna finns kvar. Gasen stannar i det slutna systemet.' },
      ],
    },
    connections: [
      'Reaktioner knyter ihop atommodellen, formler och energi, och förklarar förbränning, rost och cellandning.',
      'Balansering och massans bevarande är grunden för beräkningar i högre årskurser och för laborativt arbete.',
    ],
    summary: [
      'Vid en kemisk reaktion byter atomerna partner och nya ämnen bildas, men massan bevaras. Reaktioner kan avge eller ta upp energi och kräver ofta aktiveringsenergi för att starta.',
      'Reaktionsformler visar utgångsämnen och produkter, och antalet atomer måste vara lika på båda sidor.',
    ],
    exam: [
      'Kunna ge fyra tecken på att en kemisk reaktion sker.',
      'Kunna förklara varför massan bevaras vid en reaktion.',
      'Kunna skriva och balansera en enkel reaktionsformel.',
      'Kunna skilja på reaktanter och produkter.',
      'Kunna förklara skillnaden mellan exoterm och endoterm reaktion.',
      'Kunna förklara vad aktiveringsenergi är.',
    ],
    process: {
      title: 'Visa massans bevarande i en sluten påse',
      steps: [
        { label: '1. Väg allt före reaktionen', text: 'Lägg bakpulver i en liten behållare och ättika i en påse. Väg påsen med innehåll innan ämnena blandas, och skriv upp massan.' },
        { label: '2. Försegla systemet', text: 'Stäng påsen ordentligt så att ingen gas kan komma ut. Ett slutet system är en förutsättning för att massan ska kunna jämföras.' },
        { label: '3. Blanda ämnena', text: 'Vänd påsen så att ättikan rinner ned till bakpulvret. Det börjar bubbla och påsen spänns ut av den gas som bildas.' },
        { label: '4. Identifiera gasen', text: 'Gasen som bildas är koldioxid, samma gas som finns i utandningsluft. Den kan visas genom att ledas ned i kalkvatten, som blir grumligt.' },
        { label: '5. Väg igen', text: 'Väg påsen när reaktionen avstannat. Massan är densamma som före reaktionen, eftersom inga atomer har lämnat systemet.' },
        { label: '6. Jämför med öppen behållare', text: 'Upprepa försöket i en öppen behållare. Nu minskar massan, eftersom koldioxiden lämnar systemet och försvinner ut i luften.' },
      ],
      note: 'Massan bevaras alltid i ett slutet system. Ser massan ut att minska har något lämnat systemet, oftast en gas.',
    },
    model: {
      title: 'Modell: massans bevarande och energi',
      formula: 'massa reaktanter = massa produkter, energi = bundet i bindningar',
      symbols: [
        { symbol: 'reaktanter', meaning: 'ämnena före reaktionen' },
        { symbol: 'produkter', meaning: 'ämnena som bildas i reaktionen' },
        { symbol: 'exoterm', meaning: 'reaktion som avger värme till omgivningen' },
        { symbol: 'endoterm', meaning: 'reaktion som tar upp värme från omgivningen' },
      ],
      note: 'Atomer skapas inte och förstörs inte i kemiska reaktioner, de byter bara partner. Därför är massan densamma, medan energin flyttas mellan bindningar och omgivning.',
    },
    misconceptions: [
      { myth: 'Massa försvinner när något brinner upp.', correction: 'Atomerna finns kvar i askan och i gaserna som bildas. I ett öppet system sprids gaserna ut i luften, och därför ser massan ut att minska.' },
      { myth: 'En reaktion har skett bara om det bildas en ny färg.', correction: 'Tecken på reaktion kan också vara gasbildning, temperaturändring, ljus eller att ett fast ämne bildas. Färgändring är bara ett av flera tecken.' },
      { myth: 'Värme som bildas vid en reaktion kommer från ingenting.', correction: 'Energin frigörs från kemiska bindningar när nya, starkare bindningar bildas. Den har funnits lagrad i ämnena hela tiden.' },
      { myth: 'En katalysator förbrukas i reaktionen.', correction: 'En katalysator snabbar på reaktionen utan att förbrukas. Den kan därför användas igen och behöver inte räknas in i reaktanterna.' },
    ],

    pitfall: {
      myth: 'Att massa försvinner när något brinner och att balansering innebär att ändra indexsiffror.',
      correction: 'Vid förbränning bildas gaser som går ut i luften, men atomerna finns kvar. Balansering görs genom att ändra koefficienterna framför formlerna, aldrig indexsiffrorna.',
    },
    inquiry: 'Låt bakpulver och ättika reagera i en sluten påse på en våg. Väg före och efter och förklara resultatet med massans bevarande.',
    assessment: 'Du visar att du kan området när du kan identifiera en reaktion, balansera en enkel formel och förklara energi och massans bevarande.',
  },

  'Förbränning och fotosyntes ur ett kemiskt perspektiv': {
    figures: ['kolets-kretslopp'],
    intro: [
      'Förbränning och fotosyntes är varandras motsatser. Vid förbränning reagerar ett bränsle med syre och bildar koldioxid och vatten under värmeutveckling. Vid fotosyntes använder växten ljusenergi för att bygga socker av koldioxid och vatten och avger syre.',
      'I det här kapitlet lär du dig skriva reaktionerna som formler, förklara energiomvandlingen och resonera om hur de två processerna hänger ihop i kolets kretslopp.',
    ],
    parts: [
      {
        heading: 'Förbränning som kemisk reaktion',
        paragraphs: [
          'Förbränning är en snabb reaktion mellan ett bränsle och syre. Vid fullständig förbränning av kol bildas koldioxid: C + O₂ → CO₂. Vid förbränning av metan bildas koldioxid och vatten: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Reaktionen är exoterm och avger värme och ljus.',
          'Vid ofullständig förbränning, när syret inte räcker till, bildas kolmonoxid i stället för koldioxid. Kolmonoxid är giftig eftersom den binder till hemoglobin och hindrar syretransporten. Därför är ventilation viktig vid eldstäder och kolgrillar.',
          'Fullständig förbränning kräver tillräckligt med syre och ger koldioxid och vatten. I en motor eller en dåligt justerad brännare blir förbränningen ofullständig och det bildas kolmonoxid, en giftig gas utan lukt. Därför finns krav på ventilation och på kolmonoxidlarm i bostäder.',
        ],
      },
      {
        heading: 'Fotosyntes som kemisk reaktion',
        paragraphs: [
          'Fotosyntesen kan sammanfattas som 6 CO₂ + 6 H₂O + ljusenergi → C₆H₁₂O₆ + 6 O₂. Växten använder ljusenergi för att bygga socker (glukos) av koldioxid och vatten, och syre bildas som biprodukt. Reaktionen är endoterm: energi lagras i sockret.',
          'Sockret kan växten använda som energikälla i cellandningen eller bygga om till stärkelse och cellulosa. Fotosyntesen är därför både en energilagring och en uppbyggnad av materia, och den är grunden för allt liv som inte lever direkt av solljus.',
          'Fotosyntesen sker i klorofyllfyllda celler i bladen och kräver ljus, koldioxid och vatten. Växten omvandlar energin i ljuset till kemisk energi i sockermolekyler, och syrgas lämnar bladet som en restprodukt. Ungefär hälften av den koldioxid som människan släpper ut tas upp av hav och växter, resten stannar i atmosfären.',
        ],
      },
      {
        heading: 'Kolets kretslopp och energin',
        paragraphs: [
          'Förbränning och cellandning frigör koldioxid till luften, medan fotosyntesen tar upp den igen. Tillsammans bildar de ett kretslopp där kolet ständigt byter form. Så länge som kolet kommer från växter som nyligen vuxit är kretsloppet relativt slutet.',
          'Fossila bränslen bryter balansen, eftersom de frigör kol som varit bundet i miljoner år. Det ökar koldioxiden i atmosfären och förstärker växthuseffekten. Energimässigt är förbränning en omvandling av kemisk energi till värme, medan fotosyntesen omvandlar ljusenergi till kemisk energi.',
          'Kolet finns i luften som koldioxid, i växter och djur, i marken som organiskt material och i berggrunden som kalksten och fossil. När fossila bränslen förbränns flyttas kol från berggrunden till luften, och det är den förflyttningen som rubbar balansen. Kretsloppet är alltså slutet i naturen men öppnas av människans uttag av fossil energi.',
        ],
      },
    ],
    concepts: [
      { term: 'förbränning', text: 'En snabb reaktion mellan ett bränsle och syre som bildar koldioxid och vatten under värmeutveckling.' },
      { term: 'kolmonoxid', text: 'En giftig gas som bildas vid ofullständig förbränning och hindrar blodets syretransport.' },
      { term: 'fullständig förbränning', text: 'Förbränning med tillräckligt mycket syre, då koldioxid och vatten bildas.' },
      { term: 'fotosyntes', text: 'Processen där växter med ljusenergi bygger socker av koldioxid och vatten och avger syre.' },
      { term: 'energilagring', text: 'När energi binds i kemiska föreningar, som socker vid fotosyntesen.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför de två reaktionerna',
      steps: [
        { label: '1. Skriv formlerna', text: 'Förbränning: C + O₂ → CO₂. Fotosyntes: 6 CO₂ + 6 H₂O + ljus → C₆H₁₂O₆ + 6 O₂.' },
        { label: '2. Jämför riktning', text: 'I förbränningen bildas koldioxid, i fotosyntesen förbrukas den.' },
        { label: '3. Jämför energi', text: 'Förbränning avger energi, fotosyntes lagrar energi.' },
        { label: '4. Kontrollera atomerna', text: 'Antalet kol-, väte- och syreatomer är lika på båda sidor i varje formel.' },
        { label: '5. Koppla till kretsloppet', text: 'Tillsammans håller reaktionerna kolet i rörelse mellan luft, växter och bränslen.' },
      ],
    },
    connections: [
      'Kapitlet knyter ihop kemiska reaktioner med biologi och klimat, och förklarar varför fossila bränslen påverkar koldioxidhalten.',
      'Det förbereder arbetet med energi, oxidation och reduktion i högre årskurser.',
    ],
    summary: [
      'Förbränning är en exoterm reaktion där bränsle och syre bildar koldioxid och vatten. Ofullständig förbränning bildar giftig kolmonoxid. Fotosyntesen är en endoterm reaktion som lagrar energi i socker.',
      'Tillsammans bildar processerna kolets kretslopp, och fossila bränslen rubbar balansen genom att frigöra lagrat kol.',
    ],
    exam: [
      'Kunna skriva formeln för fullständig förbränning av kol och metan.',
      'Kunna förklara varför kolmonoxid är farlig.',
      'Kunna skriva fotosyntesens formel och förklara energiomvandlingen.',
      'Kunna skilja på exoterm och endoterm reaktion med dessa exempel.',
      'Kunna förklara hur de två processerna hänger ihop i kolets kretslopp.',
      'Kunna resonera om varför fossila bränslen ökar koldioxiden.',
    ],
    process: {
      title: 'Följ en kolatom genom förbränning och fotosyntes',
      steps: [
        { label: '1. Kolet finns i bränslet', text: 'Kolväten som bensin, trä och matfett innehåller kol bundet till väte. När ämnet brinner frigörs energin som fanns lagrad i bindningarna.' },
        { label: '2. Syre krävs', text: 'Förbränning är en reaktion mellan bränslet och syre. Utan tillräckligt med syre blir reaktionen ofullständig och det bildas kolmonoxid i stället för koldioxid.' },
        { label: '3. Koldioxid och vatten bildas', text: 'Kolet i bränslet binds till syre och blir koldioxid, medan vätet blir vattenånga. Formeln för fullständig förbränning av metan är CH₄ + 2 O₂ → CO₂ + 2 H₂O.' },
        { label: '4. Växten tar upp koldioxiden', text: 'I fotosyntesen tar växten upp koldioxid genom klyvöppningarna i bladen. Med hjälp av ljus omvandlas koldioxid och vatten till socker och syrgas.' },
        { label: '5. Energi lagras i sockret', text: 'Sockret byggs om till stärkelse och cellulosa, som lagrar energi. Samma kolatom kan sedan bli mat för djur eller bränsle för en eld.' },
        { label: '6. Kolet återgår till luften', text: 'När växten eller djuret andas, eller när materialet brinner, frigörs energin igen. Kolets kretslopp är slutet: samma kolatom används om och om igen.' },
      ],
      note: 'Förbränning och fotosyntes är varandras motsatser i energihänseende: den ena frigör energi, den andra lagrar energi i kemiska bindningar.',
    },
    model: {
      title: 'Modell: förbränning och fotosyntes',
      formula: 'fotosyntes: 6 CO₂ + 6 H₂O + ljus → C₆H₁₂O₆ + 6 O₂ | förbränning: bränsle + O₂ → CO₂ + H₂O + energi',
      symbols: [
        { symbol: 'CO₂', meaning: 'koldioxid, kolkälla för växten och slutprodukt vid förbränning' },
        { symbol: 'H₂O', meaning: 'vatten, ingår i båda reaktionerna' },
        { symbol: 'O₂', meaning: 'syre, bildas i fotosyntesen och förbrukas vid förbränning' },
        { symbol: 'C₆H₁₂O₆', meaning: 'glukos, socker som lagrar energi i växten' },
      ],
      note: 'Fotosyntesen binder energi i glukos, förbränningen frigör den igen. Massan bevaras i båda fallen, medan energin flyttas mellan bindningar och omgivning.',
    },
    misconceptions: [
      { myth: 'Fotosyntes och cellandning är samma reaktion.', correction: 'De är motsatta processer. Fotosyntesen lagrar energi i socker med hjälp av ljus, medan cellandningen frigör energin ur sockret dygnet runt.' },
      { myth: 'Växterna tar bara upp koldioxid och ger bara syre.', correction: 'Växter andas också och tar upp syre hela dygnet. Fotosyntesen dominerar i dagsljus och cellandningen märks mest i mörker.' },
      { myth: 'Koldioxiden försvinner när den tas upp av växter.', correction: 'Kolet byggs in i växtens molekyler och återvänder till luften när växten bryts ned eller brinner. Kolet cirkulerar i stället för att försvinna.' },
      { myth: 'All förbränning ger samma produkter.', correction: 'Fullständig förbränning ger koldioxid och vatten. Vid syrebrist bildas dessutom kolmonoxid och sot, som båda är skadliga.' },
    ],

    pitfall: {
      myth: 'Att fotosyntes och cellandning är samma reaktion fast åt olika håll, och att förbränning alltid bildar koldioxid.',
      correction: 'Fotosyntes och cellandning är motsatta processer men sker i olika organismer och organeller. Vid ofullständig förbränning bildas kolmonoxid i stället för koldioxid.',
    },
    inquiry: 'Låt ett ljus brinna i ett slutet kärl och undersök gasen med kalkvatten. Jämför med gasen från en växt i ljus. Förklara skillnaden med förbränning och fotosyntes.',
    assessment: 'Du visar att du kan området när du kan skriva båda formlerna, förklara energiomvandlingen och koppla dem till kolets kretslopp.',
  },

  'Material och deras egenskaper': {
    figures: ['atervinning'],
    intro: [
      'Material väljs efter egenskaper. Ett material ska tåla belastning, värme, vatten eller kemikalier beroende på vad det används till. I det här kapitlet lär du dig beskriva material med egenskaper som hårdhet, ledningsförmåga, densitet och kemisk beständighet, och förklara varför olika material passar olika uppgifter.',
      'Du ska också kunna resonera om materialens miljöpåverkan och om hur egenskaper kan förändras genom bearbetning eller legering.',
    ],
    parts: [
      {
        heading: 'Egenskaper som styr materialval',
        paragraphs: [
          'Hårdhet, styrka, vikt, formbarhet, ledningsförmåga och kemisk beständighet är centrala egenskaper. Metall leder värme och ström, glas är genomskinligt men sprött, plast är lätt och formbart men kan mjukna vid värme, och keramik tål värme men går lätt sönder.',
          'Vid ett materialval vägs egenskaperna mot kraven. En cykelram ska vara lätt och styv, en stekpanna ska leda värme och tåla hög temperatur, och ett dricksglas ska vara genomskinligt och tåla disk. Ofta är valet en avvägning mellan pris, hållbarhet och miljöpåverkan.',
          'Ett materials egenskaper avgör vilket användningsområde det passar för. Glas är genomskinligt men sprött, plast är lätt och formbart men tål inte alltid värme, och keramik tål hög temperatur men spricker vid slag. Genom att jämföra egenskaper kan man motivera varför en produkt ser ut som den gör.',
        ],
      },
      {
        heading: 'Bearbetning och legeringar',
        paragraphs: [
          'Ett materials egenskaper kan förändras genom bearbetning. Metall kan härdas genom uppvärmning och snabb kylning, och stål blir hårdare med mer kol. Plast kan göras mjuk eller styv beroende på hur molekylkedjorna är byggda, och glas kan härdas för att tåla mer.',
          'En legering är en blandning av metaller eller av metall och ett annat ämne. Stål är järn med kol, brons är koppar och tenn, och mässing är koppar och zink. Legeringar används för att få egenskaper som ingen av metallerna har ensam, till exempel bättre hållfasthet eller rostskydd.',
          'Bearbetning ändrar materialets form och ibland dess egenskaper. När stål härdas blir det hårdare men också sprödare, och när aluminium valsas blir det tunnare och starkare i en riktning. Legeringar som brons och mässing har använts i tusentals år just för att blandningen ger bättre egenskaper än den rena metallen.',
        ],
      },
      {
        heading: 'Material och miljö',
        paragraphs: [
          'Alla material kräver resurser och energi vid tillverkning. Metall utvinns ur malm, glas av sand, plast av olja och papper av trä. Återvinning minskar behovet av ny råvara, men materialen har olika återvinningsbarhet: metall kan smältas om många gånger, medan plast ofta får sämre kvalitet.',
          'Materialval påverkar också hur länge en produkt håller. En produkt som håller länge och kan repareras belastar miljön mindre än en som byts ut ofta, även om materialet i sig är sämre ur återvinningssynpunkt. Livslängd och reparerbarhet är därför viktiga egenskaper.',
          'Varje material har en miljöpåverkan som sträcker sig från utvinning till avfall. Trä binder kol medan det växer, metall kan återvinnas nästan oändligt och plast återvinns ofta till produkter av lägre kvalitet. Att välja rätt material handlar därför både om funktion och om hur produkten tas om hand när den är slut.',
        ],
      },
    ],
    concepts: [
      { term: 'materialegenskap', text: 'En egenskap som hårdhet, ledningsförmåga eller kemisk beständighet som avgör hur ett material kan användas.' },
      { term: 'legering', text: 'En blandning av metaller, eller av metall och ett annat ämne, som ger förbättrade egenskaper.' },
      { term: 'härdning', text: 'En värmebehandling som gör ett material hårdare, till exempel metall som värms och kyls snabbt.' },
      { term: 'korrosion', text: 'Nedbrytning av ett material genom kemisk reaktion med omgivningen, till exempel rost på järn.' },
      { term: 'livslängd', text: 'Hur länge en produkt fungerar innan den måste repareras eller bytas ut.' },
    ],
    example: {
      title: 'Genomfört exempel: välj material till en stekpanna',
      steps: [
        { label: '1. Ställ krav', text: 'Pannan ska leda värme, tåla hög temperatur och inte reagera med mat.' },
        { label: '2. Jämför material', text: 'Järn leder värme och tål värme men rostar. Aluminium är lätt och leder värme men kan repas.' },
        { label: '3. Välj beläggning', text: 'En non-stick-beläggning minskar fastbränning men tål inte lika hög värme.' },
        { label: '4. Bedöm livslängd', text: 'Gjutjärn håller länge och kan användas i många år med rätt skötsel.' },
        { label: '5. Motivera', text: 'Materialvalet bygger på en avvägning mellan värmeledning, vikt, tålighet och livslängd.' },
      ],
    },
    connections: [
      'Materialegenskaper hänger ihop med atom- och bindningsstruktur, vilket förklaras närmare i åk 7–9.',
      'Kapitlet knyter ihop kemin med teknik och miljö, eftersom materialval påverkar både funktion och resursanvändning.',
    ],
    summary: [
      'Material väljs efter egenskaper som hårdhet, ledningsförmåga, beständighet och vikt, och valet är ofta en avvägning. Bearbetning och legeringar kan förbättra egenskaperna.',
      'Materialens miljöpåverkan beror på råvara, tillverkning, återvinningsbarhet och livslängd.',
    ],
    exam: [
      'Kunna namnge fem materialegenskaper och förklara dem.',
      'Kunna motivera ett materialval utifrån krav och egenskaper.',
      'Kunna förklara vad en legering är och ge tre exempel.',
      'Kunna förklara hur härdning påverkar en metall.',
      'Kunna förklara vad korrosion är och hur den kan motverkas.',
      'Kunna resonera om livslängdens betydelse för miljöpåverkan.',
    ],
    process: {
      title: 'Från malm till färdig produkt',
      steps: [
        { label: '1. Utgå från egenskaperna', text: 'Börja med att bestämma vilka krav produkten ställer: ska den tåla värme, bära tung last, böjas eller vara billig? Kraven styr valet av material.' },
        { label: '2. Utvinning ur malm', text: 'Metaller finns bundna i malm i berggrunden. Genom att upphetta malmen med kol eller annat reduktionsmedel frigörs metallen från syret i en kemisk reaktion.' },
        { label: '3. Smältning och formning', text: 'Den utvunna metallen smälts och gjuts eller valsas till plåt och tråd. Glaset formas när det är varmt och blir styvt först när det svalnat.' },
        { label: '4. Blanda till legering', text: 'Metall kan blandas med andra grundämnen för att förbättra egenskaperna. Stål är järn med kol, och rostfritt stål innehåller även krom som skyddar mot rost.' },
        { label: '5. Bearbeta ytan', text: 'Ytbehandling som målning, galvanisering eller lack skyddar mot korrosion. Skyddet fungerar genom att hindra syre och vatten från att nå metallen.' },
        { label: '6. Bedöm livscykeln', text: 'Utvinning, tillverkning, användning och återvinning ger olika miljöpåverkan. Aluminium kräver mycket energi vid tillverkning men kan återvinnas med låg energianvändning.' },
      ],
      note: 'Materialval är alltid en avvägning: pris, hållfasthet, vikt, beständighet och miljöpåverkan vägs samman.',
    },
    model: {
      title: 'Modell: egenskaper styr materialval',
      formula: 'materialval = (hållfasthet, vikt, pris, beständighet, miljöpåverkan)',
      symbols: [
        { symbol: 'legering', meaning: 'blandning av metaller eller metall och annat grundämne med förbättrade egenskaper' },
        { symbol: 'korrosion', meaning: 'nedbrytning av metall genom reaktion med syre och vatten' },
        { symbol: 'återvinning', meaning: 'material som samlas in och smälts om till nya produkter' },
        { symbol: 'livscykel', meaning: 'all påverkan från utvinning till avfall' },
      ],
      note: 'Exempel: en cykelram i aluminium är lätt men känsligare för sprickor, medan en ram i stål är tyngre och starkare. Valet beror på hur cykeln ska användas.',
    },
    misconceptions: [
      { myth: 'Ju starkare material desto bättre.', correction: 'Ett material som är starkt men tungt kan vara sämre för en flygplansdel. Valet beror på vilka egenskaper som behövs för uppgiften.' },
      { myth: 'Rost är bara smuts på metallen.', correction: 'Rost är en kemisk förening som bildas när järn reagerar med syre och vatten. Järnet omvandlas och blir svagare, det är inte bara ett ytlager.' },
      { myth: 'Återvinning av metall ger alltid samma energibesparing.', correction: 'Besparingen varierar mellan metaller. Aluminium sparar mycket energi vid återvinning, medan andra material kräver mer bearbetning.' },
      { myth: 'Legeringar är bara metaller med färg.', correction: 'En legering är en blandning på atomnivå som ändrar egenskaper som hårdhet och rosttålighet. Färgen är en av flera förändringar.' },
    ],

    pitfall: {
      myth: 'Att det finns ett material som är bäst för alla användningsområden.',
      correction: 'Materialval är alltid en avvägning. Ett material som är starkt kan vara tungt, och ett som är lätt kan tåla mindre värme.',
    },
    inquiry: 'Jämför tre matlagningsredskap av olika material. Undersök värmeledning, vikt och tålighet och motivera vilket material som passar bäst för varje uppgift.',
    assessment: 'Du visar att du kan området när du kan koppla egenskaper till användning och motivera ett materialval med flera kriterier.',
  },

  'Kemikalier, miljö och säkerhet': {
    figures: ['faropiktogram'],
    intro: [
      'Kemikalier används i hem, skola och industri, och de kan vara både nyttiga och farliga. Hur de påverkar människa och miljö beror på ämnet, mängden och hur det hanteras. I det här kapitlet lär du dig läsa märkning, bedöma risker och hantera kemikalier säkert.',
      'Du ska också kunna resonera om hur kemikalier sprids i miljön och vad som görs för att minska påverkan.',
    ],
    parts: [
      {
        heading: 'Märkning och risker',
        paragraphs: [
          'Kemikalier är märkta med faropiktogram som visar om de är brandfarliga, frätande, giftiga eller miljöfarliga. Etiketten anger också skyddsåtgärder och vilka risker som gäller. Innan du använder en produkt ska du läsa etiketten och följa anvisningarna.',
          'Risk beror på fara och exponering. Ett farligt ämne i mycket liten mängd kan vara ofarligt, medan ett mindre farligt ämne i hög dos kan skada. Därför behöver man både känna till faran och tänka på mängd, tid och skydd.',
          'Faropiktogrammen infördes för att ge samma information i hela EU. Utöver piktogrammen finns signalord och standardiserade fraser som beskriver faran och skyddet. Kemikalier som inte är märkta får inte säljas till allmänheten, och egenblandade preparat ska alltid märkas med innehåll.',
        ],
      },
      {
        heading: 'Kemikalier i miljön',
        paragraphs: [
          'Kemikalier kan hamna i miljön genom utsläpp, avlopp och avfall. Vissa ämnen bryts ned snabbt, medan andra stannar kvar länge och kan ansamlas i organismer. Fettlösliga ämnen kan anrikas i näringskedjan, vilket gör att rovdjur kan få högre halter än bytet.',
          'Miljögifter kan påverka fortplantning och nervsystem hos djur. Därför testas nya kemikalier innan de godkänns, och användningen av särskilt farliga ämnen regleras. Internationella avtal begränsar ämnen som sprids över landsgränser.',
          'Många kemikalier sprids långsamt och bryts ned dåligt, vilket gör att de kan ansamlas i organismer och i näringskedjor. Läkemedelsrester och PFAS är exempel på ämnen som reningsverken inte fullt ut kan ta bort. Därför arbetar man både med att minska användningen och med att förbättra reningen.',
        ],
      },
      {
        heading: 'Säker hantering och avfall',
        paragraphs: [
          'I laboratoriet bär du skyddsglasögon, håller ordning och läser instruktionen innan du börjar. Kemikalier hälls aldrig tillbaka i originalflaskan, och okända ämnen blandas aldrig. Vid spill följer du lärarens anvisningar och sköljer med mycket vatten vid hudkontakt.',
          'Hemma ska kemikalier förvaras i originalförpackning, utom räckhåll för barn och åtskilda från livsmedel. Farligt avfall, som batterier, lampor och målarfärg, lämnas till återvinningscentral och hälls aldrig i vasken. Så minskar både risken för olyckor och spridningen till miljön.',
          'Rutiner för förvaring, märkning och avfall är en del av säkerheten både på laboratorier och i hemmet. Kemikalier ska stå i låsta skåp om barn finns i närheten och aldrig i behållare som ser ut som matförpackningar. Farligt avfall lämnas till miljöstation, och mängden som köps in bör hållas liten så att rester inte blir kvar.',
        ],
      },
    ],
    concepts: [
      { term: 'faropiktogram', text: 'En symbol på kemikalieetiketten som visar vilken fara ämnet innebär.' },
      { term: 'exponering', text: 'Hur mycket och hur länge en organism utsätts för ett ämne, vilket tillsammans med faran avgör risken.' },
      { term: 'miljögift', text: 'Ett ämne som skadar levande organismer och kan spridas och stanna kvar i miljön.' },
      { term: 'bioackumulation', text: 'När ett ämne ansamlas i en organism eftersom det tas upp snabbare än det bryts ned.' },
      { term: 'farligt avfall', text: 'Avfall som innehåller skadliga ämnen och måste lämnas till särskild insamling.' },
    ],
    example: {
      title: 'Genomfört exempel: riskbedöm en rengöringsprodukt',
      steps: [
        { label: '1. Läs etiketten', text: 'Vilka faropiktogram finns och vilka varningar anges?' },
        { label: '2. Bestäm exponering', text: 'Hur mycket används, hur länge och på vilket sätt?' },
        { label: '3. Välj skydd', text: 'Handskar, ögonskydd och ventilation vid behov.' },
        { label: '4. Hantera', text: 'Späd enligt anvisning, blanda aldrig med andra produkter och stäng flaskan.' },
        { label: '5. Ta hand om resten', text: 'Följ kommunens regler för farligt avfall och skölj inte ned i vasken.' },
      ],
    },
    connections: [
      'Kapitlet knyter ihop kemins säkerhet med miljö och hälsa och förbereder arbetet med miljögifter och hållbar utveckling.',
      'Det hänger också ihop med laborationer, där samma principer för skydd och avfall gäller.',
    ],
    summary: [
      'Kemikalier märks med faropiktogram och risken beror på både fara och exponering. Vissa ämnen bryts ned långsamt och kan anrikas i näringskedjan.',
      'Säker hantering bygger på kunskap, skydd, ordning och korrekt avfallshantering, både i laboratoriet och hemma.',
    ],
    exam: [
      'Kunna tolka vanliga faropiktogram.',
      'Kunna förklara skillnaden mellan fara och risk.',
      'Kunna ge exempel på hur kemikalier kan nå miljön.',
      'Kunna förklara vad bioackumulation innebär.',
      'Kunna ange tre säkerhetsregler vid hantering av kemikalier.',
      'Kunna beskriva hur farligt avfall ska hanteras.',
    ],
    process: {
      title: 'Bedöm en kemikalies risk på flaskan',
      steps: [
        { label: '1. Läs etiketten först', text: 'Innan flaskan öppnas ska du läsa namnet och faropiktogrammen. Piktogrammen visas i rödramade rutor och anger vilken typ av fara ämnet innebär.' },
        { label: '2. Tolka faropiktogrammen', text: 'En dödskalle betyder akut giftighet, en flamma brandfara och ett utropstecken irritation. Korrosionssymbolen visar att ämnet fräter på hud och metall.' },
        { label: '3. Läs risk- och skyddsfraser', text: 'H- och P-fraserna beskriver farorna och hur du ska skydda dig. Läs dem innan du häller, blandar eller värmer ämnet.' },
        { label: '4. Välj skydd', text: 'Använd det skydd som anges: handskar, skyddsglasögon och god ventilation. Blanda aldrig rengöringsmedel med varandra utan att veta vad som händer.' },
        { label: '5. Hantera rester rätt', text: 'Kemikalier får inte hällas i avloppet eller i soporna utan ska lämnas som farligt avfall. Förpackningen ska vara märkt och stängd när den lämnas in.' },
        { label: '6. Planera vid olycka', text: 'Vid spill ska området ventileras och spillet tas upp med rätt absorptionsmedel. Vid hudkontakt sköljs med rikligt med vatten, och giftinformationscentralen kontaktas vid förtäring.' },
      ],
      note: 'Säkerhet bygger på information, inte på försiktighet i största allmänhet. Rätt skydd beror på vilket ämne du hanterar och i vilken mängd.',
    },
    model: {
      title: 'Modell: läsa en faroetikett',
      formula: 'etikett = faropiktogram + signalord + H-fraser (fara) + P-fraser (skydd)',
      symbols: [
        { symbol: 'piktogram', meaning: 'rödramad symbol som anger farans typ' },
        { symbol: 'signalord', meaning: '"Fara" för allvarlig fara, "Varning" för mindre allvarlig' },
        { symbol: 'H-fras', meaning: 'beskriver faran, till exempel "kan vara dödligt vid förtäring"' },
        { symbol: 'P-fras', meaning: 'beskriver skyddsåtgärder, till exempel "använd skyddsglasögon"' },
      ],
      note: 'Piktogrammen säger vilken sorts fara det gäller, medan H- och P-fraserna ger de exakta detaljerna om just det ämnet.',
    },
    misconceptions: [
      { myth: 'Ett ämne utan piktogram är helt ofarligt.', correction: 'Ämnen kan vara skadliga utan att ha piktogram, till exempel vid stora mängder eller lång exponering. Etiketten ska alltid läsas.' },
      { myth: 'Man kan späda ut farligt avfall och hälla det i avloppet.', correction: 'Utsläpp till avlopp kan skada reningsverk och vattendrag. Farligt avfall ska lämnas till återvinningscentral eller miljöstation.' },
      { myth: 'Naturliga ämnen är alltid mindre farliga än syntetiska.', correction: 'Farlighet beror på ämnets egenskaper och dosen, inte på om det är naturligt. Både naturliga och tillverkade ämnen kan vara giftiga eller frätande.' },
      { myth: 'Det räcker att lukta för att avgöra om ett ämne är farligt.', correction: 'Många farliga gaser saknar lukt, till exempel kolmonoxid. Fara bedöms med etikett, mätning och kunskap, aldrig genom att lukta.' },
    ],

    pitfall: {
      myth: 'Att naturliga ämnen alltid är ofarliga och att utspädning gör en kemikalie ofarlig.',
      correction: 'Även naturliga ämnen kan vara giftiga, och utspädning minskar halten men tar inte bort ämnet. Det kan fortfarande ansamlas i organismer.',
    },
    inquiry: 'Gå igenom fem produkter hemma eller i skolan. Läs etiketterna, anteckna faropiktogram och föreslå hur varje produkt ska förvaras och tas om hand.',
    assessment: 'Du visar att du kan området när du kan tolka märkning, bedöma risk och beskriva säker hantering och avfallshantering.',
  },
};
