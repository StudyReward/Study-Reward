// Tyska – läsförståelse och text, tre progressionssteg.

import { lesson } from './helpers.mjs';

export const tyskaLasforstaelse = [
  lesson('lasforstaelse', 'nyb1', {
    slug: 'strategier',
    title: 'Lässtrategier: hitta budskapet i korta texter',
    description: 'Texttyper, överblicksläsning, letläsning och hur du gissar okända ord ur sammanhanget.',
    intro: 'Du behöver inte förstå varje ord för att förstå en tysk text. Genom att titta på texttypen, rubriken och nyckelorden kan du hitta budskapet snabbt. Här tränar du strategier på menyer, skyltar, meddelanden och enkla artiklar.',
    goals: [
      'Känna igen vanliga texttyper och deras syfte.',
      'Skumma en text efter huvudbudskap och leta efter detaljer.',
      'Gissa okända ord med hjälp av sammanhang och sammansättningar.',
      'Svara på frågor med belägg i texten.',
    ],
    explain: [
      'Börja med formen. En meny har rubriker som Vorspeisen och Desserts, en skylt är kort och består ofta av en uppmaning, ett meddelande har hälsning och avslutning. Formen säger vilken information du kan vänta dig och gör läsningen snabbare.',
      'Skumma texten först: läs rubriken, första och sista meningen. Då får du huvudbudskapet. Leta sedan efter detaljer som priser, tider eller namn. I en meny behöver du inte läsa varje rätt – du letar efter det du vill ha.',
      'När du möter ett okänt ord, stanna inte. Tyska sammansatta ord kan ofta delas upp: Schultasche = Schule + Tasche. Fråga dig vilken ordklass ordet har, vad resten av meningen betyder och om det liknar något du kan. Se upp med falska vänner: aktuell betyder aktuell, inte verklig.',
    ],
    rules: [
      {
        title: 'Texttyper',
        text: 'Meny: rätter och priser. Skylt: kort uppmaning. Meddelande: hälsning, budskap, avslutning. Artikel: rubrik, ingress och brödtext.',
        examples: [['die Speisekarte', 'menyn'], ['das Schild', 'skylten'], ['die Nachricht', 'meddelandet'], ['der Artikel', 'artikeln']],
      },
      {
        title: 'Skumma och leta',
        text: 'Skumma: rubrik, första och sista meningen. Leta: sök efter ett specifikt ord eller en siffra.',
        examples: [['Lies zuerst die Überschrift.', 'Läs rubriken först.'], ['Suche den Preis.', 'Leta efter priset.'], ['Worum geht es im Text?', 'Vad handlar texten om?']],
      },
      {
        title: 'Gissa okända ord',
        text: 'Dela upp sammansättningar, använd sammanhanget och jämför med ord du kan. Kontrollera falska vänner.',
        examples: [['die Schultasche', 'skolväskan (Schule + Tasche)'], ['aktuell', 'aktuell (inte verklig)'], ['der Preis', 'priset']],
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
        head: ['Tyska', 'Svenska'],
        rows: [
          ['Worum geht es?', 'Vad handlar det om?'],
          ['Wer schreibt?', 'Vem skriver?'],
          ['Wo?', 'Var?'],
          ['Wann?', 'När?'],
          ['Warum?', 'Varför?'],
        ],
        note: 'Frågeorden hjälper dig veta vad du ska leta efter.',
      },
      {
        title: 'Falska vänner',
        head: ['Tyska', 'Betyder', 'Inte'],
        rows: [
          ['aktuell', 'aktuell', 'verklig'],
          ['also', 'alltså', 'också'],
          ['bald', 'snart', 'bald (engelska)'],
          ['das Gift', 'giftet', 'gåvan'],
        ],
        note: 'Kontrollera betydelsen innan du gissar.',
      },
    ],
    examples: [
      { target: 'TAGESMENÜ: Suppe, Hähnchen mit Reis und Dessert. 12 €', sv: 'DAGENS MENY: soppa, kyckling med ris och efterrätt. 12 €', why: 'Menyn har rubrik, rätter och pris.', note: 'Tagesmenü = dagens meny.' },
      { target: 'SONNTAGS GESCHLOSSEN', sv: 'STÄNGT PÅ SÖNDAGAR', why: 'Skylten är kort och består av ett påstående.', note: 'geschlossen = stängt.' },
      { target: 'Hallo Ana, treffen wir uns morgen um sechs? Bis bald, Luis', sv: 'Hej Ana, ses vi i morgon klockan sex? Vi ses snart, Luis', why: 'Meddelandet har hälsning, fråga och avslutning.', note: 'Bis bald = vi ses snart.' },
      { target: 'Das Museum ist von Dienstag bis Sonntag geöffnet.', sv: 'Museet har öppet från tisdag till söndag.', why: 'Öppettider är en typisk detalj.', note: 'geöffnet = öppet.' },
      { target: 'Das Geschäft ist in der Hauptstraße.', sv: 'Affären ligger på huvudgatan.', why: 'Platsinformation hittas med nyckelordet Straße.', note: 'die Straße = gatan.' },
      { target: 'Der Zug fährt um acht Uhr ab und kommt um zehn Uhr an.', sv: 'Tåget går klockan åtta och kommer fram klockan tio.', why: 'Två tidsangivelser med abfahren och ankommen.', note: 'abfahren = avgå, ankommen = ankomma.' },
      { target: 'Heute ist es sonnig und warm.', sv: 'I dag är det soligt och varmt.', why: 'Väder beskrivs med sein och adjektiv.', note: 'sonnig = solig.' },
      { target: 'Ich mag Sport, besonders Fußball.', sv: 'Jag tycker om sport, särskilt fotboll.', why: 'besonders markerar ett exempel.', note: 'besonders = särskilt.' },
    ],
    compare: {
      title: 'Skumma eller leta?',
      text: 'Skumma när du vill veta vad texten handlar om. Leta när du behöver en specifik uppgift.',
      rows: [
        ['Worum geht es im Text?', 'Vad handlar texten om?', 'Skumma'],
        ['Wie viel kostet das?', 'Hur mycket kostar det?', 'Leta efter siffror'],
        ['Wer ist der Autor?', 'Vem är författaren?', 'Leta vid signaturen'],
        ['Was ist die Hauptidee?', 'Vad är huvudidén?', 'Skumma'],
      ],
    },
    why: 'Läsning är en aktiv process. Du ställer frågor till texten, letar efter svar och använder ledtrådar i form, rubriker och sammansättningar. När du tränar strategierna blir du snabbare och mindre beroende av att kunna varje ord.',
    mistakes: [
      { wrong: 'Slå upp varje okänt ord innan du läser klart.', right: 'Läs helheten först och gissa ur sammanhanget.', why: 'Uppslagsarbete avbryter förståelsen.' },
      { wrong: 'Översätt aktuell som ”verklig”.', right: 'aktuell betyder aktuell.', why: 'Det är en falsk vän.' },
      { wrong: 'Leta detaljer innan du vet huvudbudskapet.', right: 'Skumma först, leta sedan.', why: 'Huvudbudskapet ger sammanhang åt detaljerna.' },
    ],
    exceptions: [
      'Vissa skyltar är bilder utan text, men innebörden är densamma.',
      'Korta meddelanden kan sakna avslutning i informellt tal.',
      'Rubriker kan vara ironiska eller metaforiska.',
    ],
    vocab: [
      ['die Überschrift', 'rubriken'], ['die Nachricht', 'nyheten'], ['die Anzeige', 'annonsen'],
      ['das Geschäft', 'affären'], ['die Öffnungszeiten', 'öppettiderna'], ['der Preis', 'priset'],
      ['geöffnet', 'öppen'], ['geschlossen', 'stängd'], ['der Eingang', 'entrén'],
      ['der Ausgang', 'utgången'], ['die Mitteilung', 'meddelandet'], ['die Frage', 'frågan'],
    ],
    dialogue: {
      title: 'Läsa en skylt tillsammans',
      lines: [
        ['Lena', 'Was steht auf dem Schild?', 'Vad står det på skylten?'],
        ['Jonas', 'Da steht, dass das Museum um sechs schließt.', 'Det står att museet stänger klockan sex.'],
        ['Lena', 'Und am Montag?', 'Och på måndag?'],
        ['Jonas', 'Am Montag ist es geschlossen.', 'På måndag är det stängt.'],
        ['Lena', 'Dann gehen wir morgen.', 'Då går vi i morgon.'],
      ],
      note: 'Was steht auf dem Schild? = vad står det på skylten? Da steht, dass … = det står att …',
    },
    practice: [
      { task: 'Läs en meny och svara på tre frågor om priser och rätter.', model: 'Das Tagesmenü kostet 12 € und enthält Suppe, Hähnchen und Dessert.' },
      { task: 'Skriv tre frågor till en kort artikel och leta svaren.', model: 'Wer? Wo? Wann?' },
    ],
    summary: [
      'Identifiera texttypen först – den styr läsningen.',
      'Skumma efter huvudbudskap och leta sedan efter detaljer.',
      'Dela upp sammansatta ord och se upp med falska vänner.',
      'Svara med belägg från texten.',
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
      'Berättande texter har handling, personer och en tidslinje. De använder ofta dåtid och tidsuttryck som zuerst, dann, schließlich. Beskrivande texter målar upp personer, platser eller stämningar med adjektiv. Informerande texter förklarar fakta och har ofta rubriker och exempel.',
      'En text byggs ofta i tre delar: inledning som presenterar ämnet, mitt som utvecklar med exempel och argument, och slut som sammanfattar. Sambandsord som außerdem, jedoch, deshalb och zum Beispiel visar hur delarna hänger ihop.',
      'Att sammanfatta är att återge huvudpunkterna med egna ord, kortare än originalet. Läs hela texten, markera nyckelord och skriv en eller två meningar per stycke. Undvik att kopiera meningar rakt av.',
    ],
    rules: [
      {
        title: 'Texttyper',
        text: 'Berättande: handling och tid. Beskrivande: intryck och adjektiv. Informerande: fakta. Argumenterande: åsikt och belägg.',
        examples: [['die Erzählung', 'berättelsen'], ['die Beschreibung', 'beskrivningen'], ['der Sachtext', 'saktexten'], ['der argumentative Text', 'den argumenterande texten']],
      },
      {
        title: 'Textens struktur',
        text: 'Inledning, mitt och slut. Rubriker och stycken visar indelningen.',
        examples: [['Am Anfang …', 'I början …'], ['Zum Beispiel …', 'Till exempel …'], ['Zusammenfassend …', 'Sammanfattningsvis …']],
      },
      {
        title: 'Sambandsord',
        text: 'außerdem lägger till, aber och jedoch motsätter, deshalb drar slutsats, weil förklarar orsak.',
        examples: [['außerdem', 'dessutom'], ['jedoch', 'dock'], ['deshalb', 'därför'], ['weil', 'eftersom']],
      },
    ],
    tables: [
      {
        title: 'Texttyper',
        head: ['Typ', 'Kännetecken', 'Exempel'],
        rows: [
          ['Berättande', 'Handling, personer, tid', 'Erzählung, Roman'],
          ['Beskrivande', 'Adjektiv, intryck', 'Porträt, Landschaft'],
          ['Informerande', 'Fakta, rubriker', 'Artikel, Bericht'],
          ['Argumenterande', 'Åsikt, belägg', 'Kommentar, Essay'],
        ],
        note: 'Många texter blandar typerna.',
      },
      {
        title: 'Sambandsord',
        head: ['Funktion', 'Tyska', 'Svenska'],
        rows: [
          ['Tillägg', 'außerdem', 'dessutom'],
          ['Motsats', 'jedoch', 'dock'],
          ['Orsak', 'weil', 'eftersom'],
          ['Slutsats', 'deshalb', 'därför'],
          ['Exempel', 'zum Beispiel', 'till exempel'],
        ],
        note: 'Sambandsorden visar textens logik.',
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
        note: 'En bra sammanfattning är kortare än originalet.',
      },
    ],
    examples: [
      { target: 'Zuerst kamen wir im Hotel an, dann haben wir gegessen.', sv: 'Först kom vi till hotellet, sedan åt vi.', why: 'Tidsmarkörerna visar ordningen.', note: 'zuerst, dann.' },
      { target: 'Das Haus war klein, aber es hatte einen großen Garten.', sv: 'Huset var litet men hade en stor trädgård.', why: 'aber markerar motsats.', note: 'hatte är Präteritum av haben.' },
      { target: 'Laut dem Bericht ist der Verbrauch gestiegen.', sv: 'Enligt rapporten har konsumtionen ökat.', why: 'Informerande text med källa.', note: 'laut + dativ = enligt.' },
      { target: 'Jedoch sind nicht alle einverstanden.', sv: 'Dock håller inte alla med.', why: 'jedoch inför en invändning.', note: 'einverstanden = överens.' },
      { target: 'Zum Beispiel trennen viele Familien ihren Müll.', sv: 'Till exempel sorterar många familjer sitt avfall.', why: 'zum Beispiel inför ett belägg.', note: 'trennen = sortera.' },
      { target: 'Deshalb braucht die Lösung Zusammenarbeit.', sv: 'Därför kräver lösningen samarbete.', why: 'deshalb markerar slutsatsen och verbet följer.', note: 'die Zusammenarbeit = samarbetet.' },
      { target: 'Zusammenfassend verteidigt der Text die öffentliche Schule.', sv: 'Sammanfattningsvis försvarar texten den offentliga skolan.', why: 'zusammenfassend inleder sammanfattningen.', note: 'verteidigen = försvara.' },
      { target: 'Der Autor beschreibt seine Kindheit auf dem Land.', sv: 'Författaren beskriver sin barndom på landsbygden.', why: 'Beskrivande text med personligt perspektiv.', note: 'die Kindheit = barndomen.' },
    ],
    compare: {
      title: 'Berättande och informerande',
      text: 'Berättande text svarar på vad som hände och i vilken ordning. Informerande text svarar på vad som är sant och varför.',
      rows: [
        ['Gestern habe ich das Museum besucht.', 'I går besökte jag museet.', 'Berättande'],
        ['Das Museum wurde 1990 eröffnet.', 'Museet öppnades 1990.', 'Informerande'],
        ['Zuerst habe ich die Ausstellung gesehen.', 'Först såg jag utställningen.', 'Berättande'],
        ['Die Ausstellung zeigt moderne Kunst.', 'Utställningen visar modern konst.', 'Informerande'],
      ],
    },
    why: 'När du känner igen texttypen och sambandsorden kan du följa textens logik även om några ord är okända. Strukturen fungerar som en karta, och sammanfattningen blir lättare att skriva.',
    mistakes: [
      { wrong: 'Sammanfatta genom att kopiera första meningen.', right: 'Återge huvudpunkterna med egna ord.', why: 'En sammanfattning ska visa förståelse.' },
      { wrong: 'Blanda ihop berättande och informerande text.', right: 'Identifiera om texten berättar eller förklarar.', why: 'Texttypen styr vilka frågor du ställer.' },
      { wrong: 'Ignorera sambandsord.', right: 'Markera dem – de visar textens logik.', why: 'Utan dem blir resonemanget svårt att följa.' },
    ],
    exceptions: [
      'Vissa texter är blandformer, till exempel reportage.',
      'Rubriker kan vara metaforiska.',
      'I litterära texter kan tidsordningen vara omkastad.',
    ],
    vocab: [
      ['die Erzählung', 'berättelsen'], ['die Beschreibung', 'beskrivningen'], ['der Bericht', 'rapporten'],
      ['die Struktur', 'strukturen'], ['der Absatz', 'stycket'], ['das Beispiel', 'exemplet'],
      ['die Schlussfolgerung', 'slutsatsen'], ['der Autor', 'författaren'], ['das Thema', 'temat'],
      ['die Meinung', 'åsikten'], ['die Tatsache', 'faktumet'], ['der Grund', 'anledningen'],
    ],
    dialogue: {
      title: 'Sammanfatta en text tillsammans',
      lines: [
        ['Lena', 'Worum geht es im Text?', 'Vad handlar texten om?'],
        ['Jonas', 'Es geht um die Umweltverschmutzung in den Städten.', 'Den handlar om miljöföroreningarna i städerna.'],
        ['Lena', 'Was ist die Hauptidee?', 'Vad är huvudidén?'],
        ['Jonas', 'Dass wir die Verkehrsmittel ändern müssen.', 'Att vi måste ändra transporterna.'],
        ['Lena', 'Und die Schlussfolgerung?', 'Och slutsatsen?'],
        ['Jonas', 'Dass alle mitmachen müssen.', 'Att alla måste delta.'],
      ],
      note: 'Worum geht es? och was ist die Hauptidee? är standardfrågor vid sammanfattning.',
    },
    practice: [
      { task: 'Läs en kort nyhet och skriv en sammanfattning i tre meningar.', model: 'Der Text handelt von … Die Hauptidee ist … Zusammenfassend …' },
      { task: 'Markera sambandsord i en text och förklara deras funktion.', model: 'außerdem (tillägg), jedoch (motsats), deshalb (slutsats).' },
    ],
    summary: [
      'Texttyperna har olika syften och kännetecken.',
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
      'En argumenterande text vill övertyga läsaren om en ståndpunkt. Den bygger på påståenden som stöds av belägg: statistik, exempel eller experter. Skillnaden mellan faktum och åsikt är central: ett faktum kan kontrolleras, en åsikt kan diskuteras.',
      'Avsändaren syns i ordvalet. Värdeladdade ord som Katastrophe eller Erfolg påverkar läsaren, och modalverb som muss eller könnte visar hur starkt något påstås. Tonen kan vara saklig, ironisk, kritisk eller engagerad, och registret signalerar målgrupp.',
      'Källkritik handlar om att fråga vem som står bakom texten, när den skrevs, vilket syfte den har och vilka belägg som ges. I litterär analys undersöker du berättarperspektiv, tema, miljö och stilgrepp. Citat används som belägg men måste förklaras.',
    ],
    rules: [
      {
        title: 'Fakta, åsikt och tolkning',
        text: 'Faktum kan kontrolleras. Åsikt uttrycker värdering. Tolkning är en möjlig läsning. Markörer: laut jämfört med ich finde.',
        examples: [['Laut dem Bericht trennen 40 % den Müll.', 'Enligt rapporten sorterar 40 % avfallet.'], ['Ich finde, wir sollten mehr trennen.', 'Jag tycker att vi borde sortera mer.'], ['Der Text deutet an, dass …', 'Texten antyder att …']],
      },
      {
        title: 'Avsändare och syfte',
        text: 'Fråga: Vem skriver? Till vem? Varför? Vilken kanal? Syftet kan vara att informera, övertyga, underhålla eller sälja.',
        examples: [['der Autor', 'författaren'], ['der Adressat', 'mottagaren'], ['das Ziel', 'syftet'], ['das Medium', 'kanalen']],
      },
      {
        title: 'Ton, register och källor',
        text: 'Saklig, kritisk, ironisk eller engagerad ton. Formellt register använder Sie och fackord. Källkritik bedömer avsändare, tid, syfte och belägg.',
        examples: [['ein ironischer Ton', 'en ironisk ton'], ['das formelle Register', 'formellt register'], ['die Quelle', 'källan'], ['die Glaubwürdigkeit', 'trovärdigheten']],
      },
    ],
    tables: [
      {
        title: 'Fakta och åsikt',
        head: ['Typ', 'Kännetecken', 'Exempel'],
        rows: [
          ['Faktum', 'Kontrollerbart', 'Das Museum wurde 1990 eröffnet.'],
          ['Åsikt', 'Värdering', 'Das Museum ist langweilig.'],
          ['Tolkning', 'Möjlig läsning', 'Der Text kritisiert den Tourismus.'],
          ['Belägg', 'Stöd för påstående', 'Laut dem Bericht …'],
        ],
        note: 'Samma mening kan vara fakta i en text och ifrågasatt i en annan.',
      },
      {
        title: 'Analysfrågor',
        head: ['Fråga', 'Tyska', 'Syfte'],
        rows: [
          ['Vem skriver?', 'Wer schreibt?', 'Avsändare'],
          ['Till vem?', 'An wen richtet sich der Text?', 'Målgrupp'],
          ['Varför?', 'Mit welchem Ziel?', 'Syfte'],
          ['Hur?', 'In welchem Ton?', 'Stil och ton'],
        ],
        note: 'Frågorna kan användas på alla typer av texter.',
      },
      {
        title: 'Stilgrepp',
        head: ['Grepp', 'Tyska', 'Effekt'],
        rows: [
          ['Metafor', 'die Metapher', 'Skapar bild'],
          ['Upprepning', 'die Wiederholung', 'Förstärker'],
          ['Retorisk fråga', 'die rhetorische Frage', 'Engagerar'],
          ['Ironi', 'die Ironie', 'Markerar kritik'],
        ],
        note: 'Stilgrepp analyseras genom att kopplas till textens syfte.',
      },
    ],
    examples: [
      { target: 'Laut dem Bericht nutzen 70 % der Jugendlichen täglich das Handy.', sv: 'Enligt rapporten använder 70 % av de unga mobilen dagligen.', why: 'Faktum med källa och siffra.', note: 'laut + dativ.' },
      { target: 'Ich finde, wir sollten Handys im Unterricht verbieten.', sv: 'Jag tycker att vi borde förbjuda mobiler i undervisningen.', why: 'Åsikt med värdering och förslag.', note: 'sollten = borde.' },
      { target: 'Der Autor behauptet, die Lage sei untragbar.', sv: 'Författaren hävdar att situationen är ohållbar.', why: 'Återgivning av en annans påstående med Konjunktiv I.', note: 'sei = Konjunktiv I av sein.' },
      { target: 'Der Text verwendet einen ironischen Ton.', sv: 'Texten använder en ironisk ton.', why: 'Ton analyseras genom ordval.', note: 'ironisch = ironisk.' },
      { target: 'Die Quelle ist nicht unabhängig.', sv: 'Källan är inte oberoende.', why: 'Källkritik handlar om beroenden.', note: 'unabhängig = oberoende.' },
      { target: 'Die Wiederholung verstärkt die Hauptidee.', sv: 'Upprepningen förstärker huvudidén.', why: 'Stilgrepp kopplas till effekt.', note: 'verstärken = förstärka.' },
      { target: 'Der Erzähler erzählt in der Ich-Form.', sv: 'Berättaren berättar i jagform.', why: 'Berättarperspektiv är centralt i litterär analys.', note: 'die Ich-Form = jagformen.' },
      { target: 'Zusammenfassend vertritt der Text eine kritische Position.', sv: 'Sammanfattningsvis företräder texten en kritisk hållning.', why: 'Slutsatsen knyter ihop analysen.', note: 'eine Position vertreten = företräda en hållning.' },
    ],
    compare: {
      title: 'Att informera och att övertyga',
      text: 'En informerande text vill ge kunskap. En argumenterande text vill förändra läsarens uppfattning.',
      rows: [
        ['Der Bericht präsentiert Daten.', 'Rapporten presenterar data.', 'Informerande'],
        ['Der Kommentar verteidigt eine Meinung.', 'Kommentaren försvarar en åsikt.', 'Argumenterande'],
        ['Die Daten zeigen einen Anstieg.', 'Data visar en ökning.', 'Sakligt'],
        ['Es ist skandalös, dass …', 'Det är skandalöst att …', 'Värdeladdat'],
      ],
    },
    why: 'Analys gör dig till en kritiskt läsande person. Du kan skilja mellan vad en text påstår och vad den bevisar, och du kan se hur ordval och struktur påverkar budskapet.',
    mistakes: [
      { wrong: 'Behandla en åsikt som ett faktum.', right: 'Kontrollera om påståendet har belägg.', why: 'Åsikter kan diskuteras; fakta kan kontrolleras.' },
      { wrong: 'Analysera bara vad texten säger, inte hur.', right: 'Analysera också ordval, ton och struktur.', why: 'Hur något sägs påverkar budskapet.' },
      { wrong: 'Använda ett citat utan att förklara det.', right: 'Koppla citatet till en tolkning.', why: 'Citat är belägg, inte analys.' },
    ],
    exceptions: [
      'Litterära texter kan medvetet sudda ut gränsen mellan fakta och fiktion.',
      'Ironi kan göra att en mening betyder motsatsen.',
      'En källa kan vara tillförlitlig i en fråga men partisk i en annan.',
    ],
    vocab: [
      ['die Quelle', 'källan'], ['die Verzerrung', 'snedvridningen'], ['der Beleg', 'belägget'],
      ['das Ziel', 'syftet'], ['der Ton', 'tonen'], ['das Register', 'registret'],
      ['die Metapher', 'metaforen'], ['die Ironie', 'ironin'], ['das Argument', 'argumentet'],
      ['die Position', 'hållningen'], ['die Schlussfolgerung', 'slutsatsen'], ['der Erzähler', 'berättaren'],
    ],
    dialogue: {
      title: 'Analysera en artikel tillsammans',
      lines: [
        ['Lena', 'Wer schreibt den Artikel?', 'Vem skriver artikeln?'],
        ['Jonas', 'Ein Journalist einer Wirtschaftszeitung.', 'En journalist på en ekonomisk tidning.'],
        ['Lena', 'Und was ist das Ziel?', 'Och vad är syftet?'],
        ['Jonas', 'Die Leser zu überzeugen, dass das Gesetz nötig ist.', 'Att övertyga läsarna om att lagen är nödvändig.'],
        ['Lena', 'Gibt es Belege?', 'Finns det belägg?'],
        ['Jonas', 'Nur ein Beispiel, und die Quelle ist nicht unabhängig.', 'Bara ett exempel, och källan är inte oberoende.'],
      ],
      note: 'Wer schreibt, Ziel och Belege är grunden i textanalys.',
    },
    practice: [
      { task: 'Välj en artikel och identifiera avsändare, syfte och tre belägg.', model: 'Der Autor ist … Das Ziel ist … Die Argumente sind …' },
      { task: 'Skriv en kort analys av en text med ett citat som belägg.', model: 'Der Text behauptet: „…” (Zeile 3). Das zeigt, dass …' },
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
