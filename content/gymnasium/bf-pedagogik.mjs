// Barn- och fritidsprogrammet – Pedagogik 1–2, Specialpedagogik 1 och Hälsopedagogik 1 (Gy25).

export const pedagogik1 = {
  'pedagogikens-grunder': {
    title: 'Pedagogikens grunder',
    summary:
      'Kapitlet behandlar pedagogikens kunskapsområde, centrala begrepp och hur synen på lärande och fostran förändrats.',
    concepts: ['pedagogik', 'fostran', 'lärande', 'bildning', 'pedagogisk tradition'],
    intro: [
      'Pedagogik handlar om hur människor lär, utvecklas och fostras i olika miljöer.',
      'Kapitlet behandlar ämnets grunder och centrala begrepp.',
    ],
    parts: [
      {
        heading: '1. Vad pedagogik är',
        paragraphs: [
          'Pedagogik studerar lärande, fostran och undervisning i vid mening.',
          'Området hämtar kunskap från psykologi, sociologi och filosofi.',
          'Pedagogik handlar både om vad som sker och om vad som bör ske.',
        ],
      },
      {
        heading: '2. Synen på barn och lärande',
        paragraphs: [
          'Historiska synsätt har skilt sig kraftigt, från lydnad till delaktighet.',
          'Barnsyn påverkar hur vuxna talar med, lyssnar på och ställer krav på barn.',
          'Rättighetsperspektivet har stärkts genom barnkonventionen.',
        ],
      },
      {
        heading: '3. Lärande',
        paragraphs: [
          'Lärande sker i samspel med andra och i meningsfulla sammanhang.',
          'Både formellt lärande i skolan och informellt lärande i vardagen räknas.',
          'Motivation och delaktighet påverkar vad som fastnar.',
        ],
      },
      {
        heading: '4. Yrkesrollen',
        paragraphs: [
          'Pedagogiskt arbete kräver kunskap om relationer, grupper och kommunikation.',
          'Yrkesrollen kräver gränssättning, omsorg och tydliga förväntningar.',
          'Reflektion över egna värderingar är en del av professionaliteten.',
        ],
      },
    ],
    model: {
      title: 'Modell: pedagogisk situation',
      formula: 'mål + relation + aktivitet + reflektion',
      symbols: [
        { symbol: 'fostran', meaning: 'att stödja barns utveckling av värderingar och beteenden' },
        { symbol: 'bildning', meaning: 'fördjupad kunskap och omdöme' },
        { symbol: 'barnsyn', meaning: 'föreställningar om barns förmågor och rättigheter' },
      ],
      note: 'Barnsynen syns i detaljerna: vem som får ordet, vem som blir lyssnad på.',
    },
    process: {
      title: 'Analysera en pedagogisk situation',
      steps: [
        { label: '1. Beskriv situationen', text: 'Vilka deltar och vad ska uppnås?' },
        { label: '2. Identifiera barnsynen', text: 'Hur bemöts barnen och varför?' },
        { label: '3. Bedöm lärandet', text: 'Vad lär sig barnen i situationen?' },
        { label: '4. Pröva alternativ', text: 'Hur kunde vuxna ha gjort annorlunda?' },
        { label: '5. Reflektera', text: 'Vad säger det om din egen roll?' },
      ],
      note: 'Reflektera över det som gick bra, inte bara problemen. Det är där kunskapen byggs.',
    },
    example: {
      title: 'Genomfört exempel: samling i förskolan',
      steps: [
        { label: '1. Situationen', text: 'Tolv barn ska samlas för att samtala om dagen.' },
        { label: '2. Barnsynen', text: 'Barnen får berätta och vuxna lyssnar utan att avbryta.' },
        { label: '3. Lärandet', text: 'Barnen tränar turtagning och att uttrycka sig.' },
        { label: '4. Alternativen', text: 'Ett barn får aldrig ordet eftersom det tar tid.' },
        { label: '5. Reflektionen', text: 'Aktiviteten behöver delas upp för att alla ska få plats.' },
      ],
    },
    misconceptions: [
      { myth: 'Pedagogik handlar bara om skolan.', correction: 'Pedagogik gäller allt lärande i alla miljöer.' },
      { myth: 'Barn lär sig bäst genom att lyssna på vuxna.', correction: 'Lärande sker i samspel och egen aktivitet.' },
      { myth: 'Barnsyn är en privat åsikt.', correction: 'Barnsynen får konkreta konsekvenser i bemötandet.' },
      { myth: 'Yrkesrollen kräver bara tålamod.', correction: 'Den kräver kunskap, reflektion och gränssättning.' },
    ],
    exam: [
      'Kunna förklara vad pedagogik omfattar.',
      'Kunna beskriva hur barnsyn påverkar bemötandet.',
      'Kunna ge exempel på formellt och informellt lärande.',
      'Kunna förklara varför delaktighet stärker lärandet.',
      'Kunna beskriva krav i den pedagogiska yrkesrollen.',
      'Kunna motivera varför reflektion behövs i pedagogiskt arbete.',
    ],
    inquiry: 'Observera en pedagogisk situation och analysera barnsyn och lärande.',
    assessment:
      'Du visar att du kan området när du kan beskriva och analysera pedagogiska situationer.',
  },

  'larande-och-utveckling': {
    title: 'Lärande och utveckling',
    summary:
      'Kapitlet behandlar hur barn utvecklas, vilka faktorer som påverkar lärande och hur vuxna kan stödja utvecklingen.',
    concepts: ['utvecklingssteg', 'lek', 'motivation', 'stödstruktur', 'självkänsla'],
    intro: [
      'Utveckling sker i samspel mellan mognad, miljö och relationer.',
      'Kapitlet behandlar lärande och utveckling hos barn och unga.',
    ],
    parts: [
      {
        heading: '1. Utveckling',
        paragraphs: [
          'Barn utvecklas olika snabbt inom olika områden.',
          'Motorik, språk, kognition och social förmåga utvecklas i samspel.',
          'Jämförelser mellan barn säger lite om det enskilda barnet.',
        ],
      },
      {
        heading: '2. Lek och lärande',
        paragraphs: [
          'Leken är central för språk, fantasi och sociala färdigheter.',
          'I leken prövar barn roller, regler och problemlösning.',
          'Vuxna kan stödja leken utan att ta över den.',
        ],
      },
      {
        heading: '3. Motivation',
        paragraphs: [
          'Inre motivation växer ur intresse och känsla av kompetens.',
          'Beröm som riktas mot ansträngning stärker mer än beröm mot resultat.',
          'För höga krav eller för lätta uppgifter minskar engagemanget.',
        ],
      },
      {
        heading: '4. Stöd',
        paragraphs: [
          'Stödstrukturer hjälper barnet att klara mer än det klarar själv.',
          'Stödet ska minska gradvis när förmågan ökar.',
          'Tydliga rutiner ger trygghet och frigör energi för lärande.',
        ],
      },
    ],
    model: {
      title: 'Modell: lärandestödet',
      formula: 'trygghet + utmaning + stöd + återkoppling',
      symbols: [
        { symbol: 'stödstruktur', meaning: 'hjälp som gör en uppgift möjlig att klara' },
        { symbol: 'lek', meaning: 'frivillig aktivitet där barn prövar och lär' },
        { symbol: 'självkänsla', meaning: 'uppfattning om sitt eget värde' },
      ],
      note: 'Stödet ska vara lagom: för mycket tar bort utmaningen, för lite ger uppgivenhet.',
    },
    process: {
      title: 'Stödja ett barns lärande',
      steps: [
        { label: '1. Observera', text: 'Vad kan barnet och vad är nästa steg?' },
        { label: '2. Sätt rimlig utmaning', text: 'Uppgift strax ovanför nuvarande förmåga.' },
        { label: '3. Ge stöd', text: 'Visa, fråga och låt barnet försöka.' },
        { label: '4. Ge återkoppling', text: 'Beskriv vad som fungerade.' },
        { label: '5. Trappa ned stödet', text: 'Låt barnet ta över allt mer.' },
      ],
      note: 'Beröm ansträngningen, inte bara resultatet. Det bygger uthållighet.',
    },
    example: {
      title: 'Genomfört exempel: barn lär sig knyta skor',
      steps: [
        { label: '1. Observationen', text: 'Barnet försöker men tappar greppet.' },
        { label: '2. Utmaningen', text: 'Ett steg i taget med tydlig instruktion.' },
        { label: '3. Stödet', text: 'Vuxen visar och låter barnet prova själv.' },
        { label: '4. Återkopplingen', text: 'Beröm för att barnet försökte igen.' },
        { label: '5. Nedtrappningen', text: 'Efter några dagar klarar barnet momentet själv.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla barn utvecklas i samma takt.', correction: 'Utvecklingen varierar stort mellan individer.' },
      { myth: 'Lek är bara tidsfördriv.', correction: 'Leken är central för lärande och social utveckling.' },
      { myth: 'Beröm ska riktas mot resultat.', correction: 'Beröm för ansträngning stärker uthållighet.' },
      { myth: 'Stöd ska ges hela tiden.', correction: 'Stödet ska trappas ned när förmågan ökar.' },
    ],
    exam: [
      'Kunna beskriva hur barns utveckling sker i samspel.',
      'Kunna förklara lekens betydelse för lärande.',
      'Kunna skilja på inre och yttre motivation.',
      'Kunna beskriva vad en stödstruktur är.',
      'Kunna ge exempel på återkoppling som stärker lärande.',
      'Kunna motivera hur stöd kan trappas ned.',
    ],
    inquiry: 'Stödja ett barn i en uppgift och dokumentera hur stödet trappas ned.',
    assessment:
      'Du visar att du kan området när du kan stödja lärande utifrån barnets förutsättningar.',
  },

  'pedagogiska-miljoer': {
    title: 'Pedagogiska miljöer',
    summary:
      'Kapitlet behandlar hur fysiska och sociala miljöer påverkar lärande, trygghet och delaktighet.',
    concepts: ['lärmiljö', 'trygghet', 'delaktighet', 'rutin', 'gruppklimat'],
    intro: [
      'Miljön är en pedagogisk resurs: den kan bjuda in till lärande eller begränsa det.',
      'Kapitlet behandlar hur miljöer utformas och hur gruppklimat skapas.',
    ],
    parts: [
      {
        heading: '1. Fysisk miljö',
        paragraphs: [
          'Material ska vara tillgängligt och tydligt ordnat.',
          'Ljudnivå, ljus och möblering påverkar koncentration.',
          'Miljön ska vara säker och anpassad efter barnens storlek.',
        ],
      },
      {
        heading: '2. Social miljö',
        paragraphs: [
          'Tydliga rutiner ger förutsägbarhet och trygghet.',
          'Vuxnas bemötande formar gruppklimatet.',
          'Regler fungerar bättre när de är få och begripliga.',
        ],
      },
      {
        heading: '3. Delaktighet',
        paragraphs: [
          'Delaktighet innebär att barn får påverka sin vardag.',
          'Alla ska kunna delta utifrån sina förutsättningar.',
          'Språk och kommunikationsstöd ökar delaktigheten.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Observationer och dokumentation synliggör vad som fungerar.',
          'Dokumentation ska användas för utveckling, inte för bedömning av barn.',
          'Etiska krav gäller foton och uppgifter om barn.',
        ],
      },
    ],
    model: {
      title: 'Modell: lärmiljön',
      formula: 'fysisk miljö + rutiner + relation + delaktighet',
      symbols: [
        { symbol: 'lärmiljö', meaning: 'den miljö där lärande sker' },
        { symbol: 'delaktighet', meaning: 'att få påverka och vara en del' },
        { symbol: 'gruppklimat', meaning: 'stämningen och normerna i en grupp' },
      ],
      note: 'En miljö som fungerar för de flesta fungerar ofta bättre för alla.',
    },
    process: {
      title: 'Utforma en pedagogisk miljö',
      steps: [
        { label: '1. Kartlägg behoven', text: 'Vilka ska använda miljön och hur?' },
        { label: '2. Granska säkerheten', text: 'Finns risker och hinder?' },
        { label: '3. Ordna materialet', text: 'Tillgängligt och tydligt.' },
        { label: '4. Skapa rutiner', text: 'Förutsägbarhet i dagen.' },
        { label: '5. Följ upp', text: 'Fungerar miljön för alla?' },
      ],
      note: 'Gör miljön begriplig. Tydlig ordning minskar behovet av tillsägelser.',
    },
    example: {
      title: 'Genomfört exempel: omorganisering av en lekhörna',
      steps: [
        { label: '1. Behovet', text: 'Många barn vill leka i samma hörna.' },
        { label: '2. Säkerheten', text: 'Trångt utrymme skapar spring och kollisioner.' },
        { label: '3. Materialet', text: 'Materiel delas upp i två tydliga zoner.' },
        { label: '4. Rutinerna', text: 'Ett schema för vem som väljer först.' },
        { label: '5. Uppföljningen', text: 'Konflikterna minskar och leken blir längre.' },
      ],
    },
    misconceptions: [
      { myth: 'Miljön är bara kuliss för pedagogiken.', correction: 'Miljön påverkar beteende och lärande direkt.' },
      { myth: 'Fler regler ger bättre ordning.', correction: 'Få och begripliga regler fungerar bättre.' },
      { myth: 'Dokumentation används för att bedöma barn.', correction: 'Den ska utveckla verksamheten, inte döma barn.' },
      { myth: 'Delaktighet kräver att barn bestämmer allt.', correction: 'Delaktighet handlar om inflytande inom tydliga ramar.' },
    ],
    exam: [
      'Kunna beskriva vad som kännetecknar en god lärmiljö.',
      'Kunna förklara varför rutiner skapar trygghet.',
      'Kunna ge exempel på hur delaktighet kan ökas.',
      'Kunna beskriva hur miljön kan anpassas efter barns behov.',
      'Kunna redogöra för etiska krav vid dokumentation.',
      'Kunna motivera förändringar i en lärmiljö.',
    ],
    inquiry: 'Analysera en lärmiljö och föreslå två förbättringar med motivering.',
    assessment:
      'Du visar att du kan området när du kan utforma och utvärdera pedagogiska miljöer.',
  },
};

export const pedagogik2 = {
  'didaktik-och-undervisning': {
    title: 'Didaktik och undervisning',
    summary:
      'Kapitlet behandlar didaktikens grundfrågor, planering av undervisning och hur metoder väljs utifrån mål och grupp.',
    concepts: ['didaktik', 'mål', 'metod', 'planering', 'anpassning'],
    intro: [
      'Didaktik handlar om vad som ska läras, hur och varför.',
      'Kapitlet behandlar planering och metodval i undervisning.',
    ],
    parts: [
      {
        heading: '1. Didaktiska frågor',
        paragraphs: [
          'Vad, hur och varför är didaktikens grundfrågor.',
          'Frågorna hänger samman: målet avgör vilka metoder som är rimliga.',
          'Didaktiska val ska kunna motiveras, inte bara beskrivas.',
        ],
      },
      {
        heading: '2. Planering',
        paragraphs: [
          'Planeringen utgår från mål, gruppens förutsättningar och tillgänglig tid.',
          'En tydlig struktur med inledning, aktivitet och avslut ger trygghet.',
          'Planering ska lämna utrymme för att följa gruppens behov.',
        ],
      },
      {
        heading: '3. Metoder',
        paragraphs: [
          'Metoder kan vara lärarledda, undersökande eller laborativa.',
          'Variation ökar engagemang men kräver tydliga ramar.',
          'Metoden ska ge alla möjlighet att delta.',
        ],
      },
      {
        heading: '4. Anpassning',
        paragraphs: [
          'Anpassningar kan gälla tid, material, gruppstorlek och språk.',
          'Anpassningar ska göras utifrån hinder i miljön, inte utifrån barnets brister.',
          'Uppföljning visar om anpassningen fungerar.',
        ],
      },
    ],
    model: {
      title: 'Modell: didaktisk planering',
      formula: 'mål + grupp + metod + anpassning + uppföljning',
      symbols: [
        { symbol: 'didaktik', meaning: 'läran om undervisningens vad, hur och varför' },
        { symbol: 'anpassning', meaning: 'förändring som gör deltagande möjligt' },
        { symbol: 'mål', meaning: 'det som ska uppnås med aktiviteten' },
      ],
      note: 'Planera utifrån målet och gruppen. Metoden kommer sist, inte först.',
    },
    process: {
      title: 'Planera en undervisningsaktivitet',
      steps: [
        { label: '1. Formulera målet', text: 'Vad ska deltagarna kunna efteråt?' },
        { label: '2. Analysera gruppen', text: 'Vilka förutsättningar finns?' },
        { label: '3. Välj metod', text: 'Vilken metod når målet för denna grupp?' },
        { label: '4. Planera anpassningar', text: 'Vad behövs för att alla ska delta?' },
        { label: '5. Utvärdera', text: 'Nåddes målet och vad ska ändras?' },
      ],
      note: 'Skriv målet som en förmåga, inte som en aktivitet. Då syns om metoden hjälper.',
    },
    example: {
      title: 'Genomfört exempel: aktivitet om källsortering',
      steps: [
        { label: '1. Målet', text: 'Deltagarna ska kunna sortera fem avfallstyper.' },
        { label: '2. Gruppen', text: 'Blandad ålder och olika läsvana.' },
        { label: '3. Metoden', text: 'Praktisk sorteringsövning i små grupper.' },
        { label: '4. Anpassningen', text: 'Bilder på kärlen används i stället för enbart text.' },
        { label: '5. Utvärderingen', text: 'Nästan alla sorterar rätt, men glas och metall blandas.' },
      ],
    },
    misconceptions: [
      { myth: 'Aktiviteten är målet.', correction: 'Målet är en förmåga, aktiviteten ett medel.' },
      { myth: 'En metod passar alla grupper.', correction: 'Metodvalet beror på mål och grupp.' },
      { myth: 'Anpassning sänker kraven.', correction: 'Anpassning gör målet möjligt att nå.' },
      { myth: 'Planering hindrar flexibilitet.', correction: 'Tydlig planering ger utrymme att följa gruppen.' },
    ],
    exam: [
      'Kunna förklara didaktikens grundfrågor.',
      'Kunna formulera ett mål för en aktivitet.',
      'Kunna motivera ett metodval.',
      'Kunna ge exempel på anpassningar.',
      'Kunna beskriva hur en aktivitet utvärderas.',
      'Kunna motivera varför anpassningar utgår från miljön.',
    ],
    inquiry: 'Planera och genomför en aktivitet och utvärdera den mot målet.',
    assessment:
      'Du visar att du kan området när du kan planera, genomföra och utvärdera undervisning.',
  },

  'bedomning-och-dokumentation': {
    title: 'Bedömning och dokumentation',
    summary:
      'Kapitlet behandlar hur utveckling följs upp, hur dokumentation används och hur återkoppling ges på ett stödjande sätt.',
    concepts: ['observation', 'dokumentation', 'återkoppling', 'bedömning', 'etik'],
    intro: [
      'Uppföljning gör det möjligt att anpassa stödet efter barnets behov.',
      'Kapitlet behandlar dokumentation, bedömning och återkoppling.',
    ],
    parts: [
      {
        heading: '1. Observation',
        paragraphs: [
          'Observation ska utgå från en fråga, annars blir den planlös.',
          'Anteckningar ska beskriva beteenden, inte tolka personlighet.',
          'Flera observationer ger en säkrare bild än en enstaka.',
        ],
      },
      {
        heading: '2. Dokumentation',
        paragraphs: [
          'Dokumentation ska vara saklig, kortfattad och användbar.',
          'Den ska stödja planering och utveckling av verksamheten.',
          'Känsliga uppgifter hanteras enligt regler om personuppgifter.',
        ],
      },
      {
        heading: '3. Bedömning',
        paragraphs: [
          'Bedömning i pedagogiskt arbete ska beskriva vad som fungerar och vad som behöver stöd.',
          'Bedömning av prestation skiljer sig från bedömning av person.',
          'Kriterier ska vara kända i förväg.',
        ],
      },
      {
        heading: '4. Återkoppling',
        paragraphs: [
          'Återkoppling ska vara konkret och riktad mot handlingen.',
          'Feedback om styrkor ger trygghet, feedback om nästa steg ger utveckling.',
          'Återkoppling ska ges nära i tid för att vara användbar.',
        ],
      },
    ],
    model: {
      title: 'Modell: uppföljningen',
      formula: 'fråga + observation + dokumentation + återkoppling',
      symbols: [
        { symbol: 'observation', meaning: 'systematisk iakttagelse av beteenden' },
        { symbol: 'återkoppling', meaning: 'information om hur något gick och vad som kan förbättras' },
        { symbol: 'kriterium', meaning: 'känd grund för bedömning' },
      ],
      note: 'Beskriv det du ser, inte det du tror. Tolkningar ska hållas åtskilda från iakttagelser.',
    },
    process: {
      title: 'Följ upp ett lärande',
      steps: [
        { label: '1. Bestäm frågan', text: 'Vad ska följas upp?' },
        { label: '2. Observera', text: 'Anteckna beteenden och situationer.' },
        { label: '3. Analysera', text: 'Vilka mönster syns?' },
        { label: '4. Ge återkoppling', text: 'Konkret och nära i tid.' },
        { label: '5. Justera stödet', text: 'Vad ändras i planeringen?' },
      ],
      note: 'Skilj på iakttagelse och tolkning i anteckningarna. Det gör analysen pålitligare.',
    },
    example: {
      title: 'Genomfört exempel: uppföljning av språkutveckling',
      steps: [
        { label: '1. Frågan', text: 'Hur använder barnet verb i samtal?' },
        { label: '2. Observationen', text: 'Samtal under en vecka antecknas kort.' },
        { label: '3. Analysen', text: 'Verben används mest i presens.' },
        { label: '4. Återkopplingen', text: 'Vuxna upprepar barnets yttrande i dåtid.' },
        { label: '5. Justeringen', text: 'Aktiviteter med berättelser i dåtid planeras.' },
      ],
    },
    misconceptions: [
      { myth: 'Observation kan göras utan fråga.', correction: 'Utan fråga blir observationen osystematisk.' },
      { myth: 'Dokumentation ska innehålla egna omdömen om barnet.', correction: 'Den ska beskriva iakttagelser sakligt.' },
      { myth: 'Bedömning handlar om att sätta betyg.', correction: 'I pedagogiskt arbete handlar det om att anpassa stöd.' },
      { myth: 'Återkoppling kan sparas till slutet.', correction: 'Den är mest användbar nära situationen.' },
    ],
    exam: [
      'Kunna planera en observation utifrån en fråga.',
      'Kunna skilja på iakttagelse och tolkning.',
      'Kunna beskriva hur dokumentation används.',
      'Kunna ge exempel på konkret återkoppling.',
      'Kunna redogöra för etiska krav vid dokumentation.',
      'Kunna motivera varför kriterier ska vara kända i förväg.',
    ],
    inquiry: 'Genomför en observation och dokumentation och föreslå en anpassning.',
    assessment:
      'Du visar att du kan området när du kan följa upp lärande och ge stödjande återkoppling.',
  },

  'pedagogiskt-ledarskap': {
    title: 'Pedagogiskt ledarskap',
    summary:
      'Kapitlet behandlar hur vuxna leder grupper, förebygger konflikter och skapar trygghet och delaktighet.',
    concepts: ['ledarskap', 'gränssättning', 'konflikt', 'trygghet', 'delaktighet'],
    intro: [
      'Pedagogiskt ledarskap handlar om att skapa förutsättningar för lärande och trygghet.',
      'Kapitlet behandlar ledarskap i grupper av barn och unga.',
    ],
    parts: [
      {
        heading: '1. Ledarskap',
        paragraphs: [
          'Tydliga vuxna ger trygghet genom förutsägbarhet.',
          'Ledarskapet ska vara vänligt men bestämt, inte auktoritärt.',
          'Att förklara varför regler finns ökar acceptansen.',
        ],
      },
      {
        heading: '2. Gränssättning',
        paragraphs: [
          'Gränser ska sättas tidigt och följas konsekvent.',
          'Konsekvens ska vara rimlig och kopplad till handlingen.',
          'Bestraffning som kränker skadar relationen och lär inget.',
        ],
      },
      {
        heading: '3. Konflikter',
        paragraphs: [
          'Konflikter är en del av grupplivet och kan vara utvecklande.',
          'Vuxna behöver stötta samtalet utan att avgöra allt.',
          'Att lyssna på båda parter ger bättre lösningar.',
        ],
      },
      {
        heading: '4. Delaktighet och trygghet',
        paragraphs: [
          'Delaktighet bygger trygghet och ansvar.',
          'Vuxna ska uppmärksamma utsatthet och agera tidigt.',
          'Trygghet kräver både relation och tydliga ramar.',
        ],
      },
    ],
    model: {
      title: 'Modell: pedagogiskt ledarskap',
      formula: 'relation + tydlighet + konsekvens + delaktighet',
      symbols: [
        { symbol: 'gränssättning', meaning: 'tydliga regler för vad som gäller' },
        { symbol: 'konsekvens', meaning: 'förutsebart resultat av en handling' },
        { symbol: 'delaktighet', meaning: 'att få vara med och påverka' },
      ],
      note: 'Barn behöver både vänlighet och tydlighet. Ett av dem räcker inte.',
    },
    process: {
      title: 'Hantera en situation i en grupp',
      steps: [
        { label: '1. Läs situationen', text: 'Vad händer och vilka berörs?' },
        { label: '2. Agera tidigt', text: 'Ingrip innan situationen eskalerar.' },
        { label: '3. Tala sakligt', text: 'Beskriv handlingen, inte personen.' },
        { label: '4. Ge väg framåt', text: 'Vad ska hända i stället?' },
        { label: '5. Följ upp', text: 'Hur gick det och vad behövs?' },
      ],
      note: 'Tala om handlingen, aldrig om barnets person. Det bevarar relationen.',
    },
    example: {
      title: 'Genomfört exempel: bråk vid en aktivitet',
      steps: [
        { label: '1. Situationen', text: 'Två barn vill ha samma material.' },
        { label: '2. Agerandet', text: 'Vuxen går in direkt och avbryter utan att skrika.' },
        { label: '3. Samtalet', text: 'Båda får berätta vad som hände.' },
        { label: '4. Vägen framåt', text: 'De kommer överens om att turas om med timer.' },
        { label: '5. Uppföljningen', text: 'Vuxen följer upp senare och bekräftar lösningen.' },
      ],
    },
    misconceptions: [
      { myth: 'En bra pedagog är alltid snäll.', correction: 'Tydlighet och gränser är en del av tryggheten.' },
      { myth: 'Konflikter ska lösas av vuxna.', correction: 'Barn kan ofta lösa dem med stöd.' },
      { myth: 'Konsekvens är samma sak som straff.', correction: 'Konsekvens ska vara rimlig och kopplad till handlingen.' },
      { myth: 'Regler behöver inte förklaras.', correction: 'Förklaringar ökar acceptans och förståelse.',
      },
    ],
    exam: [
      'Kunna beskriva vad pedagogiskt ledarskap innebär.',
      'Kunna förklara hur gränser sätts på ett tryggt sätt.',
      'Kunna ge exempel på rimliga konsekvenser.',
      'Kunna beskriva hur vuxna kan stötta konfliktlösning.',
      'Kunna förklara varför delaktighet ökar trygghet.',
      'Kunna motivera varför handling och person skiljs åt.',
    ],
    inquiry: 'Analysera ett ledarskapsfall och föreslå ett bemötande med motivering.',
    assessment:
      'Du visar att du kan området när du kan leda grupper med trygghet, tydlighet och delaktighet.',
  },
};

export const specialpedagogik1 = {
  'funktionsnedsattning-och-inkludering': {
    title: 'Funktionsnedsättning och inkludering',
    summary:
      'Kapitlet behandlar olika funktionsnedsättningar, skillnaden mellan hinder och svårighet samt vad inkludering innebär.',
    concepts: ['funktionsnedsättning', 'funktionshinder', 'inkludering', 'tillgänglighet', 'delaktighet'],
    intro: [
      'Inkludering innebär att alla har rätt att delta i gemenskapen på lika villkor.',
      'Kapitlet behandlar funktionsnedsättningar och vad inkludering kräver av miljön.',
    ],
    parts: [
      {
        heading: '1. Begrepp',
        paragraphs: [
          'Funktionsnedsättning beskriver en nedsatt förmåga, funktionshinder uppstår i mötet med miljön.',
          'Samma nedsättning kan ge olika hinder beroende på omgivningen.',
          'Språkbruket påverkar synen på människor och ska vara respektfullt.',
        ],
      },
      {
        heading: '2. Olika nedsättningar',
        paragraphs: [
          'Nedsättningar kan vara fysiska, intellektuella, neuropsykiatriska eller sensoriska.',
          'Kombinationer av nedsättningar är vanliga.',
          'Individuella skillnader är stora inom varje grupp.',
        ],
      },
      {
        heading: '3. Inkludering',
        paragraphs: [
          'Inkludering är mer än att vara fysiskt närvarande.',
          'Det kräver delaktighet i aktiviteter och gemenskap.',
          'Exkludering kan ske genom regler, miljö eller bemötande.',
        ],
      },
      {
        heading: '4. Tillgänglighet',
        paragraphs: [
          'Tillgänglighet omfattar fysisk, kommunikativ och social tillgänglighet.',
          'Information ska ges i former som alla kan ta del av.',
          'Tillgänglighet är en rättighet, inte en extra tjänst.',
        ],
      },
    ],
    model: {
      title: 'Modell: hinder och delaktighet',
      formula: 'nedsättning + miljö = hinder eller möjlighet',
      symbols: [
        { symbol: 'funktionshinder', meaning: 'hinder som uppstår i mötet mellan person och miljö' },
        { symbol: 'inkludering', meaning: 'att alla deltar i gemenskapen på lika villkor' },
        { symbol: 'tillgänglighet', meaning: 'att miljö och information fungerar för alla' },
      ],
      note: 'Hindret sitter ofta i miljön, inte i personen. Fråga vad som kan förändras runt omkring.',
    },
    process: {
      title: 'Analysera ett hinder i verksamheten',
      steps: [
        { label: '1. Beskriv situationen', text: 'Vad försöker personen göra?' },
        { label: '2. Identifiera hindret', text: 'Vad i miljön eller bemötandet stoppar?' },
        { label: '3. Pröva lösningar', text: 'Vilka förändringar är möjliga?' },
        { label: '4. Föreslå åtgärd', text: 'Vad görs först och av vem?' },
        { label: '5. Följ upp', text: 'Blev personen delaktig?' },
      ],
      note: 'Utgå från personens mål, inte från nedsättningen. Det styr vilken lösning som behövs.',
    },
    example: {
      title: 'Genomfört exempel: hinder i en aktivitet',
      steps: [
        { label: '1. Situationen', text: 'Ett barn vill delta i en gruppaktivitet utomhus.' },
        { label: '2. Hindret', text: 'Underlaget är ojämnt och aktiviteten kräver spring.' },
        { label: '3. Lösningarna', text: 'Aktiviteten flyttas eller reglerna ändras.' },
        { label: '4. Åtgärden', text: 'En variant utan spring införs för hela gruppen.' },
        { label: '5. Uppföljningen', text: 'Barnet deltar aktivt och ingen pekas ut.' },
      ],
    },
    misconceptions: [
      { myth: 'Funktionsnedsättning och funktionshinder är samma sak.', correction: 'Hindret uppstår i mötet med miljön.' },
      { myth: 'Inkludering betyder att alla gör exakt samma sak.', correction: 'Inkludering innebär delaktighet utifrån förutsättningar.' },
      { myth: 'Alla med samma diagnos har samma behov.', correction: 'Individuella skillnader är stora.' },
      { myth: 'Tillgänglighet är en fråga för specialister.', correction: 'Alla som möter människor ansvarar för tillgänglighet.' },
    ],
    exam: [
      'Kunna skilja på funktionsnedsättning och funktionshinder.',
      'Kunna ge exempel på olika typer av nedsättningar.',
      'Kunna förklara vad inkludering innebär.',
      'Kunna beskriva olika former av tillgänglighet.',
      'Kunna analysera ett hinder i en verksamhet.',
      'Kunna motivera åtgärder som ökar delaktighet.',
    ],
    inquiry: 'Analysera en verksamhet ur tillgänglighetssynpunkt och föreslå åtgärder.',
    assessment:
      'Du visar att du kan området när du kan analysera hinder och arbeta för inkludering.',
  },

  'anpassningar-och-stod': {
    title: 'Anpassningar och stöd',
    summary:
      'Kapitlet behandlar hur stöd kan utformas, skillnaden mellan olika stödnivåer och hur anpassningar följs upp.',
    concepts: ['anpassning', 'särskilt stöd', 'hjälpmedel', 'tydliggörande', 'uppföljning'],
    intro: [
      'Stöd ska göra det möjligt att delta, inte peka ut någon som avvikande.',
      'Kapitlet behandlar anpassningar och stödinsatser i pedagogisk verksamhet.',
    ],
    parts: [
      {
        heading: '1. Generella anpassningar',
        paragraphs: [
          'Generella anpassningar fungerar för många och gynnar hela gruppen.',
          'Tydliga instruktioner, bildstöd och struktur är vanliga exempel.',
          'De kräver ingen särskild utredning och kan införas direkt.',
        ],
      },
      {
        heading: '2. Individuellt stöd',
        paragraphs: [
          'Individuellt stöd utgår från en persons specifika behov.',
          'Stödet kan gälla tid, hjälpmedel eller personligt stöd.',
          'Beslut om särskilt stöd ska bygga på dokumenterad kartläggning.',
        ],
      },
      {
        heading: '3. Hjälpmedel',
        paragraphs: [
          'Hjälpmedel kan vara tekniska, pedagogiska eller fysiska.',
          'Hjälpmedlet ska tränas in så att det används i vardagen.',
          'Hjälpmedel ersätter inte bemötande och relation.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Insatser ska följas upp och justeras.',
          'Barnet och vårdnadshavare ska vara delaktiga i planeringen.',
          'Stöd som inte fungerar ska ändras, inte fortsätta av vana.',
        ],
      },
    ],
    model: {
      title: 'Modell: stödnivåer',
      formula: 'generell anpassning + riktat stöd + individuellt stöd',
      symbols: [
        { symbol: 'generell anpassning', meaning: 'förändring som gynnar hela gruppen' },
        { symbol: 'hjälpmedel', meaning: 'redskap som gör deltagande möjligt' },
        { symbol: 'kartläggning', meaning: 'systematisk beskrivning av behov' },
      ],
      note: 'Börja med generella anpassningar. De löser ofta mer än väntat, för fler än väntat.',
    },
    process: {
      title: 'Planera ett stöd',
      steps: [
        { label: '1. Kartlägg', text: 'Vad fungerar och var uppstår hinder?' },
        { label: '2. Pröva generellt', text: 'Vilka anpassningar gynnar alla?' },
        { label: '3. Komplettera individuellt', text: 'Vad behövs särskilt för personen?' },
        { label: '4. Genomför', text: 'Vem gör vad och när?' },
        { label: '5. Följ upp', text: 'Fungerar stödet och ska det ändras?' },
      ],
      note: 'Skriv ned vad som ska följas upp. Annars blir uppföljningen en känsla, inte ett resultat.',
    },
    example: {
      title: 'Genomfört exempel: stöd vid samling',
      steps: [
        { label: '1. Kartläggningen', text: 'Ett barn har svårt att sitta stilla länge.' },
        { label: '2. Generellt', text: 'Samlingen delas upp i två kortare pass för alla.' },
        { label: '3. Individuellt', text: 'Barnet får en egen plats vid kanten och ett bildschema.' },
        { label: '4. Genomförandet', text: 'Personal ansvarar för bildschemat.' },
        { label: '5. Uppföljningen', text: 'Barnet deltar längre och lämnar sällan samlingen.' },
      ],
    },
    misconceptions: [
      { myth: 'Stöd ska alltid vara individuellt.', correction: 'Generella anpassningar löser ofta behoven för hela gruppen.' },
      { myth: 'Hjälpmedel löser problemet automatiskt.', correction: 'De måste tränas in och kombineras med bemötande.' },
      { myth: 'Beslut om stöd kan fattas utan kartläggning.', correction: 'Stöd ska bygga på dokumenterat behov.' },
      { myth: 'Stöd som införts ska fortsätta.', correction: 'Det ska följas upp och ändras när behoven ändras.' },
    ],
    exam: [
      'Kunna skilja på generella anpassningar och individuellt stöd.',
      'Kunna ge exempel på hjälpmedel i pedagogisk verksamhet.',
      'Kunna beskriva hur en kartläggning görs.',
      'Kunna planera en stödinsats med ansvar och tid.',
      'Kunna beskriva hur stöd följs upp.',
      'Kunna motivera varför generella anpassningar prövas först.',
    ],
    inquiry: 'Planera och genomför en anpassning och följ upp resultatet.',
    assessment:
      'Du visar att du kan området när du kan planera, genomföra och följa upp stöd.',
  },

  'samverkan-och-bemotande': {
    title: 'Samverkan och bemötande',
    summary:
      'Kapitlet behandlar samarbete mellan yrkesgrupper, bemötande av barn och vårdnadshavare samt sekretess.',
    concepts: ['samverkan', 'bemötande', 'sekretess', 'delaktighet', 'ansvar'],
    intro: [
      'Barn som behöver stöd möter många vuxna. Samverkan avgör om stödet håller samman.',
      'Kapitlet behandlar samarbete, bemötande och regler för informationsdelning.',
    ],
    parts: [
      {
        heading: '1. Samverkan',
        paragraphs: [
          'Samverkan kräver tydliga roller och gemensamma mål.',
          'Information ska delas så att alla arbetar mot samma plan.',
          'Otydligt ansvar leder till att insatser krockar eller uteblir.',
        ],
      },
      {
        heading: '2. Bemötande',
        paragraphs: [
          'Bemötande ska vara respektfullt och utgå från personens egen upplevelse.',
          'Vårdnadshavare ska mötas som samarbetspartner, inte som problem.',
          'Språk och ton påverkar om samarbetet blir möjligt.',
        ],
      },
      {
        heading: '3. Sekretess',
        paragraphs: [
          'Uppgifter om enskilda personer skyddas av sekretess.',
          'Information får delas när det behövs för verksamheten och reglerna tillåter.',
          'Tystnadsplikt gäller även utanför arbetet.',
        ],
      },
      {
        heading: '4. Ansvar',
        paragraphs: [
          'Varje yrkesroll har ett ansvar inom sitt område.',
          'Att lämna över information är en del av ansvaret.',
          'Ansvaret omfattar även att säga till när något inte fungerar.',
        ],
      },
    ],
    model: {
      title: 'Modell: samverkan',
      formula: 'gemensamt mål + tydliga roller + delad information',
      symbols: [
        { symbol: 'sekretess', meaning: 'skydd för uppgifter om enskilda' },
        { symbol: 'samverkan', meaning: 'gemensamt arbete mot samma mål' },
        { symbol: 'delaktighet', meaning: 'att barn och vårdnadshavare är med i planeringen' },
      ],
      note: 'Sekretess skyddar personen. Dela information när det behövs, men bara rätt information.',
    },
    process: {
      title: 'Planera en samverkan',
      steps: [
        { label: '1. Bestäm målet', text: 'Vad ska samverkan leda till?' },
        { label: '2. Fördela roller', text: 'Vem ansvarar för vad?' },
        { label: '3. Kontrollera sekretessen', text: 'Vilken information får delas och med vem?' },
        { label: '4. Involvera', text: 'Barn och vårdnadshavare deltar i planeringen.' },
        { label: '5. Följ upp', text: 'Fungerar samverkan och stödet?' },
      ],
      note: 'Kontrollera sekretessen innan mötet. Det är svårt att ta tillbaka delad information.',
    },
    example: {
      title: 'Genomfört exempel: övergång mellan skolor',
      steps: [
        { label: '1. Målet', text: 'Barnet ska få ett sammanhängande stöd efter skolbytet.' },
        { label: '2. Rollerna', text: 'Lärare, specialpedagog och vårdnadshavare ansvarar för olika delar.' },
        { label: '3. Sekretessen', text: 'Vårdnadshavare samtycker till överlämningen.' },
        { label: '4. Involveringen', text: 'Barnet beskriver vad som fungerat bra tidigare.' },
        { label: '5. Uppföljningen', text: 'Uppföljningsmöte efter sex veckor.' },
      ],
    },
    misconceptions: [
      { myth: 'Sekretess hindrar allt samarbete.', correction: 'Information får delas när reglerna tillåter och syftet kräver det.' },
      { myth: 'Vårdnadshavare ska informeras först efter att beslut fattats.', correction: 'De ska vara delaktiga i planeringen.' },
      { myth: 'Tystnadsplikt gäller bara på arbetstid.', correction: 'Den gäller även i andra sammanhang.' },
      { myth: 'Samverkan löser sig om alla är engagerade.', correction: 'Den kräver tydliga roller och mål.' },
    ],
    exam: [
      'Kunna beskriva vad som krävs för fungerande samverkan.',
      'Kunna ge exempel på ett respektfullt bemötande.',
      'Kunna redogöra för sekretessens innebörd.',
      'Kunna beskriva hur information delas på rätt sätt.',
      'Kunna förklara varför vårdnadshavare ska vara delaktiga.',
      'Kunna motivera varför ansvar ska vara tydligt fördelat.',
    ],
    inquiry: 'Planera en samverkan kring ett barn och redovisa roller, sekretess och uppföljning.',
    assessment:
      'Du visar att du kan området när du kan samverka och bemöta enligt sekretess och etik.',
  },
};

export const halsopedagogik1 = {
  'halsa-och-halsobegrepp': {
    title: 'Hälsa och hälsobegrepp',
    summary:
      'Kapitlet behandlar olika sätt att förstå hälsa, frisk- och riskfaktorer samt hur levnadsvanor påverkar hälsan.',
    concepts: ['hälsa', 'friskfaktor', 'riskfaktor', 'levnadsvana', 'folksjukdom'],
    intro: [
      'Hälsa är mer än frånvaro av sjukdom och påverkas av livsvillkor, miljö och vanor.',
      'Kapitlet behandlar hälsobegreppet och faktorer som påverkar hälsan.',
    ],
    parts: [
      {
        heading: '1. Hälsobegrepp',
        paragraphs: [
          'Hälsa kan förstås som frånvaro av sjukdom eller som förmåga att nå sina mål.',
          'Hälsa beskrivs ofta som fysisk, psykisk och social.',
          'Upplevelsen av hälsa skiljer sig mellan människor i samma situation.',
        ],
      },
      {
        heading: '2. Frisk- och riskfaktorer',
        paragraphs: [
          'Fysisk aktivitet, sömn, kost och socialt stöd är friskfaktorer.',
          'Stress, tobak, ensamhet och sömnbrist är riskfaktorer.',
          'Faktorerna samverkar och förstärker varandra.',
        ],
      },
      {
        heading: '3. Livsvillkor',
        paragraphs: [
          'Utbildning, arbete, boende och ekonomi påverkar hälsan.',
          'Hälsoskillnader mellan grupper förklaras till stor del av livsvillkor.',
          'Hälsa ska förstås både på individ- och samhällsnivå.',
        ],
      },
      {
        heading: '4. Folksjukdomar',
        paragraphs: [
          'Folksjukdomar är vanliga sjukdomar som påverkar befolkningen som helhet.',
          'Förebyggande arbete riktas mot både individer och miljöer.',
          'Tidiga insatser ger större effekt än sena.',
        ],
      },
    ],
    model: {
      title: 'Modell: hälsans faktorer',
      formula: 'livsvillkor + levnadsvanor + miljö + socialt stöd',
      symbols: [
        { symbol: 'friskfaktor', meaning: 'förhållande som stärker hälsan' },
        { symbol: 'riskfaktor', meaning: 'förhållande som ökar risken för ohälsa' },
        { symbol: 'folksjukdom', meaning: 'vanligt förekommande sjukdom i befolkningen' },
      ],
      note: 'Hälsa är inte enbart ett individuellt ansvar. Livsvillkoren sätter ramarna.',
    },
    process: {
      title: 'Analysera en hälsosituation',
      steps: [
        { label: '1. Beskriv hälsan', text: 'Vilka tecken på hälsa eller ohälsa finns?' },
        { label: '2. Identifiera faktorerna', text: 'Vilka frisk- och riskfaktorer finns?' },
        { label: '3. Se på livsvillkoren', text: 'Vilka yttre förhållanden påverkar?' },
        { label: '4. Föreslå insats', text: 'Vad kan förändras och av vem?' },
        { label: '5. Följ upp', text: 'Hur påverkas hälsan över tid?' },
      ],
      note: 'Analysera villkoren innan du föreslår vaneförändringar. Annars blir råden omöjliga att följa.',
    },
    example: {
      title: 'Genomfört exempel: stress hos en elevgrupp',
      steps: [
        { label: '1. Hälsan', text: 'Eleverna rapporterar sömnbrist och oro.' },
        { label: '2. Faktorerna', text: 'Hög arbetsbelastning och brist på återhämtning.' },
        { label: '3. Livsvillkoren', text: 'Schema med sena provperioder förstärker stressen.' },
        { label: '4. Insatsen', text: 'Provperioder sprids ut och raster skyddas.' },
        { label: '5. Uppföljningen', text: 'Enkät efter terminen visar bättre sömn och lägre stress.' },
      ],
    },
    misconceptions: [
      { myth: 'Hälsa är samma sak som att inte vara sjuk.', correction: 'Hälsa omfattar även psykiskt och socialt välbefinnande.' },
      { myth: 'Hälsa är enbart ett individuellt ansvar.', correction: 'Livsvillkor och miljö påverkar kraftigt.' },
      { myth: 'Riskfaktorer leder alltid till sjukdom.', correction: 'De ökar risken men avgör inte utfallet.' },
      { myth: 'Förebyggande arbete ger ingen effekt.', correction: 'Tidiga insatser har stor effekt på befolkningsnivå.' },
    ],
    exam: [
      'Kunna redogöra för olika sätt att förstå hälsa.',
      'Kunna skilja på frisk- och riskfaktorer.',
      'Kunna ge exempel på livsvillkorens betydelse.',
      'Kunna beskriva vad en folksjukdom är.',
      'Kunna analysera en hälsosituation.',
      'Kunna motivera varför insatser ska riktas mot både individ och miljö.',
    ],
    inquiry: 'Analysera hälsan i en grupp och föreslå en hälsofrämjande insats.',
    assessment:
      'Du visar att du kan området när du kan analysera hälsa utifrån faktorer och livsvillkor.',
  },

  'salutogent-forhallningssatt': {
    title: 'Salutogent förhållningssätt',
    summary:
      'Kapitlet behandlar det salutogena perspektivet, KASAM och hur delaktighet och begriplighet stärker hälsan.',
    concepts: ['salutogenes', 'KASAM', 'begriplighet', 'hanterbarhet', 'meningsfullhet'],
    intro: [
      'Det salutogena perspektivet frågar vad som gör människor friska, inte bara vad som gör dem sjuka.',
      'Kapitlet behandlar KASAM och hälsofrämjande förhållningssätt.',
    ],
    parts: [
      {
        heading: '1. Salutogenes',
        paragraphs: [
          'Salutogenes fokuserar på friskfaktorer och resurser.',
          'Perspektivet kompletterar det patogena som utgår från sjukdom och risk.',
          'Arbetssättet blir att stärka det som redan fungerar.',
        ],
      },
      {
        heading: '2. KASAM',
        paragraphs: [
          'KASAM står för känsla av sammanhang och bygger på tre delar.',
          'Begriplighet handlar om att förstå sin situation.',
          'Hanterbarhet handlar om resurser, och meningsfullhet om motivation.',
        ],
      },
      {
        heading: '3. Delaktighet och inflytande',
        paragraphs: [
          'Delaktighet stärker både begriplighet och meningsfullhet.',
          'Jämställdhet och inflytande påverkar hälsan i grupper och organisationer.',
          'Att bli lyssnad på är en hälsofrämjande handling.',
        ],
      },
      {
        heading: '4. Tillämpning',
        paragraphs: [
          'Ett salutogent arbetssätt börjar med att kartlägga resurser.',
          'Insatser ska bygga vidare på det som fungerar.',
          'Språk och bemötande påverkar känslan av sammanhang.',
        ],
      },
    ],
    model: {
      title: 'Modell: KASAM',
      formula: 'begriplighet + hanterbarhet + meningsfullhet',
      symbols: [
        { symbol: 'salutogenes', meaning: 'perspektiv på vad som skapar hälsa' },
        { symbol: 'begriplighet', meaning: 'att förstå vad som händer och varför' },
        { symbol: 'meningsfullhet', meaning: 'att uppleva motivation och mening' },
      ],
      note: 'Meningsfullhet är den del som oftast driver de andra två. Utan den håller ingen förändring.',
    },
    process: {
      title: 'Arbeta salutogent',
      steps: [
        { label: '1. Kartlägg resurser', text: 'Vad fungerar redan för personen eller gruppen?' },
        { label: '2. Bedöm KASAM', text: 'Vilka delar är svaga?' },
        { label: '3. Skapa begriplighet', text: 'Förklara vad som händer och varför.' },
        { label: '4. Stärk hanterbarhet', text: 'Ge resurser och konkreta verktyg.' },
        { label: '5. Stärk meningsfullhet', text: 'Knyt insatsen till det personen vill uppnå.' },
      ],
      note: 'Börja med resurserna. Det ger motivation att fortsätta med det som är svårt.',
    },
    example: {
      title: 'Genomfört exempel: stöd till en grupp med hög frånvaro',
      steps: [
        { label: '1. Resurserna', text: 'Flera i gruppen har starka intressen och bra kamratstöd.' },
        { label: '2. KASAM', text: 'Begripligheten är låg kring frånvaroregler.' },
        { label: '3. Begripligheten', text: 'Regler och rutiner förklaras och diskuteras.' },
        { label: '4. Hanterbarheten', text: 'En kontaktperson finns för att fånga upp frånvaro.' },
        { label: '5. Meningsfullheten', text: 'Aktiviteter knyts till elevernas egna intressen.' },
      ],
    },
    misconceptions: [
      { myth: 'Salutogenes betyder att bortse från sjukdom.', correction: 'Det kompletterar sjukdomsperspektivet med friskfaktorer.' },
      { myth: 'KASAM är ett test som mäter hälsa.', correction: 'Det är ett begrepp för känsla av sammanhang.' },
      { myth: 'Delaktighet är en frivillig bonus.', correction: 'Delaktighet påverkar hälsan direkt.' },
      { myth: 'Positivt tänkande ersätter förändringar i villkoren.', correction: 'Hälsoarbete kräver både förhållningssätt och strukturer.' },
    ],
    exam: [
      'Kunna förklara vad salutogenes innebär.',
      'Kunna redogöra för KASAM:s tre delar.',
      'Kunna ge exempel på hur begriplighet kan stärkas.',
      'Kunna beskriva hur delaktighet påverkar hälsa.',
      'Kunna tillämpa ett salutogent arbetssätt i ett fall.',
      'Kunna motivera varför resurser kartläggs först.',
    ],
    inquiry: 'Arbeta salutogent med en grupp och redovisa hur KASAM påverkades.',
    assessment:
      'Du visar att du kan området när du kan tillämpa ett salutogent förhållningssätt.',
  },

  'halsoframjande-arbete': {
    title: 'Hälsofrämjande arbete',
    summary:
      'Kapitlet behandlar hur hälsofrämjande insatser planeras, genomförs, dokumenteras och utvärderas på individ-, grupp- och samhällsnivå.',
    concepts: ['hälsofrämjande', 'folkhälsoarbete', 'planering', 'utvärdering', 'målgrupp'],
    intro: [
      'Hälsofrämjande arbete ska vara planerat, genomfört och följt upp för att ge effekt.',
      'Kapitlet behandlar arbetssättet från analys till utvärdering.',
    ],
    parts: [
      {
        heading: '1. Nivåer',
        paragraphs: [
          'Insatser kan riktas mot individer, grupper eller samhället.',
          'Strukturella insatser når fler men kräver beslut och resurser.',
          'Individuella insatser kan bli mer träffsäkra men når färre.',
        ],
      },
      {
        heading: '2. Planering',
        paragraphs: [
          'Planeringen utgår från en kartläggning av behov och resurser.',
          'Målet ska vara mätbart och realistiskt.',
          'Målgruppen ska vara tydligt avgränsad.',
        ],
      },
      {
        heading: '3. Genomförande',
        paragraphs: [
          'Metoden ska passa målgrupp och mål.',
          'Delaktighet ökar chansen att insatsen accepteras.',
          'Samverkan med andra aktörer kan behövas för att nå effekt.',
        ],
      },
      {
        heading: '4. Utvärdering',
        paragraphs: [
          'Utvärderingen jämför resultat med mål.',
          'Både process och effekt kan utvärderas.',
          'Resultatet ska användas för att förbättra nästa insats.',
        ],
      },
    ],
    model: {
      title: 'Modell: hälsoinsatsen',
      formula: 'behov + mål + metod + genomförande + utvärdering',
      symbols: [
        { symbol: 'målgrupp', meaning: 'den grupp insatsen riktas mot' },
        { symbol: 'folkhälsoarbete', meaning: 'arbete för befolkningens hälsa' },
        { symbol: 'utvärdering', meaning: 'systematisk bedömning av resultat' },
      ],
      note: 'Ett mål som inte går att mäta går inte att utvärdera. Formulera det konkret.',
    },
    process: {
      title: 'Planera en hälsoinsats',
      steps: [
        { label: '1. Kartlägg behovet', text: 'Vad är problemet och för vem?' },
        { label: '2. Formulera mål', text: 'Vad ska uppnås och när?' },
        { label: '3. Välj metod', text: 'Vad fungerar för denna målgrupp?' },
        { label: '4. Genomför', text: 'Med ansvar, tid och delaktighet.' },
        { label: '5. Utvärdera', text: 'Nåddes målet och vad ska ändras?' },
      ],
      note: 'Planera utvärderingen innan insatsen startar. Då vet du vilka data som behövs.',
    },
    example: {
      title: 'Genomfört exempel: rörelsepaus i en klass',
      steps: [
        { label: '1. Behovet', text: 'Eleverna sitter stilla länge och tappar koncentration.' },
        { label: '2. Målet', text: 'Två rörelsepauser per dag under en termin.' },
        { label: '3. Metoden', text: 'Korta pass ledda av elever i tur och ordning.' },
        { label: '4. Genomförandet', text: 'Schema och ansvariga elever utses.' },
        { label: '5. Utvärderingen', text: 'Eleverna upplever bättre koncentration och pauserna fortsätter.' },
      ],
    },
    misconceptions: [
      { myth: 'Hälsoinformation räcker som insats.', correction: 'Kunskap behöver kombineras med stöd och villkor.' },
      { myth: 'Alla insatser passar alla målgrupper.', correction: 'Metoden måste anpassas efter målgrupp och behov.' },
      { myth: 'Utvärdering kan göras i efterhand utan planering.', correction: 'Data måste samlas in under insatsen.' },
      { myth: 'Individuella insatser är alltid effektivast.', correction: 'Strukturella insatser når fler och ger ofta större effekt.' },
    ],
    exam: [
      'Kunna beskriva hälsofrämjande arbete på olika nivåer.',
      'Kunna formulera ett mätbart mål för en insats.',
      'Kunna välja metod utifrån målgrupp.',
      'Kunna beskriva hur en insats dokumenteras.',
      'Kunna förklara skillnaden mellan process- och effektutvärdering.',
      'Kunna motivera varför utvärdering planeras i förväg.',
    ],
    inquiry: 'Planera, genomför och utvärdera en hälsofrämjande insats.',
    assessment:
      'Du visar att du kan området när du kan planera och utvärdera hälsofrämjande arbete.',
  },
};
