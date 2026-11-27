// Yrkesämnen – Teknikprogrammet.
//
// Hållbar produktion 1, Informationsteknik 1 och Webbutveckling 1.

export const hallbarProduktion1 = {
  'resurseffektiv-produktion': {
    title: 'Resurseffektiv produktion',
    summary:
      'Kapitlet behandlar hur energi, material och tid kan användas effektivare i produktion utan att kvaliteten sänks.',
    concepts: ['resurseffektivitet', 'spill', 'energianvändning', 'flöde', 'mätetal'],
    intro: [
      'Resurseffektivitet handlar om att skapa mer nytta med mindre resurser.',
      'Kapitlet behandlar var i produktionen resurser förbrukas i onödan.',
    ],
    parts: [
      {
        heading: '1. Kartläggning',
        paragraphs: [
          'Först måste förbrukningen mätas. Utan mätning blir förbättringen en gissning.',
          'El, material, vatten och arbetstid mäts per produkt eller per skift.',
          'Mätetal ska vara få och jämförbara över tid.',
        ],
      },
      {
        heading: '2. Spill',
        paragraphs: [
          'Spill uppstår vid fel, omarbete, väntan och överproduktion.',
          'Kasserade produkter bär kostnaden för allt arbete som lagts ned.',
          'Att minska spill ger ofta större effekt än att öka hastigheten.',
        ],
      },
      {
        heading: '3. Energi',
        paragraphs: [
          'Tomgång och stand-by kan stå för en betydande del av elanvändningen.',
          'Tryckluft och värme är resurser som ofta läcker.',
          'Styrning och frånslag vid stillestånd minskar förbrukningen.',
        ],
      },
      {
        heading: '4. Förbättringsarbete',
        paragraphs: [
          'Förbättringar ska prioriteras där de ger störst effekt.',
          'Åtgärder följs upp med samma mätetal som före.',
          'Medarbetarnas kunskap om processen är ofta den bästa källan till förbättringar.',
        ],
      },
    ],
    model: {
      title: 'Modell: resurseffektivitet',
      formula: 'nytta / förbrukad resurs',
      symbols: [
        { symbol: 'spill', meaning: 'resurs som förbrukas utan att ge värde' },
        { symbol: 'tomgång', meaning: 'drift utan produktion' },
        { symbol: 'mätetal', meaning: 'mått som följer utvecklingen över tid' },
      ],
      note: 'Mät före och efter. En förbättring utan mätning är bara en åsikt.',
    },
    process: {
      title: 'Genomför en resurseffektivisering',
      steps: [
        { label: '1. Mät nuläget', text: 'El, material och spill per produkt.' },
        { label: '2. Hitta de största posterna', text: 'Var förbrukas mest i onödan?' },
        { label: '3. Föreslå åtgärd', text: 'Enkel och genomförbar först.' },
        { label: '4. Genomför', text: 'Med ansvar och tidpunkt.' },
        { label: '5. Mät igen', text: 'Jämför med nuläget och dokumentera.' },
      ],
      note: 'Börja med det som är enkelt att åtgärda. Det ger snabb effekt och motivation.',
    },
    example: {
      title: 'Genomfört exempel: tryckluftsläckage',
      steps: [
        { label: '1. Nuläget', text: 'Kompressorn går även när produktionen står stilla.' },
        { label: '2. Största posten', text: 'Läckage i kopplingar står för en tredjedel av förbrukningen.' },
        { label: '3. Åtgärden', text: 'Läckage tätas och kompressorn stängs av vid stillestånd.' },
        { label: '4. Genomförandet', text: 'Underhåll och ny rutin införs.' },
        { label: '5. Uppföljningen', text: 'Elförbrukningen sjunker med 18 procent per månad.' },
      ],
    },
    misconceptions: [
      { myth: 'Effektivisering kräver stora investeringar.', correction: 'Rutiner och läckageåtgärder ger ofta stor effekt till låg kostnad.' },
      { myth: 'Snabbare maskin ger alltid högre effektivitet.', correction: 'Spill och stillestånd kan öka samtidigt.' },
      { myth: 'Mätning är onödig om man känner processen.', correction: 'Utan mätning syns inte förbättringen.' },
      { myth: 'Spill är oundvikligt.', correction: 'En stor del av spillet kan förebyggas.' },
    ],
    exam: [
      'Kunna förklara vad resurseffektivitet innebär.',
      'Kunna ge exempel på spill i produktion.',
      'Kunna beskriva hur energiförbrukning kartläggs.',
      'Kunna redogöra för hur förbättringar följs upp.',
      'Kunna föreslå en åtgärd som minskar spill.',
      'Kunna motivera varför mätning krävs före och efter.',
    ],
    inquiry: 'Mät resursförbrukningen i en process och föreslå en åtgärd med uppföljning.',
    assessment:
      'Du visar att du kan området när du kan mäta och förbättra resurseffektiviteten i en process.',
  },

  'cirkularitet-och-avfall': {
    title: 'Cirkularitet och avfall',
    summary:
      'Kapitlet behandlar hur material kan återanvändas i produktion, hur avfall sorteras och hur cirkulära flöden byggs upp.',
    concepts: ['cirkularitet', 'återbruk', 'sortering', 'restprodukt', 'materialåtervinning'],
    intro: [
      'Produktion skapar restprodukter som kan bli resurser i stället för avfall.',
      'Kapitlet behandlar sortering, återbruk och cirkulära flöden.',
    ],
    parts: [
      {
        heading: '1. Avfallstrappan',
        paragraphs: [
          'Att förebygga avfall är det första steget, följt av återanvändning och materialåtervinning.',
          'Energiåtervinning och deponi kommer sist.',
          'Val av material och konstruktion avgör möjligheten att återvinna.',
        ],
      },
      {
        heading: '2. Sortering',
        paragraphs: [
          'Sortering nära källan ger renare fraktioner.',
          'Farligt avfall ska hållas åtskilt och hanteras enligt regler.',
          'Felaktig sortering förstör hela fraktioner.',
        ],
      },
      {
        heading: '3. Återbruk i produktion',
        paragraphs: [
          'Restmaterial kan ofta användas i andra produkter eller som fyllnad.',
          'Återbruk kräver kunskap om materialets egenskaper efter användning.',
          'Interna returflöden minskar inköp och avfallskostnader.',
        ],
      },
      {
        heading: '4. Cirkulära flöden',
        paragraphs: [
          'Samarbete med leverantörer och återvinnare krävs för slutna kretslopp.',
          'Design för isärplockning gör återvinning möjlig.',
          'Spårbarhet i materialflödet är en förutsättning för kvalitet i återvinningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: avfallstrappan',
      formula: 'förebygga → återanvända → materialåtervinna → energiåtervinna',
      symbols: [
        { symbol: 'restprodukt', meaning: 'material som blir över i produktionen' },
        { symbol: 'fraktion', meaning: 'sorterad avfallstyp' },
        { symbol: 'isärplockning', meaning: 'demontering i separerbara delar' },
      ],
      note: 'Blandade material är dyra att separera. Materialvalet avgör återvinningsbarheten.',
    },
    process: {
      title: 'Bygg ett cirkulärt flöde',
      steps: [
        { label: '1. Kartlägg avfallet', text: 'Vilka fraktioner uppstår och hur mycket?' },
        { label: '2. Sortera vid källan', text: 'Tydliga kärl och instruktioner.' },
        { label: '3. Hitta avsättning', text: 'Kan materialet användas internt eller säljas?' },
        { label: '4. Slut kretsloppet', text: 'Avtal med återvinnare eller leverantör.' },
        { label: '5. Följ upp', text: 'Andel materialåtervinning och avfallskostnad.' },
      ],
      note: 'Sortering vid källan är billigare än eftersortering i efterhand.',
    },
    example: {
      title: 'Genomfört exempel: metallrester i verkstad',
      steps: [
        { label: '1. Avfallet', text: 'Klipprester av aluminium blandas med annat avfall.' },
        { label: '2. Sorteringen', text: 'Eget kärl för aluminium införs vid maskinen.' },
        { label: '3. Avsättningen', text: 'Resten säljs till återvinnare.' },
        { label: '4. Kretsloppet', text: 'Avtal tecknas för återkommande hämtning.' },
        { label: '5. Uppföljningen', text: 'Avfallskostnaden sjunker och intäkten ökar.' },
      ],
    },
    misconceptions: [
      { myth: 'Allt sorterat material blir ny råvara.', correction: 'Förorenade fraktioner går till energiåtervinning.' },
      { myth: 'Återvinning är alltid bättre än återanvändning.', correction: 'Återanvändning ligger högre i avfallstrappan.' },
      { myth: 'Farligt avfall kan sorteras med övrigt.', correction: 'Det ska hållas åtskilt och hanteras separat.' },
      { myth: 'Cirkularitet är en fråga för avfallsbolaget.', correction: 'Det avgörs av materialval och rutiner i produktionen.' },
    ],
    exam: [
      'Kunna redogöra för avfallstrappan.',
      'Kunna förklara varför sortering vid källan är viktig.',
      'Kunna ge exempel på återbruk i produktion.',
      'Kunna beskriva hur ett cirkulärt flöde byggs upp.',
      'Kunna förklara vad design för isärplockning innebär.',
      'Kunna motivera åtgärder som minskar avfall.',
    ],
    inquiry: 'Kartlägg avfallsfraktionerna i en verksamhet och föreslå ett cirkulärt flöde.',
    assessment:
      'Du visar att du kan området när du kan sortera, återbruka och sluta materialflöden.',
  },

  'hallbarhet-i-hela-kedjan': {
    title: 'Hållbarhet i hela kedjan',
    summary:
      'Kapitlet behandlar hur hållbarhetskrav ställs på leverantörer, hur produktionspåverkan mäts och hur mål följs upp.',
    concepts: ['leverantörskedja', 'påverkan', 'mål', 'uppföljning', 'transparens'],
    intro: [
      'En produkts påverkan bestäms av hela kedjan, från råvara till återvinning.',
      'Kapitlet behandlar krav, mätning och uppföljning av hållbarhet.',
    ],
    parts: [
      {
        heading: '1. Krav i kedjan',
        paragraphs: [
          'Krav på material, arbetsvillkor och utsläpp ska ställas i avtal.',
          'Kraven ska följas upp med granskning och dokumentation.',
          'Underleverantörer påverkar resultatet lika mycket som den egna produktionen.',
        ],
      },
      {
        heading: '2. Mätning',
        paragraphs: [
          'Utsläpp, energi, vatten och avfall mäts per produkt eller per enhet.',
          'Jämförelser kräver samma avgränsning och samma beräkningssätt.',
          'Osäkerhet i data ska redovisas.',
        ],
      },
      {
        heading: '3. Mål och uppföljning',
        paragraphs: [
          'Mål ska vara mätbara och ha en tidpunkt.',
          'Uppföljning visar om åtgärderna har effekt.',
          'Mål utan ansvarig och tidpunkt blir sällan uppfyllda.',
        ],
      },
      {
        heading: '4. Transparens',
        paragraphs: [
          'Öppen redovisning av resultat och brister ökar förtroendet.',
          'Påståenden ska kunna styrkas med data.',
          'Kunder och myndigheter ställer allt högre krav på dokumentation.',
        ],
      },
    ],
    model: {
      title: 'Modell: hållbarhetsstyrning',
      formula: 'krav + mätning + mål + uppföljning',
      symbols: [
        { symbol: 'avgränsning', meaning: 'vad som ingår i en mätning' },
        { symbol: 'mätbar', meaning: 'möjlig att följa upp med data' },
        { symbol: 'transparens', meaning: 'öppen redovisning av resultat' },
      ],
      note: 'Ett mål utan tidpunkt och ansvarig följs inte upp. Då händer ingenting.',
    },
    process: {
      title: 'Följ upp hållbarhetsmål',
      steps: [
        { label: '1. Definiera avgränsningen', text: 'Vad ingår i mätningen?' },
        { label: '2. Sätt mätbara mål', text: 'Med nivå och tidpunkt.' },
        { label: '3. Samla data', text: 'Från egen produktion och leverantörer.' },
        { label: '4. Jämför med målet', text: 'Har utvecklingen gått åt rätt håll?' },
        { label: '5. Redovisa', text: 'Resultat, avvikelser och nästa åtgärd.' },
      ],
      note: 'Redovisa även det som inte gick som planerat. Det ger trovärdighet.',
    },
    example: {
      title: 'Genomfört exempel: mål för utsläpp',
      steps: [
        { label: '1. Avgränsningen', text: 'Egen produktion och inköpt el ingår.' },
        { label: '2. Målet', text: 'Utsläppen ska minska 25 procent inom tre år.' },
        { label: '3. Datan', text: 'Månadsvis mätning av el och bränsle.' },
        { label: '4. Jämförelsen', text: 'Efter ett år har utsläppen minskat 9 procent.' },
        { label: '5. Redovisningen', text: 'Resultatet publiceras med plan för resterande år.' },
      ],
    },
    misconceptions: [
      { myth: 'Den egna produktionen avgör hela påverkan.', correction: 'Leverantörsledet kan stå för större delen.' },
      { myth: 'Mål räcker som styrning.', correction: 'Mål kräver mätning, ansvar och uppföljning.' },
      { myth: 'Olika beräkningssätt kan jämföras.', correction: 'Jämförelser kräver samma avgränsning.' },
      { myth: 'Brister ska döljas i redovisningen.', correction: 'Öppenhet om brister ökar förtroendet.' },
    ],
    exam: [
      'Kunna beskriva hur krav ställs i leverantörskedjan.',
      'Kunna förklara varför avgränsning måste anges.',
      'Kunna formulera ett mätbart hållbarhetsmål.',
      'Kunna beskriva hur uppföljning går till.',
      'Kunna redogöra för varför osäkerhet redovisas.',
      'Kunna motivera transparens i hållbarhetsarbetet.',
    ],
    inquiry: 'Sätt ett mätbart hållbarhetsmål för en produktion och beskriv uppföljningen.',
    assessment:
      'Du visar att du kan området när du kan styra och följa upp hållbarhet i hela kedjan.',
  },
};

export const informationsteknik1 = {
  'datorer-och-natverk': {
    title: 'Datorer och nätverk',
    summary:
      'Kapitlet behandlar datorns delar, operativsystemets roll och hur nätverk kopplar samman enheter.',
    concepts: ['processor', 'minne', 'operativsystem', 'IP-adress', 'nätverk'],
    intro: [
      'Datorer och nätverk är grunden för nästan all digital teknik.',
      'Kapitlet behandlar uppbyggnad och hur enheter kommunicerar.',
    ],
    parts: [
      {
        heading: '1. Hårdvara',
        paragraphs: [
          'Processorn utför beräkningar, minnet lagrar data tillfälligt.',
          'Lagring behåller data när strömmen stängs av.',
          'Moderkortet förbinder komponenterna och överför data.',
        ],
      },
      {
        heading: '2. Operativsystem',
        paragraphs: [
          'Operativsystemet hanterar resurser, filer och program.',
          'Drivrutiner gör att hårdvara kan användas av systemet.',
          'Behörigheter skyddar filer och systemfunktioner.',
        ],
      },
      {
        heading: '3. Nätverk',
        paragraphs: [
          'Nätverk kopplar samman enheter via kabel eller trådlöst.',
          'IP-adresser identifierar enheter i nätet.',
          'Router och switch förmedlar trafik mellan enheter och nät.',
        ],
      },
      {
        heading: '4. Säkerhet',
        paragraphs: [
          'Brandväggar och lösenord skyddar mot obehörig åtkomst.',
          'Uppdateringar täpper till kända sårbarheter.',
          'Säkerhetskopior skyddar mot dataförlust.',
        ],
      },
    ],
    model: {
      title: 'Modell: datorn i nätet',
      formula: 'klient + nät + server + data',
      symbols: [
        { symbol: 'IP-adress', meaning: 'adress som identifierar en enhet i nätet' },
        { symbol: 'router', meaning: 'förmedlar trafik mellan olika nät' },
        { symbol: 'drivrutin', meaning: 'program som styr hårdvara' },
      ],
      note: 'En enhet utan uppdateringar är en öppen dörr, oavsett hur starkt lösenordet är.',
    },
    process: {
      title: 'Felsök en nätverksanslutning',
      steps: [
        { label: '1. Kontrollera enheten', text: 'Är nätverkskortet aktiverat?' },
        { label: '2. Kontrollera adressen', text: 'Har enheten fått en giltig IP-adress?' },
        { label: '3. Kontrollera anslutningen', text: 'Nås routern?' },
        { label: '4. Kontrollera tjänsten', text: 'Svarar servern eller är felet lokalt?' },
        { label: '5. Dokumentera', text: 'Felet och åtgärden.' },
      ],
      note: 'Börja nära enheten och arbeta utåt. Då hittas lokala fel snabbast.',
    },
    example: {
      title: 'Genomfört exempel: dator utan nät',
      steps: [
        { label: '1. Enheten', text: 'Nätverkskortet är aktiverat.' },
        { label: '2. Adressen', text: 'Datorn har fått adress i fel intervall.' },
        { label: '3. Anslutningen', text: 'Routern svarar men delar inte ut adresser.' },
        { label: '4. Tjänsten', text: 'Felet ligger i routerns inställning.' },
        { label: '5. Åtgärden', text: 'Inställningen rättas och datorn får ny adress.' },
      ],
    },
    misconceptions: [
      { myth: 'Mer minne gör alltid datorn snabbare.', correction: 'Processorns och lagringens prestanda begränsar också.' },
      { myth: 'Trådlöst nät är alltid långsammare.', correction: 'Det beror på standard, avstånd och störningar.' },
      { myth: 'Lösenord räcker som säkerhet.', correction: 'Uppdateringar och behörigheter krävs också.' },
      { myth: 'Säkerhetskopior behövs inte med molnlagring.', correction: 'De behövs även där, till exempel vid radering eller utpressning.' },
    ],
    exam: [
      'Kunna beskriva datorns huvudkomponenter.',
      'Kunna förklara operativsystemets uppgifter.',
      'Kunna redogöra för hur ett nätverk är uppbyggt.',
      'Kunna förklara vad en IP-adress används till.',
      'Kunna beskriva grundläggande säkerhetsåtgärder.',
      'Kunna felsöka en nätverksanslutning steg för steg.',
    ],
    inquiry: 'Kartlägg nätverket i ett rum och beskriv hur enheterna kommunicerar.',
    assessment:
      'Du visar att du kan området när du kan beskriva datorns uppbyggnad och felsöka enklare nätverk.',
  },

  'programmering-och-algoritmer': {
    title: 'Programmering och algoritmer',
    summary:
      'Kapitlet behandlar algoritmer, variabler, styrstrukturer och hur program provas och felsöks.',
    concepts: ['algoritm', 'variabel', 'villkor', 'loop', 'test'],
    intro: [
      'Program bygger på algoritmer: tydliga steg som löser en uppgift.',
      'Kapitlet behandlar grundläggande programmering och felsökning.',
    ],
    parts: [
      {
        heading: '1. Algoritmer',
        paragraphs: [
          'En algoritm är en ändlig serie steg som löser ett problem.',
          'Flödesschema visar ordning och villkor tydligt.',
          'En algoritm ska ge samma resultat varje gång för samma indata.',
        ],
      },
      {
        heading: '2. Variabler och datatyper',
        paragraphs: [
          'Variabler lagrar värden som programmet arbetar med.',
          'Datatyper avgör vilka operationer som är möjliga.',
          'Tydliga namn gör koden läsbar.',
        ],
      },
      {
        heading: '3. Styrstrukturer',
        paragraphs: [
          'Villkor avgör vilken väg programmet tar.',
          'Loopar upprepar moment och kräver ett slutvillkor.',
          'Funktioner delar upp koden i hanterbara delar.',
        ],
      },
      {
        heading: '4. Test och felsökning',
        paragraphs: [
          'Programmet ska provas med normala värden och gränsvärden.',
          'Felmeddelanden pekar ofta på var felet uppstår.',
          'Systematisk avgränsning hittar felet snabbare än gissningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: programmet',
      formula: 'indata → bearbetning → utdata',
      symbols: [
        { symbol: 'variabel', meaning: 'namngiven plats för ett värde' },
        { symbol: 'villkor', meaning: 'uttryck som styr val av väg' },
        { symbol: 'loop', meaning: 'upprepning tills ett villkor uppfylls' },
      ],
      note: 'En loop utan slutvillkor stoppar programmet. Kontrollera alltid villkoret.',
    },
    process: {
      title: 'Lös en programmeringsuppgift',
      steps: [
        { label: '1. Dela upp problemet', text: 'Vilka delsteg krävs?' },
        { label: '2. Skriv algoritmen', text: 'I klartext eller flödesschema.' },
        { label: '3. Koda', text: 'En del i taget med tydliga namn.' },
        { label: '4. Testa', text: 'Normala värden och gränsvärden.' },
        { label: '5. Felsök', text: 'Avgränsa felet systematiskt.' },
      ],
      note: 'Testa gränsvärden. Noll, tomt och mycket stora värden avslöjar de flesta fel.',
    },
    example: {
      title: 'Genomfört exempel: beräkna rabatt',
      steps: [
        { label: '1. Uppdelningen', text: 'Läs in summa, avgör rabatt, skriv ut pris.' },
        { label: '2. Algoritmen', text: 'Om summan överstiger gränsen ges rabatt.' },
        { label: '3. Koden', text: 'Villkor med tydliga variabelnamn.' },
        { label: '4. Testet', text: 'Prov med summa under, på och över gränsen.' },
        { label: '5. Felsökningen', text: 'Testet vid exakt gräns visar fel jämförelse, som rättas.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett program som körs är felfritt.', correction: 'Det kan ge fel resultat utan att krascha.' },
      { myth: 'Kod behöver inte vara läsbar om den fungerar.', correction: 'Oläsbar kod går inte att underhålla.' },
      { myth: 'Man behöver inte testa gränsvärden.', correction: 'De flesta fel uppstår vid gränser.' },
      { myth: 'Funktioner gör programmet långsammare och onödigt.', correction: 'De gör koden överskådlig och återanvändbar.' },
    ],
    exam: [
      'Kunna beskriva vad en algoritm är.',
      'Kunna använda variabler och datatyper.',
      'Kunna förklara hur villkor och loopar fungerar.',
      'Kunna dela upp ett problem i delsteg.',
      'Kunna prova ett program med gränsvärden.',
      'Kunna felsöka ett program systematiskt.',
    ],
    inquiry: 'Skriv ett program som löser en enkel uppgift och redovisa testfallen.',
    assessment:
      'Du visar att du kan området när du kan skriva, prova och felsöka ett enkelt program.',
  },

  'sakerhet-och-datahantering': {
    title: 'Säkerhet och datahantering',
    summary:
      'Kapitlet behandlar hot mot digitala system, skydd av data och regler för hantering av personuppgifter.',
    concepts: ['hot', 'kryptering', 'behörighet', 'personuppgift', 'säkerhetskopia'],
    intro: [
      'Digitala system utsätts ständigt för hot. Skyddet bygger på flera lager.',
      'Kapitlet behandlar hot, skydd och regler för datahantering.',
    ],
    parts: [
      {
        heading: '1. Hot',
        paragraphs: [
          'Vanliga hot är nätfiske, skadlig kod och utpressningstrojaner.',
          'Mänskliga misstag är en vanlig orsak till intrång.',
          'Angripare utnyttjar både teknik och beteenden.',
        ],
      },
      {
        heading: '2. Skydd',
        paragraphs: [
          'Starka lösenord och tvåfaktorsautentisering skyddar konton.',
          'Uppdateringar stänger kända sårbarheter.',
          'Brandvägg och behörigheter begränsar åtkomst.',
        ],
      },
      {
        heading: '3. Datahantering',
        paragraphs: [
          'Personuppgifter får bara samlas in med stöd och för ett tydligt syfte.',
          'Uppgifter ska raderas när de inte längre behövs.',
          'Känsliga uppgifter ska krypteras vid lagring och överföring.',
        ],
      },
      {
        heading: '4. Kontinuitet',
        paragraphs: [
          'Säkerhetskopior ska tas regelbundet och provas.',
          'En återställningsplan minskar skadan vid incident.',
          'Incidenter ska rapporteras och dokumenteras.',
        ],
      },
    ],
    model: {
      title: 'Modell: skydd i lager',
      formula: 'autentisering + behörighet + kryptering + kopia',
      symbols: [
        { symbol: 'tvåfaktorsautentisering', meaning: 'inloggning med två oberoende faktorer' },
        { symbol: 'kryptering', meaning: 'omvandling som gör data oläsbar utan nyckel' },
        { symbol: 'incident', meaning: 'händelse som hotar informationssäkerheten' },
      ],
      note: 'Ett starkt lösenord hjälper inte om kontot kan återställas via e-post utan skydd.',
    },
    process: {
      title: 'Hantera en misstänkt incident',
      steps: [
        { label: '1. Avbryt', text: 'Koppla bort enheten från nätet vid misstanke.' },
        { label: '2. Rapportera', text: 'Till ansvarig enligt rutin.' },
        { label: '3. Bedöm', text: 'Vilka uppgifter kan ha påverkats?' },
        { label: '4. Åtgärda', text: 'Byt lösenord, återställ och uppdatera.' },
        { label: '5. Dokumentera', text: 'Orsak, åtgärd och förebyggande.' },
      ],
      note: 'Rapportera snabbt. Tid är avgörande för att begränsa skadan.',
    },
    example: {
      title: 'Genomfört exempel: nätfiskemejl',
      steps: [
        { label: '1. Avbrottet', text: 'En anställd har klickat på en länk och angett lösenord.' },
        { label: '2. Rapporteringen', text: 'Incidenten rapporteras direkt till ansvarig.' },
        { label: '3. Bedömningen', text: 'Kontot har åtkomst till kunduppgifter.' },
        { label: '4. Åtgärden', text: 'Lösenord byts och tvåfaktor aktiveras.' },
        { label: '5. Dokumentationen', text: 'Rutinen uppdateras och personalen informeras.' },
      ],
    },
    misconceptions: [
      { myth: 'Antivirus räcker som skydd.', correction: 'Skyddet kräver flera lager, inklusive beteende och rutiner.' },
      { myth: 'Personuppgifter kan sparas för framtida behov.', correction: 'De ska raderas när syftet är uppfyllt.' },
      { myth: 'Säkerhetskopior behöver inte provas.', correction: 'En kopia som inte kan återställas ger inget skydd.' },
      { myth: 'Incidenter bör hanteras internt utan dokumentation.', correction: 'Rapportering och dokumentation krävs för att förebygga upprepning.' },
    ],
    exam: [
      'Kunna ge exempel på vanliga digitala hot.',
      'Kunna beskriva hur konton skyddas.',
      'Kunna förklara vad behörigheter innebär.',
      'Kunna redogöra för regler vid hantering av personuppgifter.',
      'Kunna beskriva hur en incident hanteras.',
      'Kunna motivera varför säkerhetskopior provas.',
    ],
    inquiry: 'Gör en riskbedömning för ett digitalt system och föreslå skyddsåtgärder.',
    assessment:
      'Du visar att du kan området när du kan skydda data och hantera incidenter enligt rutin.',
  },
};

export const webbutveckling1 = {
  'html-och-struktur': {
    title: 'HTML och struktur',
    summary:
      'Kapitlet behandlar hur webbsidor byggs upp med HTML, hur element struktureras och varför semantik och tillgänglighet är viktiga.',
    concepts: ['HTML', 'element', 'semantik', 'tillgänglighet', 'dokumentstruktur'],
    intro: [
      'HTML beskriver innehållets struktur. Utan struktur blir sidan svår att förstå för både människor och maskiner.',
      'Kapitlet behandlar uppbyggnad och semantik.',
    ],
    parts: [
      {
        heading: '1. Dokumentets uppbyggnad',
        paragraphs: [
          'Ett HTML-dokument har head med metadata och body med innehåll.',
          'Element byggs upp av taggar och kan ha attribut.',
          'Korrekt struktur gör sidan förutsägbar i alla webbläsare.',
        ],
      },
      {
        heading: '2. Semantik',
        paragraphs: [
          'Semantiska element som header, nav, main och footer beskriver innehållets roll.',
          'Rubriker i rätt ordning ger en begriplig struktur.',
          'Semantik hjälper skärmläsare och sökmotorer.',
        ],
      },
      {
        heading: '3. Tillgänglighet',
        paragraphs: [
          'Bilder ska ha alternativtext som beskriver innehållet.',
          'Formulärfält ska ha kopplade etiketter.',
          'Kontrast och tangentbordsnavigering påverkar användbarheten.',
        ],
      },
      {
        heading: '4. Länkar och resurser',
        paragraphs: [
          'Relativa länkar fungerar inom webbplatsen, absoluta anger full adress.',
          'Bilder och stilmallar laddas som separata resurser.',
          'Sökvägar måste stämma med filernas placering.',
        ],
      },
    ],
    model: {
      title: 'Modell: dokumentets struktur',
      formula: 'head + body(header, main, footer)',
      symbols: [
        { symbol: 'element', meaning: 'byggsten i HTML med innehåll och taggar' },
        { symbol: 'attribut', meaning: 'egenskap som anger mer om ett element' },
        { symbol: 'alternativtext', meaning: 'beskrivning av en bild för den som inte ser den' },
      ],
      note: 'Rubriker ska följa ordning. Att hoppa från h1 till h4 förvirrar skärmläsaren.',
    },
    process: {
      title: 'Bygg en webbsida',
      steps: [
        { label: '1. Strukturera innehållet', text: 'Vilka delar ska sidan ha?' },
        { label: '2. Välj element', text: 'Semantiska element för varje del.' },
        { label: '3. Kontrollera rubriker', text: 'Rätt ordning och nivåer.' },
        { label: '4. Lägg till tillgänglighet', text: 'Alt-texter och etiketter.' },
        { label: '5. Validera', text: 'Kontrollera att strukturen är korrekt.' },
      ],
      note: 'Skriv strukturen innan du tänker på utseende. Innehållet bestämmer formen.',
    },
    example: {
      title: 'Genomfört exempel: sida för ett företag',
      steps: [
        { label: '1. Strukturen', text: 'Header, navigation, huvudinnehåll och kontakt.' },
        { label: '2. Elementen', text: 'header, nav, main och footer används.' },
        { label: '3. Rubrikerna', text: 'En h1 och underrubriker i ordning.' },
        { label: '4. Tillgängligheten', text: 'Bilder har alt-texter och formulär har etiketter.' },
        { label: '5. Valideringen', text: 'Kontroll visar att inga element är felaktigt nästlade.' },
      ],
    },
    misconceptions: [
      { myth: 'HTML är bara för utseende.', correction: 'HTML beskriver struktur, CSS beskriver utseende.' },
      { myth: 'Alla element kan användas som rubriker.', correction: 'Rubrikordningen påverkar läsbarhet och tillgänglighet.' },
      { myth: 'Alt-texter är onödiga för dekorativa bilder.', correction: 'Dekorativa bilder ska ha tom alt-text för att hoppas över.' },
      { myth: 'Sidan fungerar även med felaktig nästling.', correction: 'Felskriven struktur ger oväntade resultat.' },
    ],
    exam: [
      'Kunna beskriva ett HTML-dokuments uppbyggnad.',
      'Kunna förklara varför semantiska element används.',
      'Kunna redogöra för grundläggande tillgänglighetskrav.',
      'Kunna skriva alt-texter som beskriver innehåll.',
      'Kunna skilja på relativa och absoluta sökvägar.',
      'Kunna motivera rubrikordningens betydelse.',
    ],
    inquiry: 'Bygg en semantiskt strukturerad webbsida och kontrollera strukturen.',
    assessment:
      'Du visar att du kan området när du kan bygga en strukturerad och tillgänglig webbsida.',
  },

  'css-och-layout': {
    title: 'CSS och layout',
    summary:
      'Kapitlet behandlar hur CSS används för layout, typografi och responsiv design med flexbox och grid.',
    concepts: ['CSS', 'boxmodell', 'flexbox', 'grid', 'responsivitet'],
    intro: [
      'CSS styr utseende och layout. Strukturen ska fungera oavsett skärmstorlek.',
      'Kapitlet behandlar layouttekniker och responsiv design.',
    ],
    parts: [
      {
        heading: '1. Selektorer och kaskad',
        paragraphs: [
          'Selektorer väljer vilka element en regel gäller.',
          'Specificitet avgör vilken regel som vinner vid konflikt.',
          'Klasser används oftare än id:n eftersom de kan återanvändas.',
        ],
      },
      {
        heading: '2. Boxmodellen',
        paragraphs: [
          'Varje element har innehåll, padding, ram och marginal.',
          'Box-sizing påverkar hur bredd beräknas.',
          'Marginaler kan kollapsa mellan element.',
        ],
      },
      {
        heading: '3. Layout',
        paragraphs: [
          'Flexbox ordnar innehåll i en riktning och passar komponenter.',
          'Grid ordnar innehåll i rader och kolumner och passar sidlayout.',
          'Layout ska byggas så att den flödar naturligt.',
        ],
      },
      {
        heading: '4. Responsivitet',
        paragraphs: [
          'Mediabrytpunkter anpassar layouten efter skärmbredd.',
          'Relativa enheter gör att text och ytor skalar.',
          'Bilder ska anpassas så att de inte spiller över.',
        ],
      },
    ],
    model: {
      title: 'Modell: boxmodellen',
      formula: 'innehåll + padding + ram + marginal',
      symbols: [
        { symbol: 'specificitet', meaning: 'vikt som avgör vilken regel gäller' },
        { symbol: 'flexbox', meaning: 'layout i en dimension' },
        { symbol: 'grid', meaning: 'layout i rader och kolumner' },
      ],
      note: 'Testa layouten i smal och bred vy. Problem som bara syns i ena vyn är vanliga.',
    },
    process: {
      title: 'Bygg en responsiv layout',
      steps: [
        { label: '1. Bygg strukturen', text: 'Semantisk HTML först.' },
        { label: '2. Sätt basstilar', text: 'Typografi, färg och avstånd.' },
        { label: '3. Välj layoutmetod', text: 'Flexbox för komponenter, grid för sidan.' },
        { label: '4. Lägg brytpunkter', text: 'Anpassa för smalare skärmar.' },
        { label: '5. Kontrollera', text: 'Läsbarhet, kontrast och flöde.' },
      ],
      note: 'Börja med den smala vyn. Det är lättare att lägga till utrymme än att ta bort.',
    },
    example: {
      title: 'Genomfört exempel: kortlista',
      steps: [
        { label: '1. Strukturen', text: 'En lista med artiklar.' },
        { label: '2. Basstilarna', text: 'Typsnitt, färg och inre luft.' },
        { label: '3. Layouten', text: 'Grid med tre kolumner på bred skärm.' },
        { label: '4. Brytpunkten', text: 'En kolumn under 700 pixlar.' },
        { label: '5. Kontrollen', text: 'Texten är läsbar och korten spiller inte över.' },
      ],
    },
    misconceptions: [
      { myth: 'Grid och flexbox kan användas utan kunskap om skillnaden.', correction: 'De passar olika typer av layout.' },
      { myth: 'Fasta pixlar ger mest kontroll.', correction: 'Relativa enheter gör layouten flexibel.' },
      { myth: 'Responsiv design handlar bara om mobiler.', correction: 'Den ska fungera i alla bredder och vid zoom.' },
      { myth: 'Mer CSS gör sidan bättre.', correction: 'Enkel och tydlig CSS är lättare att underhålla.' },
    ],
    exam: [
      'Kunna förklara hur selektorer och specificitet fungerar.',
      'Kunna redogöra för boxmodellen.',
      'Kunna välja mellan flexbox och grid.',
      'Kunna beskriva hur brytpunkter används.',
      'Kunna förklara varför relativa enheter används.',
      'Kunna motivera en layoutlösning utifrån läsbarhet.',
    ],
    inquiry: 'Bygg en responsiv layout och redovisa hur den förändras vid olika bredder.',
    assessment:
      'Du visar att du kan området när du kan bygga en läsbar och responsiv layout med CSS.',
  },

  'publicering-och-kvalitet': {
    title: 'Publicering och kvalitet',
    summary:
      'Kapitlet behandlar hur en webbplats publiceras, hur prestanda och tillgänglighet kontrolleras och hur fel åtgärdas.',
    concepts: ['publicering', 'domän', 'prestanda', 'validering', 'test'],
    intro: [
      'En webbplats är inte färdig förrän den fungerar i drift och går att underhålla.',
      'Kapitlet behandlar publicering, kontroll och kvalitet.',
    ],
    parts: [
      {
        heading: '1. Publicering',
        paragraphs: [
          'Filer laddas upp till en server som levererar dem till besökare.',
          'Domännamn pekar ut servern via DNS.',
          'HTTPS krypterar trafiken och krävs av allt fler tjänster.',
        ],
      },
      {
        heading: '2. Prestanda',
        paragraphs: [
          'Stora bilder och många resurser gör sidan långsam.',
          'Komprimering och cachning minskar laddningstiden.',
          'Mätning i webbläsarens verktyg visar var tiden går åt.',
        ],
      },
      {
        heading: '3. Kontroll',
        paragraphs: [
          'HTML ska valideras så att strukturen är korrekt.',
          'Länkar kontrolleras så att inga leder till fel sida.',
          'Tillgänglighet provas med tangentbord och skärmläsare.',
        ],
      },
      {
        heading: '4. Drift och underhåll',
        paragraphs: [
          'Säkerhetskopior och versionshantering skyddar arbetet.',
          'Fel loggas och åtgärdas löpande.',
          'Innehåll och länkar behöver ses över med jämna mellanrum.',
        ],
      },
    ],
    model: {
      title: 'Modell: publicerad webbplats',
      formula: 'filer + server + domän + HTTPS',
      symbols: [
        { symbol: 'DNS', meaning: 'system som kopplar domännamn till server' },
        { symbol: 'cachning', meaning: 'sparad kopia som snabbar upp laddning' },
        { symbol: 'validering', meaning: 'kontroll att koden följer standard' },
      ],
      note: 'Kontrollera sidan efter publicering. Det som fungerar lokalt kan bete sig annorlunda i drift.',
    },
    process: {
      title: 'Publicera och kontrollera en webbplats',
      steps: [
        { label: '1. Validera koden', text: 'Struktur och stilmallar.' },
        { label: '2. Kontrollera länkar', text: 'Inga brutna länkar eller saknade filer.' },
        { label: '3. Optimera resurser', text: 'Bilder och filstorlekar.' },
        { label: '4. Publicera', text: 'Ladda upp och kontrollera HTTPS.' },
        { label: '5. Prova i drift', text: 'Funktion, prestanda och tillgänglighet.' },
      ],
      note: 'Prova alltid den publicerade sidan, inte bara den lokala kopian.',
    },
    example: {
      title: 'Genomfört exempel: långsam startsida',
      steps: [
        { label: '1. Valideringen', text: 'Koden är korrekt men bilderna är stora.' },
        { label: '2. Länkarna', text: 'Alla länkar fungerar.' },
        { label: '3. Optimeringen', text: 'Bilderna komprimeras och laddas i rätt storlek.' },
        { label: '4. Publiceringen', text: 'Sidan laddas upp med HTTPS.' },
        { label: '5. Provet', text: 'Laddningstiden halveras och kontrasten justeras.' },
      ],
    },
    misconceptions: [
      { myth: 'Sidan är klar när den ser rätt ut lokalt.', correction: 'Den måste kontrolleras i drift med rätt domän och HTTPS.' },
      { myth: 'Stora bilder är nödvändiga för kvalitet.', correction: 'Rätt storlek och komprimering ger både kvalitet och fart.' },
      { myth: 'Tillgänglighet är en efterkontroll.', correction: 'Den byggs in från början i struktur och layout.' },
      { myth: 'Underhåll behövs inte efter lansering.', correction: 'Innehåll, länkar och säkerhet kräver löpande översyn.' },
    ],
    exam: [
      'Kunna beskriva hur en webbplats publiceras.',
      'Kunna förklara vad DNS och HTTPS innebär.',
      'Kunna redogöra för åtgärder som förbättrar prestanda.',
      'Kunna beskriva hur en sida valideras.',
      'Kunna kontrollera tillgänglighet med tangentbord.',
      'Kunna motivera varför sidan provas efter publicering.',
    ],
    inquiry: 'Publicera en webbplats och genomför en kvalitetskontroll av prestanda och tillgänglighet.',
    assessment:
      'Du visar att du kan området när du kan publicera och kvalitetssäkra en webbplats i drift.',
  },
};
