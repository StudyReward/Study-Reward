// Yrkesämnen – El- och energiprogrammet.
//
// Dator- och kommunikationsteknik 1 och Energiteknik 1.

export const datorOchKommunikationsteknik1 = {
  'natverkets-uppbyggnad': {
    title: 'Nätverkets uppbyggnad',
    summary:
      'Kapitlet behandlar nätverkskomponenter, topologier, kablage och hur data skickas mellan enheter i ett lokalt nät.',
    concepts: ['nätverk', 'switch', 'router', 'topologi', 'kablage'],
    intro: [
      'Ett datornät gör det möjligt för enheter att utbyta data och dela resurser.',
      'Kapitlet behandlar hur ett lokalt nät byggs upp och vilka komponenter som behövs.',
    ],
    parts: [
      {
        heading: '1. Komponenter',
        paragraphs: [
          'En switch förbinder enheter i ett lokalt nät och skickar data vidare till rätt mottagare.',
          'En router förbinder det lokala nätet med andra nät, till exempel internet.',
          'Trådlösa accesspunkter ger uppkoppling utan kabel och delar ofta bandbredd mellan användare.',
        ],
      },
      {
        heading: '2. Topologier',
        paragraphs: [
          'Stjärntopologi är vanligast och innebär att alla enheter ansluts till en central switch.',
          'Ett fel i en kabel påverkar bara en enhet i en stjärna, vilket förenklar felsökning.',
          'Större nät delas ofta upp i segment för att begränsa trafik och fel.',
        ],
      },
      {
        heading: '3. Kablage och media',
        paragraphs: [
          'Kopparkabel är vanligast inomhus men påverkas av längd och störningar.',
          'Fiberkabel används för långa avstånd och höga hastigheter.',
          'Kablar ska termineras enligt standard och testas innan de tas i bruk.',
        ],
      },
      {
        heading: '4. Adressering',
        paragraphs: [
          'Varje enhet har en fysisk adress som används inom det lokala nätet.',
          'Logiska adresser används för att nå enheter mellan olika nät.',
          'Dynamisk adressutdelning förenklar administration men kräver fungerande tjänst.',
        ],
      },
    ],
    model: {
      title: 'Modell: lokalt nät',
      formula: 'enhet + kabel/radio + switch + router = nät',
      symbols: [
        { symbol: 'switch', meaning: 'fördelar trafik inom det lokala nätet' },
        { symbol: 'router', meaning: 'förbinder nät med varandra' },
        { symbol: 'topologi', meaning: 'hur enheter och förbindelser är ordnade' },
      ],
      note: 'Rätt kablage utan korrekt adressering ger inget fungerande nät.',
    },
    process: {
      title: 'Bygg ett litet nät',
      steps: [
        { label: '1. Kartlägg behovet', text: 'Hur många enheter, vilka hastigheter och vilka avstånd?' },
        { label: '2. Välj topologi', text: 'Stjärna med switch är oftast enklast att driva.' },
        { label: '3. Dra och terminera', text: 'Förlägg kabel enligt standard och märk upp.' },
        { label: '4. Konfigurera', text: 'Sätt adresser och kontrollera att enheter når varandra.' },
        { label: '5. Testa', text: 'Mät kabel och prova anslutning från flera enheter.' },
      ],
      note: 'Märk alltid kablar och uttag. Felsökning utan märkning tar mångdubbelt längre tid.',
    },
    example: {
      title: 'Genomfört exempel: nät i en verkstad',
      steps: [
        { label: '1. Behovet', text: 'Åtta datorer och två skrivare ska dela nät.' },
        { label: '2. Topologin', text: 'Stjärna med switch i elcentralens närhet.' },
        { label: '3. Kablarna', text: 'Kopparkabel till fasta datorer, accesspunkt för mobila enheter.' },
        { label: '4. Konfigurationen', text: 'Adresser delas ut automatiskt från routern.' },
        { label: '5. Testet', text: 'Alla enheter når filservern och skrivarna.' },
      ],
    },
    misconceptions: [
      { myth: 'En switch och en router gör samma sak.', correction: 'Switchen fördelar trafik lokalt, routern förbinder olika nät.' },
      { myth: 'Trådlöst nät är alltid lika snabbt som kabel.', correction: 'Trådlöst delar kapacitet och påverkas av avstånd och störningar.' },
      { myth: 'Kabelns längd spelar ingen roll.', correction: 'För lång kabel ger försämrad signal och opålitlig förbindelse.' },
      { myth: 'Adresser delas ut slumpmässigt utan konsekvens.', correction: 'Felaktig adressutdelning gör att enheter inte når nätet.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan switch och router.',
      'Kunna beskriva stjärntopologins fördelar.',
      'Kunna välja kabeltyp utifrån avstånd och miljö.',
      'Kunna förklara varför kablar ska märkas.',
      'Kunna beskriva hur adresser används i ett nät.',
      'Kunna planera ett litet nät för en verksamhet.',
    ],
    inquiry: 'Kartlägg nätet i en lokal du har tillgång till och beskriv komponenter och topologi.',
    assessment:
      'Du visar att du kan området när du kan bygga och förklara ett litet nät med rätt komponenter.',
  },

  'natverkssakerhet': {
    title: 'Nätverkssäkerhet',
    summary:
      'Kapitlet behandlar hot mot nätverk, brandväggar, kryptering, kontohantering och hur man arbetar förebyggande.',
    concepts: ['brandvägg', 'kryptering', 'lösenord', 'sårbarhet', 'behörighet'],
    intro: [
      'Nätverk är exponerade för angrepp och misstag. Säkerhet byggs av flera lager som kompletterar varandra.',
      'Kapitlet behandlar vanliga hot och de skyddsåtgärder som används i praktiken.',
    ],
    parts: [
      {
        heading: '1. Hot',
        paragraphs: [
          'Skadlig kod kan spridas via nedladdningar, bilagor och sårbara tjänster.',
          'Nätfiske lurar användare att lämna ut uppgifter eller klicka på länkar.',
          'Angrepp kan också komma inifrån genom misstag eller missnöjda användare.',
        ],
      },
      {
        heading: '2. Skyddslager',
        paragraphs: [
          'Brandväggen begränsar vilken trafik som får passera mellan nät.',
          'Kryptering skyddar data under överföring så att avlyssning inte ger innehållet.',
          'Uppdateringar täpper igen kända sårbarheter och är ett av de effektivaste skydden.',
        ],
      },
      {
        heading: '3. Konton och behörighet',
        paragraphs: [
          'Varje användare ska ha ett eget konto och minsta möjliga behörighet.',
          'Långa lösenfraser och tvåfaktorsautentisering minskar risken för intrång.',
          'Administratörskonton ska bara användas när de behövs, inte för dagligt arbete.',
        ],
      },
      {
        heading: '4. Förebyggande arbete',
        paragraphs: [
          'Säkerhetskopior som testas är det enda som gör det möjligt att återställa efter ett angrepp.',
          'Loggning gör det möjligt att upptäcka avvikelser i efterhand.',
          'Rutiner för incidenter minskar skadan när något hänt.',
        ],
      },
    ],
    model: {
      title: 'Modell: försvar i lager',
      formula: 'utbildning + uppdatering + brandvägg + behörighet + säkerhetskopia',
      symbols: [
        { symbol: 'brandvägg', meaning: 'regler för vilken trafik som tillåts' },
        { symbol: 'tvåfaktor', meaning: 'inloggning med två oberoende faktorer' },
        { symbol: 'säkerhetskopia', meaning: 'kopia av data som kan återställas' },
      ],
      note: 'En enda åtgärd räcker aldrig. Säkerhet är summan av flera lager.',
    },
    process: {
      title: 'Hantera en misstänkt incident',
      steps: [
        { label: '1. Begränsa', text: 'Koppla bort den drabbade enheten från nätet.' },
        { label: '2. Dokumentera', text: 'Anteckna tidpunkt, symptom och vad som gjorts.' },
        { label: '3. Undersök', text: 'Läs loggar och avgör hur angreppet kom in.' },
        { label: '4. Återställ', text: 'Återställ från säkerhetskopia efter kontroll.' },
        { label: '5. Förebygg', text: 'Täpp igen orsaken och informera berörda.' },
      ],
      note: 'Stäng aldrig av eller radera direkt. Bevis och loggar behövs för att förstå händelsen.',
    },
    example: {
      title: 'Genomfört exempel: nätfiske mot personal',
      steps: [
        { label: '1. Händelsen', text: 'Flera anställda får mejl som ser ut att komma från chefen.' },
        { label: '2. Åtgärden', text: 'Mejlet blockeras och de som klickat får nya lösenord.' },
        { label: '3. Undersökningen', text: 'Loggar visar att ett konto använts från okänd plats.' },
        { label: '4. Återställningen', text: 'Kontot spärras och återställs, data kontrolleras.' },
        { label: '5. Förebyggandet', text: 'Tvåfaktor införs och personalen får utbildning.' },
      ],
    },
    misconceptions: [
      { myth: 'Antivirus räcker som skydd.', correction: 'Skydd kräver flera lager: uppdatering, brandvägg, behörighet och utbildning.' },
      { myth: 'Kryptering gör data oläsbar för alltid.', correction: 'Kryptering skyddar under överföring och lagring men kräver korrekt nyckelhantering.' },
      { myth: 'Alla användare bör vara administratörer för enkelhetens skull.', correction: 'Det ger angripare full kontroll. Minsta behörighet ska gälla.' },
      { myth: 'Säkerhetskopior behöver aldrig testas.', correction: 'En kopia som inte kan återställas ger inget skydd.' },
    ],
    exam: [
      'Kunna beskriva tre vanliga hot mot nätverk.',
      'Kunna förklara brandväggens funktion.',
      'Kunna redogöra för varför uppdateringar är viktiga.',
      'Kunna förklara principen om minsta behörighet.',
      'Kunna beskriva hur en incident hanteras i rätt ordning.',
      'Kunna motivera varför säkerhetskopior ska testas.',
    ],
    inquiry: 'Gör en enkel säkerhetsgenomgång av ett nät och föreslå tre förbättringar.',
    assessment:
      'Du visar att du kan området när du kan identifiera hot och motivera skyddsåtgärder i flera lager.',
  },

  'felsokning-och-support': {
    title: 'Felsökning och support',
    summary:
      'Kapitlet behandlar systematisk felsökning i nätverk och datorer, dokumentation av ärenden och professionellt bemötande av användare.',
    concepts: ['felsökning', 'lager', 'support', 'dokumentation', 'bemötande'],
    intro: [
      'Felsökning ska vara systematisk, inte gissningsbaserad. Samma ordning gör att fel hittas snabbare.',
      'Kapitlet behandlar metod, verktyg och bemötande i supportarbete.',
    ],
    parts: [
      {
        heading: '1. Systematisk metod',
        paragraphs: [
          'Börja med att klargöra symtomet: vad fungerar inte, när började det och vilka påverkas?',
          'Arbeta från det enkla till det komplexa: kabel, strömförsörjning, inställning, hårdvara.',
          'Dela upp problemet för att avgöra om felet ligger lokalt eller i nätet.',
        ],
      },
      {
        heading: '2. Verktyg',
        paragraphs: [
          'Kabeltestare och nätverkskabelkontroll visar om länken fungerar fysiskt.',
          'Kommandon för att testa anslutning och adress visar om enheten når nätet.',
          'Loggar och händelseloggar ger information om fel som redan inträffat.',
        ],
      },
      {
        heading: '3. Dokumentation',
        paragraphs: [
          'Varje ärende ska dokumenteras med symtom, åtgärd och resultat.',
          'En kunskapsbas med återkommande fel sparar tid för hela organisationen.',
          'Dokumentationen ska vara begriplig även för någon som inte var med vid tillfället.',
        ],
      },
      {
        heading: '4. Bemötande',
        paragraphs: [
          'Användaren är inte problemet. Bemötandet påverkar hur samarbetet fungerar.',
          'Förklara vad du gör och varför, utan onödigt tekniskt språk.',
          'Säg till när du inte vet och återkom när du har svar.',
        ],
      },
    ],
    model: {
      title: 'Modell: felsökningsordning',
      formula: 'symtom → avgränsa → åtgärda → verifiera → dokumentera',
      symbols: [
        { symbol: 'avgränsning', meaning: 'att avgöra var felet inte finns' },
        { symbol: 'kunskapsbas', meaning: 'samlad dokumentation av kända fel' },
        { symbol: 'verifiering', meaning: 'kontroll att felet är borta och inget annat gått sönder' },
      ],
      note: 'Ett fel som inte dokumenterats kommer att lösas igen, av någon annan, utan hjälp.',
    },
    process: {
      title: 'Lös ett supportärende',
      steps: [
        { label: '1. Lyssna', text: 'Låt användaren beskriva symtomet med egna ord.' },
        { label: '2. Reproducera', text: 'Försök återskapa felet själv.' },
        { label: '3. Avgränsa', text: 'Byt kabel, port eller enhet för att ringa in felet.' },
        { label: '4. Åtgärda och verifiera', text: 'Rätta orsaken och kontrollera att allt fungerar.' },
        { label: '5. Dokumentera', text: 'Skriv symtom, åtgärd och resultat i ärendet.' },
      ],
      note: 'Byt bara en sak i taget. Annars vet du inte vilken ändring som löste problemet.',
    },
    example: {
      title: 'Genomfört exempel: dator utan nät',
      steps: [
        { label: '1. Symtomet', text: 'En dator når inte filservern men andra datorer fungerar.' },
        { label: '2. Reproduktionen', text: 'Felet uppstår varje gång, så det är inte tillfälligt.' },
        { label: '3. Avgränsningen', text: 'En annan kabel i samma uttag fungerar, alltså är kabeln trasig.' },
        { label: '4. Åtgärden', text: 'Kabeln byts och anslutningen testas.' },
        { label: '5. Dokumentationen', text: 'Ärendet stängs med orsak och åtgärd.' },
      ],
    },
    misconceptions: [
      { myth: 'Erfarna tekniker gissar sig fram.', correction: 'De följer en systematisk ordning, vilket ser ut som snabbhet.' },
      { myth: 'Att byta ut hårdvara är alltid första steget.', correction: 'Enkla orsaker som kablar och inställningar ska prövas först.' },
      { myth: 'Dokumentation är onödig när felet är löst.', correction: 'Dokumentationen hjälper nästa person och bygger kunskap.' },
      { myth: 'Tekniska förklaringar imponerar på användaren.', correction: 'Tydliga förklaringar utan facktermer hjälper användaren mer.' },
    ],
    exam: [
      'Kunna beskriva en systematisk felsökningsordning.',
      'Kunna förklara varför man bara ändrar en sak i taget.',
      'Kunna ange vilka verktyg som används vid nätfelsökning.',
      'Kunna dokumentera ett supportärende.',
      'Kunna förklara varför bemötandet är en del av yrkesrollen.',
      'Kunna verifiera att ett fel är åtgärdat.',
    ],
    inquiry: 'Lös ett verkligt supportproblem och dokumentera hela ärendet från symtom till verifiering.',
    assessment:
      'Du visar att du kan området när du kan felsöka systematiskt och dokumentera arbetet begripligt.',
  },
};

export const energiteknik1 = {
  'energisystemet': {
    title: 'Energisystemet',
    summary:
      'Kapitlet behandlar energikällor, elproduktion, överföring och hur produktion och förbrukning balanseras i elsystemet.',
    concepts: ['energikälla', 'elproduktion', 'kraftnät', 'effektbalans', 'verkningsgrad'],
    intro: [
      'Energisystemet omfattar allt från produktion av el och värme till distribution och användning.',
      'Kapitlet behandlar hur systemet är uppbyggt och varför balans är avgörande.',
    ],
    parts: [
      {
        heading: '1. Energikällor',
        paragraphs: [
          'Förnybara källor som vind, vatten och sol fylls på hela tiden.',
          'Icke förnybara källor som olja och gas är ändliga och ger utsläpp vid förbränning.',
          'Kärnkraft ger stora mängder el med låga driftsutsläpp men kräver hantering av avfall.',
        ],
      },
      {
        heading: '2. Produktion',
        paragraphs: [
          'Vattenkraft kan regleras snabbt och används för att balansera systemet.',
          'Vind- och solkraft varierar med vädret och behöver kompletteras.',
          'Kraftvärme ger både el och fjärrvärme och utnyttjar energin bättre.',
        ],
      },
      {
        heading: '3. Överföring',
        paragraphs: [
          'Höga spänningar används vid överföring för att minska förlusterna.',
          'Transformatorstationer ändrar spänningsnivå mellan nätets delar.',
          'Lokala nät fördelar elen till hushåll och verksamheter.',
        ],
      },
      {
        heading: '4. Balans och verkningsgrad',
        paragraphs: [
          'Produktion och förbrukning måste vara lika stora i varje ögonblick.',
          'Verkningsgraden anger hur stor del av energin som blir användbar.',
          'Förluster uppstår i omvandling, överföring och användning.',
        ],
      },
    ],
    model: {
      title: 'Modell: energikedjan',
      formula: 'källa → omvandling → överföring → användning',
      symbols: [
        { symbol: 'verkningsgrad', meaning: 'nyttiggjord energi delat med tillförd energi' },
        { symbol: 'effektbalans', meaning: 'produktion och förbrukning är lika stora' },
        { symbol: 'förlust', meaning: 'energi som omvandlas till värme utan nytta' },
      ],
      note: 'Energi försvinner inte, men den kan bli svår att använda. Förluster blir oftast värme.',
    },
    process: {
      title: 'Analysera en energilösning',
      steps: [
        { label: '1. Bestäm behovet', text: 'Hur mycket energi behövs och när?' },
        { label: '2. Välj källa', text: 'Vilka källor finns lokalt och vilka begränsningar gäller?' },
        { label: '3. Räkna med förluster', text: 'Vilken verkningsgrad har omvandlingen?' },
        { label: '4. Kontrollera effekt', text: 'Räcker effekten vid toppbelastning?' },
        { label: '5. Bedöm helheten', text: 'Kostnad, miljöpåverkan och leveranssäkerhet.' },
      ],
      note: 'Räkna alltid med förluster i varje steg. En kedja blir aldrig bättre än sina omvandlingar.',
    },
    example: {
      title: 'Genomfört exempel: elvärme i en stuga',
      steps: [
        { label: '1. Behovet', text: 'Stugan behöver 8 000 kWh per år för uppvärmning.' },
        { label: '2. Alternativen', text: 'Direkt elvärme jämförs med värmepump.' },
        { label: '3. Verkningsgraden', text: 'Direkt elvärme ger cirka 1 kWh värme per kWh el.' },
        { label: '4. Värmepumpen', text: 'Med värmefaktor 3 behövs cirka 2 700 kWh el.' },
        { label: '5. Bedömningen', text: 'Värmepumpen ger lägre förbrukning men högre investering.' },
      ],
    },
    misconceptions: [
      { myth: 'El kan lagras i ledningarna.', correction: 'El måste produceras i samma ögonblick som den används, annars krävs lagring.' },
      { myth: 'Förnybar energi ger inga miljöeffekter.', correction: 'Även förnybar produktion påverkar miljön genom material, mark och tillverkning.' },
      { myth: 'Hög verkningsgrad betyder hög effekt.', correction: 'Verkningsgrad är andel nyttiggjord energi, effekt är energi per tid.' },
      { myth: 'Låg spänning ger alltid lägre förluster.', correction: 'Vid överföring ger högre spänning lägre förluster för samma effekt.' },
    ],
    exam: [
      'Kunna skilja på förnybara och icke förnybara energikällor.',
      'Kunna förklara varför effektbalansen måste hållas.',
      'Kunna beskriva varför hög spänning används vid överföring.',
      'Kunna beräkna verkningsgrad.',
      'Kunna jämföra två uppvärmningsalternativ.',
      'Kunna diskutera leveranssäkerhet i elsystemet.',
    ],
    inquiry: 'Jämför två energilösningar för samma behov och redovisa förbrukning, kostnad och miljöpåverkan.',
    assessment:
      'Du visar att du kan området när du kan beskriva energikedjan och bedöma en lösning utifrån verkningsgrad och behov.',
  },

  'elproduktion-och-lagring': {
    title: 'Elproduktion och lagring',
    summary:
      'Kapitlet behandlar hur olika kraftslag producerar el, hur de regleras och vilka möjligheter och begränsningar lagring har.',
    concepts: ['generator', 'reglerkraft', 'batteri', 'lagring', 'nätnytta'],
    intro: [
      'Elproduktion handlar om att omvandla rörelseenergi, ljus eller värme till el.',
      'Kapitlet behandlar kraftslagens egenskaper och varför lagring blir viktigare.',
    ],
    parts: [
      {
        heading: '1. Generatorprincipen',
        paragraphs: [
          'En generator omvandlar rörelseenergi till el genom att ett magnetfält rör sig över ledare.',
          'Varvtal och magnetfält påverkar frekvens och spänning.',
          'Vatten- och vindkraft använder samma grundprincip men drivs av olika energikällor.',
        ],
      },
      {
        heading: '2. Reglerkraft',
        paragraphs: [
          'Vattenkraft kan startas och regleras snabbt och används för att hålla frekvensen stabil.',
          'Vind- och solkraft kan inte regleras på samma sätt eftersom de beror på vädret.',
          'Planerbar produktion blir därför värdefull när andelen väderberoende kraft ökar.',
        ],
      },
      {
        heading: '3. Lagring',
        paragraphs: [
          'Batterier kan lagra el kortvarigt och svara snabbt på förändringar.',
          'Pumpkraft lagrar energi genom att pumpa vatten till en högre nivå.',
          'Lagring flyttar energi i tid men tillför ingen energi, eftersom förluster uppstår.',
        ],
      },
      {
        heading: '4. Nätnytta',
        paragraphs: [
          'Produktion nära förbrukning minskar överföringsförluster.',
          'Anslutning av småskalig produktion ställer krav på skydd och mätning.',
          'Samverkan mellan kraftslag ger bättre leveranssäkerhet än ensidig satsning.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktion och lagring',
      formula: 'produktion + lagring − förbrukning = balans',
      symbols: [
        { symbol: 'reglerkraft', meaning: 'produktion som snabbt kan ökas eller minskas' },
        { symbol: 'lagringsförlust', meaning: 'energi som går förlorad vid laddning och urladdning' },
        { symbol: 'leveranssäkerhet', meaning: 'förmåga att leverera el när den behövs' },
      ],
      note: 'Lagring förskjuter energi i tid. Den kan aldrig ersätta produktion över längre perioder utan tillräcklig kapacitet.',
    },
    process: {
      title: 'Bedöm en produktionslösning',
      steps: [
        { label: '1. Kartlägg behovet', text: 'Hur ser förbrukningen ut över dygnet och året?' },
        { label: '2. Välj kraftslag', text: 'Vilka resurser finns och hur planerbara är de?' },
        { label: '3. Beräkna produktionen', text: 'Hur mycket el kan anläggningen ge per år?' },
        { label: '4. Komplettera', text: 'Behövs lagring, reservkraft eller nätanslutning?' },
        { label: '5. Värdera', text: 'Kostnad per kWh, miljöpåverkan och driftsäkerhet.' },
      ],
      note: 'Jämför alltid med ett alternativ. En lösning är bara bra i förhållande till något annat.',
    },
    example: {
      title: 'Genomfört exempel: solceller på en fastighet',
      steps: [
        { label: '1. Behovet', text: 'Fastigheten använder mest el på kvällen.' },
        { label: '2. Produktionen', text: 'Solcellerna ger mest el mitt på dagen, när behovet är lägre.' },
        { label: '3. Alternativen', text: 'Överskottsel säljs, eller lagras i batteri.' },
        { label: '4. Beräkningen', text: 'Batteriet täcker kvällens behov men inte vinterns.' },
        { label: '5. Bedömningen', text: 'Kombinationen sänker kostnaden men kräver nätanslutning kvar.' },
      ],
    },
    misconceptions: [
      { myth: 'Batterier skapar energi.', correction: 'De lagrar energi med förluster. Energin måste produceras först.' },
      { myth: 'Vindkraft kan regleras som vattenkraft.', correction: 'Vindkraftens effekt beror på vinden och kan bara begränsas, inte ökas vid behov.' },
      { myth: 'Egen produktion gör nätanslutning onödig.', correction: 'Nätet behövs för perioder utan produktion och för att sälja överskott.' },
      { myth: 'All elproduktion har samma miljöpåverkan.', correction: 'Kraftslag skiljer sig kraftigt i utsläpp, resursanvändning och markpåverkan.' },
    ],
    exam: [
      'Kunna förklara generatorprincipen.',
      'Kunna beskriva vad reglerkraft används till.',
      'Kunna redogöra för två lagringsmetoder.',
      'Kunna förklara varför lagring inte skapar energi.',
      'Kunna analysera en produktionslösning mot ett behov.',
      'Kunna diskutera leveranssäkerhet vid väderberoende produktion.',
    ],
    inquiry: 'Beräkna årsproduktionen för en solcellsanläggning och jämför med en fastighets förbrukning.',
    assessment:
      'Du visar att du kan området när du kan bedöma produktion och lagring utifrån behov och förluster.',
  },

  'energieffektivisering': {
    title: 'Energieffektivisering',
    summary:
      'Kapitlet behandlar kartläggning av energianvändning, åtgärder i byggnader och processer samt hur besparingar beräknas och följs upp.',
    concepts: ['energikartläggning', 'besparing', 'styrning', 'isolering', 'återvinning'],
    intro: [
      'Den billigaste energin är den som inte behöver användas. Effektivisering sänker både kostnad och belastning.',
      'Kapitlet behandlar hur man hittar besparingar och räknar på dem.',
    ],
    parts: [
      {
        heading: '1. Kartläggning',
        paragraphs: [
          'En energikartläggning visar var energin används och när.',
          'Mätning per system ger bättre underlag än enbart fakturor.',
          'Driftstider och styrkurvor avslöjar ofta onödig användning.',
        ],
      },
      {
        heading: '2. Åtgärder i byggnader',
        paragraphs: [
          'Tilläggsisolering och täta fönster minskar värmebehovet.',
          'Ventilation med återvinning tar tillbaka värme ur frånluften.',
          'Sänkt inomhustemperatur ger besparing men påverkar komforten.',
        ],
      },
      {
        heading: '3. Åtgärder i processer',
        paragraphs: [
          'Motorers varvtalsstyrning ger stora besparingar vid varierande belastning.',
          'Läckage i tryckluft är en vanlig och dyr förlust.',
          'Belysning med närvarostyrning och modern teknik sänker förbrukningen.',
        ],
      },
      {
        heading: '4. Beräkning och uppföljning',
        paragraphs: [
          'Besparingen beräknas som skillnad i förbrukning före och efter åtgärd.',
          'Återbetalningstiden jämför investering med årlig besparing.',
          'Uppföljning krävs för att verifiera att åtgärden gav effekt.',
        ],
      },
    ],
    model: {
      title: 'Modell: åtgärdens lönsamhet',
      formula: 'återbetalningstid = investering / årlig besparing',
      symbols: [
        { symbol: 'energikartläggning', meaning: 'systematisk genomgång av energianvändningen' },
        { symbol: 'återvinning', meaning: 'att ta tillvara energi som annars gått förlorad' },
        { symbol: 'uppföljning', meaning: 'mätning som visar om åtgärden gav effekt' },
      ],
      note: 'Räkna med hela livscykeln. En billig åtgärd som snart behöver göras om är sällan lönsam.',
    },
    process: {
      title: 'Genomför en effektivisering',
      steps: [
        { label: '1. Mät nuläget', text: 'Hur mycket används, av vad och när?' },
        { label: '2. Prioritera', text: 'Vilka åtgärder ger störst besparing per krona?' },
        { label: '3. Beräkna', text: 'Besparing, investering och återbetalningstid.' },
        { label: '4. Genomför', text: 'Utför åtgärden utan att försämra funktionen.' },
        { label: '5. Följ upp', text: 'Mät igen och jämför med beräkningen.' },
      ],
      note: 'Mät före och efter med samma metod. Annars är jämförelsen inte giltig.',
    },
    example: {
      title: 'Genomfört exempel: tryckluftsläckage',
      steps: [
        { label: '1. Nuläget', text: 'Kompressorn går även nätter och helger.' },
        { label: '2. Orsaken', text: 'Läckage i kopplingar gör att trycket sjunker.' },
        { label: '3. Åtgärden', text: 'Läckage tätas och läckagesökning schemaläggs.' },
        { label: '4. Besparingen', text: 'Drifttiden minskar med 1 800 timmar per år.' },
        { label: '5. Uppföljningen', text: 'Mätning visar att förbrukningen sjunker enligt beräkning.' },
      ],
    },
    misconceptions: [
      { myth: 'Energieffektivisering kräver stora investeringar.', correction: 'Drift och styrning ger ofta besparingar utan större investering.' },
      { myth: 'Lägre förbrukning bevisar att åtgärden fungerade.', correction: 'Vädret påverkar förbrukningen. Jämförelsen måste ta hänsyn till det.' },
      { myth: 'Alla besparingar är bra.', correction: 'Besparingar som försämrar funktion eller arbetsmiljö är sällan acceptabla.' },
      { myth: 'Effektivisering löser hela energiomställningen.', correction: 'Den minskar behovet men ersätter inte omställning av produktionen.' },
    ],
    exam: [
      'Kunna beskriva vad en energikartläggning innehåller.',
      'Kunna ge tre exempel på effektiviseringsåtgärder.',
      'Kunna beräkna återbetalningstid.',
      'Kunna förklara varför uppföljning behövs.',
      'Kunna identifiera vanliga förluster i en verksamhet.',
      'Kunna motivera en prioritering mellan åtgärder.',
    ],
    inquiry: 'Gör en enkel energikartläggning av en lokal och föreslå två åtgärder med beräknad besparing.',
    assessment:
      'Du visar att du kan området när du kan kartlägga energianvändning och räkna på en åtgärds lönsamhet.',
  },
};
