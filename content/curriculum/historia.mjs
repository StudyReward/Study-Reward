// Officiellt underlag för historia enligt Skolverkets kursplan GRGRHIS01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Ämnet erbjuds i appen från årskurs 4.

export const historiaCurriculum = {
  subject: 'historia',
  name: 'Historia',
  code: 'GRGRHIS01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i historia',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRHIS01',
  bandNote: 'Centralt innehåll i årskurs 1–3 är gemensamt för de samhällsorienterande ämnena.',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet historia ska syfta till att eleverna utvecklar sitt historiemedvetande och sin historiska bildning. Det blir möjligt genom att eleverna i undervisningen får utveckla kunskaper om historiska förhållanden och historiska begrepp, får insikter i hur historia skapas genom tolkningar av källor samt utvecklar förståelse för hur historia kan brukas i olika sammanhang. På så sätt får eleverna förståelse för hur det förflutna har format nutiden och därmed präglar våra förväntningar på framtiden.',
      'Undervisningen ska ge eleverna förutsättningar att tillägna sig en historisk referensram och en kronologisk överblick över hur kvinnor och män genom tiderna har skapat och förändrat samhällen och kulturer. Därigenom ska eleverna få förståelse för olika kulturella sammanhang och levnadssätt genom historien och för historiska skeenden som har påverkat nutiden. Undervisningen ska vidare bidra till att eleverna får förståelse för att varje tids människor måste bedömas utifrån sin samtids villkor och värderingar.',
      'Undervisningen ska bidra till att eleverna utvecklar kunskaper om hur vi kan veta något om det förflutna genom historiskt källmaterial. Eleverna ska också ges förutsättningar att utveckla förmågan att ställa frågor till och värdera källor som ligger till grund för historiska kunskaper. Undervisningen ska vidare bidra till att eleverna utvecklar förståelse för hur historia används i samhället och i vardagslivet.',
    ],
    abilities: [
      'kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp och långa historiska linjer',
      'förmåga att ställa frågor till historiska källor samt att tolka, kritiskt granska och värdera dessa',
      'förmåga att reflektera över hur historia kan brukas i olika sammanhang och för olika syften',
    ],
    progression: [
      'Årskurs 4–6: eleven beskriver Nordens kulturmöten, statsbildning, maktkamp, ståndssamhälle, folkökning, industrialisering och emigration och ställer frågor till källor.',
      'Årskurs 7–9: eleven analyserar civilisationer, kolonisation, industrialisering, världskrig, Förintelsen, demokratisering och globalisering samt granskar historiebruk och källor källkritiskt.',
    ],
  },

  centralContent: [
    {
      band: '4-6',
      label: 'Årskurs 4–6',
      grades: [4, 5, 6],
      sections: [
        {
          heading: 'Kulturmöten och statsbildning i Norden, cirka 800–1500',
          points: [
            { text: 'Nordens kulturmöten med andra delar av världen genom vikingars resor och medeltidens handelssystem.', evidence: ['vikingar', 'handel'] },
            { text: 'Statsbildning och kristendomens etablerande i Norden samt konsekvenser av dessa förändringar.', evidence: ['statsbildning', 'kristendomens etablerande'] },
            { text: 'Likheter och skillnader i levnadsvillkor för barn, kvinnor och män under tidsperioden.', evidence: ['levnadsvillkor'] },
            { text: 'Vad historiska källor är, till exempel arkeologiska fynd, texter, muntliga berättelser och digitalt material, och hur de kan användas för att ge kunskaper om det förflutna.', evidence: ['historisk källa', 'arkeologiska'] },
            { text: 'Historiebruk kopplat till tidsperioden, till exempel hur vikingar framställs i populärkulturen.', evidence: ['historiebruk'] },
          ],
        },
        {
          heading: 'Maktförhållanden och levnadsvillkor i Norden, cirka 1500–1800',
          points: [
            { text: 'Kampen om den politiska makten i Norden. Reformationen och framväxten av en stark kungamakt i Sverige. Uppror och motstånd mot kungamakten.', evidence: ['reformation', 'kungamakt'] },
            { text: 'Det svenska Östersjöväldet. Orsaker till dess uppkomst och upplösning samt konsekvenser för människor runt Östersjön.', evidence: ['Östersjöväldet'] },
            { text: 'Likheter och skillnader i levnadsvillkor mellan olika grupper i ståndssamhället.', evidence: ['ståndssamhället'] },
            { text: 'Vad historiska källor från tidsperioden, till exempel brev, dagböcker och kartor, kan berätta om det förflutna.', evidence: ['dagböcker'] },
            { text: 'Historiebruk kopplat till tidsperioden, till exempel i gatunamn, minnesmärken och reklam.', evidence: ['minnesmärken'] },
          ],
        },
        {
          heading: 'Folkökning, ändrade maktförhållanden och emigration, cirka 1800–1900',
          points: [
            { text: 'Nya maktförhållanden i Sverige och mellan länder i Norden.', evidence: ['maktförhållanden'] },
            { text: 'Jordbrukets omvandling och den stora folkökningen samt översiktligt om den tidiga industrialiseringen i Sverige. Olika konsekvenser av detta för barns, kvinnors och mäns levnadsvillkor.', evidence: ['folkökning', 'industrialisering'] },
            { text: 'Olika orsaker till och konsekvenser av emigrationen från Sverige.', evidence: ['emigration'] },
            { text: 'Vad historiska källor från tidsperioden, till exempel kyrkböcker, fotografier och domstolsprotokoll, kan berätta om det förflutna.', evidence: ['kyrkböcker'] },
            { text: 'Historiebruk kopplat till tidsperioden, till exempel hur historiska händelser och aktörer framställs i böcker och på museer.', evidence: ['museer'] },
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
          heading: 'Samhällsomvandlingar: framväxten av civilisationer och industrisamhällen',
          points: [
            { text: 'Framväxten av högkulturer i olika delar av världen, till exempel i Afrika, Amerika och Asien. Antiken, dess utmärkande drag som epok och dess betydelse för vår egen tid.', evidence: ['högkultur', 'antiken'] },
            { text: 'Europeisk kolonisation och slavhandel. Konsekvenser av detta för människor och kulturer samt för det ökade globala handelsutbytet mellan Europa, Asien, Afrika och Amerika.', evidence: ['kolonisation', 'slavhandel'] },
            { text: 'Industrialiseringen i Europa och Sverige. Olika orsaker till industrialiseringen och konsekvenser av denna för människor och miljö.', evidence: ['industrialiseringen'] },
            { text: 'Revolutioner och framväxten av nya idéer, samhällsklasser och politiska ideologier.', evidence: ['revolutioner', 'ideologier'] },
            { text: 'Tolkning av historiska källor från någon tidsperiod och granskning utifrån källkritiska kriterier. Värdering av källornas relevans utifrån historiska frågor.', evidence: ['källkritiska', 'relevans'] },
            { text: 'Analys av historiebruk kopplat till någon tidsperiod, till exempel hur olika aktörer använder historia för att skapa eller stärka nationella identiteter.', evidence: ['historiebruk', 'nationella identiteter'] },
          ],
        },
        {
          heading: 'Imperialism och världskrig, cirka 1850–1950',
          points: [
            { text: 'Europeisk nationalism, imperialism och framväxten av olika former av demokrati och diktatur.', evidence: ['nationalism', 'imperialism'] },
            { text: 'De båda världskrigen, deras orsaker och konsekvenser. Förtryck, folkfördrivningar och folkmord. Förintelsen och Gulag. Människors motstånd mot förtryck.', evidence: ['världskrigen', 'Förintelsen'] },
            { text: 'Tolkning av historiska källor från tidsperioden och granskning utifrån källkritiska kriterier. Värdering av källornas relevans utifrån historiska frågor.', evidence: ['källor', 'trovärdighet'] },
            { text: 'Analys av historiebruk kopplat till tidsperioden, till exempel hur olika aktörer använder historia för att skapa opinion eller legitimera makt.', evidence: ['legitimera'] },
          ],
        },
        {
          heading: 'Demokratisering och ökad globalisering, cirka 1900 till nutid',
          points: [
            { text: 'Demokratiseringen i Sverige och framväxten av välfärdssamhället. Bildandet av politiska partier, nya folkrörelser, till exempel kvinnorörelsen, och kampen för allmän rösträtt för kvinnor och män. Kontinuitet och förändring i synen på kön, jämställdhet och sexualitet.', evidence: ['demokratiseringen', 'rösträtt'] },
            { text: 'Kalla krigets konflikter samt nya maktförhållanden och utmaningar i världen efter det kalla krigets slut.', evidence: ['kalla kriget'] },
            { text: 'Kontinuitet och förändring med utgångspunkt i långa historiska linjer kring levnadsvillkor, migration och makt.', evidence: ['kontinuitet', 'förändring'] },
            { text: 'Tolkning av historiska källor från tidsperioden och granskning utifrån källkritiska kriterier. Värdering av källornas relevans utifrån historiska frågor.', evidence: ['källkritisk'] },
            { text: 'Analys av historiebruk kopplat till tidsperioden, till exempel hur individer och grupper använder historia för att kritisera samtida fenomen och påverka våra föreställningar om framtiden.', evidence: ['samtida'] },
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
          'Eleven visar grundläggande kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp. Eleven för enkla resonemang om orsaker till och konsekvenser av samhällsförändringar och av människors handlingar i förfluten tid. Eleven för också enkla resonemang om likheter och skillnader i människors levnadsvillkor under olika tidsperioder.',
          'Eleven ställer frågor till historiska källor, beskriver vad som kan vara en historisk källa och ger något exempel på vad källorna kan berätta om det förflutna.',
          'Eleven ger exempel på hur historia kan brukas i något sammanhang.',
        ],
        C: [
          'Eleven visar goda kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp. Eleven för utvecklade resonemang om orsaker till och konsekvenser av samhällsförändringar och av människors handlingar i förfluten tid. Eleven för också utvecklade resonemang om likheter och skillnader i människors levnadsvillkor under olika tidsperioder.',
          'Eleven ställer frågor till historiska källor, beskriver vad som kan vara en historisk källa och ger några exempel på vad källorna kan berätta om det förflutna.',
          'Eleven ger exempel på hur historia kan brukas i olika sammanhang.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp. Eleven för välutvecklade resonemang om orsaker till och konsekvenser av samhällsförändringar och av människors handlingar i förfluten tid. Eleven för också välutvecklade resonemang om likheter och skillnader i människors levnadsvillkor under olika tidsperioder.',
          'Eleven ställer frågor till historiska källor, beskriver vad som kan vara en historisk källa och ger några välgrundade exempel på vad källorna kan berätta om det förflutna.',
          'Eleven ger exempel på hur och i vilket syfte historia kan brukas i olika sammanhang.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp. Till detta hör att eleven visar kunskaper om särskilt centrala historiska skeenden, däribland Förintelsen. Eleven för enkla resonemang om orsaker till och konsekvenser av samhällsförändringar och av människors levnadsvillkor och handlingar i förfluten tid. Eleven för enkla resonemang om kontinuitet och förändring utifrån några långa historiska linjer.',
          'Eleven ställer frågor till historiska källor och för enkla resonemang om vad källorna kan berätta om det förflutna samt om källornas relevans och trovärdighet.',
          'Eleven för enkla resonemang om hur historia kan brukas i olika sammanhang och för olika syften.',
        ],
        C: [
          'Eleven visar goda kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp. Till detta hör att eleven visar kunskaper om särskilt centrala historiska skeenden, däribland Förintelsen. Eleven för utvecklade resonemang om orsaker till och konsekvenser av samhällsförändringar och av människors levnadsvillkor och handlingar i förfluten tid. Eleven för också utvecklade resonemang om kontinuitet och förändring utifrån några långa historiska linjer.',
          'Eleven ställer frågor till historiska källor och för utvecklade resonemang om vad källorna kan berätta om det förflutna samt om källornas relevans och trovärdighet.',
          'Eleven för utvecklade resonemang om hur historia kan brukas i olika sammanhang och för olika syften.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om händelser, aktörer och förändringsprocesser under olika tidsperioder samt om historiska begrepp. Till detta hör att eleven visar kunskaper om särskilt centrala historiska skeenden, däribland Förintelsen. Eleven för välutvecklade resonemang om orsaker till och konsekvenser av samhällsförändringar och av människors levnadsvillkor och handlingar i förfluten tid. Eleven för också välutvecklade resonemang om kontinuitet och förändring utifrån några långa historiska linjer.',
          'Eleven ställer frågor till historiska källor och för välutvecklade resonemang om vad källorna kan berätta om det förflutna samt om källornas relevans och trovärdighet.',
          'Eleven för välutvecklade resonemang om hur historia kan brukas i olika sammanhang och för olika syften.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};
