/**
 * Fysik åk 8 – kapitel med färdigskriven teori enligt Lgr22.
 * Samma struktur som åk 4–7: introduktion, tre delområden, begrepp,
 * genomfört exempel, samband, sammanfattning, provpunkter,
 * missuppfattning, undersökning och bedömning.
 */
export const fysik8 = {
  'Mätningar och mätosäkerhet': {
    figures: ['matning-osakerhet'],
    intro: [
      'Fysik bygger på mätningar. En mätning ger alltid ett värde med en enhet och en viss osäkerhet som beror på instrumentet, avläsningen och metoden.',
      'I det här kapitlet lär du dig välja instrument, ange gällande siffror och bedöma hur säkert ett resultat är.',
    ],
    parts: [
      {
        heading: 'Storheter och enheter',
        paragraphs: [
          'En storhet är något som kan mätas, som längd, tid, massa och temperatur. Varje storhet har en enhet, och SI-systemet används för att alla ska kunna jämföra mätningar.',
          'Prefix som milli, centi, kilo och mega gör det möjligt att uttrycka stora och små värden. Att byta enhet korrekt, till exempel från centimeter till meter, är avgörande för att beräkningar ska stämma.',
          'En mätning består av ett tal och en enhet, och enheten måste framgå av svaret. Skrivs enheten fel blir värdet missvisande även om talet är rätt.',
          'SI-systemet bygger på sju grundenheter, bland annat meter, kilogram, sekund och kelvin. Alla andra enheter inom fysiken kan härledas ur dessa.',
          'Vid enhetsbyte ska både tal och prefix ändras. En längd på 250 millimeter blir 0,25 meter, och mellanledet bör skrivas ut så att räknefelet syns.',
        ],
      },
      {
        heading: 'Noggrannhet och gällande siffror',
        paragraphs: [
          'Noggrannheten anger hur nära det verkliga värdet mätningen ligger, medan precision anger hur lika upprepade mätningar är. Ett instrument kan vara precist men systematiskt felvisande.',
          'Antalet gällande siffror visar hur säkert ett värde är. Vid multiplikation och division begränsas resultatet av den faktor med minst antal gällande siffror, vilket hindrar att resultatet ser mer exakt ut än mätningen.',
          'Vid addition och subtraktion begränsas resultatet av antalet decimaler, inte av antalet gällande siffror. Det beror på att det är decimalerna som ska passa ihop.',
          'Nollor mellan siffror räknas som gällande, medan inledande nollor bara visar var decimaltecknet står. Därför har 0,0042 två gällande siffror.',
          'Stora tal skrivs lämpligen i tiopotensform. Då syns det direkt hur många siffror som är säkra, till exempel 3,2 · 10³ i stället för ett osäkert 3200.',
          'När ett resultat ska jämföras med ett tabellvärde är det rimligt att räkna ut den procentuella avvikelsen. Då syns det om skillnaden är stor eller liten i förhållande till värdet.',
        ],
      },
      {
        heading: 'Felkällor och förbättring',
        paragraphs: [
          'Systematiska fel ger avvikelse åt samma håll, till exempel en felkalibrerad våg. Slumpmässiga fel varierar mellan mätningar och minskar om man mäter flera gånger och tar medelvärde.',
          'En bra undersökning redovisar felkällor, upprepar mätningar och jämför med ett rimligt förväntat värde. Då kan läsaren bedöma hur trovärdig slutsatsen är.',
          'En felkälla ska beskrivas så att någon annan kan förstå hur felet uppstår. Formuleringen att något gick fel räcker inte som förklaring.',
          'Parallaxfel uppstår när en skala avläses snett. Genom att hålla ögat i höjd med vätskeytan i en mätcylinder undviks felet.',
          'Kalibrering med ett känt värde avslöjar systematiska fel. Visar vågen fel för en känd vikt behöver den justeras innan mätningarna används.',
          'Vid mätning av tid med stoppur påverkar reaktionstiden från cirka en tiondels sekund. Felet minskar om en längre händelse mäts, eftersom reaktionstiden då blir en mindre andel.',
          'Temperaturmätning i vätska kräver omrörning och väntetid. Mäter du för tidigt visar termometern en temperatur mellan vätskans och omgivningens.',
        ],
      },
    ],
    concepts: [
      { term: 'storhet', text: 'Något som kan mätas och anges med ett värde och en enhet.' },
      { term: 'noggrannhet', text: 'Hur nära ett mätvärde ligger det verkliga värdet.' },
      { term: 'precision', text: 'Hur lika resultaten blir vid upprepade mätningar.' },
      { term: 'systematiskt fel', text: 'Fel som ger avvikelse åt samma håll varje gång.' },
      { term: 'gällande siffror', text: 'De siffror i ett värde som är säkra och anger mätningens noggrannhet.' },
    ],
    example: {
      title: 'Genomfört exempel: mät och bedöm',
      steps: [
        { label: '1. Välj instrument', text: 'Linjal med millimeterstreck för längd.' },
        { label: '2. Mät flera gånger', text: 'Fem mätningar ger 12,3, 12,4, 12,3, 12,5 och 12,3 cm.' },
        { label: '3. Beräkna medelvärde', text: 'Medelvärdet blir 12,36 cm.' },
        { label: '4. Bedöm osäkerhet', text: 'Spridningen är cirka 0,1 cm, så svaret anges som 12,4 cm.' },
        { label: '5. Slutsats', text: 'Fler mätningar ger ett säkrare medelvärde och synliga felkällor.' },
      ],
    },
    connections: [
      'Mätosäkerhet gäller alla fysikens områden och knyter ihop laborativt arbete med matematikens tal och enheter.',
      'Kapitlet förbereder arbetet med grafer, modeller och vetenskaplig rapport i åk 9.',
    ],
    summary: [
      'Mätningar anges med värde, enhet och osäkerhet. Noggrannhet och precision beskriver olika aspekter av mätningens kvalitet.',
      'Systematiska fel ger avvikelse åt samma håll, medan slumpmässiga fel minskar med upprepade mätningar. Gällande siffror begränsar resultatet.',
    ],
    exam: [
      'Kunna skilja på noggrannhet och precision.',
      'Kunna ge exempel på systematiska och slumpmässiga fel.',
      'Kunna ange antal gällande siffror i ett mätvärde.',
      'Kunna byta enhet på ett värde.',
      'Kunna beräkna medelvärde av flera mätningar.',
      'Kunna föreslå hur en mätning kan förbättras.',
    ],
    process: {
      title: 'Från fråga till färdigt mätresultat',
      steps: [
        { label: '1. Bestäm storheten', text: 'Skriv vilken storhet som ska mätas och vilken enhet svaret ska ha. Då syns det direkt om instrumentet passar.' },
        { label: '2. Välj instrument', text: 'Jämför instrumentens skaldelar. Ett instrument med finare skala ger fler gällande siffror men är inte automatiskt mer korrekt.' },
        { label: '3. Mät flera gånger', text: 'Upprepa mätningen minst tre gånger och skriv upp varje värde direkt, utan att avrunda i mellanled.' },
        { label: '4. Beräkna medelvärde', text: 'Summera värdena och dela med antalet mätningar. Medelvärdet blir säkrare ju mindre spridningen är.' },
        { label: '5. Ange osäkerhet', text: 'Uppskatta osäkerheten ur skalan och spridningen. Skriv resultatet som värde ± osäkerhet med enhet.' },
        { label: '6. Bedöm rimlighet', text: 'Jämför med ett förväntat värde och med en annan metod. Stor avvikelse tyder på systematiskt fel som måste utredas.' },
      ],
      note: 'Osäkerheten ska avrundas till en eller två siffror, och resultatet avrundas till samma decimal som osäkerheten.',
    },
    model: {
      title: 'Modell: medelvärde och osäkerhet',
      formula: 'v̄ = (v₁ + v₂ + … + vₙ) / n        resultat = v̄ ± Δv',
      symbols: [
        { symbol: 'v̄', meaning: 'medelvärdet av mätningarna, med samma enhet som mätvärdena' },
        { symbol: 'n', meaning: 'antalet mätningar som medelvärdet bygger på' },
        { symbol: 'Δv', meaning: 'osäkerheten, alltså hur mycket resultatet kan avvika' },
        { symbol: 'skaldel', meaning: 'minsta steget på instrumentets skala, som avgör avläsningens noggrannhet' },
      ],
      note: 'Fler mätningar minskar slumpfelets inverkan men påverkar inte ett systematiskt fel. Ett felkalibrerat instrument ger fel svar även efter hundra mätningar.',
    },
    misconceptions: [
      { myth: 'Ett digitalt instrument visar det exakta värdet.', correction: 'Även en digital display har en avläsningsosäkerhet och en instrumentosäkerhet som tillverkaren anger. Det sista siffersteget är därför osäkert.' },
      { myth: 'Man ska behålla alla decimaler som räknaren ger.', correction: 'Resultatet får inte ha fler gällande siffror än den minst noggranna mätningen. Annars ser svaret säkrare ut än det är.' },
      { myth: 'Medelvärdet tar bort alla fel i en mätning.', correction: 'Medelvärdet dämpar slumpmässiga fel men bevarar systematiska fel. En våg som visar två hekto för mycket gör det varje gång.' },
      { myth: 'Noggrannhet och precision betyder samma sak.', correction: 'Precision beskriver hur samlade upprepade mätningar är, noggrannhet hur nära det sanna värdet de ligger. Tätt samlade mätningar kan ligga helt fel.' },
    ],

    pitfall: {
      myth: 'Att fler decimaler i svaret betyder att mätningen är bättre och att upprepade mätningar tar bort systematiska fel.',
      correction: 'Antalet siffror måste stämma med osäkerheten, och systematiska fel kräver kalibrering eller ny metod.',
    },
    inquiry: 'Mät längden av samma föremål med tre olika instrument och jämför noggrannhet och precision.',
    assessment: 'Du visar att du kan området när du kan genomföra mätningar och bedöma deras tillförlitlighet.',
  },

  'Rörelse: hastighet, acceleration och grafer': {
    figures: ['rorelse-diagram'],
    intro: [
      'Rörelse beskrivs med läge, hastighet och acceleration. Grafer över sträcka och hastighet gör det möjligt att se hur rörelsen förändras utan att räkna varje steg.',
      'I det här kapitlet lär du dig tolka och rita rörelsegrafer och beräkna acceleration ur hastighetsändring.',
    ],
    parts: [
      {
        heading: 'Hastighet och medelhastighet',
        paragraphs: [
          'Hastighet är sträcka per tid och mäts i meter per sekund. Medelhastigheten beräknas över en hel sträcka, medan momentanhastigheten gäller ett ögonblick och kan läsas av på en mätare.',
          'Vid omräkning mellan kilometer per timme och meter per sekund divideras med 3,6. Det är en vanlig felkälla när man jämför bilars hastighet med laborationsvärden.',
          'Hastighet är en storhet med riktning, medan fart bara anger hur snabbt något rör sig. Vid rak rörelse framåt är de lika stora.',
          'För att byta från kilometer per timme till meter per sekund delas värdet med 3,6, eftersom en timme innehåller 3 600 sekunder och en kilometer tusen meter.',
          'Medelhastigheten räknas på hela sträckan och kan skilja sig mycket från hastigheten i varje ögonblick. Vid stopp i köer sjunker medelhastigheten trots att bilen periodvis kör fort.',
          'Vid en mätning i klassrummet kan eleverna jämföra gång, jogging och språng över samma sträcka. Då syns skillnaden mellan medelhastighet och momentan hastighet tydligt.',
          'Hastighet anges alltid med riktning när den används i beräkningar. Byter ett föremål riktning ändras hastigheten även om farten är densamma.',
        ],
      },
      {
        heading: 'Acceleration',
        paragraphs: [
          'Acceleration är ändring av hastighet per tid och mäts i meter per sekund i kvadrat. Positiv acceleration betyder att hastigheten ökar i rörelseriktningen, medan negativ acceleration innebär inbromsning.',
          'Vid jämnt accelererad rörelse ändras hastigheten lika mycket varje sekund. Då kan sträckan beräknas med medelhastigheten under tiden.',
          'Acceleration anges i meter per sekund i kvadrat och beskriver hur mycket hastigheten ändras varje sekund. En acceleration på två betyder att hastigheten ökar med två meter per sekund varje sekund.',
          'När accelerationen har motsatt riktning mot rörelsen minskar hastigheten. Det kallas retardation eller inbromsning.',
          'Vid fritt fall nära jordytan är accelerationen ungefär 9,8 meter per sekund i kvadrat, oberoende av massan. Luftmotståndet gör att verkliga fall avviker från detta.',
          'Medelaccelerationen beräknas över ett tidsintervall och kan skilja sig från accelerationen i varje ögonblick. Vid jämn acceleration är de lika stora.',
          'Rörelse i cirkel kräver också acceleration, riktad mot centrum. Hastigheten ändrar riktning hela tiden även om farten är konstant.',
        ],
      },
      {
        heading: 'Grafer',
        paragraphs: [
          'I ett sträcka-tid-diagram anger lutningen hastigheten. En rät linje betyder konstant hastighet, och en krökt kurva visar att hastigheten ändras.',
          'I ett hastighet-tid-diagram anger lutningen accelerationen och arean under kurvan den tillryggalagda sträckan. Därför är grafer ett kraftfullt verktyg för att analysera rörelse.',
          'I en sträcka-tid-graf betyder en horisontell linje att föremålet står stilla. Lutningen är då noll och hastigheten likaså.',
          'I en hastighets-tid-graf visar arean under linjen den sträcka som tillryggalagts. Arean beräknas som höjd gånger bredd vid konstant hastighet.',
          'En krökt graf visar att hastigheten ändras ojämt. Lutningen i en punkt motsvarar momentanhastigheten just då.',
          'Axlarna ska börja på noll när det är möjligt, annars kan små skillnader se dramatiska ut. Ett avbrott i axeln markeras tydligt med ett zickzack.',
          'Skriv alltid ut enheterna vid axlarnas ändar. Då går det att läsa av lutningen och få rätt enhet utan att gissa.',
        ],
      },
    ],
    concepts: [
      { term: 'medelhastighet', text: 'Total sträcka dividerad med total tid.' },
      { term: 'momentanhastighet', text: 'Hastigheten i ett visst ögonblick.' },
      { term: 'acceleration', text: 'Ändring av hastighet per tidsenhet.' },
      { term: 'sträcka-tid-graf', text: 'Diagram där lutningen visar hastigheten.' },
      { term: 'hastighet-tid-graf', text: 'Diagram där lutningen visar accelerationen och arean visar sträckan.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna acceleration',
      steps: [
        { label: '1. Läs startvärde', text: 'En bil kör 10 m/s.' },
        { label: '2. Läs slutvärde', text: 'Efter 5,0 s är hastigheten 25 m/s.' },
        { label: '3. Beräkna ändring', text: '25 − 10 = 15 m/s.' },
        { label: '4. Dividera med tiden', text: '15 / 5,0 = 3,0 m/s².' },
        { label: '5. Slutsats', text: 'Bilen accelererar 3,0 m/s² under perioden.' },
      ],
    },
    connections: [
      'Rörelsegrafer knyter ihop fysik med matematikens funktioner och används i trafiksäkerhet och idrott.',
      'Kapitlet förbereder arbetet med krafter, Newtons lagar och tvådimensionell rörelse i åk 9.',
    ],
    summary: [
      'Hastighet är sträcka per tid och acceleration är hastighetsändring per tid. Vid omräkning mellan km/h och m/s används 3,6.',
      'I sträcka-tid-grafer visar lutningen hastighet, i hastighet-tid-grafer visar lutningen acceleration och arean sträcka.',
    ],
    exam: [
      'Kunna beräkna medelhastighet.',
      'Kunna omvandla mellan km/h och m/s.',
      'Kunna beräkna acceleration.',
      'Kunna tolka lutningen i en sträcka-tid-graf.',
      'Kunna tolka area i en hastighet-tid-graf.',
      'Kunna förklara skillnaden mellan medel- och momentanhastighet.',
    ],
    process: {
      title: 'Beräkna och tolka en rörelse',
      steps: [
        { label: '1. Markera rörelsen', text: 'Bestäm startpunkt, slutpunkt och vilken tidsperiod som mätningen gäller. Hastigheten beror på vilket intervall du väljer.' },
        { label: '2. Mät sträckan', text: 'Mät avståndet längs den väg föremålet rört sig. Vid rak rörelse är sträcka och förflyttning lika stora.' },
        { label: '3. Mät tiden', text: 'Använd samma start- och stopptid varje gång. Tidsmätningen blir säkrare om flera varv mäts tillsammans.' },
        { label: '4. Beräkna medelhastigheten', text: 'Dividera sträckan med tiden. Enheten blir meter per sekund om sträckan anges i meter och tiden i sekunder.' },
        { label: '5. Beräkna accelerationen', text: 'Dela hastighetsändringen med tiden. Negativ acceleration betyder att hastigheten minskar, inte att föremålet backar.' },
        { label: '6. Tolka grafen', text: 'Jämför lutningen i sträcka-tid-grafen med den beräknade hastigheten. Lutningen i hastighets-tid-grafen ger accelerationen.' },
      ],
      note: 'Medelhastighet beskriver hela sträckan, momentanhastighet gäller ett ögonblick. Vid jämn acceleration är medelhastigheten medelvärdet av start- och sluthastighet.',
    },
    model: {
      title: 'Modell: hastighet och acceleration',
      formula: 'v = s / t        a = Δv / Δt        s = v · t',
      symbols: [
        { symbol: 's', meaning: 'sträcka i meter' },
        { symbol: 't', meaning: 'tid i sekunder' },
        { symbol: 'v', meaning: 'hastighet i meter per sekund' },
        { symbol: 'a', meaning: 'acceleration i meter per sekund i kvadrat' },
      ],
      note: 'Accelerationen anger hur snabbt hastigheten ändras. En bil som ökar från noll till tjugo meter per sekund på tio sekunder har accelerationen två meter per sekund i kvadrat.',
    },
    misconceptions: [
      { myth: 'Acceleration betyder alltid att det går fortare.', correction: 'Acceleration är varje ändring av hastigheten, både ökning och minskning. Inbromsning är också acceleration, riktad mot rörelsen.' },
      { myth: 'En brant graf betyder att föremålet är långt borta.', correction: 'Lutningen i en sträcka-tid-graf anger hastigheten. Grafens höjd anger var föremålet befinner sig vid just den tidpunkten.' },
      { myth: 'Medelhastigheten är samma sak som den hastighet mätaren visar.', correction: 'Bilens mätare visar momentanhastigheten just nu. Medelhastigheten räknas på hela sträckan och tiden och kan vara betydligt lägre.' },
      { myth: 'Ett föremål som stannar har noll acceleration hela tiden.', correction: 'Accelerationen är noll först när hastigheten är konstant. Under inbromsningen ändras hastigheten och accelerationen är stor.' },
    ],

    pitfall: {
      myth: 'Att en brant kurva i en sträcka-tid-graf alltid betyder hög acceleration och att negativ acceleration betyder att hastigheten är negativ.',
      correction: 'Lutningen visar hastigheten, och negativ acceleration betyder att hastigheten minskar i rörelseriktningen.',
    },
    inquiry: 'Mät en vagns position varje halvsekund och rita sträcka-tid-graf. Bestäm hastigheten ur lutningen.',
    assessment: 'Du visar att du kan området när du kan beskriva rörelse med beräkningar och grafer.',
  },

  'Kraft och rörelse: Newtons lagar': {
    figures: ['kraftdiagram'],
    intro: [
      'Krafter ändrar rörelse. Newtons tre lagar förklarar varför föremål stannar i vila, varför de kräver kraft för att ändra hastighet och varför krafter alltid uppträder i par.',
      'I det här kapitlet lär du dig rita kraftdiagram och beräkna acceleration med hjälp av resultanten.',
    ],
    parts: [
      {
        heading: 'Första och andra lagen',
        paragraphs: [
          'Första lagen säger att ett föremål förblir i vila eller rör sig rakt fram med konstant hastighet om resultanten är noll. Trögheten gör att föremål motstår varje rörelseförändring.',
          'Andra lagen säger att resultanten ger acceleration enligt kraft lika med massa gånger acceleration. Därför krävs större kraft för att accelerera en tung kropp lika mycket som en lätt.',
          'Newtons första lag kallas tröghetslagen och säger att ett föremål behåller sin rörelse om ingen resultant verkar. Trögheten beror på massan.',
          'Andra lagen kopplar kraft, massa och acceleration. Samma kraft ger dubbelt så stor acceleration om massan halveras.',
          'Kraften mäts i newton, och en newton är den kraft som ger en massa på ett kilogram accelerationen en meter per sekund i kvadrat.',
          'Vid jämvikt är summan av alla krafter noll, men krafterna behöver inte vara lika stora i alla riktningar. De ska ta ut varandra som vektorer.',
        ],
      },
      {
        heading: 'Tredje lagen och kraftpar',
        paragraphs: [
          'Tredje lagen säger att krafter alltid uppträder i par: om A påverkar B med en kraft, påverkar B A med lika stor motsatt kraft. Krafterna verkar på olika föremål och tar därför inte ut varandra.',
          'Det förklarar varför en raket kan röra sig framåt och varför du knuffas bakåt när du kastar en tung boll. Kraftparet är alltid kopplat till två olika föremål.',
          'Tredje lagen säger att krafter alltid uppträder i par. Om A påverkar B med en kraft påverkar B tillbaka på A med lika stor kraft i motsatt riktning.',
          'Paret verkar på två olika föremål och är därför inte i jämvikt med varandra. Det är förklaringen till att en rakets framdrivning fungerar.',
          'När du går skjuter foten bakåt mot marken och marken skjuter framåt mot foten. Friktionen gör att du kommer framåt i stället för att halka.',
        ],
      },
      {
        heading: 'Kraftdiagram och friktion',
        paragraphs: [
          'Ett kraftdiagram visar alla krafter som verkar på ett föremål, till exempel tyngdkraft, normalkraft, dragkraft och friktion. Resultanten bestäms genom att summera krafterna med riktning.',
          'Friktion motverkar rörelse och omvandlar rörelseenergi till värme. Den kan minskas med smörjning eller rullar och ökas med mönster, vilket används i däck och skor.',
          'I ett kraftdiagram ritas bara krafter som verkar på det valda föremålet. Att rita med motpartens kraft i paret ger fel resultant.',
          'Friktion uppstår mellan ytor i kontakt och verkar mot rörelsen eller mot en tänkt rörelse. Den omvandlar rörelseenergi till värme.',
          'Friktionskraften beror på materialen och på hur hårt ytorna pressas mot varandra. Genom att använda hjul minskar friktionen och arbetet blir effektivare.',
          'Rullmotstånd och luftmotstånd ökar med hastigheten, medan glidfriktion är ungefär konstant. Därför bromsas en bil kraftigare i hög fart.',
          'Smörjmedel bildar ett tunt lager mellan ytorna och minskar kontakten. Då sjunker friktionen och mindre energi blir värme.',
        ],
      },
    ],
    concepts: [
      { term: 'resultant', text: 'Summan av alla krafter som verkar på ett föremål.' },
      { term: 'tröghet', text: 'Ett föremåls motstånd mot förändring i rörelse.' },
      { term: 'kraftpar', text: 'Två lika stora, motsatt riktade krafter som verkar på olika föremål.' },
      { term: 'normalkraft', text: 'Kraft från en yta som verkar vinkelrätt mot ytan.' },
      { term: 'friktion', text: 'Kraft som motverkar rörelse mellan ytor i kontakt.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna acceleration',
      steps: [
        { label: '1. Rita krafter', text: 'Dragkraft 50 N framåt och friktion 20 N bakåt.' },
        { label: '2. Bestäm resultant', text: '50 − 20 = 30 N framåt.' },
        { label: '3. Läs massan', text: 'Vagnen väger 6,0 kg.' },
        { label: '4. Beräkna', text: 'a = 30 / 6,0 = 5,0 m/s².' },
        { label: '5. Slutsats', text: 'Resultanten ger acceleration i kraftens riktning.' },
      ],
    },
    connections: [
      'Newtons lagar knyter ihop krafter, rörelse och energi och förklarar säkerhet i trafik och idrott.',
      'Kapitlet förbereder arbetet med vektorer, cirkelrörelse och gravitation i åk 9.',
    ],
    summary: [
      'Utan resultant ändras inte rörelsen. Resultanten ger acceleration enligt kraft lika med massa gånger acceleration.',
      'Krafter uppträder i par på olika föremål, och friktion motverkar rörelse och omvandlar energi till värme.',
    ],
    exam: [
      'Kunna formulera Newtons tre lagar.',
      'Kunna förklara vad tröghet innebär.',
      'Kunna rita ett kraftdiagram.',
      'Kunna beräkna resultant och acceleration.',
      'Kunna förklara varför kraftpar inte tar ut varandra.',
      'Kunna ge exempel på hur friktion kan ökas och minskas.',
    ],
    process: {
      title: 'Analysera en situation med Newtons lagar',
      steps: [
        { label: '1. Välj föremål', text: 'Bestäm vilket föremål som ska analyseras. Krafter som verkar på andra föremål ritas inte med.' },
        { label: '2. Rita kraftdiagram', text: 'Rita föremålet som en punkt eller låda och alla krafter som pilar från föremålet, med längd efter storlek.' },
        { label: '3. Sätt ut krafterna', text: 'Ta med tyngd, normalkraft, dragkraft och friktion som är relevanta. Ange riktning och beteckning vid varje pil.' },
        { label: '4. Bestäm resultanten', text: 'Summera krafterna i rörelseriktningen. Är resultanten noll råder jämvikt och hastigheten ändras inte.' },
        { label: '5. Beräkna accelerationen', text: 'Dividera resultanten med massan. Accelerationen får samma riktning som resultanten, oavsett rörelseriktningen.' },
        { label: '6. Kontrollera svaret', text: 'Jämför med vardagserfarenhet och kontrollera enheterna. Ett orimligt stort värde tyder ofta på förväxlad massa eller kraft.' },
      ],
      note: 'Newtons andra lag gäller resultanten, inte en enskild kraft. Två lika stora krafter i motsatta riktningar ger ingen acceleration alls.',
    },
    model: {
      title: 'Modell: Newtons andra lag',
      formula: 'F(resultant) = m · a        W = m · g',
      symbols: [
        { symbol: 'F', meaning: 'resulterande kraft i newton' },
        { symbol: 'm', meaning: 'massa i kilogram' },
        { symbol: 'a', meaning: 'acceleration i meter per sekund i kvadrat' },
        { symbol: 'g', meaning: 'tyngdaccelerationen, ungefär 9,8 meter per sekund i kvadrat vid jordytan' },
      ],
      note: 'Massa anges i kilogram och tyngd i newton. En vikt på tio kilogram har tyngden ungefär nittioåtta newton vid jordytan.',
    },
    misconceptions: [
      { myth: 'En kraft behövs för att hålla ett föremål i rörelse.', correction: 'Utan resultant behåller föremålet sin hastighet. Det som krävs är en kraft för att övervinna friktion och luftmotstånd, inte för rörelsen i sig.' },
      { myth: 'Krafterna i ett kraftpar tar ut varandra.', correction: 'Kraftparen verkar på olika föremål och kan därför inte ta ut varandra. Det är bara krafter på samma föremål som kan summeras.' },
      { myth: 'Tunga föremål faller alltid snabbare än lätta.', correction: 'Utan luftmotstånd faller alla föremål med samma acceleration. I luft påverkas lätta föremål mer av luftmotståndet och faller därför långsammare.' },
      { myth: 'Normalkraften är alltid lika stor som tyngden.', correction: 'Normalkraften anpassar sig efter situationen. I en hiss som accelererar uppåt är den större än tyngden, och i fritt fall är den noll.' },
    ],

    pitfall: {
      myth: 'Att en konstant kraft krävs för konstant hastighet och att kraftparet verkar på samma föremål.',
      correction: 'Konstant hastighet kräver ingen resultant, och kraftparet verkar på två olika föremål.',
    },
    inquiry: 'Undersök hur massa och dragkraft påverkar en vagns acceleration och jämför med beräkning.',
    assessment: 'Du visar att du kan området när du kan analysera krafter och beräkna acceleration.',
  },

  'Arbete, energi och effekt': {
    figures: ['arbete-effekt'],
    intro: [
      'Arbete utförs när en kraft flyttar ett föremål i kraftens riktning. Energi är förmågan att utföra arbete, och effekt anger hur snabbt energin omvandlas.',
      'I det här kapitlet lär du dig beräkna arbete, rörelseenergi, lägesenergi och effekt i vardagliga situationer.',
    ],
    parts: [
      {
        heading: 'Arbete och energi',
        paragraphs: [
          'Arbete beräknas som kraft gånger sträcka i kraftens riktning och anges i joule. Om kraften är vinkelrät mot rörelsen utförs inget arbete, som när en väska bärs horisontellt.',
          'Rörelseenergi beror på massa och hastighet och ökar kvadratiskt med hastigheten. Lägesenergi beror på massa, tyngdacceleration och höjd över en vald nollnivå.',
          'Energi finns i flera former, till exempel rörelseenergi, lägesenergi, kemisk energi och värmeenergi. Alla mäts i joule.',
          'Lägesenergi beror på höjd och massa enligt E(p) = m · g · h. När ett föremål faller omvandlas lägesenergi till rörelseenergi.',
          'Arbete utförs när en kraft förflyttar något. Kraften kan vara muskelkraft, friktion eller en motor, men bara komponenten längs rörelsen räknas.',
          'Verkningsgraden begränsas av att en del energi alltid blir värme vid omvandling. Därför kan ingen maskin nå hundra procent.',
          'När en kraft verkar snett mot rörelsen räknas bara komponenten längs vägen. Att bära en väska i jämn takt på plant underlag utför inget arbete på väskan.',
        ],
      },
      {
        heading: 'Effekt',
        paragraphs: [
          'Effekt är energi per tid och mäts i watt. En motor med hög effekt kan utföra samma arbete på kortare tid, vilket förklarar varför en stark bil accelererar snabbare.',
          'Elektrisk effekt beräknas som spänning gånger ström. Energianvändning i hemmet anges ofta i kilowattimmar, vilket är effekt gånger tid.',
          'Effekt anger hur snabbt energi omvandlas och mäts i watt. En watt är lika med en joule per sekund.',
          'Energianvändning i hemmet anges ofta i kilowattimmar. En kilowattimme är 3,6 miljoner joule och motsvarar en apparat på tusen watt som används i en timme.',
          'Hög effekt betyder inte automatiskt högre verkningsgrad. En lampa kan lysa starkt men ändå omvandla större delen av energin till värme.',
          'En mikrovågsugn har hög effekt och värmer snabbt, medan en spisplatta med lägre effekt behöver längre tid för samma energi. Energimängden kan ändå bli lika stor.',
          'Effekt anges ofta i kilowatt för större apparater. En motor på två kilowatt tar ut två tusen joule varje sekund när den arbetar för fullt.',
        ],
      },
      {
        heading: 'Energins bevarande',
        paragraphs: [
          'Energi kan omvandlas men inte skapas eller förstöras, vilket kallas energins oförstörbarhet. Vid fall omvandlas lägesenergi till rörelseenergi, och vid inbromsning blir rörelseenergin värme.',
          'I verkliga system går en del energi förlorad som värme till omgivningen. Verkningsgraden anger hur stor del av energin som blir nyttig och är alltid lägre än 100 procent i praktiken.',
          'Energiprincipen säger att energi inte kan skapas eller förstöras, bara omvandlas. I varje omvandling blir en del värme som sprids till omgivningen.',
          'Verkningsgraden beräknas som nyttig energi delat med tillförd energi. Resten försvinner som värme och ljud.',
          'I en bergochdalbana omvandlas lägesenergi till rörelseenergi och tillbaka. Friktionen gör att vagnen inte når samma höjd vid nästa backe.',
          'I ett slutet system är den totala energin konstant, även om formerna ändras. Det gör det möjligt att räkna ut hur högt något kan stiga utan att mäta varje steg.',
        ],
      },
    ],
    concepts: [
      { term: 'arbete', text: 'Kraft gånger sträcka i kraftens riktning, mätt i joule.' },
      { term: 'rörelseenergi', text: 'Energi som ett föremål har på grund av sin rörelse.' },
      { term: 'lägesenergi', text: 'Energi som ett föremål har på grund av sitt läge.' },
      { term: 'effekt', text: 'Energi per tid, mätt i watt.' },
      { term: 'verkningsgrad', text: 'Andelen av tillförd energi som blir nyttig energi.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna effekt',
      steps: [
        { label: '1. Bestäm arbetet', text: 'En person lyfter 20 kg 1,5 m: W = 20 · 9,8 · 1,5 ≈ 294 J.' },
        { label: '2. Mät tiden', text: 'Lyftet tar 2,0 s.' },
        { label: '3. Beräkna effekt', text: 'P = 294 / 2,0 ≈ 147 W.' },
        { label: '4. Jämför', text: 'Samma arbete på kortare tid ger högre effekt.' },
        { label: '5. Slutsats', text: 'Effekt anger hur snabbt arbetet utförs.' },
      ],
    },
    connections: [
      'Arbete och effekt knyter ihop mekanik med el och samhällets energianvändning.',
      'Kapitlet förbereder arbetet med energisystem, verkningsgrad och effektberäkningar i åk 9.',
    ],
    summary: [
      'Arbete är kraft gånger sträcka i kraftens riktning, och energi är förmågan att utföra arbete. Rörelseenergi ökar kvadratiskt med hastigheten.',
      'Effekt är energi per tid, och verkningsgrad anger hur stor del som blir nyttig energi.',
    ],
    exam: [
      'Kunna beräkna arbete.',
      'Kunna förklara när inget arbete utförs.',
      'Kunna beräkna rörelseenergi och lägesenergi.',
      'Kunna beräkna effekt.',
      'Kunna förklara vad verkningsgrad är.',
      'Kunna resonera om energiförluster i ett system.',
    ],
    process: {
      title: 'Räkna på arbete, energi och effekt',
      steps: [
        { label: '1. Bestäm kraften', text: 'Ta reda på den kraft som utför arbetet och i vilken riktning den verkar jämfört med rörelsen.' },
        { label: '2. Bestäm sträckan', text: 'Mät hur långt föremålet förflyttas i kraftens riktning. Kraft vinkelrätt mot rörelsen utför inget arbete.' },
        { label: '3. Beräkna arbetet', text: 'Multiplicera kraften med sträckan. Arbetet anges i joule, och en newton gånger en meter ger en joule.' },
        { label: '4. Bestäm tiden', text: 'Mät den tid arbetet utfördes under. Effekt jämför hur snabbt energin omvandlas.' },
        { label: '5. Beräkna effekten', text: 'Dividera arbetet med tiden. Effekten anges i watt, och en watt är en joule per sekund.' },
        { label: '6. Kontrollera energin', text: 'Jämför tillförd och nyttig energi. Skillnaden är förluster, oftast värme, och verkningsgraden blir nyttig delat med tillförd.' },
      ],
      note: 'Arbete och energi mäts i joule, effekt i watt. En maskin med hög effekt hinner utföra mer arbete på samma tid men behöver inte ha högre verkningsgrad.',
    },
    model: {
      title: 'Modell: arbete, effekt och rörelseenergi',
      formula: 'W = F · s        P = W / t        E(k) = m · v² / 2',
      symbols: [
        { symbol: 'W', meaning: 'arbete i joule' },
        { symbol: 'F', meaning: 'kraft i newton, riktad längs rörelsen' },
        { symbol: 'P', meaning: 'effekt i watt' },
        { symbol: 'E(k)', meaning: 'rörelseenergi i joule' },
      ],
      note: 'Rörelseenergin växer med kvadraten på hastigheten. En fördubbling av hastigheten kräver därför fyra gånger så mycket energi.',
    },
    misconceptions: [
      { myth: 'Att hålla en tung väska stilla är att utföra arbete.', correction: 'Arbete kräver förflyttning i kraftens riktning. Att hålla stilla kostar energi i kroppen men utför inget fysikaliskt arbete på väskan.' },
      { myth: 'Effekt och energi är samma sak.', correction: 'Energi är förmågan att utföra arbete, effekt är hur snabbt det sker. En liten motor kan utföra samma arbete som en stor, men det tar längre tid.' },
      { myth: 'Energi försvinner när den används.', correction: 'Energin bevaras men omvandlas till former som är svårare att använda, oftast värme. Det är användbarheten som minskar, inte mängden energi.' },
      { myth: 'Rörelseenergin fördubblas när hastigheten fördubblas.', correction: 'Rörelseenergin är proportionell mot kvadraten på hastigheten. Vid dubbel hastighet blir rörelseenergin fyra gånger så stor, vilket ger mycket längre bromssträcka.' },
    ],

    pitfall: {
      myth: 'Att man utför arbete så snart man håller emot en kraft och att effekt är samma sak som energi.',
      correction: 'Arbete kräver förflyttning i kraftens riktning, och effekt är energi per tid.',
    },
    inquiry: 'Mät hur lång tid det tar att dra en vagn en sträcka med olika kraft och beräkna effekten.',
    assessment: 'Du visar att du kan området när du kan beräkna och förklara arbete, energi och effekt.',
  },

  'Värme, temperatur och fasomvandlingar': {
    figures: ['smaltkurva'],
    intro: [
      'Temperatur beskriver partiklarnas genomsnittliga rörelseenergi, medan värme är energi som förflyttas på grund av temperaturskillnad. Vid fasomvandlingar ändras inte temperaturen trots att energi tillförs.',
      'I det här kapitlet lär du dig beräkna värmemängder och förklara ledning, strömning och strålning.',
    ],
    parts: [
      {
        heading: 'Värmekapacitet',
        paragraphs: [
          'Hur mycket ett ämne värms beror på dess massa, värmekapacitet och temperaturskillnad. Vatten har hög värmekapacitet, vilket gör att det tar lång tid att värma och att det lagrar mycket värme.',
          'Värmemängd beräknas som massa gånger värmekapacitet gånger temperaturändring. Beräkningen används vid energiberäkningar i hem, laborationer och klimatmodeller.',
          'Värmekapacitet anger hur mycket energi som behövs för att värma ett kilogram av ett ämne en kelvin. Vatten har hög värmekapacitet jämfört med metall.',
          'Därför värms vatten långsamt och svalnar långsamt. Egenskapen utnyttjas i radiatorer och i vattensäckar som håller värmen länge.',
          'En termos minskar värmeöverföringen genom att ha vakuum mellan två väggar. Utan luft kan värmen inte ledas eller strömma mellan väggarna.',
          'Samma energimängd ger olika temperaturökning beroende på ämne och massa. Därför stiger temperaturen snabbare i en liten mängd vatten än i en stor.',
        ],
      },
      {
        heading: 'Fasomvandlingar',
        paragraphs: [
          'Vid smältning och kokning tillförs energi utan att temperaturen stiger, eftersom energin används för att bryta bindningar mellan partiklarna. Vid stelning och kondensering avges motsvarande energi.',
          'Därför kan is hålla drycken kall länge och svett kyla kroppen. Fasomvandlingarnas energi är betydligt större än den energi som krävs för att ändra temperaturen inom samma fas.',
          'Vid smältning övergår fast ämne till vätska, vid stelning det motsatta. Vid kokning bildas gas i hela vätskan, medan avdunstning sker från ytan.',
          'Energin som behövs vid fasbytet kallas smältvärme eller ångningsvärme. Ångningsvärmet för vatten är betydligt större än smältvärmet.',
          'Sublimering innebär att ett fast ämne övergår direkt till gas. Torris gör så, och det är därför den bildar dimma utan att smälta till vätska.',
          'Fryspunkt och kokpunkt påverkas av trycket. Under vakuum kokar vatten vid rumstemperatur, vilket används vid viss livsmedelstorkning.',
          'När vattenånga kondenserar avges den lagrade energin igen. Det är därför ånga ger svåra brännskador, eftersom den avger mycket energi vid huden.',
        ],
      },
      {
        heading: 'Värmetransport',
        paragraphs: [
          'Värme transporteras genom ledning i fasta material, genom strömning i vätskor och gaser och genom strålning utan medium. Därför fungerar isolering bäst när den begränsar alla tre.',
          'Vakuum stoppar ledning och strömning men inte strålning, vilket förklarar termosens silverbeläggning. God isolering minskar energianvändningen och är central i byggnader.',
          'Värme överförs genom ledning, strömning och strålning. I fasta material dominerar ledning, i vätskor och gaser strömning.',
          'Varm luft stiger eftersom densiteten minskar. Det driver rumsluftens cirkulation och förklarar varför element placeras under fönster.',
          'Alla föremål strålar värme, och strålningen ökar med temperaturen. En varm kaffekopp strålar ut energi även om luften står stilla.',
          'Vakuum hindrar ledning och strömning men stoppar inte strålning. Därför har en termos en reflekterande yta på insidan av glaset.',
          'Klåder värmer inte i sig utan minskar värmeöverföringen från kroppen. Luftlagren i tyget isolerar bättre än en tunn och tät jacka.',
        ],
      },
    ],
    concepts: [
      { term: 'temperatur', text: 'Mått på partiklarnas genomsnittliga rörelseenergi.' },
      { term: 'värme', text: 'Energi som förflyttas på grund av temperaturskillnad.' },
      { term: 'värmekapacitet', text: 'Hur mycket energi som krävs för att värma ett kilogram en grad.' },
      { term: 'fasomvandling', text: 'Övergång mellan fast, flytande och gasform.' },
      { term: 'strålning', text: 'Värmetransport med elektromagnetisk strålning utan medium.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna värmemängd',
      steps: [
        { label: '1. Läs data', text: '2,0 kg vatten värms från 15 till 85 grader.' },
        { label: '2. Använd formeln', text: 'Q = 2,0 · 4,18 · 70.' },
        { label: '3. Beräkna', text: 'Q ≈ 585 kJ.' },
        { label: '4. Jämför med effekt', text: 'En kokplatta på 2 kW behöver cirka 5 minuter om all energi tas upp.' },
        { label: '5. Slutsats', text: 'Förluster gör att tiden i praktiken blir längre.' },
      ],
    },
    connections: [
      'Värme knyter ihop energi, materia och samhällets energianvändning i byggnader och transporter.',
      'Kapitlet förbereder arbetet med termodynamik och energikvalitet i åk 9.',
    ],
    summary: [
      'Temperatur är partiklarnas rörelseenergi och värme är energi i rörelse. Värmemängd beräknas med massa, värmekapacitet och temperaturändring.',
      'Vid fasomvandlingar stannar temperaturen medan energi lagras eller avges, och värme transporteras genom ledning, strömning och strålning.',
    ],
    exam: [
      'Kunna skilja på temperatur och värme.',
      'Kunna beräkna värmemängd.',
      'Kunna förklara varför temperaturen inte stiger vid kokning.',
      'Kunna ge exempel på ledning, strömning och strålning.',
      'Kunna förklara varför vatten lagrar mycket värme.',
      'Kunna resonera om hur isolering minskar energiförluster.',
    ],
    process: {
      title: 'Beräkna energi vid uppvärmning och fasbyte',
      steps: [
        { label: '1. Bestäm ämnet', text: 'Ta reda på vilket ämne som värms och slå upp dess värmekapacitet och eventuella smältvärme.' },
        { label: '2. Bestäm massan', text: 'Väg eller beräkna massan i kilogram. Värmekapaciteten anges per kilogram och kelvin.' },
        { label: '3. Bestäm temperaturändringen', text: 'Beräkna skillnaden mellan sluttemperatur och starttemperatur. En temperaturändring är lika stor i kelvin som i grader celsius.' },
        { label: '4. Beräkna energin', text: 'Multiplicera massa, värmekapacitet och temperaturändring. Resultatet blir energi i joule.' },
        { label: '5. Lägg till fasbytet', text: 'Vid smältning eller kokning stannar temperaturen medan energin går åt. Använd då massan gånger smältvärmet eller ångningsvärmet.' },
        { label: '6. Summera och kontrollera', text: 'Addera delstegen och jämför med ett rimligt värde. Vatten kräver mycket energi för att värmas, vilket förklarar varför kastruller tar tid.' },
      ],
      note: 'Under ett fasbyte ändras inte temperaturen trots att energi tillförs. Energin används i stället till att bryta bindningar mellan partiklarna.',
    },
    model: {
      title: 'Modell: värmemängd och fasomvandling',
      formula: 'Q = c · m · ΔT        Q = m · L',
      symbols: [
        { symbol: 'Q', meaning: 'tillförd eller avgiven energi i joule' },
        { symbol: 'c', meaning: 'specifik värmekapacitet i joule per kilogram och kelvin' },
        { symbol: 'm', meaning: 'massa i kilogram' },
        { symbol: 'L', meaning: 'specifikt smältvärme eller ångningsvärme i joule per kilogram' },
      ],
      note: 'Vattens värmekapacitet är 4,2 kilojoule per kilogram och kelvin, vilket är högt jämfört med många andra ämnen. Därför fungerar vatten bra som kylmedel.',
    },
    misconceptions: [
      { myth: 'Temperaturen stiger hela tiden när is smälter.', correction: 'Under smältningen ligger temperaturen kvar på noll grader celsius. Först när all is blivit vatten stiger temperaturen igen.' },
      { myth: 'Kokande vatten har alltid hundra grader.', correction: 'Kokpunkten beror på lufttrycket. På hög höjd kokar vattnet vid lägre temperatur, vilket gör att maten tar längre tid att koka.' },
      { myth: 'Värme och temperatur är samma storhet.', correction: 'Temperatur anger hur varmt något är, värme är energi som förs över på grund av temperaturskillnad. En hink varmt vatten innehåller mer värmeenergi än en tesked.' },
      { myth: 'Metall känns kallare för att den har lägre temperatur än trä i samma rum.', correction: 'Båda har rumstemperatur. Metall leder värme bättre och drar snabbare bort värme från huden, vilket upplevs som kallt.' },
    ],

    pitfall: {
      myth: 'Att värme och temperatur är samma sak och att temperaturen alltid stiger när energi tillförs.',
      correction: 'Värme är energi i förflyttning, och vid fasomvandling stiger inte temperaturen.',
    },
    inquiry: 'Mät hur lång tid det tar att smälta is i vatten och jämför med tiden för att värma samma mängd vatten.',
    assessment: 'Du visar att du kan området när du kan förklara och beräkna värme och fasomvandlingar.',
  },

  'Tryck i vätskor och gaser': {
    figures: ['tryck-djup'],
    intro: [
      'Tryck är kraft per yta och påverkar allt från badbollar till flygplan. I vätskor ökar trycket med djupet, och i gaser beror trycket på partiklarnas kollisioner med behållaren.',
      'I det här kapitlet lär du dig beräkna tryck och förklara varför föremål flyter eller sjunker.',
    ],
    parts: [
      {
        heading: 'Tryck och djup',
        paragraphs: [
          'Tryck beräknas som kraft dividerat med area och mäts i pascal. Samma kraft ger högre tryck om ytan är liten, vilket förklarar varför en nål lätt tränger igenom tyg.',
          'I en vätska ökar trycket med djupet eftersom tyngden av vätskan ovanför ökar. Trycket verkar åt alla håll och är lika stort på samma djup oberoende av kärlets form.',
          'Tryck definieras som kraft per yta och anges i pascal. Samma kraft ger högre tryck om ytan är liten, vilket förklarar varför en nål tränger igenom lätt.',
          'I en vätska ökar trycket med djupet eftersom vätskan ovanifrån pressar nedåt. Trycket verkar dock åt alla håll, även uppåt och i sidled.',
          'Dykare märker tryckökningen i öronen redan på några meters djup. Vid tio meter har trycket ungefär fördubblats jämfört med ytan.',
          'Trycket i en vätska beror inte på behållarens form. En smal cylinder och en stor bassäng med samma vattendjup har samma tryck vid botten.',
          'En hydraulisk lyft använder tryckets likhet i en sluten vätska. En liten kraft på en liten yta ger en stor kraft på en större yta.',
        ],
      },
      {
        heading: 'Lufttryck',
        paragraphs: [
          'Lufttrycket vid havsnivån är cirka 101 kPa och beror på att luftens partiklar kolliderar med ytor. Luften har massa, och därför minskar trycket med höjden.',
          'Lufttrycket påverkar kokpunkten: på hög höjd kokar vatten vid lägre temperatur eftersom trycket är lägre. Det är därför matlagning tar längre tid i berg.',
          'Lufttrycket orsakas av att luftens partiklar kolliderar med ytor. Det minskar med höjden eftersom det blir färre partiklar ovanför.',
          'En barometer mäter lufttrycket, och förändringar i trycket används för väderprognoser. Fallande tryck brukar följas av sämre väder.',
          'Lufttrycket pressar på alla ytor omkring oss, men vi märker det inte eftersom trycket inuti kroppen är ungefär lika stort.',
          'Trycket mäts ofta i hektopascal, där normaltrycket vid havsnivå är omkring 1013. Vid kraftiga lågtryck kan värdet sjunka under 980.',
          'Sugrör fungerar genom att trycket i munnen sänks och lufttrycket ovanför drycken pressar upp vätskan. I vakuum skulle sugröret inte fungera.',
        ],
      },
      {
        heading: 'Arkimedes princip och flytkraft',
        paragraphs: [
          'Ett föremål i vätska påverkas av en uppåtriktad flytkraft som är lika stor som tyngden av den undanträngda vätskan. Föremålet flyter om flytkraften kan bli lika stor som dess tyngd.',
          'Därför flyter en farkost av stål men sjunker en kompakt stålkub, och därför påverkas kroppar i vatten av mindre tyngdkänsla. Flytkraften beror på vätskans densitet, inte på föremålets form ensam.',
          'Arkimedes princip säger att lyftkraften motsvarar tyngden av den vätska som föremålet tränger undan. Principen gäller både i vätskor och i gaser.',
          'Ett föremål flyter när medeldensiteten är lägre än vätskans. Därför flyter is på vatten, eftersom is har lägre densitet än flytande vatten.',
          'En ubåt reglerar sin densitet genom att fylla barlasttankar med vatten eller luft. Då kan den dyka och stiga utan att ändra form.',
          'Ett föremål som hålls under ytan känns lättare eftersom lyftkraften verkar uppåt. En sten på tio newton kan väga sju newton under vatten.',
        ],
      },
    ],
    concepts: [
      { term: 'tryck', text: 'Kraft per area, mätt i pascal.' },
      { term: 'lufttryck', text: 'Det tryck som luftens tyngd och partikelrörelse ger.' },
      { term: 'flytkraft', text: 'Uppåtriktad kraft från en vätska på ett nedsänkt föremål.' },
      { term: 'undanträngd vätska', text: 'Den vätska som ett föremål tar plats för när det sänks ned.' },
      { term: 'densitet', text: 'Massa per volym, som avgör om ett ämne flyter.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna tryck',
      steps: [
        { label: '1. Bestäm kraften', text: 'En låda med tyngden 240 N vilar på golvet.' },
        { label: '2. Mät ytan', text: 'Kontaktytan är 0,30 m².' },
        { label: '3. Beräkna', text: 'p = 240 / 0,30 = 800 Pa.' },
        { label: '4. Variera ytan', text: 'Om ytan halveras fördubblas trycket.' },
        { label: '5. Slutsats', text: 'Trycket beror av både kraft och area.' },
      ],
    },
    connections: [
      'Tryck knyter ihop mekanik med vätskor, gaser och praktisk teknik som hydraulik och flygning.',
      'Kapitlet förbereder arbetet med strömning, densitet och flytkraft i åk 9.',
    ],
    summary: [
      'Tryck är kraft per area och ökar med djupet i vätskor. Lufttrycket minskar med höjden och påverkar kokpunkten.',
      'Flytkraften är lika stor som tyngden av den undanträngda vätskan, och densitet avgör om ett föremål flyter.',
    ],
    exam: [
      'Kunna beräkna tryck.',
      'Kunna förklara varför trycket ökar med djupet.',
      'Kunna förklara vad lufttryck beror på.',
      'Kunna formulera Arkimedes princip.',
      'Kunna förklara varför en båt av stål flyter.',
      'Kunna resonera om kokpunkt på hög höjd.',
    ],
    process: {
      title: 'Beräkna tryck i vätska och gas',
      steps: [
        { label: '1. Bestäm djupet', text: 'Mät djupet från vätskeytan ned till den punkt där trycket ska beräknas. Trycket ökar linjärt med djupet.' },
        { label: '2. Slå upp densiteten', text: 'Ta reda på vätskans densitet. Sötvatten ligger nära tusen kilogram per kubikmeter och havsvatten något högre.' },
        { label: '3. Beräkna vätsketrycket', text: 'Multiplicera densitet, tyngdacceleration och djup. Resultatet anges i pascal.' },
        { label: '4. Lägg till lufttrycket', text: 'Det totala trycket är summan av vätsketrycket och lufttrycket ovan ytan. Vid ytan är trycket lika med lufttrycket.' },
        { label: '5. Beräkna lyftkraften', text: 'Multiplicera den undanträngda vätskans volym med densitet och tyngdacceleration. Det ger lyftkraften enligt Arkimedes princip.' },
        { label: '6. Jämför med tyngden', text: 'Jämför lyftkraft med föremålets tyngd. Är lyftkraften större flyter föremålet, annars sjunker det.' },
      ],
      note: 'Tryck anges i pascal, och en pascal är en newton per kvadratmeter. Lufttrycket vid havsnivå är ungefär hundra kilopascal.',
    },
    model: {
      title: 'Modell: vätsketryck och lyftkraft',
      formula: 'p = ρ · g · h        F(lyft) = ρ · V · g',
      symbols: [
        { symbol: 'p', meaning: 'tryck i pascal' },
        { symbol: 'ρ', meaning: 'vätskans densitet i kilogram per kubikmeter' },
        { symbol: 'h', meaning: 'djup under vätskeytan i meter' },
        { symbol: 'V', meaning: 'undanträngd volym i kubikmeter' },
      ],
      note: 'Lyftkraften beror på den undanträngda vätskans tyngd, inte på föremålets massa. Ett föremål med låg densitet tränger undan mindre vätska än sin egen vikt och flyter.',
    },
    misconceptions: [
      { myth: 'Trycket beror på hur mycket vätska som finns totalt.', correction: 'Vätsketrycket beror bara på densitet och djup. En smal och en vid behållare med samma djup har samma tryck på botten.' },
      { myth: 'Tunga föremål sjunker alltid och lätta flyter alltid.', correction: 'Det är densiteten som avgör. En stor och tung båt flyter om hennes medeldensitet är lägre än vattnets, medan en liten spik sjunker.' },
      { myth: 'Lufttrycket verkar bara nedåt.', correction: 'Gasers tryck verkar åt alla håll. Det är därför en ballong hålls rund och inte trycks ihop uppifrån.' },
      { myth: 'Vakuum suger in föremål.', correction: 'Vakuum suger inte. Det är det omgivande trycket som pressar saker in i ett område med lägre tryck, som när en sugpropp fäster.' },
    ],

    pitfall: {
      myth: 'Att tunga föremål alltid sjunker och att trycket beror på kärlets form.',
      correction: 'Densiteten avgör flytförmågan, och trycket beror på djupet, inte på formen.',
    },
    inquiry: 'Mät hur mycket en vagn trycks ned i sand med olika kontaktyta och förklara skillnaden.',
    assessment: 'Du visar att du kan området när du kan beräkna tryck och förklara flytkraft.',
  },

  'Ljud som vågrörelse': {
    figures: ['ljudvag'],
    intro: [
      'Ljud är en tryckvåg som breder ut sig genom ett medium. Frekvensen bestämmer tonhöjden och amplituden ljudstyrkan, medan ljudets hastighet beror på materialet.',
      'I det här kapitlet lär du dig om frekvens, våglängd, resonans och hörselskydd.',
    ],
    parts: [
      {
        heading: 'Frekvens och våglängd',
        paragraphs: [
          'Frekvensen anges i hertz och motsvarar antal svängningar per sekund. Ju högre frekvens, desto högre ton. Människan hör ungefär 20 Hz till 20 kHz.',
          'Våglängden är avståndet mellan två lika punkter i vågen och beror på hastighet och frekvens. Ljud färdas cirka 340 m/s i luft och snabbare i vatten och stål.',
          'En våg beskrivs av frekvens, våglängd och amplitud. Amplituden avgör hur stark vågen är, frekvensen bestämmer tonhöjden för ljud.',
          'En ton med frekvensen 440 hertz kallas kammartonen och används för stämning av instrument. En fördubbling till 880 hertz upplevs som samma ton en oktav högre.',
          'Ljudhastigheten beror på mediet och temperaturen. I varm luft går ljudet något snabbare eftersom partiklarna rör sig fortare.',
          'En ton består oftast av grundton och övertoner. Klangfärgen, som skiljer en fiol från en flöjt, beror på hur starka övertonerna är.',
        ],
      },
      {
        heading: 'Ljudstyrka och buller',
        paragraphs: [
          'Ljudstyrka mäts i decibel på en logaritmisk skala. En ökning med 10 dB motsvarar ungefär en tiofaldig ökning av ljudintensiteten, vilket gör att höga nivåer snabbt blir skadliga.',
          'Långvarig exponering över 85 dB kan ge hörselskador, och därför behövs hörselskydd vid konserter och i bullriga miljöer. Buller påverkar också sömn och koncentration.',
          'Ljudstyrka mäts i decibel och skalan är logaritmisk. En viskning ligger kring trettio decibel, medan en konsert kan nå hundra.',
          'Långvarig exponering över åttio decibel kan ge hörselskada. Därför finns riktvärden på arbetsplatser och krav på hörselskydd.',
          'Buller påverkar även koncentration och sömn, inte bara hörseln. Dämpning med mjuka material och avstånd till källan minskar nivån.',
          'Hörseln skadas lättast av ljud i det frekvensområde där den är känsligast. Därför är en hög ton ofta obehagligare än en lika stark låg ton.',
          'Öronproppar sänker ljudnivån med ungefär tjugo till trettio decibel om de sätts in rätt. Hörselskydd över öronen dämpar något mer i låga frekvenser.',
        ],
      },
      {
        heading: 'Resonans och tillämpningar',
        paragraphs: [
          'Resonans uppstår när ett föremål träffas av en frekvens som stämmer med dess egenfrekvens, vilket ger stor svängning. Det används i musikinstrument men kan också skada konstruktioner.',
          'Ultraljud används i medicinsk diagnostik och för rengöring, medan ekokortning bygger på reflektion av ljudvågor. Därför är ljudets vågegenskaper användbara i både teknik och medicin.',
          'Resonans uppstår när ett föremål träffas av en frekvens som stämmer med dess egen svängningsfrekvens. Svängningen förstärks då kraftigt.',
          'Ett glas kan spricka av en ton med rätt frekvens, och en bro kan svaja av taktfasta steg. Konstruktörer undviker därför frekvenser som ger resonans.',
          'Ultraljud används för avbildning och rengöring eftersom det ligger över hörselns område. Ekot från ultraljudet ger bilder av organ och foster.',
          'Musikinstrument bygger på resonans i strängar, luftpelare eller trummor. Kroppens form förstärker de frekvenser som hör till instrumentets toner.',
          'Högtalarlådan är konstruerad för att undvika oönskad resonans. Dämpmaterial inuti minskar stående vågor som annars ger grumligt ljud.',
        ],
      },
    ],
    concepts: [
      { term: 'frekvens', text: 'Antal svängningar per sekund, mätt i hertz.' },
      { term: 'våglängd', text: 'Avståndet mellan två på varandra följande lika punkter i en våg.' },
      { term: 'amplitud', text: 'Vågens största utslag, som avgör ljudstyrkan.' },
      { term: 'decibel', text: 'Logaritmisk enhet för ljudstyrka.' },
      { term: 'resonans', text: 'Stor svängning när ett föremål träffas av sin egenfrekvens.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna våglängd',
      steps: [
        { label: '1. Läs frekvensen', text: 'En ton har frekvensen 440 Hz.' },
        { label: '2. Läs ljudhastigheten', text: 'Ljudet går 340 m/s i luft.' },
        { label: '3. Använd sambandet', text: 'Våglängd = hastighet / frekvens.' },
        { label: '4. Beräkna', text: '340 / 440 ≈ 0,77 m.' },
        { label: '5. Slutsats', text: 'Högre frekvens ger kortare våglängd.' },
      ],
    },
    connections: [
      'Ljud knyter ihop vågrörelser med musik, teknik och hälsa och förbereder arbetet med ljus som våg.',
      'Kapitlet förbereder arbetet med interferens och vågekvationer i åk 9.',
    ],
    summary: [
      'Ljud är en tryckvåg där frekvensen ger tonhöjd och amplituden ljudstyrka. Ljudhastigheten beror på mediet.',
      'Decibelskalan är logaritmisk, och långvarig exponering över 85 dB kan ge hörselskador. Resonans kan ge stora svängningar.',
    ],
    exam: [
      'Kunna förklara vad frekvens och amplitud betyder för ljudet.',
      'Kunna beräkna våglängd ur frekvens och hastighet.',
      'Kunna förklara varför ljud behöver ett medium.',
      'Kunna förklara vad decibel är.',
      'Kunna ge exempel på hörselskadlig ljudnivå.',
      'Kunna förklara vad resonans innebär.',
    ],
    process: {
      title: 'Beräkna och tolka en ljudvåg',
      steps: [
        { label: '1. Bestäm frekvensen', text: 'Läs av frekvensen i hertz från en tongenerator eller ett spektrum. Den anger antalet svängningar per sekund.' },
        { label: '2. Slå upp ljudhastigheten', text: 'Ljudhastigheten i luft är ungefär 340 meter per sekund vid rumstemperatur och ökar i vatten och stål.' },
        { label: '3. Beräkna våglängden', text: 'Dividera ljudhastigheten med frekvensen. Låga toner får lång våglängd och höga toner kort.' },
        { label: '4. Bedöm hörbarheten', text: 'Jämför frekvensen med hörselns område, ungefär 20 till 20 000 hertz. Yngre hör högre toner bättre än äldre.' },
        { label: '5. Mät ljudnivån', text: 'Ange ljudnivån i decibel med en ljudnivåmätare. Skalan är logaritmisk, så tio decibel mer motsvarar tio gånger högre intensitet.' },
        { label: '6. Välj skydd', text: 'Jämför nivån med riktvärden och välj hörselskydd vid behov. Korta men starka ljud kan skada hörseln lika mycket som långvarig exponering.' },
      ],
      note: 'Ljud behöver ett medium och kan inte fortplantas i vakuum. I rymden finns därför ingen ljudkuliss, trots att filmer ofta låter påskina det.',
    },
    model: {
      title: 'Modell: våglängd och frekvens',
      formula: 'v = f · λ        λ = v / f',
      symbols: [
        { symbol: 'v', meaning: 'vågens hastighet i meter per sekund' },
        { symbol: 'f', meaning: 'frekvens i hertz, svängningar per sekund' },
        { symbol: 'λ', meaning: 'våglängd i meter, avståndet mellan två trycktoppar' },
        { symbol: 'dB', meaning: 'decibel, logaritmisk enhet för ljudnivå' },
      ],
      note: 'Frekvensen bestäms av källan och ändras inte när ljudet går in i ett annat medium. Våglängden ändras däremot, eftersom hastigheten ändras.',
    },
    misconceptions: [
      { myth: 'Ljud färdas snabbare i tunna medier eftersom det är mindre motstånd.', correction: 'Ljud går snabbare i täta medier som vatten och stål, eftersom partiklarna ligger nära varandra och kan föra rörelsen vidare effektivt.' },
      { myth: 'Starkare ljud har alltid högre frekvens.', correction: 'Frekvens och ljudstyrka är två olika egenskaper. En stark bas har låg frekvens, och en svag pip kan ha hög frekvens.' },
      { myth: 'Dubbelt så många decibel betyder dubbelt så starkt ljud.', correction: 'Decibelskalan är logaritmisk. En ökning med tio decibel motsvarar ungefär tio gånger högre ljudintensitet, inte dubbelt.' },
      { myth: 'Hörselskador kommer bara av enstaka mycket starka ljud.', correction: 'Långvarig exponering för måttligt starka ljud kan också skada hörseln. Skadan är oftast bestående eftersom hårcellerna inte bildas på nytt.' },
    ],

    pitfall: {
      myth: 'Att ljud kan färdas i vakuum och att dubbelt så hög decibel betyder dubbelt så starkt ljud.',
      correction: 'Ljud kräver ett medium, och decibelskalan är logaritmisk så 10 dB mer är cirka tio gånger starkare.',
    },
    inquiry: 'Mät resonansfrekvensen för en vattenfylld flaska och förklara hur vattennivån påverkar tonen.',
    assessment: 'Du visar att du kan området när du kan förklara ljudets egenskaper och beräkna våglängd.',
  },

  'Ljus, speglar och linser': {
    figures: ['brytning','linsavbildning'],
    intro: [
      'Ljus utbreder sig rätlinjigt, reflekteras mot ytor och bryts när det går mellan material. Med speglar och linser kan ljuset riktas och bilder skapas.',
      'I det här kapitlet lär du dig om reflektion, brytning och hur en bild uppstår i en lins.',
    ],
    parts: [
      {
        heading: 'Reflektion',
        paragraphs: [
          'Vid reflektion är infallsvinkeln lika stor som reflektionsvinkeln, mätt mot normalen. En plan spegel ger en skenbild som är lika stor som föremålet och lika långt bakom spegeln.',
          'En konkav spegel kan samla ljus och ge förstorad bild, medan en konvex sprider ljuset och ger vid vinkel. Därför används olika speglar i strålkastare, backspeglar och butikssäkerhet.',
          'Vid reflektion gäller att infallsvinkel och reflektionsvinkel är lika stora, mätta mot normalen. Plan spegel ger en skenbild som ligger lika långt bakom spegeln som föremålet ligger framför.',
          'En konkav spegel samlar ljuset och kan ge en verklig bild, medan en konvex sprider ljuset och ger en mindre skenbild med vidare synfält.',
          'Strålkastare och ficklampor använder en reflektor bakom ljuskällan för att rikta ljuset framåt. Reflektorn samlar ljus som annars skulle gå förlorat åt sidorna.',
        ],
      },
      {
        heading: 'Brytning',
        paragraphs: [
          'När ljus går från luft till vatten ändras hastigheten och riktningen, vilket kallas brytning. Ljuset böjs mot normalen när det går in i ett tätare medium.',
          'Brytning förklarar varför en pinne ser bruten ut i vatten och hur en lins kan samla ljus. Vid stor infallsvinkel kan totalreflektion uppstå, vilket används i fiberoptik.',
          'Brytning sker när ljus går mellan medier med olika brytningsindex. Ljuset ändrar riktning eftersom hastigheten ändras, och vid sned infallsvinkel blir ändringen tydlig.',
          'Vid gång från vatten till luft kan ljuset reflekteras helt om vinkeln blir för stor. Fenomenet kallas totalreflektion och används i fiberkablar.',
          'Prismor delar upp vitt ljus i färger eftersom brytningsindex skiljer sig mellan våglängder. Regnbågen bildas på samma sätt i vattendroppar.',
          'Ögat uppfattar ett föremål i vattnet på en annan plats än där det finns, eftersom ljuset bryts vid ytan. Därför ser en fisk grundare ut än den är.',
        ],
      },
      {
        heading: 'Linser och bilder',
        paragraphs: [
          'En konvex lins samlar ljuset i en brännpunkt och kan ge en verklig bild som kan fångas på en skärm. En konkav lins sprider ljuset och ger en mindre skenbild.',
          'Ögats lins ställer in skärpan genom att ändra form. När ögat inte kan fokusera rätt uppstår när- eller översynthet, som kan korrigeras med glasögon.',
          'En samlingslins är tjockast på mitten och samlar parallellt ljus i brännpunkten. En spridningslins är tunnast på mitten och ger en skenbild.',
          'Avståndet från linsen till föremålet avgör var bilden hamnar. Flyttas föremålet närmare linsen flyttas bilden längre bort.',
          'Ögat fungerar som en samlingslins som avbildar omgivningen på näthinnan. När avståndet ändras anpassar ögats lins sin brännvidd, vilket kallas ackommodation.',
          'En projektor använder en samlingslins för att skapa en verklig och förstorad bild på duken. Avståndet mellan lins och föremål justeras så att bilden blir skarp.',
          'När föremålet står innanför brännpunkten blir bilden skenbar och förstorad. Det är principen för ett förstoringsglas.',
        ],
      },
    ],
    concepts: [
      { term: 'reflektion', text: 'När ljus studsar mot en yta.' },
      { term: 'brytning', text: 'När ljus ändrar riktning vid övergång mellan två material.' },
      { term: 'brännpunkt', text: 'Punkten där en konvex lins samlar parallella ljusstrålar.' },
      { term: 'verklig bild', text: 'Bild som kan fångas på en skärm.' },
      { term: 'totalreflektion', text: 'När ljus inte kan lämna ett tätare medium utan reflekteras helt.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en lins',
      steps: [
        { label: '1. Rikta ljuset', text: 'Låt parallella strålar träffa en konvex lins.' },
        { label: '2. Hitta fokus', text: 'Strålarna samlas i brännpunkten.' },
        { label: '3. Mät avståndet', text: 'Brännvidden mäts från linsens centrum.' },
        { label: '4. Variera', text: 'En starkare lins har kortare brännvidd.' },
        { label: '5. Slutsats', text: 'Brännvidden beskriver linsens förmåga att samla ljus.' },
      ],
    },
    connections: [
      'Optik knyter ihop vågrörelser med ögats funktion, kamera och fiberoptik.',
      'Kapitlet förbereder arbetet med vågor, interferens och optiska instrument i åk 9.',
    ],
    summary: [
      'Vid reflektion är infallsvinkeln lika stor som reflektionsvinkeln. Vid brytning ändras ljusets riktning när hastigheten ändras.',
      'Konvexa linser samlar ljus och kan ge verkliga bilder, konkava sprider ljus. Totalreflektion används i fiberoptik.',
    ],
    exam: [
      'Kunna förklara reflektionslagen.',
      'Kunna förklara varför ljus bryts.',
      'Kunna skilja på konvex och konkav lins.',
      'Kunna förklara vad en verklig bild är.',
      'Kunna ge exempel på totalreflektion.',
      'Kunna resonera om hur glasögon korrigerar synfel.',
    ],
    process: {
      title: 'Följ ljuset genom en optisk uppställning',
      steps: [
        { label: '1. Rita en ljusstråle', text: 'Markera strålens riktning mot ytan och rita en normal, det vill säga en linje vinkelrät mot ytan i infallspunkten.' },
        { label: '2. Mät infallsvinkeln', text: 'Vinkeln mäts alltid mot normalen, inte mot ytan. Det är den vanligaste orsaken till felräkning i speglar och linser.' },
        { label: '3. Bestäm reflektionen', text: 'Vid reflektion är reflektionsvinkeln lika stor som infallsvinkeln. Strålen ligger kvar i samma plan.' },
        { label: '4. Bestäm brytningen', text: 'När ljuset går in i ett tätare medium böjs strålen mot normalen. Vid gång till tunnare medium böjs den från normalen.' },
        { label: '5. Rita avbildningen', text: 'Använd minst två strålar, till exempel en parallell och en genom brännpunkten, och låt dem skäras där bilden hamnar.' },
        { label: '6. Tolka bilden', text: 'Bedöm om bilden är verklig eller skenbar och om den är förstorad eller förminskad. Verkliga bilder kan fångas på en skärm.' },
      ],
      note: 'Brytningsindex anger hur mycket ljusets hastighet minskar i ett material. Ju större skillnad i brytningsindex, desto kraftigare böjs strålen.',
    },
    model: {
      title: 'Modell: reflektion, brytning och lins',
      formula: 'i = r        n = c / v        1/f = 1/a + 1/b',
      symbols: [
        { symbol: 'i', meaning: 'infallsvinkel mot normalen i grader' },
        { symbol: 'r', meaning: 'reflektionsvinkel mot normalen i grader' },
        { symbol: 'n', meaning: 'brytningsindex, ett dimensionslöst tal utan enhet' },
        { symbol: 'f', meaning: 'brännvidd i meter, avståndet från linsen till brännpunkten' },
      ],
      note: 'En samlingslins samlar parallella strålar i brännpunkten, medan en spridningslins får dem att divergera. Brännvidden är kortare för en starkare lins.',
    },
    misconceptions: [
      { myth: 'Ljuset böjs för att det studsar mot ytan när det går ner i vatten.', correction: 'Brytningen beror på att ljusets hastighet ändras mellan medierna. Riktningen ändras därför redan vid gränsytan, även utan reflektion.' },
      { myth: 'En spegel vänder på en bild så att höger blir vänster.', correction: 'Spegeln byter riktning på djupet, inte på sidorna. Det är därför text i en spegel ser spegelvänd ut men inte upp och ned.' },
      { myth: 'En skenbar bild finns på riktigt inne i spegeln.', correction: 'En skenbar bild kan inte fångas på en skärm eftersom ljusstrålarna inte möts där. Ögat förlängs bara strålarna bakåt.' },
      { myth: 'Allt ljus som träffar en yta reflekteras.', correction: 'En del av ljuset absorberas och omvandlas till värme. En svart yta absorberar mer än en vit, som därför blir mindre varm i solen.' },
    ],

    pitfall: {
      myth: 'Att ljus alltid går rakt igenom glas och att en spegelbild är en verklig bild.',
      correction: 'Ljus bryts vid övergångar, och en spegelbild är en skenbild som inte kan fångas på en skärm.',
    },
    inquiry: 'Mät brännvidden för två linser och jämför bildens storlek på en skärm.',
    assessment: 'Du visar att du kan området när du kan förklara reflektion, brytning och bilder i linser.',
  },

  'Elektriska kretsar och Ohms lag': {
    figures: ['krets-ohm','krets'],
    intro: [
      'I en sluten krets driver spänningen en ström genom ledare. Resistansen begränsar strömmen, och sambandet mellan storheterna beskrivs av Ohms lag.',
      'I det här kapitlet lär du dig beräkna ström, spänning och resistans och koppla kretsar i serie och parallellt.',
    ],
    parts: [
      {
        heading: 'Ström, spänning och resistans',
        paragraphs: [
          'Spänning är skillnaden i elektrisk energi per laddning och mäts i volt. Ström är laddning per tid i ampere, och resistans anger motståndet i en ledare och mäts i ohm.',
          'Ohms lag säger att strömmen är spänningen dividerad med resistansen. Därför ger högre spänning starkare ström vid samma resistans, medan längre eller tunnare ledare ger högre resistans.',
          'Elektrisk ström är ordnad rörelse av laddningar och mäts i ampere. I metaller är det elektroner som rör sig genom ledningen.',
          'Spänning är skillnaden i elektrisk energi mellan två punkter och mäts i volt. Utan spänning driver ingen ström genom en krets.',
          'Resistansen begränsar strömmen och mäts i ohm. Längre och tunnare ledning ger högre resistans, medan lägre temperatur oftast sänker den i metaller.',
          'Resistansen i en ledning beror på material, längd och tjocklek. Koppar leder bättre än järn och används därför i de flesta ledningar.',
          'Ohms lag gäller för många metalliska ledare vid konstant temperatur. För dioder och transistorer är sambandet inte linjärt.',
        ],
      },
      {
        heading: 'Serie- och parallellkoppling',
        paragraphs: [
          'I seriekoppling går samma ström genom alla komponenter och spänningarna delas upp. I parallellkoppling är spänningen lika över alla grenar och strömmarna delas upp.',
          'I hemmet är uttag parallellkopplade så att varje apparat får full spänning och kan stängas av separat. Serieskoppling används i till exempel julgransbelysning där en trasig lampa bryter kretsen.',
          'I en seriekoppling finns bara en väg för strömmen. Går en lampa sönder bryts hela kretsen och alla lampor slocknar.',
          'I en parallellkoppling har varje gren egen väg. En trasig lampa påverkar då inte de andra, vilket är fördelen med heminstallationer.',
          'Julljuskedjor finns i båda varianterna. Moderna kedjor är ofta parallellkopplade inuti sladden så att resten av kedjan fortsätter lysa.',
          'Två lika stora resistanser i serie ger dubbel resistans, medan samma två parallellt ger halva resistansen. Fler vägar ger alltså lägre motstånd.',
          'Bilens lampor är parallellkopplade, så att en trasig lampa inte släcker de andra. Samtidigt drar varje lampa egen ström från batteriet.',
        ],
      },
      {
        heading: 'Effekt och säkerhet',
        paragraphs: [
          'Effekten i en krets är produkten av spänning och ström. Hög effekt ger mer värme i ledningen, vilket är orsaken till att överbelastade grenuttag kan bli varma.',
          'Säkringar och jordfelsbrytare skyddar mot överbelastning och jordfel. Att använda rätt kablar och inte koppla för många apparater till samma uttag är enkla säkerhetsåtgärder.',
          'Effekten beräknas som spänning gånger ström. En apparat på tvåtusen watt tar betydligt mer ström än en lampa på tio watt vid samma spänning.',
          'Hög ström ger varmare ledningar eftersom effektutvecklingen i ledningen ökar med strömmen i kvadrat. Därför blir överbelastade grenuttag varma.',
          'Skyddsjord leder felström till jord om ett fel uppstår i en apparat. Jordfelsbrytaren bryter då strömmen snabbt och skyddar personer.',
          'En apparats märkeffekt anger hur mycket effekt den tar vid den spänning den är gjord för. Vid annan spänning stämmer inte värdet.',
          'Vid kortslutning blir resistansen mycket liten och strömmen mycket stor. Då utvecklas värme snabbt i ledningen, vilket är skälet till att säkringar behövs.',
        ],
      },
    ],
    concepts: [
      { term: 'spänning', text: 'Elektrisk energi per laddning, mätt i volt.' },
      { term: 'ström', text: 'Laddning som passerar per tidsenhet, mätt i ampere.' },
      { term: 'resistans', text: 'Motstånd mot ström i en ledare, mätt i ohm.' },
      { term: 'seriekoppling', text: 'Koppling där komponenterna sitter efter varandra i samma strömväg.' },
      { term: 'parallellkoppling', text: 'Koppling där komponenterna sitter i egna grenar med samma spänning.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna ström',
      steps: [
        { label: '1. Läs spänningen', text: 'Ett batteri ger 12 V.' },
        { label: '2. Läs resistansen', text: 'Lampan har 24 ohm.' },
        { label: '3. Använd Ohms lag', text: 'I = 12 / 24.' },
        { label: '4. Beräkna', text: 'I = 0,50 A.' },
        { label: '5. Slutsats', text: 'Strömmen beror av både spänning och resistans.' },
      ],
    },
    connections: [
      'Elektricitet knyter ihop energi, effekt och säkerhet i hemmet och förbereder arbetet med magnetism.',
      'Kapitlet förbereder arbetet med växelström, induktion och elkraft i åk 9.',
    ],
    summary: [
      'Ohms lag kopplar samman spänning, ström och resistans. I seriekoppling delas spänningen, i parallellkoppling delas strömmen.',
      'Effekt beräknas som spänning gånger ström, och säkringar samt jordfelsbrytare skyddar mot överbelastning och jordfel.',
    ],
    exam: [
      'Kunna förklara spänning, ström och resistans.',
      'Kunna använda Ohms lag.',
      'Kunna skilja på serie- och parallellkoppling.',
      'Kunna beräkna elektrisk effekt.',
      'Kunna förklara varför uttag i hemmet är parallellkopplade.',
      'Kunna resonera om elsäkerhet.',
    ],
    process: {
      title: 'Mät upp en elektrisk krets',
      steps: [
        { label: '1. Rita kretsschemat', text: 'Rita källa, ledningar och komponenter med vedertagna symboler innan du kopplar. Då syns fel innan de blir farliga.' },
        { label: '2. Koppla i serie med mätaren', text: 'En amperemeter kopplas i serie med komponenten så att strömmen går genom den. Felkoppling kan skada mätaren.' },
        { label: '3. Koppla parallellt för spänning', text: 'En voltmeter kopplas parallellt över komponenten. Den mäter spänningsskillnaden mellan två punkter.' },
        { label: '4. Läs av och beräkna', text: 'Beräkna resistansen som spänning delat med ström. Jämför med komponentens märkvärde.' },
        { label: '5. Kontrollera seriekoppling', text: 'I serie är strömmen lika stor överallt medan spänningarna delas. Summera delspänningarna och jämför med källans spänning.' },
        { label: '6. Kontrollera parallellkoppling', text: 'Parallellt är spänningen lika över grenarna medan strömmarna delas. Summera grenströmmarna och jämför med totalströmmen.' },
      ],
      note: 'Ohms lag gäller vid konstant temperatur. Glödlampans resistans ökar när den blir varm, vilket gör att sambandet inte är helt linjärt.',
    },
    model: {
      title: 'Modell: Ohms lag och effekt',
      formula: 'U = R · I        P = U · I        R(serie) = R₁ + R₂',
      symbols: [
        { symbol: 'U', meaning: 'spänning i volt' },
        { symbol: 'I', meaning: 'ström i ampere' },
        { symbol: 'R', meaning: 'resistans i ohm' },
        { symbol: 'P', meaning: 'effekt i watt' },
      ],
      note: 'Vid parallellkoppling blir den sammanlagda resistansen mindre än den minsta enskilda resistansen, eftersom strömmen får fler vägar.',
    },
    misconceptions: [
      { myth: 'Strömmen förbrukas i en lampa och blir mindre efter den.', correction: 'Strömmen är lika stor före och efter en komponent i en seriekoppling. Det är energin som omvandlas, inte antalet laddningar som försvinner.' },
      { myth: 'Spänning och ström är samma sak.', correction: 'Spänning är skillnaden i elektrisk energi per laddning, ström är antalet laddningar som passerar per sekund. De hänger ihop via resistansen men är olika storheter.' },
      { myth: 'En starkare batteri ger alltid mer ström i alla kretsar.', correction: 'Strömmen beror både på spänningen och resistansen. Högre spänning ger mer ström bara om resistansen är oförändrad.' },
      { myth: 'Säkringen skyddar apparaterna mot att gå sönder.', correction: 'Säkringen skyddar ledningarna mot överhettning och brand. Den bryter strömmen när den blir för stor, men skyddar inte känslig elektronik.' },
    ],

    pitfall: {
      myth: 'Att strömmen är lika stor överallt i en parallellkrets och att spänningen förbrukas av lampan.',
      correction: 'Strömmen delas mellan grenarna, och spänningen är skillnad i energi per laddning, inte något som tar slut.',
    },
    inquiry: 'Mät ström och spänning över ett motstånd och jämför med beräknad resistans.',
    assessment: 'Du visar att du kan området när du kan beräkna och koppla enkla elektriska kretsar.',
  },

  'Magnetism och elektromagnetism': {
    figures: ['magnetfalt'],
    intro: [
      'Magneter har ett nord- och en sydpol, och lika poler stöter bort varandra. Runt en strömförande ledare bildas ett magnetfält, vilket kopplar samman el och magnetism.',
      'I det här kapitlet lär du dig om magnetfält, elektromagneter och hur elmotorer fungerar.',
    ],
    parts: [
      {
        heading: 'Magnetfält',
        paragraphs: [
          'Ett magnetfält är starkast vid polerna och avtar med avståndet. Fältlinjerna går från nordpol till sydpol utanför magneten och används för att beskriva fältets riktning och styrka.',
          'Jordens magnetfält gör att en kompassnål ställer in sig mot norr. Fältet skyddar också mot laddade partiklar från solen, vilket ger norrsken nära polerna.',
          'En magnet har alltid två poler, nord och syd. Delas en magnet på mitten får båda delarna egna nord- och sydpoler.',
          'Lika poler stöter bort varandra och olika poler drar till varandra. Kompassnålen ställer in sig längs jordens magnetfält.',
          'Magnetfältet är starkast nära polerna och avtar snabbt med avståndet. Därför märks kraften bara på kort avstånd från en vanlig stavmagnet.',
          'Jordens magnetpoler ligger nära men inte exakt vid de geografiska polerna. Därför visar kompassen inte exakt mot den geografiska nordpolen.',
          'Järnfilspån i ett magnetfält bildar mönster som visar fältets form. Tätt mellan spånen betyder starkt fält, glest mellan betyder svagt.',
        ],
      },
      {
        heading: 'Elektromagneter',
        paragraphs: [
          'En strömförande spole bildar ett magnetfält som blir starkare med fler varv, högre ström och en järnkärna. Fältets riktning kan vändas genom att ändra strömriktningen.',
          'Elektromagneter används i kranar för skrot, i högtalare och i reläer eftersom de kan slås av och på. Det gör dem mer användbara än permanentmagneter i många tekniska system.',
          'En strömförande ledning skapar ett magnetfält runt sig. Böjda till en spole förstärks fältet eftersom fälten från varje varv samverkar.',
          'En järnkärna inne i spolen förstärker magnetfältet kraftigt och gör elektromagneten stark. Fältet försvinner nästan helt när strömmen bryts.',
          'Elektromagneter används i dörrlås, lyftkranar och högtalare. Fördelen är att magneten kan slås av och på och att styrkan kan regleras.',
          'Fler lindningsvarv och högre ström ger starkare magnetfält, men hög ström ger också värme i tråden. Därför finns gränser för hur stark en spole kan bli.',
        ],
      },
      {
        heading: 'Elmotorer och induktion',
        paragraphs: [
          'I en elmotor påverkas en strömförande spole i ett magnetfält och börjar rotera. En kommutator vänder strömmen så att rotationen fortsätter åt samma håll.',
          'Omvänt kan en magnet som rör sig i en spole ge upphov till ström, vilket kallas induktion. Det är principen för generatorer och förklarar varför nästan all elproduktion bygger på rörelse i magnetfält.',
          'I en elmotor växlar strömmen riktning i spolen med hjälp av en kommutator. Då fortsätter spolen att rotera i magnetfältet.',
          'Induktion innebär att en spänning skapas när det magnetiska flödet genom en spole förändras. Det är grunden för generatorer och transformatorer.',
          'En dynamo på en cykel är en liten generator. Ju snabbare hjulet snurrar, desto högre blir den inducerade spänningen och desto starkare lyser lampan.',
          'En transformator ändrar spänningens storlek med hjälp av två spolar med olika antal varv. Den fungerar bara med växelström eftersom fältet måste ändras.',
          'Högre spänning i kraftnätet ger lägre ström vid samma effekt, vilket minskar förlusterna i ledningarna. Därför transformeras spänningen upp före transport.',
        ],
      },
    ],
    concepts: [
      { term: 'magnetfält', text: 'Område runt en magnet eller strömförande ledare där magnetiska krafter verkar.' },
      { term: 'elektromagnet', text: 'Magnet som skapas av en ström i en spole.' },
      { term: 'spole', text: 'Lindad tråd som bildar ett magnetfält när ström går genom den.' },
      { term: 'induktion', text: 'När en magnetisk förändring ger upphov till en elektrisk spänning.' },
      { term: 'kommutator', text: 'Anordning som vänder strömmen i en motor så att rotationen fortsätter.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en elektromagnet',
      steps: [
        { label: '1. Linda en spole', text: 'Linda koppartråd kring en spik.' },
        { label: '2. Koppla ström', text: 'Anslut till ett batteri genom en strömbrytare.' },
        { label: '3. Testa styrka', text: 'Räkna hur många gem magneten lyfter.' },
        { label: '4. Variera', text: 'Öka antalet varv eller strömmen.' },
        { label: '5. Slutsats', text: 'Fältet blir starkare med fler varv och högre ström.' },
      ],
    },
    connections: [
      'Magnetism knyter ihop el med motorer, generatorer och elproduktion i samhället.',
      'Kapitlet förbereder arbetet med induktion, växelström och elkraftnät i åk 9.',
    ],
    summary: [
      'Magnetfält beskrivs med fältlinjer och är starkast vid polerna. En spole med ström bildar en elektromagnet vars styrka ökar med varv och ström.',
      'Elmotorer bygger på kraft på strömförande ledare i magnetfält, och generatorer på induktion när magneter rör sig i spolar.',
    ],
    exam: [
      'Kunna beskriva ett magnetfält.',
      'Kunna förklara vad som påverkar en elektromagnets styrka.',
      'Kunna förklara hur en elmotor fungerar.',
      'Kunna förklara vad induktion är.',
      'Kunna ge exempel på användning av elektromagneter.',
      'Kunna resonera om varför generatorer behövs för elproduktion.',
    ],
    process: {
      title: 'Undersök ett magnetfält och en induktion',
      steps: [
        { label: '1. Kartlägg fältet', text: 'Lägg ett papper över magneten och strö ut järnfilspån. Filspånen ställer sig längs fältlinjerna.' },
        { label: '2. Bestäm riktningen', text: 'Använd en kompassnål för att ta reda på fältets riktning. Utanför magneten går fältlinjerna från nordpol till sydpol.' },
        { label: '3. Bygg en elektromagnet', text: 'Linda en isolerad tråd runt en järnkärna och koppla till en strömkälla. Järnkärnan förstärker fältet kraftigt.' },
        { label: '4. Variera parametrarna', text: 'Ändra ström, antal lindningsvarv och kärnmaterial. Anteckna hur många gem som magneten orkar lyfta.' },
        { label: '5. Framkalla induktion', text: 'Rör en magnet in och ut ur en spole och mät den inducerade spänningen. Spänningen uppstår bara medan fältet förändras.' },
        { label: '6. Förklara med modell', text: 'Koppla resultatet till att ändrat magnetiskt flöde ger en inducerad spänning. Riktningen följer Lenz lag.' },
      ],
      note: 'Jordens magnetfält gör att kompassnålen pekar mot norr. Fältet skyddar också mot laddade partiklar från solen och ger norrsken.',
    },
    model: {
      title: 'Modell: magnetfält och induktion',
      formula: 'B = F / (I · l)        U(ind) = −N · ΔΦ / Δt',
      symbols: [
        { symbol: 'B', meaning: 'magnetisk flödestäthet i tesla' },
        { symbol: 'I', meaning: 'ström i ledaren i ampere' },
        { symbol: 'l', meaning: 'ledarens längd i magnetfältet i meter' },
        { symbol: 'N', meaning: 'antal lindningsvarv i spolen' },
      ],
      note: 'Minustecknet i induktionslagen anger att den inducerade spänningen motverkar förändringen. Det gör att energin bevaras i omvandlingen.',
    },
    misconceptions: [
      { myth: 'Magneter drar bara till järn och inte till andra metaller.', correction: 'Järn, nickel och kobolt är ferromagnetiska och dras till magneter. Aluminium och koppar påverkas nästan inte alls.' },
      { myth: 'Magnetfältet syns som linjer i luften.', correction: 'Fältlinjerna är en modell för att beskriva fältets riktning och styrka. I verkligheten finns inga synliga linjer runt magneten.' },
      { myth: 'En elektromagnet fungerar utan ström om den har järnkärna.', correction: 'Järnkärnan förstärker fältet men skapar det inte. Bryts strömmen försvinner magnetfältet nästan helt, även om kärnan kan bli kvar magnetisk.' },
      { myth: 'Induktion kräver att magneten rör sig.', correction: 'Det som krävs är att det magnetiska flödet förändras. Det kan ske genom rörelse, men också genom att strömmen i en närliggande spole ändras.' },
    ],

    pitfall: {
      myth: 'Att magneter bara drar till sig järn och att en elektromagnet behöver en permanentmagnet.',
      correction: 'Vissa material påverkas starkt, och en elektromagnet fungerar utan permanentmagnet eftersom fältet skapas av strömmen.',
    },
    inquiry: 'Undersök hur antal varv och ström påverkar en elektromagnets lyftkraft och rita ett diagram.',
    assessment: 'Du visar att du kan området när du kan förklara magnetfält och elektromagnetismens tillämpningar.',
  },

  'Energikällor och elproduktion': {
    figures: ['energikallor'],
    intro: [
      'El produceras genom att energiomvandlingar driver en generator. Vilken energikälla som används påverkar utsläpp, resursbehov och elnätets stabilitet.',
      'I det här kapitlet lär du dig jämföra energikällor och beräkna energi och effekt i elsystem.',
    ],
    parts: [
      {
        heading: 'Energikällor',
        paragraphs: [
          'Förnybara källor som vind, sol och vatten fylls på hela tiden, medan fossila bränslen och uran är ändliga. Både förnybara och icke-förnybara källor påverkar miljön, men på olika sätt.',
          'Vind och sol ger variabel effekt beroende på väder, medan vattenkraft kan regleras snabbt. Därför kombineras källor och lagring för att elnätet ska hålla balans mellan produktion och förbrukning.',
          'Energikällor delas in i förnybara och icke-förnybara. Sol, vind, vatten och biomassa förnyas ständigt, medan kol, olja och gas bildats under miljoner år.',
          'Sveriges elproduktion domineras av vattenkraft och kärnkraft, medan vindkraftens andel ökat snabbt. Sammansättningen skiljer sig mycket mellan länder.',
          'Biomassa räknas som förnybar eftersom ny växtlighet binder kol. Utsläppen beror på hur skörd, transport och förbränning sker.',
          'Vindkraftens effekt ökar starkt med vindhastigheten. En fördubbling av vinden kan ge upp till åtta gånger mer effekt, vilket förklarar variationerna.',
          'Solcellens effekt beror på infallande ljus och temperatur. Stark värme sänker verkningsgraden, så svala och soliga dagar ger bäst utbyte.',
          'Vattenkraftens magasin fungerar som ett stort energilager. Genom att spara vatten till tider med hög förbrukning kan produktionen anpassas efter behovet.',
        ],
      },
      {
        heading: 'Från energi till el',
        paragraphs: [
          'I ett kraftverk omvandlas energi i flera steg: bränsle eller vind driver en turbin som roterar en generator. Varje omvandling har förluster, vilket sänker den totala verkningsgraden.',
          'Spänningen transformeras upp för transport eftersom högre spänning ger lägre förluster i ledningarna. Nära användaren transformeras spänningen ned igen.',
          'I ett kraftverk omvandlas energin i bränsle eller vatten till rotation i en turbin. Turbinen driver en generator som alstrar el.',
          'Genereratorns princip bygger på induktion: en spole som roterar i ett magnetfält ger en växelspänning. Spänningen transformeras sedan upp för transport.',
          'Verkningsgraden skiljer sig mellan tekniker. Vattenkraft kan nå över nittio procent, medan ett kondenskraftverk med ånga oftast stannar under hälften.',
          'Ett kraftvärmeverk använder spillvärmen till fjärrvärme och når därför högre total verkningsgrad än ett rent elverk.',
          'Vattenkraftens effekt beror på fallhöjd och vattenflöde. Ju större fall och flöde, desto mer energi kan turbinen ta ut per sekund.',
        ],
      },
      {
        heading: 'Energianvändning och val',
        paragraphs: [
          'Energianvändning beräknas som effekt gånger tid och anges ofta i kilowattimmar. Att minska onödig användning är ofta det billigaste och snabbaste sättet att sänka utsläpp.',
          'Val av energikälla påverkar både klimat och lokal miljö. Därför behövs helhetsbedömningar som väger utsläpp, markanvändning, kostnad och försörjningstrygghet.',
          'Hushållens elanvändning fördelas på uppvärmning, varmvatten och apparater. Att byta till värmepump minskar ofta elbehovet kraftigt.',
          'Energimärkning hjälper konsumenter att jämföra apparaters förbrukning. Skillnaden mellan två kylskåp kan bli betydande över apparatens livstid.',
          'Vilka energislag som byggs ut är en fråga om både teknik och samhällsvärderingar. Därför behöver beslut grundas på kunskap om både fysik och konsekvenser.',
          'Standbyförbrukning från många apparater blir sammanlagt betydande. Att stänga av helt i stället för att lämna i standby sparar energi utan att funktionen försämras.',
          'Att välja rätt storlek på apparaten är ofta viktigare än små tekniska skillnader. En överdimensionerad apparat drar mer än nödvändigt.',
        ],
      },
    ],
    concepts: [
      { term: 'förnybar energikälla', text: 'Energikälla som fylls på inom överskådlig tid, som vind och sol.' },
      { term: 'verkningsgrad', text: 'Andelen tillförd energi som omvandlas till nyttig energi.' },
      { term: 'generator', text: 'Anordning som omvandlar rörelseenergi till elektrisk energi med induktion.' },
      { term: 'transformator', text: 'Anordning som ändrar spänningens storlek i ett elsystem.' },
      { term: 'kilowattimme', text: 'Energienhet som motsvarar en kilowatt under en timme.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna energianvändning',
      steps: [
        { label: '1. Läs effekten', text: 'En lampa använder 12 W.' },
        { label: '2. Läs tiden', text: 'Den är tänd 5 timmar per dag i 30 dagar.' },
        { label: '3. Beräkna energin', text: '0,012 kW · 150 h = 1,8 kWh.' },
        { label: '4. Jämför', text: 'En äldre lampa med högre effekt ger större förbrukning.' },
        { label: '5. Slutsats', text: 'Energi beräknas som effekt gånger tid.' },
      ],
    },
    connections: [
      'Elproduktion knyter ihop energiomvandlingar med samhällsekonomi, klimat och teknikutveckling.',
      'Kapitlet förbereder arbetet med hållbara energisystem och effektberäkningar i åk 9.',
    ],
    summary: [
      'El produceras genom energiomvandlingar som driver generatorer. Förnybara källor fylls på men ger variabel effekt, vilket kräver balans i elnätet.',
      'Transformation minskar överföringsförluster, och energianvändning beräknas som effekt gånger tid.',
    ],
    exam: [
      'Kunna skilja på förnybara och icke-förnybara energikällor.',
      'Kunna beskriva kedjan från energikälla till el.',
      'Kunna beräkna energianvändning i kWh.',
      'Kunna förklara varför spänningen transformeras upp.',
      'Kunna ge exempel på förluster i en energikedja.',
      'Kunna resonera om avvägningar vid val av energikälla.',
    ],
    process: {
      title: 'Följ energin från källa till användning',
      steps: [
        { label: '1. Bestäm ursprunget', text: 'Ta reda på vilken energiform som ligger bakom källan. Vind, vatten och biomassa bygger ytterst på solenergi.' },
        { label: '2. Beskriv omvandlingarna', text: 'Följ varje steg från källa till el eller värme. Ange vilken energiform som går in och vilken som kommer ut.' },
        { label: '3. Räkna med förluster', text: 'Uppskatta verkningsgraden i varje steg. Förlusterna blir värme som lämnar systemet.' },
        { label: '4. Bedöm tillgängligheten', text: 'Jämför om produktionen är jämn eller varierar. Varierande källor kräver lagring eller reglerkraft.' },
        { label: '5. Bedöm påverkan', text: 'Väg in utsläpp, markanvändning och avfall under hela livscykeln, från tillverkning till avfallshantering.' },
        { label: '6. Jämför alternativen', text: 'Ställ samman verkningsgrad, kostnad och påverkan. Slutsatsen ska bygga på flera faktorer, inte bara en.' },
      ],
      note: 'Förnybar betyder att tillförseln förnyas inom överskådlig tid. Det betyder inte att användningen saknar miljöpåverkan.',
    },
    model: {
      title: 'Modell: energi, effekt och verkningsgrad',
      formula: 'E = P · t        η = E(nyttig) / E(tillförd)',
      symbols: [
        { symbol: 'E', meaning: 'energi i joule eller kilowattimmar' },
        { symbol: 'P', meaning: 'effekt i watt eller kilowatt' },
        { symbol: 't', meaning: 'tid i sekunder eller timmar' },
        { symbol: 'η', meaning: 'verkningsgrad, kvoten mellan nyttig och tillförd energi' },
      ],
      note: 'Verkningsgraden anges ofta i procent. En förbränningsmotor utnyttjar ungefär en tredjedel av bränslets energi som rörelseenergi.',
    },
    misconceptions: [
      { myth: 'Förnybar el är alltid billigare och bättre i alla avseenden.', correction: 'Kostnaden beror på plats, teknik och tillgång. Förnybar el har låga driftskostnader men kan kräva dyr lagring och utbyggt nät.' },
      { myth: 'Elproduktion sker utan förluster.', correction: 'Alla omvandlingar har förluster, oftast som värme. Även solceller omvandlar bara en del av ljuset till el.' },
      { myth: 'Kärnkraft släpper inte ut någon värme alls.', correction: 'Kärnkraftverk avger stora mängder spillvärme till kylvattnet, precis som andra kraftverk med ångprocess. Det påverkar lokala vattendrag.' },
      { myth: 'Om alla sparar el behövs ingen utbyggnad av nätet.', correction: 'Elnätet måste klara både toppar och överföring mellan regioner. Besparing minskar behovet men tar inte bort behovet av kapacitet.' },
    ],

    pitfall: {
      myth: 'Att förnybar el alltid är helt utan miljöpåverkan och att elnätet kan lagra obegränsat med energi.',
      correction: 'Alla energikällor har påverkan, och lagring samt reglerkraft behövs för att balansera variabel produktion.',
    },
    inquiry: 'Beräkna energianvändningen för tre apparater i hemmet och föreslå en åtgärd som minskar den.',
    assessment: 'Du visar att du kan området när du kan jämföra energikällor och beräkna energi i elsystem.',
  },

  'Atom- och kärnfysik: radioaktivitet': {
    figures: ['halveringstid'],
    intro: [
      'Atomkärnan består av protoner och neutroner som hålls samman av starka krafter. Vissa kärnor är instabila och sönderfaller genom radioaktiv strålning.',
      'I det här kapitlet lär du dig om strålningstyper, halveringstid och strålskydd.',
    ],
    parts: [
      {
        heading: 'Strålningstyper',
        paragraphs: [
          'Alfastrålning består av heliumkärnor och stoppas av ett papper, medan betastrålning av elektroner stoppas av några millimeter metall. Gammastrålning är elektromagnetisk och kräver tjockare skärmning.',
          'Strålning kan jonisera atomer och skada DNA, vilket är anledningen till att skyddsåtgärder behövs. Samtidigt används strålning i medicinsk diagnostik och behandling av cancer.',
          'Alfastrålning består av heliumkärnor och stoppas av papper eller hud. Den är korträckviddig men kan skada vävnad om den kommer in i kroppen.',
          'Betastrålning är snabba elektroner som bromsas av några millimeter aluminium. Gammastrålning är elektromagnetisk och kräver tjocka lager av bly eller betong.',
          'Strålning mäts i becquerel för aktivitet och i sievert för dos. Aktiviteten anger antalet sönderfall, dosen anger den biologiska effekten.',
          'Strålning kan inte ses eller kännas, så mätinstrument behövs. En dosimeter visar den sammanlagda dosen under en period.',
          'Bakgrundsstrålning finns överallt och kommer från berggrund, rymden och byggnadsmaterial. Den utgör en stor del av den dos en person får.',
        ],
      },
      {
        heading: 'Halveringstid',
        paragraphs: [
          'Halveringstid är den tid det tar för hälften av en mängd instabila kärnor att sönderfalla. Efter två halveringstider återstår en fjärdedel, och efter tre en åttondel.',
          'Halveringstiden är karakteristisk för varje isotop och kan vara allt från sekunder till miljoner år. Därför används olika isotoper för olika ändamål, till exempel kortlivade i medicin.',
          'Halveringstiden är den tid det tar för hälften av kärnorna i ett prov att sönderfalla. Den påverkas inte av temperatur, tryck eller kemisk bindning.',
          'Korta halveringstider ger hög aktivitet men avtar snabbt, medan långa halveringstider ger låg aktivitet som varar länge. Det påverkar hur avfall hanteras.',
          'Kol-14 har en halveringstid på ungefär 5 700 år och används för att datera organiskt material. Metoden fungerar upp till omkring 50 000 år tillbaka.',
          'Halveringstiden gäller för ett stort antal kärnor, inte för en enskild. För en enda kärna går det bara att ange sannolikheten att sönderfallet sker inom en viss tid.',
          'Vid datering jämförs halten av en radioaktiv isotop med en stabil. Ju mindre andel som återstår, desto längre tid har gått sedan materialet bildades.',
        ],
      },
      {
        heading: 'Strålskydd och tillämpningar',
        paragraphs: [
          'Skydd bygger på avstånd, tid och skärmning. Ju längre från källan och ju kortare tid man vistas nära den, desto mindre dos. Dos mäts i sievert och regleras i arbetsmiljölagstiftning.',
          'Kärnkraft ger mycket energi med låga utsläpp men producerar avfall som måste förvaras länge. Därför är kärnkraft en fråga som väger energi- och klimatnytta mot risk och avfallshantering.',
          'Strålskydd bygger på tre principer: kort tid, långt avstånd och bra skärmning. Dosen minskar snabbt när avståndet till källan ökar.',
          'Inom sjukvården används radioaktiva isotoper för diagnostik och behandling. Doserna planeras noga så att nyttan blir större än risken.',
          'Radon i bostäder är en vanlig strålkälla som kommer från marken. Ventilation och tätning mot grunden sänker halterna inomhus.',
          'Radioaktiva spårämnen används för att följa ämnens väg genom kroppen. Halten mäts utanför kroppen med en detektor.',
        ],
      },
    ],
    concepts: [
      { term: 'radioaktivitet', text: 'När instabila atomkärnor sönderfaller och avger strålning.' },
      { term: 'isotop', text: 'Atom av samma grundämne med olika antal neutroner.' },
      { term: 'halveringstid', text: 'Tiden det tar för hälften av en mängd instabila kärnor att sönderfalla.' },
      { term: 'joniserande strålning', text: 'Strålning som kan slita loss elektroner från atomer.' },
      { term: 'stråldos', text: 'Mått på hur mycket strålning en person utsätts för, i sievert.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna återstående mängd',
      steps: [
        { label: '1. Utgå från mängden', text: 'Ett prov har 80 mg av en isotop.' },
        { label: '2. Läs halveringstiden', text: 'Halveringstiden är 6 timmar.' },
        { label: '3. Räkna halveringar', text: 'Efter 18 timmar har tre halveringar skett.' },
        { label: '4. Beräkna', text: '80 → 40 → 20 → 10 mg.' },
        { label: '5. Slutsats', text: 'Mängden halveras varje halveringstid.' },
      ],
    },
    connections: [
      'Kärnfysik knyter ihop atommodeller med energi, medicin och riskbedömning i samhället.',
      'Kapitlet förbereder arbetet med energiomvandlingar, strålning och hållbarhet i åk 9.',
    ],
    summary: [
      'Radioaktiv strålning kommer från instabila kärnor och har olika genomträngningsförmåga. Joniserande strålning kan skada celler.',
      'Halveringstiden beskriver hur snabbt en isotop sönderfaller, och strålskydd bygger på avstånd, tid och skärmning.',
    ],
    exam: [
      'Kunna beskriva tre strålningstyper.',
      'Kunna förklara vad en isotop är.',
      'Kunna beräkna återstående mängd efter ett antal halveringstider.',
      'Kunna förklara varför strålning kan skada celler.',
      'Kunna ge tre principer för strålskydd.',
      'Kunna resonera om kärnkraftens för- och nackdelar.',
    ],
    process: {
      title: 'Beräkna ett radioaktivt sönderfall',
      steps: [
        { label: '1. Bestäm isotopen', text: 'Ta reda på vilken isotop det gäller och vilken strålning den avger. Egenskaperna skiljer sig mycket mellan isotoper.' },
        { label: '2. Slå upp halveringstiden', text: 'Halveringstiden är specifik för varje isotop och kan variera från sekunder till miljoner år.' },
        { label: '3. Räkna antal halveringar', text: 'Dividera den förflutna tiden med halveringstiden. Antalet halveringar behöver inte vara ett heltal.' },
        { label: '4. Beräkna andelen kvar', text: 'Andelen kvar blir en halv upphöjt till antalet halveringar. Efter tre halveringar återstår en åttondel.' },
        { label: '5. Bedöm aktiviteten', text: 'Aktiviteten avtar i samma takt som antalet kärnor. Ange aktivitet i becquerel, det vill säga sönderfall per sekund.' },
        { label: '6. Värdera risken', text: 'Jämför strålningstyp och dos med gränsvärden. Alfa bromsas av papper, beta av aluminium medan gamma kräver tjock blyskärm.' },
      ],
      note: 'Radioaktivt sönderfall är slumpmässigt för en enskild kärna men förutsägbart för ett stort antal kärnor. Det är därför halveringstiden fungerar som mått.',
    },
    model: {
      title: 'Modell: halveringstid och aktivitet',
      formula: 'N = N₀ · (1/2)^(t/T)        A = ΔN / Δt',
      symbols: [
        { symbol: 'N', meaning: 'antalet kvarvarande radioaktiva kärnor' },
        { symbol: 'N₀', meaning: 'antalet kärnor från början' },
        { symbol: 'T', meaning: 'halveringstiden för isotopen' },
        { symbol: 'A', meaning: 'aktivitet i becquerel, sönderfall per sekund' },
      ],
      note: 'Efter tio halveringstider återstår mindre än en tusendel av de ursprungliga kärnorna. Därför kan ett kortlivat ämne försvinna snabbt medan ett långlivat finns kvar länge.',
    },
    misconceptions: [
      { myth: 'Allt radioaktivt material är farligt i alla mängder.', correction: 'Risken beror på strålningstyp, aktivitet, avstånd och exponeringstid. Små mängder används dagligen i sjukvård och teknik under kontrollerade former.' },
      { myth: 'Halveringstiden är den tid det tar innan all strålning är borta.', correction: 'Efter en halveringstid återstår hälften av kärnorna. Strålningen avtar gradvis och når aldrig exakt noll på ändlig tid.' },
      { myth: 'Strålning gör föremål radioaktiva.', correction: 'Bestrålning innebär att föremålet utsätts för strålning men inte blir radioaktivt. Kontaminering, då radioaktivt material fastnar, är något annat.' },
      { myth: 'Alfastrålning är farligast eftersom den har högst energi.', correction: 'Alfa stoppas av ett papper eller av huden och är farlig först om ämnet kommer in i kroppen. Utanför kroppen är gamma svårast att skärma av.' },
    ],

    pitfall: {
      myth: 'Att all strålning är farlig i alla mängder och att halveringstiden beror på hur mycket ämne som finns.',
      correction: 'Strålning används även medicinskt i kontrollerade doser, och halveringstiden är en egenskap hos isotopen.',
    },
    inquiry: 'Modellera sönderfall med tärningar och jämför kurvan med teoretisk halveringstid.',
    assessment: 'Du visar att du kan området när du kan förklara radioaktivitet och bedöma strålrisk.',
  },

  'Fysikens arbetssätt och modeller i åk 8': {
    figures: ['graf-samband'],
    intro: [
      'Fysikens kunskap byggs genom att mäta, modellera och pröva hypoteser. En modell är en förenkling som väljs efter frågan och som måste prövas mot mätningar.',
      'I det här kapitlet lär du dig planera undersökningar, använda diagram och granska slutsatser.',
    ],
    parts: [
      {
        heading: 'Från fråga till undersökning',
        paragraphs: [
          'En undersökningsbar fråga ska kunna besvaras med mätningar. Ofta formuleras en hypotes som en testbar förutsägelse, och sedan planeras vilka variabler som ska ändras och hållas konstanta.',
          'Kontrollvariabler gör att slutsatsen kan knytas till rätt orsak. Om flera faktorer ändras samtidigt går det inte att avgöra vilken som påverkade resultatet.',
          'En undersökning börjar med en fråga som är så avgränsad att den går att besvara. Frågan avgör vilken utrustning och vilka mätningar som behövs.',
          'Variablerna delas in i oberoende, beroende och kontrollerade. Den oberoende ändras av undersökaren och den beroende mäts som resultat.',
          'En kontrollgrupp eller kontrollmätning visar vad som händer utan den varierade faktorn. Utan den går det inte att veta om ändringen beror på försöket.',
          'En undersökning ska kunna upprepas av någon annan. Därför skrivs metod, utrustning och mätvärden ned så noggrant att försöket kan göras om.',
          'Innan försöket bör du bestämma hur många mätningar som behövs. Få mätningar ger stor osäkerhet och svaga slutsatser.',
        ],
      },
      {
        heading: 'Diagram och samband',
        paragraphs: [
          'Diagram visar samband tydligare än tabeller. Vid linjärt samband blir grafen en rät linje och lutningen anger konstanten i sambandet, som hastigheten i en sträcka-tid-graf.',
          'Vid icke-linjära samband kan grafen behöva anpassas eller analyseras i intervall. Därför ska du kunna beskriva både formen på kurvan och vad den betyder fysikaliskt.',
          'Diagram ska ha beteckning och enhet på båda axlarna samt en tydlig rubrik. Punkterna ritas som kryss eller ringar, inte som en sammanhängande kurva om mätningarna är enskilda.',
          'En anpassad linje dras så att avstånden till punkterna blir så små som möjligt. Linjen är en modell av sambandet och behöver inte träffa någon enskild punkt.',
          'Ett proportionellt samband ger en rät linje genom origo. Då kan lutningen användas som en konstant, till exempel en hastighet eller en densitet.',
        ],
      },
      {
        heading: 'Modeller och källkritik',
        paragraphs: [
          'Modeller som partikelmodellen och kraftdiagram hjälper oss förklara och förutsäga. De är inte sanningar utan verktyg med antaganden och begränsningar som ska redovisas.',
          'Källkritik innebär att granska vem som står bakom informationen, vilka data som används och om slutsatsen är rimlig. Det behövs både i laborationer och i samhällsdebatten.',
          'Modeller kan vara konkreta som en vattenslang för ström, eller matematiska som en formel. Valet beror på vad modellen ska förklara.',
          'Källkritik innebär att granska vem som står bakom ett påstående, vilka data som använts och om slutsatsen är rimlig. Även snygga diagram kan bygga på svagt underlag.',
          'Vetenskapliga påståenden prövas av andra och kan ändras när nya mätningar tillkommer. Det är styrkan i arbetssättet, inte en svaghet.',
          'Sakfel och förenklingar i en modell kan vara avgörande för slutsatsen. Därför ska antagandena redovisas öppet och prövas mot mätningar.',
        ],
      },
    ],
    concepts: [
      { term: 'hypotes', text: 'En prövbar förutsägelse om resultatet av en undersökning.' },
      { term: 'kontrollvariabel', text: 'Faktor som hålls konstant för att slutsatsen ska bli entydig.' },
      { term: 'modell', text: 'Förenklad beskrivning av ett system som används för att förklara och förutsäga.' },
      { term: 'lutning', text: 'Hur snabbt en graf förändras, ofta den fysikaliska konstanten i sambandet.' },
      { term: 'källkritik', text: 'Att granska informationens ursprung, data och rimlighet.' },
    ],
    example: {
      title: 'Genomfört exempel: planera en undersökning',
      steps: [
        { label: '1. Formulera frågan', text: 'Hur beror pendelns period av längden?' },
        { label: '2. Gör hypotes', text: 'Längre pendel ger längre period.' },
        { label: '3. Planera', text: 'Ändra bara längden och mät tio svängningar.' },
        { label: '4. Analysera', text: 'Rita period mot längd och beskriv sambandet.' },
        { label: '5. Granska', text: 'Diskutera felkällor som reaktionstid och luftmotstånd.' },
      ],
    },
    connections: [
      'Arbetssättet gäller alla fysikområden och knyter ihop laborationer med samhällsdebatt och källkritik.',
      'Kapitlet förbereder arbetet med modeller, mätosäkerhet och rapport i åk 9.',
    ],
    summary: [
      'Undersökningar bygger på testbara frågor, hypoteser och kontrollvariabler. Diagram används för att visa och tolka samband.',
      'Modeller är förenklingar med antaganden, och källkritik krävs både i laborationer och i samhällsdebatten.',
    ],
    exam: [
      'Kunna formulera en undersökningsbar fråga.',
      'Kunna förklara varför kontrollvariabler behövs.',
      'Kunna tolka lutningen i ett linjärt diagram.',
      'Kunna beskriva vad en modell är och dess begränsningar.',
      'Kunna granska en källa kritiskt.',
      'Kunna föreslå felkällor i en undersökning.',
    ],
    process: {
      title: 'Genomför och granska en undersökning',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Formulera en fråga som går att besvara med mätningar. Bestäm vilken storhet som ska varieras och vilken som ska mätas.' },
        { label: '2. Ställ upp hypotes', text: 'Skriv en förutsägelse som bygger på en modell eller tidigare resultat. Hypotesen ska kunna visas fel.' },
        { label: '3. Planera för kontroll', text: 'Håll alla faktorer utom en konstanta och gör en kontrollmätning utan den varierade faktorn. Då syns effekten tydligare.' },
        { label: '4. Samla data i tabell', text: 'Anteckna värden direkt med enhet och upprepa mätningarna. Tabellen ska vara så tydlig att någon annan kan följa den.' },
        { label: '5. Rita diagram', text: 'Sätt den oberoende variabeln på vågräta axeln och den beroende på lodräta. Anpassa en linje och beskriv lutningen.' },
        { label: '6. Granska slutsatsen', text: 'Pröva om slutsatsen verkligen följer av data. Diskutera felkällor, osäkerhet och om resultatet kan gälla utanför försöket.' },
      ],
      note: 'En modell är inte en kopia av verkligheten utan en förenkling med ett giltighetsområde. Utanför det området kan modellen ge fel svar.',
    },
    model: {
      title: 'Modell: samband och giltighet',
      formula: 'y = k · x + m        resultat gäller inom modellens giltighetsområde',
      symbols: [
        { symbol: 'x', meaning: 'oberoende variabel, den som undersökaren ändrar' },
        { symbol: 'y', meaning: 'beroende variabel, den som mäts' },
        { symbol: 'k', meaning: 'linjens lutning, som anger hur mycket y ändras per steg i x' },
        { symbol: 'm', meaning: 'linjens skärning med y-axeln, värdet när x är noll' },
      ],
      note: 'Om linjen går genom origo är sambandet proportionellt och m är noll. Då fördubblas y när x fördubblas.',
    },
    misconceptions: [
      { myth: 'En hypotes är samma sak som en gissning.', correction: 'En hypotes bygger på kunskap eller en modell och är formulerad så att den kan prövas. En gissning utan prövbarhet är ingen hypotes.' },
      { myth: 'Ett försök som ger oväntat resultat ska göras om tills det stämmer.', correction: 'Ovälkomna resultat ska rapporteras och förklaras. Att upprepa tills resultatet passar är att välja data i efterhand och gör slutsatsen osäker.' },
      { myth: 'En graf bevisar ett samband.', correction: 'En graf visar att två storheter varierar tillsammans, inte att den ena orsakar den andra. Orsak kräver mer än ett samband i ett diagram.' },
      { myth: 'En modell som ger fel svar är värdelös.', correction: 'Modeller är förenklingar och kan vara användbara inom sitt område. Fel utanför området visar var gränsen går, vilket också är kunskap.' },
    ],

    pitfall: {
      myth: 'Att en modell är en exakt beskrivning av verkligheten och att ett diagram alltid visar orsak och verkan.',
      correction: 'Modeller är förenklingar, och ett samband i ett diagram behöver analyseras innan orsak kan påvisas.',
    },
    inquiry: 'Undersök pendelns period vid olika längder, rita diagram och jämför med en enkel modell.',
    assessment: 'Du visar att du kan området när du kan planera, genomföra och granska en fysikalisk undersökning.',
  },

  'Strålningsbalans och klimat': {
    figures: ['vaxthuseffekt'],
    intro: [
      'Jorden tar emot strålning från solen och skickar tillbaka energi till rymden. När instrålning och utstrålning balanserar varandra är temperaturen stabil, och en förändring i balansen ändrar klimatet.',
      'I det här kapitlet lär du dig använda en fysikalisk förklaringsmodell för växthuseffekten och klimatförändringar.',
    ],
    parts: [
      {
        heading: 'Strålningsbalans',
        paragraphs: [
          'Solen sänder kortvågig strålning som till stor del når marken. Jorden avger långvågig värmestrålning som delvis lämnar atmosfären och delvis tas upp av växthusgaser.',
          'Strålningsbalansen innebär att inkommande energi är lika stor som den energi som lämnar systemet över tid. Om mer energi stannar i systemet stiger temperaturen tills en ny balans uppstår.',
          'Jorden tar emot kortvågig strålning från solen och skickar ut långvågig värmestrålning. Balansen mellan dessa avgör den globala medeltemperaturen.',
          'Ungefär trettio procent av solstrålningen reflekteras tillbaka till rymden. Andelen kallas albedo och påverkas av moln, is och snö.',
          'Om inkommande strålning är större än den utgående lagras energi i systemet. Då stiger temperaturen tills utstrålningen ökar igen.',
          'Moln påverkar balansen åt båda håll. De reflekterar solljus men håller också kvar värmestrålning, och nettoeffekten beror på molntyp och höjd.',
          'Havet lagrar stora mängder värme och bromsar temperaturändringar. Därför svarar klimatsystemet långsamt på förändrad strålningsbalans.',
        ],
      },
      {
        heading: 'Växthuseffekten',
        paragraphs: [
          'Växthuseffekten är en naturlig process där koldioxid, vattenånga och metan håller kvar en del av värmen. Utan den skulle jordens medeltemperatur vara omkring 18 grader lägre.',
          'Mänskliga utsläpp ökar halten av växthusgaser och förstärker effekten. Därför stiger temperaturen, glaciärer smälter och havsnivån ökar, vilket påverkar ekosystem och samhällen.',
          'Vattenånga, koldioxid, metan och lustgas absorberar värmestrålning. Gaserna släpper igenom solljus men håller kvar en del av värmen nära marken.',
          'Utan växthuseffekt skulle medeltemperaturen vara omkring minus arton grader. Naturlig växthuseffekt är alltså en förutsättning för livet.',
          'Människans utsläpp förstärker effekten. Förbränning av fossila bränslen tillför kol som länge varit bundet i marken.',
          'Olika växthusgaser bidrar olika mycket, beroende på hur länge de stannar i atmosfären och hur starkt de absorberar värmestrålning.',
          'Koldioxidhalten har ökat från omkring 280 miljondelar före industrialiseringen till över 420 i dag. Ökningen följer utsläppen från fossila bränslen.',
        ],
      },
      {
        heading: 'Modeller och osäkerhet',
        paragraphs: [
          'Klimatmodeller bygger på fysikens lagar och delas upp i celler för atmosfär, hav och land. Modellerna prövas mot historiska mätdata innan de används för att förutsäga framtiden.',
          'Prognoser har osäkerhet som redovisas som intervall och scenarier. Osäkerheten handlar främst om framtida utsläpp och om lokala effekter, inte om att uppvärmningen skulle sakna fysikalisk grund.',
          'Klimatmodeller bygger på fysikens lagar och delar upp jorden i ett rutnät. Varje ruta beräknar strålning, vind och fuktighet steg för steg.',
          'Modellerna är osäkra i detalj men samstämmiga om riktningen. Osäkerheten anges oftast som ett intervall, inte som ett enda tal.',
          'Att jämföra flera oberoende modeller och historiska mätningar ger en samlad bild. Enighet mellan olika metoder stärker slutsatsen.',
          'Scenarier för framtida utsläpp påverkar modellresultaten mer än själva fysiken. Därför redovisas flera scenarier i stället för en enda prognos.',
          'Mätningar från stationer, satelliter och hav ger underlag för att pröva modellerna. Stämmer beräkningarna med historiska data ökar tilltron till dem.',
        ],
      },
    ],
    concepts: [
      { term: 'strålningsbalans', text: 'När inkommande och utgående strålning är lika stora över tid.' },
      { term: 'växthuseffekten', text: 'När växthusgaser håller kvar en del av jordens värmestrålning.' },
      { term: 'kortvågig strålning', text: 'Strålning från solen med kort våglängd.' },
      { term: 'långvågig strålning', text: 'Värmestrålning från jorden med längre våglängd.' },
      { term: 'scenario', text: 'En tänkbar framtida utveckling som används i modellberäkningar.' },
    ],
    example: {
      title: 'Genomfört exempel: resonera om balansen',
      steps: [
        { label: '1. Utgå från balans', text: 'Jorden strålar ut lika mycket energi som den tar emot.' },
        { label: '2. Stör systemet', text: 'Halten av växthusgaser ökar.' },
        { label: '3. Följ konsekvensen', text: 'Mer värmestrålning stannar i atmosfären.' },
        { label: '4. Ny balans', text: 'Temperaturen stiger tills utstrålningen ökar igen.' },
        { label: '5. Slutsats', text: 'Modellen förklarar varför ökade utsläpp ger högre temperatur.' },
      ],
    },
    connections: [
      'Strålningsbalansen knyter ihop värme, energi och klimat och ger underlag för att värdera klimatpåståenden.',
      'Kapitlet förbereder arbetet med hållbarhet och energisystem i åk 9.',
    ],
    summary: [
      'Strålningsbalans råder när inkommande och utgående energi är lika stora. Växthuseffekten är naturlig men förstärks av utsläpp.',
      'Klimatmodeller bygger på fysikens lagar och redovisar osäkerhet i intervall och scenarier.',
    ],
    exam: [
      'Kunna förklara vad strålningsbalans innebär.',
      'Kunna förklara växthuseffekten med kort- och långvågig strålning.',
      'Kunna förklara varför ökade utsläpp höjer temperaturen.',
      'Kunna ge tre följder av uppvärmning.',
      'Kunna förklara hur klimatmodeller prövas.',
      'Kunna resonera om osäkerhet i prognoser.',
    ],
    process: {
      title: 'Analysera strålningsbalansen',
      steps: [
        { label: '1. Bestäm inkommande strålning', text: 'Utgå från den kortvågiga solstrålning som når jorden. En del reflekteras direkt av moln och ljusa ytor.' },
        { label: '2. Beräkna albedo', text: 'Albedo är andelen reflekterad strålning. Is och snö har hög albedo, medan öppet hav reflekterar lite.' },
        { label: '3. Beskriv absorptionen', text: 'Resten av solstrålningen absorberas av mark, hav och atmosfär och omvandlas till värme.' },
        { label: '4. Följ den utgående strålningen', text: 'Jorden strålar ut energi som långvågig värmestrålning. Balans krävs för att medeltemperaturen ska vara stabil.' },
        { label: '5. Analysera växthuseffekten', text: 'Växthusgaser absorberar en del av den utgående strålningen och skickar tillbaka energi mot marken.' },
        { label: '6. Bedöm förändringen', text: 'Jämför in- och utstrålning när halten växthusgaser ökar. Ett överskott i energibalansen ger högre medeltemperatur.' },
      ],
      note: 'Växthuseffekten i sig är en förutsättning för livet på jorden. Det som förändras är dess styrka när halten av växthusgaser ökar.',
    },
    model: {
      title: 'Modell: strålningsbalans',
      formula: 'P(in) = P(ut)        albedo = P(reflekterad) / P(in)',
      symbols: [
        { symbol: 'P(in)', meaning: 'effekt från inkommande solstrålning i watt per kvadratmeter' },
        { symbol: 'P(ut)', meaning: 'effekt som lämnar jorden som värmestrålning' },
        { symbol: 'albedo', meaning: 'andelen reflekterad strålning, ett tal mellan noll och ett' },
        { symbol: 'växthusgas', meaning: 'gas som absorberar värmestrålning, som koldioxid, metan och vattenånga' },
      ],
      note: 'Jordens medeltemperatur är stabil när in- och utstrålning är lika stora. Ökar halten växthusgaser minskar utstrålningen tills en ny balans uppnåtts vid högre temperatur.',
    },
    misconceptions: [
      { myth: 'Växthuseffekten fungerar som en glasburk som stänger in luft.', correction: 'Växthusgaser släpper igenom solljus men absorberar värmestrålning. Det är gasernas egenskaper, inte ett fysiskt lock, som ger effekten.' },
      { myth: 'Ozonhålet orsakar växthuseffekten.', correction: 'Ozonhålet och växthuseffekten är två olika problem. Ozonlagret skyddar mot ultraviolett strålning, medan växthusgaser påverkar energibalansen.' },
      { myth: 'Kallt väder motbevisar en global uppvärmning.', correction: 'Klimat handlar om medelvärden över lång tid, medan väder gäller enskilda dagar. En kall vecka säger inget om den globala trenden.' },
      { myth: 'Koldioxidhalten påverkas inte av människan eftersom havet släpper ut gasen.', correction: 'Havet tar upp och avger koldioxid, men mätningar visar att halten i atmosfären ökat i takt med utsläppen från fossila bränslen.' },
    ],

    pitfall: {
      myth: 'Att växthuseffekten är skapad av människan och att osäkerhet i modeller betyder att uppvärmningen inte sker.',
      correction: 'Växthuseffekten är naturlig men förstärks av utsläpp, och osäkerhet handlar om omfattning, inte om grunden.',
    },
    inquiry: 'Mät temperaturen i två burkar, en med och en utan lock, i sol och förklara skillnaden som en växthuseffekt.',
    assessment: 'Du visar att du kan området när du kan förklara strålningsbalans och växthuseffekt med en fysikalisk modell.',
  },
};
