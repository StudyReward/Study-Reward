// Franska – ordförråd, tre progressionssteg.
// Orden lärs i fraser, med tabeller över ord Familjer, synonymer, falska
// vänner och fasta uttryck.

import { lesson } from "./helpers.mjs";

export const franskaOrdforrad = [
  lesson("ordforrad", "nyb1", {
    slug: "vardag",
    title: "Vardagens ord: familj, skola, siffror och tid",
    description: "Familj, skola, siffror, veckodagar, mat och klockan – orden du behöver varje dag, inlärda i hela fraser.",
    intro: "Franska vardagsord lärs bäst i fraser, eftersom uttalet ändras när orden möts i liaison: les amis uttalas ungefär ”lesami”. Här lär du familj, skola, siffror, dagar och klockan tillsammans med de fraser där de faktiskt används.",
    goals: [
      "Presentera din familj med rätt possessivt pronomen.",
      "Använda siffror, veckodagar och klockan i vardagliga meningar.",
      "Beställa enkelt på café och prata om mat.",
      "Känna igen de vanligaste falska vännerna i vardagsspråk.",
    ],
    explain: [
      "Familjeord lärs med genus: le père, la mère, le frère, la sœur. Possessiva pronomen kongruerar med substantivet, inte med ägaren: mon père, ma mère, mes parents. Framför vokal används mon även för feminina ord: mon école, eftersom ma école skulle stöta ihop.",
      "Siffror har några egenheter: 70 heter soixante-dix, 80 quatre-vingts och 90 quatre-vingt-dix. Ålder uttrycks med avoir: J’ai treize ans. Klockan frågas med Quelle heure est-il? Svaret är Il est huit heures. Halv och kvart uttrycks med et demie och et quart; mindre än hel timme med moins le quart.",
      "Matord och skolord används i fasta fraser. På café säger man un café, un croissant och l’addition, s’il vous plaît. I skolan: aller à l’école, avoir cours, faire ses devoirs. Lär fraserna som helheter så att du inte behöver bygga dem från grunden varje gång.",
    ],
    rules: [
      {
        title: "Familj och possessiva pronomen",
        text: "mon/ma/mes (min), ton/ta/tes (din), son/sa/ses (hans/hennes), notre/nos (vår), votre/vos (er), leur/leurs (deras). De kongruerar med substantivet.",
        examples: [["mon frère", "min bror"], ["ma sœur", "min syster"], ["mes parents", "mina föräldrar"], ["mon école", "min skola"]],
      },
      {
        title: "Siffror och ålder",
        text: "1–10: un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix. 70–99 byggs på 60 och 80: soixante-dix, quatre-vingts, quatre-vingt-dix. Ålder: avoir + ans.",
        examples: [["J’ai treize ans.", "Jag är tretton år."], ["Nous sommes vingt élèves.", "Vi är tjugo elever."], ["Il a quatre-vingts ans.", "Han är åttio år."]],
      },
      {
        title: "Klockan",
        text: "Quelle heure est-il? Il est + timme + heure(s). Il est huit heures et demie (8.30), et quart (8.15), moins le quart (8.45). Händelse: à huit heures.",
        examples: [["Il est huit heures.", "Klockan är åtta."], ["Il est midi.", "Klockan är tolv på dagen."], ["Le cours commence à neuf heures.", "Lektionen börjar klockan nio."]],
      },
      {
        title: "Café och mat",
        text: "Beställ med Je voudrais … eller Un … s’il vous plaît. Notan heter l’addition. Fråga om pris: Combien ça coûte?",
        examples: [["Un café, s’il vous plaît.", "En kaffe, tack."], ["Je voudrais un croissant.", "Jag skulle vilja ha en croissant."], ["L’addition, s’il vous plaît.", "Notan, tack."]],
      },
    ],
    tables: [
      {
        title: "Familjen",
        head: ["Franska", "Svenska", "Plural"],
        rows: [
          ["le père", "pappan", "les pères"],
          ["la mère", "mamman", "les mères"],
          ["le frère", "brodern", "les frères"],
          ["la sœur", "systern", "les sœurs"],
          ["les grands-parents", "mor- och farföräldrar", "les grands-parents"],
          ["l’enfant", "barnet", "les enfants"],
        ],
        note: "les parents betyder föräldrar, inte bara fäder.",
      },
      {
        title: "Veckodagar och månader",
        head: ["Franska", "Svenska"],
        rows: [
          ["lundi", "måndag"], ["mardi", "tisdag"], ["mercredi", "onsdag"],
          ["jeudi", "torsdag"], ["vendredi", "fredag"], ["samedi", "lördag"], ["dimanche", "söndag"],
        ],
        note: "Veckodagarna skrivs med liten bokstav. Månader: janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.",
      },
      {
        title: "Siffror",
        head: ["Tal", "Franska", "Tal", "Franska"],
        rows: [
          ["1", "un", "11", "onze"],
          ["3", "trois", "13", "treize"],
          ["5", "cinq", "15", "quinze"],
          ["7", "sept", "16", "seize"],
          ["9", "neuf", "20", "vingt"],
        ],
        note: "Framför vokal blir ett: un an, men une école. Siffran ett kongruerar med genus.",
      },
    ],
    examples: [
      { target: "Ma famille est petite.", sv: "Min familj är liten.", why: "ma kongruerar med famille, som är femininum.", note: "familie är femininum." },
      { target: "J’ai deux frères et une sœur.", sv: "Jag har två bröder och en syster.", why: "une kongruerar med sœur.", note: "deux är oförändrat." },
      { target: "Je vais à l’école à huit heures.", sv: "Jag går till skolan klockan åtta.", why: "à l’école och à huit heures är fasta tids- och platsuttryck.", note: "à + artikel dras ihop: à l’." },
      { target: "Quelle heure est-il ? Il est midi.", sv: "Hur mycket är klockan? Klockan är tolv.", why: "midi används utan heure.", note: "midi = mitt på dagen, minuit = midnatt." },
      { target: "Le cours commence à neuf heures et demie.", sv: "Lektionen börjar halv tio.", why: "et demie betyder halv och heure är femininum.", note: "à neuf heures et demie = 9.30." },
      { target: "Je prends un café et un croissant.", sv: "Jag tar en kaffe och en croissant.", why: "prendre används om att beställa något enkelt.", note: "un café = en espresso." },
      { target: "Mes grands-parents habitent à Nice.", sv: "Mina mor- och farföräldrar bor i Nice.", why: "mes kongruerar med plural grands-parents.", note: "Städer tar à." },
      { target: "Il est huit heures moins le quart.", sv: "Klockan är kvart i åtta.", why: "moins le quart betyder kvart i.", note: "mindre än hel timme räknas bakåt." },
    ],
    compare: {
      title: "heure eller fois?",
      text: "heure betyder timme och används om klockslag och varaktighet. fois betyder gång och används när något upprepas.",
      rows: [
        ["Il est trois heures.", "Klockan är tre.", "Klockslag → heure"],
        ["J’attends depuis deux heures.", "Jag har väntat i två timmar.", "Varaktighet → heure"],
        ["J’ai lu ce livre deux fois.", "Jag har läst den här boken två gånger.", "Upprepning → fois"],
        ["Une fois par semaine.", "En gång i veckan.", "Frekvens → fois"],
      ],
    },
    why: "Vardagsorden blir användbara först när de sitter i fraser. Familjen, siffrorna och klockan återkommer i nästan varje samtal, och franskt uttal förändras när ord möts. Genom att lära fraser får du både ordförråd och uttal på samma gång.",
    mistakes: [
      { wrong: "mon mère", right: "ma mère", why: "mère är femininum och tar ma. mon används bara framför vokal." },
      { wrong: "Il est huit heures et demi.", right: "Il est huit heures et demie.", why: "heure är femininum, därför demie med e." },
      { wrong: "J’ai faim (uttalat som ”je suis faim”).", right: "J’ai faim.", why: "Hunger uttrycks med avoir: avoir faim, avoir soif, avoir froid." },
      { wrong: "Je suis faim.", right: "J’ai faim.", why: "faim är ett substantiv och konstrueras med avoir, inte être." },
    ],
    exceptions: [
      "mon, ton och son används framför feminina ord som börjar med vokal: mon école, ton amie.",
      "quatre-vingts tappar s när ett annat tal följer: quatre-vingt-un.",
      "les parents betyder föräldrar. Vill man säga fäder används les pères.",
    ],
    vocab: [
      ["la famille", "familjen"], ["le père", "pappan"], ["la mère", "mamman"],
      ["le frère", "brodern"], ["la sœur", "systern"], ["les parents", "föräldrarna"],
      ["l’école", "skolan"], ["les devoirs", "läxorna"], ["le cours", "lektionen"],
      ["le petit-déjeuner", "frukosten"], ["l’eau", "vattnet"], ["l’addition", "notan"],
      ["aujourd’hui", "i dag"], ["demain", "i morgon"],
    ],
    dialogue: {
      title: "På caféet före skolan",
      lines: [
        ["Serveur", "Bonjour. Qu’est-ce que vous prenez ?", "God morgon. Vad tar ni?"],
        ["Léa", "Un café et un croissant, s’il vous plaît.", "En kaffe och en croissant, tack."],
        ["Serveur", "Autre chose ?", "Något mer?"],
        ["Léa", "Non, merci. Combien ça coûte ?", "Nej, tack. Hur mycket kostar det?"],
        ["Serveur", "Trois euros cinquante.", "Tre euro och femtio."],
        ["Léa", "Voilà. Merci, au revoir !", "Varsågod. Tack, hej då!"],
      ],
      note: "Qu’est-ce que vous prenez ? är standardfras i caféer. Voilà används när man räcker fram något.",
    },
    practice: [
      { task: "Presentera din familj i fyra meningar.", model: "Ma famille est petite. J’ai un frère et une sœur. Mes parents s’appellent Anna et Lars." },
      { task: "Berätta om en vanlig skoldag med klockslag.", model: "Je me lève à sept heures. Je vais à l’école à huit heures et je déjeune à midi." },
    ],
    summary: [
      "Familjeord lärs med genus, och possessivet kongruerar med substantivet.",
      "Siffrorna 70–99 byggs på 60 och 80: soixante-dix, quatre-vingts.",
      "Klockan: Il est huit heures et demie, moins le quart.",
      "Hunger och törst uttrycks med avoir: avoir faim, avoir soif.",
    ],
    apply: [
      "Skriv en veckoplanering med fem aktiviteter, dagar och klockslag.",
      "Beskriv din familj med minst sex familjeord.",
      "Skriv en cafébeställning på fyra repliker och öva den högt.",
    ],
  }),

  lesson("ordforrad", "forts1", {
    slug: "teman",
    title: "Teman för vardagen: resor, restaurang, hälsa och shopping",
    description: "Fraser för att resa, beställa mat, beskriva symtom och handla – med artiga former och typiska franska uttryck.",
    intro: "På den här nivån räcker det inte att kunna enstaka ord. Du behöver fraser som fungerar i situationen: köpa biljett, beställa mat, förklara var det gör ont och fråga efter en annan storlek. Lektionen samlar fyra teman som återkommer på resa och i vardagen.",
    goals: [
      "Köpa biljetter och fråga om avgångar och plattformar.",
      "Beställa mat och be om notan på restaurang.",
      "Beskriva symtom med avoir mal à.",
      "Handla kläder och fråga efter storlek och pris.",
    ],
    explain: [
      "Reseord hänger ihop med verben prendre, partir och arriver. Man prend le train, on part de la gare och on arrive à la gare. Biljetter är un billet aller simple eller un billet aller-retour. Frågan À quelle heure part le train? är mer användbar än att kunna part löst.",
      "På restaurang används commander (beställa) och demander (fråga). Artiga former är Je voudrais … och Pour moi, …. Notan heter l’addition, och man ber om den med L’addition, s’il vous plaît. Betala: payer par carte eller en espèces.",
      "Hälsa uttrycks med avoir mal à + kroppsdel: J’ai mal à la tête, au ventre, aux pieds. à och bestämd artikel dras ihop: à + le = au, à + les = aux. I affären behöver du la taille (storlek), essayer (prova) och ça coûte combien?",
    ],
    rules: [
      {
        title: "Resor och transport",
        text: "prendre le train, l’avion, le bus. partir de och arriver à. un billet aller-retour = tur och retur. le quai = plattformen, la gare = stationen.",
        examples: [["Je voudrais un billet aller-retour.", "Jag skulle vilja ha en tur- och returbiljett."], ["À quelle heure part le train ?", "När går tåget?"], ["Le train part du quai numéro trois.", "Tåget går från plattform tre."]],
      },
      {
        title: "Restaurang och beställning",
        text: "commander = beställa, demander = fråga. Artigt: Je voudrais …, Pour moi, …. l’addition = notan. payer par carte = betala med kort.",
        examples: [["Je voudrais une soupe, s’il vous plaît.", "Jag skulle vilja ha en soppa, tack."], ["Pour moi, le poulet.", "För mig, kycklingen."], ["L’addition, s’il vous plaît.", "Notan, tack."]],
      },
      {
        title: "Hälsa och symtom",
        text: "avoir mal à + bestämd artikel + kroppsdel: à la tête, au ventre, aux pieds. Fråga: Qu’est-ce qui ne va pas? Svar: J’ai mal ici, j’ai de la fièvre.",
        examples: [["J’ai mal à la tête.", "Jag har ont i huvudet."], ["J’ai mal aux pieds.", "Jag har ont i fötterna."], ["J’ai de la fièvre depuis hier.", "Jag har haft feber sedan i går."]],
      },
      {
        title: "Shopping och kläder",
        text: "la taille = storleken, essayer = prova, ça coûte combien? = hur mycket kostar det? Je le prends = jag tar den.",
        examples: [["Vous l’avez en plus grande taille ?", "Har ni den i större storlek?"], ["Je peux l’essayer ?", "Får jag prova den?"], ["Je le prends.", "Jag tar den."]],
      },
    ],
    tables: [
      {
        title: "Transport och resa",
        head: ["Franska", "Svenska", "Fras"],
        rows: [
          ["le billet", "biljetten", "un billet pour Paris"],
          ["le train", "tåget", "prendre le train"],
          ["le quai", "plattformen", "sur le quai"],
          ["la gare", "stationen", "arriver à la gare"],
          ["le départ", "avgången", "le départ à huit heures"],
          ["l’arrivée", "ankomsten", "l’arrivée à dix heures"],
        ],
        note: "aller simple = enkelbiljett, aller-retour = tur och retur.",
      },
      {
        title: "Restaurangfraser",
        head: ["Franska", "Svenska"],
        rows: [
          ["Une table pour deux, s’il vous plaît.", "Ett bord för två, tack."],
          ["Qu’est-ce que vous recommandez ?", "Vad rekommenderar ni?"],
          ["Je voudrais …", "Jag skulle vilja ha …"],
          ["Je suis allergique à …", "Jag är allergisk mot …"],
          ["L’addition, s’il vous plaît.", "Notan, tack."],
        ],
        note: "Je voudrais är artigare än je veux och passar i servicesituationer.",
      },
      {
        title: "Kroppen och avoir mal à",
        head: ["Kroppsdel", "Fras", "Svenska"],
        rows: [
          ["la tête", "J’ai mal à la tête.", "Jag har ont i huvudet."],
          ["la gorge", "J’ai mal à la gorge.", "Jag har ont i halsen."],
          ["le ventre", "J’ai mal au ventre.", "Jag har ont i magen."],
          ["les pieds", "J’ai mal aux pieds.", "Jag har ont i fötterna."],
        ],
        note: "à + le = au, à + les = aux. Det är därför det heter au ventre och aux pieds.",
      },
    ],
    examples: [
      { target: "Je voudrais un billet aller-retour pour Lyon.", sv: "Jag skulle vilja ha en tur- och returbiljett till Lyon.", why: "aller-retour är fast fras för tur och retur.", note: "pour + stad anger destination." },
      { target: "À quelle heure part le prochain train ?", sv: "När går nästa tåg?", why: "part är tredje person singular av partir.", note: "prochain kongruerar med train." },
      { target: "Une table pour deux, s’il vous plaît.", sv: "Ett bord för två, tack.", why: "pour deux betyder för två personer.", note: "s’il vous plaît är standard för artighet." },
      { target: "Je voudrais la soupe et un verre d’eau.", sv: "Jag skulle vilja ha soppan och ett glas vatten.", why: "un verre d’eau = ett glas vatten.", note: "de + vokal dras ihop: d’eau." },
      { target: "J’ai mal à la tête depuis ce matin.", sv: "Jag har ont i huvudet sedan i morse.", why: "avoir mal à + la tête.", note: "depuis + tidpunkt = sedan." },
      { target: "J’ai mal aux yeux quand je lis.", sv: "Jag har ont i ögonen när jag läser.", why: "à + les dras ihop till aux.", note: "Samma mönster som au." },
      { target: "Vous l’avez en plus grande taille ?", sv: "Har ni den i större storlek?", why: "l’ ersätter klädesplagget och står före avoir.", note: "taille används om klädstorlek." },
      { target: "Je le prends. Je peux payer par carte ?", sv: "Jag tar den. Kan jag betala med kort?", why: "le ersätter det köpta föremålet.", note: "par carte = med kort." },
    ],
    compare: {
      title: "commander eller demander?",
      text: "commander betyder beställa, demander betyder fråga eller be om. I en restaurang kommanderar man maten men demander l’addition.",
      rows: [
        ["Je commande une pizza.", "Jag beställer en pizza.", "Beställa → commander"],
        ["Je demande l’addition.", "Jag ber om notan.", "Be om → demander"],
        ["Il demande où est la gare.", "Han frågar var stationen är.", "Fråga → demander"],
        ["Nous commandons deux cafés.", "Vi beställer två kaffe.", "Beställa → commander"],
      ],
    },
    why: "I servicesituationer är frasen viktigare än det enskilda ordet. Fasta uttryck som Je voudrais …, J’ai mal à … och Vous l’avez en …? gör att du kan hantera situationen även när ordförrådet inte räcker. Lär dem som mönster och byt ut det som varierar.",
    mistakes: [
      { wrong: "J’ai mal à les pieds.", right: "J’ai mal aux pieds.", why: "à + les dras ihop till aux. Sammandragningen är obligatorisk." },
      { wrong: "Je suis malade de la tête.", right: "J’ai mal à la tête.", why: "Symtom på en kroppsdel uttrycks med avoir mal à, inte être malade de." },
      { wrong: "Je veux l’addition.", right: "Je voudrais l’addition, s’il vous plaît.", why: "Je veux låter krävande. Je voudrais är den artiga formen." },
      { wrong: "J’ai mal au tête.", right: "J’ai mal à la tête.", why: "tête är femininum, därför à la. au används bara framför maskulina ord: au ventre." },
    ],
    exceptions: [
      "avoir mal à böjs inte efter personens genus: J’ai mal, tu as mal, il a mal.",
      "Några klädesplagg använder taille även i plural: deux tailles différentes.",
      "I Québec används parfois d’autres expressions, men i fransk skola gäller standardfranska.",
    ],
    vocab: [
      ["le billet", "biljetten"], ["le quai", "plattformen"], ["la gare", "stationen"],
      ["partir", "åka / gå"], ["l’addition", "notan"], ["le serveur", "servitören"],
      ["la taille", "storleken"], ["essayer", "prova"], ["la pharmacie", "apoteket"],
      ["l’ordonnance", "receptet"], ["la douleur", "smärtan"], ["le magasin", "affären"],
    ],
    dialogue: {
      title: "På restaurang",
      lines: [
        ["Serveur", "Bonsoir. Vous avez réservé ?", "God kväll. Har ni bokat?"],
        ["Lucie", "Non, une table pour deux, s’il vous plaît.", "Nej, ett bord för två, tack."],
        ["Serveur", "Bien sûr. Qu’est-ce que vous prenez ?", "Visst. Vad tar ni?"],
        ["Lucie", "Pour moi, la soupe et le poulet. Et un verre d’eau.", "För mig, soppan och kycklingen. Och ett glas vatten."],
        ["Serveur", "Autre chose ?", "Något mer?"],
        ["Lucie", "Non, merci. L’addition, s’il vous plaît.", "Nej, tack. Notan, tack."],
      ],
      note: "Vous avez réservé ? är passé composé av réserver. Bien sûr betyder självklart.",
    },
    practice: [
      { task: "Köp en tur- och returbiljett och fråga efter avgångstiden.", model: "Je voudrais un billet aller-retour pour Marseille. À quelle heure part le train ?" },
      { task: "Förklara för en läkare var det gör ont och hur länge.", model: "J’ai mal à la gorge depuis hier et j’ai de la fièvre." },
    ],
    summary: [
      "Resefraser lärs som helheter: un billet aller-retour, À quelle heure part …?",
      "commander = beställa, demander = fråga eller be om.",
      "avoir mal à + kroppsdel, med sammandragningarna au och aux.",
      "I affären: la taille, essayer, ça coûte combien?",
    ],
    apply: [
      "Skriv en restaurangdialog på sex repliker med beställning och notan.",
      "Skriv ett meddelande där du bokar ett hotellrum för två nätter.",
      "Beskriv tre symtom och vad du skulle säga på apoteket.",
    ],
  }),

  lesson("ordforrad", "fordj1", {
    slug: "nyanser",
    title: "Nyanserat ordförråd: samhälle, medier och språkliga nyanser",
    description: "Ord för samhälle, medier, miljö och arbete – plus synonymer, kollokationer och idiom som gör franskan precis.",
    intro: "På fördjupningsnivån handlar ordförrådet om precision. Franska har många närliggande ord med olika stilnivå, och kollokationerna skiljer sig från svenskan. Här bygger du ett språk för samhällsfrågor, medier och argumentation.",
    goals: [
      "Använda centrala ord för samhälle, medier, miljö och arbetsliv.",
      "Skilja mellan synonymer med olika stilnivå.",
      "Använda fasta förbindelser som prendre une décision.",
      "Förstå och använda vanliga franska idiom.",
    ],
    explain: [
      "Franska bildar samhällsord med suffix: -tion (information), -té (liberté), -isme (capitalisme), -ment (gouvernement). Prefix som in-, im- och dé- nekar eller vänder betydelsen: possible → impossible, faire → défaire. Genom att känna igen suffix och prefix kan du förstå nya ord i texter.",
      "Synonymer skiljer sig i stil. dire är neutralt, affirmer hävdar, déclarer förklarar officiellt och souligner understryker. I nyhetstexter används de senare oftare. Samma sak gäller problem: problème är neutralt, difficulté betyder svårighet och enjeu betyder insats eller fråga som står på spel.",
      "Kollokationer är fasta förbindelser: prendre une décision, poser une question, faire une erreur, faire attention, assumer la responsabilité. Idiom som avoir la tête dans les nuages (dagdrömma), mettre les pieds dans le plat (göra bort sig) och avoir le bras long (ha inflytande) gör språket levande men passar bäst i tal och informell text.",
    ],
    rules: [
      {
        title: "Ordets byggstenar",
        text: "Suffix: -tion (handling), -té (egenskap), -isme (rörelse/system), -ment (resultat eller institution). Prefix: in-/im- (inte), dé- (av/göra ogjord), re- (igen).",
        examples: [["l’information", "informationen"], ["la responsabilité", "ansvaret"], ["le journaliste", "journalisten"], ["impossible", "omöjlig"]],
      },
      {
        title: "Synonymer med stilnivå",
        text: "dire är neutralt, affirmer hävdar, déclarer meddelar officiellt, souligner understryker. Välj efter situation och hållning.",
        examples: [["Il a affirmé que …", "Han hävdade att …"], ["Elle a souligné l’importance.", "Hon underströk vikten."], ["Le ministre a déclaré que …", "Ministern meddelade att …"]],
      },
      {
        title: "Kollokationer",
        text: "prendre une décision, poser une question, faire une erreur, faire attention, assumer la responsabilité, tirer une conclusion.",
        examples: [["prendre une décision", "fatta ett beslut"], ["poser une question", "ställa en fråga"], ["faire attention", "vara försiktig / uppmärksam"]],
      },
      {
        title: "Idiom",
        text: "Idiom kan inte översättas ordagrant. Lär dem med en situation och en svensk motsvarighet. Använd dem sparsamt i formell text.",
        examples: [["avoir la tête dans les nuages", "dagdrömma"], ["mettre les pieds dans le plat", "göra bort sig"], ["avoir le bras long", "ha inflytande"]],
      },
    ],
    tables: [
      {
        title: "Samhälle och medier",
        head: ["Franska", "Svenska", "Exempel"],
        rows: [
          ["la société", "samhället", "la société moderne"],
          ["le gouvernement", "regeringen", "le gouvernement décide"],
          ["la nouvelle", "nyheten", "une nouvelle importante"],
          ["la presse", "pressen", "la presse écrite"],
          ["l’environnement", "miljön", "protéger l’environnement"],
          ["le développement", "utvecklingen", "le développement durable"],
        ],
        note: "Många samhällsord är internationella, men genus och uttal måste läras in.",
      },
      {
        title: "Synonymer och motsatser",
        head: ["Ord", "Synonym", "Motsats"],
        rows: [
          ["grand", "vaste", "petit"],
          ["difficile", "compliqué", "facile"],
          ["augmenter", "monter", "diminuer"],
          ["permettre", "autoriser", "interdire"],
          ["important", "essentiel", "insignifiant"],
        ],
        note: "Synonymerna är inte alltid utbytbara. Kontrollera sammanhanget.",
      },
      {
        title: "Vanliga idiom",
        head: ["Idiom", "Bokstavligt", "Betydelse"],
        rows: [
          ["avoir la tête dans les nuages", "ha huvudet i molnen", "dagdrömma"],
          ["mettre les pieds dans le plat", "sätta fötterna i fatet", "göra bort sig"],
          ["avoir le bras long", "ha lång arm", "ha inflytande"],
          ["avoir le coup de foudre", "få blixten", "bli förälskad vid första ögonkastet"],
        ],
        note: "Idiomen är vanliga i tal men bör användas med eftertanke i formell text.",
      },
    ],
    examples: [
      { target: "Le gouvernement a pris une décision importante.", sv: "Regeringen har fattat ett viktigt beslut.", why: "prendre une décision är den fasta förbindelsen.", note: "Passé composé med avoir." },
      { target: "La pollution est un problème grave dans les villes.", sv: "Föroreningarna är ett allvarligt problem i städerna.", why: "pollution bildas med -tion av polluer.", note: "grave framför substantivet betyder allvarlig." },
      { target: "Selon la presse, la situation s’est améliorée.", sv: "Enligt pressen har situationen förbättrats.", why: "selon anger källa och är vanligt i nyhetsspråk.", note: "s’améliorer är reflexivt." },
      { target: "Il faut faire attention aux énergies renouvelables.", sv: "Man måste uppmärksamma förnybar energi.", why: "faire attention à är en fast förbindelse.", note: "à + les = aux." },
      { target: "Beaucoup de jeunes se préoccupent de l’environnement.", sv: "Många unga bryr sig om miljön.", why: "se préoccuper de betyder bry sig om eller oroa sig för.", note: "de + l’ dras ihop." },
      { target: "Le journaliste a affirmé que l’information était fausse.", sv: "Journalisten hävdade att informationen var falsk.", why: "affirmer är formellt och vanligt i nyhetstexter.", note: "Indirekt tal: était i stället för est." },
      { target: "Je ne suis pas d’accord avec cette proposition.", sv: "Jag håller inte med om det förslaget.", why: "être d’accord avec = hålla med om.", note: "cette kongruerar med proposition." },
      { target: "Il faut tenir compte des conséquences.", sv: "Man måste ta hänsyn till konsekvenserna.", why: "tenir compte de är en fast förbindelse.", note: "des = de + les." },
    ],
    compare: {
      title: "dire, affirmer och déclarer",
      text: "Alla tre handlar om att säga något, men stilnivån skiljer sig. dire är neutralt, affirmer hävdar och déclarer är ett officiellt meddelande.",
      rows: [
        ["Il a dit qu’il viendrait.", "Han sa att han skulle komma.", "Neutralt → dire"],
        ["Il a affirmé qu’il viendrait.", "Han hävdade att han skulle komma.", "Hävdande → affirmer"],
        ["Le ministre a déclaré que …", "Ministern meddelade att …", "Officiellt → déclarer"],
        ["Elle a souligné que c’était important.", "Hon underströk att det var viktigt.", "Understrykande → souligner"],
      ],
    },
    why: "Ett rikt ordförråd handlar om att välja rätt ord i rätt sammanhang. Kollokationer och stilnivåer gör meningarna naturliga, och suffixkunskapen gör att du kan läsa svårare texter utan att stanna vid varje nytt ord.",
    mistakes: [
      { wrong: "faire une décision", right: "prendre une décision", why: "Franska använder prendre med décision, inte faire." },
      { wrong: "faire une question", right: "poser une question", why: "Frågor ställs med poser. faire une question betyder att framställa en fråga som objekt." },
      { wrong: "Actuellement, je suis fatigué (menar ”faktiskt”).", right: "En fait, je suis fatigué.", why: "actuellement betyder för närvarande, inte faktiskt. en fait betyder faktiskt." },
      { wrong: "Je suis d’accord à toi.", right: "Je suis d’accord avec toi.", why: "d’accord konstrueras med avec, inte à." },
    ],
    exceptions: [
      "Suffixet -ment bildar både adverb (rapidement) och substantiv (gouvernement). Sammanhanget avgör.",
      "Vissa idiom har motsvarighet i svenskan men olika bild: avoir le bras long motsvarar inte ”ha lång arm” ordagrant.",
      "I formell text undviks idiom som avoir le coup de foudre. Använd dem i tal och informella texter.",
    ],
    vocab: [
      ["la société", "samhället"], ["le gouvernement", "regeringen"], ["la nouvelle", "nyheten"],
      ["la presse", "pressen"], ["l’environnement", "miljön"], ["le développement", "utvecklingen"],
      ["l’inégalité", "ojämlikheten"], ["la proposition", "förslaget"], ["la conséquence", "konsekvensen"],
      ["la majorité", "majoriteten"], ["le sondage", "enkäten"], ["l’accord", "överenskommelsen"],
    ],
    dialogue: {
      title: "Debatt om skärmtid",
      lines: [
        ["Éva", "Je pense que les jeunes passent trop de temps devant les écrans.", "Jag tycker att unga tillbringar för mycket tid framför skärmarna."],
        ["Alex", "Je suis en partie d’accord, mais il faut tenir compte qu’ils apprennent aussi.", "Jag håller delvis med, men man måste ta hänsyn till att de också lär sig."],
        ["Éva", "C’est vrai, bien que beaucoup perdent la concentration.", "Det är sant, fastän många tappar koncentrationen."],
        ["Alex", "Selon une étude récente, le problème est l’usage le soir.", "Enligt en ny studie är problemet användningen på kvällen."],
        ["Éva", "Alors la solution n’est pas d’interdire, mais de fixer des limites.", "Då är lösningen inte att förbjuda, utan att sätta gränser."],
        ["Alex", "Exactement. Ainsi tout le monde y gagne.", "Precis. Så vinner alla."],
      ],
      note: "Fraserna je pense que, je suis en partie d’accord, selon une étude och non pas … mais är typiska för argumenterande samtal.",
    },
    practice: [
      { task: "Skriv ett kort argumenterande stycke om miljön med minst tre samhällsord.", model: "La pollution est un problème grave. Il faut prendre des mesures et tenir compte du développement durable." },
      { task: "Använd tre idiom i korta meningar om skolan.", model: "Hier, j’ai mis les pieds dans le plat en classe. Aujourd’hui, j’ai la tête dans les nuages." },
    ],
    summary: [
      "Suffix som -tion, -té och -isme hjälper dig förstå nya ord.",
      "Synonymer har olika stilnivå: dire, affirmer, déclarer och souligner.",
      "Kollokationer lärs som enheter: prendre une décision, poser une question.",
      "Idiom gör språket levande men används sparsamt i formell text.",
    ],
    apply: [
      "Läs en kort nyhetstext och markera fem ord med suffix du känner igen.",
      "Skriv fem meningar med kollokationer från tabellen.",
      "Förbered tre argument i en samhällsfråga och använd minst två idiom.",
    ],
  }),
];
