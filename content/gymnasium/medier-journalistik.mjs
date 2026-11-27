// Medier, journalistik och kommunikation – nivå 1 och 2 (Gy25).

export const medierJournalistik1 = {
  'journalistikens-villkor': {
    title: 'Journalistikens villkor',
    summary:
      'Kapitlet behandlar journalistikens roll i demokratin, yrkesregler och hur redaktionellt arbete organiseras.',
    concepts: ['nyhetsvärde', 'publicistisk regel', 'redaktion', 'källa', 'granskning'],
    intro: [
      'Journalistik förser medborgare med information de behöver för att fatta beslut.',
      'Kapitlet behandlar journalistikens uppdrag, regler och arbetsformer.',
    ],
    parts: [
      {
        heading: '1. Uppdrag',
        paragraphs: [
          'Journalistiken ska informera, granska och ge utrymme för debatt.',
          'Oberoende från stat och ägare är en förutsättning för trovärdighet.',
          'Nyhetsförmedling skiljer sig från åsiktsmaterial och reklam.',
        ],
      },
      {
        heading: '2. Yrkesregler',
        paragraphs: [
          'Publicistiska regler kräver saklighet, opartiskhet och respekt för personlig integritet.',
          'Uppgifter ska kontrolleras och källor värderas.',
          'Rättelser och bemötanden ska ges utrymme.',
        ],
      },
      {
        heading: '3. Redaktionen',
        paragraphs: [
          'Reporter, redigerare och ansvarig utgivare har olika roller.',
          'Ansvarig utgivare bär det juridiska ansvaret för publiceringen.',
          'Deadlines och redaktionella rutiner påverkar vad som hinner kontrolleras.',
        ],
      },
      {
        heading: '4. Granskning',
        paragraphs: [
          'Granskande journalistik bygger på dokument och vittnesmål.',
          'Långa utredningar kräver tid och resurser.',
          'Granskning kan leda till förändring men också till påtryckningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: journalistiskt arbete',
      formula: 'tips + kontroll + urval + publicering',
      symbols: [
        { symbol: 'nyhetsvärde', meaning: 'egenskaper som gör en händelse nyhetsvärd' },
        { symbol: 'publicistisk regel', meaning: 'yrkesetiska regler för publicering' },
        { symbol: 'ansvarig utgivare', meaning: 'person med juridiskt ansvar för publicering' },
      ],
      note: 'En uppgift från en enda källa är ett påstående, inte en nyhet.',
    },
    process: {
      title: 'Arbeta fram en nyhet',
      steps: [
        { label: '1. Bedöm tipset', text: 'Är det relevant och möjligt att kontrollera?' },
        { label: '2. Kontrollera', text: 'Minst två oberoende källor.' },
        { label: '3. Värdera nyhetsvärdet', text: 'Varför nu och för vem?' },
        { label: '4. Skriv', text: 'Sakligt, tydligt och med källor.' },
        { label: '5. Granska före publicering', text: 'Fakta, integritet och bemötanden.' },
      ],
      note: 'Kontrollera det som talar emot din egen vinkel. Det är där felen göms.',
    },
    example: {
      title: 'Genomfört exempel: tips om brister i skolmaten',
      steps: [
        { label: '1. Tipset', text: 'En förälder rapporterar om dålig hygien i skolköket.' },
        { label: '2. Kontrollen', text: 'Inspektionsprotokoll begärs ut och två anställda intervjuas.' },
        { label: '3. Nyhetsvärdet', text: 'Frågan berör många elever och har inte uppmärksammats.' },
        { label: '4. Skrivandet', text: 'Artikeln redovisar dokument och ger skolan möjlighet att svara.' },
        { label: '5. Granskningen', text: 'Fakta kontrolleras och känsliga personuppgifter tas bort.' },
      ],
    },
    misconceptions: [
      { myth: 'Journalistik ska vara neutral i alla avseenden.', correction: 'Den ska vara opartisk i nyhetsförmedlingen men kan granska och ta ställning i opinion.' },
      { myth: 'Ett starkt tips räcker som underlag.', correction: 'Uppgiften måste kontrolleras mot flera källor.' },
      { myth: 'Ansvarig utgivare skriver alla texter.', correction: 'Rollen bär det juridiska ansvaret.' },
      { myth: 'Granskning är enkel när dokument finns.', correction: 'Tolkning och bemötanden kräver tid och kunskap.' },
    ],
    exam: [
      'Kunna redogöra för journalistikens demokratiska roll.',
      'Kunna beskriva publicistiska regler.',
      'Kunna förklara vad ansvarig utgivare innebär.',
      'Kunna beskriva hur en nyhet kontrolleras.',
      'Kunna ge exempel på granskande journalistik.',
      'Kunna motivera varför flera källor krävs.',
    ],
    inquiry: 'Utred ett tips enligt journalistiska rutiner och redovisa källor och urval.',
    assessment:
      'Du visar att du kan området när du kan arbeta journalistiskt med kontroll och etik.',
  },

  'nyhetsvardering-och-urval': {
    title: 'Nyhetsvärdering och urval',
    summary:
      'Kapitlet behandlar vad som blir nyheter, hur urval görs och hur vinkling och agenda påverkar bilden av verkligheten.',
    concepts: ['nyhetsvärde', 'urval', 'vinkling', 'agenda', 'närhet'],
    intro: [
      'Medier kan inte rapportera allt. Urvalet avgör vilken bild av världen läsaren får.',
      'Kapitlet behandlar nyhetsvärdering och konsekvenserna av urval.',
    ],
    parts: [
      {
        heading: '1. Nyhetskriterier',
        paragraphs: [
          'Närhet, aktualitet, konsekvens och avvikelse ökar nyhetsvärdet.',
          'Kända personer och konflikter får ofta stort utrymme.',
          'Kriterierna är inte objektiva utan formas av redaktionell tradition.',
        ],
      },
      {
        heading: '2. Urval',
        paragraphs: [
          'Redaktionens resurser, kanalens format och publikens förväntningar styr urvalet.',
          'Upprepade nyheter om samma ämne påverkar uppfattningen av hur vanligt problemet är.',
          'Det som inte rapporteras blir osynligt, även när det är viktigt.',
        ],
      },
      {
        heading: '3. Vinkling',
        paragraphs: [
          'Vinkling innebär att en aspekt av händelsen lyfts fram.',
          'Rubrik och bildval kan förstärka en tolkning.',
          'Vinkling behöver inte vara felaktig men påverkar läsaren.',
        ],
      },
      {
        heading: '4. Agenda',
        paragraphs: [
          'Medier påverkar vilka frågor som uppfattas som viktiga.',
          'Agendaeffekter uppstår genom upprepning och placering.',
          'Sociala medier förändrar vem som sätter agendan.',
        ],
      },
    ],
    model: {
      title: 'Modell: nyhetsvärdet',
      formula: 'närhet + aktualitet + konsekvens + avvikelse',
      symbols: [
        { symbol: 'vinkling', meaning: 'att en aspekt lyfts fram särskilt' },
        { symbol: 'agenda', meaning: 'vilka frågor som uppfattas som viktiga' },
        { symbol: 'urval', meaning: 'vad som väljs ut och väljs bort' },
      ],
      note: 'Fråga alltid vad som inte står i nyheten. Urvalet syns bäst i det som saknas.',
    },
    process: {
      title: 'Analysera en nyhet',
      steps: [
        { label: '1. Identifiera händelsen', text: 'Vad har hänt och enligt vem?' },
        { label: '2. Bedöm nyhetsvärdet', text: 'Vilka kriterier uppfylls?' },
        { label: '3. Undersök vinklingen', text: 'Vilken aspekt lyfts fram?' },
        { label: '4. Leta efter det som saknas', text: 'Vilka röster hörs inte?' },
        { label: '5. Bedöm konsekvensen', text: 'Vilken bild av verkligheten skapas?' },
      ],
      note: 'Läs flera medier om samma händelse. Skillnaderna visar urvalet.',
    },
    example: {
      title: 'Genomfört exempel: brottsrapportering',
      steps: [
        { label: '1. Händelsen', text: 'En lokal stöld rapporteras i två tidningar.' },
        { label: '2. Nyhetsvärdet', text: 'Närhet och avvikelse gör händelsen nyhetsvärd.' },
        { label: '3. Vinklingen', text: 'Den ena tidningen fokuserar på gärningspersonen.' },
        { label: '4. Det som saknas', text: 'Ingen av tidningarna intervjuar drabbade.' },
        { label: '5. Konsekvensen', text: 'Bilden av problemet blir snäv och personfixerad.' },
      ],
    },
    misconceptions: [
      { myth: 'Nyheter speglar verkligheten direkt.', correction: 'De är ett urval av händelser enligt redaktionella kriterier.' },
      { myth: 'Vinkling är alltid manipulation.', correction: 'Allt urval innebär vinkling, men den kan vara saklig.' },
      { myth: 'Det som syns mest i medierna är viktigast.', correction: 'Upprepning kan skapa en överdriven bild av betydelsen.' },
      { myth: 'Sociala medier är fria från agenda.', correction: 'Algoritmer och delningar skapar egna agendor.' },
    ],
    exam: [
      'Kunna redogöra för vanliga nyhetskriterier.',
      'Kunna förklara vad urval innebär i praktiken.',
      'Kunna identifiera vinkling i en artikel.',
      'Kunna beskriva vad agendaeffekter är.',
      'Kunna analysera vilka röster som saknas i en nyhet.',
      'Kunna motivera varför urval påverkar demokratin.',
    ],
    inquiry: 'Jämför två mediers rapportering om samma händelse och analysera urval och vinkling.',
    assessment:
      'Du visar att du kan området när du kan analysera nyhetsvärdering och urval kritiskt.',
  },

  'kallkritik-och-etik': {
    title: 'Källkritik och etik',
    summary:
      'Kapitlet behandlar källkritik, desinformation och etiska avvägningar vid publicering.',
    concepts: ['källkritik', 'desinformation', 'integritet', 'trovärdighet', 'publicering'],
    intro: [
      'Källkritik är grunden för trovärdig information. Etiska avvägningar avgör vad som bör publiceras.',
      'Kapitlet behandlar källkritik och etik i mediearbete.',
    ],
    parts: [
      {
        heading: '1. Källkritik',
        paragraphs: [
          'Äkthet, tid, beroende och tendens är centrala kriterier.',
          'En källa som är nära händelsen är oftast mer tillförlitlig.',
          'Bilder och videor kan manipuleras eller sakna sammanhang.',
        ],
      },
      {
        heading: '2. Desinformation',
        paragraphs: [
          'Desinformation sprids avsiktligt, misinformation av misstag.',
          'Falska konton och botar förstärker budskap artificiellt.',
          'Känslostarka inlägg sprids snabbare än sakliga.',
        ],
      },
      {
        heading: '3. Etik',
        paragraphs: [
          'Publicering ska väga allmänintresse mot personlig integritet.',
          'Barn och utsatta personer kräver särskild hänsyn.',
          'Bilder på olyckor och brott kräver avvägning.',
        ],
      },
      {
        heading: '4. Ansvar',
        paragraphs: [
          'Den som publicerar ansvarar för innehållet.',
          'Rättelser ska göras skyndsamt och tydligt.',
          'Källor ska skyddas när de riskerar repressalier.',
        ],
      },
    ],
    model: {
      title: 'Modell: källkritik',
      formula: 'äkthet + tid + beroende + tendens',
      symbols: [
        { symbol: 'desinformation', meaning: 'avsiktligt falsk information' },
        { symbol: 'allmänintresse', meaning: 'skäl som gör en uppgift angelägen att publicera' },
        { symbol: 'integritet', meaning: 'skydd för personers privatliv' },
      ],
      note: 'Kontrollera bilden baklänges. En bild kan vara äkta men från ett annat sammanhang.',
    },
    process: {
      title: 'Källkritiskt granska ett påstående',
      steps: [
        { label: '1. Vem säger det?', text: 'Avsändare och intressen.' },
        { label: '2. När sades det?', text: 'Är uppgiften aktuell?' },
        { label: '3. Vilka belägg finns?', text: 'Dokument, data eller vittnen.' },
        { label: '4. Finns motstridande uppgifter?', text: 'Sök aktivt efter dem.' },
        { label: '5. Bedöm', text: 'Är påståendet trovärdigt och bör det spridas?' },
      ],
      note: 'Undersök vad som skulle tala emot. Det är det snabbaste sättet att hitta desinformation.',
    },
    example: {
      title: 'Genomfört exempel: viralt klipp',
      steps: [
        { label: '1. Avsändaren', text: 'Klippet publiceras av ett anonymt konto.' },
        { label: '2. Tiden', text: 'Klippet är flera år gammalt men sprids som nytt.' },
        { label: '3. Beläggen', text: 'Ingen ursprunglig källa går att hitta.' },
        { label: '4. Motstridande', text: 'En faktagranskning visar att klippet är taget ur sitt sammanhang.' },
        { label: '5. Bedömningen', text: 'Klippet bör inte spridas vidare utan förklaring.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett klipp som ser äkta ut är äkta.', correction: 'Bilder och videor kan manipuleras eller sakna sammanhang.' },
      { myth: 'Många delningar betyder att uppgiften är sann.', correction: 'Spridning säger inget om trovärdighet.' },
      { myth: 'Allt av allmänintresse får publiceras.', correction: 'Avvägning mot integritet krävs alltid.' },
      { myth: 'Rättelser skadar förtroendet.', correction: 'Tystnad om fel skadar mer.' },
    ],
    exam: [
      'Kunna tillämpa källkritiska kriterier.',
      'Kunna skilja på desinformation och misinformation.',
      'Kunna beskriva etiska avvägningar vid publicering.',
      'Kunna förklara vad allmänintresse innebär.',
      'Kunna bedöma trovärdigheten i ett viralt inlägg.',
      'Kunna motivera varför källor skyddas.',
    ],
    inquiry: 'Faktagranska ett viralt påstående och redovisa bedömningen.',
    assessment:
      'Du visar att du kan området när du kan granska källor kritiskt och göra etiska avvägningar.',
  },

  'mediernas-ekonomi-och-agande': {
    title: 'Mediernas ekonomi och ägande',
    summary:
      'Kapitlet behandlar mediers finansiering, ägarförhållanden och hur ekonomiska villkor påverkar innehållet.',
    concepts: ['affärsmodell', 'ägarkoncentration', 'annons', 'prenumeration', 'public service'],
    intro: [
      'Mediers innehåll påverkas av hur de finansieras och vem som äger dem.',
      'Kapitlet behandlar ekonomiska villkor och ägande i mediebranschen.',
    ],
    parts: [
      {
        heading: '1. Affärsmodeller',
        paragraphs: [
          'Medier finansieras genom prenumerationer, annonser eller offentliga medel.',
          'Annonsfinansierade medier är beroende av räckvidd och engagemang.',
          'Betalväggar påverkar vilka som får tillgång till journalistik.',
        ],
      },
      {
        heading: '2. Public service',
        paragraphs: [
          'Public service finansieras kollektivt och ska nå hela befolkningen.',
          'Uppdraget omfattar opartiskhet och bredd.',
          'Modellen debatteras med jämna mellanrum.',
        ],
      },
      {
        heading: '3. Ägande',
        paragraphs: [
          'Ägarkoncentration minskar antalet oberoende röster.',
          'Ägare kan påverka redaktionella prioriteringar.',
          'Transparens om ägande är viktigt för trovärdigheten.',
        ],
      },
      {
        heading: '4. Plattformar',
        paragraphs: [
          'Digitala plattformar förmedlar innehåll och annonser.',
          'Algoritmer påverkar vilket innehåll som når publiken.',
          'Plattformarnas villkor förändrar mediers intäkter.',
        ],
      },
    ],
    model: {
      title: 'Modell: mediers finansiering',
      formula: 'intäkt + ägare + uppdrag + publik',
      symbols: [
        { symbol: 'public service', meaning: 'kollektivt finansierad medieverksamhet med särskilt uppdrag' },
        { symbol: 'ägarkoncentration', meaning: 'att få ägare kontrollerar många medier' },
        { symbol: 'affärsmodell', meaning: 'hur en verksamhet får intäkter' },
      ],
      note: 'Följ pengarna. Finansieringsformen påverkar vilket innehåll som prioriteras.',
    },
    process: {
      title: 'Analysera en mediesituation',
      steps: [
        { label: '1. Identifiera intäkterna', text: 'Vem betalar och för vad?' },
        { label: '2. Kartlägg ägandet', text: 'Vilka äger och vilka intressen finns?' },
        { label: '3. Läs uppdraget', text: 'Vilka krav ställs på innehållet?' },
        { label: '4. Bedöm påverkan', text: 'Hur påverkar detta vad som publiceras?' },
        { label: '5. Slutsats', text: 'Vilka risker finns för innehållet?' },
      ],
      note: 'Skilj på ägarens intressen och redaktionens självständighet. De sammanfaller inte alltid.',
    },
    example: {
      title: 'Genomfört exempel: lokal tidning i kris',
      steps: [
        { label: '1. Intäkterna', text: 'Annonsintäkterna har minskat kraftigt.' },
        { label: '2. Ägandet', text: 'Tidningen ägs av en regional mediekoncern.' },
        { label: '3. Uppdraget', text: 'Redaktionen ska bevaka hela kommunen.' },
        { label: '4. Påverkan', text: 'Färre journalister ger mindre lokal granskning.' },
        { label: '5. Slutsatsen', text: 'Läsarfinansiering prövas för att behålla bevakningen.' },
      ],
    },
    misconceptions: [
      { myth: 'Annonsfinansiering påverkar inte innehållet.', correction: 'Beroende av annonsörer kan påverka prioriteringar.' },
      { myth: 'Public service är statlig propaganda.', correction: 'Uppdraget kräver opartiskhet och oberoende.' },
      { myth: 'Ägande spelar ingen roll för journalistiken.', correction: 'Ägare kan påverka resurser och prioriteringar.' },
      { myth: 'Plattformar är neutrala förmedlare.', correction: 'Algoritmer och villkor påverkar spridningen.' },
    ],
    exam: [
      'Kunna redogöra för vanliga affärsmodeller i mediebranschen.',
      'Kunna beskriva public services uppdrag.',
      'Kunna förklara vad ägarkoncentration innebär.',
      'Kunna ge exempel på hur ekonomi påverkar innehåll.',
      'Kunna beskriva plattformarnas roll.',
      'Kunna motivera varför transparens om ägande är viktig.',
    ],
    inquiry: 'Kartlägg ägande och finansiering för tre medier och jämför deras innehåll.',
    assessment:
      'Du visar att du kan området när du kan analysera mediers ekonomiska och ägarmässiga villkor.',
  },
};

export const medierJournalistik2 = {
  'opinion-och-mediepaverkan': {
    title: 'Opinion och mediepåverkan',
    summary:
      'Kapitlet behandlar hur opinion bildas, hur medier påverkar uppfattningar och hur desinformation sprids i offentligheten.',
    concepts: ['opinion', 'agenda', 'framing', 'filterbubbla', 'desinformation'],
    intro: [
      'Opinion bildas i samspel mellan medier, grupper och individer.',
      'Kapitlet behandlar mediepåverkan och villkoren för det offentliga samtalet.',
    ],
    parts: [
      {
        heading: '1. Opinionsbildning',
        paragraphs: [
          'Opinion uppstår när många delar en uppfattning i en fråga.',
          'Medier, organisationer och enskilda aktörer påverkar vad som diskuteras.',
          'Mätningar av opinion påverkar i sin tur debatten.',
        ],
      },
      {
        heading: '2. Mediepåverkan',
        paragraphs: [
          'Agendateori beskriver hur medier påverkar vilka frågor som upplevs viktiga.',
          'Framing handlar om vilken inramning en fråga får.',
          'Upprepning och känslomässiga exempel förstärker budskap.',
        ],
      },
      {
        heading: '3. Digital offentlighet',
        paragraphs: [
          'Algoritmer prioriterar innehåll som skapar engagemang.',
          'Filterbubblor och ekokammare kan minska mötet med andra perspektiv.',
          'Desinformation sprids snabbt genom känslomässig laddning.',
        ],
      },
      {
        heading: '4. Motåtgärder',
        paragraphs: [
          'Faktagranskning och medie- och informationskunnighet stärker motståndskraften.',
          'Plattformar har infört regler men tillämpningen varierar.',
          'Öppen debatt kräver både yttrandefrihet och ansvar.',
        ],
      },
    ],
    model: {
      title: 'Modell: mediepåverkan',
      formula: 'urval + inramning + upprepning + mottagare',
      symbols: [
        { symbol: 'framing', meaning: 'inramning som ger en fråga viss betydelse' },
        { symbol: 'filterbubbla', meaning: 'begränsad informationstillgång genom algoritmisk filtrering' },
        { symbol: 'opinion', meaning: 'samlad uppfattning i en fråga' },
      ],
      note: 'Medier bestämmer inte vad vi tycker men ofta vad vi tycker är viktigt.',
    },
    process: {
      title: 'Analysera en opinionsbildande kampanj',
      steps: [
        { label: '1. Identifiera avsändaren', text: 'Vem driver frågan och varför?' },
        { label: '2. Analysera budskapet', text: 'Vilken inramning används?' },
        { label: '3. Kartlägg kanalerna', text: 'Var sprids budskapet och till vem?' },
        { label: '4. Bedöm beläggen', text: 'Finns fakta som stöder påståendena?' },
        { label: '5. Bedöm effekten', text: 'Vilken opinion kan kampanjen skapa?' },
      ],
      note: 'Leta efter vilka känslor budskapet spelar på. De avslöjar ofta syftet.',
    },
    example: {
      title: 'Genomfört exempel: kampanj mot en skolnedläggning',
      steps: [
        { label: '1. Avsändaren', text: 'Föräldrar och lokala föreningar driver frågan.' },
        { label: '2. Budskapet', text: 'Fokus på barnens skolväg och trygghet.' },
        { label: '3. Kanalerna', text: 'Sociala medier, lokaltidning och namninsamling.' },
        { label: '4. Beläggen', text: 'Restidsberäkningar och elevstatistik används.' },
        { label: '5. Effekten', text: 'Frågan når kommunfullmäktige och beslutet skjuts upp.' },
      ],
    },
    misconceptions: [
      { myth: 'Medier bestämmer vad människor tycker.', correction: 'De påverkar främst vilka frågor som upplevs viktiga.' },
      { myth: 'Filterbubblor gör att alla lever i helt slutna informationsvärldar.', correction: 'Bilderna är mer nyanserade, men filtrering förekommer.' },
      { myth: 'Faktagranskning löser problemet med desinformation.', correction: 'Den hjälper men når sällan dem som redan tagit ställning.' },
      { myth: 'Opinionsmätningar är exakta.', correction: 'De är skattningar med osäkerhet.' },
    ],
    exam: [
      'Kunna förklara hur opinion bildas.',
      'Kunna beskriva agendateori och framing.',
      'Kunna ge exempel på algoritmers betydelse.',
      'Kunna analysera en kampanjs budskap och kanaler.',
      'Kunna beskriva motåtgärder mot desinformation.',
      'Kunna motivera varför källkritik är central i digitala medier.',
    ],
    inquiry: 'Analysera en opinionsbildande kampanj och bedöm dess budskap och genomslag.',
    assessment:
      'Du visar att du kan området när du kan analysera opinionsbildning och mediepåverkan.',
  },

  'strategisk-kommunikation': {
    title: 'Strategisk kommunikation',
    summary:
      'Kapitlet behandlar hur organisationer planerar kommunikation, väljer kanaler och hanterar kriser.',
    concepts: ['strategi', 'målgrupp', 'kanalval', 'kriskommunikation', 'varumärke'],
    intro: [
      'Strategisk kommunikation innebär att planera budskap och kanaler för att nå bestämda mål.',
      'Kapitlet behandlar planering, kanalval och krishantering.',
    ],
    parts: [
      {
        heading: '1. Mål och målgrupp',
        paragraphs: [
          'Kommunikation ska utgå från tydliga mål som går att följa upp.',
          'Målgruppsanalys avgör vilka budskap och kanaler som fungerar.',
          'Olika målgrupper kan behöva olika argument för samma sak.',
        ],
      },
      {
        heading: '2. Kanalval',
        paragraphs: [
          'Kanalen påverkar format, ton och räckvidd.',
          'Egna kanaler ger kontroll, andras kanaler ger trovärdighet.',
          'Upprepning i flera kanaler förstärker budskapet.',
        ],
      },
      {
        heading: '3. Kriskommunikation',
        paragraphs: [
          'Snabbhet, ärlighet och tydlighet är avgörande i en kris.',
          'Tystnad skapar spekulation och misstro.',
          'En talesperson och en linje underlättar samordning.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Effekter mäts med relevanta mått, inte bara räckvidd.',
          'Kvalitativa mått som förtroende kompletterar siffror.',
          'Erfarenheter från kampanjer ska föras vidare.',
        ],
      },
    ],
    model: {
      title: 'Modell: kommunikationsplanen',
      formula: 'mål + målgrupp + budskap + kanal + uppföljning',
      symbols: [
        { symbol: 'strategi', meaning: 'plan för hur målet ska nås' },
        { symbol: 'kanalval', meaning: 'val av forum för budskapet' },
        { symbol: 'kriskommunikation', meaning: 'kommunikation vid allvarliga händelser' },
      ],
      note: 'Ett mål som inte går att mäta går inte att följa upp. Formulera det mätbart.',
    },
    process: {
      title: 'Ta fram en kommunikationsplan',
      steps: [
        { label: '1. Formulera målet', text: 'Vad ska kommunikationen åstadkomma?' },
        { label: '2. Analysera målgruppen', text: 'Vad vet de och vad bryr de sig om?' },
        { label: '3. Formulera budskapet', text: 'Ett tydligt huvudbudskap.' },
        { label: '4. Välj kanaler', text: 'Var nås målgruppen?' },
        { label: '5. Planera uppföljning', text: 'Hur mäts effekten?' },
      ],
      note: 'Ett huvudbudskap räcker. Fler budskap konkurrerar ut varandra.',
    },
    example: {
      title: 'Genomfört exempel: kommunikation vid matförgiftning',
      steps: [
        { label: '1. Målet', text: 'Kunder ska få korrekt information och behålla förtroendet.' },
        { label: '2. Målgruppen', text: 'Gäster som besökt restaurangen senaste veckan.' },
        { label: '3. Budskapet', text: 'Vi har vidtagit åtgärder och du kan kontakta oss.' },
        { label: '4. Kanalerna', text: 'Webbplats, sociala medier och direktkontakt.' },
        { label: '5. Uppföljningen', text: 'Antal kontakter och kundernas förtroende följs upp.' },
      ],
    },
    misconceptions: [
      { myth: 'All kommunikation blir bättre av fler kanaler.', correction: 'Fel kanal ger ingen effekt oavsett antal.' },
      { myth: 'I en kris ska man vänta tills alla fakta finns.', correction: 'Tystnad skapar misstro. Informera om det som är känt.' },
      { myth: 'Räckvidd är ett mått på framgång.', correction: 'Räckvidd säger inget om påverkan eller förtroende.' },
      { myth: 'Budskapet ska vara lika för alla målgrupper.', correction: 'Argument och kanaler behöver anpassas.' },
    ],
    exam: [
      'Kunna formulera ett mätbart kommunikationsmål.',
      'Kunna analysera en målgrupp för kommunikation.',
      'Kunna motivera kanalval.',
      'Kunna beskriva principer för kriskommunikation.',
      'Kunna föreslå mått för uppföljning.',
      'Kunna motivera varför ett huvudbudskap behövs.',
    ],
    inquiry: 'Ta fram en kommunikationsplan för en organisation och redovisa uppföljningen.',
    assessment:
      'Du visar att du kan området när du kan planera och följa upp strategisk kommunikation.',
  },

  'medieratt-och-ansvar': {
    title: 'Medierätt och ansvar',
    summary:
      'Kapitlet behandlar tryck- och yttrandefrihet, ansvar vid publicering och skydd för personuppgifter i medier.',
    concepts: ['yttrandefrihet', 'tryckfrihet', 'ansvarig utgivare', 'förtal', 'personuppgift'],
    intro: [
      'Medier verkar inom ett regelverk som skyddar både publicering och enskilda personer.',
      'Kapitlet behandlar medierätt och ansvar.',
    ],
    parts: [
      {
        heading: '1. Yttrandefrihet',
        paragraphs: [
          'Yttrandefriheten skyddar rätten att uttrycka åsikter och sprida information.',
          'Tryckfriheten reglerar rätten att publicera i tryckt form och offentlighetsprincipen ger insyn.',
        ],
      },
      {
        heading: '2. Ansvar',
        paragraphs: [
          'Ansvarig utgivare bär ansvaret för publicerat material.',
          'Meddelarskydd skyddar den som lämnar uppgifter till medier.',
          'Webbplatser med journalistiskt innehåll omfattas av särskilda regler.',
        ],
      },
      {
        heading: '3. Gränser',
        paragraphs: [
          'Förtal och olaga hot är inte skyddade av yttrandefriheten.',
          'Hets mot folkgrupp och barnpornografi är straffbart även i publicerad form.',
          'Personuppgiftsbehandling i redaktionell verksamhet har egna undantag.',
        ],
      },
      {
        heading: '4. Etik och ansvar',
        paragraphs: [
          'Lagliga publiceringar kan ändå vara oetiska.',
          'Bemötanderätt och rättelser skyddar den som utsatts.',
          'Mediernas självreglering kompletterar lagstiftningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: publiceringens ansvar',
      formula: 'frihet + ansvar + gräns + bemötande',
      symbols: [
        { symbol: 'tryckfrihet', meaning: 'rätt att publicera i tryckt form' },
        { symbol: 'meddelarskydd', meaning: 'skydd för den som lämnar uppgifter till medier' },
        { symbol: 'förtal', meaning: 'oriktig uppgift som utpekar någon som brottslig eller klandervärd' },
      ],
      note: 'Yttrandefriheten skyddar även det olämpliga. Gränserna går vid straffbara handlingar.',
    },
    process: {
      title: 'Bedöm en publicering juridiskt och etiskt',
      steps: [
        { label: '1. Kontrollera innehållet', text: 'Är uppgifterna korrekta och relevanta?' },
        { label: '2. Bedöm integriteten', text: 'Vilket intrång görs i någons privatliv?' },
        { label: '3. Kontrollera ansvaret', text: 'Vem ansvarar för publiceringen?' },
        { label: '4. Ge bemötande', text: 'Har den berörda fått möjlighet att svara?' },
        { label: '5. Slutsats', text: 'Är publiceringen försvarbar?' },
      ],
      note: 'Laglighet är ett minimikrav. Etiken prövar om publiceringen bör göras.',
    },
    example: {
      title: 'Genomfört exempel: namnpublicering vid brott',
      steps: [
        { label: '1. Innehållet', text: 'En person misstänks för ett brott.' },
        { label: '2. Integriteten', text: 'Namnpublicering påverkar personen starkt även vid frikännande.' },
        { label: '3. Ansvaret', text: 'Ansvarig utgivare beslutar enligt publicistiska regler.' },
        { label: '4. Bemötandet', text: 'Personen får möjlighet att kommentera.' },
        { label: '5. Slutsatsen', text: 'Publiceringen avstås eftersom allmänintresset är svagt.' },
      ],
    },
    misconceptions: [
      { myth: 'Yttrandefriheten är obegränsad.', correction: 'Den har gränser mot förtal, hot och hets.' }, 
      { myth: 'Allt som är lagligt att publicera bör publiceras.', correction: 'Etiska överväganden krävs utöver lagens krav.' },
      { myth: 'Meddelarskyddet gäller alla sammanhang.', correction: 'Det gäller uppgifter som lämnas till medier för publicering.' },
      { myth: 'Rättelser behövs bara om någon klagar.', correction: 'Fel ska rättas även utan klagomål.' },
    ],
    exam: [
      'Kunna redogöra för yttrandefrihetens och tryckfrihetens grunder.',
      'Kunna förklara vad meddelarskydd innebär.',
      'Kunna beskriva ansvarig utgivares roll.',
      'Kunna ge exempel på gränser för yttrandefriheten.',
      'Kunna bedöma en publicering etiskt.',
      'Kunna motivera varför bemötanderätt finns.',
    ],
    inquiry: 'Bedöm en publicering utifrån juridik och etik och redovisa slutsatsen.',
    assessment:
      'Du visar att du kan området när du kan bedöma publiceringar utifrån medierätt och ansvar.',
  },
};
