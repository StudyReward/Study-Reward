// Ljudmaterial för årskurs 1–3: bokstäver, siffror, ord, meningar,
// instruktioner, berättelse, dialog och frågor med svar.
//
// Varje post har formen { label, note, say } där `say` är exakt det som läses
// upp. Materialet är skrivet för att kunna lyssnas på utan att barnet läser
// själv, och varje rad kan spelas hur många gånger som helst.

const item = (label, note, say) => ({ label, note: note ?? '', say: say ?? label });

const LETTER_WORDS = [
  ['A', 'apa'], ['B', 'boll'], ['C', 'citron'], ['D', 'docka'], ['E', 'elefant'],
  ['F', 'fisk'], ['G', 'gitarr'], ['H', 'hatt'], ['I', 'igloo'], ['J', 'jordgubbe'],
  ['K', 'katt'], ['L', 'lejon'], ['M', 'mus'], ['N', 'nos'], ['O', 'orm'],
  ['P', 'päron'], ['Q', 'quiz', 'Q finns nästan bara i lånade ord, som quiz.'], ['R', 'ros'], ['S', 'sol'],
  ['T', 'tåg'], ['U', 'uggla'], ['V', 'vante'], ['W', 'webb', 'W finns mest i lånade ord, som webb och wow.'],
  ['X', 'xylofon', 'X låter som ks, som i xylofon.'], ['Y', 'yxa'], ['Z', 'zebra', 'Z finns mest i lånade ord, som zebra.'],
  ['Å', 'ål'], ['Ä', 'äpple'], ['Ö', 'öga'],
];

const NUMBERS = [
  ['0', 'noll'], ['1', 'ett'], ['2', 'två'], ['3', 'tre'], ['4', 'fyra'], ['5', 'fem'],
  ['6', 'sex'], ['7', 'sju'], ['8', 'åtta'], ['9', 'nio'], ['10', 'tio'], ['11', 'elva'],
  ['12', 'tolv'], ['13', 'tretton'], ['14', 'fjorton'], ['15', 'femton'], ['16', 'sexton'],
  ['17', 'sjutton'], ['18', 'arton'], ['19', 'nitton'], ['20', 'tjugo'], ['30', 'trettio'],
  ['40', 'fyrtio'], ['50', 'femtio'], ['60', 'sextio'], ['70', 'sjuttio'], ['80', 'åttio'],
  ['90', 'nittio'], ['100', 'hundra'],
];

const SVENSKA_ORD = [
  ['hund', 'Hunden springer.'], ['katt', 'Katten sover.'], ['sol', 'Solen lyser.'],
  ['regn', 'Det regnar idag.'], ['bok', 'Jag läser en bok.'], ['boll', 'Vi leker med bollen.'],
  ['äpple', 'Jag äter ett äpple.'], ['bil', 'Bilen är röd.'], ['blomma', 'Blomman luktar gott.'],
  ['fågel', 'Fågeln sjunger.'], ['skola', 'Jag går i skolan.'], ['vän', 'Min vän heter Ali.'],
];

const ENGELSKA_ORD = [
  ['dog', 'en hund'], ['cat', 'en katt'], ['sun', 'sol'], ['rain', 'regn'], ['book', 'en bok'],
  ['ball', 'en boll'], ['apple', 'ett äpple'], ['car', 'en bil'], ['flower', 'en blomma'],
  ['bird', 'en fågel'], ['school', 'skola'], ['friend', 'en vän'],
];

const BEGREPP = [
  ['plus', 'att lägga ihop, som 2 + 3'],
  ['minus', 'att ta bort, som 5 − 2'],
  ['lika med', 'båda sidor är lika mycket'],
  ['cirkel', 'en rund form utan hörn'],
  ['kvadrat', 'fyra lika långa sidor och fyra hörn'],
  ['triangel', 'tre sidor och tre hörn'],
  ['vatten', 'vi dricker det och det finns i sjöar'],
  ['luft', 'den finns runt omkring oss, vi andas den'],
  ['årstid', 'vår, sommar, höst och vinter'],
  ['karta', 'en bild av ett landskap uppifrån'],
  ['familj', 'människor som hör ihop'],
  ['känsla', 'till exempel glad, ledsen eller rädd'],
];

