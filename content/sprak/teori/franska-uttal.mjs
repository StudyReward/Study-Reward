// Franska – uttal och stavning, tre progressionssteg.
// Fokus på ljud som saknas i svenskan, stumma bokstäver, liaison, elision
// och sambandet mellan stavning och uttal.

import { lesson } from "./helpers.mjs";

export const franskaUttal = [
  lesson("uttal", "nyb1", {
    slug: "ljud",
    title: "Alfabetet, ljud och stavning",
    description: "Franska ljud som saknas i svenskan: nasala vokaler, u och ou, stumma slutbokstäver, accenter och h muet.",
    intro: "Franska stavas inte som det låter, och många bokstäver i slutet av ord uttalas inte alls. Samtidigt finns det tydliga mönster: nasala vokaler markeras av n eller m, och accenter visar vilket e-ljud som gäller. Den här lektionen ger dig de ljud som skiljer sig mest från svenskan.",
    goals: [
      "Uttala nasala vokaler som an, in, on och un.",
      "Skilja på u och ou.",
      "Förstå vilka slutbokstäver som är stumma.",
      "Känna igen accenternas betydelse för uttalet.",
    ],
    explain: [
      "Franska har fyra nasala vokaler: an/en (som i enfant), in/ain/ein (som i vin), on (som i bon) och un (som i brun). Näsan är öppen och luften går delvis genom näsan, men själva n:et uttalas inte som i svenskan. Det är skillnaden mellan bon (bra) och bonne (bra, femininum), där det andra ordet har ett tydligt n.",
      "u och ou är två olika ljud. u uttalas med läpparna rundade och tungan långt fram, ungefär som en blandning av svenskt y och u. ou uttalas som svenskt o i ”ko”. Jämför tu (du) och tout (allt), eller rue (gata) och roue (hjul). Många svenskar uttalar u som ou, vilket kan ändra betydelsen.",
      "Franska ord har ofta stumma slutbokstäver: s, t, d, x och e. Det heter les, petit och grand, men s, t och d hörs inte. Undantag finns, särskilt i lånord och i vissa vanliga ord som avec och sept. Accenter visar uttal: é är ett slutet e, è och ê är öppna e-ljud, och ç uttalas som s framför a, o och u.",
    ],
    rules: [
      {
        title: "Nasala vokaler",
        text: "an, am, en, em uttalas som ett nasalt a-ljud. in, im, ain, ein är ett nasalt ä-ljud. on, om är ett nasalt å-ljud. un, um är ett nasalt ö-ljud.",
        examples: [["enfant", "barn (nasalt a)"], ["vin", "vin (nasalt ä)"], ["bon", "bra (nasalt å)"], ["brun", "brun (nasalt ö)"]],
      },
      {
        title: "u och ou",
        text: "u är ett främre, rundat ljud utan motsvarighet i svenskan. ou är ett vanligt o-ljud. Skillnaden är betydelseskiljande.",
        examples: [["tu", "du"], ["tout", "allt"], ["rue", "gata"], ["roue", "hjul"]],
      },
      {
        title: "Stumma slutbokstäver",
        text: "s, t, d, x och e uttalas oftast inte i slutet av ord. Ändå påverkar de stavningen och ibland liaison med nästa ord.",
        examples: [["les", "le (s stumt)"], ["petit", "peti (t stumt)"], ["grand", "gran (d stumt)"], ["heureux", "örö (x stumt)"]],
      },
      {
        title: "Accenter",
        text: "é är slutet e, è och ê är öppna e-ljud, ç är s framför a, o, u. Accenten kan också skilja ord: ou (eller) och où (var).",
        examples: [["café", "kafé"], ["père", "pär (öppet e)"], ["français", "s-ljud med cedilj"], ["où", "var"]],
      },
    ],
    tables: [
      {
        title: "Nasala vokaler",
        head: ["Stavning", "Uttal", "Exempel"],
        rows: [
          ["an / am / en / em", "nasalt a", "enfant, temps"],
          ["in / im / ain / ein", "nasalt ä", "vin, pain"],
          ["on / om", "nasalt å", "bon, nom"],
          ["un / um", "nasalt ö", "brun, parfum"],
        ],
        note: "När n eller m följs av en vokal uttalas de: bonne har tydligt n.",
      },
      {
        title: "Accenter",
        head: ["Accent", "Ljud", "Exempel"],
        rows: [
          ["é", "slutet e", "café"],
          ["è", "öppet e", "père"],
          ["ê", "öppet e, långt", "fête"],
          ["ç", "s framför a/o/u", "français"],
        ],
        note: "Accenten är en del av stavningen och får inte utelämnas i skrift.",
      },
      {
        title: "Vanliga ljudkombinationer",
        head: ["Stavning", "Ljud", "Exempel"],
        rows: [
          ["ch", "sj", "chat"],
          ["gn", "nj", "montagne"],
          ["qu", "k", "quatre"],
          ["ph", "f", "photo"],
          ["-tion", "sjon", "nation"],
        ],
        note: "Kombinationerna är regelbundna och gör att du kan läsa nya ord.",
      },
    ],
    examples: [
      { target: "Bonjour, je m’appelle Louise.", sv: "Hej, jag heter Louise.", why: "on i bonjour är nasalt, och je m’appelle dras ihop.", note: "appelle har ett tydligt ljud i slutet." },
      { target: "J’habite à Paris.", sv: "Jag bor i Paris.", why: "h är stumt i habite, och à markerar prepositionen.", note: "Paris uttalas utan s." },
      { target: "Tu es français ?", sv: "Är du fransk?", why: "u i tu är det främre u-ljudet, och ç i français ger s-ljud.", note: "Frågan markeras med intonation." },
      { target: "Il est grand et petit.", sv: "Han är stor och liten.", why: "d i grand och t i petit är stumma.", note: "et uttalas ”e” med öppet e." },
      { target: "Une enfant brune.", sv: "Ett brunt barn (flicka).", why: "un/en uttalas nasalt när de följs av konsonant.", note: "une har tydligt n eftersom n följs av vokal? Nej – une uttalas med n." },
      { target: "Le chat est sur la table.", sv: "Katten är på bordet.", why: "ch uttalas som sj, och s i est är stumt.", note: "sur har ett tydligt s." },
      { target: "Nous mangeons à midi.", sv: "Vi äter klockan tolv.", why: "ge framför o behåller sje-ljudet genom e: mangeons.", note: "à midi = klockan tolv på dagen." },
      { target: "La montagne est haute.", sv: "Berget är högt.", why: "gn uttalas nj, och h i haute är stumt.", note: "haute har öppet o-ljud." },
    ],
    compare: {
      title: "u och ou",
      text: "Ljuden är lätta att blanda ihop för svenskar. u bildas med tungan långt fram och rundade läppar; ou är ett bakre o-ljud. Träna på minimala par.",
      rows: [
        ["tu", "du", "Främre u"],
        ["tout", "allt", "Bakre o"],
        ["rue", "gata", "Främre u"],
        ["roue", "hjul", "Bakre o"],
        ["dessus", "ovanpå", "Främre u"],
        ["dessous", "under", "Bakre o"],
      ],
    },
    why: "Franskt uttal styrs av stavningen, men reglerna är annorlunda än i svenskan. När du kan de nasala vokalerna, u/ou och de stumma slutbokstäverna kan du läsa nya ord högt och göra dig förstådd, även om du ännu inte kan alla ord.",
    mistakes: [
      { wrong: "Uttala n i bon som i svenskt ”bon”.", right: "Uttala nasalt: bon.", why: "I nasala vokaler uttalas inte n separat. bonne däremot har tydligt n." },
      { wrong: "Uttala u som ou.", right: "Uttala u med främre tungläge.", why: "tu och tout är olika ord. Ljudet måste skiljas." },
      { wrong: "Uttala s i les och t i petit.", right: "Låt dem vara stumma.", why: "Slutbokstäverna är oftast stumma, utom vid liaison." },
      { wrong: "Skriva francais utan cedilj.", right: "Skriva français.", why: "ç behövs för att c ska uttalas som s framför a." },
    ],
    exceptions: [
      "avec uttalas med tydligt k i slutet, och sept med tydligt t.",
      "h är stumt i de flesta ord, men det finns h aspiré där liaison är förbjuden: le héros.",
      "I lånord kan slutbokstäver uttalas, till exempel i week-end.",
    ],
    vocab: [
      ["bonjour", "hej / god dag"], ["merci", "tack"], ["enfant", "barn"], ["vin", "vin"],
      ["bon", "bra"], ["brun", "brun"], ["rue", "gata"], ["roue", "hjul"],
      ["chat", "katt"], ["montagne", "berg"], ["français", "fransk"], ["café", "café"],
    ],
    dialogue: {
      title: "Att presentera sig högt",
      lines: [
        ["Léa", "Bonjour ! Je m’appelle Léa. Et toi ?", "Hej! Jag heter Léa. Och du?"],
        ["Hugo", "Salut, moi c’est Hugo. Tu es française ?", "Hej, jag heter Hugo. Är du fransk?"],
        ["Léa", "Non, je suis suédoise. J’habite à Stockholm.", "Nej, jag är svensk. Jag bor i Stockholm."],
        ["Hugo", "Moi, j’habite à Paris. Tu parles français ?", "Jag bor i Paris. Talar du franska?"],
        ["Léa", "Un peu. J’apprends à l’école.", "Lite. Jag lär mig i skolan."],
      ],
      note: "Läs dialogen högt och var noga med nasala ljud i bonjour, français och un peu, samt stumt h i habite.",
    },
    practice: [
      { task: "Läs upp alfabetet och bokstavera ditt namn.", model: "E-l-i-n: e, elle, i, enne." },
      { task: "Läs tio ord ur ordlistan högt och spela in dig.", model: "bonjour, merci, enfant, vin, bon, brun, rue, roue, chat, montagne." },
    ],
    summary: [
      "Franska har fyra nasala vokaler: an, in, on och un.",
      "u och ou är olika ljud och kan skilja betydelsen.",
      "Slutbokstäverna s, t, d, x och e uttalas oftast inte.",
      "Accenter som é, è och ç påverkar uttalet och måste skrivas.",
    ],
    apply: [
      "Spela in dig när du läser dialogen och jämför med en modell.",
      "Skriv fem ord med nasal vokal och fem utan och läs dem högt.",
      "Förklara skillnaden mellan rue och roue för en klasskamrat.",
    ],
  }),

  lesson("uttal", "forts1", {
    slug: "betoning",
    title: "Betoning, liaison och elision",
    description: "Hur franska ord binds samman i tal: betoning på frasens sista stavelse, obligatorisk och förbjuden liaison samt elision.",
    intro: "Franska har inte betoning på varje ord utan på hela frasen, och ord binds ofta samman. Liaison och elision är inte dekoration – de är en del av det normala uttalet och avgör om du låter förståelig. Här lär du reglerna och de vanligaste undantagen.",
    goals: [
      "Placera betoningen på frasens sista stavelse.",
      "Använda liaison i de fall där den är obligatorisk.",
      "Förstå när liaison är förbjuden.",
      "Använda elision korrekt: l’, j’, qu’, d’.",
    ],
    explain: [
      "Fransk betoning ligger på frasens sista stavelse, inte på varje ord. I une petite maison betonas -son, och de andra stavelserna är svagare. Om du betonar varje ord för sig låter det svenskt. Tänk i grupper: [une petite maison] är en betoningsenhet.",
      "Liaison innebär att en stum slutkonsonant uttalas när nästa ord börjar med vokal eller stumt h. Les amis uttalas ”lesami”, vous avez som ”vusave”. Liaison är obligatorisk efter bestämd artikel, pronomen och i fasta uttryck, men förbjuden efter et och framför h aspiré. Efter un är liaison vanlig i vissa uttryck men inte obligatorisk.",
      "Elision innebär att en vokal faller bort framför en annan vokal: le → l’, la → l’, je → j’, que → qu’, de → d’. Det gäller även ce → c’ och ne → n’. Elision är obligatorisk i skrift, utom i vissa fall som si + il → s’il (men si + elle → si elle).",
    ],
    rules: [
      {
        title: "Betoning i frasen",
        text: "Betona sista stavelsen i en betoningsgrupp. Grupper avgränsas av pauser och kan bestå av flera ord.",
        examples: [["une petite maison", "betoning på -son"], ["je ne sais pas", "betoning på pas"], ["à demain", "betoning på -main"]],
      },
      {
        title: "Liaison",
        text: "En stum slutkonsonant uttalas före vokal eller stumt h. Vanliga ljud: s → z, t → t, n → n. Liaison är obligatorisk efter les, des, mes, vos, nous, vous, ils, elles och i fasta uttryck.",
        examples: [["les amis", "lesami"], ["vous avez", "vusave"], ["un homme", "unom"], ["c’est ici", "setisi"]],
      },
      {
        title: "Elision",
        text: "le, la, je, que, de, ce och ne tappar sin vokal framför vokal eller stumt h: l’école, j’aime, qu’il, d’accord, c’est, n’est.",
        examples: [["l’école", "skolan"], ["j’aime", "jag tycker om"], ["qu’il vienne", "att han kommer"], ["c’est", "det är"]],
      },
      {
        title: "När liaison inte görs",
        text: "Efter et görs aldrig liaison. Framför h aspiré görs ingen liaison. Efter ett singularsubstantiv i vissa sammanhang är liaison valfri.",
        examples: [["et il", "e il (ingen liaison)"], ["le héros", "le ero (h aspiré)"], ["les héros", "le ero (ingen liaison)"]],
      },
    ],
    tables: [
      {
        title: "Liaison",
        head: ["Typ", "Exempel", "Uttal"],
        rows: [
          ["Obligatorisk efter artikel", "les amis", "lesami"],
          ["Obligatorisk efter pronomen", "vous avez", "vusave"],
          ["Obligatorisk i fast fras", "c’est ici", "setisi"],
          ["Förbjuden efter et", "et il", "e il"],
          ["Förbjuden vid h aspiré", "les héros", "le ero"],
        ],
        note: "Liaison handlar om ljud, inte om bokstäver. Lär dig fraserna som helheter.",
      },
      {
        title: "Elision",
        head: ["Ursprunglig form", "Före vokal", "Exempel"],
        rows: [
          ["le / la", "l’", "l’école"],
          ["je", "j’", "j’aime"],
          ["que", "qu’", "qu’il"],
          ["de", "d’", "d’accord"],
          ["ce", "c’", "c’est"],
        ],
        note: "Elision är obligatorisk i skrift och gäller även ne → n’.",
      },
      {
        title: "Betoningsgrupper",
        head: ["Fras", "Betonad stavelse", "Betydelse"],
        rows: [
          ["je vais à l’école", "-cole", "jag går till skolan"],
          ["il ne comprend pas", "pas", "han förstår inte"],
          ["une belle journée", "-née", "en vacker dag"],
        ],
        note: "Betoningen flyttas när frasen förlängs. Det är därför franskt tal kan låta jämnt.",
      },
    ],
    examples: [
      { target: "Les amis de mon frère arrivent.", sv: "Min brors vänner kommer.", why: "les amis får liaison, och betoningen ligger på -rivent.", note: "Liaison mellan les och amis är obligatorisk." },
      { target: "Vous avez un enfant ?", sv: "Har ni ett barn?", why: "vous avez får liaison, och un enfant uttalas med nasalt a.", note: "Frågan markeras med intonation." },
      { target: "C’est une école.", sv: "Det är en skola.", why: "c’est och une école binds samman, och elisionen i c’ är obligatorisk.", note: "une école: n uttalas eftersom é följer." },
      { target: "J’habite ici depuis deux ans.", sv: "Jag har bott här i två år.", why: "j’ är elision av je, och ici börjar med vokal.", note: "depuis deux ans: liaison mellan deux och ans." },
      { target: "Il est et il était.", sv: "Han är och han var.", why: "Efter et görs ingen liaison, även om il börjar med vokal.", note: "et il uttalas ”e il”." },
      { target: "Les héros de l’histoire.", sv: "Historiens hjältar.", why: "héros har h aspiré, därför ingen liaison efter les.", note: "h aspiré fungerar som en konsonant." },
      { target: "Qu’est-ce qu’il fait ?", sv: "Vad gör han?", why: "qu’ är elision av que, och est-ce que är en fast fras.", note: "Frasen uttalas ”kes kil fä”." },
      { target: "Nous allons à une fête.", sv: "Vi går på fest.", why: "nous allons får obligatorisk liaison.", note: "à une: ingen liaison, men elision i une? Nej." },
    ],
    compare: {
      title: "Liaison eller enchaînement?",
      text: "Liaison innebär att en stum konsonant blir hörbar. Enchaînement innebär att en uttalad konsonant binds till nästa stavelse. Båda bidrar till flyt men är olika fenomen.",
      rows: [
        ["les amis", "lesami", "Stum s blir hörbar → liaison"],
        ["une amie", "ynami", "n är redan uttalat och binds → enchaînement"],
        ["vous avez", "vusave", "Stum s blir hörbar → liaison"],
        ["avec elle", "avekell", "k binds till nästa stavelse → enchaînement"],
      ],
    },
    why: "Liaison och elision finns för att franskan undviker att två vokaler stöter samman. Reglerna gör talet jämnare och gör att ordgrupper hänger ihop. När du behärskar dem låter du inte bara mer fransk – du blir också lättare att förstå.",
    mistakes: [
      { wrong: "Uttala les amis utan liaison.", right: "Uttala lesami.", why: "Liaison efter les är obligatorisk." },
      { wrong: "Göra liaison efter et: et il → etil.", right: "Uttala e il.", why: "Efter et görs aldrig liaison." },
      { wrong: "Skriva je aime.", right: "Skriva j’aime.", why: "Elision är obligatorisk framför vokal." },
      { wrong: "Göra liaison framför héros: les héros → leshéros.", right: "Uttala le ero.", why: "h aspiré blockerar liaison." },
    ],
    exceptions: [
      "Efter un görs liaison i vissa uttryck men inte i andra: un homme, men un chat.",
      "Efter si görs elision endast framför il och ils: s’il, s’ils, men si elle.",
      "I formellt tal görs fler liaisoner än i vardagligt tal. Båda är korrekta inom sina register.",
    ],
    vocab: [
      ["les amis", "vännerna"], ["vous avez", "ni har"], ["un homme", "en man"],
      ["une école", "en skola"], ["j’aime", "jag tycker om"], ["c’est", "det är"],
      ["qu’il", "att han"], ["d’accord", "överens"], ["le héros", "hjälten"],
      ["l’histoire", "historien"], ["une amie", "en vän (flicka)"], ["avec elle", "med henne"],
    ],
    dialogue: {
      title: "Ett samtal om helgen",
      lines: [
        ["Léa", "Tu as passé un bon week-end ?", "Har du haft en bra helg?"],
        ["Hugo", "Oui, je suis allé chez un ami. Et toi ?", "Ja, jag var hos en vän. Och du?"],
        ["Léa", "J’ai visité une exposition avec elle.", "Jag besökte en utställning med henne."],
        ["Hugo", "C’était intéressant ?", "Var det intressant?"],
        ["Léa", "Oui, et il y avait beaucoup de monde.", "Ja, och det var mycket folk."],
      ],
      note: "Lägg märke till liaison i tu as, je suis allé och il y avait, samt elision i j’ai och c’était.",
    },
    practice: [
      { task: "Läs fem fraser och markera alla liaisoner.", model: "les amis, vous avez, un homme, c’est ici, nous allons." },
      { task: "Skriv om fem meningar med elision där det behövs.", model: "je aime → j’aime, le école → l’école." },
    ],
    summary: [
      "Betoningen ligger på frasens sista stavelse, inte på varje ord.",
      "Liaison uttalar en stum slutkonsonant före vokal.",
      "Efter et och framför h aspiré görs ingen liaison.",
      "Elision är obligatorisk: l’, j’, qu’, d’, c’, n’.",
    ],
    apply: [
      "Spela in en kort text och lyssna efter liaisoner.",
      "Skriv tio fraser med obligatorisk liaison och öva dem högt.",
      "Jämför formellt och vardagligt tal i en nyhetssändning och en podcast.",
    ],
  }),

  lesson("uttal", "fordj1", {
    slug: "flyt",
    title: "Flyt, intonation och stavningens logik",
    description: "Fransk satsmelodi, rytm, stavningsmönster och accenter som skiljer ord – för ett naturligt och precist tal.",
    intro: "På fördjupningsnivån handlar uttalet om helheten: satsmelodi, rytm och hur stavningen kan avslöja ljudet. Franska har få betonade stavelser men desto viktigare intonation, och accenter kan ändra betydelsen helt. Här tränar du det som gör att talet låter naturligt och skriften korrekt.",
    goals: [
      "Använda fransk satsmelodi i påståenden, frågor och utrop.",
      "Känna igen vanliga stavningsmönster och deras uttal.",
      "Skilja på ord som bara skiljs av accent.",
      "Anpassa uttal och register efter situation.",
    ],
    explain: [
      "Fransk intonation är relativt jämn med en tydlig rörelse i slutet av frasen. Påståenden faller, ja/nej-frågor stiger, och frågor med frågeord har ofta fallande melodi efter frågeordet. Skillnaden är viktig eftersom franskan inte har stark ordbetoning: melodin bär mycket av betydelsen.",
      "Stavningen har mönster som gör att du kan förutsäga uttalet. oi uttalas ”oa”, eau och au uttalas ”å”, ai uttalas öppet e, eu uttalas ungefär som svenskt ö, och gn uttalas nj. Ändelsen -er i infinitiv uttalas ”e”, inte ”er”. Accenter skiljer ord: ou (eller) och où (var), a (har) och à (till), du (av) och dû (skulle ha).",
      "Register påverkar uttalet. I vardagligt tal utelämnas ofta ne i nekan, och vissa liaisoner görs inte. I formellt tal uttalas fler liaisoner och tempus väljs mer precist. Regionala varianter, som québécois eller sydfranska, är korrekta men bör inte blandas i samma text eller framförande.",
    ],
    rules: [
      {
        title: "Satsmelodi",
        text: "Påstående: fallande slut. Ja/nej-fråga: stigande slut. Fråga med frågeord: fallande efter frågeordet. Utrop: starkare tryck och markerat slut.",
        examples: [["Tu viens demain.", "påstående"], ["Tu viens demain ?", "fråga"], ["Quand viens-tu ?", "fråga med frågeord"]],
      },
      {
        title: "Stavningsmönster",
        text: "oi = oa, eau/au = å, ai = öppet e, eu = ö, gn = nj, -er i infinitiv = e.",
        examples: [["voiture", "voatyr"], ["beau", "bå"], ["maison", "mäzon"], ["parler", "parle"]],
      },
      {
        title: "Accenter som skiljer ord",
        text: "ou/où, a/à, du/dû, sur/sûr. Accenten kan ändra ordklass och betydelse.",
        examples: [["ou", "eller"], ["où", "var"], ["a", "har"], ["à", "till"]],
      },
      {
        title: "Register och variation",
        text: "Vardagligt tal utelämnar ofta ne och gör färre liaisoner. Formellt tal är mer komplett. Välj register efter situation och håll dig konsekvent.",
        examples: [["Je sais pas.", "vardagligt"], ["Je ne sais pas.", "formellt"], ["C’est pas vrai.", "vardagligt"], ["Ce n’est pas vrai.", "formellt"]],
      },
    ],
    tables: [
      {
        title: "Stavningsmönster",
        head: ["Stavning", "Uttal", "Exempel"],
        rows: [
          ["oi", "oa", "voiture"],
          ["eau / au", "å", "beau, auto"],
          ["ai", "öppet e", "maison"],
          ["eu", "ö", "deux"],
          ["gn", "nj", "montagne"],
          ["-er (infinitiv)", "e", "parler"],
        ],
        note: "Mönstren gäller oftast, men lånord kan avvika.",
      },
      {
        title: "Accentpar",
        head: ["Utan accent", "Med accent"],
        rows: [
          ["ou (eller)", "où (var)"],
          ["a (har)", "à (till)"],
          ["du (av)", "dû (skulle ha)"],
          ["sur (på)", "sûr (säker)"],
          ["cote (notering)", "côté (sida)"],
        ],
        note: "Accenten är betydelseskiljande och får inte utelämnas.",
      },
      {
        title: "Intonation",
        head: ["Typ", "Melodi", "Exempel"],
        rows: [
          ["Påstående", "fallande", "Je viens demain."],
          ["Ja/nej-fråga", "stigande", "Tu viens demain ?"],
          ["Frågeord", "fallande efter frågeord", "Quand viens-tu ?"],
          ["Utrop", "starkt tryck", "Quelle bonne idée !"],
        ],
        note: "Melodin är viktigare än ordbetoningen i franskan.",
      },
    ],
    examples: [
      { target: "Tu viens demain ?", sv: "Kommer du i morgon?", why: "Ja/nej-fråga med stigande melodi i slutet.", note: "Samma ord som påståendet, men annan melodi." },
      { target: "Quand viens-tu ?", sv: "När kommer du?", why: "Frågeordet inleder och verbet följer med inversion.", note: "Melodin faller efter frågeordet." },
      { target: "Je ne sais pas où il est.", sv: "Jag vet inte var han är.", why: "où har accent eftersom det betyder var.", note: "ou utan accent betyder eller." },
      { target: "Il a un beau vélo.", sv: "Han har en fin cykel.", why: "a utan accent är verbet avoir, och beau uttalas bå.", note: "à med accent är prepositionen till." },
      { target: "Elle est sûre de son choix.", sv: "Hon är säker på sitt val.", why: "sûr med accent betyder säker, sur betyder på.", note: "Accenten skiljer betydelsen." },
      { target: "Nous allons manger au restaurant.", sv: "Vi ska äta på restaurang.", why: "au uttalas å, och -er i manger uttalas e.", note: "au restaurant = på restaurang." },
      { target: "C’est une très bonne idée !", sv: "Det är en mycket bra idé!", why: "Utrop med starkare tryck och markerat slut.", note: "très har öppet e-ljud." },
      { target: "Je sais pas, moi.", sv: "Jag vet inte, jag.", why: "Vardagligt tal utan ne. Båda formerna är korrekta i sitt register.", note: "Formellt: Je ne sais pas." },
    ],
    compare: {
      title: "Vardagligt och formellt uttal",
      text: "Samma innehåll kan uttalas på olika sätt beroende på situation. Vardagligt tal utelämnar ofta ne och gör färre liaisoner. Formellt tal är mer komplett.",
      rows: [
        ["Je sais pas.", "Jag vet inte (vardagligt).", "Ne utelämnas"],
        ["Je ne sais pas.", "Jag vet inte (formellt).", "Komplett nekan"],
        ["C’est pas vrai.", "Det är inte sant (vardagligt).", "Ne utelämnas"],
        ["Ce n’est pas vrai.", "Det är inte sant (formellt).", "Komplett nekan"],
        ["Tu as vu ?", "Har du sett? (vardagligt)", "Ingen inversion"],
        ["As-tu vu ?", "Har du sett? (formellt)", "Inversion"],
      ],
    },
    why: "Franskt uttal handlar om grupper och melodi, inte om enskilda ord. När du behärskar satsmelodin och de vanligaste stavningsmönstren kan du läsa högt med flyt och förstå talat språk bättre. Registermedvetenhet gör dessutom att du kan välja rätt ton för situationen.",
    mistakes: [
      { wrong: "Uttala -er i parler som ”er”.", right: "Uttala som e: parle.", why: "Infinitiv på -er uttalas med slutet e, inte med r." },
      { wrong: "Skriva ou när man menar var.", right: "Skriva où.", why: "Accenten skiljer eller från var." },
      { wrong: "Uttala alla ord i frasen med egen betoning.", right: "Betona frasens sista stavelse.", why: "Franskan har frasbetoning, inte ordbetoning som svenskan." },
      { wrong: "Blanda vardagligt och formellt register i samma framförande.", right: "Välj register och håll dig konsekvent.", why: "Blandningen låter osammanhängande, även om båda formerna är korrekta." },
    ],
    exceptions: [
      "Vissa ord har stum final som blir hörbar i liaison: les amis.",
      "Lånord kan behålla sitt ursprungliga uttal: weekend, pizza.",
      "Regionala uttal som québécois skiljer sig i vokalljud men följer samma skriftspråk.",
    ],
    vocab: [
      ["demain", "i morgon"], ["où", "var"], ["ou", "eller"], ["sûr", "säker"],
      ["sur", "på"], ["beau", "vacker"], ["vélo", "cykel"], ["restaurant", "restaurang"],
      ["idée", "idé"], ["vrai", "sann"], ["assez", "tillräckligt"], ["beaucoup", "mycket"],
    ],
    dialogue: {
      title: "Ett samtal om uttal",
      lines: [
        ["Éva", "Pourquoi tu dis ”kes kil fä” och inte ”que est-ce que il fait”?", "Varför säger du ”kes kil fä” och inte ”que est-ce que il fait”?"],
        ["Alex", "Parce que c’est une expression figée. On ne sépare pas les mots.", "Eftersom det är ett fast uttryck. Man separerar inte orden."],
        ["Éva", "Et pourquoi tu ne prononces pas le ”ne” ?", "Och varför uttalar du inte ”ne”?"],
        ["Alex", "À l’oral, on l’oublie souvent. À l’écrit, il faut l’écrire.", "I tal glömmer man det ofta. I skrift måste man skriva det."],
        ["Éva", "Donc je peux dire ”je sais pas” à l’oral ?", "Så jag kan säga ”je sais pas” i tal?"],
        ["Alex", "Oui, mais pas dans un exposé formel.", "Ja, men inte i en formell presentation."],
      ],
      note: "Dialogen visar skillnaden mellan fasta uttryck, vardagligt tal och formell skrift.",
    },
    practice: [
      { task: "Läs samma mening som påstående, fråga och utrop.", model: "Tu viens. / Tu viens ? / Tu viens !" },
      { task: "Skriv fem par av ord som skiljs av accent och förklara betydelsen.", model: "ou/où, a/à, du/dû, sur/sûr, cote/côté." },
    ],
    summary: [
      "Fransk intonation bär mycket av betydelsen: fallande påståenden, stigande frågor.",
      "Stavningsmönster som oi, eau, ai och eu gör uttalet förutsägbart.",
      "Accenter kan skilja ord: ou/où, a/à, sur/sûr.",
      "Välj register efter situation och håll dig konsekvent.",
    ],
    apply: [
      "Spela in en kort presentation och lyssna efter melodi och liaisoner.",
      "Läs en nyhetstext och en chattkonversation och jämför registren.",
      "Skriv tio ord med accent och förklara varför accenten finns.",
    ],
  }),
];
