// Teorikapitel för kemi i årskurs 6. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const kemi6 = {
  'Atomens uppbyggnad och periodiska systemet': {
    figures: ['atom-skal'],
    intro: [
      'Allt som finns är uppbyggt av atomer, och atomerna är av olika slag. Det finns drygt 118 kända grundämnen, och varje grundämne har sina egna atomer. Det periodiska systemet ordnar dem efter egenskaper och ger en karta över materien.',
      'I det här kapitlet lär du dig vad en atom består av, hur det periodiska systemet är uppbyggt och hur du kan läsa ut information ur det.',
    ],
    parts: [
      {
        heading: 'Atomens byggstenar',
        paragraphs: [
          'En atom består av en liten, tung kärna och ett moln av elektroner runt omkring. Kärnan innehåller protoner med positiv laddning och neutroner utan laddning. Antalet protoner bestämmer vilket grundämne atomen tillhör och kallas atomnummer.',
          'Elektronerna är negativt laddade och rör sig i skal runt kärnan. Det yttersta skalet kallas valensskal, och elektronerna där avgör hur atomen reagerar med andra atomer. En atom är neutral eftersom antalet protoner och elektroner är lika.',
          'Storleksförhållandena är svåra att föreställa sig: om kärnan vore en ärta i mitten av en fotbollsplan skulle elektronmolnet fylla hela planen. Nästan hela atomens massa ligger i den lilla kärnan, medan elektronerna svarar för volymen. Det förklarar varför ett ämne kan vara tungt trots att det mest består av tomt rum, och varför atommodellen ritas som en bild snarare än som en avbildning.',
        ],
      },
      {
        heading: 'Det periodiska systemet',
        paragraphs: [
          'I det periodiska systemet står grundämnena i ordning efter atomnummer. Lodräta kolumner kallas grupper och har liknande egenskaper, eftersom atomerna där har lika många elektroner i yttersta skalet. Vågräta rader kallas perioder.',
          'Metaller finns till vänster och i mitten, icke-metaller till höger och ädelgaserna längst till höger. Ädelgaserna har fullt yttre skal och reagerar därför mycket lite med andra ämnen. Varje ruta visar symbol, atomnummer och atommassa.',
          'Tabellen växte fram ur mönster snarare än ur en färdig teori. Mendelejev ordnade grundämnena efter massa och egenskaper på 1860-talet och lämnade luckor där inget ämne passade in. När grundämnena bakom luckorna senare upptäcktes stämde deras egenskaper med hans förutsägelser, vilket gjorde tabellen till ett av kemins starkaste verktyg. I dag förklaras ordningen av atomnumret i stället för massan.',
        ],
      },
      {
        heading: 'Periodiska trender',
        paragraphs: [
          'När du går åt höger i en period blir atomerna mindre och drar hårdare i elektronerna. När du går nedåt i en grupp blir atomerna större, eftersom fler skal tillkommer. Det påverkar hur lätt atomen avger eller tar upp elektroner.',
          'Alkalimetallerna längst till vänster avger lätt en elektron och reagerar kraftigt med vatten. Halogenerna till höger tar lätt upp en elektron och är reaktiva icke-metaller. Att förstå dessa mönster gör att du kan förutsäga egenskaper utan att prova varje ämne.',
          'Trenderna hänger ihop med avståndet mellan kärnan och de yttersta elektronerna. Ju längre ut elektronerna sitter, desto svagare hålls de fast och desto lättare lämnar atomen ifrån sig dem. Samtidigt ökar dragningskraften åt höger i en period eftersom fler protoner drar i samma skal. De två riktningarna tillsammans förklarar varför reaktiva metaller finns nere till vänster och reaktiva icke-metaller uppe till höger.',
        ],
      },
    ],
    concepts: [
      { term: 'atom', text: 'Materiens minsta byggsten som fortfarande har grundämnets egenskaper.' },
      { term: 'proton', text: 'Positivt laddad partikel i atomkärnan vars antal bestämmer grundämnet.' },
      { term: 'elektron', text: 'Negativt laddad partikel som rör sig i skal runt atomkärnan.' },
      { term: 'atomnummer', text: 'Antalet protoner i kärnan, som avgör vilket grundämne atomen är.' },
      { term: 'valensskal', text: 'Atomens yttersta elektronskal, vars elektroner avgör den kemiska reaktiviteten.' },
    ],
    example: {
      title: 'Genomfört exempel: läs en ruta i periodiska systemet',
      steps: [
        { label: '1. Hitta rutan', text: 'Slå upp syre, O.' },
        { label: '2. Läs atomnumret', text: 'Siffran 8 betyder att kärnan har 8 protoner.' },
        { label: '3. Räkna elektroner', text: 'Neutralt syre har också 8 elektroner, fördelade 2 i inre och 6 i yttre skalet.' },
        { label: '4. Bestäm grupp', text: 'Syre står i grupp 16, vilket stämmer med 6 elektroner i yttersta skalet.' },
        { label: '5. Slutsats', text: 'Syre behöver två elektroner för fullt skal och bildar därför ofta två bindningar.' },
      ],
    },
    connections: [
      'Atommodellen förklarar bindningar, reaktioner och ämnens egenskaper och är grunden för resten av kemin.',
      'Periodiska systemet knyter ihop kemi med fysik, eftersom atomens struktur bestäms av krafter mellan partiklar.',
    ],
    summary: [
      'Atomer består av protoner och neutroner i kärnan samt elektroner i skal. Antalet protoner bestämmer grundämnet.',
      'Det periodiska systemet ordnar grundämnena efter atomnummer, och grupperna visar liknande egenskaper eftersom atomerna har lika många valenselektroner.',
    ],
    exam: [
      'Kunna beskriva atomens delar och deras laddning.',
      'Kunna förklara vad atomnumret anger.',
      'Kunna förklara varför grundämnen i samma grupp har liknande egenskaper.',
      'Kunna skilja på metaller, icke-metaller och ädelgaser i periodiska systemet.',
      'Kunna förklara vad valenselektroner betyder för reaktiviteten.',
      'Kunna läsa symbol, atomnummer och atommassa i en ruta.',
    ],
    process: {
      title: 'Från atomnummer till plats i periodiska systemet',
      steps: [
        { label: '1. Räkna protonerna', text: 'Antalet protoner i kärnan kallas atomnummer och bestämmer vilket grundämne atomen är. Väte har ett, kol har sex och järn har tjugosex protoner.' },
        { label: '2. Bestäm antalet skal', text: 'Elektronerna fördelas i skal runt kärnan. Antalet skal avgör vilken rad, period, atomen hamnar i: väte har ett skal och natrium tre.' },
        { label: '3. Räkna yttersta elektronerna', text: 'Antalet elektroner i det yttersta skalet bestämmer kolumnen, gruppen. Grundämnen i samma grupp har lika många yttersta elektroner och reagerar därför liknande.' },
        { label: '4. Sätt in atomen i tabellen', text: 'Rad och kolumn ger en bestämd plats i periodiska systemet. Ordningen följer atomnumret, så tabellen är en sortering av grundämnena efter protonantal.' },
        { label: '5. Läs av egenskaperna', text: 'Metaller står till vänster, icke-metaller till höger och ädelgaserna längst till höger. Platsen ger en ledtråd om ledningsförmåga, reaktivitet och smältpunkt.' },
        { label: '6. Jämför i gruppen', text: 'Grundämnena i en grupp blir mer reaktiva nedåt, eftersom det yttersta skalet sitter längre från kärnan. Därför reagerar kalium kraftigare än natrium med vatten.' },
      ],
      note: 'Periodiska systemet är inte en lista att memorera utan en karta: platsen berättar hur atomen är byggd och hur den sannolikt reagerar.',
    },
    model: {
      title: 'Modell: atomens byggnad och tabellens logik',
      formula: 'atomnummer = antal protoner | period = antal skal | grupp = antal yttersta elektroner',
      symbols: [
        { symbol: 'atomnummer', meaning: 'antalet protoner i kärnan, bestämmer grundämnet' },
        { symbol: 'period', meaning: 'rad i tabellen, anger antal elektronskal' },
        { symbol: 'grupp', meaning: 'kolumn i tabellen, anger antal elektroner i yttersta skalet' },
        { symbol: 'valenselektron', meaning: 'elektron i yttersta skalet som styr reaktionerna' },
      ],
      note: 'Exempel: natrium har atomnummer 11 och finns i period 3 och grupp 1. Det betyder elva protoner, tre skal och en enda elektron i det yttersta skalet.',
    },
    misconceptions: [
      { myth: 'Periodiska systemet är sorterat efter atommassa.', correction: 'Tabellen sorteras efter atomnummer, alltså antal protoner. Massan följer nästan samma ordning men avviker för några grundämnen.' },
      { myth: 'Grundämnen i samma period liknar varandra.', correction: 'Det är grupperna som har liknande egenskaper, eftersom de har lika många yttersta elektroner. Perioderna har olika typer av grundämnen.' },
      { myth: 'En atom kan ha hur många elektroner som helst i yttersta skalet.', correction: 'Det yttersta skalet rymmer ett bestämt antal elektroner. När skalet är fullt blir atomen stabil, vilket är förklaringen till ädelgasernas låga reaktivitet.' },
      { myth: 'Alla metaller är magnetiska.', correction: 'Bara några få metaller, som järn, nickel och kobolt, dras till magneter. Aluminium och koppar är metaller men saknar den egenskapen.' },
    ],

    pitfall: {
      myth: 'Att atomer är odelbara klumpar och att alla atomer i ett ämne är identiska med atomer i ett annat ämne.',
      correction: 'Atomer har inre struktur av protoner, neutroner och elektroner. Olika grundämnen har olika antal protoner och därmed olika egenskaper.',
    },
    inquiry: 'Rita en enkel atommodell för väte, kol och syre med rätt antal protoner och elektroner. Jämför placeringen i periodiska systemet.',
    assessment: 'Du visar att du kan området när du kan beskriva atomens uppbyggnad och använda periodiska systemet för att förklara egenskaper.',
  },

  'Kemiska bindningar – molekyler och jonföreningar': {
    figures: ['bindningar'],
    intro: [
      'Atomer binds samman på olika sätt. I en molekyl delar atomerna elektroner i en kovalent bindning, medan en jonförening hålls samman av elektrisk attraktion mellan joner. Bindningstypen avgör ämnets smältpunkt, löslighet och ledningsförmåga.',
      'I det här kapitlet lär du dig hur bindningar bildas och hur de förklarar varför salt är hårt och sprött medan socker smälter lättare.',
    ],
    parts: [
      {
        heading: 'Kovalenta bindningar',
        paragraphs: [
          'En kovalent bindning bildas när två atomer delar ett eller flera elektronpar. Syre bildar en dubbelbindning i O₂, och vatten består av en syreatom som delar elektroner med två väteatomer. Bindningen kan vara polär eller opolär beroende på om atomerna drar olika hårt i elektronerna.',
          'I en polär bindning drar den ena atomen elektronerna närmare sig, vilket ger en svagt positiv och en svagt negativ del i molekylen. Det förklarar varför vatten löser salter och socker men inte fett. Molekyler med bara kovalenta bindningar har ofta låga smältpunkter och leder inte ström.' ,
          'Antalet bindningar en atom kan bilda följer av hur många elektroner som saknas för ett fullt yttre skal. Väte behöver en, syre två och kväve tre, vilket ger vatten, syrgas och kvävgas sina bestämda formler. Dubbelbindningar och trippelbindningar är starkare än enkla bindningar, och därför krävs mer energi för att bryta dem. Det märks bland annat på att syrgas och kvävgas är svåra att få att reagera.',
        ],
      },
      {
        heading: 'Joner och jonföreningar',
        paragraphs: [
          'En jon är en atom eller molekyl som fått eller lämnat ifrån sig elektroner och därför blivit laddad. Natrium avger en elektron och blir positiv, klor tar upp en och blir negativ. Jonerna dras till varandra och bildar ett jonkristallgitter, som i koksalt.',
          'Jonföreningar har höga smältpunkter eftersom jonerna sitter hårt bundna i gittret. De leder ström när de är smälta eller lösta, eftersom jonerna då kan röra sig. I fast form leder de inte, eftersom jonerna sitter på plats i gittret.' ,
          'Laddningen skrivs som en liten upphöjd siffra med tecken, till exempel Na⁺ och Cl⁻. Magnesium avger två elektroner och blir Mg²⁺, medan syre tar upp två och blir O²⁻. Eftersom en förening alltid är neutral totalt måste antalet positiva och negativa laddningar väga upp varandra. Därför blir formeln för magnesiumoxid MgO, medan kalciumklorid skrivs CaCl₂ eftersom kalcium är tvåvärt och klor envärt.',
        ],
      },
      {
        heading: 'Bindningar och egenskaper',
        paragraphs: [
          'Bindningstypen förklarar många egenskaper. Diamant har starka kovalenta bindningar i ett nätverk och är mycket hårt, medan grafit har lager som glider lätt och därför används i blyertspennor. Metall har metallbindning där elektroner rör sig fritt, vilket ger ledningsförmåga och formbarhet.'
          ,'Att välja material handlar därför ofta om att välja bindningstyp. Keramer tål värme tack vare starka jon- och kovalenta bindningar, plaster är lätta och formbara tack vare långa molekylkedjor med svaga krafter mellan kedjorna.',
          'Ett enkelt prov skiljer bindningstyperna åt. Fast salt leder inte ström, men smält salt gör det eftersom jonerna då kan röra sig fritt. Socker smälter lätt och leder inte ström ens som smält, eftersom det består av molekyler utan fria joner. Genom att prova smältpunkt och ledningsförmåga går det alltså att dra slutsatser om vilken typ av bindning ett okänt ämne har.',
        ],
      },
    ],
    concepts: [
      { term: 'kovalent bindning', text: 'En bindning där två atomer delar ett eller flera elektronpar.' },
      { term: 'jon', text: 'En atom eller molekyl som är elektriskt laddad efter att ha fått eller lämnat elektroner.' },
      { term: 'jonförening', text: 'Ett ämne som består av positiva och negativa joner bundna i ett gitter.' },
      { term: 'polär bindning', text: 'En bindning där atomerna drar olika hårt i elektronerna, så att molekylen får laddade delar.' },
      { term: 'metallbindning', text: 'Bindningen i metaller där elektroner rör sig fritt mellan atomerna.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför salt och socker',
      steps: [
        { label: '1. Undersök', text: 'Värm lite salt och lite socker på varsin plåt.' },
        { label: '2. Observera', text: 'Saltet smälter vid hög temperatur, sockret bryts ned och blir brunt.' },
        { label: '3. Förklara salt', text: 'Salt är en jonförening med starkt gitter och hög smältpunkt.' },
        { label: '4. Förklara socker', text: 'Socker består av molekyler med kovalenta bindningar och sönderfaller vid uppvärmning.' },
        { label: '5. Slutsats', text: 'Bindningstypen förklarar skillnaden i smältpunkt och nedbrytning.' },
      ],
    },
    connections: [
      'Bindningar förklarar egenskaper som löslighet, ledningsförmåga och smältpunkt och återkommer i alla materialkapitel.',
      'Kapitlet förbereder arbetet med reaktioner, där bindningar bryts och bildas.',
    ],
    summary: [
      'Kovalenta bindningar delar elektroner mellan atomer, medan jonföreningar hålls samman av attraktion mellan laddade joner. Metallbindningar ger fria elektroner och ledningsförmåga.',
      'Bindningstypen förklarar smältpunkt, hårdhet, löslighet och ledningsförmåga, vilket styr materialval.',
    ],
    exam: [
      'Kunna förklara vad en kovalent bindning är.',
      'Kunna förklara hur joner bildas och vad som håller en jonförening samman.',
      'Kunna förklara varför salt leder ström i lösning men inte i fast form.',
      'Kunna skilja på polära och opolära molekyler.',
      'Kunna koppla bindningstyp till smältpunkt och hårdhet.',
      'Kunna förklara varför metaller leder ström.',
    ],
    process: {
      title: 'Hur en jonförening bildas',
      steps: [
        { label: '1. Atomen har ett ofullständigt skal', text: 'Natrium har en enda elektron i sitt yttersta skal och klor har sju. Båda är långt ifrån en full skalbild, vilket gör dem reaktiva.' },
        { label: '2. Elektronen flyttas', text: 'Natrium lämnar ifrån sig sin yttersta elektron till klor. Natrium blir en positiv jon och klor en negativ jon, eftersom laddningarna inte längre är lika många.' },
        { label: '3. Jonerna dras till varandra', text: 'Positiva och negativa joner attraherar varandra. De ordnar sig i ett fast mönster, ett gitter, där varje jon omges av joner med motsatt laddning.' },
        { label: '4. Föreningen blir fast', text: 'Eftersom gittret hålls samman av starka elektriska krafter blir saltet fast vid rumstemperatur med hög smältpunkt.' },
        { label: '5. Vatten löser upp gittret', text: 'När saltet läggs i vatten dras jonerna loss av vattenmolekylerna. Jonerna blir fria och kan röra sig, vilket gör att lösningen leder ström.' },
        { label: '6. Jämför med molekyler', text: 'I en molekyl som vatten delar atomerna elektroner i stället för att lämna dem ifrån sig. Därför hålls molekyler ihop av kovalenta bindningar och bildar ofta gas eller vätska.' },
      ],
      note: 'Kovalent bindning delar elektroner mellan atomer, jonbindning bygger på attraktion mellan laddade joner. Bindningstypen förklarar ämnets smältpunkt och ledningsförmåga.',
    },
    model: {
      title: 'Modell: två bindningstyper',
      formula: 'kovalent = delade elektroner | jonbindning = attraktion mellan joner',
      symbols: [
        { symbol: 'kovalent bindning', meaning: 'atomer delar elektroner, bildar molekyler' },
        { symbol: 'jon', meaning: 'laddad atom efter att ha lämnat ifrån sig eller tagit upp elektroner' },
        { symbol: 'jonbindning', meaning: 'kraften mellan positiva och negativa joner i ett gitter' },
        { symbol: 'gitter', meaning: 'regelbundet mönster som ger salter fast form och hög smältpunkt' },
      ],
      note: 'Salter leder ström först när de är lösta eller smälta, eftersom jonerna då kan röra sig. Fast salt leder inte ström.',
    },
    misconceptions: [
      { myth: 'Salt består av molekyler.', correction: 'Salt består av joner i ett gitter, inte av enskilda molekyler. Därför finns ingen bestämd saltmolekyl.' },
      { myth: 'Joner är bara atomer med fel antal neutroner.', correction: 'En jon har ett annat antal elektroner än protoner och är därför laddad. Antalet neutroner påverkar massan, inte laddningen.' },
      { myth: 'Alla bindningar är lika starka.', correction: 'Jonbindningar i ett gitter är starka och ger hög smältpunkt, medan bindningarna mellan vattenmolekyler är svagare. Bindningstypen avgör ämnets egenskaper.' },
      { myth: 'En lösning av salt leder ström för att vattnet leder ström.', correction: 'Rent vatten leder nästan ingen ström. Det är de fria jonerna från saltet som gör lösningen ledande.' },
    ],

    pitfall: {
      myth: 'Att salt består av molekyler och att alla ämnen som löses i vatten leder ström.',
      correction: 'Salt består av joner i ett gitter, inte av enskilda molekyler. Socker löses men leder inte ström eftersom det inte bildas joner.',
    },
    inquiry: 'Testa smältpunkt och ledningsförmåga för salt, socker och aluminiumfolie. Förklara resultaten med bindningstyper.',
    assessment: 'Du visar att du kan området när du kan skilja på bindningstyper och använda dem för att förklara ämnens egenskaper.',
  },

  'Kemiska reaktioner och balansering': {
    figures: ['reaktion'],
    intro: [
      'I en kemisk reaktion bryts bindningar och nya bildas. Atomerna är desamma före och efter, men de har bytt partner. En balanserad reaktionsformel visar att antalet atomer av varje slag är lika på båda sidor.',
      'I det här kapitlet lär du dig balansera formler, skilja på olika reaktionstyper och förklara hur en katalysator påverkar hastigheten.',
    ],
    parts: [
      {
        heading: 'Att balansera en formel',
        paragraphs: [
          'Vid balansering justerar du koefficienterna framför formlerna, aldrig indexsiffrorna. För förbränning av metan behövs två syremolekyler: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Räkna kol, väte och syre för sig på båda sidor för att kontrollera.',
          'En vanlig metod är att börja med det grundämne som förekommer i minst antal föreningar och spara syre och väte till sist. Kontrollera alltid i slutet att summan stämmer, eftersom ett fel i en koefficient får hela formeln att bli fel.',
          'Balansering är inte bara en räkneövning, den bygger på att atomer bevaras. Vid fotosyntesen skrivs formeln 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, och sex kolatomer på var sida är ett krav för att beskrivningen ska vara möjlig. Samma logik används i industrin, där felaktiga mängder innebär slöseri med råvara och onödiga utsläpp. Därför kontrolleras alltid balansen innan en process sätts igång.',
        ],
      },
      {
        heading: 'Reaktionstyper',
        paragraphs: [
          'Syntes är när två ämnen bildar ett nytt, som när järn och svavel bildar järnsulfid. Sönderdelning är motsatsen, som när vatten delas i vätgas och syre med el. Vid en enkel utbytesreaktion tar ett grundämne en annan grundämnes plats i en förening.',
          'Fällningsreaktioner bildar ett svårlösligt salt som faller ut ur lösningen, och neutralisation bildar vatten och salt av en syra och en bas. Att känna igen reaktionstypen hjälper dig att förutsäga produkterna och skriva formeln.',
          'Reaktioner kan grupperas efter mönstret i formeln. Vid en syntes bildas ett ämne av flera, som när väte och syre blir vatten. Vid en sönderdelning gäller det motsatta, som när vatten delas i elektrolys. En förbränning är en reaktion med syre som ger värme, och en fällningsreaktion bildar ett fast ämne ur två lösningar. Att känna igen mönstret gör det lättare att förutsäga produkterna.',
        ],
      },
      {
        heading: 'Hastighet och katalysator',
        paragraphs: [
          'Reaktionshastigheten påverkas av temperatur, koncentration, yta och katalysator. Högre temperatur gör att partiklarna rör sig snabbare och kolliderar oftare. Finfördelat material har större yta och reagerar snabbare än en stor klump.',
          'En katalysator sänker aktiveringsenergin och påskyndar reaktionen utan att förbrukas. I kroppen är enzymer katalysatorer, och i bilar används katalysatorer för att göra avgaser mindre skadliga. Katalysatorn ändrar inte mängden produkt, bara hur snabbt den bildas.',
          'Reaktionshastigheten påverkas av hur ofta partiklarna möts och hur mycket energi de har. Finfördelat pulver reagerar snabbare än en stor bit av samma ämne, eftersom ytan blir större. Högre temperatur ger snabbare partiklar och fler lyckade kollisioner. En katalysator sänker tröskeln för reaktionen utan att själv förbrukas, vilket är skälet till att den kan användas om och om igen i en process.',
        ],
      },
    ],
    concepts: [
      { term: 'balansering', text: 'Att justera koefficienterna i en reaktionsformel så att antalet atomer är lika på båda sidor.' },
      { term: 'syntes', text: 'En reaktion där två eller flera ämnen bildar en ny förening.' },
      { term: 'sönderdelning', text: 'En reaktion där en förening bryts ned i enklare ämnen.' },
      { term: 'fällning', text: 'Ett svårlösligt salt som bildas och faller ut ur en lösning.' },
      { term: 'katalysator', text: 'Ett ämne som påskyndar en reaktion genom att sänka aktiveringsenergin utan att förbrukas.' },
    ],
    example: {
      title: 'Genomfört exempel: balansera en förbränning',
      steps: [
        { label: '1. Skriv formeln', text: 'C₃H₈ + O₂ → CO₂ + H₂O för propan.' },
        { label: '2. Balansera kol', text: 'Tre kol ger 3 CO₂.' },
        { label: '3. Balansera väte', text: 'Åtta väte ger 4 H₂O.' },
        { label: '4. Balansera syre', text: 'Höger sida har 6 + 4 = 10 syre, alltså 5 O₂.' },
        { label: '5. Kontrollera', text: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Antalet atomer stämmer.' },
      ],
    },
    connections: [
      'Balansering är grunden för beräkningar av mängder i kemi och för att förstå förbränning och respiration.',
      'Katalysatorer knyter ihop kemin med teknik och biologi, där enzymer styr reaktionerna i cellerna.',
    ],
    summary: [
      'Vid en kemisk reaktion bevaras atomerna, och en balanserad formel visar lika många atomer på båda sidor. Koefficienterna justeras, aldrig indexsiffrorna.',
      'Reaktioner kan vara syntes, sönderdelning, utbyte, fällning eller neutralisation. Hastigheten påverkas av temperatur, koncentration, yta och katalysator.',
    ],
    exam: [
      'Kunna balansera en enkel reaktionsformel.',
      'Kunna förklara varför antalet atomer måste vara lika på båda sidor.',
      'Kunna skilja på syntes och sönderdelning.',
      'Kunna förklara vad en fällning är.',
      'Kunna ange fyra faktorer som påverkar reaktionshastigheten.',
      'Kunna förklara vad en katalysator gör.',
    ],
    process: {
      title: 'Balansera en reaktionsformel steg för steg',
      steps: [
        { label: '1. Skriv reaktanter och produkter', text: 'Utgå från vilka ämnen som reagerar och vilka som bildas. Skriv formlerna på var sin sida om pilen och kontrollera att de är korrekt skrivna.' },
        { label: '2. Räkna atomer per slag', text: 'Räkna hur många atomer av varje grundämne som finns på båda sidor. Indexsiffran gäller bara atomen närmast före, medan koefficienten gäller hela molekylen.' },
        { label: '3. Börja med det grundämne som förekommer på få ställen', text: 'Välj ett grundämne som bara finns i en reaktant och en produkt och sätt en koefficient så att antalet stämmer. Sedan fortsätter du med nästa grundämne.' },
        { label: '4. Undvik att ändra indexsiffror', text: 'Indexsiffran beskriver ämnet och får aldrig ändras vid balansering. Ändrar du den blir det ett annat ämne, till exempel vattenperoxid i stället för vatten.' },
        { label: '5. Kontrollera alla grundämnen', text: 'Räkna om alla atomer på båda sidor när koefficienterna är satta. Formeln är balanserad först när varje grundämne har samma antal på båda sidor.' },
        { label: '6. Kontrollera massan', text: 'Balanserade formler stämmer med massans bevarande. Massan av reaktanterna är lika stor som massan av produkterna, eftersom inga atomer skapas eller förstörs.' },
      ],
      note: 'Koefficienterna anger förhållandet mellan molekylerna, inte mängden i gram. 2 H₂ + O₂ → 2 H₂O betyder två väte­molekyler per syremolekyl.',
    },
    model: {
      title: 'Modell: formelns delar',
      formula: 'koefficient · formel med index, till exempel 2 H₂O',
      symbols: [
        { symbol: 'index', meaning: 'liten siffra efter symbolen, antal atomer i molekylen' },
        { symbol: 'koefficient', meaning: 'stor siffra före formeln, antal molekyler' },
        { symbol: 'reaktant', meaning: 'ämne före pilen som förbrukas i reaktionen' },
        { symbol: 'produkt', meaning: 'ämne efter pilen som bildas i reaktionen' },
      ],
      note: 'Exempel: 2 H₂ + O₂ → 2 H₂O. Vänster sida har fyra väte och två syre, höger sida har fyra väte och två syre. Formeln är balanserad.',
    },
    misconceptions: [
      { myth: 'Man får ändra indexsiffran för att få formeln att stämma.', correction: 'Indexsiffran beskriver ämnet. Ändrar du den blir det ett annat ämne, och då har du inte balanserat utan bytt ut en reaktant.' },
      { myth: 'Koefficienten gäller bara första atomen i formeln.', correction: 'Koefficienten gäller hela molekylen. 3 CO₂ betyder tre koldioxidmolekyler, alltså tre kolatomer och sex syreatomer.' },
      { myth: 'En balanserad formel säger hur snabbt reaktionen går.', correction: 'Formeln visar vilka ämnen som ingår och i vilka förhållanden. Hastigheten beror på temperatur, koncentration och katalysatorer.' },
      { myth: 'En reaktion kan ge mer massa än den startade med.', correction: 'Massan bevaras i ett slutet system. Ser massan ut att öka har något tillförts utifrån, till exempel syre från luften.' },
    ],

    pitfall: {
      myth: 'Att balansering innebär att ändra indexsiffror och att en katalysator förbrukas i reaktionen.',
      correction: 'Bara koefficienterna får ändras, aldrig indexsiffrorna. En katalysator finns kvar efter reaktionen och kan användas igen.',
    },
    inquiry: 'Jämför hur snabbt en brustablett löses upp i kallt och varmt vatten och som hel eller krossad tablett. Förklara skillnaderna med kollisioner och yta.',
    assessment: 'Du visar att du kan området när du kan balansera formler, känna igen reaktionstyper och förklara vad som styr hastigheten.',
  },

  'Syror, baser och pH – fördjupning': {
    figures: ['ph-skala'],
    intro: [
      'Syror och baser finns i vardagen, men vad händer egentligen i lösningen? En syra avger vätejoner till vattnet, och en bas tar upp dem. Vätejonernas koncentration bestämmer pH, och skalan är logaritmisk.',
      'I det här kapitlet lär du dig att beräkna hur pH ändras, förklara indikatorer och resonera om buffrar och försurning.',
    ],
    parts: [
      {
        heading: 'Vätejoner och pH-skalan',
        paragraphs: [
          'En syra som löses i vatten avger vätejoner, H⁺. Ju fler vätejoner, desto surare lösning. En bas kan ta upp vätejoner och minskar därmed surheten. Vid pH 7 är vätejonkoncentrationen samma som hydroxidjonkoncentrationen, och lösningen är neutral.',
          'Eftersom skalan är logaritmisk motsvarar en pH-skillnad på 1 en tiofaldig skillnad i vätejonkoncentration. Att späda en syra tio gånger höjer pH med ungefär 1 enhet. Det gör att små förändringar i pH kan ha stor betydelse i kroppen och i miljön.' ,
          'Vattens egen dissociation gör att även rent vatten innehåller en liten mängd vätejoner och hydroxidjoner. Vid 25 grader är halten av varje ungefär 10⁻⁷ mol per liter, vilket ger pH 7. I en sur lösning dominerar vätejonerna och i en basisk dominerar hydroxidjonerna. Summan av pH och pOH är alltid 14 vid den temperaturen, vilket gör att ett värde kan räknas om till det andra.',
        ],
      },
      {
        heading: 'Indikatorer och mätning',
        paragraphs: [
          'Indikatorer är ämnen som byter färg vid olika pH. Lackmus blir röd i syra och blå i bas, medan universalindikator visar en färgskala för hela intervallet. Rödkålssaft fungerar som naturlig indikator och är lätt att använda i skolan.' ,
          'En pH-meter ger noggrannare värden än papper. Vid mätning är det viktigt att instrumentet är kalibrerat och att provet inte förorenas. För jämförelser räcker ofta en indikator, men för vetenskapliga mätningar krävs en kalibrerad mätare.' ,
          'Olika indikatorer fungerar inom olika intervall. Lackmus visar bara om lösningen är sur eller basisk, fenolftalein blir rosa först vid pH över ungefär 8,5 och är därför användbar vid titrering av en syra. En pH-meter kalibreras med två buffertlösningar med kända värden innan mätningen, eftersom elektroden annars kan ge ett systematiskt fel. Mätningen ska också göras vid den temperatur instrumentet är inställt för.',
        ],
      },
      {
        heading: 'Buffrar och försurning',
        paragraphs: [
          'En buffert är en lösning som motstår pH-förändringar när syra eller bas tillsätts. Blodet är en bufferlösning som håller pH mellan 7,35 och 7,45, vilket är avgörande för att enzymerna ska fungera.',
          'I naturen kan surt nedfall sänka pH i sjöar och skada organismer. Kalkning kan höja pH igen, eftersom kalk neutraliserar syran. Att förstå buffring och neutralisation gör det möjligt att bedöma både kroppens och miljöns känslighet.' ,
          'En buffert består av ett svagt syra-baspar som kan ta upp eller avge vätejoner. När en syra tillförs fångas vätejonerna upp av basen i paret, och när en bas tillförs lämnar syran ifrån sig vätejoner. Därmed ändras pH bara lite. Samma princip används i blodet, i läkemedel och i sjöar med kalkrik mark, som klarar surt nedfall bättre än sjöar i granitområden.',
        ],
      },
    ],
    concepts: [
      { term: 'vätejon', text: 'En positivt laddad jon som bildas när en syra avger en proton till vattnet.' },
      { term: 'pH', text: 'Ett logaritmiskt mått på vätejonkoncentrationen, från 0 till 14.' },
      { term: 'buffert', text: 'En lösning som motstår pH-förändringar när syra eller bas tillsätts.' },
      { term: 'indikator', text: 'Ett ämne som byter färg vid ett visst pH och används för att mäta surhet.' },
      { term: 'neutralisation', text: 'När en syra och en bas reagerar och bildar vatten och ett salt.' },
    ],
    example: {
      title: 'Genomfört exempel: späd en syra',
      steps: [
        { label: '1. Utgå från pH', text: 'En lösning har pH 3 och är ganska sur.' },
        { label: '2. Späd tio gånger', text: 'Blanda 1 del lösning med 9 delar vatten.' },
        { label: '3. Mät', text: 'pH stiger till ungefär 4, alltså tio gånger lägre vätejonkoncentration.' },
        { label: '4. Upprepa', text: 'Ytterligare spädning höjer pH till cirka 5.' },
        { label: '5. Slutsats', text: 'Varje tiofaldig spädning höjer pH med cirka 1 enhet, tack vare den logaritmiska skalan.' },
      ],
    },
    connections: [
      'pH-kunskapen knyter ihop kemi med biologi, eftersom kroppens enzymer bara fungerar inom snäva pH-intervall.',
      'Kapitlet förbereder beräkningar av pH och koncentration i åk 7–9.',
    ],
    summary: [
      'Syror avger vätejoner och baser tar upp dem. pH är logaritmiskt, så en skillnad på 1 enhet motsvarar tio gånger högre eller lägre vätejonkoncentration.',
      'Indikatorer och pH-metrar används för mätning. Buffrar motstår pH-förändringar, och neutralisation kan motverka försurning.',
    ],
    exam: [
      'Kunna förklara vad en syra och en bas gör i vatten.',
      'Kunna förklara varför pH-skalan är logaritmisk.',
      'Kunna beräkna hur pH ändras vid tiofaldig spädning.',
      'Kunna beskriva hur en indikator fungerar.',
      'Kunna förklara vad en buffert är och ge ett exempel.',
      'Kunna resonera om försurning och kalkning.',
    ],
    process: {
      title: 'Mäta pH och späda en lösning',
      steps: [
        { label: '1. Förbered provet', text: 'Ta en liten mängd av lösningen i en ren bägare. Använd skyddsglasögon och undvik att få lösningen på huden.' },
        { label: '2. Välj metod', text: 'pH-papper ger ett ungefärligt värde, medan en pH-meter ger mer exakta siffror. Indikatorer som rödkålssaft visar om lösningen är sur eller basisk genom färgbyte.' },
        { label: '3. Mät och läs av', text: 'Doppa papperet eller elektroden i lösningen och jämför färgen med skalan. Värdet under 7 är surt, 7 är neutralt och över 7 är basiskt.' },
        { label: '4. Späd lösningen', text: 'Blanda en del av lösningen med nio delar vatten. Då ökar volymen tio gånger och koncentrationen av vätejoner sjunker till en tiondel.' },
        { label: '5. Mät igen', text: 'Mät pH i den utspädda lösningen. Eftersom skalan är logaritmisk höjs pH med ungefär ett steg när vätejonkoncentrationen blir tio gånger lägre.' },
        { label: '6. Jämför och förklara', text: 'Jämför värdena och förklara varför spädning gör en syra svagare men inte neutral. Det krävs en bas för att neutralisera syran.' },
      ],
      note: 'pH-skalan är logaritmisk: pH 3 är tio gånger surare än pH 4 och hundra gånger surare än pH 5. Därför ger små pH-skillnader stora skillnader i surhet.',
    },
    model: {
      title: 'Modell: pH och joner',
      formula: 'pH < 7 surt | pH = 7 neutralt | pH > 7 basiskt',
      symbols: [
        { symbol: 'H⁺', meaning: 'vätejon, ju fler desto surare lösning' },
        { symbol: 'OH⁻', meaning: 'hydroxidjon, ju fler desto mer basisk lösning' },
        { symbol: 'indikator', meaning: 'ämne som byter färg beroende på pH' },
        { symbol: 'buffert', meaning: 'blandning som motverkar snabba pH-förändringar' },
      ],
      note: 'Blodets pH hålls mellan ungefär 7,35 och 7,45 av buffertsystem. Även små avvikelser påverkar kroppens funktioner.',
    },
    misconceptions: [
      { myth: 'Ett högt pH-värde betyder stark syra.', correction: 'Lågt pH betyder surt och högt pH basiskt. Starkare surhet ligger längre ned på skalan.' },
      { myth: 'Spädning neutraliserar en syra.', correction: 'Spädning sänker koncentrationen och höjer pH mot 7, men lösningen är fortfarande sur. Neutralisation kräver en bas.' },
      { myth: 'pH 6 är dubbelt så surt som pH 5.', correction: 'Skalan är logaritmisk, så pH 5 är tio gånger surare än pH 6. Skillnaden i surhet är alltså mycket större än den ser ut.' },
      { myth: 'Alla syror fräter på huden.', correction: 'Frätande verkan beror på ämnets styrka och koncentration. Citronsyra i mat är svag, medan saltsyra i hög koncentration är starkt frätande.' },
    ],

    pitfall: {
      myth: 'Att pH 6 är dubbelt så surt som pH 5 och att utspädning alltid ger pH 7.',
      correction: 'Skalan är logaritmisk, så pH 5 är tio gånger surare än pH 6. Utspädning närmar sig neutralt pH men når det bara vid oändlig utspädning.',
    },
    inquiry: 'Mät pH i utspädda lösningar av ättika och bikarbonat med universalindikator eller pH-meter. Rita en tabell och jämför med beräknade värden.',
    assessment: 'Du visar att du kan området när du kan förklara pH-skalan, göra enkla beräkningar och resonera om buffrar och försurning.',
  },

  'Salter och neutralisation': {
    figures: ['jonkristall'],
    intro: [
      'När en syra och en bas reagerar bildas vatten och ett salt. Reaktionen kallas neutralisation och är grunden för allt från bakpulver till magsårsmedicin och vattenrening. I det här kapitlet lär du dig skriva neutralisationsreaktioner och förklara var salter används.',
      'Du ska också kunna resonera om varför salt ibland är nyttigt och ibland skadligt i miljön.',
    ],
    parts: [
      {
        heading: 'Neutralisationens kemi',
        paragraphs: [
          'I en neutralisation möts vätejoner från syran och hydroxidjoner från basen och bildar vatten. Samtidigt bildas ett salt av syrans anjon och basens katjon. Formeln för saltsyra och natriumhydroxid blir HCl + NaOH → NaCl + H₂O.'
          ,'Reaktionen är exoterm och avger värme. Mängden syra och bas måste passa ihop för att lösningen ska bli neutral. Är det överskott av syra blir lösningen sur, och är det överskott av bas blir den basisk.' ,
          'Värmen som bildas vid neutralisation kallas neutralisationsvärme och är ungefär densamma oavsett vilken stark syra och stark bas som används. Förklaringen är att det i grunden är samma reaktion varje gång: vätejonen och hydroxidjonen bildar vatten. Skillnaden mellan olika syror och baser ligger i vilka joner som blir kvar och bildar saltet, inte i själva värmebildningen.',
        ],
      },
      {
        heading: 'Salter i vardagen',
        paragraphs: [
          'Salter finns i mat, som koksalt, och i kroppen, där jonerna är viktiga för nervsignaler och vätskebalans. Kalciumsalter bygger skelett och tänder, och järnsalter behövs för hemoglobin. Salter används också som gödning, konservering och i läkemedel.' ,
          'Natriumklorid höjer blodtrycket om det äts i för stora mängder, medan kaliumsalter är viktiga för hjärtats rytm. Därför handlar näringslära om balans, inte om att undvika alla salter. Samma ämne kan vara livsviktigt i rätt mängd och skadligt i fel mängd.' ,
          'Många livsmedel innehåller salter utan att det märks som salt smak. Natriumbikarbonat i bakpulver bildar koldioxid när det värms, och det är gasen som gör kakan luftig. Kalciumklorid används för att smälta is på vägar, eftersom saltet sänker fryspunkten för vatten. Natriumklorid används dessutom vid konservering, där saltet binder vatten och gör livsmiljön svår för bakterier.',
        ],
      },
      {
        heading: 'Salter och miljö',
        paragraphs: [
          'Vägsalt löser upp sig och kan skada växter och grundvatten. Gödningssalter som nitrat och fosfat kan läcka ut i sjöar och orsaka övergödning. När algerna dör bryts de ned av bakterier som förbrukar syre, vilket kan ge syrebrist och fiskdöd.'
          ,'Rening av dricksvatten bygger delvis på att salter fälls ut och avlägsnas. I avloppsreningsverk används kemiska fällningsmedel för att binda fosfor. Därför är kunskap om salter och neutralisation avgörande för att förstå både hälsa och miljöteknik.' ,
          'Vägsalt löses upp och följer med smältvattnet ut i diken och vattendrag. Där kan salthalten bli så hög att känsliga organismer påverkas, och i grundvatten kan saltet stanna länge. Ett annat problem är övergödning, där nitrat och fosfat från gödsel hamnar i sjöar och leder till algblomning. Båda fallen visar att salter som används i samhället får konsekvenser långt från platsen där de spreds.',
        ],
      },
    ],
    concepts: [
      { term: 'salt', text: 'En jonförening som bildas vid neutralisation av en syra och en bas.' },
      { term: 'neutralisation', text: 'Reaktionen mellan syra och bas som bildar vatten och salt.' },
      { term: 'anjon', text: 'En negativt laddad jon, till exempel klorid från saltsyra.' },
      { term: 'katjon', text: 'En positivt laddad jon, till exempel natrium från natriumhydroxid.' },
      { term: 'fällningsmedel', text: 'Ett ämne som får lösta joner att bilda en fast fällning som kan avlägsnas.' },
    ],
    example: {
      title: 'Genomfört exempel: neutralisera magsyra',
      steps: [
        { label: '1. Problem', text: 'Magsäcken har lågt pH och kan kännas sur.' },
        { label: '2. Välj bas', text: 'Ett milt basiskt medel som bikarbonat kan neutralisera en del syra.' },
        { label: '3. Reaktion', text: 'Bikarbonat och saltsyra bildar koksalt, vatten och koldioxid.' },
        { label: '4. Observera', text: 'Det bildas gas, vilket kan ge en rapning.' },
        { label: '5. Slutsats', text: 'Neutralisationen minskar surheten men får inte överdoseras, eftersom magen behöver sitt låga pH.' },
      ],
    },
    connections: [
      'Neutralisation knyter ihop syror, baser och salter och förklarar både medicin och vattenrening.',
      'Kapitlet förbereder arbetet med löslighet och fällningar i åk 7–9.',
    ],
    summary: [
      'Neutralisation bildar vatten och ett salt av en syra och en bas. Reaktionen är exoterm och kräver rätt proportioner för att bli neutral.',
      'Salter är nödvändiga i kroppen men kan skada miljön vid överdosering, och de används i vattenrening genom fällning.',
    ],
    exam: [
      'Kunna skriva en neutralisationsreaktion med formler.',
      'Kunna förklara vad som bildas vid neutralisation.',
      'Kunna ge tre exempel på salter i vardagen och deras nytta.',
      'Kunna förklara varför överskott av syra eller bas ger sur respektive basisk lösning.',
      'Kunna förklara hur gödningssalter kan ge övergödning.',
      'Kunna beskriva hur fällning används i vattenrening.',
    ],
    process: {
      title: 'Skapa ett salt genom neutralisation',
      steps: [
        { label: '1. Välj syra och bas', text: 'Bestäm vilket salt du vill bilda och välj syra och bas därefter. Saltsyra och natriumhydroxid ger natriumklorid, medan svavelsyra och natriumhydroxid ger natriumsulfat.' },
        { label: '2. Mät upp mängderna', text: 'Mät upp lösningarna med mätcylinder så att mängderna kan upprepas. Enligt reaktionsformeln behövs ett bestämt förhållande mellan syra och bas.' },
        { label: '3. Blanda försiktigt', text: 'Häll basen i syran under omrörning och med skyddsglasögon på. Lösningen blir varm, eftersom neutralisationen avger energi till omgivningen.' },
        { label: '4. Mät pH efter varje tillsats', text: 'Mät pH med jämna mellanrum. Så länge värdet är under 7 finns syra kvar, och du fortsätter tillsättningen i små portioner.' },
        { label: '5. Avsluta nära pH 7', text: 'När pH ligger nära 7 har syran och basen tagit ut varandra. Överskott av bas skulle göra lösningen basisk i stället, så avsluta försiktigt.' },
        { label: '6. Indunsta saltet', text: 'Värm lösningen så att vattnet avdunstar. Saltet blir kvar som kristaller, och mängden kan jämföras med beräkningen utifrån reaktionsformeln.' },
      ],
      note: 'Neutralisation är en exoterm reaktion: den avger värme. Reaktionen kan skrivas H⁺ + OH⁻ → H₂O, medan jonerna som blir kvar bildar saltet.',
    },
    model: {
      title: 'Modell: syra + bas → salt + vatten',
      formula: 'HCl + NaOH → NaCl + H₂O',
      symbols: [
        { symbol: 'HCl', meaning: 'saltsyra, avger vätejoner i vatten' },
        { symbol: 'NaOH', meaning: 'natriumhydroxid, avger hydroxidjoner i vatten' },
        { symbol: 'NaCl', meaning: 'natriumklorid, saltet som bildas' },
        { symbol: 'H₂O', meaning: 'vatten, bildas när vätejon och hydroxidjon möts' },
      ],
      note: 'Saltet består av jonerna som blir kvar när vätejonen och hydroxidjonen bildat vatten. Namnet på saltet kommer från syran och basen.',
    },
    misconceptions: [
      { myth: 'Neutralisation gör lösningen helt ofarlig.', correction: 'Saltet som bildas kan vara skadligt för miljön eller frätande i hög koncentration. Lösningen ska tas om hand på rätt sätt.' },
      { myth: 'Neutralisation betyder att lösningen blir ren.', correction: 'Neutralisation betyder bara att pH ligger nära 7. Det finns fortfarande joner och salt i lösningen.' },
      { myth: 'Man kan neutralisera en syra med vatten.', correction: 'Vatten späder syran men tar inte bort den. För att neutralisera krävs en bas som reagerar med vätejonerna.' },
      { myth: 'Alla salter är natriumklorid.', correction: 'Salt är en hel grupp föreningar. Kalciumkarbonat, kaliumnitrat och ammoniumklorid är också salter med helt olika egenskaper.' },
    ],

    pitfall: {
      myth: 'Att alla salter är skadliga och att neutralisation alltid ger en neutral lösning.',
      correction: 'Många salter är livsviktiga, och lösningen blir bara neutral om syra och bas blandas i rätt mängd.',
    },
    inquiry: 'Titrering i enkelt utförande: tillsätt bikarbonatlösning droppvis i ättika med indikator och notera när färgen slår om. Förklara vad som händer vid omslagspunkten.',
    assessment: 'Du visar att du kan området när du kan förklara neutralisation, ge exempel på salter och resonera om deras betydelse i kropp och miljö.',
  },

  'Metaller och reaktivitet': {
    figures: ['periodiska-systemet'],
    intro: [
      'Metaller leder värme och ström, är formbara och har ofta glans. Men de är olika reaktiva: natrium reagerar våldsamt med vatten, medan guld knappt påverkas alls. En reaktivitetserie visar ordningen mellan metallerna.',
      'I det här kapitlet lär du dig varför vissa metaller är ädla, hur legeringar fungerar och hur metaller utvinns ur malm.' ,
    ],
    parts: [
      {
        heading: 'Reaktivitetserien',
        paragraphs: [
          'Metaller kan ordnas efter hur lätt de avger elektroner och bildar joner. Kalium och natrium står högst och reagerar kraftigt med vatten och syre. Järn och zink reagerar långsammare, medan koppar, silver och guld är svårreagerade och kallas ädla.' ,
          'En metall högre upp i serien kan tränga ut en metall längre ned ur en lösning. Lägger du en järnspik i kopparsulfatlösning bildas koppar på spiken och järn går i lösning. Det kallas en utbytesreaktion och visar metallernas ordning.' ,
          'Serien kan bestämmas experimentellt med enkla försök i skolans laboratorium. En koppartråd i silvernitratlösning blir täckt av silver, eftersom koppar är mer reaktivt och tränger undan silvret. Silver i kopparsulfatlösning ger däremot ingen förändring. Sådana parvisa försök ger en rangordning utan att varje metall behöver prövas mot alla andra, och resultaten stämmer med den teoretiska ordningen.',
        ],
      },
      {
        heading: 'Legeringar och egenskaper',
        paragraphs: [
          'En legering blandas av en metall med ett annat ämne för att förbättra egenskaperna. Stål är järn med kol, brons är koppar och tenn, och rostfritt stål innehåller krom som bildar ett skyddande skikt. Legeringar är ofta hårdare och mer korrosionsbeständiga än ren metall.' ,
          'Metallers egenskaper beror på metallbindningen, där elektroner rör sig fritt. Det ger ledningsförmåga och formbarhet. När metallen bearbetas kan kristallerna ändras, vilket påverkar hårdhet och seghet, och därför kan samma metall få olika egenskaper beroende på behandling.' ,
          'Atomerna i en legering har olika storlek, vilket gör att skikten inte kan glida lika lätt förbi varandra. Därför blir legeringen hårdare än den rena metallen. Brons, en legering av koppar och tenn, var hårdare än båda beståndsdelarna och blev avgörande för tidiga verktyg. Rostfritt stål innehåller krom som bildar ett tunt oxidskikt på ytan och skyddar mot vidare angrepp.',
        ],
      },
      {
        heading: 'Utvinning och återvinning',
        paragraphs: [
          'De flesta metaller finns i malm, där de är bundna till syre eller svavel. Järn utvinns i masugn genom att malmen reduceras med kol. Aluminium utvinns genom elektrolys, vilket kräver mycket energi, medan återvinning av aluminium bara kräver en bråkdel.'
          ,'Metaller kan smältas om och återvinnas många gånger utan att förlora sina egenskaper. Därför är metallåtervinning en av de mest effektiva åtgärderna för att spara resurser och energi. Samtidigt kan gruvdrift påverka miljön lokalt, vilket gör hållbar utvinning viktig.' ,
          'Aluminium utvinns ur bauxit genom elektrolys, vilket kräver mycket el. Återvinning av aluminium kräver bara en liten del av den energin, eftersom metallen redan är framställd ur sin malm. Järn utvinns i masugn där kol tar syret från järnoxiden, medan koppar kan framställas ur sulfidmalm genom rostning och reduktion. Varje metod väljs efter hur reaktiv metallen är och hur malmen ser ut.',
        ],
      },
    ],
    concepts: [
      { term: 'reaktivitetserie', text: 'En ordning av metaller efter hur lätt de avger elektroner och reagerar.' },
      { term: 'ädel metall', text: 'En metall som är svår att oxidera, som guld, silver och platina.' },
      { term: 'legering', text: 'En blandning av en metall och ett annat ämne för att förbättra egenskaperna.' },
      { term: 'malm', text: 'En bergart som innehåller tillräckligt mycket metall för att vara lönsam att utvinna.' },
      { term: 'elektrolys', text: 'En metod där elektrisk ström används för att utvinna eller sönderdela ett ämne.' },
    ],
    example: {
      title: 'Genomfört exempel: järn och koppar byter plats',
      steps: [
        { label: '1. Förbered', text: 'Lös kopparsulfat i vatten så att lösningen blir blå.' },
        { label: '2. Lägg i järn', text: 'Placera en ren järnspik i lösningen.' },
        { label: '3. Observera', text: 'Spiken får ett rödbrunt skikt och lösningen bleknar.' },
        { label: '4. Förklara', text: 'Järn är mer reaktivt och tränger ut koppar ur lösningen.' },
        { label: '5. Slutsats', text: 'Reaktivitetserien förutsäger vilken metall som tar den andras plats.' },
      ],
    },
    connections: [
      'Reaktivitet förklarar korrosion och rost, som behandlas i nästa kapitel, och varför vissa metaller används i konstruktioner.',
      'Kapitlet knyter ihop kemi med teknik och resursfrågor genom utvinning och återvinning.' ,
    ],
    summary: [
      'Metaller ordnas i en reaktivitetserie efter hur lätt de avger elektroner. En mer reaktiv metall kan tränga ut en mindre reaktiv ur en lösning.',
      'Legeringar förbättrar egenskaperna, och metaller kan återvinnas många gånger, vilket sparar energi och resurser.',
    ],
    exam: [
      'Kunna förklara vad reaktivitetserien visar.',
      'Kunna ge exempel på en ädel och en reaktiv metall.',
      'Kunna förklara vad som händer vid en utbytesreaktion.',
      'Kunna förklara varför legeringar används.',
      'Kunna beskriva hur järn utvinns ur malm.',
      'Kunna resonera om varför metallåtervinning är viktig.',
    ],
    process: {
      title: 'Jämför metallers reaktivitet',
      steps: [
        { label: '1. Placera metallerna i en serie', text: 'Metaller kan ordnas efter hur lätt de avger elektroner. Kalium och natrium är mycket reaktiva, medan guld och silver knappt reagerar alls.' },
        { label: '2. Sänk ned metallen i syra', text: 'Lägg en bit av metallen i utspädd saltsyra. Reaktiva metaller bildar gasbubblor av vätgas, medan mindre reaktiva knappt påverkas.' },
        { label: '3. Jämför bubblorna', text: 'Ju kraftigare bubblor, desto mer reaktiv är metallen. Magnesium ger kraftig reaktion, järn långsam och koppar ingen alls.' },
        { label: '4. Pröva utfällning', text: 'Sänk ned en metall i en lösning av en mindre reaktiv metalls salt. Är metallen mer reaktiv bildas ett färgat utfäll av den mindre reaktiva metallen.' },
        { label: '5. Tolka resultatet', text: 'Resultaten ger en rangordning: en metall kan tränga undan en mindre reaktiv metall från dess salt, men inte tvärtom.' },
        { label: '6. Koppla till användning', text: 'Reaktiva metaller måste utvinnas med elektrolys, medan mindre reaktiva kan finnas fria i naturen. Det förklarar varför guld hittas som metall och aluminium inte.' },
      ],
      note: 'Reaktivitetsordningen förklarar både utvinning och korrosion. Ju mer reaktiv en metall är, desto svårare är den att framställa ur sin malm.',
    },
    model: {
      title: 'Modell: reaktivitetsordning',
      formula: 'K > Na > Ca > Mg > Al > Zn > Fe > Pb > Cu > Ag > Au',
      symbols: [
        { symbol: 'reaktiv', meaning: 'metall som lätt avger elektroner och reagerar med syra och syre' },
        { symbol: 'utfällning', meaning: 'fast ämne som bildas när en mer reaktiv metall tränger undan en mindre reaktiv' },
        { symbol: 'ädelmetall', meaning: 'metall som knappt reagerar, till exempel guld och silver' },
        { symbol: 'elektrolys', meaning: 'metod där el används för att utvinna reaktiva metaller ur smält salt' },
      ],
      note: 'Järn är mer reaktivt än koppar, och därför rostar järn medan koppar klarar sig. Samma ordning avgör vilka metaller som kan användas som skydd mot korrosion.',
    },
    misconceptions: [
      { myth: 'Alla metaller reagerar lika mycket med syra.', correction: 'Reaktiviteten varierar kraftigt. Magnesium reagerar våldsamt med syra medan koppar inte reagerar alls.' },
      { myth: 'Guld är dyrast och därför mest reaktivt.', correction: 'Guld är dyrt just för att det är mycket lite reaktivt och finns kvar i naturen. Priset beror på tillgång, inte på reaktivitet.' },
      { myth: 'En mindre reaktiv metall kan tränga undan en mer reaktiv ur en lösning.', correction: 'Det är tvärtom: den mer reaktiva metallen tränger undan den mindre reaktiva. Ordningen i reaktivitets­serien avgör riktningen.' },
      { myth: 'Legeringar är bara en blandning utan kemisk betydelse.', correction: 'En legering har ofta andra egenskaper än de rena metallerna, som högre hårdhet eller bättre rostskydd. Därför används stål och mässing i stället för ren metall.' },
    ],

    pitfall: {
      myth: 'Att alla metaller reagerar lika mycket och att guld rostar som järn.',
      correction: 'Metallers reaktivitet skiljer sig kraftigt. Guld är ädelt och påverkas knappt av luft och vatten, medan järn lätt oxiderar och rostar.' ,
    },
    inquiry: 'Lägg järnspik, zinkspik och koppartråd i utspädd kopparsulfatlösning. Jämför vad som händer och rangordna metallerna.',
    assessment: 'Du visar att du kan området när du kan använda reaktivitetserien, förklara legeringar och beskriva utvinning och återvinning.',
  },

  'Oxidation och reduktion – rost och korrosion': {
    figures: ['rost'],
    intro: [
      'Oxidation är när ett ämne avger elektroner, och reduktion är när ett annat tar emot dem. De sker alltid tillsammans. Rost på järn, mörkfärgning av en äppelskiva och ett batteris urladdning är alla exempel på redoxreaktioner.',
      'I det här kapitlet lär du dig vad som krävs för att järn ska rosta, hur korrosion kan motverkas och varför redoxreaktioner är viktiga i teknik och biologi.' ,
    ],
    parts: [
      {
        heading: 'Redoxreaktioner',
        paragraphs: [
          'När järn rostar avger järnatomerna elektroner till syre och bildar järnoxid. Järnet oxideras och syret reduceras. Elektronerna flyttas alltså från en atom till en annan, och båda förändringarna sker i samma reaktion.' ,
          'Samma princip finns i ett batteri, där oxidation sker vid en elektrod och reduktion vid den andra. Elektronerna tvingas gå genom en yttre krets och kan då driva en lampa eller motor. Därför är redoxreaktioner grunden för all elektrokemi.' ,
          'Elektronerna kan följas genom att titta på oxidationstal, en bokföring av hur många elektroner en atom har lånat ut eller tagit upp. I en neutral molekyl summerar oxidationstalen till noll, och i en jon till jonens laddning. När ett oxidationstal ökar har atomen oxiderats, och när det minskar har den reducerats. Bokföringen gör det möjligt att kontrollera att en redoxreaktion är balanserad även när syre och väte inte syns i formeln.',
        ],
      },
      {
        heading: 'Rost och korrosion',
        paragraphs: [
          'Järn rostar när det utsätts för både syre och vatten. Salt påskyndar processen eftersom det leder joner och ökar den elektrokemiska reaktionen. Därför rostar bilar snabbare i kustnära områden och på saltade vintervägar.' ,
          'Korrosion kan motverkas på flera sätt: måla ytan så att syre och vatten stängs ute, förzinka stålet så att zink offras i stället, eller använda rostfritt stål med krom som bildar ett skyddande oxidskikt. Katodiskt skydd används på skepp och rörledningar.' ,
          'Korrosion drabbar inte bara järn. Koppar bildar grön patina, aluminium får ett tunt oxidskikt som skyddar mot vidare angrepp och silver svartnar av svavelföreningar i luften. Skillnaden ligger i om skiktet sitter fast och skyddar, som på aluminium, eller flagar av och blottar ny metall, som rosten på järn. Därför behöver järnkonstruktioner aktivt skydd medan aluminium klarar sig med sitt eget skikt.',
        ],
      },
      {
        heading: 'Redox i kroppen och samhället',
        paragraphs: [
          'I cellandningen oxideras socker och syre reduceras till vatten, vilket frigör energi. Antioxidanter i mat kan bromsa oxidation som skadar celler. Samtidigt används redoxreaktioner industriellt, till exempel vid framställning av metaller och i bränsleceller.' ,
          'Bräddfärg som torkar, betong som härdar och mat som bryns är också redoxprocesser. Att känna igen dem gör det lättare att förstå både vardag och teknik, och att bedöma varför vissa material åldras snabbare än andra.' ,
          'I cellandningen fungerar syre som elektronmottagare i slutet av en kedja av reaktioner. Elektronerna förs vidare genom flera steg, och energin som frigörs används för att bygga ATP. Samma princip används i bränsleceller, där väte oxideras vid en elektrod och syre reduceras vid en annan. I båda fallen flyttas elektroner mellan ämnen, och det är just den flytten som gör energin användbar.',
        ],
      },
    ],
    concepts: [
      { term: 'oxidation', text: 'När ett ämne avger elektroner, till exempel när järn bildar järnoxid.' },
      { term: 'reduktion', text: 'När ett ämne tar emot elektroner, till exempel när syre bildar oxid.' },
      { term: 'redoxreaktion', text: 'En reaktion där oxidation och reduktion sker samtidigt.' },
      { term: 'korrosion', text: 'Nedbrytning av metall genom kemisk reaktion med omgivningen.' },
      { term: 'förzinkning', text: 'Att belägga stål med zink som skyddar genom att oxidera före järnet.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök rost',
      steps: [
        { label: '1. Förbered', text: 'Lägg tre ståltrådar på varsin tallrik.' },
        { label: '2. Variera', text: 'En torr, en i vatten och en i saltvatten.' },
        { label: '3. Vänta', text: 'Låt stå i några dagar och kontrollera dagligen.' },
        { label: '4. Jämför', text: 'Tråden i saltvatten rostar snabbast, den torra minst.' },
        { label: '5. Förklara', text: 'Rost kräver både syre och vatten, och salt påskyndar reaktionen.' },
      ],
    },
    connections: [
      'Redox förklarar batterier, korrosion och cellandning och binder ihop kemi med fysik och biologi.' ,
      'Kapitlet förbereder arbetet med elektrokemi och energi i åk 7–9.',
    ],
    summary: [
      'Oxidation innebär att ett ämne avger elektroner och reduktion att ett annat tar emot dem. De sker alltid samtidigt i en redoxreaktion.',
      'Järn rostar när syre och vatten finns, och salt påskyndar. Korrosion motverkas med färg, zink, rostfritt stål eller katodiskt skydd.',
    ],
    exam: [
      'Kunna förklara oxidation och reduktion.',
      'Kunna förklara varför redoxreaktioner alltid sker i par.',
      'Kunna ange vad som krävs för att järn ska rosta.',
      'Kunna förklara varför salt påskyndar rost.',
      'Kunna ge tre sätt att motverka korrosion.',
      'Kunna ge exempel på redoxreaktioner i kroppen.',
    ],
    process: {
      title: 'Följ elektronerna vid rost',
      steps: [
        { label: '1. Järnet möter syre och vatten', text: 'Rost kräver både syre och vatten. I torr luft bildas nästan ingen rost, och i helt syrefri miljö sker ingen reaktion alls.' },
        { label: '2. Järnet oxideras', text: 'Järnatomerna avger elektroner och blir positiva järnjoner. Det steget kallas oxidation, eftersom metallen lämnar ifrån sig elektroner.' },
        { label: '3. Syret reduceras', text: 'Syre tar emot elektronerna tillsammans med vatten och bildar hydroxidjoner. Syret reduceras alltså, och elektronerna har flyttats mellan ämnena.' },
        { label: '4. Rost bildas', text: 'Järnjonerna och hydroxidjonerna bildar järnhydroxid som sedan omvandlas till rost. Rosten har större volym än järnet och flagar av, vilket blottar nytt järn.' },
        { label: '5. Reaktionen fortsätter', text: 'Eftersom rosten inte skyddar ytan fortsätter angreppet inåt. Till slut kan en bärande konstruktion försvagas, vilket är skälet till att rostskydd är viktigt.' },
        { label: '6. Skydda metallen', text: 'Färg, olja, förzinkning eller rostfritt stål hindrar syre och vatten från att nå järnet. Offeranoder som zink fungerar genom att oxideras före järnet.' },
      ],
      note: 'Oxidation är när ett ämne avger elektroner, reduktion när ett ämne tar emot dem. Båda sker alltid samtidigt, eftersom elektronerna måste ta vägen någonstans.',
    },
    model: {
      title: 'Modell: redoxreaktion',
      formula: 'oxidation: avger elektroner | reduktion: tar emot elektroner',
      symbols: [
        { symbol: 'oxidation', meaning: 'ämne som avger elektroner, till exempel järn som blir rost' },
        { symbol: 'reduktion', meaning: 'ämne som tar emot elektroner, till exempel syre' },
        { symbol: 'redoxreaktion', meaning: 'reaktion där oxidation och reduktion sker samtidigt' },
        { symbol: 'offeranod', meaning: 'metall som oxideras för att skydda en annan metall' },
      ],
      note: 'Rost är en redoxreaktion, men det är också cellandningen: socker oxideras och syre reduceras till vatten. Samma princip gäller i batterier.',
    },
    misconceptions: [
      { myth: 'Rost är bara ett lager smuts på ytan.', correction: 'Rost är ett nytt ämne som bildats när järnet reagerat med syre och vatten. Järnet omvandlas och materialet försvagas.' },
      { myth: 'Rost skyddar järnet under ytan.', correction: 'Rost flagar av och släpper igenom vatten och syre, så angreppet fortsätter. Därför måste rosten avlägsnas innan ytan målas.' },
      { myth: 'Oxidation betyder alltid att syre är inblandat.', correction: 'Oxidation betyder att ett ämne avger elektroner. Det kan ske även utan syre, till exempel när en metall reagerar med klor.' },
      { myth: 'Rostfritt stål rostar aldrig.', correction: 'Rostfritt stål är mycket motståndskraftigt men kan angripas i starkt salt eller sur miljö. Skyddet kommer från ett tunt oxidskikt som kan skadas.' },
    ],

    pitfall: {
      myth: 'Att järn bara rostar i vatten och att oxidation alltid innebär att syre binds in.',
      correction: 'Rost kräver både syre och vatten. Oxidation betyder att elektroner avges, vilket kan ske även utan syre.' ,
    },
    inquiry: 'Jämför rost på ståltråd i torr luft, vatten och saltvatten under en vecka. Rita av resultatet och förklara med redox och jonledning.',
    assessment: 'Du visar att du kan området när du kan förklara redox, rost och korrosionsskydd med egna exempel.',
  },

  'Förbränning, bränslen och energi': {
    figures: ['forbranning'],
    intro: [
      'Förbränning är en snabb redoxreaktion där ett bränsle reagerar med syre och avger energi. Bränslen kan vara fossila, som bensin och naturgas, eller förnybara, som etanol och biogas. I det här kapitlet lär du dig skriva förbränningsreaktioner och jämföra bränslen.',
      'Du ska också kunna förklara skillnaden mellan fullständig och ofullständig förbränning och vad utsläppen betyder för hälsa och miljö.' ,
    ],
    parts: [
      {
        heading: 'Fullständig förbränning',
        paragraphs: [
          'Vid fullständig förbränning av ett kolväte bildas koldioxid och vatten. Metan ger CH₄ + 2 O₂ → CO₂ + 2 H₂O, och etanol ger C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O. Energin som frigörs kommer från skillnaden i bindningsenergi mellan reaktanter och produkter.'
          ,'Hur mycket energi ett bränsle ger per kilogram varierar. Vätgas ger mycket energi per massa men är svår att lagra. Etanol ger mindre energi per liter än bensin, vilket påverkar tankstorlek och räckvidd. Energitäthet är därför en viktig egenskap hos bränslen.' ,
          'Lågans färg är en praktisk indikator på förbränningens kvalitet. En blå, nästan osynlig låga visar att gasen brinner med gott om syre och hög temperatur, som i en spis med rätt lufttillförsel. En gul låga betyder att oförbrända kolföreningar glöder och att syret inte räcker till. Genom att justera lufttillförseln kan en brännare fås att brinna renare och ge mer värme för samma gasmängd.',
        ],
      },
      {
        heading: 'Ofullständig förbränning',
        paragraphs: [
          'När syret inte räcker bildas kolmonoxid och sot i stället för koldioxid. Kolmonoxid är färg- och luktlös men giftig eftersom den binder hårt till hemoglobin och hindrar syretransporten. Därför krävs god ventilation vid eldstäder och kolgrillar.' ,
          'Sotpartiklar kan tränga djupt ned i lungorna och öka risken för hjärt- och lungsjukdomar. Moderna förbränningsanläggningar och katalysatorer minskar utsläppen genom att se till att förbränningen blir mer fullständig och att restgaser renas.' ,
          'Sotet från ofullständig förbränning består av mikroskopiska kolpartiklar som bildas när bränslet inte hinner brinna ut. Partiklarna kan tränga djupt ned i lungorna och bidra till luftvägssjukdomar, vilket gör dålig förbränning till en folkhälsofråga i många städer. Moderna fordon använder katalysator och noggrann luftblandning för att minska både sot och kolmonoxid. Äldre vedpannor är en vanlig källa till sot i bostadsområden.',
        ],
      },
      {
        heading: 'Bränslen och hållbarhet',
        paragraphs: [
          'Fossila bränslen är ändliga och tillför koldioxid som varit bunden i miljoner år. Förnybara bränslen som biogas och etanol från grödor kan vara klimatvänligare, men de kräver mark, vatten och energi vid produktionen.' ,
          'Att byta bränsle räcker inte alltid: energieffektivisering och minskad användning är minst lika viktiga. Att förstå förbränningens kemi gör det möjligt att jämföra alternativ på saklig grund i stället för att bara byta etikett på problemet.' ,
          'Fossila bränslen har bildats under miljoner år av döda organismer under högt tryck. När de förbränns frigörs kol som varit bundet i marken och hamnar i luften, vilket ökar halten av koldioxid i atmosfären. Förnybara bränslen som biogas och etanol bildas i stället i ett kretslopp under kort tid. Skillnaden ligger alltså inte i utsläppen vid förbränningen utan i hur länge kolet varit bundet innan det släpps ut.',
        ],
      },
    ],
    concepts: [
      { term: 'förbränning', text: 'En snabb reaktion mellan ett bränsle och syre som avger värme och ljus.' },
      { term: 'fullständig förbränning', text: 'Förbränning med tillräckligt syre som ger koldioxid och vatten.' },
      { term: 'ofullständig förbränning', text: 'Förbränning med för lite syre som ger kolmonoxid och sot.' },
      { term: 'energitäthet', text: 'Hur mycket energi ett bränsle ger per massa eller volym.' },
      { term: 'katalysator', text: 'Ett ämne som påskyndar en reaktion utan att förbrukas, används i bilars avgassystem.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två bränslen',
      steps: [
        { label: '1. Skriv formler', text: 'Metan: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Etanol: C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O.' },
        { label: '2. Jämför koldioxid', text: 'Etanol ger två koldioxid per molekyl, metan en.' },
        { label: '3. Jämför energi', text: 'Metan ger mer energi per kilogram eftersom andelen väte är hög.' },
        { label: '4. Bedöm användning', text: 'Metan passar för uppvärmning, etanol kan blandas i bensin.' } ,
        { label: '5. Slutsats', text: 'Bränsleval handlar om energi, utsläpp, lagring och tillgång, inte bara om en egenskap.' },
      ],
    },
    connections: [
      'Förbränning knyter ihop redox, energi och klimat och är grunden för att förstå energisystemet.' ,
      'Kapitlet förbereder beräkningar av energimängder och diskussioner om hållbara bränslen.',
    ],
    summary: [
      'Fullständig förbränning ger koldioxid och vatten, medan ofullständig förbränning ger giftig kolmonoxid och sot. Bränslen skiljer sig i energitäthet och utsläpp.',
      'Fossila bränslen är ändliga och ökar koldioxiden, och förnybara alternativ måste bedömas utifrån hela sin livscykel.' ,
    ],
    exam: [
      'Kunna skriva formeln för fullständig förbränning av metan och etanol.',
      'Kunna förklara varför kolmonoxid bildas.',
      'Kunna förklara varför kolmonoxid är farlig.',
      'Kunna förklara vad energitäthet innebär.',
      'Kunna jämföra ett fossilt och ett förnybart bränsle.',
      'Kunna ge tre sätt att minska utsläpp från förbränning.',
    ],
    process: {
      title: 'Jämför fullständig och ofullständig förbränning',
      steps: [
        { label: '1. Bestäm bränslet', text: 'Bränslen som metan, bensin och ved består av kolväten. Formeln visar hur många kol- och väteatomer som ingår och därmed hur mycket syre som behövs.' },
        { label: '2. Beräkna syrebehovet', text: 'Varje kolatom behöver en syremolekyl för att bli koldioxid, och väteatomerna behöver syre för att bli vatten. Utifrån det kan mängden syre beräknas.' },
        { label: '3. Förbränn med gott om syre', text: 'Med tillräckligt syre blir förbränningen fullständig. Lågan blir klar och blå, och produkterna är koldioxid och vattenånga.' },
        { label: '4. Förbränn med syrebrist', text: 'När syret inte räcker bildas kolmonoxid och sot i stället. Lågan blir gul och sotig, och mindre energi frigörs per bränslemängd.' },
        { label: '5. Jämför energin', text: 'Ofullständig förbränning ger mindre nyttig värme eftersom en del av bränslet lämnar förbränningen oförbränt. Därför är en dåligt justerad brännare både dyrare och farligare.' },
        { label: '6. Ventilera och kontrollera', text: 'Kolmonoxid är giftig och luktfri, så förbränning inomhus kräver ventilation och fungerande larm. Pannor och kaminer ska kontrolleras regelbundet.' },
      ],
      note: 'Fullständig förbränning av metan skrivs CH₄ + 2 O₂ → CO₂ + 2 H₂O. Vid syrebrist bildas CO i stället för CO₂, och kolmonoxid binder till hemoglobin mycket starkare än syre.',
    },
    model: {
      title: 'Modell: förbränning och energiinnehåll',
      formula: 'bränsle + O₂ → CO₂ + H₂O + energi',
      symbols: [
        { symbol: 'kolväte', meaning: 'bränsle av kol och väte, till exempel metan eller bensin' },
        { symbol: 'fullständig förbränning', meaning: 'tillräckligt syre, ger koldioxid och vatten' },
        { symbol: 'kolmonoxid', meaning: 'giftig gas som bildas vid syrebrist' },
        { symbol: 'energiinnehåll', meaning: 'hur mycket energi som frigörs per kilogram bränsle' },
      ],
      note: 'Fett har högre energi-innehåll per gram än kolhydrater, och bensin högre än ved. Skillnaden beror på hur många bindningar som kan omvandlas.',
    },
    misconceptions: [
      { myth: 'Ofullständig förbränning ger mer värme eftersom det bildas sot.', correction: 'Ofullständig förbränning ger mindre nyttig värme. Sot och kolmonoxid betyder att bränsle lämnat förbränningen utan att all energi tagits till vara.' },
      { myth: 'Kolmonoxid känns på lukten.', correction: 'Kolmonoxid är luktfri och giftig. Därför krävs kolmonoxidlarm i bostäder med förbränning inomhus.' },
      { myth: 'Allt som brinner bildar koldioxid.', correction: 'Vid syrebrist bildas kolmonoxid och sot i stället, och om bränslet innehåller svavel bildas även svaveldioxid.' },
      { myth: 'Vätgas är ett fossilt bränsle.', correction: 'Vätgas framställs ur vatten eller andra ämnen och är inte fossilt. Om elen vid framställningen kommer från förnybara källor blir den ett utsläppsfritt bränsle.' },
    ],

    pitfall: {
      myth: 'Att förbränning alltid ger koldioxid och att ett förnybart bränsle automatiskt är helt miljövänligt.',
      correction: 'Vid syrebrist bildas kolmonoxid i stället. Förnybara bränslen har också påverkan från odling, transport och tillverkning.' ,
    },
    inquiry: 'Jämför sotbildning när ett stearinljus brinner med fritt luftflöde och när det är instängt. Förklara skillnaden med tillgång på syre.',
    assessment: 'Du visar att du kan området när du kan skriva förbränningsformler och bedöma bränslens energi och utsläpp.',
  },

  'Kolets kretslopp och klimat': {
    figures: ['kolets-kretslopp'],
    intro: [
      'Kol finns i luften som koldioxid, i växter och djur, i marken och i fossila bränslen. Det cirkulerar ständigt mellan dessa reservoarer. Människan har ökat mängden kol i atmosfären genom att bränna fossila bränslen och avskoga.',
      'I det här kapitlet lär du dig hur kolets kretslopp fungerar, vad växthuseffekten är och varför koldioxidhalten påverkar klimatet.',
    ],
    parts: [
      {
        heading: 'Kolets väg genom naturen',
        paragraphs: [
          'Växterna tar upp koldioxid genom fotosyntesen och bygger socker. Djur får kol genom maten och avger koldioxid vid cellandning. Nedbrytare bryter ned döda organismer och frigör kol till luften eller lagrar det i marken som humus.' ,
          'En del kol lagras i sediment och blir med tiden olja, kol och naturgas. Den processen tar miljoner år, medan förbränningen frigör kolet på några sekunder. Därför rubbas balansen när fossila bränslen används.' ,
          'Tiden spelar stor roll i kretsloppet. Genom fotosyntes och andning omsätts kol inom timmar eller dygn, medan nedbrytning i mark kan ta år och bildning av fossila bränslen miljoner år. När människan bränner fossilt kol flyttas därför kol från ett mycket långsamt lager till ett snabbt, och balansen mellan lagren förskjuts. Det är den förskjutningen som gör att koldioxidhalten stiger trots att kretsloppet i sig är slutet.',
        ],
      },
      {
        heading: 'Växthuseffekten',
        paragraphs: [
          'Växthusgaser som koldioxid, metan och vattenånga släpper igenom solljus men fångar upp en del av den värme som strålar ut från jorden. Utan växthuseffekt skulle jordens medeltemperatur vara cirka 18 grader under noll, så effekten är nödvändig för livet.' ,
          'När halten av växthusgaser ökar fångas mer värme, och medeltemperaturen stiger. Det leder till smältande glaciärer, höjd havsnivå och mer extrema väderhändelser. Att skilja på den naturliga växthuseffekten och den förstärkta är avgörande för att förstå debatten.' ,
          'Växthusgaser skiljer sig åt i styrka och livslängd. Metan värmer ungefär tjugofem gånger mer per molekyl än koldioxid under hundra år men bryts ned snabbare, medan lustgas stannar länge och är mycket kraftfull. Vattenånga är den vanligaste växthusgasen och förstärker effekten när luften blir varmare. Därför räknas utsläpp om till koldioxidekvivalenter när olika gaser ska jämföras.',
        ],
      },
      {
        heading: 'Minska utsläppen',
        paragraphs: [
          'Utsläppen kan minskas genom att ersätta fossila bränslen med förnybar energi, effektivisera energianvändningen och bevara skogar som binder kol. Teknik för att fånga in och lagra koldioxid undersöks också men är ännu dyr.' ,
          'Kolets kretslopp visar att koldioxid inte försvinner när den släpps ut, utan stannar i atmosfären under lång tid. Därför har dagens utsläpp effekter långt fram i tiden, och varje minskning har betydelse för hur stora de blir.' ,
          'Utsläpp kan minskas på flera nivåer samtidigt. Teknik som solceller, värmepumpar och elfordon byter ut fossil energi, medan effektivare isolering och kortare transporter minskar behovet av energi. Att återställa skog och våtmark ökar upptaget av kol. Ingen enskild åtgärd räcker, och den samlade effekten beror på hur snabbt åtgärderna genomförs eftersom kolet stannar länge i atmosfären.',
        ],
      },
    ],
    concepts: [
      { term: 'kolets kretslopp', text: 'Kolens cirkulation mellan luft, växter, djur, mark och fossila bränslen.' },
      { term: 'växthuseffekt', text: 'När växthusgaser fångar värme som annars skulle stråla ut i rymden.' },
      { term: 'växthusgas', text: 'En gas som koldioxid eller metan som bidrar till växthuseffekten.' },
      { term: 'reservoar', text: 'En plats där kol lagras under lång tid, som atmosfären, haven eller marken.' },
      { term: 'koldioxidsänka', text: 'Något som tar upp och lagrar koldioxid, till exempel en skog eller ett hav.' },
    ],
    example: {
      title: 'Genomfört exempel: följ kolet i en skog',
      steps: [
        { label: '1. Fotosyntes', text: 'Träden tar upp koldioxid och bygger ved och blad.' },
        { label: '2. Konsumtion', text: 'Insekter och djur äter växtdelar och får kol.' },
        { label: '3. Andning', text: 'Djur och växter avger koldioxid vid cellandning.' },
        { label: '4. Nedbrytning', text: 'Nedfallna löv bryts ned och kolet hamnar i marken.' },
        { label: '5. Avverkning', text: 'Om skogen bränns frigörs kolet snabbt, medan en växande skog binder mer.' },
      ],
    },
    connections: [
      'Kolets kretslopp knyter ihop kemi, biologi och geografi och förklarar klimatfrågan ur ett ämnesperspektiv.' ,
      'Kapitlet förbereder arbetet med förnybar energi och hållbar utveckling.',
    ],
    summary: [
      'Kol cirkulerar mellan atmosfär, växter, djur, mark och fossila bränslen. Fossila bränslen frigör kol som varit bundet i miljoner år.' ,
      'Växthuseffekten är nödvändig, men ökade halter av växthusgaser förstärker den och höjer temperaturen. Utsläpp kan minskas med förnybar energi och bevarad skog.' ,
    ],
    exam: [
      'Kunna beskriva kolets kretslopp i fyra steg.',
      'Kunna förklara skillnaden mellan bundet och frigjort kol.',
      'Kunna förklara vad växthuseffekten är.',
      'Kunna skilja på naturlig och förstärkt växthuseffekt.',
      'Kunna ge tre åtgärder som minskar koldioxidutsläpp.',
      'Kunna resonera om varför utsläpp påverkar länge.' ,
    ],
    process: {
      title: 'Följ en kolatom genom kretsloppet',
      steps: [
        { label: '1. Koldioxid tas upp', text: 'En växt tar upp koldioxid från luften genom klyvöppningarna. Kolen finns nu som gas i bladets inre och är på väg in i fotosyntesen.' },
        { label: '2. Fotosyntesen bygger socker', text: 'Med energi från ljus binds kolet in i glukos. Kolet har gått från oorganisk gas till organisk förening och lagras som stärkelse eller cellulosa.' },
        { label: '3. Kolet förs vidare i näringskedjan', text: 'En växtätare äter växten och använder kolet i sin ämnesomsättning. Varje steg i näringskedjan för vidare kol, och en del lämnar kroppen som koldioxid vid andning.' },
        { label: '4. Andning frigör kolet', text: 'I cellandningen bryts socker ned och kol blir koldioxid igen. Växter, djur och mikroorganismer andas hela tiden, så kolet cirkulerar snabbt genom levande organismer.' },
        { label: '5. Kol lagras i mark och hav', text: 'Döda växtdelar bryts ned långsamt och kolet hamnar i marken. Haven tar upp stora mängder koldioxid, och skal och sediment lagrar kol under lång tid.' },
        { label: '6. Människan påskyndar flödet', text: 'Förbränning av fossila bränslen för tillbaka kol till luften som varit lagrat i miljoner år. Därför ökar koldioxidhalten snabbare än kretsloppet hinner ta upp.' },
      ],
      note: 'Kolets kretslopp är ett kretslopp av grundämnet kol, inte av energi. Energin kommer hela tiden från solen och lämnar systemet som värme.',
    },
    model: {
      title: 'Modell: kolets flöden',
      formula: 'fotosyntes: CO₂ → socker | andning och förbränning: kol → CO₂',
      symbols: [
        { symbol: 'CO₂', meaning: 'koldioxid, kolet i luften och löst i vatten' },
        { symbol: 'fotosyntes', meaning: 'process som binder kol i socker med hjälp av ljus' },
        { symbol: 'cellandning', meaning: 'process som frigör kol som koldioxid och ger energi' },
        { symbol: 'kolsänka', meaning: 'plats som lagrar kol, till exempel skog, mark eller hav' },
      ],
      note: 'Ett kilogram torr ved innehåller ungefär ett halvt kilogram kol. När veden brinner blir kolet koldioxid igen, och kolet har bara bytt plats.',
    },
    misconceptions: [
      { myth: 'Växter andas inte, de fotosyntetiserar bara.', correction: 'Växter fotosyntetiserar i ljuset men andas hela dygnet. På natten avger de koldioxid eftersom fotosyntesen då står still.' },
      { myth: 'Koldioxid är dåligt och ska bort helt.', correction: 'Koldioxid behövs för fotosyntesen och ingår i kretsloppet. Problemet är att halten ökar snabbare än kretsloppet hinner hantera.' },
      { myth: 'Kol försvinner när något brinner.', correction: 'Kolet omvandlas till koldioxid och finns kvar i luften. Inga atomer försvinner, de byter bara kemisk förening.' },
      { myth: 'Skog planterad i dag kompenserar utsläpp direkt.', correction: 'Ett träd binder kol först när det växer, och effekten kommer över decennier. Utsläppen sker nu, medan upptaget är långsamt.' },
    ],

    pitfall: {
      myth: 'Att växthuseffekten är skadlig i sig och att koldioxid bara kommer från bilar.',
      correction: 'Växthuseffekten är livsnödvändig, det är den förstärkta effekten som är problemet. Koldioxid frigörs också vid uppvärmning, industri och markanvändning.' ,
    },
    inquiry: 'Rita kolets kretslopp och sätt ut mänskliga aktiviteter som påverkar flödena. Diskutera vilka åtgärder som påverkar flest pilar.',
    assessment: 'Du visar att du kan området när du kan beskriva kolets kretslopp, förklara växthuseffekten och resonera om utsläppsminskningar.',
  },

  'Vattnets kemi och vattenrening': {
    figures: ['filtrering'],
    intro: [
      'Vatten är ett ovanligt ämne. Det löser många ämnen, har hög kokpunkt och är lättare i fast form än i flytande. Därför är det avgörande för liv och för kemiska processer. Rent vatten är en förutsättning för hälsa, men naturligt vatten innehåller alltid lösta ämnen.' ,
      'I det här kapitlet lär du dig varför vatten löser salter, hur hårt vatten bildas och hur dricksvatten renas.' ,
    ],
    parts: [
      {
        heading: 'Vatten som lösningsmedel',
        paragraphs: [
          'Vattenmolekylen är polär: syreatomen drar elektronerna till sig och blir svagt negativ, medan vätedelarna blir svagt positiva. Därför kan vatten omge joner och dra dem från kristallen så att saltet löses upp. Ämnen som inte är polära, som fett, löses inte i vatten.' ,
          'Vattnets vätebindningar ger hög kokpunkt och stor värmekapacitet, vilket gör att vatten kan lagra mycket värme. Det jämnar ut temperaturer i naturen och i kroppen, och det förklarar varför kustklimat är mildare än inlandsklimat.' ,
          'Vatten löser många salter och sockerarter men inte fett, vilket beror på molekylens laddningsfördelning. Vattenmolekylerna omger jonerna med sin negativa sida mot positiva joner och sin positiva sida mot negativa, och på så sätt dras de loss ur gittret. Fettmolekyler saknar laddning och dras inte till vattnet, vilket är förklaringen till att olja och vatten skiktar sig i stället för att blandas.',
        ],
      },
      {
        heading: 'Hårt vatten och mineraler',
        paragraphs: [
          'Vatten som passerar kalksten löser upp kalcium- och magnesiumjoner och blir hårt. Hårt vatten ger mindre lödder med tvål och kan bilda kalkavlagringar i kaffebryggare och rör. I hushållet kan avkalkning behövas, och i industrin kan hårt vatten störa processer.' ,
          'Mineralerna i vatten är inte bara ett problem: kalcium och magnesium är viktiga näringsämnen. Därför handlar vattenkvalitet om balans mellan nyttiga mineraler och ämnen som kan skada, som tungmetaller och bakterier.' ,
          'Graden av hårdhet anges ofta i tyska hårdhetsgrader, där ett högt värde betyder mycket kalcium och magnesium. När hårt vatten värms fälls kalciumkarbonat ut som kalk och bildar beläggningar i vattenkokare och rör. I tvättmaskinen förbrukas mer tvättmedel eftersom medlet först binds till mineralerna. Avhärdning med jonbytarfilter byter ut kalciumjonerna mot natriumjoner och minskar problemet.',
        ],
      },
      {
        heading: 'Rening av dricksvatten',
        paragraphs: [
          'Dricksvatten renas i flera steg. Först avlägsnas stora partiklar genom silning och sedimentering, sedan tillsätts fällningsmedel som binder små partiklar. Därefter filtreras vattnet genom sand, och till sist desinficeras det med till exempel klor eller UV-ljus.' ,
          'Avloppsvatten renas mekaniskt, biologiskt och kemiskt. I det biologiska steget bryter bakterier ned organiskt material, och i det kemiska steget fälls fosfor ut. Utan rening skulle näringsämnen och smittämnen hamna i sjöar och hav och skada både miljö och hälsa.' ,
          'Råvattnet kan komma från sjöar, älvar eller grundvatten och kvaliteten varierar med årstid och nederbörd. Kraftigt regn kan grumla vattnet och öka mängden organiskt material, vilket kräver mer fällningsmedel. Grundvatten är oftast renare och behöver mindre behandling, men kan i stället innehålla radon eller höga halter av järn och mangan. Därför anpassas reningen efter vilken källa som används.',
        ],
      },
    ],
    concepts: [
      { term: 'polär molekyl', text: 'En molekyl med laddade delar, som vatten, vilket gör att den kan lösa joner.' },
      { term: 'vätebindning', text: 'En stark attraktion mellan vattenmolekyler som ger hög kokpunkt och stor värmekapacitet.' },
      { term: 'hårt vatten', text: 'Vatten med höga halter av kalcium- och magnesiumjoner som bildar kalkavlagringar.' },
      { term: 'fällningsmedel', text: 'Ett ämne som binder små partiklar till större som kan avskiljas.' },
      { term: 'desinficering', text: 'Att döda smittämnen med till exempel klor eller UV-ljus.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök hårt vatten',
      steps: [
        { label: '1. Samla prover', text: 'Ta kranvatten från två platser och destillerat vatten.' },
        { label: '2. Tillsätt tvål', text: 'Skaka lika mycket tvål i varje prov.' },
        { label: '3. Jämför lödder', text: 'Provet med mycket mineraler ger mindre lödder.' },
        { label: '4. Koka', text: 'Koka proverna och se om kalkavlagring bildas.' },
        { label: '5. Slutsats', text: 'Mer mineraler ger hårdare vatten och mer kalkavlagring.' },
      ],
    },
    connections: [
      'Vattnets kemi knyter ihop bindningar, löslighet och miljöteknik och förklarar varför vatten är livets lösningsmedel.' ,
      'Kapitlet förbereder arbetet med vattenkvalitet och hållbar resursanvändning.',
    ],
    summary: [
      'Vatten är en polär molekyl som löser joner och har hög kokpunkt tack vare vätebindningar. Hårt vatten innehåller mycket kalcium och magnesium.' ,
      'Dricksvatten renas genom silning, fällning, filtrering och desinficering, och avloppsvatten renas i flera steg för att skydda miljön.' ,
    ],
    exam: [
      'Kunna förklara varför vatten löser salt men inte fett.',
      'Kunna förklara vad vätebindningar betyder för vattnets egenskaper.',
      'Kunna förklara vad hårt vatten är och hur det märks.',
      'Kunna beskriva fyra steg i rening av dricksvatten.' ,
      'Kunna förklara varför avloppsvatten måste renas.',
      'Kunna resonera om mineralernas nytta och risker i vatten.' ,
    ],
    process: {
      title: 'Rena dricksvatten i fyra steg',
      steps: [
        { label: '1. Sila bort det grova', text: 'Vattnet passerar genom ett galler där grenar, löv och större föremål stannar. Det skyddar pumpar och senare steg i reningen.' },
        { label: '2. Fäll ut och sedimentera', text: 'Ett fällningsmedel tillsätts så att små partiklar klumpar ihop sig. Klumparna sjunker till botten som slam och avlägsnas.' },
        { label: '3. Filtrera genom sand', text: 'Vattnet rinner genom lager av grus och sand. Kvarvarande partiklar fastnar mellan sandkornen, och vattnet blir klart.' },
        { label: '4. Desinficera', text: 'Vattnet behandlas med klor, ozon eller ultraviolett ljus för att döda bakterier och virus. Det steget är avgörande för att vattnet ska vara drickbart.' },
        { label: '5. Kontrollera kvaliteten', text: 'Prover tas regelbundet och analyseras för bakterier, metaller och näringsämnen. Värdena jämförs med gränsvärden innan vattnet släpps ut på nätet.' },
        { label: '6. Leda ut vattnet', text: 'Det renade vattnet pumpas ut i ledningsnätet under tryck. Trycket ska hålla föroreningar borta och se till att vatten når alla hushåll.' },
      ],
      note: 'Vattenverkets steg kombinerar mekanisk, kemisk och biologisk rening. Att bara filtrera räcker inte, eftersom bakterier är för små för att fastna i sanden.',
    },
    model: {
      title: 'Modell: vattnets väg',
      formula: 'sil → fällning → sandfilter → desinfektion → analys',
      symbols: [
        { symbol: 'lösning', meaning: 'blandning där ämnet är fördelat jämnt på molekylnivå' },
        { symbol: 'suspension', meaning: 'grövre blandning där partiklar svävar och kan sedimentera' },
        { symbol: 'filtrering', meaning: 'metod som skiljer fasta partiklar från vätska' },
        { symbol: 'desinfektion', meaning: 'behandling som dödar mikroorganismer' },
      ],
      note: 'Hårt vatten innehåller mycket kalcium- och magnesiumjoner och bildar kalk i ledningar. Hårdheten påverkar tvättmedel och kan ge avlagringar i varmvattenberedare.',
    },
    misconceptions: [
      { myth: 'Kokt vatten blir helt rent.', correction: 'Kokning dödar mikroorganismer men tar inte bort metaller, salter eller kemikalier. Lösliga ämnen finns kvar efter kokning.' },
      { myth: 'Flaskvatten är alltid renare än kranvatten.', correction: 'Svenskt kranvatten kontrolleras hårt och är ofta av mycket hög kvalitet. Flaskvatten kan dessutom vara dyrare och ge mer plastavfall.' },
      { myth: 'Filtrering tar bort alla föroreningar.', correction: 'Filtrering tar bort partiklar men inte lösta ämnen eller mikroorganismer. Därför behövs både kemisk fällning och desinfektion.' },
      { myth: 'Hårt vatten är farligt att dricka.', correction: 'Hårt vatten är normalt ofarligt och bidrar till intaget av kalcium och magnesium. Problemet är i stället kalkavlagringar i apparater.' },
    ],

    pitfall: {
      myth: 'Att rent vatten är helt fritt från ämnen och att hårt vatten är farligt att dricka.',
      correction: 'Naturligt vatten innehåller alltid lösta ämnen, och hårt vatten är normalt ofarligt men kan ge kalkavlagringar.' ,
    },
    inquiry: 'Jämför lödder och kalkavlagring i kranvatten, kokt kranvatten och destillerat vatten. Förklara skillnaderna med mineralhalt.',
    assessment: 'Du visar att du kan området när du kan förklara vattnets egenskaper, hårt vatten och hur dricksvatten renas.',
  },

  'Organiska föreningar – kolhydrater, fetter och proteiner': {
    figures: ['naringsamnen'],
    intro: [
      'Organiska föreningar bygger på kolkedjor. Kol kan binda till fyra andra atomer och bilda långa kedjor och ringar, vilket ger miljontals möjliga föreningar. Kolhydrater, fetter och proteiner är de viktigaste i mat och i levande organismer.' ,
      'I det här kapitlet lär du dig känna igen dessa ämnesgrupper, förklara deras uppgifter och testa dem i laboratoriet.' ,
    ],
    parts: [
      {
        heading: 'Kolhydrater',
        paragraphs: [
          'Kolhydrater består av kol, väte och syre och delas in i sockerarter, stärkelse och cellulosa. Glukos är en enkel sockerart som cellerna använder som energikälla. Stärkelse är en lång kedja av glukos och finns i potatis, ris och bröd.' ,
          'Cellulosa bygger växternas cellväggar och är också en kolhydrat, men människan kan inte smälta den. Den fungerar ändå som fiber som hjälper tarmen. Att stärkelse och cellulosa består av samma socker men har olika bindningar visar hur viktig strukturen är.' ,
          'Kolhydrater delas in efter hur stora molekylerna är. Enkla sockerarter som glukos och fruktos tas snabbt upp i blodet, medan stärkelse måste brytas ned först och därför ger en långsammare ökning av blodsockret. Fibrer är kolhydrater som kroppen inte kan bryta ned, men de håller tarmarna igång och bromsar upptaget av socker. Sammansättningen avgör alltså hur livsmedlet påverkar kroppen, inte bara mängden kolhydrat.',
        ],
      },
      {
        heading: 'Fetter och proteiner',
        paragraphs: [
          'Fetter består av glycerol och fettsyror och ger mycket energi per gram. Mättade fetter har raka kedjor och är fasta i rumstemperatur, medan omättade fetter har böjda kedjor och är flytande, som olja. Fett behövs för cellmembran och för att ta upp vitaminer.' ,
          'Proteiner är byggda av aminosyror i långa kedjor och veckas till bestämda former. Formen bestämmer funktionen, och därför kan ett protein sluta fungera om det värms eller får fel pH. Proteiner bygger vävnad, fungerar som enzymer och transporterar ämnen i blodet.' ,
          'Fetter består av fettsyror bundna till glycerol, och skillnaden mellan mättat och omättat fett sitter i fettsyrornas bindningar. Mättade fettsyror har raka kedjor och är fasta i rumstemperatur, medan omättade har böjda kedjor och är flytande. Proteiner byggs av tjugo olika aminosyror, och ordningen avgör proteinets form och funktion. Även små ändringar i ordningen kan göra att proteinet inte fungerar, som vid vissa ärftliga sjukdomar.',
        ],
      },
      {
        heading: 'Påvisa ämnena i mat',
        paragraphs: [
          'Stärkelse påvisas med jodlösning, som ger blåsvart färg. Socker påvisas med Fehlings vätska som ger röd fällning vid uppvärmning. Protein påvisas med biuretreaktion, som ger violett färg, och fett kan visas med fettfläck på papper.' ,
          'Dessa tester är kvalitativa: de visar om ämnet finns, inte hur mycket. För att mäta mängder krävs andra metoder. Ändå är enkla tester viktiga i skolan eftersom de kopplar kemin till maten vi äter och visar hur analysmetoder fungerar.' ,
          'Påvisningsprov används både i skolan och i livsmedelskontrollen. I laboratorier används ofta mer känsliga metoder, som spektroskopi eller kromatografi, eftersom de kan mäta mycket små mängder och skilja närbesläktade ämnen åt. Enkla färgprov är ändå värdefulla eftersom de visar principen: ett ämne reagerar med ett reagens och ger ett synligt utslag som kan kopplas till en bestämd förening.',
        ],
      },
    ],
    concepts: [
      { term: 'organisk förening', text: 'En förening som bygger på kol, ofta med väte och syre, som socker, fett och protein.' },
      { term: 'kolhydrat', text: 'En förening av kol, väte och syre som socker, stärkelse eller cellulosa och som ger energi.' },
      { term: 'protein', text: 'En lång kedja av aminosyror som bygger vävnad och fungerar som enzymer.' },
      { term: 'fettsyra', text: 'Byggsten i fett, mättad eller omättad beroende på bindningarna i kedjan.' },
      { term: 'jodprov', text: 'Ett test där jodlösning ger blåsvart färg vid stärkelse.' },
    ],
    example: {
      title: 'Genomfört exempel: testa tre livsmedel',
      steps: [
        { label: '1. Välj prover', text: 'Potatis, äggvita och matolja.' },
        { label: '2. Testa stärkelse', text: 'Lägg en droppe jodlösning på varje prov.' },
        { label: '3. Testa protein', text: 'Tillsätt biuretreagens och jämför färgen.' },
        { label: '4. Testa fett', text: 'Tryck varje prov mot papper och håll mot ljuset.' },
        { label: '5. Slutsats', text: 'Potatis innehåller stärkelse, äggvita protein och olja fett, vilket testerna visar.' },
      ],
    },
    connections: [
      'Organiska föreningar knyter ihop kemi med biologi och näringslära och förklarar varför matens sammansättning spelar roll.' ,
      'Kapitlet förbereder arbetet med cellandning och ämnesomsättning i åk 7–9.' ,
    ],
    summary: [
      'Kolhydrater, fetter och proteiner är organiska föreningar med olika uppgifter: energi, lagring och byggmaterial. Strukturen bestämmer egenskaperna.' ,
      'Stärkelse, socker, protein och fett kan påvisas med enkla kemiska tester, som visar förekomst men inte mängd.' ,
    ],
    exam: [
      'Kunna förklara varför kol kan bilda så många föreningar.' ,
      'Kunna skilja på socker, stärkelse och cellulosa.' ,
      'Kunna förklara skillnaden mellan mättat och omättat fett.' ,
      'Kunna förklara varför proteinets form är viktig.' ,
      'Kunna beskriva hur stärkelse och protein påvisas.' ,
      'Kunna ange vilka uppgifter näringsämnena har i kroppen.' ,
    ],
    process: {
      title: 'Påvisa näringsämnen i mat',
      steps: [
        { label: '1. Mosa provet', text: 'Dela matprovet i små bitar och lägg det i en ren behållare. För fast mat kan en mortel behövas, och för vätskor räcker en pipett.' },
        { label: '2. Testa stärkelse', text: 'Tillsätt några droppar jodlösning. Om provet innehåller stärkelse blir det blåsvart, medan det annars behåller jodens bruna färg.' },
        { label: '3. Testa socker', text: 'Blanda provet med Fehlings lösning och värm försiktigt i vattenbad. Socker ger en färgförändring mot tegelrött, medan stärkelse inte ger samma utslag.' },
        { label: '4. Testa protein', text: 'Tillsätt biuretmedel. Protein ger en violett färg, eftersom ämnet reagerar med peptidbindningarna i proteinet.' },
        { label: '5. Testa fett', text: 'Gnid en droppe av provet på papper eller använd sudanrött färg. Fett ger en genomskinlig fläck som inte torkar bort, och med sudanrött blir fläcken röd.' },
        { label: '6. Jämför med kontroller', text: 'Testa också kända ämnen som potatis, äggvita och matolja. Utan kontroller går det inte att avgöra om ett utslag beror på provet eller på reagensen.' },
      ],
      note: 'Ett positivt utslag visar att ämnet finns i provet, inte hur mycket. För att bestämma mängden krävs kvantitativa metoder.',
    },
    model: {
      title: 'Modell: näringsämnen och påvisning',
      formula: 'stärkelse + jod → blåsvart | protein + biuret → violett',
      symbols: [
        { symbol: 'kolhydrat', meaning: 'socker och stärkelse, kroppens snabba energikälla' },
        { symbol: 'protein', meaning: 'ämne av aminosyror, bygger upp kroppens vävnader' },
        { symbol: 'fett', meaning: 'energität ämne som även isolerar och bygger cellmembran' },
        { symbol: 'kontrollprov', meaning: 'prov med känt innehåll som visar hur ett positivt utslag ser ut' },
      ],
      note: 'Vid nedbrytningen i kroppen blir kolhydrater till glukos, proteiner till aminosyror och fetter till fettsyror och glycerol. Först då kan ämnena tas upp i blodet.',
    },
    misconceptions: [
      { myth: 'Fett är alltid skadligt.', correction: 'Fett behövs för cellmembran, hormonbildning och upptag av vitaminer. Det är mängden och typen av fett som spelar roll.' },
      { myth: 'Ett starkt färgutslag visar hur mycket av ämnet som finns.', correction: 'Enkla påvisningsmetoder visar bara om ämnet finns. För att mäta mängden krävs andra, kvantitativa metoder.' },
      { myth: 'Protein finns bara i animaliska livsmedel.', correction: 'Bönor, linser, tofu och quinoa innehåller också protein. Växtbaserat protein täcker behovet om kosten är varierad.' },
      { myth: 'Alla kolhydrater är socker.', correction: 'Stärkelse och fibrer är också kolhydrater. Fibrer tas inte upp som energi men är viktiga för tarmarna.' },
    ],

    pitfall: {
      myth: 'Att fett alltid är skadligt och att cellulosa är onyttigt eftersom vi inte kan smälta det.' ,
      correction: 'Fett behövs för cellmembran och vitaminupptag, och cellulosa är viktig som fiber även om den inte ger energi.' ,
    },
    inquiry: 'Testa fem livsmedel med jod-, biuret- och fettfläckstest. Gör en tabell och jämför med näringsdeklarationen på förpackningen.' ,
    assessment: 'Du visar att du kan området när du kan beskriva de organiska ämnesgrupperna och påvisa dem med tester.' ,
  },

  'Blandningar, koncentration och löslighet': {
    figures: ['losning'],
    intro: [
      'En lösning består av ett lösningsmedel och ett löst ämne. Hur mycket som kan lösas beror på ämnets löslighet, temperaturen och trycket. Koncentration anger hur mycket löst ämne det finns i en viss volym.' ,
      'I det här kapitlet lär du dig räkna på koncentration, förklara mättnad och varför löslighet är viktig i kroppen och i miljön.' ,
    ],
    parts: [
      {
        heading: 'Löslighet och mättnad',
        paragraphs: [
          'Löslighet är den mängd ämne som kan lösas i en viss mängd lösningsmedel vid en given temperatur. När ingen mer substans kan lösas är lösningen mättad, och överskottet blir kvar som fast ämne eller fällning.' ,
          'För de flesta fasta ämnen ökar lösligheten med temperaturen, medan gasers löslighet minskar när vattnet blir varmare. Därför kan varmt vatten lösa mer socker, och därför försvinner kolsyran snabbare ur en varm dryck.' ,
          'Lösligheten anges ofta som antal gram ämne per hundra gram vatten vid en bestämd temperatur. För de flesta fasta salter ökar lösligheten när vattnet blir varmare, och därför kan en lösning som är mättad i rumstemperatur lösa mer när den värms. Vid avsvalning blir lösningen övermättad och ämnet kan kristallisera ut. Den principen används vid framställning av stora kristaller, till exempel sockerbitar och saltkristaller.',
        ],
      },
      {
        heading: 'Koncentration och spädning',
        paragraphs: [
          'Koncentration anges ofta i gram per liter eller i mol per liter. En lösning med 20 g salt i 2 liter vatten har koncentrationen 10 g/l. Vid spädning ökar volymen men mängden löst ämne är densamma, så koncentrationen sjunker.' ,
          'Koncentrationen påverkar reaktionshastighet, smak och biologiska effekter. Ett läkemedel kan vara verksamt i rätt dos men skadligt i för hög koncentration. Därför är noggrann mätning viktig i laboratoriet, och mätglas används i stället för att gissa.' ,
          'Koncentration kan anges på flera sätt beroende på sammanhang. I vardagen används ofta procent, i laboratoriet gram per liter eller mol per liter, och i luftmätningar miljondelar. En och samma lösning kan alltså beskrivas med olika tal utan att innehållet ändras. När en lösning späds är det viktigt att blanda ordentligt, annars är koncentrationen inte jämn i hela volymen och mätningen blir missvisande.',
        ],
      },
      {
        heading: 'Löslighet i kropp och miljö',
        paragraphs: [
          'Kroppen är beroende av att ämnen löser sig i blodet och i cellvätskan. Syre löses i blodet och binds till hemoglobin, och näringsämnen transporteras lösta. Njuren reglerar koncentrationen av salter så att balansen hålls.' ,
          'I miljön påverkar löslighet hur föroreningar sprids. Ämnen som löses lätt transporteras långt med vatten, medan fettlösliga ämnen kan lagras i organismer. Därför bedöms kemikalier både efter löslighet och efter hur de bryts ned.' ,
          'Kroppens vätskor fungerar som lösningar där ämnen måste vara lösta för att kunna transporteras. Medicin utformas därför så att den löses upp i magsäcken eller tas upp genom tarmväggen. I miljön avgör lösligheten hur ett ämne sprids: lättlösliga ämnen följer med grundvattnet, medan svårlösliga stannar i marken. Fetter och miljögifter som är fettlösliga kan i stället lagras i vävnader och ansamlas i näringskedjan.',
        ],
      },
    ],
    concepts: [
      { term: 'lösning', text: 'En blandning där ett ämne är löst i ett lösningsmedel och fördelat jämnt.' },
      { term: 'löslighet', text: 'Den mängd ämne som kan lösas i en viss mängd lösningsmedel vid en given temperatur.' },
      { term: 'mättad lösning', text: 'En lösning där inget mer av ämnet kan lösas vid den aktuella temperaturen.' },
      { term: 'koncentration', text: 'Hur mycket löst ämne det finns per volym lösning, till exempel gram per liter.' },
      { term: 'spädning', text: 'Att tillsätta lösningsmedel så att koncentrationen av det lösta ämnet sjunker.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna koncentration',
      steps: [
        { label: '1. Väg', text: 'Väg upp 25 g socker.' },
        { label: '2. Lös', text: 'Lös sockret i vatten och fyll till 500 ml.' },
        { label: '3. Räkna', text: 'Koncentration = 25 g / 0,5 l = 50 g/l.' },
        { label: '4. Späd', text: 'Ta 100 ml av lösningen och späd till 200 ml.' },
        { label: '5. Ny koncentration', text: 'Mängden socker halveras per volym, alltså 25 g/l.' },
      ],
    },
    connections: [
      'Löslighet och koncentration knyter ihop blandningar, syror och näringslära och är grunden för laborativt arbete.' ,
      'Kapitlet förbereder beräkningar med mol och koncentration i åk 8–9.' ,
    ],
    summary: [
      'Löslighet anger hur mycket som kan lösas vid en viss temperatur, och en mättad lösning kan inte ta upp mer. Koncentration anger mängd löst ämne per volym.' ,
      'Vid spädning sjunker koncentrationen medan mängden löst ämne är oförändrad. Löslighet styr spridning i kropp och miljö.' ,
    ],
    exam: [
      'Kunna förklara vad löslighet och mättnad innebär.' ,
      'Kunna förklara varför socker löses lättare i varmt vatten.' ,
      'Kunna beräkna koncentration i gram per liter.' ,
      'Kunna förklara vad som händer vid spädning.' ,
      'Kunna ge exempel på lösningars betydelse i kroppen.' ,
      'Kunna resonera om hur löslighet påverkar spridning av föroreningar.' ,
    ],
    process: {
      title: 'Bestäm löslighet och räkna på spädning',
      steps: [
        { label: '1. Väg upp fast ämne', text: 'Väg en bestämd mängd av ämnet, till exempel 36 gram salt, på en våg. Massan behövs för att kunna beräkna hur mycket som löses i en viss volym vatten.' },
        { label: '2. Tillsätt vatten i portioner', text: 'Häll vattnet i en bägare och tillsätt ämnet under omrörning. Rör tills inget mer löses upp och det finns fast ämne kvar på botten.' },
        { label: '3. Läs av mättnaden', text: 'När fast ämne ligger kvar och inte försvinner vid omrörning är lösningen mättad. Då har löslighetsgränsen nåtts vid den aktuella temperaturen.' },
        { label: '4. Byt temperatur', text: 'Värm lösningen och rör igen. De flesta fasta ämnen löses bättre i varmt vatten, medan gaser tvärtom löses sämre när temperaturen stiger.' },
        { label: '5. Räkna koncentrationen', text: 'Dela massan löst ämne med volymen lösning. 36 gram salt i 1 liter vatten ger 36 gram per liter, vilket är samma som 3,6 procent.' },
        { label: '6. Späd och jämför', text: 'Ta 100 milliliter av lösningen och fyll på till 1 liter. Volymen ökar tio gånger, så koncentrationen blir en tiondel, alltså 3,6 gram per liter.' },
      ],
      note: 'Koncentration anges ofta i gram per liter eller i mol per liter. Massan av det lösta ämnet ändras inte vid spädning, bara volymen och därmed koncentrationen.',
    },
    model: {
      title: 'Modell: koncentration och spädning',
      formula: 'koncentration = massa löst ämne / volym lösning | c₁ · V₁ = c₂ · V₂',
      symbols: [
        { symbol: 'c', meaning: 'koncentration, till exempel gram per liter' },
        { symbol: 'V', meaning: 'volym lösning i liter' },
        { symbol: 'mättad lösning', meaning: 'lösning som inte kan lösa mer av ämnet vid given temperatur' },
        { symbol: 'löslighet', meaning: 'största massa som kan lösas i en viss volym vid en viss temperatur' },
      ],
      note: 'Exempel: 200 milliliter av en lösning med 20 gram per liter späds till 1 liter. Då är c₁ = 20 g/l, V₁ = 0,2 l och V₂ = 1 l, vilket ger c₂ = 4 g/l.',
    },
    misconceptions: [
      { myth: 'Mer vatten gör att det lösta ämnet försvinner.', correction: 'Mängden löst ämne är densamma, men volymen ökar. Därför sjunker koncentrationen även om massan är oförändrad.' },
      { myth: 'En lösning kan alltid lösa mer ämne.', correction: 'När lösningen är mättad går det inte att lösa mer vid samma temperatur. Överskottet ligger kvar som fast ämne.' },
      { myth: 'Gaser löses bättre i varmt vatten.', correction: 'Gaser löses sämre vid högre temperatur, vilket är skälet till att kolsyrat vatten skummar när det blir varmt.' },
      { myth: 'Koncentration och mängd är samma sak.', correction: 'Koncentration är mängd per volym. En liter svag lösning kan innehålla mer ämne än en deciliter stark lösning.' },
    ],

    pitfall: {
      myth: 'Att allt löses bättre i varmt vatten och att koncentrationen är densamma som mängden löst ämne.' ,
      correction: 'Gaser löses sämre i varmt vatten. Koncentrationen beror på mängden i förhållande till volymen, inte på mängden ensam.' ,
    },
    inquiry: 'Mät hur mycket socker som kan lösas i 100 ml vatten vid rumstemperatur och vid 60 grader. Rita en tabell och förklara skillnaden.' ,
    assessment: 'Du visar att du kan området när du kan förklara löslighet, beräkna koncentration och resonera om spädningens effekter.' ,
  },

  'Kemiska analysmetoder': {
    figures: ['analysmetoder'],
    intro: [
      'Kemister behöver ta reda på vilka ämnen som finns i ett prov och hur mycket det finns. För det används analysmetoder, från enkla indikatorpapper till avancerade instrument. Metoderna bygger på att olika ämnen har olika egenskaper.' ,
      'I det här kapitlet lär du dig skillnaden mellan kvalitativ och kvantitativ analys och hur några vanliga metoder fungerar.' ,
    ],
    parts: [
      {
        heading: 'Kvalitativa metoder',
        paragraphs: [
          'Kvalitativ analys svarar på frågan vilka ämnen som finns. Indikatorpapper visar pH, jodlösning visar stärkelse och en flamtest kan visa vilken metall som finns i ett salt genom färgen på lågan. Färg och fällning är vanliga tecken att tolka.' ,
          'En utmaning är att andra ämnen kan störa analysen. Därför används kontrollprover och ibland flera metoder för att bekräfta resultatet. Ett enda tecken är sällan tillräckligt för att säkert bestämma ett ämne.' ,
          'Kvalitativa analyser bygger ofta på att ett ämne ger en karaktäristisk reaktion. En fällning med bestämd färg, en gas som bildas eller en lågans färg kan visa vilket grundämne provet innehåller. Lågprov är ett klassiskt exempel där metalljoner ger olika färger i lågan. Metoderna är snabba och enkla men kräver jämförelse med kända prover, eftersom flera ämnen kan ge liknande utslag.',
        ],
      },
      {
        heading: 'Kvantitativa metoder',
        paragraphs: [
          'Kvantitativ analys svarar på hur mycket som finns. Vid titrering tillsätts en lösning med känd koncentration droppvis tills reaktionen är klar, och volymen som gick åt ger mängden. Metoden används för att bestämma syra- och bashalter.' ,
          'Spektrofotometri mäter hur mycket ljus en lösning absorberar och kan därmed bestämma koncentrationen av färgade ämnen. Kromatografi separerar ämnen som rör sig olika snabbt genom en stationär fas, vilket används för att analysera allt från bläck till läkemedel.' ,
          'Vid titrering mäts volymen av en lösning med känd koncentration som behövs för att reagera fullständigt med provet. En byrett ger noggrann volymmätning, och en indikator visar när reaktionen är klar. Utifrån volymen och reaktionsformeln kan mängden av det undersökta ämnet beräknas. Andra kvantitativa metoder är vägning före och efter en reaktion samt mätning av gasvolym som bildas.',
        ],
      },
      {
        heading: 'Säkerhet och tillförlitlighet',
        paragraphs: [
          'All analys kräver noggrannhet: rena kärl, kalibrerade instrument och dokumentation. Systematiska fel ger resultat som avviker åt samma håll, medan slumpmässiga fel varierar. Genom att upprepa mätningar kan man bedöma osäkerheten.' ,
          'Vid arbete med kemikalier krävs skyddsglasögon, handskar vid behov och kunskap om riskerna. Resultaten måste också tolkas kritiskt: ett prov som tagits fel säger inget om helheten. Därför är både metod och provtagning avgörande för tillförlitligheten.' ,
          'Säkerheten i laboratoriet bygger på rutiner som skyddsglasögon, dragskåp och kännedom om var nödduschen finns. Riskbedömningen ska göras innan arbetet börjar och omfatta både ämnenas egenskaper och mängderna som används. Tillförlitligheten handlar om att resultatet ska kunna upprepas av någon annan med samma metod. Därför dokumenteras utrustning, temperatur och mängder noggrant, och avvikelser noteras i protokollet.',
        ],
      },
    ],
    concepts: [
      { term: 'kvalitativ analys', text: 'En analys som bestämmer vilka ämnen som finns i ett prov.' },
      { term: 'kvantitativ analys', text: 'En analys som bestämmer hur mycket av ett ämne som finns i ett prov.' },
      { term: 'titrering', text: 'En metod där en lösning med känd koncentration tillsätts tills reaktionen är fullständig.' },
      { term: 'kromatografi', text: 'En metod som separerar ämnen genom att de rör sig olika snabbt genom en fas.' },
      { term: 'mätfel', text: 'Avvikelse mellan uppmätt och sant värde, systematiskt eller slumpmässigt.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök ett vattenprov',
      steps: [
        { label: '1. Mät pH', text: 'Doppa indikatorpapper och jämför med skalan.' },
        { label: '2. Testa mineraler', text: 'Tillsätt ett fällningsmedel och se om det bildas grumlighet.' },
        { label: '3. Filtrera', text: 'Filtrera fällningen och väg den om mängden ska bestämmas.' },
        { label: '4. Upprepa', text: 'Gör om mätningarna tre gånger för att se variationen.' },
        { label: '5. Bedöm', text: 'Avgör om provet är drickbart utifrån resultaten och jämför med gränsvärden.' },
      ],
    },
    connections: [
      'Analysmetoder knyter ihop laborativt arbete med samhällsfrågor som vattenkvalitet, livsmedel och medicin.' ,
      'Kapitlet förbereder arbetet med mätosäkerhet och vetenskapligt arbetssätt i högre årskurser.' ,
    ],
    summary: [
      'Kvalitativ analys visar vilka ämnen som finns, kvantitativ analys visar hur mycket. Titrering, spektrofotometri och kromatografi är vanliga metoder.' ,
      'Tillförlitliga resultat kräver rena kärl, kalibrerade instrument, upprepade mätningar och kritisk tolkning.' ,
    ],
    exam: [
      'Kunna skilja på kvalitativ och kvantitativ analys.' ,
      'Kunna ge exempel på tre analysmetoder och vad de används till.' ,
      'Kunna förklara principen för titrering.' ,
      'Kunna förklara vad kromatografi innebär.' ,
      'Kunna skilja på systematiskt och slumpmässigt fel.' ,
      'Kunna ange tre säkerhetsregler vid analysarbete.' ,
    ],
    process: {
      title: 'Genomför en analys med kontroll',
      steps: [
        { label: '1. Formulera frågan', text: 'Bestäm om analysen ska visa vilket ämne provet innehåller eller hur mycket det innehåller. Frågan avgör vilken metod som är lämplig.' },
        { label: '2. Välj metod', text: 'Kvalitativa metoder som indikatorprov och fällningsreaktioner visar ämnets identitet. Kvantitativa metoder som titrering och vägning ger ett mätvärde.' },
        { label: '3. Ta ett representativt prov', text: 'Provet måste representera helheten. Ett prov från ytan av en sjö säger lite om bottenvattnet, så flera provpunkter kan behövas.' },
        { label: '4. Gör en kontroll', text: 'Analysera även ett prov med känt innehåll, en blank och en standard. Utan kontroller går det inte att skilja provets utslag från metodens egen färg.' },
        { label: '5. Upprepa mätningen', text: 'Gör minst tre mätningar och beräkna medelvärdet. Upprepningar visar hur stor spridningen är och gör resultatet mer tillförlitligt.' },
        { label: '6. Bedöm och rapportera', text: 'Jämför resultatet med gränsvärden och ange osäkerhet. Slutsatsen ska bara gälla det prov som analyserats, inte hela miljön utan vidare.' },
      ],
      note: 'Noggrannhet handlar om att komma nära det sanna värdet, precision om att upprepade mätningar ligger nära varandra. En metod kan vara precis men ändå systematiskt fel.',
    },
    model: {
      title: 'Modell: analysens begrepp',
      formula: 'kvalitativ = vilket ämne | kvantitativ = hur mycket',
      symbols: [
        { symbol: 'kvalitativ analys', meaning: 'undersökning som identifierar ett ämne' },
        { symbol: 'kvantitativ analys', meaning: 'undersökning som mäter mängden av ett ämne' },
        { symbol: 'blankprov', meaning: 'prov utan det sökta ämnet som visar metodens bakgrund' },
        { symbol: 'osäkerhet', meaning: 'mått på hur mycket ett resultat kan avvika från det sanna värdet' },
      ],
      note: 'Titrering är en kvantitativ metod där en lösning med känd koncentration tillsätts droppvis tills färgen slår om. Volymen som gått åt ger mängden av det undersökta ämnet.',
    },
    misconceptions: [
      { myth: 'Ett enda prov räcker för att beskriva en hel sjö.', correction: 'Ett prov gäller bara den punkt och tid det togs på. För att beskriva en hel sjö krävs flera provpunkter och upprepade mätningar.' },
      { myth: 'En noggrann våg ger automatiskt ett riktigt resultat.', correction: 'Noggrann utrustning hjälper, men fel i provtagning, metod eller beräkning ger ändå ett felaktigt resultat.' },
      { myth: 'Kvalitativ och kvantitativ analys är samma sak.', correction: 'Kvalitativ analys svarar på vilket ämne som finns, kvantitativ på hur mycket. De kräver olika metoder och ger olika slags svar.' },
      { myth: 'Två lika mätvärden betyder att metoden är korrekt.', correction: 'Lika värden visar god precision men inte att värdet är rätt. Systematiska fel kan ge samma felaktiga svar varje gång.' },
    ],

    pitfall: {
      myth: 'Att ett enda enkelt test alltid ger ett säkert svar om vilket ämne ett prov innehåller.' ,
      correction: 'Enkla tester kan störas av andra ämnen. Säker bestämning kräver kontrollprover och ofta flera metoder.' ,
    },
    inquiry: 'Gör en enkel kromatografi med svarta pennor på filtrerpapper och vatten. Jämför hur färgerna separeras och förklara principen.' ,
    assessment: 'Du visar att du kan området när du kan skilja analysmetodernas syften och bedöma resultatens tillförlitlighet.' ,
  },

  'Kemi, samhälle och hållbar utveckling': {
    figures: ['atervinning'],
    intro: [
      'Kemin har gett oss läkemedel, rengöringsmedel, batterier och material, men också miljöproblem. Hållbar utveckling handlar om att använda kemin så att behov tillgodoses utan att skada kommande generationer.' ,
      'I det här kapitlet lär du dig bedöma kemiska produkters livscykel, förklara principerna för grön kemi och resonera om ansvar.' ,
    ],
    parts: [
      {
        heading: 'Produkters livscykel',
        paragraphs: [
          'Varje produkt har en livscykel från råvara till avfall. Tillverkning kräver energi och vatten, användning kan ge utsläpp och avfallet måste tas om hand. Att jämföra produkter kräver att hela kedjan beaktas, inte bara det som syns i affären.' ,
          'Livscykelanalys är ett systematiskt sätt att kartlägga påverkan. Den kan visa att en produkt som är miljövänlig i användning kan ha stora utsläpp vid tillverkning. Därför är helhetsbilden viktigare än enskilda steg.' ,
          'Livscykeln börjar redan vid utvinningen av råvaran och slutar med avfallshanteringen, och varje steg bidrar med utsläpp och resursanvändning. För elektronik ligger en stor del av påverkan i tillverkningen av kretsar, medan en bil påverkar mest under sina år på vägen. Att byta ut en produkt i förtid kan därför väga tyngre än att välja ett material som ser miljövänligare ut vid första anblicken.',
        ],
      },
      {
        heading: 'Grön kemi och resurseffektivitet',
        paragraphs: [
          'Grön kemi handlar om att utforma processer så att farliga ämnen undviks, energi används effektivt och avfall minimeras. Att ersätta lösningsmedel med vatten, använda katalysatorer och återvinna råvaror är exempel på principerna.' ,
          'Resurseffektivitet innebär att använda mindre material och energi för samma nytta. Produkter som håller länge och kan repareras minskar belastningen. Kemin bidrar med nya material och batterier, men också med kunskap om vilka ämnen som bör undvikas.' ,
          'Grön kemi sammanfattas ofta i tolv principer, där några av de viktigaste är att förebygga avfall, använda förnybara råvaror och välja säkrare kemikalier. Ett exempel är att ersätta lösningsmedel med vatten i en process, vilket minskar både utsläpp och risker för de anställda. Resurseffektivitet handlar också om att utnyttja biprodukter i stället för att behandla dem som avfall. Det sänker både kostnader och miljöbelastning.',
        ],
      },
      {
        heading: 'Ansvar och riskbedömning',
        paragraphs: [
          'Kemikalier regleras genom lagstiftning och märkning, men ansvaret delas mellan tillverkare, handlare och användare. Att läsa etiketter, följa doseringar och lämna farligt avfall rätt är konkreta handlingar som gör skillnad.' ,
          'Riskbedömning bygger på både fara och exponering. Ett mycket farligt ämne i liten mängd kan vara hanterbart, medan ett mindre farligt ämne i stor mängd kan skada. Därför krävs kunskap, inte bara rädsla eller likgiltighet, för att fatta bra beslut.',
          'Kemins historia visar hur upptäckter har förändrat människors livsvillkor. Periodiska systemet gjorde det möjligt att förutsäga grundämnen, och upptäckten av penicillin blev starten för antibiotikabehandling. Samtidigt har upptäckter som freoner och bly i bensin senare visat sig skadliga, vilket påminner om att kunskap förändras. Därför är kritisk granskning av kemiska påståenden en del av att använda kemi ansvarsfullt.' ,
          'Ansvar för kemikalier delas mellan tillverkare, användare och samhälle. Tillverkaren måste märka och informera om faror, arbetsgivaren ska se till att skyddsutrustning finns och den som hanterar ämnet ska följa rutinerna. Lagstiftning som Reach inom EU ställer krav på registrering och bedömning av kemiska ämnen. I skolan motsvaras det av lärarens riskbedömning och av att elever får träna på säkra arbetssätt.',
        ],
      },
    ],
    concepts: [
      { term: 'livscykelanalys', text: 'En systematisk kartläggning av en produkts miljöpåverkan från råvara till avfall.' },
      { term: 'grön kemi', text: 'Att utforma kemiska processer så att farliga ämnen och avfall minimeras.' },
      { term: 'resurseffektivitet', text: 'Att få ut mer nytta med mindre material, energi och utsläpp.' },
      { term: 'riskbedömning', text: 'Att väga samman ett ämnes fara med hur mycket och hur länge man utsätts.' },
      { term: 'kretslopp', text: 'Att material återförs till produktion i stället för att bli avfall.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två dryckesförpackningar',
      steps: [
        { label: '1. Kartlägg', text: 'Beskriv råvaror, tillverkning, transport och avfall för glas och plast.' },
        { label: '2. Jämför vikt', text: 'Plast är lättare och kräver mindre energi för transport.' },
        { label: '3. Jämför återvinning', text: 'Glas kan återvinnas många gånger, plast får ofta sämre kvalitet.' },
        { label: '4. Väg samman', text: 'Total påverkan beror på andel återvunnet material och antal användningar.' },
        { label: '5. Slutsats', text: 'Ingen förpackning är bäst i allt. Valet kräver helhetsbedömning och bra återvinning.' },
      ],
    },
    connections: [
      'Kapitlet knyter ihop all kemi med samhällsfrågor och hållbar utveckling och ger verktyg för att värdera påståenden.' ,
      'Det förbereder arbetet med miljökemi och tekniska lösningar i högre årskurser.' ,
    ],
    summary: [
      'En produkts miljöpåverkan bedöms bäst med livscykelanalys, från råvara till avfall. Grön kemi minskar farliga ämnen och avfall.' ,
      'Riskbedömning väger samman fara och exponering, och ansvar delas mellan tillverkare och användare.' ,
    ],
    exam: [
      'Kunna förklara vad en livscykelanalys innebär.' ,
      'Kunna ge tre principer för grön kemi.' ,
      'Kunna förklara skillnaden mellan fara och risk.' ,
      'Kunna ge exempel på hur kemin bidrar till hållbar utveckling.' ,
      'Kunna resonera om varför återvinning är viktig för material.' ,
      'Kunna beskriva hur du hanterar farligt avfall hemma.' ,
    ],
    process: {
      title: 'Bedöm en produkts livscykel',
      steps: [
        { label: '1. Bestäm funktionen', text: 'Utgå från vad produkten ska göra, till exempel förvara dryck eller transportera en person. Funktionen är det som ska jämföras, inte produkten i sig.' },
        { label: '2. Kartlägg råvarorna', text: 'Undersök vilka material som behövs och var de kommer ifrån. Utvinning av metall kräver energi och kan ge stora markskador.' },
        { label: '3. Följ tillverkningen', text: 'Räkna med energi, vatten och kemikalier i tillverkningen. Många produkter har störst miljöpåverkan redan innan de används första gången.' },
        { label: '4. Granska användningen', text: 'Bedöm hur länge produkten håller, hur mycket energi den använder och om den kan repareras. Lång livslängd minskar behovet av nya produkter.' },
        { label: '5. Hantera avfallet', text: 'Undersök om materialet kan återvinnas, komposteras eller måste deponeras. Återvinning sparar råvara men kräver också energi för insamling och smältning.' },
        { label: '6. Jämför alternativ', text: 'Ställ två alternativ mot varandra utifrån hela livscykeln. Slutsatsen blir ofta att det beror på användningen, inte på materialet ensamt.' },
      ],
      note: 'Livscykelanalys räknar miljöpåverkan från råvara till avfall. Gröna kemister försöker dessutom minska mängden farliga ämnen och energi i varje steg.',
    },
    model: {
      title: 'Modell: livscykelns steg',
      formula: 'råvara → tillverkning → användning → avfall',
      symbols: [
        { symbol: 'livscykelanalys', meaning: 'systematisk genomgång av en produkts miljöpåverkan i alla steg' },
        { symbol: 'grön kemi', meaning: 'principer för att minska farliga ämnen och resursanvändning' },
        { symbol: 'återvinning', meaning: 'material som tas till vara och används igen' },
        { symbol: 'riskbedömning', meaning: 'bedömning av sannolikhet och konsekvens av en skada' },
      ],
      note: 'En papperspåse kan ha större klimatpåverkan än en plastpåse om den används en enda gång, medan en flergångspåse av tyg behöver användas många gånger för att bli lönsam ur miljösynpunkt.',
    },
    misconceptions: [
      { myth: 'Naturliga material är alltid bättre för miljön.', correction: 'Miljöpåverkan beror på hela livscykeln. Bomull kräver mycket vatten och odlingsmark, vilket kan väga tyngre än syntetmaterialets utsläpp.' },
      { myth: 'Återvinning löser resursproblemet helt.', correction: 'Återvinning sparar råvara men kräver energi och förlorar ofta kvalitet. Att använda mindre och längre är viktigare än att återvinna mer.' },
      { myth: 'Grön kemi handlar bara om att byta till naturliga ämnen.', correction: 'Grön kemi handlar om att minska farliga ämnen, energiåtgång och avfall i processen. Det gäller både syntetiska och naturliga ämnen.' },
      { myth: 'En riskbedömning kan göras en gång för alla.', correction: 'Riskbedömningen måste göras om när mängder, metoder eller förutsättningar ändras. Därför krävs rutiner och uppföljning i laboratoriet.' },
    ],

    pitfall: {
      myth: 'Att naturliga produkter alltid är hållbara och att återvinning löser alla miljöproblem.' ,
      correction: 'Naturliga ämnen kan vara skadliga, och återvinning kräver energi och fungerande system. Att minska användningen är ofta viktigast.' ,
    },
    inquiry: 'Gör en enkel livscykeljämförelse mellan två förpackningar för samma dryck. Rita ett flödesschema och föreslå vilken åtgärd som minskar påverkan mest.' ,
    assessment: 'Du visar att du kan området när du kan värdera produkters påverkan i ett livscykelperspektiv och resonera om ansvar och risker.' ,
  },
};