const SVENSKA_MENINGAR = [
  ['Jag heter Alma.', ''],
  ['Jag är sju år.', ''],
  ['Det är en katt.', ''],
  ['Jag tycker om att läsa.', ''],
  ['Var är min väska?', 'En fråga. Rösten går upp i slutet.'],
  ['Idag är det soligt.', ''],
  ['Kan du hjälpa mig?', 'En fråga.'],
  ['Jag bor i Sverige.', ''],
];

const ENGELSKA_MENINGAR = [
  ['My name is Alma.', 'Jag heter Alma.'],
  ['I am seven years old.', 'Jag är sju år.'],
  ['It is a cat.', 'Det är en katt.'],
  ['I like to read.', 'Jag tycker om att läsa.'],
  ['Where is my bag?', 'Var är min väska?'],
  ['It is sunny today.', 'Idag är det soligt.'],
  ['Can you help me?', 'Kan du hjälpa mig?'],
  ['I live in Sweden.', 'Jag bor i Sverige.'],
];

const INSTRUKTIONER = [
  ['Lyssna noga.', 'Lyssna på hela meningen innan du svarar.'],
  ['Titta på bilden.', 'Bilden kan hjälpa dig att förstå.'],
  ['Räkna ut svaret.', 'Använd fingrarna eller en tallinje om du behöver.'],
  ['Välj rätt alternativ.', 'Det finns bara ett rätt svar.'],
  ['Skriv på raden.', 'Skriv med stor bokstav först.'],
  ['Läs meningen högt.', 'Läs långsamt och tydligt.'],
  ['Färglägg cirkeln.', 'Cirkeln är rund.'],
  ['Räck upp handen.', 'Vänta på din tur.'],
];

const MATTE = [
  ['3 + 4 = 7', 'Tre plus fyra är lika med sju.'],
  ['5 − 2 = 3', 'Fem minus två är lika med tre.'],
  ['10 + 10 = 20', 'Tio plus tio är lika med tjugo.'],
  ['2 × 3 = 6', 'Två gånger tre är lika med sex.'],
  ['Hälften av 8 är 4', 'Hälften av åtta är fyra.'],
  ['Dubbelt så mycket som 5 är 10', 'Dubbelt så mycket som fem är tio.'],
  ['9 är större än 6', 'Nio är större än sex.'],
  ['En tredjedel av 9 är 3', 'En tredjedel av nio är tre.'],
];

