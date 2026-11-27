// Företagsekonomi – nivå 2 (Gy25).
//
// Fyra kapitel: fördjupad redovisning, investeringsbedömning, finansiell analys
// samt styrning av verksamheten.

export const foretagsekonomi2 = {
  'fordjupad-redovisning': {
    title: 'Fördjupad redovisning',
    summary:
      'Kapitlet behandlar periodisering, värderingsprinciper, avskrivningar, kassaflöde och hur ett bokslut påverkar bilden av företaget.',
    concepts: ['periodisering', 'värdering', 'avskrivning', 'kassaflöde', 'eget kapital'],
    intro: [
      'Redovisning ska ge en rättvisande bild av företagets ekonomi. Det kräver att intäkter och kostnader hamnar i rätt period.',
      'Kapitlet fördjupar hur värdering och periodisering påverkar resultat och ställning.',
    ],
    parts: [
      {
        heading: '1. Periodisering',
        paragraphs: [
          'Intäkter ska redovisas när de intjänas, inte när betalningen kommer. Kostnader redovisas när de förbrukas.',
          'Förutbetalda kostnader och upplupna intäkter är exempel på poster som flyttar belopp mellan perioder.',
          'Lagerförändring påverkar resultatet: varor som köpts men inte sålts är en tillgång, inte en kostnad.',
          'Fel periodisering ger en missvisande bild av både resultat och ställning.',
        ],
      },
      {
        heading: '2. Värdering',
        paragraphs: [
          'Anläggningstillgångar värderas till anskaffningsvärde minskat med avskrivningar och nedskrivningar.',
          'Varulager värderas enligt lägsta värdets princip: anskaffningsvärde eller nettoförsäljningsvärde, det lägsta av dem.',
          'Fordringar som bedöms osäkra skrivs ned. Att inte göra det överskattar resultatet.',
          'Försiktighetsprincipen innebär att intäkter inte ska överskattas och kostnader inte underskattas.',
        ],
      },
      {
        heading: '3. Avskrivningar',
        paragraphs: [
          'Avskrivning fördelar anskaffningsvärdet över nyttjandeperioden och påverkar resultatet varje år.',
          'Linjär avskrivning ger lika stora belopp varje år. Degressiv avskrivning ger större belopp i början.',
          'Nyttjandeperioden ska bedömas utifrån slitage, teknikutveckling och underhåll.',
          'Avskrivning påverkar inte kassaflödet eftersom betalningen redan skett vid investeringen.',
        ],
      },
      {
        heading: '4. Kassaflöde',
        paragraphs: [
          'Kassaflödesanalysen visar hur verksamheten, investeringar och finansiering påverkat likviditeten.',
          'Ett positivt kassaflöde från verksamheten är ett tecken på att rörelsen bär sig själv.',
          'Stora investeringar kan ge negativt kassaflöde trots god lönsamhet.',
          'Resultat och kassaflöde ska analyseras tillsammans. Enbart vinst säger inte om företaget kan betala sina räkningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: resultatets väg till kassaflödet',
      formula: 'resultat + avskrivningar − lagerökning − fordringsökning + skuldsökning ≈ kassaflöde',
      symbols: [
        { symbol: 'periodisering', meaning: 'hänförande av intäkter och kostnader till rätt period' },
        { symbol: 'nettoförsäljningsvärde', meaning: 'förväntat försäljningspris minus försäljningskostnader' },
        { symbol: 'kassaflöde', meaning: 'förändring av likvida medel under perioden' },
      ],
      note: 'Avskrivningar läggs tillbaka eftersom de är kostnader utan betalning i perioden.',
    },
    process: {
      title: 'Gör ett enkelt bokslut',
      steps: [
        { label: '1. Samla verifikationer', text: 'Kontrollera att alla affärshändelser är bokförda.' },
        { label: '2. Periodisera', text: 'Flytta intäkter och kostnader till rätt period.' },
        { label: '3. Värdera tillgångarna', text: 'Lager, fordringar och anläggningstillgångar ses över.' },
        { label: '4. Beräkna avskrivningar', text: 'Fördela investeringarna över nyttjandeperioden.' },
        { label: '5. Upprätta rapporter', text: 'Resultaträkning, balansräkning och kassaflödesanalys.' },
      ],
      note: 'Bokslutet ska vara spårbart. Varje justering ska ha en verifikation och en motivering.',
    },
    example: {
      title: 'Genomfört exempel: förutbetald hyra',
      steps: [
        { label: '1. Händelsen', text: 'Företaget betalar 120 000 kr i hyra för tolv månader i december.' },
        { label: '2. Felet', text: 'Hela beloppet bokförs som kostnad i december.' },
        { label: '3. Justeringen', text: '110 000 kr förs till förutbetalda kostnader, 10 000 kr stannar som kostnad.' },
        { label: '4. Effekten', text: 'Resultatet blir 110 000 kr högre och tillgångarna ökar lika mycket.' },
        { label: '5. Kontrollen', text: 'Balansräkningen balanserar och nästa år kostnadsförs resterande elva månader.' },
      ],
    },
    misconceptions: [
      { myth: 'Kostnad är samma sak som utbetalning.', correction: 'En kostnad uppstår när resursen förbrukas, vilket kan ske vid annan tidpunkt än betalningen.' },
      { myth: 'Avskrivningar kostar pengar varje år.', correction: 'Avskrivningen fördelar en redan gjord investering och påverkar inte kassan.' },
      { myth: 'Hög vinst betyder god likviditet.', correction: 'Likviditeten beror på när betalningarna sker, inte bara på resultatet.' },
      { myth: 'Lagret kan värderas till försäljningspris.', correction: 'Lagret värderas enligt lägsta värdets princip, inte till förväntat försäljningspris.' },
    ],
    exam: [
      'Kunna förklara periodiseringsprincipen.',
      'Kunna redogöra för lägsta värdets princip.',
      'Kunna beräkna en linjär avskrivning.',
      'Kunna förklara varför avskrivning inte påverkar kassaflödet.',
      'Kunna tolka en enkel kassaflödesanalys.',
      'Kunna bedöma hur en värderingsfråga påverkar resultatet.',
    ],
    inquiry: 'Gör ett bokslut för en förenklad verksamhet och förklara två justeringar du gjort.',
    assessment:
      'Du visar att du kan området när du kan periodisera och värdera poster och förklara effekten på resultat och ställning.',
  },

  'investering-och-finansiering': {
    title: 'Investering och finansiering',
    summary:
      'Kapitlet behandlar investeringskalkylering med återbetalningstid och nuvärde, kapitalkostnad, finansieringsval och riskbedömning.',
    concepts: ['investering', 'återbetalningstid', 'nuvärde', 'kalkylränta', 'risk'],
    intro: [
      'En investering innebär att satsa pengar nu för att få intäkter eller lägre kostnader senare.',
      'Kapitlet visar hur man jämför alternativ och bedömer om en satsning är värd att genomföra.',
    ],
    parts: [
      {
        heading: '1. Investeringens grunder',
        paragraphs: [
          'En investering kännetecknas av att utbetalningen sker nu och nyttan kommer över flera perioder.',
          'Grundinvesteringen är det initiala beloppet. Tillkommande kostnader som installation och utbildning ska räknas in.',
          'Restvärdet är det värde tillgången bedöms ha vid kalkylperiodens slut.',
          'Alla investeringar binder kapital som hade kunnat användas till något annat. Detta är investeringens alternativkostnad.',
        ],
      },
      {
        heading: '2. Återbetalningstid',
        paragraphs: [
          'Återbetalningstiden visar hur lång tid det tar innan inbetalningarna täcker grundinvesteringen.',
          'Metoden är enkel men tar inte hänsyn till vad som händer efter återbetalningen eller till ränta.',
          'Vid val mellan alternativ föredras oftast den kortare återbetalningstiden, eftersom risken då är lägre.',
          'Metoden passar som grov bedömning men bör kompletteras med nuvärdesberäkning.',
        ],
      },
      {
        heading: '3. Nuvärde',
        paragraphs: [
          'Nuvärde innebär att framtida betalningar räknas om till dagens värde med en kalkylränta.',
          'En krona i framtiden är mindre värd än en krona i dag, eftersom pengarna kan placeras eller lånet kosta ränta.',
          'Nettonuvärdet är nuvärdet av alla inbetalningar minus grundinvesteringen. Är det positivt är investeringen lönsam.',
          'Kalkylräntan ska spegla företagets kapitalkostnad och den risk som investeringen innebär.',
        ],
      },
      {
        heading: '4. Finansiering och risk',
        paragraphs: [
          'Finansieringen kan ske med eget kapital, lån eller en kombination. Blandningen påverkar både risk och avkastningskrav.',
          'Hög belåning ger lägre kapitalkostnad men högre finansiell risk eftersom räntor och amorteringar måste betalas.',
          'Känslighetsanalys visar hur mycket utfallet kan försämras innan investeringen blir olönsam.',
          'Ickemonetära faktorer som kvalitet, miljö och arbetsmiljö ska vägas in även om de är svåra att räkna på.',
        ],
      },
    ],
    model: {
      title: 'Modell: nettonuvärde',
      formula: 'NNV = summan av diskonterade inbetalningar − grundinvestering',
      symbols: [
        { symbol: 'kalkylränta', meaning: 'avkastningskrav som används vid diskontering' },
        { symbol: 'restvärde', meaning: 'förväntat värde vid kalkylperiodens slut' },
        { symbol: 'alternativkostnad', meaning: 'värdet av det bästa alternativ man avstår från' },
      ],
      note: 'Positivt nettonuvärde betyder att investeringen ger mer än avkastningskravet, inte att den är riskfri.',
    },
    process: {
      title: 'Bedöm en investering',
      steps: [
        { label: '1. Bestäm grundinvesteringen', text: 'Vilka utbetalningar krävs i början?' },
        { label: '2. Uppskatta inbetalningarna', text: 'Vilka intäkter eller besparingar ger investeringen per år?' },
        { label: '3. Välj kalkylränta', text: 'Vilket avkastningskrav gäller med hänsyn till risk?' },
        { label: '4. Beräkna nyckeltal', text: 'Återbetalningstid och nettonuvärde.' },
        { label: '5. Pröva känsligheten', text: 'Hur mycket kan antagandena försämras innan beslutet ändras?' },
      ],
      note: 'Jämför alltid med alternativet att inte investera eller att välja en annan lösning.',
    },
    example: {
      title: 'Genomfört exempel: ny maskin',
      steps: [
        { label: '1. Grundinvesteringen', text: 'Maskinen kostar 400 000 kr inklusive installation.' },
        { label: '2. Inbetalningarna', text: 'Maskinen sänker kostnaderna med 110 000 kr per år i fem år.' },
        { label: '3. Kalkylräntan', text: 'Företaget kräver 8 procent avkastning.' },
        { label: '4. Återbetalningstiden', text: '400 000 / 110 000 ≈ 3,6 år.' },
        { label: '5. Bedömningen', text: 'Nettonuvärdet är positivt och investeringen genomförs med viss marginal.' },
      ],
    },
    misconceptions: [
      { myth: 'En investering är lönsam om den ger vinst.', correction: 'Lönsamheten bedöms mot avkastningskravet, inte bara mot att intäkterna överstiger kostnaderna.' },
      { myth: 'Återbetalningstid räcker som beslutsunderlag.', correction: 'Metoden bortser från betalningar efter återbetalningen och från ränta.' },
      { myth: 'Lån är alltid dyrare än eget kapital.', correction: 'Eget kapital har också en kostnad i form av avkastningskrav från ägarna.' },
      { myth: 'En investering som är lönsam i kalkylen är alltid rätt.', correction: 'Risk, strategi och ickemonetära faktorer måste vägas in i beslutet.' },
    ],
    exam: [
      'Kunna beräkna återbetalningstid.',
      'Kunna förklara varför framtida betalningar diskonteras.',
      'Kunna tolka ett positivt och ett negativt nettonuvärde.',
      'Kunna förklara vad kalkylräntan ska spegla.',
      'Kunna jämföra eget kapital och lån som finansiering.',
      'Kunna göra en enkel känslighetsanalys.',
    ],
    inquiry: 'Jämför två investeringsalternativ med återbetalningstid och nettonuvärde och motivera ditt val.',
    assessment:
      'Du visar att du kan området när du kan räkna på en investering och motivera beslutet utifrån lönsamhet och risk.',
  },

  'finansiell-analys': {
    title: 'Finansiell analys',
    summary:
      'Kapitlet behandlar nyckeltal för lönsamhet, soliditet och likviditet, jämförelser över tid och hur en årsredovisning läses.',
    concepts: ['lönsamhet', 'soliditet', 'likviditet', 'räntabilitet', 'nyckeltal'],
    intro: [
      'Finansiell analys innebär att tolka räkenskaperna så att de säger något om företagets styrka och utveckling.',
      'Kapitlet visar vilka nyckeltal som används och vad de inte kan säga.',
    ],
    parts: [
      {
        heading: '1. Lönsamhet',
        paragraphs: [
          'Räntabilitet på eget kapital visar avkastningen på ägarnas insatta kapital.',
          'Rörelsemarginal visar hur stor del av omsättningen som blir kvar före finansiella poster.',
          'Bruttomarginal används i handel och visar skillnaden mellan försäljning och varukostnad.',
          'Lönsamhet ska jämföras med avkastningskrav och med branschens nivåer.',
        ],
      },
      {
        heading: '2. Soliditet och skuldsättning',
        paragraphs: [
          'Soliditet visar eget kapital i förhållande till totala tillgångar. Ju högre soliditet, desto större motståndskraft.',
          'Skuldsättningsgrad visar skulder i förhållande till eget kapital och används för att bedöma finansiell risk.',
          'Hög skuldsättning kan ge hög avkastning i goda tider men slår hårt vid sämre resultat.',
          'Räntetäckningsgrad visar hur många gånger rörelseresultatet täcker räntekostnaderna.',
        ],
      },
      {
        heading: '3. Likviditet',
        paragraphs: [
          'Kassalikviditet jämför omsättningstillgångar utan lager med kortfristiga skulder.',
          'Balanslikviditet inkluderar lagret och ger en något mindre strikt bild.',
          'Ett företag kan vara lönsamt men ändå få betalningsproblem om kundfordringar dröjer.',
          'Kapitalbindning i lager och kundfordringar är ofta den största orsaken till likviditetsproblem i små företag.',
        ],
      },
      {
        heading: '4. Läsa en årsredovisning',
        paragraphs: [
          'Förvaltningsberättelsen beskriver verksamheten och viktiga händelser under året.',
          'Noterna förklarar värderingsprinciper och specificerar poster i rapporterna.',
          'Revisionsberättelsen visar om revisorn tillstyrker eller har invändningar.',
          'Jämförelse över flera år ger en bild av trenden, vilket en enskild siffra aldrig kan ge.',
        ],
      },
    ],
    model: {
      title: 'Modell: nyckeltalens tre områden',
      formula: 'lönsamhet + soliditet + likviditet = finansiell ställning',
      symbols: [
        { symbol: 'räntabilitet', meaning: 'resultat i förhållande till insatt kapital' },
        { symbol: 'soliditet', meaning: 'eget kapital dividerat med totala tillgångar' },
        { symbol: 'kassalikviditet', meaning: 'omsättningstillgångar utan lager dividerat med kortfristiga skulder' },
      ],
      note: 'Nyckeltal ska tolkas tillsammans. Hög lönsamhet med svag likviditet är en vanlig och farlig kombination.',
    },
    process: {
      title: 'Analysera ett företags räkenskaper',
      steps: [
        { label: '1. Läs helheten', text: 'Vad gör företaget, och vad säger förvaltningsberättelsen?' },
        { label: '2. Beräkna nyckeltal', text: 'Lönsamhet, soliditet och likviditet för minst tre år.' },
        { label: '3. Jämför', text: 'Jämför med branschen och med företagets egna mål.' },
        { label: '4. Sök förklaringar', text: 'Vilka händelser förklarar förändringarna?' },
        { label: '5. Bedöm', text: 'Vilka risker och möjligheter visar siffrorna?' },
      ],
      note: 'En siffra utan jämförelse säger nästan ingenting. Trend och sammanhang avgör tolkningen.',
    },
    example: {
      title: 'Genomfört exempel: två butiker',
      steps: [
        { label: '1. Butik A', text: 'Omsättning 4 miljoner, vinst 200 000 kr och soliditet 45 procent.' },
        { label: '2. Butik B', text: 'Omsättning 6 miljoner, vinst 240 000 kr och soliditet 12 procent.' },
        { label: '3. Lönsamheten', text: 'Butik A har högre marginal, butik B högre vinst i kronor.' },
        { label: '4. Risken', text: 'Butik B är känsligare eftersom skulderna är stora.' },
        { label: '5. Bedömningen', text: 'Butik A har starkare ställning, medan B behöver förbättra marginalen.' },
      ],
    },
    misconceptions: [
      { myth: 'Hög omsättning betyder god lönsamhet.', correction: 'Omsättning är intäkter före kostnader. Lönsamheten beror på marginalen.' },
      { myth: 'Soliditet och likviditet är samma sak.', correction: 'Soliditet gäller finansiering på lång sikt, likviditet förmågan att betala på kort sikt.' },
      { myth: 'Ett nyckeltal ger ett objektivt svar.', correction: 'Nyckeltal bygger på redovisningens värderingar och måste tolkas i sitt sammanhang.' },
      { myth: 'Revisionsberättelsen garanterar att företaget mår bra.', correction: 'Revisorn granskar redovisningen, inte företagets framtidsutsikter.' },
    ],
    exam: [
      'Kunna beräkna soliditet och förklara vad den visar.',
      'Kunna beräkna rörelsemarginal.',
      'Kunna skilja på kassalikviditet och balanslikviditet.',
      'Kunna förklara räntetäckningsgrad.',
      'Kunna läsa en årsredovisnings viktigaste delar.',
      'Kunna jämföra två företag utifrån nyckeltal.',
    ],
    inquiry: 'Hämta en årsredovisning och beräkna tre nyckeltal för två år. Förklara förändringen.',
    assessment:
      'Du visar att du kan området när du kan beräkna nyckeltal och dra rimliga slutsatser om företagets ställning.',
  },

  'styrning-och-verksamhetsutveckling': {
    title: 'Styrning och verksamhetsutveckling',
    summary:
      'Kapitlet behandlar budgetering, avvikelseanalys, prestationsmätning, kvalitetsarbete och hur strategi omsätts i handling.',
    concepts: ['budget', 'avvikelse', 'nyckeltal', 'kvalitet', 'strategi'],
    intro: [
      'Styrning handlar om att få en organisation att röra sig mot samma mål med hjälp av planer, mätning och uppföljning.',
      'Kapitlet visar hur budgetar och nyckeltal används och vilka risker som följer med att mäta.',
    ],
    parts: [
      {
        heading: '1. Budget som styrmedel',
        paragraphs: [
          'Budgeten omvandlar mål till siffror för intäkter, kostnader och volymer.',
          'En rullande budget uppdateras löpande och ger bättre framförhållning än en årsbudget.',
          'Budgetering kan stjäla tid och ge tunnelseende om den blir för detaljerad.',
          'Budgeten ska följas upp mot utfall, annars fungerar den bara som en prognos.',
        ],
      },
      {
        heading: '2. Avvikelseanalys',
        paragraphs: [
          'En avvikelse är skillnaden mellan budget och utfall. Den kan vara positiv eller negativ.',
          'Volymavvikelse uppstår när mängden såld vara skiljer sig från planen. Prisavvikelse när priset skiljer sig.',
          'Kostnadsavvikelser analyseras genom att jämföra pris per enhet och förbrukad mängd.',
          'Analysen ska leda till åtgärd. Att bara konstatera avvikelsen förändrar ingenting.',
        ],
      },
      {
        heading: '3. Mätning och beteende',
        paragraphs: [
          'Nyckeltal styr beteende. Det som mäts blir ofta det som prioriteras.',
          'Om bara kvantitet mäts kan kvaliteten sjunka. Därför behövs både finansiella och icke-finansiella mått.',
          'Balanserad styrning kombinerar ekonomi, kund, process och lärande.',
          'Mål ska vara möjliga att påverka för dem som mäts. Annars skapas frustration i stället för förbättring.',
        ],
      },
      {
        heading: '4. Kvalitet och utveckling',
        paragraphs: [
          'Kvalitetsarbete handlar om att minska variation och fel, inte bara om att kontrollera i efterhand.',
          'Ständiga förbättringar bygger på att medarbetarna ser problem tidigt och får mandat att åtgärda dem.',
          'Kundnöjdhet och återköp är viktiga mått eftersom de påverkar lönsamheten på lång sikt.',
          'Strategi blir verklighet först när den bryts ned i aktiviteter med ansvarig person och tidplan.',
        ],
      },
    ],
    model: {
      title: 'Modell: styrkedjan',
      formula: 'mål → budget → genomförande → uppföljning → åtgärd',
      symbols: [
        { symbol: 'avvikelse', meaning: 'skillnad mellan planerat och faktiskt utfall' },
        { symbol: 'volymavvikelse', meaning: 'avvikelse som beror på såld mängd' },
        { symbol: 'balanserad styrning', meaning: 'mätning av flera perspektiv samtidigt' },
      ],
      note: 'Utan åtgärd stannar styrkedjan vid en rapport. Uppföljning ska leda till beslut.',
    },
    process: {
      title: 'Gör en avvikelseanalys',
      steps: [
        { label: '1. Jämför', text: 'Vilka poster avviker och hur mycket?' },
        { label: '2. Dela upp orsaken', text: 'Beror avvikelsen på volym, pris eller förbrukning?' },
        { label: '3. Bedöm betydelsen', text: 'Är avvikelsen tillfällig eller en trend?' },
        { label: '4. Föreslå åtgärd', text: 'Vad ska ändras, av vem och när?' },
        { label: '5. Följ upp igen', text: 'Fick åtgärden effekt?' },
      ],
      note: 'Små avvikelser som upprepas varje månad är ofta ett tecken på att budgeten bygger på fel antaganden.',
    },
    example: {
      title: 'Genomfört exempel: en restaurang',
      steps: [
        { label: '1. Jämförelsen', text: 'Livsmedelskostnaden är 4 procentenheter högre än budget.' },
        { label: '2. Orsaken', text: 'Priset på råvaror har stigit och svinnet har ökat.' },
        { label: '3. Betydelsen', text: 'Prisökningen är bestående medan svinnet kan åtgärdas.' },
        { label: '4. Åtgärden', text: 'Ny meny med säsongens råvaror och rutin för svinnmätning.' },
        { label: '5. Uppföljningen', text: 'Kostnaden sjunker två procentenheter nästa kvartal.' },
      ],
    },
    misconceptions: [
      { myth: 'Budgeten är ett löfte om framtiden.', correction: 'Budgeten är en plan byggd på antaganden. Avvikelser är förväntade och ska analyseras.' },
      { myth: 'Det som mäts blir alltid bättre.', correction: 'Det som mäts prioriteras, men andra värden kan samtidigt försämras.' },
      { myth: 'Kvalitet kostar alltid mer.', correction: 'Färre fel och mindre omarbete sänker ofta kostnaderna över tid.' },
      { myth: 'Strategi är samma sak som en vision.', correction: 'Strategi är valet av väg och prioriteringar. Visionen beskriver målet.' },
    ],
    exam: [
      'Kunna förklara budgetens roll i styrningen.',
      'Kunna skilja på volym- och prisavvikelse.',
      'Kunna föreslå åtgärder utifrån en avvikelse.',
      'Kunna förklara risken med ensidig mätning.',
      'Kunna beskriva grunderna i kvalitetsarbete.',
      'Kunna bryta ned ett mål i aktiviteter med ansvar.',
    ],
    inquiry: 'Gör en avvikelseanalys för en verksamhet du känner till och föreslå två åtgärder.',
    assessment:
      'Du visar att du kan området när du kan analysera en avvikelse och föreslå en åtgärd som går att följa upp.',
  },
};

export const foretagsekonomi2Chapters = Object.entries(foretagsekonomi2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
