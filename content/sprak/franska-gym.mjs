// Franska – gymnasiet, de sju Gy25-nivåerna.
// Samma fältnycklar som spanska.mjs.

export const franskaGym = {
  nyb1: {
    w: [
      ['bonjour', 'god dag'], ['bonsoir', 'god kväll'], ['merci beaucoup', 'tack så mycket'],
      ['excusez-moi', 'ursäkta mig'], ['s’il vous plaît', 'snälla'], ['monsieur', 'herre'],
      ['madame', 'fru'], ['professeur', 'lärare'], ['étudiant', 'student'], ['numéro', 'nummer'],
      ['adresse', 'adress'], ['téléphone', 'telefon'], ['magasin', 'affär'], ['café', 'café'],
      ['addition', 'nota'], ['gauche', 'vänster'], ['droite', 'höger'], ['près', 'nära'],
      ['loin', 'långt'], ['aujourd’hui', 'idag'],
    ],
    p: [
      ['Bonjour, comment allez-vous ?', 'God dag, hur mår ni?'],
      ['Je m’appelle Ana et je suis étudiante.', 'Jag heter Ana och är student.'],
      ['Pouvez-vous répéter, s’il vous plaît ?', 'Kan ni upprepa, tack?'],
      ['Combien ça coûte ?', 'Hur mycket kostar det?'],
      ['L’addition, s’il vous plaît.', 'Notan, tack.'],
      ['Où est la gare ?', 'Var ligger stationen?'],
      ['Je ne parle pas beaucoup français.', 'Jag talar inte mycket franska.'],
      ['Merci beaucoup pour votre aide.', 'Tack så mycket för er hjälp.'],
    ],
    g: [
      {
        title: 'Formellt och informellt tilltal',
        rule: 'Tu används med vänner och jämnåriga, vous i formella situationer och till flera personer. Verbformen följer tilltalet: comment vas-tu? och comment allez-vous?',
        examples: [['comment vas-tu ?', 'hur mår du? (informellt)'], ['comment allez-vous ?', 'hur mår ni? (formellt)'], ['tu es étudiant', 'du är student'], ['vous êtes professeur', 'ni är lärare']],
      },
      {
        title: 'Frågeord',
        rule: 'Qui (vem), que/quoi (vad), où (var), quand (när), comment (hur) och combien (hur mycket) inleder frågor.',
        examples: [['qu’est-ce que c’est ?', 'vad är det?'], ['où est la gare ?', 'var ligger stationen?'], ['quand part le train ?', 'när går tåget?'], ['combien ça coûte ?', 'hur mycket kostar det?']],
      },
    ],
    v: [
      { inf: 'être', sv: 'vara', forms: [['je suis', 'jag är'], ['vous êtes', 'ni är'], ['il est', 'han är']] },
      { inf: 'avoir', sv: 'ha', forms: [['j’ai', 'jag har'], ['vous avez', 'ni har'], ['il a', 'han har']] },
    ],
    r: {
      title: 'Au café',
      text: ['Ana entre dans un café près de la gare.', 'Elle commande un café et un sandwich au fromage.', 'Le serveur demande si elle veut autre chose et Ana dit non.', 'À la fin, elle paie par carte et remercie le serveur.'],
      sv: ['Ana går in på ett café nära stationen.', 'Hon beställer en kaffe och en ostsmörgås.', 'Kyparen frågar om hon vill ha något mer och Ana säger nej.', 'Till slut betalar hon med kort och tackar kyparen.'],
      questions: [
        { q: 'Vad beställer Ana?', options: ['Kaffe och en ostsmörgås', 'Te och tårta', 'Bara vatten', 'Ingenting'], answer: 0 },
        { q: 'Hur betalar hon?', options: ['Med kort', 'Med kontanter', 'Med mobil', 'Hon betalar inte'], answer: 0 },
      ],
    },
    d: {
      title: 'På caféet',
      lines: [
        ['Serveur', 'Bonjour, qu’est-ce que vous désirez ?', 'God dag, vad önskar ni?'],
        ['Ana', 'Un café et un sandwich, s’il vous plaît.', 'En kaffe och en smörgås, tack.'],
        ['Serveur', 'Autre chose ?', 'Något mer?'],
        ['Ana', 'Non merci. Combien ça coûte ?', 'Nej tack. Hur mycket kostar det?'],
        ['Serveur', 'Quatre euros.', 'Fyra euro.'],
        ['Ana', 'Voici. Merci beaucoup.', 'Varsågod. Tack så mycket.'],
      ],
    },
    pr: [
      ['nasaler', 'Franska har nasala vokaler som i bon, un och enfant.'],
      ['h', 'H uttalas aldrig i franska, oavsett var i ordet det står.'],
      ['liaison', 'Vous avez uttalas som ett ord, med s-ljudet bundet till vokalen.'],
    ],
    c: [
      ['Cafékulturen', 'På caféet sitter man ofta länge. Ett glas vatten följer med kaffet utan extra kostnad.'],
      ['Artighet', 'Att säga bonjour när man kommer in i en butik uppfattas som självklart och artigt.'],
    ],
    pit: [
      ['Att tu kan användas med alla.', 'Vous är säkrare i formella situationer och med personer man inte känner.'],
      ['Att franska frågor alltid har omvänd ordföljd.', 'Frågor kan bildas med intonation, med est-ce que eller med omvänd ordföljd.'],
      ['Att man måste säga je varje gång.', 'I snabbt tal och i svar utelämnas pronomen ofta.'],
    ],
    wr: [
      ['Skriv en kort presentation av dig själv med formellt tilltal.', 'Bonjour. Je m’appelle Ana et je suis étudiante. Je viens de Suède. Je ne parle pas beaucoup français, mais je veux apprendre. Merci beaucoup.'],
      ['Skriv en kort dialog där du beställer på ett café.', 'Bonjour, un café et un sandwich, s’il vous plaît. Combien ça coûte ? L’addition, s’il vous plaît. Merci beaucoup.'],
    ],
  },

  grund1: {
    w: [
      ['famille', 'familj'], ['grand-père', 'farfar/morfar'], ['grand-mère', 'farmor/mormor'],
      ['fils', 'son'], ['fille', 'dotter'], ['travail', 'arbete'], ['bureau', 'kontor'],
      ['lycée', 'gymnasieskola'], ['matière', 'skolämne'], ['emploi du temps', 'schema'],
      ['petit-déjeuner', 'frukost'], ['déjeuner', 'lunch'], ['dîner', 'middag'],
      ['tôt', 'tidigt'], ['tard', 'sent'], ['toujours', 'alltid'], ['presque', 'nästan'],
      ['assez', 'ganska'], ['trop', 'för mycket'], ['seulement', 'bara'],
    ],
    p: [
      ['Ma famille habite en banlieue.', 'Min familj bor i förorten.'],
      ['Tous les jours, je me lève à sept heures.', 'Varje dag går jag upp klockan sju.'],
      ['Après le lycée, je fais mes devoirs.', 'Efter gymnasiet gör jag läxorna.'],
      ['À quelle heure commence le cours ?', 'Vilken tid börjar lektionen?'],
      ['Normalement, je dîne avec ma famille.', 'Vanligtvis äter jag middag med min familj.'],
      ["J'aime beaucoup ma matière préférée.", 'Jag tycker mycket om mitt favoritämne.'],
      ['Le week-end, je dors tard.', 'På helgen sover jag till sent.'],
      ['Je n’arrive jamais en retard en cours.', 'Jag kommer aldrig sent till lektionen.'],
    ],
    g: [
      {
        title: 'Reflexiva verb i vardagen',
        rule: 'Reflexiva verb som se lever och se coucher böjs med pronomen: me, te, se, nous, vous, se. De beskriver ofta rutiner.',
        examples: [['je me lève', 'jag går upp'], ['tu te couches', 'du lägger dig'], ['il se lave', 'han tvättar sig'], ['nous nous habillons', 'vi klär på oss']],
      },
      {
        title: 'Tidsuttryck och klockslag',
        rule: 'Klockslag anges med "à" + siffra: à sept heures. Tidsuttryck som toujours och jamais placeras före verbet.',
        examples: [['à sept heures', 'klockan sju'], ['le matin', 'på morgonen'], ['tous les jours', 'varje dag'], ['le week-end', 'på helgen']],
      },
    ],
    v: [
      { inf: 'se lever', sv: 'gå upp', forms: [['je me lève', 'jag går upp'], ['tu te lèves', 'du går upp'], ['il se lève', 'han går upp']] },
      { inf: 'faire', sv: 'göra', forms: [['je fais', 'jag gör'], ['tu fais', 'du gör'], ['il fait', 'han gör']] },
      { inf: 'commencer', sv: 'börja', forms: [['je commence', 'jag börjar'], ['tu commences', 'du börjar'], ['il commence', 'han börjar']] },
    ],
    r: {
      title: 'Une journée normale',
      text: ['Je me lève à sept heures et je prends mon petit-déjeuner avec ma famille.', 'À huit heures, je vais au lycée en bus.', 'Après les cours, je fais mes devoirs et parfois j’étudie avec mon amie Lucie.', 'Le soir, je dîne avec mes parents et je me couche à onze heures.'],
      sv: ['Jag går upp klockan sju och äter frukost med min familj.', 'Klockan åtta åker jag till gymnasiet med buss.', 'Efter lektionerna gör jag läxorna och ibland studerar jag med min vän Lucie.', 'På kvällen äter jag middag med mina föräldrar och går och lägger mig klockan elva.'],
      questions: [
        { q: 'Hur tar personen sig till skolan?', options: ['Med buss', 'Med cykel', 'Till fots', 'Med bil'], answer: 0 },
        { q: 'När går personen och lägger sig?', options: ['Klockan elva', 'Klockan sju', 'Klockan åtta', 'Klockan nio'], answer: 0 },
      ],
    },
    d: {
      title: 'Om skoldagen',
      lines: [
        ['Prof', 'À quelle heure tu te lèves ?', 'Vilken tid går du upp?'],
        ['Ana', 'Je me lève à sept heures et je déjeune vite.', 'Jag går upp klockan sju och äter frukost snabbt.'],
        ['Prof', 'Et comment tu vas au lycée ?', 'Och hur tar du dig till gymnasiet?'],
        ['Ana', 'Je prends le bus. Ça prend vingt minutes.', 'Jag tar bussen. Det tar tjugo minuter.'],
        ['Prof', 'Qu’est-ce que tu fais après les cours ?', 'Vad gör du efter lektionerna?'],
        ['Ana', 'Je fais mes devoirs et ensuite je m’entraîne avec mon équipe.', 'Jag gör läxorna och sedan tränar jag med mitt lag.'],
      ],
    },
    pr: [
      ['e muet', 'Stumt e i slutet av ord uttalas oftast inte: une petit-e.'],
      ['liaison', 'Les élèves binds samman med ett s-ljud: "lézélève".'],
      ['betoning', 'Franska har betoning på sista stavelsen i en grupp ord, inte på enskilda ord.'],
    ],
    c: [
      ['Skolmat', 'Många skolor har en matsal där lunchen är en ordentlig måltid med flera rätter.'],
      ['Familjeliv', 'Det är vanligt att familjen äter middag tillsammans på kvällen.'],
    ],
    pit: [
      ['Att reflexiva verb inte behöver pronomen.', 'Pronomenet hör till verbet: je me lève, inte "je lève" när man menar att gå upp.'],
      ['Att klockslag uttrycks som i svenskan.', 'Franska använder "à" + siffra och har egna uttryck för halv och kvart.'],
      ['Att "faire" bara betyder göra.', 'Faire används också om väder (il fait froid) och i fasta uttryck.'],
    ],
    wr: [
      ['Skriv om din skoldag med minst sex meningar.', 'Je me lève à sept heures. Je prends mon petit-déjeuner et je vais au lycée en bus. Après les cours, je fais mes devoirs. Le soir, je dîne et je me couche à onze heures.'],
      ['Skriv ett meddelande till en klasskamrat om läxan.', 'Salut ! Tu as les devoirs de français ? Je fais les exercices cet après-midi. On peut étudier ensemble à cinq heures.'],
    ],
  },

  forts1: {
    w: [
      ['enfance', 'barndom'], ['souvenir', 'minne'], ['à l’époque', 'på den tiden'],
      ['quand j’étais petit', 'när jag var liten'], ['déménager', 'flytta'], ['rencontrer', 'lära känna'],
      ['perdre', 'förlora'], ['gagner', 'vinna'], ['match', 'match'], ['équipe', 'lag'],
      ['voyage', 'resa'], ['ville natale', 'hemstad'], ['ancien', 'gammal/före detta'],
      ['calme', 'lugn'], ['bruyant', 'bullrig'], ['je me souviens', 'jag minns'],
      ['autrefois', 'förr'], ['souvent', 'ofta'], ['parfois', 'ibland'], ['ensemble', 'tillsammans'],
    ],
    p: [
      ['Quand j’étais petit, j’habitais à la campagne.', 'När jag var liten bodde jag på landet.'],
      ['Je jouais souvent au football avec mes amis.', 'Jag spelade ofta fotboll med mina vänner.'],
      ['Je me souviens de ma première école.', 'Jag minns min första skola.'],
      ['À l’époque, tout était plus calme.', 'På den tiden var allt lugnare.'],
      ['Un jour, j’ai rencontré mon meilleur ami.', 'En dag lärde jag känna min bästa vän.'],
      ['Nous avons perdu le match, mais nous avons appris beaucoup.', 'Vi förlorade matchen, men vi lärde oss mycket.'],
      ['Après notre déménagement, tout a changé.', 'Efter vår flytt förändrades allt.'],
      ['C’était une expérience inoubliable.', 'Det var en oförglömlig erfarenhet.'],
    ],
    g: [
      {
        title: 'Imparfait: bakgrund och vanor',
        rule: 'Imparfait (je parlais, j’habitais) beskriver vanor, bakgrund och pågående tillstånd i det förflutna. Det används ofta tillsammans med passé composé.',
        examples: [['j’habitais à la campagne', 'jag bodde på landet'], ['je jouais chaque jour', 'jag spelade varje dag'], ['c’était très calme', 'det var mycket lugnt']],
      },
      {
        title: 'Imparfait och passé composé tillsammans',
        rule: 'Imparfait målar bakgrunden och passé composé berättar vad som hände. "Je lisais quand le téléphone a sonné" betyder att läsningen pågick när telefonen ringde.',
        examples: [['je lisais quand le téléphone a sonné', 'jag läste när telefonen ringde'], ["j'étudiais et soudain mon frère est entré", 'jag studerade och plötsligt kom min bror in']],
      },
    ],
    v: [
      { inf: 'habiter', sv: 'bo', forms: [['j’habitais', 'jag bodde'], ['tu habitais', 'du bodde'], ['il habitait', 'han bodde']] },
      { inf: 'jouer', sv: 'spela', forms: [['je jouais', 'jag spelade'], ['tu jouais', 'du spelade'], ['il jouait', 'han spelade']] },
      { inf: 'être', sv: 'vara', forms: [['j’étais', 'jag var'], ['tu étais', 'du var'], ['il était', 'han var']] },
    ],
    r: {
      title: 'Ma ville natale',
      text: ['Quand j’étais petit, j’habitais dans un village près de la montagne.', 'Je jouais sur la place avec mes amis et ma grand-mère préparait le goûter.', 'À l’époque, il y avait peu de magasins et tout le monde se connaissait.', 'Il y a cinq ans, ma famille a déménagé en ville et depuis, j’habite là.'],
      sv: ['När jag var liten bodde jag i en by nära berget.', 'Jag lekte på torget med mina vänner och min mormor gjorde mellanmål.', 'På den tiden fanns det få affärer och alla kände alla.', 'För fem år sedan flyttade min familj till staden och sedan dess bor jag där.'],
      questions: [
        { q: 'Var bodde personen som liten?', options: ['I en by nära berget', 'I en stor stad', 'Vid havet', 'Utomlands'], answer: 0 },
        { q: 'Vad hände för fem år sedan?', options: ['Familjen flyttade till staden', 'Personen började skolan', 'Mormodern dog', 'De reste utomlands'], answer: 0 },
      ],
    },
    d: {
      title: 'Att minnas sin barndom',
      lines: [
        ['Ana', 'Où est-ce que tu habitais quand tu étais petite ?', 'Var bodde du när du var liten?'],
        ['Luis', 'J’habitais dans un petit village. C’était très calme.', 'Jag bodde i en liten by. Det var mycket lugnt.'],
        ['Ana', 'Qu’est-ce que tu faisais en été ?', 'Vad gjorde du på somrarna?'],
        ['Luis', 'Je nageais dans la rivière avec mes cousins.', 'Jag badade i floden med mina kusiner.'],
        ['Ana', 'Et quand est-ce que tu as déménagé ?', 'Och när flyttade du?'],
        ['Luis', 'Quand j’avais douze ans. C’était difficile au début.', 'När jag var tolv. Det var svårt i början.'],
      ],
    },
    pr: [
      ['imparfait', 'Ändelsen -ais uttalas som ett öppet e: j’habitais låter som "jabitè".'],
      ['nasaler', 'an, en, in och on är nasala: enfant, temps, vin, bon.'],
      ['stumt e', 'I snabbt tal faller stumt e bort: "je n(e) sais pas".'],
    ],
    c: [
      ['By och stad', 'Många franska byar har färre invånare idag, medan storstäderna växer.'],
      ['Marknader', 'Den lokala marknaden är fortfarande en viktig mötesplats i många städer.'],
    ],
    pit: [
      ['Att imparfait och passé composé kan användas hur som helst.', 'Imparfait beskriver vanor och bakgrund, passé composé avslutade händelser.'],
      ['Att imparfait bildas från presens.', 'Imparfait bildas från nous-formen utan -ons plus ändelserna -ais, -ais, -ait, -ions, -iez, -aient.'],
      ['Att "autrefois" betyder "ibland".', 'Autrefois betyder förr, inte ibland.'],
    ],
    wr: [
      ['Skriv en berättelse om en plats du minns från barndomen.', 'Quand j’étais petit, j’habitais dans un village tranquille. Je jouais sur la place avec mes amis. Ma grand-mère préparait le goûter. À l’époque, tout était plus simple.'],
      ['Skriv ett kort brev till en vän om en resa du minns.', 'Salut Ana ! L’été dernier, j’ai voyagé à Nice. Quand nous sommes arrivés, il faisait chaud et nous sommes allés à la plage. Nous avons mangé une spécialité locale. C’était inoubliable.'],
    ],
  },

  forts2: {
    w: [
      ['développement', 'utveckling'], ['défi', 'utmaning'], ['solution', 'lösning'],
      ['avantage', 'fördel'], ['inconvénient', 'nackdel'], ['malgré', 'trots'],
      ['de plus', 'dessutom'], ['par exemple', 'till exempel'], ['en revanche', 'däremot'],
      ['je devrais', 'jag borde'], ['je pourrais', 'jag skulle kunna'], ['peut-être', 'kanske'],
      ['apprendre', 'lära sig'], ['améliorer', 'förbättra'], ['réussir', 'lyckas'],
      ['objectif', 'mål'], ['effort', 'ansträngning'], ['résultat', 'resultat'],
      ['société', 'samhälle'], ['génération', 'generation'],
    ],
    p: [
      ['Nous devrions parler plus en classe.', 'Vi borde prata mer i klassen.'],
      ['On pourrait utiliser le téléphone pour apprendre.', 'Vi skulle kunna använda mobilen för att lära oss.'],
      ['Malgré les difficultés, nous avons atteint l’objectif.', 'Trots svårigheterna nådde vi målet.'],
      ['En revanche, d’autres préfèrent étudier en groupe.', 'Däremot föredrar andra att studera i grupp.'],
      ['De plus, il est important d’écouter les autres.', 'Dessutom är det viktigt att lyssna på andra.'],
      ['Je pense que la technologie a des avantages et des inconvénients.', 'Jag tycker att tekniken har fördelar och nackdelar.'],
      ['Si j’avais plus de temps, j’apprendrais une autre langue.', 'Om jag hade mer tid skulle jag lära mig ett annat språk.'],
      ['À mon avis, l’effort donne des résultats.', 'Enligt min åsikt ger ansträngning resultat.'],
    ],
    g: [
      {
        title: 'Konditionalis',
        rule: 'Konditionalis bildas med infinitiv + ändelser: je parlerais, tu parlerais. Den används för artiga önskemål och hypotetiska resonemang.',
        examples: [['je voudrais voyager', 'jag skulle vilja resa'], ['nous pourrions commencer', 'vi skulle kunna börja'], ['tu devrais te reposer', 'du borde vila']],
      },
      {
        title: 'Villkorliga satser med si',
        rule: 'Verkliga villkor: si j’ai le temps, je viendrai. Hypotetiska villkor: si j’avais le temps, je viendrais. Tempusvalet visar om villkoret är realistiskt.',
        examples: [['si j’ai le temps, je viendrai', 'om jag har tid kommer jag'], ['si j’avais le temps, je viendrais', 'om jag hade tid skulle jag komma']],
      },
    ],
    v: [
      { inf: 'pouvoir', sv: 'kunna', forms: [['je pourrais', 'jag skulle kunna'], ['tu pourrais', 'du skulle kunna'], ['nous pourrions', 'vi skulle kunna']] },
      { inf: 'devoir', sv: 'böra', forms: [['je devrais', 'jag borde'], ['tu devrais', 'du borde'], ['nous devrions', 'vi borde']] },
    ],
    r: {
      title: 'Apprendre les langues aujourd’hui',
      text: ['Aujourd’hui, beaucoup de gens apprennent les langues avec des applications et des vidéos.', 'À mon avis, la technologie a des avantages : on peut pratiquer quand on veut et écouter différents accents.', 'En revanche, elle a aussi des inconvénients, car parler avec de vraies personnes reste nécessaire.', 'Donc, nous devrions combiner les outils numériques avec des conversations en face à face.'],
      sv: ['Idag lär sig många språk med appar och videor.', 'Enligt min åsikt har tekniken fördelar: man kan öva när man vill och lyssna på olika accenter.', 'Däremot har den också nackdelar, eftersom det fortfarande är nödvändigt att prata med riktiga människor.', 'Därför borde vi kombinera digitala verktyg med samtal ansikte mot ansikte.'],
      questions: [
        { q: 'Vilken fördel nämns med tekniken?', options: ['Man kan öva när man vill', 'Man behöver inte grammatik', 'Det är alltid gratis', 'Man slipper prata'], answer: 0 },
        { q: 'Vad föreslår texten?', options: ['Kombinera appar med riktiga samtal', 'Sluta använda appar', 'Bara läsa böcker', 'Sluta prata med folk'], answer: 0 },
      ],
    },
    d: {
      title: 'Diskussion om mobilen i skolan',
      lines: [
        ['Ana', 'Tu penses qu’on devrait utiliser le téléphone en classe ?', 'Tycker du att vi borde använda mobilen i klassrummet?'],
        ['Luis', 'On pourrait l’utiliser pour chercher des informations, mais ça distrait beaucoup.', 'Vi skulle kunna använda den för att söka information, men den distraherar mycket.'],
        ['Ana', 'Je suis d’accord. De plus, il y a d’autres outils.', 'Jag håller med. Dessutom finns det andra verktyg.'],
        ['Luis', 'En revanche, certains professeurs l’utilisent bien.', 'Däremot använder vissa lärare den bra.'],
        ['Ana', 'Alors, la solution est d’avoir des règles claires.', 'Då är lösningen att ha tydliga regler.'],
        ['Luis', 'Oui, et d’apprendre à se concentrer.', 'Ja, och att lära sig koncentrera sig.'],
      ],
    },
    pr: [
      ['konditionalis', 'Ändelsen -ais i konditionalis uttalas som ett öppet e: je parlerais.'],
      ['enchaînement', 'Konsonant binds till nästa vokal: "nous avons" låter som ett ord.'],
      ['rytm', 'Franska har jämn rytm med betoning i slutet av varje grupp.'],
    ],
    c: [
      ['Digitala klassrum', 'Många franska skolor har regler för mobiltelefoner, och reglerna skiljer sig mellan skolor.'],
      ['Språk och identitet', 'Regionala språk som bretonska och occitanska har status som regionala språk i Frankrike.'],
    ],
    pit: [
      ['Att konditionalis är samma sak som futurum.', 'Konditionalis uttrycker hypotetiska eller artiga handlingar, futurum uttrycker framtid.'],
      ['Att "si" alltid tar konditionalis.', 'Verkliga villkor tar presens + presens/futurum. Konditionalis används i hypotetiska villkor.'],
      ['Att argument fungerar utan bindeord.', 'Bindeord som en revanche och de plus visar hur argumenten hänger ihop.'],
    ],
    wr: [
      ['Skriv en argumenterande text om teknik i skolan.', 'À mon avis, la technologie peut aider en classe, même si elle distrait parfois. On pourrait l’utiliser avec des règles claires. De plus, nous devrions combiner les outils numériques avec des conversations réelles.'],
      ['Skriv ett brev till en vän där du föreslår hur ni kan träna språk tillsammans.', 'Salut Ana ! Ça te dit de pratiquer le français une fois par semaine ? On pourrait regarder une série et en parler. De plus, nous devrions écrire de petits textes. Qu’est-ce que tu en penses ?'],
    ],
  },

  fordj1: {
    w: [
      ['bien que', 'även om'], ['tandis que', 'medan'], ['par conséquent', 'därför'],
      ['en résumé', 'sammanfattningsvis'], ['il faut souligner', 'det bör understrykas'],
      ['inégalité', 'ojämlikhet'], ['participation', 'deltagande'], ['droits', 'rättigheter'],
      ['liberté', 'frihet'], ['identité', 'identitet'], ['migration', 'migration'],
      ['durable', 'hållbar'], ['consommation', 'konsumtion'], ['influence', 'inflytande'],
      ['tradition', 'tradition'], ['coutume', 'sedvänja'], ['valeur', 'värde'],
      ['risque', 'risk'], ['avantage', 'fördel'], ['enjeu', 'utmaning'],
    ],
    p: [
      ['Il faut souligner que la participation des jeunes a augmenté.', 'Det bör understrykas att ungas deltagande har ökat.'],
      ['Bien qu’il y ait des progrès, l’inégalité reste un défi.', 'Även om det finns framsteg är ojämlikheten fortfarande en utmaning.'],
      ['Tandis que certains défendent la consommation locale, d’autres préfèrent le moins cher.', 'Medan några förespråkar lokal konsumtion föredrar andra det billigaste.'],
      ['En résumé, le débat est complexe.', 'Sammanfattningsvis är debatten komplex.'],
      ['Les droits et les devoirs vont ensemble.', 'Rättigheter och skyldigheter hör ihop.'],
      ['La migration influence l’identité culturelle.', 'Migration påverkar den kulturella identiteten.'],
      ['Un développement durable est nécessaire.', 'En hållbar utveckling är nödvändig.'],
      ['La tradition n’est pas statique, elle change avec la société.', 'Traditionen är inte statisk, den förändras med samhället.'],
    ],
    g: [
      {
        title: 'Subjonctif: vilja och värdering',
        rule: 'Subjonctif används efter uttryck för vilja, känsla och värdering: je veux que tu viennes, il est important que tu étudies.',
        examples: [['je veux que tu viennes', 'jag vill att du kommer'], ['il est important que tu étudies', 'det är viktigt att du studerar'], ['j’espère que tu vas bien', 'jag hoppas att du mår bra']],
      },
      {
        title: 'Bisatser och bindeord',
        rule: 'Bindeord som bien que, tandis que, puisque och cependant bygger sammanhängande resonemang.',
        examples: [['puisqu’il pleut, nous ne sortons pas', 'eftersom det regnar går vi inte ut'], ['bien que ce soit difficile, je vais essayer', 'även om det är svårt ska jag försöka'], ['tandis que nous attendons, nous lisons', 'medan vi väntar läser vi']],
      },
    ],
    v: [
      { inf: 'vouloir', sv: 'vilja', forms: [['je veux', 'jag vill'], ['tu veux', 'du vill'], ['il veut', 'han vill']] },
      { inf: 'venir', sv: 'komma', forms: [['je viens', 'jag kommer'], ['tu viens', 'du kommer'], ['il vient', 'han kommer']] },
    ],
    r: {
      title: 'Les jeunes et la participation',
      text: ['Ces dernières années, la participation des jeunes dans les associations et les projets locaux a augmenté.', 'Il faut souligner que beaucoup d’initiatives naissent sur les réseaux sociaux avant de devenir des actions concrètes.', 'Bien que certains pensent que les jeunes s’intéressent peu à la politique, les données montrent le contraire.', 'En résumé, la participation des jeunes est diverse et change selon le contexte.'],
      sv: ['De senaste åren har ungas deltagande i föreningar och lokala projekt ökat.', 'Det bör understrykas att många initiativ föds i sociala medier innan de blir konkreta handlingar.', 'Även om en del tror att unga intresserar sig lite för politik visar data motsatsen.', 'Sammanfattningsvis är ungas deltagande mångsidigt och förändras beroende på sammanhang.'],
      questions: [
        { q: 'Var föds många initiativ enligt texten?', options: ['I sociala medier', 'I parlamentet', 'I skolan', 'I kyrkan'], answer: 0 },
        { q: 'Vad visar data om ungas politiska intresse?', options: ['Att det är större än många tror', 'Att det helt försvunnit', 'Att det bara finns i Paris', 'Att det inte går att mäta'], answer: 0 },
      ],
    },
    d: {
      title: 'Samtal om samhällsengagemang',
      lines: [
        ['Ana', 'Tu penses que les jeunes participent à la société ?', 'Tror du att unga deltar i samhället?'],
        ['Luis', 'Oui, mais de façons différentes. Par exemple, sur les réseaux sociaux.', 'Ja, men på andra sätt. Till exempel i sociala medier.'],
        ['Ana', 'Il est important que nous sachions exprimer nos opinions.', 'Det är viktigt att vi kan uttrycka våra åsikter.'],
        ['Luis', 'Je suis d’accord. Puisque nous vivons en démocratie, nous devons participer.', 'Jag håller med. Eftersom vi lever i demokrati måste vi delta.'],
        ['Ana', 'Tandis que certains signent des pétitions, d’autres organisent des événements.', 'Medan några skriver under namninsamlingar organiserar andra evenemang.'],
        ['Luis', 'En résumé, il y a beaucoup de façons de s’engager.', 'Sammanfattningsvis finns det många sätt att engagera sig.'],
      ],
    },
    pr: [
      ['subjonctif', 'Subjonctif har ofta andra ändelser än presens: je parle → que je parle, je viens → que je vienne.'],
      ['rytm i bisatser', 'Bisatser uttalas ofta snabbare och med lägre röstläge.'],
      ['liaison', 'Fasta förbindelser som "il est important" binds samman i tal.'],
    ],
    c: [
      ['Föreningsliv', 'Föreningar och lokala projekt är en viktig del av det franska samhället.'],
      ['Demokrati', 'Frankrike är en republik med president och parlament, och medborgarna röstar i nationella val.'],
    ],
    pit: [
      ['Att subjonctif bara används i formella texter.', 'Subjonctif används i vardagligt tal efter vilja, känsla och värdering.'],
      ['Att bindeord kan bytas utan att betydelsen ändras.', 'Bindeord signalerar olika relationer: orsak, motsättning, villkor.'],
      ['Att en tradition är oförändrad.', 'Traditioner förändras och blandas, och detsamma gäller språkbruket.'],
    ],
    wr: [
      ['Skriv en kort utredande text om ungas samhällsengagemang.', 'Ces dernières années, la participation des jeunes a changé. Il faut souligner que beaucoup d’initiatives naissent sur les réseaux sociaux. Bien que certains pensent le contraire, les données montrent un intérêt réel. En résumé, il y a plusieurs façons de participer.'],
      ['Skriv ett debattinlägg om hållbar konsumtion.', 'À mon avis, nous devons consommer de façon plus durable. Bien qu’il soit difficile de changer nos habitudes, il est important de penser à l’avenir. Par conséquent, nous devrions choisir des produits locaux.'],
    ],
  },

  fordj2: {
    w: [
      ['argument', 'argument'], ['contre-argument', 'motargument'], ['position', 'ständpunkt'],
      ['preuve', 'belägg'], ['source', 'källa'], ['fiabilité', 'tillförlitlighet'],
      ['préjugé', 'fördom'], ['stéréotype', 'stereotyp'], ['diversité', 'mångfald'],
      ['inégalité', 'ojämlikhet'], ['politique', 'politik'], ['citoyenneté', 'medborgarskap'],
      ['mondialisation', 'globalisering'], ['environnement', 'miljö'], ['consommateur', 'konsument'],
      ['responsabilité', 'ansvar'], ['alternative', 'alternativ'], ['conséquence', 'konsekvens'],
      ['à court terme', 'på kort sikt'], ['à long terme', 'på lång sikt'],
    ],
    p: [
      ['D’une part, le tourisme crée des emplois.', 'Å ena sidan skapar turismen arbeten.'],
      ['D’autre part, il peut nuire à l’environnement.', 'Å andra sidan kan den skada miljön.'],
      ['Les données montrent que la consommation a augmenté.', 'Data visar att konsumtionen har ökat.'],
      ['Il faut prendre en compte d’autres perspectives.', 'Man måste ta hänsyn till andra perspektiv.'],
      ['Je ne suis pas d’accord avec cette affirmation.', 'Jag håller inte med om det påståendet.'],
      ['Cela a des conséquences à long terme.', 'Detta får konsekvenser på lång sikt.'],
      ['C’est la responsabilité de tous de protéger l’environnement.', 'Det är allas ansvar att skydda miljön.'],
      ['En conclusion, nous avons besoin de solutions durables.', 'Sammanfattningsvis behöver vi hållbara lösningar.'],
    ],
    g: [
      {
        title: 'Relativa satser',
        rule: 'Relativa satser inleds med qui, que, où eller dont och bygger ut ett substantiv: les personnes qui vivent ici.',
        examples: [['les personnes qui vivent ici', 'människorna som bor här'], ['la ville où je suis né', 'staden där jag föddes'], ['le problème que nous discutons', 'problemet som vi diskuterar']],
      },
      {
        title: 'Opersonliga uttryck',
        rule: 'Uttryck som "on dit que" och "il faut" gör texten formell och flyttar fokus från avsändaren.',
        examples: [['on dit que le prix va augmenter', 'det sägs att priset kommer att stiga'], ['il faut réduire la consommation', 'man måste minska konsumtionen'], ['cela peut être amélioré', 'det kan förbättras']],
      },
    ],
    v: [
      { inf: 'dire', sv: 'säga', forms: [['je dis', 'jag säger'], ['tu dis', 'du säger'], ['il dit', 'han säger']] },
      { inf: 'pouvoir', sv: 'kunna', forms: [['je peux', 'jag kan'], ['tu peux', 'du kan'], ['on peut', 'man kan']] },
    ],
    r: {
      title: 'Tourisme et durabilité',
      text: ['Le tourisme est une des principales sources de revenus dans beaucoup de régions françaises.', 'D’une part, il crée des emplois et améliore les infrastructures ; d’autre part, il peut nuire à l’environnement et faire monter les prix du logement.', 'Les données montrent que certaines villes ont limité le nombre de touristes.', 'En conclusion, nous avons besoin de solutions durables qui prennent en compte les habitants.'],
      sv: ['Turismen är en av de viktigaste inkomstkällorna i många franska regioner.', 'Å ena sidan skapar den arbeten och förbättrar infrastrukturen; å andra sidan kan den skada miljön och höja bostadspriserna.', 'Data visar att vissa städer har begränsat antalet turister.', 'Sammanfattningsvis behöver vi hållbara lösningar som tar hänsyn till invånarna.'],
      questions: [
        { q: 'Vilken nackdel nämns med turismen?', options: ['Den kan skada miljön och höja bostadspriser', 'Den ger inga arbeten', 'Den minskar befolkningen', 'Den stänger skolor'], answer: 0 },
        { q: 'Vad har vissa städer gjort?', options: ['Begränsat antalet turister', 'Byggt fler hotell', 'Sänkt skatterna', 'Stängt stränder'], answer: 0 },
      ],
    },
    d: {
      title: 'Debatt om turism',
      lines: [
        ['Ana', 'Tu penses que le tourisme est positif pour la ville ?', 'Tycker du att turismen är positiv för staden?'],
        ['Luis', 'D’une part oui, parce que ça crée des emplois. D’autre part, les prix du logement augmentent.', 'Å ena sidan ja, eftersom det skapar arbeten. Å andra sidan stiger bostadspriserna.'],
        ['Ana', 'Les données montrent que beaucoup de gens ont déménagé.', 'Data visar att många har flyttat.'],
        ['Luis', 'Alors, il faut chercher des alternatives durables.', 'Då måste man söka hållbara alternativ.'],
        ['Ana', 'Je suis d’accord, mais c’est la responsabilité de tous.', 'Jag håller med, men det är allas ansvar.'],
        ['Luis', 'En conclusion, nous avons besoin de règles claires.', 'Sammanfattningsvis behöver vi tydliga regler.'],
      ],
    },
    pr: [
      ['relativa satser', 'Relativa satser uttalas i ett sammanhang utan paus: "les personnes qui vivent ici".'],
      ['opersonligt on', 'On uttalas som ett nasalt å-ljud och används ofta i stället för vi eller man.'],
      ['formellt tal', 'I formella sammanhang undviks utfyllnadsord och talspråkliga förkortningar.'],
    ],
    c: [
      ['Turism', 'Turismen är en stor del av Frankrikes ekonomi, men debatten om massturism har blivit starkare.'],
      ['Bostadsmarknad', 'I städer som Paris och Lyon har bostadspriserna stigit kraftigt, vilket påverkar unga särskilt hårt.'],
    ],
    pit: [
      ['Att en källa är trovärdig bara för att den är känd.', 'Källans syfte, avsändare och belägg måste granskas.'],
      ['Att d’une part och d’autre part betyder samma sak.', 'De markerar två sidor av samma fråga och behövs för att väga argument.'],
      ['Att opersonliga uttryck är onödiga.', 'De används för att skriva formellt och undvika att peka ut en person.'],
    ],
    wr: [
      ['Skriv en argumenterande text om turismens effekter i en stad.', 'Le tourisme a des avantages et des inconvénients. D’une part, il crée des emplois ; d’autre part, il peut nuire à l’environnement. Les données montrent que les prix du logement ont augmenté. En conclusion, il faut des solutions durables.'],
      ['Skriv en utredande text om källkritik i sociala medier.', 'Aujourd’hui, nous recevons beaucoup d’informations sur les réseaux sociaux. Il faut vérifier la source et les données. On dit que les jeunes lisent peu, mais les données montrent le contraire. En résumé, il faut réfléchir avant de partager.'],
    ],
  },

  fordj3: {
    w: [
      ['nuance', 'nyans'], ['registre', 'register'], ['métaphore', 'metafor'], ['ironie', 'ironi'],
      ['narrateur', 'berättare'], ['personnage', 'personage'], ['intrigue', 'handling'],
      ['époque', 'epok'], ['courant', 'strömning'], ['œuvre', 'verk'], ['auteur', 'författare'],
      ['société', 'samhälle'], ['débat', 'debatt'], ['discours', 'diskurs'],
      ['identité', 'identitet'], ['appartenance', 'tillhörighet'], ['exil', 'exil'],
      ['mémoire', 'minne'], ['engagement', 'engagemang'], ['liberté d’expression', 'yttrandefrihet'],
    ],
    p: [
      ['L’auteur utilise l’ironie pour critiquer la société.', 'Författaren använder ironi för att kritisera samhället.'],
      ['Le roman reflète le conflit entre tradition et modernité.', 'Romanen speglar konflikten mellan tradition och modernitet.'],
      ['Le narrateur n’est pas fiable, ce qui oblige le lecteur à interpréter.', 'Berättaren är inte tillförlitlig, vilket tvingar läsaren att tolka.'],
      ['On peut interpréter la fin de plusieurs manières.', 'Slutet kan tolkas på flera sätt.'],
      ['La mémoire historique reste un thème central.', 'Det historiska minnet är fortfarande ett centralt tema.'],
      ['À mon sens, le texte invite à la réflexion.', 'Enligt min bedömning inbjuder texten till reflektion.'],
      ['Il s’agit d’une question de liberté d’expression.', 'Det handlar om en fråga om yttrandefrihet.'],
      ['En définitive, l’œuvre remet en question nos certitudes.', 'I slutändan ifrågasätter verket våra säkerheter.'],
    ],
    g: [
      {
        title: 'Subjonctif imparfait och nyanser',
        rule: 'Subjonctif imparfait (que je parlasse) används i formell skrift och i hypotetiska sammanhang. I tal används oftast presens subjonctif eller konditionalis i stället.',
        examples: [['si j’avais le temps, je lirais plus', 'om jag hade tid skulle jag läsa mer'], ['comme si rien ne s’était passé', 'som om ingenting hade hänt'], ['je voudrais ajouter quelque chose', 'jag skulle vilja tillägga något']],
      },
      {
        title: 'Stil och register',
        rule: 'Formellt register använder fullständiga meningar, opersonliga uttryck och precisa bindeord. Informellt register använder kortare meningar och direkta tilltal.',
        examples: [['néanmoins, les données indiquent le contraire', 'icke desto mindre visar data motsatsen'], ['dis, tu en penses quoi ?', 'säg, vad tycker du?']],
      },
    ],
    v: [
      { inf: 'avoir', sv: 'ha', forms: [['j’aurais', 'jag skulle ha'], ['tu aurais', 'du skulle ha'], ['il aurait', 'han skulle ha']] },
      { inf: 'être', sv: 'vara', forms: [['je serais', 'jag skulle vara'], ['tu serais', 'du skulle vara'], ['il serait', 'han skulle vara']] },
    ],
    r: {
      title: 'La mémoire dans la littérature',
      text: ['Dans la littérature française contemporaine, la mémoire historique est un thème récurrent.', 'Beaucoup de romans explorent comment les familles transmettent des souvenirs et des silences d’une génération à l’autre.', 'Le narrateur n’est pas toujours fiable : parfois il omet des informations et oblige le lecteur à construire le sens.', 'On peut interpréter ces œuvres comme une invitation à réfléchir sur la liberté d’expression et l’identité.'],
      sv: ['I den samtida franska litteraturen är det historiska minnet ett återkommande tema.', 'Många romaner undersöker hur familjer för vidare minnen och tystnader från en generation till en annan.', 'Berättaren är inte alltid tillförlitlig: ibland utelämnar hen information och tvingar läsaren att bygga betydelsen.', 'Dessa verk kan tolkas som en inbjudan att reflektera över yttrandefrihet och identitet.'],
      questions: [
        { q: 'Vilket tema är återkommande?', options: ['Historiskt minne', 'Rymden', 'Ekonomi', 'Sport'], answer: 0 },
        { q: 'Vad gör den opålitlige berättaren?', options: ['Utelämnar information', 'Förklarar allt', 'Skriver i jagform', 'Använder bara dialog'], answer: 0 },
      ],
    },
    d: {
      title: 'Litteratursamtal',
      lines: [
        ['Ana', 'Qu’est-ce que tu as pensé de la fin du roman ?', 'Vad tyckte du om romanens slut?'],
        ['Luis', 'Je l’ai trouvée ambiguë. Le narrateur n’est pas fiable.', 'Jag tyckte att det var tvetydigt. Berättaren är inte tillförlitlig.'],
        ['Ana', 'On peut l’interpréter de plusieurs manières.', 'Det kan tolkas på flera sätt.'],
        ['Luis', 'À mon sens, l’auteure critique le silence familial.', 'Enligt min bedömning kritiserar författaren familjens tystnad.'],
        ['Ana', 'Si je devais choisir une phrase, je choisirais la dernière.', 'Om jag måste välja en mening skulle jag välja den sista.'],
        ['Luis', 'En définitive, c’est une œuvre qui invite à penser.', 'I slutändan är det ett verk som inbjuder till eftertanke.'],
      ],
    },
    pr: [
      ['accent', 'Accenten kan skilja ord: ou (eller) och où (var), a (har) och à (till).'],
      ['rytm i formellt tal', 'Formella anföranden har längre andningsgrupper och tydliga pauser vid bindeord.'],
      ['stumma ändelser', 'Ändelser som -ent i verb uttalas inte: ils parlent låter som "il parl".'],
    ],
    c: [
      ['Litteratur', 'Fransk litteratur rymmer allt från Molière till samtida författare som skriver om minne och identitet.'],
      ['Yttrandefrihet', 'Debatten om yttrandefrihet är livlig i Frankrike och knyter an till historia och demokrati.'],
    ],
    pit: [
      ['Att en tolkning är samma sak som en åsikt.', 'En tolkning ska motiveras med belägg i texten.'],
      ['Att formellt språk alltid är bättre.', 'Registret ska passa situationen. Formellt språk i ett samtal kan låta stelt.'],
      ['Att subjonctif är en ren grammatisk detalj.', 'Subjonctif bär betydelse: önskan, hypotetiska villkor och värdering.'],
    ],
    wr: [
      ['Skriv en kort litterär analys av ett tema i en text du läst.', 'Dans ce roman, la mémoire historique est un thème central. Le narrateur n’est pas fiable et omet des informations. On peut interpréter la fin comme une critique du silence familial. En définitive, l’œuvre invite à réfléchir sur l’identité.'],
      ['Skriv en argumenterande text om yttrandefrihetens gränser.', 'La liberté d’expression est un droit fondamental, mais elle a des limites. À mon sens, il faut distinguer la critique de l’attaque. Si nous voulons une société ouverte, nous devons débattre avec respect et avec des faits.'],
    ],
  },
};
