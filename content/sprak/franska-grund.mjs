// Franska – grundskolan årskurs 6–9.
// Samma fältnycklar som spanska.mjs: w ord, p fraser, g grammatik, v verb,
// r läsetext, d dialog, pr uttal, c kultur, pit missuppfattning, wr skrivuppgift.

export const franskaGrund = {
  g6: {
    w: [
      ['bonjour', 'hej/god dag'], ['au revoir', 'hej då'], ['merci', 'tack'], ['s’il vous plaît', 'snälla'],
      ['oui', 'ja'], ['non', 'nej'], ['un', 'ett'], ['deux', 'två'], ['trois', 'tre'],
      ['rouge', 'röd'], ['bleu', 'blå'], ['vert', 'grön'], ['mère', 'mamma'],
      ['père', 'pappa'], ['frère', 'bror'], ['ami', 'vän'], ['eau', 'vatten'],
      ['pain', 'bröd'], ['école', 'skola'], ['maison', 'hus'],
    ],
    p: [
      ['Je m’appelle Ana.', 'Jag heter Ana.'], ['Comment tu t’appelles ?', 'Vad heter du?'],
      ['Comment ça va ?', 'Hur mår du?'], ['Ça va bien, merci.', 'Det är bra, tack.'],
      ['J’ai douze ans.', 'Jag är tolv år.'], ['Je viens de Suède.', 'Jag kommer från Sverige.'],
      ['Qu’est-ce que c’est ?', 'Vad är det här?'], ['Je ne comprends pas.', 'Jag förstår inte.'],
    ],
    g: [
      {
        title: 'Personliga pronomen',
        rule: 'je (jag), tu (du), il/elle (han/hon), nous (vi), vous (ni), ils/elles (de). Je blir j’ framför vokal: j’ai.',
        examples: [['je suis', 'jag är'], ['tu es', 'du är'], ['elle est', 'hon är'], ['nous sommes', 'vi är']],
      },
      {
        title: 'Genus och artiklar',
        rule: 'Franska substantiv är maskulina eller feminina. Maskulinum tar le/un, femininum tar la/une. Framför vokal blir le/la till l’.',
        examples: [['le livre', 'boken'], ['la maison', 'huset'], ['un pain', 'ett bröd'], ['l’école', 'skolan']],
      },
    ],
    v: [
      { inf: 'être', sv: 'vara', forms: [['je suis', 'jag är'], ['tu es', 'du är'], ['il est', 'han är'], ['nous sommes', 'vi är']] },
      { inf: 'avoir', sv: 'ha', forms: [['j’ai', 'jag har'], ['tu as', 'du har'], ['il a', 'han har'], ['nous avons', 'vi har']] },
    ],
    r: {
      title: 'Ana et sa famille',
      text: ['Je m’appelle Ana et j’ai douze ans.', 'J’habite dans une maison rouge avec ma mère, mon père et mon frère.', 'Mon frère a huit ans et il va à l’école.'],
      sv: ['Jag heter Ana och är tolv år.', 'Jag bor i ett rött hus med min mamma, min pappa och min bror.', 'Min bror är åtta år och går i skolan.'],
      questions: [
        { q: 'Hur gammal är Ana?', options: ['Tolv år', 'Åtta år', 'Tio år', 'Femton år'], answer: 0 },
        { q: 'Vilken färg har huset?', options: ['Rött', 'Blått', 'Grönt', 'Vitt'], answer: 0 },
      ],
    },
    d: {
      title: 'Första dagen i skolan',
      lines: [
        ['Ana', 'Bonjour ! Je m’appelle Ana. Et toi ?', 'Hej! Jag heter Ana. Och du?'],
        ['Luis', 'Salut, Ana. Moi, c’est Luis. Ça va ?', 'Hej, Ana. Jag är Luis. Hur är det?'],
        ['Ana', 'Ça va bien, merci. Et toi ?', 'Det är bra, tack. Och du?'],
        ['Luis', 'Ça va. Tu viens d’où ?', 'Det är bra. Var kommer du från?'],
        ['Ana', 'Je viens de Suède. Et toi ?', 'Jag kommer från Sverige. Och du?'],
        ['Luis', 'Je viens de France.', 'Jag kommer från Frankrike.'],
      ],
    },
    pr: [
      ['nasaler', 'Franska har nasala vokaler som i bon, un och enfant. Luften går ut genom näsan.'],
      ['h', 'Bokstaven h uttalas aldrig, men vissa ord börjar med stumt h och andra med h aspiré.'],
      ['liaison', 'Ord binds ofta samman: "vous avez" låter som "vouzavé".'],
    ],
    c: [
      ['Franska i världen', 'Franska talas i Frankrike, Belgien, Schweiz, Kanada och i många länder i Afrika.'],
      ['Hälsningar', 'Man säger ofta bonjour när man kommer in i en affär. Att hälsa uppfattas som artigt.'],
      ['Skolan', 'Skoldagen är ofta lång och lunchen kan vara en och en halv timme.'],
    ],
    pit: [
      ['Att franska uttalas som det stavas.', 'Många bokstäver i slutet uttalas inte, och nasaler och liaison måste tränas separat.'],
      ['Att alla substantiv som slutar på -e är feminina.', 'Det finns undantag, till exempel le livre (boken).'],
      ['Att je alltid skrivs ut.', 'Je blir j’ framför vokal: j’ai, j’habite.'],
    ],
    wr: [
      ['Skriv fem meningar där du presenterar dig och din familj.', 'Je m’appelle Ana. J’ai douze ans. Ma mère s’appelle Marie. Mon frère va à l’école. J’habite dans une maison rouge.'],
      ['Skriv en kort hälsning till en ny klasskamrat.', 'Bonjour ! Je m’appelle Ana. Et toi, comment tu t’appelles ? Je viens de Suède. À bientôt !'],
    ],
  },

  g7: {
    w: [
      ['grand', 'stor/lång'], ['petit', 'liten'], ['sympathique', 'trevlig'], ['travailleur', 'arbetsam'],
      ['ville', 'stad'], ['campagne', 'landsbygd'], ['montagne', 'berg'], ['plage', 'strand'],
      ['football', 'fotboll'], ['musique', 'musik'], ['lire', 'läsa'], ['chanter', 'sjunga'],
      ['toujours', 'alltid'], ['jamais', 'aldrig'], ['parfois', 'ibland'], ['parce que', 'eftersom'],
      ['aussi', 'också'], ['mais', 'men'], ['beaucoup', 'mycket'], ['peu', 'lite'],
    ],
    p: [
      ['J’habite dans une petite ville.', 'Jag bor i en liten stad.'],
      ['J’aime jouer au football.', 'Jag gillar att spela fotboll.'],
      ['Qu’est-ce que tu aimes faire ?', 'Vad gillar du att göra?'],
      ['Le week-end, je me repose.', 'På helgen vilar jag.'],
      ['Mon ami est très sympathique.', 'Min vän är mycket trevlig.'],
      ['Je n’aime pas du tout me lever tôt.', 'Jag gillar inte alls att gå upp tidigt.'],
      ['Où est-ce que tu habites ?', 'Var bor du?'],
      ['J’étudie au collège.', 'Jag studerar på högstadiet.'],
    ],
    g: [
      {
        title: 'Presens av regelbundna -er-verb',
        rule: 'Verb som parler tar ändelserna -e, -es, -e, -ons, -ez, -ent. Ändelserna uttalas oftast inte, men formerna skrivs olika.',
        examples: [['je parle', 'jag talar'], ['tu parles', 'du talar'], ['elle parle', 'hon talar'], ['nous parlons', 'vi talar']],
      },
      {
        title: 'Adjektivets kongruens',
        rule: 'Adjektivet anpassas efter substantivets genus och numerus: un garçon grand, une fille grande, des garçons grands.',
        examples: [['un garçon grand', 'en lång pojke'], ['une fille grande', 'en lång flicka'], ['des amis sympathiques', 'trevliga vänner']],
      },
    ],
    v: [
      { inf: 'parler', sv: 'tala', forms: [['je parle', 'jag talar'], ['tu parles', 'du talar'], ['il parle', 'han talar'], ['nous parlons', 'vi talar']] },
      { inf: 'habiter', sv: 'bo', forms: [['j’habite', 'jag bor'], ['tu habites', 'du bor'], ['il habite', 'han bor']] },
      { inf: 'aimer', sv: 'tycka om', forms: [['j’aime', 'jag tycker om'], ['tu aimes', 'du tycker om'], ['il aime', 'han tycker om']] },
    ],
    r: {
      title: 'Un week-end à la campagne',
      text: ['Le samedi, je vais à la campagne avec ma famille.', 'Mon père fait la cuisine et ma mère lit un livre.', 'Je joue au football avec mon frère parce que j’aime beaucoup le sport.', 'Le soir, nous rentrons fatigués mais contents.'],
      sv: ['På lördagarna åker jag till landet med min familj.', 'Min pappa lagar mat och min mamma läser en bok.', 'Jag spelar fotboll med min bror eftersom jag tycker mycket om sport.', 'På kvällen åker vi hem trötta men glada.'],
      questions: [
        { q: 'Vad gör mamman på landet?', options: ['Läser en bok', 'Lagar mat', 'Spelar fotboll', 'Sover'], answer: 0 },
        { q: 'Varför spelar personen fotboll?', options: ['Hen tycker mycket om sport', 'Brodern tvingar hen', 'Det är förbjudet att läsa', 'Pappan vill det'], answer: 0 },
      ],
    },
    d: {
      title: 'Fritidsintressen',
      lines: [
        ['Luis', 'Qu’est-ce que tu aimes faire le week-end ?', 'Vad gillar du att göra på helgen?'],
        ['Ana', 'J’aime lire et écouter de la musique. Et toi ?', 'Jag gillar att läsa och lyssna på musik. Och du?'],
        ['Luis', 'Moi, j’aime le football. Je joue avec mes amis.', 'Jag gillar fotboll. Jag spelar med mina vänner.'],
        ['Ana', 'Où est-ce que vous jouez ?', 'Var spelar ni?'],
        ['Luis', 'Au parc, près de chez moi.', 'I parken, nära mitt hem.'],
        ['Ana', 'Super ! Parfois, je vais au parc aussi.', 'Toppen! Ibland går jag också till parken.'],
      ],
    },
    pr: [
      ['r', 'Franskt r uttalas långt bak i munnen, inte som svenskt r.'],
      ['nasaler', 'an, en, in och on uttalas nasalt: grand, enfant, vin, bon.'],
      ['stumma ändelser', 'Ändelserna -e, -s, -t och -x uttalas oftast inte i slutet av ord.'],
    ],
    c: [
      ['Caféet', 'Caféet är en central mötesplats. Man kan sitta länge med en kaffe och läsa.'],
      ['Skollunchen', 'Lunchen är ofta lång och eleverna äter i skolans matsal.'],
      ['Fotboll', 'Fotboll är stor i Frankrike och landslaget har vunnit VM två gånger.'],
    ],
    pit: [
      ['Att alla verb i presens uttalas olika.', 'Je parle, tu parles och il parle låter nästan likadant, men skrivs olika.'],
      ['Att adjektiv alltid slutar på -e.', 'Adjektivets form beror på genus och numerus.'],
      ['Att man kan översätta "j’aime" med "jag älskar" i alla sammanhang.', 'Aimer betyder både tycka om och älska; sammanhanget avgör.'],
    ],
    wr: [
      ['Skriv en kort presentation av dig, din bostad och dina intressen.', 'Je m’appelle Ana. J’habite dans une petite ville avec ma famille. J’aime lire et écouter de la musique. Le week-end, je vais à la campagne.'],
      ['Skriv ett meddelande till en vän om vad ni ska göra i helgen.', 'Salut Luis ! Samedi, je vais au parc. Tu veux jouer au football ? On peut aussi écouter de la musique chez moi. À samedi !'],
    ],
  },

  g8: {
    w: [
      ['hier', 'igår'], ['hier soir', 'igår kväll'], ['la semaine dernière', 'förra veckan'],
      ['voyager', 'resa'], ['arriver', 'anlända'], ['acheter', 'köpa'], ['manger', 'äta'],
      ['rencontrer', 'träffa'], ['après', 'efteråt'], ['avant', 'innan'], ['ensuite', 'sedan'],
      ['soudain', 'plötsligt'], ['enfin', 'äntligen'], ['magasin', 'affär'], ['billet', 'biljett'],
      ['voyage', 'resa'], ['souvenir', 'minne'], ['content', 'glad'], ['fatigué', 'trött'], ['déjà', 'redan'],
    ],
    p: [
      ['L’été dernier, j’ai voyagé en France.', 'Förra sommaren reste jag till Frankrike.'],
      ['Hier, j’ai mangé au restaurant.', 'Igår åt jag på restaurang.'],
      ['Qu’est-ce que tu as fait ce week-end ?', 'Vad gjorde du i helgen?'],
      ['Je suis allé au cinéma avec mes amis.', 'Jag gick på bio med mina vänner.'],
      ['Je n’ai pas pu dormir.', 'Jag kunde inte sova.'],
      ['D’abord j’ai acheté le billet, ensuite j’ai attendu le train.', 'Först köpte jag biljetten, sedan väntade jag på tåget.'],
      ['Ça a été une journée très longue.', 'Det var en mycket lång dag.'],
      ['Je me suis bien amusé.', 'Jag hade mycket roligt.'],
    ],
    g: [
      {
        title: 'Passé composé',
        rule: 'Passé composé bildas med avoir eller être i presens + participium: j’ai parlé, je suis allé. Verb som rör sig eller förändras tar être, och då kongruerar participiet.',
        examples: [['j’ai parlé', 'jag talade'], ['tu as mangé', 'du åt'], ['elle est allée', 'hon gick'], ['nous sommes partis', 'vi åkte']],
      },
      {
        title: 'Oregelbundna participier',
        rule: 'Många vanliga verb har oregelbundna participier: faire → fait, avoir → eu, être → été, prendre → pris, voir → vu.',
        examples: [['j’ai fait', 'jag gjorde'], ['j’ai eu', 'jag hade'], ['j’ai pris', 'jag tog'], ['j’ai vu', 'jag såg']],
      },
    ],
    v: [
      { inf: 'parler', sv: 'tala', forms: [['j’ai parlé', 'jag talade'], ['tu as parlé', 'du talade'], ['il a parlé', 'han talade']] },
      { inf: 'aller', sv: 'gå/åka', forms: [['je suis allé', 'jag gick'], ['tu es allé', 'du gick'], ['elle est allée', 'hon gick']] },
      { inf: 'faire', sv: 'göra', forms: [['j’ai fait', 'jag gjorde'], ['tu as fait', 'du gjorde'], ['il a fait', 'han gjorde']] },
    ],
    r: {
      title: 'Le voyage à Nice',
      text: ['L’été dernier, j’ai voyagé à Nice avec ma famille.', 'D’abord nous avons acheté les billets, ensuite nous avons attendu le train pendant une heure.', 'Quand nous sommes arrivés, il faisait très chaud et nous sommes allés directement à la plage.', 'Le soir, nous avons mangé une spécialité locale dans un petit restaurant.'],
      sv: ['Förra sommaren reste jag till Nice med min familj.', 'Först köpte vi biljetterna, sedan väntade vi på tåget i en timme.', 'När vi kom fram var det mycket varmt och vi gick direkt till stranden.', 'På kvällen åt vi en lokal specialitet på en liten restaurang.'],
      questions: [
        { q: 'Vad gjorde familjen först?', options: ['Köpte biljetter', 'Åt middag', 'Gick till stranden', 'Pratade med ägarna'], answer: 0 },
        { q: 'Hur var vädret när de kom fram?', options: ['Mycket varmt', 'Kallt och regnigt', 'Blåsigt', 'Snöigt'], answer: 0 },
      ],
    },
    d: {
      title: 'Hur var helgen?',
      lines: [
        ['Ana', 'Qu’est-ce que tu as fait ce week-end ?', 'Vad gjorde du i helgen?'],
        ['Luis', 'Je suis allé au cinéma avec ma sœur. Nous avons vu un très bon film.', 'Jag gick på bio med min syster. Vi såg en mycket bra film.'],
        ['Ana', 'Et après ?', 'Och efteråt?'],
        ['Luis', 'Après, nous avons mangé au restaurant et nous sommes rentrés tard.', 'Efteråt åt vi på restaurang och kom hem sent.'],
        ['Ana', 'Moi, je ne suis pas sortie parce que j’ai dû étudier.', 'Jag gick inte ut eftersom jag var tvungen att studera.'],
        ['Luis', 'Dommage ! La prochaine fois, on y va ensemble.', 'Vad tråkigt! Nästa gång går vi dit tillsammans.'],
      ],
    },
    pr: [
      ['passé composé', 'Participiet uttalas ofta med stum konsonant i slutet: parlé, mangé.'],
      ['é och è', 'Slutet é uttalas stängt, è öppnare: parlé jämfört med père.'],
      ['liaison', 'I passé composé binds orden samman: "j’ai attendu" låter som ett ord.'],
    ],
    c: [
      ['Tågresor', 'TGV förbinder stora städer och är ett vanligt sätt att resa i Frankrike.'],
      ['Middagstider', 'Middagen äts ofta klockan 19–20, och måltiden är en viktig social stund.'],
      ['Marknader', 'Lokala marknader är vanliga och där köper många färskvaror direkt från producenter.'],
    ],
    pit: [
      ['Att alla verb tar avoir i passé composé.', 'Verb som rör sig eller förändras tar être, och då kongruerar participiet med subjektet.'],
      ['Att passé composé alltid motsvarar svensk preteritum.', 'Franskans passé composé används om avslutade händelser, medan imparfait beskriver bakgrund.'],
      ['Att participiet alltid slutar på -é.', 'Oregelbundna verb har egna participier: fait, eu, pris, vu.'],
    ],
    wr: [
      ['Skriv en kort berättelse om en resa du gjort, i passé composé.', 'L’été dernier, j’ai voyagé à Nice avec ma famille. Nous avons acheté les billets et nous avons attendu le train. Quand nous sommes arrivés, nous sommes allés à la plage. C’était inoubliable.'],
      ['Skriv ett meddelande till en vän om vad du gjorde i helgen.', 'Salut ! Samedi, je suis allé au cinéma avec ma sœur. Nous avons vu un bon film et après nous avons mangé au restaurant. Et toi, qu’est-ce que tu as fait ?'],
    ],
  },

  g9: {
    w: [
      ['avenir', 'framtid'], ['environnement', 'miljö'], ['société', 'samhälle'],
      ['opinion', 'åsikt'], ['avantage', 'fördel'], ['inconvénient', 'nackdel'],
      ['bien que', 'även om'], ['cependant', 'däremot'], ['donc', 'därför'],
      ['je pense que', 'jag tror att'], ['à mon avis', 'enligt min åsikt'],
      ['devoir', 'böra'], ['pouvoir', 'kunna'], ['améliorer', 'förbättra'],
      ['réduire', 'minska'], ['choisir', 'välja'], ['décider', 'besluta'],
      ['travail', 'arbete'], ['études', 'studier'], ['avenir professionnel', 'yrkesframtid'],
    ],
    p: [
      ['À mon avis, il est important de recycler.', 'Enligt min åsikt är det viktigt att återvinna.'],
      ['Je pense que les transports publics doivent s’améliorer.', 'Jag tror att kollektivtrafiken måste bli bättre.'],
      ['D’un côté c’est utile, de l’autre c’est cher.', 'Å ena sidan är det användbart, å andra sidan dyrt.'],
      ['Je vais étudier au lycée.', 'Jag ska studera på gymnasiet.'],
      ['Si j’ai le temps, j’irai à la salle de sport.', 'Om jag har tid går jag till gymmet.'],
      ['Bien qu’il pleuve, nous allons sortir.', 'Även om det regnar går vi ut.'],
      ['Qu’est-ce que tu penses de ce sujet ?', 'Vad tycker du om det här ämnet?'],
      ['Je suis d’accord avec toi.', 'Jag håller med dig.'],
    ],
    g: [
      {
        title: 'Futur proche och futur simple',
        rule: 'Nära framtid bildas med aller + infinitiv: je vais étudier. Futur simple bildas av infinitiv + ändelser: j’étudierai. Båda uttrycker framtid, men futur simple är vanligare i skrift.',
        examples: [['je vais étudier', 'jag ska studera'], ['tu vas venir', 'du ska komma'], ['j’étudierai', 'jag kommer att studera'], ['nous partirons', 'vi kommer att åka']],
      },
      {
        title: 'Åsikter och bindeord',
        rule: 'För att argumentera behövs bindeord som bien que, cependant och donc. De visar om satsen är en motsättning, en följd eller en eftergift.',
        examples: [['je pense que oui', 'jag tror att det är så'], ['cependant, ce n’est pas facile', 'däremot är det inte lätt'], ['donc, nous devons agir', 'därför måste vi handla']],
      },
    ],
    v: [
      { inf: 'aller', sv: 'gå/åka', forms: [['je vais', 'jag går'], ['tu vas', 'du går'], ['il va', 'han går'], ['nous allons', 'vi går']] },
      { inf: 'pouvoir', sv: 'kunna', forms: [['je peux', 'jag kan'], ['tu peux', 'du kan'], ['il peut', 'han kan']] },
      { inf: 'devoir', sv: 'böra/måste', forms: [['je dois', 'jag bör'], ['tu dois', 'du bör'], ['il doit', 'han bör']] },
    ],
    r: {
      title: 'L’environnement en ville',
      text: ['Dans ma ville, il y a un problème avec la circulation.', 'Beaucoup de personnes vont au travail en voiture, bien que le bus soit moins cher.', 'À mon avis, la mairie doit améliorer les transports publics et construire plus de pistes cyclables.', 'Si nous agissons, l’air sera plus propre à l’avenir.'],
      sv: ['I min stad finns ett problem med trafiken.', 'Många åker till arbetet i bil, även om bussen är billigare.', 'Enligt min åsikt måste kommunen förbättra kollektivtrafiken och bygga fler cykelbanor.', 'Om vi handlar blir luften renare i framtiden.'],
      questions: [
        { q: 'Vilket problem beskrivs?', options: ['Trafiken', 'Skolan', 'Vädret', 'Maten'], answer: 0 },
        { q: 'Vad föreslår skribenten?', options: ['Bättre kollektivtrafik och fler cykelbanor', 'Fler bilar i centrum', 'Lägre skatter', 'Stängda skolor'], answer: 0 },
      ],
    },
    d: {
      title: 'Debatt om miljön',
      lines: [
        ['Ana', 'Qu’est-ce que tu penses des transports publics ?', 'Vad tycker du om kollektivtrafiken?'],
        ['Luis', 'Je pense qu’ils doivent s’améliorer, mais c’est cher.', 'Jag tycker att de måste bli bättre, men det är dyrt.'],
        ['Ana', 'Je suis d’accord. Cependant, l’environnement est plus important.', 'Jag håller med. Däremot är miljön viktigare.'],
        ['Luis', 'Donc, nous devons bien choisir nos responsables politiques.', 'Därför måste vi välja våra politiker väl.'],
        ['Ana', 'Oui, et nous pouvons aussi changer nos habitudes.', 'Ja, och vi kan också ändra våra vanor.'],
        ['Luis', 'Tu as raison. Je vais aller au lycée à vélo.', 'Du har rätt. Jag ska cykla till gymnasiet.'],
      ],
    },
    pr: [
      ['futur simple', 'Ändelserna -ai, -as, -a uttalas som e, a, a: j’étudierai låter som "jétudiéré".'],
      ['enchaînement', 'Konsonant i slutet av ett ord binds till vokalen i nästa: "nous allons".'],
      ['intonation', 'Frågor kan bildas med stigande intonation utan att ordföljden ändras.'],
    ],
    c: [
      ['Återvinning', 'Sortering av avfall är obligatorisk i många franska kommuner, med olika regler.'],
      ['Cykling', 'Flera städer har byggt ut cykelbanor och infört lånecyklar för att minska biltrafiken.'],
      ['Demokrati', 'Frankrike är en republik med president och parlament, och medborgarna röstar i nationella val.'],
    ],
    pit: [
      ['Att futur proche och futur simple betyder exakt samma sak i alla texter.', 'Futur proche används om nära framtid i tal, futur simple oftare i skrift och formella texter.'],
      ['Att bindeord kan bytas utan att betydelsen ändras.', 'Bindeord signalerar olika relationer mellan satser och påverkar hur argumentet uppfattas.'],
      ['Att man kan argumentera utan exempel.', 'Ett argument behöver belägg eller exempel för att bli trovärdigt.'],
    ],
    wr: [
      ['Skriv en kort argumenterande text om ett miljöproblem i din stad.', 'Dans ma ville, il y a beaucoup de circulation. Je pense que la mairie doit améliorer les transports publics. Cependant, nous devons aussi changer nos habitudes. Donc, je vais aller au lycée à vélo.'],
      ['Skriv ett inlägg där du argumenterar för eller emot att skolan börjar senare.', 'À mon avis, l’école doit commencer plus tard. Je pense que les élèves ont besoin de dormir. D’un côté, c’est difficile pour les familles, mais de l’autre, cela améliore les résultats.'],
    ],
  },
};
