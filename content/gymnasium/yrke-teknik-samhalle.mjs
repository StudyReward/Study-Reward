// Yrkesämnen – Teknikprogrammet, inriktning samhällsbyggande.
//
// Teknik 3, Arkitektur 1 och Byggnadsverk 1.

export const teknik3 = {
  'tekniska-system-och-styrning': {
    title: 'Tekniska system och styrning',
    summary:
      'Kapitlet behandlar hur tekniska system byggs upp, hur givare och ställdon samverkar och hur reglerkretsar fungerar.',
    concepts: ['system', 'givare', 'ställdon', 'reglerkrets', 'återkoppling'],
    intro: [
      'Tekniska system består av delar som samverkar mot ett mål. Styrning avgör hur systemet beter sig.',
      'Kapitlet behandlar uppbyggnad och reglering av tekniska system.',
    ],
    parts: [
      {
        heading: '1. Systemets delar',
        paragraphs: [
          'Ett system tar in energi eller information, bearbetar den och lämnar ett resultat.',
          'Gränsen för systemet måste definieras för att analysen ska bli meningsfull.',
          'Delarna kan vara mekaniska, elektriska eller programvarubaserade.',
        ],
      },
      {
        heading: '2. Givare och ställdon',
        paragraphs: [
          'Givaren mäter ett tillstånd och omvandlar det till en signal.',
          'Ställdonet påverkar systemet utifrån styrsignalen.',
          'Fel i givaren ger fel styrning även om övriga delar fungerar.',
        ],
      },
      {
        heading: '3. Reglerkrets',
        paragraphs: [
          'En reglerkrets jämför börvärde med ärvärde och justerar därefter.',
          'Återkoppling gör att systemet kan korrigera sig själv.',
          'För stort pådrag ger pendling, för litet ger långsam reglering.',
        ],
      },
      {
        heading: '4. Felsökning i system',
        paragraphs: [
          'Felsökning börjar med att avgöra om felet finns i givare, styrning eller ställdon.',
          'Signaler mäts längs vägen för att ringa in felet.',
          'Systemets dokumentation är avgörande för att förstå uppbyggnaden.',
        ],
      },
    ],
    model: {
      title: 'Modell: reglerkretsen',
      formula: 'börvärde − ärvärde → regulator → ställdon → process',
      symbols: [
        { symbol: 'börvärde', meaning: 'önskat tillstånd i systemet' },
        { symbol: 'ärvärde', meaning: 'uppmätt tillstånd' },
        { symbol: 'återkoppling', meaning: 'att resultatet påverkar styrningen' },
      ],
      note: 'Utan återkoppling reglerar systemet blint. Med för mycket pådrag börjar det pendla.',
    },
    process: {
      title: 'Felsök en reglerkrets',
      steps: [
        { label: '1. Kontrollera börvärdet', text: 'Är inställningen korrekt?' },
        { label: '2. Kontrollera ärvärdet', text: 'Ger givaren rimliga värden?' },
        { label: '3. Kontrollera styrsignalen', text: 'Når signalen ställdonet?' },
        { label: '4. Kontrollera ställdonet', text: 'Rör det sig som styrsignalen anger?' },
        { label: '5. Dokumentera', text: 'Notera felet och åtgärden i driftjournalen.' },
      ],
      note: 'Börja alltid med givaren. En felaktig mätning ser ut som ett fel i hela systemet.',
    },
    example: {
      title: 'Genomfört exempel: ventilation som pendlar',
      steps: [
        { label: '1. Börvärdet', text: 'Inställd temperatur är 21 grader.' },
        { label: '2. Ärvärdet', text: 'Givaren visar rimliga värden vid jämförelse.' },
        { label: '3. Styrsignalen', text: 'Signalen växlar kraftigt mellan helt öppen och helt stängd.' },
        { label: '4. Ställdonet', text: 'Spjället rör sig korrekt men för snabbt.' },
        { label: '5. Åtgärden', text: 'Regulatorns förstärkning sänks och pendlingen upphör.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett systemfel beror oftast på styrningen.', correction: 'Givarfel är vanliga och ger samma symtom.' },
      { myth: 'Snabbare reglering är alltid bättre.', correction: 'För snabb reglering ger pendling och slitage.' },
      { myth: 'Ett system kan analyseras utan att gränsen definieras.', correction: 'Utan gräns går det inte att avgöra vad som påverkar vad.' },
      { myth: 'Dokumentation behövs bara vid nybyggnation.', correction: 'Dokumentation är avgörande vid felsökning och ändring.' },
    ],
    exam: [
      'Kunna beskriva ett systems delar.',
      'Kunna förklara givarens och ställdonets roll.',
      'Kunna redogöra för hur en reglerkrets fungerar.',
      'Kunna förklara vad återkoppling innebär.',
      'Kunna beskriva hur felsökning i ett system går till.',
      'Kunna motivera varför givaren kontrolleras först.',
    ],
    inquiry: 'Analysera ett tekniskt system i skolan och beskriv givare, ställdon och reglering.',
    assessment:
      'Du visar att du kan området när du kan beskriva och felsöka ett styrt tekniskt system.',
  },

  'hallbarhet-och-livscykel': {
    title: 'Hållbarhet och livscykel',
    summary:
      'Kapitlet behandlar livscykelanalys, resursflöden och hur tekniska val påverkar miljö och ekonomi över tid.',
    concepts: ['livscykelanalys', 'resursflöde', 'miljöpåverkan', 'totalkostnad', 'återvinning'],
    intro: [
      'Tekniska beslut får konsekvenser under lång tid. Livscykelperspektiv synliggör dem.',
      'Kapitlet behandlar hur livscykelanalys används som beslutsunderlag.',
    ],
    parts: [
      {
        heading: '1. Livscykelns faser',
        paragraphs: [
          'Råvara, tillverkning, transport, användning och avfall ingår i livscykeln.',
          'Fasernas betydelse varierar mellan produkttyper.',
          'För energianvändande produkter dominerar ofta driftfasen.',
        ],
      },
      {
        heading: '2. Resursflöden',
        paragraphs: [
          'Material och energi flödar genom systemet och lämnar det som utsläpp eller avfall.',
          'Effektivisering kan minska flödena men även öka konsumtionen om kostnaden sjunker.',
          'Slutna kretslopp kräver insamling och återvinningsteknik.',
        ],
      },
      {
        heading: '3. Totalkostnad',
        paragraphs: [
          'Inköpspris, drift, underhåll och avveckling bildar totalkostnaden.',
          'Lågt inköpspris kan ge hög totalkostnad över livstiden.',
          'Livscykelkostnad används som underlag vid upphandling.',
        ],
      },
      {
        heading: '4. Beslut och avvägningar',
        paragraphs: [
          'Val mellan alternativ kräver prioritering mellan miljö, kostnad och funktion.',
          'Osäkerhet i data ska redovisas, inte döljas.',
          'Jämförelser ska göras per funktion och under samma förutsättningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: livscykelkostnad',
      formula: 'inköp + drift + underhåll + avveckling',
      symbols: [
        { symbol: 'livscykelanalys', meaning: 'kartläggning av miljöpåverkan i alla faser' },
        { symbol: 'totalkostnad', meaning: 'summan av alla kostnader under livstiden' },
        { symbol: 'funktionsnytta', meaning: 'den nytta lösningen levererar' },
      ],
      note: 'Jämför alltid per funktion. Annars jämförs olika saker med varandra.',
    },
    process: {
      title: 'Gör en livscykelbedömning',
      steps: [
        { label: '1. Definiera funktionen', text: 'Vilken nytta ska lösningen ge?' },
        { label: '2. Sätt gränser', text: 'Vilka faser och flöden ingår?' },
        { label: '3. Samla data', text: 'Energi, material och kostnader per fas.' },
        { label: '4. Beräkna', text: 'Summera påverkan och kostnad över livstiden.' },
        { label: '5. Redovisa', text: 'Slutsats, osäkerhet och antaganden.' },
      ],
      note: 'Redovisa antagandena. Slutsatsen gäller bara inom de gränser som satts.',
    },
    example: {
      title: 'Genomfört exempel: två armaturer',
      steps: [
        { label: '1. Funktionen', text: 'Belysning av en lokal under tio år.' },
        { label: '2. Gränserna', text: 'Tillverkning, drift och avfall ingår.' },
        { label: '3. Datan', text: 'Effekt, livslängd och inköpspris för båda alternativen.' },
        { label: '4. Beräkningen', text: 'Den dyrare armaturen har lägre driftkostnad.' },
        { label: '5. Slutsatsen', text: 'Lägre totalkostnad trots högre inköpspris.' },
      ],
    },
    misconceptions: [
      { myth: 'Inköpspriset avgör vilket alternativ som är billigast.', correction: 'Drift och underhåll dominerar ofta totalkostnaden.' },
      { myth: 'Livscykelanalys ger ett exakt svar.', correction: 'Den ger ett underlag med antaganden och osäkerhet.' },
      { myth: 'Effektivisering minskar alltid resursanvändningen.', correction: 'Lägre kostnad kan öka konsumtionen.' },
      { myth: 'Alla faser är lika viktiga för alla produkter.', correction: 'Fasernas betydelse varierar kraftigt mellan produkttyper.' },
    ],
    exam: [
      'Kunna redogöra för livscykelns faser.',
      'Kunna förklara vad livscykelkostnad innebär.',
      'Kunna ge exempel på resursflöden i ett system.',
      'Kunna beskriva hur en livscykelbedömning görs.',
      'Kunna redovisa osäkerhet i en bedömning.',
      'Kunna motivera jämförelse per funktion.',
    ],
    inquiry: 'Jämför två alternativ med livscykelkostnad och redovisa antaganden.',
    assessment:
      'Du visar att du kan området när du kan bedöma tekniska alternativ ur livscykelperspektiv.',
  },

  'projektledning-och-kvalitet': {
    title: 'Projektledning och kvalitet',
    summary:
      'Kapitlet behandlar ledning av tekniska projekt, kvalitetssäkring, dokumentstyrning och uppföljning av resultat.',
    concepts: ['projektledning', 'kvalitetssäkring', 'egenkontroll', 'avvikelse', 'uppföljning'],
    intro: [
      'Kvalitet uppstår i arbetet, inte i en slutkontroll. Projektledning skapar förutsättningarna.',
      'Kapitlet behandlar kvalitetssäkring och uppföljning i tekniska projekt.',
    ],
    parts: [
      {
        heading: '1. Ledning',
        paragraphs: [
          'Projektledaren ansvarar för mål, plan, resurser och uppföljning.',
          'Tydliga roller minskar risken för att uppgifter faller mellan stolar.',
          'Beslut ska dokumenteras med motivering och datum.',
        ],
      },
      {
        heading: '2. Kvalitetssäkring',
        paragraphs: [
          'Kvalitet byggs in genom krav, rutiner och kontrollpunkter.',
          'Egenkontroll innebär att utföraren kontrollerar sitt eget arbete mot krav.',
          'Kontrollpunkter läggs där fel blir dyra att rätta senare.',
        ],
      },
      {
        heading: '3. Avvikelser',
        paragraphs: [
          'En avvikelse ska registreras, bedömas och åtgärdas.',
          'Orsaken analyseras så att felet inte upprepas.',
          'Åtgärder följs upp och stängs först när de är verifierade.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Uppföljning jämför resultat med krav och plan.',
          'Mätetal ska vara få och relevanta.',
          'Erfarenheter från projektet ska föras vidare till nästa.',
        ],
      },
    ],
    model: {
      title: 'Modell: kvalitetsarbetet',
      formula: 'krav + rutin + kontroll + avvikelsehantering',
      symbols: [
        { symbol: 'egenkontroll', meaning: 'utförarens kontroll av eget arbete' },
        { symbol: 'avvikelse', meaning: 'konstaterat fel mot krav eller rutin' },
        { symbol: 'mätetal', meaning: 'mått som följer upp resultat' },
      ],
      note: 'En avvikelse som inte analyseras återkommer. Åtgärden ska träffa orsaken, inte symtomet.',
    },
    process: {
      title: 'Hantera en avvikelse',
      steps: [
        { label: '1. Registrera', text: 'Vad har hänt och var upptäcktes det?' },
        { label: '2. Bedöm', text: 'Hur allvarligt är felet och vilka påverkas?' },
        { label: '3. Åtgärda', text: 'Rätta felet och förhindra upprepning.' },
        { label: '4. Verifiera', text: 'Kontrollera att åtgärden fungerar.' },
        { label: '5. Stäng', text: 'Dokumentera och för erfarenheten vidare.' },
      ],
      note: 'Rätta felet först, analysera sedan orsaken. Båda behövs.',
    },
    example: {
      title: 'Genomfört exempel: fel i installation',
      steps: [
        { label: '1. Registreringen', text: 'Kablage är draget utanför angiven väg.' },
        { label: '2. Bedömningen', text: 'Felet påverkar inte funktionen men strider mot ritning.' },
        { label: '3. Åtgärden', text: 'Kabeln dras om och rutinen för genomgång förtydligas.' },
        { label: '4. Verifieringen', text: 'Ny kontroll visar att dragningen följer ritning.' },
        { label: '5. Avslutet', text: 'Avvikelsen stängs och erfarenheten tas med i nästa projekt.' },
      ],
    },
    misconceptions: [
      { myth: 'Kvalitet kontrolleras i slutet av projektet.', correction: 'Kvalitet byggs in genom kontrollpunkter under arbetet.' },
      { myth: 'Avvikelser ska tystas ned för att skydda projektet.', correction: 'Dolda avvikelser blir dyrare senare.' },
      { myth: 'Fler mätetal ger bättre styrning.', correction: 'Få relevanta mätetal styr bättre än många.' },
      { myth: 'Egenkontroll ersätter oberoende kontroll.', correction: 'Egenkontroll kompletterar men ersätter inte granskning.' },
    ],
    exam: [
      'Kunna beskriva projektledarens ansvar.',
      'Kunna förklara vad egenkontroll innebär.',
      'Kunna redogöra för hur en avvikelse hanteras.',
      'Kunna förklara varför orsaken analyseras.',
      'Kunna ge exempel på relevanta mätetal.',
      'Kunna motivera varför erfarenheter förs vidare.',
    ],
    inquiry: 'Föreslå tre kontrollpunkter i ett tekniskt projekt och motivera dem.',
    assessment:
      'Du visar att du kan området när du kan leda kvalitetsarbete och hantera avvikelser systematiskt.',
  },
};

export const arkitektur1 = {
  'arkitektur-och-samhalle': {
    title: 'Arkitektur och samhälle',
    summary:
      'Kapitlet behandlar hur arkitektur formas av samhälle, klimat och funktionskrav och hur byggd miljö påverkar människor.',
    concepts: ['arkitektur', 'gestaltning', 'funktion', 'rumslighet', 'kulturmiljö'],
    intro: [
      'Arkitektur är både konst och praktisk lösning på behov av rum.',
      'Kapitlet behandlar hur samhälle, klimat och funktion påverkar utformningen.',
    ],
    parts: [
      {
        heading: '1. Förutsättningar',
        paragraphs: [
          'Klimat, tomt och infrastruktur sätter ramar för utformningen.',
          'Regler för tillgänglighet, brand och planering styr vad som är möjligt.',
          'Ekonomi och byggteknik påverkar vilka lösningar som väljs.',
        ],
      },
      {
        heading: '2. Gestaltning',
        paragraphs: [
          'Gestaltning handlar om form, proportion, ljus och material.',
          'Helheten upplevs genom rörelse genom rummen, inte bara som fasad.',
          'Byggnader förhåller sig till platsen och till varandra.',
        ],
      },
      {
        heading: '3. Funktion',
        paragraphs: [
          'Rumsliga samband ska stödja de verksamheter som ska pågå.',
          'Tillgänglighet och orienterbarhet är grundläggande krav.',
          'Flexibilitet gör att byggnaden kan användas över tid.',
        ],
      },
      {
        heading: '4. Kulturmiljö',
        paragraphs: [
          'Befintliga byggnader bär information om tidigare samhällen.',
          'Förändringar ska vägas mot bevarandevärden.',
          'Arkitektur påverkar identitet och upplevelse av platsen.',
        ],
      },
    ],
    model: {
      title: 'Modell: arkitekturens förutsättningar',
      formula: 'plats + funktion + regelverk + gestaltning',
      symbols: [
        { symbol: 'gestaltning', meaning: 'utformning av form, ljus och material' },
        { symbol: 'rumslighet', meaning: 'upplevelsen av rummets proportioner och ljus' },
        { symbol: 'kulturmiljö', meaning: 'miljö med bevarandevärden från tidigare epoker' },
      ],
      note: 'En byggnad som fungerar men inte upplevs som en helhet får svårt att åldras väl.',
    },
    process: {
      title: 'Analysera en byggnads förutsättningar',
      steps: [
        { label: '1. Platsen', text: 'Läge, klimat och omgivning.' },
        { label: '2. Funktionen', text: 'Vilka verksamheter ska rymmas?' },
        { label: '3. Regelverket', text: 'Vilka krav styr utformningen?' },
        { label: '4. Gestaltningen', text: 'Hur svarar formen mot plats och funktion?' },
        { label: '5. Bedömningen', text: 'Vilka avvägningar har gjorts?' },
      ],
      note: 'Läs byggnaden i sin miljö. En fasad säger lite utan sitt sammanhang.',
    },
    example: {
      title: 'Genomfört exempel: skola i kuperad terräng',
      steps: [
        { label: '1. Platsen', text: 'Tomten sluttar och har utsikt mot norr.' },
        { label: '2. Funktionen', text: 'Klassrum, idrottshall och gemensamma ytor.' },
        { label: '3. Regelverket', text: 'Tillgänglighet kräver hiss och plana entréer.' },
        { label: '4. Gestaltningen', text: 'Byggnaden trappas ned och följer terrängen.' },
        { label: '5. Bedömningen', text: 'Terrängen tas tillvara men tillgängligheten kräver extra lösningar.' },
      ],
    },
    misconceptions: [
      { myth: 'Arkitektur handlar bara om fasadens utseende.', correction: 'Rumsliga samband och funktion är minst lika viktiga.' },
      { myth: 'Regelverk hindrar god arkitektur.', correction: 'Regelverk sätter ramar som kan ge kvalitet i lösningen.' },
      { myth: 'Kulturmiljö är bara gamla byggnader.', correction: 'Även yngre miljöer kan ha bevarandevärden.' },
      { myth: 'En byggnad kan bedömas utan sin plats.', correction: 'Förhållandet till omgivningen är en del av arkitekturen.' },
    ],
    exam: [
      'Kunna redogöra för faktorer som påverkar utformningen.',
      'Kunna förklara vad gestaltning innebär.',
      'Kunna beskriva hur funktion styr planlösning.',
      'Kunna ge exempel på tillgänglighetskrav.',
      'Kunna beskriva vad kulturmiljö innebär.',
      'Kunna motivera en avvägning mellan bevarande och förändring.',
    ],
    inquiry: 'Analysera en byggnad i din närmiljö utifrån plats, funktion och gestaltning.',
    assessment:
      'Du visar att du kan området när du kan analysera arkitektur utifrån förutsättningar och gestaltning.',
  },

  'ritning-och-modell': {
    title: 'Ritning och modell',
    summary:
      'Kapitlet behandlar arkitektritningar, skalor, sektioner och hur digitala modeller används i gestaltningsarbetet.',
    concepts: ['plan', 'sektion', 'skala', 'modell', 'samordning'],
    intro: [
      'Arkitektens idéer förs vidare genom ritningar och modeller som andra kan bygga efter.',
      'Kapitlet behandlar hur ritningar läses och tas fram.',
    ],
    parts: [
      {
        heading: '1. Ritningstyper',
        paragraphs: [
          'Plan visar byggnaden ovanifrån, sektion visar den genomskuren.',
          'Fasadritningar visar utsidan, detaljritningar visar lösningar i närbild.',
          'Varje ritningstyp svarar på olika frågor och behövs tillsammans.',
        ],
      },
      {
        heading: '2. Skala',
        paragraphs: [
          'Skalan avgör detaljnivån som är möjlig att visa.',
          'Översiktsritningar har liten skala, detaljer har stor.',
          'Mått anges i verkliga mått oavsett skala.',
        ],
      },
      {
        heading: '3. Modeller',
        paragraphs: [
          'Fysiska modeller visar volymer och ljusförhållanden.',
          'Digitala modeller gör det möjligt att samordna alla tekniska system.',
          'Kollisionskontroll upptäcker konflikter innan byggstart.',
        ],
      },
      {
        heading: '4. Samordning',
        paragraphs: [
          'Arkitekt, konstruktör och installationer arbetar i samma modell.',
          'Ritningsändringar måste nå alla berörda parter.',
          'Versionshantering förhindrar att gamla ritningar används på bygget.',
        ],
      },
    ],
    model: {
      title: 'Modell: från idé till bygghandling',
      formula: 'skiss + plan + sektion + detalj + samordning',
      symbols: [
        { symbol: 'plan', meaning: 'vy ovanifrån av en våning' },
        { symbol: 'sektion', meaning: 'genomskärning av byggnaden' },
        { symbol: 'kollisionskontroll', meaning: 'systematisk kontroll av konflikter i modellen' },
      ],
      note: 'En ritning som inte är samordnad kan vara korrekt i sig och ändå omöjlig att bygga.',
    },
    process: {
      title: 'Läs en ritning',
      steps: [
        { label: '1. Kontrollera skalan', text: 'Vilken detaljnivå är möjlig?' },
        { label: '2. Hitta referenser', text: 'Norrpil, sektionsmarkeringar och hänvisningar.' },
        { label: '3. Läs planen', text: 'Rumsindelning, dörrar och mått.' },
        { label: '4. Läs sektionen', text: 'Höjder, bjälklag och takkonstruktion.' },
        { label: '5. Jämför', text: 'Stämmer plan och sektion med varandra?' },
      ],
      note: 'Läs ritningar i par. Plan och sektion kontrollerar varandra.',
    },
    example: {
      title: 'Genomfört exempel: kontroll av trapphus',
      steps: [
        { label: '1. Skalan', text: 'Plan i skala 1:100 och detalj i 1:20.' },
        { label: '2. Referenserna', text: 'Sektionsmarkeringen leder till rätt genomskärning.' },
        { label: '3. Planen', text: 'Trappans bredd och dörrarnas placering framgår.' },
        { label: '4. Sektionen', text: 'Sektionsritningen visar höjder och vilplan.' },
        { label: '5. Jämförelsen', text: 'Höjderna stämmer men en dörr krockar med trappan.' },
      ],
    },
    misconceptions: [
      { myth: 'En plan visar allt om byggnaden.', correction: 'Höjder och konstruktion kräver sektion.' },
      { myth: 'Ritningen kan mätas med linjal i stället för att läsa mått.', correction: 'Angivna mått gäller, inte uppmätta avstånd på papper.' },
      { myth: 'Modeller behövs bara för presentation.', correction: 'Modeller används för samordning och kollisionskontroll.' },
      { myth: 'Gamla ritningsversioner kan användas om de ser lika ut.', correction: 'Endast gällande version får användas på bygget.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan plan och sektion.',
      'Kunna redogöra för skalans betydelse.',
      'Kunna beskriva hur en modell används i projektet.',
      'Kunna förklara varför ritningar samordnas.',
      'Kunna läsa mått och referenser på en ritning.',
      'Kunna motivera versionshantering av ritningar.',
    ],
    inquiry: 'Läs en enkel byggnadsritning och redovisa rumsindelning och höjder.',
    assessment:
      'Du visar att du kan området när du kan läsa och använda arkitektritningar och modeller.',
  },

  'gestaltning-och-presentation': {
    title: 'Gestaltning och presentation',
    summary:
      'Kapitlet behandlar hur gestaltningsidéer tas fram, prövas och presenteras så att förslag kan bedömas och väljas.',
    concepts: ['koncept', 'skiss', 'referens', 'presentation', 'argumentation'],
    intro: [
      'Ett gestaltningsförslag ska både lösa problemet och förklara varför lösningen valts.',
      'Kapitlet behandlar arbetsprocessen från idé till presentation.',
    ],
    parts: [
      {
        heading: '1. Koncept',
        paragraphs: [
          'Ett koncept är den bärande idén som styr utformningen.',
          'Konceptet ska svara mot platsens och funktionens förutsättningar.',
          'Referensbilder hjälper till att pröva och förklara idén.',
        ],
      },
      {
        heading: '2. Skissande',
        paragraphs: [
          'Skisser är ett sätt att tänka, inte att visa upp ett färdigt resultat.',
          'Många snabba skisser ger fler alternativ än en noggrann.',
          'Skissmodeller prövar volym och proportion snabbt.',
        ],
      },
      {
        heading: '3. Presentation',
        paragraphs: [
          'Presentationen ska visa helhet, detalj och sammanhang.',
          'Bilder ska vara tydliga och ritningar läsbara i den storlek de visas.',
          'Texten ska förklara valen kort och sakligt.',
        ],
      },
      {
        heading: '4. Argumentation',
        paragraphs: [
          'Förslaget ska motiveras utifrån krav, plats och användning.',
          'Svagheter ska hanteras med förslag på lösning, inte döljas.',
          'Kritik ska tas emot sakligt och användas i nästa version.',
        ],
      },
    ],
    model: {
      title: 'Modell: gestaltningsprocessen',
      formula: 'analys + koncept + prövning + presentation',
      symbols: [
        { symbol: 'koncept', meaning: 'bärande idé som styr utformningen' },
        { symbol: 'referens', meaning: 'exempel som används för jämförelse' },
        { symbol: 'argument', meaning: 'motivering av ett val' },
      ],
      note: 'Ett förslag utan motivering är en åsikt. Motiveringen gör det möjligt att bedöma det.',
    },
    process: {
      title: 'Ta fram ett gestaltningsförslag',
      steps: [
        { label: '1. Analysera', text: 'Plats, funktion och krav.' },
        { label: '2. Formulera koncept', text: 'En bärande idé som svarar mot analysen.' },
        { label: '3. Skissa', text: 'Pröva flera alternativ snabbt.' },
        { label: '4. Välj och fördjupa', text: 'Utveckla det alternativ som håller.' },
        { label: '5. Presentera', text: 'Visa helhet, detalj och motivering.' },
      ],
      note: 'Spara alla skisser. De visar varför du valde det du valde.',
    },
    example: {
      title: 'Genomfört exempel: entré till en skola',
      steps: [
        { label: '1. Analysen', text: 'Entrén är svår att hitta och saknar skydd mot regn.' },
        { label: '2. Konceptet', text: 'En tydlig ingång med tak som leder besökaren.' },
        { label: '3. Skisserna', text: 'Tre varianter av tak och placering prövas.' },
        { label: '4. Fördjupningen', text: 'Den variant som ger bäst sikt och skydd utvecklas.' },
        { label: '5. Presentationen', text: 'Plan, sektion och bild visar förslaget med motivering.' },
      ],
    },
    misconceptions: [
      { myth: 'En bra skiss behöver vara snygg.', correction: 'Skissen är ett arbetsredskap, inte en presentation.' },
      { myth: 'Konceptet kommer först och analysen sedan.', correction: 'Konceptet ska svara mot platsens och funktionens förutsättningar.' },
      { myth: 'Kritik ska försvaras bort.', correction: 'Kritik är underlag för nästa version.' },
      { myth: 'Presentationen ska visa så mycket som möjligt.', correction: 'Tydlighet är viktigare än mängd.' },
    ],
    exam: [
      'Kunna förklara vad ett koncept innebär.',
      'Kunna beskriva hur skisser används i processen.',
      'Kunna redogöra för vad en presentation ska innehålla.',
      'Kunna motivera ett gestaltningsval.',
      'Kunna ge exempel på hur kritik hanteras.',
      'Kunna förklara varför analysen kommer före konceptet.',
    ],
    inquiry: 'Ta fram ett gestaltningsförslag för en entré och presentera det med motivering.',
    assessment:
      'Du visar att du kan området när du kan utveckla och presentera ett motiverat gestaltningsförslag.',
  },
};

export const byggnadsverk1 = {
  'byggnadsverkets-uppbyggnad': {
    title: 'Byggnadsverkets uppbyggnad',
    summary:
      'Kapitlet behandlar byggnaders konstruktion, stommar, grunder och hur laster förs ned till marken.',
    concepts: ['stomme', 'grund', 'last', 'bjälklag', 'stabilitet'],
    intro: [
      'En byggnad ska bära sina laster och stå stabil under hela sin livstid.',
      'Kapitlet behandlar hur byggnadsverk är uppbyggda och hur krafter förs ned.',
    ],
    parts: [
      {
        heading: '1. Laster',
        paragraphs: [
          'Egenvikt, nyttig last, snö och vind belastar konstruktionen.',
          'Lasterna kombineras olika beroende på situation.',
          'Punktlaster ger andra påkänningar än jämnt fördelade laster.',
        ],
      },
      {
        heading: '2. Stomme',
        paragraphs: [
          'Stommen för lasten ned till grunden.',
          'Materialval för stommen påverkar byggtid, brand och ljud.',
          'Trä, stål och betong har olika förutsättningar och används ofta i kombination.',
        ],
      },
      {
        heading: '3. Grund',
        paragraphs: [
          'Grunden fördelar lasten mot marken utan att byggnaden sätter sig ojämnt.',
          'Markens beskaffenhet styr val av grundläggning.',
          'Fukt- och tjäle hanteras i grundens utformning.',
        ],
      },
      {
        heading: '4. Stabilitet',
        paragraphs: [
          'Stabilitet kräver att horisontella krafter kan föras ned.',
          'Skivverkan och vindkryss ger styvhet i byggnaden.',
          'Genombrott i stabiliserande delar måste kompenseras.',
        ],
      },
    ],
    model: {
      title: 'Modell: lastens väg',
      formula: 'tak → bjälklag → stomme → grund → mark',
      symbols: [
        { symbol: 'egenvikt', meaning: 'konstruktionens egen massa' },
        { symbol: 'nyttig last', meaning: 'last från personer och inredning' },
        { symbol: 'skivverkan', meaning: 'väggars förmåga att ta horisontalkrafter' },
      ],
      note: 'Varje genombrott i en stabiliserande vägg försvagar byggnaden. Det måste kompenseras.',
    },
    process: {
      title: 'Beskriv lastens väg i en byggnad',
      steps: [
        { label: '1. Identifiera lasterna', text: 'Egenvikt, nyttig last, snö och vind.' },
        { label: '2. Följ lasten', text: 'Från tak via bjälklag ned till grund.' },
        { label: '3. Kontrollera stommen', text: 'Klarar varje del sin last?' },
        { label: '4. Kontrollera stabiliteten', text: 'Kan horisontalkrafter föras ned?' },
        { label: '5. Kontrollera grunden', text: 'Fördelas lasten utan sättningar?' },
      ],
      note: 'Rita lastens väg. Det synliggör var konstruktionen är som känsligast.',
    },
    example: {
      title: 'Genomfört exempel: tvåvåningshus i trä',
      steps: [
        { label: '1. Lasterna', text: 'Snö på tak, nyttig last i bjälklag och vind mot fasaden.' },
        { label: '2. Lastvägen', text: 'Takstolar till ytterväggar och vidare ned.' },
        { label: '3. Stommen', text: 'Trästomme med bärande ytterväggar och mittvägg.' },
        { label: '4. Stabiliteten', text: 'Skivverkan i väggarna tar vindlasten.' },
        { label: '5. Grunden', text: 'Platta på mark med kantbalk mot tjäle.' },
      ],
    },
    misconceptions: [
      { myth: 'Bara taket behöver klara snölast.', correction: 'Lasten förs vidare genom hela konstruktionen.' },
      { myth: 'Vindlast påverkar bara fasaden.', correction: 'Vindlast kräver stabiliserande delar i hela byggnaden.' },
      { myth: 'Grunden kan utformas lika oavsett mark.', correction: 'Markens beskaffenhet styr grundläggningen.' },
      { myth: 'Ett hål i en bärande vägg är alltid möjligt.', correction: 'Genombrott måste kompenseras konstruktivt.' },
    ],
    exam: [
      'Kunna räkna upp fyra typer av last.',
      'Kunna beskriva hur lasten förs ned till grunden.',
      'Kunna jämföra två stommaterial.',
      'Kunna förklara varför grunden utformas efter marken.',
      'Kunna förklara vad skivverkan innebär.',
      'Kunna motivera varför genombrott kräver kompensation.',
    ],
    inquiry: 'Beskriv lastens väg genom en byggnad du känner till.',
    assessment:
      'Du visar att du kan området när du kan beskriva hur ett byggnadsverk bär och stabiliseras.',
  },

  'byggprocessen': {
    title: 'Byggprocessen',
    summary:
      'Kapitlet behandlar byggprocessens skeden, aktörernas roller och hur krav och handlingar följer med från idé till färdig byggnad.',
    concepts: ['byggprocess', 'program', 'bygghandling', 'besiktning', 'aktör'],
    intro: [
      'Ett bygge är en kedja av beslut och handlingar från idé till inflyttning.',
      'Kapitlet behandlar skeden, roller och dokument.',
    ],
    parts: [
      {
        heading: '1. Skeden',
        paragraphs: [
          'Programskedet klargör behov, krav och budget.',
          'Projektering tar fram handlingar för byggnation.',
          'Produktion och överlämning avslutar processen.',
        ],
      },
      {
        heading: '2. Aktörer',
        paragraphs: [
          'Byggherren beställer och äger projektet.',
          'Arkitekt, konstruktör och entreprenör ansvarar för olika delar.',
          'Myndigheter prövar krav inom bygglov och tillsyn.',
        ],
      },
      {
        heading: '3. Handlingar',
        paragraphs: [
          'Bygghandlingar ska vara samordnade och gällande.',
          'Ändringar hanteras formellt så att alla arbetar efter samma version.',
          'Dokumentationen överlämnas och används vid förvaltning.',
        ],
      },
      {
        heading: '4. Kontroll och överlämning',
        paragraphs: [
          'Egenkontroll och besiktning säkerställer att kraven uppfylls.',
          'Anmärkningar ska åtgärdas innan godkännande.',
          'Överlämningen omfattar drift- och skötselinstruktioner.',
        ],
      },
    ],
    model: {
      title: 'Modell: byggprocessen',
      formula: 'program → projektering → produktion → överlämning',
      symbols: [
        { symbol: 'byggherre', meaning: 'den som beställer och äger projektet' },
        { symbol: 'bygghandling', meaning: 'ritning och beskrivning som bygget utförs efter' },
        { symbol: 'besiktning', meaning: 'kontroll av utfört arbete mot krav' },
      ],
      note: 'Ändringar som inte når alla parter blir byggfel, oavsett hur små de är.',
    },
    process: {
      title: 'Följ ett byggprojekt genom skedena',
      steps: [
        { label: '1. Program', text: 'Behov, krav och budget fastställs.' },
        { label: '2. Projektering', text: 'Handlingar tas fram och samordnas.' },
        { label: '3. Produktion', text: 'Bygget utförs enligt gällande handlingar.' },
        { label: '4. Kontroll', text: 'Egenkontroll och besiktning genomförs.' },
        { label: '5. Överlämning', text: 'Anmärkningar åtgärdas och dokumentation lämnas över.' },
      ],
      note: 'Ju senare i processen ett fel upptäcks, desto dyrare blir det.',
    },
    example: {
      title: 'Genomfört exempel: tillbyggnad av en förskola',
      steps: [
        { label: '1. Programmet', text: 'Fler barn kräver större matsal och ny entré.' },
        { label: '2. Projekteringen', text: 'Handlingar tas fram och bygglov söks.' },
        { label: '3. Produktionen', text: 'Bygget genomförs med avstängd gård under perioder.' },
        { label: '4. Kontrollen', text: 'Besiktning noterar tätningsbrister vid entrén.' },
        { label: '5. Överlämningen', text: 'Bristerna åtgärdas och drifthandlingar lämnas.' },
      ],
    },
    misconceptions: [
      { myth: 'Byggprocessen börjar med ritningar.', correction: 'Den börjar med program och behovsanalys.' },
      { myth: 'Ändringar kan göras direkt på plats.', correction: 'Ändringar ska hanteras formellt och dokumenteras.' },
      { myth: 'Besiktning är en formalitet.', correction: 'Besiktning är en del av kvalitetssäkringen.' },
      { myth: 'Dokumentation är onödig när bygget är klart.', correction: 'Den behövs för förvaltning och framtida ändringar.' },
    ],
    exam: [
      'Kunna redogöra för byggprocessens skeden.',
      'Kunna beskriva tre aktörers roller.',
      'Kunna förklara vad en bygghandling är.',
      'Kunna beskriva hur ändringar hanteras.',
      'Kunna förklara syftet med besiktning.',
      'Kunna motivera varför dokumentation lämnas över.',
    ],
    inquiry: 'Följ ett lokalt byggprojekt och redovisa skeden och aktörer.',
    assessment:
      'Du visar att du kan området när du kan beskriva byggprocessens skeden, roller och dokument.',
  },

  'bestand-och-underhall': {
    title: 'Bestånd och underhåll',
    summary:
      'Kapitlet behandlar hur befintliga byggnader förvaltas, hur skador upptäcks och hur underhåll planeras över tid.',
    concepts: ['förvaltning', 'underhållsplan', 'skada', 'livslängd', 'åtgärd'],
    intro: [
      'En byggnad ska förvaltas under decennier. Underhåll avgör livslängden.',
      'Kapitlet behandlar förvaltning, skadeidentifiering och planerat underhåll.',
    ],
    parts: [
      {
        heading: '1. Förvaltning',
        paragraphs: [
          'Förvaltning omfattar drift, skötsel och underhåll.',
          'Drift handlar om daglig funktion, underhåll om att bevara värde.',
          'Dokumentation från bygget är grunden för förvaltningen.',
        ],
      },
      {
        heading: '2. Skador',
        paragraphs: [
          'Fukt är en vanlig orsak till skador i byggnader.',
          'Sprickor, färgsläpp och lukt kan vara tecken på bakomliggande fel.',
          'Skadeutredning ska hitta orsaken, inte bara symtomet.',
        ],
      },
      {
        heading: '3. Underhållsplan',
        paragraphs: [
          'En underhållsplan anger åtgärder, intervall och kostnader.',
          'Planerat underhåll är billigare än akuta reparationer.',
          'Komponenternas livslängd styr intervallerna.',
        ],
      },
      {
        heading: '4. Åtgärder',
        paragraphs: [
          'Åtgärder prioriteras utifrån risk för personsäkerhet och följdskador.',
          'Materialval vid reparation ska passa befintlig konstruktion.',
          'Utfört underhåll ska dokumenteras för framtida behov.',
        ],
      },
    ],
    model: {
      title: 'Modell: underhållsplanen',
      formula: 'komponent + livslängd + intervall + kostnad',
      symbols: [
        { symbol: 'underhållsplan', meaning: 'plan för kommande underhållsåtgärder' },
        { symbol: 'följdskada', meaning: 'skada som uppstår av en annan skada' },
        { symbol: 'livslängd', meaning: 'förväntad användningstid för en komponent' },
      ],
      note: 'Fukt som inte åtgärdas ger följdskador som kostar mångfalt mer.',
    },
    process: {
      title: 'Planera underhåll',
      steps: [
        { label: '1. Inventera', text: 'Vilka komponenter finns och i vilket skick?' },
        { label: '2. Bedöm livslängder', text: 'När behöver varje del bytas?' },
        { label: '3. Prioritera', text: 'Säkerhet och risk för följdskador först.' },
        { label: '4. Kostnadsberäkna', text: 'Vad kostar åtgärderna och när?' },
        { label: '5. Följ upp', text: 'Dokumentera utfört underhåll och justera planen.' },
      ],
      note: 'Prioritera sådant som skyddar byggnaden. Fasad och tak skyddar allt innanför.',
    },
    example: {
      title: 'Genomfört exempel: fukt i källare',
      steps: [
        { label: '1. Inventeringen', text: 'Lukt och fuktfläckar i källarens yttervägg.' },
        { label: '2. Bedömningen', text: 'Otät dränering leder vatten mot väggen.' },
        { label: '3. Prioriteringen', text: 'Åtgärden görs före invändig renovering.' },
        { label: '4. Kostnaden', text: 'Dränering och tätskikt beräknas till en betydande summa.' },
        { label: '5. Uppföljningen', text: 'Fuktmätning efter åtgärd visar torra värden.' },
      ],
    },
    misconceptions: [
      { myth: 'Underhåll kan skjutas upp utan konsekvenser.', correction: 'Uppskjutet underhåll ger dyrare åtgärder senare.' },
      { myth: 'Man kan måla över fuktfläckar.', correction: 'Symtomet döljs men orsaken kvarstår.' },
      { myth: 'Alla komponenter har samma livslängd.', correction: 'Livslängden varierar kraftigt mellan material och utsatta lägen.' },
      { myth: 'Förvaltning handlar bara om reparationer.', correction: 'Drift och skötsel förebygger de flesta skador.' },
    ],
    exam: [
      'Kunna skilja på drift, skötsel och underhåll.',
      'Kunna ge exempel på vanliga skador.',
      'Kunna förklara varför fukt är allvarligt.',
      'Kunna beskriva en underhållsplan.',
      'Kunna prioritera mellan underhållsåtgärder.',
      'Kunna motivera varför utfört underhåll dokumenteras.',
    ],
    inquiry: 'Gör en enkel underhållsplan för en byggnad och motivera prioriteringarna.',
    assessment:
      'Du visar att du kan området när du kan planera underhåll och identifiera skador i befintliga byggnader.',
  },
};
