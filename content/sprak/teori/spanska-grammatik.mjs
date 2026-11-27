// Spanska – grammatik, tre progressionssteg.
// Varje lektion följer teoridelens tio delar: introduktion, grundförklaring,
// regler, exempel, jämförelser, misstag, undantag, ordförråd, praktisk
// användning och sammanfattning.

import { lesson } from './helpers.mjs';

export const spanskaGrammatik = [
  lesson('grammatik', 'nyb1', {
    slug: 'grunder',
    title: 'Grunderna: genus, artiklar och presens',
    description: 'Genus, bestämd och obestämd artikel, personliga pronomen och presens av regelbundna verb – så bygger du dina första spanska meningar.',
    intro: 'Spanska meningar byggs kring verbet. Verbet berättar vem som gör något och när, artikeln berättar om substantivet är maskulinum eller femininum, och ordföljden är fast nog att du kan säga mycket med litet ordförråd. Den här lektionen ger dig de tre systemen tillsammans, eftersom de används samtidigt i varje mening du säger.',
    goals: [
      'Känna igen maskulinum och femininum och välja rätt artikel.',
      'Böja regelbundna verb i presens och förstå vad ändelsen säger.',
      'Bygga egna påståenden, frågor och nekan­de meningar.',
      'Skilja på ser, estar och tener i de vanligaste betydelserna.',
    ],
    explain: [
      'Spanska substantiv har genus: maskulinum eller femininum. Genus är inte samma sak som biologiskt kön – bordet är maskulinum och huset femininum. Artikeln måste följa genus: el libro men la casa. Genus syns ofta på ändelsen, men det finns så många undantag att du alltid lär in ordet tillsammans med sin artikel.',
      'Verbet ändras efter person. hablar (tala) blir hablo när jag talar, hablas när du talar och habla när han eller hon talar. Eftersom ändelsen redan visar personen behöver du oftast inte skriva yo, tú eller él. Pronomenet används när du vill betona eller ställa något i kontrast: Yo soy de Suecia, pero ella es de España.',
      'Påståenden har subjekt före verb: Mi hermana estudia español. Frågor behöver inga nya ord – du kan behålla ordföljden och bara lägga till ¿ … ? samt höja intonationen i tal. Nekan sätts med no direkt före det böjda verbet: No hablo francés. Viktigt: spanska använder inte dubbel nekan som svenskan gör.',
    ],
    rules: [
      {
        title: 'Genus och bestämd artikel',
        text: 'Maskulina substantiv tar el i singular och los i plural. Feminina tar la och las. Den obestämda artikeln är un eller una, i plural unos eller unas. Lär alltid ordet med artikel: el libro, la mesa.',
        examples: [['el libro', 'boken'], ['la casa', 'huset'], ['los libros', 'böckerna'], ['una escuela', 'en skola']],
      },
      {
        title: 'Presens av regelbundna verb',
        text: 'Verb på -ar tar -o, -as, -a, -amos, -áis, -an. Verb på -er tar -o, -es, -e, -emos, -éis, -en. Verb på -ir tar -o, -es, -e, -imos, -ís, -en. Ändelsen visar person och numerus, därför kan pronomenet utelämnas.',
        examples: [['yo hablo', 'jag talar'], ['tú comes', 'du äter'], ['ella vive', 'hon bor'], ['nosotros estudiamos', 'vi studerar']],
      },
      {
        title: 'Frågor och nekan',
        text: 'Frågor inramas med ¿ och ?. Ordföljden kan vara densamma som i ett påstående; frågetecknen och intonationen visar att det är en fråga. Nekan bildas med no före det böjda verbet, aldrig med två nekan samtidigt.',
        examples: [['¿Hablas español?', 'Talar du spanska?'], ['No hablo francés.', 'Jag talar inte franska.'], ['¿Dónde vives?', 'Var bor du?']],
      },
      {
        title: 'ser, estar och tener',
        text: 'ser används om identitet, ursprung och egenskaper. estar används om tillstånd och plats. tener används om ägande och om ålder – man ”har” år på spanska.',
        examples: [['Soy profesor.', 'Jag är lärare.'], ['Estoy cansado.', 'Jag är trött.'], ['Tengo catorce años.', 'Jag är fjorton år.']],
      },
    ],
    tables: [
      {
        title: 'Artiklar i singular och plural',
        head: ['', 'Maskulinum', 'Femininum'],
        rows: [
          ['Obestämd singular', 'un libro', 'una casa'],
          ['Bestämd singular', 'el libro', 'la casa'],
          ['Obestämd plural', 'unos libros', 'unas casas'],
          ['Bestämd plural', 'los libros', 'las casas'],
        ],
        note: 'Plural bildas oftast med -s. Ord som slutar på konsonant tar -es: la ciudad → las ciudades.',
      },
      {
        title: 'Presens: hablar, comer och vivir',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablo', 'como', 'vivo'],
          ['tú', 'hablas', 'comes', 'vives'],
          ['él / ella / usted', 'habla', 'come', 'vive'],
          ['nosotros', 'hablamos', 'comemos', 'vivimos'],
          ['vosotros', 'habláis', 'coméis', 'vivís'],
          ['ellos / ellas / ustedes', 'hablan', 'comen', 'viven'],
        ],
        note: 'Tabellen visar hela mönstret. Lär dig ändelserna som en grupp, inte som sex lösa former.',
      },
      {
        title: 'Tre verb du inte kan undvika',
        head: ['Verb', 'yo', 'tú', 'él / ella'],
        rows: [
          ['ser (vara)', 'soy', 'eres', 'es'],
          ['estar (vara, befinna sig)', 'estoy', 'estás', 'está'],
          ['tener (ha)', 'tengo', 'tienes', 'tiene'],
        ],
        note: 'De här verben är oregelbundna redan i presens och måste läras utantill.',
      },
    ],
    examples: [
      { target: 'Soy de Suecia.', sv: 'Jag kommer från Sverige.', why: 'ser används om ursprung. yo utelämnas eftersom soy redan visar första person.', note: 'Uttalet av soy är ett enda stavelse med diftong.' },
      { target: 'Tengo catorce años.', sv: 'Jag är fjorton år.', why: 'Ålder uttrycks med tener, alltså ”jag har fjorton år”.', note: 'Vanligt elevfel: soy catorce años.' },
      { target: 'Mi hermana estudia en Madrid.', sv: 'Min syster studerar i Madrid.', why: 'estudiar är ett -ar-verb. estudia är tredje person singular.', note: 'mi är possessivt pronomen och ändras inte efter genus här.' },
      { target: '¿Dónde vives?', sv: 'Var bor du?', why: 'vivir är ett -ir-verb. vives är andra person singular.', note: 'Frågeordet står först och verbet följer direkt.' },
      { target: 'No me gusta el café.', sv: 'Jag tycker inte om kaffe.', why: 'no står före verbet. gustar betyder ordagrant ”behaga”, så kaffet är subjekt.', note: 'Därför blir det me gusta, inte yo gusto.' },
      { target: 'Los libros son nuevos.', sv: 'Böckerna är nya.', why: 'Bestämd plural los, och adjektivet kongruerar i plural: nuevos.', note: 'Adjektivets ändelse följer substantivets genus och numerus.' },
      { target: 'La escuela es grande.', sv: 'Skolan är stor.', why: 'la markerar femininum. grande har samma form för båda genus.', note: 'Vissa adjektiv, som grande och difícil, ändras inte efter genus.' },
      { target: '¿Tienes un bolígrafo?', sv: 'Har du en penna?', why: 'un är obestämd artikel maskulinum. Frågan har samma ordföljd som ett påstående.', note: 'Tienes har diftong: e → ie när verbet betonas.' },
    ],
    compare: {
      title: 'ser eller estar?',
      text: 'Båda översätts ofta med ”vara”, men de beskriver olika saker. ser handlar om vad något är, estar om hur något är eller var det finns. Jämför meningarna och lägg märke till att adjektivets betydelse kan ändras.',
      rows: [
        ['Soy profesor.', 'Jag är lärare.', 'Yrke och identitet → ser'],
        ['Estoy cansado.', 'Jag är trött.', 'Tillfälligt tillstånd → estar'],
        ['Madrid está en España.', 'Madrid ligger i Spanien.', 'Plats → estar'],
        ['Es una ciudad grande.', 'Det är en stor stad.', 'Egenskap → ser'],
        ['Está guapa hoy.', 'Hon är snygg i dag.', 'Tillfälligt utseende → estar'],
      ],
    },
    why: 'Reglerna hänger ihop. Verbändelsen bär personen, artikeln bär genus och numerus, och ordföljden är stabil nog att du kan bygga nya meningar genom att byta ut ord. När du kan de tre systemen kan du säga hundratals saker med ett litet ordförråd – det är därför de kommer först.',
    mistakes: [
      { wrong: 'Yo soy doce años.', right: 'Tengo doce años.', why: 'Ålder uttrycks med tener. ser skulle beskriva en identitet, inte en ålder.' },
      { wrong: 'La problema es difícil.', right: 'El problema es difícil.', why: 'problema är maskulinum trots att det slutar på -a, eftersom det kommer från grekiskan.' },
      { wrong: 'No hablo no español.', right: 'No hablo español.', why: 'Spanska använder ett enda no före verbet. Dubbel nekan hör till svenskan, inte spanskan.' },
      { wrong: 'El casa es bonita.', right: 'La casa es bonita.', why: 'casa är femininum och tar la. Då blir också adjektivet bonita.' },
    ],
    exceptions: [
      'Ord på -ma från grekiskan är ofta maskulina: el problema, el tema, el idioma, el sistema.',
      'Ord på -dad, -ción, -tad och -umbre är feminina: la ciudad, la información, la libertad, la costumbre.',
      'Framför ett betonat a-ljud används el även för feminina ord: el agua. Plural blir las aguas.',
    ],
    vocab: [
      ['hola', 'hej'], ['me llamo', 'jag heter'], ['soy de', 'jag kommer från'], ['tengo', 'jag har'],
      ['años', 'år'], ['hermano', 'bror'], ['hermana', 'syster'], ['escuela', 'skola'],
      ['libro', 'bok'], ['trabajo', 'arbete'], ['vivo', 'jag bor'], ['gracias', 'tack'],
    ],
    dialogue: {
      title: 'Första dagen i skolan',
      lines: [
        ['Ana', '¡Hola! Me llamo Ana. ¿Cómo te llamas?', 'Hej! Jag heter Ana. Vad heter du?'],
        ['Luis', 'Hola, Ana. Soy Luis. ¿De dónde eres?', 'Hej, Ana. Jag är Luis. Var kommer du från?'],
        ['Ana', 'Soy de Suecia. Tengo catorce años.', 'Jag kommer från Sverige. Jag är fjorton år.'],
        ['Luis', 'Yo tengo quince. ¿Estudias español?', 'Jag är femton. Studerar du spanska?'],
        ['Ana', 'Sí, estudio español en la escuela.', 'Ja, jag studerar spanska i skolan.'],
        ['Luis', '¡Qué bien! Nosotros estudiamos inglés.', 'Vad kul! Vi studerar engelska.'],
      ],
      note: 'Lägg märke till att yo bara används när talaren vill betona: ”Yo tengo quince” ställer sig i kontrast till Ana.',
    },
    practice: [
      { task: 'Presentera dig med namn, ålder och ursprung.', model: 'Me llamo Elin. Tengo trece años y soy de Suecia.' },
      { task: 'Berätta vad du studerar och var du bor.', model: 'Estudio español en la escuela. Vivo en una ciudad pequeña.' },
    ],
    summary: [
      'Substantiv har genus, och artikeln måste stämma: el/la och un/una.',
      'Verbets ändelse visar person: hablo, hablas, habla, hablamos …',
      'ser används om identitet, estar om tillstånd och plats, tener om ålder och ägande.',
      'Frågor får ¿ … ? och nekan sätts med no före verbet.',
    ],
    apply: [
      'Skriv fem meningar om din familj och kontrollera artikeln framför varje substantiv.',
      'Gör om fem av meningarna i tabellen till första person plural (vi).',
      'Spela in dialogen högt och byt sedan ut namn, ålder och land.',
    ],
  }),

  lesson('grammatik', 'forts1', {
    slug: 'tempus',
    title: 'Dåtid, framtid och objektpronomen',
    description: 'Pretérito perfecto, indefinido och imperfecto – när de används och hur de skiljs åt – plus futurum och pronomen för objekt.',
    intro: 'Nu ska du kunna berätta om sådant som har hänt och sådant som ska hända. Spanska har flera dåtidsformer, och valet mellan dem handlar inte om vilken som är svårast utan om hur talaren ser händelsen: som en avslutad punkt, som en bakgrund eller som något som fortfarande hör till nuet.',
    goals: [
      'Bilda pretérito perfecto, indefinido och imperfecto.',
      'Välja rätt dåtid utifrån tidsuttryck och hur händelsen presenteras.',
      'Uttrycka framtid med ir a + infinitiv och futuro simple.',
      'Ersätta direkt och indirekt objekt med pronomen.',
    ],
    explain: [
      'Pretérito perfecto bildas med haber i presens och participio: he hablado, has comido, ha vivido. Det används när tidsramen fortfarande pågår – i dag, den här veckan, i ditt liv – och ofta tillsammans med hoy, esta semana, ya, todavía no eller alguna vez. Pretérito indefinido är den avslutade dåtiden: hablé, comiste, vivió. Den används om något som hände vid en bestämd, avslutad tidpunkt: ayer, en 2019, el lunes.',
      'Imperfecto beskriver hur det var, vad som brukade hända och vad som pågick när något annat hände: hablaba, comía, vivía. I en berättelse ger indefinido händelserna som för handlingen framåt, medan imperfecto målar bakgrunden. Jämför: Leía cuando sonó el teléfono – jag satt och läste när telefonen ringde. Läsandet pågick, ringandet hände.',
      'Framtid uttrycks på två sätt. ir a + infinitiv används om planer och nära framtid: Voy a estudiar esta tarde. Futuro simple, med ändelserna -é, -ás, -á, -emos, -éis, -án på infinitiven, används om förutsägelser och mer formell framtid: Mañana lloverá. Objektpronomen står före det böjda verbet, men hängs efter infinitiv och imperativ: La compré ayer, Quiero verla.',
    ],
    rules: [
      {
        title: 'Pretérito perfecto',
        text: 'haber i presens + participio. Participio bildas med -ado för -ar och -ido för -er/-ir. Oregelbundna participier måste läras separat: hecho, dicho, visto, escrito, puesto, vuelto.',
        examples: [['he comido', 'jag har ätit'], ['¿Has visto la película?', 'Har du sett filmen?'], ['Todavía no hemos terminado.', 'Vi har inte avslutat än.']],
      },
      {
        title: 'Indefinido eller imperfecto',
        text: 'Indefinido berättar vad som hände och för handlingen framåt. Imperfecto beskriver hur det var, vad som brukade hända och vad som pågick. Tidsuttryck som ayer och en 2019 pekar på indefinido; todos los días och cuando era niño pekar på imperfecto.',
        examples: [['Ayer fui al cine.', 'I går gick jag på bio.'], ['Cuando era niño, vivía en Sevilla.', 'När jag var barn bodde jag i Sevilla.'], ['Leía cuando sonó el teléfono.', 'Jag läste när telefonen ringde.']],
      },
      {
        title: 'Futurum',
        text: 'ir a + infinitiv används om planer och nära framtid. Futuro simple lägger ändelserna -é, -ás, -á, -emos, -éis, -án på infinitiven och används om förutsägelser, löften och formell framtid.',
        examples: [['Voy a estudiar esta tarde.', 'Jag ska studera i eftermiddag.'], ['Mañana lloverá.', 'I morgon kommer det att regna.'], ['¿Vendrás a la fiesta?', 'Kommer du på festen?']],
      },
      {
        title: 'Objektpronomen',
        text: 'Direkt objekt ersätts med lo, la, los, las. Indirekt objekt ersätts med le eller les. Pronomenet står före det böjda verbet. Vid infinitiv och imperativ kan det hänga efter: verlo, dímelo.',
        examples: [['La compré ayer.', 'Jag köpte den i går.'], ['Le di el libro a Juan.', 'Jag gav boken till Juan.'], ['Quiero verlo.', 'Jag vill se den.']],
      },
    ],
    tables: [
      {
        title: 'Pretérito perfecto',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'he hablado', 'he comido', 'he vivido'],
          ['tú', 'has hablado', 'has comido', 'has vivido'],
          ['él / ella', 'ha hablado', 'ha comido', 'ha vivido'],
          ['nosotros', 'hemos hablado', 'hemos comido', 'hemos vivido'],
        ],
        note: 'Participiet ändras inte efter person. Det är haber som böjs.',
      },
      {
        title: 'Indefinido och imperfecto',
        head: ['Person', 'hablar (indefinido)', 'hablar (imperfecto)', 'comer (indefinido)'],
        rows: [
          ['yo', 'hablé', 'hablaba', 'comí'],
          ['tú', 'hablaste', 'hablabas', 'comiste'],
          ['él / ella', 'habló', 'hablaba', 'comió'],
          ['nosotros', 'hablamos', 'hablábamos', 'comimos'],
          ['ellos / ellas', 'hablaron', 'hablaban', 'comieron'],
        ],
        note: 'Lägg märke till accenterna: hablé och habló skiljer sig från presens hablo och habla.',
      },
      {
        title: 'Futuro simple',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablaré', 'comeré', 'viviré'],
          ['tú', 'hablarás', 'comerás', 'vivirás'],
          ['él / ella', 'hablará', 'comerá', 'vivirá'],
          ['nosotros', 'hablaremos', 'comeremos', 'viviremos'],
        ],
        note: 'Samma ändelser för alla tre verbgrupperna. Oregelbundna stammar: tendré, haré, podré, diré, vendré.',
      },
    ],
    examples: [
      { target: 'He estudiado español durante tres años.', sv: 'Jag har studerat spanska i tre år.', why: 'Perioden sträcker sig in i nuet, därför perfecto.', note: 'durante anger en period som ännu pågår.' },
      { target: 'Ayer comimos en un restaurante.', sv: 'I går åt vi på en restaurang.', why: 'Ayer är en avslutad tidpunkt, därför indefinido.', note: 'comimos är identisk med presensformen; sammanhanget avgör tempus.' },
      { target: 'Cuando vivía en Madrid, iba al gimnasio todos los días.', sv: 'När jag bodde i Madrid gick jag till gymmet varje dag.', why: 'Båda verben beskriver vanor och bakgrund, därför imperfecto.', note: 'När båda handlingarna är bakgrund används imperfecto genomgående.' },
      { target: 'De repente, alguien llamó a la puerta.', sv: 'Plötsligt knackade någon på dörren.', why: 'En avslutad händelse som avbryter bakgrunden, därför indefinido.', note: 'de repente är en typisk signal för indefinido.' },
      { target: 'Mañana vamos a visitar a mis abuelos.', sv: 'I morgon ska vi hälsa på mina morföräldrar.', why: 'ir a + infinitiv används om en planerad framtid.', note: 'a mis abuelos: prepositionen a krävs framför personobjekt.' },
      { target: 'Algún día viviré en otro país.', sv: 'Någon gång kommer jag att bo i ett annat land.', why: 'Futuro simple används om en framtidsvision utan bestämt datum.', note: 'algún día är en vanlig markör för futuro.' },
      { target: '¿La película? Ya la he visto.', sv: 'Filmen? Jag har redan sett den.', why: 'la ersätter película och står före he, som är det böjda verbet.', note: 'Även när objektet nämns först står pronomenet kvar i satsen.' },
      { target: 'Le expliqué la regla a mi hermano.', sv: 'Jag förklarade regeln för min bror.', why: 'le är indirekt objekt och kan följas av a mi hermano för tydlighet.', note: 'Spanska upprepar ofta det indirekta objektet med le + a + person.' },
    ],
    compare: {
      title: 'Indefinido och imperfecto i samma berättelse',
      text: 'Tänk dig en film: imperfecto är scenen, indefinido är händelserna i scenen. Samma yttre situation kan beskrivas på olika sätt beroende på vad talaren vill lyfta fram.',
      rows: [
        ['Ayer estudié tres horas.', 'I går studerade jag i tre timmar.', 'Avgränsad handling → indefinido'],
        ['Ayer estudiaba cuando me llamaste.', 'I går satt jag och studerade när du ringde.', 'Pågående bakgrund → imperfecto'],
        ['Fui a la escuela todos los días.', 'Jag gick till skolan varje dag.', 'Upprepad vana, men avslutad period → indefinido'],
        ['Iba a la escuela todos los días.', 'Jag brukade gå till skolan varje dag.', 'Vana sedd som bakgrund → imperfecto'],
      ],
    },
    why: 'Tempusvalet är ett val av perspektiv, inte bara en formfråga. Perfecto knyter händelsen till nuet, indefinido stänger den och imperfecto håller den öppen som bakgrund. När du förstår perspektivet blir det lättare att välja form än att försöka memorera långa listor av tidsuttryck.',
    mistakes: [
      { wrong: 'Ayer he ido al cine.', right: 'Ayer fui al cine.', why: 'Ayer är avslutad tid. Perfecto kräver en tidsram som fortfarande pågår.' },
      { wrong: 'Voy estudiar mañana.', right: 'Voy a estudiar mañana.', why: 'ir a + infinitiv kräver prepositionen a.' },
      { wrong: 'Le vi ayer.', right: 'Lo vi ayer.', why: 'Direkt objekt för maskulinum singular ersätts med lo. le hör till indirekt objekt.' },
      { wrong: 'Cuando era niño, he jugado al fútbol.', right: 'Cuando era niño, jugaba al fútbol.', why: 'Barndomen är en avslutad period med vanor, därför imperfecto – inte perfecto.' },
    ],
    exceptions: [
      'Oregelbundna participier: hecho, dicho, visto, escrito, puesto, vuelto, abierto, muerto, roto.',
      'Indefinido med rättstavningsändring för att behålla ljudet: llegué, comencé, busqué.',
      'ir, ser och ver har identiska former i indefinido: fui, fuiste, fue, fuimos, fuisteis, fueron.',
    ],
    vocab: [
      ['ayer', 'i går'], ['hoy', 'i dag'], ['mañana', 'i morgon'], ['todavía no', 'ännu inte'],
      ['ya', 'redan'], ['alguna vez', 'någon gång'], ['cuando era niño', 'när jag var barn'],
      ['de repente', 'plötsligt'], ['el fin de semana', 'helgen'], ['el año pasado', 'förra året'],
      ['la semana que viene', 'nästa vecka'], ['hace dos años', 'för två år sedan'],
    ],
    dialogue: {
      title: 'Vad gjorde du i helgen?',
      lines: [
        ['Marta', '¿Qué hiciste el fin de semana?', 'Vad gjorde du i helgen?'],
        ['Pablo', 'El sábado fui al cine con mi hermana.', 'I lördags gick jag på bio med min syster.'],
        ['Marta', '¿Qué película visteis?', 'Vilken film såg ni?'],
        ['Pablo', 'Vimos una película española. Mientras la veía, me acordé de Madrid.', 'Vi en spansk film. Medan jag såg den kom jag att tänka på Madrid.'],
        ['Marta', '¿Y el domingo?', 'Och i söndags?'],
        ['Pablo', 'El domingo no hice nada. Descansé y leí un libro.', 'I söndags gjorde jag ingenting. Jag vilade och läste en bok.'],
      ],
      note: 'Berättelsen växlar mellan indefinido (fui, vimos, descansé) och imperfecto (veía) för att visa bakgrund och händelse.',
    },
    practice: [
      { task: 'Berätta om tre saker du gjorde i går.', model: 'Ayer me levanté a las siete, desayuné y fui a la escuela.' },
      { task: 'Beskriv vad du brukade göra som barn.', model: 'Cuando era niño, jugaba al fútbol todos los días y visitaba a mis abuelos.' },
    ],
    summary: [
      'Perfecto = haver + participio, för det som hör till en pågående tidsram.',
      'Indefinido = avslutade händelser som för berättelsen framåt.',
      'Imperfecto = bakgrund, vanor och pågående tillstånd.',
      'Framtid: ir a + infinitiv för planer, futuro simple för förutsägelser.',
    ],
    apply: [
      'Skriv en kort berättelse i fem meningar där du använder både indefinido och imperfecto.',
      'Gör om tre meningar till framtid med både ir a och futuro simple.',
      'Byt ut objekt i fem meningar mot lo, la, los, las eller le.',
    ],
  }),

  lesson('grammatik', 'fordj1', {
    slug: 'fordjupning',
    title: 'Nyanserad grammatik: konjunktiv, villkor och indirekt tal',
    description: 'Subjuntivo, condicional, si-satser, indirekt tal och relativa bisatser – formerna som uttrycker vilja, villkor, åsikter och andras ord.',
    intro: 'På fördjupningsnivån handlar grammatiken om nyanser. Du ska kunna uttrycka vad du vill att andra ska göra, vad som skulle hända om något vore annorlunda, och återge vad någon annan har sagt utan att ändra betydelsen. Det är här spanskan börjar låta som spanska och inte som översatt svenska.',
    goals: [
      'Bilda och använda subjuntivo presens efter vilja, värdering och osäkerhet.',
      'Bygga villkorssatser med condicional och rätt form i si-satsen.',
      'Återge tal i indirekt form med rätt tempus och tidsuttryck.',
      'Använda relativa pronomen för att bygga längre, precisare meningar.',
    ],
    explain: [
      'Subjuntivo är inte en tempus utan ett modus. Det används när satsen uttrycker vilja, krav, känsla, värdering eller osäkerhet snarare än ett konstaterande: Quiero que vengas, Es importante que estudies, No creo que sea fácil. Efter cuando som syftar på framtiden används också subjuntivo: Cuando llegues, llámame. Formerna byggs från yo-formen i presens: hablo → habl-, och ändelserna byter grupp – -ar-verb tar -e, -er- och -ir-verb tar -a.',
      'Condicional bildas på infinitiven med -ía, -ías, -ía, -íamos, -íais, -ían: hablaría, comerías, viviríamos. Det används för artighet, försiktiga påståenden och hypotetiska situationer. I villkorssatser gäller två mönster: si + presens → futuro eller imperativ för realistiska villkor (Si llueve, nos quedamos en casa), och si + imperfecto de subjuntivo → condicional för hypotetiska villkor (Si tuviera dinero, viajaría).',
      'Indirekt tal återger någon annans ord: Dijo que estaba cansado. När inledningsverbet står i dåtid flyttas tempus ett steg bakåt – presens blir imperfecto, indefinido blir pluscuamperfecto – och tidsuttryck ändras: hoy → ese día, mañana → al día siguiente. Relativa bisatser binder ihop satser med que, quien, el que, cuyo eller donde. Välj pronomen efter vilken funktion ledet har i bisatsen.',
    ],
    rules: [
      {
        title: 'Subjuntivo presens',
        text: 'Bildas från yo-formen i presens utan -o: hablar → habl- + e, es, e, emos, éis, en. comer → com- + a, as, a, amos, áis, an. Används efter uttryck för vilja, krav, känsla, värdering, osäkerhet och efter cuando om framtiden.',
        examples: [['Quiero que vengas.', 'Jag vill att du kommer.'], ['Es importante que estudies.', 'Det är viktigt att du studerar.'], ['Cuando llegues, llámame.', 'När du kommer, ring mig.']],
      },
      {
        title: 'Condicional och villkorssatser',
        text: 'Condicional lägger -ía på infinitiven. Realistiska villkor: si + presens, sedan presens, futuro eller imperativ. Hypotetiska villkor: si + imperfecto de subjuntivo, sedan condicional. Det finns ingen form med condicional direkt efter si.',
        examples: [['Si llueve, nos quedamos en casa.', 'Om det regnar stannar vi hemma.'], ['Si tuviera dinero, viajaría.', 'Om jag hade pengar skulle jag resa.'], ['Me gustaría ayudarte.', 'Jag skulle vilja hjälpa dig.']],
      },
      {
        title: 'Indirekt tal',
        text: 'Efter dijo que, preguntó si och liknande flyttas tempus bakåt när inledningsverbet står i dåtid. Presens → imperfecto, indefinido → pluscuamperfecto, futuro → condicional. Tidsuttryck ändras: hoy → ese día, ayer → el día anterior, mañana → al día siguiente.',
        examples: [['Dijo que estaba cansado.', 'Han sa att han var trött.'], ['Preguntó si vendríamos.', 'Han frågade om vi skulle komma.'], ['Explicó que había terminado.', 'Han förklarade att han hade avslutat.']],
      },
      {
        title: 'Relativa pronomen',
        text: 'que används om både personer och saker och är den vanligaste formen. quien används om personer, ofta efter preposition. el que/la que används när man behöver visa kön eller efter preposition. cuyo anger ägande och kongruerar med det ägda. donde används om plats.',
        examples: [['El libro que leo es interesante.', 'Boken som jag läser är intressant.'], ['La persona con quien hablé era profesora.', 'Personen som jag talade med var lärare.'], ['La casa cuyas ventanas son azules es mía.', 'Huset vars fönster är blå är mitt.']],
      },
    ],
    tables: [
      {
        title: 'Subjuntivo presens',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hable', 'coma', 'viva'],
          ['tú', 'hables', 'comas', 'vivas'],
          ['él / ella', 'hable', 'coma', 'viva'],
          ['nosotros', 'hablemos', 'comamos', 'vivamos'],
          ['ellos / ellas', 'hablen', 'coman', 'vivan'],
        ],
        note: 'Oregelbundna: sea, esté, vaya, haya, sepa, dé. De behöver läras separat.',
      },
      {
        title: 'Condicional',
        head: ['Person', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablaría', 'comería', 'viviría'],
          ['tú', 'hablarías', 'comerías', 'vivirías'],
          ['él / ella', 'hablaría', 'comería', 'viviría'],
          ['nosotros', 'hablaríamos', 'comeríamos', 'viviríamos'],
        ],
        note: 'Oregelbundna stammar: haría, podría, tendría, diría, vendría, sabría, querría.',
      },
      {
        title: 'Villkorssatser',
        head: ['Typ', 'si-sats', 'huvudsats', 'Exempel'],
        rows: [
          ['Realistiskt', 'si + presens', 'presens / futuro / imperativ', 'Si llueve, nos quedamos.'],
          ['Hypotetiskt', 'si + imperfecto de subjuntivo', 'condicional', 'Si tuviera tiempo, iría.'],
          ['Orealiserat', 'si + pluscuamperfecto de subjuntivo', 'condicional perfecto', 'Si hubiera estudiado, habría aprobado.'],
        ],
        note: 'Efter si används aldrig condicional. Det är ett av de vanligaste felen bland avancerade elever.',
      },
    ],
    examples: [
      { target: 'Es necesario que practiques todos los días.', sv: 'Det är nödvändigt att du övar varje dag.', why: 'Värdering i huvudsatsen kräver subjuntivo i bisatsen.', note: 'practice → practiques, eftersom verbet är ett -ar-verb.' },
      { target: 'No creo que sea tan difícil.', sv: 'Jag tror inte att det är så svårt.', why: 'No creo que uttrycker osäkerhet, därför subjuntivo: sea.', note: 'Jämför Creo que es fácil, där talaren konstaterar.' },
      { target: 'Si tuviera más tiempo, leería más.', sv: 'Om jag hade mer tid skulle jag läsa mer.', why: 'Hypotetiskt villkor: imperfecto de subjuntivo i si-satsen och condicional i huvudsatsen.', note: 'tuviera är oregelbunden form av tener.' },
      { target: 'Si llueve mañana, cancelaremos la excursión.', sv: 'Om det regnar i morgon ställer vi in utflykten.', why: 'Realistiskt villkor: presens i si-satsen och futuro i huvudsatsen.', note: 'Framtiden ligger i huvudsatsen, inte i si-satsen.' },
      { target: 'Me dijo que había visto la película.', sv: 'Han sa att han hade sett filmen.', why: 'Indirekt tal i dåtid: perfecto flyttas bakåt till pluscuamperfecto.', note: 'Dijo que ... había visto motsvarar direkt tal: He visto la película.' },
      { target: 'Preguntó dónde vivíamos.', sv: 'Han frågade var vi bodde.', why: 'Indirekt fråga behåller frågeordet men får rak ordföljd och imperfecto.', note: 'Inga frågetecken i indirekt fråga.' },
      { target: 'El profesor que conocimos ayer es de Argentina.', sv: 'Läraren som vi träffade i går är från Argentina.', why: 'que är subjekt i bisatsen och kan inte utelämnas.', note: 'que syftar på El profesor.' },
      { target: 'La ciudad donde nací es pequeña.', sv: 'Staden där jag föddes är liten.', why: 'donde ersätter en platsangivelse i bisatsen.', note: 'nací är indefinido av nacer.' },
    ],
    compare: {
      title: 'Indikativ eller subjuntivo?',
      text: 'Samma innehåll kan uttryckas som ett konstaterande eller som en vilja/värdering. Moduset visar talarens hållning till satsen, inte när den inträffar.',
      rows: [
        ['Creo que viene.', 'Jag tror att han kommer.', 'Konstaterande → indikativ'],
        ['No creo que venga.', 'Jag tror inte att han kommer.', 'Osäkerhet → subjuntivo'],
        ['Es verdad que estudia.', 'Det är sant att han studerar.', 'Faktum → indikativ'],
        ['Es importante que estudie.', 'Det är viktigt att han studerar.', 'Värdering → subjuntivo'],
        ['Cuando llega, siempre saluda.', 'När han kommer hälsar han alltid.', 'Vana → indikativ'],
        ['Cuando llegue, te llamo.', 'När han kommer ringer jag dig.', 'Framtid → subjuntivo'],
      ],
    },
    why: 'Modus och tempus löser olika problem. Tempus placerar händelsen i tid; modus visar hur talaren förhåller sig till den – som fakta eller som vilja, värdering och hypotes. När du väljer form efter betydelse i stället för efter en lista, blir språket både korrekt och nyanserat.',
    mistakes: [
      { wrong: 'Quiero que vienes conmigo.', right: 'Quiero que vengas conmigo.', why: 'Vilja kräver subjuntivo i bisatsen, även när personen är densamma som i huvudsatsen.' },
      { wrong: 'Si tendría tiempo, viajaría.', right: 'Si tuviera tiempo, viajaría.', why: 'Efter si används imperfecto de subjuntivo, aldrig condicional.' },
      { wrong: 'El hombre quien vive aquí es mi vecino.', right: 'El hombre que vive aquí es mi vecino.', why: 'que är den normala relativa formen när ledet är subjekt. quien används främst efter preposition.' },
      { wrong: 'Dijo que viene mañana.', right: 'Dijo que vendría al día siguiente.', why: 'I indirekt tal med dåtid flyttas futuro till condicional och mañana till al día siguiente.' },
    ],
    exceptions: [
      'Subjuntivo har oregelbundna former: sea, esté, vaya, haya, sepa, dé, quiera, pueda.',
      'Vissa uttryck tar indikativ trots att de ser ut som värderingar: Es evidente que es así, Es verdad que viene.',
      'Efter aunque kan både indikativ och subjuntivo användas: aunque llueve (faktum) och aunque llueva (hypotes).',
    ],
    vocab: [
      ['sin embargo', 'dock'], ['por lo tanto', 'därför'], ['a pesar de', 'trots'],
      ['en cuanto', 'så snart'], ['siempre que', 'förutsatt att'], ['a menos que', 'om inte'],
      ['el punto de vista', 'synpunkten'], ['la ventaja', 'fördelen'], ['el inconveniente', 'nackdelen'],
      ['la consecuencia', 'konsekvensen'], ['el argumento', 'argumentet'], ['la propuesta', 'förslaget'],
    ],
    dialogue: {
      title: 'Ett samtal om att flytta utomlands',
      lines: [
        ['Sara', 'Si pudieras vivir en cualquier país, ¿dónde elegirías?', 'Om du kunde bo i vilket land som helst, var skulle du välja?'],
        ['Diego', 'Elegiría España, aunque echo de menos a mi familia.', 'Jag skulle välja Spanien, även om jag saknar min familj.'],
        ['Sara', 'Es importante que pienses en el trabajo antes de decidir.', 'Det är viktigt att du tänker på jobbet innan du bestämmer dig.'],
        ['Diego', 'Claro. Mis padres dicen que es una buena idea.', 'Visst. Mina föräldrar säger att det är en bra idé.'],
        ['Sara', '¿Y qué harías si no encontraras trabajo?', 'Och vad skulle du göra om du inte hittade jobb?'],
        ['Diego', 'Buscaría algo diferente. No creo que sea imposible.', 'Jag skulle söka något annat. Jag tror inte att det är omöjligt.'],
      ],
      note: 'Dialogen blandar hypotetiska villkor (si pudieras … elegirías), värdering (es importante que pienses) och indirekt tal (dicen que es).',
    },
    practice: [
      { task: 'Skriv tre hypotetiska villkorssatser om din framtid.', model: 'Si viviera en España, hablaría español todos los días. Si tuviera más tiempo, viajaría por Andalucía.' },
      { task: 'Återge en kort dialog i indirekt tal.', model: 'Me preguntó si quería ir al cine y dijo que la película empezaba a las ocho.' },
    ],
    summary: [
      'Subjuntivo används efter vilja, värdering, känsla och osäkerhet – inte som tempus utan som modus.',
      'Efter si används presens för realistiska villkor och imperfecto de subjuntivo för hypotetiska.',
      'Indirekt tal flyttar tempus bakåt och ändrar tidsuttryck när inledningsverbet står i dåtid.',
      'Relativa pronomen väljs efter ledets funktion: que, quien, el que, cuyo, donde.',
    ],
    apply: [
      'Skriv ett kort argumenterande stycke där du använder minst tre subjuntivoformer.',
      'Gör om fem direkta meningar till indirekt tal med dijo que eller preguntó si.',
      'Skriv en hypotetisk framtidsvision med si-satser och condicional.',
    ],
  }),
];
