// Franska – kultur och samhälle, tre progressionssteg.

import { lesson } from "./helpers.mjs";

export const franskaKultur = [
  lesson("kultur", "nyb1", {
    slug: "vardagsliv",
    title: "Vardagsliv, måltider och högtider",
    description: "Hälsningar, måltidernas tider, bageriet, skolsystemet och de högtider som präglar året i Frankrike.",
    intro: "Fransk vardag har tydliga rytmer: hälsningen när man kommer in i en affär, måltidernas tider, bageriets roll och skolans långa dagar. Den här lektionen ger dig sammanhanget bakom språket så att du kan förstå texter och samtal om vardagen.",
    goals: [
      "Hälsa och ta farväl på ett sätt som passar situationen.",
      "Förstå måltidernas tider och bageriets roll.",
      "Känna till skolsystemets huvuddrag och de viktigaste helgdagarna.",
      "Jämföra franska och svenska vardagsvanor.",
    ],
    explain: [
      "Hälsningen är viktig i Frankrike. När man kommer in i en affär, ett väntrum eller en hiss säger man bonjour, och man tar farväl med au revoir. Mellan vänner och familj är la bise vanlig, men antalet kindkyssar varierar mellan regioner – två, tre eller fyra. I formella sammanhang tar man i hand.",
      "Måltiderna är inte lika förskjutna som i Spanien. Petit-déjeuner äts tidigt och är ofta lätt, déjeuner mellan 12 och 14 och dîner mellan 19 och 21. Bageriet är en del av vardagen: man köper baguette färsk och äter den samma dag. Många skolor har långa dagar med lunch i skolmatsalen.",
      "Skolan är uppdelad i école primaire, collège och lycée, och avslutas med baccalauréat. Skoldagen kan vara lång, ofta 8–17 med pauser. Arbetsveckan är 35 timmar, vilket påverkar vardagens rytm. Helgdagarna är många: 1 maj, 8 maj, 14 juillet, 15 août, Toussaint och 11 novembre är några av de viktigaste.",
    ],
    rules: [
      {
        title: "Hälsa och artighet",
        text: "bonjour när man kommer in, au revoir när man går. la bise mellan vänner och familj, handskakning formellt. merci, s’il vous plaît och excusez-moi är centrala.",
        examples: [["Bonjour, je voudrais un pain, s’il vous plaît.", "God dag, jag skulle vilja ha ett bröd, tack."], ["Au revoir, bonne journée !", "Hej då, ha en bra dag!"], ["Excusez-moi, madame.", "Ursäkta mig, fru."]],
      },
      {
        title: "Måltider och bageri",
        text: "petit-déjeuner på morgonen, déjeuner 12–14, dîner 19–21. Baguette köps färsk och äts samma dag. Boulangerie är bageriet.",
        examples: [["Je prends mon petit-déjeuner à sept heures.", "Jag äter frukost klockan sju."], ["On déjeune à midi et demi.", "Vi äter lunch halv ett."], ["J’achète une baguette à la boulangerie.", "Jag köper en baguette på bageriet."]],
      },
      {
        title: "Skola",
        text: "école primaire, collège, lycée och baccalauréat. Skoldagen är ofta lång med lunch i kantinen. Betyg och prov är centrala.",
        examples: [["Je suis au collège.", "Jag går i högstadiet."], ["Il passe le bac cette année.", "Han tar studentexamen i år."], ["La cantine est fermée le mercredi.", "Skolmatsalen är stängd på onsdagar."]],
      },
      {
        title: "Högtider",
        text: "14 juillet är nationaldagen, 1 maj är arbetets dag och 8 maj minnesdagen för andra världskrigets slut. Jul, påsk och Toussaint är viktiga familjehögtider.",
        examples: [["Le 14 juillet, il y a des feux d’artifice.", "Den 14 juli är det fyrverkerier."], ["La Toussaint est le 1er novembre.", "Alla helgons dag är den 1 november."], ["À Noël, on mange une bûche.", "På julen äter man en julstubbe."]],
      },
    ],
    tables: [
      {
        title: "Måltider",
        head: ["Måltid", "Franska", "Vanlig tid"],
        rows: [
          ["Frukost", "le petit-déjeuner", "7–8"],
          ["Lunch", "le déjeuner", "12–14"],
          ["Mellanmål", "le goûter", "16–17"],
          ["Middag", "le dîner", "19–21"],
        ],
        note: "le goûter är vanligt för barn och ungdomar efter skolan.",
      },
      {
        title: "Högtider",
        head: ["Högtid", "Datum", "Tradition"],
        rows: [
          ["Jour de l’An", "1 januari", "Nyår"],
          ["Fête du Travail", "1 maj", "Arbetets dag"],
          ["Fête nationale", "14 juli", "Nationaldag och fyrverkerier"],
          ["Toussaint", "1 november", "Alla helgons dag"],
          ["Noël", "25 december", "Familjemiddag"],
        ],
        note: "14 juillet firas till minne av stormningen av Bastille 1789.",
      },
      {
        title: "Vardagsvanor",
        head: ["Vana", "Frankrike", "Sverige"],
        rows: [
          ["Lunch", "12–14", "12–13"],
          ["Middag", "19–21", "18–19"],
          ["Bröd", "Färskt varje dag", "Ofta packat"],
          ["Söndag", "Många affärer stängda", "Varierar"],
        ],
        note: "Jämförelsen är en förenkling. Storstad och landsbygd skiljer sig.",
      },
    ],
    examples: [
      { target: "En France, on dit bonjour en entrant dans un magasin.", sv: "I Frankrike säger man bonjour när man går in i en affär.", why: "Hälsningen är en del av artigheten.", note: "en entrant = när man går in." },
      { target: "Le déjeuner se prend entre midi et deux heures.", sv: "Lunchen äts mellan tolv och två.", why: "Måltidernas tider skiljer sig från Sverige.", note: "se prendre = intas." },
      { target: "J’achète une baguette tous les jours.", sv: "Jag köper en baguette varje dag.", why: "Bageriet är en del av vardagen.", note: "tous les jours = varje dag." },
      { target: "Le 14 juillet, il y a un défilé.", sv: "Den 14 juli är det en militärparad.", why: "Nationaldagen firas med parad och fyrverkerier.", note: "un défilé = parad." },
      { target: "À la Toussaint, on visite les cimetières.", sv: "På alla helgons dag besöker man kyrkogårdar.", why: "Toussaint är en familjehögtid.", note: "le cimetière = kyrkogården." },
      { target: "Elle est au lycée depuis deux ans.", sv: "Hon har gått på gymnasiet i två år.", why: "lycée är sista delen av skolsystemet.", note: "depuis = sedan." },
      { target: "Les magasins sont souvent fermés le dimanche.", sv: "Affärerna är ofta stängda på söndagar.", why: "Söndagen är fortfarande en vilodag i många städer.", note: "fermé = stängd." },
      { target: "On mange une galette des rois en janvier.", sv: "Man äter en trettondagstårta i januari.", why: "Traditionen firas kring 6 januari.", note: "la galette des rois = trettondagstårta." },
    ],
    compare: {
      title: "Samma högtid, olika traditioner",
      text: "Julen firas i både Frankrike och Sverige, men med olika traditioner. I Frankrike är julafton viktig, men juldagen den 25 december är den stora familjedagen, och julstubben hör till middagen.",
      rows: [
        ["Réveillon de Noël", "24 december", "Sen middag"],
        ["Noël", "25 december", "Familjemiddag"],
        ["Julafton", "24 december", "Stor gåvodag i Sverige"],
        ["Bûche de Noël", "Julstubbe", "Efterrätt i Frankrike"],
      ],
    },
    why: "Språk och vardag hänger ihop. När du vet när måltiderna äts och varför man hälsar i affären blir det lättare att förstå texter, filmer och samtal. Kultur är sammanhanget som orden används i.",
    mistakes: [
      { wrong: "Man hälsar aldrig i affärer.", right: "Man säger bonjour när man kommer in.", why: "Hälsningen förväntas och uppfattas som artig." },
      { wrong: "Alla fransmän ger fyra kindkyssar.", right: "Antalet varierar mellan regioner.", why: "la bise har regionala skillnader." },
      { wrong: "Middagen äts klockan sex.", right: "Middagen äts oftast 19–21.", why: "Måltiderna är senare än i Sverige." },
      { wrong: "Baguette håller i flera dagar.", right: "Baguette köps färsk och äts samma dag.", why: "Därför köper man bröd oftare." },
    ],
    exceptions: [
      "I Alsace och Moselle är vissa helgdagar annorlunda på grund av historisk koppling till Tyskland.",
      "I södra Frankrike kan middagen börja senare än i norr.",
      "I Paris är fler affärer öppna på söndagar än på landsbygden.",
    ],
    vocab: [
      ["le petit-déjeuner", "frukosten"], ["le déjeuner", "lunchen"], ["le dîner", "middagen"],
      ["la boulangerie", "bageriet"], ["la baguette", "baguetten"], ["le magasin", "affären"],
      ["le lycée", "gymnasiet"], ["le bac", "studentexamen"], ["la fête", "festen"],
      ["le feu d’artifice", "fyrverkeriet"], ["fermé", "stängd"], ["ouvert", "öppen"],
    ],
    dialogue: {
      title: "Middag hos en fransk familj",
      lines: [
        ["Léa", "On dîne à quelle heure ?", "Vid vilken tid äter vi middag?"],
        ["Maman", "À huit heures, comme d’habitude. Tu as faim ?", "Klockan åtta, som vanligt. Är du hungrig?"],
        ["Léa", "Un peu. Je peux aider ?", "Lite. Kan jag hjälpa till?"],
        ["Maman", "Oui, mets la table, s’il te plaît.", "Ja, duka bordet, tack."],
        ["Léa", "Les grands-parents viennent ?", "Kommer morföräldrarna?"],
        ["Maman", "Oui, et ta tante aussi.", "Ja, och din moster också."],
      ],
      note: "dîner = äta middag, mettre la table = duka bordet. Middagen äts klockan åtta.",
    },
    practice: [
      { task: "Jämför en svensk och en fransk skoldag i fem meningar.", model: "En Suède, je vais à l’école à huit heures. En France aussi, mais la journée est souvent plus longue." },
      { task: "Beskriv en högtid du känner till och när den firas.", model: "En Suède, on fête Noël le 24 décembre avec un repas familial." },
    ],
    summary: [
      "bonjour och au revoir är obligatoriska i vardagliga möten.",
      "déjeuner äts 12–14 och dîner 19–21.",
      "Bageriet och baguetten är en del av vardagen.",
      "14 juillet, 1 maj och Toussaint är viktiga helgdagar.",
    ],
    apply: [
      "Skriv ett kort program för en fransk skoldag med tider.",
      "Jämför två högtider i Frankrike och Sverige.",
      "Intervjua en klasskamrat om en familjetradition och sammanfatta på franska.",
    ],
  }),

  lesson("kultur", "forts1", {
    slug: "samhalle",
    title: "Regioner, laïcité och samhälle",
    description: "Frankrikes regioner, sekularisering, transporter, bostäder, medier och de samhällsfrågor som återkommer i debatten.",
    intro: "Frankrike är en centraliserad stat med starka regionala identiteter. Laïcité, jämlikhet och statens roll är återkommande teman i samhällsdebatten. Den här lektionen ger dig bakgrunden till nyheter och texter om franskt samhällsliv.",
    goals: [
      "Känna till Frankrikes regioner och utomeuropeiska territorier.",
      "Förstå vad laïcité innebär och varför principen debatteras.",
      "Känna till centrala samhällsfrågor som bostad, arbete och transporter.",
      "Diskutera likheter och skillnader med Sverige på ett nyanserat sätt.",
    ],
    explain: [
      "Frankrike har 18 regioner: 13 i det europeiska Frankrike och 5 utomeuropeiska. Utomeuropeiska departement som Guadeloupe, Martinique, Guyane, La Réunion och Mayotte är en del av Frankrike, inte självständiga områden. Regionerna har viss makt över skola, transport och ekonomi, men staten är fortfarande starkt centraliserad.",
      "Laïcité är principen att staten är neutral i religiösa frågor och att kyrka och stat är åtskilda. Lagen från 1905 är grunden. I skolan innebär det att religiösa symboler inte får bäras, vilket har varit omdebatterat, särskilt kring slöja. Principen handlar både om religionsfrihet och om statens neutralitet.",
      "Samhällsdebatten handlar ofta om arbete, bostad och transporter. Arbetsveckan är 35 timmar, och strejker är en etablerad del av det politiska livet. Storstäderna har höga bostadspriser och sociala bostäder, HLM, är vanliga i förorterna. TGV har byggt ut höghastighetståg mellan många städer, medan landsbygden ibland har sämre kollektivtrafik.",
    ],
    rules: [
      {
        title: "Regioner och territorier",
        text: "18 regioner: 13 i Europa och 5 utomeuropeiska. Utomeuropeiska departement är en del av Frankrike. Regionerna har begränsat självstyre.",
        examples: [["la région", "regionen"], ["l’outre-mer", "utomeuropeiska territorier"], ["la Guadeloupe", "Guadeloupe"], ["la métropole", "det europeiska Frankrike"]],
      },
      {
        title: "Laïcité",
        text: "Staten är neutral i religionsfrågor och kyrka och stat är åtskilda sedan 1905. I skolan får religiösa symboler inte bäras. Principen debatteras.",
        examples: [["la laïcité", "sekulariseringen"], ["la liberté de religion", "religionsfriheten"], ["l’école publique", "den offentliga skolan"], ["la neutralité de l’État", "statens neutralitet"]],
      },
      {
        title: "Arbete och bostad",
        text: "35-timmarsvecka, strejker och fackföreningar är centrala. HLM är sociala bostäder. Bostadspriserna är höga i storstäderna.",
        examples: [["la semaine de 35 heures", "35-timmarsveckan"], ["la grève", "strejken"], ["le logement social", "den sociala bostaden"], ["le loyer", "hyran"]],
      },
      {
        title: "Transporter och medier",
        text: "TGV och regionala tåg. Medier som TF1, France Télévisions, Le Monde och Le Figaro. Sport och kultur har stor plats.",
        examples: [["le TGV", "höghastighetståget"], ["la gare", "stationen"], ["la presse", "pressen"], ["le Tour de France", "Tour de France"]],
      },
    ],
    tables: [
      {
        title: "Regioner och territorier",
        head: ["Område", "Typ", "Säte"],
        rows: [
          ["Île-de-France", "Region", "Paris"],
          ["Occitanie", "Region", "Toulouse"],
          ["Auvergne-Rhône-Alpes", "Region", "Lyon"],
          ["La Réunion", "Utomeuropeiskt departement", "Saint-Denis"],
          ["Guyane", "Utomeuropeiskt departement", "Cayenne"],
        ],
        note: "Utomeuropeiska departement är juridiskt en del av Frankrike.",
      },
      {
        title: "Samhällsfakta",
        head: ["Område", "Franska", "Kommentar"],
        rows: [
          ["Arbetsvecka", "35 heures", "Lagstadgad sedan 2000"],
          ["Strejk", "la grève", "Vanlig politisk handling"],
          ["Socialbostad", "HLM", "Habitation à loyer modéré"],
          ["Skolan", "l’école publique", "Neutral i religionsfrågor"],
        ],
        note: "Regler och siffror kan ändras. Kontrollera aktuella källor.",
      },
      {
        title: "Medier och kultur",
        head: ["Medie", "Typ", "Kommentar"],
        rows: [
          ["TF1", "TV", "Privat kanal"],
          ["France Télévisions", "TV", "Public service"],
          ["Le Monde", "Tidning", "Kvällstidning"],
          ["Le Figaro", "Tidning", "Kvällstidning"],
        ],
        note: "Medielandskapet är mångfacetterat och ägs delvis av stora konglomerat.",
      },
    ],
    examples: [
      { target: "La France compte dix-huit régions.", sv: "Frankrike har arton regioner.", why: "13 i Europa och 5 utomeuropeiska.", note: "compter = räkna, omfatta." },
      { target: "La laïcité est un principe fondamental.", sv: "Laïcité är en grundläggande princip.", why: "Statens neutralitet i religionsfrågor.", note: "fondamental = grundläggande." },
      { target: "En France, la semaine de travail est de 35 heures.", sv: "I Frankrike är arbetsveckan 35 timmar.", why: "Lagstadgad arbetstid.", note: "la semaine de travail = arbetsveckan." },
      { target: "Les HLM sont des logements sociaux.", sv: "HLM är sociala bostäder.", why: "Bostadspolitik är en central fråga.", note: "le logement = bostad." },
      { target: "Le TGV relie Paris à Lyon en deux heures.", sv: "TGV förbinder Paris med Lyon på två timmar.", why: "Höghastighetståg har förändrat resandet.", note: "relier = förbinda." },
      { target: "Les grèves sont fréquentes dans les transports.", sv: "Strejker är vanliga inom transportsektorn.", why: "Strejker är en del av det politiska livet.", note: "fréquent = vanlig." },
      { target: "L’outre-mer fait partie de la France.", sv: "De utomeuropeiska territorierna är en del av Frankrike.", why: "Juridisk status skiljer sig från kolonier.", note: "faire partie de = vara en del av." },
      { target: "Le Tour de France est un événement sportif majeur.", sv: "Tour de France är ett stort sportevenemang.", why: "Sport har stor plats i populärkulturen.", note: "majeur = stor, betydande." },
    ],
    compare: {
      title: "Centralisering och regionalt självstyre",
      text: "Frankrike är mer centraliserat än Spanien och Tyskland. Regionerna har begränsat självstyre, och staten har fortfarande stark kontroll över skola och förvaltning.",
      rows: [
        ["l’État central", "centralstaten", "Stark i Frankrike"],
        ["la région", "regionen", "Begränsat självstyre"],
        ["le département", "departementet", "Underindelning"],
        ["la commune", "kommunen", "Lokal nivå"],
      ],
    },
    why: "När du känner till laïcité, regioner och arbetsmarknad blir nyhetstexter begripliga. Du kan också skilja mellan statens roll och det civila samhällets, vilket är avgörande för att förstå franska debatter om religion, skola och jämlikhet.",
    mistakes: [
      { wrong: "Frankrike är ett federalt land som Tyskland.", right: "Frankrike är en centraliserad stat med regioner.", why: "Regionerna har begränsat självstyre, inte samma status som förbundsländer." },
      { wrong: "Laïcité betyder att religion är förbjuden.", right: "Laïcité betyder att staten är neutral och religionsfriheten garanteras.", why: "Principen handlar om statens roll, inte om att förbjuda tro." },
      { wrong: "Alla fransmän arbetar 35 timmar.", right: "35 timmar är lagstadgad normalarbetstid, men många arbetar mer.", why: "Övertid och yrken varierar." },
      { wrong: "Utomeuropeiska departement är självständiga länder.", right: "De är en del av Frankrike.", why: "Statusen är juridisk, inte symbolisk." },
    ],
    exceptions: [
      "Alsace-Moselle har särskilda regler om religion i skolan på grund av historisk lagstiftning.",
      "Vissa utomeuropeiska territorier har annan status än departementen.",
      "Arbetstidsregler varierar mellan branscher och avtal.",
    ],
    vocab: [
      ["la région", "regionen"], ["la laïcité", "sekulariseringen"], ["la grève", "strejken"],
      ["le logement", "bostaden"], ["le loyer", "hyran"], ["l’emploi", "arbetet"],
      ["le transport", "transporten"], ["les médias", "medierna"], ["la loi", "lagen"],
      ["l’égalité", "jämlikheten"], ["la citoyenneté", "medborgarskapet"], ["le débat", "debatten"],
    ],
    dialogue: {
      title: "Ett samtal om skola och religion",
      lines: [
        ["Eva", "Pourquoi on ne porte pas de signes religieux à l’école ?", "Varför bär man inte religiösa symboler i skolan?"],
        ["Luc", "C’est la laïcité. L’école publique doit être neutre.", "Det är laïcité. Den offentliga skolan måste vara neutral."],
        ["Eva", "Et en Suède ?", "Och i Sverige?"],
        ["Luc", "En Suède, la règle est différente, mais l’école est aussi non confessionnelle.", "I Sverige är regeln annorlunda, men skolan är också icke-konfessionell."],
        ["Eva", "C’est un débat complexe.", "Det är en komplex debatt."],
        ["Luc", "Oui, entre liberté et neutralité.", "Ja, mellan frihet och neutralitet."],
      ],
      note: "non confessionnel = icke-konfessionell. Lägg märke till att jämförelsen med Sverige görs utan att värdera.",
    },
    practice: [
      { task: "Skriv fem meningar om Frankrikes regioner och territorier.", model: "La France a dix-huit régions. Cinq sont outre-mer. La Guadeloupe est un département." },
      { task: "Jämför en samhällsfråga i Frankrike och Sverige.", model: "En France, la semaine de travail est de 35 heures. En Suède, il n’y a pas de loi identique." },
    ],
    summary: [
      "Frankrike har 18 regioner, varav 5 utomeuropeiska.",
      "Laïcité innebär statlig neutralitet och åtskillnad mellan kyrka och stat.",
      "35-timmarsveckan, strejker och sociala bostäder är centrala samhällsfrågor.",
      "TGV och medier som TF1 och Le Monde präglar vardagen.",
    ],
    apply: [
      "Välj en region och presentera dess geografi, ekonomi och en tradition.",
      "Läs en nyhet från en fransk tidning och identifiera vilken samhällsfråga den handlar om.",
      "Jämför skolans regler om religion i Frankrike och Sverige.",
    ],
  }),

  lesson("kultur", "fordj1", {
    slug: "identitet",
    title: "Historia, identitet och frankofoni",
    description: "Revolutionen, kolonialt arv, migration, frankofoni och debatten om språk och identitet i Frankrike.",
    intro: "Fransk identitet är starkt knuten till revolutionen, språket och idén om en sekulär republik. Samtidigt är Frankrike ett land med kolonial historia, migration och en global språkgemenskap. Den här lektionen ger dig underlag för att analysera texter och föra nyanserade samtal.",
    goals: [
      "Känna till centrala händelser i Frankrikes moderna historia.",
      "Förstå frankofonins omfattning och variation.",
      "Diskutera migration, identitet och språkpolitik med belägg.",
      "Analysera hur historia och identitet används i debatten.",
    ],
    explain: [
      "Revolutionen 1789 är en grundsten i fransk självförståelse. Deklarationen om människans och medborgarens rättigheter, idén om en enad republik och principen om jämlikhet inför lagen har format både institutioner och debatt. Under 1800- och 1900-talen byggde Frankrike ett stort kolonialvälde i Afrika och Asien, och spåren finns i språk, migration och kultur.",
      "Andra världskriget och Vichyregimen är en smärtsam del av historien. Efter kriget följde avkolonisering, bland annat Algeriet 1962, och migration från forna kolonier. I dag bor stora grupper med rötter i Nordafrika och Västafrika i Frankrike, och frågor om integration, språk och diskriminering debatteras intensivt.",
      "Frankofoni är den globala gemenskapen av fransktalande. Franska är officiellt språk i ett trettiotal länder, bland annat i Väst- och Centralafrika, och talas i Québec och på Haiti. Språket varierar kraftigt mellan dessa platser. Inom Frankrike finns också regionala språk som bretonska, occitanska, baskiska och korsikanska, som länge motarbetades men nu har visst skydd.",
    ],
    rules: [
      {
        title: "Revolutionen och republiken",
        text: "1789 och deklarationen om rättigheter. Republiken bygger på jämlikhet inför lagen, sekularism och en enad stat. Symboler som Marseilleise och 14 juillet är centrala.",
        examples: [["la Révolution française", "franska revolutionen"], ["la Déclaration des droits de l’homme", "deklarationen om människans rättigheter"], ["la République", "republiken"], ["la Marseillaise", "Marseljäsen"]],
      },
      {
        title: "Kolonialt arv och migration",
        text: "Frankrike hade ett stort kolonialvälde i Afrika och Asien. Avkoloniseringen och migrationen har format dagens samhälle och debatten om identitet.",
        examples: [["la colonisation", "koloniseringen"], ["la décolonisation", "avkoloniseringen"], ["l’immigration", "invandringen"], ["les anciennes colonies", "de forna kolonierna"]],
      },
      {
        title: "Frankofoni",
        text: "Franska är officiellt i ett trettiotal länder och talas i Afrika, Amerika och Europa. Språket varierar mellan regionerna.",
        examples: [["la francophonie", "frankofonin"], ["le Québec", "Québec"], ["l’Afrique francophone", "fransktalande Afrika"], ["le créole", "kreolspråket"]],
      },
      {
        title: "Språk och identitet",
        text: "Regionala språk som bretonska och occitanska har visst skydd. Franska har länge varit ett enande språk, och språkpolitik är en del av identitetsdebatten.",
        examples: [["le breton", "bretonskan"], ["l’occitan", "occitanskan"], ["la langue régionale", "det regionala språket"], ["l’Académie française", "Franska akademien"]],
      },
    ],
    tables: [
      {
        title: "Tidslinje",
        head: ["År", "Händelse", "Betydelse"],
        rows: [
          ["1789", "Revolutionen", "Rättigheter och republik"],
          ["1905", "Lagen om laïcité", "Kyrka och stat skiljs"],
          ["1940–1944", "Vichyregimen", "Ockupation och samarbete"],
          ["1962", "Algeriet självständigt", "Avkolonisering"],
          ["1990-talet", "Migrationsdebatt", "Identitet och integration"],
        ],
        note: "Årtalen är centrala för att förstå dagens debatter.",
      },
      {
        title: "Frankofoni",
        head: ["Område", "Kommentar"],
        rows: [
          ["Frankrike", "Cirka 68 miljoner invånare"],
          ["Västafrika", "Franska som officiellt språk"],
          ["Québec", "Fransktalande provins i Kanada"],
          ["Haiti", "Franska och kreol"],
          ["Belgien och Schweiz", "Fransktalande regioner"],
        ],
        note: "Antalet talare varierar beroende på hur man räknar andraspråkstalare.",
      },
      {
        title: "Debattfrågor",
        head: ["Fråga", "Franska", "Perspektiv"],
        rows: [
          ["Kolonialt minne", "la mémoire coloniale", "Monument och undervisning"],
          ["Integration", "l’intégration", "Arbete, språk, bostad"],
          ["Laïcité", "la laïcité", "Religion i offentligheten"],
          ["Regionala språk", "les langues régionales", "Skydd och undervisning"],
        ],
        note: "Debattfrågorna har olika svar beroende på politisk hållning och region.",
      },
    ],
    examples: [
      { target: "La Révolution française a commencé en 1789.", sv: "Franska revolutionen började 1789.", why: "Central händelse i fransk historia.", note: "commencer = börja." },
      { target: "La laïcité est devenue une loi en 1905.", sv: "Laïcité blev lag 1905.", why: "Åtskillnaden mellan kyrka och stat.", note: "devenir = bli." },
      { target: "L’Algérie est devenue indépendante en 1962.", sv: "Algeriet blev självständigt 1962.", why: "Avkoloniseringen präglade Frankrike.", note: "indépendant = självständig." },
      { target: "Le français est parlé dans plus de trente pays.", sv: "Franska talas i mer än trettio länder.", why: "Frankofonins omfattning.", note: "plus de = mer än." },
      { target: "Au Québec, le français est la langue officielle.", sv: "I Québec är franska det officiella språket.", why: "Frankofonin sträcker sig till Amerika.", note: "la langue officielle = det officiella språket." },
      { target: "Le breton est une langue régionale.", sv: "Bretonska är ett regionalt språk.", why: "Regionala språk har skydd men är hotade.", note: "régional = regional." },
      { target: "La mémoire coloniale reste un sujet sensible.", sv: "Det koloniala minnet är fortfarande ett känsligt ämne.", why: "Historiebruk är politiskt laddat.", note: "sensible = känslig." },
      { target: "L’identité française est diverse.", sv: "Den franska identiteten är mångfaldig.", why: "Identitet rymmer region, migration och historia.", note: "diverse = mångfaldig." },
    ],
    compare: {
      title: "En enad republik och regional mångfald",
      text: "Frankrike betonar enhet och jämlikhet, men landet har också starka regionala identiteter. Spänningen mellan enhet och mångfald återkommer i debatten om språk och kultur.",
      rows: [
        ["une et indivisible", "en och odelbar", "Republikens princip"],
        ["la langue régionale", "det regionala språket", "Skyddat men begränsat"],
        ["la francophonie", "frankofonin", "Global språkgemenskap"],
        ["l’identité nationale", "nationell identitet", "Omdebatterat begrepp"],
      ],
    },
    why: "Identitetsfrågor kräver historisk bakgrund. När du känner till revolutionen, kolonialismen och frankofonin kan du förstå varför dagens debatter om språk, religion och migration ser ut som de gör – och varför samma historia beskrivs olika beroende på vem som berättar.",
    mistakes: [
      { wrong: "Frankrike är ett enspråkigt land.", right: "Franska är officiellt språk, men regionala språk talas och skyddas delvis.", why: "Språklig mångfald finns även om franskan dominerar." },
      { wrong: "Frankofoni betyder samma sak som Frankrike.", right: "Frankofoni är den globala gemenskapen av fransktalande.", why: "Många länder utanför Frankrike är frankofona." },
      { wrong: "Alla i forna kolonier talar franska som modersmål.", right: "Franska är ofta officiellt språk men andraspråk för många.", why: "Språkstatus och modersmål är olika saker." },
      { wrong: "Vichyregimen var en del av motståndsrörelsen.", right: "Vichyregimen samarbetade med Nazityskland.", why: "Motståndsrörelsen var en separat rörelse." },
    ],
    exceptions: [
      "Frankrike och Kanada har olika språkpolitik, trots att båda är frankofona.",
      "Vissa utomeuropeiska territorier har kreolspråk som samoficiella eller erkända.",
      "Begreppet identité nationale har använts politiskt och är omstritt.",
    ],
    vocab: [
      ["la Révolution", "revolutionen"], ["la République", "republiken"], ["la colonisation", "koloniseringen"],
      ["l’indépendance", "självständigheten"], ["la francophonie", "frankofonin"], ["l’identité", "identiteten"],
      ["la mémoire", "minnet"], ["la langue", "språket"], ["la culture", "kulturen"],
      ["le débat", "debatten"], ["l’intégration", "integrationen"], ["le patrimoine", "kulturarvet"],
    ],
    dialogue: {
      title: "Ett samtal om historia och identitet",
      lines: [
        ["Eva", "Pourquoi la mémoire coloniale est-elle encore débattue ?", "Varför debatteras det koloniala minnet fortfarande?"],
        ["Luc", "Parce que les conséquences sont encore visibles aujourd’hui.", "Eftersom konsekvenserna fortfarande syns i dag."],
        ["Eva", "Et la francophonie ?", "Och frankofonin?"],
        ["Luc", "C’est une communauté diverse, pas une seule culture.", "Det är en mångfaldig gemenskap, inte en enda kultur."],
        ["Eva", "Donc l’identité française est multiple.", "Så den franska identiteten är mångfaldig."],
        ["Luc", "Exactement, et c’est ce qui rend le débat intéressant.", "Precis, och det är det som gör debatten intressant."],
      ],
      note: "multiple = mångfaldig. Lägg märke till hur Luc skiljer mellan gemenskap och enhetlig kultur.",
    },
    practice: [
      { task: "Skriv en kort text om en historisk händelse och förklara varför den är viktig i dag.", model: "La loi de 1905 est importante parce qu’elle a séparé l’Église et l’État." },
      { task: "Jämför två perspektiv på koloniseringen med belägg från lektionen.", model: "Certains parlent de civilisation, d’autres de domination. Les mots montrent des perspectives différentes." },
    ],
    summary: [
      "1789, 1905, Vichy och 1962 är centrala årtal i fransk historia.",
      "Frankofonin omfattar ett trettiotal länder och flera kontinenter.",
      "Migration och regionala språk är en del av identitetsdebatten.",
      "Samma historia kan beskrivas olika beroende på perspektiv och ordval.",
    ],
    apply: [
      "Gör en tidslinje över fem händelser och förklara sambanden.",
      "Läs två texter om samma historiska händelse och jämför ordval.",
      "Förbered en kort presentation om frankofonin i ett land.",
    ],
  }),
];
