// Tyska – uttal och stavning, tre progressionssteg.
// Fokus på långa och korta vokaler, ch-ljuden, sje-ljudet, utljudshårdninq
// och sambandet mellan stavning och uttal.

import { lesson } from './helpers.mjs';

export const tyskaUttal = [
  lesson('uttal', 'nyb1', {
    slug: 'ljud',
    title: 'Alfabetet och ljuden',
    description: 'Tyska vokaler, umlaut, ch, sch, z, w och v – ljuden som skiljer tyska från svenska.',
    intro: 'Tyska stavas mer regelbundet än engelska men mindre regelbundet än spanska. Vokallängd och några konsonantkombinationer måste läras särskilt: ch är inte ett k-ljud, z är inte ett s-ljud och w är inte ett v-ljud. Den här lektionen går igenom alfabetet och de ljud som svenska elever oftast fastnar på.',
    goals: [
      'Namnge och uttala det tyska alfabetet.',
      'Skilja på långa och korta vokaler.',
      'Uttala ch, sch, z, w och v korrekt.',
      'Uttala ä, ö och ü utan att blanda ihop dem med svenska ljud.',
    ],
    explain: [
      'Tyska vokaler är antingen långa eller korta, och längden kan skilja ord: Staat (stat) och Stadt (stad). En vokal är ofta lång när den följs av en enda konsonant eller av h, och kort när den följs av dubbel konsonant eller flera konsonanter. ie uttalas som ett långt i: Liebe, sieben. Vokaler i obetonade ändelser blir ett svagt e-ljud: bitte, Schule.',
      'Umlauterna ändrar vokalljudet och är en del av stavningen: ä är ett öppet e, ö är ett rundat e och ü är ett rundat i-ljud. y uttalas oftast som ü. Det är viktigt att inte ersätta ü med u, eftersom ord som fünf och funf skulle uppfattas olika.',
      'ch har två uttal. Efter a, o och u är det ett raspande ljud längst bak i munnen, som i Bach. Efter i och e är det ett mjukare ljud, ungefär som svenskt j i ”kök”, som i ich. I början av ord kan ch uttalas som k framför a, o och u (Chaos) och som det mjuka ljudet framför e och i (Chemie).',
      'sch uttalas som svenskt sj. z uttalas som ts, aldrig som svenskt s. w uttalas som svenskt v, och v uttalas oftast som f i tyska ord men som v i lånord. sp och st i början av ord eller stavelse uttalas som sjp och sjjt: Sport, Stadt. qu uttalas som kv.',
    ],
    rules: [
      {
        title: 'Vokallängd',
        text: 'Vokal följd av en konsonant eller h är ofta lång. Vokal följd av dubbel konsonant eller konsonantgrupp är kort. ie är alltid långt i.',
        examples: [['Staat', 'långt a'], ['Stadt', 'kort a'], ['Liebe', 'långt i'], ['kommen', 'kort o']],
      },
      {
        title: 'Umlaut',
        text: 'ä uttalas som öppet e, ö som rundat e, ü som rundat i. y uttalas oftast som ü.',
        examples: [['Mädchen', 'mädchen (öppet e)'], ['schön', 'schön (rundat e)'], ['fünf', 'fünf (rundat i)'], ['Physik', 'fysik']],
      },
      {
        title: 'ch, sch och z',
        text: 'ch efter a/o/u är raspande, efter i/e mjukt. sch är sje-ljud. z är ts. sp och st i början av ord är sjp och sjjt.',
        examples: [['Bach', 'raspande ch'], ['ich', 'mjukt ch'], ['Schule', 'sje-ljud'], ['Zeit', 'tsajt']],
      },
      {
        title: 'w, v och qu',
        text: 'w uttalas som svenskt v. v uttalas oftast som f i tyska ord. qu uttalas kv. ß uttalas som s.',
        examples: [['Wasser', 'vasser'], ['Vater', 'fater'], ['Quelle', 'kvälle'], ['Straße', 'strasse']],
      },
    ],
    tables: [
      {
        title: 'Vokaler',
        head: ['Stavning', 'Ljud', 'Exempel'],
        rows: [
          ['a', 'a', 'Tag'],
          ['ä', 'öppet e', 'Mädchen'],
          ['ö', 'rundat e', 'schön'],
          ['ü', 'rundat i', 'fünf'],
          ['ie', 'långt i', 'Liebe'],
          ['ei', 'aj', 'Zeit'],
        ],
        note: 'ie och ei är motsatta: Liebe har långt i, Zeit har aj-ljud.',
      },
      {
        title: 'Konsonanter',
        head: ['Stavning', 'Ljud', 'Exempel'],
        rows: [
          ['ch efter a/o/u', 'raspande', 'Bach'],
          ['ch efter i/e', 'mjukt', 'ich'],
          ['sch', 'sj', 'Schule'],
          ['z', 'ts', 'Zeit'],
          ['w', 'v', 'Wasser'],
          ['v', 'f (oftast)', 'Vater'],
        ],
        note: 'z är aldrig ett s-ljud, och w är aldrig ett engelskt w.',
      },
      {
        title: 'Alfabetet',
        head: ['Bokstav', 'Namn', 'Bokstav', 'Namn'],
        rows: [
          ['a', 'a', 'n', 'en'],
          ['b', 'be', 'o', 'o'],
          ['c', 'ce', 'p', 'pe'],
          ['h', 'ha', 'ü', 'ü'],
          ['j', 'jot', 'z', 'zett'],
        ],
        note: 'ß heter eszett och räknas som ss i alfabetisk ordning.',
      },
    ],
    examples: [
      { target: 'Ich heiße Lena.', sv: 'Jag heter Lena.', why: 'ß uttalas som s, och ei i heiße uttalas aj.', note: 'heiße = hajse.' },
      { target: 'Ich wohne in Berlin.', sv: 'Jag bor i Berlin.', why: 'w uttalas som v, och ch i ich är mjukt.', note: 'Berlin uttalas med tydligt r.' },
      { target: 'Die Schule ist groß.', sv: 'Skolan är stor.', why: 'sch är sje-ljud, och ß i groß uttalas som s.', note: 'groß = gross.' },
      { target: 'Das Mädchen ist fünf.', sv: 'Flickan är fem.', why: 'ä uttalas öppet e och ü rundat i.', note: 'Mädchen är neutrum på grund av -chen.' },
      { target: 'Der Zug kommt um zehn.', sv: 'Tåget kommer klockan tio.', why: 'z uttalas ts, och um är preposition.', note: 'Zug = tsug.' },
      { target: 'Wir trinken Wasser.', sv: 'Vi dricker vatten.', why: 'w uttalas v, och a är kort framför dubbel s.', note: 'Wasser = vasser.' },
      { target: 'Mein Vater ist Lehrer.', sv: 'Min pappa är lärare.', why: 'v i Vater uttalas f, och -er i Lehrer blir ett svagt a-ljud.', note: 'Vater = fater.' },
      { target: 'Sport und Stadt.', sv: 'Sport och stad.', why: 'sp och st i början uttalas sjp och sjjt.', note: 'Sport = sjport, Stadt = sjjtatt.' },
    ],
    compare: {
      title: 'ch efter olika vokaler',
      text: 'Samma bokstäver men två olika ljud. Efter a, o och u ligger ljudet långt bak i munnen. Efter i och e ligger det framme och låter mjukare.',
      rows: [
        ['Bach', 'raspande ch', 'Efter a'],
        ['Buch', 'raspande ch', 'Efter u'],
        ['ich', 'mjukt ch', 'Efter i'],
        ['echt', 'mjukt ch', 'Efter e'],
        ['Loch', 'raspande ch', 'Efter o'],
      ],
    },
    why: 'Tyskt uttal är systematiskt: vokallängden följer stavningen, och konsonantkombinationerna har fasta ljud. När du kan ch, sch, z, w och v kan du läsa nästan alla tyska ord högt och bli förstådd, även om du inte kan betydelsen.',
    mistakes: [
      { wrong: 'Uttala z som svenskt s.', right: 'Uttala som ts.', why: 'z har alltid ts-ljud i tyska: Zeit = tsajt.' },
      { wrong: 'Uttala w som engelskt w.', right: 'Uttala som svenskt v.', why: 'w i Wasser uttalas v.' },
      { wrong: 'Uttala ch i ich som k.', right: 'Uttala mjukt ch.', why: 'ch efter i och e är ett mjukt ljud, inte k.' },
      { wrong: 'Uttala ü som u.', right: 'Runda läpparna och säg i.', why: 'ü är ett eget ljud. fünf och funf skulle låta olika.' },
    ],
    exceptions: [
      'ch i lånord kan uttalas som k eller sje-ljud: Chaos, Check.',
      'v i lånord uttalas ofta som v: Vase, Villa.',
      'y i lånord kan uttalas som j: Yoga.',
    ],
    vocab: [
      ['hallo', 'hej'], ['ich heiße', 'jag heter'], ['die Schule', 'skolan'], ['der Zug', 'tåget'],
      ['das Wasser', 'vattnet'], ['der Vater', 'pappan'], ['die Straße', 'gatan'], ['fünf', 'fem'],
      ['schön', 'vacker'], ['das Mädchen', 'flickan'], ['die Zeit', 'tiden'], ['groß', 'stor'],
    ],
    dialogue: {
      title: 'Att presentera sig högt',
      lines: [
        ['Lena', 'Hallo! Ich heiße Lena. Und du?', 'Hej! Jag heter Lena. Och du?'],
        ['Jonas', 'Hi, ich bin Jonas. Ich wohne in Berlin.', 'Hej, jag är Jonas. Jag bor i Berlin.'],
        ['Lena', 'Ich wohne in München. Bist du Schüler?', 'Jag bor i München. Är du elev?'],
        ['Jonas', 'Ja, ich gehe in die Schule.', 'Ja, jag går i skolan.'],
        ['Lena', 'Schön! Wir sehen uns morgen.', 'Vad trevligt! Vi ses i morgon.'],
      ],
      note: 'Läs dialogen högt och var noga med ch i ich, sje-ljudet i Schule och ü i München.',
    },
    practice: [
      { task: 'Läs upp alfabetet och bokstavera ditt namn.', model: 'E-l-i-n: e, el, i, en.' },
      { task: 'Läs tio ord ur ordlistan högt och spela in dig.', model: 'hallo, Schule, Zug, Wasser, Vater, Straße, fünf, schön, Mädchen, Zeit.' },
    ],
    summary: [
      'Tyska vokaler är långa eller korta, och längden kan skilja ord.',
      'ä, ö och ü är egna ljud som inte får ersättas med a, o och u.',
      'ch är raspande efter a/o/u och mjukt efter i/e.',
      'z = ts, w = v, v = f (oftast), sch = sj.',
    ],
    apply: [
      'Spela in dig när du läser dialogen och jämför med en modell.',
      'Skriv fem ord med ch och fem med sch och läs dem högt.',
      'Jämför Staat och Stadt och förklara skillnaden i uttal.',
    ],
  }),

  lesson('uttal', 'forts1', {
    slug: 'betoning',
    title: 'Betoning, stavning och sammansatta ord',
    description: 'Tysk ordbetoning, betonade och obetonade prefix, sammansatta ords betoning och stavningsregler för långa och korta vokaler.',
    intro: 'Tyskan har tydlig ordbetoning, oftast på första stavelsen i inhemska ord. Sammansatta ord betonas på första ledet, och prefix kan vara betonade eller obetonade beroende på typ. Den här lektionen hjälper dig att placera trycket rätt och att förstå varför vissa ord stavas med dubbel konsonant eller ß.',
    goals: [
      'Placera betoningen i enkla och sammansatta ord.',
      'Skilja på betonade separerbara prefix och obetonade prefix.',
      'Förstå stavningsreglerna för lång och kort vokal.',
      'Använda ß, ss och s enligt reglerna.',
    ],
    explain: [
      'I enkla tyska ord ligger betoningen oftast på första stavelsen: ARbeiten, LERNen, FREUNDlich. Undantag är lånord som stuDIERen och telefON. I sammansatta ord betonas första ledet: HAUSaufgabe, SCHULtasche, BAHNhof. Det gör att tyska sammansättningar får en tydlig rytm som skiljer sig från svenskans.',
      'Prefix kan vara betonade eller obetonade. Separerbara prefix som auf-, an-, aus-, ein-, mit- och zu- är betonade: AUFstehen, EINkaufen, MITkommen. Obetonade prefix som be-, ge-, ver-, er-, ent- och zer- tar inte betoningen: beSUchen, verSTEHen, erZÄHlen. Det påverkar också participformen: aufgestanden men besucht.',
      'Stavningen visar vokallängd. Dubbel konsonant efter vokal markerar kort vokal: kommen, Stadt. h efter vokal markerar lång vokal: fahren, sehen. ß används efter lång vokal eller diftong: Straße, heißen, Fuß. ss används efter kort vokal: Fluss, müssen. I Schweiz används ss i stället för ß.',
    ],
    rules: [
      {
        title: 'Ord med flera stavelser',
        text: 'Enkla inhemska ord betonas oftast på första stavelsen. Lånord kan ha betoning längre fram.',
        examples: [['ARbeiten', 'arbeta'], ['LERNen', 'lära sig'], ['stuDIERen', 'studera'], ['TeleFON', 'telefon']],
      },
      {
        title: 'Prefix',
        text: 'Separerbara prefix (auf-, an-, aus-, ein-, mit-, zu-) är betonade. Obetonade prefix (be-, ge-, ver-, er-, ent-, zer-) tar inte betoningen.',
        examples: [['AUFstehen', 'stiga upp'], ['EINkaufen', 'handla'], ['beSUchen', 'besöka'], ['verSTEHen', 'förstå']],
      },
      {
        title: 'Sammansatta ord',
        text: 'Första ledet betonas, även om ordet är långt. Genus bestäms av sista ledet.',
        examples: [['HAUSaufgabe', 'läxa'], ['SCHULtasche', 'skolväska'], ['BAHNhof', 'järnvägsstation']],
      },
      {
        title: 'ß, ss och s',
        text: 'ß efter lång vokal eller diftong. ss efter kort vokal. s i övrigt, ofta tonande i början av ord.',
        examples: [['Straße', 'gata (långt a)'], ['heiß', 'het (diftong)'], ['Fluss', 'flod (kort u)'], ['müssen', 'måste (kort ü)']],
      },
    ],
    tables: [
      {
        title: 'Betonade prefix',
        head: ['Prefix', 'Betydelse', 'Exempel'],
        rows: [
          ['auf-', 'upp', 'aufstehen'],
          ['an-', 'på/till', 'ankommen'],
          ['aus-', 'ut', 'ausgehen'],
          ['ein-', 'in', 'einkaufen'],
          ['mit-', 'med', 'mitkommen'],
        ],
        note: 'Betonade prefix separeras i presens: Ich stehe um sieben auf.',
      },
      {
        title: 'Obetonade prefix',
        head: ['Prefix', 'Exempel', 'Particip'],
        rows: [
          ['be-', 'besuchen', 'besucht'],
          ['ge-', 'gefallen', 'gefallen'],
          ['ver-', 'verstehen', 'verstanden'],
          ['er-', 'erzählen', 'erzählt'],
          ['ent-', 'entscheiden', 'entschieden'],
        ],
        note: 'Obetonade prefix tar inget ge- i particip.',
      },
      {
        title: 'Stavning och vokallängd',
        head: ['Stavning', 'Betydelse', 'Exempel'],
        rows: [
          ['dubbel konsonant', 'kort vokal', 'kommen, Stadt'],
          ['h efter vokal', 'lång vokal', 'fahren, sehen'],
          ['ß', 'lång vokal eller diftong', 'Straße, heiß'],
          ['ss', 'kort vokal', 'Fluss, müssen'],
          ['ie', 'långt i', 'Liebe, sieben'],
        ],
        note: 'Schweiz använder ss i stället för ß, men reglerna för vokallängd är desamma.',
      },
    ],
    examples: [
      { target: 'Ich stehe um sieben Uhr auf.', sv: 'Jag stiger upp klockan sju.', why: 'aufstehen har betonat prefix som separeras.', note: 'AUF står sist i satsen.' },
      { target: 'Wir besuchen unsere Großeltern.', sv: 'Vi besöker våra mor- och farföräldrar.', why: 'be- är obetonat, och particip blir besucht utan ge-.', note: 'beSUchen.' },
      { target: 'Die Hausaufgabe ist schwierig.', sv: 'Läxan är svår.', why: 'Sammansatt ord betonas på första ledet: HAUSaufgabe.', note: 'Genus från Aufgabe: die.' },
      { target: 'Er versteht die Frage nicht.', sv: 'Han förstår inte frågan.', why: 'ver- är obetonat, och particip blir verstanden.', note: 'verSTEHen.' },
      { target: 'Wir kaufen im Supermarkt ein.', sv: 'Vi handlar i mataffären.', why: 'einkaufen har betonat prefix som separeras.', note: 'EIN står sist.' },
      { target: 'Die Straße ist lang.', sv: 'Gatan är lång.', why: 'ß efter långt a.', note: 'Straße uttalas med långt a.' },
      { target: 'Der Fluss ist tief.', sv: 'Floden är djup.', why: 'ss efter kort u.', note: 'Fluss har kort vokal.' },
      { target: 'Sie müssen heute lernen.', sv: 'De måste studera i dag.', why: 'ss efter kort ü, och ü uttalas rundat i.', note: 'müssen = müssn.' },
    ],
    compare: {
      title: 'aufstehen och besuchen',
      text: 'Båda verben har prefix, men prefixen beter sig olika. Betonade prefix separeras och får ge- i particip. Obetonade prefix sitter kvar och tar inget ge-.',
      rows: [
        ['Ich stehe auf.', 'Jag stiger upp.', 'Betonat prefix separeras'],
        ['Ich bin aufgestanden.', 'Jag har stigit upp.', 'Particip med ge-'],
        ['Ich besuche dich.', 'Jag besöker dig.', 'Obetonat prefix sitter kvar'],
        ['Ich habe dich besucht.', 'Jag har besökt dig.', 'Particip utan ge-'],
      ],
    },
    why: 'Betoningen hänger ihop med stavningen och med verbets grammatik. Betonade prefix separeras, obetonade gör det inte, och vokallängden avgör om ordet stavas med ss eller ß. När du ser mönstret blir både uttal och stavning lättare att komma ihåg.',
    mistakes: [
      { wrong: 'Betona be- i besuchen.', right: 'Betona andra stavelsen: beSUchen.', why: 'be- är ett obetonat prefix.' },
      { wrong: 'Skriva Ich habe besucht ge- som gebesucht.', right: 'Skriva besucht.', why: 'Obetonade prefix tar inget ge- i particip.' },
      { wrong: 'Skriva Strasse i tysk text utanför Schweiz.', right: 'Skriva Straße.', why: 'Efter långt a används ß i standardtyska.' },
      { wrong: 'Betona sista ledet i Hausaufgabe.', right: 'Betona första ledet: HAUSaufgabe.', why: 'Sammansatta ord betonas på första ledet.' },
    ],
    exceptions: [
      'Några verb har betonat prefix som inte är separerbara i alla betydelser: übersetzen (översätta) och überSETzen (sätta över).',
      'Lånord behåller ofta sin ursprungliga betoning: Computer, Telefon.',
      'I Schweiz används ss i stället för ß, men uttalet är detsamma.',
    ],
    vocab: [
      ['aufstehen', 'stiga upp'], ['einkaufen', 'handla'], ['besuchen', 'besöka'],
      ['verstehen', 'förstå'], ['erzählen', 'berätta'], ['die Hausaufgabe', 'läxan'],
      ['der Bahnhof', 'järnvägsstationen'], ['die Straße', 'gatan'], ['der Fluss', 'floden'],
      ['müssen', 'måste'], ['heiß', 'het'], ['schwierig', 'svår'],
    ],
    dialogue: {
      title: 'Morgonrutiner',
      lines: [
        ['Mia', 'Wann stehst du morgens auf?', 'När stiger du upp på morgonen?'],
        ['Ben', 'Ich stehe um sieben Uhr auf und frühstücke.', 'Jag stiger upp klockan sju och äter frukost.'],
        ['Mia', 'Und danach?', 'Och sedan?'],
        ['Ben', 'Dann gehe ich in die Schule und besuche den Deutschkurs.', 'Sedan går jag till skolan och besöker tyskkursen.'],
        ['Mia', 'Verstehst du alles?', 'Förstår du allt?'],
        ['Ben', 'Fast alles. Der Lehrer erzählt viele Geschichten.', 'Nästan allt. Läraren berättar många historier.'],
      ],
      note: 'Lägg märke till hur auf- separeras i stehst … auf medan be- och ver- sitter kvar.',
    },
    practice: [
      { task: 'Markera betoningen i tio ord och läs dem högt.', model: 'ARbeiten, beSUchen, AUFstehen, HAUSaufgabe, verSTEHen, EINkaufen.' },
      { task: 'Skriv fem ord med ß och fem med ss och förklara stavningen.', model: 'Straße, heiß, Fuß; Fluss, müssen, können.' },
    ],
    summary: [
      'Enkla tyska ord betonas oftast på första stavelsen.',
      'Betonade prefix separeras; obetonade prefix sitter kvar och tar inget ge-.',
      'Sammansatta ord betonas på första ledet men får genus från sista ledet.',
      'ß efter lång vokal eller diftong, ss efter kort vokal.',
    ],
    apply: [
      'Läs en kort text högt och markera alla sammansatta ord.',
      'Skriv tio verb med prefix och dela in dem i betonade och obetonade.',
      'Förklara skillnaden mellan aufstehen och besuchen i presens och perfekt.',
    ],
  }),

  lesson('uttal', 'fordj1', {
    slug: 'flyt',
    title: 'Flyt, intonation och uttal i tal',
    description: 'Tysk satsmelodi, utljudshårdninq, glottisstöt och hur du låter naturlig i längre samtal och presentationer.',
    intro: 'På fördjupningsnivån handlar uttalet om hur meningar låter tillsammans. Tyskan har tydlig satsmelodi, hårda utljud och en glottisstöt före betonade vokaler som gör att ordgränser hörs. Det är detaljer som skiljer ett korrekt men stelt tal från ett naturligt.',
    goals: [
      'Använda tysk satsmelodi i påståenden, frågor och bisatser.',
      'Uttala slutkonsonanter korrekt med utljudshårdninq.',
      'Förstå glottisstöten och använda den före betonade vokaler.',
      'Anpassa talet efter sammanhang och register.',
    ],
    explain: [
      'Tysk satsmelodi är jämnare än svenskans och har en tydlig rörelse i slutet av satsen. Påståenden faller, ja/nej-frågor stiger och bisatser har ofta en egen melodi eftersom verbet står sist. I längre meningar delas talet in i fraser, och varje fras har en egen betoningston.',
      'Utljudshårdninq innebär att tonande konsonanter blir tonlösa i slutet av ord eller stavelse: Tag uttalas som ”tak”, und som ”unt”, lieb som ”liep”. Det gäller inte bara i slutet av meningen utan även i slutet av varje ord. Därför låter tyskans b, d och g annorlunda i slutet än i början av ett ord.',
      'Glottisstöten är en liten stöt i halsen före en betonad vokal i början av ett ord: ein Apfel uttalas med ett tydligt avbrott mellan ein och Apfel, inte som ”einapfel”. Den gör att ordgränser hörs, särskilt i sammansatta uttryck och efter prefix. På svenska saknas den, så den måste tränas medvetet.',
    ],
    rules: [
      {
        title: 'Satsmelodi',
        text: 'Påstående faller i slutet. Ja/nej-fråga stiger. Bisats har verbet sist och ofta en egen melodi. Utrop har starkare tryck.',
        examples: [['Du kommst morgen.', 'påstående'], ['Kommst du morgen?', 'fråga'], ['Ich weiß, dass du kommst.', 'bisats']],
      },
      {
        title: 'Utljudshårdninq',
        text: 'b, d, g och s blir tonlösa i slutet av ord: b → p, d → t, g → k, s → s. Det gäller även i sammansättningar.',
        examples: [['Tag', 'tak'], ['und', 'unt'], ['lieb', 'liep'], ['Haus', 'haus (s är tonlöst)']],
      },
      {
        title: 'Glottisstöt',
        text: 'Före betonad vokal i början av ord görs en liten stöt. Den markerar ordgräns och är typisk för tyskt tal.',
        examples: [['ein Apfel', 'ein | Apfel'], ['beobachten', 'be | obachten'], ['der Anfang', 'der | Anfang']],
      },
      {
        title: 'Register och tempo',
        text: 'Formellt tal är långsammare och tydligare. Vardagligt tal drar ihop ord och sänker tempot i obetonade stavelser. Välj efter situation.',
        examples: [['Guten Tag, wie geht es Ihnen?', 'formellt'], ['Hallo, wie geht’s?', 'vardagligt']],
      },
    ],
    tables: [
      {
        title: 'Utljudshårdninq',
        head: ['Skrivs', 'Uttalas', 'Exempel'],
        rows: [
          ['b', 'p', 'lieb → liep'],
          ['d', 't', 'und → unt'],
          ['g', 'k', 'Tag → tak'],
          ['s', 's (tonlöst)', 'Haus'],
          ['v', 'f', 'brav → braf'],
        ],
        note: 'Hårdnaden gäller i slutet av ord och stavelser, inte i början.',
      },
      {
        title: 'Satsmelodi',
        head: ['Typ', 'Melodi', 'Exempel'],
        rows: [
          ['Påstående', 'fallande slut', 'Ich komme morgen.'],
          ['Ja/nej-fråga', 'stigande slut', 'Kommst du morgen?'],
          ['Frågeord', 'fallande efter frågeord', 'Wann kommst du?'],
          ['Bisats', 'egen melodi, verbet sist', '…, weil ich morgen komme.'],
        ],
        note: 'Bisatsens melodi hänger ihop med att verbet står sist.',
      },
      {
        title: 'Glottisstöt',
        head: ['Uttryck', 'Uttal', 'Förklaring'],
        rows: [
          ['ein Apfel', 'ein | Apfel', 'Stöt före Apfel'],
          ['beobachten', 'be | obachten', 'Stöt efter prefix'],
          ['der Anfang', 'der | Anfang', 'Stöt före Anfang'],
          ['vereisen', 'ver | eisen', 'Skiljer från verreisen'],
        ],
        note: 'Glottisstöten kan skilja ord: vereisen (förisa) och verreisen (resa bort).',
      },
    ],
    examples: [
      { target: 'Ich komme morgen um acht.', sv: 'Jag kommer i morgon klockan åtta.', why: 'Påstående med fallande melodi i slutet.', note: 'morgen betyder i morgon, inte morgon som tid på dagen.' },
      { target: 'Kommst du morgen?', sv: 'Kommer du i morgon?', why: 'Ja/nej-fråga med verbet först och stigande melodi.', note: 'Verbets plats och melodi markerar frågan.' },
      { target: 'Ich weiß, dass du morgen kommst.', sv: 'Jag vet att du kommer i morgon.', why: 'Bisats med verbet sist och egen melodi.', note: 'kommst står sist i bisatsen.' },
      { target: 'Der Tag war lang.', sv: 'Dagen var lång.', why: 'Tag uttalas med tonlöst k i slutet: tak.', note: 'Utljudshårdninq gäller även före paus.' },
      { target: 'Das Kind ist lieb.', sv: 'Barnet är snällt.', why: 'lieb uttalas med tonlöst p i slutet: liep.', note: 'b blir p i utljud.' },
      { target: 'Ein Apfel, bitte.', sv: 'En äpple, tack.', why: 'Glottisstöt före Apfel markerar ordgränsen.', note: 'Utan stöt skulle det låta som ett ord.' },
      { target: 'Wir beobachten die Situation.', sv: 'Vi observerar situationen.', why: 'Glottisstöt efter prefixet be- markerar att obachten börjar.', note: 'be | obachten.' },
      { target: 'Guten Tag, wie geht es Ihnen?', sv: 'God dag, hur mår ni?', why: 'Formellt register med tydligare artikulation och Ihnen.', note: 'Ihnen är artig form av er.' },
    ],
    compare: {
      title: 'Tag och Tage',
      text: 'Samma stam men olika uttal i slutet. I singular blir g tonlöst, i plural står g före vokal och uttalas tonande.',
      rows: [
        ['der Tag', 'tak', 'Tonlöst k i utljud'],
        ['die Tage', 'tage', 'Tonande g före vokal'],
        ['das Rad', 'rat', 'Tonlöst t i utljud'],
        ['die Räder', 'räder', 'Tonande d före vokal'],
        ['lieb', 'liep', 'Tonlöst p i utljud'],
        ['liebe', 'liebe', 'Tonande b före vokal'],
      ],
    },
    why: 'Flyt i tyska handlar om att hålla isär ordgränser och att låta satsmelodin bära betydelsen. Utljudshårdnaden och glottisstöten gör att lyssnaren hör vilka ord som börjar och slutar, och satsmelodin visar om det är en fråga, ett påstående eller en bisats.',
    mistakes: [
      { wrong: 'Uttala Tag med tonande g i slutet.', right: 'Uttala med tonlöst k: tak.', why: 'Utljudshårdninq gäller alla tonande konsonanter i utljud.' },
      { wrong: 'Binda ihop ein Apfel till ett ord.', right: 'Gör glottisstöt: ein | Apfel.', why: 'Glottisstöten markerar ordgränsen och är typisk för tyskan.' },
      { wrong: 'Uttala bisatsen som en huvudsats med verbet på andra plats.', right: 'Låt verbet stå sist i bisatsen.', why: 'Ordföljden påverkar både grammatik och melodi.' },
      { wrong: 'Använda du i en formell situation.', right: 'Använda Sie och Ihnen.', why: 'Register valet påverkar vilka former som är korrekta.' },
    ],
    exceptions: [
      'I vissa regioner uttalas g i utljud som ett mjukt j-ljud: Tag → taj.',
      'Glottisstöten är starkare i norra Tyskland än i södra.',
      'I snabbt tal kan glottisstöten försvagas, men den finns kvar som ordgräns.',
    ],
    vocab: [
      ['der Tag', 'dagen'], ['die Tage', 'dagarna'], ['lieb', 'snäll'], ['das Rad', 'hjulet'],
      ['beobachten', 'observera'], ['der Apfel', 'äpplet'], ['die Situation', 'situationen'],
      ['morgen', 'i morgon'], ['der Anfang', 'början'], ['vereisen', 'förisa'],
      ['verreisen', 'resa bort'], ['der Unterricht', 'undervisningen'],
    ],
    dialogue: {
      title: 'Ett samtal om uttal',
      lines: [
        ['Lea', 'Warum sagst du ”tak” och inte ”tag”?', 'Varför säger du ”tak” och inte ”tag”?'],
        ['Tom', 'Weil g am Ende tonlos wird. Das nennt man Auslautverhärtung.', 'Eftersom g i slutet blir tonlöst. Det kallas utljudshårdninq.'],
        ['Lea', 'Und warum hör man ett litet avbrott i ”ein Apfel”?', 'Och varför hör man ett litet avbrott i ”ein Apfel”?'],
        ['Tom', 'Das ist der Glottisschlag. Er trennt die Wörter.', 'Det är glottisstöten. Den skiljer orden.'],
        ['Lea', 'Klingt schwierig, aber es hilft beim Verstehen.', 'Låter svårt, men det hjälper förståelsen.'],
      ],
      note: 'Dialogen förklarar två centrala fenomen: utljudshårdninq och glottisstöt.',
    },
    practice: [
      { task: 'Läs fem par singular och plural och lyssna efter utljudshårdnaden.', model: 'Tag/Tage, Rad/Räder, lieb/liebe, Haus/Häuser, und/unter.' },
      { task: 'Läs fem fraser med glottisstöt och markera ordgränserna.', model: 'ein Apfel, der Anfang, beobachten, vereisen, verreisen.' },
    ],
    summary: [
      'Tysk satsmelodi faller i påståenden och stiger i ja/nej-frågor.',
      'Utljudshårdninq gör b, d, g tonlösa i slutet av ord.',
      'Glottisstöten markerar ordgränser före betonade vokaler.',
      'Register styr valet av du eller Sie och graden av artikulation.',
    ],
    apply: [
      'Spela in en kort presentation och lyssna efter utljudshårdninq.',
      'Läs en dialog växelvis formellt och vardagligt och jämför.',
      'Skriv tio ord som slutar på b, d eller g och läs dem högt.',
    ],
  }),
];
