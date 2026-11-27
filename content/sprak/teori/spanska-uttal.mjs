// Spanska – uttal och stavning, tre progressionssteg.
// Uttal lärs genom att koppla bokstav till ljud och genom att träna
// betoning och rytm i hela fraser.

import { lesson } from './helpers.mjs';

export const spanskaUttal = [
  lesson('uttal', 'nyb1', {
    slug: 'ljud',
    title: 'Alfabetet och ljuden',
    description: 'Spanska bokstäver och deras ljud: stumt h, ñ, ll, j, g, c och z – och varför uttalet är mer regelbundet än du tror.',
    intro: 'Spanska stavas mer regelbundet än svenska: en bokstav har oftast ett bestämt ljud. Det betyder att du kan läsa högt ganska snabbt om du lär dig några få regler. Den här lektionen går igenom alfabetet och de ljud som skiljer sig mest från svenskan.',
    goals: [
      'Namnge och uttala det spanska alfabetet.',
      'Uttala ñ, ll, j, g, c och z korrekt i enkla ord.',
      'Förstå varför h aldrig uttalas och varför v låter som b.',
      'Läsa korta spanska ord högt med rätt antal stavelser.',
    ],
    explain: [
      'Spanska har 27 bokstäver. ñ är en egen bokstav och kommer efter n i alfabetet. Vokalerna a, e, i, o, u uttalas kort och rent, ungefär som i svenskans ”sa, se, si, so, su” men utan att glida över i diftong. Det är viktigt att inte uttala dem som svenska långa vokaler.',
      'Några konsonanter skiljer sig kraftigt från svenskan. h uttalas aldrig: hola sägs ”ola”. ñ uttalas som nj i ”Spanien”. ll uttalas oftast som ett mjukt j-ljud, som i ”fjäll”. j uttalas som ett hårt h-ljud, längre bak i munnen än svenskans h. g framför e och i har samma hårda ljud som j, medan g framför a, o och u är ett vanligt g.',
      'c uttalas som k framför a, o och u men som ett läspljud framför e och i – i Sverige och stora delar av Spanien ungefär som engelskans th i ”think”, i Latinamerika oftast som s. z uttalas på samma sätt. r är en kort tungspetsflapp mellan vokaler, medan rr är en rullande vibration. b och v uttalas nästan likadant, och v ska inte uttalas som svenskt v.',
    ],
    rules: [
      {
        title: 'Alfabetet',
        text: 'Bokstävernas namn: a, be, ce, de, e, efe, ge, hache, i, jota, ka, ele, eme, ene, eñe, o, pe, cu, erre, ese, te, u, uve, uve doble, equis, ye, zeta.',
        examples: [['ñ', 'eñe'], ['h', 'hache'], ['j', 'jota'], ['y', 'ye']],
      },
      {
        title: 'Stumt h och hårt j',
        text: 'h uttalas aldrig. j uttalas som ett hårt, raspande h-ljud. g framför e och i har samma ljud som j.',
        examples: [['hola', 'ola'], ['jamón', 'hamón (hårt h)'], ['gente', 'hente'], ['girasol', 'hirasol']],
      },
      {
        title: 'ñ, ll och y',
        text: 'ñ är ett nasalt nj-ljud. ll uttalas som mjukt j. y kan vara vokal (y = och) eller konsonant, ungefär som svenskt j.',
        examples: [['España', 'España (nj)'], ['llave', 'jave (mjukt j)'], ['yo', 'jo'], ['mayo', 'majo']],
      },
      {
        title: 'c, z och r',
        text: 'c före e/i och z uttalas som läspljud (th i Spanien, s i Latinamerika). c annars som k. Ett r är en kort flapp, rr en rullande vibration.',
        examples: [['casa', 'kasa'], ['cine', 'thine / sine'], ['zapato', 'thapato / sapato'], ['perro', 'perro (rullande)']],
      },
    ],
    tables: [
      {
        title: 'Bokstav och ljud',
        head: ['Bokstav', 'Ljud', 'Exempel'],
        rows: [
          ['h', 'stum', 'hola → ola'],
          ['ñ', 'nj', 'mañana → manjana'],
          ['ll', 'mjukt j', 'llave → jave'],
          ['j / g + e,i', 'hårt h', 'jugar → hogar'],
          ['c + e,i / z', 'th eller s', 'cine, zapato'],
          ['v', 'nästan som b', 'vino → bino'],
        ],
        note: 'Uttalet av c och z varierar mellan regioner. Båda varianterna är korrekta.',
      },
      {
        title: 'Vokaler',
        head: ['Vokal', 'Ljud', 'Exempel'],
        rows: [
          ['a', 'öppet a', 'casa'],
          ['e', 'kort e', 'mesa'],
          ['i', 'i', 'libro'],
          ['o', 'rundat o', 'todo'],
          ['u', 'o-ljud, kort', 'luna'],
        ],
        note: 'Spanska vokaler är korta och rena. Undvik svenskans långa vokaler och diftonger.',
      },
      {
        title: 'Stavelser',
        head: ['Ord', 'Stavelser', 'Uttal'],
        rows: [
          ['escuela', 'es-cue-la', 'eskvela'],
          ['hermano', 'her-ma-no', 'ermano'],
          ['gracias', 'gra-cias', 'grathias / grasias'],
          ['niño', 'ni-ño', 'ninjo'],
        ],
        note: 'Diftonger som ue och ia räknas som en stavelse: es-cue-la.',
      },
    ],
    examples: [
      { target: 'Hola, ¿cómo estás?', sv: 'Hej, hur mår du?', why: 'h uttalas inte, och ¿ markerar frågan.', note: 'cómo har accent för att markera betoning.' },
      { target: 'Me llamo Lucía.', sv: 'Jag heter Lucía.', why: 'll uttalas som mjukt j, och í bär accent.', note: 'Namnet uttalas ”lusía”.' },
      { target: 'España está en Europa.', sv: 'Spanien ligger i Europa.', why: 'ñ uttalas nj och ñ i España bär accent? Nej – Espa-ña betonas på andra stavelsen utan accent.', note: 'Europa uttalas med diftong: eu-ro-pa.' },
      { target: 'El jefe tiene un jardín.', sv: 'Chefen har en trädgård.', why: 'j uttalas hårt i både jefe och jardín.', note: 'g framför e har samma ljud: jefe.' },
      { target: 'Cinco zapaterías.', sv: 'Fem skoaffärer.', why: 'c före i och z uttalas med läspljud.', note: 'I Latinamerika uttalas båda som s.' },
      { target: 'El perro corre rápido.', sv: 'Hunden springer snabbt.', why: 'rr är rullande och skiljer perro (hund) från pero (men).', note: 'Ett r mellan vokaler är en kort flapp.' },
      { target: 'Vivo en Valencia.', sv: 'Jag bor i Valencia.', why: 'v uttalas nästan som b.', note: 'Staden uttalas ”balensia”.' },
      { target: '¿Qué hora es?', sv: 'Hur mycket är klockan?', why: 'qu uttalas k, och u uttalas inte efter q.', note: 'qué har accent för att markera frågeord.' },
    ],
    compare: {
      title: 'c och z i Spanien och Latinamerika',
      text: 'Båda uttalen är korrekta. I norra och mellersta Spanien uttalas c framför e/i och z som ett läspljud, ungefär som engelskans th. I Latinamerika och södra Spanien uttalas de oftast som s.',
      rows: [
        ['gracias', 'grathias', 'Spanien: läspljud'],
        ['gracias', 'grasias', 'Latinamerika: s-ljud'],
        ['zapato', 'thapato', 'Spanien'],
        ['zapato', 'sapato', 'Latinamerika'],
        ['cine', 'thine', 'Spanien'],
        ['cine', 'sine', 'Latinamerika'],
      ],
    },
    why: 'Spansk stavning är nära kopplad till uttalet, och därför lönar det sig att lära sig ljuden ordentligt från början. När du vet att h är stumt, att ll är ett mjukt j och att v låter som b, kan du läsa nya ord högt utan att slå upp dem.',
    mistakes: [
      { wrong: 'Uttala h i hola som svenskt h.', right: 'Säg ”ola”.', why: 'h är alltid stumt i spanska, utom i lånord som hardware.' },
      { wrong: 'Uttala ll som två l.', right: 'Uttala ll som mjukt j.', why: 'll är ett enda ljud, inte dubbelt l.' },
      { wrong: 'Uttala v som svenskt v.', right: 'Uttala v nästan som b.', why: 'Spanska skiljer inte på b och v i uttalet.' },
      { wrong: 'Uttala g i gente som svenskt g.', right: 'Uttala som hårt h: hente.', why: 'g framför e och i får samma ljud som j.' },
    ],
    exceptions: [
      'I lånord kan h uttalas, till exempel hámster i vissa varianter.',
      'y uttalas som vokal i ordet y (och) men som konsonant i yo och mayo.',
      'W förekommer bara i lånord och uttalas oftast som b eller v.',
    ],
    vocab: [
      ['hola', 'hej'], ['gracias', 'tack'], ['mañana', 'i morgon'], ['niño', 'pojke'],
      ['llave', 'nyckel'], ['jugar', 'spela'], ['cine', 'bio'], ['zapato', 'sko'],
      ['perro', 'hund'], ['vino', 'vin'], ['queso', 'ost'], ['gente', 'folk'],
    ],
    dialogue: {
      title: 'Att presentera sig högt',
      lines: [
        ['Ana', '¡Hola! ¿Cómo te llamas?', 'Hej! Vad heter du?'],
        ['Luis', 'Me llamo Luis. ¿Y tú?', 'Jag heter Luis. Och du?'],
        ['Ana', 'Soy Ana. ¿De dónde eres?', 'Jag är Ana. Var kommer du från?'],
        ['Luis', 'Soy de España, de Valencia.', 'Jag kommer från Spanien, från Valencia.'],
        ['Ana', '¡Qué bien! Yo soy de Suecia.', 'Vad kul! Jag är från Sverige.'],
      ],
      note: 'Läs dialogen högt och var noga med ll i llamas, ñ i España och det stumma h i hola.',
    },
    practice: [
      { task: 'Läs upp alfabetet och bokstavera ditt namn.', model: 'E–l–i–n: e, ele, i, ene.' },
      { task: 'Läs tio ord ur ordlistan högt och spela in dig.', model: 'hola, gracias, mañana, niño, llave, jugar, cine, zapato, perro, vino.' },
    ],
    summary: [
      'Spanska har 27 bokstäver, och ñ är en egen bokstav.',
      'h är stumt, ll är mjukt j och ñ är nj.',
      'j och g framför e/i uttalas som ett hårt h-ljud.',
      'c framför e/i och z uttalas som läspljud i Spanien och som s i Latinamerika.',
    ],
    apply: [
      'Spela in dig när du läser dialogen och jämför med en modell.',
      'Skriv fem ord med ll och fem med ñ och läs dem högt.',
      'Förklara för en klasskamrat varför vino inte uttalas med svenskt v.',
    ],
  }),

  lesson('uttal', 'forts1', {
    slug: 'betoning',
    title: 'Betoning, accenttecken och rytm',
    description: 'Spanska betoningsregler, när accenttecken behövs och hur accenter skiljer ord med olika betydelse.',
    intro: 'Spanska har tydliga regler för vilken stavelse som betonas, och accenttecknet visar när regeln inte gäller. Om du lär dig reglerna behöver du inte gissa betoningen i nya ord – och du kan skriva accenter där de hör hemma.',
    goals: [
      'Hitta den betonade stavelsen i spanska ord med hjälp av reglerna.',
      'Förstå när ett accenttecken behövs och när det inte behövs.',
      'Skilja på ord som bara skiljer sig genom accenttecken.',
      'Uttala diftonger och hiatus korrekt i hela fraser.',
    ],
    explain: [
      'Grundregeln: om ett ord slutar på vokal, n eller s betonas näst sista stavelsen. Om det slutar på annan konsonant betonas sista stavelsen. casa betonas på ca-, porque på por- och Madrid på -drid. När betoningen inte följer regeln sätts ett accenttecken: árbol, teléfono, café.',
      'Accenttecknet har två uppgifter. Dels visar det att betoningen avviker från grundregeln, dels skiljer det ord som annars stavas lika: sí (ja) och si (om), él (han) och el (bestämd artikel), más (mer) och mas (men). Frågeord har alltid accent: qué, cómo, dónde, cuándo.',
      'Diftonger som ai, au, ei, ie, ue och ua räknas som en stavelse och betonas på vokalen a, e eller o. Hiatus uppstår när en svag vokal (i, u) bär accent eller när två starka vokaler möts: día, país, teatro. Då räknas vokalerna som två stavelser, och accenten markerar detta.',
    ],
    rules: [
      {
        title: 'Grundregeln för betoning',
        text: 'Ord som slutar på vokal, n eller s betonas på näst sista stavelsen. Ord som slutar på annan konsonant betonas på sista stavelsen.',
        examples: [['casa', 'CA-sa'], ['porque', 'POR-que'], ['Madrid', 'ma-DRID'], ['ciudad', 'ciu-DAD']],
      },
      {
        title: 'Accenttecken',
        text: 'Accent sätts när betoningen bryter mot grundregeln, och på frågeord. Accenten visar också skillnad i betydelse mellan annars identiska ord.',
        examples: [['café', 'ka-FÉ'], ['árbol', 'ÁR-bol'], ['¿Qué?', 'frågeord med accent'], ['sí / si', 'ja / om']],
      },
      {
        title: 'Diftonger och hiatus',
        text: 'Starka vokaler (a, e, o) och svaga (i, u) bildar diftong när de kombineras utan accent på den svaga vokalen. Accent på svag vokal bryter diftongen till två stavelser.',
        examples: [['bien', 'en stavelse'], ['día', 'di-a, två stavelser'], ['país', 'pa-ís'], ['teatro', 'te-a-tro']],
      },
      {
        title: 'Accent i frågor',
        text: 'Frågeord och utrop har accent: qué, cómo, dónde, cuándo, cuánto, quién. Även i indirekta frågor behålls accenten.',
        examples: [['¿Dónde vives?', 'Var bor du?'], ['No sé dónde está.', 'Jag vet inte var det är.'], ['¡Qué bonito!', 'Vad fint!']],
      },
    ],
    tables: [
      {
        title: 'Betoningens placering',
        head: ['Ordets slut', 'Betoning', 'Exempel'],
        rows: [
          ['vokal', 'näst sista', 'CA-sa'],
          ['n', 'näst sista', 'HA-blan'],
          ['s', 'näst sista', 'CA-sas'],
          ['konsonant (ej n/s)', 'sista', 'ma-DRID'],
        ],
        note: 'Undantag markeras alltid med accent: árbol, lápiz, café.',
      },
      {
        title: 'Accentens betydelse',
        head: ['Med accent', 'Utan accent'],
        rows: [
          ['sí (ja)', 'si (om)'],
          ['él (han)', 'el (artikel)'],
          ['más (mer)', 'mas (men)'],
          ['tú (du)', 'tu (din)'],
          ['qué (vad)', 'que (som)'],
        ],
        note: 'Accenten kan alltså ändra både betydelse och ordklass.',
      },
      {
        title: 'Diftong eller hiatus',
        head: ['Ord', 'Stavelser', 'Förklaring'],
        rows: [
          ['bueno', 'bue-no', 'diftong ue'],
          ['día', 'dí-a', 'accent på i bryter diftongen'],
          ['ciudad', 'ciu-dad', 'diftong iu'],
          ['país', 'pa-ís', 'accent på i'],
        ],
        note: 'Accenten på den svaga vokalen är det som skapar hiatus.',
      },
    ],
    examples: [
      { target: 'El teléfono está en la mesa.', sv: 'Telefonen ligger på bordet.', why: 'teléfono har accent på tredje stavelsen från slutet, vilket bryter grundregeln.', note: 'te-LÉ-fo-no.' },
      { target: '¿Dónde está el café?', sv: 'Var ligger caféet?', why: 'dónde är frågeord med accent, och café betonas på sista stavelsen.', note: 'esta utan accent är demonstrativt pronomen.' },
      { target: 'Sí, vivo en Suecia.', sv: 'Ja, jag bor i Sverige.', why: 'sí med accent betyder ja, si utan accent betyder om.', note: 'Accenten skiljer betydelsen.' },
      { target: 'Mi hermano es más alto que yo.', sv: 'Min bror är längre än jag.', why: 'más med accent betyder mer. mas utan accent betyder men.', note: 'que utan accent inleder jämförelsen.' },
      { target: 'Hoy es un día bonito.', sv: 'I dag är en fin dag.', why: 'día har accent på i och räknas som två stavelser.', note: 'di-a, inte en diftong.' },
      { target: 'Vivo en un país pequeño.', sv: 'Jag bor i ett litet land.', why: 'país har accent på i: pa-ís.', note: 'Accenten markerar hiatus.' },
      { target: 'No sé qué quiere.', sv: 'Jag vet inte vad han vill.', why: 'sé har accent för att skilja från se (reflexivt pronomen), och qué är frågeord.', note: 'Accent även i indirekt fråga.' },
      { target: 'El médico trabaja en el hospital.', sv: 'Läkaren arbetar på sjukhuset.', why: 'médico har accent på första stavelsen: MÉ-di-co.', note: 'Esdrújula-ord, betonade på tredje stavelsen från slutet, har alltid accent.' },
    ],
    compare: {
      title: 'esta och está',
      text: 'Samma bokstäver men olika betydelse och betoning. esta är ett demonstrativt pronomen (den här), está är verbet estar i tredje person singular (är/finns).',
      rows: [
        ['esta casa', 'det här huset', 'Demonstrativt, ingen accent'],
        ['La casa está aquí.', 'Huset ligger här.', 'Verb, accent'],
        ['este libro', 'den här boken', 'Demonstrativt'],
        ['Este es mi libro.', 'Den här är min bok.', 'Pronomen, ingen accent'],
      ],
    },
    why: 'Betoningen är en del av ordet, inte något som läggs till efteråt. När du kan reglerna kan du uttala nya ord korrekt och förstå varför accenttecknet finns. Accenterna gör också skriven spanska lättare att läsa högt, eftersom de visar precis var trycket ligger.',
    mistakes: [
      { wrong: 'Uttala teléfono med betoning på sista stavelsen.', right: 'Betona andra stavelsen: te-LÉ-fo-no.', why: 'Ord som är esdrújula har alltid accent och betonas på tredje stavelsen från slutet.' },
      { wrong: 'Skriva esta när man menar verbet är.', right: 'Skriva está med accent.', why: 'Accenten skiljer verbet estar från demonstrativet esta.' },
      { wrong: 'Uttala día som en diftong.', right: 'Uttala som två stavelser: dí-a.', why: 'Accenten på i bryter diftongen.' },
      { wrong: 'Skriva que i en fråga utan accent.', right: 'Skriva qué med accent i frågor.', why: 'Frågeord har alltid accent, även i indirekta frågor.' },
    ],
    exceptions: [
      'Adverb på -mente behåller accenten från adjektivet: rápidamente, fácilmente.',
      'Ord som slutar på -s men har accent på sista stavelsen förekommer: jamás, inglés.',
      'Vissa ord har accent enbart för att skilja betydelse, även när grundregeln skulle ge samma uttal: sólo/solo enligt äldre norm.',
    ],
    vocab: [
      ['el árbol', 'trädet'], ['el café', 'caféet'], ['el lápiz', 'pennan'], ['la música', 'musiken'],
      ['el médico', 'läkaren'], ['rápido', 'snabb'], ['fácil', 'lätt'], ['difícil', 'svår'],
      ['también', 'också'], ['aquí', 'här'], ['allí', 'där'], ['después', 'efteråt'],
    ],
    dialogue: {
      title: 'Var ligger caféet?',
      lines: [
        ['Turista', 'Perdón, ¿dónde está el café más cercano?', 'Ursäkta, var ligger det närmaste caféet?'],
        ['Local', 'Está en la calle Mayor, al lado del mercado.', 'Det ligger på Calle Mayor, bredvid marknaden.'],
        ['Turista', '¿Está lejos de aquí?', 'Är det långt härifrån?'],
        ['Local', 'No, está a cinco minutos a pie.', 'Nej, det är fem minuter till fots.'],
        ['Turista', 'Muchas gracias. ¡Qué amable!', 'Tack så mycket. Vad vänligt!'],
      ],
      note: 'Lägg märke till skillnaden mellan está (verb) och esta (demonstrativt) och att aquí och lejos bär betoning utan accent.',
    },
    practice: [
      { task: 'Markera betoningen i tio ord och kontrollera mot reglerna.', model: 'casa → CA-sa, café → ca-FÉ, teléfono → te-LÉ-fo-no.' },
      { task: 'Skriv fem par av ord som skiljs av accent och förklara betydelsen.', model: 'sí/si, él/el, más/mas, tú/tu, qué/que.' },
    ],
    summary: [
      'Ord på vokal, n eller s betonas på näst sista stavelsen; andra ord på sista.',
      'Accenttecknet markerar undantag från regeln och skiljer betydelser.',
      'Diftonger räknas som en stavelse, men accent på svag vokal skapar hiatus.',
      'Frågeord har alltid accent, även i indirekta frågor.',
    ],
    apply: [
      'Läs en kort text högt och markera alla accenttecken.',
      'Skriv tio ord med accent och förklara varför accenten finns.',
      'Spela in fem minimala par och lyssna efter skillnaden.',
    ],
  }),

  lesson('uttal', 'fordj1', {
    slug: 'flyt',
    title: 'Flyt, intonation och stavning',
    description: 'Hur spanska meningar binds samman i tal, hur intonationen skiljer frågor från påståenden och hur stavningen ändras för att behålla ljudet.',
    intro: 'På fördjupningsnivån handlar uttalet inte bara om enskilda ljud utan om rytm, sammanbindning och intonation. Spanskt tal flyter ihop mellan ord, och stavningen ändras ibland för att ljudet ska bevaras när verb böjs. Det är skillnaden mellan att låta korrekt och att låta naturlig.',
    goals: [
      'Binda samman ord i tal så att fraserna får rätt rytm.',
      'Använda intonation för att skilja frågor, påståenden och utrop.',
      'Förstå varför stavningen ändras i vissa verbformer.',
      'Känna igen regionala uttalsvariationer utan att blanda dem.',
    ],
    explain: [
      'Spanska har stavelsebaserad rytm: alla stavelser tar ungefär lika lång tid, och betonade stavelser blir något längre men inte så långa som i svenskan. I löpande tal binds ord samman: mi hermana uttalas nästan som ”mjer-mana”, och los amigos får ett enda s-ljud. Fenomenet kallas sinalefa och är en del av naturligt spanskt tal.',
      'Intonationen bär betydelse. Påståenden har fallande melodi i slutet. Ja/nej-frågor stiger i slutet: ¿Hablas español? Frågor med frågeord har ofta fallande melodi efter frågeordet. Utrop med ¡ ! har starkare betoning och ofta stigande-fallande melodi. Skriven spanska markerar detta med ¿ ? och ¡ !, och dessa tecken är obligatoriska.',
      'Stavningen ändras för att ljudet ska bevaras. Verb som slutar på -car byter c mot qu framför e: buscar → busqué. Verb på -gar byter g mot gu: llegar → llegué. Verb på -zar byter z mot c: empezar → empecé. På samma sätt behåller g sitt hårda ljud framför e och i genom gu, som i guitarra. Regionala skillnader som seseo och voseo påverkar uttalet men inte den skrivna normen i skolan.',
    ],
    rules: [
      {
        title: 'Sammanbindning i tal',
        text: 'När ett ord slutar på vokal och nästa börjar på vokal dras de samman till en stavelse. Samma sak gäller ofta slutkonsonant och nästa vokal. Detta är normalt och inte slarv.',
        examples: [['mi hermana', 'mjer-mana'], ['los amigos', 'lo-sa-mi-gos'], ['¿Dónde estás?', 'don-dees-tás']],
      },
      {
        title: 'Intonation',
        text: 'Påstående: fallande slut. Ja/nej-fråga: stigande slut. Fråga med frågeord: fallande efter frågeordet. Utrop: starkare tryck och markerat slut.',
        examples: [['Hablas español.', 'påstående'], ['¿Hablas español?', 'ja/nej-fråga'], ['¿Dónde vives?', 'fråga med frågeord']],
      },
      {
        title: 'Stavningsändringar',
        text: 'För att behålla ljudet ändras stavningen i vissa former: c → qu, g → gu, z → c framför e. Det gäller främst indefinido och subjuntivo.',
        examples: [['buscar → busqué', 'jag sökte'], ['llegar → llegué', 'jag kom'], ['empezar → empecé', 'jag började'], ['guitarra', 'gitarr (hårt g, som i ”gata”)']],
      },
      {
        title: 'Regional variation',
        text: 'Seseo innebär att c och z uttalas som s. Voseo innebär att vos används i stället för tú i vissa länder. Välj en variant och håll dig till den.',
        examples: [['gracias', 'seseo: grasias'], ['tú / vos', 'du, regionalt'], ['vosotros / ustedes', 'ni, Spanien / Latinamerika']],
      },
    ],
    tables: [
      {
        title: 'Stavningsändringar',
        head: ['Verb', 'Form', 'Varför'],
        rows: [
          ['buscar', 'busqué', 'c → qu framför e'],
          ['llegar', 'llegué', 'g → gu framför e'],
          ['empezar', 'empecé', 'z → c framför e'],
          ['seguir', 'siguió', 'gu behåller hårt g'],
          ['coger', 'cojo', 'g → j framför o'],
        ],
        note: 'Ändringarna ser inkonsekventa ut men följer en enda princip: ljudet ska vara detsamma.',
      },
      {
        title: 'Intonationsmönster',
        head: ['Typ', 'Melodi', 'Exempel'],
        rows: [
          ['Påstående', 'fallande slut', 'Vivo en Suecia.'],
          ['Ja/nej-fråga', 'stigande slut', '¿Vives en Suecia?'],
          ['Frågeord', 'fallande efter frågeord', '¿Dónde vives?'],
          ['Utrop', 'starkt tryck', '¡Qué bien!'],
        ],
        note: 'Skrift markerar intonationen med ¿ ? och ¡ !.',
      },
      {
        title: 'Regionala varianter',
        head: ['Företeelse', 'Betydelse', 'Vanligt i'],
        rows: [
          ['seseo', 'c/z uttalas som s', 'Latinamerika, södra Spanien'],
          ['distinción', 'c/z uttalas som läspljud', 'norra och mellersta Spanien'],
          ['voseo', 'vos i stället för tú', 'Argentina, Uruguay m.fl.'],
          ['ustedes', 'ni, även informellt', 'Latinamerika'],
        ],
        note: 'Skolspanska accepterar båda uttalen. Välj en och var konsekvent.',
      },
    ],
    examples: [
      { target: 'Mi hermana estudia en la universidad.', sv: 'Min syster studerar på universitetet.', why: 'mi hermana binds samman i tal, och universidad får betoning på sista stavelsen.', note: 'Lyssna efter sinalefa i naturligt tal.' },
      { target: '¿Estás en casa o en el trabajo?', sv: 'Är du hemma eller på jobbet?', why: 'Två frågor i en, med stigande melodi före o och fallande i slutet.', note: 'o betyder eller.' },
      { target: 'Busqué el libro por toda la casa.', sv: 'Jag letade efter boken i hela huset.', why: 'busqué har qu för att behålla k-ljudet framför e.', note: 'Indefinido av buscar.' },
      { target: 'Llegué tarde porque había mucho tráfico.', sv: 'Jag kom sent eftersom det var mycket trafik.', why: 'llegué har gu för att behålla hårt g.', note: 'había är imperfecto av haber.' },
      { target: 'Empecé a estudiar español el año pasado.', sv: 'Jag började studera spanska förra året.', why: 'empecé har c för att behålla s-ljudet framför e.', note: 'empezar → empecé.' },
      { target: '¡Qué interesante!', sv: 'Vad intressant!', why: 'Utrop med ¡ ! och fallande-stigande melodi.', note: 'qué har accent som utropsord.' },
      { target: 'Los amigos de mi hermano viven aquí.', sv: 'Min brors vänner bor här.', why: 'los amigos binds samman, och aquí betonas på sista stavelsen.', note: 'aquí har accent eftersom betoningen bryter regeln.' },
      { target: 'No sé si viene o no.', sv: 'Jag vet inte om han kommer eller inte.', why: 'si utan accent betyder om, och intonationen är neutral.', note: 'sé har accent för att skilja från se.' },
    ],
    compare: {
      title: 'Vosotros eller ustedes?',
      text: 'Båda betyder ni. vosotros används i informellt tal i Spanien, ustedes i Latinamerika och i formellt tal i Spanien. Välj efter vilken variant du lär dig och håll dig konsekvent.',
      rows: [
        ['¿Vosotros vivís aquí?', 'Bor ni här?', 'Informellt, Spanien'],
        ['¿Ustedes viven aquí?', 'Bor ni här?', 'Latinamerika och formellt'],
        ['Vosotros habláis.', 'Ni talar.', 'Endast Spanien'],
        ['Ustedes hablan.', 'Ni talar.', 'Allmänt i Latinamerika'],
      ],
    },
    why: 'Flyt uppstår när ljud, betoning och intonation samverkar. Spanskan har jämn rytm och tydliga intonationsmönster, och stavningen hjälper dig genom att bevara ljuden i böjningen. När du tränar hela fraser i stället för enskilda ord blir talet både begripligt och naturligt.',
    mistakes: [
      { wrong: 'Skriva busqué som buscé.', right: 'Skriva busqué.', why: 'c framför e skulle ge läspljud. qu behåller k-ljudet.' },
      { wrong: 'Uttala guitarra med svenskt g.', right: 'Uttala med hårt g: gitarra.', why: 'gu framför a behåller hårt g.' },
      { wrong: 'Skriva frågor utan ¿ i början.', right: 'Skriva ¿ … ? runt hela frågan.', why: 'Spansk skrift markerar frågans början, inte bara slutet.' },
      { wrong: 'Blanda seseo och distinción i samma text.', right: 'Välj en variant och var konsekvent.', why: 'Blandningen låter inkonsekvent, även om båda varianterna är korrekta var för sig.' },
    ],
    exceptions: [
      'Vissa verb har både regelbunden och oregelbunden stavning beroende på variant: vos sos i stället för tú eres.',
      'I lånord behåller spanskan ofta originalets stavning och uttal, till exempel pizza och jazz.',
      'Accenten kan flyttas när ändelser läggs till: joven → jóvenes.',
    ],
    vocab: [
      ['la universidad', 'universitetet'], ['el tráfico', 'trafiken'], ['el año pasado', 'förra året'],
      ['temprano', 'tidigt'], ['tarde', 'sent'], ['el acento', 'accenten'],
      ['la entonación', 'intonationen'], ['el ritmo', 'rytmen'], ['la sílaba', 'stavelsen'],
      ['la pronunciación', 'uttalet'], ['el dialecto', 'dialekten'], ['la región', 'regionen'],
    ],
    dialogue: {
      title: 'Ett samtal om uttal',
      lines: [
        ['Eva', '¿Por qué dices ”grasias” i stället för ”grathias”?', 'Varför säger du ”grasias” i stället för ”grathias”?'],
        ['Diego', 'Porque soy de Argentina. Allí usamos el seseo.', 'Eftersom jag är från Argentina. Där använder vi seseo.'],
        ['Eva', '¿Y se entiende igual?', 'Och förstår man det ändå?'],
        ['Diego', 'Sí, claro. El acento cambia, pero la lengua es la misma.', 'Ja, visst. Accenten ändras, men språket är detsamma.'],
        ['Eva', 'Entonces voy a practicar la entonación de las preguntas.', 'Då ska jag träna intonationen i frågor.'],
      ],
      note: 'Lägg märke till hur Diego förklarar en regional variant utan att säga att den andra är fel.',
    },
    practice: [
      { task: 'Läs en dialog högt och markera var orden binds samman.', model: 'mi hermana → mjer-mana; los amigos → lo-sa-mi-gos.' },
      { task: 'Skriv fem verbformer med stavningsändring och förklara varför.', model: 'busqué (c→qu), llegué (g→gu), empecé (z→c).' },
    ],
    summary: [
      'Spanskt tal binds samman mellan ord och har jämn rytm.',
      'Intonationen skiljer påståenden, frågor och utrop, och ¿ ! är obligatoriska.',
      'Stavningen ändras för att bevara ljudet: c→qu, g→gu, z→c.',
      'Regionala varianter som seseo är korrekta men bör inte blandas.',
    ],
    apply: [
      'Spela in en kort presentation och lyssna efter sinalefa.',
      'Läs samma mening som påstående, fråga och utrop och jämför melodin.',
      'Skriv en kort text och markera alla stavningsändringar i verbformerna.',
    ],
  }),
];
