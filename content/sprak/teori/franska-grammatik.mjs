// Franska – grammatik, tre progressionssteg.
// Varje lektion följer teoridelens tio delar: introduktion, grundförklaring,
// regler, exempel, jämförelser, misstag, undantag, ordförråd, praktisk
// användning och sammanfattning.

import { lesson } from "./helpers.mjs";

export const franskaGrammatik = [
  lesson("grammatik", "nyb1", {
    slug: "grunder",
    title: "Grunderna: genus, artiklar och presens",
    description: "Genus, artiklar, presens av -er-verb och de två viktigaste verben être och avoir – grunden för alla franska meningar.",
    intro: "Franska meningar byggs kring verbet, precis som i svenskan, men artiklarna bär mer information och verbformerna låter ofta olika i skrift och tal. Den här lektionen ger dig genus, artiklar, presens och de två verb som återkommer i nästan varje mening: être och avoir.",
    goals: [
      "Välja rätt artikel efter substantivets genus.",
      "Böja regelbundna -er-verb i presens.",
      "Använda être och avoir i de vanligaste betydelserna.",
      "Bygga frågor och nekan­de meningar med rätt ordföljd.",
    ],
    explain: [
      "Franska substantiv är maskulina eller feminina. Genus är inte kopplat till biologiskt kön: le livre (boken) är maskulinum och la maison (huset) är femininum. Artikeln visar genus, och framför vokal eller stumt h dras den samman: le och la blir l’, till exempel l’école och l’heure. Därför måste du lära in substantivet tillsammans med sin artikel.",
      "Regelbundna verb på -er är den största gruppen. De tar ändelserna -e, -es, -e, -ons, -ez, -ent: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Tre av ändelserna uttalas inte, vilket betyder att je parle, tu parles, il parle och ils parlent låter nästan identiska. I talet är det ofta subjektet som skiljer formerna åt.",
      "être och avoir är oregelbundna och måste läras utantill. être används om identitet, ursprung och tillstånd; avoir om ägande och om ålder – man ”har” år på franska. Nekan bildas med ne före verbet och pas efter: Je ne parle pas. I talad franska tappas ofta ne: Je parle pas. Frågor kan bildas med intonation, med est-ce que eller med inversion.",
    ],
    rules: [
      {
        title: "Genus och artiklar",
        text: "Bestämd artikel är le, la, les och obestämd un, une, des. Framför vokal eller stumt h blir le och la till l’. Pluralartikeln les och des används för båda genus.",
        examples: [["le livre", "boken"], ["la maison", "huset"], ["l’école", "skolan"], ["les livres", "böckerna"]],
      },
      {
        title: "Presens av -er-verb",
        text: "Regelbundna -er-verb tar -e, -es, -e, -ons, -ez, -ent. Ändelserna -e, -es och -ent uttalas inte, medan -ons och -ez hörs tydligt.",
        examples: [["je parle français", "jag talar franska"], ["tu habites à Paris", "du bor i Paris"], ["nous étudions le français", "vi studerar franska"]],
      },
      {
        title: "être och avoir",
        text: "être: je suis, tu es, il est, nous sommes, vous êtes, ils sont. avoir: j’ai, tu as, il a, nous avons, vous avez, ils ont. être används om identitet och tillstånd, avoir om ägande och ålder.",
        examples: [["Je suis suédois.", "Jag är svensk."], ["J’ai treize ans.", "Jag är tretton år."], ["Nous avons un chien.", "Vi har en hund."]],
      },
      {
        title: "Nekan och frågor",
        text: "Nekan är ne + verb + pas. I talad franska utelämnas ofta ne. Frågor bildas med intonation, med est-ce que framför påståendet eller med inversion, där verbet och pronomenet byter plats.",
        examples: [["Je ne comprends pas.", "Jag förstår inte."], ["Est-ce que tu parles français ?", "Talar du franska?"], ["Parles-tu français ?", "Talar du franska?"]],
      },
    ],
    tables: [
      {
        title: "Artiklar",
        head: ["", "Maskulinum", "Femininum", "Plural"],
        rows: [
          ["Obestämd", "un livre", "une maison", "des livres"],
          ["Bestämd", "le livre", "la maison", "les livres"],
          ["Framför vokal", "l’arbre", "l’école", "les arbres"],
        ],
        note: "Elision: le och la tappar sin vokal framför vokal eller stumt h. ce blir c’ och je blir j’ på samma sätt.",
      },
      {
        title: "Presens: parler",
        head: ["Person", "Form", "Uttal"],
        rows: [
          ["je", "parle", "parl"],
          ["tu", "parles", "parl"],
          ["il / elle / on", "parle", "parl"],
          ["nous", "parlons", "parlå"],
          ["vous", "parlez", "parlé"],
          ["ils / elles", "parlent", "parl"],
        ],
        note: "Fyra former låter likadant. Skriften skiljer dem, talet gör det inte – därför är subjektet viktigt.",
      },
      {
        title: "être och avoir",
        head: ["Person", "être", "avoir"],
        rows: [
          ["je", "suis", "ai"],
          ["tu", "es", "as"],
          ["il / elle", "est", "a"],
          ["nous", "sommes", "avons"],
          ["vous", "êtes", "avez"],
          ["ils / elles", "sont", "ont"],
        ],
        note: "Båda verben behövs också för att bilda sammansatta tempus längre fram.",
      },
    ],
    examples: [
      { target: "Je m’appelle Louise.", sv: "Jag heter Louise.", why: "s’appeler är ett reflexivt verb: man ”kallar sig” något.", note: "je + me dras ihop till j’." },
      { target: "J’ai treize ans.", sv: "Jag är tretton år.", why: "Ålder uttrycks med avoir, inte être.", note: "Vanligt fel: Je suis treize ans." },
      { target: "Elle habite à Lyon.", sv: "Hon bor i Lyon.", why: "habiter är ett -er-verb. habite är tredje person singular.", note: "Städer tar prepositionen à." },
      { target: "Nous sommes suédois.", sv: "Vi är svenskar.", why: "être används om nationalitet, och adjektivet kongruerar i plural.", note: "suédois → suédoises i femininum plural." },
      { target: "Il n’aime pas le café.", sv: "Han tycker inte om kaffe.", why: "Nekan är ne … pas runt det böjda verbet: n’aime pas.", note: "aimer + bestämd artikel när man talar om kaffe i allmänhet." },
      { target: "Est-ce que tu parles français ?", sv: "Talar du franska?", why: "est-ce que inleder frågan och ordföljden i satsen förblir rak.", note: "Frågetecken och mellanslag före ? är franskt skrivsätt." },
      { target: "Les livres sont sur la table.", sv: "Böckerna ligger på bordet.", why: "Bestämd plural les, och sont är tredje person plural av être.", note: "sur anger position ovanpå." },
      { target: "C’est une école.", sv: "Det är en skola.", why: "c’est används för att peka ut något: det är …", note: "église börjar med vokal, men école är ett feminint ord med stumt e-ljud." },
    ],
    compare: {
      title: "c’est eller il est?",
      text: "Båda kan översättas med ”det är” eller ”han/hon är”. c’est pekar ut något eller någon och följs ofta av en artikel eller ett namn. il/elle est beskriver en person eller sak och följs av ett adjektiv eller ett yrke utan artikel.",
      rows: [
        ["C’est un professeur.", "Det är en lärare.", "Utpekande + artikel → c’est"],
        ["Il est professeur.", "Han är lärare.", "Yrke utan artikel → il est"],
        ["C’est mon frère.", "Det är min bror.", "Utpekande av person → c’est"],
        ["Elle est gentille.", "Hon är snäll.", "Egenskap → elle est"],
        ["C’est difficile.", "Det är svårt.", "Allmän bedömning → c’est"],
      ],
    },
    why: "Artikeln, verbformen och ordföljden samverkar. Artikeln visar genus och numerus, verbändelsen visar person, och nekan har en fast plats runt verbet. När du kan dessa tre system kan du bygga nya meningar genom att byta ut ord – även när ordförrådet ännu är litet.",
    mistakes: [
      { wrong: "Je suis treize ans.", right: "J’ai treize ans.", why: "Ålder uttrycks med avoir. être skulle beskriva en identitet." },
      { wrong: "Je n’aime le café.", right: "Je n’aime pas le café.", why: "Nekan behöver både ne och pas. pas får inte utelämnas i skrift." },
      { wrong: "le école", right: "l’école", why: "le tappar sin vokal framför vokal: elision är obligatorisk." },
      { wrong: "Elle habite en Lyon.", right: "Elle habite à Lyon.", why: "Städer tar à. en används om länder och regioner: en France." },
    ],
    exceptions: [
      "Ord på -tion, -té och -ure är nästan alltid feminina: la nation, la liberté, la culture.",
      "Ord på -ment, -age och -isme är oftast maskulina: le mouvement, le voyage, le tourisme.",
      "Några vanliga ord bryter mot mönstret: le problème, le système, le programme, la main, la fin.",
    ],
    vocab: [
      ["bonjour", "hej / god dag"], ["salut", "hej (vardagligt)"], ["je m’appelle", "jag heter"],
      ["j’ai … ans", "jag är … år"], ["je suis de", "jag kommer från"], ["l’école", "skolan"],
      ["le livre", "boken"], ["la famille", "familjen"], ["l’ami", "vännen"], ["merci", "tack"],
      ["s’il vous plaît", "snälla / ursäkta"], ["au revoir", "hej då"],
    ],
    dialogue: {
      title: "Första dagen i skolan",
      lines: [
        ["Léa", "Bonjour ! Je m’appelle Léa. Et toi ?", "Hej! Jag heter Léa. Och du?"],
        ["Hugo", "Salut, Léa. Moi, c’est Hugo. Tu es française ?", "Hej, Léa. Jag heter Hugo. Är du fransk?"],
        ["Léa", "Non, je suis suédoise. J’ai quatorze ans.", "Nej, jag är svensk. Jag är fjorton år."],
        ["Hugo", "Moi aussi, j’ai quatorze ans. Tu habites où ?", "Jag också, jag är fjorton år. Var bor du?"],
        ["Léa", "J’habite à Stockholm. Et toi ?", "Jag bor i Stockholm. Och du?"],
        ["Hugo", "J’habite près de l’école.", "Jag bor nära skolan."],
      ],
      note: "Lägg märke till moi, c’est … som är vanligt i talad franska när man presenterar sig, och att ne ofta utelämnas i vardagligt tal.",
    },
    practice: [
      { task: "Presentera dig med namn, ålder och hemstad.", model: "Je m’appelle Elin. J’ai treize ans et j’habite à Göteborg." },
      { task: "Berätta vad du studerar och vilka språk du talar.", model: "J’étudie le français à l’école. Je parle suédois et anglais." },
    ],
    summary: [
      "Substantiv har genus, och artikeln måste stämma: le/la/les och un/une/des.",
      "Regelbundna -er-verb tar -e, -es, -e, -ons, -ez, -ent.",
      "être används om identitet och tillstånd, avoir om ägande och ålder.",
      "Nekan är ne … pas, och frågor kan bildas med est-ce que eller inversion.",
    ],
    apply: [
      "Skriv fem meningar om din familj och kontrollera artiklarna.",
      "Gör om fem meningar till nekan och läs dem högt både med och utan ne.",
      "Spela in dialogen och byt ut namn, ålder och stad.",
    ],
  }),

  lesson("grammatik", "forts1", {
    slug: "tempus",
    title: "Dåtid och framtid: passé composé, imparfait och futur",
    description: "Passé composé, imparfait och futur – hur de bildas, när de används och hur du väljer mellan dem i berättelser och planer.",
    intro: "På den här nivån ska du kunna berätta om det som har hänt och planera det som ska hända. Franska har två vanliga dåtider som ofta blandas ihop: passé composé för det som hände och imparfait för det som pågick eller brukade hända. Framtiden uttrycks med futur simple eller aller + infinitiv.",
    goals: [
      "Bilda passé composé med avoir och être och välja rätt hjälpverb.",
      "Bilda imparfait och använda det för vanor och bakgrund.",
      "Skilja på passé composé och imparfait i en berättelse.",
      "Uttrycka framtid med futur simple och aller + infinitiv.",
    ],
    explain: [
      "Passé composé bildas med avoir eller être i presens och participe passé: j’ai parlé, elle est partie. De flesta verb tar avoir. Verb som uttrycker rörelse eller förändring – aller, venir, arriver, partir, entrer, sortir, naître, mourir – tar être, och då kongruerar participet med subjektet: elle est partie, ils sont partis.",
      "Imparfait beskriver hur det var: vanor, bakgrund och pågående tillstånd. Det bildas från nous-formens stam i presens: nous parlons → parl- + -ais, -ais, -ait, -ions, -iez, -aient. Jämför passé composé och imparfait: Hier, j’ai visité le musée (avslutad handling i går) och Quand j’étais petit, je visitais souvent le musée (vana i barndomen).",
      "Futur simple bildas på infinitiven med ändelserna -ai, -as, -a, -ons, -ez, -ont: je parlerai, tu partiras, il viendra. Det används om framtidsplaner och förutsägelser i skrift och formellt tal. I vardagligt tal används oftare aller + infinitiv: je vais partir. Skillnaden är oftast stilistisk, inte betydelsemässig.",
    ],
    rules: [
      {
        title: "Passé composé",
        text: "avoir eller être i presens + participe passé. Participe passé av -er-verb slutar på -é, av -ir-verb på -i och av -re-verb på -u. Med être kongruerar participet med subjektet.",
        examples: [["j’ai parlé", "jag har talat"], ["elle est partie", "hon har gått"], ["nous avons fini", "vi har avslutat"]],
      },
      {
        title: "Imparfait",
        text: "Bildas från nous-formen i presens utan -ons: parl- + -ais, -ais, -ait, -ions, -iez, -aient. Används om vanor, bakgrund och pågående tillstånd i dåtid.",
        examples: [["je parlais", "jag talade / brukade tala"], ["il faisait beau", "det var fint väder"], ["nous habitions à Paris", "vi bodde i Paris"]],
      },
      {
        title: "Passé composé eller imparfait",
        text: "Passé composé för avslutade händelser som för berättelsen framåt. Imparfait för det som pågick, upprepades eller utgjorde bakgrund. Ofta används båda i samma mening.",
        examples: [["Je lisais quand il est arrivé.", "Jag läste när han kom."], ["Hier, j’ai vu un film.", "I går såg jag en film."], ["Quand j’étais enfant, je jouais au foot.", "När jag var barn spelade jag fotboll."]],
      },
      {
        title: "Futur",
        text: "Futur simple: infinitiv + -ai, -as, -a, -ons, -ez, -ont. aller + infinitiv används om nära framtid och i vardagligt tal. Oregelbundna stammar: ser- (serai), aur- (aurai), ir- (irai), viendr- (viendrai).",
        examples: [["Je partirai demain.", "Jag åker i morgon."], ["Nous allons manger.", "Vi ska äta."], ["Il fera beau.", "Det blir fint väder."]],
      },
    ],
    tables: [
      {
        title: "Passé composé",
        head: ["Person", "parler (avoir)", "partir (être)"],
        rows: [
          ["je", "j’ai parlé", "je suis parti(e)"],
          ["tu", "tu as parlé", "tu es parti(e)"],
          ["il / elle", "il a parlé", "il est parti / elle est partie"],
          ["nous", "nous avons parlé", "nous sommes parti(e)s"],
          ["vous", "vous avez parlé", "vous êtes parti(e)(s)"],
          ["ils / elles", "ils ont parlé", "ils sont partis / elles sont parties"],
        ],
        note: "Med être syns subjektets genus och numerus i participet. Med avoir ändras inte participet när objektet står efter verbet.",
      },
      {
        title: "Imparfait",
        head: ["Person", "parler", "finir", "être"],
        rows: [
          ["je", "parlais", "finissais", "étais"],
          ["tu", "parlais", "finissais", "étais"],
          ["il / elle", "parlait", "finissait", "était"],
          ["nous", "parlions", "finissions", "étions"],
          ["vous", "parliez", "finissiez", "étiez"],
          ["ils / elles", "parlaient", "finissaient", "étaient"],
        ],
        note: "être är det enda verbet med oregelbunden stam i imparfait: ét-.",
      },
      {
        title: "Futur simple",
        head: ["Person", "parler", "aller", "être"],
        rows: [
          ["je", "parlerai", "irai", "serai"],
          ["tu", "parleras", "iras", "seras"],
          ["il / elle", "parlera", "ira", "sera"],
          ["nous", "parlerons", "irons", "serons"],
          ["vous", "parlerez", "irez", "serez"],
          ["ils / elles", "parleront", "iront", "seront"],
        ],
        note: "Alla får samma ändelser, men stammen kan vara oregelbunden.",
      },
    ],
    examples: [
      { target: "Hier, j’ai visité le musée.", sv: "I går besökte jag museet.", why: "Avslutad handling vid en bestämd tidpunkt → passé composé.", note: "hier utesluter imparfait för själva besöket." },
      { target: "Quand j’étais petit, je jouais au football.", sv: "När jag var liten spelade jag fotboll.", why: "Vana och bakgrund i barndomen → imparfait.", note: "Båda verben står i imparfait." },
      { target: "Elle est partie à huit heures.", sv: "Hon gick klockan åtta.", why: "partir tar être, och participet kongruerar: partie.", note: "partie har feminin ändelse eftersom subjektet är elle." },
      { target: "Nous allons manger à midi.", sv: "Vi ska äta klockan tolv.", why: "aller + infinitiv uttrycker nära framtid.", note: "aller böjs: allons, inte vont, efter nous." },
      { target: "Je te téléphonerai demain.", sv: "Jag ringer dig i morgon.", why: "Futur simple för ett löfte om framtiden.", note: "te är indirekt objekt och står före verbet." },
      { target: "Il lisait quand le téléphone a sonné.", sv: "Han läste när telefonen ringde.", why: "Pågående bakgrund (lisait) och avbrott (a sonné).", note: "Samma mönster som svenskans ”satt och läste när …”." },
      { target: "Nous sommes restés à la maison.", sv: "Vi stannade hemma.", why: "rester tar être, och participet kongruerar i maskulinum plural: restés.", note: "Om gruppen bara består av kvinnor: restées." },
      { target: "Si tu viens, je serai content.", sv: "Om du kommer blir jag glad.", why: "Realistiskt villkor: presens i si-satsen, futur i huvudsatsen.", note: "Efter si används aldrig futur." },
    ],
    compare: {
      title: "Passé composé och imparfait i samma berättelse",
      text: "Tänk på imparfait som scenen och passé composé som händelserna. Scenen beskriver hur det var; händelserna för berättelsen framåt.",
      rows: [
        ["Il faisait beau.", "Det var fint väder.", "Beskrivning → imparfait"],
        ["Tout à coup, il a commencé à pleuvoir.", "Plötsligt började det regna.", "Avbrott → passé composé"],
        ["J’ai habité à Nice pendant deux ans.", "Jag bodde i Nice i två år.", "Avgränsad period → passé composé"],
        ["Quand j’habitais à Nice, j’allais à la plage.", "När jag bodde i Nice gick jag till stranden.", "Vana → imparfait"],
      ],
    },
    why: "Tempusvalet handlar om hur talaren ser händelsen: som en avgränsad punkt eller som en pågående bakgrund. Hjälpverbet être eller avoir är inte godtyckligt – det hänger ihop med verbets betydelse och avgör om participet kongruerar. När du kan båda systemen kan du berätta nyanserat i stället för att bara lista händelser.",
    mistakes: [
      { wrong: "Hier, je visitais le musée.", right: "Hier, j’ai visité le musée.", why: "Ett avslutat besök en bestämd dag kräver passé composé. Imparfait skulle beskriva en pågående eller upprepad vana." },
      { wrong: "J’ai allé au cinéma.", right: "Je suis allé au cinéma.", why: "aller tar être som hjälpverb, och participet kongruerar: allé(e)(s)." },
      { wrong: "Elle a partie à huit heures.", right: "Elle est partie à huit heures.", why: "partir tar être. a partie blandar dessutom ihop hjälpverb och particip." },
      { wrong: "Je vais à manger.", right: "Je vais manger.", why: "aller + infinitiv står utan preposition. à manger betyder ”att äta” som ändamål, inte nära framtid." },
    ],
    exceptions: [
      "Oregelbundna particip: fait, dit, écrit, pris, mis, vu, eu, été, venu, mort, né.",
      "Verb med être: aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber, monter, descendre, retourner, devenir, revenir.",
      "Några verb kan ta både avoir och être med olika betydelse: j’ai passé (jag tillbringade) och je suis passé (jag gick förbi).",
    ],
    vocab: [
      ["hier", "i går"], ["aujourd’hui", "i dag"], ["demain", "i morgon"], ["la semaine dernière", "förra veckan"],
      ["l’année prochaine", "nästa år"], ["déjà", "redan"], ["pas encore", "ännu inte"],
      ["souvent", "ofta"], ["tout à coup", "plötsligt"], ["pendant", "under / i"],
      ["il y a deux ans", "för två år sedan"], ["à l’avenir", "i framtiden"],
    ],
    dialogue: {
      title: "Vad gjorde du i helgen?",
      lines: [
        ["Camille", "Qu’est-ce que tu as fait ce week-end ?", "Vad gjorde du i helgen?"],
        ["Nathan", "Samedi, je suis allé au cinéma avec ma sœur.", "I lördags gick jag på bio med min syster."],
        ["Camille", "Quel film avez-vous vu ?", "Vilken film såg ni?"],
        ["Nathan", "Un film français. Pendant que je regardais, j’ai pensé à Paris.", "En fransk film. Medan jag tittade tänkte jag på Paris."],
        ["Camille", "Et dimanche ?", "Och i söndags?"],
        ["Nathan", "Je suis resté à la maison. Je vais sortir demain.", "Jag stannade hemma. Jag ska gå ut i morgon."],
      ],
      note: "Berättelsen växlar mellan passé composé (suis allé, ai pensé, suis resté) och imparfait (regardais) för bakgrunden.",
    },
    practice: [
      { task: "Berätta om tre saker du gjorde i går.", model: "Hier, je me suis levé à sept heures, j’ai pris le petit-déjeuner et je suis allé à l’école." },
      { task: "Beskriv vad du brukade göra som barn.", model: "Quand j’étais enfant, je jouais dehors et je lisais beaucoup." },
    ],
    summary: [
      "Passé composé = avoir/être + participe passé, för avslutade händelser.",
      "Imparfait = vanor, bakgrund och pågående tillstånd i dåtid.",
      "Futur simple bildas på infinitiven; aller + infinitiv används om nära framtid.",
      "Med être kongruerar participet med subjektet: elle est partie.",
    ],
    apply: [
      "Skriv en berättelse i sex meningar med både passé composé och imparfait.",
      "Gör om tre meningar till futur simple och tre till aller + infinitiv.",
      "Kontrollera hjälpverbet i tio verb och motivera valet av avoir eller être.",
    ],
  }),

  lesson("grammatik", "fordj1", {
    slug: "fordjupning",
    title: "Avancerad grammatik: subjonctif, conditionnel och indirekt tal",
    description: "Subjonctif, conditionnel, villkorssatser, indirekt tal och relativa pronomen – formerna som gör språket nyanserat och precist.",
    intro: "På fördjupningsnivån handlar grammatiken om att uttrycka hållning: vilja, tvivel, hypotetiska villkor och andras ord. Subjonctif och conditionnel är inte dekoration – de ändrar betydelsen och avgör om en mening låter naturlig eller översatt.",
    goals: [
      "Bilda subjonctif presens och använda det efter vilja, tvivel och värdering.",
      "Bygga villkorssatser med conditionnel och rätt form i si-satsen.",
      "Återge tal i indirekt form med rätt tempus och tidsuttryck.",
      "Välja rätt relativt pronomen: qui, que, dont, où, lequel.",
    ],
    explain: [
      "Subjonctif används när satsen uttrycker vilja, krav, känsla, tvivel eller värdering: Je veux que tu viennes, Il faut que tu partes, Je doute qu’il soit là. Formen bildas från ils-formens stam i presens: ils parlent → parl- + -e, -es, -e, -ions, -iez, -ent. För regelbundna verb låter subjonctif ofta som indikativ i je, tu, il och ils, men skiljer sig i nous och vous.",
      "Conditionnel bildas på infinitiven med -ais, -ais, -ait, -ions, -iez, -aient och används för artighet, hypotetiska påståenden och önskningar: Je voudrais un café, Il pourrait venir. I villkorssatser används si + presens för realistiska villkor och si + imparfait för hypotetiska, med conditionnel i huvudsatsen: Si j’avais le temps, je voyagerais.",
      "Indirekt tal återger vad någon sagt: Il a dit qu’il était fatigué. När inledningsverbet står i dåtid flyttas tempus bakåt: presens → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Tidsuttryck ändras: aujourd’hui → ce jour-là, demain → le lendemain. Relativa pronomen binder ihop satser: qui är subjekt, que är objekt, dont ersätter de + substantiv, où anger plats eller tid.",
    ],
    rules: [
      {
        title: "Subjonctif presens",
        text: "Bildas från ils-formen i presens utan -ent, med ändelserna -e, -es, -e, -ions, -iez, -ent. Används efter uttryck för vilja, krav, känsla, tvivel och värdering, samt efter vissa konjunktioner som bien que och pour que.",
        examples: [["Je veux que tu viennes.", "Jag vill att du kommer."], ["Il faut que nous partions.", "Vi måste gå."], ["Bien qu’il soit jeune, il est expérimenté.", "Fastän han är ung är han erfaren."]],
      },
      {
        title: "Conditionnel och villkorssatser",
        text: "Conditionnel = infinitiv + -ais, -ais, -ait, -ions, -iez, -aient. Realistiskt villkor: si + presens, sedan presens eller futur. Hypotetiskt villkor: si + imparfait, sedan conditionnel. Efter si används aldrig conditionnel.",
        examples: [["Si tu viens, nous partirons ensemble.", "Om du kommer åker vi tillsammans."], ["Si j’avais le temps, je lirais plus.", "Om jag hade tid skulle jag läsa mer."], ["Je voudrais un café, s’il vous plaît.", "Jag skulle vilja ha en kaffe, tack."]],
      },
      {
        title: "Indirekt tal",
        text: "Efter dire que, demander si och liknande flyttas tempus bakåt när inledningsverbet står i dåtid. Frågeordet behålls men ordföljden blir rak. Tidsuttryck ändras.",
        examples: [["Il a dit qu’il était malade.", "Han sa att han var sjuk."], ["Elle m’a demandé si je venais.", "Hon frågade om jag kom."], ["Il a expliqué qu’il avait fini.", "Han förklarade att han hade avslutat."]],
      },
      {
        title: "Relativa pronomen",
        text: "qui är subjekt i bisatsen, que är direkt objekt, dont ersätter de som följs av ett substantiv eller en preposition, où anger plats eller tid. lequel/laquelle används efter preposition för att undvika otydlighet.",
        examples: [["L’homme qui parle est mon oncle.", "Mannen som talar är min farbror."], ["Le livre que je lis est passionnant.", "Boken som jag läser är spännande."], ["Le sujet dont nous parlons est important.", "Ämnet som vi talar om är viktigt."]],
      },
    ],
    tables: [
      {
        title: "Subjonctif presens",
        head: ["Person", "parler", "finir", "être"],
        rows: [
          ["je", "parle", "finisse", "sois"],
          ["tu", "parles", "finisses", "sois"],
          ["il / elle", "parle", "finisse", "soit"],
          ["nous", "parlions", "finissions", "soyons"],
          ["vous", "parliez", "finissiez", "soyez"],
          ["ils / elles", "parlent", "finissent", "soient"],
        ],
        note: "Oregelbundna: aie, ailles, ait, ayons, ayez, aient (avoir); aille (aller); fasse (faire); sache (savoir); puisse (pouvoir); veuille (vouloir).",
      },
      {
        title: "Conditionnel presens",
        head: ["Person", "parler", "être", "avoir"],
        rows: [
          ["je", "parlerais", "serais", "aurais"],
          ["tu", "parlerais", "serais", "aurais"],
          ["il / elle", "parlerait", "serait", "aurait"],
          ["nous", "parlerions", "serions", "aurions"],
          ["vous", "parleriez", "seriez", "auriez"],
          ["ils / elles", "parleraient", "seraient", "auraient"],
        ],
        note: "Samma ändelser som imparfait men en annan stam: infinitiven.",
      },
      {
        title: "Villkorssatser",
        head: ["Typ", "si-sats", "huvudsats", "Exempel"],
        rows: [
          ["Realistiskt", "si + presens", "presens / futur / imperativ", "Si tu viens, nous mangerons."],
          ["Hypotetiskt", "si + imparfait", "conditionnel", "Si j’avais de l’argent, je partirais."],
          ["Orealiserat", "si + plus-que-parfait", "conditionnel passé", "Si j’avais su, je serais venu."],
        ],
        note: "Efter si används aldrig futur eller conditionnel. Det är den vanligaste avancerade felkällan.",
      },
    ],
    examples: [
      { target: "Il faut que tu fasses tes devoirs.", sv: "Du måste göra dina läxor.", why: "il faut que kräver subjonctif: fasses.", note: "faire har oregelbunden subjonctif." },
      { target: "Je ne pense pas qu’il soit d’accord.", sv: "Jag tror inte att han håller med.", why: "Nekad åsikt uttrycker tvivel och tar subjonctif.", note: "Jämför Je pense qu’il est d’accord." },
      { target: "Si j’avais plus de temps, je voyagerais.", sv: "Om jag hade mer tid skulle jag resa.", why: "Hypotetiskt villkor: imparfait i si-satsen och conditionnel i huvudsatsen.", note: "avais är imparfait av avoir." },
      { target: "Si tu partais maintenant, tu arriverais à l’heure.", sv: "Om du åkte nu skulle du komma i tid.", why: "Samma mönster: imparfait + conditionnel.", note: "partais kan vara både imparfait och conditionnel till formen – sammanhanget avgör." },
      { target: "Elle a dit qu’elle viendrait le lendemain.", sv: "Hon sa att hon skulle komma dagen efter.", why: "Indirekt tal i dåtid: futur → conditionnel och demain → le lendemain.", note: "viendrait är conditionnel av venir." },
      { target: "Le film dont je t’ai parlé est sorti.", sv: "Filmen som jag berättade om har kommit ut.", why: "dont ersätter parler de + substantiv.", note: "dont kan inte följas av prepositionen de igen." },
      { target: "C’est la raison pour laquelle je suis venu.", sv: "Det är anledningen till att jag kom.", why: "pour laquelle används efter preposition när antecedenten är feminin.", note: "Alternativ: la raison pour laquelle / pour quoi." },
      { target: "Bien qu’il pleuve, nous sortons.", sv: "Fastän det regnar går vi ut.", why: "bien que tar alltid subjonctif.", note: "pleuve är subjonctif av pleuvoir." },
    ],
    compare: {
      title: "Indikativ eller subjonctif?",
      text: "Subjonctif visar talarens hållning till satsen. Samma faktum kan presenteras som konstaterande eller som vilja, tvivel och värdering.",
      rows: [
        ["Je pense qu’il vient.", "Jag tror att han kommer.", "Åsikt → indikativ"],
        ["Je ne pense pas qu’il vienne.", "Jag tror inte att han kommer.", "Tvivel → subjonctif"],
        ["Il est certain qu’il vient.", "Det är säkert att han kommer.", "Säkerhet → indikativ"],
        ["Il est possible qu’il vienne.", "Det är möjligt att han kommer.", "Möjlighet → subjonctif"],
        ["Quand il arrive, il salue.", "När han kommer hälsar han.", "Vana → indikativ"],
        ["Quand il arrivera, il saluera.", "När han kommer ska han hälsa.", "Framtid → futur, inte subjonctif"],
      ],
    },
    why: "Subjonctif och conditionnel löser två olika problem: subjonctif visar hur talaren förhåller sig till satsens innehåll, conditionnel placerar ett påstående i en hypotetisk eller artig ram. Franska väljer form efter betydelse, inte efter en mekanisk regel – därför måste du förstå varför formen används.",
    mistakes: [
      { wrong: "Il faut que tu viens.", right: "Il faut que tu viennes.", why: "il faut que kräver subjonctif, även om personen är densamma som i huvudsatsen." },
      { wrong: "Si j’aurais le temps, je viendrais.", right: "Si j’avais le temps, je viendrais.", why: "Efter si används imparfait, aldrig conditionnel." },
      { wrong: "Le livre que je parle est intéressant.", right: "Le livre dont je parle est intéressant.", why: "parler de kräver dont när det ersätts av ett relativt pronomen." },
      { wrong: "Il a dit qu’il viendra demain.", right: "Il a dit qu’il viendrait le lendemain.", why: "Indirekt tal i dåtid flyttar futur till conditionnel och demain till le lendemain." },
    ],
    exceptions: [
      "Subjonctif har oregelbundna former: sois, soyez, aie, ayez, aille, fasse, sache, puisse, veuille.",
      "Vissa uttryck tar indikativ trots att de liknar värderingar: il est évident que, il est certain que, il paraît que.",
      "Efter après que används indikativ i formell franska, medan avant que kräver subjonctif.",
    ],
    vocab: [
      ["cependant", "dock"], ["par conséquent", "följaktligen"], ["en revanche", "däremot"],
      ["d’ailleurs", "för övrigt"], ["autrement dit", "med andra ord"], ["malgré", "trots"],
      ["le point de vue", "synpunkten"], ["l’avantage", "fördelen"], ["l’inconvénient", "nackdelen"],
      ["la conséquence", "konsekvensen"], ["l’argument", "argumentet"], ["la proposition", "förslaget"],
    ],
    dialogue: {
      title: "Ett samtal om att flytta utomlands",
      lines: [
        ["Inès", "Si tu pouvais vivre n’importe où, où choisirais-tu ?", "Om du kunde bo var som helst, var skulle du välja?"],
        ["Thomas", "Je choisirais l’Espagne, bien que ma famille me manque.", "Jag skulle välja Spanien, fastän jag saknar min familj."],
        ["Inès", "Il faut que tu penses au travail avant de décider.", "Du måste tänka på jobbet innan du bestämmer dig."],
        ["Thomas", "Bien sûr. Mes parents disent que c’est une bonne idée.", "Visst. Mina föräldrar säger att det är en bra idé."],
        ["Inès", "Et que ferais-tu si tu ne trouvais pas de travail ?", "Och vad skulle du göra om du inte hittade något jobb?"],
        ["Thomas", "Je chercherais autre chose. Je ne crois pas que ce soit impossible.", "Jag skulle söka något annat. Jag tror inte att det är omöjligt."],
      ],
      note: "Dialogen blandar hypotetiska villkor (si tu pouvais … choisirais), subjonctif (il faut que tu penses) och indirekt tal (disent que c’est).",
    },
    practice: [
      { task: "Skriv tre hypotetiska villkorssatser om din framtid.", model: "Si j’habitais en France, je parlerais français tous les jours. Si j’avais le temps, je visiterais la Provence." },
      { task: "Återge en kort dialog i indirekt tal.", model: "Elle m’a demandé si je voulais venir et elle a dit que le film commençait à huit heures." },
    ],
    summary: [
      "Subjonctif används efter vilja, krav, känsla, tvivel och värdering.",
      "Efter si används presens eller imparfait – aldrig futur eller conditionnel.",
      "Indirekt tal flyttar tempus bakåt och ändrar tidsuttryck när inledningsverbet står i dåtid.",
      "Relativa pronomen väljs efter funktion: qui, que, dont, où, lequel.",
    ],
    apply: [
      "Skriv ett argumenterande stycke med minst tre subjonctifformer.",
      "Gör om fem direkta meningar till indirekt tal med il a dit que eller elle a demandé si.",
      "Skriv en hypotetisk framtidsvision med si-satser och conditionnel.",
    ],
  }),
];
