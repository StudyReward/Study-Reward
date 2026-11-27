// Yrkesämnen – Bygg- och anläggningsprogrammet.
//
// Bygg och anläggning 1 och Bygg och anläggning 2.

export const byggOchAnlaggning1 = {
  'byggprocessen': {
    title: 'Byggprocessen',
    summary:
      'Kapitlet behandlar byggprocessens skeden från idé och planering till produktion och överlämning, samt vilka roller som är inblandade.',
    concepts: ['byggprocess', 'program', 'bygghandling', 'besiktning', 'roller'],
    intro: [
      'Ett byggprojekt följer en kedja av skeden där varje steg bygger på det föregående.',
      'Kapitlet behandlar skedena och vilka handlingar som styr arbetet på plats.',
    ],
    parts: [
      {
        heading: '1. Från behov till byggstart',
        paragraphs: [
          'Processen börjar med ett behov som utreds i ett program med krav på funktion, ytor och ekonomi.',
          'Detaljplan och bygglov avgör vad som får byggas och hur.',
          'Bygghandlingar i form av ritningar och beskrivningar tas fram innan produktionen startar.',
        ],
      },
      {
        heading: '2. Produktion',
        paragraphs: [
          'Produktionen leds av en platschef och organiseras i arbetslag med olika yrkesroller.',
          'Tidsplanen styr ordningen mellan moment och samordnar underentreprenörer.',
          'Ändringar under produktionen ska hanteras formellt, annars uppstår fel och merkostnader.',
        ],
      },
      {
        heading: '3. Avslutning',
        paragraphs: [
          'Egenkontroll och slutbesiktning kontrollerar att arbetet motsvarar handlingarna.',
          'Fel som noteras förs till en åtgärdslista och rättas innan godkännande.',
          'Dokumentation och relationshandlingar lämnas över till förvaltningen.',
        ],
      },
      {
        heading: '4. Roller och ansvar',
        paragraphs: [
          'Byggherren beställer arbetet och bär ansvaret för projektet.',
          'Entreprenören utför arbetet enligt avtalade handlingar.',
          'Kontrollansvarig enligt PBL granskar att kraven följs i bygglovsärenden.',
        ],
      },
    ],
    model: {
      title: 'Modell: byggprocessens skeden',
      formula: 'program → projektering → produktion → besiktning → förvaltning',
      symbols: [
        { symbol: 'bygghandling', meaning: 'ritning eller beskrivning som styr utförandet' },
        { symbol: 'egenkontroll', meaning: 'utförarens egen kontroll av det egna arbetet' },
        { symbol: 'relationshandling', meaning: 'ritning som visar hur det faktiskt blev' },
      ],
      note: 'Ju senare i processen ett fel upptäcks, desto dyrare blir det att rätta.',
    },
    process: {
      title: 'Förbered ett arbetsmoment',
      steps: [
        { label: '1. Läs handlingarna', text: 'Vilka ritningar och beskrivningar gäller för momentet?' },
        { label: '2. Kontrollera förutsättningarna', text: 'Är underlaget klart och materialet på plats?' },
        { label: '3. Planera säkerheten', text: 'Vilka risker finns och vilket skydd krävs?' },
        { label: '4. Utför', text: 'Arbeta enligt handling och branschens metodbeskrivning.' },
        { label: '5. Kontrollera', text: 'Mät, dokumentera och rapportera avvikelser.' },
      ],
      note: 'Arbeta aldrig på ett underlag du inte förstår. Fråga innan arbetet börjar, inte efteråt.',
    },
    example: {
      title: 'Genomfört exempel: gjutning av en platta',
      steps: [
        { label: '1. Handlingarna', text: 'Ritning visar mått, armering och betongkvalitet.' },
        { label: '2. Förutsättningarna', text: 'Form och armering är kontrollerade och godkända.' },
        { label: '3. Säkerheten', text: 'Fallskydd och ordning kring arbetsplatsen säkras.' },
        { label: '4. Utförandet', text: 'Betongen gjuts, vibreras och ytan behandlas.' },
        { label: '5. Kontrollen', text: 'Härdning följs upp och egenkontrollen dokumenteras.' },
      ],
    },
    misconceptions: [
      { myth: 'Byggprocessen börjar när byggarbetarna kommer till platsen.', correction: 'Produktionen är ett sent skede. Program, projektering och lov kommer först.' },
      { myth: 'Muntliga ändringar kan genomföras direkt.', correction: 'Ändringar ska hanteras formellt så att ansvar och kostnad blir tydliga.' },
      { myth: 'Besiktning är en formalitet.', correction: 'Besiktningen avgör om arbetet uppfyller kraven och vilka fel som måste åtgärdas.' },
      { myth: 'Relationshandlingar är samma sak som bygghandlingar.', correction: 'Relationshandlingar visar det utförda resultatet, inte planen.' },
    ],
    exam: [
      'Kunna beskriva byggprocessens huvudskeden.',
      'Kunna förklara vad en bygghandling används till.',
      'Kunna redogöra för tre yrkesroller i produktionen.',
      'Kunna förklara syftet med egenkontroll.',
      'Kunna beskriva vad som händer vid slutbesiktning.',
      'Kunna motivera varför ändringar ska hanteras formellt.',
    ],
    inquiry: 'Följ ett byggprojekt i din närhet och beskriv vilka skeden som återstår.',
    assessment:
      'Du visar att du kan området när du kan beskriva byggprocessen och arbeta utifrån gällande handlingar.',
  },

  'material-och-verktyg': {
    title: 'Material och verktyg',
    summary:
      'Kapitlet behandlar vanliga byggmaterial, deras egenskaper och användning samt hur verktyg och maskiner hanteras säkert.',
    concepts: ['byggmaterial', 'betong', 'trä', 'gips', 'verktyg'],
    intro: [
      'Materialval påverkar hållbarhet, arbetsmiljö och underhåll. Verktyg ska väljas efter uppgift och hanteras säkert.',
      'Kapitlet behandlar de vanligaste materialen och verktygen på en byggarbetsplats.',
    ],
    parts: [
      {
        heading: '1. Trä och skivmaterial',
        paragraphs: [
          'Trä används i stommar, reglar och inredning och påverkas av fukt genom att svälla och krympa.',
          'Skivmaterial som gips och plywood har olika egenskaper vid brand, fukt och ljud.',
          'Fuktkvot ska kontrolleras innan trä byggs in, annars uppstår rörelser och sprickor.',
        ],
      },
      {
        heading: '2. Betong och murverk',
        paragraphs: [
          'Betongens hållfasthet bestäms av blandning, armering och härdning.',
          'Betong måste skyddas mot uttorkning under härdning och mot frost i ung ålder.',
          'Murverk av tegel eller block kräver rätt bruk och förband för stabilitet.',
        ],
      },
      {
        heading: '3. Isolering och tätskikt',
        paragraphs: [
          'Värmeisolering minskar värmeförluster och måste sluta tätt för att fungera.',
          'Fuktspärr ska placeras på rätt sida av konstruktionen för att undvika fukt i stommen.',
          'Tätskikt i våtutrymmen är avgörande för att undvika vattenskador.',
        ],
      },
      {
        heading: '4. Verktyg och maskiner',
        paragraphs: [
          'Handverktyg ska vara hela och anpassade till uppgiften.',
          'Elverktyg kräver kontroll av kabel, skydd och personlig skyddsutrustning.',
          'Maskiner får bara användas av den som har utbildning och behörighet.',
        ],
      },
    ],
    model: {
      title: 'Modell: materialval',
      formula: 'funktion + miljö + hållbarhet + bearbetning',
      symbols: [
        { symbol: 'fuktkvot', meaning: 'hur mycket vatten träet innehåller' },
        { symbol: 'tätskikt', meaning: 'skikt som hindrar vatten att tränga in' },
        { symbol: 'förband', meaning: 'hur stenar eller block läggs för stabilitet' },
      ],
      note: 'Fel material i fel miljö är en vanlig orsak till skador som visar sig först efter år.',
    },
    process: {
      title: 'Välj material och verktyg',
      steps: [
        { label: '1. Läs kraven', text: 'Vilken funktion ska materialet ha och i vilken miljö?' },
        { label: '2. Jämför alternativ', text: 'Egenskaper, kostnad och underhåll.' },
        { label: '3. Kontrollera leveransen', text: 'Är materialet helt, torrt och av rätt sort?' },
        { label: '4. Välj verktyg', text: 'Rätt verktyg för materialet och med rätt skydd.' },
        { label: '5. Arbeta enligt anvisning', text: 'Följ tillverkarens och branschens anvisningar.' },
      ],
      note: 'Kontrollera materialet vid leverans. Skadade material som byggs in upptäcks först vid besiktning.',
    },
    example: {
      title: 'Genomfört exempel: våtutrymme',
      steps: [
        { label: '1. Kraven', text: 'Ytan ska tåla vatten, rengöring och rörelser i underlaget.' },
        { label: '2. Materialen', text: 'Fuktbeständig skiva, tätskikt och kakel väljs.' },
        { label: '3. Leveransen', text: 'Skivor och tätskikt kontrolleras mot följesedel.' },
        { label: '4. Verktygen', text: 'Verktyg för skivmontage och tätskikt med rätt skydd.' },
        { label: '5. Utförandet', text: 'Tätskiktet läggs enligt anvisning med förstärkning i hörn.' },
      ],
    },
    misconceptions: [
      { myth: 'Fuktig trä kan byggas in om den torkar senare.', correction: 'Inbyggd fukt kan ge mögel och rörelser. Fuktkvoten ska kontrolleras före montage.' },
      { myth: 'Tjockare isolering löser alla fuktproblem.', correction: 'Isolering kräver korrekt fuktspärr och ventilation för att fungera.' },
      { myth: 'Alla skivmaterial tål fukt.', correction: 'Gips och spånskiva har olika fuktbeständighet och ska väljas efter miljö.' },
      { myth: 'Elverktyg kan användas utan skyddsutrustning om arbetet är kort.', correction: 'Skyddsutrustning krävs oavsett arbetets längd.' },
    ],
    exam: [
      'Kunna ange tre byggmaterial och deras användning.',
      'Kunna förklara varför fuktkvot är viktig i trä.',
      'Kunna redogöra för betongens härdning.',
      'Kunna förklara tätskiktets funktion i våtutrymmen.',
      'Kunna välja verktyg för ett givet moment.',
      'Kunna motivera skyddsutrustning vid maskinanvändning.',
    ],
    inquiry: 'Jämför två material för samma byggdel och motivera vilket du skulle välja.',
    assessment:
      'Du visar att du kan området när du kan välja material och verktyg utifrån funktion, miljö och säkerhet.',
  },

  'matning-och-utsattning': {
    title: 'Mätning och utsättning',
    summary:
      'Kapitlet behandlar mätinstrument, utsättning av byggdelar, kontroll av mått och hur avvikelser hanteras.',
    concepts: ['utsättning', 'nivellering', 'mått', 'tolerans', 'kontroll'],
    intro: [
      'Rätt läge och rätt mått är grunden för att byggdelar ska passa ihop.',
      'Kapitlet behandlar mätning, utsättning och kontroll på arbetsplatsen.',
    ],
    parts: [
      {
        heading: '1. Mätinstrument',
        paragraphs: [
          'Måttband och avvägningsinstrument används för längder och höjder.',
          'Lasern ger en referenslinje och förenklar höjdkontroll över större ytor.',
          'Instrument ska kontrolleras och kalibreras så att mätningen är tillförlitlig.',
        ],
      },
      {
        heading: '2. Utsättning',
        paragraphs: [
          'Utsättning innebär att byggdelens läge markeras utifrån ritning och fixpunkter.',
          'Höjder utgår från en bestämd referenspunkt som dokumenteras.',
          'Diagonaler används för att kontrollera att vinklar är räta.',
        ],
      },
      {
        heading: '3. Toleranser',
        paragraphs: [
          'Toleranser anger hur stor avvikelse som är acceptabel.',
          'För stora avvikelser ger problem vid montage och i nästa moment.',
          'Toleranser ska kontrolleras innan arbetet fortsätter, inte i efterhand.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Utsättningsdata och kontrollmätningar ska dokumenteras.',
          'Avvikelser rapporteras till arbetsledningen och åtgärdas.',
          'Mätprotokoll är underlag för egenkontroll och besiktning.',
        ],
      },
    ],
    model: {
      title: 'Modell: utsättning',
      formula: 'referens + mått från ritning + kontroll = rätt läge',
      symbols: [
        { symbol: 'fixpunkt', meaning: 'känd punkt som mätningen utgår från' },
        { symbol: 'tolerans', meaning: 'tillåten avvikelse från angivet mått' },
        { symbol: 'nivellering', meaning: 'bestämning av höjdskillnader' },
      ],
      note: 'Mät två gånger innan du markerar. Ett fel i utsättningen följer med genom hela bygget.',
    },
    process: {
      title: 'Sätt ut en byggdel',
      steps: [
        { label: '1. Läs ritningen', text: 'Vilka mått och referenser gäller?' },
        { label: '2. Kontrollera referensen', text: 'Stämmer fixpunkten med handlingarna?' },
        { label: '3. Mät och markera', text: 'Sätt ut läge och höjd enligt ritning.' },
        { label: '4. Kontrollera', text: 'Mät diagonaler och höjder mot toleransen.' },
        { label: '5. Dokumentera', text: 'Skriv in resultatet i kontrollprotokollet.' },
      ],
      note: 'Kontrollera alltid mot en andra referens. Två oberoende mätningar avslöjar fel.',
    },
    example: {
      title: 'Genomfört exempel: utsättning av vägg',
      steps: [
        { label: '1. Ritningen', text: 'Väggen ska ligga 3 200 mm från ytterväggens insida.' },
        { label: '2. Referensen', text: 'Ytterväggens läge kontrolleras mot fixpunkten.' },
        { label: '3. Markeringen', text: 'Måttet mäts ut i båda ändar och en lina spänns.' },
        { label: '4. Kontrollen', text: 'Diagonalmätning visar att vinkeln är rät.' },
        { label: '5. Dokumentationen', text: 'Utsättningen noteras i egenkontrollen.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett måttband räcker för all utsättning.', correction: 'Höjd och vinkel kräver nivelleringsinstrument eller laser för att bli tillförlitliga.' },
      { myth: 'Små avvikelser spelar ingen roll.', correction: 'Avvikelser förstärks i nästa moment och kan göra montaget omöjligt.' },
      { myth: 'Utsättning kan göras efter att arbetet börjat.', correction: 'Utsättningen ska vara klar och kontrollerad innan momentet startar.' },
      { myth: 'Dokumentation av mätning är onödig.', correction: 'Mätprotokollet är bevis för att arbetet ligger inom toleransen.' },
    ],
    exam: [
      'Kunna ange vilka instrument som används vid mätning.',
      'Kunna förklara vad utsättning innebär.',
      'Kunna förklara varför diagonalmätning används.',
      'Kunna redogöra för vad en tolerans är.',
      'Kunna beskriva hur en avvikelse hanteras.',
      'Kunna motivera varför mätresultat dokumenteras.',
    ],
    inquiry: 'Sätt ut en byggdel i en övningsmiljö och dokumentera mått och kontroller.',
    assessment:
      'Du visar att du kan området när du kan sätta ut och kontrollera ett läge enligt ritning.',
  },

  'sakerhet-och-arbetsmiljo': {
    title: 'Säkerhet och arbetsmiljö',
    summary:
      'Kapitlet behandlar risker på byggarbetsplatsen, fallskydd, ordning, kemikalier och hur skyddsrutiner följs i praktiken.',
    concepts: ['riskbedömning', 'fallskydd', 'skyddsrond', 'kemikalie', 'arbetsmiljö'],
    intro: [
      'Byggarbetsplatsen förändras varje dag, vilket gör säkerhetsarbetet ständigt pågående.',
      'Kapitlet behandlar de vanligaste riskerna och hur de förebyggs.',
    ],
    parts: [
      {
        heading: '1. Vanliga risker',
        paragraphs: [
          'Fall från höjd är den vanligaste allvarliga olyckan på byggarbetsplatser.',
          'Lyft och tunga material ger belastningsskador och klämskador.',
          'Damm, buller och kemikalier påverkar hälsan på längre sikt.',
        ],
      },
      {
        heading: '2. Skydd',
        paragraphs: [
          'Fallskydd ska finnas vid arbete över två meter och kontrolleras före användning.',
          'Personlig skyddsutrustning som hjälm, skor och hörselskydd är ett sista skydd, inte det första.',
          'Ordning och reda minskar snubbling, fall och brandrisk.',
        ],
      },
      {
        heading: '3. Rutiner',
        paragraphs: [
          'Riskbedömning ska göras innan ett nytt moment påbörjas.',
          'Skyddsronder genomförs regelbundet med skyddsombud.',
          'Tillbud ska rapporteras, även när ingen skadats.',
        ],
      },
      {
        heading: '4. Kemikalier och avfall',
        paragraphs: [
          'Kemikalier ska förvaras märkta och med tillgängligt säkerhetsdatablad.',
          'Avfall sorteras enligt gällande regler för att minska miljöpåverkan.',
          'Dammsugning och punktutsug används vid dammande arbete.',
        ],
      },
    ],
    model: {
      title: 'Modell: säkerhetsarbete',
      formula: 'riskbedöm → åtgärda → kontrollera → rapportera',
      symbols: [
        { symbol: 'fallskydd', meaning: 'utrustning som hindrar fall från höjd' },
        { symbol: 'tillbud', meaning: 'händelse som kunde ha skadat någon' },
        { symbol: 'skyddsrond', meaning: 'systematisk genomgång av arbetsplatsens risker' },
      ],
      note: 'Ett tillbud som rapporteras är en olycka som aldrig behöver hända.',
    },
    process: {
      title: 'Gör en riskbedömning',
      steps: [
        { label: '1. Kartlägg momentet', text: 'Vilka arbetsuppgifter ingår och vilka verktyg används?' },
        { label: '2. Identifiera farorna', text: 'Fall, lyft, kemikalier, el och trafik.' },
        { label: '3. Bedöm allvarligheten', text: 'Hur sannolikt och hur allvarligt är det?' },
        { label: '4. Föreslå åtgärder', text: 'Eliminera, skydda eller använd personlig utrustning, i den ordningen.' },
        { label: '5. Följ upp', text: 'Fungerade åtgärderna? Rapportera tillbud.' },
      ],
      note: 'Åtgärder ska i första hand ta bort faran, inte bara skydda personen mot den.',
    },
    example: {
      title: 'Genomfört exempel: arbete på tak',
      steps: [
        { label: '1. Momentet', text: 'Täckning av tak med material som ska lyftas upp.' },
        { label: '2. Farorna', text: 'Fall från kant, fall genom öppning och lyftskada.' },
        { label: '3. Bedömningen', text: 'Fallrisk är hög och kan ge livshotande skador.' },
        { label: '4. Åtgärderna', text: 'Räcken och skyddsnät monteras innan arbetet börjar.' },
        { label: '5. Uppföljningen', text: 'Skyddet kontrolleras dagligen och tillbud rapporteras.' },
      ],
    },
    misconceptions: [
      { myth: 'Skyddsutrustning behövs bara vid stora arbeten.', correction: 'Riskerna finns i vardagliga moment och skyddet ska användas alltid.' },
      { myth: 'Tillbud behöver inte rapporteras om ingen skadades.', correction: 'Tillbud visar risker och är grunden för att förebygga olyckor.' },
      { myth: 'Fallskydd kan användas utan kontroll.', correction: 'Fallskydd ska kontrolleras före användning och efter en händelse.' },
      { myth: 'Kemikalier är ofarliga om de luktar lite.', correction: 'Fara bedöms utifrån säkerhetsdatablad, inte lukt.' },
    ],
    exam: [
      'Kunna ange tre vanliga risker på en byggarbetsplats.',
      'Kunna redogöra för när fallskydd krävs.',
      'Kunna beskriva hur en riskbedömning görs.',
      'Kunna förklara varför tillbud rapporteras.',
      'Kunna ange hur kemikalier ska hanteras.',
      'Kunna motivera åtgärdsordningen vid en risk.',
    ],
    inquiry: 'Gör en riskbedömning för ett moment på en arbetsplats och föreslå åtgärder i rätt ordning.',
    assessment:
      'Du visar att du kan området när du kan identifiera risker och genomföra åtgärder enligt arbetsmiljöreglerna.',
  },
};

export const byggOchAnlaggning2 = {
  'stommar-och-konstruktion': {
    title: 'Stommar och konstruktion',
    summary:
      'Kapitlet behandlar bärande konstruktioner, laster, stabilisering och hur stommar byggs och kontrolleras.',
    concepts: ['stomme', 'last', 'stabilisering', 'armering', 'infästning'],
    intro: [
      'Stommen bär byggnadens laster och överför dem till grunden.',
      'Kapitlet behandlar hur konstruktioner fungerar och hur de utförs korrekt.',
    ],
    parts: [
      {
        heading: '1. Laster',
        paragraphs: [
          'Egenvikt, nyttig last och snölast är exempel på laster som stommen ska bära.',
          'Vindlast påverkar byggnaden horisontellt och kräver stabilisering.',
          'Laster fördelas genom balkar, pelare och väggar ned till grunden.',
        ],
      },
      {
        heading: '2. Stommens delar',
        paragraphs: [
          'Trästommar byggs med reglar och skivor som stabiliserar.',
          'Betongstommar kan gjutas på plats eller monteras som prefabricerade element.',
          'Stålstommar används vid stora spännvidder och hög belastning.',
        ],
      },
      {
        heading: '3. Stabilisering',
        paragraphs: [
          'Diagonalstag och skivverkan hindrar byggnaden från att vrida sig.',
          'Skivor ska fästas enligt anvisning för att ge tillräcklig styvhet.',
          'Öppningar i stabiliserande väggar minskar styvheten och kräver kompensation.',
        ],
      },
      {
        heading: '4. Kontroll',
        paragraphs: [
          'Armering kontrolleras före gjutning avseende mängd, läge och täckande betongskikt.',
          'Infästningar kontrolleras mot handlingarna innan inbyggnad.',
          'Avvikelser dokumenteras och godkänns av konstruktör vid behov.',
        ],
      },
    ],
    model: {
      title: 'Modell: lastens väg',
      formula: 'last → bjälklag → balk/pelare → grund',
      symbols: [
        { symbol: 'nyttig last', meaning: 'last från personer och inredning' },
        { symbol: 'skivverkan', meaning: 'styvnad som skapas av sammansatta skivor' },
        { symbol: 'täckande betongskikt', meaning: 'betong kring armeringen som skyddar mot korrosion' },
      ],
      note: 'Konstruktioner får inte ändras utan konstruktörens godkännande, även små ingrepp kan påverka bärförmågan.',
    },
    process: {
      title: 'Kontrollera en stomme innan gjutning',
      steps: [
        { label: '1. Läs handlingarna', text: 'Vilken armering, dimension och infästning gäller?' },
        { label: '2. Kontrollera formen', text: 'Mått, läge och stabilitet.' },
        { label: '3. Kontrollera armeringen', text: 'Mängd, avstånd, läge och distanser.' },
        { label: '4. Kontrollera infästningar', text: 'Förband och förankringar enligt ritning.' },
        { label: '5. Dokumentera och frigör', text: 'Skriv kontrollen och meddela att gjutning kan ske.' },
      ],
      note: 'När betongen är gjuten går det inte att kontrollera armeringen utan att bryta. Kontrollen måste ske före.',
    },
    example: {
      title: 'Genomfört exempel: bjälklag i betong',
      steps: [
        { label: '1. Handlingarna', text: 'Ritningen anger armeringsmängd och betongkvalitet.' },
        { label: '2. Formen', text: 'Ställningen kontrolleras för höjd och stabilitet.' },
        { label: '3. Armeringen', text: 'Armeringen läggs med rätt avstånd och distanser.' },
        { label: '4. Infästningarna', text: 'Förankringar mot vägg kontrolleras.' },
        { label: '5. Frigivningen', text: 'Kontrollen dokumenteras och gjutning tillåts.' },
      ],
    },
    misconceptions: [
      { myth: 'Man kan ta upp en öppning i en bärande vägg utan vidare.', correction: 'Ingrepp i bärande delar kräver beräkning och godkännande.' },
      { myth: 'Mer armering är alltid bättre.', correction: 'Armeringen ska ha rätt mängd och läge. Fel placering ger ingen nytta.' },
      { myth: 'Stabilisering är bara vindfråga.', correction: 'Stabilisering behövs även för att byggnaden ska behålla formen vid normal användning.' },
      { myth: 'Kontroll av armering kan göras efter gjutning.', correction: 'Armeringen är inbyggd efter gjutning och kan då inte kontrolleras.' },
    ],
    exam: [
      'Kunna ange tre typer av laster.',
      'Kunna beskriva hur laster förs ned till grunden.',
      'Kunna förklara vad stabilisering innebär.',
      'Kunna redogöra för två stomtyper.',
      'Kunna beskriva kontrollen före gjutning.',
      'Kunna motivera varför ändringar i bärande delar kräver godkännande.',
    ],
    inquiry: 'Beskriv lastens väg genom en byggnad du känner till och vilka delar som stabiliserar den.',
    assessment:
      'Du visar att du kan området när du kan förklara stommens funktion och kontrollera arbetet före inbyggnad.',
  },

  'arbetsmetoder-och-moment': {
    title: 'Arbetsmetoder och moment',
    summary:
      'Kapitlet behandlar planering av arbetsmoment, vanliga byggmoment, samordning med andra yrken och hantering av hinder i produktionen.',
    concepts: ['arbetsmoment', 'metodbeskrivning', 'samordning', 'takt', 'hinder'],
    intro: [
      'God produktion bygger på att moment följer i rätt ordning och att yrken inte hindrar varandra.',
      'Kapitlet behandlar planering och genomförande av byggmoment.',
    ],
    parts: [
      {
        heading: '1. Metodval',
        paragraphs: [
          'Metoden ska ge rätt kvalitet med rimlig tidsåtgång och säkerhet.',
          'Branschens metodbeskrivningar anger hur moment ska utföras.',
          'Avvikelse från metoden ska godkännas av arbetsledningen.',
        ],
      },
      {
        heading: '2. Ordning och takt',
        paragraphs: [
          'Moment ordnas så att fukt, torktid och bearbetning hinner ske.',
          'Taktplanering visar när varje yrkesgrupp arbetar i respektive område.',
          'Störningar i takten fortplantar sig och ger förseningar längre fram.',
        ],
      },
      {
        heading: '3. Samordning',
        paragraphs: [
          'El, rör och ventilation måste samordnas med stomme och inredning.',
          'Samordningsmöten löser kollisioner innan de blir dyra.',
          'Information om ändringar ska nå alla berörda yrkesgrupper.',
        ],
      },
      {
        heading: '4. Hinder och avvikelser',
        paragraphs: [
          'Hinder som saknat material eller fel i underlaget ska rapporteras direkt.',
          'Avvikelser dokumenteras med bild och mått.',
          'Att vänta i tysthet kostar mer än att larma tidigt.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionsplanering',
      formula: 'moment + ordning + resurs + tid = takt',
      symbols: [
        { symbol: 'metodbeskrivning', meaning: 'beskrivning av hur ett moment ska utföras' },
        { symbol: 'takt', meaning: 'planerad rytm i produktionen' },
        { symbol: 'samordning', meaning: 'anpassning mellan yrkesgrupper och moment' },
      ],
      note: 'Ett hinder som rapporteras tidigt kan lösas. Ett hinder som döljs blir en försening.',
    },
    process: {
      title: 'Planera ett arbetsmoment',
      steps: [
        { label: '1. Läs underlaget', text: 'Ritning, beskrivning och eventuella ändringar.' },
        { label: '2. Kontrollera förutsättningarna', text: 'Är föregående moment klart och godkänt?' },
        { label: '3. Bestäm metod', text: 'Vilken arbetsmetod ger rätt kvalitet och säkerhet?' },
        { label: '4. Samordna', text: 'Stäm av med andra yrken och med arbetsledningen.' },
        { label: '5. Följ upp', text: 'Håller tiden, och behöver något justeras?' },
      ],
      note: 'Kontrollera alltid att föregående moment är godkänt. Att bygga vidare på fel underlag förstorar felet.',
    },
    example: {
      title: 'Genomfört exempel: installation i våtutrymme',
      steps: [
        { label: '1. Underlaget', text: 'Ritning visar var rör och el ska dras.' },
        { label: '2. Förutsättningarna', text: 'Stommen är rest och godkänd.' },
        { label: '3. Metoden', text: 'Rördragning först, därefter el och sedan tätskikt.' },
        { label: '4. Samordningen', text: 'Rör och el samordnas så att inget hamnar i konflikt.' },
        { label: '5. Uppföljningen', text: 'Täthetsprov och elprov görs innan kakling.' },
      ],
    },
    misconceptions: [
      { myth: 'Man kan bygga vidare och rätta tidigare fel senare.', correction: 'Fel som byggs in blir dyra och kan kräva rivning.' },
      { myth: 'Samordning är arbetsledningens ansvar enbart.', correction: 'Varje yrkesgrupp måste meddela hinder och ändringar.' },
      { myth: 'Snabbare arbete är alltid lönsamt.', correction: 'Omarbete och kvalitetsbrister kostar mer än tiden som sparas.' },
      { myth: 'Taktplanering behövs bara i stora projekt.', correction: 'Även mindre projekt tjänar på att moment följer en planerad ordning.' },
    ],
    exam: [
      'Kunna förklara vad en metodbeskrivning används till.',
      'Kunna beskriva varför momentens ordning spelar roll.',
      'Kunna redogöra för vad taktplanering innebär.',
      'Kunna ge exempel på samordning mellan yrkesgrupper.',
      'Kunna beskriva hur ett hinder ska rapporteras.',
      'Kunna motivera varför föregående moment ska vara godkänt.',
    ],
    inquiry: 'Planera ordningen mellan fem moment i ett rum och motivera samordningen.',
    assessment:
      'Du visar att du kan området när du kan planera och genomföra moment i rätt ordning med god samordning.',
  },

  'kvalitet-och-egenkontroll': {
    title: 'Kvalitet och egenkontroll',
    summary:
      'Kapitlet behandlar kvalitetskrav, egenkontroll, dokumentation av avvikelser och hur arbetet förbereds för besiktning.',
    concepts: ['kvalitet', 'egenkontroll', 'avvikelse', 'besiktning', 'dokumentation'],
    intro: [
      'Kvalitet innebär att arbetet uppfyller ställda krav, inte att det ser bra ut på avstånd.',
      'Kapitlet behandlar hur kvalitet säkras genom kontroll och dokumentation.',
    ],
    parts: [
      {
        heading: '1. Krav',
        paragraphs: [
          'Kraven finns i lagar, bygghandlingar och branschregler.',
          'Branschregler beskriver hur moment ska utföras för att bli godkända.',
          'Krav som inte uppfylls ska åtgärdas innan nästa moment påbörjas.',
        ],
      },
      {
        heading: '2. Egenkontroll',
        paragraphs: [
          'Egenkontroll innebär att utföraren kontrollerar sitt eget arbete mot kraven.',
          'Kontrollen ska göras vid rätt tillfälle, ofta innan arbetet byggs in.',
          'Resultatet dokumenteras med mått, bilder och signatur.',
        ],
      },
      {
        heading: '3. Avvikelser',
        paragraphs: [
          'En avvikelse ska beskrivas med läge, omfattning och orsak.',
          'Åtgärd och ansvarig person ska anges med datum.',
          'Avvikelser som inte åtgärdas blir anmärkningar vid besiktning.',
        ],
      },
      {
        heading: '4. Inför besiktning',
        paragraphs: [
          'Egenkontroller ska vara kompletta och samlade före besiktning.',
          'Arbetsplatsen ska vara städad och säker.',
          'Besiktningsanmärkningar ska tas om hand skyndsamt och dokumenteras.',
        ],
      },
    ],
    model: {
      title: 'Modell: kvalitetsarbete',
      formula: 'krav + kontroll + dokumentation + åtgärd',
      symbols: [
        { symbol: 'egenkontroll', meaning: 'utförarens kontroll av det egna arbetet' },
        { symbol: 'avvikelse', meaning: 'arbete som inte uppfyller ställda krav' },
        { symbol: 'branschregel', meaning: 'gemensam regel för hur ett moment ska utföras' },
      ],
      note: 'Kvalitet bevisas med dokumentation. Utan protokoll finns inget stöd för att arbetet är korrekt.',
    },
    process: {
      title: 'Genomför egenkontroll',
      steps: [
        { label: '1. Ta fram kraven', text: 'Vilka krav gäller för momentet?' },
        { label: '2. Kontrollera utförandet', text: 'Mät och jämför med kraven.' },
        { label: '3. Notera resultatet', text: 'Godkänt eller avvikelse med mått.' },
        { label: '4. Åtgärda avvikelser', text: 'Rätta och kontrollera igen.' },
        { label: '5. Signera och lämna', text: 'Dokumentera och lämna underlaget vidare.' },
      ],
      note: 'Kontrollera innan du bygger in. Efteråt krävs ofta rivning för att kunna verifiera.',
    },
    example: {
      title: 'Genomfört exempel: tätskikt i badrum',
      steps: [
        { label: '1. Kraven', text: 'Branschreglerna anger tjocklek, förstärkning och uppvik.' },
        { label: '2. Kontrollen', text: 'Uppvik mot vägg mäts och förstärkning i hörn kontrolleras.' },
        { label: '3. Resultatet', text: 'En punkt är för tunn och noteras som avvikelse.' },
        { label: '4. Åtgärden', text: 'Skiktet kompletteras och kontrolleras igen.' },
        { label: '5. Dokumentationen', text: 'Foton och mått förs in i egenkontrollen.' },
      ],
    },
    misconceptions: [
      { myth: 'Egenkontroll är samma sak som besiktning.', correction: 'Egenkontroll görs av utföraren löpande. Besiktning görs av annan part vid överlämning.' },
      { myth: 'Ett arbete som ser bra ut uppfyller kraven.', correction: 'Kraven gäller mått, funktion och utförande enligt regler.' },
      { myth: 'Avvikelser kan väntas med till besiktningen.', correction: 'De ska åtgärdas direkt, annars blir de anmärkningar.' },
      { myth: 'Dokumentation kan skrivas i efterhand.', correction: 'Den ska föras i samband med kontrollen, annars är den inte tillförlitlig.' },
    ],
    exam: [
      'Kunna förklara vad kvalitet innebär i byggarbete.',
      'Kunna redogöra för syftet med egenkontroll.',
      'Kunna beskriva hur en avvikelse dokumenteras.',
      'Kunna ange när kontrollen ska göras i förhållande till inbyggnad.',
      'Kunna beskriva vad som krävs före besiktning.',
      'Kunna motivera varför dokumentation är en del av kvalitetsarbetet.',
    ],
    inquiry: 'Gör en egenkontroll för ett moment och dokumentera krav, mätning och eventuell avvikelse.',
    assessment:
      'Du visar att du kan området när du kan kontrollera ditt arbete mot kraven och dokumentera resultatet.',
  },

  'ekonomi-och-samordning': {
    title: 'Ekonomi och samordning',
    summary:
      'Kapitlet behandlar materialåtgång, spill, tidsåtgång, ändrings- och tilläggsarbeten samt hur ekonomi påverkas av planering.',
    concepts: ['materialåtgång', 'spill', 'tidsåtgång', 'ändringsarbete', 'kalkyl'],
    intro: [
      'Lönsamheten i byggprojekt avgörs av hur väl material, tid och ändringar hanteras.',
      'Kapitlet behandlar de ekonomiska frågor som yrkesarbetaren möter i vardagen.',
    ],
    parts: [
      {
        heading: '1. Material och spill',
        paragraphs: [
          'Materialåtgång beräknas utifrån mått och åtgångstal.',
          'Spill uppstår vid kapning och hantering och måste räknas in i beställningen.',
          'Kvarblivet material som inte kan användas är en direkt kostnad.',
        ],
      },
      {
        heading: '2. Tid',
        paragraphs: [
          'Tidsåtgång per moment styr bemanning och planering.',
          'Väntetid och omarbete är de största dolda kostnaderna.',
          'Rätt förberedelse minskar tiden mer än snabbare arbete.',
        ],
      },
      {
        heading: '3. Ändringsarbeten',
        paragraphs: [
          'Ändringar som beställs utöver avtalat arbete ska dokumenteras och godkännas.',
          'Utan skriftligt underlag blir fakturering svår och ansvaret oklart.',
          'Tilläggsarbete ska prissättas innan det utförs när det är möjligt.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Uppföljning jämför utfört arbete med kalkyl och tidsplan.',
          'Avvikelser analyseras så att orsaken kan åtgärdas.',
          'Erfarenheter från projektet tas med till nästa kalkyl.',
        ],
      },
    ],
    model: {
      title: 'Modell: kostnad i ett moment',
      formula: 'material + spill + arbetstid + omarbete = kostnad',
      symbols: [
        { symbol: 'åtgångstal', meaning: 'materialmängd per yta eller längd' },
        { symbol: 'spill', meaning: 'material som går förlorat vid kapning och hantering' },
        { symbol: 'ändringsarbete', meaning: 'arbete som tillkommer utöver avtalat åtagande' },
      ],
      note: 'Omarbete kostar både material och tid och syns sällan i kalkylen förrän det är för sent.',
    },
    process: {
      title: 'Beräkna material för ett moment',
      steps: [
        { label: '1. Mät upp', text: 'Vilken yta eller längd ska utföras?' },
        { label: '2. Använd åtgångstal', text: 'Räkna ut materialmängd enligt anvisning.' },
        { label: '3. Lägg till spill', text: 'Räkna med den spillprocent som gäller.' },
        { label: '4. Beställ', text: 'Kontrollera leveranstid och förvaring.' },
        { label: '5. Följ upp', text: 'Jämför förbrukning med beräkning.' },
      ],
      note: 'Beställ inte allt på en gång om materialet är känsligt för fukt eller skador.',
    },
    example: {
      title: 'Genomfört exempel: gips på en vägg',
      steps: [
        { label: '1. Ytan', text: 'Väggen är 4,2 meter lång och 2,7 meter hög, cirka 11,3 m².' },
        { label: '2. Åtgången', text: 'Skivorna täcker 1,2 m² styck, vilket ger tio skivor.' },
        { label: '3. Spillet', text: 'Tio procent spill ger elva skivor.' },
        { label: '4. Beställningen', text: 'Skivor, skruv och tejp beställs i en leverans.' },
        { label: '5. Uppföljningen', text: 'Två skivor blev över och används i nästa rum.' },
      ],
    },
    misconceptions: [
      { myth: 'Spill är försumbart.', correction: 'Spill kan motsvara flera procent av materialkostnaden och måste räknas in.' },
      { myth: 'Ändringsarbete kan utföras och faktureras i efterhand.', correction: 'Ändringar ska godkännas skriftligt innan de utförs för att undvika tvist.' },
      { myth: 'Snabbare arbete sänker alltid kostnaden.', correction: 'Omarbete på grund av slarv kostar mer än tiden som sparats.' },
      { myth: 'Kalkylen är irrelevant för yrkesarbetaren.', correction: 'Material- och tidsförbrukning påverkar projektets lönsamhet direkt.' },
    ],
    exam: [
      'Kunna beräkna materialåtgång för en yta.',
      'Kunna förklara varför spill räknas in i beställningen.',
      'Kunna redogöra för vilka kostnader som är dolda.',
      'Kunna beskriva hur ändringsarbete ska hanteras.',
      'Kunna förklara syftet med uppföljning mot kalkyl.',
      'Kunna motivera varför förberedelse påverkar ekonomin.',
    ],
    inquiry: 'Beräkna material och tid för ett moment och jämför med utfallet efter arbetet.',
    assessment:
      'Du visar att du kan området när du kan beräkna material och tid och hantera ändringar enligt rutin.',
  },
};
