// Psykologi – nivå 1 och 2 (Gy25).
//
// Nivå 1: psykologins perspektiv, hjärnan och perceptionen, inlärning och minne,
// samt personlighet och socialpsykologi.
// Nivå 2: fördjupning i forskningsmetod, psykisk ohälsa och tillämpad psykologi.

export const psykologi1 = {
  'psykologins-perspektiv': {
    title: 'Psykologins perspektiv',
    summary:
      'Kapitlet behandlar psykologins framväxt, de viktigaste perspektiven, skillnaden mellan vetenskap och vardagskunskap samt forskningsetik.',
    concepts: ['behaviorism', 'psykoanalys', 'kognitivism', 'humanism', 'biologiskt perspektiv'],
    intro: [
      'Psykologi är läran om beteende och mentala processer. Ämnet växte fram ur filosofin men blev en empirisk vetenskap genom att börja mäta det som tidigare bara beskrevs.',
      'Kapitlet jämför de perspektiv som format ämnet och visar varför samma fenomen kan förklaras på olika sätt.',
    ],
    parts: [
      {
        heading: '1. Ämnets framväxt',
        paragraphs: [
          'Wilhelm Wundt öppnade 1879 ett laboratorium i Leipzig och räknas som psykologins grundare. Han studerade medvetandet genom systematisk själviakttagelse.',
          'Sigmund Freud utvecklade psykoanalysen kring sekelskiftet 1900 och menade att omedvetna konflikter styr beteende. Teorin har svagt empiriskt stöd men stort kulturellt inflytande.',
          'Behaviorismen, med John B. Watson och B.F. Skinner, avvisade studier av det inre och koncentrerade sig på observerbart beteende och inlärning.',
          'Kognitivismen tog från 1950-talet tillbaka intresset för tänkande, minne och perception, nu med kontrollerade experiment som metod.',
        ],
      },
      {
        heading: '2. De fem perspektiven',
        paragraphs: [
          'Det biologiska perspektivet förklarar beteende med hjärna, gener och hormoner. Det är starkt i förklaringar av sömn, stress och psykisk sjukdom.',
          'Det kognitiva perspektivet studerar hur information bearbetas: uppmärksamhet, minne, problemlösning och beslutsfattande.',
          'Det behavioristiska perspektivet förklarar beteende med belöning, bestraffning och associationer, och ligger bakom många behandlingsmetoder.',
          'Det psykoanalytiska och det humanistiska perspektivet betonar inre konflikter respektive människans strävan efter mening och självförverkligande.',
          'Moderna psykologer är sällan trogna ett perspektiv. De väljer förklaring utifrån frågan, vilket kallas eklektisk hållning.',
        ],
      },
      {
        heading: '3. Vetenskap och vardagskunskap',
        paragraphs: [
          'Vardagskunskap bygger på erfarenhet och är ofta användbar men systematiskt snedvriden: vi minns det som bekräftar det vi redan tror.',
          'Vetenskaplig psykologi kräver operationalisering: begrepp som intelligens eller aggression måste definieras så att de kan mätas.',
          'Replikationskrisen har visat att många kända resultat var svagare än vad som först rapporterades. Det har lett till krav på större urval och öppna data.',
          'En studie kan vara välgjord men ändå begränsad till en grupp, en kultur eller en ålder. Generalisering kräver belägg, inte antaganden.',
        ],
      },
      {
        heading: '4. Forskningsetik',
        paragraphs: [
          'Forskning på människor kräver informerat samtycke, rätt att avbryta och skydd av personuppgifter.',
          'Etikprövning granskar risker i förhållande till nytta. Studier som kan skada deltagarna fysiskt eller psykiskt måste ha starka skäl.',
          'Milgrams lydnadsstudie 1961 är ett klassiskt exempel på etiskt problematisk forskning. Deltagarna trodde att de gav livsfarliga elstötar.',
          'Resultaten påverkade förståelsen av lydnad, men studien skulle inte godkännas i dag. Det visar att kunskap och metodetik måste vägas samtidigt.',
        ],
      },
    ],
    model: {
      title: 'Modell: perspektiv på ett beteende',
      formula: 'biologi + kognition + inlärning + socialt sammanhang ⇒ beteende',
      symbols: [
        { symbol: 'operationalisering', meaning: 'att göra ett begrepp mätbart' },
        { symbol: 'replikation', meaning: 'att en studie kan upprepas med samma resultat' },
        { symbol: 'informerat samtycke', meaning: 'deltagaren förstår och godkänner sitt deltagande' },
      ],
      note: 'Ett beteende har sällan en enda orsak. Perspektiven konkurrerar mindre än de kompletterar varandra.',
    },
    process: {
      title: 'Analysera ett beteende med flera perspektiv',
      steps: [
        { label: '1. Beskriv beteendet', text: 'Vad görs, i vilken situation och av vem?' },
        { label: '2. Biologisk förklaring', text: 'Vilken roll kan gener, hjärna och hormoner spela?' },
        { label: '3. Kognitiv förklaring', text: 'Hur tolkas situationen, och vilka minnen aktiveras?' },
        { label: '4. Inlärning och socialt', text: 'Vilka belöningar och vilka normer finns i sammanhanget?' },
        { label: '5. Väg samman', text: 'Vilken förklaring bär mest vikt i just detta fall?' },
      ],
      note: 'En förklaring som bara hänvisar till personlighet missar situationen. En som bara hänvisar till situationen missar individen.',
    },
    example: {
      title: 'Genomfört exempel: en elev som inte räcker upp handen',
      steps: [
        { label: '1. Beteendet', text: 'Eleven är tyst på lektionerna trots att hon kan svaren.' },
        { label: '2. Biologiskt', text: 'Hög arousal i sociala situationer kan ge hjärtklappning och handlingsförlamning.' },
        { label: '3. Kognitivt', text: 'Hon förväntar sig att svara fel och tolkar tystnaden som tryggare.' },
        { label: '4. Socialt', text: 'Kamratgruppens normer belönar att inte sticka ut.' },
        { label: '5. Sammanvägning', text: 'Rädsla, förväntan och gruppnormer samverkar; åtgärden måste riktas mot flera.' },
      ],
    },
    misconceptions: [
      { myth: 'Psykologi handlar om att läsa tankar.', correction: 'Psykologi studerar beteende och mentala processer med systematiska metoder, inte tankeläsning.' },
      { myth: 'Freuds teori är grunden för all modern psykologi.', correction: 'Psykoanalysen har haft stort kulturellt inflytande men begränsat empiriskt stöd.' },
      { myth: 'Ett perspektiv är det rätta.', correction: 'Olika perspektiv förklarar olika aspekter. Valet styrs av frågan.' },
      { myth: 'Ett publicerat resultat är alltid tillförlitligt.', correction: 'Replikationskrisen visar att enskilda studier ofta överskattar effekter. Upprepning krävs.' },
    ],
    exam: [
      'Kunna redogöra för psykologins framväxt och grundare.',
      'Kunna jämföra de fem perspektiven.',
      'Kunna förklara vad operationalisering innebär.',
      'Kunna diskutera replikationskrisen.',
      'Kunna redogöra för kraven på informerat samtycke.',
      'Kunna analysera ett beteende med flera perspektiv.',
    ],
    inquiry: 'Välj ett vardagligt beteende och förklara det med minst tre perspektiv, med belägg för varje.',
    assessment:
      'Du visar att du kan området när du kan välja perspektiv efter fråga och motivera varför en förklaring väger tyngst.',
  },

  'hjarnan-och-perception': {
    title: 'Hjärnan, perceptionen och medvetandet',
    summary:
      'Kapitlet behandlar nervsystemets uppbyggnad, hur perception fungerar, sömnens betydelse och vad medvetande och uppmärksamhet innebär psykologiskt.',
    concepts: ['neuron', 'synaps', 'perception', 'sömncykel', 'uppmärksamhet'],
    intro: [
      'Allt psykologiskt har en biologisk grund, men biologi förklarar inte allt. Hjärnan tolkar signaler och skapar en bild av världen som aldrig är en direkt avbildning.',
      'Kapitlet följer vägen från sinnesorgan till upplevelse och undersöker vad som händer när uppmärksamheten eller sömnen sviker.',
    ],
    parts: [
      {
        heading: '1. Nervsystemet',
        paragraphs: [
          'Neuronet är nervsystemets byggsten. Signaler färdas som elektriska impulser längs axonet och överförs kemiskt över synapsen med hjälp av signalsubstanser.',
          'Hjärnan delas in i storhjärna, lillhjärna och hjärnstam. Storhjärnans bark styr språk, planering och medveten bearbetning.',
          'Amygdala är central för rädsla, hippocampus för minnesbildning och prefrontala cortex för impulskontroll och planering.',
          'Neuroplasticitet innebär att hjärnan förändras genom erfarenhet. Inlärning ändrar kopplingar, och skador kan delvis kompenseras.',
        ],
      },
      {
        heading: '2. Perception',
        paragraphs: [
          'Perception är tolkningen av sinnesintryck. Sensation är själva registreringen, perception är den meningsfulla bilden.',
          'Hjärnan använder erfarenhet och förväntan för att fylla i luckor. Det gör perceptionen snabb men också benägen att göra fel.',
          'Illusioner visar att perception inte är en kopia av verkligheten. Müller-Lyers illusion uppstår för att hjärnan tolkar djup i en platt bild.',
          'Perceptuell anpassning innebär att vi vänjer oss vid bestående intryck, till exempel en lukt eller ett ljud, och slutar lägga märke till dem.',
        ],
      },
      {
        heading: '3. Sömn och dygnsrytm',
        paragraphs: [
          'Sömn består av cykler med lätt sömn, djup sömn och REM-sömn. Djup sömn är viktig för återhämtning, REM-sömn för minneskonsolidering.',
          'Dygnsrytmen styrs av hypothalamus och påverkas av ljus. Skärmljus sent på kvällen förskjuter rytmen och försvårar insomning.',
          'Sömnbrist försämrar uppmärksamhet, inlärning och humör. Effekten är jämförbar med alkoholpåverkan vid längre vakenhet.',
          'Sömnbehov varierar mellan individer, men unga behöver mer än vuxna. Att sova ut på helgen kompenserar bara delvis.',
        ],
      },
      {
        heading: '4. Uppmärksamhet och medvetande',
        paragraphs: [
          'Uppmärksamheten är selektiv: vi kan bara bearbeta en bråkdel av all information. Det som väljs ut prioriteras och resten filtreras bort.',
          'Cocktailpartyfenomenet innebär att vi kan uppfatta vårt eget namn i ett samtal vi inte lyssnar på. Det visar att omedveten bearbetning pågår.',
          'Medvetande är svårdefinierat men brukar beskrivas som den subjektiva upplevelsen av att vara närvarande och kunna rikta uppmärksamhet.',
          'Multitasking är i praktiken snabb växling mellan uppgifter. Varje växling kostar tid och ökar antalet fel.',
        ],
      },
    ],
    model: {
      title: 'Modell: från intryck till upplevelse',
      formula: 'stimulus + sensation + tolkning ⇒ perception',
      symbols: [
        { symbol: 'synaps', meaning: 'kopplingen där signaler överförs mellan neuron' },
        { symbol: 'perception', meaning: 'tolkning av sinnesintryck till meningsfull bild' },
        { symbol: 'REM-sömn', meaning: 'sömnfas med drömmar och minnesbearbetning' },
      ],
      note: 'Perception är en konstruktion, inte en avbildning. Det förklarar både snabbheten och felen.',
    },
    process: {
      title: 'Analysera en perceptuell eller kognitiv fråga',
      steps: [
        { label: '1. Bestäm nivån', text: 'Gäller frågan sinnesorgan, hjärna eller upplevelse?' },
        { label: '2. Beskriv stimulit', text: 'Vad registreras, och hur påverkas det av sammanhanget?' },
        { label: '3. Förklara tolkningen', text: 'Vilka förväntningar och erfarenheter styr perceptionen?' },
        { label: '4. Sök belägg', text: 'Vilka experiment eller mätningar stöder förklaringen?' },
        { label: '5. Bedöm', text: 'Vilka begränsningar har studien, och vad kan den inte säga?' },
      ],
      note: 'Skilj på vad hjärnan registrerar och vad personen upplever. Glappet mellan dem är ofta själva poängen.',
    },
    example: {
      title: 'Genomfört exempel: mobil på natten',
      steps: [
        { label: '1. Nivån', text: 'Frågan gäller sömn och uppmärksamhet.' },
        { label: '2. Stimulit', text: 'Skärmljus och notiser sent på kvällen.' },
        { label: '3. Tolkningen', text: 'Ljuset fördröjer melatonin och notiserna skapar mental aktivering.' },
        { label: '4. Beläggen', text: 'Sömnstudier visar längre insomningstid och sämre sömnkvalitet vid kvällsanvändning.' },
        { label: '5. Bedömningen', text: 'Effekten varierar mellan individer men mönstret är stabilt; studierna mäter självrapporterad sömn.' },
      ],
    },
    misconceptions: [
      { myth: 'Vi använder bara tio procent av hjärnan.', correction: 'Hjärnan är aktiv i stort sett hela tiden. Myten saknar vetenskaplig grund.' },
      { myth: 'Perceptionen visar verkligheten som den är.', correction: 'Perception är en tolkning som bygger på förväntningar och kan vilseledas.' },
      { myth: 'Man vänjer sig vid för lite sömn.', correction: 'Upplevelsen av trötthet avtar, men prestationen fortsätter att försämras.' },
      { myth: 'Multitasking är effektivt för unga.', correction: 'Snabb växling kostar tid och noggrannhet oavsett ålder.' },
    ],
    exam: [
      'Kunna beskriva hur en nervsignal överförs.',
      'Kunna redogöra för hjärnans viktigaste delar och funktioner.',
      'Kunna förklara skillnaden mellan sensation och perception.',
      'Kunna beskriva sömnens faser och deras funktioner.',
      'Kunna förklara vad selektiv uppmärksamhet innebär.',
      'Kunna diskutera vad forskning säger om skärmbruk och sömn.',
    ],
    inquiry: 'Genomför en veckas sömndagbok och analysera sambandet mellan sömn, skärmbruk och upplevd koncentration.',
    assessment:
      'Du visar att du kan området när du kan förklara perception som tolkning och koppla sömn och uppmärksamhet till belagda effekter.',
  },

  'inlarning-och-minne': {
    title: 'Inlärning, minne och tänkande',
    summary:
      'Kapitlet behandlar klassisk och operant betingning, minnets system, glömskans orsaker samt hur tänkande och beslutsfattande påverkas av vanliga tankefel.',
    concepts: ['betingning', 'arbetsminne', 'långtidsminne', 'framplockning', 'tankefel'],
    intro: [
      'Inlärning är en relativt bestående förändring av beteende eller kunskap till följd av erfarenhet. Minnet är det system som gör förändringen möjlig att använda senare.',
      'Kapitlet går från enkla associationer till komplex problemlösning och visar varför studieteknik byggd på forskning fungerar bättre än upprepad läsning.',
    ],
    parts: [
      {
        heading: '1. Klassisk och operant betingning',
        paragraphs: [
          'Klassisk betingning upptäcktes av Pavlov: en neutral stimulus som upprepas tillsammans med en obetingad stimulus börjar framkalla samma respons.',
          'Operant betingning, beskriven av Skinner, innebär att beteenden formas av sina konsekvenser. Förstärkning ökar beteendet, bestraffning minskar det.',
          'Förstärkning kan vara positiv, när något tillförs, eller negativ, när något obehagligt tas bort. Båda ökar beteendet.',
          'Omedelbar belöning är starkare än fördröjd. Det förklarar varför långsiktiga mål har svårt att konkurrera med kortsiktiga nöjen.',
        ],
      },
      {
        heading: '2. Minnets system',
        paragraphs: [
          'Arbetsminnet håller en liten mängd information aktiv under några sekunder. Kapaciteten är begränsad till ungefär fyra enheter.',
          'Långtidsminnet delas in i explicit minne, som fakta och händelser, och implicit minne, som färdigheter och vanor.',
          'Information lagras genom att kopplas till befintlig kunskap. Isolerade fakta glöms snabbt; fakta i ett sammanhang blir kvar.',
          'Sömn konsoliderar minnen. Det som lärs in före sömn håller bättre än det som lärs in när dagen fortsätter med nya intryck.',
        ],
      },
      {
        heading: '3. Glömska och studieteknik',
        paragraphs: [
          'Ebbinghaus visade att glömskan är snabbast direkt efter inlärning. Upprepning utspritt över tid motverkar kurvan bättre än massläsning.',
          'Framplockning, att försöka minnas utan att titta, ger starkare minnen än omläsning. Det kallas testingseffekten.',
          'Interfoliering innebär att blanda olika typer av uppgifter. Det känns svårare men ger bättre långsiktig inlärning.',
          'Glömska beror ofta på bristande framplockning snarare än att minnet raderats. Ledtrådar och sammanhang kan göra kunskapen tillgänglig igen.',
        ],
      },
      {
        heading: '4. Tänkande och tankefel',
        paragraphs: [
          'Tänkande innefattar problemlösning, begreppsbildning och beslutsfattande. Vi använder tumregler, heuristiker, för att spara tid.',
          'Tillgänglighetsheuristiken innebär att vi bedömer sannolikhet efter hur lätt exempel kommer för oss. Därför överskattar vi dramatiska risker.',
          'Bekräftelsebias gör att vi söker information som stöder det vi redan tror och ignorerar det som talar emot.',
          'Inramning påverkar val: samma utfall beskrivet som en förlust eller som en vinst leder ofta till olika beslut.',
        ],
      },
    ],
    model: {
      title: 'Modell: inlärning som fungerar',
      formula: 'spridning + framplockning + sömn ⇒ varaktig kunskap',
      symbols: [
        { symbol: 'förstärkning', meaning: 'konsekvens som ökar sannolikheten för ett beteende' },
        { symbol: 'framplockning', meaning: 'att aktivt försöka minnas utan stöd' },
        { symbol: 'heuristik', meaning: 'tumregel för snabba bedömningar' },
      ],
      note: 'Studieteknik som känns lätt ger ofta sämre resultat. Ansträngningen är en del av inlärningen.',
    },
    process: {
      title: 'Lägg upp en studieplan med stöd i forskning',
      steps: [
        { label: '1. Dela upp', text: 'Fördela materialet över flera tillfällen i stället för ett.' },
        { label: '2. Testa dig', text: 'Skriv ned eller förklara utan att titta i boken.' },
        { label: '3. Blanda', text: 'Växla mellan begrepp, uppgiftstyper och ämnen.' },
        { label: '4. Koppla', text: 'Sätt fakta i sammanhang och förklara med egna ord.' },
        { label: '5. Sov', text: 'Lägg repetitionen före sömn och undvik nya intryck direkt efter.' },
      ],
      note: 'Omläsning känns bekväm eftersom texten blir igenkänd. Igenkänning är inte samma sak som kunskap.',
    },
    example: {
      title: 'Genomfört exempel: inför ett prov i psykologi',
      steps: [
        { label: '1. Uppdelning', text: 'Fyra pass på 25 minuter under en vecka i stället för tre timmar kvällen före.' },
        { label: '2. Testning', text: 'Varje pass avslutas med att förklara begreppen på papper utan stöd.' },
        { label: '3. Blandning', text: 'Passen varvar perspektiv, minne och tankefel.' },
        { label: '4. Koppling', text: 'Varje begrepp knyts till ett eget exempel från vardagen.' },
        { label: '5. Sömn', text: 'Sista repetitionen sker före läggdags; resultatet blir bättre än vid massläsning.' },
      ],
    },
    misconceptions: [
      { myth: 'Omläsning är den effektivaste studietekniken.', correction: 'Framplockning och spridd repetition ger starkare och mer varaktiga minnen.' },
      { myth: 'Negativ förstärkning är samma sak som bestraffning.', correction: 'Negativ förstärkning tar bort något obehagligt och ökar beteendet. Bestraffning minskar det.' },
      { myth: 'Glömska betyder att minnet raderats.', correction: 'Ofta saknas ledtrådar. Rätt sammanhang kan göra kunskapen tillgänglig igen.' },
      { myth: 'Våra beslut bygger på rationella överväganden.', correction: 'Heuristiker och bias påverkar oss systematiskt, även när vi är medvetna om dem.' },
    ],
    exam: [
      'Kunna förklara klassisk betingning med ett exempel.',
      'Kunna skilja på positiv och negativ förstärkning.',
      'Kunna beskriva arbetsminnets begränsningar.',
      'Kunna förklara testingseffekten och interfoliering.',
      'Kunna redogöra för tre vanliga tankefel.',
      'Kunna motivera en studieplan med belägg från minnesforskning.',
    ],
    inquiry: 'Jämför två studietekniker under tre veckor och mät resultatet med egna tester.',
    assessment:
      'Du visar att du kan området när du kan förklara inlärning och minne som system och motivera studieteknik utifrån forskning.',
  },

  'personlighet-och-socialpsykologi': {
    title: 'Personlighet och socialpsykologi',
    summary:
      'Kapitlet behandlar personlighetsteorier och femfaktormodellen, hur grupper påverkar individer, attityder och fördomar samt vad psykologi säger om konflikter.',
    concepts: ['personlighet', 'femfaktormodellen', 'konformitet', 'fördom', 'attribution'],
    intro: [
      'Personlighetspsykologin frågar hur människor skiljer sig åt stabilt över tid. Socialpsykologin frågar hur situationen och gruppen formar beteendet.',
      'Kapitlet visar att båda behövs: en personlighet förklarar skillnader, en situation förklarar förändringar.',
    ],
    parts: [
      {
        heading: '1. Personlighet',
        paragraphs: [
          'Personlighet beskrivs som relativt stabila mönster av tänkande, känslor och beteende. Den mäts med självskattningsformulär och observationer.',
          'Femfaktormodellen beskriver personlighet utifrån öppenhet, samvetsgrannhet, extraversion, vänlighet och neuroticism. Modellen har starkt empiriskt stöd.',
          'Faktorerna är normalfördelade: de flesta ligger i mitten, och extremvärden är ovanliga. Att vara hög på en faktor är inte bättre än att vara låg.',
          'Personligheten förändras långsamt men inte inte alls. Samvetsgrannhet ökar ofta med ålder, medan neuroticism tenderar att minska.',
        ],
      },
      {
        heading: '2. Grupptryck och konformitet',
        paragraphs: [
          'Aschs experiment visade att människor anpassar sig till en grupp som uppenbart har fel. Konformitet uppstår när vi tvivlar på vårt eget omdöme.',
          'Normativt inflytande handlar om att vilja tillhöra gruppen. Informativt inflytande handlar om att gruppen antas veta bättre.',
          'Grupptänkande innebär att en grupp strävar efter enighet på bekostnad av kritisk prövning. Det kan leda till katastrofala beslut.',
          'En enda avvikande röst minskar konformiteten kraftigt. Det gör det möjligt att motverka grupptänkande genom att utse en kritisk granskare.',
        ],
      },
      {
        heading: '3. Attityder, fördomar och attribution',
        paragraphs: [
          'En attityd består av en kognitiv, en affektiv och en beteendemässig komponent. Attityder förutsäger beteende bara delvis.',
          'Fördomar är negativa attityder till en grupp. Stereotyper är förenklade föreställningar, och diskriminering är beteendet som kan följa.',
          'Grundläggande attributionsfel innebär att vi förklarar andras beteende med personlighet och vårt eget med situationen.',
          'Kontakt mellan grupper minskar fördomar när den bygger på lika status, samarbete och gemensamma mål. Ytlig kontakt kan förstärka dem.',
        ],
      },
      {
        heading: '4. Lydnad, hjälpsamhet och konflikt',
        paragraphs: [
          'Milgram visade att en stor andel deltagare lydde en auktoritet trots att de trodde att de skadade en annan människa. Situationen vägde tyngre än personligheten.',
          'Åskådareffekten innebär att sannolikheten för hjälp minskar när många är närvarande, på grund av ansvarsspridning.',
          'Konflikter trappas ofta upp genom spegelbilder: båda sidor ser sig som offer och den andra som aggressor.',
          'Medling och gemensamma uppgifter kan bryta mönstret. Det är samma princip som kontaktteorin bygger på.',
        ],
      },
    ],
    model: {
      title: 'Modell: person och situation',
      formula: 'personlighet + situation + tolkning ⇒ beteende',
      symbols: [
        { symbol: 'konformitet', meaning: 'anpassning till gruppens uppfattning' },
        { symbol: 'attribution', meaning: 'förklaring av orsaken till ett beteende' },
        { symbol: 'åskådareffekten', meaning: 'mindre hjälp när många är närvarande' },
      ],
      note: 'Att förklara beteende med personlighet är lätt men ofta fel. Situationen förklarar mer än vi tror.',
    },
    process: {
      title: 'Analysera ett socialt fenomen',
      steps: [
        { label: '1. Beskriv beteendet', text: 'Vad görs, av vem och i vilket sammanhang?' },
        { label: '2. Se på situationen', text: 'Vilka normer, roller och grupptryck finns?' },
        { label: '3. Se på personen', text: 'Vilken betydelse har personlighet och tidigare erfarenhet?' },
        { label: '4. Granska tolkningen', text: 'Vilka attributionsfel kan påverka förklaringen?' },
        { label: '5. Bedöm', text: 'Vilken förklaring stöds av experiment och fältstudier?' },
      ],
      note: 'Var försiktig med att generalisera från laboratorieförsök till vardagslivet. Ekologisk validitet måste prövas.',
    },
    example: {
      title: 'Genomfört exempel: ingen ingriper vid mobbning',
      steps: [
        { label: '1. Beteendet', text: 'Flera elever ser en elev bli utsatt men säger inget.' },
        { label: '2. Situationen', text: 'Många närvarande, oklara roller och rädsla för att bli nästa offer.' },
        { label: '3. Personen', text: 'De som ingripit tidigare har hög social trygghet och stöd hemifrån.' },
        { label: '4. Tolkningen', text: 'Ansvarsspridning och rädsla för social kostnad förklarar tystnaden.' },
        { label: '5. Bedömningen', text: 'Åtgärder som tydliga roller och vuxenstöd har starkast stöd i forskningen.' },
      ],
    },
    misconceptions: [
      { myth: 'Personlighetstester kan avgöra vem du är.', correction: 'Test ger en indikation inom en modell, med mätfel. Personlighet är inte en fast etikett.' },
      { myth: 'Människor som lyder auktoriteter är svaga personligheter.', correction: 'Lydnad beror i hög grad på situationen. De flesta kan påverkas under rätt omständigheter.' },
      { myth: 'Fördomar försvinner av sig själva med tid.', correction: 'De minskar under särskilda villkor, som lika status och samarbete mot gemensamma mål.' },
      { myth: 'Psykologi kan förutsäga individers beteende säkert.', correction: 'Psykologi förklarar mönster i grupper. Individuella förutsägelser är osäkra.' },
    ],
    exam: [
      'Kunna redogöra för femfaktormodellen.',
      'Kunna förklara vad konformitet innebär och när den ökar.',
      'Kunna skilja på fördom, stereotyp och diskriminering.',
      'Kunna förklara grundläggande attributionsfel.',
      'Kunna redogöra för Milgrams studie och dess begränsningar.',
      'Kunna analysera ett socialt fenomen med person- och situationsfaktorer.',
    ],
    inquiry: 'Genomför en enkel observation av ett socialt fenomen i skolan och analysera det med begrepp från kapitlet.',
    assessment:
      'Du visar att du kan området när du kan väga person och situation mot varandra och stödja analysen med experiment och begrepp.',
  },
};

