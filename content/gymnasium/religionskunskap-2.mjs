// Religionskunskap – nivå 2 (Gy25).
//
// Fördjupning i religionsvetenskapliga teorier och metoder, religion och makt,
// etiska teorier i tillämpning samt religion, identitet och mångfald.

export const religionskunskap2 = {
  'religionsvetenskapliga-teorier-och-metoder': {
    title: 'Religionsvetenskapliga teorier och metoder',
    summary:
      'Kapitlet behandlar hur religionsvetenskapen vuxit fram, de viktigaste teorierna om religionens ursprung och funktion samt metoder för att studera religion empiriskt.',
    concepts: ['religionsvetenskap', 'funktionalism', 'fenomenologi', 'hermeneutik', 'diskurs'],
    intro: [
      'Religionsvetenskapen utvecklades under 1800-talet i mötet mellan filosofi, historia och tidiga samhällsvetenskaper. Frågan var inte vad som är sant utan hur religion fungerar.',
      'Kapitlet går igenom de teorier som format ämnet och de metoder som används i dag, samt resonerar om vilka frågor de kan och inte kan besvara.',
    ],
    parts: [
      {
        heading: '1. Ämnets framväxt',
        paragraphs: [
          'Friedrich Schleiermacher beskrev religionen som en känsla av absolut beroende, inte som en lära. Därmed skildes religion från vetenskap och moral som eget område.',
          'Friedrich Max Müller introducerade jämförande språkvetenskap och menade att myter var ett slags sjukdom i språket. Hans arbete lade grunden för den jämförande religionsvetenskapen.',
          'E.B. Tylor och James Frazer utvecklade evolutionistiska teorier där religion sågs som ett tidigt stadium som skulle ersättas av vetenskap. Teorierna är i dag förkastade som normativa men historiskt viktiga.',
          'Under 1900-talet flyttades fokus från ursprung till funktion: vilken roll religion spelar i samhälle och identitet.',
        ],
      },
      {
        heading: '2. Funktionalism och sociologi',
        paragraphs: [
          'Émile Durkheim menade att religionens kärna är samhällets dyrkan av sig självt. Ritualerna skapar gemenskap och skiljer det heliga från det profana.',
          'Max Weber visade i "Den protestantiska etiken och kapitalismens anda" hur religiösa föreställningar kunde påverka ekonomiskt handlande, utan att religionen var orsaken till kapitalismen.',
          'Peter Berger beskrev religionen som en skärm mot kaoset: den ger en meningsfull ordning som gör tillvaron begriplig och hanterbar.',
          'Funktionalistiska förklaringar har kritiserats för att förklara varför religion finns men inte varför den tar sig så olika uttryck.',
        ],
      },
      {
        heading: '3. Fenomenologi och hermeneutik',
        paragraphs: [
          'Fenomenologin försöker beskriva religionen som den upplevs av den troende, utan att reducera den till något annat. Epoché innebär att tillfälligt sätta sin egen tro åt sidan.',
          'Rudolf Otto beskrev det heliga som ett numinöst möte, något som väcker både fascination och bävan. Begreppet har kritiserats för att vara svårt att pröva empiriskt.',
          'Hermeneutik handlar om tolkning av texter och handlingar. En text förstås genom att dess delar relateras till helheten, och helheten till delarna.',
          'Gadamer menade att tolkaren alltid har förförståelse och att tolkning sker i en horisontsammansmältning mellan text och läsare. Objektiv tolkning är därför en gradskillnad, inte ett tillstånd.',
        ],
      },
      {
        heading: '4. Metoder i praktiken',
        paragraphs: [
          'Textanalys studerar heliga texter, deras tillkomst, genre och tolkningshistoria. Källkritik är avgörande eftersom texterna ofta redigerats under lång tid.',
          'Fältstudier och intervjuer undersöker hur religion praktiseras. Forskaren måste redovisa sin egen position och hur den kan påverka materialet.',
          'Enkätstudier mäter attityder och praktik i större grupper men fångar sällan innebörden i svaren. De kombineras därför ofta med kvalitativa metoder.',
          'Diskursanalys undersöker hur religion talas om i medier och politik. Metoden visar vilka begrepp som tas för givna och vilka som utesluts ur samtalet.',
        ],
      },
      {
        heading: '5. Vad teorierna kan och inte kan',
        paragraphs: [
          'Teorierna besvarar olika frågor: varför religion finns, hur den upplevs, hur den tolkas och hur den fungerar i samhället.',
          'Ingen teori kan avgöra om en religiös föreställning är sann. Den frågan ligger utanför den empiriska religionsvetenskapens räckvidd.',
          'Reduktionism innebär att förklara religion som något annat, till exempel bara som social sammanhållning. Risken är att det som troende själva ser som centralt försvinner ur analysen.',
          'God religionsvetenskap växlar mellan utifrån- och inifrånperspektiv och redovisar vilket perspektiv som används i varje steg.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysnivåer i religionsvetenskap',
      formula: 'text + praktik + samhälle + upplevelse ⇒ samlad tolkning',
      symbols: [
        { symbol: 'epoché', meaning: 'att tillfälligt sätta sin egen tro åt sidan' },
        { symbol: 'hermeneutik', meaning: 'läran om tolkning av texter och handlingar' },
        { symbol: 'reduktionism', meaning: 'att förklara religion som något annat än religion' },
      ],
      note: 'Olika teorier utesluter inte varandra. De belyser olika sidor av samma fenomen.',
    },
    process: {
      title: 'Genomför en religionsvetenskaplig analys',
      steps: [
        { label: '1. Bestäm frågan', text: 'Gäller den textens innebörd, praktikens funktion eller samhällets förändring?' },
        { label: '2. Välj teori', text: 'Vilken teori kan belysa frågan, och vilka antaganden följer med den?' },
        { label: '3. Välj metod', text: 'Textanalys, intervju, enkät eller diskursanalys?' },
        { label: '4. Redovisa materialet', text: 'Vilka källor används och vilka saknas?' },
        { label: '5. Resonera', text: 'Vad visar analysen, och vilka alternativa tolkningar finns?' },
      ],
      note: 'Redovisa vilket perspektiv du använder. En analys utan angivet perspektiv låtsas vara neutral men är det inte.',
    },
    example: {
      title: 'Genomfört exempel: bönen i en församling',
      steps: [
        { label: '1. Frågan', text: 'Hur förändras bönen när en församling börjar sända gudstjänster digitalt?' },
        { label: '2. Teorin', text: 'Funktionalismen frågar vad bönen gör för gemenskapen.' },
        { label: '3. Metoden', text: 'Deltagande observation och intervjuer med sex medlemmar.' },
        { label: '4. Materialet', text: 'Observationerna visar att fler ber men att den gemensamma tystnaden försvinner.' },
        { label: '5. Analysen', text: 'Bönen behåller sin funktion som gemenskapande handling men får en ny form som påverkar upplevelsen.' },
      ],
    },
    misconceptions: [
      { myth: 'Religionsvetenskap avgör vilken religion som är sann.', correction: 'Ämnet studerar religion som mänskligt fenomen. Sanningsfrågor ligger utanför den empiriska metoden.' },
      { myth: 'Funktionalism förklarar allt om religion.', correction: 'Den förklarar religionens roll i samhället men inte varför uttrycken skiljer sig så mycket åt.' },
      { myth: 'Fenomenologin innebär att forskaren måste vara troende.', correction: 'Tvärtom syftar epoché till att beskriva upplevelsen utan att forskarens egen tro styr tolkningen.' },
      { myth: 'En objektiv tolkning är möjlig.', correction: 'All tolkning sker utifrån en förförståelse. Kravet är att den redovisas och prövas, inte att den saknas.' },
    ],
    exam: [
      'Kunna redogöra för religionsvetenskapens framväxt.',
      'Kunna förklara Durkheims och Webers bidrag till ämnet.',
      'Kunna beskriva skillnaden mellan fenomenologi och hermeneutik.',
      'Kunna välja metod utifrån en religionsvetenskaplig fråga.',
      'Kunna förklara vad reduktionism innebär och varför den kritiseras.',
      'Kunna analysera ett material med angivet perspektiv och metod.',
    ],
    inquiry: 'Välj en religiös praktik och analysera den med två olika teorier. Jämför vad de kan förklara.',
    assessment:
      'Du visar att du kan området när du kan välja teori och metod utifrån en fråga och redovisa vilka slutsatser materialet bär.',
  },

  'religion-makt-och-samhalle': {
    title: 'Religion, makt och samhälle',
    summary:
      'Kapitlet behandlar förhållandet mellan religion och politisk makt, religionens roll i konflikter och fredsarbete, sekulariseringsteorier och religionens återkomst i offentligheten.',
    concepts: ['teokrati', 'sekulariseringsteori', 'civil religion', 'religiös nationalism', 'interreligiöst arbete'],
    intro: [
      'Religion och politik har aldrig varit helt åtskilda. Även i sekulariserade samhällen påverkar religiösa föreställningar lag, debatt och identitet.',
      'Kapitlet undersöker hur religion används för att legitimera makt, hur sekulariseringsteorierna utmanats och vad interreligiöst arbete kan åstadkomma.',
    ],
    parts: [
      {
        heading: '1. Religion och politisk legitimitet',
        paragraphs: [
          'Härskare har i alla tider hämtat legitimitet från det heliga. Kungadömet var länge gudomligt sanktionerat, och kröningen var en religiös handling.',
          'Teokrati innebär att religiös och politisk makt är förenade, som i Iran där rättslärda har avgörande inflytande över lagstiftningen.',
          'Även sekulära stater använder religiösa symboler. Svenska ceremonier vid tronskifte och riksdagens öppnande innehåller religiösa inslag.',
          'Religiösa argument i politiken är inte illegitima i en demokrati. Frågan är om argumenten kan förstås och prövas av dem som inte delar tron.',
        ],
      },
      {
        heading: '2. Religion i konflikt och fred',
        paragraphs: [
          'Religion kan användas för att mobilisera till våld, men konflikter som beskrivs som religiösa har oftast ekonomiska, etniska eller territoriella orsaker också.',
          'Religion kan också ge motiv till fred. Sydafrikas sannings- och försoningskommission leddes av ärkebiskop Desmond Tutu och byggde på försoning i stället för straff.',
          'Interreligiöst arbete samlar företrädare för olika religioner i gemensamma frågor, som fattigdom, klimat och integration. Samarbetet bygger på skillnader men söker gemensamma handlingsutrymmen.',
          'Religionsdialog kan dämpa konflikter men ersätter inte politiska lösningar. Den kan skapa förtroende som gör förhandlingar möjliga.',
        ],
      },
      {
        heading: '3. Sekulariseringsteorier',
        paragraphs: [
          'Den klassiska sekulariseringsteorin förutsade att religionens betydelse skulle minska i takt med modernisering, utbildning och vetenskap.',
          'Sverige och Västeuropa passar väl in i teorin, men USA och stora delar av Afrika, Asien och Latinamerika gör det inte. Det kallas ibland sekulariseringens paradox.',
          'José Casanova skiljer på sekularisering som avkristning, som differentiering mellan samhällssfärer och som privatisering av religion.',
          'Teorin har reviderats: differentiering sker nästan överallt, medan religionens försvinnande från det offentliga inte är en generell utveckling.',
        ],
      },
      {
        heading: '4. Religionens återkomst i offentligheten',
        paragraphs: [
          'Under 2000-talet har religion blivit synligare i politik och medier, både genom religiös nationalism och genom nya religiösa rörelser.',
          'Religiös nationalism kombinerar nationell identitet med religiösa symboler. Den kan vara inkluderande mot dem som delar symbolerna och exkluderande mot dem som inte gör det.',
          'I Sverige har debatten om religiösa friskolor, slöja och religiösa symboler aktualiserat avvägningen mellan religionsfrihet och andra samhällsintressen.',
          'Forskningen visar att religiositet inte försvinner men ändrar form: fler tror utan att tillhöra ett samfund, och andliga praktiker blandas med sekulära.',
        ],
      },
    ],
    model: {
      title: 'Modell: religion och makt',
      formula: 'legitimering + mobilisering + institution ⇒ religionens politiska roll',
      symbols: [
        { symbol: 'teokrati', meaning: 'förenad religiös och politisk makt' },
        { symbol: 'differentiering', meaning: 'att samhällssfärer skiljs från varandra' },
        { symbol: 'civil religion', meaning: 'gemensamma riter och symboler utan samfundstillhörighet' },
      ],
      note: 'Religion kan både legitimera och utmana makt. Vilken roll den får beror på sammanhanget, inte på religionen i sig.',
    },
    process: {
      title: 'Analysera religionens roll i en politisk konflikt',
      steps: [
        { label: '1. Beskriv konflikten', text: 'Vilka parter, resurser och historiska motsättningar finns?' },
        { label: '2. Identifiera religionens roll', text: 'Används religion som identitet, legitimering eller mobilisering?' },
        { label: '3. Skilj på nivåer', text: 'Vad säger ledarna, vad gör organisationerna och vad tror befolkningen?' },
        { label: '4. Pröva förklaringarna', text: 'Vilka icke-religiösa faktorer förklarar också konflikten?' },
        { label: '5. Bedöm', text: 'Skulle konflikten finnas utan religionen, och i så fall i vilken form?' },
      ],
      note: 'Att säga att en konflikt är religiös är en beskrivning, inte en förklaring. Förklaringen kräver mekanismer.',
    },
    example: {
      title: 'Genomfört exempel: en konflikt om en helig plats',
      steps: [
        { label: '1. Konflikten', text: 'Två grupper gör anspråk på samma heliga plats och samma mark.' },
        { label: '2. Religionens roll', text: 'Platsen ger identitet och legitimitet åt båda sidors anspråk.' },
        { label: '3. Nivåerna', text: 'Ledarna förhandlar, organisationerna mobiliserar och befolkningen påverkas av berättelser om platsen.' },
        { label: '4. Andra faktorer', text: 'Vatten, bosättningspolitik och internationellt stöd spelar stor roll.' },
        { label: '5. Bedömningen', text: 'Utan religionen hade konflikten sannolikt fortsatt om marken men utan samma symboliska laddning.' },
      ],
    },
    misconceptions: [
      { myth: 'Religion är orsaken till de flesta krig.', correction: 'De flesta väpnade konflikter har flera orsaker. Religion kan förstärka men sällan ensam förklara.' },
      { myth: 'Sekularisering innebär att religionen försvinner.', correction: 'Differentiering sker nästan överallt, men religionens närvaro i samhället varierar kraftigt mellan länder.' },
      { myth: 'Religiösa argument hör inte hemma i demokratisk debatt.', correction: 'Argument får framföras fritt. Kravet är att de kan prövas av dem som inte delar utgångspunkten.' },
      { myth: 'Interreligiös dialog löser konflikter.', correction: 'Dialogen kan bygga förtroende men ersätter inte politiska förhandlingar och institutionella lösningar.' },
    ],
    exam: [
      'Kunna förklara hur religion använts för att legitimera makt.',
      'Kunna redogöra för vad teokrati innebär.',
      'Kunna diskutera religionens roll i konflikter och fredsarbete.',
      'Kunna redogöra för den klassiska sekulariseringsteorin och dess kritik.',
      'Kunna skilja på avkristning, differentiering och privatisering.',
      'Kunna analysera religionens roll i en konkret politisk konflikt.',
    ],
    inquiry: 'Välj en konflikt där religion spelar en roll och analysera vilka andra faktorer som också förklarar den.',
    assessment:
      'Du visar att du kan området när du kan analysera religionens politiska roll utan att varken förneka eller överskatta dess betydelse.',
  },

  'etiska-teorier-i-tillampning': {
    title: 'Etiska teorier i tillämpning',
    summary:
      'Kapitlet fördjupar metaetiken och de stora etiska teorierna, prövar dem på svåra tillämpade frågor och undersöker hur religiös och sekulär etik kan föras i samtal.',
    concepts: ['metaetik', 'rättighetsetik', 'omsorgsetik', 'moralisk realism', 'värdighet'],
    intro: [
      'På en grundläggande nivå ställs frågan vad moraliska påståenden egentligen betyder. På en tillämpad nivå ställs frågan vad som bör göras i ett konkret fall.',
      'Kapitlet rör sig mellan nivåerna och visar varför teorier som fungerar i en fråga kan ge orimliga svar i en annan.',
    ],
    parts: [
      {
        heading: '1. Metaetiska ståndpunkter',
        paragraphs: [
          'Moralisk realism menar att moraliska påståenden kan vara sanna eller falska genom att hänvisa till något som finns oberoende av vad vi tycker.',
          'Emotivismen menar att moraliska yttranden uttrycker känslor eller attityder och därför inte kan vara sanna i vanlig mening.',
          'Konstruktivismen placerar moralen i mänskliga överenskommelser: moraliska sanningar är resultatet av en procedur, till exempel en rimlig överenskommelse mellan fria personer.',
          'Ståndpunkterna får praktiska konsekvenser. Om moral bara är känslor blir det svårt att förklara varför moralisk kritik av förtryck är mer än en smaksak.',
        ],
      },
      {
        heading: '2. Konsekvensetikens problem',
        paragraphs: [
          'Konsekvensetiken kräver att alla följder vägs samman. I praktiken är följderna svåra att förutse, vilket gör kalkylen osäker.',
          'Handlingsutilitarism bedömer varje enskild handling, medan regelutilitarism bedömer regler utifrån deras sammanlagda nytta. Regelvarianten undviker en del orimliga enskilda fall.',
          'Invändningen om rättigheter är central: konsekvensetiken kan tillåta att en oskyldig straffas om det lugnar en folkmassa och därmed ger större sammanlagd nytta.',
          'Försvarare svarar att en sådan handling på sikt urholkar förtroendet och därför inte ger bästa möjliga följder. Argumentet bygger på empiriska antaganden om långsiktiga effekter.',
        ],
      },
      {
        heading: '3. Plikt- och rättighetsetik',
        paragraphs: [
          'Pliktetiken bedömer handlingen efter regeln bakom den. Kants kategoriska imperativ kräver att regeln ska kunna gälla för alla utan motsägelse.',
          'Rättighetsetiken utgår från att personer har anspråk som inte får offras för majoritetens nytta. Mänskliga rättigheter är en juridisk och moralisk version av den idén.',
          'Kritiken mot pliktetiken gäller konflikter mellan plikter. Om två regler krockar ger teorin ingen vägledning utan en prioritering.',
          'Kants plikt att aldrig ljuga har diskuterats i extrema fall, som när en lögn skulle rädda ett liv. Det visar att teorin kräver tolkning av vad regeln egentligen innebär.',
        ],
      },
      {
        heading: '4. Dygdetik och omsorgsetik',
        paragraphs: [
          'Dygdetiken frågar vilken person handlingen formar. Ärlighet, mod och rättvisa är egenskaper som utvecklas genom vana och efterbildning.',
          'Omsorgsetiken, som utvecklats av bland andra Carol Gilligan och Nel Noddings, betonar relationer och ansvar för den som är beroende av oss.',
          'Kritiken mot dygdetiken gäller vägledning i akuta beslut. Teorin säger mycket om hur man blir en god människa men lite om vad man ska göra i dag.',
          'Som komplement fungerar den väl: en handling kan prövas både mot sina följder och mot vilken karaktär den uttrycker.',
        ],
      },
      {
        heading: '5. Religiös och sekulär etik i samtal',
        paragraphs: [
          'Religiös etik grundar moralen i Guds vilja, heliga texter eller en skapelseordning. Sekulär etik grundar den i förnuft, erfarenhet eller överenskommelser.',
          'En vanlig invändning mot religiös etik är Eutyfronproblemet: är handlingen god för att Gud befaller den, eller befaller Gud den för att den är god?',
          'I praktiken överlappar traditionerna ofta. Skyddet av liv, ärlighet och omsorg om svaga finns i både religiösa och sekulära traditioner, men motiveras olika.',
          'Ett gott samtal kräver att argumenten kan förstås utan att man delar utgångspunkten. Annars blir debatten ett utbyte av auktoriteter i stället för argument.',
        ],
      },
    ],
    model: {
      title: 'Modell: etisk argumentation',
      formula: 'fakta + norm + slutsats + prövning av invändning',
      symbols: [
        { symbol: 'metaetik', meaning: 'frågan om vad moraliska påståenden betyder' },
        { symbol: 'rättighetsetik', meaning: 'anspråk som inte får offras för majoritetens nytta' },
        { symbol: 'omsorgsetik', meaning: 'etik som utgår från relationer och ansvar' },
      ],
      note: 'En etisk slutsats vilar alltid på ett normativt antagande. Gör det synligt, annars ser slutsatsen ut att följa av fakta.',
    },
    process: {
      title: 'Analysera en tillämpad etisk fråga',
      steps: [
        { label: '1. Klargör fakta', text: 'Vad vet vi, och vad är osäkert?' },
        { label: '2. Identifiera normen', text: 'Vilken princip eller vilket värde vilar slutsatsen på?' },
        { label: '3. Tillämpa två teorier', text: 'Vad säger konsekvensetiken respektive rättighetsetiken?' },
        { label: '4. Pröva invändningen', text: 'Vilket är det starkaste argumentet mot din ståndpunkt?' },
        { label: '5. Motivera', text: 'Dra en slutsats och ange vad den vilar på och var osäkerheten finns.' },
      ],
      note: 'En analys som bara samlar argument utan att väga dem ger ingen slutsats. Läsaren ska se varför du väljer en väg.',
    },
    example: {
      title: 'Genomfört exempel: prioriteringar i vården',
      steps: [
        { label: '1. Fakta', text: 'En dyr behandling kan förlänga livet några månader för en patient; samma summa kan behandla många med lindrigare åkommor.' },
        { label: '2. Normen', text: 'Ska resurser fördelas efter nytta, behov eller lika rätt till vård?' },
        { label: '3. Teorierna', text: 'Konsekvensetiken väljer den största sammanlagda hälsovinsten; rättighetsetiken värnar den enskildes anspråk på vård.' },
        { label: '4. Invändningen', text: 'Att räkna nytta kan systematiskt missgynna äldre och svårt sjuka.' },
        { label: '5. Slutsatsen', text: 'En kombination av behov och nytta, med etisk prioriteringsplattform, väger båda hänsynen men kräver öppen redovisning.' },
      ],
    },
    misconceptions: [
      { myth: 'Metaetik är onödig filosofi utan praktisk betydelse.', correction: 'Synen på vad moraliska påståenden är påverkar hur man argumenterar i praktiska frågor.' },
      { myth: 'Konsekvensetik innebär att majoriteten alltid har rätt.', correction: 'Teorin väger allas nytta, men kan kritiseras just för att den tillåter att en person offras.' },
      { myth: 'Religiös etik kan inte diskuteras av icke-troende.', correction: 'Argumenten kan prövas även om utgångspunkten inte delas. Det är skillnad på auktoritet och argument.' },
      { myth: 'En etisk teori ger ett entydigt svar på alla frågor.', correction: 'Teorierna vägleder men kräver tolkning, och i svåra fall pekar de i olika riktningar.' },
    ],
    exam: [
      'Kunna redogöra för tre metaetiska ståndpunkter.',
      'Kunna skilja på handlings- och regelutilitarism.',
      'Kunna förklara invändningen om rättigheter mot konsekvensetiken.',
      'Kunna redogöra för rättighetsetikens grundidé.',
      'Kunna beskriva vad omsorgsetiken tillför.',
      'Kunna analysera en tillämpad etisk fråga med två teorier och en invändning.',
    ],
    inquiry: 'Välj en etisk fråga från vården, tekniken eller klimatpolitiken och analysera den med två teorier.',
    assessment:
      'Du visar att du kan området när du kan föra en argumentation där fakta, norm och slutsats hålls isär och invändningen bemöts.',
  },

  'religion-identitet-och-mangfald': {
    title: 'Religion, identitet och mångfald',
    summary:
      'Kapitlet behandlar religiositetens former i dag, nationella minoriteters religion, kön och religion samt hur mångfald hanteras i skola, arbetsliv och medier.',
    concepts: ['religiös identitet', 'minoritet', 'kön och religion', 'mångfald', 'representation'],
    intro: [
      'Religiositet är i dag mindre bunden till samfund och mer sammansatt. Samma person kan delta i en högtid, tro på något andligt och samtidigt beskriva sig som sekulär.',
      'Kapitlet undersöker hur religion samverkar med identitet, kön och tillhörighet, och hur mångfald hanteras i praktiken.',
    ],
    parts: [
      {
        heading: '1. Religiositetens former',
        paragraphs: [
          'Forskning skiljer ofta på tillhörighet, tro och praktik. En person kan tillhöra ett samfund utan att tro eller praktisera, och tvärtom.',
          'Begreppet blandad religiositet beskriver hur människor kombinerar inslag från olika traditioner, som meditation, astrologi och kristna högtider.',
          'Andlighet utan religion har vuxit i Sverige. Den betonar personlig erfarenhet och naturen snarare än lära och gemenskap.',
          'Unga beskriver oftare sin religiositet som privat och ifrågasätter samfundens auktoritet, samtidigt som de kan vara engagerade i religiösa frågor.',
        ],
      },
      {
        heading: '2. Nationella minoriteter och religion',
        paragraphs: [
          'Samer, romer, tornedalingar, sverigefinnar och judar har egna religiösa traditioner som är en del av deras identitet och kultur.',
          'För samerna är naturen och jojken centrala, och den samiska religiositeten har levt vidare trots kristen mission och förtryck.',
          'Romers religiösa liv varierar mellan grupper och länder. Att beskriva romer som en enhetlig grupp är en förenkling som ofta bygger på stereotypa föreställningar.',
          'Judendom i Sverige omfattar flera riktningar, från ortodox till reformistisk, och judisk identitet kan vara religiös eller kulturell.',
        ],
      },
      {
        heading: '3. Kön och religion',
        paragraphs: [
          'Religioner har både format och ifrågasatt könsroller. Texter och traditioner har använts för att begränsa kvinnors roller men också för att motivera jämlikhet.',
          'Feministisk teologi och korantolkning undersöker hur tolkningar påverkats av patriarkala sammanhang och formulerar alternativ.',
          'I många samfund pågår en intern debatt om kvinnors ledarskap, vigselrätt och tillträde till ämbeten. Utfallet skiljer sig kraftigt mellan samfund.',
          'Könsperspektiv kräver också uppmärksamhet på män och maskulinitet. Religiösa mansideal påverkar både mäns roller och relationer.',
        ],
      },
      {
        heading: '4. Mångfald i praktiken',
        paragraphs: [
          'Skolan ska vara öppen för alla oavsett religion, samtidigt som den ska värna religionsfriheten och undervisa om religioner på ett sakligt sätt.',
          'I arbetslivet uppstår frågor om ledighet vid högtider, bön under arbetstid och klädregler. De prövas mot diskrimineringslagen och arbetsgivarens behov.',
          'Mediers rapportering om religion påverkar den allmänna bilden. Att en grupp bara beskrivs vid konflikter förstärker stereotyper.',
          'Att hantera mångfald handlar mindre om att alla ska bli lika och mer om att skapa regler som fungerar för människor med olika övertygelser.',
        ],
      },
    ],
    model: {
      title: 'Modell: religionens dimensioner',
      formula: 'tillhörighet + tro + praktik + erfarenhet ⇒ religiositet',
      symbols: [
        { symbol: 'blandad religiositet', meaning: 'kombination av inslag från olika traditioner' },
        { symbol: 'representation', meaning: 'vilka grupper som syns och talar i medierna' },
        { symbol: 'religionsfrihet', meaning: 'rätt att utöva och att avstå från religion' },
      ],
      note: 'En person kan vara troende utan tillhörighet och tillhörande utan tro. Dimensionerna måste hållas isär.',
    },
    process: {
      title: 'Analysera religionens roll i en identitet',
      steps: [
        { label: '1. Bestäm dimensionen', text: 'Gäller det tillhörighet, tro, praktik eller erfarenhet?' },
        { label: '2. Se på sammanhanget', text: 'Vilken betydelse har familj, samfund, migration och samhälle?' },
        { label: '3. Undersök kön och generation', text: 'Skiljer sig erfarenheterna mellan kvinnor, män och generationer?' },
        { label: '4. Granska representationen', text: 'Vem talar för gruppen, och vem får inte komma till tals?' },
        { label: '5. Resonera', text: 'Hur samverkar religionen med andra delar av identiteten i just detta fall?' },
      ],
      note: 'Låt människor beskriva sin egen religiositet. Att sluta från klädsel eller namn riskerar att bli en stereotyp.',
    },
    example: {
      title: 'Genomfört exempel: högtider i en skola',
      steps: [
        { label: '1. Dimensionen', text: 'Frågan gäller praktik och tillhörighet, inte tro.' },
        { label: '2. Sammanhanget', text: 'Elever från flera samfund firar olika högtider och en del firar inga.' },
        { label: '3. Kön och generation', text: 'Förväntningarna på deltagande skiljer sig mellan familjer och generationer.' },
        { label: '4. Representationen', text: 'Elevrådet föreslår att alla högtider uppmärksammas, men bara de största nämns i förslaget.' },
        { label: '5. Slutsatsen', text: 'Skolan väljer att undervisa om högtiderna i stället för att fira dem, vilket rymmer alla utan att påtvinga någon.' },
      ],
    },
    misconceptions: [
      { myth: 'Religiös tillhörighet innebär troende praktik.', correction: 'Tillhörighet, tro och praktik är skilda dimensioner som inte följs åt.' },
      { myth: 'Nationella minoriteter är religiöst enhetliga.', correction: 'Både samer, romer och judar rymmer olika riktningar och grader av religiositet.' },
      { myth: 'Religion är alltid ett hinder för jämställdhet.', correction: 'Religioner har både begränsat och främjat jämlikhet, och tolkningarna skiljer sig kraftigt.' },
      { myth: 'Mångfald handlar om att alla ska behandlas likadant.', correction: 'Lika behandling kan missgynna dem med andra förutsättningar. Mångfald kräver regler som fungerar för olika övertygelser.' },
    ],
    exam: [
      'Kunna skilja på tillhörighet, tro och praktik.',
      'Kunna beskriva vad blandad religiositet innebär.',
      'Kunna redogöra för de nationella minoriteternas religiösa traditioner.',
      'Kunna diskutera förhållandet mellan kön och religion.',
      'Kunna analysera en fråga om religionsfrihet i skola eller arbetsliv.',
      'Kunna granska mediers representation av religiösa grupper.',
    ],
    inquiry: 'Undersök hur en religiös grupp framställs i svenska medier under en månad och analysera urval och representation.',
    assessment:
      'Du visar att du kan området när du kan analysera religiositet som sammansatt identitet och pröva frågor om mångfald mot religionsfrihet och likabehandling.',
  },
};

export const religionskunskap2Chapters = Object.entries(religionskunskap2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
