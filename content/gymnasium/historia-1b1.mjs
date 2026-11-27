// Historia – nivå 1b1 (Gy25).
//
// Kapitel 1 behandlar källkritik och historiebruk. Därefter följer revolutioner,
// demokratisering, migration, krig och fred samt historia i digitala medier.

export const historia1b1 = {
  'kallkritik-och-historiebruk': {
    title: 'Källkritik och historiebruk',
    summary:
      'Kapitlet behandlar vad historia är, källkritikens frågor, olika former av historiebruk och hur en historisk undersökning byggs upp.',
    concepts: ['källa', 'källkritik', 'historiebruk', 'perspektiv', 'tolkning'],
    intro: [
      'Historia är inte det förflutna självt, utan kunskap om det förflutna byggd på källor och tolkningar. Därför är källkritik en grundfärdighet.',
      'Kapitlet visar hur historiker arbetar och hur historia används utanför forskningen, ibland för att legitimera eller ifrågasätta.',
    ],
    parts: [
      {
        heading: '1. Vad historia är',
        paragraphs: [
          'Historia är en tolkning av det förflutna utifrån bevarat material. Allt som hänt har inte lämnat spår, och allt som lämnat spår har inte bevarats.',
          'Historieskrivning sker ur ett perspektiv. Valet av frågor avgör vilka källor som blir relevanta och vilka som förblir oanvända.',
          'Historiska förklaringar är inte slumpmässiga åsikter. De ska bygga på belägg och kunna prövas av andra.',
        ],
      },
      {
        heading: '2. Källkritikens frågor',
        paragraphs: [
          'Källkritik handlar om att bedöma en källas värde för en bestämd fråga. Fyra frågor är centrala: när, var, av vem och varför.',
          'Närhet i tid ökar ofta värdet, men en samtida källa kan vara partisk. En senare källa kan bygga på förlorat material och därför vara den enda vägen till kunskap.',
          'Man skiljer på kvarlevor, som uppstod utan avsikt att berätta, och berättande källor, som skapades för att förmedla något. Båda kan användas men kräver olika bedömning.',
        ],
      },
      {
        heading: '3. Historiebruk',
        paragraphs: [
          'Historiebruk innebär att historia används för ett syfte i nuet. Det kan vara att skapa identitet, motivera politik eller bearbeta trauma.',
          'Ett legitimerande bruk använder historien för att rättfärdiga makt och beslut. Ett moraliserande bruk använder den för att döma eller lära av det förflutna.',
          'Historiebruk är inte i sig falskt. Problemet uppstår när urvalet döljs och historien framställs som entydig när den inte är det.',
        ],
      },
      {
        heading: '4. Historisk argumentation',
        paragraphs: [
          'En historisk slutsats bygger på flera källor som tillsammans gör ett påstående troligt. En enskild källa räcker sällan för ett säkert svar.',
          'Källor som är oberoende av varandra väger tyngre än flera källor som bygger på samma ursprung. Att räkna källor är mindre viktigt än att granska deras beroende.',
          'När källorna pekar i olika riktningar ska motsägelsen redovisas. Osäkerhet är en del av historisk kunskap, inte ett tecken på svaghet.',
        ],
      },
      {
        heading: '5. Att skriva en historisk undersökning',
        paragraphs: [
          'Börja med en avgränsad fråga. Den ska vara möjlig att besvara med tillgängligt material och tydligt ange tid, plats och aktörer.',
          'Redovisa källorna och hur de bedömts. Läsaren ska kunna följa varför just dessa källor använts och vilka brister de har.',
          'Avsluta med en slutsats som svarar på frågan och som anger hur säker den är. Skilj på vad källorna visar och vad du själv drar för slutsats.',
        ],
      },
    ],
    model: {
      title: 'Modell: källkritik',
      formula: 'när? + var? + av vem? + varför? ⇒ källans värde för frågan',
      symbols: [
        { symbol: 'kvarleva', meaning: 'spår som uppstått utan avsikt att berätta' },
        { symbol: 'berättande källa', meaning: 'text eller bild skapad för att förmedla' },
        { symbol: 'historiebruk', meaning: 'användning av historia för ett syfte i nuet' },
      ],
      note: 'Källkritik är alltid knuten till en fråga. En källa kan vara utmärkt för en fråga och värdelös för en annan.',
    },
    process: {
      title: 'Genomför en källkritisk bedömning',
      steps: [
        { label: '1. Bestäm frågan', text: 'Vad vill du veta? Bedömningen gäller källans värde för just detta.' },
        { label: '2. Identifiera källan', text: 'När, var och av vem är den skapad?' },
        { label: '3. Bestäm syftet', text: 'Varför skapades den, och för vilken mottagare?' },
        { label: '4. Pröva tillförlitligheten', text: 'Fanns möjlighet att veta? Fanns skäl att förvränga?' },
        { label: '5. Jämför', text: 'Stämmer uppgifterna med andra oberoende källor?' },
      ],
      note: 'Redovisa både vad källan ger och vad den inte kan ge. Det är en del av den källkritiska slutsatsen.',
    },
    example: {
      title: 'Genomräknat exempel: två källor om samma händelse',
      steps: [
        { label: '1. Frågan', text: 'Hur många deltog i demonstrationen?' },
        { label: '2. Källa A', text: 'En tidning som stödde demonstranterna anger 20 000 deltagare.' },
        { label: '3. Källa B', text: 'Polisens rapport samma dag anger 8 000 deltagare.' },
        { label: '4. Bedömning', text: 'Båda är samtida men har olika intressen. Tidningen kan överdriva, polisen kan underskatta.' },
        { label: '5. Slutsats', text: 'Antalet ligger sannolikt mellan uppgifterna, och osäkerheten måste redovisas i svaret.' },
      ],
    },
    misconceptions: [
      { myth: 'En samtida källa är alltid pålitligare.', correction: 'Närhet i tid är en fördel men utesluter inte partiskhet eller bristande kunskap.' },
      { myth: 'Flera källor som säger samma sak bevisar saken.', correction: 'Källorna måste vara oberoende. Flera texter som bygger på samma ursprung räknas som en.' },
      { myth: 'Historiebruk är alltid propaganda.', correction: 'Historiebruk är nödvändigt och kan vara legitimt. Problemet är dolda urval och entydiga framställningar.' },
      { myth: 'Historia är en samling objektiva fakta.', correction: 'Historia bygger på tolkning av bevarat material och på frågor som ställs ur ett perspektiv.' },
    ],
    exam: [
      'Kunna skilja på kvarlevor och berättande källor.',
      'Kunna tillämpa källkritikens fyra frågor.',
      'Kunna bedöma källors beroende av varandra.',
      'Kunna förklara olika former av historiebruk.',
      'Kunna argumentera historiskt med belägg.',
      'Kunna skriva en avgränsad historisk undersökning.',
    ],
    inquiry: 'Jämför två skildringar av samma händelse och analysera skillnader i urval, syfte och perspektiv.',
    assessment:
      'Du visar att du kan området när du kan bedöma källor mot en fråga och skilja på källornas uppgifter, tolkning och historiebruk.',
  },

  'revolutioner-och-forandringsprocesser': {
    title: 'Revolutioner och förändringsprocesser',
    summary:
      'Kapitlet behandlar jordbrukets omvandling, den industriella revolutionen, franska revolutionen och revolutionernas långsiktiga effekter.',
    concepts: ['revolution', 'industrialisering', 'urbanisering', 'upplysning', 'förändringsprocess'],
    intro: [
      'Stora samhällsförändringar sker sällan på en dag. Revolutioner är både snabba brott och resultat av långa processer som pågått i decennier.',
      'Kapitlet undersöker tre omvälvningar och hur de hänger samman med idéer, teknik och maktförhållanden.',
    ],
    parts: [
      {
        heading: '1. Jordbrukets omvandling',
        paragraphs: [
          'Under 1700- och 1800-talen förändrades jordbruket genom nya brukningsmetoder, växelbruk och nya grödor. Produktiviteten ökade och färre människor behövdes i produktionen.',
          'Många människor flyttade till städer och industrier. Befolkningsökningen drev på förändringen och skapade samtidigt ett arbetskraftsöverskott.',
          'Jordbrukets omvandling är en förutsättning för industrialiseringen. Utan ökad livsmedelsproduktion hade städerna inte kunnat växa.',
        ],
      },
      {
        heading: '2. Den industriella revolutionen',
        paragraphs: [
          'Tekniska innovationer inom textilindustri, järn och energi förändrade produktionen. Fabriker samlade arbetare och införde nya arbetsvillkor.',
          'Industrialiseringen började i Storbritannien på 1700-talet och spreds senare till kontinenten. Tillgång på kol, kapital och handelsnätverk var avgörande.',
          'Arbetarklassen växte fram som social grupp. Arbetstider, barnarbete och boendeförhållanden blev politiska frågor som drev fram reformer och facklig organisering.',
        ],
      },
      {
        heading: '3. Franska revolutionen',
        paragraphs: [
          'Den franska revolutionen 1789 utgick från en kombination av ekonomisk kris, sociala orättvisor och upplysningens idéer om folkets suveränitet.',
          'Ståndssamhället avskaffades och medborgarskapet blev en ny princip. Samtidigt visade revolutionen hur snabbt radikala idéer kan leda till våld och maktkoncentration.',
          'Revolutionen spred politiska begrepp som frihet, jämlikhet och broderskap, men också frågan om vem som egentligen omfattades av dessa rättigheter.',
        ],
      },
      {
        heading: '4. Långsiktiga effekter',
        paragraphs: [
          'Revolutionerna förändrade arbete, ägande och politisk legitimitet. Makt som tidigare byggde på börd började i högre grad bygga på medborgarskap och produktion.',
          'Förändringarna var ojämna. Vissa grupper fick rättigheter sent, medan andra aldrig fick del av dem under perioden. Kvinnor och koloniala befolkningar uteslöts ofta.',
          'Att jämföra revolutioner visar att liknande idéer kan få olika utfall beroende på ekonomiska villkor, institutioner och aktörer.',
        ],
      },
    ],
    model: {
      title: 'Modell: revolution som process',
      formula: 'strukturella villkor + idéer + aktörer ⇒ revolutionärt brott ⇒ långsiktig förändring',
      symbols: [
        { symbol: 'struktur', meaning: 'ekonomiska och sociala förhållanden' },
        { symbol: 'aktör', meaning: 'grupper och personer som driver förändring' },
        { symbol: 'revolution', meaning: 'snabbt och genomgripande maktbrott' },
      ],
      note: 'En revolution förklaras inte av en enda orsak. Strukturer, idéer och aktörer behöver vägas samman.',
    },
    process: {
      title: 'Analysera en revolution',
      steps: [
        { label: '1. Beskriv utgångsläget', text: 'Ekonomi, sociala skillnader och politisk makt före förändringen.' },
        { label: '2. Identifiera drivkrafter', text: 'Vilka idéer och grupper drev på utvecklingen?' },
        { label: '3. Beskriv förloppet', text: 'Vad hände, i vilken ordning och med vilka aktörer?' },
        { label: '4. Diskutera utfallen', text: 'Vilka fick mer makt, vilka förlorade och vilka uteslöts?' },
        { label: '5. Lyft långsiktiga effekter', text: 'Vad förändrades varaktigt i samhället?' },
      ],
      note: 'Skilj på avsikter och resultat. Revolutioner får ofta konsekvenser som ingen av aktörerna planerade.',
    },
    example: {
      title: 'Genomräknat exempel: industrialiseringens följder',
      steps: [
        { label: '1. Teknik', text: 'Ångmaskinen gjorde det möjligt att förlägga produktion till fabriker.' },
        { label: '2. Arbete', text: 'Arbetstider blev styrda av maskiner, och arbetsdelningen ökade.' },
        { label: '3. Socialt', text: 'Städer växte snabbt och boendet blev trångt, vilket skapade nya sociala problem.' },
        { label: '4. Politiskt', text: 'Arbetarrörelse och fackföreningar växte fram som svar på villkoren.' },
        { label: '5. Slutsats', text: 'Teknikförändringen var en utlösande faktor, men de sociala följderna formades av makt och institutioner.' },
      ],
    },
    misconceptions: [
      { myth: 'Revolutioner orsakas av en enda händelse.', correction: 'Enskilda händelser utlöser ofta processer som har byggts upp under lång tid.' },
      { myth: 'Revolutioner leder alltid till demokrati.', correction: 'Utfallet varierar. Revolutioner kan leda till nya diktaturer eller till gradvisa reformer.' },
      { myth: 'Industrialiseringen var enbart teknisk.', correction: 'Den var lika mycket social, ekonomisk och politisk.' },
      { myth: 'Alla fick del av revolutionernas rättigheter.', correction: 'Rättigheter utvidgades gradvis och uteslöt länge kvinnor, arbetare och koloniala befolkningar.' },
    ],
    exam: [
      'Kunna förklara jordbrukets betydelse för industrialiseringen.',
      'Kunna redogöra för den industriella revolutionens drivkrafter.',
      'Kunna analysera franska revolutionens orsaker och följder.',
      'Kunna skilja på avsikter och resultat.',
      'Kunna jämföra revolutioner.',
      'Kunna diskutera vilka grupper som uteslöts.',
    ],
    inquiry: 'Jämför två revolutioner och undersök vilka liknande drivkrafter som finns bakom dem.',
    assessment:
      'Du visar att du kan området när du kan förklara förändring med både strukturer, idéer och aktörer och diskutera följderna källkritiskt.',
  },

  'demokratisering-och-medborgarskap': {
    title: 'Demokratisering och medborgarskap',
    summary:
      'Kapitlet behandlar demokratins idéhistoria, rösträttens utvidgning i Sverige, välfärdsstatens framväxt och medborgarskapets rättigheter.',
    concepts: ['demokrati', 'rösträtt', 'medborgarskap', 'folkstyre', 'välfärdsstat'],
    intro: [
      'Demokrati är inte ett tillstånd som uppnås en gång för alla, utan en process som kan gå både framåt och bakåt.',
      'Kapitlet följer demokratins idéer och hur rösträtt och sociala rättigheter utvidgades, med särskilt fokus på Sverige.',
    ],
    parts: [
      {
        heading: '1. Demokratins idéhistoria',
        paragraphs: [
          'Idén om folkstyre finns i antikens Aten, men då omfattade den bara en liten del av befolkningen. Demokrati har alltid behövt definiera vem som räknas som folk.',
          'Upplysningens tänkare utvecklade idéer om folksuveränitet, maktdelning och medborgerliga rättigheter. Dessa idéer fick politisk kraft under revolutionerna.',
          'Representativ demokrati växte fram som en lösning på problemet att alla inte kan samlas och besluta. Frågan blev i stället vem som får välja representanter.',
        ],
      },
      {
        heading: '2. Rösträttens utvidgning i Sverige',
        paragraphs: [
          'Under 1800-talet var rösträtten knuten till egendom och inkomst. Reformerna 1866 och senare utvidgade inflytandet men uteslöt fortfarande stora grupper.',
          'Allmän rösträtt för män infördes 1909 med proportionalism, och kvinnor fick rösträtt 1919. Den första valdagen där kvinnor deltog var 1921.',
          'Rösträttens utvidgning var resultat av organiserad kamp, kompromisser och förändrade föreställningar om vem som kunde vara medborgare.',
        ],
      },
      {
        heading: '3. Välfärdsstatens framväxt',
        paragraphs: [
          'Under 1900-talet byggdes sociala reformer ut: pensioner, sjukförsäkring, skola och barnomsorg. Staten tog ett större ansvar för medborgarnas trygghet.',
          'Välfärdsstaten byggde på en kompromiss mellan arbetsmarknadens parter och politiska partier. Skatter finansierade gemensamma lösningar.',
          'Utbyggnaden mötte motstånd och debatt om statens roll, men kom att forma en bred uppfattning om att vissa tjänster ska vara gemensamma.',
        ],
      },
      {
        heading: '4. Medborgarskap och rättigheter',
        paragraphs: [
          'Medborgarskap omfattar politiska rättigheter som rösträtt, men också medborgerliga och sociala rättigheter som yttrandefrihet och rätt till utbildning.',
          'Rättigheter har utvidgats i etapper. Grupper som till en början uteslöts har fått rättigheter genom politisk kamp och förändrade lagar.',
          'Demokrati kräver också institutioner: fria val, domstolar, fri press och möjlighet att organisera sig. Utan dem blir rösträtten svag.',
        ],
      },
    ],
    model: {
      title: 'Modell: demokratisk utvidgning',
      formula: 'idéer + organisering + kompromisser ⇒ utvidgade rättigheter',
      symbols: [
        { symbol: 'rösträtt', meaning: 'rätt att delta i val' },
        { symbol: 'medborgarskap', meaning: 'formell tillhörighet med rättigheter och skyldigheter' },
        { symbol: 'institution', meaning: 'varaktig ordning som val, domstolar och press' },
      ],
      note: 'Rättigheter försvinner inte automatiskt när de vunnits. De måste försvaras av institutioner och medborgare.',
    },
    process: {
      title: 'Analysera en demokratiseringsprocess',
      steps: [
        { label: '1. Bestäm utgångsläget', text: 'Vem hade inflytande och vem uteslöts?' },
        { label: '2. Identifiera kraven', text: 'Vilka grupper krävde förändring och varför?' },
        { label: '3. Beskriv motståndet', text: 'Vilka motsatte sig och med vilka argument?' },
        { label: '4. Förklara genombrottet', text: 'Vilka kompromisser eller händelser ledde till reformen?' },
        { label: '5. Bedöm konsekvenserna', text: 'Vad förändrades i praktiken för medborgarna?' },
      ],
      note: 'Formell rösträtt och reellt inflytande är inte samma sak. Undersök också hur rättigheter fungerade i praktiken.',
    },
    example: {
      title: 'Genomräknat exempel: kvinnlig rösträtt',
      steps: [
        { label: '1. Kravet', text: 'Rösträttsrörelsen krävde att kvinnor skulle räknas som fullvärdiga medborgare.' },
        { label: '2. Organisering', text: 'Föreningar, namninsamlingar och debattartiklar byggde opinion under flera decennier.' },
        { label: '3. Motstånd', text: 'Motståndare hävdade att kvinnor tillhörde hemmet och saknade politisk kompetens.' },
        { label: '4. Genombrott', text: 'Beslutet 1919 fattades efter politiska kompromisser och förändrad opinion.' },
        { label: '5. Slutsats', text: 'Reformen var inte en enskild händelse utan slutpunkten på en lång process av organisering och debatt.' },
      ],
    },
    misconceptions: [
      { myth: 'Demokrati infördes vid ett bestämt datum.', correction: 'Demokratisering är en process med flera reformer och bakslag över lång tid.' },
      { myth: 'Rösträtt innebär automatiskt reellt inflytande.', correction: 'Reellt inflytande kräver också fria val, informationsfrihet och möjlighet att organisera sig.' },
      { myth: 'Välfärdsstaten växte fram utan konflikter.', correction: 'Den var resultat av politisk kamp, kompromisser och debatt om statens roll.' },
      { myth: 'Rättigheter gäller alla så snart de står i lagen.', correction: 'Lag och praktik kan skilja sig. Uteslutning kan fortsätta trots formella rättigheter.' },
    ],
    exam: [
      'Kunna redogöra för demokratins idéhistoria.',
      'Kunna beskriva rösträttens utvidgning i Sverige.',
      'Kunna förklara välfärdsstatens framväxt.',
      'Kunna skilja på formella och reella rättigheter.',
      'Kunna analysera en demokratiseringsprocess.',
      'Kunna diskutera demokratins institutioner.',
    ],
    inquiry: 'Jämför argument för och emot kvinnlig rösträtt i samtida källor.',
    assessment:
      'Du visar att du kan området när du kan förklara demokratisering som process och belägga den med exempel på krav, motstånd och reformer.',
  },

  'migration-och-kulturmoten': {
    title: 'Migration och kulturmöten',
    summary:
      'Kapitlet behandlar migration som historiskt fenomen, kolonialism och kulturmöten, emigrationen till Amerika samt makt och identitet i mötet mellan kulturer.',
    concepts: ['migration', 'emigration', 'kolonialism', 'kulturmöte', 'identitet'],
    intro: [
      'Människor har alltid flyttat. Migration har formats av arbete, krig, förtryck och möjligheter, och har förändrat både de platser som lämnats och de som tagits emot.',
      'Kapitlet undersöker migration och kulturmöten ur både ekonomiskt och kulturellt perspektiv.',
    ],
    parts: [
      {
        heading: '1. Migration som historiskt fenomen',
        paragraphs: [
          'Migration kan vara frivillig eller påtvingad. Arbete, handel och utbildning driver frivillig migration, medan krig, förföljelse och katastrofer driver flykt.',
          'Migration påverkar både ursprungsorten och destinationen. Arbetskraft flyttar, men också idéer, språk och traditioner.',
          'Migranter har ofta varit synliga i mottagarsamhället men osynliga i källorna. Deras perspektiv måste sökas särskilt, till exempel i brev och intervjuer.',
        ],
      },
      {
        heading: '2. Kolonialism och kulturmöten',
        paragraphs: [
          'Europeisk kolonialism från 1500-talet och framåt byggde på erövring, handel och tvångsarbete. Den omformade ekonomier och samhällen på alla kontinenter.',
          'Kulturmöten skedde under ojämlika förhållanden. Koloniala makthavare definierade ofta den erövrade befolkningen som annorlunda och underordnad.',
          'Kolonialismens arv syns i språk, gränser, ekonomiska strukturer och i debatter om minnesmärken och repatriering av föremål.',
        ],
      },
      {
        heading: '3. Emigrationen till Amerika',
        paragraphs: [
          'Under 1800-talet och början av 1900-talet emigrerade omkring en miljon svenskar, främst till Nordamerika. Push- och pullfaktorer samverkade.',
          'Brist på jord, befolkningsökning och religiös förföljelse drev på utvandringen. Billig jord och arbete i Amerika drog.',
          'Emigrationen påverkade Sverige genom arbetskraftsbrist på vissa håll, men också genom brev och återvändande som förde in nya idéer.',
        ],
      },
      {
        heading: '4. Kulturmöten, makt och identitet',
        paragraphs: [
          'Kulturmöten innebär inte att kulturer smälter samman utan spår. Mötet sker mellan människor med olika resurser och förutsättningar.',
          'Identitet formas i mötet med andra. Att beskriva någon som "främmande" säger ofta mer om den som beskriver än om den beskrivna.',
          'Begrepp som assimilation, integration och mångkultur beskriver olika sätt att förhålla sig till skillnader, och de har olika konsekvenser för människors rättigheter.',
        ],
      },
    ],
    model: {
      title: 'Modell: migration',
      formula: 'pushfaktorer + pullfaktorer + nätverk ⇒ migrationsmönster',
      symbols: [
        { symbol: 'pushfaktor', meaning: 'förhållande som driver människor bort' },
        { symbol: 'pullfaktor', meaning: 'förhållande som drar människor till en plats' },
        { symbol: 'nätverk', meaning: 'kontakter som gör migration möjlig och mindre riskfylld' },
      ],
      note: 'Migration förklaras sällan av en enda faktor. Ekonomi, politik och sociala nätverk samverkar.',
    },
    process: {
      title: 'Analysera ett migrationsförlopp',
      steps: [
        { label: '1. Bestäm rörelsen', text: 'Vilka flyttade, från var till var och under vilken period?' },
        { label: '2. Analysera orsakerna', text: 'Vilka push- och pullfaktorer fanns?' },
        { label: '3. Granska villkoren', text: 'Vilka hinder och möjligheter mötte migranterna?' },
        { label: '4. Studera följderna', text: 'Vad förändrades på ursprungsorten och på destinationen?' },
        { label: '5. Sök perspektiven', text: 'Hur beskrevs migrationen av dem som flyttade respektive av myndigheter?' },
      ],
      note: 'Sök källor som ger migranterna röst. Myndighetskällor beskriver ofta rörelsen, men sällan upplevelsen.',
    },
    example: {
      title: 'Genomräknat exempel: svensk emigration',
      steps: [
        { label: '1. Rörelsen', text: 'Omkring en miljon svenskar emigrerade till Nordamerika mellan 1850 och 1930.' },
        { label: '2. Pushfaktorer', text: 'Jordbrist, befolkningsökning och religiös förföljelse i Sverige.' },
        { label: '3. Pullfaktorer', text: 'Billig mark i Mellanvästern och arbete i industristäder.' },
        { label: '4. Nätverk', text: 'Brev från släktingar och agenter sänkte tröskeln för att resa.' },
        { label: '5. Följder', text: 'Sverige förlorade arbetskraft, medan svenskamerikanska samhällen växte fram med egna kyrkor och tidningar.' },
      ],
    },
    misconceptions: [
      { myth: 'Migration är ett modernt fenomen.', correction: 'Migration har förekommit i alla perioder. Det som förändrats är skala, teknik och regelverk.' },
      { myth: 'Migranter var passiva offer.', correction: 'Migranter fattade beslut, byggde nätverk och påverkade både hemort och destination.' },
      { myth: 'Kulturmöten sker mellan jämlika parter.', correction: 'De sker ofta under ojämlika maktförhållanden, vilket påverkar vilka kulturyttringar som värderas.' },
      { myth: 'Assimilation och integration betyder samma sak.', correction: 'Assimilation innebär att ge upp sitt ursprung, integration att delta utan att tvingas överge det.' },
    ],
    exam: [
      'Kunna förklara push- och pullfaktorer.',
      'Kunna analysera ett migrationsförlopp.',
      'Kunna redogöra för kolonialismens kulturmöten.',
      'Kunna beskriva emigrationen till Amerika och dess följder.',
      'Kunna diskutera begreppen assimilation och integration.',
      'Kunna söka källor som ger migranternas perspektiv.',
    ],
    inquiry: 'Läs ett utvandrarbrief och analysera vilka förväntningar och erfarenheter det förmedlar.',
    assessment:
      'Du visar att du kan området när du kan förklara migration med flera faktorer och diskutera makt i kulturmöten.',
  },

  'krig-fred-och-folkmord': {
    title: 'Krig, fred och folkmord',
    summary:
      'Kapitlet behandlar världskrigen, kalla kriget, FN och folkrätten samt folkmord och mänskliga rättigheter.',
    concepts: ['världskrig', 'kalla kriget', 'folkrätten', 'folkmord', 'mänskliga rättigheter'],
    intro: [
      '1900-talet präglades av storskaliga krig och av försök att bygga institutioner för fred. Båda rörelserna formar fortfarande världen.',
      'Kapitlet undersöker konflikternas orsaker och de försök till skydd som växte fram som svar på dem.',
    ],
    parts: [
      {
        heading: '1. Världskrigen',
        paragraphs: [
          'Första världskriget utlöstes 1914 av ett mord i Sarajevo, men orsakerna låg i allianser, nationalism och rivalitet mellan stormakter.',
          'Andra världskriget var en följd av Nazitysklands expansionspolitik och rasideologi. Förintelsen blev det mest systematiska folkmordet i modern tid.',
          'Krigen förändrade Europas maktställning och ledde till nya institutioner för att förhindra nya storkrig.',
        ],
      },
      {
        heading: '2. Kalla kriget',
        paragraphs: [
          'Efter 1945 delades världen i två block ledda av USA och Sovjetunionen. Konflikten var ideologisk, ekonomisk och militär men undvek direkt storkrig.',
          'Kärnvapen skapade en balans präglad av avskräckning. Krig utkämpades i stället som proxikrig och genom underrättelseverksamhet.',
          'Berlins mur, Koreakriget och Kubakrisen är exempel på hur konflikten konkretiserades. Den tog slut i och med Sovjetunionens upplösning 1991.',
        ],
      },
      {
        heading: '3. FN och folkrätten',
        paragraphs: [
          'Förenta nationerna grundades 1945 för att bevara fred, skydda mänskliga rättigheter och främja samarbete. Säkerhetsrådet fick ansvar för fred och säkerhet.',
          'Folkrätten bygger på avtal mellan stater, till exempel Genèvekonventionerna om krigets lagar. Den begränsar vad som får göras i krig.',
          'Folkrätten är beroende av att stater följer den. Sanktioner, domstolar och opinion är verktyg för att skapa efterlevnad.',
        ],
      },
      {
        heading: '4. Folkmord och mänskliga rättigheter',
        paragraphs: [
          'Folkmord definieras som handlingar med avsikt att helt eller delvis förinta en nationell, etnisk, raslig eller religiös grupp.',
          'Förintelsen, folkmordet i Rwanda och massakrerna i Bosnien är exempel som präglat diskussionen om det internationella samfundets ansvar.',
          'Principen om ansvar att skydda innebär att stater har ansvar för sin befolkning och att omvärlden kan ingripa när staten inte skyddar den. Principen är omstridd i praktiken.',
        ],
      },
    ],
    model: {
      title: 'Modell: konflikt och skydd',
      formula: 'orsaker + eskalerning + institutioner ⇒ fred eller fortsatt konflikt',
      symbols: [
        { symbol: 'folkmord', meaning: 'avsiktlig förintelse av en grupp' },
        { symbol: 'folkrätten', meaning: 'regler som stater kommit överens om' },
        { symbol: 'avskräckning', meaning: 'att hindra angrepp genom hot om motåtgärd' },
      ],
      note: 'Institutioner kan förebygga konflikt men inte ersätta politisk vilja. Regelverk utan efterlevnad får svag effekt.',
    },
    process: {
      title: 'Analysera en konflikt',
      steps: [
        { label: '1. Kartlägg parterna', text: 'Vilka stater och grupper är inblandade och vad vill de?' },
        { label: '2. Analysera orsakerna', text: 'Ideologi, ekonomi, nationalism och historiska konflikter.' },
        { label: '3. Följ eskalerningen', text: 'Vilka händelser förvärrade konflikten?' },
        { label: '4. Granska skyddet', text: 'Vilka institutioner och regler försökte begränsa våldet?' },
        { label: '5. Bedöm följderna', text: 'Vad blev resultatet för människor, stater och internationellt samarbete?' },
      ],
      note: 'Skilj på strukturella orsaker och utlösande händelser. Båda behövs i en fullständig förklaring.',
    },
    example: {
      title: 'Genomräknat exempel: Förintelsen som historisk händelse',
      steps: [
        { label: '1. Ideologi', text: 'Nazismens raslära definierade judar och andra grupper som fiender.' },
        { label: '2. Institutioner', text: 'Byråkrati, järnvägar och läger gjorde ett industriellt mord möjligt.' },
        { label: '3. Eskalerning', text: 'Från diskriminering och segregation till systematisk deportation och mord.' },
        { label: '4. Kunskap', text: 'Samtida dokument, vittnesmål och efterkrigstidens rättegångar ger belägg för förloppet.' },
        { label: '5. Slutsats', text: 'Förintelsen var inte en enskild handling utan en process som möjliggjordes av ideologi, byråkrati och bristande motstånd.' },
      ],
    },
    misconceptions: [
      { myth: 'Första världskriget började enbart på grund av mordet i Sarajevo.', correction: 'Mordet var en utlösande händelse. Orsakerna låg i allianssystem, nationalism och rivalitet.' },
      { myth: 'Kalla kriget var ett krig utan konflikter.', correction: 'Det utkämpades proxikrig och kostade många människor livet, även om stormakterna undvek direkt krig.' },
      { myth: 'FN kan alltid stoppa konflikter.', correction: 'FN:s handlingskraft beror på medlemsstaternas vilja, särskilt i säkerhetsrådet.' },
      { myth: 'Folkmord är en plötslig händelse utan förvarning.', correction: 'Folkmord föregås ofta av diskriminering, propaganda och successiv eskalering.' },
    ],
    exam: [
      'Kunna förklara orsaker till världskrigen.',
      'Kunna beskriva kalla krigets strukturer.',
      'Kunna redogöra för FN:s roll.',
      'Kunna förklara vad folkrätten reglerar.',
      'Kunna definiera folkmord och ge exempel.',
      'Kunna diskutera ansvar att skydda.',
    ],
    inquiry: 'Jämför två källor om Förintelsen och diskutera vilka perspektiv de ger.',
    assessment:
      'Du visar att du kan området när du kan förklara konflikter med flera orsaker och diskutera skyddet av mänskliga rättigheter.',
  },

  'historia-i-digitala-medier': {
    title: 'Historia i digitala medier',
    summary:
      'Kapitlet behandlar digitala källor och arkiv, minnespolitik och monument, historia i populärkultur samt hur historiska påståenden granskas online.',
    concepts: ['digitalt arkiv', 'minnespolitik', 'populärhistoria', 'källgranskning', 'historiebruk'],
    intro: [
      'Digitaliseringen har gjort historiskt material tillgängligt för fler, men också gjort det lättare att sprida felaktiga påståenden med historisk inramning.',
      'Kapitlet undersöker hur historia används i digitala medier och hur påståenden kan granskas.',
    ],
    parts: [
      {
        heading: '1. Digitala källor och arkiv',
        paragraphs: [
          'Digitaliserade arkiv gör det möjligt att söka i stora mängder material, men urvalet är gjort av någon. Det som digitaliserats är inte detsamma som allt som finns.',
          'Bilder och filmer kan spridas utan ursprung. Omvänd bildsökning och kontroll av publiceringsdatum är grundläggande metoder för att spåra material.',
          'Digitala källor kräver samma källkritik som analoga. Ny teknik ändrar åtkomsten, inte kraven på eftertanke.',
        ],
      },
      {
        heading: '2. Minnespolitik och monument',
        paragraphs: [
          'Monument och minnesdagar uttrycker vad ett samhälle väljer att minnas. De är därför också politiska: valet av personer och händelser säger något om värderingar.',
          'Debatter om statyer och gatunamn handlar ofta om hur historiska personers handlingar ska vägas mot deras samtid.',
          'Att ifrågasätta ett monument är inte att förneka historien. Det kan vara ett sätt att bredda vilka erfarenheter som får ta plats.',
        ],
      },
      {
        heading: '3. Historia i populärkultur',
        paragraphs: [
          'Filmer, spel och romaner gör historia levande men förenklar ofta för att skapa dramatik. De är inte forskning, men de påverkar föreställningar om det förflutna.',
          'Historiskt drama kan vara välresearchat men ändå välja bort komplexitet. Frågan är vad förenklingen gör med förståelsen.',
          'Populärkultur kan fungera som ingång till historia. Den blir problematisk först när den används som faktakälla utan granskning.',
        ],
      },
      {
        heading: '4. Granska historiska påståenden online',
        paragraphs: [
          'Historiska påståenden sprids ofta med bilder och citat som saknar sammanhang. Kontrollera citatets ursprung och om bilden verkligen hör till händelsen.',
          'Var uppmärksam på urval som presenteras som hela sanningen. Ett äkta citat kan användas för att ge en felaktig bild av en persons åsikter.',
          'Sök efter forskning och källor som är oberoende av varandra. Historiebruk i propaganda bygger ofta på att ett fåtal belägg får representera helheten.',
        ],
      },
    ],
    model: {
      title: 'Modell: granska ett historiskt påstående',
      formula: 'ursprung + sammanhang + oberoende belägg ⇒ bedömning',
      symbols: [
        { symbol: 'minnespolitik', meaning: 'hur samhällen väljer att minnas' },
        { symbol: 'urval', meaning: 'vad som lyfts fram och vad som utelämnas' },
        { symbol: 'oberoende belägg', meaning: 'källor som inte bygger på varandra' },
      ],
      note: 'Ett äkta citat kan användas vilseledande. Äkthet och relevans är två olika frågor.',
    },
    process: {
      title: 'Granska ett historiskt påstående',
      steps: [
        { label: '1. Identifiera påståendet', text: 'Vad sägs exakt, och vilken period eller person gäller det?' },
        { label: '2. Spåra ursprunget', text: 'Var kommer citatet, bilden eller siffran ifrån?' },
        { label: '3. Pröva sammanhanget', text: 'Stämmer det med vad andra källor säger om perioden?' },
        { label: '4. Sök oberoende belägg', text: 'Finns forskning eller samtida källor som stöder påståendet?' },
        { label: '5. Bedöm syftet', text: 'Varför sprids påståendet just nu, och av vem?' },
      ],
      note: 'Om påståendet inte kan spåras till någon källa ska det inte användas som belägg, hur rimligt det än låter.',
    },
    example: {
      title: 'Genomräknat exempel: ett citat utan sammanhang',
      steps: [
        { label: '1. Påståendet', text: 'Ett citat tillskrivs en historisk politiker och sprids som bevis för en åsikt.' },
        { label: '2. Ursprung', text: 'Citaten går att spåra till ett tal, men meningen är lyft ur ett resonemang där personen argumenterade mot just den åsikten.' },
        { label: '3. Sammanhang', text: 'I originalet följs meningen av ett "men" som vänder betydelsen.' },
        { label: '4. Slutsats', text: 'Citatet är äkta men används vilseledande genom att sammanhanget tagits bort.' },
        { label: '5. Lärdom', text: 'Kontrollera alltid hela stycket, inte bara den citerade meningen.' },
      ],
    },
    misconceptions: [
      { myth: 'Digitaliserat material är neutralt och komplett.', correction: 'Någon har valt vad som digitaliseras. Urvalet påverkar vilken historia som blir lättillgänglig.' },
      { myth: 'Ett äkta citat är alltid ett giltigt belägg.', correction: 'Citatet måste också vara relevant och återgivet i sitt sammanhang.' },
      { myth: 'Populärhistoria är värdelös som kunskapskälla.', correction: 'Den kan ge överblick och intresse, men måste granskas och kompletteras med forskning.' },
      { myth: 'Monument är neutrala minnesmärken.', correction: 'De uttrycker val av vad som ska minnas och har därför politisk betydelse.' },
    ],
    exam: [
      'Kunna använda digitala arkiv källkritiskt.',
      'Kunna spåra bilder och citat till ursprung.',
      'Kunna diskutera minnespolitik och monument.',
      'Kunna bedöma historia i populärkultur.',
      'Kunna granska ett historiskt påstående online.',
      'Kunna förklara hur urval formar historiebruk.',
    ],
    inquiry: 'Välj ett historiskt påstående som sprids i sociala medier och granska det med minst tre oberoende källor.',
    assessment:
      'Du visar att du kan området när du kan spåra ett påstående till ursprung och bedöma dess sammanhang och syfte.',
  },
};

export const historia1b1Chapters = Object.entries(historia1b1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
