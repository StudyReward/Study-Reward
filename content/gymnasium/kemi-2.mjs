// Kemi – nivå 2 (Gy25) med färdigskrivna kapitel.
//
// Kapitel 1 behandlar organisk kemi och reaktionsmekanismer. Därefter följer
// syra-basjämvikter, löslighetsprodukter, redoxpotentialer, termodynamik,
// kinetik och analytisk kemi.

export const kemi2 = {
  'organisk-kemi-och-mekanismer': {
    title: 'Organisk kemi och reaktionsmekanismer',
    summary:
      'Kapitlet behandlar funktionella grupper, isomeri och stereokemi samt de viktigaste reaktionstyperna: substitution, elimination, addition och kondensation.',
    concepts: ['funktionell grupp', 'isomeri', 'stereokemi', 'substitution', 'elimination'],
    intro: [
      'Organisk kemi handlar om kolföreningar och deras reaktioner. Kol bildar stabila kedjor och ringar, vilket ger miljontals möjliga molekyler.',
      'Kapitlet går från struktur och isomeri till reaktionsmekanismer, det vill säga de stegvisa förlopp som förklarar hur produkter bildas.',
      'Målet är att du ska kunna avgöra vilken reaktionstyp som är möjlig och varför en viss produkt dominerar.',
    ],
    parts: [
      {
        heading: '1. Funktionella grupper och reaktivitet',
        paragraphs: [
          'En funktionell grupp är en atomgrupp som ger molekylen bestämda kemiska egenskaper. Hydroxylgruppen ger alkoholer, karboxylgruppen ger syror och aminogruppen ger baser.',
          'Gruppens polaritet påverkar löslighet och reaktivitet. Polära grupper ger vätebindningar och högre kokpunkt, medan opolära kolvätekedjor ger fettlöslighet.',
          'Samma funktionella grupp reagerar på liknande sätt i olika molekyler. Därför kan reaktionstyper beskrivas generellt i stället för från fall till fall.',
        ],
      },
      {
        heading: '2. Isomeri och stereokemi',
        paragraphs: [
          'Strukturisomerer har samma summaformel men olika koppling mellan atomerna, som etanol och dimetyleter. De har olika kemiska och fysikaliska egenskaper.',
          'Cis-trans-isomeri uppstår kring en dubbelbindning eller i en ring, där gruppernas placering på samma eller motsatt sida ger olika molekyler.',
          'Vid ett kiralt kol binder fyra olika grupper. Då finns två spegelbildsisomerer, enantiomerer, som har samma fysikaliska egenskaper men kan bete sig olika i biologiska system.',
        ],
      },
      {
        heading: '3. Substitutionsreaktioner',
        paragraphs: [
          'Vid substitution byts en atom eller grupp ut mot en annan. Ett exempel är när hydroxidjon ersätter bromid i brometan och etanol bildas.',
          'Reaktionen kan ske i ett steg, där nukleofilen attackerar samtidigt som lämnande grupp avgår, eller i två steg via en karbokatjon.',
          'Vilken väg som dominerar beror på substratets struktur, nukleofilens styrka och lösningsmedlets egenskaper. Primära kol reagerar oftast i ett steg.',
        ],
      },
      {
        heading: '4. Elimination och addition',
        paragraphs: [
          'Vid elimination avlägsnas en lämnande grupp och ett väte från angränsande kol, vilket ger en dubbelbindning. Reaktionen konkurrerar ofta med substitution.',
          'Vid addition adderas atomer till en dubbel- eller trippelbindning. Eten kan reagera med brom och ge dibrometan, vilket syns som att bromvattnet avfärgas.',
          'Vid addition till en asymmetrisk alken kan två produkter bildas. Vilken som dominerar styrs av hur stabil den mellanliggande karbokatjonen är.',
        ],
      },
      {
        heading: '5. Kondensation och hydrolys',
        paragraphs: [
          'Vid kondensation kopplas två molekyler samman och en liten molekyl, oftast vatten, avges. Estrar bildas av karboxylsyra och alkohol på detta sätt.',
          'Vid hydrolys bryts bindningen med hjälp av vatten. Esterhydrolys ger tillbaka syra och alkohol, och proteinnedbrytning är hydrolys av peptidbindningar.',
          'Kondensation och hydrolys är motsatta processer. Jämviktens läge kan förskjutas genom att ta bort vatten eller genom att tillsätta överskott av en reaktant.',
        ],
      },
    ],
    model: {
      title: 'Modell: reaktionstyper',
      formula: 'substitution: R–X + Nu⁻ → R–Nu + X⁻        addition: C=C + A–B → A–C–C–B',
      symbols: [
        { symbol: 'R', meaning: 'kolvätekedja eller annan organisk grupp' },
        { symbol: 'Nu⁻', meaning: 'nukleofil, en partikel som söker positiva centra' },
        { symbol: 'X⁻', meaning: 'lämnande grupp, till exempel halogenid' },
        { symbol: 'karbokatjon', meaning: 'positivt laddad kolatom i ett mellansteg' },
      ],
      note: 'Mekanismer är modeller. De beskriver sannolika steg som förklarar hastighet och produktfördelning, inte exakt vad som händer i varje enskild molekyl.',
    },
    process: {
      title: 'Bestäm reaktionstyp och produkt',
      steps: [
        { label: '1. Rita strukturerna', text: 'Skriv ut alla bindningar och markera funktionella grupper.' },
        { label: '2. Identifiera reaktivt centrum', text: 'Var finns elektronrikedom eller ett positivt delvis laddat kol?' },
        { label: '3. Bestäm reaktionstyp', text: 'Substitution, elimination, addition eller kondensation?' },
        { label: '4. Bedöm förhållandena', text: 'Substratets grad, nukleofil, lösningsmedel och temperatur påverkar vägen.' },
        { label: '5. Föreslå produkt', text: 'Rita produkten och kontrollera att antalet atomer och bindningar stämmer.' },
      ],
      note: 'Substitution och elimination konkurrerar ofta. En stark bas och hög temperatur gynnar elimination, medan en god nukleofil gynnar substitution.',
    },
    example: {
      title: 'Genomräknat exempel: esterbildning',
      steps: [
        { label: '1. Utgå från reaktanterna', text: 'Ättiksyra och etanol reagerar med svavelsyra som katalysator.' },
        { label: '2. Skriv reaktionen', text: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.' },
        { label: '3. Bestäm typen', text: 'En vattenmolekyl avges, alltså en kondensationsreaktion.' },
        { label: '4. Förskjut jämvikten', text: 'Genom att avlägsna vatten eller använda överskott av etanol ökar utbytet av ester.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla kemiska reaktioner sker i ett enda steg.', correction: 'De flesta organiska reaktioner går via mellansteg, som karbokatjoner eller övergångstillstånd.' },
      { myth: 'Enantiomerer har olika kokpunkt och löslighet.', correction: 'Enantiomerer har samma fysikaliska egenskaper i en icke-kiral miljö, men kan ha olika biologisk effekt.' },
      { myth: 'En katalysator förbrukas i reaktionen.', correction: 'Katalysatorn återbildas efter reaktionen. Den sänker aktiveringsenergin men förbrukas inte.' },
      { myth: 'Addition och substitution ger alltid samma produkt.', correction: 'Addition sker över en dubbelbindning och ökar antalet substituenter, medan substitution byter ut en grupp.' },
    ],
    exam: [
      'Kunna identifiera funktionella grupper och deras egenskaper.',
      'Kunna skilja på strukturisomeri, cis-trans och enantiomeri.',
      'Kunna beskriva substitutionsreaktionens två vägar.',
      'Kunna förklara skillnaden mellan addition och elimination.',
      'Kunna skriva en kondensationsreaktion och dess hydrolys.',
      'Kunna resonera om vilken produkt som dominerar vid en reaktion.',
    ],
    inquiry: 'Syntetisera en ester och identifiera produkten genom doft och jämförelse med kända data.',
    assessment:
      'Du visar att du kan området när du kan avgöra reaktionstyp, föreslå produkt och motivera valet med struktur och förhållanden.',
  },

  'syra-bas-jamvikter': {
    title: 'Syra-basjämvikter och buffertar',
    summary:
      'Kapitlet behandlar syrakonstanten, pH-beräkning i svaga syror, buffertar och titrerkurvor.',
    concepts: ['syrakonstant', 'pKa', 'buffert', 'titrerkurva', 'ekvivalenspunkt'],
    intro: [
      'Svaga syror protolyseras bara delvis, vilket ger en jämvikt mellan syra, bas och vätejoner. Jämvikten beskrivs med en syrakonstant.',
      'Kapitlet visar hur pH kan beräknas i svaga syror och hur buffertar håller pH stabilt.',
    ],
    parts: [
      {
        heading: '1. Syrakonstanten Ka och pKa',
        paragraphs: [
          'För en svag syra HA gäller jämvikten HA ⇌ H⁺ + A⁻. Syrakonstanten Ka är produkten av koncentrationerna av H⁺ och A⁻ delad med koncentrationen av HA.',
          'Ett högre Ka betyder starkare syra. pKa definieras som −log Ka, så ett lågt pKa motsvarar en stark syra.',
          'Ka är temperaturberoende och gäller i utspädd vattenlösning. I koncentrerade lösningar måste aktiviteter användas i stället för koncentrationer.',
        ],
      },
      {
        heading: '2. pH i svaga syror',
        paragraphs: [
          'I en svag syra är protolysen ofullständig, så [H⁺] är mindre än syrans formella koncentration. Därför kan inte pH beräknas direkt ur koncentrationen.',
          'Om protolysen är liten i förhållande till koncentrationen kan förenklingen [H⁺] ≈ √(Ka · c) användas. Antagandet måste kontrolleras efteråt.',
          'För mycket svaga syror eller mycket utspädda lösningar måste även vattnets autoprotolys beaktas, annars blir pH fel.',
        ],
      },
      {
        heading: '3. Buffertar',
        paragraphs: [
          'En buffert består av en svag syra och dess korresponderande bas i jämförbara mängder. Den motverkar pH-förändringar eftersom både syra och bas finns tillgängliga.',
          'Buffertens pH beräknas med Henderson-Hasselbalchs ekvation: pH = pKa + log([A⁻]/[HA]). Bäst buffertkapacitet fås när förhållandet är nära 1, det vill säga pH ≈ pKa.',
          'Bufferten har en begränsad kapacitet. Tillsätts för mycket syra eller bas förbrukas en av komponenterna och pH ändras snabbt.',
        ],
      },
      {
        heading: '4. Titrerkurvor och indikatorer',
        paragraphs: [
          'En titrerkurva visar pH som funktion av tillsatt volym titrant. Formen skiljer sig mellan starka och svaga syror.',
          'Vid titrering av en svag syra finns en buffertzon före ekvivalenspunkten, och pH vid ekvivalenspunkten är högre än 7 eftersom saltet är basiskt.',
          'En indikator ska byta färg nära ekvivalenspunkten. Indikatorns omslagsintervall måste därför matcha titrerns förlopp, annars blir avläsningen fel.',
        ],
      },
    ],
    model: {
      title: 'Modell: syrajämvikt',
      formula: 'Ka = [H⁺][A⁻]/[HA]        pH = pKa + log([A⁻]/[HA])',
      symbols: [
        { symbol: 'Ka', meaning: 'syrakonstant, mått på syrans styrka' },
        { symbol: 'pKa', meaning: '−log Ka' },
        { symbol: 'HA', meaning: 'svag syra' },
        { symbol: 'A⁻', meaning: 'korresponderande bas' },
      ],
      note: 'Buffertformeln gäller när både syra och bas finns i betydande mängd. Utanför buffertområdet ger den missvisande värden.',
    },
    process: {
      title: 'Beräkna pH i en svag syra',
      steps: [
        { label: '1. Skriv jämvikten', text: 'Ställ upp protolysreaktionen och vilka partiklar som ingår.' },
        { label: '2. Sätt upp Ka-uttrycket', text: 'Ange koncentrationerna vid jämvikt, inte utgångskoncentrationen.' },
        { label: '3. Förenkla', text: 'Anta att protolysen är liten om Ka är mycket mindre än koncentrationen.' },
        { label: '4. Lös ut [H⁺]', text: 'Beräkna vätejonkoncentrationen ur jämviktsuttrycket.' },
        { label: '5. Beräkna och kontrollera', text: 'Ta −log för pH och pröva att förenklingen var rimlig.' },
      ],
      note: 'Kontrollera alltid förenklingen. Är protolysgraden över några procent måste en fullständig ekvation lösas.',
    },
    example: {
      title: 'Genomräknat exempel: ättiksyra',
      steps: [
        { label: '1. Utgå från lösningen', text: '0,10 mol/dm³ ättiksyra med Ka = 1,8 · 10⁻⁵.' },
        { label: '2. Förenkla', text: '[H⁺] ≈ √(1,8 · 10⁻⁵ · 0,10) = √(1,8 · 10⁻⁶).' },
        { label: '3. Beräkna', text: '[H⁺] ≈ 1,34 · 10⁻³ mol/dm³, vilket ger pH ≈ 2,87.' },
        { label: '4. Kontroll', text: 'Protolysgraden är cirka 1,3 procent, så förenklingen var rimlig.' },
      ],
    },
    misconceptions: [
      { myth: 'pH kan alltid beräknas som −log av syrans koncentration.', correction: 'Det gäller bara starka syror som protolyseras fullständigt. Svaga syror kräver jämviktsberäkning.' },
      { myth: 'En buffert håller pH exakt konstant.', correction: 'Bufferten minskar förändringar men har begränsad kapacitet. pH ändras något vid tillsats.' },
      { myth: 'Ekvivalenspunkten har alltid pH 7.', correction: 'pH vid ekvivalenspunkten beror på saltet. Titrering av svag syra med stark bas ger basiskt pH.' },
      { myth: 'pKa och pH är samma sak.', correction: 'pH beskriver lösningen, pKa beskriver syran. De är lika stora när syra och bas finns i lika mängd.' },
    ],
    exam: [
      'Kunna ställa upp Ka-uttrycket för en svag syra.',
      'Kunna beräkna pH i en svag syra med förenkling.',
      'Kunna förklara vad pKa anger.',
      'Kunna beräkna pH i en buffert.',
      'Kunna tolka en titrerkurva.',
      'Kunna välja lämplig indikator.',
    ],
    inquiry: 'Titrera ättiksyra med natriumhydroxid och jämför kurvan med en teoretisk beräkning.',
    assessment:
      'Du visar att du kan området när du kan beräkna jämvikter, motivera förenklingar och tolka buffertar och titrerkurvor.',
  },

  'loslighetsprodukter-och-fallning': {
    title: 'Löslighetsprodukter och fällningar',
    summary:
      'Kapitlet behandlar löslighet, löslighetsprodukten Ks, fällningsreaktioner och gemensam joneffekt.',
    concepts: ['löslighet', 'löslighetsprodukt', 'fällning', 'gemensam joneffekt', 'mättnad'],
    intro: [
      'Svårlösliga salter löser sig bara till en liten del, men det råder ändå en jämvikt mellan fast salt och joner i lösning.',
      'Kapitlet visar hur den jämvikten kan beskrivas med en löslighetsprodukt och användas för att förutsäga fällningar.',
    ],
    parts: [
      {
        heading: '1. Löslighet och mättad lösning',
        paragraphs: [
          'Lösligheten anger hur mycket av ett salt som kan lösas i en given mängd lösningsmedel vid en bestämd temperatur. Den kan anges i gram per liter eller mol per liter.',
          'När lösningen är mättad kan ingen mer substans lösas. Då råder jämvikt mellan fast fas och joner i lösning.',
          'Lösligheten påverkas av temperatur och av andra joner i lösningen. Gemensamma joner minskar lösligheten, medan komplexbildning kan öka den.',
        ],
      },
      {
        heading: '2. Löslighetsprodukten Ks',
        paragraphs: [
          'För ett svårlösligt salt som AgCl gäller jämvikten AgCl(s) ⇌ Ag⁺ + Cl⁻. Löslighetsprodukten är Ks = [Ag⁺][Cl⁻].',
          'Den fasta fasen ingår inte i uttrycket eftersom dess aktivitet är konstant. Ks beror därför bara på temperaturen, inte på mängden fast salt.',
          'För salt med andra stökiometrier upphöjs koncentrationerna till respektive koefficient, till exempel Ks = [Ca²⁺][F⁻]² för kalciumfluorid.',
        ],
      },
      {
        heading: '3. Fällning och gemensam joneffekt',
        paragraphs: [
          'En fällning bildas när jonprodukten överstiger Ks. Då är lösningen övermättad och överskottet övergår till fast fas.',
          'Genom att jämföra jonprodukten med Ks kan man förutsäga om en blandning ger fällning eller inte.',
          'Gemensam joneffekt innebär att lösligheten minskar när en av jonerna redan finns i lösningen. Det används vid utfällning för att få så fullständig separation som möjligt.',
        ],
      },
      {
        heading: '4. Tillämpningar',
        paragraphs: [
          'Fällning används i vattenrening för att avlägsna fosfat och tungmetaller. Jonerna binds till ett svårlösligt salt som kan avskiljas.',
          'I analytisk kemi används selektiv utfällning för att separera joner från varandra. Val av reagens och pH styr vilka salter som fälls ut.',
          'Vid gravimetrisk analys vägs den utfallna produkten efter filtration och torkning. Metoden kräver att fällningen är fullständig och har känd sammansättning.',
        ],
      },
    ],
    model: {
      title: 'Modell: löslighetsprodukt',
      formula: 'Ks = [A⁺]ᵃ[B⁻]ᵇ        jonprodukt > Ks → fällning',
      symbols: [
        { symbol: 'Ks', meaning: 'löslighetsprodukt vid given temperatur' },
        { symbol: 'jonprodukt', meaning: 'produkten av jonkoncentrationerna i lösningen' },
        { symbol: 'mättad', meaning: 'lösning i jämvikt med fast fas' },
        { symbol: 'gemensam joneffekt', meaning: 'minskad löslighet när en jon redan finns' },
      ],
      note: 'Ks anger inte direkt lösligheten. Två salter med samma Ks kan ha olika löslighet om stökiometrin skiljer sig.',
    },
    process: {
      title: 'Avgör om en fällning bildas',
      steps: [
        { label: '1. Skriv reaktionen', text: 'Ange vilka joner som blandas och vilket salt som kan bildas.' },
        { label: '2. Beräkna koncentrationerna', text: 'Ta hänsyn till spädning när lösningarna blandas.' },
        { label: '3. Beräkna jonprodukten', text: 'Multiplicera koncentrationerna med rätt exponenter.' },
        { label: '4. Jämför med Ks', text: 'Är jonprodukten större än Ks bildas fällning.' },
        { label: '5. Slutsats', text: 'Ange om fällning sker och vilken jon som blir begränsande.' },
      ],
      note: 'Vid blandning minskar koncentrationerna eftersom volymen ökar. Glöm inte att räkna med spädningen innan jonprodukten beräknas.',
    },
    example: {
      title: 'Genomräknat exempel: silverklorid',
      steps: [
        { label: '1. Utgå från lösningen', text: 'Lika volymer 0,010 mol/dm³ AgNO₃ och 0,010 mol/dm³ NaCl blandas. Ks(AgCl) = 1,8 · 10⁻¹⁰.' },
        { label: '2. Koncentrationer efter blandning', text: 'Båda späds till hälften: [Ag⁺] = [Cl⁻] = 0,0050 mol/dm³.' },
        { label: '3. Jonprodukten', text: '0,0050 · 0,0050 = 2,5 · 10⁻⁵.' },
        { label: '4. Jämför', text: '2,5 · 10⁻⁵ är mycket större än 1,8 · 10⁻¹⁰, så en fällning av AgCl bildas.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett svårlösligt salt löser sig inte alls.', correction: 'En liten mängd löser sig alltid och ger en jämvikt. Lösligheten är låg, inte noll.' },
      { myth: 'Ks är samma sak som löslighet.', correction: 'Ks är en jämviktskonstant. Lösligheten beräknas ur Ks och beror på stökiometrin.' },
      { myth: 'Fällning bildas så snart två joner möts.', correction: 'Fällning kräver att jonprodukten överstiger Ks. Är koncentrationerna låga kan lösningen vara underlättad.' },
      { myth: 'Tillsats av mer fast salt ökar lösligheten.', correction: 'Vid mättnad råder jämvikt. Mer fast salt ändrar inte jonkoncentrationerna.' },
    ],
    exam: [
      'Kunna förklara vad löslighet och mättnad innebär.',
      'Kunna ställa upp Ks för ett svårlösligt salt.',
      'Kunna beräkna jonprodukten efter blandning.',
      'Kunna avgöra om fällning bildas.',
      'Kunna förklara gemensam joneffekt.',
      'Kunna ge exempel på praktisk användning av fällning.',
    ],
    inquiry: 'Blanda olika saltlösningar och avgör med hjälp av Ks vilka kombinationer som ger fällning.',
    assessment:
      'Du visar att du kan området när du kan beräkna jonprodukter, jämföra med Ks och förklara fällningsreaktioner i praktiken.',
  },

  'redoxpotentialer-och-elektrokemi': {
    title: 'Redoxpotentialer och elektrokemi',
    summary:
      'Kapitlet behandlar standardpotentialer, cellspänning, Nernst ekvation, elektrolys och korrosionsskydd.',
    concepts: ['standardpotential', 'cellspänning', 'Nernst ekvation', 'elektrolys', 'korrosion'],
    intro: [
      'Olika ämnen har olika benägenhet att ta upp elektroner. Den benägenheten mäts som en reduktionspotential och gör det möjligt att förutsäga om en redoxreaktion sker spontant.',
      'Kapitlet visar hur potentialer används för att beräkna cellspänning och förklara elektrolys och korrosion.',
    ],
    parts: [
      {
        heading: '1. Standardpotentialer',
        paragraphs: [
          'En reduktionspotential anger hur lätt ett ämne tar upp elektroner. Ju högre potential, desto starkare oxidationsmedel.',
          'Standardpotentialer mäts vid 1 mol/dm³, 1 bar och 25 grader mot en standardvätgaselektrod som definieras till 0,00 V.',
          'Vid en redoxreaktion reduceras ämnet med högst potential, medan ämnet med lägre potential oxideras. Det ger en positiv cellspänning om reaktionen är spontan.',
        ],
      },
      {
        heading: '2. Cellspänning och Nernst ekvation',
        paragraphs: [
          'Cellspänningen beräknas som skillnaden mellan katodens och anodens potential: E = E(katod) − E(anod).',
          'Vid andra koncentrationer än standard ändras potentialen. Nernst ekvation beskriver hur cellspänningen beror på koncentrationerna och temperaturen.',
          'När koncentrationerna ändras kan reaktionen till slut nå jämvikt, där cellspänningen är noll och ingen nettoenergi kan utvinnas.',
        ],
      },
      {
        heading: '3. Elektrolys',
        paragraphs: [
          'Vid elektrolys drivs en icke-spontan reaktion med en yttre spänningskälla. Anoden är positiv och oxidation sker där.',
          'Den spänning som krävs är minst lika stor som cellens motsatta potential. I praktiken krävs mer på grund av överpotential och resistans.',
          'Överpotential innebär att en reaktion kräver högre spänning än den teoretiska, ofta på grund av långsam kinetik vid elektroden.',
        ],
      },
      {
        heading: '4. Korrosion och skydd',
        paragraphs: [
          'Korrosion är en elektrokemisk process där metall oxideras. Järn rostar när syre och vatten finns närvarande, och salt påskyndar förloppet.',
          'Katodiskt skydd innebär att en mer reaktiv metall kopplas till konstruktionen och offras i stället. Zink på stål är ett vanligt exempel.',
          'Ytbehandling som målning och galvanisering hindrar syre och vatten från att nå metallen. Skador på skiktet måste åtgärdas för att skyddet ska hålla.',
        ],
      },
    ],
    model: {
      title: 'Modell: cellspänning',
      formula: 'E_cell = E(katod) − E(anod)        ΔG = −n · F · E',
      symbols: [
        { symbol: 'E_cell', meaning: 'cellspänning i volt' },
        { symbol: 'F', meaning: 'Faradays konstant, cirka 96 500 C/mol' },
        { symbol: 'n', meaning: 'antal överförda elektroner i reaktionen' },
        { symbol: 'ΔG', meaning: 'fri energiändring; negativ vid spontan reaktion' },
      ],
      note: 'En positiv cellspänning motsvarar en negativ fri energiändring, alltså en spontan reaktion under standardbetingelser.',
    },
    process: {
      title: 'Beräkna en cellspänning',
      steps: [
        { label: '1. Identifiera halvreaktionerna', text: 'Skriv oxidation och reduktion för sig.' },
        { label: '2. Slå upp potentialerna', text: 'Använd standardpotentialer för respektive halvreaktion.' },
        { label: '3. Bestäm katod och anod', text: 'Högst potential blir katod där reduktion sker.' },
        { label: '4. Beräkna skillnaden', text: 'E = E(katod) − E(anod).' },
        { label: '5. Bedöm', text: 'Positiv cellspänning betyder spontan reaktion. Kontrollera gärna med ΔG.' },
      ],
      note: 'Vänd inte tecknet på halvreaktionen när potentialen slås upp. Potentialen gäller reduktion, och skillnaden beräknas alltid katod minus anod.',
    },
    example: {
      title: 'Genomräknat exempel: zink-kopparcell',
      steps: [
        { label: '1. Potentialerna', text: 'E(Cu²⁺/Cu) = +0,34 V och E(Zn²⁺/Zn) = −0,76 V.' },
        { label: '2. Katod och anod', text: 'Koppar har högst potential och blir katod. Zink blir anod.' },
        { label: '3. Cellspänning', text: 'E = 0,34 − (−0,76) = 1,10 V.' },
        { label: '4. Kontroll', text: 'Positiv spänning betyder att reaktionen är spontan, vilket stämmer med en fungerande cell.' },
      ],
    },
    misconceptions: [
      { myth: 'En hög reduktionspotential betyder att ämnet oxideras lätt.', correction: 'Hög reduktionspotential betyder att ämnet lätt reduceras, alltså tar upp elektroner.' },
      { myth: 'Cellspänningen är summan av potentialerna.', correction: 'Den beräknas som katodens potential minus anodens. Tecknen måste hanteras korrekt.' },
      { myth: 'Elektrolys kräver ingen energi.', correction: 'Elektrolys driver en icke-spontan reaktion och kräver tillförd elektrisk energi.' },
      { myth: 'Rost beror bara på syre.', correction: 'Både syre och vatten behövs, och joner i lösningen påskyndar processen.' },
    ],
    exam: [
      'Kunna förklara vad en standardpotential anger.',
      'Kunna identifiera katod och anod ur potentialer.',
      'Kunna beräkna cellspänning.',
      'Kunna förklara Nernst ekvation kvalitativt.',
      'Kunna beskriva elektrolys och överpotential.',
      'Kunna resonera om korrosion och katodiskt skydd.',
    ],
    inquiry: 'Mät cellspänningen mellan olika metallpar i en saltlösning och jämför med tabellvärden.',
    assessment:
      'Du visar att du kan området när du kan beräkna cellspänning, förklara elektrolys och motivera korrosionsskydd.',
  },

  'termodynamik-och-entalpi': {
    title: 'Termodynamik, entalpi och entropi',
    summary:
      'Kapitlet behandlar entalpi, kalorimetri, entropi och Gibbs fria energi som mått på om en reaktion sker spontant.',
    concepts: ['entalpi', 'entropi', 'Gibbs fria energi', 'kalorimetri', 'spontanitet'],
    intro: [
      'Termodynamiken beskriver energi och riktning hos kemiska förlopp. Entalpi anger värmeutbyte, entropi anger oordning och Gibbs fria energi avgör om en reaktion är spontan.',
      'Kapitlet visar hur dessa storheter hänger samman och varför en reaktion kan vara spontan trots att den tar upp värme.',
    ],
    parts: [
      {
        heading: '1. Entalpi och kalorimetri',
        paragraphs: [
          'Entalpiändringen ΔH anger hur mycket värme som avges eller tas upp vid en reaktion under konstant tryck. Negativ ΔH betyder exoterm reaktion.',
          'I en kalorimeter mäts temperaturändringen i en känd mängd vätska. Värmeenergin beräknas som q = m · c · ΔT, där c är den specifika värmekapaciteten.',
          'Vid beräkning av molär entalpi divideras värmen med antalet mol som reagerat. Då blir värdet jämförbart mellan försök av olika storlek.',
        ],
      },
      {
        heading: '2. Entropi',
        paragraphs: [
          'Entropi är ett mått på antalet möjliga mikroskopiska tillstånd och därmed på oordning. Fast form har låg entropi, gas har hög.',
          'Entropin ökar när ett ämne smälter, förångas eller när antalet partiklar i gasform ökar i en reaktion.',
          'Andra huvudsatsen säger att den totala entropin i ett isolerat system aldrig minskar. En minskning på ett ställe måste kompenseras av en ökning någon annanstans.',
        ],
      },
      {
        heading: '3. Gibbs fria energi',
        paragraphs: [
          'Gibbs fria energi kombinerar entalpi och entropi: ΔG = ΔH − T · ΔS. Den anger hur mycket arbete systemet kan utföra.',
          'Är ΔG negativ sker reaktionen spontant. Är den positiv är reaktionen inte spontan i den riktningen, och vid ΔG = 0 råder jämvikt.',
          'Tecknet på ΔG beror på både ΔH och ΔS. En endoterm reaktion kan vara spontan om entropin ökar tillräckligt, särskilt vid hög temperatur.',
        ],
      },
      {
        heading: '4. Temperaturberoende och koppling till jämvikt',
        paragraphs: [
          'Eftersom temperaturen multipliceras med ΔS kan en reaktion byta riktning vid en viss temperatur. Det förklarar varför vissa processer sker först vid uppvärmning.',
          'Vid jämvikt gäller att ΔG = 0, vilket ger sambandet mellan jämviktskonstanten och den fria energiändringen.',
          'Termodynamiken säger om en reaktion kan ske, men inte hur snabbt. Hastigheten bestäms av kinetiken och aktiveringsenergin.',
        ],
      },
    ],
    model: {
      title: 'Modell: Gibbs fria energi',
      formula: 'ΔG = ΔH − T · ΔS        q = m · c · ΔT',
      symbols: [
        { symbol: 'ΔH', meaning: 'entalpiändring i kJ/mol' },
        { symbol: 'ΔS', meaning: 'entropiändring i J/(mol·K)' },
        { symbol: 'T', meaning: 'absolut temperatur i kelvin' },
        { symbol: 'ΔG', meaning: 'fri energiändring; negativ betyder spontan reaktion' },
      ],
      note: 'Enheterna måste vara samstämmiga. ΔH anges ofta i kJ och ΔS i J, så omvandla innan du beräknar ΔG.',
    },
    process: {
      title: 'Bedöm en reaktions spontanitet',
      steps: [
        { label: '1. Bestäm ΔH', text: 'Avges eller tas värme upp? Använd kalorimetri eller tabellvärden.' },
        { label: '2. Bestäm ΔS', text: 'Ökar eller minskar oordningen? Gasbildning ger ofta stor ökning.' },
        { label: '3. Beräkna ΔG', text: 'Sätt in ΔH, ΔS och temperaturen i kelvin.' },
        { label: '4. Tolka tecknet', text: 'Negativt ΔG betyder spontan reaktion under dessa betingelser.' },
        { label: '5. Skilj från kinetik', text: 'Spontanitet säger inget om hastigheten. Aktiveringsenergin kan ändå vara hög.' },
      ],
      note: 'Ett spontant förlopp kan gå mycket långsamt. Diamant är termodynamiskt instabil men omvandlas extremt långsamt vid rumstemperatur.',
    },
    example: {
      title: 'Genomräknat exempel: lösa upp ammoniumnitrat',
      steps: [
        { label: '1. Utgå från data', text: 'ΔH = +25,7 kJ/mol och ΔS = +108 J/(mol·K) vid 298 K.' },
        { label: '2. Omvandla', text: '108 J/(mol·K) = 0,108 kJ/(mol·K).' },
        { label: '3. Beräkna ΔG', text: 'ΔG = 25,7 − 298 · 0,108 ≈ 25,7 − 32,2 = −6,5 kJ/mol.' },
        { label: '4. Tolka', text: 'ΔG är negativt, så saltet löser sig spontant trots att processen är endoterm. Entropiökningen driver reaktionen.' },
      ],
    },
    misconceptions: [
      { myth: 'En endoterm reaktion kan inte ske spontant.', correction: 'Spontanitet beror på ΔG, inte bara på ΔH. Om entropin ökar tillräckligt kan reaktionen vara spontan.' },
      { myth: 'Entalpi och värme är alltid samma sak.', correction: 'Entalpiändring är värmeutbyte vid konstant tryck. Vid andra förhållanden kan volymarbete tillkomma.' },
      { myth: 'Negativt ΔG betyder att reaktionen går snabbt.', correction: 'Termodynamiken beskriver möjligheten, inte hastigheten. Kinetiken avgör hur fort det går.' },
      { myth: 'Entropi kan minska i ett slutet system.', correction: 'Den totala entropin i ett isolerat system ökar eller är konstant. Lokalt kan den minska.' },
    ],
    exam: [
      'Kunna förklara entalpi och exoterm/endoterm reaktion.',
      'Kunna beräkna värme med q = mcΔT.',
      'Kunna förklara vad entropi är.',
      'Kunna beräkna ΔG ur ΔH, ΔS och T.',
      'Kunna bedöma spontanitet vid olika temperaturer.',
      'Kunna skilja på termodynamik och kinetik.',
    ],
    inquiry: 'Mät temperaturändringen när ett salt löses i vatten och beräkna molär entalpi.',
    assessment:
      'Du visar att du kan området när du kan beräkna energiflöden och avgöra spontanitet med ΔG, samt förklara skillnaden mot reaktionshastighet.',
  },

  'reaktionskinetik-och-jamvikt': {
    title: 'Reaktionskinetik och kemisk jämvikt',
    summary:
      'Kapitlet behandlar hastighetslagar, reaktionsordning, aktiveringsenergi, jämviktskonstant och hur jämvikter kan förskjutas i industriella processer.',
    concepts: ['hastighetslag', 'reaktionsordning', 'aktiveringsenergi', 'jämviktskonstant', 'Le Chatelier'],
    intro: [
      'Kinetik beskriver hur snabbt en reaktion går, medan jämviktsläran beskriver hur långt den kan gå. De två perspektiven kompletterar varandra.',
      'Kapitlet visar hur hastigheten beror på koncentration och temperatur och hur jämviktskonstanten kan användas för att styra ett utbyte.',
    ],
    parts: [
      {
        heading: '1. Hastighetslagar och reaktionsordning',
        paragraphs: [
          'Reaktionshastigheten anger hur snabbt en reaktant förbrukas eller en produkt bildas. Den mäts ofta i mol per kubikdecimeter och sekund.',
          'Hastighetslagen uttrycker hastigheten som en konstant gånger koncentrationerna upphöjda till bestämda exponenter. Exponenterna anger reaktionsordningen.',
          'Reaktionsordningen bestäms experimentellt och kan inte läsas direkt ur reaktionsformeln. En reaktion kan vara första ordningen i en reaktant och nollte i en annan.',
        ],
      },
      {
        heading: '2. Aktiveringsenergi och temperatur',
        paragraphs: [
          'Aktiveringsenergin är den energi som krävs för att reagera. Ju lägre aktiveringsenergi, desto större andel av kollisionerna leder till reaktion.',
          'Hastighetskonstanten ökar med temperaturen eftersom fler partiklar har tillräcklig energi. Arrhenius ekvation beskriver sambandet mellan k och temperaturen.',
          'En katalysator sänker aktiveringsenergin genom att erbjuda en alternativ väg. Den påverkar inte jämviktsläget, bara hur snabbt det nås.',
        ],
      },
      {
        heading: '3. Jämviktskonstanten',
        paragraphs: [
          'Vid jämvikt är förhållandet mellan produkt- och reaktantkoncentrationerna konstant vid given temperatur. Det förhållandet är jämviktskonstanten K.',
          'Ett stort K betyder att jämvikten ligger långt till höger och att utbytet är högt. Ett litet K betyder att reaktanterna dominerar.',
          'K beror bara på temperaturen. Ändras koncentrationerna förskjuts jämvikten, men K är detsamma när jämvikt åter nåtts.',
        ],
      },
      {
        heading: '4. Le Chatelier och industriella processer',
        paragraphs: [
          'Enligt Le Chateliers princip motverkar systemet en förändring. Ökas koncentrationen av en reaktant förskjuts jämvikten mot produkterna.',
          'Vid exoterma reaktioner minskar K när temperaturen höjs. Därför måste industriella processer avväga hastighet mot utbyte.',
          'I Haber-Bosch-processen bildas ammoniak av kväve och väte. Högt tryck gynnar produktbildningen, medan temperaturen måste vara tillräckligt hög för att katalysatorn ska ge rimlig hastighet.',
        ],
      },
    ],
    model: {
      title: 'Modell: hastighet och jämvikt',
      formula: 'v = k · [A]ᵐ · [B]ⁿ        K = [produkter]/[reaktanter] (vid jämvikt)',
      symbols: [
        { symbol: 'k', meaning: 'hastighetskonstant, temperaturberoende' },
        { symbol: 'm, n', meaning: 'reaktionsordning med avseende på respektive reaktant' },
        { symbol: 'K', meaning: 'jämviktskonstant vid given temperatur' },
        { symbol: 'Le Chatelier', meaning: 'princip för hur jämvikter förskjuts vid störning' },
      ],
      note: 'Reaktionsordningen får inte förväxlas med koefficienterna i reaktionsformeln. Den bestäms av mekanismen.',
    },
    process: {
      title: 'Analysera en jämviktsreaktion',
      steps: [
        { label: '1. Skriv reaktionen', text: 'Balansera formeln och markera vilka ämnen som är gaser eller lösta.' },
        { label: '2. Ställ upp K', text: 'Produkter i täljaren, reaktanter i nämnaren, med rätt exponenter.' },
        { label: '3. Bestäm störningen', text: 'Ändras koncentration, tryck eller temperatur?' },
        { label: '4. Förutsäg förskjutningen', text: 'Använd Le Chatelier och motivera riktningen.' },
        { label: '5. Bedöm utbyte och hastighet', text: 'Skilj på vad som ändrar jämviktsläget och vad som bara ändrar hastigheten.' },
      ],
      note: 'En katalysator ändrar inte jämviktsläget. Den förkortar bara tiden till dess att jämvikt nås.',
    },
    example: {
      title: 'Genomräknat exempel: Haber-Bosch',
      steps: [
        { label: '1. Reaktionen', text: 'N₂ + 3 H₂ ⇌ 2 NH₃, exoterm.' },
        { label: '2. Tryck', text: 'Fyra mol gas blir två mol. Högt tryck gynnar produktsidan enligt Le Chatelier.' },
        { label: '3. Temperatur', text: 'Låg temperatur gynnar utbytet men sänker hastigheten. Därför används en kompromiss kring 450 grader med katalysator.' },
        { label: '4. Slutsats', text: 'Processen optimeras genom att väga utbyte mot hastighet, inte genom att maximera en faktor ensam.' },
      ],
    },
    misconceptions: [
      { myth: 'Reaktionsordningen kan läsas ur koefficienterna.', correction: 'Ordningen bestäms experimentellt och beror på mekanismen, inte på hur formeln skrivs.' },
      { myth: 'En katalysator ökar jämviktskonstanten.', correction: 'Katalysatorn påskyndar båda riktningarna lika mycket och ändrar inte K.' },
      { myth: 'Högre temperatur ger alltid högre utbyte.', correction: 'Vid exoterma reaktioner minskar utbytet vid högre temperatur, även om hastigheten ökar.' },
      { myth: 'Jämvikt innebär att reaktionen upphört.', correction: 'Båda reaktionerna pågår med samma hastighet. Koncentrationerna är konstanta men inte stilla.' },
    ],
    exam: [
      'Kunna förklara vad en hastighetslag beskriver.',
      'Kunna skilja på reaktionsordning och koefficienter.',
      'Kunna förklara aktiveringsenergins betydelse.',
      'Kunna ställa upp ett jämviktsuttryck.',
      'Kunna tillämpa Le Chateliers princip.',
      'Kunna resonera om avvägningen mellan utbyte och hastighet i en industriprocess.',
    ],
    inquiry: 'Undersök hur temperaturen påverkar hastigheten för en reaktion och uppskatta aktiveringsenergin ur data.',
    assessment:
      'Du visar att du kan området när du kan skilja på kinetik och jämvikt och förutsäga effekten av en förändring med motivering.',
  },

  'analytisk-kemi-och-instrument': {
    title: 'Analytisk kemi och instrumentella metoder',
    summary:
      'Kapitlet behandlar noggrannhet, kalibrering, spektrofotometri, titrering samt kromatografi och masspektrometri.',
    concepts: ['noggrannhet', 'kalibrering', 'spektrofotometri', 'kromatografi', 'masspektrometri'],
    intro: [
      'Analytisk kemi handlar om att bestämma vad ett prov innehåller och hur mycket. Resultatet måste vara tillförlitligt och möjligt att upprepa.',
      'Kapitlet går igenom de vanligaste metoderna och vilka felkällor som påverkar en analys.',
    ],
    parts: [
      {
        heading: '1. Noggrannhet, precision och kalibrering',
        paragraphs: [
          'Noggrannhet anger hur nära det uppmätta värdet ligger det sanna värdet. Precision anger hur nära upprepade mätningar ligger varandra.',
          'En metod kan vara precis men systematiskt fel, till exempel om en pipett är felkalibrerad. Då stämmer mätningarna med varandra men inte med sanningen.',
          'Kalibrering görs med lösningar av känd koncentration. En kalibrerkurva visar sambandet mellan signal och koncentration och används för att beräkna okända prover.',
        ],
      },
      {
        heading: '2. Spektrofotometri',
        paragraphs: [
          'Spektrofotometri mäter hur mycket ljus en lösning absorberar vid en bestämd våglängd. Absorbansen beror på koncentrationen och på ämnets förmåga att absorbera ljus.',
          'Enligt Beer-Lambert lag är absorbansen proportionell mot koncentrationen och ljusets väg genom kyvetten: A = ε · l · c.',
          'Metoden kräver en våglängd där ämnet absorberar och där sambandet är linjärt. Vid hög koncentration kan avvikelser uppstå, och provet måste då spädas.',
        ],
      },
      {
        heading: '3. Titrering och standardlösningar',
        paragraphs: [
          'Vid titrering används en lösning med noggrant känd koncentration, en standardlösning. Volymen som förbrukas mäts med byrett.',
          'Ur volym och koncentration beräknas mängden titrant, och med molförhållandet fås mängden av det analyserade ämnet.',
          'Noggranheten beror på standardlösningens koncentration, byrettens avläsning och hur väl ekvivalenspunkten bestäms. Indikator eller pH-meter används för att hitta punkten.',
        ],
      },
      {
        heading: '4. Kromatografi och masspektrometri',
        paragraphs: [
          'Kromatografi separerar ämnen genom att de fördelar sig olika mellan en fast fas och en rörlig fas. Ämnen som binds starkare till den fasta fasen rör sig långsammare.',
          'I gaskromatografi förs provet genom en kolonn som gas, medan vätskekromatografi använder en vätska som rörlig fas. Retentionstiden används för identifiering.',
          'Masspektrometri joniserar molekyler och separerar dem efter massa och laddning. Tekniken ger molekylmassa och kan kombineras med kromatografi för att identifiera ämnen i komplexa prover.',
        ],
      },
    ],
    model: {
      title: 'Modell: Beer-Lambert lag',
      formula: 'A = ε · l · c',
      symbols: [
        { symbol: 'A', meaning: 'absorbans, dimensionslös' },
        { symbol: 'ε', meaning: 'molär absorptionskoefficient' },
        { symbol: 'l', meaning: 'ljusets väg genom kyvetten i cm' },
        { symbol: 'c', meaning: 'koncentration i mol/dm³' },
      ],
      note: 'Lagen gäller monokromatiskt ljus och tillräckligt låga koncentrationer. Vid avvikelser blir kalibrerkurvan inte rätlinjig.',
    },
    process: {
      title: 'Genomför en kvantitativ analys',
      steps: [
        { label: '1. Bestäm syftet', text: 'Vilket ämne ska bestämmas och med vilken noggrannhet?' },
        { label: '2. Välj metod', text: 'Titrering, spektrofotometri eller kromatografi beroende på prov och halt.' },
        { label: '3. Kalibrera', text: 'Mät standardlösningar och kontrollera att sambandet är linjärt.' },
        { label: '4. Mät provet', text: 'Analysera provet minst två gånger och beräkna medelvärde.' },
        { label: '5. Redovisa', text: 'Ange resultat med enhet, osäkerhet och eventuella felkällor.' },
      ],
      note: 'En analys utan blankprov kan ge för högt resultat, eftersom reagens och kärl kan bidra till signalen.',
    },
    example: {
      title: 'Genomräknat exempel: koncentration ur absorbans',
      steps: [
        { label: '1. Utgå från kalibreringen', text: 'En standardlösning med 0,20 mmol/dm³ ger absorbansen 0,40.' },
        { label: '2. Sambandet', text: 'A = k · c, så k = 0,40/0,20 = 2,0 (mmol/dm³)⁻¹.' },
        { label: '3. Beräkna provet', text: 'Provet ger A = 0,30, alltså c = 0,30/2,0 = 0,15 mmol/dm³.' },
        { label: '4. Kontroll', text: 'Provets absorbans ligger inom kalibreringsintervallet, vilket är en förutsättning för att resultatet ska vara tillförlitligt.' },
      ],
    },
    misconceptions: [
      { myth: 'Noggrannhet och precision är samma sak.', correction: 'Noggrannhet gäller avståndet till det sanna värdet, precision gäller spridningen mellan upprepade mätningar.' },
      { myth: 'En kalibrering behövs bara en gång för alltid.', correction: 'Instrument och reagenser ändras över tid. Kalibrering måste upprepas och kontrolleras.' },
      { myth: 'Beer-Lambert lag gäller vid alla koncentrationer.', correction: 'Vid höga koncentrationer blir sambandet olinjärt. Provet måste då spädas.' },
      { myth: 'Kromatografi identifierar ämnen utan jämförelse.', correction: 'Identifiering kräver jämförelse med kända standarder eller kompletterande masspektrometri.' },
    ],
    exam: [
      'Kunna skilja på noggrannhet och precision.',
      'Kunna förklara varför kalibrering behövs.',
      'Kunna använda Beer-Lambert lag.',
      'Kunna beskriva en titrering och dess felkällor.',
      'Kunna förklara principen för kromatografi.',
      'Kunna redogöra för vad masspektrometri ger.',
    ],
    inquiry: 'Gör en kalibrerkurva för en färgad lösning och bestäm koncentrationen i ett okänt prov.',
    assessment:
      'Du visar att du kan området när du kan välja metod, kalibrera och redovisa ett analysresultat med osäkerhet.',
  },
};

export const kemi2Chapters = Object.entries(kemi2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
