// Officiellt underlag för religionskunskap enligt Skolverkets kursplan GRGRREL01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Ämnet erbjuds i appen från årskurs 4.

export const religionskunskapCurriculum = {
  subject: 'religionskunskap',
  name: 'Religionskunskap',
  code: 'GRGRREL01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i religionskunskap',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRREL01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för de samhällsorienterande ämnena.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet religionskunskap ska syfta till att eleverna utvecklar kunskaper om religion och livsåskådning i det svenska samhället och i olika delar av världen. Genom undervisningen ska eleverna få förståelse för hur människor inom olika religiösa traditioner lever med och uttrycker sin religion på olika sätt. Eleverna ska också ges möjlighet att reflektera över vad religion och livsåskådning kan betyda för människors identitet och hur egna utgångspunkter påverkar förståelsen av religion och livsåskådning.',
      'Undervisningen ska allsidigt belysa vilken roll religion kan spela i samhället och hur samhällsförhållanden påverkar utvecklingen av religioner och andra livsåskådningar. Genom undervisningen ska eleverna få kunskaper om hur kristna traditioner har påverkat det svenska samhället och hur kristendomens roll i samhällslivet har förändrats över tid.',
      'Undervisningen ska stimulera eleverna att reflektera över olika livsfrågor och etiska förhållningssätt samt ge eleverna verktyg för att kunna analysera och ta ställning i etiska och moraliska frågor. På så sätt ska undervisningen bidra till elevernas möjligheter att utveckla en personlig livshållning och beredskap att handla ansvarsfullt i förhållande till sig själva och sin omgivning.',
    ],
    abilities: [
      'kunskaper om religioner och andra livsåskådningar samt om olika tolkningar och varierande praktiker inom dessa',
      'förmåga att kritiskt granska frågor som rör relationen mellan religion och samhälle',
      'förmåga att resonera om etik, moraliska frågor och livsfrågor utifrån olika perspektiv',
    ],
    progression: [
      'Årskurs 4–6: eleven beskriver ritualer, heliga platser och centrala tankegångar i kristendom, islam och judendom, huvuddrag i hinduism och buddhism samt resonerar om moral och livsfrågor.',
      'Årskurs 7–9: eleven jämför tolkningar och praktiker mellan och inom religioner, granskar religion i medier och samhälle samt analyserar etiska frågor med konsekvensetik och pliktetik.',
    ],
  },

  centralContent: [
    {
      band: '4-6',
      label: 'Årskurs 4–6',
      grades: [4, 5, 6],
      sections: [
        {
          heading: 'Religioner och andra livsåskådningar',
          points: [
            { text: 'Religionens betydelse i människors liv och människors olika sätt att uttrycka sin religiositet.', evidence: ['religiositet'] },
            { text: 'Ritualer och religiöst motiverade levnadsregler samt heliga platser och rum i kristendom, islam och judendom.', evidence: ['ritual', 'helig plats'] },
            { text: 'Centrala tankegångar med koppling till ritualer, levnadsregler och heliga platser inom kristendom, islam och judendom, till exempel som de uttrycks i berättelser i Bibeln och andra religiösa urkunder.', evidence: ['kristendom', 'Bibeln'] },
            { text: 'Några huvuddrag inom hinduism och buddhism.', evidence: ['hinduism', 'buddhism'] },
            { text: 'Likheter och skillnader mellan och inom några religioner.', evidence: ['likheter', 'skillnader'] },
            { text: 'Begreppen religion och livsåskådning.', evidence: ['livsåskådning'] },
          ],
        },
        {
          heading: 'Religion och samhälle',
          points: [
            { text: 'Hur religioner framställs och representeras på olika sätt i media och i andra sammanhang och hur det kan påverka människors bilder av sig själva och andra.', evidence: ['representeras'] },
            { text: 'Kristendomens betydelse för värderingar och kultur i det svenska samhället förr och nu.', evidence: ['kristendomens betydelse'] },
            { text: 'Människors religiösa och livsåskådningsmässiga tillhörigheter i Sverige i dag samt hur detta har förändrats över tid.', evidence: ['religiös tillhörighet'] },
          ],
        },
        {
          heading: 'Etik och livsfrågor',
          points: [
            { text: 'Samtal om och reflektion över vardagliga moraliska frågor utifrån elevernas egna argument och olika religiösa tolkningar. Sådana frågor kan till exempel handla om ansvar, utanförskap, kränkningar, jämställdhet och sexualitet.', evidence: ['moralisk', 'ansvar'] },
            { text: 'Samtal om och reflektion över livsfrågor utifrån elevernas egna tankar och olika religiösa tolkningar. Sådana frågor kan till exempel handla om vad som är viktigt i livet och olika föreställningar om vad som händer efter döden.', evidence: ['livsfrågor'] },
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
          heading: 'Religioner och andra livsåskådningar',
          points: [
            { text: 'Vad religion och livsåskådning kan betyda för människors behov av mening, gemenskap, identitet och förståelse av omvärlden.', evidence: ['mening', 'identitet'] },
            { text: 'Centrala tankegångar inom kristendom, islam, judendom, hinduism och buddhism.', evidence: ['centrala tankegångar'] },
            { text: 'Likheter och skillnader i religiösa tolkningar och praktiker mellan och inom olika religioner. Huvudinriktningar inom kristendom och andra religioner.', evidence: ['tolkningar', 'inriktningar'] },
            { text: 'Tolkning av och samtal om religiös och livsåskådningsmässig symbolik och mening i Bibeln och andra religiösa urkunder, samt i ritualer och estetiska uttryck.', evidence: ['symbolik'] },
            { text: 'Religionernas uppkomst, spridning och geografiska utbredning i dag.', evidence: ['utbredning'] },
            { text: 'Orientering om sekulära livsåskådningar och livshållningar, till exempel humanism och ateism.', evidence: ['humanism', 'ateism'] },
          ],
        },
        {
          heading: 'Religion och samhälle',
          points: [
            { text: 'Kritisk granskning av hur religion och religiositet framställs och representeras på olika sätt i media och i andra sammanhang och hur det kan påverka individer och samhället i stort.', evidence: ['kritisk granskning'] },
            { text: 'Från enhetskyrka till religiös mångfald och sekularisering i det svenska samhället. Religionens betydelse i samhället i Sverige jämfört med några andra delar av världen.', evidence: ['sekularisering'] },
            { text: 'Konflikter och samförstånd mellan olika religiösa och olika sekulära synsätt, till exempel i frågor om religionsfrihet, sexualitet och synen på kvinnors och mäns roller.', evidence: ['religionsfrihet', 'samförstånd'] },
          ],
        },
        {
          heading: 'Etik och livsfrågor',
          points: [
            { text: 'Grundprinciper inom några etiska modeller, till exempel konsekvensetik och pliktetik.', evidence: ['konsekvensetik', 'pliktetik'] },
            { text: 'Analys av och reflektion över etiska frågor utifrån elevernas egna argument samt utifrån tolkningar inom religioner och andra livsåskådningar och utifrån etiska modeller. Sådana frågor kan till exempel handla om frihet, rättvisa och solidaritet.', evidence: ['rättvisa', 'solidaritet'] },
            { text: 'Samtal om och reflektion över livsfrågor utifrån elevernas egna tankar samt utifrån tolkningar inom religioner och andra livsåskådningar. Sådana frågor kan till exempel handla om identitet, kärlek, sexualitet och meningen med livet.', evidence: ['meningen med livet'] },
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
          'Eleven visar grundläggande kunskaper om religioner. Eleven för enkla resonemang om likheter och skillnader mellan och inom några religioner samt om vad religion kan betyda för människor.',
          'Eleven visar grundläggande kunskaper om frågor som rör relationen mellan religion och samhälle.',
          'Eleven för enkla resonemang om moraliska frågor och livsfrågor.',
        ],
        C: [
          'Eleven visar goda kunskaper om religioner. Eleven för utvecklade resonemang om likheter och skillnader mellan och inom några religioner samt om vad religion kan betyda för människor.',
          'Eleven visar goda kunskaper om frågor som rör relationen mellan religion och samhälle.',
          'Eleven för utvecklade resonemang om moraliska frågor och livsfrågor.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om religioner. Eleven för välutvecklade resonemang om likheter och skillnader mellan och inom några religioner samt om vad religion kan betyda för människor.',
          'Eleven visar mycket goda kunskaper om frågor som rör relationen mellan religion och samhälle.',
          'Eleven för välutvecklade resonemang om moraliska frågor och livsfrågor.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om religioner och andra livsåskådningar. Eleven för enkla resonemang om likheter och skillnader i centrala tankegångar och religiösa praktiker mellan och inom olika religioner samt om vad religion och livsåskådning kan betyda för människor.',
          'Eleven för enkla resonemang om frågor som rör relationen mellan religion och samhälle.',
          'Eleven för enkla resonemang om etik, moraliska frågor och livsfrågor.',
        ],
        C: [
          'Eleven visar goda kunskaper om religioner och andra livsåskådningar. Eleven för utvecklade resonemang om likheter och skillnader i centrala tankegångar och religiösa praktiker mellan och inom olika religioner samt om vad religion och livsåskådning kan betyda för människor.',
          'Eleven för utvecklade resonemang om frågor som rör relationen mellan religion och samhälle.',
          'Eleven för utvecklade resonemang om etik, moraliska frågor och livsfrågor.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om religioner och andra livsåskådningar. Eleven för välutvecklade resonemang om likheter och skillnader i centrala tankegångar och religiösa praktiker mellan och inom olika religioner samt om vad religion och livsåskådning kan betyda för människor.',
          'Eleven för välutvecklade resonemang om frågor som rör relationen mellan religion och samhälle.',
          'Eleven för välutvecklade resonemang om etik, moraliska frågor och livsfrågor.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};
