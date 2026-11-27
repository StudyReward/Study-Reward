// Yrkesämnen – Fordons- och transportprogrammet.
//
// Fordon och transport 1 och Fordon och transport 2.

export const fordonOchTransport1 = {
  'fordonets-system': {
    title: 'Fordonets system',
    summary:
      'Kapitlet behandlar fordonets huvudsystem, hur motor, drivlina, chassi och elsystem samverkar och hur systemen påverkar varandra.',
    concepts: ['motor', 'drivlina', 'chassi', 'elsystem', 'systemtänkande'],
    intro: [
      'Ett fordon består av system som samverkar. Ett fel i ett system ger ofta symptom i ett annat.',
      'Kapitlet behandlar huvudsystemen och deras funktion.',
    ],
    parts: [
      {
        heading: '1. Motor och drivlina',
        paragraphs: [
          'Motorn omvandlar bränsle eller el till rörelseenergi.',
          'Drivlinan överför kraften via växellåda och drivaxlar till hjulen.',
          'Fyrhjulsdrift fördelar kraften mellan axlarna för bättre framkomlighet.',
        ],
      },
      {
        heading: '2. Chassi och upphängning',
        paragraphs: [
          'Chassit bär fordonets komponenter och överför krafter mellan hjul och kaross.',
          'Fjädring och dämpning håller hjulen mot vägen och påverkar komfort och väggrepp.',
          'Bromssystemet omvandlar rörelseenergi till värme och är avgörande för säkerheten.',
        ],
      },
      {
        heading: '3. Elsystemet',
        paragraphs: [
          'Batteriet lagrar energi och startmotorn driver motorn vid start.',
          'Generatorn laddar batteriet och försörjer elförbrukare under drift.',
          'Moderna fordon har flera styrenheter som kommunicerar över ett nätverk.',
        ],
      },
      {
        heading: '4. Systemens samverkan',
        paragraphs: [
          'Ett fel i en givare kan påverka motorns styrning och ge fel på flera system.',
          'Kunskap om helheten gör att symptom kan kopplas till rätt orsak.',
          'Tillverkarens information är avgörande för att förstå systemens uppbyggnad.',
        ],
      },
    ],
    model: {
      title: 'Modell: kraftens väg',
      formula: 'motor → växellåda → drivaxel → hjul → väg',
      symbols: [
        { symbol: 'drivlina', meaning: 'komponenter som överför kraft från motor till hjul' },
        { symbol: 'styrenhet', meaning: 'dator som styr ett delsystem i fordonet' },
        { symbol: 'dämpare', meaning: 'komponent som dämpar fjädringens rörelse' },
      ],
      note: 'Diagnos börjar med helheten. Ett symptom beskriver inte alltid var felet sitter.',
    },
    process: {
      title: 'Beskriv ett fordonssystem',
      steps: [
        { label: '1. Välj system', text: 'Till exempel broms, drivlina eller elsystem.' },
        { label: '2. Lista komponenterna', text: 'Vilka delar ingår och vad gör de?' },
        { label: '3. Följ kraften eller signalen', text: 'Hur rör sig kraft eller information genom systemet?' },
        { label: '4. Hitta beroenden', text: 'Vilka andra system påverkas?' },
        { label: '5. Sammanfatta', text: 'Vilka symptom skulle ett fel i systemet ge?' },
      ],
      note: 'Rita gärna systemet som ett blockschema. Det gör beroenden tydliga.',
    },
    example: {
      title: 'Genomfört exempel: bil som drar åt sidan',
      steps: [
        { label: '1. Systemet', text: 'Styrning, fjädring och bromsar påverkar riktningen.' },
        { label: '2. Komponenterna', text: 'Styrled, hjulinställning, dämpare och bromsok granskas.' },
        { label: '3. Symptomet', text: 'Bilen drar åt höger vid inbromsning.' },
        { label: '4. Beroendet', text: 'Ett kärvande bromsok ger sned bromsverkan.' },
        { label: '5. Slutsatsen', text: 'Bromssystemet kontrolleras först eftersom symptomet uppstår vid bromsning.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett symptom pekar alltid på felet i samma system.', correction: 'Fel i en givare kan ge symptom i ett annat system.' },
      { myth: 'Elsystemet är separat från motorn.', correction: 'Motorstyrning sker elektroniskt och är beroende av elsystemet.' },
      { myth: 'Fjädring påverkar bara komforten.', correction: 'Fjädring och dämpning påverkar väggrepp och säkerhet.' },
      { myth: 'Man kan förstå ett fordon utan dokumentation.', correction: 'Tillverkarens information krävs för att förstå systemens uppbyggnad.' },
    ],
    exam: [
      'Kunna beskriva fordonets fyra huvudsystem.',
      'Kunna förklara hur kraften överförs till hjulen.',
      'Kunna redogöra för bromssystemets funktion.',
      'Kunna förklara generatorns och batteriets roll.',
      'Kunna ge exempel på hur system påverkar varandra.',
      'Kunna beskriva hur ett symptom kan härledas till rätt system.',
    ],
    inquiry: 'Välj ett system i ett fordon och beskriv komponenter, funktion och möjliga felsymptom.',
    assessment:
      'Du visar att du kan området när du kan förklara hur fordonets system hänger samman och ge symptomen rätt orsak.',
  },

  'verktyg-och-arbetsmiljo': {
    title: 'Verktyg och arbetsmiljö',
    summary:
      'Kapitlet behandlar handverktyg, mätinstrument, lyftutrustning, kemikalier och säkra arbetsmetoder i verkstaden.',
    concepts: ['handverktyg', 'momentnyckel', 'lyft', 'kemikalie', 'ergonomi'],
    intro: [
      'Verkstadsarbete ställer krav på rätt verktyg, säkra lyft och god ergonomi.',
      'Kapitlet behandlar utrustning och arbetsmiljö i fordonsverkstaden.',
    ],
    parts: [
      {
        heading: '1. Verktyg och mätning',
        paragraphs: [
          'Handverktyg ska vara hela och av rätt dimension för att undvika skador på skruv och hand.',
          'Momentnyckel används när åtdragningsmoment är angivet och ska kalibreras.',
          'Mätinstrument som skjutmått och mikrometer kräver rätt hantering för tillförlitliga värden.',
        ],
      },
      {
        heading: '2. Lyft och uppallning',
        paragraphs: [
          'Lyft ska göras i avsedda lyftpunkter med utrustning som klarar vikten.',
          'Uppallade fordon ska säkras med pallbockar, aldrig enbart med domkraft.',
          'Lyftutrustning ska besiktigas och kontrolleras före användning.',
        ],
      },
      {
        heading: '3. Kemikalier',
        paragraphs: [
          'Oljor, köldmedier och rengöringsmedel ska hanteras enligt säkerhetsdatablad.',
          'Skyddsglasögon och handskar används vid risk för stänk.',
          'Avfall som olja och batterier lämnas till återvinning, aldrig i avlopp.',
        ],
      },
      {
        heading: '4. Ergonomi och ordning',
        paragraphs: [
          'Arbetshöjd ska anpassas så att tunga lyft undviks.',
          'Lyfthjälpmedel ska användas även för måttligt tunga delar.',
          'Ordning på verktyg och delar sparar tid och minskar olycksrisken.',
        ],
      },
    ],
    model: {
      title: 'Modell: säkert verkstadsarbete',
      formula: 'rätt verktyg + säkrat fordon + skydd + ordning',
      symbols: [
        { symbol: 'momentnyckel', meaning: 'verktyg som drar åt med bestämt moment' },
        { symbol: 'pallbock', meaning: 'stöd som säkrar ett uppallat fordon' },
        { symbol: 'säkerhetsdatablad', meaning: 'information om kemikaliers risker och hantering' },
      ],
      note: 'Ett fordon som bara hålls uppe av en domkraft får aldrig lämnas utan uppsikt.',
    },
    process: {
      title: 'Förbered ett verkstadsmoment',
      steps: [
        { label: '1. Läs anvisningen', text: 'Vilka moment och verktyg krävs?' },
        { label: '2. Säkerställ fordonet', text: 'Palla upp, säkra och koppla bort batteri vid behov.' },
        { label: '3. Välj skydd', text: 'Handskar, glasögon och andningsskydd efter behov.' },
        { label: '4. Utför arbetet', text: 'Använd rätt moment och rätt ordning.' },
        { label: '5. Städa och kontrollera', text: 'Sortera avfall och kontrollera funktionen.' },
      ],
      note: 'Koppla alltid bort batteriet vid arbete i elsystemet, om inte anvisningen säger annat.',
    },
    example: {
      title: 'Genomfört exempel: byte av bromsskiva',
      steps: [
        { label: '1. Anvisningen', text: 'Momentvärden och verktyg hämtas från tillverkarens information.' },
        { label: '2. Fordonet', text: 'Bilen lyfts och säkras på pallbockar.' },
        { label: '3. Skyddet', text: 'Handskar och skyddsglasögon används vid dammande arbete.' },
        { label: '4. Arbetet', text: 'Skivan byts och bultarna dras med momentnyckel.' },
        { label: '5. Kontrollen', text: 'Bromsen provas och verktyg och avfall sorteras.' },
      ],
    },
    misconceptions: [
      { myth: 'En domkraft räcker för att säkra ett lyft fordon.', correction: 'Pallbockar krävs. Domkraften är bara för lyftet.' },
      { myth: 'Momentnyckeln behöver aldrig kontrolleras.', correction: 'Den ska kalibreras för att ge rätt moment.' },
      { myth: 'Skyddsglasögon behövs bara vid svetsning.', correction: 'Stänk och damm förekommer i många verkstadsmoment.' },
      { myth: 'Använd olja får hällas i avloppet.', correction: 'Olja och andra kemikalier ska lämnas till återvinning.' },
    ],
    exam: [
      'Kunna välja rätt verktyg för ett moment.',
      'Kunna förklara varför momentnyckel används.',
      'Kunna beskriva hur ett fordon säkras vid lyft.',
      'Kunna redogöra för hantering av kemikalier.',
      'Kunna ge exempel på ergonomiska hjälpmedel.',
      'Kunna motivera skyddsutrustning i verkstaden.',
    ],
    inquiry: 'Gör en riskscan av en verkstad och föreslå tre förbättringar av arbetsmiljön.',
    assessment:
      'Du visar att du kan området när du kan förbereda och genomföra ett verkstadsmoment säkert.',
  },

  'service-och-underhall': {
    title: 'Service och underhåll',
    summary:
      'Kapitlet behandlar serviceintervall, kontrollpunkter, vätskor och hur förebyggande underhåll förebygger dyra fel.',
    concepts: ['serviceintervall', 'kontrollpunkt', 'vätska', 'slitage', 'underhållsplan'],
    intro: [
      'Förebyggande underhåll håller fordonet säkert och minskar risken för kostsamma haverier.',
      'Kapitlet behandlar service enligt tillverkarens krav och hur avvikelser hanteras.',
    ],
    parts: [
      {
        heading: '1. Serviceintervall',
        paragraphs: [
          'Tillverkaren anger intervall för olja, filter och kontroller.',
          'Körsträcka och användning påverkar behovet av service.',
          'Service som utförs i tid förebygger följdfel.',
        ],
      },
      {
        heading: '2. Kontrollpunkter',
        paragraphs: [
          'Bromsar, däck, belysning och styrning kontrolleras vid varje service.',
          'Vätskenivåer och läckage kontrolleras och dokumenteras.',
          'Slitage bedöms mot gränsvärden, inte mot intryck.',
        ],
      },
      {
        heading: '3. Vätskor och filter',
        paragraphs: [
          'Motorolja smörjer och kyler och ska ha rätt viskositet.',
          'Bromsvätska tar upp fukt och byts enligt intervall.',
          'Filter för olja, luft och kupé ska bytas när de är igensatta.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Utförd service dokumenteras med datum, mätvärden och åtgärder.',
          'Avvikelser som inte åtgärdas direkt ska rapporteras till kunden.',
          'Servicehistoriken höjer fordonets värde och trygghet.',
        ],
      },
    ],
    model: {
      title: 'Modell: serviceflöde',
      formula: 'kontroll → bedömning → åtgärd → dokumentation',
      symbols: [
        { symbol: 'serviceintervall', meaning: 'angiven körsträcka eller tid mellan servicar' },
        { symbol: 'gränsvärde', meaning: 'angivet mått där en komponent måste bytas' },
        { symbol: 'servicehistorik', meaning: 'samlad dokumentation av utförd service' },
      ],
      note: 'En service som inte dokumenterats går inte att visa för kund eller vid försäljning.',
    },
    process: {
      title: 'Utför en service',
      steps: [
        { label: '1. Läs serviceplanen', text: 'Vilka punkter gäller vid denna körsträcka?' },
        { label: '2. Kontrollera', text: 'Mät och bedöm varje punkt mot gränsvärden.' },
        { label: '3. Byt och fyll', text: 'Byt filter och vätskor enligt anvisning.' },
        { label: '4. Provkör', text: 'Kontrollera funktion och att inga varningar kvarstår.' },
        { label: '5. Dokumentera', text: 'Skriv in åtgärder och eventuella anmärkningar.' },
      ],
      note: 'Rapportera allt du hittar, även det som inte ingår i servicen. Kunden ska kunna fatta beslut.',
    },
    example: {
      title: 'Genomfört exempel: service vid 8 000 mil',
      steps: [
        { label: '1. Serviceplanen', text: 'Olja, oljefilter, kupéfilter och bromskontroll ingår.' },
        { label: '2. Kontrollen', text: 'Bromsbeläggen ligger nära gränsvärdet.' },
        { label: '3. Åtgärden', text: 'Olja och filter byts enligt anvisning.' },
        { label: '4. Provkörningen', text: 'Inga varningar och bromsverkan är jämn.' },
        { label: '5. Dokumentationen', text: 'Beläggen noteras som anmärkning till kunden.' },
      ],
    },
    misconceptions: [
      { myth: 'Service behövs bara när bilen varnar.', correction: 'Intervallen bygger på förebyggande underhåll, inte på uppkomna fel.' },
      { myth: 'Bromsvätska håller fordonets livstid.', correction: 'Bromsvätska tar upp fukt och ska bytas enligt intervall.' },
      { myth: 'Slitage kan bedömas på känn.', correction: 'Bedömning ska göras med mätning mot gränsvärden.' },
      { myth: 'Anmärkningar kan vänta till nästa service.', correction: 'Säkerhetsrelevanta avvikelser ska rapporteras direkt.' },
    ],
    exam: [
      'Kunna förklara vad serviceintervall innebär.',
      'Kunna ange fem kontrollpunkter vid service.',
      'Kunna förklara varför bromsvätska byts.',
      'Kunna beskriva hur slitage bedöms.',
      'Kunna redogöra för vad som ska dokumenteras.',
      'Kunna motivera varför anmärkningar rapporteras till kunden.',
    ],
    inquiry: 'Utför en kontrollservice på ett fordon och dokumentera varje punkt med mätvärde.',
    assessment:
      'Du visar att du kan området när du kan utföra service enligt plan och dokumentera resultatet.',
  },

  'regler-och-miljo': {
    title: 'Regler och miljö',
    summary:
      'Kapitlet behandlar fordonsregler, besiktning, utsläppskrav, avfallshantering och hur verkstaden arbetar miljömedvetet.',
    concepts: ['fordonslagstiftning', 'besiktning', 'utsläpp', 'avfall', 'miljöpåverkan'],
    intro: [
      'Fordonsbranschen styrs av regler för säkerhet och miljö, och verkstaden ansvarar för att följa dem.',
      'Kapitlet behandlar de regler som påverkar det dagliga arbetet.',
    ],
    parts: [
      {
        heading: '1. Fordonsregler',
        paragraphs: [
          'Regler styr fordonets skick, utrustning och användning.',
          'Fordonsägaren ansvarar för att fordonet är trafiksäkert.',
          'Ändringar av fordonet kan kräva registreringsbesiktning.',
        ],
      },
      {
        heading: '2. Besiktning',
        paragraphs: [
          'Periodisk kontrollbesiktning prövar säkerhet och miljöpåverkan.',
          'Anmärkningar ska åtgärdas inom angiven tid.',
          'Verkstaden kan behöva intyga att en åtgärd är utförd.',
        ],
      },
      {
        heading: '3. Utsläpp och drivmedel',
        paragraphs: [
          'Avgaserening och motorstyrning minskar skadliga utsläpp.',
          'Fel på rening ger högre utsläpp och kan ge anmärkning vid besiktning.',
          'Drivmedelsval påverkar både kostnad och miljöbelastning.',
        ],
      },
      {
        heading: '4. Verkstadens miljöarbete',
        paragraphs: [
          'Olja, filter, batterier och köldmedium hanteras som farligt avfall.',
          'Läckage och spill ska tas om hand direkt med absorptionsmedel.',
          'Sortering och dokumentation av avfall krävs enligt reglerna.',
        ],
      },
    ],
    model: {
      title: 'Modell: miljöansvar i verkstaden',
      formula: 'förebygg + fånga upp + sortera + dokumentera',
      symbols: [
        { symbol: 'periodisk kontroll', meaning: 'återkommande besiktning av fordonet' },
        { symbol: 'farligt avfall', meaning: 'avfall som kräver särskild hantering' },
        { symbol: 'utsläppsrening', meaning: 'system som minskar skadliga avgaser' },
      ],
      note: 'Miljöansvaret gäller både fordonets drift och det avfall som uppstår i verkstaden.',
    },
    process: {
      title: 'Hantera farligt avfall',
      steps: [
        { label: '1. Identifiera', text: 'Vilka ämnen är farligt avfall?' },
        { label: '2. Samla upp', text: 'Använd täta, märkta behållare.' },
        { label: '3. Märk', text: 'Ange innehåll och datum.' },
        { label: '4. Förvara säkert', text: 'Låst och skyddat mot läckage.' },
        { label: '5. Lämna till mottagare', text: 'Leverera enligt avtal och dokumentera.' },
      ],
      note: 'Blanda aldrig olika avfallsslag. Blandat avfall blir dyrare och svårare att återvinna.',
    },
    example: {
      title: 'Genomfört exempel: oljebyte',
      steps: [
        { label: '1. Identifieringen', text: 'Spillolja och oljefilter är farligt avfall.' },
        { label: '2. Uppsamlingen', text: 'Oljan töms i avsedd behållare via uppsamlingstråg.' },
        { label: '3. Märkningen', text: 'Behållaren märks med innehåll och datum.' },
        { label: '4. Förvaringen', text: 'Behållaren ställs i invallat utrymme.' },
        { label: '5. Leveransen', text: 'Avfallet lämnas till godkänd mottagare och kvittens sparas.' },
      ],
    },
    misconceptions: [
      { myth: 'Små mängder olja kan spolas bort med vatten.', correction: 'Även små mängder ska samlas upp och hanteras som farligt avfall.' },
      { myth: 'Besiktningsanmärkningar kan ignoreras om bilen körs lite.', correction: 'Anmärkningar ska åtgärdas inom angiven tid oavsett körsträcka.' },
      { myth: 'Miljökrav gäller bara fordonet, inte verkstaden.', correction: 'Verkstaden har egna krav på avfall, kemikalier och utsläpp.' },
      { myth: 'Köldmedium kan släppas ut om mängden är liten.', correction: 'Köldmedium ska samlas upp eftersom det är starkt växthusdrivande.' },
    ],
    exam: [
      'Kunna redogöra för fordonsägarens ansvar.',
      'Kunna förklara syftet med kontrollbesiktning.',
      'Kunna beskriva hur utsläppsrening fungerar översiktligt.',
      'Kunna ange tre typer av farligt avfall i en verkstad.',
      'Kunna beskriva hur spill hanteras.',
      'Kunna motivera varför avfall sorteras och dokumenteras.',
    ],
    inquiry: 'Kartlägg avfallshanteringen i en verkstad och föreslå en förbättring.',
    assessment:
      'Du visar att du kan området när du kan hantera regler och avfall enligt gällande krav.',
  },
};

export const fordonOchTransport2 = {
  'diagnos-och-felsokning': {
    title: 'Diagnos och felsökning',
    summary:
      'Kapitlet behandlar systematisk felsökning, diagnosverktyg, felkoder och hur mätvärden används för att ringa in orsaken.',
    concepts: ['felkod', 'diagnosverktyg', 'mätvärde', 'symtom', 'avgränsning'],
    intro: [
      'Modern felsökning kombinerar kundens beskrivning, felkoder och egna mätningar.',
      'Kapitlet behandlar hur man går från symptom till verifierad orsak.',
    ],
    parts: [
      {
        heading: '1. Kundens beskrivning',
        paragraphs: [
          'Symtomet ska klarläggas: när uppstår det, hur ofta och under vilka förhållanden?',
          'En provkörning kan bekräfta eller avfärda beskrivningen.',
          'Otydliga symptom leder ofta till onödiga reparationer.',
        ],
      },
      {
        heading: '2. Felkoder',
        paragraphs: [
          'Styrenheterna lagrar felkoder när värden hamnar utanför tillåtna gränser.',
          'En felkod anger ett område, inte alltid den exakta komponenten.',
          'Koder ska läsas tillsammans med frysdata för att förstå sammanhanget.',
        ],
      },
      {
        heading: '3. Mätning',
        paragraphs: [
          'Mätning av spänning, resistans och signal kontrollerar om komponenten fungerar.',
          'Mätvärden jämförs med tillverkarens angivna värden.',
          'Mätning ska göras under de förhållanden där felet uppstår.',
        ],
      },
      {
        heading: '4. Avgränsning',
        paragraphs: [
          'Genom att byta plats på komponenter eller mäta i olika punkter kan felet ringas in.',
          'Ett byte av komponent utan mätning riskerar att byta ut en frisk del.',
          'När felet är åtgärdat ska funktionen verifieras och koden raderas.',
        ],
      },
    ],
    model: {
      title: 'Modell: diagnosarbete',
      formula: 'symptom + felkod + mätvärde + verifiering',
      symbols: [
        { symbol: 'felkod', meaning: 'kod som anger att ett värde ligger utanför gräns' },
        { symbol: 'frysdata', meaning: 'sparade värden vid tillfället då felet uppstod' },
        { symbol: 'avgränsning', meaning: 'att systematiskt minska möjliga felkällor' },
      ],
      note: 'En felkod pekar ut ett område. Vilken komponent som är fel måste mätas fram.',
    },
    process: {
      title: 'Felsök ett elektriskt fel',
      steps: [
        { label: '1. Klarlägg symptomet', text: 'När och hur visar sig felet?' },
        { label: '2. Läs felkoder', text: 'Vilka koder finns och vad anger frysdatan?' },
        { label: '3. Välj mätpunkt', text: 'Var ska spänning eller signal kontrolleras?' },
        { label: '4. Mät och jämför', text: 'Jämför med tillverkarens värden.' },
        { label: '5. Åtgärda och verifiera', text: 'Byt eller reparera och kontrollera att felet är borta.' },
      ],
      note: 'Reparera aldrig på gissning. Mät först, byt sedan.',
    },
    example: {
      title: 'Genomfört exempel: motorlampa tänds intermittent',
      steps: [
        { label: '1. Symtomet', text: 'Lampan tänds vid acceleration i uppförsbacke.' },
        { label: '2. Felkoden', text: 'Koden anger mager blandning vid hög belastning.' },
        { label: '3. Mätpunkten', text: 'Bränsletryck och luftmängd mäts under belastning.' },
        { label: '4. Mätningen', text: 'Bränsletrycket faller under angivet värde.' },
        { label: '5. Åtgärden', text: 'Bränslefiltret byts och felet återkommer inte.' },
      ],
    },
    misconceptions: [
      { myth: 'Felkoden anger exakt vilken komponent som är trasig.', correction: 'Koden anger ett område. Komponenten måste mätas fram.' },
      { myth: 'Man kan radera koden i stället för att reparera.', correction: 'Koden återkommer om felet kvarstår, och felet kan förvärras.' },
      { myth: 'Mätning kan göras utan att felet är aktivt.', correction: 'Vissa fel syns bara under de förhållanden där de uppstår.' },
      { myth: 'Att byta delar är snabbare än att mäta.', correction: 'Omotiverade byten kostar mer och löser inte alltid felet.' },
    ],
    exam: [
      'Kunna beskriva hur ett symptom klarläggs.',
      'Kunna förklara vad en felkod visar och inte visar.',
      'Kunna redogöra för vad frysdata används till.',
      'Kunna välja mätpunkt för ett givet fel.',
      'Kunna beskriva hur ett fel avgränsas systematiskt.',
      'Kunna motivera varför funktionen ska verifieras efter åtgärd.',
    ],
    inquiry: 'Utför en felsökning på ett fordon eller en övningsmodell och dokumentera mätvärden och slutsats.',
    assessment:
      'Du visar att du kan området när du kan gå från symptom till verifierad orsak med mätningar.',
  },

  'reparation-och-montering': {
    title: 'Reparation och montering',
    summary:
      'Kapitlet behandlar demontering, reparation, montering med rätt moment och kontroll av att arbetet är korrekt utfört.',
    concepts: ['demontering', 'åtdragningsmoment', 'reservdel', 'monteringsordning', 'kontroll'],
    intro: [
      'Reparation kräver ordning, rätt delar och kontroll av varje steg.',
      'Kapitlet behandlar hur ett reparationsarbete planeras och genomförs.',
    ],
    parts: [
      {
        heading: '1. Förberedelse',
        paragraphs: [
          'Arbetsordern och tillverkarens anvisning styr arbetet.',
          'Reservdelar kontrolleras mot artikelnummer innan demontering börjar.',
          'Delar som demonteras märks upp så att de kan monteras tillbaka rätt.',
        ],
      },
      {
        heading: '2. Demontering',
        paragraphs: [
          'Fästanordningar lossas i rätt ordning för att undvika spänningar.',
          'Packningar och engångsdetaljer byts vid montering.',
          'Rengöring före montering förhindrar läckage och slitage.',
        ],
      },
      {
        heading: '3. Montering',
        paragraphs: [
          'Skruvar dras med angivet moment och i angiven ordning.',
          'Smörjmedel används där anvisningen kräver det.',
          'Efterdragning kan krävas efter provkörning.',
        ],
      },
      {
        heading: '4. Kontroll',
        paragraphs: [
          'Funktionsprov visar att reparationen gett avsedd effekt.',
          'Läckage och missljud kontrolleras efter provkörning.',
          'Arbetet dokumenteras med utförda åtgärder och delar.',
        ],
      },
    ],
    model: {
      title: 'Modell: reparationsflöde',
      formula: 'förbered → demontera → montera → kontrollera',
      symbols: [
        { symbol: 'åtdragningsmoment', meaning: 'angiven kraft för en skruvförband' },
        { symbol: 'engångsdetalj', meaning: 'del som måste bytas vid demontering' },
        { symbol: 'funktionsprov', meaning: 'prov som visar att systemet fungerar' },
      ],
      note: 'Rätt moment och rätt ordning är lika viktigt som rätt del.',
    },
    process: {
      title: 'Genomför en reparation',
      steps: [
        { label: '1. Läs arbetsordern', text: 'Vad ska göras och vilka delar behövs?' },
        { label: '2. Förbered', text: 'Verktyg, delar och säkring av fordonet.' },
        { label: '3. Demontera', text: 'Märk upp och lossa i rätt ordning.' },
        { label: '4. Montera', text: 'Nya tätningar och rätt moment.' },
        { label: '5. Kontrollera', text: 'Provkör, kontrollera läckage och dokumentera.' },
      ],
      note: 'Lägg demonterade delar i ordning. Det gör monteringen snabbare och säkrare.',
    },
    example: {
      title: 'Genomfört exempel: byte av vattenpump',
      steps: [
        { label: '1. Arbetsordern', text: 'Läckage från pumpen ska åtgärdas.' },
        { label: '2. Förberedelsen', text: 'Pump, packning och kylvätska tas fram.' },
        { label: '3. Demonteringen', text: 'Rem och slangar lossas och skruvarna märks.' },
        { label: '4. Moneringen', text: 'Ny pump monteras med rätt moment och ny packning.' },
        { label: '5. Kontrollen', text: 'Systemet fylls, luftas och provkörs utan läckage.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla skruvar kan dras så hårt som möjligt.', correction: 'För hårt moment skadar gängor och delar. Moment ska följas.' },
      { myth: 'Packningar kan återanvändas om de ser hela ut.', correction: 'Packningar och engångsdetaljer ska bytas vid montering.' },
      { myth: 'Provkörning är onödig om arbetet gick bra.', correction: 'Provkörning upptäcker fel som inte syns vid monteringen.' },
      { myth: 'Delar kan blandas eftersom de ser likadana ut.', correction: 'Delar ska märkas upp, eftersom små skillnader kan ge fel.' },
    ],
    exam: [
      'Kunna beskriva förberedelsen inför en reparation.',
      'Kunna förklara varför delar märks upp vid demontering.',
      'Kunna redogöra för betydelsen av åtdragningsmoment.',
      'Kunna ange vilka delar som ska bytas vid montering.',
      'Kunna beskriva hur en reparation kontrolleras.',
      'Kunna motivera varför arbetet dokumenteras.',
    ],
    inquiry: 'Genomför en reparation enligt arbetsorder och dokumentera varje steg.',
    assessment:
      'Du visar att du kan området när du kan genomföra en reparation med rätt moment och kontroll.',
  },

  'el-och-elektronik': {
    title: 'El och elektronik i fordon',
    summary:
      'Kapitlet behandlar fordonselektriska system, batterier, laddning, signalnät och hur man mäter och felsöker i dem.',
    concepts: ['batteri', 'generator', 'CAN-bus', 'spänningsfall', 'säkring'],
    intro: [
      'Ett modernt fordon innehåller flera datorer som kommunicerar över ett nätverk.',
      'Kapitlet behandlar elsystemets delar och hur fel mäts fram.',
    ],
    parts: [
      {
        heading: '1. Batteri och laddning',
        paragraphs: [
          'Batteriet lagrar energi och startar motorn.',
          'Generatorn laddar batteriet och håller spänningen stabil under drift.',
          'Dåligt batteri eller laddning ger symptom i flera system samtidigt.',
        ],
      },
      {
        heading: '2. Skydd och kablar',
        paragraphs: [
          'Säkringar skyddar kretsar mot överbelastning och kortslutning.',
          'Kabelarea och anslutningar påverkar spänningsfallet.',
          'Ärjad kabel eller dålig jord ger intermittenta fel.',
        ],
      },
      {
        heading: '3. Signalnät',
        paragraphs: [
          'Styrenheterna kommunicerar över ett gemensamt nät, till exempel CAN.',
          'Ett fel på nätet kan slå ut flera funktioner samtidigt.',
          'Nätet mäts med avseende på resistans och signalnivåer.',
        ],
      },
      {
        heading: '4. Mätning',
        paragraphs: [
          'Spänningsfallsmätning visar om en anslutning har för hög resistans.',
          'Strömtång används för att mäta ström utan att bryta kretsen.',
          'Mätningar ska göras med batteriet i gott skick, annars blir resultatet missvisande.',
        ],
      },
    ],
    model: {
      title: 'Modell: elfelsökning',
      formula: 'kontrollera spänning + jord + signal + förbrukare',
      symbols: [
        { symbol: 'spänningsfall', meaning: 'förlust över en anslutning eller kabel' },
        { symbol: 'CAN-bus', meaning: 'nätverk där styrenheter kommunicerar' },
        { symbol: 'säkring', meaning: 'skydd som bryter kretsen vid överbelastning' },
      ],
      note: 'Kontrollera alltid batteri och jord först. Dåliga anslutningar ger fel som ser ut som komponentfel.',
    },
    process: {
      title: 'Felsök en krets',
      steps: [
        { label: '1. Kontrollera säkringen', text: 'Är den hel, och varför löste den i så fall ut?' },
        { label: '2. Kontrollera matning', text: 'Finns spänning fram till förbrukaren?' },
        { label: '3. Kontrollera jord', text: 'Är jordpunkten hel och ren?' },
        { label: '4. Mät spänningsfall', text: 'Är förlusten inom angivet värde?' },
        { label: '5. Kontrollera förbrukaren', text: 'Fungerar komponenten med känd spänning?' },
      ],
      note: 'En säkring som löser ut igen visar på kortslutning. Byt aldrig till större säkring.',
    },
    example: {
      title: 'Genomfört exempel: bakljus utan funktion',
      steps: [
        { label: '1. Säkringen', text: 'Säkringen är hel.' },
        { label: '2. Matningen', text: 'Spänning finns vid lamphållaren.' },
        { label: '3. Jorden', text: 'Jordpunkten är ärjad och ger dålig kontakt.' },
        { label: '4. Spänningsfallet', text: 'Mätningen visar för högt fall över jordpunkten.' },
        { label: '5. Åtgärden', text: 'Jordpunkten rengörs och belysningen fungerar.' },
      ],
    },
    misconceptions: [
      { myth: 'En större säkring löser problemet med utlösning.', correction: 'Större säkring ger ingen kortslutningsskydd och kan orsaka brand.' },
      { myth: 'Dålig jord ger bara lokala fel.', correction: 'Dålig jord kan påverka flera system och ge intermittenta fel.' },
      { myth: 'Ett nätverksfel kan felsökas komponent för komponent.', correction: 'Nätverket måste mätas som helhet eftersom flera styrenheter delar det.' },
      { myth: 'Batteriets skick påverkar inte diagnosen.', correction: 'Låg spänning ger felaktiga mätvärden och falska felkoder.' },
    ],
    exam: [
      'Kunna förklara batteriets och generatorns roll.',
      'Kunna redogöra för säkringens funktion.',
      'Kunna förklara vad spänningsfall är.',
      'Kunna beskriva hur ett signalnät fungerar översiktligt.',
      'Kunna beskriva en systematisk elfelsökning.',
      'Kunna motivera varför batteriet kontrolleras först.',
    ],
    inquiry: 'Mät spänningsfall i en krets och bedöm om värdet är acceptabelt.',
    assessment:
      'Du visar att du kan området när du kan mäta och felsöka i fordonets elsystem systematiskt.',
  },

  'kund-och-dokumentation': {
    title: 'Kundbemötande och dokumentation',
    summary:
      'Kapitlet behandlar kundmöte i verkstaden, förklaring av åtgärder, kostnadsuppskattning och dokumentation av utfört arbete.',
    concepts: ['kundmöte', 'arbetsorder', 'kostnadsuppskattning', 'dokumentation', 'garanti'],
    intro: [
      'Kunden ska förstå vad som gjorts, varför det kostade som det gjorde och vad som kan hända härnäst.',
      'Kapitlet behandlar kommunikation och dokumentation i verkstadsarbetet.',
    ],
    parts: [
      {
        heading: '1. Kundmötet',
        paragraphs: [
          'Kundens beskrivning ska tas emot och sammanfattas så att båda förstår problemet.',
          'Tekniska förklaringar ska anpassas efter kundens kunskap.',
          'Kunden ska få veta vad som är säkerhetskritiskt och vad som kan vänta.',
        ],
      },
      {
        heading: '2. Arbetsorder',
        paragraphs: [
          'Arbetsordern ska innehålla kundens ärende, fordonets uppgifter och vad som ska utföras.',
          'Tillkommande arbete ska godkännas av kunden innan det utförs.',
          'Tydlig arbetsorder skyddar både kund och verkstad.',
        ],
      },
      {
        heading: '3. Kostnad',
        paragraphs: [
          'Kostnadsuppskattning ska bygga på arbetstid och delar.',
          'Oförutsedda fel ska rapporteras med ny uppskattning.',
          'Transparens om priser bygger förtroende och minskar reklamationer.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Utfört arbete, delar och mätvärden ska dokumenteras.',
          'Dokumentationen är underlag vid garanti och reklamation.',
          'Kunden ska få en tydlig sammanställning av vad som gjorts.',
        ],
      },
    ],
    model: {
      title: 'Modell: kundärende',
      formula: 'behov + godkännande + utförande + dokumentation',
      symbols: [
        { symbol: 'arbetsorder', meaning: 'underlag för vilket arbete som ska utföras' },
        { symbol: 'kostnadsuppskattning', meaning: 'beräknad kostnad före arbetet' },
        { symbol: 'garanti', meaning: 'åtagande att åtgärda fel inom viss tid' },
      ],
      note: 'Ett arbete som utförts utan kundens godkännande kan inte faktureras utan risk för tvist.',
    },
    process: {
      title: 'Hantera ett kundärende',
      steps: [
        { label: '1. Lyssna och sammanfatta', text: 'Vad upplever kunden för problem?' },
        { label: '2. Bedöm och föreslå', text: 'Vilken åtgärd behövs och vad kostar den?' },
        { label: '3. Få godkännande', text: 'Kunden godkänner åtgärd och kostnad.' },
        { label: '4. Utför och dokumentera', text: 'Arbetet utförs och alla steg skrivs ner.' },
        { label: '5. Förklara resultatet', text: 'Berätta vad som gjorts och vad som bör följas upp.' },
      ],
      note: 'Skriv alltid in kundens egna ord om symptomet. Det hjälper vid nästa besök.',
    },
    example: {
      title: 'Genomfört exempel: missljud från framvagn',
      steps: [
        { label: '1. Sammanfattningen', text: 'Kunden hör ett kluckande ljud vid gupp.' },
        { label: '2. Bedömningen', text: 'Slitna stabilisatorstag är sannolik orsak.' },
        { label: '3. Godkännandet', text: 'Kunden godkänner byte till angivet pris.' },
        { label: '4. Dokumentationen', text: 'Delar, arbetstid och provkörning dokumenteras.' },
        { label: '5. Resultatet', text: 'Kunden informeras om att ljudet är borta och varför.' },
      ],
    },
    misconceptions: [
      { myth: 'Kunden behöver inte förstå vad som gjorts.', correction: 'Förståelse förebygger missnöje och ger bättre underhåll framåt.' },
      { myth: 'Tillkommande arbete kan utföras och faktureras i efterhand.', correction: 'Det ska godkännas innan det utförs.' },
      { myth: 'Dokumentation behövs bara vid garantiärenden.', correction: 'Den behövs vid varje arbete som underlag för kund och verkstad.' },
      { myth: 'Tekniska förklaringar ska vara så detaljerade som möjligt.', correction: 'Förklaringen ska anpassas till kundens kunskap och behov.' },
    ],
    exam: [
      'Kunna beskriva hur ett kundmöte inleds.',
      'Kunna förklara vad en arbetsorder ska innehålla.',
      'Kunna redogöra för hur kostnadsuppskattning görs.',
      'Kunna beskriva hur tillkommande arbete hanteras.',
      'Kunna ange vad som ska dokumenteras efter ett arbete.',
      'Kunna motivera varför kunden ska godkänna arbetet i förväg.',
    ],
    inquiry: 'Genomför ett kundmöte i rollspel och skriv en arbetsorder för ärendet.',
    assessment:
      'Du visar att du kan området när du kan bemöta en kund och dokumentera ärendet korrekt.',
  },
};
