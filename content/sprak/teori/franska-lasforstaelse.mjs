// Franska – läsförståelse och text, tre progressionssteg.

import { lesson } from "./helpers.mjs";

export const franskaLasforstaelse = [
  lesson("lasforstaelse", "nyb1", {
    slug: "strategier",
    title: "Lässtrategier: hitta budskapet i korta texter",
    description: "Texttyper, överblicksläsning, letläsning och hur du gissar okända ord ur sammanhanget.",
    intro: "Du behöver inte förstå varje ord för att förstå en fransk text. Genom att titta på texttypen, rubriken och nyckelorden kan du hitta budskapet snabbt. Här tränar du strategier på menyer, skyltar, meddelanden och enkla artiklar.",
    goals: [
      "Känna igen vanliga texttyper och deras syfte.",
      "Skumma en text efter huvudbudskap och leta efter detaljer.",
      "Gissa okända ord med hjälp av sammanhang och ordstammar.",
      "Svara på frågor med belägg i texten.",
    ],
    explain: [
      "Börja med formen. En meny har rubriker som entrées och desserts, en skylt är kort och består ofta av en uppmaning, ett meddelande har hälsning och avslutning. Formen säger vilken information du kan vänta dig och gör läsningen snabbare.",
      "Skumma texten först: läs rubriken, första och sista meningen. Då får du huvudbudskapet. Leta sedan efter detaljer som priser, tider eller namn. I en meny behöver du inte läsa varje rätt – du letar efter det du vill ha.",
      "När du möter ett okänt ord, stanna inte. Fråga dig vilken ordklass det är, vad resten av meningen betyder och om ordet liknar något du kan. Var försiktig med falska vänner: actuellement betyder för närvarande, inte aktuellt. Ofta räcker sammanhanget.",
    ],
    rules: [
      {
        title: "Texttyper",
        text: "Meny: rätter och priser. Skylt: kort uppmaning. Meddelande: hälsning, budskap, avslutning. Artikel: rubrik, ingress och brödtext.",
        examples: [["le menu", "menyn"], ["le panneau", "skylten"], ["le message", "meddelandet"], ["l’article", "artikeln"]],
      },
      {
        title: "Skumma och leta",
        text: "Skumma: rubrik, första och sista meningen. Leta: sök efter ett specifikt ord eller en siffra.",
        examples: [["Lis le titre d’abord.", "Läs rubriken först."], ["Cherche le prix.", "Leta efter priset."], ["De quoi parle le texte ?", "Vad handlar texten om?"]],
      },
      {
        title: "Gissa okända ord",
        text: "Använd sammanhang, ordstam och likheter med andra språk. Kontrollera om ordet är en falsk vän.",
        examples: [["l’information", "information (liknande)"], ["actuellement", "för närvarande (inte aktuellt)"], ["le prix", "priset"]],
      },
    ],
    tables: [
      {
        title: "Texttyper och syften",
        head: ["Texttyp", "Syfte", "Kännetecken"],
        rows: [
          ["Meny", "Välja mat", "Rubriker och priser"],
          ["Skylt", "Uppmana", "Kort, imperativ"],
          ["Meddelande", "Kontakta", "Hälsning och avslut"],
          ["Artikel", "Informera", "Rubrik och ingress"],
        ],
        note: "Formen hjälper dig välja rätt läshastighet.",
      },
      {
        title: "Frågeord för läsförståelse",
        head: ["Franska", "Svenska"],
        rows: [
          ["De quoi parle-t-il ?", "Vad handlar det om?"],
          ["Qui écrit ?", "Vem skriver?"],
          ["Où ?", "Var?"],
          ["Quand ?", "När?"],
          ["Pourquoi ?", "Varför?"],
        ],
        note: "Frågeorden hjälper dig veta vad du ska leta efter.",
      },
      {
        title: "Falska vänner",
        head: ["Franska", "Betyder", "Inte"],
        rows: [
          ["actuellement", "för närvarande", "aktuellt"],
          ["éventuellement", "möjligen", "eventuellt"],
          ["attendre", "vänta", "attendra"],
          ["la librairie", "bokhandeln", "biblioteket"],
        ],
        note: "Kontrollera betydelsen innan du gissar.",
      },
    ],
    examples: [
      { target: "MENU DU JOUR : soupe, poulet et dessert. 12 €", sv: "DAGENS MENY: soppa, kyckling och efterrätt. 12 €", why: "Menyn har rubrik, rätter och pris.", note: "du jour = dagens." },
      { target: "FERMÉ LE DIMANCHE", sv: "STÄNGT PÅ SÖNDAG", why: "Skylten är kort och består av ett påstående.", note: "fermé = stängt." },
      { target: "Salut Ana, on se voit demain à six heures ? À bientôt, Louis", sv: "Hej Ana, ses vi i morgon klockan sex? Vi ses snart, Louis", why: "Meddelandet har hälsning, fråga och avslutning.", note: "à bientôt = vi ses snart." },
      { target: "Le musée ouvre du mardi au dimanche.", sv: "Museet har öppet från tisdag till söndag.", why: "Öppettider är en typisk detalj.", note: "ouvrir = öppna." },
      { target: "Le magasin est dans la rue principale.", sv: "Affären ligger på huvudgatan.", why: "Platsinformation hittas med nyckelordet rue.", note: "la rue = gatan." },
      { target: "Le train part à huit heures et arrive à dix heures.", sv: "Tåget går klockan åtta och kommer fram klockan tio.", why: "Två tidsangivelser med partir och arriver.", note: "arriver = komma fram." },
      { target: "Aujourd’hui, il fait beau et chaud.", sv: "I dag är det fint och varmt.", why: "il fait används om väder.", note: "il fait beau = det är fint väder." },
      { target: "J’aime le sport, surtout le football.", sv: "Jag tycker om sport, särskilt fotboll.", why: "surtout markerar ett exempel.", note: "surtout = särskilt." },
    ],
    compare: {
      title: "Skumma eller leta?",
      text: "Skumma när du vill veta vad texten handlar om. Leta när du behöver en specifik uppgift.",
      rows: [
        ["De quoi parle le texte ?", "Vad handlar texten om?", "Skumma"],
        ["Combien ça coûte ?", "Hur mycket kostar det?", "Leta efter siffror"],
        ["Qui est l’auteur ?", "Vem är författaren?", "Leta vid signaturen"],
        ["Quelle est l’idée principale ?", "Vad är huvudidén?", "Skumma"],
      ],
    },
    why: "Läsning är en aktiv process. Du ställer frågor till texten, letar efter svar och använder ledtrådar i form, rubriker och sammanhang. När du tränar strategierna blir du snabbare och mindre beroende av att kunna varje ord.",
    mistakes: [
      { wrong: "Slå upp varje okänt ord innan du läser klart.", right: "Läs helheten först och gissa ur sammanhanget.", why: "Uppslagsarbete avbryter förståelsen." },
      { wrong: "Översätt actuellement som ”aktuellt”.", right: "actuellement betyder för närvarande.", why: "Det är en falsk vän." },
      { wrong: "Leta detaljer innan du vet huvudbudskapet.", right: "Skumma först, leta sedan.", why: "Huvudbudskapet ger sammanhang åt detaljerna." },
    ],
    exceptions: [
      "Vissa skyltar är bilder utan text, men innebörden är densamma.",
      "Korta meddelanden kan sakna avslutning i informellt tal.",
      "Rubriker kan vara ironiska eller metaforiska.",
    ],
    vocab: [
      ["le titre", "rubriken"], ["la nouvelle", "nyheten"], ["l’annonce", "annonsen"],
      ["le magasin", "affären"], ["les horaires", "öppettiderna"], ["le prix", "priset"],
      ["ouvert", "öppen"], ["fermé", "stängd"], ["l’entrée", "entrén"],
      ["la sortie", "utgången"], ["le message", "meddelandet"], ["la question", "frågan"],
    ],
    dialogue: {
      title: "Läsa en skylt tillsammans",
      lines: [
        ["Léa", "Qu’est-ce qui est écrit sur le panneau ?", "Vad står det på skylten?"],
        ["Hugo", "Il est écrit que le musée ferme à six heures.", "Det står att museet stänger klockan sex."],
        ["Léa", "Et il ouvre le lundi ?", "Och har det öppet på måndagar?"],
        ["Hugo", "Non, il ferme le lundi.", "Nej, det stänger på måndagar."],
        ["Léa", "Alors on y va demain.", "Då går vi dit i morgon."],
      ],
      note: "Qu’est-ce qui est écrit ? = vad står det? il est écrit que = det står att.",
    },
    practice: [
      { task: "Läs en meny och svara på tre frågor om priser och rätter.", model: "Le menu du jour coûte 12 € et comprend une soupe, du poulet et un dessert." },
      { task: "Skriv tre frågor till en kort artikel och leta svaren.", model: "Qui ? Où ? Quand ?" },
    ],
    summary: [
      "Identifiera texttypen först – den styr läsningen.",
      "Skumma efter huvudbudskap och leta sedan efter detaljer.",
      "Gissa okända ord ur sammanhang och se upp med falska vänner.",
      "Svara med belägg från texten.",
    ],
    apply: [
      "Läs tre korta texter och markera nyckelorden.",
      "Skriv fem frågor till en meny och besvara dem.",
      "Jämför två texter av samma typ och hitta skillnader i syfte.",
    ],
  }),

  lesson("lasforstaelse", "forts1", {
    slug: "texttyper",
    title: "Texttyper och textuppbyggnad",
    description: "Berättande, beskrivande och informerande texter – struktur, sambandsord och hur du sammanfattar.",
    intro: "Längre texter har en struktur som hjälper läsaren: inledning, mitt och slut, med sambandsord som visar hur idéerna hänger ihop. När du känner igen strukturen kan du sammanfatta och förutse vad som kommer.",
    goals: [
      "Känna igen berättande, beskrivande och informerande texter.",
      "Förstå hur inledning, mitt och slut bygger upp en text.",
      "Använda sambandsord för att följa resonemanget.",
      "Sammanfatta en text med egna ord.",
    ],
    explain: [
      "Berättande texter har handling, personer och en tidslinje. De använder ofta dåtid och tidsuttryck som d’abord, ensuite, enfin. Beskrivande texter målar upp personer, platser eller stämningar med adjektiv och sinnesintryck. Informerande texter förklarar fakta och har ofta rubriker och exempel.",
      "En text byggs ofta i tre delar: inledning som presenterar ämnet, mitt som utvecklar med exempel och argument, och slut som sammanfattar. Sambandsord som cependant, donc, de plus och par exemple visar hur delarna hänger ihop.",
      "Att sammanfatta är att återge huvudpunkterna med egna ord, kortare än originalet. Läs hela texten, markera nyckelord och skriv en eller två meningar per stycke. Undvik att kopiera meningar rakt av.",
    ],
    rules: [
      {
        title: "Texttyper",
        text: "Berättande: handling och tid. Beskrivande: intryck och adjektiv. Informerande: fakta. Argumenterande: åsikt och belägg.",
        examples: [["un récit", "en berättelse"], ["une description", "en beskrivning"], ["un article informatif", "en informerande artikel"], ["un texte argumentatif", "en argumenterande text"]],
      },
      {
        title: "Textens struktur",
        text: "Inledning, mitt och slut. Rubriker och stycken visar indelningen.",
        examples: [["Au début …", "I början …"], ["Par exemple …", "Till exempel …"], ["En résumé …", "Sammanfattningsvis …"]],
      },
      {
        title: "Sambandsord",
        text: "de plus lägger till, mais och cependant motsätter, donc drar slutsats, parce que förklarar orsak.",
        examples: [["de plus", "dessutom"], ["cependant", "dock"], ["donc", "därför"], ["parce que", "eftersom"]],
      },
    ],
    tables: [
      {
        title: "Texttyper",
        head: ["Typ", "Kännetecken", "Exempel"],
        rows: [
          ["Berättande", "Handling, personer, tid", "Conte, roman"],
          ["Beskrivande", "Adjektiv, intryck", "Portrait, paysage"],
          ["Informerande", "Fakta, rubriker", "Article, rapport"],
          ["Argumenterande", "Åsikt, belägg", "Éditorial, essai"],
        ],
        note: "Många texter blandar typerna.",
      },
      {
        title: "Sambandsord",
        head: ["Funktion", "Franska", "Svenska"],
        rows: [
          ["Tillägg", "de plus", "dessutom"],
          ["Motsats", "cependant", "dock"],
          ["Orsak", "parce que", "eftersom"],
          ["Slutsats", "donc", "därför"],
          ["Exempel", "par exemple", "till exempel"],
        ],
        note: "Sambandsorden visar textens logik.",
      },
      {
        title: "Sammanfattning",
        head: ["Steg", "Gör så här"],
        rows: [
          ["1", "Läs hela texten utan att stanna"],
          ["2", "Markera nyckelord och sambandsord"],
          ["3", "Skriv en mening per stycke"],
          ["4", "Kontrollera att huvudbudskapet finns med"],
        ],
        note: "En bra sammanfattning är kortare än originalet.",
      },
    ],
    examples: [
      { target: "D’abord nous sommes arrivés à l’hôtel, ensuite nous avons dîné.", sv: "Först kom vi till hotellet, sedan åt vi middag.", why: "Tidsmarkörerna visar ordningen.", note: "d’abord, ensuite." },
      { target: "La maison était petite, mais elle avait un grand jardin.", sv: "Huset var litet men hade en stor trädgård.", why: "mais markerar motsats.", note: "avait är imparfait av avoir." },
      { target: "Selon le rapport, la consommation a augmenté.", sv: "Enligt rapporten har konsumtionen ökat.", why: "Informerande text med källa.", note: "selon = enligt." },
      { target: "Cependant, tout le monde n’est pas d’accord.", sv: "Dock håller inte alla med.", why: "cependant inför en invändning.", note: "tout le monde = alla." },
      { target: "Par exemple, beaucoup de familles trient leurs déchets.", sv: "Till exempel sorterar många familjer sitt avfall.", why: "par exemple inför ett belägg.", note: "trier = sortera." },
      { target: "Donc, la solution demande de la coopération.", sv: "Därför kräver lösningen samarbete.", why: "donc markerar slutsatsen.", note: "demander = kräva." },
      { target: "En résumé, le texte défend l’école publique.", sv: "Sammanfattningsvis försvarar texten den offentliga skolan.", why: "en résumé inleder sammanfattningen.", note: "défendre = försvara." },
      { target: "L’auteur décrit son enfance à la campagne.", sv: "Författaren beskriver sin barndom på landsbygden.", why: "Beskrivande text med personligt perspektiv.", note: "l’enfance = barndomen." },
    ],
    compare: {
      title: "Berättande och informerande",
      text: "Berättande text svarar på vad som hände och i vilken ordning. Informerande text svarar på vad som är sant och varför.",
      rows: [
        ["Hier, j’ai visité le musée.", "I går besökte jag museet.", "Berättande"],
        ["Le musée a ouvert en 1990.", "Museet öppnade 1990.", "Informerande"],
        ["D’abord, j’ai vu l’exposition.", "Först såg jag utställningen.", "Berättande"],
        ["L’exposition présente l’art moderne.", "Utställningen visar modern konst.", "Informerande"],
      ],
    },
    why: "När du känner igen texttypen och sambandsorden kan du följa textens logik även om några ord är okända. Strukturen fungerar som en karta, och sammanfattningen blir lättare att skriva.",
    mistakes: [
      { wrong: "Sammanfatta genom att kopiera första meningen.", right: "Återge huvudpunkterna med egna ord.", why: "En sammanfattning ska visa förståelse." },
      { wrong: "Blanda ihop berättande och informerande text.", right: "Identifiera om texten berättar eller förklarar.", why: "Texttypen styr vilka frågor du ställer." },
      { wrong: "Ignorera sambandsord.", right: "Markera dem – de visar textens logik.", why: "Utan dem blir resonemanget svårt att följa." },
    ],
    exceptions: [
      "Vissa texter är blandformer, till exempel reportage.",
      "Rubriker kan vara metaforiska.",
      "I litterära texter kan tidsordningen vara omkastad.",
    ],
    vocab: [
      ["le récit", "berättelsen"], ["la description", "beskrivningen"], ["la nouvelle", "nyheten"],
      ["le rapport", "rapporten"], ["la structure", "strukturen"], ["le paragraphe", "stycket"],
      ["l’exemple", "exemplet"], ["la conclusion", "slutsatsen"], ["l’auteur", "författaren"],
      ["le thème", "temat"], ["l’opinion", "åsikten"], ["le fait", "faktumet"],
    ],
    dialogue: {
      title: "Sammanfatta en text tillsammans",
      lines: [
        ["Léa", "De quoi parle le texte ?", "Vad handlar texten om?"],
        ["Hugo", "Il parle de la pollution dans les villes.", "Den handlar om föroreningarna i städerna."],
        ["Léa", "Quelle est l’idée principale ?", "Vad är huvudidén?"],
        ["Hugo", "Qu’il faut changer les transports.", "Att vi behöver ändra transporterna."],
        ["Léa", "Et la conclusion ?", "Och slutsatsen?"],
        ["Hugo", "Que tout le monde doit participer.", "Att alla måste delta."],
      ],
      note: "De quoi parle ? och quelle est l’idée principale ? är standardfrågor vid sammanfattning.",
    },
    practice: [
      { task: "Läs en kort nyhet och skriv en sammanfattning i tre meningar.", model: "Le texte parle de … L’idée principale est … En conclusion …" },
      { task: "Markera sambandsord i en text och förklara deras funktion.", model: "de plus (tillägg), cependant (motsats), donc (slutsats)." },
    ],
    summary: [
      "Texttyperna har olika syften och kännetecken.",
      "Inledning, mitt och slut ger texten struktur.",
      "Sambandsord visar hur idéerna hänger ihop.",
      "En sammanfattning återger huvudpunkterna med egna ord.",
    ],
    apply: [
      "Sammanfatta en artikel i tre meningar och jämför med en klasskamrat.",
      "Skriv en kort berättande och en informerande text om samma ämne.",
      "Markera sambandsord i en text och byt ut dem mot synonymer.",
    ],
  }),

  lesson("lasforstaelse", "fordj1", {
    slug: "analys",
    title: "Analys av texter: åsikt, källa och stil",
    description: "Argumenterande texter, fakta och åsikter, ton, källkritik, register och litterär analys.",
    intro: "På fördjupningsnivån räcker det inte att förstå vad en text säger – du ska också bedöma hur den säger det och varför. Analys handlar om att skilja på fakta och åsikt, identifiera avsändarens syfte och se hur ordval och stil påverkar budskapet.",
    goals: [
      "Skilja mellan fakta, åsikt och tolkning i en text.",
      "Identifiera avsändare, syfte och målgrupp.",
      "Analysera ton, ordval och register.",
      "Bedöma källor och argumentens hållbarhet.",
    ],
    explain: [
      "En argumenterande text vill övertyga läsaren om en ståndpunkt. Den bygger på påståenden som stöds av belägg: statistik, exempel eller experter. Skillnaden mellan faktum och åsikt är central: ett faktum kan kontrolleras, en åsikt kan diskuteras.",
      "Avsändaren syns i ordvalet. Värdeladdade ord som catastrophe eller succès påverkar läsaren, och modalverb som doit eller pourrait visar hur starkt något påstås. Tonen kan vara saklig, ironisk, kritisk eller engagerad, och registret signalerar målgrupp.",
      "Källkritik handlar om att fråga vem som står bakom texten, när den skrevs, vilket syfte den har och vilka belägg som ges. I litterär analys undersöker du berättarperspektiv, tema, miljö och stilgrepp. Citat används som belägg men måste förklaras.",
    ],
    rules: [
      {
        title: "Fakta, åsikt och tolkning",
        text: "Faktum kan kontrolleras. Åsikt uttrycker värdering. Tolkning är en möjlig läsning. Markörer: selon jämfört med je pense que.",
        examples: [["Selon le rapport, 40 % trient.", "Enligt rapporten sorterar 40 %."], ["Je pense que nous devrions trier plus.", "Jag tycker att vi borde sortera mer."], ["Le texte suggère que …", "Texten antyder att …"]],
      },
      {
        title: "Avsändare och syfte",
        text: "Fråga: Vem skriver? Till vem? Varför? Vilken kanal? Syftet kan vara att informera, övertyga, underhålla eller sälja.",
        examples: [["l’auteur", "författaren"], ["le destinataire", "mottagaren"], ["le but", "syftet"], ["le média", "kanalen"]],
      },
      {
        title: "Ton, register och källor",
        text: "Saklig, kritisk, ironisk eller engagerad ton. Formellt register använder vous och fackord. Källkritik bedömer avsändare, tid, syfte och belägg.",
        examples: [["un ton ironique", "en ironisk ton"], ["le registre formel", "formellt register"], ["la source", "källan"], ["la fiabilité", "tillförlitligheten"]],
      },
    ],
    tables: [
      {
        title: "Fakta och åsikt",
        head: ["Typ", "Kännetecken", "Exempel"],
        rows: [
          ["Faktum", "Kontrollerbart", "Le musée a ouvert en 1990."],
          ["Åsikt", "Värdering", "Le musée est ennuyeux."],
          ["Tolkning", "Möjlig läsning", "Le texte critique le tourisme."],
          ["Belägg", "Stöd för påstående", "Selon le rapport …"],
        ],
        note: "Samma mening kan vara fakta i en text och ifrågasatt i en annan.",
      },
      {
        title: "Analysfrågor",
        head: ["Fråga", "Franska", "Syfte"],
        rows: [
          ["Vem skriver?", "Qui écrit ?", "Avsändare"],
          ["Till vem?", "À qui s’adresse-t-il ?", "Målgrupp"],
          ["Varför?", "Dans quel but ?", "Syfte"],
          ["Hur?", "Sur quel ton ?", "Stil och ton"],
        ],
        note: "Frågorna kan användas på alla typer av texter.",
      },
      {
        title: "Stilgrepp",
        head: ["Grepp", "Franska", "Effekt"],
        rows: [
          ["Metafor", "la métaphore", "Skapar bild"],
          ["Upprepning", "la répétition", "Förstärker"],
          ["Retorisk fråga", "la question rhétorique", "Engagerar"],
          ["Ironi", "l’ironie", "Markerar kritik"],
        ],
        note: "Stilgrepp analyseras genom att kopplas till textens syfte.",
      },
    ],
    examples: [
      { target: "Selon le rapport, 70 % des jeunes utilisent leur téléphone chaque jour.", sv: "Enligt rapporten använder 70 % av de unga sin telefon varje dag.", why: "Faktum med källa och siffra.", note: "selon + källa." },
      { target: "Je pense qu’on devrait interdire les téléphones en classe.", sv: "Jag tycker att man borde förbjuda telefoner i klassrummet.", why: "Åsikt med värdering och förslag.", note: "on devrait = man borde." },
      { target: "L’auteur affirme que la situation est intenable.", sv: "Författaren hävdar att situationen är ohållbar.", why: "Återgivning av en annans påstående.", note: "affirmer = hävda." },
      { target: "Le texte utilise un ton ironique.", sv: "Texten använder en ironisk ton.", why: "Ton analyseras genom ordval.", note: "ironique = ironisk." },
      { target: "La source n’est pas indépendante.", sv: "Källan är inte oberoende.", why: "Källkritik handlar om beroenden.", note: "indépendant = oberoende." },
      { target: "La répétition renforce l’idée principale.", sv: "Upprepningen förstärker huvudidén.", why: "Stilgrepp kopplas till effekt.", note: "renforcer = förstärka." },
      { target: "Le narrateur raconte l’histoire à la première personne.", sv: "Berättaren berättar historien i jagform.", why: "Berättarperspektiv är centralt i litterär analys.", note: "à la première personne = i jagform." },
      { target: "En conclusion, le texte défend une position critique.", sv: "Sammanfattningsvis försvarar texten en kritisk hållning.", why: "Slutsatsen knyter ihop analysen.", note: "une position = en hållning." },
    ],
    compare: {
      title: "Att informera och att övertyga",
      text: "En informerande text vill ge kunskap. En argumenterande text vill förändra läsarens uppfattning.",
      rows: [
        ["Le rapport présente les données.", "Rapporten presenterar data.", "Informerande"],
        ["L’éditorial défend une opinion.", "Ledaren försvarar en åsikt.", "Argumenterande"],
        ["Les données montrent une hausse.", "Data visar en ökning.", "Sakligt"],
        ["Il est scandaleux que …", "Det är skandalöst att …", "Värdeladdat"],
      ],
    },
    why: "Analys gör dig till en kritiskt läsande person. Du kan skilja mellan vad en text påstår och vad den bevisar, och du kan se hur ordval och struktur påverkar budskapet.",
    mistakes: [
      { wrong: "Behandla en åsikt som ett faktum.", right: "Kontrollera om påståendet har belägg.", why: "Åsikter kan diskuteras; fakta kan kontrolleras." },
      { wrong: "Analysera bara vad texten säger, inte hur.", right: "Analysera också ordval, ton och struktur.", why: "Hur något sägs påverkar budskapet." },
      { wrong: "Använda ett citat utan att förklara det.", right: "Koppla citatet till en tolkning.", why: "Citat är belägg, inte analys." },
    ],
    exceptions: [
      "Litterära texter kan medvetet sudda ut gränsen mellan fakta och fiktion.",
      "Ironi kan göra att en mening betyder motsatsen.",
      "En källa kan vara tillförlitlig i en fråga men partisk i en annan.",
    ],
    vocab: [
      ["la source", "källan"], ["le biais", "snedvridningen"], ["la preuve", "belägget"],
      ["le but", "syftet"], ["le ton", "tonen"], ["le registre", "registret"],
      ["la métaphore", "metaforen"], ["l’ironie", "ironin"], ["l’argument", "argumentet"],
      ["la position", "hållningen"], ["la conclusion", "slutsatsen"], ["le narrateur", "berättaren"],
    ],
    dialogue: {
      title: "Analysera en artikel tillsammans",
      lines: [
        ["Léa", "Qui écrit l’article ?", "Vem skriver artikeln?"],
        ["Hugo", "Un journaliste d’un journal économique.", "En journalist på en ekonomisk tidning."],
        ["Léa", "Et quel est le but ?", "Och vad är syftet?"],
        ["Hugo", "Convaincre les lecteurs que la loi est nécessaire.", "Övertyga läsarna om att lagen är nödvändig."],
        ["Léa", "Y a-t-il des preuves ?", "Finns det belägg?"],
        ["Hugo", "Un seul exemple, et la source n’est pas indépendante.", "Bara ett exempel, och källan är inte oberoende."],
      ],
      note: "qui écrit, but och preuves är grunden i textanalys.",
    },
    practice: [
      { task: "Välj en artikel och identifiera avsändare, syfte och tre belägg.", model: "L’auteur est … Le but est … Les arguments sont …" },
      { task: "Skriv en kort analys av en text med ett citat som belägg.", model: "Le texte affirme que « … » (ligne 3). Cela montre que …" },
    ],
    summary: [
      "Skilj mellan fakta, åsikt och tolkning.",
      "Analysera avsändare, syfte, målgrupp och kanal.",
      "Ton och register påverkar budskapet.",
      "Källkritik och belägg avgör hur hållbar en argumentation är.",
    ],
    apply: [
      "Gör en källkritisk analys av två artiklar om samma ämne.",
      "Analysera ett litterärt utdrag med fokus på berättarperspektiv.",
      "Skriv en kort argumenterande text och markera dina egna belägg.",
    ],
  }),
];
