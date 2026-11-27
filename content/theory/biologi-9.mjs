/**
 * Biologi åk 9 – kapitel med färdigskriven teori enligt Lgr22.
 * Samma struktur som åk 4–8: introduktion, tre delområden, begrepp,
 * genomfört exempel, samband, sammanfattning, provpunkter,
 * missuppfattning, undersökning och bedömning.
 */
export const biologi9 = {
  'Nervsystemet och sinnena': {
    figures: ['neuron'],
    intro: [
      'Nervsystemet tar emot information, bearbetar den och skickar signaler till muskler och körtlar. Signaler går som elektriska impulser i nervceller och som kemiska budbärare mellan celler.',
      'I det här kapitlet lär du dig hur en nervimpuls uppstår, hur sinnena omvandlar stimuli och hur reflexer skiljer sig från medvetna rörelser.',
    ],
    parts: [
      {
        heading: 'Neuron och impuls',
        paragraphs: [
          'En nervcell har cellkropp, dendriter och en axon. Impulsen uppstår när laddningsskillnaden över cellmembranet ändras och vandrar längs axonen till nästa cell.',
          'Mellan celler överförs signalen med signalsubstans i en synaps. Där kan signalen förstärkas, hämmas eller påverkas av läkemedel som liknar eller blockerar signalsubstansen.',
          'En nervcell har en cellkropp med dendriter som tar emot signaler och en lång utskott, axonen, som leder signalen vidare. Längst ut sitter axonändarna som för över signalen till nästa cell eller till en muskel.',
          'I vila är cellen negativt laddad inuti jämfört med utsidan, eftersom natrium-kaliumpumpen flyttar joner över membranet. Den skillnaden kallas membranpotential och är förutsättningen för att en impuls ska kunna uppstå.',
          'Myelin isolerar axonen och gör att impulsen hoppar mellan små luckor i höljet. Det går betydligt snabbare än i en axon utan myelin, vilket förklarar varför tjocka nerver leder signaler snabbare än tunna.',
        ],
      },
      {
        heading: 'Sinnen och receptorer',
        paragraphs: [
          'Receptorer omvandlar ett stimulus, som ljus eller tryck, till nervsignaler. Ögat har tappar för färg och stavar för svagt ljus, och hörselorganet omvandlar ljudvågor till signaler.',
          'Sinnena anpassar sig: dofter märks mindre efter en stund, och ljusupplevelser beror på omgivningen. Det visar att perception är en aktiv bearbetning, inte en direkt avbildning.',
          'En receptor är en cell som omvandlar en form av energi till en nervsignal. I ögat omvandlas ljus till signaler, i örat ljudvågor och i huden tryck och temperatur.',
          'Varje receptor är anpassad till ett särskilt stimulus och reagerar bara inom ett begränsat område. Därför kan vi inte se ljud eller höra ljus, trots att båda sorternas energi når kroppen.',
          'Vid långvarig stimulering avtar reaktionen, vilket kallas adaption. Det gör att vi slutar märka klockan på handleden men direkt känner om den flyttas, eftersom förändringen då är ny.',
        ],
      },
      {
        heading: 'Reflexer och styrning',
        paragraphs: [
          'En reflex går via ryggmärgen utan att passera hjärnan, vilket ger snabb reaktion. Medvetna rörelser planeras i hjärnan och kan ta längre tid men anpassas efter situationen.',
          'Nervsystemet delas in i centralt och perifert, där det perifera har en viljestyrd och en autonoma del. Den autonoma delen reglerar hjärta, andning och matsmältning utan medveten kontroll.',
          'En reflex är en snabb och omedveten reaktion som går via ryggmärgen utan att först passera hjärnan. Det kortar svarstiden och skyddar kroppen innan medvetandet hunnit reagera.',
          'Reflexbågen består av receptor, sensorisk nerv, koppling i ryggmärgen, motorisk nerv och muskel. Ju färre kopplingar signalen behöver passera, desto snabbare blir svaret.',
          'Det autonoma nervsystemet styr organ utan att vi bestämmer över det och delas i sympatikus och parasympatikus. Det ena förbereder kroppen för aktivitet, det andra för vila och återhämtning.',
        ],
      },
    ],
    concepts: [
      { term: 'neuron', text: 'Nervcell som tar emot och skickar nervsignaler.' },
      { term: 'synaps', text: 'Koppling mellan två nervceller där signalen överförs kemiskt.' },
      { term: 'receptor', text: 'Cell som omvandlar ett stimulus till en nervsignal.' },
      { term: 'reflex', text: 'Snabb automatisk reaktion som går via ryggmärgen.' },
      { term: 'signalsubstans', text: 'Kemiskt ämne som överför signal mellan nervceller.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en reflex',
      steps: [
        { label: '1. Stimulus', text: 'Du rör vid en varm platta.' },
        { label: '2. Receptor', text: 'Smärtreceptorer i huden aktiveras.' },
        { label: '3. Signalväg', text: 'Impulsen går till ryggmärgen och tillbaka.' },
        { label: '4. Svar', text: 'Muskeln drar undan handen snabbt.' },
        { label: '5. Efteråt', text: 'Hjärnan registrerar smärtan först efter rörelsen.' },
      ],
    },
    connections: [
      'Nervsystemet knyter ihop sinnesintryck med rörelse och beteende och förklarar hur läkemedel och droger påverkar kroppen.',
      'Kapitlet förbereder arbetet med hjärnan, stress och folkhälsa längre fram i åk 9.',
    ],
    summary: [
      'Nervsignaler går som impulser i neuron och överförs kemiskt i synapser. Receptorer omvandlar stimuli till signaler.',
      'Reflexer går via ryggmärgen och är snabbare än medvetna rörelser. Det autonoma nervsystemet styr omedvetna funktioner.',
    ],
    exam: [
      'Kunna beskriva ett neurons delar.',
      'Kunna förklara hur en signal överförs i en synaps.',
      'Kunna förklara vad en receptor gör.',
      'Kunna skilja på reflex och medveten rörelse.',
      'Kunna beskriva det autonoma nervsystemets roll.',
      'Kunna resonera om hur läkemedel kan påverka nervsignaler.',
    ],
    process: {
      title: 'Följ en nervimpuls från sinne till muskel',
      steps: [
        { label: '1. Sinnescellen reagerar', text: 'En receptor i hud, öga eller öra tar emot stimulus och ändrar sin membranpotential. När förändringen blir stor nog bildas en nervimpuls.' },
        { label: '2. Impulsen leds in', text: 'Signalen går längs en sensorisk nerv mot ryggmärgen. Tjocka nerver med myelinhölje leder snabbast, eftersom impulsen hoppar mellan höljets luckor.' },
        { label: '3. Koppling i ryggmärgen', text: 'I ryggmärgen förs signalen över till en motorisk nerv via en synaps. Överföringen sker med signalsubstans, vilket fördröjer impulsen en aning.' },
        { label: '4. Signalen når muskeln', text: 'Den motoriska nerven leder ut till en muskel, där signalsubstansen acetylkolin får muskelfibrerna att dra ihop sig.' },
        { label: '5. Hjärnan informeras', text: 'Samma signal skickas uppåt till hjärnan, som först efter en kort fördröjning blir medveten om det som hänt. Reflexen har då redan skett.' },
        { label: '6. Svaret justeras', text: 'Hjärnan kan dämpa eller förstärka reaktionen och styra vilka muskler som ska arbeta. Med träning blir rörelsen snabbare och mer precis.' },
      ],
      note: 'Impulsen blir inte svagare på vägen, den har samma storlek hela tiden. Det som varierar är frekvensen, alltså hur tätt impulserna kommer, och det är så nervsystemet kodar styrkan i en signal.',
    },
    model: {
      title: 'Modell: aktionspotential över membranet',
      formula: 'vila −70 mV → tröskel −55 mV → topp +30 mV → vila',
      symbols: [
        { symbol: 'membranpotential', meaning: 'skillnaden i laddning mellan insidan och utsidan av nervcellens membran, mäts i mV' },
        { symbol: 'tröskelvärde', meaning: 'den laddning som måste uppnås för att en impuls ska starta' },
        { symbol: 'myelin', meaning: 'fettrikt hölje kring axonen som gör att impulsen leds snabbare' },
        { symbol: 'signalsubstans', meaning: 'ämne som för över signalen över en synaps, till exempel acetylkolin' },
      ],
      note: 'Efter en impuls finns en kort återhämtningsperiod då nerven inte kan skicka en ny signal. Det sätter en övre gräns för hur många impulser per sekund en nervcell klarar.',
    },
    misconceptions: [
      { myth: 'Nerver leder elektricitet som en metalltråd leder elektroner.', correction: 'I nerven rör sig inte elektroner genom cellen. Det är joner som flödar över membranet och ändrar laddningen, vilket är betydligt långsammare än ström i en metall.' },
      { myth: 'En nervimpuls blir svagare ju längre den färdas.', correction: 'Impulsen har samma storlek hela vägen. Däremot kan frekvensen ändras, och det är frekvensen som bär information om hur starkt stimulit är.' },
      { myth: 'Hjärnan kan känna smärta.', correction: 'Hjärnan saknar egna smärtreceptorer. Huvudvärk uppstår i kärl, hinnor och nerver runt hjärnan, inte i hjärnvävnaden själv.' },
      { myth: 'Vi använder bara en tiondel av hjärnan.', correction: 'Hjärnan är aktiv i stort sett hela tiden, men olika områden används för olika uppgifter. Vid en enkel rörelse arbetar många områden samtidigt.' },
    ],

    pitfall: {
      myth: 'Att reflexer styrs av hjärnan och att sinnesintryck är en direkt kopia av verkligheten.',
      correction: 'Reflexer går via ryggmärgen, och perceptionen bearbetas och tolkas av hjärnan.',
    },
    inquiry: 'Mät reaktionstiden vid en fallande linjal och jämför enkel reaktion med reaktion där du måste välja.',
    assessment: 'Du visar att du kan området när du kan förklara nervsignaler, sinnen och reflexer.',
  },

  'Matsmältning och ämnesomsättning': {
    figures: ['matsmaltning'],
    intro: [
      'Maten måste brytas ned till molekyler som kan tas upp i blodet. Matsmältningen sker stegvis med enzymer, och näringsämnena används sedan i cellernas ämnesomsättning.',
      'I det här kapitlet lär du dig följa en måltid genom kroppen och förklara vad som händer med energi och näringsämnen.',
    ],
    parts: [
      {
        heading: 'Matsmältningskanalen',
        paragraphs: [
          'I munnen tuggas maten och blandas med amylas som börjar bryta ned stärkelse. I magsäcken bryts proteiner ned av pepsin i sur miljö, och i tunntarmen fortsätter nedbrytningen med enzymer från bukspottkörteln.',
          'Tunntarmens veck och tarmluddet ger stor yta för upptag. I tjocktarmen tas vatten och salter upp, och resten bildar avföring.',
          'Matsmältningskanalen är en lång sluten väg från mun till ändtarm, där maten bearbetas steg för steg. Varje avsnitt har sin egen miljö och sina egna enzymer, anpassade till det som ska brytas ned där.',
          'Tarmväggen är veckad och täckt av tarmludd, vilket ger en sammanlagd yta på många kvadratmeter. Den stora ytan behövs för att näringen ska hinna tas upp under den tid maten passerar.',
          'Tarmrörelsen styrs av muskler i tarmväggen och påskyndas av fibrer och vätska. Går rörelsen för långsamt blir avföringen hård, går den för snabbt hinner vattnet inte tas tillbaka.',
        ],
      },
      {
        heading: 'Enzymer och näringsämnen',
        paragraphs: [
          'Enzymer är specifika: amylas bryter stärkelse, lipas bryter fett och proteaser bryter protein. De påverkas av temperatur och pH och kan denatureras vid för höga värden.',
          'Kolhydrater ger snabb energi, fetter lagrar energi och proteiner bygger upp kroppens strukturer. Vitaminer och mineraler behövs i små mängder men är avgörande för många reaktioner.',
          'Kolhydrater delas till glukos, proteiner till aminosyror och fett till fettsyror och glycerol. Först som dessa små byggstenar kan näringen tas upp genom tarmväggen och användas i cellerna.',
          'Varje enzym är specifikt och passar bara sitt eget substrat. Laktas bryter laktos men inte stärkelse, och den som saknar laktas får besvär när mjölksockret passerar vidare till tarmbakterierna.',
          'Proteiner bryts ned i flera steg: först i magsäcken och sedan i tunntarmen, där peptidaser delar korta kedjor i enskilda aminosyror. Kroppen kan sedan bygga nya proteiner av dessa byggstenar.',
        ],
      },
      {
        heading: 'Ämnesomsättning och blodsocker',
        paragraphs: [
          'I cellerna bryts glukos ned i cellandningen och ger ATP. Insulin sänker blodsockret genom att öka cellernas upptag, medan glukagon höjer det genom att frigöra glukos från levern.',
          'Vid diabetes fungerar inte regleringen, vilket ger högt blodsocker och risk för skador på kärl, njurar och nerver. Kost, motion och medicin används för att hålla nivåerna stabila.',
          'Ämnesomsättningen är summan av alla kemiska reaktioner i kroppen, både de som bygger upp och de som bryter ned. Viloomstättningen står för största delen av energiförbrukningen och påverkas av muskelmassa och ålder.',
          'Blodsockret regleras av insulin och glukagon, som verkar åt varsitt håll. Insulin får cellerna att ta upp glukos och levern att lagra det, medan glukagon frigör glukos när halten sjunker.',
          'Vid diabetes typ 1 bildar kroppen inte tillräckligt med insulin, medan typ 2 innebär att cellerna svarar sämre på hormonet. Båda leder till högt blodsocker, men av olika orsaker och med delvis olika behandling.',
        ],
      },
    ],
    concepts: [
      { term: 'enzym', text: 'Protein som påskyndar en kemisk reaktion utan att förbrukas.' },
      { term: 'tarmludd', text: 'Små utskott i tunntarmen som ökar ytan för upptag.' },
      { term: 'insulin', text: 'Hormon som sänker blodsockret genom att öka cellernas glukosupptag.' },
      { term: 'ämnesomsättning', text: 'Alla kemiska reaktioner som sker i kroppens celler.' },
      { term: 'denaturering', text: 'När ett protein förlorar sin form och funktion, till exempel vid hög temperatur.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en smörgås',
      steps: [
        { label: '1. Munnen', text: 'Amylas börjar bryta stärkelse till sockerarter.' },
        { label: '2. Magsäcken', text: 'Proteiner bryts ned i sur miljö.' },
        { label: '3. Tunntarmen', text: 'Enzymer från bukspottkörteln bryter fett, protein och kolhydrater.' },
        { label: '4. Upptag', text: 'Näringsämnen tas upp över tarmluddet till blodet.' },
        { label: '5. Cellerna', text: 'Glukos används i cellandningen och energi lagras vid behov.' },
      ],
    },
    connections: [
      'Matsmältning knyter ihop kemi och biologi och förklarar hur kost, hälsa och sjukdomar hänger samman.',
      'Kapitlet förbereder arbetet med livsstil, folkhälsa och näringsrekommendationer.',
    ],
    summary: [
      'Matsmältningen bryter ned näringsämnen stegvis med specifika enzymer, och upptaget sker i tunntarmen.',
      'Glukos används i cellandningen, och insulin samt glukagon reglerar blodsockret. Vid diabetes rubbas regleringen.',
    ],
    exam: [
      'Kunna beskriva matsmältningens huvudsteg.',
      'Kunna ge exempel på tre matsmältningsenzymer.',
      'Kunna förklara varför tunntarmen har stor yta.',
      'Kunna förklara hur blodsockret regleras.',
      'Kunna förklara vad som händer vid diabetes.',
      'Kunna resonera om kosten betydelse för hälsan.',
    ],
    process: {
      title: 'Följ en måltid genom matsmältningen',
      steps: [
        { label: '1. Tuggning och saliv', text: 'Tänderna delar maten mekaniskt medan saliven blandar in amylas, som börjar bryta ned stärkelse. Ju finare maten delas, desto större yta får enzymerna arbeta på.' },
        { label: '2. Magsäcken', text: 'Magsäcken blandar maten med saltsyra och pepsin, som bryter ned proteiner. Den sura miljön dödar också många bakterier som följt med maten.' },
        { label: '3. Tunntarmen', text: 'I tunntarmen blandas maten med galla från levern och enzymer från bukspottkörteln. Gallan delar fett i små droppar så att lipaset kommer åt att bryta ned det.' },
        { label: '4. Upptag', text: 'Näringsämnena tas upp genom tarmväggens fingerlika tarmludds villi och förs vidare med blodet. Tarmludden ger en mycket stor yta på liten plats.' },
        { label: '5. Tjocktarmen', text: 'I tjocktarmen tas vatten och salter tillbaka till blodet, och resten blir avföring. Bakterier i tarmen hjälper till att bryta ned fibrer som kroppens egna enzymer inte klarar.' },
        { label: '6. Transport till cellerna', text: 'Glukos och aminosyror förs med blodet till levern och vidare till cellerna, medan fett transporteras via lymfan. Först inne i cellen kan näringen användas som energi eller byggmaterial.' },
      ],
      note: 'Magsäcken tar upp mycket lite näring. Dess uppgift är att blanda, döda bakterier och påbörja proteinnedbrytningen, medan själva upptaget sker i tunntarmen.',
    },
    model: {
      title: 'Modell: nedbrytning av näringsämnen',
      formula: 'stärkelse → maltos → glukos (amylas, maltas)',
      symbols: [
        { symbol: 'amylas', meaning: 'enzym i saliv och bukspott som delar stärkelse i mindre sockerarter' },
        { symbol: 'pepsin', meaning: 'enzym i magsäcken som bryter ned proteiner till kortare kedjor' },
        { symbol: 'galla', meaning: 'ämne från levern som delar fett i små droppar, men inte bryter ned det kemiskt' },
        { symbol: 'villi', meaning: 'fingerlika utskott i tunntarmen som ökar ytan för upptag av näring' },
      ],
      note: 'Enzymerna verkar vid olika pH: pepsin trivs i sur miljö i magsäcken, medan enzymerna i tunntarmen behöver en svagt basisk miljö som gallan och bukspottet bidrar till.',
    },
    misconceptions: [
      { myth: 'Maten smälts i magsäcken och näringen tas upp där.', correction: 'Magsäcken blandar och påbörjar nedbrytningen, men nästan allt upptag sker i tunntarmen. Där finns både enzymerna och den stora ytan som behövs.' },
      { myth: 'Galla bryter ned fett.', correction: 'Galla delar bara fettet i mindre droppar, vilket kallas emulgering. Själva nedbrytningen görs av enzymet lipas.' },
      { myth: 'Fibrer är onödiga eftersom kroppen inte kan bryta ned dem.', correction: 'Fibrer ger tarmbakterierna föda, håller tarmrörelsen igång och dämpar blodsockerstegringen. De behövs även om kroppen inte kan smälta dem.' },
      { myth: 'All näring går direkt ut i blodet från tarmen utan att passera levern.', correction: 'Vattenlöslig näring går via portådern till levern, som reglerar hur mycket som släpps vidare. Fett tar en annan väg via lymfan.' },
    ],

    pitfall: {
      myth: 'Att maten bryts ned först i magsäcken och att fetter inte behöver enzymer.',
      correction: 'Nedbrytningen börjar redan i munnen, och fetter bryts av lipas i tunntarmen.',
    },
    inquiry: 'Undersök amylasens verkan på stärkelse vid olika temperaturer och förklara resultatet med enzymers egenskaper.',
    assessment: 'Du visar att du kan området när du kan förklara matsmältning och ämnesomsättning.',
  },

  'Njurar, vätskebalans och temperaturreglering': {
    figures: ['njure-balans'],
    intro: [
      'Kroppen måste hålla vatten, salter och temperatur inom snäva gränser. Njurarna reglerar vätska och avfall, och huden samt blodcirkulationen hjälper till att styra temperaturen.',
      'I det här kapitlet lär du dig hur homeostas upprätthålls med återkoppling och vad som händer när regleringen sviker.',
    ],
    parts: [
      {
        heading: 'Njurarnas arbete',
        paragraphs: [
          'Njurarna filtrerar blodet i nefroner, där vatten och små molekyler passerar ut medan blodceller och proteiner stannar. Nyttiga ämnen tas tillbaka i ett senare steg.',
          'Urinen innehåller restprodukten urea från proteinomsättningen. Njurarna reglerar också saltbalans och blodtryck, vilket gör dem viktiga för hela kroppens vätskebalans.',
          'Njurarna ligger bakom bukhinnan på ömse sidor om ryggraden och får ungefär en femtedel av hjärtats minutvolym. Det gör dem till ett av kroppens mest blodgenomströmda organ.',
          'Filtreringen bygger på tryck: blodet pressas genom kapillärerna i glomerulus och vätska tränger ut i nefronets rör. Trycket upprätthålls av hjärtat och av att kärlen före och efter kapillärerna reglerar sitt motstånd.',
          'Förutom att rensa blodet bildar njurarna hormonet erytropoetin, som stimulerar bildningen av röda blodkroppar. Därför ger långvarig njursjukdom ofta även blodbrist.',
        ],
      },
      {
        heading: 'Vätskebalans och hormoner',
        paragraphs: [
          'Vid vätskebrist frisätts hormon som gör att njurarna sparar vatten och urinen blir mer koncentrerad. Vid överskott av vatten blir urinen mer utspädd.',
          'Alkohol hämmar hormonet och ökar urinmängden, vilket kan ge vätskebrist. Därför påverkar dryckesvanor både vätskebalansen och njurarnas belastning.',
          'Kroppens vatten finns både inuti cellerna och i vätskan mellan dem, och halten salter avgör hur vattnet fördelas. Ändras saltbalansen flyttas vatten mellan celler och omgivning, vilket påverkar cellernas form.',
          'Törstkänslan styrs från hypotalamus när blodet blir för koncentrerat, och den kommer ofta efter att njurarna redan börjat spara vatten. Därför är törst en sen signal snarare än en tidig varning.',
          'Störs vätskebalansen kraftigt påverkas blodtrycket och hjärtats arbete. Både uttorkning och överdriven vätsketillförsel kan bli farlig, vilket visar hur snävt kroppen reglerar sin volym.',
        ],
      },
      {
        heading: 'Temperaturreglering',
        paragraphs: [
          'Vid värme vidgas blodkärlen i huden och svettning kyler genom avdunstning. Vid kyla drar kärlen samman, och muskelskakningar bildar värme.',
          'Feber höjer kroppens börvärde och är en del av immunförsvaret, men mycket hög feber är farlig. Hetta och hypotermi uppstår när regleringen inte räcker till.',
          'Kroppen producerar värme hela tiden genom ämnesomsättningen, och värmen avges genom hud, andning och urin. Vid balans är avgiven och producerad värme lika stor, vilket ger en stabil kärntemperatur kring 37 grader.',
          'När temperaturen stiger vidgas hudens blodkärl och svettningen ökar, eftersom avdunstning kräver energi och därför kyler huden. Vid kyla dras kärlen ihop i stället och musklerna börjar huttra för att bilda värme.',
          'Förmågan att reglera temperaturen varierar med ålder och hälsa och är svagare hos små barn och äldre. Därför behöver de extra skydd vid både stark värme och stark kyla.',
        ],
      },
    ],
    concepts: [
      { term: 'homeostas', text: 'Kroppens förmåga att hålla inre miljö stabil.' },
      { term: 'nefron', text: 'Njurarnas funktionella enhet där filtrering sker.' },
      { term: 'urea', text: 'Restprodukt från proteinomsättningen som lämnar kroppen via urinen.' },
      { term: 'återkoppling', text: 'När en förändring utlöser en reglering som motverkar förändringen.' },
      { term: 'avdunstning', text: 'När vätska övergår till gas och transporterar bort värme.' },
    ],
    example: {
      title: 'Genomfört exempel: följ temperaturregleringen',
      steps: [
        { label: '1. Kroppen blir varm', text: 'Temperaturen stiger vid arbete i solen.' },
        { label: '2. Kärl vidgas', text: 'Mer blod når huden och värme avges.' },
        { label: '3. Svettning', text: 'Svett avdunstar och kyler huden.' },
        { label: '4. Vätskebehov', text: 'Njurarna sparar vatten och törsten ökar.' },
        { label: '5. Slutsats', text: 'Flera system samverkar för att återställa balansen.' },
      ],
    },
    connections: [
      'Homeostas knyter ihop njurar, cirkulation och hormoner och förklarar risker med värme, kyla och vätskebrist.',
      'Kapitlet förbereder arbetet med hälsa, idrott och arbetsmiljö.',
    ],
    summary: [
      'Njurarna filtrerar blodet, reglerar vätska och salter och bildar urin med urea. Hormoner styr hur mycket vatten som sparas.',
      'Temperaturen regleras med blodkärl, svettning och muskelskakningar, och homeostas bygger på återkoppling.',
    ],
    exam: [
      'Kunna förklara vad homeostas är.',
      'Kunna beskriva njurarnas funktion.',
      'Kunna förklara hur vätskebalansen regleras.',
      'Kunna förklara hur kroppen kyls ned.',
      'Kunna förklara varför feber uppstår.',
      'Kunna resonera om risker med vätskebrist.',
    ],
    process: {
      title: 'Följ hur njurarna reglerar vätskebalansen',
      steps: [
        { label: '1. Blodet filtreras', text: 'Blodet strömmar genom njurens miljoner nefron, där trycket pressar ut vatten och små molekyler i glomerulus. Stora proteiner och blodkroppar stannar kvar i blodet.' },
        { label: '2. Det mesta tas tillbaka', text: 'I tubulus tas ungefär 99 procent av vattnet och nästan allt socker och alla aminosyror tillbaka till blodet. Bara restprodukter och överskott blir kvar i röret.' },
        { label: '3. Hormonet ADH styr vattnet', text: 'När kroppen är torr frisätter hypofysen ADH, som gör samlingsröret mer genomsläppligt för vatten. Då tas mer vatten tillbaka och urinen blir koncentrerad.' },
        { label: '4. Aldosteron reglerar salter', text: 'Binjurebarkens aldosteron ökar upptaget av natrium och därmed vatten. Därigenom hålls blodvolymen och blodtrycket uppe när kroppen förlorat vätska.' },
        { label: '5. Urinen lämnar njuren', text: 'Urinen samlas i njurbäckenet och leds via urinledaren till urinblåsan. Mängden och koncentrationen visar om kroppen fått för lite eller för mycket vätska.' },
        { label: '6. Balansen återställs', text: 'När vätskebalansen är återställd sjunker ADH och urinen blir mer utspädd. Regleringen sker alltså genom återkoppling, där resultatet dämpar den signal som startade den.' },
      ],
      note: 'Njurarna arbetar både som filter och som reglerorgan. De rensar blodet från urea och läkemedelsrester, men styr också blodtryck, saltbalans och kroppens pH.',
    },
    model: {
      title: 'Modell: filtration och återupptagning',
      formula: 'filtrerat ≈ 180 liter/dygn → urin ≈ 1,5 liter/dygn',
      symbols: [
        { symbol: 'nefron', meaning: 'njurens minsta fungerande enhet, där filtrering och återupptagning sker' },
        { symbol: 'ADH', meaning: 'hormon som ökar vattnets återupptagning och ger mer koncentrerad urin' },
        { symbol: 'aldosteron', meaning: 'hormon som ökar upptaget av natrium och därmed av vatten' },
        { symbol: 'urea', meaning: 'kvävehaltig restprodukt från proteinomsättningen som lämnar kroppen med urinen' },
      ],
      note: 'Eftersom nästan allt vatten tas tillbaka blir bara omkring en procent av det filtrerade kvar som urin. Därför påverkar en liten förändring i återupptagningen mängden urin kraftigt.',
    },
    misconceptions: [
      { myth: 'Njurarna gör urin av det vi dricker, utan att blodet är inblandat.', correction: 'Urinen bildas ur blodet. Njurarna filtrerar blodplasma och tar tillbaka det kroppen behöver, så urinen speglar blodets innehåll snarare än drycken.' },
      { myth: 'Att dricka mycket vatten är farligt för njurarna.', correction: 'Friska njurar klarar stora mängder vatten genom att göra urinen mer utspädd. Risker uppstår främst vid extrem överkonsumtion under kort tid eller vid njursjukdom.' },
      { myth: 'Vi svettas för att bli av med gifter.', correction: 'Svett består nästan bara av vatten och salter. Det är njurarna och levern som tar hand om restprodukterna, medan svetten framför allt kyler kroppen.' },
      { myth: 'Kroppstemperaturen styrs av huden.', correction: 'Huden är ett viktigt organ för att avge värme, men själva regleringen sker i hypotalamus, som jämför blodets temperatur med ett börvärde.' },
    ],

    pitfall: {
      myth: 'Att njurarna bara bildar urin och att svettning bara handlar om att bli av med salt.',
      correction: 'Njurarna reglerar vätska, salter och blodtryck, och svettning kyler genom avdunstning.',
    },
    inquiry: 'Mät urinmängd eller vätskeförlust vid olika dryckesintag under en dag och resonera om regleringen.',
    assessment: 'Du visar att du kan området när du kan förklara njurfunktion, vätskebalans och temperaturreglering.',
  },

  'Skelett, muskler och rörelse': {
    figures: ['skelett'],
    intro: [
      'Rörelse kräver samspel mellan skelett, muskler och nerver. Skelettet ger stöd och skydd, musklerna drar i benen via senor och lederna bestämmer rörelsens riktning.',
      'I det här kapitlet lär du dig hur en muskel arbetar, varför motmuskler behövs och hur belastning påverkar kroppen.',
    ],
    parts: [
      {
        heading: 'Skelett och leder',
        paragraphs: [
          'Skelettet består av ben som möts i leder. Ledbrosk och ledvätska minskar friktionen, och ligament håller benen på plats medan senor överför kraft från muskler.',
          'Ben är levande vävnad som ständigt byggs om. Belastning stärker benen, medan långvarig inaktivitet gör dem svagare.',
          'Skelettet ger kroppen form och skydd och fungerar som fäste för musklerna. Dessutom bildas blodkroppar i benmärgen, och benen lagrar kalcium och fosfat som kroppen behöver.',
          'I en led möts två benytor som är klädda med brosk och smorda av ledvätska. Brosket dämpar stötar och minskar friktionen, medan ledbanden håller benen på plats.',
          'Olika leder tillåter olika rörelser: gångjärnsleden i fingret böjs bara åt ett håll, medan kullederna i höften och axeln kan rotera. Ledens utformning avgör alltså vilka rörelser som är möjliga.',
        ],
      },
      {
        heading: 'Muskelarbete',
        paragraphs: [
          'En muskel kan bara dra ihop sig, inte skjuta ut sig. Därför arbetar muskler i par, som biceps och triceps, så att leden kan röras åt båda hållen.',
          'Vid sammandragning glider proteinfilament i varandra med hjälp av ATP. Vid hårt arbete kan syretillförseln bli otillräcklig och mjölksyra bildas, vilket ger trötthet.',
          'Muskeln är uppbyggd av buntar av fibrer, och varje fiber innehåller många mindre filament av proteinerna aktin och myosin. Det är dessa filament som glider mot varandra när muskeln kortas.',
          'Antalet aktiverade motoriska enheter avgör kraften: vid en lätt rörelse arbetar få enheter, vid en tung belastning kopplas fler in. Därför kan samma muskel ge allt från en finjusterad rörelse till maximal kraft.',
          'Långvarigt arbete med hög andel av den maximala kraften leder till trötthet, eftersom ATP-bildningen inte hinner med. Med vila återställs energilagren och muskeln kan arbeta igen.',
        ],
      },
      {
        heading: 'Träning och belastning',
        paragraphs: [
          'Regelbunden träning ökar muskelstyrka, benmassa och syreupptagningsförmåga. Variation mellan belastning och återhämtning behövs för att vävnaden ska byggas upp.',
          'Felaktig belastning och ensidigt arbete kan ge skador och värk. Ergonomi och gradvis ökning minskar risken och är viktiga i både idrott och arbetsliv.',
          'Vid konditionsträning ökar hjärtats slagvolym och musklernas förmåga att använda syre. Vid styrketräning blir musklerna starkare och senor och ben tål mer belastning.',
          'Kroppen anpassar sig efter den belastning den utsätts för, men bara om vilan räcker till. Utan återhämtning bryts mer ned än vad som byggs upp, och resultatet blir svagare snarare än starkare.',
          'En vanlig orsak till skador är att belastningen ökar för snabbt i förhållande till vad vävnaderna hunnit anpassa sig till. Gradvis ökning och varierad träning ger bättre förutsättningar att undvika det.',
        ],
      },
    ],
    concepts: [
      { term: 'led', text: 'Mötesplats mellan två ben där rörelse kan ske.' },
      { term: 'sena', text: 'Vävnad som förbinder muskel med ben.' },
      { term: 'motmuskel', text: 'Muskel som gör motsatt rörelse mot en annan muskel.' },
      { term: 'ATP', text: 'Cellens energibärare som behövs för muskelns sammandragning.' },
      { term: 'ergonomi', text: 'Anpassning av arbete och belastning till kroppens förutsättningar.' },
    ],
    example: {
      title: 'Genomfört exempel: analysera en böjning',
      steps: [
        { label: '1. Utgångsläge', text: 'Armen är sträckt.' },
        { label: '2. Muskel aktiveras', text: 'Biceps drar ihop sig och drar i underarmen.' },
        { label: '3. Motmuskel', text: 'Triceps slappnar av och tillåter rörelsen.' },
        { label: '4. Återgång', text: 'Triceps drar ihop sig och armen sträcks.' },
        { label: '5. Slutsats', text: 'Rörelse kräver samspel mellan muskler, leder och nerver.' },
      ],
    },
    connections: [
      'Rörelseapparaten knyter ihop nervsystem, energiomsättning och mekanik och förklarar träning och skador.',
      'Kapitlet förbereder arbetet med hälsa, livsstil och ergonomi.',
    ],
    summary: [
      'Skelettet ger stöd och skydd, och leder med brosk och vätska möjliggör rörelse. Senor överför muskelkraft.',
      'Muskler arbetar i par och kräver ATP. Träning stärker vävnaderna, medan felaktig belastning ger skador.',
    ],
    exam: [
      'Kunna beskriva skelettets funktioner.',
      'Kunna förklara vad som minskar friktion i en led.',
      'Kunna förklara varför muskler arbetar i par.',
      'Kunna förklara vad som krävs för muskelns sammandragning.',
      'Kunna ge exempel på positiv effekt av träning.',
      'Kunna resonera om ergonomi och skaderisk.',
    ],
    process: {
      title: 'Förklara hur en muskel drar ihop sig',
      steps: [
        { label: '1. Signalen kommer', text: 'En motorisk nerv frisätter acetylkolin vid muskelcellens membran. Signalsubstansen öppnar kanaler så att membranets laddning ändras.' },
        { label: '2. Kalcium frigörs', text: 'Laddningsändringen får kalcium att strömma ut ur cellens inre lager. Kalcium är den signal som startar själva sammandragningen.' },
        { label: '3. Filamenten glider', text: 'Kalcium gör att små huvuden på aktinfilamenten kan fästa på myosinfilamenten och dra dem mot varandra. Filamenten glider då in i varandra och cellen blir kortare.' },
        { label: '4. Energi förbrukas', text: 'Varje drag i filamenten kräver ATP, som bildas vid cellandningen. Vid hårt arbete räcker inte syret till och nedbrytningen sker delvis utan syre.' },
        { label: '5. Muskelns kraft förs vidare', text: 'Muskeln sitter fast i skelettet via senor, och när den kortas drar den i benet över en led. Ledens form avgör åt vilket håll rörelsen sker.' },
        { label: '6. Avslappning', text: 'När signalerna upphör pumpas kalcium tillbaka in i cellens lager och filamenten glider isär. Muskeln slappnar av, vilket också kräver energi eftersom kalciumpumpen arbetar aktivt.' },
      ],
      note: 'Muskler kan bara dra ihop sig, aldrig aktivt trycka ut sig. Därför arbetar de i par: en muskel som böjer en led och en annan som sträcker ut den, vilket kallas antagonister.',
    },
    model: {
      title: 'Modell: muskelns kraft och arbete',
      formula: 'kraft = motstånd × hävarm  |  arbete = kraft × sträcka',
      symbols: [
        { symbol: 'sena', meaning: 'stark bindväv som fäster muskeln i benet och för över kraften' },
        { symbol: 'agonist', meaning: 'den muskel som utför rörelsen genom att dra ihop sig' },
        { symbol: 'antagonist', meaning: 'motsatt muskel som sträcker ut leden och därmed gör rörelsen möjlig' },
        { symbol: 'ATP', meaning: 'energimolekyl som driver både sammandragning och avslappning' },
      ],
      note: 'En muskel kan utveckla mer kraft än dess sena tål, och därför skadas senor lättast vid plötslig och ovant belastning. Uppvärmning och gradvis ökning minskar risken.',
    },
    misconceptions: [
      { myth: 'Muskler kan både dra ihop sig och skjuta ut sig.', correction: 'Muskelfibrerna kan bara förkortas. Rörelse åt motsatt håll åstadkoms av en annan muskel, vilket är skälet till att muskler arbetar i par.' },
      { myth: 'Man blir stark av att lyfta tungt en enda gång.', correction: 'Styrka byggs upp genom upprepad belastning med tillräcklig återhämtning. En enstaka tung belastning ger ingen bestående anpassning och ökar risken för skada.' },
      { myth: 'Muskelvärk beror på mjölksyra som ligger kvar i muskeln.', correction: 'Mjölksyran förs bort inom ungefär en timme. Värken som kommer dagen efter beror på små skador i muskelns bindväv och fibrer, som läker ut med vila.' },
      { myth: 'Skelettet är stelt och kan inte förändras.', correction: 'Ben växer och byggs om hela livet efter den belastning de utsätts för. Därför blir skelettet starkare av rörelse och svagare av långvarig inaktivitet.' },
    ],

    pitfall: {
      myth: 'Att muskler kan både dra ihop sig och skjuta ut sig och att träning alltid ger snabb styrkeökning.',
      correction: 'Muskler kan bara dra ihop sig, och styrka byggs långsamt med belastning och återhämtning.',
    },
    inquiry: 'Mät hur många upprepningar du klarar före och efter vila och förklara tröttheten med energiomsättningen.',
    assessment: 'Du visar att du kan området när du kan förklara hur skelett och muskler samverkar vid rörelse.',
  },

  'Cancer och celldelningens kontroll': {
    figures: ['celldelning', 'cell-djur'],
    intro: [
      'Celler delar sig för att kroppen ska växa och reparera skadad vävnad. Delningen styrs av kontrollpunkter som granskar arvsmassan, och när kontrollen sviker kan en cell börja dela sig okontrollerat.',
      'I det här kapitlet lär du dig hur celldelning regleras, vad som händer vid cancer och hur risker och behandlingar kan förstås biologiskt.',
    ],
    parts: [
      {
        heading: 'Celldelningens kontroll',
        paragraphs: [
          'Före delning kopieras DNA och kontrolleras. Mutationer i gener som styr celldelning kan ge en cell som delar sig trots signaler att stoppa, och en tumör kan börja växa.',
          'Godartade tumörer växer lokalt, medan elakartade kan sprida sig genom blod och lymfa till andra organ. Det kallas metastasering och gör sjukdomen svårare att behandla.',
          'Kroppens celler förnyas hela tiden genom celldelning, och varje delning måste ge dotterceller med en komplett och korrekt arvsmassa. Därför finns kontrollpunkter där cellen prövar att allt gått rätt.',
          'En cell som fått skador på arvsmassan kan antingen reparera dem eller gå i programmed död. Den programmerade döden är ett skydd: en skadad cell som försvinner kan inte utvecklas till en tumör.',
          'Immunförsvaret hjälper också till genom att känna igen och döda celler som beter sig onormalt. Därför är cancer vanligare hos personer med nedsatt immunförsvar än hos andra.',
        ],
      },
      {
        heading: 'Riskfaktorer',
        paragraphs: [
          'Rökning, alkohol, UV-strålning och vissa infektioner ökar risken för cancer, eftersom de skapar mutationer eller kronisk inflammation. Ärftliga genvarianter kan också höja risken för vissa cancerformer.',
          'Andra faktorer som ålder och livsstil spelar roll tillsammans. Att undvika kända risker minskar sannolikheten, men sjukdomen kan också drabba den som levt hälsosamt.',
          'En riskfaktor är något som ökar sannolikheten för sjukdom utan att ensam avgöra utfallet. Rökning, UV-ljus, alkohol och vissa infektioner är exempel på faktorer som ökar risken för cancer.',
          'Rökning är den enskilt största förebyggbara riskfaktorn och påverkar nästan alla organ i kroppen. Risken minskar successivt efter ett rökstopp, vilket visar att skadan delvis går att reparera.',
          'Ärftliga anlag kan ge en högre grundrisk, men de förklarar bara en mindre del av alla fall. Därför är ärftlighet en faktor bland flera, inte ett färdigt öde.',
        ],
      },
      {
        heading: 'Behandling och förebyggande',
        paragraphs: [
          'Behandling kan bestå av kirurgi, strålning, cytostatika och riktade läkemedel. Riktade läkemedel angriper egenskaper som är specifika för cancercellen, vilket minskar skador på frisk vävnad.',
          'Screening kan hitta vissa cancerformer tidigt innan symtom uppstår. Tidig upptäckt förbättrar ofta möjligheten till bot, men screening väcker också frågor om överdiagnostik och oro.',
          'Behandlingen bygger på kirurgi, strålning och läkemedel, ofta i kombination. Kirurgi tar bort tumören lokalt, medan strålning och cellgifter når celler som spridit sig eller är svåra att operera.',
          'Cellgifter påverkar celler som delar sig snabbt, vilket också träffar hårsäckar och slemhinnor. Det förklarar vanliga biverkningar som håravfall och illamående.',
          'Nya behandlingar riktar sig mot bestämda egenskaper hos cancercellen, till exempel en specifik receptor. De ger ofta färre biverkningar men fungerar bara hos de patienter vars tumör har just den egenskapen.',
        ],
      },
    ],
    concepts: [
      { term: 'celldelning', text: 'Process där en cell delas och bildar nya celler.' },
      { term: 'mutation', text: 'Bestående förändring i arvsmassan.' },
      { term: 'tumör', text: 'Massa av celler som växer onormalt.' },
      { term: 'metastas', text: 'Dottertumör som uppstått när cancerceller spridit sig.' },
      { term: 'screening', text: 'Undersökning som söker sjukdom hos personer utan symtom.' },
    ],
    example: {
      title: 'Genomfört exempel: från mutation till tumör',
      steps: [
        { label: '1. Skada uppstår', text: 'En mutation drabbar en gen som kontrollerar celldelning.' },
        { label: '2. Kontrollen sviker', text: 'Cellen delar sig trots att den inte borde.' },
        { label: '3. Fler mutationer', text: 'Ytterligare förändringar ökar tillväxten.' },
        { label: '4. Tumör bildas', text: 'En cellmassa växer och kan sprida sig.' },
        { label: '5. Behandling', text: 'Behandlingen riktas mot celler som delar sig snabbt.' },
      ],
    },
    connections: [
      'Cancerbiologi knyter ihop genetik, cellbiologi och folkhälsa och förklarar varför förebyggande arbete är viktigt.',
      'Kapitlet förbereder arbetet med hälsa, livsstil och etiska frågor om screening.',
    ],
    summary: [
      'Celldelning kontrolleras i flera steg, och mutationer i kontrollgener kan ge okontrollerad tillväxt. Metastaser gör tumörer svårare att behandla.',
      'Riskfaktorer som rökning och UV-strålning går att påverka, och behandling kan riktas mot cancercellers egenskaper.',
    ],
    exam: [
      'Kunna förklara varför celldelning måste kontrolleras.',
      'Kunna skilja på godartad och elakartad tumör.',
      'Kunna ge fyra riskfaktorer för cancer.',
      'Kunna förklara vad metastas innebär.',
      'Kunna ge exempel på behandlingsmetoder.',
      'Kunna resonera om nyttan och risken med screening.',
    ],
    process: {
      title: 'Följ hur en cell delar sig under kontroll',
      steps: [
        { label: '1. Signalen att dela sig', text: 'Cellen får en signal om att dela sig, till exempel när vävnad behöver förnyas. Signalen tas emot av receptorer på cellytan och förs vidare in i cellen.' },
        { label: '2. Kontrollpunkt i cellcykeln', text: 'Innan kopieringen startar kontrolleras att arvsmassan är hel och att näringen räcker. Upptäcks skador stannar cykeln och reparation sätts igång.' },
        { label: '3. Arvsmassan kopieras', text: 'DNA:t kopieras så att varje kromosom finns i två identiska kopior. Kopieringen sker med hög precision eftersom enzymen kontrollerar varje bas.' },
        { label: '4. Kromosomerna delas', text: 'Kromosomerna ställer upp sig på rad och dras isär till varsin pol av cellens spolapparat. Därefter delas cellen i två dotterceller med samma arvsmassa.' },
        { label: '5. Flera kontroller', text: 'Vid flera punkter i cykeln prövas om delningen får fortsätta. Är skadorna för stora kan cellen i stället gå i programmed död, vilket skyddar vävnaden.' },
        { label: '6. När kontrollen brister', text: 'Om en cell delar sig trots skador kan fel ackumuleras och cellen växa okontrollerat. En sådan cell kan bilda en tumör, som blir elakartad om den sprider sig.' },
      ],
      note: 'Kontrollen sker med proteiner som antingen bromsar eller driver på cellcykeln. En mutation i en sådan gen kan slå ut bromsen, och det är en vanlig orsak till cancer.',
    },
    model: {
      title: 'Modell: cellcykelns kontrollpunkter',
      formula: 'signal → kontroll → kopiering → delning',
      symbols: [
        { symbol: 'cellcykel', meaning: 'den ordning i vilken en cell växer, kopierar sin arvsmassa och delar sig' },
        { symbol: 'kontrollpunkt', meaning: 'ställe där cellen prövar om delningen får fortsätta' },
        { symbol: 'tumörsuppressor', meaning: 'protein som bromsar celldelningen och stoppar skadade celler' },
        { symbol: 'onkogen', meaning: 'gen som när den är för aktiv driver på celldelningen' },
      ],
      note: 'Cancer uppstår oftast genom flera mutationer i samma cellinje, inte genom en enda. Det förklarar varför risken ökar med ålder och med långvarig exponering för skadliga ämnen.',
    },
    misconceptions: [
      { myth: 'Cancer är en enda sjukdom.', correction: 'Cancer är ett samlingsnamn för många sjukdomar med olika orsaker och behandling. Bröstcancer, leukemi och hudcancer fungerar helt olika.' },
      { myth: 'Cancer är ärftligt i de flesta fall.', correction: 'De flesta cancerfall beror på mutationer som uppstått under livet. Ärftliga former finns men utgör en mindre andel av alla fall.' },
      { myth: 'En knöl är alltid cancer.', correction: 'De flesta knölar är godartade och sprider sig inte. Det är först när cellerna tränger in i omgivande vävnad och sprider sig som tumören är elakartad.' },
      { myth: 'Cancer smittar mellan människor.', correction: 'Cancerceller kan inte överföras mellan personer eftersom immunförsvaret känner igen dem som främmande. Däremot kan vissa virus som ökar cancerrisken smitta.' },
    ],

    pitfall: {
      myth: 'Att cancer alltid är ärftlig och att en tumör alltid är elakartad.',
      correction: 'De flesta cancerformer beror på flera faktorer, och godartade tumörer sprider sig inte.',
    },
    inquiry: 'Analysera hur UV-exponering och solskydd påverkar risken och formulera råd grundade i evidens.',
    assessment: 'Du visar att du kan området när du kan förklara celldelningens kontroll och cancer ur ett biologiskt perspektiv.',
  },

  'Hälsa, livsstil och folkhälsa': {
    figures: ['vaccin'],
    intro: [
      'Hälsa påverkas av biologiska faktorer, livsstil och samhälleliga villkor. Därför kan sjukdomar förebyggas både på individnivå och med politiska beslut.',
      'I det här kapitlet lär du dig analysera hälsodata, värdera riskfaktorer och diskutera hur folkhälsa kan förbättras.',
    ],
    parts: [
      {
        heading: 'Riskfaktorer och skydd',
        paragraphs: [
          'Rökning, stillasittande, ohälsosam kost och hög alkoholkonsumtion ökar risken för hjärt-kärlsjukdom, diabetes och vissa cancerformer. Samtidigt skyddar motion, sömn och sociala relationer.',
          'Riskfaktorer verkar tillsammans och ökar varandra. Därför ger förändringar på flera områden sammantaget större effekt än en enskild åtgärd.',
          'En riskfaktor ökar sannolikheten för sjukdom men avgör inte utfallet för en enskild person. Två personer med samma vanor kan drabbas olika, eftersom arv, miljö och slump också spelar in.',
          'Skyddsfaktorer verkar åt andra hållet och kan väga upp en del av riskerna. Regelbunden rörelse, sömn, goda relationer och rökfria miljöer är exempel som återkommer i forskningen.',
          'Risker samverkar: flera måttliga riskfaktorer samtidigt kan ge större effekt än summan av dem var för sig. Därför är det ofta effektivare att förbättra flera vanor än att optimera en enda.',
        ],
      },
      {
        heading: 'Smitta och vaccination',
        paragraphs: [
          'Smittsamma sjukdomar sprids olika vägar: via luft, droppar, kontakt, vatten eller djur. Hygien, ventilation och vaccination är därför centrala åtgärder i folkhälsoarbete.',
          'Flockimmunitet skyddar dem som inte kan vaccineras, men kräver hög vaccinationstäckning. Minskar täckningen ökar risken för utbrott även bland vaccinerade.',
          'En infektion kan spridas på flera vägar: genom luften, via händer och ytor, genom mat och vatten eller via blod. Vilka åtgärder som hjälper beror helt på vilken väg smittan tar.',
          'Vaccination ger kroppen ett försvar utan att den behöver bli sjuk. Skyddet består av antikroppar och minnesceller, som gör att svaret vid en verklig infektion kommer snabbt.',
          'När en stor del av befolkningen är immun bromsas smittan även för dem som inte kan vaccineras. Det skyddet kallas flockimmunitet och är skälet till att vaccinationstäckningen i hela grupper spelar roll.',
        ],
      },
      {
        heading: 'Psykisk hälsa och samhälle',
        paragraphs: [
          'Psykisk hälsa påverkas av sömn, stress, relationer och levnadsförhållanden. Att söka hjälp tidigt och att ha stöd i vardagen minskar risken för långvarig ohälsa.',
          'Folkhälsa påverkas av inkomst, utbildning och boende, vilket gör hälsofrågor till en rättvisefråga. Därför behövs både individuella val och samhälleliga insatser.',
          'Psykisk hälsa handlar om att kunna hantera vardagen, känna delaktighet och återhämta sig efter påfrestningar. Den påverkas av sömn, relationer, skola och arbete snarare än av en enskild faktor.',
          'Stress blir skadlig när kroppen inte hinner återhämta sig mellan påfrestningarna. Långvarig stress påverkar sömn, minne och immunförsvar, vilket gör att den också märks i den fysiska hälsan.',
          'Tillgång till vård, stöd och kunskap påverkar hur psykisk ohälsa utvecklas. Därför är insatser i skola och samhälle minst lika viktiga som behandling när problemen redan uppstått.',
        ],
      },
    ],
    concepts: [
      { term: 'riskfaktor', text: 'Förhållande som ökar sannolikheten för sjukdom.' },
      { term: 'folkhälsa', text: 'Hälsoläget i en befolkning och arbetet för att förbättra det.' },
      { term: 'flockimmunitet', text: 'Skydd som uppstår när en stor del av befolkningen är immun.' },
      { term: 'vaccinationstäckning', text: 'Andelen av befolkningen som vaccinerats.' },
      { term: 'psykisk hälsa', text: 'Psykiskt välbefinnande och förmåga att hantera vardagen.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en hälsodatauppgift',
      steps: [
        { label: '1. Läs tabellen', text: 'Andelen rökare har minskat över tid.' },
        { label: '2. Jämför grupper', text: 'Skillnader finns mellan åldrar och regioner.' },
        { label: '3. Tolka försiktigt', text: 'Samband är inte samma sak som orsak.' },
        { label: '4. Föreslå åtgärd', text: 'Förebyggande arbete i skolan kan påverka trenden.' },
        { label: '5. Följ upp', text: 'Mät igen efter några år för att se effekten.' },
      ],
    },
    connections: [
      'Folkhälsa knyter ihop biologi med samhällsvetenskap och statistik och ger underlag för att värdera hälsopåståenden.',
      'Kapitlet förbereder arbetet med källkritik och hållbar utveckling.',
    ],
    summary: [
      'Hälsa påverkas av flera riskfaktorer som samverkar, och förebyggande arbete kan ske både individuellt och samhälleligt.',
      'Smittspridning motverkas med hygien, ventilation och vaccination, och flockimmunitet skyddar även ovaccinerade.',
    ],
    exam: [
      'Kunna ge fyra riskfaktorer för ohälsa.',
      'Kunna förklara vad folkhälsa innebär.',
      'Kunna beskriva tre smittvägar.',
      'Kunna förklara vad flockimmunitet är.',
      'Kunna skilja på samband och orsak i hälsodata.',
      'Kunna resonera om hälsa som rättvisefråga.',
    ],
    process: {
      title: 'Bedöm en livsstilsfaktor ur hälsosynpunkt',
      steps: [
        { label: '1. Bestäm faktorn', text: 'Välj en tydligt avgränsad faktor, som sömn, rökning eller stillasittande. Det gör det möjligt att mäta både exponering och effekt.' },
        { label: '2. Mät exponeringen', text: 'Ta reda på hur mycket och hur länge en person utsatts. En hög dos under kort tid kan påverka hälsan annorlunda än en låg dos under lång tid.' },
        { label: '3. Jämför grupper', text: 'Jämför en grupp med faktorn med en grupp utan, och se om sjukdomen är vanligare i den första. Sådana studier visar samband, men inte alltid orsak.' },
        { label: '4. Kontrollera andra orsaker', text: 'Undersök om ålder, ekonomi eller andra vanor kan förklara skillnaden. Utan den kontrollen kan en faktor få skulden för något annat.' },
        { label: '5. Bedöm styrkan i sambandet', text: 'Ett starkt samband som återkommer i flera studier och har en rimlig förklaring väger tyngre. Enstaka studier med svaga samband ger svagare stöd.' },
        { label: '6. Föreslå åtgärd', text: 'Välj en åtgärd som är genomförbar och som riktar sig mot faktorn, som rökstopp eller ökad rörelse. Följ sedan upp om åtgärden gav effekt.' },
      ],
      note: 'Folkhälsa handlar om hela befolkningens hälsa, inte om enskilda individers val. Därför riktas åtgärder ofta mot miljöer, priser och regler som gör det lättare att leva hälsosamt.',
    },
    model: {
      title: 'Modell: risk och skydd',
      formula: 'risk = exponering × känslighet',
      symbols: [
        { symbol: 'riskfaktor', meaning: 'faktor som ökar sannolikheten för sjukdom, som rökning eller stillasittande' },
        { symbol: 'skyddsfaktor', meaning: 'faktor som minskar risken, som rörelse, sömn och socialt stöd' },
        { symbol: 'incidens', meaning: 'antalet nya sjukdomsfall under en period i en befolkning' },
        { symbol: 'flockimmunitet', meaning: 'skydd som uppstår när tillräckligt många i befolkningen är immuna' },
      ],
      note: 'En riskfaktor behöver inte vara orsaken till sjukdomen. Samband kan bero på att båda företeelserna har en gemensam bakomliggande orsak, och därför krävs flera olika studier för säkra slutsatser.',
    },
    misconceptions: [
      { myth: 'Hälsa är bara en fråga om egna val.', correction: 'Hälsan påverkas av ekonomi, boende, arbete och tillgång till vård. Att bara peka på individuella val bortser från de förhållanden som styr valen.' },
      { myth: 'Om man lever nyttigt kan man inte bli sjuk.', correction: 'Ett hälsosamt liv sänker risken men tar inte bort den. Sjukdom kan uppstå av ärftliga orsaker eller slump, oavsett levnadsvanor.' },
      { myth: 'En riskfaktor som ökar risken med femtio procent är dubbelt så farlig.', correction: 'Den relativa ökningen säger inget om hur vanlig sjukdomen är. En fördubbling av en mycket liten risk ger fortfarande en liten risk.' },
      { myth: 'Psykisk ohälsa är ett tecken på svaghet.', correction: 'Psykisk ohälsa beror på samspelet mellan arv, miljö och påfrestningar. Det är ett hälsotillstånd som går att behandla, inte en personlig brist.' },
    ],

    pitfall: {
      myth: 'Att hälsa enbart handlar om personliga val och att ett samband i en studie bevisar orsak.',
      correction: 'Samhälleliga villkor påverkar hälsan, och samband kräver analys innan orsak kan slås fast.',
    },
    inquiry: 'Sammanställ och jämför hälsodata för två grupper, till exempel sömn och prestation, och diskutera felkällor.',
    assessment: 'Du visar att du kan området när du kan analysera hälsa med biologiska och samhälleliga perspektiv.',
  },

  'Evolution och artbildning': {
    figures: ['naturligt-urval', 'dna'],
    intro: [
      'Evolution är förändring av populationers arvsmassa över generationer, och urval, drift, mutation och genflöde är evolutionens mekanismer. När populationer skiljs åt kan skillnaderna växa till att de inte längre kan få fertil avkomma, och en ny art har uppstått.',
      'I det här kapitlet lär du dig om isolering, selektionstryck och hur artbildning kan gå till.',
    ],
    parts: [
      {
        heading: 'Isolering och genflöde',
        paragraphs: [
          'Artbildning kräver att genflödet mellan populationer minskar. Geografisk isolering som berg, hav eller öknar kan dela en population, medan beteendemässig isolering kan hindra parning även på samma plats.',
          'När populationerna sedan utsätts för olika miljöer gynnas olika egenskaper. Över tid kan skillnaderna bli så stora att hybridavkomma blir ofruktsam.',
          'Genflöde håller en art samman, eftersom alleler sprids när individer flyttar mellan grupper och parar sig. Så länge flödet är stort motverkas de skillnader som urval och drift skapar.',
          'Isolering kan uppstå på många sätt: hav, berg, öknar eller mänskliga hinder som vägar och dammar. Även skillnader i parningstid eller beteende kan isolera grupper som lever på samma plats.',
          'Ju längre isoleringen varar, desto fler skillnader hinner byggas upp. Därför är arter på öar ofta mer säregna än arter på fastlandet, där utbyte sker löpande.',
        ],
      },
      {
        heading: 'Selektionstryck',
        paragraphs: [
          'Selektionstryck är faktorer i miljön som påverkar vilka individer som lyckas fortplanta sig. Tillgång till föda, predatorer, sjukdomar och klimat är exempel.',
          'Mänsklig påverkan kan skapa starka selektionstryck, som antibiotikaresistens hos bakterier och resistens mot bekämpningsmedel hos insekter. Det visar att evolution kan ske snabbt när trycket är hårt.',
          'Selektionstryck är summan av de faktorer som avgör vilka individer som får flest avkommor. Födotillgång, rovdjur, sjukdomar, klimat och konkurrens verkar samtidigt och kan dra åt olika håll.',
          'När trycket ändras snabbt syns evolutionen ibland inom få generationer. Användning av antibiotika och bekämpningsmedel är exempel där urvalet syns tydligt i mätbara förändringar.',
          'Selektion kan bara arbeta med den variation som redan finns i populationen. Saknas variation finns inget att välja på, och arten kan därför inte anpassa sig till en ny miljö.',
        ],
      },
      {
        heading: 'Bevis för evolution',
        paragraphs: [
          'Förklaringsmodeller bygger på bevis från fossil, jämförande anatomi, embryologi och molekylärbiologi, och de visar livets föränderlighet. DNA-sekvenser visar släktskap och kan användas för att beräkna hur länge sedan två arter skildes.',
          'Fossil ger en ofullständig men växande bild av livets historia. Nya fynd kan ändra tolkningen, vilket är en styrka i vetenskapen eftersom slutsatser prövas mot data.',
          'Bevisen för evolution kommer från flera oberoende håll: fossil, jämförelser av arvsmassa, biogeografi och direkta observationer. Att olika källor pekar åt samma håll gör slutsatsen stark.',
          'Fossil visar utdöda arter och övergångsformer som inte längre finns. De ger en tidslinje, även om fynden alltid är ofullständiga eftersom bara en liten del bevaras.',
          'Arvsmassan ger ett kvantitativt mått på släktskap: ju fler likheter i sekvensen, desto närmare släkt. Jämförelser av gener stämmer i stort överens med släktträd byggda på anatomi.',
        ],
      },
    ],
    concepts: [
      { term: 'artbildning', text: 'Process där en population delas i två arter som inte kan få fertil avkomma.' },
      { term: 'geografisk isolering', text: 'När ett hinder skiljer populationer åt så att genflödet minskar.' },
      { term: 'selektionstryck', text: 'Miljöfaktor som påverkar vilka individer som fortplantar sig.' },
      { term: 'hybrid', text: 'Avkomma efter två olika arter.' },
      { term: 'fossil', text: 'Spår eller rester av organismer bevarade i berggrunden.' },
    ],
    example: {
      title: 'Genomfört exempel: artbildning på öar',
      steps: [
        { label: '1. Isolering', text: 'Fåglar sprids till två öar med olika föda.' },
        { label: '2. Selektion', text: 'Näbbform som passar födan gynnas.' },
        { label: '3. Skillnader växer', text: 'Populationerna blir allt olika.' },
        { label: '4. Parning hindras', text: 'Skillnader i sång och beteende minskar parning.' },
        { label: '5. Ny art', text: 'Arterna kan inte längre få fertil avkomma.' },
      ],
    },
    connections: [
      'Evolution knyter ihop genetik, ekologi och systematik och förklarar resistensproblem i vård och jordbruk.',
      'Kapitlet förbereder arbetet med människans evolution och bevarandebiologi.',
    ],
    summary: [
      'Artbildning kräver minskat genflöde och olika selektionstryck. Över tid kan populationer bli oförenliga.',
      'Bevis för evolution finns i fossil, anatomi och DNA, och slutsatser prövas ständigt mot nya data.',
    ],
    exam: [
      'Kunna förklara vad artbildning är.',
      'Kunna ge exempel på isoleringsmekanismer.',
      'Kunna förklara vad selektionstryck är.',
      'Kunna förklara hur resistens uppstår.',
      'Kunna ge tre typer av bevis för evolution.',
      'Kunna resonera om varför fossilbilden är ofullständig.',
    ],
    process: {
      title: 'Förklara hur en ny art kan uppstå',
      steps: [
        { label: '1. Populationen delas', text: 'En population splittras av en bergskedja, en sjö eller en mänsklig barriär. Delarna kan då inte längre träffa varandra och utbyta gener.' },
        { label: '2. Olika selektionstryck', text: 'Miljöerna på varsin sida skiljer sig, och olika egenskaper gynnas. Över många generationer förskjuts allelfrekvenserna i varje del åt olika håll.' },
        { label: '3. Drift i små grupper', text: 'Är delpopulationerna små kan slumpen ändra frekvenserna snabbt. Det påskyndar skillnaderna mellan grupperna, oberoende av urvalet.' },
        { label: '4. Fortplantningsbarriär', text: 'Till slut kan de två grupperna inte längre få fruktsam avkomma med varandra. Först då räknas de som skilda arter enligt den biologiska artdefinitionen.' },
        { label: '5. Möts igen', text: 'Om barriären försvinner och grupperna möts kan de nu konkurrera i stället för att blandas. Ofta klarar sig den ena bättre i den gemensamma miljön.' },
        { label: '6. Dokumentera skillnaderna', text: 'Forskare jämför arvsmassa, utseende och beteende för att avgöra om grupperna är skilda arter. Slutsatsen bygger på flera oberoende datakällor.' },
      ],
      note: 'Artbildning tar oftast mycket lång tid, men kan gå snabbt i små populationer eller vid starkt selektionstryck. Det finns alltså ingen fast tidsgräns för hur länge en artbildning måste pågå.',
    },
    model: {
      title: 'Modell: artbildning genom isolering',
      formula: 'isolering → urval/drift → reproduktiv isolering → ny art',
      symbols: [
        { symbol: 'geografisk isolering', meaning: 'fysiskt hinder som hindrar individer från att mötas och para sig' },
        { symbol: 'genflöde', meaning: 'överföring av alleler mellan populationer när individer flyttar och parar sig' },
        { symbol: 'selektionstryck', meaning: 'den samlade effekten av faktorer som gynnar vissa egenskaper framför andra' },
        { symbol: 'reproduktiv isolering', meaning: 'när två grupper inte längre kan få fruktsam avkomma med varandra' },
      ],
      note: 'Hos växter kan nya arter uppstå utan geografisk isolering, till exempel genom fördubbling av kromosomtalet. Då kan avkomman inte längre para sig med föräldraarterna.',
    },
    misconceptions: [
      { myth: 'En art bildas för att individerna behöver det.', correction: 'Ingen population strävar efter att bli en ny art. Artbildning är en följd av isolering, urval och slump över många generationer.' },
      { myth: 'Två populationer som ser olika ut är alltid olika arter.', correction: 'Utseende kan variera mycket inom en art, till exempel mellan honor och hanar eller mellan årstider. Det är den reproduktiva isoleringen som avgör.' },
      { myth: 'Evolutionen sker för att arterna ska bli bättre.', correction: 'Evolutionen är inte riktad mot något bättre. Den gynnar det som fungerar i den aktuella miljön, och det kan ändras när miljön förändras.' },
      { myth: 'Hybrider är alltid ofruktsamma.', correction: 'Många hybrider är ofruktsamma, som mulan, men andra kan fortplanta sig. Det beror på hur väl föräldraarternas arvsmassa passar ihop.' },
    ],

    pitfall: {
      myth: 'Att individer kan utveckla nya egenskaper under sin livstid och föra dem vidare, och att fossil ger en fullständig bild.',
      correction: 'Evolution sker i populationer över generationer, och fossilbilden är ofullständig.',
    },
    inquiry: 'Simulera urval i en population med olika färger och diskutera hur selektionstryck ändrar frekvenserna.',
    assessment: 'Du visar att du kan området när du kan förklara artbildning och värdera bevis för evolution.',
  },

  'Människans evolution': {
    figures: ['slakttrad'],
    intro: [
      'Människan tillhör primaterna och delar en gemensam förfader med dagens apor. Fossil och DNA visar hur släktet Homo utvecklats under flera miljoner år i Afrika.',
      'I det här kapitlet lär du dig om viktiga steg i människans utveckling och hur man kan tolka bevisen kritiskt.',
    ],
    parts: [
      {
        heading: 'Från primat till människa',
        paragraphs: [
          'Tidiga homininer hade en blandning av ap- och människoliknande drag. Upprätt gång, förändrad bäckenform och minskad käkmuskulatur är viktiga förändringar i utvecklingen.',
          'Hjärnstorleken ökade successivt men inte jämnt, och verktygstillverkning blev alltmer avancerad. Därför tolkas fynd utifrån både anatomi och spår av beteende.',
          'Människor tillhör primaterna, en grupp däggdjur med greppvänliga händer och framåtriktade ögon. Gemensamt för primaterna är också en förhållandevis stor hjärna i förhållande till kroppen.',
          'De äldsta spåren av upprätt gång är flera miljoner år gamla och äldre än de första stenverktygen. Det visar att gången förändrades före de egenskaper vi förknippar med senare människor.',
          'Tändernas form berättar om födan: stora kindtänder tyder på hård föda från växter, medan mindre tänder tyder på mer varierad kost. Även detta förändrades gradvis över tid.',
        ],
      },
      {
        heading: 'Släktet Homo och spridning',
        paragraphs: [
          'Flera arter av släktet Homo har levt samtidigt, bland annat neandertalare och den moderna människan. DNA från neandertalare visar att de och moderna människor blandade sig.',
          'Den moderna människan spreds från Afrika till alla kontinenter och anpassade sig till olika miljöer. Hudfärg, kroppsform och enzymvarianter är exempel på anpassningar som varierar geografiskt.',
          'Släktet Homo kännetecknas av större hjärna, längre kropp och alltmer avancerade verktyg. De tidigaste arterna levde i Afrika och spred sig senare vidare till andra världsdelar.',
          'Förmågan att göra upp eld och att tillverka redskap i flera steg tyder på planering. Sådana färdigheter kan ha gett fördelar i kallare miljöer och vid jakt på större djur.',
          'Neandertalarna levde i Europa och västra Asien under lång tid och begravde sina döda. De var inte förfäder till alla nu levande människor, men en systergren som en del av oss bär spår av.',
        ],
      },
      {
        heading: 'Att tolka bevis',
        paragraphs: [
          'Fossil är sällsynta och ofta ofullständiga, så rekonstruktioner bygger på tolkningar. Nya fynd och förbättrade DNA-metoder har ändrat bilden flera gånger.',
          'Populärvetenskapliga framställningar förenklar ofta utvecklingen till en rak linje. I själva verket liknar den ett träd med många grenar, där flera arter samexisterat.',
          'Fossil bevaras bara under särskilda förhållanden, och därför är fynden få i förhållande till de arter som funnits. Varje nytt fynd kan därför ändra bilden av släktskapet.',
          'Enskilda ben kan ge upphov till nya artnamn som senare visar sig höra till en känd art. Därför är jämförelser mellan många individer viktigare än enstaka spektakulära fynd.',
          'DNA från både nu levande människor och forntida fynd ger ett oberoende stöd. När genetiken och skelettfynden pekar åt samma håll blir slutsatsen betydligt säkrare.',
        ],
      },
    ],
    concepts: [
      { term: 'hominin', text: 'Medlem av den gren av primaterna som leder till moderna människor.' },
      { term: 'upprätt gång', text: 'Att gå på två ben, vilket tidigt skilde homininer från andra primater.' },
      { term: 'släktet Homo', text: 'Det släkte som den moderna människan tillhör.' },
      { term: 'neandertalare', text: 'Nära släkting till moderna människor som levde i Europa och Asien.' },
      { term: 'anpassning', text: 'Egenskap som ökar överlevnad och fortplantning i en viss miljö.' },
    ],
    example: {
      title: 'Genomfört exempel: tolka ett fossil',
      steps: [
        { label: '1. Bestäm ålder', text: 'Fyndets lager dateras med isotopmetod.' },
        { label: '2. Studera anatomi', text: 'Bäcken och fotben visar om gången var upprätt.' },
        { label: '3. Jämför med DNA', text: 'Sekvenser jämförs med moderna människor och neandertalare.' },
        { label: '4. Väg bevisen', text: 'Anatomi och DNA ger tillsammans en sannolik tolkning.' },
        { label: '5. Slutsats', text: 'Tolkningen redovisas med osäkerhet och kan ändras av nya fynd.' },
      ],
    },
    connections: [
      'Människans evolution knyter ihop genetik, anatomi och arkeologi och visar hur vetenskapliga tolkningar prövas.',
      'Kapitlet förbereder arbetet med källkritik och biologins metoder.',
    ],
    summary: [
      'Människan utvecklades i Afrika och spreds därifrån. Upprätt gång, hjärnutveckling och verktyg är viktiga steg i utvecklingen.',
      'Flera Homo-arter levde samtidigt och blandade sig. Fossil är ofullständiga, så rekonstruktioner bygger på tolkningar.',
    ],
    exam: [
      'Kunna ge tre viktiga förändringar i människans utveckling.',
      'Kunna förklara vad en hominin är.',
      'Kunna beskriva hur neandertalare förhåller sig till moderna människor.',
      'Kunna ge exempel på anpassningar till olika miljöer.',
      'Kunna förklara varför fossilbilden är ofullständig.',
      'Kunna resonera om varför utvecklingen liknas vid ett träd.',
    ],
    process: {
      title: 'Tolka ett fossil efter en tidig människa',
      steps: [
        { label: '1. Bestäm åldern', text: 'Fossil åldersbestäms med metoder som bygger på sönderfall av radioaktiva ämnen eller på lagerföljder. Åldern ger fyndet en plats i tidslinjen.' },
        { label: '2. Läs skelettet', text: 'Bäckenets form visar om individen gick upprätt, och fotens byggnad visar hur den förflyttade sig. Tändernas storlek ger ledtrådar om födan.' },
        { label: '3. Mät hjärnvolymen', text: 'Skallens storlek ger en uppskattning av hjärnans volym. Den säger dock inget om intelligens, bara om hjärnans storlek i förhållande till kroppen.' },
        { label: '4. Jämför med andra fynd', text: 'Fyndet jämförs med tidigare beskrivna arter och med deras ålder och plats. Likheter och skillnader avgör om det är en känd art eller en ny.' },
        { label: '5. Tolka med försiktighet', text: 'Enstaka ben kan inte ge en säker bild av en hel art. Slutsatserna blir starkare när många individer och flera fyndplatser stöder samma tolkning.' },
        { label: '6. Pröva med DNA om möjligt', text: 'I gynnsamma fall kan DNA utvinnas ur fynd och jämföras med nu levande människor. Det ger ett oberoende stöd till släktskapet.' },
      ],
      note: 'Människans släktträd är inte en rak linje utan en buske av flera samtidiga arter. Flera av dem levde under samma tid, och bara en av grenarna finns kvar i dag.',
    },
    model: {
      title: 'Modell: släktskap hos människor',
      formula: 'gemensam förfader → grenar som lever samtidigt',
      symbols: [
        { symbol: 'bipedalism', meaning: 'att gå upprätt på två ben, vilket syns i bäckenets och fotens form' },
        { symbol: 'hjärnvolym', meaning: 'skallens inre volym, som ökat hos senare arter i släktet Homo' },
        { symbol: 'stenverktyg', meaning: 'redskap som visar teknik och planering hos tidiga människor' },
        { symbol: 'utvandring', meaning: 'spridning från Afrika till andra världsdelar, som skedde vid flera tillfällen' },
      ],
      note: 'Att gå upprätt utvecklades innan hjärnan blev stor. Orsaken är omdiskuterad, men fördelar som fria händer och lägre energiförbrukning i värmen nämns ofta.',
    },
    misconceptions: [
      { myth: 'Människan härstammar från dagens apor.', correction: 'Människan och dagens apor har en gemensam förfader som levde för miljoner år sedan. Sedan dess har båda grenarna utvecklats vidare.' },
      { myth: 'Evolutionen är en rak kedja från apa till människa.', correction: 'Släktträdet är grenat, och flera människoarter levde samtidigt. Neandertalarna är en systergren, inte ett tidigare steg på vägen till oss.' },
      { myth: 'Större hjärna betyder alltid intelligentare art.', correction: 'Hjärnans storlek måste vägas mot kroppsstorlek och mot hur områdena är uppbyggda. En rad djur har stor hjärna utan att ha människans förmågor.' },
      { myth: 'Alla människor i dag härstammar från en enda grupp som lämnade Afrika.', correction: 'Utvandringen skedde vid flera tillfällen och med viss blandning mellan grupper. Dagens befolkningar bär spår av flera sådana möten.' },
    ],

    pitfall: {
      myth: 'Att människan utvecklats från dagens apor och att utvecklingen varit en rak linje.',
      correction: 'Människan och dagens apor har en gemensam förfader, och utvecklingen är förgrenad.',
    },
    inquiry: 'Jämför skallmått och bäckenform hos tre homininer och diskutera vad skillnaderna kan betyda.',
    assessment: 'Du visar att du kan området när du kan beskriva människans evolution och värdera bevisen.',
  },

  'Bevarandebiologi och restaurering': {
    figures: ['restaurering'],
    intro: [
      'Bevarandebiologi handlar om att hejda förlusten av arter och livsmiljöer. Åtgärderna kan vara skydd, restaurering, lagstiftning och anpassad markanvändning.',
      'I det här kapitlet lär du dig bedöma hot och planera åtgärder som ger varaktig effekt.',
    ],
    parts: [
      {
        heading: 'Hot mot arter',
        paragraphs: [
          'De största hoten är förlust av livsmiljöer, föroreningar, klimatförändringar, invasiva arter och överexploatering. Ofta verkar flera hot samtidigt och förstärker varandra.',
          'Små populationer drabbas särskilt hårt eftersom genetisk variation minskar och risken för inavel ökar. Därför behövs både stora områden och sammanhängande nätverk av livsmiljöer.',
          'De största hoten mot arter är förlust av livsmiljöer, överutnyttjande, invasiva arter och föroreningar. Klimatförändringen förstärker dessutom flera av dessa hot samtidigt.',
          'Små populationer drabbas hårdare av slump och inavel, eftersom variationen är liten. Därför kan en art vara talrik i ett område men ändå sårbar om populationen är isolerad.',
          'Invasiva arter konkurrerar ut inhemska arter eller för med sig sjukdomar som de inhemska arterna saknar skydd mot. På öar har sådana arter ofta slagit ut hela fågelpopulationer.',
        ],
      },
      {
        heading: 'Restaurering',
        paragraphs: [
          'Restaurering kan innebära att återställa våtmarker, riva vandringshinder i vattendrag eller återinföra naturliga processer som bete och brand. Målet är fungerande ekosystem, inte bara fler individer av en art.',
          'Uppföljning är avgörande eftersom åtgärder kan ge oväntade effekter. Därför mäts både arter och ekosystemfunktioner över tid innan en åtgärd bedöms som lyckad.',
          'Restaurering innebär att återställa de processer som bygger upp en livsmiljö, som vattennivå, hävd eller naturlig störning. Det är åtgärden mot orsaken, inte bara mot symptomen.',
          'Arbetet börjar ofta med att åtgärda näringsläckage eller igenväxning, eftersom arterna annars inte kan återkomma. Först därefter blir det meningsfullt att plantera in eller så ut arter.',
          'Uppföljningen är en del av restaureringen. Utan inventeringar i efterhand går det inte att veta om åtgärden fungerade eller om den behöver justeras.',
          'Kostnaden för restaurering varierar kraftigt med åtgärden: att lägga igen ett dike är billigt, medan att gräva bort näringsrik jord är dyrt. Därför prioriteras ofta åtgärder där en liten insats ger stor effekt, som att återinföra bete på igenväxande marker. Uppföljning över många år krävs för att se om arterna verkligen återvänder.',
        ],
      },
      {
        heading: 'Skydd och samverkan',
        paragraphs: [
          'Skyddade områden, artskydd och internationella avtal är viktiga verktyg. Samtidigt krävs hänsyn i skogsbruk, jordbruk och stadsplanering, eftersom de flesta arter lever utanför reservaten.',
          'Bevarande är en avvägning mellan olika intressen och kräver dialog med markägare och lokalsamhällen. Åtgärder som också ger nytta för människor har ofta bättre förutsättningar att bli långsiktiga.',
          'Skydd kan ske genom reservat och lagstiftning, men också genom frivilliga avtal med markägare. Formen påverkar både kostnaden och hur väl skyddet fungerar i praktiken.',
          'Arter bryr sig inte om kommungränser, och därför krävs samverkan mellan markägare, kommuner och myndigheter. Ett fungerande nätverk av livsmiljöer är viktigare än enstaka isolerade reservat.',
          'Ekologisk konnektivitet, alltså att livsmiljöer hänger samman, avgör om arter kan flytta sig och sprida sig. Fragmentering är därför ett av de allvarligaste hoten mot långsiktig överlevnad.',
        ],
      },
    ],
    concepts: [
      { term: 'bevarandebiologi', text: 'Vetenskapen om att bevara arter och ekosystem.' },
      { term: 'invasiv art', text: 'Främmande art som sprids snabbt och skadar inhemska arter.' },
      { term: 'restaurering', text: 'Åtgärder för att återställa en skadad livsmiljö.' },
      { term: 'genetisk variation', text: 'Skillnader i arvsmassa inom en population.' },
      { term: 'ekosystemfunktion', text: 'Process i ett ekosystem, som nedbrytning eller pollinering.' },
    ],
    example: {
      title: 'Genomfört exempel: planera en åtgärd',
      steps: [
        { label: '1. Identifiera hotet', text: 'En våtmark har dikats ut och torkat.' },
        { label: '2. Bestäm mål', text: 'Återställa vattennivå och vegetation.' },
        { label: '3. Planera', text: 'Lägg igen diken och återinför naturligt bete.' },
        { label: '4. Följ upp', text: 'Mät arter, vattennivå och näringsflöden.' },
        { label: '5. Utvärdera', text: 'Justera åtgärden om målen inte nås.' },
      ],
    },
    connections: [
      'Bevarandebiologi knyter ihop ekologi med samhällsplanering och ekonomi och ger underlag för miljöpolitik.',
      'Kapitlet förbereder arbetet med ekosystemtjänster och hållbar utveckling.',
    ],
    summary: [
      'Arter hotas av livsmiljöförlust, föroreningar, klimatförändringar och invasiva arter, ofta i samverkan. Små populationer är särskilt sårbara.',
      'Restaurering syftar till fungerande ekosystem och kräver uppföljning. Skydd måste kombineras med hänsyn i markanvändningen.',
    ],
    exam: [
      'Kunna ge fem hot mot biologisk mångfald.',
      'Kunna förklara varför små populationer är sårbara.',
      'Kunna ge tre exempel på restaureringsåtgärder.',
      'Kunna förklara varför uppföljning behövs.',
      'Kunna beskriva hur skyddade områden kan kompletteras.',
      'Kunna resonera om avvägningar mellan intressen.',
    ],
    process: {
      title: 'Planera en restaurering av en livsmiljö',
      steps: [
        { label: '1. Kartlägg utgångsläget', text: 'Inventera vilka arter som finns kvar och vilka strukturer som försvunnit. Det visar vad som behöver återställas och vad som redan finns att bygga vidare på.' },
        { label: '2. Bestäm måltillstånd', text: 'Beskriv vilken livsmiljö och vilka arter området ska hysa, med stöd i närliggande referensområden. Utan ett tydligt mål går det inte att avgöra om åtgärden lyckades.' },
        { label: '3. Åtgärda orsaken', text: 'Ta bort det som skadade miljön, som diken, igenväxning eller näringsläckage. Att bara plantera in arter utan att åtgärda orsaken ger oftast ingen bestående effekt.' },
        { label: '4. Återställ strukturerna', text: 'Lägg igen diken, röj bort igenväxning eller återinför bete. Strukturerna är det som gör att arterna kan återkomma av egen kraft.' },
        { label: '5. Följ upp med arter', text: 'Inventera igen efter några år och jämför med måltillståndet. Indikatorarter visar om miljön utvecklas åt rätt håll, medan uteblivna arter tyder på att något saknas.' },
        { label: '6. Säkerställ skötseln', text: 'Bestäm vem som ska sköta området och hur ofta. Utan fortsatt hävd växer många restaurerade miljöer igen inom några decennier.' },
      ],
      note: 'Restaurering återställer inte alltid det ursprungliga tillståndet. Ofta är målet en fungerande livsmiljö med de viktigaste arterna och processerna, inte en exakt kopia av det som en gång fanns.',
    },
    model: {
      title: 'Modell: restaureringens kedja',
      formula: 'orsak → struktur → arter → skötsel',
      symbols: [
        { symbol: 'referensområde', meaning: 'område som liknar det önskade tillståndet och används som jämförelse' },
        { symbol: 'indikatorart', meaning: 'art som visar om miljön är på rätt väg, till exempel en krävande växt' },
        { symbol: 'hävd', meaning: 'återkommande slåtter eller bete som håller landskapet öppet' },
        { symbol: 'återkolonisering', meaning: 'när arter av egen kraft återvänder till ett återställt område' },
      ],
      note: 'Återkolonisering går snabbare om det finns kvarvarande populationer i närheten. Därför är det viktigt att bevara små rester av natur i landskapet, även när de ser obetydliga ut.',
    },
    misconceptions: [
      { myth: 'Det räcker att plantera in de arter som saknas.', correction: 'Utan rätt vattennivå, mark och skötsel slår sig de införda arterna inte. Strukturen i livsmiljön måste finnas först, annars blir planteringen förgäves.' },
      { myth: 'En restaurerad miljö sköter sig själv.', correction: 'Många livsmiljöer, som ängar och våtmarker, är skapade av hävd. Utan fortsatt slåtter eller bete växer de igen och arterna försvinner igen.' },
      { myth: 'Restaurering kan alltid återställa naturen till det ursprungliga.', correction: 'Klimat, näringstillförsel och arter har förändrats, så exakt återställning är sällan möjlig. Målet är en fungerande miljö, inte en kopia.' },
      { myth: 'Naturvård handlar om att stänga ute människor.', correction: 'Många naturvärden är beroende av mänsklig skötsel. Naturvård handlar därför oftare om att bruka på rätt sätt än om att lämna området orört.' },
    ],

    pitfall: {
      myth: 'Att det räcker att skydda en enskild art och att restaurering alltid lyckas direkt.',
      correction: 'Arter behöver fungerande livsmiljöer, och restaurering kräver tid och uppföljning.',
    },
    inquiry: 'Inventera arter i två livsmiljöer på skolgården och föreslå en åtgärd som ökar mångfalden.',
    assessment: 'Du visar att du kan området när du kan bedöma hot och planera bevarandeåtgärder.',
  },

  'Ekosystemtjänster och hållbar utveckling': {
    figures: ['ekosystemtjanster'],
    intro: [
      'Ekosystem ger tjänster som rent vatten, pollinering, kolmlagring och rekreation. När dessa tjänster försvagas drabbas både samhälle och ekonomi.',
      'I det här kapitlet lär du dig värdera ekosystemtjänster och föra ett resonemang om hållbar utveckling med biologiska argument.',
    ],
    parts: [
      {
        heading: 'Typer av ekosystemtjänster',
        paragraphs: [
          'Försörjande tjänster ger mat, virke och vatten. Reglerande tjänster handlar om klimat, vattenrening och pollinering, medan kulturella tjänster ger upplevelser och hälsa.',
          'Stödjande processer som jordbildning och näringscykler ligger bakom de andra tjänsterna. Därför kan en förlust av mångfald slå igenom långt senare och på oväntade ställen.',
          'Ekosystemtjänster delas ofta in i försörjande, reglerande, stödjande och kulturella tjänster. Indelningen gör det lättare att synliggöra nyttor som annars förbises i beslut.',
          'De stödjande tjänsterna är grunden: jordmånsbildning, fotosyntes och näringskretslopp. De syns sällan direkt, men utan dem fungerar ingen av de andra grupperna.',
          'Många tjänster produceras utan att någon betalar för dem, som pollinering och vattenrening. Därför riskerar de att tas för givna ända tills de försvinner.',
        ],
      },
      {
        heading: 'Värdering',
        paragraphs: [
          'Ekosystemtjänster kan beskrivas i pengar, men också i hälsa, säkerhet och upplevelsevärden. Ekonomisk värdering synliggör nyttor i beslut men fångar inte allt som människor värdesätter.',
          'Pollinering är ett tydligt exempel: insekter bidrar till en stor del av livsmedelsproduktionen, och minskad pollinering ger direkta kostnader för odlare.',
          'Värdering handlar om att synliggöra nyttan i en form som går att jämföra med andra samhällskostnader. Utan en sådan siffra blir naturens nytta lätt noll i en budget.',
          'Det finns flera metoder: marknadspriser, ersättningskostnad och betalningsvilja. Vilken metod som används påverkar resultatet och måste därför redovisas tydligt.',
          'En svaghet är att långsiktiga och svårmätta värden hamnar i skymundan. Därför kompletteras värderingen ofta med etiska och ekologiska bedömningar.',
          'Vissa ekosystemtjänster kan mätas direkt på en marknad, som virke och grödor. Andra, som pollinering, saknar marknad och måste värderas indirekt, till exempel genom vad en sämre skörd skulle kosta.',
          'Värderingen påverkar vilka beslut som fattas, eftersom det som inte syns i kalkylen lätt prioriteras bort. Samtidigt kan en alltför snäv prissättning dölja värden som inte går att omsätta i pengar.',
        ],
      },
      {
        heading: 'Hållbar utveckling',
        paragraphs: [
          'Hållbar utveckling innebär att möta dagens behov utan att äventyra kommande generationers möjligheter. Det kräver att ekologiska, sociala och ekonomiska perspektiv vägs samman.',
          'Biologisk mångfald är en förutsättning för resilienta system. Därför är bevarande inte en separat fråga utan en del av ekonomisk och social hållbarhet.',
          'Hållbar utveckling vilar på tre delar: ekologisk, social och ekonomisk hållbarhet. De kan dra i olika riktningar, och en avvägning mellan dem är ofta det svåraste steget.',
          'Förnybara resurser är bara hållbara om uttaget understiger återväxten. Samma princip gäller utsläpp, som inte får överstiga den takt naturen kan ta hand om dem.',
          'FN:s globala mål sammanfattar arbetet i sjutton mål som hänger samman. Målen är politiska åtaganden och anger riktning, men varje land avgör själv hur de ska nås.',
        ],
      },
    ],
    concepts: [
      { term: 'ekosystemtjänst', text: 'Nytta som människor får från ekosystem.' },
      { term: 'reglerande tjänst', text: 'Ekosystemtjänst som reglerar klimat, vatten eller pollinering.' },
      { term: 'resiliens', text: 'Förmågan att återhämta sig efter störning.' },
      { term: 'hållbar utveckling', text: 'Utveckling som möter dagens behov utan att äventyra kommande generationer.' },
      { term: 'pollinering', text: 'Överföring av pollen som möjliggör fröbildning.' },
    ],
    example: {
      title: 'Genomfört exempel: värdera en tjänst',
      steps: [
        { label: '1. Välj tjänst', text: 'Pollinering i ett jordbrukslandskap.' },
        { label: '2. Beskriv nyttan', text: 'Skörd av bär och frukt ökar med insekter.' },
        { label: '3. Bedöm hot', text: 'Monokultur och bekämpningsmedel minskar insekter.' },
        { label: '4. Föreslå åtgärd', text: 'Blommande kantzoner och minskad besprutning.' },
        { label: '5. Slutsats', text: 'Åtgärden ger både ekologisk och ekonomisk nytta.' },
      ],
    },
    connections: [
      'Ekosystemtjänster knyter ihop ekologi med ekonomi och politik och ger argument för bevarande.',
      'Kapitlet förbereder arbetet med hållbar samhällsplanering och biologins roll i samhällsdebatten.',
    ],
    summary: [
      'Ekosystemtjänster delas in i försörjande, reglerande, kulturella och stödjande tjänster och kan värderas på olika sätt.',
      'Hållbar utveckling väger ekologiska, sociala och ekonomiska perspektiv, och mångfald ger systemen resiliens.',
    ],
    exam: [
      'Kunna ge exempel på fyra typer av ekosystemtjänster.',
      'Kunna förklara varför pollinering är viktig.',
      'Kunna diskutera för- och nackdelar med ekonomisk värdering.',
      'Kunna förklara vad resiliens innebär.',
      'Kunna redogöra för hållbar utveckling.',
      'Kunna resonera om varför mångfald är en förutsättning för hållbarhet.',
    ],
    process: {
      title: 'Värdera en ekosystemtjänst',
      steps: [
        { label: '1. Bestäm tjänsten', text: 'Avgränsa vilken nytta som ska värderas, som pollinering av grödor eller vattenrening i en våtmark. Tydlig avgränsning krävs för att kunna mäta något.' },
        { label: '2. Mät den fysiskt', text: 'Ta reda på hur mycket tjänsten bidrar med, till exempel antal pollinerade blommor eller mängd renat vatten. Först därefter går det att sätta ett värde.' },
        { label: '3. Välj värderingsmetod', text: 'Vissa tjänster kan prissättas via marknaden, medan andra kräver andra metoder, som resekostnader eller betalningsvilja. Metoden ska passa tjänstens karaktär.' },
        { label: '4. Räkna med alternativet', text: 'Jämför med vad det skulle kosta att ersätta tjänsten tekniskt, som att bygga ett reningsverk i stället för att behålla våtmarken. Det ger en jämförbar kostnad.' },
        { label: '5. Redovisa osäkerheten', text: 'Värderingar bygger på antaganden och blir aldrig exakta. Osäkerheten ska redovisas öppet så att beslutsfattare vet hur säkra siffrorna är.' },
        { label: '6. Använd i beslut', text: 'Vägen från värdering till beslut går via politiska avvägningar, där även fördelning och etik vägs in. En prissatt tjänst är ett underlag, inte ett färdigt beslut.' },
      ],
      note: 'Ekosystemtjänster kan värderas i pengar, men inte alla värden fångas av priser. Naturens kulturella och existentiella värden kräver andra former av bedömning.',
    },
    model: {
      title: 'Modell: ekosystemtjänsternas värde',
      formula: 'värde = fysisk nytta × värderingsmetod',
      symbols: [
        { symbol: 'försörjande tjänst', meaning: 'nytta i form av varor, som mat, virke och dricksvatten' },
        { symbol: 'reglerande tjänst', meaning: 'nytta i form av processer, som vattenrening, pollinering och klimatreglering' },
        { symbol: 'kulturell tjänst', meaning: 'nytta i form av upplevelser, rekreation och hälsa' },
        { symbol: 'ersättningskostnad', meaning: 'kostnaden för att ersätta tjänsten med en teknisk lösning' },
      ],
      note: 'En vanlig invändning mot värdering är att den kan göra naturen till en vara. Förespråkare svarar att värderingen synliggör nyttor som annars lätt räknas som noll i beslut.',
    },
    misconceptions: [
      { myth: 'Ekosystemtjänster är detsamma som naturresurser.', correction: 'Naturresurser är material och energi, medan ekosystemtjänster även omfattar processer som pollinering och vattenrening. Tjänsterna är nyttor, inte bara varor.' },
      { myth: 'Naturen har ett pris som är objektivt sant.', correction: 'Värderingar beror på metod och antaganden och varierar mellan studier. Priset är ett hjälpmedel för beslut, inte ett mått på naturens egentliga värde.' },
      { myth: 'Hållbar utveckling betyder att inget får förändras.', correction: 'Hållbar utveckling handlar om att förändra utan att förstöra förutsättningarna för kommande generationer. Utveckling och bevarande utesluter inte varandra.' },
      { myth: 'Teknik kan alltid ersätta förlorade ekosystemtjänster.', correction: 'Vissa tjänster kan ersättas, som vattenrening, men till hög kostnad. Andra, som pollinering och biologisk mångfald, har ingen rimlig teknisk ersättning.' },
    ],

    pitfall: {
      myth: 'Att ekosystemtjänster bara handlar om mat och virke och att hållbarhet enbart är en miljöfråga.',
      correction: 'Tjänsterna omfattar även reglering och kultur, och hållbarhet kräver sociala och ekonomiska perspektiv.',
    },
    inquiry: 'Kartlägg ekosystemtjänster i närområdet och föreslå hur en av dem kan stärkas.',
    assessment: 'Du visar att du kan området när du kan värdera ekosystemtjänster och resonera om hållbarhet.',
  },

  'Bioteknik, bioetik och forskning': {
    figures: ['genteknik'],
    intro: [
      'Bioteknik använder levande organismer eller deras delar för att producera varor och tjänster. Tillämpningarna sträcker sig från medicin och livsmedel till industri och miljöteknik.',
      'I det här kapitlet lär du dig om biotekniska metoder, etiska frågor och hur biologisk forskning granskas.',
    ],
    parts: [
      {
        heading: 'Metoder',
        paragraphs: [
          'Med genteknik kan gener föras in i organismer, och med CRISPR kan arvsmassan ändras precist. Bakterier och jäst används för att producera insulin, enzymer och biobränsle.',
          'DNA-analys används i sjukvård, kriminalteknik och miljöövervakning. Metoderna kräver kontroller och referensprover för att undvika felaktiga slutsatser.',
          'Bioteknikens metoder bygger på att flytta, kopiera eller ändra arvsmassa. Gemensamt är att de kräver noggranna kontroller, eftersom små förändringar kan få stora effekter i organismen.',
          'Vid genteknik används ofta en vektor, en liten DNA-ring som förs in i en cell och där börjar producera ett protein. Bakterier används flitigt eftersom de delar sig snabbt och är lätta att odla.',
          'PCR gör det möjligt att kopiera små mängder DNA till mätbara nivåer. Tekniken används vid diagnostik, i livsmedelskontroll och i kriminaltekniska undersökningar.',
        ],
      },
      {
        heading: 'Etiska frågor',
        paragraphs: [
          'Frågor om integritet, samtycke och rättvisa blir centrala när tekniken blir billigare. Vem äger genetisk information, och ska den få användas vid försäkring eller anställning?',
          'Försiktighetsprincipen innebär att osäkerhet om risk ska leda till försiktighet, men den måste vägas mot nyttan av att behandla sjukdomar. Därför behövs öppen diskussion med flera perspektiv.',
          'En central etisk fråga är skillnaden mellan att behandla sjukdom och att förbättra egenskaper. Ju längre från sjukdom tillämpningen ligger, desto starkare blir invändningarna.',
          'En annan fråga gäller ärftlighet: ändringar i könsceller förs vidare till kommande generationer, som inte kunnat samtycka. Därför är tröskeln för sådana ingrepp högre än för behandling av en enskild patient.',
          'Rättvisefrågan handlar om vem som får tillgång till tekniken. Om behandlingen är dyr uppstår skillnader som riskerar att gå i arv, vilket gör prissättning och offentlig finansiering till etiska frågor.',
        ],
      },
      {
        heading: 'Forskning och granskning',
        paragraphs: [
          'Biologisk forskning publiceras efter granskning av andra forskare och ska kunna upprepas. Resultat som inte kan reproduceras väger lätt, även om de fått stor uppmärksamhet.',
          'Källor ska granskas kritiskt: vem har finansierat studien, hur stor är den och är slutsatsen rimlig i förhållande till data? Informationssökning och argumentation är därför lika viktiga som själva resultatet, både i skolarbeten och i samhällsdebatten.',
          'Vetenskaplig kunskap bygger på att resultat redovisas öppet, så att andra kan granska metod och slutsatser. Hemliga data kan inte kontrolleras och räknas därför inte som vetenskapligt stöd.',
          'Peer review innebär att oberoende forskare bedömer arbetet före publicering. Granskningen fångar många brister men garanterar inte att resultatet håller, eftersom den inte upprepar försöket.',
          'Reproducerbarhet är ett av de starkaste kriterierna på tillförlitlighet. När oberoende forskargrupper får samma resultat med samma metod blir slutsatsen betydligt säkrare.',
        ],
      },
    ],
    concepts: [
      { term: 'bioteknik', text: 'Användning av levande organismer eller deras delar för nyttiga produkter.' },
      { term: 'CRISPR', text: 'Genteknisk metod för att ändra DNA på en bestämd plats.' },
      { term: 'försiktighetsprincipen', text: 'Att vara försiktig när risker är osäkra.' },
      { term: 'reproducerbarhet', text: 'Att en studie kan upprepas med liknande resultat.' },
      { term: 'peer review', text: 'Granskning av forskning av andra forskare före publicering.' },
    ],
    example: {
      title: 'Genomfört exempel: granska ett påstående',
      steps: [
        { label: '1. Hitta källan', text: 'Vem står bakom och är studien publicerad?' },
        { label: '2. Granska metoden', text: 'Hur många deltagare och vilken kontroll fanns?' },
        { label: '3. Läs resultatet', text: 'Stödjer data slutsatsen i rubriken?' },
        { label: '4. Sök alternativ', text: 'Finns andra studier med liknande resultat?' },
        { label: '5. Slutsats', text: 'Påståendet bedöms utifrån samlad evidens, inte en enskild studie.' },
      ],
    },
    connections: [
      'Bioteknik knyter ihop genetik med medicin, livsmedel och samhällsetik och tränar källkritisk granskning.',
      'Kapitlet avslutar åk 9 och förbereder gymnasiet.',
    ],
    summary: [
      'Bioteknik används för läkemedel, livsmedel och analys, och CRISPR möjliggör precisa ändringar i arvsmassan.',
      'Etiska frågor om integritet och rättvisa måste hanteras öppet, och forskning ska granskas och kunna upprepas.',
    ],
    exam: [
      'Kunna ge tre tillämpningar av bioteknik.',
      'Kunna förklara vad CRISPR används till.',
      'Kunna ge två etiska frågor om genetisk information.',
      'Kunna förklara vad försiktighetsprincipen innebär.',
      'Kunna förklara varför reproducerbarhet är viktigt.',
      'Kunna granska ett vetenskapligt påstående kritiskt.',
    ],
    process: {
      title: 'Granska en bioteknisk studie steg för steg',
      steps: [
        { label: '1. Läs frågan', text: 'Ta reda på vilken fråga studien ställer och vilken organism som undersökts. En otydlig fråga gör resultatet svårt att tolka, oavsett hur avancerad metoden är.' },
        { label: '2. Kontrollera metoden', text: 'Granska hur DNA ändrades och hur man säkerställde att ändringen hamnade på rätt plats. Kontroller mot oavsiktliga ändringar är avgörande för säkerheten.' },
        { label: '3. Granska kontrollerna', text: 'Jämför försöksgrupp med kontrollgrupp som behandlats likadant utom i den avgörande detaljen. Utan kontroll går effekten inte att skilja från slumpen.' },
        { label: '4. Pröva om resultatet upprepas', text: 'Se om andra forskare fått samma resultat med samma metod. Ett enskilt försök väger lätt, medan upprepade resultat ger starkt stöd.' },
        { label: '5. Väg nytta mot risk', text: 'Jämför nyttan för patienter eller miljö med riskerna för oavsiktliga effekter. Bedömningen ska bygga på data, inte på förväntningar.' },
        { label: '6. Pröva etiskt och juridiskt', text: 'Kontrollera om studien haft etiskt tillstånd och följt reglerna för genteknik. Etisk prövning skyddar både försökspersoner och samhället.' },
      ],
      note: 'Bioteknik omfattar all användning av levande organismer eller deras delar för att göra produkter eller tjänster. Genteknik är en delmängd där arvsmassan ändras medvetet.',
    },
    model: {
      title: 'Modell: från gen till produkt',
      formula: 'gen → vektor → värdorganism → produkt → prövning',
      symbols: [
        { symbol: 'vektor', meaning: 'bärare som för in en gen i en cell, till exempel ett plasmido' },
        { symbol: 'värdorganism', meaning: 'organism som tar emot genen och producerar proteinet' },
        { symbol: 'PCR', meaning: 'metod som kopierar en bestämd DNA-sekvens många gånger' },
        { symbol: 'etikprövning', meaning: 'oberoende granskning av om en studie är försvarbar och laglig' },
      ],
      note: 'Samma teknik kan användas för att tillverka livsviktiga läkemedel och för ändamål som många motsätter sig. Därför avgör inte tekniken ensam vad som är acceptabelt, utan tillämpningen.',
    },
    misconceptions: [
      { myth: 'Bioteknik är samma sak som genteknik.', correction: 'Bioteknik är ett brett begrepp som även omfattar traditionell förädling, jäsning och enzymteknik. Genteknik innebär att arvsmassan ändras medvetet.' },
      { myth: 'En gen bestämmer alltid en enda egenskap.', correction: 'De flesta egenskaper styrs av många gener och påverkas av miljön. Därför ger en ändrad gen sällan ett förutsägbart resultat i sig.' },
      { myth: 'Forskning som publicerats är alltid korrekt.', correction: 'Publicering innebär att studien granskats, inte att resultatet är säkert. Fel upptäcks ofta först när andra forskare försöker upprepa studien.' },
      { myth: 'Etik är något som läggs till efter att forskningen är klar.', correction: 'Etiska bedömningar görs innan studien börjar och följer arbetet genom hela processen. De styr vilka frågor som får ställas och hur resultaten får användas.' },
    ],

    pitfall: {
      myth: 'Att en enskild studie bevisar ett samband och att all bioteknik är riskfri.',
      correction: 'Slutsatser behöver stöd av flera studier, och bioteknikens risker måste bedömas från fall till fall.',
    },
    inquiry: 'Granska två nyhetsartiklar om bioteknik och bedöm deras stöd i evidens.',
    assessment: 'Du visar att du kan området när du kan beskriva bioteknik och föra ett underbyggt etiskt resonemang.',
  },

  'Jordbruk, livsmedel och biologisk produktion': {
    figures: ['jordbruk'],
    intro: [
      'Jordbruket bygger på biologiska processer: fotosyntes, näringsämnen, pollinering och avel. Hur produktionen bedrivs påverkar biologisk mångfald, klimat och vattenmiljö.',
      'I det här kapitlet lär du dig hur livsmedel produceras och bedöma lösningar för en hållbar produktion.',
    ],
    parts: [
      {
        heading: 'Växtproduktion',
        paragraphs: [
          'Grödor behöver ljus, vatten och näringsämnen, och avkastningen påverkas av jordmån, jordbearbetning och växtskydd. Övergödning uppstår när näringsämnen läcker till vattendrag.',
          'Varierad växtföljd minskar sjukdomar och behovet av växtskyddsmedel. Ekologisk odling använder inte syntetiska bekämpningsmedel och ställer därför andra krav på planering.',
          'Växtodling bygger på att ge grödan rätt förutsättningar: ljus, vatten, näring och en jord som går att bearbeta. Varje faktor kan bli begränsande och avgör därmed skörden.',
          'Växtföljd innebär att olika grödor odlas i tur på samma fält. Det bryter sjukdomar och skadedjur som är knutna till en viss gröda och minskar behovet av bekämpning.',
          'Baljväxter har bakterier i rotknölar som binder kvävgas från luften. Därför kan de lämna kvar kväve i marken till nästa gröda och minska behovet av konstgödsel.',
        ],
      },
      {
        heading: 'Djurproduktion och avel',
        paragraphs: [
          'Djurhållning kräver foder, vatten, hälsovård och god miljö. Animaliska livsmedel har ofta större resursbehov per energienhet än vegetabiliska, eftersom energi förloras i näringskedjan.',
          'Avel kan förbättra produktivitet men minskar variationen om få individer används. Därför är bevarandet av lantraser och genetisk variation viktigt för framtida motståndskraft.',
          'Avel går ut på att välja ut djur med önskvärda egenskaper och låta dem få avkomma. Över många generationer förskjuts då egenskaper som tillväxt, mjölkavkastning eller motståndskraft mot sjukdomar.',
          'Ensmidig avel kan ge problem när miljön förändras, eftersom variationen minskar. Därför bevars ofta äldre lantraser, som bär egenskaper dagens produktionsdjur saknar.',
          'Djurvälfärd handlar om att djuren ska kunna utföra sina naturliga beteenden och slippa stress och skada. God djurvälfärd är också en förutsättning för god produktion och låg sjukdomsfrekvens.',
        ],
      },
      {
        heading: 'Livsmedel och hållbarhet',
        paragraphs: [
          'Matsvinn uppstår genom hela kedjan från odling till hushåll. Att minska svinnet sparar resurser mer än vad många förändringar i produktionen gör.',
          'Konsumentval påverkar produktionen, men valmöjligheter beror på pris, tillgänglighet och kunskap. Därför behövs både individuella förändringar och strukturella åtgärder.',
          'Livsmedlets väg från åker till tallrik omfattar odling, transport, förädling, lagring och tillagning. Varje steg använder energi och resurser som påverkar den totala belastningen.',
          'Animaliska livsmedel kräver i regel mer mark och vatten än vegetabiliska, eftersom energi förloras i varje steg i näringskedjan. Samtidigt kan betesdjur nyttja mark som inte går att odla.',
          'Matsvinn uppstår i alla led, från skörd till hushåll, och står för en betydande del av utsläppen. Att ta tillvara rester och planera inköp minskar belastningen utan att sänka näringsvärdet.',
          'Förädling och transport står för en växande andel av livsmedlets belastning, särskilt för produkter som fraktas långt eller kyls hela vägen. Att välja säsongens och närodlade varor minskar behovet av lagring och transporter. För animaliska produkter är själva produktionen oftast det största steget.',
        ],
      },
    ],
    concepts: [
      { term: 'växtföljd', text: 'Att odla olika grödor i tur och ordning på samma fält.' },
      { term: 'övergödning', text: 'Näringstillförsel som ger överdriven växttillväxt i vatten.' },
      { term: 'matsvinn', text: 'Livsmedel som produceras men inte äts.' },
      { term: 'lantras', text: 'Gammal lokal husdjursras som bevaras för variationens skull.' },
      { term: 'näringskedja', text: 'Serie av organismer där varje led äter det föregående.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en produktionsförändring',
      steps: [
        { label: '1. Välj åtgärd', text: 'Odla fånggröda efter skörd.' },
        { label: '2. Beskriv nyttan', text: 'Minskat näringsläckage och bättre jord.' },
        { label: '3. Bedöm kostnaden', text: 'Extra utsäde och arbetstid.' },
        { label: '4. Väg in effekter', text: 'Bättre vattenkvalitet och mindre övergödning.' },
        { label: '5. Slutsats', text: 'Åtgärden bedöms över hela kedjan och följs upp.' },
      ],
    },
    connections: [
      'Jordbruket knyter ihop ekologi, kemi och samhällsekonomi och ger konkreta exempel på hållbarhet.',
      'Kapitlet sammanfattar åk 9:s arbete med människan i ekosystemet.',
    ],
    summary: [
      'Växtproduktion kräver ljus, vatten och näring, och växtföljd minskar sjukdomar. Läckage av näring ger övergödning.',
      'Djurproduktion har stort resursbehov, och avel minskar variationen om den blir ensidig. Minskat matsvinn sparar resurser i hela kedjan.',
    ],
    exam: [
      'Kunna förklara varför växtföljd används.',
      'Kunna förklara hur övergödning uppstår.',
      'Kunna ge tre krav för god djurhållning.',
      'Kunna förklara varför lantraser bevaras.',
      'Kunna ge exempel på åtgärder mot matsvinn.',
      'Kunna resonera om hållbar livsmedelsproduktion.',
    ],
    process: {
      title: 'Följ näringen genom ett jordbruk',
      steps: [
        { label: '1. Växten tar upp näring', text: 'Grödan tar upp kväve, fosfor och kalium från marken via rötterna. Näringen byggs in i biomassa som sedan skördas eller blir foder.' },
        { label: '2. Skörden förs bort', text: 'När grödan skördas lämnar näringen fältet, och marken blir fattigare på de ämnen som förts bort. Utan återförsel minskar skördarna över tid.' },
        { label: '3. Näringen återförs', text: 'Gödsel, stallgödsel eller kvävefixerande grödor för tillbaka näring till marken. Växtföljd med baljväxter minskar behovet av konstgödsel.' },
        { label: '4. Djuren omvandlar fodret', text: 'Djur omvandlar foder till kött och mjölk, men förlorar energi i varje steg. Därför kräver animaliska livsmedel oftast mer mark och vatten än vegetabiliska.' },
        { label: '5. Läckage uppstår', text: 'Överskott av näring läcker ut i vattendrag och ger övergödning. Skyddszoner längs vatten och anpassad gödsling minskar läckaget.' },
        { label: '6. Kretsloppet sluts', text: 'Matrester och avfall kan bli biogas eller gödsel som förs tillbaka till jorden. Ju kortare och tätare kretslopp, desto mindre näring förloras.' },
      ],
      note: 'Ett jordbruk kan vara effektivt per hektar eller per kilo mat, och de två måtten pekar ibland åt olika håll. Därför krävs flera mått för att bedöma om produktionen är hållbar.',
    },
    model: {
      title: 'Modell: näringsbalans på en gård',
      formula: 'balans = tillförd näring − bortförd näring',
      symbols: [
        { symbol: 'växtföljd', meaning: 'att odla olika grödor i tur för att hålla marken bördig och bryta skadeangrepp' },
        { symbol: 'kvävefixering', meaning: 'baljväxters bakterier som binder kvävgas och gör den användbar för växten' },
        { symbol: 'stallgödsel', meaning: 'gödsel från djur som återför näring till åkern' },
        { symbol: 'läckage', meaning: 'näring som lämnar gården med vatten och bidrar till övergödning' },
      ],
      note: 'En gård med djur men utan egen foderproduktion får ofta ett näringsöverskott, eftersom fodret importeras. Det är en vanlig orsak till läckage i områden med intensiv djurhållning.',
    },
    misconceptions: [
      { myth: 'Ekologisk odling använder inga bekämpningsmedel och har därför alltid mindre miljöpåverkan.', correction: 'Ekologisk odling använder tillåtna medel och kan kräva mer mark för samma skörd. Miljöpåverkan beror på hela systemet, inte på en enskild åtgärd.' },
      { myth: 'Konstgödsel är alltid skadligt.', correction: 'Konstgödsel ger näring som växterna behöver, men överskott kan läcka ut. Skadan beror på mängd, tidpunkt och hur gödslingen utförs, inte på medlet i sig.' },
      { myth: 'Djurproduktion är alltid sämre för miljön än växtodling.', correction: 'Djur kan utnyttja mark som inte går att odla, som betesmark och restprodukter. Effekten beror på vad djuren äter och hur produktionen är upplagd.' },
      { myth: 'Matsvinn är ett problem bara för hushållens ekonomi.', correction: 'Matsvinn innebär att mark, vatten och energi använts utan nytta. Därför är minskat svinn en av de mest effektiva klimatåtgärderna i livsmedelskedjan.' },
    ],

    pitfall: {
      myth: 'Att ekologisk odling alltid ger mindre miljöpåverkan per producerad mängd och att matsvinn bara är ett hushållsproblem.',
      correction: 'Miljöpåverkan beror på hela systemet, och svinn uppstår i alla led från odling till konsument.',
    },
    inquiry: 'Jämför två livsmedels resursbehov och föreslå en förändring som minskar påverkan i din vardag.',
    assessment: 'Du visar att du kan området när du kan förklara biologisk produktion och bedöma hållbarhet.',
  },
};
