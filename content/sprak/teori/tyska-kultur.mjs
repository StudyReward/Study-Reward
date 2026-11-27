// Tyska – kultur och samhälle, tre progressionssteg.

import { lesson } from './helpers.mjs';

export const tyskaKultur = [
  lesson('kultur', 'nyb1', {
    slug: 'vardagsliv',
    title: 'Vardagsliv, mat och högtider',
    description: 'Hälsningar, måltider, bageriet, söndagsro, skolsystemet och de högtider som präglar året i tysktalande länder.',
    intro: 'Tysk vardag har tydliga regler: man hälsar, man är punktlig och söndagen är en vilodag. Måltiderna och skolsystemet skiljer sig från Sverige, och många vardagsvanor hänger ihop med historiska och regionala förhållanden. Här får du sammanhanget bakom språket.',
    goals: [
      'Hälsa och ta farväl på ett sätt som passar situationen.',
      'Förstå måltidernas upplägg och söndagens roll.',
      'Känna till skolsystemets huvuddrag och viktiga högtider.',
      'Jämföra tyska och svenska vardagsvanor.',
    ],
    explain: [
      'Hälsningen är tydlig: Guten Morgen, Guten Tag och Guten Abend beroende på tid, samt Hallo i informella sammanhang. Man hälsar när man kommer in i en affär eller ett väntrum. Punktlighet värderas högt, och att komma några minuter sent utan att säga till uppfattas som oartigt.',
      'Måltiderna är inte lika förskjutna som i Spanien. Frühstück äts tidigt och kan vara omfattande, Mittagessen mellan 12 och 14 och Abendbrot på kvällen, ofta med bröd, ost och pålägg. Kaffee und Kuchen klockan 15–16 är en vanlig tradition, särskilt på helger. Bageriet har en central roll.',
      'Söndagen är en vilodag: många affärer är stängda och det är meningen att det ska vara lugnt. Skolsystemet varierar mellan delstaterna, men Grundschule följs oftast av Gymnasium, Realschule eller Hauptschule. Högtider som Weihnachten, Karneval och påsk präglar året, och julmarknader är en viktig del av december.',
    ],
    rules: [
      {
        title: 'Hälsa och punktlighet',
        text: 'Guten Morgen, Guten Tag, Guten Abend, Hallo. Man hälsar när man kommer in. Punktlighet är en del av artigheten.',
        examples: [['Guten Tag, wie geht es Ihnen?', 'God dag, hur mår ni?'], ['Hallo, ich bin Lena.', 'Hej, jag är Lena.'], ['Entschuldigung, ich bin spät.', 'Ursäkta, jag är sen.']],
      },
      {
        title: 'Måltider',
        text: 'Frühstück på morgonen, Mittagessen 12–14, Kaffee und Kuchen 15–16 och Abendbrot på kvällen. Bröd och pålägg är centrala.',
        examples: [['Zum Frühstück esse ich Brot mit Käse.', 'Till frukost äter jag bröd med ost.'], ['Wir essen um zwölf zu Mittag.', 'Vi äter lunch klockan tolv.'], ['Am Abend gibt es Abendbrot.', 'På kvällen äter vi kvällsmat.']],
      },
      {
        title: 'Skola',
        text: 'Grundschule följs av Gymnasium, Realschule eller Hauptschule. Skolsystemet styrs av delstaterna och varierar därför.',
        examples: [['Ich gehe aufs Gymnasium.', 'Jag går på gymnasiet.'], ['Die Schule beginnt um acht.', 'Skolan börjar klockan åtta.'], ['Wir haben sechs Stunden Unterricht.', 'Vi har sex lektioner.']],
      },
      {
        title: 'Högtider',
        text: 'Weihnachten firas 24–26 december, Karneval i februari eller mars och Ostern på våren. Julmarknader och adventskrans är typiska.',
        examples: [['Frohe Weihnachten!', 'God jul!'], ['Der Weihnachtsmarkt öffnet im Dezember.', 'Julmarknaden öppnar i december.'], ['An Ostern suchen die Kinder Eier.', 'På påsken letar barnen ägg.']],
      },
    ],
    tables: [
      {
        title: 'Måltider',
        head: ['Måltid', 'Tyska', 'Vanlig tid'],
        rows: [
          ['Frukost', 'das Frühstück', '7–9'],
          ['Lunch', 'das Mittagessen', '12–14'],
          ['Kaffe', 'Kaffee und Kuchen', '15–16'],
          ['Kvällsmat', 'das Abendbrot', '18–20'],
        ],
        note: 'Abendbrot är ofta enklare än svensk middag och består av bröd och pålägg.',
      },
      {
        title: 'Högtider',
        head: ['Högtid', 'Datum', 'Tradition'],
        rows: [
          ['Weihnachten', '24–26 december', 'Familj och julmarknad'],
          ['Silvester', '31 december', 'Fyrverkerier'],
          ['Karneval', 'Februari/mars', 'Kostymer och parader'],
          ['Ostern', 'Varierar', 'Ägg och familj'],
          ['Tag der Deutschen Einheit', '3 oktober', 'Nationaldag'],
        ],
        note: 'Karneval kallas Fasching i södra Tyskland och Fastnacht i vissa regioner.',
      },
      {
        title: 'Vardagsvanor',
        head: ['Vana', 'Tyskland', 'Sverige'],
        rows: [
          ['Söndag', 'Affärer stängda', 'Ofta öppna'],
          ['Punktlighet', 'Mycket viktig', 'Viktig men mer flexibel'],
          ['Kaffe', 'Kaffee und Kuchen', 'Fika'],
          ['Pant', 'Pfand på flaskor', 'Pant på burkar och flaskor'],
        ],
        note: 'Jämförelsen är en förenkling. Regionerna skiljer sig.',
      },
    ],
    examples: [
      { target: 'Guten Morgen, wie geht es dir?', sv: 'God morgon, hur mår du?', why: 'Hälsning på morgonen med du-form.', note: 'Guten Morgen används före lunch.' },
      { target: 'Zum Frühstück esse ich Brot mit Marmelade.', sv: 'Till frukost äter jag bröd med sylt.', why: 'Frühstück är en viktig måltid.', note: 'mit tar dativ: mit Marmelade.' },
      { target: 'Am Sonntag sind die Geschäfte geschlossen.', sv: 'På söndag är affärerna stängda.', why: 'Söndagsro är en etablerad vana.', note: 'geschlossen = stängd.' },
      { target: 'Wir trinken um vier Kaffee und essen Kuchen.', sv: 'Vi dricker kaffe klockan fyra och äter tårta.', why: 'Kaffee und Kuchen är en tradition.', note: 'um vier = klockan fyra.' },
      { target: 'Ich gehe auf das Gymnasium.', sv: 'Jag går på gymnasiet.', why: 'Gymnasium är en skolform.', note: 'aufs = auf das.' },
      { target: 'Der Weihnachtsmarkt ist im Dezember.', sv: 'Julmarknaden är i december.', why: 'Julmarknader är typiska i december.', note: 'im Dezember = i december.' },
      { target: 'An Karneval tragen viele Menschen Kostüme.', sv: 'Under karnevalen bär många människor kostymer.', why: 'Karneval är en viktig högtid i västra Tyskland.', note: 'tragen = bära.' },
      { target: 'Die Flasche kostet 25 Cent Pfand.', sv: 'Flaskan kostar 25 cent i pant.', why: 'Pfand är en del av vardagen.', note: 'Pfand = pant.' },
    ],
    compare: {
      title: 'Samma högtid, olika traditioner',
      text: 'Julen firas i både Tyskland och Sverige, men traditionerna skiljer sig. I Tyskland är julafton den 24 december den stora kvällen, och den 25 och 26 december är också helgdagar.',
      rows: [
        ['Heiligabend', '24 december', 'Familjekväll'],
        ['1. Weihnachtstag', '25 december', 'Helgdag'],
        ['2. Weihnachtstag', '26 december', 'Helgdag'],
        ['Julafton', '24 december', 'Stor gåvodag i Sverige'],
        ['Annandag jul', '26 december', 'Helgdag i Sverige'],
      ],
    },
    why: 'Språk och vardag hänger ihop. När du vet när måltiderna äts och varför söndagen är lugn blir det lättare att förstå texter, filmer och samtal. Kultur är sammanhanget som orden används i.',
    mistakes: [
      { wrong: 'Man kan komma tio minuter sent utan att säga till.', right: 'Man kommer i tid eller meddelar att man är sen.', why: 'Punktlighet är en del av den tyska artigheten.' },
      { wrong: 'Alla affärer är öppna på söndagar.', right: 'De flesta affärer är stängda på söndagar.', why: 'Söndagen är en vilodag.' },
      { wrong: 'Tyskland har ett enhetligt skolsystem.', right: 'Skolsystemet styrs av delstaterna och varierar.', why: 'Bildung är en delstatlig fråga.' },
      { wrong: 'Karneval firas likadant i hela Tyskland.', right: 'Traditionerna varierar mellan regioner.', why: 'Karneval är starkast i västra Tyskland.' },
    ],
    exceptions: [
      'I vissa delstater får affärer öppna vissa söndagar, särskilt före jul.',
      'Skolsystemet skiljer sig kraftigt mellan delstaterna.',
      'I Österrike och Schweiz finns andra helgdagar och traditioner.',
    ],
    vocab: [
      ['das Frühstück', 'frukosten'], ['das Mittagessen', 'lunchen'], ['das Abendbrot', 'kvällsmaten'],
      ['die Bäckerei', 'bageriet'], ['das Brot', 'brödet'], ['der Sonntag', 'söndagen'],
      ['die Schule', 'skolan'], ['das Gymnasium', 'gymnasiet'], ['das Fest', 'festen'],
      ['der Weihnachtsmarkt', 'julmarknaden'], ['der Pfand', 'panten'], ['geschlossen', 'stängd'],
    ],
    dialogue: {
      title: 'Middag hos en tysk familj',
      lines: [
        ['Lena', 'Wann essen wir zu Abend?', 'När äter vi kvällsmat?'],
        ['Mama', 'Um sieben, wie immer. Hast du Hunger?', 'Klockan sju, som vanligt. Är du hungrig?'],
        ['Lena', 'Ein bisschen. Kann ich helfen?', 'Lite. Kan jag hjälpa till?'],
        ['Mama', 'Ja, deck den Tisch, bitte.', 'Ja, duka bordet, tack.'],
        ['Lena', 'Kommen die Großeltern?', 'Kommer morföräldrarna?'],
        ['Mama', 'Ja, und deine Tante auch.', 'Ja, och din moster också.'],
      ],
      note: 'zu Abend essen = äta kvällsmat, den Tisch decken = duka bordet.',
    },
    practice: [
      { task: 'Jämför en svensk och en tysk skoldag i fem meningar.', model: 'In Schweden gehe ich um acht zur Schule. In Deutschland auch, aber der Unterricht endet oft später.' },
      { task: 'Beskriv en högtid du känner till och när den firas.', model: 'In Schweden feiern wir Weihnachten am 24. Dezember mit einem Familienessen.' },
    ],
    summary: [
      'Guten Morgen, Guten Tag och Guten Abend följer dygnet; Hallo är informellt.',
      'Frühstück, Mittagessen, Kaffee und Kuchen samt Abendbrot präglar dagen.',
      'Söndagen är en vilodag med stängda affärer.',
      'Skolsystemet varierar mellan delstaterna.',
    ],
    apply: [
      'Skriv ett kort program för en tysk skoldag med tider.',
      'Jämför två högtider i Tyskland och Sverige.',
      'Intervjua en klasskamrat om en familjetradition och sammanfatta på tyska.',
    ],
  }),

  lesson('kultur', 'forts1', {
    slug: 'samhalle',
    title: 'Förbundsstaten, välfärd och samhälle',
    description: 'Tysklands delstater, förbundssystem, arbetsmarknad, utbildning, miljö och medier.',
    intro: 'Tyskland är en förbundsstat där delstaterna har stor makt över skola, kultur och polis. Samtidigt är landet känt för sin sociala marknadsekonomi, yrkesutbildning och miljöpolitik. Den här lektionen ger bakgrund till nyheter och texter om tyskt samhällsliv.',
    goals: [
      'Känna till Tysklands 16 delstater och förbundssystemet.',
      'Förstå grunddragen i den sociala marknadsekonomin och yrkesutbildningen.',
      'Känna till miljöpolitik, transporter och medier.',
      'Diskutera likheter och skillnader med Sverige på ett nyanserat sätt.',
    ],
    explain: [
      'Tyskland består av 16 delstater med egna regeringar och parlament. Förbundsdagen väljs av folket och förbundsrådet representerar delstaterna. Förbundskanslern är regeringschef och förbundspresidenten statschef. Skola, kultur och polis hör huvudsakligen till delstaterna, vilket gör att skolsystemen skiljer sig kraftigt.',
      'Den sociala marknadsekonomin kombinerar marknad och socialt skydd. Arbetsmarknaden präglas av fackföreningar, kollektivavtal och medbestämmande i företagen. Den duala yrkesutbildningen, där elever kombinerar skola och lärlingsplats, är en viktig del av systemet och förklarar en del av den låga ungdomsarbetslösheten.',
      'Miljöfrågor är centrala: Energiewende, utbyggnad av förnybar energi och återvinning. Sopsortering är en del av vardagen, och pant på flaskor är obligatorisk. Autobahn har i stora delar ingen allmän hastighetsgräns, vilket debatteras. Medier som ARD, ZDF och stora dagstidningar präglar nyhetsflödet, och fotboll är en central del av populärkulturen.',
    ],
    rules: [
      {
        title: 'Förbundsstat',
        text: '16 delstater med egen regering. Förbundsdagen väljs av folket, förbundsrådet representerar delstaterna. Förbundskanslern är regeringschef.',
        examples: [['das Bundesland', 'delstaten'], ['der Bundestag', 'förbundsdagen'], ['der Bundesrat', 'förbundsrådet'], ['der Bundeskanzler', 'förbundskanslern']],
      },
      {
        title: 'Arbete och utbildning',
        text: 'Social marknadsekonomi, fackföreningar och kollektivavtal. Duala yrkesutbildningen kombinerar skola och lärlingsplats.',
        examples: [['die Ausbildung', 'yrkesutbildningen'], ['die Gewerkschaft', 'fackföreningen'], ['der Tarifvertrag', 'kollektivavtalet'], ['die Arbeitslosigkeit', 'arbetslösheten']],
      },
      {
        title: 'Miljö och vardag',
        text: 'Energiewende, förnybar energi, sopsortering och pant. Autobahn har delvis ingen hastighetsgräns.',
        examples: [['die Energiewende', 'energiomställningen'], ['der Müll', 'soporna'], ['die Umwelt', 'miljön'], ['die Autobahn', 'motorvägen']],
      },
      {
        title: 'Medier och kultur',
        text: 'ARD och ZDF är public service. Stora dagstidningar och regionala medier. Fotboll och musik har stor plats.',
        examples: [['die öffentlich-rechtlichen Medien', 'public service-medierna'], ['die Zeitung', 'tidningen'], ['der Fußball', 'fotbollen'], ['das Konzert', 'konserten']],
      },
    ],
    tables: [
      {
        title: 'Delstater',
        head: ['Delstat', 'Huvudstad', 'Kännetecken'],
        rows: [
          ['Bayern', 'München', 'Störst till ytan'],
          ['Nordrhein-Westfalen', 'Düsseldorf', 'Folktätast'],
          ['Berlin', 'Berlin', 'Delstat och huvudstad'],
          ['Hamburg', 'Hamburg', 'Delstat och hamnstad'],
          ['Sachsen', 'Dresden', 'Östra Tyskland'],
        ],
        note: 'Berlin, Hamburg och Bremen är både städer och delstater.',
      },
      {
        title: 'Samhällsfakta',
        head: ['Område', 'Tyska', 'Kommentar'],
        rows: [
          ['Förbundsdag', 'Bundestag', 'Väljs av folket'],
          ['Förbundsråd', 'Bundesrat', 'Delstaternas representation'],
          ['Yrkesutbildning', 'duale Ausbildung', 'Skola och lärling'],
          ['Pant', 'Pfand', 'På flaskor och burkar'],
        ],
        note: 'Regler och siffror kan ändras. Kontrollera aktuella källor.',
      },
      {
        title: 'Medier',
        head: ['Medie', 'Typ', 'Kommentar'],
        rows: [
          ['ARD', 'TV/radio', 'Public service'],
          ['ZDF', 'TV', 'Public service'],
          ['FAZ', 'Tidning', 'Nationell dagstidning'],
          ['Die Zeit', 'Tidning', 'Veckotidning'],
        ],
        note: 'Medielandskapet är decentraliserat och regionalt starkt.',
      },
    ],
    examples: [
      { target: 'Deutschland hat sechzehn Bundesländer.', sv: 'Tyskland har sechzehn delstater.', why: 'Förbundsstatens grundstruktur.', note: 'Bundesländer = delstater.' },
      { target: 'Der Bundestag wird vom Volk gewählt.', sv: 'Förbundsdagen väljs av folket.', why: 'Demokratisk representation.', note: 'wird gewählt = passiv.' },
      { target: 'Die duale Ausbildung kombiniert Schule und Betrieb.', sv: 'Den duala yrkesutbildningen kombinerar skola och företag.', why: 'Central del av arbetsmarknaden.', note: 'der Betrieb = företaget.' },
      { target: 'In Deutschland gibt es Pfand auf Flaschen.', sv: 'I Tyskland är det pant på flaskor.', why: 'Vardaglig miljöpolitik.', note: 'es gibt = det finns.' },
      { target: 'Die Energiewende ist ein großes Projekt.', sv: 'Energiomställningen är ett stort projekt.', why: 'Miljöpolitik är central.', note: 'die Wende = omställningen.' },
      { target: 'Auf der Autobahn gibt es oft kein Tempolimit.', sv: 'På motorvägen finns ofta ingen hastighetsgräns.', why: 'Omdebatterad trafikregel.', note: 'das Tempolimit = hastighetsgränsen.' },
      { target: 'ARD und ZDF sind öffentlich-rechtliche Sender.', sv: 'ARD och ZDF är public service-kanaler.', why: 'Mediesystemet.', note: 'der Sender = kanalen.' },
      { target: 'Fußball ist in Deutschland sehr beliebt.', sv: 'Fotboll är mycket populärt i Tyskland.', why: 'Populärkultur.', note: 'beliebt = populär.' },
    ],
    compare: {
      title: 'Förbundsstat och enhetsstat',
      text: 'Tyskland är en förbundsstat där delstaterna har stor makt. Sverige är en enhetsstat där riksdagen och regeringen har den centrala makten. Skillnaden syns tydligt i skolpolitiken.',
      rows: [
        ['der Föderalismus', 'federalism', 'Delstaterna har egna befogenheter'],
        ['die Bildungspolitik', 'utbildningspolitiken', 'Delstatlig i Tyskland'],
        ['der Zentralstaat', 'centralstat', 'Sveriges modell'],
        ['das Schulgesetz', 'skollagen', 'Varierar mellan delstater'],
      ],
    },
    why: 'När du känner till förbundssystemet, arbetsmarknaden och miljöpolitiken blir nyhetstexter begripliga. Du kan också förstå varför skolpolitik och pandemiåtgärder varierar mellan delstaterna – det följer av den tyska författningen.',
    mistakes: [
      { wrong: 'Tyskland har ett centralt skolsystem.', right: 'Skolsystemet styrs av delstaterna.', why: 'Bildung är en delstatlig fråga.' },
      { wrong: 'Förbundskanslern är statschef.', right: 'Förbundspresidenten är statschef; kanslern är regeringschef.', why: 'Rollerna är separerade.' },
      { wrong: 'Alla motorvägar har hastighetsgräns.', right: 'Delar av Autobahn saknar allmän hastighetsgräns.', why: 'Regeln är omdebatterad men gäller fortfarande.' },
      { wrong: 'Dual utbildning innebär två universitet.', right: 'Den kombinerar skola och lärlingsplats.', why: 'Dual refererar till två lärmiljöer.' },
    ],
    exceptions: [
      'Bremen och Hamburg är både städer och delstater.',
      'Vissa delstater har egna helgdagar, till exempel Allerheiligen i söder.',
      'Autobahn har rekommenderad hastighet och lokala begränsningar.',
    ],
    vocab: [
      ['das Bundesland', 'delstaten'], ['der Bundestag', 'förbundsdagen'], ['die Ausbildung', 'yrkesutbildningen'],
      ['die Gewerkschaft', 'fackföreningen'], ['die Umwelt', 'miljön'], ['der Müll', 'soporna'],
      ['die Energie', 'energin'], ['das Unternehmen', 'företaget'], ['die Steuer', 'skatten'],
      ['die Gesundheit', 'hälsan'], ['die Bildung', 'utbildningen'], ['die Gesellschaft', 'samhället'],
    ],
    dialogue: {
      title: 'Ett samtal om skola och delstater',
      lines: [
        ['Eva', 'Warum sind die Schulen in Deutschland so unterschiedlich?', 'Varför är skolorna i Tyskland så olika?'],
        ['Jonas', 'Weil Bildung Sache der Bundesländer ist.', 'Eftersom utbildning är delstaternas ansvar.'],
        ['Eva', 'Und in Schweden?', 'Och i Sverige?'],
        ['Jonas', 'In Schweden entscheidet der Staat stärker zentral.', 'I Sverige bestämmer staten mer centralt.'],
        ['Eva', 'Das erklärt viele Unterschiede.', 'Det förklarar många skillnader.'],
        ['Jonas', 'Genau, Föderalismus hat Vor- und Nachteile.', 'Precis, federalism har för- och nackdelar.'],
      ],
      note: 'Sache der Bundesländer = delstaternas ansvar. Vor- und Nachteile = för- och nackdelar.',
    },
    practice: [
      { task: 'Skriv fem meningar om Tysklands delstater och förbundssystem.', model: 'Deutschland hat sechzehn Bundesländer. Der Bundestag wird gewählt. Die Länder haben eigene Regierungen.' },
      { task: 'Jämför en samhällsfråga i Tyskland och Sverige.', model: 'In Deutschland ist die duale Ausbildung wichtig. In Schweden gibt es mehr schulische Berufsausbildung.' },
    ],
    summary: [
      'Tyskland har 16 delstater med egen makt över skola och kultur.',
      'Förbundsdagen väljs av folket och förbundsrådet representerar delstaterna.',
      'Dual yrkesutbildning och social marknadsekonomi präglar arbetslivet.',
      'Miljöpolitik, pant och sopsortering är en del av vardagen.',
    ],
    apply: [
      'Välj en delstat och presentera dess geografi, ekonomi och en tradition.',
      'Läs en nyhet från en tysk tidning och identifiera vilken samhällsfråga den handlar om.',
      'Jämför skolsystemet i två delstater.',
    ],
  }),

  lesson('kultur', 'fordj1', {
    slug: 'identitet',
    title: 'Historia, minne och identitet',
    description: 'Andra världskriget, delningen, återföreningen, migration och debatten om tysk identitet och minneskultur.',
    intro: 'Tysk identitet är nära förbunden med historien: andra världskriget, Förintelsen, delningen och återföreningen. Minneskultur, Erinnerungskultur, är ett centralt begrepp och påverkar hur historia undervisas, debatteras och gestaltas offentligt. Här får du underlag för att analysera texter och föra nyanserade samtal.',
    goals: [
      'Känna till centrala händelser i Tysklands moderna historia.',
      'Förstå begreppet minneskultur och varför det är viktigt.',
      'Diskutera migration, Öst/Väst och identitet med belägg.',
      'Analysera hur historia används i samhällsdebatten.',
    ],
    explain: [
      'Andra världskriget och Förintelsen är den centrala brytningen i tysk 1900-talshistoria. Efter 1945 delades Tyskland i en västlig förbundsrepublik och en östlig stat, DDR. Berlinmuren byggdes 1961 och föll 1989, och återföreningen ägde rum 1990. Delningen har satt spår i ekonomi, kultur och identitet, och skillnader mellan öst och väst märks fortfarande.',
      'Erinnerungskultur handlar om hur samhället minns och bearbetar det förflutna: minnesmärken, museer, skolundervisning och offentliga debatter. Förintelseminnet är centralt, och förnekelse av Förintelsen är straffbart. Samtidigt debatteras hur minnet ska föras vidare när tidsvittnena blir färre.',
      'Migration har format det moderna Tyskland. Under 1960- och 70-talen rekryterades arbetskraft från Turkiet, Italien och Jugoslavien, och i dag har en stor del av befolkningen migrationsbakgrund. Under 2015 tog Tyskland emot många flyktingar. Frågor om integration, medborgarskap och mångfald är centrala i debatten, liksom regionernas identitet och dialekterna.',
    ],
    rules: [
      {
        title: 'Krig, delning och återförening',
        text: '1945 slut på kriget, 1949 två stater, 1961 Berlinmuren, 1989 murens fall och 1990 återföreningen.',
        examples: [['der Zweite Weltkrieg', 'andra världskriget'], ['die Teilung', 'delningen'], ['die Wiedervereinigung', 'återföreningen'], ['der Mauerfall', 'murens fall']],
      },
      {
        title: 'Minneskultur',
        text: 'Erinnerungskultur handlar om hur samhället minns. Minnesmärken, museer och undervisning är centrala. Förnekelse av Förintelsen är straffbar.',
        examples: [['die Erinnerungskultur', 'minneskulturen'], ['das Denkmal', 'minnesmärket'], ['die Vergangenheit', 'det förflutna'], ['der Holocaust', 'Förintelsen']],
      },
      {
        title: 'Migration',
        text: 'Arbetskraftsinvandring från 1960-talet och flyktingmottagande 2015. En stor del av befolkningen har migrationsbakgrund.',
        examples: [['die Migration', 'migrationen'], ['der Migrationshintergrund', 'migrationsbakgrund'], ['die Integration', 'integrationen'], ['die Vielfalt', 'mångfalden']],
      },
      {
        title: 'Öst och väst',
        text: 'Skillnader i ekonomi, kultur och politisk kultur mellan öst och väst finns kvar. Dialekter och regional identitet är starka.',
        examples: [['Ostdeutschland', 'Östtyskland'], ['Westdeutschland', 'Västtyskland'], ['der Dialekt', 'dialekten'], ['die Region', 'regionen']],
      },
    ],
    tables: [
      {
        title: 'Tidslinje',
        head: ['År', 'Händelse', 'Betydelse'],
        rows: [
          ['1945', 'Kriget slutar', 'Nollställe och skuld'],
          ['1949', 'Två stater', 'Förbundsrepubliken och DDR'],
          ['1961', 'Berlinmuren byggs', 'Delningen befästs'],
          ['1989', 'Muren faller', 'Fredlig revolution'],
          ['1990', 'Återföreningen', 'En stat igen'],
        ],
        note: 'Årtalen är centrala för att förstå dagens debatter.',
      },
      {
        title: 'Migrat-ion och samhälle',
        head: ['Område', 'Tyska', 'Kommentar'],
        rows: [
          ['Arbetskraftsinvandring', 'Gastarbeiter', '1960- och 70-tal'],
          ['Flyktingmottagande', 'Flüchtlinge', 'Särskilt 2015'],
          ['Migrationsbakgrund', 'Migrationshintergrund', 'Vanlig kategori i statistik'],
          ['Medborgarskap', 'die Staatsbürgerschaft', 'Debatterad lagstiftning'],
        ],
        note: 'Begrepp och siffror förändras. Kontrollera aktuella källor.',
      },
      {
        title: 'Debattfrågor',
        head: ['Fråga', 'Tyska', 'Perspektiv'],
        rows: [
          ['Minnet', 'die Erinnerung', 'Monument och undervisning'],
          ['Integration', 'die Integration', 'Arbete, språk, bostad'],
          ['Öst och väst', 'Ost und West', 'Ekonomi och identitet'],
          ['Dialekter', 'die Dialekte', 'Regional identitet'],
        ],
        note: 'Debattfrågorna har olika svar beroende på region och politisk hållning.',
      },
    ],
    examples: [
      { target: 'Der Zweite Weltkrieg endete 1945.', sv: 'Andra världskriget slutade 1945.', why: 'Central händelse i tysk historia.', note: 'enden = sluta.' },
      { target: 'Die Berliner Mauer fiel 1989.', sv: 'Berlinmuren föll 1989.', why: 'Symbol för delningens slut.', note: 'fallen = falla.' },
      { target: '1990 wurde Deutschland wiedervereinigt.', sv: '1990 återförenades Tyskland.', why: 'Återföreningen.', note: 'wurde wiedervereinigt = passiv.' },
      { target: 'Die Erinnerungskultur ist ein wichtiger Begriff.', sv: 'Minneskultur är ett viktigt begrepp.', why: 'Centralt begrepp i tysk debatt.', note: 'der Begriff = begreppet.' },
      { target: 'Viele Menschen haben einen Migrationshintergrund.', sv: 'Många människor har migrationsbakgrund.', why: 'Migration har format samhället.', note: 'viele = många.' },
      { target: 'Es gibt noch Unterschiede zwischen Ost und West.', sv: 'Det finns fortfarande skillnader mellan öst och väst.', why: 'Delningen har satt spår.', note: 'der Unterschied = skillnaden.' },
      { target: 'Die Dialekte sind in manchen Regionen sehr lebendig.', sv: 'Dialekterna är mycket levande i vissa regioner.', why: 'Regional identitet.', note: 'lebendig = levande.' },
      { target: 'Die Geschichte wird in Museen und Schulen vermittelt.', sv: 'Historien förmedlas i museer och skolor.', why: 'Minneskultur i praktiken.', note: 'vermitteln = förmedla.' },
    ],
    compare: {
      title: 'Minneskultur och historiebruk',
      text: 'Tyskland använder begreppet Erinnerungskultur för att beskriva hur samhället bearbetar det förflutna. Skillnaden mellan att minnas och att använda historien politiskt är central i analysen.',
      rows: [
        ['die Erinnerung', 'minnet', 'Individuellt och kollektivt'],
        ['die Aufarbeitung', 'bearbetningen', 'Göra upp med det förflutna'],
        ['der Geschichtsrevisionismus', 'historierevisionism', 'Ifrågasätter etablerad historia'],
        ['die Gedenkstätte', 'minnesplatsen', 'Plats för minne'],
      ],
    },
    why: 'Identitetsfrågor kräver historisk bakgrund. När du känner till kriget, delningen och migrationen kan du förstå varför dagens debatter om minne, integration och regional identitet ser ut som de gör – och varför samma historia beskrivs olika beroende på vem som berättar.',
    mistakes: [
      { wrong: 'DDR och Förbundsrepubliken var samma stat.', right: 'De var två separata stater 1949–1990.', why: 'Delningen var juridisk och politisk.' },
      { wrong: 'Berlinmuren föll 1990.', right: 'Muren föll 1989; återföreningen skedde 1990.', why: 'Två olika händelser.' },
      { wrong: 'Tyskland har ingen minneskultur.', right: 'Erinnerungskultur är ett centralt begrepp.', why: 'Minnet är institutionaliserat i museer och undervisning.' },
      { wrong: 'Alla med migrationsbakgrund är flyktingar.', right: 'Begreppet omfattar även arbetskraftsinvandring och senare generationer.', why: 'Kategorin är bredare än flyktingstatus.' },
    ],
    exceptions: [
      'Österrike har en annan historisk självbild än Tyskland, trots det gemensamma språket.',
      'Schweiz har en annan politisk tradition och står utanför EU.',
      'Dialekter kan vara mycket svåra att förstå även för tysktalande från andra regioner.',
    ],
    vocab: [
      ['die Geschichte', 'historien'], ['die Teilung', 'delningen'], ['die Wiedervereinigung', 'återföreningen'],
      ['die Erinnerung', 'minnet'], ['die Migration', 'migrationen'], ['die Integration', 'integrationen'],
      ['der Dialekt', 'dialekten'], ['die Identität', 'identiteten'], ['die Gesellschaft', 'samhället'],
      ['das Denkmal', 'minnesmärket'], ['die Vergangenheit', 'det förflutna'], ['die Vielfalt', 'mångfalden'],
    ],
    dialogue: {
      title: 'Ett samtal om historia och identitet',
      lines: [
        ['Eva', 'Warum ist die Erinnerungskultur so wichtig?', 'Varför är minneskulturen så viktig?'],
        ['Jonas', 'Weil die Geschichte sonst wiederholt werden könnte.', 'Eftersom historien annars skulle kunna upprepas.'],
        ['Eva', 'Und der Unterschied zwischen Ost und West?', 'Och skillnaden mellan öst och väst?'],
        ['Jonas', 'Er ist kleiner geworden, aber noch sichtbar.', 'Den har blivit mindre, men är fortfarande synlig.'],
        ['Eva', 'Also ist Identität auch regional.', 'Så identitet är också regional.'],
        ['Jonas', 'Genau, und Sprache und Dialekt spielen eine Rolle.', 'Precis, och språk och dialekt spelar roll.'],
      ],
      note: 'wiederholt werden könnte = skulle kunna upprepas. eine Rolle spielen = spela en roll.',
    },
    practice: [
      { task: 'Skriv en kort text om en historisk händelse och förklara varför den är viktig i dag.', model: 'Der Mauerfall 1989 ist wichtig, weil er die Teilung beendet hat.' },
      { task: 'Jämför två perspektiv på migration med belägg från lektionen.', model: 'Einige betonen die Integration, andere die Vielfalt. Beide Perspektiven sind Teil der Debatte.' },
    ],
    summary: [
      '1945, 1949, 1961, 1989 och 1990 är centrala årtal i tysk historia.',
      'Erinnerungskultur beskriver hur samhället minns och bearbetar det förflutna.',
      'Migration och Öst/Väst präglar dagens identitetsdebatt.',
      'Samma historia kan beskrivas olika beroende på perspektiv och ordval.',
    ],
    apply: [
      'Gör en tidslinje över fem händelser och förklara sambanden.',
      'Läs två texter om samma historiska händelse och jämför ordval.',
      'Förbered en kort presentation om regional identitet i Tyskland.',
    ],
  }),
];
