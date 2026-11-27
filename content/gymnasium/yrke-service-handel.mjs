// Yrkesämnen – Handels- och administrationsprogrammet.
//
// Handel och hållbar utveckling 1 samt Information och kommunikation 1.

export const handelOchHallbarUtveckling1 = {
  'cirkular-ekonomi': {
    title: 'Cirkulär ekonomi',
    summary:
      'Kapitlet behandlar skillnaden mellan linjär och cirkulär ekonomi, hur produkter kan återanvändas och hur handeln kan stödja cirkulära flöden.',
    concepts: ['cirkularitet', 'återvinning', 'återanvändning', 'livscykel', 'resurs'],
    intro: [
      'I en linjär ekonomi blir varor avfall efter användning. I en cirkulär ekonomi förs material tillbaka in i kretsloppet.',
      'Kapitlet behandlar hur handeln påverkar och kan stödja cirkulära flöden.',
    ],
    parts: [
      {
        heading: '1. Linjärt och cirkulärt',
        paragraphs: [
          'Linjär ekonomi bygger på att ta resurser, tillverka, använda och kasta.',
          'Cirkulär ekonomi strävar efter att material och produkter hålls i bruk längre.',
          'Graden av cirkularitet beror på design, materialval och insamling.',
        ],
      },
      {
        heading: '2. Trappsteg',
        paragraphs: [
          'Att minska behovet är det första steget, följt av att återanvända och reparera.',
          'Materialåtervinning kommer längre ned eftersom energi och kvalitet förloras.',
          'Energiåtervinning är sista steget före deponi.',
        ],
      },
      {
        heading: '3. Handelns roll',
        paragraphs: [
          'Butiker kan sälja begagnat, erbjuda reparation och ta emot returer för återvinning.',
          'Sortimentval och förpackningar påverkar hur mycket avfall som uppstår.',
          'Tydlig information hjälper kunden att välja hållbart.',
        ],
      },
      {
        heading: '4. Livscykel',
        paragraphs: [
          'Livscykelanalys kartlägger påverkan från råvara till avfall.',
          'Transport och tillverkning står ofta för en stor del av påverkan.',
          'Kort livslängd driver resursanvändning mer än materialval i enskilda produkter.',
        ],
      },
    ],
    model: {
      title: 'Modell: avfallstrappan',
      formula: 'minska → återanvända → reparera → materialåtervinna → energiåtervinna',
      symbols: [
        { symbol: 'cirkularitet', meaning: 'att material och produkter används igen' },
        { symbol: 'livscykelanalys', meaning: 'kartläggning av påverkan genom produktens liv' },
        { symbol: 'materialåtervinning', meaning: 'att material blir ny råvara' },
      ],
      note: 'Det bästa avfallet är det som aldrig uppstår. Minskning kommer före återvinning.',
    },
    process: {
      title: 'Bedöm en produkts cirkularitet',
      steps: [
        { label: '1. Material', text: 'Kan materialet återvinnas och är det blandat?' },
        { label: '2. Livslängd', text: 'Hur länge håller produkten och kan den repareras?' },
        { label: '3. Insamling', text: 'Finns system för att ta tillbaka produkten?' },
        { label: '4. Andra liv', text: 'Kan den säljas begagnad eller hyras ut?' },
        { label: '5. Slutsats', text: 'Vilket steg i trappan nås och vad kan förbättras?' },
      ],
      note: 'Blandade material är svåra att återvinna. Design för isärplockning avgör mycket.',
    },
    example: {
      title: 'Genomfört exempel: retur av kläder',
      steps: [
        { label: '1. Materialet', text: 'Kläderna är av blandmaterial och svåra att återvinna.' },
        { label: '2. Livslängden', text: 'Plaggen håller länge men följer trender kort tid.' },
        { label: '3. Insamlingen', text: 'Butiken tar emot plagg för second hand.' },
        { label: '4. Andra liv', text: 'Plaggen säljs vidare i butikens begagnathylla.' },
        { label: '5. Slutsatsen', text: 'Återanvändning nås, men materialvalet begränsar återvinning.' },
      ],
    },
    misconceptions: [
      { myth: 'Återvinning löser resursproblemet.', correction: 'Minskning och återanvändning kommer före återvinning i avfallstrappan.' },
      { myth: 'Allt som sorteras blir nytt material.', correction: 'En del går till energiåtervinning eller deponi.' },
      { myth: 'Cirkulär ekonomi handlar bara om avfall.', correction: 'Den omfattar design, affärsmodeller och konsumtionsmönster.' },
      { myth: 'Materialval avgör allt.', correction: 'Livslängd och användning påverkar ofta mer än materialet.' },
    ],
    exam: [
      'Kunna skilja på linjär och cirkulär ekonomi.',
      'Kunna redogöra för avfallstrappans steg.',
      'Kunna ge exempel på hur en butik kan stödja cirkularitet.',
      'Kunna förklara vad en livscykelanalys visar.',
      'Kunna bedöma en produkts möjlighet att återanvändas.',
      'Kunna motivera varför minskning kommer först.',
    ],
    inquiry: 'Analysera en produkt du använder och föreslå två sätt att förlänga dess liv.',
    assessment:
      'Du visar att du kan området när du kan bedöma cirkularitet och föreslå konkreta förbättringar.',
  },

  'hallbar-leverantorskedja': {
    title: 'Hållbar leverantörskedja',
    summary:
      'Kapitlet behandlar hur krav ställs på leverantörer, hur uppföljning går till och hur risker i kedjan identifieras.',
    concepts: ['leverantörskedja', 'uppförandekod', 'revision', 'risk', 'spårbarhet'],
    intro: [
      'En butiks hållbarhetsarbete avgörs till stor del av leverantörerna.',
      'Kapitlet behandlar hur krav ställs och följs upp i praktiken.',
    ],
    parts: [
      {
        heading: '1. Krav',
        paragraphs: [
          'Uppförandekoder anger krav på arbetsvillkor, miljö och affärsetik.',
          'Kraven ska vara tydliga och kända av leverantören.',
          'Krav utan uppföljning får ingen effekt.',
        ],
      },
      {
        heading: '2. Uppföljning',
        paragraphs: [
          'Revisioner och egenrapportering är vanliga metoder.',
          'Oberoende granskning ger mer tillförlitlig information.',
          'Avvikelser ska leda till åtgärdsplan och tidsgräns.',
        ],
      },
      {
        heading: '3. Spårbarhet',
        paragraphs: [
          'Spårbarhet innebär att varans väg genom kedjan kan följas.',
          'Långa kedjor med många underleverantörer gör spårning svår.',
          'Certifieringar kan ge vägledning men garanterar inte allt.',
        ],
      },
      {
        heading: '4. Risker',
        paragraphs: [
          'Risker finns i arbetsvillkor, kemikalier, korruption och miljö.',
          'Riskbedömning ska utgå från varans ursprung och komplexitet.',
          'Att avsluta samarbete kan drabba arbetare. Förbättringsarbete är ofta bättre.',
        ],
      },
    ],
    model: {
      title: 'Modell: leverantörskedjan',
      formula: 'krav + uppföljning + åtgärd + transparens',
      symbols: [
        { symbol: 'uppförandekod', meaning: 'dokument med krav på leverantören' },
        { symbol: 'revision', meaning: 'granskning av att kraven följs' },
        { symbol: 'spårbarhet', meaning: 'möjlighet att följa varans väg genom kedjan' },
      ],
      note: 'Krav som inte följs upp ger en falsk trygghet och kan skada förtroendet allvarligt.',
    },
    process: {
      title: 'Följ upp en leverantör',
      steps: [
        { label: '1. Läs kraven', text: 'Vilka krav ställs i avtal och uppförandekod?' },
        { label: '2. Samla information', text: 'Egenrapport, certifikat eller revision.' },
        { label: '3. Bedöm avvikelser', text: 'Hur allvarliga är de och hur många?' },
        { label: '4. Kräv åtgärd', text: 'Åtgärdsplan med tidsgräns och ansvar.' },
        { label: '5. Följ upp igen', text: 'Har åtgärden genomförts?' },
      ],
      note: 'Dokumentera allt. Påståenden om hållbarhet måste kunna styrkas vid granskning.',
    },
    example: {
      title: 'Genomfört exempel: granskning av en leverantör',
      steps: [
        { label: '1. Kraven', text: 'Leverantören ska följa krav på arbetstider och kemikalier.' },
        { label: '2. Informationen', text: 'En revision visar brister i dokumentation av arbetstider.' },
        { label: '3. Bedömningen', text: 'Bristen bedöms som allvarlig men åtgärdbar.' },
        { label: '4. Åtgärden', text: 'Leverantören tar fram rutin och utbildar personal.' },
        { label: '5. Uppföljningen', text: 'Ny granskning efter tre månader visar förbättring.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett certifikat garanterar att allt är korrekt.', correction: 'Certifiering är en indikation, inte en garanti för varje produktionsdag.' },
      { myth: 'Problem löses bäst genom att byta leverantör direkt.', correction: 'Det kan drabba arbetare. Förbättringsarbete är ofta mer ansvarsfullt.' },
      { myth: 'Uppförandekoder räcker som styrmedel.', correction: 'De måste följas upp med granskning och åtgärder.' },
      { myth: 'Spårbarhet är enkelt i alla branscher.', correction: 'Långa kedjor med många led gör spårning svår.' },
    ],
    exam: [
      'Kunna förklara vad en uppförandekod innehåller.',
      'Kunna beskriva hur leverantörer följs upp.',
      'Kunna förklara vad spårbarhet innebär.',
      'Kunna ge exempel på risker i en leverantörskedja.',
      'Kunna beskriva hur avvikelser hanteras.',
      'Kunna motivera varför krav måste följas upp.',
    ],
    inquiry: 'Välj en vara och kartlägg hur långt du kan spåra dess leverantörskedja.',
    assessment:
      'Du visar att du kan området när du kan ställa och följa upp krav i en leverantörskedja.',
  },

  'hallbarhetskommunikation': {
    title: 'Hållbarhetskommunikation',
    summary:
      'Kapitlet behandlar hur hållbarhet kan kommuniceras trovärdigt, vad som räknas som vilseledande påståenden och hur butiken undviker grönmålning.',
    concepts: ['grönmålning', 'trovärdighet', 'märkning', 'transparens', 'påstående'],
    intro: [
      'Hållbarhetspåståenden påverkar kunders val och måste kunna styrkas.',
      'Kapitlet behandlar hur kommunikationen blir trovärdig och korrekt.',
    ],
    parts: [
      {
        heading: '1. Trovärdighet',
        paragraphs: [
          'Ett påstående ska vara specifikt och möjligt att kontrollera.',
          'Generella ord som miljövänlig säger lite utan belägg.',
          'Trovärdighet bygger på att brister också redovisas.',
        ],
      },
      {
        heading: '2. Grönmålning',
        paragraphs: [
          'Grönmålning innebär överdrivna eller obelagda hållbarhetspåståenden.',
          'Vanliga fel är att lyfta en liten fördel och dölja en stor nackdel.',
          'Regler för marknadsföring kräver att påståenden kan styrkas.',
        ],
      },
      {
        heading: '3. Märkning',
        paragraphs: [
          'Märkningar och certifieringar ska förklaras så att kunden förstår dem.',
          'Märkning som kunden inte förstår ger ingen vägledning.',
          'Egenpåhittade symboler kan uppfattas som officiella och är vilseledande.',
        ],
      },
      {
        heading: '4. Transparens',
        paragraphs: [
          'Tydlig information om material, ursprung och återvinning hjälper kunden.',
          'Att redovisa förbättringsområden ökar förtroendet.',
          'Kunder genomskådar överdrifter och tappar förtroende snabbt.',
        ],
      },
    ],
    model: {
      title: 'Modell: trovärdigt påstående',
      formula: 'specifikt + belagt + relevant + ärligt',
      symbols: [
        { symbol: 'grönmålning', meaning: 'hållbarhetspåstående utan stöd' },
        { symbol: 'certifiering', meaning: 'oberoende märkning enligt bestämda krav' },
        { symbol: 'transparens', meaning: 'öppenhet om både fördelar och brister' },
      ],
      note: 'Ett påstående som inte kan styrkas är inte bara svagt – det kan vara otillåtet.',
    },
    process: {
      title: 'Granska ett hållbarhetspåstående',
      steps: [
        { label: '1. Läs påståendet', text: 'Vad sägs egentligen, och om vad?' },
        { label: '2. Sök belägg', text: 'Finns dokumentation som styrker det?' },
        { label: '3. Kontrollera helheten', text: 'Lyfts en liten fördel fram på bekostnad av helheten?' },
        { label: '4. Formulera om', text: 'Skriv ett specifikt påstående som går att styrka.' },
        { label: '5. Följ upp', text: 'Stämmer påståendet fortfarande vid nästa leverans?' },
      ],
      note: 'Skriv påståenden som du skulle kunna försvara inför en granskning.',
    },
    example: {
      title: 'Genomfört exempel: påstående om förpackning',
      steps: [
        { label: '1. Påståendet', text: 'Produkten sägs vara helt klimatneutral.' },
        { label: '2. Beläggen', text: 'Endast förpackningen är återvinningsbar, inte produktionen.' },
        { label: '3. Helheten', text: 'Påståendet döljer att tillverkningen står för största påverkan.' },
        { label: '4. Omformuleringen', text: 'Förpackningen är återvinningsbar och tillverkad av återvunnen kartong.' },
        { label: '5. Uppföljningen', text: 'Påståendet kontrolleras vid varje ny leverans.' },
      ],
    },
    misconceptions: [
      { myth: 'Hållbarhetskommunikation handlar om att låta bra.', correction: 'Den måste vara korrekt och styrkbar, annars är den vilseledande.' },
      { myth: 'En liten förbättring kan beskrivas som helt hållbar.', correction: 'Påståendet måste motsvara vad som faktiskt åstadkommits.' },
      { myth: 'Certifieringar behöver inte förklaras.', correction: 'Kunden måste förstå vad märkningen står för för att den ska vägleda.' },
      { myth: 'Brister ska undvikas i kommunikationen.', correction: 'Öppenhet om brister ökar förtroendet på lång sikt.' },
    ],
    exam: [
      'Kunna förklara vad som gör ett hållbarhetspåstående trovärdigt.',
      'Kunna ge exempel på grönmålning.',
      'Kunna redogöra för krav på marknadsföring av hållbarhet.',
      'Kunna förklara varför märkningar ska förklaras.',
      'Kunna formulera om ett överdrivet påstående.',
      'Kunna motivera varför transparens skapar förtroende.',
    ],
    inquiry: 'Granska tre hållbarhetspåståenden i en butik och bedöm om de kan styrkas.',
    assessment:
      'Du visar att du kan området när du kan kommunicera hållbarhet sakligt och styrkbart.',
  },
};

export const informationOchKommunikation1 = {
  'informationssokning': {
    title: 'Informationssökning',
    summary:
      'Kapitlet behandlar hur information söks systematiskt, hur sökord väljs och hur träffar värderas innan de används.',
    concepts: ['sökord', 'källa', 'relevans', 'avgränsning', 'sökstrategi'],
    intro: [
      'Informationssökning är en yrkesfärdighet. Rätt information snabbt sparar tid och minskar risken för fel.',
      'Kapitlet behandlar hur sökning görs systematiskt och hur träffar bedöms.',
    ],
    parts: [
      {
        heading: '1. Avgränsa frågan',
        paragraphs: [
          'En tydlig fråga ger bättre sökningar än ett brett ämne.',
          'Vilken typ av information behövs: fakta, lagar, statistik eller åsikter?',
          'Tidsperiod och geografisk avgränsning påverkar vilka källor som är relevanta.',
        ],
      },
      {
        heading: '2. Sökteknik',
        paragraphs: [
          'Flera olika sökord och synonymer ger bredare träffbild.',
          'Citattecken och specifika formuleringar ger mer precisa träffar.',
          'Myndigheter och organisationer publicerar information som är mer tillförlitlig än forum.',
        ],
      },
      {
        heading: '3. Bedöma träffar',
        paragraphs: [
          'Kontrollera avsändare, syfte och datum innan innehållet används.',
          'En källa som är nära händelsen är oftast mer tillförlitlig.',
          'Jämför alltid med minst en oberoende källa vid viktiga uppgifter.',
        ],
      },
      {
        heading: '4. Dokumentera',
        paragraphs: [
          'Spara länk, titel och hämtningsdatum.',
          'Anteckna vilka uppgifter som kommer från vilken källa.',
          'Dokumentation gör det möjligt att kontrollera och upprepa sökningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: sökprocessen',
      formula: 'fråga + sökord + urval + kontroll',
      symbols: [
        { symbol: 'sökstrategi', meaning: 'plan för vilka ord och källor som används' },
        { symbol: 'relevans', meaning: 'hur väl en träff svarar mot frågan' },
        { symbol: 'hämtningsdatum', meaning: 'när informationen hämtades' },
      ],
      note: 'En sökning utan dokumentation går inte att kontrollera i efterhand.',
    },
    process: {
      title: 'Sök information systematiskt',
      steps: [
        { label: '1. Formulera frågan', text: 'Vad behöver du veta, och varför?' },
        { label: '2. Välj sökord', text: 'Använd nyckelbegrepp och synonymer.' },
        { label: '3. Välj källor', text: 'Myndighet, branschorganisation eller forskning.' },
        { label: '4. Bedöm träffarna', text: 'Avsändare, syfte, datum och belägg.' },
        { label: '5. Dokumentera', text: 'Spara källa och vilka uppgifter som används.' },
      ],
      note: 'Börja brett och smalna av. För specifika sökord tidigt ger ofta få träffar.',
    },
    example: {
      title: 'Genomfört exempel: regler för ångerrätt',
      steps: [
        { label: '1. Frågan', text: 'Vilka regler gäller för ångerrätt vid distansköp?' },
        { label: '2. Sökorden', text: 'Ångerrätt, distansavtal och konsument.' },
        { label: '3. Källan', text: 'Information hämtas från en myndighets webbplats.' },
        { label: '4. Bedömningen', text: 'Uppgifterna är aktuella och styrks av lagtext.' },
        { label: '5. Dokumentationen', text: 'Länk och hämtningsdatum sparas i ärendet.' },
      ],
    },
    misconceptions: [
      { myth: 'Första träffen är den bästa.', correction: 'Träffordningen styrs av sökmotorn, inte av kvalitet.' },
      { myth: 'All information på nätet är lika tillförlitlig.', correction: 'Avsändare och syfte avgör trovärdigheten.' },
      { myth: 'Ett brett ämne ger bättre svar.', correction: 'En avgränsad fråga ger mer användbara resultat.' },
      { myth: 'Dokumentation behövs bara i skolarbeten.', correction: 'I yrkeslivet krävs spårbarhet för att kunna kontrollera uppgifter.' },
    ],
    exam: [
      'Kunna avgränsa en informationsfråga.',
      'Kunna ange hur sökord väljs ut.',
      'Kunna bedöma en källas trovärdighet.',
      'Kunna förklara varför flera källor jämförs.',
      'Kunna dokumentera en sökning.',
      'Kunna motivera valet av källa för en viss fråga.',
    ],
    inquiry: 'Sök svar på en yrkesfråga och redovisa källor, urval och slutsats.',
    assessment:
      'Du visar att du kan området när du kan söka, värdera och dokumentera information systematiskt.',
  },

  'presentation-och-muntlig-kommunikation': {
    title: 'Presentation och muntlig kommunikation',
    summary:
      'Kapitlet behandlar hur en presentation förbereds och framförs, hur stöd används och hur man anpassar sig till mottagaren.',
    concepts: ['syfte', 'disposition', 'stödord', 'mottagare', 'framförande'],
    intro: [
      'Muntlig kommunikation är en del av de flesta yrkesroller, från möten till kundgenomgångar.',
      'Kapitlet behandlar förberedelse och framförande.',
    ],
    parts: [
      {
        heading: '1. Förberedelse',
        paragraphs: [
          'Syftet avgör innehållet: informera, övertyga eller instruera.',
          'Mottagarens förkunskaper styr hur mycket bakgrund som behövs.',
          'Stödord på kort är bättre än manus som läses upp.',
        ],
      },
      {
        heading: '2. Disposition',
        paragraphs: [
          'Inledningen ska väcka intresse och förklara syftet.',
          'Huvuddelen har två till fyra punkter med tydliga övergångar.',
          'Avslutningen sammanfattar och ger nästa steg.',
        ],
      },
      {
        heading: '3. Framförande',
        paragraphs: [
          'Talhastighet, pauser och ögonkontakt påverkar begripligheten.',
          'Bilder ska stödja budskapet och inte upprepa det som sägs.',
          'Övning högt gör att framförandet blir säkrare.',
        ],
      },
      {
        heading: '4. Möten och instruktioner',
        paragraphs: [
          'I arbetsmöten är tydlighet viktigare än formell presentationsteknik.',
          'Instruktioner ska vara korta, i rätt ordning och kontrollerade att de uppfattats.',
          'Att be om återkoppling visar om budskapet gått fram.',
        ],
      },
    ],
    model: {
      title: 'Modell: presentationen',
      formula: 'syfte + mottagare + disposition + framförande',
      symbols: [
        { symbol: 'stödord', meaning: 'korta nyckelord som hjälper talaren minnas' },
        { symbol: 'mottagaranpassning', meaning: 'anpassning av innehåll efter lyssnaren' },
        { symbol: 'övergång', meaning: 'mening som leder vidare till nästa del' },
      ],
      note: 'En presentation som är tydlig för mottagaren är bättre än en som imponerar på talaren.',
    },
    process: {
      title: 'Förbered en kort presentation',
      steps: [
        { label: '1. Bestäm syftet', text: 'Vad ska mottagaren göra eller veta efteråt?' },
        { label: '2. Välj punkter', text: 'Max tre huvudpunkter.' },
        { label: '3. Skriv stödord', text: 'Korta nyckelord, inga hela meningar.' },
        { label: '4. Öva högt', text: 'Håll tiden och träna övergångarna.' },
        { label: '5. Framför', text: 'Håll kontakt med mottagaren och kontrollera förståelsen.' },
      ],
      note: 'Öva på inledningen extra. En säker start ger trygghet resten av framförandet.',
    },
    example: {
      title: 'Genomfört exempel: instruera en rutin',
      steps: [
        { label: '1. Syftet', text: 'En kollega ska kunna stänga kassan själv.' },
        { label: '2. Punkterna', text: 'Avstämning, rapport och larm.' },
        { label: '3. Stödorden', text: 'Tre nyckelord per moment.' },
        { label: '4. Övningen', text: 'Instruktionen sägs högt och tiden hålls.' },
        { label: '5. Kontrollen', text: 'Kollegan upprepar rutinen och ställer frågor.' },
      ],
    },
    misconceptions: [
      { myth: 'Man ska läsa innantill för att vara säker.', correction: 'Uppläsning sänker kontakten. Stödord ger bättre framförande.' },
      { myth: 'Fler bilder gör presentationen bättre.', correction: 'Bilder ska stödja budskapet, inte fylla ut.' },
      { myth: 'Instruktioner behöver inte följas upp.', correction: 'Att kontrollera förståelsen är en del av instruktionen.' },
      { myth: 'Muntlig kommunikation handlar om att prata mycket.', correction: 'Tydlighet och lyssnande är viktigare än mängd.' },
    ],
    exam: [
      'Kunna formulera syftet med en presentation.',
      'Kunna disponera en presentation.',
      'Kunna förklara varför stödord används.',
      'Kunna anpassa innehåll efter mottagare.',
      'Kunna ge en tydlig instruktion.',
      'Kunna kontrollera att budskapet uppfattats.',
    ],
    inquiry: 'Håll en treminuterspresentation för en grupp och be om återkoppling på tydligheten.',
    assessment:
      'Du visar att du kan området när du kan förbereda och framföra ett tydligt budskap.',
  },

  'digitala-verktyg-och-dokumentation': {
    title: 'Digitala verktyg och dokumentation',
    summary:
      'Kapitlet behandlar hur digitala verktyg används i administrativt arbete, hur dokument hanteras och hur data skyddas.',
    concepts: ['dokumenthantering', 'mall', 'behörighet', 'säkerhetskopia', 'personuppgift'],
    intro: [
      'Digitala verktyg effektiviserar arbete men ställer krav på ordning, behörighet och säkerhet.',
      'Kapitlet behandlar hantering av dokument och data i yrkeslivet.',
    ],
    parts: [
      {
        heading: '1. Dokument och mallar',
        paragraphs: [
          'Mallar ger enhetliga dokument och sparar tid.',
          'Namngivning och mappstruktur gör dokument lätta att hitta.',
          'Versioner ska hanteras så att rätt version används.',
        ],
      },
      {
        heading: '2. Samarbete',
        paragraphs: [
          'Delade dokument kräver tydliga rättigheter för läsning och redigering.',
          'Ändringar ska gå att spåra när flera arbetar i samma fil.',
          'Kommunikation om ändringar minskar dubbelarbete.',
        ],
      },
      {
        heading: '3. Säkerhet',
        paragraphs: [
          'Behörigheter ska vara så begränsade som möjligt.',
          'Säkerhetskopior ska finnas och vara möjliga att återställa.',
          'Känsliga uppgifter ska inte skickas i osäkra kanaler.',
        ],
      },
      {
        heading: '4. Personuppgifter',
        paragraphs: [
          'Personuppgifter får bara hanteras när det finns stöd och syfte.',
          'Uppgifter ska raderas när de inte längre behövs.',
          'Den som hanterar uppgifterna ansvarar för att de skyddas.',
        ],
      },
    ],
    model: {
      title: 'Modell: dokumenthantering',
      formula: 'struktur + behörighet + version + säkerhetskopia',
      symbols: [
        { symbol: 'mall', meaning: 'förlaga som ger enhetliga dokument' },
        { symbol: 'behörighet', meaning: 'rätt att läsa eller ändra ett dokument' },
        { symbol: 'version', meaning: 'en namngiven upplaga av ett dokument' },
      ],
      note: 'Ett dokument utan versionshantering skapar osäkerhet om vilken uppgift som gäller.',
    },
    process: {
      title: 'Skapa och hantera ett dokument',
      steps: [
        { label: '1. Välj mall', text: 'Använd företagets mall för rätt form.' },
        { label: '2. Namnge', text: 'Datum, typ och ansvarig i filnamnet.' },
        { label: '3. Spara på rätt plats', text: 'Rätt mapp och rätt behörighet.' },
        { label: '4. Dela', text: 'Ge läs- eller redigeringsrätt efter behov.' },
        { label: '5. Avsluta', text: 'Lås eller arkivera när dokumentet är klart.' },
      ],
      note: 'Spara aldrig arbetsfiler på skrivbordet. De försvinner vid byte av dator.',
    },
    example: {
      title: 'Genomfört exempel: rutindokument',
      steps: [
        { label: '1. Mallen', text: 'Företagets mall för rutiner används.' },
        { label: '2. Namnet', text: 'Rutin för kassaavstämning med datum.' },
        { label: '3. Platsen', text: 'Dokumentet sparas i mappen för rutiner.' },
        { label: '4. Delningen', text: 'All personal får läsrätt, arbetsledningen redigeringsrätt.' },
        { label: '5. Avslutet', text: 'Dokumentet låses och ersätter den tidigare versionen.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla anställda bör ha full behörighet.', correction: 'Behörighet ska begränsas till det som behövs för arbetet.' },
      { myth: 'Säkerhetskopior behöver aldrig testas.', correction: 'En kopia som inte kan återställas ger inget skydd.' },
      { myth: 'Personuppgifter får sparas hur länge som helst.', correction: 'De ska raderas när de inte längre behövs.' },
      { myth: 'Filnamn spelar ingen roll.', correction: 'Tydliga filnamn gör dokument sökbara och minskar risken för fel version.' },
    ],
    exam: [
      'Kunna förklara varför mallar används.',
      'Kunna beskriva hur dokument namnges och sparas.',
      'Kunna förklara hur behörigheter ska sättas.',
      'Kunna redogöra för kraven på säkerhetskopior.',
      'Kunna beskriva hur personuppgifter hanteras.',
      'Kunna motivera varför versioner hanteras.',
    ],
    inquiry: 'Skapa en rutin i företagets mall och sätt behörigheter för en arbetsgrupp.',
    assessment:
      'Du visar att du kan området när du kan hantera dokument och data säkert och strukturerat.',
  },
};
