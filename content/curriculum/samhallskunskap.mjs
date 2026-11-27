// Officiellt underlag för samhällskunskap enligt Skolverkets kursplan GRGRSAM01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Ämnet erbjuds i appen från årskurs 4.

export const samhallskunskapCurriculum = {
  subject: 'samhallskunskap',
  name: 'Samhällskunskap',
  code: 'GRGRSAM01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i samhällskunskap',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRSAM01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för de samhällsorienterande ämnena.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet samhällskunskap ska syfta till att eleverna utvecklar förtrogenhet med demokrati och mänskliga rättigheter. Den ska bidra till att eleverna tillägnar sig kunskaper om värden och principer som utmärker ett demokratiskt samhälle samt om demokratiska processer och arbetssätt. På så sätt ska undervisningen ge eleverna förståelse för vad det innebär att vara en aktiv och ansvarstagande medborgare.',
      'Undervisningen ska bidra till att eleverna utvecklar förståelse för hur individen och samhället påverkar varandra. Därför ska eleverna ges förutsättningar att utveckla kunskaper om sociala, ekonomiska, politiska, rättsliga och mediala förhållanden och strukturer i samhället. Vidare ska undervisningen ge eleverna förutsättningar att utveckla förståelse för sina egna och andras levnadsvillkor och hur de kan påverkas av faktorer som kön och socioekonomisk bakgrund.',
      'Undervisningen ska ge eleverna förutsättningar att analysera samhällsfrågor ur olika perspektiv samt möjlighet att utveckla förståelse för hur olika intressen och åsikter uppstår och kommer till uttryck. Eleverna ska också ges verktyg att kritiskt granska hur olika aktörer försöker påverka samhällsutvecklingen genom information, ståndpunkter och argument i olika sammanhang och källor. Genom undervisningen ska eleverna vidare ges möjlighet att uttrycka och pröva sina ställningstaganden i möten med andra uppfattningar.',
    ],
    abilities: [
      'kunskaper om demokratiska värden och beslutsprocesser samt om mänskliga rättigheter',
      'kunskaper om sociala, ekonomiska, politiska, rättsliga och mediala förhållanden och strukturer i samhället',
      'förmåga att analysera samhällsfrågor ur olika perspektiv och kritiskt granska hur de framställs i olika källor',
    ],
    progression: [
      'Årskurs 4–6: eleven beskriver demokrati, påverkan, privatekonomi, skatter, lagar, rättigheter och medier och för resonemang om samhällsfrågor med källkritiska argument.',
      'Årskurs 7–9: eleven jämför styrelseskick, analyserar välfärd, samhällsekonomi, ideologier och rättssystem samt granskar hur samhällsfrågor framställs i medier.',
    ],
  },

  centralContent: [
    {
      band: '4-6',
      label: 'Årskurs 4–6',
      grades: [4, 5, 6],
      sections: [
        {
          heading: 'Individer och gemenskaper',
          points: [
            { text: 'Sociala roller och normer i olika sammanhang, till exempel inom familjen och i vänskapsrelationer. Könsroller, jämställdhet och sexualitet.', evidence: ['roller', 'normer'] },
            { text: 'Sociala skyddsnät för barn i olika livssituationer, i skolan och i samhället.', evidence: ['skyddsnät'] },
          ],
        },
        {
          heading: 'Samhällsresurser och fördelning',
          points: [
            { text: 'Privatekonomi och relationen mellan arbete, inkomst och konsumtion.', evidence: ['inkomst', 'konsumtion'] },
            { text: 'Det offentligas ekonomi. Vad skatter är och vad kommuner, regioner och stat använder skattemedel till.', evidence: ['skatt', 'kommun'] },
            { text: 'Exempel på skilda ekonomiska och sociala villkor för barn, i Sverige och i olika delar av världen.', evidence: ['villkor'] },
          ],
        },
        {
          heading: 'Beslutsfattande och politiska idéer',
          points: [
            { text: 'Vad demokrati är och hur demokratiska beslut fattas. Hur individer och grupper kan påverka beslut, genom att rösta i allmänna val och till exempel genom elevråd i skolan eller genom att skapa opinion i sociala medier.', evidence: ['demokrati', 'elevråd', 'opinion'] },
            { text: 'Riksdagen och regeringen och deras olika uppdrag. Politiska val och partier i Sverige. Skiljelinjer i några aktuella politiska frågor.', evidence: ['riksdag', 'regering', 'parti'] },
          ],
        },
        {
          heading: 'Rättigheter och rättsskipning',
          points: [
            { text: 'Samhällets behov av lagstiftning samt några olika lagar och påföljder. Kriminalitet och möjliga konsekvenser för individ och samhälle.', evidence: ['lag', 'kriminalitet'] },
            { text: 'De mänskliga rättigheterna och deras betydelse, inklusive barnets rättigheter i enlighet med barnkonventionen. Principen om likabehandling, inklusive skydd mot diskriminering.', evidence: ['rättighet', 'barnkonventionen'] },
            { text: 'De nationella minoriteterna judar, romer, urfolket samerna, sverigefinnar och tornedalingar: kultur, historia och rättigheter.', evidence: ['minoritet'] },
          ],
        },
        {
          heading: 'Information och kommunikation',
          points: [
            { text: 'Mediernas roll som informationsspridare, opinionsbildare och granskare av samhällets makthavare samt som underhållare.', evidence: ['medium', 'avsändare'] },
            { text: 'Hur digitala och andra medier kan användas ansvarsfullt utifrån sociala, etiska och rättsliga aspekter.', evidence: ['ansvarsfullt'] },
          ],
        },
        {
          heading: 'Granskning av samhällsfrågor',
          points: [
            { text: 'Aktuella samhällsfrågor och olika perspektiv på dessa.', evidence: ['samhällsfrågor'] },
            { text: 'Hur budskap, avsändare och syfte kan urskiljas och granskas med ett källkritiskt förhållningssätt i såväl digitala medier som i andra typer av källor som rör samhällsfrågor.', evidence: ['källkritik'] },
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
          heading: 'Individer och gemenskaper',
          points: [
            { text: 'Människors identiteter, ekonomiska resurser och möjligheter i samhället och hur dessa kan påverkas av bland annat socioekonomisk bakgrund, kön, ålder och etnicitet. Begreppen makt, rättvisa, jämlikhet och jämställdhet.', evidence: ['socioekonomisk', 'jämlikhet'] },
            { text: 'Svenska välfärdsstrukturer och hur de fungerar, till exempel sjukvårdssystemet och arbetslöshetsförsäkringen.', evidence: ['välfärd'] },
            { text: 'Migration till, samt integration och segregation i Sverige i dag.', evidence: ['migration', 'segregation'] },
          ],
        },
        {
          heading: 'Samhällsresurser och fördelning',
          points: [
            { text: 'Hur hushållens, företagens, bankernas och det offentligas ekonomi hänger samman. Orsaker till förändringar i samhällsekonomin och vilka effekter de kan få.', evidence: ['samhällsekonomi', 'hushåll'] },
            { text: 'Länders och regioners beroende av varandra i en globaliserad ekonomi. Skilda förutsättningar för olika länder och regioner.', evidence: ['globaliserad'] },
            { text: 'Orsaker till och konsekvenser av en ojämlik fördelning av inkomster och förmögenheter mellan människor i Sverige och i olika delar av världen.', evidence: ['ojämlik'] },
            { text: 'Arbetsmarknadens och arbetslivets förändringar och villkor, till exempel med avseende på lönebildning, arbetsmiljö och arbetsrätt.', evidence: ['arbetsmarknad', 'arbetsrätt'] },
          ],
        },
        {
          heading: 'Beslutsfattande och politiska idéer',
          points: [
            { text: 'Vad begreppen demokrati och diktatur, monarki och republik samt parlamentarism och presidentstyre innebär. Exempel på hur dessa olika stats- och styrelseskick kan fungera.', evidence: ['diktatur', 'parlamentarism'] },
            { text: 'Politiska ideologier och skiljelinjer mellan politiska partier i Sverige.', evidence: ['ideologi', 'skiljelinje'] },
            { text: 'Sveriges politiska system med Europeiska unionen, riksdag, regering, Sametinget, regioner och kommuner. Sveriges grundlagar.', evidence: ['grundlag', 'Sametinget'] },
            { text: 'Var olika beslut fattas och exempel på hur besluten påverkar individer, grupper och samhället i stort. Individers och gruppers möjligheter att påverka den demokratiska processen.', evidence: ['demokratiska processen'] },
            { text: 'FN:s syfte, huvuduppgifter och verksamhet samt det nordiska samarbetets bakgrund och innehåll.', evidence: ['FN', 'nordiska samarbetet'] },
          ],
        },
        {
          heading: 'Rättigheter och rättsskipning',
          points: [
            { text: 'Kränkningar av de mänskliga rättigheterna i olika delar av världen och internationellt arbete för att främja mänskliga rättigheter.', evidence: ['mänskliga rättigheter'] },
            { text: 'De nationella minoriteternas situation i Sverige samt den svenska minoritetspolitiken och dess framväxt. Samernas ställning som urfolk.', evidence: ['minoritet', 'urfolk'] },
            { text: 'Friheter, rättigheter och skyldigheter i demokratiska samhällen. Dilemman som hänger samman med demokratiska rättigheter och skyldigheter, till exempel gränsen mellan yttrandefrihet och kränkningar i sociala medier.', evidence: ['yttrandefrihet', 'skyldighet'] },
            { text: 'Rättssystemet i Sverige och principer för rättssäkerhet. Möjliga orsaker till och konsekvenser av olika typer av kriminalitet, till exempel korruption, våldsbrott, sexualbrott och hedersrelaterat våld och förtryck. Kriminalvårdens uppgifter.', evidence: ['rättssäkerhet', 'kriminalitet'] },
          ],
        },
        {
          heading: 'Information och kommunikation',
          points: [
            { text: 'Hur media produceras, distribueras och konsumeras samt vilka möjligheter och svårigheter det kan innebära för mediernas roll i ett demokratiskt samhälle.', evidence: ['mediernas roll'] },
            { text: 'Nyhetsvärdering och hur den kan påverka människors bilder av omvärlden. Hur individer och grupper framställs i media, till exempel utifrån kön och etnicitet, och hur detta kan påverka normbildning och värderingar.', evidence: ['nyhetsvärdering', 'normbildning'] },
          ],
        },
        {
          heading: 'Granskning av samhällsfrågor',
          points: [
            { text: 'Lokala, nationella och globala samhällsfrågor och olika perspektiv på dessa.', evidence: ['samhällsfrågor'] },
            { text: 'Kritisk granskning av information, ståndpunkter och argument som rör samhällsfrågor i såväl digitala medier som i andra typer av källor.', evidence: ['kritisk granskning', 'argument'] },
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
          'Eleven visar grundläggande kunskaper om demokrati och mänskliga rättigheter.',
          'Eleven visar grundläggande kunskaper om förhållanden och strukturer i samhället. Eleven beskriver enkla samband inom olika samhällsstrukturer. Eleven för enkla resonemang om hur människor kan påverka och påverkas av förhållanden och strukturer i samhället.',
          'Eleven för enkla resonemang om samhällsfrågor utifrån kunskaper om förhållanden och strukturer i samhället. Eleven granskar information och åsikter som rör samhällsfrågor i olika källor med enkla källkritiska argument.',
        ],
        C: [
          'Eleven visar goda kunskaper om demokrati och mänskliga rättigheter.',
          'Eleven visar goda kunskaper om förhållanden och strukturer i samhället. Eleven beskriver förhållandevis komplexa samband inom olika samhällsstrukturer. Eleven för utvecklade resonemang om hur människor kan påverka och påverkas av förhållanden och strukturer i samhället.',
          'Eleven för utvecklade resonemang om samhällsfrågor utifrån kunskaper om förhållanden och strukturer i samhället. Eleven granskar information och åsikter som rör samhällsfrågor i olika källor med relativt välgrundade källkritiska argument.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om demokrati och mänskliga rättigheter.',
          'Eleven visar mycket goda kunskaper om förhållanden och strukturer i samhället. Eleven beskriver komplexa samband inom olika samhällsstrukturer. Eleven för välutvecklade resonemang om hur människor kan påverka och påverkas av förhållanden och strukturer i samhället.',
          'Eleven för välutvecklade resonemang om samhällsfrågor utifrån kunskaper om förhållanden och strukturer i samhället. Eleven granskar information och åsikter som rör samhällsfrågor i olika källor med välgrundade källkritiska argument.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om demokratiska värden och beslutsprocesser samt om mänskliga rättigheter. Eleven för enkla resonemang om olika frågor med koppling till demokratins möjligheter och utmaningar.',
          'Eleven visar grundläggande kunskaper om förhållanden och strukturer i samhället. Eleven beskriver enkla samband inom och mellan olika samhällsstrukturer. Eleven för enkla resonemang om hur individer och grupper kan påverka och påverkas av förhållanden och strukturer i samhället.',
          'Eleven för enkla resonemang om samhällsfrågor utifrån kunskaper om förhållanden och strukturer i samhället. Eleven granskar information och åsikter som rör samhällsfrågor i olika källor med enkla källkritiska argument.',
        ],
        C: [
          'Eleven visar goda kunskaper om demokratiska värden och beslutsprocesser samt om mänskliga rättigheter. Eleven för utvecklade resonemang om olika frågor med koppling till demokratins möjligheter och utmaningar.',
          'Eleven visar goda kunskaper om förhållanden och strukturer i samhället. Eleven beskriver förhållandevis komplexa samband inom och mellan olika samhällsstrukturer. Eleven för utvecklade resonemang om hur individer och grupper kan påverka och påverkas av förhållanden och strukturer i samhället.',
          'Eleven för utvecklade resonemang om samhällsfrågor utifrån kunskaper om förhållanden och strukturer i samhället. Eleven granskar information och åsikter som rör samhällsfrågor i olika källor med relativt välgrundade källkritiska argument.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om demokratiska värden och beslutsprocesser samt om mänskliga rättigheter. Eleven för välutvecklade resonemang om olika frågor med koppling till demokratins möjligheter och utmaningar.',
          'Eleven visar mycket goda kunskaper om förhållanden och strukturer i samhället. Eleven beskriver komplexa samband inom och mellan olika samhällsstrukturer. Eleven för välutvecklade resonemang om hur individer och grupper kan påverka och påverkas av förhållanden och strukturer i samhället.',
          'Eleven för välutvecklade resonemang om samhällsfrågor utifrån kunskaper om förhållanden och strukturer i samhället. Eleven granskar information och åsikter som rör samhällsfrågor i olika källor med välgrundade källkritiska argument.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};
