// Italienska – kuraterat innehåll per nivå.
//
// Samma fältnycklar som spanska.mjs:
//   w ord, p fraser, g grammatik, v verb, r läsetext, d dialog,
//   pr uttal, c kultur, pit missuppfattning, wr skrivuppgift.

export const italienska = {
  id: 'italienska',
  name: 'Italienska',
  icon: '🇮🇹',
  native: 'italiano',
  levels: {
    g6: {
      w: [
        ['ciao', 'hej/hej då'], ['buongiorno', 'god morgon/god dag'], ['arrivederci', 'hej då'],
        ['grazie', 'tack'], ['per favore', 'snälla'], ['sì', 'ja'], ['no', 'nej'],
        ['uno', 'ett'], ['due', 'två'], ['tre', 'tre'], ['rosso', 'röd'], ['blu', 'blå'],
        ['verde', 'grön'], ['madre', 'mamma'], ['padre', 'pappa'], ['fratello', 'bror'],
        ['amico', 'vän'], ['acqua', 'vatten'], ['pane', 'bröd'], ['scuola', 'skola'],
      ],
      p: [
        ['Mi chiamo Ana.', 'Jag heter Ana.'], ['Come ti chiami?', 'Vad heter du?'],
        ['Come stai?', 'Hur mår du?'], ['Molto bene, grazie.', 'Mycket bra, tack.'],
        ['Ho dodici anni.', 'Jag är tolv år.'], ['Vengo dalla Svezia.', 'Jag kommer från Sverige.'],
        ['Che cos’è questo?', 'Vad är det här?'], ['Non capisco.', 'Jag förstår inte.'],
      ],
      g: [
        {
          title: 'Personliga pronomen',
          rule: 'io (jag), tu (du), lui/lei (han/hon), noi (vi), voi (ni), loro (de). Italienska utelämnar ofta pronomen eftersom verbformen visar personen.',
          examples: [['io sono', 'jag är'], ['tu sei', 'du är'], ['lei è', 'hon är'], ['noi siamo', 'vi är']],
        },
        {
          title: 'Genus och artiklar',
          rule: 'Substantiv är maskulina eller feminina. Maskulinum tar il (un), femininum tar la (una). Framför vokal blir la till l’: l’amica.',
          examples: [['il libro', 'boken'], ['la casa', 'huset'], ['un pane', 'ett bröd'], ['una scuola', 'en skola']],
        },
      ],
      v: [
        { inf: 'essere', sv: 'vara', forms: [['sono', 'jag är'], ['sei', 'du är'], ['è', 'han/hon är'], ['siamo', 'vi är']] },
        { inf: 'avere', sv: 'ha', forms: [['ho', 'jag har'], ['hai', 'du har'], ['ha', 'han/hon har'], ['abbiamo', 'vi har']] },
      ],
      r: {
        title: 'Ana e la sua famiglia',
        text: ['Mi chiamo Ana e ho dodici anni.', 'Vivo in una casa rossa con mia madre, mio padre e mio fratello.', 'Mio fratello ha otto anni e va a scuola.'],
        sv: ['Jag heter Ana och är tolv år.', 'Jag bor i ett rött hus med min mamma, min pappa och min bror.', 'Min bror är åtta år och går i skolan.'],
        questions: [
          { q: 'Hur gammal är Ana?', options: ['Tolv år', 'Åtta år', 'Tio år', 'Femton år'], answer: 0 },
          { q: 'Vilken färg har huset?', options: ['Rött', 'Blått', 'Grönt', 'Vitt'], answer: 0 },
        ],
      },
      d: {
        title: 'Första dagen i skolan',
        lines: [
          ['Ana', 'Ciao! Mi chiamo Ana. Come ti chiami?', 'Hej! Jag heter Ana. Vad heter du?'],
          ['Luca', 'Ciao, Ana. Sono Luca. Come stai?', 'Hej, Ana. Jag är Luca. Hur mår du?'],
          ['Ana', 'Molto bene, grazie. E tu?', 'Mycket bra, tack. Och du?'],
          ['Luca', 'Bene. Di dove sei?', 'Bra. Var kommer du från?'],
          ['Ana', 'Vengo dalla Svezia. E tu?', 'Jag kommer från Sverige. Och du?'],
          ['Luca', 'Sono italiano, di Roma.', 'Jag är italienare, från Rom.'],
        ],
      },
      pr: [
        ['h', 'Bokstaven h uttalas aldrig. Ho uttalas som "o", och hotel som "otel".'],
        ['c och g', 'Före e och i blir c ett tje-ljud och g ett mjukt j-ljud: ciao, gelato.'],
        ['dubbla konsonanter', 'Dubbel konsonant uttalas längre: nonno (farfar) skiljer sig från nono (nionde).'],
      ],
      c: [
        ['Italienska i världen', 'Italienska talas framför allt i Italien, men också i delar av Schweiz och i italienska familjer världen över.'],
        ['Hälsningar', 'Man säger ofta buongiorno när man kommer in i en butik och arrivederci när man går. Två kindkyssar är vanligt mellan vänner.'],
        ['Skolan', 'Skolan börjar i mitten av september och pågår till början av juni. Många elever går hem för lunch.'],
      ],
      pit: [
        ['Att italienska uttalas precis som det stavas.', 'Stavningen är regelbunden, men c, g, gli och gn har egna ljud som måste tränas.'],
        ['Att man alltid måste skriva io före verbet.', 'Verbformen visar personen, så io utelämnas ofta: "Vengo dalla Svezia" räcker.'],
        ['Att alla substantiv som slutar på -a är feminina.', 'Det finns undantag, till exempel il problema (problemet) och il giorno (dagen).'],
      ],
      wr: [
        ['Skriv fem meningar där du presenterar dig, din familj och din skola.', 'Mi chiamo Ana. Ho dodici anni. Mia madre si chiama Maria. Mio fratello va a scuola. Vivo in una casa rossa.'],
        ['Skriv en kort hälsning till en ny klasskamrat.', 'Ciao! Mi chiamo Ana. Come ti chiami? Vengo dalla Svezia e ho dodici anni. A presto!'],
      ],
    },

    g7: {
      w: [
        ['alto', 'lång'], ['basso', 'kort'], ['simpatico', 'trevlig'], ['laborioso', 'arbetsam'],
        ['città', 'stad'], ['campagna', 'landsbygd'], ['montagna', 'berg'], ['spiaggia', 'strand'],
        ['calcio', 'fotboll'], ['musica', 'musik'], ['leggere', 'läsa'], ['cantare', 'sjunga'],
        ['sempre', 'alltid'], ['mai', 'aldrig'], ['a volte', 'ibland'], ['perché', 'eftersom/varför'],
        ['anche', 'också'], ['ma', 'men'], ['molto', 'mycket'], ['poco', 'lite'],
      ],
      p: [
        ['Vivo in una città piccola.', 'Jag bor i en liten stad.'],
        ['Mi piace giocare a calcio.', 'Jag gillar att spela fotboll.'],
        ['Che cosa ti piace fare?', 'Vad gillar du att göra?'],
        ['Nel fine settimana mi riposo.', 'På helgerna vilar jag.'],
        ['Il mio amico è molto simpatico.', 'Min vän är mycket trevlig.'],
        ['Non mi piace per niente alzarmi presto.', 'Jag gillar inte alls att gå upp tidigt.'],
        ['Dove vivi?', 'Var bor du?'],
        ['Studio alle medie.', 'Jag går på högstadiet.'],
      ],
      g: [
        {
          title: 'Presens av regelbundna verb',
          rule: 'Verb på -are tar -o, -i, -a, -iamo, -ate, -ano. Verb på -ere har -o, -i, -e, -iamo, -ete, -ono och verb på -ire ofta -isco i singular och tredje person plural.',
          examples: [['io parlo', 'jag talar'], ['tu parli', 'du talar'], ['lei parla', 'hon talar'], ['noi parliamo', 'vi talar']],
        },
        {
          title: 'Adjektivets kongruens',
          rule: 'Adjektivet anpassas efter substantivets genus och numerus: un ragazzo alto, una ragazza alta, due ragazzi alti, due ragazze alte.',
          examples: [['un ragazzo alto', 'en lång pojke'], ['una ragazza alta', 'en lång flicka'], ['due ragazze alte', 'två långa flickor']],
        },
      ],
      v: [
        { inf: 'parlare', sv: 'tala', forms: [['parlo', 'jag talar'], ['parli', 'du talar'], ['parla', 'han/hon talar'], ['parliamo', 'vi talar']] },
        { inf: 'vivere', sv: 'bo/leva', forms: [['vivo', 'jag bor'], ['vivi', 'du bor'], ['vive', 'han/hon bor'], ['viviamo', 'vi bor']] },
        { inf: 'piacere', sv: 'tycka om', forms: [['mi piace', 'jag tycker om (en sak)'], ['mi piacciono', 'jag tycker om (flera saker)'], ['ti piace', 'du tycker om']] },
      ],
      r: {
        title: 'Un fine settimana in campagna',
        text: ['Il sabato vado in campagna con la mia famiglia.', 'Mio padre cucina e mia madre legge un libro.', 'Io gioco a calcio con mio fratello perché mi piace molto lo sport.', 'La sera torniamo a casa stanchi ma contenti.'],
        sv: ['På lördagarna åker jag till landet med min familj.', 'Min pappa lagar mat och min mamma läser en bok.', 'Jag spelar fotboll med min bror eftersom jag tycker mycket om sport.', 'På kvällen åker vi hem trötta men glada.'],
        questions: [
          { q: 'Vad gör mamman på landet?', options: ['Läser en bok', 'Lagar mat', 'Spelar fotboll', 'Sover'], answer: 0 },
          { q: 'Varför spelar jag fotboll?', options: ['Jag tycker mycket om sport', 'Min bror tvingar mig', 'Det är förbjudet att läsa', 'Pappan vill det'], answer: 0 },
        ],
      },
      d: {
        title: 'Vad gör du på fritiden?',
        lines: [
          ['Luca', 'Che cosa ti piace fare nel fine settimana?', 'Vad gillar du att göra på helgerna?'],
          ['Ana', 'Mi piace leggere e ascoltare musica. E a te?', 'Jag gillar att läsa och lyssna på musik. Och du?'],
          ['Luca', 'A me piace il calcio. Gioco con i miei amici.', 'Jag gillar fotboll. Jag spelar med mina vänner.'],
          ['Ana', 'Dove giocate?', 'Var spelar ni?'],
          ['Luca', 'Al parco, vicino a casa mia.', 'I parken, nära mitt hus.'],
          ['Ana', 'Che bello! A volte vado al parco anch’io.', 'Vad roligt! Ibland går jag också till parken.'],
        ],
      },
      pr: [
        ['gn', 'gn uttalas som "nj" i "Spanien": gnocchi, bagno, signore.'],
        ['z', 'z uttalas oftast som "ts" i pizza eller som ett mjukt "dz" i zero.'],
        ['betoning', 'De flesta ord betonas på näst sista stavelsen: ca-SA, par-LA-re. Ord som slutar på betonad vokal har accent: città, perché.'],
      ],
      c: [
        ['Il bar', 'Ett italienskt bar är ett kafé. Man dricker espresso stående vid disken och betalar ofta mindre än vid bordet.'],
        ['Pranzo', 'Lunchen är ofta dagens huvudmåltid och kan börja med pasta och fortsätta med kött eller fisk.'],
        ['Familjen', 'Familjen står centralt, och söndagslunchen med släktingar är en vanlig tradition.'],
      ],
      pit: [
        ['Att mi piace alltid står i singular.', 'Om det man tycker om är i plural blir det mi piacciono: mi piacciono i libri.'],
        ['Att adjektiv alltid slutar på -o.', 'Adjektivet följer substantivet: una città bella, due città belle.'],
        ['Att stare och essere är samma sak.', 'Essere beskriver identitet och egenskap, stare används om tillstånd och plats: sto bene, sono italiano.'],
      ],
      wr: [
        ['Skriv fem meningar om din vardag, dina intressen och var du bor.', 'Vivo in una città piccola. Mi piace leggere e ascoltare musica. Il fine settimana gioco a calcio. Mio amico è simpatico. Vado a scuola in bicicletta.'],
        ['Beskriv en person i din familj med minst tre adjektiv.', 'Mia sorella è alta e simpatica. Ha i capelli castani e parla molto. Le piace cantare.'],
      ],
    },

    g8: {
      w: [
        ['ieri', 'igår'], ['l’anno scorso', 'förra året'], ['vacanza', 'semester'], ['viaggio', 'resa'],
        ['ricordare', 'minnas'], ['dimenticare', 'glömma'], ['poi', 'sedan'], ['dopo', 'efter'],
        ['prima', 'före/först'], ['durante', 'under'], ['divertente', 'rolig'], ['noioso', 'tråkig'],
        ['stanco', 'trött'], ['contento', 'glad'], ['tempo', 'tid/väder'], ['soldi', 'pengar'],
        ['biglietto', 'biljett'], ['treno', 'tåg'], ['albergo', 'hotell'], ['mare', 'hav'],
      ],
      p: [
        ['L’estate scorsa sono andato in Italia.', 'I somras åkte jag till Italien.'],
        ['Ho visitato Roma con la mia famiglia.', 'Jag besökte Rom med min familj.'],
        ['Abbiamo mangiato una pizza buonissima.', 'Vi åt en jättegod pizza.'],
        ['Non ho capito la domanda.', 'Jag förstod inte frågan.'],
        ['Faceva molto caldo.', 'Det var mycket varmt.'],
        ['Mi sono divertito molto.', 'Jag hade mycket roligt.'],
        ['Dove sei andato?', 'Vart åkte du?'],
        ['Che cosa hai fatto?', 'Vad gjorde du?'],
      ],
      g: [
        {
          title: 'Passato prossimo',
          rule: 'Passato prossimo bildas med avere eller essere i presens plus participio passato. Verb som beskriver rörelse eller förändring tar essere, och då anpassas participiet efter subjektet: sono andata.',
          examples: [['ho mangiato', 'jag har ätit'], ['sono andato', 'jag har åkt (mask.)'], ['siamo partiti', 'vi har åkt'], ['ha visto', 'han/hon har sett']],
        },
        {
          title: 'Imperfetto',
          rule: 'Imperfetto beskriver det som pågick, brukade hända eller utgjorde bakgrund: mentre mangiavo, da bambino giocavo. Passato prossimo berättar vad som hände och avslutades.',
          examples: [['parlavo', 'jag talade (pågående)'], ['era', 'det var'], ['faceva caldo', 'det var varmt'], ['andavamo', 'vi brukade åka']],
        },
      ],
      v: [
        { inf: 'andare', sv: 'åka/gå', forms: [['sono andato', 'jag har åkt'], ['sei andato', 'du har åkt'], ['è andato', 'han har åkt'], ['siamo andati', 'vi har åkt']] },
        { inf: 'mangiare', sv: 'äta', forms: [['ho mangiato', 'jag har ätit'], ['hai mangiato', 'du har ätit'], ['ha mangiato', 'han/hon har ätit']] },
        { inf: 'vedere', sv: 'se', forms: [['ho visto', 'jag har sett'], ['hai visto', 'du har sett'], ['ha visto', 'han/hon har sett']] },
      ],
      r: {
        title: 'Una vacanza in Sicilia',
        text: ['L’estate scorsa sono andato in Sicilia con la mia famiglia.', 'Abbiamo visitato Palermo e abbiamo mangiato molti piatti tipici.', 'Un giorno siamo andati al mare, ma faceva troppo caldo.', 'La sera passeggiavamo per le strade e parlavamo con la gente del posto.'],
        sv: ['I somras åkte jag till Sicilien med min familj.', 'Vi besökte Palermo och åt många typiska rätter.', 'En dag åkte vi till havet, men det var alldeles för varmt.', 'På kvällarna promenerade vi längs gatorna och pratade med lokalbefolkningen.'],
        questions: [
          { q: 'Vart åkte familjen?', options: ['Sicilien', 'Sverige', 'Paris', 'Berlin'], answer: 0 },
          { q: 'Vad gjorde de på kvällarna?', options: ['Promenerade och pratade', 'Badade', 'Åt pizza', 'Sov'], answer: 0 },
        ],
      },
      d: {
        title: 'Berätta om resan',
        lines: [
          ['Luca', 'Ciao Ana! Come è andata la vacanza?', 'Hej Ana! Hur var semestern?'],
          ['Ana', 'Benissimo! Sono andata in Sicilia con la mia famiglia.', 'Jättebra! Jag åkte till Sicilien med min familj.'],
          ['Luca', 'Che cosa avete visitato?', 'Vad besökte ni?'],
          ['Ana', 'Abbiamo visitato Palermo e abbiamo mangiato piatti buonissimi.', 'Vi besökte Palermo och åt jättegoda rätter.'],
          ['Luca', 'Faceva caldo?', 'Var det varmt?'],
          ['Ana', 'Molto! Ma la sera passeggiavamo e parlavamo con la gente.', 'Väldigt! Men på kvällarna promenerade vi och pratade med folk.'],
        ],
      },
      pr: [
        ['accento', 'Accenttecknet visar betoning och ibland betydelseskillnad: è (är) mot e (och), sì (ja) mot si (sig).'],
        ['s', 's mellan vokaler uttalas ofta som ett mjukt "z": casa, cosa. I norra Italien är det vanligare än i söder.'],
        ['doppie', 'Dubbeltecknade konsonanter måste höras: pala (spade) och palla (boll) är olika ord.'],
      ],
      c: [
        ['Ferragosto', 'Den 15 augusti firas Ferragosto. Många åker till havet eller bergen, och städerna kan vara tomma.'],
        ['Estate', 'Sommaren präglas av gelato, långa kvällar på piazza och middagar som börjar sent.'],
        ['Famiglia', 'Det är vanligt att bo nära sina föräldrar och att träffa släkten ofta.'],
      ],
      pit: [
        ['Att man säger "ho andato".', 'Verb som andare tar essere: sono andato. Participiet anpassas efter subjektet.'],
        ['Att alla participier slutar på -ato.', 'Många är oregelbundna: fatto, visto, preso, scritto.'],
        ['Att imperfetto och passato prossimo kan bytas fritt.', 'Imperfetto är bakgrund och vana, passato prossimo är den avslutade händelsen.'],
      ],
      wr: [
        ['Berätta om en resa i fem meningar. Använd både passato prossimo och imperfetto.', 'L’estate scorsa sono andato in Italia. Abbiamo visitato Roma. Faceva molto caldo. La sera mangiavamo in piccoli ristoranti. Mi sono divertito molto.'],
        ['Skriv ett kort meddelande till en vän om vad du gjorde i helgen.', 'Ciao Luca! Sabato sono andato al cinema con mia sorella. Il film era noioso, ma dopo abbiamo mangiato una pizza. A presto!'],
      ],
    },

    g9: {
      w: [
        ['futuro', 'framtid'], ['progetto', 'plan/projekt'], ['speranza', 'förhoppning'], ['opinione', 'åsikt'],
        ['secondo me', 'enligt mig'], ['ambiente', 'miljö'], ['società', 'samhälle'], ['lavoro', 'arbete'],
        ['studiare', 'studera'], ['scegliere', 'välja'], ['importante', 'viktig'], ['difficile', 'svår'],
        ['facile', 'lätt'], ['insieme', 'tillsammans'], ['però', 'men/dock'], ['quindi', 'därför'],
        ['inoltre', 'dessutom'], ['forse', 'kanske'], ['probabilmente', 'troligen'], ['davvero', 'verkligen'],
      ],
      p: [
        ['L’anno prossimo andrò al liceo.', 'Nästa år börjar jag på gymnasiet.'],
        ['Secondo me è importante studiare le lingue.', 'Enligt mig är det viktigt att studera språk.'],
        ['Penso che sia una buona idea.', 'Jag tycker att det är en bra idé.'],
        ['Se avrò tempo, verrò.', 'Om jag har tid kommer jag.'],
        ['Non sono d’accordo.', 'Jag håller inte med.'],
        ['Che cosa ne pensi?', 'Vad tycker du om det?'],
        ['In futuro vorrei lavorare all’estero.', 'I framtiden skulle jag vilja arbeta utomlands.'],
        ['Dobbiamo proteggere l’ambiente.', 'Vi måste skydda miljön.'],
      ],
      g: [
        {
          title: 'Futuro semplice',
          rule: 'Futuro semplice bildas genom att lägga ändelserna -ò, -ai, -à, -emo, -ete, -anno på infinitiven, med sammandragningar för -are-verb: parlerò, andrò, vivrò.',
          examples: [['parlerò', 'jag kommer att tala'], ['andrai', 'du kommer att åka'], ['sarà', 'det kommer att vara'], ['avremo', 'vi kommer att ha']],
        },
        {
          title: 'Konditionalis och artighet',
          rule: 'Condizionale uttrycker önskan, artighet och hypotetiska resonemang: vorrei (jag skulle vilja), potrei (jag skulle kunna), sarebbe (det skulle vara).',
          examples: [['vorrei un caffè', 'jag skulle vilja ha en kaffe'], ['potresti aiutarmi?', 'skulle du kunna hjälpa mig?'], ['sarebbe meglio', 'det vore bättre']],
        },
        {
          title: 'Congiuntivo efter åsiktsverb',
          rule: 'Efter verb som pensare, credere och essere viktigt används congiuntivo: penso che sia, credo che abbia. Det markerar att påståendet är en åsikt, inte ett faktum.',
          examples: [['penso che sia giusto', 'jag tycker att det är rätt'], ['credo che venga', 'jag tror att han kommer'], ['è importante che tu studi', 'det är viktigt att du studerar']],
        },
      ],
      v: [
        { inf: 'andare', sv: 'åka/gå', forms: [['andrò', 'jag kommer att åka'], ['andrai', 'du kommer att åka'], ['andrà', 'han/hon kommer att åka']] },
        { inf: 'volere', sv: 'vilja', forms: [['vorrei', 'jag skulle vilja'], ['vorresti', 'du skulle vilja'], ['vorrebbe', 'han/hon skulle vilja']] },
        { inf: 'essere', sv: 'vara', forms: [['sarò', 'jag kommer att vara'], ['sarai', 'du kommer att vara'], ['sia', 'att jag är (congiuntivo)']] },
      ],
      r: {
        title: 'I progetti di Ana',
        text: ['L’anno prossimo andrò al liceo linguistico.', 'Vorrei studiare l’inglese e il tedesco perché mi piacciono le lingue.', 'Penso che sia importante conoscere altre culture.', 'In futuro spero di lavorare all’estero, forse in Germania.', 'Se avrò tempo, farò un viaggio in Europa con i miei amici.'],
        sv: ['Nästa år börjar jag på språkprogrammet på gymnasiet.', 'Jag skulle vilja studera engelska och tyska eftersom jag tycker om språk.', 'Jag tycker att det är viktigt att känna till andra kulturer.', 'I framtiden hoppas jag kunna arbeta utomlands, kanske i Tyskland.', 'Om jag har tid ska jag resa i Europa med mina vänner.'],
        questions: [
          { q: 'Vilket program väljer Ana?', options: ['Liceo linguistico', 'Liceo scientifico', 'Teknisk linje', 'Inget program'], answer: 0 },
          { q: 'Var hoppas hon arbeta?', options: ['Utomlands', 'I Rom', 'Hemma', 'På skolan'], answer: 0 },
        ],
      },
      d: {
        title: 'Framtidsplaner',
        lines: [
          ['Luca', 'Che cosa farai l’anno prossimo?', 'Vad ska du göra nästa år?'],
          ['Ana', 'Andrò al liceo linguistico. E tu?', 'Jag börjar på språkprogrammet. Och du?'],
          ['Luca', 'Io andrò al liceo scientifico, ma non sono sicuro.', 'Jag börjar på naturvetenskapsprogrammet, men jag är inte säker.'],
          ['Ana', 'Secondo me devi scegliere quello che ti piace.', 'Enligt mig ska du välja det du gillar.'],
          ['Luca', 'Hai ragione. Forse studierò anche informatica.', 'Du har rätt. Kanske studerar jag också datateknik.'],
          ['Ana', 'Bene! In futuro potremmo lavorare insieme.', 'Bra! I framtiden kanske vi kan arbeta tillsammans.'],
        ],
      },
      pr: [
        ['intonation', 'Påståenden har fallande intonation, frågor stigande. Skillnaden är viktigare än i svenskan.'],
        ['e och o', 'e och o kan vara öppna eller slutna: bene (slutet e), bello (öppet e). Skillnaden tränas bäst genom att lyssna.'],
        ['konsonantlängd', 'Lång konsonant mitt i ord hörs tydligt: fato (öde) mot fatto (gjort).'],
      ],
      c: [
        ['Scuola superiore', 'Efter åtta år i grundskolan väljer eleverna ett liceo, ett tekniskt institut eller ett yrkesinstitut.'],
        ['Università', 'Universitetet är ofta avgiftsbelagt men har stipendier. Många bor kvar hemma under studierna.'],
        ['Ambiente', 'Miljöfrågor engagerar unga italienare, inte minst kring plast, transporter och matsvinn.'],
      ],
      pit: [
        ['Att futuro alltid motsvarar svenskans "ska".', 'Italienskan använder ofta presens om nära framtid: domani vado a Roma.'],
        ['Att man kan skriva "penso che è".', 'Efter penso che används congiuntivo: penso che sia.'],
        ['Att vorrei är samma sak som voglio.', 'Voglio är rakt och kan uppfattas krävande. Vorrei är artigt: jag skulle vilja.'],
      ],
      wr: [
        ['Skriv fem meningar om dina planer för nästa år. Använd futuro och vorrei.', 'L’anno prossimo andrò al liceo. Vorrei studiare le lingue. Penso che sia importante. Se avrò tempo, viaggerò. In futuro spero di lavorare all’estero.'],
        ['Skriv ett kort inlägg där du argumenterar för varför man ska lära sig språk.', 'Secondo me imparare le lingue è importante. Penso che apra molte porte. Inoltre aiuta a capire altre culture. Per questo studio l’italiano.'],
      ],
    },

    nyb1: {
      w: [
        ['buongiorno', 'god morgon/god dag'], ['buonasera', 'god kväll'], ['arrivederci', 'hej då'],
        ['scusi', 'ursäkta (artigt)'], ['per favore', 'snälla'], ['grazie mille', 'tusen tack'],
        ['prego', 'varsågod'], ['sì', 'ja'], ['no', 'nej'], ['forse', 'kanske'],
        ['aiuto', 'hjälp'], ['come', 'hur'], ['dove', 'var'], ['quando', 'när'],
        ['chi', 'vem'], ['quanto', 'hur mycket'], ['adesso', 'nu'], ['oggi', 'idag'],
        ['domani', 'imorgon'], ['qui', 'här'],
      ],
      p: [
        ['Come si chiama?', 'Vad heter ni?'], ['Di dove è?', 'Var kommer ni från?'],
        ['Sono svedese.', 'Jag är svensk.'], ['Parlo un po’ di italiano.', 'Jag talar lite italienska.'],
        ['Non ho capito, può ripetere?', 'Jag förstod inte, kan ni upprepa?'],
        ['Quanto costa?', 'Hur mycket kostar det?'], ['Dov’è la stazione?', 'Var ligger stationen?'],
        ['Che ore sono?', 'Vad är klockan?'],
      ],
      g: [
        {
          title: 'Artig form: Lei',
          rule: 'Till en vuxen man inte känner används Lei i stället för tu. Verbformen blir tredje person singular: Lei parla, Lei è, Lei ha. Frågan Come si chiama? är den artiga formen av Come ti chiami?.',
          examples: [['Lei come sta?', 'Hur mår ni?'], ['Lei è italiano?', 'Är ni italienare?'], ['Scusi, Lei parla inglese?', 'Ursäkta, talar ni engelska?']],
        },
        {
          title: 'Frågeord och frågekonstruktion',
          rule: 'Italienska frågor har oftast samma ordföljd som påståenden. Frågeordet står först och intonationen stiger: Lei parla italiano? / Parla italiano?',
          examples: [['Dove abita?', 'Var bor ni?'], ['Quando parte il treno?', 'När går tåget?'], ['Chi è?', 'Vem är det?'], ['Quanto costa?', 'Hur mycket kostar det?']],
        },
        {
          title: 'C’è och ci sono',
          rule: 'C’è betyder ”det finns” om en sak, ci sono om flera. Det är den vanligaste konstruktionen när man letar efter något på en plats.',
          examples: [['C’è un bar qui vicino?', 'Finns det ett kafé här i närheten?'], ['Ci sono due bagni.', 'Det finns två toaletter.'], ['Non c’è problema.', 'Det är inga problem.']],
        },
      ],
      v: [
        { inf: 'essere', sv: 'vara', forms: [['sono', 'jag är'], ['sei', 'du är'], ['è', 'han/hon är'], ['siamo', 'vi är'], ['siete', 'ni är'], ['sono', 'de är']] },
        { inf: 'avere', sv: 'ha', forms: [['ho', 'jag har'], ['hai', 'du har'], ['ha', 'han/hon har'], ['abbiamo', 'vi har']] },
        { inf: 'potere', sv: 'kunna', forms: [['posso', 'jag kan'], ['puoi', 'du kan'], ['può', 'han/hon kan'], ['possiamo', 'vi kan']] },
      ],
      r: {
        title: 'In un bar',
        text: ['Ana entra in un bar vicino alla stazione.', 'Vuole un caffè e un cornetto.', 'Il cameriere le chiede: „Desidera?“', 'Ana paga alla cassa e dice: „Grazie, arrivederci!“'],
        sv: ['Ana går in på ett kafé nära stationen.', 'Hon vill ha en espresso och en croissant.', 'Kyparen frågar henne: ”Vad önskar ni?”', 'Ana betalar i kassan och säger: ”Tack, hej då!”'],
        questions: [
          { q: 'Vad vill Ana ha?', options: ['Kaffe och croissant', 'Bara vatten', 'En pizza', 'En glass'], answer: 0 },
          { q: 'Var betalar hon?', options: ['I kassan', 'Vid bordet', 'Ute', 'Hon betalar inte'], answer: 0 },
        ],
      },
      d: {
        title: 'Fråga om vägen',
        lines: [
          ['Ana', 'Scusi, dov’è la stazione?', 'Ursäkta, var ligger stationen?'],
          ['Uomo', 'Sempre dritto, poi a sinistra.', 'Rakt fram, sedan till vänster.'],
          ['Ana', 'È lontana?', 'Är det långt?'],
          ['Uomo', 'No, cinque minuti a piedi.', 'Nej, fem minuter till fots.'],
          ['Ana', 'Grazie mille!', 'Tusen tack!'],
          ['Uomo', 'Prego, buona giornata!', 'Varsågod, ha en bra dag!'],
        ],
      },
      pr: [
        ['vokaler', 'Italienska har sju vokalljud och alla uttalas tydligt, även i slutet av ord: casa slutar på ett hörbart a.'] ,
        ['ch och gh', 'ch uttalas som hårt k i che, chi. gh uttalas som hårt g i spaghetti, ghiaccio.'],
        ['betoning', 'Många ord betonas på näst sista stavelsen: a-MI-co, sta-ZIO-ne. Accenttecken visar undantag: città, caffè.'],
      ],
      c: [
        ['Il caffè', 'En espresso dricks snabbt stående vid disken. Att beställa ”un caffè” betyder espresso, inte kaffe med mjölk.'],
        ['La piazza', 'Torget är en mötesplats med kyrka, kaféer och marknad. På kvällen promenerar man ofta där.'],
        ['Treni', 'Tågen är viktiga för att resa mellan städer. Biljetten köps i automater eller i appen och måste ibland valideras.'],
      ],
      pit: [
        ['Att scusi och scusa kan användas lika.', 'Scusi är artig form till okända och äldre, scusa används mellan vänner och jämnåriga.'],
        ['Att c’è kan användas om flera saker.', 'Om flera saker används ci sono: ci sono due bagni.'],
        ['Att Lei är samma sak som lui.', 'Lei betyder ”ni” i artig form och ”hon” som pronomen. Sammanhanget avgör.'],
      ],
      wr: [
        ['Skriv ett kort presentationsmail till en italiensk vän. Använd artig form och minst tre fraser från nivån.', 'Buongiorno! Mi chiamo Ana e sono svedese. Parlo un po’ di italiano. Vorrei visitare Roma. Può aiutarmi? Grazie mille e arrivederci.'],
        ['Skriv en kort dialog i ett bar med fyra repliker.', '— Buongiorno, desidera? — Vorrei un caffè e un cornetto, per favore. — Sono tre euro. — Ecco, grazie mille!'],
      ],
    },

    grund1: {
      w: [
        ['sveglia', 'väckarklocka'], ['colazione', 'frukost'], ['pranzo', 'lunch'], ['cena', 'middag'],
        ['lavoro', 'arbete'], ['ufficio', 'kontor'], ['negozio', 'affär'], ['prezzo', 'pris'],
        ['sconto', 'rabatt'], ['sinistra', 'vänster'], ['destra', 'höger'], ['dritto', 'rakt fram'],
        ['vicino', 'nära'], ['lontano', 'långt'], ['aperto', 'öppen'], ['chiuso', 'stängd'],
        ['famiglia', 'familj'], ['figlio', 'son'], ['genitori', 'föräldrar'], ['tempo libero', 'fritid'],
      ],
      p: [
        ['Mi sveglio alle sette.', 'Jag vaknar klockan sju.'], ['Quanto costa questo?', 'Hur mycket kostar den här?'],
        ['Vorrei un caffè, per favore.', 'Jag skulle vilja ha en espresso, tack.'],
        ['Come arrivo alla stazione?', 'Hur kommer jag till stationen?'],
        ['Sempre dritto e poi a destra.', 'Rakt fram och sedan till höger.'],
        ['È vicino o lontano?', 'Är det nära eller långt?'], ['Nel tempo libero leggo.', 'På fritiden läser jag.'],
        ['Il negozio è aperto.', 'Affären är öppen.'],
      ],
      g: [
        {
          title: 'Presens av regelbundna och vanliga verb',
          rule: 'Regelbundna verb på -are, -ere och -ire böjs i presens efter person. Många vanliga verb är oregelbundna, till exempel andare (vado), fare (faccio) och stare (sto).',
          examples: [['vado a scuola', 'jag går till skolan'], ['faccio colazione', 'jag äter frukost'], ['sto bene', 'jag mår bra']],
        },
        {
          title: 'Sammandragna prepositioner',
          rule: 'Prepositioner smälter samman med artiklar: a + il = al, a + la = alla, di + il = del, in + il = nel. Framför vokal: all’università, nell’ufficio.',
          examples: [['vado al lavoro', 'jag går till arbetet'], ['torno dalla scuola', 'jag kommer tillbaka från skolan'], ['esco con gli amici', 'jag går ut med vännerna']],
        },
        {
          title: 'Klockan och tid',
          rule: 'Klockan uttrycks med essere: è l’una, sono le due, sono le sette e mezza. Klockan 15 sägs alle tre, eftersom italienskan ofta använder 12-timmarsklocka i vardagen.',
          examples: [['Sono le sette.', 'Klockan är sju.'], ['È l’una e mezza.', 'Klockan är halv två.'], ['Alle otto di mattina.', 'Klockan åtta på morgonen.']],
        },
      ],
      v: [
        { inf: 'andare', sv: 'gå/åka', forms: [['vado', 'jag går'], ['vai', 'du går'], ['va', 'han/hon går'], ['andiamo', 'vi går']] },
        { inf: 'fare', sv: 'göra', forms: [['faccio', 'jag gör'], ['fai', 'du gör'], ['fa', 'han/hon gör'], ['facciamo', 'vi gör']] },
        { inf: 'prendere', sv: 'ta', forms: [['prendo', 'jag tar'], ['prendi', 'du tar'], ['prende', 'han/hon tar'], ['prendiamo', 'vi tar']] },
      ],
      r: {
        title: 'La giornata di Ana',
        text: ['Mi sveglio alle sette e faccio colazione.', 'Alle otto vado a scuola in autobus.', 'Dopo la scuola torno a casa e mangio il pranzo con mia madre.', 'Nel pomeriggio studio e nel tempo libero leggo un libro.'],
        sv: ['Jag vaknar klockan sju och äter frukost.', 'Klockan åtta åker jag till skolan med buss.', 'Efter skolan går jag hem och äter lunch med min mamma.', 'På eftermiddagen studerar jag och på fritiden läser jag en bok.'],
        questions: [
          { q: 'Hur åker Ana till skolan?', options: ['Med buss', 'Med cykel', 'Till fots', 'Med tåg'], answer: 0 },
          { q: 'Vad gör hon på fritiden?', options: ['Läser en bok', 'Spelar fotboll', 'Lagar mat', 'Tittar på film'], answer: 0 },
        ],
      },
      d: {
        title: 'I affären',
        lines: [
          ['Ana', 'Buongiorno, quanto costa questa maglietta?', 'God dag, hur mycket kostar den här tröjan?'],
          ['Commessa', 'Costa venti euro.', 'Den kostar tjugo euro.'],
          ['Ana', 'È troppo cara. Avete qualcosa in sconto?', 'Den är för dyr. Har ni något på rea?'],
          ['Commessa', 'Sì, questa è in sconto: quindici euro.', 'Ja, den här är på rea: femton euro.'],
          ['Ana', 'Va bene, la prendo.', 'Okej, jag tar den.'],
          ['Commessa', 'Grazie! Vuole un sacchetto?', 'Tack! Vill ni ha en påse?'],
        ],
      },
      pr: [
        ['gli', 'gli uttalas som ett långt mjukt lj-ljud, ungefär som "lj" i "familj": gli, famiglia, biglietto.'],
        ['sc', 'sc framför e och i uttalas som "sj" i "sju": pesce, scienza. Framför a, o och u är det hårt sk: scala.'],
        ['rytm', 'Italienskan har jämn stavelserytm, och varje vokal hörs. Undvik att sluka ändelser som -a och -o.'],
      ],
      c: [
        ['Orari', 'Många affärer har stängt mitt på dagen, särskilt i mindre städer. Kvällsöppet är vanligare i norr.'],
        ['Negozi', 'Man hälsar ofta när man kommer in i en butik. Att fråga efter pris är helt normalt.'],
        ['Aperitivo', 'Aperitivo är en drink med små tilltugg före middagen, ofta mellan 18 och 20.'],
      ],
      pit: [
        ['Att man säger ”vado a la scuola”.', 'Prepositionen smälter samman med artikeln: vado alla scuola, eller hellre vado a scuola utan artikel.'],
        ['Att fare böjs som ett regelbundet -are-verb.', 'Fare är oregelbundet: faccio, fai, fa, facciamo, fate, fanno.'],
        ['Att ”jag håller med” är sono d’accordo.', 'Sono d’accordo betyder jag är överens. Jag håller med är sono d’accordo eller hai ragione.'],
      ],
      wr: [
        ['Skriv fem meningar om din dag från morgon till kväll.', 'Mi sveglio alle sette. Faccio colazione e vado a scuola in autobus. Mangio il pranzo a casa. Nel pomeriggio studio. La sera guardo un film con la famiglia.'],
        ['Skriv en kort dialog i en affär där du frågar efter pris och storlek.', '— Buongiorno, quanto costa questa giacca? — Trenta euro. — Avete una taglia più grande? — Sì, eccola. — La prendo, grazie!'],
      ],
    },

    forts1: {
      w: [
        ['ieri', 'igår'], ['l’altro ieri', 'i förrgår'], ['settimana scorsa', 'förra veckan'],
        ['vacanza', 'semester'], ['viaggio', 'resa'], ['ricordare', 'minnas'], ['raccontare', 'berätta'],
        ['prima', 'först/före'], ['poi', 'sedan'], ['durante', 'under'], ['infine', 'slutligen'],
        ['stanco', 'trött'], ['contento', 'glad'], ['deluso', 'besviken'], ['sorpreso', 'förvånad'],
        ['quindi', 'därför'], ['però', 'men'], ['mentre', 'medan'], ['già', 'redan'], ['ancora', 'fortfarande'],
      ],
      p: [
        ['Sono andato in vacanza in Sicilia.', 'Jag åkte på semester till Sicilien.'],
        ['Abbiamo visitato molti monumenti.', 'Vi besökte många monument.'],
        ['Mentre mangiavo, è arrivato mio fratello.', 'Medan jag åt kom min bror.'],
        ['Da bambino giocavo a calcio.', 'Som barn spelade jag fotboll.'],
        ['Non ho mai visto Venezia.', 'Jag har aldrig sett Venedig.'],
        ['Mi sono divertito molto.', 'Jag hade mycket roligt.'],
        ['Era una giornata bellissima.', 'Det var en vacker dag.'],
        ['Che cosa hai fatto ieri?', 'Vad gjorde du igår?'],
      ],
      g: [
        {
          title: 'Passato prossimo och imperfetto',
          rule: 'Använd passato prossimo för avslutade händelser och imperfetto för det som pågick, upprepades eller beskrev bakgrunden. Ofta kombineras de: mentre mangiavo (bakgrund), è arrivato (händelse).',
          examples: [['Ieri ho visto un film.', 'Igår såg jag en film.'], ['Da bambino giocavo sempre fuori.', 'Som barn lekte jag alltid ute.'], ['Pioveva quando sono uscito.', 'Det regnade när jag gick ut.']],
        },
        {
          title: 'Participiets kongruens med essere',
          rule: 'När hjälpverbet är essere anpassas participiet efter subjektet: sono andato/andata, siamo partiti/partite. Med avere är participiet oförändrat: ho mangiato.',
          examples: [['Maria è andata a Roma.', 'Maria har åkt till Rom.'], ['I ragazzi sono partiti.', 'Pojkarna har åkt.'], ['Abbiamo mangiato la pizza.', 'Vi har ätit pizza.']],
        },
        {
          title: 'Tidsuttryck som styr tempus',
          rule: 'Ieri, la settimana scorsa och nel 2020 pekar på avslutad tid och tar passato prossimo. Sempre, ogni giorno och di solito beskriver vanor och tar imperfetto.',
          examples: [['La settimana scorsa sono andato a Firenze.', 'Förra veckan åkte jag till Florens.'], ['Di solito andavo in bicicletta.', 'Vanligtvis cyklade jag.'], ['Ogni estate visitavamo i nonni.', 'Varje sommar besökte vi morföräldrarna.']],
        },
      ],
      v: [
        { inf: 'andare', sv: 'åka/gå', forms: [['sono andato', 'jag har åkt'], ['sei andato', 'du har åkt'], ['è andato', 'han har åkt'], ['siamo andati', 'vi har åkt']] },
        { inf: 'vedere', sv: 'se', forms: [['ho visto', 'jag har sett'], ['hai visto', 'du har sett'], ['ha visto', 'han/hon har sett']] },
        { inf: 'prendere', sv: 'ta', forms: [['ho preso', 'jag har tagit'], ['hai preso', 'du har tagit'], ['ha preso', 'han/hon har tagit']] },
      ],
      r: {
        title: 'Ricordi d’infanzia',
        text: ['Da bambino abitavo in un piccolo paese vicino al mare.', 'Ogni estate andavamo in spiaggia con i nonni.', 'Mio nonno pescava e io guardavo le barche.', 'Un giorno ho trovato un granchio e l’ho portato a casa.', 'Era un’estate bellissima.'],
        sv: ['Som barn bodde jag i en liten by nära havet.', 'Varje sommar åkte vi till stranden med morföräldrarna.', 'Min morfar fiskade och jag tittade på båtarna.', 'En dag hittade jag en krabba och tog med den hem.', 'Det var en underbar sommar.'],
        questions: [
          { q: 'Var bodde personen som barn?', options: ['I en liten by nära havet', 'I Rom', 'I en stor stad', 'På en ö'], answer: 0 },
          { q: 'Vad hittade personen en dag?', options: ['En krabba', 'En fisk', 'En båt', 'En bok'], answer: 0 },
        ],
      },
      d: {
        title: 'Hur var helgen?',
        lines: [
          ['Luca', 'Com’è andato il fine settimana?', 'Hur var helgen?'],
          ['Ana', 'Bene! Sono andata a Firenze con mia sorella.', 'Bra! Jag åkte till Florens med min syster.'],
          ['Luca', 'Che cosa avete fatto?', 'Vad gjorde ni?'],
          ['Ana', 'Abbiamo visitato il Duomo e abbiamo mangiato in una trattoria.', 'Vi besökte domen och åt på en trattoria.'],
          ['Luca', 'C’era molta gente?', 'Var det mycket folk?'],
          ['Ana', 'Sì, tantissima, ma era bellissimo.', 'Ja, jättemycket, men det var underbart.'],
        ],
      },
      pr: [
        ['s sonora', 's mellan vokaler blir ofta tonande, som i "rosa": chiesa, museo, cosa.'],
        ['z', 'z kan uttalas tonlöst som "ts" i grazie eller tonande som "dz" i zero. Båda accepteras.'],
        ['frågeintonation', 'Frågor har stigande intonation i slutet. Påståenden faller. Öva genom att läsa samma mening som fråga och svar.'],
      ],
      c: [
        ['Pranzo della domenica', 'Söndagslunchen med släkten kan pågå i timmar och bestå av flera rätter. Man stannar kvar vid bordet länge.'],
        ['Passeggiata', 'Att promenera i staden före middagen, passeggiata, är en social tradition särskilt i små städer.'],
        ['Caffè', 'Efter middagen dricks espresso. Att beställa cappuccino efter lunch väcker ofta förvåning.'],
      ],
      pit: [
        ['Att passato prossimo alltid fungerar.', 'Imperfetto behövs för bakgrund och vanor: da bambino giocavo, inte ho giocato.'],
        ['Att man säger ”ho stato”.', 'Essere tar essere som hjälpverb: sono stato.'],
        ['Att participiet aldrig ändras.', 'Med essere ändras det efter subjektet: è andata, sono andati.'],
      ],
      wr: [
        ['Berätta om ett barndomsminne i fem meningar. Blanda imperfetto och passato prossimo.', 'Da bambino abitavo in campagna. Ogni estate andavo dai nonni. Un giorno ho trovato un gatto. Era piccolo e affamato. L’ho portato a casa.'],
        ['Skriv ett meddelande till en vän om vad du gjorde förra helgen.', 'Ciao! Sabato sono andato al mare con mia famiglia. Abbiamo nuotato e mangiato in un ristorante. La sera ero stanco ma contento. A presto!'],
      ],
    },

    forts2: {
      w: [
        ['futuro', 'framtid'], ['progetto', 'plan/projekt'], ['intenzione', 'avsikt'], ['speranza', 'förhoppning'],
        ['opinione', 'åsikt'], ['secondo me', 'enligt mig'], ['forse', 'kanske'], ['probabilmente', 'troligen'],
        ['confronto', 'jämförelse'], ['migliore', 'bättre/bäst'], ['peggiore', 'sämre/sämst'],
        ['più', 'mer'], ['meno', 'mindre'], ['tanto quanto', 'lika mycket som'], ['ambiente', 'miljö'],
        ['società', 'samhälle'], ['lavoro', 'arbete'], ['studiare', 'studera'], ['scegliere', 'välja'],
        ['insieme', 'tillsammans'], ['tuttavia', 'ändå/dock'],
      ],
      p: [
        ['L’anno prossimo andrò all’università.', 'Nästa år börjar jag på universitetet.'],
        ['Secondo me questo libro è più interessante.', 'Enligt mig är den här boken mer intressant.'],
        ['Penso che sia importante.', 'Jag tycker att det är viktigt.'],
        ['Se avrò tempo, verrò.', 'Om jag har tid kommer jag.'],
        ['Vorrei lavorare all’estero.', 'Jag skulle vilja arbeta utomlands.'],
        ['Non sono d’accordo con te.', 'Jag håller inte med dig.'],
        ['In confronto a prima, adesso è meglio.', 'Jämfört med tidigare är det bättre nu.'],
        ['Dobbiamo proteggere l’ambiente.', 'Vi måste skydda miljön.'],
      ],
      g: [
        {
          title: 'Futuro semplice',
          rule: 'Futuro bildas med ändelserna -ò, -ai, -à, -emo, -ete, -anno. För -are-verb dras a bort: parlerò, mentre -ere och -ire behåller vokalen: venderò, partirò. Många verb är oregelbundna: andrò, avrò, sarò, potrò.',
          examples: [['domani partirò', 'imorgon åker jag'], ['sarà difficile', 'det kommer att bli svårt'], ['avremo tempo', 'vi kommer att ha tid']],
        },
        {
          title: 'Konditionalis för artighet och önskan',
          rule: 'Condizionale används för artiga önskemål och hypotetiska resonemang. Vorrei är den vanligaste formen i vardagen och låter mindre krävande än voglio.',
          examples: [['vorrei un’informazione', 'jag skulle vilja ha en upplysning'], ['potresti venire?', 'skulle du kunna komma?'], ['sarebbe meglio aspettare', 'det vore bättre att vänta']],
        },
        {
          title: 'Komparativ och superlativ',
          rule: 'Komparativ bildas med più eller meno + adjektiv + di/che. Vissa adjektiv har egna former: buono → migliore, cattivo → peggiore. Superlativ bildas med il più + adjektiv.',
          examples: [['più alto di me', 'längre än jag'], ['meno caro di quello', 'billigare än den där'], ['il migliore della classe', 'den bästa i klassen']],
        },
      ],
      v: [
        { inf: 'andare', sv: 'åka/gå', forms: [['andrò', 'jag kommer att åka'], ['andrai', 'du kommer att åka'], ['andrà', 'han/hon kommer att åka']] },
        { inf: 'volere', sv: 'vilja', forms: [['vorrei', 'jag skulle vilja'], ['vorresti', 'du skulle vilja'], ['vorrebbe', 'han/hon skulle vilja']] },
        { inf: 'potere', sv: 'kunna', forms: [['potrò', 'jag kommer att kunna'], ['potrei', 'jag skulle kunna'], ['potrebbe', 'han/hon skulle kunna']] },
      ],
      r: {
        title: 'Una città che cambia',
        text: ['Negli ultimi anni la mia città è cambiata molto.', 'Prima c’erano poche biciclette, mentre adesso ci sono piste ciclabili ovunque.', 'Secondo me è un miglioramento, anche se alcuni negozi hanno chiuso.', 'In futuro spero che ci siano più spazi verdi per i giovani.', 'Se avremo tempo, parteciperemo al progetto del comune.'],
        sv: ['Under de senaste åren har min stad förändrats mycket.', 'Tidigare fanns det få cyklar, medan det nu finns cykelbanor överallt.', 'Enligt mig är det en förbättring, även om några affärer har stängt.', 'I framtiden hoppas jag att det finns fler grönområden för unga.', 'Om vi har tid kommer vi att delta i kommunens projekt.'],
        questions: [
          { q: 'Vad har blivit bättre enligt texten?', options: ['Cykelbanorna', 'Affärerna', 'Skolan', 'Vädret'], answer: 0 },
          { q: 'Vad hoppas personen på?', options: ['Fler grönområden', 'Fler bilar', 'Större affärer', 'Längre skoldagar'], answer: 0 },
        ],
      },
      d: {
        title: 'Vilken film ska vi se?',
        lines: [
          ['Ana', 'Che film vuoi vedere stasera?', 'Vilken film vill du se ikväll?'],
          ['Luca', 'Secondo me il nuovo film italiano è più interessante.', 'Enligt mig är den nya italienska filmen mer intressant.'],
          ['Ana', 'Non sono d’accordo. Preferisco una commedia.', 'Jag håller inte med. Jag föredrar en komedi.'],
          ['Luca', 'Va bene, ma poi scegli tu il ristorante.', 'Okej, men sedan väljer du restaurangen.'],
          ['Ana', 'Affare fatto! Andremo al cinema alle otto.', 'Klart! Vi går på bio klockan åtta.'],
          ['Luca', 'Perfetto, ci vediamo lì.', 'Perfekt, vi ses där.'],
        ],
      },
      pr: [
        ['e och o', 'Öppna och slutna e och o skiljer ord: pesca (fiske) och pesca (persika). Skillnaden är regional och tränas genom att lyssna.'],
        ['sammansmältning', 'I flytande tal smälter vokaler samman: come è → com’è. Undvik att göra tydliga pauser mellan ord.'],
        ['satsbetoning', 'Betona det viktigaste ordet i meningen. I italienskan ligger ofta betoningen sent i satsen.'],
      ],
      c: [
        ['Università', 'Universitetsstudier är vanliga och många program har antagningsprov, särskilt inom medicin och arkitektur.'],
        ['Volontariato', 'Frivilligarbete är utbrett bland unga, ofta inom miljö, kultur och stöd till äldre.'],
        ['Ambiente', 'Klimat, luftkvalitet och avfall är återkommande politiska frågor, särskilt i norra Italien.'],
      ],
      pit: [
        ['Att skriva ”penso che è”.', 'Efter åsiktsverb krävs congiuntivo: penso che sia.'],
        ['Att säga ”più buono”.', 'Buono har komparativen migliore och superlativ il migliore. Più buono används bara om smak.'],
        ['Att futuro används om allt som händer framåt.', 'Nära framtid uttrycks ofta med presens: stasera vado al cinema.'],
      ],
      wr: [
        ['Skriv fem meningar om dina planer efter gymnasiet. Använd futuro, vorrei och en komparativ.', 'L’anno prossimo andrò all’università. Vorrei studiare lingue perché sono più interessante di economia. Se avrò tempo, lavorerò in Italia. Spero che sia possibile. In futuro vorrei vivere all’estero.'],
        ['Skriv en kort recension av en film eller bok med din åsikt.', 'Secondo me questo film è molto interessante. La storia è più complessa di quanto sembri. Gli attori sono bravi, anche se il finale è prevedibile. In conclusione, lo consiglio.'],
      ],
    },

    fordj1: {
      w: [
        ['nonostante', 'trots'], ['tuttavia', 'dock/ändå'], ['pertanto', 'därför'], ['inoltre', 'dessutom'],
        ['invece', 'i stället'], ['anzi', 'snarare'], ['addirittura', 'till och med'], ['evidente', 'uppenbar'],
        ['conseguenza', 'konsekvens'], ['causa', 'orsak'], ['sviluppo', 'utveckling'], ['ricerca', 'forskning'],
        ['esperienza', 'erfarenhet'], ['opportunità', 'möjlighet'], ['rischio', 'risk'],
        ['responsabilità', 'ansvar'], ['società', 'samhälle'], ['generazione', 'generation'],
        ['pregiudizio', 'fördom'], ['benessere', 'välbefinnande'], ['dibattito', 'debatt'],
      ],
      p: [
        ['Nonostante le difficoltà, ha continuato.', 'Trots svårigheterna fortsatte han.'],
        ['È evidente che il problema richiede soluzioni.', 'Det är uppenbart att problemet kräver lösningar.'],
        ['Da un lato è utile, dall’altro crea dipendenza.', 'Å ena sidan är det användbart, å andra sidan skapar det beroende.'],
        ['Inoltre è importante considerare i costi.', 'Dessutom är det viktigt att beakta kostnaderna.'],
        ['Ciò significa che serve un cambiamento.', 'Det betyder att en förändring behövs.'],
        ['Si tratta di un fenomeno complesso.', 'Det handlar om ett komplext fenomen.'],
        ['Vale la pena riflettere su questo tema.', 'Det är värt att reflektera över detta tema.'],
        ['La situazione è migliorata rispetto a dieci anni fa.', 'Situationen har förbättrats jämfört med för tio år sedan.'],
      ],
      g: [
        {
          title: 'Congiuntivo presente',
          rule: 'Congiuntivo används efter uttryck för åsikt, osäkerhet, vilja och känsla: penso che sia, è importante che tu venga, benché sia tardi. Ändelser: -i, -i, -i, -iamo, -iate, -ino för -are-verb; -a, -a, -a, -iamo, -iate, -ano för -ere och -ire.',
          examples: [['penso che sia giusto', 'jag tycker att det är rätt'], ['benché sia stanco', 'trots att jag är trött'], ['spero che venga', 'jag hoppas att han kommer']],
        },
        {
          title: 'Relativsatser med che och cui',
          rule: 'Che är subjekt eller objekt i relativsatsen: il libro che leggo. Cui används efter preposition: la persona con cui parlo, il motivo per cui studio.',
          examples: [['la ragazza che vedo', 'flickan som jag ser'], ['la città in cui vivo', 'staden där jag bor'], ['il motivo per cui studio', 'anledningen till att jag studerar']],
        },
        {
          title: 'Periodo ipotetico typ 1',
          rule: 'Verklig hypotes: se + presens/futuro i bisatsen, presens/futuro i huvudsatsen. Se piove, resto a casa. Se avrò tempo, verrò.',
          examples: [['Se studi, impari.', 'Om du studerar lär du dig.'], ['Se farà bel tempo, andremo al mare.', 'Om det blir fint väder åker vi till havet.'], ['Se non capisci, chiedi.', 'Om du inte förstår, fråga.']],
        },
      ],
      v: [
        { inf: 'essere', sv: 'vara', forms: [['che io sia', 'att jag är'], ['che tu sia', 'att du är'], ['che sia', 'att han/hon är'], ['che siamo', 'att vi är']] },
        { inf: 'avere', sv: 'ha', forms: [['che io abbia', 'att jag har'], ['che tu abbia', 'att du har'], ['che abbia', 'att han/hon har']] },
        { inf: 'fare', sv: 'göra', forms: [['che io faccia', 'att jag gör'], ['che tu faccia', 'att du gör'], ['che faccia', 'att han/hon gör']] },
      ],
      r: {
        title: 'Giovani e social media',
        text: ['I social media fanno parte della vita quotidiana di quasi tutti i giovani.', 'Da un lato offrono occasioni di contatto e informazione, dall’altro possono aumentare l’ansia e la solitudine.', 'Alcuni studi mostrano che un uso eccessivo riduce la concentrazione.', 'Penso che sia necessario insegnare un uso consapevole fin dalla scuola.', 'Inoltre le piattaforme dovrebbero assumersi maggiori responsabilità.'],
        sv: ['Sociala medier är en del av nästan alla ungas vardag.', 'Å ena sidan erbjuder de möjligheter till kontakt och information, å andra sidan kan de öka ångest och ensamhet.', 'Vissa studier visar att överdriven användning minskar koncentrationen.', 'Jag anser att medveten användning måste läras ut redan i skolan.', 'Dessutom borde plattformarna ta ett större ansvar.'],
        questions: [
          { q: 'Vad säger texten om sociala medier?', options: ['De har både fördelar och nackdelar', 'De är bara skadliga', 'De är bara positiva', 'Ingen använder dem'], answer: 0 },
          { q: 'Vad föreslår texten?', options: ['Undervisning i medveten användning', 'Förbud', 'Fler appar', 'Inget'], answer: 0 },
        ],
      },
      d: {
        title: 'Debatt om skärmtid',
        lines: [
          ['Luca', 'Secondo me i social media sono un problema per i giovani.', 'Enligt mig är sociala medier ett problem för unga.'],
          ['Ana', 'Non sono del tutto d’accordo: dipende da come si usano.', 'Jag håller inte helt med: det beror på hur man använder dem.'],
          ['Luca', 'Però i dati mostrano che diminuisce la concentrazione.', 'Men data visar att koncentrationen minskar.'],
          ['Ana', 'È vero, tuttavia è importante distinguere tra uso e abuso.', 'Det stämmer, men det är viktigt att skilja mellan bruk och missbruk.'],
          ['Luca', 'Allora sei d’accordo che serve una legge?', 'Då håller du med om att en lag behövs?'],
          ['Ana', 'Penso che sia più utile educare che vietare.', 'Jag tycker att utbildning är mer användbart än förbud.'],
        ],
      },
      pr: [
        ['register', 'Formellt tal har långsammare tempo och tydligare artikulation. Undvik sammandragningar som com’è i formella sammanhang.'],
        ['s intervokalisk', 'I formellt tal uttalas s mellan vokaler ofta tonlöst i norr och tonande i söder. Välj en konsekvent variant.'],
        ['pausering', 'Pauser vid kommatecken och bindeord gör längre resonemang begripliga. Öva att läsa högt med pauser.'],
      ],
      c: [
        ['Nord och Syd', 'Skillnader i ekonomi, arbete och traditioner mellan norra och södra Italien påverkar vardagsliv och migration.'],
        ['Famiglia', 'Familjen är fortfarande en viktig trygghet, och flera generationer bor ofta nära varandra.'],
        ['Emigrazione', 'Under 1900-talet emigrerade miljoner italienare, och deras kultur lever vidare i Argentina, USA och Frankrike.'],
      ],
      pit: [
        ['Att congiuntivo bara hör till skriftspråk.', 'Congiuntivo används också i tal efter penso che, spero che och benché.'],
        ['Att che kan ersätta cui efter preposition.', 'Efter preposition används cui: la persona con cui parlo, inte con che parlo.'],
        ['Att ”invece” betyder ”i stället för”.', 'Invece betyder i stället/däremot och står ofta först i satsen: invece io resto a casa.'],
      ],
      wr: [
        ['Skriv en kort text om en samhällsfråga där du använder minst tre bindeord och en congiuntivo.', 'Penso che il volontariato sia importante per i giovani. Da un lato aiuta gli altri, dall’altro sviluppa competenze. Inoltre crea legami sociali. Tuttavia richiede tempo. In conclusione, credo che la scuola dovrebbe sostenerlo.'],
        ['Jämför livet i Sverige och Italien i fem meningar. Använd däremot, dessutom och en relativsats.', 'In Svezia le giornate sono più corte d’inverno, mentre in Italia c’è più luce. Inoltre gli orari dei pasti sono diversi. La città in cui vivo è tranquilla. Tuttavia mi mancano i caffè italiani. Penso che entrambi i paesi abbiano vantaggi.'],
      ],
    },

    fordj2: {
      w: [
        ['argomentare', 'argumentera'], ['sostenere', 'hävda/stödja'], ['obiettare', 'invända'],
        ['dimostrare', 'visa'], ['esempio', 'exempel'], ['statistica', 'statistik'], ['fonte', 'källa'],
        ['affidabile', 'tillförlitlig'], ['pregiudizio', 'fördom'], ['dibattito', 'debatt'],
        ['proposta', 'förslag'], ['soluzione', 'lösning'], ['vantaggio', 'fördel'], ['svantaggio', 'nackdel'],
        ['tuttavia', 'dock'], ['pertanto', 'därför'], ['conclusione', 'slutsats'], ['soprattutto', 'framför allt'],
        ['persino', 'till och med'], ['d’altra parte', 'å andra sidan'],
      ],
      p: [
        ['Alcuni sostengono che il problema sia grave.', 'Vissa hävdar att problemet är allvarligt.'],
        ['Tuttavia i dati mostrano che la situazione migliora.', 'Dock visar data att situationen förbättras.'],
        ['Prendiamo ad esempio il sistema scolastico.', 'Låt oss ta skolsystemet som exempel.'],
        ['In conclusione, ritengo che sia necessaria una riforma.', 'Sammanfattningsvis anser jag att en reform är nödvändig.'],
        ['D’altra parte è vero che i costi aumentano.', 'Å andra sidan är det sant att kostnaderna ökar.'],
        ['È fondamentale distinguere tra causa ed effetto.', 'Det är avgörande att skilja mellan orsak och verkan.'],
        ['Non bisogna trascurare le conseguenze sociali.', 'Man får inte försumma de sociala konsekvenserna.'],
        ['La ricerca è stata condotta su mille studenti.', 'Studien genomfördes på tusen elever.'],
      ],
      g: [
        {
          title: 'Passivo',
          rule: 'Passiv bildas med essere eller venire + participio passato: La legge è stata approvata / La legge viene approvata. Venire betonar själva händelsen, essere resultatet.',
          examples: [['Il libro è stato scritto nel 2020.', 'Boken skrevs 2020.'], ['La notizia viene pubblicata ogni giorno.', 'Nyheten publiceras varje dag.'], ['Le decisioni sono prese dal governo.', 'Besluten fattas av regeringen.']],
        },
        {
          title: 'Gerundio',
          rule: 'Gerundio uttrycker samtidighet, orsak eller sätt: studiando (genom att studera), vedendo (när jag såg). Formas med -ando för -are och -endo för -ere/-ire.',
          examples: [['Studiando ogni giorno, impari.', 'Genom att studera varje dag lär du dig.'], ['Vedendo il film, ho capito il libro.', 'När jag såg filmen förstod jag boken.'], ['Pur essendo stanco, è venuto.', 'Trots att han var trött kom han.']],
        },
        {
          title: 'Periodo ipotetico typ 2 och indirekt tal',
          rule: 'Overklig hypotes i nuet: se + imperfetto congiuntivo, condizionale: Se avessi tempo, verrei. Indirekt tal flyttar tempus: ”Vengo domani” → Ha detto che sarebbe venuto domani.',
          examples: [['Se potessi, viaggerei.', 'Om jag kunde skulle jag resa.'], ['Ha detto che sarebbe arrivato tardi.', 'Han sa att han skulle komma sent.'], ['Se fossi ricco, comprerei una casa.', 'Om jag var rik skulle jag köpa ett hus.']],
        },
      ],
      v: [
        { inf: 'essere (passivo)', sv: 'bli/vara', forms: [['è approvato', 'godkänns'], ['è stato approvato', 'godkändes'], ['viene approvato', 'godkänns (händelse)']] },
        { inf: 'dire', sv: 'säga', forms: [['ho detto', 'jag har sagt'], ['ha detto che', 'han/hon sa att'], ['direbbero', 'de skulle säga']] },
        { inf: 'credere', sv: 'tro', forms: [['credo che sia', 'jag tror att det är'], ['credevo che fosse', 'jag trodde att det var'], ['crederanno', 'de kommer att tro']] },
      ],
      r: {
        title: 'Il futuro del lavoro',
        text: ['Secondo una recente ricerca, entro il 2030 molte professioni cambieranno profondamente.', 'Alcuni sostengono che l’intelligenza artificiale eliminerà milioni di posti di lavoro.', 'Tuttavia i dati mostrano che nasceranno nuove competenze e nuove figure professionali.', 'D’altra parte è vero che la transizione sarà difficile per chi ha competenze limitate.', 'In conclusione, ritengo che la formazione continua sia la risposta più efficace.'],
        sv: ['Enligt en färsk studie kommer många yrken att förändras i grunden före 2030.', 'Vissa hävdar att artificiell intelligens kommer att eliminera miljoner arbetstillfällen.', 'Dock visar data att nya kompetenser och yrkesroller kommer att uppstå.', 'Å andra sidan är det sant att omställningen blir svår för dem med begränsad kompetens.', 'Sammanfattningsvis anser jag att kontinuerlig utbildning är det mest effektiva svaret.'],
        questions: [
          { q: 'Vad hävdar vissa enligt texten?', options: ['Att AI tar bort jobb', 'Att AI inte påverkar jobb', 'Att alla blir rika', 'Att skolan stänger'], answer: 0 },
          { q: 'Vad föreslår skribenten?', options: ['Kontinuerlig utbildning', 'Förbud mot AI', 'Färre jobb', 'Inget'], answer: 0 },
        ],
      },
      d: {
        title: 'Formell diskussion',
        lines: [
          ['Moderator', 'Lei sostiene che la tecnologia migliori la scuola?', 'Anser ni att tekniken förbättrar skolan?'],
          ['Ana', 'In parte sì, ma è fondamentale distinguere tra strumenti e metodo.', 'Delvis, men det är avgörande att skilja mellan verktyg och metod.'],
          ['Moderator', 'Quali sono i rischi?', 'Vilka är riskerna?'],
          ['Ana', 'Il rischio è che gli studenti diventino passivi. Per questo servono regole chiare.', 'Risken är att eleverna blir passiva. Därför behövs tydliga regler.'],
          ['Moderator', 'E quali vantaggi vede?', 'Och vilka fördelar ser ni?'],
          ['Ana', 'L’accesso alle fonti e la possibilità di personalizzare lo studio.', 'Tillgången till källor och möjligheten att individualisera studierna.'],
        ],
      },
      pr: [
        ['formell intonation', 'Formella samtal har jämnare intonation och färre känslouttryck. Betona nyckelord i stället för hela satser.'],
        ['tydlighet', 'I argumenterande tal är tydlig artikulation viktigare än hastighet. Dela upp långa meningar.'],
        ['paus', 'En kort paus före slutsatsen markerar struktur och hjälper lyssnaren.'],
      ],
      c: [
        ['Media', 'Italiensk media domineras av några stora aktörer, och regionala nyheter har fortfarande stark ställning.'],
        ['Scuola', 'Debatten om skolan handlar ofta om likvärdighet mellan norr och söder samt om digitalisering.'],
        ['Immigrazione', 'Migration är en politiskt laddad fråga där både humanitära och ekonomiska perspektiv lyfts.'],
      ],
      pit: [
        ['Att passiv alltid bildas med essere.', 'Venire används också: viene pubblicato. Essere betonar resultatet.'],
        ['Att dubbel negation är fel.', 'Italienska använder ofta dubbel negation: Non ho visto nessuno.'],
        ['Att informellt språk passar i debatt.', 'I formella sammanhang undviks slang och förkortningar. Använd Lei och fullständiga satser.'],
      ],
      wr: [
        ['Skriv en argumenterande text i fem meningar om teknik i skolan. Använd minst två bindeord och en passiv konstruktion.', 'La tecnologia è sempre più presente nelle scuole. Da un lato facilita l’accesso alle informazioni, dall’altro può distrarre. Inoltre le competenze digitali sono richieste nel lavoro. Tuttavia è necessario un uso consapevole. In conclusione, ritengo che la tecnologia debba essere integrata con metodo.'],
        ['Sammanfatta en nyhetsartikel och värdera källan i fem meningar.', 'L’articolo parla di un aumento dei prezzi. Secondo i dati citati, la causa principale è energetica. Tuttavia la fonte non è specificata. Pertanto la notizia va verificata. In conclusione, servono più informazioni.'],
      ],
    },

    fordj3: {
      w: [
        ['sfumatura', 'nyans'], ['metafora', 'metafor'], ['ironia', 'ironi'], ['tono', 'ton'],
        ['registro', 'register'], ['espressione idiomatica', 'idiomatiskt uttryck'], ['in effetti', 'faktiskt'],
        ['senz’altro', 'utan tvekan'], ['per così dire', 'så att säga'], ['a mio avviso', 'enligt min mening'],
        ['d’altronde', 'å andra sidan'], ['bensì', 'utan snarare'], ['affinché', 'för att'],
        ['qualora', 'ifall'], ['purché', 'förutsatt att'], ['sebbene', 'fastän'], ['ove', 'där/om'],
        ['nondimeno', 'icke desto mindre'], ['persuasivo', 'övertygande'], ['ambiguità', 'tvetydighet'],
      ],
      p: [
        ['A mio avviso, la questione è più complessa.', 'Enligt min mening är frågan mer komplex.'],
        ['Se avessi saputo, sarei venuto.', 'Om jag hade vetat skulle jag ha kommit.'],
        ['Benché fosse stanco, continuò.', 'Fastän han var trött fortsatte han.'],
        ['Purché siate d’accordo, procediamo.', 'Förutsatt att ni är överens fortsätter vi.'],
        ['Non è tanto una questione di soldi quanto di tempo.', 'Det är inte så mycket en fråga om pengar som om tid.'],
        ['Per così dire, il dado è tratto.', 'Så att säga är tärningen kastad.'],
        ['L’autore suggerisce, senza dirlo esplicitamente, che...', 'Författaren antyder, utan att säga det explicit, att...'],
        ['Il tono è ironico, quasi amaro.', 'Tonläget är ironiskt, nästan bittert.'],
      ],
      g: [
        {
          title: 'Congiuntivo imperfetto och trapassato',
          rule: 'Imperfekt congiuntivo används i hypotetiska och litterära sammanhang: se avessi, se fosse. Trapassato congiuntivo (avessi fatto, fossi andato) används om det som inte hände i det förflutna.',
          examples: [['se avessi tempo, leggerei', 'om jag hade tid skulle jag läsa'], ['se fosse venuto, avremmo parlato', 'om han hade kommit skulle vi ha pratat'], ['benché non lo sapesse', 'fastän han inte visste det']],
        },
        {
          title: 'Periodo ipotetico typ 3 och blandade typer',
          rule: 'Overklig hypotes i det förflutna: se + trapassato congiuntivo, condizionale passato. Se avessi studiato, avrei superato l’esame. Blandad typ: se avessi studiato, ora sarei più tranquillo.',
          examples: [['Se avessi saputo, sarei venuto.', 'Om jag hade vetat skulle jag ha kommit.'], ['Se non fosse piovuto, saremmo usciti.', 'Om det inte hade regnat skulle vi ha gått ut.'], ['Se avessi letto il libro, capiresti il film.', 'Om du hade läst boken skulle du förstå filmen.']],
        },
        {
          title: 'Register, inversion och nominalisering',
          rule: 'Formellt och litterärt språk använder inversion och nominalisering: ”È questa la ragione per cui...” i stället för ”Questa è la ragione...”. Nominalisering gör texten tätare men mindre direkt.',
          examples: [['È questa la vera difficoltà.', 'Detta är den verkliga svårigheten.'], ['L’aumento dei prezzi preoccupa le famiglie.', 'Prisökningen oroar familjerna.'], ['Non senza difficoltà, riuscì a partire.', 'Inte utan svårigheter lyckades han resa.']],
        },
      ],
      v: [
        { inf: 'essere', sv: 'vara', forms: [['fossi', 'att jag vore'], ['fosse', 'att han/hon vore'], ['fossimo', 'att vi vore']] },
        { inf: 'avere', sv: 'ha', forms: [['avessi', 'att jag hade'], ['avesse', 'att han/hon hade'], ['avessimo', 'att vi hade']] },
        { inf: 'venire', sv: 'komma', forms: [['venissi', 'att jag kom'], ['venisse', 'att han/hon kom'], ['fosse venuto', 'att han hade kommit']] },
      ],
      r: {
        title: 'La città invisibile',
        text: ['La città, a guardarla di sera, sembrava un organismo vivo.', 'Le luci dei negozi si accendevano una dopo l’altra, come se qualcuno le chiamasse.', 'Se non ci fosse stato quel rumore lontano, si sarebbe potuto credere che il tempo si fosse fermato.', 'L’autore non descrive la città per quello che è, bensì per quello che potrebbe diventare.', 'Il tono è malinconico, ma non privo di ironia.'],
        sv: ['Staden, sedd om kvällen, liknade en levande organism.', 'Butikernas ljus tändes efter varandra, som om någon ropade på dem.', 'Om inte det där avlägsna ljudet hade funnits hade man kunnat tro att tiden stannat.', 'Författaren beskriver inte staden som den är, utan som den skulle kunna bli.', 'Tonläget är melankoliskt, men inte utan ironi.'],
        questions: [
          { q: 'Vad jämförs staden med?', options: ['En levande organism', 'En maskin', 'En bok', 'Ett hav'], answer: 0 },
          { q: 'Hur beskrivs tonläget?', options: ['Melankoliskt men ironiskt', 'Glatt', 'Argt', 'Neutralt'], answer: 0 },
        ],
      },
      d: {
        title: 'Nyanserad diskussion',
        lines: [
          ['Luca', 'A mio avviso, il romanzo è più ambiguo di quanto sembri.', 'Enligt min mening är romanen mer tvetydig än den verkar.'],
          ['Ana', 'Sono d’accordo, sebbene alcuni critici lo considerino lineare.', 'Jag håller med, fastän vissa kritiker anser den vara linjär.'],
          ['Luca', 'Forse l’ironia serve proprio a nascondere il messaggio.', 'Kanske är ironin just till för att dölja budskapet.'],
          ['Ana', 'Purché non si legga la fine come una resa.', 'Förutsatt att man inte läser slutet som ett nederlag.'],
          ['Luca', 'Senz’altro. D’altronde l’autore stesso ha parlato di una conclusione aperta.', 'Utan tvekan. Å andra sidan har författaren själv talat om ett öppet slut.'],
          ['Ana', 'Allora è questa apertura che rende il testo moderno.', 'Då är det denna öppenhet som gör texten modern.'],
        ],
      },
      pr: [
        ['ironi', 'Ironi hörs genom överdriven betoning och sänkt ton i slutet av meningen. Utan intonation kan den uppfattas som allvar.'],
        ['litterär läsning', 'Långsammare tempo och tydlig pausering vid skiljetecken gör litterära texter begripliga.'],
        ['regional variation', 'Uttalet varierar kraftigt mellan norr och söder. Målspråksnormen i undervisningen är oftast ett neutralt standardspråk.'],
      ],
      c: [
        ['Letteratura', 'Italiensk litteratur från Dante till nutida författare är en viktig del av den kulturella identiteten.'],
        ['Cinema', 'Italiensk film har en stark tradition från neorealismen till samtida regissörer.'],
        ['Identità', 'Regionala identiteter är starka, och mat, dialekt och lokala traditioner skiljer sig mellan regioner.'],
      ],
      pit: [
        ['Att typ 3-hypoteser kan blandas fritt med presens.', 'Typ 3 kräver trapassato congiuntivo + condizionale passato: se avessi saputo, sarei venuto.'],
        ['Att bensì betyder ”men”.', 'Bensì betyder snarare och används efter negation: non è un problema, bensì un’opportunità.'],
        ['Att idiomatiska uttryck kan översättas ordagrant.', 'Uttryck som il dado è tratto måste förstås som helhet, inte ord för ord.'],
      ],
      wr: [
        ['Skriv en kort litterär analys av en text du läst. Använd minst en typ 3-hypotes och två nyansord.', 'Il testo è più complesso di quanto sembri. Se l’autore avesse scelto un finale chiuso, il messaggio sarebbe stato diverso. Il tono è ironico, quasi amaro. Tuttavia l’ambiguità è voluta. A mio avviso, è proprio questa apertura a rendere il racconto moderno.'],
        ['Skriv en recension med nyanserad värdering av en film.', 'Il film è senz’altro ambizioso. Sebbene la prima parte sia lenta, la seconda è persuasiva. Il regista suggerisce più di quanto dica. D’altronde alcune scene risultano ridondanti. Nel complesso, lo consiglio a chi ama il cinema d’autore.'],
      ],
    },
  },
};
