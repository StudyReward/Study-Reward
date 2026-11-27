// Tyska – grammatik, tre progressionssteg.
// Varje lektion följer teoridelens tio delar: introduktion, grundförklaring,
// regler, exempel, jämförelser, misstag, undantag, ordförråd, praktisk
// användning och sammanfattning.

import { lesson } from './helpers.mjs';

export const tyskaGrammatik = [
  lesson('grammatik', 'nyb1', {
    slug: 'grunder',
    title: 'Grunderna: kasus, artiklar och verbets plats',
    description: 'Tyskans tre genus, nominativ och ackusativ, verbets plats i meningen och nekan med kein eller nicht.',
    intro: 'Tyska skiljer sig från svenskan på två punkter som du måste träna från början: substantiven har tre genus och artikeln ändras beroende på vilken roll ordet har i meningen (kasus). Dessutom har verbet en fast plats. Den här lektionen ger dig grunderna så att du kan bygga egna meningar utan att gissa.',
    goals: [
      'Välja rätt artikel i nominativ och ackusativ.',
      'Böja regelbundna verb i presens och placera verbet rätt.',
      'Bygga påståenden, ja/nej-frågor och frågor med frågeord.',
      'Neka med kein eller nicht på rätt sätt.',
    ],
    explain: [
      'Tyska substantiv har tre genus: maskulinum (der Hund), femininum (die Schule) och neutrum (das Buch). Genus syns på artikeln och måste läras in tillsammans med ordet – det finns inget säkert sätt att räkna ut det. Den obestämda artikeln är ein för maskulinum och neutrum, eine för femininum.',
      'Kasus visar vilken roll ett led har i meningen. Nominativ används för subjektet: Der Hund schläft. Ackusativ används för direkt objekt: Ich sehe den Hund. Bara maskulinum ändras i ackusativ: der → den och ein → einen. Femininum, neutrum och plural behåller sina former. Dativ och genitiv kommer senare.',
      'Det böjda verbet står på andra plats i ett påstående: Ich wohne in Berlin. Om du börjar med ett tidsuttryck flyttar verbet framför subjektet: Heute wohne ich in Berlin. I ja/nej-frågor står verbet först: Wohnst du in Berlin? I frågor med frågeord står verbet på andra plats: Wo wohnst du? Nekan väljs efter vad som nekas: kein för substantiv, nicht för verb och andra led.',
    ],
    rules: [
      {
        title: 'Genus och nominativ',
        text: 'Maskulinum tar der/ein, femininum die/eine, neutrum das/ein. Plural tar die. Artikeln i nominativ markerar subjektet i meningen.',
        examples: [['der Hund', 'hunden'], ['die Schule', 'skolan'], ['das Buch', 'boken'], ['die Bücher', 'böckerna']],
      },
      {
        title: 'Ackusativ',
        text: 'Ackusativ används för direkt objekt. Endast maskulinum ändras: der → den, ein → einen. Övriga genus och plural behåller formen.',
        examples: [['Ich sehe den Hund.', 'Jag ser hunden.'], ['Ich habe einen Bruder.', 'Jag har en bror.'], ['Ich lese das Buch.', 'Jag läser boken.']],
      },
      {
        title: 'Verbets plats',
        text: 'Påstående: subjekt + verb + resten. Verb på andra plats även när ett annat led inleder. Ja/nej-fråga: verb först. Fråga med frågeord: frågeord + verb + subjekt.',
        examples: [['Ich wohne in Berlin.', 'Jag bor i Berlin.'], ['Heute gehe ich zur Schule.', 'I dag går jag till skolan.'], ['Wohnst du in Berlin?', 'Bor du i Berlin?']],
      },
      {
        title: 'kein eller nicht',
        text: 'kein nekar substantiv som står med obestämd artikel eller utan artikel, och böjs som ein. nicht nekar verb, adjektiv och bestämda substantiv.',
        examples: [['Ich habe keinen Bruder.', 'Jag har ingen bror.'], ['Das ist nicht mein Buch.', 'Det är inte min bok.'], ['Ich trinke keine Milch.', 'Jag dricker ingen mjölk.']],
      },
    ],
    tables: [
      {
        title: 'Artiklar i nominativ och ackusativ',
        head: ['Genus', 'Nominativ', 'Ackusativ'],
        rows: [
          ['Maskulinum', 'der / ein Hund', 'den / einen Hund'],
          ['Femininum', 'die / eine Schule', 'die / eine Schule'],
          ['Neutrum', 'das / ein Buch', 'das / ein Buch'],
          ['Plural', 'die / – Bücher', 'die / – Bücher'],
        ],
        note: 'Bara maskulinum singular ändras i ackusativ. Det är därför genus måste läras in.',
      },
      {
        title: 'Presens: wohnen',
        head: ['Person', 'Form', 'Exempel'],
        rows: [
          ['ich', 'wohne', 'Ich wohne in Hamburg.'],
          ['du', 'wohnst', 'Du wohnst in Berlin.'],
          ['er / sie / es', 'wohnt', 'Er wohnt in München.'],
          ['wir', 'wohnen', 'Wir wohnen in Köln.'],
          ['ihr', 'wohnt', 'Ihr wohnt in Bonn.'],
          ['sie / Sie', 'wohnen', 'Sie wohnen in Bremen.'],
        ],
        note: 'Verb på -ten eller -den får ett e före ändelsen: du arbeitest, er arbeitet.',
      },
      {
        title: 'sein och haben',
        head: ['Person', 'sein', 'haben'],
        rows: [
          ['ich', 'bin', 'habe'],
          ['du', 'bist', 'hast'],
          ['er / sie / es', 'ist', 'hat'],
          ['wir', 'sind', 'haben'],
          ['ihr', 'seid', 'habt'],
          ['sie / Sie', 'sind', 'haben'],
        ],
        note: 'De här två verben används också för att bilda perfekt och futurum längre fram.',
      },
    ],
    examples: [
      { target: 'Ich heiße Lena.', sv: 'Jag heter Lena.', why: 'Påstående med verbet på andra plats.', note: 'heißen: ich heiße, du heißt, er heißt.' },
      { target: 'Ich bin dreizehn Jahre alt.', sv: 'Jag är tretton år.', why: 'Ålder uttrycks med sein + Jahre alt.', note: 'Jämför svenskan: man är år, inte har år.' },
      { target: 'Ich habe einen Bruder.', sv: 'Jag har en bror.', why: 'Bruder är maskulinum och direkt objekt, därför einen.', note: 'Ackusativ maskulinum: einen.' },
      { target: 'Wir wohnen in Hamburg.', sv: 'Vi bor i Hamburg.', why: 'wohnen är regelbundet: wir wohnen.', note: 'Städer tar prepositionen in utan artikel.' },
      { target: 'Die Schule beginnt um acht.', sv: 'Skolan börjar klockan åtta.', why: 'die Schule är femininum och subjekt, därför nominativ.', note: 'um används om klockslag.' },
      { target: 'Das Buch ist interessant.', sv: 'Boken är intressant.', why: 'das Buch är neutrum. Artikeln ändras inte i nominativ.', note: 'Adjektivet efter sein böjs inte.' },
      { target: 'Ich trinke keinen Kaffee.', sv: 'Jag dricker inte kaffe.', why: 'Kaffee är maskulinum och direkt objekt, därför keinen.', note: 'kein böjs som ein: keinen, keine, kein.' },
      { target: 'Sprichst du Deutsch?', sv: 'Talar du tyska?', why: 'Ja/nej-fråga med verbet först. sprechen har vokalbrytning: du sprichst.', note: 'sprechen: ich spreche, du sprichst, er spricht.' },
    ],
    compare: {
      title: 'kein eller nicht?',
      text: 'Välj nekan efter vad som nekas. kein hör till ett substantiv med obestämd eller ingen artikel. nicht nekar verbet eller ett bestämt led.',
      rows: [
        ['Ich habe kein Auto.', 'Jag har ingen bil.', 'Substantiv utan bestämd artikel → kein'],
        ['Ich habe das Auto nicht.', 'Jag har inte bilen.', 'Bestämt substantiv → nicht'],
        ['Das ist nicht richtig.', 'Det är inte rätt.', 'Adjektiv → nicht'],
        ['Ich arbeite nicht heute.', 'Jag arbetar inte i dag.', 'Verb/tidsuttryck → nicht'],
        ['Ich mag keinen Kaffee.', 'Jag tycker inte om kaffe.', 'Substantiv utan artikel → kein'],
      ],
    },
    why: 'Kasus och ordföljd hänger ihop. Artikeln visar vilken roll ordet har, och verbets plats visar vad som är påstående och vad som är fråga. När du kan genus, ackusativ och verbets andraplats kan du bygga korrekta meningar även med litet ordförråd.',
    mistakes: [
      { wrong: 'Ich habe dreizehn Jahre.', right: 'Ich bin dreizehn Jahre alt.', why: 'Ålder uttrycks med sein + Jahre alt, inte med haben.' },
      { wrong: 'Ich mag nicht Kaffee.', right: 'Ich mag keinen Kaffee.', why: 'Kaffee är maskulinum och står utan bestämd artikel, därför kein i ackusativ: keinen.' },
      { wrong: 'Heute ich gehe zur Schule.', right: 'Heute gehe ich zur Schule.', why: 'Verbet måste stå på andra plats. När Heute inleder flyttar verbet före subjektet.' },
      { wrong: 'Der Schule ist groß.', right: 'Die Schule ist groß.', why: 'Schule är femininum och tar die i nominativ.' },
    ],
    exceptions: [
      'Ord på -ung, -heit, -keit och -schaft är feminina: die Zeitung, die Freiheit, die Möglichkeit.',
      'Ord på -chen och -lein är neutrum, även när de betyder en person: das Mädchen.',
      'Ord på -er som betecknar personer eller redskap är oftast maskulina: der Lehrer, der Computer.',
    ],
    vocab: [
      ['hallo', 'hej'], ['ich heiße', 'jag heter'], ['ich komme aus', 'jag kommer från'],
      ['Jahre alt', 'år gammal'], ['die Schule', 'skolan'], ['der Bruder', 'brodern'],
      ['die Schwester', 'systern'], ['das Buch', 'boken'], ['wohnen', 'bo'],
      ['arbeiten', 'arbeta'], ['gern', 'gärna'], ['Tschüss', 'hej då'],
    ],
    dialogue: {
      title: 'Första dagen i skolan',
      lines: [
        ['Lena', 'Hallo! Ich heiße Lena. Und du?', 'Hej! Jag heter Lena. Och du?'],
        ['Jonas', 'Hi, ich bin Jonas. Woher kommst du?', 'Hej, jag är Jonas. Var kommer du ifrån?'],
        ['Lena', 'Ich komme aus Schweden. Ich bin dreizehn Jahre alt.', 'Jag kommer från Sverige. Jag är tretton år.'],
        ['Jonas', 'Ich bin auch dreizehn. Wohnst du in der Nähe?', 'Jag är också tretton. Bor du i närheten?'],
        ['Lena', 'Ja, ich wohne in der Schulstraße.', 'Ja, jag bor på Schulstraße.'],
        ['Jonas', 'Super. Ich wohne auch dort.', 'Toppen. Jag bor också där.'],
      ],
      note: 'Lägg märke till att verbet kommer före subjektet i frågan (Woher kommst du?) och att ich bin används om ålder tillsammans med Jahre alt.',
    },
    practice: [
      { task: 'Presentera dig med namn, ålder och hemstad.', model: 'Ich heiße Elin. Ich bin dreizehn Jahre alt und wohne in Göteborg.' },
      { task: 'Berätta vad du studerar och vilka språk du talar.', model: 'Ich lerne Deutsch in der Schule. Ich spreche Schwedisch und Englisch.' },
    ],
    summary: [
      'Tyska har tre genus: der, die, das. Genus lärs in med ordet.',
      'Ackusativ ändrar bara maskulinum: den och einen.',
      'Det böjda verbet står på andra plats i påståenden och först i ja/nej-frågor.',
      'kein nekar substantiv, nicht nekar verb och andra led.',
    ],
    apply: [
      'Skriv fem meningar om din familj och markera nominativ och ackusativ.',
      'Gör om fem påståenden till frågor med och utan frågeord.',
      'Skriv fem nekan­de meningar och motivera valet av kein eller nicht.',
    ],
  }),

  lesson('grammatik', 'forts1', {
    slug: 'tempus',
    title: 'Tempus och bisatser: Perfekt, Präteritum och ordföljd',
    description: 'Perfekt och Präteritum, hjälpverben haben och sein, bisatsordföljd och separerbara verb – så berättar du om det som har hänt.',
    intro: 'Nu ska du kunna berätta om det som har hänt och förklara varför. Tyska använder Perfekt i tal och Präteritum i skrift, och i bisatser flyttas verbet till slutet. Den här lektionen samlar de tre sakerna eftersom de möts i varje längre mening.',
    goals: [
      'Bilda Perfekt med rätt hjälpverb och rätt particip.',
      'Använda Präteritum av vanliga verb och av sein, haben och modalverb.',
      'Bygga bisatser med verbet sist.',
      'Hantera separerbara verb och modalverb i presens och Perfekt.',
    ],
    explain: [
      'Perfekt bildas med haben eller sein i presens och Partizip II i slutet av satsen: Ich habe Pizza gegessen, Ich bin nach Berlin gefahren. De flesta verb tar haben. sein används med verb som uttrycker rörelse från en plats till en annan eller en förändring av tillstånd: gehen, fahren, kommen, fliegen, aufstehen, werden, sterben.',
      'Präteritum är den skriftliga dåtiden. Regelbundna verb tar -te: wohnte, machte, lernte. Oregelbundna verb har egna former: ging, kam, sah, war, hatte. I tal används Präteritum framför allt med sein, haben och modalverben: Ich war müde, Ich hatte keine Zeit, Ich konnte nicht kommen.',
      'I bisatser flyttas det böjda verbet till sista plats: Ich bleibe zu Hause, weil ich müde bin. Det gäller efter weil, dass, wenn, obwohl, damit och alla andra subjunktioner. I huvudsatsen står verbet fortfarande på andra plats, så en bisats som inleder meningen räknas som ett led: Weil ich müde bin, bleibe ich zu Hause. Separerbara verb delas i presens och Präteritum men hålls ihop i Perfekt och i bisatser.',
    ],
    rules: [
      {
        title: 'Perfekt',
        text: 'haben eller sein i presens + Partizip II sist i satsen. Svaga verb: ge- + stam + -t (gemacht). Starka verb har egen participform (gegessen, gefahren). Verb med otrennbart prefix tar inget ge-: besucht, verstanden.',
        examples: [['Ich habe gegessen.', 'Jag har ätit.'], ['Wir sind gefahren.', 'Vi har åkt.'], ['Sie hat das Buch gelesen.', 'Hon har läst boken.']],
      },
      {
        title: 'Präteritum',
        text: 'Regelbundna verb: stam + -te + ändelse. Oregelbundna verb har egna stammar. Används i skriftlig berättelse och i tal med sein, haben och modalverb.',
        examples: [['Ich wohnte in Berlin.', 'Jag bodde i Berlin.'], ['Er war müde.', 'Han var trött.'], ['Wir konnten nicht kommen.', 'Vi kunde inte komma.']],
      },
      {
        title: 'Bisatser',
        text: 'Efter subjunktioner som weil, dass, wenn, obwohl och damit står det böjda verbet sist. Huvudsatsen behåller verbet på andra plats.',
        examples: [['Ich bleibe zu Hause, weil ich müde bin.', 'Jag stannar hemma eftersom jag är trött.'], ['Ich weiß, dass er kommt.', 'Jag vet att han kommer.'], ['Wenn es regnet, bleiben wir drinnen.', 'Om det regnar stannar vi inne.']],
      },
      {
        title: 'Separerbara verb och modalverb',
        text: 'Separerbara verb delas: aufstehen → Ich stehe um sieben auf. I Perfekt sätts prefixet ihop med participet: aufgestanden. Modalverb står på andra plats och infinitiven sist: Ich muss heute lernen.',
        examples: [['Ich stehe um sieben auf.', 'Jag stiger upp klockan sju.'], ['Ich bin um sieben aufgestanden.', 'Jag steg upp klockan sju.'], ['Ich muss heute lernen.', 'Jag måste studera i dag.']],
      },
    ],
    tables: [
      {
        title: 'Perfekt',
        head: ['Person', 'wohnen (haben)', 'fahren (sein)'],
        rows: [
          ['ich', 'habe gewohnt', 'bin gefahren'],
          ['du', 'hast gewohnt', 'bist gefahren'],
          ['er / sie / es', 'hat gewohnt', 'ist gefahren'],
          ['wir', 'haben gewohnt', 'sind gefahren'],
          ['ihr', 'habt gewohnt', 'seid gefahren'],
          ['sie / Sie', 'haben gewohnt', 'sind gefahren'],
        ],
        note: 'Partizip II står alltid sist i huvudsatsen: Ich habe in Berlin gewohnt.',
      },
      {
        title: 'Präteritum',
        head: ['Person', 'wohnen', 'sein', 'haben'],
        rows: [
          ['ich', 'wohnte', 'war', 'hatte'],
          ['du', 'wohntest', 'warst', 'hattest'],
          ['er / sie / es', 'wohnte', 'war', 'hatte'],
          ['wir', 'wohnten', 'waren', 'hatten'],
          ['ihr', 'wohntet', 'wart', 'hattet'],
          ['sie / Sie', 'wohnten', 'waren', 'hatten'],
        ],
        note: 'Oregelbundna verb har egna former: ging, kam, sah, sprach, aß.',
      },
      {
        title: 'Ordföljd i bisats',
        head: ['Typ', 'Exempel', 'Verbet står'],
        rows: [
          ['Huvudsats', 'Ich bleibe zu Hause.', 'på andra plats'],
          ['Bisats efter', '…, weil ich müde bin.', 'sist'],
          ['Bisats först', 'Weil ich müde bin, bleibe ich zu Hause.', 'sist i bisatsen, andra plats i huvudsatsen'],
          ['Perfekt i bisats', '…, weil ich müde gewesen bin.', 'hjälpverbet sist'],
        ],
        note: 'Två verb i bisatsen: participet först, sedan hjälpverbet sist.',
      },
    ],
    examples: [
      { target: 'Ich habe gestern Pizza gegessen.', sv: 'Jag åt pizza i går.', why: 'Perfekt med haben och Partizip II sist.', note: 'gegessen är oregelbunden particip av essen.' },
      { target: 'Wir sind nach Hamburg gefahren.', sv: 'Vi åkte till Hamburg.', why: 'fahren uttrycker rörelse och tar sein som hjälpverb.', note: 'Partizip II står sist: gefahren.' },
      { target: 'Als Kind wohnte ich in München.', sv: 'Som barn bodde jag i München.', why: 'Präteritum används i berättande skrift.', note: 'wohnte är regelbunden Präteritum.' },
      { target: 'Ich war letzte Woche krank.', sv: 'Jag var sjuk förra veckan.', why: 'sein i Präteritum används även i tal.', note: 'war, warst, war, waren …' },
      { target: 'Ich bleibe zu Hause, weil ich müde bin.', sv: 'Jag stannar hemma eftersom jag är trött.', why: 'Efter weil står det böjda verbet sist.', note: 'Huvudsatsen har verbet på andra plats.' },
      { target: 'Ich stehe jeden Tag um sieben Uhr auf.', sv: 'Jag stiger upp klockan sju varje dag.', why: 'aufstehen är separerbart: prefixet auf står sist.', note: 'I Perfekt: Ich bin um sieben aufgestanden.' },
      { target: 'Ich muss heute für die Prüfung lernen.', sv: 'Jag måste studera inför provet i dag.', why: 'Modalverb på andra plats och infinitiv sist.', note: 'muss, musst, muss, müssen …' },
      { target: 'Sie hat mir gesagt, dass sie kommt.', sv: 'Hon har sagt till mig att hon kommer.', why: 'dass-bisats med verbet sist, inbäddad i en Perfektmening.', note: 'kommt är presens i bisatsen eftersom framtiden uttrycks med presens.' },
    ],
    compare: {
      title: 'Perfekt eller Präteritum?',
      text: 'Båda uttrycker dåtid. Perfekt dominerar i talat språk, Präteritum i skriven berättelse och med sein, haben och modalverb. Betydelsen är i stort sett densamma.',
      rows: [
        ['Ich habe in Berlin gewohnt.', 'Jag har bott i Berlin.', 'Tal, vardagligt → Perfekt'],
        ['Ich wohnte in Berlin.', 'Jag bodde i Berlin.', 'Skrift, berättande → Präteritum'],
        ['Ich bin krank gewesen.', 'Jag har varit sjuk.', 'Möjligt i tal → Perfekt'],
        ['Ich war krank.', 'Jag var sjuk.', 'Vanligast → Präteritum'],
        ['Ich habe nicht kommen können.', 'Jag kunde inte komma.', 'Modalverb i Perfekt → infinitiv + hjälpverb'],
        ['Ich konnte nicht kommen.', 'Jag kunde inte komma.', 'Vanligast i tal → Präteritum'],
      ],
    },
    why: 'Tyskans ordföljd är byggd kring verbet: andraplatsen i huvudsatsen och sistaplatsen i bisatsen. Perfekt lägger dessutom participet sist, vilket gör att en mening kan ha två verb på olika platser. När du ser verbets plats som meningsbyggnadens skelett blir det lättare att inte tappa bort participet eller hjälpverbet.',
    mistakes: [
      { wrong: 'Ich habe nach Berlin gefahren.', right: 'Ich bin nach Berlin gefahren.', why: 'fahren uttrycker rörelse och tar sein som hjälpverb.' },
      { wrong: 'Weil ich bin müde, bleibe ich zu Hause.', right: 'Weil ich müde bin, bleibe ich zu Hause.', why: 'I bisatsen står det böjda verbet sist, inte på andra plats.' },
      { wrong: 'Ich aufstehe um sieben.', right: 'Ich stehe um sieben auf.', why: 'Separerbara verb delas i presens: prefixet står sist.' },
      { wrong: 'Ich habe gegessen Pizza.', right: 'Ich habe Pizza gegessen.', why: 'Partizip II står sist i huvudsatsen.' },
    ],
    exceptions: [
      'Verb med otrennbart prefix (be-, ver-, er-, ent-, ge-) tar inget ge- i particip: besucht, verstanden, erzählt.',
      'Verb på -ieren tar inget ge-: studiert, telefoniert, trainiert.',
      'Några verb kan ta både haben och sein med olika betydelse: Ich habe gefahren (jag har kört) och Ich bin gefahren (jag har åkt).',
    ],
    vocab: [
      ['gestern', 'i går'], ['heute', 'i dag'], ['morgen', 'i morgon'], ['letzte Woche', 'förra veckan'],
      ['letztes Jahr', 'förra året'], ['schon', 'redan'], ['noch nicht', 'ännu inte'],
      ['zuerst', 'först'], ['dann', 'sedan'], ['danach', 'därefter'],
      ['weil', 'eftersom'], ['obwohl', 'fastän'], ['dass', 'att'], ['deshalb', 'därför'],
    ],
    dialogue: {
      title: 'Vad gjorde du i helgen?',
      lines: [
        ['Mia', 'Was hast du am Wochenende gemacht?', 'Vad gjorde du i helgen?'],
        ['Ben', 'Am Samstag bin ich ins Kino gegangen.', 'I lördags gick jag på bio.'],
        ['Mia', 'Welchen Film habt ihr gesehen?', 'Vilken film såg ni?'],
        ['Ben', 'Einen deutschen Film. Während ich geschaut habe, habe ich an Berlin gedacht.', 'En tysk film. Medan jag tittade tänkte jag på Berlin.'],
        ['Mia', 'Und am Sonntag?', 'Och i söndags?'],
        ['Ben', 'Ich bin zu Hause geblieben, weil ich müde war.', 'Jag stannade hemma eftersom jag var trött.'],
      ],
      note: 'Berättelsen blandar Perfekt (bin gegangen, habe gedacht, bin geblieben) med Präteritum (war) och en bisats med verbet sist.',
    },
    practice: [
      { task: 'Berätta om tre saker du gjorde i går.', model: 'Gestern bin ich um sieben aufgestanden. Ich habe gefrühstückt und bin zur Schule gefahren.' },
      { task: 'Förklara varför du valde något.', model: 'Ich habe Deutsch gewählt, weil ich die Sprache interessant finde.' },
    ],
    summary: [
      'Perfekt = haben/sein + Partizip II, med participet sist.',
      'Präteritum används i skrift och med sein, haben och modalverb i tal.',
      'I bisatser står det böjda verbet sist.',
      'Separerbara verb delas i presens men hålls ihop i Perfekt: aufgestanden.',
    ],
    apply: [
      'Skriv en berättelse i sex meningar i Perfekt om en resa.',
      'Gör om fem huvudsatser till bisatser med weil eller dass.',
      'Skriv fem meningar med separerbara verb i presens och Perfekt.',
    ],
  }),

  lesson('grammatik', 'fordj1', {
    slug: 'fordjupning',
    title: 'Avancerad grammatik: Konjunktiv II, passiv och adjektivböjning',
    description: 'Konjunktiv II för hypoteser och artighet, passiv för att flytta fokus, adjektivets ändelser och prepositioner med kasus.',
    intro: 'På fördjupningsnivån handlar grammatiken om att styra fokus och ton. Konjunktiv II gör meningarna hypotetiska eller artiga, passiv flyttar fokus från den som handlar till det som händer, och adjektivböjningen gör att informationen sitter i samma fras. Här krävs precision, inte bara igenkänning.',
    goals: [
      'Bilda Konjunktiv II och använda det i hypotetiska och artiga yttranden.',
      'Bygga passiv i presens, Präteritum och med modalverb.',
      'Böja adjektiv efter bestämd, obestämd och ingen artikel.',
      'Välja rätt kasus efter vanliga prepositioner.',
    ],
    explain: [
      'Konjunktiv II används om det som inte är verkligt: hypoteser, önskningar och artiga förfrågningar. De vanligaste formerna är hätte, wäre, könnte, müsste, sollte och würde + infinitiv. Irreala villkorssatser har Konjunktiv II i båda leden: Wenn ich Zeit hätte, würde ich mehr lesen. I artigt tal ersätter Konjunktiv II ofta presens: Könnten Sie mir helfen?',
      'Passiv bildas med werden och Partizip II: Das Buch wird gelesen. I Präteritum: Das Buch wurde gelesen. Med modalverb: Das Buch muss gelesen werden. Passiv används när handlingen eller resultatet är viktigare än den som utför den, eller när utföraren är okänd. Vill man nämna utföraren används von + dativ.',
      'Adjektivets ändelse beror på genus, kasus, numerus och vilken artikel som står framför. Efter bestämd artikel tar adjektivet -e eller -en: das schöne Haus, den schönen Garten. Efter obestämd artikel tar det -es, -e eller -en: ein schönes Haus, eine schöne Stadt. Utan artikel tar det bestämd artikelns ändelser: schönes Haus. Prepositionerna styr kasus: mit, nach, bei, seit, von, zu och aus tar dativ; durch, für, gegen, ohne och um tar ackusativ; växelprepositionerna tar ackusativ vid rörelse och dativ vid position.',
    ],
    rules: [
      {
        title: 'Konjunktiv II',
        text: 'würde + infinitiv är den vanligaste formen. Vanliga egna former: hätte, wäre, könnte, müsste, sollte, dürfte. Används i hypotetiska villkor, artiga önskemål och försiktiga påståenden.',
        examples: [['Wenn ich Zeit hätte, würde ich mehr lesen.', 'Om jag hade tid skulle jag läsa mer.'], ['Ich hätte gern einen Kaffee.', 'Jag skulle vilja ha en kaffe.'], ['Könnten Sie das wiederholen?', 'Skulle ni kunna upprepa det?']],
      },
      {
        title: 'Passiv',
        text: 'werden + Partizip II. Presens: wird gelesen. Präteritum: wurde gelesen. Perfekt: ist gelesen worden. Med modalverb: muss gelesen werden. Utföraren anges med von + dativ.',
        examples: [['Das Buch wird gelesen.', 'Boken läses.'], ['Das Buch wurde von Kafka geschrieben.', 'Boken skrevs av Kafka.'], ['Die Aufgabe muss heute gemacht werden.', 'Uppgiften måste göras i dag.']],
      },
      {
        title: 'Adjektivböjning',
        text: 'Efter bestämd artikel: -e i nominativ singular och -en i de flesta andra former. Efter obestämd artikel: -es för maskulinum och neutrum nominativ, -e för femininum, -en i ackusativ maskulinum. Utan artikel: adjektivet tar artikelns ändelse.',
        examples: [['das schöne Haus', 'det vackra huset'], ['ein schönes Haus', 'ett vackert hus'], ['den alten Mann', 'den gamle mannen']],
      },
      {
        title: 'Prepositioner och kasus',
        text: 'Dativ: mit, nach, bei, seit, von, zu, aus. Ackusativ: durch, für, gegen, ohne, um. Växelprepositioner (in, auf, an, über, unter, vor, hinter, neben, zwischen) tar ackusativ vid rörelse och dativ vid position.',
        examples: [['mit dem Bus', 'med bussen'], ['für den Freund', 'för vännen'], ['in die Schule', 'till skolan (rörelse)']],
      },
    ],
    tables: [
      {
        title: 'Konjunktiv II',
        head: ['Verb', 'Form', 'Exempel'],
        rows: [
          ['sein', 'wäre', 'Ich wäre gern dabei.'],
          ['haben', 'hätte', 'Ich hätte Zeit.'],
          ['können', 'könnte', 'Wir könnten gehen.'],
          ['müssen', 'müsste', 'Du müsstest lernen.'],
          ['werden', 'würde', 'Ich würde mitkommen.'],
          ['gehen', 'ginge / würde gehen', 'Ich ginge gern.'],
        ],
        note: 'würde + infinitiv används när den egna Konjunktiv II-formen känns gammaldags eller otydlig.',
      },
      {
        title: 'Passiv',
        head: ['Tempus', 'Form', 'Exempel'],
        rows: [
          ['Presens', 'wird + Partizip II', 'Das Haus wird gebaut.'],
          ['Präteritum', 'wurde + Partizip II', 'Das Haus wurde gebaut.'],
          ['Perfekt', 'ist + Partizip II + worden', 'Das Haus ist gebaut worden.'],
          ['Modalverb', 'muss + Partizip II + werden', 'Das Haus muss gebaut werden.'],
        ],
        note: 'worden är particip av werden när werden är hjälpverb i passiv.',
      },
      {
        title: 'Adjektivändelser',
        head: ['Artikel', 'Maskulinum', 'Femininum', 'Neutrum'],
        rows: [
          ['Bestämd (nominativ)', 'der alte Mann', 'die alte Frau', 'das alte Haus'],
          ['Bestämd (ackusativ)', 'den alten Mann', 'die alte Frau', 'das alte Haus'],
          ['Obestämd (nominativ)', 'ein alter Mann', 'eine alte Frau', 'ein altes Haus'],
          ['Obestämd (ackusativ)', 'einen alten Mann', 'eine alte Frau', 'ein altes Haus'],
          ['Utan artikel', 'alter Mann', 'alte Frau', 'altes Haus'],
        ],
        note: 'Ändelsen visar genus och kasus när artikeln inte gör det.',
      },
    ],
    examples: [
      { target: 'Wenn ich mehr Zeit hätte, würde ich Spanisch lernen.', sv: 'Om jag hade mer tid skulle jag lära mig spanska.', why: 'Irreal villkorssats: hätte och würde i de två leden.', note: 'hätte är Konjunktiv II av haben.' },
      { target: 'Ich würde gern mitkommen, aber ich muss arbeiten.', sv: 'Jag skulle gärna följa med, men jag måste arbeta.', why: 'würde + infinitiv uttrycker en önskan som inte är uppfylld.', note: 'aber inleder en huvudsats med verbet på andra plats.' },
      { target: 'Die Entscheidung wurde gestern getroffen.', sv: 'Beslutet fattades i går.', why: 'Passiv i Präteritum: wurde + Partizip II. Utföraren är oviktig.', note: 'treffen → getroffen.' },
      { target: 'Das Problem muss sofort gelöst werden.', sv: 'Problemet måste lösas omedelbart.', why: 'Passiv med modalverb: modalverb + Partizip II + werden.', note: 'werden står sist som infinitiv.' },
      { target: 'Sie trägt eine rote Jacke.', sv: 'Hon har en röd jacka.', why: 'Efter eine (femininum ackusativ) tar adjektivet -e.', note: 'Jacke är femininum.' },
      { target: 'Wir wohnen in einem kleinen Haus.', sv: 'Vi bor i ett litet hus.', why: 'in anger position och tar dativ: einem kleinen Haus.', note: 'Dativ neutrum: einem.' },
      { target: 'Ich fahre mit dem Fahrrad zur Schule.', sv: 'Jag cyklar till skolan.', why: 'mit tar dativ; zu + dem dras ihop till zur.', note: 'Fahrrad är neutrum: dem Fahrrad.' },
      { target: 'Trotz des Regens gingen wir spazieren.', sv: 'Trots regnet gick vi på promenad.', why: 'trotz tar genitiv i formellt språk: des Regens.', note: 'I vardagligt tal förekommer trotz + dativ.' },
    ],
    compare: {
      title: 'Aktiv eller passiv?',
      text: 'Aktiv fokuserar på den som handlar. Passiv fokuserar på handlingen eller resultatet. Valet är stilistiskt och påverkar vad läsaren lägger märke till.',
      rows: [
        ['Der Lehrer erklärt die Regel.', 'Läraren förklarar regeln.', 'Aktiv: utföraren är viktig'],
        ['Die Regel wird erklärt.', 'Regeln förklaras.', 'Passiv: handlingen är viktig'],
        ['Man repariert das Fahrrad.', 'Man reparerar cykeln.', 'Man-passiv: allmän utförare'],
        ['Das Fahrrad wird repariert.', 'Cykeln repareras.', 'Passiv: fokus på cykeln'],
        ['Kafka schrieb den Roman.', 'Kafka skrev romanen.', 'Aktiv med känd utförare'],
        ['Der Roman wurde von Kafka geschrieben.', 'Romanen skrevs av Kafka.', 'Passiv med von + dativ'],
      ],
    },
    why: 'Konjunktiv II, passiv och adjektivböjning handlar alla om precision. Konjunktiv II visar att något inte är verkligt, passiv visar vad talaren vill lyfta fram och adjektivets ändelse visar genus och kasus utan en extra artikel. När formerna sitter kan du variera tonen utan att ändra innehållet.',
    mistakes: [
      { wrong: 'Wenn ich hätte Zeit, würde ich kommen.', right: 'Wenn ich Zeit hätte, würde ich kommen.', why: 'I bisatsen står det böjda verbet sist: hätte sist.' },
      { wrong: 'Ich gehe zu der Schule.', right: 'Ich gehe zur Schule.', why: 'zu + der dras ihop till zur. Den sammansatta formen är obligatorisk.' },
      { wrong: 'Das Buch ist von Kafka geschrieben.', right: 'Das Buch wurde von Kafka geschrieben.', why: 'Passiv i dåtid kräver wurde. ist geschrieben är en tillståndsform, inte en handling.' },
      { wrong: 'ein schöne Haus', right: 'ein schönes Haus', why: 'Efter ein med neutrum nominativ tar adjektivet -es.' },
    ],
    exceptions: [
      'Några starka verb har egna Konjunktiv II-former som används: käme, ginge, wüsste, bräuchte.',
      'Zustandspassiv med sein beskriver resultatet, inte handlingen: Die Tür ist geschlossen (dörren är stängd).',
      'Växelprepositionerna kan ta båda kasus: Ich gehe in die Schule (rörelse) och Ich bin in der Schule (position).',
    ],
    vocab: [
      ['die Entscheidung', 'beslutet'], ['die Voraussetzung', 'förutsättningen'], ['der Vorteil', 'fördelen'],
      ['der Nachteil', 'nackdelen'], ['die Folge', 'konsekvensen'], ['der Grund', 'anledningen'],
      ['allerdings', 'visserligen'], ['dennoch', 'ändå'], ['infolgedessen', 'till följd av detta'],
      ['im Gegenteil', 'tvärtom'], ['zum Beispiel', 'till exempel'], ['im Allgemeinen', 'i allmänhet'],
    ],
    dialogue: {
      title: 'Ett samtal om att flytta utomlands',
      lines: [
        ['Lea', 'Wenn du überall leben könntest, wo würdest du wählen?', 'Om du kunde bo var som helst, var skulle du välja?'],
        ['Tom', 'Ich würde Spanien wählen, obwohl mir meine Familie fehlen würde.', 'Jag skulle välja Spanien, fastän jag skulle sakna min familj.'],
        ['Lea', 'Du müsstest aber vorher an die Arbeit denken.', 'Du måste dock tänka på jobbet först.'],
        ['Tom', 'Natürlich. Meine Eltern sagen, dass es eine gute Idee ist.', 'Naturligtvis. Mina föräldrar säger att det är en bra idé.'],
        ['Lea', 'Und was würdest du tun, wenn du keine Arbeit finden würdest?', 'Och vad skulle du göra om du inte hittade något jobb?'],
        ['Tom', 'Ich würde etwas anderes suchen. Ich glaube nicht, dass es unmöglich ist.', 'Jag skulle söka något annat. Jag tror inte att det är omöjligt.'],
      ],
      note: 'Dialogen blandar Konjunktiv II (würdest, würde, müsstest), bisatsordföljd (dass es … ist) och en irreal villkorssats.',
    },
    practice: [
      { task: 'Skriv tre hypotetiska villkorssatser om din framtid.', model: 'Wenn ich in Spanien leben würde, würde ich jeden Tag Spanisch sprechen. Wenn ich mehr Zeit hätte, würde ich reisen.' },
      { task: 'Gör om fem aktiva meningar till passiv.', model: 'Der Lehrer erklärt die Regel. → Die Regel wird erklärt.' },
    ],
    summary: [
      'Konjunktiv II används för hypoteser, önskningar och artighet: hätte, wäre, würde.',
      'Passiv = werden + Partizip II, med utföraren efter von + dativ.',
      'Adjektivets ändelse beror på artikel, genus, kasus och numerus.',
      'Prepositionerna styr kasus: dativ, ackusativ eller växel beroende på betydelse.',
    ],
    apply: [
      'Skriv ett artigt brev med minst tre Konjunktiv II-former.',
      'Skriv en kort nyhetstext med passiv och en bisats.',
      'Beskriv ditt rum med adjektiv i olika kasus och motivera ändelserna.',
    ],
  }),
];
