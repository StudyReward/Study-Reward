// Officiellt underlag för kemi enligt Skolverkets kursplan GRGRKEM01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Centralt innehåll för årskurs 1–3 är gemensamt för de naturorienterande
// ämnena och återges därför i sin helhet, precis som i kursplanen.
// `evidence` är de ord och uttryck som en lektion måste innehålla för att
// punkten ska räknas som behandlad. Granskningen görs av
// scripts/curriculum-audit.mjs mot lektionernas faktiska text.

export const kemiCurriculum = {
  subject: 'kemi',
  name: 'Kemi',
  code: 'GRGRKEM01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i kemi',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRKEM01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för biologi, fysik och kemi.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet kemi ska syfta till att eleverna utvecklar nyfikenhet på och intresse för att veta mer om omvärlden. Eleverna ska därför ges möjligheter att ställa frågor om kemiska processer och materiens egenskaper och uppbyggnad utifrån egna upplevelser och aktuella händelser. Undervisningen ska bidra till att eleverna utvecklar kunskaper om kemin i naturen, i samhället och i människokroppen samt ge dem förutsättningar att använda kemins begrepp och förklaringsmodeller för att beskriva och förklara kemiska samband. Eleverna kan på så sätt utveckla sin förmåga att skilja mellan naturvetenskapliga och andra sätt att beskriva och förklara omvärlden.',
      'Genom undervisningen ska eleverna ges möjligheter att använda kunskaper i kemi för att formulera egna och granska andras argument. Därigenom ska eleverna utveckla sin förmåga att kommunicera samt hantera praktiska och etiska valsituationer i frågor som rör miljö och hälsa. Eleverna ska även ges förutsättningar att söka svar på ämnesspecifika frågor med hjälp av olika typer av källor. På så sätt ska undervisningen bidra till att eleverna utvecklar ett kritiskt tänkande och tilltro till sin förmåga att hantera frågor som rör naturvetenskap och som har betydelse för dem själva och samhället.',
      'Undervisningen ska även ge eleverna förutsättningar att söka svar på frågor om kemiska processer och materien med hjälp av egna systematiska undersökningar. På så sätt ska eleverna ges möjligheter att utveckla förståelse för att påståenden kan prövas och att kunskaper i kemi växer fram med hjälp av naturvetenskapliga arbetsmetoder. I det praktiska arbetet ska eleverna även ges möjligheter att utveckla färdigheter i att hantera material, utrustning och digitala verktyg.',
    ],
    abilities: [
      'kunskaper om kemins begrepp och förklaringsmodeller för att beskriva och förklara samband i naturen, i samhället och i människokroppen',
      'förmåga att använda kemi för att granska information, kommunicera och ta ställning i frågor som rör miljö och hälsa',
      'förmåga att genomföra systematiska undersökningar i kemi',
    ],
    progression: [
      'Årskurs 1–3: eleven undersöker material och enkla blandningar i närmiljön, sorterar efter egenskaper och beskriver vattnets former utifrån egna observationer.',
      'Årskurs 4–6: eleven använder partikelmodeller, skiljer ämnen efter löslighet, ledningsförmåga och surt eller basiskt, förklarar fotosyntes och förbränning samt granskar kemikalier och bränslen.',
      'Årskurs 7–9: eleven förklarar materiens oförstörbarhet, jonföreningar och kemiska reaktioner, använder separations- och analysmetoder samt resonerar om miljö, hälsa och produkters livscykler.',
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
              evidence: ['svampar', 'grupperas'],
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
            { text: 'Några av människans organ, deras namn och översiktliga funktion.', evidence: ['organ'] },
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
              evidence: ['experiment', 'dokumentation'],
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
          heading: 'Kemin i naturen, i samhället och i människokroppen',
          points: [
            {
              text: 'Materiens uppbyggnad visualiserad med hjälp av enkla partikelmodeller.',
              evidence: ['partikelmodell'],
            },
            {
              text: 'Indelning av ämnen och material utifrån egenskaperna löslighet, ledningsförmåga, surt eller basiskt.',
              evidence: ['löslighet', 'basiskt'],
            },
            { text: 'Vattnets egenskaper och kretslopp.', evidence: ['kretslopp'] },
            { text: 'Luftens egenskaper och sammansättning.', evidence: ['luftens'] },
            {
              text: 'Fotosyntes och förbränning som exempel på kemiska reaktioner i naturen.',
              evidence: ['förbränning'],
            },
            {
              text: 'Fossila och förnybara bränslen och deras påverkan på klimatet.',
              evidence: ['förnybara bränslen', 'klimatet'],
            },
            {
              text: 'Matens innehåll och näringsämnenas betydelse för hälsan.',
              evidence: ['näringsämnen'],
            },
            {
              text: 'Vanliga kemikalier i hemmet. Deras användning och påverkan på miljön och människan samt hur de är märkta och bör hanteras.',
              evidence: ['kemikalier', 'märkta'],
            },
            {
              text: 'Råvarors förädling till produkter, till exempel metaller, papper och plast. Hur produkterna kan återanvändas eller återvinnas.',
              evidence: ['återvinnas', 'plast'],
            },
          ],
        },
        {
          heading: 'Systematiska undersökningar och granskning av information',
          points: [
            {
              text: 'Observationer och experiment med såväl analoga som digitala verktyg. Planering, utförande, värdering av resultat samt dokumentation med ord, bilder och tabeller.',
              evidence: ['experiment', 'dokumentation'],
            },
            {
              text: 'Några upptäckter inom kemiområdet och deras betydelse för människans levnadsvillkor och syn på naturen.',
              evidence: ['upptäckter'],
            },
            {
              text: 'Kritisk granskning och användning av information som rör kemi.',
              evidence: ['kritisk granskning'],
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
          heading: 'Kemin i naturen, i samhället och i människokroppen',
          points: [
            {
              text: 'Materiens uppbyggnad, kretslopp och oförstörbarhet visualiserat med hjälp av partikelmodeller. Grundämnen, molekyl- och jonföreningar samt hur ämnen omvandlas genom kemiska reaktioner. Atomer, elektroner och kärnpartiklar.',
              evidence: ['oförstörbarhet', 'jonföreningar', 'kärnpartiklar'],
            },
            {
              text: 'Separations- och analysmetoder, till exempel filtrering, fällning, pH-mätning och identifikation av ämnen.',
              evidence: ['fällning', 'identifikation'],
            },
            {
              text: 'Vatten som lösningsmedel och transportör av ämnen, till exempel i mark, växter och människokroppen.',
              evidence: ['lösningsmedel'],
            },
            {
              text: 'Några kemiska processer i mark, luft och vatten samt deras koppling till frågor om miljö och hälsa, till exempel växthuseffekten, vattenrening och spridning av miljögifter.',
              evidence: ['växthuseffekten', 'vattenrening'],
            },
            {
              text: 'Kolatomens egenskaper och kretslopp i naturen, i samhället och i människokroppen.',
              evidence: ['kolatomens'],
            },
            {
              text: 'Kolhydrater, proteiner och fetter samt deras funktioner i människokroppen.',
              evidence: ['kolhydrater', 'proteiner'],
            },
            {
              text: 'Utveckling av produkter och material, till exempel läkemedel, funktionskläder och batterier.',
              evidence: ['läkemedel', 'batterier'],
            },
            { text: 'Några produkters livscykler och påverkan på miljön.', evidence: ['livscykler'] },
          ],
        },
        {
          heading: 'Systematiska undersökningar och granskning av information',
          points: [
            {
              text: 'Observationer och experiment med såväl analoga som digitala verktyg. Formulering av undersökningsbara frågor, planering, utförande, värdering av resultat samt dokumentation med bilder, tabeller, diagram och rapporter.',
              evidence: ['undersökningsbara frågor', 'rapporter'],
            },
            {
              text: 'Sambandet mellan kemiska undersökningar och utvecklingen av begrepp och förklaringsmodeller. De kemiska förklaringsmodellernas historiska framväxt, användbarhet och föränderlighet.',
              evidence: ['förklaringsmodeller', 'föränderlighet'],
            },
            {
              text: 'Informationssökning, kritisk granskning och användning av information som rör kemi. Argumentation och ställningstaganden i aktuella frågor som rör miljö och hälsa.',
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
          'Eleven visar grundläggande kunskaper om kemins begrepp och förklaringsmodeller. Med viss användning av begreppen och förklaringsmodellerna beskriver eleven enkla kemiska samband i naturen, i samhället och i människokroppen.',
          'Eleven använder information som rör kemi för att med viss naturvetenskaplig underbyggnad föra resonemang i frågor som rör miljö och hälsa.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och i huvudsak fungerande sätt. Eleven värderar resultaten och beskriver på ett enkelt sätt undersökningarna.',
        ],
        C: [
          'Eleven visar goda kunskaper om kemins begrepp och förklaringsmodeller. Med relativt god användning av begreppen och förklaringsmodellerna beskriver eleven enkla kemiska samband i naturen, i samhället och i människokroppen.',
          'Eleven använder information som rör kemi för att med relativt god naturvetenskaplig underbyggnad föra resonemang i frågor som rör miljö och hälsa.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och fungerande sätt. Eleven värderar resultaten och beskriver på ett utvecklat sätt undersökningarna.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om kemins begrepp och förklaringsmodeller. Med god användning av begreppen och förklaringsmodellerna beskriver eleven enkla kemiska samband i naturen, i samhället och i människokroppen.',
          'Eleven använder information som rör kemi för att med god naturvetenskaplig underbyggnad föra resonemang i frågor som rör miljö och hälsa.',
          'Eleven söker svar på frågor genom att utföra systematiska undersökningar på ett säkert och väl fungerande sätt. Eleven värderar resultaten och beskriver på ett välutvecklat sätt undersökningarna.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om kemins begrepp och förklaringsmodeller. Med viss användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven kemiska samband i naturen, i samhället och i människokroppen.',
          'I frågor som rör miljö och hälsa för eleven resonemang samt framför och bemöter argument med viss naturvetenskaplig underbyggnad. Eleven söker information som rör kemi och använder då olika källor och för enkla resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och i huvudsak fungerande sätt. Eleven värderar undersökningarna genom att föra enkla resonemang utifrån frågeställningarna.',
        ],
        C: [
          'Eleven visar goda kunskaper om kemins begrepp och förklaringsmodeller. Med relativt god användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven kemiska samband i naturen, i samhället och i människokroppen.',
          'I frågor som rör miljö och hälsa för eleven resonemang samt framför och bemöter argument med relativt god naturvetenskaplig underbyggnad. Eleven söker information som rör kemi och använder då olika källor och för utvecklade resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och fungerande sätt. Eleven värderar undersökningarna genom att föra utvecklade resonemang utifrån frågeställningarna.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om kemins begrepp och förklaringsmodeller. Med god användning av begreppen och förklaringsmodellerna beskriver och förklarar eleven kemiska samband i naturen, i samhället och i människokroppen.',
          'I frågor som rör miljö och hälsa för eleven resonemang samt framför och bemöter argument med god naturvetenskaplig underbyggnad. Eleven söker information som rör kemi och använder då olika källor och för välutvecklade resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven söker svar på frågor genom att planera och utföra systematiska undersökningar på ett säkert och väl fungerande sätt. Eleven värderar undersökningarna genom att föra välutvecklade resonemang utifrån frågeställningarna.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};

export function curriculumForSubject(subjectId) {
  return subjectId === 'kemi' ? kemiCurriculum : null;
}
