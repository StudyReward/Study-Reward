// Tyska – gymnasiet, de sju Gy25-nivåerna.
// Samma fältnycklar som spanska.mjs.

export const tyskaGym = {
  nyb1: {
    w: [
      ['guten Morgen', 'god morgon'], ['guten Tag', 'god dag'], ['guten Abend', 'god kväll'],
      ['auf Wiedersehen', 'hej då'], ['danke schön', 'tack så mycket'], ['entschuldigung', 'ursäkta'],
      ['Herr', 'herre'], ['Frau', 'fru'], ['Lehrer', 'lärare'], ['Student', 'student'],
      ['Nummer', 'nummer'], ['Adresse', 'adress'], ['Telefon', 'telefon'], ['Geschäft', 'affär'],
      ['Café', 'café'], ['Rechnung', 'nota'], ['links', 'vänster'], ['rechts', 'höger'],
      ['nah', 'nära'], ['weit', 'långt'],
    ],
    p: [
      ['Guten Tag, wie geht es Ihnen?', 'God dag, hur mår ni?'],
      ['Ich heiße Ana und ich bin Studentin.', 'Jag heter Ana och är student.'],
      ['Können Sie das bitte wiederholen?', 'Kan ni upprepa det, tack?'],
      ['Wie viel kostet das?', 'Hur mycket kostar det?'],
      ['Die Rechnung, bitte.', 'Notan, tack.'],
      ['Wo ist der Bahnhof?', 'Var ligger stationen?'],
      ['Ich spreche nicht viel Deutsch.', 'Jag talar inte mycket tyska.'],
      ['Vielen Dank für Ihre Hilfe.', 'Tack så mycket för er hjälp.'],
    ],
    g: [
      {
        title: 'Formellt och informellt tilltal',
        rule: 'Du används med vänner och jämnåriga, Sie i formella situationer. Verbformen följer tilltalet: Wie geht es dir? och Wie geht es Ihnen?',
        examples: [['wie geht es dir?', 'hur mår du? (informellt)'], ['wie geht es Ihnen?', 'hur mår ni? (formellt)'], ['woher kommst du?', 'var kommer du från?'], ['woher kommen Sie?', 'var kommer ni från?']],
      },
      {
        title: 'Frågeord',
        rule: 'Was (vad), wo (var), wann (när), wer (vem), wie (hur) och wie viel (hur mycket) inleder frågor.',
        examples: [['was ist das?', 'vad är det?'], ['wo wohnen Sie?', 'var bor ni?'], ['wann kommt der Zug?', 'när kommer tåget?'], ['wie viel kostet das?', 'hur mycket kostar det?']],
      },
    ],
    v: [
      { inf: 'sein', sv: 'vara', forms: [['ich bin', 'jag är'], ['Sie sind', 'ni är'], ['er ist', 'han är']] },
      { inf: 'haben', sv: 'ha', forms: [['ich habe', 'jag har'], ['Sie haben', 'ni har'], ['er hat', 'han har']] },
    ],
    r: {
      title: 'Im Café',
      text: ['Ana geht in ein Café in der Nähe des Bahnhofs.', 'Sie bestellt einen Kaffee und ein Käsebrot.', 'Der Kellner fragt, ob sie noch etwas möchte, und Ana sagt nein.', 'Am Ende zahlt sie mit Karte und bedankt sich.'],
      sv: ['Ana går in på ett café nära stationen.', 'Hon beställer en kaffe och en ostsmörgås.', 'Kyparen frågar om hon vill ha något mer och Ana säger nej.', 'Till slut betalar hon med kort och tackar.'],
      questions: [
        { q: 'Vad beställer Ana?', options: ['Kaffe och en ostsmörgås', 'Te och tårta', 'Bara vatten', 'Ingenting'], answer: 0 },
        { q: 'Hur betalar hon?', options: ['Med kort', 'Med kontanter', 'Med mobil', 'Hon betalar inte'], answer: 0 },
      ],
    },
    d: {
      title: 'På caféet',
      lines: [
        ['Kellner', 'Guten Tag, was wünschen Sie?', 'God dag, vad önskar ni?'],
        ['Ana', 'Einen Kaffee und ein Käsebrot, bitte.', 'En kaffe och en ostsmörgås, tack.'],
        ['Kellner', 'Noch etwas?', 'Något mer?'],
        ['Ana', 'Nein danke. Wie viel kostet das?', 'Nej tack. Hur mycket kostar det?'],
        ['Kellner', 'Vier Euro.', 'Fyra euro.'],
        ['Ana', 'Hier bitte. Vielen Dank.', 'Varsågod. Tack så mycket.'],
      ],
    },
    pr: [
      ['ch', 'Ch uttalas hårt efter a, o, u och mjukt efter e, i: "Buch", "ich".'],
      ['ü', 'Ü är en rundad vokal som inte finns i svenskan. Forma läpparna som till u.'],
      ['w och v', 'W uttalas som svenskt v, medan v ofta uttalas som f.'],
    ],
    c: [
      ['Cafékulturen', 'På caféet kan man sitta länge, och man beställer ofta vid bordet.'],
      ['Artighet', 'Att hälsa med guten Tag när man kommer in i en butik uppfattas som artigt.'],
    ],
    pit: [
      ['Att du kan användas med alla.', 'Sie är säkrare i formella situationer och med personer man inte känner.'],
      ['Att tyska frågor alltid har omvänd ordföljd.', 'Frågeord i början räcker ofta: Wo wohnen Sie?'],
      ['Att man måste säga ich varje gång.', 'I svar utelämnas pronomen ofta.'],
    ],
    wr: [
      ['Skriv en kort presentation av dig själv med formellt tilltal.', 'Guten Tag. Ich heiße Ana und ich bin Studentin. Ich komme aus Schweden. Ich spreche nicht viel Deutsch, aber ich möchte lernen. Vielen Dank.'],
      ['Skriv en kort dialog där du beställer på ett café.', 'Guten Tag, einen Kaffee und ein Brot, bitte. Wie viel kostet das? Die Rechnung, bitte. Vielen Dank.'],
    ],
  },

  grund1: {
    w: [
      ['Familie', 'familj'], ['Großvater', 'farfar/morfar'], ['Großmutter', 'farmor/mormor'],
      ['Sohn', 'son'], ['Tochter', 'dotter'], ['Arbeit', 'arbete'], ['Büro', 'kontor'],
      ['Schule', 'skola'], ['Fach', 'skolämne'], ['Stundenplan', 'schema'],
      ['Frühstück', 'frukost'], ['Mittagessen', 'lunch'], ['Abendessen', 'middag'],
      ['früh', 'tidigt'], ['spät', 'sent'], ['immer', 'alltid'], ['fast', 'nästan'],
      ['ziemlich', 'ganska'], ['zu viel', 'för mycket'], ['nur', 'bara'],
    ],
    p: [
      ['Meine Familie wohnt am Stadtrand.', 'Min familj bor i utkanten av staden.'],
      ['Jeden Tag stehe ich um sieben Uhr auf.', 'Varje dag går jag upp klockan sju.'],
      ['Nach der Schule mache ich meine Hausaufgaben.', 'Efter skolan gör jag mina läxor.'],
      ['Wann beginnt der Unterricht?', 'När börjar undervisningen?'],
      ['Normalerweise esse ich mit meiner Familie zu Abend.', 'Vanligtvis äter jag middag med min familj.'],
      ['Ich mag mein Lieblingsfach sehr.', 'Jag tycker mycket om mitt favoritämne.'],
      ['Am Wochenende schlafe ich lange.', 'På helgen sover jag länge.'],
      ['Ich komme nie zu spät zum Unterricht.', 'Jag kommer aldrig sent till undervisningen.'],
    ],
    g: [
      {
        title: 'Reflexiva verb i vardagen',
        rule: 'Reflexiva verb som sich waschen och sich anziehen böjs med pronomen: mich, dich, sich, uns, euch, sich. De beskriver ofta rutiner.',
        examples: [['ich wasche mich', 'jag tvättar mig'], ['du ziehst dich an', 'du klär på dig'], ['er setzt sich', 'han sätter sig']],
      },
      {
        title: 'Tidsuttryck och klockslag',
        rule: 'Klockslag anges med um + siffra: um sieben Uhr. Tidsuttryck som immer och nie placeras före verbet.',
        examples: [['um sieben Uhr', 'klockan sju'], ['am Morgen', 'på morgonen'], ['jeden Tag', 'varje dag'], ['am Wochenende', 'på helgen']],
      },
    ],
    v: [
      { inf: 'aufstehen', sv: 'gå upp', forms: [['ich stehe auf', 'jag går upp'], ['du stehst auf', 'du går upp'], ['er steht auf', 'han går upp']] },
      { inf: 'machen', sv: 'göra', forms: [['ich mache', 'jag gör'], ['du machst', 'du gör'], ['er macht', 'han gör']] },
    ],
    r: {
      title: 'Ein normaler Tag',
      text: ['Ich stehe um sieben Uhr auf und frühstücke mit meiner Familie.', 'Um acht Uhr fahre ich mit dem Bus zur Schule.', 'Nach dem Unterricht mache ich meine Hausaufgaben und manchmal lerne ich mit meiner Freundin Lucie.', 'Am Abend esse ich mit meinen Eltern zu Abend und gehe um elf Uhr ins Bett.'],
      sv: ['Jag går upp klockan sju och äter frukost med min familj.', 'Klockan åtta åker jag till skolan med buss.', 'Efter undervisningen gör jag mina läxor och ibland studerar jag med min vän Lucie.', 'På kvällen äter jag middag med mina föräldrar och går och lägger mig klockan elva.'],
      questions: [
        { q: 'Hur tar personen sig till skolan?', options: ['Med buss', 'Med cykel', 'Till fots', 'Med bil'], answer: 0 },
        { q: 'När går personen och lägger sig?', options: ['Klockan elva', 'Klockan sju', 'Klockan åtta', 'Klockan nio'], answer: 0 },
      ],
    },
    d: {
      title: 'Om skoldagen',
      lines: [
        ['Lehrerin', 'Wann stehst du auf?', 'När går du upp?'],
        ['Ana', 'Ich stehe um sieben Uhr auf und frühstücke schnell.', 'Jag går upp klockan sju och äter frukost snabbt.'],
        ['Lehrerin', 'Und wie kommst du zur Schule?', 'Och hur tar du dig till skolan?'],
        ['Ana', 'Ich fahre mit dem Bus. Es dauert zwanzig Minuten.', 'Jag åker buss. Det tar tjugo minuter.'],
        ['Lehrerin', 'Was machst du nach dem Unterricht?', 'Vad gör du efter undervisningen?'],
        ['Ana', 'Ich mache meine Hausaufgaben und dann trainiere ich mit meinem Team.', 'Jag gör mina läxor och sedan tränar jag med mitt lag.'],
      ],
    },
    pr: [
      ['betoning', 'Tyska har ofta betoning på första stavelsen: MOR-gen, ARBEIT.'],
      ['ä', 'Ä uttalas som ett öppet e-ljud, inte som svenskt ä.'],
      ['stumt e', 'Ändelsen -e i slutet uttalas svagt, nästan som ett kort ö.'],
    ],
    c: [
      ['Skolmat', 'Många skolor har matsal, och lunchen är en varm måltid.'],
      ['Familjeliv', 'Det är vanligt att familjen äter middag tillsammans på kvällen.'],
    ],
    pit: [
      ['Att reflexiva verb inte behöver pronomen.', 'Pronomenet hör till verbet: ich wasche mich, inte "ich wasche" när man menar att tvätta sig.'],
      ['Att klockslag uttrycks som i svenskan.', 'Tyska använder um + siffra och har egna uttryck för halv och kvart.'],
      ['Att "machen" bara betyder göra.', 'Machen används i många fasta uttryck, till exempel Hausaufgaben machen.'],
    ],
    wr: [
      ['Skriv om din skoldag med minst sex meningar.', 'Ich stehe um sieben Uhr auf. Ich frühstücke und fahre mit dem Bus zur Schule. Nach dem Unterricht mache ich meine Hausaufgaben. Am Abend esse ich und gehe um elf Uhr ins Bett.'],
      ['Skriv ett meddelande till en klasskamrat om läxan.', 'Hallo! Hast du die Hausaufgaben für Deutsch? Ich mache die Übungen heute Nachmittag. Können wir um fünf Uhr zusammen lernen?'],
    ],
  },

  forts1: {
    w: [
      ['Kindheit', 'barndom'], ['Erinnerung', 'minne'], ['damals', 'på den tiden'],
      ['als ich klein war', 'när jag var liten'], ['umziehen', 'flytta'], ['kennenlernen', 'lära känna'],
      ['verlieren', 'förlora'], ['gewinnen', 'vinna'], ['Spiel', 'match'], ['Mannschaft', 'lag'],
      ['Reise', 'resa'], ['Heimatstadt', 'hemstad'], ['alt', 'gammal'], ['ruhig', 'lugn'],
      ['laut', 'bullrig'], ['ich erinnere mich', 'jag minns'], ['früher', 'förr'],
      ['oft', 'ofta'], ['manchmal', 'ibland'], ['zusammen', 'tillsammans'],
    ],
    p: [
      ['Als ich klein war, wohnte ich auf dem Land.', 'När jag var liten bodde jag på landet.'],
      ['Ich spielte oft mit meinen Freunden Fußball.', 'Jag spelade ofta fotboll med mina vänner.'],
      ['Ich erinnere mich an meine erste Schule.', 'Jag minns min första skola.'],
      ['Damals war alles ruhiger.', 'På den tiden var allt lugnare.'],
      ['Eines Tages lernte ich meinen besten Freund kennen.', 'En dag lärde jag känna min bästa vän.'],
      ['Wir haben das Spiel verloren, aber viel gelernt.', 'Vi förlorade matchen, men lärde oss mycket.'],
      ['Nach unserem Umzug hat sich alles verändert.', 'Efter vår flytt förändrades allt.'],
      ['Es war eine unvergessliche Erfahrung.', 'Det var en oförglömlig erfarenhet.'],
    ],
    g: [
      {
        title: 'Präteritum: bakgrund och vanor',
        rule: 'Präteritum (ich wohnte, ich spielte) används i berättande text om det förflutna. Det beskriver bakgrund, vanor och pågående tillstånd.',
        examples: [['ich wohnte auf dem Land', 'jag bodde på landet'], ['ich spielte jeden Tag', 'jag spelade varje dag'], ['es war sehr ruhig', 'det var mycket lugnt']],
      },
      {
        title: 'Perfekt och präteritum tillsammans',
        rule: 'I tal dominerar perfekt, i skrift används ofta präteritum. Båda kan beskriva det förflutna, men tempusvalet påverkar tonen i texten.',
        examples: [['ich habe gespielt', 'jag spelade (tal)'], ['ich spielte', 'jag spelade (skrift)']],
      },
    ],
    v: [
      { inf: 'wohnen', sv: 'bo', forms: [['ich wohnte', 'jag bodde'], ['du wohntest', 'du bodde'], ['er wohnte', 'han bodde']] },
      { inf: 'spielen', sv: 'spela', forms: [['ich spielte', 'jag spelade'], ['du spieltest', 'du spelade'], ['er spielte', 'han spelade']] },
      { inf: 'sein', sv: 'vara', forms: [['ich war', 'jag var'], ['du warst', 'du var'], ['er war', 'han var']] },
    ],
    r: {
      title: 'Meine Heimatstadt',
      text: ['Als ich klein war, wohnte ich in einem Dorf in der Nähe der Berge.', 'Ich spielte auf dem Platz mit meinen Freunden und meine Großmutter machte uns eine Brotzeit.', 'Damals gab es wenige Geschäfte und alle kannten einander.', 'Vor fünf Jahren ist meine Familie in die Stadt umgezogen, und seitdem wohne ich dort.'],
      sv: ['När jag var liten bodde jag i en by nära bergen.', 'Jag lekte på torget med mina vänner och min mormor gjorde mellanmål åt oss.', 'På den tiden fanns det få affärer och alla kände varandra.', 'För fem år sedan flyttade min familj till staden och sedan dess bor jag där.'],
      questions: [
        { q: 'Var bodde personen som liten?', options: ['I en by nära bergen', 'I en stor stad', 'Vid havet', 'Utomlands'], answer: 0 },
        { q: 'Vad hände för fem år sedan?', options: ['Familjen flyttade till staden', 'Personen började skolan', 'Mormodern dog', 'De reste utomlands'], answer: 0 },
      ],
    },
    d: {
      title: 'Att minnas sin barndom',
      lines: [
        ['Ana', 'Wo hast du gewohnt, als du klein warst?', 'Var bodde du när du var liten?'],
        ['Luis', 'Ich wohnte in einem kleinen Dorf. Es war sehr ruhig.', 'Jag bodde i en liten by. Det var mycket lugnt.'],
        ['Ana', 'Was hast du im Sommer gemacht?', 'Vad gjorde du på somrarna?'],
        ['Luis', 'Ich habe mit meinen Cousins im Fluss gebadet.', 'Jag badade i floden med mina kusiner.'],
        ['Ana', 'Und wann bist du umgezogen?', 'Och när flyttade du?'],
        ['Luis', 'Als ich zwölf war. Am Anfang war es schwierig.', 'När jag var tolv. I början var det svårt.'],
      ],
    },
    pr: [
      ['präteritum', 'Ändelsen -te uttalas tydligt: ich wohn-te.'],
      ['r i slutet', 'R i ordslut uttalas ofta som ett svagt a-ljud: "Vater".'],
      ['vokaler', 'Långa och korta vokaler skiljer ord: "Stadt" och "Staat".'],
    ],
    c: [
      ['By och stad', 'Många tyska byar har färre invånare idag, medan storstäderna växer.'],
      ['Marknader', 'Veckomarknaden är fortfarande en viktig mötesplats i många städer.'],
    ],
    pit: [
      ['Att präteritum och perfekt alltid kan bytas.', 'Perfekt dominerar i tal, präteritum i skriftlig berättande text.'],
      ['Att alla verb är regelbundna i präteritum.', 'Sein, haben och werden är oregelbundna: war, hatte, wurde.'],
      ['Att "damals" betyder "ibland".', 'Damals betyder på den tiden, inte ibland.'],
    ],
    wr: [
      ['Skriv en berättelse om en plats du minns från barndomen.', 'Als ich klein war, wohnte ich in einem ruhigen Dorf. Ich spielte auf dem Platz mit meinen Freunden. Meine Großmutter machte uns eine Brotzeit. Damals war alles einfacher.'],
      ['Skriv ett kort brev till en vän om en resa du minns.', 'Hallo Ana! Letzten Sommer bin ich nach Berlin gereist. Als wir ankamen, war es warm und wir sind in den Park gegangen. Am Abend haben wir in einem kleinen Restaurant gegessen. Es war unvergesslich.'],
    ],
  },

  forts2: {
    w: [
      ['Entwicklung', 'utveckling'], ['Herausforderung', 'utmaning'], ['Lösung', 'lösning'],
      ['Vorteil', 'fördel'], ['Nachteil', 'nackdel'], ['trotz', 'trots'],
      ['außerdem', 'dessutom'], ['zum Beispiel', 'till exempel'], ['dagegen', 'däremot'],
      ['ich sollte', 'jag borde'], ['ich könnte', 'jag skulle kunna'], ['vielleicht', 'kanske'],
      ['lernen', 'lära sig'], ['verbessern', 'förbättra'], ['erreichen', 'uppnå'],
      ['Ziel', 'mål'], ['Anstrengung', 'ansträngning'], ['Ergebnis', 'resultat'],
      ['Gesellschaft', 'samhälle'], ['Generation', 'generation'],
    ],
    p: [
      ['Wir sollten mehr im Unterricht sprechen.', 'Vi borde prata mer i undervisningen.'],
      ['Man könnte das Handy zum Lernen nutzen.', 'Man skulle kunna använda mobilen för att lära sig.'],
      ['Trotz der Schwierigkeiten haben wir das Ziel erreicht.', 'Trots svårigheterna nådde vi målet.'],
      ['Dagegen bevorzugen andere das Lernen in Gruppen.', 'Däremot föredrar andra att studera i grupper.'],
      ['Außerdem ist es wichtig, anderen zuzuhören.', 'Dessutom är det viktigt att lyssna på andra.'],
      ['Ich denke, dass Technik Vor- und Nachteile hat.', 'Jag tror att teknik har fördelar och nackdelar.'],
      ['Wenn ich mehr Zeit hätte, würde ich eine andere Sprache lernen.', 'Om jag hade mer tid skulle jag lära mig ett annat språk.'],
      ['Meiner Meinung nach bringt Anstrengung Ergebnisse.', 'Enligt min åsikt ger ansträngning resultat.'],
    ],
    g: [
      {
        title: 'Konjunktiv II',
        rule: 'Konjunktiv II (ich würde lernen, ich hätte, ich könnte) används för artiga önskemål och hypotetiska resonemang.',
        examples: [['ich würde reisen', 'jag skulle resa'], ['wir könnten anfangen', 'vi skulle kunna börja'], ['du solltest dich ausruhen', 'du borde vila']],
      },
      {
        title: 'Villkorliga satser med wenn',
        rule: 'Verkliga villkor: wenn ich Zeit habe, komme ich. Hypotetiska villkor: wenn ich Zeit hätte, würde ich kommen.',
        examples: [['wenn ich Zeit habe, komme ich', 'om jag har tid kommer jag'], ['wenn ich Zeit hätte, würde ich kommen', 'om jag hade tid skulle jag komma']],
      },
    ],
    v: [
      { inf: 'können', sv: 'kunna', forms: [['ich könnte', 'jag skulle kunna'], ['du könntest', 'du skulle kunna'], ['wir könnten', 'vi skulle kunna']] },
      { inf: 'sollen', sv: 'böra', forms: [['ich sollte', 'jag borde'], ['du solltest', 'du borde'], ['wir sollten', 'vi borde']] },
    ],
    r: {
      title: 'Sprachen lernen heute',
      text: ['Heute lernen viele Menschen Sprachen mit Apps und Videos.', 'Meiner Meinung nach hat die Technik Vorteile: Man kann üben, wann man will, und verschiedene Akzente hören.', 'Dagegen hat sie auch Nachteile, denn Gespräche mit echten Menschen bleiben notwendig.', 'Deshalb sollten wir digitale Werkzeuge mit Gesprächen von Angesicht zu Angesicht kombinieren.'],
      sv: ['Idag lär sig många språk med appar och videor.', 'Enligt min åsikt har tekniken fördelar: man kan öva när man vill och höra olika accenter.', 'Däremot har den också nackdelar, eftersom samtal med riktiga människor förblir nödvändiga.', 'Därför borde vi kombinera digitala verktyg med samtal ansikte mot ansikte.'],
      questions: [
        { q: 'Vilken fördel nämns med tekniken?', options: ['Man kan öva när man vill', 'Man behöver inte grammatik', 'Det är alltid gratis', 'Man slipper prata'], answer: 0 },
        { q: 'Vad föreslår texten?', options: ['Kombinera appar med riktiga samtal', 'Sluta använda appar', 'Bara läsa böcker', 'Sluta prata med folk'], answer: 0 },
      ],
    },
    d: {
      title: 'Diskussion om mobilen i skolan',
      lines: [
        ['Ana', 'Findest du, dass wir das Handy im Unterricht nutzen sollten?', 'Tycker du att vi borde använda mobilen i undervisningen?'],
        ['Luis', 'Man könnte es für Informationen nutzen, aber es lenkt ab.', 'Man skulle kunna använda den för information, men den distraherar.'],
        ['Ana', 'Ich stimme zu. Außerdem gibt es andere Werkzeuge.', 'Jag håller med. Dessutom finns det andra verktyg.'],
        ['Luis', 'Dagegen nutzen es einige Lehrer gut.', 'Däremot använder vissa lärare den bra.'],
        ['Ana', 'Dann ist die Lösung, klare Regeln zu haben.', 'Då är lösningen att ha tydliga regler.'],
        ['Luis', 'Ja, und zu lernen, uns zu konzentrieren.', 'Ja, och att lära oss koncentrera oss.'],
      ],
    },
    pr: [
      ['konjunktiv II', 'Umljudet i könnte och hätte visar att det är en hypotetisk form.'],
      ['betoning', 'Sammansatta ord har betoning på första delen: HANDy, SCHULbuch.'],
      ['r', 'R i halsen är vanligt i stora delar av Tyskland.'],
    ],
    c: [
      ['Digitala klassrum', 'Många tyska skolor har regler för mobiltelefoner, och reglerna skiljer sig mellan delstaterna.'],
      ['Utbildning', 'Utbildning är ett delstatsansvar i Tyskland, vilket gör att skolsystemen skiljer sig åt.'],
    ],
    pit: [
      ['Att konjunktiv II är samma sak som futurum.', 'Konjunktiv II uttrycker hypotetiska eller artiga handlingar, futurum uttrycker framtid.'],
      ['Att "wenn" alltid tar konjunktiv II.', 'Verkliga villkor tar presens. Konjunktiv II används i hypotetiska villkor.'],
      ['Att argument fungerar utan bindeord.', 'Bindeord som dagegen och außerdem visar hur argumenten hänger ihop.'],
    ],
    wr: [
      ['Skriv en argumenterande text om teknik i skolan.', 'Meiner Meinung nach kann Technik im Unterricht helfen, obwohl sie manchmal ablenkt. Man könnte sie mit klaren Regeln nutzen. Außerdem sollten wir digitale Werkzeuge mit echten Gesprächen kombinieren.'],
      ['Skriv ett brev till en vän där du föreslår hur ni kan träna språk tillsammans.', 'Hallo Ana! Wie wäre es, wenn wir einmal pro Woche Deutsch üben? Wir könnten eine Serie schauen und darüber sprechen. Außerdem sollten wir kleine Texte schreiben. Was denkst du?'],
    ],
  },

  fordj1: {
    w: [
      ['obwohl', 'även om'], ['während', 'medan'], ['deshalb', 'därför'],
      ['zusammenfassend', 'sammanfattningsvis'], ['es ist zu betonen', 'det bör betonas'],
      ['Ungleichheit', 'ojämlikhet'], ['Beteiligung', 'deltagande'], ['Rechte', 'rättigheter'],
      ['Freiheit', 'frihet'], ['Identität', 'identitet'], ['Migration', 'migration'],
      ['nachhaltig', 'hållbar'], ['Konsum', 'konsumtion'], ['Einfluss', 'inflytande'],
      ['Tradition', 'tradition'], ['Gewohnheit', 'sedvänja'], ['Wert', 'värde'],
      ['Risiko', 'risk'], ['Vorteil', 'fördel'], ['Herausforderung', 'utmaning'],
    ],
    p: [
      ['Es ist zu betonen, dass die Beteiligung junger Menschen zugenommen hat.', 'Det bör betonas att ungas deltagande har ökat.'],
      ['Obwohl es Fortschritte gibt, bleibt die Ungleichheit eine Herausforderung.', 'Även om det finns framsteg är ojämlikheten fortfarande en utmaning.'],
      ['Während einige den lokalen Konsum verteidigen, bevorzugen andere das Billigste.', 'Medan några försvarar lokal konsumtion föredrar andra det billigaste.'],
      ['Zusammenfassend ist die Debatte komplex.', 'Sammanfattningsvis är debatten komplex.'],
      ['Rechte und Pflichten gehören zusammen.', 'Rättigheter och skyldigheter hör ihop.'],
      ['Migration beeinflusst die kulturelle Identität.', 'Migration påverkar den kulturella identiteten.'],
      ['Eine nachhaltige Entwicklung ist notwendig.', 'En hållbar utveckling är nödvändig.'],
      ['Tradition ist nicht statisch, sie verändert sich mit der Gesellschaft.', 'Traditionen är inte statisk, den förändras med samhället.'],
    ],
    g: [
      {
        title: 'Passiv',
        rule: 'Passiv bildas med werden + participium: Das Problem wird diskutiert. Passiv används när handlingen är viktigare än den som utför den.',
        examples: [['das Problem wird diskutiert', 'problemet diskuteras'], ['die Regeln wurden geändert', 'reglerna ändrades'], ['es kann verbessert werden', 'det kan förbättras']],
      },
      {
        title: 'Bisatser och bindeord',
        rule: 'Bindeord som obwohl, während, weil och deshalb bygger sammanhängande resonemang. I bisatser står det böjda verbet sist.',
        examples: [['obwohl es schwierig ist, versuche ich es', 'även om det är svårt försöker jag'], ['während wir warten, lesen wir', 'medan vi väntar läser vi'], ['deshalb müssen wir handeln', 'därför måste vi handla']],
      },
    ],
    v: [
      { inf: 'werden', sv: 'bli', forms: [['ich werde', 'jag blir'], ['du wirst', 'du blir'], ['es wird', 'det blir']] },
      { inf: 'versuchen', sv: 'försöka', forms: [['ich versuche', 'jag försöker'], ['du versuchst', 'du försöker'], ['er versucht', 'han försöker']] },
    ],
    r: {
      title: 'Jugend und Beteiligung',
      text: ['In den letzten Jahren hat die Beteiligung junger Menschen in Vereinen und lokalen Projekten zugenommen.', 'Es ist zu betonen, dass viele Initiativen in sozialen Medien entstehen und später zu konkreten Aktionen werden.', 'Obwohl einige denken, dass sich Jugendliche wenig für Politik interessieren, zeigen die Daten etwas anderes.', 'Zusammenfassend ist die Beteiligung junger Menschen vielfältig und verändert sich je nach Kontext.'],
      sv: ['De senaste åren har ungas deltagande i föreningar och lokala projekt ökat.', 'Det bör betonas att många initiativ uppstår i sociala medier och senare blir konkreta handlingar.', 'Även om en del tror att unga intresserar sig lite för politik visar data något annat.', 'Sammanfattningsvis är ungas deltagande mångsidigt och förändras beroende på sammanhang.'],
      questions: [
        { q: 'Var uppstår många initiativ enligt texten?', options: ['I sociala medier', 'I förbundsdagen', 'I skolan', 'I kyrkan'], answer: 0 },
        { q: 'Vad visar data om ungas politiska intresse?', options: ['Att det är större än många tror', 'Att det helt försvunnit', 'Att det bara finns i Berlin', 'Att det inte går att mäta'], answer: 0 },
      ],
    },
    d: {
      title: 'Samtal om samhällsengagemang',
      lines: [
        ['Ana', 'Glaubst du, dass sich junge Menschen in der Gesellschaft engagieren?', 'Tror du att unga engagerar sig i samhället?'],
        ['Luis', 'Ja, aber auf unterschiedliche Weise. Zum Beispiel in sozialen Medien.', 'Ja, men på olika sätt. Till exempel i sociala medier.'],
        ['Ana', 'Es ist wichtig, dass wir unsere Meinungen ausdrücken können.', 'Det är viktigt att vi kan uttrycka våra åsikter.'],
        ['Luis', 'Ich stimme zu. Weil wir in einer Demokratie leben, müssen wir teilnehmen.', 'Jag håller med. Eftersom vi lever i en demokrati måste vi delta.'],
        ['Ana', 'Während einige Petitionen unterschreiben, organisieren andere Veranstaltungen.', 'Medan några skriver under namninsamlingar organiserar andra evenemang.'],
        ['Luis', 'Zusammenfassend gibt es viele Möglichkeiten, sich zu engagieren.', 'Sammanfattningsvis finns det många sätt att engagera sig.'],
      ],
    },
    pr: [
      ['passiv', 'I passiv ligger betoningen ofta på participiet: disku-TIERT.'],
      ['bisatser', 'Bisatser har ofta lägre röstläge och verbet sist.'],
      ['vokaler', 'Långa vokaler markeras ofta med dubbelteckning: "Staat".'],
    ],
    c: [
      ['Föreningsliv', 'Vereine är en viktig del av det tyska samhället, särskilt idrottsföreningar.'],
      ['Demokrati', 'Tyskland är en förbundsrepublik med förbundsdag och delstater med eget ansvar.'],
    ],
    pit: [
      ['Att passiv bara används i formella texter.', 'Passiv används också i vardagligt språk när handlingen är det viktiga.'],
      ['Att bindeord kan bytas utan att betydelsen ändras.', 'Bindeord signalerar olika relationer: orsak, motsättning, villkor.'],
      ['Att en tradition är oförändrad.', 'Traditioner förändras och blandas, och detsamma gäller språkbruket.'],
    ],
    wr: [
      ['Skriv en kort utredande text om ungas samhällsengagemang.', 'In den letzten Jahren hat sich die Beteiligung junger Menschen verändert. Es ist zu betonen, dass viele Initiativen in sozialen Medien entstehen. Obwohl einige das Gegenteil denken, zeigen die Daten ein echtes Interesse. Zusammenfassend gibt es viele Formen der Beteiligung.'],
      ['Skriv ett debattinlägg om hållbar konsumtion.', 'Meiner Meinung nach müssen wir nachhaltiger konsumieren. Obwohl es schwierig ist, unsere Gewohnheiten zu ändern, ist es wichtig, an die Zukunft zu denken. Deshalb sollten wir lokale Produkte wählen und den Konsum reduzieren.'],
    ],
  },

  fordj2: {
    w: [
      ['Argument', 'argument'], ['Gegenargument', 'motargument'], ['Position', 'ständpunkt'],
      ['Beleg', 'belägg'], ['Quelle', 'källa'], ['Glaubwürdigkeit', 'tillförlitlighet'],
      ['Vorurteil', 'fördom'], ['Stereotyp', 'stereotyp'], ['Vielfalt', 'mångfald'],
      ['Ungleichheit', 'ojämlikhet'], ['Politik', 'politik'], ['Staatsbürgerschaft', 'medborgarskap'],
      ['Globalisierung', 'globalisering'], ['Umwelt', 'miljö'], ['Verbraucher', 'konsument'],
      ['Verantwortung', 'ansvar'], ['Alternative', 'alternativ'], ['Folge', 'konsekvens'],
      ['kurzfristig', 'på kort sikt'], ['langfristig', 'på lång sikt'],
    ],
    p: [
      ['Einerseits schafft der Tourismus Arbeitsplätze.', 'Å ena sidan skapar turismen arbeten.'],
      ['Andererseits kann er die Umwelt schädigen.', 'Å andra sidan kan den skada miljön.'],
      ['Die Daten zeigen, dass der Konsum gestiegen ist.', 'Data visar att konsumtionen har ökat.'],
      ['Man muss andere Perspektiven berücksichtigen.', 'Man måste ta hänsyn till andra perspektiv.'],
      ['Ich stimme dieser Aussage nicht zu.', 'Jag håller inte med om det påståendet.'],
      ['Das hat langfristige Folgen.', 'Det får konsekvenser på lång sikt.'],
      ['Es ist die Verantwortung aller, die Umwelt zu schützen.', 'Det är allas ansvar att skydda miljön.'],
      ['Zusammenfassend brauchen wir nachhaltige Lösungen.', 'Sammanfattningsvis behöver vi hållbara lösningar.'],
    ],
    g: [
      {
        title: 'Relativsatser',
        rule: 'Relativsatser inleds med der, die, das eller wo och bygger ut ett substantiv: die Menschen, die hier leben.',
        examples: [['die Menschen, die hier leben', 'människorna som bor här'], ['die Stadt, wo ich geboren bin', 'staden där jag föddes'], ['das Problem, das wir diskutieren', 'problemet som vi diskuterar']],
      },
      {
        title: 'Opersonliga uttryck',
        rule: 'Uttryck som "man sagt" och "es ist notwendig" gör texten formell och flyttar fokus från avsändaren.',
        examples: [['man sagt, dass die Preise steigen', 'det sägs att priserna stiger'], ['es ist notwendig, den Konsum zu reduzieren', 'det är nödvändigt att minska konsumtionen'], ['es kann verbessert werden', 'det kan förbättras']],
      },
    ],
    v: [
      { inf: 'sagen', sv: 'säga', forms: [['ich sage', 'jag säger'], ['du sagst', 'du säger'], ['man sagt', 'man säger']] },
      { inf: 'brauchen', sv: 'behöva', forms: [['ich brauche', 'jag behöver'], ['du brauchst', 'du behöver'], ['wir brauchen', 'vi behöver']] },
    ],
    r: {
      title: 'Tourismus und Nachhaltigkeit',
      text: ['Der Tourismus ist eine der wichtigsten Einnahmequellen in vielen Regionen Deutschlands und Österreichs.', 'Einerseits schafft er Arbeitsplätze und verbessert die Infrastruktur; andererseits kann er die Umwelt schädigen und die Mieten erhöhen.', 'Die Daten zeigen, dass einige Städte die Zahl der Touristen begrenzt haben.', 'Zusammenfassend brauchen wir nachhaltige Lösungen, die die Einwohner berücksichtigen.'],
      sv: ['Turismen är en av de viktigaste inkomstkällorna i många regioner i Tyskland och Österrike.', 'Å ena sidan skapar den arbeten och förbättrar infrastrukturen; å andra sidan kan den skada miljön och höja hyrorna.', 'Data visar att vissa städer har begränsat antalet turister.', 'Sammanfattningsvis behöver vi hållbara lösningar som tar hänsyn till invånarna.'],
      questions: [
        { q: 'Vilken nackdel nämns med turismen?', options: ['Den kan skada miljön och höja hyror', 'Den ger inga arbeten', 'Den minskar befolkningen', 'Den stänger skolor'], answer: 0 },
        { q: 'Vad har vissa städer gjort?', options: ['Begränsat antalet turister', 'Byggt fler hotell', 'Sänkt skatterna', 'Stängt stränder'], answer: 0 },
      ],
    },
    d: {
      title: 'Debatt om turism',
      lines: [
        ['Ana', 'Findest du, dass der Tourismus positiv für die Stadt ist?', 'Tycker du att turismen är positiv för staden?'],
        ['Luis', 'Einerseits ja, weil er Arbeitsplätze schafft. Andererseits steigen die Mieten.', 'Å ena sidan ja, eftersom den skapar arbeten. Å andra sidan stiger hyrorna.'],
        ['Ana', 'Die Daten zeigen, dass viele Menschen umgezogen sind.', 'Data visar att många har flyttat.'],
        ['Luis', 'Dann müssen wir nachhaltige Alternativen suchen.', 'Då måste vi söka hållbara alternativ.'],
        ['Ana', 'Ich stimme zu, aber es ist die Verantwortung aller.', 'Jag håller med, men det är allas ansvar.'],
        ['Luis', 'Zusammenfassend brauchen wir klare Regeln.', 'Sammanfattningsvis behöver vi tydliga regler.'],
      ],
    },
    pr: [
      ['relativsatser', 'Relativsatser uttalas i ett sammanhang utan paus: "die Menschen, die hier leben".'],
      ['man', 'Man uttalas med kort a och används ofta i stället för vi eller folk.'],
      ['formellt tal', 'I formella sammanhang undviks utfyllnadsord och talspråkliga förkortningar.'],
    ],
    c: [
      ['Turism', 'Turismen är en stor del av ekonomin i många tyska och österrikiska regioner.'],
      ['Bostadsmarknad', 'I städer som Berlin och München har hyrorna stigit kraftigt, vilket påverkar unga särskilt hårt.'],
    ],
    pit: [
      ['Att en källa är trovärdig bara för att den är känd.', 'Källans syfte, avsändare och belägg måste granskas.'],
      ['Att einerseits och andererseits betyder samma sak.', 'De markerar två sidor av samma fråga och behövs för att väga argument.'],
      ['Att opersonliga uttryck är onödiga.', 'De används för att skriva formellt och undvika att peka ut en person.'],
    ],
    wr: [
      ['Skriv en argumenterande text om turismens effekter i en stad.', 'Der Tourismus hat Vorteile und Nachteile. Einerseits schafft er Arbeitsplätze; andererseits kann er die Umwelt schädigen. Die Daten zeigen, dass die Mieten gestiegen sind. Zusammenfassend brauchen wir nachhaltige Lösungen.'],
      ['Skriv en utredande text om källkritik i sociala medier.', 'Heute bekommen wir viele Informationen in sozialen Medien. Man muss die Quelle und die Daten prüfen. Man sagt, dass Jugendliche wenig lesen, aber die Daten zeigen etwas anderes. Zusammenfassend muss man nachdenken, bevor man teilt.'],
    ],
  },

  fordj3: {
    w: [
      ['Nuance', 'nyans'], ['Register', 'register'], ['Metapher', 'metafor'], ['Ironie', 'ironi'],
      ['Erzähler', 'berättare'], ['Figur', 'personage'], ['Handlung', 'handling'],
      ['Epoche', 'epok'], ['Strömung', 'strömning'], ['Werk', 'verk'], ['Autor', 'författare'],
      ['Gesellschaft', 'samhälle'], ['Debatte', 'debatt'], ['Diskurs', 'diskurs'],
      ['Identität', 'identitet'], ['Zugehörigkeit', 'tillhörighet'], ['Exil', 'exil'],
      ['Erinnerung', 'minne'], ['Engagement', 'engagemang'], ['Meinungsfreiheit', 'yttrandefrihet'],
    ],
    p: [
      ['Der Autor nutzt Ironie, um die Gesellschaft zu kritisieren.', 'Författaren använder ironi för att kritisera samhället.'],
      ['Der Roman spiegelt den Konflikt zwischen Tradition und Moderne.', 'Romanen speglar konflikten mellan tradition och modernitet.'],
      ['Der Erzähler ist unzuverlässig, was den Leser zum Interpretieren zwingt.', 'Berättaren är opålitlig, vilket tvingar läsaren att tolka.'],
      ['Das Ende lässt sich auf verschiedene Weise interpretieren.', 'Slutet kan tolkas på olika sätt.'],
      ['Die Erinnerungskultur bleibt ein zentrales Thema.', 'Minneskulturen är fortfarande ett centralt tema.'],
      ['Meines Erachtens regt der Text zum Nachdenken an.', 'Enligt min bedömning uppmanar texten till eftertanke.'],
      ['Es handelt sich um eine Frage der Meinungsfreiheit.', 'Det handlar om en fråga om yttrandefrihet.'],
      ['Letztlich stellt das Werk unsere Gewissheiten infrage.', 'I slutändan ifrågasätter verket våra säkerheter.'],
    ],
    g: [
      {
        title: 'Konjunktiv II i förfluten tid och nyanser',
        rule: 'Konjunktiv II i förfluten tid (ich hätte gelesen, ich wäre gegangen) används i hypotetiska resonemang om det som inte blev av.',
        examples: [['wenn ich Zeit gehabt hätte, hätte ich mehr gelesen', 'om jag hade haft tid skulle jag ha läst mer'], ['als ob nichts passiert wäre', 'som om ingenting hade hänt'], ['ich würde gern etwas hinzufügen', 'jag skulle gärna tillägga något']],
      },
      {
        title: 'Stil och register',
        rule: 'Formellt register använder fullständiga meningar, opersonliga uttryck och precisa bindeord. Informellt register använder kortare meningar och direkta tilltal.',
        examples: [['dennoch zeigen die Daten das Gegenteil', 'icke desto mindre visar data motsatsen'], ['sag mal, was denkst du?', 'säg, vad tycker du?']],
      },
    ],
    v: [
      { inf: 'haben', sv: 'ha', forms: [['ich hätte', 'jag skulle ha'], ['du hättest', 'du skulle ha'], ['er hätte', 'han skulle ha']] },
      { inf: 'sein', sv: 'vara', forms: [['ich wäre', 'jag skulle vara'], ['du wärst', 'du skulle vara'], ['er wäre', 'han skulle vara']] },
    ],
    r: {
      title: 'Erinnerung in der Literatur',
      text: ['In der deutschsprachigen Gegenwartsliteratur ist die Erinnerung ein wiederkehrendes Thema.', 'Viele Romane untersuchen, wie Familien Erinnerungen und Schweigen von einer Generation an die nächste weitergeben.', 'Der Erzähler ist nicht immer zuverlässig: Manchmal lässt er Informationen aus und zwingt den Leser, den Sinn selbst zu konstruieren.', 'Diese Werke lassen sich als Einladung verstehen, über Meinungsfreiheit und Identität nachzudenken.'],
      sv: ['I den tyskspråkiga samtidslitteraturen är minnet ett återkommande tema.', 'Många romaner undersöker hur familjer för vidare minnen och tystnader från en generation till nästa.', 'Berättaren är inte alltid tillförlitlig: ibland utelämnar hen information och tvingar läsaren att själv bygga betydelsen.', 'Dessa verk kan förstås som en inbjudan att reflektera över yttrandefrihet och identitet.'],
      questions: [
        { q: 'Vilket tema är återkommande?', options: ['Minne', 'Rymden', 'Ekonomi', 'Sport'], answer: 0 },
        { q: 'Vad gör den opålitlige berättaren?', options: ['Utelämnar information', 'Förklarar allt', 'Skriver i jagform', 'Använder bara dialog'], answer: 0 },
      ],
    },
    d: {
      title: 'Litteratursamtal',
      lines: [
        ['Ana', 'Wie fandest du das Ende des Romans?', 'Vad tyckte du om romanens slut?'],
        ['Luis', 'Ich fand es mehrdeutig. Der Erzähler ist unzuverlässig.', 'Jag tyckte att det var tvetydigt. Berättaren är opålitlig.'],
        ['Ana', 'Man kann es auf verschiedene Weise interpretieren.', 'Det kan tolkas på olika sätt.'],
        ['Luis', 'Meines Erachtens kritisiert die Autorin das Schweigen in der Familie.', 'Enligt min bedömning kritiserar författaren tystnaden i familjen.'],
        ['Ana', 'Wenn ich einen Satz wählen müsste, würde ich den letzten wählen.', 'Om jag måste välja en mening skulle jag välja den sista.'],
        ['Luis', 'Letztlich ist es ein Werk, das zum Nachdenken anregt.', 'I slutändan är det ett verk som uppmanar till eftertanke.'],
      ],
    },
    pr: [
      ['konjunktiv II', 'Umljudet i hätte och wäre visar hypotetisk form.'],
      ['betoning i sammansatta ord', 'Sammansatta ord har betoning på första delen: ERinnerung, MEINungsfreiheit.'],
      ['vokaler', 'Korta och långa vokaler skiljer betydelse: "Stadt" och "Staat".'],
    ],
    c: [
      ['Litteratur', 'Tyskspråkig litteratur rymmer allt från Goethe till samtida författare som skriver om minne och identitet.'],
      ['Yttrandefrihet', 'Debatten om yttrandefrihet är livlig och knyter an till både historia och demokrati.'],
    ],
    pit: [
      ['Att en tolkning är samma sak som en åsikt.', 'En tolkning ska motiveras med belägg i texten.'],
      ['Att formellt språk alltid är bättre.', 'Registret ska passa situationen. Formellt språk i ett samtal kan låta stelt.'],
      ['Att konjunktiv II är en ren grammatisk detalj.', 'Konjunktiv II bär betydelse: önskan, hypotetiska villkor och artighet.'],
    ],
    wr: [
      ['Skriv en kort litterär analys av ett tema i en text du läst.', 'In diesem Roman ist die Erinnerung ein zentrales Thema. Der Erzähler ist unzuverlässig und lässt Informationen aus. Man kann das Ende als Kritik am Schweigen der Familie interpretieren. Letztlich regt das Werk zum Nachdenken über Identität an.'],
      ['Skriv en argumenterande text om yttrandefrihetens gränser.', 'Die Meinungsfreiheit ist ein Grundrecht, aber sie hat Grenzen. Meines Erachtens muss man zwischen Kritik und Angriff unterscheiden. Wenn wir eine offene Gesellschaft wollen, müssen wir mit Respekt und mit Fakten debattieren.'],
    ],
  },
};
