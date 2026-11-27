// Samhällskunskap – nivå 2 (Gy25).
//
// Fördjupning i politisk teori, makt och påverkan, ekonomisk politik,
// internationell politik samt samhällsvetenskaplig metod.

export const samhallskunskap2 = {
  'politiska-ideologier-och-teorier': {
    title: 'Politiska ideologier och teorier',
    summary:
      'Kapitlet behandlar de klassiska ideologierna, deras syn på frihet och jämlikhet, hur de förändrats över tid och vad en ideologisk analys av en politisk fråga innebär.',
    concepts: ['ideologi', 'frihet', 'jämlikhet', 'konservatism', 'socialism', 'ekologism'],
    intro: [
      'En ideologi är ett sammanhängande system av föreställningar om hur samhället fungerar och bör fungera. Ideologier ger människor ett språk för att bedöma politik.',
      'Kapitlet jämför ideologierna utifrån deras syn på människan, friheten och statens uppgift, och visar hur de förändrats i mötet med nya frågor.',
    ],
    parts: [
      {
        heading: '1. Vad en ideologi är',
        paragraphs: [
          'Ideologier innehåller en beskrivning av verkligheten, en värdering av den och ett program för förändring. De är därför både kunskap och politik.',
          'Begreppet användes först om läran om idéer men fick politisk betydelse under franska revolutionen, då motståndare kallades ideologer.',
          'En ideologi behöver inte vara sluten eller heltäckande. De flesta partier blandar inslag från flera traditioner och anpassar dem till aktuella frågor.',
          'Att analysera ideologiskt innebär att fråga vilka värden som vägs mot varandra, inte bara vilket förslag som läggs fram.',
        ],
      },
      {
        heading: '2. Liberalism',
        paragraphs: [
          'Liberalismen utgår från individens frihet och värdighet. Staten ska skydda rättigheter och inte i onödan begränsa individens val.',
          'Frihet delas ofta in i negativ frihet, att slippa hinder, och positiv frihet, att ha resurser att förverkliga sina mål. Klassisk liberalism betonar den första, socialliberalismen båda.',
          'John Rawls formulerade ett rättvisetest: principerna för samhället ska väljas bakom en okunnighetens slöja, utan att man vet vilken plats man själv får. Då väljer man regler som skyddar de sämst ställda.',
          'Liberalismen har kritiserats för att förutsätta att alla har samma möjlighet att välja, vilket ignoreras av ekonomiska och sociala skillnader.',
        ],
      },
      {
        heading: '3. Konservatism och socialism',
        paragraphs: [
          'Konservatismen betonar tradition, gemenskap och gradvis förändring. Samhället ses som en vävnad av institutioner som vuxit fram och inte bör raseras i hast.',
          'Edmund Burke kritiserade franska revolutionen för att bygga på abstrakta principer i stället för på erfarenhet. Kritiken riktar sig mot rationalistiska projekt som ignorerar människors vanor.',
          'Socialismen utgår från att ekonomisk ojämlikhet skapar orättvisa och begränsar friheten. Medlen skiljer sig: reformer genom val och fackföreningar, eller revolution och gemensamt ägande.',
          'Socialdemokratin har sedan 1900-talet stått för en reformistisk linje där marknadsekonomi kombineras med omfördelning och offentlig välfärd.',
        ],
      },
      {
        heading: '4. Nya dimensioner',
        paragraphs: [
          'Ekologismen menar att ekonomisk tillväxt inte kan fortsätta på bekostnad av ekosystemen. Frågan om gränser för tillväxten utmanar både liberalism och socialism.',
          'Feminismen analyserar maktförhållanden mellan könen och menar att den personliga sfären är politisk. Olika feministiska riktningar skiljer sig i synen på orsaker och lösningar.',
          'Nationalismen som ideologi betonar folkets gemenskap och rätten till egen stat. Den kan kombineras med både liberala och auktoritära ideal.',
          'GAL-TAN-skalan beskriver en dimension från grön/alternativ till traditionell/nationell, som kompletterar den ekonomiska vänster-högerdimensionen.',
        ],
      },
    ],
    model: {
      title: 'Modell: ideologisk analys',
      formula: 'människosyn + frihetssyn + statens roll + syn på jämlikhet ⇒ ideologisk position',
      symbols: [
        { symbol: 'negativ frihet', meaning: 'frånvaro av yttre hinder' },
        { symbol: 'positiv frihet', meaning: 'faktisk möjlighet att förverkliga sina mål' },
        { symbol: 'rättvisa som fairness', meaning: 'Rawls princip om fördelar för de sämst ställda' },
      ],
      note: 'De flesta partier blandar ideologier. Analysen ska visa vilka värden som vägs mot varandra i en konkret fråga.',
    },
    process: {
      title: 'Gör en ideologisk analys av ett förslag',
      steps: [
        { label: '1. Formulera förslaget', text: 'Vad innebär det konkret, och vilka berörs?' },
        { label: '2. Identifiera värdena', text: 'Vilka värden främjas: frihet, trygghet, jämlikhet, tradition, hållbarhet?' },
        { label: '3. Pröva mot ideologier', text: 'Vad skulle liberalism, konservatism och socialism säga om förslaget?' },
        { label: '4. Se på avvägningen', text: 'Vilket värde får vika, och är det motiverat?' },
        { label: '5. Resonera', text: 'Vilken ideologisk position ligger närmast, och vilka invändningar finns?' },
      ],
      note: 'Ideologisk analys handlar om värdekonflikter, inte om att placera partier på en skala.',
    },
    example: {
      title: 'Genomfört exempel: gratis kollektivtrafik för unga',
      steps: [
        { label: '1. Förslaget', text: 'Alla under 20 år reser gratis med kollektivtrafiken, finansierat via skatt.' },
        { label: '2. Värdena', text: 'Jämlikhet i rörelsefrihet, miljövinster och ökad tillgång för unga i glesbygd.' },
        { label: '3. Ideologierna', text: 'Socialliberalism ser ökad positiv frihet; konservatism frågar efter finansiering och familjeansvar; socialism ser omfördelning.' },
        { label: '4. Avvägningen', text: 'Skattemedel tas från andra ändamål, och alla unga får stödet oavsett behov.' },
        { label: '5. Positionen', text: 'Förslaget ligger nära socialliberalism men kan kritiseras från både höger och vänster.' },
      ],
    },
    misconceptions: [
      { myth: 'Ideologier är slutna system som inte förändras.', correction: 'De utvecklas i mötet med nya frågor, som klimat, digitalisering och migration.' },
      { myth: 'Liberalism betyder att staten ska vara så liten som möjligt.', correction: 'Klassisk liberalism betonar begränsad stat, men socialliberalismen ser en aktiv stat som förutsättning för reell frihet.' },
      { myth: 'Vänster och höger räcker för att beskriva politik.', correction: 'Dimensionen kompletteras av GAL-TAN, som fångar värdefrågor om tradition, mångfald och miljö.' },
      { myth: 'Konservatism innebär motstånd mot all förändring.', correction: 'Konservatism förespråkar gradvis förändring med hänsyn till tradition och institutioner, inte stillestånd.' },
    ],
    exam: [
      'Kunna förklara vad en ideologi är och vilka delar den innehåller.',
      'Kunna redogöra för liberalismens syn på frihet.',
      'Kunna förklara Rawls rättvisetest.',
      'Kunna jämföra konservatism och socialism.',
      'Kunna beskriva ekologism och feminism som ideologiska utmaningar.',
      'Kunna analysera ett politiskt förslag utifrån minst två ideologier.',
    ],
    inquiry: 'Välj en aktuell politisk fråga och analysera hur tre ideologier skulle motivera olika ståndpunkter.',
    assessment:
      'Du visar att du kan området när du kan identifiera värdekonflikter i ett förslag och motivera en ideologisk position med argument från flera traditioner.',
  },

  'makt-paverkan-och-demokratins-villkor': {
    title: 'Makt, påverkan och demokratins villkor',
    summary:
      'Kapitlet behandlar olika former av makt, lobbying och påverkansarbete, mediernas roll och de villkor som krävs för att demokratin ska fungera.',
    concepts: ['makt', 'lobbying', 'agenda', 'filterbubbla', 'demokratins villkor'],
    intro: [
      'Formell makt finns i riksdag och regering, men påverkan sker också genom medier, organisationer, kapital och nätverk.',
      'Kapitlet undersöker hur makt utövas, hur opinion formas och vilka institutioner som skyddar demokratin mot urholkning.',
    ],
    parts: [
      {
        heading: '1. Maktens former',
        paragraphs: [
          'Robert Dahl definierade makt som förmågan att få någon att göra något den annars inte skulle göra. Andra har breddat begreppet till att omfatta att kunna sätta dagordningen.',
          'Steven Lukes skiljer på tre dimensioner: öppen makt i beslut, makt att hålla frågor utanför dagordningen och makt att forma människors föreställningar om vad de vill.',
          'Strukturell makt finns inbyggd i institutioner och regler, till exempel i hur riksdagens utskott arbetar eller hur en myndighet är organiserad.',
          'Makt behöver inte utövas av en ond aktör. Den kan vara en effekt av systemets utformning, vilket gör den svårare att upptäcka.',
        ],
      },
      {
        heading: '2. Påverkan och lobbying',
        paragraphs: [
          'Lobbying är organiserad påverkan på beslutsfattare. Den sker genom samtal, remissvar, kampanjer och expertutlåtanden.',
          'Möjligheten att påverka är ojämnt fördelad. Organisationer med resurser, jurister och nätverk har lättare att nå fram än enskilda medborgare.',
          'Sverige har en lång tradition av remissförfarande, där myndigheter och organisationer får yttra sig över förslag. Det ger insyn men gynnar etablerade aktörer.',
          'Regler om registrering av lobbyister diskuteras i flera länder. Syftet är insyn, inte att förbjuda påverkan, som är en del av det demokratiska samtalet.',
        ],
      },
      {
        heading: '3. Medier och opinion',
        paragraphs: [
          'Medierna har en granskande roll och kan sätta dagordningen genom vad som rapporteras och hur. Det kallas agenda-setting.',
          'Sociala medier har sänkt tröskeln för att publicera men också skapat nya problem: desinformation, polarisering och algoritmer som förstärker engagemang framför noggrannhet.',
          'Filterbubblor innebär att användare mest ser innehåll som bekräftar deras uppfattningar. Forskningen visar att effekten varierar och att många fortfarande möter andra åsikter.',
          'Public service finansieras kollektivt och har ett särskilt uppdrag att ge opartisk information. Dess oberoende är en demokratisk fråga, inte bara en mediepolitisk.',
        ],
      },
      {
        heading: '4. Demokratins villkor',
        paragraphs: [
          'Fria val är nödvändiga men inte tillräckliga. Rättsstat, yttrandefrihet, organisationsfrihet och oberoende domstolar krävs för att valen ska betyda något.',
          'Ett starkt civilt samhälle med fria organisationer skapar mellanrum mellan stat och medborgare och kan mobilisera mot maktmissbruk.',
          'Demokratin skyddas också av transparens: offentlighetsprincipen ger insyn i myndigheternas arbete och gör det möjligt att granska makten.',
          'Urholkning sker ofta gradvis. Att domstolar tillsätts politiskt eller att medier köps upp kan ske lagligt men ändå försvaga demokratin.',
        ],
      },
    ],
    model: {
      title: 'Modell: maktens tre ansikten',
      formula: 'beslut + dagordning + föreställningar ⇒ makt',
      symbols: [
        { symbol: 'agenda-setting', meaning: 'makten att bestämma vilka frågor som uppmärksammas' },
        { symbol: 'lobbying', meaning: 'organiserad påverkan på beslutsfattare' },
        { symbol: 'offentlighetsprincipen', meaning: 'rätten till insyn i myndigheters handlingar' },
      ],
      note: 'Den svåraste makten att se är den som formar vad människor tror sig vilja. Den syns inte i något enskilt beslut.',
    },
    process: {
      title: 'Analysera makt i en politisk process',
      steps: [
        { label: '1. Bestäm beslutet', text: 'Vilket beslut fattades, av vem och när?' },
        { label: '2. Kartlägg aktörerna', text: 'Vilka deltog, vilka hade resurser och vilka saknades?' },
        { label: '3. Se på dagordningen', text: 'Vilka alternativ utreddes och vilka uteslöts innan beslutet?' },
        { label: '4. Granska föreställningarna', text: 'Vilka argument ansågs självklara, och varför?' },
        { label: '5. Bedöm', text: 'Var makten öppen, dold eller strukturell?' },
      ],
      note: 'Frånvaro av protester betyder inte samtycke. Den kan bero på att frågan aldrig lyfts.',
    },
    example: {
      title: 'Genomfört exempel: en ny detaljplan',
      steps: [
        { label: '1. Beslutet', text: 'Kommunfullmäktige antar en plan för bostäder på ett grönområde.' },
        { label: '2. Aktörerna', text: 'Byggbolag, kommunala tjänstemän och en lokal förening deltar; hyresgäster i området hörs sent.' },
        { label: '3. Dagordningen', text: 'Frågan gällde antal bostäder, inte om området skulle bebyggas alls.' },
        { label: '4. Föreställningarna', text: 'Bostadsbrist beskrevs som ett akut problem som krävde snabba beslut.' },
        { label: '5. Bedömningen', text: 'Öppen makt i beslutet, dold makt i dagordningen och strukturell makt i planprocessens regler.' },
      ],
    },
    misconceptions: [
      { myth: 'Makt är bara det som syns i beslut.', correction: 'Makt utövas också genom att hålla frågor borta från dagordningen och genom att forma människors uppfattningar.' },
      { myth: 'Lobbying är korruption.', correction: 'Lobbying är laglig påverkan. Problemet är ojämlik tillgång till beslutsfattare och bristande insyn.' },
      { myth: 'Sociala medier har ersatt traditionella medier.', correction: 'De kompletterar varandra. Traditionella medier står fortfarande för en stor del av den granskande rapporteringen.' },
      { myth: 'Demokrati kan inte urholkas lagligt.', correction: 'Urholkning sker ofta genom lagliga ändringar av domstolar, medier och vallagar.' },
    ],
    exam: [
      'Kunna förklara Dahls och Lukes definitioner av makt.',
      'Kunna redogöra för hur lobbying går till och varför tillgången är ojämn.',
      'Kunna förklara vad agenda-setting innebär.',
      'Kunna diskutera filterbubblornas betydelse för opinionen.',
      'Kunna beskriva vilka institutioner som skyddar demokratin.',
      'Kunna analysera en beslutsprocess utifrån maktens tre dimensioner.',
    ],
    inquiry: 'Välj ett lokalt beslut och kartlägg vilka som påverkade det och vilka frågor som aldrig ställdes.',
    assessment:
      'Du visar att du kan området när du kan analysera makt i en konkret process och förklara vilka institutioner som skyddar demokratin och hur de kan försvagas.',
  },

  'ekonomisk-politik-och-fordelning': {
    title: 'Ekonomisk politik och fördelning',
    summary:
      'Kapitlet behandlar finans- och penningpolitik, arbetslöshetens orsaker, fördelningens mekanismer och de politiska avvägningarna i den ekonomiska politiken.',
    concepts: ['finanspolitik', 'penningpolitik', 'strukturell arbetslöshet', 'inflationsmål', 'fördelning'],
    intro: [
      'Den ekonomiska politiken ska samtidigt hålla inflationen låg, sysselsättningen hög och ekonomin växande. Målen kan dra i olika riktningar.',
      'Kapitlet förklarar de viktigaste instrumenten, varför arbetslöshet uppstår och hur den ekonomiska politiken påverkar fördelningen.',
    ],
    parts: [
      {
        heading: '1. Finanspolitik och penningpolitik',
        paragraphs: [
          'Finanspolitik är statens användning av skatter och offentliga utgifter. I en lågkonjunktur kan staten öka utgifterna för att hålla efterfrågan uppe.',
          'Penningpolitik sköts av Riksbanken genom styrräntan. Höjd ränta dämpar inflationen men ökar arbetslösheten på kort sikt.',
          'Riksbanken har ett inflationsmål på två procent med ett mandat som sedan 2022 också omfattar hänsyn till sysselsättning och finansiell stabilitet.',
          'Penningpolitiken är snabbare än finanspolitiken men verkar med fördröjning. Det gör timingen svår och skapar debatt om vem som ska göra vad.',
        ],
      },
      {
        heading: '2. Arbetslöshetens former',
        paragraphs: [
          'Konjunkturarbetslöshet uppstår när efterfrågan faller. Den minskar när ekonomin återhämtar sig.',
          'Strukturell arbetslöshet beror på att kompetens och lediga jobb inte matchar. Den kräver utbildning och rörlighet, inte bara stimulanser.',
          'Friktionsarbetslöshet är den tid det tar att byta jobb. Den finns alltid i en fungerande ekonomi och är inte ett problem i sig.',
          'Ungdomsarbetslösheten är strukturellt högre än genomsnittet eftersom unga saknar erfarenhet och nätverk. Praktik och lärlingsutbildning är vanliga åtgärder.',
        ],
      },
      {
        heading: '3. Fördelningens mekanismer',
        paragraphs: [
          'Inkomster fördelas genom löner, kapitalavkastning och transfereringar. Skatter och bidrag jämnar ut skillnaderna mellan marknadens fördelning och den disponibla inkomsten.',
          'Kapitalinkomsternas andel av de totala inkomsterna har ökat, vilket påverkar fördelningen eftersom kapital är mer ojämnt fördelat än löner.',
          'Skatternas utformning påverkar beteenden. Progressiv beskattning jämnar ut men kan påverka incitament; regressiva skatter drabbar låginkomsttagare relativt hårdare.',
          'Fördelning handlar inte bara om inkomst utan också om förmögenhet, som är betydligt mer koncentrerad och svårare att mäta.',
        ],
      },
      {
        heading: '4. Politiska avvägningar',
        paragraphs: [
          'Ekonomisk politik rymmer målkonflikter: lägre inflation kan kosta arbetstillfällen, och högre skatter kan dämpa investeringar samtidigt som de finansierar trygghet.',
          'Statskulden är ett mått på framtida åtaganden. Hög skuld begränsar handlingsutrymmet vid kriser men är inte farlig i sig om ekonomin växer.',
          'Finanspolitiska ramverk med utgiftstak och överskottsmål infördes efter 1990-talskrisen för att skapa trovärdighet. Ramverket har sedan reviderats.',
          'Ekonomer är oeniga om effekterna av enskilda åtgärder. Det gör den ekonomiska politiken till en fråga om både kunskap och värderingar.',
        ],
      },
    ],
    model: {
      title: 'Modell: ekonomisk politik',
      formula: 'mål + instrument + timing ⇒ avvägning',
      symbols: [
        { symbol: 'styrränta', meaning: 'Riksbankens ränta som styr lånekostnader' },
        { symbol: 'inflationsmål', meaning: 'mål för prisökningstakten, två procent' },
        { symbol: 'strukturell arbetslöshet', meaning: 'arbetslöshet som beror på mismatch mellan kompetens och jobb' },
      ],
      note: 'Ekonomisk politik verkar med fördröjning. Åtgärder som sätts in för sent kan förstärka nästa konjunktursvängning.',
    },
    process: {
      title: 'Analysera ett ekonomiskt förslag',
      steps: [
        { label: '1. Bestäm målet', text: 'Ska förslaget minska arbetslöshet, inflation eller ojämlikhet?' },
        { label: '2. Identifiera instrumentet', text: 'Är det finanspolitik, penningpolitik eller reglering?' },
        { label: '3. Se på tidsaspekten', text: 'När får förslaget effekt, och hur lång är konjunkturen?' },
        { label: '4. Bedöm bieffekterna', text: 'Vilka andra mål påverkas, och hur starkt?' },
        { label: '5. Resonera', text: 'Väg nyttan mot kostnaden och redovisa osäkerheten i bedömningen.' },
      ],
      note: 'Skilj på vad forskningen är enig om och vad som är politisk värdering. Båda finns i varje ekonomisk debatt.',
    },
    example: {
      title: 'Genomfört exempel: sänkt restaurangmoms',
      steps: [
        { label: '1. Målet', text: 'Fler jobb i restaurangbranschen och lägre priser för kunderna.' },
        { label: '2. Instrumentet', text: 'Finanspolitik genom ändrad mervärdesskatt.' },
        { label: '3. Tidsaspekten', text: 'Effekten kommer gradvis; prissänkningar syns snabbare än nyanställningar.' },
        { label: '4. Bieffekterna', text: 'Statens intäkter minskar, och en del av sänkningen tas ut som vinst i stället för lägre pris.' },
        { label: '5. Bedömningen', text: 'Utvärderingar visar begränsad sysselsättningseffekt men viss prissänkning. Kostnaden i skatteintäkter är betydande.' },
      ],
    },
    misconceptions: [
      { myth: 'All arbetslöshet är konjunkturell.', correction: 'Strukturell och friktionsarbetslöshet kräver andra åtgärder än stimulanser.' },
      { myth: 'Riksbanken bestämmer skatterna.', correction: 'Riksbanken sköter penningpolitiken. Skatter och utgifter beslutas av riksdagen.' },
      { myth: 'Lägre skatt ger alltid högre tillväxt.', correction: 'Effekten beror på vilken skatt som sänks, hur den finansieras och vilka offentliga investeringar som trängs undan.' },
      { myth: 'Inflation är alltid skadligt.', correction: 'Låg och förutsägbar inflation är en förutsättning för att priser och löner ska fungera. Problemet är hög och oväntad inflation.' },
    ],
    exam: [
      'Kunna skilja på finanspolitik och penningpolitik.',
      'Kunna förklara Riksbankens inflationsmål.',
      'Kunna skilja på konjunktur-, struktur- och friktionsarbetslöshet.',
      'Kunna redogöra för hur skatter och transfereringar påverkar fördelningen.',
      'Kunna diskutera målkonflikter i den ekonomiska politiken.',
      'Kunna analysera ett ekonomiskt förslag utifrån mål, instrument och bieffekter.',
    ],
    inquiry: 'Välj en ekonomisk åtgärd som diskuterats och granska vilka effekter som går att belägga och vilka som är antaganden.',
    assessment:
      'Du visar att du kan området när du kan analysera ett ekonomiskt förslag utifrån mål, instrument och avvägningar och skilja på belägg och värderingar.',
  },

  'internationell-politik-och-globalisering': {
    title: 'Internationell politik och globalisering',
    summary:
      'Kapitlet behandlar det internationella systemets aktörer och regler, EU:s beslutsprocess, globaliseringens effekter och de globala maktförskjutningarna.',
    concepts: ['suveränitet', 'internationell organisation', 'EU:s beslutsprocess', 'globalisering', 'maktbalans'],
    intro: [
      'Internationell politik saknar en överstatlig regering. Stater samarbetar genom avtal och organisationer men behåller i princip sin suveränitet.',
      'Kapitlet undersöker hur samarbete ändå blir möjligt, hur EU fungerar och vad globaliseringen betyder för statens handlingsutrymme.',
    ],
    parts: [
      {
        heading: '1. Det internationella systemet',
        paragraphs: [
          'Suveränitet innebär att en stat har högsta makt inom sitt territorium. I praktiken begränsas den av avtal, ekonomiskt beroende och internationella normer.',
          'Realismen betonar makt och egenintresse, medan liberalismen betonar institutioner och samarbete. Konstruktivismen undersöker hur normer och identiteter formas.',
          'Internationella organisationer som FN, WTO och IMF skapar regler men saknar egen makt att genomdriva dem utan medlemsstaternas medverkan.',
          'Folkrätten reglerar förhållandet mellan stater, men efterlevnaden varierar. Sanktioner och domstolar är de främsta verktygen mot överträdelser.',
        ],
      },
      {
        heading: '2. EU:s uppbyggnad',
        paragraphs: [
          'EU är en överstatlig organisation där medlemsstaterna överlåtit viss beslutanderätt. Det skiljer unionen från vanliga mellanstatliga organisationer.',
          'Kommissionen föreslår lagar, Europaparlamentet och ministerrådet beslutar, och domstolen tolkar fördragen. Beslutsprocessen är lång och bygger på kompromisser.',
          'Sverige har 21 ledamöter i Europaparlamentet och deltar i ministerrådet. En stor del av svensk lagstiftning har sitt ursprung i EU-beslut.',
          'Eurons medlemskap är obligatoriskt enligt fördraget men Sverige har genom undantag behållit kronan. Frågan är politiskt känslig och har inte prövats i folkomröstning sedan 2003.',
        ],
      },
      {
        heading: '3. Globaliseringens effekter',
        paragraphs: [
          'Globaliseringen har ökat handel, investeringar och kunskapsutbyte. Det har lyft hundratals miljoner ur fattigdom, särskilt i Östasien.',
          'Samtidigt har vissa regioner och branscher förlorat jobb när produktionen flyttat. Det har skapat politisk oro och krav på protektionism.',
          'Globala värdekedjor gör ansvaret otydligt: en vara kan designas i ett land, tillverkas i ett annat och säljas i ett tredje. Arbetsvillkor och miljöpåverkan blir svåra att spåra.',
          'Digitaliseringen har gjort tjänster handelsbara men också skapat nya monopol, eftersom plattformar gynnas av att vara stora.',
        ],
      },
      {
        heading: '4. Maktförskjutning och framtid',
        paragraphs: [
          'Den ekonomiska tyngdpunkten har förskjutits mot Asien. Kina är i dag världens näst största ekonomi och en central aktör i klimat- och handelspolitik.',
          'Geopolitiken har åter blivit viktigare. Handel, teknik och energi används som påtryckningsmedel, vilket ökar risken för blockbildning.',
          'Klimatfrågan kräver globalt samarbete men lider av kollektivt handlande: varje stat tjänar på att andra minskar utsläppen medan den själv avstår.',
          'Globaliseringen är inte oundviklig. Politik kan ändra riktning, och historien visar att perioder av öppna marknader har följts av protektionism.',
        ],
      },
    ],
    model: {
      title: 'Modell: internationellt samarbete',
      formula: 'gemensamt problem + ömsesidigt beroende + institution ⇒ samarbete',
      symbols: [
        { symbol: 'suveränitet', meaning: 'statens högsta makt inom sitt territorium' },
        { symbol: 'överstatlighet', meaning: 'beslutanderätt som överlåtits till en organisation' },
        { symbol: 'kollektivt handlande', meaning: 'problem där varje aktör tjänar på att andra bidrar' },
      ],
      note: 'Samarbete uppstår när kostnaden för att stå utanför är högre än kostnaden för att delta. Det förklarar både EU:s styrka och FN:s svaghet.',
    },
    process: {
      title: 'Analysera en internationell fråga',
      steps: [
        { label: '1. Bestäm frågan', text: 'Vad gäller den: handel, säkerhet, klimat eller mänskliga rättigheter?' },
        { label: '2. Identifiera aktörerna', text: 'Vilka stater och organisationer har intressen, och vilka har makt?' },
        { label: '3. Se på reglerna', text: 'Finns bindande avtal, och vem övervakar dem?' },
        { label: '4. Bedöm incitamenten', text: 'Vad vinner och förlorar varje aktör på att samarbeta?' },
        { label: '5. Resonera', text: 'Vilka förutsättningar krävs för att lösningen ska hålla?' },
      ],
      note: 'Internationella problem löses sällan av god vilja allena. Regler, kontroll och incitament avgör om avtal håller.',
    },
    example: {
      title: 'Genomfört exempel: EU:s klimatpolitik',
      steps: [
        { label: '1. Frågan', text: 'Hur ska utsläppen minska utan att produktion flyttar ut ur unionen?' },
        { label: '2. Aktörerna', text: 'Kommissionen, medlemsstaterna, industrin och Europaparlamentet.' },
        { label: '3. Reglerna', text: 'Utsläppshandel, gemensamma mål och ett gränsjusteringssystem för importer.' },
        { label: '4. Incitamenten', text: 'Alla medlemsstater tjänar på gemensamma regler men vill undvika kostnader för egen industri.' },
        { label: '5. Bedömningen', text: 'En gemensam prisnivå för utsläpp minskar risken för koldioxidläckage, men systemet kräver kontroll och anpassning.' },
      ],
    },
    misconceptions: [
      { myth: 'FN kan tvinga stater att följa sina beslut.', correction: 'FN saknar egen verkställande makt. Säkerhetsrådets vetorätt begränsar dessutom handlingsutrymmet.' },
      { myth: 'EU är antingen en mellanstatlig organisation eller en superstat.', correction: 'EU är en överstatlig organisation med blandad beslutsordning, vilket gör den svår att placera i enkla kategorier.' },
      { myth: 'Globaliseringen styrs av ingen och kan inte påverkas.', correction: 'Handelsregler, skatter och lagstiftning påverkar hur långt globaliseringen går, och historien visar perioder av både öppning och stängning.' },
      { myth: 'Alla länder vinner lika mycket på frihandel.', correction: 'Vinster och förluster fördelas ojämnt mellan länder och mellan grupper inom länder.' },
    ],
    exam: [
      'Kunna förklara vad suveränitet innebär i praktiken.',
      'Kunna skilja på realism och liberalism som teorier om internationell politik.',
      'Kunna redogöra för EU:s viktigaste institutioner och deras roller.',
      'Kunna diskutera globaliseringens vinster och kostnader.',
      'Kunna förklara problemet med kollektivt handlande i klimatpolitiken.',
      'Kunna analysera en internationell fråga utifrån aktörer, regler och incitament.',
    ],
    inquiry: 'Välj ett internationellt avtal och analysera varför det följs eller inte följs av de viktigaste aktörerna.',
    assessment:
      'Du visar att du kan området när du kan analysera internationellt samarbete utifrån aktörer, regler och incitament och förklara EU:s särart.',
  },

  'samhallsvetenskapligt-arbetssatt': {
    title: 'Samhällsvetenskapligt arbetssätt',
    summary:
      'Kapitlet behandlar kvantitativa och kvalitativa metoder, urval och validitet, källkritik av statistik samt hur en egen samhällsvetenskaplig undersökning genomförs.',
    concepts: ['kvantitativ metod', 'kvalitativ metod', 'validitet', 'reliabilitet', 'urval'],
    intro: [
      'Samhällsvetenskap studerar människor som handlar medvetet. Det gör metoderna annorlunda än naturvetenskapens, men kraven på belägg är desamma.',
      'Kapitlet ger redskap för att genomföra en egen undersökning och för att granska andras slutsatser kritiskt.',
    ],
    parts: [
      {
        heading: '1. Kvantitativa och kvalitativa metoder',
        paragraphs: [
          'Kvantitativa metoder arbetar med siffror och syftar till att mäta och jämföra. Enkäter, registerdata och experiment är vanliga.',
          'Kvalitativa metoder arbetar med text och innebörd. Intervjuer, observationer och dokumentanalys används för att förstå hur människor tolkar sin situation.',
          'Metoderna svarar på olika frågor. Enkät ger bredd och översikt, intervju ger djup och nyans. Ofta kombineras de i samma undersökning.',
          'Valet av metod ska styras av frågan, inte av vana. Frågor om omfattning kräver siffror, frågor om mening kräver text.',
        ],
      },
      {
        heading: '2. Urval och generalisering',
        paragraphs: [
          'Ett urval är den del av en population som undersöks. Ett slumpmässigt urval gör det möjligt att generalisera till populationen med känd felmarginal.',
          'Bortfall uppstår när personer i urvalet inte svarar. Om bortfallet är systematiskt snedvrids resultatet, till exempel om unga män svarar mer sällan i en enkät.',
          'Ett bekvämlighetsurval, som att fråga personer i sin egen klass, kan ge intressanta svar men kan inte generaliseras.',
          'Vid kvalitativa intervjuer är urvalet strategiskt. Man väljer personer som kan belysa frågan, och redovisar urvalet öppet.',
        ],
      },
      {
        heading: '3. Validitet och reliabilitet',
        paragraphs: [
          'Validitet handlar om att mäta det man avser mäta. En fråga om politiskt intresse som mäter hur ofta man läser nyheter har begränsad validitet.',
          'Reliabilitet handlar om att mätningen är stabil. Upprepade mätningar ska ge liknande resultat om förhållandena är desamma.',
          'En mätning kan vara reliabel men inte valid: den ger samma svar varje gång men fångar fel sak. Motsatsen är också möjlig men mindre användbar.',
          'Begreppsvaliditet krävs särskilt i samhällsvetenskap, där begrepp som demokrati, klass och trygghet måste operationaliseras till mätbara indikatorer.',
        ],
      },
      {
        heading: '4. Att granska och genomföra',
        paragraphs: [
          'Källkritik av statistik innebär att granska vem som samlat in uppgifterna, vilka definitioner som använts och vad som utelämnats.',
          'Korrelation betyder samvariation. Orsak kräver mer: tidsordning, mekanism och kontroll av bakomliggande faktorer.',
          'En egen undersökning börjar med fråga, val av metod, urval och en plan för analys. Metoden ska beskrivas så att någon annan kan upprepa den.',
          'Slutsatsen ska svara på frågan, redovisa osäkerhet och skilja på vad materialet visar och vad som är egen tolkning.',
        ],
      },
    ],
    model: {
      title: 'Modell: undersökningens kvalitet',
      formula: 'validitet + reliabilitet + redovisat urval ⇒ generaliserbar slutsats',
      symbols: [
        { symbol: 'operationalisering', meaning: 'att göra ett begrepp mätbart' },
        { symbol: 'bortfall', meaning: 'personer i urvalet som inte svarar' },
        { symbol: 'korrelation', meaning: 'samvariation mellan två variabler' },
      ],
      note: 'Ett samband är inte en orsak. Utan mekanism och kontroll av andra faktorer räcker inte samvariation.',
    },
    process: {
      title: 'Genomför en samhällsvetenskaplig undersökning',
      steps: [
        { label: '1. Frågan', text: 'Formulera en fråga som går att besvara med rimliga resurser.' },
        { label: '2. Metoden', text: 'Välj kvantitativ eller kvalitativ metod utifrån frågan.' },
        { label: '3. Urvalet', text: 'Bestäm vilka som ska ingå och hur de väljs ut.' },
        { label: '4. Insamlingen', text: 'Genomför mätningen och dokumentera bortfall och problem.' },
        { label: '5. Analysen', text: 'Redovisa resultat, bedöm validitet och dra en slutsats som håller för osäkerheten.' },
      ],
      note: 'Redovisa bortfall och svagheter. En ärlig begränsning stärker trovärdigheten mer än en dold.',
    },
    example: {
      title: 'Genomfört exempel: ungas politiska intresse',
      steps: [
        { label: '1. Frågan', text: 'Hur stort är det politiska intresset bland elever på skolan?' },
        { label: '2. Metoden', text: 'Enkät med fasta svarsalternativ, kompletterad med fem intervjuer.' },
        { label: '3. Urvalet', text: 'Slumpmässigt urval av 120 elever ur skolans register.' },
        { label: '4. Insamlingen', text: '88 svar. Bortfallet är större bland elever i yrkesprogrammen.' },
        { label: '5. Analysen', text: 'Resultatet kan inte generaliseras eftersom bortfallet är systematiskt; intervjuerna förklarar varför.' },
      ],
    },
    misconceptions: [
      { myth: 'Kvantitativa metoder är mer vetenskapliga än kvalitativa.', correction: 'Metoderna svarar på olika frågor. Kvaliteten beror på hur väl metoden passar frågan och hur noggrant den genomförs.' },
      { myth: 'Ett stort urval gör undersökningen giltig.', correction: 'Ett stort men snedvridet urval ger precisa men felaktiga svar. Urvalets sammansättning är avgörande.' },
      { myth: 'Om två saker samvarierar finns ett orsakssamband.', correction: 'Samvariation kan bero på en tredje faktor eller på omvänd orsaksriktning.' },
      { myth: 'All statistik från myndigheter är objektiv.', correction: 'Myndighetsstatistik är noggrant framtagen men bygger på definitioner och avgränsningar som påverkar resultatet.' },
    ],
    exam: [
      'Kunna skilja på kvantitativ och kvalitativ metod.',
      'Kunna förklara vad ett slumpmässigt urval innebär.',
      'Kunna redogöra för hur bortfall påverkar resultat.',
      'Kunna skilja på validitet och reliabilitet.',
      'Kunna förklara skillnaden mellan korrelation och orsak.',
      'Kunna genomföra och redovisa en egen undersökning med metod och urval.',
    ],
    inquiry: 'Genomför en mindre undersökning om en samhällsfråga på din skola och redovisa metod, urval, bortfall och slutsats.',
    assessment:
      'Du visar att du kan området när du kan genomföra en undersökning med lämplig metod och bedöma vilka slutsatser materialet faktiskt bär.',
  },
};

export const samhallskunskap2Chapters = Object.entries(samhallskunskap2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
