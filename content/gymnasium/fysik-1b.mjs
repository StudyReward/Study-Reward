// Fysik – nivå 1b (Gy25) med färdigskrivna kapitel.
//
// Kapitel 1 behandlar rörelse och krafter. Därefter följer mätningar, energi,
// tryck, vågor och elektricitet samt ett avslutande kapitel om modeller och
// laborativt arbete.

export const fysik1b = {
  'rorelse-och-krafter': {
    title: 'Rörelse och krafter',
    summary:
      'Kapitlet behandlar hastighet, acceleration, Newtons rörelselagar, fria kroppsdiagram, friktion och rörelsemängd.',
    concepts: ['hastighet', 'acceleration', 'kraft', 'Newtons lagar', 'rörelsemängd'],
    intro: [
      'Rörelse beskrivs med storheterna position, hastighet och acceleration. Krafter förklarar varför rörelsen ändras.',
      'Kapitlet bygger upp ett arbetssätt: gör en skiss, rita ett friläggningsdiagram, sätt upp Newtons andra lag och lös ut det som efterfrågas.',
      'Målet är att du ska kunna växla mellan text, diagram, formel och graf och att alltid kontrollera enheter och rimlighet.',
    ],
    parts: [
      {
        heading: '1. Hastighet och acceleration',
        paragraphs: [
          'Medelhastigheten är sträckan delad med tiden: v = s/t. Enheten är meter per sekund, och 1 m/s motsvarar 3,6 km/h.',
          'Acceleration är ändringen i hastighet per tidsenhet: a = Δv/Δt. Enheten är meter per sekund i kvadrat, m/s².',
          'Vid konstant acceleration gäller v = v₀ + at och s = v₀t + at²/2. Vid konstant hastighet är accelerationen noll, men det betyder inte att inga krafter verkar.',
        ],
      },
      {
        heading: '2. Newtons rörelselagar',
        paragraphs: [
          'Första lagen: ett föremål förblir i vila eller rör sig med konstant hastighet om den resulterande kraften är noll. Det kallas tröghetslagen.',
          'Andra lagen: den resulterande kraften är lika med massan gånger accelerationen, F = m · a. Kraften och accelerationen har samma riktning.',
          'Tredje lagen: krafter uppträder alltid i par. Om A påverkar B med en kraft, påverkar B A med en lika stor men motsatt riktad kraft. Krafterna verkar på olika föremål och tar därför inte ut varandra.',
        ],
      },
      {
        heading: '3. Krafter och fria kroppsdiagram',
        paragraphs: [
          'Vanliga krafter är tyngdkraft, normalkraft, friktionskraft, dragkraft och spännkraft. Tyngdkraften är F = m · g med g ≈ 9,82 m/s² nära jordytan.',
          'Ett friläggningsdiagram visar det undersökta föremålet separat med alla krafter utritade som pilar. Diagrammet gör det möjligt att summera krafterna i varje riktning.',
          'Normalkraften är den kraft en yta utövar vinkelrätt mot föremålet. Den är inte alltid lika stor som tyngdkraften, till exempel i en hiss som accelererar eller på ett lutande plan.',
        ],
      },
      {
        heading: '4. Friktion och lutande plan',
        paragraphs: [
          'Friktionskraften motverkar relativ rörelse mellan två ytor. Den statiska friktionen håller ett föremål stilla upp till ett visst gränsvärde, medan den kinetiska friktionen verkar under rörelse.',
          'På ett lutande plan delas tyngdkraften upp i en komponent längs planet och en vinkelrät mot planet. Komponenten längs planet är mg · sin α.',
          'Friktionstalet beror på materialen som är i kontakt. Det är en dimensionslös storhet och anger förhållandet mellan friktionskraft och normalkraft.',
        ],
      },
      {
        heading: '5. Rörelsemängd och stötar',
        paragraphs: [
          'Rörelsemängden är p = m · v och har enheten kilogram meter per sekund. Den är en vektorstorhet och har därför riktning.',
          'Vid en stöt i ett slutet system bevaras den totala rörelsemängden. Det gäller även när rörelseenergin inte bevaras, som vid en helt oelastisk stöt där föremålen fastnar i varandra.',
          'Rörelsemängdens bevarande används för att beräkna hastigheter efter kollisioner, till exempel vid bilkrockar eller vid analys av partikelstötar.',
        ],
      },
    ],
    model: {
      title: 'Modell: rörelse och kraft',
      formula: 'F = m · a        v = v₀ + a · t        s = v₀ · t + a · t²/2        p = m · v',
      symbols: [
        { symbol: 'F', meaning: 'resulterande kraft i newton' },
        { symbol: 'm', meaning: 'massa i kilogram' },
        { symbol: 'a', meaning: 'acceleration i m/s²' },
        { symbol: 'p', meaning: 'rörelsemängd i kg·m/s' },
      ],
      note: 'F är den resulterande kraften, inte en enskild kraft. Är flera krafter inblandade måste de summeras som vektorer först.',
    },
    process: {
      title: 'Lös ett kraftproblem',
      steps: [
        { label: '1. Läs och skissa', text: 'Rita situationen och markera rörelseriktningen.' },
        { label: '2. Frilägg föremålet', text: 'Rita alla krafter som verkar på föremålet, med rätt riktning.' },
        { label: '3. Välj positiva riktningar', text: 'Bestäm vilken riktning som räknas som positiv och håll den konsekvent.' },
        { label: '4. Sätt upp ekvationen', text: 'Summera krafterna och sätt lika med m · a. Vid jämvikt är summan noll.' },
        { label: '5. Lös och kontrollera', text: 'Lös ut den sökta storheten, kontrollera enheten och bedöm om värdet är rimligt.' },
      ],
      note: 'Kraften i Newtons andra lag är summan av alla krafter. Att sätta in en enskild kraft ger fel acceleration.',
    },
    example: {
      title: 'Genomräknat exempel: acceleration och kraft',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'En vagn med massan 4,0 kg accelererar från vila till 6,0 m/s på 3,0 s.' },
        { label: '2. Beräkna accelerationen', text: 'a = Δv/Δt = (6,0 − 0)/3,0 = 2,0 m/s².' },
        { label: '3. Beräkna kraften', text: 'F = m · a = 4,0 · 2,0 = 8,0 N.' },
        { label: '4. Kontrollera', text: 'Sträckan blir s = 0 · 3,0 + 2,0 · 3,0²/2 = 9,0 m. Enheten newton och storleken är rimlig.' },
      ],
    },
    misconceptions: [
      { myth: 'En kraft krävs för att ett föremål ska röra sig.', correction: 'Konstant hastighet kräver ingen resulterande kraft. Kraft krävs för att ändra rörelsen.' },
      { myth: 'Massa och tyngd är samma sak.', correction: 'Massa mäts i kilogram och är en egenskap hos föremålet. Tyngd är en kraft i newton och beror på gravitationen.' },
      { myth: 'Aktions- och reaktionskrafterna tar ut varandra.', correction: 'De verkar på olika föremål och kan därför inte summeras i ett friläggningsdiagram.' },
      { myth: 'Friktion verkar alltid motsatt rörelseriktningen.', correction: 'Friktion motverkar relativ rörelse mellan ytorna. Vid en fot som skjuter ifrån verkar friktionen framåt på foten.' },
    ],
    exam: [
      'Kunna beräkna hastighet och acceleration.',
      'Kunna redogöra för Newtons tre lagar.',
      'Kunna rita och tolka ett friläggningsdiagram.',
      'Kunna beräkna resulterande kraft och acceleration.',
      'Kunna analysera krafter på ett lutande plan.',
      'Kunna använda rörelsemängdens bevarande vid stötar.',
    ],
    inquiry: 'Mät hur en vagn rör sig nedför ett lutande plan och jämför den uppmätta accelerationen med en teoretisk beräkning.',
    assessment:
      'Du visar att du kan området när du kan frilägga ett föremål, sätta upp rätt ekvation och förklara resultatet med enheter och rimlighet.',
  },

  'fysikaliska-storheter-och-matningar': {
    title: 'Fysikaliska storheter och mätningar',
    summary:
      'Kapitlet behandlar SI-enheter, mätosäkerhet, värdesiffror, diagram och hur en laboration planeras och rapporteras.',
    concepts: ['storhet', 'SI-enhet', 'mätosäkerhet', 'värdesiffra', 'linjärisering'],
    intro: [
      'En fysikalisk storhet består av ett mätetal och en enhet. Utan enhet är mätetalet meningslöst, och utan kännedom om osäkerheten går resultatet inte att värdera.',
      'Kapitlet tränar enhetsomvandling, rimlig noggrannhet och hur mätdata presenteras i diagram och rapport.',
    ],
    parts: [
      {
        heading: '1. Storheter och SI-enheter',
        paragraphs: [
          'SI-systemet bygger på sju grundenheter, bland annat meter, kilogram, sekund, ampere och kelvin. Alla andra enheter härleds ur dessa.',
          'Härledda enheter som newton och joule kan skrivas om i grundenheter: 1 N = 1 kg·m/s² och 1 J = 1 N·m.',
          'Vid omvandling multipliceras med en faktor. 72 km/h blir 72/3,6 = 20 m/s, och 1 liter blir 0,001 m³.',
        ],
      },
      {
        heading: '2. Mätosäkerhet och värdesiffror',
        paragraphs: [
          'Alla mätningar har en osäkerhet som beror på instrumentet, avläsningen och förhållandena. Osäkerheten anges ofta som ± ett värde.',
          'Antalet värdesiffror ska spegla mätningens noggrannhet. Vid multiplikation och division behålls lika många värdesiffror som den minst noggranna faktorn.',
          'Ett resultat som 12,4376 m från en mätning med två värdesiffror ger falsk precision. Avrunda till 12 m och redovisa osäkerheten.',
        ],
      },
      {
        heading: '3. Diagram och linjärisering',
        paragraphs: [
          'I ett diagram sätts den oberoende variabeln på x-axeln och den beroende på y-axeln. Axlarna ska ha storhet och enhet utskrivna.',
          'Ett linjärt samband ger en rät linje vars lutning har en fysikalisk betydelse, till exempel hastighet i ett s-t-diagram.',
          'Om sambandet inte är linjärt kan variablerna transformeras så att punkterna bildar en rät linje. Det kallas linjärisering och gör lutningen mätbar.',
        ],
      },
      {
        heading: '4. Laborativt arbetssätt',
        paragraphs: [
          'En laboration börjar med en fråga och en hypotes. Därefter väljs variabler, metod och antal mätningar.',
          'Systematiska fel påverkar alla mätningar åt samma håll, medan slumpmässiga fel varierar. Systematiska fel upptäcks genom att jämföra med ett känt värde eller byta metod.',
          'Rapporten ska redovisa metod, data, beräkningar, felkällor och slutsats. Slutsatsen ska följa av data och inte gå längre än underlaget tillåter.',
        ],
      },
    ],
    model: {
      title: 'Modell: enhetsanalys',
      formula: 'storhet = mätetal · enhet        1 N = 1 kg·m/s²        1 J = 1 N·m',
      symbols: [
        { symbol: 'mätetal', meaning: 'det numeriska värdet' },
        { symbol: 'enhet', meaning: 'vilken storhet värdet avser' },
        { symbol: 'värdesiffra', meaning: 'siffra som är säker utifrån mätningens noggrannhet' },
        { symbol: 'osäkerhet', meaning: 'största rimliga avvikelse i ett mätvärde' },
      ],
      note: 'Enhetsanalys är ett effektivt sätt att upptäcka fel. Stämmer inte enheterna i ekvationen är något fel i uppställningen.',
    },
    process: {
      title: 'Planera och redovisa en mätning',
      steps: [
        { label: '1. Bestäm storheten', text: 'Vad ska mätas, i vilken enhet och med vilken noggrannhet?' },
        { label: '2. Välj instrument', text: 'Instrumentet ska ha lämplig upplösning och mätområde.' },
        { label: '3. Upprepa mätningen', text: 'Mät flera gånger för att se spridningen och minska slumpens inverkan.' },
        { label: '4. Beräkna och avrunda', text: 'Räkna med alla siffror och avrunda först i svaret, till rimligt antal värdesiffror.' },
        { label: '5. Redovisa osäkerhet', text: 'Ange osäkerhet och bedöm om resultatet är rimligt jämfört med förväntat värde.' },
      ],
      note: 'Avrunda aldrig i mellanleden. Avrundning tidigt ger ackumulerade fel i slutresultatet.',
    },
    example: {
      title: 'Genomräknat exempel: fart och värdesiffror',
      steps: [
        { label: '1. Utgå från mätningen', text: 'En bil kör 100 m på 4,5 s. Sträckan är mätt till tre värdesiffror, tiden till två.' },
        { label: '2. Beräkna', text: 'v = 100/4,5 = 22,22… m/s.' },
        { label: '3. Avrunda', text: 'Två värdesiffror ger 22 m/s, vilket är ungefär 80 km/h.' },
        { label: '4. Kontroll', text: 'En bil som kör 80 km/h på en kort sträcka är rimligt. Fler siffror i svaret vore falsk precision.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett mätvärde är exakt.', correction: 'Alla mätningar har osäkerhet. Utan angiven osäkerhet går resultatet inte att värdera fullt ut.' },
      { myth: 'Fler decimaler gör resultatet bättre.', correction: 'Antalet siffror ska matcha mätningens noggrannhet. Fler decimaler ger falsk precision.' },
      { myth: 'Slumpmässiga fel kan elimineras helt.', correction: 'De kan minskas med fler mätningar men aldrig tas bort helt.' },
      { myth: 'Enheten kan läggas till i slutet utan att påverka beräkningen.', correction: 'Enheterna måste vara konsekventa genom hela beräkningen. Blandade enheter ger fel svar.' },
    ],
    exam: [
      'Kunna ange SI-enheter för vanliga storheter.',
      'Kunna omvandla mellan enheter, till exempel km/h och m/s.',
      'Kunna bedöma antal värdesiffror i ett resultat.',
      'Kunna skilja på systematiska och slumpmässiga fel.',
      'Kunna tolka ett diagram med axlar och enheter.',
      'Kunna redovisa en laboration med felkällor och slutsats.',
    ],
    inquiry: 'Mät längden på ett föremål tio gånger och beräkna medelvärde och spridning.',
    assessment:
      'Du visar att du kan området när du kan mäta, avrunda och redovisa resultat med rimlig osäkerhet och korrekt enhet.',
  },

  'energi-arbete-och-effekt': {
    title: 'Energi, arbete och effekt',
    summary:
      'Kapitlet behandlar arbete, effekt, rörelseenergi, lägesenergi, energiprincipen och verkningsgrad.',
    concepts: ['arbete', 'effekt', 'rörelseenergi', 'lägesenergi', 'verkningsgrad'],
    intro: [
      'Energi kan inte skapas eller förstöras, bara omvandlas. Arbete är ett mått på energi som överförs när en kraft flyttar något.',
      'Kapitlet visar hur energiberäkningar kan användas för att lösa rörelseproblem och bedöma maskiners effektivitet.',
    ],
    parts: [
      {
        heading: '1. Arbete och effekt',
        paragraphs: [
          'Arbete utförs när en kraft flyttar ett föremål i kraftens riktning: W = F · s. Enheten är joule, och 1 J = 1 N·m.',
          'Om kraften bildar en vinkel mot rörelseriktningen används komponenten längs vägen: W = F · s · cos α. En kraft vinkelrät mot rörelsen utför inget arbete.',
          'Effekt är arbete per tidsenhet: P = W/t. Enheten är watt, och 1 W = 1 J/s. Vid konstant hastighet gäller också P = F · v.',
        ],
      },
      {
        heading: '2. Rörelseenergi och lägesenergi',
        paragraphs: [
          'Rörelseenergin beror på massa och hastighet: E_k = m · v²/2. Eftersom hastigheten är kvadrerad krävs fyra gånger så mycket energi för att fördubbla farten.',
          'Lägesenergin i ett tyngdkraftfält är E_p = m · g · h, där h är höjden över en vald nollnivå. Nollnivån kan väljas fritt, men måste hållas konsekvent.',
          'Fjädrar och andra elastiska föremål kan också lagra energi. Energin frigörs när föremålet återgår till sin ursprungliga form.',
        ],
      },
      {
        heading: '3. Energiprincipen och verkningsgrad',
        paragraphs: [
          'Energiprincipen innebär att den totala energin i ett slutet system är konstant. Energi kan övergå mellan former men aldrig försvinna.',
          'I verkliga system omvandlas en del energi till värme genom friktion och motstånd. Det gör att den mekaniska energin inte bevaras exakt.',
          'Verkningsgraden anger hur stor del av den tillförda energin som blir nyttig energi: η = E_nyttig/E_tillförd. Verkningsgraden är alltid mindre än 1 i verkliga maskiner.',
        ],
      },
      {
        heading: '4. Energianvändning och elenergi',
        paragraphs: [
          'Elenergi mäts ofta i kilowattimmar: 1 kWh = 3,6 · 10⁶ J. Energin beräknas som effekt gånger tid, E = P · t.',
          'En apparat på 1 000 W som används i två timmar förbrukar 2 kWh. Det gör det möjligt att jämföra apparaters energianvändning och kostnad.',
          'Energiomvandlingar följs ofta av förluster som värme. Att minska förlusterna är centralt för både ekonomi och miljöpåverkan.',
        ],
      },
    ],
    model: {
      title: 'Modell: energi och effekt',
      formula: 'W = F · s · cos α        P = W/t        E_k = m·v²/2        E_p = m·g·h',
      symbols: [
        { symbol: 'W', meaning: 'arbete i joule' },
        { symbol: 'P', meaning: 'effekt i watt' },
        { symbol: 'E_k', meaning: 'rörelseenergi i joule' },
        { symbol: 'η', meaning: 'verkningsgrad, dimensionslös' },
      ],
      note: 'Arbete och energi har samma enhet. Skillnaden är att arbete beskriver en överföring, medan energi beskriver ett tillstånd.',
    },
    process: {
      title: 'Lös ett energiproblem',
      steps: [
        { label: '1. Bestäm systemet', text: 'Vilka föremål ingår och vilka energiformer är inblandade?' },
        { label: '2. Välj nollnivå', text: 'Bestäm var lägesenergin är noll och håll den vald genom hela lösningen.' },
        { label: '3. Ställ upp energiekvationen', text: 'Sätt energi före lika med energi efter, inklusive förluster.' },
        { label: '4. Lös ut storheten', text: 'Förenkla ekvationen och lös ut det som efterfrågas.' },
        { label: '5. Kontrollera', text: 'Jämför med överslag och kontrollera enheter och rimlig storlek.' },
      ],
      note: 'Verkningsgraden ska räknas med som en faktor, inte läggas till i efterhand. Annars blir energin fel.',
    },
    example: {
      title: 'Genomräknat exempel: hopp och lägesenergi',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'En person med massan 60 kg hoppar 0,45 m rakt upp.' },
        { label: '2. Beräkna lägesenergin', text: 'E_p = 60 · 9,82 · 0,45 ≈ 265 J.' },
        { label: '3. Koppla till rörelseenergi', text: 'Vid starten är rörelseenergin lika stor som lägesenergin högst upp: E_k = 265 J.' },
        { label: '4. Beräkna farten', text: 'v = √(2 · 265/60) ≈ 3,0 m/s. Det är en rimlig hopphastighet.' },
      ],
    },
    misconceptions: [
      { myth: 'Energi förbrukas och försvinner.', correction: 'Energi omvandlas till andra former, ofta värme. Den totala energin är konstant.' },
      { myth: 'Dubbel hastighet ger dubbel rörelseenergi.', correction: 'Rörelseenergin är proportionell mot kvadraten på hastigheten. Dubbel fart ger fyra gånger så mycket energi.' },
      { myth: 'Verkningsgraden kan vara över 1.', correction: 'I verkliga system blir en del energi värme. Verkningsgraden är alltid mindre än 1.' },
      { myth: 'En kraft som är vinkelrät mot rörelsen utför arbete.', correction: 'Arbetet beror på kraftkomponenten längs vägen. En vinkelrät kraft utför inget arbete.' },
    ],
    exam: [
      'Kunna beräkna arbete med kraft och sträcka.',
      'Kunna beräkna effekt ur arbete och tid.',
      'Kunna beräkna rörelseenergi och lägesenergi.',
      'Kunna använda energiprincipen vid rörelse.',
      'Kunna beräkna verkningsgrad.',
      'Kunna omvandla mellan joule och kilowattimmar.',
    ],
    inquiry: 'Rulla en boll nedför en ramp och jämför lägesenergi med rörelseenergi vid botten.',
    assessment:
      'Du visar att du kan området när du kan ställa upp en energiekvation, ta hänsyn till förluster och kontrollera resultatet.',
  },

  'tryck-och-materiens-egenskaper': {
    title: 'Tryck och materiens egenskaper',
    summary:
      'Kapitlet behandlar tryck, hydrostatiskt tryck, Arkimedes princip, densitet och materiens olika tillstånd.',
    concepts: ['tryck', 'densitet', 'flytkraft', 'aggregationstillstånd', 'värmeutvidgning'],
    intro: [
      'Tryck beskriver hur stor kraft som verkar per yta. Det förklarar varför en skidåkare sjunker mindre i snö än en person med skor, och varför en båt flyter.',
      'Kapitlet knyter ihop tryck med densitet och materiens egenskaper i fast, flytande och gasform.',
    ],
    parts: [
      {
        heading: '1. Tryck och tryckkraft',
        paragraphs: [
          'Tryck definieras som kraft per area: p = F/A. Enheten är pascal, och 1 Pa = 1 N/m².',
          'Samma kraft ger högre tryck om ytan är liten. En nål tränger lätt in eftersom kraften koncentreras på en mycket liten area.',
          'I en vätska ökar trycket med djupet enligt p = ρ · g · h. Det hydrostatiska trycket beror på vätskans densitet och djupet, inte på kärlens form.',
        ],
      },
      {
        heading: '2. Arkimedes princip och flytkraft',
        paragraphs: [
          'Arkimedes princip säger att ett föremål i en vätska påverkas av en lyftkraft som är lika stor som tyngden av den undanträngda vätskan.',
          'Ett föremål flyter om dess densitet är lägre än vätskans. Då är lyftkraften tillräcklig för att bära föremålets tyngd.',
          'Ett fartyg av stål flyter eftersom skrovet innesluter luft. Den genomsnittliga densiteten för fartyget inklusive luft blir lägre än vattnets.',
        ],
      },
      {
        heading: '3. Densitet och aggregationstillstånd',
        paragraphs: [
          'Densitet är massa per volym: ρ = m/V, med enheten kg/m³. Vatten har densiteten ungefär 1 000 kg/m³.',
          'Materia finns i fast, flytande och gasform. I fast form sitter partiklarna ordnade och rör sig lite, i vätska kan de röra sig fritt och i gas är avståndet stort.',
          'Vid smältning och kokning tillförs energi som används för att bryta bindningar mellan partiklarna, inte för att höja temperaturen. Därför är temperaturen konstant under fasomvandlingen.',
        ],
      },
      {
        heading: '4. Värmeutvidgning och gaser',
        paragraphs: [
          'De flesta material utvidgas när de värms upp, eftersom partiklarna rör sig mer och tar större plats. Vid konstruktion måste hänsyn tas till detta, till exempel vid broar och räls.',
          'Vatten är ett undantag mellan 0 och 4 grader, där densiteten ökar med temperaturen. Det gör att is flyter och att sjöar fryser uppifrån.',
          'För en gas med konstant temperatur gäller att tryck och volym är omvänt proportionella. Minskar volymen ökar trycket, vilket förklarar hur en pump fungerar.',
        ],
      },
    ],
    model: {
      title: 'Modell: tryck och densitet',
      formula: 'p = F/A        p = ρ·g·h        ρ = m/V        F_lyft = ρ_vätska · g · V',
      symbols: [
        { symbol: 'p', meaning: 'tryck i pascal' },
        { symbol: 'ρ', meaning: 'densitet i kg/m³' },
        { symbol: 'h', meaning: 'djup i vätskan' },
        { symbol: 'F_lyft', meaning: 'lyftkraft enligt Arkimedes princip' },
      ],
      note: 'Trycket i en vätska beror på djupet och densiteten, inte på vätskans totala mängd eller kärlets form.',
    },
    process: {
      title: 'Lös ett tryckproblem',
      steps: [
        { label: '1. Bestäm kraften', text: 'Vilken kraft verkar och på vilken area?' },
        { label: '2. Gör om enheter', text: 'Area i m², kraft i newton och densitet i kg/m³.' },
        { label: '3. Välj formel', text: 'Använd p = F/A, p = ρgh eller Arkimedes princip beroende på situationen.' },
        { label: '4. Beräkna', text: 'Sätt in värdena och håll ordning på enheterna.' },
        { label: '5. Kontrollera', text: 'Jämför med kända tryck, som normalt lufttryck cirka 101 kPa.' },
      ],
      note: 'Tryck anges ofta i kilopascal. 1 kPa = 1 000 Pa, vilket är praktiskt vid jämförelse med lufttrycket.',
    },
    example: {
      title: 'Genomräknat exempel: tryck under vatten',
      steps: [
        { label: '1. Utgå från djupet', text: 'En dykare är 10 m under vattenytan. Vattnets densitet är 1 000 kg/m³.' },
        { label: '2. Beräkna det hydrostatiska trycket', text: 'p = 1 000 · 9,82 · 10 ≈ 98 200 Pa ≈ 98 kPa.' },
        { label: '3. Lägg till lufttrycket', text: 'Det totala trycket blir cirka 98 + 101 = 199 kPa, alltså ungefär dubbelt mot vid ytan.' },
        { label: '4. Kontroll', text: 'Tumregeln säger att trycket ökar ungefär 1 atmosfär per 10 m vatten. Resultatet stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Tryck beror bara på kraften.', correction: 'Tryck beror på kraft per area. En liten area ger högre tryck för samma kraft.' },
      { myth: 'Tunga föremål sjunker alltid.', correction: 'Det är densiteten i förhållande till vätskan som avgör. Ett stort fartyg av stål flyter.' },
      { myth: 'Temperaturen stiger under hela uppvärmningen, även vid kokpunkten.', correction: 'Under fasomvandlingen är temperaturen konstant medan energin används för att bryta bindningar.' },
      { myth: 'Trycket i en vätska beror på hur mycket vätska som finns.', correction: 'Det hydrostatiska trycket beror på djup och densitet, inte på volymen.' },
    ],
    exam: [
      'Kunna beräkna tryck ur kraft och area.',
      'Kunna beräkna hydrostatiskt tryck.',
      'Kunna förklara Arkimedes princip.',
      'Kunna avgöra om ett föremål flyter med hjälp av densitet.',
      'Kunna beskriva aggregationstillstånd och fasomvandlingar.',
      'Kunna förklara värmeutvidgning med exempel.',
    ],
    inquiry: 'Mät lyftkraften på ett föremål i vatten och jämför med tyngden av den undanträngda volymen.',
    assessment:
      'Du visar att du kan området när du kan välja rätt tryckformel, hantera densitet och förklara flytning och fasomvandlingar.',
  },

  'vagor-ljud-och-ljus': {
    title: 'Vågor, ljud och ljus',
    summary:
      'Kapitlet behandlar vågrörelser, ljudets egenskaper, ljusets utbredning samt reflektion, brytning och linser.',
    concepts: ['våglängd', 'frekvens', 'ljudhastighet', 'brytning', 'lins'],
    intro: [
      'Vågor transporterar energi utan att transportera materia. Ljud och ljus är två vågfenomen med olika egenskaper och tillämpningar.',
      'Kapitlet bygger upp sambandet mellan hastighet, frekvens och våglängd och använder det på ljud, ljus och optiska instrument.',
    ],
    parts: [
      {
        heading: '1. Vågrörelser',
        paragraphs: [
          'En våg har amplitud, frekvens, period och våglängd. Amplituden anger hur stor utsvängningen är, frekvensen antal svängningar per sekund.',
          'Sambandet mellan hastighet, frekvens och våglängd är v = f · λ. Hastigheten bestäms av mediet, medan frekvensen bestäms av källan.',
          'Två vågor kan överlagras och ge förstärkning eller utsläckning. Det kallas interferens och förklarar bland annat färgerna i en oljefilm.',
        ],
      },
      {
        heading: '2. Ljud',
        paragraphs: [
          'Ljud är en tryckvåg som kräver ett medium. I luft är ljudhastigheten ungefär 343 m/s vid 20 grader, och den ökar i vatten och stål.',
          'Frekvensen anger tonhöjd och amplituden anger ljudstyrka. Människan hör ungefär mellan 20 Hz och 20 kHz.',
          'Ljudstyrka mäts i decibel på en logaritmisk skala. En ökning med 10 dB motsvarar ungefär en tiofaldig ljudintensitet.',
        ],
      },
      {
        heading: '3. Ljus och reflektion',
        paragraphs: [
          'Ljus är en elektromagnetisk våg som kan utbredas i vakuum. I vakuum är hastigheten cirka 3,0 · 10⁸ m/s.',
          'Vid reflektion gäller att infallsvinkeln är lika stor som reflektionsvinkeln, mätt mot normalen. En plan spegel ger en skenbild som ligger lika långt bakom spegeln som föremålet ligger framför.',
          'Vitt ljus innehåller alla färger. Ett prisma separerar färgerna eftersom brytningsindex varierar med våglängden.',
        ],
      },
      {
        heading: '4. Brytning och linser',
        paragraphs: [
          'När ljus går från ett medium till ett annat ändras hastigheten och därmed riktningen. Det kallas brytning och beskrivs av brytningslagen.',
          'En samlingslins samlar parallella strålar i en brännpunkt, medan en spridningslins sprider dem. Linsens brännvidd anger var brännpunkten ligger.',
          'Vid totalreflektion kan ljuset inte lämna ett tätare medium utan reflekteras helt. Fenomenet används i fiberoptik för att leda ljus över långa avstånd.',
        ],
      },
    ],
    model: {
      title: 'Modell: vågekvationen och brytningslagen',
      formula: 'v = f · λ        n₁ · sin i = n₂ · sin b',
      symbols: [
        { symbol: 'v', meaning: 'vågens hastighet i mediet' },
        { symbol: 'f', meaning: 'frekvens i hertz' },
        { symbol: 'λ', meaning: 'våglängd i meter' },
        { symbol: 'n', meaning: 'brytningsindex för mediet' },
      ],
      note: 'Frekvensen ändras inte när ljuset byter medium, men hastigheten och våglängden gör det. Därför bryts ljuset.',
    },
    process: {
      title: 'Lös ett vågproblem',
      steps: [
        { label: '1. Bestäm vad som är känt', text: 'Hastighet, frekvens eller våglängd, och i vilket medium?' },
        { label: '2. Gör om enheter', text: 'Frekvens i hertz, våglängd i meter och hastighet i m/s.' },
        { label: '3. Använd sambandet', text: 'Välj v = fλ eller brytningslagen beroende på frågan.' },
        { label: '4. Beräkna', text: 'Sätt in värdena och räkna utan att avrunda i mellanleden.' },
        { label: '5. Kontrollera', text: 'Jämför med kända värden, som ljudhastigheten i luft eller ljusets hastighet i vakuum.' },
      ],
      note: 'Våglängden blir kortare i ett tätare medium eftersom hastigheten minskar men frekvensen är oförändrad.',
    },
    example: {
      title: 'Genomräknat exempel: våglängd för ett ton',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'En ton har frekvensen 440 Hz i luft med ljudhastigheten 343 m/s.' },
        { label: '2. Använd sambandet', text: 'λ = v/f.' },
        { label: '3. Beräkna', text: 'λ = 343/440 ≈ 0,78 m.' },
        { label: '4. Kontroll', text: 'En våglängd under en meter är rimlig för ett hörbart tonhöjdston.' },
      ],
    },
    misconceptions: [
      { myth: 'Ljud kan färdas i vakuum.', correction: 'Ljud kräver ett medium. I vakuum finns inga partiklar som kan svänga, så ljud kan inte fortplantas.' },
      { myth: 'Frekvensen ökar när ljuset går in i glas.', correction: 'Frekvensen är konstant. Hastigheten och våglängden ändras, vilket ger brytning.' },
      { myth: 'Decibel är en linjär skala.', correction: 'Decibelskalan är logaritmisk. 10 dB motsvarar ungefär tio gånger högre intensitet.' },
      { myth: 'En lins förstorar alltid bilden.', correction: 'Beroende på föremålets avstånd kan en samlingslins ge både förstorad, förminskad och virtuell bild.' },
    ],
    exam: [
      'Kunna använda sambandet v = f · λ.',
      'Kunna förklara ljudets utbredning och egenskaper.',
      'Kunna redogöra för reflektion och brytning.',
      'Kunna förklara hur en lins fungerar.',
      'Kunna beskriva totalreflektion och fiberoptik.',
      'Kunna tolka ett spektrum och förklara färgspridning.',
    ],
    inquiry: 'Mät ljudhastigheten i luft med hjälp av resonans i ett rör och jämför med det teoretiska värdet.',
    assessment:
      'Du visar att du kan området när du kan använda vågekvationen och förklara reflektion, brytning och avbildning med linser.',
  },

  'elektricitet-och-magnetism': {
    title: 'Elektricitet och magnetism',
    summary:
      'Kapitlet behandlar elektrisk laddning, ström, spänning, resistans, serie- och parallellkoppling samt magnetism och induktion.',
    concepts: ['laddning', 'ström', 'spänning', 'resistans', 'induktion'],
    intro: [
      'Elektriska fenomen beskrivs med laddning, ström, spänning och resistans. Sambanden mellan dem förklarar hur kretsar fungerar.',
      'Kapitlet går från enkla kretsar till magnetfält och induktion, som är grunden för elgeneratorer och transformatorer.',
    ],
    parts: [
      {
        heading: '1. Laddning och ström',
        paragraphs: [
          'Elektrisk laddning finns i två slag, positiv och negativ. Lika laddningar stöter bort varandra och olika laddningar attraherar varandra.',
          'Elektrisk ström är laddning som rör sig per tidsenhet: I = Q/t. Enheten är ampere, och 1 A = 1 C/s.',
          'I en metall är det elektronerna som rör sig. Strömriktningen definieras ändå som den riktning positiva laddningar skulle röra sig, alltså motsatt elektronernas rörelse.',
        ],
      },
      {
        heading: '2. Spänning, resistans och effekt',
        paragraphs: [
          'Spänning är energi per laddning och anger hur mycket energi varje coulomb får. Enheten är volt, och 1 V = 1 J/C.',
          'Resistansen begränsar strömmen i en ledare. Ohms lag ger sambandet U = R · I, där R mäts i ohm.',
          'Den elektriska effekten beräknas som P = U · I. En lampa med hög effekt omvandlar mer elektrisk energi per sekund, ofta till ljus och värme.',
        ],
      },
      {
        heading: '3. Serie- och parallellkoppling',
        paragraphs: [
          'I en seriekoppling går samma ström genom alla komponenter. Den totala resistansen är summan av delresistanserna, och spänningen fördelas mellan dem.',
          'I en parallellkoppling är spänningen lika över alla grenar, medan strömmen fördelas. Den totala resistansen blir mindre än den minsta delresistansen.',
          'Kopplingstypen avgör hur en krets påverkas om en komponent går sönder. I en seriekoppling bryts hela kretsen, medan övriga grenar fungerar i en parallellkoppling.',
        ],
      },
      {
        heading: '4. Magnetism och induktion',
        paragraphs: [
          'Magnetfält uppstår kring permanentmagneter och kring ledare som leder ström. Fältets riktning bestäms av strömmens riktning.',
          'En elektromagnet består av en spole med järnkärna. Magnetfältets styrka ökar med strömmen och antalet varv i spolen.',
          'När ett magnetfält ändras i en ledare induceras en spänning. Det är principen bakom generatorer och transformatorer, och induktionen upphör när fältet är konstant.',
        ],
      },
    ],
    model: {
      title: 'Modell: elektriska samband',
      formula: 'I = Q/t        U = R · I        P = U · I',
      symbols: [
        { symbol: 'I', meaning: 'ström i ampere' },
        { symbol: 'U', meaning: 'spänning i volt' },
        { symbol: 'R', meaning: 'resistans i ohm' },
        { symbol: 'P', meaning: 'effekt i watt' },
      ],
      note: 'Ohms lag gäller för ledare med konstant resistans. Komponenter som dioder och lampor är inte linjära och följer inte lagen på samma sätt.',
    },
    process: {
      title: 'Analysera en elektrisk krets',
      steps: [
        { label: '1. Rita kretsschemat', text: 'Markera spänningskälla, komponenter och anslutningar.' },
        { label: '2. Bestäm kopplingstyp', text: 'Är komponenterna serie- eller parallellkopplade?' },
        { label: '3. Beräkna total resistans', text: 'Summera vid serie, använd reciproka summan vid parallell.' },
        { label: '4. Beräkna ström och spänning', text: 'Använd Ohms lag för hela kretsen och för varje komponent.' },
        { label: '5. Kontrollera effekten', text: 'Beräkna effekten och jämför med komponenternas märkdata.' },
      ],
      note: 'Kontrollera alltid enheterna. Blandas milliampere och ampere blir resultatet fel med en faktor 1 000.',
    },
    example: {
      title: 'Genomräknat exempel: två motstånd i serie',
      steps: [
        { label: '1. Utgå från kretsen', text: 'Ett 12 V-batteri kopplas till två motstånd på 4 Ω och 8 Ω i serie.' },
        { label: '2. Total resistans', text: 'R = 4 + 8 = 12 Ω.' },
        { label: '3. Strömmen', text: 'I = U/R = 12/12 = 1,0 A.' },
        { label: '4. Kontrollera spänningarna', text: 'U₁ = 4 · 1,0 = 4 V och U₂ = 8 · 1,0 = 8 V. Summan blir 12 V, vilket stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Ström förbrukas i en krets.', correction: 'Strömmen är densamma före och efter en komponent i en seriekoppling. Det är energin som omvandlas.' },
      { myth: 'Parallellkoppling ger högre total resistans.', correction: 'Parallellkoppling ger lägre total resistans eftersom strömmen får fler vägar.' },
      { myth: 'En magnet kan ge induktion utan att fältet ändras.', correction: 'Induktion kräver en förändring av magnetflödet. Ett konstant fält ger ingen inducerad spänning.' },
      { myth: 'Spänning och ström är samma sak.', correction: 'Spänning är energi per laddning, ström är laddning per tid. De har olika enheter och betydelse.' },
    ],
    exam: [
      'Kunna beräkna ström ur laddning och tid.',
      'Kunna använda Ohms lag.',
      'Kunna beräkna effekt i en krets.',
      'Kunna beräkna total resistans vid serie- och parallellkoppling.',
      'Kunna förklara hur ett magnetfält uppstår kring en ledare.',
      'Kunna förklara principen för induktion.',
    ],
    inquiry: 'Mät ström och spänning över ett motstånd och undersök om sambandet U = RI gäller.',
    assessment:
      'Du visar att du kan området när du kan analysera en krets steg för steg och förklara hur elektricitet och magnetism hänger samman.',
  },

  'modeller-berakningar-och-laborationer': {
    title: 'Modeller, beräkningar och laborationer',
    summary:
      'Kapitlet behandlar fysikens modeller, systematiskt beräkningsarbete, dataanalys i diagram och granskning av slutsatser.',
    concepts: ['modell', 'idealiseing', 'enhetskontroll', 'lutning', 'felkälla'],
    intro: [
      'Fysikens modeller är förenklingar som gör verkligheten beräknelig. En modell är användbar inom ett område men kan ge fel svar utanför det.',
      'Kapitlet sammanfattar kursens arbetssätt: från fråga och modell till beräkning, mätning och granskad slutsats.',
    ],
    parts: [
      {
        heading: '1. Modeller i fysiken',
        paragraphs: [
          'En modell beskriver ett system med ett begränsat antal storheter och samband. Partikelmodellen försummar föremålets form, medan atommodellen beskriver elektronernas fördelning.',
          'Idealiseringar som att bortse från luftmotstånd gör beräkningen möjlig. Antagandena ska redovisas så att modellens giltighet kan bedömas.',
          'När modellen prövas mot mätdata kan den behöva förfinas. Modellering är därför en iterativ process, inte en engångsinsats.',
        ],
      },
      {
        heading: '2. Beräkningar och enhetskontroll',
        paragraphs: [
          'Ett systematiskt beräkningsarbete börjar med kända storheter, fortsätter med valt samband och avslutas med en kontroll av enhet och rimlighet.',
          'Enhetsanalys avslöjar fel tidigt: om en ekvation ska ge joule men enheten blir newton per meter, är uppställningen fel.',
          'Skriv alltid ut enheten i svaret och jämför med kända storlekar. Ett svar som strider mot vardaglig erfarenhet ska kontrolleras igen.',
        ],
      },
      {
        heading: '3. Mätdata och diagram',
        paragraphs: [
          'Mätvärden förs in i tabell med storhet och enhet. Därefter ritas diagram med den oberoende variabeln på x-axeln.',
          'Lutningen i ett linjärt diagram har fysikalisk betydelse, till exempel hastighet i ett sträcka-tid-diagram eller resistans i ett spänning-ström-diagram.',
          'Avvikande punkter ska undersökas, inte tas bort utan skäl. En punkt som avviker kan visa på ett systematiskt fel i mätningen.',
        ],
      },
      {
        heading: '4. Granskning av slutsatser',
        paragraphs: [
          'En slutsats ska svara på den ursprungliga frågan och stödjas av data. Om resultatet inte stämmer med hypotesen ska det förklaras, inte justeras bort.',
          'Felkällor ska anges tillsammans med bedömning av hur de påverkar resultatet. Systematiska fel förskjuter värdet, slumpmässiga fel ger spridning.',
          'Upprepade mätningar och jämförelse med andra källor ger starkare stöd. En enstaka mätning är sällan tillräcklig för en generell slutsats.',
        ],
      },
    ],
    model: {
      title: 'Modell: från fråga till slutsats',
      formula: 'fråga → modell → mätning → analys → slutsats',
      symbols: [
        { symbol: 'modell', meaning: 'förenklad beskrivning av ett system' },
        { symbol: 'lutning', meaning: 'förändring i y per enhet i x, ofta en fysikalisk storhet' },
        { symbol: 'felkälla', meaning: 'faktor som påverkar mätningens noggrannhet' },
        { symbol: 'rimlighet', meaning: 'jämförelse med kända värden och enheter' },
      ],
      note: 'En modell blir inte sann för att den ger ett snyggt diagram. Den måste prövas mot oberoende mätningar inom sitt giltighetsområde.',
    },
    process: {
      title: 'Genomför och rapportera en laboration',
      steps: [
        { label: '1. Formulera frågan', text: 'Bestäm vilken storhet som ska undersökas och vilken modell som ska prövas.' },
        { label: '2. Planera mätningen', text: 'Välj variabler, instrument och antal mätpunkter.' },
        { label: '3. Samla data', text: 'Mät systematiskt och dokumentera förutsättningarna.' },
        { label: '4. Analysera', text: 'Rita diagram, beräkna lutning och jämför med modellen.' },
        { label: '5. Slutsats och felkällor', text: 'Besvara frågan, ange osäkerhet och redovisa vilka felkällor som påverkat.' },
      ],
      note: 'Rapporten ska vara så tydlig att någon annan kan upprepa mätningen och få ett jämförbart resultat.',
    },
    example: {
      title: 'Genomräknat exempel: lutningens betydelse',
      steps: [
        { label: '1. Utgå från data', text: 'Ett föremål rör sig 2,0 m på 1,0 s och 8,0 m på 4,0 s.' },
        { label: '2. Beräkna lutningen', text: 'k = (8,0 − 2,0)/(4,0 − 1,0) = 6,0/3,0 = 2,0 m/s.' },
        { label: '3. Tolka', text: 'Lutningen är hastigheten. Rörelsen är likformig eftersom grafen är en rät linje.' },
        { label: '4. Kontroll', text: 'Vid konstant hastighet gäller s = v · t, och 2,0 m/s stämmer med båda punkterna om startsträckan är noll.' },
      ],
    },
    misconceptions: [
      { myth: 'En modell är sann om den ger rätt svar i ett fall.', correction: 'En modell är en förenkling. Den måste prövas i flera fall och inom ett giltighetsområde.' },
      { myth: 'Avvikande mätpunkter kan tas bort för att diagrammet ska bli snyggt.', correction: 'Avvikelser ska undersökas och förklaras. Att ta bort dem utan skäl förvanskar resultatet.' },
      { myth: 'Ett svar utan enhet är godtagbart om mätetalet stämmer.', correction: 'En fysikalisk storhet består av mätetal och enhet. Utan enhet går svaret inte att tolka.' },
      { myth: 'En slutsats får gärna gå längre än data tillåter om den verkar rimlig.', correction: 'Slutsatsen ska begränsas till vad mätningarna visar. Övriga resonemang ska redovisas som just resonemang.' },
    ],
    exam: [
      'Kunna förklara vad en fysikalisk modell är.',
      'Kunna redogöra för varför idealiseringar behövs.',
      'Kunna genomföra en enhetskontroll.',
      'Kunna tolka lutningen i ett diagram.',
      'Kunna skilja på systematiska och slumpmässiga fel.',
      'Kunna formulera en slutsats som stöds av data.',
    ],
    inquiry: 'Planera en laboration där en modell prövas, och redovisa vilka antaganden som gjorts.',
    assessment:
      'Du visar att du kan området när du kan bygga en modell, pröva den mot data och redovisa slutsatsen med osäkerhet och felkällor.',
  },
};

export const fysik1bChapters = Object.entries(fysik1b).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
