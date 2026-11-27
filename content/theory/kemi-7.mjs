// Teorikapitel för kemi i årskurs 7.

export const kemi7 = {
  'Atomens struktur och periodiska systemet – fördjupning': {
    figures: ['atom-skal'],
    intro: [
      'Atomens elektroner är ordnade i skal, och det yttersta skalet avgör hur atomen reagerar. Det periodiska systemet bygger på denna ordning och gör det möjligt att förutsäga egenskaper och jonladdningar.',
      'I det här kapitlet lär du dig elektronkonfiguration på enkel nivå, trender i periodiska systemet och hur jonladdningar kan förutsägas.',
    ],
    parts: [
      {
        heading: 'Elektronskal och valenselektroner',
        paragraphs: [
          'Elektronerna fyller skal enligt bestämda mönster: 2 i första skalet, 8 i andra och 8 i tredje för de vanligaste grundämnena. Antalet valenselektroner, elektronerna i yttersta skalet, bestämmer grupptillhörighet och reaktivitet.',
          'Atomer strävar efter fullt yttre skal. Natrium med en valenselektron avger den lätt och blir Na⁺, medan klor med sju tar upp en och blir Cl⁻. Ädelgaserna har redan fullt skal och reagerar därför nästan inte alls.',
          'Atomens oförstörbarhet är en grundprincip i kemin: vid kemiska reaktioner ordnas atomerna om, men inga atomer skapas eller förstörs. Kärnpartiklarna, det vill säga protoner och neutroner, ändras bara vid kärnreaktioner, inte vid vanliga kemiska reaktioner. Partikelmodeller används för att visualisera hur ämnen är uppbyggda och omvandlas.',
          'Elektronerna rör sig i skal kring kärnan, och varje skal rymmer ett bestämt antal. K-skalet tar två, L-skalet åtta, och för de första tjugo grundämnena tar M-skalet åtta elektroner.',
          'Det yttersta skalets elektroner kallas valenselektroner och är de som deltar i bindningar. Antalet valenselektroner avgör därför både grupptillhörighet och hur ämnet reagerar med andra.',
          'En atom som har fullt yttersta skal är stabil och reagerar därför ogärna. Det är förklaringen till att ädelgaserna står ensamma i systemet och sällan bildar föreningar.',
        ],
      },
      {
        heading: 'Trender i periodiska systemet',
        paragraphs: [
          'Atomic radie minskar åt höger i en period eftersom kärnladdningen ökar och drar elektronerna hårdare. Nedåt i en grupp ökar radien eftersom fler skal tillkommer. Det påverkar hur lätt atomen avger elektroner.',
          'Jonisationsenergi är den energi som krävs för att avlägsna en elektron och ökar åt höger och uppåt i systemet. Elektronegativitet anger hur hårt en atom drar till sig elektroner i en bindning och är högst hos fluor.',
          'Atomradien avtar åt höger i en period, eftersom kärnans positiva laddning ökar medan elektronerna hamnar i samma skal. Nedåt i en grupp ökar radien i stället, eftersom nya skal tillkommer.',
          'Elektronegativiteten, alltså hur starkt en atom drar till sig elektroner i en bindning, ökar åt höger och uppåt i systemet. Fluor har högst värde och cesium ett av de lägsta.',
          'Därför går det att förutsäga bindningstyp: stor skillnad i elektronegativitet ger jonbindning, liten skillnad ger kovalent bindning. Trender är alltså inte bara mönster utan användbara verktyg.',
        ],
      },
      {
        heading: 'Grupper med typiska egenskaper',
        paragraphs: [
          'Alkalimetallerna i grupp 1 är mjuka, reagerar kraftigt med vatten och bildar +1-joner. Halogenerna i grupp 17 är reaktiva icke-metaller som bildar −1-joner. Ädelgaserna i grupp 18 är stabila.',
          'Övergångsmetallerna har varierande laddning och kan bilda färgade föreningar, vilket används i pigment och analys. Att känna igen grupperna gör det möjligt att förutsäga reaktioner utan att prova sig fram.',
          'Våra förklaringsmodeller har vuxit fram historiskt: Dalton beskrev atomer som odelbara kulor, Thomson föreslog elektroner i en positiv massa, Rutherford visade att kärnan är liten och tung, och Bohr införde elektronskal. Varje modell förklarade mer än den förra men ersattes när nya rön krävde det. Denna föränderlighet är typisk för vetenskapen: modeller är verktyg som förbättras, inte slutgiltiga sanningar.',
          'Grupp 1 innehåller alkalimetallerna, som har ett valenselektron och därför lätt avger det. De är mjuka, reagerar kraftigt med vatten och förvaras i olja eftersom de oxiderar i luft.',
          'Grupp 17 är halogenerna, som saknar en elektron för att fylla skalet. De tar därför lätt upp en elektron och bildar negativa joner, och reaktiviteten avtar nedåt i gruppen.',
          'Grupp 18 är ädelgaserna med fyllda skal. De används när något ska vara kemiskt stabilt, till exempel argon som skyddsgas vid svetsning eller helium i ballonger.',
        ],
      },
    ],
    concepts: [
      { term: 'valenselektron', text: 'Elektron i atomens yttersta skal som avgör kemisk reaktivitet.' },
      { term: 'elektronskal', text: 'Ett skal av elektroner runt atomkärnan som fylls i en bestämd ordning.' },
      { term: 'jonladdning', text: 'Den laddning en atom får när den avger eller tar upp elektroner.' },
      { term: 'elektronegativitet', text: 'Ett mått på hur hårt en atom drar till sig elektroner i en bindning.' },
      { term: 'jonisationsenergi', text: 'Den energi som krävs för att avlägsna en elektron från en atom.' },
    ],
    example: {
      title: 'Genomfört exempel: förutsäg en jon',
      steps: [
        { label: '1. Hitta grundämnet', text: 'Magnesium står i grupp 2 och har 12 elektroner.' },
        { label: '2. Bestäm valenselektroner', text: 'Det tredje skalet har 2 elektroner.' },
        { label: '3. Bedöm förändring', text: 'Att avge två elektroner ger fullt andra skal.' },
        { label: '4. Bestäm laddning', text: 'Magnesium bildar jon med laddningen +2.' },
        { label: '5. Slutsats', text: 'Gruppnumret ger en ledtråd om vilken jon som bildas.' },
      ],
    },
    connections: [
      'Atomstruktur förklarar bindningar, reaktioner och ämnens egenskaper och är grunden för resten av kemin.',
      'Kapitlet förbereder arbetet med bindningstyper och molberäkningar.',
    ],
    summary: [
      'Elektronerna finns i skal, och antalet valenselektroner bestämmer grupp och reaktivitet. Målet är ett fullt yttre skal, vilket styr hur atomen reagerar.',
      'Atomradie, jonisationsenergi och elektronegativitet följer tydliga trender, och grupperna har typiska egenskaper.',
    ],
    exam: [
      'Kunna förklara vad valenselektroner är.',
      'Kunna bestämma jonladdning för enkla grundämnen.',
      'Kunna förklara varför atomradien minskar åt höger i en period.',
      'Kunna förklara vad elektronegativitet är.',
      'Kunna beskriva egenskaper hos alkalimetaller och halogener.',
      'Kunna förklara varför ädelgaser är stabila.',
    ],
    process: {
      title: 'Bestäm ett grundämnes plats och egenskaper',
      steps: [
        { label: '1. Räkna protonerna', text: 'Atomnumret i periodiska systemet anger antalet protoner i kärnan. Det talet bestämmer vilket grundämne det är och ändras aldrig vid kemiska reaktioner.' },
        { label: '2. Fördela elektronerna', text: 'Elektronerna fyller skalet närmast kärnan först: två i K-skalet, åtta i L-skalet och därefter upp till åtta i M-skalet för de första tjugo ämnena.' },
        { label: '3. Läs perioden', text: 'Periodnumret anger hur många skal som används. Väte och helium ligger i period 1, natrium och klor i period 3, vilket stämmer med antalet fyllda skal.' },
        { label: '4. Läs gruppen', text: 'Antalet valenselektroner avgör gruppen för huvudgrupperna. Ett valenselektron ger grupp 1, sju ger grupp 17 och åtta ger grupp 18.' },
        { label: '5. Bedöm reaktiviteten', text: 'Ämnen med nästan fullt eller nästan tomt yttersta skal reagerar lätt, medan ädelgaserna med fyllda skal är mycket svårreaktiva.' },
        { label: '6. Förutsäg jonladdningen', text: 'Metaller i grupp 1 och 2 avger elektroner och blir positiva joner, medan halogenerna tar upp en elektron och blir negativa. Laddningen är därför förutsägbar från gruppen.' },
      ],
      note: 'Periodiska systemet är ordnat efter atomnummer, inte efter massa. Det var först när ordningen byggde på atomnummer som alla platser stämde och de återstående luckorna kunde förklaras.',
    },
    model: {
      title: 'Modell: atomens byggnad och plats',
      formula: 'A = Z + N',
      symbols: [
        { symbol: 'Z', meaning: 'atomnummer, antalet protoner i kärnan och därmed ämnets identitet' },
        { symbol: 'A', meaning: 'masstal, summan av protoner och neutroner i kärnan' },
        { symbol: 'valenselektron', meaning: 'elektron i det yttersta skalet, avgör grupp och reaktivitet' },
        { symbol: 'isotop', meaning: 'variant av samma grundämne med olika antal neutroner och därmed olika masstal' },
      ],
      note: 'En atom är elektriskt neutral eftersom antalet protoner och elektroner är lika. Bildas en jon beror det på att atomen avgett eller tagit upp elektroner, aldrig på att protoner ändrats.',
    },
    misconceptions: [
      { myth: 'Atomnumret anger antalet neutroner.', correction: 'Atomnumret anger antalet protoner och bestämmer vilket grundämne det är. Antalet neutroner kan variera mellan isotoper av samma ämne.' },
      { myth: 'Alla atomer av ett grundämne har samma masstal.', correction: 'Grundämnen finns ofta som flera isotoper med olika antal neutroner. Masstalet skiljer sig därför mellan isotoperna, medan atomnumret är detsamma.' },
      { myth: 'Ädelgaser kan inte bilda några föreningar alls.', correction: 'Ädelgaser har fyllda skal och reagerar mycket svårt, men ett fåtal föreningar har framställts. Vanliga ädelgaser är dock fortfarande praktiskt taget inerta.' },
      { myth: 'Periodiska systemet är sorterat efter atommassa.', correction: 'Ordningen är atomnummer. Masstalet ökar oftast i samma följd, men undantag som argon och kalium visar varför massan inte kan vara den avgörande principen.' },
    ],

    pitfall: {
      myth: 'Att gruppnummer alltid motsvarar antalet elektroner i yttersta skalet och att alla atomer vill avge elektroner.',
      correction: 'Gruppnumret anger antal valenselektroner för huvudgrupperna, och atomer kan både avge och ta upp elektroner beroende på utgångsläge.',
    },
    inquiry: 'Rita elektronskal för de tio första grundämnena och jämför med deras placering i periodiska systemet.',
    assessment: 'Du visar att du kan området när du kan förklara elektronskal, joner och trender i periodiska systemet.',
  },

  'Kemiska bindningar och ämnens egenskaper': {
    figures: ['bindningar'],
    intro: [
      'Bindningstypen avgör om ett ämne är hårt eller mjukt, leder ström och löser sig i vatten. Kovalenta bindningar, jonbindningar och metallbindningar ger helt olika egenskaper.',
      'I det här kapitlet lär du dig förklara egenskaper utifrån bindningstyp och hur intermolekylära krafter påverkar kokpunkt och löslighet.',
    ],
    parts: [
      {
        heading: 'Kovalenta bindningar och molekylföreningar',
        paragraphs: [
          'I en kovalent bindning delar atomer elektroner. Bindningen kan vara opolär, som i O₂, eller polär, som i HCl. Polära molekyler dras till varandra med dipol-dipolkrafter, och molekyler med väte bundet till O, N eller F kan bilda vätebindningar.',
          'Molekylföreningar har ofta låga smält- och kokpunkter eftersom krafterna mellan molekylerna är svaga jämfört med kovalenta bindningar. De leder inte ström i fast form eller lösning om de inte bildar joner.',
          'I en kovalent bindning delar två atomer på ett eller flera elektronpar. Bindningen blir stark, men molekylerna hålls ihop av svagare krafter, vilket ger låga smält- och kokpunkter.',
          'Är elektronerna ojämnt delade blir bindningen polär, med en partiellt negativ och en partiellt positiv ände. Polära molekyler löser sig lättare i vatten än opolära, vilket förklarar varför socker löser sig men fett inte gör det.',
          'Storleken på molekylen spelar också roll: ju fler atomer, desto starkare sammanhållning mellan molekylerna och desto högre kokpunkt. Därför är metan en gas medan längre kolväten är vätskor.',
        ],
      },
      {
        heading: 'Jonbindningar och gitter',
        paragraphs: [
          'Jonföreningar består av positiva och negativa joner i ett gitter. Bindningen är stark och ger hög smältpunkt och sprödhet. När jonföreningen smälts eller löses blir jonerna rörliga och leder ström.',
          'Lösligheten beror på om jonernas attraktion kan övervinnas av vattnets vätebindningar. Salter med stark gitterenergi löses sämre, medan salter med svagare gitter löses lättare. Temperatur påverkar också lösligheten.',
          'En jonbindning uppstår mellan en metall som avger elektroner och en ickemetall som tar upp dem. Natrium blir positiv och klor negativ, och jonerna dras sedan till varandra av elektrisk attraktion.',
          'Jonerna ordnar sig i ett gitter där varje jon omges av flera joner med motsatt laddning. Gittret gör salter hårda och spröda med hög smältpunkt, eftersom många bindningar måste brytas samtidigt.',
          'Ett fast salt leder inte ström, men en saltlösning eller en smälta gör det. Det är ett av de enklaste sätten att visa att ämnet består av rörliga joner.',
        ],
      },
      {
        heading: 'Metallbindningar och material',
        paragraphs: [
          'I metaller delar atomerna på fria elektroner i en elektronhavsmodell. Elektronerna kan röra sig fritt, vilket ger hög ledningsförmåga och värmeöverföring. Skikten kan glida, vilket ger formbarhet.',
          'Bindningstypen förklarar också hårdhet och korrosion. Legeringar blandar atomer av olika storlek, vilket försvårar skiktglidning och ger hårdare material. Rostfritt stål skyddas av ett oxidskikt av krom.',
          'I en metall sitter positiva joner i ett hav av elektroner som kan röra sig fritt genom materialet. Elektronerna förklarar både den goda ledningsförmågan och att metallen går att hamra och dra ut till tråd.',
          'Olika metaller har olika hårdhet och smältpunkt beroende på hur starkt jonerna hålls samman. Legeringar blandar metaller för att få egenskaper som ren metall saknar, som hårdare stål.',
          'Metallens yta kan oxidera och bilda ett skikt som skyddar eller förstör. Aluminium bildar ett tätt oxidskikt som skyddar, medan järns rost flagar och släpper igenom vatten och syre.',
        ],
      },
    ],
    concepts: [
      { term: 'jonbindning', text: 'Den starka attraktionen mellan positiva och negativa joner i ett gitter.' },
      { term: 'metallbindning', text: 'Bindning i metaller där elektroner delas och kan röra sig fritt.' },
      { term: 'vätebindning', text: 'En stark attraktion mellan molekyler där väte är bundet till syre, kväve eller fluor.' },
      { term: 'gitterenergi', text: 'Den energi som krävs för att bryta upp ett jongitter.' },
      { term: 'dipol', text: 'En molekyl med en positiv och en negativ ände på grund av polära bindningar.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför kokpunkter',
      steps: [
        { label: '1. Välj ämnen', text: 'Metan, vatten och natriumklorid.' },
        { label: '2. Bestäm bindningstyp', text: 'Metan är opolär molekyl, vatten polär med vätebindningar, salt en jonförening.' },
        { label: '3. Jämför krafter', text: 'Jonbindning är starkast, vätebindning näst starkast.' },
        { label: '4. Läs kokpunkter', text: 'Salt har högst, vatten högre än metan.' },
        { label: '5. Slutsats', text: 'Krafterna mellan partiklarna förklarar skillnaderna.' },
      ],
    },
    connections: [
      'Bindningar förklarar materialval, löslighet och ledningsförmåga och knyter ihop alla kemikapitel.',
      'Kapitlet förbereder arbetet med reaktioner och energiförändringar.',
    ],
    summary: [
      'Kovalenta bindningar ger molekyler med svaga krafter mellan sig, jonbindningar ger hårda gitter och metallbindningar ger fria elektroner.',
      'Bindningstyp och intermolekylära krafter förklarar smältpunkt, löslighet, hårdhet och ledningsförmåga.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan jonbindning och kovalent bindning.',
      'Kunna förklara varför vatten har hög kokpunkt.',
      'Kunna förklara varför metaller leder ström.',
      'Kunna förklara varför jonföreningar är spröda.',
      'Kunna rangordna bindningsstyrkor.',
      'Kunna koppla bindningstyp till löslighet i vatten.',
    ],
    process: {
      title: 'Avgör vilken bindningstyp ett ämne har',
      steps: [
        { label: '1. Läs formeln', text: 'Se vilka grundämnen som ingår och om ämnet består av joner eller av molekyler. Natriumklorid skrivs NaCl som en formelenhet, medan vatten skrivs H₂O som en molekyl.' },
        { label: '2. Jämför elektronegativitet', text: 'Beräkna skillnaden mellan ämnena i bindningen. Är skillnaden stor, ungefär över 1,7, är bindningen huvudsakligen jonisk.' },
        { label: '3. Klassificera bindningen', text: 'Liten skillnad ger kovalent bindning, stor skillnad ger jonbindning och metaller sinsemellan ger metallbindning. Typen förklarar sedan ämnets egenskaper.' },
        { label: '4. Pröva smältpunkten', text: 'Jonföreningar har hög smältpunkt eftersom jonerna sitter i ett fast gitter. Molekylföreningar har ofta låg smältpunkt eftersom molekylerna hålls ihop av svaga krafter.' },
        { label: '5. Testa ledningsförmågan', text: 'Ett fast salt leder inte ström, men en saltlösning gör det eftersom jonerna då kan röra sig. Metaller leder ström både som fasta och smälta tack vare fria elektroner.' },
        { label: '6. Koppla till användning', text: 'Bindningstypen förklarar varför salt används för att sänka smältpunkten på is, varför metaller kan formas och varför plast inte leder ström.' },
      ],
      note: 'Bindningstyperna är modeller, inte skarpa gränser. Många ämnen ligger mellan kovalent och jonisk bindning, och då avgör egenskaperna i praktiken vilken beskrivning som är mest användbar.',
    },
    model: {
      title: 'Modell: bindningstyper',
      formula: 'Δ elektronegativitet → bindningstyp',
      symbols: [
        { symbol: 'kovalent bindning', meaning: 'två atomer delar ett elektronpar, vanligt mellan ickemetaller' },
        { symbol: 'jonbindning', meaning: 'bindning mellan positiva och negativa joner i ett gitter' },
        { symbol: 'metallbindning', meaning: 'positiva metalljoner i ett hav av fria elektroner' },
        { symbol: 'polär bindning', meaning: 'kovalent bindning där elektronerna dras ojämnt, vilket ger partiella laddningar' },
      ],
      note: 'I en jonförening finns inga enskilda molekyler. Formeln NaCl anger förhållandet mellan jonerna, inte en molekyl med en natrium- och en kloratom.',
    },
    misconceptions: [
      { myth: 'Ett salt består av molekyler.', correction: 'Ett salt består av joner i ett gitter, där varje jon omges av flera motsatta joner. Formeln anger förhållandet mellan jonerna, inte en enskild molekyl.' },
      { myth: 'Metaller hålls ihop av jonbindningar.', correction: 'I metaller hålls de positiva jonerna ihop av metallbindningen, där elektronerna är fria att röra sig genom hela materialet. Det förklarar både formbarheten och ledningsförmågan.' },
      { myth: 'Kovalenta föreningar leder alltid ström.', correction: 'De flesta molekylföreningar leder inte ström, eftersom de saknar fria laddningar. Undantag finns, som syror som avger joner när de löses i vatten.' },
      { myth: 'En bindning är antingen helt jonisk eller helt kovalent.', correction: 'Bindningar ligger på en skala beroende på skillnaden i elektronegativitet. Därför talar kemister om bindningens karaktär snarare än om två helt skilda slag.' },
    ],

    pitfall: {
      myth: 'Att alla molekyler är polära och att jonföreningar leder ström i fast form.',
      correction: 'Symmetriska molekyler kan vara opolära, och joner i fast gitter sitter stilla och leder därför inte ström.',
    },
    inquiry: 'Testa löslighet och ledningsförmåga för socker, salt och metall och förklara resultaten med bindningstyper.',
    assessment: 'Du visar att du kan området när du kan förklara egenskaper utifrån bindningstyp och intermolekylära krafter.',
  },

  'Mol och molmassa': {
    figures: ['molbegreppet'],
    intro: [
      'Atomer är för små för att räknas en och en, så kemister räknar i mol. Ett mol innehåller 6,02 · 10²³ partiklar, Avogadros tal, och molmassan anger hur många gram ett mol av ett ämne väger.',
      'I det här kapitlet lär du dig räkna mellan massa, mol och antal partiklar, vilket är grunden för alla kemiska beräkningar.',
    ],
    parts: [
      {
        heading: 'Molbegreppet',
        paragraphs: [
          'Ett mol är en mängd, precis som ett dussin, men mycket större. Avogadros tal 6,02 · 10²³ är valt så att ett mol atomer av ett grundämne väger lika många gram som atommassan i periodiska systemet.',
          'Molmassan har enheten g/mol. För vatten, H₂O, blir molmassan 2 · 1 + 16 = 18 g/mol. För att räkna antal mol divideras massan med molmassan: n = m / M.',
          'En mol är ett bestämt antal partiklar, ungefär 6,02 · 10²³, vilket kallas Avogadros konstant. Talet är valt så att en mol av ett grundämne väger lika många gram som atommassan anger.',
          'Molbegreppet gör det möjligt att räkna på partiklar utan att räkna dem en och en. Kemister väger i stället ämnet och räknar om massan till mol, eftersom reaktioner sker i bestämda förhållanden mellan mol.',
          'En mol av vilket ämne som helst innehåller samma antal partiklar, men vikten skiljer sig. En mol bly väger mycket mer än en mol vatten, eftersom blyatomerna är tyngre.',
        ],
      },
      {
        heading: 'Beräkningar med mol',
        paragraphs: [
          'Sambandet n = m / M gör det möjligt att gå mellan massa och substansmängd. Känner du molmassan kan du beräkna massan av ett visst antal mol, och tvärtom.',
          'För att räkna antal partiklar multipliceras antalet mol med Avogadros tal. Dessa beräkningar är centrala vid beredning av lösningar och vid stökiometri, där mängder av reaktanter och produkter jämförs.',
          'Molmassan beräknas genom att summera atommassorna i formeln. För natriumklorid NaCl blir det 23,0 + 35,5 = 58,5 g/mol, vilket innebär att en mol salt väger 58,5 gram.',
          'Med sambandet n = m / M kan du gå från vägd massa till mol, och med m = n · M går du åt andra hållet. Båda riktningarna behövs när en receptmängd ska räknas om till något som går att väga.',
          'Ett vanligt fel är att blanda ihop formel och massa, till exempel att tro att 1 mol NaCl innehåller 58,5 natriumatomer. Formeln anger förhållandet mellan jonerna, och molmassan gäller hela formelenheten.',
        ],
      },
      {
        heading: 'Mol i praktiken',
        paragraphs: [
          'I laboratoriet vägs ämnen och omvandlas till mol för att kunna användas i reaktionsformler. Recept på lösningar anges ofta i mol per liter, vilket kräver att molmassan är känd.',
          'Molbegreppet förklarar också varför små massor kan innehålla enorma antal partiklar. En tesked vatten innehåller fler molekyler än det finns stjärnor i observerbara universum, vilket visar varför räknande i mol behövs.',
          'I laboratoriet vägs ämnet upp och mängden anges sedan i mol när den ska användas i en reaktion. Det gör att mängder av helt olika ämnen kan jämföras på samma skala.',
          'För gaser används ofta molvolymen: vid rumstemperatur och normalt tryck upptar en mol gas ungefär 24 dm³. Därför kan volymen av en gas användas för att uppskatta substansmängden.',
          'Läkemedel doseras i milligram men verkar per molekyl, och då är mol det mått som kopplar dosen till antalet verksamma molekyler. Molbegreppet är alltså inte bara teori utan styr verkliga doser.',
        ],
      },
    ],
    concepts: [
      { term: 'mol', text: 'En mängd som innehåller 6,02 · 10²³ partiklar.' },
      { term: 'Avogadros tal', text: 'Antalet partiklar i ett mol, 6,02 · 10²³.' },
      { term: 'molmassa', text: 'Massan av ett mol av ett ämne, angiven i gram per mol.' },
      { term: 'substansmängd', text: 'Antalet mol av ett ämne, betecknat n.' },
      { term: 'atommassa', text: 'Massan av en atom uttryckt i atommasseenheter.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna mol och partiklar',
      steps: [
        { label: '1. Bestäm molmassa', text: 'Vatten har molmassan 18 g/mol.' },
        { label: '2. Väg', text: 'Du har 36 g vatten.' },
        { label: '3. Beräkna mol', text: 'n = 36 / 18 = 2 mol.' },
        { label: '4. Beräkna partiklar', text: '2 · 6,02 · 10²³ = 1,2 · 10²⁴ molekyler.' },
        { label: '5. Kontrollera', text: 'Dubbelt så många gram som molmassan ger 2 mol, vilket stämmer.' },
      ],
    },
    connections: [
      'Molberäkningar behövs för koncentration, stökiometri och gasberäkningar och är grunden för kvantitativ kemi.',
      'Kapitlet knyter ihop atommassa med praktiska laborationer.',
    ],
    summary: [
      'Ett mol innehåller 6,02 · 10²³ partiklar, och molmassan anger massan per mol. Sambandet n = m / M knyter massa till substansmängd.',
      'Med Avogadros tal kan antal mol omvandlas till antal partiklar, vilket används vid beredning och beräkningar.',
    ],
    exam: [
      'Kunna förklara vad ett mol är.',
      'Kunna beräkna molmassa för en enkel förening.',
      'Kunna beräkna antal mol från massa.',
      'Kunna beräkna massa från antal mol.',
      'Kunna beräkna antal partiklar med Avogadros tal.',
      'Kunna förklara varför kemister räknar i mol.',
    ],
    process: {
      title: 'Räkna från massa till substansmängd',
      steps: [
        { label: '1. Väg ämnet', text: 'Väg upp massan med en våg och anteckna värdet i gram. Massan är den storhet du kan mäta direkt, medan substansmängden måste beräknas.' },
        { label: '2. Beräkna molmassan', text: 'Summera atommassorna i formeln: vatten H₂O ger 2 · 1,0 + 16,0 = 18,0 g/mol. Molmassan är alltså massan av en mol av ämnet.' },
        { label: '3. Beräkna substansmängden', text: 'Dela massan med molmassan: n = m / M. Av 36 g vatten blir det 36 / 18 = 2 mol, vilket är svaret i enheten mol.' },
        { label: '4. Kontrollera enheten', text: 'Gram delat med gram per mol ger mol, eftersom enheterna förkortas. Stämmer inte enheten har formeln använts fel och svaret blir fel.' },
        { label: '5. Räkna vidare vid behov', text: 'Vill du veta antalet partiklar multiplicerar du med Avogadros konstant: N = n · 6,02 · 10²³. Två mol vatten innehåller alltså ungefär 1,2 · 10²⁴ molekyler.' },
        { label: '6. Pröva rimligheten', text: 'Jämför svaret med molmassan: ett svar som säger att 100 g vatten är 100 mol är orimligt, eftersom en mol bara väger 18 g.' },
      ],
      note: 'Molmassan skrivs ofta med enheten g/mol, men kan också anges som u per formelenhet. För beräkningar i laboratorieskala är g/mol den enhet som används.',
    },
    model: {
      title: 'Modell: massa, mol och partiklar',
      formula: 'n = m / M      N = n · N_A',
      symbols: [
        { symbol: 'n', meaning: 'substansmängd i mol' },
        { symbol: 'm', meaning: 'massa i gram' },
        { symbol: 'M', meaning: 'molmassa i gram per mol, summan av atommassorna i formeln' },
        { symbol: 'N_A', meaning: 'Avogadros konstant, 6,02 · 10²³ partiklar per mol' },
      ],
      note: 'Molmassan för en förening är summan av atommassorna, inte ett medelvärde. Därför väger en mol vatten 18 g medan en mol syrgas väger 32 g, trots att båda innehåller syre.',
    },
    misconceptions: [
      { myth: 'Mol är ett mått på massa.', correction: 'Mol är en mängd partiklar, inte en massa. Hur mycket en mol väger beror på ämnet och anges av molmassan.' },
      { myth: 'Molmassa och massa är samma sak.', correction: 'Massan mäts i gram och gäller den mängd du vägt upp. Molmassan är massan av en mol och är en egenskap hos ämnet, med enheten g/mol.' },
      { myth: 'En mol väger alltid ett gram.', correction: 'En mol väger lika många gram som molmassan anger. För kol är det 12 g, för vatten 18 g och för syrgas 32 g.' },
      { myth: 'Man måste räkna partiklarna en och en för att veta hur många de är.', correction: 'Antalet fås genom att multiplicera substansmängden med Avogadros konstant. Molbegreppet finns just för att partiklarna är för många att räkna.' },
    ],

    pitfall: {
      myth: 'Att mol är en massa och att molmassan är samma som atommassan utan enhet.',
      correction: 'Mol är en mängd partiklar. Molmassan är massa per mol och anges i g/mol.',
    },
    inquiry: 'Väg 5 g av tre ämnen och beräkna antalet mol. Jämför vilket ämne som innehåller flest partiklar.',
    assessment: 'Du visar att du kan området när du kan räkna mellan massa, mol och antal partiklar.',
  },

  'Koncentration i mol per liter': {
    figures: ['losning'],
    intro: [
      'Koncentration anger hur mycket löst ämne som finns per volym lösning. Inom kemin anges den ofta i mol per kubikdecimeter, mol/dm³, vilket också kallas molaritet.',
      'I det här kapitlet lär du dig beräkna koncentration, bereda lösningar och späda dem korrekt.',
    ],
    parts: [
      {
        heading: 'Molaritet',
        paragraphs: [
          'Molaritet beräknas som substansmängd delat med volym: c = n / V. En lösning med 0,5 mol salt i 2 dm³ vatten har koncentrationen 0,25 mol/dm³. Enheten skrivs ofta M.',
          'Volymen avser lösningens volym, inte lösningsmedlets. När ett ämne löses upp kan volymen ändras något, och därför fylls mätkolvar till en bestämd volym efter upplösning.',
          'Molaritet är antalet mol löst ämne per kubikdecimeter lösning, och enheten skrivs mol/dm³ eller M. Den anger alltså hur tätt partiklarna sitter i lösningen, inte hur mycket som finns totalt.',
          'Koncentrationen påverkar reaktionshastigheten och hur mycket produkt som kan bildas. Därför är det viktigt att skilja på mängd och koncentration när en lösning ska användas i ett försök.',
          'Volymen som används är lösningens volym, inte lösningsmedlets. Det gör skillnad när mycket ämne löses upp, eftersom volymen då ökar något efter blandningen.',
        ],
      },
      {
        heading: 'Beredning av lösningar',
        paragraphs: [
          'För att bereda en lösning beräknas först massan av ämnet med molmassa och önskad mängd. Ämnet vägs, löses i lite vatten och överförs kvantitativt till en mätkolv som fylls till märket.',
          'Noggrannhet är viktig: droppar som spills eller glas som inte sköljs ger fel koncentration. Mätkolvar och pipetter används därför i stället för muggar när precision krävs.',
          'Vid beredning används en mätkolv med ett märke som anger exakt volym. Kolven fylls till märket först efter att ämnet lösts, så att volymen stämmer med beräkningen.',
          'Ordningen spelar roll: löses ämnet upp i för lite vätska går det snabbare, men volymen måste justeras efteråt. Hälls all vätska i först blir det svårt att få rätt slutvolym.',
          'Noggrannheten begränsas av vågen och mätkolven. Därför anges koncentrationen med lagom många siffror, och fler decimaler än utrustningen klarar ger en falsk känsla av precision.',
        ],
      },
      {
        heading: 'Spädning',
        paragraphs: [
          'Vid spädning är mängden löst ämne konstant medan volymen ökar. Sambandet c₁V₁ = c₂V₂ används för att beräkna ny koncentration eller vilken volym som behövs.',
          'Spädning används i laboratoriet för att få lämpliga koncentrationer och i vardagen när saft blandas. Att förstå spädning gör det möjligt att undvika fel i både kemilabb och medicinering.',
          'Vid spädning tas en bestämd volym av den starkare lösningen och späds med lösningsmedel till en större volym. Antalet mol är detsamma, men de finns nu i en större volym.',
          'Sambandet c₁ · V₁ = c₂ · V₂ gör det möjligt att beräkna den nya koncentrationen. Späds 50 cm³ av 0,40 M till 200 cm³ blir koncentrationen 0,10 M.',
          'Spädning används i laboratoriet för att få lämpliga koncentrationer och i vardagen när saft blandas med vatten. I båda fallen gäller samma princip: mängden ämne är konstant medan volymen ändras.',
        ],
      },
    ],
    concepts: [
      { term: 'koncentration', text: 'Mängden löst ämne per volym lösning, ofta i mol per kubikdecimeter.' },
      { term: 'molaritet', text: 'Koncentration uttryckt i mol per liter, betecknad M.' },
      { term: 'mätkolv', text: 'Ett kärl med noggrann volymmarkering som används vid beredning av lösningar.' },
      { term: 'spädning', text: 'Att öka volymen med lösningsmedel så att koncentrationen sjunker.' },
      { term: 'pipett', text: 'Ett instrument för att mäta upp noggranna små volymer.' },
    ],
    example: {
      title: 'Genomfört exempel: bered 250 cm³ NaCl 0,1 mol/dm³',
      steps: [
        { label: '1. Beräkna mol', text: 'n = c · V = 0,1 · 0,25 = 0,025 mol.' },
        { label: '2. Beräkna massa', text: 'Molmassan för NaCl är 58,5 g/mol, alltså 1,46 g.' },
        { label: '3. Väg', text: 'Väg 1,46 g salt noggrant.' },
        { label: '4. Lös och fyll', text: 'Lös i lite vatten och fyll till 250 cm³ i mätkolv.' },
        { label: '5. Kontrollera', text: 'Blanda väl och märk lösningen med koncentration och datum.' },
      ],
    },
    connections: [
      'Koncentration knyter ihop molberäkningar med titrering och reaktionsberäkningar.',
      'Kapitlet förbereder arbetet med syra-basberäkningar.',
    ],
    summary: [
      'Molaritet är substansmängd per volym lösning. Vid beredning beräknas massa med molmassa och lösningen fylls till exakt volym.',
      'Vid spädning är mängden löst ämne konstant, och sambandet c₁V₁ = c₂V₂ används för beräkningar.',
    ],
    exam: [
      'Kunna beräkna koncentration i mol/dm³.',
      'Kunna beräkna massa som behövs för en lösning.',
      'Kunna förklara varför mätkolv används.',
      'Kunna använda sambandet c₁V₁ = c₂V₂.',
      'Kunna förklara vad som händer med koncentrationen vid spädning.',
      'Kunna ange tre felkällor vid beredning av lösning.',
    ],
    process: {
      title: 'Bered en lösning med bestämd koncentration',
      steps: [
        { label: '1. Bestäm volymen', text: 'Välj hur stor lösning som ska beredas och ange volymen i kubikdecimeter, eftersom 1 dm³ = 1 liter. En mätkolv används när volymen måste vara noggrann.' },
        { label: '2. Beräkna substansmängden', text: 'Multiplicera koncentrationen med volymen: n = c · V. För 0,50 dm³ av 0,20 mol/dm³ behövs 0,10 mol av ämnet.' },
        { label: '3. Räkna om till massa', text: 'Använd molmassan för att få den massa som ska vägas upp: m = n · M. Är molmassan 58,5 g/mol vägs 5,85 g upp.' },
        { label: '4. Lös upp ämnet', text: 'Lös upp det vägda ämnet i lite lösningsmedel i en bägare. Vänta tills allt löst sig innan volymen justeras, annars blir koncentrationen fel.' },
        { label: '5. Späd till märket', text: 'Häll över lösningen i mätkolven och fyll på lösningsmedel till märket. Blanda noggrant, eftersom koncentrationen annars blir ojämn i kolven.' },
        { label: '6. Kontrollera resultatet', text: 'Jämför den beräknade koncentrationen med den önskade och kontrollera enheterna. Ett svar i mol/dm³ ska vara rimligt i förhållande till utgångsmängderna.' },
      ],
      note: 'Koncentration anges i mol per kubikdecimeter, mol/dm³, vilket är samma sak som M. En lösning med 0,20 mol/dm³ skrivs också 0,20 M.',
    },
    model: {
      title: 'Modell: koncentration och spädning',
      formula: 'c = n / V      c₁ · V₁ = c₂ · V₂',
      symbols: [
        { symbol: 'c', meaning: 'koncentration i mol per kubikdecimeter (mol/dm³)' },
        { symbol: 'n', meaning: 'substansmängd löst ämne i mol' },
        { symbol: 'V', meaning: 'lösningens volym i kubikdecimeter' },
        { symbol: 'spädning', meaning: 'att öka volymen utan att mängden löst ämne ändras' },
      ],
      note: 'Vid spädning är mängden löst ämne densamma före och efter, eftersom bara lösningsmedel tillförs. Därför gäller c₁ · V₁ = c₂ · V₂, och koncentrationen sjunker när volymen ökar.',
    },
    misconceptions: [
      { myth: 'Koncentration är samma sak som mängd löst ämne.', correction: 'Koncentration anger mängd per volym. Två glas kan innehålla lika mycket socker men ha olika koncentration om volymerna skiljer sig.' },
      { myth: 'Spädning minskar mängden löst ämne.', correction: 'Vid spädning tillförs bara lösningsmedel, så antalet mol är oförändrat. Det som ändras är volymen och därmed koncentrationen.' },
      { myth: 'En mättad lösning innehåller inget löst ämne.', correction: 'En mättad lösning innehåller så mycket löst ämne som möjligt vid den aktuella temperaturen. Överskottet ligger då kvar som fast ämne.' },
      { myth: 'Enheten M betyder mol per kilogram lösningsmedel.', correction: 'M står för mol per kubikdecimeter lösning, alltså mol/dm³. Mol per kilogram lösningsmedel är en annan storhet och skrivs molal.' },
    ],

    pitfall: {
      myth: 'Att koncentrationen anger mängd löst ämne och att volymen kan mätas med vilket kärl som helst.',
      correction: 'Koncentration är mängd per volym, och volymen måste mätas noggrant med mätkolv eller pipett.',
    },
    inquiry: 'Bered 100 cm³ av en lösning med given koncentration och späd den sedan till hälften. Kontrollera med ledningsförmåga eller färgintensitet.',
    assessment: 'Du visar att du kan området när du kan bereda och späda lösningar och beräkna koncentrationer.',
  },

  'Stökiometri – beräkningar i reaktioner': {
    figures: ['stokiometri'],
    intro: [
      'En balanserad reaktionsformel visar i vilka proportioner ämnena reagerar. Med molbegreppet kan du beräkna hur mycket av ett ämne som behövs eller bildas.' ,
      'I det här kapitlet lär du dig räkna från massa till massa via mol och förklara begränsande reaktant och utbyte.' ,
    ],
    parts: [
      {
        heading: 'Molförhållanden',
        paragraphs: [
          'Koefficienterna i en balanserad formel anger molförhållandet. I 2 H₂ + O₂ → 2 H₂O reagerar två mol vätgas med en mol syre och bildar två mol vatten. Förhållandet gäller oavsett mängd, så länge proportionerna hålls.' ,
          'För att räkna från massa till massa omvandlas först massan till mol med molmassan, sedan används molförhållandet och till sist omvandlas mol till massa igen. Ordningen är viktig eftersom formeln bara ger förhållanden.' ,
          'En balanserad ekvation visar hur många mol av varje ämne som deltar. Koefficienterna är heltal och anger förhållandet, inte de faktiska mängderna i ett enskilt försök.',
          'För att använda förhållandet måste alla mängder först räknas om till mol. Massor kan inte jämföras direkt, eftersom olika ämnen har olika molmassa.',
          'När molförhållandet är känt går det att beräkna hur mycket produkt som högst kan bildas. Det värdet kallas teoretiskt utbyte och är en övre gräns för försöket.',
        ],
      },
      {
        heading: 'Begränsande reaktant',
        paragraphs: [
          'När mängderna inte är i rätt proportion tar en reaktant slut först, och den kallas begränsande reaktant. Den bestämmer hur mycket produkt som kan bildas, medan överskottet av den andra reaktanten blir kvar.' ,
          'Att identifiera den begränsande reaktanten kräver att mängderna jämförs i mol, inte i massa. Ett ämne med stor massa kan vara begränsande om dess molmassa är hög eller om koefficienten är liten.' ,
          'I de flesta försök finns ett överskott av någon reaktant, medan en annan tar slut först. Den som tar slut först kallas begränsande reaktant och bestämmer hur mycket produkt som kan bildas.',
          'För att hitta den begränsande reaktanten räknas mängden mol om till hur många mol produkt varje reaktant kan ge. Den reaktant som ger minst mängd produkt är begränsande.',
          'I vardagen är det ofta syret som är begränsande vid förbränning i ett slutet rum, medan bränslet är begränsande i en öppen låga. Vilken reaktant som begränsar beror alltså på förhållandena.',
        ],
      },
      {
        heading: 'Utbyte och felkällor',
        paragraphs: [
          'Utbytet anger hur stor del av den teoretiska mängden produkt som faktiskt bildas. Förluster vid filtrering, biprodukter och ofullständiga reaktioner sänker utbytet. Utbytet beräknas som verklig mängd delat med teoretisk mängd.' ,
          'Beräkningar bygger på antaganden om renhet och fullständig reaktion. I praktiken måste man därför kontrollera reaktanternas renhet och väga noggrant. Att redovisa utbyte gör resultatet jämförbart mellan försök.' ,
          'Utbytet beräknas som den verkliga mängden produkt delat med den teoretiska, uttryckt i procent. Ett utbyte på 80 procent innebär att en femtedel av den möjliga produkten inte erhölls.',
          'Förluster uppstår vid överföring mellan kärl, vid filtrering och när produkt fastnar på redskap. Därför blir utbytet sällan 100 procent ens i en välplanerad syntes.',
          'Felkällor ska redovisas tillsammans med resultatet, eftersom de påverkar hur säkert svaret är. Vanliga fel är felvägda mängder, föroreningar och att reaktionen avbrutits för tidigt.',
        ],
      },
    ],
    concepts: [
      { term: 'stökiometri', text: 'Beräkningar av mängder i kemiska reaktioner utifrån balanserade formler.' },
      { term: 'molförhållande', text: 'Förhållandet mellan antal mol av ämnena i en balanserad reaktion.' },
      { term: 'begränsande reaktant', text: 'Den reaktant som tar slut först och därför begränsar mängden produkt.' },
      { term: 'utbyte', text: 'Förhållandet mellan verklig och teoretisk mängd produkt.' },
      { term: 'teoretisk mängd', text: 'Den mängd produkt som beräkningen ger om reaktionen går fullständigt.' },
    ],
    example: {
      title: 'Genomfört exempel: massa till massa',
      steps: [
        { label: '1. Formel', text: '2 H₂ + O₂ → 2 H₂O.' },
        { label: '2. Mol vätgas', text: '4 g H₂ ger 2 mol eftersom molmassan är 2 g/mol.' },
        { label: '3. Molförhållande', text: '2 mol H₂ ger 2 mol H₂O.' },
        { label: '4. Massa vatten', text: '2 mol · 18 g/mol = 36 g vatten.' },
        { label: '5. Slutsats', text: '4 g vätgas ger 36 g vatten, och syre förbrukas i proportion.' },
      ],
    },
    connections: [
      'Stökiometri knyter ihop molbegreppet med laborativt arbete och industriell produktion.' ,
      'Kapitlet förbereder arbetet med syra-bastitreringar.' ,
    ],
    summary: [
      'Stökiometriska beräkningar går via mol och använder molförhållandet i den balanserade formeln. Den begränsande reaktanten bestämmer produktmängden.' ,
      'Utbytet anger hur stor del av den teoretiska mängden som bildas, och felkällor måste beaktas.' ,
    ],
    exam: [
      'Kunna förklara vad molförhållande innebär.' ,
      'Kunna räkna från massa till massa via mol.' ,
      'Kunna identifiera begränsande reaktant.' ,
      'Kunna beräkna utbyte.' ,
      'Kunna förklara varför beräkningar kan avvika från resultat.' ,
      'Kunna redogöra för tre felkällor i en reaktion.' ,
    ],
    process: {
      title: 'Beräkna mängden produkt i en reaktion',
      steps: [
        { label: '1. Balansera reaktionen', text: 'Skriv reaktanter och produkter och sätt koefficienter så att varje atomslag finns i lika antal på båda sidor. Utan balans stämmer inte molförhållandet.' },
        { label: '2. Räkna om till mol', text: 'Omvandla den givna massan till substansmängd med n = m / M. Alla vidare beräkningar sker i mol, eftersom koefficienterna anger mol.' },
        { label: '3. Läs molförhållandet', text: 'Jämför koefficienterna för det ämne du har och det du söker. I 2 H₂ + O₂ → 2 H₂O går det åt 2 mol vätgas per 1 mol syrgas.' },
        { label: '4. Beräkna mängden produkt', text: 'Multiplicera substansmängden med förhållandet mellan koefficienterna. Har du 3 mol vätgas bildas 3 mol vatten, eftersom förhållandet är 2 : 2.' },
        { label: '5. Räkna om till massa', text: 'Omvandla produktens substansmängd till massa med m = n · M. Då får du ett svar som går att väga och jämföra med försöket.' },
        { label: '6. Kontrollera massbalansen', text: 'Summera massan av reaktanterna och jämför med massan av produkterna. De ska vara lika, eftersom atomer inte försvinner i en reaktion.' },
      ],
      note: 'Koefficienterna anger förhållandet mellan mol, inte mellan gram. Därför måste massan alltid räknas om till mol innan molförhållandet används.',
    },
    model: {
      title: 'Modell: beräkningskedjan i stökiometri',
      formula: 'm → n → n (förhållande) → m',
      symbols: [
        { symbol: 'balanserad ekvation', meaning: 'reaktion där antalet atomer av varje slag är lika på båda sidor' },
        { symbol: 'molförhållande', meaning: 'förhållandet mellan koefficienterna i den balanserade ekvationen' },
        { symbol: 'begränsande reaktant', meaning: 'den reaktant som tar slut först och därför bestämmer mängden produkt' },
        { symbol: 'utbyte', meaning: 'den andel av den teoretiska mängden produkt som verkligen bildas' },
      ],
      note: 'Ett utbyte under 100 procent beror ofta på sidoreaktioner, förluster vid överföring eller att reaktionen inte hunnit gå färdigt. Ett utbyte över 100 procent tyder i stället på att produkten är förorenad eller inte hunnit torka.',
    },
    misconceptions: [
      { myth: 'Koefficienterna i en reaktion anger massor.', correction: 'Koefficienterna anger molförhållanden. Massorna följer av molmassorna, och därför väger 2 mol vätgas bara 4 g medan 1 mol syrgas väger 32 g.' },
      { myth: 'Den begränsande reaktanten är den som väger minst.', correction: 'Det är den som tar slut först i förhållande till molförhållandet. Ett ämne med liten massa kan finnas i överskott om det har låg molmassa och förbrukas i liten mängd.' },
      { myth: 'Massan minskar när ett ämne brinner upp.', correction: 'Atomerna finns kvar och har flyttats till gasformiga produkter. Vägs alla produkter, inklusive gaserna, är massan densamma som före reaktionen.' },
      { myth: 'Utbytet kan aldrig bli högre än 100 procent.', correction: 'Ett beräknat utbyte över 100 procent betyder att mätningen är fel, oftast för att produkten innehåller vatten eller föroreningar. Verkligt utbyte kan aldrig överstiga det teoretiska.' },
    ],

    pitfall: {
      myth: 'Att koefficienterna anger massförhållanden och att den reaktant som väger mest är begränsande.' ,
      correction: 'Koefficienterna anger molförhållanden. Begränsande reaktant avgörs av antal mol i förhållande till formeln.' ,
    },
    inquiry: 'Låt ättika och bikarbonat reagera i olika proportioner och mät gasvolymen. Identifiera begränsande reaktant och diskutera utbytet.' ,
    assessment: 'Du visar att du kan området när du kan göra stökiometriska beräkningar och bedöma utbyte.' ,
  },

  'Syror, baser och pH-beräkningar': {
    figures: ['ph-skala'],
    intro: [
      'pH anger vätejonkoncentrationen på en logaritmisk skala. För starka syror och baser kan pH beräknas direkt från koncentrationen, och vid neutralisation kan mängderna beräknas med stökiometri.' ,
      'I det här kapitlet lär du dig beräkna pH, använda titrering och förklara buffertars betydelse.' ,
    ],
    parts: [
      {
        heading: 'pH och koncentration',
        paragraphs: [
          'pH definieras som den negativa logaritmen av vätejonkoncentrationen: pH = −log[H⁺]. En lösning med [H⁺] = 0,001 mol/dm³ har pH 3. Varje tiofaldig förändring av koncentrationen ändrar pH med en enhet.' ,
          'För en stark syra som saltsyra är vätejonkoncentrationen lika med syrans koncentration. För svaga syror är den lägre eftersom bara en del av syran dissocierar. Därför krävs jämviktsberäkningar för svaga syror.' ,
          'pH är ett logaritmiskt mått på halten oxoniumjoner i en lösning. Lågt pH betyder hög halt oxoniumjoner och ett surt ämne, medan högt pH betyder låg halt och ett basiskt ämne.',
          'Syror avger protoner till vattnet och baser tar upp dem. Vid en neutralisation möts de och bildar vatten, vilket är skälet till att pH närmar sig 7 när lika mycket syra och bas blandas.',
          'Ett pH-steg motsvarar en tiofaldig förändring i koncentration. Därför är skillnaden mellan pH 3 och pH 5 stor i praktiken, även om talen ser nära ut.',
        ],
      },
      {
        heading: 'Titrering',
        paragraphs: [
          'Vid titrering tillsätts en bas med känd koncentration till en syra tills ekvivalenspunkten nås. Volymen som gått åt ger syrans mängd genom c₁V₁ = c₂V₂, om molförhållandet är 1:1.' ,
          'En indikator visar omslaget genom färgbyte. För starka syror och baser används ofta fenolftalein eller bromtymolblått. Noggrann avläsning och korrekt burett är avgörande för resultatet.' ,
          'Vid titrering droppas en lösning med känd koncentration ned i en lösning med okänd koncentration. Mängden som går åt vid omslagspunkten används för att beräkna den okända koncentrationen.',
          'En indikator byter färg nära ekvivalenspunkten, alltså där mängderna syra och bas precis motsvarar varandra. Indikatorn ska väljas så att omslaget ligger nära den punkt som ska mätas.',
          'Titrering används för att bestämma syrahalten i livsmedel, kontrollera läkemedel och analysera vattenprover. Metoden bygger på att molförhållandet i neutralisationen är känt.',
        ],
      },
      {
        heading: 'Buffertar och kroppens pH',
        paragraphs: [
          'En buffert består av en svag syra och dess salt och motstår pH-förändringar. I blodet håller kolsyra-bikarbonatsystemet pH nära 7,4, vilket är nödvändigt för att enzymer ska fungera.' ,
          'Buffertar används också i läkemedel, livsmedel och laboratorier. Att förstå buffring förklarar varför en liten mängd syra inte ger stora pH-förändringar i kroppen men väl i rent vatten.' ,
          'En buffert består av ett svagt syra-baspar som kan ta upp eller avge protoner. Därför ändras pH bara lite när en liten mängd syra eller bas tillsätts.',
          'Blodet hålls kring pH 7,4 av flera buffertsystem, där kolsyra och bikarbonat är det viktigaste. Avvikelser är farliga eftersom enzymernas form och funktion är känslig för pH.',
          'I naturen fungerar sjöar och mark på liknande sätt, eftersom mineraler och humusämnen dämpar pH-förändringar. Kraftigt surt nedfall kan ändå överbelasta buffertförmågan och göra vattnet surt.',
        ],
      },
    ],
    concepts: [
      { term: 'pH', text: 'Den negativa logaritmen av vätejonkoncentrationen.' },
      { term: 'ekvivalenspunkt', text: 'Den punkt i en titrering där syra och bas reagerat i exakt förhållande.' },
      { term: 'titrering', text: 'En metod där en lösning med känd koncentration tillsätts tills reaktionen är fullständig.' },
      { term: 'buffert', text: 'En lösning av svag syra och dess salt som motstår pH-förändringar.' },
      { term: 'dissociation', text: 'När en syra delas upp och avger vätejoner i vatten.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna pH',
      steps: [
        { label: '1. Läs koncentration', text: 'En saltsyralösning har [H⁺] = 0,01 mol/dm³.' },
        { label: '2. Använd formeln', text: 'pH = −log(0,01).' },
        { label: '3. Beräkna', text: 'pH = 2.' },
        { label: '4. Späd tio gånger', text: 'Ny koncentration 0,001 ger pH 3.' },
        { label: '5. Slutsats', text: 'Tiofaldig spädning höjer pH med en enhet.' },
      ],
    },
    connections: [
      'Syra-basberäkningar knyter ihop jämvikt, stökiometri och biologiska system.' ,
      'Kapitlet förbereder arbetet med redox och elektrokemi.' ,
    ],
    summary: [
      'pH = −log[H⁺], och tiofaldig koncentrationsändring ändrar pH med en enhet. Starka syror dissocierar fullständigt, svaga bara delvis.' ,
      'Titrering bestämmer mängder via volym och koncentration, och buffertar håller pH stabilt i kropp och laboratorium.' ,
    ],
    exam: [
      'Kunna beräkna pH för en stark syra.' ,
      'Kunna förklara varför pH ändras med en enhet vid tiofaldig spädning.' ,
      'Kunna beskriva hur en titrering går till.' ,
      'Kunna beräkna okänd koncentration vid titrering.' ,
      'Kunna förklara vad en buffert är.' ,
      'Kunna förklara varför kroppens pH måste hållas stabilt.' ,
    ],
    process: {
      title: 'Bestäm pH i en lösning',
      steps: [
        { label: '1. Bestäm om syran är stark', text: 'Starka syror som saltsyra avger nästan alla sina protoner i vatten, medan svaga syror bara gör det delvis. Det avgör hur koncentrationen av oxoniumjoner ska beräknas.' },
        { label: '2. Beräkna koncentrationen', text: 'För en stark syra är koncentrationen av oxoniumjoner lika med syrans koncentration. Är saltsyran 0,010 mol/dm³ blir [H₃O⁺] = 0,010 mol/dm³.' },
        { label: '3. Ta logaritmen', text: 'pH beräknas som pH = −log[H₃O⁺]. Med [H₃O⁺] = 0,010 blir logaritmen −2 och pH = 2, vilket är ett surt värde.' },
        { label: '4. Kontrollera med indikator', text: 'Indikatorpapper eller en pH-mätare ger ett mätvärde att jämföra med beräkningen. Stämmer de inte bör mätningen eller antagandet om stark syra ifrågasättas.' },
        { label: '5. Gå åt andra hållet vid behov', text: 'Känner du pH kan koncentrationen beräknas som [H₃O⁺] = 10^(−pH). pH 3 svarar då mot 1 · 10⁻³ mol/dm³.' },
        { label: '6. Bedöm rimligheten', text: 'Ett pH under 0 eller över 14 är möjligt vid mycket höga koncentrationer. Därför ska svaret alltid prövas mot de koncentrationer som faktiskt använts.' },
      ],
      note: 'pH skiljer sig från koncentration genom att skalan är logaritmisk. En minskning av pH med en enhet innebär att halten oxoniumjoner blir tio gånger större.',
    },
    model: {
      title: 'Modell: pH och koncentration',
      formula: 'pH = −log[H₃O⁺]      [H₃O⁺] = 10^(−pH)',
      symbols: [
        { symbol: 'H₃O⁺', meaning: 'oxoniumjon, den form som protoner finns i när de lösts i vatten' },
        { symbol: 'stark syra', meaning: 'syra som avger nästan alla sina protoner i vatten' },
        { symbol: 'svag syra', meaning: 'syra som bara avger en liten del av sina protoner' },
        { symbol: 'buffert', meaning: 'lösning som motstår förändringar i pH när syra eller bas tillsätts' },
      ],
      note: 'Vid 25 grader är pH 7 neutralt, eftersom halten oxoniumjoner och hydroxidjoner då är lika stor. Vid andra temperaturer ligger neutralpunkten något annorlunda.',
    },
    misconceptions: [
      { myth: 'pH 7 är alltid neutralt, oavsett temperatur.', correction: 'Neutralpunkten beror på temperaturen, eftersom vattnets självjonisering ändras. Vid 25 grader ligger den på 7, men vid andra temperaturer på ett annat värde.' },
      { myth: 'En stark syra har alltid lågt pH.', correction: 'Stark syra betyder att den avger nästan alla sina protoner, men pH beror också på koncentrationen. En mycket utspädd stark syra kan ha pH nära 7.' },
      { myth: 'En buffert håller pH helt konstant.', correction: 'En buffert dämpar förändringar men kan inte stoppa dem. Tillsätts tillräckligt mycket syra eller bas tar buffertens kapacitet slut och pH ändras snabbt.' },
      { myth: 'pH kan aldrig vara lägre än 0.', correction: 'Skalan har inget absolut tak eller golv. I mycket koncentrerade starka syror kan pH bli negativt, även om det är ovanligt i skollaboratoriet.' },
    ],

    pitfall: {
      myth: 'Att pH är proportionellt mot koncentrationen och att en svag syra dissocierar fullständigt.' ,
      correction: 'pH är logaritmiskt, och svaga syror dissocierar bara delvis, vilket ger högre pH än koncentrationen antyder.' ,
    },
    inquiry: 'Titrera ättika med natriumhydroxid och beräkna koncentrationen. Jämför med förpackningens uppgift.' ,
    assessment: 'Du visar att du kan området när du kan beräkna pH och genomföra en titrering med rimligt resultat.' ,
  },

  'Redox och elektrokemi': {
    figures: ['galvanisk-cell'],
    intro: [
      'Redoxreaktioner innebär att elektroner flyttas mellan ämnen. Om flytten sker genom en yttre krets kan energin användas som elektricitet, vilket är principen för batterier och bränsleceller.' ,
      'I det här kapitlet lär du dig identifiera oxidation och reduktion, förklara galvaniska celler och resonera om korrosion.' ,
    ],
    parts: [
      {
        heading: 'Oxidationstal och redoxpar',
        paragraphs: [
          'Oxidation är förlust av elektroner och reduktion är upptag. I en reaktion sker båda samtidigt, och elektronerna är lika många. Oxidationstal hjälper till att hålla reda på elektronöverföringen i komplicerade reaktioner.' ,
          'Ett redoxpar består av ett oxiderat och ett reducerat ämne. Ju lägre reduktionspotential, desto lättare oxideras ämnet. Metallers reaktivitetserie bygger på samma princip.' ,
          'Oxidationstal är ett bokföringstal som visar hur elektronerna är fördelade i en förening. I en jon är talet samma som jonladdningen, medan det i en molekyl beräknas med hjälp av reglerna.',
          'Ett redoxpar består av en oxiderad och en reducerad form av samma ämne, till exempel Cu²⁺/Cu. Ju högre benägenhet ett par har att ta upp elektroner, desto starkare är det som oxidationsmedel.',
          'Redoxreaktioner är grunden för batterier, korrosion och många industriella processer. Genom att kombinera olika redoxpar går det att styra åt vilket håll elektronerna rör sig.',
        ],
      },
      {
        heading: 'Galvaniska celler',
        paragraphs: [
          'I en galvanisk cell placeras två metaller i en elektrolyt. Den metall som oxideras avger elektroner, som går genom en yttre krets till den andra elektroden där reduktion sker. Cellen driver då en ström.' ,
          'Spänningen beror på skillnaden i reduktionspotential mellan elektroderna. Ett batteri är en eller flera celler, och vid laddning drivs reaktionen bakåt av en yttre spänning. Kapaciteten beror på mängden aktivt material.' ,
          'En galvanisk cell består av två halvceller med olika metaller i var sin lösning. Skillnaden i benägenhet att avge elektroner gör att en spänning uppstår mellan elektroderna.',
          'Vid zink-koppar-cell oxideras zink vid anoden medan kopparjoner reduceras vid katoden. Spänningen blir ungefär 1,1 volt, vilket är summan av halvcellernas potentialskillnad.',
          'Saltbryggan behövs för att leda joner mellan lösningarna och därmed hålla laddningarna i balans. Utan den avstannar reaktionen snabbt eftersom laddningar hopas vid elektroderna.',
        ],
      },
      {
        heading: 'Korrosion och skydd',
        paragraphs: [
          'Korrosion är en redoxreaktion där metall oxideras. Järn rostar när syre och vatten finns, och salt påskyndar processen genom att öka ledningsförmågan i vätskan.' ,
          'Skydd kan ske med barriär som färg, med offeranod av zink eller med legering som rostfritt stål. Katodiskt skydd används på skepp och rör. Att förstå redox gör det möjligt att välja rätt skydd för olika miljöer.' ,
          'Korrosion är en redoxreaktion där en metall oxideras av syre och vatten. Järn rostar lättast när både syre och vatten finns, medan torr luft eller helt syrefri miljö bromsar förloppet.',
          'Rost bildas i flera steg och flagar bort från ytan, vilket blottar nytt järn. Därför fortsätter angreppet inåt, till skillnad från aluminium där oxidskiktet sitter kvar och skyddar.',
          'Skydd kan ske genom att stänga ute syre och vatten, eller genom offeranod där en mindre ädel metall oxideras i stället. Galvanisering med zink är ett exempel på det senare.',
        ],
      },
    ],
    concepts: [
      { term: 'oxidation', text: 'Förlust av elektroner, vilket ökar oxidationstalet.' },
      { term: 'reduktion', text: 'Upptagnad av elektroner, vilket minskar oxidationstalet.' },
      { term: 'galvanisk cell', text: 'En cell där en spontan redoxreaktion driver en elektrisk ström.' },
      { term: 'reduktionspotential', text: 'Ett mått på hur lätt ett ämne tar upp elektroner.' },
      { term: 'offeranod', text: 'En metall som oxideras i stället för den metall som ska skyddas.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en cell',
      steps: [
        { label: '1. Förbered', text: 'Sätt en zinkplatta och en kopparplatta i utspädd saltlösning.' },
        { label: '2. Koppla', text: 'Anslut en voltmeter mellan plattorna.' },
        { label: '3. Mät', text: 'Voltmätaren visar ungefär 1 V.' },
        { label: '4. Förklara', text: 'Zink oxideras och avger elektroner, kopparjoner reduceras.' },
        { label: '5. Slutsats', text: 'Skillnaden i reduktionspotential ger cellens spänning.' },
      ],
    },
    connections: [
      'Redox knyter ihop kemi med el och energi och förklarar batterier, korrosion och bränsleceller.' ,
      'Kapitlet förbereder arbetet med elektrokemi i åk 9.' ,
    ],
    summary: [
      'Oxidation är elektronförlust och reduktion elektronupptag, och de sker alltid samtidigt. Redoxpotentialer avgör vilka reaktioner som är spontana.' ,
      'Galvaniska celler omvandlar kemisk energi till el, och korrosion kan motverkas med barriär, offeranod eller legering.' ,
    ],
    exam: [
      'Kunna skilja på oxidation och reduktion.' ,
      'Kunna förklara varför redoxreaktioner alltid sker i par.' ,
      'Kunna beskriva hur en galvanisk cell fungerar.' ,
      'Kunna förklara vad reduktionspotential innebär.' ,
      'Kunna förklara varför salt påskyndar rost.' ,
      'Kunna ge tre metoder för korrosionsskydd.' ,
    ],
    process: {
      title: 'Avgör vad som oxideras och reduceras',
      steps: [
        { label: '1. Skriv reaktionen', text: 'Ställ upp den balanserade reaktionen med alla ämnen och deras laddningar. Utan laddningar går det inte att avgöra vilka elektroner som flyttas.' },
        { label: '2. Sätt oxidationstal', text: 'Tilldela varje atom ett oxidationstal med hjälp av reglerna: grundämnen har 0, syre oftast −II och väte oftast +I i föreningar.' },
        { label: '3. Jämför före och efter', text: 'Se vilka oxidationstal som ändras. Ökar ett oxidationstal har atomen avgett elektroner och oxiderats.' },
        { label: '4. Identifiera reduktionen', text: 'Den atom vars oxidationstal sjunker har tagit upp elektroner och reducerats. Oxidation och reduktion sker alltid samtidigt.' },
        { label: '5. Bestäm redoxparet', text: 'Skriv paret av oxiderad och reducerad form, till exempel Zn/Zn²⁺. Redoxparet visar vad som kan oxideras och vad som kan reduceras.' },
        { label: '6. Kontrollera laddningsbalansen', text: 'Antalet avgivna elektroner ska vara lika stort som antalet upptagna. Stämmer inte det är ekvationen inte färdigbalanserad.' },
      ],
      note: 'En vanlig minnesregel är att oxidation är att avge elektroner och reduktion att ta upp dem. Begreppen har inget med syre att göra, trots namnens ursprung.',
    },
    model: {
      title: 'Modell: redox och cellspänning',
      formula: 'oxidation: avger e⁻      reduktion: tar upp e⁻',
      symbols: [
        { symbol: 'oxidationstal', meaning: 'ett tal som visar hur många elektroner en atom har avgett eller tagit upp' },
        { symbol: 'anod', meaning: 'elektroden där oxidation sker, alltså där elektroner avges' },
        { symbol: 'katod', meaning: 'elektroden där reduktion sker, alltså där elektroner tas upp' },
        { symbol: 'cellspänning', meaning: 'skillnaden i elektrodpotential mellan två halvceller, mäts i volt' },
      ],
      note: 'I en galvanisk cell går elektronerna genom den yttre kretsen från anod till katod. Jonerna rör sig i lösningarna och genom saltbryggan, men elektronerna tar vägen genom metallen.',
    },
    misconceptions: [
      { myth: 'Oxidation kräver alltid syre.', correction: 'Oxidation innebär att ett ämne avger elektroner och kan ske utan syre, till exempel när zink löses i saltsyra. Namnet kommer från syre men beskriver inte förloppet.' },
      { myth: 'Reduktion betyder att massan minskar.', correction: 'Reduktion innebär att ett ämne tar upp elektroner. Massan kan mycket väl öka, som när järn omvandlas till rost som binder syre och vatten.' },
      { myth: 'I en galvanisk cell går elektronerna genom lösningen.', correction: 'Elektronerna går genom den yttre kretsen från anod till katod. I lösningarna rör sig i stället joner, och saltbryggan håller laddningarna i balans.' },
      { myth: 'Färg skyddar mot rost genom att reagera med järnet.', correction: 'Färg skyddar genom att stänga ute syre och vatten. Skadas färgen börjar järnet rosta där, eftersom skyddet då är borta.' },
    ],

    pitfall: {
      myth: 'Att oxidation alltid innebär att syre binds in och att en galvanisk cell kan drivas utan elektronflöde.' ,
      correction: 'Oxidation är elektronförlust oavsett syre, och cellen drivs av att elektroner går genom den yttre kretsen.' ,
    },
    inquiry: 'Bygg en enkel cell med zink, koppar och saltlösning och mät spänningen. Byt metall och jämför.' ,
    assessment: 'Du visar att du kan området när du kan identifiera redoxreaktioner och förklara elektrokemiska system.' ,
  },

  'Reaktionshastighet och katalys': {
    figures: ['energidiagram'],
    intro: [
      'Kemiska reaktioner sker med olika hastighet. Rost tar år, medan en explosion tar millisekunder. Hastigheten beror på kollisioner mellan partiklar och på hur stor andel av kollisionerna som har tillräcklig energi.' ,
      'I det här kapitlet lär du dig hur temperatur, koncentration, yta och katalysatorer påverkar hastigheten och hur hastigheten kan mätas.' ,
    ],
    parts: [
      {
        heading: 'Kollisionsteori',
        paragraphs: [
          'För att en reaktion ska ske måste partiklarna kollidera med tillräcklig energi och rätt orientering. Aktiveringsenergin är den tröskel som måste överskridas. Ju högre temperatur, desto fler partiklar har tillräcklig energi och desto snabbare går reaktionen.' ,
          'Hastigheten ökar också med koncentrationen, eftersom fler partiklar ger fler kollisioner per sekund. Finfördelat material reagerar snabbare än en kompakt klump eftersom ytan där kollisioner kan ske är större.' ,
          'En reaktion sker när partiklar kolliderar med tillräcklig energi och i rätt riktning. De flesta kollisioner leder inte till reaktion, eftersom energin då är för låg.',
          'Ju högre temperatur, desto fler partiklar har energi över aktiveringsenergin. Därför ökar reaktionshastigheten snabbt när temperaturen stiger, ofta med en fördubbling per tio grader.',
          'Kollisioner blir också fler om koncentrationen ökar eller om ytan blir större. Ett pulver har mycket större yta än en klump och reagerar därför betydligt snabbare.',
        ],
      },
      {
        heading: 'Katalysatorer och enzymer',
        paragraphs: [
          'En katalysator sänker aktiveringsenergin genom att erbjuda en alternativ väg för reaktionen. Den förbrukas inte och kan användas igen. I bilar renar katalysatorn avgaser, och i industrin minskar den energibehovet.' ,
          'Enzymer är biologiska katalysatorer med hög specificitet. De fungerar bara inom ett visst temperatur- och pH-intervall, eftersom deras form är avgörande. Denaturering vid hög temperatur förstör formen och därmed funktionen.' ,
          'En katalysator erbjuder en väg med lägre aktiveringsenergi, så att fler kollisioner leder till reaktion. Den deltar i förloppet men återbildas och förbrukas därför inte.',
          'Enzymer är proteiner som fungerar som katalysatorer i cellen och är specifika för sitt substrat. De gör att reaktioner kan gå i lagom takt vid kroppstemperatur.',
          'Katalysatorer används industriellt för att spara energi och styra vilka produkter som bildas. Bilens katalysator omvandlar till exempel skadliga avgaser till mindre skadliga ämnen.',
        ],
      },
      {
        heading: 'Mäta reaktionshastighet',
        paragraphs: [
          'Hastigheten kan mätas som förbrukning av reaktant eller bildning av produkt per tidsenhet. Vanliga metoder är gasvolym, massförändring, färgändring eller tryckförändring. Valet beror på vilken egenskap som förändras tydligt.' ,
          'Ett diagram över mängd mot tid visar att hastigheten ofta är högst i början och avtar när reaktanterna förbrukas. Lutningen i grafen motsvarar hastigheten vid varje tidpunkt, vilket ger en kvantitativ bild av förloppet.' ,
          'Reaktionshastigheten mäts som förändringen i mängd per tidsenhet. Vanliga signaler är gasvolym, massminskning, färgförändring eller grumlighet i en lösning.',
          'Hastigheten är högst i början, när koncentrationen av reaktanter är som störst, och avtar sedan. Därför jämförs oftast den inledande hastigheten mellan försök.',
          'Mätningen påverkas av felkällor som reaktionstid, temperaturvariationer och avläsningsfel. Att redovisa dem är en del av att bedöma hur tillförlitligt resultatet är.',
        ],
      },
    ],
    concepts: [
      { term: 'reaktionshastighet', text: 'Hur snabbt en reaktion förbrukar reaktanter eller bildar produkter per tidsenhet.' },
      { term: 'aktiveringsenergi', text: 'Den energi som krävs för att en reaktion ska starta.' },
      { term: 'katalysator', text: 'Ett ämne som sänker aktiveringsenergin utan att förbrukas.' },
      { term: 'enzym', text: 'En biologisk katalysator som är specifik för ett visst ämne.' },
      { term: 'denaturering', text: 'När ett proteins form förstörs och funktionen går förlorad.' },
    ],
    example: {
      title: 'Genomfört exempel: mät hastighet med gasvolym',
      steps: [
        { label: '1. Ställ upp', text: 'Låt marmor och saltsyra reagera i en kolv med gasuppsamling.' },
        { label: '2. Mät', text: 'Läs av gasvolymen var 30:e sekund.' },
        { label: '3. Rita graf', text: 'Sätt volym mot tid i ett diagram.' },
        { label: '4. Tolka', text: 'Kurvan är brant i början och planar ut.' },
        { label: '5. Jämför', text: 'Upprepa med pulvriserad marmor och se att hastigheten ökar.' },
      ],
    },
    connections: [
      'Reaktionshastighet knyter ihop kollisioner, energi och katalys och förklarar industriella processer.' ,
      'Kapitlet förbereder arbetet med kemisk jämvikt i åk 8–9.' ,
    ],
    summary: [
      'Reaktionshastigheten beror på kollisioner med tillräcklig energi. Högre temperatur, högre koncentration och större yta ökar hastigheten.' ,
      'Katalysatorer sänker aktiveringsenergin, och enzymer är specifika biologiska katalysatorer som är känsliga för temperatur och pH.' ,
    ],
    exam: [
      'Kunna förklara vad aktiveringsenergi är.' ,
      'Kunna ange fyra faktorer som påverkar reaktionshastigheten.' ,
      'Kunna förklara hur en katalysator fungerar.' ,
      'Kunna förklara varför enzymer är specifika.' ,
      'Kunna beskriva två metoder att mäta reaktionshastighet.' ,
      'Kunna tolka en graf över mängd mot tid.' ,
    ],
    process: {
      title: 'Undersök hur reaktionshastigheten påverkas',
      steps: [
        { label: '1. Välj en mätbar signal', text: 'Bestäm vad som ska mätas, till exempel volymen gas som bildas eller massan som minskar. Signalen måste ändras tydligt under reaktionen.' },
        { label: '2. Håll allt annat lika', text: 'Variera bara en faktor i taget, som temperatur eller finfördelning. Annars går det inte att veta vilken faktor som orsakade skillnaden.' },
        { label: '3. Mät under fasta tider', text: 'Anteckna signalen med jämna intervall, till exempel var tionde sekund. Då går det att jämföra förloppen mellan försöken.' },
        { label: '4. Rita ett diagram', text: 'Sätt tiden på x-axeln och den uppmätta storheten på y-axeln. Lutningen på kurvan är ett mått på hur snabbt reaktionen går i början.' },
        { label: '5. Jämför försöken', text: 'Jämför kurvorna för de olika betingelserna. En brantare kurva betyder snabbare reaktion, medan samma slutvärde visar att mängden produkt är densamma.' },
        { label: '6. Förklara med kollisioner', text: 'Koppla skillnaden till hur ofta partiklarna kolliderar med tillräcklig energi. Högre temperatur, högre koncentration och finare pulver ökar antalet sådana kollisioner.' },
      ],
      note: 'Reaktionshastighet och utbyte är två olika saker. En katalysator gör reaktionen snabbare men ändrar inte hur mycket produkt som kan bildas.',
    },
    model: {
      title: 'Modell: kollisioner och aktiveringsenergi',
      formula: 'hastighet ∝ antal kollisioner med E > E_a',
      symbols: [
        { symbol: 'kollisionsteori', meaning: 'reaktionen sker när partiklar kolliderar med tillräcklig energi och rätt riktning' },
        { symbol: 'aktiveringsenergi', meaning: 'den minsta energi som krävs för att en kollision ska leda till reaktion' },
        { symbol: 'katalysator', meaning: 'ämne som sänker aktiveringsenergin utan att förbrukas' },
        { symbol: 'reaktionshastighet', meaning: 'hur mycket produkt som bildas per tidsenhet' },
      ],
      note: 'Enzym är kroppens katalysatorer och är ofta mycket specifika. De sänker aktiveringsenergin så att reaktioner kan ske vid kroppstemperatur, där de annars skulle gå för långsamt.',
    },
    misconceptions: [
      { myth: 'En katalysator gör att det bildas mer produkt.', correction: 'Katalysatorn gör reaktionen snabbare men ändrar inte mängden produkt som kan bildas. Slutvärdet blir detsamma, det nås bara tidigare.' },
      { myth: 'Katalysatorn förbrukas under reaktionen.', correction: 'Katalysatorn finns kvar efter reaktionen och kan användas igen. Därför räcker en liten mängd för att påskynda stora mängder reaktant.' },
      { myth: 'Högre temperatur ger alltid mer produkt.', correction: 'Högre temperatur ökar hastigheten, men mängden produkt bestäms av molförhållandet och av hur reaktionen ligger i jämvikt. Det är två skilda frågor.' },
      { myth: 'Ett pulver reagerar långsammare än en stor bit av samma ämne.', correction: 'Pulver reagerar snabbare eftersom ytan är större. Fler partiklar finns tillgängliga på ytan, vilket ger fler kollisioner per sekund.' },
    ],

    pitfall: {
      myth: 'Att en katalysator förbrukas och att högre temperatur alltid är bättre för en enzymreaktion.' ,
      correction: 'Katalysatorn finns kvar efter reaktionen. För höga temperaturer denaturerar enzymer och stoppar reaktionen.' ,
    },
    inquiry: 'Mät gasbildningen när en brustablett löses i vatten vid tre temperaturer och jämför hastigheten.' ,
    assessment: 'Du visar att du kan området när du kan förklara och mäta reaktionshastighet och katalys.' ,
  },

  'Energi i kemiska reaktioner': {
    figures: ['energidiagram'],
    intro: [
      'Kemiska reaktioner är förknippade med energiomvandling. Reaktioner som avger värme är exoterma, medan de som tar upp värme är endoterma. Energin hänger samman med bindningarna som bryts och bildas.' ,
      'I det här kapitlet lär du dig tolka energidiagram, beräkna värmemängder och förklara varför aktiveringsenergi behövs.' ,
    ],
    parts: [
      {
        heading: 'Exotermt och endotermt',
        paragraphs: [
          'Vid en exoterm reaktion är produkternas energi lägre än reaktanternas, och överskottet avges som värme. Förbränning och neutralisation är exoterma. Vid en endoterm reaktion är produkterna energirikare och värme tas upp från omgivningen.' ,
          'En energiprofil visar energin under reaktionens gång. Toppen är aktiveringsenergin, och skillnaden mellan start och slut är reaktionsenergin. Diagrammet gör det lätt att se om reaktionen avger eller tar upp energi.' ,
          'I en exoterm reaktion har produkterna lägre energi än reaktanterna, och skillnaden avges som värme. Förbränning är det vanligaste exemplet, men även rostbildning avger energi.',
          'I en endoterm reaktion är förhållandet det omvända: energi måste tillföras för att produkterna ska bildas. Fotouppladdning av varmare handvärmare och nedbrytning av vissa salter är exempel.',
          'Om en reaktion är exoterm eller endoterm avgörs av energinivåerna, inte av temperaturen i rummet. Däremot påverkar temperaturen hur snabbt reaktionen når sitt slutläge.',
        ],
      },
      {
        heading: 'Beräkna värmemängd',
        paragraphs: [
          'Värmemängden beräknas med q = m · c · ΔT, där m är massa, c värmekapacitet och ΔT temperaturändring. För vatten är c cirka 4,18 J/(g·K), vilket gör att det krävs mycket energi att värma vatten.' ,
          'Vid kalorimetri mäts temperaturändringen i en känd mängd vatten för att beräkna reaktionsenergin. Förluster till omgivningen ger fel, och därför används isolerade kärl och snabba mätningar.' ,
          'Värmemängden beräknas med q = c · m · ΔT, där c är ämnets värmekapacitet. För vatten är den 4,18 J per gram och kelvin, vilket innebär att det krävs 4,18 J för att värma ett gram vatten en grad.',
          'Delas värmemängden med antalet mol reaktant fås entalpin i kJ per mol. Då kan olika reaktioner jämföras även om försöken använt olika mängder.',
          'Vid beräkningen antas ofta att all värme stannar i vattnet, vilket sällan stämmer exakt. Därför blir det uppmätta värdet oftast lägre än litteraturvärdet.',
        ],
      },
      {
        heading: 'Energi i samhället',
        paragraphs: [
          'Bränslen värderas efter energiinnehåll och utsläpp. Energin från förbränning används för värme, el och transporter, men en del går förlorad som värme. Verkningsgraden anger hur mycket som blir nyttigt arbete.' ,
          'Industriella processer styrs ofta av energiekonomi, eftersom energi är en stor kostnad. Katalysatorer och värmåtervinning minskar behovet. Därför är kunskap om reaktionsenergi central både för ekonomin och för klimatet.' ,
          'Samhällets energiförsörjning bygger till stor del på exoterma reaktioner, där bränslen oxideras och avger värme. Kraftverk omvandlar värmen till ånga som driver turbiner och generatorer.',
          'Hur mycket energi ett bränsle ger per kilogram varierar, och det påverkar både transporter och utsläpp. Vätgas ger mycket energi per massa men är svår att lagra.',
          'Energiomvandlingar är aldrig förlustfria, eftersom en del alltid blir spillvärme. Verkningsgraden anger hur stor del av energin som blir nyttigt arbete.',
        ],
      },
    ],
    concepts: [
      { term: 'exoterm', text: 'En reaktion som avger energi till omgivningen, oftast som värme.' },
      { term: 'endoterm', text: 'En reaktion som tar upp energi från omgivningen.' },
      { term: 'reaktionsenergi', text: 'Skillnaden i energi mellan reaktanter och produkter.' },
      { term: 'kalorimetri', text: 'En metod att mäta reaktionsenergi genom temperaturändring i ett känt system.' },
      { term: 'värmekapacitet', text: 'Hur mycket energi som krävs för att värma ett gram av ett ämne en grad.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna värmemängd',
      steps: [
        { label: '1. Läs uppgiften', text: '200 g vatten värms från 20 till 30 grader.' },
        { label: '2. Använd formeln', text: 'q = m · c · ΔT.' },
        { label: '3. Sätt in', text: 'q = 200 · 4,18 · 10.' },
        { label: '4. Beräkna', text: 'q = 8 360 J, alltså cirka 8,4 kJ.' },
        { label: '5. Slutsats', text: 'Vattnets höga värmekapacitet ger stor energimängd för liten temperaturändring.' },
      ],
    },
    connections: [
      'Reaktionsenergi knyter ihop bindningar, förbränning och samhällsekonomi.' ,
      'Kapitlet förbereder arbetet med termokemi i åk 9.' ,
    ],
    summary: [
      'Exoterma reaktioner avger värme och endoterma tar upp värme. Energiprofilen visar aktiveringsenergi och reaktionsenergi.' ,
      'Värmemängd beräknas med q = m · c · ΔT, och kalorimetri används för att mäta reaktionsenergi.' ,
    ],
    exam: [
      'Kunna skilja på exoterm och endoterm reaktion.' ,
      'Kunna tolka en energiprofil.' ,
      'Kunna beräkna värmemängd med q = m · c · ΔT.' ,
      'Kunna förklara varför vatten värms långsamt.' ,
      'Kunna beskriva hur kalorimetri går till.' ,
      'Kunna resonera om energiförluster i en process.' ,
    ],
    process: {
      title: 'Beräkna värmemängden i ett försök',
      steps: [
        { label: '1. Väg vattnet', text: 'Mät massan vatten som ska värmas eller kylas. Värmemängden beror på hur mycket vatten som finns, så massan måste vara känd.' },
        { label: '2. Mät temperaturen före', text: 'Anteckna starttemperaturen noggrant med termometer. Skillnaden mellan start och slut är det som driver beräkningen.' },
        { label: '3. Låt reaktionen ske', text: 'Blanda ämnena och rör om så att värmen fördelas jämnt. Läs av den högsta eller lägsta temperaturen innan den börjar närma sig rumstemperatur igen.' },
        { label: '4. Beräkna temperaturändringen', text: 'Subtrahera starttemperaturen från sluttemperaturen: ΔT = T_slut − T_start. Ett positivt värde betyder att vätskan värmts upp.' },
        { label: '5. Räkna ut värmemängden', text: 'Använd q = c · m · ΔT med vattnets värmekapacitet 4,18 J/(g·K). För 200 g vatten som värms 5 grader blir q = 4,18 · 200 · 5 = 4180 J.' },
        { label: '6. Bedöm förlusterna', text: 'En del värme läcker ut i omgivningen, så det uppmätta värdet blir oftast lägre än det teoretiska. Förlusterna ska nämnas när resultatet bedöms.' },
      ],
      note: 'Värmemängden anges i joule eller kilojoule. Räknas värdet om per mol reaktant fås entalpin, ofta skriven som ΔH med enheten kJ/mol.',
    },
    model: {
      title: 'Modell: energi och entalpi',
      formula: 'q = c · m · ΔT      ΔH = q / n',
      symbols: [
        { symbol: 'q', meaning: 'värmemängd i joule som tas upp eller avges' },
        { symbol: 'c', meaning: 'värmekapacitet, för vatten 4,18 J per gram och kelvin' },
        { symbol: 'ΔT', meaning: 'temperaturändringen i kelvin eller grader celsius' },
        { symbol: 'ΔH', meaning: 'entalpiändring per mol, negativ för exoterma reaktioner' },
      ],
      note: 'Ett negativt ΔH betyder att reaktionen avger energi till omgivningen, alltså att den är exoterm. Tecknet anger riktningen på energiöverföringen, inte om reaktionen går snabbt.',
    },
    misconceptions: [
      { myth: 'En exoterm reaktion behöver ingen aktiveringsenergi.', correction: 'Även exoterma reaktioner behöver energi för att komma igång, som en tändsticka för ved. Utan aktiveringsenergi skulle reaktionen inte starta trots att den avger energi totalt.' },
      { myth: 'Energi förstörs när den används.', correction: 'Energi kan inte förstöras, bara omvandlas mellan former. I en reaktion överförs den till omgivningen som värme eller till produkternas kemiska energi.' },
      { myth: 'Att ett prov känns kallt betyder att energi försvunnit.', correction: 'Vid en endoterm reaktion tar ämnet upp värme från omgivningen, vilket gör att provet känns kallt. Energin finns kvar, men i en annan form.' },
      { myth: 'ΔH beror på hur snabbt reaktionen går.', correction: 'Entalpin anger skillnaden mellan reaktanternas och produkternas energi, inte hastigheten. En långsam reaktion kan avge precis lika mycket energi som en snabb.' },
    ],

    pitfall: {
      myth: 'Att alla reaktioner avger värme och att temperaturen alltid stiger under en reaktion.' ,
      correction: 'Endoterma reaktioner tar upp värme, och temperaturen kan sjunka, som när bakpulver reagerar.' ,
    },
    inquiry: 'Mät temperaturändringen när magnesium löses i saltsyra och beräkna värmemängden. Diskutera felkällor.' ,
    assessment: 'Du visar att du kan området när du kan tolka energiförändringar och beräkna värmemängder.' ,
  },

  'Organisk kemi: kolväten': {
    figures: ['molekylmodeller'],
    intro: [
      'Organisk kemi handlar om kolföreningar. Kol bildar kedjor och ringar och kan binda till väte, syre, kväve och andra grundämnen, vilket ger miljontals föreningar. Kolväten består bara av kol och väte.' ,
      'I det här kapitlet lär du dig om alkoste, alkener och alkyner och om hur kolväten används som bränslen och råvaror.' ,
    ],
    parts: [
      {
        heading: 'Alkaner',
        paragraphs: [
          'Alkaner har bara enkelbindningar och kallas mättade kolväten. Metan, etan, propan och butan är de enklaste. De är relativt reaktionströga men brinner med syre och ger koldioxid och vatten.' ,
          'Kokpunkten ökar med kedjelängden eftersom krafterna mellan molekylerna blir starkare. Därför är metan gas, medan längre alkaner är vätskor och sedan fasta ämnen. Det utnyttjas vid destillation av råolja.' ,
          'Alkaner har bara enkelbindningar mellan kolatomerna och kallas därför mättade. De är relativt reaktionströga och används framför allt som bränslen.',
          'Kokpunkten stiger med antalet kolatomer: metan och etan är gaser, medan längre alkaner är vätskor och de allra längsta fasta. Det beror på att krafterna mellan molekylerna ökar med storleken.',
          'Vid fullständig förbränning bildas koldioxid och vatten. Vid syrebrist bildas även kolmonoxid, som är giftig och därför gör dåligt ventilerade förbränningsanläggningar farliga.',
          'Namngivningen följer antalet kolatomer: metan, etan, propan och butan har ett till fyra kol. Ändelsen anger bindningstypen, så att -an betyder enkelbindning, -en dubbelbindning och -yn trippelbindning.',
        ],
      },
      {
        heading: 'Alkener och alkyner',
        paragraphs: [
          'Alkener har en dubbelbindning och alkyner en trippelbindning. De är omättade och mer reaktiva än alkaner. Eten används för att framställa plasten polyeten, och etyn används vid svetsning.' ,
          'Dubbelbindningen kan öppnas och bilda nya bindningar, vilket är grunden för additionsreaktioner. Det förklarar varför omättade fetter och vegetabiliska oljor kan härskna eller härdas industriellt.' ,
          'Alkener har en dubbelbindning mellan två kolatomer och är därför omättade. Dubbelbindningen gör ämnet mer reaktivt, och alkener används bland annat för att tillverka plaster.',
          'Alkyner har en trippelbindning, som ger ännu fler reaktioner. Ett känt exempel är acetylen, som används vid svetsning eftersom den ger mycket hög förbränningstemperatur.',
          'Omättade kolväten kan omvandlas till mättade genom att väte adderas över dubbelbindningen. Det är samma princip som när margarin härdas industriellt.',
        ],
      },
      {
        heading: 'Kolväten som resurs',
        paragraphs: [
          'Råolja och naturgas är blandningar av kolväten som separeras genom destillation i fraktioner med olika kokpunkt. Bensin, diesel, fotogen och asfalt är exempel på fraktioner med olika användning.' ,
          'Förbränning av kolväten ger koldioxid, och ofullständig förbränning ger kolmonoxid och sot. Förnybara alternativ som biogas och etanol kan ersätta fossila kolväten, men även de kräver resurser vid produktion.' ,
          'Råolja är en blandning av kolväten som separeras i fraktioner genom destillation. Fractionerna skiljer sig i kokpunkt och används till allt från gasol till asfalt.',
          'Kolväten är också råvara för plaster, läkemedel och lösningsmedel, inte bara bränslen. Därför är tillgången på råolja en fråga för många delar av samhället.',
          'Förbränning av kolväten ger koldioxid som bidrar till växthuseffekten. Därför diskuteras biobränslen och elektrifiering som alternativ till fossila kolväten.',
          'Destillationen bygger på att fraktionerna har olika kokpunkt och därför avskiljs vid olika temperaturer i en tornkolonn. Lättare fraktioner går ut högst upp, tyngre längst ned.',
        ],
      },
    ],
    concepts: [
      { term: 'kolväte', text: 'En förening som bara består av kol och väte.' },
      { term: 'alkan', text: 'Ett mättat kolväte med bara enkelbindningar.' },
      { term: 'alken', text: 'Ett omättat kolväte med en dubbelbindning.' },
      { term: 'omättad', text: 'En förening som har dubbel- eller trippelbindningar.' },
      { term: 'destillation', text: 'Separation av vätskor med olika kokpunkt, som fraktionering av råolja.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför kolväten',
      steps: [
        { label: '1. Skriv formler', text: 'Metan CH₄, eten C₂H₄ och etyn C₂H₂.' },
        { label: '2. Bestäm bindningstyp', text: 'Metan har enkelbindningar, eten dubbel och etyn trippel.' },
        { label: '3. Jämför reaktivitet', text: 'Omättade kolväten är mer reaktiva.' },
        { label: '4. Jämför användning', text: 'Metan som bränsle, eten för plast, etyn för svetsning.' },
        { label: '5. Slutsats', text: 'Bindningstypen styr både reaktivitet och användning.' },
      ],
    },
    connections: [
      'Kolväten knyter ihop organisk kemi med energi, material och miljö.' ,
      'Kapitlet förbereder arbetet med alkoholer, syror och polymerer.' ,
    ],
    summary: [
      'Kolväten består av kol och väte. Alkaner är mättade och relativt stabila, medan alkener och alkyner har dubbel- eller trippelbindningar och är mer reaktiva.' ,
      'Kokpunkt ökar med kedjelängd, vilket används vid fraktionering av råolja. Förbränning ger koldioxid och vid syrebrist kolmonoxid.' ,
    ],
    exam: [
      'Kunna förklara vad ett kolväte är.' ,
      'Kunna skilja på alkan, alken och alkyn.' ,
      'Kunna förklara varför kokpunkten ökar med kedjelängden.' ,
      'Kunna beskriva fraktionering av råolja.' ,
      'Kunna förklara varför omättade kolväten är mer reaktiva.' ,
      'Kunna ge exempel på användning av tre kolväten.' ,
    ],
    process: {
      title: 'Bestäm struktur och egenskaper hos ett kolväte',
      steps: [
        { label: '1. Räkna kolatomerna', text: 'Bestäm antalet kolatomer i namnet eller formeln. Antalet styr vilket kolväte det är och vilka egenskaper det har.' },
        { label: '2. Läs bindningstypen', text: 'Se om kolatomerna binds med enkel-, dubbel- eller trippelbindning. Det avgör om ämnet är mättat eller omättat.' },
        { label: '3. Bestäm antalet väteatomer', text: 'Använd formlerna: alkaner har 2n + 2 väte, alkener 2n och alkyner 2n − 2. Formeln ger ett snabbt svar på om kolvätena är mättade.' },
        { label: '4. Bedöm lösligheten', text: 'Kolväten är opolära och löser sig därför dåligt i vatten men bra i fett. Det förklarar varför bensin flyter på vatten.' },
        { label: '5. Bedöm flyktigheten', text: 'Korta kolväten är gaser eller lättflyktiga vätskor, medan långa är trögflytande eller fasta. Kokpunkten stiger med antalet kolatomer.' },
        { label: '6. Koppla till användning', text: 'Metan används som gasbränsle, propan i gasol och långa kolväten i asfalt. Egenskaperna följer av strukturen.' },
      ],
      note: 'Kolväten kan ha samma formel men olika struktur, vilket kallas isomeri. Isomererna har olika egenskaper, som kokpunkt och reaktivitet, trots att atomslagen är desamma.',
    },
    model: {
      title: 'Modell: kolvätenas formler',
      formula: 'alkan CₙH₂ₙ₊₂   alken CₙH₂ₙ   alkyn CₙH₂ₙ₋₂',
      symbols: [
        { symbol: 'mättat kolväte', meaning: 'kolväte där alla kol-kolbindningar är enkelbindningar' },
        { symbol: 'omättat kolväte', meaning: 'kolväte som innehåller minst en dubbel- eller trippelbindning' },
        { symbol: 'isomer', meaning: 'ämne med samma molekylformel men annan struktur' },
        { symbol: 'förbränning', meaning: 'reaktion med syre som ger koldioxid och vatten och avger energi' },
      ],
      note: 'Vid fullständig förbränning bildas koldioxid och vatten, men vid syrebrist bildas även kolmonoxid. Därför kräver förbränning av kolväten god lufttillförsel.',
    },
    misconceptions: [
      { myth: 'Alla kolväten är gaser.', correction: 'Bara de kortaste kolvätena är gaser vid rumstemperatur. Med ökande antal kolatomer blir ämnena vätskor och till slut fasta ämnen, som vax.' },
      { myth: 'Alkaner innehåller dubbelbindningar.', correction: 'Alkaner är mättade och har bara enkelbindningar. Dubbelbindningar finns i alkener och trippelbindningar i alkyner.' },
      { myth: 'Kolväten löser sig bra i vatten.', correction: 'Kolväten är opolära och löser sig därför mycket dåligt i vatten. De blandar sig i stället med fett och andra opolära ämnen.' },
      { myth: 'Bensin är ett enda rent ämne.', correction: 'Bensin är en blandning av många kolväten med olika kokpunkter. Sammansättningen varierar mellan sorter och tillverkare.' },
    ],

    pitfall: {
      myth: 'Att alla kolväten är gaser och att dubbelbindningar gör molekyler stabilare.' ,
      correction: 'Aggregationstillståndet beror på kedjelängden, och dubbelbindningar gör molekylen mer reaktiv, inte stabilare.' ,
    },
    inquiry: 'Jämför sotbildning vid förbränning av stearin och etanol och förklara skillnaden med kolvätenas struktur.' ,
    assessment: 'Du visar att du kan området när du kan beskriva kolvätegrupper och deras egenskaper och användning.' ,
  },

  'Organisk kemi: alkoholer, karboxylsyror och estrar': {
    figures: ['funktionella-grupper'],
    intro: [
      'Funktionella grupper ger kolföreningar bestämda egenskaper. En hydroxylgrupp ger en alkohol, en karboxylgrupp ger en syra, och en reaktion mellan dem kan ge en ester med karakteristisk doft.' ,
      'I det här kapitlet lär du dig känna igen funktionella grupper och förklara egenskaper som löslighet, surhet och doft.' ,
    ],
    parts: [
      {
        heading: 'Alkoholer',
        paragraphs: [
          'Alkoholer har en hydroxylgrupp, –OH. Etanol är den mest kända och bildas vid jäsning. Metanol är giftig och används industriellt. Alkoholer med kort kedja löses bra i vatten eftersom de kan bilda vätebindningar.' ,
          'Alkoholer kan oxideras till aldehyder och vidare till karboxylsyror, vilket förklarar varför vin kan bli surt när det exponeras för luft. Etanol används som lösningsmedel, bränsle och i desinfektion.' ,
          'Alkoholer har en hydroxylgrupp, –OH, bunden till en kolkedja. Gruppen gör att korta alkoholer blandar sig med vatten, medan långa blir alltmer fettlösliga.',
          'Etanol bildas vid jäsning av socker med jäst och är den alkohol som finns i drycker. Metanol är en närbesläktad men giftig alkohol som bland annat används som lösningsmedel.',
          'Alkoholer har högre kokpunkt än kolväten av samma storlek, eftersom hydroxylgrupperna binds till varandra med vätebindningar. Det förklarar varför etanol kokar vid 78 grader medan etan är gas.',
        ],
      },
      {
        heading: 'Karboxylsyror',
        paragraphs: [
          'Karboxylsyror har gruppen –COOH och avger vätejoner i vatten, vilket ger sura lösningar. Ättiksyra finns i ättika, myrsyra i myror och citronsyra i citrusfrukter. De är svaga syror som bara delvis dissocierar.' ,
          'Syrastyrkan beror på hur stabil den negativa jonen blir efter att ha avgett en vätejon. Längre kedjor och elektrondragande grupper påverkar styrkan. Karboxylsyror används i livsmedel, konservering och som råvara i polymerer.' ,
          'Karboxylsyror har en karboxylgrupp, –COOH, som kan avge en proton till vattnet. De är svaga syror, vilket innebär att bara en liten del av molekylerna avger sin proton.',
          'Ättiksyra är den mest kända karboxylsyran och finns i matättika. Längre karboxylsyror är fettlösliga och ingår i fetter och oljor, där de sitter bundna till glycerol.',
          'Karboxylsyror reagerar med baser under neutralisation och bildar salter. Det används bland annat vid konservering och i rengöringsmedel som ska lösa upp kalk.',
        ],
      },
      {
        heading: 'Estrar och dofter',
        paragraphs: [
          'En ester bildas när en karboxylsyra reagerar med en alkohol under avgivning av vatten. Reaktionen kallas förestring och katalyseras av en syra. Estrar har ofta fruktiga eller blommiga dofter och används i parfym och livsmedel.' ,
          'Fetter är estrar av glycerol och fettsyror. När en ester hydrolyseras bryts den ned till syra och alkohol igen, vilket sker vid framställning av tvål. Därför kopplar estrar samman organisk kemi med både mat och industri.' ,
          'Estrar bildas när en karboxylsyra reagerar med en alkohol under avspaltning av vatten. Reaktionen kallas förestning och kräver ofta värme och en katalysator.',
          'Många estrar har fruktiga eller blommiga dofter och används i smakämnen, parfym och lösningsmedel. Den karakteristiska doften beror på kombinationen av syra och alkohol.',
          'Estrar kan brytas ned igen genom hydrolys, där vatten tas upp och syra och alkohol bildas. Samma reaktion ligger bakom att fettrester kan lösas upp i basisk miljö, vilket används i tvål.',
        ],
      },
    ],
    concepts: [
      { term: 'funktionell grupp', text: 'En grupp atomer i en molekyl som ger bestämda kemiska egenskaper.' },
      { term: 'alkohol', text: 'En kolförening med hydroxylgruppen –OH.' },
      { term: 'karboxylsyra', text: 'En kolförening med gruppen –COOH som avger vätejoner i vatten.' },
      { term: 'ester', text: 'En förening som bildas av en syra och en alkohol och ofta har fruktig doft.' },
      { term: 'hydrolys', text: 'Nedbrytning av en förening genom reaktion med vatten.' },
    ],
    example: {
      title: 'Genomfört exempel: bilda en ester',
      steps: [
        { label: '1. Blanda', text: 'Blanda ättiksyra och etanol med några droppar svavelsyra.' },
        { label: '2. Värm', text: 'Värm försiktigt under en stund.' },
        { label: '3. Kyl', text: 'Låt blandningen svalna.' },
        { label: '4. Lukta', text: 'En fruktig doft av etylacetat märks.' },
        { label: '5. Förklara', text: 'Syran och alkoholen har bildat en ester och vatten.' },
      ],
    },
    connections: [
      'Funktionella grupper förklarar mat, dofter och material och knyter ihop organisk kemi med vardagen.' ,
      'Kapitlet förbereder arbetet med polymerer och biokemiska molekyler.' ,
    ],
    summary: [
      'Alkoholer har –OH och är lösliga i vatten vid kort kedja. Karboxylsyror har –COOH och ger sura lösningar. Estrar bildas av syra och alkohol och har ofta fruktig doft.' ,
      'Fetter är estrar, och hydrolys bryter ned estrar till syra och alkohol, vilket används vid tvålkokning.' ,
    ],
    exam: [
      'Kunna känna igen hydroxyl- och karboxylgrupp.' ,
      'Kunna förklara varför etanol löses i vatten.' ,
      'Kunna förklara varför ättiksyra ger sur lösning.' ,
      'Kunna beskriva hur en ester bildas.' ,
      'Kunna ge tre exempel på estrar i vardagen.' ,
      'Kunna förklara vad hydrolys innebär.' ,
    ],
    process: {
      title: 'Identifiera en funktionell grupp i en molekyl',
      steps: [
        { label: '1. Leta efter syre', text: 'En molekyl med syre i kolkedjan har oftast en funktionell grupp. Syret är den atom som ger gruppen dess egenskaper.' },
        { label: '2. Läs gruppens form', text: '–OH är hydroxylgrupp, –COOH karboxylgrupp och –COO– estergrupp. Även om alla innehåller syre beter de sig helt olika.' },
        { label: '3. Bestäm ämnesklassen', text: 'Hydroxylgrupp ger en alkohol, karboxylgrupp en karboxylsyra och estergrupp en ester. Klassen avgör vilka reaktioner ämnet kan delta i.' },
        { label: '4. Bedöm surheten', text: 'Karboxylsyror avger protoner och sänker pH, medan alkoholer gör det bara i mycket liten grad. Därför reagerar de olika i vatten.' },
        { label: '5. Bedöm lösligheten', text: 'Korta molekyler med hydroxyl- eller karboxylgrupp löser sig bra i vatten, medan långa kolkedjor gör dem mer fettlösliga. Gruppen och kedjelängden verkar tillsammans.' },
        { label: '6. Koppla till egenskapen', text: 'Doft, smak och reaktivitet följer av gruppen. Estrar doftar ofta fruktigt, medan karboxylsyror smakar surt.' },
      ],
      note: 'Samma kolkedja kan ge helt olika ämnen beroende på vilken grupp som sitter på den. Det är gruppen, inte kedjan, som avgör om ämnet är en alkohol eller en syra.',
    },
    model: {
      title: 'Modell: funktionella grupper',
      formula: '–OH alkohol   –COOH syra   –COO– ester',
      symbols: [
        { symbol: 'hydroxylgrupp', meaning: '–OH, ger alkoholer med löslighet i vatten och högre kokpunkt' },
        { symbol: 'karboxylgrupp', meaning: '–COOH, avger protoner och ger sura egenskaper' },
        { symbol: 'estergrupp', meaning: '–COO–, bildas när en syra och en alkohol reagerar under vattenavspaltning' },
        { symbol: 'kolkedja', meaning: 'den opolära delen av molekylen som gör längre ämnen fettlösliga' },
      ],
      note: 'Vid esterbildning avges en vattenmolekyl, eftersom en OH-grupp från syran och ett H från alkoholen bildar vatten. Därför kallas reaktionen en kondensation.',
    },
    misconceptions: [
      { myth: 'Alla alkoholer kan drickas.', correction: 'Metanol är mycket giftig och kan ge blindhet eller dödsfall i små mängder. Bara etanol används i drycker, och även den är skadlig i stora mängder.' },
      { myth: 'Karboxylsyror är lika starka som saltsyra.', correction: 'Karboxylsyror är svaga syror som bara avger en liten del av sina protoner i vatten. Saltsyra är stark och avger nästan alla.' },
      { myth: 'Estrar bildas av två alkoholer.', correction: 'En ester bildas av en karboxylsyra och en alkohol. Vid reaktionen avges vatten, vilket är skälet till att den kallas kondensationsreaktion.' },
      { myth: 'Etanol är en jonförening.', correction: 'Etanol består av molekyler med kovalenta bindningar. Det är därför etanol är en vätska med låg ledningsförmåga, till skillnad från en saltlösning.' },
    ],

    pitfall: {
      myth: 'Att alla alkoholer är drickbara och att estrar alltid är ofarliga eftersom de doftar gott.' ,
      correction: 'Metanol är giftig, och många estrar är irritanter eller skadliga trots behaglig doft.' ,
    },
    inquiry: 'Bilda etylacetat i liten skala och jämför doften med ättiksyra och etanol. Diskutera säkerhet.' ,
    assessment: 'Du visar att du kan området när du kan koppla funktionella grupper till egenskaper och reaktioner.' ,
  },

  'Polymerer och material': {
    figures: ['polymerer'],
    intro: [
      'En polymer är en lång molekyl som byggs av mindre enheter, monomerer. Naturliga polymerer som cellulosa och protein finns i allt levande, medan syntetiska polymerer som polyeten och polyester tillverkas industriellt.' ,
      'I det här kapitlet lär du dig hur polymerer bildas, varför deras egenskaper varierar och hur de påverkar miljön.' ,
    ],
    parts: [
      {
        heading: 'Addition och kondensation',
        paragraphs: [
          'Vid additionspolymerisation öppnas dubbelbindningar och monomererna kopplas samman utan att något annat ämne bildas. Polyeten bildas av eten och PVC av vinylklorid. Vid kondensationspolymerisation bildas vatten när monomererna kopplas ihop, som i polyester och nylon.' ,
          'Polymerens egenskaper beror på kedjelängd, förgrening och krafter mellan kedjorna. Långa, raka kedjor ger starka material, medan förgrenade kedjor ger mjukare och mer formbara plaster. Tillsatser kan ändra färg, styvhet och beständighet.' ,
          'Vid additionspolymerisation öppnas dubbelbindningen i monomeren och två monomerer kopplas ihop. Ingen annan molekyl bildas, så allt utgångsmaterial hamnar i polymeren.',
          'Vid kondensationspolymerisation reagerar två grupper med varandra och avger en liten molekyl, oftast vatten. Polyestrar och polyamider, som PET och nylon, bildas på detta sätt.',
          'Reaktionstypen påverkar hur polymeren kan smältas och återvinnas. Den påverkar också vilka egenskaper materialet får, som styrka, elasticitet och temperaturtålighet.',
        ],
      },
      {
        heading: 'Termoplaster och härdplaster',
        paragraphs: [
          'Termoplaster kan smältas och formas om eftersom kedjorna hålls samman av svaga krafter. Polyeten och PET är termoplaster och kan återvinnas genom smältning, även om kvaliteten ofta försämras.' ,
          'Härdplaster har tvärbundna kedjor och kan inte smältas om. De är hårdare och tål värme bättre men är svårare att återvinna. Valet mellan dem beror på om produkten ska formas om eller tåla påfrestning.' ,
          'I en termoplast hålls kedjorna ihop av svaga krafter, vilket gör att materialet mjuknar när det värms. Därför kan det smältas och formas om flera gånger.',
          'I en härdplast är kedjorna sammanbundna med tvärbindningar, vilket ger en styv och värmetålig struktur. Materialet kan inte smältas om utan att brytas ned kemiskt.',
          'Valet mellan de två beror på användningen: flaskor och påsar görs ofta av termoplaster, medan elektronik och köksredskap kan kräva härdplast som tål värme.',
        ],
      },
      {
        heading: 'Polymerer och miljö',
        paragraphs: [
          'Plast tillverkas vanligen av fossila råvaror och bryts ned långsamt i naturen. Mikroplast sprids i vatten och kan tas upp av organismer. Återvinning, minskad användning och design för reparerbarhet är därför viktiga.' ,
          'Bionedbrytbara polymerer kan brytas ned av mikroorganismer, men de kräver ofta särskilda förhållanden och kan konkurrera med livsmedelsproduktion. Därför är materialval en avvägning mellan funktion, kostnad och miljöpåverkan.' ,
          'Plaster tillverkas oftast av fossila råvaror och står för en betydande del av utsläppen. Samtidigt kan plast ersätta tyngre material och därmed spara energi i transporter.',
          'Återvinning kräver sortering efter plasttyp, eftersom blandade plaster ger sämre kvalitet. Termoplaster är lättare att återvinna än härdplaster.',
          'Nedskräpning och mikroplaster är ett växande problem eftersom plaster bryts ned mycket långsamt. Minskad användning, bättre återvinning och nedbrytbara alternativ diskuteras därför parallellt.',
        ],
      },
    ],
    concepts: [
      { term: 'polymer', text: 'En lång molekyl som byggs av mindre enheter, monomerer.' },
      { term: 'monomer', text: 'Den enhet som upprepas i en polymer.' },
      { term: 'termoplast', text: 'En polymer som kan smältas och formas om.' },
      { term: 'härdplast', text: 'En polymer med tvärbundna kedjor som inte kan smältas om.' },
      { term: 'mikroplast', text: 'Mycket små plastpartiklar som sprids i miljön och kan tas upp av organismer.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två plaster',
      steps: [
        { label: '1. Välj prover', text: 'Ta en påse av polyeten och en bit härdplast.' },
        { label: '2. Värm', text: 'Värm försiktigt och se hur materialet reagerar.' },
        { label: '3. Observera', text: 'Polyetenen mjuknar och kan formas, härdplasten bryts ned.' },
        { label: '4. Förklara', text: 'Termoplaster har svaga krafter mellan kedjorna, härdplaster är tvärbundna.' },
        { label: '5. Slutsats', text: 'Bindningstypen avgör om materialet kan återvinnas genom smältning.' },
      ],
    },
    connections: [
      'Polymerer knyter ihop organisk kemi med materialteknik och miljöfrågor.' ,
      'Kapitlet förbereder arbetet med hållbara material i åk 9.' ,
    ],
    summary: [
      'Polymerer bildas genom addition eller kondensation och egenskaperna beror på kedjelängd, förgrening och krafter mellan kedjorna.' ,
      'Termoplaster kan smältas om, härdplaster inte. Plastmiljöproblem kräver minskad användning, återvinning och bättre design.' ,
    ],
    exam: [
      'Kunna förklara vad en polymer och en monomer är.' ,
      'Kunna skilja på additions- och kondensationspolymerisation.' ,
      'Kunna skilja på termoplast och härdplast.' ,
      'Kunna förklara varför plaster kan återvinnas olika bra.' ,
      'Kunna ge tre exempel på naturliga polymerer.' ,
      'Kunna resonera om plastens miljöpåverkan.' ,
    ],
    process: {
      title: 'Förklara hur en polymer bildas',
      steps: [
        { label: '1. Bestäm monomeren', text: 'Ta reda på vilken liten molekyl som upprepas i polymeren. För polyeten är monomeren eten, som har en dubbelbindning.' },
        { label: '2. Läs reaktionstypen', text: 'Vid addition öppnas dubbelbindningar och monomererna kopplas ihop utan biprodukt. Vid kondensation avges en liten molekyl, oftast vatten.' },
        { label: '3. Bygg kedjan', text: 'Monomererna binds till varandra i en lång kedja med hjälp av en initiator eller katalysator. Kedjelängden avgör många av materialets egenskaper.' },
        { label: '4. Undersök tvärbindningar', text: 'Saknas bindningar mellan kedjorna blir materialet en termoplast. Finns tvärbindningar blir det en härdplast som inte kan smältas om.' },
        { label: '5. Bedöm egenskaperna', text: 'Korta kedjor ger mjukt material, långa och ordnade kedjor ger styvare. Därför kan samma monomer ge både plastfilm och hårda föremål.' },
        { label: '6. Bedöm återvinningen', text: 'Termoplaster kan smältas och formas om, medan härdplaster oftast måste energiåtervinnas. Det styr hur materialet ska sorteras.' },
      ],
      note: 'Polymerer finns både naturligt och syntetiskt. Cellulosa, stärkelse och proteiner är naturliga polymerer, medan polyeten och PET tillverkas industriellt.',
    },
    model: {
      title: 'Modell: polymerisation',
      formula: 'n monomerer → 1 polymer (+ biprodukt vid kondensation)',
      symbols: [
        { symbol: 'monomer', meaning: 'den upprepade byggstenen i en polymer' },
        { symbol: 'addition', meaning: 'polymerisation där dubbelbindningar öppnas och ingen biprodukt bildas' },
        { symbol: 'kondensation', meaning: 'polymerisation där en liten molekyl, oftast vatten, avges' },
        { symbol: 'tvärbindning', meaning: 'bindning mellan kedjor som ger härdplast och hindrar omsmältning' },
      ],
      note: 'Polyeten är en additionpolymer av eten, medan PET är en kondensationspolymer där vatten avges vid varje koppling. Skillnaden förklarar varför PET kan smältas om men inte alla plaster kan det.',
    },
    misconceptions: [
      { myth: 'Alla plaster kan smältas om och bli ny plast.', correction: 'Termoplaster kan smältas om, men härdplaster har tvärbindningar som gör att de inte kan formas om. De måste i stället energiåtervinnas eller deponeras.' },
      { myth: 'Plast bryts ned snabbt i naturen.', correction: 'De flesta plaster är mycket svårnedbrytbara och kan finnas kvar i decennier eller längre. Nedbrytningen går långsamt eftersom mikroorganismerna saknar enzymer för dem.' },
      { myth: 'Kondensationspolymerisation bildar inga biprodukter.', correction: 'Vid kondensation avges en liten molekyl, oftast vatten, för varje ny bindning. Vid addition bildas däremot ingen biprodukt.' },
      { myth: 'Mikroplaster försvinner när de sprids i havet.', correction: 'Mikroplaster bryts ned till allt mindre partiklar men försvinner inte. De sprids i näringskedjorna och kan tas upp av djur.' },
    ],

    pitfall: {
      myth: 'Att alla plaster kan återvinnas på samma sätt och att bionedbrytbar plast försvinner överallt.' ,
      correction: 'Härdplaster kan inte smältas om, och bionedbrytbar plast kräver ofta industriell kompostering för att brytas ned.' ,
    },
    inquiry: 'Testa om tre plastprover flyter i vatten och om de mjuknar vid värme. Klassificera dem och föreslå återvinning.' ,
    assessment: 'Du visar att du kan området när du kan förklara polymerers uppbyggnad, egenskaper och miljöpåverkan.' ,
  },

  'Analytisk kemi och kemikaliesäkerhet': {
    figures: ['analysmetoder'],
    intro: [
      'Analytisk kemi handlar om att bestämma vilka ämnen som finns i ett prov och hur mycket. Metoderna sträcker sig från enkla indikatorer till avancerade instrument, och alla kräver noggrannhet och säkerhet.' ,
      'I det här kapitlet lär du dig principerna för några metoder och hur riskbedömning görs i laboratoriet.' ,
    ],
    parts: [
      {
        heading: 'Kvalitativa och kvantitativa metoder',
        paragraphs: [
          'Kvalitativ analys identifierar ämnen genom färg, fällning eller flamfärg. Kvantitativ analys bestämmer mängder med titrering, spektrofotometri eller kromatografi. Valet beror på frågan och på provets egenskaper.' ,
          'Kromatografi separerar ämnen som rör sig olika snabbt genom en stationär fas. Gas- och vätskekromatografi används för att analysera allt från blodprov till miljöprover. Spektrofotometri mäter ljusabsorption och ger koncentration via en kalibreringskurva.' ,
          'Kvalitativ analys svarar på vilket ämne som finns i provet, ofta genom färg, fällning eller låga. Kvantitativ analys svarar i stället på hur mycket som finns.',
          'En flamtest kan visa att ett prov innehåller natrium, men inte hur mycket. För mängden krävs en metod som mäter en storhet, som volym vid titrering eller ljusabsorption.',
          'Metoderna kompletterar varandra: först identifieras ämnet, sedan bestäms mängden. Att hoppa över identifieringen gör att mätningen kan avse helt fel ämne.',
          'Vid titrering mäts den volym titrantlösning som går åt för att reagera fullständigt med provet. Ur volymen och koncentrationen beräknas mängden ämne i provet med hjälp av reaktionens molförhållande.',
          'Spektrofotometri utnyttjar att många ämnen absorberar ljus av en viss våglängd. Ju högre halt, desto mer ljus absorberas, vilket ger ett mått på mängden efter kalibrering mot kända standarder.',
        ],
      },
      {
        heading: 'Noggrannhet och felkällor',
        paragraphs: [
          'Kalibrering är avgörande: ett felkalibrerat instrument ger systematiska fel. Slumpmässiga fel minskar med upprepade mätningar. Kontrollprover med känd halt används för att verifiera metoden.' ,
          'Provtagningen är ofta den största felkällan. Ett prov som inte är representativt ger ett resultat som inte säger något om helheten. Därför dokumenteras provtagning, förvaring och analys steg för steg.' ,
          'Systematiska fel följer med hela analysen och drar resultatet åt ett håll. De upptäcks genom att analysera ett kontrollprov med känd halt.',
          'Slumpfel varierar mellan mätningarna och kan minskas genom att mäta flera gånger. Medelvärdet blir säkrare ju fler mätningar som görs.',
          'Felkällor ska redovisas, inte döljas. En analys utan diskussion om osäkerhet är svår att värdera, även om siffrorna ser precisa ut.',
        ],
      },
      {
        heading: 'Säkerhet i laboratoriet',
        paragraphs: [
          'Före varje laboration görs en riskbedömning: vilka ämnen används, vilka faror finns och vilka skyddsåtgärder krävs. Skyddsglasögon, rätt klädsel och god ventilation är grundläggande. Okända ämnen blandas aldrig.' ,
          'Avfall sorteras enligt anvisningar, och kemikalier hälls aldrig tillbaka i originalflaskan. Vid spill följs rutiner och vid olycka larmas läraren. Säkerhet är en del av det kemiska arbetssättet, inte ett hinder för det.' ,
          'Faropiktogram på förpackningen anger om ämnet är brandfarligt, frätande, giftigt eller miljöfarligt. De ska läsas innan ämnet används, tillsammans med säkerhetsbladet.',
          'Riskbedömningen handlar om både ämnets egenskaper och mängden som används. Små mängder av ett farligt ämne kan hanteras säkert med rätt skydd och ventilation.',
          'Vid olycka är det viktigt att veta var nöddusch, ögonsköljning och brandsläckare finns. Snabb sköljning vid stänk i ögat minskar risken för bestående skada.',
        ],
      },
    ],
    concepts: [
      { term: 'kromatografi', text: 'En metod som separerar ämnen genom att de rör sig olika snabbt i en fas.' },
      { term: 'spektrofotometri', text: 'En metod som mäter ljusabsorption för att bestämma koncentration.' },
      { term: 'kalibrering', text: 'Att justera ett instrument mot kända värden för att minska fel.' },
      { term: 'riskbedömning', text: 'Att identifiera faror och bestämma skyddsåtgärder innan arbetet börjar.' },
      { term: 'kontrollprov', text: 'Ett prov med känd halt som används för att verifiera en analysmetod.' },
    ],
    example: {
      title: 'Genomfört exempel: bestäm koncentration med kalibrering',
      steps: [
        { label: '1. Förbered standarder', text: 'Gör lösningar med kända koncentrationer.' },
        { label: '2. Mät', text: 'Mät absorptionen för varje standard.' },
        { label: '3. Rita kurva', text: 'Sätt absorption mot koncentration.' },
        { label: '4. Mät provet', text: 'Mät okänt prov och läs av i kurvan.' },
        { label: '5. Bedöm', text: 'Kontrollera med kontrollprov och redovisa osäkerheten.' },
      ],
    },
    connections: [
      'Analytisk kemi knyter ihop laborativt arbete med miljö, livsmedel och medicin.' ,
      'Kapitlet förbereder arbetet med vetenskapliga rapporter i åk 9.' ,
    ],
    summary: [
      'Kvalitativa metoder identifierar ämnen, kvantitativa bestämmer mängder. Kromatografi separerar och spektrofotometri mäter koncentration.' ,
      'Kalibrering, kontrollprover och representativ provtagning är avgörande för tillförlitliga resultat, och riskbedömning krävs före varje laboration.' ,
    ],
    exam: [
      'Kunna skilja på kvalitativ och kvantitativ analys.' ,
      'Kunna förklara principen för kromatografi.' ,
      'Kunna förklara hur en kalibreringskurva används.' ,
      'Kunna skilja på systematiska och slumpmässiga fel.' ,
      'Kunna ange tre delar i en riskbedömning.' ,
      'Kunna förklara varför provtagningen är viktig.' ,
    ],
    process: {
      title: 'Genomför en kemisk analys med kontroll',
      steps: [
        { label: '1. Bestäm vad som ska mätas', text: 'Skilj på kvalitativ analys, som svarar på vilket ämne det är, och kvantitativ analys, som svarar på hur mycket. Frågan styr valet av metod.' },
        { label: '2. Välj metod', text: 'En färgreaktion kan visa att ett ämne finns, medan titrering eller spektrofotometri ger mängden. Metoden ska ha tillräcklig känslighet för provet.' },
        { label: '3. Kalibrera utrustningen', text: 'Våg, pipett och mätkolv ska vara kontrollerade innan mätningen. Utan kalibrering kan ett systematiskt fel följa med genom hela analysen.' },
        { label: '4. Gör flera mätningar', text: 'Mät samma prov flera gånger och beräkna medelvärdet. Upprepade mätningar minskar slumpfelets inverkan på resultatet.' },
        { label: '5. Använd en kontroll', text: 'Analysera ett prov med känd halt parallellt med det okända provet. Stämmer kontrollen är metoden under kontroll, annars måste den justeras.' },
        { label: '6. Redovisa resultat och fel', text: 'Ange resultat med enhet, antal mätningar och uppskattad osäkerhet. Utan osäkerheten går det inte att avgöra om två prover verkligen skiljer sig.' },
      ],
      note: 'Kemikaliesäkerhet bygger på att läsa märkning och säkerhetsblad innan arbetet börjar. Faropiktogrammen anger risktyp, men dos och hantering avgör hur farligt ett ämne är i praktiken.',
    },
    model: {
      title: 'Modell: mätning och fel',
      formula: 'resultat = medelvärde ± osäkerhet',
      symbols: [
        { symbol: 'noggrannhet', meaning: 'hur nära det uppmätta värdet ligger det sanna värdet' },
        { symbol: 'precision', meaning: 'hur nära mätningarna ligger varandra vid upprepning' },
        { symbol: 'systematiskt fel', meaning: 'fel som drar alla mätvärden åt samma håll, till exempel en felkalibrerad våg' },
        { symbol: 'slumpfel', meaning: 'fel som varierar mellan mätningarna och minskar vid upprepning' },
      ],
      note: 'Hög precision betyder inte automatiskt hög noggrannhet. En väljusterad metod kan ge samlade mätvärden som alla ligger fel om instrumentet är felkalibrerat.',
    },
    misconceptions: [
      { myth: 'Noggrannhet och precision är samma sak.', correction: 'Precision beskriver hur samlade mätningarna är, noggrannhet hur nära det sanna värdet de ligger. Många samlade mätvärden kan alla vara fel om instrumentet är felkalibrerat.' },
      { myth: 'Ett exakt mätvärde är alltid korrekt.', correction: 'Många decimaler säger inget om riktigheten. Ett värde med tre decimaler från en okalibrerad våg är fortfarande fel.' },
      { myth: 'Ett ämne kan identifieras med en enda mätning.', correction: 'En mätning kan ge en indikation, men identifiering kräver oftast flera oberoende metoder. Att två ämnen ger samma färg är vanligt.' },
      { myth: 'Skyddsglasögon behövs bara när man arbetar med syror.', correction: 'Stänk kan uppstå vid all hantering av vätskor och pulver. Därför används skyddsglasögon vid allt laboratoriearbete, oavsett ämne.' },
    ],

    pitfall: {
      myth: 'Att ett instrument alltid ger rätt svar och att ett enda prov representerar hela materialet.' ,
      correction: 'Instrument måste kalibreras, och ett enskilt prov kan vara missvisande. Flera prover och kontroller krävs.' ,
    },
    inquiry: 'Gör en kalibreringskurva för en färgad lösning med kända spädningar och bestäm koncentrationen av ett okänt prov.' ,
    assessment: 'Du visar att du kan området när du kan välja analysmetod, bedöma felkällor och arbeta säkert.' ,
  },

  'Kemi, miljö och hållbarhet – fördjupning': {
    figures: ['atervinning'],
    intro: [
      'Kemiska ämnen sprids i miljön genom utsläpp, produkter och avfall. Hur stor påverkan blir beror på ämnets egenskaper, mängd och hur det bryts ned. Riskbedömning och lagstiftning ska skydda hälsa och miljö.' ,
      'I det här kapitlet lär du dig om persistens, bioackumulation och hur kemikalier regleras.' ,
    ],
    parts: [
      {
        heading: 'Spridning och nedbrytning',
        paragraphs: [
          'Vattenlösliga ämnen sprids snabbt med vatten, medan fettlösliga ämnen lagras i organismer. Persistens anger hur länge ett ämne finns kvar i miljön. Långlivade ämnen kan transporteras långt och påverka områden långt från utsläppskällan.' ,
          'Bioackumulation innebär att ett ämne tas upp snabbare än det utsöndras, och biomagnifikation innebär att halten ökar uppåt i näringskedjan. Därför kan rovdjur få höga halter av ämnen som finns i mycket låg koncentration i miljön.' ,
          'Kemikalier sprids genom luft, vatten och marker, och vägen beror på ämnets egenskaper. Vattenlösliga ämnen följer vattnet, medan fettlösliga stannar i organismer och sediment.',
          'Nedbrytning kan ske genom ljus, vatten eller mikroorganismer. Ämnen som bryts ned långsamt kan finnas kvar i miljön i decennier och hinna spridas långt från utsläppskällan.',
          'Vissa ämnen anrikas uppåt i näringskedjan, så att halterna blir högst hos rovdjur och människor. Det gör att även små utsläpp kan ge allvarliga effekter på sikt.',
        ],
      },
      {
        heading: 'Reglering och substitution',
        paragraphs: [
          'Kemikalier regleras genom godkännandeprocesser, märkning och gränsvärden. Särskilt farliga ämnen fasas ut och ersätts med säkrare alternativ, vilket kallas substitution. Internationella avtal begränsar långlivade organiska föreningar.' ,
          'Att följa upp reglering kräver mätningar i miljö och i människor. Biomonitorering kan visa om halter minskar efter förbud. Därför är kemisk analys en förutsättning för miljöpolitik som bygger på kunskap.' ,
          'Kemikalielagstiftningen bygger på att ämnen godkänns innan de får användas och att farliga ämnen fasas ut. Reglerna skiljer sig mellan länder men har blivit mer samordnade.',
          'Substitution innebär att ett farligt ämne byts mot ett mindre farligt i en produkt eller process. Det är ofta den mest effektiva åtgärden, eftersom problemet försvinner vid källan.',
          'Information är en del av regleringen: märkning, säkerhetsblad och byggvarudeklarationer gör det möjligt att välja bort farliga produkter. Utan information blir substitution svår.',
        ],
      },
      {
        heading: 'Kemi och hållbarhet',
        paragraphs: [
          'Grön kemi handlar om att undvika farliga ämnen, spara energi och minska avfall redan i designen. Katalys, förnybara råvaror och effektivare processer är exempel. Målet är att kemin ska bidra till hållbarhet i stället för att skapa nya problem.' ,
          'Konsumenter kan bidra genom att välja produkter med mindre farliga ämnen, följa doseringar och lämna farligt avfall rätt. Kritisk granskning av påståenden om miljövänlighet är nödvändig, eftersom begreppen används brett i marknadsföring.' ,
          'Hållbar kemi handlar om att minska resursanvändning, undvika farliga ämnen och sluta kretsloppen. Principerna kallas ofta grön kemi och används både i forskning och industri.',
          'Att designa processer så att biprodukter blir råvaror minskar avfallet. Samma tänkande ligger bakom industriell symbios, där en anläggnings restprodukt blir en annans insats.',
          'Kemins roll i omställningen är dubbel: den har skapat många miljöproblem, men behövs också för batterier, rening och nya material. Därför är kunskap om både möjligheter och risker nödvändig.',
        ],
      },
    ],
    concepts: [
      { term: 'persistens', text: 'Hur länge ett ämne finns kvar i miljön innan det bryts ned.' },
      { term: 'bioackumulation', text: 'När ett ämne ansamlas i en organism eftersom upptaget är snabbare än utsöndringen.' },
      { term: 'biomagnifikation', text: 'När halten av ett ämne ökar uppåt i en näringskedja.' },
      { term: 'substitution', text: 'Att ersätta ett farligt ämne med ett säkrare alternativ.' },
      { term: 'grön kemi', text: 'Att utforma kemiska processer så att farliga ämnen och avfall minimeras.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en kemikalies risk',
      steps: [
        { label: '1. Läs märkning', text: 'Vilka faropiktogram och varningar finns?' },
        { label: '2. Bestäm användning', text: 'Hur mycket används och hur ofta?' },
        { label: '3. Bedöm spridning', text: 'Hur bryts ämnet ned och var hamnar det?' },
        { label: '4. Välj skydd', text: 'Ventilation, handskar och korrekt avfallshantering.' },
        { label: '5. Överväg alternativ', text: 'Finns ett säkrare ämne som gör samma nytta?' },
      ],
    },
    connections: [
      'Miljökemi knyter ihop alla kemikapitel med samhälle och hållbarhet.' ,
      'Kapitlet förbereder arbetet med globala miljöfrågor i åk 9.' ,
    ],
    summary: [
      'Kemikaliers miljöpåverkan beror på spridning, persistens och bioackumulation. Fettlösliga och långlivade ämnen är särskilt problematiska.' ,
      'Reglering, substitution och grön kemi minskar riskerna, och konsumentval samt korrekt avfallshantering spelar roll.' ,
    ],
    exam: [
      'Kunna förklara vad persistens innebär.' ,
      'Kunna skilja på bioackumulation och biomagnifikation.' ,
      'Kunna förklara varför fettlösliga ämnen är problematiska.' ,
      'Kunna beskriva hur kemikalier regleras.' ,
      'Kunna ge tre principer för grön kemi.' ,
      'Kunna granska ett miljöpåstående kritiskt.' ,
    ],
    process: {
      title: 'Bedöm ett kemikalis spridning i miljön',
      steps: [
        { label: '1. Bestäm ämnets egenskaper', text: 'Ta reda på löslighet, flyktighet och hur snabbt ämnet bryts ned. Egenskaperna avgör om det stannar i mark, vatten eller luft.' },
        { label: '2. Följ spridningsvägen', text: 'Undersök om ämnet läcker via avlopp, läcker från deponier eller sprids med vinden. Spridningsvägen avgör var åtgärderna behövs.' },
        { label: '3. Bedöm nedbrytningen', text: 'Se om ämnet bryts ned av ljus, vatten eller mikroorganismer. Långsamt nedbrytbara ämnen kan ansamlas i miljön under lång tid.' },
        { label: '4. Undersök ansamling i organismer', text: 'Fettlösliga ämnen kan lagras i djur och anrikas uppåt i näringskedjan. Därför kan halter bli högst hos toppkonsumenter.' },
        { label: '5. Värdera risken', text: 'Väg samman giftighet, mängd och exponering. Ett mycket giftigt ämne i liten mängd kan vara mindre farligt än ett måttligt giftigt ämne i stor mängd.' },
        { label: '6. Föreslå åtgärd', text: 'Välj mellan förbud, utbyte mot mindre farligt ämne, bättre rening eller information. Åtgärden ska riktas mot den viktigaste spridningsvägen.' },
      ],
      note: 'Substitution innebär att ett farligt ämne byts ut mot ett mindre farligt i en process. Det är ofta effektivare än att rena utsläpp i efterhand.',
    },
    model: {
      title: 'Modell: risk och spridning',
      formula: 'risk = fara × exponering',
      symbols: [
        { symbol: 'persistens', meaning: 'hur länge ett ämne finns kvar i miljön innan det bryts ned' },
        { symbol: 'bioackumulation', meaning: 'ansamling av ett ämne i en organism över tid' },
        { symbol: 'substitution', meaning: 'att byta ut ett farligt ämne mot ett mindre farligt' },
        { symbol: 'försiktighetsprincipen', meaning: 'att vidga försiktighet när kunskapen om riskerna är osäker' },
      ],
      note: 'Fettlösliga och långsamt nedbrytbara ämnen är särskilt problematiska, eftersom de kan lagras i organismer och anrikas i näringskedjan. Därför regleras de ofta hårdare än vattenlösliga ämnen.',
    },
    misconceptions: [
      { myth: 'Utsläpp som späds ut blir ofarliga.', correction: 'Utspädning minskar halten men inte mängden. Långsamt nedbrytbara ämnen kan dessutom anrikas i organismer trots låga halter i vattnet.' },
      { myth: 'Naturliga ämnen är alltid ofarliga.', correction: 'Farligheten beror på ämnets egenskaper och dosen, inte på om det är naturligt. Både bly och botulinumtoxin är naturliga men mycket giftiga.' },
      { myth: 'Återvinning löser alla miljöproblem med kemikalier.', correction: 'Återvinning minskar behovet av ny råvara men löser inte spridning av farliga ämnen. Därför behövs även substitution och reglering.' },
      { myth: 'Försiktighetsprincipen stoppar all ny teknik.', correction: 'Principen innebär att försiktighet iakttas när riskerna är osäkra, inte att allt förbjuds. Den styr vilka krav som ställs innan en teknik används brett.' },
    ],

    pitfall: {
      myth: 'Att utspädda utsläpp är ofarliga och att ett ämne som bryts ned snabbt inte kan skada.' ,
      correction: 'Utspädning minskar halten men ämnet finns kvar och kan anrikas. Även nedbrytbara ämnen kan skada under tiden de finns kvar.' ,
    },
    inquiry: 'Välj tre produkter hemma och bedöm risk och möjlig substitution. Motivera med märkning och användning.' ,
    assessment: 'Du visar att du kan området när du kan bedöma kemikalier i miljön och resonera om hållbara alternativ.' ,
  },
};
