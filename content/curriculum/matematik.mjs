// Officiellt underlag för matematik enligt Skolverkets kursplan GRGRMAT01.
// Syfte, centralt innehåll och kriterier är återgivna från Skolverkets öppna
// data (version 14, gäller från 1 juli 2022, senast ändrad 9 februari 2024).
// Texten i centralt innehåll är ordagrann; kursiv kursivering har tagits bort.
// `evidence` är de ord och uttryck som en lektion måste innehålla för att
// punkten ska räknas som behandlad. Granskningen görs av
// scripts/curriculum-audit.mjs och jämför mot lektionernas faktiska text.

export const matematikCurriculum = {
  subject: 'matematik',
  name: 'Matematik',
  code: 'GRGRMAT01',
  version: 14,
  validFrom: '2022-07-01',
  lastModified: '2024-02-09',
  source: 'Skolverket, Läroplan för grundskolan (Lgr22), kursplan i matematik',
  sourceUrl: 'https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRMAT01',

  purpose: {
    paragraphs: [
      'Undervisningen i ämnet matematik ska syfta till att eleverna utvecklar kunskaper om matematik och matematikens användning i vardagen och inom olika ämnesområden. Undervisningen ska bidra till att eleverna utvecklar intresse för matematik och tilltro till sin förmåga att använda matematik i olika sammanhang. Den ska också ge eleverna möjlighet att uppleva estetiska värden i möten med matematiska mönster, former och samband.',
      'Genom undervisningen ska eleverna ges förutsättningar att utveckla förtrogenhet med grundläggande matematiska begrepp och metoder och deras användbarhet. Vidare ska eleverna genom undervisningen ges möjligheter att utveckla kunskaper i att använda digitala verktyg och programmering för att kunna undersöka problemställningar och matematiska begrepp, göra beräkningar samt för att presentera och tolka data.',
      'Undervisningen ska bidra till att eleverna utvecklar kunskaper för att kunna formulera och lösa problem samt reflektera över och värdera valda strategier, modeller och resultat. Eleverna ska även ges förutsättningar att utveckla kunskaper för att kunna tolka vardagliga och matematiska situationer samt för att kunna beskriva och formulera dessa med hjälp av matematikens uttrycksformer.',
      'Undervisningen ska bidra till att eleverna utvecklar förmågan att argumentera logiskt och föra matematiska resonemang. Eleverna ska genom undervisningen också ges möjlighet att utveckla en förtrogenhet med matematikens uttrycksformer och hur dessa kan användas för att kommunicera om matematik i vardagliga och matematiska sammanhang.',
    ],
    abilities: [
      'använda och beskriva matematiska begrepp och samband mellan begrepp',
      'välja och använda lämpliga matematiska metoder för att göra beräkningar och lösa rutinuppgifter',
      'formulera och lösa problem med hjälp av matematik och värdera valda strategier',
      'föra och följa matematiska resonemang',
      'använda matematikens uttrycksformer för att samtala om och redogöra för frågeställningar, beräkningar och slutsatser',
    ],
    progression: [
      'Årskurs 1–3: eleven använder konkret material, bilder och symboler, beskriver tillvägagångssätt och ger enkla omdömen om rimlighet. Undervisningen utgår från elevnära situationer och naturliga tal.',
      'Årskurs 4–6: eleven väljer metoder, löser rutinuppgifter och enkla problem, för resonemang med enkla argument och redogör för sitt tillvägagångssätt med symboler. Nya talområden, procent, algebra och programmering tillkommer.',
      'Årskurs 7–9: eleven formulerar enkla modeller, värderar strategier och rimlighet, för resonemang med underbyggda argument och redogör på ett ändamålsenligt sätt. Potenser, funktioner, likformighet, kongruens och trigonometri tillkommer.',
    ],
  },

  centralContent: [
    {
      band: '1-3',
      label: 'Årskurs 1–3',
      grades: [1, 2, 3],
      sections: [
        {
          heading: 'Taluppfattning och tals användning',
          points: [
            {
              text: 'Naturliga tal och deras egenskaper samt hur talen delas upp och används för att ange antal och ordning.',
              evidence: ['naturliga tal', 'dela upp'],
            },
            {
              text: 'Positionssystemet och hur det används för att beskriva naturliga tal.',
              evidence: ['positionssystem'],
            },
            {
              text: 'Symboler för tal och symbolernas utveckling i några olika kulturer genom historien.',
              evidence: ['symboler för tal', 'talsymbol'],
            },
            {
              text: 'Tal i bråkform som del av helhet och del av antal samt hur delarna benämns och uttrycks som enkla bråk. Hur enkla bråk förhåller sig till naturliga tal.',
              evidence: ['bråkform', 'nämnare'],
            },
            {
              text: 'Hur naturliga tal och enkla tal i bråkform används i elevnära situationer.',
              evidence: ['elevnära', 'vardag'],
            },
            {
              text: 'De fyra räknesättens egenskaper och samband samt användning i olika situationer.',
              evidence: ['räknesätt', 'samband'],
            },
            {
              text: 'Metoder för beräkningar med naturliga tal, vid huvudräkning, överslagsräkning och skriftlig beräkning. Användning av digitala verktyg vid beräkningar.',
              evidence: ['huvudräkning', 'överslag'],
            },
            {
              text: 'Rimlighetsbedömning vid uppskattningar och beräkningar.',
              evidence: ['rimlig'],
            },
          ],
        },
        {
          heading: 'Algebra',
          points: [
            {
              text: 'Matematiska likheter och likhetstecknets betydelse.',
              evidence: ['likhetstecken'],
            },
            {
              text: 'Obekanta tal och hur de kan betecknas med en symbol.',
              evidence: ['obekant'],
            },
            {
              text: 'Enkla mönster i talföljder och enkla geometriska mönster samt hur de konstrueras, beskrivs och uttrycks.',
              evidence: ['mönster'],
            },
            {
              text: 'Entydiga stegvisa instruktioner och hur de konstrueras, beskrivs och följs som grund för programmering. Hur symboler används vid stegvisa instruktioner.',
              evidence: ['stegvisa instruktioner', 'programmering'],
            },
          ],
        },
        {
          heading: 'Geometri',
          points: [
            {
              text: 'Vanliga lägesord för att beskriva föremåls och objekts läge i rummet.',
              evidence: ['lägesord'],
            },
            {
              text: 'Grundläggande geometriska tvådimensionella objekt samt objekten klot, kon, cylinder och rätblock. Egenskaper hos dessa objekt och deras inbördes relationer. Konstruktion av geometriska objekt.',
              evidence: ['klot', 'cylinder'],
            },
            {
              text: 'Jämförelser och uppskattningar av storheter. Mätning av längd, massa, volym och tid med vanliga nutida och äldre måttenheter.',
              evidence: ['mäta', 'måttenhet'],
            },
            {
              text: 'Skala vid enkel förminskning och förstoring.',
              evidence: ['skala'],
            },
            {
              text: 'Symmetri i vardagen och hur symmetri kan konstrueras.',
              evidence: ['symmetri'],
            },
          ],
        },
        {
          heading: 'Sannolikhet och statistik',
          points: [
            {
              text: 'Slumpmässiga händelser i konkreta situationer.',
              evidence: ['slump'],
            },
            {
              text: 'Enkla tabeller och diagram och hur de används för att sortera data och beskriva resultat från undersökningar, såväl med som utan digitala verktyg.',
              evidence: ['tabell', 'diagram'],
            },
          ],
        },
        {
          heading: 'Samband och förändring',
          points: [
            {
              text: 'Proportionella samband, däribland dubbelt och hälften.',
              evidence: ['dubbelt', 'hälften'],
            },
          ],
        },
        {
          heading: 'Problemlösning',
          points: [
            {
              text: 'Strategier för att lösa matematiska problem i elevnära situationer.',
              evidence: ['strategi'],
            },
            {
              text: 'Formulering av matematiska frågeställningar utifrån vardagliga situationer.',
              evidence: ['frågeställning'],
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
          heading: 'Taluppfattning och tals användning',
          points: [
            {
              text: 'Rationella tal, däribland negativa tal, och deras egenskaper samt hur talen kan delas upp och användas.',
              evidence: ['rationella tal', 'negativa tal'],
            },
            {
              text: 'Positionssystemet och hur det används för att beskriva hela tal och tal i decimalform.',
              evidence: ['positionssystem', 'decimalform'],
            },
            {
              text: 'Olika talsystem och några talsystem som använts i olika kulturer genom historien.',
              evidence: ['talsystem'],
            },
            {
              text: 'Tal i procentform och deras samband med tal i bråk- och decimalform.',
              evidence: ['procent', 'bråk'],
            },
            {
              text: 'Hur tal i bråk- och decimalform kan användas i vardagliga situationer.',
              evidence: ['bråk', 'decimal'],
            },
            {
              text: 'De fyra räknesätten och regler för deras användning vid beräkningar med naturliga tal.',
              evidence: ['räknesätt', 'räkneregler'],
            },
            {
              text: 'Metoder för beräkningar med naturliga tal och enkla tal i bråk- och decimalform vid överslagsräkning, huvudräkning och skriftlig beräkning. Användning av digitala verktyg vid beräkningar.',
              evidence: ['överslag', 'huvudräkning'],
            },
            {
              text: 'Rimlighetsbedömning vid uppskattningar och beräkningar.',
              evidence: ['rimlig'],
            },
          ],
        },
        {
          heading: 'Algebra',
          points: [
            {
              text: 'Matematiska likheter och hur likhetstecknet används för att teckna enkla ekvationer.',
              evidence: ['likhetstecken', 'ekvation'],
            },
            {
              text: 'Variabler och deras användning i enkla algebraiska uttryck och ekvationer.',
              evidence: ['variabel', 'uttryck'],
            },
            {
              text: 'Metoder, däribland algebraiska, för att lösa enkla ekvationer.',
              evidence: ['ekvation', 'lösa'],
            },
            {
              text: 'Mönster i talföljder och geometriska mönster samt hur de konstrueras, beskrivs och uttrycks.',
              evidence: ['talföljd', 'mönster'],
            },
            {
              text: 'Programmering i visuella programmeringsmiljöer. Hur algoritmer skapas och används vid programmering.',
              evidence: ['programmering', 'algoritm'],
            },
          ],
        },
        {
          heading: 'Geometri',
          points: [
            {
              text: 'Grundläggande geometriska två- och tredimensionella objekt samt deras egenskaper och inbördes relationer. Konstruktion av geometriska objekt, såväl med som utan digitala verktyg.',
              evidence: ['geometriska', 'konstruktion'],
            },
            {
              text: 'Jämförelse, uppskattning och mätning av längd, area, massa, volym, tid och vinkel med standardiserade måttenheter samt enhetsbyten i samband med detta.',
              evidence: ['enhetsbyte', 'mätning'],
            },
            {
              text: 'Metoder för hur omkrets och area hos olika tvådimensionella geometriska figurer kan bestämmas och uppskattas.',
              evidence: ['omkrets', 'area'],
            },
            {
              text: 'Skala vid förminskning och förstoring samt användning av skala i elevnära situationer.',
              evidence: ['skala'],
            },
            {
              text: 'Symmetri i planet och hur symmetri kan konstrueras.',
              evidence: ['symmetri'],
            },
          ],
        },
        {
          heading: 'Sannolikhet och statistik',
          points: [
            {
              text: 'Slumpmässiga händelser, chans och risk med utgångspunkt i observationer, simuleringar och statistiskt material. Jämförelse av sannolikhet vid olika slumpmässiga försök.',
              evidence: ['sannolikhet', 'slump'],
            },
            {
              text: 'Enkel kombinatorik i konkreta situationer.',
              evidence: ['kombinatorik'],
            },
            {
              text: 'Tabeller och diagram för att beskriva resultat från undersökningar, såväl med som utan digitala verktyg. Tolkning av data i tabeller och diagram.',
              evidence: ['tabell', 'diagram'],
            },
            {
              text: 'Lägesmåtten medelvärde, typvärde och median samt hur de används i statistiska undersökningar.',
              evidence: ['medelvärde', 'median'],
            },
          ],
        },
        {
          heading: 'Samband och förändring',
          points: [
            {
              text: 'Proportionalitet samt hur proportionella samband uttrycks i bråk-, decimal- och procentform.',
              evidence: ['proportionalitet'],
            },
            {
              text: 'Koordinatsystem och gradering av koordinataxlar.',
              evidence: ['koordinatsystem'],
            },
            {
              text: 'Grafer för att uttrycka proportionella samband.',
              evidence: ['graf'],
            },
          ],
        },
        {
          heading: 'Problemlösning',
          points: [
            {
              text: 'Strategier för att lösa matematiska problem i elevnära situationer.',
              evidence: ['strategi'],
            },
            {
              text: 'Formulering av matematiska frågeställningar utifrån vardagliga situationer.',
              evidence: ['frågeställning'],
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
          heading: 'Taluppfattning och tals användning',
          points: [
            {
              text: 'Reella tal och deras egenskaper samt talens användning i matematiska situationer.',
              evidence: ['reella tal'],
            },
            {
              text: 'Talsystemets utveckling från naturliga tal till reella tal.',
              evidence: ['talsystem'],
            },
            {
              text: 'Tal i potensform. Grundpotensform för att uttrycka små och stora tal samt användning av prefix.',
              evidence: ['potensform', 'grundpotensform'],
            },
            {
              text: 'Matematiska lagar och regler samt deras användning vid beräkningar med tal i bråk-, decimal- och potensform.',
              evidence: ['potenslag', 'räkneregel'],
            },
            {
              text: 'Metoder för beräkningar med tal i bråk- och decimalform vid överslagsräkning, huvudräkning och skriftlig beräkning. Användning av digitala verktyg vid beräkningar.',
              evidence: ['överslag', 'huvudräkning'],
            },
            {
              text: 'Rimlighetsbedömning vid uppskattningar och beräkningar.',
              evidence: ['rimlig'],
            },
          ],
        },
        {
          heading: 'Algebra',
          points: [
            {
              text: 'Matematiska likheter samt hur likhetstecknet används för att teckna ekvationer och funktioner.',
              evidence: ['likhetstecken', 'funktion'],
            },
            {
              text: 'Variablers användning i algebraiska uttryck, formler, ekvationer och funktioner.',
              evidence: ['variabel', 'formel'],
            },
            {
              text: 'Metoder för att lösa linjära ekvationer och enkla andragradsekvationer.',
              evidence: ['andragradsekvation'],
            },
            {
              text: 'Mönster i talföljder och geometriska mönster samt hur de konstrueras, beskrivs och uttrycks generellt.',
              evidence: ['talföljd', 'generellt'],
            },
            {
              text: 'Programmering i visuell och textbaserad programmeringsmiljö. Hur algoritmer skapas, testas och förbättras vid programmering.',
              evidence: ['programmering', 'algoritm'],
            },
          ],
        },
        {
          heading: 'Geometri',
          points: [
            {
              text: 'Geometriska objekt samt deras egenskaper och inbördes relationer. Konstruktion av geometriska objekt, såväl med som utan digitala verktyg.',
              evidence: ['geometriska objekt', 'konstruktion'],
            },
            {
              text: 'Metoder för beräkning av area, omkrets och volym hos geometriska objekt, samt enhetsbyten i samband med detta.',
              evidence: ['area', 'volym'],
            },
            {
              text: 'Geometriska satser och formler samt argumentation för deras giltighet.',
              evidence: ['sats', 'bevis'],
            },
            {
              text: 'Skala vid förminskning och förstoring av två- och tredimensionella objekt.',
              evidence: ['skala'],
            },
            {
              text: 'Likformighet och kongruens.',
              evidence: ['likformighet', 'kongruens'],
            },
          ],
        },
        {
          heading: 'Sannolikhet och statistik',
          points: [
            {
              text: 'Sannolikhet och metoder för att beräkna sannolikhet i olika situationer. Bedömningar av risker och chanser utifrån datorsimuleringar och statistiskt material.',
              evidence: ['sannolikhet', 'risk'],
            },
            {
              text: 'Kombinatoriska principer och hur de kan användas i olika situationer.',
              evidence: ['kombinatorik'],
            },
            {
              text: 'Tabeller, diagram och grafer samt hur de tolkas och används för att beskriva resultat av egna och andras undersökningar, såväl med som utan digitala verktyg.',
              evidence: ['diagram', 'tolk'],
            },
            {
              text: 'Lägesmått och spridningsmått samt hur de används för bedömning av resultat vid statistiska undersökningar.',
              evidence: ['spridning', 'lägesmått'],
            },
          ],
        },
        {
          heading: 'Samband och förändring',
          points: [
            {
              text: 'Proportionalitet och hur det används för att uttrycka skala, likformighet och förändring.',
              evidence: ['proportionalitet'],
            },
            {
              text: 'Härledda enheter, till exempel km/h och kr/kg.',
              evidence: ['härledda enheter', 'km/h'],
            },
            {
              text: 'Procent och förändringsfaktor för att uttrycka förändring samt beräkningar med procent i vardagliga situationer och inom olika ämnesområden.',
              evidence: ['förändringsfaktor', 'procent'],
            },
            {
              text: 'Räta linjens ekvation och förändringstakt. Användning av räta linjens ekvation för att beskriva samband.',
              evidence: ['räta linjen', 'förändringstakt'],
            },
            {
              text: 'Funktioner och hur de används för att beskriva samband och förändring samt undersöka förändringstakt. Hur funktioner uttrycks i form av grafer, tabeller och funktionsuttryck.',
              evidence: ['funktion', 'graf'],
            },
          ],
        },
        {
          heading: 'Problemlösning',
          points: [
            {
              text: 'Strategier för att lösa matematiska problem i olika situationer och inom olika ämnesområden samt värdering av valda strategier och metoder.',
              evidence: ['strategi', 'värder'],
            },
            {
              text: 'Formulering av matematiska frågeställningar utifrån olika situationer och ämnesområden.',
              evidence: ['frågeställning'],
            },
            {
              text: 'Enkla matematiska modeller och hur de kan användas i olika situationer.',
              evidence: ['modell'],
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
        'Eleven visar grundläggande kunskaper om matematiska begrepp och använder dem med tillfredsställande säkerhet. Eleven ger även exempel på hur några begrepp relaterar till varandra. Eleven visar grundläggande kunskaper om naturliga tal och beskriver tals inbördes relation samt delar upp tal.',
        'Eleven visar grundläggande kunskaper om tal i bråkform och delar upp helheter i delar samt jämför och namnger delarna som enkla bråk. Eleven använder och beskriver geometriska mönster och mönster i talföljder. Dessutom använder eleven grundläggande geometriska begrepp och vanliga lägesord för att beskriva geometriska objekts egenskaper, läge och inbördes relationer.',
        'Eleven använder och ger exempel på enkla proportionella samband.',
        'Eleven väljer och använder i huvudsak fungerande matematiska metoder för att göra enkla beräkningar med naturliga tal och lösa enkla rutinuppgifter med tillfredsställande säkerhet. Eleven använder huvudräkning för att genomföra beräkningar med de fyra räknesätten. Vid addition och subtraktion väljer och använder eleven skriftliga räknemetoder med tillfredsställande säkerhet.',
        'Eleven hanterar enkla matematiska likheter och använder då likhetstecknet på ett fungerande sätt. Eleven avbildar och, utifrån instruktioner, konstruerar enkla geometriska objekt. Eleven gör enkla mätningar, jämförelser och uppskattningar av längder, massor, volymer och tider och använder vanliga måttenheter.',
        'Vid olika undersökningar avläser och skapar eleven enkla tabeller och diagram för att sortera och redovisa resultat.',
        'Eleven löser enkla problem genom att välja och använda någon strategi med viss anpassning till problemets karaktär. Eleven beskriver tillvägagångssätt och ger enkla omdömen om resultatens rimlighet.',
        'Eleven för och följer matematiska resonemang genom att ställa och besvara frågor som i huvudsak hör till ämnet.',
        'Eleven beskriver och samtalar om tillvägagångssätt på ett i huvudsak fungerande sätt och använder då konkret material, bilder, symboler och andra matematiska uttrycksformer.',
      ],
      note: 'Betyg sätts första gången i årskurs 6. Kriterierna beskriver vad eleven minst ska kunna i slutet av årskurs 3.',
    },
    grade6: {
      heading: 'Betygskriterier i slutet av årskurs 6',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om matematiska begrepp samt använder och beskriver begrepp och samband mellan begrepp inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med tillfredsställande säkerhet.',
          'Eleven väljer och använder i huvudsak fungerande matematiska metoder för att göra beräkningar och lösa rutinuppgifter inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med tillfredsställande säkerhet.',
          'Eleven löser enkla problem. Eleven bidrar till något förslag på alternativt tillvägagångssätt och värderar resultatens rimlighet.',
          'Eleven för och följer matematiska resonemang genom att framföra och bemöta påståenden med enkla matematiska argument.',
          'Eleven redogör för och samtalar om tillvägagångssätt på ett i huvudsak fungerande sätt och använder då symboler och andra matematiska uttrycksformer.',
        ],
        C: [
          'Eleven visar goda kunskaper om matematiska begrepp samt använder och beskriver begrepp och samband mellan begrepp inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med god säkerhet.',
          'Eleven väljer och använder ändamålsenliga matematiska metoder för att göra beräkningar och lösa rutinuppgifter inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med god säkerhet.',
          'Eleven löser relativt komplexa problem. Eleven ger något förslag på alternativt tillvägagångssätt och värderar resultatens rimlighet.',
          'Eleven för och följer matematiska resonemang genom att framföra och bemöta påståenden med relativt väl underbyggda matematiska argument.',
          'Eleven redogör för och samtalar om tillvägagångssätt på ett ändamålsenligt sätt och använder då symboler och andra matematiska uttrycksformer.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om matematiska begrepp samt använder och beskriver begrepp och samband mellan begrepp inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med mycket god säkerhet.',
          'Eleven väljer och använder ändamålsenliga och effektiva matematiska metoder för att göra beräkningar och lösa rutinuppgifter inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med mycket god säkerhet.',
          'Eleven löser komplexa problem. Eleven ger förslag på alternativa tillvägagångssätt och värderar resultatens rimlighet.',
          'Eleven för och följer matematiska resonemang genom att framföra och bemöta påståenden med väl underbyggda matematiska argument.',
          'Eleven redogör för och samtalar om tillvägagångssätt på ett ändamålsenligt och effektivt sätt och använder då symboler och andra matematiska uttrycksformer.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
    grade9: {
      heading: 'Betygskriterier i slutet av årskurs 9',
      levels: {
        E: [
          'Eleven visar grundläggande kunskaper om matematiska begrepp samt använder och beskriver begrepp och samband mellan begrepp inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med tillfredsställande säkerhet.',
          'Eleven väljer och använder i huvudsak fungerande matematiska metoder för att göra beräkningar och lösa rutinuppgifter inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med tillfredsställande säkerhet.',
          'Eleven löser enkla problem. Eleven bidrar till något förslag på alternativt tillvägagångssätt. I samband med problemlösning bidrar eleven till att formulera enkla matematiska modeller som kan tillämpas i sammanhanget. Eleven värderar strategier och resultatens rimlighet på ett enkelt sätt.',
          'Eleven för och följer matematiska resonemang genom att framföra och bemöta påståenden med enkla matematiska argument.',
          'Eleven redogör för och samtalar om tillvägagångssätt på ett i huvudsak fungerande sätt och använder då symboler och andra matematiska uttrycksformer.',
        ],
        C: [
          'Eleven visar goda kunskaper om matematiska begrepp samt använder och beskriver begrepp och samband mellan begrepp inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med god säkerhet.',
          'Eleven väljer och använder ändamålsenliga matematiska metoder för att göra beräkningar och lösa rutinuppgifter inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med god säkerhet.',
          'Eleven löser relativt komplexa problem. Eleven ger något förslag på alternativt tillvägagångssätt. I samband med problemlösning formulerar eleven enkla matematiska modeller som efter någon bearbetning kan tillämpas i sammanhanget. Eleven värderar strategier och resultatens rimlighet på ett utvecklat sätt.',
          'Eleven för och följer matematiska resonemang genom att framföra och bemöta påståenden med relativt väl underbyggda matematiska argument.',
          'Eleven redogör för och samtalar om tillvägagångssätt på ett ändamålsenligt sätt och använder då symboler och andra matematiska uttrycksformer.',
        ],
        A: [
          'Eleven visar mycket goda kunskaper om matematiska begrepp samt använder och beskriver begrepp och samband mellan begrepp inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med mycket god säkerhet.',
          'Eleven väljer och använder ändamålsenliga och effektiva matematiska metoder för att göra beräkningar och lösa rutinuppgifter inom områdena taluppfattning och tals användning, algebra, geometri, sannolikhet och statistik samt samband och förändring med mycket god säkerhet.',
          'Eleven löser komplexa problem. Eleven ger förslag på alternativa tillvägagångssätt. I samband med problemlösning formulerar eleven enkla matematiska modeller som kan tillämpas i sammanhanget. Eleven värderar strategier och resultatens rimlighet på ett välutvecklat sätt.',
          'Eleven för och följer matematiska resonemang genom att framföra och bemöta påståenden med väl underbyggda matematiska argument.',
          'Eleven redogör för och samtalar om tillvägagångssätt på ett ändamålsenligt och effektivt sätt och använder då symboler och andra matematiska uttrycksformer.',
        ],
      },
      note: 'B och D har inga egna kriterier. B sätts när kunskaperna sammantaget bedöms ligga mellan A och C, D mellan C och E.',
    },
  },
};

export function curriculumForSubject(subjectId) {
  return subjectId === 'matematik' ? matematikCurriculum : null;
}
