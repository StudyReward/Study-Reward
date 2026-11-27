// Officiellt underlag för fysik enligt Skolverkets kursplan GRGRFYS01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Centralt innehåll för årskurs 1–3 är gemensamt för de naturorienterande
// ämnena. Fysik erbjuds i appen från årskurs 4.

export const fysikCurriculum = {
  subject: 'fysik',
  name: 'Fysik',
  code: 'GRGRFYS01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i fysik',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRFYS01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för biologi, fysik och kemi.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet fysik ska syfta till att eleverna utvecklar nyfikenhet på och intresse för att veta mer om omvärlden. Eleverna ska därför ges möjligheter att ställa frågor om fysikaliska företeelser utifrån egna upplevelser och aktuella händelser. Undervisningen ska bidra till att eleverna utvecklar kunskaper om fysiken i naturen och samhället samt ge dem förutsättningar att använda fysikens begrepp och förklaringsmodeller för att beskriva och förklara fysikaliska fenomen. Eleverna kan på så sätt utveckla sin förmåga att skilja mellan naturvetenskapliga och andra sätt att beskriva och förklara omvärlden.',
      'Genom undervisningen ska eleverna ges möjligheter att använda kunskaper i fysik för att formulera egna och granska andras argument. Därigenom ska eleverna utveckla sin förmåga att kommunicera samt hantera praktiska och etiska valsituationer i frågor som rör energi, teknik och miljö. Eleverna ska även ges förutsättningar att söka svar på ämnesspecifika frågor med hjälp av olika typer av källor. På så sätt ska undervisningen bidra till att eleverna utvecklar ett kritiskt tänkande och tilltro till sin förmåga att hantera frågor som rör naturvetenskap och har betydelse för dem själva och samhället.',
      'Undervisningen ska även ge eleverna förutsättningar att söka svar på frågor om fysikaliska fenomen med hjälp av egna systematiska undersökningar. På så sätt ska eleverna ges möjligheter att utveckla förståelse för att påståenden kan prövas och att kunskaper i fysik växer fram med hjälp av naturvetenskapliga arbetsmetoder. I det praktiska arbetet ska eleverna även ges möjligheter att utveckla färdigheter i att hantera material, utrustning och digitala verktyg.',
    ],
    abilities: [
      'kunskaper om fysikens begrepp och förklaringsmodeller för att beskriva och förklara samband i naturen och samhället',
      'förmåga att använda fysik för att granska information, kommunicera och ta ställning i frågor som rör energi, teknik och miljö',
      'förmåga att genomföra systematiska undersökningar i fysik',
    ],
    progression: [
      'Årskurs 1–3: eleven upplever och observerar tyngdkraft, balans och friktion i lek och rörelse och beskriver solsystemets himlakroppar.',
      'Årskurs 4–6: eleven förklarar dag och natt, väder, energiformer, ljus, ljud, enkla kretsar och krafter med fysikens begrepp och mäter med instrument.',
      'Årskurs 7–9: eleven förklarar universum, partikelmodell, strålning, kretsar och rörelser, beräknar densitet och hastighet och granskar energifrågor kritiskt.',
    ],
  },

  centralContent: [
    {
      band: '1-3',
      label: 'Årskurs 1–3',
      grades: [1, 2, 3],
      sections: [
        {
          heading: 'Året runt i naturen',
          points: [
            { text: 'Årstidsväxlingar i naturen. Några djurs och växters livscykler och anpassningar till olika livsmiljöer och årstider.', evidence: ['årstid'] },
            { text: 'Djur, växter och svampar i närmiljön, hur de kan grupperas samt namn på några vanligt förekommande arter.', evidence: ['svampar'] },
            { text: 'Enkla näringskedjor som beskriver samband mellan organismer i ekosystem.', evidence: ['näringskedja'] },
          ],
        },
        {
          heading: 'Kropp och hälsa',
          points: [
            { text: 'Några av människans organ, deras namn och översiktliga funktion.', evidence: ['organ'] },
            { text: 'Människans upplevelser av ljus, ljud, värme, smak och doft med hjälp av olika sinnen.', evidence: ['sinnen'] },
            { text: 'Betydelsen av kost, sömn, hygien, motion och sociala relationer för att må bra.', evidence: ['sömn'] },
          ],
        },
        {
          heading: 'Kraft och rörelse',
          points: [
            { text: 'Tyngdkraft, tyngdpunkt, jämvikt, balans och friktion som kan upplevas och observeras vid lek och rörelse.', evidence: ['tyngdkraft', 'friktion'] },
            { text: 'Solsystemets himlakroppar och deras rörelser. Människan i rymden.', evidence: ['solsystemet'] },
          ],
        },
        {
          heading: 'Material och ämnen',
          points: [
            { text: 'Hur material kan sorteras efter några egenskaper, till exempel utseende, om de är magnetiska och om de flyter eller sjunker i vatten. Hur materialen kan återvinnas.', evidence: ['magnetiska'] },
            { text: 'Några blandningar och hur de kan delas upp i sina olika beståndsdelar, till exempel genom avdunstning och filtrering.', evidence: ['filtrering'] },
            { text: 'Vattnets olika former: fast, flytande och gas. Avdunstning, kokning, kondensering, smältning och stelning.', evidence: ['smältning'] },
          ],
        },
        {
          heading: 'Systematiska undersökningar',
          points: [
            { text: 'Enkla fältstudier, observationer och experiment. Utförande och dokumentation av undersökningarna med ord, bilder och digitala verktyg.', evidence: ['experiment'] },
            { text: 'Några berättelser om hur naturvetenskaplig kunskap vuxit fram.', evidence: ['naturvetenskaplig kunskap'] },
          ],
        },
      ],
    },
    {
      band: '4-6',
      label: 'Årskurs 4–6',
      grades: [4, 5, 6],
      sections: [
        {
          heading: 'Fysiken i naturen och samhället',
          points: [
            { text: 'Hur dag, natt, årstider och år kan förklaras utifrån rörelser hos solsystemets himlakroppar.', evidence: ['himlakroppar'] },
            { text: 'Vanliga väderfenomen och deras orsaker, till exempel hur vindar och nederbörd uppstår.', evidence: ['nederbörd'] },
            { text: 'Energiformer samt olika typer av energikällor och deras påverkan på miljön.', evidence: ['energiform', 'energikälla'] },
            { text: 'Energiflöden mellan föremål som har olika temperatur. Hur man kan påverka energiflödena med hjälp av olika värmeledande och isolerande material.', evidence: ['energiflöde', 'isolering'] },
            { text: 'Hur ljus och ljud breder ut sig och kan reflekteras.', evidence: ['reflekteras'] },
            { text: 'Elektriska kretsar med batterier. Hur de kan kopplas och hur de kan användas i vardaglig elektrisk utrustning.', evidence: ['krets', 'batteri'] },
            { text: 'Krafter och rörelser som kan observeras och mätas i vardagssituationer.', evidence: ['kraft', 'rörelse'] },
            { text: 'Några instrument samt hur de används för att mäta fysikaliska storheter, till exempel temperatur och kraft.', evidence: ['instrument', 'temperatur'] },
          ],
        },
        {
          heading: 'Systematiska undersökningar och granskning av information',
          points: [
            { text: 'Observationer och experiment med såväl analoga som digitala verktyg. Planering, utförande, värdering av resultat samt dokumentation med ord, bilder och tabeller.', evidence: ['experiment', 'dokumentation'] },
            { text: 'Några upptäckter inom fysikområdet och deras betydelse för människans levnadsvillkor och syn på naturen.', evidence: ['upptäckter'] },
            { text: 'Kritisk granskning och användning av information som rör fysik.', evidence: ['kritisk granskning'] },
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
          heading: 'Fysiken i naturen och samhället',
          points: [
            { text: 'Universums uppkomst, uppbyggnad och utveckling samt förutsättningar för att finna planeter och liv i andra solsystem.', evidence: ['universum'] },
            { text: 'Partikelmodell av materiens egenskaper samt fasövergångar, tryck, volym, densitet och temperatur.', evidence: ['partikelmodell', 'densitet'] },
            { text: 'Fysikaliska förklaringsmodeller av jordens strålningsbalans, växthuseffekten och klimatförändringar.', evidence: ['strålningsbalans', 'växthuseffekten'] },
            { text: 'Energins flöde och oförstörbarhet samt olika energislags kvalitet. Olika typer av energikällor samt deras för- och nackdelar för samhället och miljön.', evidence: ['oförstörbarhet', 'energikälla'] },
            { text: 'Partikelstrålning och elektromagnetisk strålning, deras användningsområden och risker.', evidence: ['strålning'] },
            { text: 'Hur ljus breder ut sig, reflekteras och bryts.', evidence: ['bryts'] },
            { text: 'Hur ljud uppstår, breder ut sig och kan registreras på olika sätt.', evidence: ['ljud'] },
            { text: 'Sambandet mellan elektricitet och magnetism samt mellan ström och spänning i elektriska kretsar. Hur kretsarna kan användas i elektrisk utrustning.', evidence: ['spänning', 'magnetism'] },
            { text: 'Krafter, rörelser och rörelseförändringar samt hur kunskaper om detta kan användas, till exempel i frågor om trafiksäkerhet.', evidence: ['rörelseförändring', 'trafiksäkerhet'] },
            { text: 'Några instrument för att mäta fysikaliska storheter, till exempel kraft och ström. Användning av mätvärden i enkla beräkningar, till exempel beräkningar av densitet och hastighet.', evidence: ['hastighet', 'mätvärde'] },
          ],
        },
        {
          heading: 'Systematiska undersökningar och granskning av information',
          points: [
            { text: 'Observationer och experiment med såväl analoga som digitala verktyg. Formulering av undersökningsbara frågor, planering, utförande, värdering av resultat samt dokumentation med bilder, tabeller, diagram och rapporter.', evidence: ['undersökningsbara frågor', 'rapporter'] },
            { text: 'Sambandet mellan undersökningar av fysikaliska fenomen och utvecklingen av begrepp och förklaringsmodeller. De fysikaliska förklaringsmodellernas historiska framväxt, användbarhet och föränderlighet.', evidence: ['förklaringsmodeller', 'föränderlighet'] },
            { text: 'Informationssökning, kritisk granskning och användning av information som rör fysik. Argumentation och ställningstaganden i aktuella frågor som rör energi, teknik och miljö.', evidence: ['informationssökning', 'argumentation'] },
          ],
        },
      ],
    },
  ],

  criteria: {
    grade3: {
      heading: 'Kriterier för bedömning av godtagbara kunskaper i slutet av årskurs 3',
      paragraphs: [
        'Eleven visar grundläggande kunskaper om natur, kropp och hälsa, kraft och rörelse samt material och ämnen. Utifrån egna upplevelser och utforskande av närmiljön beskriver eleven enkla naturvetenskapliga samband i naturen och människokroppen. Utifrån tydliga instruktioner utför eleven enkla fältstudier, observationer och experiment.',
      ],
      note: 'Betyg sätts första gången i årskurs 6. Kriterierna är gemensamma för de naturorienterande ämnena.',
    },
    grade6: {
      heading: 'Betygskriterier i slutet av årskurs 6',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om fysikens begrepp och förklaringsmodeller. Med viss användning av begreppen och förklaringsmodellerna beskriver eleven enkla fysikaliska fenomen i naturen och samhället.',
          'Eleven använder information som rör fysik för att med viss naturvetenskaplig underbyggnad föra resonemang i frågor som rör energi, teknik och miljö.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och i huvudsak fungerande sätt. Eleven värderar resultaten och beskriver på ett enkelt sätt undersökningarna.',
        ],
        C: [
          'Eleven visar goda kunskaper om fysikens begrepp och förklaringsmodeller. Med relativt god användning av begreppen och förklaringsmodellerna beskriver eleven enkla fysikaliska fenomen i naturen och samhället.',
          'Eleven använder information som rör fysik för att med relativt god naturvetenskaplig underbyggnad föra resonemang i frågor som rör energi, teknik och miljö.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och fungerande sätt. Eleven värderar resultaten och beskriver på ett utvecklat sätt undersökningarna.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om fysikens begrepp och förklaringsmodeller. Med god användning av begreppen och förklaringsmodellerna beskriver eleven enkla fysikaliska fenomen i naturen och samhället.',
          'Eleven använder information som rör fysik för att med god naturvetenskaplig underbyggnad föra resonemang i frågor som rör energi, teknik och miljö.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och väl fungerande sätt. Eleven värderar resultaten och beskriver på ett välutvecklat sätt undersökningarna.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om fysikens begrepp och förklaringsmodeller. Med viss användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven fysikaliska fenomen i naturen och samhället.',
          'I frågor som rör energi, teknik och miljö för eleven resonemang samt framför och bemöter argument med viss naturvetenskaplig underbyggnad. Eleven söker information som rör fysik och använder då olika källor och för enkla resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och i huvudsak fungerande sätt. Eleven värderar undersökningarna genom att föra enkla resonemang utifrån frågeställningarna.',
        ],
        C: [
          'Eleven visar goda kunskaper om fysikens begrepp och förklaringsmodeller. Med relativt god användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven fysikaliska fenomen i naturen och samhället.',
          'I frågor som rör energi, teknik och miljö för eleven resonemang samt framför och bemöter argument med relativt god naturvetenskaplig underbyggnad. Eleven söker information som rör fysik och använder då olika källor och för utvecklade resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och fungerande sätt. Eleven värderar undersökningarna genom att föra utvecklade resonemang utifrån frågeställningarna.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om fysikens begrepp och förklaringsmodeller. Med god användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven fysikaliska fenomen i naturen och samhället.',
          'I frågor som rör energi, teknik och miljö för eleven resonemang samt framför och bemöter argument med god naturvetenskaplig underbyggnad. Eleven söker information som rör fysik och använder då olika källor och för välutvecklade resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och väl fungerande sätt. Eleven värderar undersökningarna genom att föra välutvecklade resonemang utifrån frågeställningarna.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};
