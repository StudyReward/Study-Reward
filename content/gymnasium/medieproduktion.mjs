// Medieproduktion nivå 1 och 2 (Gy25). Innehållet följer ämnesplanerna MEDP1000X och MEDP2000X.

export const medieproduktion1 = {
  'produktionsprocessen': {
    title: 'Produktionsprocessen',
    summary:
      'Kapitlet behandlar medieproduktionens faser från förarbete till färdig produkt och hur planering påverkar resultatet.',
    concepts: ['förarbete', 'produktionsplan', 'synopsis', 'tidplan', 'efterarbete'],
    intro: [
      'En medieproduktion är ett projekt med förarbete, produktion och efterarbete.',
      'Kapitlet behandlar hur processen planeras och genomförs.',
    ],
    parts: [
      {
        heading: '1. Förarbete',
        paragraphs: [
          'Förarbetet klargör syfte, målgrupp, budskap och ramar.',
          'Synopsis och skisser ger en gemensam bild av produktionen.',
          'Material, platser och medverkande planeras innan inspelning eller foto.',
        ],
      },
      {
        heading: '2. Produktion',
        paragraphs: [
          'Under produktionen samlas material in enligt planen.',
          'Roller och ansvar ska vara tydliga så att arbetet flyter.',
          'Avvikelser från planen ska hanteras medvetet och dokumenteras.',
        ],
      },
      {
        heading: '3. Efterarbete',
        paragraphs: [
          'Redigering, ljudsättning och textning formar den slutliga produktionen.',
          'Efterarbetet kräver tid och är ofta underskattat i planeringen.',
          'Slutkontroll säkerställer att produktionen uppfyller kraven.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Manus, bildlistor och tidskoder gör arbetet spårbart.',
          'Dokumentationen underlättar ändringar och återanvändning.',
          'Filer ska namnges och lagras så att de går att hitta.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionsprocessen',
      formula: 'förarbete + produktion + efterarbete + kontroll',
      symbols: [
        { symbol: 'synopsis', meaning: 'kort sammanfattning av produktionens innehåll' },
        { symbol: 'tidplan', meaning: 'plan för när moment ska vara klara' },
        { symbol: 'efterarbete', meaning: 'redigering och färdigställande' },
      ],
      note: 'Räkna med att efterarbetet tar längre tid än inspelningen. Det gör nästan alltid det.',
    },
    process: {
      title: 'Planera en medieproduktion',
      steps: [
        { label: '1. Bestäm syfte', text: 'Vad ska produktionen åstadkomma och för vem?' },
        { label: '2. Skriv synopsis', text: 'Innehåll och form i korthet.' },
        { label: '3. Gör tidplan', text: 'Förarbete, produktion och efterarbete.' },
        { label: '4. Kontrollera resurser', text: 'Utrustning, platser och medverkande.' },
        { label: '5. Planera leverans', text: 'Format, kanal och deadline.' },
      ],
      note: 'Planera baklänges från deadline. Då syns vilka moment som är omöjliga i tid.',
    },
    example: {
      title: 'Genomfört exempel: kort informationsfilm',
      steps: [
        { label: '1. Syftet', text: 'Nya elever ska förstå hur skolans matsal fungerar.' },
        { label: '2. Synopsis', text: 'Tre scener: kö, sortering och disk.' },
        { label: '3. Tidplanen', text: 'Två dagars inspelning och tre dagars redigering.' },
        { label: '4. Resurserna', text: 'Kamera, mikrofon och två medverkande.' },
        { label: '5. Leveransen', text: 'Filmen publiceras på skolans webbplats.' },
      ],
    },
    misconceptions: [
      { myth: 'Produktionen börjar när kameran startar.', correction: 'Förarbetet avgör kvaliteten mer än inspelningen.' },
      { myth: 'Redigering kan alltid lösa problem i materialet.', correction: 'Saknat material kan inte redigeras fram.' },
      { myth: 'Tidplan behövs bara i stora produktioner.', correction: 'Även små produktioner kräver realistisk planering.' },
      { myth: 'Dokumentation är onödig när produktionen är klar.', correction: 'Den behövs vid ändringar och återanvändning.' },
    ],
    exam: [
      'Kunna beskriva produktionsprocessens faser.',
      'Kunna förklara vad ett synopsis innehåller.',
      'Kunna göra en realistisk tidplan.',
      'Kunna beskriva efterarbetets moment.',
      'Kunna ge exempel på dokumentation i en produktion.',
      'Kunna motivera varför förarbetet är avgörande.',
    ],
    inquiry: 'Planera en medieproduktion med synopsis och tidplan och redovisa planen.',
    assessment:
      'Du visar att du kan området när du kan planera och genomföra en medieproduktion systematiskt.',
  },

  'berattande-och-manus': {
    title: 'Berättande och manus',
    summary:
      'Kapitlet behandlar hur ett medieberättande byggs upp, hur manus skrivs och hur bild och ljud samverkar.',
    concepts: ['dramaturgi', 'manus', 'bildspråk', 'ljud', 'budskap'],
    intro: [
      'Medieberättande bygger på urval: vad som visas, vad som sägs och vad som lämnas utanför.',
      'Kapitlet behandlar dramaturgi och manusarbete.',
    ],
    parts: [
      {
        heading: '1. Dramaturgi',
        paragraphs: [
          'En berättelse behöver en början som fångar intresset och ett slut som ger riktning.',
          'Konflikt eller fråga driver handlingen framåt.',
          'Tempo och pauser styr upplevelsen lika mycket som innehållet.',
        ],
      },
      {
        heading: '2. Manus',
        paragraphs: [
          'Manus beskriver vad som ska hända, sägas och synas.',
          'Bildmanus och storyboard visar sekvenser visuellt.',
          'Korta meningar och tydliga scener underlättar produktionen.',
        ],
      },
      {
        heading: '3. Bildspråk',
        paragraphs: [
          'Bildutsnitt, vinkel och rörelse påverkar betydelsen.',
          'Klippningstakt styr upplevelsen av tempo.',
          'Bilder kan säga något annat än texten, och kontrasten skapar mening.',
        ],
      },
      {
        heading: '4. Ljud',
        paragraphs: [
          'Ljud kan förstärka, kontrastera eller ersätta bildinformation.',
          'Musik och ljudeffekter påverkar känslan starkt.',
          'Tydligt tal och balanserad ljudnivå är grundläggande krav.',
        ],
      },
    ],
    model: {
      title: 'Modell: berättandet',
      formula: 'budskap + dramaturgi + bild + ljud',
      symbols: [
        { symbol: 'storyboard', meaning: 'visuell skiss av scener i ordning' },
        { symbol: 'bildutsnitt', meaning: 'hur mycket som syns i bilden' },
        { symbol: 'dramaturgi', meaning: 'uppbyggnad av spänning och tempo' },
      ],
      note: 'Varje scen ska göra något med berättelsen. Annars kan den tas bort.',
    },
    process: {
      title: 'Skriv ett kort manus',
      steps: [
        { label: '1. Bestäm budskapet', text: 'Vad ska mottagaren förstå eller känna?' },
        { label: '2. Bygg scenföljden', text: 'Vilka scener behövs och i vilken ordning?' },
        { label: '3. Skriv repliker', text: 'Kort och talspråkligt.' },
        { label: '4. Gör bildmanus', text: 'Vilka utsnitt och vinklar?' },
        { label: '5. Pröva', text: 'Läs igenom och stryk det som inte behövs.' },
      ],
      note: 'Stryk hellre än lägg till. Korta produktioner tål inte onödiga scener.',
    },
    example: {
      title: 'Genomfört exempel: film om källsortering',
      steps: [
        { label: '1. Budskapet', text: 'Sortering är enkelt och gör skillnad.' },
        { label: '2. Scenerna', text: 'Ett felkast, en förklaring och ett lyckat resultat.' },
        { label: '3. Replikerna', text: 'Fåordiga och konkreta.' },
        { label: '4. Bildmanuset', text: 'Närbild på kärlet och översiktsbild av rummet.' },
        { label: '5. Prövningen', text: 'En scen tas bort eftersom den upprepade budskapet.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett manus ska skrivas färdigt innan man tänker på bilder.', correction: 'Manus och bildplanering utvecklas tillsammans.' },
      { myth: 'Mer information ger ett tydligare budskap.', correction: 'Urval gör budskapet tydligare.' },
      { myth: 'Ljud är mindre viktigt än bild.', correction: 'Dåligt ljud förstör upplevelsen snabbare än dålig bild.' },
      { myth: 'Ett bra manus behöver inte bearbetas.', correction: 'Bearbetning är en del av manusarbetet.' },
    ],
    exam: [
      'Kunna beskriva hur en berättelse byggs upp.',
      'Kunna skriva ett kort manus med scener och repliker.',
      'Kunna göra ett enkelt bildmanus.',
      'Kunna förklara hur bildutsnitt påverkar betydelse.',
      'Kunna beskriva ljudets roll i en produktion.',
      'Kunna motivera dramaturgiska val.',
    ],
    inquiry: 'Skriv och producera en kort sekvens utifrån eget manus.',
    assessment:
      'Du visar att du kan området när du kan bygga upp och genomföra ett medieberättande.',
  },

  'teknik-och-redigering': {
    title: 'Teknik och redigering',
    summary:
      'Kapitlet behandlar kamerateknik, ljus, ljudupptagning och redigeringens grunder.',
    concepts: ['kamera', 'exponering', 'ljussättning', 'ljudupptagning', 'klippning'],
    intro: [
      'Tekniken avgör vilket material som blir möjligt att arbeta med i redigeringen.',
      'Kapitlet behandlar grundläggande teknik och redigering.',
    ],
    parts: [
      {
        heading: '1. Kamera',
        paragraphs: [
          'Exponering styrs av bländare, slutartid och känslighet.',
          'Vitbalans påverkar färgerna i bilden.',
          'Stadig kamera och medvetna rörelser ger ett professionellt intryck.',
        ],
      },
      {
        heading: '2. Ljus',
        paragraphs: [
          'Ljusets riktning och hårdhet formar motivet.',
          'Blandat ljus från fönster och lampor ger färgstick.',
          'Enkel trepunktsbelysning ger kontroll över skuggor.',
        ],
      },
      {
        heading: '3. Ljud',
        paragraphs: [
          'Mikrofonens placering avgör ljudkvaliteten.',
          'Bakgrundsljud och vind kan förstöra ett bra tal.',
          'Ljudnivåer ska kontrolleras före inspelning.',
        ],
      },
      {
        heading: '4. Redigering',
        paragraphs: [
          'Klippning skapar tempo och sammanhang.',
          'Övergångar ska användas medvetet, inte som dekoration.',
          'Export ska göras i rätt format för kanalen.',
        ],
      },
    ],
    model: {
      title: 'Modell: teknisk kvalitet',
      formula: 'exponering + ljus + ljud + klippning',
      symbols: [
        { symbol: 'exponering', meaning: 'hur mycket ljus som når sensorn' },
        { symbol: 'vitbalans', meaning: 'inställning som ger neutrala färger' },
        { symbol: 'övergång', meaning: 'sätt att byta mellan klipp' },
      ],
      note: 'Kontrollera ljudet med hörlurar under inspelning. Felet hörs inte i efterhand lika tydligt.',
    },
    process: {
      title: 'Genomför en inspelning',
      steps: [
        { label: '1. Kontrollera utrustningen', text: 'Batteri, minne och inställningar.' },
        { label: '2. Ställ in exponering', text: 'Bländare, slutartid och känslighet.' },
        { label: '3. Sätt ljuset', text: 'Riktning och jämnhet.' },
        { label: '4. Testa ljudet', text: 'Nivåer och bakgrundsljud.' },
        { label: '5. Spela in med marginal', text: 'Ta omtagningar och extra material.' },
      ],
      note: 'Spela in extra material. Det räddar redigeringen när något saknas.',
    },
    example: {
      title: 'Genomfört exempel: intervju inomhus',
      steps: [
        { label: '1. Utrustningen', text: 'Kamera, extern mikrofon och stativ.' },
        { label: '2. Exponeringen', text: 'Inställd mot ansiktet, inte mot fönstret.' },
        { label: '3. Ljuset', text: 'Dagsljus från sidan kompletteras med en lampa.' },
        { label: '4. Ljudet', text: 'Mikrofonen placeras nära och testas med hörlurar.' },
        { label: '5. Inspelningen', text: 'Två tagningar och närbilder som extra material.' },
      ],
    },
    misconceptions: [
      { myth: 'Bättre kamera ger automatiskt bättre film.', correction: 'Ljus, ljud och planering påverkar mer.' },
      { myth: 'Ljudet kan alltid förbättras i efterhand.', correction: 'Dålig ljudupptagning går sällan att rädda.' },
      { myth: 'Effektfulla övergångar gör filmen bättre.', correction: 'De drar uppmärksamhet från innehållet.' },
      { myth: 'Redigering är bara att sätta ihop klipp.', correction: 'Den skapar tempo, sammanhang och betydelse.' },
    ],
    exam: [
      'Kunna förklara vad som styr exponeringen.',
      'Kunna beskriva hur ljusriktning påverkar bilden.',
      'Kunna redogöra för grundläggande ljudupptagning.',
      'Kunna beskriva hur klippning skapar tempo.',
      'Kunna välja exportformat för en kanal.',
      'Kunna motivera tekniska val i en produktion.',
    ],
    inquiry: 'Spela in och redigera en kort sekvens med kontroll på ljus och ljud.',
    assessment:
      'Du visar att du kan området när du kan genomföra en inspelning och redigering med god teknisk kvalitet.',
  },
};

export const medieproduktion2 = {
  'utvecklad-planering-och-forarbete': {
    title: 'Utvecklad planering och förarbete',
    summary:
      'Kapitlet behandlar hur större medieproduktioner planeras med utvecklade förlagor, produktionsmodeller och tydliga ramar.',
    concepts: ['förlaga', 'produktionsmodell', 'ram', 'synopsis', 'målgrupp'],
    intro: [
      'På nivå 2 ställs högre krav på förarbetets kvalitet och dokumentation.',
      'Kapitlet behandlar planering utifrån givna ramar och sammanhang.',
    ],
    parts: [
      {
        heading: '1. Ramar',
        paragraphs: [
          'Produktioner görs ofta inom givna ramar: tid, budget, kanal och uppdrag.',
          'Ramen styr vilka lösningar som är möjliga och ska klargöras tidigt.',
          'Krav från uppdragsgivare ska omvandlas till konkreta villkor.',
        ],
      },
      {
        heading: '2. Förlagor',
        paragraphs: [
          'Utvecklade synopsis, skisser och manus fungerar som förlagor för produktionen.',
          'Förlagan ska vara tillräckligt detaljerad för att andra ska kunna arbeta efter den.',
          'Bearbetning av förlagan sker innan produktionen startar.',
        ],
      },
      {
        heading: '3. Produktionsmodeller',
        paragraphs: [
          'Modeller för produktionsprocessen beskriver faser, roller och beslutspunkter.',
          'Modellerna hjälper teamet att veta var i arbetet de befinner sig.',
          'Modellen ska anpassas efter produktionens storlek.',
        ],
      },
      {
        heading: '4. Målgruppsanalys',
        paragraphs: [
          'Målgruppens vanor och förväntningar styr kanal, längd och ton.',
          'Analysen bygger på data och kunskap, inte på antaganden.',
          'Olika målgrupper kräver olika utformning av samma budskap.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionsramen',
      formula: 'uppdrag + ram + målgrupp + förlaga',
      symbols: [
        { symbol: 'förlaga', meaning: 'dokument som produktionen bygger på' },
        { symbol: 'produktionsmodell', meaning: 'beskrivning av faser och roller' },
        { symbol: 'ram', meaning: 'givna villkor för tid, budget och kanal' },
      ],
      note: 'Klargör ramen först. Utan den blir planeringen en gissning.',
    },
    process: {
      title: 'Förbered en produktion på nivå 2',
      steps: [
        { label: '1. Läs uppdraget', text: 'Vilka krav och ramar gäller?' },
        { label: '2. Analysera målgruppen', text: 'Vilka ska nås och hur?' }, 
        { label: '3. Ta fram förlaga', text: 'Synopsis, manus och skisser.' },
        { label: '4. Välj modell', text: 'Anpassa produktionsmodellen.' },
        { label: '5. Förankra', text: 'Stäm av förlagan med uppdragsgivaren.' },
      ],
      note: 'Stäm av förlagan innan produktionen börjar. Ändringar blir dyrare senare.',
    },
    example: {
      title: 'Genomfört exempel: kampanjfilm för en förening',
      steps: [
        { label: '1. Uppdraget', text: 'Filmen ska locka nya medlemmar.' },
        { label: '2. Målgruppen', text: 'Unga vuxna som använder sociala medier.' },
        { label: '3. Förlagan', text: 'Synopsis med tre scener och ett bildmanus.' },
        { label: '4. Modellen', text: 'Förarbete, två inspelningsdagar och en veckas efterarbete.' },
        { label: '5. Förankringen', text: 'Föreningen godkänner förlagan med en ändring.' },
      ],
    },
    misconceptions: [
      { myth: 'Ramen begränsar kreativiteten negativt.', correction: 'Tydliga ramar gör arbetet möjligt att genomföra.' },
      { myth: 'En förlaga behöver inte godkännas av uppdragsgivaren.', correction: 'Utan förankring riskerar arbetet att gå fel.' },
      { myth: 'Alla målgrupper kan nås med samma utformning.', correction: 'Kanal, längd och ton måste anpassas.' },
      { myth: 'Produktionsmodeller är onödiga i små projekt.', correction: 'Även små projekt vinner på tydliga faser.' },
    ],
    exam: [
      'Kunna klargöra ramarna för en produktion.',
      'Kunna ta fram en förlaga som andra kan arbeta efter.',
      'Kunna beskriva en produktionsmodell.',
      'Kunna analysera en målgrupp.',
      'Kunna anpassa utformningen efter kanal.',
      'Kunna motivera förankring av förlagan.',
    ],
    inquiry: 'Ta fram en förlaga för en produktion inom givna ramar och förankra den.',
    assessment:
      'Du visar att du kan området när du kan planera en produktion med utvecklat förarbete.',
  },

  'roller-och-samarbete': {
    title: 'Roller och samarbete',
    summary:
      'Kapitlet behandlar hur roller i en medieproduktion samverkar, hur information delas och hur lagar påverkar arbetet.',
    concepts: ['yrkesroll', 'samarbete', 'informationsdelning', 'upphovsrätt', 'personuppgift'],
    intro: [
      'Större produktioner kräver att flera roller samverkar enligt en gemensam plan.',
      'Kapitlet behandlar roller, samarbete och regelverk.',
    ],
    parts: [
      {
        heading: '1. Roller',
        paragraphs: [
          'Skribent, fotograf, ljudtekniker och redigerare ansvarar för olika delar.',
          'Rollerna påverkar varandras arbete och måste samordnas.',
          'Att prova flera roller ger förståelse för helheten.',
        ],
      },
      {
        heading: '2. Samarbete',
        paragraphs: [
          'Tydliga möten och gemensamma dokument minskar missförstånd.',
          'Informationsdelning ska ske löpande, inte bara vid avstämningar.',
          'Konflikter hanteras bäst tidigt och sakligt.',
        ],
      },
      {
        heading: '3. Lagar och rättigheter',
        paragraphs: [
          'Upphovsrätt gäller musik, bild och text som används i produktionen.',
          'Personuppgifter och bilder på medverkande kräver samtycke.',
          'Reklam och journalistik omfattas av särskilda regler.',
        ],
      },
      {
        heading: '4. Publicering',
        paragraphs: [
          'Publicering kräver kontroll av rättigheter och samtycken.',
          'Metadata och filnamn underlättar spårbarhet.',
          'Arkivering gör materialet användbart även senare.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionsteamet',
      formula: 'roller + plan + information + rättigheter',
      symbols: [
        { symbol: 'yrkesroll', meaning: 'avgränsat ansvar i en produktion' },
        { symbol: 'samtycke', meaning: 'godkännande att använda bilder och uppgifter' },
        { symbol: 'upphovsrätt', meaning: 'rättigheter till musik, bild och text' },
      ],
      note: 'Rättigheter ska vara klara före publicering. Efteråt är de svåra att rätta till.',
    },
    process: {
      title: 'Samordna ett produktionsteam',
      steps: [
        { label: '1. Fördela roller', text: 'Vem ansvarar för vad?' },
        { label: '2. Bestäm mötesformer', text: 'När och hur delas information?' },
        { label: '3. Kontrollera rättigheter', text: 'Musik, bilder och samtycken.' },
        { label: '4. Arbeta parallellt', text: 'Roller arbetar samtidigt enligt plan.' },
        { label: '5. Samordna inför publicering', text: 'Slutkontroll och arkivering.' },
      ],
      note: 'Skriv ned vem som äger vilket material. Det förebygger konflikter vid publicering.',
    },
    example: {
      title: 'Genomfört exempel: poddavsnitt i grupp',
      steps: [
        { label: '1. Rollerna', text: 'Programledare, tekniker och redigerare.' },
        { label: '2. Mötesformerna', text: 'Kort avstämning före varje inspelning.' },
        { label: '3. Rättigheterna', text: 'Egen musik används och gästen lämnar samtycke.' },
        { label: '4. Arbetet', text: 'Teknikern ansvarar för ljudet medan redigeraren förbereder klippning.' },
        { label: '5. Publiceringen', text: 'Avsnittet granskas och publiceras med korrekt beskrivning.' },
      ],
    },
    misconceptions: [
      { myth: 'Allt som ligger på nätet får användas.', correction: 'Upphovsrätt gäller även publicerat material.' },
      { myth: 'Muntligt samtycke räcker alltid.', correction: 'Skriftligt samtycke ger tryggare dokumentation.' },
      { myth: 'Roller kan bytas utan konsekvenser.', correction: 'Otydliga roller orsakar dubbelarbete och luckor.' },
      { myth: 'Metadata är onödigt arbete.', correction: 'Den gör materialet sökbart och spårbart.' },
    ],
    exam: [
      'Kunna beskriva vanliga yrkesroller i en produktion.',
      'Kunna förklara hur roller samverkar.',
      'Kunna redogöra för krav på informationsdelning.',
      'Kunna förklara vilka rättigheter som måste kontrolleras.',
      'Kunna beskriva hur publicering förbereds.',
      'Kunna motivera varför samtycken dokumenteras.',
    ],
    inquiry: 'Genomför en produktion i team och redovisa roller och rättighetskontroll.',
    assessment:
      'Du visar att du kan området när du kan samarbeta i en produktion och hantera rättigheter korrekt.',
  },

  'analys-av-medieproduktioner': {
    title: 'Analys av medieproduktioner',
    summary:
      'Kapitlet behandlar analys av medieproduktioners innehåll, form och funktion samt hur målgrupper analyseras.',
    concepts: ['kommunikationsmodell', 'målgrupp', 'gestaltning', 'funktion', 'retorik'],
    intro: [
      'Analys av medieproduktioner undersöker hur budskap byggs och hur de tas emot.',
      'Kapitlet behandlar analysmodeller och målgruppsanalys.',
    ],
    parts: [
      {
        heading: '1. Kommunikationsmodeller',
        paragraphs: [
          'Modeller beskriver avsändare, budskap, kanal och mottagare.',
          'Modellerna förenklar men synliggör viktiga delar av kommunikationen.',
          'Mottagaren tolkar budskapet utifrån egna erfarenheter.',
        ],
      },
      {
        heading: '2. Gestaltning',
        paragraphs: [
          'Val av bild, ljud, tempo och text formar budskapet.',
          'Retoriska grepp som upprepning och kontrast används medvetet.',
          'Formen kan förstärka eller motverka innehållet.',
        ],
      },
      {
        heading: '3. Målgrupp',
        paragraphs: [
          'Målgruppsanalys kartlägger beteenden, förväntningar och vanor.',
          'Data från plattformar kan användas men måste tolkas kritiskt.',
          'Olika målgrupper kräver olika gestaltning av samma budskap.',
        ],
      },
      {
        heading: '4. Funktion',
        paragraphs: [
          'Produktioner kan informera, underhålla, övertyga eller sälja.',
          'Funktionen styr vilka krav som ställs på innehållet.',
          'Analysen ska skilja på vad produktionen gör och vad den vill göra.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysen',
      formula: 'avsändare + budskap + gestaltning + mottagare',
      symbols: [
        { symbol: 'kommunikationsmodell', meaning: 'förenklad bild av kommunikationens delar' },
        { symbol: 'gestaltning', meaning: 'hur budskapet formges' },
        { symbol: 'funktion', meaning: 'vad produktionen ska åstadkomma' },
      ],
      note: 'Analysera produktionen som den är, inte som den borde vara enligt modellen.',
    },
    process: {
      title: 'Analysera en medieproduktion',
      steps: [
        { label: '1. Bestäm funktionen', text: 'Vad ska produktionen göra?' },
        { label: '2. Kartlägg avsändaren', text: 'Vem står bakom och varför?' },
        { label: '3. Analysera gestaltningen', text: 'Bild, ljud, text och tempo.' },
        { label: '4. Bedöm målgruppen', text: 'Vem riktar sig produktionen till?' },
        { label: '5. Slutsats', text: 'Når produktionen sitt syfte?' },
      ],
      note: 'Jämför produktionen med en annan i samma genre. Skillnaderna synliggör valen.',
    },
    example: {
      title: 'Genomfört exempel: reklamfilm',
      steps: [
        { label: '1. Funktionen', text: 'Filmen ska sälja en produkt.' },
        { label: '2. Avsändaren', text: 'Företaget vill nå en ung målgrupp.' },
        { label: '3. Gestaltningen', text: 'Snabb klippning, musik och starka färger.' },
        { label: '4. Målgruppen', text: 'Unga som rör sig i sociala medier.' },
        { label: '5. Slutsatsen', text: 'Formen passar kanalen men budskapet är otydligt.' },
      ],
    },
    misconceptions: [
      { myth: 'En analys ska avgöra om produktionen är bra.', correction: 'Analysen undersöker hur den fungerar och för vem.' },
      { myth: 'Kommunikationsmodeller förklarar allt.', correction: 'De förenklar och måste kompletteras med kontext.' },
      { myth: 'Målgruppsdata är objektiv.', correction: 'Den påverkas av vad plattformarna mäter.' },
      { myth: 'Form och innehåll kan bedömas var för sig.', correction: 'Formen avgör hur innehållet uppfattas.' },
    ],
    exam: [
      'Kunna använda en kommunikationsmodell i analys.',
      'Kunna analysera gestaltning i en produktion.',
      'Kunna beskriva hur en målgrupp analyseras.',
      'Kunna skilja på produktionens funktion och innehåll.',
      'Kunna bedöma om en produktion når sitt syfte.',
      'Kunna motivera en analys med belägg i produktionen.',
    ],
    inquiry: 'Analysera två medieproduktioner i samma genre och jämför gestaltning och funktion.',
    assessment:
      'Du visar att du kan området när du kan analysera medieproduktioner utifrån innehåll, form och funktion.',
  },
};
