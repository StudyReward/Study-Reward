// Officiellt underlag för geografi enligt Skolverkets kursplan GRGRGEO01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 15, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Ämnet erbjuds i appen från årskurs 4.

export const geografiCurriculum = {
  subject: 'geografi',
  name: 'Geografi',
  code: 'GRGRGEO01',
  version: 15,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i geografi',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRGEO01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för de samhällsorienterande ämnena.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet geografi ska syfta till att eleverna utvecklar kunskaper om geografiska förhållanden och mönster på olika platser och i olika regioner. Undervisningen ska vidga och fördjupa elevernas kunskaper om naturgivna processer och människans verksamheter i olika delar av världen, och hur dessa påverkar landskap och livsmiljöer. Genom undervisningen ska eleverna ges förutsättningar att växla mellan olika rumsliga perspektiv: lokala, regionala och globala, liksom mellan olika tidsperspektiv.',
      'Undervisningen ska ge eleverna förutsättningar att utveckla kunskaper om miljö- och utvecklingsfrågor kopplade till klimatförändringar, människans tillgång till och användning av naturresurser, samt befolkningsfrågor och levnadsförhållanden i olika delar av världen. Därigenom ska eleverna ges förutsättningar att analysera och reflektera över olika lösningar på vår tids och framtidens globala utmaningar utifrån ekologiska, sociala och ekonomiska perspektiv på hållbar utveckling.',
      'Undervisningen ska ge eleverna kunskaper om kartan och kännedom om namn, lägen och storleksrelationer. Undervisningen ska även ge eleverna förutsättningar att utveckla kunskaper i att ställa geografiska frågor, analysera och dra slutsatser om natur- och kulturlandskap och om människors levnadsvillkor med hjälp av olika geografiska källor, metoder, verktyg och begrepp.',
    ],
    abilities: [
      'kunskaper om geografiska förhållanden och mönster samt om hur naturens processer och människors verksamheter formar och förändrar landskap och livsmiljöer i olika delar av världen',
      'kunskaper om miljö- och utvecklingsfrågor utifrån ekologiska, sociala och ekonomiska perspektiv på hållbar utveckling',
      'förmåga att utifrån geografiska frågor beskriva och analysera omvärlden med hjälp av geografins metoder och verktyg',
    ],
    progression: [
      'Årskurs 4–6: eleven beskriver endogena och exogena processer, naturresurser, klimat- och vegetationszoner, länder och hav samt arbetar med kartor och fältstudier.',
      'Årskurs 7–9: eleven analyserar sårbara platser, produktionsflöden, demografiska mönster, klimatförändringar, resurskonflikter och använder GIS och kartprojektioner.',
    ],
  },

  centralContent: [
    {
      band: '4-6',
      label: 'Årskurs 4–6',
      grades: [4, 5, 6],
      sections: [
        {
          heading: 'Geografiska förhållanden, mönster och processer',
          points: [
            { text: 'Introduktion till jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet.', evidence: ['endogena', 'exogena'] },
            { text: 'Jordens naturresurser, till exempel vatten, odlingsmark, skogar och mineraler. Var på jorden olika naturresurser finns och hur människors användning av resurserna påverkar landskapet och människans livsmiljöer.', evidence: ['naturresurser'] },
            { text: 'Klimat- och vegetationszoner samt på vilka sätt klimatet påverkar människans livsmiljöer.', evidence: ['vegetationszoner', 'klimatet'] },
            { text: 'Utmärkande drag för några natur- och kulturlandskap i Sverige, Europa och världen.', evidence: ['kulturlandskap'] },
            { text: 'Namn och läge på geografiska objekt i Sverige, Europa och världen. Ett urval av hav, sjöar, floder, berg, öknar, regioner, länder och städer.', evidence: ['floder', 'läge'] },
          ],
        },
        {
          heading: 'Hållbar utveckling',
          points: [
            { text: 'Hur val och prioriteringar på individ- och samhällsnivå kan påverka miljön och främja hållbar utveckling.', evidence: ['hållbar utveckling'] },
            { text: 'Några grundläggande orsaker till och konsekvenser av fattigdom och ohälsa, till exempel bristande tillgång till utbildning, hälsovård och vatten. Arbete för att förbättra människors levnadsvillkor, till exempel genom Förenta Nationerna (FN).', evidence: ['fattigdom', 'FN'] },
          ],
        },
        {
          heading: 'Geografins metoder och verktyg',
          points: [
            { text: 'Digitala och analoga kartor och deras uppbyggnad med gradnät, färger, symboler och skala. Topografiska och tematiska kartor.', evidence: ['gradnät', 'skala'] },
            { text: 'Fältstudier för att undersöka natur- och kulturlandskap.', evidence: ['fältstudier'] },
            { text: 'Beskrivningar och enkla analyser av platser och regioner med hjälp av kartor och andra geografiska källor, metoder, verktyg och begrepp.', evidence: ['geografiska källor'] },
          ],
        },
      ],
    },
    {
      band: '7-9',
      label: 'Årskurs 7–9',
      grades: [7, 8, 9],
      sections: [
        {
          heading: 'Geografiska förhållanden, mönster och processer',
          points: [
            { text: 'Jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet.', evidence: ['endogena processer', 'exogena processer'] },
            { text: 'Rumslig utbredning av sårbara platser på jorden, till exempel områden som riskerar att återkommande drabbas av översvämningar, torka eller jordbävningar. Hur samhällsplanering och människans verksamheter påverkar sårbarhet och hur risker kan förebyggas.', evidence: ['sårbara platser', 'jordbävningar'] },
            { text: 'Globala produktions- och konsumtionsmönster samt flöden av varor och tjänster.', evidence: ['produktions', 'konsumtionsmönster'] },
            { text: 'Orsaker till och konsekvenser av demografiska mönster och förändringar: befolkningsfördelning, befolkningsutveckling, migrationsmönster och urbanisering.', evidence: ['demografiska', 'urbanisering'] },
            { text: 'Namn och läge på platser och regioner som är relevanta för studierna av geografiska förhållanden, mönster, processer och hållbarhetsfrågor.', evidence: ['regioner'] },
          ],
        },
        {
          heading: 'Hållbar utveckling',
          points: [
            { text: 'Vad klimat är och faktorer som påverkar klimatet. Människans påverkan på klimatet och konsekvenser av klimatförändringar för människa, samhälle och natur i olika delar av världen.', evidence: ['klimatförändringar'] },
            { text: 'Människors tillgång till och användning av förnybara och icke-förnybara naturresurser och hur det påverkar människans livsmiljöer. Intressekonflikter kring naturresurser.', evidence: ['förnybara', 'intressekonflikter'] },
            { text: 'Samband mellan ekonomisk och social levnadsstandard och faktorer som demografi, jämställdhet, utbildning och naturresurser.', evidence: ['levnadsstandard'] },
            { text: 'Lokalt, regionalt och globalt arbete för att främja hållbar utveckling.', evidence: ['hållbar utveckling'] },
          ],
        },
        {
          heading: 'Geografins metoder och verktyg',
          points: [
            { text: 'Digitala och analoga kartors uppbyggnad samt olika kartprojektioner och deras egenskaper. Geografiska informationssystem (GIS) och exempel på hur de används i samhället.', evidence: ['kartprojektioner', 'GIS'] },
            { text: 'Beskrivningar och analyser av platser och regioner med hjälp av kartor, enkla former av GIS, fältstudier och andra geografiska källor, metoder, verktyg och begrepp.', evidence: ['fältstudier', 'analyser'] },
          ],
        },
      ],
    },
  ],

  criteria: {
    grade3: {
      heading: 'Kriterier för bedömning av godtagbara kunskaper i slutet av årskurs 3',
      paragraphs: [
        'Eleven visar grundläggande kunskaper om geografiska och historiska förhållanden, samhällsförhållanden och religiösa traditioner. Eleven beskriver likheter och skillnader samt orsaker och konsekvenser i sammanhang som är relevanta för ämnena. Eleven samtalar om människors livsfrågor och levnadsvillkor samt om miljöfrågor och andra samhällsfrågor ur olika perspektiv. Eleven använder begrepp, metoder och verktyg från de samhällsorienterande ämnena.',
      ],
      note: 'Kriterierna är gemensamma för de samhällsorienterande ämnena. Betyg sätts första gången i årskurs 6.',
    },
    grade6: {
      heading: 'Betygskriterier i slutet av årskurs 6',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om geografiska förhållanden, mönster och processer. Eleven för enkla resonemang om hur naturens processer och människors verksamheter formar och förändrar landskap och livsmiljöer i olika delar av världen. Eleven visar även grundläggande kunskaper om namn och lägen på platser och regioner i Sverige, Europa och världen.',
          'Eleven visar grundläggande kunskaper om miljö- och utvecklingsfrågor. Eleven för också enkla resonemang om åtgärder i frågor som rör hållbar utveckling.',
          'Eleven använder geografins metoder och verktyg på ett i huvudsak fungerande sätt för att utifrån geografiska frågor beskriva och förklara förhållanden på olika platser och i olika regioner.',
        ],
        C: [
          'Eleven visar goda kunskaper om geografiska förhållanden, mönster och processer. Eleven för utvecklade resonemang om hur naturens processer och människors verksamheter formar och förändrar landskap och livsmiljöer i olika delar av världen. Eleven visar även goda kunskaper om namn och lägen på platser och regioner i Sverige, Europa och världen.',
          'Eleven visar goda kunskaper om miljö- och utvecklingsfrågor. Eleven för också utvecklade resonemang om åtgärder i frågor som rör hållbar utveckling.',
          'Eleven använder geografins metoder och verktyg på ett fungerande sätt för att utifrån geografiska frågor beskriva och förklara förhållanden på olika platser och i olika regioner.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om geografiska förhållanden, mönster och processer. Eleven för välutvecklade resonemang om hur naturens processer och människors verksamheter formar och förändrar landskap och livsmiljöer i olika delar av världen. Eleven visar även mycket goda kunskaper om namn och lägen på platser och regioner i Sverige, Europa och världen.',
          'Eleven visar mycket goda kunskaper om miljö- och utvecklingsfrågor. Eleven för också välutvecklade resonemang om åtgärder i frågor som rör hållbar utveckling.',
          'Eleven använder geografins metoder och verktyg på ett väl fungerande sätt för att utifrån geografiska frågor beskriva och förklara förhållanden på olika platser och i olika regioner.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om geografiska förhållanden, mönster och processer. Eleven för enkla resonemang om orsaker till geografiska mönster och processer samt om deras konsekvenser för människa, samhälle och natur. Eleven visar även grundläggande kunskaper om namn och lägen på relevanta platser och regioner i olika delar av världen.',
          'Eleven visar grundläggande kunskaper om miljö- och utvecklingsfrågor. Eleven för också enkla resonemang om åtgärder för att främja hållbar utveckling utifrån ekologiska, sociala och ekonomiska perspektiv.',
          'Eleven använder geografins metoder och verktyg på ett i huvudsak fungerande sätt för att utifrån geografiska frågor beskriva och analysera förhållanden på olika platser och i olika regioner.',
        ],
        C: [
          'Eleven visar goda kunskaper om geografiska förhållanden, mönster och processer. Eleven för utvecklade resonemang om orsaker till geografiska mönster och processer samt om deras konsekvenser för människa, samhälle och natur. Eleven visar även goda kunskaper om namn och lägen på relevanta platser och regioner i olika delar av världen.',
          'Eleven visar goda kunskaper om miljö- och utvecklingsfrågor. Eleven för också utvecklade resonemang om åtgärder för att främja hållbar utveckling utifrån ekologiska, sociala och ekonomiska perspektiv.',
          'Eleven använder geografins metoder och verktyg på ett fungerande sätt för att utifrån geografiska frågor beskriva och analysera förhållanden på olika platser och i olika regioner.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om geografiska förhållanden, mönster och processer. Eleven för välutvecklade resonemang om orsaker till geografiska mönster och processer samt om deras konsekvenser för människa, samhälle och natur. Eleven visar även mycket goda kunskaper om namn och lägen på relevanta platser och regioner i olika delar av världen.',
          'Eleven visar mycket goda kunskaper om miljö- och utvecklingsfrågor. Eleven för också välutvecklade resonemang om åtgärder för att främja hållbar utveckling utifrån ekologiska, sociala och ekonomiska perspektiv.',
          'Eleven använder geografins metoder och verktyg på ett väl fungerande sätt för att utifrån geografiska frågor beskriva och analysera förhållanden på olika platser och i olika regioner.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};