export const psykologi2 = {
  'psykologisk-forskningsmetod': {
    title: 'Psykologisk forskningsmetod',
    summary:
      'Kapitlet behandlar experimentets logik, korrelationsstudier, kvalitativa metoder, mätning och de vanligaste hoten mot giltiga slutsatser i psykologisk forskning.',
    concepts: ['experiment', 'kontrollgrupp', 'korrelation', 'effektstorlek', 'bekvämlighetsurval'],
    intro: [
      'Psykologiska påståenden vilar på metoder. Att förstå hur en studie är gjord är nödvändigt för att bedöma vad den visar.',
      'Kapitlet jämför studiedesigner och granskar de fel som gör att resultat övertolkas.',
    ],
    parts: [
      {
        heading: '1. Experimentets logik',
        paragraphs: [
          'Ett experiment prövar orsak genom att manipulera en oberoende variabel och mäta en beroende, med slumpmässig fördelning till betingelser.',
          'Slumpmässig fördelning gör grupperna jämförbara i genomsnitt. Utan den går det inte att utesluta att skillnader beror på annat.',
          'Dubbelblindning innebär att varken deltagare eller försöksledare vet vilken betingelse som gäller. Det motverkar förväntanseffekter.',
          'Laboratoriet ger kontroll men svag ekologisk validitet. Fältstudier ger realism men mindre kontroll. Valet är en avvägning.',
        ],
      },
      {
        heading: '2. Korrelation och urval',
        paragraphs: [
          'Korrelationsstudier mäter samband utan manipulation. De kan inte avgöra riktning eller utesluta tredje variabler.',
          'Urvalet avgör generaliserbarhet. Psykologisk forskning har länge byggt på studenter i västvärlden, vilket begränsar slutsatserna.',
          'Effektstorlek anger hur stor skillnaden är, oberoende av statistisk signifikans. Ett signifikant resultat kan vara praktiskt betydelselöst.',
          'Bortfall och självselektion snedvrider resultat: de som deltar skiljer sig ofta systematiskt från dem som inte gör det.',
        ],
      },
      {
        heading: '3. Kvalitativa metoder',
        paragraphs: [
          'Intervjuer och observationer undersöker upplevelser och mening. De ger djup men är svåra att generalisera.',
          'Kvalitativ analys arbetar med tematisk kodning: materialet sorteras i återkommande teman som redovisas med citat.',
          'Forskarens förförståelse påverkar tolkningen. Därför krävs transparens i urval, frågor och analys.',
          'Metodtriangulering innebär att kombinera metoder för att pröva om slutsatsen håller ur flera vinklar.',
        ],
      },
      {
        heading: '4. Att läsa en studie kritiskt',
        paragraphs: [
          'Börja med frågan, urvalet och designen. Slutsatsen kan aldrig vara starkare än dessa delar.',
          'Granska mätningen: mäter instrumentet det som avses, och är det reliabelt över tid?',
          'Sök efter alternativa förklaringar och efter om studien replikerats. En enskild studie är ett bidrag, inte ett svar.',
          'Medier rapporterar sällan metod och osäkerhet. Gå till originalartikeln när påståendet får konsekvenser.',
        ],
      },
    ],
    model: {
      title: 'Modell: studiedesign',
      formula: 'fråga + design + urval + mätning ⇒ slutsatsens styrka',
      symbols: [
        { symbol: 'effektstorlek', meaning: 'hur stor en observerad skillnad är' },
        { symbol: 'ekologisk validitet', meaning: 'om resultatet gäller i verkliga miljöer' },
        { symbol: 'triangulering', meaning: 'att pröva en slutsats med flera metoder' },
      ],
      note: 'Statistisk signifikans säger att ett resultat är osannolikt av slump, inte att det är viktigt.',
    },
    process: {
      title: 'Granska en psykologisk studie',
      steps: [
        { label: '1. Frågan', text: 'Vad prövas, och är frågan möjlig att besvara med designen?' },
        { label: '2. Urvalet', text: 'Vilka deltog, hur rekryterades de och vilka föll bort?' },
        { label: '3. Designen', text: 'Experiment eller korrelation, och vilka kontroller gjordes?' },
        { label: '4. Mätningen', text: 'Vilka instrument användes, och hur mättes resultatet?' },
        { label: '5. Slutsatsen', text: 'Vad kan studien säga, och vad kräver ytterligare belägg?' },
      ],
      note: 'Skilj på vad studien visar och vad författarna drar för slutsats. Glappet är ofta det intressanta.',
    },
    example: {
      title: 'Genomfört exempel: musik och inlärning',
      steps: [
        { label: '1. Frågan', text: 'Lär man sig bättre med bakgrundsmusik?' },
        { label: '2. Urvalet', text: '80 studenter, rekryterade via anslag på campus – ett bekvämlighetsurval.' },
        { label: '3. Designen', text: 'Randomiserade betingelser med och utan musik, samma text och tid.' },
        { label: '4. Mätningen', text: 'Antal korrekt återgivna fakta på ett test efter tio minuter.' },
        { label: '5. Slutsatsen', text: 'Ingen skillnad i genomsnitt; resultatet gäller studenter i en laboratoriemiljö och korta tider.' },
      ],
    },
    misconceptions: [
      { myth: 'Korrelation bevisar orsak.', correction: 'Korrelation utesluter varken omvänd riktning eller tredje variabler.' },
      { myth: 'Statistisk signifikans betyder att resultatet är viktigt.', correction: 'Signifikans anger sannolikheten för slumpresultat. Effektstorleken avgör betydelsen.' },
      { myth: 'Kvalitativa studier är inte vetenskapliga.', correction: 'De följer andra kvalitetskrav, som transparens och systematik, och kan vara väl så stringenta.' },
      { myth: 'Ett resultat som replikerats en gång är säkert.', correction: 'Replikation stärker men avgör inte. Fler oberoende studier och översikter krävs.' },
    ],
    exam: [
      'Kunna förklara experimentets uppbyggnad.',
      'Kunna redogöra för varför slumpmässig fördelning behövs.',
      'Kunna skilja på korrelation och orsak.',
      'Kunna förklara vad effektstorlek innebär.',
      'Kunna beskriva kvalitativ analys och dess krav.',
      'Kunna granska en studie utifrån urval, design och mätning.',
    ],
    inquiry: 'Välj en psykologisk studie som fått medieuppmärksamhet och granska design, urval och slutsats.',
    assessment:
      'Du visar att du kan området när du kan bedöma vad en studie kan belägga och skilja på resultat, tolkning och mediernas version.',
  },

  'psykisk-ohalsa': {
    title: 'Psykisk ohälsa och behandling',
    summary:
      'Kapitlet behandlar hur psykisk ohälsa definieras och diagnostiseras, vanliga tillstånd, behandlingsformer och vilka faktorer som skyddar och belastar.',
    concepts: ['diagnos', 'ångest', 'depression', 'KBT', 'stigma'],
    intro: [
      'Psykisk ohälsa rymmer allt från tillfällig nedstämdhet till allvarliga sjukdomar. Gränsen mellan normalt och sjukt är en bedömningsfråga, inte ett labbsvar.',
      'Kapitlet behandlar diagnostik, vanliga tillstånd och behandling, samt varför stigma är ett eget problem.',
    ],
    parts: [
      {
        heading: '1. Diagnostik',
        paragraphs: [
          'Diagnoser ställs utifrån kriterier i klassifikationssystem som DSM-5 och ICD-11. De bygger på symtom, varaktighet och funktionsnedsättning.',
          'En diagnos kräver att symtomen ger lidande eller hinder i vardagen. Tillfällig nedstämdhet är inte samma sak som depression.',
          'Diagnoser är kategorier skapade för att möjliggöra behandling och forskning. De är inte naturliga arter, och gränserna är omdiskuterade.',
          'Överdiagnostik och underdiagnostik är båda risker. Rätt diagnos kräver tid, information och ibland flera bedömningar.',
        ],
      },
      {
        heading: '2. Vanliga tillstånd',
        paragraphs: [
          'Ångestsyndrom kännetecknas av överdriven rädsla eller oro som begränsar livet. Panikångest, social fobi och generaliserad ångest är vanliga former.',
          'Depression innebär nedstämdhet och minskat intresse under minst två veckor, ofta med sömnproblem, koncentrationssvårigheter och skuldkänslor.',
          'Ätstörningar, tvångssyndrom och bipolär sjukdom är andra tillstånd med tydliga kriterier och egna behandlingsvägar.',
          'Förekomsten varierar med ålder och kön i statistiken, men skillnaderna speglar både faktisk sjuklighet och benägenhet att söka vård.',
        ],
      },
      {
        heading: '3. Behandling',
        paragraphs: [
          'Kognitiv beteendeterapi bygger på att tankar, känslor och beteenden hänger samman. Behandlingen förändrar mönster genom exponering och beteendeexperiment.',
          'Läkemedel kan lindra symtom men botar inte orsaken. De används ofta tillsammans med psykologisk behandling.',
          'Psykodynamisk terapi arbetar med relationer och mönster över tid. Effektforskningen visar att flera terapiformer hjälper vid depression.',
          'Tillgång till vård är ojämlikt fördelad. Väntetider, kostnader och kunskap om vården påverkar vem som får hjälp.',
        ],
      },
      {
        heading: '4. Skyddsfaktorer och stigma',
        paragraphs: [
          'Skyddsfaktorer är socialt stöd, sömn, fysisk aktivitet, meningsfull sysselsättning och tidiga insatser vid problem.',
          'Riskfaktorer är bland annat traumatiska händelser, långvarig stress, ensamhet och ärftlighet. De samverkar snarare än verkar var för sig.',
          'Stigma innebär att psykisk ohälsa förknippas med skam. Det leder till att människor dröjer med att söka vård.',
          'Öppenhet och korrekt information minskar stigma. Förenklade beskrivningar i medier kan öka den.',
        ],
      },
    ],
    model: {
      title: 'Modell: psykisk ohälsa',
      formula: 'sårbarhet + belastning − skydd ⇒ symtom',
      symbols: [
        { symbol: 'diagnos', meaning: 'klassificering utifrån symtom och funktionsnedsättning' },
        { symbol: 'KBT', meaning: 'behandling som förändrar tanke- och beteendemönster' },
        { symbol: 'stigma', meaning: 'skam som knyts till ett tillstånd' },
      ],
      note: 'En diagnos beskriver ett tillstånd, inte en person. Språkbruket påverkar både bemötande och benägenhet att söka vård.',
    },
    process: {
      title: 'Analysera ett fall av psykisk ohälsa',
      steps: [
        { label: '1. Symtomen', text: 'Vilka symtom finns, hur länge och hur påverkar de vardagen?' },
        { label: '2. Sårbarheten', text: 'Vilka ärftliga och tidiga faktorer finns?' },
        { label: '3. Belastningen', text: 'Vilka påfrestningar finns i nuläget?' },
        { label: '4. Skyddet', text: 'Vilket stöd finns i nätverk, skola och vård?' },
        { label: '5. Åtgärden', text: 'Vilken insats riktar sig mot det som går att påverka nu?' },
      ],
      note: 'Undvik att ställa diagnos på andra. Analysen ska handla om faktorer och insatser, inte om att sätta etiketter.',
    },
    example: {
      title: 'Genomfört exempel: en elev med långvarig oro',
      steps: [
        { label: '1. Symtomen', text: 'Sömnsvårigheter, huvudvärk och undvikande av redovisningar i tre månader.' },
        { label: '2. Sårbarheten', text: 'Tidigare perioder av oro efter flytt och skolbyte.' },
        { label: '3. Belastningen', text: 'Hög prestationspress och brist på sömn.' },
        { label: '4. Skyddet', text: 'Stödjande familj, en lärare som märker problemet och skolhälsovård.' },
        { label: '5. Åtgärden', text: 'Samtal med skolsköterska, gradvis exponering för redovisningar och sömnrutiner.' },
      ],
    },
    misconceptions: [
      { myth: 'Psykisk ohälsa är ett tecken på svaghet.', correction: 'Det är tillstånd som uppstår av samverkande biologiska, psykologiska och sociala faktorer.' },
      { myth: 'En diagnos är en fast identitet.', correction: 'Diagnoser beskriver ett tillstånd vid en tidpunkt och kan förändras.' },
      { myth: 'Läkemedel löser problemet ensamt.', correction: 'Läkemedel lindrar symtom men kombineras oftast med psykologisk behandling och livsstilsförändringar.' },
      { myth: 'Att prata om psykisk ohälsa gör den värre.', correction: 'Öppenhet underlättar vårdsökande. Undvikande och stigma fördröjer behandling.' },
    ],
    exam: [
      'Kunna förklara hur en diagnos ställs.',
      'Kunna beskriva kriterierna för depression.',
      'Kunna skilja på olika ångestsyndrom.',
      'Kunna redogöra för KBT:s grundprinciper.',
      'Kunna diskutera skydds- och riskfaktorer.',
      'Kunna förklara vad stigma innebär och hur det kan minskas.',
    ],
    inquiry: 'Undersök hur psykisk ohälsa beskrivs i medier och analysera vilka föreställningar som förstärks eller utmanas.',
    assessment:
      'Du visar att du kan området när du kan analysera ett tillstånd utifrån sårbarhet, belastning och skydd och motivera insatser utan att reducera personen till diagnosen.',
  },

  'utvecklingspsykologi': {
    title: 'Utvecklingspsykologi',
    summary:
      'Kapitlet behandlar utveckling genom livet: anknytning, kognitiv och social utveckling, ungdomstidens förändringar och åldrandets psykologi.',
    concepts: ['anknytning', 'objektpermanens', 'egocentrism', 'pubertet', 'kognitiv åldrande'],
    intro: [
      'Utvecklingspsykologin studerar hur människan förändras från födsel till ålderdom. Frågan om arv och miljö löper genom hela området.',
      'Kapitlet följer utvecklingen i faser och visar att både biologisk mognad och socialt samspel krävs för att förklara förändringen.',
    ],
    parts: [
      {
        heading: '1. Anknytning',
        paragraphs: [
          'John Bowlby beskrev anknytning som ett medfött behov av närhet till en trygg person. Anknytningen fungerar som en skyddsmekanism, inte som bortskämdhet.',
          'Mary Ainsworth utvecklade den främmande situationen och skilde på trygg, otrygg-ambivalent, otrygg-undvikande och desorganiserad anknytning.',
          'Trygg anknytning förutsäger bättre social förmåga senare, men sambanden är måttliga. Senare relationer kan kompensera tidiga erfarenheter.',
          'Anknytningsmönster är inte öden. De beskriver sannolikheter och kan förändras genom nya relationer och behandling.',
        ],
      },
      {
        heading: '2. Kognitiv utveckling',
        paragraphs: [
          'Jean Piaget beskrev utvecklingen i stadier: sensomotoriskt, preoperationellt, konkret operationellt och formellt operationellt.',
          'Objektpermanens innebär insikten att föremål finns kvar även när de inte syns. Den utvecklas under det första levnadsåret.',
          'Egocentrism betyder svårighet att ta en annan persons perspektiv, inte själviskhet. Den avtar successivt under barndomen.',
          'Lev Vygotskij betonade i stället språk och samspel. Den proximala utvecklingszonen är avståndet mellan vad barnet klarar själv och med stöd.',
        ],
      },
      {
        heading: '3. Ungdomstiden',
        paragraphs: [
          'Puberteten startar tidigare än för hundra år sedan, vilket delvis förklaras av bättre näring och hälsa.',
          'Hjärnans belöningssystem mognar före den prefrontala kontrollen. Det förklarar ökad risktagning och stark känslighet för kamraters reaktioner.',
          'Identitetsutveckling är central. Erik Erikson beskrev ungdomstiden som en fas av prövande mellan olika identiteter.',
          'Kognitivt utvecklas förmågan till abstrakta resonemang och till att se frågor från flera håll samtidigt.',
        ],
      },
      {
        heading: '4. Vuxenliv och åldrande',
        paragraphs: [
          'I vuxen ålder fortsätter utvecklingen i relationer, arbete och föräldraskap. Personligheten är relativt stabil men förändras långsamt.',
          'Kognitivt åldrande påverkar framför allt snabbhet och arbetsminne, medan kunskap och erfarenhet kan bestå eller öka.',
          'Socialt förändras nätverken: de blir mindre men ofta närmare. Ensamhet är inte samma sak som att bo ensam.',
          'Synen på åldrande påverkar hälsan. Negativa föreställningar om ålder har samband med sämre funktion och livskvalitet.',
        ],
      },
    ],
    model: {
      title: 'Modell: utveckling över livet',
      formula: 'mognad + samspel + erfarenhet ⇒ utveckling',
      symbols: [
        { symbol: 'anknytning', meaning: 'behovet av närhet till en trygg person' },
        { symbol: 'proximal utvecklingszon', meaning: 'området mellan självständig förmåga och förmåga med stöd' },
        { symbol: 'objektpermanens', meaning: 'insikten att föremål finns kvar även osynliga' },
      ],
      note: 'Stadier är förenklingar. Utvecklingen är ojämn och påverkas av kultur, stöd och erfarenheter.',
    },
    process: {
      title: 'Analysera en utvecklingsfråga',
      steps: [
        { label: '1. Bestäm åldern', text: 'Vilken fas gäller frågan, och vilka förutsättningar finns då?' },
        { label: '2. Arv eller miljö', text: 'Vilka biologiska och sociala faktorer samverkar?' },
        { label: '3. Se på samspelet', text: 'Hur påverkar barnets beteende omgivningen och tvärtom?' },
        { label: '4. Jämför med forskning', text: 'Vad visar longitudinella studier om förloppet?' },
        { label: '5. Bedöm', text: 'Vilka slutsatser är möjliga, och vilka är överdrifter?' },
      ],
      note: 'Undvik att läsa in stadier som lag. Barn varierar stort i tidpunkt och tempo.',
    },
    example: {
      title: 'Genomfört exempel: ettåringen som gråter vid lämning',
      steps: [
        { label: '1. Åldern', text: 'Runt ett år utvecklas anknytning och separationsångest.' },
        { label: '2. Arv och miljö', text: 'Biologisk mognad samverkar med hur lämningen går till.' },
        { label: '3. Samspelet', text: 'Ett lugnt och förutsägbart avsked minskar stressen.' },
        { label: '4. Forskningen', text: 'De flesta barns oro avtar inom några minuter när de får stöd.' },
        { label: '5. Bedömningen', text: 'Reaktionen är förväntad och inte ett tecken på otrygg anknytning i sig.' },
      ],
    },
    misconceptions: [
      { myth: 'Att bära och trösta ett barn gör det bortskämt.', correction: 'Trygghet och närhet stärker anknytningen. Bortskämdhet är inte en psykologisk kategori.' },
      { myth: 'Piagets stadier gäller exakt för alla barn.', correction: 'Stadierna beskriver en ordning, inte fasta åldrar. Variationen är stor.' },
      { myth: 'Personligheten är färdigbildad i vuxen ålder.', correction: 'Den är relativt stabil men förändras långsamt genom livet.' },
      { myth: 'Kognitiv förmåga sjunker alltid kraftigt med åldern.', correction: 'Snabbhet och arbetsminne påverkas mer än kunskap och erfarenhet.' },
    ],
    exam: [
      'Kunna förklara Bowlbys anknytningsteori.',
      'Kunna skilja på Piagets stadier.',
      'Kunna förklara Vygotskijs proximala utvecklingszon.',
      'Kunna beskriva ungdomstidens psykologiska förändringar.',
      'Kunna redogöra för kognitivt åldrande.',
      'Kunna analysera en utvecklingsfråga med arv och miljö.',
    ],
    inquiry: 'Intervjua en person i en annan åldersgrupp om en utvecklingsfråga och jämför med forskningen.',
    assessment:
      'Du visar att du kan området när du kan förklara utveckling som samspel mellan mognad och socialt sammanhang och undvika fasta stadietolkningar.',
  },

  'tillampad-psykologi': {
    title: 'Tillämpad psykologi',
    summary:
      'Kapitlet behandlar arbets- och organisationspsykologi, stress och hälsa, grupprocesser i arbetslivet samt hur psykologisk kunskap används i samhället.',
    concepts: ['krav-kontrollmodell', 'utbrändhet', 'gruppnorm', 'motivation', 'evidensbaserad praktik'],
    intro: [
      'Tillämpad psykologi använder teorier för att lösa praktiska problem i arbetsliv, skola, idrott och vård.',
      'Kapitlet fokuserar på arbetslivet, där psykologisk kunskap påverkar både hälsa och resultat.',
    ],
    parts: [
      {
        heading: '1. Stress och hälsa',
        paragraphs: [
          'Stress är kroppens anpassning till krav. Kortvarig stress kan höja prestationen, medan långvarig stress sliter på hjärta, sömn och immunförsvar.',
          'Krav-kontrollmodellen visar att hög belastning med låg kontroll över arbetet ger störst risk för ohälsa.',
          'Ansträngnings-belöningsmodellen betonar att obalans mellan insats och uppskattning ökar risken för utbrändhet.',
          'Utbrändhet kännetecknas av emotionell utmattning, cynism och minskad prestationsförmåga. Det är ett tillstånd, inte en diagnos i sig.',
        ],
      },
      {
        heading: '2. Motivation',
        paragraphs: [
          'Inre motivation kommer från intresse och mening. Yttre motivation kommer från belöning eller hot om straff.',
          'Självbestämmandeteorin menar att inre motivation stärks av autonomi, kompetens och tillhörighet.',
          'Yttre belöningar kan tränga undan inre motivation om de upplevs som kontroll. Det kallas överjusteringseffekten.',
          'Målsättningsteorin visar att specifika och utmanande mål ger bättre resultat än vaga mål, förutsatt att återkoppling finns.',
        ],
      },
      {
        heading: '3. Grupper i arbetslivet',
        paragraphs: [
          'Grupper utvecklar normer som styr beteendet, ibland utan att någon uttalat dem. Normerna kan främja eller hindra prestation.',
          'Social loafing innebär att individer anstränger sig mindre i grupp när ansvaret är otydligt. Tydliga roller motverkar effekten.',
          'Psykologisk trygghet är känslan av att kunna uttrycka oro och misstag utan att straffas. Den har starkt stöd som förklaring till teamets lärande.',
          'Konflikter kan vara uppgiftsrelaterade eller relationsrelaterade. Den första kan förbättra beslut, den andra skadar samarbetet.',
        ],
      },
      {
        heading: '4. Psykologi i samhället',
        paragraphs: [
          'Psykologisk kunskap används i rekrytering, men personlighetstester har begränsat prediktionsvärde jämfört med arbetsprover och strukturerade intervjuer.',
          'Evidensbaserad praktik innebär att kombinera forskning, yrkeskunskap och den berörda personens situation och önskemål.',
          'Beteendeförändring lyckas bättre när hinder undanröjs än när människor enbart informeras. Det kallas ibland för att göra det lätta att göra rätt.',
          'Etiska frågor uppstår när psykologi används för påverkan, som i marknadsföring och politisk kommunikation. Gränsen går vid manipulation och bristande transparens.',
        ],
      },
    ],
    model: {
      title: 'Modell: stress i arbetet',
      formula: 'krav + kontroll + stöd ⇒ belastning eller utveckling',
      symbols: [
        { symbol: 'psykologisk trygghet', meaning: 'att kunna uttrycka oro utan att straffas' },
        { symbol: 'självbestämmande', meaning: 'autonomi, kompetens och tillhörighet' },
        { symbol: 'utbrändhet', meaning: 'utmattning, cynism och minskad prestationsförmåga' },
      ],
      note: 'Samma kravnivå kan vara utvecklande eller nedbrytande beroende på kontroll och stöd.',
    },
    process: {
      title: 'Analysera en arbetspsykologisk fråga',
      steps: [
        { label: '1. Beskriv situationen', text: 'Vilka krav ställs, och vilket handlingsutrymme finns?' },
        { label: '2. Se på resurserna', text: 'Vilket stöd, vilken återkoppling och vilken belöning finns?' },
        { label: '3. Identifiera mekanismen', text: 'Är problemet belastning, bristande kontroll eller otydliga roller?' },
        { label: '4. Pröva åtgärder', text: 'Vilka insatser påverkar mekanismen, och vad säger forskningen?' },
        { label: '5. Utvärdera', text: 'Hur mäts effekten, och vilken jämförelse krävs?' },
      ],
      note: 'Insatser riktade mot individen löser sällan problem som ligger i organisationen.',
    },
    example: {
      title: 'Genomfört exempel: hög sjukfrånvaro i en vårdenhet',
      steps: [
        { label: '1. Situationen', text: 'Hög arbetsbelastning och scheman som ändras med kort varsel.' },
        { label: '2. Resurserna', text: 'Litet inflytande över schemat och bristande återkoppling från ledningen.' },
        { label: '3. Mekanismen', text: 'Hög ansträngning utan belöning och låg kontroll – båda modellerna pekar på samma risk.' },
        { label: '4. Åtgärden', text: 'Inflytande över schemat och regelbunden återkoppling, inte bara stresshanteringskurser.' },
        { label: '5. Utvärderingen', text: 'Självrapporterad stress och sjukfrånvaro följs över tid mot jämförbara enheter.' },
      ],
    },
    misconceptions: [
      { myth: 'Stress är alltid skadligt.', correction: 'Kortvarig stress kan höja prestationen. Problemet är långvarig stress utan återhämtning.' },
      { myth: 'Högre lön ökar alltid motivationen.', correction: 'Lön kan minska missnöje men driver sällan inre motivation. Autonomi och mening väger tungt.' },
      { myth: 'Utbrändhet beror på att personen är svag.', correction: 'Det uppstår i samspel mellan krav, kontroll och belöning i arbetet.' },
      { myth: 'Informationskampanjer ändrar beteende.', correction: 'Kunskap räcker sällan. Beteende ändras lättare när hinder undanröjs.' },
    ],
    exam: [
      'Kunna förklara krav-kontrollmodellen.',
      'Kunna skilja på inre och yttre motivation.',
      'Kunna redogöra för självbestämmandeteorin.',
      'Kunna förklara vad psykologisk trygghet innebär.',
      'Kunna beskriva utbrändhetens kännetecken.',
      'Kunna analysera en arbetspsykologisk fråga och föreslå en utvärderingsbar åtgärd.',
    ],
    inquiry: 'Undersök hur kraven och kontrollen ser ut i ett arbete du känner till och föreslå en åtgärd.',
    assessment:
      'Du visar att du kan området när du kan koppla psykologiska modeller till en konkret arbetsmiljö och motivera åtgärder som riktar sig mot orsakerna.',
  },
};
