// Religionskunskap – nivå 1 (Gy25).
//
// Kapitel 1 är världsreligionerna. Därefter följer religion och identitet,
// etik, religion i samhället, religion i förändring och religionsvetenskapligt
// arbetssätt.

export const religionskunskap1 = {
  'varldsreligionerna': {
    title: 'Världsreligionerna',
    summary:
      'Kapitlet ger en översikt över judendom, kristendom, islam, hinduism och buddhism: ursprung, heliga texter, lära, riter och hur religionerna lever i dag.',
    concepts: ['monoteism', 'helig text', 'rit', 'högtid', 'samfund', 'tradition'],
    intro: [
      'Ungefär åttio procent av världens befolkning räknas som tillhörande en religion, och de fem stora religionerna står bakom en majoritet av dem.',
      'Kapitlet presenterar religionerna i tur och ordning och ger sedan redskap att jämföra dem: vad som är likt, vad som skiljer och varför inifrån- och utifrånperspektiv kan ge olika bilder.',
    ],
    parts: [
      {
        heading: '1. Vad en religion är',
        paragraphs: [
          'En religion kan beskrivas som ett system av trosföreställningar, riter, moraliska regler och gemenskaper som ger svar på frågor om mening, död och hur man bör leva.',
          'Modellen fångar de vanligaste beståndsdelarna: en tro (på gudar, krafter eller insikter), berättelser, praktiker, etik, gemenskap och heliga platser eller texter.',
          'Ingen religion passar modellen perfekt. Vissa har ingen gudstro, andra har ett löst organiserat prästerskap. Modellen är ett analysredskap, inte en definition att pröva religioner mot och godkänna.',
          'Skillnaden mellan inifrånperspektiv och utifrånperspektiv är central. En troende beskriver sin religion i första hand utifrån tro och erfarenhet; en forskare studerar samma material utifrån.',
        ],
      },
      {
        heading: '2. Judendom',
        paragraphs: [
          'Judendomen är den äldsta av de tre abrahamitiska religionerna. Enligt traditionen ingick Abraham förbundet med Gud, och berättelsen om uttåget ur Egypten under Mose står i centrum.',
          'Tron är monoteistisk. Den heliga texten Tanakh består av Torah (lagen), Neviim (profeterna) och Ketuvim (skrifterna). Tio Guds bud utgör en gemensam etisk grund.',
          'Sabbat ersätter arbetsveckan från fredag kväll till lördag kväll. Högtiderna följer den judiska kalendern, till exempel pesach till minne av uttåget och jom kippur som försoningsdag.',
          'Samfundet rymmer flera riktningar, från ortodox till reformistisk, och de skiljer sig i synen på hur lagen ska tillämpas. I dag lever de flesta judar i Israel och USA.',
        ],
      },
      {
        heading: '3. Kristendom',
        paragraphs: [
          'Kristendomen utgår från tron på Jesus från Nasaret som Guds son och den uppståndne Kristus. Den räknar sitt ursprung till judisk miljö i Palestina under första århundradet.',
          'Bibeln består av Gamla testamentet och Nya testamentet, där evangelierna berättar om Jesu liv, död och uppståndelse.',
          'Läran rör sig om nåd, förlåtelse och nästankärlek. Dopet och nattvarden är de riter som de flesta samfund har gemensamt.',
          'De stora grenarna är katolsk kristendom, protestantisk kristendom och ortodox kristendom. De skiljer sig i synen på auktoritet, sakrament och prästerskap, och den ekumeniska rörelsen arbetar för försoning mellan dem.',
        ],
      },
      {
        heading: '4. Islam',
        paragraphs: [
          'Islam grundas på tron att profeten Muhammed på 600-talet tog emot Guds uppenbarelse, samlad i Koranen. Gud kallas Allah och beskrivs som en och barmhärtig.',
          'De fem pelarna är bekännelsen (shahada), bönen fem gånger om dagen (salah), allmosan (zakat), fastan under ramadan (sawm) och vallfärden till Mecka (hajj).',
          'Muhammeds ord och handlingssätt finns nedtecknade i hadith, som tillsammans med Koranen ligger till grund för islamisk rätt, sharia.',
          'Islam har två huvudgrenar: sunni och shia. Delningen går tillbaka på frågan om vem som skulle leda församlingen efter Muhammeds död.',
        ],
      },
      {
        heading: '5. Hinduism och buddhism',
        paragraphs: [
          'Hinduismen har inget grundat ursprung och ingen gemensam trosbekännelse. Den växte fram i Indien ur vedisk tradition och består av en mångfald av gudar, skolor och praktiker.',
          'Centrala begrepp är dharma (plikt och ordning), karma (handlingars följder), samsara (kretsloppet av återfödelse) och moksha (befrielse ur det). De heliga skrifterna omfattar Veda, Upanishaderna och Bhagavadgita.',
          'Buddhismen grundades i Indien under 500-talet före vår tideräkning av Siddhartha Gautama, som enligt traditionen nådde uppvaknande och blev Buddha.',
          'De fyra ädla sanningarna säger att livet innehåller lidande, att lidandet har en orsak i begär, att det kan upphöra och att det finns en väg dit – den åttafaldiga vägen. Målet är nirvana, inte en himmel utan upphörandet av lidande.',
          'Från Indien spreds buddhismen till Sri Lanka, Sydostasien, Kina, Tibet och Japan och delades i huvudsak i theravada och mahayana.',
        ],
      },
      {
        heading: '6. Att jämföra religioner',
        paragraphs: [
          'Jämförelser blir meningsfulla först när man preciserar vad man jämför: Gudsuppfattning, människosyn, heliga texter, riter eller etiska regler.',
          'En vanlig tankefigur är den gyllene regeln, som återfinns i flera religioner med olika formuleringar. Likheten i innehåll betyder inte att traditionerna tolkar den på samma sätt.',
          'Det finns också skillnader i hur religionen organiseras: en självständig församling i protestantisk kristendom, ett centralt lärosäte i katolsk kristendom, och ingen enhetlig auktoritet i hinduismen.',
          'Religionerna lever i dag sida vid sida i samma samhällen. Kunskap om de andra religionerna är en förutsättning för att kunna samtala om dem utan att bygga på stereotyper.',
        ],
      },
    ],
    model: {
      title: 'Modell: religionens beståndsdelar',
      formula: 'tro + berättelse + rit + etik + gemenskap ⇒ levd religion',
      symbols: [
        { symbol: 'tro', meaning: 'föreställningar om det gudomliga, livet och döden' },
        { symbol: 'rit', meaning: 'återkommande handling som uttrycker och formar tron' },
        { symbol: 'etik', meaning: 'regler och ideal för hur man bör leva' },
        { symbol: 'gemenskap', meaning: 'församling, samfund eller annan form av tillhörighet' },
      ],
      note: 'Modellen beskriver komponenter som brukar gå att hitta. Ingen religion består av exakt dessa och inget av dem är obligatoriskt.',
    },
    process: {
      title: 'Genomför en religionsjämförelse',
      steps: [
        { label: '1. Välj tema', text: 'Bestäm vad som ska jämföras: synen på lidande, bönen, högtiderna eller något annat.' },
        { label: '2. Samla material', text: 'Använd källor från religionen själv och från forskning, inte bara populära sammanfattningar.' },
        { label: '3. Beskriv var för sig', text: 'Redogör för varje religion innan jämförelsen görs, så att beskrivningen inte styrs av den andra.' },
        { label: '4. Jämför', text: 'Lyft både likheter och skillnader, och ange vad skillnaderna beror på.' },
        { label: '5. Resonera', text: 'Förklara varför liknande ord kan betyda olika saker i olika traditioner.' },
      ],
      note: 'En jämförelse som bara letar likheter blir lika missvisande som en som bara letar skillnader.',
    },
    example: {
      title: 'Genomfört exempel: bönen som tema',
      steps: [
        { label: '1. Tema', text: 'Bönen i judendom, kristendom och islam.' },
        { label: '2. Judendom', text: 'Bönen är knuten till gemenskapen, till tiderna och till hebreiska texter; en minjan krävs för vissa böner.' },
        { label: '3. Kristendom', text: 'Bönen kan vara fri och personlig eller fast formulerad i en liturgi, beroende på samfund.' },
        { label: '4. Islam', text: 'Bönen har fasta tider, bestämda rörelser och en riktning mot Mecka.' },
        { label: '5. Slutsats', text: 'Alla tre har bön som central praktik, men graden av fast form och gemenskap skiljer sig åt.' },
      ],
    },
    misconceptions: [
      { myth: 'Hinduismen är en enda enhetlig religion med en tydlig lära.', correction: 'Den rymmer många gudar, skolor och praktiker och har ingen gemensam auktoritet som bestämmer vad som är hinduism.' },
      { myth: 'Buddhismen är inte en religion eftersom den saknar gud.', correction: 'Definitioner av religion utgår inte bara från gudstro. Buddhismen har lära, riter, gemenskap och etik.' },
      { myth: 'Alla muslimer följer samma regler.', correction: 'Rättstraditioner, grenar och lokala seder skiljer sig åt i hur reglerna tolkas och tillämpas.' },
      { myth: 'Religionerna är oföränderliga traditioner från förr.', correction: 'De förändras ständigt i möte med samhälle, politik och nya medier, och har gjort det sedan de uppstod.' },
    ],
    exam: [
      'Kunna redogöra för de fem världsreligionernas ursprung och heliga texter.',
      'Kunna förklara centrala begrepp som dharma, karma, samsara och nirvana.',
      'Kunna beskriva de fem pelarna och de viktigaste rituella praktikerna i islam.',
      'Kunna skilja på religionernas huvudgrenar och vad som skiljer dem.',
      'Kunna jämföra religioner utifrån ett angivet tema.',
      'Kunna skilja på inifrån- och utifrånperspektiv.',
    ],
    inquiry: 'Välj ett tema, till exempel högtider eller synen på lidande, och jämför tre av världsreligionerna utifrån egna källor.',
    assessment:
      'Du visar att du kan området när du kan beskriva religionerna på egna villkor och jämföra dem utifrån ett preciserat tema utan att blanda ihop dem.',
  },

  'religion-identitet-och-livsfragor': {
    title: 'Religion, identitet och livsfrågor',
    summary:
      'Kapitlet behandlar hur religion formar identitet, hur livsåskådningar svarar på frågor om mening och död, och hur sekularisering och mångfald förändrar villkoren.',
    concepts: ['livsåskådning', 'identitet', 'sekularisering', 'livsfråga', 'andlighet'],
    intro: [
      'Alla människor förhåller sig till frågor om mening, ansvar, lidande och död. Religion är en av flera möjliga ramar för dem.',
      'Kapitlet undersöker hur religion och identitet hänger samman, vad en livsåskådning är och hur det svenska samhället har förändrats i religiöst avseende.',
    ],
    parts: [
      {
        heading: '1. Livsåskådning och livsfrågor',
        paragraphs: [
          'En livsåskådning är en sammanhängande uppfattning om vad som är verkligt, vad som är gott och hur man bör leva. Religiösa livsåskådningar bygger på en tro på något transcendent.',
          'Sekulära livsåskådningar, som humanism och existentialism, ger svar utan att hänvisa till en gud. De är inte mindre genomtänkta eller mindre engagerande för den som omfattar dem.',
          'Livsfrågor skiljer sig från faktapåståenden. På frågan om vad som händer efter döden finns ingen undersökning som avgör saken, utan bara olika svar med olika grund.',
          'Att kunna skilja på vad en livsåskådning hävdar och vad som kan prövas vetenskapligt är centralt för att samtala sakligt om religion.',
        ],
      },
      {
        heading: '2. Religion som identitet',
        paragraphs: [
          'Religion kan vara en del av identiteten genom tro, genom gemenskap, genom familj och tradition eller genom kulturell tillhörighet utan aktiv praktik.',
          'Identitet är sammansatt. En person kan vara uppvuxen i en religion, inte tro på dess lära och ändå fira dess högtider. Religion och kultur går inte alltid att skilja åt.',
          'Religiös identitet kan också bli en markör i samhället. Grupper som uppfattas som annorlunda kan mötas av fördomar, vilket i sin tur kan förstärka den egna tillhörigheten.',
          'Minoriteter i Sverige, som judar, muslimer, samer och romer, har egna erfarenheter av både gemenskap och utanförskap. Deras berättelser hör till kunskapen om religion i samhället.',
        ],
      },
      {
        heading: '3. Sekularisering och mångfald',
        paragraphs: [
          'Sekularisering beskriver en process där religionens inflytande över politik, lag och vardag minskar. I Sverige har den pågått under lång tid och är långt driven.',
          'Sverige är i dag ett av världens mest sekulariserade länder mätt i kyrkobesök och trosföreställningar, samtidigt som en majoritet av befolkningen är medlem i Svenska kyrkan.',
          'Samtidigt har samhället blivit religiöst mångfaldigt genom migration. Katolska församlingar, muslimska församlingar och frikyrkliga samfund har vuxit i städerna.',
          'Sekularisering är därför inte samma sak som religionens försvinnande. Den beskriver en förflyttning av religionens plats, från det offentliga och obligatoriska till det frivilliga och personliga.',
        ],
      },
      {
        heading: '4. Religion och livets skeden',
        paragraphs: [
          'Vid födelse, övergång till vuxen, äktenskap och död finns i många religioner riter som markerar skiftet och ger det en tolkning.',
          'Övergångsriter följer ofta ett mönster: en separation från det gamla, en gränsfas och en återkomst i en ny roll. Dopet och den judiska bar/bat mitzva är exempel.',
          'Riterna fungerar både för individen och för gemenskapen. De ger en tydlig plats i gemenskapen och ett språk för känslor som annars kan vara svåra att uttrycka.',
          'Människor utan religiös tillhörighet skapar också riter, till exempel vid begravning. Behovet av markering är inte bundet till religion.',
        ],
      },
    ],
    model: {
      title: 'Modell: övergångsritens tre faser',
      formula: 'separation → gränsfas → återkomst',
      symbols: [
        { symbol: 'separation', meaning: 'individen lämnar sin tidigare roll eller status' },
        { symbol: 'gränsfas', meaning: 'ett tillstånd mellan det gamla och det nya' },
        { symbol: 'återkomst', meaning: 'individen återvänder i en ny roll med ny status' },
      ],
      note: 'Modellen är ett analysredskap. Riterna ser mycket olika ut men följer ofta samma struktur.',
    },
    process: {
      title: 'Analysera religionens roll för en identitet',
      steps: [
        { label: '1. Beskriv praktiken', text: 'Vad gör personen, när och tillsammans med vilka?' },
        { label: '2. Bestäm tro eller tillhörighet', text: 'Handlar det om övertygelse, tradition, familj eller kulturell markering?' },
        { label: '3. Se på sammanhanget', text: 'Spelar familj, samhälle och erfarenheter av utanförskap in?' },
        { label: '4. Undvik förenklingar', text: 'Låt personen beskriva sin egen religion i stället för att sluta från yttre tecken.' },
        { label: '5. Resonera', text: 'Förklara hur religion, kultur och identitet samverkar i just detta fall.' },
      ],
      note: 'Religion som identitet kan vara nog så viktig för den som inte tror. Tro och tillhörighet är två skilda dimensioner.',
    },
    example: {
      title: 'Genomfört exempel: två personer, samma religion',
      steps: [
        { label: '1. Person A', text: 'Besöker moskén varje vecka, ber fem gånger om dagen och beskriver islam som livets centrum.' },
        { label: '2. Person B', text: 'Firar id med familjen men ber aldrig och beskriver sig som kulturellt muslim.' },
        { label: '3. Analys', text: 'Båda tillhör samma religion men i olika dimensioner: A i tro och praktik, B i tradition och gemenskap.' },
        { label: '4. Slutsats', text: 'En fråga om religionens betydelse kan inte besvaras med en enda siffra eller en enda beskrivning.' },
      ],
    },
    misconceptions: [
      { myth: 'Sekularisering innebär att religionen försvinner.', correction: 'Religionens offentliga inflytande minskar, men tro och tillhörighet består och nya religiösa miljöer växer fram.' },
      { myth: 'Om man inte tror är religionen oviktig för ens identitet.', correction: 'Tillhörighet kan vara betydelsefull genom familj, kultur och högtider även utan tro.' },
      { myth: 'Livsfrågor är bara tyckanden utan värde.', correction: 'De kan argumenteras för och prövas mot konsekvenser, men de avgörs inte av mätningar på samma sätt som faktapåståenden.' },
      { myth: 'Riter är bara yta och symbolik utan praktisk betydelse.', correction: 'Riter strukturerar tid, skapar gemenskap och ger uttryck för känslor som är svåra att formulera.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan religiös och sekulär livsåskådning.',
      'Kunna beskriva hur religion kan ingå i en sammansatt identitet.',
      'Kunna förklara vad sekularisering innebär och hur den syns i Sverige.',
      'Kunna analysera en övergångsrit utifrån separation, gränsfas och återkomst.',
      'Kunna skilja på tro och religiös tillhörighet.',
      'Kunna diskutera religiös mångfald i det svenska samhället.',
    ],
    inquiry: 'Intervjua eller läs en berättelse om hur en person förhåller sig till sin religiösa bakgrund och analysera tro och tillhörighet som skilda dimensioner.',
    assessment:
      'Du visar att du kan området när du kan analysera religionens roll för en persons identitet utan att sluta från yttre tecken eller förutsätta tro.',
  },

  'etik-och-moral': {
    title: 'Etik och moral',
    summary:
      'Kapitlet behandlar skillnaden mellan etik och moral, de tre stora etiska teorierna, religiös etik och hur man analyserar ett etiskt dilemma.',
    concepts: ['etik', 'moral', 'konsekvensetik', 'pliktetik', 'dygdetik', 'människovärde'],
    intro: [
      'Etiska frågor uppstår i vardagen: om lögnen är tillåten, om man ska hjälpa en främling och vem som ska få en bristande resurs.',
      'Kapitlet ger begrepp och teorier för att resonera systematiskt om sådana frågor och visar hur religiösa traditioner motiverar sina svar.',
    ],
    parts: [
      {
        heading: '1. Etik och moral',
        paragraphs: [
          'Moral är de uppfattningar om rätt och fel som människor faktiskt har och lever efter. Etik är det systematiska studiet av dessa uppfattningar.',
          'Deskriptiv etik beskriver vilka moraliska uppfattningar som finns. Normativ etik undersöker vilka av dem som kan försvaras med argument.',
          'Metaetik handlar om vad moraliska påståenden egentligen betyder och om de kan vara sanna. Är det att säga något om världen eller att uttrycka en känsla?',
          'Att skilja på dessa nivåer hindrar samtalet från att fastna i att ett påstående bara är någons åsikt. Åsikter kan argumenteras för.',
        ],
      },
      {
        heading: '2. Konsekvensetik',
        paragraphs: [
          'Konsekvensetiken bedömer handlingar efter deras följder. Den handling som ger bäst sammanlagd nytta är den rätta.',
          'En vanlig form är utilitarismen, som formulerades av Jeremy Bentham och John Stuart Mill. Mill skilde på högre och lägre njutningar och menade att man måste ta hänsyn till kvalitet, inte bara mängd.',
          'Teorin har fördelen att den är konkret och kan räkna in alla berörda. Den har nackdelen att den kan tillåta att en person offras för mångas nytta om siffrorna talar för det.',
          'För att hantera det inför vissa tänkare regler eller rättigheter som står över nyttokalkylen. Då närmar sig teorin pliktetiken.',
        ],
      },
      {
        heading: '3. Pliktetik och dygdetik',
        paragraphs: [
          'Pliktetiken bedömer handlingen i sig, inte dess följder. Immanuel Kants kategoriska imperativ säger att man bara ska handla efter sådana regler som man kan vilja att alla följer.',
          'En andra formulering säger att en människa aldrig får behandlas bara som medel utan alltid också som mål i sig. Lögnen är problematisk eftersom den undergräver förtroendet som allt samtal bygger på.',
          'Dygdetiken, med rötter hos Aristoteles, frågar inte vad en handling är utan vilken person den formar. Ärliga, modiga och rättvisa handlingar skapar karaktär och en god människa.',
          'Dygdetiken är stark i frågor om hur man ska leva och för att beskriva yrkesetik. Den är svagare när ett snabbt beslut krävs i en konkret situation.',
        ],
      },
      {
        heading: '4. Religiös etik',
        paragraphs: [
          'Religiös etik grundar moralen i gudomlig vilja, heliga texter eller en uppfattning om vad människan är skapad till.',
          'Inom judendomen står lagen, halacha, i centrum och tolkas i rättslig tradition. Inom islam bygger sharia på Koranen och hadith, och tolkningen skiljer sig mellan skolor.',
          'Kristen etik rymmer både naturrätt och betoning på nåd och nästankärlek, medan buddhistisk etik ofta grundas i ett gyllene medelvägsideal och i tanken på icke-skada.',
          'Religiösa traditioner är inte enhetliga i etiska frågor. Inom varje religion finns förespråkare för olika ståndpunkter i exempelvis abort- och dödshjälpsdebatten.',
          'Bland svenska samfundornas ställningstaganden finns skillnader i synen på exempelvis villkorslös kärlek och människovärde, vilket gör samverkan mellan religion och politik angelägen.',
        ],
      },
      {
        heading: '5. Att analysera ett dilemma',
        paragraphs: [
          'En etisk analys börjar med att dilemmat beskrivs konkret: vilka är berörda, vilka handlingsalternativ finns och vad står på spel?',
          'Därefter belyses alternativen med minst två teorier. Det visar att frågan kan besvaras på olika grund och att svaret beror på vad man väger tyngst.',
          'Sedan prövas invändningar mot den slutsats man kommit fram till. Finns det en orimlig konsekvens eller ett offer som teorin inte ser?',
          'Till sist motiveras en ståndpunkt. Kravet är inte att vara unik utan att argumenten håller och att motargumenten bemöts.',
        ],
      },
    ],
    model: {
      title: 'Modell: etisk analys',
      formula: 'dilemma + berörda + alternativ + teori + invändning ⇒ motiverad ståndpunkt',
      symbols: [
        { symbol: 'konsekvensetik', meaning: 'bedömer handlingen efter följderna' },
        { symbol: 'pliktetik', meaning: 'bedömer handlingen efter regeln bakom den' },
        { symbol: 'dygdetik', meaning: 'bedömer handlingen efter den karaktär den formar' },
      ],
      note: 'Teorierna är verktyg, inte facit. Ett gott svar använder fler än en och redovisar varför en väger tyngre i det aktuella fallet.',
    },
    process: {
      title: 'Skriv en etisk analys',
      steps: [
        { label: '1. Bestäm fallet', text: 'Avgränsa situationen och ange vem som är berörd och på vilket sätt.' },
        { label: '2. Ställ upp alternativen', text: 'Vilka handlingsvägar finns, inklusive att inte handla?' },
        { label: '3. Tillämpa teorierna', text: 'Vad skulle konsekvensetiken respektive pliktetiken säga?' },
        { label: '4. Pröva invändningar', text: 'Vilken är den starkaste invändningen mot den ståndpunkt du lutar mot?' },
        { label: '5. Dra slutsats', text: 'Motivera valet, ange osäkerhet och säg vilket antagande slutsatsen vilar på.' },
      ],
      note: 'En analys som bara räknar följder missar rättigheter. En som bara följer regler missar konsekvenser. Ett gott svar väger båda.',
    },
    example: {
      title: 'Genomfört exempel: lögnen som skyddar',
      steps: [
        { label: '1. Fallet', text: 'En vän frågar vad du tycker om en text hen skrivit. Du tycker att den är svag.' },
        { label: '2. Konsekvensetik', text: 'En vit lögn skyddar känslan men hindrar förbättring. På sikt ger ärlig men varsam kritik bättre resultat.' },
        { label: '3. Pliktetik', text: 'Lögnen kan inte göras till allmän regel, eftersom förtroendet mellan människor då urholkas.' },
        { label: '4. Dygdetik', text: 'Den ärliga och vänliga människan säger sanningen på ett sätt som gör den möjlig att ta emot.' },
        { label: '5. Slutsats', text: 'Tre teorier pekar mot samma sak men av olika skäl. Argumentet blir starkare av att skälen redovisas.' },
      ],
    },
    misconceptions: [
      { myth: 'Etik handlar om vad man tycker.', correction: 'Etik är argumentation. En ståndpunkt måste motiveras och tåla prövning mot invändningar.' },
      { myth: 'Konsekvensetik betyder att ändamålet helgar medlen.', correction: 'Det är en vanlig invändning mot teorin, inte dess definition. Följderna ska beräknas för alla berörda, även den som offras.' },
      { myth: 'Pliktetik innebär att följa lagen.', correction: 'Pliktetiken grundas i förnuftet och i kravet att handlingen ska kunna bli allmän regel, inte i vad lagen råkar säga.' },
      { myth: 'Religiös etik ger ett enda svar per fråga.', correction: 'Inom varje tradition finns olika tolkningar och förespråkare för skilda ståndpunkter.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan etik och moral.',
      'Kunna redogöra för konsekvensetik, pliktetik och dygdetik.',
      'Kunna tillämpa Kants kategoriska imperativ på ett konkret fall.',
      'Kunna beskriva hur religiösa traditioner motiverar etiska ståndpunkter.',
      'Kunna analysera ett dilemma med minst två teorier.',
      'Kunna bemöta en invändning mot en egen slutsats.',
    ],
    inquiry: 'Analysera ett etiskt dilemma från nyheterna med två teorier och redovisa vilken slutsats du kommer fram till och varför.',
    assessment:
      'Du visar att du kan området när du kan analysera ett dilemma med flera teorier, pröva invändningar och motivera en egen slutsats.',
  },

  'religion-i-samhallet': {
    title: 'Religion i samhället och politiken',
    summary:
      'Kapitlet behandlar religionsfrihet, förhållandet mellan religion och stat, religionens roll i offentligheten och religionens betydelse i konflikter och fredsarbete.',
    concepts: ['religionsfrihet', 'sekularism', 'statskyrka', 'civil religion', 'radikalisering'],
    intro: [
      'Sverige blev ett sekulariserat samhälle genom en lång politisk process. Samtidigt skyddas religionen av grundlagen och är närvarande i offentliga samtal.',
      'Kapitlet undersöker hur religion och samhälle samverkar: genom lag, genom organisationer och genom konflikter som både kan förstärkas och dämpas av religion.',
    ],
    parts: [
      {
        heading: '1. Religionsfrihet',
        paragraphs: [
          'Religionsfriheten i regeringsformen ger alla rätt att utöva sin religion ensam eller tillsammans med andra. Den omfattar också rätten att inte tillhöra någon religion.',
          'I Europakonventionen finns religionsfriheten som en grundläggande rättighet. Den får inskränkas bara genom lag och bara av särskilda skäl, som att skydda andras rättigheter.',
          'Religionsfriheten har två sidor: en positiv frihet att utöva sin tro, och en negativ frihet att slippa påtvingad religion eller delta i religiösa handlingar mot sin vilja.',
          'Gränserna är omdebatterade. Frågan om exempelvis religiösa symboler i skolan eller i yrkeslivet är en avvägning mellan religionsfrihet, likabehandling och andra intressen.',
        ],
      },
      {
        heading: '2. Religion och stat',
        paragraphs: [
          'Statskyrkosystemet upphörde år 2000, då Svenska kyrkan skildes från staten. Sverige har sedan dess ingen statskyrka, men staten reglerar fortfarande samfund genom trossamfundslagen.',
          'Sverige beskrivs ibland som ett avtalat sekulärt samhälle: staten är neutral i trosfrågor men samarbetar med samfunden i praktiska frågor, som begravningsverksamhet och statsbidrag.',
          'Skillnaden mellan sekularism och sekularisering är viktig. Sekularisering är en samhällsprocess, sekularism är en politisk princip om att staten ska vara neutral i religion.',
          'I länder med statskyrka eller med religionsbaserad lagstiftning ser förhållandet annorlunda ut. Där kan religionens inflytande över lagstiftning vara betydande.',
        ],
      },
      {
        heading: '3. Religion i offentligheten',
        paragraphs: [
          'Religiösa samfund driver förskolor, skolor, sjukvård och socialt arbete. Det gör religionen synlig i välfärden, även i ett sekulariserat samhälle.',
          'Begreppet civil religion beskriver hur ett samhälle kan ha gemensamma riter och symboler utan att de är knutna till en viss religion, till exempel nationaldagen och minneshögtider.',
          'Medierna rapporterar ofta om religion när den skapar konflikt. Det ger en bild av religion som problem, medan vardaglig religiositet sällan blir nyhet.',
          'Forskning om religion i offentligheten studerar därför både konflikter och det som fungerar: församlingars sociala arbete, integration och lokalt fredsarbete.',
        ],
      },
      {
        heading: '4. Religion i konflikt och fred',
        paragraphs: [
          'Religion kan användas för att mobilisera till våld, men konflikter som beskrivs som religiösa handlar ofta också om makt, resurser, territorium och historia.',
          'Att kalla en konflikt religiös kan vara en förenkling som döljer de ekonomiska och politiska orsakerna. Samtidigt spelar religiösa ledare och nätverk en reell roll i många konflikter.',
          'Religiösa aktörer deltar också i fredsarbete, försoning och humanitärt arbete. Sydafrikas sannings- och försoningskommission och lokala fredskommittéer är exempel.',
          'Radikalisering är ett begrepp för en process där en person successivt accepterar våld som medel för ett ideologiskt eller religiöst mål. Processen är social och politisk, inte en egenskap hos en religion.',
        ],
      },
    ],
    model: {
      title: 'Modell: religionsfrihetens avvägning',
      formula: 'rätt att utöva tro + rätt att slippa ⇒ lagstadgade gränser vid konflikt',
      symbols: [
        { symbol: 'positiv frihet', meaning: 'rätten att utöva sin religion' },
        { symbol: 'negativ frihet', meaning: 'rätten att inte delta i religion mot sin vilja' },
        { symbol: 'inskränkning', meaning: 'begränsning som kräver lagstöd och godtagbart syfte' },
      ],
      note: 'Religionsfriheten skyddas av både regeringsformen och Europakonventionen. Avvägningar ska göras i det enskilda fallet.',
    },
    process: {
      title: 'Analysera en religionspolitisk fråga',
      steps: [
        { label: '1. Beskriv rättigheten', text: 'Vilken rättighet står på spel och vem bär den?' },
        { label: '2. Identifiera motintresset', text: 'Vilken annan rättighet eller vilket samhällsintresse kolliderar?' },
        { label: '3. Pröva proportionalitet', text: 'Är ingreppet lämpligt, nödvändigt och rimligt i förhållande till syftet?' },
        { label: '4. Se på praxis', text: 'Vad säger lag, domstolar och tidigare avgöranden?' },
        { label: '5. Resonera', text: 'Motivera en lösning och redovisa vilken avvägning den bygger på.' },
      ],
      note: 'En avvägning ska inte avgöras av vad majoriteten tycker i en enskild fråga. Minoritetens rättigheter är själva poängen med grundlagsskyddet.',
    },
    example: {
      title: 'Genomfört exempel: slöja i arbetslivet',
      steps: [
        { label: '1. Rättigheten', text: 'Personen åberopar religionsfrihet och rätt att uttrycka sin identitet.' },
        { label: '2. Motintresset', text: 'Arbetsgivaren åberopar krav på likabehandling, säkerhet eller neutral klädsel.' },
        { label: '3. Prövning', text: 'Är förbudet nödvändigt för verksamheten, eller finns ett mindre ingripande alternativ?' },
        { label: '4. Praxis', text: 'EU-domstolen har godtagit förbud som gäller alla synliga religiösa och politiska symboler, men inte särregler mot en religion.' },
        { label: '5. Slutsats', text: 'Ett neutralt förbud kan vara tillåtet, ett riktat förbud mot en religion är det normalt inte.' },
      ],
    },
    misconceptions: [
      { myth: 'Religionsfrihet betyder att religionen står över lagen.', correction: 'Religionsfriheten är en grundlagsskyddad rättighet men får begränsas genom lag för att skydda andra rättigheter.' },
      { myth: 'Sverige har en statskyrka.', correction: 'Statskyrkosystemet upphörde år 2000. Staten är neutral i trosfrågor men reglerar samfund genom lag.' },
      { myth: 'Religiösa konflikter orsakas enbart av religion.', correction: 'Ekonomi, makt, territorium och historia spelar oftast in. Religion kan förstärka men sällan ensam förklara konflikten.' },
      { myth: 'Sekularisering och sekularism är samma sak.', correction: 'Sekularisering är en samhällsprocess där religionens inflytande minskar; sekularism är en politisk princip om statlig neutralitet.' },
    ],
    exam: [
      'Kunna redogöra för religionsfrihetens innehåll och gränser.',
      'Kunna förklara skillnaden mellan sekularisering och sekularism.',
      'Kunna beskriva förhållandet mellan staten och trossamfunden i Sverige.',
      'Kunna analysera en avvägning mellan religionsfrihet och andra intressen.',
      'Kunna diskutera religionens roll i konflikt och fredsarbete.',
      'Kunna förklara vad radikalisering innebär som process.',
    ],
    inquiry: 'Välj ett rättsfall eller en debattartikel om religionsfrihet och analysera avvägningen mellan rättigheter.',
    assessment:
      'Du visar att du kan området när du kan analysera en religionspolitisk fråga som en avvägning mellan rättigheter och motivera slutsatsen med lag och praxis.',
  },

  'religioner-i-forandring': {
    title: 'Religioner i förändring',
    summary:
      'Kapitlet behandlar tolkning och reform, förhållandet mellan religion och vetenskap, fundamentalism samt hur digitalisering och migration förändrar religiösa praktiker.',
    concepts: ['tolkning', 'reform', 'fundamentalism', 'kontextualisering', 'andlighet utanför samfund'],
    intro: [
      'Religioner har förändrats sedan de uppstod och förändras fortfarande. Skillnaden mellan en ursprunglig lära och en nutida praktik är därför inte ett tecken på förfall utan en del av traditionens liv.',
      'Kapitlet undersöker vad som driver förändring, hur tolkning går till och varför nya rörelser uppstår både inom och utanför etablerade samfund.',
    ],
    parts: [
      {
        heading: '1. Tolkning och auktoritet',
        paragraphs: [
          'En helig text behöver tolkas. Vem som har rätt att tolka är en av de viktigaste maktfrågorna i en religion.',
          'Inom islam finns traditioner av självständig tolkning, ijtihad, och av efterföljd av tidigare rättslärda. Balansen mellan dem har skiftat genom historien.',
          'Inom kristendomen bygger katolsk tradition på ett läroämbete, medan protestantiska samfund betonar den enskildes läsning av Bibeln, i praktiken ofta inom en bekännelse.',
          'Tolkning sker alltid i en kontext. Samma text kan läsas bokstavligt, historiskt eller allegoriskt, och valet av läsart får stora konsekvenser för etik och praktik.',
        ],
      },
      {
        heading: '2. Reformation och förnyelse',
        paragraphs: [
          'Reformationen på 1500-talet är det tydligaste exemplet på att en religion delas genom en tolkningskonflikt. Luther ifrågasatte påvens auktoritet och avlatens praktik.',
          'Förnyelserörelser finns i alla religioner. Pingströrelsen växte fram i början av 1900-talet med betoning på personlig erfarenhet av Anden.',
          'Inom hinduismen har reformrörelser under 1800- och 1900-talet velat rensa bort eller omtolka praktiker, bland annat kastsystemets sociala konsekvenser.',
          'Gemensamt för förnyelserörelser är att de hävdar att de återställer något ursprungligt. Det nya legitimeras genom att beskrivas som det gamla och sanna.',
        ],
      },
      {
        heading: '3. Religion och vetenskap',
        paragraphs: [
          'Förhållandet mellan religion och vetenskap beskrivs ofta som en konflikt, men historiskt har det oftare varit samspel eller samexistens.',
          'Konflikter uppstår när båda gör anspråk på samma fråga, som när skapelseberättelsen ställs mot evolutionsteorin. Det är en konflikt om auktoritet, inte nödvändigtvis om kunskap.',
          'Många troende skiljer på vad religionen säger om mening och vad vetenskapen säger om mekanismer. Andra ser dem som oförenliga.',
          'Bland svenska samfund är evolutionsteorin i allmänhet accepterad. I vissa länder och rörelser är förnekandet av den en politisk fråga, kopplad till skolans innehåll.',
        ],
      },
      {
        heading: '4. Fundamentalism',
        paragraphs: [
          'Fundamentalism är en modern rörelse som uppstår i mötet med moderniteten. Den vill återvända till det man ser som grunden och avvisar tolkningens relativism.',
          'Begreppet kommer från amerikansk protestantism kring 1910, men används i dag om rörelser i flera religioner. Det bör användas med precision och inte som skällsord för allt man ogillar.',
          'Fundamentalistiska rörelser kännetecknas ofta av tydlig gränsdragning mot omvärlden, stark auktoritetstro och en upplevelse av att den egna gruppen är hotad.',
          'Det är viktigt att skilja på konservativ tro och fundamentalism. En konservativ troende kan leva fredligt i ett pluralistiskt samhälle, medan fundamentalismen gör anspråk på att samhället ska inrättas efter den egna läran.',
        ],
      },
      {
        heading: '5. Digitalisering och migration',
        paragraphs: [
          'Digitala medier förändrar hur religion praktiseras. Böner, predikningar och heliga texter finns i appar, och församlingar möts i videomöten.',
          'Strömningstjänster och sociala medier skapar nya religiösa auktoriteter. En influencer kan få större räckvidd än en lokal församlings präst eller imam.',
          'Migration för med sig religioner till nya platser och skapar nya blandningar. Andra generationens troende förhandlar ofta mellan familjens tradition och samhällets normer.',
          'Samtidigt växer andlighet utanför samfunden: meditation, yoga och naturspiritualitet. Det kallas ibland religiositet utan religion och är en av de tydligaste förändringarna i Sverige.',
        ],
      },
    ],
    model: {
      title: 'Modell: vad som driver religiös förändring',
      formula: 'ny kontext + ny fråga + ny auktoritet ⇒ omtolkning av traditionen',
      symbols: [
        { symbol: 'kontext', meaning: 'samhälle, teknik och politiska villkor som religionen verkar i' },
        { symbol: 'auktoritet', meaning: 'vem som har rätt att avgöra hur traditionen ska förstås' },
        { symbol: 'legitimering', meaning: 'hur en förändring beskrivs som trogen det ursprungliga' },
      ],
      note: 'Förändring legitimeras nästan alltid som återställelse eller fördjupning, sällan som brott med traditionen.',
    },
    process: {
      title: 'Analysera en religiös förändring',
      steps: [
        { label: '1. Beskriv förändringen', text: 'Vad har ändrats i praktik, lära eller organisation?' },
        { label: '2. Hitta drivkraften', text: 'Handlar det om teknik, migration, politik eller en inre debatt?' },
        { label: '3. Identifiera aktörerna', text: 'Vem driver förändringen och vem motsätter sig den?' },
        { label: '4. Se på argumenten', text: 'Hur motiveras förändringen utifrån texter och tradition?' },
        { label: '5. Bedöm konsekvenserna', text: 'Vad betyder förändringen för gemenskapen och för enskilda?' },
      ],
      note: 'Undvik att beskriva förändring som antingen förfall eller framsteg. Den är en förhandling om vad traditionen ska betyda.',
    },
    example: {
      title: 'Genomfört exempel: predikan på nätet',
      steps: [
        { label: '1. Förändringen', text: 'En församling sänder gudstjänsten live och samlar fler tittare än besökare i lokalen.' },
        { label: '2. Drivkraften', text: 'Tekniken gör det möjligt, pandemin gjorde det nödvändigt och nya grupper blev nåbara.' },
        { label: '3. Aktörerna', text: 'Församlingsledningen vill nå ut; en del äldre medlemmar saknar gemenskapen i rummet.' },
        { label: '4. Argumenten', text: 'Uppdraget att nå människor väger tyngre än den traditionella formen av samling.' },
        { label: '5. Konsekvensen', text: 'Räckvidden ökar men den fysiska gemenskapen försvagas, vilket kräver nya lösningar.' },
      ],
    },
    misconceptions: [
      { myth: 'Religioner är oföränderliga och följer alltid ursprungliga regler.', correction: 'De omtolkas ständigt. Skillnaden mellan ursprung och nutid är en del av traditionens liv, inte ett brott mot den.' },
      { myth: 'Fundamentalism är detsamma som att vara troende på ett traditionellt sätt.', correction: 'Fundamentalism är en modern, gränsdragande rörelse som gör anspråk på att omforma samhället efter sin egen lära.' },
      { myth: 'Religion och vetenskap är alltid i konflikt.', correction: 'Konflikten gäller frågor där båda gör anspråk på samma område. I många frågor samexisterar de utan problem.' },
      { myth: 'Andlighet utanför samfunden är inte riktig religion.', correction: 'Den är en växande form av religiositet och studeras som sådan, även när den saknar gemenskap och lära.' },
    ],
    exam: [
      'Kunna förklara varför heliga texter behöver tolkas.',
      'Kunna redogöra för vad som drev fram reformationen.',
      'Kunna diskutera förhållandet mellan religion och vetenskap i olika samfund.',
      'Kunna förklara vad fundamentalism är och skilja den från konservativ tro.',
      'Kunna analysera hur digitala medier förändrar religiös praktik.',
      'Kunna beskriva andlighet utanför etablerade samfund.',
    ],
    inquiry: 'Undersök en religiös församlings närvaro i sociala medier och analysera vad den förändrar i praktik och auktoritet.',
    assessment:
      'Du visar att du kan området när du kan analysera en förändring i religionens praktik och förklara vad som driver den och vad den får för konsekvenser.',
  },

  'att-studera-religion': {
    title: 'Att studera religion',
    summary:
      'Kapitlet behandlar religionsvetenskapens arbetssätt, källor, begrepp och hur man granskar påståenden om religion utan att bygga på stereotyper.',
    concepts: ['religionsvetenskap', 'källa', 'stereotyp', 'urval', 'intersektionalitet'],
    intro: [
      'Religionskunskap i skolan är ett vetenskapligt ämne, inte ett trosämne. Det betyder att alla religioner studeras på samma villkor med samma krav på källor.',
      'Kapitlet ger redskap för att undersöka religion självständigt och för att granska de bilder av religion som cirkulerar i medier och samtal.',
    ],
    parts: [
      {
        heading: '1. Religionsvetenskapens frågor',
        paragraphs: [
          'Religionsvetenskap studerar religion som ett mänskligt fenomen med historiska, sociologiska, psykologiska och filosofiska metoder. Den tar inte ställning i trosfrågor.',
          'Ämnet skiljer på deskriptiva frågor, hur religionen ser ut, och normativa frågor, hur den borde vara. Den första besvaras av forskning, den andra av argumentation.',
          'Att studera en religion utifrån innebär inte att göra våld på troendes erfarenheter. En god beskrivning måste stämma med hur utövarna själva beskriver sin praktik.',
          'Fältstudier, intervjuer, textanalys och historiska källor används sida vid sida. Vilken metod som väljs beror på frågan, inte på religionen.',
        ],
      },
      {
        heading: '2. Källor och källkritik',
        paragraphs: [
          'En källa om religion kan vara en helig text, en troendes berättelse, en myndighetsrapport eller en nyhetsartikel. Varje slag har sina egna begränsningar.',
          'En helig text säger vad traditionen menar att Gud eller det heliga vill, men inte nödvändigtvis vad alla troende gör i praktiken. Skillnaden mellan ideal och praktik måste hållas isär.',
          'En intervju ger en persons perspektiv. Den kan inte användas för att uttala sig om hela religionen, och urvalet av intervjupersoner påverkar resultatet.',
          'Nyhetsartiklar om religion bygger ofta på konflikter och kan förstärka stereotyper. Källkritik handlar här om att fråga vem som kommit till tals och vem som saknas.',
        ],
      },
      {
        heading: '3. Stereotyper och generaliseringar',
        paragraphs: [
          'En stereotyp är en förenklad och fast bild av en grupp. Den kan vara positivt menad och ändå skadlig, eftersom den tar ifrån människor deras individuella skillnader.',
          'Generaliseringar är nödvändiga i all kunskap: vi kan inte beskriva varje enskild muslim. Problemet uppstår när generaliseringen presenteras som en sanning om alla.',
          'Att skriva "muslimer anser" om en omtvistad fråga är ett exempel på en ogiltig generalisering. Korrekt är att ange vilka grupper som står bakom vilken ståndpunkt.',
          'Ett intersektionellt perspektiv visar att religion samverkar med kön, klass, etnicitet och ålder. Samma religion kan innebära mycket olika villkor för olika personer.',
        ],
      },
      {
        heading: '4. Att genomföra en undersökning',
        paragraphs: [
          'Börja med en fråga som är möjlig att besvara och som inte redan har ett förutbestämt svar i formuleringen. Undvik frågor som förutsätter att en religion är våldsam eller fredlig.',
          'Välj material som kan belysa frågan från flera håll: en religiös textsamling, en församlings egen beskrivning och en forskningsöversikt.',
          'Redovisa urval och avgränsning. Läsaren ska veta vilka källor som använts, varför just de valts och vad som inte undersökts.',
          'Avsluta med en slutsats som svarar på frågan och som skiljer på vad källorna visar, vad du tolkar och vad som är din egen värdering.',
        ],
      },
    ],
    model: {
      title: 'Modell: från fråga till slutsats',
      formula: 'fråga + urval av källor + analys + redovisad osäkerhet ⇒ hållbar slutsats',
      symbols: [
        { symbol: 'deskriptiv', meaning: 'fråga om hur något är beskaffat' },
        { symbol: 'normativ', meaning: 'fråga om hur något bör vara' },
        { symbol: 'intersektionalitet', meaning: 'samverkan mellan religion och andra identitetskategorier' },
      ],
      note: 'En undersökning om religion ska kunna genomföras av någon med en annan tro. Metoden är gemensam, slutsatsen prövas av andra.',
    },
    process: {
      title: 'Granska ett påstående om religion',
      steps: [
        { label: '1. Skriv om påståendet', text: 'Precisera vad som hävdas och om det gäller alla, många eller några.' },
        { label: '2. Sök ursprunget', text: 'Var kommer påståendet ifrån och vem citeras?' },
        { label: '3. Jämför med forskning', text: 'Vad säger forskningsöversikter och troendes egna beskrivningar?' },
        { label: '4. Pröva generaliseringen', text: 'Finns motexempel som visar att påståendet inte gäller alla?' },
        { label: '5. Formulera om', text: 'Skriv en mer träffsäker version av påståendet som stämmer med källorna.' },
      ],
      note: 'Ett påstående kan vara sant om en grupp och falskt om en annan. Precision är inte en detalj utan själva kunskapen.',
    },
    example: {
      title: 'Genomfört exempel: ett påstående i en debattartikel',
      steps: [
        { label: '1. Påståendet', text: '"Religiösa församlingar motarbetar jämställdhet."' },
        { label: '2. Ursprunget', text: 'Artikeln citerar en debattör och två enskilda uttalanden från ett samfund.' },
        { label: '3. Forskningen', text: 'Studier visar stora skillnader mellan samfund och att många bedriver jämställdhetsarbete internt.' },
        { label: '4. Generaliseringen', text: 'Två uttalanden kan inte bära ett påstående om alla religiösa församlingar.' },
        { label: '5. Omskrivning', text: '"Vissa religiösa ledare har uttalat sig mot jämställdhetskrav, medan andra samfund driver frågan aktivt."' },
      ],
    },
    misconceptions: [
      { myth: 'Religionskunskap handlar om att tro på det man läser om.', correction: 'Ämnet är deskriptivt och vetenskapligt. Man studerar religioner utan att behöva tillhöra dem.' },
      { myth: 'En helig text säger direkt vad alla troende gör.', correction: 'Texten anger ett ideal. Hur den tolkas och tillämpas varierar mellan grupper och personer.' },
      { myth: 'Att generalisera om religion är alltid fel.', correction: 'Generaliseringar är nödvändiga, men de måste vara precisa och redovisa vilka de gäller.' },
      { myth: 'En troende kan inte studera sin egen religion objektivt.', correction: 'Inifrånkunskap är en tillgång, men den kräver samma källkritik och samma redovisning av urval som all annan forskning.' },
    ],
    exam: [
      'Kunna förklara vad religionsvetenskap studerar och med vilka metoder.',
      'Kunna skilja på deskriptiva och normativa frågor.',
      'Kunna källkritiskt granska en nyhetsartikel om religion.',
      'Kunna förklara skillnaden mellan stereotyp och giltig generalisering.',
      'Kunna använda ett intersektionellt perspektiv på religion.',
      'Kunna genomföra en avgränsad undersökning med redovisat urval.',
    ],
    inquiry: 'Granska ett påstående om religion från en debattartikel eller ett inlägg i sociala medier och skriv om det så att det stämmer med källorna.',
    assessment:
      'Du visar att du kan området när du kan genomföra en egen undersökning med relevanta källor och granska andras påståenden utan att ersätta en stereotyp med en annan.',
  },
};

export const religionskunskap1Chapters = Object.entries(religionskunskap1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
