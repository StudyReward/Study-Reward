// Spanska – kultur och samhälle, tre progressionssteg.

import { lesson } from './helpers.mjs';

export const spanskaKultur = [
  lesson('kultur', 'nyb1', {
    slug: 'vardagsliv',
    title: 'Vardagsliv, tider och högtider',
    description: 'Hälsningar, måltidernas tider, skoldagen och de högtider som präglar året i spansktalande länder.',
    intro: 'Kultur är inte bara högtider utan också hur dagen är upplagd. När spanska elever byter skola eller besöker en familj i Spanien märker de snabbt att tiderna för mat, skola och umgänge skiljer sig från Sverige. Den här lektionen ger dig sammanhanget bakom språket.',
    goals: [
      'Hälsa och ta farväl på ett sätt som passar situationen.',
      'Förstå hur måltiderna och skoldagen är upplagda.',
      'Känna till de viktigaste högtiderna och deras datum.',
      'Jämföra spanska och svenska vardagsvanor utan stereotyper.',
    ],
    explain: [
      'Hälsningen skiljer sig mellan situationer. Mellan vänner och bekanta är två kindkyssar vanliga, en på varje kind, medan man i formella sammanhang tar i hand. Män tar ofta i hand även med vänner. Att säga hola eller buenos días när man kommer in i en affär eller väntrum är vanligt och förväntas.',
      'Måltiderna är förskjutna jämfört med Sverige. Desayuno är lätt, ofta kaffe och en smörgås. Comida äts mitt på dagen, ungefär klockan 14–15, och är dagens huvudmål. Cena äts sent, ofta 21–22. Efter comida följer ofta sobremesa, samtalet vid bordet. I mindre städer kan butiker stänga några timmar mitt på dagen.',
      'Skoldagen varierar mellan regioner och skolor. Många skolor har lektioner från omkring 8 till 14 eller 15, med en paus för mat. Läxor och prov är vanliga, och betygssystemet skiljer sig från det svenska. Högtider som Navidad, Reyes och Semana Santa påverkar skolåret, och lokala fiestas kan stänga skolor i några dagar.',
    ],
    rules: [
      {
        title: 'Hälsa och artighet',
        text: 'Två kindkyssar mellan vänner och bekanta, handskakning i formella sammanhang. Hälsa när du kommer in i en affär, hiss eller väntrum.',
        examples: [['¡Hola! ¿Qué tal?', 'Hej! Läget?'], ['Buenos días, ¿qué desea?', 'God morgon, vad önskar ni?'], ['Encantado de conocerte.', 'Trevligt att träffas.']],
      },
      {
        title: 'Måltider och tider',
        text: 'Desayuno på morgonen, comida 14–15, cena 21–22. Sobremesa är samtalet efter maten. Tiderna varierar mellan regioner och mellan vardag och helg.',
        examples: [['Desayuno a las ocho.', 'Jag äter frukost klockan åtta.'], ['Comemos a las dos.', 'Vi äter lunch klockan två.'], ['Cenamos a las nueve.', 'Vi äter middag klockan nio.']],
      },
      {
        title: 'Högtider',
        text: 'Navidad firas 24–25 december, Reyes 6 januari och Semana Santa veckan före påsk. Día de los Muertos firas 1–2 november i Mexiko. Lokala fiestas är viktiga.',
        examples: [['La Nochebuena es el 24 de diciembre.', 'Julafton är den 24 december.'], ['El Día de Reyes es el 6 de enero.', 'Trettondedag jul är den 6 januari.'], ['La Semana Santa cambia cada año.', 'Påskveckan infaller olika varje år.']],
      },
      {
        title: 'Skola och familj',
        text: 'Skoldagen är ofta 8–15. Familjen är central, och det är vanligt att flera generationer träffas på söndagar. Många ungdomar bor hemma länge.',
        examples: [['Voy al colegio a las ocho.', 'Jag går till skolan klockan åtta.'], ['Los domingos comemos con los abuelos.', 'På söndagarna äter vi med morföräldrarna.'], ['Mi familia es muy importante para mí.', 'Min familj är mycket viktig för mig.']],
      },
    ],
    tables: [
      {
        title: 'Måltider och tider',
        head: ['Måltid', 'Spanska', 'Vanlig tid'],
        rows: [
          ['Frukost', 'el desayuno', '7–9'],
          ['Lunch', 'la comida', '14–15'],
          ['Mellanmål', 'la merienda', '17–18'],
          ['Middag', 'la cena', '21–22'],
        ],
        note: 'Tiderna varierar: i norra Spanien äts ofta något tidigare än i söder.',
      },
      {
        title: 'Högtider',
        head: ['Högtid', 'Datum', 'Tradition'],
        rows: [
          ['Navidad', '24–25 december', 'Familjemiddag och gåvor'],
          ['Nochevieja', '31 december', 'Tolv druvor vid midnatt'],
          ['Día de Reyes', '6 januari', 'Gåvor och tretårta'],
          ['Semana Santa', 'Veckan före påsk', 'Processioner'],
          ['Día de los Muertos', '1–2 november', 'Mexikansk minnesfest'],
        ],
        note: 'Nochevieja-traditionen med tolv druvor följs i många spansktalande länder.',
      },
      {
        title: 'Vardagsvanor',
        head: ['Vanor', 'Spanien', 'Sverige'],
        rows: [
          ['Lunch', '14–15', '12–13'],
          ['Middag', '21–22', '18–19'],
          ['Butiker', 'Kan stänga mitt på dagen', 'Oftast öppna'],
          ['Söndag', 'Familjedag', 'Varierar'],
        ],
        note: 'Jämförelsen är en förenkling. Storstäder och landsbygd skiljer sig mycket.',
      },
    ],
    examples: [
      { target: 'En España es normal comer a las dos.', sv: 'I Spanien är det normalt att äta lunch klockan två.', why: 'Comida ligger mitt på eftermiddagen.', note: 'a las dos = klockan två.' },
      { target: 'Los domingos comemos con toda la familia.', sv: 'På söndagarna äter vi med hela familjen.', why: 'Söndagslunchen är ofta en familjeangelägenhet.', note: 'toda la familia = hela familjen.' },
      { target: 'El 6 de enero los niños reciben regalos.', sv: 'Den 6 januari får barnen presenter.', why: 'Reyes är en viktig gåvohögtid i Spanien.', note: 'recibir = få/ta emot.' },
      { target: 'En Nochevieja comemos doce uvas.', sv: 'På nyårsafton äter vi tolv druvor.', why: 'Traditionen med tolv druvor vid midnatt.', note: 'uvas = druvor.' },
      { target: 'Las tiendas cierran a las dos.', sv: 'Butikerna stänger klockan två.', why: 'Många butiker har stängt mitt på dagen.', note: 'cerrar = stänga.' },
      { target: 'La sobremesa puede durar una hora.', sv: 'Samtalet vid bordet kan vara i en timme.', why: 'Sobremesa är en viktig del av måltiden.', note: 'durar = vara/ pågå.' },
      { target: 'En Semana Santa hay procesiones.', sv: 'Under påskveckan finns det processioner.', why: 'Semana Santa är en av de viktigaste religiösa högtiderna.', note: 'hay = det finns.' },
      { target: 'Mi familia vive cerca de Valencia.', sv: 'Min familj bor nära Valencia.', why: 'cerca de anger närhet.', note: 'Valencia ligger vid Medelhavet.' },
    ],
    compare: {
      title: 'Samma högtid, olika traditioner',
      text: 'Julen firas i både Sverige och Spanien, men traditionerna skiljer sig. I Sverige är julafton den 24 december den stora dagen; i Spanien är Nochebuena den 24 och juldagen den 25, medan Reyes den 6 januari är den stora gåvodagen i många familjer.',
      rows: [
        ['Nochebuena', '24 december', 'Familjemiddag i Spanien'],
        ['Navidad', '25 december', 'Juldagen'],
        ['Julafton', '24 december', 'Stor gåvodag i Sverige'],
        ['Reyes', '6 januari', 'Gåvor i Spanien'],
        ['Trettondedag jul', '6 januari', 'Avslutar julen i Sverige'],
      ],
    },
    why: 'Språk och vardag hänger ihop. När du vet när måltiderna äts och varför butikerna stänger mitt på dagen blir det lättare att förstå texter, filmer och samtal. Kultur är inte en lista av kuriosa utan sammanhanget som orden används i.',
    mistakes: [
      { wrong: 'Alla i Spanien sover siesta varje dag.', right: 'Siesta är vanligare i mindre städer och på landsbygden, och långt ifrån alla har möjlighet.', why: 'Stereotyper förenklar en verklighet som varierar mellan regioner och yrken.' },
      { wrong: 'Man hälsar alltid med kindkyssar.', right: 'I formella sammanhang tar man i hand.', why: 'Hälsningen beror på relation och situation.' },
      { wrong: 'Spansk lunch äts klockan tolv.', right: 'Comida äts oftast 14–15.', why: 'Måltiderna är förskjutna jämfört med Sverige.' },
      { wrong: 'Alla spansktalande länder firar samma högtider.', right: 'Högtiderna varierar mellan länder och regioner.', why: 'Día de los Muertos är till exempel mexikansk, inte spansk.' },
    ],
    exceptions: [
      'I Katalonien finns egna traditioner som Tió de Nadal och Sant Jordi.',
      'I norra Spanien äts måltiderna ofta något tidigare än i söder.',
      'I Latinamerika varierar både mat och högtider kraftigt mellan länderna.',
    ],
    vocab: [
      ['la comida', 'lunchen'], ['la cena', 'middagen'], ['el desayuno', 'frukosten'],
      ['la sobremesa', 'samtalet vid bordet'], ['la tienda', 'butiken'], ['cerrar', 'stänga'],
      ['la familia', 'familjen'], ['los abuelos', 'mor- och farföräldrar'], ['la fiesta', 'festen'],
      ['el regalo', 'presenten'], ['la uva', 'druvan'], ['la procesión', 'processionen'],
    ],
    dialogue: {
      title: 'Middag hos en spansk familj',
      lines: [
        ['Sofía', '¿A qué hora cenamos?', 'Vid vilken tid äter vi middag?'],
        ['Mamá', 'A las nueve, como siempre. ¿Tienes hambre?', 'Klockan nio, som vanligt. Är du hungrig?'],
        ['Sofía', 'Un poco. ¿Puedo ayudar?', 'Lite. Kan jag hjälpa till?'],
        ['Mamá', 'Sí, pon la mesa, por favor.', 'Ja, duka bordet, tack.'],
        ['Sofía', '¿Vienen los abuelos?', 'Kommer morföräldrarna?'],
        ['Mamá', 'Sí, y también tu tía.', 'Ja, och din moster också.'],
      ],
      note: 'cenar = äta middag, poner la mesa = duka bordet. Lägg märke till att middagen äts klockan nio.',
    },
    practice: [
      { task: 'Jämför en svensk och en spansk skoldag i fem meningar.', model: 'En Suecia voy a la escuela a las ocho. En España también, pero comemos a las dos.' },
      { task: 'Beskriv en högtid du känner till och när den firas.', model: 'En Suecia celebramos la Navidad el 24 de diciembre con una cena familiar.' },
    ],
    summary: [
      'Hälsningen varierar: kindkyssar mellan vänner, handskakning formellt.',
      'Comida äts 14–15 och cena 21–22; sobremesa är en del av måltiden.',
      'Navidad, Reyes och Semana Santa präglar skolåret.',
      'Kulturella vanor varierar mellan regioner och länder.',
    ],
    apply: [
      'Skriv ett kort program för en spansk skoldag med tider.',
      'Jämför två högtider i Spanien och Sverige.',
      'Intervjua en klasskamrat om en familjetradition och sammanfatta på spanska.',
    ],
  }),

  lesson('kultur', 'forts1', {
    slug: 'samhalle',
    title: 'Regioner, språk och samhälle',
    description: 'Spaniens autonoma regioner, de samoficiella språken, geografi, transporter, bostäder, medier och ungas villkor.',
    intro: 'Spanien är inte en enhetlig kultur utan en stat byggd av regioner med egna språk och traditioner. Att känna till skillnaderna hjälper dig att förstå texter, nyheter och samtal – och att inte dra för snabba slutsatser om ”spanjorer” som en enda grupp.',
    goals: [
      'Känna till Spaniens autonoma regioner och samoficiella språk.',
      'Förstå skillnader mellan stad och landsbygd i geografi och vardag.',
      'Känna till centrala samhällsfrågor som bostad, arbete och medier.',
      'Diskutera likheter och skillnader med Sverige på ett nyanserat sätt.',
    ],
    explain: [
      'Spanien består av 17 autonoma regioner och två autonoma städer, Ceuta och Melilla. Regionerna har olika grad av självstyre och egna parlament. I Katalonien, Galicien och Baskien är katalanska, galiciska och baskiska samoficiella språk tillsammans med spanska, och i Katalonien även aranesiska. Skyltar, medier och undervisning kan därför vara tvåspråkiga.',
      'Geografin präglar vardagen. Den stora högplatån meseta ligger i mitten, Pyrenéerna bildar gräns mot Frankrike och kusterna är viktiga för turism och fiske. Madrid är huvudstad och ligger mitt i landet, medan Barcelona, Valencia och Sevilla är andra stora centrum. Klimatet varierar från fuktigt Atlantklimat i norr till torrt medelhavsklimat i söder.',
      'Samhällsfrågor som återkommer i nyheter är ungdomsarbetslöshet, bostadspriser och regionala skillnader. Många unga bor hemma längre än i Sverige, och uthyrning av rum är vanligt i storstäderna. Medier som TVE, El País och El Mundo har nationell räckvidd, men regionala medier är starka. Fotboll är en central del av populärkulturen, med klubbar som Real Madrid och FC Barcelona.',
    ],
    rules: [
      {
        title: 'Regioner och språk',
        text: '17 autonoma regioner och två autonoma städer. Samoficiella språk: katalanska, galiciska, baskiska och aranesiska. Spanska är officiellt i hela landet.',
        examples: [['Cataluña', 'Katalonien'], ['el catalán', 'katalanskan'], ['el euskera', 'baskiskan'], ['Galicia', 'Galicien']],
      },
      {
        title: 'Geografi och klimat',
        text: 'Meseta är den centrala högplatån. Pyrenéerna i norr, Medelhavet i öster och söder, Atlanten i nordväst. Klimatet varierar kraftigt mellan regionerna.',
        examples: [['la meseta', 'högplatån'], ['los Pirineos', 'Pyrenéerna'], ['el Mediterráneo', 'Medelhavet'], ['el Atlántico', 'Atlanten']],
      },
      {
        title: 'Samhälle och vardag',
        text: 'Ungdomsarbetslöshet, bostadspriser och regionala skillnader är centrala frågor. Många unga bor hemma längre. Kollektivtrafik och höghastighetståg byggs ut.',
        examples: [['el paro juvenil', 'ungdomsarbetslösheten'], ['el alquiler', 'hyran'], ['el AVE', 'höghastighetståget'], ['la vivienda', 'bostaden']],
      },
      {
        title: 'Medier och populärkultur',
        text: 'TVE är public service, El País och El Mundo är stora dagstidningar. Fotboll, film och musik har stor plats i populärkulturen.',
        examples: [['la televisión pública', 'public service-tv'], ['el periódico', 'tidningen'], ['el fútbol', 'fotbollen'], ['el cine español', 'spansk film']],
      },
    ],
    tables: [
      {
        title: 'Regioner och språk',
        head: ['Region', 'Huvudstad', 'Samoficiellt språk'],
        rows: [
          ['Cataluña', 'Barcelona', 'katalanska'],
          ['Galicia', 'Santiago de Compostela', 'galiciska'],
          ['País Vasco', 'Vitoria-Gasteiz', 'baskiska'],
          ['Comunidad Valenciana', 'Valencia', 'valencianska (katalanska)'],
          ['Andalucía', 'Sevilla', '–'],
        ],
        note: 'Valencianska betraktas av många som en variant av katalanska.',
      },
      {
        title: 'Geografi',
        head: ['Plats', 'Kännetecken'],
        rows: [
          ['Meseta', 'Central högplatå med Madrid'],
          ['Pyrenéerna', 'Bergskedja mot Frankrike'],
          ['Medelhavskusten', 'Turism och jordbruk'],
          ['Atlantkusten', 'Fuktigare klimat, fiske'],
          ['Kanarieöarna', 'Subtropiskt klimat utanför Afrika'],
        ],
        note: 'Klimatet varierar från fuktigt nordväst till torrt sydöst.',
      },
      {
        title: 'Samhällsfrågor',
        head: ['Område', 'Spanska', 'Kommentar'],
        rows: [
          ['Arbetslöshet', 'el desempleo', 'Särskilt hög bland unga'],
          ['Bostad', 'la vivienda', 'Höga priser i storstäder'],
          ['Transporter', 'el transporte público', 'Tåg och buss är viktiga'],
          ['Medier', 'los medios', 'Nationella och regionala'],
        ],
        note: 'Siffror förändras över tid. Kontrollera aktuella källor i skolarbeten.',
      },
    ],
    examples: [
      { target: 'En Cataluña se habla catalán y español.', sv: 'I Katalonien talas katalanska och spanska.', why: 'Båda språken är officiella i regionen.', note: 'se habla = man talar.' },
      { target: 'Madrid está en el centro de la meseta.', sv: 'Madrid ligger mitt på högplatån.', why: 'Geografisk placering.', note: 'el centro = mitten.' },
      { target: 'El AVE conecta Madrid y Barcelona.', sv: 'Höghastighetståget förbinder Madrid och Barcelona.', why: 'Transportfrågor är centrala i samhällsdebatten.', note: 'conectar = förbinda.' },
      { target: 'Muchos jóvenes viven con sus padres hasta los treinta.', sv: 'Många unga bor hos sina föräldrar till trettio.', why: 'Bostadspriser och arbetsmarknad påverkar ungas situation.', note: 'hasta = till/upp till.' },
      { target: 'El paro juvenil es un problema importante.', sv: 'Ungdomsarbetslösheten är ett viktigt problem.', why: 'Återkommande samhällsfråga.', note: 'juvenil = ungdoms-.' },
      { target: 'En Galicia llueve mucho.', sv: 'I Galicien regnar det mycket.', why: 'Klimatet i nordväst är fuktigare.', note: 'llueve = det regnar.' },
      { target: 'La televisión pública se llama TVE.', sv: 'Public service-tv heter TVE.', why: 'Mediekunskap.', note: 'se llama = kallas.' },
      { target: 'El fútbol es muy popular en toda España.', sv: 'Fotboll är mycket populärt i hela Spanien.', why: 'Populärkulturell kontext.', note: 'en toda España = i hela Spanien.' },
    ],
    compare: {
      title: 'Regionalt självstyre',
      text: 'Spanien är en stat med autonoma regioner, inte en federation som Tyskland eller USA. Skillnaden är viktig när man läser om katalansk och baskisk politik.',
      rows: [
        ['Estado autonómico', 'Autonom stat', 'Spaniens modell'],
        ['Bundesrepublik', 'Förbundsrepublik', 'Tysklands modell'],
        ['Comunidad autónoma', 'Autonom region', '17 i Spanien'],
        ['Provincia', 'Provins', 'Underindelning av regionerna'],
      ],
    },
    why: 'När du känner till regioner, språk och samhällsfrågor blir nyhetstexter begripliga. Du kan också skilja mellan nationella och regionala perspektiv, vilket är avgörande för att förstå debatter om språk, självstyre och identitet.',
    mistakes: [
      { wrong: 'Spanska är det enda språket i Spanien.', right: 'Flera regioner har samoficiella språk.', why: 'Katalanska, galiciska och baskiska är officiella i sina regioner.' },
      { wrong: 'Spanien är en förbundsstat som Tyskland.', right: 'Spanien är en autonom stat med 17 regioner.', why: 'Begreppen liknar varandra men har olika juridisk grund.' },
      { wrong: 'Siesta är en nationell lag.', right: 'Siesta är en vana som varierar mellan regioner och yrken.', why: 'Det finns ingen lag om siesta.' },
      { wrong: 'Alla spansktalande bor i Spanien.', right: 'Majoriteten bor i Latinamerika och USA.', why: 'Språket är globalt, inte knutet till en stat.' },
    ],
    exceptions: [
      'Katalanska, galiciska och baskiska har olika status och användning i skola och förvaltning.',
      'Kanarieöarna ligger geografiskt i Afrika men tillhör Spanien.',
      'Ceuta och Melilla är autonoma städer, inte regioner.',
    ],
    vocab: [
      ['la comunidad autónoma', 'den autonoma regionen'], ['el idioma', 'språket'],
      ['el clima', 'klimatet'], ['la costa', 'kusten'], ['el desempleo', 'arbetslösheten'],
      ['la vivienda', 'bostaden'], ['el transporte', 'transporten'], ['los medios', 'medierna'],
      ['la región', 'regionen'], ['la población', 'befolkningen'], ['el gobierno', 'regeringen'], ['la cultura', 'kulturen'],
    ],
    dialogue: {
      title: 'Ett samtal om regioner',
      lines: [
        ['Eva', '¿Por qué hay carteles en dos idiomas en Barcelona?', 'Varför finns det skyltar på två språk i Barcelona?'],
        ['Jordi', 'Porque el catalán es cooficial en Cataluña.', 'Eftersom katalanskan är samoficiell i Katalonien.'],
        ['Eva', '¿Y en Galicia?', 'Och i Galicien?'],
        ['Jordi', 'Allí se habla gallego, que se parece al portugués.', 'Där talas galiciska, som liknar portugisiska.'],
        ['Eva', 'Es interesante que un país tenga tantas lenguas.', 'Det är intressant att ett land har så många språk.'],
        ['Jordi', 'Sí, y cada región tiene su historia.', 'Ja, och varje region har sin historia.'],
      ],
      note: 'cooficial = samoficiell. Lägg märke till att jämförelsen med portugisiska hjälper förståelsen.',
    },
    practice: [
      { task: 'Skriv fem meningar om Spaniens geografi med ord från tabellen.', model: 'La meseta está en el centro. Los Pirineos están en el norte. El Mediterráneo baña el este.' },
      { task: 'Jämför en samhällsfråga i Spanien och Sverige.', model: 'En España el alquiler es caro en las ciudades. En Suecia también, pero hay más vivienda pública.' },
    ],
    summary: [
      'Spanien har 17 autonoma regioner och två autonoma städer.',
      'Katalanska, galiciska och baskiska är samoficiella i sina regioner.',
      'Geografi och klimat varierar kraftigt mellan norr och söder.',
      'Bostad, ungdomsarbetslöshet och medier är centrala samhällsfrågor.',
    ],
    apply: [
      'Välj en region och presentera dess språk, geografi och en tradition.',
      'Läs en nyhet från en spansk tidning och identifiera vilken region den handlar om.',
      'Jämför skolstart och skoldagens längd mellan Spanien och Sverige.',
    ],
  }),

  lesson('kultur', 'fordj1', {
    slug: 'identitet',
    title: 'Historia, identitet och språkets värld',
    description: 'Spaniens och Latinamerikas historia, kolonialt arv, minoritetsspråk, migration och debatten om identitet.',
    intro: 'Identitet är ett av de mest diskuterade temaområdena i spansktalande samhällen. Historia, kolonialism, migration och språkpolitik formar hur människor beskriver sig själva och sina länder. Den här lektionen ger dig underlag för att analysera texter och föra nyanserade samtal.',
    goals: [
      'Känna till centrala händelser i Spaniens moderna historia.',
      'Förstå det koloniala arvet och Latinamerikas språkliga mångfald.',
      'Diskutera migration, identitet och språkpolitik med belägg.',
      'Analysera hur historia används i samhällsdebatten.',
    ],
    explain: [
      '1492 är ett symbolår: de katolska monarkerna avslutade återerövringen av Granada och Columbus nådde Amerika. Det inledde den spanska koloniseringen av stora delar av Amerika, med omfattande konsekvenser för ursprungsbefolkningar, språk och ekonomier. Under 1500- och 1600-talen var Spanien en global stormakt, men imperiet försvagades successivt och förlorade sina sista kolonier i Amerika och Asien 1898.',
      '1900-talet präglades av inbördeskriget 1936–1939 och Francos diktatur 1939–1975. Efter Francos död följde en transitionsprocess som ledde till demokratisk konstitution 1978 och EU-medlemskap 1986. Historien är fortfarande politiskt laddad: minnet av kriget, massgravarna och diktaturens offer debatteras i lagstiftning och offentliga minnesmärken.',
      'Latinamerika består av mer än tjugo länder med egna historier. Spanska är officiellt språk i de flesta, men ursprungsspråk som quechua, aymara och guaraní talas av miljontals människor, och guaraní är samoficiellt i Paraguay. Migration har gått i båda riktningar, och i USA bor en stor spansktalande befolkning. Språk och identitet hänger ihop med klass, region och familjehistoria.',
    ],
    rules: [
      {
        title: 'Modern spansk historia',
        text: '1898 förlorade Spanien sina sista kolonier. Inbördeskrig 1936–1939, diktatur 1939–1975, demokratisk konstitution 1978 och EU-medlemskap 1986.',
        examples: [['la Guerra Civil', 'inbördeskriget'], ['la dictadura', 'diktaturen'], ['la Transición', 'transitionsprocessen'], ['la Constitución de 1978', '1978 års konstitution']],
      },
      {
        title: 'Kolonialt arv',
        text: 'Koloniseringen av Amerika började 1492 och påverkade språk, religion och ekonomi. Arvet debatteras i frågor om identitet, ras och makt.',
        examples: [['la colonización', 'koloniseringen'], ['el imperio', 'imperiet'], ['las lenguas indígenas', 'ursprungsspråken'], ['el mestizaje', 'blandningen av kulturer']],
      },
      {
        title: 'Språklig mångfald',
        text: 'Spanska är officiellt i de flesta latinamerikanska länder, men ursprungsspråk som quechua, aymara och guaraní talas av miljontals. Guaraní är samoficiellt i Paraguay.',
        examples: [['el quechua', 'quechua'], ['el guaraní', 'guaraní'], ['el aymara', 'aymara'], ['el bilingüismo', 'tvåspråkigheten']],
      },
      {
        title: 'Migration och identitet',
        text: 'Migration har format både Spanien och Latinamerika. Spaniens befolkning har vuxit genom invandring från Latinamerika, Nordafrika och Östeuropa. Identitet diskuteras i termer av språk, familj och tillhörighet.',
        examples: [['la migración', 'migrationen'], ['la identidad', 'identiteten'], ['la pertenencia', 'tillhörigheten'], ['la diaspora', 'diasporan']],
      },
    ],
    tables: [
      {
        title: 'Tidslinje',
        head: ['År', 'Händelse', 'Betydelse'],
        rows: [
          ['1492', 'Granada och Columbus', 'Koloniseringen börjar'],
          ['1898', 'Sista kolonierna förloras', 'Imperiets slut'],
          ['1936–1939', 'Inbördeskriget', 'Republiken besegras'],
          ['1939–1975', 'Francos diktatur', 'Auktoritärt styre'],
          ['1978', 'Demokratisk konstitution', 'Regionalt självstyre'],
          ['1986', 'EU-medlemskap', 'Modernisering och integration'],
        ],
        note: 'Årtalen är centrala för att förstå dagens debatter om minne och regioner.',
      },
      {
        title: 'Språk i den spansktalande världen',
        head: ['Språk', 'Var', 'Status'],
        rows: [
          ['spanska', 'Spanien och Latinamerika', 'Officiellt i de flesta länder'],
          ['katalanska', 'Katalonien, Valencia, Balearerna', 'Samoficiellt i Spanien'],
          ['quechua', 'Peru, Bolivia, Ecuador', 'Officiellt i Peru och Bolivia'],
          ['guaraní', 'Paraguay', 'Samoficiellt'],
          ['baskiska', 'Baskien', 'Samoficiellt i Spanien'],
        ],
        note: 'Antalet talare varierar kraftigt och förändras över tid.',
      },
      {
        title: 'Debattfrågor',
        head: ['Fråga', 'Spanska', 'Perspektiv'],
        rows: [
          ['Minnet av diktaturen', 'la memoria histórica', 'Lagstiftning och monument'],
          ['Regionalt självstyre', 'el autogobierno', 'Politik och identitet'],
          ['Migration', 'la inmigración', 'Arbete, språk, integration'],
          ['Språkpolitik', 'la política lingüística', 'Skola och förvaltning'],
        ],
        note: 'Debattfrågorna har olika svar beroende på region och politisk hållning.',
      },
    ],
    examples: [
      { target: 'La Guerra Civil terminó en 1939.', sv: 'Inbördeskriget slutade 1939.', why: 'Central händelse i modern spansk historia.', note: 'terminar = sluta.' },
      { target: 'Después de la dictadura, España se convirtió en democracia.', sv: 'Efter diktaturen blev Spanien en demokrati.', why: 'Transitionsprocessen ledde till konstitutionen 1978.', note: 'convertirse en = bli.' },
      { target: 'En Paraguay, el guaraní es cooficial.', sv: 'I Paraguay är guaraní samoficiellt.', why: 'Exempel på språklig mångfald i Latinamerika.', note: 'cooficial = samoficiell.' },
      { target: 'Millones de personas hablan quechua en los Andes.', sv: 'Miljontals människor talar quechua i Anderna.', why: 'Ursprungsspråk talas av stora grupper.', note: 'los Andes = Anderna.' },
      { target: 'La memoria histórica sigue siendo un tema polémico.', sv: 'Minnet av historien är fortfarande ett kontroversiellt ämne.', why: 'Historiebruk är politiskt laddat.', note: 'polémico = kontroversiell.' },
      { target: 'Muchos inmigrantes llegaron a España en los años noventa.', sv: 'Många invandrare kom till Spanien på nittiotalet.', why: 'Migrationen har format det moderna Spanien.', note: 'los años noventa = nittiotalet.' },
      { target: 'El español es la segunda lengua materna más hablada del mundo.', sv: 'Spanska är det näst mest talade modersmålet i världen.', why: 'Språkets globala ställning.', note: 'lengua materna = modersmål.' },
      { target: 'La identidad no es solo una cuestión de lengua.', sv: 'Identitet är inte bara en språkfråga.', why: 'Identitet rymmer även klass, region och familj.', note: 'cuestión = fråga.' },
    ],
    compare: {
      title: 'Kolonialt arv i två perspektiv',
      text: 'Samma historia kan beskrivas som en civilisationens spridning eller som ett förtryck. Vilket perspektiv texten väljer syns i ordval och i vilka röster som får komma till tals.',
      rows: [
        ['la colonización', 'koloniseringen', 'Neutralt eller kritiskt beroende på text'],
        ['el encuentro de dos mundos', 'mötet mellan två världar', 'Vanligt i äldre spanska läroböcker'],
        ['el genocidio', 'folkmordet', 'Kritiskt perspektiv'],
        ['el mestizaje', 'kultur blandning', 'Betonar blandning'],
      ],
    },
    why: 'Identitetsfrågor kräver historisk bakgrund. När du känner till 1492, inbördeskriget och transitionen kan du förstå varför dagens debatter om minne, regioner och språk ser ut som de gör – och varför samma händelse beskrivs olika beroende på vem som berättar.',
    mistakes: [
      { wrong: 'Spanska talas bara i Spanien.', right: 'Spanska talas i över tjugo länder och av hundratals miljoner människor.', why: 'Språket är globalt och har stor spridning i Amerika.' },
      { wrong: 'Latinamerika är ett land.', right: 'Latinamerika består av många länder med olika historia.', why: 'Regionen rymmer stora skillnader i språk, politik och ekonomi.' },
      { wrong: 'Alla i Latinamerika har spanska som modersmål.', right: 'Miljoner talar ursprungsspråk som quechua, aymara eller guaraní.', why: 'Språklig mångfald är en central del av regionen.' },
      { wrong: 'Franco införde demokrati.', right: 'Demokratin infördes efter Francos död 1975.', why: 'Diktaturen varade till 1975; transitionen följde efter.' },
    ],
    exceptions: [
      'Puerto Rico har en särskild status som associerat territorium till USA, där både spanska och engelska används.',
      'I USA finns ingen officiell federal språklag, men spanska är utbrett i många delstater.',
      'Vissa regioner i Spanien har starkare självstyre än andra, och frågan är politiskt omdebatterad.',
    ],
    vocab: [
      ['la historia', 'historien'], ['la dictadura', 'diktaturen'], ['la democracia', 'demokratin'],
      ['la colonización', 'koloniseringen'], ['la identidad', 'identiteten'], ['la migración', 'migrationen'],
      ['la lengua', 'språket'], ['la cultura', 'kulturen'], ['el derecho', 'rätten'],
      ['la sociedad', 'samhället'], ['el debate', 'debatten'], ['la memoria', 'minnet'],
    ],
    dialogue: {
      title: 'Ett samtal om historia och identitet',
      lines: [
        ['Eva', '¿Por qué la memoria histórica sigue siendo tan importante?', 'Varför är minnet av historien fortfarande så viktigt?'],
        ['Diego', 'Porque muchas familias todavía buscan a sus desaparecidos.', 'Eftersom många familjer fortfarande söker sina försvunna.'],
        ['Eva', '¿Y en Latinoamérica?', 'Och i Latinamerika?'],
        ['Diego', 'Allí la colonización y las dictaduras también forman la identidad.', 'Där formar också koloniseringen och diktaturerna identiteten.'],
        ['Eva', 'Es complejo, pero necesario para entender el presente.', 'Det är komplext, men nödvändigt för att förstå nuet.'],
        ['Diego', 'Sí, y por eso hay que escuchar varias voces.', 'Ja, och därför måste man lyssna på flera röster.'],
      ],
      note: 'desaparecidos syftar på personer som försvann under diktaturerna. Frasen varias voces betonar att historia har flera perspektiv.',
    },
    practice: [
      { task: 'Skriv en kort text om en historisk händelse och förklara varför den är viktig i dag.', model: 'La Constitución de 1978 fue importante porque estableció la democracia y el autogobierno regional.' },
      { task: 'Jämför två perspektiv på koloniseringen med belägg från lektionen.', model: 'Algunos hablan de mestizaje; otros hablan de genocidio. Los dos términos muestran perspectivas diferentes.' },
    ],
    summary: [
      '1492, 1898, inbördeskriget och transitionen är centrala för Spaniens moderna historia.',
      'Latinamerika har stor språklig mångfald, med ursprungsspråk som quechua och guaraní.',
      'Migration och regional identitet präglar dagens debatter.',
      'Samma historia kan beskrivas olika beroende på perspektiv och ordval.',
    ],
    apply: [
      'Gör en tidslinje över fem händelser och förklara sambanden.',
      'Läs två texter om samma historiska händelse och jämför ordval.',
      'Förbered en kort presentation om språklig mångfald i ett spansktalande land.',
    ],
  }),
];
