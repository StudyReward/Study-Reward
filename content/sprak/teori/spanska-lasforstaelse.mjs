// Spanska – läsförståelse och text, tre progressionssteg.

import { lesson } from './helpers.mjs';

export const spanskaLasforstaelse = [
  lesson('lasforstaelse', 'nyb1', {
    slug: 'strategier',
    title: 'Lässtrategier: hitta budskapet i korta texter',
    description: 'Texttyper, överblicksläsning, letläsning och hur du gissar okända ord ur sammanhanget.',
    intro: 'Du behöver inte förstå varje ord för att förstå en text. Genom att titta på texttypen, rubriken och nyckelorden kan du hitta budskapet snabbt. Den här lektionen tränar strategier på korta vardagstexter som menyer, skyltar, meddelanden och enkla artiklar.',
    goals: [
      'Känna igen vanliga texttyper och deras syfte.',
      'Skumma en text efter huvudbudskap och leta efter detaljer.',
      'Gissa okända ord med hjälp av sammanhang och ordstammar.',
      'Svara på frågor med belägg i texten.',
    ],
    explain: [
      'Börja med att titta på textens form. En meny har rubriker som entrantes och postres, en skylt är kort och består ofta av imperativ, ett meddelande har hälsning och avslutning. Formen säger vilken typ av information du kan vänta dig, och det gör läsningen snabbare.',
      'Skumma texten först: läs rubriken, första meningen och sista meningen. Då får du huvudbudskapet. Leta sedan efter detaljer, till exempel priser, tider eller namn. I en meny behöver du inte läsa varje rätt – du letar efter det du vill ha. Den här växlingen mellan överblick och detalj är grunden i all läsförståelse.',
      'När du möter ett okänt ord, stanna inte. Fråga dig: Vilken ordklass är det? Vad betyder resten av meningen? Liknar ordet ett svenskt eller engelskt ord? Var försiktig med falska vänner: actual betyder aktuell, inte verklig. Ofta räcker sammanhanget för att förstå innebörden, även om du inte kan översätta ordet exakt.',
    ],
    rules: [
      {
        title: 'Texttyper',
        text: 'Meny: maträtter och priser. Skylt: kort uppmaning. Meddelande: hälsning, budskap, avslutning. Artikel: rubrik, ingress och brödtext. Brev: avsändare, ärende och avslutning.',
        examples: [['el menú', 'menyn'], ['el cartel', 'skylten'], ['el mensaje', 'meddelandet'], ['el artículo', 'artikeln']],
      },
      {
        title: 'Skumma och leta',
        text: 'Skumma: rubrik, första och sista meningen. Leta: sök efter ett specifikt ord eller en siffra. Använd strategin som passar frågan.',
        examples: [['Lee el título primero.', 'Läs rubriken först.'], ['Busca el precio.', 'Leta efter priset.'], ['¿De qué trata el texto?', 'Vad handlar texten om?']],
      },
      {
        title: 'Gissa okända ord',
        text: 'Använd sammanhang, ordstam och likheter med andra språk. Kontrollera om ordet är en falsk vän innan du översätter.',
        examples: [['la información', 'information (liknande)'], ['actual', 'aktuell (inte verklig)'], ['el precio', 'priset (av precio)']],
      },
    ],
    tables: [
      {
        title: 'Texttyper och syften',
        head: ['Texttyp', 'Syfte', 'Kännetecken'],
        rows: [
          ['Meny', 'Välja mat', 'Rubriker och priser'],
          ['Skylt', 'Uppmana', 'Kort, imperativ'],
          ['Meddelande', 'Kontakta', 'Hälsning och avslut'],
          ['Artikel', 'Informera', 'Rubrik och ingress'],
        ],
        note: 'Formen hjälper dig välja rätt läshastighet.',
      },
      {
        title: 'Frågeord för läsförståelse',
        head: ['Spanska', 'Svenska'],
        rows: [
          ['¿De qué trata?', 'Vad handlar den om?'],
          ['¿Quién escribe?', 'Vem skriver?'],
          ['¿Dónde ocurre?', 'Var händer det?'],
          ['¿Cuándo?', 'När?'],
          ['¿Por qué?', 'Varför?'],
        ],
        note: 'Frågeorden hjälper dig veta vad du ska leta efter.',
      },
      {
        title: 'Falska vänner',
        head: ['Spanska', 'Betyder', 'Inte'],
        rows: [
          ['actual', 'aktuell', 'verklig'],
          ['largo', 'lång', 'bred'],
          ['embarazada', 'gravid', 'generad'],
          ['éxito', 'framgång', 'utgång'],
        ],
        note: 'Kontrollera betydelsen innan du gissar.',
      },
    ],
    examples: [
      { target: 'MENÚ DEL DÍA: sopa, pollo con arroz y postre. 12 €', sv: 'DAGENS MENY: soppa, kyckling med ris och efterrätt. 12 €', why: 'Menyn har rubrik, rätter och pris. Du hittar det du söker utan att läsa allt.', note: 'del día = dagens.' },
      { target: 'CERRADO LOS DOMINGOS', sv: 'STÄNGT PÅ SÖNDAGAR', why: 'Skylten är kort och består av ett enda påstående.', note: 'cerrado = stängt.' },
      { target: 'Hola Ana, ¿nos vemos mañana a las seis? Un abrazo, Luis', sv: 'Hej Ana, ses vi i morgon klockan sex? Kram, Luis', why: 'Meddelandet har hälsning, fråga och avslutning.', note: 'un abrazo = en kram.' },
      { target: 'El museo abre de martes a domingo.', sv: 'Museet har öppet från tisdag till söndag.', why: 'Öppettider är en typisk detalj att leta efter.', note: 'abrir = öppna.' },
      { target: 'La tienda está en la calle Mayor.', sv: 'Affären ligger på Calle Mayor.', why: 'Platsinformation hittas med nyckelordet calle.', note: 'la calle = gatan.' },
      { target: 'El tren sale a las ocho y llega a las diez.', sv: 'Tåget går klockan åtta och kommer fram klockan tio.', why: 'Två tidsangivelser med verb som sale och llega.', note: 'llegar = komma fram.' },
      { target: 'Hoy hace sol y calor.', sv: 'I dag är det soligt och varmt.', why: 'hacer används om väder.', note: 'hace sol = det är soligt.' },
      { target: 'Me gusta el deporte, sobre todo el fútbol.', sv: 'Jag tycker om sport, särskilt fotboll.', why: 'sobre todo markerar ett exempel.', note: 'sobre todo = särskilt.' },
    ],
    compare: {
      title: 'Skumma eller leta?',
      text: 'Skumma när du vill veta vad texten handlar om. Leta när du behöver en specifik uppgift. Valet avgör hur mycket du behöver läsa.',
      rows: [
        ['¿De qué trata el texto?', 'Vad handlar texten om?', 'Skumma'],
        ['¿Cuánto cuesta?', 'Hur mycket kostar det?', 'Leta efter siffror'],
        ['¿Quién es el autor?', 'Vem är författaren?', 'Leta vid signaturen'],
        ['¿Cuál es la idea principal?', 'Vad är huvudidén?', 'Skumma'],
      ],
    },
    why: 'Läsning är en aktiv process. Du ställer frågor till texten, letar efter svar och använder ledtrådar i form, rubriker och sammanhang. När du tränar strategierna blir du snabbare och mindre beroende av att kunna varje ord.',
    mistakes: [
      { wrong: 'Slå upp varje okänt ord innan du läser klart.', right: 'Läs helheten först och gissa ur sammanhanget.', why: 'Uppslagsarbete avbryter förståelsen och tar tid.' },
      { wrong: 'Översätt actual som ”verklig”.', right: 'actual betyder aktuell.', why: 'Det är en falsk vän.' },
      { wrong: 'Anta att en meny är en artikel.', right: 'Läs rubriken för att identifiera texttypen.', why: 'Texttypen styr vilken information du ska leta efter.' },
      { wrong: 'Leta efter detaljer innan du vet huvudbudskapet.', right: 'Skumma först, leta sedan.', why: 'Huvudbudskapet ger sammanhang åt detaljerna.' },
    ],
    exceptions: [
      'Vissa skyltar är bilder utan text, men innebörden är densamma.',
      'Korta meddelanden kan sakna avslutning i informellt tal.',
      'Rubriken kan vara ironisk eller metaforisk i journalistik.',
    ],
    vocab: [
      ['el título', 'rubriken'], ['la noticia', 'nyheten'], ['el anuncio', 'annonsen'],
      ['la tienda', 'affären'], ['el horario', 'öppettiderna'], ['el precio', 'priset'],
      ['abierto', 'öppen'], ['cerrado', 'stängd'], ['la entrada', 'entrén'],
      ['la salida', 'utgången'], ['el mensaje', 'meddelandet'], ['la pregunta', 'frågan'],
    ],
    dialogue: {
      title: 'Läsa en skylt tillsammans',
      lines: [
        ['Ana', '¿Qué dice el cartel?', 'Vad står det på skylten?'],
        ['Luis', 'Dice que el museo cierra a las seis.', 'Det står att museet stänger klockan sex.'],
        ['Ana', '¿Y abre los lunes?', 'Och har det öppet på måndagar?'],
        ['Luis', 'No, cierra los lunes.', 'Nej, det stänger på måndagar.'],
        ['Ana', 'Entonces vamos mañana.', 'Då går vi i morgon.'],
      ],
      note: '¿Qué dice el cartel? = vad står det på skylten? dice = står/säger.',
    },
    practice: [
      { task: 'Läs en meny och svara på tre frågor om priser och rätter.', model: 'El menú del día cuesta 12 € e incluye sopa, pollo y postre.' },
      { task: 'Skriv tre frågor till en kort artikel och leta svaren.', model: '¿Quién? ¿Dónde? ¿Cuándo?' },
    ],
    summary: [
      'Identifiera texttypen först – den styr läsningen.',
      'Skumma efter huvudbudskap och leta sedan efter detaljer.',
      'Gissa okända ord ur sammanhang och var uppmärksam på falska vänner.',
      'Svara med belägg från texten, inte från minnet.',
    ],
    apply: [
      'Läs tre korta texter och markera nyckelorden.',
      'Skriv fem frågor till en meny och besvara dem.',
      'Jämför två texter av samma typ och hitta skillnader i syfte.',
    ],
  }),

  lesson('lasforstaelse', 'forts1', {
    slug: 'texttyper',
    title: 'Texttyper och textuppbyggnad',
    description: 'Berättande, beskrivande och informerande texter – struktur, sambandsord och hur du sammanfattar.',
    intro: 'Längre texter har en struktur som hjälper läsaren: inledning, mitt och slut, med sambandsord som visar hur idéerna hänger ihop. När du känner igen strukturen kan du sammanfatta och förutse vad som kommer.',
    goals: [
      'Känna igen berättande, beskrivande och informerande texter.',
      'Förstå hur inledning, mitt och slut bygger upp en text.',
      'Använda sambandsord för att följa resonemanget.',
      'Sammanfatta en text med egna ord.',
    ],
    explain: [
      'Berättande texter har handling, personer och en tidslinje. De använder ofta dåtid och tidsuttryck som primero, después, finalmente. Beskrivande texter målar upp personer, platser eller stämningar och använder adjektiv och sinnesintryck. Informerande texter förklarar fakta och har ofta rubriker, exempel och sammanfattningar.',
      'En text byggs ofta i tre delar: inledning som presenterar ämnet, mitt som utvecklar med exempel och argument, och slut som sammanfattar eller drar en slutsats. Sambandsord som sin embargo, por lo tanto, además och por ejemplo visar hur delarna hänger ihop. Om du markerar dem får du en karta över texten.',
      'Att sammanfatta är att återge huvudpunkterna med egna ord, kortare än originalet. Läs först hela texten, markera nyckelord, och skriv sedan en eller två meningar per stycke. Undvik att kopiera meningar rakt av – då visar du inte att du förstått.',
    ],
    rules: [
      {
        title: 'Texttyper',
        text: 'Berättande: handling och tid. Beskrivande: intryck och adjektiv. Informerande: fakta och förklaringar. Argumenterande: åsikt och belägg.',
        examples: [['un cuento', 'en berättelse'], ['una descripción', 'en beskrivning'], ['un artículo informativo', 'en informerande artikel'], ['un texto argumentativo', 'en argumenterande text']],
      },
      {
        title: 'Textens struktur',
        text: 'Inledning, mitt och slut. Rubriker och stycken visar indelningen. Sambandsord binder ihop idéerna.',
        examples: [['Al principio …', 'I början …'], ['Por ejemplo …', 'Till exempel …'], ['En resumen …', 'Sammanfattningsvis …']],
      },
      {
        title: 'Sambandsord',
        text: 'Además lägger till, pero och sin embargo motsätter, por lo tanto drar slutsats, porque förklarar orsak.',
        examples: [['además', 'dessutom'], ['sin embargo', 'dock'], ['por lo tanto', 'därför'], ['porque', 'eftersom']],
      },
      {
        title: 'Sammanfatta',
        text: 'Läs hela texten, markera nyckelord och skriv huvudpunkterna med egna ord. Håll dig kortare än originalet.',
        examples: [['El texto trata de …', 'Texten handlar om …'], ['En primer lugar …', 'För det första …'], ['Finalmente …', 'Slutligen …']],
      },
    ],
    tables: [
      {
        title: 'Texttyper',
        head: ['Typ', 'Kännetecken', 'Exempel'],
        rows: [
          ['Berättande', 'Handling, personer, tid', 'Cuento, novela'],
          ['Beskrivande', 'Adjektiv, intryck', 'Retrato, paisaje'],
          ['Informerande', 'Fakta, rubriker', 'Noticia, informe'],
          ['Argumenterande', 'Åsikt, belägg', 'Editorial, ensayo'],
        ],
        note: 'Många texter blandar typerna. En nyhetsartikel kan innehålla både beskrivning och argument.',
      },
      {
        title: 'Sambandsord',
        head: ['Funktion', 'Spanska', 'Svenska'],
        rows: [
          ['Tillägg', 'además', 'dessutom'],
          ['Motsats', 'sin embargo', 'dock'],
          ['Orsak', 'porque', 'eftersom'],
          ['Slutsats', 'por lo tanto', 'därför'],
          ['Exempel', 'por ejemplo', 'till exempel'],
        ],
        note: 'Sambandsorden visar textens logik och gör sammanfattningen lättare.',
      },
      {
        title: 'Sammanfattning',
        head: ['Steg', 'Gör så här'],
        rows: [
          ['1', 'Läs hela texten utan att stanna'],
          ['2', 'Markera nyckelord och sambandsord'],
          ['3', 'Skriv en mening per stycke'],
          ['4', 'Kontrollera att huvudbudskapet finns med'],
        ],
        note: 'En bra sammanfattning är kortare än originalet och använder egna ord.',
      },
    ],
    examples: [
      { target: 'Primero llegamos al hotel, después cenamos y finalmente fuimos a la playa.', sv: 'Först kom vi till hotellet, sedan åt vi middag och till slut gick vi till stranden.', why: 'Tidsmarkörerna visar berättandets ordning.', note: 'primero, después, finalmente.' },
      { target: 'La casa era pequeña, pero tenía un jardín enorme.', sv: 'Huset var litet men hade en enorm trädgård.', why: 'pero markerar motsats och adjektiven beskriver.', note: 'enorme har samma form för båda genus.' },
      { target: 'Según el informe, el consumo ha aumentado.', sv: 'Enligt rapporten har konsumtionen ökat.', why: 'Informerande text med källa och faktum.', note: 'según = enligt.' },
      { target: 'Sin embargo, no todos están de acuerdo.', sv: 'Dock håller inte alla med.', why: 'sin embargo inför en invändning.', note: 'Vanligt i argumenterande text.' },
      { target: 'Por ejemplo, muchas familias reciclan en casa.', sv: 'Till exempel återvinner många familjer hemma.', why: 'por ejemplo inför ett belägg.', note: 'reciclar = återvinna.' },
      { target: 'Por lo tanto, la solución requiere cooperación.', sv: 'Därför kräver lösningen samarbete.', why: 'por lo tanto markerar slutsatsen.', note: 'requerir = kräva.' },
      { target: 'En resumen, el texto defiende la educación pública.', sv: 'Sammanfattningsvis försvarar texten den offentliga skolan.', why: 'en resumen inleder sammanfattningen.', note: 'defender = försvara.' },
      { target: 'El autor describe su infancia en el campo.', sv: 'Författaren beskriver sin barndom på landsbygden.', why: 'Beskrivande text med personligt perspektiv.', note: 'la infancia = barndomen.' },
    ],
    compare: {
      title: 'Berättande och informerande',
      text: 'Berättande text svarar på vad som hände och i vilken ordning. Informerande text svarar på vad som är sant och varför. Samma ämne kan behandlas på båda sätten.',
      rows: [
        ['Ayer visité el museo.', 'I går besökte jag museet.', 'Berättande'],
        ['El museo abrió en 1990.', 'Museet öppnade 1990.', 'Informerande'],
        ['Primero vi la exposición.', 'Först såg jag utställningen.', 'Berättande'],
        ['La exposición muestra arte moderno.', 'Utställningen visar modern konst.', 'Informerande'],
      ],
    },
    why: 'När du känner igen texttypen och sambandsorden kan du följa textens logik även om några ord är okända. Strukturen fungerar som en karta, och sammanfattningen blir lättare att skriva.',
    mistakes: [
      { wrong: 'Sammanfatta genom att kopiera första meningen.', right: 'Återge huvudpunkterna med egna ord.', why: 'En sammanfattning ska visa förståelse, inte kopiera.' },
      { wrong: 'Blanda ihop berättande och informerande text.', right: 'Identifiera om texten berättar en handling eller förklarar fakta.', why: 'Texttypen styr vilka frågor du ställer.' },
      { wrong: 'Ignorera sambandsord.', right: 'Markera dem – de visar textens logik.', why: 'Utan dem blir det svårt att följa resonemanget.' },
      { wrong: 'Skriva en sammanfattning som är längre än texten.', right: 'Håll den kortare än originalet.', why: 'Syftet är att destillera huvudpunkterna.' },
    ],
    exceptions: [
      'Vissa texter är blandformer, till exempel reportage med både berättelse och fakta.',
      'Rubriker kan vara metaforiska och säga mindre än brödtexten.',
      'I litterära texter kan tidsordningen vara omkastad med flit.',
    ],
    vocab: [
      ['el cuento', 'berättelsen'], ['la descripción', 'beskrivningen'], ['la noticia', 'nyheten'],
      ['el informe', 'rapporten'], ['la estructura', 'strukturen'], ['el párrafo', 'stycket'],
      ['el ejemplo', 'exemplet'], ['la conclusión', 'slutsatsen'], ['el autor', 'författaren'],
      ['el tema', 'temat'], ['la opinión', 'åsikten'], ['el hecho', 'faktumet'],
    ],
    dialogue: {
      title: 'Sammanfatta en text tillsammans',
      lines: [
        ['Ana', '¿De qué trata el texto?', 'Vad handlar texten om?'],
        ['Luis', 'Trata de la contaminación en las ciudades.', 'Den handlar om föroreningarna i städerna.'],
        ['Ana', '¿Cuál es la idea principal?', 'Vad är huvudidén?'],
        ['Luis', 'Que necesitamos cambiar el transporte.', 'Att vi behöver ändra transporterna.'],
        ['Ana', '¿Y la conclusión?', 'Och slutsatsen?'],
        ['Luis', 'Que todos debemos participar.', 'Att alla måste delta.'],
      ],
      note: '¿De qué trata? och ¿Cuál es la idea principal? är standardfrågor vid sammanfattning.',
    },
    practice: [
      { task: 'Läs en kort nyhet och skriv en sammanfattning i tre meningar.', model: 'El texto trata de … La idea principal es … En conclusión …' },
      { task: 'Markera sambandsord i en text och förklara deras funktion.', model: 'además (tillägg), sin embargo (motsats), por lo tanto (slutsats).' },
    ],
    summary: [
      'Texttyperna berättande, beskrivande, informerande och argumenterande har olika syften.',
      'Inledning, mitt och slut ger texten struktur.',
      'Sambandsord visar hur idéerna hänger ihop.',
      'En sammanfattning återger huvudpunkterna med egna ord.',
    ],
    apply: [
      'Sammanfatta en artikel i tre meningar och jämför med en klasskamrat.',
      'Skriv en kort berättande och en informerande text om samma ämne.',
      'Markera sambandsord i en text och byt ut dem mot synonymer.',
    ],
  }),

  lesson('lasforstaelse', 'fordj1', {
    slug: 'analys',
    title: 'Analys av texter: åsikt, källa och stil',
    description: 'Argumenterande texter, fakta och åsikter, ton, källkritik, register och litterär analys.',
    intro: 'På fördjupningsnivån räcker det inte att förstå vad en text säger – du ska också bedöma hur den säger det och varför. Analys handlar om att skilja på fakta och åsikt, identifiera avsändarens syfte och se hur ordval och stil påverkar budskapet.',
    goals: [
      'Skilja mellan fakta, åsikt och tolkning i en text.',
      'Identifiera avsändare, syfte och målgrupp.',
      'Analysera ton, ordval och register.',
      'Bedöma källor och argumentens hållbarhet.',
    ],
    explain: [
      'En argumenterande text vill övertyga läsaren om en ståndpunkt. Den bygger på påståenden som stöds av belägg: statistik, exempel, experter eller egna erfarenheter. Skillnaden mellan faktum och åsikt är central: ett faktum kan kontrolleras, en åsikt kan diskuteras. Många texter blandar dem medvetet för att låta en åsikt som ett faktum.',
      'Avsändaren syns i ordvalet. Värdeladdade ord som catástrofe eller éxito påverkar läsaren, och modalverb som debe eller podría visar hur starkt något påstås. Tonen kan vara saklig, ironisk, kritisk eller engagerad. Register – formellt eller vardagligt – signalerar vem texten riktar sig till.',
      'Källkritik handlar om att fråga vem som står bakom texten, när den skrevs, vilket syfte den har och vilka belägg som ges. I litterär analys undersöker du berättarperspektiv, tema, miljö och stilgrepp. Citat används som belägg, men ska förklaras och kopplas till en tolkning.',
    ],
    rules: [
      {
        title: 'Fakta, åsikt och tolkning',
        text: 'Faktum kan kontrolleras. Åsikt uttrycker en värdering. Tolkning är en möjlig läsning av texten. Markörer: según, es un hecho att jämföra med creo que, debería.',
        examples: [['Según el informe, el 40 % recicla.', 'Enligt rapporten återvinner 40 %.'], ['Creo que deberíamos reciclar más.', 'Jag tycker att vi borde återvinna mer.'], ['El texto sugiere que …', 'Texten antyder att …']],
      },
      {
        title: 'Avsändare och syfte',
        text: 'Fråga: Vem skriver? Till vem? Varför? Vilken kanal? Syftet kan vara att informera, övertyga, underhålla eller sälja.',
        examples: [['el autor', 'författaren'], ['el destinatario', 'mottagaren'], ['el propósito', 'syftet'], ['el medio', 'kanalen']],
      },
      {
        title: 'Ton och register',
        text: 'Saklig, kritisk, ironisk eller engagerad ton. Formellt register använder usted, passiv och fackord; vardagligt använder tú, utrop och talspråk.',
        examples: [['un tono irónico', 'en ironisk ton'], ['el registro formal', 'formellt register'], ['el lenguaje coloquial', 'vardagligt språk'], ['la metáfora', 'metaforen']],
      },
      {
        title: 'Källkritik',
        text: 'Bedöm avsändare, tidpunkt, syfte, belägg och oberoende. Jämför gärna flera källor.',
        examples: [['la fuente', 'källan'], ['la fiabilidad', 'tillförlitligheten'], ['el sesgo', 'snedvridningen'], ['la evidencia', 'belägget']],
      },
    ],
    tables: [
      {
        title: 'Fakta och åsikt',
        head: ['Typ', 'Kännetecken', 'Exempel'],
        rows: [
          ['Faktum', 'Kontrollerbart', 'El museo abrió en 1990.'],
          ['Åsikt', 'Värdering', 'El museo es aburrido.'],
          ['Tolkning', 'Möjlig läsning', 'El texto critica el turismo.'],
          ['Belägg', 'Stöd för påstående', 'Según el informe …'],
        ],
        note: 'Samma mening kan vara fakta i en text och ifrågasatt i en annan.',
      },
      {
        title: 'Analysfrågor',
        head: ['Fråga', 'Spanska', 'Syfte'],
        rows: [
          ['Vem skriver?', '¿Quién escribe?', 'Avsändare'],
          ['Till vem?', '¿A quién se dirige?', 'Målgrupp'],
          ['Varför?', '¿Con qué propósito?', 'Syfte'],
          ['Hur?', '¿Con qué tono?', 'Stil och ton'],
        ],
        note: 'Frågorna kan användas på alla typer av texter.',
      },
      {
        title: 'Stilgrepp',
        head: ['Grepp', 'Spanska', 'Effekt'],
        rows: [
          ['Metafor', 'la metáfora', 'Skapar bild'],
          ['Upprepning', 'la repetición', 'Förstärker'],
          ['Retorisk fråga', 'la pregunta retórica', 'Engagerar'],
          ['Ironi', 'la ironía', 'Markerar kritik'],
        ],
        note: 'Stilgrepp analyseras genom att koppla dem till textens syfte.',
      },
    ],
    examples: [
      { target: 'Según el informe, el 70 % de los jóvenes usa el móvil a diario.', sv: 'Enligt rapporten använder 70 % av de unga mobilen dagligen.', why: 'Faktum med källa och siffra.', note: 'según + källa.' },
      { target: 'Creo que deberíamos prohibir los móviles en clase.', sv: 'Jag tycker att vi borde förbjuda mobiler i klassrummet.', why: 'Åsikt med värdering och förslag.', note: 'deberíamos = vi borde.' },
      { target: 'El autor afirma que la situación es insostenible.', sv: 'Författaren hävdar att situationen är ohållbar.', why: 'Återgivning av en annans påstående.', note: 'afirmar = hävda.' },
      { target: 'El texto utiliza un tono irónico.', sv: 'Texten använder en ironisk ton.', why: 'Ton analyseras genom ordval och sammanhang.', note: 'irónico = ironisk.' },
      { target: 'La fuente no es independiente.', sv: 'Källan är inte oberoende.', why: 'Källkritik handlar om beroende och intressen.', note: 'independiente = oberoende.' },
      { target: 'La repetición refuerza la idea principal.', sv: 'Upprepningen förstärker huvudidén.', why: 'Stilgrepp kopplas till effekt.', note: 'reforzar = förstärka.' },
      { target: 'El narrador cuenta la historia en primera persona.', sv: 'Berättaren berättar historien i jagform.', why: 'Berättarperspektiv är centralt i litterär analys.', note: 'en primera persona = i jagform.' },
      { target: 'En conclusión, el texto defiende una postura crítica.', sv: 'Sammanfattningsvis försvarar texten en kritisk hållning.', why: 'Slutsatsen knyter ihop analysen.', note: 'postura = hållning.' },
    ],
    compare: {
      title: 'Att informera och att övertyga',
      text: 'En informerande text vill ge kunskap. En argumenterande text vill förändra läsarens uppfattning. Samma ämne kan behandlas på båda sätten, och valet syns i ordval och struktur.',
      rows: [
        ['El informe presenta los datos.', 'Rapporten presenterar data.', 'Informerande'],
        ['El editorial defiende una opinión.', 'Ledaren försvarar en åsikt.', 'Argumenterande'],
        ['Los datos muestran un aumento.', 'Data visar en ökning.', 'Sakligt'],
        ['Es escandaloso que …', 'Det är skandalöst att …', 'Värdeladdat'],
      ],
    },
    why: 'Analys gör dig till en kritiskt läsande person. Du kan skilja mellan vad en text påstår och vad den bevisar, och du kan se hur ordval och struktur påverkar budskapet. Det är en förmåga du har nytta av i alla ämnen, inte bara i språk.',
    mistakes: [
      { wrong: 'Behandla en åsikt som ett faktum.', right: 'Kontrollera om påståendet har belägg.', why: 'Åsikter kan diskuteras; fakta kan kontrolleras.' },
      { wrong: 'Analysera bara vad texten säger, inte hur.', right: 'Analysera också ordval, ton och struktur.', why: 'Hur något sägs påverkar budskapet.' },
      { wrong: 'Använda ett citat utan att förklara det.', right: 'Koppla citatet till en tolkning.', why: 'Citat är belägg, inte analys.' },
      { wrong: 'Lita på en enda källa.', right: 'Jämför flera källor och bedöm deras beroenden.', why: 'Källkritik kräver oberoende.' },
    ],
    exceptions: [
      'Litterära texter kan medvetet sudda ut gränsen mellan fakta och fiktion.',
      'Ironi kan göra att en mening betyder motsatsen av det som står.',
      'En källa kan vara tillförlitlig i en fråga men partisk i en annan.',
    ],
    vocab: [
      ['la fuente', 'källan'], ['el sesgo', 'snedvridningen'], ['la evidencia', 'belägget'],
      ['el propósito', 'syftet'], ['el tono', 'tonen'], ['el registro', 'registret'],
      ['la metáfora', 'metaforen'], ['la ironía', 'ironin'], ['el argumento', 'argumentet'],
      ['la postura', 'hållningen'], ['la conclusión', 'slutsatsen'], ['el narrador', 'berättaren'],
    ],
    dialogue: {
      title: 'Analysera en artikel tillsammans',
      lines: [
        ['Eva', '¿Quién escribe el artículo?', 'Vem skriver artikeln?'],
        ['Luis', 'Un periodista de un diario económico.', 'En journalist på en ekonomisk tidning.'],
        ['Eva', '¿Y cuál es el propósito?', 'Och vad är syftet?'],
        ['Luis', 'Convencer a los lectores de que la ley es necesaria.', 'Övertyga läsarna om att lagen är nödvändig.'],
        ['Eva', '¿Hay evidencias?', 'Finns det belägg?'],
        ['Luis', 'Solo un ejemplo, y la fuente no es independiente.', 'Bara ett exempel, och källan är inte oberoende.'],
      ],
      note: 'Fraserna quien escribe, propósito och evidencias är grunden i textanalys.',
    },
    practice: [
      { task: 'Välj en artikel och identifiera avsändare, syfte och tre belägg.', model: 'El autor es … El propósito es … Los argumentos son …' },
      { task: 'Skriv en kort analys av en text med ett citat som belägg.', model: 'El texto afirma que ”…” (línea 3). Esto muestra que …' },
    ],
    summary: [
      'Skilj mellan fakta, åsikt och tolkning.',
      'Analysera avsändare, syfte, målgrupp och kanal.',
      'Ton och register påverkar budskapet.',
      'Källkritik och belägg avgör hur hållbar en argumentation är.',
    ],
    apply: [
      'Gör en källkritisk analys av två artiklar om samma ämne.',
      'Analysera ett litterärt utdrag med fokus på berättarperspektiv.',
      'Skriv en kort argumenterande text och markera dina egna belägg.',
    ],
  }),
];
