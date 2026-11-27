// Spanska – ordförråd, tre progressionssteg.
// Orden lärs i fraser och sammanhang, med tabeller över ord Familjer,
// synonymer och vanliga falska vänner.

import { lesson } from './helpers.mjs';

export const spanskaOrdforrad = [
  lesson('ordforrad', 'nyb1', {
    slug: 'vardag',
    title: 'Vardagens ord: familj, skola, siffror och tid',
    description: 'De ord du behöver varje dag: familj, skola, siffror, färger, veckodagar, mat och klockan – inlärda i hela fraser.',
    intro: 'Ett enskilt ord räcker sällan för att kommunicera. Därför lär du här orden tillsammans med fraser: inte bara madre utan mi madre, inte bara siete utan son las siete. När orden sitter i fraser blir de lättare att komma ihåg och lättare att använda i tal.',
    goals: [
      'Presentera din familj med rätt possessiva ord.',
      'Använda siffror, veckodagar och klockan i vardagliga meningar.',
      'Beställa enkelt på café och prata om mat.',
      'Känna igen de vanligaste falska vännerna.',
    ],
    explain: [
      'Familjeord lärs bäst parvis: padre och madre, hermano och hermana. Lägg märke till att plural kan ändra betydelse: los padres betyder föräldrar, inte fäder. Possessiva ord står före substantivet och ändras efter det: mi hermano, mis hermanos, nuestra casa.',
      'Siffror används i tre sammanhang: räkneord (uno, dos, tres), ålder (tengo doce años) och klockan (son las tres, a las ocho). Klockan har egna regler: son las för timmar från två och uppåt, es la för klockan ett. Veckodagarna skrivs med liten bokstav och veckan börjar ofta på måndag: lunes, martes, miércoles.',
      'Mat och dryck förekommer i nästan varje vardagssituation. Lär fraser som un café, por favor, la cuenta och ¿Cuánto cuesta? hellre än lösa ord. På samma sätt lär du skolorden i meningar: voy a la escuela, tengo clase de español, mi asignatura favorita es historia.',
    ],
    rules: [
      {
        title: 'Familj och possessiva ord',
        text: 'mi/mis (min/mina), tu/tus (din/dina), su/sus (hans/hennes/er), nuestro/nuestra (vår). De står före substantivet och kongruerar med det som ägs, inte med ägaren.',
        examples: [['mi hermano', 'min bror'], ['mis padres', 'mina föräldrar'], ['nuestra escuela', 'vår skola'], ['su casa', 'hans/hennes hus']],
      },
      {
        title: 'Siffror och ålder',
        text: '1–10: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. 11–15: once, doce, trece, catorce, quince. 16–19 bildas med dieci + siffra: dieciséis, diecisiete. Ålder uttrycks med tener + años.',
        examples: [['Tengo trece años.', 'Jag är tretton år.'], ['Somos veinte alumnos.', 'Vi är tjugo elever.'], ['Mi hermana tiene ocho años.', 'Min syster är åtta år.']],
      },
      {
        title: 'Klockan',
        text: 'Fråga: ¿Qué hora es? Svar: Es la una (klockan ett), Son las dos (klockan två). Minuten läggs till med y: Son las tres y cuarto. Halv uttrycks med mindre: Son las cuatro menos media (halv fyra).',
        examples: [['Son las ocho.', 'Klockan är åtta.'], ['Es la una y media.', 'Klockan är halv två.'], ['La clase empieza a las nueve.', 'Lektionen börjar klockan nio.']],
      },
      {
        title: 'Mat och caféfraser',
        text: 'Lär fraser, inte bara ord: un café con leche, un bocadillo, la cuenta, por favor. ¿Qué desea? betyder Vad önskar du? och Para mí … används när man beställer åt sig.',
        examples: [['Un café, por favor.', 'En kaffe, tack.'], ['La cuenta, por favor.', 'Notan, tack.'], ['¿Cuánto cuesta?', 'Hur mycket kostar det?']],
      },
    ],
    tables: [
      {
        title: 'Familjen',
        head: ['Spanska', 'Svenska', 'Plural'],
        rows: [
          ['la madre', 'mamma', 'las madres'],
          ['el padre', 'pappa', 'los padres (föräldrar)'],
          ['el hermano', 'bror', 'los hermanos'],
          ['la hermana', 'syster', 'las hermanas'],
          ['el abuelo', 'farfar/morfar', 'los abuelos'],
          ['la prima', 'kusin (flicka)', 'las primas'],
        ],
        note: 'Los hermanos kan betyda både bröderna och syskonen. Sammanhanget avgör.',
      },
      {
        title: 'Veckodagar och månader',
        head: ['Spanska', 'Svenska'],
        rows: [
          ['lunes', 'måndag'], ['martes', 'tisdag'], ['miércoles', 'onsdag'],
          ['jueves', 'torsdag'], ['viernes', 'fredag'], ['sábado', 'lördag'], ['domingo', 'söndag'],
        ],
        note: 'Veckodagarna skrivs med liten bokstav. Månaderna heter enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.',
      },
      {
        title: 'Siffror',
        head: ['Tal', 'Spanska', 'Tal', 'Spanska'],
        rows: [
          ['1', 'uno', '11', 'once'],
          ['3', 'tres', '13', 'trece'],
          ['5', 'cinco', '15', 'quince'],
          ['7', 'siete', '16', 'dieciséis'],
          ['9', 'nueve', '20', 'veinte'],
        ],
        note: 'Framför maskulina substantiv blir uno till un: un libro. Framför feminina blir det una: una casa.',
      },
    ],
    examples: [
      { target: 'Mi familia es pequeña.', sv: 'Min familj är liten.', why: 'mi kongruerar med familia, som är femininum singular.', note: 'familia är femininum trots -a? Ja, och det är regelbundet.' },
      { target: 'Tengo dos hermanos y una hermana.', sv: 'Jag har två bröder och en syster.', why: 'dos är oförändrat, una kongruerar med hermana.', note: 'Siffran ett ändras efter genus: un/una.' },
      { target: 'Voy a la escuela a las ocho.', sv: 'Jag går till skolan klockan åtta.', why: 'a las + timme anger klockslag för en händelse.', note: 'ir a + plats: voy a la escuela.' },
      { target: 'Mi asignatura favorita es historia.', sv: 'Mitt favoritämne är historia.', why: 'asignatura är femininum, därför favorita.', note: 'Ämnen skrivs med liten bokstav.' },
      { target: '¿Qué hora es? Son las tres y cuarto.', sv: 'Hur mycket är klockan? Den är kvart över tre.', why: 'Son las används för timmar från två och uppåt.', note: 'y cuarto = kvart över.' },
      { target: 'Desayuno pan con queso.', sv: 'Jag äter frukost med bröd och ost.', why: 'con uttrycker ”med” om tillbehör.', note: 'desayunar är verbet ”äta frukost”.' },
      { target: 'El sábado voy al cine con mis amigos.', sv: 'På lördag går jag på bio med mina vänner.', why: 'al = a + el, sammandragen form framför maskulinum.', note: 'Dagar tar bestämd artikel när man menar en bestämd dag.' },
      { target: 'Me gustan los colores azul y verde.', sv: 'Jag tycker om färgerna blå och grön.', why: 'gustan i plural eftersom subjektet är los colores.', note: 'Färger är också adjektiv och kongruerar: una casa blanca.' },
    ],
    compare: {
      title: 'muy eller mucho?',
      text: 'Båda motsvarar ”mycket”, men muy beskriver ett adjektiv eller adverb, medan mucho beskriver ett verb eller ett substantiv.',
      rows: [
        ['Es muy grande.', 'Den är mycket stor.', 'muy + adjektiv'],
        ['Estudio mucho.', 'Jag studerar mycket.', 'mucho + verb'],
        ['Tengo mucha tarea.', 'Jag har mycket läxa.', 'mucho + substantiv, kongruerar'],
        ['Corre muy rápido.', 'Han springer mycket snabbt.', 'muy + adverb'],
      ],
    },
    why: 'Ord blir användbara först när de sitter i en fras. Familien, siffrorna och klockan återkommer i nästan varje samtal, och därför är det värt att lära dem ordentligt. När du kan fraserna kan du byta ut enstaka ord och säga nya saker utan att börja om från början.',
    mistakes: [
      { wrong: 'Estoy embarazado.', right: 'Estoy avergonzado.', why: 'embarazada betyder gravid, inte generad. avergonzado betyder generad.' },
      { wrong: 'Son las una.', right: 'Es la una.', why: 'Klockan ett är singular: es la una. Från två och uppåt används son las.' },
      { wrong: 'Tengo trece años años.', right: 'Tengo trece años.', why: ' años räcker; años betyder år och upprepas inte.' },
      { wrong: 'Mi padres son simpáticos.', right: 'Mis padres son simpáticos.', why: 'Possessivet kongruerar i plural med padres: mis.' },
    ],
    exceptions: [
      'los padres betyder föräldrar, inte bara fäder. Sammanhanget avgör.',
      'el agua är femininum men tar el i singular på grund av det betonade a-ljudet: el agua fría.',
      'Veckodagarna är maskulina: el lunes, los martes. De skrivs med liten bokstav.',
    ],
    vocab: [
      ['la familia', 'familjen'], ['la madre', 'mamman'], ['el padre', 'pappan'],
      ['el hermano', 'brodern'], ['la hermana', 'systern'], ['los abuelos', 'mor- och farföräldrar'],
      ['la escuela', 'skolan'], ['la clase', 'lektionen'], ['el libro', 'boken'],
      ['el desayuno', 'frukosten'], ['el agua', 'vattnet'], ['la cuenta', 'notan'],
      ['hoy', 'i dag'], ['mañana', 'i morgon'],
    ],
    dialogue: {
      title: 'På caféet före skolan',
      lines: [
        ['Camarero', 'Buenos días. ¿Qué desea?', 'God morgon. Vad önskar du?'],
        ['Elena', 'Un café con leche y un bocadillo, por favor.', 'En kaffe med mjölk och en smörgås, tack.'],
        ['Camarero', '¿Algo más?', 'Något mer?'],
        ['Elena', 'No, gracias. ¿Cuánto cuesta?', 'Nej, tack. Hur mycket kostar det?'],
        ['Camarero', 'Son tres euros con cincuenta.', 'Det blir tre euro och femtio.'],
        ['Elena', 'Aquí tiene. ¡Hasta luego!', 'Varsågod. Hej då!'],
      ],
      note: '¿Qué desea? och ¿Algo más? är standardfraser i spanska caféer. Aquí tiene används när man räcker fram pengar.',
    },
    practice: [
      { task: 'Presentera din familj i fyra meningar.', model: 'Mi familia es pequeña. Tengo un hermano y una hermana. Mis padres se llaman Ana y Luis.' },
      { task: 'Berätta vad du gör en vanlig skoldag med klockslag.', model: 'Me levanto a las siete. Voy a la escuela a las ocho y como a las doce.' },
    ],
    summary: [
      'Familjeord lärs parvis och possessivet kongruerar med det som ägs.',
      'Siffran ett ändras efter genus: un libro, una casa.',
      'Klockan: es la una men son las dos och uppåt.',
      'Lär mat- och skolord i hela fraser, inte som lösa listor.',
    ],
    apply: [
      'Skriv en veckoplanering med fem aktiviteter och klockslag.',
      'Beskriv din familj med minst sex familjeord.',
      'Skriv en cafébeställning på fyra repliker och öva den högt.',
    ],
  }),

  lesson('ordforrad', 'forts1', {
    slug: 'teman',
    title: 'Teman för vardagen: resor, restaurang, hälsa och shopping',
    description: 'Ord och fraser för att resa, beställa mat, beskriva hur du mår och handla – med kollokationer och artiga former.',
    intro: 'På den här nivån räcker det inte att kunna enstaka ord. Du behöver fraser som fungerar i situationen: hur man köper en biljett, beställer en måltid, förklarar var det gör ont och frågar efter en annan storlek. Lektionen samlar fyra vardagsteman som återkommer i rese- och servicesituationer.',
    goals: [
      'Köpa biljetter och fråga om avgångar och plattformar.',
      'Beställa mat och lösa betalning på restaurang.',
      'Beskriva symtom med doler och kroppsdelar.',
      'Handla kläder och fråga efter storlek och pris.',
    ],
    explain: [
      'Reseord lärs i par: ida och vuelta, salida och llegada, andén (plattform) och vagón (vagn). Frågan ¿A qué hora sale el tren? är mer användbar än att kunna ordet salir löst, eftersom den ger dig hela mönstret för avgångar. På samma sätt lär du ¿Dónde está el andén? som en fast fras.',
      'På restaurang används pedir (beställa) och preguntar (fråga). Man pide la comida och pregunta por el baño. Artighetsformerna är viktiga: quisiera (jag skulle vilja), me gustaría (jag skulle gärna vilja) och para mí (för mig). Notan heter la cuenta, och man ber om den med La cuenta, por favor.',
      'Hälsa uttrycks med doler, som fungerar som gustar: me duele la cabeza (jag har ont i huvudet), me duelen los pies (jag har ont i fötterna). Verbet kongruerar med kroppsdelen, inte med personen. I affären behöver du fraser som ¿Tiene una talla más grande?, ¿Puedo probármelo? och ¿Cuánto cuesta?',
    ],
    rules: [
      {
        title: 'Resor och transport',
        text: 'Fråga efter biljett, avgång och plattform med fasta fraser. ir en + transportmedel: en tren, en autobús, en avión. a pie betyder till fots.',
        examples: [['Quiero un billete de ida y vuelta.', 'Jag vill ha en tur- och returbiljett.'], ['¿A qué hora sale el tren?', 'När går tåget?'], ['El tren sale del andén tres.', 'Tåget avgår från plattform tre.']],
      },
      {
        title: 'Restaurang och beställning',
        text: 'pedir = beställa, preguntar = fråga. Artiga former: quisiera, me gustaría. Notan: la cuenta. Betala: pagar con tarjeta eller en efectivo.',
        examples: [['Quisiera una sopa, por favor.', 'Jag skulle vilja ha en soppa, tack.'], ['Para mí, pollo con arroz.', 'För mig, kyckling med ris.'], ['La cuenta, por favor.', 'Notan, tack.']],
      },
      {
        title: 'Hälsa och symtom',
        text: 'doler kongruerar med kroppsdelen: me duele la cabeza, me duelen los ojos. Fråga: ¿Qué te pasa? Svar: Me siento mal, Tengo fiebre, Me duele aquí.',
        examples: [['Me duele la garganta.', 'Jag har ont i halsen.'], ['Me duelen los pies.', 'Jag har ont i fötterna.'], ['Tengo fiebre desde ayer.', 'Jag har haft feber sedan i går.']],
      },
      {
        title: 'Shopping och kläder',
        text: 'talla = storlek (kläder), número = storlek (skor). probarse = prova. Demostrativ: este/esta (den här), ese/esa (den där).',
        examples: [['¿Tiene una talla más grande?', 'Har ni en större storlek?'], ['¿Puedo probármelo?', 'Får jag prova den?'], ['Me lo llevo.', 'Jag tar den.']],
      },
    ],
    tables: [
      {
        title: 'Transport och resa',
        head: ['Spanska', 'Svenska', 'Fras'],
        rows: [
          ['el billete', 'biljetten', 'un billete de ida'],
          ['el tren', 'tåget', 'ir en tren'],
          ['el andén', 'plattformen', '¿Dónde está el andén?'],
          ['la salida', 'avgången', 'la salida a las ocho'],
          ['la llegada', 'ankomsten', 'la llegada es a las diez'],
          ['el equipaje', 'bagaget', 'perder el equipaje'],
        ],
        note: 'ida y vuelta = tur och retur. solo ida = enkelbiljett.',
      },
      {
        title: 'Restaurangfraser',
        head: ['Spanska', 'Svenska'],
        rows: [
          ['Una mesa para dos, por favor.', 'Ett bord för två, tack.'],
          ['¿Qué me recomienda?', 'Vad rekommenderar ni?'],
          ['Quisiera …', 'Jag skulle vilja ha …'],
          ['Soy alérgico/a a …', 'Jag är allergisk mot …'],
          ['La cuenta, por favor.', 'Notan, tack.'],
        ],
        note: 'Quisiera är artigare än quiero och passar i servicesituationer.',
      },
      {
        title: 'Kroppen och doler',
        head: ['Kroppsdel', 'Fras', 'Svenska'],
        rows: [
          ['la cabeza', 'Me duele la cabeza.', 'Jag har ont i huvudet.'],
          ['la garganta', 'Me duele la garganta.', 'Jag har ont i halsen.'],
          ['el estómago', 'Me duele el estómago.', 'Jag har ont i magen.'],
          ['los pies', 'Me duelen los pies.', 'Jag har ont i fötterna.'],
        ],
        note: 'duele i singular, duelen i plural. Personen står som indirekt objekt: me, te, le.',
      },
    ],
    examples: [
      { target: 'Quiero un billete de ida y vuelta a Valencia.', sv: 'Jag vill ha en tur- och returbiljett till Valencia.', why: 'de ida y vuelta är fast fras för tur och retur.', note: 'a + stad anger destination.' },
      { target: '¿A qué hora sale el próximo tren?', sv: 'När går nästa tåg?', why: 'salir används om avgångar; próximo betyder nästa.', note: '¿A qué hora …? är standardfrågan om tid.' },
      { target: 'Quisiera una mesa para dos, por favor.', sv: 'Jag skulle vilja ha ett bord för två, tack.', why: 'Quisiera är en artig önskan, vanlig på restaurang.', note: 'para dos = för två personer.' },
      { target: 'Para mí, la sopa y un vaso de agua.', sv: 'För mig, soppan och ett glas vatten.', why: 'Para mí inleder den egna beställningen i ett sällskap.', note: 'un vaso de agua: glas med vatten.' },
      { target: 'Me duele la cabeza desde esta mañana.', sv: 'Jag har ont i huvudet sedan i morse.', why: 'doler kongruerar med la cabeza, alltså singular: duele.', note: 'desde + tidpunkt = sedan.' },
      { target: 'Me duelen los ojos cuando leo.', sv: 'Jag har ont i ögonen när jag läser.', why: 'los ojos är plural, därför duelen.', note: 'Samma mönster som gustar.' },
      { target: '¿Tiene esta chaqueta en una talla más grande?', sv: 'Har ni den här jackan i en större storlek?', why: 'talla används om klädstorlek, número om skostorlek.', note: 'esta kongruerar med chaqueta.' },
      { target: 'Me lo llevo. ¿Puedo pagar con tarjeta?', sv: 'Jag tar den. Kan jag betala med kort?', why: 'me lo llevo = jag tar den (med mig). pagar con tarjeta = betala med kort.', note: 'lo ersätter det köpta föremålet.' },
    ],
    compare: {
      title: 'pedir eller preguntar?',
      text: 'Båda kan översättas med ”fråga” eller ”be om”, men de används olika. pedir handlar om att beställa eller begära något; preguntar handlar om att ställa en fråga.',
      rows: [
        ['Pido la cuenta.', 'Jag ber om notan.', 'Begära en tjänst → pedir'],
        ['Pregunto por el baño.', 'Jag frågar efter toaletten.', 'Ställa fråga → preguntar'],
        ['Pido una pizza.', 'Jag beställer en pizza.', 'Beställa → pedir'],
        ['Pregunto cuánto cuesta.', 'Jag frågar hur mycket det kostar.', 'Fråga om information → preguntar'],
        ['Te pido un favor.', 'Jag ber dig om en tjänst.', 'Begäran → pedir'],
      ],
    },
    why: 'I servicesituationer är det inte orden i sig som avgör om du blir förstådd, utan om du använder rätt fras. Fasta fraser som Quisiera …, Me duele … och ¿Tiene …? fungerar som byggklossar och gör att du kan hantera situationen även när ordförrådet inte räcker till.',
    mistakes: [
      { wrong: 'Me duele los pies.', right: 'Me duelen los pies.', why: 'doler kongruerar med kroppsdelen. los pies är plural, därför duelen.' },
      { wrong: 'Voy a pie a la estación en tren.', right: 'Voy a la estación en tren.', why: 'a pie och en tren är två olika färdsätt och kan inte kombineras i samma mening.' },
      { wrong: 'Quiero la cuenta, por favor.', right: 'Quisiera la cuenta, por favor.', why: 'Quisiera är artigare än quiero och passar bättre i servicesituationer.' },
      { wrong: 'Pregunto la cuenta.', right: 'Pido la cuenta.', why: 'Att be om notan är en begäran, inte en fråga. Därför pedir.' },
    ],
    exceptions: [
      'doler följer samma mönster som gustar: personen är indirekt objekt, kroppsdelen är subjekt.',
      'probarse är reflexivt när man provar kläder på sig: me lo pruebo. Utan kläder betyder probar att smaka eller testa.',
      'En del länder använder la talla, andra el talle. Båda förekommer, men talla är vanligast i Spanien.',
    ],
    vocab: [
      ['el billete', 'biljetten'], ['el andén', 'plattformen'], ['la salida', 'avgången'],
      ['el equipaje', 'bagaget'], ['la cuenta', 'notan'], ['el camarero', 'servitören'],
      ['la talla', 'storleken'], ['probarse', 'prova på sig'], ['la farmacia', 'apoteket'],
      ['la receta', 'receptet'], ['el dolor', 'smärtan'], ['la tienda', 'affären'],
    ],
    dialogue: {
      title: 'På restaurang',
      lines: [
        ['Camarero', 'Buenas tardes. ¿Tienen reserva?', 'God eftermiddag. Har ni bokat?'],
        ['Lucía', 'No, una mesa para dos, por favor.', 'Nej, ett bord för två, tack.'],
        ['Camarero', 'Claro. ¿Qué desean?', 'Visst. Vad önskar ni?'],
        ['Lucía', 'Para mí, la sopa y el pollo. Y un vaso de agua.', 'För mig, soppan och kycklingen. Och ett glas vatten.'],
        ['Camarero', '¿Algo más?', 'Något mer?'],
        ['Lucía', 'No, gracias. Después, la cuenta.', 'Nej, tack. Efteråt vill vi ha notan.'],
      ],
      note: '¿Tienen reserva? betyder Har ni bokat? och desean är artig form av ”önskar”.',
    },
    practice: [
      { task: 'Köp en tur- och returbiljett och fråga efter avgångstiden.', model: 'Quisiera un billete de ida y vuelta a Málaga. ¿A qué hora sale el tren?' },
      { task: 'Förklara för en läkare var det gör ont och hur länge.', model: 'Me duele la garganta desde ayer y me duelen los ojos.' },
    ],
    summary: [
      'Resefraser lärs som hela fraser: billete de ida y vuelta, ¿A qué hora sale …?',
      'pedir = beställa eller begära, preguntar = ställa fråga.',
      'doler kongruerar med kroppsdelen: me duele la cabeza, me duelen los pies.',
      'I affären: talla för kläder, número för skor, probarse för att prova.',
    ],
    apply: [
      'Skriv en restaurangdialog på sex repliker med beställning och notan.',
      'Skriv ett kort meddelande där du bokar ett hotellrum för två nätter.',
      'Beskriv tre symtom och vad du skulle säga på apoteket.',
    ],
  }),

  lesson('ordforrad', 'fordj1', {
    slug: 'nyanser',
    title: 'Nyanserat ordförråd: samhälle, medier och språkliga nyanser',
    description: 'Ord för samhälle, medier, miljö och arbete – plus synonymer, motsatser, kollokationer och idiom som gör språket precist.',
    intro: 'På fördjupningsnivån handlar ordförrådet om precision. Du ska kunna skilja mellan närliggande ord, välja rätt kollokation och använda idiom utan att de känns påklistrade. Lektionen bygger vidare på vardagsorden och ger dig ett språk för samhällsfrågor, medier och argumentation.',
    goals: [
      'Använda centrala ord för samhälle, medier, miljö och arbetsliv.',
      'Skilja mellan synonymer med olika stilnivå.',
      'Använda typiska kollokationer i stället för ordagranna översättningar.',
      'Förstå och använda vanliga spanska idiom.',
    ],
    explain: [
      'Samhällsord byggs ofta med suffix. -ción bildar substantiv av verb: información, decisión, contaminación. -dad bildar egenskaper: igualdad, responsabilidad. -ismo betyder rörelse eller system: capitalismo, turismo. När du känner igen suffixen kan du förstå nya ord i texter utan att slå upp dem.',
      'Synonymer är sällan helt utbytbara. Decir och afirmar betyder båda ”säga”, men affirmar är formellt och används i nyhetstexter. Problema och dificultad är närliggande, men dificultad betyder svårighet snarare än problem. Gran part betyder stor del, medan la mayoría betyder majoriteten – välj efter vad du faktiskt menar.',
      'Kollokationer är ord som brukar stå tillsammans. På svenska ”fattar” man ett beslut; på spanska tomar una decisión, inte hacer una decisión. Man hace una pregunta, inte preguntar una pregunta. Idiom som estar en las nubes (vara i molnen, dagdrömma) och meter la pata (göra bort sig) gör språket levande, men bara när de passar i sammanhanget.',
    ],
    rules: [
      {
        title: 'Ordets byggstenar',
        text: 'Suffix hjälper dig förstå nya ord: -ción (handling), -dad (egenskap), -ismo (rörelse/system), -ista (person). Prefix som in- och des- nekar ofta: posible → imposible, hacer → deshacer.',
        examples: [['la información', 'informationen'], ['la responsabilidad', 'ansvaret'], ['el periodista', 'journalisten'], ['imposible', 'omöjlig']],
      },
      {
        title: 'Synonymer med olika stil',
        text: 'Välj ord efter situation. decir är neutralt, afirmar formellt. importante fungerar i de flesta sammanhang, mientras crucial är starkare och mer skriftspråkligt.',
        examples: [['El presidente afirmó que …', 'Presidenten hävdade att …'], ['Es un problema grave.', 'Det är ett allvarligt problem.'], ['Es una cuestión crucial.', 'Det är en avgörande fråga.']],
      },
      {
        title: 'Kollokationer',
        text: 'Vissa verb hör ihop med vissa substantiv: tomar una decisión, hacer una pregunta, cometer un error, prestar atención, tener en cuenta. Lär dem som enheter.',
        examples: [['tomar una decisión', 'fatta ett beslut'], ['hacer una pregunta', 'ställa en fråga'], ['cometer un error', 'göra ett misstag'], ['prestar atención', 'ägna uppmärksamhet']],
      },
      {
        title: 'Idiom och fasta uttryck',
        text: 'Idiom kan inte översättas ordagrant. Lär dem med en situation och en svensk motsvarighet. Använd dem sparsamt i formellt språk.',
        examples: [['Estar en las nubes', 'Vara i molnen / dagdrömma'], ['Meter la pata', 'Göra bort sig'], ['Echar una mano', 'Ge en hjälpande hand']],
      },
    ],
    tables: [
      {
        title: 'Samhälle och medier',
        head: ['Spanska', 'Svenska', 'Exempel'],
        rows: [
          ['la sociedad', 'samhället', 'la sociedad actual'],
          ['el gobierno', 'regeringen', 'el gobierno decidió'],
          ['la noticia', 'nyheten', 'una noticia importante'],
          ['la prensa', 'pressen', 'la prensa escrita'],
          ['el medio ambiente', 'miljön', 'proteger el medio ambiente'],
          ['el desarrollo', 'utvecklingen', 'el desarrollo sostenible'],
        ],
        note: 'Många samhällsord är internationella och lätta att känna igen, men genus måste läras in.',
      },
      {
        title: 'Synonymer och motsatser',
        head: ['Ord', 'Synonym', 'Motsats'],
        rows: [
          ['grande', 'amplio', 'pequeño'],
          ['difícil', 'complicado', 'fácil'],
          ['aumentar', 'subir', 'disminuir'],
          ['permitir', 'autorizar', 'prohibir'],
          ['importante', 'relevante', 'insignificante'],
        ],
        note: 'Synonymerna är inte alltid utbytbara i alla sammanhang. Kontrollera vilket ord som passar situationen.',
      },
      {
        title: 'Vanliga idiom',
        head: ['Idiom', 'Bokstavligt', 'Betydelse'],
        rows: [
          ['estar en las nubes', 'vara i molnen', 'dagdrömma'],
          ['meter la pata', 'sätta foten i det', 'göra bort sig'],
          ['echar una mano', 'kasta en hand', 'hjälpa till'],
          ['ponerse las pilas', 'sätta i batterierna', 'ta sig samman'],
        ],
        note: 'Idiomen är vanliga i talat språk men bör användas sparsamt i formell text.',
      },
    ],
    examples: [
      { target: 'El gobierno ha tomado una decisión importante.', sv: 'Regeringen har fattat ett viktigt beslut.', why: 'tomar una decisión är den fasta kollokationen, inte hacer.', note: 'Perfecto eftersom beslutet påverkar nuet.' },
      { target: 'La contaminación es un problema grave en las ciudades.', sv: 'Föroreningarna är ett allvarligt problem i städerna.', why: 'contaminación bildas med -ción av contaminar.', note: 'grave framför substantivet betyder allvarlig.' },
      { target: 'Según la prensa, la situación ha mejorado.', sv: 'Enligt pressen har situationen förbättrats.', why: 'según anger källa och är vanligt i nyhetsspråk.', note: 'mejorar → ha mejorado i perfecto.' },
      { target: 'Es necesario prestar atención a las energías renovables.', sv: 'Det är nödvändigt att uppmärksamma förnybar energi.', why: 'prestar atención a är en fast förbindelse.', note: 'renovables kongruerar med energías.' },
      { target: 'Muchos jóvenes se preocupan por el medio ambiente.', sv: 'Många unga bryr sig om miljön.', why: 'preocuparse por betyder bry sig om eller oroa sig för.', note: 'se preocupan är reflexivt.' },
      { target: 'El periodista afirmó que la noticia era falsa.', sv: 'Journalisten hävdade att nyheten var falsk.', why: 'afirmar är formellt och vanligt i nyhetstexter.', note: 'Indirekt tal: era i stället för es.' },
      { target: 'No estoy de acuerdo con esa propuesta.', sv: 'Jag håller inte med om det förslaget.', why: 'estar de acuerdo con = hålla med om.', note: 'esa pekar ut förslaget hos samtalspartnern.' },
      { target: 'Hay que tener en cuenta las consecuencias.', sv: 'Man måste ta hänsyn till konsekvenserna.', why: 'tener en cuenta är en fast förbindelse som betyder ta hänsyn till.', note: 'hay que + infinitiv uttrycker allmän skyldighet.' },
    ],
    compare: {
      title: 'decir, afirmar och declarar',
      text: 'Alla tre handlar om att säga något, men stilnivån skiljer sig. decir är neutralt och vanligast i tal; afirmar och declarar är formella och används i nyhetstexter och rapporter.',
      rows: [
        ['Dijo que vendría.', 'Han sa att han skulle komma.', 'Neutralt → decir'],
        ['Afirmó que vendría.', 'Han hävdade att han skulle komma.', 'Formellt → afirmar'],
        ['El ministro declaró que …', 'Ministern förklarade att …', 'Officiellt uttalande → declarar'],
        ['Comentó que tenía prisa.', 'Han nämnde att han hade bråttom.', 'Vardagligt → comentar'],
      ],
    },
    why: 'Ett rikt ordförråd handlar inte om att kunna flest ord, utan om att välja rätt ord i rätt sammanhang. Kollokationer och stilnivåer gör att meningarna låter naturliga, och suffixkunskapen gör att du kan läsa svårare texter utan att stanna vid varje nytt ord.',
    mistakes: [
      { wrong: 'Hacer una decisión.', right: 'Tomar una decisión.', why: 'Spanska använder tomar med decisión, inte hacer.' },
      { wrong: 'Preguntar una pregunta.', right: 'Hacer una pregunta.', why: 'Pregunta är substantiv och kombineras med hacer. Preguntar är redan ett verb.' },
      { wrong: 'Estoy embarazado de mis notas.', right: 'Estoy preocupado por mis notas.', why: 'embarazado betyder gravid. preocupado betyder oroad.' },
      { wrong: 'Es una actual problema.', right: 'Es un problema actual.', why: 'actual betyder aktuell men är ett adjektiv som står efter substantivet. problema är dessutom maskulinum.' },
    ],
    exceptions: [
      'Vissa samhällsord har olika genus i olika länder, men i skriven spanska gäller ordbokens genus.',
      'Idiom kan variera mellan Spanien och Latinamerika. Kontrollera uttrycket om du skriver för en specifik mottagare.',
      'Suffixet -ista är gemensamt för båda genus: el periodista, la periodista.',
    ],
    vocab: [
      ['la sociedad', 'samhället'], ['el gobierno', 'regeringen'], ['la noticia', 'nyheten'],
      ['la prensa', 'pressen'], ['el medio ambiente', 'miljön'], ['el desarrollo', 'utvecklingen'],
      ['la desigualdad', 'ojämlikheten'], ['la propuesta', 'förslaget'], ['la consecuencia', 'konsekvensen'],
      ['la mayoría', 'majoriteten'], ['la encuesta', 'enkäten'], ['el acuerdo', 'överenskommelsen'],
    ],
    dialogue: {
      title: 'Debatt om skärmtid',
      lines: [
        ['Eva', 'Creo que los jóvenes pasan demasiado tiempo delante de las pantallas.', 'Jag tycker att unga tillbringar för mycket tid framför skärmarna.'],
        ['Álex', 'Estoy de acuerdo en parte, pero hay que tener en cuenta que también aprenden.', 'Jag håller delvis med, men man måste ta hänsyn till att de också lär sig.'],
        ['Eva', 'Es cierto, aunque muchos pierden la concentración.', 'Det är sant, även om många tappar koncentrationen.'],
        ['Álex', 'Según un estudio reciente, el problema es el uso por la noche.', 'Enligt en ny studie är problemet användningen på kvällen.'],
        ['Eva', 'Entonces la solución no es prohibir, sino establecer límites.', 'Då är lösningen inte att förbjuda, utan att sätta gränser.'],
        ['Álex', 'Exacto. Así todos salimos ganando.', 'Precis. Så vinner alla.'],
      ],
      note: 'Fraserna creo que, estoy de acuerdo, es cierto aunque och según un estudio är typiska för argumenterande samtal.',
    },
    practice: [
      { task: 'Skriv ett kort argumenterande stycke om miljön med minst tre samhällsord.', model: 'La contaminación es un problema grave. Es necesario tomar medidas y prestar atención al desarrollo sostenible.' },
      { task: 'Använd tre idiom i korta meningar om skolan.', model: 'Ayer metí la pata en clase. Hoy estoy en las nubes y necesito ponerme las pilas.' },
    ],
    summary: [
      'Suffix som -ción, -dad och -ismo hjälper dig förstå nya ord.',
      'Synonymer har olika stilnivå: decir, afirmar och declarar passar i olika texter.',
      'Kollokationer lärs som enheter: tomar una decisión, hacer una pregunta.',
      'Idiom gör språket levande men används sparsamt i formell text.',
    ],
    apply: [
      'Läs en kort nyhetstext och markera fem ord med suffix du känner igen.',
      'Skriv fem meningar med kollokationer från tabellen.',
      'Förbered tre argument i en samhällsfråga och använd minst två idiom.',
    ],
  }),
];
