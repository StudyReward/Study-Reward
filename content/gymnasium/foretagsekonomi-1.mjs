// Företagsekonomi – nivå 1 (Gy25).
//
// Fyra kapitel: företagandets villkor, bokföring och bokslut, kalkylering och
// prissättning samt marknadsföring och ledning.

export const foretagsekonomi1 = {
  'foretagandets-villkor': {
    title: 'Företagandets villkor',
    summary:
      'Kapitlet behandlar företagsformer, intressenter, lagar och hur ett företags ekonomi hänger samman med dess syfte och omvärld.',
    concepts: ['företagsform', 'intressent', 'aktiebolag', 'handelsbolag', 'affärsidé'],
    intro: [
      'Ett företag är en organisation som producerar varor eller tjänster för en marknad. Hur det ägs och styrs påverkar både ansvar och ekonomi.',
      'Kapitlet ger grunderna i att välja företagsform och förstå vilka krav som ställs på den som driver företag.',
    ],
    parts: [
      {
        heading: '1. Företagsformer',
        paragraphs: [
          'Enskild firma ägs av en person. Ägaren ansvarar personligt för företagets skulder och företaget beskattas i ägarens deklaration.',
          'Handelsbolag ägs av minst två personer som tecknat bolagsavtal. Ägarna ansvarar solidariskt och personligt för bolagets förpliktelser.',
          'Aktiebolag är en egen juridisk person. Ägarna riskerar bara sitt insatta kapital, men bolaget måste ha aktiekapital och lämna in årsredovisning.',
          'Ekonomisk förening bygger på medlemskap och demokratisk styrning. Den passar samverkan mellan många ägare, till exempel kooperativ.',
        ],
      },
      {
        heading: '2. Intressenter och ansvar',
        paragraphs: [
          'Ägare vill ha avkastning, kunder vill ha nytta, anställda vill ha arbete och lön och samhället vill ha skatt och regelefterlevnad.',
          'Intressentmodellen gör det tydligt att företagsbeslut fördelar nytta och kostnad mellan grupper som inte har samma makt.',
          'Hållbarhet delas ofta i tre delar: ekonomisk, social och ekologisk. Ett beslut som är lönsamt i dag kan bli dyrt om det bryter mot lag eller förstör förtroende.',
          'Etik i företag handlar om vad som är rimligt även när lagen inte tvingar fram det.',
        ],
      },
      {
        heading: '3. Lagar och regelverk',
        paragraphs: [
          'Bokföringslagen kräver att alla affärshändelser dokumenteras och att räkenskaperna bevaras i sju år.',
          'Aktiebolagslagen reglerar bildande, styrelse, revision och kapital. Årsredovisningslagen styr hur redovisningen ska presenteras.',
          'Moms, arbetsgivaravgifter och skatt hanteras enligt skatteförfarandelagen. Företaget är skyldigt att lämna deklaration i tid.',
          'Konsumentskydd och marknadsföringslagstiftning begränsar vad ett företag får lova i sin marknadsföring.',
        ],
      },
      {
        heading: '4. Företagets omvärld',
        paragraphs: [
          'Konjunktur, ränteläge och teknikutveckling påverkar efterfrågan och kostnader. Företaget kan inte styra omvärlden men kan anpassa sig till den.',
          'Konkurrensanalys kartlägger vilka alternativ kunden har och hur företaget skiljer sig från dem.',
          'En tydlig affärsidé anger vad företaget erbjuder, till vem och varför kunden ska välja just detta erbjudande.',
          'Digitalisering ändrar både kostnadsbild och kundbeteende, vilket ofta tvingar fram nya affärsmodeller.',
        ],
      },
    ],
    model: {
      title: 'Modell: affärsidén',
      formula: 'erbjudande + kundgrupp + konkurrensfördel',
      symbols: [
        { symbol: 'erbjudande', meaning: 'vad företaget säljer och vilken nytta det ger' },
        { symbol: 'kundgrupp', meaning: 'vem erbjudandet riktar sig till' },
        { symbol: 'konkurrensfördel', meaning: 'varför kunden väljer detta framför alternativen' },
      ],
      note: 'En affärsidé som saknar en av de tre delarna är svår att omsätta i beslut.',
    },
    process: {
      title: 'Välj företagsform',
      steps: [
        { label: '1. Kartlägg risken', text: 'Hur stora åtaganden och skulder kan verksamheten ge?' },
        { label: '2. Bestäm antal ägare', text: 'Ska en eller flera personer äga och styra?' },
        { label: '3. Räkna på kapitalet', text: 'Krävs aktiekapital eller räcker eget kapital i firman?' },
        { label: '4. Jämför administration', text: 'Vilken redovisning och revision krävs i respektive form?' },
        { label: '5. Bedöm skatt och ansvar', text: 'Vem beskattas, och vem bär förlusten om det går fel?' },
      ],
      note: 'Företagsformen kan ändras senare, men bytet kostar tid och pengar. Välj med utgångspunkt i risk och ägarbild.',
    },
    example: {
      title: 'Genomfört exempel: två konsulter startar bolag',
      steps: [
        { label: '1. Situationen', text: 'Två personer vill sälja rådgivning och räkna med stora kunduppdrag.' },
        { label: '2. Risken', text: 'Uppdragen kan ge skulder och anspråk om något går fel.' },
        { label: '3. Alternativen', text: 'Handelsbolag ger personligt ansvar, aktiebolag begränsar ansvaret.' },
        { label: '4. Kapitalet', text: 'Aktiekapital krävs, men konsulterna kan skjuta till det gemensamt.' },
        { label: '5. Beslutet', text: 'Aktiebolag väljs för att skydda privat ekonomin och för att kunna ta fler kunder.' },
      ],
    },
    misconceptions: [
      { myth: 'Aktiebolag innebär att ägaren aldrig kan bli personligt ansvarig.', correction: 'Ansvarsbegränsningen gäller bolagets förpliktelser, inte brott, skatt eller personliga borgen.' },
      { myth: 'Enskild firma är alltid billigare.', correction: 'Firman kräver mindre administration men ger personligt ansvar, vilket kan bli dyrt vid förlust.' },
      { myth: 'Företag behöver bara bry sig om ägarna.', correction: 'Kunder, anställda, leverantörer och samhälle påverkar företagets möjligheter att verka.' },
      { myth: 'Hållbarhet är en kostnad utan affärsnytta.', correction: 'Hållbarhet kan sänka kostnader, minska risk och stärka förtroendet hos kunder och investerare.' },
    ],
    exam: [
      'Kunna redogöra för fyra företagsformer och deras ansvar.',
      'Kunna förklara skillnaden mellan juridisk person och fysisk person.',
      'Kunna ange vilka lagar som styr bokföring och årsredovisning.',
      'Kunna analysera ett företags intressenter och deras krav.',
      'Kunna formulera en affärsidé med erbjudande, kundgrupp och fördel.',
      'Kunna motivera ett val av företagsform utifrån risk och kapital.',
    ],
    inquiry: 'Jämför två företagsformer för en verksamhet du känner till och motivera vilken som passar bäst.',
    assessment:
      'Du visar att du kan området när du kan välja och motivera företagsform samt förklara vilka krav som följer av valet.',
  },

  'bokforing-och-bokslut': {
    title: 'Bokföring och bokslut',
    summary:
      'Kapitlet behandlar dubbel bokföring, kontoplan, löpande bokföring, bokslutsdispositioner och hur en resultat- och balansräkning hänger samman.',
    concepts: ['debet', 'kredit', 'kontoplan', 'balansräkning', 'resultaträkning'],
    intro: [
      'Bokföring är företagets minne. Varje affärshändelse ska registreras så att ekonomin går att följa och granska i efterhand.',
      'Kapitlet visar hur den dubbla bokföringen fungerar och hur räkenskaperna sammanställs i ett bokslut.',
    ],
    parts: [
      {
        heading: '1. Dubbel bokföring',
        paragraphs: [
          'Varje transaktion bokförs på minst två konton, en i debet och en i kredit. Summan av debet ska alltid vara lika stor som summan av kredit.',
          'Tillgångskonton ökar i debet. Skuld- och eget kapitalkonton ökar i kredit. Intäktskonton krediteras och kostnadskonton debiteras.',
          'Balansräkningen visar tillgångar och hur de finansierats. Resultaträkningen visar intäkter minus kostnader under perioden.',
          'Att debet och kredit balanserar är ingen garanti för att bokföringen är korrekt, bara att den är tekniskt balanserad.',
        ],
      },
      {
        heading: '2. Från verifikation till huvudbok',
        paragraphs: [
          'Varje affärshändelse ska ha en verifikation: kvitto, faktura eller annan handling som visar vad som hänt.',
          'Verifikationen bokförs i grundbok och förs sedan till huvudboken. Systemet ska göra det möjligt att spåra varje belopp.',
          'Kontoplanen ger struktur åt kontona, till exempel 1930 för bank och 4010 för inköp av varor.',
          'Moms hanteras på egna konton: utgående moms är en skuld, ingående moms en fordran på skatteverket.',
        ],
      },
      {
        heading: '3. Bokslut',
        paragraphs: [
          'I bokslutet förs periodens intäkter och kostnader samman till ett resultat som förs till eget kapital.',
          'Varulager värderas enligt lägsta värdets princip. Fordringar som inte väntas bli betalda skrivs ned.',
          'Avskrivningar fördelar kostnaden för en anläggningstillgång över dess nyttjandeperiod.',
          'Periodisering innebär att intäkter och kostnader hänförs till rätt period, även om betalningen sker vid annan tidpunkt.',
        ],
      },
      {
        heading: '4. Läsa räkenskaperna',
        paragraphs: [
          'Soliditet visar hur stor del av tillgångarna som finansierats med eget kapital. Hög soliditet ger motståndskraft.',
          'Vinstmarginal visar hur stor del av intäkterna som blir kvar som vinst.',
          'Likviditet handlar om förmågan att betala sina kortfristiga skulder i tid, vilket är skilt från lönsamhet.',
          'Jämförelse över tid och mot branschen ger mer information än en enskild siffra.',
        ],
      },
    ],
    model: {
      title: 'Modell: balansräkningen',
      formula: 'tillgångar = eget kapital + skulder',
      symbols: [
        { symbol: 'debet', meaning: 'vänster sida, tillgångar ökar' },
        { symbol: 'kredit', meaning: 'höger sida, skulder och eget kapital ökar' },
        { symbol: 'soliditet', meaning: 'eget kapital dividerat med totala tillgångar' },
      ],
      note: 'Balansräkningen balanserar alltid. Om den inte gör det finns ett bokförings- eller avläsningsfel.',
    },
    process: {
      title: 'Bokför en affärshändelse',
      steps: [
        { label: '1. Läs verifikationen', text: 'Vad har hänt, med vilket belopp och vilket datum?' },
        { label: '2. Bestäm konton', text: 'Vilka konton berörs enligt kontoplanen?' },
        { label: '3. Avgör debet och kredit', text: 'Ökar eller minskar kontot, och i vilken sida?' },
        { label: '4. Kontrollera balansen', text: 'Är debet lika med kredit?' },
        { label: '5. Dokumentera', text: 'Koppla verifikationen till bokföringen så att den går att spåra.' },
      ],
      note: 'Bokför aldrig utan verifikation. Ett fel utan underlag går inte att rätta i efterhand.',
    },
    example: {
      title: 'Genomfört exempel: kund betalar en faktura',
      steps: [
        { label: '1. Händelsen', text: 'En kund betalar 12 500 kr inklusive moms till bankgirot.' },
        { label: '2. Kontona', text: 'Bank 1930 och kundfordringar 1510 berörs.' },
        { label: '3. Debet och kredit', text: 'Bank debiteras 12 500 kr, kundfordringar krediteras 12 500 kr.' },
        { label: '4. Balansen', text: 'Debet och kredit är lika stora, transaktionen balanserar.' },
        { label: '5. Dokumentation', text: 'Betalningsavi och kontoutdrag bifogas verifikationen.' },
      ],
    },
    misconceptions: [
      { myth: 'Bokföring är bara för skatteverket.', correction: 'Bokföringen är underlag för beslut, uppföljning och finansiering, inte bara för deklaration.' },
      { myth: 'Vinst är samma sak som pengar i kassan.', correction: 'Vinst är intäkter minus kostnader. Betalningar kan komma senare och lager binder kapital.' },
      { myth: 'Om debet och kredit balanserar är bokföringen rätt.', correction: 'Balansen visar bara att summan stämmer. Fel konto eller fel period ger ändå en balanserad men felaktig bokföring.' },
      { myth: 'Avskrivning är samma sak som att pengar betalas ut.', correction: 'Avskrivning fördelar en redan gjord investering över tid och påverkar inte kassan.' },
    ],
    exam: [
      'Kunna förklara principen för dubbel bokföring.',
      'Kunna avgöra om ett konto ska debiteras eller krediteras.',
      'Kunna redogöra för verifikationens roll.',
      'Kunna förklara periodisering och avskrivning.',
      'Kunna beräkna soliditet och vinstmarginal.',
      'Kunna tolka en enkel resultat- och balansräkning.',
    ],
    inquiry: 'Bokför fem affärshändelser för ett litet företag och kontrollera att balansen håller.',
    assessment:
      'Du visar att du kan området när du kan bokföra en händelse korrekt och förklara vad räkenskaperna visar.',
  },

  'kalkylering-och-prissattning': {
    title: 'Kalkylering och prissättning',
    summary:
      'Kapitlet behandlar fasta och rörliga kostnader, täckningsbidrag, nollpunktsvolym, påläggskalkyl och hur pris sätts med både kostnad och marknad som grund.',
    concepts: ['fast kostnad', 'rörlig kostnad', 'täckningsbidrag', 'nollpunkt', 'pålägg'],
    intro: [
      'Kalkylering svarar på vad en vara eller tjänst kostar att producera och vilket pris som krävs för att verksamheten ska bära sig.',
      'Kapitlet visar hur kostnader delas upp och hur pris och volym hänger samman.',
    ],
    parts: [
      {
        heading: '1. Kostnadernas karaktär',
        paragraphs: [
          'Fasta kostnader påverkas inte av volymen på kort sikt, till exempel lokalhyra och försäkringar.',
          'Rörliga kostnader förändras med volymen, till exempel material och provision.',
          'Total kostnad är summan av fasta och rörliga kostnader. Styckkostnaden sjunker när volymen ökar eftersom de fasta kostnaderna fördelas på fler enheter.',
          'Särkostnader uppstår bara om ett visst beslut fattas. Samkostnader finns oavsett beslut och ska inte läggas på en enskild produkt.',
        ],
      },
      {
        heading: '2. Täckningsbidrag och nollpunkt',
        paragraphs: [
          'Täckningsbidraget är pris minus rörlig kostnad per styck. Det ska först täcka de fasta kostnaderna och därefter ge vinst.',
          'Nollpunktsvolymen beräknas som fasta kostnader dividerat med täckningsbidrag per styck.',
          'Säkerhetsmarginalen visar hur mycket försäljningen kan falla innan resultatet blir noll.',
          'Bidragskalkyl är användbar vid beslut om extraorder, eftersom den bara tar hänsyn till kostnader som faktiskt påverkas.',
        ],
      },
      {
        heading: '3. Pålägg och självkostnad',
        paragraphs: [
          'Självkostnadskalkyl fördelar alla kostnader på produkten, inklusive indirekta kostnader som administration och marknadsföring.',
          'Påläggsprocenten räknas utifrån fördelingsnyckel, till exempel andel av direkt lön eller material.',
          'Påläggskalkylen ger ett pris som täcker alla kostnader men säger inget om vad kunden är villig att betala.',
          'Vid långsiktig prissättning måste priset täcka självkostnaden. På kort sikt kan ett pris under självkostnad försvaras om det ger ett positivt täckningsbidrag.',
        ],
      },
      {
        heading: '4. Prissättning',
        paragraphs: [
          'Kostnadsbaserad prissättning utgår från kalkylen. Konkurrensbaserad prissättning utgår från marknadens priser.',
          'Värdebaserad prissättning utgår från kundens upplevda nytta, vilket ofta ger högre pris än kostnaden motiverar.',
          'Psykologisk prissättning använder tröskelpriser, till exempel 99 kronor i stället för 100.',
          'Rabatter och kampanjer påverkar täckningsbidraget. En rabatt kräver oftast en betydligt större volymökning för att ge samma vinst.',
        ],
      },
    ],
    model: {
      title: 'Modell: nollpunktsvolym',
      formula: 'nollpunkt = fasta kostnader / (pris − rörlig kostnad per styck)',
      symbols: [
        { symbol: 'täckningsbidrag', meaning: 'pris minus rörlig kostnad per styck' },
        { symbol: 'säkerhetsmarginal', meaning: 'faktisk volym minus nollpunktsvolym' },
        { symbol: 'självkostnad', meaning: 'alla kostnader fördelade på produkten' },
      ],
      note: 'Nollpunkten bygger på antagandet att pris och rörlig kostnad är konstanta per styck.',
    },
    process: {
      title: 'Gör en bidragskalkyl',
      steps: [
        { label: '1. Dela upp kostnaderna', text: 'Vilka kostnader är fasta och vilka följer volymen?' },
        { label: '2. Beräkna täckningsbidraget', text: 'Pris minus rörlig kostnad per styck.' },
        { label: '3. Räkna nollpunkten', text: 'Fasta kostnader dividerat med täckningsbidraget.' },
        { label: '4. Pröva scenarier', text: 'Vad händer med pris, volym och rabatt?' },
        { label: '5. Bedöm beslutet', text: 'Ger kalkylen tillräcklig marginal för risk och mål?' },
      ],
      note: 'Räkna alltid med en marginal för fel i antagandena. Volymprognoser slår nästan alltid fel något.',
    },
    example: {
      title: 'Genomfört exempel: ett kafé',
      steps: [
        { label: '1. Kostnaderna', text: 'Fasta kostnader är 45 000 kr per månad, rörlig kostnad 18 kr per kaffe.' },
        { label: '2. Priset', text: 'Kaffet säljs för 45 kr.' },
        { label: '3. Täckningsbidraget', text: '45 − 18 = 27 kr per såld kopp.' },
        { label: '4. Nollpunkten', text: '45 000 / 27 ≈ 1 667 koppar per månad.' },
        { label: '5. Bedömningen', text: 'Säljer kaféet 2 000 koppar blir säkerhetsmarginalen cirka 333 koppar.' },
      ],
    },
    misconceptions: [
      { myth: 'Styckkostnaden är konstant.', correction: 'Den sjunker när volymen ökar eftersom de fasta kostnaderna fördelas på fler enheter.' },
      { myth: 'Ett pris över rörlig kostnad ger alltid vinst.', correction: 'Det ger ett positivt täckningsbidrag, men de fasta kostnaderna måste täckas innan det blir vinst.' },
      { myth: 'Rabatt påverkar bara intäkten.', correction: 'Rabatten sänker täckningsbidraget och kräver därför en stor volymökning för att kompenseras.' },
      { myth: 'Självkostnad är samma sak som pris.', correction: 'Självkostnaden är en kostnad. Priset sätts också utifrån kundvärde och konkurrens.' },
    ],
    exam: [
      'Kunna skilja på fasta och rörliga kostnader.',
      'Kunna beräkna täckningsbidrag per styck.',
      'Kunna beräkna nollpunktsvolym och säkerhetsmarginal.',
      'Kunna förklara skillnaden mellan bidragskalkyl och självkostnadskalkyl.',
      'Kunna redogöra för tre sätt att sätta pris.',
      'Kunna bedöma en extraorder med hjälp av täckningsbidrag.',
    ],
    inquiry: 'Gör en kalkyl för en produkt du känner till och pröva hur priset påverkar nollpunkten.',
    assessment:
      'Du visar att du kan området när du kan räkna fram nollpunkten och använda kalkylen som grund för ett prisförslag.',
  },

  'marknadsforing-och-ledning': {
    title: 'Marknadsföring och ledning',
    summary:
      'Kapitlet behandlar marknadsmix, kundsegment, varumärke, organisation, ledarskap och hur mål följs upp i en verksamhet.',
    concepts: ['marknadsmix', 'segmentering', 'varumärke', 'organisation', 'ledarskap'],
    intro: [
      'Marknadsföring handlar om att förstå en kundgrupp och nå den med ett erbjudande som uppfattas som bättre än alternativen.',
      'Ledning handlar om att få en organisation att arbeta mot samma mål med tydligt ansvar.',
    ],
    parts: [
      {
        heading: '1. Marknad och kund',
        paragraphs: [
          'Segmentering delar in marknaden i grupper med liknande behov. Ett företag kan välja att rikta sig mot ett fåtal segment eller mot en bred marknad.',
          'Positionering handlar om vilken plats erbjudandet ska få i kundens medvetande jämfört med konkurrenterna.',
          'Kundresan beskriver stegen från att kunden blir medveten om företaget till att den återkommer.',
          'Kundlojalitet är billigare att behålla än att ersätta. Därför är service efter köpet en del av marknadsföringen.',
        ],
      },
      {
        heading: '2. Marknadsmixen',
        paragraphs: [
          'De fyra P:na är produkt, pris, plats och påverkan. Tillsammans ska de ge ett sammanhängande erbjudande.',
          'Produkt handlar om egenskaper, kvalitet, garantier och tjänster kring varan.',
          'Plats handlar om hur kunden får tag i varan, till exempel butik, e-handel eller återförsäljare.',
          'Påverkan handlar om kanaler och budskap. Sociala medier ger räckvidd men kräver att budskapet är trovärdigt.',
        ],
      },
      {
        heading: '3. Organisation och ansvar',
        paragraphs: [
          'En funktionsorganisation delar in arbetet efter uppgift, till exempel inköp, försäljning och ekonomi.',
          'En produktorganisation delar in arbetet efter produkt eller kundgrupp, vilket ger tydligare ansvar men kan skapa dubbelarbete.',
          'Ansvar och befogenhet ska följas åt. Den som ansvarar för ett resultat behöver också kunna påverka det.',
          'Arbetsmiljö och arbetsrätt sätter gränser för hur arbetet får organiseras.',
        ],
      },
      {
        heading: '4. Ledarskap och uppföljning',
        paragraphs: [
          'Ledarskap handlar om att skapa riktning, fördela resurser och få medarbetare att vilja bidra.',
          'Situationsanpassat ledarskap menar att stilen behöver anpassas efter medarbetarens erfarenhet och uppgiftens karaktär.',
          'Mål ska vara mätbara och tidsatta för att kunna följas upp. Utan uppföljning blir mål bara önskningar.',
          'Nyckeltal ska väljas så att de mäter det som faktiskt är viktigt, inte bara det som är lätt att mäta.',
        ],
      },
    ],
    model: {
      title: 'Modell: marknadsmixen',
      formula: 'produkt + pris + plats + påverkan = erbjudande',
      symbols: [
        { symbol: 'segmentering', meaning: 'indelning av marknaden i grupper med liknande behov' },
        { symbol: 'positionering', meaning: 'erbjudandets plats i kundens medvetande' },
        { symbol: 'nyckeltal', meaning: 'mått som följer upp verksamhetens mål' },
      ],
      note: 'De fyra delarna måste stämma överens. Ett premiumpris kräver en produkt och en plats som motsvarar förväntningarna.',
    },
    process: {
      title: 'Ta fram en marknadsplan',
      steps: [
        { label: '1. Analysera marknaden', text: 'Vilka kunder finns, och vad erbjuder konkurrenterna?' },
        { label: '2. Välj segment', text: 'Vilken grupp ska prioriteras och varför?' },
        { label: '3. Forma erbjudandet', text: 'Vilken produkt, vilket pris och vilken kanal passar segmentet?' },
        { label: '4. Bestäm budskapet', text: 'Vilken nytta ska lyftas fram och var ska den synas?' },
        { label: '5. Följ upp', text: 'Vilka mått visar om planen fungerar?' },
      ],
      note: 'Marknadsföring som lovar mer än produkten håller kan skada varumärket mer än den säljer.',
    },
    example: {
      title: 'Genomfört exempel: ett lokalt gym',
      steps: [
        { label: '1. Marknaden', text: 'Flera gym finns i närheten, de flesta riktar sig till breda grupper.' },
        { label: '2. Segmentet', text: 'Gymmet väljer nybörjare och äldre som vill träna tryggt.' },
        { label: '3. Erbjudandet', text: 'Lugna pass, handledning och enkla medlemskap.' },
        { label: '4. Budskapet', text: 'Trygg träning med personlig introduktion, sprids lokalt och via sociala medier.' },
        { label: '5. Uppföljningen', text: 'Antal provträningar, andel som blir medlemmar och hur många som stannar kvar.' },
      ],
    },
    misconceptions: [
      { myth: 'Marknadsföring är reklam.', correction: 'Reklam är en del. Marknadsföring omfattar också produkt, pris, distribution och kundrelation.' },
      { myth: 'Ett brett erbjudande passar alla kunder.', correction: 'Ett erbjudande som riktar sig till alla blir ofta otydligt för varje enskild grupp.' },
      { myth: 'Ledarskap handlar om att bestämma.', correction: 'Ledarskap handlar om riktning, förtroende och förutsättningar för medarbetarna att göra sitt arbete.' },
      { myth: 'Alla mätbara mål är bra mål.', correction: 'Mål ska mäta det som är viktigt för verksamheten, inte bara det som är enkelt att räkna.' },
    ],
    exam: [
      'Kunna förklara segmentering och positionering.',
      'Kunna redogöra för marknadsmixens fyra delar.',
      'Kunna analysera hur pris och produkt ska stämma överens.',
      'Kunna beskriva två sätt att organisera en verksamhet.',
      'Kunna förklara varför ansvar och befogenhet ska följas åt.',
      'Kunna föreslå nyckeltal för att följa upp ett mål.',
    ],
    inquiry: 'Välj ett företag du känner till och beskriv dess marknadsmix och vilket segment det riktar sig till.',
    assessment:
      'Du visar att du kan området när du kan koppla ett erbjudande till en kundgrupp och föreslå hur resultatet ska följas upp.',
  },
};

export const foretagsekonomi1Chapters = Object.entries(foretagsekonomi1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
