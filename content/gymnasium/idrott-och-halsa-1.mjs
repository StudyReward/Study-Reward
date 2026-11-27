// Idrott och hälsa – nivå 1 (Gy25).
//
// Kapitel 1 är träning och hälsa. Därefter följer träningslära och planering,
// rörelse och motorik, friluftsliv, livsstil samt säkerhet och första hjälpen.

export const idrottOchHalsa1 = {
  'traning-och-halsa': {
    title: 'Träning och hälsa',
    summary:
      'Kapitlet behandlar vad hälsa är, hur kondition, styrka och rörlighet fungerar, varför återhämtning är en del av träningen och hur man mäter sina framsteg.',
    concepts: ['hälsa', 'kondition', 'styrka', 'rörlighet', 'återhämtning', 'puls'],
    intro: [
      'Träning påverkar kroppen på ett förutsägbart sätt: hjärtat blir starkare, musklerna kan arbeta hårdare och lederna rör sig längre. Men effekten kommer först när belastning och vila är anpassade efter varandra.',
      'Kapitlet ger grunderna i vad som händer i kroppen vid träning och hur du kan mäta och följa din egen utveckling på ett rimligt sätt.',
    ],
    parts: [
      {
        heading: '1. Vad hälsa är',
        paragraphs: [
          'Världshälsoorganisationen definierar hälsa som ett tillstånd av fullständigt fysiskt, psykiskt och socialt välbefinnande, inte bara frånvaro av sjukdom. Definitionen har kritiserats för att vara ouppnåelig, men den visar att hälsa är mer än att inte vara sjuk.',
          'Hälsa brukar delas in i fysisk, psykisk och social hälsa. De påverkar varandra: sömnbrist försämrar både humör och prestation, och ensamhet ökar risken för fysisk sjukdom.',
          'Fysisk aktivitet är den enskilt viktigaste livsstilsfaktorn för fysisk hälsa. Rekommendationen för ungdomar är minst 60 minuter måttlig till hög aktivitet per dag, varav några pass med hög intensitet per vecka.',
          'Hälsa handlar också om förutsättningar som inte går att träna bort: ekonomi, boende, tillgång till idrottsanläggningar och tid. Att säga att alla kan välja ett hälsosamt liv förutsätter att valet är möjligt.',
        ],
      },
      {
        heading: '2. Kondition',
        paragraphs: [
          'Kondition är kroppens förmåga att ta upp, transportera och använda syre under arbete. Den mäts oftast som maximal syreupptagning, VO2max, i milliliter syre per kilogram kroppsvikt och minut.',
          'Vid arbete ökar hjärtfrekvensen och slagvolymen så att mer blod passerar musklerna. Ett vältränat hjärta kan pumpa mer blod per slag och behöver därför färre slag i vila.',
          'Lågintensiv träning under lång tid bygger uthållighet och ökar mängden mitokondrier i musklerna. Högintensiv intervallträning förbättrar syreupptagningen snabbare men är mer krävande.',
          'Konditionen förbättras av regelbundenhet mer än av enstaka hårda pass. Tre pass i veckan under några månader ger tydlig effekt; ett pass i veckan ger nästan ingen.',
        ],
      },
      {
        heading: '3. Styrka och rörlighet',
        paragraphs: [
          'Styrka är förmågan att utveckla kraft mot ett motstånd. Den delas ofta in i maximal styrka, uthållighetsstyrka och explosiv styrka, och de tränas på olika sätt.',
          'Muskler växer genom att belastas över sin vanliga nivå och sedan få vila. Kroppsviktsträning, gummiband och fria vikter fungerar alla, förutsatt att belastningen ökar gradvis.',
          'Rörlighet är förmågan att röra en led genom sitt fulla rörelseomfång. Den påverkas av ledens utformning, musklernas längd och av hur ofta rörelsen utförs.',
          'Statisk stretching före aktivitet försämrar tillfälligt kraften och rekommenderas inte som uppvärmning. Dynamisk uppvärmning med rörelser genom hela omfånget förbereder kroppen bättre.',
        ],
      },
      {
        heading: '4. Återhämtning',
        paragraphs: [
          'Träning bryter ner och vila bygger upp. Utan tillräcklig återhämtning uteblir effekten och risken för skada och överträning ökar.',
          'Sömn är den viktigaste återhämtningsfaktorn. Ungdomar behöver cirka åtta till tio timmar per natt, och brist på sömn sänker både prestation och motivation.',
          'Muskelvärk som håller i sig mer än ett par dygn, stigande vilopuls och försämrad prestation är tecken på att belastningen varit för hög.',
          'Återhämtning handlar också om variation. Att varva hårda pass med lättare rörelse, promenader och stretch ger bättre resultat än att träna samma sak varje dag.',
        ],
      },
      {
        heading: '5. Att mäta sin utveckling',
        paragraphs: [
          'Vilopulsen mäts bäst på morgonen innan du stigit upp. En sjunkande vilopuls över tid är ett tecken på förbättrad kondition; en plötsligt stigande puls kan vara tecken på sjukdom eller överträning.',
          'Borgskalan från 6 till 20 anger upplevd ansträngning. Den är ett enkelt och pålitligt redskap, särskilt när pulsband saknas eller pulsen påverkas av värme och nervositet.',
          'Enkla tester som coopertest, plankan och sit-and-reach ger jämförelsetal, men bara om de utförs på samma sätt varje gång. Testresultat är indikatorer, inte betyg.',
          'Träningsdagbok med datum, passets innehåll, upplevd ansträngning och sömn ger en bild över tid som ett enskilt test aldrig kan ge.',
        ],
      },
    ],
    model: {
      title: 'Modell: träningseffekt',
      formula: 'belastning + återhämtning över tid ⇒ förbättrad kapacitet',
      symbols: [
        { symbol: 'belastning', meaning: 'den mängd och intensitet kroppen utsätts för' },
        { symbol: 'återhämtning', meaning: 'sömn, vila och näring som bygger upp igen' },
        { symbol: 'VO2max', meaning: 'maximalt syreupptag, mått på kondition' },
      ],
      note: 'Belastning utan återhämtning ger ingen effekt. Återhämtning utan belastning ger ingen anpassning. Båda krävs.',
    },
    process: {
      title: 'Lägg upp en träningsvecka',
      steps: [
        { label: '1. Kartlägg nuläget', text: 'Hur mycket rör du dig i dag, och hur sover du?' },
        { label: '2. Sätt ett mål', text: 'Formulera ett mål som går att mäta, till exempel springa 3 km utan att stanna.' },
        { label: '3. Fördela passen', text: 'Blanda kondition, styrka och rörlighet och lägg in minst två vilodagar.' },
        { label: '4. Öka gradvis', text: 'Öka mängd eller intensitet med högst cirka tio procent per vecka.' },
        { label: '5. Följ upp', text: 'Utvärdera efter fyra veckor med vilopuls, test eller träningsdagbok.' },
      ],
      note: 'Ett mål som inte går att mäta går inte att utvärdera. Skriv ner målet innan du börjar.',
    },
    example: {
      title: 'Genomfört exempel: från noll till tre pass i veckan',
      steps: [
        { label: '1. Nuläge', text: 'En elev rör sig i skolan men tränar inte på fritiden. Vilopuls 78, sover sex timmar.' },
        { label: '2. Målet', text: 'Tre pass per vecka i åtta veckor, varav ett konditionspass och ett styrkepass.' },
        { label: '3. Upplägget', text: 'Måndag jogg 20 minuter i samtalstempo, onsdag kroppsviktsträning, lördag cykling. Vila de övriga dagarna.' },
        { label: '4. Justeringen', text: 'Efter tre veckor känns joggpassen lätta. Tiden ökas till 25 minuter i stället för att tempot höjs.' },
        { label: '5. Utvärderingen', text: 'Efter åtta veckor är vilopulsen 68, sömnen sju timmar och tre pass känns som rutin.' },
      ],
    },
    misconceptions: [
      { myth: 'Mer träning ger alltid bättre resultat.', correction: 'Utan återhämtning sjunker prestationen och skaderisken ökar. Belastning och vila måste balanseras.' },
      { myth: 'Man måste träna hårt varje gång för att det ska räknas.', correction: 'Lågintensiv och måttlig aktivitet bygger basen. Hårda pass behövs ibland, inte varje gång.' },
      { myth: 'Stretching före träning förebygger skador.', correction: 'Statisk stretching före aktivitet sänker tillfälligt kraften. Dynamisk uppvärmning är effektivare.' },
      { myth: 'Hälsa är bara en fråga om egna val.', correction: 'Sömn, ekonomi, boende och tillgång till anläggningar påverkar möjligheten att leva hälsosamt.' },
    ],
    exam: [
      'Kunna förklara vad som menas med fysisk, psykisk och social hälsa.',
      'Kunna redogöra för vad kondition är och hur den mäts.',
      'Kunna beskriva skillnaden mellan olika former av styrka.',
      'Kunna förklara varför återhämtning och sömn är en del av träningen.',
      'Kunna använda vilopuls och Borgskalan för att bedöma ansträngning.',
      'Kunna lägga upp och utvärdera en träningsvecka med rimliga mål.',
    ],
    inquiry: 'Mät din vilopuls under tre veckor och för träningsdagbok. Analysera vad som påverkar variationerna.',
    assessment:
      'Du visar att du kan området när du kan förklara hur belastning och återhämtning samverkar och använda egna mätningar för att bedöma din utveckling.',
  },

  'traningslara-och-planering': {
    title: 'Träningslära och planering',
    summary:
      'Kapitlet behandlar kroppens energisystem, träningsprinciperna, intensitetszoner och hur ett träningsprogram byggs upp och periodiseras.',
    concepts: ['energisystem', 'specificitet', 'progressiv överbelastning', 'intensitetszon', 'periodisering'],
    intro: [
      'Träning fungerar enligt ett fåtal principer som gäller oavsett idrott. Den som känner till dem kan bedöma andras träningsprogram och förstå varför ett upplägg fungerar eller inte.',
      'Kapitlet går från cellernas energiproduktion till en färdig träningsplan över en termin.',
    ],
    parts: [
      {
        heading: '1. Energisystemen',
        paragraphs: [
          'Musklerna använder ATP som direkt energikälla. ATP lagras i små mängder och måste hela tiden återbildas, och det sker på tre olika sätt.',
          'Det anaeroba alaktiska systemet används vid maximala ansträngningar under cirka tio sekunder. Kreatinfosfat ger snabb energi utan syre men tar slut fort.',
          'Det anaeroba laktiska systemet tar över vid hög intensitet under en till två minuter. Glukos bryts ner utan syre, och mjölksyra bildas som begränsar arbetet.',
          'Det aeroba systemet används vid längre arbete och kräver syre. Det är långsamt att starta men ger mycket energi under lång tid och är grunden för all uthållighetsträning.',
          'Alla tre systemen arbetar samtidigt. Vilket som dominerar avgörs av intensiteten och durationen, inte av vilken idrott som utövas.',
        ],
      },
      {
        heading: '2. Träningsprinciperna',
        paragraphs: [
          'Specificitetsprincipen säger att du blir bra på det du tränar. Vill du springa fort måste du springa, inte bara cykla, eftersom rörelsemönstret är en del av anpassningen.',
          'Progressiv överbelastning innebär att belastningen successivt måste öka för att kroppen ska fortsätta anpassa sig. Ett program som aldrig blir svårare ger snabbt ingen effekt.',
          'Individualitetsprincipen påminner om att samma program ger olika resultat för olika personer. Ålder, träningsbakgrund, sömn och motivation påverkar.',
          'Variationsprincipen handlar om att undvika ensidighet. För mycket av samma belastning ger belastningsskador, medan variation ger allsidig utveckling.',
        ],
      },
      {
        heading: '3. Intensitet och zoner',
        paragraphs: [
          'Intensitet kan anges som procent av maxpuls, som upplevd ansträngning eller som tempo. Maxpuls varierar mellan individer och kan uppskattas med 220 minus ålder, men formeln har stort felmarginal.',
          'Zon 1–2 är låg till måttlig intensitet där du kan prata obehindrat. Den bygger basen, ökar blodvolymen och förbättrar fettförbränningen.',
          'Zon 3–4 är måttlig till hög intensitet där andningen blir tyngre. Här förbättras syreupptagningen och förmågan att hålla tempo.',
          'Zon 5 är maximal intensitet som bara kan hållas kort. Den används sparsamt och kräver god återhämtning efteråt.',
          'Nyckeln är fördelningen. De flesta behöver mycket lågintensiv träning och lite högintensiv, inte tvärtom.',
        ],
      },
      {
        heading: '4. Att bygga ett program',
        paragraphs: [
          'Ett program börjar med en analys: vilket mål, vilken tid finns och vilken nivå är utgångspunkten? Målet styr valet av träning, inte tvärtom.',
          'Uppvärmningen höjer muskel temperaturen, ökar blodflödet och förbereder nervsystemet. Den bör innehålla lättare arbete och rörelser som liknar huvudmomentet.',
          'Huvuddelen innehåller det som målet kräver. Nedvarvningen sänker pulsen gradvis och kan minska stelhet, även om effekten på muskelvärk är begränsad.',
          'Periodisering innebär att träningen planeras i block med olika inriktning. En basperiod med mycket lågintensiv träning följs av en period med mer intensitet före en tävling eller ett test.',
        ],
      },
    ],
    model: {
      title: 'Modell: träningsprogrammets delar',
      formula: 'mål + nuläge + principer ⇒ uppvärmning + huvuddel + nedvarvning',
      symbols: [
        { symbol: 'specificitet', meaning: 'träna det du vill bli bra på' },
        { symbol: 'progressiv överbelastning', meaning: 'ökad belastning över tid' },
        { symbol: 'periodisering', meaning: 'planerad växling mellan block med olika inriktning' },
      ],
      note: 'Ett program utan mål går inte att utvärdera. Skriv målet först och välj träning efter det.',
    },
    process: {
      title: 'Skriv en träningsplan för en termin',
      steps: [
        { label: '1. Målet', text: 'Vad ska du klara i slutet av terminen, och hur mäts det?' },
        { label: '2. Nuläget', text: 'Genomför ett test och notera sömn, tid och utrustning.' },
        { label: '3. Blocken', text: 'Dela terminen i två eller tre perioder med olika tyngdpunkt.' },
        { label: '4. Veckorna', text: 'Fördela passen i veckorna med minst en vilodag och en lättare vecka var fjärde.' },
        { label: '5. Utvärderingen', text: 'Testa igen mellan blocken och justera utifrån resultatet.' },
      ],
      note: 'En lättare vecka var tredje eller fjärde vecka är inte slöseri. Den är där anpassningen sker.',
    },
    example: {
      title: 'Genomfört exempel: plan för ett cooper-test',
      steps: [
        { label: '1. Målet', text: 'Förbättra cooper-testet från 2 200 till 2 500 meter på tio veckor.' },
        { label: '2. Nuläget', text: 'Två löppass i veckan i jämnt tempo, ingen intervallträning, god sömn.' },
        { label: '3. Block 1', text: 'Vecka 1–5: tre lugna löppass i zon 2, ökande från 20 till 35 minuter.' },
        { label: '4. Block 2', text: 'Vecka 6–9: två lugna pass och ett intervallpass med 4 × 3 minuter i zon 4.' },
        { label: '5. Testet', text: 'Vecka 10: lätt vecka och test. Resultatet blev 2 510 meter, vilket motsvarar målet.' },
      ],
    },
    misconceptions: [
      { myth: 'Maxpuls kan beräknas exakt med 220 minus ålder.', correction: 'Formeln är en grov uppskattning med stor spridning. Maxpuls bör mätas om den ska användas för zoner.' },
      { myth: 'Man måste välja ett energisystem och träna det i taget.', correction: 'Alla system arbetar samtidigt. Intensiteten avgör vilket som dominerar.' },
      { myth: 'Hård träning varje pass ger snabbast resultat.', correction: 'Utan lågintensiv bas och återhämtning blir utvecklingen sämre och skaderisken högre.' },
      { myth: 'Ett program som fungerar för en person fungerar för alla.', correction: 'Individualitetsprincipen säger att samma belastning ger olika resultat beroende på bakgrund och förutsättningar.' },
    ],
    exam: [
      'Kunna redogöra för kroppens tre energisystem.',
      'Kunna förklara specificitet och progressiv överbelastning.',
      'Kunna beskriva vad olika intensitetszoner används till.',
      'Kunna bygga ett program med uppvärmning, huvuddel och nedvarvning.',
      'Kunna förklara vad periodisering innebär.',
      'Kunna utvärdera ett träningsprogram mot ett formulerat mål.',
    ],
    inquiry: 'Gör en träningsplan för tio veckor med ett mätbart mål och utvärdera den med ett test före och efter.',
    assessment:
      'Du visar att du kan området när du kan motivera ett programs upplägg utifrån träningsprinciperna och utvärdera det mot ett mätbart mål.',
  },

  'rorelse-och-motorik': {
    title: 'Rörelse och motorik',
    summary:
      'Kapitlet behandlar motoriska färdigheter, koordination och balans, hur teknik lärs in och hur en rörelse kan analyseras.',
    concepts: ['motorik', 'koordination', 'balans', 'teknik', 'rörelseanalys', 'feedback'],
    intro: [
      'All idrottslig prestation bygger på rörelse, och rörelse bygger på samspel mellan nervsystem och muskler. Det går att träna, och det går att analysera.',
      'Kapitlet visar hur färdigheter lärs in och hur man systematiskt kan förbättra en rörelse, oavsett om det gäller kast, hopp eller dans.',
    ],
    parts: [
      {
        heading: '1. Motoriska färdigheter',
        paragraphs: [
          'Motorik är kroppens förmåga att styra och koordinera rörelser. Grovmotorik rör hela kroppen, som att springa och hoppa, medan finmotorik rör små rörelser med precision, som att kasta pil.',
          'Färdigheter delas in i slutna och öppna. En sluten färdighet utförs i en stabil miljö, som ett straffkast, medan en öppen färdighet kräver anpassning till en föränderlig miljö, som att passa i fotboll.',
          'Även tekniken skiljer sig. I en sluten färdighet kan rörelsen repeteras exakt; i en öppen måste den varieras i varje situation.',
          'Motorisk inlärning sker i faser: en kognitiv fas där rörelsen tänks igenom, en associativ fas där den finslipas och en autonom fas där den utförs utan medveten kontroll.',
        ],
      },
      {
        heading: '2. Koordination och balans',
        paragraphs: [
          'Koordination är samordningen av muskler och kroppsdelar till en ändamålsenlig rörelse. Den bygger på information från syn, balansorgan och muskelsensorer.',
          'Balans delas in i statisk balans, att stå still, och dynamisk balans, att behålla kontrollen under rörelse. Båda tränas genom att göra underlaget instabilt eller genom att ta bort synen.',
          'Reaktionsförmåga och rytm är delar av koordinationen. De tränas bäst i situationer som liknar den verkliga, med variation snarare än upprepning av ett fast mönster.',
          'Koordinationen utvecklas snabbast i unga år men kan förbättras i alla åldrar. Ny inlärning, som att lära sig en ny idrott, är effektiv koordinationsträning.',
        ],
      },
      {
        heading: '3. Teknikinlärning och feedback',
        paragraphs: [
          'Inlärning sker genom övning, men också genom att se och efterlikna. Demonstrationer och video ger en bild av rörelsen som eleven kan jämföra sin egen med.',
          'Feedback kan vara intern, från den egna känslan, eller extern, från lärare, film eller mätning. Extern feedback om resultatet är oftast mer användbar än kommentarer om detaljer.',
          'För mycket feedback kan bli ett hinder. Eleven behöver också tid att själv känna efter, annars blir rörelsen beroende av instruktioner.',
          'Varierad träning, där rörelsen utförs i olika hastigheter, riktningar och sammanhang, ger bättre inlärning än enbart repetition av exakt samma situation.',
        ],
      },
      {
        heading: '4. Rörelseanalys',
        paragraphs: [
          'En rörelseanalys börjar med att rörelsen delas in i faser, till exempel ansats, utkast och avslut. Varje fas har sitt eget syfte.',
          'Sedan studeras kroppens delar i varje fas: vinklar, hastigheter, tyngdpunkt och kraftöverföring. En kortare ansats kan ge längre kast om kraften överförs rätt.',
          'Tekniken jämförs med en modell, ofta en erfaren utövare eller en vedertagen beskrivning av rörelsen. Avvikelserna är det som ska tränas.',
          'Analysen avslutas med en åtgärd och en ny mätning. Utan uppföljning blir analysen en beskrivning, inte en förbättring.',
        ],
      },
    ],
    model: {
      title: 'Modell: rörelseanalys i fyra steg',
      formula: 'faser + kroppsdelar + jämförelse + åtgärd ⇒ förbättrad teknik',
      symbols: [
        { symbol: 'sluten färdighet', meaning: 'utförs i stabil miljö med fast rörelsemönster' },
        { symbol: 'öppen färdighet', meaning: 'kräver anpassning till föränderlig miljö' },
        { symbol: 'feedback', meaning: 'information om utförande eller resultat' },
      ],
      note: 'Analysera en fas i taget. Att försöka rätta allt på en gång gör att eleven inte vet vad som ändrades.',
    },
    process: {
      title: 'Förbättra en rörelse',
      steps: [
        { label: '1. Filma', text: 'Spela in rörelsen från sidan och framifrån i normalt tempo.' },
        { label: '2. Dela in i faser', text: 'Markera var faserna börjar och slutar.' },
        { label: '3. Jämför', text: 'Jämför med en modell och notera de två viktigaste avvikelserna.' },
        { label: '4. Träna en sak', text: 'Välj en avvikelse och träna den med en förenklad övning.' },
        { label: '5. Filma igen', text: 'Jämför ny inspelning med den första och avgör om ändringen syns.' },
      ],
      note: 'En förenklad övning som isolerar en detalj ger snabbare inlärning än att upprepa hela rörelsen.',
    },
    example: {
      title: 'Genomfört exempel: längdhopp',
      steps: [
        { label: '1. Filmen', text: 'Eleven hoppar 3,80 meter. Filmen visar att ansatsen är långsam och att sista steget är kort.' },
        { label: '2. Faserna', text: 'Ansats, avstamp, flygfas och landning. Avvikelsen finns i ansatsens sista steg.' },
        { label: '3. Jämförelsen', text: 'Modellen visar att farten ska vara hög och att näst sista steget ska vara längre än det sista.' },
        { label: '4. Övningen', text: 'Fyra ansatser med fokus på att öka farten och sätta ner foten under kroppen.' },
        { label: '5. Resultatet', text: 'Efter fyra veckor är hoppet 4,05 meter och filmen visar ett längre näst sista steg.' },
      ],
    },
    misconceptions: [
      { myth: 'Teknik handlar om att härma någon exakt.', correction: 'Kroppar skiljer sig åt. Tekniken ska anpassas till individens förutsättningar och till situationen.' },
      { myth: 'Koordination är medfött och går inte att träna.', correction: 'Koordination utvecklas genom varierad träning och ny inlärning i alla åldrar.' },
      { myth: 'Mer feedback ger snabbare inlärning.', correction: 'För mycket feedback gör eleven beroende av instruktioner och hindrar den egna känslan för rörelsen.' },
      { myth: 'Öppen och sluten färdighet tränas på samma sätt.', correction: 'Slutna färdigheter kan repeteras exakt, öppna måste tränas med variation och motstånd.' },
    ],
    exam: [
      'Kunna skilja på grovmotorik och finmotorik.',
      'Kunna förklara skillnaden mellan öppna och slutna färdigheter.',
      'Kunna beskriva motorikens tre inlärningsfaser.',
      'Kunna ge exempel på hur balans kan tränas.',
      'Kunna genomföra en rörelseanalys i faser med jämförelse och åtgärd.',
      'Kunna diskutera hur feedback påverkar inlärning.',
    ],
    inquiry: 'Filma en rörelse du vill förbättra, analysera den mot en modell och genomför en åtgärd under fyra veckor.',
    assessment:
      'Du visar att du kan området när du kan analysera en rörelse i faser, identifiera en avvikelse och visa att åtgärden gett effekt.',
  },

  'traningslara-och-planering': {
    title: 'Träningslära och planering',
    summary:
      'Kapitlet behandlar kroppens energisystem, träningsprinciperna, intensitetszoner och hur ett träningsprogram byggs upp och periodiseras.',
    concepts: ['energisystem', 'specificitet', 'progressiv överbelastning', 'intensitetszon', 'periodisering'],
    intro: [
      'Träning fungerar enligt ett fåtal principer som gäller oavsett idrott. Den som känner till dem kan bedöma andras träningsprogram och förstå varför ett upplägg fungerar eller inte.',
      'Kapitlet går från cellernas energiproduktion till en färdig träningsplan över en termin.',
    ],
    parts: [
      {
        heading: '1. Energisystemen',
        paragraphs: [
          'Musklerna använder ATP som direkt energikälla. ATP lagras i små mängder och måste hela tiden återbildas, och det sker på tre olika sätt.',
          'Det anaeroba alaktiska systemet används vid maximala ansträngningar under cirka tio sekunder. Kreatinfosfat ger snabb energi utan syre men tar slut fort.',
          'Det anaeroba laktiska systemet tar över vid hög intensitet under en till två minuter. Glukos bryts ner utan syre och mjölksyra bildas, vilket begränsar arbetet.',
          'Det aeroba systemet används vid längre arbete och kräver syre. Det är långsamt att starta men ger mycket energi under lång tid och är grunden för all uthållighetsträning.',
          'Alla tre systemen arbetar samtidigt. Vilket som dominerar avgörs av intensiteten och durationen, inte av vilken idrott som utövas.',
        ],
      },
      {
        heading: '2. Träningsprinciperna',
        paragraphs: [
          'Specificitetsprincipen säger att du blir bra på det du tränar. Vill du springa fort måste du springa, inte bara cykla, eftersom rörelsemönstret är en del av anpassningen.',
          'Progressiv överbelastning innebär att belastningen successivt måste öka för att kroppen ska fortsätta anpassa sig. Ett program som aldrig blir svårare ger snabbt ingen effekt.',
          'Individualitetsprincipen påminner om att samma program ger olika resultat för olika personer. Ålder, träningsbakgrund, sömn och motivation påverkar.',
          'Variationsprincipen handlar om att undvika ensidighet. För mycket av samma belastning ger belastningsskador, medan variation ger allsidig utveckling.',
        ],
      },
      {
        heading: '3. Intensitet och zoner',
        paragraphs: [
          'Intensitet kan anges som procent av maxpuls, som upplevd ansträngning eller som tempo. Maxpuls varierar mellan individer och kan uppskattas med 220 minus ålder, men formeln har stor felmarginal.',
          'Zon 1–2 är låg till måttlig intensitet där du kan prata obehindrat. Den bygger basen, ökar blodvolymen och förbättrar fettförbränningen.',
          'Zon 3–4 är måttlig till hög intensitet där andningen blir tyngre. Här förbättras syreupptagningen och förmågan att hålla tempo.',
          'Zon 5 är maximal intensitet som bara kan hållas kort. Den används sparsamt och kräver god återhämtning efteråt.',
          'Nyckeln är fördelningen. De flesta behöver mycket lågintensiv träning och lite högintensiv, inte tvärtom.',
        ],
      },
      {
        heading: '4. Att bygga ett program',
        paragraphs: [
          'Ett program börjar med en analys: vilket mål finns, vilken tid finns och vilken nivå är utgångspunkten? Målet styr valet av träning, inte tvärtom.',
          'Uppvärmningen höjer muskel temperaturen, ökar blodflödet och förbereder nervsystemet. Den bör innehålla lättare arbete och rörelser som liknar huvudmomentet.',
          'Huvuddelen innehåller det som målet kräver. Nedvarvningen sänker pulsen gradvis och kan minska stelhet, även om effekten på muskelvärk är begränsad.',
          'Periodisering innebär att träningen planeras i block med olika inriktning. En basperiod med mycket lågintensiv träning följs av en period med mer intensitet före ett test eller en tävling.',
        ],
      },
    ],
    model: {
      title: 'Modell: träningsprogrammets delar',
      formula: 'mål + nuläge + principer ⇒ uppvärmning + huvuddel + nedvarvning',
      symbols: [
        { symbol: 'specificitet', meaning: 'träna det du vill bli bra på' },
        { symbol: 'progressiv överbelastning', meaning: 'ökad belastning över tid' },
        { symbol: 'periodisering', meaning: 'planerad växling mellan block med olika inriktning' },
      ],
      note: 'Ett program utan mål går inte att utvärdera. Skriv målet först och välj träning efter det.',
    },
    process: {
      title: 'Skriv en träningsplan för en termin',
      steps: [
        { label: '1. Målet', text: 'Vad ska du klara i slutet av terminen, och hur mäts det?' },
        { label: '2. Nuläget', text: 'Genomför ett test och notera sömn, tid och utrustning.' },
        { label: '3. Blocken', text: 'Dela terminen i två eller tre perioder med olika tyngdpunkt.' },
        { label: '4. Veckorna', text: 'Fördela passen med minst en vilodag och en lättare vecka var fjärde.' },
        { label: '5. Utvärderingen', text: 'Testa igen mellan blocken och justera utifrån resultatet.' },
      ],
      note: 'En lättare vecka var tredje eller fjärde vecka är inte slöseri. Den är där anpassningen sker.',
    },
    example: {
      title: 'Genomfört exempel: plan för ett cooper-test',
      steps: [
        { label: '1. Målet', text: 'Förbättra cooper-testet från 2 200 till 2 500 meter på tio veckor.' },
        { label: '2. Nuläget', text: 'Två löppass i veckan i jämnt tempo, ingen intervallträning, god sömn.' },
        { label: '3. Block 1', text: 'Vecka 1–5: tre lugna löppass i zon 2, ökande från 20 till 35 minuter.' },
        { label: '4. Block 2', text: 'Vecka 6–9: två lugna pass och ett intervallpass med 4 × 3 minuter i zon 4.' },
        { label: '5. Testet', text: 'Vecka 10: lätt vecka och test. Resultatet blev 2 510 meter, vilket motsvarar målet.' },
      ],
    },
    misconceptions: [
      { myth: 'Maxpuls kan beräknas exakt med 220 minus ålder.', correction: 'Formeln är en grov uppskattning med stor spridning. Maxpuls bör mätas om den ska användas för zoner.' },
      { myth: 'Man måste välja ett energisystem och träna det i taget.', correction: 'Alla system arbetar samtidigt. Intensiteten avgör vilket som dominerar.' },
      { myth: 'Hård träning varje pass ger snabbast resultat.', correction: 'Utan lågintensiv bas och återhämtning blir utvecklingen sämre och skaderisken högre.' },
      { myth: 'Ett program som fungerar för en person fungerar för alla.', correction: 'Individualitetsprincipen säger att samma belastning ger olika resultat beroende på bakgrund och förutsättningar.' },
    ],
    exam: [
      'Kunna redogöra för kroppens tre energisystem.',
      'Kunna förklara specificitet och progressiv överbelastning.',
      'Kunna beskriva vad olika intensitetszoner används till.',
      'Kunna bygga ett program med uppvärmning, huvuddel och nedvarvning.',
      'Kunna förklara vad periodisering innebär.',
      'Kunna utvärdera ett träningsprogram mot ett formulerat mål.',
    ],
    inquiry: 'Gör en träningsplan för tio veckor med ett mätbart mål och utvärdera den med ett test före och efter.',
    assessment:
      'Du visar att du kan området när du kan motivera ett programs upplägg utifrån träningsprinciperna och utvärdera det mot ett mätbart mål.',
  },

  'rorelse-och-motorik': {
    title: 'Rörelse och motorik',
    summary:
      'Kapitlet behandlar motoriska färdigheter, koordination och balans, hur teknik lärs in och hur en rörelse kan analyseras systematiskt.',
    concepts: ['motorik', 'koordination', 'balans', 'teknik', 'rörelseanalys', 'feedback'],
    intro: [
      'All idrottslig prestation bygger på rörelse, och rörelse bygger på samspel mellan nervsystem och muskler. Det går att träna, och det går att analysera.',
      'Kapitlet visar hur färdigheter lärs in och hur man systematiskt förbättrar en rörelse, oavsett om det gäller kast, hopp eller dans.',
    ],
    parts: [
      {
        heading: '1. Motoriska färdigheter',
        paragraphs: [
          'Motorik är kroppens förmåga att styra och koordinera rörelser. Grovmotorik rör hela kroppen, som att springa och hoppa, medan finmotorik rör små rörelser med precision.',
          'Färdigheter delas in i slutna och öppna. En sluten färdighet utförs i en stabil miljö, som ett straffkast, medan en öppen färdighet kräver anpassning till en föränderlig miljö, som att passa i fotboll.',
          'Även tekniken skiljer sig. I en sluten färdighet kan rörelsen repeteras exakt; i en öppen måste den varieras i varje situation.',
          'Motorisk inlärning sker i faser: en kognitiv fas där rörelsen tänks igenom, en associativ fas där den finslipas och en autonom fas där den utförs utan medveten kontroll.',
        ],
      },
      {
        heading: '2. Koordination och balans',
        paragraphs: [
          'Koordination är samordningen av muskler och kroppsdelar till en ändamålsenlig rörelse. Den bygger på information från syn, balansorgan och muskelsensorer.',
          'Balans delas in i statisk balans, att stå still, och dynamisk balans, att behålla kontrollen under rörelse. Båda tränas genom att göra underlaget instabilt eller ta bort synen.',
          'Reaktionsförmåga och rytm är delar av koordinationen. De tränas bäst i situationer som liknar den verkliga, med variation snarare än upprepning av ett fast mönster.',
          'Koordinationen utvecklas snabbast i unga år men kan förbättras i alla åldrar. Ny inlärning, som att lära sig en ny idrott, är effektiv koordinationsträning.',
        ],
      },
      {
        heading: '3. Teknikinlärning och feedback',
        paragraphs: [
          'Inlärning sker genom övning, men också genom att se och efterlikna. Demonstrationer och film ger en bild av rörelsen som eleven kan jämföra sin egen med.',
          'Feedback kan vara intern, från den egna känslan, eller extern, från lärare, film eller mätning. Extern feedback om resultatet är oftast mer användbar än kommentarer om detaljer.',
          'För mycket feedback kan bli ett hinder. Eleven behöver också tid att själv känna efter, annars blir rörelsen beroende av instruktioner.',
          'Varierad träning, där rörelsen utförs i olika hastigheter, riktningar och sammanhang, ger bättre inlärning än enbart repetition av exakt samma situation.',
        ],
      },
      {
        heading: '4. Rörelseanalys',
        paragraphs: [
          'En rörelseanalys börjar med att rörelsen delas in i faser, till exempel ansats, avstamp och avslut. Varje fas har sitt eget syfte.',
          'Sedan studeras kroppens delar i varje fas: vinklar, hastigheter, tyngdpunkt och kraftöverföring. En kortare ansats kan ge längre kast om kraften överförs rätt.',
          'Tekniken jämförs med en modell, ofta en erfaren utövare eller en vedertagen beskrivning av rörelsen. Avvikelserna är det som ska tränas.',
          'Analysen avslutas med en åtgärd och en ny mätning. Utan uppföljning blir analysen en beskrivning, inte en förbättring.',
        ],
      },
    ],
    model: {
      title: 'Modell: rörelseanalys i fyra steg',
      formula: 'faser + kroppsdelar + jämförelse + åtgärd ⇒ förbättrad teknik',
      symbols: [
        { symbol: 'sluten färdighet', meaning: 'utförs i stabil miljö med fast rörelsemönster' },
        { symbol: 'öppen färdighet', meaning: 'kräver anpassning till föränderlig miljö' },
        { symbol: 'feedback', meaning: 'information om utförande eller resultat' },
      ],
      note: 'Analysera en fas i taget. Att försöka rätta allt på en gång gör att eleven inte vet vad som ändrades.',
    },
    process: {
      title: 'Förbättra en rörelse',
      steps: [
        { label: '1. Filma', text: 'Spela in rörelsen från sidan och framifrån i normalt tempo.' },
        { label: '2. Dela in i faser', text: 'Markera var faserna börjar och slutar.' },
        { label: '3. Jämför', text: 'Jämför med en modell och notera de två viktigaste avvikelserna.' },
        { label: '4. Träna en sak', text: 'Välj en avvikelse och träna den med en förenklad övning.' },
        { label: '5. Filma igen', text: 'Jämför ny inspelning med den första och avgör om ändringen syns.' },
      ],
      note: 'En förenklad övning som isolerar en detalj ger snabbare inlärning än att upprepa hela rörelsen.',
    },
    example: {
      title: 'Genomfört exempel: längdhopp',
      steps: [
        { label: '1. Filmen', text: 'Eleven hoppar 3,80 meter. Filmen visar att ansatsen är långsam och att sista steget är kort.' },
        { label: '2. Faserna', text: 'Ansats, avstamp, flygfas och landning. Avvikelsen finns i ansatsens sista steg.' },
        { label: '3. Jämförelsen', text: 'Modellen visar att farten ska vara hög och att näst sista steget ska vara längre än det sista.' },
        { label: '4. Övningen', text: 'Fyra ansatser med fokus på att öka farten och sätta ner foten under kroppen.' },
        { label: '5. Resultatet', text: 'Efter fyra veckor är hoppet 4,05 meter och filmen visar ett längre näst sista steg.' },
      ],
    },
    misconceptions: [
      { myth: 'Teknik handlar om att härma någon exakt.', correction: 'Kroppar skiljer sig åt. Tekniken ska anpassas till individens förutsättningar och till situationen.' },
      { myth: 'Koordination är medfött och går inte att träna.', correction: 'Koordination utvecklas genom varierad träning och ny inlärning i alla åldrar.' },
      { myth: 'Mer feedback ger snabbare inlärning.', correction: 'För mycket feedback gör eleven beroende av instruktioner och hindrar den egna känslan för rörelsen.' },
      { myth: 'Öppna och slutna färdigheter tränas på samma sätt.', correction: 'Slutna färdigheter kan repeteras exakt, öppna måste tränas med variation och motstånd.' },
    ],
    exam: [
      'Kunna skilja på grovmotorik och finmotorik.',
      'Kunna förklara skillnaden mellan öppna och slutna färdigheter.',
      'Kunna beskriva motorikens tre inlärningsfaser.',
      'Kunna ge exempel på hur balans kan tränas.',
      'Kunna genomföra en rörelseanalys i faser med jämförelse och åtgärd.',
      'Kunna diskutera hur feedback påverkar inlärning.',
    ],
    inquiry: 'Filma en rörelse du vill förbättra, analysera den mot en modell och genomför en åtgärd under fyra veckor.',
    assessment:
      'Du visar att du kan området när du kan analysera en rörelse i faser, identifiera en avvikelse och visa att åtgärden gett effekt.',
  },

  'friluftsliv-och-utevistelse': {
    title: 'Friluftsliv och utevistelse',
    summary:
      'Kapitlet behandlar allemansrätten, orientering, klädsel efter väder och hur man planerar och genomför en vistelse i naturen på ett säkert sätt.',
    concepts: ['allemansrätten', 'orientering', 'karttecken', 'lager-på-lager', 'spårlös färd'],
    intro: [
      'Friluftsliv är vistelse i naturen med enkla medel, oavsett om det sker i skogen, i skärgården eller i stadsnära parker. Det kräver kunskap om rättigheter, orientering och säkerhet.',
      'Kapitlet ger de praktiska grunderna för att planera en tur och för att röra sig i naturen utan att lämna spår efter sig.',
    ],
    parts: [
      {
        heading: '1. Allemansrätten',
        paragraphs: [
          'Allemansrätten ger alla rätt att röra sig fritt i naturen, att vistas kortvarigt på annans mark och att plocka bär och svamp. Den gäller i hela Sverige.',
          'Rättigheten bygger på principen inte störa, inte förstöra. Markägaren får inte hindra tillträde till områden där allemansrätten gäller, men den som vistas där måste visa hänsyn.',
          'Allemansrätten omfattar inte att köra motorfordon i terräng, att ta ved, att bryta kvistar eller att göra skada på växande skog. Inte heller att campa på samma plats under längre tid.',
          'I skyddad natur gäller särskilda regler. Nationalparker och naturreservat kan förbjuda eldning, tältning eller tillträde under delar av året av hänsyn till djurlivet.',
        ],
      },
      {
        heading: '2. Orientering',
        paragraphs: [
          'En karta visar terrängen ovanifrån med tecken för höjdkurvor, vattendrag, stigar och bebyggelse. Kartans norr är normalt uppåt, och skalan anger hur många centimeter på kartan som motsvarar en meter i verkligheten.',
          'Kompassen används för att ställa in kartan mot norr. När kartan är orienterad stämmer riktningarna i terrängen med kartan, vilket gör det möjligt att följa en färdväg.',
          'Att gå efter ledstreck innebär att man väljer tydliga linjer i terrängen, som stigar, kraftledningar eller sjöstränder, och håller kurs mot dem i stället för att gå rakt på målet.',
          'Avstånd bedöms bäst genom att räkna steg eller tid. Steglängden varierar med terräng och lutning, så en noggrann uppskattning kräver övning.',
        ],
      },
      {
        heading: '3. Klädsel och utrustning',
        paragraphs: [
          'Lager på lager är principen: ett innerlager som transporterar bort fukt, ett mellanlager som isolerar och ett ytterlager som står emot vind och regn.',
          'Bomull blir tungt och kallt när det är blött. Ull och syntetmaterial behåller värmen bättre och torkar snabbare.',
          'Fötterna är viktigast. Bra strumpor utan sömmar och skor som passar minskar risken för skavsår, som är den vanligaste orsaken till att en tur avbryts.',
          'Utrustningen ska anpassas efter turens längd och väderlek. En extra tröja, en regnjacka, vatten och en ficklampa hör till grundutrustningen även på en kort tur.',
        ],
      },
      {
        heading: '4. Mat, eld och säkerhet',
        paragraphs: [
          'Mat och dryck ska räcka med marginal. Energibehovet ökar i kyla och vid långa turer, och vätskebrist ger huvudvärk och sämre omdöme.',
          'Eldning kräver torrt underlag och hänsyn. I torr terräng kan en liten gnista starta en brand, och eldningsförbud ska alltid respekteras.',
          'Innan en tur lämnas en färdplan till någon hemma: var, när och med vem. Om något händer är det den enda informationen som räddningsinsatser har att utgå från.',
          'Spårlös färd innebär att ta med allt skräp hem, lämna naturen som den var och undvika att trampa sönder känslig vegetation. Det är en del av ansvaret som följer med allemansrätten.',
        ],
      },
    ],
    model: {
      title: 'Modell: planera en tur',
      formula: 'mål + färdväg + väder + utrustning + färdplan ⇒ säker tur',
      symbols: [
        { symbol: 'allemansrätten', meaning: 'rätten att vistas i naturen med ansvar för hänsyn' },
        { symbol: 'ledstreck', meaning: 'tydlig linje i terrängen att orientera efter' },
        { symbol: 'lager på lager', meaning: 'flera tunna lager i stället för ett tjockt' },
      ],
      note: 'Färdplanen är den enskilt viktigaste säkerhetsåtgärden. Den tar en minut att lämna och kan rädda liv.',
    },
    process: {
      title: 'Genomför en friluftsdag',
      steps: [
        { label: '1. Välj mål', text: 'Bestäm plats och längd utifrån gruppens vana och tiden som finns.' },
        { label: '2. Studera kartan', text: 'Markera färdväg, vatten och möjliga reträttvägar.' },
        { label: '3. Kontrollera vädret', text: 'Anpassa klädsel och utrustning efter prognosen och årstiden.' },
        { label: '4. Lämna färdplan', text: 'Berätta för någon var ni går och när ni väntas tillbaka.' },
        { label: '5. Utvärdera', text: 'Efter turen: vad fungerade, vad saknades och vad tar ni med nästa gång?' },
      ],
      note: 'Vänd i tid. Att avbryta en tur är ett beslut som fattas med omdöme, inte ett misslyckande.',
    },
    example: {
      title: 'Genomfört exempel: en dagstur i skogen',
      steps: [
        { label: '1. Målet', text: 'En klass går 8 km i ett naturreservat och äter lunch utomhus.' },
        { label: '2. Kartan', text: 'En markerad slinga med två avtagsvägar. Reservatet förbjuder eldning under sommaren.' },
        { label: '3. Vädret', text: 'Prognosen visar regn på eftermiddagen. Regnjacka och extra strumpor packas.' },
        { label: '4. Färdplanen', text: 'Läraren lämnar rutt och beräknad återkomst till skolans expedition.' },
        { label: '5. Utvärderingen', text: 'Gruppen höll tiden men två elever hade för lite vatten. Nästa gång tas en påminnelse med i packlistan.' },
      ],
    },
    misconceptions: [
      { myth: 'Allemansrätten ger rätt att göra vad som helst i naturen.', correction: 'Den ger rätt att vistas och färdas, men inte att skada mark, vegetation eller att störa.' },
      { myth: 'Bomull är bäst i kyla eftersom det är naturmaterial.', correction: 'Bomull blir tungt och kallt när det blir blött. Ull och syntet behåller värmen bättre.' },
      { myth: 'Man behöver ingen färdplan om man är van.', correction: 'Vana minskar inte risken för skada. Färdplanen är avgörande om något händer, oavsett erfarenhet.' },
      { myth: 'Det går alltid att elda om man har ved med sig.', correction: 'Eldningsförbud och torr mark kan göra eldning otillåten eller farlig. Reglerna i området gäller före den egna vanan.' },
    ],
    exam: [
      'Kunna redogöra för allemansrättens innehåll och gränser.',
      'Kunna läsa en karta med höjdkurvor, skala och teckenförklaring.',
      'Kunna orientera en karta med kompass och följa ett ledstreck.',
      'Kunna förklara principen lager på lager.',
      'Kunna planera en tur med färdplan och anpassad utrustning.',
      'Kunna redogöra för vad spårlös färd innebär.',
    ],
    inquiry: 'Planera och genomför en friluftsdag med karta, färdplan och packlista, och utvärdera planen efteråt.',
    assessment:
      'Du visar att du kan området när du kan planera en tur med hänsyn till allemansrätt, väder och säkerhet och motivera dina val av utrustning och färdväg.',
  },

  'livsstil-kost-och-somn': {
    title: 'Livsstil, kost och sömn',
    summary:
      'Kapitlet behandlar energi och näringsämnen, vätska och måltider i samband med träning, sömn och stress samt hur doping, tobak och alkohol påverkar prestation och hälsa.',
    concepts: ['energibalans', 'näringsämne', 'kolhydratladdning', 'sömnhygien', 'doping'],
    intro: [
      'Träning ger bara effekt om kroppen får det den behöver för att bygga upp sig: energi, näring, vätska och sömn.',
      'Kapitlet går igenom vad kroppen använder till vad och hur vardagsvanor påverkar både prestation och långsiktig hälsa.',
    ],
    parts: [
      {
        heading: '1. Energi och näringsämnen',
        paragraphs: [
          'Energibalans innebär att energiintaget motsvarar energiförbrukningen. Underskott ger viktnedgång, överskott viktuppgång, oavsett vilken typ av mat som äts.',
          'Kolhydrater lagras som glykogen i muskler och lever och är den viktigaste energikällan vid hög intensitet. Vid långvarigt arbete tar fettförbränningen över allt mer.',
          'Protein bygger och reparerar muskler. Behovet ökar något vid hård träning men täcks oftast av normal kost; tillskott ger sällan extra effekt.',
          'Fett behövs för hormoner, cellmembran och upptag av vitaminer. Vitaminer och mineraler fungerar som kofaktorer i ämnesomsättningen, och brist ger symtom långt innan sjukdom syns.',
        ],
      },
      {
        heading: '2. Vätska och måltider kring träning',
        paragraphs: [
          'Vätskebrist sänker prestationen redan vid ett par procents förlust av kroppsvikten. Törst är en sen signal, särskilt i kyla och vid simning.',
          'Vatten räcker för de flesta pass under en timme. Vid längre och svettiga pass kan dryck med elektrolyter behövas, framför allt natrium.',
          'Måltiderna bör fördelas över dagen. Kolhydrater före passet fyller glykogenförråden, och protein och kolhydrater efter passet påskyndar återhämtningen.',
          'Energidrycker och tillskott marknadsförs ofta med löften som inte stöds av forskning. För en ung idrottare är vanlig mat och vatten nästan alltid tillräckligt.',
        ],
      },
      {
        heading: '3. Sömn och stress',
        paragraphs: [
          'Sömn är då kroppen reparerar vävnad, konsoliderar minnen och reglerar hormoner. Ungdomar behöver cirka åtta till tio timmar per natt.',
          'Sömnbrist sänker reaktionstid, styrka och uthållighet och ökar upplevelsen av ansträngning. Den påverkar också humör och motivation, vilket i sin tur påverkar träningen.',
          'Sömnhygien handlar om vanor: fasta tider, mörkt och svalt rum samt ingen skärm och inget koffein sent på kvällen. Koffein har lång halveringstid och kan störa insomning många timmar senare.',
          'Stress kan höja prestationen kortsiktigt men sänker den över tid. Långvarig stress påverkar sömn, matlust och återhämtning och ökar risken för skador.',
        ],
      },
      {
        heading: '4. Doping, tobak och alkohol',
        paragraphs: [
          'Doping är användning av förbjudna preparat för att förbättra prestationen. Inom idrotten finns en förteckning över förbjudna substanser och metoder, och dopingprov tas både i och utanför tävling.',
          'Doping skadar kroppen, bland annat hjärta, lever och hormonsystem, och kan ge bestående men. Det är också ett brott mot idrottens grundidé om lika villkor.',
          'Tobak sänker syreupptagningen och försämrar lungfunktionen. Snus ger nikotinberoende och påverkar blodtryck och återhämtning.',
          'Alkohol försämrar sömnkvalitet, muskelåterhämtning och vätskebalans. Effekten märks även vid mängder som inte ger berusning.',
        ],
      },
    ],
    model: {
      title: 'Modell: återhämtningens fyra ben',
      formula: 'energi + vätska + sömn + rimlig belastning ⇒ återhämtning',
      symbols: [
        { symbol: 'energibalans', meaning: 'intag av energi i förhållande till förbrukning' },
        { symbol: 'glykogen', meaning: 'kolhydrat lagrat i muskler och lever' },
        { symbol: 'sömnhygien', meaning: 'vanor som förbättrar sömnens kvalitet' },
      ],
      note: 'Tillskott kan inte kompensera för brist på sömn, mat och vätska. Grunden avgör resultatet.',
    },
    process: {
      title: 'Analysera din egen livsstil',
      steps: [
        { label: '1. Registrera', text: 'För dagbok i en vecka över måltider, dryck, sömn och träning.' },
        { label: '2. Jämför', text: 'Jämför med rekommendationerna för din ålder och aktivitetsnivå.' },
        { label: '3. Välj en sak', text: 'Ändra en vana i taget, till exempel frukost eller läggtid.' },
        { label: '4. Följ upp', text: 'Utvärdera efter två veckor: märks skillnad i energi, sömn eller prestation?' },
        { label: '5. Resonera', text: 'Förklara vilka faktorer som påverkar mest och varför.' },
      ],
      note: 'En vana i taget. Att ändra allt samtidigt gör det omöjligt att veta vad som gav effekt.',
    },
    example: {
      title: 'Genomfört exempel: en elev med eftermiddagströtthet',
      steps: [
        { label: '1. Registreringen', text: 'Ingen frukost, lunch i skolan, godis på eftermiddagen, sömn sex timmar.' },
        { label: '2. Jämförelsen', text: 'Energiintaget är ojämnt fördelat och sömnen ligger två timmar under rekommendationen.' },
        { label: '3. Ändringen', text: 'Frukost med havregryn och mjölk samt fast läggtid klockan 22.30 i två veckor.' },
        { label: '4. Uppföljningen', text: 'Eftermiddagströttheten minskar och godissuget avtar. Sömnen är nu sju och en halv timme.' },
        { label: '5. Slutsatsen', text: 'Två enkla ändringar gav effekt. Tillskott hade inte behövts.' },
      ],
    },
    misconceptions: [
      { myth: 'Proteinpulver behövs för att bygga muskler.', correction: 'Proteinbehovet täcks nästan alltid av vanlig mat. Tillskott ger ingen extra effekt om behovet redan är uppfyllt.' },
      { myth: 'Man kan kompensera sömnbrist genom att sova ut på helgen.', correction: 'Utsömn på helgen återställer inte fullt ut och rubbar dessutom dygnsrytmen ytterligare.' },
      { myth: 'Energidrycker ger bättre träningseffekt.', correction: 'Koffein kan ge kortvarig pigghet men ersätter inte sömn, mat och vätska och kan störa återhämtningen.' },
      { myth: 'Doping är bara ett regelbrott, inte en hälsorisk.', correction: 'Doping kan ge bestående skador på hjärta, lever och hormonsystem och är både olagligt och farligt.' },
    ],
    exam: [
      'Kunna förklara vad energibalans innebär.',
      'Kunna redogöra för kolhydraternas, proteinernas och fetternas roll.',
      'Kunna beskriva hur vätska och måltider bör fördelas kring träning.',
      'Kunna förklara varför sömn är avgörande för återhämtning.',
      'Kunna ge exempel på sömnhygieniska vanor.',
      'Kunna diskutera hur doping, tobak och alkohol påverkar hälsa och prestation.',
    ],
    inquiry: 'För dagbok över mat, dryck och sömn i en vecka och analysera sambandet med din upplevda energi.',
    assessment:
      'Du visar att du kan området när du kan analysera egna vanor mot rekommendationerna och förklara sambanden mellan kost, sömn och prestation.',
  },

  'sakerhet-och-forsta-hjalpen': {
    title: 'Säkerhet, första hjälpen och skadeförebyggande',
    summary:
      'Kapitlet behandlar vanliga idrottsskador, akut omhändertagande enligt L-ABC och HLR, förebyggande åtgärder och hur risker bedöms inför en aktivitet.',
    concepts: ['belastningsskada', 'trauma', 'L-ABC', 'HLR', 'riskbedömning'],
    intro: [
      'De flesta idrottsskador går att förebygga, och de som ändå inträffar blir mindre allvarliga om de tas om hand snabbt och rätt.',
      'Kapitlet ger grunderna i första hjälpen och i hur en aktivitet förbereds så att riskerna minskar.',
    ],
    parts: [
      {
        heading: '1. Vanliga idrottsskador',
        paragraphs: [
          'Skador delas in i akuta skador, som uppstår vid ett tillfälle, och belastningsskador, som uppstår gradvis av upprepad belastning.',
          'Vanliga akuta skador är stukningar, sträckningar, muskelskador och frakturer. Knä och fotled är mest utsatta eftersom de bär kroppens vikt och utsätts för vridning.',
          'Belastningsskador uppstår när belastningen ökar snabbare än kroppen hinner anpassa sig. Löparknä, hälsporre och seninflammation är exempel.',
          'Tillväxtzoner hos unga är känsliga. Smärta vid tillväxtzonerna, till exempel under knäskålen, kräver vila och ofta professionell bedömning.',
        ],
      },
      {
        heading: '2. Akut omhändertagande',
        paragraphs: [
          'Vid en olycka gäller L-ABC: livsfarligt läge, andning och cirkulation. Först ska platsen säkras så att inte fler skadas, sedan kontrolleras medvetande och andning.',
          'Vid misstänkt fraktur eller nackskada ska personen inte flyttas i onödan. Ring 112 och håll personen varm och lugn tills hjälp kommer.',
          'Vid mjukdelsskada används principerna skydd, vila, kompression och högläge under det första dygnet. Kyla kan lindra smärta men ska inte läggas direkt på huden.',
          'HLR utförs med bröstkompressioner i mitten av bröstkorgen, cirka fem till sex centimeter djupa och hundra till hundra tjugo per minut. Vid misstanke om hjärtstopp ska hjärtstartare hämtas omgående.',
        ],
      },
      {
        heading: '3. Förebyggande arbete',
        paragraphs: [
          'Uppvärmning höjer kroppstemperaturen och förbereder nervsystemet. Den bör innehålla rörelser genom hela ledomfånget och gradvis stigande intensitet.',
          'Gradvis ökning av träningsmängd är det mest effektiva skyddet mot belastningsskador. En vanlig riktlinje är högst cirka tio procent ökning per vecka.',
          'Rätt utrustning minskar risken: skor med passande dämpning, skydd där idrotten kräver det och kläder som inte skaver. Utrustningen ska vara hel och rätt inställd.',
          'Teknik och styrka hör ihop. Stabil core och god kontroll i knä och fotled minskar belastningen på leder och förebygger recidiv efter en skada.',
        ],
      },
      {
        heading: '4. Riskbedömning och ansvar',
        paragraphs: [
          'En riskbedömning identifierar faror, bedömer sannolikhet och konsekvens och anger åtgärder. Den ska göras innan aktiviteten, inte efter.',
          'Underlag, väder, utrustning, gruppens storlek och deltagarnas vana är faktorer som påverkar risken. En övning som är säker på gräs kan vara farlig på asfalt.',
          'Den som leder en aktivitet har ansvar för att instruera, kontrollera utrustning och avbryta om förutsättningarna ändras. Deltagarna har ansvar för att följa instruktioner och rapportera skador.',
          'Efter en incident ska händelsen dokumenteras. Det ger underlag för att ändra rutinerna och hindra att samma sak händer igen.',
        ],
      },
    ],
    model: {
      title: 'Modell: riskbedömning',
      formula: 'fara + sannolikhet + konsekvens ⇒ åtgärd',
      symbols: [
        { symbol: 'L-ABC', meaning: 'livsfarligt läge, andning, cirkulation' },
        { symbol: 'HLR', meaning: 'hjärt-lungräddning med bröstkompressioner' },
        { symbol: 'belastningsskada', meaning: 'skada som uppstår gradvis av upprepad belastning' },
      ],
      note: 'Säkra platsen först. Den som hjälper ska inte själv bli den som behöver hjälp.',
    },
    process: {
      title: 'Hantera en skada på träningen',
      steps: [
        { label: '1. Säkra platsen', text: 'Stoppa aktiviteten och se till att ingen annan skadas.' },
        { label: '2. Bedöm L-ABC', text: 'Kontrollera medvetande, andning och cirkulation.' },
        { label: '3. Larma vid behov', text: 'Ring 112 vid misstänkt allvarlig skada och följ instruktionerna.' },
        { label: '4. Ge första hjälpen', text: 'Skydda, vila, komprimera och höj läge vid mjukdelsskada.' },
        { label: '5. Dokumentera', text: 'Skriv ned vad som hände och följ upp med vård om smärtan kvarstår.' },
      ],
      note: 'Vid osäkerhet om skadans allvar: hellre en kontroll för mycket än en för lite.',
    },
    example: {
      title: 'Genomfört exempel: stukad fotled',
      steps: [
        { label: '1. Situationen', text: 'En elev landar snett efter ett hopp och får ont i fotleden.' },
        { label: '2. Bedömningen', text: 'Platsen säkras, eleven är vaken och andas normalt men kan inte stödja på foten.' },
        { label: '3. Åtgärden', text: 'Foten höjs, kyla läggs på med tyg emellan och fotleden lindas lätt.' },
        { label: '4. Uppföljningen', text: 'Svullnad och kvarstående smärta gör att eleven skickas till vårdcentral för bedömning.' },
        { label: '5. Återgången', text: 'Efter två veckor börjar eleven med balansövningar och gradvis belastning innan full träning.' },
      ],
    },
    misconceptions: [
      { myth: 'Man ska stretcha en sträckning direkt.', correction: 'Akut ska området skyddas och belastningen minskas. Stretching kan förvärra skadan i det akuta skedet.' },
      { myth: 'Kyla ska läggas direkt på huden.', correction: 'Kyla kan ge köldskada. Lägg ett tyg mellan kylpaketet och huden och begränsa tiden.' },
      { myth: 'Man kan träna igen så fort smärtan är borta.', correction: 'Smärtfrihet är inte samma sak som läkning. Återgång ska ske gradvis och prövas steg för steg.' },
      { myth: 'Belastningsskador beror på otur.', correction: 'De uppstår nästan alltid av för snabb ökning av belastning eller ensidig träning och går att förebygga.' },
    ],
    exam: [
      'Kunna skilja på akuta skador och belastningsskador.',
      'Kunna redogöra för L-ABC vid en olycka.',
      'Kunna beskriva hur HLR utförs och när hjärtstartare används.',
      'Kunna förklara principerna för akut omhändertagande av mjukdelsskada.',
      'Kunna ge exempel på förebyggande åtgärder mot idrottsskador.',
      'Kunna göra en riskbedömning inför en aktivitet.',
    ],
    inquiry: 'Gör en riskbedömning för en aktivitet i skolan och föreslå åtgärder för de största riskerna.',
    assessment:
      'Du visar att du kan området när du kan bedöma och hantera en skadesituation enligt L-ABC och motivera förebyggande åtgärder utifrån en riskbedömning.',
  },
};

export const idrottOchHalsa1Chapters = Object.entries(idrottOchHalsa1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
