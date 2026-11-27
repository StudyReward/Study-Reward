// Naturkunskap – nivå 1b (Gy25).
//
// Kapitel 1 är ekologi och hållbar utveckling. Därefter följer cellen och
// evolutionen, kroppen och hälsan, energi och klimat, resurser och kretslopp
// samt naturvetenskapligt arbetssätt.

export const naturkunskap1b = {
  'ekologi-och-hallbar-utveckling': {
    title: 'Ekologi och hållbar utveckling',
    summary:
      'Kapitlet behandlar ekosystemens uppbyggnad, energi- och materiacirkulation, biologisk mångfald och vad hållbar utveckling innebär i praktiken.',
    concepts: ['ekosystem', 'näringskedja', 'biologisk mångfald', 'hållbar utveckling', 'ekosystemtjänst'],
    intro: [
      'Ekologi är läran om hur organismer samverkar med varandra och med sin miljö. Begreppen behövs för att förstå varför en förändring i ett system får följder någon annanstans.',
      'Kapitlet går från enskilda näringskedjor till de tre dimensionerna av hållbar utveckling och visar hur de hänger samman.',
    ],
    parts: [
      {
        heading: '1. Ekosystemets byggstenar',
        paragraphs: [
          'Ett ekosystem består av en livsmiljö och alla organismer som lever där, tillsammans med det som sker mellan dem. Skogen, sjön och åkern är exempel på ekosystem med olika gränser.',
          'Arterna delas in efter hur de får sin energi. Producenter, som växter och alger, binder solenergi genom fotosyntes. Konsumenter äter andra organismer, och nedbrytare bryter ner döda rester.',
          'Fotosyntesen omvandlar koldioxid och vatten till glukos och syre med hjälp av ljusenergi. Cellandningen gör det motsatta: glukos och syre blir energi, koldioxid och vatten.',
          'Abiotiska faktorer som ljus, temperatur, vattentillgång och jordmån avgör vilka arter som kan leva på en plats. Biotiska faktorer är konkurrens, predation och samarbete mellan arterna.',
        ],
      },
      {
        heading: '2. Energi flödar, materia cirkulerar',
        paragraphs: [
          'Energi kan inte återvinnas i ett ekosystem. Den kommer från solen och lämnar systemet som värme, och därför måste den hela tiden tillföras.',
          'Materia däremot cirkulerar. Kol, kväve och fosfor går från mark och luft till organismer och tillbaka genom nedbrytning. Det är därför kretslopp är ett centralt begrepp i miljöfrågor.',
          'Varje övergång mellan nivåer i en näringskedja förlorar energi, oftast omkring nittio procent. Det förklarar varför näringskedjor sällan har mer än fyra eller fem nivåer.',
          'En näringsväv är en mer realistisk bild än en kedja, eftersom de flesta arter äter och äts av flera andra. Att ta bort en art påverkar hela väven.',
        ],
      },
      {
        heading: '3. Biologisk mångfald',
        paragraphs: [
          'Biologisk mångfald omfattar tre nivåer: mångfalden av ekosystem, av arter och av genetisk variation inom arter. Den genetiska variationen är det som gör att en art kan anpassa sig till förändringar.',
          'Mångfald ger stabilitet. Ett ekosystem med många arter har flera vägar för energi och näring och klarar störningar bättre än ett system med få arter.',
          'Förlusten av mångfald drivs främst av förändrad markanvändning, klimatförändring, överexploatering, föroreningar och invasiva arter. I Sverige är igenväxning av ängs- och hagmark ett stort hot.',
          'Skydd av mångfald sker genom reservat, restaurering och genom att bruka landskapet så att arter kan leva kvar. Nationalparker och naturreservat är de starkaste skydden, men de räcker inte ensamma.',
        ],
      },
      {
        heading: '4. Ekosystemtjänster',
        paragraphs: [
          'Ekosystemtjänster är de nyttor som naturen ger människan utan att vi betalar för dem. De delas ofta in i försörjande, reglerande, kulturella och stödjande tjänster.',
          'Försörjande tjänster är mat, virke och fisk. Reglerande tjänster är rening av vatten, pollinering och klimatreglering. Kulturella tjänster är rekreation och upplevelser.',
          'Pollinering är ett tydligt exempel: en stor del av våra grödor är beroende av insekter, och förlusten av pollinerare får direkta ekonomiska konsekvenser.',
          'Att synliggöra ekosystemtjänster i beslut är ett sätt att låta naturens värde räknas. Att plantera skog för att skydda en vattentäkt kan bli billigare än att bygga ett reningsverk.',
        ],
      },
      {
        heading: '5. Hållbar utveckling',
        paragraphs: [
          'Hållbar utveckling definierades av Brundtlandkommissionen 1987 som en utveckling som tillfredsställer dagens behov utan att äventyra kommande generationers möjligheter.',
          'Begreppet har tre dimensioner: ekologisk, social och ekonomisk hållbarhet. De är beroende av varandra. Ett projekt som är ekonomiskt lönsamt men förstör en livsmiljö är inte hållbart.',
          'FN:s globala mål, Agenda 2030, består av sjutton mål som ska vara uppnådda år 2030. De är integrerade: mål om fattigdom, jämställdhet och klimat förutsätter varandra.',
          'Hållbarhet handlar inte bara om teknik utan om fördelning och livsstil. En minskad resursanvändning kräver både effektivare teknik och förändrade vanor i de rikaste länderna.',
        ],
      },
    ],
    model: {
      title: 'Modell: hållbar utveckling',
      formula: 'ekologisk + social + ekonomisk hållbarhet ⇒ hållbar utveckling',
      symbols: [
        { symbol: 'producent', meaning: 'organism som binder energi genom fotosyntes' },
        { symbol: 'nedbrytare', meaning: 'organism som bryter ner döda organismer' },
        { symbol: 'ekosystemtjänst', meaning: 'nytta som naturen ger människor' },
      ],
      note: 'De tre dimensionerna väger inte lika tungt i alla beslut, men ett beslut som bryter mot en av dem är inte hållbart på sikt.',
    },
    process: {
      title: 'Analysera en miljöfråga',
      steps: [
        { label: '1. Avgränsa', text: 'Vilket ekosystem eller vilken resurs gäller frågan, och under vilken tidsperiod?' },
        { label: '2. Kartlägg flödena', text: 'Var kommer energin och materialet ifrån och vart tar det vägen?' },
        { label: '3. Identifiera påverkan', text: 'Vilka arter, människor och samhällsfunktioner berörs?' },
        { label: '4. Väg in de tre dimensionerna', text: 'Vad betyder förslaget ekologiskt, socialt och ekonomiskt?' },
        { label: '5. Föreslå åtgärd', text: 'Vilken åtgärd minskar påverkan mest per insatt resurs?' },
      ],
      note: 'En åtgärd som flyttar problemet till ett annat land eller en annan generation löser ingenting.',
    },
    example: {
      title: 'Genomfört exempel: minskad pollinering i ett jordbrukslandskap',
      steps: [
        { label: '1. Frågan', text: 'Varför minskar skörden av raps i ett område där insekterna blivit färre?' },
        { label: '2. Flödena', text: 'Rapsen behöver insektspollinering för god fruktsättning; ingen ersättning tillförs.' },
        { label: '3. Påverkan', text: 'Bonden får lägre skörd, och mångfalden av vilda växter minskar när frösättningen uteblir.' },
        { label: '4. Dimensionerna', text: 'Ekologiskt försvagas systemet, socialt hotas arbetstillfällen, ekonomiskt sjunker intäkterna.' },
        { label: '5. Åtgärden', text: 'Blommande kantzoner och minskad användning av insektsmedel ger pollinerarna föda och boplatser.' },
      ],
    },
    misconceptions: [
      { myth: 'Energi kan återvinnas i ett ekosystem.', correction: 'Energi flödar genom systemet och lämnar det som värme. Det är materia som cirkulerar.' },
      { myth: 'Biologisk mångfald handlar bara om antalet arter.', correction: 'Mångfalden omfattar också ekosystem och genetisk variation inom arter.' },
      { myth: 'Hållbar utveckling är samma sak som miljövård.', correction: 'Begreppet omfattar också social och ekonomisk hållbarhet, som förutsätter varandra.' },
      { myth: 'Naturen klarar sig alltid utan mänsklig påverkan.', correction: 'Många ekosystem som vi värderar är skapade av hävdvunnen hävd, som ängar och betesmarker, och försvinner om de lämnas helt.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan energi och materia i ett ekosystem.',
      'Kunna redogöra för fotosyntes och cellandning.',
      'Kunna beskriva näringskedjans nivåer och energiförlusten mellan dem.',
      'Kunna förklara de tre nivåerna av biologisk mångfald.',
      'Kunna ge exempel på ekosystemtjänster och varför de är ekonomiskt relevanta.',
      'Kunna diskutera en miljöfråga utifrån ekologisk, social och ekonomisk hållbarhet.',
    ],
    inquiry: 'Välj ett lokalt ekosystem och kartlägg vilka ekosystemtjänster det ger och vilka hot som finns mot dem.',
    assessment:
      'Du visar att du kan området när du kan analysera en miljöfråga med ekologiska begrepp och väga in alla tre dimensionerna av hållbarhet i en motiverad åtgärd.',
  },

  'cellen-arv-och-evolution': {
    title: 'Cellen, arv och evolution',
    summary:
      'Kapitlet behandlar cellens uppbyggnad, DNA och proteinsyntes, hur egenskaper ärvs och hur mutationer och naturligt urval driver evolutionen.',
    concepts: ['cell', 'DNA', 'gen', 'allel', 'mutation', 'naturligt urval'],
    intro: [
      'Allt levande består av celler, och cellernas instruktioner finns i DNA. Samma mekanism förklarar både hur en egenskap ärvs och hur nya arter uppstår.',
      'Kapitlet följer kedjan från DNA till protein, från förälder till avkomma och från variation till evolution.',
    ],
    parts: [
      {
        heading: '1. Cellen',
        paragraphs: [
          'Prokaryota celler, som bakterier, saknar cellkärna och membranbundna organeller. Eukaryota celler, som djur- och växtceller, har cellkärna och flera organeller.',
          'Cellkärnan innehåller DNA. Mitokondrien producerar energi genom cellandning, och ribosomerna tillverkar protein. Växtceller har dessutom kloroplaster och cellvägg.',
          'Cellmembranet är selektivt genomsläppligt och reglerar vad som passerar in och ut. Diffusion, osmos och aktiv transport är de viktigaste transportmekanismerna.',
          'Celler delar sig genom mitos, som ger två identiska dotterceller, eller meios, som ger könsceller med halverat antal kromosomer.',
        ],
      },
      {
        heading: '2. DNA och proteinsyntes',
        paragraphs: [
          'DNA är en dubbelsträngad spiral där baserna A, T, G och C parar sig enligt regeln A–T och G–C. Ordningen av baser utgör den genetiska koden.',
          'En gen är en sekvens som innehåller instruktionen för ett protein eller en RNA-molekyl. Människan har ungefär tjugotusen proteinkodande gener.',
          'Vid transkription kopieras en gen till mRNA i cellkärnan. Vid translation läses kodon av tre baser i ribosomen och byggs till aminosyror, som bildar ett protein.',
          'Proteiner utför nästan allt arbete i cellen: de är enzymer, byggnadsmaterial, transportörer och signalmolekyler. En liten ändring i DNA kan därför få stor effekt.',
        ],
      },
      {
        heading: '3. Arv och variation',
        paragraphs: [
          'Människan har 46 kromosomer i 23 par, varav ett könskromosompar. En gen kan ha olika varianter, alleler, och kombinationen avgör egenskapen.',
          'Vid dominant nedärvning räcker en kopia av allelen för att egenskapen ska synas. Vid recessiv nedärvning krävs två kopior, vilket förklarar varför vissa sjukdomar hoppar över generationer.',
          'Könsceller bildas genom meios, där kromosomerna blandas vid överkorsning. Det ger varje könscell en unik kombination och är grunden för genetisk variation.',
          'Miljön påverkar hur gener kommer till uttryck. Kroppslängd och vikt styrs av många gener tillsammans och påverkas starkt av näring och levnadsvillkor.',
        ],
      },
      {
        heading: '4. Evolution och naturligt urval',
        paragraphs: [
          'Evolution är förändring av arternas genetiska sammansättning över generationer. Den sker hela tiden och är inte ett målstyrt projekt mot allt mer avancerade organismer.',
          'Mutationer uppstår slumpmässigt, bland annat vid kopiering av DNA och genom yttre påverkan som strålning. De flesta är harmlösa eller skadliga, men några ger fördelar i en viss miljö.',
          'Naturligt urval innebär att individer med egenskaper som passar miljön får fler avkommor, så att dessa egenskaper blir vanligare. Det är miljön som avgör vad som är en fördel, inte egenskapen i sig.',
          'Antibiotikaresistens är ett snabbt exempel: bakterier med motståndskraft överlever behandling och förökar sig. Det visar att evolutionen kan följas i realtid.',
        ],
      },
    ],
    model: {
      title: 'Modell: från gen till egenskap',
      formula: 'DNA → mRNA → protein → egenskap, i samspel med miljön',
      symbols: [
        { symbol: 'gen', meaning: 'DNA-sekvens med instruktion för ett protein' },
        { symbol: 'allel', meaning: 'variant av en gen' },
        { symbol: 'naturligt urval', meaning: 'fördelaktiga egenskaper blir vanligare över generationer' },
      ],
      note: 'En gen bestämmer sällan en egenskap ensam. De flesta egenskaper är resultatet av många gener och miljöfaktorer.',
    },
    process: {
      title: 'Förklara en ärftlig egenskap',
      steps: [
        { label: '1. Bestäm egenskapen', text: 'Är den styrd av en eller flera gener, och påverkas den av miljön?' },
        { label: '2. Ange allelerna', text: 'Vilka varianter finns, och vilken är dominant eller recessiv?' },
        { label: '3. Rita korsningsschemat', text: 'Ställ upp föräldrarnas alleler och räkna ut sannolikheten för avkomman.' },
        { label: '4. Pröva mot verkligheten', text: 'Stämmer förväntade proportioner med observerade resultat?' },
        { label: '5. Resonera', text: 'Förklara avvikelser med urval, slump eller miljöpåverkan.' },
      ],
      note: 'Sannolikhet är inte samma sak som utfall. Ett korsningsschema ger förväntade proportioner, inte garantier.',
    },
    example: {
      title: 'Genomfört exempel: två bärare av en recessiv sjukdom',
      steps: [
        { label: '1. Egenskapen', text: 'En recessiv sjukdomsallel kräver två kopior för att ge sjukdom.' },
        { label: '2. Allelerna', text: 'Båda föräldrarna är heterozygota och har en frisk och en sjuk allel.' },
        { label: '3. Schemat', text: 'Korsningen Aa × Aa ger 25 procent aa, 50 procent Aa och 25 procent AA.' },
        { label: '4. Tolkningen', text: 'Varje barn har 25 procents risk att bli sjukt och 50 procents risk att bli bärare.' },
        { label: '5. Slutsatsen', text: 'Sjukdomen kan hoppa över generationer eftersom bärare är friska.' },
      ],
    },
    misconceptions: [
      { myth: 'En gen bestämmer en egenskap.', correction: 'De flesta egenskaper styrs av många gener och påverkas av miljön. Undantag finns, men de är få.' },
      { myth: 'Evolutionen sker för att arten behöver det.', correction: 'Mutationer uppstår slumpmässigt. Urvalet verkar i efterhand på den variation som redan finns.' },
      { myth: 'Människan härstammar från dagens apor.', correction: 'Människan och dagens apor har en gemensam förfader. Aporna är inte ett tidigare stadium av människan.' },
      { myth: 'Dominanta alleler är vanligare i befolkningen.', correction: 'Dominans avgör hur egenskapen uttrycks, inte hur vanlig allelen är. Recessiva alleler kan vara mycket vanliga.' },
    ],
    exam: [
      'Kunna jämföra prokaryota och eukaryota celler.',
      'Kunna redogöra för transkription och translation.',
      'Kunna förklara skillnaden mellan dominant och recessiv nedärvning.',
      'Kunna ställa upp ett korsningsschema och tolka sannolikheterna.',
      'Kunna förklara hur mutationer uppstår och vad de får för betydelse.',
      'Kunna förklara naturligt urval med ett konkret exempel.',
    ],
    inquiry: 'Välj en ärftlig egenskap eller sjukdom och förklara dess nedärvning med ett korsningsschema.',
    assessment:
      'Du visar att du kan området när du kan följa kedjan från DNA till egenskap och förklara hur variation och urval leder till evolution.',
  },

  'kroppen-halsa-och-sjukdom': {
    title: 'Kroppen, hälsa och sjukdom',
    summary:
      'Kapitlet behandlar hur organsystem samverkar, hur hormoner reglerar blodsocker och stress, hur immunförsvaret fungerar och vad som styr folkhälsan.',
    concepts: ['homeostas', 'hormon', 'immunförsvar', 'vaccination', 'folkhälsa'],
    intro: [
      'Kroppen håller sig stabil genom att ständigt reglera sig själv: temperatur, blodsocker, vätska och syre hålls inom snäva gränser.',
      'Kapitlet visar hur regleringen går till, hur kroppen försvarar sig mot infektioner och varför hälsa också är en samhällsfråga.',
    ],
    parts: [
      {
        heading: '1. Organ och samverkan',
        paragraphs: [
          'Cirkulationssystemet transporterar syre, näring och hormoner och fraktar bort koldioxid och avfall. Hjärtat driver blodet genom lungkretsloppet och systemkretsloppet.',
          'Andningssystemet byter gaser i lungblåsorna, där syre tas upp i blodet och koldioxid lämnas ut. Lungornas sammanlagda yta är ungefär lika stor som en tennisplan.',
          'Matspjälkningen bryter ner födan till molekyler som kan tas upp i tarmen. Enzymer från bukspottkörteln och tarmväggen gör det mesta arbetet, och näringen tas upp i tunntarmen.',
          'Njurarna filtrerar blodet och reglerar vätskemängd och saltbalans. Homeostas är den gemensamma principen: kroppen håller sina inre villkor stabila genom återkoppling.',
        ],
      },
      {
        heading: '2. Hormoner och reglering',
        paragraphs: [
          'Hormoner är signalmolekyler som bildas i körtlar och transporteras med blodet. De verkar bara på celler som har rätt receptor.',
          'Insulin sänker blodsockret genom att få celler att ta upp glukos och lagra överskottet som glykogen. Glukagon höjer blodsockret genom att frigöra glukos från levern.',
          'Vid typ 1-diabetes bildar bukspottkörteln för lite insulin. Vid typ 2-diabetes svarar cellerna dåligt på insulin, vilket bland annat hänger samman med arv och levnadsvanor.',
          'Stresshormonerna adrenalin och kortisol ökar puls, blodtryck och blodsocker. Det är ändamålsenligt kortvarigt men sliter på kroppen om nivåerna är höga under lång tid.',
        ],
      },
      {
        heading: '3. Immunförsvar och vaccination',
        paragraphs: [
          'Huden, slemhinnorna och magsyran utgör det ospecifika försvaret. Det stoppar de flesta smittämnen innan de kommer in i kroppen.',
          'Det specifika immunförsvaret består av B-celler som bildar antikroppar och T-celler som dödar infekterade celler. Efter en infektion finns minnesceller kvar, vilket ger ett snabbare svar nästa gång.',
          'Vaccination innebär att immunförsvaret tränas på ett ofarligt ämne från smittämnet. Kroppen bildar då antikroppar och minnesceller utan att sjukdomen behöver bryta ut.',
          'Herdimmunitet uppstår när en tillräckligt stor del av befolkningen är immun, så att smittan inte kan spridas vidare. Den skyddar också dem som av medicinska skäl inte kan vaccineras.',
        ],
      },
      {
        heading: '4. Hälsa som samhällsfråga',
        paragraphs: [
          'Folkhälsa beskriver hälsotillståndet i en befolkning och påverkas av levnadsvanor, miljö, utbildning och ekonomiska villkor.',
          'Sjukdomar som hjärtinfarkt, stroke och typ 2-diabetes är vanligare i grupper med kortare utbildning och lägre inkomst. Skillnaderna förklaras av både vanor och av möjligheter att leva hälsosamt.',
          'Förebyggande arbete sker på flera nivåer: vaccination, lagstiftning om tobak och alkohol, skolmat, fysisk aktivitet och tidiga screeningprogram.',
          'Antibiotikaresistens är en av de största hoten mot folkhälsan. Den bromsas genom restriktiv användning av antibiotika och genom att fullfölja behandlingar.',
        ],
      },
    ],
    model: {
      title: 'Modell: homeostas genom återkoppling',
      formula: 'avvikelse → sensor → signal → respons ⇒ ny balans',
      symbols: [
        { symbol: 'homeostas', meaning: 'stabila inre villkor trots yttre förändring' },
        { symbol: 'insulin', meaning: 'hormon som sänker blodsockret' },
        { symbol: 'minnescell', meaning: 'immuncell som ger snabbare svar vid ny smitta' },
      ],
      note: 'Negativ återkoppling motverkar avvikelsen. Positiv återkoppling förstärker den och förekommer bland annat vid förlossning och blodkoagulation.',
    },
    process: {
      title: 'Analysera ett hälsoproblem med naturvetenskapliga begrepp',
      steps: [
        { label: '1. Beskriv tillståndet', text: 'Vilka värden avviker från det normala, och hur märks det?' },
        { label: '2. Identifiera organen', text: 'Vilka organ och system är inblandade?' },
        { label: '3. Förklara mekanismen', text: 'Vilken reglering har brustit eller vilken smitta har angripit kroppen?' },
        { label: '4. Koppla till livsstil och miljö', text: 'Vilka faktorer ökar eller minskar risken?' },
        { label: '5. Föreslå åtgärd', text: 'Vilken behandling eller förebyggande åtgärd följer av förklaringen?' },
      ],
      note: 'En naturvetenskaplig förklaring ska peka ut en mekanism, inte bara ett samband. Att två saker samvarierar betyder inte att den ena orsakar den andra.',
    },
    example: {
      title: 'Genomfört exempel: högt blodsocker efter måltid',
      steps: [
        { label: '1. Tillståndet', text: 'Blodsockret stiger kraftigt och sjunker långsamt efter en kolhydratrik måltid.' },
        { label: '2. Organen', text: 'Bukspottkörteln, levern och musklerna är inblandade.' },
        { label: '3. Mekanismen', text: 'Insulin frisätts men cellerna svarar svagt, vilket kallas insulinresistens.' },
        { label: '4. Livsstilen', text: 'Fysisk aktivitet ökar cellernas insulinkänslighet, medan stillasittande försämrar den.' },
        { label: '5. Åtgärden', text: 'Regelbunden motion, fibrer i maten och viktminskning förbättrar blodsockerkontrollen.' },
      ],
    },
    misconceptions: [
      { myth: 'Immunförsvaret blir starkare av att man undviker all smitta.', correction: 'Immunförsvaret behöver träning, men vaccination ger skydd utan sjukdomens risker.' },
      { myth: 'Typ 2-diabetes beror bara på dåliga vanor.', correction: 'Arv spelar stor roll, och sjukdomen påverkas av både gener och levnadsvillkor.' },
      { myth: 'Antibiotika hjälper mot förkylning.', correction: 'Antibiotika verkar mot bakterier, inte virus. Felaktig användning driver på resistensutvecklingen.' },
      { myth: 'Hälsa är enbart ett individuellt ansvar.', correction: 'Folkhälsan påverkas av utbildning, ekonomi, boende och lagstiftning, som individen inte råder över.' },
    ],
    exam: [
      'Kunna beskriva hur cirkulation, andning och matspjälkning samverkar.',
      'Kunna förklara homeostas med ett exempel på återkoppling.',
      'Kunna redogöra för insulinets och glukagons roll.',
      'Kunna förklara skillnaden mellan typ 1- och typ 2-diabetes.',
      'Kunna beskriva hur vaccination ger skydd och vad herdimmunitet innebär.',
      'Kunna diskutera vad som påverkar folkhälsan i ett samhälle.',
    ],
    inquiry: 'Välj en folksjukdom och analysera orsaker, mekanism och förebyggande åtgärder utifrån naturvetenskapliga begrepp.',
    assessment:
      'Du visar att du kan området när du kan förklara en sjukdom med en mekanism i kroppen och koppla den till både biologiska och samhälleliga faktorer.',
  },

  'energi-och-klimat': {
    title: 'Energi och klimat',
    summary:
      'Kapitlet behandlar energiformer och energikällor, växthuseffekten, klimatförändringarnas orsaker och följder samt möjliga åtgärder för omställning.',
    concepts: ['energiprincipen', 'förnybar energi', 'växthuseffekt', 'koldioxidbudget', 'klimatåtgärd'],
    intro: [
      'Allt som rör sig, värms upp eller lyser kräver energi. Hur energin produceras och används avgör både resursfrågan och klimatpåverkan.',
      'Kapitlet förklarar vad växthuseffekten är, varför den förstärks av mänskliga utsläpp och vilka åtgärder som faktiskt minskar utsläppen.',
    ],
    parts: [
      {
        heading: '1. Energi och energikällor',
        paragraphs: [
          'Energiprincipen säger att energi varken skapas eller förstörs, bara omvandlas. Vid varje omvandling går en del förlorad som värme, vilket är skälet till att verkningsgrad är ett centralt begrepp.',
          'Förnybara energikällor förnyas inom en mänsklig tidshorisont: sol, vind, vatten, biomassa och geotermisk energi. Icke-förnybara källor som kol, olja och gas tar miljoner år att bilda.',
          'Sveriges elproduktion domineras av vattenkraft och kärnkraft, med en snabbt växande andel vindkraft. Vattenkraften är reglerbar och kan snabbt anpassas efter efterfrågan.',
          'El är en energibärare, inte en källa. Den måste produceras vid varje tillfälle den används, vilket ställer krav på lagring och reglerkraft när andelen väderberoende kraft ökar.',
        ],
      },
      {
        heading: '2. Växthuseffekten',
        paragraphs: [
          'Växthuseffekten är en naturlig process. Solstrålning värmer jorden, och jorden avger värmestrålning som växthusgaser fångar upp och skickar tillbaka.',
          'Utan växthuseffekten skulle medeltemperaturen vara omkring minus arton grader. Med den är den cirka femton grader, vilket gör livet möjligt.',
          'Koldioxid, metan, lustgas och vattenånga är de viktigaste växthusgaserna. Koldioxid stannar länge i atmosfären, medan metan är kraftfullare men kortlivad.',
          'Förbränning av fossila bränslen tillför koldioxid som tidigare varit lagrad i marken. Det rubbar balansen och förstärker växthuseffekten.',
        ],
      },
      {
        heading: '3. Konsekvenser',
        paragraphs: [
          'Den globala medeltemperaturen har stigit med cirka 1,2 grader sedan förindustriell tid. Uppvärmningen är inte jämnt fördelad: Arktis värms betydligt snabbare.',
          'Havsnivån stiger av två skäl: varmt vatten tar större plats, och smältande glaciärer och inlandsisar tillför vatten. För Sverige är landhöjningen ett visst skydd, men kustnära områden påverkas ändå.',
          'Extremväder blir vanligare och kraftigare. Värmeböljor, skyfall och torka ökar, vilket påverkar jordbruk, infrastruktur och människors hälsa.',
          'Haven tar upp en stor del av koldioxiden och blir surare. Försurning av havet försvårar för koraller och djur med kalkskal, med följder för hela näringsväven.',
        ],
      },
      {
        heading: '4. Åtgärder och omställning',
        paragraphs: [
          'Koldioxidbudgeten anger hur mycket koldioxid som kan släppas ut för att en viss temperaturgräns ska hållas. Ju längre utsläppen fortsätter, desto mindre blir budgeten.',
          'Åtgärder delas in i utsläppsminskning och anpassning. Minskning handlar om att ersätta fossil energi, effektivisera och ändra konsumtion. Anpassning handlar om att möta effekter som redan är oundvikliga.',
          'Ekonomiska styrmedel som koldioxidskatt och utsläppshandel gör utsläpp dyrare. Sverige införde koldioxidskatt 1991 och har sedan dess sänkt utsläppen samtidigt som ekonomin vuxit.',
          'Omställningen är också en rättvisefråga. Länder som bidragit minst till utsläppen drabbas ofta hårdast och har minst resurser att anpassa sig.',
        ],
      },
    ],
    model: {
      title: 'Modell: förstärkt växthuseffekt',
      formula: 'fossila utsläpp + växthusgaser ⇒ ökad värmestrålning tillbaka ⇒ högre temperatur',
      symbols: [
        { symbol: 'växthusgas', meaning: 'gas som fångar värmestrålning i atmosfären' },
        { symbol: 'verkningsgrad', meaning: 'andel av energin som blir nyttigt arbete' },
        { symbol: 'koldioxidbudget', meaning: 'återstående utsläppsutrymme vid en temperaturgräns' },
      ],
      note: 'Växthuseffekten är naturlig och nödvändig. Problemet är den förstärkning som mänskliga utsläpp orsakar.',
    },
    process: {
      title: 'Beräkna klimatpåverkan från en aktivitet',
      steps: [
        { label: '1. Bestäm aktiviteten', text: 'Vad ska beräknas, och under vilken tidsperiod?' },
        { label: '2. Hitta utsläppsfaktorn', text: 'Hur mycket koldioxid per enhet, till exempel per liter eller kilowattimme?' },
        { label: '3. Räkna', text: 'Multiplicera mängden med faktorn och summera alla delar.' },
        { label: '4. Jämför alternativ', text: 'Vilken åtgärd minskar utsläppen mest per krona eller per insatt resurs?' },
        { label: '5. Resonera', text: 'Vilka osäkerheter finns i faktorn och vilka utsläpp ingår inte?' },
      ],
      note: 'En beräkning är aldrig bättre än sina faktorer. Redovisa vilka antaganden som gjorts.',
    },
    example: {
      title: 'Genomfört exempel: bensinbil eller elbil',
      steps: [
        { label: '1. Aktiviteten', text: 'Körning 1 500 mil per år, jämförelse mellan bensinbil och elbil.' },
        { label: '2. Faktorerna', text: 'Bensinbil cirka 1,5 kg koldioxid per mil; elbil cirka 0,05 kg per mil med svensk elmix.' },
        { label: '3. Beräkningen', text: 'Bensinbilen ger cirka 2 250 kg per år, elbilen cirka 75 kg vid användning.' },
        { label: '4. Jämförelsen', text: 'Skillnaden är stor i drift, men elbilens batteri ger utsläpp vid tillverkningen.' },
        { label: '5. Slutsatsen', text: 'Över bilens livslängd blir elbilen klart bättre med svensk elmix, men känslig för hur elen produceras.' },
      ],
    },
    misconceptions: [
      { myth: 'Växthuseffekten är skadlig och borde avskaffas.', correction: 'Den naturliga växthuseffekten är nödvändig för livet. Problemet är den mänskliga förstärkningen.' },
      { myth: 'Koldioxiden kommer främst från vulkaner.', correction: 'Mänskliga utsläpp överstiger naturliga utsläpp med stor marginal och är orsaken till den observerade uppvärmningen.' },
      { myth: 'El är en energikälla och därför utsläppsfri.', correction: 'El är en energibärare. Utsläppen beror på hur elen produceras.' },
      { myth: 'Ozonhålet och växthuseffekten är samma problem.', correction: 'Ozonhålet handlar om ozonlagrets nedbrytning och har andra orsaker, även om båda är atmosfärsfrågor.' },
    ],
    exam: [
      'Kunna förklara energiprincipen och vad verkningsgrad innebär.',
      'Kunna skilja på förnybara och icke-förnybara energikällor.',
      'Kunna förklara den naturliga och den förstärkta växthuseffekten.',
      'Kunna redogöra för konsekvenser av uppvärmningen.',
      'Kunna skilja på utsläppsminskning och klimatanpassning.',
      'Kunna beräkna och jämföra klimatpåverkan från två alternativ.',
    ],
    inquiry: 'Beräkna klimatpåverkan från en av dina egna aktiviteter och jämför med ett alternativ som ger lägre utsläpp.',
    assessment:
      'Du visar att du kan området när du kan förklara växthuseffekten som mekanism och beräkna och motivera åtgärder utifrån en jämförelse.',
  },

  'resurser-kretslopp-och-miljogifter': {
    title: 'Resurser, kretslopp och miljögifter',
    summary:
      'Kapitlet behandlar hushållning med naturresurser, kolets, kvärets och fosforns kretslopp, luft- och vattenföroreningar samt kemikalier och mikroplaster i vardagen.',
    concepts: ['naturresurs', 'kretslopp', 'övergödning', 'miljögift', 'mikroplast'],
    intro: [
      'Materia försvinner inte när vi använt den, den hamnar någonstans. Kunskap om kretsloppen förklarar varför ett utsläpp på en plats kan ge skador långt bort.',
      'Kapitlet går igenom de viktigaste kretsloppen och de föroreningar som följer med dem.',
    ],
    parts: [
      {
        heading: '1. Naturresurser och hushållning',
        paragraphs: [
          'Naturresurser delas in i förnybara och icke-förnybara. Även förnybara resurser kan överutnyttjas om förbrukningen är snabbare än återbildningen, som vid överfiske.',
          'Metaller som järn, koppar och litium finns i begränsad mängd. De kan återvinnas men inte nyskapas, och utvinningen kräver energi och påverkar landskap och vatten.',
          'Cirkulär ekonomi innebär att material återanvänds och repareras i stället för att slängas. Det minskar behovet av ny utvinning och mängden avfall.',
          'Avfallstrappan rangordnar hanteringen: minska, återanvända, materialåtervinna, energiåtervinna och sist deponera. Ju högre upp i trappan, desto mindre resursförlust.',
        ],
      },
      {
        heading: '2. Kolets, kvärets och fosforns kretslopp',
        paragraphs: [
          'Kolet cirkulerar mellan atmosfären, haven, marken och organismerna. Fotosyntes binder kol, cellandning och nedbrytning frigör det, och förbränning av fossila bränslen tillför ny koldioxid.',
          'Kväve är nödvändigt för protein och DNA men kan inte användas direkt av de flesta organismer. Kvävefixerande bakterier omvandlar luftens kvävgas till användbara föreningar.',
          'Fosfor finns i berggrunden och är en ändlig resurs. Den används i gödselmedel och hamnar via jordbruk och avlopp i vattendrag, där den ger övergödning.',
          'Övergödning leder till algblomning, syrebrist och döda bottnar. Åtgärder är bättre rening av avloppsvatten, skyddszoner mot vattendrag och minskad gödsling.',
        ],
      },
      {
        heading: '3. Luft- och vattenföroreningar',
        paragraphs: [
          'Svaveldioxid från förbränning gav tidigare surt regn, som försurade sjöar och skog. Internationella avtal och kalkning har minskat problemet kraftigt i Sverige.',
          'Kväveoxider från trafik bildar marknära ozon, som skadar lungorna och vegetationen. Partiklar från vedeldning och däck sliter på hjärta och lungor.',
          'Kväveoxider och svaveldioxid bildar syra som tillsammans med kväve göder marken. Återhämtningen från försurningen är långsam eftersom markens buffertförmåga minskat.',
          'Vattenföroreningar kommer från jordbruk, avlopp, industrier och båttrafik. Bottenfärger med koppar är ett exempel på utsläpp som drabbar livet i kustvatten.',
        ],
      },
      {
        heading: '4. Kemikalier och mikroplaster',
        paragraphs: [
          'Kemikalier regleras genom EU:s Reach-förordning, där ämnen prövas och kan förbjudas. Principen om försiktighet innebär att osäkerhet om risk inte ska hindra försiktiga åtgärder.',
          'Miljögifter är ämnen som är giftiga, långlivade och anrikas i näringskedjan. PCB och DDT är klassiska exempel som förbjöds efter att ha skadat rovfåglar och däggdjur.',
          'Mikroplaster bildas när plast bryts ner i naturen. Partiklarna finns i hav, mark och dricksvatten och tas upp av djur, men forskningen om hälsoeffekter är ännu inte entydig.',
          'Läkemedelsrester i avloppsvatten är ett växande problem. Reningsverk är inte byggda för att ta bort dem, och resterna kan påverka fiskars beteende och fortplantning.',
        ],
      },
    ],
    model: {
      title: 'Modell: föroreningens väg',
      formula: 'utsläpp + spridning + anrikning ⇒ effekt långt från källan',
      symbols: [
        { symbol: 'anrikning', meaning: 'koncentrationen ökar högre upp i näringskedjan' },
        { symbol: 'övergödning', meaning: 'för stor tillförsel av näring till vatten' },
        { symbol: 'cirkulär ekonomi', meaning: 'material återanvänds i stället för att slängas' },
      ],
      note: 'Föroreningen stannar inte där den släpptes ut. Det som hamnar i luften faller ner i mark och vatten någon annanstans.',
    },
    process: {
      title: 'Spåra en förorening',
      steps: [
        { label: '1. Identifiera källan', text: 'Var uppstår utsläppet och i vilken form?' },
        { label: '2. Följ spridningen', text: 'Sprids ämnet med luft, vatten eller via produkter?' },
        { label: '3. Bedöm anrikningen', text: 'Bryts ämnet ner, eller lagras det i organismer och sediment?' },
        { label: '4. Beskriv effekterna', text: 'Vilka organismer och ekosystem påverkas, och hur?' },
        { label: '5. Föreslå åtgärd', text: 'Ska utsläppet minskas vid källan, renas eller förbjudas?' },
      ],
      note: 'Att rena i efterhand är oftast dyrare och mindre effektivt än att stoppa utsläppet vid källan.',
    },
    example: {
      title: 'Genomfört exempel: övergödning i en sjö',
      steps: [
        { label: '1. Källan', text: 'Avlopp från enskilda hushåll och läckage från gödslad åkermark.' },
        { label: '2. Spridningen', text: 'Fosfor följer med dagvatten och grundvatten ner i sjön.' },
        { label: '3. Anrikningen', text: 'Fosfor lagras i bottensediment och frigörs igen vid syrebrist.' },
        { label: '4. Effekterna', text: 'Algblomning, grumlighet och syrebrist som slår ut fisk och bottenfauna.' },
        { label: '5. Åtgärden', text: 'Bättre avloppsrening, skyddszoner och minskad gödsling, följt av uppföljning av fosforhalt.' },
      ],
    },
    misconceptions: [
      { myth: 'Förnybara resurser kan inte överutnyttjas.', correction: 'Fisk, skog och jord kan utarmas om förbrukningen är snabbare än återbildningen.' },
      { myth: 'Utsläpp påverkar bara området runt källan.', correction: 'Föroreningar sprids med luft och vatten och kan anrikas långt från utsläppet.' },
      { myth: 'Återvinning löser resursproblemet.', correction: 'Återvinning är viktig men kommer efter att minska och återanvända i avfallstrappan.' },
      { myth: 'Mikroplaster är farliga därför att forskningen visar det.', correction: 'Förekomsten är väl belagd men hälsoeffekterna är ännu delvis okända. Osäkerheten är ett skäl till försiktighet, inte till att förneka förekomsten.' },
    ],
    exam: [
      'Kunna skilja på förnybara och icke-förnybara naturresurser.',
      'Kunna redogöra för avfallstrappans ordning.',
      'Kunna beskriva kolets, kvärets och fosforns kretslopp.',
      'Kunna förklara vad övergödning beror på och hur den motverkas.',
      'Kunna ge exempel på luft- och vattenföroreningar och deras effekter.',
      'Kunna förklara vad anrikning av miljögifter innebär.',
    ],
    inquiry: 'Spåra en förorening från en lokal källa till dess effekt och föreslå en åtgärd vid källan.',
    assessment:
      'Du visar att du kan området när du kan följa ett ämne genom kretsloppet och förklara både spridning, anrikning och effekt.',
  },

  'naturvetenskapligt-arbetssatt': {
    title: 'Naturvetenskapligt arbetssätt',
    summary:
      'Kapitlet behandlar hypoteser och experiment, mätning och felkällor, källkritik och hur naturvetenskaplig kunskap används och granskas i samhället.',
    concepts: ['hypotes', 'experiment', 'kontrollgrupp', 'felkälla', 'peer review'],
    intro: [
      'Naturvetenskap bygger på att påståenden ska kunna prövas av andra. Det som inte går att pröva är inte naturvetenskap, även om det kan vara viktigt på andra sätt.',
      'Kapitlet ger redskap för att själv genomföra en undersökning och för att granska naturvetenskapliga påståenden i medier och reklam.',
    ],
    parts: [
      {
        heading: '1. Från fråga till hypotes',
        paragraphs: [
          'En undersökning börjar med en fråga som går att besvara med mätningar. Formuleringen avgör vad som ska mätas och vilken metod som är möjlig.',
          'En hypotes är ett prövbart antagande som anger ett förväntat samband. En bra hypotes är specifik nog att kunna motbevisas.',
          'Variabler är de faktorer som undersöks. Den oberoende variabeln ändras av försöksledaren, den beroende variabeln mäts, och kontrollvariablerna hålls konstanta.',
          'En kontrollgrupp får ingen behandling eller en placebobehandling. Utan kontrollgrupp går det inte att avgöra om en förändring beror på behandlingen eller på något annat.',
        ],
      },
      {
        heading: '2. Mätning och felkällor',
        paragraphs: [
          'Mätningar är alltid behäftade med osäkerhet. Systematiska fel drar alla värden åt samma håll, till exempel en felkalibrerad våg, medan slumpmässiga fel varierar mellan mätningarna.',
          'Noggrannhet handlar om hur nära det sanna värdet mätningen ligger. Precision handlar om hur nära mätningarna ligger varandra. En precisionsmätning kan vara systematisk fel.',
          'Repeterbarhet kräver att metoden beskrivs så noga att någon annan kan upprepa den. Det är därför laborationsrapporter redogör för utrustning, mängder och tillvägagångssätt.',
          'Ett enskilt resultat är svagt underlag. Slutsatser kräver upprepade mätningar och tillräckligt stort underlag för att slumpen inte ska förklara utfallet.',
        ],
      },
      {
        heading: '3. Källkritik och granskning',
        paragraphs: [
          'Vetenskapliga artiklar granskas av andra forskare före publicering, så kallad peer review. Granskningen garanterar inte att resultatet är sant, men den filtrerar bort uppenbara fel.',
          'En studie kan vara liten, gjord på djur eller finansierad av en intressent. Alla dessa faktorer påverkar hur mycket slutsatsen kan generaliseras.',
          'Medier rapporterar ofta en enskild studie som en säker sanning. Källkritik innebär att söka efter flera studier, forskningsöversikter och information om vilka som finansierat dem.',
          'Reklam använder naturvetenskapliga ord för att skapa förtroende. Påståenden om effekt ska ha stöd i oberoende forskning, inte bara i en referenslista.',
        ],
      },
      {
        heading: '4. Naturvetenskap och samhälle',
        paragraphs: [
          'Naturvetenskapen beskriver vad som är möjligt och sannolikt, men avgör inte vad som är önskvärt. Det är en politisk och etisk fråga.',
          'Osäkerhet hanteras med försiktighetsprincipen när konsekvenserna kan bli allvarliga och oåterkalleliga. Att vänta på fullständig kunskap kan då vara det riskfyllda valet.',
          'Forskning på människor och djur kräver etisk prövning. Samtycke, anonymitet och nytta i förhållande till risk är grundläggande krav.',
          'Naturvetenskaplig kunskap är inte en åsikt bland andra. Den kan ifrågasättas, men kritiken måste bygga på belägg och kunna prövas.',
        ],
      },
    ],
    model: {
      title: 'Modell: undersökningens kedja',
      formula: 'fråga → hypotes → metod → mätning → analys → slutsats',
      symbols: [
        { symbol: 'kontrollgrupp', meaning: 'grupp som inte får behandlingen, används för jämförelse' },
        { symbol: 'systematiskt fel', meaning: 'fel som drar alla mätvärden i samma riktning' },
        { symbol: 'peer review', meaning: 'granskning av forskare före publicering' },
      ],
      note: 'En undersökning som inte kan upprepas ger inget vetenskapligt stöd, hur noggrant den än utförts.',
    },
    process: {
      title: 'Genomför en undersökning',
      steps: [
        { label: '1. Frågan', text: 'Formulera en fråga som går att besvara med mätningar.' },
        { label: '2. Hypotesen', text: 'Skriv ett prövbart antagande om det förväntade sambandet.' },
        { label: '3. Metoden', text: 'Bestäm variabler, kontrollgrupp och hur mätningen ska gå till.' },
        { label: '4. Genomför och notera', text: 'Följ metoden, upprepa mätningarna och skriv ned allt som avviker.' },
        { label: '5. Analysera', text: 'Jämför resultaten, bedöm felkällor och dra en slutsats som håller för osäkerheten.' },
      ],
      note: 'Redovisa även resultat som inte stöder hypotesen. Ett motbevis är också ett resultat.',
    },
    example: {
      title: 'Genomfört exempel: påverkar ljus tillväxten?',
      steps: [
        { label: '1. Frågan', text: 'Växer krasseplantor snabbare i mer ljus?' },
        { label: '2. Hypotesen', text: 'Plantor med tolv timmars ljus per dygn blir längre än plantor med sex timmar.' },
        { label: '3. Metoden', text: 'Tio plantor per grupp, samma jord, temperatur och vattenmängd; längden mäts varje dag.' },
        { label: '4. Resultatet', text: 'Gruppen med tolv timmar blev i genomsnitt 2,4 cm längre, men två plantor dog i varje grupp.' },
        { label: '5. Slutsatsen', text: 'Hypotesen stöds, men bortfallet och det lilla antalet gör att slutsatsen måste formuleras försiktigt.' },
      ],
    },
    misconceptions: [
      { myth: 'En hypotes är samma sak som en gissning.', correction: 'En hypotes är ett prövbart antagande med ett förväntat samband, inte en fri gissning.' },
      { myth: 'Om två saker samvarierar beror det ena på det andra.', correction: 'Samvariation kan bero på en tredje faktor eller på slumpen. Orsak kräver mer än ett samband.' },
      { myth: 'En publicerad studie är alltid tillförlitlig.', correction: 'Granskning filtrerar bort en del fel men garanterar inte sanning. Studiens storlek, metod och finansiering måste bedömas.' },
      { myth: 'Vetenskap ger säkra svar.', correction: 'Vetenskap ger gradvis bättre stödda svar med redovisad osäkerhet. Slutsatser kan ändras när nytt underlag kommer.' },
    ],
    exam: [
      'Kunna formulera en prövbar hypotes utifrån en fråga.',
      'Kunna skilja på beroende, oberoende och kontrollerade variabler.',
      'Kunna förklara varför en kontrollgrupp behövs.',
      'Kunna skilja på systematiska och slumpmässiga fel.',
      'Kunna granska ett naturvetenskapligt påstående i medier eller reklam.',
      'Kunna diskutera försiktighetsprincipen vid vetenskaplig osäkerhet.',
    ],
    inquiry: 'Genomför en egen undersökning med hypotes, kontrollgrupp och upprepade mätningar och redovisa felkällor.',
    assessment:
      'Du visar att du kan området när du kan genomföra en undersökning som någon annan kan upprepa och granska ett påstående utan att övertolka resultatet.',
  },
};

export const naturkunskap1bChapters = Object.entries(naturkunskap1b).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
