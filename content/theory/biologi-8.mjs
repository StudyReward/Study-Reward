// Teorikapitel för biologi i årskurs 8.

export const biologi8 = {
  'Ekologi: populationer och samspel': {
    figures: ['naringsvav'],
    intro: [
      'Arter lever inte isolerat utan samspelar genom konkurrens, predation, symbios och konkurrens om samma resurser. Samspelet formar populationernas storlek och ekosystemets struktur.',
      'I det här kapitlet lär du dig analysera olika typer av samspel och förutsäga konsekvenser av förändringar i ett ekosystem.',
    ],
    parts: [
      {
        heading: 'Konkurrens och nischer',
        paragraphs: [
          'Konkurrens uppstår när två arter behöver samma begränsade resurs. Om nischerna överlappar mycket kan en art konkurrera ut en annan, men ofta delar arterna upp resurserna i tid eller rum, vilket kallas nischuppdelning.',
          'Konkurrens kan vara inom en art eller mellan arter. Inomarts konkurrens ökar med tätheten och begränsar populationen. Mellanarts konkurrens kan leda till att en art blir ovanligare, särskilt om den är specialiserad.',
          'Konkurrens uppstår när två populationer behöver mer av samma resurs än vad som finns i området. Den kan gälla ljus, vatten, boplatser eller föda, och den blir hårdare ju mer arternas behov överlappar varandra.',
          'En nisch beskriver allt en art behöver för att leva: föda, aktiv tid på dygnet, temperatur och plats. Två arter med nästan identiska nischer kan inte leva kvar sida vid sida under lång tid i samma område.',
        ],
      },
      {
        heading: 'Predation, parasitism och symbios',
        paragraphs: [
          'Rovdjur och bytesdjur påverkar varandra ömsesidigt. Predation kan hålla bytespopulationen nere och gynna starkare individer genom selektion. Parasiter lever på en värd och skadar den ofta utan att döda direkt.',
          'Symbios innefattar mutualism, där båda parter gynnas, och kommensalism, där en part gynnas utan att den andra påverkas. Mykorrhiza mellan svamp och växtrötter är ett exempel på mutualism som är avgörande för många växters näringsintag.',
          'Predatorn påverkar inte bara antalet bytesdjur utan också deras beteende. Bytesdjur håller sig undan, äter på andra tider och fördelar sig annorlunda i landskapet när rovdjur finns i närheten.',
          'Parasiter lever på eller inuti sin värd och tar näring från den utan att döda den direkt. Värdens försvar och parasitens anpassning driver varandra framåt i en kapprustning som pågår över många generationer.',
        ],
      },
      {
        heading: 'Näringsvävars känslighet',
        paragraphs: [
          'Näringsvävar visar hur arter är kopplade. En art med många länkar är ofta mer motståndskraftig, medan specialister är känsligare. Förändringar kan fortplanta sig genom kedjan, vilket kallas kaskadeffekt.',
          'Att förutsäga effekter är svårt eftersom ekosystem är komplexa och dynamiska. Därför används modeller och långsiktiga studier. Försiktighetsprincipen innebär att man undviker åtgärder med okända risker när konsekvenserna kan bli stora.',
          'En näringsväv visar vilka arter som äter vilka, och pilarna anger energins väg från producenter upp till toppkonsumenterna. Ju fler vägar energin kan ta, desto mindre känslig blir väven när en enskild art försvinner.',
          'En art som bara har en enda födokälla kallas specialiserad och är sårbar, medan en generalist kan byta föda när en resurs tryter. Därför drabbas specialisterna först när miljön förändras snabbt.',
        ],
      },
    ],
    concepts: [
      { term: 'konkurrens', text: 'När två organismer eller arter behöver samma begränsade resurs.' },
      { term: 'nisch', text: 'En arts roll och resursanvändning i ekosystemet.' },
      { term: 'mutualism', text: 'En symbios där båda parterna gynnas.' },
      { term: 'parasitism', text: 'En symbios där en part lever på en värd och skadar den.' },
      { term: 'kaskadeffekt', text: 'När en förändring i en art fortplantar sig genom näringsväven.' },
    ],
    example: {
      title: 'Genomfört exempel: analysera ett samspel',
      steps: [
        { label: '1. Identifiera arterna', text: 'Räv, hare och gräs i ett område.' },
        { label: '2. Bestäm samspel', text: 'Räv äter hare, hare äter gräs, konkurrens om utrymme.' },
        { label: '3. Förutsäg', text: 'Fler rävar ger färre harar och mer gräs.' },
        { label: '4. Kontrollera', text: 'Jämför med fältdata över flera år.' },
        { label: '5. Slutsats', text: 'Samspelet kan ge svängningar, men andra faktorer påverkar också.' },
      ],
    },
    connections: [
      'Samspel förklarar populationsdynamik och behövs för naturvård och förvaltning av arter.',
      'Kapitlet förbereder arbetet med mångfald och ekosystemtjänster.',
    ],
    summary: [
      'Konkurrens, predation, parasitism och symbios formar populationer. Nischuppdelning minskar konkurrens, medan specialister är känsligare för förändringar.',
      'Näringsvävar är sammankopplade, och förändringar kan ge kaskadeffekter som är svåra att förutsäga.',
    ],
    exam: [
      'Kunna förklara vad en nisch är.',
      'Kunna skilja på mutualism, kommensalism och parasitism.',
      'Kunna förklara hur predation påverkar bytespopulationen.',
      'Kunna ge exempel på nischuppdelning.',
      'Kunna förklara vad en kaskadeffekt är.',
      'Kunna resonera om varför ekosystem är svåra att förutsäga.',
    ],
    process: {
      title: 'Analysera ett samspel mellan två arter',
      steps: [
        { label: '1. Bestäm riktningen', text: 'Avgör om samspelet gynnar, skadar eller lämnar varje art opåverkad. Det ger fyra grundtyper: konkurrens, predation, mutualism och kommensalism.' },
        { label: '2. Mät effekten', text: 'Jämför populationernas storlek när arterna lever tillsammans och var för sig. En art som minskar när den andra finns kan vara utsatt för konkurrens eller predation.' },
        { label: '3. Kontrollera resursen', text: 'Undersök om arterna behöver samma föda, plats eller ljus. Delar de en begränsad resurs uppstår konkurrens, och den svagare konkurrenten kan slås ut lokalt.' },
        { label: '4. Leta nischuppdelning', text: 'Jämför när och var arterna är aktiva. Om de hämtar föda vid olika tider eller på olika höjd i träden minskar konkurrensen och de kan leva sida vid sida.' },
        { label: '5. Pröva med förändring', text: 'Ta bort eller tillför en art i ett fältförsök och följ vad som händer. Sådana experiment visar om samspelet styr populationerna eller om andra faktorer dominerar.' },
        { label: '6. Dra slutsats om känslighet', text: 'Bedöm hur beroende arterna är av varandra. Specialiserade samspel, som en pollinatör och en enda växtart, är känsligare än generalistiska.' },
      ],
      note: 'Konkurrens kan leda till att en art konkurreras ut, men ofta sker i stället en nischuppdelning där arterna delar resurserna. Den som är generalist klarar sig ofta kvar i lägre antal i stället för att försvinna.',
    },
    model: {
      title: 'Modell: samspelstyper',
      formula: '+ gynnas | − missgynnas | 0 opåverkad',
      symbols: [
        { symbol: 'konkurrens', meaning: 'båda arterna missgynnas (−/−) när de delar en begränsad resurs' },
        { symbol: 'predation', meaning: 'den ena arten gynnas och den andra missgynnas (+/−)' },
        { symbol: 'mutualism', meaning: 'båda arterna gynnas (+/+), som bin och blommor' },
        { symbol: 'kommensalism', meaning: 'den ena gynnas utan att den andra påverkas (+/0)' },
      ],
      note: 'Parasitism liknar predation men parasiten lever ofta kvar på värden under lång tid utan att döda den direkt. Arter som samevolverat kan bli starkt beroende av varandra.',
    },
    misconceptions: [
      { myth: 'Konkurrens leder alltid till att en art dör ut.', correction: 'Ofta delar arterna i stället upp resurserna i tid eller rum. Utrotning sker främst när nischerna överlappar nästan helt och resursen är knapp.' },
      { myth: 'Predatorer minskar alltid bytesdjurens population.', correction: 'Predatorer kan hålla bytet nere, men de kan också minska konkurrensen mellan bytesdjur och därmed gynna vissa arter. Effekten beror på systemet.' },
      { myth: 'Symbios betyder att båda arterna tjänar på samspelet.', correction: 'Symbios betyder bara att arterna lever tätt tillsammans. Det kan vara mutualism, parasitism eller kommensalism beroende på vem som gynnas.' },
      { myth: 'En art som lever ensam i ett område har inga samspel.', correction: 'Även en ensam art samspelar med mikroorganismer, parasiter och pollinatörer. Samspelen är ofta osynliga men avgörande för överlevnaden.' },
    ],

    pitfall: {
      myth: 'Att alla samspel är antingen konkurrens eller predation och att ekosystem är stabila utan förändring.',
      correction: 'Det finns flera samspelstyper, och ekosystem är dynamiska med ständiga förändringar.',
    },
    inquiry: 'Kartlägg samspel i en näringsväv och simulera vad som händer om en art försvinner. Jämför med förutsägelser.',
    assessment: 'Du visar att du kan området när du kan analysera samspel och förutsäga effekter i ekosystem.',
  },

  'Ekosystem och näringsämnenas kretslopp': {
    figures: ['kvagve-fosfor'],
    intro: [
      'Energi flödar genom ekosystemet, men näringsämnen kretsar. Kol, kväve, fosfor och vatten cirkulerar mellan levande organismer, mark, vatten och atmosfär. Kretsloppen binds samman av biologiska och kemiska processer.',
      'I det här kapitlet lär du dig hur kretsloppen fungerar och hur människan påverkar dem.',
    ],
    parts: [
      {
        heading: 'Kol och kväve',
        paragraphs: [
          'Kol cirkulerar genom fotosyntes, cellandning, nedbrytning och förbränning. Kväve finns som gas i luften men kan bara användas av växter efter kvävefixering av bakterier. Kvävefixering, nitrifikation och denitrifikation bildar tillsammans kvävets kretslopp.',
          'Människan påverkar kol genom förbränning av fossila bränslen och kväve genom gödsling. Överskott av kväve läcker ut i vattendrag och ger övergödning, vilket förändrar artsammansättningen.',
          'Kol cirkulerar mellan luft, växter, djur och mark, och fotosyntesen är den viktigaste vägen in i ekosystemet. Nedbrytning och förbränning för tillbaka kolet till atmosfären i form av koldioxid.',
          'I en skog lagras stora mängder kol i träden och i den döda veden på marken. När skogen avverkas eller brinner frigörs en del av kolet snabbt, vilket rubbar balansen i det lokala kretsloppet.',
        ],
      },
      {
        heading: 'Fosfor och vatten',
        paragraphs: [
          'Fosfor har inget gasformigt stadium och kretsar långsamt mellan berggrund, mark och organismer. Därför är fosfor ofta begränsande i sötvatten, och tillskott kan ge kraftig algväxt. Fosfor utvinns ur gruvor och är en ändlig resurs.',
          'Vattnets kretslopp drivs av solenergi och gravitation. Avdunstning, kondensation, nederbörd och avrinning fördelar vatten över jorden. Människan påverkar genom uttag av grundvatten, utsläpp och markanvändning.',
          'Fosfor frigörs långsamt när berg vittrar och följer sedan med vattnet ut i sjöar och hav. Där kan fosfor binda till partiklar och sjunka till botten, där den stannar kvar i sedimenten under lång tid.',
          'Vattnets väg genom landskapet styr hur näringsämnen sprids, från skogsmark via diken och bäckar till större vattendrag. Därför påverkar dränering och markanvändning hela avrinningsområdet nedströms.',
        ],
      },
      {
        heading: 'Störningar och åtgärder',
        paragraphs: [
          'Övergödning leder till algblomning och syrebrist när algerna bryts ned. Åtgärder är bättre rening, skyddszoner och minskad gödsling. Klimatförändringar påverkar kretsloppen genom ändrad temperatur och nederbörd.',
          'Att förstå kretsloppen gör det möjligt att bedöma miljöproblem och åtgärder. Ett ingrepp i ett kretslopp kan få effekter långt bort, eftersom ämnena transporteras med vatten och luft.',
          'En störning är en händelse som plötsligt förändrar ett ekosystem, som storm, brand eller kraftig avverkning. Vissa ekosystem är anpassade till återkommande störningar och återhämtar sig snabbt efter dem.',
          'Åtgärder mot övergödning handlar oftast om att minska tillförseln vid källan, genom skyddszoner, bättre rening och anpassad gödsling. Att bara åtgärda symptomen ute i vattnet räcker sällan på längre sikt.',
          'Klimatförändringar fungerar också som en störning, med torrare somrar, kraftigare regn och kortare vintrar. Ett ekosystem som redan är påverkat av annan mänsklig aktivitet har svårare att återhämta sig efter en sådan händelse, eftersom marginalerna redan är små. Därför blir skyddet starkare när flera påfrestningar minskas samtidigt i stället för en i taget.',
        ],
      },
    ],
    concepts: [
      { term: 'kvävefixering', text: 'När bakterier omvandlar luftens kvävgas till former som växter kan använda.' },
      { term: 'nitrifikation', text: 'När bakterier omvandlar ammonium till nitrat i marken.' },
      { term: 'denitrifikation', text: 'När bakterier omvandlar nitrat tillbaka till kvävgas.' },
      { term: 'övergödning', text: 'När näringsämnen ger kraftig algväxt och syrebrist i vatten.' },
      { term: 'begränsande näringsämne', text: 'Det näringsämne som först tar slut och begränsar tillväxten.' },
    ],
    example: {
      title: 'Genomfört exempel: följ kvävet i en åker',
      steps: [
        { label: '1. Gödsling', text: 'Kvävegödsel tillförs åkern.' },
        { label: '2. Upptag', text: 'Växterna tar upp nitrat och bygger protein.' },
        { label: '3. Skörd', text: 'En del kväve förs bort med grödan.' },
        { label: '4. Läckage', text: 'Överskott rinner ut i vattendrag.' },
        { label: '5. Effekt', text: 'Näringen ger algväxt och syrebrist nedströms.' },
      ],
    },
    connections: [
      'Kretsloppen knyter ihop ekologi, kemi och samhälle och förklarar övergödning och klimat.',
      'Kapitlet förbereder arbetet med hållbar resursanvändning.',
    ],
    summary: [
      'Kol, kväve, fosfor och vatten kretsar mellan organismer och miljö. Kväve kräver bakterier för att bli tillgängligt för växter, och fosfor kretsar långsamt.',
      'Människan rubbar kretsloppen genom förbränning, gödsling och vattenuttag, vilket ger övergödning och klimatpåverkan.',
    ],
    exam: [
      'Kunna beskriva kolets kretslopp.',
      'Kunna förklara varför kvävefixering behövs.',
      'Kunna skilja på nitrifikation och denitrifikation.',
      'Kunna förklara varför fosfor ofta är begränsande.',
      'Kunna förklara hur övergödning uppstår.',
      'Kunna ge tre åtgärder mot näringsläckage.',
    ],
    process: {
      title: 'Följ kväve genom ett ekosystem',
      steps: [
        { label: '1. Börja i luften', text: 'Kvävgas utgör ungefär 78 procent av atmosfären men kan inte användas direkt av de flesta organismer. Den måste först bindas till reaktiva former.' },
        { label: '2. Kvävefixering', text: 'Bakterier i rotknölar hos ärtväxter och frilevande bakterier i marken omvandlar kvävgas till ammonium. Det är den enda naturliga vägen in i ekosystemet.' },
        { label: '3. Nitrifikation', text: 'Andra bakterier omvandlar ammonium till nitrit och vidare till nitrat. Nitrat är den form som växterna lättast tar upp genom rötterna.' },
        { label: '4. Upptag i näringskedjan', text: 'Växterna bygger in kvävet i aminosyror och proteiner. När djuren äter växterna förs kvävet vidare, och en del lämnar kroppen som urin och avföring.' },
        { label: '5. Nedbrytning', text: 'Nedbrytare frigör kväve från döda rester som ammonium, och cirkeln sluts. Mycket kväve förloras dock som gas genom denitrifikation tillbaka till luften.' },
        { label: '6. Beräkna läckaget', text: 'Jämför kväve som tillförs med kväve som skördas eller läcker ut. Överskott hamnar i vattendrag och ger övergödning längre ned i avrinningsområdet.' },
      ],
      note: 'Kväve har en gasfas i atmosfären, medan fosfor saknar gasfas och därför cirkulerar långsammare. Det är skillnaden som gör att fosfor kan ligga kvar i sediment i decennier.',
    },
    model: {
      title: 'Modell: kvävets omvandlingar',
      formula: 'N₂ → NH₄⁺ → NO₃⁻ → organiskt kväve → NH₄⁺',
      symbols: [
        { symbol: 'N₂', meaning: 'kvävgas i luften, oanvändbar för de flesta organismer' },
        { symbol: 'NH₄⁺', meaning: 'ammonium, bildas vid fixering och nedbrytning' },
        { symbol: 'NO₃⁻', meaning: 'nitrat, den form växterna tar upp' },
        { symbol: 'denitrifikation', meaning: 'bakteriers omvandling av nitrat tillbaka till kvävgas' },
      ],
      note: 'Människans konstgödsel binder kväve industriellt och tillför mer reaktivt kväve än naturen klarar i vissa områden. Det har fördubblat mängden tillgängligt kväve globalt sedan mitten av 1900-talet.',
    },
    misconceptions: [
      { myth: 'Växter kan ta upp kväve direkt från luften.', correction: 'Bara kvävefixerande bakterier kan använda kvävgas. Växterna tar upp kväve som nitrat eller ammonium genom rötterna.' },
      { myth: 'Fosfor beter sig som kväve i kretsloppet.', correction: 'Fosfor har ingen gasfas och cirkulerar därför långsammare. Det lagras i mark och sediment och kan frigöras långt efter att utsläppen upphört.' },
      { myth: 'Gödsel är bara bra för växterna och skadar inte miljön.', correction: 'Överskott av näring läcker ut och ger algblomning och syrebrist i vatten. Därför regleras gödsling och skyddszoner används längs vattendrag.' },
      { myth: 'Nedbrytare är inte en del av kretsloppet.', correction: 'Utan nedbrytare skulle näringsämnen låsas in i döda rester. De är avgörande för att kväve och fosfor ska bli tillgängliga igen.' },
    ],

    pitfall: {
      myth: 'Att växter kan använda luftens kvävgas direkt och att fosfor cirkulerar som gas.',
      correction: 'Växter behöver kväve i form av nitrat eller ammonium, och fosfor har inget gasformigt stadium i kretsloppet.',
    },
    inquiry: 'Mät nitrat- och fosfathalt i vattenprover från olika platser och diskutera risken för övergödning.',
    assessment: 'Du visar att du kan området när du kan beskriva kretsloppen och analysera mänsklig påverkan.',
  },

  'Biologisk mångfald och naturvård': {
    figures: ['biologisk-mangfald'],
    intro: [
      'Biologisk mångfald är grunden för ekosystemens funktion och för människans försörjning. Naturvård handlar om att bevara arter, livsmiljöer och genetisk variation genom skydd, restaurering och hållbart nyttjande.',
      'I det här kapitlet lär du dig bedöma hot, prioritera åtgärder och resonera om målkonflikter.',
    ],
    parts: [
      {
        heading: 'Hot och rödlistning',
        paragraphs: [
          'De största hoten är habitatförlust, klimatförändringar, överexploatering, föroreningar och invasiva arter. Rödlistning bedömer utdöenderisk utifrån populationsstorlek, trend och utbredning.',
          'Små populationer är särskilt utsatta eftersom genetisk variation minskar och slumpen får större betydelse. Därför är både skydd av livsmiljöer och åtgärder för enskilda arter nödvändiga.',
          'Det största hotet mot biologisk mångfald är förändrad markanvändning, som när skog avverkas eller våtmarker dikas ut. Andra viktiga hot är överfiske, invasiva arter, föroreningar och ett förändrat klimat.',
          'Rödlistan bygger på en bedömning av populationsstorlek, utbredning och hur snabbt arten minskar. Bedömningen görs enligt fasta kriterier, så att helt olika arter kan jämföras på ett rättvist sätt.',
          'För att följa utvecklingen görs återkommande inventeringar i samma områden och med samma metod. Trenden över tid är viktigare än en enstaka siffra, eftersom en art kan vara talrik i dag men minska snabbt under några decennier. Utan dessa mätningar skulle förändringar upptäckas först när arten redan blivit svår att rädda, och därför bygger naturvården på årlig övervakning.',
        ],
      },
      {
        heading: 'Skydd och restaurering',
        paragraphs: [
          'Nationalparker och reservat skyddar områden, medan arter kan skyddas genom lagstiftning. Restaurering av våtmarker, ängar och vattendrag kan återställa funktioner och öka konnektiviteten i landskapet.',
          'Grön infrastruktur innebär att naturområden kopplas samman så att arter kan spridas. Det kan handla om korridorer, faunapassager och bevarade kantzoner, som också gynnar pollinatörer och vattenrening.',
          'Skydd kan se ut på flera sätt: nationalparker, naturreservat, biotopskydd eller frivilliga avtal med markägare. Vilken form som väljs beror på områdets naturvärden och på vem som äger marken.',
          'Restaurering kan innebära att lägga igen diken, återinföra bete eller plantera in arter som försvunnit från området. Lyckad restaurering kräver att man vet vilket tillstånd marken ska återställas till.',
        ],
      },
      {
        heading: 'Målkonflikter',
        paragraphs: [
          'Naturvård kan komma i konflikt med markägande, skogsbruk och utbyggnad. Därför krävs avvägningar och delaktighet från lokala aktörer. Ekosystemtjänstperspektivet kan göra nyttan av skydd tydligare i beslutsprocesser.',
          'Hållbart nyttjande innebär att uttag av resurser inte överstiger återväxten. Det gäller fiske, skogsbruk och jakt. Utan kunskap om populationer riskerar nyttjandet att bli ohållbart.',
          'Naturvård kan stå mot andra intressen, som skogsproduktion, vindkraft, bostadsbyggande eller friluftsliv. Konflikten handlar ofta om att olika värden inte kan bli som störst på samma yta samtidigt.',
          'En vanlig lösning är att prioritera varje värde på rätt plats, så att känsliga områden skyddas medan produktionen sker där påverkan blir liten. Sådana avvägningar kräver kunskap om både natur och samhälle.',
          'Målkonflikter blir tydliga när ett område har höga naturvärden och samtidigt ligger nära en stad där många vill bo och röra sig. Då kan samma skog behövas för rekreation, virke och som livsmiljö för hotade arter. En lösning är att skydda kärnområdena och styra besökare och produktion till ytor som tål slitage.',
        ],
      },
    ],
    concepts: [
      { term: 'rödlistning', text: 'Bedömning av risken att en art dör ut.' },
      { term: 'konnektivitet', text: 'Hur väl livsmiljöer hänger samman så att arter kan spridas.' },
      { term: 'restaurering', text: 'Att återställa en skadad miljö så att funktioner återkommer.' },
      { term: 'grön infrastruktur', text: 'Nätverk av naturområden och korridorer som bevarar mångfald i landskapet.' },
      { term: 'hållbart nyttjande', text: 'Att använda en resurs utan att överstiga dess återväxt.' },
    ],
    example: {
      title: 'Genomfört exempel: prioritera åtgärder',
      steps: [
        { label: '1. Inventera', text: 'Kartlägg arter och livsmiljöer i ett område.' },
        { label: '2. Bedöm hot', text: 'Vilka arter är hotade och varför?' },
        { label: '3. Föreslå åtgärder', text: 'Skydd, restaurering eller korridorer.' },
        { label: '4. Bedöm kostnad och nytta', text: 'Jämför ekologisk effekt med praktiska möjligheter.' },
        { label: '5. Följ upp', text: 'Mät om arterna återhämtar sig.' },
      ],
    },
    connections: [
      'Naturvård knyter ihop ekologi med samhällsplanering och ekonomi.',
      'Kapitlet förbereder arbetet med hållbar utveckling i åk 9.',
      'Mångfalden hänger ihop med ekosystemens funktion och med de tjänster de ger samhället, som pollinering och vattenrening.',
    ],
    summary: [
      'Mångfald hotas av habitatförlust, klimatförändringar, överexploatering och invasiva arter. Små populationer är särskilt sårbara.',
      'Naturvård kombinerar skydd, restaurering och hållbart nyttjande, och kräver avvägningar mellan intressen.',
    ],
    exam: [
      'Kunna ge fem hot mot biologisk mångfald.',
      'Kunna förklara vad rödlistning innebär.',
      'Kunna förklara varför små populationer är utsatta.',
      'Kunna beskriva vad grön infrastruktur är.',
      'Kunna ge exempel på restaurering.',
      'Kunna resonera om målkonflikter i naturvård.',
    ],
    process: {
      title: 'Bedöm ett områdes naturvärde',
      steps: [
        { label: '1. Inventera arterna', text: 'Räkna och bestäm arter i representativa provytor. Särskilt intressanta är rödlistade arter och arter som är knutna till en viss livsmiljö.' },
        { label: '2. Bedöm livsmiljöerna', text: 'Undersök om området har naturliga strukturer som död ved, gamla träd eller öppna ytor. Sådana strukturer avgör hur många arter som kan leva där.' },
        { label: '3. Kontrollera sambandet med omgivningen', text: 'Se om området hänger samman med andra naturområden. Isolerade rester av natur har svårare att behålla sina populationer över tid.' },
        { label: '4. Granska historiken', text: 'Ta reda på hur området brukats tidigare. Många artrika miljöer, som ängar och hagmarker, är beroende av fortsatt hävd och växer annars igen.' },
        { label: '5. Värdera hoten', text: 'Bedöm vilka hot som finns i dag och inom en nära framtid, som igenväxning, exploatering eller kvävenedfall. Hotbilden styr vilka åtgärder som behövs.' },
        { label: '6. Föreslå åtgärd och skydd', text: 'Välj mellan att skydda, restaurera eller bruka området som förut. Åtgärden ska riktas mot det som hotar naturvärdet och följas upp med ny inventering.' },
      ],
      note: 'Naturvård handlar om att förvalta, inte bara att stänga av. I många fall krävs aktiv skötsel, som slåtter eller bete, för att de arter som gjorde området värdefullt ska finnas kvar.',
    },
    model: {
      title: 'Modell: naturvårdens verktyg',
      formula: 'skydda + restaurera + sköta + följa upp',
      symbols: [
        { symbol: 'rödlistning', meaning: 'bedömning av en arts risk att dö ut i landet' },
        { symbol: 'nyckelbiotop', meaning: 'område med höga naturvärden och livsmiljöer för hotade arter' },
        { symbol: 'restaurering', meaning: 'återställning av en skadad livsmiljö, som igenlagda diken eller röjning' },
        { symbol: 'ekologisk konnektivitet', meaning: 'hur väl livsmiljöer hänger samman så att arter kan sprida sig' },
      ],
      note: 'Rödlistan anger inte bara hur få individer en art har, utan också hur snabbt den minskar. En art kan vara talrik men ändå rödlistad om minskningen är kraftig.',
    },
    misconceptions: [
      { myth: 'Skyddade områden sköter sig själva.', correction: 'Många skyddade områden kräver aktiv skötsel, annars växer de igen och arterna försvinner. Skötselplaner är en del av skyddet.' },
      { myth: 'En art som är fridlyst är alltid räddad.', correction: 'Fridlysning förbjuder skada men löser inte bristen på livsmiljöer. Utan åtgärder för habitatet kan arten fortsätta minska.' },
      { myth: 'Alla hotade arter är stora däggdjur.', correction: 'De flesta rödlistade arterna är insekter, svampar och växter. De stora djuren uppmärksammas mer men är en liten del av helheten.' },
      { myth: 'Naturvård och skogsbruk kan aldrig kombineras.', correction: 'Genom att spara kantzoner, död ved och gamla träd kan produktion och naturvärden samsas. Det kallas hänsynstagande brukande.' },
    ],

    pitfall: {
      myth: 'Att det räcker att skydda en art och att alla skyddade områden bevarar mångfald automatiskt.',
      correction: 'Arter behöver livsmiljöer och spridningsvägar, och skydd måste följas upp för att fungera.',
    },
    inquiry: 'Inventera ett naturområde nära skolan och föreslå tre åtgärder som ökar mångfalden. Motivera med ekologi.',
    assessment: 'Du visar att du kan området när du kan bedöma hot och föreslå motiverade naturvårdsåtgärder.',
  },

  'Cellen: membran, transport och enzym': {
    figures: ['cell-djur'],
    intro: [
      'Cellmembranet reglerar vad som passerar in och ut. Transport kan ske genom diffusion, osmos eller aktiv transport med energianvändning. Enzymer styr cellens reaktioner och är känsliga för miljön.',
      'I det här kapitlet lär du dig förklara transportmekanismer och enzymers funktion på molekylnivå.',
    ],
    parts: [
      {
        heading: 'Membran och diffusion',
        paragraphs: [
          'Cellmembranet består av ett dubbellager fosfolipider med proteiner inbäddade. Små opolära molekyler kan passera direkt, medan joner och stora molekyler behöver kanaler eller transportproteiner.',
          'Diffusion innebär att partiklar rör sig från hög till låg koncentration. Osmos är diffusion av vatten över ett semipermeabelt membran, vilket påverkar cellens volym. I en hyperton lösning krymper cellen, i en hypoton sväller den.',
          'Cellmembranet består av ett dubbelt lager fosfolipider med inbäddade proteiner. Lagret är tätt för de flesta vattenlösliga ämnen men släpper igenom små molekyler som syre och koldioxid.',
          'Diffusion går snabbare vid hög temperatur, kort avstånd och stor koncentrationsskillnad. I en stor cell räcker därför inte diffusionen hela vägen in, utan cellen måste vara liten eller ha hjälp av transportproteiner.',
        ],
      },
      {
        heading: 'Aktiv transport',
        paragraphs: [
          'Aktiv transport flyttar ämnen mot koncentrationsgradienten och kräver energi, oftast ATP. Natrium-kaliumpumpen upprätthåller jonbalansen och är viktig för nervsignaler.',
          'Endocytos och exocytos transporterar stora molekyler genom att membranet bildar vesiklar. Det används när celler tar upp näring eller utsöndrar ämnen, som hormoner och enzymer.',
          'Aktiv transport kräver energi eftersom ämnet flyttas mot sin gradient, alltså från låg till hög halt. Energin kommer från ATP som bildas vid cellandningen i mitokondrierna.',
          'Ett exempel är natrium-kaliumpumpen, som håller kaliumhalten hög inuti cellen och natriumhalten hög utanför. Skillnaden behövs för att nervceller ska kunna skicka signaler och för att cellens volym ska hållas stabil.',
          'Aktiv transport sker i flera steg: ett protein i membranet fångar upp ämnet, en energimolekyl ändrar proteinets form och ämnet släpps ut på andra sidan. Samma princip används när tarmens celler tar upp näring som redan finns i hög halt inuti cellen. Utan aktiv transport skulle tarmen inte kunna tillgodogöra sig det sista av socker och aminosyror från maten, och näring skulle gå förlorad med avföringen.',
        ],
      },
      {
        heading: 'Enzymer',
        paragraphs: [
          'Enzymer sänker aktiveringsenergin och är specifika för sina substrat. Formen på det aktiva stället avgör vilket substrat som kan bindas. temperatur, pH och hämmare påverkar aktiviteten.',
          'Vid optimal temperatur och pH är aktiviteten högst. För hög temperatur denaturerar enzymet, medan för låg temperatur ger långsammare reaktioner. Hämning kan vara kompetitiv eller icke-kompetitiv och används i läkemedel.',
          'Enzymets aktiva yta passar substratet ungefär som en nyckel passar i ett lås. När substratet har bundit omvandlas det till produkter, som släpps ut och lämnar ytan fri för nästa reaktion.',
          'Varje enzym har ett optimalt pH och en optimal temperatur där verkan är som störst. Magens pepsin arbetar i sur miljö, medan enzymerna i tunntarmen trivs i en svagt basisk miljö.',
        ],
      },
    ],
    concepts: [
      { term: 'diffusion', text: 'När partiklar rör sig från hög till låg koncentration.' },
      { term: 'osmos', text: 'Diffusion av vatten över ett semipermeabelt membran.' },
      { term: 'aktiv transport', text: 'Transport av ämnen mot en koncentrationgradient med hjälp av energi.' },
      { term: 'denaturering', text: 'När ett proteins form förstörs och funktionen går förlorad.' },
      { term: 'aktivt ställe', text: 'Den del av ett enzym där substratet binds.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök osmos',
      steps: [
        { label: '1. Förbered', text: 'Lägg potatisstavar i saltvatten och i rent vatten.' },
        { label: '2. Vänta', text: 'Låt stå i 30 minuter.' },
        { label: '3. Mät', text: 'Mät längd och styvhet före och efter.' },
        { label: '4. Jämför', text: 'Staven i saltvatten blir slapp, den i vatten styv.' },
        { label: '5. Förklara', text: 'Vatten lämnar cellerna i saltlösning och tas upp i rent vatten.' },
      ],
    },
    connections: [
      'Celltransport knyter ihop kemi och fysiologi och förklarar vätskebalans och nervsignaler.',
      'Kapitlet förbereder arbetet med njurar och homeostas i åk 9.',
    ],
    summary: [
      'Membranet reglerar transport. Diffusion och osmos sker passivt, medan aktiv transport kräver energi.',
      'Enzymer är specifika katalysatorer som påverkas av temperatur, pH och hämmare och kan denatureras.',
    ],
    exam: [
      'Kunna förklara membranets uppbyggnad.',
      'Kunna skilja på diffusion och aktiv transport.',
      'Kunna förklara osmos med ett exempel.',
      'Kunna förklara vad som händer vid denaturering.',
      'Kunna förklara hur pH påverkar enzym.',
      'Kunna beskriva två typer av hämning.',
    ],
    process: {
      title: 'Undersök diffusion och osmos i en cell',
      steps: [
        { label: '1. Förbered prov', text: 'Lägg potatisstavar eller röda blodkroppar i lösningar med olika salthalt. Använd samma storlek på bitarna så att jämförelsen blir rättvis.' },
        { label: '2. Mät utgångsläget', text: 'Väg stavarna eller mät deras längd före försöket. Utgångsvärdet behövs för att kunna beräkna förändringen i procent.' },
        { label: '3. Vänta och observera', text: 'Låt proven ligga i lösningarna en bestämd tid, till exempel trettio minuter. Under tiden rör sig vatten och lösta ämnen över membranet.' },
        { label: '4. Mät förändringen', text: 'Väg eller mät stavarna igen och jämför med utgångsvärdet. En stav som blivit tyngre har tagit upp vatten genom osmos.' },
        { label: '5. Förklara riktningen', text: 'Avgör åt vilket håll vattnet rört sig. Vatten går mot högre koncentration av lösta ämnen, alltså från den svagare till den starkare lösningen.' },
        { label: '6. Koppla till celler', text: 'Jämför med vad som händer i kroppens celler. I saltvatten krymper cellerna, i rent vatten sväller de och kan brista, vilket är skälet till att kroppens vätskor har bestämd salthalt.' },
      ],
      note: 'Enzymer är proteiner som påskyndar reaktioner utan att själva förbrukas. De har en aktiv yta som passar substratet, och verkan avtar vid för hög temperatur eller fel pH eftersom formen förändras.',
    },
    model: {
      title: 'Modell: transport och enzymverkan',
      formula: 'osmos: vatten → högre halt lösta ämnen',
      symbols: [
        { symbol: 'koncentrationsgradient', meaning: 'skillnad i halt mellan två områden, driver diffusion' },
        { symbol: 'halvgenomsläppligt membran', meaning: 'membran som släpper igenom vatten men inte alla lösta ämnen' },
        { symbol: 'aktiv transport', meaning: 'transport mot gradienten med hjälp av ATP' },
        { symbol: 'enzym', meaning: 'protein som sänker aktiveringsenergin och påskyndar en reaktion' },
      ],
      note: 'Enzymer är specifika: laktas bryter ned laktos men inte stärkelse. Vid laktosintolerans saknas enzymet, och sockerarten passerar vidare till tarmbakterierna som bildar gas.',
    },
    misconceptions: [
      { myth: 'Osmos är samma sak som diffusion av salt.', correction: 'Osmos avser vattnets rörelse över ett halvgenomsläppligt membran. Saltet kan röra sig genom diffusion, men det är vattnet som driver osmos.' },
      { myth: 'Celler sväller i saltvatten.', correction: 'I saltvatten är halten lösta ämnen högre utanför cellen, så vatten lämnar cellen och den krymper. I rent vatten sker det motsatta.' },
      { myth: 'Enzymer förbrukas när de används.', correction: 'Enzymet finns kvar efter reaktionen och kan användas igen. Därför räcker en liten mängd enzym för att omvandla stora mängder substrat.' },
      { myth: 'Högre temperatur gör alltid enzymer effektivare.', correction: 'Verkan ökar med temperaturen upp till en optimal punkt, men vid högre temperatur denatureras proteinet och enzymet slutar fungera.' },
    ],

    pitfall: {
      myth: 'Att alla ämnen kan passera membranet fritt och att enzymer förbrukas i reaktionen.',
      correction: 'Membranet släpper igenom vissa ämnen selektivt, och enzymer finns kvar efter reaktionen.',
    },
    inquiry: 'Undersök osmos i potatisstavar med olika salthalter och beräkna längdförändring. Rita graf.',
    assessment: 'Du visar att du kan området när du kan förklara transport över membran och enzymers funktion.',
  },

  'Fotosyntes och cellandning – fördjupning': {
    figures: ['fotosyntes'],
    intro: [
      'Fotosyntes och cellandning är cellens två centrala energiprocesser. Fotosyntesen lagrar ljusenergi i socker, medan cellandningen frigör energin igen. Tillsammans bildar de ett kretslopp av energi och materia.',
      'I det här kapitlet lär du dig hur reaktionerna är kopplade till cellens organeller och varför syre och koldioxid är avgörande.',
    ],
    parts: [
      {
        heading: 'Fotosyntesens två steg',
        paragraphs: [
          'Fotosyntesen sker i kloroplasterna. I ljusreaktionerna fångas ljus av klorofyll och vatten spjälkas så att syre bildas och energibärare fylls på. I mörkerreaktionerna används energin för att binda koldioxid till socker.',
          'Därför påverkas fotosyntesen av ljus, koldioxidhalt och temperatur. Vid höga temperaturer kan enzymen skadas och fotosyntesen avta, trots att ljuset är starkt.',
          'Ljusreaktionerna sker i kloroplastens inre membran, där klorofyll fångar in ljusenergi. Energin används för att spjälka vatten, och syret som bildas lämnar växten genom bladets klyvöppningar.',
          'Calvincykeln sker i kloroplastens vätska och kallas ibland för mörkerreaktionen, trots att den inte kräver mörker. Den behöver ATP och NADPH från ljusreaktionerna och stannar därför när ljuset försvinner.',
          'Växtens färg berättar vilka våglängder som används: klorofyllet tar upp rött och blått ljus men reflekterar grönt. Därför ser bladen gröna ut för oss, trots att det gröna ljuset är det som växten utnyttjar sämst. I rött ljus kan fotosyntesen ändå bli effektiv eftersom det röda ljuset absorberas starkt.',
        ],
      },
      {
        heading: 'Cellandningens steg',
        paragraphs: [
          'Cellandningen börjar med glykolys i cytoplasman, fortsätter i mitokondrierna och slutar med elektrontransport där syre tar emot elektroner och vatten bildas. Energin lagras tillfälligt i ATP.',
          'Utan syre kan cellen bara utnyttja en liten del av sockrets energi genom jäsning, som ger mjölksyra eller etanol. Därför är syre nödvändigt för effektiv energifrigöring.',
          'Glykolysen sker i cellens cytoplasma och delar glukos i mindre molekyler utan att syre behövs. Steget ger en liten mängd ATP och är gemensamt för både syrekrävande och syrefri nedbrytning.',
          'I citronsyracykeln frigörs koldioxid och elektroner flyttas över till bärarmolekyler. I elektrontransportkedjan tar syre emot elektronerna, och där bildas merparten av cellens ATP.',
          'Syrefri nedbrytning sker när syre saknas, till exempel i en hårt arbetande muskel. Då omvandlas glukos bara delvis och mjölksyra bildas som restprodukt. Det ger mycket mindre ATP per glukos än den syrekrävande nedbrytningen, vilket förklarar varför musklerna inte kan arbeta hur länge som helst utan tillräcklig syretillförsel.',
        ],
      },
      {
        heading: 'Sambandet mellan processerna',
        paragraphs: [
          'Fotosyntesen och cellandningen är motsatta processer men sker i olika organismer och organeller. Växten gör båda: den fotosyntetiserar i ljuset och andas hela dygnet. Därför avger en växt koldioxid på natten.',
          'Globalt binder fotosyntesen kol i biomassa och cellandningen frigör det igen. Förbränning av fossila bränslen tillför kol som varit bundet i miljoner år och rubbar balansen.',
          'Fotosyntesen binder energi i socker medan cellandningen frigör den igen, och tillsammans bildar de ett kretslopp för kol och syre. I ett slutet system skulle mängderna av varje ämne därför hålla sig förhållandevis stabila.',
          'Tillväxt sker bara när fotosyntesen ger mer socker än cellandningen förbrukar. Under vintern och i mörker vänder nettot, och växten lever då på stärkelse som lagrats under sommaren.',
        ],
      },
    ],
    concepts: [
      { term: 'ljusreaktion', text: 'Steget i fotosyntesen där ljus fångas och vatten spjälkas så att syre bildas.' },
      { term: 'mörkerreaktion', text: 'Steget i fotosyntesen där koldioxid binds till socker med hjälp av energibärare.' },
      { term: 'glykolys', text: 'Det första steget i cellandningen där socker delas i cytoplasman.' },
      { term: 'ATP', text: 'Cellens energibärare som driver energikrävande processer.' },
      { term: 'jäsning', text: 'Nedbrytning av socker utan syre som ger lite energi och mjölksyra eller etanol.' },
    ],
    example: {
      title: 'Genomfört exempel: mät fotosyntes med syrebildning',
      steps: [
        { label: '1. Förbered', text: 'Lägg vattenpest i vatten med bikarbonat och en lampa.' },
        { label: '2. Mät', text: 'Räkna bubblor per minut vid olika ljusavstånd.' },
        { label: '3. Variera', text: 'Ändra avstånd och temperatur.' },
        { label: '4. Rita graf', text: 'Sätt antal bubblor mot ljusstyrka.' },
        { label: '5. Slutsats', text: 'Fotosyntesen ökar med ljus upp till en gräns, då andra faktorer begränsar.' },
      ],
    },
    connections: [
      'Processerna knyter ihop cellbiologi med ekologi och klimat och förklarar kolets kretslopp.',
      'Kapitlet förbereder arbetet med växtfysiologi och energi i åk 9.',
    ],
    summary: [
      'Fotosyntesen sker i kloroplaster i två steg och lagrar energi i socker. Cellandningen frigör energin i mitokondrierna med hjälp av syre.',
      'Processerna är motsatta men sammankopplade, och tillsammans driver de kolets kretslopp.',
    ],
    exam: [
      'Kunna beskriva fotosyntesens två steg.',
      'Kunna beskriva cellandningens huvudsteg.',
      'Kunna förklara varför syre behövs i cellandningen.',
      'Kunna förklara vad jäsning ger och när den sker.',
      'Kunna förklara varför en växt avger koldioxid på natten.',
      'Kunna koppla processerna till kolets kretslopp.',
    ],
    process: {
      title: 'Följ energin genom fotosyntes och cellandning',
      steps: [
        { label: '1. Ljuset fångas', text: 'Klorofyll i kloroplastens membran absorberar ljus, främst rött och blått. Energin används för att spjälka vatten och frigöra elektroner.' },
        { label: '2. ATP och NADPH bildas', text: 'I ljusreaktionerna lagras energin tillfälligt i ATP och NADPH. Syre bildas som biprodukt när vattnet spjälkas, och det lämnar bladet genom klyvöppningarna.' },
        { label: '3. Socker byggs', text: 'I Calvincykeln används ATP och NADPH för att binda koldioxid till socker. Reaktionen kräver inte ljus direkt men pågår bara så länge energin räcker.' },
        { label: '4. Sockret används eller lagras', text: 'Växten använder glukos för tillväxt eller lagrar den som stärkelse och cellulosa. En del transporteras till rötter och frukter för senare bruk.' },
        { label: '5. Cellandningen frigör energin', text: 'I mitokondrien bryts glukos ned i flera steg med syre som mottagare. Energin överförs till ATP, och koldioxid och vatten bildas som restprodukter.' },
        { label: '6. Jämför flödena', text: 'Ställ upp en budget för syre och koldioxid över dygnet. I dagsljus binder växten mer kol än den släpper ut, medan nettot blir negativt på natten.' },
      ],
      note: 'Fotosyntesen och cellandningen är inte varandras exakta spegelbilder i detalj, men på övergripande nivå är de motsatta processer. Fotosyntesen bygger upp och cellandningen bryter ned.',
    },
    model: {
      title: 'Modell: energiomvandling i cellen',
      formula: '6 CO₂ + 6 H₂O + ljus → C₆H₁₂O₆ + 6 O₂',
      symbols: [
        { symbol: 'klorofyll', meaning: 'pigment som absorberar ljusenergi i kloroplasten' },
        { symbol: 'ATP', meaning: 'energibärare som bildas i både fotosyntes och cellandning' },
        { symbol: 'Calvincykeln', meaning: 'reaktionskedja där koldioxid binds till socker' },
        { symbol: 'mitokondrie', meaning: 'organell där cellandningen sker' },
      ],
      note: 'Cellandningen delas i glykolys, citronsyracykeln och elektrontransportkedjan. Syre behövs först i det sista steget, där det tar emot elektroner och bildar vatten.',
    },
    misconceptions: [
      { myth: 'Fotosyntesen sker bara i ljuset och cellandningen bara i mörker.', correction: 'Fotosyntesen kräver ljus, men cellandningen pågår hela dygnet i alla levande celler. Därför avger växter koldioxid även i dagsljus.' },
      { myth: 'Växter andas inte eftersom de producerar syre.', correction: 'Växter andas hela tiden och förbrukar syre. I dagsljus är produktionen större än förbrukningen, vilket gör att nettot blir ett syreöverskott.' },
      { myth: 'Cellandningen sker bara i djurceller.', correction: 'Cellandning sker i nästan alla levande celler, även växtceller. Utan den skulle växten inte kunna använda energin i sitt eget socker.' },
      { myth: 'Syre bildas av koldioxiden i luften.', correction: 'Syret kommer från vattnet som spjälkas i ljusreaktionerna. Koldioxiden används i stället för att bygga socker.' },
    ],

    pitfall: {
      myth: 'Att växter bara fotosyntetiserar och inte andas, och att fotosyntesen bara kräver ljus.',
      correction: 'Växter andas hela dygnet och fotosyntesen begränsas också av koldioxid och temperatur.',
    },
    inquiry: 'Mät syrebildning från vattenpest vid olika ljusstyrka och identifiera den begränsande faktorn.',
    assessment: 'Du visar att du kan området när du kan förklara fotosyntes och cellandning och deras samspel.',
  },

  'Cirkulation och gasutbyte – fördjupning': {
    figures: ['blodomlopp'],
    intro: [
      'Cirkulation och andning samverkar för att förse cellerna med syre och föra bort koldioxid. Hjärtat pumpar, lungorna syresätter och kapillärerna möjliggör utbyte.',
      'I det här kapitlet lär du dig hur blodtryck, flöde och gasutbyte regleras och vad som händer vid sjukdomar.',
    ],
    parts: [
      {
        heading: 'Hjärtat och blodtrycket',
        paragraphs: [
          'Hjärtat pumpar i två kretslopp. Blodtrycket beror på hjärtats minutvolym och kärlens motstånd. Vid arbete ökar minutvolymen genom högre puls och slagvolym. Blodtrycket regleras av nerver och hormoner. Vid blodförlust drar kärlen samman för att hålla trycket uppe. Högt blodtryck belastar hjärta och kärl och ökar risken för stroke.',
          'Hjärtat arbetar i två faser: en där kamrarna drar ihop sig och pressar ut blodet och en där hjärtat slappnar av och fylls. Klaffarna ser till att blodet bara kan röra sig åt ett enda håll.',
          'Trycket är högst i kroppspulsådern och sjunker successivt när blodet passerar allt mindre kärl. I venerna är trycket så lågt att blodet behöver hjälp av musklerna för att orka tillbaka till hjärtat.',
        ],
      },
      {
        heading: 'Gasutbyte i lungorna',
        paragraphs: [
          'Gasutbytet sker genom diffusion över tunna alveolväggar. Syre går in i blodet och koldioxid ut. Diffusionen drivs av skillnader i partialtryck, vilket innebär att gasernas andel i luften och blodet styr riktningen.',
          'Vid sjukdomar som astma och KOL blir luftvägarna trängre eller alveolerna skadade, vilket försämrar gasutbytet. Rökning påskyndar nedbrytningen av alveolerna och ökar risken för sjukdom.',
          'Lungblåsorna är klädda med ett tunt lager vätska och membranet mot kapillärerna är mycket tunt. Den korta diffusionsvägen och den stora sammanlagda ytan gör att gasutbytet hinner ske på bråkdelen av en sekund.',
          'Luften byts ut genom att bröstkorgen vidgas och diafragman sänks, så att trycket i lungorna blir lägre än utanför kroppen. Vid utandning sker det motsatta och luften pressas ut igen.',
          'Koldioxid transporteras till största delen som bikarbonat i blodet, inte bara löst i plasman. När blodet når lungorna omvandlas bikarbonatet tillbaka till koldioxid som diffunderar ut i lungblåsorna. Det gör att kroppen kan transportera mycket mer koldioxid än vad som skulle rymmas löst i vätskan.',
        ],
      },
      {
        heading: 'Reglering och livsstil',
        paragraphs: [
          'Andningen styrs av koldioxidhalten i blodet, som påverkar andningscentrum i hjärnstammen. Vid hög koldioxidhalt ökar andningen. Syrebrist kan också stimulera andningen men är en svagare signal.',
          'Motion stärker hjärtat och förbättrar syreupptagningen, medan rökning, stillasittande och ohälsosam kost ökar risken för hjärt- och kärlsjukdomar. Livsstil påverkar alltså både cirkulation och andning direkt.',
          'Andning och hjärtfrekvens styrs av signaler från hjärnstammen, som avläser halterna av syre och koldioxid i blodet. Vid ansträngning ökar både andningsdjup och hjärtfrekvens redan innan behovet har hunnit uppstå.',
          'Rökning, stillasittande och ensidig kost ökar risken för hjärt- och kärlsjukdomar genom att skada kärlväggarna. Regelbunden rörelse och rökstopp förbättrar både blodtryck och blodfetter.',
          'Vid kraftig blodförlust eller uttorkning minskar blodvolymen och trycket faller. Kroppen försöker då kompensera genom att dra ihop kärlen och öka hjärtfrekvensen, men på lång sikt krävs att vätskevolymen återställs genom dryck. Samma mekanism förklarar varför man kan bli yr när man reser sig snabbt, eftersom blodet inte hinner med upp till hjärnan.',
        ],
      },
    ],
    concepts: [
      { term: 'minutvolym', text: 'Den blodvolym hjärtat pumpar per minut.' },
      { term: 'partialtryck', text: 'En gas andel av det totala trycket, som styr diffusionen.' },
      { term: 'alveol', text: 'Liten lungblåsa där gasutbyte sker.' },
      { term: 'andningscentrum', text: 'Område i hjärnstammen som styr andningens djup och frekvens.' },
      { term: 'blodtryck', text: 'Trycket som blodet utövar mot kärlväggarna.' },
    ],
    example: {
      title: 'Genomfört exempel: mät puls och andning',
      steps: [
        { label: '1. Vila', text: 'Mät puls och andningsfrekvens i vila.' },
        { label: '2. Arbete', text: 'Genomför tre minuters ansträngning.' },
        { label: '3. Mät direkt', text: 'Mät puls och andning omedelbart efter.' },
        { label: '4. Mät återhämtning', text: 'Mät varje minut tills värdena närmar sig vila.' },
        { label: '5. Förklara', text: 'Ökningen beror på cellernas syrebehov och koldioxidbildning.' },
      ],
    },
    connections: [
      'Cirkulation och gasutbyte knyter ihop organsystem med cellandning och livsstil.',
      'Kapitlet förbereder arbetet med hälsa och sjukdomar i åk 9.',
    ],
    summary: [
      'Hjärtat pumpar i två kretslopp, och blodtrycket beror på minutvolym och kärlmotstånd. Gasutbytet sker genom diffusion i alveolerna.',
      'Andningen styrs av koldioxidhalten, och livsstil påverkar cirkulation och andning.',
    ],
    exam: [
      'Kunna förklara vad minutvolym är.',
      'Kunna förklara hur blodtrycket regleras.',
      'Kunna förklara diffusion i alveolerna.',
      'Kunna förklara vad som styr andningen.',
      'Kunna ge exempel på sjukdomar som försämrar gasutbytet.',
      'Kunna resonera om livsstilens betydelse.',
    ],
    process: {
      title: 'Följ blodet genom kretsloppet',
      steps: [
        { label: '1. Blodet kommer tillbaka', text: 'Syrefattigt blod samlas i höger förmak från kroppens vener. Trycket är lågt, och blodet rör sig huvudsakligen genom att musklerna pressar venerna.' },
        { label: '2. Höger kammare pumpar till lungorna', text: 'Kammaren drar ihop sig och skickar blodet genom lungartären. Där delas det upp i allt mindre kärl och når lungblåsornas kapillärer.' },
        { label: '3. Gasutbyte i lungorna', text: 'Syre diffunderar från luften i lungblåsorna in i blodet, medan koldioxid diffunderar ut. Utbytet drivs av skillnader i partialtryck, inte av aktiv transport.' },
        { label: '4. Syrerikt blod tillbaka', text: 'Blodet återvänder till vänster förmak och går vidare till vänster kammare. Därifrån pumpas det ut i kroppspulsådern med högt tryck.' },
        { label: '5. Ut i vävnaderna', text: 'I kapillärerna lämnar syret blodet och går in i cellerna, samtidigt som koldioxid tas upp. Blodet blir åter syrefattigt och rör sig mot hjärtat igen.' },
        { label: '6. Reglera flödet', text: 'Hjärtfrekvens och kärldiameter anpassas efter behov. Vid arbete ökar både slagvolymen och antalet slag, och blodflödet styrs om till de muskler som arbetar.' },
      ],
      note: 'Hjärtat har fyra rum och två kretslopp: ett lungkretslopp med lågt tryck och ett systemkretslopp med högt tryck. Blodtrycket anges som systoliskt och diastoliskt tryck, till exempel 120/80.',
    },
    model: {
      title: 'Modell: blodtryck och flöde',
      formula: 'blodtryck = hjärtminutvolym × kärlmotstånd',
      symbols: [
        { symbol: 'slagvolym', meaning: 'mängden blod som hjärtat pumpar ut vid varje slag' },
        { symbol: 'minutvolym', meaning: 'slagvolym gånger antalet slag per minut' },
        { symbol: 'systoliskt tryck', meaning: 'det högsta trycket, när hjärtat drar ihop sig' },
        { symbol: 'diastoliskt tryck', meaning: 'det lägsta trycket, när hjärtat slappnar av' },
      ],
      note: 'Blodtrycket beror på hur mycket hjärtat pumpar och hur trånga kärlen är. Förlust av vätska eller förträngning i kärlen i kärlen höjer trycket, medan vidgade kärl sänker det.',
    },
    misconceptions: [
      { myth: 'Hjärtat suger blodet tillbaka från kroppen.', correction: 'Hjärtat pumpar ut blodet, och återflödet sker främst genom att bröstkorgen och musklerna pressar venerna. Därför kan blodtrycket falla vid snabb resning.' },
      { myth: 'Blodet i artärer är alltid syrerikt.', correction: 'Det gäller i systemkretsloppet, men lungartären leder syrefattigt blod. Artär och ven anger riktning mot eller från hjärtat, inte syrehalten.' },
      { myth: 'Gasutbytet i lungorna kräver aktiv transport.', correction: 'Utbytet sker genom diffusion över ett tunt membran. Skillnaden i partialtryck räcker för att syre ska gå in och koldioxid ut.' },
      { myth: 'Ett högre blodtryck betyder alltid bättre cirkulation.', correction: 'För högt tryck belastar hjärta och kärl och ökar risken för skador. Optimalt tryck är det som ger tillräckligt flöde utan att belasta kärlen.' },
    ],

    pitfall: {
      myth: 'Att andningen styrs av syrebrist och att blodtryck är konstant under dygnet.',
      correction: 'Koldioxidhalten är den viktigaste signalen, och blodtrycket varierar med aktivitet och reglering.',
    },
    inquiry: 'Mät puls och andningsfrekvens före, under och efter arbete och förklara skillnaderna.',
    assessment: 'Du visar att du kan området när du kan förklara cirkulation, gasutbyte och deras reglering.',
  },

  'Immunförsvaret och sjukdomar': {
    figures: ['vaccin'],
    intro: [
      'Immunförsvaret skyddar mot bakterier, virus, svampar och parasiter. Det består av flera lager och kan skilja på eget och främmande. När systemet felar uppstår infektioner, allergier eller autoimmuna sjukdomar.',
      'I det här kapitlet lär du dig om försvarets celler, inflammation och hur vaccination ger skydd.',
    ],
    parts: [
      {
        heading: 'Medfödd och förvärvad immunitet',
        paragraphs: [
          'Den medfödda immuniteten reagerar snabbt och likartat mot många smittämnen. Hud, slemhinnor, makrofager och inflammation ingår. Den förvärvade immuniteten är specifik och bygger på lymfocyter med antikroppar och minnesceller.',
          'B-lymfocyter bildar antikroppar, medan T-lymfocyter kan döda infekterade celler. Efter infektionen finns minnesceller kvar, vilket ger långvarigt skydd mot samma smitta.',
          'Det medfödda försvaret finns färdigt från födseln och reagerar snabbt men utan att skilja mellan olika smittämnen. Hud, slemhinnor och vita blodkroppar som äter upp inkräktare är viktiga delar av det.',
          'Det förvärvade försvaret byggs upp under livet och riktas mot en bestämd patogen. Det tar längre tid första gången, men minnescellerna gör att nästa svar kommer snabbare och starkare.',
        ],
      },
      {
        heading: 'Inflammation och feber',
        paragraphs: [
          'Vid inflammation vidgas blodkärlen och vita blodkroppar vandrar ut i vävnaden. Det ger rodnad, värme och svullnad. Feber höjer kroppstemperaturen och kan hämma mikroorganismer samtidigt som immunförsvaret aktiveras.',
          'Allergi uppstår när immunförsvaret reagerar på ofarliga ämnen som pollen. Autoimmuna sjukdomar uppstår när försvaret angriper kroppens egen vävnad. Båda visar att regleringen av immunförsvaret är avgörande.',
          'Vid en inflammation vidgas blodkärlen och mer blod strömmar till området, som blir rött, varmt och svullet. Samtidigt lockas vita blodkroppar dit för att bekämpa smittämnet på plats.',
          'Feber innebär att kroppens temperatur höjs och att hypotalamus ställer om sitt börvärde. Måttlig feber kan göra det svårare för bakterier att föröka sig, medan mycket hög feber i stället blir farlig för kroppen.',
          'Slemhinnor och hud utgör den första barriären, och de kompletteras av saliv och magsyra som dödar många smittämnen innan de hinner etablera sig. Först när en patogen tar sig förbi barriärerna kallas de vita blodkropparna in och en inflammation uppstår. Därför är god hygien ofta effektivare än behandling när smittan redan spridit sig.',
        ],
      },
      {
        heading: 'Vaccin och resistens',
        paragraphs: [
          'Vaccin ger immunförsvaret en förhandsvisning och skapar minnesceller utan sjukdom. Flockimmunitet skyddar dem som inte kan vaccineras. Antibiotika behandlar bakterier men inte virus.',
          'Överanvändning av antibiotika gynnar resistenta bakterier, vilket är ett globalt hot. Därför är korrekt användning, hygien och vaccination viktiga åtgärder för att behålla behandlingseffekten.',
          'Ett vaccin innehåller ett ofarligt antigen som kroppen kan reagera på utan att bli sjuk. Efter vaccination finns antikroppar och minnesceller kvar, redo att svara om det verkliga smittämnet dyker upp.',
          'Bakterier kan föra över gener till varandra, även mellan olika arter, vilket gör att resistens kan spridas snabbt. Därför behövs både minskad antibiotikaanvändning och gott smittskydd inom vård och djurhållning.',
          'Vaccinationsprogram följs upp genom att man jämför antalet fall före och efter införandet och samtidigt övervakar biverkningar. Om vaccinationstäckningen sjunker i ett område kan sjukdomen komma tillbaka, även om den varit nästan borta i decennier. Det har hänt flera gånger med mässling, vilket visar att skyddet är en färskvara som måste underhållas.',
        ],
      },
    ],
    concepts: [
      { term: 'medfödd immunitet', text: 'Det snabba, ospecifika försvar som finns från födelsen.' },
      { term: 'förvärvad immunitet', text: 'Det specifika försvar som byggs upp efter kontakt med ett smittämne.' },
      { term: 'makrofag', text: 'En cell som tar upp och bryter ned smittämnen och döda celler.' },
      { term: 'allergi', text: 'När immunförsvaret reagerar på ett ofarligt ämne.' },
      { term: 'autoimmun sjukdom', text: 'När immunförsvaret angriper kroppens egen vävnad.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en infektion',
      steps: [
        { label: '1. Inträde', text: 'Bakterier kommer in genom ett sår.' },
        { label: '2. Inflammation', text: 'Rodnad och svullnad uppstår och vita blodkroppar vandrar dit.' },
        { label: '3. Specifikt försvar', text: 'Lymfocyter aktiveras och antikroppar bildas.' },
        { label: '4. Tillfrisknande', text: 'Smittämnet elimineras och vävnaden läker.' },
        { label: '5. Minne', text: 'Minnesceller finns kvar och ger snabbare svar nästa gång.' },
      ],
    },
    connections: [
      'Immunförsvaret knyter ihop cellbiologi med folkhälsa och resistensfrågor.',
      'Kapitlet förbereder arbetet med vaccin och global hälsa i åk 9.',
    ],
    summary: [
      'Immunförsvaret har en medfödd och en förvärvad del. Inflammation och feber är en del av försvaret, och minnesceller ger långvarigt skydd.',
      'Allergi och autoimmuna sjukdomar visar hur viktig regleringen är. Vaccin och korrekt antibiotikaanvändning motverkar sjukdom och resistens.',
    ],
    exam: [
      'Kunna skilja på medfödd och förvärvad immunitet.',
      'Kunna förklara vad B- och T-lymfocyter gör.',
      'Kunna förklara varför feber uppstår.',
      'Kunna förklara vad allergi är.',
      'Kunna förklara hur vaccin ger skydd.',
      'Kunna resonera om antibiotikaresistens.',
    ],
    process: {
      title: 'Förklara hur en sjukdom kan undvikas',
      steps: [
        { label: '1. Bestäm smittväg', text: 'Ta reda på om smittan sprids via luft, vatten, mat, blod eller kontakt. Smittvägen avgör vilka åtgärder som faktiskt hjälper.' },
        { label: '2. Bedöm smittsamhet', text: 'Uppskatta hur många en smittad person i genomsnitt smittar, det så kallade R-talet. Är talet över ett växer epidemin, under ett avtar den.' },
        { label: '3. Bryt smittkedjan', text: 'Välj åtgärder som bryter smittvägen: handtvätt, ventilation, mask, vattenrening eller skyddsutrustning. Åtgärden ska passa just den smittvägen.' },
        { label: '4. Bygg immunitet', text: 'Vaccin gör att kroppen har antikroppar och minnesceller redan vid smittotillfället. Ju fler som är immuna, desto svårare får smittan att spridas vidare.' },
        { label: '5. Behandla rätt', text: 'Vid bakterier kan antibiotika hjälpa, men vid virus behövs andra läkemedel eller egen läkning. Fel användning av antibiotika driver på resistens.' },
        { label: '6. Följ upp och anpassa', text: 'Mät antalet fall över tid och justera åtgärderna. Smittskydd bygger på återkoppling, eftersom förutsättningarna ändras under en epidemi.' },
      ],
      note: 'Flockimmunitet innebär att tillräckligt många är immuna för att smittan inte ska få fäste. Tröskeln beror på hur smittsam sjukdomen är och blir högre ju mer smittsam den är.',
    },
    model: {
      title: 'Modell: smitta och immunitet',
      formula: 'R = smittsamhet × kontakter × andel mottagliga',
      symbols: [
        { symbol: 'R-tal', meaning: 'genomsnittligt antal personer en smittad person smittar' },
        { symbol: 'antigen', meaning: 'del av patogenen som immunförsvaret känner igen' },
        { symbol: 'antikropp', meaning: 'protein som binder specifikt till antigenet' },
        { symbol: 'flockimmunitet', meaning: 'tillräcklig andel immuna för att smittan ska bromsas' },
      ],
      note: 'Antibiotikaresistens uppstår när bakterier med ärftlig motståndskraft överlever behandlingen. Därför ska antibiotika bara användas när det behövs och behandlingen fullföljas.',
    },
    misconceptions: [
      { myth: 'Man blir immun mot alla sjukdomar man haft.', correction: 'Immunitet gäller den specifika patogenen. Mässling ger inte skydd mot influensa, och vissa patogener förändras så att skyddet avtar.' },
      { myth: 'Vaccin tar bort immunförsvaret.', correction: 'Vaccin tränar immunförsvaret att känna igen patogenen. Kroppen bildar antikroppar och minnesceller precis som vid en infektion, men utan sjukdom.' },
      { myth: 'Antibiotika förebygger alla infektioner.', correction: 'Antibiotika förebygger inte infektioner och verkar inte mot virus. Förebyggande handlar i stället om hygien, vaccination och smittskydd.' },
      { myth: 'En sjukdom är ofarlig om få blir allvarligt sjuka.', correction: 'Även en sjukdom som är mild för de flesta kan överbelasta vården och skada riskgrupper. Därför vägs hela befolkningens skydd in.' },
    ],

    pitfall: {
      myth: 'Att feber alltid är farlig och att immunförsvaret bara består av antikroppar.',
      correction: 'Feber är en del av försvaret, och immunförsvaret består av många celltyper utöver antikroppar.',
    },
    inquiry: 'Jämför smittspridning före och efter handtvätt i en modell med pulver och färg. Diskutera hygienens betydelse.',
    assessment: 'Du visar att du kan området när du kan förklara immunförsvarets delar och sjukdomars uppkomst.',
  },

  'Hormoner och reproduktion': {
    figures: ['menscykel'],
    intro: [
      'Hormoner reglerar reproduktion, tillväxt och ämnesomsättning. Hos människan styrs fortplantningen av ett samspel mellan hjärna, könskörtlar och livmoder, och hormonerna varierar i cykler.',
      'I det här kapitlet lär du dig hur könshormoner verkar och hur reproduktionen kan påverkas av hälsa och livsstil.',
    ],
    parts: [
      {
        heading: 'Hormonell styrning',
        paragraphs: [
          'Hypotalamus frisätter signaler till hypofysen, som styr könskörtlarna. Testiklar bildar testosteron och äggstockar bildar östrogen och progesteron. Hormonerna regleras med negativ återkoppling. Könshormonerna påverkar könsorganens utveckling, kroppsbehåring, muskelmassa och skelett. De påverkar också hjärnan och humöret, vilket märks under puberteten.',
          'Hormoner frisätts i små mängder och transporteras med blodet till celler som har matchande mottagare. Bara de celler med rätt receptor reagerar, vilket gör att samma hormon kan ge olika effekt i olika vävnader.',
          'Hormonerna regleras ofta i kedjor med återkoppling, där slutprodukten hämmar de tidigare stegen. En sådan reglering håller nivåerna stabila och förhindrar att systemet skenar iväg.',
          'Insulin och glukagon är två hormoner från bukspottkörteln som reglerar blodsockret åt varsitt håll. Insulin sänker halten genom att få cellerna att ta upp glukos, medan glukagon höjer den genom att frigöra glukos från levern. Tillsammans håller de blodsockret inom ett snävt intervall under hela dygnet, oavsett när man äter.',
        ],
      },
      {
        heading: 'Menscykeln',
        paragraphs: [
          'Menscykeln varar cirka 28 dagar och styrs av hormoner. Under första halvan mognar ett ägg och livmoderslemhinnan byggs upp. Ägglossningen sker ungefär i mitten, och om ägget inte befruktas stöts slemhinnan ut.',
          'Cykeln kan variera mellan individer och påverkas av stress, sjukdom och näring. Hormonella preventivmedel hindrar ägglossning och ändrar slemhinnan, vilket förhindrar graviditet. Preventivmedel skyddar inte mot sexuellt överförbara sjukdomar, och kondom är det skydd som även minskar smittorisk.',
          'Sexuell hälsa bygger på samtycke och ömsesidighet: båda parter ska vilja och kunna säga ja, och ett nej eller tvekan ska alltid respekteras. Kunskap om skydd, testning och samtycke gör det lättare att ta ansvar för sig själv och andra.',
          'Cykeln brukar räknas från mensens första dag och delas in i follikelfas, ägglossning och lutealfas. Längden varierar mest i follikelfasen, medan tiden efter ägglossningen är mer konstant.',
          'Livmoderslemhinnan byggs upp i takt med att östrogenet ökar, och progesteronet gör den sedan mottaglig för ett befruktat ägg. Uteblir befruktning stöts slemhinnan ut vid mensen.',
        ],
      },
      {
        heading: 'Fertilitet och hälsa',
        paragraphs: [
          'Fertilitet påverkas av ålder, hälsa och livsstil. Rökning, hög alkoholkonsumtion och övervikt kan minska fertiliteten hos både män och kvinnor. Regelbunden motion och god näring stödjer reproduktiv hälsa.',
          'Assisterad befruktning används vid ofrivillig barnlöshet och väcker etiska frågor om urval och tillgång. Kunskap om reproduktion gör det möjligt att fatta informerade beslut om sin egen hälsa.',
          'Fertiliteten påverkas av ålder, hormonbalans, sjukdomar och livsstil som rökning och sömnbrist. Både kvinnans och mannens faktorer spelar roll, vilket är skälet till att en utredning alltid omfattar båda parter.',
          'Preventivmedel verkar på olika sätt: vissa hindrar ägglossning, andra förändrar slemhinnan eller spermiernas rörlighet. Valet bygger på hälsa, behov och biverkningar snarare än på en enda lösning för alla.',
        ],
      },
    ],
    concepts: [
      { term: 'testosteron', text: 'Könshormon som bildas i testiklarna och styr manliga könskaraktärer.' },
      { term: 'östrogen', text: 'Könshormon som bildas i äggstockarna och styr kvinnliga könskaraktärer.' },
      { term: 'ägglossning', text: 'När en mogen äggcell lämnar äggstocken, ungefär i mitten av menscykeln.' },
      { term: 'fertil', text: 'Förmågan att bli gravid eller göra någon gravid.' },
      { term: 'negativ återkoppling', text: 'När höga hormonnivåer dämpar sin egen frisättning.' },
    ],
    example: {
      title: 'Genomfört exempel: följ menscykeln',
      steps: [
        { label: '1. Dag 1–5', text: 'Menstruation när slemhinnan stöts ut.' },
        { label: '2. Dag 6–13', text: 'Slemhinnan byggs upp och ägget mognar.' },
        { label: '3. Dag 14', text: 'Ägglossning sker.' },
        { label: '4. Dag 15–28', text: 'Gulkroppen bildar progesteron som stödjer slemhinnan.' },
        { label: '5. Utan befruktning', text: 'Hormonnivåerna sjunker och ny cykel börjar.' },
      ],
    },
    connections: [
      'Reproduktion knyter ihop hormoner, genetik och utveckling.',
      'Kapitlet förbereder arbetet med genetik och etik i åk 9.',
      'Kunskapen knyter också an till undervisning om sexualitet, samtycke och ansvar för egen och andras hälsa.',
    ],
    summary: [
      'Könshormoner bildas i könskörtlarna och regleras av hypofysen med negativ återkoppling. De styr utveckling och reproduktion.',
      'Menscykeln styrs av hormoner, och fertilitet påverkas av ålder, hälsa och livsstil.',
    ],
    exam: [
      'Kunna förklara hur könshormoner regleras.',
      'Kunna beskriva menscykelns faser.',
      'Kunna förklara när ägglossning sker.',
      'Kunna förklara hur hormonella preventivmedel verkar.',
      'Kunna ge tre faktorer som påverkar fertilitet.',
      'Kunna resonera om etiska frågor vid assisterad befruktning.',
    ],
    process: {
      title: 'Följ hormonsvaret genom menscykeln',
      steps: [
        { label: '1. Hypotalamus startar', text: 'Hypotalamus frisätter signalämnet GnRH, som får hypofysen att bilda FSH och LH. Därmed sätts en ny cykel igång.' },
        { label: '2. Folliklar mognar', text: 'FSH stimulerar folliklar i äggstocken att växa och bilda östrogen. Östrogenet bygger upp livmoderslemhinnan och gör den tjockare.' },
        { label: '3. Ägglossning', text: 'När östrogenet nått en hög nivå ökar LH kraftigt och ett moget ägg lossnar. Det sker ungefär två veckor in i cykeln.' },
        { label: '4. Gulkroppen bildas', text: 'Den kvarvarande follikeln blir en gulkropp som bildar progesteron. Hormonet håller kvar slemhinnan och förbereder den för ett befruktat ägg.' },
        { label: '5. Återkoppling avgör', text: 'Om ingen befruktning sker bryts gulkroppen ned, progesteronet sjunker och slemhinnan stöts av som mens. Låga nivåer gör att hypofysen åter börjar bilda FSH.' },
        { label: '6. Ny cykel börjar', text: 'Cykeln upprepas med ungefär en månads intervall, men längden varierar mellan individer och mellan månader. Det är variationen som gör det svårt att förutsäga ägglossningen exakt.' },
      ],
      note: 'Hormonerna styr varandra genom både positiv och negativ återkoppling. Östrogenets topp ger en positiv återkoppling som utlöser LH-toppen, medan progesteronet senare hämmar hypofysen.',
    },
    model: {
      title: 'Modell: hormonell cykel',
      formula: 'GnRH → FSH/LH → östrogen och progesteron',
      symbols: [
        { symbol: 'GnRH', meaning: 'signalämne från hypotalamus som styr hypofysen' },
        { symbol: 'FSH', meaning: 'hormon som får folliklar att mogna' },
        { symbol: 'LH', meaning: 'hormon som utlöser ägglossningen' },
        { symbol: 'progesteron', meaning: 'hormon som håller kvar livmoderslemhinnan' },
      ],
      note: 'Samma princip med hormoner i kedja finns i sköldkörtelns reglering och i stressystemet. Kedjan gör att en liten förändring högst upp kan få stor effekt längre ned.',
    },
    misconceptions: [
      { myth: 'Menscykeln är alltid 28 dagar.', correction: '28 dagar är ett genomsnitt. Normal variation är stor, och stress, sjukdom och viktförändringar kan påverka längden.' },
      { myth: 'Ägglossning sker alltid på dag 14.', correction: 'Ägglossningen sker ungefär två veckor före nästa mens, inte på en bestämd dag räknat från cykelns början. Därför varierar dagen mellan personer.' },
      { myth: 'Hormoner är bara viktiga för fortplantning.', correction: 'Könshormoner påverkar även skelett, muskler, hud och humör. Hormonsystemet styr dessutom ämnesomsättning, stress och sömn.' },
      { myth: 'P-piller ändrar kroppens hormoner på ett sätt som är farligt för alla.', correction: 'P-piller påverkar hormonnivåerna och kan ge biverkningar, men riskerna varierar mellan individer. Behandling vägs alltid mot nyttan av att undvika graviditet.' },
    ],

    pitfall: {
      myth: 'Att menscykeln alltid är 28 dagar och att hormoner bara påverkar könsorganen.',
      correction: 'Cykeln varierar mellan individer, och könshormoner påverkar hela kroppen inklusive skelett och hjärna.',
    },
    inquiry: 'Rita ett schema över menscykelns hormoner och markera ägglossning och menstruation.',
    assessment: 'Du visar att du kan området när du kan förklara hormonell reproduktion och dess påverkan på hälsan.',
  },

  'Genetik: replikation och proteinsyntes': {
    figures: ['dna'],
    intro: [
      'DNA kopieras före varje celldelning så att båda dottercellerna får samma arvsmassa. Informationen används sedan för att bygga proteiner i två steg: transkription och translation.',
      'I det här kapitlet lär du dig hur kopiering och proteinsyntes går till och vad som händer när fel uppstår.',
    ],
    parts: [
      {
        heading: 'Replikation',
        paragraphs: [
          'Vid replikation öppnas dubbelspiralen och varje sträng används som mall. Basparningen A–T och G–C säkerställer att kopian blir identisk. Enzymet DNA-polymeras bygger den nya strängen. Fel i kopieringen ger mutationer. Många fel rättas av cellens reparationssystem, men en del blir kvar och kan föras vidare om de finns i könsceller.',
          'Replikationen börjar vid bestämda startpunkter där dubbelsträngen öppnas. Varje sträng fungerar sedan som mall, och enzymet DNA-polymeras bygger en ny sträng med komplementära baser. Resultatet blir två kopior som var och en bär samma information som den ursprungliga arvsmassan.',
          'Felen som uppstår under kopieringen är få, eftersom polymeraset kontrollerar varje bas innan det går vidare. De fel som ändå slinker igenom kan repareras i efterhand, och först om reparationen misslyckas blir felet en bestående mutation som förs vidare till nästa celldelning.',
          'Eftersom varje ny sträng byggs mot en gammal kallas förloppet semikonservativt: varje dottercell får en gammal och en nytillverkad sträng. Det gör att informationen bevaras mycket säkert mellan celldelningarna. Vid celldelningen dras sedan de två kopiorna isär så att varje dottercell får en komplett uppsättning.',
        ],
      },
      {
        heading: 'Transkription och translation',
        paragraphs: [
          'Vid transkription kopieras en gen till mRNA i cellkärnan. Vid translation läses mRNA i tripletter, kodon, av ribosomer, och aminosyror kopplas samman till ett protein. Tre baser kodar för en aminosyra.',
          'Eftersom koden är universell kan bakterier användas för att producera mänskliga proteiner, som insulin. Det är grunden för bioteknisk läkemedelsproduktion.',
          'Transkriptionen styrs av signaler som visar var en gen börjar och slutar. Proteiner binder till startsekvensen och startar avläsningen, medan andra proteiner avgör hur ofta genen används. Därmed kan cellen producera olika mycket av samma protein vid olika tillfällen under dygnet.',
          'Vid translationen läses mRNA:t från en startsignal fram till en stoppsignal. Stoppsignalen avslutar bygget och släpper proteinet, som därefter viks till sin funktionella form och ibland måste modifieras innan det kan användas i cellen.',
        ],
      },
      {
        heading: 'Reglering och fel',
        paragraphs: [
          'Gener uttrycks olika i olika celler och vid olika tidpunkter. Regleringen sker genom att proteiner binder till DNA och styr avläsningen. Därför kan samma arvsmassa ge hundratals celltyper.',
          'En mutation kan ändra en aminosyra och därmed proteinets form och funktion. Vissa mutationer är neutrala, andra orsakar sjukdom. Kunskap om proteinsyntes förklarar varför små genetiska förändringar kan få stora konsekvenser.',
          'Celler med samma arvsmassa kan se helt olika ut eftersom olika gener är aktiva i olika vävnader. En muskelcell använder andra gener än en nervcell, trots att DNA:t är detsamma. Regleringen avgör alltså vilka proteiner som bildas, i vilken mängd och vid vilken tidpunkt.',
          'Mutationer kan uppstå av misstag vid kopiering eller genom yttre faktorer som UV-ljus och rökning. De flesta mutationer skadar inte, men om en mutation träffar en gen som styr celldelningen kan cellen börja dela sig okontrollerat och en tumör bildas.',
        ],
      },
    ],
    concepts: [
      { term: 'replikation', text: 'Kopiering av DNA före celldelning.' },
      { term: 'transkription', text: 'När en gen kopieras till mRNA i cellkärnan.' },
      { term: 'translation', text: 'När ribosomer bygger protein utifrån mRNA.' },
      { term: 'kodon', text: 'Tre baser i mRNA som kodar för en aminosyra.' },
      { term: 'genreglering', text: 'När cellen styr vilka gener som är aktiva.' },
    ],
    example: {
      title: 'Genomfört exempel: översätt ett kodon',
      steps: [
        { label: '1. Utgå från mRNA', text: 'Sekvensen AUG GCU UAA.' },
        { label: '2. Läs kodonen', text: 'AUG, GCU och UAA.' },
        { label: '3. Bestäm aminosyror', text: 'AUG ger metionin och GCU ger alanin.' },
        { label: '4. Stoppkodon', text: 'UAA avslutar translationen.' },
        { label: '5. Slutsats', text: 'Sekvensen bestämmer aminosyrornas ordning och därmed proteinet.' },
      ],
    },
    connections: [
      'Genetiken knyter ihop cellbiologi med ärftlighet och bioteknik.',
      'Kapitlet förbereder arbetet med mutationer och genteknik.',
      'Samma mekanismer förklarar både ärftlighet och varför läkemedel som insulin kan tillverkas med mikroorganismer.',
    ],
    summary: [
      'Replikation kopierar DNA med basparning som princip. Transkription gör mRNA och translation bygger protein i ribosomerna.',
      'Genreglering avgör vilka gener som används, och mutationer kan ändra proteinets funktion.',
    ],
    exam: [
      'Kunna förklara hur DNA kopieras.',
      'Kunna skilja på transkription och translation.',
      'Kunna förklara vad ett kodon är.',
      'Kunna förklara varför koden kallas universell.',
      'Kunna förklara vad genreglering innebär.',
      'Kunna resonera om varför mutationer kan ge sjukdom.',
    ],
    process: {
      title: 'Följ proteinsyntesen från gen till protein',
      steps: [
        { label: '1. DNA öppnas', text: 'Vid genen öppnas dubbelsträngen och en av strängarna fungerar som mall. Enzymet RNA-polymeras bygger en komplementär mRNA-kopia.' },
        { label: '2. Transkription', text: 'mRNA:t innehåller samma information som genen men med uracil i stället för tymin. Kopian klipps och skarvas innan den lämnar cellkärnan.' },
        { label: '3. mRNA lämnar kärnan', text: 'Kopian förs ut genom kärnporen till cytoplasman. Där söker den upp en ribosom, som är cellens proteinfabrik.' },
        { label: '4. Translation', text: 'Ribosomen läser mRNA:t i grupper om tre baser, kodoner. För varje kodon hämtas en motsvarande aminosyra av ett transport-RNA.' },
        { label: '5. Proteinet viks', text: 'Aminosyrorna binds ihop till en kedja som viker sig till en bestämd form. Vikningen kan kräva hjälp av andra proteiner och påverkas av miljön i cellen.' },
        { label: '6. Kontrollera och korrigera', text: 'Cellen kontrollerar kopian innan den används och bryter ned felaktigt mRNA. Skador i DNA kan repareras, men om de inte åtgärdas kan de ge en bestående mutation.' },
      ],
      note: 'Replikationen sker före celldelning och kopierar hela arvsmassan, medan transkriptionen kopierar en enskild gen vid behov. Det är skillnaden mellan att kopiera hela biblioteket och att låna en enda bok.',
    },
    model: {
      title: 'Modell: informationsflödet',
      formula: 'DNA → mRNA → protein → egenskap',
      symbols: [
        { symbol: 'replikation', meaning: 'kopiering av hela DNA:t inför celldelning' },
        { symbol: 'transkription', meaning: 'kopiering av en gen till mRNA' },
        { symbol: 'translation', meaning: 'bygge av protein utifrån mRNA vid ribosomen' },
        { symbol: 'kodon', meaning: 'tre baser som kodar för en aminosyra' },
      ],
      note: 'Det finns 64 olika kodoner men bara 20 aminosyror, så flera kodoner kan ge samma aminosyra. Därför kan en mutation i tredje basen ibland vara tyst och inte påverka proteinet.',
    },
    misconceptions: [
      { myth: 'Proteinet byggs direkt på DNA:t i cellkärnan.', correction: 'DNA:t avläses till mRNA, som förs ut till ribosomen i cytoplasman. Proteinet byggs alltså utanför kärnan.' },
      { myth: 'En gen ger alltid ett enda protein.', correction: 'Samma gen kan ge flera proteinvarianter genom alternativ skarvning. Dessutom regleras hur mycket och när genen används.' },
      { myth: 'Alla mutationer ändrar proteinets funktion.', correction: 'Många mutationer är tysta eftersom flera kodoner ger samma aminosyra. Andra kan ge ett ändrat protein, men effekten beror på var ändringen sker.' },
      { myth: 'Replikation och transkription är samma process.', correction: 'Replikation kopierar hela arvsmassan före celldelning, medan transkription kopierar en enda gen när proteinet behövs. Syftet och omfattningen skiljer sig.' },
    ],

    pitfall: {
      myth: 'Att en gen ger ett protein direkt och att alla gener är aktiva i alla celler.',
      correction: 'Proteinet byggs i två steg, och gener regleras så att olika celler använder olika gener.',
    },
    inquiry: 'Modellera proteinsyntes med pappersremsor och kodonkort och visa hur en mutation ändrar proteinet.',
    assessment: 'Du visar att du kan området när du kan förklara replikation och proteinsyntes och deras betydelse.',
  },

  'Nedärvning och genetiska sjukdomar': {
    figures: ['korsningsschema'],
    intro: [
      'Nedärvning följer mönster som kan beräknas med korsningsscheman. Vissa sjukdomar ärvs recessivt, andra dominant eller könsbundet. Genetisk rådgivning bygger på kunskap om dessa mönster.',
      'I det här kapitlet lär du dig analysera släktträd och beräkna sannolikheter för ärftliga egenskaper.',
    ],
    parts: [
      {
        heading: 'Autosomal nedärvning',
        paragraphs: [
          'Autosomala egenskaper finns på de 22 kromosomparen som inte är könskromosomer. Vid recessiv nedärvning behöver individen två kopior av allelen, medan dominant nedärvning ger egenskapen vid en kopia. Två bärare av en recessiv sjukdom har 25 procents risk per barn att få ett sjukt barn, 50 procent att få ett bärande barn och 25 procent att få ett barn utan allelen.',
          'Vid autosomal recessiv sjukdom måste båda allelerna vara förändrade för att sjukdomen ska bryta ut. Föräldrarna är då oftast friska bärare, vilket gör att sjukdomen kan dyka upp utan tidigare kända fall i släkten. Risken i varje graviditet är densamma, oavsett hur tidigare barn har drabbats.',
          'Vid autosomal dominant sjukdom räcker det med en enda förändrad allel. Har en förälder sjukdomen är risken att föra den vidare femtio procent vid varje graviditet, och sjukdomen syns då oftast i varje generation av släktträdet.',
        ],
      },
      {
        heading: 'Könsbunden nedärvning',
        paragraphs: [
          'Könskromosomerna är X och Y. Pojkar har en X och drabbas av recessiva X-bundna sjukdomar om deras enda X bär allelen. Flickor behöver två kopior och blir annars bärare.',
          'Blödarsjuka och rödfärgssvaghet är exempel. Därför är dessa sjukdomar vanligare hos pojkar, och en bärande mamma kan få sjuka söner men friska döttrar som bär allelen vidare.',
          'Pojkar har en X- och en Y-kromosom, medan flickor har två X-kromosomer. En förändrad allel på X-kromosomen får därför ingen motsvarande frisk allel att döljas av hos pojkar, och sjukdomen slår igenom direkt. Det förklarar varför könsbundna recessiva sjukdomar oftast drabbar pojkar.',
          'En flicka kan bara bli sjuk om hon ärver den förändrade allelen från både mor och far. Fadern måste då själv vara sjuk, eftersom han bara har en enda X-kromosom att föra vidare till sina döttrar. Därför är könsbundna recessiva sjukdomar ovanliga hos flickor.',
        ],
      },
      {
        heading: 'Genetisk rådgivning och etik',
        paragraphs: [
          'Vid genetisk rådgivning analyseras släktträd och ibland DNA för att bedöma risk. Rådgivningen ska ge information, inte tvinga fram beslut, och bygger på respekt för individens val.',
          'Genetiska tester väcker frågor om integritet och försäkringar. Att känna till risk kan ge möjlighet till förebyggande åtgärder men också oro. Därför är etiska riktlinjer och sekretess centrala.',
          'Vid genetisk rådgivning kartläggs släktskap, symtom och tidigare provsvar innan risken beräknas. Rådgivaren förklarar vad sannolikheterna betyder och vilka alternativ som finns, men själva beslutet fattas alltid av den person som frågan gäller.',
          'Gentester kan ge svar om risk för sjukdomar långt senare i livet, vilket väcker frågor om integritet och försäkringar. Kunskapen kan dessutom påverka anhöriga som inte själva valt att få veta något. Därför krävs samtycke och en noggrann hantering av provsvaren.',
        ],
      },
    ],
    concepts: [
      { term: 'autosomal', text: 'En gen som finns på någon av de 22 kromosomparen som inte är könskromosomer.' },
      { term: 'bärare', text: 'En individ som har en recessiv allel men inte visar egenskapen.' },
      { term: 'könsbunden', text: 'En egenskap som finns på X-kromosomen och därför ärvs olika för könen.' },
      { term: 'släktträd', text: 'Ett diagram som visar hur en egenskap ärvs i en familj.' },
      { term: 'genetisk rådgivning', text: 'Information om ärftliga risker som stöd för individens egna beslut.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna risk',
      steps: [
        { label: '1. Bestäm genotyper', text: 'Båda föräldrarna är bärare, Aa.' },
        { label: '2. Gör schema', text: 'Kombinationerna blir AA, Aa, Aa, aa.' },
        { label: '3. Beräkna risk', text: '25 procents risk för sjukt barn.' },
        { label: '4. Förklara bärare', text: 'Hälften av barnen blir bärare utan symtom.' },
        { label: '5. Slutsats', text: 'Sannolikheten gäller per barn, inte per familj.' },
      ],
    },
    connections: [
      'Nedärvning knyter ihop genetik med medicin och etik.',
      'Kapitlet förbereder arbetet med genteknik och fosterdiagnostik.',
      'Kunskapen används i sjukvården vid genetisk rådgivning och när familjer får svar på genetiska tester.',
    ],
    summary: [
      'Autosomala egenskaper kan vara dominanta eller recessiva, och risken beräknas med korsningsschema. Könsbundna sjukdomar drabbar pojkar oftare.',
      'Genetisk rådgivning ger information och bygger på individens egna beslut och på sekretess.',
    ],
    exam: [
      'Kunna skilja på autosomal och könsbunden nedärvning.',
      'Kunna beräkna risk med korsningsschema.',
      'Kunna förklara vad en bärare är.',
      'Kunna tolka ett släktträd.',
      'Kunna förklara varför pojkar oftare får X-bundna sjukdomar.',
      'Kunna resonera om etiska frågor vid genetisk testning.',
    ],
    process: {
      title: 'Analysera ett släktträd med ärftlig sjukdom',
      steps: [
        { label: '1. Läs symbolerna', text: 'Kvadrater betyder män och cirklar kvinnor, ifyllda symboler visar sjukdom och streck över symbolen visar avliden. Släktträdet ger en bild av ärftligheten över generationer.' },
        { label: '2. Avgör dominant eller recessiv', text: 'En sjukdom som hoppar över en generation är oftast recessiv. Finns sjukdomen hos varje generation är den sannolikt dominant.' },
        { label: '3. Pröva könsbundenhet', text: 'Är nästan bara män drabbade och sjukdomen kommer via mödrar pekar det mot X-bundet arv. Då är kvinnor ofta anlagsbärare utan symtom.' },
        { label: '4. Sätt genotyper', text: 'Tilldela varje individ en trolig genotyp utifrån symtom och släktskap. Utgå från de drabbade, eftersom deras genotyp ofta är säkrast att bestämma.' },
        { label: '5. Beräkna sannolikheter', text: 'Använd korsningsschema för att räkna ut risken för ett sjukt barn. Vid Aa × Aa är risken en av fyra, men bara om båda föräldrarna är bärare.' },
        { label: '6. Bedöm osäkerheten', text: 'Kom ihåg att trädet bara visar dem som finns dokumenterade. Få individer och okända fäder gör slutsatserna osäkra och kräver försiktighet.' },
      ],
      note: 'Autosomalt arv innebär att genen ligger på en av de 22 kromosompar som inte är könskromosomer. Könsbundet arv innebär att genen ligger på X-kromosomen, vilket ger olika mönster för flickor och pojkar.',
    },
    model: {
      title: 'Modell: nedärvningsmönster',
      formula: 'autosomalt recessivt: Aa × Aa → 25 % sjuka',
      symbols: [
        { symbol: 'autosomal', meaning: 'genen ligger på en kromosom som inte är könskromosom' },
        { symbol: 'anlagsbärare', meaning: 'person som har en recessiv allel men inte sjukdomen' },
        { symbol: 'könsbunden', meaning: 'genen ligger på X-kromosomen och ärvs olika för könen' },
        { symbol: 'släktträd', meaning: 'diagram över ärftlighet i en familj över flera generationer' },
      ],
      note: 'Vid X-bundet recessivt arv blir en pojke sjuk om hans enda X-kromosom bär allelen, medan en flicka måste ärva allelen från båda föräldrarna. Därför syns sjukdomen oftare hos pojkar.',
    },
    misconceptions: [
      { myth: 'Om ingen i familjen varit sjuk kan barnet inte bli sjukt.', correction: 'Recessiva alleler kan bäras utan symtom i generationer. Två bärare kan få ett sjukt barn trots att ingen tidigare varit drabbad.' },
      { myth: 'En sjukdom som bara drabbar män kan inte ärvas från far.', correction: 'Vid X-bundet arv får söner sin X-kromosom från modern. Fadern ger sin Y-kromosom, så han kan inte föra vidare en X-bunden allel till sina söner.' },
      { myth: 'Släktträd ger exakta svar om genotyper.', correction: 'Trädet ger sannolikheter, inte säkra svar. Okända individer och små familjer gör att flera genotyper kan vara möjliga.' },
      { myth: 'Alla genetiska sjukdomar visar sig vid födseln.', correction: 'Många sjukdomar debuterar först i vuxen ålder, som Huntingtons sjukdom. Andra beror på samspelet mellan gener och miljö under livet.' },
    ],

    pitfall: {
      myth: 'Att sannolikheten 25 procent betyder att vart fjärde barn blir sjukt i varje familj.',
      correction: 'Sannolikheten gäller per barn och oberoende av tidigare barn.',
    },
    inquiry: 'Analysera ett släktträd med en recessiv sjukdom och beräkna risken för nästa generation.',
    assessment: 'Du visar att du kan området när du kan analysera nedärvning och bedöma genetiska risker.',
  },

  'Genteknik och etik': {
    figures: ['genteknik'],
    intro: [
      'Genteknik gör det möjligt att ändra arvsmassa och föra in gener från en organism till en annan. Tekniken används i medicin, jordbruk och forskning men väcker etiska frågor om gränser och ansvar.',
      'I det här kapitlet lär du dig om CRISPR, GMO och gentester och hur risker och nytta kan vägas.',
    ],
    parts: [
      {
        heading: 'Tekniker',
        paragraphs: [
          'Med CRISPR kan forskare klippa i DNA på en bestämd plats och ändra en sekvens. Tekniken är snabb och billig och används i forskning och i behandling av vissa sjukdomar. GMO är organismer vars arvsmassa ändrats med genteknik. Inom jordbruket kan det ge torktåliga grödor eller minskat behov av bekämpningsmedel, men det väcker frågor om ekosystem och ägande.',
          'För att sätta in en gen används ofta ett plasmido som bärare, alltså en liten ring av DNA som kan föras in i en bakterie. Bakterien läses sedan av som en liten fabrik och producerar det protein som genen kodar för. Metoden används bland annat när insulin tillverkas industriellt.',
          'PCR är en teknik som kopierar en bestämd DNA-sekvens många gånger om, så att även mycket små mängder DNA blir mätbara. Den används vid diagnostik, släktskapsanalys och i kriminaltekniska undersökningar, och med gel-elektrofores kan fragmenten sedan sorteras efter storlek.',
        ],
      },
      {
        heading: 'Medicinska tillämpningar',
        paragraphs: [
          'Genteknik används för att producera insulin, vaccin och läkemedel. Genterapi försöker behandla sjukdomar genom att införa en fungerande gen. Fosterdiagnostik kan visa genetiska avvikelser tidigt. Samtidigt kan screening leda till svåra val och till oro. Därför diskuteras vilken information som ska ges, vem som äger den och vilka sjukdomar som ska testas.',
          'Genteknik används i dag för att tillverka läkemedel som insulin, tillväxthormon och vissa vacciner. Tidigare utvanns insulin ur bukspottkörtlar från slaktdjur, vilket gav både begränsad mängd och risk för allergiska reaktioner hos patienterna.',
          'Genterapi kan användas vid sjukdomar som beror på en enda gen, till exempel vissa former av blödarsjuka. Behandlingen riktas mot kroppens egna celler och påverkar inte könscellerna, så ändringen förs inte vidare till barn. Effekten kan dock avta, och behandlingen kan behöva upprepas.',
        ],
      },
      {
        heading: 'Etiska avvägningar',
        paragraphs: [
          'Nytta mot risk är grunden i etiska överväganden. Att bota en svår sjukdom kan motivera ingrepp som annars är tveksamma, medan förändringar som inte är medicinskt motiverade väcker större tvekan. Rättvisa och tillgång är en annan fråga: om behandlingar är dyra finns risk att de bara når vissa grupper. Därför behövs diskussion om reglering, kostnader och prioriteringar i samhället.',
          'En central fråga är var gränsen går mellan att behandla sjukdom och att förbättra egenskaper. Att bota en allvarlig sjukdom uppfattas av de flesta som självklart, medan förbättring av längd eller muskelstyrka väcker starka invändningar mot tekniken.',
          'En annan fråga gäller rättvisa: om behandlingen är dyr blir den tillgänglig bara för dem som har råd. Det riskerar att skapa skillnader som går i arv mellan generationer. Därför diskuteras både prissättning och vilka behandlingar samhället ska betala gemensamt.',
        ],
      },
    ],
    concepts: [
      { term: 'CRISPR', text: 'En genteknisk metod som klipper DNA på en bestämd plats.' },
      { term: 'GMO', text: 'En organism vars arvsmassa ändrats med genteknik.' },
      { term: 'genterapi', text: 'Behandling där en fungerande gen införs i celler.' },
      { term: 'fosterdiagnostik', text: 'Undersökning av fostrets arvsmassa eller hälsa under graviditet.' },
      { term: 'etisk avvägning', text: 'Att väga nytta mot risk och rättvisa i ett beslut.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en genteknisk åtgärd',
      steps: [
        { label: '1. Bestäm syftet', text: 'Ska ingreppet bota sjukdom eller ändra en egenskap?' },
        { label: '2. Bedöm nyttan', text: 'Hur stor är nyttan för individen?' },
        { label: '3. Bedöm riskerna', text: 'Vilka biverkningar och långsiktiga effekter finns?' },
        { label: '4. Bedöm rättvisa', text: 'Vem får tillgång och vem bär kostnaden?' },
        { label: '5. Slutsats', text: 'Beslutet ska bygga på kunskap och tydliga etiska principer.' },
      ],
    },
    connections: [
      'Genteknik knyter ihop genetik med medicin, jordbruk och samhällsetik.',
      'Kapitlet förbereder arbetet med bioteknikens roll i åk 9.',
      'Tekniken knyter samman naturvetenskap med samhällsdebatt om lagstiftning, ansvar och tillgång till behandling.',
    ],
    summary: [
      'CRISPR och GMO används i medicin och jordbruk. Genterapi och fosterdiagnostik ger nya möjligheter men också svåra val.',
      'Etiska beslut bygger på avvägningar mellan nytta, risk, rättvisa och individens rätt att välja.',
    ],
    exam: [
      'Kunna förklara vad CRISPR innebär.',
      'Kunna ge tre användningsområden för genteknik.',
      'Kunna förklara vad genterapi är.',
      'Kunna ge exempel på risker med GMO.',
      'Kunna beskriva etiska frågor vid fosterdiagnostik.',
      'Kunna resonera om rättvisa och tillgång till behandling.',
    ],
    process: {
      title: 'Bedöm en genteknisk tillämpning',
      steps: [
        { label: '1. Bestäm syftet', text: 'Ta reda på om tillämpningen ska bota, förebygga, förbättra produktion eller ge kunskap. Syftet avgör vilka krav som kan ställas på säkerhet och nytta.' },
        { label: '2. Identifiera tekniken', text: 'Skilj på att sätta in en gen, stänga av en gen och att ändra en enskild bas. Precisionen och riskerna skiljer sig kraftigt mellan metoderna.' },
        { label: '3. Bedöm riskerna', text: 'Undersök om genen kan hamna i fel organism, ge oavsedda effekter eller spridas i miljön. Riskbedömningen ska bygga på försök, inte på antaganden.' },
        { label: '4. Väg nyttan', text: 'Jämför nyttan för patienter, bönder eller miljö med riskerna. Nyttan måste vara påvisad och gå att följa upp, inte bara förväntad.' },
        { label: '5. Pröva etiskt', text: 'Fråga vem som får tillgång, om valet är frivilligt och om ändringen förs vidare till kommande generationer. Frågor om ärftliga ändringar i könsceller är särskilt känsliga.' },
        { label: '6. Granska regler och tillsyn', text: 'Kontrollera vilka tillstånd som krävs och hur användningen följs upp. Reglering behövs för att tekniken ska användas säkert och rättvist.' },
      ],
      note: 'Genteknik används i dag för insulinproduktion, vaccin, diagnostik och växtförädling. CRISPR gör det möjligt att ändra enstaka baser med hög precision, vilket samtidigt gör de etiska frågorna mer akuta.',
    },
    model: {
      title: 'Modell: genteknikens tillämpningar',
      formula: 'syfte + teknik + risk + nytta + etik',
      symbols: [
        { symbol: 'GMO', meaning: 'organism vars arvsmassa ändrats med genteknik' },
        { symbol: 'CRISPR', meaning: 'metod som klipper DNA på en bestämd plats för att ändra en gen' },
        { symbol: 'genterapi', meaning: 'behandling där en frisk gen förs in i patientens celler' },
        { symbol: 'somatisk ändring', meaning: 'ändring i kroppsceller som inte förs vidare till barn' },
      ],
      note: 'Ändringar i kroppsceller påverkar bara patienten, medan ändringar i könsceller förs vidare till kommande generationer. Den skillnaden är central i de etiska diskussionerna.',
    },
    misconceptions: [
      { myth: 'GMO är alltid farligt att äta.', correction: 'Riskerna bedöms från fall till fall utifrån vilken ändring som gjorts. Många grödor är godkända efter omfattande prövning, medan andra avvisas.' },
      { myth: 'Genteknik kan ändra en persons alla gener.', correction: 'Tekniken riktar in sig på enstaka gener eller baser. Kroppens övriga arvsmassa påverkas inte, och effekten kan vara begränsad till vissa vävnader.' },
      { myth: 'Genterapi botar alla sjukdomar.', correction: 'Genterapi fungerar bara för sjukdomar där en bestämd gen kan åtgärdas och där cellerna kan nås. Många sjukdomar har andra orsaker.' },
      { myth: 'Etiska invändningar är ett hinder för vetenskapen.', correction: 'Etiska prövningar finns för att skydda människor och miljö. De avgör vilka tillämpningar som är acceptabla, inte om forskning får bedrivas.' },
    ],

    pitfall: {
      myth: 'Att genteknik alltid är farlig och att GMO aldrig har nytta.',
      correction: 'Genteknik kan både ge stor nytta och medföra risker. Bedömningen måste göras från fall till fall.',
    },
    inquiry: 'Diskutera ett gentekniskt fall i små grupper och formulera argument för och emot med stöd i kunskap.',
    assessment: 'Du visar att du kan området när du kan beskriva gentekniska metoder och föra ett nyanserat etiskt resonemang.',
  },

  'Evolution: populationsgenetik och urval': {
    figures: ['naturligt-urval'],
    intro: [
      'Evolution sker i populationer, inte hos individer. Förändringar i allelfrekvenser kan bero på naturligt urval, genetisk drift, mutationer och genflöde. Tillsammans kallas de evolutionära krafter.',
      'I det här kapitlet lär du dig analysera hur allelfrekvenser förändras och varför små populationer är känsliga.',
    ],
    parts: [
      {
        heading: 'Allelfrekvenser',
        paragraphs: [
          'En population beskrivs av sina allelfrekvenser. Om en allel blir vanligare över generationerna har evolution skett. Urval, drift och migration ändrar frekvenserna, medan mutationer skapar ny variation. Hardy-Weinberg-jämvikt beskriver en population utan evolutionära krafter. I verkligheten avviker populationer ofta, och avvikelsen visar att någon kraft verkar.',
          'Det är populationen som utvecklas, inte den enskilda individen. Individer lever och dör med sina gener, men det är fördelningen av alleler i populationen som förändras över generationerna. En individ kan därför inte utvecklas under sin livstid, bara populationen över tid.',
          'En allels förekomst beskrivs som en frekvens mellan noll och ett, där ett innebär att alla individer bär den. Frekvenserna för alla alleler av samma gen summerar alltid till ett, vilket gör att en ökning av den ena allelen med nödvändighet innebär en minskning av den andra.',
        ],
      },
      {
        heading: 'Urvalstyper',
        paragraphs: [
          'Riktat urval gynnar en extrem egenskap, stabiliserande urval gynnar medelvärdet och disruptivt urval gynnar båda extremerna. Typen beror på miljön och på hur egenskapen påverkar överlevnad. Sexuellt urval kan gynna egenskaper som ökar fortplantningsframgång men minskar överlevnad. Det förklarar påfågelns stjärt och hjortens horn.',
          'Riktat urval förskjuter en egenskap åt ett håll, som när fåglar med längre näbb får mer föda och därför fler ungar. Stabiliserande urval håller i stället kvar ett medelvärde och missgynnar ytterligheterna. Splittrande urval gynnar två ytterligheter och kan leda till att en population så småningom delas.',
          'Sexuellt urval är en form av urval där egenskaper som attraherar en partner ökar i frekvens, även om de kostar i överlevnad. Påfågelns stjärt är ett klassiskt exempel, eftersom den är dyr att bära men gör hanen attraktiv för honorna och därför ger fler avkommor.',
          'Urval verkar på de egenskaper som redan finns i populationen och kan bara förstärka variation som redan är ärftlig. En egenskap som inte varierar genetiskt kan därför inte förändras genom urval, hur viktig den än är för överlevnaden. Det är också skälet till att små, isolerade populationer kan sakna den variation som behövs när miljön förändras.',
        ],
      },
      {
        heading: 'Drift och genflöde',
        paragraphs: [
          'Genetisk drift är slumpmässig förändring av allelfrekvenser, starkast i små populationer. Flaskhalsar och grundareffekter kan minska variationen kraftigt och öka risken för inavel. Genflöde innebär att alleler förs in från en annan population genom migration. Det motverkar differentiering och kan tillföra ny variation, vilket är viktigt i bevarandearbete.',
          'Genetisk drift är slumpmässiga förändringar i allelfrekvenser som uppstår när inte alla individer får avkomma. Effekten är starkast i små populationer, där en enda individs öde kan avgöra en allels framtid. Drift kan alltså minska variationen helt utan att något urval verkar.',
          'Genflöde innebär att alleler förs mellan populationer när individer vandrar in eller ut. Flödet motverkar de skillnader som uppstått genom urval och drift, och kan tillföra ny genetisk variation till en isolerad population som annars riskerar att bli alltför enformig.',
        ],
      },
    ],
    concepts: [
      { term: 'allelfrekvens', text: 'Andelen av en allel bland alla kopior av genen i en population.' },
      { term: 'genetisk drift', text: 'Slumpmässig förändring av allelfrekvenser, starkast i små populationer.' },
      { term: 'genflöde', text: 'När alleler förs in i en population genom migration.' },
      { term: 'flaskhals', text: 'En kraftig minskning av populationen som minskar den genetiska variationen.' },
      { term: 'stabiliserande urval', text: 'Urval som gynnar medelvärdet av en egenskap.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en allelfrekvens',
      steps: [
        { label: '1. Utgå från population', text: '100 individer med 50 bärare av allelen.' },
        { label: '2. Välj urval', text: 'Bärare överlever oftare i miljön.' },
        { label: '3. Nästa generation', text: 'Andelen bärare ökar till 65 procent.' },
        { label: '4. Upprepa', text: 'Frekvensen fortsätter öka över generationerna.' },
        { label: '5. Slutsats', text: 'En förändrad allelfrekvens är evolution i populationen.' },
      ],
    },
    connections: [
      'Populationsgenetik knyter ihop genetik, ekologi och bevarandebiologi.',
      'Kapitlet förbereder arbetet med artbildning och systematik.',
      'Förståelsen behövs för att förklara resistens, bevarande av hotade arter och smittspridning i populationer.',
    ],
    summary: [
      'Evolution är förändring av allelfrekvenser genom urval, drift, mutation och genflöde. Små populationer påverkas starkast av drift.',
      'Urval kan vara riktat, stabiliserande eller disruptivt, och genflöde motverkar differentiering.',
    ],
    exam: [
      'Kunna förklara vad en allelfrekvens är.',
      'Kunna beskriva fyra evolutionära krafter.',
      'Kunna skilja på de tre urvalstyperna.',
      'Kunna förklara varför små populationer är känsliga.',
      'Kunna förklara vad en flaskhals innebär.',
      'Kunna resonera om genflöde i bevarandearbete.',
    ],
    process: {
      title: 'Räkna på allelfrekvenser i en population',
      steps: [
        { label: '1. Räkna genotyper', text: 'Inventera hur många individer som är AA, Aa och aa i populationen. Summan ska vara lika med det totala antalet individer.' },
        { label: '2. Beräkna allelfrekvensen', text: 'Räkna antalet A-alleler och dela med det totala antalet alleler. Varje individ har två alleler, så antalet alleler är dubbelt så stort som antalet individer.' },
        { label: '3. Kontrollera jämvikt', text: 'Vid Hardy-Weinberg-jämvikt gäller att frekvensen av Aa är 2pq, där p och q är allelfrekvenserna. Avviker värdet kraftigt påverkas populationen av urval eller drift.' },
        { label: '4. Identifiera selektionen', text: 'Jämför överlevnad och fruktsamhet mellan genotyperna. Om en genotyp ger fler avkommor ökar dess allelfrekvens i nästa generation.' },
        { label: '5. Bedöm slumpen', text: 'I små populationer ändras frekvenserna även utan urval, genom genetisk drift. Ju mindre population, desto större slumpvariation mellan generationerna.' },
        { label: '6. Följ över tid', text: 'Mät frekvenserna under flera generationer och jämför med förväntan. Riktade förändringar tyder på urval, medan slumpmässiga svängningar tyder på drift.' },
      ],
      note: 'Hardy-Weinberg-jämvikten gäller bara om populationen är stor, slumpmässigt parande och utan urval, mutation eller migration. Därför används den som en nollmodell att jämföra verkliga populationer med.',
    },
    model: {
      title: 'Modell: allelfrekvens och jämvikt',
      formula: 'p + q = 1      p² + 2pq + q² = 1',
      symbols: [
        { symbol: 'p', meaning: 'frekvensen av den ena allelen i populationen' },
        { symbol: 'q', meaning: 'frekvensen av den andra allelen' },
        { symbol: 'p²', meaning: 'förväntad frekvens av den ena homozygoten' },
        { symbol: '2pq', meaning: 'förväntad frekvens av heterozygoter' },
      ],
      note: 'Om en recessiv sjukdom drabbar en av tiotusen motsvarar det q² = 0,0001, alltså q = 0,01. Det innebär att ungefär två procent är bärare, vilket är långt fler än de sjuka.',
    },
    misconceptions: [
      { myth: 'En vanlig allel är alltid dominant.', correction: 'Dominans och frekvens är oberoende av varandra. En recessiv allel kan vara vanlig, och en dominant allel kan vara sällsynt.' },
      { myth: 'Urval leder alltid till att en allel försvinner.', correction: 'Urval kan minska en allels frekvens, men om heterozygoten gynnas kan båda allelerna finnas kvar. Balanserande urval bevarar variation.' },
      { myth: 'En population utan urval förändras inte alls.', correction: 'Även utan urval ändras frekvenserna genom slump, särskilt i små populationer. Det kallas genetisk drift och kan fixera alleler av en slump.' },
      { myth: 'En liten population har samma genetiska variation som en stor.', correction: 'Små populationer förlorar variation snabbare genom drift och inavel. Därför är små populationer känsligare för sjukdomar och miljöförändringar.' },
    ],

    pitfall: {
      myth: 'Att evolution alltid drivs av urval och att en population alltid blir bättre anpassad.',
      correction: 'Drift och genflöde kan ändra frekvenser utan urval, och anpassning beror helt på miljön.',
    },
    inquiry: 'Simulera allelfrekvenser i en population med och utan urval och rita hur frekvensen förändras.',
    assessment: 'Du visar att du kan området när du kan analysera evolutionära krafter och deras effekter.',
  },

  'Livets utveckling och systematik': {
    figures: ['slakttrad'],
    intro: [
      'Systematik ordnar organismer efter släktskap. Med hjälp av arvsmassa, anatomi och fossil kan forskare bygga släktträd som visar hur arter utvecklats från gemensamma förfäder.',
      'I det här kapitlet lär du dig om domäner, riken och hur släktskap kan tolkas.',
    ],
    parts: [
      {
        heading: 'Indelning av livet',
        paragraphs: [
          'Livet delas in i tre domäner: bakterier, arkeer och eukaryoter. Eukaryoterna omfattar protister, svampar, växter och djur. Indelningen bygger på arvsmassa och cellstruktur, inte bara utseende. Arter namnges med två ord enligt Linnés system, släkte och art. Systemet gör det möjligt att kommunicera om arter över hela världen.',
          'Livet delas in i tre domäner: bakterier, arkéer och eukaryoter. Eukaryoterna omfattar svampar, växter och djur, och deras celler har cellkärna och membranbundna organeller. Indelningen bygger på arvsmassans uppbyggnad snarare än på hur organismerna ser ut.',
          'Inom varje domän finns mindre grupper i flera nivåer, från rike ned till art. En art är den minsta gruppen där individer kan få fruktsam avkomma med varandra under naturliga förhållanden, vilket är skälet till att arter avgränsas just så.',
          'Namngivningen följer ett fast system med två delar, släkte och art, som skrivs med kursiv stil. Systemet gör att forskare i olika länder kan tala om samma organism utan missförstånd. När en art flyttas till ett annat släkte ändras därför det första namnet, medan artnamnet oftast står kvar.',
        ],
      },
      {
        heading: 'Släktskap och homologi',
        paragraphs: [
          'Homologa organ har gemensamt ursprung men kan ha olika funktion. Analoga organ har samma funktion men olika ursprung och visar inte släktskap. Att skilja på dem är avgörande för att tolka evolution. Molekylära data, som sekvenser av DNA, ger ofta starkare stöd än utseende eftersom de speglar ärftlig förändring mer direkt.',
          'Homologa organ har samma ursprung men kan ha olika funktion, som frambenen hos människa, val och fladdermus. Analoga organ har samma funktion men olika ursprung, som vingar hos insekter och fåglar. Bara de homologa likheterna säger något säkert om släktskap.',
          'Även arvsmassan ger bevis för släktskap, eftersom gener som liknar varandra starkt tyder på en gemensam förfader. Ju fler skillnader det finns i sekvensen, desto längre tid har arterna utvecklats isär sedan de skildes åt.',
        ],
      },
      {
        heading: 'Livets stora steg',
        paragraphs: [
          ' Från encelliga organismer uppstod flercellighet, fotosyntes och syre i atmosfären. Senare kom djur med skelett, växter på land och däggdjur. Varje steg öppnade nya möjligheter men också nya konkurrensförhållanden. Massutdöenden har flera gånger förändrat förutsättningarna. Dagens snabba artförlust gör kunskapen om tidigare utdöenden direkt relevant för bevarande.',
          'Livets historia rymmer flera stora övergångar: från encelligt till flercelligt liv, från vatten till land och från landlevande djur till fåglar. Varje övergång krävde nya anpassningar, som skydd mot uttorkning eller en luftfylld andningsväg inuti kroppen.',
          'Fossil visar att liv funnits på jorden i nästan fyra miljarder år, medan djur med hårt skelett först dök upp för ungefär en halv miljard år sedan. De äldsta spåren av liv är kemiska och mikroskopiska, inte ben eller skal.',
        ],
      },
    ],
    concepts: [
      { term: 'domän', text: 'Den högsta indelningen av livet: bakterier, arkeer och eukaryoter.' },
      { term: 'eukaryot', text: 'En organism vars celler har cellkärna, som djur, växter och svampar.' },
      { term: 'systematik', text: 'Vetenskapen om att ordna organismer efter släktskap.' },
      { term: 'homologa organ', text: 'Organ med gemensamt ursprung men ibland olika funktion.' },
      { term: 'analoga organ', text: 'Organ med samma funktion men olika ursprung.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg ett släktträd',
      steps: [
        { label: '1. Samla data', text: 'Jämför egenskaper hos fem arter.' },
        { label: '2. Identifiera homologier', text: 'Välj egenskaper med gemensamt ursprung.' },
        { label: '3. Gruppera', text: 'Arter med fler likheter placeras närmare.' },
        { label: '4. Rita träd', text: 'Gör förgreningar vid gemensamma förfäder.' },
        { label: '5. Granska', text: 'Kontrollera med molekylära data och revidera vid behov.' },
      ],
    },
    connections: [
      'Systematik knyter ihop evolution med artkunskap och bevarandebiologi.',
      'Kapitlet förbereder arbetet med mångfald och naturvård i åk 9.',
      'Systematiken ger ett gemensamt språk för forskning och för prioriteringar i naturvården.',
    ],
    summary: [
      'Livet delas in i tre domäner, och systematik ordnar organismer efter släktskap. Vetenskapliga namn består av släkte och art.',
      'Homologa organ visar släktskap medan analoga inte gör det. Molekylära data kompletterar anatomiska bevis.',
    ],
    exam: [
      'Kunna namnge livets tre domäner.',
      'Kunna förklara hur arter namnges.',
      'Kunna skilja på homologa och analoga organ.',
      'Kunna förklara varför molekylära data är viktiga.',
      'Kunna beskriva tre stora steg i livets utveckling.',
      'Kunna tolka ett enkelt släktträd.',
    ],
    process: {
      title: 'Läs ett släktträd över livets utveckling',
      steps: [
        { label: '1. Identifiera noderna', text: 'Varje förgreningspunkt i trädet motsvarar en gemensam förfader. Noder som ligger nära varandra i tid betyder att arterna skildes sent.' },
        { label: '2. Läs grenlängden', text: 'Grenarnas längd kan visa tid eller mängd genetisk förändring beroende på hur trädet ritats. Läs förklaringen innan du tolkar längden.' },
        { label: '3. Jämför egenskaper', text: 'Egenskaper som är lika på grund av gemensamt ursprung kallas homologa. De ger starkare stöd för släktskap än likheter som uppstått oberoende av varandra.' },
        { label: '4. Sök gemensamma drag', text: 'Dra streck över trädet och se vilka egenskaper som uppstått före eller efter en förgrening. En egenskap som bara finns i en grupp är ett gruppkännetecken.' },
        { label: '5. Pröva med fler data', text: 'Jämför DNA-sekvenser och fossil för att se om de stödjer samma träd. Olika datakällor som pekar åt samma håll ger en säkrare bild.' },
        { label: '6. Revidera vid ny kunskap', text: 'Släktträd är hypoteser som ändras när nya fynd görs. Ett träd som motsägs av nytt material ska justeras, inte försvaras.' },
      ],
      note: 'Fåglar är en del av dinosaurierna och därmed närmare släkt med krokodiler än med ödlor. Det visar att vardagliga gruppnamn inte alltid motsvarar verklig släktskap.',
    },
    model: {
      title: 'Modell: släktskap och indelning',
      formula: 'nod = gemensam förfader',
      symbols: [
        { symbol: 'homolog', meaning: 'egenskap som ärvs från en gemensam förfader' },
        { symbol: 'analog', meaning: 'liknande egenskap som uppstått oberoende, som vingar hos insekter och fåglar' },
        { symbol: 'klados', meaning: 'gren i släktträdet som omfattar en förfader och alla dess ättlingar' },
        { symbol: 'artbildning', meaning: 'process där en population delas i två arter' },
      ],
      note: 'Systematiken bygger i första hand på släktskap, inte på utseende. Därför kan två arter som ser lika ut hamna långt ifrån varandra om likheten uppstått oberoende.',
    },
    misconceptions: [
      { myth: 'Människan härstammar från schimpansen.', correction: 'Människa och schimpans har en gemensam förfader som levde för miljoner år sedan. Båda har utvecklats vidare sedan dess, ingen av dem är den andras förfader.' },
      { myth: 'Evolutionen är ett mål som går mot allt mer avancerat liv.', correction: 'Evolutionen har ingen riktning eller mål. Anpassning sker till den miljö som råder, och enklare organismer kan vara väl anpassade.' },
      { myth: 'Släktträd visar exakt hur det gick till.', correction: 'Träden är hypoteser byggda på tillgängliga data. Nya fossil eller DNA-analyser kan ändra bilden av hur grenarna ska dras.' },
      { myth: 'Alla likheter mellan arter beror på släktskap.', correction: 'Likheter kan också uppstå genom konvergent evolution, när arter anpassas till liknande miljöer. Sådana likheter säger inget om nära släktskap.' },
    ],

    pitfall: {
      myth: 'Att liknande utseende alltid betyder nära släktskap och att indelningen är slutgiltig.',
      correction: 'Liknande funktion kan uppstå oberoende, och indelningen revideras när nya data kommer.',
    },
    inquiry: 'Jämför fem arters egenskaper och bygg ett släktträd. Diskutera vilka antaganden som påverkar resultatet.',
    assessment: 'Du visar att du kan området när du kan förklara systematik och tolka släktskap.',
  },

  'Människan och miljön: klimat och resurser': {
    figures: ['vaxthuseffekt'],
    intro: [
      'Människan påverkar klimatet genom utsläpp av växthusgaser och påverkar resurserna genom uttag av energi, vatten och material. Effekterna är både lokala och globala.',
      'I det här kapitlet lär du dig analysera orsaker och konsekvenser och bedöma åtgärder ur flera perspektiv.',
    ],
    parts: [
      {
        heading: 'Klimatpåverkan',
        paragraphs: [
          'Koldioxid, metan och lustgas bidrar till växthuseffekten. Utsläppen kommer främst från energi, transporter, industri och jordbruk. Temperaturen stiger och påverkar nederbörd, glaciärer och havsnivå. Effekterna slår olika hårt i olika delar av världen, och fattiga regioner är ofta mer sårbara. Därför är klimatfrågan också en rättvisefråga.',
          'Utsläppen av växthusgaser har ökat kraftigt sedan industrialiseringen, framför allt genom förbränning av kol, olja och gas. Halten koldioxid i atmosfären är nu högre än under hela den tid människan har funnits som art på jorden.',
          'Uppvärmningen påverkar hav, is och nederbörd, och effekterna skiljer sig kraftigt mellan olika regioner. Vissa områden blir torrare, andra får mer regn, och havsnivån stiger när is smälter och vatten värms upp och därmed tar större plats.',
          'Klimatet har alltid varierat, men den nuvarande förändringen går betydligt snabbare än de tidigare svängningarna i jordens historia. Växter och djur hinner därför inte alltid anpassa sig eller flytta till områden med lämpligare förhållanden. Det är kombinationen av hög hastighet och stora områden som gör förändringen svår för ekosystemen att hantera.',
        ],
      },
      {
        heading: 'Resurser och cirkulära flöden',
        paragraphs: [
          'Fossila bränslen är ändliga, och utvinning påverkar landskap och vatten. Förnybara energikällor minskar utsläppen men kräver material och mark. Därför är resurseffektivitet central. Cirkulär ekonomi minskar avfallet genom återvinning, reparation och delning. Design som gör produkter hållbara och reparerbara är ofta viktigare än återvinning i efterhand.',
          'Ett linjärt flöde innebär att material tas ut, används en enda gång och blir avfall. I ett cirkulärt flöde återanvänds materialet, och avfall från en process blir råvara i en annan. Det minskar både uttaget av nya resurser och mängden avfall som behöver tas om hand.',
          'Vissa resurser är förnybara inom mänsklig tid, som skog och fisk, medan andra är ändliga, som metaller och fosfor. Även en förnybar resurs kan överutnyttjas om uttaget är större än återväxten under en längre period.',
        ],
      },
      {
        heading: 'Åtgärder och anpassning',
        paragraphs: [
          'Åtgärder delas in i utsläppsminskning och anpassning. Utsläppsminskning handlar om energiomställning och effektivisering, medan anpassning handlar om skydd mot översvämningar, torka och värmeböljor. Båda behövs, och beslut måste väga kostnader mot nytta. Uppföljning med mätbara indikatorer gör det möjligt att se om åtgärderna fungerar.',
          'Åtgärder delas ofta in i att minska utsläppen och att anpassa samhället till ett förändrat klimat. Utsläppsminskningar påverkar hela världen, medan anpassning främst skyddar den egna regionen mot effekter som redan går att se.',
          'Anpassning kan handla om att bygga skydd mot översvämningar, planera för mer värme i städer eller odla sorter som tål torka. Ju tidigare åtgärderna sätts in, desto mindre blir kostnaderna senare, eftersom skador är dyrare att reparera än att förebygga.',
        ],
      },
    ],
    concepts: [
      { term: 'växthusgas', text: 'En gas som bidrar till växthuseffekten, som koldioxid och metan.' },
      { term: 'anpassning', text: 'Åtgärder för att hantera effekter av klimatförändringar.' },
      { term: 'utsläppsminskning', text: 'Åtgärder som minskar mängden växthusgaser som släpps ut.' },
      { term: 'cirkulär ekonomi', text: 'Ett system där material återanvänds i stället för att bli avfall.' },
      { term: 'indikator', text: 'Ett mätbart mått som följer utvecklingen mot ett mål.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en åtgärd',
      steps: [
        { label: '1. Bestäm målet', text: 'Minska utsläppen från uppvärmning.' },
        { label: '2. Jämför alternativ', text: 'Värmepump, fjärrvärme eller elvärme.' },
        { label: '3. Bedöm effekt', text: 'Hur mycket minskar utsläppen per år?' },
        { label: '4. Bedöm kostnad', text: 'Investering, drift och livslängd.' },
        { label: '5. Slutsats', text: 'Åtgärden bör bedömas över hela livscykeln och följas upp.' },
      ],
    },
    connections: [
      'Kapitlet knyter ihop biologi, kemi och samhällsfrågor och förbereder arbetet med hållbarhet i åk 9.',
      'Det ger underlag för att värdera klimatpåståenden och politiska förslag.',
    ],
    summary: [
      'Klimatpåverkan kommer främst från energi, transporter, industri och jordbruk och slår olika hårt i olika regioner.',
      'Både utsläppsminskning och anpassning behövs, och cirkulära flöden minskar resursuttaget.',
    ],
    exam: [
      'Kunna ge fyra källor till växthusgaser.',
      'Kunna förklara varför klimatfrågan är en rättvisefråga.',
      'Kunna skilja på utsläppsminskning och anpassning.',
      'Kunna förklara vad cirkulär ekonomi innebär.',
      'Kunna bedöma en åtgärd ur effekt och kostnad.',
      'Kunna resonera om varför uppföljning behövs.',
    ],
    process: {
      title: 'Bedöm en åtgärds klimatnytta',
      steps: [
        { label: '1. Bestäm utsläppskällan', text: 'Ta reda på var utsläppen uppstår, om det är energi, transport, mat eller material. Åtgärden ska riktas mot den största källan i det aktuella fallet.' },
        { label: '2. Räkna utsläppen', text: 'Beräkna utsläppen i kilogram koldioxidekvivalenter under ett år. Olika gaser vägs samman efter hur stark växthuseffekt de ger.' },
        { label: '3. Jämför alternativen', text: 'Ställ åtgärdens effekt mot dess kostnad och mot andra möjliga åtgärder. Den billigaste åtgärden per sparat kilogram är ofta den som bör göras först.' },
        { label: '4. Kontrollera livscykeln', text: 'Räkna med utsläpp från tillverkning, drift och avfall, inte bara från användningen. En åtgärd som sparar i drift men kräver stora utsläpp i produktion kan bli sämre.' },
        { label: '5. Bedöm sidoeffekter', text: 'Undersök om åtgärden påverkar biologisk mångfald, vatten eller människors hälsa. Åtgärder kan lösa ett problem och skapa ett annat.' },
        { label: '6. Följ upp resultatet', text: 'Mät utsläppen efteråt och jämför med beräkningen. Uppföljning visar om åtgärden fungerade och om den behöver justeras.' },
      ],
      note: 'Klimatpåverkan handlar om balansen mellan inkommande solenergi och utgående värmestrålning. Växthusgaser hindrar en del av värmen från att lämna jorden, och halten i atmosfären avgör hur stor effekten blir.',
    },
    model: {
      title: 'Modell: utsläpp och växthuseffekt',
      formula: 'utsläpp = aktivitet × utsläpp per enhet',
      symbols: [
        { symbol: 'CO₂-ekvivalenter', meaning: 'sammanvägd enhet för olika växthusgasers påverkan' },
        { symbol: 'växthuseffekten', meaning: 'växthusgaser håller kvar en del av jordens värmestrålning' },
        { symbol: 'kolsänka', meaning: 'system som tar upp mer kol än det släpper ut, som skog och hav' },
        { symbol: 'cirkulärt flöde', meaning: 'material som återanvänds i stället för att bli avfall' },
      ],
      note: 'Metan har kortare livstid än koldioxid men ger starkare effekt under tiden den finns kvar. Därför kan minskade metanutsläpp ge snabb effekt medan koldioxid kräver långsiktiga åtgärder.',
    },
    misconceptions: [
      { myth: 'Växthuseffekten är skadlig i sig.', correction: 'En naturlig växthuseffekt är nödvändig för att jorden ska vara beboelig. Problemet är den förstärkta effekten av människans utsläpp.' },
      { myth: 'Klimatförändringen beror på solens variation.', correction: 'Solens variation bidrar men förklarar inte den snabba uppvärmningen sedan industrialiseringen. Den sammanfaller i stället med ökade växthusgaser.' },
      { myth: 'Att plantera träd löser klimatproblemet.', correction: 'Skog binder kol men kan inte kompensera för fossila utsläpp i den takt de sker. Plantering är ett komplement, inte en ersättning för att minska utsläppen.' },
      { myth: 'Klimatåtgärder är alltid dyra och skadar ekonomin.', correction: 'Många åtgärder sparar energi och pengar samtidigt som de minskar utsläppen. Kostnaden för att inte agera är ofta högre på sikt.' },
    ],

    pitfall: {
      myth: 'Att klimatåtgärder bara handlar om att minska utsläpp och att anpassning är onödig.',
      correction: 'Förändringar sker redan, så både utsläppsminskning och anpassning krävs.',
    },
    inquiry: 'Beräkna en skolas eller familjs energianvändning och föreslå tre åtgärder med uppskattad effekt.',
    assessment: 'Du visar att du kan området när du kan analysera klimat- och resursfrågor och bedöma åtgärder.',
  },

  'Biologins metoder och modeller': {
    figures: ['matning-osakerhet'],
    intro: [
      'Biologiska undersökningar kan vara experiment, fältstudier eller modellering. Metoden väljs efter frågan, och resultaten måste analyseras med hänsyn till variation och osäkerhet.',
      'I det här kapitlet lär du dig planera och värdera biologiska studier och presentera resultat.',
    ],
    parts: [
      {
        heading: 'Experiment och fältstudier',
        paragraphs: [
          'I experiment kan forskaren styra variablerna, medan fältstudier undersöker organismer i sin naturliga miljö. Fältstudier ger realism men mindre kontroll, och därför krävs fler observationer. Etiska regler styr arbete med djur och människor. Provtagning ska vara skonsam och data hanteras konfidentiellt.',
          'Ett experiment bygger på att forskaren ändrar en variabel och håller alla andra konstanta. En kontrollgrupp behandlas likadant men utan själva ändringen, så att skillnaden i resultat kan tillskrivas just den variabel som prövats.',
          'Fältstudier sker i naturen, där forskaren inte kan styra alla förhållanden. Det gör resultaten mindre exakta men mer realistiska, eftersom arterna undersöks i sin verkliga miljö med konkurrenter, väder och årstider som spelar in.',
          'En undersökning kan också vara beskrivande, där forskaren dokumenterar vad som finns utan att ändra något. Sådana studier ger viktiga grunddata om utbredning och antal, som senare kan ligga till grund för experiment. Beskrivande data kan dock inte visa orsakssamband, bara att två företeelser förekommer samtidigt.',
        ],
      },
      {
        heading: 'Modeller och statistik',
        paragraphs: [
          'Modeller används när experiment är omöjliga, som för populationer över lång tid. De bygger på antaganden som måste redovisas, eftersom resultaten beror på dem. Statistik hjälper till att bedöma om skillnader är verkliga eller beror på slumpen. Medelvärde, spridning och antal observationer avgör hur säkra slutsatserna är.',
          'En modell är en förenkling av verkligheten som gör det möjligt att räkna på system som är för komplexa att följa direkt. Modellens värde beror på om förenklingarna är rimliga för just den fråga som ställs, inte på hur detaljerad den är.',
          'Statistik används för att avgöra om en skillnad är större än den slumpvariation som alltid finns i mätningar. Ett p-värde anger sannolikheten att ett resultat uppstått av slumpen om ingen verklig skillnad fanns mellan grupperna.',
        ],
      },
      {
        heading: 'Rapport och granskning',
        paragraphs: [
          'En rapport ska beskriva undersökningsbara frågor, metod, resultat och slutsats så att andra kan upprepa studien. Diagram ska ha enheter och tydliga axlar, och slutsatsen ska knyta till hypotesen. Digitala verktyg kan användas för mätningar, loggning och diagram, men rapporter måste ändå redovisa hur data samlats in.',
          'Kritisk granskning innebär att bedöma om metoden svarar mot frågan och om slutsatsen är rimlig. Att skilja på observation och tolkning är centralt, liksom att granska källor.',
          'En rapport ska beskriva fråga, metod, resultat och slutsats så tydligt att någon annan kan upprepa studien. Metoden ska redovisa antal, tidpunkter och utrustning, inte bara vad forskaren själv kom fram till i slutsatsen.',
          'Granskning innebär att andra forskare läser och bedömer arbetet innan det publiceras. Granskningen fångar många fel men garanterar inte att resultatet är sant, eftersom enskilda studier kan behöva upprepas av oberoende forskare.',
        ],
      },
    ],
    concepts: [
      { term: 'fältstudie', text: 'En undersökning av organismer i deras naturliga miljö.' },
      { term: 'modell', text: 'En förenklad beskrivning av ett system som används för att förutsäga.' },
      { term: 'spridning', text: 'Hur mycket mätvärdena varierar kring medelvärdet.' },
      { term: 'slutsats', text: 'En tolkning av resultaten i förhållande till frågan eller hypotesen.' },
      { term: 'kritisk granskning', text: 'Att bedöma metod, data och slutsatsers tillförlitlighet.' },
      { term: 'undersökningsbar fråga', text: 'En fråga som kan besvaras med mätningar eller observationer.' },
    ],
    example: {
      title: 'Genomfört exempel: skriv en rapport',
      steps: [
        { label: '1. Fråga', text: 'Hur påverkar ljus tillväxten hos krasse?' },
        { label: '2. Metod', text: 'Tio plantor per grupp, tre grupper med olika ljus.' },
        { label: '3. Resultat', text: 'Tabell och diagram med medelvärde och spridning.' },
        { label: '4. Slutsats', text: 'Tillväxten ökar med ljus upp till en gräns.' },
        { label: '5. Granskning', text: 'Diskutera felkällor och om resultatet kan generaliseras.' },
      ],
    },
    connections: [
      'Arbetssättet gäller alla biologikapitel och förbereder gymnasiet.',
      'Kapitlet knyter ihop undersökningar med källkritik och samhällsdebatt.',
    ],
    summary: [
      'Experiment och fältstudier kompletterar varandra, och modeller används när experiment inte är möjliga. Statistiska mått visar hur säkra slutsatserna är.',
      'En rapport ska vara upprepbar och slutsatsen knyta till frågan. Kritisk granskning av metod och källor är avgörande.',
    ],
    exam: [
      'Kunna skilja på experiment och fältstudie.',
      'Kunna förklara varför modeller kräver antaganden.',
      'Kunna förklara vad spridning visar.',
      'Kunna beskriva en rapports delar.',
      'Kunna granska en biologisk slutsats kritiskt.',
      'Kunna redogöra för etiska regler i biologiska studier.',
    ],
    process: {
      title: 'Planera och genomför en fältstudie',
      steps: [
        { label: '1. Formulera frågan', text: 'Skriv en fråga som går att besvara med mätningar, till exempel hur artantalet varierar mellan sol och skugga. Frågan styr vilka variabler som ska mätas.' },
        { label: '2. Välj metod', text: 'Bestäm om du ska räkna, fånga, mäta eller intervjua. Metoden ska ge svar på frågan och kunna upprepas av någon annan.' },
        { label: '3. Kontrollera förutsättningarna', text: 'Håll variabler som inte undersöks konstanta, som tid på dygnet och ytans storlek. Annars går det inte att veta vad som orsakade skillnaden.' },
        { label: '4. Bestäm urval och antal', text: 'Välj slumpmässiga provytor och tillräckligt många för att få ett tillförlitligt medelvärde. Ett enda prov säger nästan inget om variationen.' },
        { label: '5. Mät och registrera', text: 'Anteckna värden direkt på plats med enhet och tidpunkt. Fusk med efterhandssiffror förstör möjligheten att granska resultatet.' },
        { label: '6. Analysera och rapportera', text: 'Beräkna medelvärde och spridning, rita diagram och jämför med frågan. Redovisa även felkällor och vad som inte gick att mäta.' },
      ],
      note: 'Fältstudier kompletterar experiment. I fält kan forskaren inte styra alla variabler, vilket gör observationer mindre säkra men mer realistiska än försök i laboratorium.',
    },
    model: {
      title: 'Modell: mätning och osäkerhet',
      formula: 'resultat = medelvärde ± osäkerhet',
      symbols: [
        { symbol: 'medelvärde', meaning: 'summan av mätvärdena delat med antalet mätningar' },
        { symbol: 'spridning', meaning: 'hur mycket mätvärdena skiljer sig från varandra' },
        { symbol: 'systematiskt fel', meaning: 'fel som drar alla mätvärden åt samma håll, som en feljusterad våg' },
        { symbol: 'slumpfel', meaning: 'fel som varierar åt olika håll mellan mätningarna' },
      ],
      note: 'Ett systematiskt fel kan inte minskas genom att mäta fler gånger. Det kräver att instrumentet kalibreras eller metoden ändras, medan slumpfel minskar när antalet mätningar ökar.',
    },
    misconceptions: [
      { myth: 'Fler mätningar gör alltid resultatet exakt.', correction: 'Fler mätningar minskar slumpfelet men inte systematiska fel. En felkalibrerad våg ger fel svar även efter hundra mätningar.' },
      { myth: 'Ett experiment som ger väntat resultat är alltid korrekt.', correction: 'Resultatet måste stämma med kontroller och kunna upprepas. Ett väntat resultat kan bero på att försöket är utformat så att det inte kan bli annat.' },
      { myth: 'En hypotes är samma sak som en gissning.', correction: 'En hypotes är en prövbar förklaring som bygger på kunskap. Den ska kunna leda till förutsägelser som går att testa.' },
      { myth: 'Statistik kan bevisa att en slutsats är sann.', correction: 'Statistik anger sannolikheten för att ett resultat uppstått av slumpen. Den ger stöd för en slutsats men bevisar den inte.' },
    ],

    pitfall: {
      myth: 'Att en enkel studie alltid ger generella slutsatser och att modeller visar sanningen.',
      correction: 'Slutsatser gäller det undersökta materialet, och modeller är förenklingar som måste prövas mot data.',
    },
    inquiry: 'Genomför en fältstudie av växtlighet i två miljöer och rapportera med fråga, metod, resultat och slutsats.',
    assessment: 'Du visar att du kan området när du kan planera, genomföra och rapportera en biologisk undersökning.',
  },
};
