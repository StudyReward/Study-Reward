// De 18 nationella gymnasieprogrammen enligt Gy25.
//
// Strukturen följer Skolverkets programstrukturer: gymnasiegemensamma ämnen (A),
// programgemensamma ämnen (B), inriktningsämnen (C), programfördjupning (D) och
// individuellt val (E). Poängen är gymnasiepoäng per nivå.
//
// Källor: Skolverkets programstrukturer för EK25, ES25, HU25, NA25, SA25 och
// TE25 samt programwebbplatserna för BF25, BA25, EE25, FT25, FR25, FS25,
// IN25, NB25, RL25, VF25 och VO25 (skolverket.se, Gy25).
//
// Programfördjupningen varierar mellan skolor och redovisas därför som möjliga
// alternativ, aldrig som obligatoriska. Individuellt val är 200 poäng på alla
// nationella program och fylls i av eleven utifrån skolans utbud.

export const gymPrograms = [
  {
    code: 'EK',
    name: 'Ekonomiprogrammet',
    type: 'hogskoleforberedande',
    description:
      'Ekonomi, juridik och företagande. Programmet förbereder för studier inom ekonomi, juridik och samhällsvetenskap och ger verktyg för att förstå hur företag och organisationer styrs.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1b', 100], ['matematik', '2b', 100],
      ['samhallskunskap', '1b', 100], ['samhallskunskap', '2', 100],
      ['historia', '1b', 100], ['religionskunskap', '1', 50],
      ['naturkunskap', '1b', 100], ['idrott-och-halsa', '1', 100],
    ],
    program: [
      ['foretagsekonomi', '1', 100], ['juridik', '1', 100],
      ['moderna-sprak', '1', 100], ['psykologi', '1', 50],
    ],
    inriktningar: [
      {
        id: 'ekonomi',
        name: 'Ekonomi',
        subjects: [
          ['entreprenorskap-och-foretagande', '1', 100],
          ['foretagsekonomi', '2', 100],
          ['matematik-fortsattning', '1b', 100],
        ],
      },
      {
        id: 'juridik',
        name: 'Juridik',
        subjects: [
          ['filosofi', '1', 50], ['juridik', '2', 100],
          ['juridik', '3', 100], ['psykologi', '2', 50],
        ],
      },
    ],
    fordjupning: [
      ['psykologi', '2', 50], ['sociologi', '1', 100],
      ['matematik', '3b', 100], ['entreprenorskap', '1', 100],
    ],
    verified: true,
  },
  {
    code: 'ES',
    name: 'Estetiska programmet',
    type: 'hogskoleforberedande',
    description:
      'Konstnärligt skapande och estetisk kommunikation. Programmet ger både konstnärliga färdigheter och bredd för vidare studier inom kultur och media.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1b', 100],
      ['samhallskunskap', '1b', 100],
      ['historia', '1b', 100], ['historia', '2b', 100],
      ['religionskunskap', '1', 50],
      ['naturkunskap', '1b', 100], ['idrott-och-halsa', '1', 100],
    ],
    program: [
      ['estetisk-kommunikation', '1', 100],
      ['konstarterna-och-samhallet', '1', 50],
    ],
    inriktningar: [
      { id: 'bild-formgivning', name: 'Bild och formgivning', subjects: [] },
      { id: 'dans', name: 'Dans', subjects: [] },
      { id: 'estetik-media', name: 'Estetik och media', subjects: [] },
      { id: 'modedesign', name: 'Modedesign', subjects: [] },
      { id: 'musik', name: 'Musik', subjects: [] },
      { id: 'teater', name: 'Teater', subjects: [] },
    ],
    fordjupning: [],
    verified: true,
    notes: [
      'Inriktningsämnena varierar mellan skolor och redovisas därför inte som fasta ämneslistor. Kontrollera skolans kursplan.',
    ],
  },
  {
    code: 'HU',
    name: 'Humanistiska programmet',
    type: 'hogskoleforberedande',
    description:
      'Språk, kultur och människans sätt att skapa mening. Programmet förbereder för studier inom språk, historia, filosofi och kultur.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1b', 100],
      ['samhallskunskap', '1b', 100],
      ['historia', '1b', 100], ['historia', '2b', 100],
      ['religionskunskap', '1', 50],
      ['naturkunskap', '1b', 100], ['idrott-och-halsa', '1', 100],
    ],
    program: [
      ['filosofi', '1', 50], ['moderna-sprak', '1', 100],
      ['moderna-sprak', '2', 100], ['manniskans-sprak', '1', 100],
    ],
    inriktningar: [
      {
        id: 'kultur',
        name: 'Kultur',
        subjects: [
          ['filosofi', '2', 50], ['konst-och-kultur', '1', 100],
          ['konst-och-kultur', '2', 100], ['litteratur', '1', 100],
          ['psykologi', '1', 50],
        ],
      },
      {
        id: 'sprak',
        name: 'Språk',
        subjects: [
          ['latin', '1', 100], ['moderna-sprak', '3', 100],
          ['moderna-sprak', '4', 100], ['moderna-sprak', '5', 100],
        ],
      },
    ],
    fordjupning: [['litteratur', '1', 100], ['filosofi', '2', 50]],
    verified: true,
  },
  {
    code: 'NA',
    name: 'Naturvetenskapsprogrammet',
    type: 'hogskoleforberedande',
    description:
      'Biologi, fysik, kemi och matematik med laborativt arbetssätt. Programmet förbereder för studier inom naturvetenskap, teknik, medicin och hälsa.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1c', 100], ['matematik', '2c', 100], ['matematik', '3c', 100],
      ['samhallskunskap', '1b1', 50],
      ['historia', '1b1', 50], ['religionskunskap', '1', 50],
      ['idrott-och-halsa', '1', 100],
    ],
    program: [
      ['biologi', '1', 100], ['fysik', '1b', 150], ['kemi', '1', 100],
      ['matematik', '4', 100], ['moderna-sprak', '1', 100],
    ],
    inriktningar: [
      {
        id: 'naturvetenskap',
        name: 'Naturvetenskap',
        subjects: [
          ['biologi', '2', 100], ['fysik', '2', 100],
          ['kemi', '2', 100], ['matematik-fortsattning', '2', 100],
        ],
      },
      {
        id: 'naturvetenskap-samhalle',
        name: 'Naturvetenskap och samhälle',
        subjects: [
          ['biologi', '2', 100], ['geografi', '1', 100],
          ['samhallskunskap', '2', 100],
        ],
      },
    ],
    fordjupning: [['matematik-fortsattning', '2', 100], ['programmering', '1', 100]],
    verified: true,
  },
  {
    code: 'SA',
    name: 'Samhällsvetenskapsprogrammet',
    type: 'hogskoleforberedande',
    description:
      'Samhälle, beteende och medier. Programmet förbereder för studier inom samhällsvetenskap, juridik, psykologi, media och kommunikation.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1b', 100], ['matematik', '2b', 100],
      ['samhallskunskap', '1b', 100], ['samhallskunskap', '2', 100],
      ['historia', '1b', 100], ['religionskunskap', '1', 50],
      ['naturkunskap', '1b', 100], ['idrott-och-halsa', '1', 100],
    ],
    program: [
      ['filosofi', '1', 50], ['moderna-sprak', '1', 100],
      ['moderna-sprak', '2', 100], ['psykologi', '1', 50],
    ],
    inriktningar: [
      {
        id: 'beteendevetenskap',
        name: 'Beteendevetenskap',
        subjects: [
          ['ledarskap-och-organisation', '1', 100], ['psykologi', '2', 50],
          ['samhallskunskap', '2', 100], ['sociologi', '1', 100],
          ['sociologi', '2', 100],
        ],
      },
      {
        id: 'medier-journalistik',
        name: 'Medier, journalistik och kommunikation',
        subjects: [
          ['medieproduktion', '1', 100], ['medieproduktion', '2', 100],
          ['medier-journalistik-och-kommunikation', '1', 100],
          ['medier-journalistik-och-kommunikation', '2', 100],
          ['psykologi', '2', 50],
        ],
      },
      {
        id: 'samhallsvetenskap',
        name: 'Samhällsvetenskap',
        subjects: [
          ['geografi', '1', 100], ['historia', '2a', 100],
          ['religionskunskap', '2', 50], ['samhallskunskap', '2', 100],
          ['samhallskunskap', '3', 100],
        ],
      },
    ],
    fordjupning: [['sociologi', '1', 100], ['psykologi', '2', 50]],
    verified: true,
  },
  {
    code: 'TE',
    name: 'Teknikprogrammet',
    type: 'hogskoleforberedande',
    description:
      'Teknik, konstruktion och system. Programmet förbereder för studier inom teknik, ingenjörsvetenskap, design och informationsteknik.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '2c', 100],
      ['samhallskunskap', '1b', 100],
      ['historia', '1a1', 50], ['religionskunskap', '1', 50],
      ['naturkunskap', '1a1', 50], ['idrott-och-halsa', '1', 100],
    ],
    program: [
      ['matematik', '1c', 100],
      ['fysik', '1b', 150], ['kemi', '1', 100],
      ['matematik-fortsattning', '1c', 100],
      ['teknik', '1', 100], ['teknik', '2', 100],
    ],
    inriktningar: [
      {
        id: 'design-produktutveckling',
        name: 'Design och produktutveckling',
        subjects: [
          ['bild-och-visualisering', '1', 100], ['design', '1', 100],
          ['konstruktion', '1', 100],
        ],
      },
      {
        id: 'informations-medieteknik',
        name: 'Informations- och medieteknik',
        subjects: [
          ['informationsteknik', '1', 100], ['programmering', '1', 100],
          ['webbutveckling', '1', 100],
        ],
      },
      {
        id: 'produktionsteknik',
        name: 'Produktionsteknik',
        subjects: [
          ['automatiserade-processer', '1', 100],
          ['hallbar-produktion', '1', 100],
          ['produktionsmetoder', '1', 100],
        ],
      },
      {
        id: 'samhallsbyggande-miljo',
        name: 'Samhällsbyggande och miljö',
        subjects: [
          ['arkitektur', '1', 100], ['byggnadsverk', '1', 100],
          ['hallbart-samhallsbyggande', '1', 100],
        ],
      },
      {
        id: 'teknikvetenskap',
        name: 'Teknikvetenskap',
        subjects: [
          ['fysik', '2', 100], ['matematik-fortsattning', '2', 100],
          ['teknik', '3', 100],
        ],
      },
    ],
    fordjupning: [['programmering', '1', 100], ['design', '1', 100]],
    verified: true,
  },
  {
    code: 'BF',
    name: 'Barn- och fritidsprogrammet',
    type: 'yrkesprogram',
    description:
      'Arbete med barn, unga och fritid. Programmet ger yrkeskunskaper för arbete i förskola, fritidshem och fritidsverksamhet.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [
      ['halsopedagogik', '1', 100], ['naturkunskap', '1a2', 50],
      ['pedagogik', '1', 100], ['pedagogik', '2', 100],
      ['samhallskunskap', '1a2', 50], ['specialpedagogik', '1', 100],
    ],
    inriktningar: [
      { id: 'fritid-halsa', name: 'Fritid och hälsa', subjects: [] },
      { id: 'pedagogiskt-socialt', name: 'Pedagogiskt och socialt arbete', subjects: [] },
    ],
    fordjupning: [],
    verified: true,
    notes: ['Inriktningsämnena varierar mellan skolor och redovisas därför inte som fasta listor.'],
  },
  {
    code: 'BA',
    name: 'Bygg- och anläggningsprogrammet',
    type: 'yrkesprogram',
    description:
      'Byggande, anläggning och underhåll. Programmet ger yrkeskunskaper för arbete på byggarbetsplatser och i anläggningsprojekt.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [['bygg-och-anlaggning', '1', 200], ['bygg-och-anlaggning', '2', 200]],
    inriktningar: [
      { id: 'byggnadsplotslageri', name: 'Byggnadsplåtslageri', subjects: [] },
      { id: 'husbyggnad', name: 'Husbyggnad', subjects: [] },
      { id: 'mark-anlaggning', name: 'Mark och anläggning', subjects: [] },
      { id: 'maleri', name: 'Måleri', subjects: [] },
    ],
    fordjupning: [],
    verified: true,
    notes: ['Inriktningsämnena varierar mellan skolor och redovisas därför inte som fasta listor.'],
  },
  {
    code: 'EE',
    name: 'El- och energiprogrammet',
    type: 'yrkesprogram',
    description:
      'Elteknik, energi och automation. Programmet ger yrkeskunskaper för arbete med elanläggningar, energisystem och styrteknik.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [
      ['automationsteknik', '1', 100],
      ['dator-och-kommunikationsteknik', '1', 100],
      ['elteknik', '1', 100], ['energiteknik', '1', 100],
    ],
    inriktningar: [
      { id: 'automationsteknik', name: 'Automationsteknik', subjects: [] },
      { id: 'dator-kommunikationsteknik', name: 'Dator- och kommunikationsteknik', subjects: [] },
      { id: 'elteknik', name: 'Elteknik', subjects: [] },
      { id: 'energiteknik', name: 'Energiteknik', subjects: [] },
    ],
    fordjupning: [],
    verified: true,
    notes: ['Inriktningsämnena varierar mellan skolor och redovisas därför inte som fasta listor.'],
  },
  {
    code: 'FT',
    name: 'Fordons- och transportprogrammet',
    type: 'yrkesprogram',
    description:
      'Fordon, transport och logistik. Programmet ger yrkeskunskaper för arbete med fordon, transporter och fordonsservice.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [['fordon-och-transport', '1', 200], ['fordon-och-transport', '2', 200]],
    inriktningar: [
      { id: 'fordonsskade-lack', name: 'Fordonsskadeteknik och lackering', subjects: [] },
      { id: 'lastbil-mobila-maskiner', name: 'Lastbil och mobila maskiner', subjects: [] },
      { id: 'personbil', name: 'Personbil', subjects: [] },
      { id: 'transport', name: 'Transport', subjects: [] },
    ],
    fordjupning: [],
    verified: true,
    notes: [
      'Fyra inriktningar enligt Skolverket. Namnen på personbil och transport bör kontrolleras mot skolans programstruktur.',
    ],
  },
  {
    code: 'FR',
    name: 'Frisör- och stylistprogrammet',
    type: 'yrkesprogram',
    description:
      'Frisör, barberare och stylist. Programmet ger yrkeskunskaper för arbete i salong och med hår- och skönhetsvård.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [
      ['entreprenorskap', '1', 100],
      ['harvard-och-salongskunskap', '1', 100],
      ['harvard-och-salongskunskap', '2', 200],
    ],
    inriktningar: [
      { id: 'barberare', name: 'Barberare', subjects: [] },
      { id: 'frisor', name: 'Frisör', subjects: [] },
      { id: 'har-makeupstylist', name: 'Hår- och makeupstylist', subjects: [] },
    ],
    fordjupning: [],
    verified: true,
    notes: ['Inriktningsämnena varierar mellan skolor och redovisas därför inte som fasta listor.'],
  },
  {
    code: 'FS',
    name: 'Försäljnings- och serviceprogrammet',
    type: 'yrkesprogram',
    description:
      'Försäljning, service och handel. Programmet ger yrkeskunskaper för arbete i butik, kundservice och handel.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [
      ['entreprenorskap', '1', 100],
      ['forsaljning-och-kundservice', '1', 100],
      ['forsaljning-och-kundservice', '2', 100],
      ['forsaljning-och-kundservice', '3', 100],
      ['handel', '1', 100], ['handel', '2', 100],
      ['handel-och-hallbar-utveckling', '1', 100],
      ['information-och-kommunikation', '1', 100],
    ],
    inriktningar: [],
    fordjupning: [],
    verified: true,
    notes: ['Programmet har inga inriktningar enligt Skolverket.'],
  },
  {
    code: 'HT',
    name: 'Hotell- och turismprogrammet',
    type: 'yrkesprogram',
    description:
      'Hotell, resor och turism. Programmet ger yrkeskunskaper för arbete i hotell, restaurang och turism.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [],
    inriktningar: [],
    fordjupning: [],
    verified: false,
    notes: [
      'Programgemensamma ämnen och inriktningar behöver hämtas från Skolverkets programstruktur för HT25 innan de visas som fasta val.',
    ],
  },
  {
    code: 'IN',
    name: 'Industritekniska programmet',
    type: 'yrkesprogram',
    description:
      'Industri, produktion och underhåll. Programmet ger yrkeskunskaper för arbete i tillverkande industri och processindustri.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [],
    inriktningar: [
      { id: 'driftsakerhet-underhall', name: 'Driftsäkerhet och underhåll', subjects: [] },
      { id: 'processteknik', name: 'Processteknik', subjects: [] },
      { id: 'produkt-maskinteknik', name: 'Produkt och maskinteknik', subjects: [] },
      { id: 'svetsteknik', name: 'Svetsteknik', subjects: [] },
    ],
    fordjupning: [],
    verified: false,
    notes: ['Programgemensamma ämnen behöver verifieras mot IN25 innan de visas som fasta val.'],
  },
  {
    code: 'NB',
    name: 'Naturbruksprogrammet',
    type: 'yrkesprogram',
    description:
      'Djur, natur och produktion. Programmet ger yrkeskunskaper för arbete inom lantbruk, djurvård, skog och trädgård.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [
      ['biologi', '1', 100], ['entreprenorskap', '1', 100],
    ],
    inriktningar: [
      { id: 'djurvard', name: 'Djurvård', subjects: [] },
      { id: 'hasthallning', name: 'Hästhållning', subjects: [] },
      { id: 'lantbruk', name: 'Lantbruk', subjects: [] },
      { id: 'naturturism', name: 'Naturturism', subjects: [] },
      { id: 'skogsbruk', name: 'Skogsbruk', subjects: [] },
      { id: 'tradgard', name: 'Trädgård', subjects: [] },
    ],
    fordjupning: [],
    verified: false,
    notes: ['Ämnet Naturbruk 1 (200 p) behöver verifieras mot NB25 innan det visas som fast val.'],
  },
  {
    code: 'RL',
    name: 'Restaurang- och livsmedelsprogrammet',
    type: 'yrkesprogram',
    description:
      'Mat, bageri och servering. Programmet ger yrkeskunskaper för arbete i kök, bageri och restaurang.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [],
    inriktningar: [
      { id: 'bageri-konditori', name: 'Bageri och konditori', subjects: [] },
      { id: 'kok-servering', name: 'Kök och servering', subjects: [] },
    ],
    fordjupning: [],
    verified: false,
    notes: ['Programgemensamma ämnen behöver verifieras mot RL25 innan de visas som fasta val.'],
  },
  {
    code: 'VF',
    name: 'VVS- och fastighetsprogrammet',
    type: 'yrkesprogram',
    description:
      'VVS, fastighet och installationsteknik. Programmet ger yrkeskunskaper för arbete med installationer och fastighetsdrift.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [],
    inriktningar: [
      { id: 'fastighet', name: 'Fastighet', subjects: [] },
      { id: 'kyl-varmepumpsteknik', name: 'Kyl- och värmepumpsteknik', subjects: [] },
      { id: 'ventilation', name: 'Ventilation', subjects: [] },
      { id: 'vvs', name: 'VVS', subjects: [] },
    ],
    fordjupning: [],
    verified: false,
    notes: ['Programgemensamma ämnen behöver verifieras mot VF25 innan de visas som fasta val.'],
  },
  {
    code: 'VO',
    name: 'Vård- och omsorgsprogrammet',
    type: 'yrkesprogram',
    description:
      'Vård, omsorg och hälsa. Programmet ger yrkeskunskaper för arbete inom vård och omsorg och för vidare studier inom hälso- och sjukvård.',
    general: [
      ['svenska', '1', 100], ['svenska', '2', 100], ['svenska', '3', 100],
      ['engelska', '1', 100], ['engelska', '2', 100],
      ['matematik', '1a', 100], ['idrott-och-halsa', '1', 100],
      ['historia', '1a1', 50], ['samhallskunskap', '1a1', 50],
      ['religionskunskap', '1', 50], ['naturkunskap', '1a1', 50],
    ],
    program: [],
    inriktningar: [],
    fordjupning: [],
    verified: false,
    notes: ['Programgemensamma ämnen behöver verifieras mot VO25 innan de visas som fasta val.'],
  },
];

export const programTypes = [
  { id: 'hogskoleforberedande', name: 'Högskoleförberedande program' },
  { id: 'yrkesprogram', name: 'Yrkesprogram' },
];

export function getProgram(code) {
  return gymPrograms.find((p) => p.code === String(code).toUpperCase()) ?? null;
}
