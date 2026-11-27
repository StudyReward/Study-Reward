// Yrkesämnen – Teknikprogrammet.
//
// Hållbart samhällsbyggande 1, Produktionsmetoder 1 och Automatiserade processer 1.

export const hallbartSamhallsbyggande1 = {
  'samhallsplanering': {
    title: 'Samhällsplanering',
    summary:
      'Kapitlet behandlar hur kommuner planerar mark och bebyggelse, vilka intressen som vägs och hur planprocessen går till.',
    concepts: ['översiktsplan', 'detaljplan', 'planprocess', 'allmän plats', 'samråd'],
    intro: [
      'Samhällsplanering fördelar mark mellan bostäder, verksamheter, trafik och natur.',
      'Kapitlet behandlar planeringens nivåer och hur beslut fattas.',
    ],
    parts: [
      {
        heading: '1. Nivåer',
        paragraphs: [
          'Översiktsplanen visar kommunens långsiktiga inriktning.',
          'Detaljplanen anger vad som får byggas på en viss fastighet.',
          'Områdesbestämmelser reglerar användningen i områden utan detaljplan.',
        ],
      },
      {
        heading: '2. Intressen',
        paragraphs: [
          'Bostadsförsörjning, näringsliv, naturvård och infrastruktur konkurrerar om marken.',
          'Riksintressen och lagstiftning sätter gränser för kommunens handlingsutrymme.',
          'Medborgare, fastighetsägare och myndigheter har olika intressen.',
        ],
      },
      {
        heading: '3. Processen',
        paragraphs: [
          'Planprocessen omfattar program, samråd, granskning och antagande.',
          'Samråd ger berörda möjlighet att lämna synpunkter tidigt.',
          'Överklaganden kan prövas av högre instans.',
        ],
      },
      {
        heading: '4. Hållbarhet i planeringen',
        paragraphs: [
          'Täthet och blandning av funktioner minskar transportbehov.',
          'Grönstruktur och dagvattenhantering behövs för klimatanpassning.',
          'Planeringen avgör förutsättningarna för hållbara livsmönster långt framåt.',
        ],
      },
    ],
    model: {
      title: 'Modell: planprocessen',
      formula: 'program → samråd → granskning → antagande',
      symbols: [
        { symbol: 'översiktsplan', meaning: 'kommunens långsiktiga markanvändningsplan' },
        { symbol: 'detaljplan', meaning: 'reglerar bebyggelse på fastighetsnivå' },
        { symbol: 'samråd', meaning: 'tidigt tillfälle för berörda att lämna synpunkter' },
      ],
      note: 'Ju tidigare synpunkter kommer in, desto större möjlighet att påverka planen.',
    },
    process: {
      title: 'Följ en detaljplan',
      steps: [
        { label: '1. Läs planbeskrivningen', text: 'Vad är syftet med planen?' },
        { label: '2. Läs plankartan', text: 'Vad får byggas och var?' },
        { label: '3. Granska konsekvenserna', text: 'Trafik, buller, natur och dagvatten.' },
        { label: '4. Lämna synpunkter', text: 'Under samråd och granskning.' },
        { label: '5. Följ beslutet', text: 'Antagande och eventuellt överklagande.' },
      ],
      note: 'Plankartan och planbeskrivningen ska läsas tillsammans. De förklarar varandra.',
    },
    example: {
      title: 'Genomfört exempel: nytt bostadsområde',
      steps: [
        { label: '1. Planbeskrivningen', text: 'Området ska ge plats för 200 bostäder.' },
        { label: '2. Plankartan', text: 'Bebyggelse tillåts i två till fyra våningar.' },
        { label: '3. Konsekvenserna', text: 'Buller från vägen kräver åtgärder vid fasader.' },
        { label: '4. Synpunkterna', text: 'Boende efterlyser fler grönytor och säkra gångvägar.' },
        { label: '5. Beslutet', text: 'Planen antas med krav på skyddad uteplats.' },
      ],
    },
    misconceptions: [
      { myth: 'Översiktsplanen bestämmer exakt vad som får byggas.', correction: 'Detaljplanen reglerar bebyggelsen på fastighetsnivå.' },
      { myth: 'Synpunkter kan bara lämnas efter antagandet.', correction: 'De lämnas under samråd och granskning.' },
      { myth: 'Kommunen kan planera utan hänsyn till riksintressen.', correction: 'Riksintressen begränsar kommunens handlingsutrymme.' },
      { myth: 'Planering handlar bara om nya områden.', correction: 'Den omfattar även befintlig bebyggelse och infrastruktur.' },
    ],
    exam: [
      'Kunna skilja på översiktsplan och detaljplan.',
      'Kunna redogöra för planprocessens steg.',
      'Kunna ge exempel på konkurrerande intressen.',
      'Kunna förklara syftet med samråd.',
      'Kunna beskriva hur hållbarhet beaktas i planering.',
      'Kunna motivera varför tidiga synpunkter har större genomslag.',
    ],
    inquiry: 'Läs en detaljplan i din kommun och sammanfatta syfte och bestämmelser.',
    assessment:
      'Du visar att du kan området när du kan följa och tolka en planprocess.',
  },

  'infrastruktur-och-forsorjning': {
    title: 'Infrastruktur och försörjning',
    summary:
      'Kapitlet behandlar hur vatten, avlopp, energi, avfall och trafik försörjer ett samhälle och hur systemen samverkar.',
    concepts: ['infrastruktur', 'försörjningssystem', 'ledningsnät', 'avfallshantering', 'robusthet'],
    intro: [
      'Ett samhälle fungerar genom system som är osynliga i vardagen men avgörande när de brister.',
      'Kapitlet behandlar teknisk försörjning och hur systemen hänger samman.',
    ],
    parts: [
      {
        heading: '1. Vatten och avlopp',
        paragraphs: [
          'Dricksvatten produceras, distribueras och används innan det renas.',
          'Ledningsnätet är känsligt för läckage och överbelastning vid regn.',
          'Separat hantering av dagvatten minskar belastningen på reningsverken.',
        ],
      },
      {
        heading: '2. Energi',
        paragraphs: [
          'El, fjärrvärme och gas distribueras i separata system.',
          'Elsystemet kräver balans mellan produktion och förbrukning i varje stund.',
          'Lokala lösningar som solceller påverkar behovet av utbyggd kapacitet.',
        ],
      },
      {
        heading: '3. Avfall',
        paragraphs: [
          'Avfall hanteras genom insamling, sortering och behandling.',
          'Materialåtervinning kräver att avfallet sorteras nära källan.',
          'Farligt avfall måste hållas åtskilt från övrigt avfall.',
        ],
      },
      {
        heading: '4. Robusthet',
        paragraphs: [
          'Robusthet innebär att systemet klarar störningar utan att kollapsa.',
          'Reservkapacitet och redundans kostar men skyddar samhällsfunktioner.',
          'Beroenden mellan system gör att fel kan sprida sig, till exempel elavbrott som stoppar vattenpumpar.',
        ],
      },
    ],
    model: {
      title: 'Modell: försörjningskedjan',
      formula: 'källa → behandling → distribution → användning → omhändertagande',
      symbols: [
        { symbol: 'ledningsnät', meaning: 'system av ledningar för distribution' },
        { symbol: 'redundans', meaning: 'reservfunktion som tar över vid fel' },
        { symbol: 'dagvatten', meaning: 'regn- och smältvatten som leds bort' },
      ],
      note: 'Systemen är beroende av el. Ett elavbrott blir snabbt ett vattenavbrott.',
    },
    process: {
      title: 'Analysera ett försörjningssystem',
      steps: [
        { label: '1. Identifiera källan', text: 'Var kommer resursen ifrån?' },
        { label: '2. Följ distributionen', text: 'Hur når den användaren?' },
        { label: '3. Beskriv användningen', text: 'Vilka behov ska täckas?' },
        { label: '4. Kartlägg beroenden', text: 'Vilka andra system krävs?' },
        { label: '5. Bedöm robustheten', text: 'Vad händer vid störning?' },
      ],
      note: 'Rita beroenden mellan system. Det är där sårbarheten syns.',
    },
    example: {
      title: 'Genomfört exempel: skyfall i tätort',
      steps: [
        { label: '1. Källan', text: 'Kraftigt regn belastar dagvattensystemet.' },
        { label: '2. Distributionen', text: 'Ledningarna räcker inte och vatten tränger upp.' },
        { label: '3. Användningen', text: 'Källare och gator översvämmas.' },
        { label: '4. Beroendena', text: 'Elcentraler i källarplan slås ut.' },
        { label: '5. Robustheten', text: 'Fördröjningsmagasin och gröna ytor minskar flödet.' },
      ],
    },
    misconceptions: [
      { myth: 'Dagvatten kan ledas till avloppet.', correction: 'Det överbelastar reningsverken vid regn.' },
      { myth: 'Elavbrott påverkar bara belysning.', correction: 'Pumpar och styrning stannar, vilket slår ut andra system.' },
      { myth: 'Robusthet är onödigt dyr.', correction: 'Störningar i samhällsviktiga system kostar mer.' },
      { myth: 'Allt avfall kan behandlas lika.', correction: 'Farligt avfall måste hållas åtskilt.' },
    ],
    exam: [
      'Kunna beskriva vattnets väg genom samhället.',
      'Kunna förklara varför dagvatten hanteras separat.',
      'Kunna redogöra för hur elsystemet balanseras.',
      'Kunna beskriva avfallshanteringens steg.',
      'Kunna förklara vad redundans innebär.',
      'Kunna motivera varför systemens beroenden analyseras.',
    ],
    inquiry: 'Kartlägg beroenden mellan tre försörjningssystem i din kommun.',
    assessment:
      'Du visar att du kan området när du kan beskriva och bedöma samhällets tekniska försörjning.',
  },

  'klimat och resurshushallning': {
    title: 'Klimat och resurshushållning',
    summary:
      'Kapitlet behandlar klimatanpassning av bebyggelse, resurseffektivitet i byggande och hur mål konflikterar.',
    concepts: ['klimatanpassning', 'resurshushållning', 'cirkularitet', 'exploatering', 'grönstruktur'],
    intro: [
      'Bebyggelse påverkar klimatet och påverkas av det. Planering måste hantera båda riktningarna.',
      'Kapitlet behandlar klimatanpassning och resurshushållning i samhällsbyggande.',
    ],
    parts: [
      {
        heading: '1. Klimatpåverkan',
        paragraphs: [
          'Byggprocessen står för en betydande del av utsläppen genom material och energi.',
          'Val av stomme och grund påverkar utsläppen mer än finish.',
          'Renovering och återbruk kan ge lägre påverkan än nybyggnad.',
        ],
      },
      {
        heading: '2. Klimatanpassning',
        paragraphs: [
          'Ökad nederbörd kräver fördröjning och säkra avrinningsvägar.',
          'Värmeböljor kräver skugga, grönska och svala inomhusmiljöer.',
          'Höjda vattennivåer påverkar bebyggelse nära vatten.',
        ],
      },
      {
        heading: '3. Resurshushållning',
        paragraphs: [
          'Mark, material och energi ska användas effektivt.',
          'Återbruk av byggdelar kräver planering och dokumentation.',
          'Cirkulära lösningar minskar avfallsmängderna.',
        ],
      },
      {
        heading: '4. Målkonflikter',
        paragraphs: [
          'Förtätning minskar transportbehov men kan öka belastningen på grönytor.',
          'Hållbara material kan vara dyrare eller svårare att underhålla.',
          'Avvägningar ska redovisas öppet i planeringen.',
        ],
      },
    ],
    model: {
      title: 'Modell: klimatanpassad bebyggelse',
      formula: 'fördröjning + skugga + robusthet + återbruk',
      symbols: [
        { symbol: 'klimatanpassning', meaning: 'åtgärder för att klara förändrat klimat' },
        { symbol: 'grönstruktur', meaning: 'sammanhängande gröna ytor i staden' },
        { symbol: 'återbruk', meaning: 'att använda byggdelar igen' },
      ],
      note: 'Målkonflikter försvinner inte genom att ignoreras. De ska redovisas och motiveras.',
    },
    process: {
      title: 'Bedöm klimatanpassning i ett område',
      steps: [
        { label: '1. Kartlägg risker', text: 'Skyfall, värme, översvämning och erosion.' },
        { label: '2. Bedöm exponering', text: 'Vilka delar av området är utsatta?' },
        { label: '3. Föreslå åtgärder', text: 'Fördröjning, grönska och höjdsättning.' },
        { label: '4. Bedöm resurser', text: 'Vilka material och ytor kan återbrukas?' },
        { label: '5. Redovisa avvägningar', text: 'Vilka mål står mot varandra?' },
      ],
      note: 'Höjdsättning avgör vart vattnet tar vägen. Det är ofta den billigaste åtgärden.',
    },
    example: {
      title: 'Genomfört exempel: nytt kvarter',
      steps: [
        { label: '1. Riskerna', text: 'Området ligger lågt och drabbas vid skyfall.' },
        { label: '2. Exponeringen', text: 'Entréer och källare ligger i den lägsta delen.' },
        { label: '3. Åtgärderna', text: 'Höjdsättning, regnbäddar och fördröjningsmagasin.' },
        { label: '4. Resurserna', text: 'Befintlig asfalt återbrukas som fyllnad.' },
        { label: '5. Avvägningen', text: 'Färre parkeringsplatser frigör yta för grönska.' },
      ],
    },
    misconceptions: [
      { myth: 'Klimatanpassning handlar bara om höjda vattennivåer.', correction: 'Värme, skyfall och torka påverkar också.' },
      { myth: 'Nybyggnad är alltid bättre än renovering.', correction: 'Återbruk kan ge lägre klimatpåverkan.' },
      { myth: 'Målkonflikter löses genom att välja ett mål.', correction: 'De ska redovisas och vägas öppet.' },
      { myth: 'Grönstruktur är utsmyckning.', correction: 'Grönska hanterar värme, vatten och biologisk mångfald.' },
    ],
    exam: [
      'Kunna beskriva bebyggelsens klimatpåverkan.',
      'Kunna ge exempel på klimatanpassningsåtgärder.',
      'Kunna förklara vad resurshushållning innebär i byggande.',
      'Kunna redogöra för ett exempel på målkonflikt.',
      'Kunna motivera återbruk av byggdelar.',
      'Kunna förklara varför höjdsättning är viktig.',
    ],
    inquiry: 'Föreslå klimatanpassningsåtgärder för ett utsatt område och motivera dem.',
    assessment:
      'Du visar att du kan området när du kan väga klimatanpassning mot resurshushållning i planering.',
  },
};

