// Svenska – nivå 1 (Gy25).
//
// Kapitel 1 behandlar textens uppbyggnad och läsförståelse. Därefter följer
// retorik, argumentation och källkritik, skrivprocess, litterär analys,
// språklig variation samt språkriktighet.

export const svenska1 = {
  'textens-uppbyggnad-och-lasforstaelse': {
    title: 'Textens uppbyggnad och läsförståelse',
    summary:
      'Kapitlet behandlar texters syfte och mottagare, hur texter byggs upp, läsning på olika nivåer, sambandsmarkörer och hur man sammanfattar och drar slutsatser.',
    concepts: ['syfte', 'mottagare', 'disposition', 'sambandsmarkör', 'inferens'],
    intro: [
      'En text är inte en slumpmässig samling meningar. Den är byggd för att göra något hos en läsare: informera, övertyga, underhålla eller instruera.',
      'Kapitlet ger verktyg för att se hur en text är konstruerad och för att läsa den både översiktligt och på djupet.',
    ],
    parts: [
      {
        heading: '1. Syfte, mottagare och genre',
        paragraphs: [
          'Varje text har ett syfte: att informera, förklara, argumentera, instruera eller berätta. Syftet styr vilka ord, exempel och strukturer som används.',
          'Mottagaren avgör nivån. En text för experter kan använda facktermer utan förklaring, medan en text för allmänheten måste förklara dem.',
          'Genren är en återkommande form med egna konventioner. En nyhetsartikel, en debattartikel och en novell har olika regler för uppbyggnad och språk.',
        ],
      },
      {
        heading: '2. Textens struktur',
        paragraphs: [
          'En sakprosatext har ofta en inledning som väcker intresse och presenterar ämnet, en mittdel som utvecklar det och en avslutning som sammanfattar eller drar slutsatser.',
          'I en argumenterande text presenteras en tes tidigt, följd av argument och bemötande av invändningar. Läsaren ska kunna följa hur slutsatsen byggs upp.',
          'Rubriker, styckeindelning och ingress hjälper läsaren att hitta. En tydlig struktur är en del av textens budskap, inte bara form.',
        ],
      },
      {
        heading: '3. Läsa på olika nivåer',
        paragraphs: [
          'Översiktsläsning ger en bild av helheten: rubriker, ingress, första och sista meningen i stycken. Den används för att snabbt avgöra vad texten handlar om.',
          'Närläsning innebär att stanna vid formuleringar, belägg och detaljer. Då granskas vad som faktiskt står, inte vad man förväntar sig ska stå.',
          'Djupläsning kopplar texten till sammanhang, författarens syfte och egna erfarenheter. Här upptäcks undertexter, ironi och outtalade antaganden.',
        ],
      },
      {
        heading: '4. Samband och sammanhang',
        paragraphs: [
          'Sambandsmarkörer som därför, däremot, trots att och sammanfattningsvis visar hur meningar hänger ihop. De är textens vägvisare.',
          'Referensbindning innebär att ord pekar tillbaka på något tidigare, ofta med pronomen eller synonymer. Den gör att texten hänger samman utan onödig upprepning.',
          'När sambanden är otydliga blir texten svårläst. En vanlig orsak är att syftningen mellan pronomen och det de syftar på är oklar.',
        ],
      },
      {
        heading: '5. Sammanfatta och dra slutsatser',
        paragraphs: [
          'En sammanfattning återger huvudinnehållet med egna ord och utan att lägga till åsikter. Innehåll som inte är väsentligt för huvudlinjen väljs bort.',
          'En inferens är en slutsats som läsaren drar av ledtrådar i texten, utan att det står uttryckligen. Att kunna göra inferenser är en del av läsförståelsen.',
          'Vid analys av en text skiljer man på vad texten säger, vad den antyder och vad läsaren själv tillför. Den distinktionen är grunden för en hållbar tolkning.',
        ],
      },
    ],
    model: {
      title: 'Modell: textens byggstenar',
      formula: 'syfte + mottagare + struktur + samband ⇒ begriplig text',
      symbols: [
        { symbol: 'syfte', meaning: 'vad texten vill åstadkomma' },
        { symbol: 'mottagare', meaning: 'vem texten är skriven för' },
        { symbol: 'sambandsmarkör', meaning: 'ord som visar hur innehållet hänger ihop' },
        { symbol: 'inferens', meaning: 'slutsats som läsaren drar av ledtrådar' },
      ],
      note: 'Fråga alltid efter syfte och mottagare först. Det avgör hur resten av texten ska läsas.',
    },
    process: {
      title: 'Läs och analysera en text',
      steps: [
        { label: '1. Läs översiktligt', text: 'Läs rubrik, ingress och första meningen i varje stycke.' },
        { label: '2. Bestäm syfte och mottagare', text: 'Vad vill texten göra och för vem är den skriven?' },
        { label: '3. Läs närläst', text: 'Markera tes, argument, belägg och viktiga formuleringar.' },
        { label: '4. Följ sambanden', text: 'Markera sambandsmarkörer och kontrollera referensbindningen.' },
        { label: '5. Sammanfatta och värdera', text: 'Återge huvudlinjen med egna ord och bedöm vad texten faktiskt belägger.' },
      ],
      note: 'Skilj på vad texten säger och vad du själv tycker. Analysen ska bygga på texten, inte på egna antaganden.',
    },
    example: {
      title: 'Genomräknat exempel: analys av en kort text',
      steps: [
        { label: '1. Textens början', text: '"Allt fler elever sover för lite. Därför borde skoldagen börja senare."' },
        { label: '2. Syfte och mottagare', text: 'Syftet är att övertyga, mottagaren är beslutsfattare inom skolan.' },
        { label: '3. Struktur', text: 'Först ett påstående som fungerar som tes, sedan en slutsats med därför.' },
        { label: '4. Svaghet', text: 'Påståendet saknar belägg. Läsaren får inte veta var siffrorna kommer ifrån.' },
        { label: '5. Slutsats', text: 'Texten är tydligt uppbyggd men argumentet är inte underbyggt, vilket är en viktig iakttagelse i analysen.' },
      ],
    },
    misconceptions: [
      { myth: 'En text har alltid ett enda syfte.', correction: 'Texter kan ha flera syften samtidigt, till exempel att informera och övertyga.' },
      { myth: 'Läsförståelse handlar om att läsa snabbt.', correction: 'Läsförståelse handlar om att förstå struktur, samband och undertext, inte om tempo.' },
      { myth: 'Allt som står i en text är uttryckligen sagt.', correction: 'Mycket förmedlas genom antydningar och kräver att läsaren drar egna slutsatser.' },
      { myth: 'En sammanfattning får innehålla egna åsikter.', correction: 'En sammanfattning återger textens innehåll neutralt. Egna värderingar hör till analysen.' },
    ],
    exam: [
      'Kunna bestämma en texts syfte och mottagare.',
      'Kunna beskriva en texts struktur.',
      'Kunna skilja på översikts-, när- och djupläsning.',
      'Kunna använda sambandsmarkörer för att följa texten.',
      'Kunna göra inferenser ur en text.',
      'Kunna sammanfatta en text med egna ord.',
    ],
    inquiry: 'Jämför en nyhetsartikel och en debattartikel om samma ämne och beskriv skillnader i syfte och struktur.',
    assessment:
      'Du visar att du kan området när du kan redogöra för hur en text är uppbyggd och belägga din tolkning med exempel ur texten.',
  },

  'retorik-och-muntlig-framstallning': {
    title: 'Retorik och muntlig framställning',
    summary:
      'Kapitlet behandlar ethos, logos och pathos, talets disposition, språkligt framförande samt hur ett tal planeras och hålls.',
    concepts: ['ethos', 'logos', 'pathos', 'disposition', 'framförande'],
    intro: [
      'Retorik är konsten att anpassa sitt budskap till situationen och mottagaren. Den används i tal, samtal och skriftliga texter.',
      'Kapitlet går igenom de tre grundläggande medlen, hur ett tal byggs upp och vad som kännetecknar ett tydligt framförande.',
    ],
    parts: [
      {
        heading: '1. Ethos, logos och pathos',
        paragraphs: [
          'Ethos handlar om talarens trovärdighet. Den byggs av kompetens, ärlighet och ett sätt att tala som känns förtroendeingivande.',
          'Logos är det sakliga argumentet: fakta, orsakssamband och logisk slutsats. Det övertygar genom att vara hållbart och prövbart.',
          'Pathos riktar sig till känslor och värderingar. Det kan vara kraftfullt men får inte ersätta sakliga skäl, då tappar talet trovärdighet.',
        ],
      },
      {
        heading: '2. Talets disposition',
        paragraphs: [
          'Ett klassiskt tal har en inledning som fångar intresset och presenterar ämnet, en bakgrund som ger sammanhang och en huvuddel som utvecklar argumenten.',
          'Avslutningen sammanfattar och lämnar ett tydligt intryck. Det är ofta den del lyssnaren minns bäst, och därför bör den planeras noga.',
          'En tydlig disposition hjälper lyssnaren att följa med. Utan den kan ett innehållsrikt tal ändå upplevas rörigt.',
        ],
      },
      {
        heading: '3. Språk och framförande',
        paragraphs: [
          'Talet lever av variation. Växling i tempo, betoning och pauser gör att lyssnaren kan ta in viktiga formuleringar.',
          'Kroppsspråk, ögonkontakt och hållning påverkar hur budskapet tas emot. Ett tydligt framförande börjar med att du vänder dig mot lyssnarna och talar ut i rummet.',
          'Upprepningar och konkreta exempel är retoriska verktyg, men de ska användas medvetet. Tre exempel på rad är en klassisk och effektiv struktur.',
        ],
      },
      {
        heading: '4. Planera och hålla ett tal',
        paragraphs: [
          'Börja med syfte, mottagare och tidsram. Ett tal på tre minuter rymmer betydligt mindre än de flesta tror.',
          'Skriv stödord, inte en full text som läses upp. Stödorden ska vara tillräckliga för att du ska minnas resonemanget utan att fastna i formuleringar.',
          'Öva framför spegel eller kamera och i tid. Det gör att framförandet blir tryggare och att tiden hålls.',
        ],
      },
    ],
    model: {
      title: 'Modell: retorisk triangel',
      formula: 'ethos (trovärdighet) + logos (saklighet) + pathos (känsla) ⇒ övertygande tal',
      symbols: [
        { symbol: 'ethos', meaning: 'talarens trovärdighet' },
        { symbol: 'logos', meaning: 'sakliga skäl och logik' },
        { symbol: 'pathos', meaning: 'känslor och värderingar' },
        { symbol: 'disposition', meaning: 'ordningen mellan talets delar' },
      ],
      note: 'De tre medlen arbetar tillsammans. Ett ensidigt pathos utan logos upplevs ofta som manipulation.',
    },
    process: {
      title: 'Förbered ett tal',
      steps: [
        { label: '1. Bestäm situationen', text: 'Vilket tillfälle, vilka lyssnare och hur lång tid?' },
        { label: '2. Formulera budskapet', text: 'Vad ska lyssnaren komma ihåg efter talet?' },
        { label: '3. Bygg disposition', text: 'Inledning, bakgrund, huvuddel och avslutning.' },
        { label: '4. Välj medel', text: 'Vilka sakliga skäl, vilken trovärdighet och vilka känslor behövs?' },
        { label: '5. Öva och justera', text: 'Håll tiden, pröva formuleringarna och förbättra framförandet.' },
      ],
      note: 'Ett tal blir tydligare av att ha ett enda huvudbudskap. Flera likställda budskap konkurrerar med varandra.',
    },
    example: {
      title: 'Genomräknat exempel: skolmatens betydelse',
      steps: [
        { label: '1. Inledning', text: '"Varje dag äter femtusen elever lunch i den här kommunen." Det fångar intresset med en konkret siffra.' },
        { label: '2. Bakgrund', text: 'Kort om varför skolmaten diskuteras just nu.' },
        { label: '3. Logos', text: 'Hänvisa till undersökningar om att elever som äter lunch orkar mer under eftermiddagen.' },
        { label: '4. Pathos', text: 'Ett kort exempel på en elev som påverkats av förändringen.' },
        { label: '5. Avslutning', text: 'En tydlig uppmaning som knyter an till inledningen och ger lyssnaren något att göra.' },
      ],
    },
    misconceptions: [
      { myth: 'Retorik handlar om att manipulera.', correction: 'Retorik är att anpassa ett budskap till situation och mottagare. Manipulation är att undanhålla eller förvränga.' },
      { myth: 'Ett bra tal läses upp ordagrant.', correction: 'Uppläsning försvagar ofta kontakten med lyssnaren. Stödord ger ett levande framförande.' },
      { myth: 'Pathos räcker för att övertyga.', correction: 'Känslor utan sakliga skäl ger svag trovärdighet. Medlen behöver samverka.' },
      { myth: 'Kroppsspråk är oviktigt om innehållet är bra.', correction: 'Framförandet påverkar hur budskapet uppfattas och hör till den muntliga kompetensen.' },
    ],
    exam: [
      'Kunna förklara ethos, logos och pathos.',
      'Kunna bygga en fungerande taldisposition.',
      'Kunna använda språklig variation i framförandet.',
      'Kunna anpassa ett tal till mottagare och situation.',
      'Kunna ge återkoppling på ett framförande.',
      'Kunna planera och hålla ett tal inom given tid.',
    ],
    inquiry: 'Håll ett tvåminuterstal för en kamrat och be om återkoppling på ethos, logos och pathos.',
    assessment:
      'Du visar att du kan området när du kan planera, framföra och värdera ett tal utifrån syfte, mottagare och retoriska medel.',
  },

  'argumentation-och-kallkritik': {
    title: 'Argumentation och källkritik',
    summary:
      'Kapitlet behandlar tes, argument och slutsats, argumenttyper, motargument samt källkritikens frågor och bedömning av källtrovärdighet.',
    concepts: ['tes', 'argument', 'belägg', 'motargument', 'källkritik'],
    intro: [
      'Att argumentera är att ge skäl för en ståndpunkt. En hållbar argumentation bygger på belägg, bemöter invändningar och vilar på granskade källor.',
      'Kapitlet ger verktyg för att bygga egna argument och för att granska andras.',
    ],
    parts: [
      {
        heading: '1. Tes, argument och slutsats',
        paragraphs: [
          'Tesen är den ståndpunkt som ska försvaras. Den ska vara tydlig och gå att pröva, inte bara vara en känsla eller ett allmänt tyckande.',
          'Argumenten är skälen som stöder tesen. Varje argument behöver ett belägg: en siffra, ett exempel, ett citat eller en hänvisning till en källa.',
          'Slutsatsen ska följa av argumenten. Om slutsatsen kräver mer än vad argumenten ger uppstår ett glapp i resonemanget.',
        ],
      },
      {
        heading: '2. Argumenttyper och hållbarhet',
        paragraphs: [
          'Sakargument bygger på fakta och logik. De är starkast när belägget är relevant, tillräckligt och kommer från en trovärdig källa.',
          'Värdeargument bygger på etik och normer, medan känsloargument spelar på mottagarens känslor. De kan komplettera sakargument men ersätter dem inte.',
          'Ett vanligt felslut är att generalisera från ett enskilt fall eller att angripa personen i stället för sakfrågan.',
        ],
      },
      {
        heading: '3. Motargument och invändningar',
        paragraphs: [
          'En stark argumentation tar upp invändningar mot den egna tesen och bemöter dem sakligt. Det visar att författaren känner till frågans svårigheter.',
          'Att bemöta ett motargument innebär inte att hålla med. Det kan innebära att visa att invändningen bygger på ett missförstånd eller väger lättare än argumenten för.',
          'Att undvika motargument gör texten svagare, eftersom läsaren själv kommer på invändningarna och då tappar förtroende för resonemanget.',
        ],
      },
      {
        heading: '4. Källkritik',
        paragraphs: [
          'Källkritik handlar om att bedöma om en uppgift är trovärdig. Fyra grundfrågor hjälper: vem står bakom, vad är syftet, vilka belägg finns och när är uppgiften gjord?',
          'En källa kan vara trovärdig i en fråga men inte i en annan. Bedömningen gäller alltså uppgiften, inte bara källan i allmänhet.',
          'Första- och andrahandskällor har olika värde. En ursprunglig rapport är oftast mer användbar än en artikel som återger den, eftersom ledet av tolkningar blir kortare.',
        ],
      },
    ],
    model: {
      title: 'Modell: argumentationens byggstenar',
      formula: 'tes + argument med belägg + bemötta motargument ⇒ hållbar slutsats',
      symbols: [
        { symbol: 'tes', meaning: 'den ståndpunkt som försvaras' },
        { symbol: 'belägg', meaning: 'fakta, exempel eller hänvisning som stöder argumentet' },
        { symbol: 'motargument', meaning: 'invändning mot tesen' },
        { symbol: 'källkritik', meaning: 'bedömning av uppgiftens trovärdighet' },
      ],
      note: 'Fråga alltid vad ett belägg faktiskt visar. Ett belägg kan vara sant men irrelevant för tesen.',
    },
    process: {
      title: 'Granska en argumentation',
      steps: [
        { label: '1. Hitta tesen', text: 'Vilken ståndpunkt försvaras, och är den tydligt formulerad?' },
        { label: '2. Kartlägg argumenten', text: 'Vilka skäl ges och vilka belägg finns för dem?' },
        { label: '3. Pröva hållbarheten', text: 'Är beläggen relevanta, tillräckliga och trovärdiga?' },
        { label: '4. Sök motargument', text: 'Vilka invändningar finns och bemöts de?' },
        { label: '5. Bedöm helheten', text: 'Följer slutsatsen av argumenten eller finns ett glapp?' },
      ],
      note: 'Skilj på att argumentet är sant och att det stöder tesen. Båda behövs för en hållbar argumentation.',
    },
    example: {
      title: 'Genomräknat exempel: granska ett argument',
      steps: [
        { label: '1. Tesen', text: '"Skolan bör förbjuda mobiltelefoner under lektionstid."' },
        { label: '2. Argumentet', text: '"Forskning visar att elever tappar koncentrationen när mobilen finns nära."' },
        { label: '3. Belägget', text: 'Hänvisningen är relevant men otydlig. Vilken forskning, och gäller den svenska förhållanden?' },
        { label: '4. Motargument', text: 'Mobilen kan användas som arbetsverktyg. Ett hållbart svar är att reglera användningen i stället för att förbjuda helt.' },
        { label: '5. Bedömning', text: 'Argumentet är relevant men behöver ett tydligare belägg. Tesen är rimlig men kräver ett mer nyanserat förslag.' },
      ],
    },
    misconceptions: [
      { myth: 'En åsikt är samma sak som ett argument.', correction: 'En åsikt är en ståndpunkt. Ett argument är ett skäl som stöder ståndpunkten.' },
      { myth: 'Ett exempel bevisar en generell slutsats.', correction: 'Ett enskilt exempel kan illustrera men inte bevisa ett generellt påstående.' },
      { myth: 'En källa är antingen trovärdig eller inte.', correction: 'Trovärdigheten bedöms för varje uppgift, inte för källan som helhet.' },
      { myth: 'Motargument försvagar den egna texten.', correction: 'Bemötta motargument stärker texten genom att visa att resonemanget prövats.' },
    ],
    exam: [
      'Kunna formulera en prövbar tes.',
      'Kunna skilja på argument och belägg.',
      'Kunna identifiera argumenttyper.',
      'Kunna bemöta ett motargument sakligt.',
      'Kunna tillämpa källkritikens frågor.',
      'Kunna bedöma en argumentations hållbarhet.',
    ],
    inquiry: 'Jämför två debattartiklar i samma fråga och bedöm vilken som har starkast belägg.',
    assessment:
      'Du visar att du kan området när du kan bygga och granska en argumentation med belägg, motargument och källkritik.',
  },

  'skrivprocessen-och-sakprosa': {
    title: 'Skrivprocessen och sakprosa',
    summary:
      'Kapitlet behandlar skrivprocessens faser, styckeindelning, meningsbyggnad, sakligt språk och bearbetning av text utifrån respons.',
    concepts: ['skrivprocess', 'styckeindelning', 'meningsbyggnad', 'mottagaranpassning', 'respons'],
    intro: [
      'Att skriva är en process, inte en enda handling. Text blir bättre av att planeras, skrivas och bearbetas i flera steg.',
      'Kapitlet behandlar hur en sakprosatext byggs upp och hur språket anpassas så att läsaren kan följa resonemanget.',
    ],
    parts: [
      {
        heading: '1. Skrivprocessens faser',
        paragraphs: [
          'Skrivprocessen börjar med planering: syfte, mottagare, budskap och vilka källor som behövs. Utan planering blir texten lätt spretig.',
          'Därefter följer utkast, där innehållet får komma ned på papper utan att varje formulering är färdig. Att skriva och redigera samtidigt bromsar arbetet.',
          'I bearbetningen granskas struktur, innehåll och språk. Sist sker korrekturläsning med fokus på stavning, skiljetecken och syftningsfel.',
        ],
      },
      {
        heading: '2. Stycke och meningsbyggnad',
        paragraphs: [
          'Ett stycke behandlar en tankegång. Nytt stycke markeras när ämnet skiftar, och ofta inleds stycket med en mening som anger vad det handlar om.',
          'Långa meningar med många bisatser blir svåra att följa. Dela upp dem eller flytta bisatser så att huvudsatsen blir tydlig.',
          'Variation i meningslängd gör texten levande. En kort mening efter en längre kan användas för att markera en viktig poäng.',
        ],
      },
      {
        heading: '3. Sakligt språk och mottagaranpassning',
        paragraphs: [
          'Sakprosa ska vara tydlig och precis. Vaga ord som saker, grejer och liksom ersätts med de begrepp som faktiskt avses.',
          'Mottagaranpassning innebär att förklara facktermer när läsaren inte kan förväntas känna till dem, och att välja exempel som läsaren kan relatera till.',
          'En text som vänder sig till en bred publik bör undvika onödiga förkortningar och alltför specialiserat språk, utan att för den skull bli otydlig.',
        ],
      },
      {
        heading: '4. Bearbetning och respons',
        paragraphs: [
          'Respons är mest användbar när den är konkret. I stället för "bra text" kan läsaren peka på en mening som är otydlig och föreslå en förbättring.',
          'Vid bearbetning arbetar man i ordningen helhet, stycken, meningar och ord. Det är slöseri att finputsa formuleringar i ett stycke som senare tas bort.',
          'Högläsning av den egna texten avslöjar ofta upprepningar, syftningsfel och meningar som är för långa.',
        ],
      },
    ],
    model: {
      title: 'Modell: skrivprocessen',
      formula: 'planera → skriva utkast → bearbeta → korrekturläsa',
      symbols: [
        { symbol: 'planering', meaning: 'syfte, mottagare, innehåll och källor' },
        { symbol: 'utkast', meaning: 'första version där innehållet formas' },
        { symbol: 'bearbetning', meaning: 'förbättring av struktur, innehåll och språk' },
        { symbol: 'korrekturläsning', meaning: 'kontroll av formella fel' },
      ],
      note: 'Bearbeta i rätt ordning: helhet före detaljer. Annars riskerar noggrant arbete att kastas bort.',
    },
    process: {
      title: 'Skriv en sakprosatext',
      steps: [
        { label: '1. Planera', text: 'Bestäm syfte, mottagare och vilka delar texten ska innehålla.' },
        { label: '2. Samla material', text: 'Läs källor, anteckna belägg och skriv ned egna tankar.' },
        { label: '3. Skriv utkast', text: 'Skriv hela texten utan att stanna för detaljer.' },
        { label: '4. Bearbeta', text: 'Kontrollera struktur, stycken och samband mellan delarna.' },
        { label: '5. Korrekturläsa', text: 'Läs högt och rätta stavning, skiljetecken och syftningsfel.' },
      ],
      note: 'En text som är tydlig för dig är inte automatiskt tydlig för läsaren. Låt någon annan läsa och ge respons.',
    },
    example: {
      title: 'Genomräknat exempel: bearbeta en mening',
      steps: [
        { label: '1. Första versionen', text: '"Det är många elever som tycker att det är jobbigt att det är så mycket prov hela tiden på skolan."' },
        { label: '2. Problemet', text: 'Meningen är lång, upprepande och har tre bisatser som skymmer huvudsaken.' },
        { label: '3. Bearbetning', text: '"Många elever upplever att provtrycket är högt."' },
        { label: '4. Kontroll', text: 'Innehållet är detsamma men meningen är kortare och tydligare.' },
        { label: '5. Lärdom', text: 'Stryk utfyllnadsord som "det är" och "som" när de inte behövs.' },
      ],
    },
    misconceptions: [
      { myth: 'En bra text skrivs i ett enda svep.', correction: 'De flesta texter blir bättre av utkast och bearbetning i flera steg.' },
      { myth: 'Korrekturläsning är samma sak som bearbetning.', correction: 'Bearbetning gäller innehåll och struktur. Korrekturläsning gäller formella fel.' },
      { myth: 'Långa meningar verkar mer seriösa.', correction: 'Långa meningar blir ofta svårlästa. Tydlighet går före intryck av tyngd.' },
      { myth: 'Man ska rätta stavfel medan man skriver utkastet.', correction: 'Det bryter skrivflödet. Spara formella rättelser till korrekturläsningen.' },
    ],
    exam: [
      'Kunna beskriva skrivprocessens faser.',
      'Kunna bygga stycken med en tydlig tankegång.',
      'Kunna skriva varierade och begripliga meningar.',
      'Kunna anpassa språket till mottagaren.',
      'Kunna ge och använda konkret respons.',
      'Kunna korrekturläsa en egen text.',
    ],
    inquiry: 'Skriv ett utkast, låt en kamrat ge respons och jämför sedan versionerna.',
    assessment:
      'Du visar att du kan området när du kan planera, skriva och bearbeta en text så att den blir tydlig för läsaren.',
  },

  'skonlitterar-analys': {
    title: 'Skönlitterär analys',
    summary:
      'Kapitlet behandlar berättare och synvinkel, personer, miljö och konflikt, tema, motiv och symbol samt hur en litterär analys skrivs.',
    concepts: ['berättare', 'synvinkel', 'gestaltning', 'tema', 'motiv'],
    intro: [
      'En litterär analys undersöker hur en text är byggd och vad den förmedlar, med belägg i texten. Det är något annat än att tycka om eller sammanfatta boken.',
      'Kapitlet går igenom de viktigaste berättartekniska begreppen och hur de används i en analys.',
    ],
    parts: [
      {
        heading: '1. Berättare och synvinkel',
        paragraphs: [
          'Berättaren är den röst som förmedlar handlingen. En jagberättare deltar själv, medan en tredjepersonberättare står utanför händelserna.',
          'Synvinkeln anger vems perspektiv läsaren får följa. En allvetande berättare kan gå in i flera personer, medan en begränsad berättare bara vet det en person vet.',
          'Berättarens tillförlitlighet varierar. En opålitlig berättare kan förvränga eller undanhålla information, vilket är en del av textens verkan.',
        ],
      },
      {
        heading: '2. Personer, miljö och konflikt',
        paragraphs: [
          'Personerna kan beskrivas direkt, genom att berättaren säger hur de är, eller indirekt genom handlingar, repliker och tankar. Indirekt gestaltning ger läsaren ett aktivt arbete.',
          'Miljön är mer än en bakgrund. Den kan spegla personernas känslor, skapa stämning eller markera sociala skillnader.',
          'Konflikten driver handlingen framåt. Den kan vara mellan personer, inom en person eller mellan en person och samhället.',
        ],
      },
      {
        heading: '3. Tema, motiv och symbol',
        paragraphs: [
          'Temat är textens övergripande fråga, till exempel ensamhet, klass eller skuld. Det formuleras som ett ämne, inte som en sensmoral.',
          'Motiv är återkommande inslag som stöder temat, som en återkommande bild av vatten eller en upprepad replik.',
          'En symbol är ett konkret inslag som står för något abstrakt. Symbolen måste beläggas i texten, inte bara antas av läsaren.',
        ],
      },
      {
        heading: '4. Att skriva en litterär analys',
        paragraphs: [
          'En analys har en tydlig fråga eller tes och bygger på belägg. Varje påstående om texten bör stödjas med citat eller en hänvisning till en händelse.',
          'Strukturera analysen efter aspekter, till exempel berättarteknik, personer och tema, i stället för att återberätta handlingen i ordning.',
          'Undvik att blanda samman textens personer med författaren. Det som en person tycker är inte automatiskt författarens åsikt.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysens byggstenar',
      formula: 'berättare + gestaltning + tema + belägg ⇒ tolkning',
      symbols: [
        { symbol: 'berättare', meaning: 'den röst som förmedlar texten' },
        { symbol: 'gestaltning', meaning: 'hur något visas genom handling, miljö och repliker' },
        { symbol: 'tema', meaning: 'textens övergripande fråga' },
        { symbol: 'belägg', meaning: 'citat eller händelse som stöder tolkningen' },
      ],
      note: 'En tolkning utan belägg i texten är en gissning. Analysen ska visa hur slutsatsen är grundad.',
    },
    process: {
      title: 'Skriv en litterär analys',
      steps: [
        { label: '1. Läs och anteckna', text: 'Markera citat, händelser och återkommande inslag under läsningen.' },
        { label: '2. Bestäm fokus', text: 'Välj en aspekt, till exempel berättarteknik eller tema, och formulera en fråga.' },
        { label: '3. Samla belägg', text: 'Välj de starkaste exemplen och kontrollera att de verkligen stöder påståendet.' },
        { label: '4. Skriv analysen', text: 'Bygg stycken kring påståenden med belägg och tolkning.' },
        { label: '5. Granska', text: 'Kontrollera att varje påstående är underbyggt och att texten inte blir en sammanfattning.' },
      ],
      note: 'En analys kan mycket väl nämna handlingen, men bara som stöd för ett resonemang om hur texten fungerar.',
    },
    example: {
      title: 'Genomräknat exempel: analys av en novell',
      steps: [
        { label: '1. Fokus', text: 'Frågan gäller hur berättarens begränsade synvinkel skapar osäkerhet.' },
        { label: '2. Belägg', text: 'Berättaren vet inte vad den andra personen tänker, och läsaren får bara ledtrådar genom repliker.' },
        { label: '3. Tolkning', text: 'Osäkerheten gör att läsaren ifrågasätter det berättaren påstår, vilket stöder novellens tema om misstro.' },
        { label: '4. Formulering', text: '"Att berättaren aldrig får veta sanningen gör att läsaren delar hennes misstro och temat förstärks."' },
        { label: '5. Kontroll', text: 'Påståendet är underbyggt med två konkreta inslag ur texten.' },
      ],
    },
    misconceptions: [
      { myth: 'En analys är en sammanfattning av handlingen.', correction: 'Analysen undersöker hur texten är byggd och vad den förmedlar. Handling återges bara som stöd.' },
      { myth: 'Berättarens åsikter är författarens åsikter.', correction: 'Berättaren är en konstruktion i texten och kan skilja sig från författaren.' },
      { myth: 'En tolkning är alltid lika bra som en annan.', correction: 'Tolkningar måste vara underbyggda med belägg i texten för att vara hållbara.' },
      { myth: 'En symbol är vad som helst som läsaren associerar till.', correction: 'En symbol måste ha stöd i texten, till exempel genom upprepning eller tydlig koppling.' },
    ],
    exam: [
      'Kunna skilja på olika berättare och synvinklar.',
      'Kunna analysera gestaltning av personer och miljö.',
      'Kunna identifiera konflikt och tema.',
      'Kunna skilja på tema, motiv och symbol.',
      'Kunna belägga en tolkning med citat.',
      'Kunna skriva en strukturerad litterär analys.',
    ],
    inquiry: 'Läs en novell och jämför hur två olika berättare skulle förändra läsarens bild av händelserna.',
    assessment:
      'Du visar att du kan området när du kan bygga en tolkning som är underbyggd med belägg och använda begreppen korrekt.',
  },

  'spraklig-variation': {
    title: 'Språklig variation',
    summary:
      'Kapitlet behandlar språk och identitet, dialekt och sociolekt, skillnader mellan tal och skrift samt språkförändring, lånord och språkattityder.',
    concepts: ['dialekt', 'sociolekt', 'register', 'lånord', 'språkattityd'],
    intro: [
      'Språk varierar mellan platser, grupper och situationer. Variationen är inte ett fel utan en del av språkets funktion.',
      'Kapitlet undersöker vad variationen beror på och hur attityder till olika sätt att tala påverkar människor.',
    ],
    parts: [
      {
        heading: '1. Språk och identitet',
        paragraphs: [
          'Språket signalerar tillhörighet. Genom ordval, uttal och grammatik visar vi vilka vi är och vilka vi vill höra ihop med.',
          'Människor anpassar sitt språk efter samtalspartnern, ofta omedvetet. Anpassningen kan vara ett sätt att skapa samhörighet.',
          'I formella sammanhang används ett mer normerat språk, medan vardagliga sammanhang tillåter mer lediga former.',
        ],
      },
      {
        heading: '2. Dialekt, sociolekt och register',
        paragraphs: [
          'Dialekt är språkliga drag som hör till en geografisk plats, medan sociolekt hör till en social grupp. Båda påverkar ordförråd, uttal och grammatik.',
          'Register är den stilnivå som passar situationen: formellt, neutralt eller informellt. Samma person växlar register beroende på sammanhang.',
          'Att behärska flera register är en tillgång. Det gör det möjligt att delta i olika sammanhang utan att förlora sin identitet.',
        ],
      },
      {
        heading: '3. Talspråk och skriftspråk',
        paragraphs: [
          'Talspråk är situationsberoende och kan använda ofullständiga satser, upprepningar och utfyllnadsord. Skriftspråk kräver att sambanden görs explicita.',
          'Skriften har inte tillgång till tonfall och gester. Därför måste skiljetecken och formuleringar bära en del av det som rösten gör i talet.',
          'Digitala texter ligger mellan tal och skrift. De är ofta informella men skrivna, vilket skapar nya normer för förkortningar, emojier och meningslängd.',
        ],
      },
      {
        heading: '4. Språkförändring och attityder',
        paragraphs: [
          'Språk förändras hela tiden. Nya ord behövs för nya företeelser, och lånord tas in från andra språk, ofta genom tekniska och kulturella kontakter.',
          'Förändringar möts ibland av motstånd. Det som uppfattas som fel idag kan vara allmänt accepterat imorgon, vilket gör språkriktighet till en fråga om normer och sammanhang.',
          'Språkattityder påverkar hur människor bedöms. Föreställningar om att en variant skulle vara finare än en annan är sociala värderingar, inte språkliga fakta.',
        ],
      },
    ],
    model: {
      title: 'Modell: språklig variation',
      formula: 'plats (dialekt) + grupp (sociolekt) + situation (register) ⇒ språklig variation',
      symbols: [
        { symbol: 'dialekt', meaning: 'geografiskt betingade språkdrag' },
        { symbol: 'sociolekt', meaning: 'gruppspecifika språkdrag' },
        { symbol: 'register', meaning: 'stilnivå anpassad till situationen' },
        { symbol: 'lånord', meaning: 'ord som tagits in från ett annat språk' },
      ],
      note: 'Variation är inte detsamma som fel. Bedömningen beror på situationens krav och vilken norm som gäller där.',
    },
    process: {
      title: 'Analysera språklig variation',
      steps: [
        { label: '1. Bestäm situationen', text: 'Formell eller informell, talad eller skriven?' },
        { label: '2. Identifiera särdrag', text: 'Markera ordval, uttal, meningsbyggnad och tilltalsord.' },
        { label: '3. Koppla till grupp eller plats', text: 'Finns drag som hör till dialekt, sociolekt eller register?' },
        { label: '4. Bedöm funktionen', text: 'Vad gör variationen i just den här texten?' },
        { label: '5. Diskutera attityder', text: 'Vilka värderingar förknippas med sättet att tala eller skriva?' },
      ],
      note: 'Undvik att beskriva en variant som sämre. Beskriv i stället vad den används till och i vilket sammanhang.',
    },
    example: {
      title: 'Genomräknat exempel: två versioner av samma sak',
      steps: [
        { label: '1. Formell version', text: '"Vi vill informera om att lokalen är stängd på grund av underhåll."' },
        { label: '2. Informell version', text: '"Hej! Lokalen är stängd ett tag, vi fixar lite."' },
        { label: '3. Skillnader', text: 'Ordet informera mot fixar, fullständig sats mot kortare satser, neutral ton mot personlig ton.' },
        { label: '4. Funktion', text: 'Den formella versionen passar en myndighet, den informella passar en gruppchatt.' },
        { label: '5. Slutsats', text: 'Ingen av versionerna är fel. Valet beror på mottagare och sammanhang.' },
      ],
    },
    misconceptions: [
      { myth: 'Dialekt är dålig svenska.', correction: 'Dialekt är en fullständig språklig variant med egna regler, inte en felaktig form av riksspråket.' },
      { myth: 'Skriftspråk och talspråk följer samma regler.', correction: 'Skriften kräver tydligare samband och skiljetecken eftersom tonfall och gester saknas.' },
      { myth: 'Lånord förstör språket.', correction: 'Lånord har berikat svenskan i århundraden och är en normal del av språkutveckling.' },
      { myth: 'Det finns ett enda korrekt sätt att tala svenska.', correction: 'Flera varianter är korrekta i olika sammanhang. Bedömningen beror på situation och norm.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan dialekt och sociolekt.',
      'Kunna beskriva vad register innebär.',
      'Kunna jämföra talspråk och skriftspråk.',
      'Kunna ge exempel på språkförändring och lånord.',
      'Kunna diskutera språkattityder.',
      'Kunna analysera språklig variation i en text.',
    ],
    inquiry: 'Spela in samma korta berättelse på två sätt, formellt och vardagligt, och jämför språkdragen.',
    assessment:
      'Du visar att du kan området när du kan beskriva variation med begrepp och resonera om dess funktion och värdering.',
  },

  'sprakriktighet-och-stil': {
    title: 'Språkriktighet och stil',
    summary:
      'Kapitlet behandlar skiljetecken, meningsbyggnad och syftning, stil och ordval samt vanliga skrivfel och hur de rättas.',
    concepts: ['skiljetecken', 'huvudsats', 'bisats', 'syftning', 'stil'],
    intro: [
      'Språkriktighet handlar om att göra sig förstådd och att följa de normer som gäller i sammanhanget. Det är inte samma sak som att skriva krångligt.',
      'Kapitlet går igenom de vanligaste formella felen och hur stil och ordval påverkar läsaren.',
    ],
    parts: [
      {
        heading: '1. Skiljetecken',
        paragraphs: [
          'Punkt avslutar en mening, komma skiljer samordnade satser och parenteser, och kolon inför en förklaring, uppräkning eller ett citat.',
          'Semikolon kan användas mellan två nära sammanhängande satser som hade kunnat stå som egna meningar. Det markerar ett närmare samband än en punkt.',
          'Tankstreck markerar ett avbrott eller en inskjuten kommentar. Bindestreck används i sammansättningar och vid avstavning, inte som tankstreck.',
        ],
      },
      {
        heading: '2. Meningsbyggnad och syftning',
        paragraphs: [
          'En mening bör ha en tydlig huvudsats. Bisatser kan flyttas, men huvudsatsen ska gå att hitta även i en lång mening.',
          'Syftningsfel uppstår när det är oklart vad ett pronomen eller en bisats syftar på. "Hon berättade för sin syster att hon hade vunnit" kan betyda två saker.',
          'Lös syftningsfel genom att upprepa substantivet eller skriva om meningen så att syftningen blir entydig.',
        ],
      },
      {
        heading: '3. Stil och ordval',
        paragraphs: [
          'Stil är summan av de val en text gör: ordval, meningslängd, bildspråk och ton. Stilen ska passa syftet och mottagaren.',
          'Precisa verb och substantiv gör texten tydligare än en lång rad adjektiv. "Han gick långsamt" kan bli "han hasade" om det är rätt nyans.',
          'En alltför formell stil kan göra en enkel text svårläst, medan en alltför vardaglig stil kan underminera trovärdigheten i en utredande text.',
        ],
      },
      {
        heading: '4. Vanliga fel och rättelser',
        paragraphs: [
          'Särskrivning av sammansatta ord ändrar betydelsen: "sjuk sköterska" är inte samma sak som "sjuksköterska".',
          'Dubbla negativa uttryck kan ge motsatt betydelse än den avsedda. "Ingen har inte lämnat in" betyder att alla har lämnat in.',
          'Kongruensfel uppstår när ord inte böjs i enlighet med varandra, till exempel "en stort hus". Vid korrekturläsning är det värt att läsa högt.',
        ],
      },
    ],
    model: {
      title: 'Modell: textens formella lager',
      formula: 'skiljetecken + meningsbyggnad + syftning + stil ⇒ läsbar text',
      symbols: [
        { symbol: 'skiljetecken', meaning: 'punkt, komma, kolon, semikolon och tankstreck' },
        { symbol: 'syftning', meaning: 'vad ett pronomen eller uttryck hänvisar till' },
        { symbol: 'stil', meaning: 'textens samlade uttryckssätt' },
        { symbol: 'kongruens', meaning: 'överensstämmelse i böjning mellan ord' },
      ],
      note: 'Formella fel stör läsningen men är lätta att rätta i efterhand. Strukturella problem kräver större omarbetning.',
    },
    process: {
      title: 'Korrekturläs en text',
      steps: [
        { label: '1. Läs högt', text: 'Hör efter var meningarna tar slut och var det hackar.' },
        { label: '2. Kontrollera skiljetecken', text: 'Saknas punkt, eller är kommatecknen felplacerade?' },
        { label: '3. Pröva syftningen', text: 'Kan varje pronomen kopplas till ett entydigt ord?' },
        { label: '4. Granska sammansättningar', text: 'Är orden skrivna ihop där de ska vara det?' },
        { label: '5. Läs baklänges', text: 'Läs mening för mening från slutet för att hitta stavfel och kongruensfel.' },
      ],
      note: 'Ett vanligt skrivfel är att göra en bisats till en egen mening. Kontrollera att varje mening har en huvudsats.',
    },
    example: {
      title: 'Genomräknat exempel: rätta en text',
      steps: [
        { label: '1. Originaltexten', text: '"Vi var på ett stort möte, det var många personer där som tyckte att det var dåligt att vi inte fick mer information om vad som skulle hända."' },
        { label: '2. Problem 1', text: 'Menningen är för lång och har flera bisatser efter varandra.' },
        { label: '3. Problem 2', text: '"Det" syftar otydligt och kan avse både mötet och informationen.' },
        { label: '4. Rättad version', text: '"Många på mötet ansåg att informationen om vad som skulle hända var otillräcklig."' },
        { label: '5. Kontroll', text: 'Texten har en tydlig huvudsats, entydig syftning och färre utfyllnadsord.' },
      ],
    },
    misconceptions: [
      { myth: 'Fler kommatecken gör texten tydligare.', correction: 'Kommatecken ska markera satsgränser och uppräkningar. Felplacerade kommatecken förvirrar.' },
      { myth: 'Ett bindestreck kan användas som tankstreck.', correction: 'Tankstreck och bindestreck har olika funktioner och ser olika ut i typografin.' },
      { myth: 'Särskrivning är en smaksak.', correction: 'Särskrivning kan ändra betydelsen och räknas som ett formellt fel i sammansatta ord.' },
      { myth: 'Språkriktighet handlar bara om stavning.', correction: 'Det gäller även meningsbyggnad, syftning, skiljetecken och stilnivå.' },
    ],
    exam: [
      'Kunna använda skiljetecken korrekt.',
      'Kunna bygga meningar med tydlig huvudsats.',
      'Kunna identifiera och rätta syftningsfel.',
      'Kunna anpassa stil och ordval till syftet.',
      'Kunna rätta särskrivning och kongruensfel.',
      'Kunna korrekturläsa en egen text systematiskt.',
    ],
    inquiry: 'Samla in fem texter, till exempel annonser och inlägg, och rätta de formella fel du hittar.',
    assessment:
      'Du visar att du kan området när du kan hitta och rätta formella fel och motivera dina stilval utifrån syfte och mottagare.',
  },
};

export const svenska1Chapters = Object.entries(svenska1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
