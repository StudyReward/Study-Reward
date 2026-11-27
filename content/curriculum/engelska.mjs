// Officiellt underlag för engelska enligt Skolverkets kursplan GRGRENG01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Engelska har fyra förmågor och inga kriterier för årskurs 3 – betyg sätts
// första gången i årskurs 6. Det står därför uttryckligen i modulen.
// `evidence` är de ord och uttryck som en lektion måste innehålla för att
// punkten ska räknas som behandlad. Granskningen görs av
// scripts/curriculum-audit.mjs mot lektionernas faktiska text.

export const engelskaCurriculum = {
  subject: 'engelska',
  name: 'Engelska',
  code: 'GRGRENG01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i engelska',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRENG01',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet engelska ska syfta till att eleverna utvecklar kunskaper i engelska språket och kunskaper om områden och sammanhang där engelska används. Undervisningen ska ge eleverna förutsättningar att utveckla sin flerspråkighet samt tilltro till sin förmåga att använda språket i olika situationer och för skilda syften.',
      'Genom undervisningen ska eleverna ges möjlighet att utveckla en allsidig kommunikativ förmåga. Denna förmåga innebär att förstå talat och skrivet språk, att kunna formulera sig och samspela med andra i tal och skrift och att kunna anpassa sitt språk till olika situationer, syften och mottagare. I den kommunikativa förmågan ingår även språklig säkerhet och att kunna använda olika strategier för att underlätta kommunikationen när språkkunskaperna inte räcker till.',
      'I mötet med talat språk och texter ska eleverna ges möjlighet att utveckla förmågan att sätta innehållet i relation till egna erfarenheter, livsvillkor och intressen. Undervisningen ska även ge eleverna möjligheter att utveckla förståelse av olika livsvillkor samt kulturella och sociala förhållanden i områden och i sammanhang där engelska används.',
      'Undervisningen ska bidra till att eleverna utvecklar kunskaper i att söka, värdera, välja och tillägna sig innehållet i talat språk och texter från olika källor. De ska också ges förutsättningar att kunna använda olika hjälpmedel för lärande, förståelse, skapande och kommunikation. Undervisningen ska stimulera elevernas intresse för språk och kulturer och förmedla nyttan av språkkunskaper.',
    ],
    abilities: [
      'förståelse av engelska i tal och skrift',
      'förmåga att formulera sig och kommunicera på engelska i tal och skrift',
      'förmåga att anpassa språket efter olika syften, mottagare och sammanhang',
      'förståelse av kulturella och sociala förhållanden i olika sammanhang och områden där engelska används',
    ],
    progression: [
      'Årskurs 1–3: eleven möter engelska genom sånger, ramsor, sagor och enkla samtal, lär sig ord och fraser i närmiljön och vågar använda engelska i presentationer och dialoger.',
      'Årskurs 4–6: eleven lyssnar och läser enkla texter av olika slag, samtalar och skriver för kontakt och kommunikation, använder strategier för att förstå och göra sig förstådd samt bearbetar sina framställningar efter syfte och mottagare.',
      'Årskurs 7–9: eleven tolkar talat språk och texter i måttligt tempo, diskuterar kulturella och sociala förhållanden, använder språkliga strategier i interaktion och bearbetar framställningar för att variera, precisera och anpassa kommunikationen.',
    ],
  },

  centralContent: [
    {
      band: '1-3',
      label: 'Årskurs 1–3',
      grades: [1, 2, 3],
      sections: [
        {
          heading: 'Kommunikationens innehåll',
          points: [
            { text: 'Ämnesområden som är välbekanta för eleverna.', evidence: ['välbekanta'] },
            {
              text: 'Vardagliga situationer, intressen, personer och platser.',
              evidence: ['vardagliga situationer'],
            },
            {
              text: 'Vardagsliv och levnadssätt i olika sammanhang och områden där engelska används.',
              evidence: ['vardagsliv'],
            },
          ],
        },
        {
          heading: 'Lyssna och läsa – reception',
          points: [
            {
              text: 'Tydligt talad engelska och enkla texter som är instruerande, beskrivande och kontaktskapande, från olika medier, även i kombination med illustrationer.',
              evidence: ['instruerande', 'beskrivande'],
            },
            { text: 'Enkla dialoger och samtal.', evidence: ['dialog'] },
            { text: 'Filmer och dramatiserade berättelser för barn.', evidence: ['dramatiserade'] },
            { text: 'Sånger, ramsor, dikter och sagor.', evidence: ['ramsor', 'sagor'] },
            {
              text: 'Ord och fraser i närmiljön, till exempel på skyltar, i reklam och andra enkla texter.',
              evidence: ['ord och fraser', 'skyltar'],
            },
          ],
        },
        {
          heading: 'Tala, skriva och samtala – produktion och interaktion',
          points: [
            {
              text: 'Enkla presentationer, meddelanden, beskrivningar och dialoger i tal och skrift.',
              evidence: ['presentation', 'meddelande'],
            },
            { text: 'Enkla samtal.', evidence: ['samtal'] },
            { text: 'Sånger, ramsor och dramatiseringar.', evidence: ['dramatisering'] },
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
          heading: 'Kommunikationens innehåll',
          points: [
            { text: 'Ämnesområden som är välbekanta för eleverna.', evidence: ['välbekanta'] },
            {
              text: 'Vardagliga situationer, intressen, personer, platser, aktiviteter och händelser.',
              evidence: ['vardagliga situationer', 'intressen'],
            },
            { text: 'Åsikter, känslor och erfarenheter.', evidence: ['åsikter', 'erfarenheter'] },
            {
              text: 'Vardagsliv, levnadssätt och sociala relationer i olika sammanhang och områden där engelska används, även i jämförelse med egna erfarenheter och kunskaper. Engelskans utbredning i världen.',
              evidence: ['sociala relationer', 'utbredning'],
            },
          ],
        },
        {
          heading: 'Lyssna och läsa – reception',
          points: [
            {
              text: 'Tydligt talad engelska och enkla texter som är instruerande, beskrivande och kontaktskapande, från olika medier.',
              evidence: ['instruerande', 'kontaktskapande'],
            },
            { text: 'Dialoger, samtal och intervjuer.', evidence: ['intervju'] },
            {
              text: 'Berättelser och annan fiktion för barn och unga, även i talad eller dramatiserad form.',
              evidence: ['fiktion'],
            },
            { text: 'Sånger, dikter och sagor.', evidence: ['dikter', 'sagor'] },
            {
              text: 'Muntliga och skriftliga meddelanden samt information, till exempel reklam, tidtabeller och notiser.',
              evidence: ['tidtabell', 'notiser'],
            },
            {
              text: 'Strategier för att uppfatta betydelsebärande ord och sammanhang samt för att anpassa lyssnande och läsning till framställningens form och innehåll.',
              evidence: ['strategier', 'betydelsebärande'],
            },
            {
              text: 'Sökning av enkel information i ett avgränsat urval av muntliga och skriftliga källor av olika slag för användning i egen produktion och interaktion.',
              evidence: ['informationssökning', 'källor'],
            },
            {
              text: 'Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck, grammatiska strukturer samt stavning, i det språk eleverna möter.',
              evidence: ['uttal', 'grammatiska strukturer'],
            },
            {
              text: 'Hur olika formuleringar används för att inleda och avsluta olika typer av framställningar och samtal.',
              evidence: ['inleda', 'avsluta'],
            },
          ],
        },
        {
          heading: 'Tala, skriva och samtala – produktion och interaktion',
          points: [
            { text: 'Samtal och skrivande för kontakt och kommunikation.', evidence: ['samtal', 'skrivande'] },
            {
              text: 'Presentationer, instruktioner, meddelanden, berättelser och beskrivningar i sammanhängande tal och skrift.',
              evidence: ['presentationer', 'berättelser'],
            },
            {
              text: 'Strategier, däribland omformuleringar, frågor och stödjande fraser, för att bidra till och underlätta samtal och skriftlig interaktion, även digital.',
              evidence: ['omformulering', 'stödjande fraser'],
            },
            {
              text: 'Språkliga företeelser, däribland uttal, ord, artighetsfraser, tilltalsord och andra fasta språkliga uttryck, samt grammatiska strukturer och stavning i elevernas egen produktion och interaktion.',
              evidence: ['artighetsfraser', 'tilltalsord'],
            },
            {
              text: 'Bearbetning av egna muntliga och skriftliga framställningar för att förtydliga och anpassa kommunikationen efter syfte och mottagare.',
              evidence: ['bearbetning', 'anpassa'],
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
          heading: 'Kommunikationens innehåll',
          points: [
            { text: 'Aktuella och för eleven bekanta ämnesområden.', evidence: ['ämnesområden'] },
            {
              text: 'Vardagliga situationer, intressen, aktiviteter och händelseförlopp.',
              evidence: ['händelseförlopp'],
            },
            {
              text: 'Åsikter, känslor, erfarenheter och framtidsplaner samt relationer och etiska frågor.',
              evidence: ['framtidsplaner', 'etiska frågor'],
            },
            {
              text: 'Levnadsvillkor, traditioner, sociala relationer och kulturella företeelser i olika sammanhang och områden där engelska används, även i jämförelse med egna erfarenheter och kunskaper.',
              evidence: ['levnadsvillkor', 'traditioner'],
            },
          ],
        },
        {
          heading: 'Lyssna och läsa – reception',
          points: [
            {
              text: 'Talad engelska, även med inslag av regional och sociolektal variation, och texter, från olika medier.',
              evidence: ['sociolektal', 'regional'],
            },
            {
              text: 'Talad engelska och texter som är instruerande, informerande, beskrivande, berättande, diskuterande, argumenterande och kontaktskapande – varje slag för sig eller i olika kombinationer – till exempel samtal, intervjuer, nyheter, reportage och tidningsartiklar.',
              evidence: ['argumenterande', 'reportage'],
            },
            {
              text: 'Skönlitteratur och annan fiktion, även i talad och filmatiserad form.',
              evidence: ['skönlitteratur', 'filmatiserad'],
            },
            { text: 'Sånger och dikter.', evidence: ['dikter'] },
            {
              text: 'Strategier för att uppfatta detaljer och förstå sammanhang samt för att anpassa lyssnande och läsning till framställningens form, innehåll och syfte.',
              evidence: ['strategier', 'sammanhang'],
            },
            {
              text: 'Sökning och värdering av innehåll i muntliga och skriftliga källor av olika slag, utifrån olika syften.',
              evidence: ['värdering', 'källor'],
            },
            {
              text: 'Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter.',
              evidence: ['satsbyggnad', 'stilvärden'],
            },
            {
              text: 'Hur sammanbindande ord och andra uttryck används för att skapa struktur och språkligt sammanhängande helheter.',
              evidence: ['sammanbindande ord', 'struktur'],
            },
          ],
        },
        {
          heading: 'Tala, skriva och samtala – produktion och interaktion',
          points: [
            {
              text: 'Samtal, diskussion och skrivande där eleverna berättar, beskriver, instruerar och motiverar sina åsikter.',
              evidence: ['diskussion', 'motiverar'],
            },
            {
              text: 'Strategier för att bidra till och underlätta samtal och skriftlig interaktion, även digital, till exempel genom att ge bekräftelse, ställa följdfrågor, lyssna aktivt, formulera om, förklara, bidra med nya infallsvinklar och avsluta på ett artigt sätt.',
              evidence: ['följdfrågor', 'infallsvinklar'],
            },
            {
              text: 'Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck, grammatiska strukturer och satsbyggnad samt stavning i elevernas egen produktion och interaktion.',
              evidence: ['grammatiska strukturer', 'satsbyggnad'],
            },
            {
              text: 'Bearbetning av egna muntliga och skriftliga framställningar för att förtydliga, variera, precisera och anpassa kommunikationen efter syfte, mottagare och sammanhang.',
              evidence: ['bearbetning', 'precisera'],
            },
          ],
        },
      ],
    },
  ],

  criteria: {
    grade3: {
      heading: 'Inga kriterier i årskurs 3',
      paragraphs: [],
      note: 'Engelska har inga kriterier för godtagbara kunskaper i årskurs 3 i Lgr22. Betyg sätts första gången i slutet av årskurs 6.',
    },
    grade6: {
      heading: 'Betygskriterier i slutet av årskurs 6',
      levels: {
        E: [
          'Eleven lyssnar samt förstår och tolkar det mest väsentliga av innehållet i tydligt talat, enkelt språk i lugnt tempo om vardagliga och välbekanta ämnen. Eleven läser samt förstår och tolkar det mest väsentliga av innehållet i enkla texter om vardagliga och välbekanta ämnen. Eleven väljer enkel information från ett avgränsat urval av muntliga och skriftliga källor samt använder på ett delvis relevant sätt det valda materialet i sin egen produktion och interaktion.',
          'I muntliga framställningar av olika slag formulerar sig eleven enkelt och begripligt med fraser och meningar. I skriftliga framställningar av olika slag formulerar sig eleven enkelt och begripligt med fraser och meningar.',
          'I interaktion uttrycker sig eleven enkelt och begripligt med ord, fraser och meningar. Dessutom använder eleven strategier som i någon mån underlättar och förbättrar interaktionen.',
          'Eleven kommenterar på ett enkelt sätt, på engelska, förhållanden i olika sammanhang och områden där språket används.',
        ],
        C: [
          'Eleven lyssnar samt förstår och tolkar huvudsakligt innehåll och tydliga detaljer i tydligt talat, enkelt språk i lugnt tempo om vardagliga och välbekanta ämnen. Eleven läser samt förstår och tolkar huvudsakligt innehåll och tydliga detaljer i enkla texter om vardagliga och välbekanta ämnen. Eleven väljer enkel information från ett avgränsat urval av muntliga och skriftliga källor samt använder på ett relevant sätt det valda materialet i sin egen produktion och interaktion.',
          'I muntliga framställningar av olika slag formulerar sig eleven enkelt, relativt tydligt och till viss del sammanhängande. I skriftliga framställningar av olika slag formulerar sig eleven enkelt, relativt tydligt och till viss del sammanhängande.',
          'I interaktion uttrycker sig eleven enkelt och relativt tydligt med ord, fraser och meningar. Dessutom använder eleven strategier som i viss utsträckning underlättar och förbättrar interaktionen.',
          'Eleven kommenterar på ett enkelt sätt, på engelska, förhållanden i olika sammanhang och områden där språket används.',
        ],
        A: [
          'Eleven lyssnar samt förstår och tolkar helheten och väsentliga detaljer i tydligt talat, enkelt språk i lugnt tempo om vardagliga och välbekanta ämnen. Eleven läser samt förstår och tolkar helheten och väsentliga detaljer i enkla texter om vardagliga och välbekanta ämnen. Eleven väljer enkel information från ett avgränsat urval av muntliga och skriftliga källor samt använder på ett relevant och effektivt sätt det valda materialet i sin egen produktion och interaktion.',
          'I muntliga framställningar av olika slag formulerar sig eleven i någon mån varierat, relativt tydligt och relativt sammanhängande. I skriftliga framställningar av olika slag formulerar sig eleven i någon mån varierat, relativt tydligt och relativt sammanhängande.',
          'I interaktion uttrycker sig eleven relativt tydligt med ord, fraser och meningar samt i någon mån anpassat till syfte, mottagare och situation. Dessutom använder eleven strategier som underlättar och förbättrar interaktionen.',
          'Eleven kommenterar översiktligt, på engelska, förhållanden i olika sammanhang och områden där språket används.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven lyssnar samt förstår och tolkar huvudsakligt innehåll och tydliga detaljer i talat språk i måttligt tempo och i olika sammanhang. Eleven läser samt förstår och tolkar huvudsakligt innehåll och tydliga detaljer i lättillgängliga texter av olika slag. Eleven väljer och värderar innehåll i muntliga och skriftliga källor av olika slag samt använder på ett delvis relevant sätt det valda materialet i sin egen produktion och interaktion.',
          'I muntliga framställningar av olika slag formulerar sig eleven enkelt, begripligt och relativt sammanhängande. I skriftliga framställningar av olika slag formulerar sig eleven enkelt, begripligt och relativt sammanhängande.',
          'I interaktion i olika sammanhang uttrycker sig eleven enkelt och begripligt samt i någon mån anpassat till syfte, mottagare och situation. Dessutom använder eleven strategier som i viss utsträckning underlättar och förbättrar interaktionen.',
          'Eleven diskuterar översiktligt, på engelska, förhållanden i olika sammanhang och områden där språket används, även utifrån egna erfarenheter eller kunskaper.',
        ],
        C: [
          'Eleven lyssnar samt förstår och tolkar på ett välgrundat sätt huvudsakligt innehåll och väsentliga detaljer i talat språk i måttligt tempo och i olika sammanhang. Eleven läser samt förstår och tolkar på ett välgrundat sätt huvudsakligt innehåll och väsentliga detaljer i lättillgängliga texter av olika slag. Eleven väljer och värderar innehåll i muntliga och skriftliga källor av olika slag samt använder på ett relevant sätt det valda materialet i sin egen produktion och interaktion.',
          'I muntliga framställningar av olika slag formulerar sig eleven med viss variation, relativt tydligt och relativt sammanhängande. Eleven formulerar sig även med visst flyt och i någon mån anpassat till syfte, mottagare och situation. I skriftliga framställningar av olika slag formulerar sig eleven med viss variation, relativt tydligt och relativt sammanhängande. Eleven formulerar sig även med visst flyt och i någon mån anpassat till syfte, mottagare och situation.',
          'I interaktion i olika sammanhang uttrycker sig eleven relativt tydligt och med visst flyt samt i någon mån anpassat till syfte, mottagare och situation. Dessutom använder eleven strategier som underlättar och förbättrar interaktionen.',
          'Eleven diskuterar utvecklat, på engelska, förhållanden i olika sammanhang och områden där språket används, även utifrån egna erfarenheter eller kunskaper.',
        ],
        A: [
          'Eleven lyssnar samt förstår och tolkar på ett välgrundat och nyanserat sätt såväl helhet som detaljer i talat språk i måttligt tempo och i olika sammanhang. Eleven läser samt förstår och tolkar på ett välgrundat och nyanserat sätt såväl helhet som detaljer i lättillgängliga texter av olika slag. Eleven väljer och värderar innehåll i muntliga och skriftliga källor av olika slag samt använder på ett relevant och effektivt sätt det valda materialet i sin egen produktion och interaktion.',
          'I muntliga framställningar av olika slag formulerar sig eleven med viss variation, tydligt och sammanhängande. Eleven formulerar sig även med flyt och viss anpassning till syfte, mottagare och situation. I skriftliga framställningar av olika slag formulerar sig eleven med viss variation, tydligt och sammanhängande. Eleven formulerar sig även med flyt och viss anpassning till syfte, mottagare och situation.',
          'I interaktion i olika sammanhang uttrycker sig eleven tydligt och med flyt samt med viss anpassning till syfte, mottagare och situation. Dessutom använder eleven strategier som underlättar och förbättrar interaktionen och för den framåt på ett konstruktivt sätt.',
          'Eleven diskuterar välutvecklat, på engelska, förhållanden i olika sammanhang och områden där språket används, även utifrån egna erfarenheter eller kunskaper.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};

export function curriculumForSubject(subjectId) {
  return subjectId === 'engelska' ? engelskaCurriculum : null;
}
