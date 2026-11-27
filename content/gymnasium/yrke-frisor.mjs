// Yrkesämnen – Hantverksprogrammet, inriktning frisör.
//
// Hårvård och salongskunskap 1 och Hårvård och salongskunskap 2.

export const harvardOchSalongskunskap1 = {
  'hygien-och-sakerhet-i-salong': {
    title: 'Hygien och säkerhet i salongen',
    summary:
      'Kapitlet behandlar hygienrutiner, desinfektion, hantering av kemikalier och hur skador på hår och hud förebyggs.',
    concepts: ['hygien', 'desinfektion', 'kemikalie', 'allergi', 'arbetsställning'],
    intro: [
      'I en salong möts många människor och kemiska produkter dagligen. Hygien och säkerhet är därför grundläggande.',
      'Kapitlet behandlar rutiner som skyddar kunden, personalen och verksamheten.',
    ],
    parts: [
      {
        heading: '1. Hygienrutiner',
        paragraphs: [
          'Händer ska tvättas före och efter varje kund, och handskar används vid behov.',
          'Verktyg som kan komma i kontakt med hud eller sår ska desinfekteras mellan kunder.',
          'Handdukar och kappor ska vara rena och användas för en kund i taget.',
        ],
      },
      {
        heading: '2. Kemikalier',
        paragraphs: [
          'Färg, blekmedel och permanentvätska ska doseras enligt tillverkarens anvisning.',
          'Säkerhetsdatablad ska finnas tillgängliga och skyddsutrustning användas.',
          'Blanda aldrig produkter utanför anvisning, eftersom det kan ge kraftiga reaktioner.',
        ],
      },
      {
        heading: '3. Allergi och överkänslighet',
        paragraphs: [
          'Hårfärg kan ge allergisk reaktion, och kunden ska alltid tillfrågas om tidigare reaktioner.',
          'Ett förtest ska erbjudas när produktens anvisning kräver det.',
          'Vid rodnad eller sveda ska behandlingen avbrytas och produkten sköljas bort.',
        ],
      },
      {
        heading: '4. Ergonomi',
        paragraphs: [
          'Arbetshöjd ska anpassas så att arbetet kan utföras utan att ryggen böjs.',
          'Variation mellan arbetsuppgifter minskar belastningen.',
          'Saxar ska vara skötta och anpassade för att minska påfrestning på händer.',
        ],
      },
    ],
    model: {
      title: 'Modell: säker behandling',
      formula: 'rena händer + desinficerade verktyg + rätt dosering + kontroll',
      symbols: [
        { symbol: 'desinfektion', meaning: 'behandling som tar bort smitta från verktyg' },
        { symbol: 'förtest', meaning: 'test av produkt innan behandling' },
        { symbol: 'säkerhetsdatablad', meaning: 'information om risker med en kemikalie' },
      ],
      note: 'Ett förtest tar några minuter. En allergisk reaktion kan ge besvär i veckor.',
    },
    process: {
      title: 'Förbered en behandling',
      steps: [
        { label: '1. Fråga kunden', text: 'Har kunden haft reaktioner tidigare?' },
        { label: '2. Kontrollera hårbotten', text: 'Sår, rodnad eller annat som påverkar behandlingen?' },
        { label: '3. Förbered verktyg', text: 'Rena och desinficerade redskap.' },
        { label: '4. Dosera', text: 'Följ tillverkarens anvisning och använd skydd.' },
        { label: '5. Följ upp', text: 'Fråga kunden under behandlingen och observera reaktioner.' },
      ],
      note: 'Dokumentera kundens uppgifter om allergi. Nästa behandling behöver samma information.',
    },
    example: {
      title: 'Genomfört exempel: färgning med känslig hårbotten',
      steps: [
        { label: '1. Frågan', text: 'Kunden har tidigare fått sveda vid färgning.' },
        { label: '2. Kontrollen', text: 'Hårbotten är irriterad och behandlingen skjuts upp.' },
        { label: '3. Verktygen', text: 'Redskap desinficeras och engångshandskar används.' },
        { label: '4. Doseringen', text: 'En mildare produkt väljs och anvisningen följs exakt.' },
        { label: '5. Uppföljningen', text: 'Kunden observeras och reaktionen dokumenteras.' },
      ],
    },
    misconceptions: [
      { myth: 'Verktyg behöver bara rengöras mellan kunder.', correction: 'Verktyg som kan bära smitta ska desinficeras.' },
      { myth: 'Allergi visar sig alltid direkt.', correction: 'Reaktioner kan komma först efter flera behandlingar.' },
      { myth: 'Mer produkt ger bättre resultat.', correction: 'Dosering enligt anvisning ger förutsägbart resultat och minskar risken.' },
      { myth: 'Ergonomi är en fråga om vana.', correction: 'Arbetshöjd och variation behövs för att förebygga belastningsskador.' },
    ],
    exam: [
      'Kunna beskriva tre hygienrutiner i salongen.',
      'Kunna redogöra för hantering av hårfärg.',
      'Kunna förklara varför förtest görs.',
      'Kunna beskriva vad som görs vid en allergisk reaktion.',
      'Kunna ge exempel på ergonomiska åtgärder.',
      'Kunna motivera varför verktyg desinficeras.',
    ],
    inquiry: 'Skriv en hygienrutin för en salong och motivera varje moment.',
    assessment:
      'Du visar att du kan området när du kan arbeta hygieniskt och säkert med kemikalier.',
  },

  'kundbemotande-och-konsultation': {
    title: 'Kundbemötande och konsultation',
    summary:
      'Kapitlet behandlar hur en konsultation genomförs, hur kundens önskemål och hårets förutsättningar vägs samman och hur man ger råd som håller.',
    concepts: ['konsultation', 'önskemål', 'hårtyp', 'rådgivning', 'förväntan'],
    intro: [
      'En behandling börjar med ett samtal, inte med saxen. Konsultationen avgör om resultatet blir det kunden förväntar sig.',
      'Kapitlet behandlar samtalet före behandlingen och hur råd ges.',
    ],
    parts: [
      {
        heading: '1. Kartlägga önskemål',
        paragraphs: [
          'Kunden beskriver sitt önskemål, och bilder kan användas för att undvika missförstånd.',
          'Frågor om vardagsrutiner visar hur mycket tid kunden vill lägga på styling.',
          'Förväntningar ska klargöras innan behandlingen börjar.',
        ],
      },
      {
        heading: '2. Bedöma förutsättningar',
        paragraphs: [
          'Hårtyp, hårkvalitet och tidigare behandlingar påverkar vad som är möjligt.',
          'Hårbottens skick och eventuella skador styr val av metod.',
          'Om önskemålet inte är möjligt ska det sägas direkt, med ett alternativ.',
        ],
      },
      {
        heading: '3. Rådgivning',
        paragraphs: [
          'Råd ska vara konkreta och möjliga att följa hemma.',
          'Produktrekommendationer ska utgå från kundens hår, inte från försäljningsmål.',
          'Kunden ska förstå hur resultatet bevaras bäst.',
        ],
      },
      {
        heading: '4. Professionellt samtal',
        paragraphs: [
          'Kunden ska bemötas respektfullt oavsett önskemål och bakgrund.',
          'Personliga samtal ska stanna i salongen.',
          'Tystnad kan vara ett önskemål. Kunden behöver inte underhållas.',
        ],
      },
    ],
    model: {
      title: 'Modell: konsultationen',
      formula: 'önskemål + förutsättning + förslag + överenskommelse',
      symbols: [
        { symbol: 'konsultation', meaning: 'samtal före behandling om önskemål och möjligheter' },
        { symbol: 'hårkvalitet', meaning: 'hårets struktur, tjocklek och skick' },
        { symbol: 'hemmarutin', meaning: 'kundens vanor för vård och styling' },
      ],
      note: 'En överenskommelse innan behandlingen förebygger fler missnöjen än någon teknisk färdighet.',
    },
    process: {
      title: 'Genomför en konsultation',
      steps: [
        { label: '1. Lyssna', text: 'Vad vill kunden uppnå, och varför?' },
        { label: '2. Undersök', text: 'Bedöm hår och hårbotten.' },
        { label: '3. Föreslå', text: 'Vilka alternativ är möjliga och vad krävs?' },
        { label: '4. Kom överens', text: 'Bekräfta metod, tid och pris.' },
        { label: '5. Följ upp', text: 'Fråga efter resultatet och ge hemmaråd.' },
      ],
      note: 'Upprepa överenskommelsen innan du börjar. Det tar tio sekunder och sparar en hel behandling.',
    },
    example: {
      title: 'Genomfört exempel: kund vill ljusare hår',
      steps: [
        { label: '1. Önskemålet', text: 'Kunden vill gå från mörkbrunt till ljusblont.' },
        { label: '2. Förutsättningen', text: 'Håret är tidigare färgat och skadat i topparna.' },
        { label: '3. Förslaget', text: 'Ljusning i två steg med vård mellan behandlingarna.' },
        { label: '4. Överenskommelsen', text: 'Kunden godkänner tid, pris och förväntat resultat.' },
        { label: '5. Uppföljningen', text: 'Kunden får hemmaråd och tid för andra steget.' },
      ],
    },
    misconceptions: [
      { myth: 'Kunden vet alltid vad som är möjligt.', correction: 'Det är yrkespersonens ansvar att förklara förutsättningarna.' },
      { myth: 'Man ska hålla med kunden även när resultatet inte går att uppnå.', correction: 'Ett tydligt besked med alternativ är mer professionellt.' },
      { myth: 'Fler produkter ger bättre rådgivning.', correction: 'Råd ska vara få, konkreta och anpassade till kundens vardag.' },
      { myth: 'Tystnad är ett tecken på missnöje.', correction: 'Många kunder vill vila under behandlingen.' },
    ],
    exam: [
      'Kunna beskriva hur en konsultation genomförs.',
      'Kunna förklara vilka förutsättningar som bedöms före behandling.',
      'Kunna ge exempel på hur ett önskemål kan omformas.',
      'Kunna förklara varför överenskommelsen upprepas.',
      'Kunna ge konkreta hemmaråd.',
      'Kunna motivera varför råd inte ska styras av försäljning.',
    ],
    inquiry: 'Genomför en konsultation i rollspel och skriv ner överenskommelsen.',
    assessment:
      'Du visar att du kan området när du kan genomföra en konsultation som leder till ett förväntat resultat.',
  },

  'salongsrutiner-och-service': {
    title: 'Salongsrutiner och service',
    summary:
      'Kapitlet behandlar bokning, tidsplanering, service under besöket och hur salongen hålls ordnad och trygg.',
    concepts: ['bokning', 'tidsplanering', 'service', 'ordning', 'betalning'],
    intro: [
      'Salongens rutiner avgör om kunden får den tid och uppmärksamhet som utlovats.',
      'Kapitlet behandlar bokning, tidsplanering och service under besöket.',
    ],
    parts: [
      {
        heading: '1. Bokning',
        paragraphs: [
          'Bokningen ska innehålla behandling, tidsåtgång och eventuella förberedelser.',
          'Återbokning erbjuds innan kunden lämnar salongen.',
          'Avbokningsregler ska vara tydliga och kommuniceras i förväg.',
        ],
      },
      {
        heading: '2. Tidsplanering',
        paragraphs: [
          'Varje behandling har en realistisk tidsram som räknar in förberedelse och avslut.',
          'Förseningar ska meddelas kunden i tid.',
          'Tid mellan kunder behövs för rengöring och återhämtning.',
        ],
      },
      {
        heading: '3. Service',
        paragraphs: [
          'Kunden ska erbjudas en tydlig start och ett tydligt avslut på besöket.',
          'Dryck, tidningar och musik är detaljer som påverkar upplevelsen.',
          'Bemötandet ska vara likvärdigt oavsett ärende.',
        ],
      },
      {
        heading: '4. Ordning och betalning',
        paragraphs: [
          'Arbetsplatsen ska vara ren och verktygen på plats.',
          'Betalning och kvitto hanteras enligt salongens rutin.',
          'Kassa och bokningssystem ska stämmas av vid dagens slut.',
        ],
      },
    ],
    model: {
      title: 'Modell: salongsbesöket',
      formula: 'bokning + mottagande + behandling + avslut',
      symbols: [
        { symbol: 'tidsram', meaning: 'planerad tid för en behandling inklusive förberedelse' },
        { symbol: 'återbokning', meaning: 'ny tid bokad innan kunden lämnar' },
        { symbol: 'avbokningsregel', meaning: 'regel för avbokning och utebliven tid' },
      ],
      note: 'Realistiska tidsramar är en del av servicen. Stressade behandlingar ger sämre resultat.',
    },
    process: {
      title: 'Hantera en bokning',
      steps: [
        { label: '1. Ta emot önskemålet', text: 'Vilken behandling och vilken tid passar?' },
        { label: '2. Bedöm tiden', text: 'Räkna in förberedelse, behandling och avslut.' },
        { label: '3. Bekräfta', text: 'Upprepa tid, behandling och pris.' },
        { label: '4. Förbered', text: 'Material och verktyg på plats före kundens ankomst.' },
        { label: '5. Följ upp', text: 'Erbjud återbokning och registrera besöket.' },
      ],
      note: 'Bekräfta bokningen skriftligt. Det minskar missförstånd om tid och pris.',
    },
    example: {
      title: 'Genomfört exempel: kund med ont om tid',
      steps: [
        { label: '1. Önskemålet', text: 'Kunden vill klippas och färgas samma dag.' },
        { label: '2. Tidsbedömningen', text: 'Tiden räcker inte för båda behandlingarna.' },
        { label: '3. Bekräftelsen', text: 'Klippning bokas nu och färgning bokas separat.' },
        { label: '4. Förberedelsen', text: 'Verktyg och handdukar läggs fram.' },
        { label: '5. Uppföljningen', text: 'Kunden bokar färgning innan den lämnar salongen.' },
      ],
    },
    misconceptions: [
      { myth: 'Tidsramar kan kortas för att hinna fler kunder.', correction: 'Stressade behandlingar ger sämre resultat och missnöjda kunder.' },
      { myth: 'Avbokningsregler behöver inte kommuniceras.', correction: 'De ska vara kända i förväg för att vara rimliga.' },
      { myth: 'Service handlar om att prata mycket.', correction: 'Service handlar om att kunden får det som utlovats.' },
      { myth: 'Rengöring kan vänta till dagens slut.', correction: 'Mellan kunder krävs rengöring för hygien och ordning.' },
    ],
    exam: [
      'Kunna beskriva vad en bokning ska innehålla.',
      'Kunna förklara hur tidsramar sätts.',
      'Kunna redogöra för hur förseningar hanteras.',
      'Kunna ge exempel på service under besöket.',
      'Kunna beskriva rutiner för betalning och avstämning.',
      'Kunna motivera varför återbokning erbjuds.',
    ],
    inquiry: 'Planera en salongsdag med bokningar och tidsramar och motivera schemat.',
    assessment:
      'Du visar att du kan området när du kan planera och genomföra salongsbesök enligt rutin.',
  },
};

