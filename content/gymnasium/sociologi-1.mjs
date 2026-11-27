// Sociologi – nivå 1 (Gy25).
//
// Kapitlen behandlar sociologins perspektiv, socialisation och identitet,
// sociala strukturer och ojämlikhet samt samhällsförändring och sociala problem.

export const sociologi1 = {
  'sociologins-perspektiv': {
    title: 'Sociologins perspektiv och metoder',
    summary:
      'Kapitlet behandlar sociologins grundfrågor, de klassiska teoretikerna, det sociologiska tänkesättet och ämnets metoder.',
    concepts: ['sociologiskt perspektiv', 'social struktur', 'norm', 'roll', 'empiri'],
    intro: [
      'Sociologi studerar hur samhället formar människor och hur människor samtidigt formar samhället. Det gör ämnet både strukturellt och aktörsnära.',
      'Kapitlet introducerar grundbegreppen och de teorier som fortfarande används för att förstå sociala fenomen.',
    ],
    parts: [
      {
        heading: '1. Det sociologiska tänkesättet',
        paragraphs: [
          'C. Wright Mills beskrev den sociologiska fantasin som förmågan att se sitt eget liv i förhållande till samhälleliga strukturer.',
          'En person som är arbetslös kan beskrivas som individ med vissa egenskaper eller som del av ett strukturellt mönster. Sociologin väljer det senare perspektivet.',
          'Normer är oskrivna regler för beteende. Roller är förväntningar knutna till en position, som lärare eller förälder.',
          'Sociala institutioner är stabila mönster av handlingar, som familj, skola och arbetsmarknad. De upprätthålls av att människor följer dem.',
        ],
      },
      {
        heading: '2. Klassiska teoretiker',
        paragraphs: [
          'Émile Durkheim studerade social sammanhållning och visade att självmord varierar med grad av integration i samhället, inte bara med individuell psykologi.',
          'Max Weber analyserade rationalisering och byråkrati och menade att handlingar måste förstås utifrån aktörens mening.',
          'Karl Marx beskrev klasskonflikter som drivkraft i historien och menade att ekonomiska förhållanden formar samhällets institutioner.',
          'Teorierna skiljer sig i synen på vad som förklarar samhället: integration, mening eller ekonomiska förhållanden.',
        ],
      },
      {
        heading: '3. Nivåer av analys',
        paragraphs: [
          'Mikrosociologi studerar ansikte-mot-ansikte-interaktioner, som samtal, gester och roller i vardagen.',
          'Makrosociologi studerar stora strukturer: klasstruktur, institutioner, demografi och maktfördelning.',
          'Mesonivån ligger däremellan och omfattar organisationer, föreningar och lokala nätverk.',
          'En god analys växlar mellan nivåerna: strukturen syns i vardagen, och vardagen reproducerar strukturen.',
        ],
      },
      {
        heading: '4. Metoder',
        paragraphs: [
          'Sociologin använder både kvantitativa metoder, som enkäter och registerdata, och kvalitativa, som intervjuer och observationer.',
          'Etnografi innebär att forskaren deltar i en miljö under längre tid för att förstå dess regler inifrån.',
          'Longitudinella studier följer samma personer över tid och kan skilja på ålderseffekter och samhällsförändring.',
          'All sociologisk metod kräver redovisning av urval, bortfall och tolkning. Annars går resultaten inte att pröva.',
        ],
      },
    ],
    model: {
      title: 'Modell: sociologisk analys',
      formula: 'struktur + interaktion + mening ⇒ socialt mönster',
      symbols: [
        { symbol: 'norm', meaning: 'oskriven regel för beteende' },
        { symbol: 'institution', meaning: 'stabilt mönster av handlingar, som skola eller familj' },
        { symbol: 'etnografi', meaning: 'långvarig deltagande observation' },
      ],
      note: 'Sociologi förklarar mönster, inte enskilda personer. Mönstret kan synas bara i statistik, men upplevas i vardagen.',
    },
    process: {
      title: 'Gör en sociologisk analys',
      steps: [
        { label: '1. Välj fenomen', text: 'Vad ska förklaras, och på vilken nivå?' },
        { label: '2. Beskriv mönstret', text: 'Hur vanligt är det, och hur fördelas det mellan grupper?' },
        { label: '3. Identifiera strukturen', text: 'Vilka institutioner och normer upprätthåller mönstret?' },
        { label: '4. Se på interaktionen', text: 'Hur upprepas mönstret i vardagliga handlingar?' },
        { label: '5. Resonera', text: 'Vilken förklaring stöds av data, och vilka alternativ finns?' },
      ],
      note: 'Undvik att förklara sociala mönster med enskilda personers egenskaper. Det är just det sociologin ifrågasätter.',
    },
    example: {
      title: 'Genomfört exempel: olika utfall i skolan',
      steps: [
        { label: '1. Fenomenet', text: 'Resultatskillnader mellan skolor i samma kommun.' },
        { label: '2. Mönstret', text: 'Skillnaderna följer boendeområdenas inkomstnivå.' },
        { label: '3. Strukturen', text: 'Skolval, bostadssegregation och resursfördelning samverkar.' },
        { label: '4. Interaktionen', text: 'Förväntningar och studiediskurs i klassrummet skiljer sig mellan skolor.' },
        { label: '5. Förklaringen', text: 'Elevsammansättning förklarar en stor del, men undervisningskvalitet spelar också roll.' },
      ],
    },
    misconceptions: [
      { myth: 'Sociologi handlar om sunt förnuft om samhället.', correction: 'Sociologi prövar vardagskunskap empiriskt och finner ofta att den är systematiskt fel.' },
      { myth: 'Sociologi förklarar individer.', correction: 'Ämnet förklarar mönster och strukturer. Individuella val kräver andra förklaringar.' },
      { myth: 'Kvalitativa metoder ger inga belägg.', correction: 'De ger belägg av annat slag: om mening, praktik och sociala regler.' },
      { myth: 'Strukturer och aktörer utesluter varandra.', correction: 'Strukturer finns bara genom människors handlingar, och handlingar sker inom strukturella ramar.' },
    ],
    exam: [
      'Kunna förklara vad den sociologiska fantasin innebär.',
      'Kunna redogöra för Durkheims, Webers och Marx bidrag.',
      'Kunna skilja på mikro-, meso- och makronivå.',
      'Kunna ge exempel på normer, roller och institutioner.',
      'Kunna beskriva etnografi som metod.',
      'Kunna genomföra en enkel sociologisk analys av ett fenomen.',
    ],
    inquiry: 'Välj ett vardagligt fenomen på din skola och analysera det på mikro- och makronivå.',
    assessment:
      'Du visar att du kan området när du kan växla mellan strukturella och interaktionella förklaringar och stödja analysen med belägg.',
  },

  'socialisation-och-identitet': {
    title: 'Socialisation och identitet',
    summary:
      'Kapitlet behandlar hur människor blir samhällsmedlemmar, skillnaden mellan primär och sekundär socialisation samt identitetens roll i det senmoderna samhället.',
    concepts: ['socialisation', 'primärgrupp', 'spegeljag', 'identitet', 'rollkonflikt'],
    intro: [
      'Ingen föds med kunskaper om hur man beter sig i sitt samhälle. Socialisation är processen där detta lärs in, och den fortsätter hela livet.',
      'Kapitlet undersöker hur identiteter formas i samspel med andra och vad som händer när roller krockar.',
    ],
    parts: [
      {
        heading: '1. Primär och sekundär socialisation',
        paragraphs: [
          'Primär socialisation sker i familjen under de första åren. Barnet lär sig språk, grundläggande normer och vem det är i förhållande till andra.',
          'Sekundär socialisation sker i skola, arbetsliv och föreningar. Där lärs roller och kunskaper som krävs i samhällets institutioner.',
          'Socialisationen sker genom både belöning och sanktioner: beröm, blickar, uteslutning och tillsägelser.',
          'Socialisation är inte bara anpassning. Individer tolkar, förhandlar och ibland motsätter sig förväntningarna.',
        ],
      },
      {
        heading: '2. Jag och den generaliserade andre',
        paragraphs: [
          'George Herbert Mead beskrev hur barnet utvecklar ett jag genom att ta andras perspektiv. Först genom lek, sedan genom regellekar.',
          'Den generaliserade andre är samhällets förväntningar sedda som helhet. När barnet kan ta den andres roll har det utvecklat ett socialt själv.',
          'Charles Cooleys begrepp spegeljag innebär att vi formar vår självbild utifrån hur vi tror att andra ser oss.',
          'Symbolisk interaktionism studerar hur mening skapas i samspel genom symboler, språk och gester.',
        ],
      },
      {
        heading: '3. Identitet',
        paragraphs: [
          'Identitet är svaret på frågan vem man är. Den formas av roller, grupptillhörighet, erfarenheter och andras bekräftelse.',
          'Moderna samhällen erbjuder fler val men också fler krav: identiteten ska skapas, presenteras och försvaras.',
          'Erving Goffman beskrev socialt liv som en teaterscen med framträdanden och kulisser. Vi anpassar framställningen efter publik.',
          'Digitala medier har gjort identitetsarbetet synligt och delvis offentligt, vilket skapar nya former av jämförelse och bekräftelse.',
        ],
      },
      {
        heading: '4. Rollkonflikter och avvikelse',
        paragraphs: [
          'En rollkonflikt uppstår när förväntningarna från olika roller inte går att uppfylla samtidigt, som mellan arbete och familj.',
          'Rollkonflikt är vanligare i samhällen med många parallella tillhörigheter, eftersom kraven då oftare krockar.',
          'Avvikelse är beteende som bryter mot normer. Vad som räknas som avvikelse beror på sammanhanget och på vem som definierar normen.',
          'Stämplingsteorin menar att avvikelse förstärks när samhället etiketterar en person som avvikare, vilket kan bli en självuppfyllande profetia.',
        ],
      },
    ],
    model: {
      title: 'Modell: socialisation',
      formula: 'samspel + sanktioner + tolkning ⇒ identitet',
      symbols: [
        { symbol: 'primär socialisation', meaning: 'inlärning i familjen under tidiga år' },
        { symbol: 'spegeljag', meaning: 'självbilden skapad utifrån andras blickar' },
        { symbol: 'stämpling', meaning: 'etikettering som kan förstärka avvikande beteende' },
      ],
      note: 'Socialisation är en process, inte en engångshändelse. Den fortsätter så länge vi ingår i nya sammanhang.',
    },
    process: {
      title: 'Analysera en socialisationsprocess',
      steps: [
        { label: '1. Bestäm sammanhanget', text: 'Var sker socialisationen: familj, skola, arbete eller nätverk?' },
        { label: '2. Identifiera normerna', text: 'Vilka beteenden belönas och vilka bestraffas?' },
        { label: '3. Se på aktörerna', text: 'Vem förmedlar normerna, och vilken auktoritet har de?' },
        { label: '4. Granska tolkningen', text: 'Hur tar individen emot och omformar förväntningarna?' },
        { label: '5. Bedöm resultatet', text: 'Vilken identitet och vilka handlingsmönster blir följden?' },
      ],
      note: 'Socialisation förklarar inte allt. Individen är medskapare, inte bara mottagare, av normerna.',
    },
    example: {
      title: 'Genomfört exempel: första året på gymnasiet',
      steps: [
        { label: '1. Sammanhanget', text: 'Ny skola, ny klass och nya lärare.' },
        { label: '2. Normerna', text: 'Punktlighet, delaktighet och ett visst samtalsklimat belönas.' },
        { label: '3. Aktörerna', text: 'Lärare, mentorer och äldre elever förmedlar förväntningarna.' },
        { label: '4. Tolkningen', text: 'Eleven prövar vilka delar av sig själv som passar i den nya gruppen.' },
        { label: '5. Resultatet', text: 'En ny elevroll växer fram, delvis i linje med hemmet, delvis i konflikt med det.' },
      ],
    },
    misconceptions: [
      { myth: 'Socialisation slutar i vuxen ålder.', correction: 'Den fortsätter livet ut, varje nytt sammanhang kräver ny inlärning.' },
      { myth: 'Socialisation är samma sak som uppfostran.', correction: 'Uppfostran är en del. Socialisation omfattar också skola, medier, arbete och kamratgrupper.' },
      { myth: 'Identitet är något man har, färdigt.', correction: 'Identitet formas och omformas genom livet i samspel med andra.' },
      { myth: 'Den som avviker har valt det.', correction: 'Stämpling och uteslutning kan göra avvikelse till en roll som personen inte valt.' },
    ],
    exam: [
      'Kunna skilja på primär och sekundär socialisation.',
      'Kunna förklara Meads begrepp den generaliserade andre.',
      'Kunna redogöra för spegeljaget.',
      'Kunna beskriva Goffmans dramaturgiska perspektiv.',
      'Kunna förklara vad en rollkonflikt är.',
      'Kunna analysera hur stämpling kan förstärka avvikelse.',
    ],
    inquiry: 'Undersök hur en ny elev lär sig normerna i en klass och vilka sanktioner som används.',
    assessment:
      'Du visar att du kan området när du kan analysera socialisation som samspel mellan samhällets förväntningar och individens tolkning.',
  },

  'sociala-strukturer-och-ojamlikhet': {
    title: 'Sociala strukturer och ojämlikhet',
    summary:
      'Kapitlet behandlar klass, kön och etnicitet som sociala strukturer, hur ojämlikhet mäts och vilka mekanismer som upprätthåller den.',
    concepts: ['klass', 'socialt kapital', 'könsmaktsordning', 'segregation', 'rörlighet'],
    intro: [
      'Ojämlikhet är inte slumpmässigt fördelad. Den följer mönster som upprepas mellan generationer och mellan grupper.',
      'Kapitlet undersöker hur dessa mönster skapas och vilka mekanismer som gör att de består.',
    ],
    parts: [
      {
        heading: '1. Klass och kapital',
        paragraphs: [
          'Klasstillhörighet brukar beskrivas utifrån yrke, utbildning och inkomst. Pierre Bourdieu lade till kulturellt kapital, som språk, smak och vanor.',
          'Socialt kapital är tillgången till nätverk och kontakter. Det förklarar varför personer med liknande meriter får olika möjligheter.',
          'Kapitalformerna kan bytas mot varandra: utbildning ger nätverk, och nätverk ger arbete.',
          'Social rörlighet mäter hur människor rör sig mellan klasser. Sverige har relativt hög rörlighet men tydliga skillnader kvarstår.',
        ],
      },
      {
        heading: '2. Kön som struktur',
        paragraphs: [
          'Könsmaktsordning beskriver ett mönster där män som grupp har mer makt och resurser än kvinnor som grupp.',
          'Den upprätthålls genom institutioner, som arbetsmarknadens uppdelning, och genom vardagliga förväntningar på beteende.',
          'Lönegapet förklaras delvis av yrkesval och arbetstid men också av att likvärdigt arbete värderas olika.',
          'Maskulinitetsnormer påverkar också män, bland annat genom lägre benägenhet att söka vård och högre riskbeteende.',
        ],
      },
      {
        heading: '3. Etnicitet och segregation',
        paragraphs: [
          'Etnicitet är en social kategori som bygger på föreställningar om ursprung, inte på biologi.',
          'Segregation innebär att grupper bor eller arbetar åtskilda. Den drivs av inkomster, bostadsmarknad och diskriminering.',
          'Diskriminering kan vara direkt eller indirekt. Ett neutralt krav som i praktiken missgynnar en grupp räknas som indirekt diskriminering.',
          'Forskning med fältprov har visat att namn påverkar chansen att bli kallad till intervju, vilket visar att diskriminering är mätbar.',
        ],
      },
      {
        heading: '4. Mått och mekanismer',
        paragraphs: [
          'Gini-koefficienten mäter inkomstspridning mellan 0 och 100. Den säger inget om levnadsstandard i absoluta tal.',
          'Fattigdom mäts ofta relativt, som andel under 60 procent av medianinkomsten. Måttet fångar utanförskap.',
          'Ojämlikhet upprätthålls genom arv, utbildningssystem, bostadsmarknad och nätverk. Ingen enskild mekanism räcker som förklaring.',
          'Åtgärder kan riktas mot utfall, som bidrag, eller mot mekanismer, som skolresurser och diskrimineringslagstiftning.',
        ],
      },
    ],
    model: {
      title: 'Modell: ojämlikhetens mekanismer',
      formula: 'resurser + institutioner + nätverk ⇒ bestående skillnader',
      symbols: [
        { symbol: 'kulturellt kapital', meaning: 'språk, smak och vanor som värderas i ett sammanhang' },
        { symbol: 'Gini', meaning: 'mått på inkomstspridning' },
        { symbol: 'indirekt diskriminering', meaning: 'neutralt krav som missgynnar en grupp i praktiken' },
      ],
      note: 'Ojämlikhet består för att den återskapas i vardagliga beslut, inte för att någon har bestämt den en gång.',
    },
    process: {
      title: 'Analysera en ojämlikhet',
      steps: [
        { label: '1. Måttet', text: 'Vad mäts: inkomst, hälsa, utbildning eller inflytande?' },
        { label: '2. Mönstret', text: 'Hur fördelas det mellan grupper, och över tid?' },
        { label: '3. Mekanismerna', text: 'Vilka institutioner och nätverk upprätthåller skillnaden?' },
        { label: '4. Pröva alternativen', text: 'Vilka förklaringar finns, och vilken stöds av data?' },
        { label: '5. Åtgärden', text: 'Vilken insats påverkar mekanismen i stället för symtomet?' },
      ],
      note: 'Statistik visar mönster, inte orsaker. Orsaksanalysen kräver teori och jämförelser.',
    },
    example: {
      title: 'Genomfört exempel: betygsskillnader mellan skolor',
      steps: [
        { label: '1. Måttet', text: 'Andel elever med gymnasiebehörighet per skola.' },
        { label: '2. Mönstret', text: 'Skillnaden följer föräldrarnas utbildningsnivå i upptagningsområdet.' },
        { label: '3. Mekanismerna', text: 'Elevsammansättning, lärartäthet och förväntningar samverkar.' },
        { label: '4. Alternativen', text: 'En förklaring pekar på resurser, en annan på socialt kapital i hemmet.' },
        { label: '5. Åtgärden', text: 'Riktade resurser och tidiga insatser påverkar mekanismerna bakom skillnaden.' },
      ],
    },
    misconceptions: [
      { myth: 'Klass handlar bara om pengar.', correction: 'Utbildning, yrke, nätverk och kulturella vanor spelar också in.' },
      { myth: 'Sverige är fritt från etnisk diskriminering.', correction: 'Fältprov visar skillnader i svarsfrekvens beroende på namn, vilket indikerar diskriminering.' },
      { myth: 'Hög rörlighet betyder att ojämlikhet inte spelar roll.', correction: 'Rörlighet och ojämlikhet är olika saker. Ett samhälle kan vara rörligt och ändå mycket ojämlikt.' },
      { myth: 'Segregation beror enbart på individers val.', correction: 'Inkomster, bostadsköer och diskriminering begränsar valen kraftigt.' },
    ],
    exam: [
      'Kunna förklara Bourdieus kapitalbegrepp.',
      'Kunna redogöra för könsmaktsordningen som struktur.',
      'Kunna skilja på direkt och indirekt diskriminering.',
      'Kunna tolka Gini-koefficienten.',
      'Kunna förklara vad segregation innebär och vad som driver den.',
      'Kunna analysera en ojämlikhet med mekanismer och belägg.',
    ],
    inquiry: 'Analysera en ojämlikhet i din kommun med offentlig statistik och föreslå en åtgärd som påverkar mekanismen.',
    assessment:
      'Du visar att du kan området när du kan förklara hur ojämlikhet återskapas och skilja på utfall, mekanismer och åtgärder.',
  },

  'samhallsforandring-och-sociala-problem': {
    title: 'Samhällsförändring och sociala problem',
    summary:
      'Kapitlet behandlar vad som driver samhällsförändring, hur sociala problem definieras, hur de mäts och vilka åtgärder som prövats.',
    concepts: ['samhällsförändring', 'socialt problem', 'anomi', 'utanförskap', 'intervention'],
    intro: [
      'Samhällen förändras genom teknik, ekonomi, demografi och politiska rörelser. Förändringen skapar nya möjligheter och nya problem.',
      'Kapitlet undersöker hur ett fenomen blir definierat som socialt problem och vilka åtgärder som faktiskt påverkar det.',
    ],
    parts: [
      {
        heading: '1. Drivkrafter för förändring',
        paragraphs: [
          'Teknik förändrar arbete och umgänge. Industrialiseringen, bilen och internet är exempel på teknik som omformat hela samhällsstrukturer.',
          'Demografiska förändringar, som en åldrande befolkning eller urbanisering, ändrar behoven av välfärd och bostäder.',
          'Sociala rörelser driver förändring underifrån. Kvinnorörelsen, arbetarrörelsen och miljörörelsen har påverkat lagstiftning och normer.',
          'Förändring möts av motstånd. Normer och institutioner bevarar det bestående, vilket gör att förändring ofta sker långsamt och ojämnt.',
        ],
      },
      {
        heading: '2. Sociala problem',
        paragraphs: [
          'Ett socialt problem är ett förhållande som ett samhälle uppfattar som skadligt och möjligt att åtgärda. Definitionen är därför delvis politisk.',
          'Samma fenomen kan beskrivas som individuellt problem eller som strukturellt problem. Beskrivningen styr vilka åtgärder som föreslås.',
          'Konstruktionismen studerar hur problem blir uppmärksammade: vem som definierar dem, vilka medier som tar upp dem och vilka lösningar som blir möjliga.',
          'Att mäta ett problem kräver definitioner. Arbetslöshet, hemlöshet och utanförskap kan mätas på flera sätt med olika resultat.',
        ],
      },
      {
        heading: '3. Utanförskap och anomi',
        paragraphs: [
          'Utanförskap beskriver bristande delaktighet i arbete, utbildning, boende och sociala nätverk. Det är bredare än fattigdom.',
          'Durkheims begrepp anomi beskriver en situation där normer försvagats och individen saknar vägledning. Det uppstår vid snabb förändring.',
          'Robert Putnam skiljer på sammanbindande och överbryggande socialt kapital. Det senare bygger broar mellan grupper och motverkar utanförskap.',
          'Långvarigt utanförskap är svårt att bryta eftersom det påverkar hälsa, nätverk och självbild, vilket i sin tur försvårar inträde på arbetsmarknaden.',
        ],
      },
      {
        heading: '4. Åtgärder och utvärdering',
        paragraphs: [
          'Åtgärder kan vara universella, riktade till alla, eller selektiva, riktade till dem med störst behov. Valet påverkar både kostnad och träffsäkerhet.',
          'Tidiga insatser har ofta större effekt per krona än sena, eftersom problemen är lättare att påverka innan de befästs.',
          'Utvärdering kräver jämförelsegrupp. Annars går det inte att avgöra om förbättringen beror på insatsen eller på annat.',
          'Evidensbaserad praktik innebär att välja metoder som prövats vetenskapligt, men också att anpassa dem till lokal kontext.',
        ],
      },
    ],
    model: {
      title: 'Modell: från problem till åtgärd',
      formula: 'definition + mätning + orsak + intervention ⇒ förändring',
      symbols: [
        { symbol: 'anomi', meaning: 'försvagade normer som ger bristande vägledning' },
        { symbol: 'universell insats', meaning: 'åtgärd som riktas till alla' },
        { symbol: 'jämförelsegrupp', meaning: 'grupp som inte får insatsen, används vid utvärdering' },
      ],
      note: 'En åtgärd som inte utvärderats mot en jämförelsegrupp kan inte sägas ha effekt, hur rimlig den än verkar.',
    },
    process: {
      title: 'Analysera ett socialt problem',
      steps: [
        { label: '1. Definiera', text: 'Vad avses exakt, och vem definierar problemet?' },
        { label: '2. Mät', text: 'Hur vanligt är det, och hur fördelas det mellan grupper?' },
        { label: '3. Förklara', text: 'Vilka strukturella och individuella mekanismer finns?' },
        { label: '4. Välj åtgärd', text: 'Ska insatsen vara universell eller selektiv, tidig eller sen?' },
        { label: '5. Utvärdera', text: 'Vilken jämförelse krävs för att avgöra om insatsen hjälpte?' },
      ],
      note: 'Skilj på problemets omfattning och dess allvarlighet. Ett vanligt problem kan vara mindre skadligt än ett ovanligt.',
    },
    example: {
      title: 'Genomfört exempel: ungdomsarbetslöshet',
      steps: [
        { label: '1. Definitionen', text: 'Andel 16–24-åringar utan arbete som aktivt söker jobb.' },
        { label: '2. Mätningen', text: 'Andelen är högst bland unga utan gymnasieutbildning.' },
        { label: '3. Förklaringen', text: 'Brist på erfarenhet, nätverk och matchande utbildning.' },
        { label: '4. Åtgärden', text: 'Lärlingsplatser och subventionerade anställningar riktade till gruppen.' },
        { label: '5. Utvärderingen', text: 'Jämförelse med liknande grupper visar om anställningarna består efter stödet.' },
      ],
    },
    misconceptions: [
      { myth: 'Sociala problem är objektiva och självklara.', correction: 'Vad som räknas som problem beror på värderingar och på vem som får definiera det.' },
      { myth: 'Fler åtgärder löser problemet.', correction: 'Ogenomtänkta insatser kan försvaga incitament eller skapa nya problem. Effekten måste mätas.' },
      { myth: 'Utanförskap och fattigdom är samma sak.', correction: 'Utanförskap omfattar delaktighet i arbete, boende och nätverk, inte bara inkomst.' },
      { myth: 'En lyckad insats i en kommun fungerar överallt.', correction: 'Effekter beror på kontext. Lokala förutsättningar måste prövas.' },
    ],
    exam: [
      'Kunna redogöra för viktiga drivkrafter bakom samhällsförändring.',
      'Kunna förklara hur ett socialt problem definieras.',
      'Kunna skilja på individuellt och strukturellt perspektiv.',
      'Kunna förklara Durkheims begrepp anomi.',
      'Kunna skilja på universella och selektiva insatser.',
      'Kunna analysera ett socialt problem och föreslå en utvärderingsbar åtgärd.',
    ],
    inquiry: 'Välj ett socialt problem i din kommun och analysera definition, omfattning, orsaker och möjliga insatser.',
    assessment:
      'Du visar att du kan området när du kan analysera ett socialt problem från definition till utvärdering och skilja på belägg och värdering.',
  },
};

export const sociologi1Chapters = Object.entries(sociologi1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