export const produktionsmetoder1 = {
  'produktionsplanering': {
    title: 'Produktionsplanering',
    summary:
      'Kapitlet behandlar hur produktion planeras, hur flöden och lagring organiseras och hur störningar hanteras.',
    concepts: ['produktionsplan', 'flöde', 'takt', 'lager', 'störning'],
    intro: [
      'Planering avgör om produktionen håller takt och kvalitet.',
      'Kapitlet behandlar planering av flöden, resurser och störningar.',
    ],
    parts: [
      {
        heading: '1. Planering',
        paragraphs: [
          'Planen anger ordning, tid och resurser för varje moment.',
          'Material och verktyg ska finnas på plats när arbetet börjar.',
          'Planeringen ska vara realistisk och utgå från verkliga tider.',
        ],
      },
      {
        heading: '2. Flöde',
        paragraphs: [
          'Ett jämnt flöde ger förutsägbara tider och mindre stress.',
          'Onödiga transporter och väntetider sänker kapaciteten.',
          'Takt anger hur ofta en enhet blir klar.',
        ],
      },
      {
        heading: '3. Lager och material',
        paragraphs: [
          'För stora lager binder kapital, för små lager stoppar produktionen.',
          'Materialets kvalitet ska kontrolleras vid ankomst.',
          'Spårbarhet gör det möjligt att hitta bakomliggande fel.',
        ],
      },
      {
        heading: '4. Störningar',
        paragraphs: [
          'Störningar ska registreras och orsaker åtgärdas.',
          'Reservrutiner gör att produktionen kan fortsätta vid fel.',
          'Upprepade störningar visar på systemfel, inte otur.',
        ],
      },
    ],
    model: {
      title: 'Modell: produktionsplanen',
      formula: 'moment + tid + resurs + kontroll',
      symbols: [
        { symbol: 'takt', meaning: 'hur ofta en enhet blir färdig' },
        { symbol: 'flaskhals', meaning: 'moment som begränsar hela flödet' },
        { symbol: 'störning', meaning: 'avbrott som påverkar planerad produktion' },
      ],
      note: 'En produktionskedja är aldrig snabbare än sin långsammaste del.',
    },
    process: {
      title: 'Planera en produktionsdag',
      steps: [
        { label: '1. Lista momenten', text: 'Vad ska göras och i vilken ordning?' },
        { label: '2. Sätt tider', text: 'Utgå från verkliga tider, inte önskade.' },
        { label: '3. Kontrollera resurser', text: 'Material, verktyg och personal.' },
        { label: '4. Hitta flaskhalsen', text: 'Vilket moment begränsar flödet?' },
        { label: '5. Planera reservrutiner', text: 'Vad görs vid fel på en resurs?' },
      ],
      note: 'Identifiera flaskhalsen först. Att snabba upp andra moment ger ingen effekt.',
    },
    example: {
      title: 'Genomfört exempel: monteringslinje',
      steps: [
        { label: '1. Momenten', text: 'Montering, kontroll och packning.' },
        { label: '2. Tiderna', text: 'Montering 6 minuter, kontroll 2, packning 3.' },
        { label: '3. Resurserna', text: 'Två montörer, en kontrollant och en packare.' },
        { label: '4. Flaskhalsen', text: 'Monteringen begränsar flödet till tio enheter per timme.' },
        { label: '5. Reservrutinen', text: 'En montör är utbildad i kontroll vid frånvaro.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla moment behöver effektiviseras samtidigt.', correction: 'Effektivisering utanför flaskhalsen ger ingen ökad kapacitet.' },
      { myth: 'Stora lager ger alltid trygghet.', correction: 'De binder kapital och döljer problem i flödet.' },
      { myth: 'Störningar är otur.', correction: 'Upprepade störningar visar systemfel som ska åtgärdas.' },
      { myth: 'Planering kan göras utan verkliga tider.', correction: 'Orealistiska tider gör planen omöjlig att följa.' },
    ],
    exam: [
      'Kunna beskriva vad en produktionsplan innehåller.',
      'Kunna förklara vad takt innebär.',
      'Kunna identifiera en flaskhals i en kedja.',
      'Kunna redogöra för avvägningen mellan lager och kapital.',
      'Kunna beskriva hur störningar hanteras.',
      'Kunna motivera varför reservrutiner behövs.',
    ],
    inquiry: 'Planera en produktionsdag för en enkel produkt och identifiera flaskhalsen.',
    assessment:
      'Du visar att du kan området när du kan planera produktion utifrån flöde, takt och resurser.',
  },

  'maskiner-och-utrustning': {
    title: 'Maskiner och utrustning',
    summary:
      'Kapitlet behandlar maskiners funktion, drift och underhåll samt krav på säkerhet vid användning.',
    concepts: ['maskin', 'underhåll', 'skyddsanordning', 'driftstörning', 'säkerhet'],
    intro: [
      'Maskiner möjliggör produktion men kräver kunskap om drift, underhåll och säkerhet.',
      'Kapitlet behandlar hur utrustning används och hålls i skick.',
    ],
    parts: [
      {
        heading: '1. Funktion',
        paragraphs: [
          'En maskin omvandlar energi till rörelse eller bearbetning.',
          'Styrning och reglering avgör hur maskinen beter sig i drift.',
          'Maskinens gränser för hastighet och belastning ska respekteras.',
        ],
      },
      {
        heading: '2. Underhåll',
        paragraphs: [
          'Förebyggande underhåll utförs enligt intervall och checklista.',
          'Smörjning, rengöring och kontroll av slitdelar förebygger stopp.',
          'Avvikande ljud eller vibrationer är tidiga tecken på fel.',
        ],
      },
      {
        heading: '3. Säkerhet',
        paragraphs: [
          'Skyddsanordningar får aldrig sättas ur funktion.',
          'Arbetsområdet ska vara avspärrat vid riskfyllda moment.',
          'Instruktioner och behörighetskrav ska följas.',
        ],
      },
      {
        heading: '4. Driftstörning',
        paragraphs: [
          'Felsökning börjar med att kontrollera det enklaste först.',
          'Felkoder och driftjournal ger ledtrådar.',
          'Reparation utförs av behörig personal eller enligt instruktion.',
        ],
      },
    ],
    model: {
      title: 'Modell: maskinens skick',
      formula: 'kontroll + smörjning + justering + dokumentation',
      symbols: [
        { symbol: 'skyddsanordning', meaning: 'skydd som hindrar åtkomst till rörliga delar' },
        { symbol: 'slitdel', meaning: 'komponent som byts vid förslitning' },
        { symbol: 'driftjournal', meaning: 'logg över drift, stopp och åtgärder' },
      ],
      note: 'Ett stopp som förebyggs med fem minuters kontroll kostar mindre än en timmes stillestånd.',
    },
    process: {
      title: 'Utför förebyggande underhåll',
      steps: [
        { label: '1. Följ checklistan', text: 'Vilka punkter ska kontrolleras?' },
        { label: '2. Kontrollera säkerheten', text: 'Är skydd och nödstopp funktionsdugliga?' },
        { label: '3. Smörj och rengör', text: 'Enligt tillverkarens anvisning.' },
        { label: '4. Kontrollera slitdelar', text: 'Byt vid tecken på slitage.' },
        { label: '5. Dokumentera', text: 'Skriv in åtgärder och avvikelser.' },
      ],
      note: 'Dokumentera underhållet. Det ger underlag för att förutsäga nästa byte.',
    },
    example: {
      title: 'Genomfört exempel: bandtransportör',
      steps: [
        { label: '1. Checklistan', text: 'Band, lager och nödstopp kontrolleras veckovis.' },
        { label: '2. Säkerheten', text: 'Skyddet sitter på plats och nödstoppet fungerar.' },
        { label: '3. Rengöringen', text: 'Bandet rengörs från materialrester.' },
        { label: '4. Slitdelarna', text: 'Ett lager låter illa och byts före stopp.' },
        { label: '5. Dokumentationen', text: 'Åtgärden skrivs in i driftjournalen.' },
      ],
    },
    misconceptions: [
      { myth: 'Skydd kan tas bort tillfälligt vid snabba justeringar.', correction: 'Skyddsanordningar får aldrig sättas ur funktion.' },
      { myth: 'Underhåll behövs först när maskinen stannar.', correction: 'Förebyggande underhåll förhindrar stoppen.' },
      { myth: 'Ljud och vibration är normalt.', correction: 'De är ofta tidiga tecken på fel.' },
      { myth: 'Alla får reparera alla maskiner.', correction: 'Reparation kräver behörighet och kunskap.' },
    ],
    exam: [
      'Kunna beskriva hur en maskin fungerar i drift.',
      'Kunna redogöra för förebyggande underhåll.',
      'Kunna ge exempel på säkerhetskrav vid maskinanvändning.',
      'Kunna beskriva hur en driftstörning felsöks.',
      'Kunna förklara varför driftjournalen är viktig.',
      'Kunna motivera varför skyddsanordningar aldrig kopplas bort.',
    ],
    inquiry: 'Gör en underhållschecklista för en maskin och motivera punkterna.',
    assessment:
      'Du visar att du kan området när du kan använda och underhålla maskiner säkert.',
  },

  'kvalitet-och-matning': {
    title: 'Kvalitet och mätning',
    summary:
      'Kapitlet behandlar mätteknik, toleranser, mätosäkerhet och hur kvalitet kontrolleras i produktion.',
    concepts: ['mätning', 'tolerans', 'mätosäkerhet', 'kontroll', 'avvikelse'],
    intro: [
      'Kvalitet i produktion bygger på att kunna mäta och bedöma avvikelser.',
      'Kapitlet behandlar mätmetoder och kvalitetskontroll.',
    ],
    parts: [
      {
        heading: '1. Mätinstrument',
        paragraphs: [
          'Skjutmått, mikrometer och mätklocka har olika noggrannhet.',
          'Instrumentet ska vara kalibrerat och anpassat till uppgiften.',
          'Mätning ska göras på rätt ställe och med rätt kraft.',
        ],
      },
      {
        heading: '2. Toleranser',
        paragraphs: [
          'Toleransen anger inom vilket intervall måttet får ligga.',
          'Ett mått utan tolerans går inte att bedöma.',
          'Toleranser ska stå i proportion till funktionen.',
        ],
      },
      {
        heading: '3. Mätosäkerhet',
        paragraphs: [
          'Alla mätningar har en osäkerhet som ska beaktas.',
          'Fel kan komma från instrument, metod och avläsning.',
          'Upprepade mätningar ger en bättre bild av spridningen.',
        ],
      },
      {
        heading: '4. Kontroll',
        paragraphs: [
          'Egenkontroll och stickprov är vanliga metoder.',
          'Avvikelser registreras och leder till åtgärd.',
          'Kontrollen ska dokumenteras så att resultatet kan följas upp.',
        ],
      },
    ],
    model: {
      title: 'Modell: godkänt mått',
      formula: 'nominellt mått ± tolerans',
      symbols: [
        { symbol: 'nominellt mått', meaning: 'det angivna önskade måttet' },
        { symbol: 'tolerans', meaning: 'tillåten avvikelse från nominellt mått' },
        { symbol: 'mätosäkerhet', meaning: 'osäkerhet i mätresultatet' },
      ],
      note: 'Ligger värdet nära toleransgränsen måste mätosäkerheten beaktas särskilt.',
    },
    process: {
      title: 'Kontrollera ett mått',
      steps: [
        { label: '1. Läs kravet', text: 'Vilket nominellt mått och vilken tolerans gäller?' },
        { label: '2. Välj instrument', text: 'Med tillräcklig noggrannhet för toleransen.' },
        { label: '3. Kontrollera instrumentet', text: 'Nollställ och verifiera.' },
        { label: '4. Mät', text: 'Flera mätningar på rätt ställe.' },
        { label: '5. Bedöm', text: 'Inom tolerans med hänsyn till mätosäkerhet?' },
      ],
      note: 'Mät flera gånger. Ett enstaka värde säger lite om spridningen.',
    },
    example: {
      title: 'Genomfört exempel: axeldiameter',
      steps: [
        { label: '1. Kravet', text: 'Diametern ska vara 25,00 ± 0,05 mm.' },
        { label: '2. Instrumentet', text: 'Mikrometer med noggrannhet 0,001 mm används.' },
        { label: '3. Kontrollen', text: 'Instrumentet nollställs mot referens.' },
        { label: '4. Mätningen', text: 'Tre mätningar visar 25,01, 25,02 och 25,02 mm.' },
        { label: '5. Bedömningen', text: 'Måttet är inom tolerans men nära övre gränsen.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett mätvärde är exakt.', correction: 'Alla mätningar har en mätosäkerhet.' },
      { myth: 'Det dyraste instrumentet ger alltid bäst resultat.', correction: 'Instrumentet ska passa uppgiftens noggrannhetskrav.' },
      { myth: 'Ett mått utanför tolerans kan godkännas om det fungerar.', correction: 'Toleransen är kravet, inte en rekommendation.' },
      { myth: 'En mätning räcker som underlag.', correction: 'Upprepade mätningar visar spridning och tillförlitlighet.' },
    ],
    exam: [
      'Kunna välja instrument för en mätuppgift.',
      'Kunna förklara vad en tolerans anger.',
      'Kunna redogöra för mätosäkerhet.',
      'Kunna beskriva hur egenkontroll genomförs.',
      'Kunna bedöma ett mätresultat mot krav.',
      'Kunna motivera varför mätningar upprepas.',
    ],
    inquiry: 'Mät en detalj med tre mätningar och bedöm resultatet mot angiven tolerans.',
    assessment:
      'Du visar att du kan området när du kan mäta, bedöma och dokumentera kvalitet i produktion.',
  },
};

export const automatiseradeProcesser1 = {
  'automationens-grunder': {
    title: 'Automationens grunder',
    summary:
      'Kapitlet behandlar automatiserade processers uppbyggnad, sensorer, ställdon och hur ett styrsystem arbetar.',
    concepts: ['automation', 'sensor', 'ställdon', 'styrsystem', 'sekvens'],
    intro: [
      'Automation ersätter återkommande moment med styrning som arbetar snabbt och jämnt.',
      'Kapitlet behandlar hur automatiserade processer är uppbyggda.',
    ],
    parts: [
      {
        heading: '1. Uppbyggnad',
        paragraphs: [
          'En automatiserad process består av sensorer, styrsystem och ställdon.',
          'Sensorerna ger information om processens tillstånd.',
          'Styrsystemet fattar beslut enligt ett program.',
        ],
      },
      {
        heading: '2. Sekvenser',
        paragraphs: [
          'En sekvens utför moment i bestämd ordning med villkor mellan stegen.',
          'Övergångsvillkor avgör när nästa steg får starta.',
          'Fel i villkoren ger stopp eller farliga rörelser.',
        ],
      },
      {
        heading: '3. Sensorer',
        paragraphs: [
          'Induktiva, kapacitiva och optiska sensorer används för olika material.',
          'Sensorns placering och känslighet påverkar tillförlitligheten.',
          'Falska signaler ger stopp och kräver felsökning.',
        ],
      },
      {
        heading: '4. Säkerhet',
        paragraphs: [
          'Nödstopp, skyddsgrindar och säkerhetskretsar skyddar människor.',
          'Säkerhetsfunktioner ska vara oberoende av den vanliga styrningen.',
          'Återstart efter stopp ska kräva medveten åtgärd.',
        ],
      },
    ],
    model: {
      title: 'Modell: styrslingan',
      formula: 'sensor → styrsystem → ställdon → process',
      symbols: [
        { symbol: 'sekvens', meaning: 'ordning av moment med villkor' },
        { symbol: 'övergångsvillkor', meaning: 'villkor som måste vara uppfyllt för nästa steg' },
        { symbol: 'säkerhetskrets', meaning: 'oberoende funktion som stoppar vid fara' },
      ],
      note: 'En säkerhetsfunktion får aldrig bero enbart på programvaran i den vanliga styrningen.',
    },
    process: {
      title: 'Felsök ett automationsstopp',
      steps: [
        { label: '1. Läs larmet', text: 'Vilket villkor är inte uppfyllt?' },
        { label: '2. Kontrollera sensorn', text: 'Ger den signal och är den rätt placerad?' },
        { label: '3. Kontrollera ställdonet', text: 'Utför det kommandot?' },
        { label: '4. Kontrollera sekvensen', text: 'Är ordning och villkor korrekta?' },
        { label: '5. Dokumentera', text: 'Orsak och åtgärd i driftjournalen.' },
      ],
      note: 'Börja med sensorn. De flesta stoppen beror på utebliven eller felaktig signal.',
    },
    example: {
      title: 'Genomfört exempel: matning av detaljer',
      steps: [
        { label: '1. Larmet', text: 'Processen stannar med larm om utebliven detalj.' },
        { label: '2. Sensorn', text: 'Den optiska sensorn är smutsig och ger ingen signal.' },
        { label: '3. Ställdonet', text: 'Matningscylindern fungerar som den ska.' },
        { label: '4. Sekvensen', text: 'Villkoren är korrekta men inväntar sensorns signal.' },
        { label: '5. Åtgärden', text: 'Sensorn rengörs och stoppet upphör.' },
      ],
    },
    misconceptions: [
      { myth: 'Automation tar bort behovet av kompetens.', correction: 'Automation kräver kunskap om styrning, sensorer och felsökning.' },
      { myth: 'Säkerhet kan lösas i programvaran.', correction: 'Säkerhetsfunktioner ska vara oberoende av den vanliga styrningen.' },
      { myth: 'Ett stopp beror oftast på programmet.', correction: 'Sensorfel och mekaniska fel är vanligare.' },
      { myth: 'Sensorn kan placeras var som helst.', correction: 'Placering och känslighet avgör tillförlitligheten.' },
    ],
    exam: [
      'Kunna beskriva en automatiserad process uppbyggnad.',
      'Kunna förklara vad en sekvens är.',
      'Kunna ge exempel på olika sensortyper.',
      'Kunna redogöra för krav på säkerhetsfunktioner.',
      'Kunna beskriva hur ett automationsstopp felsöks.',
      'Kunna motivera varför säkerhetskretsar är oberoende.',
    ],
    inquiry: 'Beskriv en automatiserad process och identifiera sensorer, ställdon och villkor.',
    assessment:
      'Du visar att du kan området när du kan beskriva och felsöka en automatiserad process.',
  },

  'programmering-av-styrning': {
    title: 'Programmering av styrning',
    summary:
      'Kapitlet behandlar hur styrsystem programmeras, hur logik byggs upp och hur program provas innan drift.',
    concepts: ['PLC', 'logik', 'variabel', 'test', 'dokumentation'],
    intro: [
      'Styrprogram avgör hur en maskin beter sig. Fel i programmet kan ge skador och stopp.',
      'Kapitlet behandlar uppbyggnad, provning och dokumentation av styrprogram.',
    ],
    parts: [
      {
        heading: '1. Programstruktur',
        paragraphs: [
          'Ett styrprogram delas in i tydliga block med avgränsade uppgifter.',
          'Namngivning av signaler gör programmet läsbart.',
          'Kod som bara fungerar men inte går att förstå blir svår att underhålla.',
        ],
      },
      {
        heading: '2. Logik',
        paragraphs: [
          'Villkor byggs med och-, eller- och icke-funktioner.',
          'Kombinationer av villkor avgör när en utgång aktiveras.',
          'Logiken ska vara enkel och följa processens verkliga ordning.',
        ],
      },
      {
        heading: '3. Provning',
        paragraphs: [
          'Programmet provas först utan maskin, sedan med försiktig drift.',
          'Testfall ska omfatta både normala förlopp och felfall.',
          'Provning dokumenteras så att resultatet kan följas upp.',
        ],
      },
      {
        heading: '4. Dokumentation',
        paragraphs: [
          'Signalista och kommentarer förklarar programmets koppling till anläggningen.',
          'Vid ändring uppdateras dokumentationen samtidigt.',
          'Versioner sparas så att tidigare program kan återställas.',
        ],
      },
    ],
    model: {
      title: 'Modell: styrprogrammet',
      formula: 'indata + logik + utdata + säkerhet',
      symbols: [
        { symbol: 'PLC', meaning: 'programmerbar styrenhet för maskinstyrning' },
        { symbol: 'signal', meaning: 'indata eller utdata i styrsystemet' },
        { symbol: 'testfall', meaning: 'bestämt scenario som programmet provas mot' },
      ],
      note: 'Ett program som inte är provat i felfall är bara provat på hälften.',
    },
    process: {
      title: 'Utveckla ett styrprogram',
      steps: [
        { label: '1. Beskriv förloppet', text: 'Vilka steg och villkor gäller?' },
        { label: '2. Definiera signaler', text: 'Indata och utdata med tydliga namn.' },
        { label: '3. Skriv logiken', text: 'Enkelt och i processens ordning.' },
        { label: '4. Prova', text: 'Normalfall och felfall, först utan maskin.' },
        { label: '5. Dokumentera', text: 'Signalista, kommentarer och version.' },
      ],
      note: 'Prova felfallen först. De avslöjar de farligaste bristerna.',
    },
    example: {
      title: 'Genomfört exempel: styrd lucka',
      steps: [
        { label: '1. Förloppet', text: 'Luckan öppnas när detalj finns och stängs efter signal.' },
        { label: '2. Signalerna', text: 'Detektering, öppet läge, stängt läge och motor.' },
        { label: '3. Logiken', text: 'Villkor för öppning och stängning byggs separat.' },
        { label: '4. Provningen', text: 'Test med utebliven detalj visar att luckan stannar.' },
        { label: '5. Dokumentationen', text: 'Signalista och kommentarer uppdateras.' },
      ],
    },
    misconceptions: [
      { myth: 'Programmet är klart när det fungerar i normalfall.', correction: 'Fel fall måste också provas.' },
      { myth: 'Korta variabelnamn är effektivare.', correction: 'Tydliga namn gör programmet underhållbart.' },
      { myth: 'Dokumentation kan göras när programmet är färdigt.', correction: 'Den skrivs löpande och hålls uppdaterad.' },
      { myth: 'Ändringar kan göras direkt i drift.', correction: 'Ändringar ska provas och dokumenteras först.' },
    ],
    exam: [
      'Kunna beskriva hur ett styrprogram byggs upp.',
      'Kunna förklara hur villkor kombineras i logik.',
      'Kunna redogöra för hur ett program provas.',
      'Kunna ge exempel på testfall för fel.',
      'Kunna beskriva vad en signalista innehåller.',
      'Kunna motivera versionshantering av program.',
    ],
    inquiry: 'Skriv och prova ett enkelt styrprogram för en sekvens med två villkor.',
    assessment:
      'Du visar att du kan området när du kan utveckla, prova och dokumentera ett styrprogram.',
  },

  'robotar-och-materialhantering': {
    title: 'Robotar och materialhantering',
    summary:
      'Kapitlet behandlar industrirobotars uppbyggnad, verktyg, rörelseprogrammering och säkerhet vid automatisering.',
    concepts: ['robot', 'gripdon', 'koordinatsystem', 'rörelsebana', 'säkerhetszon'],
    intro: [
      'Industrirobotar utför repetitiva och belastande moment med hög precision.',
      'Kapitlet behandlar uppbyggnad, programmering och säkerhet.',
    ],
    parts: [
      {
        heading: '1. Uppbyggnad',
        paragraphs: [
          'En robot har axlar som ger rörelsefrihet i rummet.',
          'Gripdonet anpassas efter detaljens form och vikt.',
          'Roboten arbetar i ett koordinatsystem som definierar positioner.',
        ],
      },
      {
        heading: '2. Programmering',
        paragraphs: [
          'Positioner lärs in eller beräknas utifrån koordinater.',
          'Rörelsebanan påverkar cykeltid och risk för kollision.',
          'Programmet ska vara säkert även om en detalj hamnar fel.',
        ],
      },
      {
        heading: '3. Materialhantering',
        paragraphs: [
          'Matning, gripning och placering är vanliga uppgifter.',
          'Felplacerade detaljer kräver detektering och stopp.',
          'Cykeltiden begränsas ofta av gripdonet, inte av roboten.',
        ],
      },
      {
        heading: '4. Säkerhet',
        paragraphs: [
          'Roboten arbetar inom ett avgränsat område med skydd.',
          'Säkerhetszoner och ljusridåer stoppar rörelsen vid intrång.',
          'Samarbetande robotar kräver särskilda skyddslösningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: robotcellen',
      formula: 'robot + gripdon + matning + skydd',
      symbols: [
        { symbol: 'koordinatsystem', meaning: 'referens för positioner i rummet' },
        { symbol: 'cykeltid', meaning: 'tid för ett komplett arbetsvarv' },
        { symbol: 'säkerhetszon', meaning: 'område där rörelse stoppas vid intrång' },
      ],
      note: 'Optimera inte cykeltiden på bekostnad av säkerheten. Skyddet är inte förhandlingsbart.',
    },
    process: {
      title: 'Programmera en robotrörelse',
      steps: [
        { label: '1. Kontrollera cellen', text: 'Skydd, gripdon och matning.' },
        { label: '2. Definiera positioner', text: 'Start, grip, lyft och placering.' },
        { label: '3. Välj rörelse', text: 'Snabb eller linjär beroende på krav.' },
        { label: '4. Prova i låg hastighet', text: 'Kontrollera kollisionsrisker.' },
        { label: '5. Optimera', text: 'Korta cykeltiden utan att sänka säkerheten.' },
      ],
      note: 'Kör alltid nytt program i låg hastighet först, med handen på nödstoppet.',
    },
    example: {
      title: 'Genomfört exempel: plocka och placera',
      steps: [
        { label: '1. Cellen', text: 'Robot, matningsband och skyddsstaket.' },
        { label: '2. Positionerna', text: 'Grip över bandet och placering i låda.' },
        { label: '3. Rörelsen', text: 'Snabb rörelse mellan punkter, linjär vid gripning.' },
        { label: '4. Provet', text: 'Låg hastighet visar att gripen missar vid kanten.' },
        { label: '5. Optimeringen', text: 'Gripunkten justeras och cykeltiden kortas.' },
      ],
    },
    misconceptions: [
      { myth: 'Robotar är alltid snabbare än människor.', correction: 'Cykeltiden begränsas ofta av gripdon och matning.' },
      { myth: 'Skyddsstaket kan tas bort vid demonstration.', correction: 'Skyddet krävs så länge roboten är i drift.' },
      { myth: 'Ett program som fungerar är säkert.', correction: 'Programmet måste också hantera felplacerade detaljer.' },
      { myth: 'Roboten behöver inget koordinatsystem.', correction: 'Positioner definieras alltid i ett koordinatsystem.' },
    ],
    exam: [
      'Kunna beskriva en industrirobots uppbyggnad.',
      'Kunna förklara gripdonets betydelse.',
      'Kunna redogöra för hur positioner anges.',
      'Kunna beskriva säkerhetslösningar i en robotcell.',
      'Kunna förklara vad cykeltid innebär.',
      'Kunna motivera provkörning i låg hastighet.',
    ],
    inquiry: 'Programmera en enkel plock- och placeringssekvens och mät cykeltiden.',
    assessment:
      'Du visar att du kan området när du kan programmera och säkra en robotcells arbete.',
  },
};
