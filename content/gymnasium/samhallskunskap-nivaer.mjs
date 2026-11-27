// Samhällskunskap – nivåvarianter (Gy25).
//
// 1b1 har egna kapitel i samhallskunskap-1b1.mjs. Här ligger de tre kapitel som
// tillkommer i 1b2, samt de sammansatta nivåerna: 1b (1b1 + 1b2), 1a1 och 1a2
// för yrkesprogrammen.

import { samhallskunskap1b1 } from './samhallskunskap-1b1.mjs';

export const samhallskunskap1b2 = {
  'sociala-strukturer-och-ojamlikhet': {
    title: 'Sociala strukturer och ojämlikhet',
    summary:
      'Kapitlet behandlar klass, kön och etnicitet som sociala strukturer, hur inkomster och livschanser fördelas och vad intersektionalitet innebär.',
    concepts: ['social struktur', 'klass', 'könsmaktsordning', 'intersektionalitet', 'Gini'],
    intro: [
      'Sociala strukturer är mönster i samhället som finns kvar även när enskilda människor byts ut. De påverkar vilka möjligheter en person får, ofta utan att någon enskild har bestämt det.',
      'Kapitlet undersöker hur ojämlikhet uppstår, mäts och upplevs, och varför flera kategorier måste analyseras tillsammans.',
    ],
    parts: [
      {
        heading: '1. Klass och social rörlighet',
        paragraphs: [
          'Klass brukar beskrivas utifrån yrke, utbildning och inkomst. Sociologen Pierre Bourdieu lade till kulturellt och socialt kapital: språk, vanor och nätverk som värderas olika i olika miljöer.',
          'Social rörlighet beskriver hur människor rör sig mellan klasser. Svensk forskning visar att rörligheten är relativt hög men att familjebakgrund fortfarande påverkar utbildningsval och inkomst.',
          'Utbildning är den viktigaste kanalen för rörlighet, men skolan är inte neutral. Bostadsområde, föräldrars utbildning och tillgång till stöd påverkar resultaten.',
          'Klass syns också i hälsa och livslängd. Skillnader i medellivslängd mellan grupper med olika utbildning är ett av de tydligaste måtten på ojämlikhet.',
        ],
      },
      {
        heading: '2. Kön och könsmaktsordning',
        paragraphs: [
          'Könsmaktsordning beskriver ett samhällsmönster där män som grupp har mer makt och resurser än kvinnor som grupp. Ordningen upprätthålls genom normer, institutioner och vardagliga handlingar.',
          'Lönegapet mellan kvinnor och män har minskat men består. Det förklaras delvis av yrkesval och arbetstid, men också av att likvärdigt arbete värderas olika.',
          'Obalansen i ansvar för hem och barn påverkar karriärmöjligheter. Föräldraförsäkringens utformning är därför en jämställdhetsfråga, inte bara en familjefråga.',
          'Våld i nära relationer är ett av de allvarligaste uttrycken för ojämlikhet mellan könen och regleras bland annat genom brottsbalken och socialtjänstlagen.',
        ],
      },
      {
        heading: '3. Etnicitet, migration och strukturer',
        paragraphs: [
          'Etnicitet handlar om föreställd gemenskap kring ursprung, språk och kultur. Den blir politiskt betydelsefull när vissa grupper behandlas annorlunda på grund av den.',
          'Diskriminering kan vara direkt, när någon missgynnats uttryckligen, eller indirekt, när ett neutralt krav i praktiken missgynnar en grupp. Lagen förbjuder båda.',
          'Segregationen i svenska städer har ökat sedan 1990-talet. Den gäller både boende och skola, och den påverkar tillgång till nätverk, arbete och service.',
          'Statistik om utrikes föddas sysselsättning måste tolkas försiktigt. Skillnader förklaras av utbildningsbakgrund, tid i landet och diskriminering tillsammans, inte av en enda faktor.',
        ],
      },
      {
        heading: '4. Intersektionalitet',
        paragraphs: [
          'Intersektionalitet innebär att olika kategorier samverkar. En kvinna med utländsk bakgrund kan möta en annan kombination av hinder än en man med samma bakgrund eller en kvinna utan migrationserfarenhet.',
          'Begreppet myntades av Kimberlé Crenshaw för att visa att analyser av en kategori i taget missar dem som befinner sig i skärningspunkten.',
          'Metoden innebär inte att rangordna förtryck. Den innebär att undersöka hur maktförhållanden förstärker eller motverkar varandra i ett konkret fall.',
          'En intersektionell analys kräver belägg. Att hänvisa till begreppet utan att visa på mekanismerna blir en etikett, inte en förklaring.',
        ],
      },
    ],
    model: {
      title: 'Modell: ojämlikhetens nivåer',
      formula: 'struktur + institution + vardagshandling ⇒ olika livschanser',
      symbols: [
        { symbol: 'klass', meaning: 'position utifrån yrke, utbildning och inkomst' },
        { symbol: 'Gini', meaning: 'mått på inkomstspridning från 0 till 100' },
        { symbol: 'intersektionalitet', meaning: 'samverkan mellan flera maktkategorier' },
      ],
      note: 'Ojämlikhet uppstår inte bara genom enskilda val. Strukturer verkar genom institutioner och upprepas i vardagen.',
    },
    process: {
      title: 'Analysera en ojämlikhet',
      steps: [
        { label: '1. Bestäm måttet', text: 'Vad mäts: inkomst, hälsa, utbildning eller inflytande?' },
        { label: '2. Beskriv fördelningen', text: 'Hur ser skillnaderna ut mellan grupper, och hur har de förändrats?' },
        { label: '3. Sök mekanismerna', text: 'Vilka institutioner och normer skapar och upprätthåller skillnaderna?' },
        { label: '4. Pröva förklaringar', text: 'Vilka faktorer samverkar, och vilken väger tyngst?' },
        { label: '5. Föreslå åtgärd', text: 'Vilken åtgärd påverkar mekanismen, inte bara symtomen?' },
      ],
      note: 'En åtgärd som bara kompenserar i efterhand förändrar inte strukturen som skapade skillnaden.',
    },
    example: {
      title: 'Genomfört exempel: inkomstskillnader mellan utbildningsgrupper',
      steps: [
        { label: '1. Måttet', text: 'Disponibel inkomst per hushåll, jämfört mellan utbildningsnivåer.' },
        { label: '2. Fördelningen', text: 'Skillnaden mellan högsta och lägsta utbildningsgrupp har ökat sedan 1990-talet.' },
        { label: '3. Mekanismerna', text: 'Löneutveckling, sysselsättning och kapitalinkomster skiljer sig mellan grupperna.' },
        { label: '4. Förklaringarna', text: 'Utbildningens avkastning har ökat, samtidigt som arbetslösheten drabbat lågutbildade hårdare.' },
        { label: '5. Åtgärden', text: 'Utbildningsinsatser för vuxna och riktade stöd i grundskolan påverkar mekanismen, inte bara utfallet.' },
      ],
    },
    misconceptions: [
      { myth: 'Sverige är ett klasslöst samhälle.', correction: 'Klasskillnader syns i inkomst, hälsa och livslängd. Rörligheten är förhållandevis hög men klassbakgrund har fortfarande betydelse.' },
      { myth: 'Lönegapet beror bara på att kvinnor väljer andra yrken.', correction: 'Yrkesval och arbetstid förklarar en del, men skillnader kvarstår även vid likvärdigt arbete och liknande kvalifikationer.' },
      { myth: 'Intersektionalitet innebär att vissa grupper har det värst.', correction: 'Begreppet beskriver samverkan mellan kategorier i ett konkret sammanhang, inte en rangordning av lidande.' },
      { myth: 'Statistik om ojämlikhet talar för sig själv.', correction: 'Siffror kräver tolkning. Valet av mått och gruppindelning påverkar slutsatsen.' },
    ],
    exam: [
      'Kunna förklara vad en social struktur är och ge exempel.',
      'Kunna redogöra för klass utifrån yrke, utbildning och kapital.',
      'Kunna förklara vad könsmaktsordning innebär.',
      'Kunna skilja på direkt och indirekt diskriminering.',
      'Kunna tolka Gini-koefficienten och annan ojämlikhetsstatistik.',
      'Kunna analysera ett fall utifrån intersektionalitet.',
    ],
    inquiry: 'Välj en ojämlikhet i din kommun och analysera den med statistik, mekanismer och ett förslag till åtgärd.',
    assessment:
      'Du visar att du kan området när du kan förklara hur strukturer skapar ojämlikhet och analysera ett fall där flera kategorier samverkar.',
  },

  'valfard-och-socialpolitik': {
    title: 'Välfärd och socialpolitik',
    summary:
      'Kapitlet behandlar välfärdsmodeller, socialförsäkringarnas uppbyggnad, fattigdomens mått och den politiska striden om välfärdens omfattning.',
    concepts: ['välfärdsmodell', 'socialförsäkring', 'relativ fattigdom', 'omfördelning', 'valfrihet'],
    intro: [
      'Välfärdspolitiken avgör vem som bär risken när någon blir sjuk, arbetslös eller gammal. Svaret skiljer sig kraftigt mellan länder.',
      'Kapitlet jämför modeller, går igenom det svenska systemet och diskuterar hur fattigdom kan mätas och motverkas.',
    ],
    parts: [
      {
        heading: '1. Tre välfärdsmodeller',
        paragraphs: [
          'Den liberala modellen bygger på att marknaden och den enskilde bär huvuddelen av risken, med behovsprövat stöd för de mest utsatta. USA och Storbritannien brukar nämnas som exempel.',
          'Den konservativa modellen knyter tryggheten till arbete och familj, ofta genom yrkesbaserade försäkringar. Tyskland är det tydligaste exemplet.',
          'Den socialdemokratiska modellen ger generella förmåner till alla medborgare, finansierade via skatt. De nordiska länderna räknas hit, även om inslag av de andra modellerna finns.',
          'Modellerna är idealtyper. I praktiken blandas de, och Sverige har inslag av behovsprövning, yrkesförsäkringar och generella förmåner samtidigt.',
        ],
      },
      {
        heading: '2. Det svenska systemet',
        paragraphs: [
          'Socialförsäkringarna består av flera delar: sjukförsäkring, föräldraförsäkring, arbetslöshetsförsäkring, pension och barnbidrag. De finansieras genom skatt och avgifter.',
          'Barnbidraget är generellt och går till alla familjer oavsett inkomst. Föräldraförsäkringen är inkomstbaserad med en lägstanivå, vilket gynnar dem som arbetat.',
          'Kommunerna ansvarar för socialtjänst, äldreomsorg och skola, medan staten ansvarar för de nationella försäkringarna. Ansvarsfördelningen är en ständig politisk fråga.',
          'Försäkringarna har villkor. Ersättningsnivåer, karensdagar och kvalifikationskrav avgör vem som faktiskt får stöd, och dessa regler ändras vid regeringsskiften.',
        ],
      },
      {
        heading: '3. Fattigdom och mått',
        paragraphs: [
          'Absolut fattigdom innebär att en person saknar resurser för grundläggande behov som mat och bostad. Relativ fattigdom innebär att inkomsten ligger långt under den nivå som är vanlig i samhället.',
          'EU:s mått på relativ fattigdom utgår från 60 procent av medianinkomsten. Måttet fångar utanförskap men säger inget om hur rika de fattiga är i absoluta termer.',
          'Barnfattigdom mäts ofta som andelen barn i hushåll med låg ekonomisk standard. Andelen varierar mellan kommuner och är högst i storstädernas ytterområden.',
          'Försörjningsstöd är det yttersta skyddet och prövas mot hela hushållets inkomster. Att leva på försörjningsstöd innebär ofta en ekonomi utan marginaler.',
        ],
      },
      {
        heading: '4. Den politiska striden',
        paragraphs: [
          'Debatten om välfärden handlar om omfattning, finansiering och styrning. Skattetryck, incitament till arbete och behovet av trygghet vägs mot varandra.',
          'Valfrihetsreformer sedan 1990-talet öppnade för privata aktörer inom skola, vård och omsorg. Förespråkare pekar på variation och kvalitet, kritiker på kostnader och likvärdighet.',
          'Vinstfrågan i välfärdsföretag är omdebatterad. Den gäller om skattemedel får ge avkastning till ägare och hur kvaliteten i så fall ska garanteras.',
          'Alla modeller har avvägningar. Det finns inget system som ger både maximal trygghet, lägsta möjliga skatt och full valfrihet samtidigt.',
        ],
      },
    ],
    model: {
      title: 'Modell: välfärdens avvägning',
      formula: 'trygghet + finansiering + valfrihet ⇒ politisk avvägning',
      symbols: [
        { symbol: 'generell förmån', meaning: 'stöd till alla oavsett inkomst' },
        { symbol: 'behovsprövning', meaning: 'stöd som prövas mot inkomster och tillgångar' },
        { symbol: 'relativ fattigdom', meaning: 'inkomst långt under samhällets median' },
      ],
      note: 'Välfärdspolitik handlar om fördelning av risk, inte om välgörenhet. Frågan är vem som bär kostnaden när något går fel.',
    },
    process: {
      title: 'Jämför två välfärdssystem',
      steps: [
        { label: '1. Välj förmån', text: 'Jämför till exempel sjukpenning eller föräldraförsäkring.' },
        { label: '2. Beskriv villkoren', text: 'Vem omfattas, vilka krav finns och hur hög är ersättningen?' },
        { label: '3. Se på finansieringen', text: 'Betalas den via skatt, avgift eller egen försäkring?' },
        { label: '4. Bedöm fördelningen', text: 'Vilka grupper gynnas och vilka faller utanför?' },
        { label: '5. Resonera', text: 'Vilka avvägningar har systemet gjort, och vilka konsekvenser får de?' },
      ],
      note: 'Jämför alltid både nivå och villkor. En generös ersättning med svåra kvalifikationskrav kan ge sämre skydd än en lägre med bred täckning.',
    },
    example: {
      title: 'Genomfört exempel: föräldraförsäkringen',
      steps: [
        { label: '1. Förmånen', text: '480 dagar med ersättning vid barns födelse, varav 90 dagar reserverade för varje förälder.' },
        { label: '2. Villkoren', text: 'Ersättningen är inkomstbaserad upp till ett tak, med en lägstanivå för den som saknar inkomst.' },
        { label: '3. Finansieringen', text: 'Avgifter från arbetsgivare och egenavgifter, via Försäkringskassan.' },
        { label: '4. Fördelningen', text: 'Höginkomsttagare får mer i kronor, medan låginkomsttagare får en större andel av sin inkomst.' },
        { label: '5. Avvägningen', text: 'Systemet kombinerar inkomstskydd med ett golv, men taket begränsar nyttan för höginkomsttagare.' },
      ],
    },
    misconceptions: [
      { myth: 'Sverige har en renodlat socialdemokratisk välfärdsmodell.', correction: 'Det svenska systemet blandar generella förmåner, behovsprövning och yrkesbaserade försäkringar.' },
      { myth: 'Relativ fattigdom betyder att man saknar mat och bostad.', correction: 'Relativ fattigdom mäts mot samhällets inkomstnivå och fångar utanförskap, inte nödvändigtvis absolut nöd.' },
      { myth: 'Högre skatt ger alltid bättre välfärd.', correction: 'Sambandet beror på hur medlen används och hur systemen är utformade, inte bara på nivån.' },
      { myth: 'Valfrihet och likvärdighet är motsatser.', correction: 'De kan kombineras, men varje reform måste prövas mot risken att valfriheten ökar skillnaderna.' },
    ],
    exam: [
      'Kunna beskriva de tre välfärdsmodellerna.',
      'Kunna redogöra för de viktigaste svenska socialförsäkringarna.',
      'Kunna förklara skillnaden mellan absolut och relativ fattigdom.',
      'Kunna tolka EU:s fattigdomsmått.',
      'Kunna diskutera fördelar och nackdelar med valfrihetsreformer.',
      'Kunna analysera en välfärdsfråga utifrån trygghet, finansiering och fördelning.',
    ],
    inquiry: 'Jämför en svensk socialförsäkring med motsvarande lösning i ett annat land och analysera avvägningarna.',
    assessment:
      'Du visar att du kan området när du kan jämföra välfärdslösningar utifrån villkor, finansiering och fördelning och motivera en ståndpunkt i en välfärdspolitisk fråga.',
  },

  'migration-integration-och-demografi': {
    title: 'Migration, integration och demografi',
    summary:
      'Kapitlet behandlar befolkningsutveckling, migrationens orsaker och former, integrationspolitikens verktyg och segregationens konsekvenser.',
    concepts: ['demografi', 'migration', 'integration', 'segregation', 'försörjningskvot'],
    intro: [
      'Sveriges befolkning förändras genom födslar, dödsfall och flyttningar. Sammansättningen påverkar arbetsmarknad, skola, pensioner och bostadsbyggande.',
      'Kapitlet undersöker hur migration och demografi hänger samman med integration och vilka politiska instrument som står till buds.',
    ],
    parts: [
      {
        heading: '1. Demografiska grundbegrepp',
        paragraphs: [
          'Demografi är läran om befolkningens storlek och sammansättning. Födelsetal, dödstal och migration är de tre faktorer som förändrar en befolkning.',
          'Sveriges befolkning har ökat under lång tid, men ökningen har bromsat. Födelsetalen har sjunkit sedan 2010-talet, och invandringen har minskat sedan 2016.',
          'Medellivslängden ökar, vilket ger fler äldre i förhållande till antalet i arbetsför ålder. Det beskrivs med försörjningskvoten.',
          'En åldrande befolkning påverkar pensioner, sjukvård och omsorg. Frågan är inte bara hur många som arbetar utan också hur länge och hur produktivt.',
        ],
      },
      {
        heading: '2. Migrationens former',
        paragraphs: [
          'Migration delas in efter orsak: arbete, studier, familj, skydd. Varje form har sina egna regler och tidsgränser i utlänningslagen.',
          'Asyl prövas mot flyktingdefinitionen i FN:s konvention och mot skyddsbehov i övrigt. Den som får avslag ska lämna landet, vilket i praktiken ofta är svårt.',
          'Arbetskraftsinvandring regleras genom krav på anställning och försörjning. Reglerna har ändrats flera gånger och påverkar vilka yrken som kan rekryteras.',
          'Anhöriginvandring bygger på familjens rätt till sammanhållning men begränsas av försörjningskrav och åldersregler.',
        ],
      },
      {
        heading: '3. Integration och dess mått',
        paragraphs: [
          'Integration beskriver hur nya invånare får del av samhällets resurser och möjligheter. Det mäts ofta genom sysselsättning, utbildning, inkomst och boende.',
          'Sysselsättningsgapet mellan inrikes och utrikes födda är stort. Gapet minskar med tid i landet men försvinner inte helt, vilket tyder på att både kvalifikationer och diskriminering spelar in.',
          'Språkets betydelse är central men inte ensam. Utan nätverk och erkända utbildningar räcker inte språkkunskaper för att få arbete.',
          'Etableringsprogram och samhällsorientering är statliga insatser. Deras effekt beror på tillgång till arbete, bostad och lokala nätverk.',
        ],
      },
      {
        heading: '4. Segregation',
        paragraphs: [
          'Segregation innebär att grupper bor eller går i skola åtskilda. Den kan gälla inkomst, etnicitet eller båda.',
          'Boendesegregationen i Sverige har ökat sedan 1990-talet. Den drivs av inkomster, bostadsmarknadens utformning och flyttmönster.',
          'Skolesegregation följer boendet men förstärks av skolvalet. Skillnader i elevsammansättning påverkar resultaten även när undervisningen är likvärdig.',
          'Forskningen pekar på att blandade boendemiljöer och tidiga insatser i skolan har störst effekt. Rivning av bostäder utan sociala insatser löser sällan problemen.',
        ],
      },
    ],
    model: {
      title: 'Modell: integrationens fyra mått',
      formula: 'arbete + utbildning + boende + nätverk ⇒ integration',
      symbols: [
        { symbol: 'försörjningskvot', meaning: 'antal personer utanför arbetsför ålder per person i arbetsför ålder' },
        { symbol: 'segregation', meaning: 'gruppers åtskillnad i boende eller skola' },
        { symbol: 'etablering', meaning: 'processen att komma in på arbetsmarknad och i samhället' },
      ],
      note: 'Integration är inte en egenskap hos en grupp. Den uppstår i mötet mellan individers resurser och samhällets institutioner.',
    },
    process: {
      title: 'Analysera en integrationsfråga',
      steps: [
        { label: '1. Bestäm måttet', text: 'Gäller frågan arbete, utbildning, boende eller hälsa?' },
        { label: '2. Jämför grupper', text: 'Hur ser skillnaderna ut, och hur har de förändrats över tid?' },
        { label: '3. Sök orsakerna', text: 'Vilka hinder finns: språk, utbildning, nätverk, diskriminering, boende?' },
        { label: '4. Bedöm insatserna', text: 'Vilka åtgärder finns och vad säger utvärderingarna?' },
        { label: '5. Resonera', text: 'Vilken insats påverkar flest hinder samtidigt?' },
      ],
      note: 'Insatser som bara riktas mot individens bristande kunskaper missar hinder som ligger i arbetsgivares urval och bostadsmarknadens regler.',
    },
    example: {
      title: 'Genomfört exempel: snabbare väg till arbete',
      steps: [
        { label: '1. Måttet', text: 'Andel sysselsatta tre år efter uppehållstillstånd bland personer med eftergymnasial utbildning.' },
        { label: '2. Jämförelsen', text: 'Andelen är lägre än bland inrikes födda med samma utbildning.' },
        { label: '3. Orsakerna', text: 'Utländsk examen erkänns inte alltid, språkkrav i reglerade yrken och nätverk saknas.' },
        { label: '4. Insatserna', text: 'Validering av utbildning, kompletterande utbildning och praktik med handledning.' },
        { label: '5. Bedömningen', text: 'Validering och språkstöd inom yrket påverkar flera hinder samtidigt och har bäst stöd i utvärderingar.' },
      ],
    },
    misconceptions: [
      { myth: 'Integration handlar bara om att lära sig språket.', correction: 'Språk är nödvändigt men otillräckligt. Erkännande av utbildning, nätverk och diskriminering avgör också.' },
      { myth: 'Segregation beror på att grupper vill bo för sig själva.', correction: 'Boendet styrs i hög grad av inkomster, bostadsköer och hyresnivåer, inte bara av preferenser.' },
      { myth: 'Invandringen förklarar hela befolkningsökningen.', correction: 'Födelseöverskottet har historiskt varit en stor del, och invandringen har minskat sedan 2016.' },
      { myth: 'En åldrande befolkning löses enbart med högre pensionsålder.', correction: 'Pensionsålder är ett verktyg bland flera. Produktivitet, immigration och arbetsmiljö spelar också in.' },
    ],
    exam: [
      'Kunna förklara vad demografi studerar och vilka faktorer som styr befolkningen.',
      'Kunna redogöra för försörjningskvoten och dess betydelse.',
      'Kunna skilja på asyl, arbetskraftsinvandring och anhöriginvandring.',
      'Kunna beskriva hur integration mäts.',
      'Kunna förklara vad boende- och skolesegregation innebär.',
      'Kunna analysera en integrationsfråga med flera orsaker och åtgärder.',
    ],
    inquiry: 'Undersök en kommuns integrationsarbete och bedöm vilka hinder insatserna faktiskt riktar sig mot.',
    assessment:
      'Du visar att du kan området när du kan koppla demografiska förändringar till migrationspolitik och integrationsåtgärder och bedöma insatser mot de hinder som finns.',
  },
};

