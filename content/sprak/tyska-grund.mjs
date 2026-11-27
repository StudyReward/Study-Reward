// Tyska – grundskolan årskurs 6–9.
// Samma fältnycklar som spanska.mjs.

export const tyskaGrund = {
  g6: {
    w: [
      ['hallo', 'hej'], ['tschüss', 'hej då'], ['danke', 'tack'], ['bitte', 'snälla/varsågod'],
      ['ja', 'ja'], ['nein', 'nej'], ['eins', 'ett'], ['zwei', 'två'], ['drei', 'tre'],
      ['rot', 'röd'], ['blau', 'blå'], ['grün', 'grön'], ['Mutter', 'mamma'],
      ['Vater', 'pappa'], ['Bruder', 'bror'], ['Freund', 'vän'], ['Wasser', 'vatten'],
      ['Brot', 'bröd'], ['Schule', 'skola'], ['Haus', 'hus'],
    ],
    p: [
      ['Ich heiße Ana.', 'Jag heter Ana.'], ['Wie heißt du?', 'Vad heter du?'],
      ['Wie geht es dir?', 'Hur mår du?'], ['Mir geht es gut, danke.', 'Jag mår bra, tack.'],
      ['Ich bin zwölf Jahre alt.', 'Jag är tolv år.'], ['Ich komme aus Schweden.', 'Jag kommer från Sverige.'],
      ['Was ist das?', 'Vad är det här?'], ['Ich verstehe nicht.', 'Jag förstår inte.'],
    ],
    g: [
      {
        title: 'Personliga pronomen',
        rule: 'ich (jag), du (du), er/sie/es (han/hon/den), wir (vi), ihr (ni), sie/Sie (de/ni formellt).',
        examples: [['ich bin', 'jag är'], ['du bist', 'du är'], ['sie ist', 'hon är'], ['wir sind', 'vi är']],
      },
      {
        title: 'Genus och artiklar',
        rule: 'Tyska substantiv har tre genus: der (maskulinum), die (femininum), das (neutrum). Artikeln måste läras in tillsammans med ordet.',
        examples: [['der Freund', 'vännen'], ['die Schule', 'skolan'], ['das Haus', 'huset'], ['das Brot', 'brödet']],
      },
    ],
    v: [
      { inf: 'sein', sv: 'vara', forms: [['ich bin', 'jag är'], ['du bist', 'du är'], ['er ist', 'han är'], ['wir sind', 'vi är']] },
      { inf: 'haben', sv: 'ha', forms: [['ich habe', 'jag har'], ['du hast', 'du har'], ['er hat', 'han har'], ['wir haben', 'vi har']] },
    ],
    r: {
      title: 'Ana und ihre Familie',
      text: ['Ich heiße Ana und ich bin zwölf Jahre alt.', 'Ich wohne in einem roten Haus mit meiner Mutter, meinem Vater und meinem Bruder.', 'Mein Bruder ist acht Jahre alt und geht in die Schule.'],
      sv: ['Jag heter Ana och är tolv år.', 'Jag bor i ett rött hus med min mamma, min pappa och min bror.', 'Min bror är åtta år och går i skolan.'],
      questions: [
        { q: 'Hur gammal är Ana?', options: ['Tolv år', 'Åtta år', 'Tio år', 'Femton år'], answer: 0 },
        { q: 'Vilken färg har huset?', options: ['Rött', 'Blått', 'Grönt', 'Vitt'], answer: 0 },
      ],
    },
    d: {
      title: 'Första dagen i skolan',
      lines: [
        ['Ana', 'Hallo! Ich heiße Ana. Und du?', 'Hej! Jag heter Ana. Och du?'],
        ['Luis', 'Hallo, Ana. Ich bin Luis. Wie geht es dir?', 'Hej, Ana. Jag är Luis. Hur mår du?'],
        ['Ana', 'Mir geht es gut, danke. Und dir?', 'Jag mår bra, tack. Och du?'],
        ['Luis', 'Gut. Woher kommst du?', 'Bra. Var kommer du från?'],
        ['Ana', 'Ich komme aus Schweden. Und du?', 'Jag kommer från Sverige. Och du?'],
        ['Luis', 'Ich komme aus Deutschland.', 'Jag kommer från Tyskland.'],
      ],
    },
    pr: [
      ['ch', 'Efter a, o och u uttalas ch som ett skrapande ljud i "Buch", efter e och i mjukare i "ich".'],
      ['ü och ö', 'Ü och ö är rundade vokaler som inte finns i svenskan. Forma läpparna som till u respektive o.'],
      ['w', 'W uttalas som svenskt v, medan v ofta uttalas som f.'],
    ],
    c: [
      ['Hälsningar', 'I Tyskland tar man ofta i hand när man hälsar, även bland unga i formella situationer.'],
      ['Punktlighet', 'Att komma i tid uppfattas som viktigt. Att komma sent utan att säga till anses oartigt.'],
    ],
    pit: [
      ['Att tyska substantiv kan skrivas med liten bokstav.', 'Alla substantiv skrivs med stor bokstav på tyska: das Haus, die Schule.'],
      ['Att genus kan gissas från betydelsen.', 'Genus är delvis godtyckligt och måste läras in tillsammans med ordet.'],
      ['Att "ich verstehe nicht" är oartigt.', 'Det är en fungerande strategi som visar att man vill förstå.'],
    ],
    wr: [
      ['Skriv fem meningar där du presenterar dig och din familj.', 'Ich heiße Ana. Ich bin zwölf Jahre alt. Meine Mutter heißt Maria. Mein Bruder geht in die Schule. Ich wohne in einem roten Haus.'],
      ['Skriv en kort hälsning till en ny klasskamrat.', 'Hallo! Ich heiße Ana. Wie heißt du? Ich komme aus Schweden. Bis bald!'],
    ],
  },

  g7: {
    w: [
      ['groß', 'stor/lång'], ['klein', 'liten'], ['nett', 'trevlig'], ['fleißig', 'arbetsam'],
      ['Stadt', 'stad'], ['Land', 'land/landsbygd'], ['Berg', 'berg'], ['Strand', 'strand'],
      ['Fußball', 'fotboll'], ['Musik', 'musik'], ['lesen', 'läsa'], ['singen', 'sjunga'],
      ['immer', 'alltid'], ['nie', 'aldrig'], ['manchmal', 'ibland'], ['weil', 'eftersom'],
      ['auch', 'också'], ['aber', 'men'], ['viel', 'mycket'], ['wenig', 'lite'],
    ],
    p: [
      ['Ich wohne in einer kleinen Stadt.', 'Jag bor i en liten stad.'],
      ['Ich spiele gern Fußball.', 'Jag spelar gärna fotboll.'],
      ['Was machst du gern?', 'Vad gör du gärna?'],
      ['Am Wochenende ruhe ich mich aus.', 'På helgen vilar jag.'],
      ['Mein Freund ist sehr nett.', 'Min vän är mycket trevlig.'],
      ['Ich stehe nicht gern früh auf.', 'Jag går inte gärna upp tidigt.'],
      ['Wo wohnst du?', 'Var bor du?'],
      ['Ich lerne in der Schule.', 'Jag studerar i skolan.'],
    ],
    g: [
      {
        title: 'Presens av regelbundna verb',
        rule: 'Verb som lernen tar ändelserna -e, -st, -t, -en, -t, -en. Verbets form avgör personen, så pronomen kan ibland utelämnas.',
        examples: [['ich lerne', 'jag lär mig'], ['du lernst', 'du lär dig'], ['er lernt', 'han lär sig'], ['wir lernen', 'vi lär oss']],
      },
      {
        title: 'Ordföljd: verbet på andra plats',
        rule: 'I påståenden står det böjda verbet alltid på andra plats. Börjar satsen med ett tidsuttryck flyttas subjektet efter verbet: Am Montag spiele ich Fußball.',
        examples: [['Am Montag spiele ich Fußball', 'På måndag spelar jag fotboll'], ['Heute gehe ich in die Schule', 'Idag går jag till skolan'], ['Ich spiele heute Fußball', 'Jag spelar fotboll idag']],
      },
    ],
    v: [
      { inf: 'wohnen', sv: 'bo', forms: [['ich wohne', 'jag bor'], ['du wohnst', 'du bor'], ['er wohnt', 'han bor']] },
      { inf: 'spielen', sv: 'spela', forms: [['ich spiele', 'jag spelar'], ['du spielst', 'du spelar'], ['er spielt', 'han spelar']] },
      { inf: 'mögen', sv: 'tycka om', forms: [['ich mag', 'jag tycker om'], ['du magst', 'du tycker om'], ['er mag', 'han tycker om']] },
    ],
    r: {
      title: 'Ein Wochenende auf dem Land',
      text: ['Am Samstag fahre ich mit meiner Familie aufs Land.', 'Mein Vater kocht und meine Mutter liest ein Buch.', 'Ich spiele mit meinem Bruder Fußball, weil ich Sport sehr mag.', 'Am Abend fahren wir müde, aber glücklich nach Hause.'],
      sv: ['På lördagarna åker jag till landet med min familj.', 'Min pappa lagar mat och min mamma läser en bok.', 'Jag spelar fotboll med min bror eftersom jag tycker mycket om sport.', 'På kvällen åker vi hem trötta men glada.'],
      questions: [
        { q: 'Vad gör mamman på landet?', options: ['Läser en bok', 'Lagar mat', 'Spelar fotboll', 'Sover'], answer: 0 },
        { q: 'Varför spelar personen fotboll?', options: ['Hen tycker mycket om sport', 'Brodern tvingar hen', 'Det är förbjudet att läsa', 'Pappan vill det'], answer: 0 },
      ],
    },
    d: {
      title: 'Fritidsintressen',
      lines: [
        ['Luis', 'Was machst du gern am Wochenende?', 'Vad gör du gärna på helgen?'],
        ['Ana', 'Ich lese gern und höre Musik. Und du?', 'Jag läser gärna och lyssnar på musik. Och du?'],
        ['Luis', 'Ich mag Fußball. Ich spiele mit meinen Freunden.', 'Jag gillar fotboll. Jag spelar med mina vänner.'],
        ['Ana', 'Wo spielt ihr?', 'Var spelar ni?'],
        ['Luis', 'Im Park, in der Nähe von meinem Haus.', 'I parken, nära mitt hus.'],
        ['Ana', 'Super! Manchmal gehe ich auch in den Park.', 'Toppen! Ibland går jag också till parken.'],
      ],
    },
    pr: [
      ['z', 'Z uttalas som ts, till exempel i "zwei".'],
      ['ei och ie', 'Ei uttalas som aj, ie som ett långt i: "zwei", "sie".'],
      ['betoning', 'Tyska ord har ofta betoning på första stavelsen: AR-beiten.'],
    ],
    c: [
      ['Fritid', 'Föreningslivet är stort i Tyskland. Många barn och unga är med i sportklubbar.'],
      ['Skoldagen', 'Skoldagen slutar ofta tidigare än i Sverige, och läxor görs hemma.'],
    ],
    pit: [
      ['Att verbet kan stå var som helst i satsen.', 'I påståenden står det böjda verbet på andra plats.'],
      ['Att alla verb är regelbundna.', 'Sein, haben och mögen är oregelbundna och måste läras in.'],
      ['Att man kan gissa genus från ordets betydelse.', 'Genus måste läras in tillsammans med substantivet.'],
    ],
    wr: [
      ['Skriv en kort presentation av dig, din bostad och dina intressen.', 'Ich heiße Ana. Ich wohne in einer kleinen Stadt mit meiner Familie. Ich lese gern und höre Musik. Am Wochenende fahre ich aufs Land.'],
      ['Skriv ett meddelande till en vän om vad ni ska göra i helgen.', 'Hallo Luis! Am Samstag gehe ich in den Park. Willst du Fußball spielen? Wir können auch Musik hören. Bis Samstag!'],
    ],
  },

  g8: {
    w: [
      ['gestern', 'igår'], ['gestern Abend', 'igår kväll'], ['letzte Woche', 'förra veckan'],
      ['reisen', 'resa'], ['ankommen', 'anlända'], ['kaufen', 'köpa'], ['essen', 'äta'],
      ['treffen', 'träffa'], ['danach', 'efteråt'], ['vorher', 'innan'], ['plötzlich', 'plötsligt'],
      ['endlich', 'äntligen'], ['Geschäft', 'affär'], ['Fahrkarte', 'biljett'], ['Reise', 'resa'],
      ['Erinnerung', 'minne'], ['froh', 'glad'], ['müde', 'trött'], ['schon', 'redan'], ['zuerst', 'först'],
    ],
    p: [
      ['Letzten Sommer bin ich nach Deutschland gereist.', 'Förra sommaren reste jag till Tyskland.'],
      ['Gestern habe ich im Restaurant gegessen.', 'Igår åt jag på restaurang.'],
      ['Was hast du am Wochenende gemacht?', 'Vad gjorde du i helgen?'],
      ['Ich bin mit meinen Freunden ins Kino gegangen.', 'Jag gick på bio med mina vänner.'],
      ['Ich konnte nicht schlafen.', 'Jag kunde inte sova.'],
      ['Zuerst habe ich die Fahrkarte gekauft, danach habe ich auf den Zug gewartet.', 'Först köpte jag biljetten, sedan väntade jag på tåget.'],
      ['Es war ein sehr langer Tag.', 'Det var en mycket lång dag.'],
      ['Ich habe mich sehr gefreut.', 'Jag blev mycket glad.'],
    ],
    g: [
      {
        title: 'Perfekt',
        rule: 'Perfekt bildas med haben eller sein i presens + participium: ich habe gegessen, ich bin gereist. Verb som uttrycker rörelse eller förändring tar sein.',
        examples: [['ich habe gespielt', 'jag spelade'], ['du hast gelernt', 'du lärde dig'], ['sie ist gefahren', 'hon åkte'], ['wir sind gekommen', 'vi kom']],
      },
      {
        title: 'Oregelbundna participier',
        rule: 'Många vanliga verb har oregelbundna participier: gegangen, gesehen, getrunken, geschrieben, genommen.',
        examples: [['gegangen', 'gått'], ['gesehen', 'sett'], ['getrunken', 'druckit'], ['geschrieben', 'skrivit']],
      },
    ],
    v: [
      { inf: 'machen', sv: 'göra', forms: [['ich habe gemacht', 'jag gjorde'], ['du hast gemacht', 'du gjorde'], ['er hat gemacht', 'han gjorde']] },
      { inf: 'gehen', sv: 'gå', forms: [['ich bin gegangen', 'jag gick'], ['du bist gegangen', 'du gick'], ['er ist gegangen', 'han gick']] },
      { inf: 'sehen', sv: 'se', forms: [['ich habe gesehen', 'jag såg'], ['du hast gesehen', 'du såg'], ['er hat gesehen', 'han såg']] },
    ],
    r: {
      title: 'Die Reise nach Berlin',
      text: ['Letzten Sommer bin ich mit meiner Familie nach Berlin gereist.', 'Zuerst haben wir die Fahrkarten gekauft, danach haben wir eine Stunde auf den Zug gewartet.', 'Als wir angekommen sind, war es sehr warm und wir sind direkt in den Park gegangen.', 'Am Abend haben wir in einem kleinen Restaurant gegessen und mit den Besitzern gesprochen.'],
      sv: ['Förra sommaren reste jag till Berlin med min familj.', 'Först köpte vi biljetterna, sedan väntade vi en timme på tåget.', 'När vi kom fram var det mycket varmt och vi gick direkt till parken.', 'På kvällen åt vi på en liten restaurang och pratade med ägarna.'],
      questions: [
        { q: 'Vad gjorde familjen först?', options: ['Köpte biljetter', 'Åt middag', 'Gick till parken', 'Pratade med ägarna'], answer: 0 },
        { q: 'Hur var vädret när de kom fram?', options: ['Mycket varmt', 'Kallt och regnigt', 'Blåsigt', 'Snöigt'], answer: 0 },
      ],
    },
    d: {
      title: 'Hur var helgen?',
      lines: [
        ['Ana', 'Was hast du am Wochenende gemacht?', 'Vad gjorde du i helgen?'],
        ['Luis', 'Ich bin mit meiner Schwester ins Kino gegangen. Wir haben einen guten Film gesehen.', 'Jag gick på bio med min syster. Vi såg en bra film.'],
        ['Ana', 'Und danach?', 'Och efteråt?'],
        ['Luis', 'Danach haben wir im Restaurant gegessen und sind spät nach Hause gekommen.', 'Efteråt åt vi på restaurang och kom hem sent.'],
        ['Ana', 'Ich bin nicht ausgegangen, weil ich lernen musste.', 'Jag gick inte ut eftersom jag var tvungen att studera.'],
        ['Luis', 'Schade! Nächstes Mal gehen wir zusammen.', 'Vad tråkigt! Nästa gång går vi tillsammans.'],
      ],
    },
    pr: [
      ['sp', 'Sp i början av ord uttalas som "schp": "spielen".'],
      ['st', 'St i början av ord uttalas som "scht": "Stadt".'],
      ['partizip', 'Participiet har betoning på första stavelsen: GE-macht, GE-gangen.'],
    ],
    c: [
      ['Tågresor', 'Tåget är ett vanligt sätt att resa i Tyskland, och ICE-tågen förbinder de stora städerna.'],
      ['Måltider', 'Middagen äts ofta tidigt, och kaffe och kaka på eftermiddagen är en vanlig tradition.'],
    ],
    pit: [
      ['Att alla verb tar haben i perfekt.', 'Verb som rör sig eller förändras tar sein: ich bin gefahren.'],
      ['Att perfekt bara används i tal.', 'Perfekt används i tal men också i många skriftliga texter, till exempel brev.'],
      ['Att participiet alltid slutar på -t.', 'Starka verb har participium på -en: gegangen, gesehen.'],
    ],
    wr: [
      ['Skriv en kort berättelse om en resa du gjort, i perfekt.', 'Letzten Sommer bin ich nach Berlin gereist. Wir haben die Fahrkarten gekauft und auf den Zug gewartet. Als wir angekommen sind, sind wir in den Park gegangen. Es war unvergesslich.'],
      ['Skriv ett meddelande till en vän om vad du gjorde i helgen.', 'Hallo! Am Samstag bin ich mit meiner Schwester ins Kino gegangen. Wir haben einen guten Film gesehen und danach im Restaurant gegessen. Was hast du gemacht?'],
    ],
  },

  g9: {
    w: [
      ['Zukunft', 'framtid'], ['Umwelt', 'miljö'], ['Gesellschaft', 'samhälle'],
      ['Meinung', 'åsikt'], ['Vorteil', 'fördel'], ['Nachteil', 'nackdel'],
      ['obwohl', 'även om'], ['jedoch', 'däremot'], ['deshalb', 'därför'],
      ['ich denke, dass', 'jag tror att'], ['meiner Meinung nach', 'enligt min åsikt'],
      ['sollen', 'böra'], ['können', 'kunna'], ['verbessern', 'förbättra'],
      ['reduzieren', 'minska'], ['wählen', 'välja'], ['entscheiden', 'besluta'],
      ['Arbeit', 'arbete'], ['Studium', 'studier'], ['Beruf', 'yrke'],
    ],
    p: [
      ['Meiner Meinung nach ist Recycling wichtig.', 'Enligt min åsikt är återvinning viktigt.'],
      ['Ich denke, dass der öffentliche Verkehr besser werden muss.', 'Jag tror att kollektivtrafiken måste bli bättre.'],
      ['Einerseits ist es nützlich, andererseits ist es teuer.', 'Å ena sidan är det användbart, å andra sidan är det dyrt.'],
      ['Ich werde in der Schule lernen.', 'Jag ska studera i skolan.'],
      ['Wenn ich Zeit habe, gehe ich ins Fitnessstudio.', 'Om jag har tid går jag till gymmet.'],
      ['Obwohl es regnet, gehen wir raus.', 'Även om det regnar går vi ut.'],
      ['Was denkst du über dieses Thema?', 'Vad tycker du om det här ämnet?'],
      ['Ich stimme dir zu.', 'Jag håller med dig.'],
    ],
    g: [
      {
        title: 'Futur med werden',
        rule: 'Framtid bildas med werden + infinitiv: ich werde lernen. Presens används också om framtid när sammanhanget är tydligt.',
        examples: [['ich werde lernen', 'jag kommer att lära mig'], ['du wirst kommen', 'du kommer att komma'], ['wir werden sehen', 'vi kommer att se']],
      },
      {
        title: 'Bisatser med dass och weil',
        rule: 'I bisatser står det böjda verbet sist: Ich denke, dass es wichtig ist. Weil es regnet, bleiben wir zu Hause.',
        examples: [['ich denke, dass es wichtig ist', 'jag tror att det är viktigt'], ['weil es regnet, bleiben wir zu Hause', 'eftersom det regnar stannar vi hemma']],
      },
    ],
    v: [
      { inf: 'werden', sv: 'bli/komma att', forms: [['ich werde', 'jag blir'], ['du wirst', 'du blir'], ['er wird', 'han blir']] },
      { inf: 'können', sv: 'kunna', forms: [['ich kann', 'jag kan'], ['du kannst', 'du kan'], ['er kann', 'han kan']] },
      { inf: 'sollen', sv: 'böra', forms: [['ich soll', 'jag bör'], ['du sollst', 'du bör'], ['er soll', 'han bör']] },
    ],
    r: {
      title: 'Umwelt in der Stadt',
      text: ['In meiner Stadt gibt es ein Problem mit dem Verkehr.', 'Viele Menschen fahren mit dem Auto zur Arbeit, obwohl der Bus billiger ist.', 'Meiner Meinung nach muss die Stadt den öffentlichen Verkehr verbessern und mehr Radwege bauen.', 'Wenn wir handeln, wird die Luft in Zukunft sauberer.'],
      sv: ['I min stad finns ett problem med trafiken.', 'Många åker bil till arbetet, även om bussen är billigare.', 'Enligt min åsikt måste staden förbättra kollektivtrafiken och bygga fler cykelbanor.', 'Om vi handlar blir luften renare i framtiden.'],
      questions: [
        { q: 'Vilket problem beskrivs?', options: ['Trafiken', 'Skolan', 'Vädret', 'Maten'], answer: 0 },
        { q: 'Vad föreslår skribenten?', options: ['Bättre kollektivtrafik och fler cykelbanor', 'Fler bilar i centrum', 'Lägre skatter', 'Stängda skolor'], answer: 0 },
      ],
    },
    d: {
      title: 'Debatt om miljön',
      lines: [
        ['Ana', 'Was denkst du über den öffentlichen Verkehr?', 'Vad tycker du om kollektivtrafiken?'],
        ['Luis', 'Ich denke, dass er besser werden muss, aber es ist teuer.', 'Jag tror att den måste bli bättre, men det är dyrt.'],
        ['Ana', 'Ich stimme dir zu. Jedoch ist die Umwelt wichtiger.', 'Jag håller med. Däremot är miljön viktigare.'],
        ['Luis', 'Deshalb müssen wir die Politiker gut wählen.', 'Därför måste vi välja politikerna väl.'],
        ['Ana', 'Ja, und wir können auch unsere Gewohnheiten ändern.', 'Ja, och vi kan också ändra våra vanor.'],
        ['Luis', 'Du hast recht. Ich werde mit dem Fahrrad zur Schule fahren.', 'Du har rätt. Jag ska cykla till skolan.'],
      ],
    },
    pr: [
      ['ä och ö', 'Ä och ö uttalas som öppna e- och ö-ljud. Skillnaden mellan långt och kort ljud är viktig.'],
      ['r', 'Tyskt r uttalas ofta i halsen, särskilt i slutet av ord.'],
      ['betoning i bisatser', 'Bisatser har ofta lägre röstläge och snabbare tempo.'],
    ],
    c: [
      ['Återvinning', 'Sopsortering är en del av vardagen i Tyskland, och pant på flaskor är vanligt.'],
      ['Cykling', 'Många tyska städer har väl utbyggda cykelbanor och cykling är ett vanligt transportmedel.'],
    ],
    pit: [
      ['Att werden alltid betyder "bli".', 'Werden används också som hjälpverb för futurum och passiv.'],
      ['Att verbet står på andra plats även i bisatser.', 'I bisatser står det böjda verbet sist.'],
      ['Att man kan argumentera utan exempel.', 'Ett argument behöver belägg eller exempel för att bli trovärdigt.'],
    ],
    wr: [
      ['Skriv en kort argumenterande text om ett miljöproblem i din stad.', 'In meiner Stadt gibt es viel Verkehr. Meiner Meinung nach muss die Stadt den öffentlichen Verkehr verbessern. Jedoch müssen wir auch unsere Gewohnheiten ändern. Deshalb fahre ich mit dem Fahrrad.'],
      ['Skriv ett inlägg där du argumenterar för eller emot att skolan börjar senare.', 'Meiner Meinung nach soll die Schule später beginnen. Ich denke, dass Schüler mehr Schlaf brauchen. Einerseits ist es schwierig für die Familien, andererseits verbessert es die Ergebnisse.'],
    ],
  },
};
