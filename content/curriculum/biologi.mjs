// Officiellt underlag för biologi enligt Skolverkets kursplan GRGRBIO01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Centralt innehåll för årskurs 1–3 är gemensamt för de naturorienterande
// ämnena och återges därför i sin helhet, precis som i kursplanen.
// `evidence` är de ord och uttryck som en lektion måste innehålla för att
// punkten ska räknas som behandlad. Granskningen görs av
// scripts/curriculum-audit.mjs mot lektionernas faktiska text.

export const biologiCurriculum = {
  subject: 'biologi',
  name: 'Biologi',
  code: 'GRGRBIO01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i biologi',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRBIO01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för biologi, fysik och kemi.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet biologi ska syfta till att eleverna utvecklar nyfikenhet på och intresse för att veta mer om sig själva och omvärlden. Eleverna ska därför ges möjligheter att ställa frågor om naturen och människan utifrån egna upplevelser och aktuella händelser. Undervisningen ska bidra till att eleverna utvecklar kunskaper om naturen och människokroppen samt ge dem förutsättningar att använda biologins begrepp och förklaringsmodeller för att beskriva och förklara biologiska samband. Eleverna ska få inblick i naturvetenskapens världsbild med evolutionsteorin som grund och kan på så sätt utveckla sin förmåga att skilja mellan naturvetenskapliga och andra sätt att beskriva och förklara omvärlden.',
      'Genom undervisningen ska eleverna ges möjligheter att använda kunskaper i biologi för att formulera egna och granska andras argument. Därigenom ska eleverna utveckla sin förmåga att kommunicera samt hantera praktiska och etiska valsituationer i frågor som rör miljö och hälsa. Eleverna ska även ges förutsättningar att söka svar på ämnesspecifika frågor med hjälp av olika typer av källor. På så sätt ska undervisningen bidra till att eleverna utvecklar ett kritiskt tänkande och tilltro till sin förmåga att hantera frågor som rör naturvetenskap och som har betydelse för dem själva och samhället.',
      'Undervisningen ska även ge eleverna förutsättningar att söka svar på frågor om naturen och människan med hjälp av egna systematiska undersökningar. På så sätt ska eleverna ges möjligheter att utveckla förståelse för att påståenden kan prövas och att kunskaper i biologi växer fram med hjälp av naturvetenskapliga arbetsmetoder. I det praktiska arbetet ska eleverna även ges möjligheter att utveckla färdigheter i att hantera material, utrustning och digitala verktyg.',
    ],
    abilities: [
      'kunskaper om biologins begrepp och förklaringsmodeller för att beskriva och förklara samband i naturen och människokroppen',
      'förmåga att använda biologi för att granska information, kommunicera och ta ställning i frågor som rör miljö och hälsa',
      'förmåga att genomföra systematiska undersökningar i biologi',
    ],
    progression: [
      'Årskurs 1–3: eleven utforskar närmiljön, beskriver årstider, djur, växter och människans organ samt utför enkla fältstudier och experiment utifrån tydliga instruktioner.',
      'Årskurs 4–6: eleven förklarar livets utveckling med evolutionsteorin, näringskedjor, fotosyntes och cellandning, beskriver organsystem och hälsa samt planerar och värderar egna undersökningar.',
      'Årskurs 7–9: eleven förklarar evolutionens mekanismer, arv och miljö, genteknik och ekosystemens energi- och materieflöden, analyserar smitta och hälsa samt planerar undersökningar och granskar information kritiskt.',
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
            {
              text: 'Årstidsväxlingar i naturen. Några djurs och växters livscykler och anpassningar till olika livsmiljöer och årstider.',
              evidence: ['årstid', 'livscykel'],
            },
            {
              text: 'Djur, växter och svampar i närmiljön, hur de kan grupperas samt namn på några vanligt förekommande arter.',
              evidence: ['svampar', 'grupperas', 'arter'],
            },
            {
              text: 'Enkla näringskedjor som beskriver samband mellan organismer i ekosystem.',
              evidence: ['näringskedja'],
            },
          ],
        },
        {
          heading: 'Kropp och hälsa',
          points: [
            {
              text: 'Några av människans organ, deras namn och översiktliga funktion.',
              evidence: ['organ'],
            },
            {
              text: 'Människans upplevelser av ljus, ljud, värme, smak och doft med hjälp av olika sinnen.',
              evidence: ['sinnen'],
            },
            {
              text: 'Betydelsen av kost, sömn, hygien, motion och sociala relationer för att må bra.',
              evidence: ['sömn', 'motion'],
            },
          ],
        },
        {
          heading: 'Kraft och rörelse',
          points: [
            {
              text: 'Tyngdkraft, tyngdpunkt, jämvikt, balans och friktion som kan upplevas och observeras vid lek och rörelse.',
              evidence: ['tyngdkraft', 'friktion'],
            },
            {
              text: 'Solsystemets himlakroppar och deras rörelser. Människan i rymden.',
              evidence: ['solsystemet'],
            },
          ],
        },
        {
          heading: 'Material och ämnen',
          points: [
            {
              text: 'Hur material kan sorteras efter några egenskaper, till exempel utseende, om de är magnetiska och om de flyter eller sjunker i vatten. Hur materialen kan återvinnas.',
              evidence: ['magnetiska', 'återvinnas'],
            },
            {
              text: 'Några blandningar och hur de kan delas upp i sina olika beståndsdelar, till exempel genom avdunstning och filtrering.',
              evidence: ['filtrering', 'avdunstning'],
            },
            {
              text: 'Vattnets olika former: fast, flytande och gas. Avdunstning, kokning, kondensering, smältning och stelning.',
              evidence: ['smältning', 'kondensering'],
            },
          ],
        },
        {
          heading: 'Systematiska undersökningar',
          points: [
            {
              text: 'Enkla fältstudier, observationer och experiment. Utförande och dokumentation av undersökningarna med ord, bilder och digitala verktyg.',
              evidence: ['fältstudier', 'observationer'],
            },
            {
              text: 'Några berättelser om hur naturvetenskaplig kunskap vuxit fram.',
              evidence: ['naturvetenskaplig kunskap'],
            },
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
          heading: 'Natur och miljö',
          points: [
            {
              text: 'Vad liv är och hur livets utveckling kan förklaras med evolutionsteorin. Biologisk mångfald och organismers anpassningar till miljön.',
              evidence: ['evolutionsteorin', 'mångfald'],
            },
            {
              text: 'Näringskedjor och kretslopp i närmiljön. Djurs, växters och svampars samspel med varandra och hur några miljöfaktorer påverkar dem. Fotosyntes och cellandning.',
              evidence: ['fotosyntes', 'cellandning'],
            },
            {
              text: 'Hur djur, växter och svampar kan identifieras och grupperas på ett systematiskt sätt, samt namn på några vanligt förekommande arter.',
              evidence: ['identifieras', 'grupperas'],
            },
            {
              text: 'Människans beroende av och påverkan på naturen med koppling till naturbruk, hållbar utveckling och ekosystemtjänster. Naturen som resurs och vårt ansvar när vi nyttjar den.',
              evidence: ['ekosystemtjänster', 'hållbar utveckling'],
            },
          ],
        },
        {
          heading: 'Kropp och hälsa',
          points: [
            {
              text: 'Människans organsystem. Några organs namn, utseende, placering, funktion och samverkan.',
              evidence: ['organsystem', 'samverkan'],
            },
            {
              text: 'Några vanliga sjukdomar och hur de kan förebyggas och behandlas. Hur den psykiska och fysiska hälsan påverkas av levnadsförhållanden, kost, sömn, hygien, motion och beroendeframkallande medel.',
              evidence: ['sjukdomar', 'beroendeframkallande'],
            },
            {
              text: 'Människans pubertet, reproduktion, sexualitet och identitet samt frågor om relationer, kärlek och ansvar.',
              evidence: ['pubertet', 'reproduktion'],
            },
          ],
        },
        {
          heading: 'Systematiska undersökningar och granskning av information',
          points: [
            {
              text: 'Fältstudier och experiment med såväl analoga som digitala verktyg. Planering, utförande, värdering av resultat samt dokumentation med ord, bilder och tabeller.',
              evidence: ['fältstudier', 'experiment'],
            },
            {
              text: 'Några upptäckter inom biologiområdet och deras betydelse för människans levnadsvillkor och syn på naturen.',
              evidence: ['upptäckter'],
            },
            {
              text: 'Kritisk granskning och användning av information som rör biologi.',
              evidence: ['kritisk granskning', 'information'],
            },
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
          heading: 'Natur och miljö',
          points: [
            {
              text: 'Livets uppkomst, utveckling och mångfald samt evolutionens mekanismer. Arvsmassans egenskaper och förhållandet mellan arv och miljö.',
              evidence: ['evolutionens mekanismer', 'arvsmassan'],
            },
            {
              text: 'Några gentekniska metoder samt möjligheter, risker och etiska frågor kopplade till genteknik.',
              evidence: ['genteknik', 'etiska frågor'],
            },
            {
              text: 'Lokala och globala ekosystem. Sambanden mellan populationer och tillgängliga resurser. Fotosyntes, cellandning, materiens kretslopp och energins flöden.',
              evidence: ['populationer', 'energins flöden'],
            },
            {
              text: 'Människans påverkan på naturen lokalt och globalt samt hur man på individ- och samhällsnivå kan främja hållbar utveckling. Betydelsen av biologisk mångfald och ekosystemtjänster.',
              evidence: ['hållbar utveckling', 'mångfald'],
            },
          ],
        },
        {
          heading: 'Kropp och hälsa',
          points: [
            {
              text: 'Kroppens celler samt några organ och organsystem och deras uppbyggnad, funktion och samverkan.',
              evidence: ['organsystem', 'celler'],
            },
            {
              text: 'Virus, bakterier, infektioner, smittspridning och antibiotikaresistens. Hur infektionssjukdomar kan förebyggas och behandlas.',
              evidence: ['antibiotikaresistens', 'smittspridning'],
            },
            {
              text: 'Hur den psykiska och fysiska hälsan påverkas av levnadsförhållanden, kost, sömn, motion, stress och beroendeframkallande medel samt hur hälsoproblem kan begränsas på individ- och samhällsnivå.',
              evidence: ['stress', 'levnadsförhållanden'],
            },
            {
              text: 'Människans reproduktion, sexualitet och identitet samt frågor om relationer, kärlek, ansvar, samtycke och ömsesidighet. Sexuellt överförbara sjukdomar och preventivmedel.',
              evidence: ['samtycke', 'preventivmedel'],
            },
          ],
        },
        {
          heading: 'Systematiska undersökningar och granskning av information',
          points: [
            {
              text: 'Fältstudier och experiment med såväl analoga som digitala verktyg. Formulering av undersökningsbara frågor, planering, utförande, värdering av resultat samt dokumentation med bilder, tabeller, diagram och rapporter.',
              evidence: ['undersökningsbara frågor', 'rapporter'],
            },
            {
              text: 'Sambandet mellan biologiska undersökningar och utvecklingen av begrepp och förklaringsmodeller. De biologiska förklaringsmodellernas historiska framväxt, användbarhet och föränderlighet.',
              evidence: ['förklaringsmodeller', 'föränderlighet'],
            },
            {
              text: 'Informationssökning, kritisk granskning och användning av information som rör biologi. Argumentation och ställningstaganden i aktuella frågor som rör miljö och hälsa.',
              evidence: ['informationssökning', 'argumentation'],
            },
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
      note: 'Betyg sätts första gången i årskurs 6. Kriterierna beskriver vad eleven minst ska kunna i slutet av årskurs 3.',
    },
    grade6: {
      heading: 'Betygskriterier i slutet av årskurs 6',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om biologins begrepp och förklaringsmodeller. Med viss användning av begreppen och förklaringsmodellerna beskriver eleven enkla biologiska samband i naturen och människokroppen.',
          'Eleven använder information som rör biologi för att med viss naturvetenskaplig underbyggnad föra resonemang i frågor som rör miljö och hälsa.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och i huvudsak fungerande sätt. Eleven värderar resultaten och beskriver på ett enkelt sätt undersökningarna.',
        ],
        C: [
          'Eleven visar goda kunskaper om biologins begrepp och förklaringsmodeller. Med relativt god användning av begreppen och förklaringsmodellerna beskriver eleven enkla biologiska samband i naturen och människokroppen.',
          'Eleven använder information som rör biologi för att med relativt god naturvetenskaplig underbyggnad föra resonemang i frågor som rör miljö och hälsa.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och fungerande sätt. Eleven värderar resultaten och beskriver på ett utvecklat sätt undersökningarna.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om biologins begrepp och förklaringsmodeller. Med god användning av begreppen och förklaringsmodellerna beskriver eleven enkla biologiska samband i naturen och människokroppen.',
          'Eleven använder information som rör biologi för att med god naturvetenskaplig underbyggnad föra resonemang i frågor som rör miljö och hälsa.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och väl fungerande sätt. Eleven värderar resultaten och beskriver på ett välutvecklat sätt undersökningarna.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om biologins begrepp och förklaringsmodeller. Med viss användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven biologiska samband i naturen och människokroppen.',
          'I frågor som rör miljö och hälsa för eleven resonemang samt framför och bemöter argument med viss naturvetenskaplig underbyggnad. Eleven söker information som rör biologi och använder då olika källor och för enkla resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och i huvudsak fungerande sätt. Eleven värderar undersökningarna genom att föra enkla resonemang utifrån frågeställningarna.',
        ],
        C: [
          'Eleven visar goda kunskaper om biologins begrepp och förklaringsmodeller. Med relativt god användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven biologiska samband i naturen och människokroppen.',
          'I frågor som rör miljö och hälsa för eleven resonemang samt framför och bemöter argument med relativt god naturvetenskaplig underbyggnad. Eleven söker information som rör biologi och använder då olika källor och för utvecklade resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och fungerande sätt. Eleven värderar undersökningarna genom att föra utvecklade resonemang utifrån frågeställningarna.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om biologins begrepp och förklaringsmodeller. Med god användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven biologiska samband i naturen och människokroppen.',
          'I frågor som rör miljö och hälsa för eleven resonemang samt framför och bemöter argument med god naturvetenskaplig underbyggnad. Eleven söker information som rör biologi och använder då olika källor och för välutvecklade resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och väl fungerande sätt. Eleven värderar undersökningarna genom att föra välutvecklade resonemang utifrån frågeställningarna.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};

export function curriculumForSubject(subjectId) {
  return subjectId === 'biologi' ? biologiCurriculum : null;
}
