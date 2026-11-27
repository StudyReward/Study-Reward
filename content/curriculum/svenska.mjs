// Officiellt underlag för svenska enligt Skolverkets kursplan GRGRSVE01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 15, gäller från 1 juli 2022, senast ändrad 24 augusti 2024).
// Texten i centralt innehåll är ordagrann; kursiv kursivering har tagits bort.
// `evidence` är de ord och uttryck som en lektion måste innehålla för att
// punkten ska räknas som behandlad. Granskningen görs av
// scripts/curriculum-audit.mjs och jämför mot lektionernas faktiska text.
//
// `progression` är en sammanfattning skriven för appen, inte ett citat. Den
// bygger på kursplanens uppbyggnad mellan årskursbanden.

export const svenskaCurriculum = {
  subject: 'svenska',
  name: 'Svenska',
  code: 'GRGRSVE01',
  version: 15,
  validFrom: '2022-07-01',
  lastModified: '2024-08-24',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i svenska',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRSVE01',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet svenska ska syfta till att eleverna utvecklar kunskaper i och om svenska språket. Genom undervisningen ska eleverna ges förutsättningar att utveckla sitt tal- och skriftspråk så att de får tilltro till sin språkförmåga och kan uttrycka sig i olika sammanhang och för skilda syften. Därigenom ska eleverna ges möjlighet att utveckla språket för att tänka, kommunicera och lära.',
      'Undervisningen ska stimulera elevernas intresse för att läsa och skriva. Genom undervisningen ska eleverna ges möjlighet att utveckla kunskaper om hur man formulerar egna åsikter och tankar i olika slags texter och genom skilda medier. Undervisningen ska även syfta till att eleverna utvecklar förmågan att skapa och bearbeta texter, enskilt och tillsammans med andra. Eleverna ska ges möjlighet att kommunicera i digitala miljöer med interaktiva och föränderliga texter. Eleverna ska även stimuleras till att uttrycka sig genom olika estetiska uttrycksformer.',
      'Vidare ska undervisningen bidra till att eleverna utvecklar kunskaper om hur man söker och kritiskt värderar information från olika källor.',
      'I undervisningen ska eleverna möta samt få utveckla kunskaper om skönlitteratur från olika tider och skilda delar av världen. Eleverna ska ges möjlighet att läsa, analysera och resonera om skönlitterära verk i olika genrer. Undervisningen ska också bidra till att eleverna utvecklar kunskaper om olika former av sakprosa. I mötet med olika typer av texter, scenkonst och annat estetiskt berättande ska eleverna ges förutsättningar att utveckla sitt språk, den egna identiteten och sin förståelse för omvärlden.',
      'Genom undervisningen ska eleverna ges möjlighet att utveckla kunskaper om svenska språket, dess normer, uppbyggnad, historia och utveckling samt om hur språkbruk varierar beroende på sociala sammanhang och medier. På så sätt ska undervisningen bidra till att stärka elevernas medvetenhet om och tilltro till den egna språkliga och kommunikativa förmågan. Undervisningen ska också bidra till att eleverna får förståelse för att sättet man kommunicerar på kan få konsekvenser för en själv och för andra människor. Därigenom ska eleverna ges förutsättningar att ta ansvar för det egna språkbruket i olika sammanhang och medier.',
      'Undervisningen ska även bidra till att eleverna får möta och bekanta sig med såväl de nordiska grannspråken som de nationella minoritetsspråken.',
    ],
    abilities: [
      'formulera sig och kommunicera i tal och skrift, urskilja språkliga strukturer och följa språkliga normer',
      'anpassa språket efter olika syften, mottagare och sammanhang',
      'läsa och analysera skönlitteratur och andra texter för olika syften',
      'söka information från olika källor och värdera dessa',
      'kunskaper om språk och språkbruk i Sverige och Norden',
    ],
    progression: [
      'Årskurs 1–3: eleven knyter ljud till bokstäver, läser bekanta texter med flyt, skriver enkla texter med läslig handstil och samtalar om vardagliga händelser. Språkliga normer som stor bokstav, punkt och frågetecken tränas i elevnära texter.',
      'Årskurs 4–6: eleven sammanfattar och resonerar om texter, skriver olika texttyper med anpassning till syfte och mottagare, bygger meningar med huvudsatser och bisatser och söker information i flera källor med ett källkritiskt förhållningssätt.',
      'Årskurs 7–9: eleven analyserar texter utifrån avsändare, tid och sammanhang, skriver utredande och argumenterande text med disposition och källhänvisningar, samtalar och leder samtal samt resonerar om språklig variation, språkhistoria och språkets roll för inflytande.',
    ],
  },

  centralContent: [
    {
      band: '1-3',
      label: 'Årskurs 1–3',
      grades: [1, 2, 3],
      sections: [
        {
          heading: 'Läsa och skriva',
          points: [
            {
              text: 'Gemensam och enskild läsning. Sambandet mellan ljud och bokstav. Strategier för att avkoda, förstå och tolka ord, begrepp och texter.',
              evidence: ['ljud', 'bokstav', 'avkoda'],
            },
            {
              text: 'Att återge delar av innehållet i olika texter samt resonera om budskap i texterna och jämföra med egna erfarenheter.',
              evidence: ['återge', 'budskap'],
            },
            {
              text: 'Gemensamt och enskilt skrivande. Strategier för att skriva ord, meningar och olika typer av texter med anpassning till deras uppbyggnad och språkliga drag. Skapande av texter där ord och bild samspelar, såväl med som utan digitala verktyg.',
              evidence: ['skrivande', 'mening'],
            },
            {
              text: 'Grundläggande textbearbetning.',
              evidence: ['bearbeta'],
            },
            {
              text: 'Handstil och att skriva med digitala verktyg.',
              evidence: ['handstil'],
            },
            {
              text: 'Språkliga strukturer och normer. Grundläggande skrivregler, med gemener och versaler, de vanligaste skiljetecknen samt stavning av vanligt förekommande ord i elevnära texter.',
              evidence: ['skrivregler', 'skiljetecken', 'stavning'],
            },
            {
              text: 'Alfabetet och alfabetisk ordning.',
              evidence: ['alfabetet'],
            },
          ],
        },
        {
          heading: 'Tala, lyssna och samtala',
          points: [
            {
              text: 'Strukturerade samtal. Att berätta om vardagliga händelser samt att uttrycka känslor, kunskaper och åsikter. Att lyssna, ställa frågor och ge kommentarer.',
              evidence: ['samtal', 'berätta'],
            },
            {
              text: 'Att lyssna aktivt och återberätta viktiga delar av ett innehåll.',
              evidence: ['lyssna aktivt', 'återberätta'],
            },
            {
              text: 'Att ge och ta emot muntliga instruktioner.',
              evidence: ['muntliga instruktioner'],
            },
            {
              text: 'Muntliga presentationer och muntligt berättande. Föremål, bilder, digitala medier och verktyg samt andra hjälpmedel som kan stödja presentationer.',
              evidence: ['muntlig presentation'],
            },
          ],
        },
        {
          heading: 'Texter',
          points: [
            {
              text: 'Skönlitteratur för barn från olika tider och skilda delar av världen. Sånger, muntligt berättande, bilderböcker, kapitelböcker, lyrik, dramatik, sagor och myter. Texter som belyser människors upplevelser och erfarenheter.',
              evidence: ['skönlitteratur', 'sagor'],
            },
            {
              text: 'Berättande texters budskap, uppbyggnad och innehåll. Hur en berättande text kan organiseras med inledning, händelseförlopp och avslutning samt personbeskrivningar.',
              evidence: ['berättande text', 'inledning', 'avslutning'],
            },
            {
              text: 'Några skönlitterärt betydelsefulla barnboksförfattare och illustratörer.',
              evidence: ['författare'],
            },
            {
              text: 'Sakprosatexter för barn. Beskrivande, förklarande och instruerande texter och hur deras innehåll kan organiseras.',
              evidence: ['sakprosa', 'instruerande'],
            },
            {
              text: 'Texter som kombinerar ord och bild samt texter i digitala miljöer för barn.',
              evidence: ['ord och bild'],
            },
          ],
        },
        {
          heading: 'Språkbruk',
          points: [
            {
              text: 'Språkliga strategier för att minnas och lära, till exempel grafiska modeller.',
              evidence: ['strategier för att minnas'],
            },
            {
              text: 'Ord och begrepp för att på ett varierat sätt uttrycka känslor, kunskaper och åsikter.',
              evidence: ['ord och begrepp'],
            },
            {
              text: 'Hur ord och yttranden uppfattas av omgivningen beroende på kroppsspråk, tonfall och ords nyanser. Språkbruk samt möjligheter och risker vid egen kommunikation i digitala medier.',
              evidence: ['kroppsspråk', 'tonfall'],
            },
            {
              text: 'Skillnader mellan tal- och skriftspråk.',
              evidence: ['tal- och skriftspråk'],
            },
          ],
        },
        {
          heading: 'Informationssökning och källkritik',
          points: [
            {
              text: 'Informationssökning i böcker, tidskrifter och på webbplatser för barn samt i söktjänster på internet.',
              evidence: ['informationssökning'],
            },
            {
              text: 'Hur texters avsändare påverkar innehållet.',
              evidence: ['avsändare'],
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
          heading: 'Läsa och skriva',
          points: [
            {
              text: 'Gemensam och enskild läsning. Strategier för att förstå och tolka ord, begrepp och texter från olika medier. Att urskilja texters budskap, både det direkt uttalade och sådant som är indirekt uttryckt.',
              evidence: ['läsa', 'budskap'],
            },
            {
              text: 'Sammanfattning av texter.',
              evidence: ['sammanfatta'],
            },
            {
              text: 'Resonemang om texter med koppling till sammanhang inom och utanför texten samt till den egna läsupplevelsen.',
              evidence: ['resonemang', 'läsupplevelse'],
            },
            {
              text: 'Gemensamt och enskilt skrivande. Strategier för att skriva olika typer av texter med anpassning till deras uppbyggnad och språkliga drag. Skapande av texter där ord, bild och ljud samspelar, såväl med som utan digitala verktyg.',
              evidence: ['skriva', 'texttyp'],
            },
            {
              text: 'Bearbetning av egna och gemensamma texter till innehåll och form. Att ge och ta emot respons på texter.',
              evidence: ['respons', 'bearbeta'],
            },
            {
              text: 'Handstil och att skriva med digitala verktyg.',
              evidence: ['handstil'],
            },
            {
              text: 'Språkliga strukturer och normer. Meningsbyggnad, med huvudsatser, bisatser och skiljetecken samt textbindning med hjälp av sambandsord. Stavning, ords böjningsformer och ordklasser.',
              evidence: ['huvudsats', 'bisats', 'ordklass'],
            },
            {
              text: 'Ordböcker och digitala verktyg för stavning och ordförståelse.',
              evidence: ['ordbok'],
            },
          ],
        },
        {
          heading: 'Tala, lyssna och samtala',
          points: [
            {
              text: 'Olika former av samtal. Att lyssna aktivt, ställa frågor, uttrycka tankar och känslor samt resonera och argumentera i olika samtalssituationer och i samband med demokratiska beslutsprocesser.',
              evidence: ['argumentera', 'samtal'],
            },
            {
              text: 'Muntliga presentationer och muntligt berättande för olika mottagare. Disposition med inledning, innehåll och avslutning. Stödord, bilder, digitala medier och verktyg samt andra hjälpmedel för att planera och genomföra en muntlig presentation. Hur gester och kroppsspråk kan påverka en presentation.',
              evidence: ['muntlig presentation', 'stödord'],
            },
          ],
        },
        {
          heading: 'Texter',
          points: [
            {
              text: 'Skönlitteratur för barn och unga från olika tider, från Sverige, Norden och övriga världen. Lyrik, dramatik, sagor och myter. Texter som belyser människors villkor och identitets- och livsfrågor.',
              evidence: ['skönlitteratur', 'lyrik'],
            },
            {
              text: 'Berättande texters budskap, språkliga drag och uppbyggnad. Tillbakablickar, miljö- och personbeskrivningar samt dialoger.',
              evidence: ['dialog', 'miljöbeskrivning'],
            },
            {
              text: 'Några skönlitterärt betydelsefulla barn- och ungdomsboksförfattare och deras verk.',
              evidence: ['författare'],
            },
            {
              text: 'Sakprosatexter för barn och unga. Beskrivande, förklarande, instruerande och argumenterande texter. Texternas innehåll, uppbyggnad och typiska språkliga drag.',
              evidence: ['sakprosa', 'argumenterande'],
            },
            {
              text: 'Texter som kombinerar ord, bild och ljud samt texter i digitala miljöer. Texternas innehåll, uppbyggnad och typiska språkliga drag.',
              evidence: ['ord, bild och ljud'],
            },
          ],
        },
        {
          heading: 'Språkbruk',
          points: [
            {
              text: 'Språkliga strategier för att minnas och lära, till exempel grafiska modeller och stödord.',
              evidence: ['grafiska modeller'],
            },
            {
              text: 'Ord och begrepp för att på ett varierat sätt uttrycka känslor, kunskaper och åsikter. Ords och begrepps nyanser och värdeladdning.',
              evidence: ['värdeladdning'],
            },
            {
              text: 'Formellt och informellt språk. Skillnader i språkanvändning beroende på mottagare, syfte och sammanhang. Ansvarsfullt agerande vid kommunikation i digitala och andra medier.',
              evidence: ['formellt', 'mottagare'],
            },
            {
              text: 'Språkbruk i Sverige och Norden. Några svenska dialekter. De nordiska grannspråken. De nationella minoritetsspråken i Sverige.',
              evidence: ['dialekt', 'grannspråk', 'minoritetsspråk'],
            },
          ],
        },
        {
          heading: 'Informationssökning och källkritik',
          points: [
            {
              text: 'Informationssökning i några olika medier och källor, till exempel i uppslagsböcker, genom intervjuer och i söktjänster på internet.',
              evidence: ['informationssökning', 'intervju'],
            },
            {
              text: 'Hur man jämför källor och prövar deras tillförlitlighet med ett källkritiskt förhållningssätt.',
              evidence: ['källor', 'källkritisk'],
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
          heading: 'Läsa och skriva',
          points: [
            {
              text: 'Gemensam och enskild läsning. Strategier för att förstå, tolka och analysera texter från olika medier. Att urskilja texters budskap, tema och motiv samt deras syfte, avsändare och sammanhang. Att urskilja innehåll som kan vara direkt uttalat eller indirekt uttryckt i texten.',
              evidence: ['tema', 'motiv', 'avsändare'],
            },
            {
              text: 'Sammanfattning av texter.',
              evidence: ['sammanfatta'],
            },
            {
              text: 'Analys av texter med koppling till upphovsperson, tid och andra texter samt utifrån egna erfarenheter, olika livsfrågor och omvärldsfrågor.',
              evidence: ['analys', 'livsfrågor'],
            },
            {
              text: 'Gemensamt och enskilt skrivande. Strategier för att skriva olika typer av texter med anpassning till deras uppbyggnad och språkliga drag. Skapande av texter där ord, bild och ljud samspelar.',
              evidence: ['skriva', 'texttyp'],
            },
            {
              text: 'Disposition och redigering av texter med hjälp av digitala verktyg. Bearbetning av egna och gemensamma texter till innehåll och form. Att ge och ta emot respons på texter.',
              evidence: ['disposition', 'redigering', 'respons'],
            },
            {
              text: 'Språkliga strukturer och normer. Stavning, meningsbyggnad, styckeindelning och olika typer av textbindning. Ordklasser och satsdelar.',
              evidence: ['styckeindelning', 'satsdel'],
            },
            {
              text: 'Språkliga handböcker och digitala verktyg för ordförståelse, språkriktighet och variation.',
              evidence: ['språkriktighet'],
            },
          ],
        },
        {
          heading: 'Tala, lyssna och samtala',
          points: [
            {
              text: 'Olika former av samtal. Att delta aktivt, uttrycka känslor, tankar och kunskaper, lyssna, ställa frågor och föra resonemang, samt formulera och bemöta argument.',
              evidence: ['argument', 'samtal'],
            },
            {
              text: 'Att leda ett samtal och sammanfatta huvuddragen i vad som sagts.',
              evidence: ['leda ett samtal'],
            },
            {
              text: 'Muntliga presentationer och muntligt berättande för olika mottagare. Anpassning av språk, innehåll och disposition till syfte, mottagare och sammanhang. Talmanus och olika verktyg för att planera och genomföra muntliga presentationer, såväl med som utan digital teknik.',
              evidence: ['talmanus', 'muntlig presentation'],
            },
          ],
        },
        {
          heading: 'Texter',
          points: [
            {
              text: 'Skönlitteratur för ungdomar och vuxna från olika tider, från Sverige, Norden och övriga världen. Epik, lyrik och dramatik. Texter som belyser människors villkor och identitets- och livsfrågor.',
              evidence: ['epik', 'lyrik', 'dramatik'],
            },
            {
              text: 'Språkliga drag, uppbyggnad och berättarperspektiv i berättande och poetiska texter. Bildspråk, gestaltningar, parallellhandling, tillbakablickar, miljö- och personbeskrivningar samt dialoger.',
              evidence: ['berättarperspektiv', 'bildspråk'],
            },
            {
              text: 'Några skönlitterära genrer och hur de stilistiskt och innehållsligt skiljer sig ifrån varandra.',
              evidence: ['genre'],
            },
            {
              text: 'Några skönlitterärt betydelsefulla författare och deras verk samt de historiska och kulturella sammanhang som verken har tillkommit i.',
              evidence: ['författare', 'verk'],
            },
            {
              text: 'Sakprosatexter för ungdomar och vuxna. Beskrivande, förklarande, utredande, instruerande och argumenterande texter. Texternas syfte, innehåll, uppbyggnad och språkliga drag. Kombinationer av olika texttyper.',
              evidence: ['utredande', 'sakprosa'],
            },
            {
              text: 'Texter i digitala miljöer samt andra texter som kombinerar ord, bild och ljud. Språkliga och dramaturgiska komponenter samt hur uttrycken kan samspela med varandra, till exempel i filmiskt berättande, teaterföreställningar och webbtexter.',
              evidence: ['dramaturgisk', 'webbtext'],
            },
          ],
        },
        {
          heading: 'Språkbruk',
          points: [
            {
              text: 'Språkliga strategier för att minnas och lära genom att identifiera nyckelord och föra anteckningar.',
              evidence: ['nyckelord', 'anteckningar'],
            },
            {
              text: 'Ord och begrepp för att på ett varierat sätt uttrycka känslor, kunskaper och åsikter. Ords och begrepps nyanser och värdeladdning.',
              evidence: ['värdeladdning'],
            },
            {
              text: 'Skillnader i språkanvändning beroende på syfte, mottagare och sammanhang. Språkets betydelse för att utöva inflytande.',
              evidence: ['inflytande'],
            },
            {
              text: 'Språkbruk, yttrandefrihet och integritet i digitala och andra medier och i olika sammanhang.',
              evidence: ['yttrandefrihet', 'integritet'],
            },
            {
              text: 'Språkbruk i Sverige och Norden. Några svenska dialekter och sociolekter. Framträdande skillnader och likheter mellan de nordiska språken. De nationella minoritetsspråken i Sverige och deras ställning i samhället.',
              evidence: ['sociolekt', 'minoritetsspråk'],
            },
            {
              text: 'Språkbruk och språkförändring genom tiderna, till exempel vilka språk som påverkat svenskan historiskt och i nutid.',
              evidence: ['språkförändring', 'språkhistoria'],
            },
          ],
        },
        {
          heading: 'Informationssökning och källkritik',
          points: [
            {
              text: 'Informationssökning på bibliotek och på internet, i böcker och massmedier samt genom intervjuer.',
              evidence: ['informationssökning', 'källor'],
            },
            {
              text: 'Hur man refererar, citerar och gör källhänvisningar, även referenser till digitala medier.',
              evidence: ['referera', 'citera', 'källhänvisning'],
            },
            {
              text: 'Hur man sovrar i en stor informationsmängd och prövar källors tillförlitlighet med ett källkritiskt förhållningssätt.',
              evidence: ['källkritisk', 'tillförlitlighet'],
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
        'Eleven samtalar om elevnära frågor och ämnen och ställer frågor, ger kommentarer och framför egna åsikter. När eleven berättar om vardagliga händelser beskriver eleven dem så att innehållet tydligt framgår. Dessutom ger och tar eleven enkla muntliga instruktioner.',
        'Eleven skriver enkla texter med läslig handstil och med digitala verktyg. I texterna använder eleven stor bokstav, punkt och frågetecken samt kan stava ord som eleven själv ofta använder och som är vanligt förekommande i elevnära texter. De berättande texter eleven skriver har tydlig inledning, handling och avslutning.',
        'Eleven läser bekanta och elevnära texter med flyt genom att använda lässtrategier på ett i huvudsak fungerande sätt. Eleven kommenterar och återger delar av innehållet och visar grundläggande läsförståelse. Eleven för också enkla resonemang om tydligt framträdande budskap i texterna.',
        'Eleven söker information ur någon anvisad källa och återger grundläggande delar av informationen i enkla faktatexter. Texterna innehåller egna formuleringar och grundläggande ämnesspecifika ord och begrepp som används så att innehållet klart framgår.',
      ],
      note: 'Betyg sätts första gången i årskurs 6. Kriterierna beskriver vad eleven minst ska kunna i slutet av årskurs 3.',
    },
    grade6: {
      heading: 'Betygskriterier i slutet av årskurs 6',
      levels: {
        E: [
          'Eleven samtalar om bekanta ämnen på ett sätt som till viss del upprätthåller samtalen. Dessutom förbereder och genomför eleven muntliga framställningar med i huvudsak fungerande inledning, innehåll och avslutning och viss anpassning till syfte och mottagare.',
          'Eleven skriver olika slags texter med begripligt innehåll, i huvudsak fungerande struktur och viss språklig variation. Eleven följer grundläggande regler för språkriktighet med viss säkerhet.',
          'Eleven läser skönlitteratur och sakprosatexter för barn och ungdomar med flyt och visar grundläggande läsförståelse. Dessutom sammanfattar eleven olika texter med viss säkerhet. Eleven för också enkla resonemang om tydligt framträdande budskap i olika texter.',
          'Eleven söker och väljer med viss säkerhet information från ett avgränsat urval av källor och presenterar informationen med egna formuleringar och ämnesspecifika ord och begrepp. Eleven för enkla resonemang om informationens användbarhet.',
          'Eleven för utifrån givna exempel enkla resonemang om några aspekter av språk och språkbruk i Sverige och Norden.',
        ],
        C: [
          'Eleven samtalar om bekanta ämnen på ett sätt som upprätthåller samtalen relativt väl. Dessutom förbereder och genomför eleven muntliga framställningar med fungerande inledning, innehåll och avslutning och relativt god anpassning till syfte och mottagare.',
          'Eleven skriver olika slags texter med relativt tydligt innehåll, fungerande struktur och relativt god språklig variation. Eleven följer grundläggande regler för språkriktighet med relativt god säkerhet.',
          'Eleven läser skönlitteratur och sakprosatexter för barn och ungdomar med gott flyt och visar god läsförståelse. Dessutom sammanfattar eleven olika texter med relativt god säkerhet. Eleven för också utvecklade resonemang om tydligt framträdande budskap i olika texter.',
          'Eleven söker och väljer med relativt god säkerhet information från ett avgränsat urval av källor och presenterar informationen med egna formuleringar och ämnesspecifika ord och begrepp. Eleven för utvecklade resonemang om informationens användbarhet.',
          'Eleven för utifrån givna exempel enkla resonemang om några aspekter av språk och språkbruk i Sverige och Norden.',
        ],
        A: [
          'Eleven samtalar om bekanta ämnen på ett sätt som upprätthåller samtalen väl. Dessutom förbereder och genomför eleven muntliga framställningar med väl fungerande inledning, innehåll och avslutning och god anpassning till syfte och mottagare.',
          'Eleven skriver olika slags texter med tydligt innehåll, väl fungerande struktur och god språklig variation. Eleven följer grundläggande regler för språkriktighet med god säkerhet.',
          'Eleven läser skönlitteratur och sakprosatexter för barn och ungdomar med mycket gott flyt och visar mycket god läsförståelse. Dessutom sammanfattar eleven olika texter med god säkerhet. Eleven för också välutvecklade resonemang om tydligt framträdande budskap i olika texter.',
          'Eleven söker och väljer med god säkerhet information från ett avgränsat urval av källor och presenterar informationen med egna formuleringar och ämnesspecifika ord och begrepp. Eleven för välutvecklade resonemang om informationens användbarhet.',
          'Eleven för utifrån givna exempel enkla resonemang om några aspekter av språk och språkbruk i Sverige och Norden.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven samtalar om och diskuterar varierande ämnen på ett sätt som till viss del utvecklar samtalen och diskussionerna. Eleven framför åsikter med till viss del underbyggda argument. Dessutom förbereder och genomför eleven muntliga framställningar med i huvudsak fungerande struktur och innehåll och viss anpassning till syfte, mottagare och sammanhang.',
          'Eleven skriver olika slags texter med viss språklig variation, i huvudsak fungerande struktur och innehåll samt viss anpassning till texttyp, syfte, mottagare och sammanhang. Eleven följer språkliga normer på ett i huvudsak fungerande sätt.',
          'Eleven läser skönlitteratur och sakprosatexter med flyt och visar grundläggande läsförståelse. Dessutom sammanfattar eleven olika texter med viss säkerhet. Eleven för enkla resonemang om innehållet i olika texter. Eleven visar också grundläggande kunskaper om skönlitteratur och de sammanhang som olika verk har tillkommit i.',
          'Eleven söker och väljer med viss säkerhet information från olika källor och presenterar informationen på ett i huvudsak fungerande sätt, med egna formuleringar, ämnesrelaterat språk samt citat och källhänvisningar. Eleven för till viss del underbyggda resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven för utifrån givna exempel enkla resonemang om några aspekter av språk och språkbruk i Sverige och Norden.',
        ],
        C: [
          'Eleven samtalar om och diskuterar varierande ämnen på ett sätt som utvecklar samtalen och diskussionerna relativt väl. Eleven framför åsikter med relativt väl underbyggda argument. Dessutom förbereder och genomför eleven muntliga framställningar med fungerande struktur och innehåll och relativt god anpassning till syfte, mottagare och sammanhang.',
          'Eleven skriver olika slags texter med relativt god språklig variation, fungerande struktur och innehåll samt relativt god anpassning till texttyp, syfte, mottagare och sammanhang. Eleven följer språkliga normer på ett fungerande sätt.',
          'Eleven läser skönlitteratur och sakprosatexter med gott flyt och visar god läsförståelse. Dessutom sammanfattar eleven olika texter med god säkerhet. Eleven för utvecklade resonemang om innehållet i olika texter. Eleven visar också goda kunskaper om skönlitteratur och de sammanhang som olika verk har tillkommit i.',
          'Eleven söker och väljer med relativt god säkerhet information från olika källor och presenterar informationen på ett fungerande sätt, med egna formuleringar, ämnesrelaterat språk samt citat och källhänvisningar. Eleven för relativt väl underbyggda resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven för utifrån givna exempel utvecklade resonemang om några aspekter av språk och språkbruk i Sverige och Norden.',
        ],
        A: [
          'Eleven samtalar om och diskuterar varierande ämnen på ett sätt som utvecklar samtalen och diskussionerna väl. Eleven framför åsikter med väl underbyggda argument. Dessutom förbereder och genomför eleven muntliga framställningar med väl fungerande struktur och innehåll och god anpassning till syfte, mottagare och sammanhang.',
          'Eleven skriver olika slags texter med god språklig variation, väl fungerande struktur och innehåll samt god anpassning till texttyp, syfte, mottagare och sammanhang. Eleven följer språkliga normer på ett väl fungerande sätt.',
          'Eleven läser skönlitteratur och sakprosatexter med mycket gott flyt och visar mycket god läsförståelse. Dessutom sammanfattar eleven olika texter med mycket god säkerhet. Eleven för välutvecklade resonemang om innehållet i olika texter. Eleven visar också mycket goda kunskaper om skönlitteratur och de sammanhang som olika verk har tillkommit i.',
          'Eleven söker och väljer med god säkerhet information från olika källor och presenterar informationen på ett väl fungerande sätt, med egna formuleringar, ämnesrelaterat språk samt citat och källhänvisningar. Eleven för väl underbyggda resonemang om informationens och källornas trovärdighet och relevans.',
          'Eleven för utifrån givna exempel välutvecklade resonemang om några aspekter av språk och språkbruk i Sverige och Norden.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};

export function curriculumForSubject(subjectId) {
  return subjectId === 'svenska' ? svenskaCurriculum : null;
}
