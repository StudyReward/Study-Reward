// Biologi – nivå 2 (Gy25) med färdigskrivna kapitel.
//
// Kapitel 1 behandlar cellandning och fotosyntes på molekylär nivå. Därefter
// följer cellreglering, genetik, evolution, ekologi, beteende och bioteknik.

export const biologi2 = {
  'cellandning-och-fotosyntes': {
    title: 'Cellandning och fotosyntes',
    summary:
      'Kapitlet går igenom glykolys, citronsyracykeln, elektrontransportkedjan, fotosyntesens ljusreaktioner och kalvincykeln – och hur processerna är kopplade.',
    concepts: ['glykolys', 'citronsyracykel', 'ATP-syntes', 'ljusreaktion', 'kalvincykel'],
    intro: [
      'Cellandning och fotosyntes är två sidor av samma energiflöde. Fotosyntesen lagrar solenergi i kemiska bindningar, cellandningen frigör energin igen.',
      'Kapitlet beskriver båda processerna steg för steg på cellnivå och förklarar varför de sker i olika organeller men hänger samman i ett kretslopp.',
      'Målet är att du ska kunna följa energi och materia genom processerna, inte bara återge summerade reaktionsformler.',
    ],
    parts: [
      {
        heading: '1. Cellandningens översikt och glykolys',
        paragraphs: [
          'Cellandningen delas in i glykolys, citronsyracykel och elektrontransportkedja. Glykolysen sker i cytoplasman och kräver inget syre, medan de två senare stegen sker i mitokondrien.',
          'I glykolysen spjälks glukos i två trekolmolekyler och netto bildas 2 ATP och 2 NADH. Processen är en serie enzymstyrda reaktioner, inte en enda reaktion.',
          'Glykolysen är gemensam för nästan alla organismer, vilket tyder på att den är evolutionärt gammal. Även vid syrebrist kan cellen få viss energi via glykolys och jäsning.',
        ],
      },
      {
        heading: '2. Citronsyracykeln och elektrontransportkedjan',
        paragraphs: [
          'I citronsyracykeln bryts acetyl-CoA ned och koldioxid frigörs. Samtidigt bildas NADH, FADH₂ och en liten mängd ATP.',
          'NADH och FADH₂ lämnar elektroner till elektrontransportkedjan i mitokondriens inre membran. Elektronerna förs vidare mellan proteinkomplex och energi används för att pumpa vätejoner.',
          'Vätejonerna strömmar tillbaka genom ATP-syntas, som bildar ATP. Syre fungerar som slutlig elektronacceptor och bildar vatten. Utan syre stannar kedjan.',
        ],
      },
      {
        heading: '3. Fotosyntesens ljusreaktioner',
        paragraphs: [
          'Ljusreaktionerna sker i kloroplasternas tylakoider. Klorofyll absorberar ljusenergi och exciterar elektroner i fotosystemen.',
          'Vatten spjälks och frigör elektroner, vätejoner och syre. Elektronerna förs genom en transportkedja som driver pumpning av vätejoner och bildning av ATP.',
          'Elektronerna slutar i NADP⁺, som reduceras till NADPH. ATP och NADPH är kortvariga energibärare som används i nästa steg.',
        ],
      },
      {
        heading: '4. Kalvincykeln och kolbindning',
        paragraphs: [
          'Kalvincykeln sker i stroman och kräver ingen ljusenergi direkt, men är beroende av ATP och NADPH från ljusreaktionerna.',
          'Enzymet RuBisCO binder koldioxid till en femkolmolekyl. Produkten omvandlas i flera steg och kan användas för att bygga glukos.',
          'För varje glukosmolekyl krävs sex varv i cykeln. RuBisCO är ett av jordens vanligaste proteiner men också långsamt och kan felaktigt binda syre.',
        ],
      },
      {
        heading: '5. Processernas koppling',
        paragraphs: [
          'Fotosyntes och cellandning är motsatta i fråga om materia: den ena binder koldioxid och bildar syre, den andra förbrukar syre och bildar koldioxid.',
          'Energin flödar däremot bara åt ett håll. Ljusenergi lagras som kemisk energi i organiskt material och lämnar till slut systemet som värme.',
          'Växter cellandas också själva, dygnet runt. Netto bildas syre bara när fotosyntesen är större än cellandningen, vilket kräver tillräckligt ljus.',
        ],
      },
    ],
    model: {
      title: 'Modell: summerade reaktioner',
      formula: 'fotosyntes: 6 CO₂ + 6 H₂O + ljus → C₆H₁₂O₆ + 6 O₂        cellandning: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energi',
      symbols: [
        { symbol: 'ATP', meaning: 'cellens direkta energivaluta' },
        { symbol: 'NADH/NADPH', meaning: 'bärare av elektroner och väte' },
        { symbol: 'RuBisCO', meaning: 'enzym som binder koldioxid i kalvincykeln' },
        { symbol: 'tylakoid', meaning: 'membranstruktur i kloroplasten där ljusreaktionerna sker' },
      ],
      note: 'De summerade formlerna visar nettobalansen. De säger inget om delstegen, energiförlusterna eller regleringen av processerna.',
    },
    process: {
      title: 'Följ energin genom fotosyntes och cellandning',
      steps: [
        { label: '1. Ljusinfångning', text: 'Klorofyll absorberar ljus och exciterar elektroner i fotosystem II.' },
        { label: '2. Elektronflöde', text: 'Elektroner transporteras genom kedjan och driver pumpning av vätejoner.' },
        { label: '3. ATP och NADPH', text: 'Vätejonerna driver ATP-syntas, och NADP⁺ reduceras till NADPH.' },
        { label: '4. Kolfixering', text: 'Kalvincykeln använder ATP och NADPH för att bygga socker av koldioxid.' },
        { label: '5. Energifrigöring', text: 'I cellandningen bryts sockret ned och elektronerna driver ATP-bildning i mitokondrien.' },
      ],
      note: 'ATP bildas i båda processerna men på olika sätt: i kloroplasten med ljusenergi, i mitokondrien med kemisk energi från glukos.',
    },
    example: {
      title: 'Genomräknat exempel: syre och koldioxid i balans',
      steps: [
        { label: '1. Utgå från formlerna', text: 'Fotosyntesen förbrukar 6 CO₂ per glukos, cellandningen bildar 6 CO₂ per glukos.' },
        { label: '2. Netto vid hög ljusintensitet', text: 'Överskjutande fotosyntes ger netto upptag av koldioxid och netto bildning av syre.' },
        { label: '3. Netto i mörker', text: 'Utan ljus sker bara cellandning, vilket ger netto upptag av syre och utsläpp av koldioxid.' },
        { label: '4. Slutsats', text: 'Växtens nettobalans beror på förhållandet mellan de två processernas hastigheter, inte på att den ena skulle vara frånvarande.' },
      ],
    },
    misconceptions: [
      { myth: 'Fotosyntesen sker bara på dagen och cellandningen bara på natten.', correction: 'Cellandningen pågår hela tiden. Fotosyntesen kräver ljus, men cellandningen fortsätter även i ljus.' },
      { myth: 'Växter tar bara upp syre och avger koldioxid.', correction: 'Växter både producerar och förbrukar syre. Nettot beror på ljus, temperatur och växtens tillväxt.' },
      { myth: 'Kalvincykeln kallas mörkerreaktionen och kräver mörker.', correction: 'Cykeln kräver inte mörker men är beroende av ATP och NADPH från ljusreaktionerna. Därför avstannar den i mörker.' },
      { myth: 'Cellandning sker bara i mitokondrien.', correction: 'Glykolysen sker i cytoplasman. Mitokondrien ansvarar för citronsyracykeln och elektrontransportkedjan.' },
    ],
    exam: [
      'Kunna beskriva glykolysens roll och produkter.',
      'Kunna redogöra för citronsyracykeln och elektrontransportkedjan.',
      'Kunna förklara hur ATP bildas i mitokondrien.',
      'Kunna beskriva ljusreaktionerna i fotosyntesen.',
      'Kunna förklara kolfixering i kalvincykeln.',
      'Kunna resonera om kopplingen mellan fotosyntes och cellandning.',
    ],
    inquiry: 'Mät syreproduktionen hos en vattenväxt vid olika ljusintensiteter och förklara kurvans utseende.',
    assessment:
      'Du visar att du kan området när du kan följa elektroner och energi genom båda processerna och förklara hur delstegen hänger samman.',
  },

  'cellens-reglering-och-signalering': {
    title: 'Cellens reglering, signalering och celldelning',
    summary:
      'Kapitlet behandlar cellcykeln, kontrollpunkter, signalering via receptorer och hur genuttryck styr differentiering.',
    concepts: ['cellcykel', 'kontrollpunkt', 'receptor', 'signaltransduktion', 'differentiering'],
    intro: [
      'En cell måste dela sig vid rätt tillfälle och sluta dela sig när det inte behövs. Regleringen sker genom kontrollpunkter i cellcykeln och signaler från omgivningen.',
      'Kapitlet kopplar samman celldelning, signalering och genuttryck och visar vad som händer när regleringen sviktar.',
    ],
    parts: [
      {
        heading: '1. Cellcykeln och dess kontrollpunkter',
        paragraphs: [
          'Cellcykeln består av interfas med G1, S och G2 samt mitos. I S-fasen kopieras DNA, och i mitosen fördelas kromosomerna till två dotterceller.',
          'Vid kontrollpunkterna prövas att DNA är intakt och att kromosomerna är korrekt fästa vid spoltrådarna. Är något fel stoppas cykeln tills felet reparerats.',
          'Regleringen sker med cykliner och cyklinberoende kinaser, proteiner som fosforylerar andra proteiner och därmed startar nästa fas.',
        ],
      },
      {
        heading: '2. Signalering mellan celler',
        paragraphs: [
          'Celler tar emot signaler via receptorer i membranet eller inuti cellen. En signalmolekyl binder till receptorn och startar en kedja av reaktioner, signaltransduktion.',
          'Signaltransduktionen kan förstärka signalen och leda till att gener aktiveras eller att enzymer sätts igång. Därför räcker ofta en mycket liten mängd hormon för att ge stor effekt.',
          'Signaler kan verka lokalt, som tillväxtfaktorer mellan närliggande celler, eller via blodet som hormoner. Cellen svarar bara om den har rätt receptor.',
        ],
      },
      {
        heading: '3. Differentiering och genuttryck',
        paragraphs: [
          'Alla celler i en organism har i princip samma arvsmassa men olika funktion. Skillnaden uppstår genom att olika gener uttrycks.',
          'Transkriptionsfaktorer binder till DNA och påverkar om en gen läses av. Kombinationen av faktorer avgör cellens identitet och vilka proteiner den tillverkar.',
          'Epigenetiska förändringar, som DNA-metylering och histonmodifiering, kan påverka genuttrycket utan att sekvensen ändras och kan ärvas vid celldelning.',
        ],
      },
      {
        heading: '4. När regleringen sviktar',
        paragraphs: [
          'Cancer uppstår när gener som styr cellcykeln förändras. Onkogener kan driva på delningen, medan tumörsuppressorgener normalt bromsar den.',
          'Om båda kopiorna av en tumörsuppressorgen skadas, eller om en onkogen aktiveras, kan cellen dela sig okontrollerat. Flera mutationer krävs oftast innan en tumör bildas.',
          'Behandling mot cancer riktar sig ofta mot snabbt delande celler eller mot specifika signalvägar. Det förklarar både effekten och en del biverkningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: cellcykelns faser',
      formula: 'G1 → S → G2 → M → ny G1',
      symbols: [
        { symbol: 'G1', meaning: 'cellen växer och förbereder DNA-kopiering' },
        { symbol: 'S', meaning: 'DNA kopieras' },
        { symbol: 'G2', meaning: 'kontroll och förberedelse inför delning' },
        { symbol: 'M', meaning: 'mitos och celldelning' },
      ],
      note: 'Kontrollpunkterna är inte bara tekniska stopp. De avgör om en cell ska dela sig, vila eller genomgå programmerad celldöd.',
    },
    process: {
      title: 'Analysera ett signaleringsförlopp',
      steps: [
        { label: '1. Identifiera signalen', text: 'Vilken molekyl eller faktor sänder signalen?' },
        { label: '2. Hitta receptorn', text: 'Finns receptorn på cellen och i så fall var?' },
        { label: '3. Följ kedjan', text: 'Vilka proteiner aktiveras och hur förstärks signalen?' },
        { label: '4. Bestäm svaret', text: 'Ändras genuttryck, enzymaktivitet eller celldelning?' },
        { label: '5. Bedöm störningar', text: 'Vad händer om en del i kedjan är muterad eller blockerad?' },
      ],
      note: 'En cell utan receptor kan inte svara på signalen, även om signalmolekylen finns i blodet.',
    },
    example: {
      title: 'Genomräknat exempel: tillväxtfaktor och celldelning',
      steps: [
        { label: '1. Utgå från situationen', text: 'En vävnad behöver ersätta skadade celler.' },
        { label: '2. Signalen', text: 'Närliggande celler frisätter en tillväxtfaktor som binder till receptorer på stamceller.' },
        { label: '3. Kedjan', text: 'Receptorn aktiverar en signalväg som leder till att cellcykeln startar.' },
        { label: '4. Svaret', text: 'Cellerna delar sig tills vävnaden är reparerad, då signalen upphör och delningen avstannar.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla celler delar sig hela tiden.', correction: 'De flesta celler vilar i G0. Delning sker bara när signaler och kontrollpunkter tillåter det.' },
      { myth: 'Differentiering beror på att cellen förlorar gener.', correction: 'Cellerna behåller sin arvsmassa. Skillnaden ligger i vilka gener som uttrycks.' },
      { myth: 'En enda mutation räcker för att ge cancer.', correction: 'Oftast krävs flera skador i gener som reglerar cellcykel och DNA-reparation.' },
      { myth: 'Signalmolekyler verkar på alla celler.', correction: 'Bara celler med rätt receptor svarar. Därför kan samma hormon ge olika effekt i olika vävnader.' },
    ],
    exam: [
      'Kunna beskriva cellcykelns faser.',
      'Kunna förklara kontrollpunkternas funktion.',
      'Kunna redogöra för signaltransduktion.',
      'Kunna förklara hur genuttryck styr differentiering.',
      'Kunna beskriva epigenetiska förändringar.',
      'Kunna resonera om hur reglerfel kan leda till cancer.',
    ],
    inquiry: 'Jämför cellcykelns längd i olika vävnader och resonera om varför delningstakten skiljer sig.',
    assessment:
      'Du visar att du kan området när du kan koppla signaler, kontrollpunkter och genuttryck till cellens beteende.',
  },

  'genetik-och-nedarvning': {
    title: 'Genetik och nedärvning',
    summary:
      'Kapitlet behandlar meios, Mendels lagar, korsningsscheman, olika nedärvningsmönster och DNA-tekniska metoder.',
    concepts: ['meios', 'allel', 'genotyp', 'fenotyp', 'könbunden nedärvning'],
    intro: [
      'Genetik handlar om hur egenskaper förs vidare mellan generationer. Meios skapar variation, och kombinationen av alleler avgör fenotypen.',
      'Kapitlet tränar korsningsscheman och visar hur nedärvning kan analyseras i familjer och populationer.',
    ],
    parts: [
      {
        heading: '1. Meios och genetisk variation',
        paragraphs: [
          'I meios bildas könsceller med halverat kromosomantal. Före delningen har DNA kopierats, och kromosomerna kan byta segment med varandra i överkorsning.',
          'Överkorsning och den slumpmässiga fördelningen av kromosomer ger nya kombinationer av alleler. Det är grunden för den variation som naturligt urval verkar på.',
          'Till skillnad från mitos ger meios fyra genetiskt olika celler. Det är avgörande för att avkomman inte ska bli identisk med föräldern.',
        ],
      },
      {
        heading: '2. Mendels lagar och korsningsscheman',
        paragraphs: [
          'Mendels första lag säger att de två allelerna för en egenskap separeras vid bildningen av könsceller. Varje könscell får alltså bara en av dem.',
          'Andra lagen säger att gener för olika egenskaper ärvs oberoende av varandra, förutsatt att de sitter på olika kromosomer.',
          'Ett korsningsschema visar vilka kombinationer som kan bildas. Vid korsning mellan två heterozygoter blir förhållandet 3:1 i fenotyp om en allel är helt dominant.',
        ],
      },
      {
        heading: '3. Nedärvningsmönster',
        paragraphs: [
          'Autosomal dominant nedärvning syns i varje generation, medan autosomal recessiv nedärvning kan hoppa över generationer om bärare är friska.',
          'Könbunden nedärvning gäller gener på X-kromosomen. Pojkar har bara en X-kromosom och drabbas därför oftare av recessiva X-bundna sjukdomar.',
          'Vid ofullständig dominans blir fenotypen en blandning, och vid kodominans uttrycks båda allelerna samtidigt. Många egenskaper styrs dessutom av flera gener och av miljön.',
        ],
      },
      {
        heading: '4. DNA-teknik och släktskap',
        paragraphs: [
          'Med PCR kan en kort DNA-sekvens kopieras upp till många miljoner kopior. Metoden används vid sjukdomsdiagnostik, brottsutredningar och forskning.',
          'Gelelektrofores separerar DNA-fragment efter storlek, och sekvensering bestämmer ordningen av baser. Det gör det möjligt att jämföra individer och arter.',
          'Genteknik som CRISPR kan ändra arvsmassan exakt. Tekniken ger stora möjligheter men kräver etiska överväganden om bland annat säkerhet och ärftliga förändringar.',
        ],
      },
    ],
    model: {
      title: 'Modell: korsningsschema',
      formula: 'Aa × Aa → 1 AA : 2 Aa : 1 aa → 3 : 1 i fenotyp',
      symbols: [
        { symbol: 'A', meaning: 'dominant allel' },
        { symbol: 'a', meaning: 'recessiv allel' },
        { symbol: 'genotyp', meaning: 'individens kombination av alleler' },
        { symbol: 'fenotyp', meaning: 'den egenskap som syns' },
      ],
      note: 'Sannolikheten för en genotyp är inte samma sak som andelen i en liten familj. Sannolikheten gäller förväntade förhållanden vid många avkommor.',
    },
    process: {
      title: 'Lös en genetisk korsningsuppgift',
      steps: [
        { label: '1. Bestäm genotyperna', text: 'Utgå från föräldrarnas fenotyp och tidigare avkomma.' },
        { label: '2. Skriv könscellerna', text: 'Vilka alleler kan varje förälder ge?' },
        { label: '3. Rita korsningsschemat', text: 'Kombinera allelerna och fyll i alla rutor.' },
        { label: '4. Räkna förhållandet', text: 'Sammanställ genotyper och fenotyper i förhållanden eller procent.' },
        { label: '5. Tolka', text: 'Koppla resultatet till nedärvningsmönster och bedöm om det är rimligt.' },
      ],
      note: 'Kopplade gener följer inte Mendels andra lag. Då måste korsningsschemat justeras efter var generna sitter.',
    },
    example: {
      title: 'Genomräknat exempel: korsning mellan heterozygoter',
      steps: [
        { label: '1. Utgå från föräldrarna', text: 'Båda föräldrarna har genotypen Aa, där A ger svart päls och a ger vit.' },
        { label: '2. Könsceller', text: 'Varje förälder kan ge A eller a, med sannolikheten 50 procent vardera.' },
        { label: '3. Korsningsschema', text: 'Rutorna ger AA, Aa, Aa och aa.' },
        { label: '4. Resultat', text: 'Fenotyperna blir 3 svarta och 1 vit, alltså 75 procent respektive 25 procent.' },
      ],
    },
    misconceptions: [
      { myth: 'En dominant allel är vanligast i populationen.', correction: 'Dominans beskriver hur allelen uttrycks, inte hur vanlig den är. En recessiv allel kan vara vanligare.' },
      { myth: 'Recessiva egenskaper försvinner när de inte syns.', correction: 'Recessiva alleler kan bäras vidare av heterozygoter och komma till uttryck i nästa generation.' },
      { myth: 'Pojkar ärver X-bundna sjukdomar från sin pappa.', correction: 'Pojkar får sin X-kromosom från mamman. Därför ärvs X-bundna recessiva sjukdomar via modern.' },
      { myth: 'Alla egenskaper styrs av en enda gen.', correction: 'Många egenskaper är polygena och påverkas dessutom av miljön.' },
    ],
    exam: [
      'Kunna förklara hur meios ger genetisk variation.',
      'Kunna använda ett korsningsschema.',
      'Kunna skilja på genotyp och fenotyp.',
      'Kunna beskriva autosomalt och könbundet arv.',
      'Kunna förklara ofullständig dominans och kodominans.',
      'Kunna redogöra för PCR, elektrofores och sekvensering.',
    ],
    inquiry: 'Undersök nedärvningen av en egenskap i en familj och bedöm vilket nedärvningsmönster som passar.',
    assessment:
      'Du visar att du kan området när du kan ställa upp en korsning, tolka förhållandet och koppla resultatet till rätt nedärvningsmönster.',
  },

  'evolution-och-populationsgenetik': {
    title: 'Evolution och populationsgenetik',
    summary:
      'Kapitlet behandlar allelfrekvenser, urvalsformer, genetisk drift, artbildning och samevolution.',
    concepts: ['allelfrekvens', 'urval', 'genetisk drift', 'artbildning', 'samevolution'],
    intro: [
      'Evolution kan mätas som förändring i allelfrekvenser i en population över tid. Det gör det möjligt att kvantifiera urval och slump.',
      'Kapitlet fördjupar urvalsmekanismerna och visar hur små populationer påverkas av slumpmässiga förändringar.',
    ],
    parts: [
      {
        heading: '1. Allelfrekvenser och Hardy-Weinberg',
        paragraphs: [
          'I en population kan frekvensen av en allel beräknas ur antalet individer med olika genotyper. Frekvensen är andelen av alla alleler som är av en viss typ.',
          'Hardy-Weinberg-principen beskriver ett ideal där allelfrekvenserna är konstanta. Det kräver bland annat stor population, slumpmässig parning och inget urval.',
          'Verkliga populationer avviker oftast från jämvikten. Avvikelsen är ett mått på att urval, drift eller migration påverkar populationen.',
        ],
      },
      {
        heading: '2. Urvalsformer',
        paragraphs: [
          'Riktat urval gynnar ena extremen av en egenskap, till exempel längre näbbar när födan ändras. Stabiliserande urval gynnar medelvärdet och motverkar extremvärden.',
          'Disruptivt urval gynnar båda extremerna och missgynnar medelvärdet. Det kan leda till att en population delas i två grupper.',
          'Sexuellt urval gynnar egenskaper som ökar chansen att få partner, även om de kan minska överlevnaden. Det förklarar påfågelns stjärt och hjortens horn.',
        ],
      },
      {
        heading: '3. Genetisk drift',
        paragraphs: [
          'Genetisk drift är slumpmässiga förändringar i allelfrekvenser. Den blir starkare i små populationer, där enstaka individers fortplantning får stort genomslag.',
          'En flaskhals uppstår när en population minskar kraftigt och sedan växer igen. Mycket av variationen förloras, och kvarvarande alleler blir slumpmässigt fördelade.',
          'Founder-effekten inträffar när några få individer bildar en ny population. Den nya populationen får då en annan allelfrekvens än ursprunget, oberoende av urval.',
        ],
      },
      {
        heading: '4. Artbildning och samevolution',
        paragraphs: [
          'Allopatrisk artbildning sker när populationer isoleras geografiskt. Sympatrisk artbildning kan ske inom samma område genom polyploidi eller starkt avvikande urval.',
          'Reproduktiv isolering kan uppstå genom skillnader i parningstid, beteende eller genom oförenliga kromosomtal. Först då kan populationerna utvecklas till separata arter.',
          'Samevolution innebär att två arter ömsesidigt påverkar varandras evolution, som blommor och pollinerare. Ett nära samspel kan ge mycket specialiserade anpassningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: allelfrekvens',
      formula: 'p + q = 1        p = frekvens av allel A, q = frekvens av allel a',
      symbols: [
        { symbol: 'p', meaning: 'frekvensen av den dominanta allelen' },
        { symbol: 'q', meaning: 'frekvensen av den recessiva allelen' },
        { symbol: 'drift', meaning: 'slumpmässig förändring av allelfrekvenser' },
        { symbol: 'flaskhals', meaning: 'kraftig minskning som minskar variationen' },
      ],
      note: 'Frekvenser är andelar och summerar till 1. De anger inte hur många individer som bär en allel, utan hur vanlig den är bland alla alleler.',
    },
    process: {
      title: 'Analysera evolution i en population',
      steps: [
        { label: '1. Bestäm allelfrekvenserna', text: 'Räkna ut hur vanliga allelerna är i populationen.' },
        { label: '2. Identifiera möjliga krafter', text: 'Urval, drift, migration eller mutation?' },
        { label: '3. Välj urvalsform', text: 'Är urvalet riktat, stabiliserande eller disruptivt?' },
        { label: '4. Bedöm populationsstorleken', text: 'Små populationer påverkas mer av slump och inavel.' },
        { label: '5. Slutsats', text: 'Förklara förväntad förändring och vilka data som skulle kunna pröva den.' },
      ],
      note: 'En förändring i allelfrekvens kan bero på både urval och drift. Data från flera generationer krävs ofta för att skilja dem.',
    },
    example: {
      title: 'Genomräknat exempel: allelfrekvens i en population',
      steps: [
        { label: '1. Utgå från populationen', text: '100 individer: 30 AA, 50 Aa och 20 aa. Varje individ har två alleler.' },
        { label: '2. Räkna allelerna', text: 'A: 30 · 2 + 50 = 110. a: 20 · 2 + 50 = 90. Totalt 200 alleler.' },
        { label: '3. Beräkna frekvenserna', text: 'p = 110/200 = 0,55 och q = 90/200 = 0,45.' },
        { label: '4. Kontroll', text: 'p + q = 1,0. Frekvenserna är rimliga och summan stämmer.' },
      ],
    },
    misconceptions: [
      { myth: 'Evolution leder alltid till bättre anpassning.', correction: 'Evolution anpassar till rådande miljö. Ändras miljön kan tidigare fördelar bli nackdelar.' },
      { myth: 'Genetisk drift är ett urval.', correction: 'Drift är slumpmässig. Urval är inte slumpmässigt utan kopplat till egenskapernas betydelse för fortplantningen.' },
      { myth: 'En art kan uppstå av en enda individ.', correction: 'Artbildning sker i populationer. En enskild individ kan inte fortplanta sig med sig själv.' },
      { myth: 'Allelfrekvenser är konstanta om ingen mutation sker.', correction: 'Urval, drift och migration kan ändra frekvenserna även utan nya mutationer.' },
    ],
    exam: [
      'Kunna beräkna allelfrekvenser ur genotyper.',
      'Kunna beskriva Hardy-Weinberg-principens förutsättningar.',
      'Kunna skilja på riktat, stabiliserande och disruptivt urval.',
      'Kunna förklara genetisk drift och flaskhals.',
      'Kunna redogöra för reproduktiv isolering.',
      'Kunna ge exempel på samevolution.',
    ],
    inquiry: 'Undersök hur allelfrekvensen för en egenskap förändras i en simulerad population med respektive utan urval.',
    assessment:
      'Du visar att du kan området när du kan beräkna frekvenser och förklara vilka krafter som kan ändra dem.',
  },

  'ekologi-och-populationer': {
    title: 'Ekologi och populationer',
    summary:
      'Kapitlet behandlar populationsdynamik, samspel mellan arter, näringsvävar och ekosystemets stabilitet vid mänsklig påverkan.',
    concepts: ['population', 'bärkraft', 'konkurrens', 'symbios', 'näringsväv'],
    intro: [
      'Ekologi studerar hur organismer påverkar varandra och sin miljö. Populationer är den nivå där förändringar först blir mätbara.',
      'Kapitlet visar hur tillväxt begränsas, hur arter samspelar och varför ekosystem kan tåla vissa störningar men inte andra.',
    ],
    parts: [
      {
        heading: '1. Populationsdynamik och bärkraft',
        paragraphs: [
          'En population kan växa snabbt när resurserna är rikliga. Tillväxten avtar sedan när föda, utrymme eller andra resurser blir begränsande.',
          'Bärkraften är den population som miljön långsiktigt klarar. Kring bärkraften varierar populationen ofta på grund av säsonger, sjukdomar och predatorer.',
          'Densitetsoberoende faktorer som extremväder påverkar populationen oavsett storlek. Densitetsberoende faktorer som konkurrens och smitta blir starkare när populationen är stor.',
        ],
      },
      {
        heading: '2. Samspel mellan arter',
        paragraphs: [
          'Konkurrens uppstår när två arter behöver samma begränsade resurs. Konkurrens kan leda till att en art trängs ut eller att arterna delar upp resursen.',
          'Predation påverkar bytespopulationens storlek och sammansättning. Rovdjur och bytesdjur kan svänga i cykler, där varje population släpar efter den andra.',
          'Symbios innefattar mutualism, där båda arterna gynnas, kommensalism, där en gynnas utan att den andra påverkas, och parasitism, där en gynnas på den andras bekostnad.',
        ],
      },
      {
        heading: '3. Näringsvävar och energiflöde',
        paragraphs: [
          'Producenter binder energi genom fotosyntes. Konsumenter och nedbrytare är beroende av den energi som binds, och energin minskar för varje trofisk nivå.',
          'En näringsväv visar att de flesta arter har flera födokällor. Det gör ekosystemet mer motståndskraftigt än en enkel kedja, men inte oberoende av nyckelarter.',
          'Nyckelarter har stor effekt på ekosystemet i förhållande till sin biomassa. Försvinner en sådan art kan hela strukturen förändras.',
        ],
      },
      {
        heading: '4. Stabilitet och mänsklig påverkan',
        paragraphs: [
          'Ekosystem med hög artrikedom och många kopplingar är ofta mer motståndskraftiga mot störningar. Men alla system har gränser för hur mycket de tål.',
          'Mänsklig påverkan som habitatförlust, överfiske och näringstillförsel kan flytta systemet förbi en tröskel. Då sker en snabb och ibland bestående förändring.',
          'Restaurering kan återställa funktioner, men sällan hela den ursprungliga artsammansättningen. Därför är skydd av fungerande ekosystem effektivare än att reparera dem i efterhand.',
        ],
      },
    ],
    model: {
      title: 'Modell: populationsstillväxt',
      formula: 'tillväxt ≈ födelsetal − dödstal + invandring − utvandring',
      symbols: [
        { symbol: 'bärkraft', meaning: 'den population miljön klarar långsiktigt' },
        { symbol: 'trofisk nivå', meaning: 'position i näringsväven' },
        { symbol: 'nyckelart', meaning: 'art med oproportionerligt stor ekologisk effekt' },
        { symbol: 'symbios', meaning: 'nära och långvarigt samspel mellan arter' },
      ],
      note: 'Tillväxtmodellen är en förenkling. Verkliga populationer påverkas av åldersstruktur, säsonger och fördröjningar i systemet.',
    },
    process: {
      title: 'Analysera en populationsförändring',
      steps: [
        { label: '1. Avgränsa populationen', text: 'Vilken art, vilket område och vilken tidsperiod gäller?' },
        { label: '2. Identifiera faktorerna', text: 'Födelse, död, migration, konkurrens och predation.' },
        { label: '3. Bedöm resurstillgången', text: 'Finns begränsande resurser och var ligger bärkraften?' },
        { label: '4. Analysera samspelen', text: 'Finns predatorer, konkurrenter eller symbiotiska arter?' },
        { label: '5. Slutsats', text: 'Förklara förändringen och ange vilka data som skulle behövas för att pröva förklaringen.' },
      ],
      note: 'Korrelation i fältdata är inte bevis för orsak. Experiment eller långa tidsserier krävs för säkrare slutsatser.',
    },
    example: {
      title: 'Genomräknat exempel: räv och kanin',
      steps: [
        { label: '1. Utgå från systemet', text: 'Kaniner är bytesdjur och rävar rovdjur i samma område.' },
        { label: '2. Ökning av kaniner', text: 'Mer föda ger fler kaniner, vilket ger rävarna mer mat.' },
        { label: '3. Fördröjning', text: 'Rävpopulationen ökar först efter kaninerna, eftersom fortplantningen tar tid.' },
        { label: '4. Svängning', text: 'Fler rävar minskar kaninerna, vilket senare minskar rävarna. Cykeln upprepas med fördröjning.' },
      ],
    },
    misconceptions: [
      { myth: 'Populationer växer alltid så mycket som möjligt.', correction: 'Tillväxten begränsas av bärkraften och av faktorer som sjukdom, konkurrens och predation.' },
      { myth: 'Alla samspel mellan arter är konkurrens.', correction: 'Arter kan också gynna varandra eller leva som parasiter. Samspelen kan vara positiva, negativa eller neutrala.' },
      { myth: 'Ett ekosystem återhämtar sig alltid.', correction: 'Vissa störningar passerar en tröskel där systemet förändras bestående. Återhämtning är inte garanterad.' },
      { myth: 'Rovdjur bör tas bort för att skydda bytesdjur.', correction: 'Rovdjur reglerar populationer och kan behövas för ekosystemets balans. Att ta bort dem kan ge kedjereaktioner.' },
    ],
    exam: [
      'Kunna förklara bärkraft och tillväxtbegränsning.',
      'Kunna skilja på densitetsberoende och densitetsoberoende faktorer.',
      'Kunna beskriva konkurrens, predation och symbios.',
      'Kunna tolka en näringsväv.',
      'Kunna förklara vad en nyckelart är.',
      'Kunna resonera om ekosystemets motståndskraft.',
    ],
    inquiry: 'Följ en population i närmiljön under några veckor och resonera om vilka faktorer som begränsar den.',
    assessment:
      'Du visar att du kan området när du kan förklara populationsförändringar med flera samverkande faktorer och skilja på data och tolkning.',
  },

  'beteende-och-anpassning': {
    title: 'Beteende, anpassning och etologi',
    summary:
      'Kapitlet behandlar medfött och inlärt beteende, kommunikation, socialt beteende och hur beteende kan förklaras evolutionärt.',
    concepts: ['instinkt', 'inlärning', 'kommunikation', 'altruism', 'beteendeekologi'],
    intro: [
      'Beteende är ett av djurens viktigaste sätt att anpassa sig. Det kan vara medfött eller inlärt och förklaras ofta av både närliggande orsaker och evolutionära funktioner.',
      'Kapitlet visar hur beteende studeras och varför samarbete kan vara evolutionärt lönsamt.',
    ],
    parts: [
      {
        heading: '1. Medfött och inlärt beteende',
        paragraphs: [
          'Medfött beteende är ärftligt och utvecklas utan att djuret behöver lära sig det, som en nykläckt sköldpaddas väg mot havet.',
          'Inlärt beteende formas av erfarenhet. Parning mellan medfött och inlärt är vanligt: fåglar har medfödd benägenhet att sjunga, men sången finslipas genom att de hör artfränder.',
          'Prägling sker under en känslig period tidigt i livet, då ungdjur knyter an till en förälder eller ett föremål. Efter perioden är inlärningen svårare.',
        ],
      },
      {
        heading: '2. Kommunikation och signaler',
        paragraphs: [
          'Kommunikation innebär att en sändare överför information som påverkar mottagarens beteende. Signaler kan vara visuella, akustiska, kemiska eller taktila.',
          'Signaler kan vara ärliga eller manipulativa. En art kan efterlikna en annans varningssignal för att skrämma bort konkurrenter.',
          'Kommunikationens form är anpassad till miljön. Kemiska signaler fungerar i mörker och över långa avstånd, medan visuella signaler kräver ljus och närhet.',
        ],
      },
      {
        heading: '3. Socialt beteende och altruism',
        paragraphs: [
          'Socialt levande djur kan samarbeta om födosök, försvar och omvårdnad. Gruppliv ger fördelar men också ökad konkurrens och smittorisk.',
          'Altruism innebär att en individ hjälper en annan på egen bekostnad. En förklaring är släktskapsselektion: hjälp till nära släktingar gynnar gemensamma gener.',
          'Ömsesidig hjälp kan också uppstå mellan obesläktade individer om hjälpen återgäldas senare. Då krävs igenkänning och möjlighet att minnas tidigare samspel.',
        ],
      },
      {
        heading: '4. Beteendeekologi',
        paragraphs: [
          'Beteendeekologi utgår från att djur fattar beslut som påverkar energibalansen. Optimal födosöksteori förutsäger att djuret väljer föda som ger mest energi per tidsenhet.',
          'Revirförsvar är lönsamt när resurserna är värda mer än kostnaden för försvaret. Därför försvarar vissa arter revir bara under vissa säsonger.',
          'Beteende studeras genom observation och experiment. För att avgöra om en signal har en funktion kan forskaren manipulera signalen och mäta mottagarens respons.',
        ],
      },
    ],
    model: {
      title: 'Modell: beteendets två frågor',
      formula: 'orsak och mekanism → funktion och evolutionär nytta',
      symbols: [
        { symbol: 'instinkt', meaning: 'medfött beteende som inte kräver inlärning' },
        { symbol: 'prägling', meaning: 'inlärning under en känslig period' },
        { symbol: 'altruism', meaning: 'beteende som gynnar andra på egen bekostnad' },
        { symbol: 'signal', meaning: 'kommunikativ egenskap som påverkar mottagaren' },
      ],
      note: 'Samma beteende kan förklaras på flera nivåer. Att beskriva hur det sker är inte samma sak som att förklara varför det uppstått.',
    },
    process: {
      title: 'Analysera ett djurbeteende',
      steps: [
        { label: '1. Beskriv beteendet', text: 'Vad gör djuret, när och i vilken situation?' },
        { label: '2. Bestäm orsaken', text: 'Vilka stimuli utlöser beteendet och vilka hormoner eller nervsignaler ingår?' },
        { label: '3. Bedöm inlärningens roll', text: 'Är beteendet medfött, inlärt eller en blandning?' },
        { label: '4. Analysera nyttan', text: 'Hur påverkar beteendet överlevnad och fortplantning?' },
        { label: '5. Pröva förklaringen', text: 'Vilka observationer eller experiment skulle kunna motbevisa den?' },
      ],
      note: 'Antropomorfism, att tillskriva djur mänskliga motiv, ska undvikas. Beteendet ska förklaras utifrån mätbara faktorer.',
    },
    example: {
      title: 'Genomräknat exempel: fågelns sång',
      steps: [
        { label: '1. Observationen', text: 'En ung fågel börjar sjunga en enkel ramsa tidigt på våren.' },
        { label: '2. Orsaken', text: 'Sången utlöses av hormoner och ljusökning, och ungfågeln härmar vuxna artfränder.' },
        { label: '3. Funktionen', text: 'Sången markerar revir och attraherar partner, vilket ökar fortplantningsframgången.' },
        { label: '4. Slutsats', text: 'Beteendet har både en medfödd grund och en inlärd del, och dess nytta kan mätas i revir och parning.' },
      ],
    },
    misconceptions: [
      { myth: 'Allt djurbeteende är instinktivt.', correction: 'Många beteenden är delvis inlärda. Unga djur finslipar ofta färdigheter genom erfarenhet.' },
      { myth: 'Altruism kan inte förklaras evolutionärt.', correction: 'Släktskapsselektion och ömsesidig hjälp kan göra altruistiskt beteende gynnsamt för generna.' },
      { myth: 'Djur kommunicerar bara med ljud.', correction: 'Signaler kan vara kemiska, visuella och taktila. Vilken som används beror på miljön.' },
      { myth: 'Om ett beteende finns har det alltid en nytta.', correction: 'Beteenden kan vara rester av tidigare anpassningar eller biprodukter av andra egenskaper.' },
    ],
    exam: [
      'Kunna skilja på medfött och inlärt beteende.',
      'Kunna förklara prägling och känsliga perioder.',
      'Kunna beskriva olika typer av kommunikation.',
      'Kunna förklara altruism med släktskapsselektion.',
      'Kunna tillämpa optimal födosöksteori.',
      'Kunna resonera om beteendets evolutionära nytta.',
    ],
    inquiry: 'Observera ett djur under tio minuter och kategorisera beteendena i födosök, vila och socialt samspel.',
    assessment:
      'Du visar att du kan området när du kan beskriva ett beteende, förklara dess orsak och bedöma dess funktion.',
  },

  'bioteknik-och-etik': {
    title: 'Bioteknik, genteknik och etik',
    summary:
      'Kapitlet behandlar genteknikens verktyg, tillämpningar i medicin och jordbruk samt risker, lagstiftning och etiska frågor.',
    concepts: ['genteknik', 'PCR', 'CRISPR', 'GMO', 'etik'],
    intro: [
      'Bioteknik använder levande celler eller deras beståndsdelar för att lösa praktiska problem. Genteknik gör det möjligt att ändra arvsmassan på ett kontrollerat sätt.',
      'Kapitlet går igenom metoderna och deras tillämpningar och avslutar med de etiska frågor som följer av att kunna ändra arvsmassa.',
    ],
    parts: [
      {
        heading: '1. Genteknikens verktyg',
        paragraphs: [
          'Restriktionsenzym klipper DNA på bestämda sekvenser, och ligas fogar samman DNA-fragment. Tillsammans gör de det möjligt att bygga nya DNA-konstruktioner.',
          'PCR kopierar en sekvens exponentiellt med hjälp av värme, primer och DNA-polymeras. Metoden gör att mycket små mängder DNA kan analyseras.',
          'CRISPR-Cas9 kan rikta ett klipp till en bestämd sekvens med hjälp av en guide-RNA. Därefter kan cellens egen reparation användas för att slå ut eller ändra en gen.',
        ],
      },
      {
        heading: '2. Tillämpningar',
        paragraphs: [
          'Inom medicin används genteknik för att producera insulin, tillverka vaccin och utveckla genterapier mot ärftliga sjukdomar.',
          'Inom jordbruket har grödor förändrats för att tåla torka, motstå skadedjur eller få bättre näringsinnehåll. Inom industrin används mikroorganismer för att producera enzymer och biobränslen.',
          'Genteknik används också i forskning för att förstå genfunktion, till exempel genom att slå ut en gen och studera vad som händer med organismen.',
        ],
      },
      {
        heading: '3. Risker och etiska frågor',
        paragraphs: [
          'Risker kan gälla spridning av modifierade organismer, oavsiktliga effekter på ekosystem och svårigheten att bedöma långsiktiga konsekvenser.',
          'Etiska frågor handlar om vad som får ändras, vem som får bestämma och hur nytta och risk ska vägas. Ärftliga förändringar i mänskliga könsceller berör särskilt starkt.',
          'Tillgång till tekniken är också en rättvisefråga. Om behandlingar bara blir tillgängliga för vissa grupper förstärks skillnader i hälsa.',
        ],
      },
      {
        heading: '4. Lagstiftning och hållbar användning',
        paragraphs: [
          'Genteknik regleras i lag, bland annat genom krav på tillstånd, riskbedömning och märkning av produkter. Reglerna skiljer sig mellan länder.',
          'Försiktighetsprincipen innebär att åtgärder vidtas även när risken är osäker men konsekvenserna skulle vara allvarliga. Principen är omdebatterad eftersom den kan bromsa nytta.',
          'Hållbar användning kräver uppföljning över tid och möjlighet att dra tillbaka godkännanden om nya risker upptäcks.',
        ],
      },
    ],
    model: {
      title: 'Modell: genteknikens arbetsgång',
      formula: 'identifiera gen → klipp och sätt in → inför i cell → pröva och följ upp',
      symbols: [
        { symbol: 'restriktionsenzym', meaning: 'enzym som klipper DNA på specifik sekvens' },
        { symbol: 'guide-RNA', meaning: 'RNA som styr CRISPR till rätt sekvens' },
        { symbol: 'GMO', meaning: 'genetiskt modifierad organism' },
        { symbol: 'försiktighetsprincipen', meaning: 'åtgärder vid osäker men allvarlig risk' },
      ],
      note: 'Att en teknik är möjlig betyder inte att den är lämplig. Bedömningen måste omfatta både nytta, risk och fördelning av nyttan.',
    },
    process: {
      title: 'Bedöm en genteknisk tillämpning',
      steps: [
        { label: '1. Beskriv syftet', text: 'Vilket problem ska lösas och för vem?' },
        { label: '2. Redogör för metoden', text: 'Vilka verktyg används och vad ändras i arvsmassan?' },
        { label: '3. Analysera nyttan', text: 'Vilka fördelar finns och hur säkra är de?' },
        { label: '4. Bedöm riskerna', text: 'Vilka ekologiska, medicinska och sociala risker finns?' },
        { label: '5. Väg samman', text: 'Hur bör beslutet fattas och vilka etiska principer väger tyngst?' },
      ],
      note: 'Riskbedömning ska bygga på data och scenarier, inte på inställning till tekniken i allmänhet.',
    },
    example: {
      title: 'Genomräknat exempel: genterapi',
      steps: [
        { label: '1. Utgå från sjukdomen', text: 'En sjukdom orsakas av en enda muterad gen som ger ett bristande protein.' },
        { label: '2. Metoden', text: 'En fungerande kopia av genen förs in i patientens celler med en vektor.' },
        { label: '3. Effekten', text: 'Om genen uttrycks kan cellen tillverka proteinet och symtomen minska.' },
        { label: '4. Etisk bedömning', text: 'Behandlingen gäller patientens kroppsceller och ärvs inte vidare. Riskerna är immunreaktioner och oavsiktliga effekter.' },
      ],
    },
    misconceptions: [
      { myth: 'GMO är alltid farligt.', correction: 'Riskerna beror på vilken organism, vilken ändring och vilken miljö det gäller. Varje fall måste bedömas för sig.' },
      { myth: 'Genteknik ändrar alltid arvsmassan i alla celler.', correction: 'Behandling kan riktas mot kroppsceller och ärvs då inte vidare. Könscellsförändringar är en annan och mer känslig fråga.' },
      { myth: 'CRISPR är helt exakt och utan risk.', correction: 'Tekniken kan träffa fel sekvenser. Effekterna måste kontrolleras och följas upp.' },
      { myth: 'Etik är ett hinder för vetenskap.', correction: 'Etiska överväganden är en del av ansvarsfull forskning och påverkar vilka tillämpningar som är acceptabla.' },
    ],
    exam: [
      'Kunna beskriva PCR och dess användning.',
      'Kunna förklara principen för CRISPR-Cas9.',
      'Kunna ge exempel på medicinska och jordbruksmässiga tillämpningar.',
      'Kunna resonera om ekologiska risker med GMO.',
      'Kunna redogöra för etiska frågor vid genteknik.',
      'Kunna förklara försiktighetsprincipen.',
    ],
    inquiry: 'Jämför två gentekniska tillämpningar och väg nytta mot risk med stöd i minst två källor.',
    assessment:
      'Du visar att du kan området när du kan förklara metoden, bedöma nytta och risk och föra ett etiskt resonemang med flera perspektiv.',
  },
};

export const biologi2Chapters = Object.entries(biologi2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