export const ljudMaterial = {
  title: 'Lyssna och lär',
  intro: 'Här kan du lyssna på bokstäver, siffror, ord, meningar och berättelser. Tryck på den stora högtalaren så många gånger du vill.',
  notes: [
    'Ljudet startar bara när du trycker på högtalaren, om du inte valt automatisk uppläsning.',
    'Samma röst läser allt. Om du byter till en annan röst gör du det i enhetens inställningar.',
  ],
  sections: [
    {
      id: 'alfabetet',
      icon: '🔤',
      title: 'Bokstäver och alfabetet',
      intro: 'Svenska alfabetet har 29 bokstäver. Lyssna på bokstaven och ett ord som börjar med den.',
      layout: 'grid',
      items: LETTER_WORDS.map(([letter, word, note]) => item(
        `${letter} ${letter.toLowerCase()}`,
        word,
        `${letter}. ${word.charAt(0).toUpperCase()}${word.slice(1)}. ${note ?? ''}`.trim(),
      )),
    },
    {
      id: 'siffror',
      icon: '🔢',
      title: 'Siffror',
      intro: 'Lyssna på hur siffrorna heter och hur de låter.',
      layout: 'grid',
      items: NUMBERS.map(([digit, word]) => item(digit, word, `Siffran ${digit}. ${word.charAt(0).toUpperCase()}${word.slice(1)}.`)),
    },
    {
      id: 'ord',
      icon: '💬',
      title: 'Ord och begrepp',
      intro: 'Vanliga svenska ord med en kort mening, engelska ord med svensk översättning och begrepp från matematik, NO och SO.',
      layout: 'list',
      groups: [
        {
          title: 'Svenska ord',
          items: SVENSKA_ORD.map(([word, sentence]) => item(word, sentence, `${word}. ${sentence}`)),
        },
        {
          title: 'Engelska ord',
          items: ENGELSKA_ORD.map(([word, swedish]) => item(word, swedish, `${word}. ${swedish}.`)),
        },
        {
          title: 'Begrepp',
          items: BEGREPP.map(([word, explanation]) => item(word, explanation, `${word}. ${explanation}.`)),
        },
      ],
    },
    {
      id: 'meningar',
      icon: '📝',
      title: 'Korta meningar',
      intro: 'Lyssna på hela meningen. Läs gärna högt samtidigt.',
      layout: 'list',
      groups: [
        {
          title: 'Svenska meningar',
          items: SVENSKA_MENINGAR.map(([sentence, note]) => item(sentence, note, sentence)),
        },
        {
          title: 'Engelska meningar',
          items: ENGELSKA_MENINGAR.map(([sentence, swedish]) => item(sentence, swedish, `${sentence} ${swedish}`)),
        },
      ],
    },
    {
      id: 'instruktioner',
      icon: '👉',
      title: 'Instruktioner',
      intro: 'Så här kan en uppgift låta. Lyssna en gång till om du inte hörde allt.',
      layout: 'list',
      items: INSTRUKTIONER.map(([instruction, note]) => item(instruction, note, `${instruction} ${note}`)),
    },
    {
      id: 'matte',
      icon: '➗',
      title: 'Matematik att lyssna på',
      intro: 'Lyssna på uträkningen och hur man säger den med ord.',
      layout: 'list',
      items: MATTE.map(([expression, spoken]) => item(expression, spoken, spoken)),
    },
    {
      id: 'berattelse',
      icon: '📖',
      title: 'Berättelse',
      intro: 'Lyssna på hela berättelsen eller en bit i taget.',
      layout: 'story',
      story: {
        title: 'Katten och bollen',
        paragraphs: [
          'Det var en gång en liten katt som hette Nisse. Nisse bodde i ett rött hus vid en stor gräsmatta.',
          'En dag hittade Nisse en blå boll i trädgården. Bollen var rund och mjuk.',
          'Nisse puttade på bollen med tassen. Bollen rullade iväg över gräset.',
          'Bollen rullade in under en buske. Nisse sprang efter och tittade försiktigt.',
          'Under busken satt en liten fågel. Fågeln tittade på Nisse och på bollen.',
          'Nisse och fågeln lekte med bollen hela eftermiddagen. Sedan gick de hem och sov gott.',
        ],
      },
    },
    {
      id: 'dialog',
      icon: '🗣️',
      title: 'Dialog',
      intro: 'En dialog är ett samtal mellan två personer. Lyssna på en rad i taget eller på hela dialogen.',
      layout: 'dialogue',
      dialogue: {
        title: 'I klassrummet',
        lines: [
          ['Lärare', 'God morgon, alla!'],
          ['Elev', 'God morgon!'],
          ['Lärare', 'Idag ska vi lära oss om djur.'],
          ['Elev', 'Vad spännande! Jag tycker om hundar.'],
          ['Lärare', 'Vilket djur tycker du bäst om?'],
          ['Elev', 'Jag tycker bäst om katter.'],
        ],
      },
    },
    {
      id: 'fragor',
      icon: '❓',
      title: 'Frågor och svar',
      intro: 'Lyssna på frågan och svaret tillsammans. Testa sedan att svara själv.',
      layout: 'list',
      items: [
        item('Vad heter du?', 'Svar: Jag heter Elsa.', 'Vad heter du? Jag heter Elsa.'),
        item('Hur gammal är du?', 'Svar: Jag är åtta år.', 'Hur gammal är du? Jag är åtta år.'),
        item('Var bor du?', 'Svar: Jag bor i Göteborg.', 'Var bor du? Jag bor i Göteborg.'),
        item('Vilken är din favoritfärg?', 'Svar: Min favoritfärg är rosa.', 'Vilken är din favoritfärg? Min favoritfärg är rosa.'),
        item('Vad tycker du om att göra?', 'Svar: Jag tycker om att rita.', 'Vad tycker du om att göra? Jag tycker om att rita.'),
        item('Vad är klockan?', 'Svar: Klockan är tio.', 'Vad är klockan? Klockan är tio.'),
        item('What is your name?', 'Svar: My name is Elsa.', 'What is your name? My name is Elsa.'),
        item('How old are you?', 'Svar: I am eight years old.', 'How old are you? I am eight years old.'),
      ],
    },
  ],
};

export default ljudMaterial;
