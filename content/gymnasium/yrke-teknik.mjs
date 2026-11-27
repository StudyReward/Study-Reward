// Yrkesämnen – Teknikprogrammet.
//
// Teknik 1 och Teknik 2.

export const teknik1 = {
  'teknikutveckling-och-samhalle': {
    title: 'Teknikutveckling och samhälle',
    summary:
      'Kapitlet behandlar hur teknik utvecklas, hur innovationer sprids och hur teknik påverkar människor, miljö och samhälle.',
    concepts: ['teknikutveckling', 'innovation', 'teknikspridning', 'konsekvens', 'system'],
    intro: [
      'Teknik utvecklas i samspel med samhället. Behov, ekonomi och politik påverkar vilka lösningar som blir verklighet.',
      'Kapitlet behandlar drivkrafter bakom teknisk förändring och dess konsekvenser.',
    ],
    parts: [
      {
        heading: '1. Drivkrafter',
        paragraphs: [
          'Behov och problem driver fram nya lösningar, men även ekonomiska intressen och lagkrav.',
          'Forskning och befintlig teknik bygger vidare på varandra.',
          'En uppfinning får genomslag först när den är användbar, tillgänglig och efterfrågad.',
        ],
      },
      {
        heading: '2. Spridning',
        paragraphs: [
          'Teknik sprids snabbare när den är enkel att införa och sänker kostnader.',
          'Standarder gör att produkter från olika tillverkare kan samverka.',
          'Infrastruktur avgör vilka lösningar som är möjliga i praktiken.',
        ],
      },
      {
        heading: '3. Konsekvenser',
        paragraphs: [
          'Teknik kan lösa problem och samtidigt skapa nya, som resursanvändning eller beroenden.',
          'Konsekvenser fördelas ojämnt mellan grupper och regioner.',
          'Bedömning av teknik ska omfatta hela livscykeln, inte bara användningen.',
        ],
      },
      {
        heading: '4. Teknik i system',
        paragraphs: [
          'En produkt fungerar sällan ensam. Den ingår i ett system av komponenter och aktörer.',
          'Systemperspektiv gör det möjligt att se var flaskhalsar och risker uppstår.',
          'Förändring i en del av systemet påverkar övriga delar.',
        ],
      },
    ],
    model: {
      title: 'Modell: teknikutveckling',
      formula: 'behov + kunskap + resurser + marknad',
      symbols: [
        { symbol: 'innovation', meaning: 'en idé som används och sprids' },
        { symbol: 'standard', meaning: 'gemensam specifikation som gör samverkan möjlig' },
        { symbol: 'systemperspektiv', meaning: 'att se hur delar påverkar varandra' },
      ],
      note: 'En teknisk lösning är aldrig bara teknisk. Den påverkar arbete, miljö och maktförhållanden.',
    },
    process: {
      title: 'Analysera en teknisk förändring',
      steps: [
        { label: '1. Beskriv förändringen', text: 'Vad ersätter den och för vem?' },
        { label: '2. Identifiera drivkrafter', text: 'Vilka behov och intressen ligger bakom?' },
        { label: '3. Kartlägg systemet', text: 'Vilka delar och aktörer påverkas?' },
        { label: '4. Bedöm konsekvenser', text: 'Miljö, arbete, ekonomi och tillgänglighet.' },
        { label: '5. Slutsats', text: 'Vilka blir vinnarna och vilka bär kostnaderna?' },
      ],
      note: 'Fråga alltid vem som får bära kostnaden. Det avslöjar mer än tekniska prestandasiffror.',
    },
    example: {
      title: 'Genomfört exempel: självbetjäning i handeln',
      steps: [
        { label: '1. Förändringen', text: 'Kunder skannar och betalar själva i butiken.' },
        { label: '2. Drivkrafterna', text: 'Lägre bemanningskostnad och snabbare kö.' },
        { label: '3. Systemet', text: 'Kassasystem, betalning, larm och personalrutiner påverkas.' },
        { label: '4. Konsekvenserna', text: 'Kortare köer men färre kassaanställda och mer svinn.' },
        { label: '5. Slutsatsen', text: 'Effektivisering för butiken, men förändrade arbetsuppgifter och ökad kontroll.' },
      ],
    },
    misconceptions: [
      { myth: 'Teknik utvecklas av sig själv.', correction: 'Utvecklingen styrs av behov, resurser och intressen.' },
      { myth: 'Ny teknik är alltid bättre.', correction: 'Ny teknik kan skapa nya problem och beroenden.' },
      { myth: 'En produkt kan bedömas utan sitt sammanhang.', correction: 'Produkten ingår i ett system som påverkar hur den fungerar.' },
      { myth: 'Tekniska framsteg gynnar alla lika.', correction: 'Konsekvenserna fördelas ojämnt mellan grupper.' },
    ],
    exam: [
      'Kunna beskriva tre drivkrafter bakom teknikutveckling.',
      'Kunna förklara varför standarder behövs.',
      'Kunna ge exempel på oavsedda konsekvenser av teknik.',
      'Kunna förklara vad ett systemperspektiv innebär.',
      'Kunna analysera vilka som gynnas av en teknisk förändring.',
      'Kunna motivera varför livscykeln ska ingå i bedömningen.',
    ],
    inquiry: 'Analysera en teknisk förändring i din vardag och beskriv drivkrafter och konsekvenser.',
    assessment:
      'Du visar att du kan området när du kan analysera teknikutveckling utifrån behov, system och konsekvenser.',
  },

  'konstruktion-och-material': {
    title: 'Konstruktion och material',
    summary:
      'Kapitlet behandlar tekniska principer, materialval, hållfasthet och hur en konstruktion dimensioneras för sin uppgift.',
    concepts: ['konstruktion', 'hållfasthet', 'materialval', 'belastning', 'dimensionering'],
    intro: [
      'En konstruktion ska klara sina laster med rimlig säkerhet och livslängd.',
      'Kapitlet behandlar hur material och form samverkar i en teknisk lösning.',
    ],
    parts: [
      {
        heading: '1. Belastning',
        paragraphs: [
          'Drag-, tryck-, böj- och vridbelastning påverkar en konstruktion olika.',
          'Statisk last är konstant, dynamisk last varierar och ger utmattning.',
          'Säkerhetsfaktorn tar hänsyn till osäkerhet i last och material.',
        ],
      },
      {
        heading: '2. Material',
        paragraphs: [
          'Metall, polymer och komposit har olika styrka, vikt och korrosionsbeständighet.',
          'Materialval väger också in kostnad, bearbetbarhet och återvinning.',
          'Materialets egenskaper ändras med temperatur och fukt.',
        ],
      },
      {
        heading: '3. Form och styvhet',
        paragraphs: [
          'Formen påverkar styvheten mer än mängden material.',
          'Balkar och profiler utnyttjar material där påkänningen är störst.',
          'Fogar och infästningar är ofta svagare än materialet runt omkring.',
        ],
      },
      {
        heading: '4. Dimensionering',
        paragraphs: [
          'Dimensionering utgår från last, materialdata och säkerhetskrav.',
          'Beräkningar ska kontrolleras mot standard och erfarenhet.',
          'Prototyp och provbelastning verifierar beräkningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: dimensionering',
      formula: 'last + materialdata + säkerhetsfaktor = dimension',
      symbols: [
        { symbol: 'utmattning', meaning: 'utmattning av material vid upprepad last' },
        { symbol: 'styvhet', meaning: 'förmåga att motstå deformation' },
        { symbol: 'säkerhetsfaktor', meaning: 'marginal mot brott' },
      ],
      note: 'Fogar dimensioneras ofta med extra marginal eftersom de är svåra att beräkna exakt.',
    },
    process: {
      title: 'Dimensionera en enkel konstruktion',
      steps: [
        { label: '1. Bestäm lasten', text: 'Vilka krafter och rörelser ska klaras?' },
        { label: '2. Välj material', text: 'Egenskaper, kostnad och bearbetning.' },
        { label: '3. Välj form', text: 'Vilken profil ger styvhet med minst material?' },
        { label: '4. Beräkna', text: 'Kontrollera spänning och deformation.' },
        { label: '5. Verifiera', text: 'Provbelasta prototyp och jämför.' },
      ],
      note: 'Beräkna och prova. Beräkningen ger riktning, provet ger besked.',
    },
    example: {
      title: 'Genomfört exempel: hylla i en verkstad',
      steps: [
        { label: '1. Lasten', text: 'Hyllan ska bära 80 kg jämnt fördelat.' },
        { label: '2. Materialet', text: 'Stålprofiler väljs för styvhet och hållbarhet.' },
        { label: '3. Formen', text: 'En låg profil med hög livhöjd ger bättre styvhet.' },
        { label: '4. Beräkningen', text: 'Nedböjningen kontrolleras mot tillåtet värde.' },
        { label: '5. Verifieringen', text: 'Hyllan provbelastas med 120 kg utan bestående deformation.' },
      ],
    },
    misconceptions: [
      { myth: 'Tjockare material är alltid starkare.', correction: 'Formen påverkar styvheten mer än tjockleken.' },
      { myth: 'Säkerhetsfaktor är slöseri.', correction: 'Den täcker osäkerhet i laster, material och tillverkning.' },
      { myth: 'Statisk och dynamisk last kan behandlas lika.', correction: 'Upprepad last ger utmattning som kräver annan dimensionering.' },
      { myth: 'Fogar är lika starka som materialet.', correction: 'Fogar är ofta den svagaste punkten och kräver extra marginal.' },
    ],
    exam: [
      'Kunna beskriva fyra typer av belastning.',
      'Kunna förklara vad utmattning innebär.',
      'Kunna jämföra två material för samma uppgift.',
      'Kunna förklara varför formen påverkar styvheten.',
      'Kunna beskriva hur dimensionering går till.',
      'Kunna motivera provbelastning av en prototyp.',
    ],
    inquiry: 'Dimensionera en enkel konstruktion och verifiera med provbelastning.',
    assessment:
      'Du visar att du kan området när du kan välja material och form och motivera dimensioneringen.',
  },

  'projekt-och-arbetsprocess': {
    title: 'Projekt och arbetsprocess',
    summary:
      'Kapitlet behandlar hur tekniska projekt planeras och genomförs, hur krav hanteras och hur arbete dokumenteras.',
    concepts: ['projekt', 'kravspecifikation', 'tidplan', 'avgränsning', 'dokumentation'],
    intro: [
      'Tekniskt arbete sker oftast i projekt med mål, tid och resurser.',
      'Kapitlet behandlar planering, kravhantering och dokumentation.',
    ],
    parts: [
      {
        heading: '1. Krav',
        paragraphs: [
          'En kravspecifikation anger vad lösningen ska klara, inte hur den ska byggas.',
          'Krav ska vara mätbara så att de går att verifiera.',
          'Krav och önskemål ska skiljas åt när resurserna är begränsade.',
        ],
      },
      {
        heading: '2. Planering',
        paragraphs: [
          'Projektet delas in i faser med milstolpar.',
          'Tidplanen visar beroenden mellan aktiviteter.',
          'Risker identifieras tidigt och hanteras med åtgärder.',
        ],
      },
      {
        heading: '3. Genomförande',
        paragraphs: [
          'Arbetet fördelas med tydligt ansvar per aktivitet.',
          'Löpande avstämning upptäcker avvikelser i tid.',
          'Ändringar i krav ska hanteras formellt.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Ritningar, beräkningar och testresultat ska sparas.',
          'Dokumentationen gör det möjligt att underhålla och vidareutveckla lösningen.',
          'Överlämning kräver att mottagaren kan förstå och använda materialet.',
        ],
      },
    ],
    model: {
      title: 'Modell: projektets gång',
      formula: 'krav + plan + genomförande + verifiering',
      symbols: [
        { symbol: 'kravspecifikation', meaning: 'dokument som anger vad lösningen ska klara' },
        { symbol: 'milstolpe', meaning: 'kontrollpunkt i tidplanen' },
        { symbol: 'verifiering', meaning: 'kontroll att kraven är uppfyllda' },
      ],
      note: 'Krav som inte går att mäta går inte att verifiera. Då vet ingen om projektet lyckats.',
    },
    process: {
      title: 'Planera ett tekniskt projekt',
      steps: [
        { label: '1. Formulera målet', text: 'Vad ska lösningen åstadkomma?' },
        { label: '2. Skriv krav', text: 'Mätbara krav och tydliga avgränsningar.' },
        { label: '3. Dela upp arbetet', text: 'Aktiviteter, ansvar och beroenden.' },
        { label: '4. Hantera risker', text: 'Vad kan försena eller fälla projektet?' },
        { label: '5. Verifiera', text: 'Pröva lösningen mot kraven och dokumentera.' },
      ],
      note: 'Pröva det osäkra först. Det som kan fälla projektet ska inte ligga sist i tidplanen.',
    },
    example: {
      title: 'Genomfört exempel: automatiserad sortering',
      steps: [
        { label: '1. Målet', text: 'Sortera 400 delar per timme med färre fel.' },
        { label: '2. Kraven', text: 'Kapacitet, felmarginal och drifttid anges mätbart.' },
        { label: '3. Uppdelningen', text: 'Mekanik, styrning och test som separata aktiviteter.' },
        { label: '4. Risken', text: 'Gripdonets tillförlitlighet prövas tidigt.' },
        { label: '5. Verifieringen', text: 'Provkörning visar 420 delar per timme och godkänd felmarginal.' },
      ],
    },
    misconceptions: [
      { myth: 'En projektplan behöver inte ändras.', correction: 'Planen uppdateras när förutsättningarna ändras.' },
      { myth: 'Krav kan vara ungefärliga.', correction: 'Krav ska vara mätbara för att kunna verifieras.' },
      { myth: 'Dokumentation kan skrivas efter projektet.', correction: 'Den skrivs löpande, annars går information förlorad.' },
      { myth: 'Riskhantering är onödig i små projekt.', correction: 'Även små projekt kan försenas av en enda ohanterad risk.' },
    ],
    exam: [
      'Kunna skriva ett mätbart krav.',
      'Kunna skilja på krav och önskemål.',
      'Kunna beskriva hur en tidplan byggs upp.',
      'Kunna identifiera risker i ett projekt.',
      'Kunna beskriva hur ändringar hanteras.',
      'Kunna motivera varför verifiering krävs.',
    ],
    inquiry: 'Skriv en kravspecifikation för en enkel teknisk lösning med mätbara krav.',
    assessment:
      'Du visar att du kan området när du kan planera ett projekt med mätbara krav och verifiera resultatet.',
  },
};

export const teknik2 = {
  'produktutveckling': {
    title: 'Produktutveckling',
    summary:
      'Kapitlet behandlar produktutvecklingens faser, idégenerering, användarbehov och hur prototyper används för att pröva lösningar.',
    concepts: ['produktutveckling', 'behov', 'prototyp', 'krav', 'iteration'],
    intro: [
      'Produktutveckling handlar om att gå från behov till en lösning som fungerar och kan tillverkas.',
      'Kapitlet behandlar processen och hur prototyper används.',
    ],
    parts: [
      {
        heading: '1. Behov och problem',
        paragraphs: [
          'Utgångspunkten är ett behov som är tillräckligt stort för att motivera utveckling.',
          'Behovet ska undersökas hos användare, inte antas.',
          'Problemformuleringen styr vilka lösningar som är relevanta.',
        ],
      },
      {
        heading: '2. Idéer och urval',
        paragraphs: [
          'Flera idéer tas fram innan en väljs, eftersom den första sällan är bäst.',
          'Idéer värderas mot krav, genomförbarhet och kostnad.',
          'Tidiga prototyper kan vara enkla skisser eller modeller.',
        ],
      },
      {
        heading: '3. Prototyper',
        paragraphs: [
          'En prototyp gör det möjligt att pröva funktion innan tillverkning.',
          'Enkla prototyper är billigare att ändra än färdig konstruktion.',
          'Testresultat styr nästa version.',
        ],
      },
      {
        heading: '4. Iteration',
        paragraphs: [
          'Utveckling sker i varv där varje version förbättras.',
          'Krav kan behöva justeras när tester visar nya förutsättningar.',
          'Dokumentation av varje varv gör det möjligt att lära av tidigare beslut.',
        ],
      },
    ],
    model: {
      title: 'Modell: utvecklingsvarvet',
      formula: 'behov → idé → prototyp → test → förbättring',
      symbols: [
        { symbol: 'prototyp', meaning: 'förenklad modell för att pröva en lösning' },
        { symbol: 'iteration', meaning: 'upprepning där varje varv förbättrar lösningen' },
        { symbol: 'användarbehov', meaning: 'det problem lösningen ska lösa för användaren' },
      ],
      note: 'En prototyp som inte testas ger ingen kunskap. Testet är poängen med prototypen.',
    },
    process: {
      title: 'Utveckla en produkt',
      steps: [
        { label: '1. Undersök behovet', text: 'Vilket problem ska lösas och för vem?' },
        { label: '2. Ta fram idéer', text: 'Flera förslag innan urval.' },
        { label: '3. Bygg prototyp', text: 'Enkel modell som prövar det viktigaste.' },
        { label: '4. Testa', text: 'Låt användare prova och notera problem.' },
        { label: '5. Förbättra', text: 'Justera och bygg nästa version.' },
      ],
      note: 'Pröva det mest osäkra först. Det är där prototypen ger mest kunskap.',
    },
    example: {
      title: 'Genomfört exempel: fäste för cykellampa',
      steps: [
        { label: '1. Behovet', text: 'Lampan lossnar på ojämn väg.' },
        { label: '2. Idéerna', text: 'Gummiband, skruvfäste och snabbfäste jämförs.' },
        { label: '3. Prototypen', text: 'Snabbfästet skrivs ut i plast och monteras.' },
        { label: '4. Testet', text: 'Fästet håller men vibrerar vid hög fart.' },
        { label: '5. Förbättringen', text: 'En gummibussning läggs till i nästa version.' },
      ],
    },
    misconceptions: [
      { myth: 'Den första idén är oftast bäst.', correction: 'Flera idéer ger bättre underlag för urval.' },
      { myth: 'Prototyper ska se ut som färdiga produkter.', correction: 'Enkla prototyper prövar funktion snabbare och billigare.' },
      { myth: 'Krav ska aldrig ändras.', correction: 'Krav justeras när tester visar nya förutsättningar.' },
      { myth: 'Testning sker först när produkten är klar.', correction: 'Test sker i varje varv av utvecklingen.' },
    ],
    exam: [
      'Kunna beskriva produktutvecklingens faser.',
      'Kunna förklara varför flera idéer tas fram.',
      'Kunna beskriva hur en prototyp används.',
      'Kunna förklara vad iteration innebär.',
      'Kunna ge exempel på hur testresultat styr utvecklingen.',
      'Kunna motivera varför behovet undersöks hos användare.',
    ],
    inquiry: 'Utveckla en enkel produkt genom två varv med prototyp och test.',
    assessment:
      'Du visar att du kan området när du kan driva en produkt från behov till testad prototyp.',
  },

  'cad-och-teknisk-dokumentation': {
    title: 'CAD och teknisk dokumentation',
    summary:
      'Kapitlet behandlar hur CAD används för att modellera och dokumentera konstruktioner samt hur tekniska ritningar läses och tas fram.',
    concepts: ['CAD', 'modell', 'vy', 'måttsättning', 'sammanställning'],
    intro: [
      'CAD används för att bygga modeller, ta fram ritningar och pröva konstruktioner digitalt.',
      'Kapitlet behandlar modellering och teknisk dokumentation.',
    ],
    parts: [
      {
        heading: '1. Modellering',
        paragraphs: [
          'En 3D-modell byggs upp av skisser, solider och operationer.',
          'Parametrar gör det möjligt att ändra mått och behålla konstruktionens logik.',
          'Modellen ska byggas så att den går att ändra utan att gå sönder.',
        ],
      },
      {
        heading: '2. Ritningar',
        paragraphs: [
          'Ritningen visar vyer, snitt och mått som behövs för tillverkning.',
          'Måttsättning ska vara tydlig och utan dubbelbestämning.',
          'Standarder för symboler och linjetyper ska följas.',
        ],
      },
      {
        heading: '3. Sammanställning',
        paragraphs: [
          'En sammanställning visar hur delar sätts ihop och vilka delar som ingår.',
          'Stycklista och artikelnummer gör det möjligt att beställa och montera rätt.',
          'Toleranser anger vilka avvikelser som är tillåtna.',
        ],
      },
      {
        heading: '4. Nytta i projektet',
        paragraphs: [
          'Modellen kan användas för att upptäcka kollisioner innan tillverkning.',
          'Beräkningar och simuleringar kan göras direkt på modellen.',
          'Digital dokumentation gör ändringar spårbara.',
        ],
      },
    ],
    model: {
      title: 'Modell: från modell till ritning',
      formula: '3D-modell + vyer + mått + toleranser = tillverkningsunderlag',
      symbols: [
        { symbol: 'parameter', meaning: 'styrbart mått som bygger modellen' },
        { symbol: 'vy', meaning: 'projektion av modellen från en bestämd riktning' },
        { symbol: 'tolerans', meaning: 'tillåten avvikelse från angivet mått' },
      ],
      note: 'En ritning utan toleranser går inte att tillverka entydigt.',
    },
    process: {
      title: 'Ta fram en ritning från en modell',
      steps: [
        { label: '1. Bygg modellen', text: 'Med parametrar som gör den ändringsbar.' },
        { label: '2. Välj vyer', text: 'Vilka vyer behövs för att visa formen?' },
        { label: '3. Måttsätt', text: 'Endast de mått som behövs för tillverkning.' },
        { label: '4. Ange toleranser', text: 'Vilka avvikelser är acceptabla?' },
        { label: '5. Kontrollera', text: 'Är ritningen entydig och komplett?' },
      ],
      note: 'Låt någon annan läsa ritningen. Om de frågar efter mått saknas information.',
    },
    example: {
      title: 'Genomfört exempel: fästplatta',
      steps: [
        { label: '1. Modellen', text: 'Plattan byggs med styrda mått och hål som parametrar.' },
        { label: '2. Vyerna', text: 'Planvy och två sidovyer räcker för att visa formen.' },
        { label: '3. Måttsättningen', text: 'Hålens läge anges från en gemensam referens.' },
        { label: '4. Toleranserna', text: 'Håldiameter och avstånd ges toleranser.' },
        { label: '5. Kontrollen', text: 'En kollega granskar ritningen mot modellen.' },
      ],
    },
    misconceptions: [
      { myth: 'Fler mått gör ritningen tydligare.', correction: 'Dubbelbestämda mått skapar motsägelser.' },
      { myth: 'En CAD-modell behöver inte vara ändringsbar.', correction: 'Parametrar gör ändringar snabba och säkra.' },
      { myth: 'Toleranser kan utelämnas om tillverkningen är noggrann.', correction: 'Utan toleranser finns ingen entydig kravnivå.' },
      { myth: 'Ritningen är bara för tillverkning.', correction: 'Den används även för kontroll, montering och underhåll.' },
    ],
    exam: [
      'Kunna beskriva hur en 3D-modell byggs upp.',
      'Kunna förklara varför parametrar används.',
      'Kunna ange vilka vyer en ritning behöver.',
      'Kunna förklara måttsättning utan dubbelbestämning.',
      'Kunna redogöra för toleransers betydelse.',
      'Kunna motivera varför ritningen ska granskas av någon annan.',
    ],
    inquiry: 'Modellera en enkel detalj och ta fram en ritning med vyer, mått och toleranser.',
    assessment:
      'Du visar att du kan området när du kan ta fram ett entydigt tillverkningsunderlag i CAD.',
  },

  'hallbar-teknisk-utveckling': {
    title: 'Hållbar teknisk utveckling',
    summary:
      'Kapitlet behandlar hur tekniska lösningar kan utformas för minskad resursanvändning, längre livslängd och återvinning.',
    concepts: ['resurseffektivitet', 'livslängd', 'materialval', 'återvinning', 'energianvändning'],
    intro: [
      'Tekniska lösningar står för en stor del av samhällets resursanvändning.',
      'Kapitlet behandlar hur hållbarhet kan byggas in i konstruktion och tillverkning.',
    ],
    parts: [
      {
        heading: '1. Resurseffektivitet',
        paragraphs: [
          'Minskad materialmängd och energi per funktion sänker påverkan.',
          'Lättare konstruktioner kan minska energibehovet i användning.',
          'Optimering ska inte ske på bekostnad av livslängd.',
        ],
      },
      {
        heading: '2. Livslängd',
        paragraphs: [
          'Lång livslängd är ofta det mest effektiva miljövalet.',
          'Modulär design gör det möjligt att byta delar i stället för hela produkten.',
          'Reparerbarhet kräver åtkomst till reservdelar och dokumentation.',
        ],
      },
      {
        heading: '3. Material',
        paragraphs: [
          'Återvunnet material minskar behovet av ny råvara.',
          'Blandade material är svåra att separera och återvinna.',
          'Materialval ska vägas mot funktion och livslängd.',
        ],
      },
      {
        heading: '4. Användning',
        paragraphs: [
          'Energianvändningen under drift är ofta större än tillverkningens.',
          'Styrning och automatik kan minska onödig energianvändning.',
          'Användarens beteende påverkar resultatet av tekniska val.',
        ],
      },
    ],
    model: {
      title: 'Modell: hållbar konstruktion',
      formula: 'mindre material + längre liv + reparerbarhet + återvinning',
      symbols: [
        { symbol: 'resurseffektivitet', meaning: 'nytta per använd resurs' },
        { symbol: 'modularitet', meaning: 'uppbyggnad i utbytbara delar' },
        { symbol: 'livscykel', meaning: 'påverkan från råvara till avfall' },
      ],
      note: 'Hållbarhet avgörs av hela livscykeln, inte av en enskild egenskap.',
    },
    process: {
      title: 'Bedöm en lösnings hållbarhet',
      steps: [
        { label: '1. Kartlägg material', text: 'Vilka material och hur mycket används?' },
        { label: '2. Bedöm livslängd', text: 'Hur länge håller den och kan den repareras?' },
        { label: '3. Beräkna användning', text: 'Hur mycket energi går åt under drift?' },
        { label: '4. Bedöm slutet', text: 'Kan den demonteras och återvinnas?' },
        { label: '5. Jämför alternativ', text: 'Vilken lösning ger minst påverkan per nytta?' },
      ],
      note: 'Jämför per funktion, inte per produkt. Nyttan är det som ska levereras.',
    },
    example: {
      title: 'Genomfört exempel: byte av pump',
      steps: [
        { label: '1. Materialet', text: 'Den nya pumpen är mindre och använder mindre metall.' },
        { label: '2. Livslängden', text: 'Tätningar kan bytas och motorn är utbytbar.' },
        { label: '3. Användningen', text: 'Varvtalsstyrning sänker energibehovet med 30 procent.' },
        { label: '4. Slutet', text: 'Pumpen kan demonteras och metallen återvinnas.' },
        { label: '5. Jämförelsen', text: 'Högre inköpspris men kortare återbetalningstid genom energibesparing.' },
      ],
    },
    misconceptions: [
      { myth: 'Hållbara produkter är alltid dyrare.', correction: 'Lägre driftkostnad kan ge lägre totalkostnad.' },
      { myth: 'Återvinning är viktigare än livslängd.', correction: 'Lång livslängd minskar resursanvändningen mer än återvinning av kortlivade produkter.' },
      { myth: 'Energianvändning under drift är försumbar.', correction: 'För många produkter är driftfasen den största delen.' },
      { myth: 'Materialval avgör hållbarheten ensamt.', correction: 'Livslängd, reparation och användning väger minst lika tungt.' },
    ],
    exam: [
      'Kunna förklara vad resurseffektivitet innebär.',
      'Kunna beskriva hur livslängd påverkar miljöpåverkan.',
      'Kunna ge exempel på modulär design.',
      'Kunna förklara varför blandade material är svåra att återvinna.',
      'Kunna bedöma energianvändningen i drift.',
      'Kunna motivera en lösning utifrån livscykelperspektiv.',
    ],
    inquiry: 'Jämför två tekniska lösningar för samma funktion ur livscykelperspektiv.',
    assessment:
      'Du visar att du kan området när du kan bedöma en teknisk lösning utifrån resurser, livslängd och återvinning.',
  },
};
