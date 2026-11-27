// Kemi – nivå 1 (Gy25) med färdigskrivna kapitel.
//
// Kapitel 1 behandlar atomens uppbyggnad och det periodiska systemet. Övriga
// kapitel följer kursens gång från bindning och stökiometri till syror, redox,
// reaktionsenergi och organisk kemi.

export const kemi1 = {
  'atomens-uppbyggnad': {
    title: 'Atomens uppbyggnad och periodiska systemet',
    summary:
      'Kapitlet går från atommodellernas utveckling till protoner, neutroner, elektroner, isotoper och det periodiska systemets uppbyggnad.',
    concepts: ['atom', 'atomnummer', 'masstal', 'isotop', 'valenselektron'],
    intro: [
      'All materia är uppbyggd av atomer. Atomens struktur förklarar varför grundämnen har olika egenskaper och varför de reagerar som de gör.',
      'Kapitlet börjar med hur atommodellen vuxit fram och går vidare till hur atomer byggs upp och sorteras i det periodiska systemet.',
      'Målet är att du ska kunna läsa en atom utifrån beteckningen, förklara skillnaden mellan isotoper och joner och använda det periodiska systemet som ett redskap.',
    ],
    parts: [
      {
        heading: '1. Atommodellens utveckling',
        paragraphs: [
          'Dalton beskrev atomen som en odelbar kula och kunde förklara att grundämnen reagerar i bestämda massförhållanden. Modellen höll tills nya experiment visade att atomen har inre struktur.',
          'Thomson upptäckte elektronen och föreslog att negativa elektroner var inbäddade i en positiv massa. Rutherfords spridningsförsök visade att den positiva laddningen är samlad i en liten kärna med elektroner runt omkring.',
          'Bohrs modell placerade elektronerna i bestämda skal och kunde förklara atomspektra. Den moderna modellen beskriver i stället sannolikhetsfördelningar, orbitaler, där elektronerna befinner sig.',
        ],
      },
      {
        heading: '2. Protoner, neutroner och elektroner',
        paragraphs: [
          'Kärnan innehåller positiva protoner och neutrala neutroner. Runt kärnan rör sig negativa elektroner, och antalet elektroner är lika stort som antalet protoner i en neutral atom.',
          'Atomnumret Z är antalet protoner och bestämmer vilket grundämne atomen tillhör. Masstalet A är summan av protoner och neutroner, alltså antalet kärnpartiklar.',
          'Massan är nästan helt samlad i kärnan, eftersom protoner och neutroner är omkring 1 800 gånger tyngre än en elektron. Atomens storlek bestäms däremot av elektronskalen.',
        ],
      },
      {
        heading: '3. Isotoper och medelatommassa',
        paragraphs: [
          'Isotoper är atomer av samma grundämne med olika antal neutroner. De har samma atomnummer men olika masstal, till exempel klor-35 och klor-37.',
          'Isotoper har nästan identiska kemiska egenskaper eftersom elektronskalet är detsamma. Fysikaliska egenskaper och stabilitet kan däremot skilja sig, och vissa isotoper är radioaktiva.',
          'Den atommassa som anges i periodiska systemet är ett vägt medelvärde av isotopernas massor utifrån deras naturliga förekomst. Därför är den sällan ett heltal.',
        ],
      },
      {
        heading: '4. Elektronkonfiguration',
        paragraphs: [
          'Elektronerna fördelas i skal och orbitaler. Det innersta skalet rymmer högst två elektroner, nästa högst åtta, och därefter fylls orbitalerna i en bestämd ordning.',
          'Elektronerna i det yttersta skalet kallas valenselektroner. De avgör i hög grad atomens kemiska egenskaper och hur den binder till andra atomer.',
          'Ädelgaserna har fulla yttersta skal och är därför mycket stabila. Andra atomer strävar efter att uppnå en liknande elektronstruktur, vilket förklarar jonbildning och kemisk bindning.',
        ],
      },
      {
        heading: '5. Det periodiska systemet',
        paragraphs: [
          'Grundämnena sorteras efter atomnummer i perioder, som är vågräta rader, och grupper, som är lodräta kolumner. Element med liknande egenskaper står i samma grupp.',
          'Metaller finns till vänster och i mitten, ickemetaller till höger och ädelgaserna längst till höger. Metallernas egenskaper förklaras av att de lätt avger valenselektroner.',
          'Flera egenskaper ändras systematiskt: atomradien avtar åt höger i en period och ökar nedåt i en grupp, medan elektronegativiteten ökar åt höger och uppåt.',
        ],
      },
      {
        heading: '6. Joner och jonbildning',
        paragraphs: [
          'En atom som avger elektroner blir en positiv jon, en katjon. En atom som tar upp elektroner blir en negativ jon, en anjon.',
          'Metaller avger vanligen elektroner och bildar katjoner, medan ickemetaller tar upp elektroner och bildar anjoner. Laddningen bestäms av skillnaden mellan protoner och elektroner.',
          'Joner skrivs med laddningen som övre index, till exempel Na⁺ och Cl⁻. Ädelgaser bildar normalt inga joner eftersom deras elektronskal redan är fullt.',
        ],
      },
    ],
    model: {
      title: 'Modell: atombeteckning',
      formula: 'ᴬZ X        A = Z + N        laddning = protoner − elektroner',
      symbols: [
        { symbol: 'Z', meaning: 'atomnummer, antalet protoner' },
        { symbol: 'A', meaning: 'masstal, antalet protoner och neutroner' },
        { symbol: 'N', meaning: 'antalet neutroner i kärnan' },
        { symbol: 'X', meaning: 'grundämnets symbol' },
      ],
      note: 'Atomnumret bestämmer grundämnet. Ändras antalet neutroner blir det en isotop, ändras antalet elektroner blir det en jon.',
    },
    process: {
      title: 'Läs av en atom eller jon',
      steps: [
        { label: '1. Hitta atomnumret', text: 'Slå upp grundämnet i periodiska systemet och läs atomnumret Z.' },
        { label: '2. Beräkna neutronerna', text: 'Subtrahera atomnumret från masstalet: N = A − Z.' },
        { label: '3. Bestäm elektrontalet', text: 'Neutral atom har lika många elektroner som protoner. Justera efter jonladdningen.' },
        { label: '4. Bestäm valenselektronerna', text: 'Använd gruppnumret för att avgöra hur många elektroner som finns i yttersta skalet.' },
        { label: '5. Kontrollera', text: 'Jämför laddning, masstal och elektrontal så att de hänger ihop.' },
      ],
      note: 'Masstalet avrundas inte till atommassan i periodiska systemet. Atommassan är ett medelvärde över isotoper, masstalet gäller en enskild atom.',
    },
    example: {
      title: 'Genomräknat exempel: klor och kloridjon',
      steps: [
        { label: '1. Utgå från beteckningen', text: 'Klor-37 har atomnummer 17 och masstal 37.' },
        { label: '2. Neutroner', text: 'N = 37 − 17 = 20 neutroner.' },
        { label: '3. Elektroner i neutral atom', text: '17 elektroner, fördelade med 2 i första skalet, 8 i andra och 7 i tredje.' },
        { label: '4. Kloridjonen', text: 'Cl⁻ har tagit upp en elektron och har därför 18 elektroner och laddningen −1.' },
      ],
    },
    misconceptions: [
      { myth: 'Atomnumret är samma som masstalet.', correction: 'Atomnumret är antalet protoner, masstalet är protoner plus neutroner. De är bara lika om antalet neutroner är noll.' },
      { myth: 'Isotoper är olika grundämnen.', correction: 'Isotoper har samma atomnummer och är samma grundämne. De skiljer sig bara i antalet neutroner.' },
      { myth: 'Elektronerna finns inne i kärnan.', correction: 'Elektronerna finns i skal runt kärnan. Kärnan innehåller protoner och neutroner.' },
      { myth: 'En atom kan ha vilken laddning som helst utan att det påverkar elektrontalet.', correction: 'Laddningen bestäms av skillnaden mellan protoner och elektroner. En jon har fler eller färre elektroner än den neutrala atomen.' },
    ],
    exam: [
      'Kunna redogöra för atommodellens utveckling.',
      'Kunna bestämma protoner, neutroner och elektroner ur en beteckning.',
      'Kunna förklara vad en isotop är och varför atommassan är ett medelvärde.',
      'Kunna beskriva elektronkonfiguration och valenselektroner.',
      'Kunna använda det periodiska systemets grupper och perioder.',
      'Kunna förklara hur katjoner och anjoner bildas.',
    ],
    inquiry: 'Jämför atomradie och elektronegativitet för grundämnena i period 3 och förklara trenderna.',
    assessment:
      'Du visar att du kan området när du kan läsa av en atom eller jon och koppla dess struktur till placeringen i periodiska systemet.',
  },

  'kemisk-bindning': {
    title: 'Kemisk bindning och intermolekylära krafter',
    summary:
      'Kapitlet förklarar jonbindning, kovalent bindning och metallbindning samt hur polaritet och vätebindningar påverkar ämnens egenskaper.',
    concepts: ['jonbindning', 'kovalent bindning', 'polaritet', 'metallbindning', 'vätebindning'],
    intro: [
      'Atomer binds samman för att uppnå en stabil elektronstruktur. Typen av bindning avgör vilka egenskaper ämnet får: smältpunkt, löslighet, ledningsförmåga och hårdhet.',
      'Kapitlet går igenom de tre huvudsakliga bindningstyperna och avslutar med de svagare krafter som verkar mellan molekyler.',
    ],
    parts: [
      {
        heading: '1. Jonbindning',
        paragraphs: [
          'Jonbindning uppstår mellan positiva och negativa joner som attraherar varandra. Den bildas vanligen mellan en metall och en ickemetall, till exempel natrium och klor.',
          'Jonföreningar bildar ett regelbundet kristallgitter där varje jon omges av joner med motsatt laddning. Gittret gör ämnena hårda och ger höga smältpunkter, eftersom många bindningar måste brytas samtidigt.',
          'I fast form leder jonföreningar inte ström, men i smält form eller löst i vatten blir jonerna rörliga och leder elektricitet.',
        ],
      },
      {
        heading: '2. Kovalent bindning',
        paragraphs: [
          'I en kovalent bindning delar två atomer på ett eller flera elektronpar. Bindningen bildas vanligen mellan ickemetaller, som syre i O₂ eller kol och väte i metan.',
          'Antalet bindningar beror på hur många elektroner atomen behöver för att fylla sitt yttersta skal. Kol bildar fyra bindningar, väte en och syre två.',
          'En dubbelbindning innebär att två elektronpar delas och är starkare och kortare än en enkelbindning. Det påverkar molekylens form och reaktivitet.',
        ],
      },
      {
        heading: '3. Metallbindning',
        paragraphs: [
          'I metaller avger atomerna sina valenselektroner till ett gemensamt elektronmoln. Positiva metalljoner hålls samman av attraktionen till detta elektronmoln.',
          'Modellen förklarar varför metaller leder värme och elektricitet samt varför de är formbara. Elektronerna kan röra sig fritt och lagren kan glida utan att bindningarna bryts.',
          'Metallbindningens styrka varierar. Metaller med många delade elektroner har ofta högre smältpunkt, som järn och volfram.',
        ],
      },
      {
        heading: '4. Polaritet och intermolekylära krafter',
        paragraphs: [
          'I en polär kovalent bindning dras elektronerna närmare den atom som har högre elektronegativitet. Molekylen blir då en dipol med en positiv och en negativ ände, som vatten.',
          'Mellan molekyler verkar svagare krafter: van der Waals-krafter, dipol-dipolväxelverkan och vätebindningar. De förklarar varför vatten har hög kokpunkt och varför is flyter.',
          'Vätebindningar bildas när väte bundet till syre, kväve eller fluor attraheras av ett ensamt elektronpar hos en annan atom. De är avgörande för proteins struktur och DNA:s dubbelspiral.',
        ],
      },
    ],
    model: {
      title: 'Modell: bindningstyper',
      formula: 'metall + ickemetall → jonbindning        ickemetall + ickemetall → kovalent bindning',
      symbols: [
        { symbol: 'jonbindning', meaning: 'elektrostatisk attraktion mellan joner' },
        { symbol: 'kovalent bindning', meaning: 'delat elektronpar mellan atomer' },
        { symbol: 'elektronegativitet', meaning: 'mått på hur starkt en atom drar till sig elektroner' },
        { symbol: 'dipol', meaning: 'molekyl med positiv och negativ ände' },
      ],
      note: 'Bindningstyperna är idealtyper. Många ämnen har inslag av flera, och gränsen mellan polär kovalent bindning och jonbindning är flytande.',
    },
    process: {
      title: 'Avgör vilken bindningstyp ett ämne har',
      steps: [
        { label: '1. Identifiera atomerna', text: 'Bestäm vilka grundämnen som ingår och om de är metaller eller ickemetaller.' },
        { label: '2. Jämför elektronegativitet', text: 'Stor skillnad talar för jonbindning, liten skillnad för kovalent bindning.' },
        { label: '3. Bedöm strukturen', text: 'Ett kristallgitter av joner, ett metallgitter eller separata molekyler?' },
        { label: '4. Koppla till egenskaper', text: 'Använd bindningstypen för att förklara smältpunkt, löslighet och ledningsförmåga.' },
        { label: '5. Kontrollera', text: 'Jämför med kända ämnen och se om slutsatsen stämmer med deras egenskaper.' },
      ],
      note: 'Egenskaperna följer av strukturen. Att en jonförening leder ström i vatten beror på att jonerna då kan röra sig fritt.',
    },
    example: {
      title: 'Genomräknat exempel: varför salt löser sig i vatten',
      steps: [
        { label: '1. Utgå från ämnet', text: 'Natriumklorid består av Na⁺ och Cl⁻ i ett kristallgitter.' },
        { label: '2. Vattnets roll', text: 'Vattenmolekyler är dipoler och orienterar sig med rätt ände mot respektive jon.' },
        { label: '3. Bindningarna bryts', text: 'Jon-dipolbindningar ersätter en del av attraktionen i gittret och jonerna lossnar.' },
        { label: '4. Slutsats', text: 'Lösningen leder ström eftersom jonerna nu är rörliga, till skillnad från i fast salt.' },
      ],
    },
    misconceptions: [
      { myth: 'Kovalenta bindningar bildas mellan metaller.', correction: 'Kovalenta bindningar bildas vanligen mellan ickemetaller. Metaller binder oftast med metallbindning.' },
      { myth: 'Jonföreningar leder ström i fast form.', correction: 'I fast form sitter jonerna i gittret och kan inte röra sig. Ledning sker först i smält form eller i lösning.' },
      { myth: 'Vätebindningar är starkare än kovalenta bindningar.', correction: 'Vätebindningar är betydligt svagare. De är avgörande för struktur men bryts lättare än kovalenta bindningar.' },
      { myth: 'En molekyl med polära bindningar är alltid en dipol.', correction: 'Bindningarnas riktning spelar roll. Symmetriska molekyler, som koldioxid, kan vara opolära trots polära bindningar.' },
    ],
    exam: [
      'Kunna förklara jonbindning, kovalent bindning och metallbindning.',
      'Kunna koppla bindningstyp till smältpunkt och ledningsförmåga.',
      'Kunna avgöra om en bindning är polär.',
      'Kunna förklara vätebindningens betydelse för vatten.',
      'Kunna förklara varför salt löser sig i vatten.',
      'Kunna resonera om skillnaden mellan bindningar och intermolekylära krafter.',
    ],
    inquiry: 'Undersök hur socker och salt påverkar vattnets kokpunkt och förklara skillnaden med bindningstyper.',
    assessment:
      'Du visar att du kan området när du kan välja bindningstyp med motivering och använda den för att förklara ämnets egenskaper.',
  },

  'mol-och-stokiometri': {
    title: 'Mol, molmassa och stökiometri',
    summary:
      'Kapitlet förklarar mängdberäkningar i kemi: mol, molmassa, molförhållanden i reaktionsformler samt begränsande reaktant och utbyte.',
    concepts: ['mol', 'Avogadros tal', 'molmassa', 'molförhållande', 'utbyte'],
    intro: [
      'Kemiska reaktioner sker mellan atomer i bestämda förhållanden. För att kunna beräkna mängder behövs en enhet som räknar partiklar, och det är mol.',
      'Kapitlet bygger upp räkningen från molbegreppet till färdiga stökiometriska beräkningar med reaktionsformler.',
    ],
    parts: [
      {
        heading: '1. Mol och Avogadros tal',
        paragraphs: [
          'Ett mol är mängden som innehåller lika många partiklar som det finns atomer i 12 gram kol-12. Antalet är Avogadros tal, ungefär 6,022 · 10²³.',
          'Molbegreppet gör det möjligt att räkna partiklar i vägbara mängder. Ett mol av vilket ämne som helst innehåller samma antal partiklar, oavsett partiklarnas massa.',
          'Antalet partiklar beräknas som n · N_A, där n är antalet mol. Vid beräkning av molekyler måste man hålla reda på om man räknar atomer eller molekyler.',
        ],
      },
      {
        heading: '2. Molmassa',
        paragraphs: [
          'Molmassan M är massan av ett mol av ett ämne och anges i gram per mol. För ett grundämne är molmassan numeriskt lika med atommassan i periodiska systemet.',
          'För en förening summeras atomernas molmassor. Vatten, H₂O, har molmassan 2 · 1,0 + 16,0 = 18,0 g/mol.',
          'Sambandet m = n · M knyter samman massa, mängd och molmassa. Det är grunden för nästan alla mängdberäkningar i kemi.',
        ],
      },
      {
        heading: '3. Reaktionsformler och molförhållanden',
        paragraphs: [
          'En reaktionsformel visar vilka ämnen som reagerar och bildas, samt i vilka molförhållanden. Koefficienterna anger antalet mol av varje ämne.',
          'Formeln måste balanseras så att antalet atomer av varje slag är lika stort före och efter reaktionen. Det följer av massans bevarande.',
          'Molförhållandet läses ur koefficienterna. I 2 H₂ + O₂ → 2 H₂O reagerar 2 mol väte med 1 mol syre och bildar 2 mol vatten.',
        ],
      },
      {
        heading: '4. Begränsande reaktant och utbyte',
        paragraphs: [
          'När mängderna inte är exakt anpassade tar en reaktant slut först. Den kallas begränsande reaktant och bestämmer hur mycket produkt som kan bildas.',
          'Teoretiskt utbyte beräknas ur den begränsande reaktanten. I praktiken blir utbytet lägre på grund av sidoreaktioner, förluster och ofullständig reaktion.',
          'Utbytet anges i procent: verklig massa delat med teoretisk massa gånger 100. Ett utbyte över 100 procent visar att produkten är förorenad eller att beräkningen är fel.',
        ],
      },
    ],
    model: {
      title: 'Modell: mängdberäkning',
      formula: 'n = m / M        N = n · N_A        utbyte = m(verklig) / m(teoretisk) · 100 %',
      symbols: [
        { symbol: 'n', meaning: 'mängd i mol' },
        { symbol: 'm', meaning: 'massa i gram' },
        { symbol: 'M', meaning: 'molmassa i gram per mol' },
        { symbol: 'N_A', meaning: 'Avogadros tal, 6,022 · 10²³ partiklar per mol' },
      ],
      note: 'Håll enheterna åtskilda: massa i gram, mängd i mol, molmassa i g/mol. Enhetsfel är den vanligaste orsaken till fel svar.',
    },
    process: {
      title: 'Gör en stökiometrisk beräkning',
      steps: [
        { label: '1. Skriv reaktionsformeln', text: 'Balansera formeln så att antalet atomer stämmer.' },
        { label: '2. Beräkna mol', text: 'Gör om given massa till mol med n = m / M.' },
        { label: '3. Använd molförhållandet', text: 'Läs koefficienterna och beräkna mängden av det sökta ämnet.' },
        { label: '4. Gör om till massa', text: 'Multiplicera med molmassan för det sökta ämnet.' },
        { label: '5. Kontrollera', text: 'Jämför storleksordningen med utgångsmängden och kontrollera enheterna.' },
      ],
      note: 'Molförhållandet gäller bara för balanserade formler. En obalanserad formel ger fel mängder även om räkningen är korrekt.',
    },
    example: {
      title: 'Genomräknat exempel: vatten ur väte och syre',
      steps: [
        { label: '1. Formeln', text: '2 H₂ + O₂ → 2 H₂O.' },
        { label: '2. Given mängd', text: '4,0 g vätgas motsvarar n = 4,0 / 2,0 = 2,0 mol.' },
        { label: '3. Molförhållande', text: '2 mol H₂ ger 2 mol H₂O, alltså 2,0 mol vatten.' },
        { label: '4. Massa', text: 'm = 2,0 · 18,0 = 36 g vatten. Kontroll: massan är rimlig eftersom syre tillkommit.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett mol väger alltid 1 gram.', correction: 'Molmassan varierar mellan ämnen. Ett mol väte väger cirka 2 g, ett mol vatten cirka 18 g.' },
      { myth: 'Koefficienterna i en formel är massor.', correction: 'Koefficienterna anger molförhållanden, inte massor. Massorna beräknas med molmassorna.' },
      { myth: 'Den reaktant som väger mest är begränsande.', correction: 'Det är mängden i mol i förhållande till molförhållandet som avgör, inte massan.' },
      { myth: 'Utbytet kan bli 100 procent även med förluster.', correction: 'Förluster och sidoreaktioner sänker utbytet. Ett värde över 100 procent tyder på förorening eller räknefel.' },
    ],
    exam: [
      'Kunna förklara vad ett mol är.',
      'Kunna beräkna molmassa för en förening.',
      'Kunna omvandla mellan massa och mol.',
      'Kunna balansera en enkel reaktionsformel.',
      'Kunna använda molförhållanden i beräkningar.',
      'Kunna identifiera begränsande reaktant och beräkna utbyte.',
    ],
    inquiry: 'Väg en metalspik, lös upp den i syra och jämför mängden bildad gas med en teoretisk beräkning.',
    assessment:
      'Du visar att du kan området när du kan gå från massa till mol, använda molförhållandet och kontrollera resultatet med enheter och rimlighet.',
  },

  'losningar-och-koncentration': {
    title: 'Lösningar, koncentration och spädning',
    summary:
      'Kapitlet behandlar löslighet, mättnad, koncentration i mol per liter och hur en lösning späds utan att mängden löst ämne ändras.',
    concepts: ['lösning', 'löslighet', 'molaritet', 'spädning', 'mättnad'],
    intro: [
      'De flesta kemiska reaktioner sker i lösning. För att veta hur mycket som reagerar måste koncentrationen vara känd.',
      'Kapitlet bygger upp begreppet koncentration och visar hur spädning och blandning kan beräknas.',
    ],
    parts: [
      {
        heading: '1. Löslighet och mättnad',
        paragraphs: [
          'En lösning består av löst ämne och lösningsmedel. Vatten är det vanligaste lösningsmedlet och kallas då polärt lösningsmedel.',
          'Lösligheten anger hur mycket av ett ämne som kan lösas i en viss mängd lösningsmedel vid en given temperatur. När ingen mer substans kan lösas är lösningen mättad.',
          'Lösligheten påverkas av temperatur och av ämnets polaritet. Polära ämnen löser sig väl i vatten, medan opolära ämnen löser sig bättre i opolära lösningsmedel.',
        ],
      },
      {
        heading: '2. Koncentration och molaritet',
        paragraphs: [
          'Koncentrationen anger mängden löst ämne per volym lösning. Molaritet, c, anges i mol per kubikdecimeter, vilket är samma som mol per liter.',
          'Koncentrationen beräknas som c = n / V. Volymen ska vara lösningens totala volym, inte lösningsmedlets volym.',
          'En lösning med hög koncentration kallas koncentrerad, en med låg kallas utspädd. Koncentrationen ändras inte av att lösningen delas upp i mindre portioner.',
        ],
      },
      {
        heading: '3. Spädning och blandning',
        paragraphs: [
          'Vid spädning tillförs lösningsmedel. Mängden löst ämne är oförändrad, vilket ger sambandet c₁V₁ = c₂V₂.',
          'Sambandet gäller när två lösningar av samma ämne blandas eller när en lösning späds med rent lösningsmedel. Vid blandning av olika ämnen måste mängderna beräknas var för sig.',
          'Volymen är inte alltid additiv. När två lösningar blandas kan volymen bli något mindre än summan, vilket måste beaktas vid noggranna beräkningar.',
        ],
      },
      {
        heading: '4. Andra koncentrationsmått',
        paragraphs: [
          'Massprocent anger massan löst ämne i procent av lösningens massa. Det används ofta i vardagliga sammanhang, som sockerlag eller saltlösning.',
          'Miljontalsdelen, ppm, används för mycket små halter, till exempel föroreningar i vatten eller luft. 1 ppm motsvarar 1 mg per kilogram.',
          'Vid jämförelse av halter måste måttet anges. En halt i massprocent och en i molaritet beskriver olika saker och kan inte jämföras direkt.',
        ],
      },
    ],
    model: {
      title: 'Modell: koncentration och spädning',
      formula: 'c = n / V        c₁V₁ = c₂V₂',
      symbols: [
        { symbol: 'c', meaning: 'koncentration i mol per liter' },
        { symbol: 'n', meaning: 'mängd löst ämne i mol' },
        { symbol: 'V', meaning: 'lösningens volym i liter' },
        { symbol: 'ppm', meaning: 'miljondelar, används vid mycket små halter' },
      ],
      note: 'Vid spädning är mängden löst ämne konstant. Det är därför c₁V₁ = c₂V₂ gäller, inte att koncentrationen är konstant.',
    },
    process: {
      title: 'Bered en lösning med känd koncentration',
      steps: [
        { label: '1. Bestäm volymen', text: 'Mät upp den volym lösning som ska beredas.' },
        { label: '2. Beräkna mängden', text: 'Använd n = c · V för att få mängden löst ämne i mol.' },
        { label: '3. Väg upp', text: 'Gör om mol till massa med molmassan och väg upp ämnet.' },
        { label: '4. Lös upp och fyll upp', text: 'Lös upp ämnet i mindre volym vatten och fyll sedan upp till märket.' },
        { label: '5. Kontrollera', text: 'Blanda väl och kontrollera att koncentration och volym stämmer med beräkningen.' },
      ],
      note: 'Fyll alltid upp till volymen efter att ämnet lösts. Annars blir volymen fel och koncentrationen för låg.',
    },
    example: {
      title: 'Genomräknat exempel: spädning',
      steps: [
        { label: '1. Utgå från lösningen', text: '50,0 ml av en 0,20 mol/dm³ lösning späds till 250 ml.' },
        { label: '2. Sambandet', text: 'c₁V₁ = c₂V₂, med V i samma enhet på båda sidor.' },
        { label: '3. Beräkna', text: 'c₂ = 0,20 · 50,0 / 250 = 0,040 mol/dm³.' },
        { label: '4. Kontroll', text: 'Volymen blev fem gånger större, så koncentrationen blir en femtedel. Det stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Koncentrationen ökar när en lösning späds.', correction: 'Spädning ökar volymen men behåller mängden löst ämne. Koncentrationen minskar därför.' },
      { myth: 'Volymen lösningsmedel är samma som lösningens volym.', correction: 'Volymen ska mätas på den färdiga lösningen. Lösta ämnen kan ändra volymen något.' },
      { myth: 'Molaritet och massprocent är samma mått.', correction: 'Molaritet anger mol per liter lösning, massprocent anger massa i procent av lösningens massa.' },
      { myth: 'Man kan späda hur mycket som helst utan att lösligheten påverkas.', correction: 'Spädning ökar mängden lösningsmedel, men lösligheten begränsar hur mycket som kan lösas vid en given temperatur.' },
    ],
    exam: [
      'Kunna förklara löslighet och mättnad.',
      'Kunna beräkna koncentration i mol per liter.',
      'Kunna omvandla mellan massa, mol och volym.',
      'Kunna använda spädningsformeln.',
      'Kunna skilja på molaritet och massprocent.',
      'Kunna bedöma rimligheten i en beredd lösning.',
    ],
    inquiry: 'Bered en saltlösning med känd koncentration och kontrollera den genom att väga och mäta volymen.',
    assessment:
      'Du visar att du kan området när du kan beräkna koncentration, späda en lösning och kontrollera resultatet med enheter och rimlighet.',
  },

  'syror-och-baser': {
    title: 'Syror, baser och pH',
    summary:
      'Kapitlet behandlar protolys, starka och svaga syror, pH-skalan, neutralisation och titrering samt buffertars funktion.',
    concepts: ['syra', 'bas', 'protolys', 'pH', 'buffert'],
    intro: [
      'Syror och baser möter vi i mat, rengöring och kroppen. Deras egenskaper förklaras av hur de avger eller tar upp vätejoner.',
      'Kapitlet bygger upp pH-begreppet och visar hur syra-basreaktioner kan beräknas och mätas.',
    ],
    parts: [
      {
        heading: '1. Protolys och syra-baspar',
        paragraphs: [
          'En syra är ett ämne som avger en vätejon, H⁺, till en annan partikel. En bas tar upp en vätejon. Reaktionen kallas protolys.',
          'När en syra avger en vätejon bildas dess korresponderande bas. Tillsammans utgör de ett syra-baspar, till exempel ättiksyra och acetatjon.',
          'Vatten kan både avge och ta upp vätejoner och fungerar därför både som syra och bas. Det kallas amfotärt.',
        ],
      },
      {
        heading: '2. Starka och svaga syror',
        paragraphs: [
          'En stark syra avger nästan alla sina vätejoner i vatten. Saltsyra och salpetersyra är starka syror och protolyseras fullständigt.',
          'En svag syra protolyseras bara delvis, vilket ger en jämvikt mellan syran och dess korresponderande bas. Ättiksyra är ett typiskt exempel.',
          'Skillnaden förklarar varför två lösningar med samma koncentration kan ha olika pH: den starka syran ger fler fria vätejoner.',
        ],
      },
      {
        heading: '3. pH-skalan',
        paragraphs: [
          'pH definieras som den negativa tiologaritmen av vätejonkoncentrationen: pH = −log[H⁺]. Skalan är logaritmisk, så en ändring på en enhet motsvarar tio gånger ändrad koncentration.',
          'Vid 25 grader är pH 7 neutralt, eftersom [H⁺] då är 10⁻⁷ mol/dm³. Lägre pH betyder sur lösning och högre pH betyder basisk lösning.',
          'pH mäts med pH-meter eller indikatorpapper. Indikatorer byter färg inom ett visst intervall och ger en ungefärlig bild, medan pH-metern ger ett numeriskt värde.',
        ],
      },
      {
        heading: '4. Neutralisation, titrering och buffert',
        paragraphs: [
          'Vid neutralisation reagerar en syra med en bas och bildar salt och vatten. Reaktionen kan skrivas som H⁺ + OH⁻ → H₂O.',
          'Vid titrering tillsätts en lösning med känd koncentration till en lösning med okänd koncentration tills ekvivalenspunkten nås. Volymen som gått åt används för att beräkna koncentrationen.',
          'En buffert består av en svag syra och dess korresponderande bas. Den motverkar stora pH-förändringar när syra eller bas tillförs, vilket är viktigt i blodet och i många laboratorielösningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: pH och neutralisation',
      formula: 'pH = −log[H⁺]        [H⁺] = 10^(−pH)        H⁺ + OH⁻ → H₂O',
      symbols: [
        { symbol: 'pH', meaning: 'mått på vätejonkoncentrationen' },
        { symbol: '[H⁺]', meaning: 'koncentration av vätejoner i mol/dm³' },
        { symbol: 'OH⁻', meaning: 'hydroxidjon, basens aktiva partikel' },
        { symbol: 'ekvivalenspunkt', meaning: 'den punkt där syra och bas reagerat i rätt molförhållande' },
      ],
      note: 'pH-skalan är logaritmisk. Sänks pH från 4 till 3 har vätejonkoncentrationen ökat tio gånger, inte dubbelt.',
    },
    process: {
      title: 'Beräkna pH eller koncentration',
      steps: [
        { label: '1. Bestäm syrans styrka', text: 'Avgör om syran är stark och protolyseras fullständigt eller svag med jämvikt.' },
        { label: '2. Beräkna [H⁺]', text: 'För stark syra med en vätejon per molekyl är [H⁺] lika med syrans koncentration.' },
        { label: '3. Beräkna pH', text: 'Använd pH = −log[H⁺] och kontrollera att värdet ligger inom skalan 0–14.' },
        { label: '4. Vid titrering', text: 'Beräkna mängden syra och bas vid ekvivalenspunkten med molförhållandet.' },
        { label: '5. Kontrollera', text: 'Jämför med indikator eller pH-meter och bedöm om resultatet är rimligt.' },
      ],
      note: 'Vid titrering måste molförhållandet mellan syra och bas beaktas. Svavelsyra kan avge två vätejoner och kräver då dubbelt så mycket bas.',
    },
    example: {
      title: 'Genomräknat exempel: pH i saltsyra',
      steps: [
        { label: '1. Utgå från lösningen', text: 'En saltsyralösning har koncentrationen 0,010 mol/dm³.' },
        { label: '2. Vätejonkoncentration', text: 'Saltsyra är stark och avger en vätejon per molekyl, så [H⁺] = 0,010 mol/dm³.' },
        { label: '3. Beräkna pH', text: 'pH = −log(0,010) = 2,0.' },
        { label: '4. Kontroll', text: 'pH 2 är surt och rimligt för en utspädd stark syra.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla syror är starka och farliga.', correction: 'Svaga syror som ättiksyra protolyseras bara delvis. Styrkan beror på hur stor andel som avger vätejoner, inte på koncentrationen.' },
      { myth: 'pH 5 är dubbelt så surt som pH 6.', correction: 'Skalan är logaritmisk. pH 5 motsvarar tio gånger högre vätejonkoncentration än pH 6.' },
      { myth: 'Neutralisation ger alltid en neutral lösning.', correction: 'Vid ekvivalenspunkten har syra och bas reagerat, men saltet kan vara surt eller basiskt. pH beror på saltets egenskaper.' },
      { myth: 'En buffert gör lösningen neutral.', correction: 'En buffert håller pH stabilt kring ett visst värde. Det behöver inte vara 7.' },
    ],
    exam: [
      'Kunna förklara protolys och syra-baspar.',
      'Kunna skilja på starka och svaga syror.',
      'Kunna beräkna pH ur vätejonkoncentration.',
      'Kunna beräkna koncentration ur pH.',
      'Kunna beskriva neutralisation och titrering.',
      'Kunna förklara vad en buffert är och varför den behövs.',
    ],
    inquiry: 'Titrering av ättiksyra med natriumhydroxid: mät volymen vid ekvivalenspunkten och beräkna koncentrationen.',
    assessment:
      'Du visar att du kan området när du kan beräkna pH, förklara skillnaden mellan stark och svag syra och tolka en titrering.',
  },

  'redox-och-elektrokemi': {
    title: 'Redox och elektrokemi',
    summary:
      'Kapitlet behandlar oxidation och reduktion, oxidationstal, galvaniska celler, elektrolys och korrosion.',
    concepts: ['oxidation', 'reduktion', 'oxidationstal', 'galvanisk cell', 'elektrolys'],
    intro: [
      'Redoxreaktioner är reaktioner där elektroner överförs mellan ämnen. De driver batterier, rostskydd och många industriella processer.',
      'Kapitlet visar hur elektronöverföring kan identifieras och hur den kan användas för att producera elektrisk energi.',
    ],
    parts: [
      {
        heading: '1. Oxidation och reduktion',
        paragraphs: [
          'Oxidation innebär att ett ämne förlorar elektroner. Reduktion innebär att ett ämne tar upp elektroner. De sker alltid samtidigt, eftersom elektronerna måste ta vägen någonstans.',
          'Det ämne som oxideras är reduktionsmedel, eftersom det ger bort elektroner till ett annat ämne. Det ämne som reduceras är oxidationsmedel.',
          'Minnesregeln är att oxidation är förlust av elektroner och reduktion är upptag av elektroner. Laddningen ändras men antalet elektroner i systemet är konstant.',
        ],
      },
      {
        heading: '2. Oxidationstal',
        paragraphs: [
          'Oxidationstal anger hur många elektroner en atom har vunnit eller förlorat i en förening. Fria grundämnen har oxidationstalet noll.',
          'Väte har vanligen +I och syre −II, med undantag för hydrider och peroxider. Summan av oxidationstalen i en neutral förening är noll.',
          'Genom att jämföra oxidationstal före och efter en reaktion kan man avgöra vilket ämne som oxideras och vilket som reduceras.',
        ],
      },
      {
        heading: '3. Galvaniska celler',
        paragraphs: [
          'I en galvanisk cell sker oxidation vid anoden och reduktion vid katoden. Elektronerna leds genom en yttre krets och kan driva en lampa eller motor.',
          'En saltbrygga eller membran håller laddningarna i balans. Utan den skulle laddningsuppdelningen snabbt stoppa reaktionen.',
          'Cellspänningen beror på skillnaden i elektrokemisk potential mellan metallerna. Ju större skillnad, desto högre spänning.',
        ],
      },
      {
        heading: '4. Elektrolys och korrosion',
        paragraphs: [
          'Vid elektrolys tillförs elektrisk energi för att driva en reaktion som inte sker spontant. Det används för att framställa metaller och för att ytbehandla material.',
          'Korrosion är en redoxreaktion där metall oxideras av syre och vatten. Järn rostar när det utsätts för fukt och syre.',
          'Korrosion kan minskas med ytbehandling, legeringar eller katodiskt skydd, där en mer reaktiv metall offras i stället för den skyddade konstruktionen.',
        ],
      },
    ],
    model: {
      title: 'Modell: redox',
      formula: 'oxidation: elektroner avges        reduktion: elektroner tas upp        cellspänning = E(katod) − E(anod)',
      symbols: [
        { symbol: 'anod', meaning: 'elektrod där oxidation sker' },
        { symbol: 'katod', meaning: 'elektrod där reduktion sker' },
        { symbol: 'oxidationstal', meaning: 'tänkt laddning hos en atom i en förening' },
        { symbol: 'elektrolys', meaning: 'reaktion som drivs med tillförd elektrisk energi' },
      ],
      note: 'Anod och katod blandas lätt ihop. Vid en galvanisk cell oxideras anoden, och det är där elektronerna lämnar cellen.',
    },
    process: {
      title: 'Analysera en redoxreaktion',
      steps: [
        { label: '1. Skriv reaktionen', text: 'Utgå från den balanserade reaktionsformeln.' },
        { label: '2. Bestäm oxidationstal', text: 'Räkna ut oxidationstalen före och efter reaktionen.' },
        { label: '3. Identifiera förändringen', text: 'Stigande oxidationstal betyder oxidation, sjunkande betyder reduktion.' },
        { label: '4. Fördela elektroner', text: 'Kontrollera att antalet avgivna och upptagna elektroner är lika.' },
        { label: '5. Beskriv tillämpningen', text: 'Koppla reaktionen till cell, elektrolys eller korrosion.' },
      ],
      note: 'En redoxreaktion kan delas upp i två halvreaktioner. Det gör det lättare att balansera och att beräkna cellspänning.',
    },
    example: {
      title: 'Genomräknat exempel: zink och kopparjon',
      steps: [
        { label: '1. Reaktionen', text: 'Zn + Cu²⁺ → Zn²⁺ + Cu.' },
        { label: '2. Oxidationstal', text: 'Zn går från 0 till +II och Cu från +II till 0.' },
        { label: '3. Tolkning', text: 'Zink oxideras och är reduktionsmedel. Kopparjonen reduceras och är oxidationsmedel.' },
        { label: '4. Cellen', text: 'Zink är anod och koppar katod. Elektronerna går från zink till koppar genom den yttre kretsen.' },
      ],
    },
    misconceptions: [
      { myth: 'Oxidation innebär alltid att syre ingår.', correction: 'Oxidation betyder förlust av elektroner. Syre är ofta inblandat men inte nödvändigt.' },
      { myth: 'Anoden är alltid positiv.', correction: 'I en galvanisk cell är anoden negativ, eftersom oxidation sker där. Vid elektrolys är förhållandet det omvända.' },
      { myth: 'Rost beror bara på vatten.', correction: 'Rost kräver både syre och vatten, och salt påskyndar processen genom att öka ledningsförmågan.' },
      { myth: 'Elektrolys sker spontant.', correction: 'Elektrolys kräver tillförd energi. Utan spänning sker ingen reaktion i den riktningen.' },
    ],
    exam: [
      'Kunna förklara oxidation och reduktion.',
      'Kunna bestämma oxidationstal i en förening.',
      'Kunna identifiera oxidations- och reduktionsmedel.',
      'Kunna beskriva en galvanisk cells uppbyggnad.',
      'Kunna förklara elektrolys med exempel.',
      'Kunna resonera om korrosion och skyddsmetoder.',
    ],
    inquiry: 'Bygg en enkel galvanisk cell med två metaller och mät cellspänningen mellan olika kombinationer.',
    assessment:
      'Du visar att du kan området när du kan följa elektronöverföringen i en reaktion och förklara hur den kan användas eller motverkas.',
  },

  'reaktionshastighet-och-energi': {
    title: 'Reaktionshastighet, energi och jämvikt',
    summary:
      'Kapitlet förklarar varför reaktioner går olika fort, hur energi frigörs eller binds och hur kemisk jämvikt kan förskjutas.',
    concepts: ['kollisionsteori', 'aktiveringsenergi', 'katalys', 'entalpi', 'jämvikt'],
    intro: [
      'Kemiska reaktioner sker med olika hastighet och kräver olika mycket energi. Vissa reaktioner går nästan omedelbart, andra tar år.',
      'Kapitlet knyter samman reaktionshastighet, energiförändring och jämvikt, vilket behövs för att förstå både industriella processer och biologiska system.',
    ],
    parts: [
      {
        heading: '1. Kollisionsteori och reaktionshastighet',
        paragraphs: [
          'För att en reaktion ska ske måste partiklarna kollidera med tillräcklig energi och i rätt riktning. Detta beskrivs av kollisionsteorin.',
          'Hastigheten ökar när koncentrationen ökar, temperaturen höjs eller kontaktytan blir större. Fler partiklar och högre rörelseenergi ger fler effektiva kollisioner.',
          'Hastigheten kan följas genom att mäta hur en produkt bildas eller en reaktant förbrukas över tid. Enheten blir koncentration per tidsenhet.',
        ],
      },
      {
        heading: '2. Aktiveringsenergi och entalpi',
        paragraphs: [
          'Aktiveringsenergin är den energi som krävs för att starta en reaktion. Är den hög går reaktionen långsamt vid rumstemperatur.',
          'Energin som frigörs eller binds vid en reaktion kallas entalpiändring. Exoterma reaktioner avger energi till omgivningen, endoterma tar upp energi.',
          'Aktiveringsenergin påverkar hastigheten, medan entalpiändringen avgör om reaktionen är energimässigt gynnsam. De två storheterna får inte blandas ihop.',
        ],
      },
      {
        heading: '3. Katalys',
        paragraphs: [
          'En katalysator sänker aktiveringsenergin och gör att reaktionen går fortare, utan att själv förbrukas.',
          'Katalysatorn påverkar inte reaktionens energibalans, bara vägen dit. Slutprodukterna och entalpiändringen är desamma.',
          'Enzymer är biologiska katalysatorer. De är ofta mycket specifika och arbetar vid kroppens temperatur, vilket gör att reaktioner kan ske tillräckligt snabbt i levande celler.',
        ],
      },
      {
        heading: '4. Kemisk jämvikt',
        paragraphs: [
          'Vid jämvikt sker den framåtgående och bakåtgående reaktionen lika fort. Koncentrationerna är då konstanta men inte nödvändigtvis lika.',
          'Jämvikten kan förskjutas genom att ändra koncentration, temperatur eller tryck. Enligt Le Chateliers princip motverkar systemet förändringen.',
          'Katalysator påskyndar båda riktningarna lika mycket och ändrar därför inte jämviktsläget, bara tiden det tar att nå det.',
        ],
      },
    ],
    model: {
      title: 'Modell: jämvikt och energiprofil',
      formula: 'reaktanter ⇌ produkter        ΔH = H(produkter) − H(reaktanter)',
      symbols: [
        { symbol: '⇌', meaning: 'reversibel reaktion med jämvikt' },
        { symbol: 'ΔH', meaning: 'entalpiändring, negativ vid exoterm reaktion' },
        { symbol: 'aktiveringsenergi', meaning: 'energi som krävs för att starta reaktionen' },
        { symbol: 'katalysator', meaning: 'ämne som sänker aktiveringsenergin' },
      ],
      note: 'En negativ entalpi betyder att energi frigörs. Det säger inget om hur snabbt reaktionen sker.',
    },
    process: {
      title: 'Bedöm en reaktions förlopp',
      steps: [
        { label: '1. Bestäm reaktionstyp', text: 'Är reaktionen exoterm eller endoterm, det vill säga frigörs eller binds energi?' },
        { label: '2. Bedöm aktiveringsenergin', text: 'Hög aktiveringsenergi ger långsam reaktion vid given temperatur.' },
        { label: '3. Identifiera påverkbara faktorer', text: 'Koncentration, temperatur, yta och eventuell katalysator.' },
        { label: '4. Analysera jämvikten', text: 'Avgör om reaktionen är reversibel och hur en förändring påverkar läget.' },
        { label: '5. Slutsats', text: 'Förklara både hastighet och utbyte, och skilj på de två begreppen.' },
      ],
      note: 'Hastighet och utbyte är olika saker. En katalysator ökar hastigheten men ändrar inte det möjliga utbytet vid jämvikt.',
    },
    example: {
      title: 'Genomräknat exempel: temperatur och hastighet',
      steps: [
        { label: '1. Utgå från försöket', text: 'En tablett löses i vatten. Vid 20 grader tar det 60 sekunder, vid 40 grader 20 sekunder.' },
        { label: '2. Förklara', text: 'Högre temperatur ger högre rörelseenergi och fler kollisioner med tillräcklig energi.' },
        { label: '3. Beräkna skillnaden', text: 'Tiden minskade till en tredjedel, alltså gick reaktionen tre gånger fortare.' },
        { label: '4. Kontroll', text: 'Resultatet är rimligt eftersom reaktionshastigheten normalt ökar kraftigt med temperaturen.' },
      ],
    },
    misconceptions: [
      { myth: 'En katalysator ökar utbytet.', correction: 'Katalysatorn sänker aktiveringsenergin och påskyndar reaktionen, men ändrar inte jämviktsläget.' },
      { myth: 'En exoterm reaktion behöver ingen aktiveringsenergi.', correction: 'Även exoterma reaktioner behöver energi för att komma igång, till exempel antändning av papper.' },
      { myth: 'Vid jämvikt har reaktionen stannat.', correction: 'Båda reaktionerna pågår fortfarande, men med samma hastighet. Koncentrationerna är konstanta.' },
      { myth: 'Högre temperatur gör alltid att utbytet ökar.', correction: 'Temperaturen påverkar hastigheten och kan förskjuta jämvikten. För exoterma reaktioner kan högre temperatur minska utbytet.' },
    ],
    exam: [
      'Kunna förklara kollisionsteorin.',
      'Kunna redogöra för vad som påverkar reaktionshastigheten.',
      'Kunna skilja på aktiveringsenergi och entalpiändring.',
      'Kunna förklara hur en katalysator verkar.',
      'Kunna beskriva kemisk jämvikt.',
      'Kunna tillämpa Le Chateliers princip på en förändring.',
    ],
    inquiry: 'Undersök hur temperaturen påverkar hastigheten för en reaktion mellan ättika och bikarbonat.',
    assessment:
      'Du visar att du kan området när du kan förklara både varför en reaktion går fort och hur långt den kan gå.',
  },

  'organisk-kemi': {
    title: 'Organisk kemi och material',
    summary:
      'Kapitlet behandlar kolväten, funktionella grupper, polymerer och förbränning, samt hur val av material påverkar miljön.',
    concepts: ['kolväte', 'funktionell grupp', 'polymer', 'isomer', 'förbränning'],
    intro: [
      'Organisk kemi handlar om föreningar av kol. Kol kan binda till sig självt i kedjor och ringar, vilket ger ett enormt antal möjliga molekyler.',
      'Kapitlet går från enkla kolväten till funktionella grupper och polymerer, och avslutar med förbränning och materialval ur miljösynpunkt.',
    ],
    parts: [
      {
        heading: '1. Kolväten',
        paragraphs: [
          'Kolväten består endast av kol och väte. Alkaner har enkelbindningar, alkener har en dubbelbindning och alkyner en trippelbindning.',
          'Alkaner är relativt reaktionströg och används som bränslen. Alkener är mer reaktiva och används vid framställning av plast.',
          'Isomerer är molekyler med samma summaformel men olika struktur. De kan ha olika egenskaper, som kokpunkt och reaktivitet, trots att de har samma atomslag.',
        ],
      },
      {
        heading: '2. Funktionella grupper',
        paragraphs: [
          'En funktionell grupp är en atomgrupp som ger molekylen bestämda egenskaper. Alkoholer innehåller en hydroxylgrupp, OH, och är polära.',
          'Karboxylsyror innehåller gruppen COOH och avger vätejoner, vilket gör dem sura. Estrar bildas när en karboxylsyra reagerar med en alkohol och ger ofta fruktiga dofter.',
          'Aminer innehåller kväve och fungerar som baser. Genom att känna igen den funktionella gruppen kan man förutsäga mycket av molekylens egenskaper.',
        ],
      },
      {
        heading: '3. Polymerer',
        paragraphs: [
          'En polymer är en stor molekyl som byggts upp av många mindre enheter, monomerer. Polyeten bildas genom att etennolekyler kopplas samman.',
          'Vid additionpolymerisation adderas monomerer utan att något spjälkas bort. Vid kondensationspolymerisation bildas en liten molekyl, ofta vatten, vid varje koppling.',
          'Polymerens egenskaper beror på kedjelängd, förgrening och bindningar mellan kedjorna. Det förklarar skillnaden mellan mjuk plast och hård plast.',
        ],
      },
      {
        heading: '4. Förbränning och hållbarhet',
        paragraphs: [
          'Vid fullständig förbränning av ett kolväte bildas koldioxid och vatten. Reaktionen är exoterm och används för energi.',
          'Vid ofullständig förbränning bildas kolmonoxid och sot. Kolmonoxid är giftig eftersom den binder till hemoglobin och hindrar syretransporten.',
          'Val av material påverkar miljön genom utsläpp, resursanvändning och nedbrytbarhet. Återvinning och biobaserade råvaror minskar belastningen men löser inte alla problem.',
        ],
      },
    ],
    model: {
      title: 'Modell: förbränning av metan',
      formula: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O        ofullständig: 2 CH₄ + 3 O₂ → 2 CO + 4 H₂O',
      symbols: [
        { symbol: 'CH₄', meaning: 'metan, det enklaste kolvätet' },
        { symbol: 'CO₂', meaning: 'koldioxid, bildas vid fullständig förbränning' },
        { symbol: 'CO', meaning: 'kolmonoxid, giftig gas vid ofullständig förbränning' },
        { symbol: 'polymer', meaning: 'stor molekyl uppbyggd av monomerer' },
      ],
      note: 'Balansera alltid förbränningsformler med avseende på kol, väte och syre. Ofullständig förbränning ger mindre energi och farligare avgaser.',
    },
    process: {
      title: 'Identifiera och bedöm en organisk förening',
      steps: [
        { label: '1. Läs strukturformeln', text: 'Identifiera kolkedjan och vilka funktionella grupper som finns.' },
        { label: '2. Bestäm ämnesklass', text: 'Alkan, alken, alkohol, karboxylsyra, ester eller amin?' },
        { label: '3. Förutsäg egenskaper', text: 'Polaritet, löslighet, surhet och reaktivitet följer av grupperna.' },
        { label: '4. Skriv reaktionen', text: 'Balansera förbränning eller kondensation och kontrollera atomantalet.' },
        { label: '5. Bedöm miljöpåverkan', text: 'Vilka utsläpp och vilken nedbrytbarhet har ämnet eller materialet?' },
      ],
      note: 'Samma summaformel kan ge olika strukturer och därmed olika egenskaper. Strukturen måste alltid anges.',
    },
    example: {
      title: 'Genomräknat exempel: fullständig förbränning av etanol',
      steps: [
        { label: '1. Formeln', text: 'Etanol är C₂H₅OH, summaformel C₂H₆O.' },
        { label: '2. Ställ upp reaktionen', text: 'C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O.' },
        { label: '3. Kontrollera atomerna', text: 'Kol: 2 = 2. Väte: 6 = 6. Syre: 1 + 6 = 4 + 3 = 7. Formeln är balanserad.' },
        { label: '4. Tolkning', text: '1 mol etanol ger 2 mol koldioxid. Det används vid beräkning av utsläpp.' },
      ],
    },
    misconceptions: [
      { myth: 'Organisk kemi handlar bara om levande organismer.', correction: 'Organisk kemi omfattar alla kolföreningar, även plaster och bränslen som framställs industriellt.' },
      { myth: 'Alla kolväten är lika reaktiva.', correction: 'Alkaner är relativt stabila, medan alkener och alkyner är betydligt mer reaktiva på grund av dubbel- och trippelbindningar.' },
      { myth: 'Ofullständig förbränning ger mer energi.', correction: 'Ofullständig förbränning frigör mindre energi och bildar dessutom giftig kolmonoxid och sot.' },
      { myth: 'All plast är nedbrytbar i naturen.', correction: 'Nedbrytbarheten varierar stort mellan olika polymerer. Många vanliga plaster är mycket långlivade.' },
    ],
    exam: [
      'Kunna skilja på alkaner, alkener och alkyner.',
      'Kunna känna igen vanliga funktionella grupper.',
      'Kunna förklara vad en isomer är.',
      'Kunna beskriva hur en polymer bildas.',
      'Kunna balansera en förbränningsreaktion.',
      'Kunna resonera om materialval och miljöpåverkan.',
    ],
    inquiry: 'Jämför nedbrytbarheten hos olika material och resonera om vad som avgör hur länge de stannar i naturen.',
    assessment:
      'Du visar att du kan området när du kan identifiera ämnesklass, förutsäga egenskaper och bedöma reaktioner och material ur både kemisk och miljömässig synvinkel.',
  },
};

export const kemi1Chapters = Object.entries(kemi1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