export const harvardOchSalongskunskap2 = {
  'formgivning-och-teknik': {
    title: 'Formgivning och teknik',
    summary:
      'Kapitlet behandlar hur klippning och form ges utifrån ansiktsform, hårtyp och önskat uttryck samt hur tekniker väljs.',
    concepts: ['form', 'klippteknik', 'ansiktsform', 'struktur', 'uttryck'],
    intro: [
      'Formgivning handlar om att välja form och teknik utifrån kundens förutsättningar.',
      'Kapitlet behandlar hur teknik och form hänger samman.',
    ],
    parts: [
      {
        heading: '1. Form och proportion',
        paragraphs: [
          'Former kan beskrivas som raka, rundade eller asymmetriska.',
          'Förhållandet mellan längd, volym och ansiktsform påverkar upplevelsen av formen.',
          'En form som passar kundens vardag håller längre än en som kräver mycket styling.',
        ],
      },
      {
        heading: '2. Klipptekniker',
        paragraphs: [
          'Tekniken ska ge den form som överenskommits, inte bara ta bort längd.',
          'Verktygets vinkel och hårets utgångsläge påverkar resultatet.',
          'Kontroll av formen görs under arbetets gång, inte först på slutet.',
        ],
      },
      {
        heading: '3. Hårtyp och struktur',
        paragraphs: [
          'Hår med mycket volym kräver andra tekniker än tunt hår.',
          'Krusigt hår ska hanteras utifrån sin struktur och inte tvingas till en form det inte håller.',
          'Tidigare behandlingar påverkar hur håret reagerar på tekniken.',
        ],
      },
      {
        heading: '4. Uttryck',
        paragraphs: [
          'Uttrycket skapas av form, färg och finish tillsammans.',
          'Kundens önskan om uttryck ska vägas mot hårets möjligheter.',
          'Resultatet ska gå att återskapa hemma med rimlig insats.',
        ],
      },
    ],
    model: {
      title: 'Modell: formgivning',
      formula: 'ansiktsform + hårtyp + teknik + önskat uttryck',
      symbols: [
        { symbol: 'form', meaning: 'den yttre gestaltningen av håret' },
        { symbol: 'struktur', meaning: 'hårets naturliga egenskaper' },
        { symbol: 'finish', meaning: 'avslutande styling och yta' },
      ],
      note: 'Formen ska fungera i kundens vardag. En form som bara håller på salongen håller inte.',
    },
    process: {
      title: 'Planera en klippning',
      steps: [
        { label: '1. Bestäm formen', text: 'Vilken form och vilket uttryck eftersträvas?' },
        { label: '2. Bedöm håret', text: 'Struktur, volym och tidigare behandlingar.' },
        { label: '3. Välj teknik', text: 'Vilken teknik ger formen med detta hår?' },
        { label: '4. Utför och kontrollera', text: 'Kontrollera formen steg för steg.' },
        { label: '5. Avsluta', text: 'Finish och hemmaråd som bevarar formen.' },
      ],
      note: 'Kontrollera formen i spegeln tillsammans med kunden innan du fortsätter.',
    },
    example: {
      title: 'Genomfört exempel: kort, rundad form',
      steps: [
        { label: '1. Formen', text: 'Kunden vill ha en kort form som växer ut snyggt.' },
        { label: '2. Håret', text: 'Håret är tjockt med fall och tidigare färgat.' },
        { label: '3. Tekniken', text: 'Klippning med riktning som ger mjuk övergång.' },
        { label: '4. Kontrollen', text: 'Formen kontrolleras i spegeln under arbetet.' },
        { label: '5. Avslutet', text: 'Kunden får råd om torkning som bevarar formen.' },
      ],
    },
    misconceptions: [
      { myth: 'Samma teknik passar alla hårtyper.', correction: 'Tekniken måste anpassas efter struktur och volym.' },
      { myth: 'Formen syns först när klippningen är klar.', correction: 'Formen kontrolleras under arbetets gång.' },
      { myth: 'En bra form kräver mycket styling.', correction: 'Formen ska fungera i kundens vardag.' },
      { myth: 'Krusigt hår kan behandlas som rakt.', correction: 'Strukturen måste respekteras för att resultatet ska hålla.' },
    ],
    exam: [
      'Kunna beskriva tre olika former.',
      'Kunna förklara hur hårtyp påverkar teknikval.',
      'Kunna redogöra för varför formen kontrolleras under arbetet.',
      'Kunna beskriva hur uttryck skapas av form, färg och finish.',
      'Kunna ge råd som bevarar formen hemma.',
      'Kunna motivera ett teknikval för en kund.',
    ],
    inquiry: 'Planera en klippning för en kund och motivera form, teknik och hemmaråd.',
    assessment:
      'Du visar att du kan området när du kan välja form och teknik utifrån kundens förutsättningar.',
  },

  'farg-och-behandling': {
    title: 'Färg och behandling',
    summary:
      'Kapitlet behandlar färgsystem, blekning, permanenta behandlingar och hur hårets skick skyddas under processen.',
    concepts: ['färgsystem', 'blekning', 'oxidationsmedel', 'permanent', 'hårvård'],
    intro: [
      'Färg och permanenta behandlingar påverkar hårets struktur och kräver kunskap om kemi och tid.',
      'Kapitlet behandlar hur behandlingar planeras och genomförs säkert.',
    ],
    parts: [
      {
        heading: '1. Färgsystem',
        paragraphs: [
          'Färg byggs upp av bas och nyans, och resultatet beror på hårets utgångsläge.',
          'Oxidationsmedlets styrka påverkar hur mycket färgen kan lyfta.',
          'Provbehandling på en hårlock visar hur håret reagerar.',
        ],
      },
      {
        heading: '2. Blekning',
        paragraphs: [
          'Blekning tar bort pigment och påverkar håret mer än färgning.',
          'Processen ska följas tidsmässigt och avbrytas vid behov.',
          'Upprepad blekning på samma hår försvagar strukturen kraftigt.',
        ],
      },
      {
        heading: '3. Permanenta behandlingar',
        paragraphs: [
          'Permanent förändrar hårets bindningar och kräver noggrann timing.',
          'Hårets skick avgör om behandlingen kan genomföras.',
          'Resultatet beror på spolets storlek och lösningens styrka.',
        ],
      },
      {
        heading: '4. Vård efter behandling',
        paragraphs: [
          'Behandlat hår behöver återfuktning och skyddande produkter.',
          'Kunden ska få råd om tvätt, värme och färgbevarande.',
          'Nästa behandling planeras utifrån hårets återhämtning.',
        ],
      },
    ],
    model: {
      title: 'Modell: färgprocessen',
      formula: 'utgångsläge + produkt + tid + kontroll',
      symbols: [
        { symbol: 'oxidationsmedel', meaning: 'medel som driver färgprocessen' },
        { symbol: 'provlock', meaning: 'test på en liten del hår före behandling' },
        { symbol: 'bindning', meaning: 'hårets inre struktur som permanent påverkar' },
      ],
      note: 'Tid och utgångsläge avgör resultatet mer än produktens namn.',
    },
    process: {
      title: 'Genomför en färgbehandling',
      steps: [
        { label: '1. Bedöm håret', text: 'Utgångsläge, skick och tidigare behandlingar.' },
        { label: '2. Gör provlock', text: 'Kontrollera hur håret reagerar.' },
        { label: '3. Blanda enligt anvisning', text: 'Rätt proportion och skyddsutrustning.' },
        { label: '4. Applicera och håll tiden', text: 'Jämn fördelning och kontroll under processen.' },
        { label: '5. Skölj och vårda', text: 'Avsluta med vårdande behandling och hemmaråd.' },
      ],
      note: 'Sätt timer. Tiden är den vanligaste orsaken till misslyckade färgresultat.',
    },
    example: {
      title: 'Genomfört exempel: täckning av grått hår',
      steps: [
        { label: '1. Håret', text: 'Ungefär hälften av håret är grått och övrigt mörkbrunt.' },
        { label: '2. Provlocken', text: 'Prov visar att färgen behöver längre tid på grått hår.' },
        { label: '3. Blandningen', text: 'Nyans väljs för att ge jämn täckning.' },
        { label: '4. Appliceringen', text: 'Färgen läggs först i grå partier och tiden hålls.' },
        { label: '5. Avslutet', text: 'Kunden får råd om färgbevarande produkter.' },
      ],
    },
    misconceptions: [
      { myth: 'Starkare oxidationsmedel ger alltid bättre resultat.', correction: 'Styrkan måste matcha utgångsläget, annars skadas håret.' },
      { myth: 'Blekning kan upprepas direkt om resultatet inte blev bra.', correction: 'Håret behöver återhämtning mellan blekningar.' },
      { myth: 'Permanent fungerar lika på allt hår.', correction: 'Resultatet beror på hårets struktur och skick.' },
      { myth: 'Vård efter behandling är onödig.', correction: 'Behandlat hår behöver återfuktning för att hålla.' },
    ],
    exam: [
      'Kunna förklara vad som styr färgresultatet.',
      'Kunna beskriva varför provlock görs.',
      'Kunna redogöra för riskerna med blekning.',
      'Kunna förklara hur permanent påverkar håret.',
      'Kunna ge råd om vård efter behandling.',
      'Kunna motivera varför tiden måste hållas.',
    ],
    inquiry: 'Planera en färgbehandling för ett givet utgångsläge och motivera produkt, tid och vård.',
    assessment:
      'Du visar att du kan området när du kan genomföra en färg- eller permanentbehandling säkert och förutsägbart.',
  },

  'salongsekonomi-och-foretagande': {
    title: 'Salongsekonomi och företagande',
    summary:
      'Kapitlet behandlar prissättning, tidsbokningens ekonomi, kostnader i en salong och hur en frisör kan starta eget.',
    concepts: ['prissättning', 'kostnad', 'beläggning', 'eget företag', 'lönsamhet'],
    intro: [
      'En salong är både ett hantverk och en verksamhet. Ekonomin måste bära både tid och material.',
      'Kapitlet behandlar prissättning och de kostnader som styr lönsamheten.',
    ],
    parts: [
      {
        heading: '1. Prissättning',
        paragraphs: [
          'Priset ska täcka arbetstid, material och fasta kostnader.',
          'Priset per behandling kan beräknas utifrån tid och timkostnad.',
          'Rabatter påverkar marginalen och kräver ökad beläggning för att kompensera.',
        ],
      },
      {
        heading: '2. Kostnader',
        paragraphs: [
          'Lokal, försäkring och utrustning är fasta kostnader.',
          'Produkter och engångsmaterial är rörliga kostnader som följer antalet behandlingar.',
          'Tiden är salongens viktigaste resurs eftersom den inte kan sparas.',
        ],
      },
      {
        heading: '3. Beläggning',
        paragraphs: [
          'Beläggning visar hur stor del av bokningsbara tider som är bokade.',
          'Låg beläggning ger låg intäkt även om priset är högt.',
          'Avbokningar och uteblivna besök påverkar ekonomin direkt.',
        ],
      },
      {
        heading: '4. Eget företag',
        paragraphs: [
          'Företagsform påverkar ansvar, skatt och administration.',
          'Bokföring och försäkring krävs från start.',
          'Egen salong kräver både hantverksskicklighet och kundunderlag.',
        ],
      },
    ],
    model: {
      title: 'Modell: pris per behandling',
      formula: 'tid × timkostnad + material + andel fasta kostnader',
      symbols: [
        { symbol: 'timkostnad', meaning: 'kostnad per arbetad timme inklusive fasta kostnader' },
        { symbol: 'beläggning', meaning: 'andel bokade tider av möjliga tider' },
        { symbol: 'rörlig kostnad', meaning: 'kostnad som ökar med antalet behandlingar' },
      ],
      note: 'Ett pris som inte täcker tiden gör att salongen förlorar pengar på varje kund.',
    },
    process: {
      title: 'Beräkna pris för en behandling',
      steps: [
        { label: '1. Mät tiden', text: 'Hur lång tid tar behandlingen inklusive förberedelse?' },
        { label: '2. Räkna material', text: 'Vad kostar produkterna per behandling?' },
        { label: '3. Fördela fasta kostnader', text: 'Hur mycket måste varje timme bära?' },
        { label: '4. Sätt pris', text: 'Priset ska täcka kostnad och ge marginal.' },
        { label: '5. Följ upp', text: 'Beläggning och resultat jämförs med kalkylen.' },
      ],
      note: 'Räkna med tiden för förberedelse och avslut, inte bara själva behandlingen.',
    },
    example: {
      title: 'Genomfört exempel: prissättning av färgning',
      steps: [
        { label: '1. Tiden', text: 'Behandlingen tar 90 minuter inklusive förberedelse.' },
        { label: '2. Materialet', text: 'Färg och vård kostar 85 kr.' },
        { label: '3. Fasta kostnader', text: 'Timkostnaden är 420 kr inklusive lokal och utrustning.' },
        { label: '4. Priset', text: '1,5 × 420 + 85 ger ett pris på cirka 715 kr.' },
        { label: '5. Uppföljningen', text: 'Salongen lägger sig på 749 kr och följer beläggningen.' },
      ],
    },
    misconceptions: [
      { myth: 'Priset kan sättas efter konkurrenternas utan egen kalkyl.', correction: 'Kalkylen måste visa att priset täcker egna kostnader.' },
      { myth: 'Rabatt ökar alltid lönsamheten.', correction: 'Rabatt kräver högre beläggning för att ge samma resultat.' },
      { myth: 'Tid är gratis eftersom man ändå är på jobbet.', correction: 'Tiden är salongens största kostnad och begränsade resurs.' },
      { myth: 'Egen salong kräver bara skicklighet i hantverket.', correction: 'Kundunderlag, ekonomi och administration är lika avgörande.' },
    ],
    exam: [
      'Kunna beräkna ett pris utifrån tid och kostnad.',
      'Kunna skilja på fasta och rörliga kostnader i en salong.',
      'Kunna förklara vad beläggning innebär.',
      'Kunna beskriva hur avbokningar påverkar ekonomin.',
      'Kunna redogöra för krav vid start av eget företag.',
      'Kunna motivera varför tiden måste räknas in i priset.',
    ],
    inquiry: 'Beräkna priset för tre behandlingar i en salong och jämför med gängse priser.',
    assessment:
      'Du visar att du kan området när du kan beräkna och motivera priser utifrån salongens kostnader.',
  },
};
