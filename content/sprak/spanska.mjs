// Spanska – kuraterat innehåll per nivå.
//
// Fältnycklar (korta för att hålla contentfilen läsbar):
//   w   ord            [målspråk, svenska]
//   p   fraser         [målspråk, svenska]
//   g   grammatik      { title, rule, examples[[målspråk, svenska]] }
//   v   verb           { inf, sv, forms[[form, svenska]] }
//   r   läsetext       { title, text[meningar], sv, questions[{ q, options[], answer }] }
//   d   dialog         { title, lines[[talare, målspråk, svenska]] }
//   pr  uttal          [ämne, förklaring]
//   c   kultur         [rubrik, text]
//   pit missuppfattning [påstående, rättelse]
//   wr  skrivuppgift   [uppgift, exempeltext]
//
// Innehållet är StudyRewards eget pedagogiska material. Det följer Lgr22 för
// årskurs 6–9 och Gy25 för gymnasiet men är inte knutet till någon lärobok.

export const spanska = {
  id: 'spanska',
  name: 'Spanska',
  icon: '🇪🇸',
  native: 'español',
  levels: {
    g6: {
      w: [
        ['hola', 'hej'], ['adiós', 'hej då'], ['gracias', 'tack'], ['por favor', 'snälla'],
        ['sí', 'ja'], ['no', 'nej'], ['uno', 'ett'], ['dos', 'två'], ['tres', 'tre'],
        ['rojo', 'röd'], ['azul', 'blå'], ['verde', 'grön'], ['madre', 'mamma'],
        ['padre', 'pappa'], ['hermano', 'bror'], ['amigo', 'vän'], ['agua', 'vatten'],
        ['pan', 'bröd'], ['escuela', 'skola'], ['casa', 'hus'],
      ],
      p: [
        ['Me llamo Ana.', 'Jag heter Ana.'], ['¿Cómo te llamas?', 'Vad heter du?'],
        ['¿Cómo estás?', 'Hur mår du?'], ['Muy bien, gracias.', 'Mycket bra, tack.'],
        ['Tengo doce años.', 'Jag är tolv år.'], ['Soy de Suecia.', 'Jag kommer från Sverige.'],
        ['¿Qué es esto?', 'Vad är det här?'], ['No entiendo.', 'Jag förstår inte.'],
      ],
      g: [
        {
          title: 'Personliga pronomen',
          rule: 'yo (jag), tú (du), él/ella (han/hon), nosotros (vi), vosotros (ni), ellos/ellas (de). Pronomen kan ofta utelämnas eftersom verbformen visar personen.',
          examples: [['yo soy', 'jag är'], ['tú eres', 'du är'], ['ella es', 'hon är'], ['nosotros somos', 'vi är']],
        },
        {
          title: 'Genus och artiklar',
          rule: 'Spanska substantiv är maskulina eller feminina. Maskulinum tar el/un, femininum tar la/una. Ordet casa är feminint: la casa.',
          examples: [['el libro', 'boken'], ['la casa', 'huset'], ['un pan', 'ett bröd'], ['una escuela', 'en skola']],
        },
      ],
      v: [
        { inf: 'ser', sv: 'vara', forms: [['soy', 'jag är'], ['eres', 'du är'], ['es', 'han/hon är'], ['somos', 'vi är']] },
        { inf: 'tener', sv: 'ha', forms: [['tengo', 'jag har'], ['tienes', 'du har'], ['tiene', 'han/hon har'], ['tenemos', 'vi har']] },
      ],
      r: {
        title: 'Ana y su familia',
        text: ['Me llamo Ana y tengo doce años.', 'Vivo en una casa roja con mi madre, mi padre y mi hermano.', 'Mi hermano tiene ocho años y va a la escuela.'],
        sv: ['Jag heter Ana och är tolv år.', 'Jag bor i ett rött hus med min mamma, min pappa och min bror.', 'Min bror är åtta år och går i skolan.'],
        questions: [
          { q: 'Hur gammal är Ana?', options: ['Tolv år', 'Åtta år', 'Tio år', 'Femton år'], answer: 0 },
          { q: 'Vilken färg har huset?', options: ['Rött', 'Blått', 'Grönt', 'Vitt'], answer: 0 },
        ],
      },
      d: {
        title: 'Första dagen i skolan',
        lines: [
          ['Ana', '¡Hola! Me llamo Ana. ¿Cómo te llamas?', 'Hej! Jag heter Ana. Vad heter du?'],
          ['Luis', 'Hola, Ana. Soy Luis. ¿Cómo estás?', 'Hej, Ana. Jag är Luis. Hur mår du?'],
          ['Ana', 'Muy bien, gracias. ¿Y tú?', 'Mycket bra, tack. Och du?'],
          ['Luis', 'Bien. ¿De dónde eres?', 'Bra. Var kommer du från?'],
          ['Ana', 'Soy de Suecia. ¿Y tú?', 'Jag kommer från Sverige. Och du?'],
          ['Luis', 'Soy de España.', 'Jag kommer från Spanien.'],
        ],
      },
      pr: [
        ['h', 'Bokstaven h uttalas aldrig i spanska. Hola uttalas "ola".'],
        ['ll', 'Dubbelt l uttalas som ett mjukt j-ljud, ungefär som i "fjäll".'],
        ['ñ', 'ñ uttalas som "nj" i "Spanien".'],
      ],
      c: [
        ['Spanska i världen', 'Spanska talas i Spanien och i stora delar av Latinamerika. Uttal och ord skiljer sig mellan länder.'],
        ['Hälsningar', 'I Spanien ger man ofta två kindkyssar när man hälsar på vänner, men ett handslag i formella situationer.'],
        ['Skolan', 'Skolåret börjar i september och skoldagen är ofta längre än i Sverige, med en paus mitt på dagen.'],
      ],
      pit: [
        ['Att spanska uttalas precis som det stavas.', 'Uttalet är regelbundet men inte identiskt med svenskan: h är stum, och ll och ñ har egna ljud.'],
        ['Att man alltid måste skriva yo före verbet.', 'Verbformen visar personen, så yo utelämnas ofta: "Soy de Suecia" räcker.'],
        ['Att alla substantiv som slutar på -a är feminina.', 'Det finns undantag, till exempel el día (dagen) och el problema (problemet).'],
      ],
      wr: [
        ['Skriv fem meningar där du presenterar dig, din familj och din skola.', 'Me llamo Ana. Tengo doce años. Mi madre se llama Maria. Mi hermano va a la escuela. Vivo en una casa roja.'],
        ['Skriv en kort hälsning till en ny klasskamrat.', '¡Hola! Me llamo Ana. ¿Cómo te llamas? Soy de Suecia y tengo doce años. ¡Hasta luego!'],
      ],
    },

    g7: {
      w: [
        ['alto', 'lång'], ['bajo', 'kort'], ['simpático', 'trevlig'], ['trabajador', 'arbetsam'],
        ['ciudad', 'stad'], ['campo', 'landsbygd'], ['montaña', 'berg'], ['playa', 'strand'],
        ['fútbol', 'fotboll'], ['música', 'musik'], ['leer', 'läsa'], ['cantar', 'sjunga'],
        ['siempre', 'alltid'], ['nunca', 'aldrig'], ['a veces', 'ibland'], ['porque', 'eftersom'],
        ['también', 'också'], ['pero', 'men'], ['mucho', 'mycket'], ['poco', 'lite'],
      ],
      p: [
        ['Vivo en una ciudad pequeña.', 'Jag bor i en liten stad.'],
        ['Me gusta jugar al fútbol.', 'Jag gillar att spela fotboll.'],
        ['¿Qué te gusta hacer?', 'Vad gillar du att göra?'],
        ['Los fines de semana descanso.', 'På helgerna vilar jag.'],
        ['Mi amigo es muy simpático.', 'Min vän är mycket trevlig.'],
        ['No me gusta nada madrugar.', 'Jag gillar inte alls att gå upp tidigt.'],
        ['¿Dónde vives?', 'Var bor du?'],
        ['Estudio en el instituto.', 'Jag studerar på högstadiet.'],
      ],
      g: [
        {
          title: 'Presens av regelbundna verb',
          rule: 'Verb som slutar på -ar tar -o, -as, -a, -amos, -áis, -an. Verb som slutar på -er och -ir har egna ändelser. Regelbundna verb följer mönstret utan undantag.',
          examples: [['yo hablo', 'jag talar'], ['tú hablas', 'du talar'], ['ella habla', 'hon talar'], ['nosotros hablamos', 'vi talar']],
        },
        {
          title: 'Adjektivets kongruens',
          rule: 'Adjektivet anpassas efter substantivets genus och numerus: un chico alto, una chica alta, dos chicos altos.',
          examples: [['un chico alto', 'en lång pojke'], ['una chica alta', 'en lång flicka'], ['unos chicos altos', 'några långa pojkar']],
        },
      ],
      v: [
        { inf: 'hablar', sv: 'tala', forms: [['hablo', 'jag talar'], ['hablas', 'du talar'], ['habla', 'han/hon talar'], ['hablamos', 'vi talar']] },
        { inf: 'vivir', sv: 'bo', forms: [['vivo', 'jag bor'], ['vives', 'du bor'], ['vive', 'han/hon bor'], ['vivimos', 'vi bor']] },
        { inf: 'gustar', sv: 'tycka om', forms: [['me gusta', 'jag tycker om'], ['te gusta', 'du tycker om'], ['le gusta', 'han/hon tycker om']] },
      ],
      r: {
        title: 'Un fin de semana en el campo',
        text: ['Los sábados voy al campo con mi familia.', 'Mi padre cocina y mi madre lee un libro.', 'Yo juego al fútbol con mi hermano porque me gusta mucho el deporte.', 'Por la noche volvemos a casa cansados pero contentos.'],
        sv: ['På lördagarna åker jag till landet med min familj.', 'Min pappa lagar mat och min mamma läser en bok.', 'Jag spelar fotboll med min bror eftersom jag tycker mycket om sport.', 'På kvällen åker vi hem trötta men glada.'],
        questions: [
          { q: 'Vad gör mamman på landet?', options: ['Läser en bok', 'Lagar mat', 'Spelar fotboll', 'Sover'], answer: 0 },
          { q: 'Varför spelar jag fotboll?', options: ['Jag tycker mycket om sport', 'Min bror tvingar mig', 'Det är förbjudet att läsa', 'Pappan vill det'], answer: 0 },
        ],
      },
      d: {
        title: 'Vad gör du på fritiden?',
        lines: [
          ['Luis', '¿Qué te gusta hacer los fines de semana?', 'Vad gillar du att göra på helgerna?'],
          ['Ana', 'Me gusta leer y escuchar música. ¿Y a ti?', 'Jag gillar att läsa och lyssna på musik. Och du?'],
          ['Luis', 'A mí me gusta el fútbol. Juego con mis amigos.', 'Jag gillar fotboll. Jag spelar med mina vänner.'],
          ['Ana', '¿Dónde jugáis?', 'Var spelar ni?'],
          ['Luis', 'En el parque, cerca de mi casa.', 'I parken, nära mitt hus.'],
          ['Ana', '¡Qué bien! A veces voy al parque también.', 'Vad bra! Ibland går jag också till parken.'],
        ],
      },
      pr: [
        ['j', 'j uttalas som ett hårt h, ungefär som i "jul" men längre bak i munnen.'],
        ['c och z', 'Före e och i uttalas c som ett ljust s-ljud i Latinamerika och som "th" i stora delar av Spanien.'],
        ['Betoning', 'Ord som slutar på vokal har ofta betoning på näst sista stavelsen: ha-BLO, CA-sa.'],
      ],
      c: [
        ['Siesta', 'I många spanska städer stänger affärerna mitt på dagen. Vanan kallas siesta och hänger ihop med värmen.'],
        ['Fotboll', 'Fotboll är en central del av vardagen. Klubbarna Real Madrid och Barcelona har supportrar över hela världen.'],
        ['Familjen', 'Familjen är viktig och det är vanligt att flera generationer träffas ofta, även om man bor i olika städer.'],
      ],
      pit: [
        ['Att gustar böjs efter den som tycker om något.', 'Gustar böjs efter det man tycker om: "me gustan los libros" i plural.'],
        ['Att adjektiv alltid slutar på -o.', 'Adjektivet följer substantivets genus: una casa blanca, un coche blanco.'],
        ['Att presens bara används om det som händer just nu.', 'Presens används också om vanor och det som gäller allmänt.'],
      ],
      wr: [
        ['Skriv en kort presentation av dig själv, din bostad och dina intressen.', 'Me llamo Ana. Vivo en una ciudad pequeña con mi familia. Me gusta leer y escuchar música. Los fines de semana voy al campo.'],
        ['Skriv ett meddelande till en vän om vad ni ska göra i helgen.', '¡Hola Luis! El sábado voy al parque. ¿Quieres jugar al fútbol? También podemos escuchar música en mi casa. ¡Hasta el sábado!'],
      ],
    },

    g8: {
      w: [
        ['ayer', 'igår'], ['anoche', 'igår natt'], ['la semana pasada', 'förra veckan'],
        ['viajar', 'resa'], ['llegar', 'anlända'], ['comprar', 'köpa'], ['comer', 'äta'],
        ['vivir', 'bo'], ['conocer', 'lära känna'], ['después', 'efteråt'], ['antes', 'innan'],
        ['entonces', 'då'], ['de repente', 'plötsligt'], ['por fin', 'äntligen'],
        ['tienda', 'affär'], ['billete', 'biljett'], ['viaje', 'resa'], ['recuerdo', 'minne'],
        ['contento', 'glad'], ['cansado', 'trött'],
      ],
      p: [
        ['El verano pasado viajé a España.', 'Förra sommaren reste jag till Spanien.'],
        ['Ayer comí en un restaurante.', 'Igår åt jag på en restaurang.'],
        ['¿Qué hiciste el fin de semana?', 'Vad gjorde du i helgen?'],
        ['Fui al cine con mis amigos.', 'Jag gick på bio med mina vänner.'],
        ['No pude dormir.', 'Jag kunde inte sova.'],
        ['Primero compré el billete, después esperé el tren.', 'Först köpte jag biljetten, sedan väntade jag på tåget.'],
        ['Fue un día muy largo.', 'Det var en mycket lång dag.'],
        ['Me lo pasé muy bien.', 'Jag hade det mycket roligt.'],
      ],
      g: [
        {
          title: 'Dåtid: pretérito indefinido',
          rule: 'Pretérito indefinido beskriver avslutade händelser. Regelbundna -ar-verb tar -é, -aste, -ó, -amos, -asteis, -aron. Verb på -er och -ir tar -í, -iste, -ió, -imos, -isteis, -ieron.',
          examples: [['yo hablé', 'jag talade'], ['tú hablaste', 'du talade'], ['ella habló', 'hon talade'], ['nosotros hablamos', 'vi talade']],
        },
        {
          title: 'Oregelbundna dåtidsformer',
          rule: 'Många vanliga verb är oregelbundna i indefinido: ir/ser (fui), tener (tuve), hacer (hice), poder (pude). Formerna måste läras in som hela ord.',
          examples: [['fui', 'jag gick/jag var'], ['tuve', 'jag hade'], ['hice', 'jag gjorde'], ['pude', 'jag kunde']],
        },
      ],
      v: [
        { inf: 'hablar', sv: 'tala', forms: [['hablé', 'jag talade'], ['hablaste', 'du talade'], ['habló', 'han/hon talade']] },
        { inf: 'ir', sv: 'gå/åka', forms: [['fui', 'jag gick'], ['fuiste', 'du gick'], ['fue', 'han/hon gick']] },
        { inf: 'tener', sv: 'ha', forms: [['tuve', 'jag hade'], ['tuviste', 'du hade'], ['tuvo', 'han/hon hade']] },
      ],
      r: {
        title: 'El viaje a Valencia',
        text: ['El verano pasado viajé a Valencia con mi familia.', 'Primero compramos los billetes y después esperamos el tren durante una hora.', 'Cuando llegamos, hacía mucho calor y fuimos directamente a la playa.', 'Por la noche comimos paella en un restaurante pequeño y hablamos con los dueños.'],
        sv: ['Förra sommaren reste jag till Valencia med min familj.', 'Först köpte vi biljetterna och sedan väntade vi på tåget i en timme.', 'När vi kom fram var det mycket varmt och vi gick direkt till stranden.', 'På kvällen åt vi paella på en liten restaurang och pratade med ägarna.'],
        questions: [
          { q: 'Vad gjorde familjen först?', options: ['Köpte biljetter', 'Åt paella', 'Gick till stranden', 'Pratade med ägarna'], answer: 0 },
          { q: 'Hur var vädret när de kom fram?', options: ['Mycket varmt', 'Kallt och regnigt', 'Blåsigt', 'Snöigt'], answer: 0 },
        ],
      },
      d: {
        title: 'Hur var helgen?',
        lines: [
          ['Ana', '¿Qué hiciste el fin de semana?', 'Vad gjorde du i helgen?'],
          ['Luis', 'Fui al cine con mi hermana. Vimos una película muy buena.', 'Jag gick på bio med min syster. Vi såg en mycket bra film.'],
          ['Ana', '¿Y después?', 'Och efteråt?'],
          ['Luis', 'Después comimos en un restaurante y volvimos a casa tarde.', 'Efteråt åt vi på en restaurang och kom hem sent.'],
          ['Ana', 'Yo no salí porque tuve que estudiar.', 'Jag gick inte ut eftersom jag var tvungen att studera.'],
          ['Luis', '¡Qué pena! La próxima vez vamos juntos.', 'Vad tråkigt! Nästa gång går vi tillsammans.'],
        ],
      },
      pr: [
        ['r och rr', 'Ett enkelt r mellan vokaler uttalas lätt, medan rr är ett rullande, starkt ljud.'],
        ['d i slutet', 'D i ordslut uttalas mycket svagt, nästan som ett mjukt th.'],
        ['Betoning i dåtid', 'Indefinido har betoning på sista stavelsen i jag- och han/hon-formerna: ha-BLÉ, ha-BLÓ.'],
      ],
      c: [
        ['Paella', 'Paella kommer från Valencia och lagas på ris, saffran och olika slags fisk eller kött.'],
        ['Tågresor', 'Tåget är ett vanligt sätt att resa i Spanien. Snabbtåget AVE förbinder Madrid med flera stora städer.'],
        ['Kvällsmat', 'Middagen äts ofta sent, ibland efter klockan 21. Det påverkar hur skoldagen och arbetstiderna är lagda.'],
      ],
      pit: [
        ['Att indefinido och imperfekt betyder samma sak.', 'Indefinido beskriver avslutade händelser, imperfekt beskriver bakgrund och vanor i det förflutna.'],
        ['Att alla dåtidsverb är regelbundna.', 'Flera av de vanligaste verben (ir, ser, tener, hacer, poder) är oregelbundna och måste läras in.'],
        ['Att "fui" bara betyder "jag gick".', 'Fui är både dåtid av ir (gå) och av ser (vara), och betydelsen avgörs av sammanhanget.'],
      ],
      wr: [
        ['Skriv en kort berättelse om en resa du gjort, i dåtid.', 'El verano pasado viajé a Valencia con mi familia. Compramos los billetes y esperamos el tren. Cuando llegamos, fuimos a la playa y comimos paella. Fue un día inolvidable.'],
        ['Skriv ett meddelande till en vän om vad du gjorde i helgen.', '¡Hola! El sábado fui al cine con mi hermana. Vimos una película muy buena y después comimos en un restaurante. ¿Qué hiciste tú?'],
      ],
    },

    g9: {
      w: [
        ['futuro', 'framtid'], ['medio ambiente', 'miljö'], ['sociedad', 'samhälle'],
        ['opinión', 'åsikt'], ['ventaja', 'fördel'], ['desventaja', 'nackdel'],
        ['aunque', 'även om'], ['sin embargo', 'däremot'], ['por lo tanto', 'därför'],
        ['creo que', 'jag tror att'], ['en mi opinión', 'enligt min åsikt'],
        ['deber', 'böra'], ['poder', 'kunna'], ['mejorar', 'förbättra'],
        ['reducir', 'minska'], ['elegir', 'välja'], ['decidir', 'besluta'],
        ['trabajo', 'arbete'], ['estudios', 'studier'], ['futuro profesional', 'yrkesframtid'],
      ],
      p: [
        ['En mi opinión, es importante reciclar.', 'Enligt min åsikt är det viktigt att återvinna.'],
        ['Creo que el transporte público debe mejorar.', 'Jag tror att kollektivtrafiken måste bli bättre.'],
        ['Por un lado es útil, por otro lado es caro.', 'Å ena sidan är det användbart, å andra sidan är det dyrt.'],
        ['Voy a estudiar en el instituto.', 'Jag ska studera på gymnasiet.'],
        ['Si tengo tiempo, iré al gimnasio.', 'Om jag har tid går jag till gymmet.'],
        ['Aunque llueva, vamos a salir.', 'Även om det regnar går vi ut.'],
        ['¿Qué opinas sobre este tema?', 'Vad tycker du om det här ämnet?'],
        ['Estoy de acuerdo contigo.', 'Jag håller med dig.'],
      ],
      g: [
        {
          title: 'Framtid: ir a + infinitiv',
          rule: 'Nära framtid bildas med ir (gå) i presens + a + infinitiv: voy a estudiar. Det finns också en sammansatt futurumform med ändelser: estudiaré.',
          examples: [['voy a estudiar', 'jag ska studera'], ['vas a venir', 'du ska komma'], ['vamos a hablar', 'vi ska tala'], ['estudiaré', 'jag kommer att studera']],
        },
        {
          title: 'Åsikter och bindeord',
          rule: 'För att argumentera behövs bindeord som aunque (även om), sin embargo (däremot) och por lo tanto (därför). De visar hur påståenden hänger ihop.',
          examples: [['creo que sí', 'jag tror att det är så'], ['sin embargo, no es fácil', 'däremot är det inte lätt'], ['por lo tanto, debemos actuar', 'därför måste vi handla']],
        },
      ],
      v: [
        { inf: 'ir', sv: 'gå/åka', forms: [['voy', 'jag går'], ['vas', 'du går'], ['va', 'han/hon går'], ['vamos', 'vi går']] },
        { inf: 'poder', sv: 'kunna', forms: [['puedo', 'jag kan'], ['puedes', 'du kan'], ['puede', 'han/hon kan']] },
        { inf: 'deber', sv: 'böra', forms: [['debo', 'jag bör'], ['debes', 'du bör'], ['debe', 'han/hon bör']] },
      ],
      r: {
        title: 'El medio ambiente en la ciudad',
        text: ['En mi ciudad hay un problema con el tráfico.', 'Muchas personas van al trabajo en coche, aunque el autobús es más barato.', 'En mi opinión, el ayuntamiento debe mejorar el transporte público y construir más carriles para bicicletas.', 'Si lo hacemos, el aire será más limpio en el futuro.'],
        sv: ['I min stad finns ett problem med trafiken.', 'Många människor åker till arbetet i bil, även om bussen är billigare.', 'Enligt min åsikt måste kommunen förbättra kollektivtrafiken och bygga fler cykelbanor.', 'Om vi gör det blir luften renare i framtiden.'],
        questions: [
          { q: 'Vilket problem beskrivs?', options: ['Trafiken', 'Skolan', 'Vädret', 'Maten'], answer: 0 },
          { q: 'Vad föreslår skribenten?', options: ['Bättre kollektivtrafik och fler cykelbanor', 'Fler bilar i centrum', 'Lägre skatter', 'Stängda skolor'], answer: 0 },
        ],
      },
      d: {
        title: 'Debatt om miljön',
        lines: [
          ['Ana', '¿Qué opinas sobre el transporte público?', 'Vad tycker du om kollektivtrafiken?'],
          ['Luis', 'Creo que debe mejorar, pero es caro.', 'Jag tror att den måste bli bättre, men det är dyrt.'],
          ['Ana', 'Estoy de acuerdo. Sin embargo, el medio ambiente es más importante.', 'Jag håller med. Däremot är miljön viktigare.'],
          ['Luis', 'Por lo tanto, debemos elegir bien a los políticos.', 'Därför måste vi välja politiker noggrant.'],
          ['Ana', 'Sí, y también podemos cambiar nuestras costumbres.', 'Ja, och vi kan också ändra våra vanor.'],
          ['Luis', 'Tienes razón. Voy a ir en bici al instituto.', 'Du har rätt. Jag ska cykla till gymnasiet.'],
        ],
      },
      pr: [
        ['b och v', 'B och v uttalas nästan likadant i spanska: ett mjukt b-ljud mellan vokaler.'],
        ['Sinalefa', 'När ett ord slutar på vokal och nästa börjar på vokal dras de ihop i tal: "mi amigo" låter som "miamigo".'],
        ['Frågeintonation', 'Frågor markeras med ¿ ... ? och intonationen stiger i slutet.'],
      ],
      c: [
        ['Återvinning', 'I Spanien sorteras avfall i olika containrar för glas, papper, plast och restavfall.'],
        ['Cykling', 'Flera spanska städer har byggt ut cykelbanor de senaste åren för att minska biltrafiken.'],
        ['Demokrati', 'Spanien är en demokrati med parlament och regioner med eget självstyre, till exempel Katalonien och Baskien.'],
      ],
      pit: [
        ['Att "voy a" betyder "jag går till".', 'Voy a + infinitiv betyder "jag ska" göra något, inte att man går någonstans.'],
        ['Att man kan översätta bindeord rakt av.', 'Bindeord som sin embargo och por lo tanto har bestämda funktioner och kan inte bytas hur som helst.'],
        ['Att åsikter uttrycks likadant formellt och informellt.', 'Creo que är neutralt, mientras "yo pienso" kan låta mer formellt i vissa sammanhang.'],
      ],
      wr: [
        ['Skriv en kort argumenterande text om ett miljöproblem i din stad.', 'En mi ciudad hay mucho tráfico. Creo que el ayuntamiento debe mejorar el transporte público. Sin embargo, también debemos cambiar nuestras costumbres. Por lo tanto, voy a ir en bici al instituto.'],
        ['Skriv ett inlägg där du argumenterar för eller emot att skolan börjar senare.', 'En mi opinión, la escuela debe empezar más tarde. Creo que los estudiantes necesitan dormir más. Por un lado, es difícil para las familias, pero por otro lado mejora los resultados.'],
      ],
    },

    nyb1: {
      w: [
        ['buenos días', 'god morgon'], ['buenas tardes', 'god eftermiddag'], ['buenas noches', 'god natt'],
        ['señor', 'herre'], ['señora', 'fru'], ['profesor', 'lärare'], ['estudiante', 'elev'],
        ['número', 'nummer'], ['dirección', 'adress'], ['teléfono', 'telefon'],
        ['tienda', 'affär'], ['café', 'café'], ['mesa', 'bord'], ['cuenta', 'nota'],
        ['izquierda', 'vänster'], ['derecha', 'höger'], ['cerca', 'nära'], ['lejos', 'långt'],
        ['hoy', 'idag'], ['mañana', 'imorgon'],
      ],
      p: [
        ['Buenos días, ¿cómo está usted?', 'God morgon, hur mår ni?'],
        ['Me llamo Ana y soy estudiante.', 'Jag heter Ana och är elev.'],
        ['¿Puede repetir, por favor?', 'Kan ni upprepa, tack?'],
        ['¿Cuánto cuesta?', 'Hur mycket kostar det?'],
        ['La cuenta, por favor.', 'Notan, tack.'],
        ['¿Dónde está la estación?', 'Var ligger stationen?'],
        ['No hablo mucho español.', 'Jag talar inte mycket spanska.'],
        ['Muchas gracias por su ayuda.', 'Tack så mycket för hjälpen.'],
      ],
      g: [
        {
          title: 'Formellt och informellt tilltal',
          rule: 'Tú används med vänner och jämnåriga, usted i formella situationer och med äldre. Verbformen följer tilltalet: ¿cómo estás? (tú) och ¿cómo está? (usted).',
          examples: [['¿cómo estás?', 'hur mår du? (informellt)'], ['¿cómo está usted?', 'hur mår ni? (formellt)'], ['¿de dónde eres?', 'var kommer du från?'], ['¿de dónde es usted?', 'var kommer ni från?']],
        },
        {
          title: 'Frågeord',
          rule: 'Qué (vad), dónde (var), cuándo (när), quién (vem), cómo (hur) och cuánto (hur mycket) inleder frågor och skrivs med accent.',
          examples: [['¿qué es?', 'vad är det?'], ['¿dónde vives?', 'var bor du?'], ['¿cuándo llegas?', 'när kommer du?'], ['¿cuánto cuesta?', 'hur mycket kostar det?']],
        },
      ],
      v: [
        { inf: 'ser', sv: 'vara', forms: [['soy', 'jag är'], ['eres', 'du är'], ['es', 'han/hon är']] },
        { inf: 'estar', sv: 'vara (befinna sig)', forms: [['estoy', 'jag är'], ['estás', 'du är'], ['está', 'han/hon är']] },
        { inf: 'tener', sv: 'ha', forms: [['tengo', 'jag har'], ['tienes', 'du har'], ['tiene', 'han/hon har']] },
      ],
      r: {
        title: 'En la cafetería',
        text: ['Ana entra en una cafetería cerca de la estación.', 'Pide un café con leche y un bocadillo.', 'El camarero pregunta si quiere algo más y Ana dice que no.', 'Al final paga con tarjeta y da las gracias.'],
        sv: ['Ana går in på ett café nära stationen.', 'Hon beställer en café con leche och en smörgås.', 'Kyparen frågar om hon vill ha något mer och Ana säger nej.', 'Till slut betalar hon med kort och tackar.'],
        questions: [
          { q: 'Vad beställer Ana?', options: ['Kaffe med mjölk och en smörgås', 'Te och en tårta', 'Bara vatten', 'Ingenting'], answer: 0 },
          { q: 'Hur betalar hon?', options: ['Med kort', 'Med kontanter', 'Med mobil', 'Hon betalar inte'], answer: 0 },
        ],
      },
      d: {
        title: 'På caféet',
        lines: [
          ['Camarero', 'Buenos días, ¿qué desea?', 'God morgon, vad önskar ni?'],
          ['Ana', 'Un café con leche, por favor.', 'En café con leche, tack.'],
          ['Camarero', '¿Algo más?', 'Något mer?'],
          ['Ana', 'Sí, un bocadillo de queso. ¿Cuánto cuesta?', 'Ja, en ostsmörgås. Hur mycket kostar det?'],
          ['Camarero', 'Son cuatro euros.', 'Det blir fyra euro.'],
          ['Ana', 'Aquí tiene. Muchas gracias.', 'Varsågod. Tack så mycket.'],
        ],
      },
      pr: [
        ['vokaler', 'Spanska har fem tydliga vokaler: a, e, i, o, u. De uttalas kort och rent, utan att glida ihop.'],
        ['c + e/i', 'C framför e och i uttalas som ett ljust s-ljud, till exempel i "cerca".'],
        ['Betoning', 'Frågeord och ord med accent har betoning på den stavelse som accenten visar: DÓNDE, QUÉ.'],
      ],
      c: [
        ['Cafékulturen', 'Ett café är en mötesplats där man ofta står vid baren och dricker sin kaffe. Att ta med kaffe är mindre vanligt.'],
        ['Tidtider', 'Butiker kan stänga mitt på dagen och öppna igen på kvällen. Tiderna varierar mellan städer och regioner.'],
        ['Artighet', 'Att hälsa när man kommer in i en affär eller hiss uppfattas som artigt och förväntas ofta.'],
      ],
      pit: [
        ['Att man kan använda tú med alla.', 'Usted är säkrare i formella situationer och med personer man inte känner.'],
        ['Att ser och estar betyder samma sak.', 'Ser beskriver identitet och egenskaper, estar beskriver tillstånd och plats.'],
        ['Att man alltid måste säga jag.', 'Verbformen räcker ofta: "No hablo mucho español" utan yo.'],
      ],
      wr: [
        ['Skriv en kort presentation av dig själv med formellt tilltal.', 'Buenos días. Me llamo Ana y soy estudiante. Soy de Suecia. No hablo mucho español, pero quiero aprender. Muchas gracias.'],
        ['Skriv en kort dialog där du beställer något på ett café.', 'Buenos días, un café con leche, por favor. ¿Cuánto cuesta? Gracias. La cuenta, por favor.'],
      ],
    },

    grund1: {
      w: [
        ['familia', 'familj'], ['abuelo', 'farfar/morfar'], ['abuela', 'farmor/mormor'],
        ['hijo', 'son'], ['hija', 'dotter'], ['trabajo', 'arbete'], ['oficina', 'kontor'],
        ['instituto', 'gymnasieskola'], ['asignatura', 'skolämne'], ['horario', 'schema'],
        ['desayuno', 'frukost'], ['almuerzo', 'lunch'], ['cena', 'middag'],
        ['temprano', 'tidigt'], ['tarde', 'sent'], ['siempre', 'alltid'],
        ['casi', 'nästan'], ['bastante', 'ganska'], ['demasiado', 'för mycket'], ['solo', 'bara'],
      ],
      p: [
        ['Mi familia vive en las afueras.', 'Min familj bor i utkanten av staden.'],
        ['Todos los días me levanto a las siete.', 'Varje dag går jag upp klockan sju.'],
        ['Después del instituto hago los deberes.', 'Efter gymnasiet gör jag läxorna.'],
        ['¿A qué hora empieza la clase?', 'Vilken tid börjar lektionen?'],
        ['Normalmente ceno con mi familia.', 'Vanligtvis äter jag middag med min familj.'],
        ['Me gusta mucho mi asignatura favorita.', 'Jag tycker mycket om mitt favoritämne.'],
        ['Los fines de semana duermo hasta tarde.', 'På helgerna sover jag till sent.'],
        ['Nunca llego tarde a clase.', 'Jag kommer aldrig sent till lektionen.'],
      ],
      g: [
        {
          title: 'Reflexiva verb i vardagen',
          rule: 'Reflexiva verb som levantarse (gå upp) och ducharse (duscha) böjs med pronomen: me, te, se, nos. De beskriver ofta rutiner.',
          examples: [['me levanto', 'jag går upp'], ['te duchas', 'du duschar'], ['se acuesta', 'han/hon lägger sig'], ['nos vestimos', 'vi klär på oss']],
        },
        {
          title: 'Tidsuttryck och klockslag',
          rule: 'Klockslag anges med "a las" + siffra: a las siete. Tidsuttryck som siempre, normalmente och nunca placeras före verbet.',
          examples: [['a las siete', 'klockan sju'], ['por la mañana', 'på morgonen'], ['todos los días', 'varje dag'], ['los fines de semana', 'på helgerna']],
        },
      ],
      v: [
        { inf: 'levantarse', sv: 'gå upp', forms: [['me levanto', 'jag går upp'], ['te levantas', 'du går upp'], ['se levanta', 'han/hon går upp']] },
        { inf: 'hacer', sv: 'göra', forms: [['hago', 'jag gör'], ['haces', 'du gör'], ['hace', 'han/hon gör']] },
        { inf: 'empezar', sv: 'börja', forms: [['empiezo', 'jag börjar'], ['empiezas', 'du börjar'], ['empieza', 'han/hon börjar']] },
      ],
      r: {
        title: 'Un día normal',
        text: ['Me levanto a las siete y desayuno con mi familia.', 'A las ocho voy al instituto en autobús.', 'Después de las clases hago los deberes y a veces estudio con mi amiga Lucía.', 'Por la noche ceno con mis padres y me acuesto a las once.'],
        sv: ['Jag går upp klockan sju och äter frukost med min familj.', 'Klockan åtta åker jag till gymnasiet med buss.', 'Efter lektionerna gör jag läxorna och ibland studerar jag med min vän Lucía.', 'På kvällen äter jag middag med mina föräldrar och går och lägger mig klockan elva.'],
        questions: [
          { q: 'Hur tar personen sig till skolan?', options: ['Med buss', 'Med cykel', 'Till fots', 'Med bil'], answer: 0 },
          { q: 'När går personen och lägger sig?', options: ['Klockan elva', 'Klockan sju', 'Klockan åtta', 'Klockan nio'], answer: 0 },
        ],
      },
      d: {
        title: 'Om skoldagen',
        lines: [
          ['Profesora', '¿A qué hora te levantas?', 'Vilken tid går du upp?'],
          ['Ana', 'Me levanto a las siete y desayuno rápido.', 'Jag går upp klockan sju och äter frukost snabbt.'],
          ['Profesora', '¿Y cómo vas al instituto?', 'Och hur tar du dig till gymnasiet?'],
          ['Ana', 'Voy en autobús. Tardo veinte minutos.', 'Jag åker buss. Det tar tjugo minuter.'],
          ['Profesora', '¿Qué haces después de las clases?', 'Vad gör du efter lektionerna?'],
          ['Ana', 'Hago los deberes y luego entreno con mi equipo.', 'Jag gör läxorna och sedan tränar jag med mitt lag.'],
        ],
      },
      pr: [
        ['Betoning i verb', 'Regelbundna presensformer har betoning på näst sista stavelsen: ha-BLA-mos, vi-VI-mos.'],
        ['m och n i slutet', 'Ord som slutar på -m eller -n har ofta betoning på näst sista stavelsen: JO-ven.'],
        ['s + konsonant', 'S före konsonant uttalas ofta svagt, nästan som ett andlöst h i snabbt tal.'],
      ],
      c: [
        ['Skolmat', 'Skolan har ofta lång lunchrast, och maten äts i skolans matsal tillsammans med klasskamraterna.'],
        ['Familjeliv', 'Det är vanligt att unga bor hemma länge och att mor- och farföräldrar deltar i vardagen.'],
        ['Fritid', 'Föreningsliv och fotboll är stora fritidsintressen, särskilt bland unga.'],
      ],
      pit: [
        ['Att reflexiva verb inte behöver pronomen.', 'Pronomenet hör till verbet: me levanto, inte "levanto" när man menar att man går upp.'],
        ['Att "hacer" bara betyder "göra" i skolan.', 'Hacer används också om väder (hace frío) och om att göra saker i vardagen.'],
        ['Att klockslag uttrycks som i svenskan.', 'Spanska använder "a las" + siffra och har egna uttryck för halv och kvart.'],
      ],
      wr: [
        ['Skriv om din skoldag med minst sex meningar.', 'Me levanto a las siete. Desayuno con mi familia y voy al instituto en autobús. Después de las clases hago los deberes. Por la noche ceno y me acuesto a las once.'],
        ['Skriv ett meddelande till en klasskamrat om läxan.', '¡Hola! ¿Tienes los deberes de español? Yo hago los ejercicios esta tarde. Podemos estudiar juntos a las cinco.'],
      ],
    },

    forts1: {
      w: [
        ['infancia', 'barndom'], ['recuerdo', 'minne'], ['entonces', 'då'], ['cuando era pequeño', 'när jag var liten'],
        ['mudarse', 'flytta'], ['conocer', 'lära känna'], ['perder', 'förlora'], ['ganar', 'vinna'],
        ['partido', 'match'], ['equipo', 'lag'], ['viaje', 'resa'], ['ciudad natal', 'hemstad'],
        ['antiguo', 'gammal/före detta'], ['tranquilo', 'lugn'], ['ruidoso', 'bullrig'],
        ['me acuerdo de', 'jag minns'], ['solía', 'jag brukade'], ['de pequeño', 'som liten'],
        ['a menudo', 'ofta'], ['en aquella época', 'på den tiden'],
      ],
      p: [
        ['Cuando era pequeño, vivía en el campo.', 'När jag var liten bodde jag på landet.'],
        ['Solía jugar al fútbol con mis amigos.', 'Jag brukade spela fotboll med mina vänner.'],
        ['Me acuerdo de mi primera escuela.', 'Jag minns min första skola.'],
        ['En aquella época todo era más tranquilo.', 'På den tiden var allt lugnare.'],
        ['Un día conocí a mi mejor amigo.', 'En dag lärde jag känna min bästa vän.'],
        ['Perdimos el partido, pero aprendimos mucho.', 'Vi förlorade matchen, men vi lärde oss mycket.'],
        ['Después de mudarnos, todo cambió.', 'Efter att vi flyttat förändrades allt.'],
        ['Fue una experiencia inolvidable.', 'Det var en oförglömlig erfarenhet.'],
      ],
      g: [
        {
          title: 'Imperfekt: bakgrund och vanor',
          rule: 'Imperfekt (hablaba, vivía) beskriver vanor, bakgrund och pågående tillstånd i det förflutna. Det står ofta tillsammans med indefinido, som för handlingen framåt.',
          examples: [['vivía en el campo', 'jag bodde på landet'], ['jugaba cada día', 'jag spelade varje dag'], ['era muy tranquilo', 'det var mycket lugnt']],
        },
        {
          title: 'Indefinido och imperfekt tillsammans',
          rule: 'Imperfekt målar bakgrunden och indefinido berättar vad som hände. "Leía cuando sonó el teléfono" betyder att läsningen pågick när telefonen ringde.',
          examples: [['leía cuando sonó el teléfono', 'jag läste när telefonen ringde'], ['estudiaba y de repente entró mi hermano', 'jag studerade och plötsligt kom min bror in']],
        },
      ],
      v: [
        { inf: 'vivir', sv: 'bo', forms: [['vivía', 'jag bodde'], ['vivías', 'du bodde'], ['vivía', 'han/hon bodde']] },
        { inf: 'jugar', sv: 'spela', forms: [['jugaba', 'jag spelade'], ['jugabas', 'du spelade'], ['jugaba', 'han/hon spelade']] },
        { inf: 'ser', sv: 'vara', forms: [['era', 'jag var'], ['eras', 'du var'], ['era', 'han/hon var']] },
      ],
      r: {
        title: 'Mi ciudad natal',
        text: ['Cuando era pequeño, vivía en un pueblo pequeño cerca de la montaña.', 'Solía jugar en la plaza con mis amigos y mi abuela me preparaba la merienda.', 'En aquella época había pocas tiendas y todo el mundo se conocía.', 'Hace cinco años mi familia se mudó a la ciudad y desde entonces vivo allí.'],
        sv: ['När jag var liten bodde jag i en liten by nära berget.', 'Jag brukade leka på torget med mina vänner och min mormor gjorde mellanmål till mig.', 'På den tiden fanns det få affärer och alla kände alla.', 'För fem år sedan flyttade min familj till staden och sedan dess bor jag där.'],
        questions: [
          { q: 'Var bodde personen som liten?', options: ['I en liten by nära berget', 'I en stor stad', 'Vid havet', 'Utomlands'], answer: 0 },
          { q: 'Vad hände för fem år sedan?', options: ['Familjen flyttade till staden', 'Personen började skolan', 'Mormodern dog', 'De reste utomlands'], answer: 0 },
        ],
      },
      d: {
        title: 'Att minnas sin barndom',
        lines: [
          ['Ana', '¿Dónde vivías cuando eras pequeña?', 'Var bodde du när du var liten?'],
          ['Luis', 'Vivía en un pueblo pequeño. Era muy tranquilo.', 'Jag bodde i en liten by. Det var mycket lugnt.'],
          ['Ana', '¿Qué hacías en verano?', 'Vad gjorde du på somrarna?'],
          ['Luis', 'Solía nadar en el río con mis primos.', 'Jag brukade bada i floden med mina kusiner.'],
          ['Ana', '¿Y cuándo te mudaste?', 'Och när flyttade du?'],
          ['Luis', 'Cuando tenía doce años. Fue difícil al principio.', 'När jag var tolv. Det var svårt i början.'],
        ],
      },
      pr: [
        ['Betoning i imperfekt', 'Imperfekt har alltid betoning på ändelsens första stavelse: ha-BLA-ba, vi-VÍ-a.'],
        ['Diftonger', 'Vokalkombinationer som ie och ue uttalas som glidande ljud: bien, bueno.'],
        ['mjukt d', 'D mellan vokaler uttalas mycket mjukt, nästan som th i "this".'],
      ],
      c: [
        ['By och stad', 'Många spanska byar har färre invånare idag än förr, medan storstäderna växer. Det påverkar skolor och service.'],
        ['Mercado', 'En mercado är en marknad där man köper färskvaror. Den är fortfarande en viktig mötesplats i många städer.'],
        ['Familjens roll', 'Mor- och farföräldrar hjälper ofta till med barn och matlagning, vilket präglar vardagen.'],
      ],
      pit: [
        ['Att imperfekt och indefinido kan användas hur som helst.', 'Imperfekt beskriver vanor och bakgrund, indefinido avslutade händelser. Valet påverkar betydelsen.'],
        ['Att "solía" betyder "brukar" i nutid.', 'Solía är dåtid: jag brukade. Nutid uttrycks med vanliga presensformer.'],
        ['Att alla verb är regelbundna i imperfekt.', 'Ser, ir och ver är oregelbundna: era, iba, veía.'],
      ],
      wr: [
        ['Skriv en berättelse om en plats du minns från barndomen.', 'Cuando era pequeño, vivía en un pueblo tranquilo. Solía jugar en la plaza con mis amigos. Mi abuela preparaba la merienda. En aquella época todo era más sencillo.'],
        ['Skriv ett kort brev till en vän om en resa du minns.', 'Querida Ana: el verano pasado viajé a Valencia. Cuando llegamos hacía calor y fuimos a la playa. Comimos paella y hablamos con los dueños del restaurante. Fue inolvidable.'],
      ],
    },

    forts2: {
      w: [
        ['desarrollo', 'utveckling'], ['desafío', 'utmaning'], ['solución', 'lösning'],
        ['ventaja', 'fördel'], ['inconveniente', 'nackdel'], ['a pesar de', 'trots'],
        ['además', 'dessutom'], ['por ejemplo', 'till exempel'], ['en cambio', 'däremot'],
        ['debería', 'borde'], ['podría', 'skulle kunna'], ['quizás', 'kanske'],
        ['aprender', 'lära sig'], ['mejorar', 'förbättra'], ['conseguir', 'lyckas'],
        ['meta', 'mål'], ['esfuerzo', 'ansträngning'], ['resultado', 'resultat'],
        ['sociedad', 'samhälle'], ['generación', 'generation'],
      ],
      p: [
        ['Deberíamos hablar más en clase.', 'Vi borde prata mer i klassen.'],
        ['Podríamos usar el móvil para aprender.', 'Vi skulle kunna använda mobilen för att lära oss.'],
        ['A pesar de las dificultades, conseguimos el objetivo.', 'Trots svårigheterna nådde vi målet.'],
        ['En cambio, otros prefieren estudiar en grupo.', 'Däremot föredrar andra att studera i grupp.'],
        ['Además, es importante escuchar a los demás.', 'Dessutom är det viktigt att lyssna på andra.'],
        ['Creo que la tecnología tiene ventajas e inconvenientes.', 'Jag tycker att tekniken har fördelar och nackdelar.'],
        ['Si tuviera más tiempo, aprendería otro idioma.', 'Om jag hade mer tid skulle jag lära mig ett annat språk.'],
        ['En mi opinión, el esfuerzo da resultados.', 'Enligt min åsikt ger ansträngning resultat.'],
      ],
      g: [
        {
          title: 'Konditionalis',
          rule: 'Konditionalis bildas med infinitiv + ändelser: hablaría, hablarías, hablaría. Den används för artiga önskemål och hypotetiska resonemang.',
          examples: [['me gustaría viajar', 'jag skulle vilja resa'], ['podríamos empezar', 'vi skulle kunna börja'], ['deberías descansar', 'du borde vila']],
        },
        {
          title: 'Villkorliga satser med si',
          rule: 'Verkliga villkor: si tengo tiempo, voy. Hypotetiska villkor: si tuviera tiempo, iría. Tempusvalet visar om villkoret är realistiskt eller inte.',
          examples: [['si tengo tiempo, voy', 'om jag har tid går jag'], ['si tuviera tiempo, iría', 'om jag hade tid skulle jag gå']],
        },
      ],
      v: [
        { inf: 'poder', sv: 'kunna', forms: [['podría', 'jag skulle kunna'], ['podrías', 'du skulle kunna'], ['podríamos', 'vi skulle kunna']] },
        { inf: 'deber', sv: 'böra', forms: [['debería', 'jag borde'], ['deberías', 'du borde'], ['deberíamos', 'vi borde']] },
        { inf: 'conseguir', sv: 'lyckas', forms: [['consigo', 'jag lyckas'], ['consigues', 'du lyckas'], ['consigue', 'han/hon lyckas']] },
      ],
      r: {
        title: 'Aprender idiomas hoy',
        text: ['Hoy en día mucha gente aprende idiomas con aplicaciones y vídeos.', 'En mi opinión, la tecnología tiene ventajas: puedes practicar cuando quieras y escuchar diferentes acentos.', 'Sin embargo, también tiene inconvenientes, porque hablar con personas reales sigue siendo necesario.', 'Por lo tanto, deberíamos combinar las herramientas digitales con conversaciones cara a cara.'],
        sv: ['Idag lär sig många språk med appar och videor.', 'Enligt min åsikt har tekniken fördelar: du kan öva när du vill och lyssna på olika accenter.', 'Däremot har den också nackdelar, eftersom det fortfarande är nödvändigt att prata med riktiga människor.', 'Därför borde vi kombinera digitala verktyg med samtal ansikte mot ansikte.'],
        questions: [
          { q: 'Vilken fördel nämns med tekniken?', options: ['Man kan öva när man vill', 'Man behöver inte lära sig grammatik', 'Det är alltid gratis', 'Man slipper prata'], answer: 0 },
          { q: 'Vad föreslår texten?', options: ['Kombinera appar med riktiga samtal', 'Sluta använda appar', 'Bara läsa böcker', 'Sluta prata med folk'], answer: 0 },
        ],
      },
      d: {
        title: 'Diskussion om mobilen i skolan',
        lines: [
          ['Ana', '¿Crees que deberíamos usar el móvil en clase?', 'Tycker du att vi borde använda mobilen i klassrummet?'],
          ['Luis', 'Podríamos usarlo para buscar información, pero distrae mucho.', 'Vi skulle kunna använda den för att söka information, men den distraherar mycket.'],
          ['Ana', 'Estoy de acuerdo. Además, hay otras herramientas.', 'Jag håller med. Dessutom finns det andra verktyg.'],
          ['Luis', 'En cambio, algunos profesores lo usan bien.', 'Däremot använder vissa lärare den bra.'],
          ['Ana', 'Entonces la solución es tener reglas claras.', 'Då är lösningen att ha tydliga regler.'],
          ['Luis', 'Sí, y aprender a concentrarnos.', 'Ja, och lära oss att koncentrera oss.'],
        ],
      },
      pr: [
        ['konditionalis', 'Ändelsen -ía har betoning på i: ha-bla-RÍ-a.'],
        ['vokalmöte', 'När två vokaler möts kan de smältas samman i tal: "de acuerdo" låter ofta som "dacuerdo".'],
        ['sje-ljud', 'I stora delar av Spanien uttalas j och ge/gi som ett hårt sje-ljud.'],
      ],
      c: [
        ['Digitala klassrum', 'Många spanska skolor har regler för mobiltelefoner, och reglerna skiljer sig mellan regioner.'],
        ['Språk och identitet', 'Regionala språk som katalanska och galiciska har officiell status i sina regioner.'],
        ['Ungdomskultur', 'Musik, idrott och sociala medier präglar ungas vardag i hela det spansktalande området.'],
      ],
      pit: [
        ['Att konditionalis är samma sak som futurum.', 'Konditionalis uttrycker hypotetiska eller artiga handlingar, futurum uttrycker framtid.'],
        ['Att "si" alltid tar konditionalis.', 'Verkliga villkor tar presens + presens/futurum. Konditionalis används i hypotetiska villkor.'],
        ['Att man kan argumentera utan bindeord.', 'Bindeord som sin embargo och por lo tanto visar hur argumenten hänger ihop och behövs för tydlighet.'],
      ],
      wr: [
        ['Skriv en argumenterande text om teknik i skolan.', 'En mi opinión, la tecnología puede ayudar en clase, aunque también distrae. Podríamos usarla con reglas claras. Además, deberíamos combinar las herramientas digitales con conversaciones reales.'],
        ['Skriv ett brev till en vän där du föreslår hur ni kan träna språk tillsammans.', 'Hola Ana: ¿qué te parece si practicamos español una vez por semana? Podríamos ver una serie y hablar de ella. Además, deberíamos escribir pequeños textos. ¿Qué opinas?'],
      ],
    },

    fordj1: {
      w: [
        ['aunque', 'även om'], ['mientras', 'medan'], ['por lo tanto', 'därför'],
        ['en resumen', 'sammanfattningsvis'], ['cabe destacar', 'det är värt att nämna'],
        ['desigualdad', 'ojämlikhet'], ['participación', 'deltagande'], ['derechos', 'rättigheter'],
        ['libertad', 'frihet'], ['identidad', 'identitet'], ['migración', 'migration'],
        ['sostenible', 'hållbar'], ['consumo', 'konsumtion'], ['influencia', 'inflytande'],
        ['tradición', 'tradition'], ['costumbre', 'sedvänja'], ['valor', 'värde'],
        ['riesgo', 'risk'], ['ventaja', 'fördel'], ['retos', 'utmaningar'],
      ],
      p: [
        ['Cabe destacar que la participación juvenil ha aumentado.', 'Det är värt att nämna att ungas deltagande har ökat.'],
        ['Aunque hay avances, la desigualdad sigue siendo un reto.', 'Även om det finns framsteg är ojämlikheten fortfarande en utmaning.'],
        ['Mientras algunos defienden el consumo local, otros prefieren lo barato.', 'Medan några förespråkar lokal konsumtion föredrar andra det billiga.'],
        ['En resumen, el debate es complejo.', 'Sammanfattningsvis är debatten komplex.'],
        ['Los derechos y las obligaciones van juntos.', 'Rättigheter och skyldigheter hör ihop.'],
        ['La migración influye en la identidad cultural.', 'Migration påverkar den kulturella identiteten.'],
        ['Es necesario un desarrollo sostenible.', 'En hållbar utveckling är nödvändig.'],
        ['La tradición no es estática, cambia con la sociedad.', 'Traditionen är inte statisk, den förändras med samhället.'],
      ],
      g: [
        {
          title: 'Subjuntivo: önskan och värdering',
          rule: 'Subjuntivo används efter uttryck för vilja, känsla och värdering: quiero que vengas, es importante que estudies. Formen skiljer sig från indikativ och måste tränas separat.',
          examples: [['quiero que vengas', 'jag vill att du kommer'], ['es importante que estudies', 'det är viktigt att du studerar'], ['espero que estés bien', 'jag hoppas att du mår bra']],
        },
        {
          title: 'Bisatser och bindeord',
          rule: 'Bindeord som aunque, mientras, puesto que och sin embargo bygger sammanhängande resonemang. Valet av bindeord visar om satsen är en motsättning, ett villkor eller en orsak.',
          examples: [['puesto que llueve, no salimos', 'eftersom det regnar går vi inte ut'], ['aunque sea difícil, lo intentaré', 'även om det är svårt ska jag försöka'], ['mientras esperamos, leemos', 'medan vi väntar läser vi']],
        },
      ],
      v: [
        { inf: 'querer', sv: 'vilja', forms: [['quiero', 'jag vill'], ['quieres', 'du vill'], ['quiere', 'han/hon vill']] },
        { inf: 'venir', sv: 'komma', forms: [['vengo', 'jag kommer'], ['vienes', 'du kommer'], ['viene', 'han/hon kommer']] },
        { inf: 'estar', sv: 'vara', forms: [['estoy', 'jag är'], ['estás', 'du är'], ['está', 'han/hon är']] },
      ],
      r: {
        title: 'Jóvenes y participación',
        text: ['En los últimos años ha aumentado la participación de los jóvenes en asociaciones y proyectos locales.', 'Cabe destacar que muchas iniciativas nacen en las redes sociales y después se convierten en acciones concretas.', 'Aunque algunos piensan que los jóvenes se interesan poco por la política, los datos muestran otra cosa.', 'En resumen, la participación juvenil es diversa y cambia de forma según el contexto.'],
        sv: ['De senaste åren har ungas deltagande i föreningar och lokala projekt ökat.', 'Det är värt att nämna att många initiativ föds i sociala medier och sedan blir konkreta handlingar.', 'Även om en del tror att unga intresserar sig lite för politik visar data något annat.', 'Sammanfattningsvis är ungas deltagande mångsidigt och ändrar form beroende på sammanhang.'],
        questions: [
          { q: 'Var föds många initiativ enligt texten?', options: ['I sociala medier', 'I riksdagen', 'I skolan', 'I kyrkan'], answer: 0 },
          { q: 'Vad visar data om ungas politiska intresse?', options: ['Att det är större än många tror', 'Att det helt försvunnit', 'Att det bara finns i Madrid', 'Att det inte går att mäta'], answer: 0 },
        ],
      },
      d: {
        title: 'Samtal om samhällsengagemang',
        lines: [
          ['Ana', '¿Crees que los jóvenes participan en la sociedad?', 'Tror du att unga deltar i samhället?'],
          ['Luis', 'Sí, aunque de formas diferentes. Por ejemplo, en redes sociales.', 'Ja, men på andra sätt. Till exempel i sociala medier.'],
          ['Ana', 'Es importante que sepamos expresar nuestras opiniones.', 'Det är viktigt att vi kan uttrycka våra åsikter.'],
          ['Luis', 'Estoy de acuerdo. Puesto que vivimos en democracia, debemos participar.', 'Jag håller med. Eftersom vi lever i demokrati måste vi delta.'],
          ['Ana', 'Mientras algunos firman peticiones, otros organizan eventos.', 'Medan några skriver under namninsamlingar organiserar andra evenemang.'],
          ['Luis', 'En resumen, hay muchas maneras de implicarse.', 'Sammanfattningsvis finns det många sätt att engagera sig.'],
        ],
      },
      pr: [
        ['subjuntivo', 'Subjuntivo-former har ofta andra vokaler än indikativ: hablo → hable, tengo → tenga.'],
        ['accentregler', 'Ord som slutar på vokal har betoning på näst sista stavelsen om inget annat markeras.'],
        ['intonation i bisatser', 'Bisatser har ofta lägre röstläge och snabbare tempo än huvudsatsen.'],
      ],
      c: [
        ['Föreningsliv', 'Asociaciones och lokala föreningar är en viktig del av det spanska samhället, särskilt i mindre städer.'],
        ['Demokrati', 'Spanien har ett parlamentariskt system med regioner som har olika grad av självstyre.'],
        ['Hållbarhet', 'Frågor om vatten, jordbruk och turism är centrala i debatten om hållbar utveckling i Spanien.'],
      ],
      pit: [
        ['Att subjuntivo bara används i formella texter.', 'Subjuntivo används i vardagligt tal efter vilja, känsla och värdering.'],
        ['Att bindeord kan bytas utan att betydelsen ändras.', 'Bindeord signalerar olika relationer: orsak, motsättning, villkor.'],
        ['Att en tradition är oförändrad.', 'Traditioner förändras och blandas, och detsamma gäller språkbruket.'],
      ],
      wr: [
        ['Skriv en kort utredande text om ungas samhällsengagemang.', 'En los últimos años, la participación de los jóvenes ha cambiado. Cabe destacar que muchas iniciativas nacen en redes sociales. Aunque algunos creen que los jóvenes no se interesan, los datos muestran lo contrario. En resumen, hay muchas formas de participar.'],
        ['Skriv ett debattinlägg om hållbar konsumtion.', 'En mi opinión, debemos consumir de forma más sostenible. Aunque es difícil cambiar nuestras costumbres, es importante que pensemos en el futuro. Por lo tanto, deberíamos elegir productos locales y reducir el consumo.'],
      ],
    },

    fordj2: {
      w: [
        ['argumento', 'argument'], ['contraargumento', 'motargument'], ['postura', 'ständpunkt'],
        ['evidencia', 'belägg'], ['fuente', 'källa'], ['fiabilidad', 'tillförlitlighet'],
        ['prejuicio', 'fördom'], ['estereotipo', 'stereotyp'], ['diversidad', 'mångfald'],
        ['desigualdad', 'ojämlikhet'], ['política', 'politik'], ['ciudadanía', 'medborgarskap'],
        ['globalización', 'globalisering'], ['medio ambiente', 'miljö'], ['consumidor', 'konsument'],
        ['responsabilidad', 'ansvar'], ['alternativa', 'alternativ'], ['consecuencia', 'konsekvens'],
        ['a corto plazo', 'på kort sikt'], ['a largo plazo', 'på lång sikt'],
      ],
      p: [
        ['Por un lado, el turismo crea empleo.', 'Å ena sidan skapar turismen arbeten.'],
        ['Por otro lado, puede dañar el medio ambiente.', 'Å andra sidan kan den skada miljön.'],
        ['Los datos muestran que el consumo ha aumentado.', 'Data visar att konsumtionen har ökat.'],
        ['Hay que tener en cuenta otras perspectivas.', 'Man måste ta hänsyn till andra perspektiv.'],
        ['No estoy de acuerdo con esa afirmación.', 'Jag håller inte med om det påståendet.'],
        ['Esto tiene consecuencias a largo plazo.', 'Detta får konsekvenser på lång sikt.'],
        ['Es responsabilidad de todos cuidar el entorno.', 'Det är allas ansvar att vårda miljön.'],
        ['En conclusión, necesitamos soluciones sostenibles.', 'Sammanfattningsvis behöver vi hållbara lösningar.'],
      ],
      g: [
        {
          title: 'Relativa satser',
          rule: 'Relativa satser inleds med que, quien, donde eller cuyo och bygger ut ett substantiv: las personas que viven aquí. De används för att variera meningsbyggnaden i argumenterande text.',
          examples: [['las personas que viven aquí', 'människorna som bor här'], ['la ciudad donde nací', 'staden där jag föddes'], ['el problema que discutimos', 'problemet som vi diskuterar']],
        },
        {
          title: 'Passiv och opersonliga uttryck',
          rule: 'Opersonliga uttryck som "se dice que" och "hay que" gör texten mer formell och flyttar fokus från avsändaren.',
          examples: [['se dice que el precio subirá', 'det sägs att priset kommer att stiga'], ['hay que reducir el consumo', 'man måste minska konsumtionen'], ['se puede mejorar', 'det kan förbättras']],
        },
      ],
      v: [
        { inf: 'decir', sv: 'säga', forms: [['digo', 'jag säger'], ['dices', 'du säger'], ['dice', 'han/hon säger']] },
        { inf: 'poder', sv: 'kunna', forms: [['puedo', 'jag kan'], ['puedes', 'du kan'], ['se puede', 'man kan']] },
        { inf: 'tener', sv: 'ha', forms: [['tengo', 'jag har'], ['tienes', 'du har'], ['hay que', 'man måste']] },
      ],
      r: {
        title: 'Turismo y sostenibilidad',
        text: ['El turismo es una de las principales fuentes de ingresos en muchas regiones de España.', 'Por un lado, crea empleo y mejora las infraestructuras; por otro lado, puede dañar el medio ambiente y aumentar los precios de la vivienda.', 'Los datos muestran que algunas ciudades han limitado el número de turistas.', 'En conclusión, necesitamos soluciones sostenibles que tengan en cuenta a los habitantes.'],
        sv: ['Turismen är en av de viktigaste inkomstkällorna i många regioner i Spanien.', 'Å ena sidan skapar den arbeten och förbättrar infrastrukturen; å andra sidan kan den skada miljön och höja bostadspriserna.', 'Data visar att några städer har begränsat antalet turister.', 'Sammanfattningsvis behöver vi hållbara lösningar som tar hänsyn till invånarna.'],
        questions: [
          { q: 'Vilken nackdel nämns med turismen?', options: ['Den kan skada miljön och höja bostadspriser', 'Den ger inga arbeten', 'Den minskar befolkningen', 'Den stänger skolor'], answer: 0 },
          { q: 'Vad har vissa städer gjort?', options: ['Begränsat antalet turister', 'Byggt fler hotell', 'Sänkt skatterna', 'Stängt stränder'], answer: 0 },
        ],
      },
      d: {
        title: 'Debatt om turism',
        lines: [
          ['Ana', '¿Crees que el turismo es positivo para la ciudad?', 'Tycker du att turismen är positiv för staden?'],
          ['Luis', 'Por un lado sí, porque crea empleo. Por otro lado, sube el precio de la vivienda.', 'Å ena sidan ja, eftersom den skapar arbeten. Å andra sidan höjer den bostadspriserna.'],
          ['Ana', 'Los datos muestran que mucha gente se ha mudado.', 'Data visar att många har flyttat.'],
          ['Luis', 'Entonces hay que buscar alternativas sostenibles.', 'Då måste man söka hållbara alternativ.'],
          ['Ana', 'Estoy de acuerdo, pero es responsabilidad de todos.', 'Jag håller med, men det är allas ansvar.'],
          ['Luis', 'En conclusión, necesitamos reglas claras.', 'Sammanfattningsvis behöver vi tydliga regler.'],
        ],
      },
      pr: [
        ['relativa satser', 'Relativa satser uttalas ofta i ett sammanhang utan paus: "las personas que viven aquí".'],
        ['opersonligt se', '"Se dice" uttalas som ett ord, med betoning på DI: se-DI-ce.'],
        ['formellt tal', 'I formella sammanhang undviks utfyllnadsord och talspråkliga förkortningar.'],
      ],
      c: [
        ['Turism', 'Turismen står för en stor del av Spaniens ekonomi, men debatten om massturism har blivit starkare.'],
        ['Bostadsmarknad', 'I städer som Barcelona och Madrid har bostadspriserna stigit kraftigt, vilket påverkar unga särskilt hårt.'],
        ['Medier', 'Spanska medier har starka regionala variationer, och nyhetsbilden kan skilja sig mellan regioner.'],
      ],
      pit: [
        ['Att en källa är trovärdig bara för att den är känd.', 'Källans syfte, avsändare och belägg måste granskas oavsett hur känd den är.'],
        ['Att "por un lado" och "por otro lado" betyder samma sak.', 'De markerar två sidor av samma fråga och behövs för att väga argument mot varandra.'],
        ['Att opersonliga uttryck är onödiga.', 'De används för att skriva formellt och för att undvika att peka ut en person.'],
      ],
      wr: [
        ['Skriv en argumenterande text om turismens effekter i en stad.', 'El turismo tiene ventajas e inconvenientes. Por un lado, crea empleo; por otro lado, puede dañar el medio ambiente. Los datos muestran que los precios de la vivienda han subido. En conclusión, necesitamos soluciones sostenibles.'],
        ['Skriv en utredande text om källkritik i sociala medier.', 'Hoy en día recibimos mucha información en las redes sociales. Es importante comprobar la fuente y los datos. Se dice que los jóvenes leen poco, pero los datos muestran otra cosa. En resumen, hay que pensar antes de compartir.'],
      ],
    },

    fordj3: {
      w: [
        ['matiz', 'nyans'], ['registro', 'register'], ['metáfora', 'metafor'], ['ironía', 'ironi'],
        ['narrador', 'berättare'], ['personaje', 'personage'], ['trama', 'handling'],
        ['época', 'epok'], ['corriente', 'strömning'], ['obra', 'verk'], ['autor', 'författare'],
        ['sociedad', 'samhälle'], ['debate', 'debatt'], ['discurso', 'diskurs'],
        ['identidad', 'identitet'], ['pertenencia', 'tillhörighet'], ['exilio', 'exil'],
        ['memoria', 'minne'], ['compromiso', 'engagemang'], ['libertad de expresión', 'yttrandefrihet'],
      ],
      p: [
        ['El autor utiliza la ironía para criticar la sociedad.', 'Författaren använder ironi för att kritisera samhället.'],
        ['La novela refleja el conflicto entre tradición y modernidad.', 'Romanen speglar konflikten mellan tradition och modernitet.'],
        ['El narrador no es fiable, lo que obliga al lector a interpretar.', 'Berättaren är inte tillförlitlig, vilket tvingar läsaren att tolka.'],
        ['Cabe interpretar el final de varias maneras.', 'Slutet kan tolkas på flera sätt.'],
        ['La memoria histórica sigue siendo un tema central.', 'Det historiska minnet är fortfarande ett centralt tema.'],
        ['A mi juicio, el texto invita a la reflexión.', 'Enligt min bedömning inbjuder texten till reflektion.'],
        ['Se trata de una cuestión de libertad de expresión.', 'Det handlar om en fråga om yttrandefrihet.'],
        ['En definitiva, la obra cuestiona nuestras certezas.', 'I slutändan ifrågasätter verket våra säkerheter.'],
      ],
      g: [
        {
          title: 'Preteritum subjuntivo och nyanser',
          rule: 'Preteritum subjuntivo (hablara/hablase) används i hypotetiska och artiga sammanhang: si tuviera tiempo, leería más. Formerna ger texten precision och variation.',
          examples: [['si tuviera tiempo, leería más', 'om jag hade tid skulle jag läsa mer'], ['como si nada hubiera pasado', 'som om ingenting hade hänt'], ['quisiera añadir algo', 'jag skulle vilja tillägga något']],
        },
        {
          title: 'Stil och register',
          rule: 'Formellt register använder fullständiga meningar, opersonliga uttryck och precisa bindeord. Informellt register använder kortare meningar, talspråk och direkta tilltal.',
          examples: [['no obstante, los datos indican lo contrario', 'icke desto mindre visar data motsatsen'], ['oye, ¿y tú qué piensas?', 'hördu, vad tycker du?']],
        },
      ],
      v: [
        { inf: 'tener', sv: 'ha', forms: [['tuviera', 'jag hade (hypotetiskt)'], ['tuvieras', 'du hade'], ['tuviera', 'han/hon hade']] },
        { inf: 'hablar', sv: 'tala', forms: [['hablara', 'jag talade (hypotetiskt)'], ['hablaras', 'du talade'], ['hablara', 'han/hon talade']] },
        { inf: 'querer', sv: 'vilja', forms: [['quisiera', 'jag skulle vilja'], ['quisieras', 'du skulle vilja'], ['quisiera', 'han/hon skulle vilja']] },
      ],
      r: {
        title: 'La memoria en la literatura',
        text: ['En la literatura española contemporánea, la memoria histórica es un tema recurrente.', 'Muchas novelas exploran cómo las familias transmiten recuerdos y silencios de una generación a otra.', 'El narrador no siempre es fiable: a veces omite información y obliga al lector a construir el sentido.', 'Cabe interpretar estas obras como una invitación a reflexionar sobre la libertad de expresión y la identidad.'],
        sv: ['I den samtida spanska litteraturen är det historiska minnet ett återkommande tema.', 'Många romaner undersöker hur familjer för vidare minnen och tystnader från en generation till en annan.', 'Berättaren är inte alltid tillförlitlig: ibland utelämnar hen information och tvingar läsaren att bygga betydelsen.', 'Dessa verk kan tolkas som en inbjudan att reflektera över yttrandefrihet och identitet.'],
        questions: [
          { q: 'Vilket tema är återkommande?', options: ['Historiskt minne', 'Rymden', 'Ekonomi', 'Sport'], answer: 0 },
          { q: 'Vad gör den opålitlige berättaren?', options: ['Utelämnar information', 'Förklarar allt', 'Skriver i jagform', 'Använder bara dialog'], answer: 0 },
        ],
      },
      d: {
        title: 'Litteratursamtal',
        lines: [
          ['Ana', '¿Qué te pareció el final de la novela?', 'Vad tyckte du om romanens slut?'],
          ['Luis', 'Me pareció ambiguo. El narrador no es fiable.', 'Jag tyckte att det var tvetydigt. Berättaren är inte tillförlitlig.'],
          ['Ana', 'Cabe interpretarlo de varias maneras.', 'Det kan tolkas på flera sätt.'],
          ['Luis', 'A mi juicio, la autora critica el silencio familiar.', 'Enligt min bedömning kritiserar författaren familjens tystnad.'],
          ['Ana', 'Si tuviera que elegir una frase, elegiría la última.', 'Om jag måste välja en mening skulle jag välja den sista.'],
          ['Luis', 'En definitiva, es una obra que invita a pensar.', 'I slutändan är det ett verk som inbjuder till eftertanke.'],
        ],
      },
      pr: [
        ['preteritum subjuntivo', 'Ändelsen -ra har betoning på första stavelsen: ha-BLIE-ra, tu-VIE-ra.'],
        ['rytm i formellt tal', 'Formella anföranden har längre andningsgrupper och tydliga pauser vid bindeord.'],
        ['accentens betydelse', 'Accenten kan skilja ord: si (om) och sí (ja), el (den) och él (han).'],
      ],
      c: [
        ['Litteratur', 'Spansk litteratur rymmer allt från Cervantes till samtida författare som skriver om minne och identitet.'],
        ['Yttrandefrihet', 'Debatten om yttrandefrihet är livlig i det spansktalande området och knyter an till historia och demokrati.'],
        ['Regioner', 'Katalansk, galicisk och baskisk litteratur skrivs på egna språk och är en del av den kulturella mångfalden.'],
      ],
      pit: [
        ['Att en tolkning är samma sak som en åsikt.', 'En tolkning ska motiveras med belägg i texten, inte bara med tyckande.'],
        ['Att formellt språk alltid är bättre.', 'Registret ska passa situationen. Formellt språk i ett samtal kan låta stelt.'],
        ['Att subjuntivo är en ren grammatisk detalj.', 'Subjuntivo bär betydelse: önskan, hypotetiska villkor och värdering.'],
      ],
      wr: [
        ['Skriv en kort litterär analys av ett tema i en text du läst.', 'En la novela, la memoria histórica es un tema central. El narrador no es fiable y omite información. Cabe interpretar el final como una crítica al silencio familiar. En definitiva, la obra invita a reflexionar sobre la identidad.'],
        ['Skriv en argumenterande text om yttrandefrihetens gränser.', 'La libertad de expresión es un derecho fundamental, aunque tiene límites. A mi juicio, debemos distinguir entre crítica y ataque. Si queremos una sociedad abierta, necesitamos debatir con respeto y con datos.'],
      ],
    },
  },
};
