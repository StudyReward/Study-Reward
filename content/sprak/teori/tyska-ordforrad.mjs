// Tyska – ordförråd, tre progressionssteg.
// Orden lärs i fraser, med tabeller över ord Familjer, synonymer och falska
// vänner. Sammansatta ord och genus är centrala i tyskan.

import { lesson } from './helpers.mjs';

export const tyskaOrdforrad = [
  lesson('ordforrad', 'nyb1', {
    slug: 'vardag',
    title: 'Vardagens ord: familj, skola, siffror och tid',
    description: 'Familj, skola, siffror, veckodagar, mat och klockan – orden du behöver varje dag, inlärda i hela fraser.',
    intro: 'Tyska är rikt på sammansatta ord: skolväska heter Schultasche, och ordet består av Schule + Tasche. Om du lär dig byggstenarna kan du förstå många ord du aldrig sett. I den här lektionen lär du vardagsorden tillsammans med genus och vanliga fraser, eftersom genus är en del av ordet.',
    goals: [
      'Presentera din familj med rätt artikel och possessivt pronomen.',
      'Använda siffror, klockan och veckodagar i vardagliga meningar.',
      'Känna igen vanliga sammansatta ord och deras genus.',
      'Undvika de vanligaste falska vännerna i vardagsspråk.',
    ],
    explain: [
      'Familjeord lärs med artikel: der Vater, die Mutter, der Bruder, die Schwester. Plural är ofta oregelbunden: die Väter, die Mütter, die Brüder. Possessiva pronomen böjs efter genus och kasus: mein Vater, meine Mutter, mein Buch. I ackusativ blir maskulinum meinen: Ich sehe meinen Bruder.',
      'Siffror och klockan hänger ihop med vardagen. Klockan frågas med Wie viel Uhr ist es? eller Wie spät ist es? Svaret är Es ist acht Uhr eller Es ist halb neun (halv nio, alltså 8.30 – tyskan räknar mot nästa timme). Tidsangivelse för en händelse: um acht Uhr, am Montag, im Januar.',
      'Sammansatta ord tar genus från sista ledet: die Schule + die Tasche = die Schultasche; das Haus + die Aufgabe = die Hausaufgabe. Det gör att du kan gissa genus om du känner igen det sista ordet. Matord och skolord lärs bäst i fraser: Ich esse gern Brot, Ich habe Deutsch in der Schule.',
    ],
    rules: [
      {
        title: 'Familj och possessiva pronomen',
        text: 'mein/meine (min), dein/deine (din), sein/seine (hans), ihr/ihre (hennes), unser/unsere (vår). De kongruerar med substantivets genus och kasus, inte med ägaren.',
        examples: [['mein Bruder', 'min bror'], ['meine Schwester', 'min syster'], ['meine Eltern', 'mina föräldrar'], ['Ich sehe meinen Vater.', 'Jag ser min pappa.']],
      },
      {
        title: 'Siffror och ålder',
        text: '1–10: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn. 11–19: elf, zwölf, dreizehn … 20: zwanzig. Ålder uttrycks med sein + Jahre alt: Ich bin dreizehn Jahre alt.',
        examples: [['Ich bin zwölf Jahre alt.', 'Jag är tolv år.'], ['Wir sind zwanzig Schüler.', 'Vi är tjugo elever.'], ['Sie hat zwei Brüder.', 'Hon har två bröder.']],
      },
      {
        title: 'Klockan och tiden',
        text: 'Es ist acht Uhr. Es ist halb neun = 8.30. Es ist Viertel nach acht = 8.15. Es ist Viertel vor neun = 8.45. Händelser: um acht Uhr, am Montag, im Januar.',
        examples: [['Es ist halb acht.', 'Klockan är halv åtta.'], ['Der Unterricht beginnt um acht Uhr.', 'Lektionen börjar klockan åtta.'], ['Am Montag habe ich Sport.', 'På måndag har jag idrott.']],
      },
      {
        title: 'Sammansatta ord',
        text: 'Tyska bildar nya ord genom att sätta ihop befintliga. Genus bestäms av sista ledet. Det gör att du kan förstå och gissa genus för ord du inte har lärt in.',
        examples: [['die Schultasche', 'skolväskan (Schule + Tasche)'], ['die Hausaufgabe', 'läxan (Haus + Aufgabe)'], ['der Schreibtisch', 'skrivbordet (schreiben + Tisch)']],
      },
    ],
    tables: [
      {
        title: 'Familjen',
        head: ['Tyska', 'Svenska', 'Plural'],
        rows: [
          ['der Vater', 'pappan', 'die Väter'],
          ['die Mutter', 'mamman', 'die Mütter'],
          ['der Bruder', 'brodern', 'die Brüder'],
          ['die Schwester', 'systern', 'die Schwestern'],
          ['die Großeltern', 'mor- och farföräldrar', 'die Großeltern'],
          ['das Kind', 'barnet', 'die Kinder'],
        ],
        note: 'Eltern och Großeltern används bara i plural. Ein Elternteil betyder en förälder.',
      },
      {
        title: 'Veckodagar och månader',
        head: ['Tyska', 'Svenska'],
        rows: [
          ['Montag', 'måndag'], ['Dienstag', 'tisdag'], ['Mittwoch', 'onsdag'],
          ['Donnerstag', 'torsdag'], ['Freitag', 'fredag'], ['Samstag', 'lördag'], ['Sonntag', 'söndag'],
        ],
        note: 'Veckodagarna skrivs med stor bokstav. Månader: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.',
      },
      {
        title: 'Siffror',
        head: ['Tal', 'Tyska', 'Tal', 'Tyska'],
        rows: [
          ['1', 'eins', '11', 'elf'],
          ['3', 'drei', '13', 'dreizehn'],
          ['5', 'fünf', '15', 'fünfzehn'],
          ['7', 'sieben', '16', 'sechzehn'],
          ['9', 'neun', '20', 'zwanzig'],
        ],
        note: '21 heter einundzwanzig – ental före tiotal, med und emellan.',
      },
    ],
    examples: [
      { target: 'Meine Familie ist klein.', sv: 'Min familj är liten.', why: 'meine kongruerar med die Familie.', note: 'Familie är femininum.' },
      { target: 'Ich habe zwei Brüder und eine Schwester.', sv: 'Jag har två bröder och en syster.', why: 'eine är femininum ackusativ av ein.', note: 'Schwester är direkt objekt.' },
      { target: 'Ich gehe um acht Uhr in die Schule.', sv: 'Jag går till skolan klockan åtta.', why: 'um + klockslag anger tidpunkten.', note: 'in die Schule anger rörelse, därför ackusativ.' },
      { target: 'Am Montag habe ich Deutsch.', sv: 'På måndag har jag tyska.', why: 'am + veckodag anger tidpunkt, och verbet står på andra plats.', note: 'Am Montag räknas som ett led.' },
      { target: 'Es ist halb neun.', sv: 'Klockan är halv nio (8.30).', why: 'Tyskan räknar halvtimmen mot nästa timme.', note: 'halb neun = 8.30, inte 9.30.' },
      { target: 'Die Schultasche ist neu.', sv: 'Skolväskan är ny.', why: 'Sammansättningen tar genus från Tasche, alltså die.', note: 'Schule + Tasche = Schultasche.' },
      { target: 'Ich esse gern Brot mit Käse.', sv: 'Jag äter gärna bröd med ost.', why: 'gern placeras efter verbet och uttrycker att man gör något med nöje.', note: 'mit tar dativ: mit dem Käse, men här står Käse utan artikel.' },
      { target: 'Meine Eltern wohnen in Schweden.', sv: 'Mina föräldrar bor i Sverige.', why: 'Eltern är plural, därför meine.', note: 'Länder utan artikel: in Schweden.' },
    ],
    compare: {
      title: 'Uhr eller Stunde?',
      text: 'Uhr används om klockslag och om klockan som föremål. Stunde betyder timme som varaktighet. På svenska används ”klockan” och ”timme” på samma sätt.',
      rows: [
        ['Es ist drei Uhr.', 'Klockan är tre.', 'Klockslag → Uhr'],
        ['Der Kurs dauert zwei Stunden.', 'Kursen varar två timmar.', 'Varaktighet → Stunde'],
        ['Ich habe eine Uhr.', 'Jag har en klocka.', 'Föremålet → die Uhr'],
        ['Ich warte eine Stunde.', 'Jag väntar en timme.', 'Tidslängd → Stunde'],
      ],
    },
    why: 'Tyska ord är byggda av byggstenar. Genus kommer från sista ledet i sammansättningen, och många ord kan förstås om du känner igen delarna. När du lär ord med artikel och i fraser slipper du gissa genus i varje mening.',
    mistakes: [
      { wrong: 'Mein Mutter ist Lehrerin.', right: 'Meine Mutter ist Lehrerin.', why: 'Mutter är femininum, därför meine.' },
      { wrong: 'Es ist halb neun (när klockan är 9.30).', right: 'Es ist halb zehn.', why: 'Tyskan räknar halvtimmen mot nästa timme: halb zehn = 9.30.' },
      { wrong: 'Ich bin ein Student.', right: 'Ich bin Student.', why: 'Yrke och roll anges utan artikel på tyska.' },
      { wrong: 'Ich habe eine Bruder.', right: 'Ich habe einen Bruder.', why: 'Bruder är maskulinum och direkt objekt, därför einen i ackusativ.' },
    ],
    exceptions: [
      'das Mädchen är neutrum trots att det betyder flicka, eftersom suffixet -chen gör ordet neutrum.',
      'Die Eltern och die Großeltern finns bara i plural.',
      'Några vanliga ord har oregelbunden plural: das Kind → die Kinder, das Buch → die Bücher, der Mann → die Männer.',
    ],
    vocab: [
      ['die Familie', 'familjen'], ['der Vater', 'pappan'], ['die Mutter', 'mamman'],
      ['der Bruder', 'brodern'], ['die Schwester', 'systern'], ['die Eltern', 'föräldrarna'],
      ['die Schule', 'skolan'], ['die Hausaufgabe', 'läxan'], ['der Unterricht', 'undervisningen'],
      ['das Frühstück', 'frukosten'], ['das Brot', 'brödet'], ['die Uhr', 'klockan'],
      ['heute', 'i dag'], ['morgen', 'i morgon'],
    ],
    dialogue: {
      title: 'På caféet före skolan',
      lines: [
        ['Kellner', 'Guten Morgen. Was möchten Sie?', 'God morgon. Vad skulle ni vilja ha?'],
        ['Lena', 'Ein Brot mit Käse und einen Tee, bitte.', 'Ett bröd med ost och en te, tack.'],
        ['Kellner', 'Sonst noch etwas?', 'Något mer?'],
        ['Lena', 'Nein, danke. Was kostet das?', 'Nej, tack. Vad kostar det?'],
        ['Kellner', 'Drei Euro fünfzig.', 'Tre euro femtio.'],
        ['Lena', 'Hier bitte. Danke!', 'Varsågod. Tack!'],
      ],
      note: 'Was möchten Sie? är artig form av ”vad vill ni ha?”. Sonst noch etwas? betyder ”något mer?”.',
    },
    practice: [
      { task: 'Presentera din familj i fyra meningar.', model: 'Meine Familie ist klein. Ich habe einen Bruder und eine Schwester. Meine Eltern heißen Anna und Lars.' },
      { task: 'Berätta om en vanlig skoldag med klockslag.', model: 'Ich stehe um sieben Uhr auf. Um acht Uhr gehe ich in die Schule und um zwölf Uhr esse ich.' },
    ],
    summary: [
      'Familjeord lärs med artikel, och possessivet kongruerar med substantivet.',
      'Klockan: Es ist halb neun = 8.30, eftersom tyskan räknar mot nästa timme.',
      'Sammansatta ord tar genus från sista ledet.',
      'Yrke anges utan artikel: Ich bin Student.',
    ],
    apply: [
      'Skriv en veckoplanering med fem aktiviteter, dagar och klockslag.',
      'Beskriv din familj med minst sex familjeord och rätt possessiv.',
      'Skriv en cafébeställning på fyra repliker och öva den högt.',
    ],
  }),

  lesson('ordforrad', 'forts1', {
    slug: 'teman',
    title: 'Teman för vardagen: resor, restaurang, hälsa och shopping',
    description: 'Fraser för att resa, beställa mat, beskriva symtom och handla – med separerbara verb, artiga former och typiska kollokationer.',
    intro: 'I servicesituationer räcker det inte att kunna enstaka ord. Du behöver veta hur man köper en biljett, byter tåg, beställer mat, förklarar var det gör ont och frågar efter en annan storlek. Den här lektionen samlar fyra teman som du möter på resa och i vardagen.',
    goals: [
      'Köpa biljetter och fråga om avgångar och spår.',
      'Beställa mat och betala på restaurang.',
      'Beskriva symtom med mir tut … weh och Schmerzen.',
      'Handla kläder och fråga efter storlek och pris.',
    ],
    explain: [
      'Reseord hänger ihop med separerbara verb: einsteigen (stiga på), aussteigen (stiga av), umsteigen (byta). I presens delas verbet: Ich steige in den Zug ein. Frågan Nach welchem Gleis? eller Auf welchem Gleis? är användbar, och die Fahrkarte betyder biljett medan der Bahnsteig betyder plattform.',
      'På restaurang används bestellen (beställa) och fragen (fråga). Artiga former är Ich möchte … och Ich hätte gern … Notan heter die Rechnung, och man ber om den med Die Rechnung, bitte. Bezahlen (betala) och zahlen används nästan synonymt, men bezahlen tar ofta ett objekt: Ich bezahle die Rechnung.',
      'Hälsa uttrycks med mir tut … weh: Mir tut der Kopf weh, eller med Schmerzen: Ich habe Kopfschmerzen. Verbformen kongruerar med kroppsdelen: Mir tun die Füße weh. I affären behöver du die Größe (storlek), anprobieren (prova) och passt (passar): Passt die Jacke?',
    ],
    rules: [
      {
        title: 'Resor och transport',
        text: 'einsteigen, aussteigen och umsteigen är separerbara. Fragen: Wann fährt der Zug? Von welchem Gleis? Die Fahrkarte = biljetten, der Bahnsteig = plattformen.',
        examples: [['Ich steige in den Zug ein.', 'Jag stiger på tåget.'], ['Wann fährt der nächste Zug?', 'När går nästa tåg?'], ['Wir steigen in Frankfurt um.', 'Vi byter i Frankfurt.']],
      },
      {
        title: 'Restaurang och beställning',
        text: 'Bestellen = beställa, fragen = fråga. Artigt: Ich möchte …, Ich hätte gern … Die Rechnung, bitte. bezahlen = betala.',
        examples: [['Ich möchte eine Suppe, bitte.', 'Jag skulle vilja ha en soppa, tack.'], ['Ich hätte gern ein Wasser.', 'Jag skulle gärna vilja ha ett vatten.'], ['Die Rechnung, bitte.', 'Notan, tack.']],
      },
      {
        title: 'Hälsa och symtom',
        text: 'Mir tut der Kopf weh. Ich habe Kopfschmerzen. Frage: Was fehlt Ihnen? Antwort: Ich fühle mich nicht gut, Ich habe Fieber.',
        examples: [['Mir tut der Hals weh.', 'Jag har ont i halsen.'], ['Mir tun die Füße weh.', 'Jag har ont i fötterna.'], ['Ich habe seit gestern Fieber.', 'Jag har haft feber sedan i går.']],
      },
      {
        title: 'Shopping och kläder',
        text: 'die Größe = storleken, anprobieren = prova, passen = passa, kosten = kosta. Frage: Haben Sie das in einer größeren Größe?',
        examples: [['Haben Sie das in einer größeren Größe?', 'Har ni det i en större storlek?'], ['Kann ich das anprobieren?', 'Kan jag prova det?'], ['Das kostet zwanzig Euro.', 'Det kostar tjugo euro.']],
      },
    ],
    tables: [
      {
        title: 'Transport och resa',
        head: ['Tyska', 'Svenska', 'Fras'],
        rows: [
          ['die Fahrkarte', 'biljetten', 'eine Fahrkarte nach Berlin'],
          ['der Zug', 'tåget', 'mit dem Zug fahren'],
          ['das Gleis', 'spåret', 'auf Gleis drei'],
          ['der Bahnsteig', 'plattformen', 'am Bahnsteig warten'],
          ['die Abfahrt', 'avgången', 'die Abfahrt um acht'],
          ['die Ankunft', 'ankomsten', 'die Ankunft in Hamburg'],
        ],
        note: 'einsteigen, aussteigen och umsteigen är separerbara verb: Ich steige … ein.',
      },
      {
        title: 'Restaurangfraser',
        head: ['Tyska', 'Svenska'],
        rows: [
          ['Einen Tisch für zwei, bitte.', 'Ett bord för två, tack.'],
          ['Was empfehlen Sie?', 'Vad rekommenderar ni?'],
          ['Ich möchte …', 'Jag skulle vilja ha …'],
          ['Ich bin allergisch gegen …', 'Jag är allergisk mot …'],
          ['Die Rechnung, bitte.', 'Notan, tack.'],
        ],
        note: 'Ich hätte gern är artigare än Ich will och passar i servicesituationer.',
      },
      {
        title: 'Kroppen och symtom',
        head: ['Kroppsdel', 'Fras', 'Svenska'],
        rows: [
          ['der Kopf', 'Mir tut der Kopf weh.', 'Jag har ont i huvudet.'],
          ['der Hals', 'Mir tut der Hals weh.', 'Jag har ont i halsen.'],
          ['der Bauch', 'Mir tut der Bauch weh.', 'Jag har ont i magen.'],
          ['die Füße', 'Mir tun die Füße weh.', 'Jag har ont i fötterna.'],
        ],
        note: 'tut i singular, tun i plural. Personen står i dativ: mir, dir, ihm, ihr.',
      },
    ],
    examples: [
      { target: 'Ich möchte eine Fahrkarte nach München.', sv: 'Jag skulle vilja ha en biljett till München.', why: 'möchte är artig form av wollen och står på andra plats.', note: 'nach används framför städer.' },
      { target: 'Wann fährt der nächste Zug nach Berlin?', sv: 'När går nästa tåg till Berlin?', why: 'fahren används om tåg och avgångar.', note: 'nächste böjs som adjektiv efter der.' },
      { target: 'Wir steigen in Köln um.', sv: 'Vi byter tåg i Köln.', why: 'umsteigen är separerbart: prefixet um står sist.', note: 'in + stad anger platsen för bytet.' },
      { target: 'Ich hätte gern eine Suppe und ein Wasser.', sv: 'Jag skulle gärna vilja ha en soppa och ett vatten.', why: 'hätte gern är en artig beställning.', note: 'ein Wasser är kort för ein Glas Wasser.' },
      { target: 'Mir tut der Hals weh.', sv: 'Jag har ont i halsen.', why: 'weh tun konstrueras med dativperson och nominativ kroppsdel.', note: 'der Hals är subjekt i satsen.' },
      { target: 'Mir tun die Füße weh, weil ich viel gelaufen bin.', sv: 'Jag har ont i fötterna eftersom jag har gått mycket.', why: 'tun i plural och bisats med verbet sist.', note: 'gelaufen är particip av laufen.' },
      { target: 'Kann ich die Jacke anprobieren?', sv: 'Kan jag prova jackan?', why: 'anprobieren är separerbart men står som infinitiv efter modalverb.', note: 'Efter modalverb hålls prefixet ihop.' },
      { target: 'Die Schuhe kosten achtzig Euro.', sv: 'Skorna kostar åttio euro.', why: 'kosten böjs efter subjektet: die Schuhe kosten.', note: 'Euro har samma form i plural.' },
    ],
    compare: {
      title: 'kaufen eller einkaufen?',
      text: 'kaufen betyder köpa något specifikt. einkaufen betyder handla, ofta som aktivitet, och används utan direkt objekt eller med einkaufen gehen.',
      rows: [
        ['Ich kaufe ein Brot.', 'Jag köper ett bröd.', 'Specifikt föremål → kaufen'],
        ['Ich gehe einkaufen.', 'Jag går och handlar.', 'Aktivitet → einkaufen'],
        ['Wir kaufen ein Auto.', 'Vi köper en bil.', 'Stort köp → kaufen'],
        ['Sie kauft im Supermarkt ein.', 'Hon handlar i mataffären.', 'Inköp av varor → einkaufen'],
      ],
    },
    why: 'I servicesituationer är frasen viktigare än det enskilda ordet. Separerbara verb, artiga modalformer och fasta uttryck som Mir tut … weh gör att du kan hantera situationen även när du inte kan alla ord. Lär dem som hela mönster och byt ut det som varierar.',
    mistakes: [
      { wrong: 'Ich steige ein den Zug.', right: 'Ich steige in den Zug ein.', why: 'einsteigen kräver prepositionen in + ackusativ, och prefixet står sist.' },
      { wrong: 'Ich habe Schmerzen im Kopf.', right: 'Ich habe Kopfschmerzen.', why: 'Kopfschmerzen är det idiomatiska uttrycket. Schmerzen im Kopf låter som en direkt översättning.' },
      { wrong: 'Ich will eine Suppe.', right: 'Ich möchte eine Suppe.', why: 'wollen låter krävande. möchte är den artiga formen i restaurangsammanhang.' },
      { wrong: 'Das Hemd passt mir nicht gut, ich brauche eine größere Größe.', right: 'Das Hemd passt mir nicht, ich brauche eine größere Größe.', why: 'passt mir nicht räcker. nicht gut betyder att det sitter dåligt men inte att storleken är fel.' },
    ],
    exceptions: [
      'anprobieren är separerbart i presens (ich probiere an) men hålls ihop efter modalverb (ich kann anprobieren).',
      'Några verb tar dativ: helfen, danken, gefallen. Mir gefällt die Jacke.',
      'Bei Rot und Grün betyder ”vid rött och grönt” men är också namnet på en tysk tv-serie – sammanhanget avgör.',
    ],
    vocab: [
      ['die Fahrkarte', 'biljetten'], ['der Bahnsteig', 'plattformen'], ['das Gleis', 'spåret'],
      ['umsteigen', 'byta'], ['die Rechnung', 'notan'], ['der Kellner', 'servitören'],
      ['die Größe', 'storleken'], ['anprobieren', 'prova'], ['die Apotheke', 'apoteket'],
      ['das Rezept', 'receptet'], ['die Schmerzen', 'smärtorna'], ['das Geschäft', 'affären'],
    ],
    dialogue: {
      title: 'På restaurang',
      lines: [
        ['Kellner', 'Guten Tag. Haben Sie reserviert?', 'God dag. Har ni bokat?'],
        ['Jonas', 'Nein, einen Tisch für zwei, bitte.', 'Nej, ett bord för två, tack.'],
        ['Kellner', 'Gerne. Was möchten Sie?', 'Gärna. Vad skulle ni vilja ha?'],
        ['Jonas', 'Ich hätte gern die Suppe und das Hähnchen.', 'Jag skulle gärna vilja ha soppan och kycklingen.'],
        ['Kellner', 'Sonst noch etwas?', 'Något mer?'],
        ['Jonas', 'Nein, danke. Die Rechnung, bitte.', 'Nej, tack. Notan, tack.'],
      ],
      note: 'Haben Sie reserviert? är perfekt av reservieren. Gerne används som artigt ”gärna”.',
    },
    practice: [
      { task: 'Köp en biljett och fråga efter avgång och spår.', model: 'Ich möchte eine Fahrkarte nach Hamburg. Wann fährt der Zug und von welchem Gleis?' },
      { task: 'Förklara för en läkare var det gör ont och hur länge.', model: 'Mir tut der Hals weh und ich habe seit gestern Fieber.' },
    ],
    summary: [
      'Reseord hänger ihop med separerbara verb: einsteigen, aussteigen, umsteigen.',
      'Ich möchte och Ich hätte gern är de artiga beställningsformerna.',
      'Symtom: Mir tut der Kopf weh eller Ich habe Kopfschmerzen.',
      'I affären: die Größe, anprobieren, passen.',
    ],
    apply: [
      'Skriv en restaurangdialog på sex repliker med beställning och notan.',
      'Skriv ett meddelande där du bokar ett hotellrum för två nätter.',
      'Beskriv tre symtom och vad du skulle säga på apoteket.',
    ],
  }),

  lesson('ordforrad', 'fordj1', {
    slug: 'nyanser',
    title: 'Nyanserat ordförråd: samhälle, medier, miljö och arbetsliv',
    description: 'Ord för samhälle, medier, miljö och arbete – plus synonymer, kollokationer, sammansättningar och idiom som gör språket precist.',
    intro: 'På fördjupningsnivån handlar ordförrådet om att välja rätt ord i rätt sammanhang. Tyskan har många närliggande ord med olika stilnivå, och sammansättningar kan göra meningar mycket kompakta. Här bygger du ett språk för samhällsfrågor, medier och arbetsliv.',
    goals: [
      'Använda centrala ord för samhälle, medier, miljö och arbetsliv.',
      'Skilja mellan synonymer med olika stilnivå.',
      'Använda fasta förbindelser som eine Entscheidung treffen.',
      'Förstå och använda vanliga tyska idiom.',
    ],
    explain: [
      'Tyska bildar samhällsord genom sammansättning: die Umwelt + der Schutz = der Umweltschutz. Genus bestäms av sista ledet, så der Umweltschutz är maskulinum. Substantiv kan också bildas av verb: entscheiden → die Entscheidung. När du känner igen mönstret kan du läsa täta nyhetstexter utan att fastna.',
      'Synonymer skiljer sig i stil. sagen är neutralt, erklären förklarar, betonen betonar och behaupten påstår något som inte är bevisat. I nyhetstexter är erklären, betonen och behaupten vanligare än sagen. Välj ord efter vilken hållning texten uttrycker.',
      'Kollokationer är fasta förbindelser: eine Entscheidung treffen, eine Frage stellen, einen Fehler machen, Aufmerksamkeit schenken, Verantwortung übernehmen. Idiom som die Nase voll haben (ha fått nog) och jemandem die Daumen drücken (hålla tummarna för någon) gör språket levande, men de passar bäst i tal och informell text.',
    ],
    rules: [
      {
        title: 'Sammansättning och ordbildning',
        text: 'Sista ledet bestämmer genus. Verb blir substantiv med -ung: entscheiden → die Entscheidung. Adjektiv blir substantiv med -heit eller -keit: frei → die Freiheit, möglich → die Möglichkeit.',
        examples: [['der Umweltschutz', 'miljöskyddet'], ['die Entscheidung', 'beslutet'], ['die Möglichkeit', 'möjligheten'], ['die Verantwortung', 'ansvaret']],
      },
      {
        title: 'Synonymer med stilnivå',
        text: 'sagen är neutralt, erklären förklarar, betonen understryker, behaupten påstår. I formell text väljs ofta de senare.',
        examples: [['Er erklärte, dass …', 'Han förklarade att …'], ['Sie betonte die Bedeutung.', 'Hon betonade betydelsen.'], ['Er behauptete, es sei wahr.', 'Han påstod att det var sant.']],
      },
      {
        title: 'Kollokationer',
        text: 'Vissa verb hör ihop med vissa substantiv: eine Entscheidung treffen, eine Frage stellen, einen Fehler machen, Verantwortung übernehmen, Aufmerksamkeit schenken.',
        examples: [['eine Entscheidung treffen', 'fatta ett beslut'], ['eine Frage stellen', 'ställa en fråga'], ['Verantwortung übernehmen', 'ta ansvar']],
      },
      {
        title: 'Idiom',
        text: 'Idiom kan inte översättas ordagrant. Lär dem med en situation och en svensk motsvarighet. Använd dem sparsamt i formell text.',
        examples: [['die Nase voll haben', 'ha fått nog'], ['jemandem die Daumen drücken', 'hålla tummarna för någon'], ['ins Fettnäpfchen treten', 'göra bort sig']],
      },
    ],
    tables: [
      {
        title: 'Samhälle och medier',
        head: ['Tyska', 'Svenska', 'Exempel'],
        rows: [
          ['die Gesellschaft', 'samhället', 'die moderne Gesellschaft'],
          ['die Regierung', 'regeringen', 'die Regierung entscheidet'],
          ['die Nachricht', 'nyheten', 'eine wichtige Nachricht'],
          ['die Presse', 'pressen', 'die freie Presse'],
          ['die Umwelt', 'miljön', 'die Umwelt schützen'],
          ['die Entwicklung', 'utvecklingen', 'nachhaltige Entwicklung'],
        ],
        note: 'Sammansättningar kan bli långa: die Umweltverschmutzung = miljöförorening.',
      },
      {
        title: 'Synonymer och motsatser',
        head: ['Ord', 'Synonym', 'Motsats'],
        rows: [
          ['groß', 'umfangreich', 'klein'],
          ['schwierig', 'kompliziert', 'einfach'],
          ['steigen', 'zunehmen', 'sinken'],
          ['erlauben', 'genehmigen', 'verbieten'],
          ['wichtig', 'bedeutend', 'unbedeutend'],
        ],
        note: 'Synonymerna är inte alltid utbytbara. Kontrollera vilket ord som passar sammanhanget.',
      },
      {
        title: 'Vanliga idiom',
        head: ['Idiom', 'Bokstavligt', 'Betydelse'],
        rows: [
          ['die Nase voll haben', 'ha näsan full', 'ha fått nog'],
          ['die Daumen drücken', 'trycka tummarna', 'hålla tummarna'],
          ['ins Fettnäpfchen treten', 'trampa i fettkoppen', 'göra bort sig'],
          ['auf dem Laufenden sein', 'vara på det löpande', 'vara uppdaterad'],
        ],
        note: 'Idiomen är vanliga i tal men bör användas med eftertanke i formell text.',
      },
    ],
    examples: [
      { target: 'Die Regierung hat eine wichtige Entscheidung getroffen.', sv: 'Regeringen har fattat ett viktigt beslut.', why: 'eine Entscheidung treffen är den fasta förbindelsen.', note: 'Perfekt med haben: hat getroffen.' },
      { target: 'Der Umweltschutz ist ein zentrales Thema.', sv: 'Miljöskyddet är ett centralt tema.', why: 'Sammansättningen tar genus från Schutz, alltså der.', note: 'zentrales kongruerar med das Thema.' },
      { target: 'Laut einer Studie steigt die Zahl der Jugendlichen.', sv: 'Enligt en studie ökar antalet ungdomar.', why: 'laut + dativ anger källa och är vanligt i nyhetsspråk.', note: 'die Zahl der Jugendlichen = antalet ungdomar.' },
      { target: 'Wir müssen Verantwortung für die Umwelt übernehmen.', sv: 'Vi måste ta ansvar för miljön.', why: 'Verantwortung übernehmen är en fast förbindelse.', note: 'für tar ackusativ.' },
      { target: 'Der Journalist betonte, dass die Lage schwierig sei.', sv: 'Journalisten betonade att läget var svårt.', why: 'betonen är formellt och vanligt i nyhetstexter. sei är Konjunktiv I i indirekt tal.', note: 'Konjunktiv I markerar återgivning.' },
      { target: 'Viele Menschen haben die Nase voll von Werbung.', sv: 'Många människor har fått nog av reklam.', why: 'die Nase voll haben von är ett fast idiom.', note: 'von tar dativ: von der Werbung.' },
      { target: 'Ich drücke dir die Daumen für die Prüfung.', sv: 'Jag håller tummarna för provet.', why: 'jemandem die Daumen drücken är ett fast uttryck.', note: 'dir är dativobjekt.' },
      { target: 'Es ist wichtig, verschiedene Perspektiven zu berücksichtigen.', sv: 'Det är viktigt att beakta olika perspektiv.', why: 'berücksichtigen är ett formellt verb som passar i analyserande text.', note: 'zu + infinitiv efter es ist wichtig.' },
    ],
    compare: {
      title: 'sagen, erklären och behaupten',
      text: 'Alla tre handlar om att uttrycka något, men de visar olika grad av säkerhet och olika stilnivå. I en analys är valet av verb en del av tolkningen.',
      rows: [
        ['Er sagte, dass es regnet.', 'Han sa att det regnar.', 'Neutralt → sagen'],
        ['Er erklärte, warum es regnet.', 'Han förklarade varför det regnar.', 'Förklarande → erklären'],
        ['Er behauptete, dass es regnet.', 'Han påstod att det regnar.', 'Obestämt påstående → behaupten'],
        ['Sie betonte, dass es wichtig ist.', 'Hon betonade att det är viktigt.', 'Understrykande → betonen'],
      ],
    },
    why: 'Precision i ordförrådet handlar om att välja ord som passar situationen, inte om att kunna flest ord. Sammansättningar gör tyskan kompakt, kollokationer gör meningarna naturliga och stilnivåer gör att texten låter trovärdig. När du kan mönstren kan du läsa och skriva texter som håller i längden.',
    mistakes: [
      { wrong: 'eine Entscheidung machen', right: 'eine Entscheidung treffen', why: 'Tyska använder treffen med Entscheidung, inte machen.' },
      { wrong: 'eine Frage machen', right: 'eine Frage stellen', why: 'Frage kombineras med stellen. machen passar inte.' },
      { wrong: 'Das ist ein aktuelles Problem (menar ”verkligt problem”).', right: 'Das ist ein echtes Problem.', why: 'aktuell betyder aktuell, inte verklig. echtes betyder verkligt.' },
      { wrong: 'Ich bin einverstanden mit dir.', right: 'Ich bin mit dir einverstanden.', why: 'einverstanden står som predikativ och mit dir kommer före det i denna ordföljd – ordföljden är fastare än i svenskan.' },
    ],
    exceptions: [
      'Några sammansättningar har en bindestreck eller fog: die Umwelt + die Verschmutzung = die Umweltverschmutzung, men die Sonne + der Schein = der Sonnenschein.',
      'Idiom kan variera mellan Tyskland, Österrike och Schweiz. Kontrollera uttrycket om du skriver för en specifik mottagare.',
      'Verb med otrennbart prefix behåller prefixet i alla former: übernehmen → ich übernehme, nicht nehme über.',
    ],
    vocab: [
      ['die Gesellschaft', 'samhället'], ['die Regierung', 'regeringen'], ['die Nachricht', 'nyheten'],
      ['die Presse', 'pressen'], ['die Umwelt', 'miljön'], ['die Entwicklung', 'utvecklingen'],
      ['die Ungleichheit', 'ojämlikheten'], ['der Vorschlag', 'förslaget'], ['die Folge', 'konsekvensen'],
      ['die Mehrheit', 'majoriteten'], ['die Umfrage', 'enkäten'], ['die Vereinbarung', 'överenskommelsen'],
    ],
    dialogue: {
      title: 'Debatt om skärmtid',
      lines: [
        ['Eva', 'Ich finde, dass Jugendliche zu viel Zeit vor Bildschirmen verbringen.', 'Jag tycker att unga tillbringar för mycket tid framför skärmar.'],
        ['Alex', 'Das stimmt teilweise, aber man muss berücksichtigen, dass sie auch lernen.', 'Det stämmer delvis, men man måste beakta att de också lär sig.'],
        ['Eva', 'Sicher, obwohl viele die Konzentration verlieren.', 'Visst, fastän många tappar koncentrationen.'],
        ['Alex', 'Laut einer neuen Studie ist das Problem die Nutzung am Abend.', 'Enligt en ny studie är problemet användningen på kvällen.'],
        ['Eva', 'Dann ist die Lösung nicht ein Verbot, sondern klare Grenzen.', 'Då är lösningen inte ett förbud, utan tydliga gränser.'],
        ['Alex', 'Genau. So gewinnen alle.', 'Precis. Så vinner alla.'],
      ],
      note: 'Fraserna ich finde, das stimmt teilweise, laut einer Studie och nicht … sondern är typiska för argumenterande samtal.',
    },
    practice: [
      { task: 'Skriv ett kort argumenterande stycke om miljön med minst tre samhällsord.', model: 'Der Umweltschutz ist ein wichtiges Thema. Wir müssen Verantwortung übernehmen und nachhaltige Lösungen finden.' },
      { task: 'Använd tre idiom i korta meningar om skolan.', model: 'Gestern bin ich ins Fettnäpfchen getreten. Jetzt habe ich die Nase voll und brauche eine Pause.' },
    ],
    summary: [
      'Sammansatta ord tar genus från sista ledet, och suffix som -ung och -heit bildar nya substantiv.',
      'Synonymer har olika stilnivå: sagen, erklären, betonen och behaupten.',
      'Kollokationer lärs som enheter: eine Entscheidung treffen, eine Frage stellen.',
      'Idiom gör språket levande men används sparsamt i formell text.',
    ],
    apply: [
      'Läs en kort nyhetstext och markera fem sammansatta ord.',
      'Skriv fem meningar med kollokationer från tabellen.',
      'Förbered tre argument i en samhällsfråga och använd minst två idiom.',
    ],
  }),
];
