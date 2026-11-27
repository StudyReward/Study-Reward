// Biologi – nivå 1 (Gy25) med färdigskrivna kapitel.
//
// Kapitel 1 följer den underkapitelstruktur som hör till cellen: från cellens
// kemi och celltyper till organeller, transport, arvsmassa, ämnesomsättning,
// celldelning och vävnader. Övriga kapitel fördjupar genetik, evolution,
// organismers samspel, ekosystem, mångfald och biologiskt arbetssätt.

export const biologi1 = {
  'cellens-uppbyggnad': {
    title: 'Cellens uppbyggnad och funktion',
    summary:
      'Alla organismer är uppbyggda av celler. Kapitlet går från livets kemi och celltyper till organeller, membran, arvsmassa, ämnesomsättning och hur celler bildar vävnader.',
    concepts: ['cell', 'organell', 'cellmembran', 'prokaryot', 'eukaryot'],
    intro: [
      'Cellen är den minsta enhet som kan kallas levande. Inuti cellen pågår hela tiden kemiska reaktioner som bygger upp, bryter ned och reglerar.',
      'Kapitlet är indelat i tio underkapitel. Tillsammans ger de en helhetsbild av hur en cell är byggd och hur delarna samverkar.',
      'Ett genomgående tema är att struktur och funktion hör ihop: varje organells form och läge förklarar vad den gör i cellen.',
    ],
    parts: [
      {
        heading: '1. Vad är en cell?',
        paragraphs: [
          'En cell är en avgränsad enhet fylld av vattenlösning, där ämnen byggs upp och bryts ned. Cellen avgränsas av ett membran som reglerar vad som passerar in och ut.',
          'Cellens byggstenar är vatten, proteiner, lipider, kolhydrater och nukleinsyror. Dessa molekyler sätts samman till strukturer som membran, ribosomer och enzymer.',
          'Alla celler delar tre grunddrag: ett membran, ett inre vattenbaserat utrymme och arvsmassa som styr cellens funktioner. Det gäller både encelliga bakterier och cellerna i en människa.',
        ],
      },
      {
        heading: '2. Prokaryota och eukaryota celler',
        paragraphs: [
          'Prokaryota celler saknar membranomslutna organeller och har arvsmassan samlad i en nukleoid. Bakterier och arkéer är prokaryoter.',
          'Eukaryota celler har ett cellkärna med membran och en rad organeller, bland annat mitokondrier och endoplasmatiskt retikulum. Svampar, växter och djur är eukaryoter.',
          'Storleken skiljer sig: prokaryota celler är oftast 1–5 mikrometer, medan eukaryota celler är 10–100 mikrometer. Den inre membranstrukturen gör att eukaryota celler kan utföra fler specialiserade uppgifter samtidigt.',
        ],
      },
      {
        heading: '3. Cellens organeller',
        paragraphs: [
          'Cellkärnan innehåller DNA och styr vilka proteiner som tillverkas. Ribosomerna är platsen för proteinsyntesen och finns både fria i cytoplasman och bundna till endoplasmatiskt retikulum.',
          'Mitokondrien producerar ATP genom cellandning. Det grova endoplasmatiska retikulumet tillverkar och transporterar proteiner, medan det glatta retikulumet bildar lipider och avgiftar ämnen.',
          'Golgiapparaten sorterar och packar proteiner. Lysosomer bryter ned molekyler och skadade strukturer. Växtceller har dessutom kloroplaster för fotosyntes, en stor vakuol och en cellvägg av cellulosa.',
        ],
      },
      {
        heading: '4. Cellmembran och transport',
        paragraphs: [
          'Cellmembranet är ett dubbellager av fosfolipider med inbyggda proteiner. Det är selektivt permeabelt, vilket betyder att vissa ämnen passerar lätt och andra inte alls.',
          'Passiv transport sker med koncentrationsgradienten och kräver ingen energi. Diffusion och osmos är exempel, där vatten rör sig mot högre koncentration av lösta ämnen.',
          'Aktiv transport går mot gradienten och kräver ATP, till exempel natrium-kaliumpumpen. Större molekyler transporteras i vesiklar genom endocytos och exocytos.',
        ],
      },
      {
        heading: '5. DNA och arvsmassa',
        paragraphs: [
          'DNA är byggt av två komplementära strängar i en dubbelspiral. Baserna A, T, G och C parar sig enligt A–T och G–C, vilket gör det möjligt att kopiera informationen exakt.',
          'En gen är en sekvens av baser som beskriver ett protein eller en funktionell RNA-molekyl. Arvsmassan i en eukaryot cell finns i cellkärnan och, i mindre omfattning, i mitokondrier och kloroplaster.',
          'Kromosomerna består av DNA lindat kring proteiner. Antalet kromosomer varierar mellan arter men är konstant inom en art, hos människan 46.',
        ],
      },
      {
        heading: '6. Proteinsyntes',
        paragraphs: [
          'Proteinsyntesen sker i två steg. Först kopieras genens DNA till mRNA i cellkärnan, vilket kallas transkription.',
          'Därefter läses mRNA av ribosomen tre baser i taget. Varje kodon motsvarar en aminosyra, och aminosyrorna kopplas samman till en polypeptidkedja.',
          'Proteinet veckas sedan till sin funktionella form. Veckningen påverkas av aminosyrornas egenskaper och av cellens miljö, och felaktig veckning kan ge sjukdomar.',
        ],
      },
      {
        heading: '7. Cellandning',
        paragraphs: [
          'I cellandningen bryts glukos ned under syretillförsel och energi frigörs som ATP. Reaktionen kan sammanfattas som att glukos och syre ger koldioxid, vatten och energi.',
          'Glykolysen sker i cytoplasman, medan citronsyracykeln och elektrontransportkedjan sker i mitokondrien. Merparten av ATP bildas i elektrontransportkedjan.',
          'ATP är cellens energivaluta. Energin används för att bygga molekyler, transportera ämnen och utföra rörelse. Utan syre kan cellen tillfälligt använda jäsning, men då bildas betydligt mindre ATP.',
        ],
      },
      {
        heading: '8. Fotosyntes',
        paragraphs: [
          'I fotosyntesen används ljusenergi för att bygga glukos av koldioxid och vatten, samtidigt som syre bildas. Reaktionen sker i kloroplasterna hos växter och alger.',
          'Ljusreaktionerna fångar energi och bildar ATP och NADPH. I kalvincykeln används energin för att binda koldioxid till socker.',
          'Fotosyntes och cellandning är kopplade i ett kretslopp: fotosyntesen binder energi och kol, medan cellandningen frigör energi och återför koldioxid till atmosfären.',
        ],
      },
      {
        heading: '9. Celldelning',
        paragraphs: [
          'Vid mitos delas cellen så att två genetiskt identiska dotterceller bildas. Delningen används för tillväxt, läkning och ersättning av celler.',
          'Mitos har flera faser: kromosomerna kondenseras, de dras isär till varsin pol och cellen delas slutligen i två. Före delningen har DNA kopierats i S-fasen.',
          'Vid meios bildas könsceller med halverat kromosomantal. Meios ger genetisk variation genom överkorsning och slumpmässig fördelning av kromosomer.',
        ],
      },
      {
        heading: '10. Från celler till vävnader och organ',
        paragraphs: [
          'Celler med liknande funktion bildar vävnader. Epitelvävnad täcker ytor, muskelvävnad drar ihop sig, nervvävnad leder signaler och bindvävnad håller samman och stödjer.',
          'Flera vävnader bildar tillsammans ett organ, till exempel hjärtat som innehåller muskel-, nerv- och bindvävnad. Organen samverkar i organsystem.',
          'Cellernas specialisering styrs av vilka gener som är aktiva. Alla celler i en organism har i princip samma arvsmassa, men olika gener uttrycks i olika vävnader.',
        ],
      },
    ],
    model: {
      title: 'Modell: eukaryot cell',
      formula: 'cellmembran → cytoplasma → organeller → cellkärna med DNA',
      symbols: [
        { symbol: 'cellkärna', meaning: 'rum för DNA och reglering av genuttryck' },
        { symbol: 'mitokondrie', meaning: 'plats för cellandning och ATP-produktion' },
        { symbol: 'ribosom', meaning: 'plats där proteiner byggs' },
        { symbol: 'kloroplast', meaning: 'plats för fotosyntes hos växtceller' },
      ],
      note: 'En modell av cellen är en förenkling. Verkliga celler har tusentals proteiner och ständigt pågående reaktioner som en ritning inte kan visa.',
    },
    process: {
      title: 'Undersök en cell i mikroskop',
      steps: [
        { label: '1. Förbered preparatet', text: 'Lägg ett tunt snitt eller en droppe prov på objektglaset och täck med täckglas.' },
        { label: '2. Börja på låg förstoring', text: 'Ställ in skärpan på lägsta förstoringen innan du byter till högre.' },
        { label: '3. Orientera dig', text: 'Identifiera cellmembran, cytoplasma och eventuell cellkärna eller cellvägg.' },
        { label: '4. Jämför', text: 'Jämför cellens struktur med en känd modell och notera skillnader.' },
        { label: '5. Dokumentera', text: 'Rita av och ange förstoring samt vilken växt- eller djurvävnad provet kommer från.' },
      ],
      note: 'Mikroskopet visar struktur, inte funktion. Slutsatser om vad en organell gör krävs det experiment eller jämförande studier för.',
    },
    example: {
      title: 'Genomräknat exempel: cellens storlek',
      steps: [
        { label: '1. Utgå från förstoringen', text: 'En cell avbildas i 400 gångers förstoring och mäter 4 mm på bilden.' },
        { label: '2. Dividera med förstoringen', text: '4 mm / 400 = 0,01 mm.' },
        { label: '3. Gör om till mikrometer', text: '0,01 mm = 10 µm.' },
        { label: '4. Kontrollera', text: '10 µm är en rimlig storlek för en djurcell, medan en bakterie är mindre.' },
      ],
    },
    misconceptions: [
      { myth: 'Bakterier har en cellkärna.', correction: 'Prokaryota celler saknar membranomsluten cellkärna. Arvsmassan ligger i nukleoiden.' },
      { myth: 'Växtceller saknar mitokondrier eftersom de har kloroplaster.', correction: 'Växtceller har både mitokondrier och kloroplaster. Fotosyntes och cellandning pågår parallellt.' },
      { myth: 'Cellmembranet är en fast vägg som allt passerar fritt genom.', correction: 'Membranet är selektivt permeabelt och reglerar transporten med proteiner och vesiklar.' },
      { myth: 'Alla celler i kroppen har olika DNA.', correction: 'Cellerna har i princip samma arvsmassa. Skillnaden ligger i vilka gener som är aktiva.' },
    ],
    exam: [
      'Kunna redogöra för skillnaden mellan prokaryota och eukaryota celler.',
      'Kunna namnge organellerna och deras funktioner.',
      'Kunna förklara passiv och aktiv transport över membranet.',
      'Kunna beskriva DNA:s uppbyggnad och kopiering.',
      'Kunna sammanfatta cellandning och fotosyntes.',
      'Kunna förklara skillnaden mellan mitos och meios.',
      'Kunna beskriva hur celler bildar vävnader och organ.',
    ],
    inquiry: 'Mikroskopera lökepidermis och ett prov från din kind och jämför cellernas struktur.',
    assessment:
      'Du visar att du kan området när du kan koppla varje organells struktur till dess funktion och förklara hur cellens delar samverkar.',
  },

  'dna-gener-proteinsyntes': {
    title: 'DNA, gener och proteinsyntes',
    summary:
      'Kapitlet fördjupar hur arvsmassan kopieras, uttrycks och kan förändras. Replikation, transkription, translation och mutationer är centrala begrepp.',
    concepts: ['replikation', 'transkription', 'translation', 'mutation', 'genuttryck'],
    intro: [
      'DNA är cellens långtidslagring av information. Informationen måste kunna kopieras inför celldelning och läsas av vid behov.',
      'Kapitlet visar hur informationen flödar från DNA till protein och vad som händer när kopieringen eller avläsningen blir fel.',
    ],
    parts: [
      {
        heading: 'Replikation',
        paragraphs: [
          'Vid replikation öppnas dubbelspiralen och varje sträng fungerar som mall för en ny sträng. Resultatet blir två identiska DNA-molekyler.',
          'Basparningen A–T och G–C gör kopieringen exakt. Enzymet DNA-polymeras bygger den nya strängen och kontrollerar samtidigt att baserna passar.',
          'Replikationen sker före celldelningen. Fel som inte repareras blir mutationer och förs vidare till dottercellerna.',
        ],
      },
      {
        heading: 'Transkription och translation',
        paragraphs: [
          'I transkriptionen kopieras en gen till mRNA. Enzymet RNA-polymeras binder till genens start och bygger en komplementär RNA-sträng.',
          'mRNA lämnar cellkärnan och binds till en ribosom. Ribosomen läser tre baser i taget och kopplar till rätt aminosyra via tRNA.',
          'Translationen avslutas vid ett stoppkodon. Den färdiga polypeptiden veckas till ett protein, vars form avgör funktionen.',
        ],
      },
      {
        heading: 'Mutationer och genuttryck',
        paragraphs: [
          'En mutation är en förändring i DNA-sekvensen. Den kan uppstå vid kopiering, av strålning eller av kemiska ämnen.',
          'En punktmutation kan ge samma aminosyra, en annan aminosyra eller ett stopp i förtid. Effekten beror på var i genen förändringen sker.',
          'Alla gener är inte aktiva i alla celler. Genuttrycket regleras så att cellen tillverkar de proteiner som behövs för dess uppgift och miljö.',
        ],
      },
      {
        heading: 'Gener, alleler och nedärvning',
        paragraphs: [
          'En gen kan förekomma i olika varianter, alleler. En individ ärver en allel från varje förälder, och kombinationen avgör vilken egenskap som kommer till uttryck.',
          'Vid fullständig dominans döljer den dominanta allelen den recessiva i fenotypen, men den recessiva allelen kan föras vidare till avkomman. Genotypen beskriver individens alleler, fenotypen det som syns.',
          'Miljön påverkar hur generna uttrycks. Samma genotyp kan ge olika fenotyp beroende på näring, temperatur och andra faktorer, vilket gör ärftlighet och miljö svåra att skilja helt.',
        ],
      },
    ],
    model: {
      title: 'Modell: informationsflödet',
      formula: 'DNA → mRNA → protein',
      symbols: [
        { symbol: 'DNA', meaning: 'arvsmassa med baserna A, T, G och C' },
        { symbol: 'mRNA', meaning: 'budbärare som för informationen ut i cytoplasman' },
        { symbol: 'kodon', meaning: 'tre baser som motsvarar en aminosyra' },
        { symbol: 'tRNA', meaning: 'molekyl som levererar aminosyror till ribosomen' },
      ],
      note: 'Flödet DNA → RNA → protein kallas centraldogan. Det beskriver informationsflödet, inte hela regleringen av cellen.',
    },
    process: {
      title: 'Följ en gen från DNA till protein',
      steps: [
        { label: '1. Identifiera genen', text: 'Bestäm vilken sekvens som ska läsas och var genen börjar.' },
        { label: '2. Transkription', text: 'Bygg mRNA komplementärt till genens bassekvens.' },
        { label: '3. Transport', text: 'mRNA lämnar cellkärnan och söker upp en ribosom.' },
        { label: '4. Translation', text: 'Läs kodon för kodon och koppla rätt aminosyra till kedjan.' },
        { label: '5. Veckning', text: 'Beskriv hur polypeptiden veckas till en funktionell proteinstruktur.' },
      ],
      note: 'Ett kodon ger en aminosyra, men flera kodon kan ge samma aminosyra. Den genetiska koden är delvis redundant.',
    },
    example: {
      title: 'Genomräknat exempel: en punktmutation',
      steps: [
        { label: '1. Utgå från sekvensen', text: 'Ett kodon är GAA och ger aminosyran glutaminsyra.' },
        { label: '2. Ändra en bas', text: 'GAA byts till GUA, vilket ger aminosyran valin.' },
        { label: '3. Bedöm effekten', text: 'Proteinet får en annan aminosyra, vilket kan ändra veckning och funktion.' },
        { label: '4. Kontroll', text: 'Eftersom bara en bas ändrats är det en punktmutation, inte en förskjutning av läsramen.' },
      ],
    },
    misconceptions: [
      { myth: 'En mutation leder alltid till en sjukdom.', correction: 'Många mutationer ger ingen effekt alls, och en del kan vara fördelaktiga. Effekten beror på var och hur sekvensen ändras.' },
      { myth: 'Proteiner tillverkas direkt från DNA.', correction: 'DNA avläses först till mRNA, som sedan översätts till protein vid ribosomen.' },
      { myth: 'Alla gener är aktiva i alla celler.', correction: 'Genuttrycket regleras. Olika vävnader använder olika delar av arvsmassan.' },
      { myth: 'Replikation och transkription är samma process.', correction: 'Replikation kopierar hela DNA inför celldelning, medan transkription kopierar en enskild gen till mRNA.' },
    ],
    exam: [
      'Kunna beskriva replikationens princip.',
      'Kunna förklara transkription och translation.',
      'Kunna använda begreppen kodon och aminosyra.',
      'Kunna förklara vad en punktmutation är.',
      'Kunna redogöra för vad genuttryck innebär.',
      'Kunna resonera om mutationers möjliga effekter.',
    ],
    inquiry: 'Jämför en DNA-sekvens före och efter en mutation och avgör om aminosyran ändras.',
    assessment:
      'Du visar att du kan området när du kan följa informationsflödet från gen till protein och förklara varför en basändring kan få olika effekt.',
  },

  'evolution-naturligt-urval': {
    title: 'Evolution och naturligt urval',
    summary:
      'Kapitlet behandlar variation, ärftlighet och urval som drivkrafter bakom evolution. Begreppen anpassning, artbildning och släktskap förklaras.',
    concepts: ['variation', 'urval', 'anpassning', 'artbildning', 'släktskap'],
    intro: [
      'Evolution är förändring av populationers ärftliga egenskaper över generationer. Den sker i populationer, inte i enskilda individer.',
      'Kapitlet visar hur variation uppstår, hur urval påverkar den och hur nya arter kan bildas.',
    ],
    parts: [
      {
        heading: 'Variation och ärftlighet',
        paragraphs: [
          'Variation uppstår genom mutationer, könslig fortplantning och slumpmässig fördelning av kromosomer. Utan variation kan urval inte förändra en population.',
          'Egenskaper ärvs om de styrs av arvsmassan. Miljön påverkar hur egenskaper kommer till uttryck men förs inte vidare till nästa generation.',
          'Populationen är den enhet som evolverar. En individ anpassar sig inte i evolutionär mening, men populationens sammansättning kan förändras.',
        ],
      },
      {
        heading: 'Naturligt urval',
        paragraphs: [
          'Naturligt urval innebär att individer med egenskaper som passar miljön bättre får fler avkommor. Därmed ökar andelen av dessa egenskaper i populationen.',
          'Urvalet verkar på befintlig variation. Nya egenskaper uppstår inte för att de behövs, utan genom mutationer som sedan kan gynnas eller missgynnas.',
          'Sexuellt urval är en form av urval där egenskaper som ökar chansen att få partner gynnas, även om de kan innebära nackdelar i andra avseenden.',
        ],
      },
      {
        heading: 'Artbildning och släktskap',
        paragraphs: [
          'Artbildning sker när populationer isoleras från varandra och inte längre utbyter gener. Över tid kan skillnader bli så stora att de inte kan fortplanta sig med varandra.',
          'Släktskap studeras med jämförelser av arvsmassa, anatomi och fossila fynd. Ju fler likheter, desto närmare släktskap.',
          'Evolutionen är inte ett målstyrt förlopp. Den beskrivs bäst som en anpassning till rådande miljö, och miljön förändras ständigt.',
        ],
      },
      {
        heading: 'Bevis för evolution',
        paragraphs: [
          'Fossil visar att arter har förändrats och att många tidigare arter har dött ut. Lagerföljder gör det möjligt att placera fynden i tidsordning.',
          'Jämförande anatomi visar att organismer med olika funktioner kan ha liknande grundstruktur, som frambenen hos däggdjur. Likheter i arvsmassan ger dessutom ett mått på släktskap.',
          'Biogeografi, det vill säga hur arter är utbredda geografiskt, stämmer med evolutionära förklaringar. Arter på isolerade öar liknar ofta fastlandets arter men har utvecklats åt eget håll.',
        ],
      },
    ],
    model: {
      title: 'Modell: urvalets mekanism',
      formula: 'variation + ärftlighet + urval → förändring över generationer',
      symbols: [
        { symbol: 'variation', meaning: 'skillnader mellan individer i en population' },
        { symbol: 'ärftlighet', meaning: 'att egenskapen förs vidare till avkomma' },
        { symbol: 'urval', meaning: 'skillnad i fortplantningsframgång' },
        { symbol: 'anpassning', meaning: 'egenskap som ökar överlevnad eller reproduktion i miljön' },
      ],
      note: 'Alla tre delarna behövs. Utan ärftlighet kan urvalet inte ge bestående förändring i populationen.',
    },
    process: {
      title: 'Analysera ett urvalsförlopp',
      steps: [
        { label: '1. Identifiera variationen', text: 'Vilken egenskap varierar och hur mäts den?' },
        { label: '2. Bestäm urvalstrycket', text: 'Vilken faktor i miljön gynnar vissa varianter, till exempel föda eller predatorer?' },
        { label: '3. Koppla till ärftlighet', text: 'Är egenskapen ärftlig och kan den därmed föras vidare?' },
        { label: '4. Följ frekvensen', text: 'Undersök om andelen individer med egenskapen förändras över generationer.' },
        { label: '5. Skilj från andra orsaker', text: 'Kontrollera om förändringen kan förklaras av miljö eller slump i stället för urval.' },
      ],
      note: 'En förändring i en population är inte bevis för urval. Slumpen kan ge stora variationer, särskilt i små populationer.',
    },
    example: {
      title: 'Genomräknat exempel: bakteriers resistens',
      steps: [
        { label: '1. Variationen', text: 'I en bakteriepopulation finns enstaka individer med resistens mot ett antibiotikum.' },
        { label: '2. Urvalet', text: 'Behandlingen dödar känsliga bakterier, medan resistenta överlever.' },
        { label: '3. Ärftligheten', text: 'Resistensen är ärftlig och förs vidare vid celldelning.' },
        { label: '4. Resultatet', text: 'Andelen resistenta bakterier ökar. Det är urval, inte att bakterierna lär sig av behandlingen.' },
      ],
    },
    misconceptions: [
      { myth: 'Individer anpassar sig och förändras för att överleva.', correction: 'Evolution sker i populationer över generationer. Individen förändras inte ärftligt för att den behöver det.' },
      { myth: 'Evolutionen är målstyrd mot en bättre organism.', correction: 'Urvalet gynnar egenskaper som fungerar i nuvarande miljö. Det finns inget mål.' },
      { myth: 'Egenskaper som används mycket förs vidare starkare.', correction: 'Förvärvade egenskaper ärvs inte. Det är variation i arvsmassan som kan väljas ut.' },
      { myth: 'En art bildas för att individerna vill det.', correction: 'Artbildning uppstår genom isolering och ackumulerade genetiska skillnader, inte genom avsikt.' },
    ],
    exam: [
      'Kunna förklara vad variation och ärftlighet betyder för evolution.',
      'Kunna redogöra för naturligt urval.',
      'Kunna skilja på anpassning hos individ och population.',
      'Kunna beskriva hur artbildning kan gå till.',
      'Kunna tolka släktskap utifrån likheter.',
      'Kunna resonera om varför resistens uppstår.',
    ],
    inquiry: 'Undersök hur en egenskap fördelas i en population och resonera om vilket urvalstryck som kan verka.',
    assessment:
      'Du visar att du kan området när du kan förklara urvalsmekanismen i en konkret situation och skilja på evolution och individuell anpassning.',
  },

  'organismers-funktion-samspel': {
    title: 'Organismers funktion och samspel',
    summary:
      'Kapitlet behandlar hur organ och organsystem samverkar för att upprätthålla en stabil inre miljö, samt hur nervsystem, hormoner och immunförsvar reglerar kroppen.',
    concepts: ['homeostas', 'hormon', 'nervsignal', 'immunförsvar', 'organsystem'],
    intro: [
      'En organism fungerar bara om cellernas miljö hålls stabil. Temperatur, pH, sockerhalt och vätskebalans måste regleras hela tiden.',
      'Kapitlet visar hur olika organsystem samverkar och hur regleringen sker med nervsignaler och hormoner.',
    ],
    parts: [
      {
        heading: 'Homeostas',
        paragraphs: [
          'Homeostas innebär att kroppens inre miljö hålls inom snäva gränser, trots förändringar i omgivningen. Regleringen sker ofta med negativ återkoppling.',
          'Vid negativ återkoppling motverkar reaktionen den förändring som startade den. När kroppstemperaturen stiger vidgas blodkärlen och svettningen ökar.',
          'Positiv återkoppling är ovanligare och förstärker en förändring, som vid värkarbete under förlossning.',
        ],
      },
      {
        heading: 'Nervsystem och hormoner',
        paragraphs: [
          'Nervsystemet sänder snabba elektriska signaler längs nervceller och kan ge omedelbara reaktioner. Signalen överförs mellan celler med signalsubstanser i synapser.',
          'Hormonsystemet arbetar långsammare men kan påverka många organ samtidigt under längre tid. Hormoner bildas i körtlar och transporteras med blodet.',
          'De två systemen samverkar. Vid stress aktiveras nervsystemet snabbt, medan binjurehormoner som adrenalin och kortisol ger en mer långvarig effekt.',
        ],
      },
      {
        heading: 'Immunförsvar och samspel mellan organ',
        paragraphs: [
          'Immunförsvaret skiljer kroppens egna celler från främmande strukturer. Medfödd immunitet ger snabb men ospecifik respons, medan förvärvad immunitet bygger upp specifika antikroppar och minnesceller.',
          'Organsystemen är beroende av varandra. Lungorna hämtar syre, hjärtat transporterar det, och cellerna använder det i cellandningen.',
          'Njurarna reglerar vätska och salt och påverkar därmed blodtrycket. Samverkan mellan njurar, blodkärl och hormoner är ett exempel på ett reglerat system.',
        ],
      },
      {
        heading: 'Nervcellens signal',
        paragraphs: [
          'En nervcell har en vilopotential över membranet som skapas av skillnader i jonkoncentration. När cellen stimuleras tillräckligt öppnas jonkanaler och en aktionspotential utlöses.',
          'Signalen fortleds längs nervcellen och når en synaps, där signalsubstanser frisätts och påverkar nästa cell. Signalen är alltså elektrisk inom cellen och kemisk mellan celler.',
          'Många läkemedel och gifter verkar just i synapsen, genom att påverka frisättning, nedbrytning eller bindning av signalsubstanser.',
        ],
      },
    ],
    model: {
      title: 'Modell: negativ återkoppling',
      formula: 'förändring → sensor → reglerande svar → motverkar förändringen',
      symbols: [
        { symbol: 'sensor', meaning: 'cell eller organ som registrerar ett värde' },
        { symbol: 'reglerande svar', meaning: 'åtgärd som ändrar tillståndet' },
        { symbol: 'homeostas', meaning: 'stabil inre miljö trots yttre förändring' },
        { symbol: 'hormon', meaning: 'budbärare som transporteras med blodet' },
      ],
      note: 'Negativ återkoppling är en reglerkrets, inte en förklaring av orsak. Det är återkopplingen som håller värdet stabilt.',
    },
    process: {
      title: 'Analysera ett reglerförlopp',
      steps: [
        { label: '1. Bestäm det reglerade värdet', text: 'Vilken storhet ska hållas stabil, till exempel temperatur eller blodsocker?' },
        { label: '2. Identifiera sensorn', text: 'Vilken cell eller vilket organ mäter värdet?' },
        { label: '3. Beskriv svaret', text: 'Vilken åtgärd sätts igång och vilka organ påverkas?' },
        { label: '4. Förklara återkopplingen', text: 'Visa hur åtgärden motverkar den ursprungliga förändringen.' },
        { label: '5. Bedöm gränserna', text: 'Vad händer om regleringen inte räcker till, till exempel vid sjukdom eller extrem miljö?' },
      ],
      note: 'Många reglersystem har flera nivåer. Blodsockret påverkas av både insulin, glukagon, lever och muskulatur.',
    },
    example: {
      title: 'Genomräknat exempel: blodsocker',
      steps: [
        { label: '1. Utgångsläget', text: 'Efter en måltid stiger blodsockret.' },
        { label: '2. Sensorn', text: 'Bukspottkörtelns celler registrerar ökningen.' },
        { label: '3. Svaret', text: 'Insulin frisätts och ökar cellernas upptag av glukos samt lagring i levern.' },
        { label: '4. Återkopplingen', text: 'Blodsockret sjunker och insulinfrisättningen minskar. Systemet har återfört värdet mot det normala.' },
      ],
    },
    misconceptions: [
      { myth: 'Homeostas betyder att kroppen är helt oföränderlig.', correction: 'Värdena varierar hela tiden inom snäva gränser. Homeostas är reglering, inte stillhet.' },
      { myth: 'Hormoner och nervsignaler gör samma sak.', correction: 'De har olika hastighet och räckvidd. Nervsignaler är snabba och riktade, hormoner långsammare och bredare.' },
      { myth: 'Immunförsvaret är antingen medfött eller förvärvat.', correction: 'De två delarna samverkar. Den förvärvade immuniteten bygger på och förstärker den medfödda responsen.' },
      { myth: 'Ett organsystem arbetar självständigt.', correction: 'Organsystemen är beroende av varandra och regleras gemensamt, till exempel genom blodcirkulation och hormoner.' },
    ],
    exam: [
      'Kunna förklara homeostas med exempel.',
      'Kunna beskriva negativ återkoppling.',
      'Kunna jämföra nervsystem och hormonsystem.',
      'Kunna redogöra för immunförsvarets två delar.',
      'Kunna förklara hur organ samverkar i ett organsystem.',
      'Kunna resonera om vad som händer när regleringen sviktar.',
    ],
    inquiry: 'Mät puls före och efter fysisk aktivitet och förklara förändringen som en reglerkrets.',
    assessment:
      'Du visar att du kan området när du kan beskriva ett reglerförlopp steg för steg och förklara varför samverkan mellan organ krävs.',
  },

  'ekosystem-energifloden': {
    title: 'Ekosystem och energiflöden',
    summary:
      'Kapitlet behandlar producenter, konsumenter och nedbrytare, energins väg genom ekosystemet och hur kol och näringsämnen cirkulerar.',
    concepts: ['producent', 'konsument', 'näringskedja', 'energipyramid', 'kolcykeln'],
    intro: [
      'Ett ekosystem består av organismer och deras miljö. Energin kommer från solen och passerar genom näringskedjor, medan materia cirkulerar.',
      'Kapitlet visar varför energi inte kan återanvändas på samma sätt som kol och varför näringskedjor sällan är långa.',
    ],
    parts: [
      {
        heading: 'Producenter, konsumenter och nedbrytare',
        paragraphs: [
          'Producenter, som växter och alger, omvandlar ljusenergi till kemisk energi genom fotosyntes. De utgör basen i ekosystemets energiflöde.',
          'Konsumenter äter andra organismer. Växtätare är primärkonsumenter, rovdjur som äter växtätare är sekundärkonsumenter.',
          'Nedbrytare, som svampar och bakterier, bryter ned döda organismer och återför näringsämnen till marken. Utan dem skulle materia fastna i döda rester.',
        ],
      },
      {
        heading: 'Energins väg och energipyramider',
        paragraphs: [
          'Vid varje överföring mellan nivåer förloras energi, framför allt som värme vid cellandning. Bara en liten del lagras i konsumentens biomassa.',
          'Energipyramiden visar att varje nivå innehåller mindre energi än nivån under. Därför kan ekosystemet bära färre rovdjur än växtätare.',
          'En näringskedja är en förenkling. I verkligheten bildar arterna ett näringsväv där många arter äter och äts av flera andra.',
        ],
      },
      {
        heading: 'Kolcykeln och näringsämnen',
        paragraphs: [
          'Kol cirkulerar mellan atmosfären, organismer och marken. Fotosyntesen binder kol i organiskt material, medan cellandning och nedbrytning frigör koldioxid.',
          'Förbränning av fossila bränslen tillför kol till atmosfären som tidigare varit lagrat i marken. Det rubbar balansen i kolcykeln.',
          'Näringsämnen som kväve och fosfor är begränsande resurser. För mycket näring kan ge övergödning, algblomning och syrebrist i vatten.',
        ],
      },
      {
        heading: 'Populationer och bärkraft',
        paragraphs: [
          'En populations storlek begränsas av faktorer som föda, utrymme, sjukdomar och predatorer. Den nivå som miljön långsiktigt klarar kallas bärkraft.',
          'Vid god tillgång på resurser kan en population växa snabbt, men tillväxten avtar när resurserna börjar ta slut. Tillväxten planar ut kring bärkraften i stället för att fortsätta obegränsat.',
          'Människans påverkan kan ändra bärkraften, både genom att tillföra resurser och genom att förstöra livsmiljöer. Därför måste ekosystemets gränser analyseras i varje enskilt fall.',
        ],
      },
    ],
    model: {
      title: 'Modell: energins flöde',
      formula: 'solenergi → producenter → konsumenter → nedbrytare + värme',
      symbols: [
        { symbol: 'producent', meaning: 'organism som binder energi genom fotosyntes' },
        { symbol: 'konsument', meaning: 'organism som får energi genom att äta' },
        { symbol: 'nedbrytare', meaning: 'organism som bryter ned dött material' },
        { symbol: 'energiförlust', meaning: 'energi som lämnar systemet som värme' },
      ],
      note: 'Energi flödar genom ekosystemet och lämnar det som värme. Materia cirkulerar däremot och kan återanvändas.',
    },
    process: {
      title: 'Analysera ett ekosystems energiflöde',
      steps: [
        { label: '1. Identifiera producenterna', text: 'Vilka organismer binder energin i systemet?' },
        { label: '2. Följ näringskedjan', text: 'Vilka arter äter vem och på vilken nivå står de?' },
        { label: '3. Resonera om förluster', text: 'Förklara varför energin minskar för varje nivå.' },
        { label: '4. Betrakta nedbrytarna', text: 'Hur återförs näringsämnen till systemet?' },
        { label: '5. Bedöm påverkan', text: 'Vad händer om en art försvinner eller tillförs?' },
      ],
      note: 'Att en art försvinner påverkar inte bara nästa nivå. Effekterna kan sprida sig genom näringsväven på oväntade sätt.',
    },
    example: {
      title: 'Genomräknat exempel: energiförlust',
      steps: [
        { label: '1. Utgå från producenterna', text: 'Växterna binder 10 000 kJ solenergi i biomassa under en säsong.' },
        { label: '2. Primärkonsumenterna', text: 'De tar upp cirka 10 procent, alltså 1 000 kJ.' },
        { label: '3. Sekundärkonsumenterna', text: 'De får cirka 10 procent av det, alltså 100 kJ.' },
        { label: '4. Slutsats', text: 'Varje nivå får ungefär en tiondel. Det förklarar varför näringskedjor har få nivåer.' },
      ],
    },
    misconceptions: [
      { myth: 'Energi kan återanvändas i ekosystemet.', correction: 'Energi flödar och lämnar systemet som värme. Det är materia, som kol och kväve, som cirkulerar.' },
      { myth: 'Rovdjur är skadliga och bör tas bort.', correction: 'Rovdjur reglerar bytespopulationer och påverkar hela näringsväven. Att ta bort dem kan ge kedjereaktioner.' },
      { myth: 'Nedbrytare är inte en del av näringskedjan.', correction: 'Nedbrytarna återför näringsämnen och är avgörande för att materia ska cirkulera.' },
      { myth: 'All näring som tillförs ett vatten tas upp av växterna.', correction: 'Överskott kan ge övergödning, algblomning och syrebrist när algerna bryts ned.' },
    ],
    exam: [
      'Kunna förklara producenters, konsumenters och nedbrytares roller.',
      'Kunna redogöra för energiförlusten mellan nivåer.',
      'Kunna tolka en energipyramid.',
      'Kunna beskriva kolcykeln.',
      'Kunna förklara konsekvenser av övergödning.',
      'Kunna resonera om effekter när en art försvinner.',
    ],
    inquiry: 'Rita ett näringsväv för en miljö du känner till och resonera om vad som händer om en art försvinner.',
    assessment:
      'Du visar att du kan området när du kan följa energi och materia genom ett ekosystem och förklara skillnaden mellan flöde och kretslopp.',
  },

  'biologisk-mangfald-hallbarhet': {
    title: 'Biologisk mångfald och hållbarhet',
    summary:
      'Kapitlet behandlar vad biologisk mångfald är, varför den minskar och hur människan kan påverka ekosystemen på ett hållbart sätt.',
    concepts: ['biologisk mångfald', 'habitat', 'ekosystemtjänst', 'hållbarhet', 'bevarande'],
    intro: [
      'Biologisk mångfald omfattar variationen mellan arter, inom arter och mellan ekosystem. Den är grunden för ekosystemens funktion och för människans försörjning.',
      'Kapitlet visar vilka hot som finns mot mångfalden och vilka åtgärder som kan bevara den.',
    ],
    parts: [
      {
        heading: 'Mångfaldens tre nivåer',
        paragraphs: [
          'Genetisk mångfald är variationen inom en art. Den gör populationer bättre på att klara sjukdomar och förändrad miljö.',
          'Artmångfald är antalet arter i ett område. Ekosystemmångfald är variationen mellan olika typer av ekosystem, som skog, våtmark och hav.',
          'Mångfalden är inte jämnt fördelad. Områden med många arter, som regnskogar och korallrev, har stor betydelse för den globala mångfalden.',
        ],
      },
      {
        heading: 'Hot mot mångfalden',
        paragraphs: [
          'Förlust av livsmiljöer är det största hotet. När skog avverkas eller våtmarker dikas ut försvinner de miljöer arterna behöver.',
          'Föroreningar, klimatförändringar, invasiva arter och överexploatering förstärker varandra. En art som redan är trängd klarar sällan flera påfrestningar samtidigt.',
          'Små populationer är särskilt utsatta eftersom den genetiska variationen minskar och risken för inavel ökar.',
        ],
      },
      {
        heading: 'Bevarande och hållbar användning',
        paragraphs: [
          'Skyddade områden bevarar livsmiljöer, men de behöver vara tillräckligt stora och hänga samman för att arter ska kunna röra sig mellan dem.',
          'Ekosystemtjänster är de nyttor människan får från naturen, som pollinering, vattenrening och kolinlagring. Att bevara dem är både miljöarbete och samhällsekonomi.',
          'Hållbarhet innebär att resurser används så att de finns kvar för kommande generationer. Det kräver både tekniska lösningar och förändrade beteenden.',
        ],
      },
      {
        heading: 'Mångfald i samhället',
        paragraphs: [
          'Jordbruk, fiske och skogsbruk är beroende av ekosystemens funktioner. Pollinering, jordbildning och vattenrening är exempel på tjänster som mångfalden upprätthåller.',
          'Bevarande kan ske genom skyddade områden, restaurering av förstörda miljöer och hänsyn i markanvändningen. Lagstiftning och internationella avtal anger ramar, men genomförandet sker lokalt.',
          'Målkonflikter är vanliga. Samma mark kan behövas för produktion och för bevarande, och då krävs avvägningar som bygger på kunskap om både ekologi och samhällsnytta.',
        ],
      },
    ],
    model: {
      title: 'Modell: mångfaldens nivåer',
      formula: 'genetisk mångfald + artmångfald + ekosystemmångfald',
      symbols: [
        { symbol: 'genetisk mångfald', meaning: 'variation inom en art' },
        { symbol: 'artmångfald', meaning: 'antal arter i ett område' },
        { symbol: 'ekosystemmångfald', meaning: 'variation mellan ekosystemtyper' },
        { symbol: 'ekosystemtjänst', meaning: 'nytta som naturen ger människan' },
      ],
      note: 'De tre nivåerna hänger ihop. Förlust av livsmiljöer slår mot både artmångfald och genetisk variation.',
    },
    process: {
      title: 'Bedöm en åtgärds effekt på mångfalden',
      steps: [
        { label: '1. Beskriv utgångsläget', text: 'Vilka arter och livsmiljöer finns i området idag?' },
        { label: '2. Identifiera påverkan', text: 'Vilka hot eller ingrepp påverkar området?' },
        { label: '3. Bedöm konsekvenser', text: 'Vilka arter och ekosystemfunktioner påverkas och hur allvarligt?' },
        { label: '4. Föreslå åtgärder', text: 'Vilka skydd, restaureringar eller anpassningar kan minska påverkan?' },
        { label: '5. Följ upp', text: 'Hur kan effekten mätas och följas upp över tid?' },
      ],
      note: 'Bevarande handlar ofta om att skydda livsmiljöer, inte bara enskilda arter. Skyddas miljön finns förutsättningar för många arter.',
    },
    example: {
      title: 'Genomräknat exempel: pollinering som ekosystemtjänst',
      steps: [
        { label: '1. Utgå från en gröda', text: 'En odling är beroende av bin för pollinering.' },
        { label: '2. Identifiera risken', text: 'Färre livsmiljöer och minskad tillgång på föda kan minska bipopulationen.' },
        { label: '3. Koppla till mångfald', text: 'Fler blommande växter och varierade miljöer ger bättre förutsättningar för pollinerare.' },
        { label: '4. Slutsats', text: 'Bevarad mångfald ger en ekosystemtjänst som har direkt ekonomiskt värde för odlingen.' },
      ],
    },
    misconceptions: [
      { myth: 'Biologisk mångfald handlar bara om antalet arter.', correction: 'Mångfald omfattar även genetisk variation och variation mellan ekosystem.' },
      { myth: 'En art kan räddas genom att skydda en enda individ.', correction: 'Livskraftiga populationer behövs. Enstaka individer ger ingen långsiktig variation.' },
      { myth: 'Skyddade områden räcker för att bevara mångfalden.', correction: 'Områdena måste vara stora nog, hänga samman och skyddas mot påverkan utifrån.' },
      { myth: 'Hållbarhet är bara en miljöfråga.', correction: 'Hållbarhet omfattar ekologiska, sociala och ekonomiska aspekter som påverkar varandra.' },
    ],
    exam: [
      'Kunna förklara mångfaldens tre nivåer.',
      'Kunna redogöra för de största hoten mot mångfalden.',
      'Kunna förklara varför små populationer är utsatta.',
      'Kunna ge exempel på ekosystemtjänster.',
      'Kunna resonera om bevarandeåtgärder.',
      'Kunna bedöma en åtgärds påverkan på mångfalden.',
    ],
    inquiry: 'Inventera arter i ett litet område och resonera om hur området kan förbättras för mångfalden.',
    assessment:
      'Du visar att du kan området när du kan koppla mångfald till ekosystemfunktioner och motivera åtgärder med både ekologiska och samhälleliga skäl.',
  },

  'biologiska-undersokningar': {
    title: 'Biologiska undersökningar',
    summary:
      'Kapitlet behandlar hur biologiska frågor undersöks: hypoteser, variabler, kontroller, mätmetoder och etiska överväganden.',
    concepts: ['hypotes', 'variabel', 'kontrollgrupp', 'mätmetod', 'etik'],
    intro: [
      'Biologi är ett experimentellt ämne. Slutsatser måste bygga på undersökningar som kan upprepas och granskas.',
      'Kapitlet tränar arbetssättet från fråga till slutsats, med tonvikt på att skilja på vad data visar och vad som är tolkning.',
    ],
    parts: [
      {
        heading: 'Från fråga till hypotes',
        paragraphs: [
          'En undersökning börjar med en avgränsad fråga. Därefter formuleras en hypotes som kan prövas och som skulle kunna visa sig vara fel.',
          'En hypotes är inte en gissning utan ett motiverat påstående. Den ska vara så precis att det går att avgöra om resultatet stöder den.',
          'Bakgrundskunskap och tidigare studier används för att motivera hypotesen och för att välja metod.',
        ],
      },
      {
        heading: 'Variabler och kontroll',
        paragraphs: [
          'Den oberoende variabeln är det som undersökaren ändrar. Den beroende variabeln är det som mäts och som förväntas påverkas.',
          'För att kunna dra slutsatser ska övriga faktorer hållas konstanta. En kontrollgrupp som inte utsätts för behandlingen gör det möjligt att jämföra.',
          'Slumpmässig fördelning och tillräckligt många upprepningar minskar risken att resultatet beror på slumpen eller på systematiska skillnader.',
        ],
      },
      {
        heading: 'Mätmetoder, felkällor och etik',
        paragraphs: [
          'Mätmetoden ska vara lämplig för frågan och ge värden som kan jämföras. Mikroskopering, provtagning och fältinventering kräver olika noggrannhet.',
          'Felkällor kan vara systematiska, som en felkalibrerad våg, eller slumpmässiga. De ska redovisas och så långt som möjligt minimeras.',
          'Forskning på djur och människor kräver etiska överväganden. Hänsyn till välfärd, samtycke och nytta vägs mot kunskapsvärdet.',
        ],
      },
      {
        heading: 'Att presentera och granska resultat',
        paragraphs: [
          'Resultat presenteras i tabeller och diagram med tydliga axlar, enheter och antal mätvärden. Spridningen ska redovisas, inte bara medelvärdet.',
          'En slutsats ska kopplas till hypotesen och till de data som samlats in. Om resultatet avviker från förväntan är det fortfarande ett resultat som ska förklaras, inte väljas bort.',
          'Vetenskapliga resultat granskas av andra forskare innan de publiceras. Upprepade undersökningar med samma resultat ger starkare stöd än en enstaka studie.',
        ],
      },
    ],
    model: {
      title: 'Modell: undersökningens uppbyggnad',
      formula: 'fråga → hypotes → metod → data → analys → slutsats',
      symbols: [
        { symbol: 'oberoende variabel', meaning: 'det undersökaren ändrar' },
        { symbol: 'beroende variabel', meaning: 'det som mäts' },
        { symbol: 'kontrollgrupp', meaning: 'grupp utan behandling att jämföra med' },
        { symbol: 'felkälla', meaning: 'faktor som kan ge avvikande mätvärden' },
      ],
      note: 'En undersökning kan stödja en hypotes men sällan bevisa den slutgiltigt. Nya data kan alltid pröva slutsatsen igen.',
    },
    process: {
      title: 'Planera en biologisk undersökning',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Formulera en fråga som går att besvara med mätningar.' },
        { label: '2. Skriv hypotesen', text: 'Ange ett prövbart påstående med motivering.' },
        { label: '3. Välj variabler', text: 'Bestäm vad som ska ändras, vad som ska mätas och vad som ska hållas konstant.' },
        { label: '4. Planera mätningarna', text: 'Bestäm metod, antal upprepningar och hur data dokumenteras.' },
        { label: '5. Analysera och värdera', text: 'Sammanställ data, bedöm felkällor och formulera en slutsats som data stöder.' },
      ],
      note: 'Slutsatsen ska beskriva vad data visar. Att gå längre än underlaget tillåter är det vanligaste felet i rapporter.',
    },
    example: {
      title: 'Genomräknat exempel: ljusets betydelse för tillväxt',
      steps: [
        { label: '1. Frågan', text: 'Påverkar ljusmängden hur mycket en växt växer på två veckor?' },
        { label: '2. Hypotesen', text: 'Växter som får mer ljus växer mer under samma tid.' },
        { label: '3. Metoden', text: 'Tio plantor i två grupper, samma jord, vatten och temperatur. En grupp får dubbelt så mycket ljus.' },
        { label: '4. Resultat och slutsats', text: 'Om ljusgruppen systematiskt växer mer stöds hypotesen, men fler upprepningar behövs för en säker slutsats.' },
      ],
    },
    misconceptions: [
      { myth: 'En hypotes är samma sak som en gissning.', correction: 'En hypotes är ett motiverat och prövbart påstående som kan stödjas eller förkastas av data.' },
      { myth: 'Ett experiment behöver ingen kontrollgrupp.', correction: 'Utan kontrollgrupp går det inte att avgöra om behandlingen eller en annan faktor orsakade skillnaden.' },
      { myth: 'Ett resultat som stöder hypotesen bevisar den.', correction: 'Resultatet ger stöd. Andra förklaringar och nya data kan fortfarande påverka slutsatsen.' },
      { myth: 'Felkällor behöver inte redovisas om resultatet verkar tydligt.', correction: 'Felkällor påverkar tillförlitligheten och ska alltid redovisas och värderas.' },
    ],
    exam: [
      'Kunna formulera en prövbar hypotes.',
      'Kunna skilja på oberoende och beroende variabel.',
      'Kunna förklara varför en kontrollgrupp behövs.',
      'Kunna välja lämplig mätmetod.',
      'Kunna identifiera systematiska och slumpmässiga fel.',
      'Kunna dra en slutsats som stöds av data.',
    ],
    inquiry: 'Genomför en liten undersökning om en faktor som kan påverka växters tillväxt och redovisa felkällor.',
    assessment:
      'Du visar att du kan området när du kan planera en undersökning, motivera metodval och skilja på resultat och tolkning.',
  },
};

export const biologi1Chapters = Object.entries(biologi1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
