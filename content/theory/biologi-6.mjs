// Teorikapitel för biologi i årskurs 6. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const biologi6 = {
  'Celler och cellens delar': {
    figures: ['cell-djur'],
    intro: [
      'Alla levande organismer är byggda av celler. En del organismer består av en enda cell, som bakterier och amöbor, medan människor och träd består av miljarder celler. Cellen är livets minsta byggsten och kan utföra alla livsprocesser.',
      'I det här kapitlet lär du dig cellens viktigaste delar, skillnaden mellan djurceller och växtceller och hur celler delar sig.',
    ],
    parts: [
      {
        heading: 'Cellens byggstenar',
        paragraphs: [
          'Cellmembranet omger cellen och bestämmer vad som släpps in och ut. I cellen finns cellkärnan med arvsmassan, som styr cellens aktiviteter. Cytoplasman är den vätska där cellens övriga delar ligger, och där sker många av cellens kemiska reaktioner.',
          'Mitokondrierna är cellens kraftverk, där cellandningen omvandlar energi från socker till användbar energi. Ribosomerna bygger proteiner efter instruktioner från cellkärnan. I växtceller finns dessutom kloroplaster, där fotosyntesen sker, och en cellvägg av cellulosa som ger stadga.',
          'Cellens olika delar har skilda uppgifter men arbetar tätt ihop. Cellmembranet reglerar vad som passerar, cellkärnan förvarar instruktionerna och mitokondrierna frigör energi ur socker. Ribosomerna tillverkar proteiner efter ritning från kärnan, och i växtceller sköter kloroplasterna fotosyntesen.',
        ],
      },
      {
        heading: 'Djurceller och växtceller',
        paragraphs: [
          'Djurceller har cellmembran, cellkärna, cytoplasma och mitokondrier, men saknar cellvägg och kloroplaster. De har ofta en rundare och mer flexibel form. Växtceller har en fast cellvägg, kloroplaster och en stor vakuol som lagrar vatten och ger stöd.',
          'Formen hänger ihop med funktionen. Växtceller behöver stadga för att kunna stå upprätt, medan djurs celler ofta behöver kunna ändra form, som muskelceller och vita blodkroppar. Cellens uppbyggnad är därför anpassad till vad den ska göra.',
          'Skillnaderna mellan djur- och växtceller syns tydligt i mikroskop. Växtcellen har en styv cellvägg av cellulosa och stora vätskefyllda vakuoler som ger stadga åt blad och stjälkar. Djurcellen saknar båda men har i stället ett mer flexibelt membran och kan ändra form.',
        ],
      },
      {
        heading: 'Celldelning och tillväxt',
        paragraphs: [
          'Celler delar sig för att organismen ska växa, för att ersätta skadade celler och för att föröka sig. Före delningen kopieras arvsmassan i cellkärnan, så att båda nya cellerna får en komplett uppsättning instruktioner.',
          'Efter delningen är cellerna först små och växer sedan till sig. Olika celler specialiserar sig för olika uppgifter, vilket kallas celldifferentiering. En stamcell kan bli flera olika celltyper, medan en muskelcell eller nervcell är specialiserad och normalt inte byter uppgift.',
          'Celldelningen styrs av signaler som avgör när en cell ska dela sig. I en vävnad finns balans mellan nya och döda celler, och om balansen rubbas kan en tumör bildas. Därför är röntgen- och kemikalieexponering reglerad i arbetsmiljö och sjukvård.',
        ],
      },
    ],
    concepts: [
      { term: 'cell', text: 'Livets minsta byggsten, som kan utföra alla livsprocesser.' },
      { term: 'cellmembran', text: 'Det yttre höljet som omger cellen och reglerar vad som passerar in och ut.' },
      { term: 'cellkärna', text: 'Cellens kontrollcentrum där arvsmassan finns och styr cellens aktiviteter.' },
      { term: 'mitokondrie', text: 'Cellens kraftverk där cellandningen frigör energi från socker.' },
      { term: 'kloroplast', text: 'Grön celldel i växtceller där fotosyntesen sker.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök celler i mikroskop',
      steps: [
        { label: '1. Förbered', text: 'Lägg ett tunt lager av lök eller ett blad på ett objektglas.' },
        { label: '2. Färga', text: 'Tillsätt en droppe färgämne så att cellkärnan syns tydligt.' },
        { label: '3. Täck', text: 'Lägg på ett täckglas utan luftbubblor.' },
        { label: '4. Mikroskopera', text: 'Börja med låg förstoring och öka sedan försiktigt.' },
        { label: '5. Rita', text: 'Rita av en cell och markera cellvägg, cellkärna och cytoplasma.' },
      ],
    },
    connections: [
      'Cellkunskap förklarar varför vi behöver näring och syre: cellerna behöver bränsle för cellandningen.',
      'Kapitlet förbereder arbetet med arv, evolution och sjukdomar i åk 7–9.',
    ],
    summary: [
      'Alla levande organismer består av celler med cellmembran, cellkärna och cytoplasma. Djurceller och växtceller skiljer sig genom cellvägg, kloroplaster och vakuol.',
      'Celler delar sig för att organismen ska växa och ersätta skadade celler, och de specialiserar sig för olika uppgifter.',
    ],
    exam: [
      'Kunna namnge cellens viktigaste delar och deras funktion.',
      'Kunna förklara vilken uppgift cellkärnan och mitokondrien har.',
      'Kunna ange tre skillnader mellan djurceller och växtceller.',
      'Kunna förklara varför celler delar sig.',
      'Kunna förklara vad celldifferentiering innebär.',
      'Kunna beskriva hur man undersöker celler i mikroskop.',
    ],
    process: {
      title: 'Från cell till två nya celler',
      steps: [
        { label: '1. Cellen växer', text: 'Innan en cell delar sig ökar den i storlek och bygger upp mer cytoplasma. Den samlar också på sig tillräckligt med näring och energi för att klara delningen.' },
        { label: '2. Arvsmassan kopieras', text: 'Kromosomerna i cellkärnan kopieras så att det finns två likadana uppsättningar. Det sker i cellkärnan, och varje ny cell ska få en komplett uppsättning.' },
        { label: '3. Kromosomerna dras isär', text: 'Kromosomparen dras till var sin ände av cellen. Nu ligger två identiska uppsättningar arvsmassa färdiga att fördelas.' },
        { label: '4. Cellen snörps av', text: 'Cellmembranet dras samman på mitten så att cellen delas i två. I växtceller bildas i stället en ny cellvägg mellan de två nya cellerna.' },
        { label: '5. Två nya celler bildas', text: 'Resultatet är två celler med samma arvsmassa som modercellen. De är mindre till en början men växer sedan till sig.' },
        { label: '6. Delningen upprepas', text: 'Celldelning sker hela livet, snabbast i unga individer och i vävnader som sår ska läka. Samtidigt dör gamla celler och ersätts, så att vävnaderna hålls intakta.' },
      ],
      note: 'Celldelning gör att du kan växa och läka sår. Vid delningen måste arvsmassan kopieras först, annars skulle den nya cellen sakna instruktioner.',
    },
    model: {
      title: 'Modell: cellens delar',
      formula: 'cell = cellmembran + cytoplasma + arvsmassa (+ cellvägg i växtceller)',
      symbols: [
        { symbol: 'cellmembran', meaning: 'tunn hinna som bestämmer vad som kommer in i och ut ur cellen' },
        { symbol: 'cellkärna', meaning: 'del där arvsmassan i form av kromosomer finns' },
        { symbol: 'cytoskelett', meaning: 'trådar som ger cellen form och hjälper den att röra sig' },
        { symbol: 'kloroplast', meaning: 'del i växtceller där fotosyntesen sker' },
        { symbol: 'cellvägg', meaning: 'styv vägg av cellulosa runt växtceller' },
      ],
      note: 'Djurceller har inga kloroplaster och ingen cellvägg. Växtceller har båda, vilket ger dem fast form och gör att de kan tillverka socker själva.',
    },
    misconceptions: [
      { myth: 'En cell är alltid så liten att den inte syns.', correction: 'De flesta celler är mikroskopiska, men en äggcell från en fågel är en enda stor cell som syns tydligt. Storleken varierar kraftigt mellan celltyper.' },
      { myth: 'Växtceller och djurceller är nästan identiska.', correction: 'Växtceller har cellvägg och kloroplaster, vilket djurceller saknar. Det gör att växter kan bygga styva stammar och tillverka sin egen näring.' },
      { myth: 'Cellkärnan styr allt i cellen direkt.', correction: 'Cellkärnan innehåller instruktionerna, men arbetet utförs av proteiner i cellens olika delar. Kärnan fungerar som ett arkiv, inte som en motor.' },
      { myth: 'Celler byts inte ut när man väl är vuxen.', correction: 'Celler dör och ersätts hela livet, till exempel i huden och tarmens slemhinna. En del celler, som nervceller, förnyas i mycket liten utsträckning.' },
    ],

    pitfall: {
      myth: 'Att celler är likadana i hela kroppen och att växtceller saknar cellkärna.',
      correction: 'Celler är specialiserade för olika uppgifter, men alla har cellkärna. Växtceller har cellkärna precis som djurceller.',
    },
    inquiry: 'Mikroskopera lök och ett grönt blad. Rita båda celltyperna och jämför vilka delar som syns och varför.',
    assessment: 'Du visar att du kan området när du kan beskriva cellens delar, jämföra celltyper och förklara celldelning.',
  },

  'Kroppens vävnader och organ': {
    figures: ['organsystem'],
    intro: [
      'Celler med samma uppgift bildar vävnader. Flera vävnader som arbetar tillsammans bildar ett organ, och organ som samverkar bildar ett organsystem. I det här kapitlet lär du dig hur kroppen är uppbyggd i nivåer, från cell till organsystem.',
      'Du ska också kunna förklara varför organen är beroende av varandra för att kroppen ska fungera.',
    ],
    parts: [
      {
        heading: 'Från cell till organsystem',
        paragraphs: [
          'Kroppen är ordnad i nivåer: celler, vävnader, organ och organsystem. Epitelvävnad täcker ytor, muskelvävnad kan dra sig samman, bindväv håller ihop och stödjer, och nervvävnad leder signaler. Tillsammans bygger de upp organ som hjärta, lungor och lever.',
          'Organen samverkar i system. Matsmältningssystemet tar upp näring, cirkulationssystemet transporterar den, andningssystemet tar upp syre och utsöndringssystemet tar bort avfall. Ingen del fungerar länge utan de andra.',
          'Varje nivå har en egen funktion som inte går att se på cellnivå. En muskelcell kan dra ihop sig, men rörelsen kräver att cellerna är ordnade i en vävnad, att vävnaden sitter i ett organ och att organet samverkar med skelettet. Samma sak gäller i tarmens slemhinna: cellerna bildar ett skikt, skiktet klär insidan av tarmen och tillsammans med muskelskiktet sköter det tarmens rörelser. En skada på en nivå märks därför ofta högre upp i hierarkin.',
        ],
      },
      {
        heading: 'Viktiga organsystem',
        paragraphs: [
          'Matsmältningssystemet bryter ned mat och tar upp näring. Cirkulationssystemet transporterar blod med syre och näring. Andningssystemet byter gaser med luften. Rörelseapparaten ger kroppen form och gör att vi kan röra oss, och nervsystemet samordnar allt.',
          'Hormonsystemet reglerar långsamma processer som tillväxt och ämnesomsättning, medan nervsystemet hanterar snabba signaler. Immunförsvaret skyddar mot smittämnen, och njurarna rensar blodet från avfall. Kroppen är ett samarbete mellan många system.',
          'Kroppens organsystem täcker tillsammans alla livsnödvändiga funktioner. Andnings- och blodomloppssystemet levererar syre, matsmältningen ger näring, njurarna renar blodet och nerv- och hormonsystemet samordnar helheten. Varje system har egna organ men delar blod och signalvägar. Njursystemet filtrerar blodet och bildar urin, huden avgränsar kroppen mot omvärlden och immunförsvaret finns utspritt i blod, lymfa och slemhinnor. Tillsammans gör de att kroppen kan hålla temperatur, vätska och sockerhalt inom snäva gränser dygnet runt.',
        ],
      },
      {
        heading: 'Organens samspel',
        paragraphs: [
          'När du springer ökar musklernas behov av syre. Nervsystemet signalerar till hjärtat att slå snabbare och till andningen att öka, så att blodet kan transportera mer syre till musklerna. Samtidigt avges värme, och svettning hjälper till att kyla kroppen.',
          'För att detta ska fungera krävs återkoppling: kroppen mäter ständigt sina egna värden och justerar dem. Det kallas homeostas och gäller temperatur, blodsocker, vattenbalans och pH. Homeostas är ett av de tydligaste bevisen på att organen arbetar som ett system.',
          'Organen påverkar varandra ständigt genom blodets innehåll och nervsignaler. När blodsockret sjunker signalerar levern och bukspottkörteln så att nivån höjs igen. Sådana reglerkretsar gör att kroppen klarar förändringar utan att vi behöver tänka på det.',
        ],
      },
    ],
    concepts: [
      { term: 'vävnad', text: 'En grupp celler med samma uppgift, till exempel muskelvävnad eller nervvävnad.' },
      { term: 'organ', text: 'En del av kroppen som består av flera vävnader och har en bestämd uppgift.' },
      { term: 'organsystem', text: 'Flera organ som samverkar för att utföra en gemensam funktion.' },
      { term: 'homeostas', text: 'Kroppens förmåga att hålla viktiga värden stabila, som temperatur och blodsocker.' },
      { term: 'bindväv', text: 'Vävnad som håller ihop och stödjer kroppens organ.' },
    ],
    example: {
      title: 'Genomfört exempel: följ syret genom kroppen',
      steps: [
        { label: '1. Andning', text: 'Luft med syre tas in i lungorna.' },
        { label: '2. Gasutbyte', text: 'Syret går över till blodet i lungblåsorna.' },
        { label: '3. Transport', text: 'Hjärtat pumpar syrerikt blod ut i kroppen.' },
        { label: '4. Cellerna', text: 'Syret används i cellandningen och koldioxid bildas.' },
        { label: '5. Tillbaka', text: 'Blodet för koldioxiden tillbaka till lungorna och den andas ut.' },
      ],
    },
    connections: [
      'Nivåerna cell–vävnad–organ–organsystem återkommer i alla kapitel om kroppen och gör det lättare att förstå hur organen hänger ihop.',
      'Homeostas förklarar varför kroppen kan fungera trots förändringar i omgivningen.',
    ],
    summary: [
      'Kroppen är uppbyggd i nivåer: celler bildar vävnader, vävnader bildar organ och organ bildar organsystem som samverkar.',
      'Organen är beroende av varandra, och homeostas håller kroppens viktiga värden stabila genom ständig återkoppling.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan cell, vävnad, organ och organsystem.',
      'Kunna ge exempel på fyra vävnadstyper och deras funktion.',
      'Kunna namnge fyra organsystem och deras uppgift.',
      'Kunna förklara hur andning och cirkulation samverkar vid arbete.',
      'Kunna förklara vad homeostas innebär.',
      'Kunna ge ett exempel på återkoppling i kroppen.',
    ],
    process: {
      title: 'Från cell till organsystem',
      steps: [
        { label: '1. Lika celler samlas', text: 'Celler med samma uppgift samlas i grupper och bildar en vävnad. Muskler, nervvävnad och bindväv är exempel på vävnader med olika uppgifter.' },
        { label: '2. Vävnader bygger organ', text: 'Flera vävnader tillsammans bildar ett organ, till exempel magsäcken som består av muskelvävnad, slemhinna och bindväv.' },
        { label: '3. Organ samverkar', text: 'Organ som arbetar mot samma mål bildar ett organsystem, till exempel matsmältningssystemet med mun, magsäck och tarm.' },
        { label: '4. Systemen kopplas ihop', text: 'Organsystemen påverkar varandra genom blod, nerver och hormoner. Matsmältningen behöver blodomloppet för att näringen ska nå cellerna.' },
        { label: '5. Informationsflödet', text: 'Nerver och hormoner skickar signaler mellan systemen så att de anpassar sig. När du springer ökar hjärtat takten samtidigt som andningen blir djupare.' },
        { label: '6. Helheten hålls i balans', text: 'Kroppen reglerar temperatur, sockerhalt och vätska med återkoppling. Avviker ett värde för mycket sätts åtgärder in för att föra det tillbaka.' },
      ],
      note: 'Nivåerna cell, vävnad, organ, organsystem och organism hänger ihop: en skada på cellnivå kan märkas i hela kroppen.',
    },
    model: {
      title: 'Modell: kroppens nivåer',
      formula: 'cell → vävnad → organ → organsystem → organism',
      symbols: [
        { symbol: 'vävnad', meaning: 'grupp av liknande celler med samma uppgift' },
        { symbol: 'organ', meaning: 'del av kroppen som utför en bestämd uppgift, byggd av flera vävnader' },
        { symbol: 'organsystem', meaning: 'flera organ som samverkar kring en funktion' },
        { symbol: 'återkoppling', meaning: 'reglering där resultatet påverkar processen som gav resultatet' },
      ],
      note: 'Sex viktiga organsystem är rörelse-, matsmältnings-, blodomlopps-, andnings-, nerv- och hormonsystemet. De arbetar ständigt tillsammans.',
    },
    misconceptions: [
      { myth: 'Ett organ består av en enda sorts vävnad.', correction: 'De flesta organ består av flera vävnader. Hjärtat innehåller muskelvävnad, bindväv, nerver och kärl.' },
      { myth: 'Organsystemen arbetar var för sig.', correction: 'Systemen är beroende av varandra. Utan blodomloppet skulle syre och näring aldrig nå cellerna.' },
      { myth: 'Huden är inte ett organ.', correction: 'Huden är kroppens största organ och består av flera vävnader. Den skyddar mot smitta, reglerar temperatur och känner beröring.' },
      { myth: 'Kroppen fungerar bäst om inget regleras.', correction: 'Kroppen behöver ständig reglering för att hålla värden stabila. Utan återkoppling skulle temperaturen och sockerhalten variera farligt mycket.' },
    ],

    pitfall: {
      myth: 'Att organen arbetar var för sig och att homeostas betyder att kroppen aldrig förändras.',
      correction: 'Organen samverkar ständigt. Homeostas innebär att värdena hålls inom snäva gränser genom aktiva justeringar, inte att inget förändras.',
    },
    inquiry: 'Mät puls och andningsfrekvens före och efter en kort språngmarsch. Förklara resultatet med samspelet mellan muskler, nervsystem, hjärta och lungor.',
    assessment: 'Du visar att du kan området när du kan beskriva kroppens nivåer och förklara hur organen samverkar för att hålla kroppen i balans.',
  },

  'Matsmältning och näringsupptagning': {
    figures: ['matsmaltning'],
    intro: [
      'Maten måste brytas ned innan kroppen kan använda den. Matsmältningen sker i flera steg från mun till tarm, och varje steg har sin uppgift. I det här kapitlet lär du dig hur maten spjälkas, var näringen tas upp och varför tarmens yta är så viktig.',
      'Du ska också kunna förklara vad enzymer gör och varför maten måste finfördelas innan näringen kan nå cellerna.',
    ],
    parts: [
      {
        heading: 'Matens väg genom kroppen',
        paragraphs: [
          'I munnen tuggas maten sönder och blandas med saliv som innehåller enzymet amylas, som börjar bryta ned stärkelse. Maten sväljs ned genom matstrupen till magsäcken, där saltsyra och enzym fortsätter nedbrytningen och dödar bakterier.',
          'I tunntarmen blandas maten med galla från levern och enzym från bukspottkörteln. Galla delar fett i små droppar så att enzymerna kommer åt, och enzym bryter ned proteiner, fett och kolhydrater till små molekyler. I tjocktarmen tas vatten och salter upp, och resten blir avföring.',
          'Matens väg är ungefär nio meter lång och indelas i mun, matstrupe, magsäck, tunntarm och tjocktarm. Varje del har sin egen miljö: sur i magsäcken och svagt basisk i tunntarmen. Miljön avgör vilka enzymer som kan arbeta där.',
        ],
      },
      {
        heading: 'Näringsupptagning i tunntarmen',
        paragraphs: [
          'Tunntarmen är där det mesta av näringen tas upp. Dess insida har veck och miljontals små utskott, villi, som ger en enorm yta. Varje villi innehåller blodkärl och lymfkärl som tar upp de nedbrutna näringsämnena.',
          'Glukos och aminosyror går direkt ut i blodet och transporteras till levern. Fett tas upp i lymfkärlen och går senare ut i blodet. Upptagningen är effektiv: på några timmar har det mesta av maten passerat tunntarmen och näringen är på väg till cellerna.',
          'Tunntarmens slemhinna har veck, och på vecken sitter miljontals små utskott som kallas villi. Varje utskott innehåller blodkärl och lymfkärl som tar upp näringsämnena. Tillsammans ger vecken och utskotten en yta stor som en tennisplan.',
        ],
      },
      {
        heading: 'Enzymer och näringsämnen',
        paragraphs: [
          'Enzymer är proteiner som påskyndar kemiska reaktioner utan att själva förbrukas. Varje enzym passar bara för ett visst ämne, som en nyckel i ett lås. Amylas bryter stärkelse, proteaser bryter protein och lipaser bryter fett.',
          'Näringsämnena behövs i olika mängder. Kolhydrater och fett ger energi, protein används för att bygga och reparera, och vitaminer och mineraler behövs i små mängder för att kroppen ska fungera. Vatten behövs i stora mängder eftersom alla reaktioner i kroppen sker i vatten.',
          'Enzymerna arbetar vid bestämda temperaturer och pH-värden. I magsäcken fungerar pepsin bäst i sur miljö, medan enzymerna i tunntarmen behöver en mer neutral miljö. Därför blandas maginnehållet med bikarbonat när det når tolvfingertarmen.',
        ],
      },
    ],
    concepts: [
      { term: 'matsmältning', text: 'Nedbrytningen av mat till små molekyler som kroppen kan ta upp.' },
      { term: 'enzym', text: 'Ett protein som påskyndar en kemisk reaktion utan att själv förbrukas.' },
      { term: 'villi', text: 'Små utskott på tunntarmens insida som ökar ytan för näringsupptagning.' },
      { term: 'galla', text: 'En vätska från levern som delar fett i små droppar så att enzymer kan bryta ned det.' },
      { term: 'näringsämne', text: 'Ämne från maten som kroppen behöver, som kolhydrater, protein, fett, vitaminer och mineraler.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en smörgås genom kroppen',
      steps: [
        { label: '1. Munnen', text: 'Tänderna tuggar brödet och amylas börjar bryta stärkelsen.' },
        { label: '2. Magsäcken', text: 'Proteinerna i pålägget bryts ned av saltsyra och enzymer.' },
        { label: '3. Tunntarmen', text: 'Galla delar fettet och enzymer bryter ned kolhydrater, protein och fett.' },
        { label: '4. Upptagning', text: 'Glukos och aminosyror tas upp i blodet, fett i lymfkärlen.' },
        { label: '5. Tjocktarmen', text: 'Vatten tas upp och resten blir avföring.' },
      ],
    },
    connections: [
      'Matsmältningen knyter ihop kemi och biologi: enzymer är kemiska katalysatorer som arbetar i kroppen.',
      'Kapitlet förbereder arbetet med blodomloppet, som transporterar näringen vidare till cellerna.',
    ],
    summary: [
      'Maten spjälkas steg för steg från mun till tarm med hjälp av enzymer, saltsyra och galla. Näringen tas upp i tunntarmen, vars villi ger stor yta.',
      'Näringsämnen har olika uppgifter: energi, byggmaterial och reglering. Vatten behövs för alla reaktioner i kroppen.',
    ],
    exam: [
      'Kunna beskriva matens väg genom matsmältningssystemet.',
      'Kunna förklara vad som händer i magsäcken.',
      'Kunna förklara gallans uppgift.',
      'Kunna förklara varför tunntarmens yta är så stor.',
      'Kunna förklara vad ett enzym gör.',
      'Kunna ange näringsämnenas olika uppgifter.',
    ],
    process: {
      title: 'Matens väg genom kroppen',
      steps: [
        { label: '1. Tugga och blanda', text: 'Tänderna delar maten i mindre bitar och saliven blandas in. Saliven innehåller enzymet amylas som börjar bryta ned stärkelse till socker.' },
        { label: '2. Svälja', text: 'Tungan pressar maten bakåt och matstrupen för den nedåt med hjälp av vågor av muskelsammandragningar. En liten klaff hindrar maten från att hamna i luftstrupen.' },
        { label: '3. Magsäcken blandar', text: 'I magsäcken knådas maten samman med saltsyra och enzymer. Syran dödar många bakterier och enzymet pepsin börjar bryta ned protein.' },
        { label: '4. Tunntarmen bryter ned', text: 'I tunntarmen tillsätts enzymer från bukspottkörteln och galla från levern. Fett delas i små droppar och näringsämnena bryts ned till beståndsdelar som kan tas upp.' },
        { label: '5. Upptagning', text: 'Näringsämnena tas upp genom tunntarmens slemhinna, som har veck och små utskott. Utskotten gör ytan stor, så att upptagningen går snabbt.' },
        { label: '6. Vatten och avfall', text: 'I tjocktarmen tas vatten och salter upp, och resten blir avföring. Hela resan tar ungefär ett dygn, beroende på vad och hur mycket du ätit.' },
      ],
      note: 'Nedbrytningen är både mekanisk och kemisk: tänderna mal sönder maten och enzymerna delar molekylerna så att de kan tas upp i blodet.',
    },
    model: {
      title: 'Modell: enzymer och näringsämnen',
      formula: 'stärkelse → socker | protein → aminosyror | fett → fettsyror och glycerol',
      symbols: [
        { symbol: 'enzym', meaning: 'protein som påskyndar en kemisk reaktion utan att förbrukas' },
        { symbol: 'amylas', meaning: 'enzym i saliven som bryter ned stärkelse' },
        { symbol: 'pepsin', meaning: 'enzym i magsäcken som bryter ned protein' },
        { symbol: 'galla', meaning: 'ämne från levern som delar fett i små droppar' },
      ],
      note: 'Enzymer är specifika: amylas fungerar bara på stärkelse och pepsin bara på protein. Därför behövs flera olika enzymer genom matsmältningen.',
    },
    misconceptions: [
      { myth: 'Maten smälts bara i magsäcken.', correction: 'Nedbrytningen börjar redan i munnen och fortsätter i tolvfingertarmen och tunntarmen. Magsäcken är bara ett av flera steg.' },
      { myth: 'Enzymer förbrukas när de bryter ned mat.', correction: 'Enzymer påskyndar reaktionen men förbrukas inte. Samma enzymmolekyl kan bryta ned många molekyler.' },
      { myth: 'All näring tas upp i magsäcken.', correction: 'Magsäcken bryter ned maten men tar upp mycket lite näring. Den största upptagningen sker i tunntarmen.' },
      { myth: 'Galla bryter ned fett.', correction: 'Galla delar bara fettet i mindre droppar så att enzymet lipas kommer åt. Själva nedbrytningen görs av enzym.' },
    ],

    pitfall: {
      myth: 'Att maten bara passerar genom tarmen och att näringen tas upp i magsäcken.',
      correction: 'Näringen tas upp i tunntarmen, inte i magsäcken. Magsäcken blandar och bryter ned maten, men tar inte upp näring i någon större omfattning.',
    },
    inquiry: 'Undersök hur amylas bryter ned stärkelse genom att blanda saliv eller amylaslösning med stärkelselösning och testa med jodlösning med jämna mellanrum.',
    assessment: 'Du visar att du kan området när du kan beskriva matsmältningens steg, förklara enzymens roll och var näringen tas upp.',
  },

  'Blod, hjärta och kretslopp': {
    figures: ['blodomlopp'],
    intro: [
      'Blodet transporterar syre, näring, hormoner och avfall genom kroppen. Hjärtat pumpar blodet i ett slutet system av blodkärl, och lungorna syresätter det. I det här kapitlet lär du dig hur blodet är uppbyggt, hur hjärtat arbetar och hur blodomloppet är uppdelat.',
      'Du ska också kunna förklara varför pulsen ökar vid arbete och vad som händer vid en blodpropp.',
    ],
    parts: [
      {
        heading: 'Blodets beståndsdelar',
        paragraphs: [
          'Blod består av blodplasma och blodkroppar. Plasman är en vätska som transporterar näring, hormoner och avfallsämnen. Röda blodkroppar innehåller hemoglobin, som binder syre. De är så många att de ger blodet dess röda färg.',
          'Vita blodkroppar är en del av immunförsvaret och bekämpar bakterier och virus. Blodplättar är små cellfragment som hjälper blodet att koagulera när ett kärl skadas, så att blödningen stoppas. Tillsammans gör blodets delar att kroppen kan transportera, försvara och reparera.',
          'Blodet utgör ungefär sju procent av kroppsvikten och består till drygt hälften av plasma. I plasman finns näringsämnen, hormoner, avfall och proteiner som håller vätskan kvar i kärlen. De röda blodkropparna är flest och saknar cellkärna för att få plats med mer hemoglobin.',
        ],
      },
      {
        heading: 'Hjärtat som pump',
        paragraphs: [
          'Hjärtat har fyra kammare: två förmak och två kammare. Det högra hjärtat pumpar syrefattigt blod till lungorna, och det vänstra pumpar syrerikt blod ut i kroppen. Klaffar ser till att blodet bara går åt rätt håll.',
          'Hjärtat slår i en rytm som styrs av en egen impulsbildare, sinusknutan. Vid arbete ökar pulsen eftersom kroppens celler behöver mer syre och snabbare transport av näring. En vuxen har i vila cirka 60–80 slag per minut, men det varierar mellan personer.',
          'Hjärtat är en muskel med fyra rum och fyra klaffar som styr blodets riktning. Klaffarna öppnas och stängs i takt med sammandragningarna och hindrar blodet från att rinna baklänges. Hjärtljudet som hörs i stetoskop uppstår när klaffarna stängs.',
        ],
      },
      {
        heading: 'Blodomloppet och blodkärlen',
        paragraphs: [
          'Blodomloppet består av artärer, kapillärer och vener. Artärer leder blod bort från hjärtat och har tjocka, elastiska väggar. Kapillärer är tunna kärl där utbyte av syre och näring sker med cellerna. Vener leder blodet tillbaka till hjärtat och har klaffar som hindrar bakflöde.',
          'Det finns två kretslopp: det lilla mellan hjärta och lungor och det stora mellan hjärta och kroppens alla celler. Blodet passerar kapillärerna i lungorna för att ta upp syre, och kapillärerna i kroppen för att lämna syre och näring.',
          'Artärer har tjocka, elastiska väggar som klarar högt tryck, medan vener har tunnare väggar och klaffar som hjälper blodet uppåt. Kapillärerna är så tunna att blodkropparna passerar en i taget. Det är bara där som utbytet med vävnaderna sker.',
        ],
      },
    ],
    concepts: [
      { term: 'hemoglobin', text: 'Det röda proteinet i röda blodkroppar som binder och transporterar syre.' },
      { term: 'kapillär', text: 'En mycket tunn blodkärl där utbyte av syre, näring och avfall sker med cellerna.' },
      { term: 'artär', text: 'Ett blodkärl som leder blod bort från hjärtat och har tjocka, elastiska väggar.' },
      { term: 'ven', text: 'Ett blodkärl som leder blodet tillbaka till hjärtat och har klaffar som hindrar bakflöde.' },
      { term: 'puls', text: 'Antalet hjärtslag per minut, som ökar vid arbete för att transportera mer syre.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en syremolekyl',
      steps: [
        { label: '1. Lungorna', text: 'Syret går från lungblåsorna över till blodet.' },
        { label: '2. Hjärtat', text: 'Blodet med syre kommer till vänster förmak och pumpas till vänster kammare.' },
        { label: '3. Ut i kroppen', text: 'Hjärtat pumpar blodet genom artärer till kapillärerna.' },
        { label: '4. Cellerna', text: 'Syret lämnar blodet och används i cellandningen.' },
        { label: '5. Tillbaka', text: 'Blodet med koldioxid går genom vener till höger hjärthalva och vidare till lungorna.' },
      ],
    },
    connections: [
      'Kretsloppet knyter ihop andning, matsmältning och cellandning: blodet är transportvägen mellan organen.',
      'Kapitlet förbereder arbetet med hjärt- och kärlsjukdomar och livsstilens betydelse för hälsan.',
    ],
    summary: [
      'Blodet transporterar syre, näring och avfall. Röda blodkroppar bär syre med hemoglobin, vita blodkroppar försvarar och blodplättar stoppar blödningar.',
      'Hjärtat pumpar blodet i två kretslopp genom artärer, kapillärer och vener, och pulsen ökar vid arbete för att möta cellernas behov.',
    ],
    exam: [
      'Kunna beskriva blodets beståndsdelar och deras uppgifter.',
      'Kunna förklara vad hemoglobin gör.',
      'Kunna beskriva hjärtats fyra kammare och deras uppgift.',
      'Kunna skilja på artärer, kapillärer och vener.',
      'Kunna förklara skillnaden mellan det lilla och det stora kretsloppet.',
      'Kunna förklara varför pulsen ökar vid arbete.',
    ],
    process: {
      title: 'Ett blodvarv genom kroppen',
      steps: [
        { label: '1. Blodet återvänder syrefattigt', text: 'Blod från kroppens vävnader samlas i vener och förs tillbaka mot hjärtat. Det innehåller nu mindre syre och mer koldioxid.' },
        { label: '2. Höger förmak och kammare', text: 'Blodet kommer in i höger förmak och pumpas vidare till höger kammare. Därifrån leds det till lungorna genom lungartären.' },
        { label: '3. Gasutbyte i lungorna', text: 'I lungorna tar blodet upp syre och lämnar koldioxid. Blodet blir syrerikt och återvänder till hjärtats vänstra sida.' },
        { label: '4. Vänster kammare pumpar', text: 'Vänster kammare har tjockast muskelvägg eftersom den ska pumpa blodet ut i hela kroppen. Blodet leds ut i stora kroppspulsådern.' },
        { label: '5. Ut i vävnaderna', text: 'Artärerna grenar sig till allt mindre kärl och slutar i kapillärer, där syre och näring lämnas till cellerna. Samtidigt tas koldioxid och avfall upp.' },
        { label: '6. Tillbaka till hjärtat', text: 'Kapillärerna samlas i vener som för blodet tillbaka. Hjärtat slår ungefär 70 gånger i minuten i vila och ökar vid rörelse.' },
      ],
      note: 'Lilla kretsloppet går mellan hjärta och lungor, stora kretsloppet mellan hjärta och kropp. Blodet passerar alltså hjärtat två gånger per varv.',
    },
    model: {
      title: 'Modell: blodets beståndsdelar',
      formula: 'blod = plasma + röda blodkroppar + vita blodkroppar + blodplättar',
      symbols: [
        { symbol: 'plasma', meaning: 'vätskan som transporterar näring, hormoner och avfall' },
        { symbol: 'röda blodkroppar', meaning: 'celler med hemoglobin som transporterar syre' },
        { symbol: 'vita blodkroppar', meaning: 'celler som försvarar kroppen mot smitta' },
        { symbol: 'blodplättar', meaning: 'fragment som får blodet att koagulera vid sår' },
      ],
      note: 'Hemoglobin ger blodet röd färg och binder syre i lungorna. I vävnaderna släpper det ifrån sig syret eftersom halten där är lägre.',
    },
    misconceptions: [
      { myth: 'Hjärtat pumpar blod åt båda hållen samtidigt i samma kärl.', correction: 'Hjärtat har två halvor som arbetar samtidigt men med olika kretslopp. Höger halva pumpar till lungorna och vänster till kroppen.' },
      { myth: 'Artärer innehåller alltid syrerikt blod.', correction: 'Lungartären leder syrefattigt blod från hjärtat till lungorna. Namnet artär anger kärltyp, inte syrehalt.' },
      { myth: 'Blodet är rött bara när det kommer ut i luften.', correction: 'Blodet är alltid rött, men nyansen skiljer sig något beroende på syrehalten. Det ser mörkare ut i venerna.' },
      { myth: 'Vita blodkroppar transporterar syre.', correction: 'De röda blodkropparna transporterar syre. Vita blodkroppar ingår i immunförsvaret och bekämpar smittämnen.' },
    ],

    pitfall: {
      myth: 'Att alla blodkärl är likadana och att hjärtat pumpar blod åt båda hållen samtidigt i samma kärl.',
      correction: 'Artärer, kapillärer och vener har olika uppbyggnad och uppgift. Blodet går i ett riktat kretslopp med klaffar som hindrar bakflöde.',
    },
    inquiry: 'Mät pulsen i vila, efter 1 minut av hopp och efter 3 minuters vila. Rita ett diagram över pulsens förändring och förklara varför den sjunker igen.',
    assessment: 'Du visar att du kan området när du kan beskriva blodet, hjärtats arbete och blodomloppets väg genom kroppen.',
  },

  'Andning och gasutbyte': {
    figures: ['andning'],
    intro: [
      'Andningen förser blodet med syre och gör sig av med koldioxid. Luften går genom luftvägarna till lungorna, där gasutbytet sker i små lungblåsor med tunna väggar och många blodkärl. I det här kapitlet lär du dig hur andningen fungerar och varför cellandningen kräver syre.',
      'Du ska också kunna förklara skillnaden mellan andning och cellandning och vad som händer vid rökning och luftvägssjukdomar.',
    ],
    parts: [
      {
        heading: 'Luftvägarna och lungorna',
        paragraphs: [
          'Luften passerar näsa, svalg, struphuvud, luftstrupe och bronker innan den når lungblåsorna. Näsan värmer och fuktar luften och fångar upp damm. I lungblåsorna sker gasutbytet genom diffusion över tunna väggar.',
          'Lungorna har cirka 300 miljoner lungblåsor, vilket ger en mycket stor yta för gasutbyte. Syre diffunderar från lungblåsorna in i blodet, och koldioxid diffunderar från blodet ut i lungblåsorna. Sedan andas koldioxiden ut.',
          'Luften passerar näsa, svalg, luftstrupe och bronker innan den når lungblåsorna. Slemhinnan fångar damm och mikroorganismer, och flimmerhår för dem uppåt så att de kan hostas ut. Lungblåsorna är ungefär 300 miljoner och ger en sammanlagd yta på omkring 70 kvadratmeter. Deras väggar är bara en cell tjocka och omges av kapillärer, vilket gör att gasutbytet sker på en bråkdel av en sekund. Röker man förstörs flimmerhåren och fler partiklar når ned i lungorna, vilket ökar risken för infektioner och kroniska sjukdomar.',
        ],
      },
      {
        heading: 'Andningsrörelser',
        paragraphs: [
          'När diafragman drar sig samman och revbenen lyfts blir brösthålan större, trycket sjunker och luft strömmar in. När diafragman slappnar av minskar volymen och luften pressas ut. Det är andningsrörelserna som skapar tryckskillnaden.',
          'Andningsfrekvensen styrs av nervsystemet och anpassas efter behovet. Vid arbete ökar både djup och frekvens, så att mer syre tas upp och mer koldioxid lämnar kroppen. Koldioxidhalten i blodet är den viktigaste signalen för andningscentrum.',
          'Andningen regleras automatiskt av andningscentrum i hjärnstammen. Vid vila räcker ungefär 12 till 16 andetag per minut, men vid hårt arbete kan både djup och frekvens öka kraftigt. Du kan tillfälligt styra andningen med viljan, men regleringen tar över igen. I höjdluft minskar syretrycket, vilket gör att andningen ökar automatiskt trots att luftens sammansättning är densamma.',
        ],
      },
      {
        heading: 'Andning och cellandning',
        paragraphs: [
          'Andning är utbytet av gaser mellan kroppen och luften. Cellandning är den kemiska processen i cellerna där socker och syre bildar koldioxid, vatten och energi. Andningen är alltså transporten, medan cellandningen är förbränningen i cellen.',
          'Rökning skadar flimmerhåren i luftvägarna, så att slem och partiklar inte transporteras bort. Det ökar risken för infektioner och försämrar gasutbytet. Astma och KOL påverkar också luftvägarna och gör det svårare att få tillräckligt med syre.',
          'Cellandningen sker i cellernas mitokondrier och kräver syre. Vid nedbrytningen av socker frigörs energi som cellen kan använda, och koldioxid och vatten bildas som restprodukter. Utan syre fungerar cellandningen bara delvis och mjölksyra bildas i stället. Cellandningen ger mycket mer energi per sockermolekyl än nedbrytningen utan syre, och därför klarar vi inte länge utan luft.',
        ],
      },
    ],
    concepts: [
      { term: 'lungblåsa', text: 'Liten säck i lungorna där gasutbyte mellan luft och blod sker.' },
      { term: 'diffusion', text: 'När partiklar rör sig från ett område med hög koncentration till ett med lägre.' },
      { term: 'diafragma', text: 'Muskeln under lungorna som driver andningen genom att ändra brösthålans volym.' },
      { term: 'cellandning', text: 'Den kemiska process i cellerna där socker och syre bildar koldioxid, vatten och energi.' },
      { term: 'andningsfrekvens', text: 'Antalet andetag per minut, som ökar vid arbete och anpassas efter kroppens behov.' },
    ],
    example: {
      title: 'Genomfört exempel: mät andningsfrekvens',
      steps: [
        { label: '1. Mät i vila', text: 'Räkna andetag under 60 sekunder och anteckna.' },
        { label: '2. Ansträng', text: 'Hoppa jämfota i en minut.' },
        { label: '3. Mät igen', text: 'Räkna andetagen direkt efter ansträngningen.' },
        { label: '4. Vila', text: 'Mät en tredje gång efter två minuters vila.' },
        { label: '5. Förklara', text: 'Frekvensen ökar vid arbete eftersom cellerna behöver mer syre och bildar mer koldioxid.' },
      ],
    },
    connections: [
      'Andningen hänger ihop med blodomloppet, eftersom blodet transporterar gaserna mellan lungor och celler.',
      'Kapitlet knyter ihop fysikens diffusion med biologi och förbereder arbetet med hälsa och livsstil.',
    ],
    summary: [
      'Luften går genom luftvägarna till lungblåsorna, där syre och koldioxid byter plats genom diffusion. Diafragman och revbenen driver andningen.',
      'Andning är transporten av gaser, medan cellandningen är den kemiska processen i cellerna som kräver syre och bildar koldioxid.',
    ],
    exam: [
      'Kunna beskriva luftens väg genom luftvägarna.',
      'Kunna förklara varför lungorna har så många lungblåsor.',
      'Kunna förklara hur diafragman driver andningen.',
      'Kunna förklara skillnaden mellan andning och cellandning.',
      'Kunna förklara vad som händer med andningen vid arbete.',
      'Kunna ge exempel på hur rökning påverkar luftvägarna.',
    ],
    process: {
      title: 'Ett andetag in och ut',
      steps: [
        { label: '1. Impulsen kommer', text: 'När koldioxiden i blodet ökar skickar hjärnstammen signal till andningsmusklerna. Det är koldioxidhalten, inte syrebristen, som främst styr andningen.' },
        { label: '2. Diafragman drar ihop sig', text: 'Mellangärdet, diafragman, drar ihop sig och blir plattare. Samtidigt lyfts revbenen av muskler mellan revbenen, och bröstkorgen vidgas.' },
        { label: '3. Luften strömmar in', text: 'När volymen i bröstkorgen ökar sjunker trycket där, och luft strömmar in genom näsa, luftstrupe och luftrör. Lungorna fylls eftersom trycket utanför är högre.' },
        { label: '4. Gasutbytet sker', text: 'I lungblåsorna diffunderar syre in i blodet och koldioxid ut i luften. Väggarna är mycket tunna och omgivna av kapillärer, vilket gör utbytet snabbt.' },
        { label: '5. Utandning', text: 'Diafragman slappnar av och bröstkorgen sjunker tillbaka. Då ökar trycket i lungorna och luften pressas ut utan att någon muskel behöver arbeta.' },
        { label: '6. Cellandning i vävnaderna', text: 'I cellerna används syret för att frigöra energi ur socker, och koldioxid bildas som avfall. Blodet för koldioxiden tillbaka till lungorna, och varvet börjar om.' },
      ],
      note: 'Andning är två saker: ventilationen som byter luft i lungorna och cellandningen som frigör energi i cellerna. Båda behövs för att kroppen ska fungera.',
    },
    model: {
      title: 'Modell: andning och cellandning',
      formula: 'cellandning: socker + syre → koldioxid + vatten + energi',
      symbols: [
        { symbol: 'ventilation', meaning: 'luftens rörelse in och ut ur lungorna' },
        { symbol: 'diffusion', meaning: 'gasernas rörelse från hög till låg koncentration' },
        { symbol: 'hemoglobin', meaning: 'protein i röda blodkroppar som binder syre' },
        { symbol: 'cellandning', meaning: 'reaktion i cellerna där socker bryts ned med syre och energi frigörs' },
      ],
      note: 'Cellandningen sker dygnet runt i alla celler. Lungorna ser bara till att syret kommer dit och koldioxiden bort.',
    },
    misconceptions: [
      { myth: 'Vi andas för att få syre, och syrebristen styr andningen.', correction: 'Andningen styrs främst av koldioxidhalten i blodet. När koldioxiden ökar blir vi andfådda, även om syrehalten fortfarande är tillräcklig.' },
      { myth: 'Lungorna fyller sig själva med luft som en ballong.', correction: 'Lungorna har ingen egen muskulatur som pumpar luft. Det är diafragman och revbensmusklerna som ändrar trycket så att luften strömmar in.' },
      { myth: 'Andning och cellandning är samma process.', correction: 'Andning är luftens väg in och ut ur kroppen. Cellandning är den kemiska reaktionen i cellerna där energi frigörs.' },
      { myth: 'Vi använder allt syre i luften när vi andas.', correction: 'Utandningsluften innehåller fortfarande ungefär 16 procent syre. Kroppen tar bara upp en del av syret i varje andetag.' },
    ],

    pitfall: {
      myth: 'Att andning och cellandning är samma sak och att lungorna fyller blodet med syre genom att pumpa det.',
      correction: 'Andning är gasutbytet i lungorna, cellandning sker i cellerna. Syret går över till blodet genom diffusion, inte genom pumpning.',
    },
    inquiry: 'Mät hur länge du kan hålla andan före och efter en kort ansträngning. Förklara skillnaden med syrebehov och koldioxidhalt i blodet.',
    assessment: 'Du visar att du kan området när du kan beskriva gasutbytet, förklara andningsrörelserna och skilja andning från cellandning.',
  },

  'Skelett, muskler och rörelse': {
    figures: ['skelett'],
    intro: [
      'Rörelse kräver ett samspel mellan skelett, muskler, leder och nerver. Skelettet ger kroppen form och skyddar organen, musklerna drar i benen och nerverna skickar signalerna. I det här kapitlet lär du dig hur rörelseapparaten är uppbyggd och hur en rörelse går till.',
      'Du ska också kunna förklara varför muskler arbetar i par och varför träning och rätt kost är viktigt för skelett och muskler.',
    ],
    parts: [
      {
        heading: 'Skelettets uppgifter',
        paragraphs: [
          'Skelettet består av cirka 200 ben och har flera uppgifter: det ger kroppen stadga och form, skyddar inre organ, fungerar som fäste för muskler och bildar blodceller i benmärgen. Dessutom lagrar benen mineraler som kalcium och fosfat.',
          'Ben är levande vävnad som ständigt byggs om. Belastning genom rörelse gör benen starkare, medan långvarig inaktivitet gör dem svagare. Därför är fysisk aktivitet viktig för skelettet under hela livet, särskilt under uppväxten.',
          'Skelettet består av ungefär 200 ben som ger kroppen form och skyddar de inre organen. Skallen skyddar hjärnan och revbenen skyddar hjärta och lungor. Benen lagrar dessutom mineraler som kalcium och fosfat och är platsen där blodceller bildas. Rörelse och belastning påverkar benens styrka, medan långvarig vila gör dem svagare eftersom benvävnaden byggs om hela livet.',
        ],
      },
      {
        heading: 'Muskler och leder',
        paragraphs: [
          'Muskler kan dra sig samman och därmed skapa rörelse. Skelettmuskler sitter fästa vid ben med senor. De arbetar i par: när biceps drar sig samman böjs armen, och när triceps drar sig samman sträcks den. En muskel kan bara dra, inte skjuta.',
          'Leder förbinder ben och gör att de kan röra sig. En led har brosk som minskar friktionen och ledvätska som smörjer. Olika leder tillåter olika rörelser: gångjärnsleden i knät böjs åt ett håll, medan kulledens led i höften kan röras åt flera håll.',
          'Leder finns i olika utföranden beroende på vilken rörelse de ska tillåta. Knäet fungerar som ett gångjärn medan axeln kan rotera åt nästan alla håll. Ledband håller benen samman och brosk minskar friktionen mellan benändarna.',
        ],
      },
      {
        heading: 'Nerver, träning och skador',
        paragraphs: [
          'En rörelse börjar med en signal från hjärnan som går via nervceller till muskeln. Signalerna får muskelfibrerna att dra sig samman. Ju fler muskelfibrer som aktiveras, desto starkare blir kraften, och vid snabba rörelser rekryteras fler fibrer.',
          'Regelbunden träning ökar musklernas styrka och uthållighet och förbättrar ledernas rörlighet. Utan återhämtning och näring kan muskler skadas. En sträckning eller bristning uppstår när vävnaden överbelastas, och då behövs vila och gradvis återgång till träning.',
          'Nerver i muskler och leder rapporterar hela tiden läget till hjärnan. Det ger kroppskänsla och gör att rörelser kan finjusteras utan att du tittar. Vid en stukning skadas ledbanden, och läkningen tar längre tid än en vanlig muskelsträckning. Uppvärmning före aktivitet ökar blodflödet i musklerna och minskar risken för sträckningar och stukningar.',
        ],
      },
    ],
    concepts: [
      { term: 'skelett', text: 'Kroppens benstomme som ger stadga, skyddar organ och är fäste för muskler.' },
      { term: 'sena', text: 'Stark vävnad som fäster en muskel vid ett ben.' },
      { term: 'led', text: 'Förbindelse mellan ben som gör att de kan röra sig, med brosk och ledvätska.' },
      { term: 'muskelpar', text: 'Två muskler som verkar åt motsatta håll, som biceps och triceps.' },
      { term: 'benmärg', text: 'Vävnad inuti benen där blodceller bildas.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en armbågsrörelse',
      steps: [
        { label: '1. Känn', text: 'Lägg handen på biceps och böj armen långsamt.' },
        { label: '2. Observera', text: 'Biceps blir hård och kortare, triceps blir mjuk och längre.' },
        { label: '3. Sträck', text: 'Sträck armen och känn hur musklerna byter roll.' },
        { label: '4. Identifiera leden', text: 'Armbågen är en gångjärnsled som bara tillåter böjning åt ett håll.' },
        { label: '5. Slutsats', text: 'Rörelse kräver att muskler arbetar i par och att en led tillåter rörelsen.' },
      ],
    },
    connections: [
      'Rörelseapparaten knyter ihop nervsystemet, musklerna och skelettet och förklarar hur kroppen kan röra sig.',
      'Kapitlet förbereder arbetet med ergonomi, träning och skador i högre årskurser.',
    ],
    summary: [
      'Skelettet ger stadga, skydd och fäste för muskler och bildar blodceller i benmärgen. Muskler arbetar i par och drar i benen via senor.',
      'Leder med brosk och ledvätska gör rörelsen möjlig, och nerver styr musklernas sammandragning. Träning stärker skelett och muskler.',
    ],
    exam: [
      'Kunna ange fyra uppgifter för skelettet.',
      'Kunna förklara varför muskler arbetar i par.',
      'Kunna beskriva hur en led är uppbyggd.',
      'Kunna förklara hur en nervsignal startar en rörelse.',
      'Kunna förklara varför träning stärker skelettet.',
      'Kunna ge exempel på en vanlig idrottsskada och hur den undviks.',
    ],
    process: {
      title: 'Från nervsignal till rörelse',
      steps: [
        { label: '1. Signalen kommer', text: 'En nervsignal når muskelcellerna från ryggmärgen eller hjärnan. Signalen överförs i synapsen med signalsubstans och får muskelcellerna att reagera.' },
        { label: '2. Muskelcellerna förkortas', text: 'Trådar av protein inuti muskelcellen glider in i varandra, så att cellen blir kortare. När många celler förkortas samtidigt drar hela muskeln ihop sig.' },
        { label: '3. Senan drar i benet', text: 'Muskeln sitter fast i benet med en sena. När muskeln blir kortare drar senan benet med sig, och leden böjs.' },
        { label: '4. Motmuskeln slappnar av', text: 'För att rörelsen ska kunna ske måste motmuskeln slappna av. Muskler kan bara dra ihop sig, så ett par behövs för att leden ska kunna röras åt båda hållen.' },
        { label: '5. Energi krävs', text: 'Muskelarbete kräver energi och syre, som blodet levererar. Vid hårt arbete räcker inte syret till och mjölksyra bildas, vilket ger träningsvärk och tyngd i musklerna.' },
        { label: '6. Återhämtning', text: 'Efter arbetet återställs muskelns förråd av energi och protein byggs upp igen. Regelbunden träning gör musklerna starkare och senor och ben tåligare.' },
      ],
      note: 'Skelettet ger stadga och skydd, musklerna sköter rörelsen och lederna fungerar som rörliga fogar. Alla tre behövs för att en rörelse ska fungera.',
    },
    model: {
      title: 'Modell: rörelseapparatens delar',
      formula: 'ben (hävstång) + led (rörelsepunkt) + muskel (motor) + sena (fäste)',
      symbols: [
        { symbol: 'ben', meaning: 'hårt stöd av mineraler och kollagen som ger stadga' },
        { symbol: 'led', meaning: 'fog mellan två ben där rörelse kan ske' },
        { symbol: 'sena', meaning: 'stark bindväv som fäster muskeln vid benet' },
        { symbol: 'motmuskel', meaning: 'muskel som utför rörelsen åt motsatt håll' },
      ],
      note: 'Exempel: när biceps drar ihop sig böjs armbågen, och triceps måste slappna av. När du sträcker armen är det tvärtom.',
    },
    misconceptions: [
      { myth: 'Muskler kan både dra ihop sig och skjuta ut sig.', correction: 'Muskler kan bara dra ihop sig. Rörelsen åt andra hållet sker när motmuskeln drar ihop sig och den första slappnar av.' },
      { myth: 'Ben är döda och stela delar.', correction: 'Ben är levande vävnad med celler, blodkärl och nerver. De byggs ständigt om och läker efter frakturer.' },
      { myth: 'Träning gör bara musklerna större.', correction: 'Träning stärker även senor, ledband och ben och förbättrar hjärtats och lungornas kapacitet. Belastning utan återhämtning ger i stället skador.' },
      { myth: 'Mjölksyra bildas för att musklerna saknar socker.', correction: 'Mjölksyra bildas när syret inte räcker till för att bryta ned sockret fullständigt. Sockret finns där, men syret tar slut vid hårt arbete.' },
    ],

    pitfall: {
      myth: 'Att muskler kan skjuta benen och att ben är död vävnad som inte förändras.',
      correction: 'Muskler kan bara dra sig samman, därför behövs muskelpar. Ben är levande vävnad som byggs om och stärks av belastning.',
    },
    inquiry: 'Palpera biceps och triceps när du böjer och sträcker armen. Rita en enkel modell av hur muskelparet och leden samverkar.',
    assessment: 'Du visar att du kan området när du kan beskriva skelettets, musklernas och ledernas uppgifter och förklara hur rörelse uppstår.',
  },

  'Nervsystemet, hjärnan och sinnena': {
    figures: ['neuron'],
    intro: [
      'Nervsystemet samordnar kroppens alla funktioner. Det tar emot signaler från sinnena, bearbetar dem i hjärnan och skickar instruktioner till muskler och organ. I det här kapitlet lär du dig hur nervsignaler färdas, hur hjärnan är uppbyggd och hur sinnena fungerar.',
      'Du ska också kunna förklara skillnaden mellan det centrala och det perifera nervsystemet och varför reflexer är så snabba.',
    ],
    parts: [
      {
        heading: 'Nervceller och signaler',
        paragraphs: [
          'Nervsystemet består av nervceller, neuron, som kan skicka elektriska signaler. En nervcell har en cellkropp, dendriter som tar emot signaler och en lång utskott, axon, som leder signalen vidare. Signalen hoppar mellan nervceller över små kopplingar, synapser, med hjälp av signalsubstanser.',
          'Det centrala nervsystemet består av hjärna och ryggmärg och bearbetar informationen. Det perifera nervsystemet består av nerver som förbinder kroppen med det centrala systemet. Signalen kan gå mycket snabbt, upp till över 100 meter per sekund i vissa nervfibrer.',
          'Nervceller skiljer sig från andra celler genom sina långa utlöpare. En motorisk nervcell kan ha ett axon som är över en meter långt och når från ryggmärgen ut i foten. Myelinskidan runt axonet isolerar signalen och gör att den går snabbare.',
        ],
      },
      {
        heading: 'Hjärnan och dess delar',
        paragraphs: [
          'Storhjärnan står för tänkande, språk, minne och medvetna rörelser. Den har två halvor med olika specialisering, och ytan har veck som ger plats för många nervceller. Lillhjärnan samordnar rörelser och balans, medan hjärnstammen styr andning, hjärtslag och andra livsviktiga funktioner.',
          'Hjärnan är skyddad av skallbenet och tre hinnor samt av cerebrospinalvätska som dämpar stötar. Den använder ungefär en femtedel av kroppens syre trots att den bara väger cirka 1,4 kilogram. Därför är syrebrist i hjärnan särskilt farlig.',
          'Hjärnan delas in i storhjärna, lillhjärna och hjärnstam. Storhjärnan står för tänkande, språk och medveten styrning, lillhjärnan samordnar rörelser och balans och hjärnstammen reglerar andning och hjärtrytm. Hjärnbarken har veck som ger plats åt många nervceller.',
        ],
      },
      {
        heading: 'Sinnen och reflexer',
        paragraphs: [
          'Sinnesorganen omvandlar signaler från omvärlden till nervimpulser. Ögat tar emot ljus, örat ljud, näsan lukt, tungan smak och huden tryck, temperatur och smärta. Signalerna skickas till hjärnan, som tolkar dem utifrån tidigare erfarenheter.',
          'En reflex är en snabb, omedveten reaktion som går via ryggmärgen utan att först passera hjärnan. Om du rör vid en het platta drar du undan handen innan du hinner tänka. Reflexen skyddar kroppen genom att korta reaktionstiden.',
          'Sinnena omvandlar olika slags energi till nervsignaler som hjärnan kan tolka. Ögat reagerar på ljus, örat på tryckvågor och huden på beröring, värme och smärta. Reflexer är en genväg som sparar tid och skyddar kroppen innan hjärnan hunnit reagera. Signalerna går då via ryggmärgen direkt tillbaka till muskeln, och först efteråt når intrycket hjärnan och upplevs som smärta. Samma typ av automatiska kopplingar styr andning, hjärtrytm och balans utan att vi behöver tänka på dem.',
        ],
      },
    ],
    concepts: [
      { term: 'neuron', text: 'En nervcell som kan ta emot och skicka elektriska signaler.' },
      { term: 'synaps', text: 'Kopplingen mellan två nervceller där signalen överförs med signalsubstanser.' },
      { term: 'centrala nervsystemet', text: 'Hjärnan och ryggmärgen, som bearbetar och samordnar nervsignaler.' },
      { term: 'reflex', text: 'En snabb, omedveten reaktion som går via ryggmärgen utan att först passera hjärnan.' },
      { term: 'cerebrospinalvätska', text: 'Vätska som omger hjärnan och ryggmärgen och dämpar stötar.' },
    ],
    example: {
      title: 'Genomfört exempel: mät reaktionstid',
      steps: [
        { label: '1. Ställ upp', text: 'En person håller en linjal och en annan håller handen vid nollstrecket.' },
        { label: '2. Släpp', text: 'Linjalen släpps utan förvarning och fångas så snabbt som möjligt.' },
        { label: '3. Läs av', text: 'Anteckna hur långt linjalen hann falla.' },
        { label: '4. Upprepa', text: 'Gör fem försök och beräkna medelvärdet.' },
        { label: '5. Förklara', text: 'Tiden beror på synintryck, nervsignal, bearbetning i hjärnan och muskelns svar.' },
      ],
    },
    connections: [
      'Nervsystemet knyter ihop sinnena med musklerna och förklarar hur kroppen reagerar på omvärlden.',
      'Kapitlet förbereder arbetet med hormoner, som är ett långsammare signalsystem.',
    ],
    summary: [
      'Nervsystemet består av nervceller som skickar elektriska signaler. Det centrala nervsystemet är hjärna och ryggmärg, det perifera förbinder dem med kroppen.',
      'Hjärnan bearbetar intryck och styr kroppen, och reflexer går via ryggmärgen för att ge snabba skyddsreaktioner.',
    ],
    exam: [
      'Kunna beskriva hur en nervsignal färdas genom en nervcell.',
      'Kunna skilja på centralt och perifert nervsystem.',
      'Kunna ange tre delar av hjärnan och deras uppgift.',
      'Kunna förklara varför hjärnan är känslig för syrebrist.',
      'Kunna förklara vad en reflex är och varför den är snabb.',
      'Kunna beskriva hur ett sinne omvandlar intryck till nervsignaler.',
    ],
    process: {
      title: 'Från sinnesintryck till reaktion',
      steps: [
        { label: '1. Sinnescellen reagerar', text: 'En sinnescell i huden, ögat eller örat fångar upp ett stimulus, till exempel beröring eller ljus. Cellen omvandlar intrycket till en nervsignal.' },
        { label: '2. Signalen leds inåt', text: 'Signalen färdas längs en nerv till ryggmärgen. Där sorteras den och skickas vidare mot hjärnan för tolkning.' },
        { label: '3. Hjärnan tolkar', text: 'I hjärnbarken tolkas signalen som en känsla, en bild eller ett ljud. Först då blir intrycket till en upplevelse vi är medvetna om.' },
        { label: '4. Beslut fattas', text: 'Hjärnan jämför intrycket med minnen och fattar ett beslut. Signalen skickas tillbaka via nervbanor till muskler eller körtlar.' },
        { label: '5. Reaktionen utförs', text: 'Musklerna får signalen och rörelsen sker. Hela kedjan tar oftast en bråkdel av en sekund eftersom nervsignalen går mycket snabbt.' },
        { label: '6. Reflexer går genvägen', text: 'Vid en reflex skickas signalen direkt från ryggmärgen tillbaka till muskeln utan att passera hjärnan. Därför hinner du dra undan handen innan du känt smärtan.' },
      ],
      note: 'Nervsystemet består av centrala nervsystemet, det vill säga hjärna och ryggmärg, och perifera nerver som förbinder det med kroppen.',
    },
    model: {
      title: 'Modell: nervsignalens väg',
      formula: 'stimulus → sinnescell → nerv → ryggmärg/hjärna → nerv → muskel',
      symbols: [
        { symbol: 'neuron', meaning: 'nervcell som leder elektriska signaler' },
        { symbol: 'synaps', meaning: 'överföringspunkt där signalen går vidare med signalsubstans' },
        { symbol: 'reflex', meaning: 'snabb reaktion som går via ryggmärgen utan att passera hjärnan' },
        { symbol: 'hjärnbark', meaning: 'yttersta lagret av hjärnan där medveten tolkning sker' },
      ],
      note: 'Nervsignalen är elektrisk inuti nervcellen men kemisk mellan cellerna. Den kemiska överföringen gör att signalen bara går i en riktning.',
    },
    misconceptions: [
      { myth: 'Vi använder bara en liten del av hjärnan.', correction: 'Nästan hela hjärnan är aktiv, men olika delar arbetar med olika uppgifter. Områden som skadats kan ibland delvis ersättas av andra.' },
      { myth: 'Reflexer styrs av vilja.', correction: 'Reflexer sker automatiskt och går via ryggmärgen. Därför kan du inte stoppa dem genom att bestämma dig.' },
      { myth: 'Hjärnan känner ingen smärta.', correction: 'Hjärnan saknar egna smärtreceptorer, men hjärnhinnorna och blodkärlen runt hjärnan kan göra ont. Huvudvärk kommer oftast från dessa strukturer.' },
      { myth: 'Nerver läker alltid som hud.', correction: 'Skadade nerver i centrala nervsystemet läker mycket dåligt. Perifera nerver kan däremot växa ut igen, men långsamt.' },
    ],

    pitfall: {
      myth: 'Att alla reaktioner kräver medvetet tänkande och att hjärnan är en enda jämn massa.',
      correction: 'Reflexer går via ryggmärgen utan medvetet tänkande. Hjärnan har specialiserade delar med olika uppgifter.',
    },
    inquiry: 'Genomför reaktionstidstestet med linjal och jämför resultat före och efter att ha gjort något distraherande. Förklara vad som påverkar reaktionstiden.',
    assessment: 'Du visar att du kan området när du kan beskriva nervsignaler, hjärnans delar och hur sinnena och reflexerna fungerar.',
  },

  'Hormoner och puberteten': {
    figures: ['hormoner'],
    intro: [
      'Hormoner är kemiska budbärare som bildas i körtlar och transporteras med blodet. De reglerar långsamma processer som tillväxt, ämnesomsättning och pubertet. I det här kapitlet lär du dig hur hormonsystemet fungerar och vilka förändringar som sker under puberteten.',
      'Du ska också kunna förklara skillnaden mellan hormoner och nervsignaler och varför puberteten börjar vid olika åldrar hos olika personer.',
    ],
    parts: [
      {
        heading: 'Hormoner som signalsystem',
        paragraphs: [
          'Hormoner bildas i endokrina körtlar, som sköldkörteln, bukspottkörteln och binjurarna. De frisätts i blodet och påverkar bara celler som har rätt receptor. Därför kan samma hormon ha olika effekt i olika organ.',
          'Hormonsystemet är långsammare än nervsystemet men verkar längre. Insulin sänker blodsockret genom att få celler att ta upp glukos, och adrenalin höjer pulsen och frigör energi vid stress. Kroppen använder båda systemen för att anpassa sig efter situationen.',
          'Hormonsystemet består av körtlar som avger hormoner direkt till blodet. Eftersom hormonerna färdas med blodet når de hela kroppen, men bara celler med rätt receptor svarar. Det gör att ett enda hormon kan styra en bestämd funktion utan att påverka annat.',
        ],
      },
      {
        heading: 'Pubertetens hormoner',
        paragraphs: [
          'Puberteten startar när hjärnan börjar frisätta signaler till könskörtlarna, som då producerar könshormoner. Hos pojkar ökar testosteron, hos flickor östrogen och progesteron. Hormonerna startar en rad förändringar i kroppen.',
          'Under puberteten växer kroppen snabbt, rösten förändras, kroppsbehåring utvecklas och svettkörtlarna blir mer aktiva. Humöret kan svänga, eftersom hormoner påverkar hjärnan. Puberteten börjar vanligen mellan 9 och 14 års ålder men varierar mycket, och det är normalt att komma olika långt.',
          'Under puberteten ökar halten av könshormoner gradvis. Hormonerna påverkar skelettet, musklerna, huden och fortplantningsorganen, och förändringarna fortsätter under flera år. Att utvecklingen sker i olika takt är normalt och beror på både arv och miljö. Tillväxten pågår i flera år och avslutas när tillväxtzonerna i benen sluter sig.',
        ],
      },
      {
        heading: 'Hälsa under puberteten',
        paragraphs: [
          'Under puberteten ökar behovet av näring och sömn. Kroppen bygger ny vävnad och behöver protein, järn, kalcium och vitaminer. Sömn är viktig eftersom tillväxthormon frisätts under djupsömn, och mindre sömn kan påverka både humör och inlärning.',
          'Personlig hygien blir viktigare när svettkörtlarna blir mer aktiva. Regelbunden dusch, rena kläder och deodorant minskar lukt, och motion och varierad kost med järn och kalcium stödjer både skelett och ork. Beroendeframkallande medel som nikotin, alkohol och narkotika bör undvikas eftersom de påverkar en hjärna som fortfarande utvecklas.',
          'Psykisk hälsa påverkas också av puberteten, och att prata med en vuxen man litar på är ett bra sätt att hantera oro. Att kritiskt granska information om pubertet och hälsa, till exempel i sociala medier, hjälper dig att skilja på fakta och påståenden som saknar stöd.',
          'Sömn, mat och rörelse påverkar hur kroppen klarar pubertetens förändringar. Kroppen behöver mer järn, protein och energi under tillväxten, och regelbunden sömn påverkar hormoner som styr tillväxt. Psykisk hälsa hör hit också, eftersom hormoner påverkar humör och stresskänslighet.',
        ],
      },
    ],
    concepts: [
      { term: 'hormon', text: 'En kemisk budbärare som bildas i en körtel och transporteras med blodet till målceller.' },
      { term: 'testosteron', text: 'Könshormon som ökar hos pojkar under puberteten och styr manliga könsutveckling.' },
      { term: 'östrogen', text: 'Könshormon som ökar hos flickor under puberteten och styr kvinnlig könsutveckling.' },
      { term: 'receptor', text: 'En mottagare på en cell som ett hormon måste binda till för att påverka cellen.' },
      { term: 'endokrin körtel', text: 'En körtel som bildar hormoner och frisätter dem till blodet.' },
    ],
    example: {
      title: 'Genomfört exempel: följ insulinets verkan',
      steps: [
        { label: '1. Måltid', text: 'Efter en måltid stiger blodsockret eftersom glukos tas upp från tarmen.' },
        { label: '2. Signal', text: 'Bukspottkörteln frisätter insulin till blodet.' },
        { label: '3. Verkan', text: 'Cellerna tar upp glukos och blodsockret sjunker.' },
        { label: '4. Lagring', text: 'Överskott lagras som glykogen i levern och musklerna.' },
        { label: '5. Balans', text: 'Blodsockret hålls inom ett snävt intervall genom återkoppling.' },
      ],
    },
    connections: [
      'Hormoner knyter ihop puberteten med fortplantning och förklarar kroppens långsamma reglering.',
      'Kapitlet förbereder arbetet med diabetes, stress och livsstilens betydelse för hälsan.',
    ],
    summary: [
      'Hormoner bildas i körtlar, transporteras med blodet och påverkar bara celler med rätt receptor. De reglerar långsamma processer som tillväxt och ämnesomsättning.',
      'Puberteten styrs av könshormoner och medför kroppsliga och psykiska förändringar. Näring, sömn och hygien blir extra viktiga.',
    ],
    exam: [
      'Kunna förklara vad ett hormon är och hur det transporteras.',
      'Kunna skilja på hormonsystemet och nervsystemet.',
      'Kunna namnge två könshormoner och deras verkan.',
      'Kunna beskriva tre förändringar under puberteten.',
      'Kunna förklara varför sömn är viktig under puberteten.',
      'Kunna förklara hur insulin reglerar blodsockret.',
    ],
    process: {
      title: 'Hormonerna under puberteten',
      steps: [
        { label: '1. Hypofysen startar', text: 'I början av puberteten börjar hypofysen i hjärnan skicka hormoner som påverkar könskörtlarna. Det sker gradvis och startar vid olika ålder hos olika personer.' },
        { label: '2. Könskörtlarna svarar', text: 'Äggstockarna respektive testiklarna börjar bilda könshormoner, östrogen och testosteron. Halten ökar under flera år.' },
        { label: '3. Kroppen förändras', text: 'Hormonerna styr tillväxt, kroppsform, röst och hårväxt. Förändringarna sker i olika takt, och tidpunkten varierar mycket mellan individer.' },
        { label: '4. Tillväxtspurten', text: 'Tillväxthormon och könshormoner samverkar och ger en snabb längdökning. Efter spurten slutar tillväxtzonerna i benen att växa och längden stabiliseras.' },
        { label: '5. Återkoppling reglerar', text: 'Höga halter av könshormoner dämpar hypofysens signaler, så att halten hålls inom ett intervall. Det kallas negativ återkoppling.' },
        { label: '6. Cykeln etableras', text: 'Hos den som har äggstockar börjar menscykeln, styrd av hormoner som varierar över månaden. Cykeln kan vara oregelbunden i början och stabiliseras sedan.' },
      ],
      note: 'Hormoner är kemiska budbärare som färdas med blodet och verkar bara på celler med rätt receptor. De är långsammare än nervsignaler men verkar längre.',
    },
    model: {
      title: 'Modell: hormonsystemet',
      formula: 'körtel → hormon i blodet → receptor på cell → effekt → återkoppling',
      symbols: [
        { symbol: 'hypofys', meaning: 'körtel i hjärnan som styr andra hormonkörtlar' },
        { symbol: 'östrogen', meaning: 'könshormon som bland annat styr äggstockarnas funktion' },
        { symbol: 'testosteron', meaning: 'könshormon som bland annat styr testiklarnas funktion' },
        { symbol: 'receptor', meaning: 'mottagare som bara känner igen ett bestämt hormon' },
      ],
      note: 'Samma hormon kan påverka många organ men bara de celler som har receptorn. Det förklarar varför effekterna kan vara så olika i kroppen.',
    },
    misconceptions: [
      { myth: 'Puberteten börjar vid samma ålder för alla.', correction: 'Startåldern varierar mellan ungefär 8 och 14 år och beror på gener, näring och hälsa. Olika takt är normalt.' },
      { myth: 'Hormoner är bara viktiga under puberteten.', correction: 'Hormoner styr kroppen hela livet, till exempel blodsocker, ämnesomsättning, sömn och stress. Puberteten är bara en period av stora förändringar.' },
      { myth: 'Östrogen finns bara hos flickor och testosteron bara hos pojkar.', correction: 'Båda hormonerna finns hos alla, men i olika mängd. Balansen påverkar kroppens utveckling.' },
      { myth: 'Hormoner verkar direkt där de bildas.', correction: 'Hormoner transporteras med blodet och når hela kroppen. De verkar bara på celler som har rätt receptor.' },
    ],

    pitfall: {
      myth: 'Att puberteten börjar vid exakt samma ålder för alla och att hormoner bara påverkar kroppen, inte humöret.',
      correction: 'Pubertetens start varierar mycket mellan individer, och hormoner påverkar även hjärnan och humöret.',
    },
    inquiry: 'Gör en anonym enkät i klassen om sömnvanor och koppla resultatet till vad du lärt dig om tillväxthormon och pubertet. Diskutera etiska aspekter av att samla in sådan data.',
    assessment: 'Du visar att du kan området när du kan förklara hormonsystemet, pubertetens hormoner och hur livsstil påverkar utvecklingen.',
  },

  'Befruktning, graviditet och fortplantning': {
    figures: ['foster'],
    intro: [
      'Fortplantning gör att livet kan föras vidare. Hos människan bildas äggceller i äggstockarna och spermier i testiklarna. Vid befruktning smälter de samman och bildar en zygot som utvecklas till ett foster. I det här kapitlet lär du dig hur befruktning, graviditet och förlossning går till.',
      'Du ska också kunna förklara menscykeln och varför kunskap om reproduktion är viktig för hälsa och ansvar.',
    ],
    parts: [
      {
        heading: 'Könsceller och befruktning',
        paragraphs: [
          'Äggcellen är en av kroppens största celler och bildas i äggstockarna ungefär en gång per menscykel. Spermier bildas fortlöpande i testiklarna och är mycket små med en lång svans som gör att de kan simma. Båda bär på hälften av arvsmassan.',
          'Vid befruktning smälter en spermie samman med äggcellen i äggledaren. Då bildas en zygot med en komplett uppsättning arvsmassa. Zygoten delar sig snabbt och vandrar ned till livmodern, där den fäster i slemhinnan, vilket kallas implantation.',
          'Könscellerna bildas genom en särskild delning så att de får halva antalet kromosomer. Vid befruktningen återställs det fulla antalet och den nya individen får en blandning av båda föräldrarnas anlag. Det förklarar varför syskon kan bli lika men aldrig identiska.',
        ],
      },
      {
        heading: 'Graviditetens utveckling',
        paragraphs: [
          'Under de första veckorna bildas embryot med alla viktiga organ. Efter cirka åtta veckor kallas det foster. Moder­kakan bildas i livmodern och förbinder fostret med mammans blod, så att syre och näring kan överföras och avfall föras bort.',
          'Fostret ligger i fostervatten som skyddar mot stötar. Graviditeten varar i cirka 40 veckor räknat från sista mensens första dag. Under graviditeten påverkas mamman av hormoner och ökad blodvolym, och regelbundna kontroller följer fostrets utveckling.',
          'Under graviditeten genomgår fostret en rad kritiska perioder. Under de första veckorna bildas nervsystem och hjärta, och då är fostret mest känsligt för skadliga ämnen. Därför avråds gravida från alkohol, rökning och vissa läkemedel. Moderkakan släpper igenom syre och näring men stoppar inte alla skadliga ämnen, och fostrets lever är ännu inte färdigutvecklad. Regelbundna kontroller under graviditeten används för att följa tillväxten och upptäcka avvikelser tidigt.',
        ],
      },
      {
        heading: 'Förlossning, menscykel och ansvar',
        paragraphs: [
          'Vid förlossningen drar livmoderns muskler samman och livmoderhalsen öppnas. Barnet föds vanligen med huvudet först. Efter födelsen klipps navelsträngen av och andningen startar. Bröstmjölk ger näring och antikroppar under den första tiden.',
          'Menscykeln är cirka 28 dagar och styrs av hormoner. Ägglossningen sker ungefär i mitten av cykeln, och om ägget inte befruktas stöts livmoderslemhinnan ut som menstruation. Kunskap om cykeln, preventivmedel och samtycke är viktig för att kunna ta ansvar för sin sexuella hälsa.',
          'Menscykeln styrs av hormoner som varierar i fyra faser under ungefär 28 dagar. Cykeln påverkar äggmognad och livmoderslemhinna och gör graviditet möjlig under vissa dagar. Kunskap om cykeln hör ihop med sexuell hälsa, preventivmedel och ansvar.',
        ],
      },
    ],
    concepts: [
      { term: 'befruktning', text: 'När en spermie och en äggcell smälter samman och bildar en zygot.' },
      { term: 'zygot', text: 'Den första cellen som bildas vid befruktning och som delar sig till ett embryo.' },
      { term: 'moderkaka', text: 'Organ i livmodern som förbinder fostret med mammans blod för utbyte av syre och näring.' },
      { term: 'menscykel', text: 'En hormonstyrd cykel på cirka 28 dagar med ägglossning och menstruation.' },
      { term: 'implantation', text: 'När det tidiga embryot fäster i livmoderslemhinnan.' },
    ],
    example: {
      title: 'Genomfört exempel: räkna på graviditetens längd',
      steps: [
        { label: '1. Utgå från sista mens', text: 'Graviditeten räknas från sista mensens första dag.' },
        { label: '2. Räkna veckor', text: 'Fullgången graviditet är cirka 40 veckor.' },
        { label: '3. Dela in', text: 'Första trimestern 0–12 veckor, andra 13–27, tredje 28–40.' },
        { label: '4. Jämför utveckling', text: 'Organ bildas tidigt, medan fostret mest växer och mognar sent.' },
        { label: '5. Slutsats', text: 'Tidiga veckor är känsliga för påverkan, därför är tidig vård viktig.' },
      ],
    },
    connections: [
      'Fortplantningen knyter ihop hormoner, celler och arv och förklarar hur livet förs vidare.',
      'Kapitlet förbereder arbetet med genetik och utveckling i åk 7–9.',
    ],
    summary: [
      'Vid befruktning smälter en spermie och en äggcell samman till en zygot som utvecklas till embryo och foster. Moderkakan förbinder fostret med mamman.',
      'Graviditeten varar cirka 40 veckor, och menscykeln styrs av hormoner. Kunskap om reproduktion och preventivmedel är en del av ansvarstagande.',
    ],
    exam: [
      'Kunna beskriva hur befruktning går till.',
      'Kunna förklara vad som händer vid implantation.',
      'Kunna förklara moderkakans uppgift.',
      'Kunna beskriva graviditetens tre trimestrar.',
      'Kunna förklara vad som händer vid förlossningen.',
      'Kunna beskriva menscykelns viktigaste faser.',
    ],
    process: {
      title: 'Från befruktning till födsel',
      steps: [
        { label: '1. Ägglossning', text: 'Ungefär en gång per månad mognar ett ägg i en äggstock och lossnar. Det sker ungefär i mitten av menscykeln och styrs av hormoner.' },
        { label: '2. Befruktning', text: 'Om en spermie når ägget i äggledaren kan befruktning ske. Då smälter cellerna samman och bildar en enda cell med en ny kombination av arvsmassa.' },
        { label: '3. Delningar', text: 'Den befruktade cellen delar sig om och om igen medan den vandrar mot livmodern. Efter ungefär en vecka kan den fästa i livmoderväggen.' },
        { label: '4. Organen bildas', text: 'Under de första månaderna bildas de viktigaste organen. Moderkakan bildas och förbinder fostret med mamman genom navelsträngen.' },
        { label: '5. Tillväxt', text: 'Fostret växer och organen mognar, särskilt lungorna. Under de sista månaderna ökar vikten snabbt och fostret rör sig mer sällan eftersom utrymmet minskar.' },
        { label: '6. Förlossning', text: 'Vid förlossningen drar livmodern ihop sig regelbundet och livmoderhalsen öppnar sig. Barnet pressas ut och andas sedan själv för första gången.' },
      ],
      note: 'En graviditet varar ungefär 40 veckor räknat från sista mensens första dag. Fosterutvecklingen delas ofta in i trimester, tre perioder om cirka tre månader.',
    },
    model: {
      title: 'Modell: från ägg till foster',
      formula: 'ägg + spermie → befruktad cell → foster → barn',
      symbols: [
        { symbol: 'äggcell', meaning: 'kvinnans könscell, ungefär en per månad' },
        { symbol: 'spermie', meaning: 'mannens könscell, mycket liten och rörlig' },
        { symbol: 'moderkaka', meaning: 'organ som för över syre och näring från mamman till fostret' },
        { symbol: 'navelsträng', meaning: 'förbindelse mellan foster och moderkaka' },
      ],
      note: 'Fostret andas inte med lungorna utan får syre via moderkakan. Därför kan ett foster inte drunkna i fostervattnet.',
    },
    misconceptions: [
      { myth: 'Fostret andas genom navelsträngen som en slang.', correction: 'Syret diffunderar över moderkakan från mammans blod till fostrets blod. Näring och syre byts ut, men blodet blandas inte.' },
      { myth: 'Befruktningen sker i livmodern.', correction: 'Befruktningen sker vanligtvis i äggledaren. Därefter vandrar den befruktade cellen till livmodern och fäster där.' },
      { myth: 'Ett foster är färdigt redan efter tre månader.', correction: 'De flesta organ är bildade då, men de behöver mogna. Lungorna är ofta det sista som blir färdigt för att barnet ska kunna andas själv.' },
      { myth: 'Menscykeln och graviditeten styrs av samma hormon hela tiden.', correction: 'Flera hormoner samverkar och varierar i cykler. Vid graviditet ändras balansen så att ägglossning och mens uteblir.' },
    ],

    pitfall: {
      myth: 'Att fostret växer i magsäcken och att graviditeten räknas från befruktningsdagen.',
      correction: 'Fostret växer i livmodern, och graviditeten räknas från sista mensens första dag, vilket är cirka två veckor före befruktningen.',
    },
    inquiry: 'Rita en tidslinje över graviditetens 40 veckor och markera när de viktigaste organen bildas. Förklara varför tidig vård är särskilt viktig.',
    assessment: 'Du visar att du kan området när du kan beskriva befruktning, graviditet och förlossning och förklara menscykelns roll.',
  },

  'Bakterier, virus och immunförsvar': {
    figures: ['immunforsvar'],
    intro: [
      'Bakterier och virus finns överallt och kan orsaka sjukdom, men de är också en del av kroppens normala miljö. Kroppen försvarar sig med flera lager: hud och slemhinnor, ospecifika försvar och ett specifikt immunförsvar med antikroppar. I det här kapitlet lär du dig hur smitta sprids och hur kroppen bekämpar den.',
      'Du ska också kunna skilja på bakterier och virus och förklara varför hygien spelar så stor roll.',
    ],
    parts: [
      {
        heading: 'Bakterier och virus',
        paragraphs: [
          'Bakterier är encelliga organismer med egen ämnesomsättning. De flesta är ofarliga eller nyttiga: tarmfloran hjälper till att bryta ned mat och huden har bakterier som konkurrerar ut sjukdomsframkallande arter. Vissa bakterier orsakar sjukdomar som halsfluss och urinvägsinfektion.',
          'Virus är mycket mindre och kan inte föröka sig själva. De måste ta sig in i en värdcell och använda cellens maskineri för att kopiera sig. Det gör virus svåra att bekämpa med läkemedel, eftersom de lever inuti våra egna celler. Influensa, förkylning och covid-19 orsakas av virus.',
          'Bakterier är encelliga och kan leva fritt i mark, vatten och i kroppen. Virus består bara av arvsmassa i ett proteinkapsel och kan inte föröka sig utan en värdcell. Skillnaden förklarar varför läkemedel som tar bort bakterier inte hjälper mot virusinfektioner.',
        ],
      },
      {
        heading: 'Kroppens försvarslinjer',
        paragraphs: [
          'Huden och slemhinnorna är den första barriären. Slem, flimmerhår och magsäckens saltsyra hindrar mikroorganismer från att komma in. Om en bakterie ändå tar sig in möts den av vita blodkroppar som kan äta upp den, vilket är en del av det ospecifika försvaret.',
          'Det specifika immunförsvaret riktar sig mot en bestämd smittämne. B-lymfocyter bildar antikroppar som binder till smittämnet, och T-lymfocyter kan döda infekterade celler. Efter infektionen finns minnesceller kvar, vilket ger ett snabbare svar nästa gång.',
          'Försvaret är uppbyggt i lager: först fysiska hinder, sedan snabba ospecifika celler och sist antikroppar. Ju längre in smittan kommer, desto mer specialiserat blir försvaret. Feber och svullnad är tecken på att det arbetar.',
        ],
      },
      {
        heading: 'Smittspridning och hygien',
        paragraphs: [
          'Smitta sprids genom luften via droppar, genom händer och ytor, via mat och vatten eller genom blod. Droppsmitta från hosta och nysningar kan nå långt, medan kontaktsmitta kräver beröring. Vissa sjukdomar sprids också av djur, så kallade zoonoser.',
          'Hygien är det enklaste och effektivaste skyddet: tvätta händerna med tvål och vatten, hosta i armvecket, undvik att dela glas och stanna hemma vid sjukdom. Vaccin och rent vatten har räddat fler liv än någon annan medicinsk åtgärd i historien.',
          'Smitta sprids genom luft, händer, mat och vatten eller via blod. God handhygien, ventilation och att stanna hemma vid sjukdom minskar spridningen. Vaccination är ett sätt att bygga skydd innan smittan når en.',
        ],
      },
    ],
    concepts: [
      { term: 'bakterie', text: 'En encellig organism med egen ämnesomsättning som kan vara nyttig eller sjukdomsframkallande.' },
      { term: 'virus', text: 'En mycket liten smittämne som bara kan föröka sig inuti en värdcell.' },
      { term: 'antikropp', text: 'Ett protein som bildas av B-lymfocyter och binder specifikt till ett smittämne.' },
      { term: 'immunförsvar', text: 'Kroppens system av celler och proteiner som skyddar mot smittämnen.' },
      { term: 'minnescell', text: 'En lymfocyt som finns kvar efter en infektion och ger snabbare försvar vid ny smitta.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en förkylning',
      steps: [
        { label: '1. Smitta', text: 'Virusdroppar från en nysning landar på en hand eller slemhinna.' },
        { label: '2. Invasion', text: 'Viruset tar sig in i celler i luftvägarna och kopierar sig.' },
        { label: '3. Försvar', text: 'Vita blodkroppar angriper och kroppen får feber för att bromsa viruset.' },
        { label: '4. Antikroppar', text: 'B-lymfocyter bildar antikroppar som hjälper till att oskadliggöra viruset.' },
        { label: '5. Minne', text: 'Minnesceller finns kvar och ger snabbare skydd vid nästa infektion.' },
      ],
    },
    connections: [
      'Immunförsvaret knyter ihop cellbiologi med hälsa och förklarar varför vaccin fungerar.',
      'Kapitlet förbereder arbetet med antibiotikaresistens och global hälsa.',
    ],
    summary: [
      'Bakterier är encelliga organismer med egen ämnesomsättning, medan virus bara kan föröka sig i en värdcell. Kroppen har flera försvarslinjer: hud och slem, ospecifika vita blodkroppar och ett specifikt immunförsvar med antikroppar.',
      'Smitta sprids via luft, händer, mat och blod. Handtvätt, hygien och vaccin är de viktigaste skydden.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan bakterier och virus.',
      'Kunna beskriva kroppens tre försvarslinjer.',
      'Kunna förklara vad antikroppar och minnesceller gör.',
      'Kunna ge fyra exempel på hur smitta sprids.',
      'Kunna ange tre hygienåtgärder som minskar smittspridning.',
      'Kunna förklara varför feber är en del av försvaret.',
    ],
    process: {
      title: 'Från smitta till försvar',
      steps: [
        { label: '1. Smittämnet kommer in', text: 'Bakterier eller virus tar sig in genom sår, luftvägar eller mat. Huden och slemhinnorna är första hindret och stoppar de flesta.' },
        { label: '2. Kroppen upptäcker', text: 'Vita blodkroppar känner igen främmande ytor på smittämnet. De skickar signaler som drar till sig fler försvarsceller till platsen.' },
        { label: '3. Ospecifikt försvar', text: 'Vissa vita blodkroppar äter upp bakterier direkt och kan angripa många slags smitta. Det sker snabbt men utan att minnas smittämnet.' },
        { label: '4. Specifikt försvar', text: 'Andra celler bildar antikroppar som passar exakt till smittämnets yta. Antikropparna binder till smittämnet så att det oskadliggörs.' },
        { label: '5. Minnesceller bildas', text: 'Efter infektionen finns minnesceller kvar i kroppen. Vid nästa möte med samma smitta svarar immunförsvaret snabbare och kraftfullare.' },
        { label: '6. Symtom och återhämtning', text: 'Feber och inflammation är tecken på att försvaret arbetar. När smittan är borta avtar symtomen, och kroppen har fått ett skydd mot just den smittan.' },
      ],
      note: 'Bakterier är levande encelliga organismer som kan föröka sig själva. Virus är mycket mindre och kan bara föröka sig inuti en värdcell.',
    },
    model: {
      title: 'Modell: immunförsvarets nivåer',
      formula: 'barriär → ospecifikt försvar → specifikt försvar → immunologiskt minne',
      symbols: [
        { symbol: 'barriär', meaning: 'hud, slemhinnor och magsyra som hindrar inträngning' },
        { symbol: 'fagocyt', meaning: 'vit blodkropp som äter upp smittämnen' },
        { symbol: 'antikropp', meaning: 'protein som binder specifikt till ett smittämne' },
        { symbol: 'minnescell', meaning: 'cell som ger snabbt svar vid förnyad smitta' },
      ],
      note: 'Immunförsvaret måste skilja på kroppens egna celler och främmande. Om det misstar egna celler för främmande uppstår en autoimmun sjukdom.',
    },
    misconceptions: [
      { myth: 'Virus och bakterier är samma sorts organism.', correction: 'Bakterier är levande celler som kan föröka sig själva. Virus är inte celler och kan bara föröka sig inuti en värdcell.' },
      { myth: 'Feber är ett tecken på att immunförsvaret svikit.', correction: 'Feber är en del av försvaret som gör att kroppen bekämpar smittan bättre. Mycket hög feber är däremot en anledning att söka vård.' },
      { myth: 'Man blir immun mot alla sjukdomar efter en infektion.', correction: 'Immuniteten gäller i regel just det smittämne du mött, och den kan avta med tiden. Därför behövs påfyllnadsdoser av vissa vaccin.' },
      { myth: 'Antibiotika hjälper mot alla infektioner.', correction: 'Antibiotika verkar mot bakterier, inte mot virus. Vid en virusinfektion hjälper antibiotika inte utan kan göra mer skada genom att störa tarmfloran.' },
    ],

    pitfall: {
      myth: 'Att alla bakterier är farliga och att virus kan botas med antibiotika.',
      correction: 'De flesta bakterier är ofarliga eller nyttiga, och antibiotika fungerar inte mot virus eftersom virus inte har egen ämnesomsättning.',
    },
    inquiry: 'Undersök hur effektivt handtvätt minskar bakterier genom att odla avtryck från händer före och efter tvätt på agarplattor. Jämför och förklara.',
    assessment: 'Du visar att du kan området när du kan skilja bakterier från virus, beskriva immunförsvaret och förklara hur smitta förebyggs.',
  },

  'Antibiotika, vaccin och resistens': {
    figures: ['vaccin'],
    intro: [
      'Antibiotika dödar bakterier, och vaccin tränar immunförsvaret att känna igen ett smittämne innan du blir sjuk. Båda har förändrat människans hälsa dramatiskt, men felaktig användning av antibiotika har lett till resistens. I det här kapitlet lär du dig hur läkemedlen fungerar och varför ansvarsfull användning är avgörande.',
      'Du ska också kunna förklara hur resistens uppstår och varför den är ett globalt hot.',
    ],
    parts: [
      {
        heading: 'Antibiotika och hur det verkar',
        paragraphs: [
          'Antibiotika verkar genom att störa bakteriens cellvägg, proteinbildning eller arvsmassa. Eftersom bakterier är encelliga och har egen ämnesomsättning kan läkemedlet träffa dem utan att skada kroppens celler i samma grad. Olika antibiotika verkar mot olika bakterier.',
          'Antibiotika fungerar inte mot virus. Därför ska förkylningar och influensa inte behandlas med antibiotika. Läkaren väljer preparat efter vilken bakterie som misstänks och hur allvarlig infektionen är, och kuren ska fullföljas enligt ordination.',
          'Antibiotika verkar bara på bakterier eftersom den angriper strukturer som människoceller saknar. Penicillin hindrar bakterien från att bygga cellvägg, medan andra sorter stör proteinbildningen. Därför blir bakterierna antingen dödade eller oförmögna att föröka sig. Behandlingen måste passa bakteriens typ, eftersom olika antibiotika angriper olika delar av cellen. Provtagning kan behövas för att avgöra om det verkligen är en bakterieinfektion och vilket läkemedel som fungerar.',
        ],
      },
      {
        heading: 'Vaccin och immunologiskt minne',
        paragraphs: [
          'Ett vaccin innehåller ett ofarligt smittämne eller delar av det, till exempel ett försvagat virus eller ett protein. Immunförsvaret reagerar och bildar antikroppar och minnesceller, men utan att du blir sjuk. Vid en senare infektion är försvaret redan förberett.',
          'Vaccin skyddar inte bara den vaccinerade utan också andra, eftersom smittan får svårare att spridas. När tillräckligt många är vaccinerade uppnås flockimmunitet, vilket skyddar dem som inte kan vaccineras, till exempel spädbarn eller personer med nedsatt immunförsvar.',
          'Immunologiskt minne innebär att kroppen kommer ihåg ett smittämne i många år. Minnescellerna kan snabbt bilda nya antikroppar vid ett nytt möte. Det är samma princip som gör att du sällan får samma sjukdom två gånger.',
        ],
      },
      {
        heading: 'Resistens och ansvar',
        paragraphs: [
          'Resistens uppstår när bakterier med naturliga motståndskraftiga egenskaper överlever och förökar sig. Ju mer antibiotika som används, desto större blir urvalet för resistenta bakterier. Det sker både i vården och i djurhållning, och resistenta bakterier kan spridas mellan människor och djur.',
          'Resistens är ett globalt hot eftersom vanliga infektioner kan bli svårbehandlade. Åtgärderna är att bara använda antibiotika när det behövs, följa ordinationen, förebygga infektioner med hygien och vaccin samt minska onödig användning i djurhållning. Det kräver samarbete mellan länder, och kritisk granskning av information om läkemedel och behandlingar är en del av ett ansvarsfullt förhållningssätt.',
          'Resistens uppstår när bakterier med motståndskraft överlever och förökar sig. Ju mer antibiotika som används, desto större blir urvalet av resistenta bakterier. Därför är restriktiv förskrivning, god hygien i vården och fullföljda kurer viktiga åtgärder.',
        ],
      },
    ],
    concepts: [
      { term: 'antibiotika', text: 'Läkemedel som dödar eller hämmar bakterier genom att störa deras celler.' },
      { term: 'vaccin', text: 'En injektion eller dryck med ofarligt smittämne som tränar immunförsvaret.' },
      { term: 'resistens', text: 'När bakterier blir motståndskraftiga mot den antibiotika som annars dödar dem.' },
      { term: 'flockimmunitet', text: 'När tillräckligt många är immuna att smittan får svårt att spridas i befolkningen.' },
      { term: 'minnescell', text: 'En cell i immunförsvaret som finns kvar efter vaccination eller infektion och ger snabbt skydd.' },
    ],
    example: {
      title: 'Genomfört exempel: följ ett vaccins väg',
      steps: [
        { label: '1. Vaccination', text: 'Ett ofarligt smittämne sprutas in i kroppen.' },
        { label: '2. Igenkänning', text: 'Immunförsvaret känner igen ämnet som främmande.' },
        { label: '3. Bildning', text: 'B-lymfocyter bildar antikroppar och minnesceller.' },
        { label: '4. Avklingning', text: 'Antikroppsnivån sjunker men minnescellerna finns kvar.' },
        { label: '5. Skydd', text: 'Vid verklig smitta bildas snabbt nya antikroppar och sjukdomen stoppas.' },
      ],
    },
    connections: [
      'Vaccin och antibiotika knyter ihop immunförsvaret med folkhälsa och evolution, eftersom resistens är naturligt urval i praktiken.',
      'Kapitlet förbereder arbetet med evolutionära mekanismer i nästa kapitel.',
    ],
    summary: [
      'Antibiotika dödar bakterier men inte virus, och kuren ska följas enligt ordination. Vaccin tränar immunförsvaret att känna igen smittämnen genom minnesceller.',
      'Resistens uppstår genom urval av motståndskraftiga bakterier och är ett globalt hot som kräver ansvarsfull användning av antibiotika.',
    ],
    exam: [
      'Kunna förklara hur antibiotika verkar och varför det inte fungerar mot virus.',
      'Kunna förklara hur ett vaccin ger skydd.',
      'Kunna förklara vad flockimmunitet är.',
      'Kunna förklara hur resistens uppstår.',
      'Kunna ge tre åtgärder som motverkar resistens.',
      'Kunna resonera om varför resistens är ett globalt problem.',
    ],
    process: {
      title: 'Så verkar antibiotika och vaccin',
      steps: [
        { label: '1. Antibiotikan tas upp', text: 'Antibiotika tas som tablett eller ges via dropp och sprids med blodet. Den når bakterierna där infektionen sitter.' },
        { label: '2. Bakteriens process störs', text: 'Antibiotika angriper något som bakterier har men människoceller saknar, till exempel cellväggen. Då kan bakterien inte bygga nytt skal eller föröka sig.' },
        { label: '3. Behandlingen fullföljs', text: 'Kuren ska tas klart även om symtomen försvinner tidigt. Annars kan de mest motståndskraftiga bakterierna överleva och föröka sig.' },
        { label: '4. Vaccinet ges', text: 'Ett vaccin innehåller en ofarlig del av smittämnet eller ett försvagat smittämne. Immunförsvaret reagerar som vid en infektion men utan sjukdom.' },
        { label: '5. Immunförsvaret tränas', text: 'Antikroppar och minnesceller bildas mot smittämnets yta. Vid ett verkligt möte är försvaret redan förberett och stoppar smittan snabbt.' },
        { label: '6. Skyddet följs upp', text: 'Vissa vaccin behöver flera doser eller påfyllnad för att skyddet ska hålla. Om många vaccinerar sig minskar smittan även för dem som inte kan vaccineras.' },
      ],
      note: 'Antibiotikaresistens uppstår när bakterier överlever behandling och förökar sig. Därför ska antibiotika bara användas när det behövs och alltid enligt ordination.',
    },
    model: {
      title: 'Modell: antibiotika och vaccin',
      formula: 'antibiotika → dödar bakterier | vaccin → tränar immunförsvaret',
      symbols: [
        { symbol: 'antibiotika', meaning: 'läkemedel som hämmar bakterier, utan verkan på virus' },
        { symbol: 'resistens', meaning: 'bakteriers förmåga att överleva antibiotika' },
        { symbol: 'vaccin', meaning: 'preparat som ger immunitet utan att orsaka sjukdomen' },
        { symbol: 'flockimmunitet', meaning: 'skydd som uppstår när en stor del av befolkningen är immun' },
      ],
      note: 'Resistens är inte samma sak som att kroppen blir van vid läkemedlet. Det är bakterierna som förändras och blir svårare att behandla.',
    },
    misconceptions: [
      { myth: 'Kroppen kan bli resistent mot antibiotika.', correction: 'Det är bakterierna som blir resistenta, inte människan. Överlevande bakterier förökar sig och för vidare motståndskraften.' },
      { myth: 'Man kan sluta ta antibiotika när man mår bättre.', correction: 'Kuren ska fullföljas enligt ordination. Annars kan resterande bakterier överleva och bli resistenta.' },
      { myth: 'Vaccin ger alltid livslångt skydd.', correction: 'Skyddets längd varierar mellan vaccin och sjukdomar. Vissa behöver påfyllnadsdoser, andra ger skydd i många år.' },
      { myth: 'Vaccin smittar andra med sjukdomen.', correction: 'Vaccin ger inte sjukdomen. De delar som används är ofarliga eller försvagade, och immunförsvaret tränas utan att personen blir sjuk.' },
    ],

    pitfall: {
      myth: 'Att man blir sjuk av vaccinet och att det är bra att ta antibiotika för säkerhets skull.',
      correction: 'Vaccin ger ett förberett immunförsvar utan sjukdomen. Onödig antibiotikaöveranvändning gör att resistenta bakterier gynnas och skadar alla på sikt.',
    },
    inquiry: 'Läs en patientskylt eller informationsblad om antibiotikaresistens och sammanfatta tre åtgärder som patienter kan bidra med. Diskutera varför följsamhet spelar roll.',
    assessment: 'Du visar att du kan området när du kan förklara antibiotika, vaccin och resistens och resonera om ansvar och konsekvenser.',
  },

  'Evolution och naturligt urval': {
    figures: ['anpassning'],
    intro: [
      'Alla arter förändras över tid. Evolutionen bygger på variation, ärftlighet och naturligt urval: individer med egenskaper som passar miljön överlever oftare och får fler avkommor, så egenskaperna blir vanligare i nästa generation. I det här kapitlet lär du dig hur evolutionen fungerar.',
      'Du ska också kunna förklara hur nya arter kan bildas och varför evolutionen är en vetenskaplig förklaring som bygger på bevis.',
    ],
    parts: [
      {
        heading: 'Variation och ärftlighet',
        paragraphs: [
          'Inom en art finns variation i egenskaper som storlek, färg och motståndskraft mot sjukdomar. Variationen uppstår genom mutationer i arvsmassan och genom att föräldrars arv blandas vid fortplantningen. Utan variation kan urval inte ske.',
          'Bara ärftliga egenskaper kan föras vidare. En egenskap som beror på miljön, till exempel att en hund är vältränad, förs inte vidare till avkomman. Det är kombinationen av variation och ärftlighet som gör att urval kan förändra en population över generationer.',
          'Variation uppstår genom mutationer och genom att anlag blandas vid fortplantningen. Ärftligheten gör att vissa egenskaper förs vidare till nästa generation. Utan variation skulle naturligt urval inte kunna förändra något alls. Mutationer uppstår slumpmässigt, medan blandningen av anlag vid befruktningen gör att syskon blir olika varandra.',
        ],
      },
      {
        heading: 'Naturligt urval och anpassning',
        paragraphs: [
          'Naturligt urval innebär att individer med egenskaper som passar miljön bättre får fler avkommor. Om miljön förändras kan andra egenskaper bli fördelaktiga. Efter många generationer blir dessa egenskaper vanligare, och populationen är anpassad till sin miljö.',
          'Anpassningar kan vara kroppsliga, som pälsens färg eller näbbens form, eller beteendemässiga, som när djur söker skydd. Ett klassiskt exempel är pepparmottens färg under industrialismen, där mörka fjärilar blev vanligare i sotiga områden eftersom de var svårare att upptäcka.',
          'En anpassning är en egenskap som ökar chansen att överleva och föröka sig i en viss miljö. Kamouflagefärg, tjock päls och långa rötter är exempel på anpassningar. De har uppstått genom att individer med egenskapen fått fler avkommor, inte genom medveten förändring.',
        ],
      },
      {
        heading: 'Artbildning och bevis',
        paragraphs: [
          'En art definieras ofta som en grupp organismer som kan få fertil avkomma med varandra. Om populationer isoleras geografiskt kan de utvecklas åt olika håll. Efter tillräckligt lång tid kan de inte längre få avkomma tillsammans, och då har en ny art bildats.',
          'Bevis för evolutionen finns i fossil, i jämförelser av arvsmassa mellan arter och i observationer av snabba evolutionära förändringar hos bakterier och insekter. Att resistens mot antibiotika utvecklas är evolution som sker inom loppet av år, vilket gör principen direkt observerbar.',
          'Bevis för evolutionen finns i fossil, i organismers uppbyggnad och i arvsmassans likheter. När populationer isoleras kan de utvecklas till skilda arter. Det tar oftast mycket lång tid, men vid snabb miljöförändring kan urvalet gå fortare.',
        ],
      },
    ],
    concepts: [
      { term: 'evolution', text: 'Förändring av arter över tid genom variation, ärftlighet och urval.' },
      { term: 'naturligt urval', text: 'När individer med fördelaktiga egenskaper får fler avkommor så att egenskaperna blir vanligare.' },
      { term: 'anpassning', text: 'En egenskap som gör en organism bättre lämpad för sin miljö.' },
      { term: 'art', text: 'En grupp organismer som kan få fertil avkomma med varandra.' },
      { term: 'mutation', text: 'En förändring i arvsmassan som kan ge upphov till ny variation.' },
    ],
    example: {
      title: 'Genomfört exempel: simulera naturligt urval',
      steps: [
        { label: '1. Förbered', text: 'Sprid ut färgade papperslappar på ett grönt och ett brunt underlag.' },
        { label: '2. Jaga', text: 'En person plockar snabbt upp lappar under tio sekunder.' },
        { label: '3. Räkna', text: 'Räkna hur många lappar av varje färg som blev kvar på varje underlag.' },
        { label: '4. Upprepa', text: 'Låt de kvarvarande lapparna föröka sig och upprepa flera gånger.' },
        { label: '5. Slutsats', text: 'De lappar som syns minst mot underlaget överlever oftare, precis som i naturen.' },
      ],
    },
    connections: [
      'Evolutionen knyter ihop genetik, ekologi och artkunskap och förklarar både mångfald och resistens.',
      'Kapitlet förbereder arbetet med livets historia och släktskap i högre årskurser.',
    ],
    summary: [
      'Evolution bygger på variation, ärftlighet och naturligt urval. Individer med fördelaktiga egenskaper får fler avkommor, och egenskaperna blir vanligare över generationer.',
      'Nya arter kan bildas när populationer isoleras och utvecklas åt olika håll. Fossil, arvsmassa och snabba förändringar hos bakterier är bevis för evolutionen.',
    ],
    exam: [
      'Kunna förklara vad naturligt urval innebär.',
      'Kunna förklara varför variation är nödvändig för evolution.',
      'Kunna skilja på ärftliga och miljöbetingade egenskaper.',
      'Kunna ge ett exempel på en anpassning.',
      'Kunna förklara hur en ny art kan bildas.',
      'Kunna ge tre typer av bevis för evolutionen.',
    ],
    process: {
      title: 'Naturligt urval steg för steg',
      steps: [
        { label: '1. Variation finns', text: 'Individer i en population är aldrig identiska. Skillnader i egenskaper beror på ärftliga anlag och på miljön.' },
        { label: '2. Fler föds än överlever', text: 'Varje generation producerar fler ungar än vad miljön kan försörja. Det uppstår konkurrens om föda, plats och partner.' },
        { label: '3. Urval sker', text: 'Individer med egenskaper som passar miljön bättre överlever oftare och får fler ungar. Andra dör eller får färre avkommor.' },
        { label: '4. Anlagen förs vidare', text: 'De gynnsamma anlagen ärvs och blir vanligare i nästa generation. Egenskapen ökar gradvis i populationen.' },
        { label: '5. Miljön ändras', text: 'När miljön förändras skiftar också vilka egenskaper som är fördelaktiga. Det som var en fördel kan bli en nackdel.' },
        { label: '6. Ny art kan bildas', text: 'Om populationer isoleras från varandra under lång tid kan de utvecklas åt olika håll. Till slut kan de inte längre få fertil avkomma och räknas som skilda arter.' },
      ],
      note: 'Naturligt urval verkar på individer men förändrar populationen över generationer. Individen anpassar sig inte medvetet, det är ärftliga egenskaper som väljs ut.',
    },
    model: {
      title: 'Modell: evolutionens mekanismer',
      formula: 'variation + ärftlighet + urval + tid = evolution',
      symbols: [
        { symbol: 'variation', meaning: 'skillnader mellan individer i en population' },
        { symbol: 'ärftlighet', meaning: 'att egenskaper förs vidare till avkomman' },
        { symbol: 'urval', meaning: 'att vissa individer får fler avkommor än andra' },
        { symbol: 'artbildning', meaning: 'att en population delas i två som inte längre kan få gemensam avkomma' },
      ],
      note: 'Evolution är ingen plan eller strävan mot det bästa. Det är ett resultat av att vissa anlag råkar passa nuvarande miljö bättre.',
    },
    misconceptions: [
      { myth: 'Individer anpassar sig och förändras för att överleva.', correction: 'Individer förändras inte ärftligt under sin livstid. Det är populationen som förändras när vissa anlag blir vanligare.' },
      { myth: 'Evolutionen går alltid mot mer avancerade organismer.', correction: 'Det finns ingen bestämd riktning. Anpassningar är relaterade till miljön, och enklare former kan vara bättre anpassade.' },
      { myth: 'Människan härstammar från dagens apor.', correction: 'Människan och dagens apor har en gemensam förfader långt tillbaka. Vi härstammar inte från dem utan delar släktskap med dem.' },
      { myth: 'En egenskap som är bra för arten utvecklas för att arten behöver den.', correction: 'Urvalet sker genom att individer får olika många avkommor. Arten har ingen avsikt, och behov i sig skapar inga nya anlag.' },
    ],

    pitfall: {
      myth: 'Att djur kan anpassa sig medvetet och att evolutionen sker inom en generation.',
      correction: 'Individer förändras inte medvetet. Urvalet sker på befintlig variation och förändringar blir synliga först efter många generationer.',
    },
    inquiry: 'Genomför urvalssimuleringen med papperslappar och rita ett diagram över hur andelen av varje färg förändras över generationerna.',
    assessment: 'Du visar att du kan området när du kan förklara urval, variation och artbildning och hänvisa till bevis för evolutionen.',
  },

  'Livets historia och fossil': {
    figures: ['fossil'],
    intro: [
      'Jorden är ungefär 4,6 miljarder år gammal, och livet har funnits i minst 3,5 miljarder år. Under den tiden har livet gått från encelliga organismer i havet till ett myllrande liv på land. Fossil är spår av forntida liv och ger oss en tidslinje över utvecklingen.',
      'I det här kapitlet lär du dig hur fossil bildas, hur geologer daterar dem och vilka stora händelser som präglat livets historia.',
    ],
    parts: [
      {
        heading: 'Hur fossil bildas',
        paragraphs: [
          'Fossil bildas när rester av organismer bevaras i sediment. När ett djur dör kan skelett eller skal begravas i lera eller sand innan det bryts ned. Med tiden pressas sedimentet samman till bergart, och mineraler ersätter gradvis det organiska materialet.',
          'Fossil är vanligast från organismer med hårda delar som skal, ben och tänder. Mjukvävnad bevaras sällan, men i undantagsfall har hela djur bevarats i is, tjära eller bärnsten. Spårfossil, som fotavtryck och bohål, visar hur djuren levde.',
          'Fossil bildas när hårda delar bevaras i sediment och mineraler ersätter dem. Avtryck av fotspår, bon och blad räknas också som fossil. Fossil ger direkta bevis för vilka arter som levt under olika perioder.',
        ],
      },
      {
        heading: 'Datering och tidsperioder',
        paragraphs: [
          'Geologer delar in jordens historia i perioder. Relativ datering bygger på att lager längst ned är äldst, medan absoluta metoder mäter radioaktiva isotoper för att få en ålder i år. Kol-14 används för relativt unga fynd, medan andra isotoper används för miljontals år.',
          'De stora tidsperioderna är indelade efter typiska livsformer. Under paleozoikum utvecklades fiskar, växter och djur på land. Mesozoikum kallas dinosauriernas tid, och kenozoikum är däggdjurens tid, då människan uppstod för bara några hundratusen år sedan.',
          'Jordens historia delas in i perioder som paleozoikum, mesozoikum och kenozoikum. Gränserna bygger på stora förändringar i fossilens sammansättning. Med radiometrisk datering kan åldern bestämmas i miljoner år. Jordens ålder anges till ungefär 4,6 miljarder år, och de äldsta livstecknen är omkring 3,5 miljarder år gamla.',
        ],
      },
      {
        heading: 'Massutdöenden och livets förändring',
        paragraphs: [
          'Vid flera tillfällen har en stor del av livet på jorden dött ut. Det mest kända inträffade för cirka 66 miljoner år sedan, då ett asteroidnedslag och kraftiga vulkanutbrott ledde till att dinosaurierna dog ut. Däggdjuren kunde då sprida sig i de lediga nischerna.',
          'Massutdöenden visar att livet är känsligt för snabba förändringar men också att det återhämtar sig. Idag talar forskare om en pågående utdöendevåg som orsakas av människan genom habitatförlust, klimatförändringar och överfiske, vilket gör kunskapen om tidigare utdöenden direkt relevant.',
          'Vid massutdöenden försvinner en stor del av arterna under kort tid. Efter varje sådan händelse har nya grupper kunnat ta över lediga platser. Dinosauriernas försvinnande gav till exempel däggdjuren nya möjligheter.',
        ],
      },
    ],
    concepts: [
      { term: 'fossil', text: 'Bevarade rester eller spår av forntida organismer i bergarter.' },
      { term: 'sediment', text: 'Material som sand, lera och slam som avlagras och med tiden bildar bergart.' },
      { term: 'relativ datering', text: 'Att bestämma ålder genom att jämföra lagerföljder, där lägre lager är äldre.' },
      { term: 'massutdöende', text: 'En period då en stor del av jordens arter dör ut under kort tid.' },
      { term: 'geologisk period', text: 'En indelning av jordens historia efter typiska livsformer och händelser.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en lagerföljd',
      steps: [
        { label: '1. Bygg lager', text: 'Lägg sand, lera och grus i lager i en genomskinlig burk.' },
        { label: '2. Placera fynd', text: 'Lägg olika föremål i olika lager som föreställer fossil.' },
        { label: '3. Anta', text: 'Föremålet i det nedersta lagret är äldst enligt relativ datering.' },
        { label: '4. Stör lagren', text: 'Rör om och diskutera varför störda lager är svårare att tolka.' },
        { label: '5. Slutsats', text: 'Lagerföljder ger ordning i tiden, men bara om de är ostörda.' },
      ],
    },
    connections: [
      'Livets historia knyter ihop evolution, geologi och artkunskap och visar hur långsamma processer kan ge stora förändringar.',
      'Kunskaperna om massutdöenden gör det möjligt att förstå den pågående förlusten av biologisk mångfald.',
    ],
    summary: [
      'Fossil bildas när rester begravs i sediment och mineraliseras. Relativ och absolut datering ger en tidslinje över livets utveckling.',
      'Massutdöenden har flera gånger förändrat livet på jorden, och dagens artförlust liknar tidigare utdöenden.',
    ],
    exam: [
      'Kunna förklara hur fossil bildas.',
      'Kunna förklara varför fossil av organismer med skal och ben är vanligast.',
      'Kunna skilja på relativ och absolut datering.',
      'Kunna namnge tre stora geologiska tidsperioder och något som kännetecknar dem.',
      'Kunna förklara vad ett massutdöende är.',
      'Kunna resonera om varför dagens artförlust är allvarlig.',
    ],
    process: {
      title: 'Hur ett fossil blir till',
      steps: [
        { label: '1. Organismen dör', text: 'Ett djur eller en växt dör och sjunker ned i slam, sand eller lera. Ju snabbare den begravs, desto större chans att något bevaras.' },
        { label: '2. Mjuka delar försvinner', text: 'Kött och mjuka vävnader bryts ned av bakterier och syre. Det är i första hand hårda delar som ben, skal och tänder som kan bevaras.' },
        { label: '3. Sediment täcker', text: 'Nya lager av sediment läggs ovanpå och trycker samman de underliggande lagren. Syretillförseln stängs av, vilket bromsar nedbrytningen.' },
        { label: '4. Mineraler ersätter', text: 'Vatten med lösta mineraler tränger in i benen och ersätter dem långsamt. Materialet omvandlas till sten medan formen bevaras.' },
        { label: '5. Lager pressas till berg', text: 'Under lång tid pressas sedimenten samman till bergart. Rörelser i jordskorpan kan sedan lyfta lagren uppåt så att de syns på ytan.' },
        { label: '6. Fyndet friläggs', text: 'Vittring och erosion, eller ett medvetet utgrävning, blottlägger fossilet. Fyndets läge i lagerföljden ger en relativ ålder.' },
      ],
      note: 'Fossil bildas bara under särskilda förhållanden. Därför är fynden ofta ofullständiga och ger en luckor i bilden av livets historia.',
    },
    model: {
      title: 'Modell: datera ett fynd',
      formula: 'relativ ålder från lagerföljd + absolut ålder från radioaktivt sönderfall',
      symbols: [
        { symbol: 'lagerföljd', meaning: 'principen att underliggande lager är äldre än överliggande' },
        { symbol: 'relativ datering', meaning: 'att bestämma ordningen mellan fynd utan exakt ålder' },
        { symbol: 'absolut datering', meaning: 'att bestämma ålder i år med hjälp av mätmetoder' },
        { symbol: 'halveringstid', meaning: 'tiden det tar för hälften av ett radioaktivt ämne att sönderfalla' },
      ],
      note: 'Kol-14 används för organiskt material upp till cirka 50 000 år. För äldre bergarter används andra grundämnen med längre halveringstid.',
    },
    misconceptions: [
      { myth: 'Alla döda organismer blir fossil.', correction: 'Fossilbildning kräver snabb begravning och rätt kemiska förhållanden. De allra flesta organismer bryts ned helt utan att lämna spår.' },
      { myth: 'Fossil är alltid hela skelett.', correction: 'Oftast bevaras bara delar som ben, tänder eller skal. Spår som fotavtryck och avtryck av löv kan också bli fossil.' },
      { myth: 'Ett fossil är själva djuret, bevarat som det var.', correction: 'Det som bevaras är ofta mineraler som ersatt benen. Formen finns kvar, men materialet har bytts ut mot sten.' },
      { myth: 'Alla lager på en plats har samma ålder.', correction: 'Lager avsätts efter varandra, så åldern varierar. Ett fynds läge i lagerföljden avgör dess relativa ålder.' },
    ],

    pitfall: {
      myth: 'Att alla döda djur blir fossil och att fossil kan bildas i vilken jord som helst.',
      correction: 'Fossil bildas bara under särskilda förhållanden, oftast när hårda delar snabbt begravs i sediment. De flesta organismer lämnar inga spår efter sig.',
    },
    inquiry: 'Bygg en lagerföljd med föremål som fossil och låt en kamrat tolka ordningen. Diskutera vilka felkällor som finns när lager är störda.',
    assessment: 'Du visar att du kan området när du kan förklara fossilbildning, datering och livets stora händelser.',
  },

  'Ekosystemets energi och ämnens kretslopp': {
    figures: ['naringsvav'],
    intro: [
      'I ett ekosystem flödar energi i en riktning medan ämnen cirkulerar. Solens energi fångas av växterna och förs vidare genom näringskedjan, men en del förloras som värme vid varje steg. Ämnena, som kol, kväve och vatten, återanvänds däremot om och om igen.',
      'I det här kapitlet lär du dig skillnaden mellan energiflöde och ämneskretslopp och varför ekosystemet inte kan återvinna energin.',
    ],
    parts: [
      {
        heading: 'Energins väg genom ekosystemet',
        paragraphs: [
          'Växterna fångar cirka en procent av solenergin genom fotosyntesen och lagrar den som kemisk energi i socker. När en växtätare äter växten får den en del av energin, men mycket har redan använts i växtens cellandning och förlorats som värme.',
          'Vid varje steg i näringskedjan förloras energi, och därför är näringskedjorna korta. En toppkonsument får bara en liten del av solens ursprungliga energi, vilket förklarar varför det finns få rovdjur jämfört med växtätare. Energin kan inte återvinnas, den måste hela tiden fyllas på från solen.',
          'Energin börjar som solstrålning och omvandlas i fotosyntesen till kemisk energi. I varje steg i näringskedjan används energi och en del lämnar systemet som värme. Det är därför näringskedjor sällan har mer än fyra eller fem nivåer.',
        ],
      },
      {
        heading: 'Kolets och kvävets kretslopp',
        paragraphs: [
          'Kolet cirkulerar mellan luft, växter, djur och mark. Växterna tar upp koldioxid och bygger socker, djuren får kol genom maten och avger koldioxid via cellandning. Nedbrytare bryter ned döda organismer och frigör kolet igen. Förbränning av fossila bränslen tillför kol som varit bundet i miljontals år.',
          'Kväve behövs för proteiner och arvsmassa men kan inte användas direkt av de flesta växter. Kvävefixerande bakterier omvandlar luftens kväve till former som växterna kan ta upp. Andra bakterier gör om kväveföreningar tillbaka till kvävgas i luften, vilket sluter kretsloppet.',
          'Kolet cirkulerar mellan luft, växter, djur och mark, och kvävet måste omvandlas av bakterier för att växterna ska kunna använda det. Båda kretsloppen påverkas av människan. Fossil förbränning tillför kol till luften och gödsling tillför kväve till mark och vatten.',
        ],
      },
      {
        heading: 'Störningar i kretsloppen',
        paragraphs: [
          'Människan påverkar kretsloppen på flera sätt. Gödsling tillför kväve och fosfor som kan läcka ut i vattendrag, orsaka övergödning och syrebrist i sjöar. Förbränning av fossila bränslen ökar koldioxiden i atmosfären och rubbar kolets balans.',
          'Ekosystem klarar viss påverkan men har gränser. Naturen ger oss dessutom ekosystemtjänster som pollinering, vattenrening och lagring av kol, vilka vi är beroende av och som försvagas när ekosystemen skadas. När gränserna överskrids förändras arters livsvillkor och biologisk mångfald minskar. Att förstå kretsloppen är därför avgörande för att kunna bedöma miljöproblem och hitta åtgärder som fungerar på sikt.',
          'Övergödning uppstår när för mycket näring hamnar i sjöar och hav, vilket ger algblomning och syrebrist. Försurning och klimatförändringar påverkar också kretsloppen. Åtgärder handlar om att minska utsläpp och behålla naturliga marker intakta.',
        ],
      },
    ],
    concepts: [
      { term: 'energiflöde', text: 'Energins enkelriktade väg genom ekosystemet, där en del förloras som värme vid varje steg.' },
      { term: 'ämneskretslopp', text: 'När ämnen som kol, kväve och vatten cirkulerar och återanvänds i ekosystemet.' },
      { term: 'nedbrytare', text: 'Organismer som bryter ned döda växter och djur och frigör näringsämnen.' },
      { term: 'kvävefixering', text: 'När bakterier omvandlar luftens kvävgas till former som växterna kan använda.' },
      { term: 'övergödning', text: 'När tillförsel av näringsämnen ger kraftig algväxt som leder till syrebrist i vatten.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna energiförlusten',
      steps: [
        { label: '1. Utgå från producerande växt', text: 'Anta att växten lagrar 10 000 enheter energi från solen.' },
        { label: '2. Första steget', text: 'En växtätare får i sig cirka 1 000 enheter, resten har gått förlorat i växtens livsprocesser.' },
        { label: '3. Andra steget', text: 'Ett rovdjur får cirka 100 enheter av växtätaren.' },
        { label: '4. Tredje steget', text: 'En toppkonsument får bara cirka 10 enheter.' },
        { label: '5. Slutsats', text: 'Energin minskar kraftigt i varje steg, vilket begränsar hur många nivåer en näringskedja kan ha.' },
      ],
    },
    connections: [
      'Kapitlet knyter ihop fotosyntes, cellandning och ekologi och förklarar varför näringskedjor är korta.',
      'Ämneskretsloppen förklarar miljöproblem som övergödning och klimatförändring och kopplar till hållbar utveckling.',
    ],
    summary: [
      'Energin flödar åt ett håll genom ekosystemet och minskar vid varje steg, eftersom en del förloras som värme. Därför är näringskedjorna korta.',
      'Ämnen som kol, kväve och vatten kretsar och återanvänds. Mänsklig påverkan kan rubba kretsloppen och skada ekosystemen.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan energiflöde och ämneskretslopp.',
      'Kunna förklara varför näringskedjor är korta.',
      'Kunna beskriva kolets kretslopp i fyra steg.',
      'Kunna förklara varför kvävefixering behövs.',
      'Kunna förklara vad nedbrytare gör.',
      'Kunna förklara hur övergödning uppstår och vilka följder den får.',
    ],
    process: {
      title: 'Energins väg genom ett ekosystem',
      steps: [
        { label: '1. Solen ger energi', text: 'Solstrålning träffar växternas blad och tas upp av klorofyllet. Energin är början på nästan alla ekosystem på land och i havet.' },
        { label: '2. Producenterna lagrar', text: 'Växterna omvandlar strålningsenergi till kemisk energi i socker genom fotosyntesen. De kallas producenter eftersom de producerar sin egen näring.' },
        { label: '3. Konsumenterna äter', text: 'Växtätare får energi genom att äta växter, och rovdjur får energi genom att äta växtätare. Energin flyttas mellan nivåerna i näringskedjan.' },
        { label: '4. Energi förloras som värme', text: 'I varje steg används en stor del av energin till cellandning och blir värme. Bara ungefär en tiondel förs vidare till nästa nivå.' },
        { label: '5. Nedbrytarna sluter kretsen', text: 'Svampar och bakterier bryter ned döda växter och djur. Då frigörs näringsämnen som växterna kan ta upp igen.' },
        { label: '6. Kretslopp och balans', text: 'Näringsämnen cirkulerar medan energin hela tiden måste tillföras från solen. Störs en nivå i kedjan påverkas hela ekosystemet.' },
      ],
      note: 'Energi flödar genom ekosystemet och lämnar det som värme. Näringsämnen däremot kretsar runt och används om och om igen.',
    },
    model: {
      title: 'Modell: näringskedja och energiförlust',
      formula: 'sol → producent → primärkonsument → sekundärkonsument → nedbrytare',
      symbols: [
        { symbol: 'producent', meaning: 'växt eller alg som tillverkar sin egen näring' },
        { symbol: 'konsument', meaning: 'organism som får energi genom att äta andra' },
        { symbol: 'nedbrytare', meaning: 'organism som bryter ned döda rester' },
        { symbol: 'energiförlust', meaning: 'den del av energin som blir värme och inte förs vidare' },
      ],
      note: 'En näringspyramid blir smalare uppåt eftersom energi förloras i varje steg. Därför behövs det mycket växter för att försörja få rovdjur.',
    },
    misconceptions: [
      { myth: 'Rovdjur får i sig all energi som bytet hade.', correction: 'En stor del av bytets energi har redan använts eller lämnat som värme. Rovdjuret får bara en mindre del av den ursprungliga energin.' },
      { myth: 'Nedbrytare är onödiga i ekosystemet.', correction: 'Utan nedbrytare skulle näringsämnen stanna i döda rester. Nedbrytarna gör att ämnena kan användas igen av växterna.' },
      { myth: 'Energi kretsar som näringsämnen.', correction: 'Näringsämnen kretsar, men energi flödar i en riktning. Energin måste hela tiden fyllas på från solen.' },
      { myth: 'Om en art försvinner påverkas bara den arten.', correction: 'Arter är sammankopplade i näringsvävar. En art som försvinner kan ändra konkurrensen och påverka hela ekosystemet.' },
    ],

    pitfall: {
      myth: 'Att energi kan återanvändas på samma sätt som kol och kväve.',
      correction: 'Ämnen kan cirkulera, men energi omvandlas till värme som sprids och inte kan användas igen. Ekosystemet behöver ständigt ny energi från solen.',
    },
    inquiry: 'Rita kolets kretslopp med pilar för fotosyntes, cellandning, nedbrytning och förbränning. Markera var människan påverkar kretsloppet mest.',
    assessment: 'Du visar att du kan området när du kan skilja energiflöde från ämneskretslopp och förklara hur mänsklig påverkan rubbar balansen.',
  },
};