/** 1b omfattar 1b1:s sex kapitel plus de tre kapitlen i 1b2. */
export const samhallskunskap1b = {
  ...samhallskunskap1b1,
  ...samhallskunskap1b2,
};

/** 1a1 för yrkesprogrammen: demokrati, rättigheter, ekonomi och arbetsmarknad. */
export const samhallskunskap1a1 = {
  'demokrati-och-politiska-system': samhallskunskap1b1['demokrati-och-politiska-system'],
  'ratigheter-och-rattssamhallet': samhallskunskap1b1['ratigheter-och-rattssamhallet'],
  'samhallsekonomi-och-valfard': samhallskunskap1b1['samhallsekonomi-och-valfard'],
  'arbetsmarknad-och-arbetsliv': samhallskunskap1b1['arbetsmarknad-och-arbetsliv'],
};

/** 1a2: medier, omvärld, sociala strukturer och välfärd. */
export const samhallskunskap1a2 = {
  'medier-och-opinion': samhallskunskap1b1['medier-och-opinion'],
  'internationella-relationer': samhallskunskap1b1['internationella-relationer'],
  'sociala-strukturer-och-ojamlikhet': samhallskunskap1b2['sociala-strukturer-och-ojamlikhet'],
  'valfard-och-socialpolitik': samhallskunskap1b2['valfard-och-socialpolitik'],
};

export const samhallskunskap1b2Chapters = Object.entries(samhallskunskap1b2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
